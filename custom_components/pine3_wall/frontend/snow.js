// Pine3 Wall - snow falling behind the cards, on the themes marked "snow" in schema/tokens.json (Snow.kt is its twin on the tablet).

export class Snow {
  constructor(w, h) {
    Object.assign(this, { w, h });
    const n = Math.min(110, Math.round((w * h) / 11000));
    this.flakes = Array.from({ length: n }, (_, k) => {
      const near = Math.random() ** 1.6; // most are small and far away; the near ones are bigger, faster and brighter
      return { x: Math.random() * w, y: Math.random() * h, size: 1 + near * 2.6, fall: 14 + near * 34, sway: 6 + near * 16, a: 0.3 + near * 0.5,
        t: Math.random() * 6.3, turn: (Math.random() - 0.5) * 0.8, star: k % 6 === 0 };
    });
  }

  step(dt) {
    for (const f of this.flakes) {
      f.t += dt;
      f.y += f.fall * dt;
      if (f.y > this.h + 12) { f.y = -12; f.x = Math.random() * this.w; }
    }
  }

  draw(c) {
    c.fillStyle = c.strokeStyle = "#fff";
    for (const f of this.flakes) {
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
  }
}

export const cssSnow = `
.bgc.snowy div{position:relative}
.bgc.snowy div::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(circle,rgba(255,255,255,.85) 1.6px,transparent 2.2px) 8px 6px/46px 38px,radial-gradient(circle,rgba(255,255,255,.55) 1px,transparent 1.6px) 28px 22px/34px 30px}
`;
