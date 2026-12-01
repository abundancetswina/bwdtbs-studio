import {Pose, NEUTRAL, Mouth, Pt} from './Rig';

// Animation Engine 2.0 — motion helpers (Phase 1). Everything is a pure function of the frame number,
// so renders are deterministic and any frame can be rendered on its own.

export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
// anticipation/overshoot ease for gestures (slight pull-back, then settle past the target)
export const easeBack = (t: number) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

// Pose timeline: keys [frame, partial pose, transition frames, ease?]. Each key blends in over `dur` frames
// ending at `frame`; fields not named in a key keep their previous value. Linear blending of every field.
export type Key = [number, Partial<Pose>, number?, ((t: number) => number)?];
export const poseAt = (f: number, keys: Key[], base: Pose = NEUTRAL): Pose => {
  let cur: Pose = {...base};
  for (const [at, p, dur = 12, ease = easeInOut] of keys) {
    const t = dur <= 0 ? (f >= at ? 1 : 0) : Math.max(0, Math.min(1, (f - (at - dur)) / dur));
    if (t <= 0) break;
    const k = ease(t), next: Pose = {...cur};
    for (const key of Object.keys(p) as (keyof Pose)[]) next[key] = cur[key] + ((p[key] as number) - cur[key]) * k;
    cur = next;
  }
  return cur;
};
// number timeline with the same rules
export const num = (f: number, keys: [number, number][], ease = easeInOut) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) {
    const [f0, v0] = keys[i - 1], [f1, v1] = keys[i];
    return v0 + (v1 - v0) * ease((f - f0) / (f1 - f0));
  }
  return keys[keys.length - 1][1];
};

// Walk with planted feet. Root moves from x0 (frame f0) to x1 (frame f1) at constant speed; stride is derived
// from speed and cycle length (L = v*P/2), so a foot in stance stays exactly where it was put down.
// After f1 the trailing foot takes one settling step (12 frames) and the root eases forward by L/2.
export type WalkOut = {x: number; feet: {l: Pt; r: Pt; liftL: number; liftR: number}; bob: number; swing: number};
export const walk = (f: number, o: {f0: number; f1: number; x0: number; x1: number; ground: number; s: number; hip: number; period?: number; lift?: number}): WalkOut => {
  const {f0, f1, x0, x1, ground, s, hip} = o;
  const n = Math.max(1, Math.round((f1 - f0) / (o.period ?? 30)));
  const P = (f1 - f0) / n, v = (x1 - x0) / (f1 - f0), L = (v * P) / 2, liftH = o.lift ?? 26;
  const dir = Math.sign(v) || 1;
  const footOff = (u: number) => {  // u in [0,1): stance first half, swing second half
    if (u < 0.5) return {off: L / 2 - L * (u / 0.5), lift: 0};
    const w = (u - 0.5) / 0.5;
    return {off: -L / 2 + L * easeInOut(w), lift: Math.sin(Math.PI * w) * liftH};
  };
  if (f >= f0 && f < f1) {
    const ph = ((f - f0) / P) % 1, x = x0 + v * (f - f0);
    const a = footOff(ph), b = footOff((ph + 0.5) % 1);
    // left foot = a, right foot = b
    return {x, feet: {l: [x - hip + a.off, ground], r: [x + hip + b.off, ground], liftL: a.lift, liftR: b.lift},
      bob: -Math.abs(Math.cos(Math.PI * 2 * ph)) * 6 + 3, swing: Math.sin(Math.PI * 2 * ph) * dir};
  }
  if (f < f0) return {x: x0, feet: {l: [x0 - hip + L / 2, ground], r: [x0 + hip - L / 2, ground], liftL: 0, liftR: 0}, bob: 0, swing: 0};
  // settle: at f1 the left foot has just planted at +L/2, right foot at -L/2 (phase 0)
  const t = Math.min(1, (f - f1) / 12), e = easeInOut(t);
  const x = x1 + (L / 2) * e;
  return {x, feet: {l: [x1 - hip + L / 2, ground], r: [x1 + hip - L / 2 + L * e, ground], liftL: 0, liftR: Math.sin(Math.PI * t) * liftH * 0.7},
    bob: 0, swing: 0};
};

// Lip sync: Rhubarb mouth cues (seconds) -> mouth shape at a frame. Mouth rests (X) outside the line.
export type Cue = {start: number; end: number; value: string};
export const mouthAt = (f: number, cues: Cue[], startFrame: number, fps = 30): Mouth => {
  const t = (f - startFrame) / fps;
  if (t < 0) return 'X';
  for (const c of cues) if (t >= c.start && t < c.end) return c.value as Mouth;
  return 'X';
};
export const speaking = (f: number, cues: Cue[], startFrame: number, fps = 30) => {
  const t = (f - startFrame) / fps;
  return cues.length > 0 && t >= 0 && t < cues[cues.length - 1].start;
};

// Deterministic blinks every ~3–4 s (varies by seed) plus forced blinks at given frames.
export const blinkAt = (f: number, seed: number, extra: number[] = []) => {
  for (const e of extra) if (f >= e && f < e + 4) return true;
  const period = 100 + (seed * 37) % 40;
  return (f + seed * 23) % period < 4;
};
export const breath = (f: number, seed = 0, rate = 1) => Math.sin((f + seed * 17) / (22 / rate));
