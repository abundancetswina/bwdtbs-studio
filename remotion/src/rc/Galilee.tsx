// RC Galilee sets (q102 Matthew 5:13-16, 29 Dec 2026): three new places for "salt and light", plus dressing for the q100 hillside.
//   shore    : a lakeshore fish-salting spot at first light. Camera side is +z, the lake lies toward -z (waterline at z = -9).
//              Salt mound (-1.5, -1.9), clay jar labelled SALT (-0.35, -1.5), baskets of salted fish along z = -3.9, the board
//              SALTED FISH, drying racks (x -4.4..-1.4, z = -6.3), a boat pulled up at (3.9, -6.6), a trodden path along x at
//              z = 1.6 and the jar of salt gone tasteless at (2.1, 0.2), which `tip` tips over and `spill` scatters on the path.
//   house    : a one-room Galilean house at dusk (room x -2.6..2.6, z -2.2..2.4, 2.5 m high; the camera side +z is open).
//              Back wall: the door (x -1.75..-0.85) and a small window (x 0.55..1.15). Low table (-0.35, -0.6), lampstand
//              (0.85, -0.9), bed mat (-1.75, 0.9), water jar (2.05, -1.6). The lamp is the light: `lv` is the room's light level
//              (0.08 nearly dark .. 1 lamp on the stand), `lamp` its position, `lit` the flame, `basket` the basket's place and
//              `cover` how far the basket hides the flame. From outside (camera z < -2.4) the front wall is closed too.
//   hilltown : a town of small houses stacked up a hill above the dark lake at night; `town` 0..1 lights the windows one by one.
//              The near shore (z > 3) has one house whose window shows the lamp on its stand (`nearLamp`).
//   warm     : a plain warm backdrop (no place at all) for a portrait.
// GalProps (any set): `dress` puts cloaks, bundles, low field walls, rocks and olive trees round the listeners on the hill,
// `jar` a clay salt jar (it can lie on its side and pour), `grains` falling grains.
// God the Father is never shown: `sky` is only a glow of light in the evening sky.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {IB, ICyl, House, Sign, T} from './World';
import {hillY} from './hill';

type V3 = [number, number, number];
type K<X> = X | [number, X][];
export type GalO = {dress?: boolean; jar?: {p: V3; lie?: number; pour?: boolean; s?: number; label?: boolean; drop?: number}; grains?: {p: V3; drop: number; c?: string; n?: number; w?: number}[];
  tip?: K<number>; spill?: K<number>;
  lv?: K<number>; lamp?: K<V3>; lit?: K<number>; basket?: K<V3>; cover?: K<number>; bread?: K<V3>; sky?: K<number>; loaves?: boolean;
  town?: K<number>; nearLamp?: boolean; boat?: boolean; skyP?: V3; lampB?: boolean};

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// keyframes: a constant, or [[frame, value], ...] eased between keys (the same convention as the engine)
export const gk = (v: any, f: number, d?: any): any => {
  if (v === undefined || v === null) return d;
  if (!(Array.isArray(v) && Array.isArray(v[0]) && v[0].length === 2 && typeof v[0][0] === 'number')) return v;
  const n = v.length; if (f <= v[0][0]) return v[0][1]; if (f >= v[n - 1][0]) return v[n - 1][1];
  for (let i = 1; i < n; i++) if (f <= v[i][0]) { const [f0, a] = v[i - 1], [f1, b] = v[i], t = ease((f - f0) / (f1 - f0)); return typeof a === 'number' ? a + (b - a) * t : a.map((x: number, j: number) => x + (b[j] - x) * t); }
  return v[n - 1][1];
};
const shade = (hex: string, k: number) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
const INK = new THREE.MeshBasicMaterial({color: '#160e08', side: THREE.BackSide});
const TC: Record<string, THREE.Texture> = {};
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  const k = key + rep.join('x'); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const glow = () => ctex('gglow', 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,0.55)'); q.addColorStop(0.6, 'rgba(255,255,255,0.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); });
const sandT = (c: string, rep: [number, number]) => ctex('sand' + c, 512, 512, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1300; i++) { const d = rnd(i) > 0.5; g.fillStyle = `rgba(${d ? '90,64,40' : '255,236,196'},${0.05 + rnd(i + 5) * 0.11})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 3) * 14, 1 + rnd(i + 4) * 4, rnd(i) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(70,50,34,${0.2 + rnd(i) * 0.3})`; g.beginPath(); g.arc(rnd(i + 21) * w, rnd(i + 22) * h, 2 + rnd(i + 23) * 4, 0, 7); g.fill(); } }, rep);
const weaveT = (c = '#b98f52') => ctex('weave' + c, 256, 256, (g, w, h) => { g.fillStyle = shade(c, 0.55); g.fillRect(0, 0, w, h);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = shade(c, (x + y) % 2 ? 1.08 : 0.86); g.beginPath(); g.roundRect(x * 32 + ((y % 2) ? 0 : 16) - 16, y * 32 + 4, 44, 24, 9); g.fill(); g.strokeStyle = 'rgba(40,22,10,0.55)'; g.lineWidth = 2.5; g.stroke(); } }, [4, 2]);
const gapsT = () => ctex('weavegaps', 256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = '#fff'; g.fillRect(x * 32 + ((y % 2) ? 0 : 16) + 26, y * 32, 6, 32); g.fillRect(x * 32, y * 32, 32, 4); } }, [4, 2]);
const waterT = (rep: [number, number]) => ctex('nightwater', 256, 256, (g, w, h) => { g.fillStyle = '#16204a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(${rnd(i) > 0.5 ? '120,140,220' : '10,14,40'},${0.12 + rnd(i + 2) * 0.2})`; g.lineWidth = 2; const x = rnd(i + 3) * w, y = rnd(i + 4) * h, l = 10 + rnd(i + 5) * 40; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 3, x + l, y); g.stroke(); } }, rep);

// inked blob (a scaled sphere with a black back-face shell)
const Bl: React.FC<{p: V3; s: V3; c: string; r?: V3; ink?: number; e?: string; ei?: number; seg?: number; flat?: boolean; map?: THREE.Texture}> = ({p, s, c, r = [0, 0, 0], ink = 0.03, e, ei = 0, seg = 14, flat, map}) => <group position={p} rotation={r}>
  <mesh castShadow receiveShadow scale={s}><sphereGeometry args={[1, seg, Math.max(6, seg - 4)]} /><meshStandardMaterial color={c} map={map} roughness={1} emissive={e ?? '#000'} emissiveIntensity={ei} flatShading={flat} /></mesh>
  {ink > 0 && <mesh material={INK} scale={[s[0] + ink, s[1] + ink, s[2] + ink]}><sphereGeometry args={[1, seg, Math.max(6, seg - 4)]} /></mesh>}</group>;
const Rk: React.FC<{p: V3; s: V3; c?: string; r?: number}> = ({p, s, c = '#c4b292', r = 0}) => <group position={p} rotation={[0, r, 0]} scale={s}>
  <mesh castShadow receiveShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color={c} roughness={1} flatShading /></mesh>
  <mesh material={INK} scale={1.035}><dodecahedronGeometry args={[1, 1]} /></mesh></group>;
const Olive: React.FC<{p: V3; s?: number; f: number; i: number; k?: number}> = ({p, s = 1, f, i, k = 1}) => <group position={p} scale={s}>
  <ICyl p={[0, 0.9, 0]} r0={0.26} r1={0.15} h={1.8} c={shade('#6a5440', k)} seg={7} />
  {[[0, 2.5, 0, 1.25], [-0.95, 2.15, 0.3, 0.85], [1.0, 2.2, -0.2, 0.9], [0.2, 3.1, 0.1, 0.8]].map(([a, b, c, r], j) => <Bl key={j} p={[a + Math.sin(f * 0.03 + j + i) * 0.035, b, c]} s={[r, r * 0.74, r]} c={shade(j % 2 ? '#7d9a58' : '#6c8a4c', k)} seg={10} flat />)}</group>;
// a clay jar; `label` paints a clay tag on its belly (faces local +z)
export const GJar: React.FC<{p: V3; s?: number; c?: string; rot?: V3; label?: string}> = ({p, s = 1, c = '#b8744a', rot = [0, 0, 0], label}) => <group position={p} rotation={rot} scale={s}>
  <Bl p={[0, 0.27, 0]} s={[0.21, 0.27, 0.21]} c={c} seg={16} />
  <ICyl p={[0, 0.56, 0]} r0={0.085} r1={0.115} h={0.14} c={shade(c, 0.9)} />
  <mesh position={[0, 0.633, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.1, 14]} /><meshBasicMaterial color="#2a1a12" /></mesh>
  {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.17, 0.47, 0]} rotation={[0, 0, sd * 0.5]}><torusGeometry args={[0.07, 0.02, 6, 12]} /><meshStandardMaterial color={shade(c, 0.8)} roughness={1} /></mesh>)}
  {label && <Sign p={[0, 0.27, 0.218]} w={0.3} h={0.14} text={label} kind="clay" r={0} />}</group>;
// a wicker basket (wide at the rim); `inv` turns it over (rim down), `glowK` lets lamplight leak through the weave
export const GBasket: React.FC<{p: V3; s?: number; inv?: boolean; glowK?: number; fill?: 'fish' | 'salt' | 'bread'; c?: string; k?: number}> = ({p, s = 1, inv, glowK = 0, fill, c = '#b98f52', k = 1}) => { const h = 0.36, rt = 0.27, rb = 0.2;
  return <group position={[p[0], p[1] + (inv ? h * s : 0), p[2]]} rotation={[inv ? Math.PI : 0, 0, 0]} scale={s}>
    <mesh position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[rt, rb, h, 18, 1, true]} /><meshStandardMaterial map={weaveT(c)} color={shade('#ffffff', k)} roughness={1} side={THREE.DoubleSide} emissive="#ff7a20" emissiveMap={gapsT()} emissiveIntensity={glowK * 1.5} /></mesh>
    <mesh position={[0, h / 2, 0]} material={INK}><cylinderGeometry args={[rt + 0.018, rb + 0.018, h + 0.02, 18]} /></mesh>
    <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[rb, 18]} /><meshStandardMaterial color={shade(c, 0.7 * k)} roughness={1} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[rt, 0.022, 6, 20]} /><meshStandardMaterial color={shade(c, 0.78 * k)} roughness={1} /></mesh>
    {fill === 'salt' && <Bl p={[0, h - 0.02, 0]} s={[rt * 0.92, 0.07, rt * 0.92]} c="#fbf9f2" ink={0} e="#8a8a84" ei={0.5} />}
    {fill === 'fish' && <><Bl p={[0, h - 0.05, 0]} s={[rt * 0.92, 0.05, rt * 0.92]} c="#fbf9f2" ink={0} e="#8a8a84" ei={0.5} />
      {[0, 1, 2, 3, 4].map((i) => <Fish key={i} p={[Math.cos(i * 1.4) * 0.09, h + 0.015 + i * 0.012, Math.sin(i * 1.4) * 0.08]} r={[0, i * 1.25, 0.08]} />)}</>}
    {fill === 'bread' && [0, 1, 2].map((i) => <Loaf key={i} p={[Math.cos(i * 2.1) * 0.09, h - 0.03 + i * 0.03, Math.sin(i * 2.1) * 0.08]} />)}
  </group>; };
const Fish: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => <group position={p} rotation={r} scale={s}>
  <mesh castShadow scale={[0.17, 0.045, 0.06]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#a9bccb" roughness={0.45} metalness={0.25} emissive="#3a4650" emissiveIntensity={0.5} /></mesh>
  <mesh material={INK} scale={[0.182, 0.057, 0.072]}><sphereGeometry args={[1, 10, 8]} /></mesh>
  <mesh position={[-0.19, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.3]}><coneGeometry args={[0.05, 0.09, 4]} /><meshStandardMaterial color="#8ea2b2" roughness={0.6} /></mesh>
  <mesh position={[0.11, 0.012, 0.045]}><sphereGeometry args={[0.012, 6, 5]} /><meshBasicMaterial color="#1a1420" /></mesh></group>;
const Loaf: React.FC<{p: V3; s?: number; k?: number}> = ({p, s = 1, k = 1}) => <group position={p} scale={s}><Bl p={[0, 0, 0]} s={[0.13, 0.035, 0.13]} c={shade('#e2b46a', k)} ink={0.016} e="#b88a48" ei={0.6 * k} />
  {[0, 1, 2].map((i) => <mesh key={i} position={[(i - 1) * 0.05, 0.034, 0]} rotation={[-Math.PI / 2, 0, 0.4]}><planeGeometry args={[0.012, 0.11]} /><meshBasicMaterial color={shade('#8a5a2a', k)} /></mesh>)}</group>;
// falling grains (salt): a small stream from p down `drop` metres, looping
const Grains: React.FC<{p: V3; drop: number; lf: number; c?: string; n?: number; w?: number}> = ({p, drop, lf, c = '#ffffff', n = 30, w = 0.05}) => <>
  {Array.from({length: n}).map((_, i) => { const T0 = 16 + rnd(i) * 6, t = ((lf + i * (T0 / n) * 3.1 + 40) % T0) / T0, q = t * t;
    return <mesh key={i} position={[p[0] + (rnd(i + 3) - 0.5) * w * (0.4 + t), p[1] - drop * q, p[2] + (rnd(i + 7) - 0.5) * w * (0.4 + t)]}><sphereGeometry args={[0.011 + rnd(i + 9) * 0.008, 5, 4]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>; })}</>;
const SaltPile: React.FC<{p: V3; s?: number; c?: string; e?: string}> = ({p, s = 1, c = '#fdfcf6', e = '#9a9a94'}) => <group position={p} scale={s}>
  <mesh castShadow scale={[1, 0.62, 1]}><coneGeometry args={[0.55, 0.7, 14]} /><meshStandardMaterial color={c} roughness={1} emissive={e} emissiveIntensity={0.55} flatShading /></mesh>
  <mesh material={INK} scale={[1.05, 0.66, 1.05]}><coneGeometry args={[0.55, 0.7, 14]} /></mesh>
  <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.72, 18]} /><meshStandardMaterial color={c} roughness={1} emissive={e} emissiveIntensity={0.4} /></mesh></group>;
const SBoat: React.FC<{p: V3; f: number; i: number; s?: number; r?: number; sail?: boolean; k?: number; still?: boolean; mast?: boolean; yard?: boolean}> = ({p, f, i, s = 1, r = 0, sail = true, k = 1, still, mast = true, yard = true}) => <group position={[p[0] + (still ? 0 : Math.sin(f * 0.011 + i * 2) * 1.0), p[1] + (still ? 0 : Math.sin(f * 0.06 + i) * 0.05), p[2]]} rotation={[0, r, still ? 0.06 : Math.sin(f * 0.05 + i) * 0.03]} scale={s}>
  <IB p={[0, 0.3, 0]} s={[4.2, 0.6, 1.3]} c={shade('#ffffff', k)} map={T.wood('#7a5232')} ink={0.08} /><IB p={[2.3, 0.45, 0]} s={[0.6, 0.6, 0.8]} c={shade('#6a4628', k)} ink={0.08} /><IB p={[-2.3, 0.45, 0]} s={[0.6, 0.6, 0.8]} c={shade('#6a4628', k)} ink={0.08} />
  {mast && <ICyl p={[0, 2.4, 0]} r0={0.07} h={4.0} c={shade('#5a3c22', k)} seg={6} ink={0.05} />}
  {!mast ? null : sail ? <><mesh position={[0.05, 2.7, 0]} rotation={[0, 0.15 + Math.sin(f * 0.04 + i) * 0.08, 0]}><planeGeometry args={[2.6, 2.9]} /><meshBasicMaterial color={shade('#f4ead0', k)} side={THREE.DoubleSide} toneMapped={false} /></mesh>
    <mesh position={[0.05, 2.7, 0.04]} rotation={[0, 0.15, 0]} scale={[1.05, 1.04, 1]}><planeGeometry args={[2.6, 2.9]} /><meshBasicMaterial color="#160e08" side={THREE.DoubleSide} /></mesh></>
    : !yard ? null : <mesh position={[0, 3.6, 0]} rotation={[0, 0, Math.PI / 2 - 0.12]}><cylinderGeometry args={[0.11, 0.11, 2.6, 8]} /><meshStandardMaterial color={shade('#e8dcc0', k)} roughness={1} /></mesh>}</group>;

// ---------- shore: the fish-salting spot ----------
export const Shore: React.FC<{f: number; lf: number; o?: GalO}> = ({f, lf, o = {}}) => {
  const tip = gk(o.tip, lf, 0) as number, spill = gk(o.spill, lf, 0) as number;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 22]} receiveShadow><planeGeometry args={[240, 64]} /><meshStandardMaterial map={sandT('#dcc694', [44, 12])} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -9.2]}><planeGeometry args={[240, 2.2]} /><meshStandardMaterial color="#b89c70" roughness={0.6} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 1.6]} receiveShadow><planeGeometry args={[240, 1.7]} /><meshStandardMaterial map={T.plaster('#b9976a', [60, 1])} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -112]}><planeGeometry args={[520, 206]} /><meshStandardMaterial color="#4a8fc4" roughness={0.18} metalness={0.2} emissive="#2a5e94" emissiveIntensity={0.45} /></mesh>
    {Array.from({length: 80}).map((_, i) => <mesh key={'w' + i} rotation={[-Math.PI / 2, 0, 0]} position={[-110 + ((rnd(i + 40) * 220 + f * (0.02 + rnd(i) * 0.03)) % 220), 0.0, -11 - rnd(i + 80) * 110]}><planeGeometry args={[1.4 + rnd(i + 5) * 4, 0.09 + rnd(i) * 0.08]} /><meshBasicMaterial color="#ffe6c6" transparent opacity={0.6} toneMapped={false} /></mesh>)}
    {[0, 1, 2].map((i) => <mesh key={'fm' + i} rotation={[-Math.PI / 2, 0, 0]} position={[Math.sin(f * 0.02 + i * 2) * 0.6, 0.016, -9.6 - i * 0.5 + Math.sin(f * 0.05 + i) * 0.25]}><planeGeometry args={[240, 0.12]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.5 - i * 0.12} toneMapped={false} /></mesh>)}
    {[[-150, -190, 90, 24], [-40, -210, 110, 30], [70, -200, 100, 26], [170, -190, 90, 22], [0, -230, 160, 20]].map(([x, z, w, h], i) => <mesh key={'fh' + i} position={[x, -h * 0.3, z]} scale={[w, h, w * 0.5]}><sphereGeometry args={[1, 18, 10]} /><meshBasicMaterial color={['#b79ab4', '#c4a4b4', '#b494b0'][i % 3]} fog={false} /></mesh>)}
    <sprite position={[30, 20, -170]} scale={[150, 150, 1]}><spriteMaterial map={glow()} color="#ffd0a0" transparent opacity={0.6} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
    {[[-15, 0, -40, 1.1, 0.3], [9, 0, -62, 1.2, -0.2], [27, 0, -34, 1.0, 0.5], [-34, 0, -78, 1.3, 0.1]].map(([x, y, z, s, r], i) => <SBoat key={'bt' + i} p={[x, y, z]} f={f} i={i} s={s} r={r} />)}
    {/* the boat pulled up on the sand, a hut and store jars, rocks */}
    <SBoat p={[3.9, 0.05, -6.6]} f={f} i={5} s={0.82} r={0.5} sail={false} still />
    <House p={[-10.5, 0, -3.5]} w={4.4} h={3.2} d={4} r={0.5} seed={1} f={f} /><House p={[11, 0, -1]} w={4} h={3.0} d={4} r={-0.6} seed={3} f={f} />
    {[[-5.6, -1.2, 0.5], [5.8, -4.2, 0.45], [-7, 3.4, 0.4], [6.4, 3.2, 0.5], [-3.9, -8.2, 0.4], [1.2, -8.4, 0.3]].map(([x, z, k], i) => <Rk key={'rk' + i} p={[x, 0.18 * k, z]} s={[0.9 * k, 0.5 * k, 0.7 * k]} c={['#c8b696', '#bcaa8a', '#d2c0a0'][i % 3]} r={i * 1.3} />)}
    <Olive p={[-7.4, 0, -6.4]} s={1.05} f={f} i={1} /><Olive p={[8.2, 0, -7.6]} s={1.15} f={f} i={2} />
    {/* drying racks hung with split fish */}
    {[-4.4, -1.4].map((x, i) => <group key={'pst' + i}><ICyl p={[x - 0.14, 0.95, -6.3]} r0={0.045} h={1.9} c="#6a4a2c" seg={6} /><ICyl p={[x + 0.14, 0.95, -6.3]} r0={0.045} h={1.9} c="#6a4a2c" seg={6} /></group>)}
    {[1.72, 1.2].map((y, r) => <group key={'pole' + r}><mesh position={[-2.9, y, -6.3]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.03, 0.03, 3.3, 6]} /><meshStandardMaterial color="#5a3c22" /></mesh>
      {Array.from({length: 9}).map((_, i) => <Fish key={i} p={[-4.2 + i * 0.33, y - 0.2, -6.3]} r={[0, 0.3, Math.PI / 2 + Math.sin(f * 0.05 + i + r) * 0.05]} s={0.9} />)}</group>)}
    {/* the salting spot: the white mound, the SALT jar, baskets of fish layered with salt, the board */}
    <SaltPile p={[-1.5, 0.21, -1.9]} />
    <GJar p={[-0.35, 0, -1.5]} label="SALT" s={1.15} />
    {[[-2.5, -3.9, 1.1], [-1.55, -4.0, 1.2], [-0.6, -3.85, 1.1], [0.5, -3.4, 1.25], [1.4, -3.9, 1.05]].map(([x, z, s], i) => <GBasket key={'bk' + i} p={[x, 0, z]} s={s} fill={i === 3 ? 'salt' : 'fish'} c={i % 2 ? '#b98f52' : '#a98248'} />)}
    <GBasket p={[-3.3, 0, -3.1]} s={0.95} c="#a98248" /><GBasket p={[-3.25, 0.34, -3.1]} s={0.95} />
    <Sign p={[-0.9, 1.5, -5.0]} w={1.7} h={0.44} text="SALTED FISH" kind="wood" r={0} />
    <IB p={[1.9, 0.25, -2.3]} s={[0.9, 0.5, 0.6]} c="#ffffff" map={T.wood('#7a5232')} ink={0.03} />
    {[0, 1, 2].map((i) => <Fish key={'tf' + i} p={[1.7 + i * 0.2, 0.54, -2.3 + (i - 1) * 0.12]} r={[0, 0.5 + i * 0.4, 0]} />)}
    {/* the salt gone tasteless: a second jar by the path, tipped out and walked over */}
    <group position={[2.1, 0, 0.2]} rotation={[tip * 1.75, 0, 0]}><GJar p={[0, 0, 0]} c="#9a8068" s={1.05} /></group>
    {tip > 0.55 && spill < 0.98 && <Grains p={[2.1, 0.34, 0.92]} drop={0.33} lf={lf} c="#a9a6a0" n={34} w={0.1} />}
    {spill > 0 && Array.from({length: 46}).map((_, i) => { const a = i * 2.39996, r = Math.sqrt(i / 46) * 0.85 * (0.35 + 0.65 * spill); return <mesh key={'gs' + i} position={[2.1 + Math.cos(a) * r * 1.15, 0.02 + (i % 3) * 0.002, 1.45 + Math.sin(a) * r * 0.55]} rotation={[-Math.PI / 2, 0, i]} scale={Math.min(1, spill * 1.6)}><circleGeometry args={[0.06 + rnd(i) * 0.07, 7]} /><meshStandardMaterial color={['#a8a49c', '#989288', '#b4b0a8'][i % 3]} roughness={1} /></mesh>; })}
  </>;
};

// ---------- house: one room, one lamp ----------
const LampStand: React.FC<{p: V3; k?: number}> = ({p, k = 1}) => <group position={p}>
  <ICyl p={[0, 0.05, 0]} r0={0.2} r1={0.15} h={0.1} c={shade('#b8a888', k)} /><ICyl p={[0, 0.6, 0]} r0={0.045} r1={0.035} h={1.02} c={shade('#7a5232', k)} seg={8} />
  <ICyl p={[0, 1.13, 0]} r0={0.07} r1={0.15} h={0.07} c={shade('#8a6238', k)} /></group>;
// a clay oil lamp with a flame you can read from across the room; `lit` 0..1 is the flame, `open` 0..1 how much of its light gets out
export const OilLamp: React.FC<{p: V3; f: number; lit?: number; open?: number; power?: number; b?: boolean}> = ({p, f, lit = 1, open = 1, power = 1, b}) => { const fl = 1 + 0.12 * Math.sin(f * 0.9) + 0.08 * Math.sin(f * 2.1) + 0.05 * Math.sin(f * 3.7);
  return <group position={p}>
    {b ? <>{/* macro model (s14a): a flat round Herodian lamp: low body, raised rim round the filling hole, a long nozzle, a ring handle */}
      <ICyl p={[-0.02, 0.034, 0]} r0={0.07} r1={0.088} h={0.036} c="#8a4c2a" seg={18} ink={0.016} /><ICyl p={[-0.02, 0.06, 0]} r0={0.088} r1={0.06} h={0.018} c="#96552f" seg={18} ink={0.012} />
      <mesh position={[-0.02, 0.072, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.03, 0.008, 6, 16]} /><meshStandardMaterial color="#6e3a20" roughness={0.9} /></mesh>
      <mesh position={[-0.02, 0.0705, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.026, 14]} /><meshBasicMaterial color="#2a140c" /></mesh>
      <IB p={[0.1, 0.045, 0]} s={[0.13, 0.03, 0.05]} c="#8a4c2a" ink={0.014} /><IB p={[0.165, 0.05, 0]} s={[0.03, 0.036, 0.058]} c="#7a4024" ink={0.012} />
      <mesh position={[0.165, 0.0695, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.012, 10]} /><meshBasicMaterial color="#1a0c08" /></mesh>
      <mesh position={[-0.125, 0.05, 0]}><torusGeometry args={[0.03, 0.01, 6, 14]} /><meshStandardMaterial color="#6e3a20" roughness={0.9} /></mesh>
      <mesh position={[-0.125, 0.05, 0]} material={INK}><torusGeometry args={[0.03, 0.016, 6, 14]} /></mesh></> : <>
    <Bl p={[-0.01, 0.05, 0]} s={[0.078, 0.052, 0.074]} c="#7e4526" ink={0.014} seg={12} />
    <mesh position={[-0.01, 0.097, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.016, 0.034, 12]} /><meshBasicMaterial color="#5a2e1a" /></mesh>
    <mesh position={[0.105, 0.05, 0]} rotation={[0, 0, Math.PI / 2 - 0.3]}><cylinderGeometry args={[0.017, 0.03, 0.11, 8]} /><meshStandardMaterial color="#6e3a20" roughness={0.9} /></mesh>
    <mesh position={[0.105, 0.05, 0]} rotation={[0, 0, Math.PI / 2 - 0.3]} material={INK}><cylinderGeometry args={[0.026, 0.04, 0.12, 8]} /></mesh></>}
    {lit > 0.02 && <group position={[0.155, 0.08, 0]} scale={lit}>
      <mesh position={[0, 0.05 * fl, 0]} scale={[1, fl, 1]}><coneGeometry args={[0.02, 0.11, 7]} /><meshBasicMaterial color="#ff9a28" toneMapped={false} /></mesh>
      <mesh position={[0, 0.036 * fl, 0]} scale={[0.55, fl * 0.7, 0.55]}><coneGeometry args={[0.02, 0.11, 7]} /><meshBasicMaterial color="#fff6c8" toneMapped={false} /></mesh>
      {open > 0.05 && <><sprite position={[0, 0.05, 0]} scale={[0.42 * fl, 0.42 * fl, 1]}><spriteMaterial map={glow()} color="#ffc060" transparent opacity={0.8 * open} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
        <sprite position={[0, 0.05, 0]} scale={[1.7 * fl, 1.7 * fl, 1]}><spriteMaterial map={glow()} color="#ff9a40" transparent opacity={0.22 * open} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite></>}
    </group>}
    <pointLight position={[0.155, 0.45, 0.25]} color="#ffb060" intensity={2.2 * power * lit * open * fl} distance={7} decay={1.5} />
  </group>; };
export const GHouse: React.FC<{f: number; lf: number; o?: GalO}> = ({f, lf, o = {}}) => {
  const {camera} = useThree();
  const lv = gk(o.lv, lf, 1) as number, lit = gk(o.lit, lf, 1) as number, cover = gk(o.cover, lf, 0) as number, sky = gk(o.sky, lf, 0) as number;
  const lamp = gk(o.lamp, lf, [0.85, 1.165, -0.9]) as V3, bask = gk(o.basket, lf, [-1.35, 0, -0.45]) as V3, bread = o.bread ? gk(o.bread, lf) as V3 : null;
  const outside = camera.position.z < -2.35;
  const k = 0.1 + 0.9 * lv, wall = shade('#e4cfa6', k), wallD = shade('#cfb88c', k), OE = outside ? '#b89060' : undefined, OI = outside ? 0.55 : 0, X = 2.6, ZB = -2.2, ZF = 2.4, H = 2.5, cz = (ZB + ZF) / 2, dz = ZF - ZB;
  const pl = T.plaster('#e6d4b0', [2, 1]);
  // back wall pieces: [x0, x1, y0, y1] around the door (x -1.75..-0.85, to 1.95) and the window (x 0.55..1.15, y 1.25..1.85)
  const BW: [number, number, number, number][] = [[-X - 0.15, -1.75, 0, H], [-1.75, -0.85, 1.95, H], [-0.85, 0.55, 0, H], [0.55, 1.15, 0, 1.25], [0.55, 1.15, 1.85, H], [1.15, X + 0.15, 0, H]];
  return <>
    {/* the yard outside, the evening sky behind the door and the window, neighbours' houses */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[160, 160]} /><meshStandardMaterial map={sandT('#c9ab7c', [40, 40])} roughness={1} /></mesh>
    <mesh position={[0, 22, -44]}><planeGeometry args={[260, 70]} /><meshBasicMaterial map={ctex('dusksky', 8, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#2a2a70'); q.addColorStop(0.5, '#9a5080'); q.addColorStop(0.8, '#f08a5a'); q.addColorStop(1, '#ffc27a'); g.fillStyle = q; g.fillRect(0, 0, w, h); })} fog={false} toneMapped={false} /></mesh>
    {[[-7, -15, 4.4, 0.2], [1.5, -19, 5, -0.1], [9, -14, 4.2, 0.3], [-15, -20, 5, 0], [16, -22, 5, -0.2]].map(([x, z, w, r], i) => <House key={'nh' + i} p={[x, 0, z]} w={w} h={3.2 + (i % 2) * 0.9} d={w} r={r} seed={i + 1} f={f} lit={i % 2 === 0} />)}
    {outside && <>{[[-6.5, 3.5, 4.4, 2.9], [7.2, 2.8, 4.6, 3.0], [-9.5, -3, 4, -1.2], [9.8, -4.5, 4.2, 1.3]].map(([x, z, w, r], i) => <House key={'oh' + i} p={[x, 0, z]} w={w} h={3.3 + (i % 2) * 0.7} d={w} r={r} seed={i + 2} f={f} lit={i === 1} />)}
      <Olive p={[4.6, 0, -4.4]} s={1.0} f={f} i={3} k={0.8} /><GJar p={[1.9, 0, -2.75]} s={1.2} c="#a8683a" /><GJar p={[2.35, 0, -2.9]} s={0.9} c="#b8744a" />
      <IB p={[-2.3, 0.22, -2.75]} s={[0.9, 0.44, 0.4]} c="#d8c49a" map={T.ashlar('#d8c49a')} ink={0.03} /></>}
    {sky > 0 && [[...(o.skyP ?? [0, 30, 46]), 1], [0, 26, -42, 0.8]].map(([x, y, z, m], i) => <group key={'sg' + i}><sprite position={[x, y, z]} scale={[90, 90, 1]}><spriteMaterial map={glow()} color="#fff0c8" transparent opacity={Math.min(1, 0.75 * sky * m)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[x, y, z]} scale={[36, 36, 1]}><spriteMaterial map={glow()} color="#ffffff" transparent opacity={Math.min(1, 0.4 * sky * m)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite></group>)}
    {/* floor, walls, ceiling with beams, flat roof with a parapet */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, cz]} receiveShadow><planeGeometry args={[2 * X, dz]} /><meshStandardMaterial map={sandT('#c2a074', [3, 3])} color={shade('#ffffff', k)} roughness={1} /></mesh>
    {BW.map(([x0, x1, y0, y1], i) => <IB key={'bw' + i} p={[(x0 + x1) / 2, (y0 + y1) / 2, ZB]} s={[x1 - x0, y1 - y0, 0.3]} c={outside ? '#ecdab4' : wall} map={pl} ink={0.02} e={OE} ei={OI} />)}
    <IB p={[-X, H / 2, cz]} s={[0.3, H, dz + 0.3]} c={outside ? '#e2d0aa' : wallD} map={pl} ink={0.02} e={OE} ei={OI} /><IB p={[X, H / 2, cz]} s={[0.3, H, dz + 0.3]} c={outside ? '#e2d0aa' : wallD} map={pl} ink={0.02} e={OE} ei={OI} />
    {outside && <IB p={[0, H / 2, ZF]} s={[2 * X + 0.3, H, 0.3]} c={shade('#f2deb6', 0.9)} map={pl} ink={0.02} e="#ff9a48" ei={0.35 * lv} />}
    <IB p={[0, H + 0.1, cz]} s={[2 * X + 0.5, 0.2, dz + 0.5]} c={outside ? '#dcc8a0' : shade('#cdb68c', k)} map={pl} ink={0.03} e={OE} ei={OI} />
    {outside && <>{[[0, ZB - 0.2, 2 * X + 0.7, 0.16], [0, ZF + 0.2, 2 * X + 0.7, 0.16]].map(([x, z, w, d], i) => <IB key={'pp' + i} p={[x, H + 0.4, z]} s={[w, 0.45, d]} c="#e6d4ae" map={pl} ink={0.03} e="#b89060" ei={0.55} />)}
      {[-X - 0.2, X + 0.2].map((x) => <IB key={x} p={[x, H + 0.4, cz]} s={[0.16, 0.45, dz + 0.5]} c="#e0cea8" map={pl} ink={0.03} e="#b89060" ei={0.55} />)}</>}
    {[-1.4, -0.5, 0.4, 1.3, 2.1].map((z) => <mesh key={'bm' + z} position={[0, H - 0.09, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.075, 0.075, 2 * X, 7]} /><meshStandardMaterial color={shade('#6a4a2c', k)} roughness={1} /></mesh>)}
    {/* door frame and the open door leaf, window ledge and shutter, a wall niche with small jars */}
    <IB p={[-1.3, 2.0, ZB - 0.02]} s={[1.14, 0.14, 0.38]} c={outside ? '#7a5232' : shade('#7a5232', k)} ink={0.02} />
    <IB p={[-1.82, 0.97, ZB + 0.58]} s={[0.07, 1.9, 0.86]} c={shade('#ffffff', k)} map={T.wood('#6a4428')} ink={0.03} />
    <IB p={[0.85, 1.22, ZB]} s={[0.74, 0.07, 0.42]} c={outside ? '#b8a888' : shade('#b8a888', k)} ink={0.02} />
    <IB p={[1.28, 1.55, ZB - 0.19]} s={[0.26, 0.62, 0.05]} c={outside ? '#6a4428' : shade('#6a4428', k)} ink={0.02} />
    <IB p={[-0.15, 1.5, ZB + 0.13]} s={[0.62, 0.42, 0.06]} c={shade('#a88c62', k)} ink={0.02} />
    {[-0.3, -0.02].map((x, i) => <group key={'nj' + i} position={[x, 1.33, ZB + 0.2]} scale={0.42}><Bl p={[0, 0.25, 0]} s={[0.2, 0.25, 0.2]} c={shade(i ? '#a8683a' : '#b8744a', k)} /><ICyl p={[0, 0.52, 0]} r0={0.08} r1={0.1} h={0.12} c={shade('#a0643a', k)} /></group>)}
    <IB p={[-0.15, 1.3, ZB + 0.2]} s={[0.66, 0.05, 0.2]} c={shade('#8a6238', k)} ink={0.02} />
    {/* furniture: low table, lampstand, bed mat with a blanket, water jar, grinding stone, a peg with a cloak */}
    <IB p={[-0.35, 0.56, -0.6]} s={[0.86, 0.07, 0.5]} c={shade('#ffffff', k)} map={T.wood('#8a6238')} ink={0.03} />
    {[[-0.7, -0.78], [0, -0.78], [-0.7, -0.42], [0, -0.42]].map(([x, z], i) => <ICyl key={'tl' + i} p={[x, 0.27, z]} r0={0.035} h={0.54} c={shade('#6a4a2c', k)} seg={6} />)}
    {o.loaves !== false && <><Loaf p={[-0.6, 0.63, -0.52]} k={k} /><Loaf p={[-0.52, 0.67, -0.6]} k={k} /><Bl p={[-0.08, 0.66, -0.52]} s={[0.07, 0.07, 0.07]} c={shade('#a8683a', k)} ink={0.014} /></>}
    <LampStand p={[0.85, 0, -0.9]} k={k} />
    <IB p={[-1.75, 0.05, 0.9]} s={[1.1, 0.1, 2.0]} c={shade('#c8a868', k)} map={weaveT('#c8a868')} ink={0.03} />
    <IB p={[-1.75, 0.13, 1.2]} s={[1.0, 0.08, 1.2]} c={shade('#a8483a', k)} ink={0.03} /><Bl p={[-1.75, 0.2, 0.1]} s={[0.36, 0.11, 0.18]} c={shade('#e8dcc0', k)} />
    <group position={[2.05, 0, -1.6]} scale={1.7}><Bl p={[0, 0.27, 0]} s={[0.21, 0.27, 0.21]} c={shade('#b8744a', k)} seg={16} /><ICyl p={[0, 0.56, 0]} r0={0.085} r1={0.115} h={0.14} c={shade('#a8683a', k)} /></group>
    <ICyl p={[1.95, 0.1, 0.5]} r0={0.3} h={0.2} c={shade('#9a9488', k)} /><ICyl p={[1.95, 0.25, 0.5]} r0={0.24} h={0.12} c={shade('#aaa498', k)} />
    <Bl p={[2.36, 1.35, 0.2]} s={[0.07, 0.42, 0.26]} c={shade('#5a7a9a', k)} />
    {/* the basket, the lamp, the bread */}
    <GBasket p={bask} inv glowK={cover * lit} k={0.25 + 0.75 * k} s={1.05} />
    {cover > 0.5 && lit > 0.5 && <sprite position={[bask[0], bask[1] + 0.2, bask[2] + 0.05]} scale={[1.5, 1.5, 1]}><spriteMaterial map={glow()} color="#ff8a30" transparent opacity={0.3} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>}
    <OilLamp p={lamp} f={f} lit={lit} open={1 - cover} power={0.35 + 0.65 * lv} b={o.lampB} />
    <pointLight position={[lamp[0], lamp[1] + 0.9, lamp[2] + 1.2]} color="#ffb870" intensity={5.5 * lv * lit * (1 - cover)} distance={10} decay={1.2} />
    {bread && <Loaf p={bread} s={1.25} />}
  </>;
};

// ---------- hilltown: a city set on a hill, at night ----------
export const HillTown: React.FC<{f: number; lf: number; o?: GalO}> = ({f, lf, o = {}}) => {
  const lit = gk(o.town, lf, 1) as number;
  const town = useMemo(() => { const hs: {x: number; y: number; z: number; w: number; h: number; c: string; win: {x: number; y: number; n: number}[]}[] = []; let n = 0;
    [6, 6, 5, 5, 4, 3, 2].forEach((cnt, r) => { for (let i = 0; i < cnt; i++) { const w = 2.3 + rnd(r * 9 + i) * 0.8, h = 2.0 + rnd(r * 7 + i + 3) * 0.8, x = (i - (cnt - 1) / 2) * (3.5 - r * 0.1) + (rnd(r * 5 + i + 1) - 0.5) * 0.7 + (r % 2 ? 0.5 : -0.4);
        const win = (rnd(r * 3 + i + 2) > 0.45 ? [-0.5, 0.45] : [0.4]).map((wx) => ({x: wx * w * 0.5, y: h * 0.62, n: n++}));
        hs.push({x, y: 0.7 + r * 1.85, z: -20 - r * 3.1, w, h, c: ['#8f93b8', '#9a9cc0', '#8488ae', '#a2a2c2'][(r + i) % 4], win}); } });
    const ord = Array.from({length: n}).map((_, i) => i).sort((a, b) => rnd(a * 3.7 + 5) - rnd(b * 3.7 + 5)); const rank: number[] = []; ord.forEach((w, i) => { rank[w] = i; });
    return {hs, n, rank}; }, []);
  const on = (n: number) => town.rank[n] < lit * town.n;
  const nOn = Math.min(1, lit * 1.05);
  return <>
    {/* the dark lake, the near shore, the hill with its terraces */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -40]}><planeGeometry args={[400, 90]} /><meshStandardMaterial map={waterT([40, 9])} roughness={0.25} metalness={0.3} emissive="#141c48" emissiveIntensity={0.7} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 28]} receiveShadow><planeGeometry args={[400, 50]} /><meshStandardMaterial map={sandT('#6e6a8a', [50, 8])} roughness={1} /></mesh>
    {Array.from({length: 40}).map((_, i) => <mesh key={'w' + i} rotation={[-Math.PI / 2, 0, 0]} position={[-40 + ((rnd(i + 40) * 80 + f * (0.012 + rnd(i) * 0.02)) % 80), 0.0, 2 - rnd(i + 80) * 18]}><planeGeometry args={[0.8 + rnd(i + 5) * 2.4, 0.05 + rnd(i) * 0.05]} /><meshBasicMaterial color="#9aa8ee" transparent opacity={0.35} toneMapped={false} /></mesh>)}
    <mesh position={[0, -3, -45]} scale={[38, 13, 16]}><sphereGeometry args={[1, 26, 14]} /><meshStandardMaterial color="#2c3458" roughness={1} /></mesh>
    {[[-70, -70, 60, 16], [74, -76, 66, 18], [0, -110, 120, 14]].map(([x, z, w, h], i) => <mesh key={'fh' + i} position={[x, -h * 0.3, z]} scale={[w, h, w * 0.5]}><sphereGeometry args={[1, 18, 10]} /><meshBasicMaterial color={['#232a58', '#1e2550', '#283062'][i]} fog={false} /></mesh>)}
    {[6, 6, 5, 5, 4, 3, 2].map((cnt, r) => <IB key={'tr' + r} p={[r % 2 ? 0.5 : -0.4, 0.7 + r * 1.85 - 1.0, -20 - r * 3.1 - 0.2]} s={[cnt * (3.5 - r * 0.1) + 2.4, 2.0, 3.6]} c="#565a80" map={T.ashlar('#7a7ea4', [cnt, 1])} ink={0.06} />)}
    <IB p={[0, 0.2, -17.6]} s={[26, 0.4, 1.6]} c="#6a6a8c" ink={0.05} />
    {[-9, -3.5, 2.5, 8].map((x, i) => <SBoat key={'sb' + i} p={[x, 0.02, -15.8 + (i % 2) * 0.5]} f={f} i={i} s={0.42} r={0.2 * i} sail={false} k={0.55} yard={false} />)}
    {/* the houses: flat roofs, doors, small windows that light up one by one */}
    {town.hs.map((h, i) => <group key={'h' + i} position={[h.x, h.y, h.z]}>
      <IB p={[0, h.h / 2, 0]} s={[h.w, h.h, 2.6]} c={h.c} map={T.plaster('#d8d4e4')} ink={0.05} />
      <IB p={[0, h.h + 0.1, 0]} s={[h.w + 0.16, 0.22, 2.76]} c={shade(h.c, 0.86)} ink={0.04} />
      <mesh position={[-h.w * 0.12 * (i % 2 ? 1 : -1), 0.55, 1.31]}><planeGeometry args={[0.5, 1.1]} /><meshBasicMaterial color="#2a1c1a" /></mesh>
      {h.win.map((w) => { const lt = on(w.n), fl = 0.9 + 0.1 * Math.sin(f * 0.31 + w.n * 1.7); return <group key={w.n} position={[w.x, w.y, 1.31]}>
        <mesh><planeGeometry args={[0.5, 0.58]} /><meshBasicMaterial color={lt ? '#ffca72' : '#161228'} toneMapped={false} /></mesh>
        <mesh position={[0, 0, -0.004]}><planeGeometry args={[0.6, 0.68]} /><meshBasicMaterial color="#160e08" /></mesh>
        {lt && <sprite position={[0, 0, 0.1]} scale={[2.3 * fl, 2.3 * fl, 1]}><spriteMaterial map={glow()} color="#ffa648" transparent opacity={0.62} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>}</group>; })}
    </group>)}
    {[[-6, 3, -19], [6, 4, -20], [0, 7, -25], [-3, 11, -31], [3, 13, -35]].map(([x, y, z], i) => <pointLight key={'pl' + i} position={[x, y, z + 3]} color="#ffa050" intensity={55 * nOn} distance={16} decay={1.5} />)}
    {/* the town's lights lying on the water */}
    {Array.from({length: 26}).map((_, i) => <mesh key={'rf' + i} rotation={[-Math.PI / 2, 0, 0]} position={[-11 + rnd(i + 300) * 22 + Math.sin(f * 0.04 + i) * 0.1, 0.004, -15.5 + rnd(i + 330) * 12]}><planeGeometry args={[0.5 + rnd(i) * 1.3, 0.07]} /><meshBasicMaterial color="#ffb45a" transparent opacity={(0.25 + 0.3 * Math.abs(Math.sin(f * 0.07 + i))) * (rnd(i + 360) < lit ? 1 : 0)} toneMapped={false} depthWrite={false} /></mesh>)}
    {Array.from({length: 26}).map((_, i) => <sprite key={'st' + i} position={[-60 + rnd(i + 500) * 120, 24 + rnd(i + 530) * 40, -120]} scale={[1.6 + rnd(i) * 1.6, 1.6 + rnd(i) * 1.6, 1]}><spriteMaterial map={glow()} color="#eef2ff" transparent opacity={0.5 + 0.4 * Math.abs(Math.sin(f * 0.05 + i))} depthWrite={false} fog={false} toneMapped={false} /></sprite>)}
    {/* a boat out on the water (the watcher stands in it) */}
    {o.boat !== false && <SBoat p={[-0.9, -0.12, -3.2]} f={0} i={0} s={0.62} r={0.25} sail={false} k={0.7} still mast={false} />}
    {/* the near shore: one house whose window shows the lamp on its stand */}
    {o.nearLamp && <group position={[2.3, 0, 5.2]}>
      <IB p={[0, 1.7, -0.2]} s={[3.2, 3.4, 0.3]} c="#9c98bc" map={T.plaster('#d8d4e4', [2, 1])} ink={0.04} /><IB p={[0, 3.5, -0.2]} s={[3.4, 0.24, 0.5]} c="#8884a8" ink={0.04} />
      <mesh position={[-0.35, 2.1, -0.04]}><planeGeometry args={[0.95, 0.95]} /><meshBasicMaterial color="#ffc06a" toneMapped={false} /></mesh>
      <mesh position={[-0.35, 2.1, -0.045]}><planeGeometry args={[1.09, 1.09]} /><meshBasicMaterial color="#160e08" /></mesh>
      <IB p={[-0.35, 1.58, 0.02]} s={[1.2, 0.09, 0.26]} c="#b8b0c8" ink={0.02} />
      <group position={[-0.5, 1.63, 0.04]} scale={0.34}><LampStand p={[0, 0, 0]} /></group>
      <group position={[-0.5, 2.025, 0.04]} scale={1.15}><OilLamp p={[0, 0, 0]} f={f} lit={1} power={1.2} /></group>
      <GJar p={[1.1, 0, 0.35]} s={1.3} c="#8a6a6a" /><GBasket p={[-1.3, 0, 0.3]} s={1.1} c="#8a7a6a" k={0.8} />
    </group>}
  </>;
};

// ---------- warm: no place, only warm light (a portrait backdrop) ----------
export const WarmBack: React.FC<{f: number}> = ({f}) => <>
  <mesh><sphereGeometry args={[40, 24, 16]} /><meshBasicMaterial side={THREE.BackSide} fog={false} toneMapped={false} map={ctex('warmback', 8, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#f6c98a'); q.addColorStop(0.42, '#ffe9bc'); q.addColorStop(0.62, '#f8c888'); q.addColorStop(1, '#b8682e'); g.fillStyle = q; g.fillRect(0, 0, w, h); }, [1, 1])} /></mesh>
  <sprite position={[0, 1.9, -6]} scale={[11 + Math.sin(f * 0.04) * 0.5, 11 + Math.sin(f * 0.04) * 0.5, 1]}><spriteMaterial map={glow()} color="#fff6dc" transparent opacity={0.75} depthWrite={false} fog={false} toneMapped={false} /></sprite>
  {Array.from({length: 22}).map((_, i) => <mesh key={i} position={[(rnd(i) - 0.5) * 5, 0.6 + ((rnd(i + 3) * 2.6 + f * 0.004 * (1 + rnd(i))) % 2.6), -1.5 - rnd(i + 5) * 2.5]}><sphereGeometry args={[0.012 + rnd(i + 7) * 0.012, 6, 5]} /><meshBasicMaterial color="#fff8e0" transparent opacity={0.7} toneMapped={false} /></mesh>)}
</>;

// ---------- props that can dress any set (used on the q100 hillside) ----------
const CLOAKS: [number, number, string, number][] = [[-1.95, -12.75, '#a8483a', 0], [2.45, -10.5, '#5a7a9a', 1], [-3.45, -8.7, '#c8a85a', 0], [-1.6, -10.3, '#8a6a9a', 2], [3.9, -8.5, '#b86a52', 1], [-1.65, -7.25, '#5a8a6a', 2],
  [1.75, -7.2, '#c88a4a', 0], [-0.05, -5.9, '#a8584a', 1], [2.75, -5.8, '#6a7a9a', 2], [-3.9, -6.1, '#b8a070', 0], [0.05, -7.45, '#d0b890', 3], [-4.1, -10.6, '#7a5a8a', 3]];
export const GalProps: React.FC<{o: GalO; f: number; lf: number}> = ({o, f, lf}) => { const {camera} = useThree(); return <>
  {o.dress && <>
    {CLOAKS.map(([x, z, c, t], i) => { const y = hillY(x, z); return t === 0 ? <group key={'ck' + i} position={[x, y + 0.02, z]} rotation={[-0.17, i, 0]}><Bl p={[0, 0.05, 0]} s={[0.42, 0.06, 0.3]} c={c} ink={0.02} /><Bl p={[0.12, 0.1, 0.05]} s={[0.2, 0.05, 0.16]} c={shade(c, 0.82)} ink={0.02} /></group>
      : t === 1 ? <group key={'ck' + i} position={[x, y, z]} rotation={[0, i * 1.1, 0]}><Bl p={[0, 0.16, 0]} s={[0.27, 0.18, 0.21]} c={c} /><mesh position={[0, 0.17, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.2, 0.018, 6, 16]} /><meshStandardMaterial color="#5a3a22" roughness={1} /></mesh><Bl p={[0, 0.36, 0]} s={[0.06, 0.05, 0.06]} c="#5a3a22" ink={0.01} /></group>
      : t === 2 ? <group key={'ck' + i} position={[x, y, z]}><GJar p={[0, 0, 0]} s={0.62} c={i % 2 ? '#b8744a' : '#a8683a'} /><Bl p={[0.3, 0.07, 0.1]} s={[0.24, 0.07, 0.2]} c={c} ink={0.02} /></group>
      : <group key={'ck' + i} position={[x, y + 0.05, z]} rotation={[0, 0.6 + i, 0]}><mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.022, 0.028, 1.4, 6]} /><meshStandardMaterial color="#7a4b2a" /></mesh><Bl p={[0.2, 0.03, 0.25]} s={[0.3, 0.05, 0.22]} c={c} ink={0.02} /></group>; })}
    {/* low field walls of piled stones on both sides, more rocks, olive trees close to the listeners */}
    {[[-7.9, -4.6, -10.4], [4.5, 7.6, -7.6], [-8.4, -5.4, -4.6]].map(([x0, x1, z], w) => Array.from({length: Math.round((x1 - x0) / 0.5)}).map((_, i) => { const x = x0 + i * 0.5; return <Rk key={'wl' + w + '_' + i} p={[x, hillY(x, z) + 0.2 + (i % 2) * 0.05, z + (rnd(i + w) - 0.5) * 0.15]} s={[0.3, 0.26 + rnd(i * 3 + w) * 0.1, 0.24]} c={['#c8b696', '#b8a686', '#d2c0a0'][(i + w) % 3]} r={i * 1.7} />; }))}
    {[[-4.35, -12.0, 0.5], [4.2, -12.6, 0.55], [-1.0, -3.9, 0.35], [4.3, -5.3, 0.4], [-2.7, -13.6, 0.3], [2.6, -13.9, 0.32], [1.9, -15.6, 0.45], [-1.7, -15.9, 0.4]].map(([x, z, k], i) => <Rk key={'dr' + i} p={[x, hillY(x, z) + 0.2 * k, z]} s={[0.9 * k, 0.5 * k, 0.7 * k]} c={['#c8b696', '#bcaa8a', '#d2c0a0'][i % 3]} r={i * 2.1} />)}
    {[[-5.7, -13.4, 1.0], [5.6, -9.0, 0.95], [-5.6, -6.6, 0.9], [4.9, -15.6, 1.05], [-3.6, -18.5, 1.1]].map(([x, z, k], i) => <Olive key={'do' + i} p={[x, hillY(x, z) - 0.05, z]} s={k} f={f} i={i + 20} />)}
  </>}
  {o.jar && (() => { const j = o.jar!, s = j.s ?? 1, lie = j.lie ?? 0, drop = j.drop ?? 0.5; return <group position={j.p}>
    <group position={[0, lie ? 0.21 * s : 0, 0]} rotation={[0, 0, -lie]}><GJar p={[0, lie ? -0.27 * s : 0, 0]} s={s} /></group>
    {j.pour && <><Grains p={[0.45 * s, 0.17 * s, 0.02]} drop={drop} lf={lf} n={44} w={0.1 * s} />
      <Bl p={[0.4 * s, 0.17 * s, 0.02]} s={[0.1 * s, 0.045 * s, 0.07 * s]} c="#ffffff" ink={0} e="#b0b0aa" ei={0.7} />
      <group position={[0.5 * s, 0.17 * s - drop, 0.02]} scale={0.36 * s}><SaltPile p={[0, 0.21, 0]} /></group></>}
  </group>; })()}
  {o.jar && o.jar.label !== false && (() => { const j = o.jar!, s = j.s ?? 1, dx = camera.position.x - j.p[0], dz = camera.position.z - j.p[2], d = Math.hypot(dx, dz) || 1;
    return <Sign p={[j.p[0] + dx / d * 0.235 * s, j.p[1] + (j.lie ? 0.21 : 0.27) * s, j.p[2] + dz / d * 0.235 * s]} w={0.3 * s} h={0.14 * s} text="SALT" kind="clay" />; })()}
  {o.grains?.map((g, i) => <Grains key={'gr' + i} p={g.p} drop={g.drop} lf={lf} c={g.c} n={g.n} w={g.w} />)}
</>; };
