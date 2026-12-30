// ---------- pasture (q103 Genesis 17, 30 Dec 2026): a bright daylight hill pasture in Canaan where Abram falls on his face ----------
// Layout (m): Abram falls at the origin, facing +x. A big terebinth stands behind him at (-3.4, -4.6); the painted name board is on
// a post at (-0.2, -1.9) and his staff sticks in the ground beside it at (0.95, -1.85). The presence of the LORD is LIGHT ONLY
// (a shaft from the sky, default at (1.35, -0.45), just ahead of the fallen man; never a figure). A flock of sheep and goats grazes all
// round and bolts when he hits the ground. A long ridge closes the north (-z, z = -80): the "many nations" are small lights kindled
// along its crest. The boy with the goat is out at (15.6, -9.3); the goat-hair tents of the camp stand at (24, -22), door toward the
// pasture, an empty cradle basket in the tent door.
// Options (shot.pas; every value can be keyframed): glow / glowY / glowP / wide (light: strength, height of its heart, place, radius
// of the pool on the ground), pool2K / pool2P (the light also resting on a second place), haze (gold dust hanging in the light),
// ring {at, p} (the dust ring of the fall), puff {at, p, k} (a smaller puff), scat 0..1 (the flock bolts outward), stare [x, z, rot]
// (one sheep that turns to stare), goat {p, rot, pull} + rope (a stubborn goat on a rope), name 0..1 (ABRAM -> ABRAHAM: two painted
// letters slide into the board), staff {from, to, t0, t1} (the staff flies and sticks upright), lights 0..1 (ridge lights kindle from
// the middle outward), seed 0..1 (one brighter light apart from and above the line: Galatians 3:16, a labelled picture), flap 0..1
// (the tent door closes), cradle 0..1 (light on the empty cradle basket), thinkK / thinkP (a thought bubble: cradle + "100"),
// scrollK / scrollP (a scroll label: PAUL, IN GALATIANS / SEE GALATIANS 3:16), print (the flattened dusty patch with his face-print),
// canaan (the boundary stone by the path; its word is an engine Sign).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {IB, ICyl, T} from './World';

type V3 = [number, number, number];
export type PasO = {glow?: number; glowY?: number; glowP?: [number, number]; wide?: number; pool2K?: number; pool2P?: [number, number]; haze?: number;
  ring?: {at: number; p: [number, number]; k?: number}; puff?: {at: number; p: [number, number]; k?: number}; scat?: number; /** the flock stands still wherever `scat` has put it (no running) */ calm?: boolean; stare?: V3; stareYaw?: number; goat?: {p: [number, number]; rot: number; pull?: number}; /** how hard the goat digs in (keyframable; overrides goat.pull) */ goatPull?: number; rope?: V3;
  name?: number; staff?: {from?: V3; to: V3; t0?: number; t1?: number; h?: number} | false; lights?: number; seed?: number; flap?: number; cradle?: number;
  thinkK?: number; thinkP?: V3; thinkS?: number; scrollK?: number; scrollP?: V3; scrollS?: number; print?: boolean; canaan?: boolean; /** hide the flock (camp close-ups) */ noFlock?: boolean};
export const P_BOARD: V3 = [-0.2, 0, -1.9], P_STAFF: V3 = [0.95, 0, -1.85], P_TREE: V3 = [-3.4, 0, -4.6], P_CAMP: V3 = [24, 0, -22], P_GLOW: [number, number] = [1.35, -0.45], P_CANAAN: V3 = [-1.9, 0, 3.4];
export const CAMP_R = -0.62; // the big tent is turned so its door looks back toward the pasture
/** a point given in the big tent's own frame (x along the front, z out of the door) -> world */
export const campAt = (x: number, z: number, y = 0): V3 => [P_CAMP[0] + x * Math.cos(CAMP_R) + z * Math.sin(CAMP_R), y, P_CAMP[2] - x * Math.sin(CAMP_R) + z * Math.cos(CAMP_R)];
export const RIDGE_Z = -80;

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// the north ridge: a row of rounded heights; ridgeY = its skyline (the lights of the promise sit on it)
const RB = Array.from({length: 15}).map((_, j) => ({x: -196 + 28 * j, w: 23 + rnd(j + 950) * 10, h: 12 + rnd(j + 960) * 7}));
export const ridgeY = (x: number) => Math.max(5, ...RB.map((b) => Math.abs(x - b.x) < b.w ? -3 + b.h * Math.sqrt(1 - ((x - b.x) / b.w) ** 2) : -99));
const TC: Record<string, THREE.Texture> = {};
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] | null = [1, 1]) => {
  const k = key + (rep ? rep.join('x') : ''); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const shade = (hex: string, k: number) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
const INK = new THREE.MeshBasicMaterial({color: '#160e08', side: THREE.BackSide});
const PLUM = '#241726';
// spring grass after the rains: fresh green with sun-dried gold patches and darker clumps
const grassDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#86b04a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(${i % 3 === 0 ? '212,196,96' : i % 3 === 1 ? '92,138,52' : '150,186,84'},${0.16 + rnd(i) * 0.16})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 30 + rnd(i + 3) * 70, 18 + rnd(i + 4) * 40, rnd(i + 5) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 2200; i++) { const d = rnd(i) > 0.5; g.strokeStyle = `rgba(${d ? '58,104,40' : '196,214,110'},${0.2 + rnd(i + 5) * 0.25})`; g.lineWidth = 1.6 + rnd(i + 9) * 1.6; const x = rnd(i + 1) * w, y = rnd(i + 2) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i + 3) - 0.5) * 7, y - 6 - rnd(i + 4) * 9); g.stroke(); } };
const dirtDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.clearRect(0, 0, w, h); const q = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  q.addColorStop(0, 'rgba(226,198,146,1)'); q.addColorStop(0.55, 'rgba(218,188,134,0.95)'); q.addColorStop(0.8, 'rgba(196,176,112,0.5)'); q.addColorStop(1, 'rgba(170,180,90,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 1)) * w * 0.42; g.fillStyle = `rgba(${rnd(i + 2) > 0.5 ? '150,116,72' : '250,232,190'},${0.12 + rnd(i + 3) * 0.2})`; g.beginPath(); g.ellipse(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 2 + rnd(i + 4) * 7, 1 + rnd(i + 5) * 3, a, 0, 7); g.fill(); } };
// the print he leaves: flattened dust, the round of a head, a nose, two knee hollows, two hand marks
const printDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.clearRect(0, 0, w, h); const dk = 'rgba(120,88,52,0.55)', md = 'rgba(150,112,68,0.4)';
  const q = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); q.addColorStop(0, 'rgba(236,212,160,0.95)'); q.addColorStop(0.7, 'rgba(226,200,146,0.7)'); q.addColorStop(1, 'rgba(210,190,130,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  g.fillStyle = md; g.beginPath(); g.ellipse(w * 0.4, h * 0.5, w * 0.2, h * 0.2, 0, 0, 7); g.fill(); // the body
  g.fillStyle = dk; g.beginPath(); g.ellipse(w * 0.7, h * 0.5, w * 0.085, h * 0.13, 0, 0, 7); g.fill(); // the face
  g.fillStyle = 'rgba(90,62,36,0.7)'; g.beginPath(); g.ellipse(w * 0.735, h * 0.5, w * 0.018, h * 0.03, 0, 0, 7); g.fill(); for (const s of [-1, 1]) { g.beginPath(); g.ellipse(w * 0.7, h * (0.5 + s * 0.06), w * 0.012, h * 0.018, 0, 0, 7); g.fill(); }
  g.fillStyle = dk; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(w * 0.8, h * (0.5 + s * 0.2), w * 0.035, h * 0.04, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(w * 0.25, h * (0.5 + s * 0.1), w * 0.04, h * 0.05, 0, 0, 7); g.fill(); } };
const goatDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#3a2c26'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { g.fillStyle = (x / 64) % 4 === 0 ? '#7a5e46' : (x / 64) % 4 === 2 ? '#54402f' : '#2e221e'; g.fillRect(x, 0, 60, h); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,230,200' : '0,0,0'},${0.03 + rnd(i + 3) * 0.06})`; g.fillRect(rnd(i + 7) * w, rnd(i + 11) * h, 2 + rnd(i) * 26, 2); } };
const weaveDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#c9a05c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? 0 : 16; x < w; x += 32) { g.fillStyle = 'rgba(110,72,34,0.45)'; g.fillRect(x, y, 16, 14); g.fillStyle = 'rgba(255,236,190,0.25)'; g.fillRect(x + 16, y, 16, 3); } };
const rugDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { const cs = ['#a83a2c', '#e8d8a8', '#2e5a7a', '#e0a83a', '#a83a2c']; cs.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / cs.length, w, h / cs.length + 1); });
  g.strokeStyle = PLUM; g.lineWidth = 4; for (let x = 16; x < w; x += 40) { g.beginPath(); g.moveTo(x, h * 0.42); g.lineTo(x + 14, h * 0.5); g.lineTo(x, h * 0.58); g.lineTo(x - 14, h * 0.5); g.closePath(); g.stroke(); } };
const glowTex = () => ctex('pa_glow', 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,0.55)'); q.addColorStop(0.6, 'rgba(255,255,255,0.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }, null);
const puffTex = () => ctex('pa_puff', 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,0.95)'); q.addColorStop(0.55, 'rgba(255,255,255,0.7)'); q.addColorStop(0.85, 'rgba(255,255,255,0.18)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }, null);
const shaftTex = () => ctex('pa_shaft', 64, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.3, 'rgba(255,255,255,0.45)'); q.addColorStop(0.88, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,255,255,${0.05 + rnd(i) * 0.1})`; g.fillRect(rnd(i + 3) * 60, 0, 2 + rnd(i + 6) * 5, 256); } }, null);
// the name board: ABRAM, then two fresh gold letters slide in: ABRAHAM (Genesis 17:5)
const boardTex = (name: number) => { const q = Math.round(cl(name) * 24); return ctex('pa_board' + q, 1024, 280, (g, W, H) => { const k = q / 24, e = k * k * (3 - 2 * k);
  g.fillStyle = '#9a6a3c'; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 9) { g.strokeStyle = 'rgba(60,34,16,0.28)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y + rnd(y) * 4); g.bezierCurveTo(W / 3, y + 6, W * 0.6, y - 6, W, y + rnd(y + 1) * 4); g.stroke(); }
  for (const x of [W * 0.34, W * 0.67]) { g.strokeStyle = 'rgba(40,22,10,0.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 3, H); g.stroke(); }
  g.strokeStyle = PLUM; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14);
  const lw = W / 7.9, fs = H * 0.66; g.font = `900 ${fs}px Poppins, Arial Black, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const put = (ch: string, slot: number, c: string, dy = 0, al = 1) => { g.save(); g.globalAlpha = al; g.lineWidth = 12; g.strokeStyle = 'rgba(40,20,10,0.85)'; g.lineJoin = 'round'; g.strokeText(ch, W / 2 + slot * lw, H / 2 + 8 + dy); g.fillStyle = c; g.fillText(ch, W / 2 + slot * lw, H / 2 + 8 + dy); g.restore(); };
  'ABRA'.split('').forEach((ch, i) => put(ch, i - 2 - e, '#fff3dc')); put('M', 2 + e, '#fff3dc');
  if (k > 0.3) { const t = cl((k - 0.3) / 0.7), b = 1 - Math.pow(1 - t, 3), over = Math.sin(t * Math.PI) * 14; put('H', 1, '#ffd24a', -(1 - b) * H * 0.95 + over, cl(t * 3)); const t2 = cl((k - 0.42) / 0.58), b2 = 1 - Math.pow(1 - t2, 3); put('A', 2, '#ffd24a', -(1 - b2) * H * 0.95 + Math.sin(t2 * Math.PI) * 14, cl(t2 * 3)); }
}, null); };
// a thought, not speech (Genesis 17:17, "said in his heart"): a cradle and the number 100 in a cloud bubble
const thinkTex = () => ctex('pa_think', 640, 560, (g, W, H) => { g.clearRect(0, 0, W, H);
  const cloud = () => { g.beginPath(); for (const [x, y, r] of [[200, 210, 130], [330, 170, 150], [450, 230, 130], [260, 300, 140], [400, 310, 140], [140, 270, 90], [510, 290, 90]]) { g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2); } };
  g.save(); cloud(); g.lineWidth = 26; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.stroke(); g.fillStyle = '#fffaf0'; g.fill(); g.restore();
  for (const [x, y, r] of [[150, 470, 34], [96, 526, 20]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#fffaf0'; g.fill(); g.lineWidth = 11; g.strokeStyle = PLUM; g.stroke(); }
  // the cradle: a basket on two rockers, a folded cloth, nobody in it
  g.save(); g.translate(205, 250); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-92, -34); g.lineTo(92, -34); g.lineTo(72, 42); g.lineTo(-72, 42); g.closePath(); g.fillStyle = '#c9954e'; g.fill(); g.lineWidth = 11; g.strokeStyle = PLUM; g.stroke();
  g.beginPath(); g.moveTo(-92, -34); g.quadraticCurveTo(-96, -92, -40, -86); g.lineTo(-40, -34); g.closePath(); g.fillStyle = '#b07e3c'; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,34,16,0.5)'; g.lineWidth = 5; for (const y of [-12, 12]) { g.beginPath(); g.moveTo(-80, y); g.lineTo(80, y); g.stroke(); }
  g.strokeStyle = PLUM; g.lineWidth = 12; g.beginPath(); g.moveTo(-104, 46); g.quadraticCurveTo(0, 96, 104, 46); g.stroke();
  g.fillStyle = '#f4ecd8'; g.beginPath(); g.ellipse(26, -36, 56, 13, 0, 0, 7); g.fill(); g.lineWidth = 7; g.stroke(); g.restore();
  g.font = '900 150px Poppins, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeStyle = '#fffaf0'; g.strokeText('100', 420, 262); g.fillStyle = '#b0462e'; g.fillText('100', 420, 262);
}, null);
// a scroll that names the later writer (interpretation is labelled in the picture; this is not a Scripture badge)
const scrollTex = (k0: number) => { const q = Math.round(cl(k0) * 16); return ctex('pa_scroll' + q, 900, 420, (g, W, H) => { g.clearRect(0, 0, W, H); const k = q / 16, half = 40 + (W / 2 - 70) * k;
  g.save(); g.beginPath(); g.rect(W / 2 - half, 50, half * 2, H - 100); g.clip(); g.fillStyle = '#f4e6c2'; g.fillRect(0, 50, W, H - 100);
  for (let y = 70; y < H - 60; y += 26) { g.strokeStyle = 'rgba(120,84,40,0.1)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.font = '900 74px Poppins, Arial Black, sans-serif'; g.fillText('PAUL, IN GALATIANS', W / 2, 150, W - 190);
  g.fillStyle = '#7a2e20'; g.beginPath(); g.roundRect(W / 2 - 300, 216, 600, 96, 48); g.fill(); g.fillStyle = '#fff3dc'; g.font = '900 54px Poppins, Arial Black, sans-serif'; g.fillText('SEE GALATIANS 3:16', W / 2, 266); g.restore();
  g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeRect(W / 2 - half, 50, half * 2, H - 100);
  for (const s of [-1, 1]) { const x = W / 2 + s * half; g.fillStyle = '#d8c08a'; g.beginPath(); g.roundRect(x - 30, 22, 60, H - 44, 26); g.fill(); g.stroke(); g.fillStyle = '#7a5232'; for (const y of [10, H - 34]) { g.beginPath(); g.roundRect(x - 14, y, 28, 24, 8); g.fill(); g.stroke(); } }
}, null); };

const Slab: React.FC<{p: V3; s: V3; rot: V3; c?: string; map?: THREE.Texture; ink?: number}> = ({p, s, rot, c = '#fff', map, ink = 0.04}) => <group position={p} rotation={rot}>
  <mesh castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} map={map} roughness={0.95} /></mesh>
  {ink > 0 && <mesh material={INK}><boxGeometry args={[s[0] + ink, s[1] + ink, s[2] + ink]} /></mesh>}</group>;
const Rock: React.FC<{p: V3; s: V3; c?: string; r?: number}> = ({p, s, c = '#cdbfa2', r = 0}) => { const m = Math.max(s[0], s[1], s[2]);
  return <group position={p} rotation={[0, r, 0]} scale={s}><mesh castShadow receiveShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color={c} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={1 + Math.min(0.06, 0.035 / m)}><dodecahedronGeometry args={[1, 1]} /></mesh></group>; };
const Blob: React.FC<{p: V3; s: V3; c: string; ink?: number; flat?: boolean}> = ({p, s, c, ink = 0.03, flat}) => <group position={p}>
  <mesh castShadow scale={s}><sphereGeometry args={[1, 12, 9]} /><meshStandardMaterial color={c} roughness={1} flatShading={flat} /></mesh>
  {ink > 0 && <mesh material={INK} scale={[s[0] + ink, s[1] + ink, s[2] + ink]}><sphereGeometry args={[1, 12, 9]} /></mesh>}</group>;
const Jar: React.FC<{p: V3; s?: number; c?: string}> = ({p, s = 1, c = '#b0703e'}) => <group position={p} scale={s}><mesh castShadow position={[0, 0.3, 0]} scale={[1, 1.3, 1]}><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color={c} roughness={0.85} /></mesh>
  <mesh material={INK} position={[0, 0.3, 0]} scale={[1.06, 1.36, 1.06]}><sphereGeometry args={[0.22, 14, 10]} /></mesh><ICyl p={[0, 0.62, 0]} r0={0.09} r1={0.12} h={0.12} c={shade(c, 0.9)} ink={0.02} /></group>;
const Bird: React.FC<{p: V3; fl: number; rot: number}> = ({p, fl, rot}) => <group position={p} rotation={[0, rot, 0]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.32]} rotation={[sd * (Math.PI / 2 + fl), 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.13, 0.75, 3]} /><meshBasicMaterial color="#3a2a34" /></mesh>)}</group>;

// the terebinth: a thick, twisted trunk, heavy boughs, a broad dark crown that moves a little in the air
const Terebinth: React.FC<{p: V3; f: number; s?: number}> = ({p, f, s = 1}) => <group position={p} scale={s}>
  {[[0, 1.3, 0, 0.38, 0.6, 2.7, 0.1, 0], [0.5, 3.3, 0.1, 0.2, 0.32, 2.2, -0.62, 0.2], [-0.7, 3.2, -0.1, 0.18, 0.3, 2.3, 0.72, -0.2], [0.1, 3.5, 0.5, 0.15, 0.24, 2.0, 0.12, 0.6], [1.5, 4.3, 0.3, 0.1, 0.16, 1.8, -1.05, 0.1], [-1.7, 4.2, 0.2, 0.09, 0.15, 1.8, 1.1, 0]].map(([x, y, z, r1, r0, h, tz, tx], i) => <group key={i} position={[x, y, z]} rotation={[tx, 0, tz]}>
    <mesh castShadow><cylinderGeometry args={[r1, r0, h, 8]} /><meshStandardMaterial color={i % 2 ? '#5c4632' : '#66503a'} roughness={1} flatShading /></mesh>
    <mesh material={INK}><cylinderGeometry args={[r1 + 0.035, r0 + 0.035, h + 0.04, 8]} /></mesh></group>)}
  {[[-0.5, 0.25, 0.5, 0.5, 0.26, 0.4], [0.55, 0.2, 0.35, 0.42, 0.22, 0.36], [0.1, 0.18, -0.6, 0.4, 0.2, 0.34]].map(([x, y, z, a, b, c], i) => <Blob key={'rt' + i} p={[x, y, z]} s={[a, b, c]} c="#5c4632" flat />)}
  {[[0, 5.6, 0, 2.7], [2.2, 5.0, 0.5, 1.9], [-2.4, 5.0, 0.2, 2.0], [0.6, 6.5, -0.6, 1.9], [-0.9, 6.3, 0.9, 1.7], [1.4, 5.5, -1.7, 1.7], [-1.6, 5.4, -1.5, 1.7], [3.4, 4.5, -0.4, 1.2], [-3.6, 4.5, -0.2, 1.3], [0.2, 4.7, 1.9, 1.5]].map(([x, y, z, r], j) => <group key={'c' + j} position={[x + Math.sin(f * 0.022 + j) * 0.05, y + Math.sin(f * 0.035 + j * 2) * 0.03, z]}>
    <mesh castShadow scale={[1, 0.62, 1]}><sphereGeometry args={[r, 11, 8]} /><meshStandardMaterial color={['#4f7430', '#5f8438', '#456a2c', '#6a8f3e'][j % 4]} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={[1.025, 0.645, 1.025]}><sphereGeometry args={[r, 11, 8]} /></mesh></group>)}
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.6, 0.02, 0.4]}><circleGeometry args={[4.6, 28]} /><meshBasicMaterial map={glowTex()} color="#1c3a1c" transparent opacity={0.34} depthWrite={false} /></mesh>
</group>;
const Oak: React.FC<{p: V3; f: number; s?: number; i: number}> = ({p, f, s = 1, i}) => <group position={p} scale={s}>
  <ICyl p={[0, 1.1, 0]} r0={0.26} r1={0.16} h={2.2} c="#5c4632" seg={7} />
  {[[0, 3.0, 0, 1.7], [-1.1, 2.6, 0.3, 1.1], [1.2, 2.7, -0.2, 1.2], [0.2, 3.7, 0.2, 1.1]].map(([a, b, c, r], j) => <group key={j} position={[a + Math.sin(f * 0.02 + j + i) * 0.03, b, c]}><mesh castShadow scale={[1, 0.7, 1]}><sphereGeometry args={[r, 9, 7]} /><meshStandardMaterial color={(i + j) % 2 ? '#557a34' : '#638a3c'} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={[1.03, 0.73, 1.03]}><sphereGeometry args={[r, 9, 7]} /></mesh></group>)}</group>;

// one animal of the flock. kind 0 = sheep (cream wool, dark face), 1 = brown goat, 2 = black goat. run 0..1 = galloping; graze 0..1 = head down
const Animal: React.FC<{p: V3; rot: number; kind: number; run?: number; graze?: number; f: number; i: number; s?: number; lean?: number; headYaw?: number; chew?: boolean}> = ({p, rot, kind, run = 0, graze = 0, f, i, s = 1, lean = 0, headYaw = 0, chew}) => {
  const sheep = kind === 0, body = sheep ? ['#f3ead8', '#ece0c8', '#f7f0e2'][i % 3] : kind === 1 ? '#8a6444' : '#352a26', headC = sheep ? '#4a3a36' : kind === 1 ? '#6a4a30' : '#241c1a';
  const ph = f * 0.75 + i * 1.7, hop = Math.abs(Math.sin(ph)) * 0.2 * run, pitch = Math.sin(ph * 2) * 0.12 * run + lean;
  const nod = graze * (0.75 + 0.08 * Math.sin(f * 0.21 + i)), hy = 0.14 - nod * 0.36;
  return <group position={[p[0], p[1] + hop, p[2]]} rotation={[0, rot, 0]} scale={s}><group position={[0, 0.5, 0]} rotation={[0, 0, pitch]}>
    <Blob p={[0, 0, 0]} s={sheep ? [0.46, 0.33, 0.3] : [0.44, 0.27, 0.23]} c={body} ink={0.035} />
    {sheep && [[-0.2, 0.22, 0.05, 0.19], [0.08, 0.25, -0.06, 0.2], [0.28, 0.18, 0.04, 0.16], [-0.34, 0.06, -0.02, 0.16]].map(([x, y, z, r], j) => <mesh key={j} position={[x, y, z]}><sphereGeometry args={[r, 8, 6]} /><meshStandardMaterial color={body} roughness={1} flatShading /></mesh>)}
    <group position={[0.42, hy, 0]} rotation={[0, headYaw, -nod * 1.0 + (chew ? Math.sin(f * 0.6) * 0.03 : 0)]}>
      <Blob p={[0.1, 0.02, 0]} s={[0.17, 0.125, 0.115]} c={headC} ink={0.03} />
      {[-1, 1].map((sd) => <mesh key={sd} position={[0.0, 0.08, sd * 0.12]} rotation={[sd * 0.9 + (chew ? Math.sin(f * 0.3 + sd) * 0.25 : 0), 0, -0.3]} scale={[0.5, 1, 1]}><coneGeometry args={[0.05, 0.16, 5]} /><meshStandardMaterial color={headC} roughness={1} /></mesh>)}
      {[-1, 1].map((sd) => <mesh key={'e' + sd} position={[0.17, 0.05, sd * 0.075]}><sphereGeometry args={[0.024, 6, 5]} /><meshBasicMaterial color="#fff8e6" /></mesh>)}
      {[-1, 1].map((sd) => <mesh key={'p' + sd} position={[0.188, 0.05, sd * 0.078]}><sphereGeometry args={[0.012, 5, 4]} /><meshBasicMaterial color="#160e08" /></mesh>)}
      {!sheep && <>{[-1, 1].map((sd) => <mesh key={'h' + sd} position={[-0.02, 0.17, sd * 0.06]} rotation={[sd * 0.25, 0, 0.75]}><coneGeometry args={[0.03, 0.26, 5]} /><meshStandardMaterial color="#d8cdb4" roughness={0.8} /></mesh>)}
        <mesh position={[0.16, -0.12, 0]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.035, 0.14, 5]} /><meshStandardMaterial color={shade(headC, 1.4)} /></mesh></>}
    </group>
    {[[0.26, 0.1, 0], [0.26, -0.1, Math.PI], [-0.26, 0.1, Math.PI], [-0.26, -0.1, 0]].map(([x, z, o], j) => <group key={'l' + j} position={[x, -0.2, z]} rotation={[0, 0, Math.sin(ph + o) * 0.85 * run]}>
      <mesh position={[0, -0.16, 0]}><cylinderGeometry args={[0.032, 0.026, 0.34, 6]} /><meshStandardMaterial color={sheep ? '#3a2e2a' : shade(body, 0.7)} roughness={1} /></mesh></group>)}
    <mesh position={[-0.46, sheep ? 0.02 : 0.14, 0]}><sphereGeometry args={[sheep ? 0.07 : 0.045, 6, 5]} /><meshStandardMaterial color={body} roughness={1} /></mesh>
  </group>
    <mesh position={[0, 0.012 - hop, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.15, 0.7, 1]}><circleGeometry args={[0.42, 16]} /><meshBasicMaterial color="#1c2a1c" transparent opacity={0.3} depthWrite={false} /></mesh></group>;
};

// a goat-hair tent: low and wide, striped, with a front awning; `flap` 0..1 lets the door curtain down (nothing inside is ever shown)
const Tent: React.FC<{p: V3; r?: number; s?: number; flap?: number; f: number; big?: boolean}> = ({p, r = 0, s = 1, flap = 0, f, big}) => { const goat = ctex('pa_goat', 512, 256, goatDraw, [3, 1]); const fh = 0.3 + 1.62 * cl(flap);
  return <group position={p} rotation={[0, r, 0]} scale={s}>
    <Slab p={[0, 1.95, -0.95]} s={[5.6, 0.07, 2.4]} rot={[0.42, 0, 0]} map={goat} /><Slab p={[0, 1.95, 0.95]} s={[5.6, 0.07, 2.4]} rot={[-0.42, 0, 0]} map={goat} />
    <Slab p={[0, 1.2, -2.05]} s={[5.6, 1.7, 0.06]} rot={[0.12, 0, 0]} map={goat} />
    <Slab p={[-2.78, 1.05, 0]} s={[0.06, 2.0, 4.0]} rot={[0, 0, 0]} map={goat} /><Slab p={[2.78, 1.05, 0]} s={[0.06, 2.0, 4.0]} rot={[0, 0, 0]} map={goat} />
    <Slab p={[-1.75, 1.0, 2.02]} s={[2.1, 1.9, 0.05]} rot={[-0.1, 0, 0]} map={goat} /><Slab p={[1.95, 1.0, 2.02]} s={[1.7, 1.9, 0.05]} rot={[-0.1, 0, 0]} map={goat} />
    <IB p={[0.2, 1.0, 1.55]} s={[1.9, 1.9, 0.05]} c="#1c1410" ink={0} />
    <Slab p={[0.2 + Math.sin(f * 0.05) * 0.01, 1.96 - fh / 2, 2.06]} s={[1.86, fh, 0.05]} rot={[-0.06 + Math.sin(f * 0.07) * 0.015, 0, 0]} c="#ffffff" map={ctex('pa_goat', 512, 256, goatDraw, [1, 1])} ink={0.035} />
    {big && <Slab p={[0.3, 2.1, 3.0]} s={[3.6, 0.05, 2.0]} rot={[0.16, 0, 0]} map={goat} />}
    {(big ? [[-1.4, 3.9], [2.0, 3.9], [-2.7, 0], [2.7, 0]] : [[-2.7, 0], [2.7, 0]]).map(([x, z], i) => <ICyl key={i} p={[x, 0.98, z]} r0={0.05} h={1.96} c="#6a4a2e" seg={8} ink={0.02} />)}
    {[[-3.6, 3.2], [3.6, 3.2], [-3.6, -3.0], [3.6, -3.0]].map(([x, z], i) => <group key={'rp' + i}><mesh position={[x * 0.88, 0.95, z * 0.82]} rotation={[z > 0 ? 0.9 : -0.9, 0, x > 0 ? -0.5 : 0.5]}><cylinderGeometry args={[0.012, 0.012, 2.6, 4]} /><meshBasicMaterial color="#2a1e16" /></mesh>
      <mesh position={[x * 1.06, 0.08, z * 1.06]} rotation={[0, 0, x > 0 ? -0.4 : 0.4]}><cylinderGeometry args={[0.02, 0.012, 0.22, 5]} /><meshStandardMaterial color="#6a4a2e" /></mesh></group>)}
  </group>; };
// the empty cradle basket: woven, a folded cloth in it, a carrying handle
const Cradle: React.FC<{p: V3; r?: number; glow?: number; f: number}> = ({p, r = 0, glow = 0, f}) => <group position={p} rotation={[0, r, 0]}>
  <group scale={[1, 1, 0.66]}><mesh castShadow position={[0, 0.2, 0]}><cylinderGeometry args={[0.46, 0.36, 0.36, 18, 1, true]} /><meshStandardMaterial map={ctex('pa_weave', 256, 64, weaveDraw, [5, 1])} roughness={1} side={THREE.DoubleSide} /></mesh>
    <mesh material={INK} position={[0, 0.2, 0]}><cylinderGeometry args={[0.49, 0.39, 0.4, 18]} /></mesh>
    <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.46, 0.035, 6, 22]} /><meshStandardMaterial color="#a87a3e" roughness={1} /></mesh>
    <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.37, 18]} /><meshStandardMaterial color="#8a6234" roughness={1} /></mesh>
    <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.41, 18]} /><meshStandardMaterial color="#f4ecd8" roughness={1} emissive="#ffe2a0" emissiveIntensity={0.25 * glow} /></mesh></group>
  <IB p={[-0.2, 0.25, 0]} s={[0.2, 0.07, 0.3]} c="#ffffff" ink={0.015} />
  <mesh position={[0, 0.38, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.3, 0.022, 6, 18, Math.PI]} /><meshStandardMaterial color="#8a6234" roughness={1} /></mesh>
  {glow > 0.01 && <><sprite position={[0, 0.5, 0]} scale={[2.2, 2.2, 1]}><spriteMaterial map={glowTex()} color="#ffd98a" transparent opacity={Math.min(0.42, 0.42 * glow)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}><circleGeometry args={[1.5, 24]} /><meshBasicMaterial map={glowTex()} color="#ffe6a8" transparent opacity={Math.min(0.5, 0.5 * glow)} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>
    {Array.from({length: 14}).map((_, i) => { const a = rnd(i + 50) * 6.28 + f * 0.01, rr = 0.2 + rnd(i + 60) * 0.7, y = 0.25 + ((rnd(i + 70) * 1.6 + f * (0.006 + rnd(i + 80) * 0.008)) % 1.6), sc = 0.05 + rnd(i + 90) * 0.07;
      return <sprite key={i} position={[Math.cos(a) * rr, y, Math.sin(a) * rr]} scale={[sc, sc, 1]}><spriteMaterial map={glowTex()} color="#fff4c8" transparent opacity={glow * (0.5 + 0.4 * Math.sin(f * 0.17 + i * 1.7))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}</>}
</group>;

type Beast = {hx: number; hz: number; fx: number; fz: number; rot: number; frot: number; kind: number; s: number; d: number; i: number};
export const Pasture: React.FC<{f: number; lf: number; light: string; voice?: number; o?: PasO}> = ({f, lf, light, voice = 0, o = {}}) => {
  const aft = light === 'RCAFT' || light === 'RCGOLD';
  const grass = ctex('pa_grass', 512, 512, grassDraw, [70, 70]);
  // the flock: grazing in a loose ring round the terebinth knoll; each one bolts straight away from the fall
  const flock = useMemo(() => { const out: Beast[] = []; for (let i = 0; out.length < 24 && i < 200; i++) { const a = i * 2.39996 + 0.4, r = 1.9 + (i % 6) * 0.62 + rnd(i + 3) * 0.5, hx = Math.cos(a) * r, hz = Math.sin(a) * r * 0.9 - 0.3;
      if (hz > 0.7 && Math.abs(hx) < 3.4 + hz * 0.6) continue; // the cameras work from the +z side: keep that wedge clear if (Math.hypot(hx - P_BOARD[0], hz - P_BOARD[2]) < 1.5 || Math.hypot(hx - P_BOARD[0] + 1.14, hz - P_BOARD[2] - 0.6) < 1.5 || Math.hypot(hx - P_TREE[0], hz - P_TREE[2]) < 1.3 || Math.hypot(hx - P_GLOW[0], hz - P_GLOW[1]) < 1.2 || Math.hypot(hx - P_STAFF[0], hz - P_STAFF[2]) < 0.9 || Math.hypot(hx - P_CANAAN[0], hz - P_CANAAN[2]) < 1.2) continue;
      const fl = 5.5 + rnd(i + 20) * 4.5, n = Math.hypot(hx, hz), ja = (rnd(i + 31) - 0.5) * 0.5, dx = hx / n * Math.cos(ja) - hz / n * Math.sin(ja), dz = hx / n * Math.sin(ja) + hz / n * Math.cos(ja);
      out.push({hx, hz, fx: hx + dx * fl, fz: hz + dz * fl, rot: rnd(i + 40) * 6.28, frot: Math.atan2(-dz, dx), kind: i % 5 === 3 ? 1 : i % 11 === 6 ? 2 : 0, s: 0.86 + rnd(i + 50) * 0.3, d: rnd(i + 60) * 0.22, i}); } return out; }, []);
  // grass blades and flowers as two instanced meshes (static), plus a few moving tufts near the fall
  const blades = useMemo(() => { const N = 2600, im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.03, 0.38, 4), new THREE.MeshStandardMaterial({roughness: 1}), N), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
    for (let i = 0; i < N; i++) { const near = i < 1500, x = (rnd(i + 2000) - 0.5) * (near ? 26 : 90) + (near ? 1 : 8), z = (rnd(i + 2100) - 0.5) * (near ? 22 : 80) - (near ? 0 : 8), k = 0.6 + rnd(i + 2200) * 1.0, bare = Math.hypot(x, z) < 1.25;
      e.set((rnd(i + 5) - 0.5) * 0.5, rnd(i) * 6, (rnd(i + 7) - 0.5) * 0.6); q.setFromEuler(e); m.compose(new THREE.Vector3(x, bare ? -1 : 0.17 * k, z), q, new THREE.Vector3(k, k, k)); im.setMatrixAt(i, m);
      im.setColorAt(i, c.set(['#4f8a34', '#6aa040', '#7fae4a', '#a8b458', '#5a9438'][i % 5])); }
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; return im; }, []);
  const flowers = useMemo(() => { const N = 700, im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 5), new THREE.MeshBasicMaterial({toneMapped: false}), N), m = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < N; i++) { const near = i < 380, x = (rnd(i + 900) - 0.5) * (near ? 24 : 80) + (near ? 1 : 8), z = (rnd(i + 1000) - 0.5) * (near ? 20 : 70) - (near ? 0 : 8), k = 0.7 + rnd(i + 1100) * 0.9, bare = Math.hypot(x, z) < 1.3;
      m.compose(new THREE.Vector3(x, bare ? -1 : 0.16 + rnd(i + 1200) * 0.16, z), new THREE.Quaternion(), new THREE.Vector3(k, k * 0.7, k)); im.setMatrixAt(i, m); im.setColorAt(i, c.set(['#e23a2a', '#f4cf3a', '#e23a2a', '#fbf6ee', '#e86a9a', '#f4cf3a', '#8a6ad8'][i % 7])); }
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; return im; }, []);
  const hills = useMemo(() => Array.from({length: 22}).map((_, i) => { const a = i / 22 * Math.PI * 2 + rnd(i) * 0.2, d = 105 + rnd(i + 30) * 60; return {x: Math.cos(a) * d, z: Math.sin(a) * d, w: 34 + rnd(i + 60) * 36, h: 9 + rnd(i + 90) * 13}; }).filter((q) => !(q.z < -60 && Math.abs(q.x) < 120)), []);
  const g = Math.max(0, o.glow ?? 0) * (1 + 0.3 * voice), gy = o.glowY ?? 2.6, gp = o.glowP ?? P_GLOW, wide = o.wide ?? 2.3, pulse = 1 + 0.05 * Math.sin(lf * 0.21) + 0.03 * Math.sin(lf * 0.47) + 0.1 * voice;
  const scat = cl(o.scat ?? 0), haze = cl(o.haze ?? 0), lights = cl(o.lights ?? 0), seed = cl(o.seed ?? 0);
  const st = o.staff === false ? null : (o.staff ?? {to: P_STAFF});
  let sp: V3 | null = null, sr = 0, sland = 999; if (st) { const t0 = st.t0 ?? 0, t1 = st.t1 ?? 0, t = st.from && t1 > t0 ? cl((lf - t0) / (t1 - t0)) : 1; sland = st.from && t1 > t0 ? lf - t1 : 999;
    if (t < 1 && st.from) { sp = [st.from[0] + (st.to[0] - st.from[0]) * t, st.from[1] + (st.to[1] - st.from[1]) * t + (st.h ?? 0) * 4 * t * (1 - t), st.from[2] + (st.to[2] - st.from[2]) * t]; sr = (1 - t) * (1 - t) * 9 + (1 - t) * 0.8; }
    else { sp = st.to; sr = sland < 40 ? Math.sin(sland * 0.95) * 0.22 * Math.exp(-sland / 7) : 0; } }
  const ringA = o.ring ? lf - o.ring.at : -1, puffA = o.puff ? lf - o.puff.at : -1;
  const sunDir: [number, number] = aft ? [0.42, -0.5] : [0.33, -0.44]; // the way shadows fall on the ground (x, z per metre of height)
  return <>
    {/* ground: spring grass, the worn dusty patch where he falls, a sheep track to the camp */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[700, 700]} /><meshStandardMaterial map={grass} roughness={1} color={aft ? '#fff2d8' : '#ffffff'} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0.3]} position={[0.1, 0.012, 0]} receiveShadow><planeGeometry args={[4.4, 3.4]} /><meshStandardMaterial map={ctex('pa_dirt', 256, 256, dirtDraw, null)} transparent roughness={1} depthWrite={false} /></mesh>
    {[[5, -3.4, 0.55, 9], [12, -8.4, 0.62, 9], [19, -15, 0.75, 11], [-5.5, 6, -0.6, 10], [-12, 13, -0.75, 12]].map(([x, z, r, l], i) => <mesh key={'tk' + i} rotation={[-Math.PI / 2, 0, r]} position={[x, 0.011, z]} receiveShadow><planeGeometry args={[1.5, l as number]} /><meshStandardMaterial map={ctex('pa_dirt', 256, 256, dirtDraw, null)} transparent opacity={0.8} roughness={1} depthWrite={false} /></mesh>)}
    {o.print && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.1, 0.02, 0]}><planeGeometry args={[2.4, 1.5]} /><meshBasicMaterial map={ctex('pa_print', 512, 320, printDraw, null)} transparent depthWrite={false} /></mesh>}
    <primitive object={blades} /><primitive object={flowers} />
    {Array.from({length: 34}).map((_, i) => { const a = i * 2.4, r = 2.0 + rnd(i + 7) * 3.4, x = Math.cos(a) * r + 0.4, z = Math.sin(a) * r * 0.8 + 0.6; return <group key={'tf' + i} position={[x, 0, z]} scale={0.6 + rnd(i + 9) * 0.6}>{[0, 1, 2, 3, 4].map((j) => <mesh key={j} position={[(j - 2) * 0.05, 0.19, 0]} rotation={[0, 0, (j - 2) * 0.26 + Math.sin(f * 0.06 + i + j) * 0.09]}><coneGeometry args={[0.024, 0.42, 4]} /><meshStandardMaterial color={j % 2 ? '#4f8a34' : '#76aa44'} /></mesh>)}</group>; })}
    {/* the horizon: green shoulders, far blue hills, and the long north ridge */}
    {hills.map((q, i) => <group key={'h' + i} position={[q.x, -q.h * 0.3, q.z]} scale={[q.w, q.h, q.w * 0.75]}><mesh><sphereGeometry args={[1, 16, 8]} /><meshStandardMaterial color={['#8ab45a', '#7ea852', '#96bc64', '#a8b66a'][i % 4]} roughness={1} /></mesh></group>)}
    {[[-170, 150, 100, 30], [-40, 190, 120, 34], [90, 180, 110, 28], [190, 120, 90, 26], [-210, 30, 80, 30], [220, -10, 90, 32]].map(([x, z, w, h], i) => <mesh key={'fh' + i} position={[x, -h * 0.3, z]} scale={[w, h, w * 0.5]}><sphereGeometry args={[1, 18, 10]} /><meshBasicMaterial color={['#8fb0d8', '#9cbce0', '#86a8d0'][i % 3]} fog={false} /></mesh>)}
    <mesh position={[0, -3, RIDGE_Z]} scale={[215, 11, 4]}><sphereGeometry args={[1, 48, 12]} /><meshBasicMaterial color={aft ? '#5f7c74' : '#68907a'} fog={false} /></mesh>
    {RB.map((q, j) => <mesh key={'rb' + j} position={[q.x, -3, RIDGE_Z]} scale={[q.w, q.h, 4]}><sphereGeometry args={[1, 24, 10]} /><meshBasicMaterial color={shade(aft ? '#64827a' : '#6e9680', 0.92 + (j % 3) * 0.07)} fog={false} /></mesh>)}
    {RB.map((q, j) => <mesh key={'rk' + j} position={[q.x, -3, RIDGE_Z - 4]} scale={[q.w + 0.5, q.h + 0.45, 3]}><sphereGeometry args={[1, 24, 10]} /><meshBasicMaterial color="#2c3c4a" fog={false} /></mesh>)}
    {[[-150, -210, 120, 40], [80, -230, 150, 46], [230, -180, 100, 36]].map(([x, z, w, h], i) => <mesh key={'fr' + i} position={[x, -h * 0.3, z]} scale={[w, h, w * 0.4]}><sphereGeometry args={[1, 18, 10]} /><meshBasicMaterial color={['#a4c0e2', '#b0cae8', '#9cb8dc'][i]} fog={false} /></mesh>)}
    {/* the knoll: the terebinth, limestone, other trees */}
    <Terebinth p={P_TREE} f={f} />
    {[[-6.2, 0.4, 0.8], [5.4, -4.6, 0.6], [-4.6, -1.2, 0.35], [3.9, 2.9, 0.3], [-2.6, 5.4, 0.5], [7.5, 3.5, 0.7], [-8.5, -6.5, 0.9], [9.5, -9.5, 0.8], [2.6, -6.2, 0.45]].map(([x, z, k], i) => <Rock key={'rk' + i} p={[x, 0.22 * k, z]} s={[0.9 * k, 0.5 * k, 0.7 * k]} c={['#d6c8aa', '#c8ba9a', '#e0d2b4'][i % 3]} r={i * 1.3} />)}
    {[[-14, -12, 1.2], [12, -18, 1.1], [-20, 6, 1.3], [17, 9, 1.2], [-9, -24, 1.4], [30, -34, 1.4], [38, -14, 1.2], [-30, -20, 1.5], [6, 18, 1.2], [-16, 22, 1.3]].map(([x, z, k], i) => <Oak key={'ok' + i} p={[x, 0, z]} s={k} f={f} i={i} />)}
    {/* the boundary stone by the path (its word is an engine Sign) */}
    {o.canaan && <group position={P_CANAAN} rotation={[0, 0.18, 0.03]}><IB p={[0, 0.62, 0]} s={[1.1, 1.24, 0.3]} c="#ffffff" map={T.plaster('#dccdb0')} ink={0.05} />
      <mesh position={[0, 1.24, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.55, 0.55, 0.3, 16, 1, false, -Math.PI / 2, Math.PI]} /><meshStandardMaterial color="#dccdb0" roughness={1} /></mesh>
      <mesh position={[0, 1.24, 0]} rotation={[Math.PI / 2, 0, 0]} material={INK}><cylinderGeometry args={[0.58, 0.58, 0.35, 16, 1, false, -Math.PI / 2, Math.PI]} /></mesh>
      {[[-0.6, 0.25, 0.28], [0.62, -0.1, 0.22], [0.1, 0.36, 0.18]].map(([x, z, k], i) => <Rock key={i} p={[x, k * 0.5, z]} s={[k * 1.2, k * 0.8, k]} c={['#c8b894', '#b8a884', '#d4c4a0'][i]} r={i * 1.7} />)}</group>}
    {/* the name board on its post, and the staff */}
    <group position={P_BOARD} rotation={[0, 0.1, 0]}>
      <ICyl p={[0, 0.6, -0.07]} r0={0.07} r1={0.06} h={1.2} c="#6a4a2e" seg={8} ink={0.025} />
      <IB p={[0, 0.95, 0]} s={[1.7, 0.46, 0.07]} c="#8a5c32" ink={0.045} />
      <mesh position={[0, 0.95, 0.04]}><planeGeometry args={[1.66, 0.43]} /><meshBasicMaterial map={boardTex(o.name ?? 0)} toneMapped={false} /></mesh>
      {[-0.66, 0.66].map((x) => <mesh key={x} position={[x, 0.95, 0.045]}><sphereGeometry args={[0.022, 6, 5]} /><meshStandardMaterial color="#3a2a1a" /></mesh>)}
      {[[-0.14, 0.1, 0.1], [0.16, -0.06, 0.12], [0, 0.16, 0.08]].map(([x, z, k], i) => <Rock key={i} p={[x, k * 0.5, z]} s={[k * 1.3, k * 0.8, k]} c="#c8b894" r={i * 2} />)}
      {(o.name ?? 0) > 0.3 && (o.name ?? 0) < 1 && <sprite position={[0.32, 0.95, 0.12]} scale={[1.1, 1.1, 1]}><spriteMaterial map={glowTex()} color="#ffd870" transparent opacity={0.55 * Math.sin(cl(((o.name ?? 0) - 0.3) / 0.7) * Math.PI)} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>}
    </group>
    {sp && <><group position={sp} rotation={[sr * 0.35, 0, sr]}>
      <mesh position={[0, 0.82, 0]} castShadow><cylinderGeometry args={[0.03, 0.036, 1.72, 7]} /><meshStandardMaterial color="#7a4b2a" roughness={1} /></mesh>
      <mesh position={[0, 0.82, 0]} material={INK}><cylinderGeometry args={[0.046, 0.052, 1.75, 7]} /></mesh>
      <Blob p={[0, 1.7, 0]} s={[0.07, 0.07, 0.07]} c="#6a3f22" ink={0.02} />
      {[0.5, 1.1, 1.42].map((y) => <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[0.04, 0.04, 0.03, 7]} /><meshStandardMaterial color="#5a3a22" /></mesh>)}</group>
      {sp[1] < 0.02 && <mesh rotation={[-Math.PI / 2, 0, Math.atan2(-sunDir[1], sunDir[0])]} position={[sp[0] + sunDir[0] * 0.86, 0.022, sp[2] + sunDir[1] * 0.86]}><planeGeometry args={[1.72 * Math.hypot(sunDir[0], sunDir[1]), 0.075]} /><meshBasicMaterial color="#1c2a1c" transparent opacity={0.5} depthWrite={false} /></mesh>}
      {sland >= 0 && sland < 26 && Array.from({length: 7}).map((_, i) => { const k = sland / 26; return <sprite key={'sd' + i} position={[sp![0] + Math.cos(i * 0.9) * (0.1 + k * 0.5), 0.08 + k * 0.25, sp![2] + Math.sin(i * 0.9) * (0.1 + k * 0.4)]} scale={[0.2 + k * 0.4, 0.2 + k * 0.4, 1]}><spriteMaterial map={puffTex()} color="#ead8b0" transparent opacity={Math.max(0, 0.6 - k * 0.62)} depthWrite={false} /></sprite>; })}</>}
    {/* the flock */}
    {!o.noFlock && flock.map((b) => { const t = cl((scat - b.d) / (1 - 0.22)), e = 1 - Math.pow(1 - t, 2.2), run = !o.calm && t > 0.015 && t < 0.985 ? 1 : 0, x = b.hx + (b.fx - b.hx) * e, z = b.hz + (b.fz - b.hz) * e;
      const back = t >= 0.985 || (!!o.calm && t > 0.015), rot = t <= 0.015 ? b.rot : back ? b.frot + Math.PI * (b.i % 3 === 0 ? 0.85 : b.i % 3 === 1 ? 0.2 : -0.5) : b.frot;
      return <Animal key={'fl' + b.i} p={[x, 0, z]} rot={rot} kind={b.kind} run={run} graze={run ? 0 : back ? (b.i % 3 === 0 ? 0 : 0.5 + 0.5 * Math.sin(f * 0.03 + b.i)) : (b.i % 4 === 1 ? 0.15 : 1)} f={f} i={b.i} s={b.s} chew={back && b.i % 3 === 0} />; })}
    {o.stare && <Animal p={[o.stare[0], 0, o.stare[1]]} rot={o.stare[2]} kind={0} graze={0} f={f} i={3} s={1.08} headYaw={(o.stareYaw ?? 0) + Math.sin(lf * 0.09) * 0.06} chew />}
    {o.goat && <><Animal p={[o.goat.p[0], 0, o.goat.p[1]]} rot={o.goat.rot} kind={1} graze={0} f={f} i={8} s={1.05} lean={0.22 * (o.goatPull ?? o.goat.pull ?? 1) + Math.sin(lf * 0.5) * 0.03 * (o.goatPull ?? o.goat.pull ?? 1)} chew />
      {o.rope && (() => { const a = new THREE.Vector3(o.goat!.p[0] + Math.cos(o.goat!.rot) * 0.4, 0.66, o.goat!.p[1] - Math.sin(o.goat!.rot) * 0.4), b = new THREE.Vector3(...o.rope!), m = a.clone().add(b).multiplyScalar(0.5), d = b.clone().sub(a), L = d.length();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return <mesh position={m} quaternion={q}><cylinderGeometry args={[0.014, 0.014, L, 5]} /><meshBasicMaterial color="#4a3420" /></mesh>; })()}</>}
    {/* the dust of the fall: a ring that runs outward, a column over the place, bits of grass */}
    {ringA >= 0 && ringA < 80 && (() => { const k = ringA / 60, R = 0.5 + 4.4 * (1 - Math.exp(-ringA / 10)), [x0, z0] = o.ring!.p, sc = o.ring!.k ?? 1;
      return <group position={[x0, 0, z0]} scale={sc}>
        {ringA < 16 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}><ringGeometry args={[R * 0.82, R * 0.9 + 0.12, 40]} /><meshBasicMaterial color="#fff3d0" transparent opacity={0.8 * (1 - ringA / 16)} depthWrite={false} toneMapped={false} /></mesh>}
        {Array.from({length: 30}).map((_, i) => { const a = i / 30 * 6.283 + rnd(i) * 0.2, rr = R * (0.86 + rnd(i + 4) * 0.22), s = (0.5 + rnd(i + 8) * 0.5) * (0.5 + Math.min(1.5, ringA / 22)), y = 0.18 + Math.min(1, ringA / 30) * (0.25 + rnd(i + 12) * 0.5);
          return <sprite key={i} position={[Math.cos(a) * rr, y, Math.sin(a) * rr * 0.92]} scale={[s * 1.25, s, 1]}><spriteMaterial map={puffTex()} color={i % 3 ? '#ecdcb6' : '#dcc698'} transparent opacity={Math.max(0, 0.82 - k * 0.9)} depthWrite={false} /></sprite>; })}
        {Array.from({length: 12}).map((_, i) => { const a = rnd(i + 30) * 6.283, rr = 0.15 + rnd(i + 40) * 0.75, y = 0.2 + ringA * (0.02 + rnd(i + 50) * 0.028), s = 0.5 + ringA * 0.024;
          return <sprite key={'c' + i} position={[Math.cos(a) * rr, y, Math.sin(a) * rr]} scale={[s, s, 1]}><spriteMaterial map={puffTex()} color="#f0e2c0" transparent opacity={Math.max(0, 0.7 - k * 0.7)} depthWrite={false} /></sprite>; })}
        {ringA < 34 && Array.from({length: 18}).map((_, i) => { const a = rnd(i + 70) * 6.283, v = 0.05 + rnd(i + 80) * 0.07, up = 0.13 + rnd(i + 90) * 0.1, y = 0.1 + up * ringA - 0.0075 * ringA * ringA; if (y < 0) return null;
          return <mesh key={'g' + i} position={[Math.cos(a) * v * ringA, y, Math.sin(a) * v * ringA]} rotation={[ringA * 0.3 + i, i, ringA * 0.4]}><coneGeometry args={[0.02, 0.2, 3]} /><meshBasicMaterial color={i % 2 ? '#5a9438' : '#a8b458'} /></mesh>; })}
      </group>; })()}
    {puffA >= 0 && puffA < 40 && Array.from({length: 10}).map((_, i) => { const k = puffA / 40, a = i / 10 * 6.283, rr = (0.3 + 1.1 * (1 - Math.exp(-puffA / 8))) * (o.puff!.k ?? 1), s = (0.3 + k * 0.5) * (o.puff!.k ?? 1);
      return <sprite key={'pf' + i} position={[o.puff!.p[0] + Math.cos(a) * rr, 0.14 + k * 0.3, o.puff!.p[1] + Math.sin(a) * rr * 0.8]} scale={[s * 1.2, s, 1]}><spriteMaterial map={puffTex()} color="#ecdcb6" transparent opacity={Math.max(0, 0.7 - k * 0.75)} depthWrite={false} /></sprite>; })}
    {/* the LORD's presence: light only. A soft gold shaft from the sky, a heart of light, a pool on the grass, dust hanging gold in it. No figure. */}
    {g > 0.01 && <group position={[gp[0], 0, gp[1]]}>
      {[[2.2, 0.7, 0.035, '#ffc860'], [1.3, 0.42, 0.065, '#ffd070'], [0.62, 0.2, 0.11, '#ffe6a8']].map(([rt, rb, op, c], i) => <mesh key={'sh' + i} position={[0, gy + 20, 0]}><cylinderGeometry args={[(rt as number) * 2.2, rb as number, 42, 28, 1, true]} /><meshBasicMaterial map={shaftTex()} color={c as string} transparent opacity={Math.min(0.5, (op as number) * g * pulse)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>)}
      <sprite position={[0, gy + 0.2, 0]} scale={[3.4 * pulse, 3.4 * pulse, 1]}><spriteMaterial map={glowTex()} color="#ffc860" transparent opacity={Math.min(0.3, 0.2 * g)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[0, gy + 0.2, 0]} scale={[1.1 * pulse, 1.1 * pulse, 1]}><spriteMaterial map={glowTex()} color="#fff0c0" transparent opacity={Math.min(0.85, 0.6 * g)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}><circleGeometry args={[wide, 36]} /><meshBasicMaterial map={glowTex()} color="#ffe08a" transparent opacity={Math.min(0.55, 0.36 * g)} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>
      {Array.from({length: 46}).map((_, i) => { const a = rnd(i + 300) * 6.28 + lf * 0.006 * (i % 2 ? 1 : -1), r = 0.12 + rnd(i + 310) * 1.2, y = 0.15 + ((rnd(i + 320) * 6 + lf * (0.006 + rnd(i + 330) * 0.012) * (i % 3 ? 1 : -1) + 60) % 6), s = 0.06 + rnd(i + 340) * 0.1;
        return <sprite key={'m' + i} position={[Math.cos(a) * r, y, Math.sin(a) * r]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color="#fff4c8" transparent opacity={Math.min(1, g * (0.45 + 0.45 * Math.sin(lf * 0.17 + i * 1.7)))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}
      <pointLight position={[0, gy + 0.3, 0]} color="#ffe2a0" intensity={7 * Math.min(1.4, g)} distance={10} decay={1.6} />
    </group>}
    {(o.pool2K ?? 0) > 0.01 && o.pool2P && <group position={[o.pool2P[0], 0, o.pool2P[1]]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}><circleGeometry args={[2.6, 32]} /><meshBasicMaterial map={glowTex()} color="#ffe08a" transparent opacity={Math.min(0.6, 0.6 * o.pool2K!)} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>
      {Array.from({length: 16}).map((_, i) => { const a = rnd(i + 500) * 6.28, r = 0.2 + rnd(i + 510) * 1.4, y = 0.2 + ((rnd(i + 520) * 3 + lf * 0.01) % 3), s = 0.06 + rnd(i + 540) * 0.08; return <sprite key={i} position={[Math.cos(a) * r, y, Math.sin(a) * r]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color="#fff4c8" transparent opacity={o.pool2K! * (0.5 + 0.4 * Math.sin(lf * 0.17 + i))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}</group>}
    {haze > 0.01 && Array.from({length: 26}).map((_, i) => { const a = rnd(i + 700) * 6.28 + lf * 0.004, r = 0.4 + rnd(i + 710) * 2.6, y = 0.3 + rnd(i + 720) * 2.4 + Math.sin(lf * 0.03 + i) * 0.1, s = 0.5 + rnd(i + 730) * 0.9;
      return <sprite key={'hz' + i} position={[0.7 + Math.cos(a) * r, y, -0.2 + Math.sin(a) * r * 0.7]} scale={[s * 1.3, s, 1]}><spriteMaterial map={puffTex()} color="#ffe2a0" transparent opacity={haze * (0.1 + 0.07 * Math.sin(lf * 0.05 + i))} depthWrite={false} /></sprite>; })}
    {/* the many nations (a picture of the promise): small lights kindled along the ridge, from the middle outward, off both edges */}
    {lights > 0.005 && Array.from({length: 84}).map((_, i) => { const x = (i - 41.5) * 4.3 + (rnd(i + 800) - 0.5) * 1.6, d = Math.abs(i - 41.5) / 42, k = cl((lights - d * 0.82) * 9); if (k <= 0) return null;
      const y = ridgeY(x) + 0.9 + rnd(i + 810) * 0.5, fl = 0.85 + 0.15 * Math.sin(lf * 0.31 + i * 1.9), pop = 1 + 0.6 * (1 - k);
      return <group key={'rl' + i} position={[x, y, RIDGE_Z + 1.5]}><sprite scale={[6.5 * k * pop, 6.5 * k * pop, 1]}><spriteMaterial map={glowTex()} color="#ffb84a" transparent opacity={0.55 * fl} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
        <sprite scale={[2.2 * k, 2.2 * k, 1]}><spriteMaterial map={glowTex()} color="#fff4d0" transparent opacity={0.95 * fl} depthWrite={false} fog={false} toneMapped={false} /></sprite></group>; })}
    {/* Galatians 3:16 (a labelled picture): one light, apart from the line and high above it, brighter than all the rest */}
    {seed > 0.005 && <group position={[0, 25, RIDGE_Z + 1.5]}>
      {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} rotation={[0, 0, i * Math.PI / 6 + lf * 0.004]}><planeGeometry args={[24 * seed * (i % 2 ? 0.7 : 1), 0.4]} /><meshBasicMaterial map={glowTex()} color="#ffd880" transparent opacity={0.4 * seed} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>)}
      <sprite scale={[13 * seed, 13 * seed, 1]}><spriteMaterial map={glowTex()} color="#ffb040" transparent opacity={0.34} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite scale={[3.4 * seed * (1 + 0.05 * Math.sin(lf * 0.2)), 3.4 * seed * (1 + 0.05 * Math.sin(lf * 0.2)), 1]}><spriteMaterial map={glowTex()} color="#fff8e0" transparent opacity={1} depthWrite={false} fog={false} toneMapped={false} /></sprite></group>}
    {/* the camp: goat-hair tents, the empty cradle basket in the tent door, jars, a rug on a line, a stone fold with ewes */}
    <Tent p={P_CAMP} r={CAMP_R} f={f} flap={o.flap ?? 0} big />
    <Tent p={[P_CAMP[0] + 8.5, 0, P_CAMP[2] - 5]} r={CAMP_R - 0.5} s={0.78} f={f + 40} flap={1} />
    <Tent p={[P_CAMP[0] - 5.5, 0, P_CAMP[2] - 8.5]} r={CAMP_R + 0.4} s={0.7} f={f + 80} flap={1} />
    <Cradle p={campAt(-0.95, 2.75)} r={CAMP_R + 0.3} glow={o.cradle ?? 0} f={lf} />
    <Jar p={campAt(2.3, 3.0)} /><Jar p={campAt(2.85, 2.6)} s={0.8} c="#a0643a" /><Jar p={campAt(-3.4, 2.6)} s={1.1} c="#b87a46" />
    <group position={campAt(5.2, 4.4)} rotation={[0, CAMP_R + 0.5, 0]}>{[-1.3, 1.3].map((x) => <ICyl key={x} p={[x, 0.85, 0]} r0={0.045} h={1.7} c="#6a4a2e" seg={7} ink={0.02} />)}
      <mesh position={[0, 1.62, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 2.6, 4]} /><meshBasicMaterial color="#2a1e16" /></mesh>
      <mesh position={[0, 1.12, 0]} rotation={[Math.sin(f * 0.05) * 0.05, 0, 0]}><planeGeometry args={[1.5, 1.0]} /><meshStandardMaterial map={ctex('pa_rug', 256, 160, rugDraw, null)} roughness={1} side={THREE.DoubleSide} /></mesh></group>
    <group position={campAt(-7, 5)}>{Array.from({length: 16}).map((_, i) => { const a = i / 16 * 5.2; return <Rock key={i} p={[Math.cos(a) * 2.2, 0.2, Math.sin(a) * 2.2]} s={[0.36, 0.26, 0.3]} c={['#c8ba9a', '#d6c8aa'][i % 2]} r={i} />; })}
      {!o.noFlock && [0, 1, 2].map((i) => <Animal key={i} p={[Math.cos(i * 2.1) * 0.9, 0, Math.sin(i * 2.1) * 0.9]} rot={i * 1.9} kind={0} graze={i === 1 ? 0 : 1} f={f} i={i + 30} s={0.95} chew={i === 1} />)}</group>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Rock key={'fr' + i} p={[...campAt(1.6 + Math.cos(i * 0.9) * 0.42, 5.6 + Math.sin(i * 0.9) * 0.42, 0.07)] as V3} s={[0.13, 0.1, 0.12]} c="#6a5a4c" r={i} />)}
    {/* a thought (not speech) and the scroll label: drawn pictures that face the camera */}
    {(o.thinkK ?? 0) > 0.01 && o.thinkP && <sprite position={[o.thinkP[0], o.thinkP[1] + Math.sin(lf * 0.08) * 0.03, o.thinkP[2]]} scale={[1.6 * (o.thinkS ?? 1) * o.thinkK!, 1.4 * (o.thinkS ?? 1) * o.thinkK!, 1]}><spriteMaterial map={thinkTex()} transparent depthWrite={false} toneMapped={false} fog={false} /></sprite>}
    {(o.scrollK ?? 0) > 0.01 && o.scrollP && <sprite position={o.scrollP} scale={[3.0 * (o.scrollS ?? 1), 1.4 * (o.scrollS ?? 1), 1]}><spriteMaterial map={scrollTex(o.scrollK!)} transparent depthWrite={false} toneMapped={false} fog={false} /></sprite>}
    {/* life in the air: birds, butterflies over the flowers */}
    {[0, 1, 2, 3].map((i) => { const a = f * 0.011 + i * 1.7, R = 12 + i * 5; return <Bird key={'bd' + i} p={[6 + Math.cos(a) * R, 13 + i * 2.2 + Math.sin(f * 0.04 + i) * 0.4, -26 + Math.sin(a) * R]} fl={Math.sin(f * 0.4 + i * 2) * 0.5} rot={-a} />; })}
    {[0, 1, 2, 3, 4, 5].map((i) => { const x = 0.8 + Math.sin(f * 0.021 + i * 2.2) * (1.6 + i * 0.5), z = 1.2 + Math.cos(f * 0.017 + i * 1.3) * (1.2 + i * 0.4), y = 0.5 + 0.25 * Math.sin(f * 0.09 + i * 3), fl = Math.sin(f * 0.9 + i) * 1.0;
      return <group key={'bf' + i} position={[x, y, z]} rotation={[0, f * 0.02 + i, 0]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.03]} rotation={[sd * fl, 0, 0]}><planeGeometry args={[0.07, 0.08]} /><meshBasicMaterial color={['#fbf6ee', '#f4cf3a', '#ffffff'][i % 3]} side={THREE.DoubleSide} toneMapped={false} /></mesh>)}</group>; })}
  </>;
};
