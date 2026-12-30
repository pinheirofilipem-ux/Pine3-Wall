// Pine3 Wall - what moves behind the cards on the festive themes: snow (snow.js) or fireworks (fireworks.js).
// This is the canvas and its clock; Backdrop.kt is its twin on the tablet.

const FRAME = 33; // about 30 frames a second is enough, and the glass above is blurred again on each one

export class Backdrop {
  /** `idle()` says when something covers the panel (a window, the screensaver): the scene stops until it goes. */
  constructor(canvas, idle) {
    this.cv = canvas;
    this.idle = idle;
  }

  /** `Scene`: the class to show, or null for none; `moving`: animations are on (without them the scene stays still). */
  set(Scene, moving) {
    this.cv.hidden = !Scene;
    moving = !!moving && !window.matchMedia?.("(prefers-reduced-motion:reduce)").matches;
    if (Scene === this.Scene && moving === this.moving) return;
    if (Scene !== this.Scene) this.scene = null;
    this.Scene = Scene;
    this.moving = moving;
    this.stop();
    if (!Scene) return;
    this.draw(0);
    this.raf = requestAnimationFrame((n) => this.step(n));
  }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.last = 0; }

  step(now) {
    this.raf = requestAnimationFrame((n) => this.step(n)); // (doesn't run while the page is hidden)
    if (!this.moving) { if (this.resized()) this.draw(0); return; }
    if (this.last && now - this.last < FRAME - 4) return;
    const dt = this.last ? Math.min(now - this.last, 100) / 1000 : 0;
    this.last = now;
    if (!this.idle()) this.draw(dt);
  }

  size() { return [this.cv.clientWidth, this.cv.clientHeight, Math.min(window.devicePixelRatio || 1, 2)]; }
  resized() { const [w, h, r] = this.size(); return w !== this.w || h !== this.h || r !== this.r; }

  draw(dt) {
    if (this.resized() || !this.scene) {
      [this.w, this.h, this.r] = this.size();
      this.cv.width = this.w * this.r;
      this.cv.height = this.h * this.r;
      this.scene = new this.Scene(this.w, this.h);
    }
    const c = this.cv.getContext("2d");
    c.setTransform(this.r, 0, 0, this.r, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    c.lineCap = "round";
    this.scene.step(dt);
    this.scene.draw(c);
    c.globalAlpha = 1;
  }
}

export const cssBackdrop = `
.fx{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.fx[hidden]{display:none}
`;
