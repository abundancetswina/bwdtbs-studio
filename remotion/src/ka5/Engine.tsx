import {Actor6} from './Actor6';
import {Modern, ModernSet} from './Modern';
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, Easing, useCurrentFrame} from 'remotion';
import {World, Sky} from '../Kit3D';
import {Actor5, Arm3, Pose3, Emo} from './Actor5';
import {Village5, Villa, Eden, Room, Wild, Props, Prop} from './Sets';
import {Post} from '../ka4/Post';

// KA v5 production engine (8 Dec 2026). A daily episode is DATA: a list of shots (camera keys, light preset, set,
// cast with pose/emotion/arm keys). The engine renders them; nothing is rebuilt per video.
// Keyframes: any value can be a constant or [[frame, value], ...] (eased in-out between keys).
export type V3 = [number, number, number];
export type KF<T> = T | [number, T][];
const isK = (v: any) => Array.isArray(v) && v.length > 0 && Array.isArray(v[0]) && typeof v[0][0] === 'number' && v[0].length === 2 && !(typeof v[0][1] === 'number' && v.length === 3 && false);
export const kf = <T,>(v: KF<T> | undefined, f: number, ease = true): T | undefined => {
  if (v === undefined) return undefined;
  if (!isKeys(v)) return v as T;
  const ks = v as [number, T][]; const fr = ks.map((k) => k[0]);
  const opt = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease ? Easing.inOut(Easing.cubic) : undefined} as const;
  const v0 = ks[0][1];
  if (typeof v0 === 'number') return interpolate(f, fr, ks.map((k) => k[1] as number), opt) as T;
  if (Array.isArray(v0)) return (v0 as number[]).map((_, i) => interpolate(f, fr, ks.map((k) => (k[1] as any)[i]), opt)) as T;
  let cur = ks[0][1]; for (const k of ks) if (f >= k[0]) cur = k[1]; return cur; // strings: step
};
// a keyframe list is an array whose items are [frame, value] pairs (a V3 constant is [n, n, n], never pairs)
const isKeys = (v: any) => Array.isArray(v) && v.length > 0 && Array.isArray(v[0]) && v[0].length === 2 && typeof v[0][0] === 'number';

// ---------- light presets + grade (tuned against the reference measurements) ----------
export const LIGHT: Record<string, {sky: Sky; grade: string}> = {
  DAY: {sky: {top: '#3a78c8', mid: '#94c2ea', horizon: '#f2eedc', sun: [-9, 13, 10], sunColor: '#fff0d0', sunI: 2.8, amb: 1.95, fog: [30, 110]}, grade: 'brightness(1.17) contrast(0.84) saturate(0.84)'},
  GOLD: {sky: {top: '#4a62b0', mid: '#e8b090', horizon: '#ffe0b0', sun: [-12, 8, 10], sunColor: '#ffd8a0', sunI: 2.9, amb: 1.85, fog: [28, 100]}, grade: 'brightness(1.17) contrast(0.84) saturate(0.84)'},
  // NIGHT (12 Dec 2026, long-form): cold moonlight, stars; warm practical lights (lamps) come from the set
  NIGHT: {sky: {top: '#0c1230', mid: '#1e2a52', horizon: '#34406a', sun: [8, 12, 6], sunColor: '#a8bcff', sunI: 1.6, amb: 0.95, fog: [14, 70], night: true}, grade: 'brightness(1.25) contrast(0.92) saturate(0.88)'},
  SUNSET: {sky: {top: '#34306e', mid: '#d0786a', horizon: '#ffbe7a', sun: [-16, 3.2, 7], sunColor: '#ffa050', sunI: 3.2, amb: 1.6, fog: [16, 70]}, grade: 'brightness(1.45) contrast(0.84) saturate(0.8)'},
};
const MODERN = ['lounge', 'bedroom', 'classroom', 'street', 'shop'], INDOOR = ['room', 'lounge', 'bedroom', 'classroom', 'shop'];
const VIG = 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(14,8,22,0.3) 100%)';

export type Act = {who: string; p: KF<V3>; rot?: KF<number>; pose?: Pose3; pose2?: Pose3; poseT?: KF<number>; arms?: KF<Arm3>; armTo?: Arm3; armT?: KF<number>;
  emo?: Emo; emo2?: Emo; mix?: KF<number>; gaze?: KF<[number, number]>; headPitch?: KF<number>; headYaw?: KF<number>; lean?: KF<number>;
  talk?: boolean; holds?: 'pouch' | 'bowl' | 'staff' | 'phone'; s?: number; fo?: number; id?: string; tears?: KF<number>};
export type Shot = {rig?: 'v5'|'v6'; id: string; frames: number; light: keyof typeof LIGHT; set?: 'village' | 'villa' | 'eden' | 'room' | 'wild' | ModernSet; fx?: 'wind' | 'quake' | 'fire' | 'voice'; props?: Prop[]; lamp?: KF<number>; glow?: KF<number>; dusk?: boolean; life?: boolean;
  cam: {pos: KF<V3>; look: KF<V3>; fov?: KF<number>}; cast: Act[]; focus?: KF<V3> | null; ap?: number; blur?: number; bloom?: number;
  dust?: {who: number; until: number}; burst?: {at: number; p: V3}; desc?: string};
export type Mouth = Record<string, number[]>;
export type Shapes = Record<string, string>; // one mouth-shape letter per frame and speaker (ka_docs/v6_shapes.mjs); used by rig 'v6' only

const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

const Dust: React.FC<{f: number; pos: (t: number) => V3; until: number}> = ({f, pos, until}) => <>
  {Array.from({length: 12}).map((_, i) => { const born = Math.floor(f / 3) * 3 - i * 3; if (born < 0 || born > until) return null; const age = f - born; const k = age / 36; const p = pos(born);
    return <mesh key={i} position={[p[0] - 0.15 - age * 0.012, 0.05 + age * 0.009, p[2] + Math.sin(i) * 0.15]}><sphereGeometry args={[0.05 + k * 0.18, 8, 6]} /><meshBasicMaterial color="#ead8b4" transparent opacity={Math.max(0, 0.5 - k * 0.55)} depthWrite={false} /></mesh>; })}
</>;

export const ShotView: React.FC<{s: Shot; f: number; start: number; mouth?: Mouth; shapes?: Shapes}> = ({s, f, start, mouth, shapes}) => {
  const Performer: React.FC<any> = s.rig==='v6'? Actor6 : Actor5;
  const L = LIGHT[s.light];
  const p0 = kf(s.cam.pos, f)!, look = kf(s.cam.look, f)!, fov = kf(s.cam.fov, f) ?? 40;
  const pos: V3 = s.fx === 'quake' ? [p0[0] + Math.sin(f * 1.7) * 0.07 + Math.sin(f * 4.1) * 0.03, p0[1] + Math.sin(f * 2.3) * 0.05, p0[2]] : p0;
  const shot = {from: pos, to: pos, look, fov, frames: 1};
  const focus = s.focus === null ? null : kf(s.focus ?? undefined, f);
  return <AbsoluteFill style={{filter: L.grade}}><World f={f} shot={shot} sky={L.sky} clouds={!L.sky.night && !INDOOR.includes(s.set ?? '')} stars={!!L.sky.night} grade={VIG}>
    {MODERN.includes(s.set ?? '') ? <Modern set={s.set as ModernSet} f={f + start} night={!!L.sky.night} lamp={kf(s.lamp, f) ?? 1} /> : s.set === 'eden' ? <Eden f={f + start} glow={kf(s.glow, f) ?? 0} /> : s.set === 'room' ? <Room f={f + start} night={!!L.sky.night} lamp={kf(s.lamp, f) ?? 1} />
      : s.set === 'wild' ? <Wild f={f + start} fx={s.fx} glow={kf(s.glow, f) ?? 0} /> : <Village5 f={f + start} dusk={s.dusk} life={s.life} />}
    {s.props && <Props items={s.props} f={f + start} lf={f} />}
    {s.set === 'villa' && <Villa f={f} />}
    {s.cast.map((a, i) => {
      const ff = f + (a.fo ?? 0);
      const mk = a.who.split('_')[0]; // costume variants (mara_cloak) share the speaker's mouth track
      const talkO = a.talk && mouth?.[mk] ? mouth[mk][start + f] ?? 0 : undefined;
      return <Performer key={i} who={a.who} p={kf(a.p, f)!} rot={kf(a.rot, f)} f={ff} pose={a.pose} pose2={a.pose2} poseT={kf(a.poseT, f)} arms={kf(a.arms, f)}
        armBlend={a.armTo ? [a.armTo, kf(a.armT, f) ?? 0] : undefined} emo={a.emo} emo2={a.emo2} mixT={kf(a.mix, f)} gaze={kf(a.gaze, f)}
        headPitch={kf(a.headPitch, f)} headYaw={kf(a.headYaw, f)} lean={kf(a.lean, f)} talkO={talkO} holds={a.holds} tears={kf(a.tears, f)} s={a.s} shape={a.talk && shapes?.[mk] ? [-1, 0, 1].map((k) => shapes[mk][start + f + k] ?? 'X').join('') : undefined} id={`${s.id}_${i}`} />;
    })}
    {s.dust && <Dust f={f} until={s.dust.until} pos={(t) => kf(s.cast[s.dust!.who].p, t)!} />}
    {s.burst && f > s.burst.at && Array.from({length: 8}).map((_, i) => { const a = f - s.burst!.at, k = a / 26, p = s.burst!.p;
      return <mesh key={'b' + i} position={[p[0] + Math.cos(i) * (0.2 + k * 0.7), 0.06 + k * 0.12, p[2] + Math.sin(i * 2) * (0.2 + k * 0.55)]}><sphereGeometry args={[0.08 + k * 0.22, 8, 6]} /><meshBasicMaterial color="#ead8b4" transparent opacity={Math.max(0, 0.55 - k * 0.6)} depthWrite={false} /></mesh>; })}
    {focus ? <Post sky={[L.sky.top, L.sky.mid, L.sky.horizon]} focus={dist(pos, focus)} aperture={s.ap ?? 0.004} maxblur={s.blur ?? 0.012} bloom={s.bloom ?? 0.18} /> : null}
  </World></AbsoluteFill>;
};

export type Episode = {id: string; shots: Shot[]; mouth?: Mouth; shapes?: Shapes};
export const starts = (ep: Episode) => { let t = 0; return ep.shots.map((s) => { const a = t; t += s.frames; return a; }); };
export const total = (ep: Episode) => ep.shots.reduce((a, s) => a + s.frames, 0);

const Inner: React.FC<{s: Shot; start: number; mouth?: Mouth; shapes?: Shapes}> = ({s, start, mouth, shapes}) => { const f = useCurrentFrame(); return <ShotView s={s} f={f} start={start} mouth={mouth} shapes={shapes} />; };
export const EpisodeView: React.FC<{ep: Episode}> = ({ep}) => {
  const st = starts(ep);
  return <AbsoluteFill style={{background: '#000'}}>{ep.shots.map((s, i) => <Sequence key={s.id} from={st[i]} durationInFrames={s.frames}><Inner s={s} start={st[i]} mouth={ep.mouth} shapes={ep.shapes} /></Sequence>)}</AbsoluteFill>;
};
