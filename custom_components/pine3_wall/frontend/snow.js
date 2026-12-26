// Pine3 Wall - snow falling behind the cards, on the themes marked "snow" in schema/tokens.json (Snow.kt is its twin on the tablet).

const FRAME = 33; // about 30 frames a second: slow flakes need no more, and the glass above is blurred again on each one

export class Snow {
  /** `idle()` says when something covers the panel (a window, the screensaver): the snow stops until it goes. */
  constructor(canvas, idle) {
    this.cv = canvas;
    this.idle = idle;
    this.flakes = [];
  }

  /** `on`: this theme has snow; `moving`: animations are on (without them the flakes stay still). */
  set(on, moving) {
    this.cv.hidden = !on;
    if (on === this.on && moving === this.moving) return;
    this.on = on;
    this.moving = moving && !window.matchMedia?.("(prefers-reduced-motion:reduce)").matches;
    this.stop();
    if (!on) return;
    this.draw(0);
    if (this.moving) this.raf = requestAnimationFrame((n) => this.step(n));
  }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.last = 0; }

  step(now) {
    this.raf = requestAnimationFrame((n) => this.step(n)); // (doesn't run while the page is hidden)
    if (this.last && now - this.last < FRAME - 4) return;
    const dt = this.last ? Math.min(now - this.last, 100) / 1000 : 0;
    this.last = now;
    if (!this.idle()) this.draw(dt);
  }

  fit() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight, r = Math.min(window.devicePixelRatio || 1, 2);
    if (w === this.w && h === this.h && r === this.r) return;
    Object.assign(this, { w, h, r });
    this.cv.width = w * r;
    this.cv.height = h * r;
    const n = Math.min(110, Math.round((w * h) / 11000));
    this.flakes = Array.from({ length: n }, (_, k) => {
      const near = Math.random() ** 1.6; // most are small and far away; the near ones are bigger, faster and brighter
      return { x: Math.random() * w, y: Math.random() * h, size: 1 + near * 2.6, fall: 14 + near * 34, sway: 6 + near * 16, a: 0.3 + near * 0.5,
        t: Math.random() * 6.3, turn: (Math.random() - 0.5) * 0.8, star: k % 6 === 0 };
    });
  }

  draw(dt) {
    this.fit();
    const c = this.cv.getContext("2d"), { w, h, r } = this;
    c.setTransform(r, 0, 0, r, 0, 0);
    c.clearRect(0, 0, w, h);
    c.fillStyle = c.strokeStyle = "#fff";
    c.lineCap = "round";
    for (const f of this.flakes) {
      f.t += dt;
      f.y += f.fall * dt;
      if (f.y > h + 12) { f.y = -12; f.x = Math.random() * w; }
      const x = f.x + Math.sin(f.t * 0.7) * f.sway;
      c.globalAlpha = f.a;
      c.beginPath();
      if (f.star) { // a six-armed crystal
        const s = f.size * 1.6 + 2.5, a = f.t * f.turn;
        for (let k = 0; k < 3; k++) {
          const dx = Math.cos(a + (k * Math.PI) / 3) * s, dy = Math.sin(a + (k * Math.PI) / 3) * s;
          c.moveTo(x - dx, f.y - dy);
          c.lineTo(x + dx, f.y + dy);
        }
        c.lineWidth = 1.1;
        c.stroke();
      } else {
        c.arc(x, f.y, f.size, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.globalAlpha = 1;
  }
}

export const cssSnow = `
.snow{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.snow[hidden]{display:none}
.bgc.snowy div{position:relative}
.bgc.snowy div::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(circle,rgba(255,255,255,.85) 1.6px,transparent 2.2px) 8px 6px/46px 38px,radial-gradient(circle,rgba(255,255,255,.55) 1px,transparent 1.6px) 28px 22px/34px 30px}
`;
