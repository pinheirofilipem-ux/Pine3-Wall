// Pine3 Wall - fireworks behind the cards, on the themes marked "fireworks" in schema/tokens.json (Fireworks.kt is its twin on the tablet).
// Each spark's place comes from the age of its burst, so a trail is just the line from where it was a moment ago.

const COLORS = [["#ffd773", "#fff1c9"], ["#8fc7ff", "#ffffff"], ["#ff86b4", "#ffd773"], ["#bda2ff", "#8fc7ff"], ["#ffd773", "#ff9f6b"]]; // most sparks, the others
const MAX = 5; // shells in the sky at once
const DRAG = 1.9;
const rnd = (a, b) => a + Math.random() * (b - a);

export class Fireworks {
  constructor(w, h) {
    Object.assign(this, { w, h, wait: 0.8 });
    // it starts with three shells already open, which is also the still picture when the animations are off
    this.shells = [[0.18, 0.24, 0.55], [0.54, 0.15, 0.95], [0.84, 0.3, 0.4]].map(([x, y, age], k) => {
      const s = this.shell(x * w, y * h, k);
      s.t = s.rise + age;
      return s;
    });
  }

  shell(x, y, k) {
    const willow = k % 4 === 1; // golden, slow, with long falling trails
    const n = willow ? 72 : 60;
    const sparks = Array.from({ length: n }, (_, i) => {
      const a = ((i + rnd(-0.3, 0.3)) / n) * Math.PI * 2, v = 1 - Math.random() ** 2 * 0.65; // most fly far, some fill the middle
      return [Math.cos(a) * v, Math.sin(a) * v];
    });
    return { x, y, from: x + rnd(-0.06, 0.06) * this.w, t: 0, rise: rnd(1, 1.4), life: willow ? 3 : 2.1, tail: willow ? 0.42 : 0.16, fall: willow ? 46 : 24,
      reach: Math.min(this.w, this.h) * rnd(0.19, 0.31), colors: COLORS[willow ? 0 : k % COLORS.length], sparks };
  }

  step(dt) {
    for (const s of this.shells) s.t += dt;
    this.shells = this.shells.filter((s) => s.t < s.rise + s.life);
    this.wait -= dt;
    if (this.wait > 0 || this.shells.length >= MAX) return;
    this.shells.push(this.shell(rnd(0.08, 0.92) * this.w, rnd(0.1, 0.42) * this.h, Math.floor(rnd(0, 20))));
    this.wait = Math.random() < 0.25 ? 0.25 : rnd(0.8, 1.9); // now and then two go up together
  }

  draw(c) {
    for (const s of this.shells) (s.t < s.rise ? drawRise : drawBurst)(c, s, this.h);
  }
}

/** The shell going up: a thin golden line that slows down near the top. */
function drawRise(c, s, h) {
  const at = (t) => { const u = Math.max(0, t / s.rise), e = 1 - (1 - u) ** 2; return [s.from + (s.x - s.from) * e, h + (s.y - h) * e]; };
  c.strokeStyle = "#ffe3a3";
  c.globalAlpha = 0.75 * Math.min(1, (s.rise - s.t) * 5);
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(...at(s.t - 0.09));
  c.lineTo(...at(s.t));
  c.stroke();
}

function drawBurst(c, s) {
  const age = s.t - s.rise, fade = 1 - age / s.life;
  const go = (t) => (s.reach * (1 - Math.exp(-DRAG * t))), drop = (t) => s.fall * (t - (1 - Math.exp(-DRAG * t)) / DRAG); // the air slows the fall too
  const lines = (group, tail, width, alpha) => {
    const t0 = Math.max(0, age - tail), r0 = go(t0), d0 = drop(t0), r1 = go(age), d1 = drop(age);
    c.lineWidth = width;
    c.globalAlpha = alpha;
    c.beginPath();
    s.sparks.forEach(([dx, dy], i) => {
      if ((i % 3 === 0) !== (group === 1)) return;
      c.moveTo(s.x + dx * r0, s.y + dy * r0 + d0);
      c.lineTo(s.x + dx * r1, s.y + dy * r1 + d1);
    });
    c.stroke();
  };
  for (let g = 0; g < 2; g++) {
    // the second colour glitters as it goes out
    const a = Math.min(1, fade * 1.5) * (g && age > s.life * 0.35 ? 0.6 + 0.4 * Math.sin(age * 16) : 1);
    c.strokeStyle = s.colors[g];
    lines(g, s.tail, 5, a * 0.16); // glow
    lines(g, s.tail, 1.3, a * 0.6); // trail
    lines(g, 0.02, 2.6, a); // the spark itself
  }
}

const mini = (x, y, r, c) => `%3Ccircle cx='${x}' cy='${y}' r='${r}' fill='none' stroke='%23${c}' stroke-width='${r * 1.1}' stroke-dasharray='1.2 ${((r * Math.PI * 2) / 12 - 1.2).toFixed(3)}'/%3E`;
export const cssFireworks = `
.bgc.sparkly div{position:relative}
.bgc.sparkly div::after{content:"";position:absolute;inset:0;border-radius:inherit;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64' preserveAspectRatio='xMidYMid slice'%3E${mini(34, 26, 11, "ffd773")}${mini(68, 20, 7, "8fc7ff")}${mini(62, 45, 6, "ff86b4")}%3C/svg%3E") center/cover}
`;
