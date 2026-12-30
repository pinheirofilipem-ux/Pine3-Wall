package pt.pine3.wall

import android.content.Context
import android.graphics.Canvas
import android.graphics.Paint
import android.view.View
import kotlin.math.min
import kotlin.random.Random

/** O que se mexe por trás dos cartões nos temas festivos, em dp: neve ([Snowfall]) ou fogo de artifício ([Fireworks]). */
interface Scene {
    fun step(dt: Float)
    /** [d]: píxeis por dp. */
    fun draw(c: Canvas, p: Paint, d: Float)
}

/** A cena deste tema para um espaço de [w] por [h] dp; null nos temas sem animação. */
fun Theme.scene(w: Float, h: Float): Scene? = when {
    snow -> Snowfall(w, h)
    fireworks -> Fireworks(w, h)
    else -> null
}

/** A mesma cena, quieta, para a miniatura do tema (um quadrado de 64). */
fun Theme.miniature(): Scene? = when {
    snow -> Snowfall(64f, 64f, Random(4), 9)
    fireworks -> Fireworks(64f, 64f, Random(4), 0.4f)
    else -> null
}

/** Mostra a cena do [theme] por trás dos cartões. Para quando algo a tapa ([idle]) e fica quieta com as animações desligadas. */
class BackdropView(ctx: Context, private val idle: () -> Boolean = { false }) : View(ctx) {
    private val d = resources.displayMetrics.density
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private var scene: Scene? = null
    private var last = 0L
    var theme: Theme? = null
        set(v) {
            if (v === field) return
            field = v
            visibility = if (v != null && (v.snow || v.fireworks)) VISIBLE else GONE
            build(width, height)
        }
    private val tick = object : Runnable {
        override fun run() {
            val run = Elastic.on && isShown && windowVisibility == VISIBLE && !PanelState.sleeping && !idle()
            if (run) {
                val now = android.os.SystemClock.uptimeMillis()
                scene?.step(if (last == 0L) 0f else min(now - last, 100L) / 1000f)
                last = now
                invalidate()
            } else last = 0L
            postDelayed(this, if (run) 33L else 500L) // cerca de 30 imagens por segundo chega
        }
    }

    init { isClickable = false; importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO; visibility = GONE }

    private fun build(w: Int, h: Int) { scene = if (w > 0 && h > 0) theme?.scene(w / d, h / d) else null; invalidate() }

    override fun onAttachedToWindow() { super.onAttachedToWindow(); removeCallbacks(tick); post(tick) }
    override fun onDetachedFromWindow() { removeCallbacks(tick); super.onDetachedFromWindow() }
    override fun onSizeChanged(w: Int, h: Int, ow: Int, oh: Int) = build(w, h)
    override fun onDraw(c: Canvas) { scene?.draw(c, paint, d) }
}
