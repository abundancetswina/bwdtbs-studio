import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Ground, Path, Palm, Hill, Box, Animal, rnd, tex} from '../Kit3D';
import {Stall, Awning, Barrel, Jar} from '../Scenes3D';
import {Actor5} from './Actor5';

// KA v5 sets (8 Dec 2026): reusable Judean village with painterly surfaces and secondary motion.
type V3 = [number, number, number];

// ---------- painterly textures (made once, cached) ----------
const PT: Record<string, THREE.Texture> = {};
export const paint = (kind: 'plaster' | 'stone' | 'wood' | 'ground' | 'cloth', base: string, seed = 1): THREE.Texture => {
  const key = kind + base + seed; if (PT[key]) return PT[key];
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d')!;
  const col = new THREE.Color(base); const sh = (k: number, a = 1) => { const q = col.clone().multiplyScalar(k); return `rgba(${q.r * 255 | 0},${q.g * 255 | 0},${q.b * 255 | 0},${a})`; };
  g.fillStyle = sh(1); g.fillRect(0, 0, S, S);
  let r = seed * 9.73; const R = () => { r = (r * 16807 + 0.5) % 2147483647; return (r % 10000) / 10000; };
  // broad painted blotches (light and dark), then dry-brush strokes
  for (let i = 0; i < 70; i++) { const x = R() * S, y = R() * S, rr = 30 + R() * 110; const gr = g.createRadialGradient(x, y, 0, x, y, rr); const k = 0.86 + R() * 0.26;
    gr.addColorStop(0, sh(k, 0.35)); gr.addColorStop(1, sh(k, 0)); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  const strokes = kind === 'wood' ? 220 : 380;
  for (let i = 0; i < strokes; i++) { const x = R() * S, y = R() * S, len = kind === 'wood' ? 120 + R() * 260 : 10 + R() * 40, k = 0.8 + R() * 0.35;
    g.strokeStyle = sh(k, 0.22 + R() * 0.2); g.lineWidth = kind === 'wood' ? 2 + R() * 3 : 3 + R() * 7; g.lineCap = 'round'; g.beginPath();
    const a = kind === 'wood' ? 0 : R() * Math.PI; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len * (kind === 'wood' ? 0.02 : 1)); g.stroke(); }
  if (kind === 'stone') for (let y = 0; y < S; y += 64) for (let x = (y / 64) % 2 ? -48 : 0; x < S; x += 96) { g.strokeStyle = sh(0.62, 0.55); g.lineWidth = 4; g.strokeRect(x + 3, y + 3, 90, 58); }
  if (kind === 'plaster' || kind === 'stone') { // grime: darker toward the bottom edge, cracks
    const gr = g.createLinearGradient(0, S * 0.65, 0, S); gr.addColorStop(0, sh(0.7, 0)); gr.addColorStop(1, sh(0.6, 0.55)); g.fillStyle = gr; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 6; i++) { g.strokeStyle = sh(0.55, 0.5); g.lineWidth = 2; g.beginPath(); let x = R() * S, y = R() * S; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (R() - 0.5) * 40; y += R() * 26; g.lineTo(x, y); } g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return (PT[key] = t);
};
const PM: Record<string, THREE.Texture> = {};
const pm = (kind: Parameters<typeof paint>[0], base: string, seed = 1, rep: [number, number] = [1, 1]) => {
  const k = [kind, base, seed, rep[0].toFixed(2), rep[1].toFixed(2)].join('|');
  const t = PM[k] ?? (PM[k] = (() => { const x = paint(kind, base, seed).clone(); x.repeat.set(...rep); x.needsUpdate = true; return x; })());
  return <meshStandardMaterial map={t} roughness={0.95} />;
};
const std = (c: string, x: any = {}) => <meshStandardMaterial color={c} roughness={0.9} {...x} />;

// ---------- houses ----------
export const House5: React.FC<{p: V3; w?: number; d?: number; h?: number; c?: string; rot?: number; lit?: boolean; seed?: number; stair?: boolean; cloth?: string; f: number; smoke?: boolean}> =
  ({p, w = 3.4, d = 3, h = 2.8, c = '#ead6b0', rot = 0, lit, seed = 0, stair, cloth, f, smoke}) => {
  const fz = d / 2;
  return <group position={p} rotation={[0, rot, 0]}>
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} />{pm('plaster', c, seed + 1, [w / 3, h / 3])}</mesh>
    <mesh position={[0, h + 0.18, fz - 0.06]} castShadow><boxGeometry args={[w + 0.06, 0.36, 0.14]} />{pm('plaster', c, seed + 7)}</mesh>
    <mesh position={[0, h + 0.03, 0]} castShadow><boxGeometry args={[w + 0.02, 0.08, d + 0.02]} />{std('#a88e68')}</mesh>
    {Array.from({length: Math.floor(w / 0.55)}).map((_, i) => <mesh key={i} position={[-w / 2 + 0.3 + i * 0.55, h - 0.18, fz + 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.06, 0.07, 0.34, 7]} />{pm('wood', '#7a5432', 3)}</mesh>)}
    <mesh position={[w * -0.18, 0.95, fz + 0.004]}><planeGeometry args={[0.86, 1.8]} />{std(lit ? '#ffc070' : '#2e1c12', lit ? {emissive: '#ffa040', emissiveIntensity: 1.3} : {})}</mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[w * -0.18 + s * 0.48, 0.95, fz + 0.06]} castShadow><boxGeometry args={[0.12, 1.9, 0.12]} />{pm('wood', '#8a6040', 4)}</mesh>)}
    <mesh position={[w * -0.18, 1.95, fz + 0.08]} castShadow><boxGeometry args={[1.25, 0.16, 0.18]} />{pm('wood', '#6a4628', 5)}</mesh>
    {!lit && <mesh position={[w * -0.18 + 0.22, 0.95, fz + 0.03]} rotation={[0, 0.6, 0]} castShadow><boxGeometry args={[0.44, 1.75, 0.05]} />{pm('wood', '#7a5636', 6)}</mesh>}
    <group position={[w * 0.24, h * 0.62, fz + 0.01]}>
      <mesh><planeGeometry args={[0.55, 0.6]} />{std(lit ? '#ffd890' : '#24180f', lit ? {emissive: '#ffc060', emissiveIntensity: 1.1} : {})}</mesh>
      <mesh position={[0, -0.34, 0.06]} castShadow><boxGeometry args={[0.75, 0.07, 0.16]} />{pm('wood', '#8a6040', 7)}</mesh>
      {[-0.12, 0.12].map((x) => <mesh key={x} position={[x, 0, 0.03]}><boxGeometry args={[0.035, 0.6, 0.03]} />{std('#4a3020')}</mesh>)}
      {!lit && <Jar p={[0.2, -0.33, 0.1]} s={0.45} c="#b8683a" />}
    </group>
    {stair && Array.from({length: 7}).map((_, i) => <mesh key={'s' + i} position={[w / 2 + 0.05 - i * 0.3, 0.19 * (i + 1), fz + 0.45]} castShadow receiveShadow><boxGeometry args={[0.3, 0.38 * (i + 1), 0.7]} />{pm('stone', '#d0bf9a', 2 + i)}</mesh>)}
    {cloth && <mesh position={[w * 0.1, h - 0.05, fz + 0.09]} rotation={[0.06 + Math.sin(f / 19 + seed) * 0.06, Math.sin(f / 27 + seed) * 0.04, 0]} castShadow><boxGeometry args={[0.9, 0.85, 0.02]} />{std(cloth, {side: THREE.DoubleSide})}</mesh>}
    <group position={[w * 0.38, 0, fz + 0.35]}><mesh position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.2, 0.14, 0.4, 12]} />{std('#b0603a')}</mesh>
      {Array.from({length: 7}).map((_, i) => <mesh key={i} position={[Math.cos(i) * 0.12, 0.55 + rnd(i + seed) * 0.15, Math.sin(i) * 0.12]} rotation={[0, 0, Math.sin(f / 20 + i) * 0.08]} castShadow><icosahedronGeometry args={[0.13, 0]} />{std(['#4f8a3a', '#6a9a42', '#3f7a32'][i % 3], {flatShading: true})}</mesh>)}</group>
    {smoke && Array.from({length: 8}).map((_, i) => { const a = ((f + i * 15) % 120) / 120; return <mesh key={'sm' + i} position={[w * -0.3 + Math.sin(a * 6 + i) * 0.15, h + 0.4 + a * 2.6, -0.4]}><sphereGeometry args={[0.15 + a * 0.45, 10, 8]} /><meshBasicMaterial color="#efe8e0" transparent opacity={(1 - a) * 0.35} depthWrite={false} /></mesh>; })}
  </group>;
};
export const Olive: React.FC<{p: V3; s?: number; f: number; seed?: number}> = ({p, s = 1, f, seed = 0}) => (
  <group position={p} scale={s} rotation={[0, seed, Math.sin(f / 45 + seed) * 0.015]}>
    {[[0, 0.15], [0.25, -0.2]].map(([tx, tz], i) => <mesh key={i} position={[tx * 0.4, 0.8, tz * 0.4]} rotation={[tz, 0, -tx]} castShadow><cylinderGeometry args={[0.07, 0.16, 1.7, 7]} />{std('#6a5a48', {flatShading: true})}</mesh>)}
    {Array.from({length: 11}).map((_, i) => { const a = rnd(i * 3 + seed) * 6.28, r = 0.35 + rnd(i + seed) * 0.5;
      return <mesh key={i} position={[Math.cos(a) * r, 1.75 + rnd(i * 7 + seed) * 0.6 + Math.sin(f / 25 + i) * 0.015, Math.sin(a) * r]} castShadow receiveShadow scale={[1, 0.62, 1]}><icosahedronGeometry args={[0.45 + rnd(i * 11) * 0.2, 1]} />{std(['#7f9a5e', '#6e8a52', '#93a86e'][i % 3], {flatShading: true})}</mesh>; })}
  </group>
);
const Cypress: React.FC<{p: V3; s?: number; f: number}> = ({p, s = 1, f}) => <mesh position={[p[0], p[1] + 2.4 * s, p[2]]} rotation={[0, 0, Math.sin(f / 40 + p[0]) * 0.012]} scale={[s, s, s]} castShadow><coneGeometry args={[0.55, 4.8, 9]} />{std('#3f5a34', {flatShading: true})}</mesh>;
const Tufts: React.FC<{x0: number; x1: number; z: number; n?: number; seed?: number; f: number}> = ({x0, x1, z, n = 40, seed = 0, f}) => <>
  {Array.from({length: n}).map((_, i) => <mesh key={i} position={[x0 + rnd(i + seed) * (x1 - x0), 0.1, z + (rnd(i * 3 + seed) - 0.5) * 0.5]} rotation={[0, rnd(i) * 3, (rnd(i * 5) - 0.5) * 0.4 + Math.sin(f / 14 + i) * 0.06]} castShadow><coneGeometry args={[0.05, 0.24 + rnd(i * 7) * 0.12, 4]} />{std(['#7a8a3a', '#9a9a4a', '#6a7a34'][i % 3], {flatShading: true})}</mesh>)}
</>;
const Birds: React.FC<{f: number; y?: number}> = ({f, y = 9}) => <>
  {Array.from({length: 6}).map((_, i) => { const x = -30 + ((f * 0.06 + i * 3.1) % 50), fl = Math.sin(f / 3 + i) * 0.5;
    return <group key={i} position={[x, y + rnd(i) * 2, -14 - i * 2]}>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.18, 0, 0]} rotation={[0, 0, s * fl]}><boxGeometry args={[0.36, 0.03, 0.08]} /><meshBasicMaterial color="#2a2430" /></mesh>)}</group>; })}
</>;
const Hen: React.FC<{p: V3; f: number; seed?: number}> = ({p, f, seed = 0}) => { const peck = Math.max(0, Math.sin(f / 7 + seed * 2)) ** 6;
  return <group position={[p[0] + Math.sin(f / 60 + seed) * 0.3, 0, p[2]]} rotation={[0, seed + Math.sin(f / 50 + seed), 0]}>
    <mesh position={[0, 0.18, 0]} castShadow scale={[1, 0.8, 1.3]}><sphereGeometry args={[0.14, 12, 10]} />{std(seed % 2 ? '#e8e0d0' : '#a0603a')}</mesh>
    <mesh position={[0, 0.3 - peck * 0.15, 0.15 + peck * 0.05]} castShadow><sphereGeometry args={[0.07, 10, 8]} />{std(seed % 2 ? '#e8e0d0' : '#a0603a')}</mesh>
    <mesh position={[0, 0.36 - peck * 0.15, 0.16 + peck * 0.05]}><boxGeometry args={[0.02, 0.05, 0.05]} />{std('#c02020')}</mesh>
  </group>; };

// background life: villagers walking across the far side of the road (loops)
const Walkers: React.FC<{f: number; dusk?: boolean}> = ({f, dusk}) => <>
  {[{who: 'villwoman', z: -2.0, sp: 0.018, o: 0}, {who: 'villager', z: -1.7, sp: -0.015, o: 9}, {who: 'elder', z: 2.6, sp: 0.01, o: 4}].map((w, i) => {
    const x = -22 + ((w.o + f * Math.abs(w.sp)) % 30); return <Actor5 key={i} who={w.who} p={[w.sp > 0 ? x : 8 - (x + 22), 0, w.z]} rot={w.sp > 0 ? Math.PI / 2 : -Math.PI / 2} f={f + i * 13} pose="walk" emo="neutral" holds={i === 0 ? 'bowl' : undefined} id={'wk' + i} s={0.97} />; })}
</>;

export const Village5: React.FC<{f: number; dusk?: boolean; life?: boolean}> = ({f, dusk, life = true}) => {
  const gt = useMemo(() => { const x = paint('ground', '#d8bf92', 4).clone(); x.repeat.set(60, 60); x.needsUpdate = true; return x; }, []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[240, 240]} /><meshStandardMaterial map={gt} color={dusk ? '#f4dcc4' : '#ffffff'} roughness={1} /></mesh>
    <Path from={[-40, 0, 0.4]} to={[30, 0, 0.4]} w={3.4} kind="dirt" />
    {[-14, -10, -6, -2, 2, 6, 10].map((x, i) => <House5 key={i} f={f} seed={i} p={[x * 1.05, 0, -4.4 - (i % 2) * 0.6]} w={3.4} d={3} h={2.7 + (i % 3) * 0.9}
      c={['#ecd8b0', '#dec49a', '#f0e0c0', '#e6cca2'][i % 4]} lit={dusk && i % 2 === 0} stair={i === 3 || i === 6} cloth={i % 3 === 1 ? ['#b8322f', '#2e7a78', '#d89a20'][i % 3] : undefined} smoke={i === 2 || i === 5} />)}
    {[-8, -1, 6].map((x, i) => <House5 key={'f' + i} f={f} seed={10 + i} p={[x * 1.3, 0, 6.6]} w={3.2} d={3} h={2.8 + i * 0.5} rot={Math.PI} c="#e4d0a8" lit={dusk && i === 1} />)}
    <Awning p={[-2.2, 0, -2.75]} c="#2e7a78" />
    <Stall p={[3.6, 0, -2.2]} />
    {[[-4.6, 0, -2.4], [-4.1, 0, -2.1], [7.2, 0, -2.5]].map((p, i) => <Barrel key={i} p={p as V3} s={0.9} />)}
    {[[-0.8, 0, -2.6], [-0.5, 0, -2.4], [5.2, 0, -2.6], [-7.6, 0, -2.5]].map((p, i) => <Jar key={i} p={p as V3} c={i % 2 ? '#c88a5a' : '#a85a30'} />)}
    <Palm p={[-6.2, 0, -2.2]} f={f} s={1.2} /><Palm p={[8.4, 0, -2.6]} f={f} seed={2} />
    <Olive p={[1.9, 0, -2.9]} s={0.85} f={f} seed={1} /><Olive p={[-11.5, 0, -2.6]} s={1.1} f={f} seed={4} /><Olive p={[-25, 0, 4.2]} s={1.2} f={f} seed={7} /><Olive p={[12, 0, 3.6]} s={1.0} f={f} seed={9} />
    <Animal p={[6.0, 0, -1.4]} f={f} kind="donkey" rot={-0.6} s={0.9} />
    {[[-3.2, 0, -1.7], [-2.7, 0, -1.5], [4.6, 0, 2.2]].map((p, i) => <Hen key={i} p={p as V3} f={f} seed={i} />)}
    <Tufts x0={-30} x1={20} z={-1.6} n={70} f={f} /><Tufts x0={-30} x1={20} z={2.4} n={70} seed={9} f={f} />
    <mesh position={[-6, 1.6, -26]} castShadow receiveShadow><boxGeometry args={[60, 3.2, 1]} />{pm('stone', '#cbb894', 11, [20, 1.2])}</mesh>
    <mesh position={[-2, 2.6, -25.6]} castShadow><boxGeometry args={[3.2, 5.2, 2.2]} />{pm('stone', '#c2ae88', 12, [1.2, 2])}</mesh>
    {[-18, -12, 4, 12, 18].map((x, i) => <Cypress key={i} p={[x, 0, -22 - (i % 2) * 2]} s={0.9 + rnd(i) * 0.3} f={f} />)}
    <Hill p={[-26, -3, -60]} r={30} h={12} c={dusk ? '#a88a7a' : '#b8b088'} /><Hill p={[20, -4, -70]} r={34} h={14} c={dusk ? '#9a7a7a' : '#a8a890'} /><Hill p={[-4, -6, -95]} r={44} h={18} c={dusk ? '#8a6a7a' : '#a8a8a0'} />
    {Array.from({length: 30}).map((_, i) => <mesh key={i} position={[-20 + (i * 1.37) % 40, 0.02, -0.9 + ((i * 0.73) % 2.6)]} receiveShadow castShadow><sphereGeometry args={[0.04 + (i % 3) * 0.02, 6, 4]} /><meshStandardMaterial color="#a08a6a" roughness={1} /></mesh>)}
    <Birds f={f} />
    {life && <Walkers f={f} dusk={dusk} />}
  </>;
};

// the ruler's villa front (columns, gold chest, steps)
export const Villa: React.FC<{f: number}> = ({f}) => <>
  <mesh position={[-20, 1.9, -2.6]} castShadow receiveShadow><boxGeometry args={[6, 3.8, 0.4]} />{pm('plaster', '#f4ecd8', 21, [2, 1.3])}</mesh>
  {[-22.4, -21.2, -18.8, -17.6].map((x, i) => <mesh key={i} position={[x, 1.6, -2.1]} castShadow><cylinderGeometry args={[0.16, 0.18, 3.2, 14]} /><meshStandardMaterial color="#f8f0e0" roughness={0.6} /></mesh>)}
  <mesh position={[-20, 3.9, -2.2]} castShadow><boxGeometry args={[6.4, 0.3, 1.2]} />{pm('plaster', '#e8dcc0', 22)}</mesh>
  <mesh position={[-20, 0.08, -1.4]} receiveShadow castShadow><boxGeometry args={[5.6, 0.16, 1.2]} />{pm('stone', '#e6dcc8', 23)}</mesh>
  <mesh position={[-19.1, 0.22, -0.6]} castShadow><boxGeometry args={[0.7, 0.44, 0.45]} />{pm('wood', '#7a4a26', 24)}</mesh>
  {Array.from({length: 18}).map((_, i) => <mesh key={i} position={[-19.35 + (i % 5) * 0.12, 0.47 + Math.floor(i / 5) * 0.05, -0.68 + (i % 3) * 0.1]}><cylinderGeometry args={[0.05, 0.05, 0.02, 12]} /><meshStandardMaterial color="#ffd040" metalness={0.85} roughness={0.25} emissive="#7a5a00" emissiveIntensity={0.6 + 0.4 * Math.sin(f / 6 + i)} /></mesh>)}
  <mesh position={[-22.6, 0.35, -1.2]} castShadow><cylinderGeometry args={[0.28, 0.22, 0.7, 14]} /><meshStandardMaterial color="#3f6aa0" roughness={0.5} /></mesh>
</>;

// ---------- Eden (11 Dec 2026, for the Genesis series): lush garden, river, fruit trees, flowers, animals, butterflies.
// God the Father is never shown: `glow` (0..1) only brings in soft beams of light from above.
const FruitTree: React.FC<{p: V3; s?: number; f: number; seed?: number; fruit?: string}> = ({p, s = 1, f, seed = 0, fruit = '#d8402a'}) => (
  <group position={p} scale={s} rotation={[0, seed, Math.sin(f / 50 + seed) * 0.012]}>
    <mesh position={[0, 0.9, 0]} castShadow><cylinderGeometry args={[0.1, 0.2, 1.8, 8]} />{std('#6a4a32', {flatShading: true})}</mesh>
    {Array.from({length: 12}).map((_, i) => { const a = rnd(i * 5 + seed) * 6.28, r = 0.3 + rnd(i + seed * 3) * 0.7;
      return <mesh key={i} position={[Math.cos(a) * r, 2.1 + rnd(i * 7 + seed) * 0.8 + Math.sin(f / 24 + i) * 0.015, Math.sin(a) * r]} castShadow receiveShadow scale={[1, 0.75, 1]}><icosahedronGeometry args={[0.55 + rnd(i * 11 + seed) * 0.2, 1]} />{std(['#4f9a3a', '#5fae44', '#3f8a32'][i % 3], {flatShading: true})}</mesh>; })}
    {Array.from({length: 14}).map((_, i) => { const a = rnd(i * 13 + seed) * 6.28, r = 0.75 + rnd(i * 3 + seed) * 0.35;
      return <mesh key={'f' + i} position={[Math.cos(a) * r, 1.8 + rnd(i * 17 + seed) * 1.0, Math.sin(a) * r]}><sphereGeometry args={[0.09, 10, 8]} /><meshStandardMaterial color={fruit} roughness={0.4} emissive={fruit} emissiveIntensity={0.15} /></mesh>; })}
  </group>
);
const Flowers: React.FC<{x0: number; x1: number; z0: number; z1: number; n?: number; seed?: number; f: number}> = ({x0, x1, z0, z1, n = 90, seed = 0, f}) => <>
  {Array.from({length: n}).map((_, i) => { const x = x0 + rnd(i + seed) * (x1 - x0), z = z0 + rnd(i * 3 + seed) * (z1 - z0), h = 0.18 + rnd(i * 7 + seed) * 0.16;
    return <group key={i} position={[x, 0, z]} rotation={[0, 0, Math.sin(f / 16 + i) * 0.08]}>
      <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[0.012, 0.012, h, 4]} />{std('#4a8a30')}</mesh>
      <mesh position={[0, h, 0]}><sphereGeometry args={[0.055, 8, 6]} /><meshStandardMaterial color={['#f4f0f8', '#f2c840', '#e8708a', '#b088e0', '#f09040'][i % 5]} roughness={0.6} /></mesh>
    </group>; })}
</>;
const Butterflies: React.FC<{f: number; c: V3}> = ({f, c}) => <>
  {Array.from({length: 7}).map((_, i) => { const t = f / 40 + i * 0.9, fl = Math.sin(f * 0.9 + i) * 0.9;
    return <group key={i} position={[c[0] + Math.sin(t * 0.7 + i) * (2 + i * 0.4), c[1] + 0.6 + Math.sin(t * 1.3 + i) * 0.35, c[2] + Math.cos(t * 0.5 + i * 2) * (1.5 + i * 0.3)]} rotation={[0, t, 0]}>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.05, 0, 0]} rotation={[0, 0, s * fl]}><planeGeometry args={[0.1, 0.08]} /><meshBasicMaterial color={['#f2c840', '#f4f0f8', '#7ab0f0', '#f09040'][i % 4]} side={THREE.DoubleSide} /></mesh>)}</group>; })}
</>;
export const Eden: React.FC<{f: number; glow?: number}> = ({f, glow = 0}) => <>
  <Ground kind="grass" size={240} rep={50} color="#c8f0a8" />
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, -3.4]} receiveShadow><planeGeometry args={[140, 2.8]} /><meshStandardMaterial color="#58a8cc" roughness={0.12} metalness={0.15} emissive="#1e5a7a" emissiveIntensity={0.35} /></mesh>
  {Array.from({length: 26}).map((_, i) => <mesh key={'r' + i} rotation={[-Math.PI / 2, 0, 0]} position={[-30 + ((i * 2.7 + f * 0.03) % 60), 0.03, -3.4 + (rnd(i) - 0.5) * 2.2]}><planeGeometry args={[0.7, 0.04]} /><meshBasicMaterial color="#e8f8ff" transparent opacity={0.55} /></mesh>)}
  {[-14, -8.5, -3, 3.5, 9, 15].map((x, i) => <FruitTree key={i} p={[x, 0, -7 - (i % 2) * 2.5]} s={1.05 + rnd(i) * 0.35} f={f} seed={i} fruit={['#d8402a', '#f0a020', '#c83060'][i % 3]} />)}
  {[-12, -7, 6.5, 12].map((x, i) => <FruitTree key={'n' + i} p={[x, 0, 8 + (i % 2) * 1.5]} s={1.1} f={f} seed={10 + i} />)}
  <Palm p={[-18, 0, -1.5]} f={f} s={1.3} /><Palm p={[19, 0, -2]} f={f} seed={3} s={1.2} /><Palm p={[-6.5, 0, -12]} f={f} seed={5} s={1.4} />
  <Olive p={[5.5, 0, -1.9]} s={0.9} f={f} seed={2} /><Olive p={[-9.5, 0, 1.8]} s={1.0} f={f} seed={6} />
  {[-22, -13, 11, 23].map((x, i) => <Cypress key={i} p={[x, 0, -16 - (i % 2) * 3]} s={1.1} f={f} />)}
  <Flowers x0={-16} x1={16} z0={-1.6} z1={4} f={f} n={140} /><Flowers x0={-16} x1={16} z0={-6} z1={-5} f={f} n={60} seed={7} />
  <Tufts x0={-25} x1={25} z={-1.9} n={80} f={f} /><Tufts x0={-25} x1={25} z={-4.9} n={80} seed={4} f={f} />
  <Animal p={[-4.2, 0, -5.6]} f={f} kind="ox" rot={0.7} s={1.0} /><Animal p={[7.2, 0, -5.2]} f={f} kind="donkey" rot={-0.9} s={0.95} />
  <Butterflies f={f} c={[0, 0, 1]} />
  <Hill p={[-28, -3, -55]} r={32} h={14} c="#a8d088" /><Hill p={[22, -4, -62]} r={36} h={16} c="#98c080" /><Hill p={[-2, -6, -90]} r={46} h={20} c="#a0b8a0" />
  <Birds f={f} y={8} />
  {glow > 0 && [[-3, -9], [0.5, -7.5], [4, -10]].map(([x, z], i) => <mesh key={'g' + i} position={[x, 7, z]} rotation={[0, 0, (i - 1) * 0.12]}>
    <cylinderGeometry args={[0.8 + i * 0.2, 2.6 + i * 0.4, 16, 24, 1, true]} /><meshBasicMaterial color="#fff2c8" transparent opacity={glow * (0.16 + 0.04 * Math.sin(f / 20 + i))} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
</>;
