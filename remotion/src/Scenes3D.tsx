import React from 'react';
import * as THREE from 'three';
import {World, Ground, Path, Tree, Palm, Rock, Hill, Mountain, House, Wall, Box, Lamp, Sheep, Animal, Trough, lerp3, tex, rnd} from './Kit3D';

// Series look (Abundance, 29 Nov 2026): the SAME flat series characters (Toon) standing in rich, lit 3D worlds with
// real perspective, cast shadows, haze and smooth camera moves (like S1E5 and the blacksmith reference).
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};
type V3 = [number, number, number];

const std = (c: string, x: any = {}) => <meshStandardMaterial color={c} roughness={0.85} {...x} />;
export const Barrel: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={s}><mesh position={[0, 0.45, 0]} castShadow receiveShadow><cylinderGeometry args={[0.32, 0.32, 0.9, 18]} /><meshStandardMaterial map={tex('wood', 1)} color="#d8a878" /></mesh>
    {[0.15, 0.75].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.33, 0.02, 6, 24]} />{std('#4a4a50', {metalness: 0.5})}</mesh>)}</group>
);
export const Jar: React.FC<{p: V3; s?: number; c?: string}> = ({p, s = 1, c = '#b8683a'}) => (
  <mesh position={[p[0], p[1] + 0.3 * s, p[2]]} scale={[s, s * 1.2, s]} castShadow><sphereGeometry args={[0.25, 16, 12]} />{std(c, {roughness: 0.6})}</mesh>
);
export const Awning: React.FC<{p: V3; w?: number; c?: string; c2?: string; rot?: number}> = ({p, w = 2.4, c = '#c0532e', c2 = '#f2e6c8', rot = 0}) => (
  <group position={p} rotation={[0, rot, 0]}>
    {Array.from({length: 6}).map((_, i) => <mesh key={i} position={[-w / 2 + (i + 0.5) * w / 6, 2.2, 0.6]} rotation={[0.45, 0, 0]} castShadow><boxGeometry args={[w / 6, 0.03, 1.3]} />{std(i % 2 ? c2 : c)}</mesh>)}
    {[-w / 2, w / 2].map((x) => <mesh key={x} position={[x, 1.05, 1.1]} castShadow><cylinderGeometry args={[0.04, 0.04, 2.1, 6]} />{std('#5a3a22')}</mesh>)}
  </group>
);
export const Stall: React.FC<{p: V3; rot?: number}> = ({p, rot = 0}) => (
  <group position={p} rotation={[0, rot, 0]}><Awning p={[0, 0, 0]} />
    <mesh position={[0, 0.5, 0.7]} castShadow receiveShadow><boxGeometry args={[2.3, 1.0, 0.8]} /><meshStandardMaterial map={tex('wood', 1)} color="#c8946a" /></mesh>
    {Array.from({length: 18}).map((_, i) => <mesh key={i} position={[-1 + (i % 9) * 0.25, 1.08, 0.5 + Math.floor(i / 9) * 0.3]} castShadow><sphereGeometry args={[0.09, 10, 8]} />{std(['#e8a040', '#7a3a7a', '#d83a3a', '#a0c050'][i % 4], {roughness: 0.5})}</mesh>)}
  </group>
);
const Flowers: React.FC<{c: V3; r: number; n?: number; seed?: number}> = ({c, r, n = 40, seed = 0}) => (
  <group>{Array.from({length: n}).map((_, i) => { const a = rnd(i + seed) * 6.28, d = Math.sqrt(rnd(i * 3 + seed)) * r;
    return <group key={i} position={[c[0] + Math.cos(a) * d, 0, c[2] + Math.sin(a) * d]}>
      <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.008, 0.008, 0.24, 4]} />{std('#3a7a2a')}</mesh>
      <mesh position={[0, 0.25, 0]}><sphereGeometry args={[0.05, 8, 6]} />{std(['#f2d050', '#ffffff', '#e8587a', '#8a8af0'][i % 4], {roughness: 0.6})}</mesh></group>; })}</group>
);
const Tufts: React.FC<{c: V3; r: number; n?: number; seed?: number; col?: string}> = ({c, r, n = 60, seed = 0, col = '#5f8f34'}) => (
  <group>{Array.from({length: n}).map((_, i) => { const a = rnd(i + seed) * 6.28, d = Math.sqrt(rnd(i * 5 + seed)) * r;
    return <mesh key={i} position={[c[0] + Math.cos(a) * d, 0.12, c[2] + Math.sin(a) * d]} rotation={[0, rnd(i) * 3, 0]} castShadow><coneGeometry args={[0.07, 0.28, 4]} />{std(col, {flatShading: true})}</mesh>; })}</group>
);
const Banner: React.FC<{p: V3; c?: string; f: number}> = ({p, c = '#b8322f', f}) => (
  <group position={p}><mesh position={[0, 1.6, 0]} castShadow><cylinderGeometry args={[0.04, 0.04, 3.2, 6]} />{std('#5a3a22')}</mesh>
    <mesh position={[0.32, 2.6, 0]} rotation={[0, Math.sin(f / 18) * 0.25, 0]} castShadow><boxGeometry args={[0.6, 1.1, 0.02]} />{std(c, {side: THREE.DoubleSide})}</mesh></group>
);

export const SCENES3D: Record<string, Sc> = {
  t3_village: {frames: 240, amb: 'crowd', desc: 'Jesus walks into a village street at golden hour (3D street, series characters), villagers turn to Him, a child runs to meet Him', render: (f) =>
    <World f={f} sky="golden" clouds shot={{from: [2.2, 2.2, 8.5], to: [0.6, 1.8, 6.4], look: [0, 1.2, -2], lookTo: [0, 1.2, -1.2], fov: 40}}
      cast={[
        {who: 'jesus', p: lerp3(f, [0.2, 0, -3.6], [0.1, 0, -1.8]), arms: 'open', expr: 'joy', seed: 3},
        {who: 'tumi', p: lerp3(f, [-1.4, 0, 2.4], [-0.8, 0, 0.6]), h: 1.25, arms: 'up', expr: 'joy', flip: true, seed: 4},
        {who: 'elder', p: [-1.55, 0, -1.6], arms: 'wave', expr: 'joy', seed: 6},
        {who: 'samaritan', p: [1.45, 0, -0.9], arms: 'open', expr: 'wow', flip: true, seed: 7},
        {who: 'traveler', p: [2.1, 0, -4.2], arms: 'down', expr: 'smile', flip: true, seed: 8},
        {who: 'sarah', p: [-2.3, 0, -5.4], arms: 'hold', expr: 'smile', seed: 9},
      ]}>
      <Ground kind="sand" />
      <Path from={[0, 0, 14]} to={[0, 0, -40]} w={3.6} kind="cobble" />
      {[-1, 1].map((d) => [0, 1, 2, 3, 4, 5].map((i) => <House key={`${d}${i}`} p={[d * (4.4 + (i % 2) * 0.5), 0, -2 - i * 4]} w={3.2} d={3.4} h={2.6 + ((i + (d > 0 ? 1 : 0)) % 3) * 0.9} rot={d * Math.PI / 2} lit={i === 3} roof={i % 3 === 1 ? 'gable' : 'flat'} c={['#ecd8b2', '#dcc49c', '#f0e0c4'][i % 3]} />))}
      <Stall p={[-3.0, 0, -2.6]} rot={Math.PI / 2} />
      <Awning p={[3.0, 0, 1.2]} rot={-Math.PI / 2} c="#3f6aa0" />
      {[[-2.6, 0, 1.6], [-2.9, 0, 2.3], [2.9, 0, -2.8]].map((p, i) => <Barrel key={i} p={p as V3} s={0.9} />)}
      {[[2.7, 0, 3.0], [3.0, 0, 3.4], [-2.7, 0, -6.5]].map((p, i) => <Jar key={i} p={p as V3} c={i % 2 ? '#c88a5a' : '#a85a30'} />)}
      <Banner p={[-2.9, 0, -0.2]} f={f} /><Banner p={[2.9, 0, -5.2]} f={f + 20} c="#2e8a56" />
      <Palm p={[-3.4, 0, 4.2]} f={f} s={1.15} /><Palm p={[3.8, 0, -8.6]} f={f} seed={2} />
      <Tree p={[-5, 0, -26]} s={1.4} f={f} /><Tree p={[6, 0, -30]} s={1.6} f={f} seed={3} />
      <Hill p={[-26, -3, -70]} r={30} h={12} c="#b8b088" /><Hill p={[20, -4, -80]} r={34} h={14} c="#a8a890" /><Hill p={[-2, -6, -100]} r={40} h={16} c="#a8a0a0" />
      <Sheep p={[-2.0, 0, 3.6]} f={f} rot={0.4} s={0.8} />
    </World>},
  t3_stable: {frames: 240, amb: 'crickets', desc: 'Inside a lamp-lit stable at night: baby Jesus in a wooden feeding trough of hay, Mary kneeling close, Joseph standing, an ox and a donkey (3D set, series characters)', render: (f) =>
    <World f={f} sky="night" shot={{from: [1.6, 2.0, 7.6], to: [0.7, 1.7, 6.3], look: [0, 0.95, -0.4], fov: 40}} tint="saturate(0.9) brightness(0.92) sepia(0.12)"
      cast={[
        {who: 'mary', p: [-0.85, 0, 0.5], h: 1.65, arms: 'hold', expr: 'smile', seed: 1},
        {who: 'joseph', p: [0.95, 0, -0.6], arms: 'down', expr: 'smile', flip: true, seed: 6},
        {who: 'shepherd', p: [1.75, 0, 0.6], arms: 'down', expr: 'wow', flip: true, seed: 5, light: 0.85},
      ]}>
      <Ground kind="hay" rep={20} />
      <Wall p={[0, 0, -2.6]} w={10} h={3.4} kind="wood" c="#b08868" />
      <Wall p={[-4.2, 0, 0]} w={7} h={3.4} rot={Math.PI / 2} kind="stone" c="#a89888" />
      <Box p={[0, 3.45, -0.5]} s={[10, 0.15, 5]} c="#4a3020" />
      {[-3, 0, 3].map((x) => <Box key={x} p={[x, 1.7, -2.25]} s={[0.22, 3.4, 0.22]} kind="wood" c="#8a6040" />)}
      <Box p={[0, 2.6, -2.25]} s={[8, 0.18, 0.2]} kind="wood" c="#8a6040" />
      <Trough p={[0, 0, 0]} baby f={f} />
      <pointLight position={[-0.2, 1.4, 0.4]} intensity={2.4} distance={2.6} color="#fff0c0" />
      <Lamp p={[-1.8, 1.95, -2.1]} f={f} i={7} d={10} /><Box p={[-1.8, 1.7, -2.3]} s={[0.06, 0.5, 0.06]} c="#4a3020" />
      <Lamp p={[2.6, 1.4, 1.6]} f={f + 30} i={2.5} d={5} />
      <Animal kind="ox" p={[-1.6, 0, -1.5]} rot={0.3} f={f} />
      <Animal kind="donkey" p={[1.9, 0, -1.8]} rot={Math.PI - 0.4} f={f} />
      <Sheep p={[-2.6, 0, 1.4]} f={f} rot={0.8} s={0.75} />
      {[[-3.2, 0, -1.8], [3.4, 0, -1.2]].map((p, i) => <Box key={i} p={[p[0], 0.35, p[2]]} s={[1.0, 0.7, 0.7]} kind="hay" c="#e8c870" />)}
      <Jar p={[3.3, 0, 0.2]} c="#a85a30" />
    </World>},
};
