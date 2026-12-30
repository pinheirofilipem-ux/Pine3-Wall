package pt.pine3.wall

import android.graphics.Canvas
import android.graphics.Paint
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.exp
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.random.Random

/**
 * Fogo de artifício, em dp (o mesmo desenho de fireworks.js no painel web). O lugar de cada faísca vem da idade do foguete:
 * o rasto é só a linha desde onde ela estava há um instante. [stroke] é a escala dos traços (mais finos na miniatura).
 */
class Fireworks(private val w: Float, private val h: Float, private val rnd: Random = Random.Default, private val stroke: Float = 1f) : Scene {
    class Shell(val x: Float, val y: Float, val from: Float, val rise: Float, val life: Float, val tail: Float, val fall: Float, val reach: Float, val colors: IntArray, val dx: FloatArray, val dy: FloatArray) {
        var t = 0f
    }

    // começa com três já abertos: é também a imagem quieta quando as animações estão desligadas
    val shells: MutableList<Shell> = listOf(Triple(0.18f, 0.24f, 0.55f), Triple(0.54f, 0.15f, 0.95f), Triple(0.84f, 0.3f, 0.4f))
        .mapIndexed { k, (x, y, age) -> shell(x * w, y * h, k).apply { t = rise + age } }.toMutableList()
    private var wait = 0.8f
    private val pts = FloatArray(MAX_SPARKS * 4)

    private fun rnd(a: Float, b: Float) = a + rnd.nextFloat() * (b - a)

    private fun shell(x: Float, y: Float, k: Int): Shell {
        val willow = k % 4 == 1 // dourado, lento, com rastos compridos a cair
        val n = if (willow) MAX_SPARKS else 60
        val dx = FloatArray(n); val dy = FloatArray(n)
        for (i in 0 until n) {
            val a = (i + rnd(-0.3f, 0.3f)) / n * 2 * PI.toFloat()
            val r = rnd.nextFloat(); val v = 1f - r * r * 0.65f // a maioria voa longe, algumas enchem o meio
            dx[i] = cos(a) * v; dy[i] = sin(a) * v
        }
        return Shell(x, y, x + rnd(-0.06f, 0.06f) * w, rnd(1f, 1.4f), if (willow) 3f else 2.1f, if (willow) 0.42f else 0.16f, if (willow) 46f else 24f,
            min(w, h) * rnd(0.19f, 0.31f), COLORS[if (willow) 0 else k % COLORS.size], dx, dy)
    }

    override fun step(dt: Float) {
        shells.forEach { it.t += dt }
        shells.removeAll { it.t >= it.rise + it.life }
        wait -= dt
        if (wait > 0f || shells.size >= MAX) return
        shells += shell(rnd(0.08f, 0.92f) * w, rnd(0.1f, 0.42f) * h, rnd.nextInt(20))
        wait = if (rnd.nextFloat() < 0.25f) 0.25f else rnd(0.8f, 1.9f) // de vez em quando sobem dois juntos
    }

    override fun draw(c: Canvas, p: Paint, d: Float) {
        p.strokeCap = Paint.Cap.ROUND
        shells.forEach { if (it.t < it.rise) drawRise(c, p, d, it) else drawBurst(c, p, d, it) }
    }

    /** O foguete a subir: um risco dourado fino que abranda perto do topo. */
    private fun drawRise(c: Canvas, p: Paint, d: Float, s: Shell) {
        fun ease(t: Float): Float { val u = 1f - max(0f, t / s.rise); return 1f - u * u }
        val a = ease(s.t - 0.09f); val b = ease(s.t)
        p.color = 0xFFFFE3A3.toInt(); p.alpha = (0.75f * min(1f, (s.rise - s.t) * 5f) * 255).toInt(); p.strokeWidth = 2f * stroke * d
        c.drawLine((s.from + (s.x - s.from) * a) * d, (h + (s.y - h) * a) * d, (s.from + (s.x - s.from) * b) * d, (h + (s.y - h) * b) * d, p)
    }

    private fun drawBurst(c: Canvas, p: Paint, d: Float, s: Shell) {
        val age = s.t - s.rise
        val fade = 1f - age / s.life
        for (g in 0..1) {
            // a segunda cor cintila ao apagar-se
            val a = min(1f, fade * 1.5f) * if (g == 1 && age > s.life * 0.35f) 0.6f + 0.4f * sin(age * 16f) else 1f
            p.color = s.colors[g]
            lines(c, p, d, s, g, age, s.tail, 5f, a * 0.16f) // brilho
            lines(c, p, d, s, g, age, s.tail, 1.3f, a * 0.6f) // rasto
            lines(c, p, d, s, g, age, 0.02f, 2.6f, a) // a faísca
        }
    }

    /** Todas as faíscas de uma cor num só desenho. */
    private fun lines(c: Canvas, p: Paint, d: Float, s: Shell, group: Int, age: Float, tail: Float, width: Float, alpha: Float) {
        val t0 = max(0f, age - tail)
        val e0 = 1f - exp(-DRAG * t0); val e1 = 1f - exp(-DRAG * age)
        val r0 = s.reach * e0; val r1 = s.reach * e1
        val d0 = s.fall * (t0 - e0 / DRAG); val d1 = s.fall * (age - e1 / DRAG) // o ar também trava a queda
        var n = 0
        for (i in s.dx.indices) {
            if ((i % 3 == 0) != (group == 1)) continue
            pts[n++] = (s.x + s.dx[i] * r0) * d; pts[n++] = (s.y + s.dy[i] * r0 + d0) * d
            pts[n++] = (s.x + s.dx[i] * r1) * d; pts[n++] = (s.y + s.dy[i] * r1 + d1) * d
        }
        p.alpha = (alpha.coerceIn(0f, 1f) * 255).toInt(); p.strokeWidth = width * stroke * d
        c.drawLines(pts, 0, n, p)
    }

    companion object {
        const val MAX = 5 // foguetes no céu ao mesmo tempo
        private const val MAX_SPARKS = 72
        private const val DRAG = 1.9f
        /** A cor da maioria das faíscas e a das outras. */
        private val COLORS = arrayOf(
            intArrayOf(0xFFFFD773.toInt(), 0xFFFFF1C9.toInt()), intArrayOf(0xFF8FC7FF.toInt(), 0xFFFFFFFF.toInt()), intArrayOf(0xFFFF86B4.toInt(), 0xFFFFD773.toInt()),
            intArrayOf(0xFFBDA2FF.toInt(), 0xFF8FC7FF.toInt()), intArrayOf(0xFFFFD773.toInt(), 0xFFFF9F6B.toInt()))
    }
}
