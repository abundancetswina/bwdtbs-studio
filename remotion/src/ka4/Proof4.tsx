import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import * as THREE from 'three';
import {World, Ground, Path, Palm, Hill, Box, Animal, Sky, tex, rnd} from '../Kit3D';
import {Stall, Awning, Barrel, Jar} from '../Scenes3D';
import {Actor3, Toon} from '../ka3/Actor3';
import {Post} from './Post';

// Rich Young Ruler proof of concept v4 (8 Dec 2026). Changes vs v3, from the reference analysis:
// detailed Judean houses (door frames, roof beams, parapets, stairs, cloth, plants), olive trees, distant wall,
// background life; lens depth of field + bloom (Post); lifted shadow fill; softer face shading; shots timed to
// the narration (segs.json).
type V3 = [number, number, number];
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};
const ez = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)} as const;
const lin = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const DAY: Sky = {top: '#3a78c8', mid: '#94c2ea', horizon: '#f2eedc', sun: [-9, 13, 10], sunColor: '#fff0d0', sunI: 2.9, amb: 1.55, fog: [30, 110]};
const GOLD: Sky = {top: '#4a62b0', mid: '#e8b090', horizon: '#ffe0b0', sun: [-12, 8, 10], sunColor: '#ffd8a0', sunI: 3.0, amb: 1.45, fog: [28, 100]};
const SUNSET: Sky = {top: '#34306e', mid: '#d0786a', horizon: '#ffbe7a', sun: [-16, 3.2, 7], sunColor: '#ffa050', sunI: 3.3, amb: 1.2, fog: [16, 70]};
const GRADE = 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 56%, rgba(14,8,22,0.34) 100%)';
const Graded: React.FC<{children: React.ReactNode; warm?: boolean}> = ({children, warm}) =>
  <AbsoluteFill style={{filter: warm ? 'brightness(1.32) contrast(0.9) saturate(0.86)' : 'brightness(1.1) contrast(0.88) saturate(0.9)'}}>{children}</AbsoluteFill>;

const std = (c: string, x: any = {}) => <meshStandardMaterial color={c} roughness={0.9} {...x} />;
const wood = (c = '#8a6040') => <meshStandardMaterial map={tex('wood', 1)} color={c} roughness={0.9} />;

// ---------- set pieces ----------
const KHouse: React.FC<{p: V3; w?: number; d?: number; h?: number; c?: string; rot?: number; lit?: boolean; seed?: number; stair?: boolean; cloth?: string; f: number}> =
  ({p, w = 3.4, d = 3, h = 2.8, c = '#ead6b0', rot = 0, lit, seed = 0, stair, cloth, f}) => {
  const fz = d / 2;
  return <group position={p} rotation={[0, rot, 0]}>
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><meshStandardMaterial map={tex('plaster', 1)} color={c} roughness={0.95} /></mesh>
    {/* dirt splash band + base step */}
    <mesh position={[0, 0.22, fz + 0.006]}><planeGeometry args={[w, 0.44]} />{std(new THREE.Color(c).multiplyScalar(0.8).getStyle())}</mesh>
    <Box p={[w * -0.18, 0.06, fz + 0.25]} s={[1.3, 0.12, 0.5]} kind="stone" c="#cfc2a8" />
    {/* parapet + roof beams (vigas) */}
    <mesh position={[0, h + 0.18, fz - 0.06]} castShadow>{<boxGeometry args={[w + 0.06, 0.36, 0.14]} />}{std(new THREE.Color(c).multiplyScalar(0.96).getStyle())}</mesh>
    <mesh position={[0, h + 0.03, 0]} castShadow><boxGeometry args={[w + 0.02, 0.08, d + 0.02]} />{std('#b49a74')}</mesh>
    {Array.from({length: Math.floor(w / 0.55)}).map((_, i) => <mesh key={i} position={[-w / 2 + 0.3 + i * 0.55, h - 0.18, fz + 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.06, 0.07, 0.34, 7]} />{wood('#7a5432')}</mesh>)}
    {/* door: recess, frame, lintel */}
    <mesh position={[w * -0.18, 0.95, fz + 0.004]}><planeGeometry args={[0.86, 1.8]} />{std(lit ? '#ffc070' : '#3a2418', lit ? {emissive: '#ffa040', emissiveIntensity: 1.3} : {})}</mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[w * -0.18 + s * 0.48, 0.95, fz + 0.06]} castShadow><boxGeometry args={[0.12, 1.9, 0.12]} />{wood()}</mesh>)}
    <mesh position={[w * -0.18, 1.95, fz + 0.08]} castShadow><boxGeometry args={[1.25, 0.16, 0.18]} />{wood('#6a4628')}</mesh>
    {!lit && <mesh position={[w * -0.18 + 0.22, 0.95, fz + 0.03]} rotation={[0, 0.6, 0]}><boxGeometry args={[0.44, 1.75, 0.05]} />{wood('#7a5636')}</mesh>}
    {/* window with frame + grille */}
    <group position={[w * 0.24, h * 0.62, fz + 0.01]}>
      <mesh><planeGeometry args={[0.55, 0.6]} />{std(lit ? '#ffd890' : '#2e2018', lit ? {emissive: '#ffc060', emissiveIntensity: 1.1} : {})}</mesh>
      <mesh position={[0, -0.34, 0.06]} castShadow><boxGeometry args={[0.75, 0.07, 0.16]} />{wood()}</mesh>
      {[-0.12, 0.12].map((x) => <mesh key={x} position={[x, 0, 0.03]}><boxGeometry args={[0.035, 0.6, 0.03]} />{wood('#5a3a22')}</mesh>)}
      {lit === undefined || !lit ? <Jar p={[0.2, -0.33, 0.1]} s={0.45} c="#b8683a" /> : null}
    </group>
    {/* outside stair to the roof */}
    {stair && Array.from({length: 7}).map((_, i) => <Box key={i} p={[w / 2 - 0.45, 0.2 + i * 0.38, fz + 0.45 - 0.0]} s={[0.8, 0.4 + i * 0.38 * 0, 0.5]} kind="stone" c="#d8c8a6" rot={[0, 0, 0]} />)}
    {stair && Array.from({length: 7}).map((_, i) => <mesh key={'s' + i} position={[w / 2 + 0.05 - i * 0.3, 0.19 * (i + 1), fz + 0.45]} castShadow receiveShadow><boxGeometry args={[0.3, 0.38 * (i + 1), 0.7]} /><meshStandardMaterial map={tex('stone', 1)} color="#d6c6a2" roughness={1} /></mesh>)}
    {/* cloth over the parapet */}
    {cloth && <mesh position={[w * 0.1, h - 0.05, fz + 0.09]} rotation={[0.05 + Math.sin(f / 23 + seed) * 0.04, 0, 0]} castShadow><boxGeometry args={[0.9, 0.85, 0.02]} />{std(cloth, {side: THREE.DoubleSide})}</mesh>}
    {/* potted plant */}
    <group position={[w * 0.38, 0, fz + 0.35]}><mesh position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.2, 0.14, 0.4, 12]} />{std('#b0603a')}</mesh>
      {Array.from({length: 7}).map((_, i) => <mesh key={i} position={[Math.cos(i) * 0.12, 0.55 + rnd(i + seed) * 0.15, Math.sin(i) * 0.12]} castShadow><icosahedronGeometry args={[0.13, 0]} />{std(['#4f8a3a', '#6a9a42', '#3f7a32'][i % 3], {flatShading: true})}</mesh>)}</group>
  </group>;
};
const Olive: React.FC<{p: V3; s?: number; f: number; seed?: number}> = ({p, s = 1, f, seed = 0}) => (
  <group position={p} scale={s} rotation={[0, seed, Math.sin(f / 45 + seed) * 0.015]}>
    {[[0, 0.15], [0.25, -0.2]].map(([tx, tz], i) => <mesh key={i} position={[tx * 0.4, 0.8, tz * 0.4]} rotation={[tz, 0, -tx]} castShadow><cylinderGeometry args={[0.07, 0.16, 1.7, 7]} />{std('#6a5a48', {flatShading: true})}</mesh>)}
    {Array.from({length: 9}).map((_, i) => { const a = rnd(i * 3 + seed) * 6.28, r = 0.35 + rnd(i + seed) * 0.45;
      return <mesh key={i} position={[Math.cos(a) * r, 1.75 + rnd(i * 7 + seed) * 0.6, Math.sin(a) * r]} castShadow receiveShadow scale={[1, 0.62, 1]}><icosahedronGeometry args={[0.48 + rnd(i * 11) * 0.2, 1]} />{std(['#7f9a5e', '#6e8a52', '#93a86e'][i % 3], {flatShading: true})}</mesh>; })}
  </group>
);
const Cypress: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => <mesh position={[p[0], p[1] + 2.4 * s, p[2]]} scale={[s, s, s]} castShadow><coneGeometry args={[0.55, 4.8, 9]} />{std('#3f5a34', {flatShading: true})}</mesh>;
const Tufts: React.FC<{x0: number; x1: number; z: number; n?: number; seed?: number}> = ({x0, x1, z, n = 40, seed = 0}) => <>
  {Array.from({length: n}).map((_, i) => <mesh key={i} position={[x0 + rnd(i + seed) * (x1 - x0), 0.1, z + (rnd(i * 3 + seed) - 0.5) * 0.5]} rotation={[0, rnd(i) * 3, (rnd(i * 5) - 0.5) * 0.4]} castShadow><coneGeometry args={[0.05, 0.24 + rnd(i * 7) * 0.12, 4]} />{std(['#7a8a3a', '#9a9a4a', '#6a7a34'][i % 3], {flatShading: true})}</mesh>)}
</>;
const Birds: React.FC<{f: number; y?: number}> = ({f, y = 9}) => <>
  {Array.from({length: 5}).map((_, i) => { const x = -30 + ((f * 0.06 + i * 3.1) % 50), fl = Math.sin(f / 3 + i) * 0.5;
    return <group key={i} position={[x, y + rnd(i) * 2, -14 - i * 2]}>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.18, 0, 0]} rotation={[0, 0, s * fl]}><boxGeometry args={[0.36, 0.03, 0.08]} /><meshBasicMaterial color="#2a2430" /></mesh>)}</group>; })}
</>;

const Village: React.FC<{f: number; dusk?: boolean}> = ({f, dusk}) => <>
  <Ground kind="sand" color={dusk ? '#f0d8c0' : '#ffffff'} />
  <Path from={[-40, 0, 0.4]} to={[30, 0, 0.4]} w={3.4} kind="dirt" />
  {[-14, -10, -6, -2, 2, 6, 10].map((x, i) => <KHouse key={i} f={f} seed={i} p={[x * 1.05, 0, -4.4 - (i % 2) * 0.6]} w={3.4} d={3} h={2.7 + (i % 3) * 0.9}
    c={['#efdcb6', '#e2cca2', '#f2e4c8', '#e8d0a8'][i % 4]} lit={dusk && i % 2 === 0} stair={i === 3 || i === 6} cloth={i % 3 === 1 ? ['#b8322f', '#2e7a78', '#d89a20'][i % 3] : undefined} />)}
  {[-8, -1, 6].map((x, i) => <KHouse key={'f' + i} f={f} seed={10 + i} p={[x * 1.3, 0, 6.6]} w={3.2} d={3} h={2.8 + i * 0.5} rot={Math.PI} c="#e8d4ae" lit={dusk && i === 1} />)}
  <Awning p={[-2.2, 0, -2.75]} c="#2e7a78" />
  <Stall p={[3.6, 0, -2.2]} />
  {[[-4.6, 0, -2.4], [-4.1, 0, -2.1], [7.2, 0, -2.5]].map((p, i) => <Barrel key={i} p={p as V3} s={0.9} />)}
  {[[-0.8, 0, -2.6], [-0.5, 0, -2.4], [5.2, 0, -2.6], [-7.6, 0, -2.5]].map((p, i) => <Jar key={i} p={p as V3} c={i % 2 ? '#c88a5a' : '#a85a30'} />)}
  <Palm p={[-6.2, 0, -2.2]} f={f} s={1.2} /><Palm p={[8.4, 0, -2.6]} f={f} seed={2} />
  <Olive p={[1.9, 0, -2.9]} s={0.85} f={f} seed={1} /><Olive p={[-11.5, 0, -2.6]} s={1.1} f={f} seed={4} /><Olive p={[-25, 0, 4.2]} s={1.2} f={f} seed={7} />
  <Animal p={[6.0, 0, -1.4]} f={f} kind="donkey" rot={-0.6} s={0.9} />
  <Tufts x0={-30} x1={20} z={-1.6} n={70} /><Tufts x0={-30} x1={20} z={2.4} n={70} seed={9} />
  {/* distant town wall, gate tower, cypress, hills */}
  <Box p={[-6, 1.6, -26]} s={[60, 3.2, 1]} kind="stone" c="#cdbb98" /><Box p={[-2, 2.6, -25.6]} s={[3.2, 5.2, 2.2]} kind="stone" c="#c4b08c" />
  {[-18, -12, 4, 12, 18].map((x, i) => <Cypress key={i} p={[x, 0, -22 - (i % 2) * 2]} s={0.9 + rnd(i) * 0.3} />)}
  <Hill p={[-26, -3, -60]} r={30} h={12} c={dusk ? '#a88a7a' : '#b8b088'} /><Hill p={[20, -4, -70]} r={34} h={14} c={dusk ? '#9a7a7a' : '#a8a890'} /><Hill p={[-4, -6, -95]} r={44} h={18} c={dusk ? '#8a6a7a' : '#a8a8a0'} />
  {Array.from({length: 30}).map((_, i) => <mesh key={i} position={[-20 + (i * 1.37) % 40, 0.02, -0.9 + ((i * 0.73) % 2.6)]} receiveShadow castShadow><sphereGeometry args={[0.04 + (i % 3) * 0.02, 6, 4]} /><meshStandardMaterial color="#a08a6a" roughness={1} /></mesh>)}
  <Birds f={f} />
</>;

const Dust: React.FC<{f: number; x: (t: number) => number; until: number; z?: number}> = ({f, x, until, z = 0}) => <>
  {Array.from({length: 12}).map((_, i) => { const born = Math.floor(f / 3) * 3 - i * 3; if (born < 0 || born > until) return null; const age = f - born; const k = age / 36;
    return <mesh key={i} position={[x(born) - 0.15 - age * 0.012, 0.05 + age * 0.009, z + Math.sin(i) * 0.15]}><sphereGeometry args={[0.05 + k * 0.18, 8, 6]} /><meshBasicMaterial color="#ead8b4" transparent opacity={Math.max(0, 0.5 - k * 0.55)} depthWrite={false} /></mesh>; })}
</>;
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const lerpV = (a: V3, b: V3, t: number): V3 => a.map((v, i) => v + (b[i] - v) * t) as V3;

// shot timing (frames at 30 fps) fitted to the narration: see ka4/segs.json
// S1 0-48 open | S2 48-126 run+kneel ("knelt" ≈ 3.2 s) | S3 126-228 ruler asks | S4 228-303 "loved him" | S5 303-348 sad | S6 348-450 walk away
const runX = (t: number) => interpolate(t, [0, 54, 66], [-7.2, -0.25, 0.1], {...lin, easing: Easing.out(Easing.quad)});

export const PROOF4: Record<string, Sc> = {
  k4_open: {frames: 48, amb: 'crowd', desc: 'KA v4 S1: crane down over sunlit rooftops to the young ruler outside his villa as he starts to run', render: (f) => {
    const t = interpolate(f, [0, 44], [0, 1], {...lin, easing: Easing.inOut(Easing.cubic)});
    const pos = lerpV([-8.5, 10.5, 15.5], [-17.1, 1.2, 4.2], t), look = lerpV([-15.5, 1.2, -6], [-19.4, 1.15, 0], t);
    const shot = {from: pos, to: pos, look, fov: 44, frames: 1};
    const go = interpolate(f, [26, 34], [0, 1], ez);
    const rx = -20 + interpolate(f, [28, 48], [0, 0.9], {...lin, easing: Easing.in(Easing.quad)});
    return <Graded><World f={f} shot={shot} sky={GOLD} clouds grade={GRADE}>
      <Village f={f} />
      <Box p={[-20, 1.9, -2.6]} s={[6, 3.8, 0.4]} c="#f4ecd8" kind="plaster" />
      {[-22.4, -21.2, -18.8, -17.6].map((x, i) => <mesh key={i} position={[x, 1.6, -2.1]} castShadow><cylinderGeometry args={[0.16, 0.18, 3.2, 14]} /><meshStandardMaterial color="#f8f0e0" roughness={0.6} /></mesh>)}
      <Box p={[-20, 3.9, -2.2]} s={[6.4, 0.3, 1.2]} c="#e8dcc0" />
      <Box p={[-19.1, 0.22, -0.6]} s={[0.7, 0.44, 0.45]} c="#7a4a26" kind="wood" />
      {Array.from({length: 14}).map((_, i) => <mesh key={i} position={[-19.35 + (i % 5) * 0.12, 0.47 + Math.floor(i / 5) * 0.05, -0.68 + (i % 3) * 0.1]}><cylinderGeometry args={[0.05, 0.05, 0.02, 12]} /><meshStandardMaterial color="#ffd040" metalness={0.85} roughness={0.25} emissive="#7a5a00" /></mesh>)}
      <Actor3 who="ruler" p={[rx, 0, 0.2]} rot={0.15 + go * (Math.PI / 2 - 0.15)} f={f} pose={go > 0.5 ? 'run' : 'stand'} emo="anxious" arms={go > 0.5 ? 'down' : 'heart'} gaze={[0.6, 0]} id="o4_r" />
      <Actor3 who="servant" p={[-21.1, 0, -0.7]} rot={0.4 + go * 0.8} f={f} emo={go > 0.5 ? 'surprised' : 'neutral'} arms="reach" id="o4_s" s={0.97} />
      <Post sky={[GOLD.top, GOLD.mid, GOLD.horizon]} focus={dist(pos, [rx, 1, 0.2])} aperture={0.0025} bloom={0.3} />
    </World></Graded>;
  }},
  k4_run: {frames: 78, amb: 'wind', desc: 'KA v4 S2: low tracking shot; the ruler runs down the village road, slows (anticipation) and drops to his knees before Jesus', render: (f) => {
    const rx = runX(f);
    const kneelT = interpolate(f, [50, 66], [0, 1], ez);
    const cx = Math.min(rx, 0.1);
    const two = interpolate(f, [44, 74], [0, 1], ez);
    const pos = lerpV([cx + 2.4, 0.5, 2.8], [1.9, 0.78, 3.7], two), look = lerpV([cx + 0.1, 0.95, 0.2], [0.75, 0.95, 0.15], two);
    const shot = {from: pos, to: pos, look, fov: 46, frames: 1};
    return <Graded><World f={f} shot={shot} sky={DAY} clouds grade={GRADE}>
      <Village f={f} />
      <Actor3 who="jesus" p={[1.3, 0, 0.1]} rot={-Math.PI / 2 + 0.5 * kneelT + 0.15} f={f} emo={kneelT > 0.3 ? 'compassion' : 'neutral'} gaze={[0, kneelT * 0.5]} headPitch={kneelT * 0.18} id="r4_j" />
      <Actor3 who="peter" p={[2.7, 0, -1.7]} rot={-1.2} f={f} emo={f > 40 ? 'surprised' : 'neutral'} id="r4_p" />
      <Actor3 who="john" p={[3.0, 0, 1.4]} rot={-1.9} f={f} emo="neutral" id="r4_jo" />
      <Actor3 who="villwoman" p={[-4.2, 0, -2.2]} rot={interpolate(f, [6, 22], [0, 0.9], ez)} f={f} emo="surprised" arms="heart" id="r4_vw" />
      <Actor3 who="villager" p={[-1.9, 0, -2.0]} rot={interpolate(f, [20, 36], [0.3, 1.1], ez)} f={f} emo="anxious" id="r4_v" />
      <Actor3 who="ruler" p={[rx, 0, 0.2]} rot={Math.PI / 2} f={f + 20} pose="run" pose2="kneel" poseT={kneelT} arms={kneelT > 0.5 ? 'pray' : 'down'} emo="anxious" emo2="surprised" mixT={kneelT * 0.3}
        gaze={[0, -0.3 * kneelT]} headPitch={-0.25 * kneelT} lean={interpolate(f, [40, 52, 62], [0, -0.18, 0.1], ez)} id="r4_r" />
      <Dust f={f} x={runX} until={58} z={0.2} />
      {f > 60 && Array.from({length: 8}).map((_, i) => { const a = f - 60, k = a / 26; return <mesh key={i} position={[0.1 + Math.cos(i) * (0.2 + k * 0.7), 0.06 + k * 0.12, 0.2 + Math.sin(i * 2) * (0.2 + k * 0.55)]}><sphereGeometry args={[0.08 + k * 0.22, 8, 6]} /><meshBasicMaterial color="#ead8b4" transparent opacity={Math.max(0, 0.55 - k * 0.6)} depthWrite={false} /></mesh>; })}
      <Post sky={[DAY.top, DAY.mid, DAY.horizon]} focus={dist(pos, [Math.min(rx, 0.6), 0.9, 0.2])} aperture={0.0035} bloom={0.25} />
    </World></Graded>;
  }},
  k4_ask: {frames: 102, amb: 'room', desc: 'KA v4 S3: over Jesus\' shoulder, the kneeling ruler looks up and asks "Good Teacher, what shall I do that I may inherit eternal life?" (Mark 10:17)', render: (f) => {
    const t = interpolate(f, [0, 102], [0, 1], ez);
    const pos = lerpV([2.6, 1.55, 1.25], [2.25, 1.45, 0.95], t), look: V3 = [0.15, 0.85, 0.2];
    const shot = {from: pos, to: pos, look, fov: 40, frames: 1};
    const talk = f >= 4 && f < 103;
    return <Graded><World f={f} shot={shot} sky={DAY} clouds grade={GRADE}>
      <Village f={f} />
      <Actor3 who="jesus" p={[1.3, 0, 0.1]} rot={-Math.PI / 2 + 0.65} f={f} emo="compassion" gaze={[0, 0.5]} headPitch={0.2} id="a4_j" />
      <Actor3 who="ruler" p={[0.1, 0, 0.2]} rot={Math.PI / 2 + 0.25} f={f + 120} pose="kneel" arms={f > 40 ? 'open' : 'pray'} emo="anxious" emo2="joy" mixT={interpolate(f, [50, 80], [0, 0.45], ez)} talk={talk}
        gaze={[0.3, -0.55]} headPitch={-0.32} id="a4_r" />
      <Actor3 who="peter" p={[2.7, 0, -1.7]} rot={-1.2} f={f} emo="neutral" id="a4_p" />
      <Post sky={[DAY.top, DAY.mid, DAY.horizon]} focus={dist(pos, [0.1, 0.95, 0.2])} aperture={0.006} bloom={0.25} />
    </World></Graded>;
  }},
  k4_love: {frames: 75, amb: 'room', desc: 'KA v4 S4: low close-up past the ruler\'s blurred shoulder: Jesus looks at him and loves him (Mark 10:21); warm rim light, slow push-in', render: (f) => {
    const t = interpolate(f, [8, 60], [0, 1], ez);
    const pos = lerpV([-0.55, 0.95, 0.95], [-0.2, 1.05, 0.78], interpolate(f, [0, 75], [0, 1], ez)), look: V3 = [1.3, 1.52, 0.1];
    const shot = {from: pos, to: pos, look, fov: 32, frames: 1};
    return <Graded><World f={f} shot={shot} sky={GOLD} clouds grade={GRADE}>
      <Village f={f} />
      <pointLight position={[2.6, 2.4, -1.2]} intensity={3} distance={4} color="#ffd8a0" />
      <Actor3 who="jesus" p={[1.3, 0, 0.1]} rot={-Math.PI / 2 + 0.55} f={f} emo="compassion" emo2="love" mixT={t} gaze={[-0.25, 0.55]} headPitch={0.16} headYaw={-0.12 * t} arms={t > 0.6 ? 'heart' : 'down'} id="l4_j" />
      <Actor3 who="ruler" p={[0.1, 0, 0.2]} rot={Math.PI / 2} f={f + 240} pose="kneel" arms="pray" emo="surprised" headPitch={-0.3} id="l4_r" />
      <Actor3 who="peter" p={[2.7, 0, -1.7]} rot={-1.2} f={f} emo="neutral" id="l4_p" />
      <Post sky={[GOLD.top, GOLD.mid, GOLD.horizon]} focus={dist(pos, [1.3, 1.52, 0.1])} aperture={0.009} maxblur={0.016} bloom={0.12} />
    </World></Graded>;
  }},
  k4_sad: {frames: 45, amb: 'room', desc: 'KA v4 S5: close on the ruler: his hopeful smile drains away and his eyes drop ("he was sad at this word", Mark 10:22)', render: (f) => {
    const t = interpolate(f, [2, 30], [0, 1], ez);
    const pos = lerpV([1.95, 0.86, 1.32], [1.75, 0.84, 1.15], interpolate(f, [0, 45], [0, 1], ez)), look: V3 = [0.1, 0.92, 0.2];
    const shot = {from: pos, to: pos, look, fov: 30, frames: 1};
    return <Graded><World f={f} shot={shot} sky={DAY} clouds grade={GRADE}>
      <Village f={f} />
      <Actor3 who="ruler" p={[0.1, 0, 0.2]} rot={Math.PI / 2 - 0.45} f={f + 300} pose="kneel" arms={t > 0.6 ? 'heart' : 'pray'} emo="joy" emo2="sad" mixT={t} headPitch={-0.22 + t * 0.32} gaze={[0.2, -0.5 + t * 1.0]} id="s4_r" />
      <Actor3 who="jesus" p={[1.3, 0, 0.1]} rot={-Math.PI / 2 + 0.55} f={f} emo="love" id="s4_j" />
      <Post sky={[DAY.top, DAY.mid, DAY.horizon]} focus={dist(pos, [0.1, 0.92, 0.2])} aperture={0.009} maxblur={0.016} bloom={0.2} />
    </World></Graded>;
  }},
  k4_away: {frames: 102, amb: 'wind', desc: 'KA v4 S6: sunset; the ruler walks away down the road, head bowed, long shadow behind him, while Jesus watches; the camera cranes up and back', render: (f) => {
    const rx = interpolate(f, [0, 102], [-0.5, -5.0], lin);
    const t = interpolate(f, [0, 102], [0, 1], ez);
    const pos = lerpV([3.3, 1.55, 1.3], [4.8, 3.3, 2.4], t), look = lerpV([-1.0, 1.0, 0.2], [-3.4, 0.6, 0.2], t);
    const shot = {from: pos, to: pos, look, fov: 44, frames: 1};
    return <Graded warm><World f={f} shot={shot} sky={SUNSET} clouds grade={GRADE}>
      <Village f={f} dusk />
      <Actor3 who="jesus" p={[1.3, 0, 0.1]} rot={-Math.PI / 2 - 0.1} f={f} emo="love" emo2="sad" mixT={0.3} headYaw={-0.2} id="w4_j" />
      <Actor3 who="peter" p={[2.7, 0, -1.7]} rot={-1.4} f={f} emo="sad" id="w4_p" />
      <Actor3 who="john" p={[2.2, 0, -2.4]} rot={-1.7} f={f} emo="sad" id="w4_jo" />
      <Actor3 who="ruler" p={[rx, 0, 0.3]} rot={-Math.PI / 2} f={f} pose="walk" emo="sad" headPitch={0.32} id="w4_r" />
      <Post sky={[SUNSET.top, SUNSET.mid, SUNSET.horizon]} focus={dist(pos, [rx, 1, 0.3])} aperture={0.0025} bloom={0.45} />
    </World></Graded>;
  }},
};
