// ---------- mamre (q105 Genesis 18:1-15, 31 Dec 2026): Abraham's tent by the terebinth trees of Mamre, in the heat of the day ----------
// Layout (m): the big goat-hair tent stands on x -3.3..3.3, z -5..0; its DOOR is in the front wall (z = 0, x -0.85..0.85, 1.75 high)
// and looks out (+z) under an awning toward the great terebinth at (0.9, 9.6). The meal mat lies in the tree's shade at (0.4, 6.6);
// the three visitors sit behind it (z 7.5), Abraham stands by them. A water jar and a basin stand at (-1.7, 5.6). Inside the tent,
// just inside the door, an empty plain woven basket (0.7, -0.85); a kneading trough with three measures of meal (-1.75, -1.7);
// rugs, cushions, jars, two centre poles. The herd grazes far off round (-17, 19.5). A boundary stone MAMRE · CANAAN stands at
// (-2.7, 10.2) with its face toward +z (its back is blank: leave `stone` off in reverse angles).
// The tent is built to be filmed from INSIDE its dark doorway looking out into the glare (Sarah's point of view) and from outside.
// The LORD's presence is LIGHT ONLY and belongs to no visitor: `din` fills the doorway with warm light as seen from inside,
// `glow` / `glowP` / `wide` is a wide soft light hanging in the air outside. Both pulse with the `god` voice track.
// Options (shot.mam; every value can be keyframed): flap 0..1 (door curtain: 0 = drawn across, 1 = gathered wide open), ripple (the
// curtain billows inward), din, glow, glowP, wide, cradle 0..1 (light resting in the empty basket), meal (the food on the mat),
// wash (jar and basin), stone, shimmer 0..1, herd, calf [x, z, heading] (one calf led out of the herd), scrollK / scrollP / scrollS
// (the label scroll LUKE · THE NEW TESTAMENT · LATER), verse 0..7 (whole words of Luke 1:37 written on it), lamp 0..1 (its lamp glow).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {IB, ICyl} from './World';

type V3 = [number, number, number];
export type MamO = {flap?: number; ripple?: number; din?: number; glow?: number; glowP?: V3; wide?: number; cradle?: number; meal?: boolean; wash?: boolean; stone?: boolean;
  shimmer?: number; herd?: boolean; /** one calf led out of the herd: [x, z, heading] */ calf?: V3; scrollK?: number; scrollP?: V3; scrollS?: number; verse?: number; lamp?: number; /** rework: the led calf is small and cream-coloured */ calfLight?: boolean; /** rework: the cloth in the basket is an unlit, clearly folded cream cloth */ cloth2?: boolean};
export const M_DOOR: V3 = [0, 0, 0], M_TREE: V3 = [0.9, 0, 9.6], M_MAT: V3 = [0.2, 0, 6.6], M_BASKET: V3 = [0.7, 0, -0.85], M_TROUGH: V3 = [-1.75, 0, -1.7], M_STONE: V3 = [-2.7, 0, 10.2], M_HERD: V3 = [-17, 0, 19.5], M_WASH: V3 = [-1.7, 0, 5.6], M_POLE: V3 = [-1.95, 0, 2.5];
export const VERSE = ['“For', 'with', 'God', 'nothing', 'will', 'be', 'impossible.”']; // Luke 1:37 (NKJV), whole verse

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const TC: Record<string, THREE.Texture> = {};
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] | null = [1, 1]) => {
  const k = key + (rep ? rep.join('x') : ''); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const shade = (hex: string, k: number) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
const INK = new THREE.MeshBasicMaterial({color: '#160e08', side: THREE.BackSide});
const PLUM = '#241726';
// summer ground: sun-bleached straw and bare dust, a few olive tufts
const dryDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#dcc487'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${i % 3 === 0 ? '236,214,160' : i % 3 === 1 ? '190,160,96' : '168,164,92'},${0.16 + rnd(i) * 0.18})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 30 + rnd(i + 3) * 80, 16 + rnd(i + 4) * 44, rnd(i + 5) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 1900; i++) { const d = rnd(i) > 0.55; g.strokeStyle = `rgba(${d ? '132,116,58' : '250,236,186'},${0.2 + rnd(i + 5) * 0.25})`; g.lineWidth = 1.4 + rnd(i + 9) * 1.5; const x = rnd(i + 1) * w, y = rnd(i + 2) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i + 3) - 0.5) * 8, y - 5 - rnd(i + 4) * 8); g.stroke(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(120,96,60,${0.12 + rnd(i + 3) * 0.16})`; g.beginPath(); g.ellipse(rnd(i + 21) * w, rnd(i + 22) * h, 2 + rnd(i) * 4, 1.5 + rnd(i + 1) * 2.5, 0, 0, 7); g.fill(); } };
const dustDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.clearRect(0, 0, w, h); const q = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  q.addColorStop(0, 'rgba(232,206,156,1)'); q.addColorStop(0.6, 'rgba(226,198,144,0.9)'); q.addColorStop(0.85, 'rgba(214,190,128,0.4)'); q.addColorStop(1, 'rgba(214,190,128,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) { const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 1)) * w * 0.42; g.fillStyle = `rgba(${rnd(i + 2) > 0.5 ? '150,116,72' : '252,236,196'},${0.12 + rnd(i + 3) * 0.2})`; g.beginPath(); g.ellipse(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 2 + rnd(i + 4) * 7, 1 + rnd(i + 5) * 3, a, 0, 7); g.fill(); } };
// black goat-hair cloth in long woven strips (darker and plainer than the 30 Dec camp)
const goatDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#3b2e2a'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { g.fillStyle = (x / 64) % 4 === 0 ? '#6e5642' : (x / 64) % 4 === 2 ? '#4c3c30' : '#2c2220'; g.fillRect(x, 0, 58, h); g.fillStyle = 'rgba(240,220,180,0.22)'; g.fillRect(x + 58, 0, 2, h); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,230,200' : '0,0,0'},${0.03 + rnd(i + 3) * 0.06})`; g.fillRect(rnd(i + 7) * w, rnd(i + 11) * h, 2 + rnd(i) * 26, 2); } };
// the same cloth seen from inside: dark, with pin-points and seams of daylight coming through the weave
const linerDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#231816'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { g.fillStyle = (x / 64) % 4 === 0 ? '#3a2a22' : (x / 64) % 4 === 2 ? '#2c201c' : '#1c1312'; g.fillRect(x, 0, 58, h); g.fillStyle = 'rgba(255,214,150,0.16)'; g.fillRect(x + 59, 0, 1.5, h); }
  for (let i = 0; i < 110; i++) { g.fillStyle = `rgba(255,${200 + Math.floor(rnd(i) * 40)},140,${0.1 + rnd(i + 3) * 0.22})`; g.beginPath(); g.arc(rnd(i + 7) * w, rnd(i + 11) * h, 0.5 + rnd(i + 2) * 0.8, 0, 7); g.fill(); } };
const rugDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { const cs = ['#7a2a22', '#c8b48a', '#27455c', '#b07e2a', '#7a2a22', '#3a2a2a', '#c8b48a', '#7a2a22']; cs.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / cs.length, w, h / cs.length + 1); });
  g.strokeStyle = PLUM; g.lineWidth = 3; for (let x = 16; x < w; x += 40) for (const yy of [0.31, 0.81]) { g.beginPath(); g.moveTo(x, h * (yy - 0.05)); g.lineTo(x + 14, h * yy); g.lineTo(x, h * (yy + 0.05)); g.lineTo(x - 14, h * yy); g.closePath(); g.stroke(); } };
const weaveDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#c9a05c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? 0 : 16; x < w; x += 32) { g.fillStyle = 'rgba(110,72,34,0.45)'; g.fillRect(x, y, 16, 14); g.fillStyle = 'rgba(255,236,190,0.25)'; g.fillRect(x + 16, y, 16, 3); } };
const matDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#d8bc7c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 10) { g.fillStyle = y % 20 ? 'rgba(120,84,40,0.28)' : 'rgba(255,240,200,0.2)'; g.fillRect(0, y, w, 4); }
  for (const y of [0.12, 0.88]) { g.fillStyle = '#8a3a2a'; g.fillRect(0, h * y - 8, w, 16); } g.strokeStyle = PLUM; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); };
const glowTex = () => ctex('ma_glow', 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.3, 'rgba(255,255,255,0.6)'); q.addColorStop(0.65, 'rgba(255,255,255,0.18)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }, null);
const puffTex = () => ctex('ma_puff', 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,0.95)'); q.addColorStop(0.55, 'rgba(255,255,255,0.6)'); q.addColorStop(0.85, 'rgba(255,255,255,0.15)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }, null);
const rayTex = () => ctex('ma_ray', 64, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, 'rgba(255,255,255,0.9)'); q.addColorStop(0.7, 'rgba(255,255,255,0.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 256);
  const s = g.createLinearGradient(0, 0, 64, 0); s.addColorStop(0, 'rgba(0,0,0,1)'); s.addColorStop(0.5, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = s; g.fillRect(0, 0, 64, 256); }, null);
// the boundary stone: its words are cut and painted on the face toward +z
const stoneTex = () => ctex('ma_stone', 1024, 360, (g, W, H) => { g.fillStyle = '#e2d6ba'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '120,100,70' : '255,250,230'},${0.05 + rnd(i + 3) * 0.1})`; g.beginPath(); g.ellipse(rnd(i + 7) * W, rnd(i + 11) * H, 2 + rnd(i) * 14, 1 + rnd(i + 1) * 5, rnd(i + 2) * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(90,70,44,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(W * 0.08, H * 0.2); g.lineTo(W * 0.2, H * 0.32); g.lineTo(W * 0.17, H * 0.5); g.stroke();
  g.font = '900 148px Poppins, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,250,235,0.7)'; g.fillText('MAMRE · CANAAN', W / 2 + 3, H / 2 + 12, W - 90); g.fillStyle = '#4a3220'; g.fillText('MAMRE · CANAAN', W / 2, H / 2 + 8, W - 90); }, null);
// the label scroll for the later echo (Luke 1:37): a heading that says where and when, then the verse, whole words at a time
const scrollTex = (k0: number, n0: number) => { const q = Math.round(cl(k0) * 16), n = Math.max(0, Math.min(VERSE.length, Math.floor(n0 + 0.001))); return ctex('ma_scroll' + q + '_' + n, 1100, 560, (g, W, H) => { g.clearRect(0, 0, W, H); const k = q / 16, half = 46 + (W / 2 - 80) * k;
  g.save(); g.beginPath(); g.rect(W / 2 - half, 50, half * 2, H - 100); g.clip(); g.fillStyle = '#f4e6c2'; g.fillRect(0, 50, W, H - 100);
  for (let y = 80; y < H - 60; y += 30) { g.strokeStyle = 'rgba(120,84,40,0.09)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.textBaseline = 'middle'; g.textAlign = 'center';
  g.fillStyle = '#7a2e20'; g.beginPath(); g.roundRect(W / 2 - 440, 84, 880, 92, 46); g.fill(); g.fillStyle = '#fff3dc'; g.font = '900 47px Poppins, Arial Black, sans-serif'; g.fillText('LUKE · THE NEW TESTAMENT · LATER', W / 2, 132, 820);
  g.font = '700 78px Lora, Georgia, serif'; g.textAlign = 'left'; g.fillStyle = PLUM; const rows = [VERSE.slice(0, 4), VERSE.slice(4)]; let wi = 0;
  rows.forEach((row, r) => { const sp = g.measureText(' ').width, tw = row.reduce((a, w) => a + g.measureText(w).width, 0) + sp * (row.length - 1); let x = W / 2 - tw / 2; for (const w of row) { if (wi < n) g.fillText(w, x, 286 + r * 112); x += g.measureText(w).width + sp; wi++; } });
  g.restore(); g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeRect(W / 2 - half, 50, half * 2, H - 100);
  for (const s of [-1, 1]) { const x = W / 2 + s * half; g.fillStyle = '#d8c08a'; g.beginPath(); g.roundRect(x - 30, 22, 60, H - 44, 26); g.fill(); g.stroke(); g.fillStyle = '#7a5232'; for (const y of [10, H - 34]) { g.beginPath(); g.roundRect(x - 14, y, 28, 24, 8); g.fill(); g.stroke(); } }
}, null); };

const Slab: React.FC<{p: V3; s: V3; rot?: V3; c?: string; map?: THREE.Texture; ink?: number}> = ({p, s, rot = [0, 0, 0], c = '#fff', map, ink = 0.04}) => <group position={p} rotation={rot}>
  <mesh castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} map={map} roughness={0.95} /></mesh>
  {ink > 0 && <mesh material={INK}><boxGeometry args={[s[0] + ink, s[1] + ink, s[2] + ink]} /></mesh>}</group>;
// a flat unlit panel (the inside of the tent never takes the noon light)
const Dark: React.FC<{p: V3; s: [number, number]; rot: V3; map?: THREE.Texture; c?: string}> = ({p, s, rot, map, c = '#ffffff'}) => <mesh position={p} rotation={rot}><planeGeometry args={s} /><meshBasicMaterial color={c} map={map} /></mesh>;
const Rock: React.FC<{p: V3; s: V3; c?: string; r?: number}> = ({p, s, c = '#cdbfa2', r = 0}) => { const m = Math.max(s[0], s[1], s[2]);
  return <group position={p} rotation={[0, r, 0]} scale={s}><mesh castShadow receiveShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color={c} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={1 + Math.min(0.06, 0.035 / m)}><dodecahedronGeometry args={[1, 1]} /></mesh></group>; };
const Blob: React.FC<{p: V3; s: V3; c: string; ink?: number; flat?: boolean; basic?: boolean}> = ({p, s, c, ink = 0.03, flat, basic}) => <group position={p}>
  <mesh castShadow scale={s}><sphereGeometry args={[1, 12, 9]} />{basic ? <meshBasicMaterial color={c} /> : <meshStandardMaterial color={c} roughness={1} flatShading={flat} />}</mesh>
  {ink > 0 && <mesh material={INK} scale={[s[0] + ink, s[1] + ink, s[2] + ink]}><sphereGeometry args={[1, 12, 9]} /></mesh>}</group>;
const Jar: React.FC<{p: V3; s?: number; c?: string}> = ({p, s = 1, c = '#b0703e'}) => <group position={p} scale={s}><mesh castShadow position={[0, 0.3, 0]} scale={[1, 1.3, 1]}><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color={c} roughness={0.85} /></mesh>
  <mesh material={INK} position={[0, 0.3, 0]} scale={[1.06, 1.36, 1.06]}><sphereGeometry args={[0.22, 14, 10]} /></mesh><ICyl p={[0, 0.62, 0]} r0={0.09} r1={0.12} h={0.12} c={shade(c, 0.9)} ink={0.02} /></group>;
const Bowl: React.FC<{p: V3; r: number; c: string; fill?: string; h?: number}> = ({p, r, c, fill, h = 0.5}) => <group position={p}>
  <mesh castShadow position={[0, r * h / 2, 0]}><cylinderGeometry args={[r, r * 0.62, r * h, 16]} /><meshStandardMaterial color={c} roughness={0.9} /></mesh>
  <mesh material={INK} position={[0, r * h / 2, 0]}><cylinderGeometry args={[r + 0.014, r * 0.62 + 0.014, r * h + 0.02, 16]} /></mesh>
  {fill && <mesh position={[0, r * h + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[r * 0.9, 16]} /><meshStandardMaterial color={fill} roughness={0.7} /></mesh>}</group>;

// a terebinth of Mamre: a short, massive, twisted trunk and a very broad dusty-olive crown throwing a pool of shade at noon
const Terebinth: React.FC<{p: V3; f: number; s?: number; i?: number}> = ({p, f, s = 1, i = 0}) => <group position={p} scale={s} rotation={[0, i * 1.9, 0]}>
  {[[0, 1.2, 0, 0.44, 0.7, 2.5, 0.06, 0], [0.6, 3.0, 0.1, 0.22, 0.36, 2.3, -0.7, 0.15], [-0.8, 2.9, -0.1, 0.2, 0.34, 2.4, 0.8, -0.2], [0.1, 3.2, 0.6, 0.16, 0.26, 2.0, 0.1, 0.7], [1.8, 3.9, 0.3, 0.1, 0.17, 1.9, -1.1, 0.1], [-2.0, 3.8, 0.2, 0.1, 0.16, 1.9, 1.15, 0]].map(([x, y, z, r1, r0, h, tz, tx], j) => <group key={j} position={[x, y, z]} rotation={[tx, 0, tz]}>
    <mesh castShadow><cylinderGeometry args={[r1, r0, h, 8]} /><meshStandardMaterial color={j % 2 ? '#54402e' : '#5e4834'} roughness={1} flatShading /></mesh>
    <mesh material={INK}><cylinderGeometry args={[r1 + 0.035, r0 + 0.035, h + 0.04, 8]} /></mesh></group>)}
  {[[-0.6, 0.24, 0.55, 0.55, 0.26, 0.42], [0.65, 0.2, 0.4, 0.46, 0.22, 0.38], [0.1, 0.18, -0.7, 0.44, 0.2, 0.36]].map(([x, y, z, a, b, c], j) => <Blob key={'rt' + j} p={[x, y, z]} s={[a, b, c]} c="#54402e" flat />)}
  {[[0, 5.1, 0, 3.0], [2.6, 4.6, 0.5, 2.1], [-2.8, 4.6, 0.2, 2.2], [0.6, 6.0, -0.6, 2.0], [-0.9, 5.8, 0.9, 1.8], [1.5, 5.0, -2.0, 1.9], [-1.7, 4.9, -1.8, 1.9], [4.0, 4.1, -0.4, 1.4], [-4.2, 4.1, -0.2, 1.5], [0.2, 4.3, 2.3, 1.7], [2.4, 4.2, 2.0, 1.3], [-2.5, 4.2, 2.1, 1.3]].map(([x, y, z, r], j) => <group key={'c' + j} position={[x + Math.sin(f * 0.02 + j + i) * 0.04, y + Math.sin(f * 0.031 + j * 2) * 0.025, z]}>
    <mesh castShadow scale={[1, 0.56, 1]}><sphereGeometry args={[r, 11, 8]} /><meshStandardMaterial color={['#49672e', '#587634', '#3f5c2a', '#647f3a'][(j + i) % 4]} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={[1.025, 0.585, 1.025]}><sphereGeometry args={[r, 11, 8]} /></mesh></group>)}
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.5, 0.025, -0.6]}><circleGeometry args={[5.6, 30]} /><meshBasicMaterial map={glowTex()} color="#2a2414" transparent opacity={0.5} depthWrite={false} /></mesh>
</group>;

// cattle of the herd: a cow (or a calf at s about 0.55) with a boxy body, horns, a tail that flicks
const Cow: React.FC<{p: V3; rot: number; f: number; i: number; s?: number; graze?: number; calf?: boolean; walk?: number}> = ({p, rot, f, i, s = 1, graze = 0, calf, walk = 0}) => { const c = ['#a8703e', '#e8dcc4', '#6a4a30', '#c89a5c'][i % 4], hc = shade(c, 0.82), ph = f * 0.45 + i;
  return <group position={[p[0], p[1], p[2]]} rotation={[0, rot, 0]} scale={s}><group position={[0, 0.86, 0]}>
    <Blob p={[0, 0, 0]} s={[0.72, 0.42, 0.34]} c={c} ink={0.04} />{i % 2 === 0 && <Blob p={[-0.2, 0.12, 0.2]} s={[0.3, 0.24, 0.17]} c={i % 4 ? '#f0e6d0' : '#5a3a26'} ink={0} />}
    <group position={[0.74, 0.2 - graze * 0.6, 0]} rotation={[0, 0, -graze * 0.9 + Math.sin(f * 0.05 + i) * 0.04]}>
      <Blob p={[0.14, 0, 0]} s={[0.27, 0.19, 0.17]} c={hc} ink={0.035} /><Blob p={[0.36, -0.05, 0]} s={[0.12, 0.11, 0.12]} c="#e8cdb4" ink={0.02} />
      {[-1, 1].map((sd) => <mesh key={sd} position={[0.02, 0.1, sd * 0.19]} rotation={[sd * 1.1, 0, 0]} scale={[0.5, 1, 1]}><coneGeometry args={[0.06, 0.2, 5]} /><meshStandardMaterial color={hc} roughness={1} /></mesh>)}
      {!calf && [-1, 1].map((sd) => <mesh key={'h' + sd} position={[0.05, 0.22, sd * 0.11]} rotation={[sd * 0.5, 0, 0.2]}><coneGeometry args={[0.035, 0.26, 5]} /><meshStandardMaterial color="#efe6d0" roughness={0.8} /></mesh>)}
      {[-1, 1].map((sd) => <mesh key={'e' + sd} position={[0.27, 0.07, sd * 0.13]}><sphereGeometry args={[0.03, 6, 5]} /><meshBasicMaterial color="#160e08" /></mesh>)}
    </group>
    {[[0.46, 0.15, 0], [0.46, -0.15, Math.PI], [-0.46, 0.15, Math.PI], [-0.46, -0.15, 0]].map(([x, z, o], j) => <group key={'l' + j} position={[x, -0.3, z]} rotation={[0, 0, Math.sin(ph + o) * 0.5 * walk]}><mesh position={[0, -0.28, 0]}><cylinderGeometry args={[0.06, 0.05, 0.58, 6]} /><meshStandardMaterial color={shade(c, 0.74)} roughness={1} /></mesh></group>)}
    <mesh position={[-0.74, -0.08, 0]} rotation={[0, 0, -0.25 + Math.sin(f * 0.13 + i) * 0.22]}><cylinderGeometry args={[0.018, 0.018, 0.56, 4]} /><meshStandardMaterial color={shade(c, 0.6)} /></mesh>
  </group><mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.3, 0.66, 1]}><circleGeometry args={[0.6, 16]} /><meshBasicMaterial color="#2a2414" transparent opacity={0.36} depthWrite={false} /></mesh></group>; };

// the plain woven basket that waits empty just inside the tent door (a folded cloth in it, nothing else)
const Basket: React.FC<{p: V3; r?: number; glow?: number; f: number; cloth2?: boolean}> = ({p, r = 0, glow = 0, f, cloth2}) => <group position={p} rotation={[0, r, 0]}>
  <group scale={[1, 1, 0.68]}><mesh castShadow position={[0, 0.2, 0]}><cylinderGeometry args={[0.46, 0.37, 0.38, 18, 1, true]} /><meshStandardMaterial map={ctex('ma_weave', 256, 64, weaveDraw, [5, 1])} roughness={1} side={THREE.DoubleSide} emissive="#ffcf80" emissiveIntensity={0.12 + 0.3 * glow} /></mesh>
    <mesh material={INK} position={[0, 0.2, 0]}><cylinderGeometry args={[0.49, 0.4, 0.42, 18]} /></mesh>
    <mesh position={[0, 0.39, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.46, 0.035, 6, 22]} /><meshStandardMaterial color="#a87a3e" roughness={1} emissive="#ffcf80" emissiveIntensity={0.1 + 0.3 * glow} /></mesh>
    <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.42, 18]} /><meshStandardMaterial color="#efe6d0" roughness={1} emissive="#ffe2a0" emissiveIntensity={0.1 + 0.35 * glow} /></mesh></group>
  {cloth2 ? <group position={[-0.05, 0.37, 0]} rotation={[0, 0.3, 0]}>{[[0, 0, 0.46, 0.3, '#f4e8cc'], [0.03, 0.03, 0.4, 0.24, '#fffdf4'], [0.06, 0.06, 0.3, 0.18, '#f6ead0']].map(([x, y, w, d, c], i) => <group key={i} position={[x as number, y as number, 0]}><mesh><boxGeometry args={[w as number, 0.028, d as number]} /><meshBasicMaterial color={c as string} /></mesh><mesh material={INK}><boxGeometry args={[(w as number) + 0.016, 0.04, (d as number) + 0.016]} /></mesh></group>)}</group>
    : <IB p={[-0.14, 0.25, 0.02]} s={[0.26, 0.06, 0.3]} c="#f6eedc" ink={0.015} r={0.3} />}
  {glow > 0.01 && <><sprite position={[0, 0.45, 0]} scale={[2.0, 2.0, 1]}><spriteMaterial map={glowTex()} color="#ffcf78" transparent opacity={Math.min(0.34, 0.3 * glow)} depthWrite={false} fog={false} toneMapped={false} /></sprite>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}><circleGeometry args={[1.3, 24]} /><meshBasicMaterial map={glowTex()} color="#ffd98a" transparent opacity={Math.min(0.55, 0.55 * glow)} depthWrite={false} toneMapped={false} /></mesh>
    {Array.from({length: 16}).map((_, i) => { const a = rnd(i + 50) * 6.28 + f * 0.01, rr = 0.15 + rnd(i + 60) * 0.6, y = 0.25 + ((rnd(i + 70) * 1.5 + f * (0.006 + rnd(i + 80) * 0.008)) % 1.5), sc = 0.04 + rnd(i + 90) * 0.06;
      return <sprite key={i} position={[Math.cos(a) * rr, y, Math.sin(a) * rr]} scale={[sc, sc, 1]}><spriteMaterial map={glowTex()} color="#fff0c0" transparent opacity={glow * (0.5 + 0.4 * Math.sin(f * 0.17 + i * 1.7))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}</>}
</group>;

const TW = 3.3, TD = 5, EAVE = 1.9, RIDGE = 2.7, DW = 0.85, DH = 1.75;
const SLOPE = Math.atan2(RIDGE - EAVE, TD / 2), SL = Math.hypot(TD / 2, RIDGE - EAVE);
// the tent: goat-hair outside, a dark liner inside, an awning over the door, the door curtain gathered to one side
const BigTent: React.FC<{f: number; lf: number; flap: number; ripple: number; night: boolean}> = ({f, lf, flap, ripple, night}) => {
  const goat = ctex('ma_goat', 512, 256, goatDraw, [3, 1]), goatS = ctex('ma_goat', 512, 256, goatDraw, [0.42, 0.42]), liner = ctex('ma_liner', 512, 256, linerDraw, [3, 1]), linerS = ctex('ma_liner', 512, 256, linerDraw, [0.42, 0.42]);
  const gable = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(TD, 0); s.lineTo(TD, EAVE); s.lineTo(TD / 2, RIDGE); s.lineTo(0, EAVE); s.closePath(); return new THREE.ShapeGeometry(s); }, []);
  const lc = night ? '#8a8098' : '#ffffff';
  const span = 2 * DW * (1 - 0.8 * cl(flap)), N = 8, w = span / N;
  return <group>
    {/* outside */}
    <Slab p={[0, (EAVE + RIDGE) / 2, -TD / 4]} s={[2 * TW + 0.3, 0.06, SL + 0.1]} rot={[SLOPE, 0, 0]} map={goat} /><Slab p={[0, (EAVE + RIDGE) / 2, -TD * 0.75]} s={[2 * TW + 0.3, 0.06, SL + 0.1]} rot={[-SLOPE, 0, 0]} map={goat} />
    <Slab p={[0, EAVE / 2, -TD]} s={[2 * TW, EAVE, 0.06]} map={goat} />
    {[-1, 1].map((sd) => <group key={sd}><mesh position={[sd * TW, 0, 0]} rotation={[0, Math.PI / 2, 0]} geometry={gable} castShadow><meshStandardMaterial map={goatS} roughness={0.95} side={THREE.DoubleSide} /></mesh>
      <mesh position={[sd * (TW - 0.03), 0, 0]} rotation={[0, Math.PI / 2, 0]} geometry={gable}><meshBasicMaterial map={linerS} color={lc} side={THREE.DoubleSide} /></mesh>
      <Slab p={[sd * (TW + DW) / 2, EAVE / 2, 0]} s={[TW - DW, EAVE, 0.06]} map={goat} />
      <Dark p={[sd * (TW + DW) / 2, EAVE / 2, -0.04]} s={[TW - DW, EAVE]} rot={[0, Math.PI, 0]} map={liner} c={lc} /></group>)}
    <Slab p={[0, (EAVE + DH) / 2, 0]} s={[2 * DW, EAVE - DH, 0.06]} c="#3b2e2a" />
    {/* inside: liner on the back wall and under both roof slopes, the floor with its rugs */}
    <Dark p={[0, EAVE / 2, -TD + 0.04]} s={[2 * TW, EAVE]} rot={[0, 0, 0]} map={liner} c={lc} />
    <Dark p={[0, (EAVE + RIDGE) / 2 - 0.04, -TD / 4]} s={[2 * TW, SL]} rot={[Math.PI / 2 + SLOPE, 0, 0]} map={liner} c={lc} /><Dark p={[0, (EAVE + RIDGE) / 2 - 0.04, -TD * 0.75]} s={[2 * TW, SL]} rot={[Math.PI / 2 - SLOPE, 0, 0]} map={liner} c={lc} />
    <Dark p={[0, 0.012, -TD / 2]} s={[2 * TW, TD]} rot={[-Math.PI / 2, 0, 0]} c={night ? '#2a2230' : '#4a3a30'} />
    <Dark p={[-0.2, 0.02, -2.3]} s={[3.6, 2.4]} rot={[-Math.PI / 2, 0, 0.04]} map={ctex('ma_rug', 256, 256, rugDraw, null)} c={night ? '#5a5068' : '#a89484'} />
    <Dark p={[1.9, 0.021, -3.6]} s={[2.0, 1.4]} rot={[-Math.PI / 2, 0, -0.1]} map={ctex('ma_rug', 256, 256, rugDraw, null)} c={night ? '#4a4258' : '#8a7868'} />
    {/* the centre poles, cushions, jars, a hanging water skin and an unlit lamp */}
    {[-1.3, 1.5].map((x) => <ICyl key={x} p={[x, RIDGE / 2 - 0.02, -TD / 2]} r0={0.065} r1={0.055} h={RIDGE - 0.06} c="#5a3e28" seg={8} ink={0.03} />)}
    {[[2.3, -4.1, '#8a2e26', 0.3], [2.75, -3.3, '#2e4a66', -0.4], [-2.6, -4.2, '#b08a3a', 0.2], [1.5, -4.3, '#6a3a52', 0]].map(([x, z, c, r], i) => <group key={'cu' + i} position={[x as number, 0.13, z as number]} rotation={[0, r as number, 0]}><Blob p={[0, 0, 0]} s={[0.36, 0.13, 0.26]} c={c as string} ink={0.025} /></group>)}
    <Jar p={[-2.7, 0, -3.3]} s={1.25} c="#9a5e36" /><Jar p={[-2.25, 0, -4.2]} s={1.0} c="#b0703e" /><Jar p={[2.8, 0, -1.6]} s={1.1} c="#a0643a" />
    <group position={[-1.3, 1.75, -TD / 2 + 0.1]} rotation={[0, 0, Math.sin(f * 0.04) * 0.03]}><mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.008, 0.008, 0.4, 4]} /><meshBasicMaterial color="#1a120c" /></mesh><Blob p={[0, -0.12, 0]} s={[0.13, 0.22, 0.1]} c="#6a4a30" ink={0.02} /></group>
    <group position={[0.2, 2.1, -TD / 2]} rotation={[0, 0, Math.sin(f * 0.05 + 1) * 0.04]}><mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.006, 0.006, 0.6, 4]} /><meshBasicMaterial color="#1a120c" /></mesh><Bowl p={[0, -0.14, 0]} r={0.1} c="#a0643a" h={0.6} /></group>
    {/* the awning over the door, its poles and guy ropes */}
    <Slab p={[0, EAVE + 0.1, 1.25]} s={[4.6, 0.05, 2.6]} rot={[0.08, 0, 0]} map={ctex('ma_goat', 512, 256, goatDraw, [2, 1])} />
    <mesh position={[0, EAVE + 0.06, 1.25]} rotation={[Math.PI / 2 + 0.08, 0, 0]}><planeGeometry args={[4.55, 2.55]} /><meshBasicMaterial map={ctex('ma_liner', 512, 256, linerDraw, [2, 1])} color={lc} /></mesh>
    {[[-2.15, 2.45], [2.15, 2.45]].map(([x, z], i) => <ICyl key={'ap' + i} p={[x, 1.0, z]} r0={0.05} h={2.0} c="#6a4a2e" seg={8} ink={0.025} />)}
    {[[-2.15, 2.45, -3.3, 4.2], [2.15, 2.45, 3.3, 4.2], [-TW, -1, -5.0, -1], [TW, -1, 5.0, -1], [-TW, -4, -5.0, -4.6], [TW, -4, 5.0, -4.6]].map(([x0, z0, x1, z1], i) => { const a = new THREE.Vector3(x0, 1.95, z0), b = new THREE.Vector3(x1, 0.05, z1), d = b.clone().sub(a), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      return <group key={'gr' + i}><mesh position={a.clone().add(b).multiplyScalar(0.5)} quaternion={q}><cylinderGeometry args={[0.012, 0.012, L, 4]} /><meshBasicMaterial color="#2a1e16" /></mesh><mesh position={[x1, 0.1, z1]} rotation={[0, 0, x1 > 0 ? -0.4 : 0.4]}><cylinderGeometry args={[0.025, 0.014, 0.26, 5]} /><meshStandardMaterial color="#6a4a2e" /></mesh></group>; })}
    {/* the door curtain: pleats gathered toward the -x door post as it opens; `ripple` billows it inward */}
    {Array.from({length: N}).map((_, i) => { const u = (i + 0.5) / N, x = -DW + u * span, bil = ripple * (0.22 * Math.sin(Math.PI * u) + 0.05 * Math.sin(lf * 0.55 + i * 1.3)), ry = (i % 2 ? 1 : -1) * (0.2 + 0.85 * cl(flap)) + ripple * 0.25 * Math.sin(lf * 0.4 + i);
      return <group key={'fl' + i} position={[x, DH / 2, 0.05 - bil + Math.sin(f * 0.06 + i) * 0.006]} rotation={[-bil * 0.35, ry, 0]}>
        <mesh><planeGeometry args={[w / Math.max(0.35, Math.cos(ry)) * 1.02, DH]} /><meshBasicMaterial color={night ? (i % 2 ? '#3a3040' : '#2c2434') : (i % 2 ? '#5e4232' : '#453024')} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, -DH / 2 + 0.1, 0.004]}><planeGeometry args={[w / Math.max(0.35, Math.cos(ry)) * 1.02, 0.07]} /><meshBasicMaterial color={night ? '#6a5a50' : '#b8925a'} side={THREE.DoubleSide} /></mesh></group>; })}
    <mesh position={[-DW + span + 0.012, DH / 2, 0.05 - ripple * 0.06]}><planeGeometry args={[0.035, DH]} /><meshBasicMaterial color="#160e08" side={THREE.DoubleSide} /></mesh>
  </group>; };

export const Mamre: React.FC<{f: number; lf: number; light: string; voice?: number; o?: MamO}> = ({f, lf, light, voice = 0, o = {}}) => {
  const night = light === 'RCSTAR' || light === 'RCNIGHT' || light === 'RCDUSK';
  const dry = ctex('ma_dry', 512, 512, dryDraw, [80, 80]);
  const tufts = useMemo(() => { const N = 1500, im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.03, 0.34, 4), new THREE.MeshStandardMaterial({roughness: 1}), N), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
    for (let i = 0; i < N; i++) { const near = i < 900, x = (rnd(i + 2000) - 0.5) * (near ? 30 : 100), z = (rnd(i + 2100) - 0.5) * (near ? 30 : 100) + (near ? 6 : 10), k = 0.5 + rnd(i + 2200) * 1.0;
      const bare = (Math.abs(x) < TW + 0.4 && z > -TD - 0.4 && z < 3.2) || Math.hypot(x - M_MAT[0], z - M_MAT[2]) < 2.2 || (Math.abs(x) < 1.3 && z > 0 && z < 6);
      e.set((rnd(i + 5) - 0.5) * 0.6, rnd(i) * 6, (rnd(i + 7) - 0.5) * 0.7); q.setFromEuler(e); m.compose(new THREE.Vector3(x, bare ? -1 : 0.15 * k, z), q, new THREE.Vector3(k, k, k)); im.setMatrixAt(i, m);
      im.setColorAt(i, c.set(['#b8a85a', '#d8c880', '#8a8a48', '#c8b468', '#a09a52'][i % 5])); }
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; return im; }, []);
  const hills = useMemo(() => Array.from({length: 24}).map((_, i) => { const a = i / 24 * Math.PI * 2 + rnd(i) * 0.2, d = 110 + rnd(i + 30) * 60; return {x: Math.cos(a) * d, z: Math.sin(a) * d, w: 36 + rnd(i + 60) * 40, h: 10 + rnd(i + 90) * 16}; }), []);
  const herd = useMemo(() => Array.from({length: 11}).map((_, i) => ({x: M_HERD[0] + Math.cos(i * 2.4) * (1.2 + (i % 4) * 1.5), z: M_HERD[2] + Math.sin(i * 2.4) * (1.0 + (i % 4) * 1.2), rot: rnd(i + 40) * 6.28, calf: i % 4 === 3, graze: i % 3 ? 1 : 0})), []);
  const vp = 1 + 0.05 * Math.sin(lf * 0.21) + 0.03 * Math.sin(lf * 0.47) + 0.16 * voice;
  const din = Math.max(0, o.din ?? 0) * vp, g = Math.max(0, o.glow ?? 0) * vp, gp = o.glowP ?? [0.2, 1.7, 2.2], wide = o.wide ?? 3.2;
  const flap = o.flap ?? 1, ripple = o.ripple ?? 0, shim = night ? 0 : o.shimmer ?? 1, sk = cl(o.scrollK ?? 0);
  return <>
    {/* ground: bleached summer grass, the trodden dust before the door and round the mat, a path between them */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[700, 700]} /><meshStandardMaterial map={dry} roughness={1} color={night ? '#ffffff' : '#ffe2bc'} /></mesh>
    {[[0, 2.2, 0, 7.4, 6.4], [0.4, 6.7, 0.3, 5.2, 4.2], [0.2, 4.6, 0, 2.4, 3.4], [-6, 8.6, 0.9, 2.0, 12], [-12, 13, 0.9, 2.2, 9]].map(([x, z, r, w, l], i) => <mesh key={'dp' + i} rotation={[-Math.PI / 2, 0, r]} position={[x, 0.012 + i * 0.001, z]} receiveShadow><planeGeometry args={[w, l]} /><meshStandardMaterial map={ctex('ma_dust', 256, 256, dustDraw, null)} transparent opacity={0.9} roughness={1} depthWrite={false} /></mesh>)}
    <primitive object={tufts} />
    {/* the horizon: dry golden shoulders, olive patches, far blue hills */}
    {hills.map((q, i) => <group key={'h' + i} position={[q.x, -q.h * 0.3, q.z]} scale={[q.w, q.h, q.w * 0.75]}><mesh><sphereGeometry args={[1, 16, 8]} /><meshStandardMaterial color={['#d2bc7c', '#c4b06c', '#b8ae6e', '#dcc88a'][i % 4]} roughness={1} /></mesh></group>)}
    {[[-170, 150, 100, 30], [-40, 200, 120, 36], [90, 190, 110, 30], [190, 120, 90, 26], [-210, 30, 80, 30], [220, -10, 90, 32], [-150, -180, 120, 36], [60, -210, 150, 40], [210, -150, 100, 34]].map(([x, z, w, h], i) => <mesh key={'fh' + i} position={[x, -h * 0.3, z]} scale={[w, h, w * 0.5]}><sphereGeometry args={[1, 18, 10]} /><meshBasicMaterial color={night ? ['#1e2a58', '#24306a', '#1a2450'][i % 3] : ['#9ab4d4', '#a8c0dc', '#90aacc'][i % 3]} fog={false} /></mesh>)}
    {/* the terebinth trees of Mamre and limestone in the dry grass */}
    <Terebinth p={M_TREE} f={f} s={1.12} />
    {[[-8.5, 14, 0.95], [10.5, 17, 1.0], [-13, 2, 0.9], [13, -2, 0.85], [-6.5, -11, 0.9], [7.5, -12.5, 1.0], [-22, 20, 1.0], [22, 9, 0.9], [3, 27, 1.05], [-28, -6, 0.9], [26, -18, 0.95]].map(([x, z, k], i) => <Terebinth key={'tb' + i} p={[x, 0, z]} f={f} s={k} i={i + 1} />)}
    {[[-4.6, 4.2, 0.5], [4.4, 3.2, 0.34], [3.6, 11.5, 0.6], [-5.5, 9.2, 0.4], [6.5, 7, 0.7], [-9, -2, 0.8], [-3.9, 12.6, 0.3], [9, 2, 0.5], [-1.9, 13.5, 0.45]].map(([x, z, k], i) => <Rock key={'rk' + i} p={[x, 0.22 * k, z]} s={[0.9 * k, 0.5 * k, 0.7 * k]} c={['#dccfae', '#cfc19e', '#e6d9ba'][i % 3]} r={i * 1.3} />)}
    {/* the camp: the big tent, two smaller ones behind, a rug on a line */}
    <BigTent f={f} lf={lf} flap={flap} ripple={ripple} night={night} />
    {[[-9.5, -8, 0.5, 0.62], [9, -10, -0.4, 0.7]].map(([x, z, r, s], i) => <group key={'t2' + i} position={[x, 0, z]} rotation={[0, r, 0]} scale={s}>
      <Slab p={[0, 2.3, -1.25]} s={[6.9, 0.06, SL + 0.1]} rot={[SLOPE, 0, 0]} map={ctex('ma_goat', 512, 256, goatDraw, [3, 1])} /><Slab p={[0, 2.3, -3.75]} s={[6.9, 0.06, SL + 0.1]} rot={[-SLOPE, 0, 0]} map={ctex('ma_goat', 512, 256, goatDraw, [3, 1])} />
      <Slab p={[0, 0.95, 0]} s={[6.6, 1.9, 0.06]} map={ctex('ma_goat', 512, 256, goatDraw, [3, 1])} /><Slab p={[0, 0.95, -5]} s={[6.6, 1.9, 0.06]} map={ctex('ma_goat', 512, 256, goatDraw, [3, 1])} />
      {[-1, 1].map((sd) => <Slab key={sd} p={[sd * 3.3, 1.1, -2.5]} s={[0.06, 2.2, 5]} c="#3b2e2a" />)}</group>)}
    <group position={[5.6, 0, 1.6]} rotation={[0, -0.5, 0]}>{[-1.3, 1.3].map((x) => <ICyl key={x} p={[x, 0.85, 0]} r0={0.045} h={1.7} c="#6a4a2e" seg={7} ink={0.02} />)}
      <mesh position={[0, 1.62, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 2.6, 4]} /><meshBasicMaterial color="#2a1e16" /></mesh>
      <mesh position={[0, 1.12, 0]} rotation={[Math.sin(f * 0.05) * 0.05, 0, 0]}><planeGeometry args={[1.5, 1.0]} /><meshStandardMaterial map={ctex('ma_rug', 256, 256, rugDraw, null)} roughness={1} side={THREE.DoubleSide} /></mesh></group>
    <Jar p={[-2.6, 0, 0.6]} s={1.2} c="#a0643a" /><Jar p={[-3.0, 0, 1.2]} s={0.9} c="#b87a46" />
    {/* inside the door: the sun on the floor, the empty basket, the kneading trough with three measures of fine meal */}
    {!night && <><mesh position={[0.36, 0.03, -0.62]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2 * DW, 1.3]} /><meshBasicMaterial color={din > 0.05 ? '#ffd27a' : '#ffe9bc'} transparent opacity={0.92} /></mesh>
      <mesh position={[0.3, 0.035, -0.9]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[3.0 + din * 0.8, 30]} /><meshBasicMaterial map={glowTex()} color={din > 0.05 ? '#ffb850' : '#ffd9a0'} transparent opacity={Math.min(0.75, 0.42 + din * 0.3)} depthWrite={false} /></mesh></>}
    <Basket p={M_BASKET} r={0.35} glow={o.cradle ?? 0} f={lf} cloth2={o.cloth2} />
    <group position={M_TROUGH} rotation={[0, 0.5, 0]}>
      <IB p={[0, 0.16, 0]} s={[1.15, 0.2, 0.5]} c="#8a5c34" ink={0.035} /><IB p={[0, 0.275, 0]} s={[1.03, 0.03, 0.38]} c="#f3ead4" ink={0} />
      <Blob p={[0.05, 0.32, 0]} s={[0.26, 0.1, 0.16]} c="#f0e2c0" ink={0.02} />
      {[-0.42, 0, 0.42].map((x, i) => <group key={i} position={[x, 0, -0.6]}><Bowl p={[0, 0, 0]} r={0.17} c="#b0703e" h={0.7} /><mesh position={[0, 0.15, 0]} scale={[1, 0.6, 1]}><sphereGeometry args={[0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#f6eeda" roughness={1} emissive="#fff0d0" emissiveIntensity={0.15} /></mesh></group>)}
    </group>
    {/* under the tree: the mat, and on it (meal) bread cakes, butter, milk and the dressed calf; water jar and basin for their feet */}
    <mesh position={[M_MAT[0], 0.03, M_MAT[2]]} rotation={[-Math.PI / 2, 0, 0.06]} receiveShadow><planeGeometry args={[2.3, 1.25]} /><meshStandardMaterial map={ctex('ma_mat', 512, 256, matDraw, null)} roughness={1} /></mesh>
    {o.meal && <group position={[M_MAT[0], 0.035, M_MAT[2]]}>
      {[0, 1, 2, 3].map((i) => <group key={'bc' + i} position={[-0.78 + (i % 2) * 0.05, 0.03 + i * 0.045, 0.1 + (i % 2) * 0.03]} rotation={[0, i, 0]}><mesh castShadow><cylinderGeometry args={[0.19, 0.2, 0.04, 14]} /><meshStandardMaterial color={i % 2 ? '#e6c88c' : '#dcb878'} roughness={1} /></mesh><mesh material={INK}><cylinderGeometry args={[0.205, 0.215, 0.05, 14]} /></mesh></group>)}
      <Bowl p={[-0.28, 0, -0.22]} r={0.15} c="#a86a3c" fill="#f4dc8a" /><Bowl p={[0.82, 0, -0.2]} r={0.17} c="#b87a46" fill="#fbf8f0" />
      <group position={[0.84, 0, 0.26]}><Jar p={[0, 0, 0]} s={0.62} c="#c08a56" /></group>
      <group position={[0.22, 0, 0.12]}><mesh castShadow position={[0, 0.02, 0]}><cylinderGeometry args={[0.36, 0.33, 0.04, 18]} /><meshStandardMaterial color="#9a6a40" roughness={0.9} /></mesh><mesh material={INK} position={[0, 0.02, 0]}><cylinderGeometry args={[0.375, 0.345, 0.05, 18]} /></mesh>
        {[[0, 0, 0.17, 0.1, 0.13], [-0.14, 0.08, 0.1, 0.07, 0.09], [0.15, -0.07, 0.11, 0.07, 0.09], [0.04, 0.14, 0.08, 0.06, 0.07]].map(([x, z, a, b, c], i) => <Blob key={i} p={[x, 0.07 + b * 0.5, z]} s={[a, b, c]} c={i % 2 ? '#8a4a2a' : '#a05a32'} ink={0.018} />)}
        {[0, 1, 2].map((i) => <sprite key={'st' + i} position={[(i - 1) * 0.1, 0.36 + ((f * 0.012 + i * 0.3) % 0.5), 0]} scale={[0.22, 0.3, 1]}><spriteMaterial map={puffTex()} color="#fff6e0" transparent opacity={0.22 * (1 - ((f * 0.012 + i * 0.3) % 0.5) * 2)} depthWrite={false} /></sprite>)}</group></group>}
    {o.wash !== false && <group position={M_WASH}><Jar p={[0, 0, 0]} s={1.5} c="#b0703e" /><Bowl p={[-0.62, 0, 0.3]} r={0.3} c="#a0643a" fill="#7ab4d2" h={0.36} /><IB p={[-0.3, 0.035, 0.75]} s={[0.4, 0.05, 0.26]} c="#efe6d0" ink={0.015} r={0.4} /></group>}
    {/* the boundary stone (front toward +z) */}
    {o.stone && <group position={M_STONE} rotation={[0, 0.12, 0]}><IB p={[0, 0.76, 0]} s={[1.9, 1.52, 0.34]} c="#e2d6ba" ink={0.05} />
      <mesh position={[0, 1.1, 0.176]}><planeGeometry args={[1.84, 0.66]} /><meshBasicMaterial map={stoneTex()} toneMapped={false} color={night ? '#9a94b0' : '#ffffff'} /></mesh>
      {[[-1.0, 0.3, 0.26], [1.05, -0.1, 0.22], [0.5, 0.4, 0.16], [-0.4, 0.42, 0.12]].map(([x, z, k], i) => <Rock key={i} p={[x, k * 0.5, z]} s={[k * 1.2, k * 0.8, k]} c={['#c8b894', '#b8a884', '#d4c4a0'][i % 3]} r={i * 1.7} />)}</group>}
    {/* the herd in the distance, and one calf led out of it */}
    {o.herd !== false && herd.map((h, i) => <Cow key={'cw' + i} p={[h.x, 0, h.z]} rot={h.rot} f={f} i={i} s={h.calf ? 0.58 : 1} calf={h.calf} graze={h.graze * (0.6 + 0.4 * Math.sin(f * 0.02 + i))} />)}
    {o.calf && <Cow p={[o.calf[0], 0, o.calf[1]]} rot={o.calf[2]} f={f} i={o.calfLight ? 1 : 3} s={o.calfLight ? 0.5 : 0.6} calf walk={1} />}
    {/* the heat of the day: wavering bands low over the far ground, dust hanging in the air */}
    {shim > 0.01 && Array.from({length: 12}).map((_, i) => { const a = i / 12 * 6.283 + 0.3, d = 34 + (i % 4) * 11, y = 0.5 + (i % 3) * 0.55 + Math.sin(f * 0.11 + i * 1.7) * 0.16;
      return <mesh key={'sh' + i} position={[Math.cos(a) * d, y, Math.sin(a) * d + 4]} rotation={[0, -a + Math.PI / 2, 0]} scale={[1 + 0.06 * Math.sin(f * 0.17 + i), 1, 1]}><planeGeometry args={[30, 0.5]} /><meshBasicMaterial map={glowTex()} color="#fff4d6" transparent opacity={shim * (0.3 + 0.16 * Math.sin(f * 0.23 + i * 2.1))} depthWrite={false} fog={false} side={THREE.DoubleSide} /></mesh>; })}
    {!night && Array.from({length: 14}).map((_, i) => { const x = -9 + rnd(i + 400) * 18 + Math.sin(f * 0.006 + i) * 1.2, z = 2 + rnd(i + 410) * 12, y = 0.3 + rnd(i + 420) * 1.3 + Math.sin(f * 0.02 + i) * 0.1, s = 1.2 + rnd(i + 430) * 1.8;
      return <sprite key={'du' + i} position={[x, y, z]} scale={[s * 1.5, s * 0.7, 1]}><spriteMaterial map={puffTex()} color="#f0dcae" transparent opacity={0.07 + 0.04 * Math.sin(f * 0.04 + i)} depthWrite={false} /></sprite>; })}
    {/* the LORD's presence seen from inside the tent: the whole doorway fills with warm light, shafts fall across the floor, motes drift in */}
    {din > 0.01 && <>
      <mesh position={[0, DH / 2 + 0.05, 0.3]}><planeGeometry args={[2 * DW + 0.5, DH + 0.5]} /><meshBasicMaterial map={glowTex()} color="#ffc060" transparent opacity={Math.min(0.62, 0.42 * din)} depthWrite={false} fog={false} toneMapped={false} side={THREE.DoubleSide} /></mesh>
      <sprite position={[0, 1.1, 0.12]} scale={[3.4 + din * 0.7, 3.8 + din * 0.7, 1]}><spriteMaterial map={glowTex()} color="#ffb24a" transparent opacity={Math.min(0.5, 0.3 * din)} depthWrite={false} fog={false} toneMapped={false} /></sprite>
      {[-0.62, -0.3, 0.02, 0.34, 0.64].map((x, i) => <mesh key={'ry' + i} position={[x + 0.25, 0.86, -1.05]} rotation={[-0.92, 0, 0.05 * (i - 2)]}><planeGeometry args={[0.2 + (i % 2) * 0.12, 2.9]} /><meshBasicMaterial map={rayTex()} color="#ffd070" transparent opacity={Math.min(0.34, (0.13 + 0.05 * Math.sin(lf * 0.13 + i * 2)) * din)} depthWrite={false} fog={false} toneMapped={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} /></mesh>)}
      {Array.from({length: 40}).map((_, i) => { const x = -0.8 + rnd(i + 300) * 1.9, z = 0.2 - ((rnd(i + 310) * 3.4 + lf * (0.008 + rnd(i + 330) * 0.012)) % 3.4), y = 0.15 + rnd(i + 320) * 1.7 + Math.sin(lf * 0.05 + i) * 0.06, s = 0.035 + rnd(i + 340) * 0.06;
        return <sprite key={'m' + i} position={[x, y, z]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color="#ffe6a8" transparent opacity={Math.min(1, din * (0.45 + 0.45 * Math.sin(lf * 0.17 + i * 1.7)))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}
      <pointLight position={[0.2, 1.3, -0.5]} color="#ffd08a" intensity={5 * Math.min(1.4, din)} distance={7} decay={1.6} /></>}
    {/* the same presence outside: a wide soft light hanging in the air (never on a person), rays, a warm pool on the ground, gold dust */}
    {g > 0.01 && <group position={gp}>
      <sprite scale={[wide * 2.6, wide * 2.3, 1]}><spriteMaterial map={glowTex()} color="#ffbe5a" transparent opacity={Math.min(0.5, 0.3 * g)} depthWrite={false} fog={false} toneMapped={false} /></sprite>
      <sprite scale={[wide * 1.15, wide * 1.05, 1]}><spriteMaterial map={glowTex()} color="#ffd684" transparent opacity={Math.min(0.62, 0.44 * g)} depthWrite={false} fog={false} toneMapped={false} /></sprite>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <mesh key={'r' + i} rotation={[0, 0, i * Math.PI / 7 + lf * 0.003]}><planeGeometry args={[wide * (i % 2 ? 2.6 : 3.4), 0.1 + (i % 3) * 0.05]} /><meshBasicMaterial map={glowTex()} color="#ffd070" transparent opacity={Math.min(0.2, 0.13 * g)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>)}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -gp[1] + 0.05, 0]}><circleGeometry args={[wide * 1.25, 36]} /><meshBasicMaterial map={glowTex()} color="#ffcf70" transparent opacity={Math.min(0.5, 0.36 * g)} depthWrite={false} toneMapped={false} /></mesh>
      {Array.from({length: 46}).map((_, i) => { const a = rnd(i + 500) * 6.28 + lf * 0.006 * (i % 2 ? 1 : -1), r = 0.15 + rnd(i + 510) * wide * 0.8, y = -gp[1] + 0.2 + ((rnd(i + 520) * 3.6 + lf * (0.006 + rnd(i + 530) * 0.012) * (i % 3 ? 1 : -1) + 36) % 3.6), s = 0.05 + rnd(i + 540) * 0.08;
        return <sprite key={'m' + i} position={[Math.cos(a) * r, y, Math.sin(a) * r * 0.6]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color="#fff0c0" transparent opacity={Math.min(1, g * (0.45 + 0.45 * Math.sin(lf * 0.17 + i * 1.7)))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}
      <pointLight color="#ffe2a0" intensity={6 * Math.min(1.4, g)} distance={10} decay={1.6} /></group>}
    {/* the later echo: a lamp-lit scroll that says where and when it comes from */}
    {sk > 0.01 && o.scrollP && <group position={o.scrollP}>
      {(o.lamp ?? 0) > 0.01 && <sprite position={[0, 0, -0.3]} scale={[5.2 * (o.scrollS ?? 1), 3.4 * (o.scrollS ?? 1), 1]}><spriteMaterial map={glowTex()} color="#ffb050" transparent opacity={Math.min(0.55, 0.5 * o.lamp! * (0.92 + 0.08 * Math.sin(lf * 0.6)))} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
      <sprite scale={[3.3 * (o.scrollS ?? 1), 1.68 * (o.scrollS ?? 1), 1]}><spriteMaterial map={scrollTex(sk, o.verse ?? 0)} transparent depthWrite={false} toneMapped={false} fog={false} color={night ? '#f2e4d0' : '#ffffff'} /></sprite></group>}
    {/* life in the air: a hawk or two turning high over the trees */}
    {[0, 1].map((i) => { const a = f * 0.008 + i * 2.6, R = 16 + i * 7; return <group key={'bd' + i} position={[4 + Math.cos(a) * R, 17 + i * 3, 12 + Math.sin(a) * R]} rotation={[0, -a, 0]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.36]} rotation={[sd * (Math.PI / 2 + Math.sin(f * 0.12 + i) * 0.2), 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.15, 0.85, 3]} /><meshBasicMaterial color="#3a2a34" /></mesh>)}</group>; })}
  </>;
};
