// ---------- spring (q101 Genesis 16, 29 Dec 2026): the wilderness road to Shur and the spring where Hagar is found ----------
// Layout (m): a packed-sand road runs along z at x = 0. Canaan (the camp she left) lies toward -z, Shur and Egypt toward +z.
// A stone road marker stands at (1.75, 4). The spring is a small pool ringed with stones at (-4, 14), reeds on its west bank,
// a lone acacia at (-9.8, 15.5) and low sandstone crags behind (z 16..27). Far buttes and dunes ring the horizon.
// Options (shot.spring): glow / glowY = the Angel of the LORD as LIGHT ONLY (a warm shaft from the sky whose heart hangs at height
// glowY over the pool; motes; never a figure, a face or wings); prints = footprint trails; fan = 0..1 the footprints multiply and a
// line of small far figures appears on the horizon (the promise of Genesis 16:10, a picture); ripple = rings on the water;
// beer = the stone marker by the well (Genesis 16:14); bundle = her bundle and water skin set down; aside = an awning backdrop
// for the labelled old-picture memory at (40, -30); well2 = a second, built well at (60, 30) for the labelled John 4 aside.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {IB, ICyl, T, House} from './World';

type V3 = [number, number, number];
export type SpringO = {glow?: number; glowY?: number; glowP?: [number, number]; fan?: number; prints?: [number, number, number, number][]; ripple?: number;
  beer?: boolean; bundle?: V3; aside?: boolean; well2?: boolean; sun?: V3; /** core colour of the light (default near white); warm = the engine warms nearby cards */ glowC?: string; warm?: boolean};
export const POOL: [number, number] = [-4, 14];
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const TC: Record<string, THREE.Texture> = {};
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  const k = key + rep.join('x'); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const shade = (hex: string, k: number) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
const INK = new THREE.MeshBasicMaterial({color: '#160e08', side: THREE.BackSide});
const sandDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#d8b27a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { const y = rnd(i + 70) * h; g.strokeStyle = `rgba(150,108,64,${0.1 + rnd(i) * 0.1})`; g.lineWidth = 3 + rnd(i + 9) * 5; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 16, w * 0.6, y - 16, w, y); g.stroke(); } // wind ripples
  for (let i = 0; i < 1500; i++) { const d = rnd(i) > 0.5; g.fillStyle = `rgba(${d ? '104,72,42' : '250,226,180'},${0.05 + rnd(i + 5) * 0.12})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 3) * 12, 1 + rnd(i + 4) * 4, rnd(i) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(84,58,38,${0.3 + rnd(i) * 0.3})`; g.beginPath(); g.arc(rnd(i + 21) * w, rnd(i + 22) * h, 2 + rnd(i + 23) * 4, 0, 7); g.fill(); } };
const roadDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#e6c894'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '120,86,52' : '255,240,205'},${0.06 + rnd(i + 5) * 0.12})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 3) * 9, 2 + rnd(i + 4) * 14, 0, 0, 7); g.fill(); }
  for (const x of [0.3, 0.7]) { g.strokeStyle = 'rgba(120,84,50,0.3)'; g.lineWidth = 14; g.beginPath(); g.moveTo(w * x, 0); g.bezierCurveTo(w * (x + 0.03), h * 0.3, w * (x - 0.03), h * 0.7, w * x, h); g.stroke(); } // worn ruts
  const e = g.createLinearGradient(0, 0, w, 0); e.addColorStop(0, 'rgba(120,84,50,0.6)'); e.addColorStop(0.1, 'rgba(120,84,50,0)'); e.addColorStop(0.9, 'rgba(120,84,50,0)'); e.addColorStop(1, 'rgba(120,84,50,0.6)'); g.fillStyle = e; g.fillRect(0, 0, w, h); };
const strataDraw = (base: string) => (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  let y = 0, i = 0; while (y < h) { const bh = 10 + rnd(i + 3) * 34; g.fillStyle = shade(base, 0.78 + rnd(i) * 0.4); g.fillRect(0, y, w, bh); g.fillStyle = 'rgba(60,30,14,0.35)'; g.fillRect(0, y + bh - 3, w, 3); y += bh; i++; }
  for (let k = 0; k < 40; k++) { g.strokeStyle = 'rgba(60,30,14,0.3)'; g.lineWidth = 2.5; const x = rnd(k + 50) * w, y0 = rnd(k + 60) * h; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + (rnd(k) - 0.5) * 16, y0 + 20 + rnd(k + 2) * 60); g.stroke(); } };
const glowTex = () => { const k = 'sp_glow'; if (TC[k]) return TC[k]; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!;
  const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,0.55)'); q.addColorStop(0.6, 'rgba(255,255,255,0.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); TC[k] = t; return t; };
// the shaft: bright in the middle, fading to nothing at both edges and toward the top
const shaftTex = () => { const k = 'sp_shaft'; if (TC[k]) return TC[k]; const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d')!;
  const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.35, 'rgba(255,255,255,0.5)'); q.addColorStop(0.9, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 256);
  const t = new THREE.CanvasTexture(c); TC[k] = t; return t; };

const Rock: React.FC<{p: V3; s: V3; c?: string; r?: number; map?: THREE.Texture}> = ({p, s, c = '#c9a47a', r = 0, map}) => { const m = Math.max(s[0], s[1], s[2]);
  return <group position={p} rotation={[0, r, 0]} scale={s}>
    <mesh castShadow receiveShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color={map ? '#ffffff' : c} map={map} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={1 + Math.min(0.05, 0.05 / m)}><dodecahedronGeometry args={[1, 1]} /></mesh></group>; };
const Butte: React.FC<{p: V3; r: number; h: number; c: string; rot?: number}> = ({p, r, h, c, rot = 0}) => <group position={p} rotation={[0, rot, 0]}>
  <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[r * 0.72, r, h, 7]} /><meshStandardMaterial color="#ffffff" map={ctex('strata' + c, 512, 256, strataDraw(c), [3, 1])} roughness={1} flatShading /></mesh>
  <mesh position={[0, h / 2, 0]} material={INK}><cylinderGeometry args={[r * 0.72 + 0.35, r + 0.35, h + 0.5, 7]} /></mesh>
  <mesh position={[0, 0.6, 0]}><cylinderGeometry args={[r * 1.02, r * 1.5, 1.4, 9]} /><meshStandardMaterial color={shade(c, 1.12)} roughness={1} flatShading /></mesh></group>;
// a low sandstone crag (outcrop): a few stacked, layered blocks
const Crag: React.FC<{p: V3; r: number; h: number; c: string; rot?: number}> = ({p, r, h, c, rot = 0}) => <group position={p} rotation={[0, rot, 0]}>
  {[[0, 0, 1, 1], [r * 0.55, r * 0.3, 0.62, 0.6], [-r * 0.6, -r * 0.2, 0.5, 0.42]].map(([x, z, kr, kh], i) => <group key={i} position={[x, h * kh / 2, z]} rotation={[0, i * 1.1, 0]}>
    <mesh castShadow receiveShadow><cylinderGeometry args={[r * kr * 0.74, r * kr, h * kh, 6]} /><meshStandardMaterial color="#ffffff" map={ctex('strata' + c, 512, 256, strataDraw(c), [3, 1])} roughness={1} flatShading /></mesh>
    <mesh material={INK}><cylinderGeometry args={[r * kr * 0.74 + 0.07, r * kr + 0.07, h * kh + 0.1, 6]} /></mesh></group>)}
  {[0, 1, 2, 3, 4].map((i) => <Rock key={'rb' + i} p={[Math.cos(i * 1.4) * r * 1.15, 0.16, Math.sin(i * 1.4) * r * 1.1]} s={[0.36 + rnd(i) * 0.3, 0.24, 0.3]} c={shade(c, 0.95)} r={i} />)}</group>;
const Acacia: React.FC<{p: V3; f: number; s?: number; dark?: number}> = ({p, f, s = 1, dark = 1}) => <group position={p} scale={s}>
  {[[0, 1.0, 0, 0.16, 0.24, 2.1, 0.16], [0.42, 2.5, 0.05, 0.1, 0.14, 1.5, -0.5], [-0.5, 2.45, -0.1, 0.09, 0.13, 1.5, 0.62], [0.05, 2.6, 0.3, 0.07, 0.1, 1.3, 0.1]].map(([x, y, z, r1, r0, h, tz], i) => <group key={i} position={[x, y, z]} rotation={[i === 3 ? 0.5 : 0, 0, tz]}>
    <mesh castShadow><cylinderGeometry args={[r1, r0, h, 7]} /><meshStandardMaterial color={shade('#6a4c34', dark)} roughness={1} flatShading /></mesh>
    <mesh material={INK}><cylinderGeometry args={[r1 + 0.025, r0 + 0.025, h + 0.03, 7]} /></mesh></group>)}
  {[[0, 3.5, 0, 2.3], [1.5, 3.3, 0.3, 1.5], [-1.6, 3.35, -0.2, 1.6], [0.3, 3.72, -0.6, 1.5], [-0.4, 3.62, 0.8, 1.3]].map(([x, y, z, r], j) => <group key={'c' + j} position={[x + Math.sin(f * 0.025 + j) * 0.04, y + Math.sin(f * 0.04 + j * 2) * 0.015, z]}>
    <mesh castShadow scale={[1, 0.24, 0.9]}><sphereGeometry args={[r, 12, 8]} /><meshStandardMaterial color={shade(j % 2 ? '#7f9442' : '#6c8438', dark)} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={[1.025, 0.27, 0.925]}><sphereGeometry args={[r, 12, 8]} /></mesh></group>)}</group>;
// a standing stone (road marker / the marker by the well): a pale limestone slab on a few base stones; the words are an engine Sign in front of it
const Stele: React.FC<{p: V3; r?: number; w?: number; h?: number}> = ({p, r = 0, w = 0.95, h = 1.5}) => <group position={p} rotation={[0, r, 0]}>
  <group rotation={[0, 0, 0.03]}><IB p={[0, h / 2, 0]} s={[w, h, 0.26]} c="#ffffff" map={T.plaster('#dccdb0')} ink={0.05} />
    <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[w / 2, w / 2, 0.26, 16, 1, false, -Math.PI / 2, Math.PI]} /><meshStandardMaterial color="#dccdb0" roughness={1} /></mesh>
    <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]} material={INK}><cylinderGeometry args={[w / 2 + 0.03, w / 2 + 0.03, 0.31, 16, 1, false, -Math.PI / 2, Math.PI]} /></mesh></group>
  {[[-0.5, 0.2, 0.26], [0.52, -0.1, 0.22], [0.1, 0.34, 0.18], [-0.2, -0.3, 0.2]].map(([x, z, k], i) => <Rock key={i} p={[x, k * 0.5, z]} s={[k * 1.2, k * 0.8, k]} c={['#b89a78', '#a88a6a', '#c4a684'][i % 3]} r={i * 1.7} />)}</group>;
const Bird: React.FC<{p: V3; fl: number; rot: number}> = ({p, fl, rot}) => <group position={p} rotation={[0, rot, 0]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.32]} rotation={[sd * (Math.PI / 2 + fl), 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.13, 0.75, 3]} /><meshBasicMaterial color="#3a2a34" /></mesh>)}</group>;

// footprints: flat dark ovals, left and right of the walking line, about 0.6 m apart
const printGeo = new THREE.CircleGeometry(1, 10), printMat = new THREE.MeshBasicMaterial({color: '#7c5836', transparent: true, opacity: 0.62, depthWrite: false}), printMatDusk = new THREE.MeshBasicMaterial({color: '#4a2430', transparent: true, opacity: 0.6, depthWrite: false});
const mkPrints = (list: {x: number; z: number; a: number; k: number}[], mat = printMat) => { const im = new THREE.InstancedMesh(printGeo, mat, Math.max(1, list.length)); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  list.forEach((p, i) => { e.set(-Math.PI / 2, 0, -p.a, 'YXZ'); q.setFromEuler(e); m.compose(new THREE.Vector3(p.x, 0.016 + (i % 7) * 0.0004, p.z), q, new THREE.Vector3(0.075 * p.k, 0.16 * p.k, 1)); im.setMatrixAt(i, m); });
  im.count = list.length; im.frustumCulled = false; im.instanceMatrix.needsUpdate = true; return im; };
const trail = (x0: number, z0: number, x1: number, z1: number, k = 1, step = 0.6) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.floor(L / step)), a = Math.atan2(x1 - x0, z1 - z0), out: {x: number; z: number; a: number; k: number}[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, sd = i % 2 ? 1 : -1; out.push({x: x0 + (x1 - x0) * t + Math.cos(a) * 0.12 * sd * k, z: z0 + (z1 - z0) * t - Math.sin(a) * 0.12 * sd * k, a: a + sd * 0.12, k}); } return out; };

export const Spring: React.FC<{f: number; lf: number; light: string; o?: SpringO}> = ({f, lf, light, o = {}}) => {
  const dusk = light === 'RCDUSK', gold = light === 'RCGOLD' || light === 'RCDAWN';
  const sand = ctex('sp_sand', 512, 512, sandDraw, [46, 46]), road = ctex('sp_road', 256, 512, roadDraw, [1, 48]);
  const strataA = ctex('strata#c9945e', 512, 256, strataDraw('#c9945e'), [2, 1]), strataB = ctex('strata#b87e4e', 512, 256, strataDraw('#b87e4e'), [2, 1]);
  const dunes = useMemo(() => Array.from({length: 26}).map((_, i) => { const a = i / 26 * Math.PI * 2 + rnd(i) * 0.2, d = 95 + rnd(i + 30) * 60; return {x: Math.cos(a) * d, z: Math.sin(a) * d + 8, w: 30 + rnd(i + 60) * 34, h: 7 + rnd(i + 90) * 13}; }), []);
  const scatter = useMemo(() => Array.from({length: 150}).map((_, i) => ({x: (rnd(i + 400) - 0.5) * 80, z: (rnd(i + 500) - 0.5) * 110 + 8, s: 0.5 + rnd(i + 600) * 1.1, i}))
    .filter((q) => Math.abs(q.x) > 2.1 && !(q.x > -9.5 && q.x < 2.5 && q.z > 8.5 && q.z < 20) && Math.hypot(q.x - 1.75, q.z - 4) > 1.5), []);
  const stones = useMemo(() => Array.from({length: 30}).map((_, i) => { const a = i / 30 * Math.PI * 2 + rnd(i + 5) * 0.1, r = 1.2 + (i % 3 === 0 ? 0.2 : 0) + rnd(i + 9) * 0.08, k = 0.1 + rnd(i + 3) * 0.075; return {x: POOL[0] + Math.cos(a) * r, z: POOL[1] + Math.sin(a) * r, k, a}; }), []);
  const reeds = useMemo(() => Array.from({length: 46}).map((_, i) => { const a = (112 + rnd(i + 40) * 150) * Math.PI / 180, r = 1.42 + rnd(i + 50) * 0.75; return {x: POOL[0] + Math.cos(a) * r, z: POOL[1] + Math.sin(a) * r, h: 0.9 + rnd(i + 60) * 1.0, cat: i % 3 === 0, ph: rnd(i + 70) * 6}; }), []);
  // the promise (a picture): trails of footprints fanning out from the spring, and a long line of small far figures on the horizon
  const fanList = useMemo(() => { const all: {x: number; z: number; a: number; k: number; d: number}[] = [];
    for (let t = 0; t < 44; t++) { const a = t / 44 * Math.PI * 2 + rnd(t + 11) * 0.1, L = 30 + rnd(t + 20) * 26, c = (rnd(t + 31) - 0.5) * 0.5;
      for (let d = 2.4; d < L; d += 0.62 + d * 0.012) { const aa = a + c * d / L, sd = Math.round(d / 0.62) % 2 ? 1 : -1, k = 1 + d * 0.05; all.push({x: POOL[0] + Math.sin(aa) * d + Math.cos(aa) * 0.13 * sd * k, z: POOL[1] + Math.cos(aa) * d - Math.sin(aa) * 0.13 * sd * k, a: aa + sd * 0.12, k, d: d + rnd(t) * 3}); } }
    return all.filter((p) => !(Math.hypot(p.x - POOL[0], p.z - POOL[1]) < 1.6)).sort((p, q) => p.d - q.d); }, []);
  const fanMesh = useMemo(() => mkPrints(fanList, dusk ? printMatDusk : printMat), [fanList, dusk]);
  const pk = JSON.stringify(o.prints ?? []);
  const trailMesh = useMemo(() => { const l = (JSON.parse(pk) as [number, number, number, number][]).flatMap(([a, b, c, d]) => trail(a, b, c, d)); return l.length ? mkPrints(l, dusk ? printMatDusk : printMat) : null; }, [pk, dusk]);
  const fan = Math.max(0, Math.min(1, o.fan ?? 0)); fanMesh.count = Math.floor(fanList.length * fan);
  const people = useMemo(() => Array.from({length: 150}).map((_, i) => { const a = (-80 + i * (130 / 149) + (rnd(i + 3) - 0.5) * 0.8) * Math.PI / 180, r = 36 + rnd(i + 8) * 6 + (i % 3) * 4; return {x: POOL[0] + Math.sin(a) * r, z: POOL[1] + Math.cos(a) * r, h: i % 5 === 0 ? 1.15 : 1.75 + rnd(i + 12) * 0.5, at: 0.22 + 0.7 * rnd(i + 77), c: ['#4a2428', '#5a2e2a', '#3e2026', '#663630'][i % 4]}; }), []);
  const g = Math.max(0, o.glow ?? 0), gy = o.glowY ?? 2.9, gp = o.glowP ?? POOL, pulse = 1 + 0.06 * Math.sin(lf * 0.21) + 0.04 * Math.sin(lf * 0.47);
  const soft = o.glowC ? 0.4 : 1; // a tinted core also thins the shaft and the sky bloom, so bright skies do not clip to white
  const sunP: V3 = o.sun ?? [-34, 20, 214];
  const dk = dusk ? 0.78 : 1;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 8]}><planeGeometry args={[520, 520]} /><meshStandardMaterial map={sand} roughness={1} color={dusk ? '#d6cad2' : '#fff0d0'} emissive={dusk ? '#8a5a86' : '#000000'} emissiveIntensity={dusk ? 0.34 : 0} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.012, 8]}><planeGeometry args={[2.7, 240]} /><meshStandardMaterial map={road} roughness={1} color={dusk ? '#e6d6d8' : '#ffffff'} emissive={dusk ? '#9a6a8e' : '#000000'} emissiveIntensity={dusk ? 0.36 : 0} /></mesh>
    {Array.from({length: 70}).map((_, i) => { const z = -62 + i * 2.05 + rnd(i + 1) * 0.8, sd = i % 2 ? 1 : -1, k = 0.1 + rnd(i + 2) * 0.14; if (Math.abs(z - 4) < 1.2 && sd > 0) return null;
      return <Rock key={'e' + i} p={[sd * (1.5 + rnd(i + 3) * 0.3), k * 0.4, z]} s={[k * 1.3, k * 0.8, k]} c={shade(['#b89a78', '#a48460', '#c8aa86'][i % 3], dk)} r={i} />; })}
    {/* the horizon: dunes and flat-topped sandstone buttes */}
    {dunes.map((q, i) => <group key={'d' + i} position={[q.x, -q.h * 0.3, q.z]} scale={[q.w, q.h, q.w * 0.7]}><mesh><sphereGeometry args={[1, 16, 8]} /><meshStandardMaterial color={shade(['#e6c48c', '#dcb67e', '#eccf9c'][i % 3], dk)} roughness={1} /></mesh>
      <mesh material={INK} scale={[1 + 0.5 / q.w, 1 + 0.5 / q.h, 1 + 0.5 / q.w]}><sphereGeometry args={[1, 16, 8]} /></mesh></group>)}
    {[[30, -58, 11, 12, '#c9945e'], [-40, -22, 14, 15, '#b87e4e'], [94, 8, 13, 11, '#c08a56'], [-52, 44, 16, 17, '#c9945e'], [46, 80, 15, 13, '#b87e4e'], [-60, 102, 14, 12, '#c08a56'], [70, -60, 20, 19, '#b87e4e'], [-78, -70, 22, 20, '#c9945e'], [6, -92, 16, 12, '#c08a56']]
      .map(([x, z, r, h, c], i) => <Butte key={'b' + i} p={[x as number, 0, z as number]} r={r as number} h={h as number} c={c as string} rot={i * 0.7} />)}
    {/* scattered stones, dry shrubs and grass tufts */}
    {scatter.map((q) => <group key={'s' + q.i} position={[q.x, 0, q.z]} scale={q.s}>{q.i % 3 === 0 ? <Rock p={[0, 0.14, 0]} s={[0.42, 0.26, 0.34]} c={shade(['#b89070', '#a8805c', '#c8a47e'][q.i % 4 % 3], dk)} r={q.i} />
      : q.i % 3 === 1 ? [0, 1, 2, 3, 4].map((j) => <mesh key={j} position={[(j - 2) * 0.07, 0.2, 0]} rotation={[0, 0, (j - 2) * 0.32 + Math.sin(f * 0.04 + q.i + j) * 0.05]}><coneGeometry args={[0.022, 0.46, 4]} /><meshStandardMaterial color={shade(j % 2 ? '#a89a52' : '#8a8a48', dk)} /></mesh>)
      : <group>{[0, 1, 2, 3, 4, 5].map((j) => <mesh key={j} position={[Math.cos(j) * 0.1, 0.24, Math.sin(j) * 0.1]} rotation={[Math.sin(j * 2) * 0.6, 0, Math.cos(j * 3) * 0.6]}><cylinderGeometry args={[0.008, 0.014, 0.6, 4]} /><meshStandardMaterial color={shade('#7a6040', dk)} /></mesh>)}
        <mesh position={[0, 0.42, 0]} scale={[1, 0.6, 1]}><sphereGeometry args={[0.24, 7, 5]} /><meshStandardMaterial color={shade('#8c8a4e', dk)} roughness={1} flatShading /></mesh></group>}</group>)}
    {/* rock outcrops: one behind the spring, others along the road */}
    <Crag p={[-12.6, 0, 21.5]} r={3.3} h={4.4} c="#c9945e" rot={0.3} /><Crag p={[-9.0, 0, 25.5]} r={2.6} h={2.6} c="#b87e4e" rot={1.4} /><Crag p={[-15.5, 0, 16.5]} r={2.1} h={2.2} c="#c08a56" rot={2.2} />
    <Crag p={[3.2, 0, 27]} r={2.8} h={2.0} c="#c9945e" rot={0.8} /><Rock p={[-8.4, 0.22, 12.0]} s={[0.5, 0.38, 0.44]} c={shade('#b88a62', dk)} r={2.9} />
    <Crag p={[6.8, 0, -5.5]} r={2.5} h={3.2} c="#b87e4e" rot={0.5} /><Rock p={[9.6, 0.45, -2.8]} s={[1.0, 0.8, 0.9]} c={shade('#c49a70', dk)} r={1.9} /><Crag p={[-7.5, 0, -9]} r={2.0} h={2.1} c="#c9945e" rot={1.1} />
    <Crag p={[7.4, 0, 17]} r={2.1} h={2.4} c="#c08a56" rot={2.6} /><Rock p={[5.2, 0.3, 9.5]} s={[0.7, 0.5, 0.6]} c={shade('#c8a47e', dk)} r={0.2} /><Rock p={[-6.2, 0.35, 2.2]} s={[0.8, 0.6, 0.7]} c={shade('#b88a62', dk)} r={3.3} />
    <Stele p={[1.75, 0, 4]} />
    {/* the spring: a small pool ringed with stones, wet sand, green tufts, reeds, the lone acacia */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[POOL[0], 0.014, POOL[1]]}><circleGeometry args={[2.3, 30]} /><meshStandardMaterial color={dusk ? '#b8946c' : '#c0a070'} roughness={1} transparent opacity={0.85} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[POOL[0], 0.04, POOL[1]]}><circleGeometry args={[1.2, 30]} /><meshStandardMaterial color={dusk ? '#5a8cc0' : '#3fa4d2'} roughness={0.15} metalness={0.2} emissive={dusk ? '#3a4a8a' : '#1e6a98'} emissiveIntensity={0.55 + 0.18 * Math.min(1.5, g)} /></mesh>
    {[0, 1, 2].map((i) => { const k = ((f * 0.012 + i / 3) % 1), rp = o.ripple ?? 0; return <mesh key={'rp' + i} rotation={[-Math.PI / 2, 0, 0]} position={[POOL[0], 0.05, POOL[1]]}><ringGeometry args={[0.1 + k * 1.02, 0.14 + k * 1.02 + rp * 0.03, 30]} /><meshBasicMaterial color={g > 0.2 ? '#fff2c8' : '#e4f6ff'} transparent opacity={(1 - k) * (0.35 + 0.5 * Math.min(1, rp))} depthWrite={false} toneMapped={false} /></mesh>; })}
    {[0, 1, 2, 3, 4].map((i) => <mesh key={'gl' + i} rotation={[-Math.PI / 2, 0, 0]} position={[POOL[0] + Math.cos(i * 2.4) * 0.6, 0.055, POOL[1] + Math.sin(i * 2.4) * 0.55]}><planeGeometry args={[0.3, 0.03]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.35 + 0.35 * Math.sin(f * 0.13 + i * 1.9)} depthWrite={false} toneMapped={false} /></mesh>)}
    {stones.map((q, i) => <Rock key={'st' + i} p={[q.x, q.k * 0.45, q.z]} s={[q.k * 1.25, q.k * 0.85, q.k]} c={shade(['#b8a288', '#9c8a74', '#cbb69a', '#a8927a'][i % 4], dk)} r={q.a + i} />)}
    {reeds.map((q, i) => <group key={'re' + i} position={[q.x, 0, q.z]} rotation={[Math.sin(f * 0.045 + q.ph) * 0.06, 0, Math.sin(f * 0.05 + q.ph) * 0.09 + (rnd(i) - 0.5) * 0.2]}>
      <mesh position={[0, q.h / 2, 0]}><cylinderGeometry args={[0.012, 0.022, q.h, 5]} /><meshStandardMaterial color={shade(i % 2 ? '#5e8a3a' : '#7aa046', dk)} roughness={1} /></mesh>
      {q.cat ? <group position={[0, q.h + 0.08, 0]}><mesh><capsuleGeometry args={[0.032, 0.17, 3, 8]} /><meshStandardMaterial color="#6a4226" roughness={1} /></mesh><mesh material={INK}><capsuleGeometry args={[0.042, 0.18, 3, 8]} /></mesh></group>
        : <mesh position={[0.05, q.h * 0.72, 0]} rotation={[0, 0, -0.5]} scale={[1, 1, 0.2]}><coneGeometry args={[0.035, q.h * 0.5, 4]} /><meshStandardMaterial color={shade('#86aa4c', dk)} /></mesh>}</group>)}
    {Array.from({length: 30}).map((_, i) => { const a = rnd(i + 200) * 6.28, r = 1.5 + rnd(i + 210) * 1.5; return <group key={'gt' + i} position={[POOL[0] + Math.cos(a) * r, 0, POOL[1] + Math.sin(a) * r]} scale={0.6 + rnd(i + 220) * 0.6}>{[0, 1, 2, 3].map((j) => <mesh key={j} position={[(j - 1.5) * 0.05, 0.13, 0]} rotation={[0, 0, (j - 1.5) * 0.3 + Math.sin(f * 0.05 + i + j) * 0.06]}><coneGeometry args={[0.024, 0.3, 4]} /><meshStandardMaterial color={shade(j % 2 ? '#5f9a3c' : '#80b04a', dk)} /></mesh>)}</group>; })}
    <Acacia p={[-9.8, 0, 15.5]} f={f} dark={dk} /><Acacia p={[18, 0, -24]} f={f + 30} s={0.8} dark={dk} />
    {/* her bundle and water skin, set down by the water */}
    {o.bundle && <group position={o.bundle}><mesh castShadow position={[0, 0.2, 0]} scale={[0.3, 0.22, 0.26]}><sphereGeometry args={[1, 12, 9]} /><meshStandardMaterial color="#b4905e" roughness={1} /></mesh><mesh material={INK} position={[0, 0.2, 0]} scale={[0.33, 0.25, 0.29]}><sphereGeometry args={[1, 12, 9]} /></mesh>
      <mesh position={[0, 0.42, 0]}><sphereGeometry args={[0.06, 8, 6]} /><meshStandardMaterial color="#8a6a40" /></mesh>
      <group position={[0.42, 0.11, 0.12]} rotation={[0, 0.5, Math.PI / 2 - 0.2]}><mesh castShadow scale={[0.1, 0.2, 0.1]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#8a5e3a" roughness={0.9} /></mesh><mesh material={INK} scale={[0.12, 0.22, 0.12]}><sphereGeometry args={[1, 10, 8]} /></mesh>
        <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.025, 0.035, 0.08, 6]} /><meshStandardMaterial color="#5a3a22" /></mesh></group></group>}
    {o.beer && <Stele p={[-1.9, 0, 11.9]} r={Math.PI - 0.12} w={1.0} h={1.02} />}
    {/* footprints */}
    {trailMesh && <primitive object={trailMesh} />}
    {fan > 0 && <primitive object={fanMesh} />}
    {fan > 0 && people.map((q, i) => { const k = Math.max(0, Math.min(1, (fan - q.at) * 9)); if (k <= 0) return null; const b = Math.sin(f * 0.16 + i * 1.3) * 0.05;
      return <group key={'pp' + i} position={[q.x, b, q.z]} scale={[k, k * (1 + 0.15 * (1 - k)), k]}><mesh position={[0, q.h * 0.36, 0]} scale={[1, 1, 0.5]}><cylinderGeometry args={[q.h * 0.19, q.h * 0.15, q.h * 0.72, 8]} /><meshBasicMaterial color={q.c} fog={false} /></mesh><mesh position={[0, q.h * 0.72, 0]} scale={[1, 0.45, 0.5]}><sphereGeometry args={[q.h * 0.19, 8, 6]} /><meshBasicMaterial color={q.c} fog={false} /></mesh>
        <mesh position={[0, q.h * 0.91, 0]}><sphereGeometry args={[q.h * 0.115, 8, 6]} /><meshBasicMaterial color={q.c} fog={false} /></mesh></group>; })}
    {/* birds, far and high */}
    {[0, 1, 2].map((i) => { const a = f * 0.012 + i * 2.1, R = 14 + i * 5; return <Bird key={'bd' + i} p={[20 + Math.cos(a) * R, 17 + i * 2.5 + Math.sin(f * 0.04 + i) * 0.4, 46 + Math.sin(a) * R]} fl={Math.sin(f * 0.4 + i * 2) * 0.5} rot={-a} />; })}
    {/* the low sun at dusk / the warm sun at the golden hour */}
    {(dusk || gold) && <><sprite position={sunP} scale={[190, 190, 1]}><spriteMaterial map={glowTex()} color={dusk ? '#ff9a58' : '#ffd9a0'} transparent opacity={dusk ? 0.75 : 0.5} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      {dusk && <sprite position={sunP} scale={[30, 30, 1]}><spriteMaterial map={glowTex()} color="#fff0c0" transparent opacity={0.95} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>}</>}
    {/* the Angel of the LORD: light only. A soft shaft from the sky, a warm heart of light over the water, slow motes. No figure. */}
    {g > 0.01 && <group position={[gp[0], 0, gp[1]]}>
      {[[2.6, 0.75, 0.08], [1.6, 0.42, 0.12], [0.85, 0.2, 0.16]].map(([rt, rb, op], i) => <mesh key={'sh' + i} position={[0, gy + 21, 0]}><cylinderGeometry args={[rt * 2.2, rb, 42, 28, 1, true]} /><meshBasicMaterial map={shaftTex()} color={i === 2 ? (o.glowC ?? '#fffbe8') : '#ffe2a0'} transparent opacity={Math.min(1, op * g * pulse * soft)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>)}
      <sprite position={[0, gy + 0.3, 0]} scale={[3.6 * pulse, 3.6 * pulse, 1]}><spriteMaterial map={glowTex()} color={o.glowC ? '#ffb850' : '#ffd98a'} transparent opacity={Math.min(0.36, 0.24 * g)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[0, gy + 0.3, 0]} scale={[1.35 * pulse, 1.35 * pulse, 1]}><spriteMaterial map={glowTex()} color={o.glowC ?? '#fffdf0'} transparent opacity={Math.min(0.95, 0.75 * g)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[0, 46, 0]} scale={[70, 70, 1]}><spriteMaterial map={glowTex()} color={o.glowC ? '#ffcf80' : '#fff0c8'} transparent opacity={Math.min(0.6, 0.32 * g * soft * soft)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}><circleGeometry args={[2.2, 30]} /><meshBasicMaterial map={glowTex()} color="#ffe6a8" transparent opacity={Math.min(0.4, 0.22 * g)} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>
      {Array.from({length: 54}).map((_, i) => { const a = rnd(i + 300) * 6.28 + lf * 0.006 * (i % 2 ? 1 : -1), r = 0.15 + rnd(i + 310) * 1.7, y = gy - 1.6 + ((rnd(i + 320) * 7 + lf * (0.006 + rnd(i + 330) * 0.012) * (i % 3 ? 1 : -1) + 70) % 7), s = 0.08 + rnd(i + 340) * 0.13;
        if (y < 0.1) return null; return <sprite key={'m' + i} position={[Math.cos(a) * r, y, Math.sin(a) * r]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color="#fff4c8" transparent opacity={Math.min(1, g * (0.45 + 0.45 * Math.sin(lf * 0.17 + i * 1.7)))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}
      <pointLight position={[0, gy + 0.3, 0]} color="#ffe2a0" intensity={9 * Math.min(1.4, g)} distance={12} decay={1.6} />
    </group>}
    {/* the memory aside (old-picture brown, labelled): a strip of goat-hair awning on two poles and a low rock, far from the road */}
    {o.aside && <group position={[40, 0, -30]}>
      <IB p={[0, 2.05, -1.6]} s={[5.6, 1.5, 0.06]} c="#5a463a" ink={0.05} /><IB p={[0, 2.84, -1.2]} s={[5.8, 0.07, 1.0]} c="#3e3028" ink={0.05} />
      {[-2.7, 2.7].map((x) => <ICyl key={x} p={[x, 1.4, -1.6]} r0={0.06} h={2.8} c="#6a4a2e" seg={8} ink={0.03} />)}
      {[-1.9, -0.6, 0.7, 2.0].map((x, i) => <IB key={'sp' + i} p={[x, 2.05, -1.56]} s={[0.5, 1.5, 0.02]} c={i % 2 ? '#7a6250' : '#2e241e'} ink={0} />)}
      <Rock p={[-3.6, 0.4, -0.6]} s={[0.9, 0.7, 0.8]} c="#b89070" r={1} /><Rock p={[3.5, 0.3, 0.2]} s={[0.6, 0.45, 0.5]} c="#a8805c" r={2} />
      {[[-2.9, 0.4], [3.0, -0.6]].map(([x, z], i) => <group key={'jr' + i} position={[x, 0, z]}><mesh castShadow position={[0, 0.3, 0]} scale={[1, 1.3, 1]}><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color="#b0703e" roughness={0.85} /></mesh><mesh material={INK} position={[0, 0.3, 0]} scale={[1.06, 1.36, 1.06]}><sphereGeometry args={[0.22, 14, 10]} /></mesh><ICyl p={[0, 0.62, 0]} r0={0.09} r1={0.12} h={0.12} c="#a0643a" ink={0.02} /></group>)}
    </group>}
    {/* another well (John 4, a labelled aside in old-picture brown): a built stone well by a town, a water jar set down */}
    {o.well2 && <group position={[60, 0, 30]}>
      <ICyl p={[0, 0.34, 0]} r0={0.95} r1={0.9} h={0.68} c="#ffffff" map={T.ashlar('#e2cfa4', [3, 1])} seg={20} ink={0.05} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.69, 0]}><ringGeometry args={[0.6, 0.92, 24]} /><meshStandardMaterial color="#d8c49a" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.6, 0]}><circleGeometry args={[0.62, 24]} /><meshStandardMaterial color="#2a4a6a" roughness={0.2} emissive="#16304a" emissiveIntensity={0.5} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.013, 0]}><circleGeometry args={[2.6, 28]} /><meshStandardMaterial map={T.cobble('#c8b48c', [3, 3])} roughness={1} /></mesh>
      {[-1, 1].map((sd) => <ICyl key={sd} p={[sd * 1.05, 1.0, -0.5]} r0={0.07} h={2.0} c="#6a4a2e" seg={8} ink={0.03} />)}<IB p={[0, 2.0, -0.5]} s={[2.4, 0.1, 0.1]} c="#5a3c22" ink={0.03} />
      <mesh position={[0, 1.55, -0.5]}><cylinderGeometry args={[0.012, 0.012, 0.9, 4]} /><meshBasicMaterial color="#3a2a1a" /></mesh>
      <group position={[1.55, 0, 0.75]}><mesh castShadow position={[0, 0.3, 0]} scale={[1, 1.3, 1]}><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color="#b0703e" roughness={0.85} /></mesh><mesh material={INK} position={[0, 0.3, 0]} scale={[1.06, 1.36, 1.06]}><sphereGeometry args={[0.22, 14, 10]} /></mesh><ICyl p={[0, 0.62, 0]} r0={0.09} r1={0.12} h={0.12} c="#a0643a" ink={0.02} /></group>
      <House p={[-7, 0, -13]} w={5} h={4.2} d={5} r={0.2} seed={3} f={f} /><House p={[5.5, 0, -15]} w={4.4} h={3.4} d={4.6} r={-0.2} seed={5} f={f} /><House p={[-1, 0, -19]} w={4.6} h={5} d={4.6} r={0.05} seed={8} f={f} />
      <Acacia p={[4.6, 0, -4.5]} f={f} s={0.9} />
    </group>}
  </>;
};
