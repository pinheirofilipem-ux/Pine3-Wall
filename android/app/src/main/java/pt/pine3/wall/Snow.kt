package pt.pine3.wall

import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sin
import kotlin.random.Random

/** Os flocos de neve, em dp (o mesmo desenho de snow.js no painel web). */
class Snowfall(private val w: Float, private val h: Float, private val rnd: Random = Random.Default, count: Int = min(110, Math.round(w * h / 11000f))) : Scene {
    class Flake(var x: Float, var y: Float, val size: Float, val fall: Float, val sway: Float, val alpha: Float, var t: Float, val turn: Float, val star: Boolean)

    val flakes: List<Flake> = List(count) { k ->
        val near = rnd.nextFloat().pow(1.6f) // a maioria é pequena e distante; os de perto são maiores, mais rápidos e mais claros
        Flake(rnd.nextFloat() * w, rnd.nextFloat() * h, 1f + near * 2.6f, 14f + near * 34f, 6f + near * 16f, 0.3f + near * 0.5f, rnd.nextFloat() * 6.3f, (rnd.nextFloat() - 0.5f) * 0.8f, k % 6 == 0)
    }

    override fun step(dt: Float) = flakes.forEach { f ->
        f.t += dt; f.y += f.fall * dt
        if (f.y > h + 12f) { f.y = -12f; f.x = rnd.nextFloat() * w }
    }

    override fun draw(c: Canvas, p: Paint, d: Float) {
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
