import React from 'react';
import * as THREE from 'three';
import {AbsoluteFill, interpolate} from 'remotion';
import {S1Toon, S1CAST} from './S1Cast';
import {World, Ground, Tree, Hill, Mountain, Rock, Box, Wall, Lamp, Glow, Animal, Sheep, lerp3, tex, rnd} from './Kit3D';

// Test scenes for the locked Season 1 cast (cast-s1). Each one imitates an original clip:
//   s1test_hill   <-> jesus_crowd (Jesus teaching on a green hill by the lake)
//   s1test_manger <-> manger      (Mary and Joseph at the glowing manger)
//   s1test_magi   <-> caravan_star (the wise men and a camel under the star at night)
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};
type V3 = [number, number, number];
const std = (c: string, x: any = {}) => <meshStandardMaterial color={c} roughness={0.85} {...x} />;
const P: React.FC<{who: string; x: number; ground: number; s?: number; expr?: string; arms?: string; flip?: boolean; seed?: number}> = ({who, x, ground, s = 1, ...r}) =>
  <S1Toon look={S1CAST[who]} x={x - 150 * s} y={ground - 474 * s} scale={s} {...(r as any)} />;

const Flowers: React.FC<{c: V3; r: number; n?: number; seed?: number}> = ({c, r, n = 70, seed = 0}) => (
  <group>{Array.from({length: n}).map((_, i) => { const a = rnd(i + seed) * 6.28, d = Math.sqrt(rnd(i * 3 + seed)) * r;
    return <mesh key={i} position={[c[0] + Math.cos(a) * d, 0.03, c[2] + Math.sin(a) * d]} castShadow><sphereGeometry args={[0.03, 8, 6]} />{std(['#f2d050', '#ffffff', '#e8587a', '#f0a030'][i % 4], {roughness: 0.5})}</mesh>; })}</group>
);
const Water: React.FC<{z: number; w?: number; d?: number}> = ({z, w = 300, d = 40}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, z]}><planeGeometry args={[w, d]} />{std('#5a9ac8', {roughness: 0.25, metalness: 0.1})}</mesh>
);
const Camel3D: React.FC<{p: V3; f: number; rot?: number; s?: number}> = ({p, f, rot = 0, s = 1}) => {
  const c = '#c8a478', nod = Math.sin(f / 11) * 0.04;
  return <group position={p} rotation={[0, rot, 0]} scale={s}>
    <mesh position={[0, 1.5, 0]} castShadow scale={[1.4, 0.78, 0.68]}><sphereGeometry args={[0.6, 20, 14]} />{std(c)}</mesh>
    <mesh position={[-0.05, 1.98, 0]} castShadow scale={[0.72, 0.7, 0.55]}><sphereGeometry args={[0.5, 18, 12]} />{std(c)}</mesh>
    <mesh position={[-0.05, 2.28, 0]} castShadow><cylinderGeometry args={[0.36, 0.4, 0.1, 20]} />{std('#8a2a2a')}</mesh>
    <mesh position={[-0.05, 2.37, 0]} castShadow><cylinderGeometry args={[0.18, 0.22, 0.09, 16]} />{std('#c8a040', {metalness: 0.3})}</mesh>
    {[[0.62, 0.24], [0.62, -0.24], [-0.62, 0.24], [-0.62, -0.24]].map(([x, z], i) => <mesh key={i} position={[x, 0.66, z]} castShadow><cylinderGeometry args={[0.095, 0.07, 1.32, 8]} />{std(c)}</mesh>)}
    <mesh position={[1.08, 2.0 + nod, 0]} rotation={[0, 0, -0.62]} castShadow><cylinderGeometry args={[0.15, 0.22, 0.95, 10]} />{std(c)}</mesh>
    <group position={[1.42, 2.45 + nod, 0]}>
      <mesh castShadow scale={[1.7, 0.85, 0.85]}><sphereGeometry args={[0.21, 14, 10]} />{std(c)}</mesh>
      {[0.1, -0.1].map((z, i) => <mesh key={i} position={[0.06, 0.08, z]}><sphereGeometry args={[0.03, 8, 6]} />{std('#141016')}</mesh>)}
      {[0.08, -0.08].map((z, i) => <mesh key={'e' + i} position={[-0.12, 0.14, z]}><sphereGeometry args={[0.04, 8, 6]} />{std(c)}</mesh>)}
    </group>
    <mesh position={[-0.9, 1.45, 0]} rotation={[0, 0, 0.3]}><cylinderGeometry args={[0.02, 0.03, 0.6, 6]} />{std('#5a4030')}</mesh>
  </group>;
};
const StarOverlay: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: x - 260, top: y - 260, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,250,230,0.85) 0%, rgba(255,240,200,0.35) 22%, rgba(255,240,200,0) 62%)', transform: `scale(${1 + Math.sin(f / 9) * 0.03})`}} />
    <svg style={{position: 'absolute', left: x - 120, top: y - 120}} width={240} height={240} viewBox="-120 -120 240 240">
      <path d="M0 -110 L12 -12 L110 0 L12 12 L0 110 L-12 12 L-110 0 L-12 -12 Z" fill="#fffdf2" opacity={0.95} />
      <path d="M0 -50 L6 -6 L50 0 L6 6 L0 50 L-6 6 L-50 0 L-6 -6 Z" fill="#ffffff" transform="rotate(45)" opacity={0.7} />
    </svg>
  </AbsoluteFill>
);

export const SCENES_S1: Record<string, Sc> = {
  s1_lineup: {frames: 60, amb: 'room', desc: 'TEST: the locked Season 1 cast in a row', render: () =>
    <AbsoluteFill style={{background: 'linear-gradient(#e8d8b8, #c8b090)'}}>
      {['jesus', 'mary', 'joseph', 'shepherd', 'magi1', 'magi2'].map((w, i) => <P key={w} who={w} x={110 + (i % 3) * 430} ground={i < 3 ? 900 : 1800} s={1.3} expr={['smile', 'smile', 'calm', 'wow', 'stern', 'peace'][i]} arms={['down', 'hold', 'down', 'up', 'hold', 'open'][i]} seed={i} />)}
      {['peter', 'child', 'skeptic', 'elder'].map((w, i) => <P key={w} who={w} x={90 + i * 280} ground={1300} s={0.75} expr={['talk', 'joy', 'skeptic', 'sad'][i]} seed={i + 7} />)}
    </AbsoluteFill>},

  s1test_hill: {frames: 240, amb: 'crowd', desc: 'TEST (cast-s1): Jesus teaching on a green hill above the lake at morning, a listener close in the foreground', render: (f) =>
    <World f={f} sky={{top: '#8fb2dc', mid: '#d6e2e6', horizon: '#f4ecd2', sun: [6, 7, -22], sunColor: '#fff0cc', sunI: 2.6, amb: 1.15, fog: [20, 95]}} s1
      shot={{from: [0.25, 1.25, 8.6], to: [0.05, 1.22, 7.6], look: [0, 1.05, 0], fov: 34}}
      grade="radial-gradient(ellipse at 50% 30%, rgba(255,245,210,0.35) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.3) 100%)"
      front={<AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', left: 540 - 300, top: 560 - 300, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,246,200,0.55) 0%, rgba(255,236,180,0.22) 30%, rgba(255,236,180,0) 65%)', mixBlendMode: 'screen'}} /></AbsoluteFill>}
      cast={[
        {who: 'jesus', p: [0, 0, 0], arms: 'wave', talk: true, seed: 1},
        {who: 'peter', p: [0.62, 0, 5.4], arms: 'down', expr: 'calm', flip: true, seed: 3},
        {who: 'woman2', p: [-1.25, 0, -0.4], h: 1.65, arms: 'hold', expr: 'smile', seed: 5},
      ]}>
      <Ground kind="grass" rep={60} color="#e8ffd8" />
      <Flowers c={[0, 0, 3]} r={5} n={60} />
      <Water z={-30} />
      <Hill p={[-30, -3, -70]} r={34} h={7} c="#c8d4b8" /><Hill p={[22, -3, -78]} r={36} h={8} c="#ccd6c0" />
      <Rock p={[-1.0, 0.12, 1.0]} s={0.28} c="#a88a68" />
      <group position={[-1.7, 0, -2.5]}>{[[-0.3, 0], [0.3, 0]].map(([x], i) => <mesh key={i} position={[x, 0.7, 0]} castShadow><boxGeometry args={[0.08, 1.4, 0.08]} />{std('#6a4a2c')}</mesh>)}
        <mesh position={[0, 1.42, 0]} castShadow><boxGeometry args={[0.8, 0.08, 0.1]} />{std('#6a4a2c')}</mesh>
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow><cylinderGeometry args={[0.5, 0.5, 0.7, 20]} /><meshStandardMaterial map={tex('stone', 1)} color="#c8b8a0" /></mesh></group>
    </World>},

  s1test_manger: {frames: 240, amb: 'crickets', desc: 'TEST (cast-s1): inside the dark stable, the baby glowing in a wooden manger, Mary close on the left and Joseph on the right', render: (f) =>
    <World f={f} sky="interior" s1 dust={false}
      shot={{from: [0.05, 1.25, 5.6], to: [-0.05, 1.22, 5.1], look: [0, 1.0, 0], fov: 38}}
      tint="saturate(0.95) brightness(0.96)"
      grade="radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.62) 100%)"
      cast={[
        {who: 'mary', p: [-0.7, 0, 0.9], h: 1.68, arms: 'hold', expr: 'smile', seed: 1},
        {who: 'joseph', p: [0.78, 0, 0.5], arms: 'down', expr: 'smile', flip: true, seed: 2},
      ]}>
      <Ground kind="dirt" rep={14} color="#d8a860" />
      <Wall p={[0, 0, -2.0]} w={10} h={3.6} kind="wood" c="#5a3e28" />
      {[-1.6, 0, 1.6].map((x) => <Box key={x} p={[x, 3.1, 0.5]} s={[0.3, 0.26, 7]} kind="wood" c="#3a2618" />)}
      {[-0.55, 0.55].map((x) => <Box key={'r' + x} p={[x, 2.2, -0.2]} s={[0.012, 1.6, 0.012]} c="#2a1a10" />)}
      <group position={[0, 0, 0]}>
        {[[-0.6, 0.28], [0.6, 0.28], [-0.6, -0.28], [0.6, -0.28]].map(([x, z], i) => <mesh key={i} position={[x, 0.42, z]} castShadow><boxGeometry args={[0.08, 0.84, 0.08]} />{std('#3a2414')}</mesh>)}
        <mesh position={[0, 0.92, 0]} castShadow receiveShadow><boxGeometry args={[1.45, 0.34, 0.72]} /><meshStandardMaterial map={tex('wood', 1)} color="#7a5236" /></mesh>
        <mesh position={[0.08, 1.15, 0]} castShadow scale={[1.6, 0.62, 0.75]}><sphereGeometry args={[0.2, 18, 12]} />{std('#f6eedb', {emissive: '#fff0c8', emissiveIntensity: 0.25})}</mesh>
        <mesh position={[-0.22, 1.17, 0]} castShadow><sphereGeometry args={[0.12, 20, 16]} />{std('#b88458')}</mesh>
        {[-0.04, 0.04].map((z, i) => <mesh key={i} position={[-0.22 + z, 1.19, 0.112]} scale={[1, 0.35, 1]}><sphereGeometry args={[0.014, 8, 6]} />{std('#2a1a22')}</mesh>)}
      </group>
      <Glow p={[0, 1.4, -1.2]} r={1.25} c="#ffe2a0" o={0.24} />
      <Glow p={[0, 1.4, -1.2]} r={0.7} c="#fff2cc" o={0.14} />
      <pointLight position={[0, 1.7, -0.6]} intensity={6} distance={5} decay={1.3} color="#ffd890" castShadow />
      <pointLight position={[0, 1.4, 1.2]} intensity={1.6} distance={4} color="#ffcf90" />
    </World>},

  s1test_magi: {frames: 240, amb: 'wind', desc: 'TEST (cast-s1): night in the desert, three wise men stand by a saddled camel and look up at the bright star', render: (f) =>
    <World f={f} sky="night" stars s1
      shot={{from: [0.5, 1.5, 12.5], to: [0.1, 1.45, 11.4], look: [0, 1.25, 0], fov: 34}}
      tint="saturate(0.92) brightness(0.9)"
      front={<StarOverlay f={f} x={260} y={420} />}
      cast={[
        {who: 'magi2', p: [-1.35, 0, 1.2], arms: 'point', expr: 'wow', seed: 1},
        {who: 'magi1', p: [1.3, 0, 0.2], arms: 'hold', expr: 'calm', flip: true, seed: 2},
        {who: 'magi3', p: [0.55, 0, 4.2], arms: 'down', expr: 'wow', flip: true, seed: 3},
      ]}>
      <Ground kind="sand" rep={50} color="#a49aa6" />
      <Camel3D p={[-0.2, 0, -0.6]} f={f} rot={-0.12} />
      <Mountain p={[-18, -1, -50]} r={22} h={10} c="#5a5470" /><Mountain p={[14, -1, -56]} r={26} h={12} c="#4e4a66" seed={3} />
      <Hill p={[0, -2, -30]} r={30} h={4} c="#6a6478" kind="sand" />
      <Rock p={[-3.0, 0.2, -2]} s={0.5} c="#7a7488" /><Rock p={[3.2, 0.15, -3]} s={0.4} c="#7a7488" seed={4} />
      <directionalLight position={[-14, 18, -10]} intensity={0.9} color="#fff4d0" />
      <directionalLight position={[4, 6, 14]} intensity={0.9} color="#b8c4ff" />
    </World>},
};
