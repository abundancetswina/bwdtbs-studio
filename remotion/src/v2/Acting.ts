import {Cue} from './Motion';
import {Pt} from './Rig2';

// Animation Engine 2.0 — acting layer. Turns dialogue timing into small, motivated reactions so characters
// behave like actors: the listener holds eye contact, nods at the end of the speaker's phrases, blinks after
// them, lifts the brows on stressed words and otherwise stays still (meaningful silence). The speaker gets head
// beats on stressed syllables. Everything is deterministic (a pure function of the frame).

export type Phrase = {start: number; end: number};   // seconds, relative to the line start
// phrases = runs of speech separated by rests (X) of at least `gap` seconds
export const phrases = (cues: Cue[], gap = 0.18): Phrase[] => {
  const out: Phrase[] = []; let cur: Phrase | null = null;
  for (const c of cues) {
    const rest = c.value === 'X' && c.end - c.start >= gap;
    if (rest) { if (cur) { out.push(cur); cur = null; } continue; }
    if (!cur) cur = {start: c.start, end: c.end}; else cur.end = c.end;
  }
  if (cur) out.push(cur);
  return out;
};
// stressed beats: open-mouth shapes (C/D/E) held for at least `min` seconds after a closed/consonant shape
export const stresses = (cues: Cue[], min = 0.12) => cues.filter((c, i) => ['C', 'D', 'E', 'H'].includes(c.value) && c.end - c.start >= min && (i === 0 || ['A', 'B', 'F', 'G', 'X'].includes(cues[i - 1].value))).map((c) => c.start);

const bump = (t: number, at: number, dur: number) => { const u = (t - at) / dur; return u < 0 || u > 1 ? 0 : Math.sin(Math.PI * u); };

export type Line = {cues: Cue[]; startFrame: number};
// reaction of a LISTENER to one or more lines spoken by someone else
export const listen = (f: number, lines: Line[], o: {fps?: number; strength?: number; seed?: number} = {}) => {
  const fps = o.fps ?? 30, k = o.strength ?? 1;
  let nod = 0, brow = 0, blink = false;
  for (const L of lines) {
    const t = (f - L.startFrame) / fps;
    if (t < -0.5) continue;
    for (const p of phrases(L.cues)) {
      nod += bump(t, p.end + 0.05, 0.45) * 5 * k;              // small nod as a phrase lands
      if (t >= p.end + 0.12 && t < p.end + 0.25) blink = true;  // blink just after it
    }
    for (const st of stresses(L.cues)) brow += bump(t, st, 0.35) * 0.18 * k;
  }
  return {nod, brow: Math.min(0.35, brow), blink};
};
// head beats for the SPEAKER on stressed syllables
export const speak = (f: number, line: Line, o: {fps?: number; strength?: number} = {}) => {
  const fps = o.fps ?? 30, t = (f - line.startFrame) / fps, k = o.strength ?? 1;
  let nod = 0, brow = 0;
  for (const st of stresses(line.cues)) { nod += bump(t, st - 0.04, 0.3) * 3 * k; brow += bump(t, st - 0.04, 0.3) * 0.12 * k; }
  return {nod, brow};
};
// eye contact: eye direction + head turn toward a target point (e.g. the other character's head joint)
export const gaze = (from: Pt, to: Pt, yaw: number) => {
  const dx = to[0] - from[0], dy = to[1] - from[1], d = Math.hypot(dx, dy) || 1;
  const facing = yaw >= 0 ? 1 : -1;
  return {lookX: Math.max(-1, Math.min(1, (dx / d) * 1.2 - facing * Math.min(1, Math.abs(yaw)) * 0.4)), lookY: Math.max(-1, Math.min(1, (dy / d) * 1.4))};
};
// low-frequency idle drift so a still character never looks frozen (kept tiny on purpose)
export const idle = (f: number, seed = 0) => ({tilt: Math.sin((f + seed * 31) / 47) * 1.2, sway: Math.sin((f + seed * 17) / 61) * 0.8});
