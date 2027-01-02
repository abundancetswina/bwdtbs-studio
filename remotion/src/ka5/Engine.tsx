import {Actor6} from './Actor6';
import {Actor7} from './Actor7';
import * as THREE from 'three';
import {Modern, ModernSet} from './Modern';
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, Easing, useCurrentFrame} from 'remotion';
import {World, Sky} from '../Kit3D';
import {Actor5, Arm3, Pose3, Emo} from './Actor5';
import {Village5, Villa, Eden, Room, Wild, Mount, Props, Prop} from './Sets';
import {Post} from '../ka4/Post';
import {Card} from '../rc/Card';
import {JStreet, Court, Upper, Coins, TempleIn, Field, Sign, CoinSpray, CoinPile, Camp, CampO, Hill, HillO} from '../rc/World';
import {Spring, SpringO} from '../rc/Spring';
import {Shore, GHouse, HillTown, WarmBack, GalProps, GalO} from '../rc/Galilee';
import {Desk, Synagogue, Gate, ScrProps, ScrO, SYN_FIRES, DESK_FIRES, GATE_FIRES} from '../rc/Scribe';
import {Pasture, PasO} from '../rc/Pasture'; // q103: daylight pasture in Canaan
import {TempleSets, TplTags, TplO, TplSet, TPL_SETS, TPL_FIRES} from '../rc/Temple'; // q106: altar court, brother's door, road, judge, map, tablet, Paul's room
import {Mamre, MamO} from '../rc/Mamre'; // q105: the tent by the terebinths of Mamre, heat of the day
import {Ridge, RdgO} from '../rc/Ridge'; // q107: the bare ridge above the plain of the Jordan, Sodom small and far below
import {HeartSets, HrtProps, HrtO, HrtSet, HRT_SETS} from '../rc/Heart'; // q108: washing courtyard, house wall with the weed, lane at dusk; big hands, the root over the heart
import {MarketSets, MktProps, MktO, MktSet, MKT_SETS} from '../rc/Market'; // q110: market lane with the potter's stall, sky and land, Paul's corner; jointed arms
import {SodomSets, SodProps, LinkHands, LinkQ, SodO, SodSet, SOD_SETS} from '../rc/Sodom'; // q109: Sodom lane and gate, the plain with Zoar, a country road; big clasped hands

import {EdenSets, EdnProps, EdnO, EdnSet, EDN_SETS} from '../rc/Eden'; // lf11: Genesis 3: the garden, outside, the east gate, cross, tomb, Bethlehem, the tree of life, parchment; snake, big paper cards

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
  // NIGHTCITY (26 Dec 2026, RC Jerusalem): full Passover moon, clearer air so the Temple reads far away
  NIGHTCITY: {sky: {top: '#0a1232', mid: '#1c2c5c', horizon: '#3a4a7a', sun: [-10, 14, -6], sunColor: '#b0c4ff', sunI: 1.5, amb: 1.0, fog: [40, 260], night: true}, grade: 'brightness(1.22) contrast(0.95) saturate(0.95)'},
  // RC looks (26 Dec 2026): brighter, more saturated night for the card style (lifted, violet shadows; warm practicals from the set)
  RCNIGHT: {sky: {top: '#101848', mid: '#2a3a7a', horizon: '#5a5a9a', sun: [-10, 14, -6], sunColor: '#b8c4ff', sunI: 1.9, amb: 1.35, fog: [40, 260], night: true}, grade: 'brightness(1.16) contrast(1.03) saturate(1.2)'},
  // RCDAY (26 Dec 2026, v4): bright warm morning for the card style (the potter's field, a dawn street)
  RCDAY: {sky: {top: '#3a7ad8', mid: '#9cc8f0', horizon: '#ffe8c8', sun: [-9, 13, 10], sunColor: '#fff0d0', sunI: 2.6, amb: 1.8, fog: [40, 160]}, grade: 'brightness(1.08) contrast(1.02) saturate(1.18)'},
  RCDAWN: {sky: {top: '#4a5ab0', mid: '#e8a898', horizon: '#ffd8a8', sun: [-14, 5, 8], sunColor: '#ffc890', sunI: 2.4, amb: 1.6, fog: [30, 140]}, grade: 'brightness(1.1) contrast(1.02) saturate(1.15)'},
  // q99 (27 Dec 2026): RCSTAR = a deep clear desert night for the star dome (camp set); RCDUSK = the sun going down (Genesis 15:12); RCSEPIA = an aside drawn as an old picture (a labelled custom, not the story)
  RCSTAR: {sky: {top: '#070b2a', mid: '#16205a', horizon: '#3a3a80', sun: [-10, 14, 6], sunColor: '#b8c4ff', sunI: 1.7, amb: 1.25, fog: [60, 300], night: true}, grade: 'brightness(1.14) contrast(1.05) saturate(1.22)'},
  RCDUSK: {sky: {top: '#2a2a70', mid: '#c8607a', horizon: '#ffb070', sun: [-16, 3.4, 20], sunColor: '#ff9a58', sunI: 2.6, amb: 1.35, fog: [40, 200]}, grade: 'brightness(1.1) contrast(1.04) saturate(1.2)'},
  RCSEPIA: {sky: {top: '#b89868', mid: '#d8c090', horizon: '#f0e0b8', sun: [-9, 13, 10], sunColor: '#fff0d0', sunI: 2.4, amb: 1.7, fog: [40, 160]}, grade: 'sepia(0.85) brightness(1.06) contrast(1.06) saturate(0.9)'},
  // q100 (28 Dec 2026): RCGOLD = late warm light over the Galilee hillside (hill set)
  RCGOLD: {sky: {top: '#4a66c0', mid: '#f0b48c', horizon: '#ffe2b4', sun: [-14, 6, 12], sunColor: '#ffd29a', sunI: 2.6, amb: 1.7, fog: [50, 220]}, grade: 'brightness(1.08) contrast(1.03) saturate(1.2)'},
  // q103 (30 Dec 2026): RCNOON = high bright midday over the green pasture (pasture set); RCAFT = the same day, mid afternoon, a little warmer
  RCNOON: {sky: {top: '#2f6fd6', mid: '#8fc4f2', horizon: '#eef2dc', sun: [-6, 18, 8], sunColor: '#fff6e0', sunI: 2.7, amb: 1.8, fog: [70, 300]}, grade: 'brightness(1.05) contrast(1.04) saturate(1.22)'},
  RCAFT: {sky: {top: '#3a6cd0', mid: '#a4c6ee', horizon: '#ffe8c4', sun: [-11, 12, 8], sunColor: '#ffe6b8', sunI: 2.6, amb: 1.75, fog: [70, 300]}, grade: 'brightness(1.06) contrast(1.04) saturate(1.22)'},
  // q105 (31 Dec 2026): RCHEAT = the heat of the day at Mamre: a high white sun, bleached horizon, warm haze (mamre set)
  RCHEAT: {sky: {top: '#3a82dc', mid: '#a8d0f4', horizon: '#f6ecd0', sun: [-5, 19, 7], sunColor: '#fff8e6', sunI: 2.9, amb: 1.7, fog: [60, 260]}, grade: 'brightness(1.05) contrast(1.06) saturate(1.18)'},
  // q107 (1 Jan 2027): the ridge above the plain, late afternoon going to dusk: RCLATE = low gold sun from the west, RCEVE = the sun nearly down (rose), RCBLUE = blue dusk, first stars
  RCLATE: {sky: {top: '#4668c4', mid: '#f2b98c', horizon: '#ffe4b4', sun: [-8, 7, -14], sunColor: '#ffd49a', sunI: 2.7, amb: 1.7, fog: [70, 470]}, grade: 'brightness(1.08) contrast(1.03) saturate(1.2)'},
  RCEVE: {sky: {top: '#3a4ea8', mid: '#e8907a', horizon: '#ffc890', sun: [-9, 4.4, -14], sunColor: '#ffb478', sunI: 2.5, amb: 1.55, fog: [70, 470]}, grade: 'brightness(1.08) contrast(1.04) saturate(1.2)'},
  RCBLUE: {sky: {top: '#141c52', mid: '#454a98', horizon: '#c98a8c', sun: [-9, 3, -14], sunColor: '#c8b4e4', sunI: 1.5, amb: 1.3, fog: [70, 470], night: true}, grade: 'brightness(1.14) contrast(1.04) saturate(1.2)'},
  RCIN: {sky: {top: '#1a1430', mid: '#3a2a4a', horizon: '#5a3a4a', sun: [8, 12, 6], sunColor: '#c8b8ff', sunI: 0.8, amb: 1.2, fog: [20, 90], night: true}, grade: 'brightness(1.12) contrast(1.04) saturate(1.22)'},
  // q109 (2 Jan 2027): RCFIRST = first light over the plain (rose and violet, no sun yet); RCRISE = the sun just up, low from the side, long shadows
  RCFIRST: {sky: {top: '#4650a4', mid: '#d68ca0', horizon: '#ffcf9c', sun: [12, 7, 9], sunColor: '#ffcfa4', sunI: 2.3, amb: 1.7, fog: [70, 420]}, grade: 'brightness(1.08) contrast(1.03) saturate(1.2)'},
  RCRISE: {sky: {top: '#3f6cc8', mid: '#f0b890', horizon: '#ffe6ac', sun: [16, 6, 7], sunColor: '#ffd08a', sunI: 2.8, amb: 1.6, fog: [80, 480]}, grade: 'brightness(1.07) contrast(1.04) saturate(1.22)'},
  // STORM (22 Dec 2026, Genesis 9 q69): heavy grey clouds, dim cold daylight, no rain (add the 'rain' prop if a story needs it)
  STORM: {sky: {top: '#3e4552', mid: '#6c7380', horizon: '#9aa0a6', sun: [-9, 13, 10], sunColor: '#c8ccd4', sunI: 1.7, amb: 1.55, fog: [22, 80]}, grade: 'brightness(1.12) contrast(0.9) saturate(0.7)'},
  SUNSET: {sky: {top: '#34306e', mid: '#d0786a', horizon: '#ffbe7a', sun: [-16, 3.2, 7], sunColor: '#ffa050', sunI: 3.2, amb: 1.6, fog: [16, 70]}, grade: 'brightness(1.45) contrast(0.84) saturate(0.8)'},
};
const MODERN = ['lounge', 'bedroom', 'classroom', 'street', 'shop'], INDOOR = ['room', 'lounge', 'bedroom', 'classroom', 'shop', 'court', 'upper', 'temple', 'house', 'warm', 'desk', 'synagogue', 'gate', 'study' /* q106 */, 'nook', 'aloft' /* q110 */];
const VIG = 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(14,8,22,0.3) 100%)';

export type Act = {who: string; p: KF<V3>; rot?: KF<number>; pose?: Pose3; pose2?: Pose3; poseT?: KF<number>; arms?: KF<Arm3>; armTo?: Arm3; armT?: KF<number>;
  emo?: Emo; emo2?: Emo; mix?: KF<number>; gaze?: KF<[number, number]>; headPitch?: KF<number>; headYaw?: KF<number>; lean?: KF<number>;
  talk?: boolean; holds?: 'pouch' | 'bowl' | 'staff' | 'phone' | 'brick' | 'charger' | 'pen' | 'scroll' | 'hush'; s?: number; fo?: number; id?: string; tears?: KF<number>; /** linear (constant-speed) path, for walks and runs */ lin?: boolean; /** q102: card brightness 0..1 (a dark room) */ dim?: KF<number>; /** q103 card options (rc/Card.tsx): prone head lift, laughing shake, falling tip, sink to the knees, dust */ up?: KF<number>; shake?: KF<number>; tip?: KF<number>; down?: KF<number>; dusty?: KF<number>; /** q105: a truly closed rest mouth on a bearded card (one dark line, the beard's mouth opening covered); never set it on a `talk` shot */ shut?: boolean; /** q108: with shut, a closed mouth line that curves (+1 smile .. -1 turned down) */ smirk?: KF<number>; /** q108 fix round: shutT > 0.5 = shut for part of a shot (a speaker's rest mouth before and after the line); noblink = eyes stay open */ shutT?: KF<number>; noblink?: boolean; /** q109 (rc/Card.tsx): the hand on the screen's left / right goes to a world point (handK = weight 0..1); salt 0..1 = turned to a pillar of salt */ handL?: KF<V3>; handR?: KF<V3>; handK?: KF<number>; /** q109 fix: that arm as one tapering sleeve [half width at the shoulder, at the wrist] in metres */ armW?: KF<[number, number]>; armBack?: boolean; salt?: KF<number>; saltWarm?: KF<number>};
// cine (rig v7 style test, 19 Dec 2026): rim = rim-light colour, rimK = strength, hand = handheld camera drift (m), fg = blurred foreground layer near the camera, flat = keep the old flat grade
export type Cine = {rim?: string; rimK?: number; hand?: number; fg?: 'grass' | 'rocks' | 'wood' | 'none'; flat?: boolean};
export type Shot = {rig?: 'v5'|'v6'|'v7'|'card'; cut?: boolean; xin?: number; /** q108: a non-blending sweep over this many frames instead of the dissolve (card rig) */ wipe?: number; arrive?: number | false; signs?: {p: KF<V3>; w?: number; h?: number; text: KF<string>; kind?: 'wood' | 'stone' | 'paper' | 'clay' | 'gold'; r?: number; tilt?: KF<number>; spin?: KF<number>; /** q101: move at constant speed (a tag that travels with a walker) */ lin?: boolean}[]; spray?: {o: V3; at: number; n?: number; dir?: number}; pile?: V3; coins?: {p: V3; n?: KF<number>; t0?: number; dt?: number}; camp?: Omit<CampO, 'starK' | 'glow' | 'sweep'> & {starK?: KF<number>; glow?: KF<number>; sweep?: KF<number>}; hill?: Omit<HillO, 'key'> & {key?: KF<V3>}; /** q101 spring set: glow / glowY / fan / ripple can be keyframed */ spring?: Omit<SpringO, 'glow' | 'glowY' | 'fan' | 'ripple'> & {glow?: KF<number>; glowY?: KF<number>; fan?: KF<number>; ripple?: KF<number>}; tint?: string; eden?: 'plants' | 'sea'; cine?: Cine; id: string; frames: number; light: keyof typeof LIGHT; set?: 'village' | 'villa' | 'eden' | 'room' | 'wild' | 'mount' | 'jstreet' | 'court' | 'upper' | 'temple' | 'field' | 'camp' | 'hill' | 'spring' | 'shore' | 'house' | 'hilltown' | 'warm' | 'desk' | 'synagogue' | 'gate' | 'pasture' | 'mamre' | 'ridge' | TplSet | HrtSet | SodSet | MktSet | EdnSet | ModernSet; /** lf11 sets and props (rc/Eden.tsx) */ edn?: EdnO; /** q110 sets and props (rc/Market.tsx) */ mkt?: MktO; /** q110 fix round: take the slow roll of another shot number, so a shot can begin exactly where the one before it ends */ rollIdx?: number; /** q108 sets and props (rc/Heart.tsx) */ hrt?: HrtO; /** q109 sets and props (rc/Sodom.tsx) */ sod?: SodO; /** q109: cast[a] and cast[b] hold hands (y = height of the grip, k = 0..1 joined, s = size) */ links?: {a: number; b: number; y?: KF<number>; k?: KF<number>; s?: number}[]; /** q106 sets and camera-fixed labels (rc/Temple.tsx) */ tpl?: TplO; /** q107 ridge set (rc/Ridge.tsx); every value may be keyframed */ rdg?: {[K in keyof RdgO]?: KF<NonNullable<RdgO[K]>>}; /** q105 mamre set (rc/Mamre.tsx); every value may be keyframed */ mam?: {[K in keyof MamO]?: KF<NonNullable<MamO[K]>>}; /** q103 pasture set (rc/Pasture.tsx); every value may be keyframed */ pas?: {[K in keyof PasO]?: KF<NonNullable<PasO[K]>>}; /** q102 Galilee sets and props (rc/Galilee.tsx); values may be keyframed */ gal?: GalO; /** q104 scribe's desk / synagogue / gate of light (rc/Scribe.tsx) */ scr?: ScrO; fx?: 'wind' | 'quake' | 'fire' | 'voice'; props?: Prop[]; lamp?: KF<number>; glow?: KF<number>; dusk?: boolean; life?: boolean;
  cam: {pos: KF<V3>; look: KF<V3>; fov?: KF<number>; /** look at cast[i]'s chest, `lead` frames ahead (leaves space in front of a moving person) */ follow?: {i: number; lead?: number; h?: number; side?: number}}; cast: Act[]; focus?: KF<V3> | null; ap?: number; blur?: number; bloom?: number;
  dust?: {who: number; until: number}; burst?: {at: number; p: V3}; desc?: string};
export type Mouth = Record<string, number[]>;
export type Shapes = Record<string, string>; // one mouth-shape letter per frame and speaker (ka_docs/v6_shapes.mjs); used by rig 'v6' only

const L0n = (l: string) => !!LIGHT[l]?.sky.night;
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

const Dust: React.FC<{f: number; pos: (t: number) => V3; until: number}> = ({f, pos, until}) => <>
  {Array.from({length: 12}).map((_, i) => { const born = Math.floor(f / 3) * 3 - i * 3; if (born < 0 || born > until) return null; const age = f - born; const k = age / 36; const p = pos(born);
    return <mesh key={i} position={[p[0] - 0.15 - age * 0.012, 0.05 + age * 0.009, p[2] + Math.sin(i) * 0.15]}><sphereGeometry args={[0.05 + k * 0.18, 8, 6]} /><meshBasicMaterial color="#ead8b4" transparent opacity={Math.max(0, 0.5 - k * 0.55)} depthWrite={false} /></mesh>; })}
</>;

// past the last frame (the tail under the next shot's moving dissolve) the camera keeps its last velocity instead of stopping
const kfX = (k: any, f: number, F: number): V3 | undefined => { if (f <= F) return kf(k, f) as V3 | undefined; const a = kf(k, F) as V3 | undefined, b = kf(k, F - 1) as V3 | undefined; if (!a || !b) return a; return [0, 1, 2].map((j) => a[j] + (a[j] - b[j]) * (f - F)) as V3; };
export const ShotView: React.FC<{s: Shot; f: number; start: number; mouth?: Mouth; shapes?: Shapes; idx?: number}> = ({s, f, start, mouth, shapes, idx = 0}) => {
  const v7 = s.rig === 'v7';
  const Performer: React.FC<any> = s.rig === 'card' ? Card : v7 ? Actor7 : s.rig==='v6'? Actor6 : Actor5;
  (globalThis as any).RC_TINT = s.tint;
  (globalThis as any).RC_FIRES = s.set === 'synagogue' ? SYN_FIRES : s.set === 'gate' ? GATE_FIRES : s.set === 'desk' ? (s.scr?.real ? DESK_FIRES : []) : s.set === 'court' ? [[-3.2, -2.5], [3.4, -3.2], [0.2, 3.6]] : s.set === 'upper' ? [[0, -1.6], [-2.4, -1.5], [2.4, -1.5]] : s.set === 'temple' ? [[-2.6, -4.2], [-3.5, -3], [3.5, -1], [-3.5, 2.5], [3.5, 4]] : s.set === 'jstreet' ? [[-1.9, 9.25], [1.9, 0.25], [-1.9, -8.75], [1.9, -17.75]] : s.set === 'camp' && L0n(s.light) ? [[1.9, -1.1]] : s.set === 'spring' && (s.spring as any)?.warm ? [[-4, 14]] : []; /* q101 rework: spring.warm = the light over the pool warms nearby cards */
  if (TPL_SETS.includes(s.set as string)) (globalThis as any).RC_FIRES = TPL_FIRES[s.set as string] ?? []; // q106
  if (s.set === 'sodom' && L0n(s.light)) (globalThis as any).RC_FIRES = [[1.1, -5.3], [-1.9, 15], [1.9, 15]]; // q109
  (globalThis as any).RC_FACE = s.edn?.faceRim === undefined ? undefined : kf(s.edn.faceRim as any, f); // lf11: edge light on the faces
  if (s.edn?.fires) (globalThis as any).RC_FIRES = s.edn.fires; // lf11: the light of God's presence warms the cards near it
  (globalThis as any).RC_RIM = s.rig === 'card' ? (s.light === 'RCFIRST' || s.light === 'RCRISE' /* q109 */ || s.light === 'RCDAY' || s.light === 'RCDAWN' || s.light === 'RCGOLD' || s.light === 'RCNOON' || s.light === 'RCAFT' || s.light === 'RCHEAT' || s.light === 'RCLATE' || s.light === 'RCEVE' || s.light === 'RCBLUE' /* q107 */ ? 'rgba(255,238,205,0.6)' : s.set === 'upper' ? 'rgba(130,160,255,0.66)' : INDOOR.includes(s.set ?? '') ? 'rgba(255,186,110,0.62)' : 'rgba(176,196,255,0.58)') : undefined;
  const L0 = LIGHT[s.light], C = s.cine ?? {};
  // v7 cinematic light: less flat ambient, a stronger key, a coloured rim light from behind the subject, a contrast grade instead of the washed one
  const L = v7 && !C.flat ? {sky: {...L0.sky, amb: (L0.sky.amb ?? 1) * 0.8, sunI: (L0.sky.sunI ?? 2.4) * (s.light === 'SUNSET' || s.light === 'GOLD' ? 0.9 : 0.98), fog: [(L0.sky.fog?.[0] ?? 30) * 0.85, (L0.sky.fog?.[1] ?? 100) * 0.9] as [number, number]},
    grade: L0.grade.replace(/contrast\(([\d.]+)\)/, 'contrast(0.99)').replace(/saturate\(([\d.]+)\)/, (_m, v) => `saturate(${Math.min(0.96, +v * 1.04).toFixed(2)}) sepia(0) hue-rotate(-3deg)`).replace(/brightness\(([\d.]+)\)/, (_m, v) => `brightness(${(+v * 0.93).toFixed(2)})`)} : L0;
  const hh = v7 ? C.hand ?? 0.012 : s.rig === 'card' && (s.set === 'hill' || s.set === 'spring' || C.hand != null) ? C.hand ?? 0.03 : 0; /* q101: also the spring set, and any card shot that sets cine.hand */ // hill set (q100): card shots get a gentle handheld drift so quiet shots never park
  const ap = (a: Act, t: number) => kf(a.p, t, !a.lin)!;
  const fl = s.cam.follow, fa = fl ? s.cam.follow && s.cast[fl.i] : undefined;
  const FL = s.frames - 1, card = s.rig === 'card';
  let p1 = kfX(s.cam.pos, f, FL)!; const l1: V3 = fa ? (() => { const q = ap(fa, f + (fl!.lead ?? 0)); return [q[0], q[1] + (fl!.h ?? 1.1), q[2]] as V3; })() : kfX(s.cam.look, f, FL)!, fov = kf(s.cam.fov, f) ?? 40;
  // RC arrival: every card shot lands with a fast eased move (0.45 s) into its composition, then drifts (Ricks Clips: fast move in, never park)
  const arrN = s.arrive === false ? 0 : (s.arrive ?? (card ? 14 : 0));
  if (arrN && f < arrN) { const D = dist(p1, l1), bk = new THREE.Vector3(p1[0] - l1[0], p1[1] - l1[1], p1[2] - l1[2]).normalize(), sd0 = new THREE.Vector3(-bk.z, 0, bk.x).normalize(), sg = idx % 2 ? 1 : -1;
    const e = Math.pow(1 - f / arrN, 3), k = Math.min(1.4, D * 0.22) * e, ks = Math.min(0.9, D * 0.14) * e * sg;
    p1 = [p1[0] + bk.x * k + sd0.x * ks, p1[1] + bk.y * k * 0.5, p1[2] + bk.z * k + sd0.z * ks]; }
  const roll = card ? Math.sin((start + f) * 0.031 + (s.rollIdx ?? idx)) * 1.1 + (arrN && f < arrN ? Math.pow(1 - f / arrN, 2) * 2.4 * (idx % 2 ? -1 : 1) : 0) : 0;
  const p0: V3 = [p1[0] + Math.sin(f * 0.071) * hh + Math.sin(f * 0.19) * hh * 0.25, p1[1] + Math.sin(f * 0.053 + 1) * hh * 0.7, p1[2] + Math.sin(f * 0.037 + 2) * hh * 0.5];
  const look: V3 = [l1[0] + Math.sin(f * 0.045 + 2) * hh * 1.6, l1[1] + Math.sin(f * 0.061) * hh * 1.1, l1[2]];
  const pos: V3 = s.fx === 'quake' ? [p0[0] + Math.sin(f * 1.7) * 0.07 + Math.sin(f * 4.1) * 0.03, p0[1] + Math.sin(f * 2.3) * 0.05, p0[2]] : p0;
  const back = new THREE.Vector3(look[0] - pos[0], 0, look[2] - pos[2]).normalize(), side = new THREE.Vector3(-back.z, 0, back.x);
  const sun = new THREE.Vector3(...((L0.sky.sun ?? [10, 16, 8]) as V3)); const sd = Math.sign(sun.dot(side)) || 1;
  const rd = back.clone().multiplyScalar(0.75).add(side.clone().multiplyScalar(0.65 * sd)).add(new THREE.Vector3(0, 0.55, 0)).normalize();
  const rimC = C.rim ?? (L0.sky.night ? '#9cb6ff' : s.light === 'DAY' ? '#fff3e2' : '#ffdcb4');
  (globalThis as any).KA_EXPO = v7 ? (L0.sky.night ? 1.0 : 0.86) : undefined; // v7.2: lower exposure so cream cloth keeps detail in sun (v5/v6 keep 1.05)
  (globalThis as any).KA_HANDSHADOW = !v7; // v7: hands cast no shadow (they left dark smudges across the chest when praying); v5/v6 unchanged
  if (v7) (globalThis as any).KA_RIM = {c: rimC, k: C.rimK ?? (L0.sky.night ? 0.7 : 0.75), d: [rd.x, rd.y, rd.z]}; else (globalThis as any).KA_RIM = undefined;
  const P0 = kf(s.cam.pos, 0)!, Lk0 = fa ? l1 : kf(s.cam.look, 0)!, fw = new THREE.Vector3(Lk0[0] - P0[0], Lk0[1] - P0[1], Lk0[2] - P0[2]).normalize(), rt = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize();
  const fgAt = (k: number, sideK: number, down: number): V3 => [P0[0] + fw.x * k + rt.x * sideK, Math.max(0, P0[1] + fw.y * k - down), P0[2] + fw.z * k + rt.z * sideK];
  const shot = {from: pos, to: pos, look, fov, frames: 1};
  const lks = (s.links ?? []).map((l) => { const A = ap(s.cast[l.a], f), B = ap(s.cast[l.b], f), aR = (A[0] - B[0]) * side.x + (A[2] - B[2]) * side.z > 0, r = aR ? l.a : l.b, lf0 = aR ? l.b : l.a, k = kf(l.k, f) ?? 1; // q109: who is on the screen's right; the grip is half way between them
    return {r, l: lf0, k, m: {q: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + (kf(l.y, f) ?? 0.82), (A[2] + B[2]) / 2] as V3, k, l: s.cast[lf0].who, r: s.cast[r].who, s: l.s} as LinkQ}; });
  const handOf = (i: number, a: Act, R: boolean): [number, number, number, number] | undefined => { const l = lks.find((x) => (R ? x.l : x.r) === i); if (l) return [...l.m.q, l.k] as any; const h = kf(R ? a.handR : a.handL, f); return h ? [h[0], h[1], h[2], kf(a.handK, f) ?? 1] : undefined; };
  const focus = s.focus === null ? null : kf(s.focus ?? undefined, f);
  return <AbsoluteFill style={{filter: L.grade, transform: roll ? `rotate(${roll.toFixed(3)}deg) scale(${Math.max(1.045, 1.004 + 1.9 * Math.abs(Math.sin(roll * Math.PI / 180))).toFixed(4)})` : undefined /* 28 Dec 2026: the zoom grows with the roll, so the arrival tilt never shows a black corner (q100 frame 0) */}}><World f={f} shot={shot} sky={L.sky} clouds={!L.sky.night && !INDOOR.includes(s.set ?? '') && !s.sod?.fire /* q109: no white clouds over the far fire */} stars={!!L.sky.night && s.set !== 'camp' && s.set !== 'ridge' /* q107: the ridge set draws its own few first stars */} grade={VIG}>
    {MODERN.includes(s.set ?? '') ? <Modern set={s.set as ModernSet} f={f + start} night={!!L.sky.night} lamp={kf(s.lamp, f) ?? 1} /> : s.set === 'eden' ? <Eden f={f + start} glow={kf(s.glow, f) ?? 0} life={s.eden} /> : s.set === 'room' ? <Room f={f + start} night={!!L.sky.night} lamp={kf(s.lamp, f) ?? 1} />
      : s.set === 'wild' ? <Wild f={f + start} fx={s.fx} glow={kf(s.glow, f) ?? 0} /> : s.set === 'mount' ? <Mount f={f + start} glow={kf(s.glow, f) ?? 0} /> : s.set === 'jstreet' ? <JStreet f={f + start} /> : s.set === 'court' ? <Court f={f + start} /> : s.set === 'upper' ? <Upper f={f + start} /> : s.set === 'temple' ? <TempleIn f={f + start} /> : s.set === 'field' ? <Field f={f + start} /> : s.set === 'camp' ? <Camp f={f + start} lf={f} night={!!L.sky.night} o={{...(s.camp ?? {}), starK: kf(s.camp?.starK, f), glow: kf(s.camp?.glow, f), sweep: kf(s.camp?.sweep, f)} as CampO} />  : s.set === 'desk' ? <Desk f={f + start} lf={f} o={s.scr} /> : s.set === 'synagogue' ? <Synagogue f={f + start} lf={f} o={s.scr} /> : s.set === 'gate' ? <Gate f={f + start} lf={f} o={s.scr} /> : s.set === 'shore' ? <Shore f={f + start} lf={f} o={s.gal} /> : s.set === 'house' ? <GHouse f={f + start} lf={f} o={s.gal} /> : s.set === 'hilltown' ? <HillTown f={f + start} lf={f} o={s.gal} /> : s.set === 'warm' ? <WarmBack f={f + start} /> : TPL_SETS.includes(s.set as string) ? <TempleSets set={s.set as string} f={f + start} lf={f} o={s.tpl} /> : SOD_SETS.includes(s.set as string) ? <SodomSets set={s.set as string} f={f + start} lf={f} night={!!L.sky.night} o={s.sod} /> : HRT_SETS.includes(s.set as string) ? <HeartSets set={s.set as string} f={f + start} lf={f} o={s.hrt} /> : MKT_SETS.includes(s.set as string) ? <MarketSets set={s.set as string} f={f + start} lf={f} o={s.mkt} /> : EDN_SETS.includes(s.set as string) ? <EdenSets set={s.set as string} f={f + start} lf={f} light={s.light as string} o={s.edn} /> : s.set === 'hill' ? <Hill f={f + start} lf={f} o={{...(s.hill ?? {}), key: kf(s.hill?.key as any, f) as V3 | undefined, gold: s.hill?.gold ?? s.light === 'RCGOLD'}} /> : s.set === 'ridge' ? <Ridge f={f + start} lf={f} light={s.light as string} voice={mouth?.god?.[start + f] ?? 0} o={Object.fromEntries(Object.entries(s.rdg ?? {}).map(([k, v]) => [k, kf(v as any, f)])) as RdgO} /> : s.set === 'mamre' ? <Mamre f={f + start} lf={f} light={s.light as string} voice={mouth?.god?.[start + f] ?? 0} o={Object.fromEntries(Object.entries(s.mam ?? {}).map(([k, v]) => [k, kf(v as any, f)])) as MamO} /> : s.set === 'pasture' ? <Pasture f={f + start} lf={f} light={s.light as string} voice={mouth?.god?.[start + f] ?? 0} o={Object.fromEntries(Object.entries(s.pas ?? {}).map(([k, v]) => [k, kf(v as any, f)])) as PasO} /> : s.set === 'spring' ? <Spring f={f + start} lf={f} light={s.light as string} o={{...(s.spring ?? {}), glow: kf(s.spring?.glow, f), glowY: kf(s.spring?.glowY, f), fan: kf(s.spring?.fan, f), ripple: kf(s.spring?.ripple, f)} as SpringO} /> : <Village5 f={f + start} dusk={s.dusk} life={s.life} />}
    {s.props && <Props items={s.props} f={f + start} lf={f} />}
    {s.gal && <GalProps o={s.gal} f={f + start} lf={f} />}
    {s.scr?.fg && <ScrProps o={s.scr} f={f + start} lf={f} />}
    {s.tpl && (s.tpl.tags || s.tpl.mem) && <TplTags o={s.tpl} lf={f} />}
    {s.sod && <SodProps o={s.sod} f={f + start} lf={f} />}
    {lks.length > 0 && <LinkHands links={lks.map((l) => l.m)} />}
    {s.hrt && <HrtProps o={s.hrt} f={f + start} lf={f} />}
    {s.edn && <EdnProps o={s.edn} f={f + start} lf={f} light={s.light as string} god={mouth?.god?.[start + f] ?? 0} hiss={mouth?.serpent?.[start + f] ?? 0} />}
    {s.mkt && <MktProps o={s.mkt} f={f + start} lf={f} />}
    {s.signs?.map((g, i) => (kf(g.text as any, f) ?? '') === '' ? null : <Sign key={'sg' + i} p={kf(g.p as any, f, !g.lin) as V3} w={g.w} h={g.h} text={(kf(g.text as any, f) ?? '') as string} kind={g.kind} r={g.r} tilt={kf(g.tilt as any, f) ?? 0} spin={kf(g.spin as any, f) ?? 0} />)}
    {s.spray && <CoinSpray o={s.spray.o} at={s.spray.at} f={f} n={s.spray.n} dir={s.spray.dir} />}
    {s.pile && <CoinPile p={s.pile} />}
    {s.coins && <Coins p={s.coins.p} n={kf(s.coins.n, f) ?? 0} f={f + start} lf={f} t0={s.coins.t0} dt={s.coins.dt} />}
    {v7 && <directionalLight position={[look[0] + rd.x * 12, look[1] + rd.y * 12, look[2] + rd.z * 12]} intensity={L0.sky.night ? 1.4 : 1.5} color={rimC} />}
    {v7 && C.fg && C.fg !== 'none' && [[1.0, -0.5, 0.5], [1.15, 0.55, 0.55], [1.6, -0.85, 0.45]].map(([k, sk, dn], i) => { const q = fgAt(k, sk, dn);
      return <group key={'fg' + i} position={q} rotation={[0, i * 1.3, 0]}>{C.fg === 'grass' ? Array.from({length: 9}).map((_, j) => <mesh key={j} position={[(j % 3 - 1) * 0.05, 0.16, (Math.floor(j / 3) - 1) * 0.05]} rotation={[0.25 * Math.sin(j * 2.1 + f / 30), 0, 0.3 * Math.cos(j * 1.7)]}><coneGeometry args={[0.018, 0.45 + (j % 4) * 0.08, 4]} /><meshStandardMaterial color={j % 2 ? '#6a7a3a' : '#8a8a48'} roughness={1} /></mesh>)
        : C.fg === 'rocks' ? <mesh scale={[0.26, 0.18, 0.22]}><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#8a7458" roughness={1} flatShading /></mesh>
        : <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.06, 0.06, 0.9, 8]} /><meshStandardMaterial color="#6a4a2e" roughness={1} /></mesh>}</group>; })}
    {s.set === 'villa' && <Villa f={f} />}
    {s.cast.map((a, i) => {
      const ff = f + (a.fo ?? 0);
      const mk = a.who.split('_')[0]; // costume variants (mara_cloak) share the speaker's mouth track
      const talkO = a.talk && mouth?.[mk] ? mouth[mk][start + f] ?? 0 : undefined;
      const R0 = (t: number) => kf(a.rot, t) ?? 0, rvAt = (t: number) => (R0(t) - R0(t - 2)) / 2, rv = v7 ? rvAt(f) : 0;
      // v7.1 turns: eyes lead the head, the head leads the shoulders, the pelvis follows and the feet turn last
      const rl = v7 ? [R0(f + 9) - R0(f), R0(f + 6) - R0(f), R0(f + 3) - R0(f), R0(f - 4) - R0(f)] : undefined;
      let dist: number | undefined; if ((v7 || s.rig === 'card') && (a.pose === 'walk' || a.pose === 'run' || a.pose2 === 'walk' || a.pose2 === 'run')) { dist = 0; for (let t = 1; t <= f; t++) { const q0 = ap(a, t - 1), q1 = ap(a, t); dist += Math.hypot(q1[0] - q0[0], q1[2] - q0[2]); } }
      return <Performer key={i} who={a.who} p={ap(a, f)} rot={kf(a.rot, f)} f={ff} pose={a.pose} pose2={a.pose2} poseT={kf(a.poseT, f)} arms={kf(a.arms, f)}
        armBlend={a.armTo ? [a.armTo, kf(a.armT, f) ?? 0] : undefined} emo={a.emo} emo2={a.emo2} mixT={kf(a.mix, f)} gaze={kf(a.gaze, f)}
        headPitch={kf(a.headPitch, f)} headYaw={kf(a.headYaw, f)} lean={kf(a.lean, f)} talkO={talkO} holds={a.holds} tears={kf(a.tears, f)} dim={kf(a.dim, f)} up={kf(a.up, f)} shake={kf(a.shake, f)} tip={kf(a.tip, f, false)} down={kf(a.down, f)} dusty={kf(a.dusty, f)} shut={a.shut || (kf(a.shutT, f) ?? 0) > 0.5} noblink={a.noblink} handL={handOf(i, a, false)} handR={handOf(i, a, true)} armW={kf(a.armW, f)} armBack={a.armBack} salt={kf(a.salt, f)} saltWarm={kf(a.saltWarm, f)} smirk={kf(a.smirk, f)} s={a.s} shape={a.talk && shapes?.[mk] ? [-1, 0, 1].map((k) => shapes[mk][start + f + k] ?? 'X').join('') : undefined} id={`${s.id}_${i}`} rotVel={rv} dist={dist} rl={rl} rv={v7 ? [rv, rvAt(f - 4), rvAt(f - 10)] : undefined} />;
    })}
    {s.dust && <Dust f={f} until={s.dust.until} pos={(t) => kf(s.cast[s.dust!.who].p, t)!} />}
    {s.burst && f > s.burst.at && Array.from({length: 8}).map((_, i) => { const a = f - s.burst!.at, k = a / 26, p = s.burst!.p;
      return <mesh key={'b' + i} position={[p[0] + Math.cos(i) * (0.2 + k * 0.7), 0.06 + k * 0.12, p[2] + Math.sin(i * 2) * (0.2 + k * 0.55)]}><sphereGeometry args={[0.08 + k * 0.22, 8, 6]} /><meshBasicMaterial color="#ead8b4" transparent opacity={Math.max(0, 0.55 - k * 0.6)} depthWrite={false} /></mesh>; })}
    {focus ? <Post sky={[L.sky.top, L.sky.mid, L.sky.horizon]} focus={dist(pos, focus)} aperture={s.ap ?? 0.004} maxblur={s.blur ?? 0.012} bloom={s.bloom ?? 0.18} /> : null}
  </World>{s.rig === 'card' && <><AbsoluteFill style={{background: '#2c1622', mixBlendMode: 'lighten', opacity: 0.85}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 52%, rgba(40,14,48,0.42) 100%)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(120,90,200,0.10) 0%, rgba(0,0,0,0) 40%, rgba(255,150,80,0.06) 100%)', mixBlendMode: 'screen'}} /></>}</AbsoluteFill>;
};

export type Episode = {id: string; shots: Shot[]; mouth?: Mouth; shapes?: Shapes};
export const starts = (ep: Episode) => { let t = 0; return ep.shots.map((s) => { const a = t; t += s.frames; return a; }); };
export const total = (ep: Episode) => ep.shots.reduce((a, s) => a + s.frames, 0);

// moving dissolves (card rig): the incoming shot fades in over xin frames (default 8) on top of the outgoing shot, which keeps moving
// for those frames past its end. Shot timing (and so the voice sync) does not change. cut: true keeps a hard cut on a word onset.
const xinOf = (s?: Shot) => !s || s.cut || s.rig !== 'card' ? 0 : s.wipe ?? s.xin ?? 8; /* q108: wipe = frames of a non-blending sweep instead of the dissolve */
const Inner: React.FC<{s: Shot; start: number; mouth?: Mouth; shapes?: Shapes; idx: number; xin: number}> = ({s, start, mouth, shapes, idx, xin}) => { const f = useCurrentFrame();
  const v = <ShotView s={s} f={f} start={start} mouth={mouth} shapes={shapes} idx={idx} />;
  if (s.wipe && xin && f < xin) { const L = ((f + 1) / (xin + 1)) * 150 - 50, R = L + 70; // q108: the incoming shot comes in from the left behind a wide slanted paper-coloured band that sweeps across; every pixel is one picture, the band or the other picture, never a mix, and the two pictures are never both large in one frame
    return <><AbsoluteFill style={{clipPath: `polygon(0% 0%, ${L + 6}% 0%, ${L - 6}% 100%, 0% 100%)`}}>{v}</AbsoluteFill>
      <AbsoluteFill style={{background: '#2c1622', clipPath: `polygon(${L + 6}% 0%, ${R + 6}% 0%, ${R - 6}% 100%, ${L - 6}% 100%)`}} /><AbsoluteFill style={{background: '#e6d9b8', clipPath: `polygon(${L + 7.2}% 0%, ${R + 4.8}% 0%, ${R - 7.2}% 100%, ${L - 4.8}% 100%)`}} /></>; }
  return xin && f < xin ? <AbsoluteFill style={{opacity: Easing.inOut(Easing.quad)((f + 1) / (xin + 1))}}>{v}</AbsoluteFill> : v; };
export const EpisodeView: React.FC<{ep: Episode}> = ({ep}) => {
  const st = starts(ep);
  return <AbsoluteFill style={{background: '#000'}}>{ep.shots.map((s, i) => { const xin = i ? xinOf(s) : 0, tail = xinOf(ep.shots[i + 1]);
    return <Sequence key={s.id} from={st[i]} durationInFrames={s.frames + tail}><Inner s={s} start={st[i]} mouth={ep.mouth} shapes={ep.shapes} idx={i} xin={xin} /></Sequence>; })}</AbsoluteFill>;
};
