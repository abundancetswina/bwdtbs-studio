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
// 26 Dec 2026 (upgrade sprint, Matthew 5:1-2): `mount` = a green Galilean hillside: a broad rounded hill (top about y = 4 at z = -6), grass and
// wildflowers on its slope, olive trees and rocks, golden grass all around, distant hills; the Sea of Galilee shines below on the +z side (far
// behind the camera when it looks up the hill). Use `mountY(x, z)` from this file to stand or sit people on the slope.
export const mountY = (x: number, z: number) => { const d = Math.hypot(x, z + 6) / 16; return d >= 1 ? 0 : Math.max(0, -2 + 6 * Math.sqrt(1 - d * d)); };
export const Mount: React.FC<{f: number; glow?: number}> = ({f, glow = 0}) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -61]} receiveShadow><planeGeometry args={[300, 178]} /><meshStandardMaterial map={tex('grass', 50)} color="#d8e8a0" roughness={1} /></mesh>
  <mesh rotation={[-Math.PI / 2 + 0.12, 0, 0]} position={[0, -0.3, 30.5]} receiveShadow><planeGeometry args={[300, 5.2]} /><meshStandardMaterial color="#b8a47a" roughness={0.9} /></mesh>
  <Hill p={[0, -2, -6]} r={16} h={6} c="#b8e090" />
  {Array.from({length: 260}).map((_, i) => { const a = rnd(i * 3 + 1) * 6.28, r = 2 + rnd(i * 7 + 2) * 12.5, x = Math.cos(a) * r, z = -6 + Math.sin(a) * r, y = mountY(x, z), h = 0.16 + rnd(i * 5) * 0.14;
    return <group key={i} position={[x, y, z]} rotation={[0, 0, Math.sin(f / 16 + i) * 0.08]}>
      <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[0.012, 0.012, h, 4]} />{std('#4a8a30')}</mesh>
      <mesh position={[0, h, 0]}><sphereGeometry args={[0.05, 8, 6]} /><meshStandardMaterial color={['#e83a2a', '#f2c840', '#f4f0f8', '#e8708a', '#f09040'][i % 5]} roughness={0.6} /></mesh></group>; })}
  {Array.from({length: 140}).map((_, i) => { const a = rnd(i * 11 + 5) * 6.28, r = 1 + rnd(i * 13 + 3) * 14, x = Math.cos(a) * r, z = -6 + Math.sin(a) * r, y = mountY(x, z);
    return <mesh key={'g' + i} position={[x, y + 0.1, z]} rotation={[Math.sin(f / 21 + i) * 0.1, a, 0]}><coneGeometry args={[0.06, 0.32, 4]} />{std(['#6a9a3a', '#7aa844', '#8ab04e'][i % 3], {flatShading: true})}</mesh>; })}
  {[[-0.6, -5.4, 1.0], [5.5, -2.0, 0.7], [-6.0, -1.0, 0.8], [3.0, -9.5, 0.9]].map(([x, z, k], i) => <Rock key={'r' + i} p={[x, mountY(x, z) + 0.15 * k, z]} s={[k * 1.4, k * 0.6, k]} c={['#b8a88a', '#a89878', '#c4b494'][i % 3]} seed={i + 20} />)}
  {[[-9, 2, 1.1], [9.5, 1, 1.0], [-12, -10, 1.2], [11, -12, 1.1], [-4, -15, 1.0], [6, -17, 1.2]].map(([x, z, k], i) => <Olive key={'o' + i} p={[x, mountY(x, z), z]} s={k} f={f} seed={i + 3} />)}
  {[-26, -18, 18, 27].map((x, i) => <Cypress key={'c' + i} p={[x, 0, -24 - (i % 2) * 4]} s={1.1} f={f} />)}
  <Hill p={[-40, -4, -60]} r={36} h={16} c="#a8c880" /><Hill p={[34, -5, -70]} r={42} h={18} c="#98b878" /><Hill p={[0, -8, -110]} r={60} h={24} c="#a0b098" />
  <group position={[0, -0.6, 30]} rotation={[0, Math.PI, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -103]} receiveShadow><planeGeometry args={[480, 200]} /><meshStandardMaterial color="#5a9ab8" roughness={0.14} metalness={0.2} emissive="#2a5a74" emissiveIntensity={0.35} /></mesh>
    {Array.from({length: 120}).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-90 + ((rnd(i) * 180 + f * 0.03) % 180), 0.04, -6 - rnd(i * 3) * 90]}><planeGeometry args={[1.2 + rnd(i * 5) * 3, 0.06]} /><meshBasicMaterial color="#fff4dc" transparent opacity={0.5} /></mesh>)}
    {[[-14, -30], [8, -46], [26, -24], [-34, -60]].map(([x, z], i) => <group key={'b' + i} position={[x + Math.sin(f / 90 + i) * 0.6, 0, z]}><mesh position={[0, 0.3, 0]} castShadow><boxGeometry args={[3.6, 0.5, 1.2]} />{std('#6a4a2c')}</mesh><mesh position={[0, 2.2, 0]}><cylinderGeometry args={[0.05, 0.05, 3.6, 5]} />{std('#5a3c22')}</mesh><mesh position={[0.7, 2.1, 0]}><planeGeometry args={[1.4, 2.6]} /><meshStandardMaterial color="#efe4cc" side={THREE.DoubleSide} /></mesh></group>)}
    <Hill p={[0, -3, -200]} r={120} h={18} c="#8aa088" />
  </group>
  <Birds f={f} y={10} />
  {glow > 0 && [[-1.5, -8], [1.5, -7]].map(([x, z], i) => <mesh key={'gl' + i} position={[x, 11, z]} rotation={[0, 0, (i - 0.5) * 0.15]}>
    <cylinderGeometry args={[0.8, 3.0, 16, 24, 1, true]} /><meshBasicMaterial color="#fff2c8" transparent opacity={glow * (0.12 + 0.03 * Math.sin(f / 20 + i))} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
</>;
// 23 Dec 2026 (lf09 QA): `life` 'plants' = no animals, birds or butterflies (creation day 3); 'sea' = birds and fish in the river, no land animals (day 5)
export const Eden: React.FC<{f: number; glow?: number; life?: 'plants' | 'sea'}> = ({f, glow = 0, life}) => <>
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
  {!life && <><Animal p={[-4.2, 0, -5.6]} f={f} kind="ox" rot={0.7} s={1.0} /><Animal p={[7.2, 0, -5.2]} f={f} kind="donkey" rot={-0.9} s={0.95} /></>}
  {life !== 'plants' && <Butterflies f={f} c={[0, 0, 1]} />}
  {life === 'sea' && Array.from({length: 14}).map((_, i) => { const ph = ((f * 0.9 + i * 37) % 160) / 160, x = -12 + i * 1.9 + Math.sin(f / 30 + i) * 0.8, jump = ph > 0.86 ? Math.sin((ph - 0.86) / 0.14 * Math.PI) : 0;
    return <mesh key={'fish' + i} position={[x + ph * 1.5, 0.05 + jump * 0.6, -3.4 + (rnd(i * 7) - 0.5) * 1.6]} rotation={[0, i % 2 ? 0 : Math.PI, jump ? (ph - 0.93) * 6 : 0]} scale={[1, 0.38, 0.32]}><sphereGeometry args={[0.16, 10, 8]} /><meshStandardMaterial color={i % 3 ? '#c8d0d8' : '#e09050'} roughness={0.35} metalness={0.3} /></mesh>; })}
  <Hill p={[-28, -3, -55]} r={32} h={14} c="#a8d088" /><Hill p={[22, -4, -62]} r={36} h={16} c="#98c080" /><Hill p={[-2, -6, -90]} r={46} h={20} c="#a0b8a0" />
  {life !== 'plants' && <Birds f={f} y={8} />}
  {glow > 0 && [[-3, -9], [0.5, -7.5], [4, -10]].map(([x, z], i) => <mesh key={'g' + i} position={[x, 7, z]} rotation={[0, 0, (i - 1) * 0.12]}>
    <cylinderGeometry args={[0.8 + i * 0.2, 2.6 + i * 0.4, 16, 24, 1, true]} /><meshBasicMaterial color="#fff2c8" transparent opacity={glow * (0.16 + 0.04 * Math.sin(f / 20 + i))} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
</>;

// ---------- long-form sets (12 Dec 2026, lf01 "Why Don't I Feel God?") ----------
// Mara's one-room house, open on the camera side (+z): plaster walls, a window with a rattling shutter, sleeping mat,
// low table with a book (her Bible) and a clay lamp that throws warm flickering light. Night: moonlight through the window.
export const Room: React.FC<{f: number; night?: boolean; lamp?: number}> = ({f, night, lamp = 1}) => {
  const fl = 1 + 0.08 * Math.sin(f / 3.1) + 0.05 * Math.sin(f / 1.7 + 1);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} />{pm('ground', '#b49670', 31, [14, 14])}</mesh>
    <mesh position={[0, 2.6, -2.6]} castShadow receiveShadow><boxGeometry args={[8.5, 5.2, 0.25]} />{pm('plaster', '#e2cba4', 32, [2.8, 1.1])}</mesh>
    {[-1, 1].map((d) => <mesh key={d} position={[d * 4.1, 2.6, 0.4]} castShadow receiveShadow><boxGeometry args={[0.25, 5.2, 6.2]} />{pm('plaster', '#dcc49c', 33 + d, [2, 1.1])}</mesh>)}
    <group position={[1.7, 1.75, -2.46]}>
      <mesh><planeGeometry args={[0.95, 0.85]} /><meshStandardMaterial color={night ? '#1e2a52' : '#ffe6b0'} emissive={night ? '#34468a' : '#ffd890'} emissiveIntensity={night ? 0.7 : 1.1} /></mesh>
      {[[0, 0.47, 1.1, 0.09], [0, -0.47, 1.1, 0.09], [-0.52, 0, 0.09, 1.0], [0.52, 0, 0.09, 1.0]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, 0.05]} castShadow><boxGeometry args={[w, h, 0.1]} />{pm('wood', '#6a4628', 35)}</mesh>)}
      <group position={[0.52, 0, 0.1]} rotation={[0, -0.5 - 0.18 * Math.sin(f / 21) * Math.sin(f / 9), 0]}><mesh position={[0.24, 0, 0]} castShadow><boxGeometry args={[0.48, 0.86, 0.04]} />{pm('wood', '#7a5636', 36)}</mesh></group>
    </group>
    <mesh position={[1.7, 1.0, -1.6]} rotation={[0.55, 0, 0]}><cylinderGeometry args={[0.45, 1.1, 2.6, 16, 1, true]} /><meshBasicMaterial color={night ? '#9fb4ff' : '#fff0c8'} transparent opacity={night ? 0.07 : 0.1} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
    <mesh position={[-1.7, 0.09, -1.55]} castShadow receiveShadow><boxGeometry args={[2.1, 0.18, 1.05]} />{pm('cloth', '#8a6a4a', 37)}</mesh>
    <mesh position={[-1.45, 0.22, -1.55]} castShadow><boxGeometry args={[1.5, 0.08, 1.0]} />{pm('cloth', '#4a5a8a', 38)}</mesh>
    <mesh position={[-2.45, 0.26, -1.55]} castShadow scale={[1, 0.5, 1.4]}><sphereGeometry args={[0.24, 14, 10]} />{std('#e8dcc0')}</mesh>
    <mesh position={[1.25, 0.18, -1.75]} castShadow receiveShadow><boxGeometry args={[1.0, 0.36, 0.62]} />{pm('wood', '#7a5432', 39)}</mesh>
    <mesh position={[1.05, 0.39, -1.75]} castShadow rotation={[0, 0.2, 0]}><boxGeometry args={[0.34, 0.07, 0.26]} />{std('#6a2418')}</mesh>
    <mesh position={[1.62, 0.41, -1.7]} castShadow scale={[1.3, 0.55, 1]}><sphereGeometry args={[0.09, 12, 8]} />{std('#a8603a')}</mesh>
    <mesh position={[1.7, 0.5 + 0.01 * Math.sin(f / 2), -1.7]} scale={[1, 1.5 * fl, 1]}><sphereGeometry args={[0.035, 10, 8]} /><meshBasicMaterial color="#ffd070" /></mesh>
    <pointLight position={[1.7, 0.85, -1.35]} color="#ffa850" intensity={lamp * (night ? 7 : 2.5) * fl} distance={10} decay={1.6} />
    {[[-3.6, 0, -2.1], [-3.3, 0, -2.2], [3.5, 0, -2.0]].map((p, i) => <Jar key={i} p={p as V3} s={1.1} c={i % 2 ? '#c88a5a' : '#a85a30'} />)}
    <mesh position={[-3.0, 1.7, -2.44]} rotation={[0.04 * Math.sin(f / 30), 0, 0]} castShadow><boxGeometry args={[1.1, 1.3, 0.03]} />{std('#a8442e')}</mesh>
  </>;
};

// wilderness beyond Beersheba (broom tree near the origin) and Horeb, the mountain of God, with its cave (around x = 60).
// fx: 'wind' (streaks, swaying), 'quake' (falling pebbles; the engine shakes the camera), 'fire' (flames at a distance).
// God is never shown as a figure: `glow` only brings soft light, as in Eden.
const Rock: React.FC<{p: V3; s: V3; c: string; seed?: number}> = ({p, s, c, seed = 0}) => <mesh position={p} scale={s} rotation={[seed * 0.7, seed * 1.9, seed * 0.3]} castShadow receiveShadow><dodecahedronGeometry args={[1, 0]} />{std(c, {flatShading: true})}</mesh>;
const Broom: React.FC<{p: V3; f: number; s?: number; wind?: number}> = ({p, f, s = 1, wind = 0}) => <group position={p} scale={s}>
  {Array.from({length: 16}).map((_, i) => { const a = (i / 16) * 6.28 + rnd(i) * 0.4, tilt = 0.25 + rnd(i * 3) * 0.45, len = 1.6 + rnd(i * 5) * 1.1, sw = Math.sin(f / 18 + i) * (0.03 + wind * 0.12);
    return <group key={i} rotation={[Math.sin(a) * tilt + sw, 0, Math.cos(a) * tilt + sw]}>
      <mesh position={[0, len / 2, 0]} castShadow><cylinderGeometry args={[0.012, 0.035, len, 5]} />{std('#6a7040')}</mesh>
      {Array.from({length: 9}).map((_, k) => <mesh key={k} position={[(rnd(i * 7 + k) - 0.5) * 0.3, len * (0.45 + k * 0.065), (rnd(i * 11 + k) - 0.5) * 0.3]} castShadow><icosahedronGeometry args={[0.05 + rnd(i + k) * 0.03, 0]} />{std(k % 3 ? '#8a9a58' : '#f2eee2', {flatShading: true})}</mesh>)}
    </group>; })}
</group>;
export const Wild: React.FC<{f: number; fx?: string; glow?: number}> = ({f, fx, glow = 0}) => {
  const gt = useMemo(() => { const x = paint('ground', '#d8b888', 41).clone(); x.repeat.set(70, 70); x.needsUpdate = true; return x; }, []);
  const wind = fx === 'wind' ? 1 : 0;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[400, 400]} /><meshStandardMaterial map={gt} roughness={1} /></mesh>
    <Broom p={[0, 0, -1.2]} f={f} s={1.15} />
    {[[-3, 0.3, -2.5, 0.7], [2.8, 0.25, -3.2, 0.55], [-6, 0.5, -6, 1.1], [7, 0.6, -8, 1.3], [-12, 0.9, -12, 1.8], [4.5, 0.2, 2.2, 0.35], [-2.2, 0.15, 1.6, 0.25]].map(([x, y, z, k], i) =>
      <Rock key={i} p={[x, y, z]} s={[k * 1.3, k, k]} c={['#b89a72', '#a88a64', '#c4a880'][i % 3]} seed={i} />)}
    {Array.from({length: 40}).map((_, i) => <mesh key={'sh' + i} position={[-30 + rnd(i) * 60, 0.15, -4 - rnd(i * 3) * 30]} castShadow><icosahedronGeometry args={[0.2 + rnd(i * 5) * 0.25, 0]} />{std(['#8a8a4a', '#9a8a5a'][i % 2], {flatShading: true})}</mesh>)}
    <Hill p={[-30, -4, -70]} r={34} h={14} c="#c8a078" kind="sand" /><Hill p={[24, -5, -80]} r={40} h={18} c="#b88a68" kind="sand" /><Hill p={[0, -8, -110]} r={50} h={24} c="#a88070" kind="sand" />
    {/* Horeb */}
    <Hill p={[60, -3, -34]} r={22} h={30} c="#9a8068" kind="sand" />
    {[[54, 3.2, -7.5, 4.2], [60, 4.6, -8, 4.4], [66, 3.4, -7.5, 4.0], [57, 7.5, -9, 3.6], [63.5, 7.8, -9, 3.4], [60, 10, -11, 4]].map(([x, y, z, k], i) => <Rock key={'c' + i} p={[x, y, z]} s={[k * 1.1, k, k * 0.9]} c={['#9a8268', '#8a7258', '#a48c70'][i % 3]} seed={i + 11} />)}
    {[[56.4, 1.4, -4.2, 1.6], [63.6, 1.5, -4.2, 1.7], [55, 0.5, -2.8, 0.8], [65.2, 0.4, -2.9, 0.6], [60, 3.6, -4.6, 1.5]].map(([x, y, z, k], i) => <Rock key={'h' + i} p={[x, y, z]} s={[k * 1.4, k, k]} c="#8a7258" seed={i + 4} />)}
    <mesh position={[60, 1.35, -3.9]}><circleGeometry args={[1.35, 24, 0, Math.PI]} /><meshBasicMaterial color="#0e0a08" /></mesh>
    <mesh position={[60, 0.7, -3.9]}><planeGeometry args={[2.7, 1.4]} /><meshBasicMaterial color="#0e0a08" /></mesh>
    {wind > 0 && Array.from({length: 46}).map((_, i) => { const x = 40 + ((f * (0.6 + rnd(i) * 0.5) + i * 7) % 45), y = 0.3 + rnd(i * 3) * 6, z = -2 + rnd(i * 5) * 8;
      return <mesh key={'w' + i} position={[x, y, z]} rotation={[0, 0, -0.05]}><planeGeometry args={[1.8 + rnd(i) * 2, 0.025]} /><meshBasicMaterial color="#fff4e0" transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} /></mesh>; })}
    {wind > 0 && Array.from({length: 30}).map((_, i) => { const x = 42 + ((f * 0.35 + i * 3.3) % 40); return <mesh key={'d' + i} position={[x, 0.2 + rnd(i) * 1.2 + Math.sin(f / 6 + i) * 0.2, -1 + rnd(i * 7) * 6]}><sphereGeometry args={[0.08 + rnd(i) * 0.12, 8, 6]} /><meshBasicMaterial color="#e6d2a8" transparent opacity={0.35} depthWrite={false} /></mesh>; })}
    {fx === 'quake' && Array.from({length: 14}).map((_, i) => { const t = ((f + i * 9) % 40) / 40; return <mesh key={'q' + i} position={[54 + rnd(i) * 12, 7.5 - t * 7.4, -4.6 + rnd(i * 3) * 0.5]} castShadow><icosahedronGeometry args={[0.1 + rnd(i * 2) * 0.12, 0]} />{std('#8a7258', {flatShading: true})}</mesh>; })}
    {fx === 'fire' && <group position={[60, 0, 14]}>
      {Array.from({length: 22}).map((_, i) => { const h = 0.9 + rnd(i) * 1.6 + Math.sin(f / 2.3 + i) * 0.35, x = (rnd(i * 3) - 0.5) * 12, z = (rnd(i * 5) - 0.5) * 2;
        return <mesh key={i} position={[x, h / 2, z]}><coneGeometry args={[0.22 + rnd(i * 7) * 0.2, h, 7]} /><meshBasicMaterial color={['#ff7a18', '#ffb030', '#e8400c'][i % 3]} transparent opacity={0.9} /></mesh>; })}
      <pointLight position={[0, 2.5, -1]} color="#ff7a30" intensity={60 * (1 + 0.15 * Math.sin(f / 1.9))} distance={30} decay={1.5} />
    </group>}
    {glow > 0 && [[-1.5, -3], [1.4, -2.5]].map(([x, z], i) => <mesh key={'g' + i} position={[x + (fx === 'voice' ? 60 : 0), 7, z]} rotation={[0, 0, (i - 0.5) * 0.15]}>
      <cylinderGeometry args={[0.6 + i * 0.2, 2.2, 16, 24, 1, true]} /><meshBasicMaterial color="#fff2c8" transparent opacity={glow * (0.14 + 0.04 * Math.sin(f / 20 + i))} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
    <Birds f={f} y={12} />
  </>;
};

// 16 Dec 2026 (q57, John 1:29 + Exodus 12): 'lamb' = a small white lamb (faces +x, r turns it); 'doormarks' = plain red-brown marks
// on the posts and lintel of a House5 door (p = door centre on the house front); 'river' = the Jordan with green banks and reeds
// (put it in `wild`, around x = 20); 'cross' = an empty wooden cross, for a far silhouette only (never with a figure on it).
const Lamb: React.FC<{f: number}> = ({f}) => <group>
  {Array.from({length: 22}).map((_, j) => { const a = rnd(j * 3) * 6.28, u = rnd(j * 7) * 2 - 1, q = Math.sqrt(1 - u * u); return <mesh key={j} position={[u * 0.23, 0.4 + q * Math.sin(a) * 0.12, q * Math.cos(a) * 0.13]} castShadow><icosahedronGeometry args={[0.085, 1]} />{std(j % 3 ? '#f8f2e4' : '#efe6d2')}</mesh>; })}
  <mesh position={[0, 0.4, 0]} scale={[1.6, 1, 1]} castShadow><sphereGeometry args={[0.155, 16, 12]} />{std('#f4ecda')}</mesh>
  {[[0.16, 0.08], [0.16, -0.08], [-0.16, 0.08], [-0.16, -0.08]].map(([x, z], j) => <mesh key={'l' + j} position={[x, 0.14, z]} castShadow><cylinderGeometry args={[0.03, 0.026, 0.29, 8]} />{std('#d8c4a4')}</mesh>)}
  <mesh position={[-0.31, 0.45, 0]} castShadow rotation={[0, 0, 0.5 + Math.sin(f / 7) * 0.12]}><sphereGeometry args={[0.06, 10, 8]} />{std('#f8f2e4')}</mesh>
  <group position={[0.3, 0.58, 0]} rotation={[0, Math.sin(f / 37) * 0.18, Math.sin(f / 24) * 0.06]}>
    <mesh position={[-0.05, -0.07, 0]} castShadow><sphereGeometry args={[0.1, 12, 10]} />{std('#f4ecda')}</mesh>
    <mesh castShadow scale={[1.3, 1, 0.95]}><sphereGeometry args={[0.095, 16, 12]} />{std('#ecd9bc')}</mesh>
    <mesh position={[0.112, -0.012, 0]}><sphereGeometry args={[0.024, 10, 8]} />{std('#c08a80')}</mesh>
    {[0, 1, 2, 3].map((j) => <mesh key={j} position={[-0.03 + (j % 2) * 0.05, 0.095, (j - 1.5) * 0.04]} castShadow><icosahedronGeometry args={[0.048, 1]} />{std('#f8f2e4')}</mesh>)}
    {[-1, 1].map((d) => <group key={d}><mesh position={[0.06, 0.028, d * 0.076]}><sphereGeometry args={[0.02, 10, 8]} /><meshBasicMaterial color="#1a1210" /></mesh><mesh position={[0.072, 0.036, d * 0.09]}><sphereGeometry args={[0.006, 6, 5]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <mesh position={[-0.03, 0.015, d * 0.13]} rotation={[d * 0.5, 0, 0]} scale={[0.55, 0.4, 1.3]} castShadow><sphereGeometry args={[0.055, 10, 8]} />{std('#e0c4a4')}</mesh></group>)}
  </group>
</group>;
const DoorMarks: React.FC = () => <group>
  {[-1, 1].flatMap((d) => [0, 1, 2, 3].map((j) => <mesh key={`${d}${j}`} position={[d * 0.48 + (rnd(j + d + 2) - 0.5) * 0.03, 1.2 + j * 0.14, 0.126]} rotation={[0, 0, (rnd(j * 3 + d + 5) - 0.5) * 0.5]}><planeGeometry args={[0.08, 0.2]} /><meshStandardMaterial color="#9a241c" emissive="#7a1410" emissiveIntensity={0.45} roughness={0.7} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={-2} /></mesh>))}
  {Array.from({length: 6}).map((_, j) => <mesh key={'t' + j} position={[-0.4 + j * 0.16, 1.95 + (rnd(j) - 0.5) * 0.03, 0.176]} rotation={[0, 0, (rnd(j * 5) - 0.5) * 0.4]}><planeGeometry args={[0.2, 0.09]} /><meshStandardMaterial color="#9a241c" emissive="#7a1410" emissiveIntensity={0.45} roughness={0.7} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={-2} /></mesh>)}
</group>;
const River: React.FC<{f: number}> = ({f}) => <group>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow><planeGeometry args={[44, 6.4]} />{pm('ground', '#9cb070', 61, [12, 2])}</mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} receiveShadow><planeGeometry args={[44, 4]} /><meshStandardMaterial color="#4f9ab8" roughness={0.12} metalness={0.15} emissive="#1e5a7a" emissiveIntensity={0.35} /></mesh>
  {Array.from({length: 34}).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-20 + ((i * 2.7 + f * 0.03) % 40), 0.04, (rnd(i) - 0.5) * 3.5]}><planeGeometry args={[0.8, 0.045]} /><meshBasicMaterial color="#e8f8ff" transparent opacity={0.55} /></mesh>)}
  <Tufts x0={-20} x1={20} z={-2.3} n={110} f={f} /><Tufts x0={-20} x1={20} z={2.3} n={70} seed={4} f={f} />
  {Array.from({length: 46}).map((_, i) => { const x = -18 + rnd(i * 3) * 36, h = 0.9 + rnd(i * 5) * 0.8; return <group key={'rd' + i} position={[x, 0, -2.2 - rnd(i * 7) * 0.7]} rotation={[0, 0, Math.sin(f / 22 + i) * 0.05]}><mesh position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[0.014, 0.02, h, 5]} />{std('#6a8a3a')}</mesh><mesh position={[0, h, 0]}><capsuleGeometry args={[0.03, 0.14, 4, 8]} />{std('#7a5232')}</mesh></group>; })}
  <Palm p={[-6.5, 0, -4.2]} f={f} s={1.2} /><Palm p={[5.2, 0, -4.8]} f={f} seed={3} s={1.35} /><Olive p={[-2.4, 0, -4.4]} s={1.1} f={f} seed={2} /><Olive p={[9, 0, -3.8]} s={1.1} f={f} seed={6} />
</group>;
const Cross: React.FC = () => <group>
  <mesh position={[0, 1.6, 0]} castShadow><boxGeometry args={[0.2, 3.2, 0.2]} />{pm('wood', '#5a3c26', 91)}</mesh><mesh position={[0, 2.4, 0]} castShadow><boxGeometry args={[1.7, 0.2, 0.2]} />{pm('wood', '#5a3c26', 92)}</mesh>
</group>;

// 17 Dec 2026 (q67 Genesis 4, q58 Luke 2): 'pasture' = green grazing land (put it in `wild`, around x = 20); 'grain' = a standing field of
// ripe grain (9 x 4 m); 'sheaf' = a tied bundle of grain; 'altar' = a low pile of field stones for an offering; 'crook' = Abel's
// shepherd's staff lying on the ground; 'beam' = soft light from above (God's presence, glory: light only); 'warm' = a warm point light.
const Pasture: React.FC<{f: number}> = ({f}) => <group>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow><planeGeometry args={[52, 30]} />{pm('ground', '#94a860', 62, [14, 8])}</mesh>
  <Tufts x0={-18} x1={18} z={-2.6} n={110} f={f} /><Tufts x0={-18} x1={18} z={-5} n={110} seed={4} f={f} /><Tufts x0={-18} x1={18} z={2.6} n={60} seed={8} f={f} />
  {[[-8.5, -6, 1.3], [8.5, -7, 1.4], [3, -11, 1.5], [-3.5, -12.5, 1.5], [14, -5, 1.2], [-14, -8, 1.3]].map(([x, z, k], i) => <Olive key={i} p={[x, 0, z]} s={k} f={f} seed={i + 3} />)}
</group>;
const GR = new THREE.CylinderGeometry(0.008, 0.012, 1, 4), GH = new THREE.SphereGeometry(0.035, 6, 5);
const Grain: React.FC<{f: number}> = ({f}) => <group>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0]} receiveShadow><planeGeometry args={[10, 4.6]} />{pm('ground', '#a8844e', 63, [3, 2])}</mesh>
  {Array.from({length: 420}).map((_, i) => { const x = -4.6 + rnd(i * 3) * 9.2, z = -1.9 + (i % 12) * 0.34 + (rnd(i * 5) - 0.5) * 0.2, h = 0.78 + rnd(i * 7) * 0.25;
    return <group key={i} position={[x, 0, z]} rotation={[(rnd(i) - 0.5) * 0.16, 0, (rnd(i * 11) - 0.5) * 0.18 + Math.sin(f / 22 + x * 1.3) * 0.05]}>
      <mesh geometry={GR} position={[0, h / 2, 0]} scale={[1, h, 1]}>{std(i % 3 ? '#d0a448' : '#b8943c')}</mesh><mesh geometry={GH} position={[0, h + 0.06, 0]} scale={[0.85, 2.6, 0.85]} castShadow>{std(i % 2 ? '#e6bc58' : '#d8a840')}</mesh></group>; })}
</group>;
const Sheaf: React.FC = () => <group>
  {Array.from({length: 26}).map((_, j) => { const a = j * 2.4, r = 0.02 + (j % 5) * 0.018; return <group key={j} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} rotation={[Math.sin(a) * r * 2.6, 0, -Math.cos(a) * r * 2.6]}>
    <mesh geometry={GR} position={[0, 0.33, 0]} scale={[1, 0.66, 1]}>{std('#d0a448')}</mesh><mesh geometry={GH} position={[0, 0.7, 0]} scale={[0.85, 2.2, 0.85]} castShadow>{std(j % 2 ? '#e6bc58' : '#d8a840')}</mesh></group>; })}
  <mesh position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.085, 0.018, 6, 18]} />{std('#8a5a30')}</mesh>
</group>;
const Altar: React.FC = () => <group>
  {[[-0.36, 0.16, 0.18], [0.02, 0.17, 0.24], [0.38, 0.15, 0.16], [-0.3, 0.16, -0.18], [0.12, 0.17, -0.2], [0.4, 0.16, -0.16], [-0.2, 0.42, 0.06], [0.2, 0.42, 0.04]].map(([x, y, z], j) =>
    <mesh key={j} position={[x, y, z]} scale={[0.25, 0.17, 0.23]} rotation={[rnd(j) * 0.4, rnd(j * 3) * 3, rnd(j * 5) * 0.3]} castShadow receiveShadow><dodecahedronGeometry args={[1, 0]} />{std(['#a89a86', '#958874', '#b8aa94'][j % 3], {flatShading: true})}</mesh>)}
  <mesh position={[0, 0.6, 0.02]} rotation={[0, 0.1, 0.02]} castShadow receiveShadow><boxGeometry args={[0.95, 0.1, 0.62]} />{pm('stone', '#b4a68e', 64)}</mesh>
</group>;
const Crook: React.FC = () => { const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.85, 0], [0, 0.01], [0.6, 0], [0.8, 0.04], [0.9, 0.14], [0.84, 0.24], [0.72, 0.22]].map(([x, z]) => new THREE.Vector3(x, 0.035, z))), 60, 0.032, 8, false), []);
  return <mesh geometry={g} castShadow receiveShadow>{pm('wood', '#e0cc9c', 65)}</mesh>; };
const Beam: React.FC<{f: number}> = ({f}) => <group>
  {[[0.45, 1.5, 0.085], [0.9, 2.5, 0.045]].map(([a, b, o], i) => <mesh key={i} position={[0, 22, 0]}><cylinderGeometry args={[a, b, 44, 28, 1, true]} /><meshBasicMaterial color="#fff2c8" transparent opacity={o * (1 + 0.1 * Math.sin(f / 20 + i))} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
  <pointLight position={[0, 2.7, 0.9]} color="#fff0c4" intensity={3} distance={9} decay={1.5} />
</group>;

// small story props placed per shot (bread and water jar for Elijah, firewood, a book, a scrap note)
// 13 Dec 2026 (Genesis 3): 'tree' = the tree in the midst of the garden (a fruit tree placed per shot, golden fruit);
// 'serpent' = the serpent of Genesis 3, ONLY ever an animal (a snake coiled on the tree trunk), never a human form.
const Serpent: React.FC<{f: number}> = ({f}) => {
  const geo = useMemo(() => { const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * Math.PI * 5.2; pts.push(new THREE.Vector3(Math.cos(a) * 0.26, 0.3 + t * 0.95, Math.sin(a) * 0.26)); }
    pts.push(new THREE.Vector3(0.36, 1.34, 0.14), new THREE.Vector3(0.5, 1.4, 0.28), new THREE.Vector3(0.62, 1.42, 0.36));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.045, 10, false); }, []);
  const sw = Math.sin(f / 22) * 0.12, nod = Math.sin(f / 15) * 0.05;
  return <group>
    <mesh geometry={geo} castShadow><meshToonMaterial color="#5a8a2a" /></mesh>
    <group position={[0.64, 1.42 + nod, 0.37]} rotation={[0, -0.5 + sw, 0]}>
      <mesh castShadow scale={[1.5, 0.8, 1.05]}><sphereGeometry args={[0.06, 14, 10]} /><meshToonMaterial color="#6a9a30" /></mesh>
      {[-1, 1].map((s) => <group key={s}><mesh position={[0.045, 0.025, s * 0.04]}><sphereGeometry args={[0.016, 8, 6]} /><meshBasicMaterial color="#f2d040" /></mesh>
        <mesh position={[0.058, 0.027, s * 0.042]}><sphereGeometry args={[0.008, 6, 5]} /><meshBasicMaterial color="#141008" /></mesh></group>)}
      {Math.sin(f / 9) > 0.6 && <mesh position={[0.12, -0.005, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.006, 0.07, 4]} /><meshBasicMaterial color="#b0302a" /></mesh>}
    </group>
    {Array.from({length: 18}).map((_, i) => { const t = (i + 0.5) / 18, a = t * Math.PI * 5.2; return <mesh key={i} position={[Math.cos(a) * 0.295, 0.3 + t * 0.95, Math.sin(a) * 0.295]}><sphereGeometry args={[0.018, 6, 5]} /><meshToonMaterial color="#c8a030" /></mesh>; })}
  </group>;
};
const POT = [[0, 0], [0.1, 0], [0.17, 0.08], [0.2, 0.18], [0.17, 0.28], [0.09, 0.35], [0.08, 0.4], [0.12, 0.44], [0.105, 0.44], [0.065, 0.4], [0.07, 0.34]].map(([x, y]) => new THREE.Vector2(x, y));
export type Prop = {k: 'bread' | 'jar' | 'wood' | 'book' | 'note' | 'cup' | 'tree' | 'serpent' | 'branch' | 'stone' | 'bundle' | 'pot' | 'manger' | 'wheel' | 'flowers' | 'lamb' | 'doormarks' | 'river' | 'cross' | 'cloth' | 'washline' | 'coins' | 'pasture' | 'grain' | 'sheaf' | 'altar' | 'crook' | 'beam' | 'warm' | 'tent' | 'star' | 'plank' | 'ribs' | 'ark' | 'rain' | 'arkin' | 'pairs' | 'flood' | 'cord' | 'famtree' | 'dove' | 'doveleaf' | 'peaks' | 'altarfire' | 'rainbow' | 'donkey' | 'tower' | 'bricks' | 'bag' | 'charger' | 'boat' | 'net' | 'lake'; p: V3; s?: number; r?: number; o?: number | [number, number][]};
// 19 Dec 2026 (Genesis 7, Matthew 1): 'ark' = the finished ark (long wooden hull, roof, window band, side door + ramp; `o` 0 = door open, 1 = shut, keyframable);
// 'rain' = heavy rain falling in a 30 x 30 m column around p; 'arkin' = inside the ark (closed wooden hold, beams, straw, animals in stalls, hanging lamp; camera goes inside);
// 'pairs' = animals walking two by two toward +x (ox, donkey, sheep pairs); 'flood' = wide water surface at p[1] with slow swell (no people in it); 'cord' = a scarlet cord hanging from a window (Rahab, Joshua 2:18).
const okf = (o: Prop['o'], f: number) => typeof o === 'number' ? o : !o ? 0 : o.length === 1 ? o[0][1] : (() => { let a = o[0], b = o[o.length - 1]; if (f <= a[0]) return a[1]; if (f >= b[0]) return b[1];
  for (let i = 0; i < o.length - 1; i++) if (f >= o[i][0] && f <= o[i + 1][0]) { a = o[i]; b = o[i + 1]; break; } const t = (f - a[0]) / Math.max(1, b[0] - a[0]); return a[1] + (b[1] - a[1]) * (t * t * (3 - 2 * t)); })();
const ArkP: React.FC<{f: number; o: number}> = ({o}) => { const L = 30, W = 7, H = 5;
  return <group>
    {[-1, 1].map((sd) => <mesh key={sd} position={[0, H / 2 + 0.3, sd * W / 2]} castShadow receiveShadow><boxGeometry args={[L, H, 0.3]} />{pm('wood', '#8a6038', 140, [6, 1.2])}</mesh>)}
    {[-1, 1].map((sd) => <mesh key={'e' + sd} position={[sd * L / 2, H / 2 + 0.3, 0]} castShadow receiveShadow><boxGeometry args={[0.3, H, W]} />{pm('wood', '#7e5632', 141, [1.5, 1.2])}</mesh>)}
    <mesh position={[0, 0.3, 0]} receiveShadow><boxGeometry args={[L, 0.3, W]} />{pm('wood', '#6a4628', 142, [6, 1.5])}</mesh>
    {Array.from({length: 9}).map((_, j) => [-1, 1].map((sd) => <mesh key={j + '_' + sd} position={[0, 0.75 + j * 0.52, sd * (W / 2 + 0.17)]}><boxGeometry args={[L + 0.1, 0.05, 0.04]} /><meshStandardMaterial color="#4e3420" roughness={1} /></mesh>))}
    {[-1, 1].map((sd) => <mesh key={'r' + sd} position={[0, H + 1.25, sd * W / 4]} rotation={[sd * -0.48, 0, 0]} castShadow receiveShadow><boxGeometry args={[L + 0.8, 0.22, W / 2 + 0.9]} />{pm('wood', '#6e4a2c', 143, [6, 1])}</mesh>)}
    {[-1, 1].map((sd) => <mesh key={'w' + sd} position={[0, H + 0.45, sd * (W / 2 - 0.2)]}><boxGeometry args={[L - 1, 0.6, 0.2]} /><meshStandardMaterial color="#1a120c" roughness={1} /></mesh>)}
    {[-1, 1].map((sd) => <mesh key={'g' + sd} position={[sd * (L / 2 + 0.05), H + 1.0, 0]}><boxGeometry args={[0.25, 1.6, W - 0.6]} />{pm('wood', '#6e4a2c', 144)}</mesh>)}
    <mesh position={[2, 1.75, W / 2 + 0.16]}><boxGeometry args={[2.0, 2.7, 0.06]} /><meshStandardMaterial color="#120a06" roughness={1} /></mesh>
    <group position={[1.0, 0.4, W / 2 + 0.2]} rotation={[0, (1 - o) * -1.75, 0]}><mesh position={[1.0, 1.35, 0]} castShadow><boxGeometry args={[2.0, 2.7, 0.14]} />{pm('wood', '#9a6e42', 145)}</mesh>
      {[0.5, 1.35, 2.2].map((y) => <mesh key={y} position={[1.0, y, 0.09]}><boxGeometry args={[2.0, 0.12, 0.04]} />{pm('wood', '#6a4628', 146)}</mesh>)}</group>
    <mesh position={[2, 0.32, W / 2 + 2.3]} rotation={[0.19, 0, 0]} castShadow receiveShadow><boxGeometry args={[2.1, 0.12, 4.3]} />{pm('wood', '#a07448', 147)}</mesh>
    {[-12, -6, 6, 12].map((x) => [-1, 1].map((sd) => <mesh key={x + '' + sd} position={[x, 0.12, sd * (W / 2 - 0.3)]} castShadow><boxGeometry args={[0.8, 0.3, 0.8]} />{pm('stone', '#8a7a62', 148)}</mesh>))}
  </group>; };
const RainP: React.FC<{f: number}> = ({f}) => <group>{Array.from({length: 420}).map((_, i) => { const x = (rnd(i) - 0.5) * 30, z = (rnd(i * 3) - 0.5) * 30, y = 16 - ((f * 0.55 + rnd(i * 7) * 16) % 16);
  return <mesh key={i} position={[x, y, z]} rotation={[0, 0, 0.12]}><boxGeometry args={[0.018, 0.9, 0.018]} /><meshBasicMaterial color="#c8d4e8" transparent opacity={0.45} depthWrite={false} /></mesh>; })}</group>;
const ArkIn: React.FC<{f: number}> = ({f}) => { const fl = 1 + 0.07 * Math.sin(f / 3.3) + 0.04 * Math.sin(f / 1.9);
  return <group>
    <mesh position={[0, 0, 0]} receiveShadow><boxGeometry args={[12, 0.1, 9]} />{pm('wood', '#6a4a2e', 150, [3, 2])}</mesh>
    <mesh position={[0, 3.4, 0]}><boxGeometry args={[12, 0.1, 9]} />{pm('wood', '#4a3220', 151, [3, 2])}</mesh>
    <mesh position={[0, 1.7, -4.5]} receiveShadow><boxGeometry args={[12, 3.4, 0.15]} />{pm('wood', '#7a5434', 152, [3, 1])}</mesh>
    <mesh position={[0, 1.7, 4.5]}><boxGeometry args={[12, 3.4, 0.15]} />{pm('wood', '#5a3c24', 153, [3, 1])}</mesh>
    {[-1, 1].map((d) => <mesh key={d} position={[d * 6, 1.7, 0]} receiveShadow><boxGeometry args={[0.15, 3.4, 9]} />{pm('wood', '#704c30', 154 + d, [2, 1])}</mesh>)}
    {[-4.5, -1.5, 1.5, 4.5].map((x) => <mesh key={x} position={[x, 3.15, 0]} castShadow><boxGeometry args={[0.25, 0.3, 9]} />{pm('wood', '#5a3c22', 157)}</mesh>)}
    {[-4.5, -1.5, 1.5, 4.5].map((x) => <mesh key={'p' + x} position={[x, 1.6, -3.0]} castShadow><boxGeometry args={[0.2, 3.2, 0.2]} />{pm('wood', '#5a3c22', 158)}</mesh>)}
    {[-3, 0, 3].map((x) => <mesh key={'f' + x} position={[x, 0.55, -2.9]} castShadow><boxGeometry args={[2.8, 0.1, 0.08]} />{pm('wood', '#8a6038', 159)}</mesh>)}
    {Array.from({length: 60}).map((_, i) => <mesh key={'s' + i} position={[(rnd(i) - 0.5) * 11, 0.07, -4 + rnd(i * 3) * 2.2]} rotation={[0, rnd(i * 5) * 3, 1.5]}><cylinderGeometry args={[0.006, 0.006, 0.35, 3]} /><meshStandardMaterial color="#d8b860" /></mesh>)}
    <Animal p={[-3.2, 0.05, -3.8]} f={f} kind="ox" rot={0.2} s={0.95} /><Animal p={[3.1, 0.05, -3.8]} f={f + 30} kind="donkey" rot={-0.3} s={0.9} />
    <group position={[0, 0.05, -3.7]}><Lamb f={f} /></group><group position={[0.6, 0.05, -3.9]} rotation={[0, 2.8, 0]}><Lamb f={f + 20} /></group>
    <mesh position={[0.6, 2.55, 0.6]}><cylinderGeometry args={[0.006, 0.006, 0.8, 4]} /><meshStandardMaterial color="#2a1a10" /></mesh>
    <mesh position={[0.6, 2.12, 0.6]} scale={[1, 1.4 * fl, 1]}><sphereGeometry args={[0.05, 10, 8]} /><meshBasicMaterial color="#ffd070" /></mesh>
    <pointLight position={[0.6, 2.0, 0.6]} color="#ffa850" intensity={9 * fl} distance={12} decay={1.5} castShadow />
    <pointLight position={[0, 1.6, 3.5]} color="#8a6a50" intensity={2} distance={9} decay={1.6} />
  </group>; };
const PairsP: React.FC<{f: number}> = ({f}) => <group>{[['ox', 0], ['donkey', -3.4], ['sheep', -6.4], ['ox', -9.4]].map(([k, x0], i) => { const x = (x0 as number) + f * 0.022, b = Math.sin(f / 5 + i) * 0.02;
  return <group key={i} position={[x, b, 0]}>{k === 'sheep' ? <><group position={[0, 0, -0.5]}><Lamb f={f + i * 9} /></group><group position={[0.15, 0, 0.5]}><Lamb f={f + i * 13} /></group></>
    : <><Animal p={[0, 0, -0.75]} f={f + i * 11} kind={k as any} rot={-Math.PI / 2 + 0.05} s={0.9} /><Animal p={[0.25, 0, 0.75]} f={f + i * 17} kind={k as any} rot={-Math.PI / 2 - 0.05} s={0.86} /></>}</group>; })}</group>;
const FloodP: React.FC<{f: number}> = ({f}) => <group>
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[400, 400]} /><meshStandardMaterial color="#3a5668" roughness={0.25} metalness={0.2} emissive="#0e1e2a" /></mesh>
  {Array.from({length: 70}).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-60 + ((rnd(i) * 120 + f * 0.04) % 120), 0.03 + Math.sin(f / 18 + i) * 0.04, -50 + rnd(i * 3) * 70]}><planeGeometry args={[2.6 + rnd(i * 5) * 3, 0.07]} /><meshBasicMaterial color="#b8c8d4" transparent opacity={0.35} /></mesh>)}</group>;
const CordP: React.FC<{f: number}> = ({f}) => <group rotation={[0, 0, Math.sin(f / 23) * 0.04]}><mesh position={[0, -0.9, 0]} castShadow><cylinderGeometry args={[0.025, 0.025, 1.8, 6]} /><meshStandardMaterial color="#c0162a" roughness={0.7} /></mesh>
  <mesh position={[0, -1.82, 0]}><sphereGeometry args={[0.05, 8, 6]} /><meshStandardMaterial color="#a0101e" /></mesh></group>;
// 'famtree' = a school family-tree poster flat on a desk (0.6 x 0.42 m): trunk, branches and name boxes, one box left empty (dashed)
const FamTree: React.FC = () => <group rotation={[-Math.PI / 2, 0, 0]}>
  <mesh><planeGeometry args={[0.6, 0.42]} /><meshStandardMaterial color="#f6f2e6" roughness={0.9} side={THREE.DoubleSide} /></mesh>
  {[[0, -0.11, 0.012, 0.16], [-0.09, 0.0, 0.2, 0.01], [0.09, 0.0, 0.2, 0.01], [-0.15, 0.06, 0.01, 0.1], [0.15, 0.06, 0.01, 0.1], [-0.03, 0.06, 0.01, 0.1], [0.03, 0.06, 0.01, 0.1]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, 0.001]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#5a3c22" /></mesh>)}
  {[[0, -0.17], [-0.18, 0.13], [-0.06, 0.13], [0.18, 0.13]].map(([x, y], i) => <group key={'b' + i} position={[x, y, 0.002]}><mesh><planeGeometry args={[0.1, 0.05]} /><meshBasicMaterial color={['#7ab06a', '#e0b050', '#6a9ad0', '#d07a6a'][i]} /></mesh>
    {[0, 1].map((k) => <mesh key={k} position={[0, 0.008 - k * 0.016, 0.001]}><planeGeometry args={[0.07 - k * 0.02, 0.006]} /><meshBasicMaterial color="#2a2a30" /></mesh>)}</group>)}
  {Array.from({length: 8}).map((_, k) => { const a = (k / 8) * Math.PI * 2; return <mesh key={'d' + k} position={[0.06 + Math.cos(a) * 0.05, 0.13 + Math.sin(a) * 0.026, 0.002]} rotation={[0, 0, a + Math.PI / 2]}><planeGeometry args={[0.02, 0.004]} /><meshBasicMaterial color="#8a8a90" /></mesh>; })}
</group>;
// 20 Dec 2026 (Genesis 8): 'dove' = a white dove; `o` (keyframable 0..1) moves it along its flight line (8 m forward along local +x, rising 2.5 m) with flapping wings;
// without `o` it sits with folded wings. 'doveleaf' = the same dove carrying a fresh olive leaf in its beak (Genesis 8:11). 'peaks' = rocky mountain tops just above the water (Genesis 8:4-5).
const DoveP: React.FC<{f: number; o?: Prop['o']; lf: number; leaf?: boolean}> = ({f, o, lf, leaf}) => { const fly = o !== undefined, t = fly ? okf(o, lf) : 0;
  const fl = fly ? Math.sin(f * 0.9) * 0.9 : 0, bob = fly ? Math.sin(f * 0.9 + 1) * 0.04 : Math.sin(f / 20) * 0.005;
  return <group position={[t * 8, t * 2.5 + bob, 0]} rotation={[0, 0, fly ? 0.12 : 0]}>
    <mesh castShadow scale={[1.6, 0.85, 0.85]}><sphereGeometry args={[0.09, 16, 12]} /><meshStandardMaterial color="#f6f4ee" roughness={0.6} /></mesh>
    <mesh position={[0.13, 0.07, 0]} castShadow><sphereGeometry args={[0.055, 14, 10]} /><meshStandardMaterial color="#f8f6f0" roughness={0.6} /></mesh>
    <mesh position={[0.19, 0.06, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.014, 0.05, 6]} /><meshStandardMaterial color="#c89a7a" /></mesh>
    {[-1, 1].map((sd) => <mesh key={sd} position={[0.155, 0.085, sd * 0.04]}><sphereGeometry args={[0.009, 6, 5]} /><meshBasicMaterial color="#1a1410" /></mesh>)}
    <mesh position={[-0.17, 0.01, 0]} rotation={[0, 0, -0.15]} scale={[1, 0.18, 1]} castShadow><boxGeometry args={[0.16, 0.1, 0.11]} /><meshStandardMaterial color="#ecebe4" roughness={0.7} /></mesh>
    {[-1, 1].map((sd) => <group key={'w' + sd} position={[0.0, 0.05, sd * 0.06]} rotation={[sd * (fly ? fl : -0.15), 0, 0]}>
      <mesh position={[-0.03, 0, sd * (fly ? 0.13 : 0.02)]} scale={[1, 0.12, 1]} castShadow><boxGeometry args={[fly ? 0.2 : 0.22, 0.1, fly ? 0.26 : 0.06]} /><meshStandardMaterial color="#eeede6" roughness={0.7} /></mesh></group>)}
    {leaf && <group position={[0.22, 0.05, 0.015]} rotation={[0.3, 0.2, -0.5]}>
      <mesh scale={[1, 0.25, 0.32]} castShadow><sphereGeometry args={[0.06, 12, 8]} /><meshStandardMaterial color="#6e8a3a" roughness={0.6} /></mesh>
      <mesh position={[-0.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.003, 0.003, 0.05, 4]} /><meshStandardMaterial color="#5a4a2a" /></mesh></group>}
  </group>; };
const RAINBOW = ['#ff4a3a', '#ff9a2a', '#ffe23a', '#5ad04a', '#3aa0ff', '#4a5aff', '#9a4aff'];
const RainbowP: React.FC<{o: number}> = ({o}) => <group>{RAINBOW.map((c, j) => <mesh key={j}><torusGeometry args={[34 - j * 0.7, 0.38, 6, 120, Math.PI]} /><meshBasicMaterial color={c} transparent opacity={0.32 * o} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}</group>;
const PeaksP: React.FC = () => <group>{[[0, 0, 7, 3.2], [-14, -6, 5, 2.2], [12, -10, 6, 2.6], [-26, -18, 8, 3.6]].map(([x, z, r, h], i) =>
  <mesh key={i} position={[x, h / 2 - 0.4, z]} castShadow receiveShadow scale={[1, h / r, 0.8]}><dodecahedronGeometry args={[r, 1]} />{pm('stone', ['#8a7c66', '#7e7260', '#94866e', '#857864'][i], 170 + i)}</mesh>)}</group>;
const TowerP: React.FC<{o: number}> = ({o}) => { // a stepped mud-brick tower of Shinar (inspired by Mesopotamian ziggurats; not a claim about the real one), o = how far it is built (0..1)
  const T = [[26, 7], [20, 6.5], [15, 6], [11, 5.5], [7.5, 5], [4.8, 4.5]]; let y = 0; const n = Math.max(1, Math.ceil(o * T.length));
  return <group>{T.slice(0, n).map(([w, h], i) => { const y0 = y; y += h; const top = i === n - 1, hh = top ? h * (0.35 + 0.65 * ((o * T.length) - i > 1 ? 1 : Math.max(0, o * T.length - i))) : h;
    return <group key={i}>
      <mesh position={[0, y0 + hh / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, hh, w * 0.8]} />{pm('stone', ['#c49a6c', '#ba9062', '#c8a070', '#b48a5e', '#c09668', '#cca474'][i], 180 + i, [w / 3, hh / 2])}</mesh>
      <mesh position={[0, y0 + hh - 0.15, 0]} castShadow receiveShadow><boxGeometry args={[w + 0.5, 0.3, w * 0.8 + 0.5]} />{pm('stone', '#a07a54', 196 + i)}</mesh>
      {i === 0 && <mesh position={[0, 3.2, w * 0.4 + 3.5]} rotation={[0.62, 0, 0]} castShadow receiveShadow><boxGeometry args={[3, 0.5, 12]} />{pm('stone', '#a88460', 199, [1, 4])}</mesh>}
      {top && Array.from({length: 7}).map((_, j) => <mesh key={'sc' + j} position={[-w / 2 + (j / 6) * w, y0 + hh + 1.2, w * 0.4 + 0.2]} castShadow><cylinderGeometry args={[0.07, 0.08, 2.6 + (j % 2) * 0.8, 5]} />{pm('wood', '#6a4a2a', 195)}</mesh>)}
    </group>; })}</group>; };
const BricksP: React.FC = () => <group>{Array.from({length: 30}).map((_, j) => { const l = Math.floor(j / 10), k = j % 10, x = (k % 5) * 0.24 - 0.48, z = Math.floor(k / 5) * 0.14 - 0.07;
  return <mesh key={j} position={[x + (l % 2) * 0.06, 0.04 + l * 0.085, z]} rotation={[0, (rnd(j) - 0.5) * 0.08, 0]} castShadow receiveShadow><boxGeometry args={[0.22, 0.08, 0.12]} /><meshStandardMaterial color={['#a8643a', '#b4703f', '#9c5c36'][j % 3]} roughness={0.95} /></mesh>; })}</group>;
export const Props: React.FC<{items: Prop[]; f?: number; lf?: number}> = ({items, f = 0, lf}) => <>
  {items.map((it, i) => <group key={i} position={it.p} scale={it.s ?? 1} rotation={[0, it.r ?? 0, 0]}>
    {it.k === 'bread' && <mesh position={[0, 0.06, 0]} castShadow scale={[1, 0.45, 1]}><sphereGeometry args={[0.16, 14, 10]} />{std('#c88a48')}</mesh>}
    {it.k === 'jar' && <Jar p={[0, 0, 0]} s={0.55} c="#a85a30" />}
    {it.k === 'cup' && <mesh position={[0, 0.06, 0]} castShadow><cylinderGeometry args={[0.06, 0.045, 0.12, 12]} />{std('#b0703a')}</mesh>}
    {it.k === 'wood' && Array.from({length: 7}).map((_, j) => <mesh key={j} position={[(j % 3 - 1) * 0.11, 0.06 + Math.floor(j / 3) * 0.1, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.05, 0.055, 0.9, 7]} />{pm('wood', '#7a5432', 40 + j)}</mesh>)}
    {it.k === 'book' && <mesh position={[0, 0.035, 0]} castShadow><boxGeometry args={[0.34, 0.07, 0.26]} />{std('#6a2418')}</mesh>}
    {it.k === 'tree' && <FruitTree p={[0, 0, 0]} s={1.25} f={f} seed={21} fruit="#f2b030" />}
    {it.k === 'serpent' && <Serpent f={f} />}
    {it.k === 'lamb' && <Lamb f={f + i * 13} />}
    {it.k === 'doormarks' && <DoorMarks />}
    {it.k === 'river' && <River f={f} />}
    {it.k === 'cross' && <Cross />}
    {it.k === 'pasture' && <Pasture f={f} />}
    {it.k === 'grain' && <Grain f={f} />}
    {it.k === 'sheaf' && <Sheaf />}
    {it.k === 'altar' && <Altar />}
    {it.k === 'crook' && <Crook />}
    {it.k === 'beam' && <Beam f={f} />}
    {/* 18 Dec 2026 (Genesis 6, Numbers 24): 'tent' = a dark goat-hair tent of Israel's camp; 'star' = one bright star high in the night sky (far away, a sign, not a figure);
        'plank' = a sawn board for the ark; 'ribs' = the first frame of the ark (a keel with a few ribs) */}
    {it.k === 'tent' && <group>
      <mesh position={[0, 0.62, 0]} rotation={[0, 0, 0]} castShadow receiveShadow scale={[1, 1, 1]}><cylinderGeometry args={[0.001, 1.15, 1.25, 4, 1]} />{pm('cloth', '#3a2c22', 120)}</mesh>
      <mesh position={[0, 0.3, 0.8]} castShadow><boxGeometry args={[0.5, 0.6, 0.04]} /><meshStandardMaterial color="#120c08" roughness={1} /></mesh>
      <mesh position={[0, 1.35, 0]}><cylinderGeometry args={[0.025, 0.025, 0.3, 6]} />{pm('wood', '#6a4a2a', 121)}</mesh></group>}
    {it.k === 'star' && <group>
      <mesh><sphereGeometry args={[0.35, 16, 12]} /><meshBasicMaterial color="#fffbe8" /></mesh>
      {[1.4, 2.8, 5].map((r, j) => <mesh key={j}><sphereGeometry args={[r, 20, 14]} /><meshBasicMaterial color="#ffeeb0" transparent opacity={[0.22, 0.09, 0.035][j] * (1 + 0.12 * Math.sin(f / 14 + j))} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
      {[0, 1].map((j) => <mesh key={'r' + j} rotation={[0, 0, j * Math.PI / 2]}><planeGeometry args={[9, 0.12]} /><meshBasicMaterial color="#fff4cc" transparent opacity={0.35} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}</group>}
    {it.k === 'plank' && <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[2.4, 0.06, 0.3]} />{pm('wood', '#b08050', 122)}</mesh>}
    {it.k === 'ribs' && <group>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow><boxGeometry args={[9, 0.24, 0.32]} />{pm('wood', '#b08050', 123)}</mesh>
      {[-3.6, -1.8, 0, 1.8, 3.6].map((x, j) => [-1, 1].map((sd) => <mesh key={j + '_' + sd} position={[x, 0.95, sd * 0.75]} rotation={[sd * 0.5, 0, 0]} castShadow receiveShadow><boxGeometry args={[0.16, 1.8, 0.14]} />{pm('wood', '#a87a4a', 124 + j)}</mesh>))}
      {[-1, 1].map((sd) => [0.45, 1.05].map((y, k) => <mesh key={'p' + sd + k} position={[0, y, sd * (0.42 + y * 0.52)]} castShadow receiveShadow><boxGeometry args={[8.6, 0.18, 0.06]} />{pm('wood', '#c09060', 130 + k)}</mesh>))}</group>}
    {it.k === 'ark' && <ArkP f={f} o={okf(it.o, lf ?? f)} />}
    {it.k === 'rain' && <RainP f={f} />}
    {it.k === 'arkin' && <ArkIn f={f} />}
    {it.k === 'pairs' && <PairsP f={lf ?? f} />}
    {it.k === 'flood' && <FloodP f={f} />}
    {it.k === 'cord' && <CordP f={f} />}
    {it.k === 'famtree' && <FamTree />}
    {(it.k === 'dove' || it.k === 'doveleaf') && <DoveP f={f} o={it.o} lf={lf ?? f} leaf={it.k === 'doveleaf'} />}
    {it.k === 'peaks' && <PeaksP />}
    {/* 22 Dec 2026 (Genesis 9:13, q69): 'rainbow' = a soft rainbow arc in the sky (radius 34 m at p, faces +z; `o` 0..1 = how strongly it shows, keyframable);
        'donkey' = one standing/walking donkey (Matthew 2:14 journey; `s` scales; walks toward +x at 0.03 m/frame when o > 0) */}
    {it.k === 'rainbow' && <RainbowP o={it.o === undefined ? 1 : okf(it.o, lf ?? f)} />}
    {/* 23 Dec 2026 (Genesis 11, q70): 'tower' = a stepped mud-brick tower with ramps and scaffold poles on the top tier (`o` 0..1 = how far it is built; about 34 m tall when finished); 'bricks' = a stack of baked bricks (11:3) */}
    {it.k === 'tower' && <TowerP o={it.o === undefined ? 1 : okf(it.o, lf ?? f)} />}
    {it.k === 'bricks' && <BricksP />}
    {/* 23 Dec 2026 (q92 modern classroom): 'bag' = a school backpack standing on a desk or the floor (`o` 0..1 = how far the zip is open: a dark gap appears);
        'charger' = a white phone charger (plug + coiled cable) lying on a desk */}
    {it.k === 'bag' && <group>
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow><boxGeometry args={[0.34, 0.42, 0.18]} /><meshStandardMaterial color="#2c4a7a" roughness={0.85} /></mesh>
      <mesh position={[0, 0.43, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.09, 0.09, 0.34, 12, 1, false, 0, Math.PI]} /><meshStandardMaterial color="#2c4a7a" roughness={0.85} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.16, 0.095]} castShadow><boxGeometry args={[0.24, 0.18, 0.04]} /><meshStandardMaterial color="#24406c" roughness={0.85} /></mesh>
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.11, 0.25, -0.1]} castShadow><boxGeometry args={[0.04, 0.36, 0.02]} /><meshStandardMaterial color="#1a2a48" /></mesh>)}
      {okf(it.o, lf ?? f) > 0.02 && <mesh position={[0, 0.5, 0]}><boxGeometry args={[0.3 * okf(it.o, lf ?? f), 0.012, 0.06]} /><meshBasicMaterial color="#0c0c10" /></mesh>}</group>}
    {/* 26 Dec 2026 (q98, Matthew 4:18-22): 'lake' = the Sea of Galilee: a calm lake surface that starts about 3 m in front of p (toward -z) and runs to the far hills, with a strip of wet shore;
        'boat' = a small wooden fishing boat, about 6 m, floating (r turns it; it bobs gently); 'net' = a round casting net spread on the water with cork floats (o 0..1 = how far it has sunk) */}
    {it.k === 'lake' && <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, -103]} receiveShadow><planeGeometry args={[420, 200]} /><meshStandardMaterial color="#4a86a0" roughness={0.18} metalness={0.15} emissive="#163e52" emissiveIntensity={0.3} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -2.4]} receiveShadow><planeGeometry args={[420, 1.4]} /><meshStandardMaterial color="#8a7458" roughness={0.6} /></mesh>
      {Array.from({length: 90}).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-70 + ((rnd(i) * 140 + f * 0.03) % 140), 0.035 + Math.sin(f / 20 + i) * 0.01, -4 - rnd(i * 3) * 60]}><planeGeometry args={[0.9 + rnd(i * 5) * 2.2, 0.05]} /><meshBasicMaterial color="#e4f2f8" transparent opacity={0.45} /></mesh>)}
      {Array.from({length: 40}).map((_, i) => <mesh key={'w' + i} rotation={[-Math.PI / 2, 0, 0]} position={[-40 + i * 2 + Math.sin(f / 25 + i) * 0.3, 0.03, -3.05 + Math.sin(f / 15 + i * 1.7) * 0.12]}><planeGeometry args={[1.6, 0.08]} /><meshBasicMaterial color="#f4fbff" transparent opacity={0.6} /></mesh>)}</group>}
    {it.k === 'boat' && <group position={[0, 0.05 + Math.sin(f / 22) * 0.04, 0]} rotation={[Math.sin(f / 31) * 0.02, 0, Math.sin(f / 26) * 0.025]}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow><boxGeometry args={[4.6, 0.16, 1.3]} />{pm('wood', '#6a4a2c', 151, [3, 1])}</mesh>
      {[-1, 1].map((sd) => <mesh key={sd} position={[0, 0.48, sd * 0.78]} rotation={[sd * 0.32, 0, 0]} castShadow receiveShadow><boxGeometry args={[4.8, 0.7, 0.08]} />{pm('wood', '#7e5832', 152 + sd, [3, 1])}</mesh>)}
      {[-1, 1].map((sd) => <group key={'e' + sd} position={[sd * 2.55, 0.5, 0]}><mesh rotation={[0, 0, -sd * 0.5]} castShadow><boxGeometry args={[0.6, 0.75, 1.5]} />{pm('wood', '#73502e', 155, [1, 1])}</mesh></group>)}
      {[-1, 1].map((sd) => <mesh key={'g' + sd} position={[0, 0.85, sd * 0.9]} castShadow><boxGeometry args={[5.0, 0.07, 0.1]} />{pm('wood', '#4e3420', 156)}</mesh>)}
      {[-1.2, 0.3, 1.5].map((x, j) => <mesh key={'b' + j} position={[x, 0.55, 0]} castShadow receiveShadow><boxGeometry args={[0.28, 0.06, 1.6]} />{pm('wood', '#8a6038', 157 + j)}</mesh>)}
      <mesh position={[0.9, 0.62, 0.3]} castShadow><sphereGeometry args={[0.32, 10, 8]} /><meshStandardMaterial color="#b8a27a" roughness={1} wireframe /></mesh>
      <mesh position={[0.9, 0.6, 0.3]} castShadow scale={[1.3, 0.45, 1]}><sphereGeometry args={[0.3, 10, 8]} /><meshStandardMaterial color="#9a8462" roughness={1} /></mesh></group>}
    {it.k === 'net' && <group position={[0, 0.045 - okf(it.o, lf ?? f) * 0.02, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.5, 24, 0, Math.PI * 2]} /><meshBasicMaterial color="#d8c8a0" wireframe transparent opacity={0.85 - okf(it.o, lf ?? f) * 0.4} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.2, 1.5, 24, 6]} /><meshBasicMaterial color="#c8b48a" wireframe transparent opacity={0.6} /></mesh>
      {Array.from({length: 16}).map((_, j) => { const a = j / 16 * Math.PI * 2; return <mesh key={j} position={[Math.cos(a) * 1.5, 0.02 + Math.sin(f / 9 + j) * 0.01, Math.sin(a) * 1.5]} castShadow><sphereGeometry args={[0.05, 8, 6]} /><meshStandardMaterial color="#c8a050" roughness={0.8} /></mesh>; })}</group>}
    {it.k === 'charger' && <group>
      <mesh position={[0, 0.022, 0]} castShadow><boxGeometry args={[0.05, 0.044, 0.05]} /><meshStandardMaterial color="#f2f2ee" roughness={0.4} /></mesh>
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.01, 0.022, -0.035]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.003, 0.003, 0.02, 5]} /><meshStandardMaterial color="#c8c8c8" metalness={0.8} /></mesh>)}
      <mesh position={[0.07, 0.006, 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.045, 0.004, 5, 24]} /><meshStandardMaterial color="#f2f2ee" roughness={0.4} /></mesh></group>}
    {it.k === 'donkey' && <group position={[(typeof it.o === 'number' && it.o > 0 ? (lf ?? f) * 0.03 * it.o : 0), 0, 0]}><Animal p={[0, 0, 0]} f={f} kind="donkey" rot={-Math.PI / 2} s={1} /></group>}
    {/* 21 Dec 2026 (Genesis 8:20, q87): 'altarfire' = fire and a column of smoke on top of the 'altar' (place it at the altar's position; only fire and smoke, never an animal) */}
    {it.k === 'altarfire' && <group position={[0, 0.66, 0]}>
      {Array.from({length: 12}).map((_, j) => { const a = j * 2.3, rr = 0.05 + (j % 4) * 0.05, fl = 1 + 0.25 * Math.sin(f / 2.7 + j * 1.7) + 0.12 * Math.sin(f / 1.3 + j); return <mesh key={'fl' + j} position={[Math.cos(a) * rr, 0.1 * fl + (j % 4 === 0 ? 0.06 : 0), Math.sin(a) * rr * 0.8]} rotation={[0, 0, Math.sin(f / 4 + j) * 0.12]} scale={[1, fl, 1]}><coneGeometry args={[0.07 - (j % 4) * 0.01, 0.34 - (j % 4) * 0.05, 7]} /><meshBasicMaterial color={['#ffd860', '#ff9a2a', '#ff6a1a', '#ffb84a'][j % 4]} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>; })}
      <mesh position={[0, 0.03, 0]} scale={[1, 0.25, 0.7]}><sphereGeometry args={[0.32, 12, 8]} /><meshBasicMaterial color="#ff8a30" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
      {Array.from({length: 40}).map((_, j) => { const a = ((f + j * 6) % 240) / 240; return <mesh key={'sm' + j} position={[Math.sin(a * 5 + j) * (0.05 + a * 0.35) + a * a * 1.2, 0.45 + a * 7, Math.cos(a * 4 + j) * (0.05 + a * 0.3)]}><sphereGeometry args={[0.1 + a * 0.5, 12, 10]} /><meshBasicMaterial color="#ece6de" transparent opacity={(1 - a) * 0.12 * Math.min(1, a * 10)} depthWrite={false} /></mesh>; })}
      <pointLight position={[0, 0.4, 0]} color="#ff9a40" intensity={4 + Math.sin(f / 2.3) * 0.8} distance={7} decay={1.6} />
    </group>}
    {it.k === 'warm' && <pointLight color="#ffb868" intensity={4.5} distance={9} decay={1.5} />}
    {/* 'cloth' (folded robe), 'washline' (a robe drying on a rope), 'coins' (spilled on the floor): 16 Dec 2026, lf03 */}
    {it.k === 'cloth' && [0, 1, 2].map((j) => <mesh key={j} position={[j * 0.012, 0.035 + j * 0.05, 0]} rotation={[0, j * 0.06, 0]} castShadow receiveShadow><boxGeometry args={[0.5 - j * 0.03, 0.05, 0.36 - j * 0.02]} />{pm('cloth', j % 2 ? '#e8dcc0' : '#f2e8d2', 95 + j)}</mesh>)}
    {it.k === 'washline' && <group>
      {[-1, 1].map((d) => <mesh key={d} position={[d * 1.15, 0.98, 0]} castShadow><cylinderGeometry args={[0.04, 0.05, 1.96, 8]} />{pm('wood', '#7a5430', 88)}</mesh>)}
      <mesh position={[0, 1.88, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 2.3, 6]} />{std('#c8b088')}</mesh>
      <group position={[0, 1.88, 0]} rotation={[Math.sin(f / 24) * 0.06, 0, 0]}>
        <mesh position={[0, -0.58, 0]} castShadow><boxGeometry args={[0.62, 1.16, 0.04]} />{pm('cloth', '#f2e8d2', 96)}</mesh>
        {[-1, 1].map((d) => <mesh key={d} position={[d * 0.45, -0.17, 0]} rotation={[0, 0, d * 0.12]} castShadow><boxGeometry args={[0.42, 0.3, 0.04]} />{pm('cloth', '#ece0c6', 97)}</mesh>)}
        <mesh position={[0, -0.62, 0.025]}><boxGeometry args={[0.64, 0.06, 0.01]} />{std('#4a6e8e')}</mesh>
      </group>
      {[0, 1, 2].map((j) => { const k = ((f + j * 17) % 50) / 50; return <mesh key={'dr' + j} position={[-0.2 + j * 0.2, 0.7 * (1 - k * k), 0]}><sphereGeometry args={[0.014, 6, 5]} /><meshBasicMaterial color="#bfe4f4" /></mesh>; })}
    </group>}
    {it.k === 'coins' && Array.from({length: 11}).map((_, j) => <mesh key={j} position={[Math.cos(j * 2.4) * (0.06 + j * 0.028), 0.012, Math.sin(j * 2.4) * (0.06 + j * 0.028)]} rotation={[rnd(j) * 0.2, 0, rnd(j * 3) * 0.2]} castShadow><cylinderGeometry args={[0.042, 0.042, 0.014, 14]} /><meshStandardMaterial color="#e0b040" metalness={0.75} roughness={0.3} emissive="#5a4000" /></mesh>)}
    {it.k === 'branch' && <mesh rotation={[0, 0, Math.PI / 2 - 0.12]} castShadow><cylinderGeometry args={[0.07, 0.11, 1.5, 8]} />{pm('wood', '#6a4a32', 77)}</mesh>}
    {/* 'manger' (feeding trough with straw), 'wheel' (potter's wheel, top at 0.47), 'flowers' (for a 'pot' of the same place and scale): 16 Dec 2026, lf02 */}
    {it.k === 'manger' && <group>
      {[-1, 1].map((d) => <mesh key={d} position={[0, 0.36, d * 0.2]} rotation={[d * 0.45, 0, 0]} castShadow receiveShadow><boxGeometry args={[1.0, 0.3, 0.04]} />{pm('wood', '#8a6038', 81 + d)}</mesh>)}
      {[-1, 1].map((d) => <mesh key={'e' + d} position={[d * 0.5, 0.34, 0]} castShadow><boxGeometry args={[0.04, 0.3, 0.46]} />{pm('wood', '#7a5430', 84)}</mesh>)}
      {[-1, 1].flatMap((d) => [-1, 1].map((e) => <mesh key={`l${d}${e}`} position={[d * 0.42, 0.14, e * 0.14]} rotation={[e * 0.35, 0, 0]} castShadow><boxGeometry args={[0.05, 0.34, 0.05]} />{pm('wood', '#6a4628', 85)}</mesh>))}
      <mesh position={[0, 0.42, 0]} scale={[1, 0.28, 0.5]}><sphereGeometry args={[0.46, 18, 10]} />{std('#e0bc58', {flatShading: true})}</mesh>
      {Array.from({length: 34}).map((_, j) => <mesh key={'s' + j} position={[(rnd(j) - 0.5) * 0.9, 0.5 + rnd(j * 3) * 0.05, (rnd(j * 5) - 0.5) * 0.44]} rotation={[rnd(j) * 0.8 - 0.4, rnd(j * 7) * 3, 1.3 + rnd(j * 2) * 0.5]}><cylinderGeometry args={[0.007, 0.007, 0.26, 4]} />{std(j % 2 ? '#f0d070' : '#cfa640')}</mesh>)}
    </group>}
    {it.k === 'wheel' && <group><mesh position={[0, 0.22, 0]} castShadow><cylinderGeometry args={[0.07, 0.12, 0.44, 12]} />{pm('wood', '#7a5430', 86)}</mesh><mesh position={[0, 0.45, 0]} castShadow receiveShadow><cylinderGeometry args={[0.26, 0.26, 0.045, 24]} />{std('#a08468')}</mesh></group>}
    {it.k === 'flowers' && Array.from({length: 11}).map((_, j) => { const a = j * 2.4, r = 0.03 + (j % 4) * 0.035, h = 0.62 + rnd(j * 3) * 0.14; return <group key={j}>
      <mesh position={[Math.cos(a) * r * 0.6, 0.5, Math.sin(a) * r * 0.6]} rotation={[Math.sin(a) * r, 0, -Math.cos(a) * r]}><cylinderGeometry args={[0.008, 0.008, 0.28, 4]} />{std('#4a8a30')}</mesh>
      <mesh position={[Math.cos(a) * r * 1.5, h, Math.sin(a) * r * 1.5]}><sphereGeometry args={[0.05, 10, 8]} />{std(['#f4f0f8', '#f2c840', '#e8708a', '#b088e0', '#f09040'][j % 5])}</mesh></group>; })}
    {/* 'pot' (15 Dec 2026, lf02): a hand-thrown clay pot with a neck and an open mouth (the potter's work) */}
    {it.k === 'pot' && <mesh castShadow receiveShadow><latheGeometry args={[POT, 24]} /><meshStandardMaterial color={['#b0623a', '#c88a5a', '#9a5230', '#d09a68'][i % 4]} roughness={0.85} side={THREE.DoubleSide} /></mesh>}
    {/* 'bundle' (15 Dec 2026, lf02): a newborn wrapped in a blanket, asleep (eyes closed) */}
    {it.k === 'bundle' && <group position={[0, 0.15, 0]}>
      <mesh castShadow scale={[1.9, 0.85, 1]}><sphereGeometry args={[0.16, 18, 12]} />{std('#e8dcc0')}</mesh>
      <mesh castShadow position={[0.24, 0.05, 0.02]} scale={[1, 0.95, 1.05]}><sphereGeometry args={[0.125, 18, 12]} />{std('#d8c49a')}</mesh>
      <mesh position={[0.25, 0.07, 0.07]}><sphereGeometry args={[0.1, 18, 14]} />{std('#c08a60')}</mesh>
      {[-1, 1].map((d) => <mesh key={d} position={[0.25 + d * 0.036, 0.085, 0.163]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.014, 0.0035, 5, 12, Math.PI]} /><meshBasicMaterial color="#2a1a12" /></mesh>)}
    </group>}
    {/* 'stone' (15 Dec 2026, John 11:38): the round stone of a rock tomb, placed at or beside the cave mouth of the wild set (x = 60) */}
    {it.k === 'stone' && <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow><cylinderGeometry args={[1.58, 1.66, 0.42, 18]} />{std('#b39f7c', {flatShading: true})}</mesh>}
    {it.k === 'note' && <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.16, 0.11]} />{std('#ece0c0', {side: THREE.DoubleSide})}</mesh>}
  </group>)}
</>;
