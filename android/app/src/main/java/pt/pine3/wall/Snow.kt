package pt.pine3.wall

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.view.View
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sin
import kotlin.random.Random

/** Os flocos de neve, em dp (o mesmo desenho de snow.js no painel web). */
class Snowfall(private val w: Float, private val h: Float, private val rnd: Random = Random.Default, count: Int = min(110, Math.round(w * h / 11000f))) {
    class Flake(var x: Float, var y: Float, val size: Float, val fall: Float, val sway: Float, val alpha: Float, var t: Float, val turn: Float, val star: Boolean)

    val flakes: List<Flake> = List(count) { k ->
        val near = rnd.nextFloat().pow(1.6f) // a maioria é pequena e distante; os de perto são maiores, mais rápidos e mais claros
        Flake(rnd.nextFloat() * w, rnd.nextFloat() * h, 1f + near * 2.6f, 14f + near * 34f, 6f + near * 16f, 0.3f + near * 0.5f, rnd.nextFloat() * 6.3f, (rnd.nextFloat() - 0.5f) * 0.8f, k % 6 == 0)
    }

    fun step(dt: Float) = flakes.forEach { f ->
        f.t += dt; f.y += f.fall * dt
        if (f.y > h + 12f) { f.y = -12f; f.x = rnd.nextFloat() * w }
    }

    fun draw(c: Canvas, p: Paint, d: Float) {
        p.color = Color.WHITE; p.strokeCap = Paint.Cap.ROUND; p.strokeWidth = 1.1f * d
        flakes.forEach { f ->
            p.alpha = (f.alpha * 255).toInt()
            val x = (f.x + sin(f.t * 0.7f) * f.sway) * d; val y = f.y * d
            if (f.star) { // cristal de seis pontas
                val s = (f.size * 1.6f + 2.5f) * d
                for (k in 0 until 3) {
                    val a = f.t * f.turn + k * (PI / 3).toFloat()
                    val dx = cos(a) * s; val dy = sin(a) * s
                    c.drawLine(x - dx, y - dy, x + dx, y + dy, p)
                }
            } else c.drawCircle(x, y, f.size * d, p)
        }
    }
}

/** Neve a cair por trás dos cartões, nos temas com `snow`. Para quando algo a tapa ([idle]) e fica quieta com as animações desligadas. */
class SnowView(ctx: Context, private val idle: () -> Boolean = { false }) : View(ctx) {
    private val d = resources.displayMetrics.density
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private var snow: Snowfall? = null
    private var last = 0L
    private val tick = object : Runnable {
        override fun run() {
            val run = Elastic.on && isShown && windowVisibility == VISIBLE && !PanelState.sleeping && !idle()
            if (run) {
                val now = android.os.SystemClock.uptimeMillis()
                snow?.step(if (last == 0L) 0f else min(now - last, 100L) / 1000f)
                last = now
                invalidate()
            } else last = 0L
            postDelayed(this, if (run) 33L else 500L) // cerca de 30 imagens por segundo chega para flocos lentos
        }
    }

    init { isClickable = false; importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO }

    override fun onAttachedToWindow() { super.onAttachedToWindow(); removeCallbacks(tick); post(tick) }
    override fun onDetachedFromWindow() { removeCallbacks(tick); super.onDetachedFromWindow() }
    override fun onSizeChanged(w: Int, h: Int, ow: Int, oh: Int) { snow = Snowfall(w / d, h / d) }
    override fun onDraw(c: Canvas) { snow?.draw(c, paint, d) }
}
