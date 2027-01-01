// RC sets and props for q108 "Clean Hands? Jesus Looks at the Heart." (Matthew 5:27-30, 1 Jan 2027). All behind new set names,
// with options on `shot.hrt`:
//   wash : a village washing courtyard in the morning: ochre plaster wall, stone basin on a drum, water jar, a drying line with
//          cloths, and a dark slate slab set in the wall, cut with exactly: ‘You shall not commit adultery.’ (pale letters in dark
//          stone; the carving is a fixed texture, it never fades or moves). `tick` 0..1 = a chalk tick drawn on the plaster BESIDE
//          the slab (never on it); `crumble` 0..1 = the chalk flakes off the wall; `bird` = a sparrow (position keys).
//   weed : OUR picture of verse 28. A tidy mud-brick house wall seen in section, the ground cut away: `leaf` 0..1 one small weed by
//          the wall, `grow` 0..1 its dark root already under the wall's footing, `pulled` 0..1 the weed comes out root and all and
//          lies beside the wall (the empty root channel stays in the soil).
//   lane : a village lane at dusk with one lit doorway at its end. The doorway is EMPTY: warm light only, never a figure, a
//          silhouette or a shadow. `cord` = a small knotted cord (position keys; an abstract "thing let go of").
// HrtProps (any set): `hands` = two big drawn hands on sleeves that reach from a card's shoulders (the card itself uses arms
// 'back'), positions relative to the card and the camera [screen-right, up, toward the camera]; `root` = a small dark root drawn
// over a card's heart; `glow` = a soft warm light in the air (light only, never a figure).
// Nothing modern. God the Father is never shown.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {IB, ICyl, T} from './World';

type V3 = [number, number, number];
type K<X> = X | [number, X][];
export type HrtHandsO = {at: K<V3>; l?: K<V3>; r?: K<V3>; /** l / r are world positions */ world?: boolean; rollL?: K<number>; rollR?: K<number>; palmL?: K<number>; palmR?: K<number>; open?: K<number>; drip?: K<number>; shine?: K<number>; s?: K<number>; splash?: number; chalk?: boolean; sh?: number};
export type HrtO = {hands?: HrtHandsO; root?: {at: K<V3>; k?: K<number>; pulse?: K<number>; s?: number; x?: number; y?: number};
  glow?: {p: V3; s?: number; k: K<number>; c?: string}; tick?: K<number>; crumble?: K<number>; bird?: K<V3>; grow?: K<number>; leaf?: K<number>; pulled?: K<number>; /** fix round: the pulled weed lands close to the wall, curled, and soil keeps trickling */ near?: boolean; cord?: K<V3>; door?: K<number>; wet?: boolean};
export const HRT_SETS = ['wash', 'weed', 'lane'];
export type HrtSet = 'wash' | 'weed' | 'lane';
export const HRT_ROBE = '#f0c02c', HRT_SKIN = '#e6b68a';

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ez = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const isK = (v: any) => Array.isArray(v) && v.length > 0 && Array.isArray(v[0]) && v[0].length === 2 && typeof v[0][0] === 'number';
function kv<X>(v: K<X> | undefined, f: number, d: X): X { if (v === undefined) return d; if (!isK(v)) return v as X; const ks = v as [number, X][];
  if (f <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (f <= ks[i][0]) { const [f0, a] = ks[i - 1], [f1, b] = ks[i]; if (typeof a === 'string') return a; const t = ez((f - f0) / (f1 - f0));
    return (typeof a === 'number' ? a + ((b as any) - a) * t : (a as any).map((x: number, j: number) => x + ((b as any)[j] - x) * t)) as X; } return ks[ks.length - 1][1]; }
const INK = new THREE.MeshBasicMaterial({color: '#160e08', side: THREE.BackSide});
const TC: Record<string, THREE.Texture> = {};
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  const k = key + rep.join('x'); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const soft = () => ctex('hsoft', 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.35, 'rgba(255,255,255,0.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
const earth = (rep: [number, number], base = '#c9ad80') => ctex('hearth' + base, 512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 150; i++) { const x = rnd(i) * w, y = rnd(i + 3) * h, r = 20 + rnd(i + 5) * 55; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); const c = ['226,200,150', '170,140,98', '206,182,130', '150,128,92'][i % 4]; q.addColorStop(0, `rgba(${c},0.45)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } }
  for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '96,72,44' : '240,220,176'},${0.14 + rnd(i + 9) * 0.2})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 4) * 4, 2); } }, rep);
const flags = (rep: [number, number]) => ctex('hflags', 512, 512, (g, w, h) => { g.fillStyle = '#9c8a6c'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = c * 128 + (r % 2) * 64, k = 0.9 + rnd(r * 5 + c * 11) * 0.22; g.fillStyle = `rgb(${Math.round(214 * k)},${Math.round(194 * k)},${Math.round(156 * k)})`;
    for (const ox of [0, -512]) { g.beginPath(); (g as any).roundRect(x + ox + 5, r * 128 + 5, 118, 118, 14); g.fill(); g.fillStyle = 'rgba(255,248,226,0.16)'; g.fillRect(x + ox + 12, r * 128 + 10, 100, 10); g.fillStyle = `rgb(${Math.round(214 * k)},${Math.round(194 * k)},${Math.round(156 * k)})`; } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,70,40,${0.05 + rnd(i) * 0.08})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); } }, rep);
const brick = (rep: [number, number], base = '#c9a06c') => ctex('hbrick' + base, 512, 512, (g, w, h) => { g.fillStyle = '#8a6a44'; g.fillRect(0, 0, w, h); const c0 = new THREE.Color(base);
  for (let r = 0; r < 8; r++) for (let c = -1; c < 4; c++) { const x = c * 128 + (r % 2) * 64, k = 0.9 + rnd(r * 7 + c * 13 + 40) * 0.2; g.fillStyle = `rgb(${Math.round(c0.r * 255 * k)},${Math.round(c0.g * 255 * k)},${Math.round(c0.b * 255 * k)})`; g.beginPath(); (g as any).roundRect(x + 3, r * 64 + 3, 122, 58, 8); g.fill();
    g.fillStyle = 'rgba(255,240,210,0.14)'; g.fillRect(x + 8, r * 64 + 6, 110, 7); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(80,56,30,${0.05 + rnd(i) * 0.08})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); } }, rep);
const Seg: React.FC<{a: V3; b: V3; r: number; r1?: number; c: string; basic?: boolean; ink?: number}> = ({a, b, r, r1, c, basic, ink = 0}) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), len = d.length() || 0.001;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), m = va.clone().add(vb).multiplyScalar(0.5);
  return <group position={[m.x, m.y, m.z]} quaternion={q}><mesh castShadow={!basic}><cylinderGeometry args={[r1 ?? r, r, len, 18]} />{basic ? <meshBasicMaterial color={c} toneMapped={false} /> : <meshStandardMaterial color={c} roughness={1} />}</mesh>
    {ink > 0 && <mesh material={INK}><cylinderGeometry args={[(r1 ?? r) + ink, r + ink, len + ink, 18]} /></mesh>}</group>; };
const Blob: React.FC<{p: V3; s: V3; c: string; ink?: number; e?: number}> = ({p, s, c, ink = 0.04, e = 0}) => <group position={p}>
  <mesh scale={s} castShadow receiveShadow><sphereGeometry args={[1, 12, 9]} /><meshStandardMaterial color={c} roughness={1} flatShading emissive={c} emissiveIntensity={e} /></mesh>
  {ink > 0 && <mesh material={INK} scale={[s[0] + ink, s[1] + ink, s[2] + ink]}><sphereGeometry args={[1, 12, 9]} /></mesh>}</group>;
const FarHill: React.FC<{p: V3; s: V3; c: string}> = ({p, s, c}) => <mesh position={p} scale={s}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color={c} roughness={1} /></mesh>;
const Palm: React.FC<{p: V3; s?: number; f: number; c?: string}> = ({p, s = 1, f, c = '#5f8f46'}) => <group position={p} scale={s}><ICyl p={[0, 2.2, 0]} r0={0.2} r1={0.13} h={4.4} c="#8a6a48" seg={7} />
  {Array.from({length: 9}).map((_, i) => <group key={i} position={[0, 4.4, 0]} rotation={[0, i * 0.7, 0.75 + (i % 3) * 0.18 + Math.sin(f * 0.04 + i) * 0.03]}><mesh position={[0, 0.95, 0]} scale={[0.32, 1, 0.05]} castShadow><coneGeometry args={[0.8, 2.0, 5]} /><meshStandardMaterial color={i % 2 ? c : '#4f7c3c'} roughness={1} flatShading /></mesh></group>)}</group>;
const Jar: React.FC<{p: V3; s?: number; c?: string}> = ({p, s = 1, c = '#b5703f'}) => <group position={p} scale={s}><ICyl p={[0, 0.16, 0]} r0={0.17} r1={0.33} h={0.32} c={c} seg={14} /><ICyl p={[0, 0.5, 0]} r0={0.33} r1={0.3} h={0.38} c={c} seg={14} /><ICyl p={[0, 0.8, 0]} r0={0.3} r1={0.13} h={0.24} c={c} seg={14} /><ICyl p={[0, 0.97, 0]} r0={0.13} r1={0.17} h={0.12} c="#a2623a" seg={14} /></group>;

// ---------- the washing courtyard ----------
export const WALLZ = -2.6; // the front face of the back wall
export const SLAB: V3 = [2.15, 2.02, WALLZ + 0.085], SLW = 1.2, SLH = 0.72; // the slate slab in the wall (centre, width, height)
export const TICK: V3 = [3.28, 1.98, WALLZ + 0.015]; // the chalk tick, on the plaster to the right of the slab
const slabTex = () => ctex('hslab', 1400, 830, (g, w, h) => { g.fillStyle = '#474a5c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const x = rnd(i) * w, y = rnd(i + 3) * h, r = 50 + rnd(i + 5) * 180, q = g.createRadialGradient(x, y, 0, x, y, r); const c = i % 2 ? '104,108,130' : '46,46,62'; q.addColorStop(0, `rgba(${c},0.32)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '30,30,44' : '150,154,176'},${0.1 + rnd(i + 9) * 0.16})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 3); }
  g.strokeStyle = '#1c1a26'; g.lineWidth = 22; g.strokeRect(11, 11, w - 22, h - 22); g.strokeStyle = 'rgba(176,180,204,0.5)'; g.lineWidth = 5; g.strokeRect(44, 44, w - 88, h - 88);
  const lines = ['‘You shall not', 'commit adultery.’']; let fs = 170; g.textAlign = 'center'; g.textBaseline = 'middle';
  do { fs -= 4; g.font = `700 ${fs}px Lora, Georgia, serif`; } while (Math.max(...lines.map((l) => g.measureText(l).width)) > w * 0.8 && fs > 60);
  lines.forEach((l, i) => { const y = h / 2 + (i - 0.5) * fs * 1.42; g.fillStyle = 'rgba(206,210,232,0.5)'; g.fillText(l, w / 2 + 3, y + 5); g.fillStyle = '#17151f'; g.fillText(l, w / 2 - 3, y - 4); g.fillStyle = '#f3ead2'; g.fillText(l, w / 2, y); }); });
const TKW = 0.62, TKH = 0.53, TA: [number, number] = [84, 168], TB: [number, number] = [168, 290], TCc: [number, number] = [356, 62];
const Tick: React.FC<{tick: number; crumble: number}> = ({tick, crumble}) => {
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = 430; c.height = 370; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, [cv]);
  const g = cv.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 430, 370); g.globalCompositeOperation = 'source-over';
  if (tick > 0.01 && crumble < 0.98) { const L1 = Math.hypot(TB[0] - TA[0], TB[1] - TA[1]), L2 = Math.hypot(TCc[0] - TB[0], TCc[1] - TB[1]), L = (L1 + L2) * cl(tick);
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (let pass = 0; pass < 3; pass++) { g.beginPath(); g.moveTo(TA[0] + pass * 2 - 2, TA[1]); g.lineTo(TB[0], TB[1] + pass * 2 - 2); g.lineTo(TCc[0] + pass * 2 - 2, TCc[1]); g.setLineDash([L, 9999]);
      g.lineWidth = [46, 38, 24][pass]; g.strokeStyle = ['#2a1c24', '#f6f1e4', '#ffffff'][pass]; g.stroke(); }
    g.setLineDash([]); g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(40 + rnd(i + 500) * 350, 30 + rnd(i + 600) * 300, 5 + rnd(i) * 9, 2 + rnd(i + 2) * 3); } // chalk grain
    const n = Math.round(cl(crumble) * 90); for (let i = 0; i < n; i++) { g.beginPath(); g.arc(40 + rnd(i + 700) * 350, 30 + rnd(i + 800) * 300, 16 + rnd(i + 900) * 30, 0, Math.PI * 2); g.fillStyle = '#000'; g.fill(); }
    g.globalCompositeOperation = 'source-over'; }
  tex.needsUpdate = true;
  const bits = crumble > 0.01 ? Array.from({length: 30}).map((_, i) => { const thr = rnd(i + 40) * 0.7, a = crumble - thr; if (a <= 0) return null; const t = a * 2.6, u = i % 3 === 0 ? rnd(i + 50) * 0.28 : 0.28 + rnd(i + 50) * 0.72;
    const px = u < 0.28 ? TA[0] + (TB[0] - TA[0]) * u / 0.28 : TB[0] + (TCc[0] - TB[0]) * (u - 0.28) / 0.72, py = u < 0.28 ? TA[1] + (TB[1] - TA[1]) * u / 0.28 : TB[1] + (TCc[1] - TB[1]) * (u - 0.28) / 0.72;
    const x = (px / 430 - 0.5) * TKW + (rnd(i + 60) - 0.5) * 0.25 * t, y = (0.5 - py / 370) * TKH - 2.6 * t * t - 0.05 * t; if (TICK[1] + y < 0.03) return <mesh key={i} position={[x, 0.03 - TICK[1], 0.05 + rnd(i + 70) * 0.25]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.02 + rnd(i) * 0.02, 6]} /><meshBasicMaterial color="#f4efe2" toneMapped={false} /></mesh>;
    return <mesh key={i} position={[x, y, 0.03 + t * 0.12]} rotation={[t * 5 + i, t * 3, i]}><boxGeometry args={[0.022 + rnd(i) * 0.03, 0.02 + rnd(i + 1) * 0.024, 0.012]} /><meshBasicMaterial color={i % 2 ? '#ffffff' : '#ece6d6'} toneMapped={false} /></mesh>; }) : null;
  return <group position={TICK}><mesh><planeGeometry args={[TKW, TKH]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} /></mesh>{bits}
    {crumble > 0.15 && crumble < 0.98 && <sprite position={[0.05, -0.15 - crumble * 0.5, 0.2]} scale={[0.9, 0.7 + crumble * 0.5, 1]}><spriteMaterial map={soft()} color="#f4eee0" transparent opacity={0.3 * Math.sin(Math.PI * cl((crumble - 0.15) / 0.83))} depthWrite={false} /></sprite>}</group>; };
const Sparrow: React.FC<{p: V3; f: number}> = ({p, f}) => { const hop = Math.abs(Math.sin(f * 0.21)) * 0.012, tw = Math.sin(f * 0.13) > 0.55 ? 0.7 : -0.25;
  return <group position={[p[0], p[1] + hop, p[2]]} rotation={[0, 0.5, 0]} scale={0.85}>
    <Blob p={[0, 0.07, 0]} s={[0.085, 0.065, 0.06]} c="#8a6a4a" ink={0.012} e={0.25} /><Blob p={[0.07, 0.125, 0]} s={[0.045, 0.043, 0.042]} c="#6e5238" ink={0.01} e={0.25} />
    <mesh position={[0.122, 0.12 + tw * 0.008, 0]} rotation={[0, 0, -Math.PI / 2 + tw * 0.2]}><coneGeometry args={[0.012, 0.04, 5]} /><meshBasicMaterial color="#e0a83a" /></mesh>
    <mesh position={[0.09, 0.135, 0.034]}><sphereGeometry args={[0.008, 6, 5]} /><meshBasicMaterial color="#160e08" /></mesh>
    <mesh position={[-0.11, 0.09 + Math.sin(f * 0.4) * 0.006, 0]} rotation={[0, 0, 0.5]} scale={[1, 0.3, 0.5]}><boxGeometry args={[0.1, 0.03, 0.05]} /><meshStandardMaterial color="#5a4230" /></mesh>
    {[-0.02, 0.02].map((z) => <mesh key={z} position={[0.01, 0.015, z]}><cylinderGeometry args={[0.004, 0.004, 0.035, 4]} /><meshBasicMaterial color="#3a2a1e" /></mesh>)}</group>; };
const Cloth: React.FC<{p: V3; w: number; h: number; c: string; f: number; i: number; stripe?: string}> = ({p, w, h, c, f, i, stripe}) => { const sw = Math.sin(f * 0.055 + i * 1.7) * 0.12 + Math.sin(f * 0.13 + i) * 0.04;
  return <group position={p} rotation={[sw, 0, Math.sin(f * 0.04 + i) * 0.015]}><mesh position={[0, -h / 2, 0]} castShadow><planeGeometry args={[w, h, 1, 1]} /><meshStandardMaterial color={c} roughness={1} side={THREE.DoubleSide} emissive={c} emissiveIntensity={0.22} /></mesh>
    <mesh position={[0, -h / 2, -0.012]} scale={[1 + 0.05 / w, 1 + 0.05 / h, 1]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#160e08" side={THREE.DoubleSide} /></mesh>
    {stripe && [0.25, 0.75].map((k) => <mesh key={k} position={[0, -h * k, 0.006]}><planeGeometry args={[w, h * 0.07]} /><meshBasicMaterial color={stripe} toneMapped={false} side={THREE.DoubleSide} /></mesh>)}</group>; };
const WashYard: React.FC<{f: number; lf: number; o: HrtO}> = ({f, lf, o}) => { const pl = T.plaster('#dfc08e', [5, 1.4]), pl2 = T.plaster('#d6b480', [3, 1.4]);
  const tick = kv(o.tick, lf, 0), crumble = kv(o.crumble, lf, 0), bird = o.bird ? kv(o.bird, lf, [0, 0, 0] as V3) : null;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[120, 120]} /><meshStandardMaterial map={flags([60, 60])} roughness={1} /></mesh>
    {/* the back wall with its coping; the slate slab in a stone frame; the chalk tick beside it */}
    <IB p={[0, 1.6, WALLZ - 0.3]} s={[15, 3.2, 0.6]} map={pl} c="#ffffff" ink={0} e="#6a5232" ei={0.25} /><IB p={[0, 3.28, WALLZ - 0.3]} s={[15.3, 0.2, 0.84]} c="#b98c58" ink={0.05} />
    <IB p={[0, 0.18, WALLZ + 0.03]} s={[15, 0.36, 0.1]} c="#b89468" ink={0.03} />
    <IB p={[SLAB[0], SLAB[1], WALLZ + 0.02]} s={[SLW + 0.16, SLH + 0.16, 0.1]} c="#a89676" ink={0.04} e="#5a4a34" ei={0.3} />
    <mesh position={SLAB}><planeGeometry args={[SLW, SLH]} /><meshBasicMaterial map={slabTex()} toneMapped={false} color="#f4f2f6" /></mesh>
    <IB p={[SLAB[0], SLAB[1] - SLH / 2 - 0.13, WALLZ + 0.1]} s={[SLW + 0.3, 0.09, 0.24]} c="#b8a280" ink={0.04} />
    <Tick tick={tick} crumble={crumble} />
    {bird && <Sparrow p={bird} f={f} />}
    {/* the stone basin on its drum, the water in it, a towel over the rim, the big water jar, a dipper */}
    <group position={[-1.5, 0, -1.55]}><ICyl p={[0, 0.3, 0]} r0={0.3} r1={0.24} h={0.6} c="#d8ccb0" seg={12} ink={0.04} /><ICyl p={[0, 0.74, 0]} r0={0.34} r1={0.56} h={0.3} c="#e4d9be" seg={18} ink={0.045} />
      <mesh position={[0, 0.885, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.5, 24]} /><meshBasicMaterial color="#58a8d4" toneMapped={false} /></mesh>
      {[0, 1, 2].map((i) => { const t = ((f * 0.02 + i / 3) % 1); return <mesh key={i} position={[0.05, 0.888, 0.04]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.06 + t * 0.38, 0.075 + t * 0.38, 28]} /><meshBasicMaterial color="#e8f6ff" transparent opacity={0.8 * (1 - t)} toneMapped={false} /></mesh>; })}
      <mesh position={[0.42, 0.72, 0.36]} rotation={[0.5, 0.86, 0]} castShadow><boxGeometry args={[0.34, 0.5, 0.03]} /><meshStandardMaterial color="#f4efe2" roughness={1} emissive="#f4efe2" emissiveIntensity={0.25} /></mesh>
      <mesh position={[0.42, 0.72, 0.36]} rotation={[0.5, 0.86, 0]} material={INK}><boxGeometry args={[0.37, 0.53, 0.05]} /></mesh></group>
    <Jar p={[-2.55, 0, -2.05]} s={1.15} /><Jar p={[-3.1, 0, -1.5]} s={0.8} c="#a8683a" />
    {o.wet !== false && [[-0.5, 0.25, 0.16], [-0.9, 0.05, 0.1], [-0.28, -0.1, 0.08], [-0.72, 0.45, 0.07], [-1.1, -0.9, 0.2], [-1.25, -0.5, 0.09]].map(([x, z, r], i) => <mesh key={'wet' + i} position={[x, 0.013, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.7, 1]}><circleGeometry args={[r, 14]} /><meshBasicMaterial color="#6a5a48" transparent opacity={0.4} depthWrite={false} /></mesh>)}
    {/* the drying line */}
    <ICyl p={[-3.3, 1.25, -1.1]} r0={0.05} h={2.5} c="#6a4a2e" seg={6} /><Seg a={[-3.3, 2.42, -1.1]} b={[0.9, 2.5, WALLZ]} r={0.012} c="#8a6a44" />
    <Cloth p={[-2.6, 2.43, -1.35]} w={0.8} h={1.0} c="#f6f1e2" f={f} i={1} /><Cloth p={[-1.6, 2.453, -1.71]} w={0.62} h={0.74} c="#6f9ec8" f={f} i={2} stripe="#f2ead6" /><Cloth p={[0.42, 2.49, -2.43]} w={0.6} h={0.8} c="#f3ecd8" f={f} i={3} stripe="#c2573a" />
    {/* side walls, a wooden door, a bench, herbs in a pot; roofs, a palm and hills beyond */}
    <IB p={[-5.2, 1.6, 1]} s={[0.6, 3.2, 8]} map={pl2} c="#ffffff" ink={0} e="#6a5232" ei={0.22} /><IB p={[6.2, 1.6, 1]} s={[0.6, 3.2, 8]} map={pl2} c="#ffffff" ink={0} e="#6a5232" ei={0.22} />
    <IB p={[-4.86, 1.05, 0.6]} s={[0.1, 2.1, 1.1]} c="#7a5232" map={T.wood('#7a5232')} ink={0.04} /><IB p={[5.3, 0.24, -2.05]} s={[1.0, 0.48, 0.55]} c="#c9b894" ink={0.05} />
    <group position={[5.45, 0.48, -2.05]}><ICyl p={[0, 0.14, 0]} r0={0.13} r1={0.18} h={0.28} c="#b5703f" seg={10} />{[0, 1, 2, 3, 4].map((i) => <Blob key={i} p={[Math.cos(i * 1.3) * 0.09, 0.36 + (i % 2) * 0.07, Math.sin(i * 1.3) * 0.09]} s={[0.09, 0.07, 0.08]} c={i % 2 ? '#5f8f46' : '#78a854'} ink={0.015} />)}</group>
    <IB p={[-3, 2.6, -8.5]} s={[6, 5.2, 5]} map={T.plaster('#e2cda4', [3, 2])} c="#f6efe0" ink={0.06} /><IB p={[-3, 5.3, -8.5]} s={[6.4, 0.3, 5.4]} c="#b98c58" ink={0.05} /><IB p={[-1.6, 3.6, -5.98]} s={[0.7, 0.9, 0.06]} c="#2a1c18" ink={0} />
    <IB p={[5.5, 2.2, -9.5]} s={[6.5, 4.4, 5]} map={T.plaster('#d9c49a', [3, 2])} c="#f2eadc" ink={0.06} /><IB p={[5.5, 4.5, -9.5]} s={[6.9, 0.3, 5.4]} c="#b98c58" ink={0.05} />
    <Palm p={[1.6, 0, -6.2]} s={1.25} f={f} /><Palm p={[-7.5, 0, -6.5]} s={1.05} f={f} c="#6a9a4c" />
    <FarHill p={[-30, -6, -70]} s={[60, 20, 40]} c="#9cc070" /><FarHill p={[40, -6, -80]} s={[70, 24, 40]} c="#8db45c" /><FarHill p={[0, -6, -120]} s={[120, 22, 40]} c="#a8c884" />
  </>; };

// ---------- the house wall and the weed (a cutaway of the ground) ----------
const soilTex = () => ctex('hsoil', 1024, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#7a5a3a'); q.addColorStop(0.06, '#a98058'); q.addColorStop(0.5, '#b08862'); q.addColorStop(1, '#8e6a4a'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) { const x = rnd(i) * w, y = rnd(i + 3) * h, r = 14 + rnd(i + 5) * 50, qq = g.createRadialGradient(x, y, 0, x, y, r); const c = i % 2 ? '196,160,116' : '128,94,62'; qq.addColorStop(0, `rgba(${c},0.35)`); qq.addColorStop(1, `rgba(${c},0)`); g.fillStyle = qq; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 70; i++) { const x = rnd(i + 30) * w, y = 30 + rnd(i + 31) * (h - 40), r = 5 + rnd(i + 32) * 13; g.beginPath(); g.ellipse(x, y, r * 1.3, r, rnd(i) * 3, 0, Math.PI * 2); g.fillStyle = ['#d6c8ae', '#b9a98e', '#c9b89a'][i % 3]; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(40,26,20,0.7)'; g.stroke(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '70,48,30' : '226,196,150'},${0.12 + rnd(i + 9) * 0.2})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3 + rnd(i + 4) * 4, 2); }
  g.fillStyle = '#241726'; g.fillRect(0, 0, w, 7); }, [3, 1]);
const hatchTex = () => ctex('hhatch', 128, 512, (g, w, h) => { g.fillStyle = '#d2a878'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,60,34,0.55)'; g.lineWidth = 5; for (let y = -w; y < h; y += 34) { g.beginPath(); g.moveTo(0, y + w); g.lineTo(w, y); g.stroke(); } g.strokeStyle = '#241726'; g.lineWidth = 12; g.strokeRect(0, 0, w, h); });
const ROOT_IN: [number, number][] = [[-0.62, 0.0], [-0.63, -0.16], [-0.6, -0.34], [-0.53, -0.52], [-0.4, -0.68], [-0.2, -0.78], [0.02, -0.82], [0.26, -0.79], [0.5, -0.74], [0.74, -0.78], [0.98, -0.86], [1.2, -0.84], [1.4, -0.9]];
const RLEN = (() => { const L = [0]; for (let i = 1; i < ROOT_IN.length; i++) L.push(L[i - 1] + Math.hypot(ROOT_IN[i][0] - ROOT_IN[i - 1][0], ROOT_IN[i][1] - ROOT_IN[i - 1][1])); return L; })();
const RC = '#2b1322';
const WeedWall: React.FC<{f: number; lf: number; o: HrtO}> = ({f, lf, o}) => { const grow = cl(kv(o.grow, lf, 1)), leaf = cl(kv(o.leaf, lf, 1)), pulled = cl(kv(o.pulled, lf, 0));
  const bk = brick([1, 5]), bk2 = brick([8, 4]), TL = RLEN[RLEN.length - 1], e = ez(pulled);
  // the root as points: in the soil (on the cut face), or on its way out and lying on the lane
  const N = ROOT_IN.length, pts: V3[] = ROOT_IN.map(([x, y], i) => { const fin: V3 = o.near ? [-1.55 + RLEN[i] * 0.42, 0.08 + 0.02 * Math.sin(i * 1.9), -0.28 - 0.4 * Math.sin(i / (ROOT_IN.length - 1) * Math.PI)] : [-2.55 + RLEN[i] * 0.93, 0.08 + 0.02 * Math.sin(i * 1.9), -0.75 + 0.12 * Math.sin(i * 1.1)], arc = Math.sin(Math.PI * e) * (0.95 - 0.5 * i / N);
    return [x + (fin[0] - x) * e, y + (fin[1] - y) * e + arc, 0.06 + (fin[2] - 0.06) * e] as V3; });
  const shown = pulled > 0 ? N - 1 : Math.max(0, grow * (N - 1));
  const rad = (i: number) => 0.08 - 0.052 * (i / (N - 1));
  const lets = [[2, -1, 0.2], [3, 1, 0.17], [4, -1, 0.24], [6, 1, 0.2], [7, -1, 0.18], [9, 1, 0.16], [10, -1, 0.14]];
  return <>
    {/* the lane outside (left), the swept floor inside (right), the wall between them, the roof */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-40.3, 0, -30]} receiveShadow><planeGeometry args={[80, 60]} /><meshStandardMaterial map={earth([40, 30])} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.1, 0.05, -3]} receiveShadow><planeGeometry args={[5.6, 6]} /><meshStandardMaterial map={T.plaster('#e2d0a8', [3, 3])} roughness={1} /></mesh>
    <IB p={[0, 1.5, -3]} s={[0.6, 3.0, 6]} map={bk2} c="#ffffff" ink={0.04} e="#5a4028" ei={0.22} /><mesh position={[0, 1.5, 0.002]}><planeGeometry args={[0.6, 3.0]} /><meshBasicMaterial map={hatchTex()} toneMapped={false} color="#e8e2d8" /></mesh>
    <IB p={[3.0, 3.12, -3]} s={[6.6, 0.24, 6.3]} c="#b98c58" ink={0.05} />{[-5.2, -3.8, -2.4, -1.0].map((z) => <mesh key={'bm' + z} position={[-0.42, 2.88, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.08, 0.08, 0.4, 6]} /><meshStandardMaterial color="#6a4628" /></mesh>)}
    <IB p={[3.1, 1.5, -6.1]} s={[6, 3.0, 0.4]} map={T.plaster('#e6d4ae', [3, 2])} c="#ffffff" ink={0} e="#5a4028" ei={0.25} /><IB p={[6.0, 1.5, -3]} s={[0.4, 3.0, 6]} map={T.plaster('#dcc8a0', [3, 2])} c="#ffffff" ink={0.04} e="#5a4028" ei={0.2} />
    {/* inside: a tidy room (mat, jars, a shelf with a lamp niche, a broom against the wall) */}
    <IB p={[2.6, 0.09, -2.2]} s={[2.0, 0.06, 1.1]} c="#c2573a" ink={0.03} /><IB p={[2.6, 0.125, -2.2]} s={[1.7, 0.02, 0.8]} c="#e8d8a8" ink={0} /><Jar p={[4.9, 0.05, -5.2]} s={1.0} /><Jar p={[4.1, 0.05, -5.4]} s={0.75} c="#a8683a" />
    <IB p={[2.4, 1.7, -5.86]} s={[1.5, 0.08, 0.3]} c="#7a5232" ink={0.03} /><ICyl p={[2.1, 1.82, -5.86]} r0={0.07} r1={0.09} h={0.16} c="#b5703f" seg={10} /><ICyl p={[2.7, 1.8, -5.86]} r0={0.09} r1={0.06} h={0.12} c="#d8ccb0" seg={10} />
    <Seg a={[0.55, 0.05, -1.3]} b={[0.42, 1.55, -1.5]} r={0.022} c="#7a5232" />{[-1, 0, 1].map((k) => <Seg key={k} a={[0.55, 0.3, -1.3]} b={[0.62 + k * 0.1, 0.06, -1.24 + k * 0.03]} r={0.03} r1={0.012} c="#c9a95c" />)}
    {/* outside: the lane, a neighbour's wall, an olive, hills */}
    <IB p={[-7.5, 1.4, -5]} s={[0.6, 2.8, 9]} map={brick([8, 4], '#c2a274')} c="#ffffff" ink={0.04} e="#5a4028" ei={0.2} /><Palm p={[-4.6, 0, -9]} s={1.2} f={f} />
    {[[-2.2, -2.5, 0.16], [-3.6, -1.2, 0.1], [-1.5, -4.2, 0.12], [-5.2, -3.4, 0.2]].map(([x, z, k], i) => <Blob key={'st' + i} p={[x, k * 0.5, z]} s={[k * 1.4, k, k]} c="#bfae90" ink={0.02} />)}
    <FarHill p={[-40, -6, -70]} s={[60, 20, 40]} c="#9cc070" /><FarHill p={[30, -6, -90]} s={[80, 24, 40]} c="#8db45c" />
    {/* the cut: soil in section, the wall's footing stones, the edge of the ground */}
    <mesh position={[0, -3, 0]}><planeGeometry args={[30, 6]} /><meshBasicMaterial map={soilTex()} toneMapped={false} color="#efe9e0" /></mesh>
    {[[-0.24, -0.16, 0.5, 0.3], [0.26, -0.15, 0.46, 0.28], [0.0, -0.44, 0.62, 0.26], [-0.4, -0.42, 0.22, 0.22], [0.42, -0.43, 0.2, 0.22]].map(([x, y, w, h], i) => <IB key={'ft' + i} p={[x, y, -0.06]} s={[w, h, 0.3]} c={['#d6c8ae', '#c9b89a', '#d0c0a2'][i % 3]} ink={0.035} e="#6a5a40" ei={0.3} />)}
    {/* the channel the root leaves behind */}
    {pulled > 0.12 && ROOT_IN.slice(1).map((q, i) => <Seg key={'ch' + i} a={[ROOT_IN[i][0], ROOT_IN[i][1], 0.02]} b={[q[0], q[1], 0.02]} r={rad(i) * 0.9} r1={rad(i + 1) * 0.9} c="#4a3322" basic />)}
    {/* the weed: stem and leaves above the ground, the dark root below */}
    {pts.slice(1).map((q, i) => { if (i >= shown) return null; const k = cl(shown - i), a = pts[i], b: V3 = [a[0] + (q[0] - a[0]) * k, a[1] + (q[1] - a[1]) * k, a[2] + (q[2] - a[2]) * k];
      return <React.Fragment key={'rt' + i}><Seg a={a} b={b} r={rad(i)} r1={rad(i + k)} c={RC} basic /><mesh position={b}><sphereGeometry args={[rad(i + k), 8, 6]} /><meshBasicMaterial color={RC} toneMapped={false} /></mesh></React.Fragment>; })}
    {lets.map(([i, sd, len], j) => { if (i >= shown) return null; const a = pts[i], nx = pts[i + 1][0] - a[0], ny = pts[i + 1][1] - a[1], nl = Math.hypot(nx, ny) || 1, k = cl(shown - i) * (1 - e * 0.3);
      const b: V3 = [a[0] + (-ny / nl * sd * 0.8 + nx / nl * 0.6) * len * k, a[1] + (nx / nl * sd * 0.8 + ny / nl * 0.6) * len * k - 0.05 * k * (1 - e), a[2]];
      return <Seg key={'rl' + j} a={a} b={b} r={0.026} r1={0.008} c={RC} basic />; })}
    {(() => { const c = pts[0], up: V3 = pulled > 0 ? [c[0] - 0.22 * e, c[1] + 0.26 * (1 - e * 0.75), c[2] - 0.05 * e] : [c[0] + 0.02, c[1] + 0.26 * leaf, c[2]];
      return <><Seg a={c} b={up} r={0.022} r1={0.014} c="#4f7c3c" basic />
        {[[-1, 0.55, 0.15], [1, 0.8, 0.17], [-1, 1.0, 0.13], [1, 1.05, 0.1]].map(([sd, t, s], i) => { const x = c[0] + (up[0] - c[0]) * t, y = c[1] + (up[1] - c[1]) * t, wob = Math.sin(f * 0.09 + i) * 0.1;
          return <group key={'lf' + i} position={[x, y, up[2]]} rotation={[0, 0, sd * (-0.9 + wob) + (pulled > 0 ? e * 1.2 : 0)]} scale={leaf * (1 + 0.5 * e)}><mesh position={[0, s * 0.55, 0]} scale={[s * 0.36, s * 0.62, 0.02]}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color={i % 2 ? '#78b04a' : '#5f9a3e'} toneMapped={false} /></mesh>
            <mesh position={[0, s * 0.55, -0.01]} scale={[s * 0.36 + 0.014, s * 0.62 + 0.014, 0.015]} material={INK}><sphereGeometry args={[1, 10, 8]} /></mesh></group>; })}</>; })()}
    {o.near && pulled > 0.5 && Array.from({length: 9}).map((_, i) => { const t = ((f * 0.045 + i / 9) % 1); return <mesh key={'tr' + i} position={[-0.66 + (rnd(i + 11) - 0.5) * 0.16 + t * 0.03, -0.02 - t * t * 0.78, 0.07 + rnd(i + 12) * 0.05]}><dodecahedronGeometry args={[0.014 + rnd(i + 13) * 0.016, 0]} /><meshBasicMaterial color={i % 2 ? '#6a4c30' : '#a98058'} toneMapped={false} /></mesh>; })}
    {/* soil thrown up as it comes out */}
    {pulled > 0.03 && pulled < 0.95 && Array.from({length: 14}).map((_, i) => { const t = cl((pulled - 0.03 - rnd(i + 5) * 0.2) * 2.2); if (t <= 0 || t >= 1) return null;
      return <mesh key={'cr' + i} position={[-0.62 + (rnd(i) - 0.5) * 1.2 * t, 0.04 + Math.sin(Math.PI * t) * (0.25 + rnd(i + 2) * 0.4), 0.08 + rnd(i + 3) * 0.2]}><dodecahedronGeometry args={[0.02 + rnd(i + 1) * 0.03, 0]} /><meshBasicMaterial color={i % 2 ? '#7a5a3a' : '#a98058'} toneMapped={false} /></mesh>; })}
  </>; };

// ---------- the lane at dusk, one lit doorway (always empty) ----------
const doorTex = () => ctex('hdoor', 128, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#ffb85c'); q.addColorStop(0.55, '#ffd890'); q.addColorStop(1, '#ffc470'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  const r = g.createRadialGradient(w / 2, h * 0.5, 0, w / 2, h * 0.5, h * 0.55); r.addColorStop(0, 'rgba(255,236,186,0.35)'); r.addColorStop(1, 'rgba(255,240,196,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
const spillTex = () => ctex('hspill', 128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,200,120,0.95)'); q.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = q;
  g.beginPath(); g.moveTo(w * 0.34, 0); g.lineTo(w * 0.66, 0); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill(); });
export const DOORZ = -8;
const DuskLane: React.FC<{f: number; lf: number; o: HrtO}> = ({f, lf, o}) => { const wl = T.plaster('#b9a08a', [2, 1.4]), wl2 = T.plaster('#a8907c', [2, 1.4]);
  const dk = kv(o.door, lf, 1) * (0.94 + 0.04 * Math.sin(f * 0.23) + 0.02 * Math.sin(f * 0.61)), cord = o.cord ? kv(o.cord, lf, [0, 0, 0] as V3) : null;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[160, 160]} /><meshStandardMaterial map={earth([50, 50], '#b89a78')} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}><planeGeometry args={[2.6, 40]} /><meshBasicMaterial color="#c8a888" transparent opacity={0.35} depthWrite={false} /></mesh>
    {/* the house across the end of the lane: its doorway is open and lit, and nobody is in it */}
    <IB p={[-3.55, 1.9, DOORZ - 0.4]} s={[6.0, 3.8, 0.8]} map={wl} c="#ffffff" ink={0.05} e="#4a3a44" ei={0.3} /><IB p={[3.55, 1.9, DOORZ - 0.4]} s={[6.0, 3.8, 0.8]} map={wl} c="#ffffff" ink={0.05} e="#4a3a44" ei={0.3} /><IB p={[0, 3.0, DOORZ - 0.4]} s={[1.1, 1.6, 0.8]} map={wl} c="#ffffff" ink={0} e="#4a3a44" ei={0.3} />
    <IB p={[0, 3.95, DOORZ - 0.4]} s={[13.4, 0.3, 1.1]} c="#8a6a58" ink={0.05} />
    <mesh position={[0, 1.1, DOORZ - 0.3]}><planeGeometry args={[1.1, 2.2]} /><meshBasicMaterial map={doorTex()} toneMapped={false} color={new THREE.Color('#ffffff').multiplyScalar(0.62 * dk)} /></mesh>
    {[-0.62, 0.62].map((x) => <IB key={x} p={[x, 1.12, DOORZ + 0.04]} s={[0.16, 2.24, 0.16]} c="#6a4628" ink={0.04} e="#ff9a50" ei={0.25 * dk} />)}<IB p={[0, 2.3, DOORZ + 0.04]} s={[1.5, 0.18, 0.18]} c="#7a5232" ink={0.04} e="#ff9a50" ei={0.25 * dk} /><IB p={[0, 0.05, DOORZ + 0.2]} s={[1.5, 0.1, 0.5]} c="#a89684" ink={0.04} e="#ff9a50" ei={0.3 * dk} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, DOORZ + 2.9]}><planeGeometry args={[3.6, 5.4]} /><meshBasicMaterial map={spillTex()} transparent opacity={0.36 * dk} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>
    <sprite position={[0, 1.3, DOORZ + 0.3]} scale={[4.6, 4.8, 1]}><spriteMaterial map={soft()} color="#ffa850" transparent opacity={0.2 * dk} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
    <pointLight position={[0, 1.4, DOORZ + 1.2]} color="#ffb060" intensity={8 * dk} distance={11} decay={1.5} />
    <IB p={[-3.2, 2.7, DOORZ + 0.02]} s={[0.55, 0.6, 0.06]} c="#2a2030" ink={0} /><IB p={[3.4, 2.6, DOORZ + 0.02]} s={[0.55, 0.6, 0.06]} c="#2a2030" ink={0} />
    {/* the lane's own walls, jars, a bench, a cart wheel; dusk hills and cypresses */}
    {[[-2.8, -3.8, 4.2, 3.3], [-2.8, 2.2, 5.4, 2.9], [2.8, -4.6, 3.2, 3.0], [2.8, 0.9, 6.0, 3.5], [-2.8, 8.5, 5, 3.2], [2.8, 8, 5, 3.0]].map(([x, z, d, h], i) => <group key={'lw' + i}><IB p={[x, h / 2, z]} s={[3.0, h, d]} map={i % 2 ? wl2 : wl} c="#ffffff" ink={0.05} e="#4a3a4a" ei={0.32} /><IB p={[x, h + 0.12, z]} s={[3.3, 0.24, d + 0.3]} c="#8a6a58" ink={0.05} /></group>)}
    <IB p={[-1.28, 1.0, 1.6]} s={[0.08, 1.9, 0.95]} c="#5a3c28" map={T.wood('#5a3c28')} ink={0.03} /><IB p={[1.27, 1.9, -4.0]} s={[0.06, 0.55, 0.6]} c="#2a2030" ink={0} /><IB p={[1.27, 2.1, 1.2]} s={[0.06, 0.55, 0.6]} c="#2a2030" ink={0} />
    <Jar p={[-1.0, 0, 3.6]} s={0.85} c="#9a6044" /><IB p={[1.0, 0.22, -1.6]} s={[0.4, 0.44, 1.3]} c="#9c8878" ink={0.04} />
    <Palm p={[-6.5, 0, -12]} s={1.5} f={f} c="#4a6a4a" /><Palm p={[7.5, 0, -14]} s={1.3} f={f} c="#446448" />
    <FarHill p={[-30, -6, -70]} s={[60, 22, 40]} c="#6a5a86" /><FarHill p={[40, -6, -80]} s={[70, 26, 40]} c="#62527e" /><FarHill p={[0, -6, -120]} s={[120, 24, 40]} c="#7a6890" />
    <hemisphereLight args={['#b8a8e8', '#5a4a58', 0.55]} />
    {/* the knotted cord */}
    {cord && <group position={cord} rotation={[0, 0.6, cord[1] > 0.06 ? Math.sin(lf * 0.5) * 0.5 : 0]}>{[[-0.11, 0.0], [-0.06, 0.018], [0, 0.0], [0.06, 0.02], [0.12, 0.0]].map(([x, y], i, a) => i ? <Seg key={i} a={[a[i - 1][0], a[i - 1][1], 0]} b={[x, y, 0]} r={0.012} c="#7a4a32" basic /> : null)}
      <mesh position={[0, 0.006, 0]}><sphereGeometry args={[0.026, 8, 6]} /><meshBasicMaterial color="#8a5638" toneMapped={false} /></mesh><mesh position={[0, 0.006, 0]} material={INK}><sphereGeometry args={[0.034, 8, 6]} /></mesh></group>}
  </>; };

export const HeartSets: React.FC<{set: string; f: number; lf: number; o?: HrtO}> = ({set, f, lf, o = {}}) =>
  set === 'wash' ? <WashYard f={f} lf={lf} o={o} /> : set === 'weed' ? <WeedWall f={f} lf={lf} o={o} /> : <DuskLane f={f} lf={lf} o={o} />;

// ---------- the two hands, the root over the heart, the light ----------
const HINK = '#241726';
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); (g as any).roundRect(x, y, w, h, r); };
const drawHand = (g: CanvasRenderingContext2D, open: number, back: boolean, chalk: boolean) => { const W = 256, H = 320; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const px = 124, py = 205, pw = 56, ph = 58, k = 0.5 + 0.5 * open;
  const fing: [number, number, number][] = [[-41, 84, -17], [-14, 104, -6], [14, 98, 5], [40, 76, 17]];
  const shapes = (fill: boolean) => { g.fillStyle = fill ? HRT_SKIN : HINK; g.strokeStyle = HINK; g.lineWidth = 15; g.lineJoin = 'round';
    const put = () => { if (fill) g.fill(); else g.stroke(); };
    rr(g, px - 31, py + ph - 14, 62, 70, 14); put(); // wrist
    for (const [fx, len, ang] of fing) { g.save(); g.translate(px + fx, py - ph + 16); g.rotate(ang * open * Math.PI / 180); rr(g, -14.5, -len * k, 29, len * k + 22, 14.5); put(); g.restore(); }
    g.save(); g.translate(px + pw - 8, py + 10); g.rotate((30 + 34 * open) * Math.PI / 180); rr(g, -16, -74 * (0.75 + 0.25 * open), 32, 90, 16); put(); g.restore(); // thumb
    rr(g, px - pw, py - ph, 2 * pw, 2 * ph + 8, 30); put(); };
  shapes(false); shapes(true);
  // cuff of the sleeve
  rr(g, px - 50, H - 62, 100, 70, 16); g.lineWidth = 15; g.strokeStyle = HINK; g.stroke(); g.fillStyle = HRT_ROBE; g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(px - 44, H - 56, 88, 9);
  g.save(); g.globalCompositeOperation = 'source-atop'; const q = g.createLinearGradient(40, 40, 220, 300); q.addColorStop(0.45, 'rgba(140,60,70,0)'); q.addColorStop(1, 'rgba(140,60,70,0.28)'); g.fillStyle = q; g.fillRect(0, 0, W, H - 64); g.restore();
  g.lineCap = 'round'; g.strokeStyle = 'rgba(150,84,70,0.7)'; g.lineWidth = 4.5;
  if (!back) { g.beginPath(); g.moveTo(px - 38, py - 14); g.quadraticCurveTo(px - 4, py - 34, px + 34, py - 24); g.stroke(); g.beginPath(); g.moveTo(px - 34, py + 12); g.quadraticCurveTo(px, py + 2, px + 24, py + 30); g.stroke();
    g.beginPath(); g.moveTo(px + 20, py - 6); g.quadraticCurveTo(px + 4, py + 26, px + 16, py + 52); g.stroke(); }
  else { for (const [fx, len, ang] of fing) { g.save(); g.translate(px + fx, py - ph + 16); g.rotate(ang * open * Math.PI / 180); g.beginPath(); g.arc(0, 4, 9, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); rr(g, -8, -len * k + 5, 16, 15, 6); g.fillStyle = 'rgba(255,244,232,0.85)'; g.fill(); g.restore(); } }
  if (chalk) { g.save(); g.translate(px - 4, py - ph - 40); g.rotate(-0.3); rr(g, -12, -34, 24, 62, 6); g.lineWidth = 9; g.strokeStyle = HINK; g.stroke(); g.fillStyle = '#fbf8f0'; g.fill(); g.restore(); }
};
const starTex = () => ctex('hstar', 96, 96, (g) => { g.clearRect(0, 0, 96, 96); g.fillStyle = '#ffffff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 7 : 46; g.lineTo(48 + Math.cos(a) * r, 48 + Math.sin(a) * r); } g.closePath(); g.fill();
  const q = g.createRadialGradient(48, 48, 0, 48, 48, 30); q.addColorStop(0, 'rgba(255,255,255,0.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 96, 96); });
const dropTex = () => ctex('hdrop', 64, 96, (g) => { g.clearRect(0, 0, 64, 96); g.beginPath(); g.moveTo(32, 4); g.quadraticCurveTo(58, 56, 50, 72); g.arc(32, 70, 19, 0.1, Math.PI - 0.1); g.quadraticCurveTo(6, 56, 32, 4); g.closePath(); g.fillStyle = '#8fd0f4'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#1e3a5a'; g.stroke();
  g.beginPath(); g.ellipse(25, 62, 5, 9, 0.4, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fill(); });
const Hand: React.FC<{p: THREE.Vector3; sh: THREE.Vector3; q: THREE.Quaternion; roll: number; palm: number; open: number; mirror: number; s: number; chalk?: boolean; cr: THREE.Vector3; cu: THREE.Vector3}> = ({p, sh, q, roll, palm, open, mirror, s, chalk, cr, cu}) => {
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = 256; c.height = 320; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, [cv]);
  drawHand(cv.getContext('2d')!, open, palm < 0, !!chalk); tex.needsUpdate = true;
  const Hh = 0.34 * s, Wh = Hh * 0.8, sx = Math.max(0.14, Math.abs(palm)) * mirror * (palm < 0 ? -1 : 1);
  const wr = p.clone().addScaledVector(cr, Math.sin(roll) * 0.3 * Hh).addScaledVector(cu, -Math.cos(roll) * 0.3 * Hh); // the wrist (where the sleeve ends)
  const shd = new THREE.Color(HRT_ROBE).multiplyScalar(0.86);
  return <>
    <Seg a={[sh.x, sh.y, sh.z]} b={[wr.x, wr.y, wr.z]} r={0.062 * Math.min(1.25, s)} r1={0.05 * Math.min(1.25, s)} c={'#' + shd.getHexString()} basic ink={0.012} />
    <group position={p} quaternion={q}><group rotation={[0, 0, roll]}><mesh position={[(128 - 124) / 256 * Wh * (sx < 0 ? -1 : 1), (205 - 160) / 320 * Hh, 0]} scale={[sx, 1, 1]}><planeGeometry args={[Wh, Hh]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} toneMapped={false} side={THREE.DoubleSide} /></mesh></group></group>
  </>; };
const Root: React.FC<{p: THREE.Vector3; yaw: number; k: number; pulse: number; s: number; f: number}> = ({p, yaw, k, pulse, s, f}) => {
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = 256; c.height = 320; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, [cv]);
  const g = cv.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 256, 320);
  if (pulse > 0.01) { const q = g.createRadialGradient(128, 130, 0, 128, 130, 125); q.addColorStop(0, `rgba(60,10,60,${0.5 * pulse})`); q.addColorStop(1, 'rgba(60,10,60,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 320); }
  const wig = (x0: number, y0: number, ang: number, len: number, w0: number, seed: number): [number, number, number][] => { const n = 9, P: [number, number, number][] = [[x0, y0, w0 + 3]]; let x = x0, y = y0, a = ang; for (let i = 0; i < n; i++) { const a2 = a + Math.sin(seed + i * 1.7) * 0.42 + Math.sin(f * 0.07 + seed + i) * 0.03; x += Math.cos(a2) * len / n; y += Math.sin(a2) * len / n; P.push([x, y, w0 * (1 - (i + 1) / n) + 3]); a = a2 * 0.55 + ang * 0.45; } return P; };
  g.lineCap = 'round'; g.lineJoin = 'round'; const kk = cl(k, 0, 1.4), all: [number, number, number][][] = [wig(128, 62, Math.PI / 2, 215 * cl(kk, 0, 1.15), 24, 1)];
  ([[96, 2.5, 84, 13, 2], [120, 0.55, 90, 13, 3], [152, 2.15, 68, 10, 4], [178, 0.85, 62, 10, 5], [214, 2.4, 42, 7, 6], [134, 2.9, 40, 5, 7], [166, 0.2, 38, 5, 8]] as number[][]).forEach(([y, a, len, w, sd]) => { const kq = cl(kk * 1.5 - (y - 62) / 215); if (kq > 0.02) all.push(wig(128 + Math.sin(sd) * 5, y, a, len * kq * (0.8 + 0.25 * kk), w, sd)); });
  for (const pass of [0, 1]) for (const P of all) for (let i = 1; i < P.length; i++) { g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i][0], P[i][1]); g.lineWidth = P[i - 1][2] + (pass ? 0 : 7); g.strokeStyle = pass ? RC : 'rgba(255,240,206,0.62)'; g.stroke(); }
  g.beginPath(); g.ellipse(128, 58, 23, 18, 0, 0, Math.PI * 2); g.fillStyle = RC; g.fill(); g.beginPath(); g.moveTo(124, 48); g.lineTo(122, 24); g.lineTo(134, 26); g.lineTo(133, 48); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(121, 54, 5, 3, -0.5, 0, Math.PI * 2); g.fillStyle = 'rgba(150,90,130,0.8)'; g.fill();
  tex.needsUpdate = true; const sc = s * (1 + 0.06 * pulse * Math.sin(f * 0.5));
  return <mesh position={p} rotation={[0, yaw, 0]} scale={sc} renderOrder={5}><planeGeometry args={[0.26, 0.325]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} /></mesh>; };

export const HrtProps: React.FC<{o: HrtO; f: number; lf: number}> = ({o, f, lf}) => { const {camera} = useThree(); const q = camera.quaternion;
  const cr = new THREE.Vector3(1, 0, 0).applyQuaternion(q), cu = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
  const frame = (at: V3) => { const tc = new THREE.Vector3(camera.position.x - at[0], 0, camera.position.z - at[2]).normalize(), rt = new THREE.Vector3(tc.z, 0, -tc.x); return {tc, rt, yaw: Math.atan2(tc.x, tc.z), P: (v: V3) => new THREE.Vector3(at[0], at[1], at[2]).addScaledVector(rt, v[0]).add(new THREE.Vector3(0, v[1], 0)).addScaledVector(tc, v[2])}; };
  const H = o.hands, R = o.root, G = o.glow;
  return <>
    {H && (() => { const at = kv(H.at, lf, [0, 0, 0] as V3), F = frame(at), s = kv(H.s, lf, 1), open = kv(H.open, lf, 1), drip = kv(H.drip, lf, 0), shine = kv(H.shine, lf, 0), shw = H.sh ?? 0.178;
      const l = kv(H.l, lf, [-0.3, 0.72, 0.03] as V3), r = kv(H.r, lf, [0.3, 0.72, 0.03] as V3), pl = H.world ? new THREE.Vector3(...l) : F.P(l), pr = H.world ? new THREE.Vector3(...r) : F.P(r);
      const hands: [THREE.Vector3, THREE.Vector3, number, number, number][] = [[pl, F.P([-shw, 1.13, 0.015]), kv(H.rollL, lf, 0), kv(H.palmL, lf, 1), 1], [pr, F.P([shw, 1.13, 0.015]), kv(H.rollR, lf, 0), kv(H.palmR, lf, 1), -1]];
      return <>{hands.map(([p, sh, roll, palm, mir], i) => <React.Fragment key={'hd' + i}>
        <Hand p={p} sh={sh} q={q} roll={roll} palm={palm} open={open} mirror={mir} s={s} chalk={H.chalk && i === 0} cr={cr} cu={cu} />
        {drip > 0.02 && [0, 1, 2, 3].map((j) => { const T0 = 24 + j * 3, t = ((f + j * 7 + i * 11) % T0) / T0, dx = (rnd(i * 9 + j) - 0.5) * 0.16 * s, d = p.clone().addScaledVector(cr, dx).addScaledVector(cu, -0.1 * s - t * t * 0.75);
          return <mesh key={'dr' + j} position={d} quaternion={q} scale={(0.75 + 0.5 * rnd(j + i)) * s * (1 - t * 0.3)}><planeGeometry args={[0.04, 0.06]} /><meshBasicMaterial map={dropTex()} transparent opacity={drip * (1 - t * t)} toneMapped={false} depthWrite={false} /></mesh>; })}
        {H.splash != null && lf >= H.splash && lf < H.splash + 26 && [0, 1, 2, 3, 4, 5].map((j) => { const t = (lf - H.splash!) / 26, a = (j / 6) * Math.PI - 0.1 + i, v = 0.5 + rnd(j + i * 7) * 0.5, d = p.clone().addScaledVector(cr, Math.cos(a) * v * t * 0.55 * s).addScaledVector(cu, (Math.sin(a) * v * t * 0.8 - 1.5 * t * t + 0.12) * s);
          return <mesh key={'sp' + j} position={d} quaternion={q} scale={s * (1.1 - t * 0.5)}><planeGeometry args={[0.04, 0.06]} /><meshBasicMaterial map={dropTex()} transparent opacity={1 - t * t} toneMapped={false} depthWrite={false} /></mesh>; })}
        {shine > 0.02 && [0, 1].map((j) => { const tw = Math.max(0, Math.sin(f * 0.3 + j * 2.4 + i * 1.3)), d = p.clone().addScaledVector(cr, (j ? 0.1 : -0.09) * s * (i ? -1 : 1)).addScaledVector(cu, (j ? 0.19 : 0.02) * s).addScaledVector(F.tc, 0.02);
          return <mesh key={'st' + j} position={d} quaternion={q} scale={shine * s * (0.35 + 0.75 * tw)} rotation={[0, 0, 0]}><planeGeometry args={[0.13, 0.13]} /><meshBasicMaterial map={starTex()} transparent opacity={0.95} toneMapped={false} depthWrite={false} /></mesh>; })}
      </React.Fragment>)}</>; })()}
    {R && (() => { const at = kv(R.at, lf, [0, 0, 0] as V3), F = frame(at); return <Root p={F.P([R.x ?? 0.045, R.y ?? 1.03, 0.02])} yaw={F.yaw} k={kv(R.k, lf, 1)} pulse={kv(R.pulse, lf, 0)} s={R.s ?? 1} f={f} />; })()}
    {G && (() => { const k = kv(G.k, lf, 0), s = G.s ?? 6; if (k < 0.01) return null; const c = G.c ?? '#ffe2a8';
      return <group position={G.p}><sprite scale={[s * 2.6, s * 2.6, 1]}><spriteMaterial map={soft()} color={c} transparent opacity={0.2 * k} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
        <sprite scale={[s * (0.9 + 0.05 * Math.sin(f * 0.11)), s * (0.9 + 0.05 * Math.sin(f * 0.11)), 1]}><spriteMaterial map={soft()} color="#ffe6b0" transparent opacity={0.3 * k} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
        <group quaternion={q}>{Array.from({length: 12}).map((_, i) => <group key={i} rotation={[0, 0, i * Math.PI / 6 + f * 0.004]}><mesh position={[0, s * (1.0 + 0.25 * (i % 2)), 0]}><planeGeometry args={[s * 0.09, s * (1.7 + 0.5 * (i % 3))]} /><meshBasicMaterial map={soft()} color={c} transparent opacity={0.11 * k * (0.7 + 0.3 * Math.sin(f * 0.09 + i))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh></group>)}</group></group>; })()}
  </>; };
