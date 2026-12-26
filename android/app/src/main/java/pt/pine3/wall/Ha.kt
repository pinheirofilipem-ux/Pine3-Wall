package pt.pine3.wall

import android.content.Context
import android.os.Handler
import android.os.Looper
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.CopyOnWriteArrayList
import java.util.concurrent.atomic.AtomicInteger

/**
 * Ligação única ao Home Assistant (WebSocket), partilhada pela interface e pelo serviço:
 *  - estados de todas as entidades (get_states + state_changed);
 *  - o modelo da casa do Pine3 Wall (`pine3_wall/home` + `pine3_wall/subscribe`);
 *  - regras que acordam o ecrã (ex.: campainha);
 *  - chamadas de serviço (ligar/desligar...).
 * Reconecta sozinha. As notificações chegam sempre na main thread.
 */
object Ha {
    class State(val state: String, val attrs: JSONObject)

    interface Listener {
        fun onStates(changed: Set<String>) {}
        fun onHome() {}
        fun onStatus() {}
        /** Tocaram à campainha (event.* de classe doorbell): tipo "ring", "floor_call", "answered", "missed_call". */
        fun onBell(id: String, type: String, attrs: JSONObject) {}
        /** Um comando dos serviços pine3_wall.* para este tablet (show_page, show_camera, notify, screensaver…). */
        fun onCommand(cmd: JSONObject) {}
    }

    /** Último comando ainda não mostrado (a atividade pode estar a acordar quando chega). */
    @Volatile var pendingCommand: Pair<JSONObject, Long>? = null
    /** O serviço acorda o ecrã para os comandos que o pedem. */
    @Volatile var onPanelCommand: ((JSONObject) -> Unit)? = null
    /** O tablet ficou registado no HA (a seguir a cada ligação): o serviço manda o estado todo. */
    @Volatile var onPanelConnected: (() -> Unit)? = null
    /** A página no ecrã ("home", "rooms", "room/<id>"…), enviada ao HA quando muda e a cada ligação. */
    @Volatile var currentPage = ""

    class Bell(val id: String, val type: String, val attrs: JSONObject, val at: Long)
    /** Último toque ainda não mostrado (a atividade pode estar a acordar quando o evento chega). */
    @Volatile var pendingBell: Bell? = null

    private fun isBellEntity(id: String) =
        (id.startsWith("event.") && states[id]?.attrs?.optString("device_class") == "doorbell") || (id.startsWith("image.") && id.contains("doorbell_snapshot")) || (id.startsWith("sensor.") && id.contains("ipma"))

    val states = ConcurrentHashMap<String, State>()
    @Volatile var home: Home? = null
    @Volatile var status = "Inativo"
    @Volatile var connected = false
    @Volatile var homeError: String? = null

    /** Últimas linhas do registo de ligação (para o ecrã de diagnóstico). */
    val log = java.util.Collections.synchronizedList(ArrayList<String>())
    fun log(msg: String) {
        val t = java.text.SimpleDateFormat("HH:mm:ss", java.util.Locale.US).format(java.util.Date())
        log.add("$t  $msg")
        while (log.size > 40) log.removeAt(0)
    }

    val listeners = CopyOnWriteArrayList<Listener>()
    /** Quem acorda o ecrã (o serviço). */
    @Volatile var onWake: ((WakeRule) -> Unit)? = null

    private val main = Handler(Looper.getMainLooper())
    private val ids = AtomicInteger(100)
    @Volatile private var running = false
    @Volatile private var thread: Thread? = null
    @Volatile private var ws: MiniWebSocket? = null
    @Volatile private var sig = ""
    @Volatile private var watched: Set<String> = emptySet()
    @Volatile private var rules: List<WakeRule> = emptyList()

    private const val ID_EVENTS = 1
    private const val ID_STATES = 2
    private const val ID_HOME = 3
    private const val ID_HOME_SUB = 4
    private const val ID_PANEL = 5

    @Volatile private var panelId = ""
    @Volatile private var panelName = ""
    @Volatile private var appVersion = "0.0.0"

    /** Ids do pedido do modelo e da subscrição nesta ligação (mudam quando se volta a pedir: o HA não aceita ids repetidos). */
    @Volatile private var homeId = ID_HOME
    @Volatile private var homeSubId = ID_HOME_SUB
    /** Id da subscrição dos comandos do tablet (panel/connect) nesta ligação: muda quando se volta a pedir depois de um unknown_command. */
    @Volatile private var panelSubId = ID_PANEL

    private fun notifyMain(block: (Listener) -> Unit) = main.post { listeners.forEach(block) }
    private fun setStatus(text: String, ok: Boolean) { status = text; connected = ok; notifyMain { it.onStatus() } }

    /** (Re)liga se a configuração mudou; desliga se falta endereço/token. */
    @Synchronized
    fun configure(ctx: Context) {
        val prefs = Prefs(ctx)
        panelId = prefs.panelId; panelName = prefs.panelName
        appVersion = try { ctx.packageManager.getPackageInfo(ctx.packageName, 0).versionName ?: "0.0.0" } catch (_: Exception) { "0.0.0" }
        val url = prefs.wsUrl()
        val token = prefs.haToken
        val newRules = prefs.wakeRules
        val newSig = if (url == null || token.isBlank()) "" else "$url|$token|${prefs.ignoreSsl}"
        rules = newRules
        httpToken = token
        httpTrust = prefs.ignoreSsl
        httpBase = try {
            var b = prefs.haUrl.trim(); if (!b.contains("://")) b = "http://$b"
            val u = java.net.URI(b); u.scheme + "://" + u.host + (if (u.port != -1) ":${u.port}" else "")
        } catch (_: Exception) { "" }
        recomputeWatched()
        if (newSig == sig && (newSig.isEmpty() || running)) return
        sig = newSig
        stop()
        if (newSig.isEmpty()) { setStatus(Tr.s("Inativo (falta endereço ou token)", "Inactive (address or token missing)"), false); return }
        running = true
        val trust = prefs.ignoreSsl
        thread = Thread({ loop(url!!, token, trust) }, "ha-client").apply { isDaemon = true; start() }
    }

    private fun recomputeWatched() {
        watched = (home?.watched() ?: emptySet()) + rules.map { it.entity }.filter { it.isNotBlank() }
    }

    @Synchronized
    fun stop() {
        running = false
        try { ws?.close() } catch (_: Exception) {}
        thread?.interrupt()
        thread = null
    }

    private val pending = ConcurrentHashMap<Int, (JSONObject?) -> Unit>()

    /** Pede algo ao HA e devolve o resultado na main thread (null se falhar). */
    fun request(payload: JSONObject, cb: (JSONObject?) -> Unit) {
        val id = ids.incrementAndGet()
        pending[id] = cb
        Thread {
            try { ws?.send(payload.put("id", id).toString()) } catch (_: Exception) { pending.remove(id)?.let { f -> main.post { f(null) } } }
        }.start()
        main.postDelayed({ pending.remove(id)?.let { f -> f(null) } }, 15_000)
    }

    @Volatile private var httpBase = ""
    @Volatile private var httpToken = ""
    @Volatile private var httpTrust = false

    /** Descarrega uma imagem do HA (ex.: /api/camera_proxy/camera.x) com o token; devolve o bitmap na main thread (null se falhar). */
    fun fetchImage(path: String, cb: (android.graphics.Bitmap?) -> Unit) {
        val base = httpBase; val token = httpToken; val trust = httpTrust
        if (base.isEmpty()) { main.post { cb(null) }; return }
        Thread {
            var bmp: android.graphics.Bitmap? = null
            try {
                val url = java.net.URL(if (path.startsWith("http")) path else base + path)
                val c = url.openConnection() as java.net.HttpURLConnection
                if (c is javax.net.ssl.HttpsURLConnection && trust) {
                    val tm = object : javax.net.ssl.X509TrustManager {
                        override fun checkClientTrusted(chain: Array<out java.security.cert.X509Certificate>?, a: String?) {}
                        override fun checkServerTrusted(chain: Array<out java.security.cert.X509Certificate>?, a: String?) {}
                        override fun getAcceptedIssuers(): Array<java.security.cert.X509Certificate> = emptyArray()
                    }
                    c.sslSocketFactory = javax.net.ssl.SSLContext.getInstance("TLS").apply { init(null, arrayOf(tm), java.security.SecureRandom()) }.socketFactory
                    c.hostnameVerifier = javax.net.ssl.HostnameVerifier { _, _ -> true }
                }
                c.connectTimeout = 6000; c.readTimeout = 10000
                c.setRequestProperty("Authorization", "Bearer $token")
                if (c.responseCode == 200) bmp = android.graphics.BitmapFactory.decodeStream(c.inputStream)
                c.disconnect()
            } catch (_: Exception) {}
            main.post { cb(bmp) }
        }.start()
    }

    /** Guarda definições do Pine3 Wall no HA (partilhadas com o painel web). O HA devolve o modelo atualizado. */
    fun saveSettings(changes: JSONObject) {
        // Atualiza já localmente, para a interface responder logo.
        home?.settings?.let { s -> changes.keys().forEach { k -> s.put(k, changes.get(k)) } }
        notifyMain { it.onHome() }
        Thread {
            try {
                val msg = JSONObject().put("id", ids.incrementAndGet()).put("type", "pine3_wall/settings")
                changes.keys().forEach { k -> msg.put(k, changes.get(k)) }
                ws?.send(msg.toString())
            } catch (_: Exception) {}
        }.start()
    }

    /** Explica uma falha de ligação em português, com a ação provável. */
    fun describe(e: Exception): String = when {
        e is java.net.UnknownHostException -> Tr.s("não encontro \"${e.message}\". Usa o IP do HA (ex.: 192.168.1.10), o Android não resolve nomes .local", "cannot find \"${e.message}\". Use the HA IP (e.g. 192.168.1.10), Android does not resolve .local names")
        e is java.net.ConnectException -> Tr.s("ligação recusada. Confirma o endereço e a porta (normalmente 8123)", "connection refused. Check the address and port (usually 8123)")
        e is java.net.SocketTimeoutException -> Tr.s("tempo esgotado. O tablet está na mesma rede do HA?", "timed out. Is the tablet on the same network as HA?")
        e is javax.net.ssl.SSLException -> Tr.s("erro de certificado HTTPS. Ativa \"Aceitar certificado auto-assinado\"", "HTTPS certificate error. Turn on \"Accept self-signed certificate\"")
        e is IOException && (e.message ?: "").startsWith("handshake recusado") -> Tr.s("o HA recusou o WebSocket (${e.message}). O endereço deve ser só http://IP:8123, sem /lovelace", "HA refused the WebSocket (${e.message}). The address must be just http://IP:8123, without /lovelace")
        else -> e.message ?: e.javaClass.simpleName
    }

    /** Estado deste tablet para as entidades do HA (movimento, ecrã, bateria, brilho, página). Só os campos dados. */
    fun reportState(vararg values: Pair<String, Any>) {
        if (!connected || panelId.isEmpty() || values.isEmpty()) return
        Thread {
            try {
                val msg = JSONObject().put("id", ids.incrementAndGet()).put("type", "pine3_wall/panel/state").put("panel_id", panelId)
                values.forEach { (k, v) -> msg.put(k, v) }
                ws?.send(msg.toString())
            } catch (_: Exception) {}
        }.start()
    }

    private val pendingAction = ConcurrentHashMap<Int, (String?) -> Unit>()

    /** Chama um serviço do HA e diz na main thread como correu: null se correu bem, ou a mensagem do erro. */
    fun action(domain: String, service: String, data: JSONObject, cb: (String?) -> Unit) {
        val id = ids.incrementAndGet()
        pendingAction[id] = cb
        val offline = { pendingAction.remove(id)?.let { f -> main.post { f(Tr.s("Sem ligação ao Home Assistant", "Not connected to Home Assistant")) } } }
        Thread {
            try {
                val socket = ws
                if (socket == null) offline()
                else socket.send(JSONObject().put("id", id).put("type", "call_service").put("domain", domain).put("service", service).put("service_data", data).toString())
            } catch (_: Exception) { offline() }
        }.start()
        main.postDelayed({ pendingAction.remove(id) }, 60_000) // o robô pode demorar a responder: não é um erro
    }

    /** Chama um serviço do HA (sem esperar pelo resultado). */
    fun call(domain: String, service: String, entityIds: List<String>, data: JSONObject? = null) {
        if (entityIds.isEmpty()) return
        Thread {
            try {
                val msg = JSONObject().put("id", ids.incrementAndGet()).put("type", "call_service")
                    .put("domain", domain).put("service", service)
                    .put("target", JSONObject().put("entity_id", JSONArray(entityIds)))
                if (data != null) msg.put("service_data", data)
                ws?.send(msg.toString())
            } catch (_: Exception) {}
        }.start()
    }

    private fun loop(url: String, token: String, trustAll: Boolean) {
        var backoff = 2000L
        while (running) {
            var authFailed = false
            try {
                setStatus(Tr.s("A ligar…", "Connecting…"), false)
                session(url, token, trustAll)
                backoff = 2000L
            } catch (e: AuthFailed) {
                authFailed = true
                log("O HA recusou o token")
                setStatus(Tr.s("Token inválido: cria outro token de acesso de longa duração no HA", "Invalid token: create another long-lived access token in HA"), false)
            } catch (e: Exception) {
                if (!running) break
                val why = describe(e)
                log("Falhou: $why")
                setStatus(Tr.s("Sem ligação: ", "No connection: ") + why, false)
            } finally {
                try { ws?.close() } catch (_: Exception) {}
                ws = null
            }
            if (!running) break
            try { Thread.sleep(if (authFailed) 60_000L else backoff) } catch (_: InterruptedException) { break }
            backoff = minOf(backoff * 2, 30_000L)
        }
    }

    private class AuthFailed : Exception()

    private fun session(url: String, token: String, trustAll: Boolean) {
        val socket = MiniWebSocket(url, trustAll, readTimeoutMs = 25_000)
        ws = socket
        log("A ligar a $url")
        socket.connect()
        log("WebSocket aberto")
        var msg = JSONObject(socket.receive() ?: throw IOException("fechado"))
        if (msg.optString("type") != "auth_required") throw IOException("resposta inesperada")
        socket.send(JSONObject().put("type", "auth").put("access_token", token).toString())
        msg = JSONObject(socket.receive() ?: throw IOException("fechado"))
        when (msg.optString("type")) {
            "auth_ok" -> log("Autenticado")
            "auth_invalid" -> throw AuthFailed()
            else -> throw IOException("resposta inesperada")
        }
        setStatus(Tr.s("Ligado", "Connected"), true)
        socket.send(JSONObject().put("id", ID_EVENTS).put("type", "subscribe_events").put("event_type", "state_changed").toString())
        socket.send(JSONObject().put("id", ID_STATES).put("type", "get_states").toString())
        homeId = ID_HOME; homeSubId = ID_HOME_SUB; panelSubId = ID_PANEL
        // o tablet regista-se (dispositivo no HA) e recebe os comandos dos serviços; o modelo vem com o layout deste tablet
        socket.send(JSONObject().put("id", ID_PANEL).put("type", "pine3_wall/panel/connect").put("panel_id", panelId).put("name", panelName)
            .put("model", "${android.os.Build.MANUFACTURER} ${android.os.Build.MODEL}".trim().take(80)).put("app_version", appVersion).toString())
        socket.send(JSONObject().put("id", ID_HOME).put("type", "pine3_wall/home").put("panel_id", panelId).toString())
        socket.send(JSONObject().put("id", ID_HOME_SUB).put("type", "pine3_wall/subscribe").put("panel_id", panelId).toString())

        var lastRx = System.currentTimeMillis()
        while (running) {
            val text = try {
                socket.receive() ?: throw IOException("fechado pelo servidor")
            } catch (e: IdleTimeoutException) {
                if (System.currentTimeMillis() - lastRx > 70_000) throw IOException("sem resposta ao ping")
                socket.send(JSONObject().put("id", ids.incrementAndGet()).put("type", "ping").toString())
                continue
            }
            lastRx = System.currentTimeMillis()
            handle(text)
        }
    }

    private fun handle(text: String) {
        // Filtro barato para o fluxo de state_changed: só analisa entidades que mostramos ou que acordam o ecrã.
        if (text.contains("\"state_changed\"")) {
            val i = text.indexOf("\"entity_id\":\"")
            if (i >= 0) {
                val s = i + 13
                val e = text.indexOf('"', s)
                if (e > s && text.substring(s, e).let { it !in watched && !isBellEntity(it) }) return
            }
            val data = try { JSONObject(text).optJSONObject("event")?.optJSONObject("data") } catch (_: Exception) { null } ?: return
            onStateChanged(data)
            return
        }
        val m = try { JSONObject(text) } catch (_: Exception) { return }
        when (m.optString("type")) {
            "result" -> if (pendingAction.containsKey(m.optInt("id"))) {
                val cb = pendingAction.remove(m.optInt("id"))
                val err = if (m.optBoolean("success")) null else m.optJSONObject("error")?.optString("message").orEmpty().ifBlank { "?" }
                if (cb != null) main.post { cb(err) }
            } else if (pending.containsKey(m.optInt("id"))) {
                val cb = pending.remove(m.optInt("id"))
                val res = if (m.optBoolean("success")) m.optJSONObject("result") ?: JSONObject() else null
                if (cb != null) main.post { cb(res) }
            } else when (val rid = m.optInt("id")) {
                ID_STATES, statesReq -> m.optJSONArray("result")?.let { loadStates(it) }
                homeId -> {
                    if (m.optBoolean("success")) {
                        m.optJSONObject("result")?.let { setHome(it) }
                    } else {
                        val code = m.optJSONObject("error")?.optString("code").orEmpty()
                        log("pine3_wall/home falhou: $code")
                        homeError = Tr.s(
                            "O Pine3 Wall ainda não respondeu no Home Assistant ($code). A tentar de novo… Se não passar, confirma que a integração Pine3 Wall está instalada e carregada (Definições → Dispositivos e serviços).",
                            "Pine3 Wall did not answer in Home Assistant yet ($code). Retrying… If it persists, check that the Pine3 Wall integration is installed and loaded (Settings → Devices & services).",
                        )
                        notifyMain { it.onHome() }
                        retryHome()
                    }
                }
                else -> when {
                    rid == panelSubId -> if (m.optBoolean("success")) { log("Tablet registado no HA"); onPanelConnected?.let { main.post(it) } }
                        else log("pine3_wall/panel/connect falhou: ${m.optJSONObject("error")?.optString("code").orEmpty()}")
                    rid == homeSubId && m.optBoolean("success") -> log("Subscrição do modelo ativa")
                }
            }
            "event" -> when (m.optInt("id")) {
                homeSubId -> m.optJSONObject("event")?.let { setHome(it) }
                // os comandos chegam com o id da subscrição que o HA aceitou (a primeira, ou a de um novo pedido)
                panelSubId -> m.optJSONObject("event")?.let { cmd ->
                    log("Comando: ${cmd.optString("command")}")
                    pendingCommand = cmd to System.currentTimeMillis()
                    main.post { onPanelCommand?.invoke(cmd); listeners.forEach { it.onCommand(cmd) } }
                }
                else -> {}
            }
        }
    }

    /**
     * O HA aceita ligações antes de acabar de carregar as integrações: logo a seguir a um reinício o comando do Pine3 Wall
     * ainda não existe (unknown_command). Volta a pedir o modelo (e a subscrição) a cada 10 s, nesta mesma ligação.
     */
    private fun retryHome() {
        val socket = ws ?: return
        main.postDelayed({
            if (!running || ws !== socket || home != null && homeError == null) return@postDelayed
            Thread {
                try {
                    val hid = ids.incrementAndGet(); val sid = ids.incrementAndGet()
                    homeId = hid; homeSubId = sid
                    socket.send(JSONObject().put("id", hid).put("type", "pine3_wall/home").put("panel_id", panelId).toString())
                    socket.send(JSONObject().put("id", sid).put("type", "pine3_wall/subscribe").put("panel_id", panelId).toString())
                    val pid = ids.incrementAndGet()
                    panelSubId = pid
                    socket.send(JSONObject().put("id", pid).put("type", "pine3_wall/panel/connect").put("panel_id", panelId).put("name", panelName)
                        .put("model", "${android.os.Build.MANUFACTURER} ${android.os.Build.MODEL}".trim().take(80)).put("app_version", appVersion).toString())
                    log("A pedir de novo o modelo da casa")
                } catch (_: Exception) {}
            }.start()
        }, 10_000)
    }

    private fun loadStates(arr: JSONArray) {
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            states[o.optString("entity_id")] = State(o.optString("state"), o.optJSONObject("attributes") ?: JSONObject())
        }
        log("${arr.length()} entidades recebidas")
        notifyMain { it.onStates(emptySet()) }
    }

    @Volatile private var askedMissing: Set<String> = emptySet()
    @Volatile private var statesReq = -1

    private fun setHome(o: JSONObject) {
        try {
            home = Home.parse(o)
            Lay.awaitingLayout = false
            Lay.pending = null
            Fmt.names = home!!.rooms.flatMap { it.devices }.associate { it.id to it.name }
            log("Modelo da casa: ${home?.rooms?.size ?: 0} divisões")
            homeError = null
            recomputeWatched()
            // Entities new to the home (e.g. a routine just added in the Roborock app): their first state may have
            // arrived before the model and been skipped by the filter in handle(). A button rarely changes again, so ask.
            val missing = watched.filter { !states.containsKey(it) }.toSet()
            if ((missing - askedMissing).isNotEmpty()) {
                askedMissing = missing
                val id = ids.incrementAndGet() // HA wants a new, higher id for every request
                statesReq = id
                try { ws?.send(JSONObject().put("id", id).put("type", "get_states").toString()) } catch (_: Exception) {}
            }
        } catch (e: Exception) {
            homeError = "Modelo da casa inválido: ${e.message}"
        }
        notifyMain { it.onHome() }
    }

    private fun onStateChanged(data: JSONObject) {
        val id = data.optString("entity_id")
        val new = data.optJSONObject("new_state")
        if (new == null) { states.remove(id); notifyMain { it.onStates(setOf(id)) }; return }
        val newState = new.optString("state")
        val attrs = new.optJSONObject("attributes") ?: JSONObject()
        val oldState = data.optJSONObject("old_state")?.optString("state")
        states[id] = State(newState, attrs)
        notifyMain { it.onStates(setOf(id)) }

        if (id.startsWith("event.") && attrs.optString("device_class") == "doorbell" && oldState != newState && newState != "unavailable" && newState != "unknown") {
            val at = try { java.time.Instant.parse(newState).toEpochMilli() } catch (_: Exception) { 0L }
            if (Math.abs(System.currentTimeMillis() - at) < 60_000) {
                val type = attrs.optString("event_type", "ring").ifBlank { "ring" }
                val b = Bell(id, type, attrs, System.currentTimeMillis())
                if (type == "ring" || type == "floor_call") pendingBell = b
                notifyMain { it.onBell(id, type, attrs) }
            }
        }

        // Regras que acordam o ecrã (só mudanças de estado; um event.* muda sempre: o estado é a hora do evento).
        if (oldState == newState || newState == "unavailable" || newState == "unknown") return
        val eventType = attrs.optString("event_type")
        for (r in rules) {
            if (r.entity.isBlank()) { if (!(id.startsWith("event.") && attrs.optString("device_class") == "doorbell")) continue }
            else if (!r.entity.equals(id, ignoreCase = true)) continue
            val w = r.whenValue.trim()
            if (w.isEmpty() || w.equals(newState, true) || w.equals(eventType, true)) onWake?.let { cb -> main.post { cb(r) } }
        }
    }
}
