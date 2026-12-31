// RC sets for q106 "Leave Your Gift at the Altar and Go" (Matthew 5:21-26, 31 Dec 2026). Seven new places, all behind new set names,
// with options on `shot.tpl`:
//   altar  : the Court of the Priests side of Herod's temple as a stage: pale limestone paving, the great altar of unhewn whitewashed
//            stone with its four horns and a long RAMP on the south side (Exodus 20:26: no steps), smoke rising (no sacrifice is shown),
//            a low tie-rail with bronze rings at the altar's foot, the north colonnade, the sanctuary facade to the west, the east
//            gate and the Mount of Olives beyond it, a low balustrade on the south (the camera side). x runs west (altar, -12) to
//            east (gate, +27); worshippers stream along x. `lamb` = where the lamb stands (keyframes), `lambLook`, `rope` 0..1 = the
//            rope from its collar to a ring on the rail.
//   door   : a Galilean village lane: a dark basalt house with a wooden doorway (the brother's door), a bench, a water jar, a vine.
//   road   : the dusty road north through dry hills (terrace walls, rocks, cypress and olive).
//   judge  : a town-gate court at dusk: the judge's stone seat on a dais, a heavy iron-bound prison door, a barred window with a
//            stone sill and (coin) ONE small dull bronze coin on it (Matthew 5:26: the last penny; never silver or gold).
//   map    : a parchment map on a table: GALILEE at the top, JERUSALEM at the bottom, a dotted road; `walk` 0..1 colours the dots
//            walked, three small campfires light as the walker passes (an illustration of "days", not a count). mapPos(t) gives the road.
//   tablet : one stone tablet carved with exactly: You shall not murder. `tick` 0..1 = a gold tick BESIDE the stone (never on it).
//            The carving is a fixed texture: it never fades, cracks or moves.
//   study  : a plastered room with an arched window at dusk, a table, a lamp and a parchment (Paul writing a later letter).
// TplTags (any set): `tags` = paper labels fixed to the camera (a corner label that stays put in every shot), `mem` = a soft
// lavender frame for a remembered picture. God the Father is never shown. Nothing modern.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {IB, ICyl, T, Lamp, Fire} from './World';
import {drawLamb} from './Lamb';

type V3 = [number, number, number];
type K<X> = X | [number, X][];
export type TplTag = {t: K<string>; u?: number; v?: number; w?: number; h?: number; kind?: 'paper' | 'stone' | 'clay'};
export type TplO = {tags?: TplTag[]; mem?: boolean; lamb?: K<V3> | false; lambLook?: K<number>; lambS?: number; lambDir?: number; rope?: K<number>; ring?: number;
  walk?: K<number>; tick?: K<number>; coin?: boolean; smoke?: number; /** exec r1: cool = greyer hills and ground on the road at dusk; fill = lift the night in the judge's court (cool fill light, lit sill, visible bars, a glint that crosses the coin) */ cool?: boolean; fill?: number};
export const TPL_SETS = ['altar', 'door', 'road', 'judge', 'map', 'tablet', 'study'];
export type TplSet = 'altar' | 'door' | 'road' | 'judge' | 'map' | 'tablet' | 'study';
export const TPL_FIRES: Record<string, [number, number][]> = {study: [[0.62, -0.1]], judge: [[4.3, -3.0]], map: [[1.45, -0.9]]};

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ez = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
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
const soft = () => ctex('tsoft', 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.35, 'rgba(255,255,255,0.6)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
const pave = (rep: [number, number], base = '#d8caa6') => ctex('tpave' + base, 512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const k = rnd(r * 7 + c * 13 + 5); g.fillStyle = `rgba(${k > 0.5 ? '255,244,214' : '120,96,60'},${0.05 + rnd(r + c * 9) * 0.09})`; g.fillRect(c * 128 + (r % 2) * 64 - 64, r * 128, 128, 128); if (c === 3) g.fillRect(c * 128 + (r % 2) * 64 + 64 - 576, r * 128, 128, 128); }
  g.strokeStyle = 'rgba(104,82,52,0.55)'; g.lineWidth = 3; for (let r = 0; r < 4; r++) { g.beginPath(); g.moveTo(0, r * 128); g.lineTo(w, r * 128); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64 - 64; g.beginPath(); g.moveTo(x, r * 128); g.lineTo(x, r * 128 + 128); g.stroke(); } }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(90,70,40,${0.04 + rnd(i) * 0.07})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 3) * 3, 2); } }, rep);
const basalt = (rep: [number, number]) => ctex('tbasalt', 512, 512, (g, w, h) => { g.fillStyle = '#d9d0bc'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) { let x = -rnd(r) * 50; while (x < w) { const bw = 46 + rnd(r * 31 + x) * 54, k = 0.8 + rnd(x + r * 3) * 0.45; g.fillStyle = `rgb(${Math.round(74 * k)},${Math.round(70 * k)},${Math.round(78 * k)})`;
    g.beginPath(); (g as any).roundRect(x + 4, r * 64 + 4, bw - 8, 56, 9); g.fill(); g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(x + 8, r * 64 + 7, bw - 18, 9); x += bw; } } }, rep);
const dry = (rep: [number, number], base = '#c6ab78') => ctex('tdry' + base, 512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const x = rnd(i) * w, y = rnd(i + 3) * h, r = 20 + rnd(i + 5) * 50; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); const c = ['214,190,138', '176,150,100', '196,178,120', '160,150,96'][i % 4]; q.addColorStop(0, `rgba(${c},0.5)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '96,76,44' : '236,216,170'},${0.15 + rnd(i + 9) * 0.2})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 4) * 4, 2); } }, rep);

const lime = (rep: [number, number], base = '#eadfc8') => ctex('tlime' + base, 512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 4; r++) { let x = -rnd(r + 2) * 90; while (x < w) { const bw = 110 + rnd(r * 17 + x) * 90; g.fillStyle = `rgba(${rnd(x + r) > 0.5 ? '255,248,226' : '150,124,84'},${0.05 + rnd(x * 3 + r) * 0.1})`; g.fillRect(x, r * 128, bw, 128);
    g.strokeStyle = 'rgba(128,100,62,0.5)'; g.lineWidth = 3; g.strokeRect(x, r * 128, bw, 128); g.strokeStyle = 'rgba(255,250,232,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 4, r * 128 + 5); g.lineTo(x + bw - 4, r * 128 + 5); g.stroke(); x += bw; } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(110,86,50,${0.04 + rnd(i) * 0.06})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); } }, rep);
// pale stone that stays pale on its shadow side (a little of its own colour is emitted): box and column, each with an ink shell
const SB: React.FC<{p: V3; s: V3; c?: string; map?: THREE.Texture; r?: number; ink?: number; g?: number}> = ({p, s, c = '#ffffff', map, r = 0, ink = 0.05, g = 0.34}) => <group position={p} rotation={[0, r, 0]}>
  <mesh castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} map={map} roughness={0.95} emissive={map ? '#ffffff' : c} emissiveMap={map} emissiveIntensity={map ? g : g * 0.8} /></mesh>
  {ink > 0 && <mesh material={INK}><boxGeometry args={[s[0] + ink, s[1] + ink, s[2] + ink]} /></mesh>}</group>;
const SC: React.FC<{p: V3; r0: number; r1?: number; h: number; c?: string; seg?: number; ink?: number; g?: number}> = ({p, r0, r1, h, c = '#f1e8d2', seg = 14, ink = 0.05, g = 0.3}) => <group position={p}>
  <mesh castShadow receiveShadow><cylinderGeometry args={[r1 ?? r0, r0, h, seg]} /><meshStandardMaterial color={c} roughness={0.95} emissive={c} emissiveIntensity={g} /></mesh>
  {ink > 0 && <mesh material={INK}><cylinderGeometry args={[(r1 ?? r0) + ink / 2, r0 + ink / 2, h + ink, seg]} /></mesh>}</group>;
const Seg: React.FC<{a: V3; b: V3; r: number; c: string}> = ({a, b, r, c}) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), len = d.length() || 0.001;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), m = va.clone().add(vb).multiplyScalar(0.5);
  return <mesh position={[m.x, m.y, m.z]} quaternion={q} castShadow><cylinderGeometry args={[r, r, len, 6]} /><meshStandardMaterial color={c} roughness={1} /></mesh>; };
const Blob: React.FC<{p: V3; s: V3; c: string; ink?: number; flat?: boolean}> = ({p, s, c, ink = 0.04, flat = true}) => <group position={p}>
  <mesh scale={s} castShadow receiveShadow><sphereGeometry args={[1, 12, 9]} /><meshStandardMaterial color={c} roughness={1} flatShading={flat} /></mesh>
  {ink > 0 && <mesh material={INK} scale={[s[0] + ink, s[1] + ink, s[2] + ink]}><sphereGeometry args={[1, 12, 9]} /></mesh>}</group>;
const RockT: React.FC<{p: V3; s: V3; c?: string; r?: number}> = ({p, s, c = '#b8a482', r = 0}) => <group position={p} rotation={[r * 0.3, r, 0]} scale={s}>
  <mesh castShadow receiveShadow><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color={c} roughness={1} flatShading /></mesh><mesh material={INK} scale={1.045}><dodecahedronGeometry args={[1, 0]} /></mesh></group>;
const Olive: React.FC<{p: V3; s?: number; f: number; i: number; c?: string}> = ({p, s = 1, f, i, c = '#73905a'}) => <group position={p} scale={s}>
  <ICyl p={[0, 0.9, 0]} r0={0.26} r1={0.15} h={1.8} c="#6a5440" seg={7} />
  {[[0, 2.5, 0, 1.25], [-0.95, 2.15, 0.3, 0.85], [1.0, 2.2, -0.2, 0.9], [0.2, 3.1, 0.1, 0.8]].map(([a, b, d, r], j) => <Blob key={j} p={[a + Math.sin(f * 0.03 + j + i) * 0.035, b, d]} s={[r, r * 0.74, r]} c={j % 2 ? c : '#657f4c'} />)}</group>;
const Cypress: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => <group position={p} scale={s}><ICyl p={[0, 0.4, 0]} r0={0.12} h={0.8} c="#5a4632" seg={6} />
  <mesh position={[0, 3.0, 0]} castShadow><coneGeometry args={[0.7, 5.0, 8]} /><meshStandardMaterial color="#3f6a44" roughness={1} flatShading /></mesh><mesh material={INK} position={[0, 3.0, 0]}><coneGeometry args={[0.76, 5.12, 8]} /></mesh></group>;
const FarHill: React.FC<{p: V3; s: V3; c: string; fog?: boolean}> = ({p, s, c, fog = true}) => <mesh position={p} scale={s}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color={c} roughness={1} fog={fog} /></mesh>;

// ---------- the lamb as a standing billboard (the same drawing the cards carry) ----------
const LambB: React.FC<{p: V3; f: number; look?: number; s?: number; dir?: number}> = ({p, f, look = 0, s = 1, dir = 1}) => { const {camera} = useThree();
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = 420; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, [cv]);
  const tc = new THREE.Vector3(camera.position.x - p[0], 0, camera.position.z - p[2]).normalize(), face = tc.z * dir >= 0 ? 1 : -1;
  const g = cv.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 512, 420); drawLamb(g, 256, 400, 300, face, {f, look}); tex.needsUpdate = true;
  const W = 0.853 * s, H = 0.7 * s;
  return <group position={p}>
    {p[1] < 0.06 && <mesh position={[0, 0.012 * s, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}><circleGeometry args={[0.3 * s, 20]} /><meshBasicMaterial color="#2a1a3a" transparent opacity={0.3} depthWrite={false} /></mesh>}
    <mesh position={[0, H / 2 - 0.033 * s, 0]} rotation={[0, Math.atan2(tc.x, tc.z), 0]}><planeGeometry args={[W, H]} /><meshBasicMaterial map={tex} transparent alphaTest={0.04} toneMapped={false} side={THREE.DoubleSide} /></mesh>
  </group>; };

// ---------- altar court ----------
const AX = -12, AT = 3.25; // altar centre x, height of its top
export const RAIL_X = -7.9;
// smoke drawn the way the rest of this world is drawn: inked puffs that rise, swell, drift with the wind and thin out (no flame, no sacrifice shown)
const SMK = new THREE.MeshBasicMaterial({color: '#c9c3c0'}), SMK2 = new THREE.MeshBasicMaterial({color: '#aaa4a2'}), SMKI = new THREE.MeshBasicMaterial({color: '#4a4046', side: THREE.BackSide});
const Smoke: React.FC<{f: number; p: V3; k?: number}> = ({f, p, k = 1}) => <>{Array.from({length: 13}).map((_, i) => { const t = ((f * 0.006 + i / 13) % 1), y = p[1] + t * 15, r = (0.42 + t * 1.5) * k * Math.min(1, t * 9) * (t > 0.78 ? (1 - t) / 0.22 : 1);
  if (r < 0.03) return null; const x = p[0] + Math.sin(i * 2.1 + t * 5) * 0.55 * (0.3 + t) + t * t * 5, z = p[2] + Math.cos(i * 1.3 + t * 4) * 0.4 * (0.3 + t) - t * 1.0;
  return <group key={'smk' + i} position={[x, y, z]}><mesh material={i % 2 ? SMK : SMK2} scale={[r, r * 0.86, r]}><sphereGeometry args={[1, 12, 9]} /></mesh><mesh material={SMKI} scale={[r + 0.06, r * 0.86 + 0.06, r + 0.06]}><sphereGeometry args={[1, 12, 9]} /></mesh>
    <mesh material={i % 2 ? SMK2 : SMK} position={[r * 0.62, r * 0.3, r * 0.2]} scale={r * 0.55}><sphereGeometry args={[1, 10, 8]} /></mesh></group>; })}</>;
const AltarCourt: React.FC<{f: number; lf: number; o: TplO}> = ({f, lf, o}) => {
  const ash = lime([2, 1]), ashW = lime([12, 2]), white = lime([5, 6], '#f6f0e2');
  const ramp = useMemo(() => { const x0 = -1.6, x1 = 1.6, zt = 3.5, zb = 11.5, H = AT; const v = [
    x0, 0, zt, x0, H, zt, x0, 0, zb, x1, 0, zt, x1, 0, zb, x1, H, zt, // two side triangles
    x0, 0, zt, x1, 0, zt, x1, H, zt, x0, 0, zt, x1, H, zt, x0, H, zt, // back
    x0, H, zt, x1, H, zt, x1, 0, zb, x0, H, zt, x1, 0, zb, x0, 0, zb]; // slope
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; }, []);
  const a = Math.atan(AT / 8), SL = Math.hypot(AT, 8);
  const lamb = o.lamb ? kv(o.lamb as K<V3>, lf, [0, 0, 0] as V3) : null, ls = o.lambS ?? 1, ld = o.lambDir ?? 1, rope = kv(o.rope, lf, 0), rz = o.ring ?? 0;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[260, 260]} /><meshStandardMaterial map={pave([52, 52])} roughness={1} /></mesh>
    {/* the great altar: base, body, ledge, four horns, the ramp on the south side */}
    <SB p={[AX, 0.3, 0]} s={[7.5, 0.6, 7.5]} map={ash} c="#f4ecd8" ink={0.06} /><SB p={[AX, 1.75, 0]} s={[6.9, 2.4, 6.9]} map={ash} c="#f6efdc" ink={0.06} /><SB p={[AX, 3.08, 0]} s={[7.2, 0.34, 7.2]} c="#efe5cc" ink={0.06} />
    {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sz], i) => <group key={'hn' + i} position={[AX + sx * 3.25, AT + 0.38, sz * 3.25]} rotation={[0, Math.PI / 4, 0]}><mesh castShadow><cylinderGeometry args={[0.16, 0.42, 0.8, 4]} /><meshStandardMaterial color="#f4ecd8" roughness={1} emissive="#f4ecd8" emissiveIntensity={0.3} /></mesh><mesh material={INK}><cylinderGeometry args={[0.2, 0.46, 0.86, 4]} /></mesh></group>)}
    <group position={[AX, 0, 0]}><mesh geometry={ramp} castShadow receiveShadow><meshStandardMaterial color="#e9dfc8" roughness={1} side={THREE.DoubleSide} emissive="#e9dfc8" emissiveIntensity={0.3} /></mesh>
      <mesh rotation={[-Math.PI / 2 + a, 0, 0]} position={[0, AT / 2 + 0.012, 7.5]} receiveShadow><planeGeometry args={[3.2, SL]} /><meshStandardMaterial map={lime([1, 2])} roughness={1} emissive="#ffffff" emissiveMap={lime([1, 2])} emissiveIntensity={0.3} /></mesh>
      {[-1.6, 1.6].map((x) => <Seg key={x} a={[x, AT + 0.02, 3.5]} b={[x, 0.02, 11.5]} r={0.035} c="#160e08" />)}<Seg a={[-1.6, 0.02, 11.5]} b={[1.6, 0.02, 11.5]} r={0.035} c="#160e08" /></group>
    <mesh position={[AX, AT + 0.2, 0]}><boxGeometry args={[2.6, 0.16, 2.6]} /><meshStandardMaterial color="#3a2e2a" roughness={1} emissive="#7a3414" emissiveIntensity={0.3 + 0.08 * Math.sin(f * 0.3)} /></mesh>
    <SB p={[AX, 1.95, 0]} s={[7.12, 0.2, 7.12]} c="#e6dcc4" ink={0.05} />
    <sprite position={[AX, AT + 0.9, 0]} scale={[5, 3.2, 1]}><spriteMaterial map={soft()} color="#ff9a50" transparent opacity={0.22 + 0.04 * Math.sin(f * 0.4)} depthWrite={false} /></sprite>
    <Smoke f={f} p={[AX, AT + 0.4, 0]} k={o.smoke ?? 1} />
    {/* the tie-rail with bronze rings at the altar's foot (east side) */}
    <SB p={[RAIL_X, 0.56, 0]} s={[0.1, 0.09, 5.4]} c="#7a5232" map={T.wood('#7a5232')} ink={0.03} />
    {[-2.4, -1.2, 0, 1.2, 2.4].map((z) => <group key={'rp' + z}><SC p={[RAIL_X, 0.3, z]} r0={0.085} r1={0.07} h={0.6} c="#d9ccac" seg={8} />
      <mesh position={[RAIL_X + 0.1, 0.4, z + 0.3]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.07, 0.016, 6, 14]} /><meshStandardMaterial color="#a8742e" metalness={0.5} roughness={0.5} /></mesh></group>)}
    {/* north colonnade */}
    {Array.from({length: 16}).map((_, i) => <group key={'col' + i}><SC p={[-32 + i * 4, 3.6, -14]} r0={0.52} r1={0.44} h={7.2} c="#efe6d0" seg={14} ink={0.06} /><SB p={[-32 + i * 4, 0.2, -14]} s={[1.3, 0.4, 1.3]} c="#e2d6ba" ink={0.05} /><SB p={[-32 + i * 4, 7.05, -14]} s={[1.25, 0.3, 1.25]} c="#d9b458" ink={0.05} /></group>)}
    <SB p={[-2, 7.75, -15.6]} s={[64, 1.1, 4.4]} map={ashW} c="#f2ead6" ink={0.07} /><SB p={[-2, 8.55, -15.9]} s={[64.6, 0.5, 5.4]} c="#b9714a" ink={0.07} /><SB p={[-2, 4, -18.2]} s={[64, 8, 0.6]} map={ashW} c="#e9dfc6" ink={0} />
    {/* south colonnade, far behind the balustrade */}
    {Array.from({length: 16}).map((_, i) => <SC key={'scol' + i} p={[-32 + i * 4, 3.6, 30]} r0={0.52} r1={0.44} h={7.2} c="#efe6d0" seg={12} ink={0.06} />)}
    <SB p={[-2, 7.75, 31.6]} s={[64, 1.1, 4.4]} map={ashW} c="#f2ead6" ink={0.07} /><SB p={[-2, 8.55, 31.9]} s={[64.6, 0.5, 5.4]} c="#b9714a" ink={0.07} /><SB p={[-2, 4, 34.2]} s={[64, 8, 0.6]} map={ashW} c="#e9dfc6" ink={0} />
    {/* the sanctuary to the west: white stone and gold */}
    <SB p={[-33, 0.7, 0]} s={[7, 1.4, 30]} map={ashW} c="#efe6d0" ink={0.08} /><SB p={[-39, 14, 0]} s={[8, 26, 25]} map={white} c="#fbf6ea" ink={0.1} />
    <SB p={[-34.9, 26.4, 0]} s={[0.7, 1.4, 25.6]} c="#d9b040" ink={0.06} /><SB p={[-34.95, 9.2, 0]} s={[0.3, 15, 6.4]} c="#3a2418" ink={0} /><SB p={[-34.9, 17.0, 0]} s={[0.5, 0.9, 7.6]} c="#d9b040" ink={0.05} />
    {[-3.6, 3.6].map((z) => <SB key={'dj' + z} p={[-34.9, 9.2, z]} s={[0.5, 15, 0.7]} c="#d9b040" ink={0.05} />)}{[-9.5, -6.2, 6.2, 9.5].map((z) => <SC key={'sc' + z} p={[-34.6, 12.4, z]} r0={0.8} r1={0.7} h={22} c="#f7f1e2" seg={14} ink={0.07} />)}
    {/* east gate, the wall, the Mount of Olives beyond */}
    <SB p={[27, 4.5, -10.9]} s={[1.6, 9, 15.4]} map={ashW} c="#eadfc6" ink={0.08} /><SB p={[27, 4.5, 10.9]} s={[1.6, 9, 15.4]} map={ashW} c="#eadfc6" ink={0.08} /><SB p={[27, 8.0, 0]} s={[1.6, 2.0, 6.4]} map={ash} c="#eadfc6" ink={0.08} /><SB p={[27, 9.3, 0]} s={[2.0, 0.6, 37.2]} c="#d9b458" ink={0.06} />
    {[-3.5, 3.5].map((z) => <SB key={'gd' + z} p={[28.3, 3.5, z + Math.sign(z) * 1.2]} s={[0.16, 7, 2.6]} c="#8a6a3a" ink={0.05} r={Math.sign(z) * 0.5} />)}
    <FarHill p={[95, -9, 10]} s={[70, 26, 90]} c="#93a672" /><FarHill p={[80, -8, -70]} s={[50, 20, 60]} c="#a2b07c" />
    {/* the low balustrade on the south */}
    <SB p={[-2, 0.62, 13.4]} s={[60, 1.24, 0.34]} map={ashW} c="#efe6d0" ink={0.05} />{Array.from({length: 13}).map((_, i) => <SB key={'bp' + i} p={[-32 + i * 5, 0.8, 13.4]} s={[0.5, 1.6, 0.5]} c="#e6dbc0" ink={0.05} />)}
    {/* the lamb and its rope to a ring on the rail */}
    {lamb && <LambB p={lamb} f={f} look={kv(o.lambLook, lf, 0)} s={ls} dir={ld} />}
    {lamb && rope > 0.02 && (() => { const a0: V3 = [lamb[0] + 0.16 * ls * ld, lamb[1] + 0.3 * ls, lamb[2] + 0.02], b0: V3 = [RAIL_X + 0.1, 0.36, rz + 0.3], N = 7, pts: V3[] = [];
      for (let i = 0; i <= N; i++) { const t = i / N * rope; pts.push([a0[0] + (b0[0] - a0[0]) * t, a0[1] + (b0[1] - a0[1]) * t - Math.sin(Math.PI * t) * 0.16, a0[2] + (b0[2] - a0[2]) * t]); }
      return pts.slice(1).map((q, i) => <Seg key={'rope' + i} a={pts[i]} b={q} r={0.014} c="#8a5230" />); })()}
  </>;
};

// ---------- the brother's door: a basalt house in a Galilean village ----------
const DoorLane: React.FC<{f: number}> = ({f}) => { const bs = basalt([3, 2]), bs2 = basalt([2, 2]);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[240, 240]} /><meshStandardMaterial map={dry([50, 50], '#cdb48c')} roughness={1} /></mesh>
    <IB p={[-3.05, 1.6, -2.3]} s={[5.0, 3.2, 0.6]} map={bs} c="#ffffff" ink={0.05} /><IB p={[3.05, 1.6, -2.3]} s={[5.0, 3.2, 0.6]} map={bs} c="#ffffff" ink={0.05} /><IB p={[0, 2.66, -2.3]} s={[1.12, 1.08, 0.6]} map={bs2} c="#ffffff" ink={0} />
    <IB p={[0, 1.05, -2.75]} s={[1.3, 2.3, 0.1]} c="#1a120e" ink={0} /><IB p={[0, 2.19, -1.98]} s={[1.6, 0.18, 0.16]} c="#7a5232" map={T.wood('#7a5232')} ink={0.04} />
    {[-0.62, 0.62].map((x) => <IB key={x} p={[x, 1.05, -1.99]} s={[0.14, 2.1, 0.14]} c="#6a4628" ink={0.04} />)}<IB p={[0, 0.05, -1.85]} s={[1.5, 0.1, 0.5]} c="#b9ad98" ink={0.04} />
    <IB p={[-1.02, 1.03, -1.62]} s={[0.07, 2.0, 0.95]} c="#8a6238" map={T.wood('#8a6238')} ink={0.04} r={-0.45} />
    <IB p={[0, 3.32, -2.3]} s={[11.4, 0.26, 0.9]} c="#cdbb98" ink={0.05} />{Array.from({length: 9}).map((_, i) => <mesh key={'bm' + i} position={[-4.8 + i * 1.2, 3.02, -1.9]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.07, 0.07, 0.5, 6]} /><meshStandardMaterial color="#6a4628" /></mesh>)}
    <IB p={[2.7, 2.05, -2.02]} s={[0.55, 0.55, 0.08]} c="#1a120e" ink={0} /><IB p={[2.7, 1.74, -1.96]} s={[0.75, 0.08, 0.16]} c="#b9ad98" ink={0.03} />
    <IB p={[2.5, 0.24, -1.62]} s={[1.5, 0.48, 0.5]} c="#b3a78f" ink={0.05} /><group position={[-1.9, 0, -1.55]}><ICyl p={[0, 0.34, 0]} r0={0.2} r1={0.3} h={0.68} c="#b0703e" seg={12} /><ICyl p={[0, 0.76, 0]} r0={0.3} r1={0.15} h={0.2} c="#a8683a" seg={12} /></group>
    {/* a vine over the door */}
    <Seg a={[0.95, 0, -1.95]} b={[0.9, 2.3, -1.95]} r={0.035} c="#5a4630" /><Seg a={[0.9, 2.3, -1.95]} b={[-0.9, 2.5, -1.95]} r={0.03} c="#5a4630" />
    {Array.from({length: 16}).map((_, i) => <Blob key={'vl' + i} p={[0.95 - (i % 9) * 0.23 + rnd(i) * 0.1, 2.3 + rnd(i + 3) * 0.42 + Math.sin(f * 0.04 + i) * 0.01, -1.9 + rnd(i + 5) * 0.08]} s={[0.15, 0.11, 0.08]} c={i % 3 ? '#5f8a3e' : '#7aa24c'} ink={0.02} />)}
    {/* neighbours, the lane, the hills of Galilee */}
    <IB p={[-9.5, 1.9, -4.5]} s={[5.5, 3.8, 5]} map={basalt([3, 2])} c="#f4f0ea" ink={0.06} /><IB p={[10.5, 1.5, -5.5]} s={[6, 3.0, 5]} map={basalt([3, 2])} c="#eee8e0" ink={0.06} /><IB p={[9.5, 3.15, -5.5]} s={[6.4, 0.3, 5.4]} c="#cdbb98" ink={0.05} /><IB p={[-9.5, 3.95, -4.5]} s={[5.9, 0.3, 5.4]} c="#cdbb98" ink={0.05} />
    <IB p={[5.2, 0.45, -5.0]} s={[3.5, 0.9, 0.4]} map={basalt([2, 1])} c="#ffffff" ink={0.05} /><IB p={[6.4, 0.5, 2.9]} s={[2.6, 1.0, 0.45]} map={basalt([2, 1])} c="#ffffff" ink={0.05} />
    <Olive p={[-5.6, 0, -6.5]} s={1.2} f={f} i={1} /><Olive p={[6.5, 0, -9]} s={1.35} f={f} i={2} c="#7c9c5c" /><Olive p={[15, 0, -3]} s={1.1} f={f} i={3} />
    <FarHill p={[-30, -6, -70]} s={[60, 22, 40]} c="#8db45c" /><FarHill p={[40, -6, -80]} s={[70, 26, 40]} c="#82aa54" /><FarHill p={[0, -6, -120]} s={[120, 24, 40]} c="#9cc070" />
  </>; };

// ---------- the road north ----------
const RoadNorth: React.FC<{f: number; o?: TplO}> = ({f, o = {}}) => { const rocks = useMemo(() => Array.from({length: 46}).map((_, i) => ({x: (rnd(i + 10) - 0.5) * 70, z: (rnd(i + 20) > 0.4 ? -1 : 1) * (2.4 + rnd(i + 30) * 16), k: 0.12 + rnd(i + 40) * 0.42})), []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[400, 400]} /><meshStandardMaterial map={dry([70, 70])} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.3]} receiveShadow><planeGeometry args={[400, 3.0]} /><meshStandardMaterial map={T.plaster('#e2cb9c', [80, 1])} roughness={1} /></mesh>
    {[-0.55, 1.15].map((z) => <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, z]}><planeGeometry args={[400, 0.16]} /><meshBasicMaterial color="#b89a66" transparent opacity={0.5} /></mesh>)}
    {rocks.map((q, i) => <RockT key={'rk' + i} p={[q.x, q.k * 0.5, q.z]} s={[q.k * 1.3, q.k, q.k]} c={['#c2ae8a', '#b39e7c', '#cfbc98'][i % 3]} r={i * 1.7} />)}
    {Array.from({length: 70}).map((_, i) => { const x = (rnd(i + 200) - 0.5) * 80, z = (rnd(i + 300) > 0.45 ? -1 : 1) * (2.1 + rnd(i + 400) * 14);
      return <group key={'tf' + i} position={[x, 0, z]}>{[0, 1, 2, 3].map((j) => <mesh key={j} position={[(j - 1.5) * 0.06, 0.16, 0]} rotation={[0, 0, (j - 1.5) * 0.32 + Math.sin(f * 0.06 + i + j) * 0.08]}><coneGeometry args={[0.026, 0.36, 4]} /><meshStandardMaterial color={j % 2 ? '#a39a52' : '#8f9448'} /></mesh>)}</group>; })}
    {[[-14, -5.5, 9], [0.5, -6.2, 12], [16, -5.2, 8], [-28, -7, 10], [30, -8, 12]].map(([x, z, w], i) => <IB key={'tw' + i} p={[x, 0.3, z]} s={[w, 0.6, 0.45]} map={T.ashlar('#cbb890', [w / 2.5, 0.5])} c="#f2e8d0" ink={0.05} />)}
    <Cypress p={[5.5, 0, -7.2]} s={1.15} /><Cypress p={[7.2, 0, -8.6]} s={0.9} /><Cypress p={[-20, 0, -9]} s={1.2} /><Olive p={[-7.5, 0, -8.5]} s={1.25} f={f} i={4} /><Olive p={[21, 0, -10]} s={1.3} f={f} i={5} /><Olive p={[-3, 0, 7.5]} s={1.1} f={f} i={6} />
    <group position={[2.6, 0, -1.9]}><ICyl p={[0, 0.42, 0]} r0={0.2} r1={0.17} h={0.84} c="#d6c8a8" seg={10} /></group>
    {o.cool && <><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}><planeGeometry args={[400, 400]} /><meshBasicMaterial color="#6a6478" transparent opacity={0.3} depthWrite={false} /></mesh>
      <FarHill p={[-40, -6.9, -54.5]} s={[50.5, 19.2, 30]} c="#8f8a92" /><FarHill p={[25, -7.9, -59.5]} s={[60.5, 24.2, 30]} c="#878290" /><FarHill p={[-10, -7.9, -99.5]} s={[90.5, 30.2, 40]} c="#8a8a98" /><FarHill p={[80, -7.9, -94.5]} s={[70.5, 26.2, 40]} c="#90909c" /><FarHill p={[-95, -7.9, -89.5]} s={[60.5, 24.2, 40]} c="#90909c" /></>}
    <FarHill p={[-40, -7, -55]} s={[50, 19, 30]} c="#b5a66e" /><FarHill p={[25, -8, -60]} s={[60, 24, 30]} c="#a89c68" /><FarHill p={[-10, -8, -100]} s={[90, 30, 40]} c="#9aa07a" /><FarHill p={[80, -8, -95]} s={[70, 26, 40]} c="#a3a884" /><FarHill p={[-95, -8, -90]} s={[60, 24, 40]} c="#a8aa86" />
  </>; };

// ---------- the judge's seat and the prison door ----------
const JudgeCourt: React.FC<{f: number; o: TplO}> = ({f, o}) => { const wl = T.ashlar('#c9b78e', [6, 2]);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[200, 200]} /><meshStandardMaterial map={pave([40, 40], '#c4b28a')} roughness={1} /></mesh>
    <IB p={[0, 3.2, -4.2]} s={[26, 6.4, 0.9]} map={wl} c="#f2e8d0" ink={0.07} /><IB p={[0, 6.6, -4.2]} s={[26.4, 0.5, 1.3]} c="#b9a57c" ink={0.06} />
    {/* dais, step and the stone seat */}
    <IB p={[0, 0.25, -2.5]} s={[3.6, 0.5, 2.4]} c="#d6c8a4" map={T.ashlar('#d6c8a4', [2, 0.5])} ink={0.06} /><IB p={[0, 0.12, -1.05]} s={[2.4, 0.24, 0.6]} c="#cbbd98" ink={0.05} />
    <IB p={[0, 0.72, -2.78]} s={[1.0, 0.44, 0.62]} c="#e2d6b6" ink={0.05} /><IB p={[0, 1.7, -3.2]} s={[1.3, 2.4, 0.24]} c="#e6dabc" ink={0.06} /><IB p={[0, 2.98, -3.2]} s={[1.5, 0.2, 0.34]} c="#b08a3a" ink={0.05} />
    {[-0.62, 0.62].map((x) => <IB key={x} p={[x, 0.86, -2.78]} s={[0.2, 0.72, 0.66]} c="#d9cdac" ink={0.05} />)}
    {/* the prison: a heavy iron-bound door, a barred window with a stone sill */}
    <IB p={[4.3, 2.3, -3.72]} s={[5.6, 4.6, 0.5]} map={basalt([3, 2])} c="#e6e0d8" ink={0.06} />
    <IB p={[3.35, 1.1, -3.42]} s={[1.3, 2.2, 0.14]} c="#5a4028" map={T.wood('#5a4028')} ink={0.05} />{[0.45, 1.1, 1.75].map((y) => <IB key={y} p={[3.35, y, -3.33]} s={[1.34, 0.1, 0.04]} c="#2e2a2c" ink={0} />)}
    {Array.from({length: 9}).map((_, i) => <mesh key={'st' + i} position={[2.85 + (i % 3) * 0.5, [0.45, 1.1, 1.75][Math.floor(i / 3)], -3.3]}><sphereGeometry args={[0.035, 8, 6]} /><meshStandardMaterial color="#3a3436" metalness={0.5} roughness={0.6} /></mesh>)}
    <mesh position={[3.82, 1.1, -3.3]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.09, 0.02, 6, 14]} /><meshStandardMaterial color="#2e2a2c" metalness={0.6} roughness={0.5} /></mesh>
    <IB p={[3.35, 2.32, -3.42]} s={[1.7, 0.24, 0.3]} c="#9a907e" ink={0.05} />
    <IB p={[5.3, 1.62, -3.5]} s={[0.84, 0.74, 0.1]} c="#0e0a0c" ink={0} /><IB p={[5.3, 1.2, -3.36]} s={[1.1, 0.12, 0.4]} c="#a89e8a" ink={0.04} /><IB p={[5.3, 2.05, -3.42]} s={[1.1, 0.14, 0.26]} c="#9a907e" ink={0.04} />
    {[-0.27, -0.09, 0.09, 0.27].map((x) => <mesh key={'bar' + x} position={[5.3 + x, 1.62, -3.42]}><cylinderGeometry args={[0.022, 0.022, 0.76, 6]} /><meshStandardMaterial color="#2a2628" metalness={0.5} roughness={0.6} /></mesh>)}
    {o.fill && <><pointLight position={[1.5, 3.4, 1.0]} color="#c4ccff" intensity={7 * o.fill} distance={16} decay={1.4} /><pointLight position={[5.5, 1.75, -2.75]} color="#ffe2c0" intensity={0.22 * o.fill} distance={2.2} decay={1.5} />
      <IB p={[5.3, 1.62, -3.47]} s={[0.8, 0.7, 0.06]} c="#2b2a3c" ink={0} e="#2b2a3c" ei={0.9} /><IB p={[5.3, 1.2, -3.355]} s={[1.08, 0.125, 0.4]} c="#a39a8a" ink={0} e="#8a8274" ei={0.1} />
      {[-0.27, -0.09, 0.09, 0.27].map((x) => <mesh key={'barf' + x} position={[5.3 + x, 1.62, -3.41]}><cylinderGeometry args={[0.024, 0.024, 0.76, 6]} /><meshBasicMaterial color="#6e6a78" /></mesh>)}
      <mesh position={[5.36 + Math.sin(f * 0.16) * 0.007, 1.2655, -3.24 + Math.cos(f * 0.16) * 0.004]} rotation={[-Math.PI / 2, 0, 0.6]}><circleGeometry args={[0.0034, 10]} /><meshBasicMaterial color="#f2d9a0" transparent opacity={0.55 + 0.35 * Math.sin(f * 0.16)} /></mesh></>}
    {o.coin && <group position={[5.36, 1.262, -3.24]} rotation={[0.04, 0.6, 0.02]}><mesh castShadow><cylinderGeometry args={[0.0115, 0.012, 0.0028, 18]} /><meshStandardMaterial color="#6a5a3e" metalness={0.3} roughness={0.8} /></mesh>
      <mesh position={[0, 0.0016, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.0062, 0.0086, 16]} /><meshStandardMaterial color="#5a4626" metalness={0.3} roughness={0.8} /></mesh></group>}
    {/* a torch by the door, a far wall and sky */}
    <Seg a={[4.3, 1.85, -3.4]} b={[4.3, 2.15, -3.05]} r={0.03} c="#3a2a1e" /><Fire p={[4.3, 2.12, -3.03]} f={f} s={0.55} light={o.fill ? 0.2 : 0.5} seed={3} />
    <IB p={[-9, 2.4, -1]} s={[0.8, 4.8, 9]} map={wl} c="#e6dcc4" ink={0.06} /><Cypress p={[-6.5, 0, -6.5]} s={1.5} /><Cypress p={[10.5, 0, -7]} s={1.7} />
    <FarHill p={[0, -8, -80]} s={[120, 28, 40]} c="#8a7a8a" />
  </>; };

// ---------- the parchment map ----------
const MW = 2.4, MH = 3.6, MPX = 2048, MPY = 3072;
const ROUTE0: [number, number][] = [[830, 560], [900, 830], [1040, 1180], [950, 1540], [1090, 1880], [1000, 2220], [950, 2520]];
const ROUTE: [number, number][] = (() => { const P = ROUTE0, out: [number, number][] = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
  for (let k = 0; k < 16; k++) { const t = k / 16, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)) as [number, number]); } } out.push(P[P.length - 1]); return out; })();
const RLEN = (() => { const L = [0]; for (let i = 1; i < ROUTE.length; i++) L.push(L[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1])); return L; })();
const routePx = (t: number): [number, number] => { const d = Math.max(0, Math.min(1, t)) * RLEN[RLEN.length - 1]; let i = 1; while (i < RLEN.length - 1 && RLEN[i] < d) i++; const k = (d - RLEN[i - 1]) / (RLEN[i] - RLEN[i - 1] || 1);
  return [ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * k, ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * k]; };
/** the road on the map in world metres (t 0 = Galilee, 1 = Jerusalem) */
export const mapPos = (t: number, y = 0.012): V3 => { const [px, py] = routePx(t); return [(px / MPX - 0.5) * MW, y, (py / MPY - 0.5) * MH]; };
export const MAP_FIRES = [0.26, 0.52, 0.78];
const mapTex = () => ctex('tmap', MPX, MPY, (g, w, h) => { g.fillStyle = '#e4d2a4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd(i) * w, y = rnd(i + 3) * h, r = 80 + rnd(i + 5) * 260, q = g.createRadialGradient(x, y, 0, x, y, r); const c = i % 3 ? '196,168,112' : '240,226,186'; q.addColorStop(0, `rgba(${c},0.3)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const ed = g.createLinearGradient(0, 0, w, 0); ed.addColorStop(0, 'rgba(120,84,40,0.5)'); ed.addColorStop(0.06, 'rgba(120,84,40,0)'); ed.addColorStop(0.94, 'rgba(120,84,40,0)'); ed.addColorStop(1, 'rgba(120,84,40,0.5)'); g.fillStyle = ed; g.fillRect(0, 0, w, h);
  const ed2 = g.createLinearGradient(0, 0, 0, h); ed2.addColorStop(0, 'rgba(120,84,40,0.5)'); ed2.addColorStop(0.04, 'rgba(120,84,40,0)'); ed2.addColorStop(0.96, 'rgba(120,84,40,0)'); ed2.addColorStop(1, 'rgba(120,84,40,0.5)'); g.fillStyle = ed2; g.fillRect(0, 0, w, h);
  const INKC = '#3a2618'; g.lineCap = 'round'; g.lineJoin = 'round';
  // the great sea (west), the lake, the Jordan, the salt sea
  g.fillStyle = 'rgba(86,140,170,0.5)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(420, 0); g.bezierCurveTo(360, 700, 300, 1300, 130, 2100); g.bezierCurveTo(90, 2500, 40, 2800, 0, h); g.closePath(); g.fill(); g.strokeStyle = INKC; g.lineWidth = 7; g.stroke();
  for (let i = 0; i < 26; i++) { const y = 200 + i * 105, x = 60 + rnd(i) * 180 * (1 - i / 34); g.strokeStyle = 'rgba(40,80,110,0.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 22, y - 14, x + 44, y); g.stroke(); }
  g.fillStyle = 'rgba(86,140,170,0.78)'; g.strokeStyle = INKC; g.lineWidth = 7; g.beginPath(); g.ellipse(1290, 520, 120, 185, 0.1, 0, Math.PI * 2); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(1420, 2560, 105, 300, -0.08, 0, Math.PI * 2); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,112,146,0.95)'; g.lineWidth = 13; g.beginPath(); g.moveTo(1300, 705); g.bezierCurveTo(1380, 1100, 1260, 1500, 1390, 1900); g.bezierCurveTo(1430, 2060, 1400, 2180, 1410, 2262); g.stroke();
  // hills (little ink bumps)
  for (let i = 0; i < 120; i++) { const x = 440 + rnd(i + 50) * 1440, y = 200 + rnd(i + 90) * 2700; if (Math.abs(x - routePx((y - 560) / 1960)[0]) < 110 || (x > 1150 && x < 1560 && (y < 760 || y > 2200))) continue; const s = 26 + rnd(i) * 30;
    g.strokeStyle = 'rgba(58,38,24,0.62)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x, y - s * 1.3, x + s, y); g.stroke(); g.strokeStyle = 'rgba(58,38,24,0.3)'; g.beginPath(); g.moveTo(x + s * 0.2, y - s * 0.5); g.lineTo(x + s * 0.6, y - s * 0.05); g.stroke(); }
  // the dotted road, a village in Galilee, the city with the temple
  for (let i = 0; i <= 46; i++) { const [x, y] = routePx(i / 46); g.fillStyle = 'rgba(58,38,24,0.55)'; g.beginPath(); g.arc(x, y, 9, 0, Math.PI * 2); g.fill(); }
  const house = (x: number, y: number, s: number) => { g.fillStyle = '#efe4c8'; g.strokeStyle = INKC; g.lineWidth = 6; g.fillRect(x - s, y - s, 2 * s, 1.6 * s); g.strokeRect(x - s, y - s, 2 * s, 1.6 * s); g.fillStyle = INKC; g.fillRect(x - s * 0.25, y - s * 0.2, s * 0.5, s * 0.8); };
  house(740, 500, 34); house(820, 460, 28); house(690, 560, 26);
  g.fillStyle = '#efe4c8'; g.strokeStyle = INKC; g.lineWidth = 7; g.fillRect(820, 2540, 260, 130); g.strokeRect(820, 2540, 260, 130); for (let i = 0; i < 6; i++) { g.fillRect(820 + i * 46, 2510, 30, 30); g.strokeRect(820 + i * 46, 2510, 30, 30); }
  g.fillStyle = '#f8f0dc'; g.fillRect(900, 2440, 100, 100); g.strokeRect(900, 2440, 100, 100); g.fillStyle = '#c9a038'; g.fillRect(894, 2424, 112, 20); g.strokeRect(894, 2424, 112, 20); g.fillStyle = INKC; g.fillRect(936, 2480, 28, 60);
  g.fillStyle = INKC; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 150px Lora, Georgia, serif'; (g as any).letterSpacing = '14px'; g.fillText('GALILEE', 800, 330); g.fillText('JERUSALEM', 980, 2800);
  g.font = 'italic 600 78px Lora, Georgia, serif'; (g as any).letterSpacing = '4px'; g.fillStyle = 'rgba(58,38,24,0.75)'; g.fillText('the road south', 1420, 1300); g.fillText('N', 1800, 300); g.strokeStyle = INKC; g.lineWidth = 8; g.beginPath(); g.moveTo(1800, 240); g.lineTo(1800, 130); g.lineTo(1775, 170); g.moveTo(1800, 130); g.lineTo(1825, 170); g.stroke(); });
const MapTable: React.FC<{f: number; lf: number; o: TplO}> = ({f, lf, o}) => { const walk = kv(o.walk, lf, 0);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}><planeGeometry args={[60, 60]} /><meshStandardMaterial map={T.wood('#6a4a2e', [16, 16])} roughness={0.9} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.03, -0.012, 0.04]}><planeGeometry args={[MW + 0.1, MH + 0.1]} /><meshBasicMaterial color="#1a1008" transparent opacity={0.45} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[MW, MH]} /><meshBasicMaterial map={mapTex()} toneMapped={false} color="#e9e2d4" /></mesh>
    {[-1, 1].map((sd) => <mesh key={sd} position={[0, 0.035, sd * (MH / 2 + 0.02)]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, MW + 0.14, 12]} /><meshStandardMaterial color="#d9c594" roughness={1} /></mesh>)}
    {Array.from({length: 47}).map((_, i) => i / 46 <= walk ? <mesh key={'d' + i} position={mapPos(i / 46, 0.006)} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.0125, 12]} /><meshBasicMaterial color="#b02e26" toneMapped={false} /></mesh> : null)}
    {MAP_FIRES.map((t, i) => { const q = mapPos(t, 0), p: V3 = [q[0] + 0.14, 0, q[2] - 0.02], on = walk >= t - 0.02;
      return <group key={'cf' + i}>{[0, 1, 2].map((j) => <mesh key={j} position={[p[0], 0.012, p[2]]} rotation={[Math.PI / 2, 0, j * 1.05]}><cylinderGeometry args={[0.005, 0.005, 0.05, 5]} /><meshStandardMaterial color="#6a4a30" /></mesh>)}
        {on && <Fire p={[p[0], 0.0, p[2]]} f={f + i * 13} s={0.16 * Math.min(1, 0.3 + (walk - t + 0.02) * 14)} light={0.03} seed={i} />}</group>; })}
    <RockT p={[-1.02, 0.05, -1.62]} s={[0.11, 0.06, 0.09]} c="#9a8c78" r={1} /><RockT p={[1.04, 0.05, 1.6]} s={[0.1, 0.055, 0.09]} c="#8a7c6a" r={2.2} />
    <Lamp p={[1.45, 0.045, -0.9]} f={f} light={0.5} seed={2} />
    {o.lamb && <LambB p={kv(o.lamb as K<V3>, lf, [0, 0, 0] as V3)} f={f} look={kv(o.lambLook, lf, 0)} s={o.lambS ?? 0.08} dir={o.lambDir ?? 1} />}
  </>; };

// ---------- the stone tablet ----------
const tabletTex = () => ctex('ttablet', 840, 1200, (g, w, h) => { g.clearRect(0, 0, w, h); const R = w / 2 - 14;
  g.beginPath(); g.moveTo(14, h - 14); g.lineTo(14, R + 14); g.arc(w / 2, R + 14, R, Math.PI, 0); g.lineTo(w - 14, h - 14); g.closePath(); g.fillStyle = '#cbbfa8'; g.fill(); g.save(); g.clip();
  for (let i = 0; i < 90; i++) { const x = rnd(i) * w, y = rnd(i + 3) * h, r = 40 + rnd(i + 5) * 150, q = g.createRadialGradient(x, y, 0, x, y, r); const c = i % 2 ? '230,220,198' : '150,138,120'; q.addColorStop(0, `rgba(${c},0.3)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '90,80,70' : '245,238,220'},${0.1 + rnd(i + 9) * 0.2})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 3); } g.restore();
  g.lineWidth = 16; g.strokeStyle = '#241726'; g.stroke(); g.beginPath(); g.moveTo(52, h - 52); g.lineTo(52, R + 14); g.arc(w / 2, R + 14, R - 38, Math.PI, 0); g.lineTo(w - 52, h - 52); g.closePath(); g.lineWidth = 5; g.strokeStyle = 'rgba(70,58,50,0.55)'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 132px Lora, Georgia, serif';
  ['You shall', 'not murder'].forEach((l, i) => { const y = 600 + i * 190; g.fillStyle = 'rgba(250,244,228,0.9)'; g.fillText(l, w / 2 + 4, y + 5); g.fillStyle = '#3a2e2a'; g.fillText(l, w / 2, y); }); });
const TabletRock: React.FC<{f: number; lf: number; o: TplO}> = ({f, lf, o}) => { const tick = kv(o.tick, lf, 0), W = 1.5, H = 1.5 * 1200 / 840;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[200, 200]} /><meshStandardMaterial map={dry([40, 40], '#bfa888')} roughness={1} /></mesh>
    <RockT p={[0, 0.12, -0.1]} s={[1.5, 0.3, 0.8]} c="#b29c80" r={0.2} />
    <group position={[0, 0.3, 0]}>
      <IB p={[0, (H - W / 2) / 2, -0.11]} s={[W - 0.04, H - W / 2, 0.2]} c="#b7ab94" ink={0.05} /><group position={[0, H - W / 2, -0.11]} rotation={[Math.PI / 2, 0, 0]}><mesh castShadow><cylinderGeometry args={[W / 2 - 0.02, W / 2 - 0.02, 0.2, 28, 1, false, -Math.PI / 2, Math.PI]} /><meshStandardMaterial color="#b7ab94" roughness={1} /></mesh><mesh material={INK}><cylinderGeometry args={[W / 2 + 0.005, W / 2 + 0.005, 0.25, 28, 1, false, -Math.PI / 2, Math.PI]} /></mesh></group>
      <mesh position={[0, H / 2, 0]}><planeGeometry args={[W, H]} /><meshBasicMaterial map={tabletTex()} transparent alphaTest={0.5} toneMapped={false} color="#f2ede4" /></mesh>
      {/* the tick: beside the stone, never on it */}
      {tick > 0.01 && <group position={[1.03, 1.25, 0.05]} scale={0.75 + 0.25 * Math.min(1, tick * 1.4)} rotation={[0, -0.15, 0]}>
        {[[-0.14, -0.06, 0.26, 0.78], [0.14, 0.12, 0.62, -0.62]].map(([x, y, len, r], i) => <group key={i} position={[x, y, 0]} rotation={[0, 0, r]}><mesh><boxGeometry args={[0.11, len, 0.06]} /><meshBasicMaterial color="#3f9a4a" transparent opacity={tick} toneMapped={false} /></mesh>
          <mesh position={[0, 0, -0.02]}><boxGeometry args={[0.16, len + 0.05, 0.04]} /><meshBasicMaterial color="#160e08" transparent opacity={tick} /></mesh></group>)}</group>}
    </group>
    {[[-3.2, 1.2, -3.4, 2.4, 1], [3.4, 1.0, -3.8, 2.2, 2], [0.4, 0.9, -5.2, 3.0, 3], [-5.5, 0.6, -1.5, 1.2, 4], [5.6, 0.5, -1.2, 1.1, 5], [-1.9, 0.25, 0.9, 0.5, 6], [2.2, 0.2, 1.1, 0.4, 7]].map(([x, y, z, k, r], i) => <RockT key={i} p={[x, y, z]} s={[k * 1.2, k, k]} c={['#b89c84', '#a88c76', '#c2a88e'][i % 3]} r={r} />)}
    {Array.from({length: 26}).map((_, i) => <group key={'tt' + i} position={[(rnd(i + 70) - 0.5) * 9, 0, (rnd(i + 80) - 0.5) * 5 + 0.6]}>{[0, 1, 2].map((j) => <mesh key={j} position={[(j - 1) * 0.06, 0.14, 0]} rotation={[0, 0, (j - 1) * 0.35 + Math.sin(f * 0.06 + i + j) * 0.08]}><coneGeometry args={[0.024, 0.3, 4]} /><meshStandardMaterial color="#9a9450" /></mesh>)}</group>)}
    <FarHill p={[-30, -8, -60]} s={[50, 30, 30]} c="#b0907a" /><FarHill p={[30, -8, -70]} s={[60, 36, 30]} c="#a8866e" /><FarHill p={[0, -8, -110]} s={[100, 40, 40]} c="#b89a8a" />
  </>; };

// ---------- Paul's room ----------
const duskTex = () => ctex('tdusk', 256, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#27306e'); q.addColorStop(0.55, '#8a5a8a'); q.addColorStop(0.82, '#e89a6a'); q.addColorStop(1, '#f2c088'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(255,244,214,0.8)'; g.fillRect(rnd(i) * w, rnd(i + 4) * h * 0.45, 3, 3); }
  g.fillStyle = '#3a2a44'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.86); g.lineTo(40, h * 0.86); g.lineTo(40, h * 0.8); g.lineTo(90, h * 0.8); g.lineTo(90, h * 0.88); g.lineTo(150, h * 0.88); g.lineTo(150, h * 0.83); g.lineTo(200, h * 0.83); g.lineTo(200, h * 0.9); g.lineTo(w, h * 0.9); g.lineTo(w, h); g.closePath(); g.fill(); });
const sheetTex = () => ctex('tsheet', 256, 320, (g, w, h) => { g.fillStyle = '#eadcb4'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(50,34,22,0.75)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let r = 0; r < 6; r++) { let x = 22; const y = 34 + r * 30; while (x < (r === 5 ? 120 : w - 30)) { const l = 8 + rnd(r * 9 + x) * 22; g.beginPath(); g.moveTo(x, y + (rnd(x) - 0.5) * 3); g.lineTo(x + l, y + (rnd(x + 1) - 0.5) * 3); g.stroke(); x += l + 8; } } });
const PaulRoom: React.FC<{f: number}> = ({f}) => { const pl = T.plaster('#c9a57a', [3, 2]);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30]} /><meshStandardMaterial map={pave([8, 8], '#a88c68')} roughness={1} /></mesh>
    <IB p={[-2.25, 1.7, -2.3]} s={[3.5, 3.4, 0.3]} map={pl} c="#ffffff" ink={0} /><IB p={[2.65, 1.7, -2.3]} s={[2.7, 3.4, 0.3]} map={pl} c="#ffffff" ink={0} /><IB p={[0.4, 0.5, -2.3]} s={[1.8, 1.0, 0.3]} map={pl} c="#ffffff" ink={0} /><IB p={[0.4, 3.1, -2.3]} s={[1.8, 0.7, 0.3]} map={pl} c="#ffffff" ink={0} />
    <mesh position={[0.4, 1.9, -2.6]}><planeGeometry args={[2.2, 2.6]} /><meshBasicMaterial map={duskTex()} toneMapped={false} /></mesh>
    <IB p={[0.4, 1.0, -2.18]} s={[2.0, 0.1, 0.5]} c="#b89a70" ink={0.04} />{[-0.52, 1.32].map((x) => <IB key={x} p={[x, 1.88, -2.18]} s={[0.14, 1.7, 0.4]} c="#b89a70" ink={0.04} />)}<IB p={[0.4, 2.78, -2.18]} s={[2.0, 0.14, 0.4]} c="#b89a70" ink={0.04} />
    <IB p={[-3.9, 1.7, 0]} s={[0.3, 3.4, 5]} map={pl} c="#f4ece0" ink={0} /><IB p={[3.9, 1.7, 0]} s={[0.3, 3.4, 5]} map={pl} c="#f4ece0" ink={0} />
    {/* the table, a parchment, an ink pot, the lamp, scroll jars, a cloak on a peg */}
    <IB p={[0, 0.76, 0]} s={[1.7, 0.08, 0.8]} c="#7a5232" map={T.wood('#7a5232')} ink={0.04} />{[[-0.75, -0.3], [0.75, -0.3], [-0.75, 0.3], [0.75, 0.3]].map(([x, z], i) => <IB key={i} p={[x, 0.36, z]} s={[0.09, 0.72, 0.09]} c="#6a4628" ink={0.03} />)}
    <mesh position={[-0.12, 0.806, 0.08]} rotation={[-Math.PI / 2, 0, 0.12]}><planeGeometry args={[0.46, 0.58]} /><meshBasicMaterial map={sheetTex()} toneMapped={false} color="#d8cfc0" /></mesh>
    <ICyl p={[0.32, 0.85, 0.16]} r0={0.045} r1={0.035} h={0.09} c="#3a2a22" seg={10} ink={0.015} /><Lamp p={[0.6, 0.845, -0.12]} f={f} light={1.5} seed={1} />
    {[[-2.9, -1.6, 0.26], [-2.45, -1.75, 0.22], [-3.1, -1.1, 0.2]].map(([x, z, r], i) => <group key={'jr' + i} position={[x, 0, z]}><ICyl p={[0, 0.4, 0]} r0={r * 0.75} r1={r} h={0.8} c={['#b0703e', '#a8683a', '#9a5e34'][i]} seg={12} />{i < 2 && [0, 1, 2].map((j) => <mesh key={j} position={[(j - 1) * 0.08, 0.95, (j % 2) * 0.05]} rotation={[0.15 * (j - 1), 0, 0.12 * (j - 1)]}><cylinderGeometry args={[0.04, 0.04, 0.5, 8]} /><meshStandardMaterial color="#e2d2a8" roughness={1} /></mesh>)}</group>)}
    <Blob p={[2.6, 1.75, -2.08]} s={[0.3, 0.62, 0.1]} c="#5a3a2e" ink={0.03} /><IB p={[2.6, 2.36, -2.1]} s={[0.08, 0.08, 0.16]} c="#4a3020" ink={0.02} />
    <IB p={[0, 3.5, 0]} s={[8.2, 0.2, 5.4]} c="#6a4c30" ink={0} />{[-1.6, 0, 1.6].map((z) => <IB key={'cb' + z} p={[0, 3.3, z]} s={[8, 0.22, 0.22]} c="#5a3c24" ink={0} />)}
  </>; };

export const TempleSets: React.FC<{set: string; f: number; lf: number; o?: TplO}> = ({set, f, lf, o = {}}) =>
  set === 'altar' ? <AltarCourt f={f} lf={lf} o={o} /> : set === 'door' ? <DoorLane f={f} /> : set === 'road' ? <RoadNorth f={f} o={o} /> : set === 'judge' ? <JudgeCourt f={f} o={o} />
  : set === 'map' ? <MapTable f={f} lf={lf} o={o} /> : set === 'tablet' ? <TabletRock f={f} lf={lf} o={o} /> : <PaulRoom f={f} />;

// ---------- labels fixed to the camera, and the frame of a remembered picture ----------
const labelTex = (text: string, kind: string, asp: number) => ctex('tlab' + kind + text + asp.toFixed(2), Math.round(220 * asp), 220, (g, W, H) => {
  g.fillStyle = kind === 'stone' ? '#ddd2b8' : kind === 'clay' ? '#c58a5c' : '#eadfc2'; g.fillRect(0, 0, W, H);
  if (kind === 'paper') { g.strokeStyle = 'rgba(0,0,0,0.09)'; g.lineWidth = 2; for (let y = 36; y < H; y += 30) { g.beginPath(); g.moveTo(14, y); g.lineTo(W - 14, y); g.stroke(); } }
  g.strokeStyle = '#241726'; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12);
  const lines = text.split('\n'), n = lines.length; g.textAlign = 'center'; g.textBaseline = 'middle'; let f0 = 0;
  lines.forEach((l, i) => { let fs = Math.min(H * 0.6 / n, W * 1.2 / Math.max(1, l.length)); if (i === 0) f0 = fs; else fs = Math.min(fs, f0 * 0.82);
    g.font = `900 ${fs}px Poppins, Arial Black, sans-serif`; g.fillStyle = kind === 'clay' ? '#3a1e10' : i === 0 ? '#241726' : '#6a3a1c'; g.fillText(l, W / 2, H / 2 + (i - (n - 1) / 2) * H * 0.62 / n + (n > 1 ? (i === 0 ? -4 : 6) : 4)); }); });
const memTex = () => ctex('tmem', 256, 456, (g, w, h) => { g.clearRect(0, 0, w, h); const im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (x / w - 0.5) / 0.47, dy = (y / h - 0.46) / 0.4, r = Math.sqrt(dx * dx + dy * dy) + Math.sin(Math.atan2(dy, dx) * 9) * 0.035, a = Math.max(0, Math.min(1, (r - 0.82) / 0.28));
    const i = (y * w + x) * 4; im.data[i] = 196; im.data[i + 1] = 186; im.data[i + 2] = 226; im.data[i + 3] = Math.round(a * a * (3 - 2 * a) * 235); } g.putImageData(im, 0, 0); });
export const TplTags: React.FC<{o: TplO; lf: number}> = ({o, lf}) => { const {camera} = useThree(); if (!o.tags && !o.mem) return null;
  const cam = camera as THREE.PerspectiveCamera, q = cam.quaternion, fw = new THREE.Vector3(0, 0, -1).applyQuaternion(q), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
  const d = 1.2, hh = d * Math.tan((cam.fov ?? 40) * Math.PI / 360), hw = hh * (cam.aspect || 0.5625);
  const at = (u: number, v: number, dd = d) => { const p = cam.position.clone().addScaledVector(fw, dd).addScaledVector(rt, u * hw * dd / d).addScaledVector(up, v * hh * dd / d); return [p.x, p.y, p.z] as V3; };
  return <>
    {o.mem && <mesh position={at(0, 0, d * 1.02)} quaternion={q} scale={[2 * hw * 1.14, 2 * hh * 1.14, 1]} renderOrder={40}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={memTex()} transparent depthTest={false} depthWrite={false} fog={false} toneMapped={false} /></mesh>}
    {(o.tags ?? []).map((t, i) => { const text = kv(t.t, lf, ''); if (!text) return null; const w = (t.w ?? 0.5) * 2 * hw, h = w * (t.h ?? 0.155);
      return <mesh key={'tag' + i} position={at(t.u ?? -0.3, t.v ?? 0.8)} quaternion={q} scale={[w, h, 1]} renderOrder={50 + i}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={labelTex(text, t.kind ?? 'paper', 1 / (t.h ?? 0.155))} transparent depthTest={false} depthWrite={false} fog={false} toneMapped={false} /></mesh>; })}
  </>; };
