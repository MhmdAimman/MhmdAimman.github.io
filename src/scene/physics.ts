export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const defaults = { tilt: -0.258, opening: 0.164, zoom: 1 };
export function projection(w: number, h: number, small: boolean) {
  const mobile = w < 760 && !small;
  return {
    cx: w * (small ? 0.5 : mobile ? 0.54 : 0.755),
    cy: h * (mobile ? 0.276 : 0.49),
    rad: small
      ? Math.min(w * 0.22, h * 0.26)
      : mobile
        ? Math.min(w * 0.246, h * 0.136)
        : Math.min(w * 0.141, h * 0.232),
  };
}
export class Gravity {
  view = { ...defaults };
  target = { ...defaults };
  vx = 0;
  vy = 0;
  orbit = 0;
  time = 0;
  speed = 1;
  scroll = 0;
  wave = [0, 0];
  pulse = 10;
  pointer = [10, 10];
  skyOffset = [0, 0];
  pointerActive = false;
  fingers = new Map<number, number[]>();
  pinch = 0;
  moved = 0;
  grab = -1;
  particles = Array.from({ length: 180 }, (_, i) => ({
    r: 1.3 + Math.random() * 1.9,
    a: i * 2.39996,
    speed: 1,
    drift: 0,
    x: 0,
    y: 0,
    inc: (Math.random() - 0.5) * 0.87,
    lift: Math.random() * 0.22,
  }));
  // Slow precession changes the viewing angle independently of the faster orbit.
  get inclination() {
    return (
      this.view.tilt +
      this.scroll * 0.16 +
      0.044 * Math.sin(this.time * 0.28) +
      0.009 * Math.sin(this.time * 0.69)
    );
  }
  get elevation() {
    return this.view.opening + 0.026 * Math.sin(this.time * 0.44);
  }
  reset() {
    this.vx = this.vy = this.orbit = 0;
    this.target = { ...defaults };
    this.grab = -1;
  }
  down(id: number, x: number, y: number, tolerance: number) {
    this.moved = this.vx = this.vy = 0;
    this.fingers.set(id, [x, y]);
    this.grab = this.particles.slice(0, 36).findIndex((p) => Math.hypot(p.x - x, p.y - y) < tolerance);
    if (this.fingers.size === 2) {
      this.grab = -1;
      this.pinch = this.distance();
    }
  }
  distance() {
    const [a, b] = this.fingers.values();
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
  }
  move(id: number, x: number, y: number) {
    this.pointerActive = true;
    this.pointer = [x, y];
    const old = this.fingers.get(id);
    if (!old) return;
    const dx = x - old[0],
      dy = y - old[1];
    this.moved += Math.hypot(dx, dy);
    this.fingers.set(id, [x, y]);
    if (this.fingers.size >= 2) {
      const d = this.distance();
      this.target.zoom = clamp((this.target.zoom * d) / Math.max(0.01, this.pinch), 0.72, 1.36);
      this.pinch = d;
      this.moved = 2;
    } else if (this.grab >= 0) {
      const p = this.particles[this.grab];
      const c = Math.cos(this.inclination),
        s = Math.sin(this.inclination);
      const u = x * c + y * s,
        v = (y * c - x * s) / (this.elevation + 0.36);
      p.r = clamp(Math.hypot(u, v), 1.14, 3.9);
      p.a = Math.atan2(v, u) - this.orbit * 0.12;
      p.inc = 0.36;
      p.lift = 0;
      p.drift = clamp((x * dx + y * dy) * 2, -1.2, 1.2);
      p.speed = clamp(1 + (x * dy - y * dx) * 8, 0.3, 2.8);
    } else {
      this.vx = clamp(dx * 0.24, -0.035, 0.035);
      this.vy = clamp(dy * 0.073, -0.012, 0.012);
      this.rotate(this.vx, this.vy);
    }
  }
  rotate(dx: number, dy: number) {
    this.target.tilt = clamp(this.target.tilt + dx, -0.74, 0.58);
    this.target.opening = clamp(this.target.opening + dy, 0.085, 0.38);
    this.orbit += dx * 2;
  }
  up(id: number, tap: boolean) {
    if (!this.fingers.has(id)) return;
    if (tap && this.moved < 0.05 && this.fingers.size === 1) {
      this.wave = this.fingers.get(id)!;
      this.pulse = 0;
    }
    this.fingers.delete(id);
    this.grab = -1;
  }
  step(dt: number) {
    this.time += dt * this.speed;
    this.pulse += dt;
    for (let axis = 0; axis < 2; axis++) {
      const target = !this.pointerActive ? 0 : clamp(this.pointer[axis], -2, 2);
      this.skyOffset[axis] += (target - this.skyOffset[axis]) * (1 - Math.exp(-dt * 6));
    }
    if (!this.fingers.size) {
      const drag = Math.exp(-dt * 9);
      this.vx *= drag;
      this.vy *= drag;
      this.rotate(this.vx * dt * 55, this.vy * dt * 55);
    }
    for (const k of ['tilt', 'opening', 'zoom'] as const)
      this.view[k] += (this.target[k] - this.view[k]) * (1 - Math.exp(-dt * 12));
  }
}
