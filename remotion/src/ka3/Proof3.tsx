import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import * as THREE from 'three';
import {World, Ground, Path, House, Palm, Tree, Hill, Box, Animal, Sky} from '../Kit3D';
import {Stall, Awning, Barrel, Jar} from '../Scenes3D';
import {Actor3, Toon} from './Actor3';

// Rich Young Ruler proof of concept v3 (7 Dec 2026): real 3D village (shadow-mapped sun, fog), 3D toon actors.
type V3 = [number, number, number];
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};
const ez = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)} as const;
const lin = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const lerpV = (f: number, fr: number[], vs: V3[]): V3 => [0, 1, 2].map((i) => interpolate(f, fr, vs.map((v) => v[i]), ez)) as V3;

const DAY: Sky = {top: '#3f7fd0', mid: '#8fc0ea', horizon: '#eaf2f0', sun: [-9, 15, 9], sunColor: '#fff0d0', sunI: 3.0, amb: 1.25, fog: [26, 95]};
const SUNSET: Sky = {top: '#3a3a78', mid: '#d07a6a', horizon: '#ffc080', sun: [-16, 3.6, 7], sunColor: '#ffa860', sunI: 3.4, amb: 1.15, fog: [16, 70]};
const GRADE = 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(10,6,20,0.32) 100%)';

// the village: road along x, houses behind (z<0) and in front (z>3)
const Village: React.FC<{f: number; dusk?: boolean}> = ({f, dusk}) => <>
  <Ground kind="sand" />
  <Path from={[-40, 0, 0.4]} to={[30, 0, 0.4]} w={3.4} kind="dirt" />
  {[-6, -2, 2, 6, 10, -10, -14].map((x, i) => <House key={i} p={[x * 1.05, 0, -4.4 - (i % 2) * 0.6]} w={3.4} d={3} h={2.7 + (i % 3) * 0.9} c={['#efdcb6', '#e2cca2', '#f2e4c8'][i % 3]} lit={dusk && i % 2 === 0} />)}
  {[-8, -1, 6].map((x, i) => <House key={'f' + i} p={[x * 1.3, 0, 6.6]} w={3.2} d={3} h={2.8 + i * 0.5} rot={Math.PI} c="#e8d4ae" />)}
  <Awning p={[-2.2, 0, -2.75]} c="#2e7a78" />
  <Stall p={[3.6, 0, -2.2]} />
  {[[-4.6, 0, -2.4], [-4.1, 0, -2.1], [7.2, 0, -2.5]].map((p, i) => <Barrel key={i} p={p as V3} s={0.9} />)}
  {[[-0.8, 0, -2.6], [-0.5, 0, -2.4], [5.2, 0, -2.6]].map((p, i) => <Jar key={i} p={p as V3} c={i % 2 ? '#c88a5a' : '#a85a30'} />)}
  <Palm p={[-6.2, 0, -2.2]} f={f} s={1.2} /><Palm p={[8.4, 0, -2.6]} f={f} seed={2} />
  <Tree p={[1.8, 0, -3.0]} s={0.75} c="#7a9a4a" f={f} seed={4} /><Tree p={[-12, 0, -12]} s={1.4} f={f} />
  <Animal p={[6.0, 0, -1.4]} f={f} kind="donkey" rot={-0.6} s={0.9} />
  <Hill p={[-26, -3, -60]} r={30} h={12} c={dusk ? '#a88a7a' : '#b8b088'} /><Hill p={[20, -4, -70]} r={34} h={14} c={dusk ? '#9a7a7a' : '#a8a890'} />
  {/* stones on the road */}
  {Array.from({length: 30}).map((_, i) => <mesh key={i} position={[-20 + (i * 1.37) % 40, 0.02, -0.9 + ((i * 0.73) % 2.6)]} receiveShadow castShadow><sphereGeometry args={[0.04 + (i % 3) * 0.02, 6, 4]} /><meshStandardMaterial color="#a08a6a" roughness={1} /></mesh>)}
</>;

const Dust: React.FC<{f: number; x: (t: number) => number; until: number; z?: number}> = ({f, x, until, z = 0}) => <>
  {Array.from({length: 10}).map((_, i) => { const born = Math.floor(f / 4) * 4 - i * 4; if (born < 0 || born > until) return null; const age = f - born; const k = age / 40;
    return <mesh key={i} position={[x(born) - 0.15 - age * 0.01, 0.05 + age * 0.008, z + Math.sin(i) * 0.15]}><sphereGeometry args={[0.04 + k * 0.16, 8, 6]} /><meshBasicMaterial color="#e8d4b0" transparent opacity={Math.max(0, 0.45 - k * 0.5)} depthWrite={false} /></mesh>; })}
</>;

// grade tuned against the reference measurements (black floor, saturation, brightness)
const Graded: React.FC<{children: React.ReactNode; warm?: boolean}> = ({children, warm}) => <AbsoluteFill style={{filter: `brightness(${warm ? 1.45 : 1.2}) contrast(0.96) saturate(${warm ? 0.74 : 0.8})`}}>{children}</AbsoluteFill>;

// ruler path for the run (x over frames)
const runX = (t: number) => interpolate(t, [0, 84, 100], [-9.5, -0.15, 0.1], {...lin, easing: Easing.out(Easing.quad)});

export const PROOF3: Record<string, Sc> = {
  p3_open: {frames: 90, amb: 'crowd', desc: 'KA v3: low-angle hero shot of the young ruler outside his villa, gold chest at his side, a servant with a parasol (young, rich, a ruler)', render: (f) => {
    const shot = {from: [-19.2, 0.3, 3.6] as V3, to: [-19.5, 0.85, 2.7] as V3, look: [-19.9, 1.05, 0] as V3, lookTo: [-20.0, 1.35, 0] as V3, fov: 44, frames: 90};
    return <Graded><World f={f} shot={shot} sky={DAY} clouds grade={GRADE}>
      <Village f={f} />
      <Box p={[-20, 1.9, -2.6]} s={[6, 3.8, 0.4]} c="#f4ecd8" kind="plaster" />
      {[-22.4, -21.2, -18.8, -17.6].map((x, i) => <mesh key={i} position={[x, 1.6, -2.1]} castShadow><cylinderGeometry args={[0.16, 0.18, 3.2, 14]} /><meshStandardMaterial color="#f8f0e0" roughness={0.6} /></mesh>)}
      <Box p={[-20, 3.9, -2.2]} s={[6.4, 0.3, 1.2]} c="#e8dcc0" />
      <Box p={[-19.1, 0.22, -0.3]} s={[0.7, 0.44, 0.45]} c="#7a4a26" kind="wood" />
      {Array.from({length: 14}).map((_, i) => <mesh key={i} position={[-19.35 + (i % 5) * 0.12, 0.47 + Math.floor(i / 5) * 0.05, -0.38 + (i % 3) * 0.1]}><cylinderGeometry args={[0.05, 0.05, 0.02, 12]} /><meshStandardMaterial color="#ffd040" metalness={0.85} roughness={0.25} emissive="#5a4000" /></mesh>)}
      <Actor3 who="ruler" p={[-20, 0, 0]} rot={0.15} f={f} emo="confident" arms="heart" gaze={[0.15, -0.1]} headPitch={-0.08} id="o_r" />
      <Actor3 who="servant" p={[-21.1, 0, -0.7]} rot={0.4} f={f} emo="neutral" arms="reach" id="o_s" s={0.97} />
      <group position={[-20.85, 0, -0.45]}><mesh position={[0, 1.2, 0]} castShadow><cylinderGeometry args={[0.02, 0.02, 2.4, 6]} /><meshStandardMaterial color="#5a3a22" /></mesh>
        <mesh position={[0, 2.35, 0]} castShadow><coneGeometry args={[0.6, 0.25, 16, 1, true]} /><Toon c="#e0b030" side={THREE.DoubleSide} /></mesh></group>
    </World></Graded>;
  }},
  p3_run: {frames: 126, amb: 'wind', desc: 'KA v3: low tracking shot; the ruler runs down the village road, dust at his heels, and drops to his knees before Jesus', render: (f) => {
    const kneelT = interpolate(f, [86, 106], [0, 1], ez);
    const rx = runX(f);
    const cx = Math.min(rx, 0.1);
    const two = interpolate(f, [78, 112], [0, 1], ez); // ease into a two-shot as he kneels
    const mixV = (a: V3, b: V3): V3 => a.map((v, i) => v + (b[i] - v) * two) as V3;
    const shot = {from: mixV([cx + 2.6, 0.45, 2.7], [1.7, 0.75, 3.6]), to: mixV([cx + 2.6, 0.45, 2.7], [1.7, 0.75, 3.6]), look: mixV([cx + 0.2, 0.95, 0.2], [0.75, 0.95, 0.1]), fov: 46, frames: 1};
    return <Graded><World f={f} shot={shot} sky={DAY} clouds grade={GRADE}>
      <Village f={f} />
      <Actor3 who="jesus" p={[1.25, 0, 0.1]} rot={-Math.PI / 2 + 0.8 * kneelT + 0.2} f={f} emo={kneelT > 0.3 ? 'compassion' : 'neutral'} gaze={[0, kneelT * 0.5]} headPitch={kneelT * 0.18} id="r_j" />
      <Actor3 who="peter" p={[2.3, 0, -1.1]} rot={-1.2} f={f} emo={f > 70 ? 'surprised' : 'neutral'} id="r_p" />
      <Actor3 who="john" p={[2.5, 0, 0.9]} rot={-1.9} f={f} emo="neutral" id="r_jo" />
      <Actor3 who="villwoman" p={[-5.2, 0, -2.2]} rot={interpolate(f, [10, 30], [0, 0.9], ez)} f={f} emo="surprised" arms="heart" id="r_vw" />
      <Actor3 who="villager" p={[-2.4, 0, -2.0]} rot={interpolate(f, [40, 60], [0.3, 1.1], ez)} f={f} emo="anxious" id="r_v" />
      <Actor3 who="ruler" p={[rx, 0, 0.2]} rot={Math.PI / 2} f={f} pose="run" pose2="kneel" poseT={kneelT} arms={kneelT > 0.5 ? 'pray' : 'down'} emo="anxious" emo2="surprised" mixT={kneelT * 0.3} gaze={[0, -0.3 * kneelT]} headPitch={-0.25 * kneelT} id="r_r" />
      <Dust f={f} x={runX} until={92} z={0.2} />
      {f > 96 && Array.from({length: 6}).map((_, i) => { const a = f - 96, k = a / 30; return <mesh key={i} position={[0.1 + Math.cos(i) * (0.2 + k * 0.6), 0.06 + k * 0.1, 0.2 + Math.sin(i * 2) * (0.2 + k * 0.5)]}><sphereGeometry args={[0.08 + k * 0.2, 8, 6]} /><meshBasicMaterial color="#e8d4b0" transparent opacity={Math.max(0, 0.5 - k * 0.55)} depthWrite={false} /></mesh>; })}
    </World></Graded>;
  }},
  p3_love: {frames: 96, amb: 'room', desc: 'KA v3: over the kneeling ruler\'s shoulder, a slow push-in on Jesus as He looks at him and loves him (Mark 10:21)', render: (f) => {
    const t = interpolate(f, [18, 70], [0, 1], ez);
    const shot = {from: [-0.75, 1.05, 1.15] as V3, to: [-0.35, 1.18, 0.95] as V3, look: [1.25, 1.42, 0.05] as V3, lookTo: [1.25, 1.5, 0.08] as V3, fov: 34, frames: 96};
    return <Graded><World f={f} shot={shot} sky={DAY} clouds grade={GRADE}>
      <Village f={f} />
      <Actor3 who="jesus" p={[1.25, 0, 0.1]} rot={-Math.PI / 2 + 0.55} f={f} emo="neutral" emo2="love" mixT={t} gaze={[-0.2, 0.55]} headPitch={0.16} headYaw={-0.1 * t} arms={t > 0.7 ? 'bless' : 'down'} id="l_j" />
      <Actor3 who="ruler" p={[0.1, 0, 0.2]} rot={Math.PI / 2} f={f + 120} pose="kneel" arms="pray" emo="surprised" headPitch={-0.25} id="l_r" />
      <Actor3 who="peter" p={[2.3, 0, -1.1]} rot={-1.2} f={f} emo="neutral" id="l_p" />
    </World></Graded>;
  }},
  p3_fade: {frames: 72, amb: 'room', desc: 'KA v3: close on the ruler: his hopeful smile fades as he hears "sell everything"', render: (f) => {
    const t = interpolate(f, [16, 52], [0, 1], ez);
    const shot = {from: [2.1, 0.82, 1.55] as V3, to: [1.85, 0.86, 1.35] as V3, look: [0.1, 0.95, 0.2] as V3, fov: 30, frames: 72};
    return <Graded><World f={f} shot={shot} sky={DAY} clouds grade={GRADE}>
      <Village f={f} />
      <Actor3 who="ruler" p={[0.1, 0, 0.2]} rot={Math.PI / 2 - 0.5} f={f + 220} pose="kneel" arms="pray" emo="joy" emo2="sad" mixT={t} headPitch={-0.2 + t * 0.25} gaze={[0.2, -0.5 + t * 0.9]} id="f_r" />
    </World></Graded>;
  }},
  p3_away: {frames: 114, amb: 'wind', desc: 'KA v3: sunset; the ruler walks away down the road, head bowed, while Jesus watches him go; the camera cranes up and back', render: (f) => {
    const rx = interpolate(f, [0, 114], [-0.4, -5.2], lin);
    const shot = {from: [3.3, 1.55, 1.2] as V3, to: [4.6, 3.1, 2.2] as V3, look: [-1.2, 1.0, 0.2] as V3, lookTo: [-3.6, 0.6, 0.2] as V3, fov: 44, frames: 114};
    return <Graded warm><World f={f} shot={shot} sky={SUNSET} clouds grade={GRADE}>
      <Village f={f} dusk />
      <Actor3 who="jesus" p={[1.25, 0, 0.1]} rot={-Math.PI / 2 - 0.1} f={f} emo="love" headYaw={-0.2} id="a_j" />
      <Actor3 who="peter" p={[2.3, 0, -1.1]} rot={-1.4} f={f} emo="sad" id="a_p" />
      <Actor3 who="ruler" p={[rx, 0, 0.3]} rot={-Math.PI / 2} f={f} pose="walk" emo="sad" headPitch={0.3} id="a_r" />
    </World></Graded>;
  }},
};
