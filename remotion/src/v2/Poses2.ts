import {Pose2, BASE2, Arm, Leg, HandShape} from './Rig2';
import {easeInOut} from './Motion';

// Pose library + blending for rig v2. A pose is a full Pose2; `P(...)` builds one from BASE2 plus overrides.
export const P = (o: Partial<Pose2>): Pose2 => ({...BASE2, ...o, armL: {...BASE2.armL, ...(o.armL ?? {})}, armR: {...BASE2.armR, ...(o.armR ?? {})},
  legL: {...BASE2.legL, ...(o.legL ?? {})}, legR: {...BASE2.legR, ...(o.legR ?? {})}});

const L = (a: number, b: number, t: number) => a + (b - a) * t;
const blendArm = (a: Arm, b: Arm, t: number): Arm => ({a: L(a.a, b.a, t), b: L(a.b, b.b, t), hand: (t < 0.5 ? a.hand : b.hand) as HandShape,
  target: a.target && b.target ? [L(a.target[0], b.target[0], t), L(a.target[1], b.target[1], t)] : t < 0.5 ? a.target : b.target});
const blendLeg = (a: Leg, b: Leg, t: number): Leg => ({t: L(a.t, b.t, t), k: L(a.k, b.k, t)});
export const blend = (a: Pose2, b: Pose2, t: number): Pose2 => {
  const o: any = {};
  for (const k of Object.keys(a) as (keyof Pose2)[]) {
    const va = a[k] as any, vb = b[k] as any;
    if (typeof va === 'number' && typeof vb === 'number') o[k] = L(va, vb, t);
    else if (k === 'armL' || k === 'armR') o[k] = blendArm(va, vb, t);
    else if (k === 'legL' || k === 'legR') o[k] = blendLeg(va, vb, t);
    else o[k] = t < 0.5 ? va : vb;
  }
  if (a.seat !== undefined || b.seat !== undefined) o.seat = a.seat !== undefined && b.seat !== undefined ? L(a.seat, b.seat, t) : (t < 0.5 ? a.seat : b.seat);
  return o as Pose2;
};
// timeline of full poses: [frame, pose, transition frames, ease]; holds the last pose
export type K2 = [number, Pose2, number?, ((t: number) => number)?];
export const track = (f: number, keys: K2[]): Pose2 => {
  let cur = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [at, p, dur = 15, ease = easeInOut] = keys[i];
    const t = Math.max(0, Math.min(1, (f - (at - dur)) / dur));
    if (t <= 0) break;
    cur = blend(cur, p, ease(t));
  }
  return cur;
};

// ---------- the library (yaw is applied by the caller: P({...KNEEL, yaw: .6})) ----------
export const STAND = P({});
export const STAND_RELAXED = P({armL: {a: 6, b: 18, hand: 'relax'}, armR: {a: 6, b: 18, hand: 'relax'}, tilt: 1});
// one knee down (anticipation / transition): front leg planted, back knee touching
export const KNEEL_ONE = P({lean: 14, legL: {t: 78, k: 78}, legR: {t: -8, k: 96}, armL: {a: 30, b: 50, hand: 'relax'}, armR: {a: 16, b: 30, hand: 'open'}});
// both knees on the ground, upright
export const KNEEL = P({lean: 6, legL: {t: 2, k: 92}, legR: {t: -2, k: 92}, armL: {a: 10, b: 22}, armR: {a: 10, b: 22}});
// fallen at someone's knees: both knees, bowed forward, head down (Luke 5:8)
export const KNEEL_BOW = P({lean: 34, nod: 22, legL: {t: 12, k: 105}, legR: {t: 8, k: 105}, armL: {a: 40, b: 70, hand: 'open'}, armR: {a: 40, b: 70, hand: 'open'},
  brow: 0.6, worry: 0.95, lid: 0.45, smile: -0.5, lookY: 0.8});
export const SIT = P({seat: 0, lean: -4, legL: {t: 86, k: 88}, legR: {t: 84, k: 86}, armL: {a: 18, b: 60}, armR: {a: 18, b: 60}});
export const BOW = P({lean: 40, nod: 18, armL: {a: 4, b: 6}, armR: {a: 4, b: 6}, lid: 0.5});
export const PRAY = P({nod: 10, lid: 0.85, smile: 0.2, armL: {a: 0, b: 0, hand: 'pray', rel: [14, 16]}, armR: {a: 0, b: 0, hand: 'pray', rel: [20, 14]}});
export const OPEN_ARMS = P({armL: {a: 62, b: -8, hand: 'open'}, armR: {a: 62, b: -8, hand: 'open'}, smile: 0.8, brow: 0.3});
export const POINT_R = P({armR: {a: 82, b: 0, hand: 'point'}, armL: {a: 8, b: 12}});
export const TALK_GESTURE = P({armR: {a: 34, b: 72, hand: 'open'}, armL: {a: 10, b: 30, hand: 'relax'}});
export const REACH_R = P({lean: 10, armR: {a: 70, b: 8, hand: 'open'}});
export const RECOIL = P({lean: -12, tilt: 0, armL: {a: 0, b: 0, hand: 'open', rel: [40, -30]}, armR: {a: 0, b: 0, hand: 'open', rel: [55, -40]}, brow: 0.9, worry: 0.8, smile: -0.4, nod: -8});
