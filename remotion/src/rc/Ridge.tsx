// ---------- ridge (q107 Genesis 18:16-33, 1 Jan 2027): the bare ridge east of Mamre, high above the plain of the Jordan ----------
// Layout (m): the plateau is flat (y = 0) for z <= 0. At the LIP (z = 0.4) the ground ends: a limestone cliff falls to the plain
// 48 m below (y = -48 from z = 25). One narrow grassy SPUR (x -4.5..0.8) runs on from the lip, sloping down 10 degrees to z = 34;
// the footpath goes down it. The city of Sodom stands small and far on the plain at R_CITY (19.5, -48, 205): a walled town with flat
// roofs, a gate toward the ridge and window lamps that can come on (`lamps`). No smoke, no fire, no glow of doom: the city is never
// shown spared or destroyed. The footpath comes out of the west (-z, where Mamre's trees are: `trees`, off by default), reaches the
// lip at x = 0.5 and goes down the spur: ridgePath(d), d = metres walked from the lip. A stone waymarker SODOM with an arrow stands
// at the lip (R_MARK, face toward -z; its back is blank: leave `marker` off in reverse angles).
// "The men" (Genesis 18:16, 22; the text gives no number here) are NOT cards: `men` = metres down the path draws one small hazy cluster
// of hooded cloaks seen from behind, overlapping and half hidden in their own dust, so that no number can be counted and no face
// or light is ever on them.
// The LORD's presence is LIGHT ONLY and never a figure: `glow` / `glowP` [x, z] / `wide` = a soft gold shaft from the sky with a pool
// on the ground; it pulses with the `god` voice track and with `pulse`; `lift` 0..1 raises it off the ridge and lets it go.
// The "what if" graphics are CHALK DRAWINGS hanging in the air over the far city (never events, never a census): `nums` 0..6 rows
// of the column 50 45 40 30 20 10 (each new row strikes the one above), `ticks` 0..6, `flash` 0..6 (ticks flash in turn), `solo`
// (one big "50"), `marks` (chalk figure-marks in a dotted box with a "?"), a header WHAT IF?; `ring` 0..1 = a dotted gold circle
// that draws itself round the city, `ringA` its opacity (take it to 0 before the last frame); `outcry` 0..1 = abstract dark lines
// rising over the city (Genesis 18:20; nothing inside the city is shown).
// Other options (shot.rdg; every value can be keyframed): staff [x, z, tilt] (Abraham's staff planted in the dust), puff [x, z, t0],
// nation / nationA / nationP (a fan of small tents like a family tree: "a great nation", Genesis 18:18), scrollK / scrollY / scrollS
// / verse 0..8 / note 0..1 (a camera-fixed scroll HEBREWS · THE NEW TESTAMENT · LATER that writes whole words of Hebrews 7:25 and a
// plain note), dim 0..1 (the scene under the scroll is dimmed), wind 0..1.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';

type V3 = [number, number, number];
export type RdgO = {glow?: number; glowP?: [number, number]; wide?: number; pulse?: number; lift?: number; marker?: boolean; trees?: boolean; staff?: V3; puff?: V3;
  men?: number; menA?: number; /** the cluster at a free place instead of on the path down */ menP?: V3; /** the planted staff's height above its planted place (it drops and sticks) */ staffY?: number; /** 0..6: the numbers swell in turn */ bump?: number; /** fix round: numerals and ticks this many times larger, with a solid plum outline and a full-gold heading (wide shots) */ bold?: number; /** fix round: the shaft of light this many times stronger (still gold, never white) */ shaftK?: number; /** fix round: size of the dust puff */ puffK?: number; nums?: number; ticks?: number; flash?: number; solo?: number; marks?: number; marksA?: number; head?: number; chalkA?: number;
  ring?: number; ringA?: number; outcry?: number; lamps?: number; nation?: number; nationA?: number; nationP?: V3;
  scrollK?: number; scrollY?: number; scrollS?: number; verse?: number; note?: number; dim?: number; wind?: number};
export const R_CITY: V3 = [19.5, -48, 205], R_MARK: V3 = [2.2, 0, -0.5], R_LIP = 0.4, R_PLAIN = -48, SPUR: [number, number, number] = [-4.5, 0.8, 34];
export const R_NUMS = ['50', '45', '40', '30', '20', '10'];
export const R_VERSE = ['“…He', 'always', 'lives', 'to', 'make', 'intercession', 'for', 'them.”']; // Hebrews 7:25 (NKJV), the end of the verse
export const R_NOTE = 'them = all who come to God through Jesus';
/** ground height on the plateau and the spur; null = over the cliff */
export const ridgeY = (z: number, x = 0): number | null => z <= R_LIP ? 0 : x > SPUR[0] && x < SPUR[1] && z < SPUR[2] ? -z * 0.176 : null;
const PATH: V3[] = [[0.5, 0, 0], [-0.5, -1.77, 10], [-1.0, -3.53, 20], [-1.8, -5.65, 32], [-3, -9, 36], [-2, -20, 41], [5, -40, 48], [10, -48, 60], [18, -48, 120], [19.2, -48, 193]];
const PLEN = (() => { const a = [0]; for (let i = 1; i < PATH.length; i++) a.push(a[i - 1] + Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1], PATH[i][2] - PATH[i - 1][2])); return a; })();
/** a point on the path down to the city, d metres from the lip (the spur ends at about 33 m) */
export const ridgePath = (d0: number): V3 => { const d = Math.max(0, Math.min(PLEN[PLEN.length - 1], d0)); let i = 1; while (i < PATH.length - 1 && PLEN[i] < d) i++;
  const k = (d - PLEN[i - 1]) / (PLEN[i] - PLEN[i - 1]); return [0, 1, 2].map((j) => PATH[i - 1][j] + (PATH[i][j] - PATH[i - 1][j]) * k) as V3; };

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const TC: Record<string, THREE.Texture> = {};
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] | null = [1, 1]) => {
  const k = key + (rep ? rep.join('x') : ''); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const INK = new THREE.MeshBasicMaterial({color: '#1c1210', side: THREE.BackSide});
const INKF = new THREE.MeshBasicMaterial({color: '#3a2a2e', side: THREE.BackSide}); // a softer line for things far away
const PLUM = '#241726';

// ---------- textures ----------
const dryDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#d6bd7e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${i % 3 === 0 ? '238,216,160' : i % 3 === 1 ? '186,154,92' : '170,160,96'},${0.16 + rnd(i) * 0.18})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 30 + rnd(i + 3) * 80, 16 + rnd(i + 4) * 44, rnd(i + 5) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 2100; i++) { const d = rnd(i) > 0.55; g.strokeStyle = `rgba(${d ? '128,108,56' : '252,238,190'},${0.2 + rnd(i + 5) * 0.25})`; g.lineWidth = 1.4 + rnd(i + 9) * 1.5; const x = rnd(i + 1) * w, y = rnd(i + 2) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 + rnd(i + 3) * 7, y - 4 - rnd(i + 4) * 8); g.stroke(); }
  for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(236,228,206,${0.25 + rnd(i + 3) * 0.3})`; g.beginPath(); g.ellipse(rnd(i + 21) * w, rnd(i + 22) * h, 2 + rnd(i) * 6, 1.5 + rnd(i + 1) * 3.5, 0, 0, 7); g.fill(); } };
const rockDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#d8c8a4'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 22) { g.fillStyle = `rgba(${(y / 22) % 3 === 0 ? '150,120,90' : (y / 22) % 3 === 1 ? '240,228,200' : '190,160,120'},${0.22 + rnd(y) * 0.2})`; g.fillRect(0, y + rnd(y + 3) * 8, w, 6 + rnd(y + 1) * 10); }
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(90,64,52,${0.12 + rnd(i) * 0.2})`; g.lineWidth = 1 + rnd(i + 2) * 2.4; const x = rnd(i + 5) * w, y = rnd(i + 6) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i + 7) - 0.5) * 30, y + 10 + rnd(i + 8) * 40); g.stroke(); } };
const dustDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.clearRect(0, 0, w, h); const q = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  q.addColorStop(0, 'rgba(236,214,168,1)'); q.addColorStop(0.6, 'rgba(230,204,152,0.9)'); q.addColorStop(0.85, 'rgba(220,196,138,0.4)'); q.addColorStop(1, 'rgba(220,196,138,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 200; i++) { const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 1)) * w * 0.42; g.fillStyle = `rgba(${rnd(i + 2) > 0.5 ? '150,116,72' : '252,240,204'},${0.12 + rnd(i + 3) * 0.2})`; g.beginPath(); g.ellipse(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 2 + rnd(i + 4) * 7, 1 + rnd(i + 5) * 3, a, 0, 7); g.fill(); } };
// the plain of the Jordan from far above: a patchwork of watered fields, groves, the river and the road to the city gate
const PX0 = -300, PX1 = 300, PZ0 = 20, PZ1 = 420;
const plainDraw = (g: CanvasRenderingContext2D, W: number, H: number) => { const X = (x: number) => (x - PX0) / (PX1 - PX0) * W, Z = (z: number) => (z - PZ0) / (PZ1 - PZ0) * H;
  g.fillStyle = '#a9b184'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 760; i++) { const x = rnd(i + 1) * W, y = rnd(i + 2) * H, w = 26 + rnd(i + 3) * 70, h = 8 + rnd(i + 4) * 22; g.save(); g.translate(x, y); g.rotate((rnd(i + 5) - 0.5) * 0.5);
    g.fillStyle = ['#8fae66', '#7ba05c', '#c9c088', '#a3b070', '#98b872', '#b9b47c', '#6f9656'][i % 7]; g.globalAlpha = 0.55 + rnd(i + 6) * 0.4; g.fillRect(-w / 2, -h / 2, w, h); g.globalAlpha = 0.35; g.strokeStyle = '#6f6a3c'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); }
  g.globalAlpha = 1; g.lineCap = 'round'; g.lineJoin = 'round';
  const river: [number, number][] = []; for (let i = 0; i <= 60; i++) { const x = PX0 + (PX1 - PX0) * i / 60; river.push([x, 262 + Math.sin(i * 0.5) * 16 + Math.sin(i * 0.19 + 1) * 24]); }
  for (const [lw, c] of [[30, 'rgba(96,130,74,0.8)'], [13, '#9cc4d2'], [5, '#d8ecf0']] as [number, string][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); river.forEach(([x, z], i) => i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))); g.stroke(); }
  for (let i = 0; i < 900; i++) { const near = i < 420, x = near ? X(river[Math.floor(rnd(i) * 60)][0]) + (rnd(i + 1) - 0.5) * 80 : rnd(i + 1) * W, y = near ? Z(river[Math.floor(rnd(i) * 60)][1]) + (rnd(i + 2) - 0.5) * 60 : rnd(i + 2) * H; g.fillStyle = i % 3 ? '#4f7a3c' : '#63903f'; g.globalAlpha = 0.75; g.beginPath(); g.arc(x, y, 2.5 + rnd(i + 3) * 4, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.strokeStyle = '#ecdcae'; g.lineWidth = 5; g.beginPath(); g.moveTo(X(10), Z(60)); g.lineTo(X(18), Z(120)); g.lineTo(X(19.2), Z(193)); g.stroke();
  const q = g.createRadialGradient(X(19.5), Z(205), 10, X(19.5), Z(205), 130); q.addColorStop(0, 'rgba(222,208,158,0.95)'); q.addColorStop(0.5, 'rgba(206,198,146,0.5)'); q.addColorStop(1, 'rgba(206,198,146,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H); };
const glowTex = () => ctex('rg_glow', 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.3, 'rgba(255,255,255,0.6)'); q.addColorStop(0.65, 'rgba(255,255,255,0.18)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }, null);
const puffTex = () => ctex('rg_puff', 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,0.95)'); q.addColorStop(0.55, 'rgba(255,255,255,0.6)'); q.addColorStop(0.85, 'rgba(255,255,255,0.15)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }, null);
const shaftTex = () => ctex('rg_shaft', 64, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.3, 'rgba(255,255,255,0.45)'); q.addColorStop(0.86, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 256); }, null);
const barTex = () => ctex('rg_bar', 32, 128, (g) => { g.clearRect(0, 0, 32, 128); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(11, 4, 10, 120, 5); g.fill(); }, null);
const wispTex = () => ctex('rg_wisp', 256, 32, (g) => { const q = g.createLinearGradient(0, 0, 256, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,255,255,0.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 12, 256, 8);
  const s = g.createLinearGradient(0, 0, 0, 32); s.addColorStop(0, 'rgba(0,0,0,1)'); s.addColorStop(0.5, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = s; g.fillRect(0, 0, 256, 32); }, null);
// chalk: a soft plum shadow for reading on a bright sky, a solid body, then the grain rubbed out of it
const grain = (g: CanvasRenderingContext2D, W: number, H: number, seed: number, n: number) => { g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < n; i++) { g.fillStyle = `rgba(0,0,0,${0.18 + rnd(i + seed) * 0.35})`; g.fillRect(rnd(i + seed + 1) * W, rnd(i + seed + 2) * H, 2 + rnd(i + seed + 3) * 9, 1 + rnd(i + seed + 4) * 2.4); } g.globalCompositeOperation = 'source-over'; };
const chalkTex = (txt: string, color = '#fdf8ea', px = 250, W0 = 512, H0 = 320) => ctex('rg_ch_' + txt + color + px, W0, H0, (g, W, H) => { g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${px}px Poppins, Arial Black, sans-serif`; g.lineJoin = 'round';
  g.save(); g.translate(W / 2, H / 2 + 6); g.rotate(-0.035); g.strokeStyle = 'rgba(36,23,38,0.62)'; g.lineWidth = px * 0.11; g.strokeText(txt, 4, 9, W - 40); g.fillStyle = color; g.fillText(txt, 0, 0, W - 40); g.restore(); grain(g, W, H, txt.length * 17 + px, 700); }, null);
const chalkTexB = (txt: string, color = '#fdf8ea', px = 250, W0 = 512, H0 = 320) => ctex('rg_chB_' + txt + color + px, W0, H0, (g, W, H) => { g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${px}px Poppins, Arial Black, sans-serif`; g.lineJoin = 'round';
  g.save(); g.translate(W / 2, H / 2 + 6); g.rotate(-0.035); g.strokeStyle = PLUM; g.lineWidth = px * 0.13; g.strokeText(txt, 0, 2, W - 56); g.fillStyle = color; g.fillText(txt, 0, 0, W - 56); g.restore();
  g.save(); g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(36,23,38,${0.06 + rnd(i + px) * 0.1})`; g.fillRect(rnd(i + 1 + px) * W, rnd(i + 2 + px) * H, 2 + rnd(i + 3) * 9, 1 + rnd(i + 4) * 2); } g.restore(); }, null);
const tickTexB = () => ctex('rg_tickB', 256, 256, (g, W, H) => { g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round'; for (const [c, lw] of [[PLUM, 56], ['#ffd84a', 34]] as [string, number][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(48, 138); g.lineTo(106, 196); g.lineTo(210, 60); g.stroke(); } }, null);
const arcTex = () => ctex('rg_arc', 256, 128, (g, W, H) => { g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.arc(W / 2, H + 150, 250, -Math.PI / 2 - 0.42, -Math.PI / 2 + 0.42); g.stroke(); }, null);
const tickTex = () => ctex('rg_tick', 256, 256, (g, W, H) => { g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round'; for (const [c, lw, d] of [['rgba(36,23,38,0.62)', 50, 7], ['#ffd84a', 34, 0]] as [string, number, number][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(44 + d, 138 + d); g.lineTo(104 + d, 198 + d); g.lineTo(214 + d, 56 + d); g.stroke(); } grain(g, W, H, 77, 260); }, null);
const strikeTex = () => ctex('rg_strike', 512, 64, (g, W, H) => { g.clearRect(0, 0, W, H); g.lineCap = 'round'; for (const [c, lw, d] of [['rgba(36,23,38,0.6)', 30, 5], ['#fdf8ea', 20, 0]] as [string, number, number][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(24, 40 + d); g.quadraticCurveTo(W / 2, 14 + d, W - 24, 30 + d); g.stroke(); } grain(g, W, H, 31, 240); }, null);
// the figure-marks: plain chalk marks in a dotted box with a question mark (a "suppose", not a head count of real people)
const marksTex = (n: number) => ctex('rg_marks' + n, 640, 512, (g, W, H) => { g.clearRect(0, 0, W, H); const rows = Math.ceil(n / 10), bh = 44 + rows * 76;
  g.setLineDash([20, 18]); g.lineCap = 'round'; for (const [c, lw, d] of [['rgba(36,23,38,0.55)', 14, 4], ['#fdf8ea', 8, 0]] as [string, number, number][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.roundRect(24 + d, 70 + d, W - 110, bh, 26); g.stroke(); } g.setLineDash([]);
  for (let i = 0; i < n; i++) { const x = 64 + (i % 10) * 50.5, y = 112 + Math.floor(i / 10) * 76; for (const [c, d] of [['rgba(36,23,38,0.55)', 4], ['#fdf8ea', 0]] as [string, number][]) { g.fillStyle = c; g.beginPath(); g.arc(x + d, y + d, 10, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 6 + d, y + 13 + d); g.lineTo(x + 6 + d, y + 13 + d); g.lineTo(x + 13 + d, y + 48 + d); g.lineTo(x - 13 + d, y + 48 + d); g.closePath(); g.fill(); } }
  g.font = '900 120px Poppins, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(36,23,38,0.62)'; g.lineWidth = 14; g.strokeText('?', W - 44, 84); g.fillStyle = '#ffd84a'; g.fillText('?', W - 48, 78); grain(g, W, H, n * 3 + 5, 700); }, null);
// the dotted gold "what if" ring: dashes appear one after another round the circle
const RN = 40;
const ringTex = (k0: number) => { const n = Math.round(cl(k0) * RN); return ctex('rg_ring' + n, 512, 512, (g, W, H) => { g.clearRect(0, 0, W, H); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i / RN * Math.PI * 2, a1 = a0 + Math.PI * 2 / RN * 0.52; for (const [c, lw, r] of [['rgba(36,23,38,0.5)', 17, 231], ['#ffcf4a', 11, 232]] as [string, number, number][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.arc(W / 2, H / 2 + (c[0] === 'r' ? 4 : 0), r, a0, a1); g.stroke(); } } }, null); };
// the stone waymarker: SODOM and an arrow down toward the plain, cut and painted on the face toward the plateau
const markTex = () => ctex('rg_mark', 512, 640, (g, W, H) => { g.fillStyle = '#e4d8bc'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '120,100,70' : '255,250,230'},${0.05 + rnd(i + 3) * 0.1})`; g.beginPath(); g.ellipse(rnd(i + 7) * W, rnd(i + 11) * H, 2 + rnd(i) * 14, 1 + rnd(i + 1) * 5, rnd(i + 2) * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(90,70,44,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(W * 0.1, H * 0.74); g.lineTo(W * 0.24, H * 0.82); g.lineTo(W * 0.2, H * 0.95); g.stroke();
  g.font = '900 150px Poppins, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,250,235,0.7)'; g.fillText('SODOM', W / 2 + 3, 138, W - 56); g.fillStyle = '#4a3220'; g.fillText('SODOM', W / 2, 134, W - 56);
  g.lineCap = 'round'; g.lineJoin = 'round'; for (const [c, d] of [['rgba(255,250,235,0.7)', 4], ['#7a2e20', 0]] as [string, number][]) { g.strokeStyle = c; g.lineWidth = 34; g.beginPath(); g.moveTo(150 + d, 250 + d); g.lineTo(340 + d, 470 + d); g.stroke(); g.beginPath(); g.moveTo(352 + d, 330 + d); g.lineTo(352 + d, 486 + d); g.lineTo(200 + d, 486 + d); g.stroke(); } }, null);
// "the men": hooded cloaks seen from behind, overlapping, cut off by each other and by their own dust. Drawn alike; no faces, no light.
const menTex = (ph: number) => ctex('rg_men' + ph, 512, 384, (g, W, H) => { g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
  // ONE soft shape seen from behind: rounded hoods sunk into their cloaks and run together (one outer line only: no head discs, no
  // line between one cloak and the next, no marks that could be a face), long folds swaying with the walk, and under the ragged hem
  // more stepping legs than anyone could pair up, half lost in dust
  const sw = (k: number) => Math.sin((ph / 4 + k) * Math.PI * 2);
  const B: [number, number, number, number][] = [[0.5, 84, 44, 0], [0.41, 66, 40, 0.5], [0.585, 98, 40, 0.25], [0.465, 44, 30, 0.75], [0.33, 120, 34, 0.4], [0.665, 132, 32, 0.6]]; // hood [x, top, r, step]: they walk close together, and from behind they cover one another
  // every piece is its own path (pieces in one path cancel each other where they overlap and leave eye-shaped holes)
  const P: (() => void)[] = []; for (const [x, y, r, k] of B) { const yy = y + Math.abs(sw(k)) * 7, X = x * W, s2 = sw(k) * 5; P.push(() => { g.beginPath(); g.ellipse(X, yy + r, r, r * 1.05, 0, 0, 7); });
    P.push(() => { g.beginPath(); g.moveTo(X - r * 0.8, yy + r * 1.5); g.bezierCurveTo(X - r * 1.7, yy + r * 2.2, X - r * 1.5, 250, X - r * 1.75 + s2, 326); g.lineTo(X + r * 1.75 + s2, 326); g.bezierCurveTo(X + r * 1.5, 250, X + r * 1.7, yy + r * 2.2, X + r * 0.8, yy + r * 1.5); g.closePath(); }); }
  P.push(() => { g.beginPath(); g.moveTo(W * 0.31, 175); g.lineTo(W * 0.41, 118); g.lineTo(W * 0.465, 86); g.lineTo(W * 0.5, 132); g.lineTo(W * 0.585, 146); g.lineTo(W * 0.68, 180); g.lineTo(W * 0.72, 326); g.lineTo(W * 0.27, 326); g.closePath(); });
  const mass = (op: 'fill' | 'stroke' | 'clip') => { if (op === 'clip') { g.beginPath(); g.rect(W * 0.2, 150, W * 0.6, 180); g.clip(); return; } for (const q of P) { q(); if (op === 'fill') g.fill(); else g.stroke(); } };
  for (let i = 0; i < 9; i++) { const x = W * (0.3 + i * 0.05), st = sw(i * 0.37); g.strokeStyle = '#4a3a34'; g.lineWidth = 9; g.beginPath(); g.moveTo(x, 322); g.lineTo(x + st * 9, 362 - Math.max(0, st) * 12); g.stroke(); }
  const q0 = g.createLinearGradient(0, 40, 0, 330); q0.addColorStop(0, '#5a4644'); q0.addColorStop(0.5, '#6c5650'); q0.addColorStop(1, '#7c6658'); g.fillStyle = q0; mass('fill');
  g.save(); mass('clip'); for (let i = 0; i < 8; i++) { const x = W * (0.35 + i * 0.042 + (rnd(i + 31) - 0.5) * 0.015), y0 = 190 + rnd(i + 37) * 30, b = sw(i * 0.23) * 9; g.strokeStyle = `rgba(52,38,36,${0.2 + rnd(i + 41) * 0.16})`; g.lineWidth = 3 + rnd(i + 43) * 3; g.beginPath(); g.moveTo(x, y0); g.bezierCurveTo(x + b * 0.3, y0 + 40, x + b, 300, x + b * 1.3, 332); g.stroke(); } g.restore();
  g.globalCompositeOperation = 'destination-over'; g.strokeStyle = 'rgba(58,42,40,0.9)'; g.lineWidth = 12; mass('stroke'); g.globalCompositeOperation = 'destination-out';
  const e = g.createLinearGradient(0, 0, W, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.2, 'rgba(0,0,0,1)'); e.addColorStop(0.36, 'rgba(0,0,0,0)'); e.addColorStop(0.64, 'rgba(0,0,0,0)'); e.addColorStop(0.8, 'rgba(0,0,0,1)'); e.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = e; g.fillRect(0, 0, W, H);
  const q = g.createLinearGradient(0, 300, 0, H); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,0.8)'); g.fillStyle = q; g.fillRect(0, 300, W, H); g.globalCompositeOperation = 'source-over'; }, null);
// "a great nation" drawn as a fan of small tents, like a family tree (a picture of the promise, Genesis 18:18)
const NAT = (() => { const P: {x: number; y: number; s: number; lv: number; par: number}[] = [{x: 256, y: 470, s: 1.25, lv: 0, par: -1}];
  [-1, 0, 1].forEach((k) => P.push({x: 256 + k * 120, y: 352, s: 1, lv: 1, par: 0}));
  for (let i = 0; i < 7; i++) P.push({x: 256 + (i - 3) * 68, y: 236 - Math.abs(i - 3) * -10, s: 0.8, lv: 2, par: 1 + Math.min(2, Math.floor(i / 2.34))});
  for (let i = 0; i < 13; i++) P.push({x: 256 + (i - 6) * 39, y: 118 + Math.abs(i - 6) * 9, s: 0.58, lv: 3, par: 4 + Math.min(6, Math.floor(i / 1.86))}); return P; })();
const nationTex = (k0: number) => { const q = Math.round(cl(k0) * 12); return ctex('rg_nat' + q, 512, 512, (g, W, H) => { g.clearRect(0, 0, W, H); const k = q / 12; g.lineCap = 'round'; g.lineJoin = 'round';
  const on = (lv: number) => cl((k - lv * 0.24) / 0.2);
  for (const p of NAT) { if (p.par < 0) continue; const a = on(p.lv); if (a <= 0) continue; const o = NAT[p.par]; g.globalAlpha = a; for (const [c, lw] of [['rgba(36,23,38,0.5)', 9], ['#ffe9a8', 4.5]] as [string, number][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(o.x, o.y - 26 * o.s); g.quadraticCurveTo(o.x, (o.y + p.y) / 2, o.x + (p.x - o.x) * a, o.y - 26 * o.s + (p.y + 14 * p.s - o.y + 26 * o.s) * a); g.stroke(); } }
  for (const p of NAT) { const a = p.lv ? on(p.lv) : 1; if (a < 0.5) continue; const s = p.s * 34 * (0.6 + 0.4 * a); g.globalAlpha = cl(a * 1.4); g.fillStyle = ['#f6ecd2', '#e9d6a6', '#f0dfb8'][(p.x | 0) % 3]; g.strokeStyle = PLUM; g.lineWidth = 4.5;
    g.beginPath(); g.moveTo(p.x, p.y - s); g.lineTo(p.x + s * 1.15, p.y + s * 0.5); g.lineTo(p.x - s * 1.15, p.y + s * 0.5); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#4a342c'; g.beginPath(); g.moveTo(p.x, p.y - s * 0.25); g.lineTo(p.x + s * 0.3, p.y + s * 0.5); g.lineTo(p.x - s * 0.3, p.y + s * 0.5); g.closePath(); g.fill(); } g.globalAlpha = 1; }, null); };
// the scroll for the later echo: a heading that says where and when, the verse in whole words, then a plain note in another hand
const SROWS = [[0, 1, 2], [3, 4, 5], [6, 7]];
const scrollTex = (k0: number, n0: number, note0: number) => { const q = Math.round(cl(k0) * 16), n = Math.max(0, Math.min(R_VERSE.length, Math.floor(n0 + 0.001))), nt = note0 > 0.5 ? 1 : 0; return ctex('rg_scroll' + q + '_' + n + '_' + nt, 1200, 800, (g, W, H) => { g.clearRect(0, 0, W, H); const k = q / 16, half = 46 + (W / 2 - 80) * k;
  g.save(); g.beginPath(); g.rect(W / 2 - half, 50, half * 2, H - 100); g.clip(); g.fillStyle = '#f4e6c2'; g.fillRect(0, 50, W, H - 100);
  for (let y = 80; y < H - 60; y += 30) { g.strokeStyle = 'rgba(120,84,40,0.09)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.textBaseline = 'middle'; g.textAlign = 'center';
  g.fillStyle = '#7a2e20'; g.beginPath(); g.roundRect(W / 2 - 490, 84, 980, 96, 48); g.fill(); g.fillStyle = '#fff3dc'; g.font = '900 47px Poppins, Arial Black, sans-serif'; g.fillText('HEBREWS · THE NEW TESTAMENT · LATER', W / 2, 134, 920);
  g.font = '700 86px Lora, Georgia, serif'; g.textAlign = 'left'; g.fillStyle = PLUM;
  SROWS.forEach((row, r) => { const sp = g.measureText(' ').width, ws = row.map((i) => R_VERSE[i]), tw = ws.reduce((a, w) => a + g.measureText(w).width, 0) + sp * (ws.length - 1); let x = W / 2 - tw / 2; row.forEach((i) => { if (i < n) g.fillText(R_VERSE[i], x, 280 + r * 118); x += g.measureText(R_VERSE[i]).width + sp; }); });
  if (nt) { g.setLineDash([14, 12]); g.strokeStyle = 'rgba(122,46,32,0.75)'; g.lineWidth = 4; g.beginPath(); g.roundRect(W / 2 - 470, 612, 940, 92, 18); g.stroke(); g.setLineDash([]); g.textAlign = 'center'; g.fillStyle = '#5a3a22'; g.font = '700 44px Poppins, Arial, sans-serif'; g.fillText(R_NOTE, W / 2, 660, 900); }
  g.restore(); g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeRect(W / 2 - half, 50, half * 2, H - 100);
  for (const s of [-1, 1]) { const x = W / 2 + s * half; g.fillStyle = '#d8c08a'; g.beginPath(); g.roundRect(x - 30, 22, 60, H - 44, 26); g.fill(); g.stroke(); g.fillStyle = '#7a5232'; for (const y of [10, H - 34]) { g.beginPath(); g.roundRect(x - 14, y, 28, 24, 8); g.fill(); g.stroke(); } }
}, null); };

// ---------- pieces ----------
const Rock: React.FC<{p: V3; s: V3; c?: string; r?: number; far?: boolean}> = ({p, s, c = '#d6c8a6', r = 0, far}) => { const m = Math.max(s[0], s[1], s[2]);
  return <group position={p} rotation={[0, r, 0]} scale={s}><mesh castShadow={!far} receiveShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color={c} roughness={1} flatShading /></mesh>
    <mesh material={far ? INKF : INK} scale={1 + Math.min(0.07, (far ? 0.3 : 0.035) / m)}><dodecahedronGeometry args={[1, 1]} /></mesh></group>; };
const FBox: React.FC<{p: V3; s: V3; c: string; r?: number; ink?: number}> = ({p, s, c, r = 0, ink = 0.26}) => <group position={p} rotation={[0, r, 0]}>
  <mesh><boxGeometry args={s} /><meshStandardMaterial color={c} roughness={1} /></mesh>{ink > 0 && <mesh material={INKF}><boxGeometry args={[s[0] + ink, s[1] + ink, s[2] + ink]} /></mesh>}</group>;
const strip = (z0: number, y0: number, z1: number, y1: number, W: number, ru: number, rv: number) => { const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-W, y0, z0, W, y0, z0, W, y1, z1, -W, y1, z1]), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, ru, 0, ru, rv, 0, rv]), 2)); g.setIndex([0, 3, 1, 1, 3, 2]); g.computeVertexNormals(); return g; };
// the spur: its grassy top, and rock faces on both sides and at its end
const spurGeo = () => { const [x0, x1, L] = SPUR, yE = -L * 0.176, B = R_PLAIN - 2; const top = new THREE.BufferGeometry();
  top.setAttribute('position', new THREE.BufferAttribute(new Float32Array([x0, 0, R_LIP, x1, 0, R_LIP, x1, yE, L, x0, yE, L]), 3)); top.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 6, 0, 6]), 2)); top.setIndex([0, 3, 1, 1, 3, 2]); top.computeVertexNormals();
  const side = new THREE.BufferGeometry(); const P: number[] = [], U: number[] = [], I: number[] = []; const quad = (a: V3, b: V3, c: V3, d: V3) => { const n = P.length / 3; P.push(...a, ...b, ...c, ...d); U.push(0, 1, 1, 1, 1, 0, 0, 0); I.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  quad([x1, 0, R_LIP], [x1, yE, L], [x1 + 9, B, L + 6], [x1 + 9, B, R_LIP + 12]); quad([x0, yE, L], [x0, 0, R_LIP], [x0 - 9, B, R_LIP + 12], [x0 - 9, B, L + 6]); quad([x1, yE, L], [x0, yE, L], [x0 - 9, B, L + 14], [x1 + 9, B, L + 14]);
  side.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); side.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); side.setIndex(I); side.computeVertexNormals(); return {top, side}; };
// a terebinth far off (only for the glimpse back toward Mamre)
const FarTree: React.FC<{p: V3; s: number; i: number; night: boolean}> = ({p, s, i, night}) => <group position={p} scale={s}>
  <mesh position={[0, 1.3, 0]}><cylinderGeometry args={[0.3, 0.5, 2.6, 7]} /><meshStandardMaterial color="#5e4834" roughness={1} flatShading /></mesh>
  {[[0, 4.3, 0, 2.7], [2.1, 3.9, 0.3, 1.8], [-2.2, 3.9, 0.2, 1.9], [0.4, 5.1, -0.4, 1.7]].map(([x, y, z, r], j) => <group key={j} position={[x, y, z]}><mesh scale={[1, 0.58, 1]}><sphereGeometry args={[r, 10, 7]} /><meshStandardMaterial color={night ? '#3a4a4a' : ['#5b7a36', '#6a8a3c', '#52703a', '#74913f'][(j + i) % 4]} roughness={1} flatShading /></mesh>
    <mesh material={INKF} scale={[1.04, 0.62, 1.04]}><sphereGeometry args={[r, 10, 7]} /></mesh></group>)}</group>;

const CW = 10.5; // half width of the city wall square
const City: React.FC<{f: number; lamps: number; night: boolean}> = ({f, lamps, night}) => {
  const houses = useMemo(() => Array.from({length: 46}).map((_, i) => { const gx = (i % 7) - 3, gz = Math.floor(i / 7) - 3; return {x: gx * 2.75 + (rnd(i + 900) - 0.5) * 1.2, z: gz * 2.75 + (rnd(i + 910) - 0.5) * 1.2, w: 1.9 + rnd(i + 920) * 1.3, d: 1.9 + rnd(i + 930) * 1.2, h: 2.4 + rnd(i + 940) * 2.6 + (i === 24 ? 3.4 : 0), c: ['#ead9b0', '#dcc596', '#f1e4c2', '#d3b884', '#e6d0a0'][i % 5], r: (rnd(i + 950) - 0.5) * 0.3}; }), []);
  const wc = '#dcc79c', NL = 44, lit = Math.floor(cl(lamps) * NL + 0.001);
  return <group position={R_CITY}>
    <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[19, 40]} /><meshBasicMaterial map={ctex('rg_dust', 256, 256, dustDraw, null)} transparent opacity={0.9} depthWrite={false} /></mesh>
    {/* walls, corner and gate towers, the gate toward the ridge */}
    {[[0, CW, 2 * CW, 0.9], [-CW, 0, 0.9, 2 * CW], [CW, 0, 0.9, 2 * CW]].map(([x, z, w, d], i) => <FBox key={'w' + i} p={[x, 2.1, z]} s={[w, 4.2, d]} c={wc} />)}
    {[-1, 1].map((sd) => <FBox key={'wf' + sd} p={[sd * (CW + 1.5) / 2, 2.1, -CW]} s={[CW - 1.5, 4.2, 0.9]} c={wc} />)}
    <FBox p={[0, 3.7, -CW]} s={[3.2, 1.0, 0.9]} c={wc} ink={0.2} /><mesh position={[0, 1.55, -CW - 0.02]}><boxGeometry args={[2.6, 3.1, 0.5]} /><meshBasicMaterial color="#3a2a26" /></mesh>
    {[[-CW, -CW], [CW, -CW], [-CW, CW], [CW, CW], [-2.3, -CW], [2.3, -CW], [-CW, 0], [CW, 0]].map(([x, z], i) => <group key={'t' + i}><FBox p={[x, 3.1, z]} s={[2.1, 6.2, 2.1]} c="#e6d3a8" />
      {[-1, 1].map((a) => [-1, 1].map((b) => <FBox key={a + '_' + b} p={[x + a * 0.72, 6.45, z + b * 0.72]} s={[0.55, 0.55, 0.55]} c="#e6d3a8" ink={0.16} />))}</group>)}
    {Array.from({length: 14}).map((_, i) => <FBox key={'m' + i} p={[-CW + 1.6 + i * 1.5, 4.5, -CW]} s={[0.7, 0.6, 0.95]} c={wc} ink={0.16} />)}
    {/* flat-roofed houses inside, a few palms, a roof awning or two */}
    {houses.map((h, i) => <group key={'h' + i}><FBox p={[h.x, h.h / 2, h.z]} s={[h.w, h.h, h.d]} c={h.c} r={h.r} /><mesh position={[h.x, h.h + 0.03, h.z]} rotation={[-Math.PI / 2, 0, -h.r]}><planeGeometry args={[h.w * 0.8, h.d * 0.8]} /><meshStandardMaterial color="#f6ecd0" roughness={1} /></mesh></group>)}
    {[[-6.5, 5.5], [5.8, -6.2], [1.2, 7.4], [-7.6, -2.5], [8.1, 3.1]].map(([x, z], i) => <group key={'p' + i} position={[x, 0, z]}><mesh position={[0, 3.2, 0]}><cylinderGeometry args={[0.16, 0.24, 6.4, 6]} /><meshStandardMaterial color="#7a5a3a" roughness={1} /></mesh>
      {[0, 1, 2, 3, 4, 5].map((j) => <mesh key={j} position={[Math.cos(j * 1.05) * 1.1, 6.3, Math.sin(j * 1.05) * 1.1]} rotation={[0.5 * Math.sin(j * 1.05), 0, -0.5 * Math.cos(j * 1.05) + Math.sin(f * 0.05 + j + i) * 0.04]} scale={[1.5, 0.22, 0.6]}><sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color={night ? '#3c5648' : '#4f7e3c'} roughness={1} flatShading /></mesh>)}</group>)}
    {/* evening lamps: small warm windows coming on one by one (a neutral sign of life: nothing is said by them about the city's end) */}
    {Array.from({length: NL}).map((_, i) => { if (i >= lit) return null; const h = houses[(i * 5 + 3) % houses.length], onWall = i % 6 === 5, x = onWall ? -CW + 1.2 + rnd(i + 700) * (2 * CW - 2.4) : h.x + (rnd(i + 710) - 0.5) * h.w * 0.5, y = onWall ? 5.3 : h.h * (0.45 + rnd(i + 720) * 0.35), z = onWall ? -CW - 0.5 : h.z - h.d / 2 - 0.08, fl = 0.86 + 0.14 * Math.sin(f * 0.31 + i * 2.3);
      return <group key={'l' + i} position={[x, y, z]}><mesh scale={night ? 1.7 : 1}><planeGeometry args={[0.5, 0.62]} /><meshBasicMaterial color="#ffd27a" fog={false} toneMapped={false} side={THREE.DoubleSide} /></mesh>
        <sprite scale={night ? [4.6, 4.6, 1] : [2.6, 2.6, 1]}><spriteMaterial map={glowTex()} color="#ffb450" transparent opacity={(night ? 0.7 : 0.32) * fl} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite></group>; })}
  </group>; };

export const Ridge: React.FC<{f: number; lf: number; light: string; voice?: number; o?: RdgO}> = ({f, lf, light, voice = 0, o = {}}) => {
  const night = light === 'RCBLUE' || light === 'RCSTAR' || light === 'RCNIGHT', eve = light === 'RCEVE';
  const {camera} = useThree();
  const wind = o.wind ?? 1;
  const dry = ctex('rg_dry', 512, 512, dryDraw, [150, 50]), dry2 = ctex('rg_dry', 512, 512, dryDraw, [1, 1]), rock = ctex('rg_rock', 512, 256, rockDraw, [40, 1]), rock1 = ctex('rg_rock', 512, 256, rockDraw, [2, 1]), plain = ctex('rg_plain', 2048, 1408, plainDraw, null);
  const geo = useMemo(() => ({a: strip(-260, 0, R_LIP, 0, 400, 1, 1), c: strip(R_LIP, 0, 25, R_PLAIN, 400, 1, 1), ...spurGeo()}), []);
  const bare = (x: number, z: number) => ridgeY(z, x) == null || Math.abs(x - (z < 0 ? 0.5 + z * 0.09 : ridgePath(z * 1.02)[0])) < 0.75 || (Math.abs(x + 0.6) < 1.7 && z > -3.4 && z < -0.4);
  // grass that stands still (far) and grass that bends in the wind (near the action)
  const far = useMemo(() => { const N = 2200, im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.03, 0.36, 4), new THREE.MeshStandardMaterial({roughness: 1}), N), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
    for (let i = 0; i < N; i++) { const sp = i % 6 === 0, x = sp ? SPUR[0] + rnd(i + 2000) * (SPUR[1] - SPUR[0]) : (rnd(i + 2000) - 0.5) * 110, z = sp ? 3 + rnd(i + 2100) * 30 : -70 + rnd(i + 2100) * 70, k = 0.6 + rnd(i + 2200) * 1.1, hide = bare(x, z) || (Math.abs(x) < 9 && z > -16 && z < 3);
      e.set((rnd(i + 5) - 0.5) * 0.5, rnd(i) * 6, 0.25 + (rnd(i + 7) - 0.5) * 0.5); q.setFromEuler(e); m.compose(new THREE.Vector3(x, hide ? -90 : (ridgeY(z, x) ?? 0) + 0.15 * k, z), q, new THREE.Vector3(k, k, k)); im.setMatrixAt(i, m);
      im.setColorAt(i, c.set(['#b8a85a', '#d8c880', '#9a9250', '#c8b468', '#e0d08c'][i % 5])); }
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; return im; }, []);
  const NB = 760;
  const near = useMemo(() => { const gm = new THREE.ConeGeometry(0.026, 0.5, 4); gm.translate(0, 0.25, 0); const im = new THREE.InstancedMesh(gm, new THREE.MeshStandardMaterial({roughness: 1}), NB), c = new THREE.Color();
    const pts: [number, number, number, number][] = []; for (let i = 0; i < NB; i++) { const x = (rnd(i + 3000) - 0.5) * 18, z = -16 + rnd(i + 3100) * 19; pts.push([x, z, bare(x, z) ? 0 : 0.55 + rnd(i + 3200) * 0.9, rnd(i + 3300) * 6.28]); im.setColorAt(i, c.set(['#c2b060', '#dccb84', '#a89c54', '#cdb96c', '#e6d694'][i % 5])); }
    if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; return {im, pts}; }, []);
  { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
    near.pts.forEach(([x, z, k, a], i) => { const gust = Math.sin(f * 0.13 - x * 0.55 + z * 0.3) * 0.5 + Math.sin(f * 0.31 + a * 3) * 0.16; 
      // the lean is always toward +x (the wind blows across the ridge), whatever way the blade is turned
      const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a), qz = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -(0.3 + gust * 0.45) * wind); q.copy(qz).multiply(qy);
      m.compose(v.set(x, k ? (ridgeY(z, x) ?? 0) : -90, z), q, s.set(k, k, k)); near.im.setMatrixAt(i, m); }); near.im.instanceMatrix.needsUpdate = true; }
  const hills = useMemo(() => Array.from({length: 16}).map((_, i) => ({x: -230 + i * 31 + rnd(i) * 14, z: -150 - rnd(i + 30) * 90, w: 40 + rnd(i + 60) * 44, h: 9 + rnd(i + 90) * 15})), []);
  const vp = 1 + 0.05 * Math.sin(lf * 0.21) + 0.03 * Math.sin(lf * 0.47) + 0.22 * voice + 0.3 * (o.pulse ?? 0);
  const lift = cl(o.lift ?? 0), g = Math.max(0, o.glow ?? 0) * vp * (1 - lift), gp = o.glowP ?? [-2.1, -2.2], wide = o.wide ?? 1.3;
  const gc = night ? '#9aa0d8' : eve ? '#ffdcb0' : '#ffe6bc';
  // the chalk graphics hang over the city; CH is the foot of the column
  const CH: V3 = [R_CITY[0], R_CITY[1] + 13, R_CITY[2]], RH = 5.0, nums = o.nums ?? 0, ticks = o.ticks ?? 0, ca = o.chalkA ?? 1, solo = o.solo ?? 0;
  const bold = o.bold ?? 0, bs = bold || 1, RB = bold > 1 ? 6.2 : RH;
  const pop = (k: number) => { const a = cl(k / 0.7); return {a: cl(k / 0.25), s: 1 + 1.5 * Math.pow(1 - a, 2) - 0.12 * Math.sin(a * Math.PI) * (a < 1 ? 1 : 0)}; };
  const sk = cl(o.scrollK ?? 0), dim = cl(o.dim ?? 0);
  const cam = camera as THREE.PerspectiveCamera, fw = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), SD = 4, hh = SD * Math.tan((cam.fov ?? 40) * Math.PI / 360), hw = hh * 9 / 16;
  const at = (d: number, y: number): V3 => [cam.position.x + fw.x * d + up.x * y, cam.position.y + fw.y * d + up.y * y, cam.position.z + fw.z * d + up.z * y];
  const mp = o.menP ?? (o.men != null ? ridgePath(o.men) : null);
  return <>
    {night && <ambientLight intensity={1.15} color="#8f96ff" />}
    {night && Array.from({length: 30}).map((_, i) => { const D = 392, H2 = D * Math.tan((cam.fov ?? 40) * Math.PI / 360), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), sx = (rnd(i + 950) - 0.5) * 2 * H2 * 9 / 16, sy = H2 * (0.05 + rnd(i + 960) * 0.93), ss = 1.6 + rnd(i + 970) * 2.2;
      return <sprite key={'st' + i} position={[cam.position.x + fw.x * D + up.x * sy + rt.x * sx, cam.position.y + fw.y * D + up.y * sy + rt.y * sx, cam.position.z + fw.z * D + up.z * sy + rt.z * sx]} scale={[ss, ss, 1]}><spriteMaterial map={glowTex()} color="#fff6dc" transparent opacity={0.55 + 0.4 * Math.sin(f / 13 + i * 2.1)} depthWrite={false} fog={false} toneMapped={false} /></sprite>; })}
    {/* the ground: plateau, the grassy shoulder, the limestone escarpment, the plain */}
    <mesh geometry={geo.a} receiveShadow><meshStandardMaterial map={dry} roughness={1} color={night ? '#e6e0ff' : '#ffe6c0'} /></mesh>
    <mesh geometry={geo.top}><meshBasicMaterial map={dry2} toneMapped={false} color={night ? '#6a6690' : eve ? '#f0cc98' : '#fbe2ae'} /></mesh>
    <mesh geometry={geo.side}><meshStandardMaterial map={rock1} roughness={1} color={night ? '#a8a2c8' : '#f4e2c6'} side={THREE.DoubleSide} /></mesh>
    <mesh geometry={geo.c}><meshStandardMaterial map={rock} roughness={1} color={night ? '#a8a2c8' : '#f4e2c6'} /></mesh>
    <mesh position={[(PX0 + PX1) / 2, R_PLAIN, (PZ0 + PZ1) / 2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[PX1 - PX0, PZ1 - PZ0]} /><meshBasicMaterial map={plain} color={night ? '#6a6ea8' : eve ? '#e6c8b8' : '#dfe0cc'} /></mesh>
    <mesh position={[0, R_PLAIN - 0.3, 200]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1600, 800]} /><meshBasicMaterial color={night ? '#5e6298' : eve ? '#9c9478' : '#989e7a'} /></mesh>
    {/* the footpath: across the plateau from the west, over the crest, down the shoulder and the escarpment */}
    {Array.from({length: 26}).map((_, i) => { const z = -74 + i * 3; return <mesh key={'pp' + i} rotation={[-Math.PI / 2, 0, 0.09]} position={[0.5 + z * 0.09, 0.014 + (i % 3) * 0.001, z]} receiveShadow><planeGeometry args={[1.9 + rnd(i + 40) * 0.5, 4.4]} /><meshStandardMaterial map={ctex('rg_dust', 256, 256, dustDraw, null)} transparent opacity={0.92} roughness={1} depthWrite={false} /></mesh>; })}
    {Array.from({length: 12}).map((_, i) => { const t = 0.6 + i * 2.9, p = ridgePath(t), p2 = ridgePath(t + 0.5), yaw = Math.atan2(p2[0] - p[0], p2[2] - p[2]), pit = Math.atan2(p[1] - p2[1], Math.hypot(p2[0] - p[0], p2[2] - p[2]));
      return <group key={'pd' + i} position={[p[0], p[1] + 0.03 + (i % 3) * 0.002, p[2]]} rotation={[0, yaw, 0]}><mesh rotation={[-Math.PI / 2 + pit, 0, 0]}><planeGeometry args={[1.8, 3.4]} /><meshStandardMaterial map={ctex('rg_dust', 256, 256, dustDraw, null)} transparent opacity={0.92} roughness={1} depthWrite={false} /></mesh></group>; })}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.8, 0.013, -2.0]} receiveShadow><planeGeometry args={[5.6, 4.0]} /><meshStandardMaterial map={ctex('rg_dust', 256, 256, dustDraw, null)} transparent opacity={0.85} roughness={1} depthWrite={false} /></mesh>
    <primitive object={far} /><primitive object={near.im} />
    {/* limestone: outcrops on the plateau, a broken edge along the lip, spurs of the ridge to either side */}
    {[[-4.4, -1.0, 0.55], [4.6, -3.2, 0.4], [-3.2, -6.5, 0.3], [-6.5, -2.2, 0.8], [2.6, -9, 0.35], [-8, -7, 0.6], [8.5, -8, 0.5], [-3.6, 7, 0.4], [0.1, 14, 0.35], [-3.9, 22, 0.5], [0.3, 28, 0.45]].map(([x, z, k], i) => <Rock key={'rk' + i} p={[x, (ridgeY(z, x) ?? 0) + 0.2 * k, z]} s={[0.95 * k, 0.5 * k, 0.72 * k]} c={['#e0d3b2', '#d2c4a0', '#e9dcbe'][i % 3]} r={i * 1.3} />)}
    {Array.from({length: 60}).map((_, i) => { const x = -110 + i * 3.7 + rnd(i + 70) * 2, k = (x > 0.6 && x < 16 ? 0.28 : 0.5) + rnd(i + 80) * (x > 0.6 && x < 16 ? 0.22 : 0.9); if (x > SPUR[0] - 0.8 && x < SPUR[1] + 0.5) return null; return <Rock key={'lp' + i} p={[x, -0.32 * k, R_LIP + 0.1 + rnd(i + 90) * 0.5]} s={[1.3 * k, 0.75 * k, 0.9 * k]} c={['#d9caa6', '#cbbb96', '#e4d6b6'][i % 3]} r={i * 0.9} />; })}
    {[[-90, 14, 40, 30, 34], [95, 16, 44, 26, 30], [-190, 6, 60, 40, 50], [200, 10, 60, 36, 48]].map(([x, z, w, h, d], i) => <group key={'sp' + i} position={[x, -h * 0.72, z]} scale={[w, h, d]}><mesh><sphereGeometry args={[1, 18, 10]} /><meshStandardMaterial color={night ? '#9690b8' : i % 2 ? '#d8c48a' : '#cdb97e'} roughness={1} /></mesh></group>)}
    {/* behind: the plateau rolls away west under the low sun */}
    {hills.map((q, i) => <group key={'h' + i} position={[q.x, -q.h * 0.35, q.z]} scale={[q.w, q.h, q.w * 0.7]}><mesh><sphereGeometry args={[1, 16, 8]} /><meshStandardMaterial color={night ? '#8a86b0' : ['#d2bc7c', '#c4b06c', '#b8ae6e', '#dcc88a'][i % 4]} roughness={1} /></mesh></group>)}
    {!night && <sprite position={[-90, 10, -330]} scale={[320, 90, 1]}><spriteMaterial map={glowTex()} color="#ffd9a0" transparent opacity={0.5} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
    {o.trees && <group><group position={[-6, -7, -78]} scale={[34, 12, 18]}><mesh><sphereGeometry args={[1, 18, 10]} /><meshStandardMaterial color="#cdb97e" roughness={1} /></mesh></group>
      {[[-14, -74, 1.15], [-5, -70, 1.3], [3.5, -73, 1.1], [11, -77, 1.2], [-9.5, -82, 1.25], [0, -84, 1.3], [-20, -80, 1.0]].map(([x, z, s], i) => <FarTree key={'ft' + i} p={[x, 3.4 - Math.abs(x + 5) * 0.09, z]} s={s} i={i} night={night} />)}</group>}
    {/* far east: the mountains beyond the plain, a band of haze at their feet */}
    {[[-230, 352, 150, 84], [-80, 360, 170, 100], [70, 356, 160, 90], [210, 350, 170, 104], [340, 336, 140, 86], [-370, 330, 140, 88]].map(([x, z, w, h], i) => <mesh key={'fm' + i} position={[x, R_PLAIN - h * 0.25, z]} scale={[w, h, w * 0.3]}><sphereGeometry args={[1, 48, 24]} /><meshBasicMaterial color={night ? ['#2c3470', '#343c7c', '#283068'][i % 3] : eve ? ['#b894b4', '#c4a0b8', '#ac8cb0'][i % 3] : ['#b7a9c6', '#c2b4cc', '#ab9ec0'][i % 3]} fog={false} /></mesh>)}
    <sprite position={[0, R_PLAIN + 14, 318]} scale={[1100, 70, 1]}><spriteMaterial map={glowTex()} color={night ? '#5a5a9c' : eve ? '#ffc8a0' : '#ffe9c4'} transparent opacity={0.6} depthWrite={false} fog={false} /></sprite>
    <City f={f} lamps={o.lamps ?? 0} night={night} />
    {/* the waymarker at the crest (front toward -z) */}
    {o.marker && <group position={R_MARK} rotation={[0, Math.PI - 0.16, 0.03]}>
      <mesh castShadow position={[0, 0.72, 0]}><boxGeometry args={[0.98, 1.44, 0.26]} /><meshStandardMaterial color="#e4d8bc" roughness={1} /></mesh><mesh material={INK} position={[0, 0.72, 0]}><boxGeometry args={[1.03, 1.49, 0.31]} /></mesh>
      <mesh position={[0, 0.79, 0.134]}><planeGeometry args={[0.94, 1.18]} /><meshBasicMaterial map={markTex()} toneMapped={false} color={night ? '#a8a2c4' : eve ? '#ffeeda' : '#ffffff'} /></mesh>
      {[[-0.62, 0.2, 0.24], [0.66, -0.08, 0.2], [0.3, 0.3, 0.14]].map(([x, z, k], i) => <Rock key={i} p={[x, k * 0.5, z]} s={[k * 1.2, k * 0.8, k]} c={['#c8b894', '#b8a884', '#d4c4a0'][i % 3]} r={i * 1.7} />)}</group>}
    {/* Abraham's staff, planted in the dust */}
    {o.staff && <group position={[o.staff[0], o.staffY ?? 0, o.staff[1]]} rotation={[0.03, 0, o.staff[2] ?? 0.07]}><mesh castShadow position={[0, 0.76, 0]}><cylinderGeometry args={[0.013, 0.017, 1.6, 7]} /><meshStandardMaterial color="#8a5a34" roughness={1} /></mesh><mesh material={INK} position={[0, 0.76, 0]}><cylinderGeometry args={[0.021, 0.025, 1.62, 7]} /></mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.13, 12]} /><meshBasicMaterial color="#8a6a44" transparent opacity={0.55} depthWrite={false} /></mesh></group>}
    {o.puff && lf >= o.puff[2] && lf < o.puff[2] + 30 && Array.from({length: 9}).map((_, i) => { const a = lf - o.puff![2], k = a / 30, an = i / 9 * 6.283, pk = o.puffK ?? 1, rr = (0.1 + 0.75 * (1 - Math.exp(-a / 7))) * (pk > 1 ? 0.8 : 1), s = (0.22 + k * 0.5) * pk;
      return <sprite key={'pf' + i} position={[o.puff![0] + Math.cos(an) * rr, 0.1 + k * 0.34 + (i % 3) * 0.05, o.puff![1] + Math.sin(an) * rr * 0.8]} scale={[s * 1.25, s, 1]}><spriteMaterial map={puffTex()} color={night ? '#e2cfa4' : '#efdfb8'} transparent opacity={Math.max(0, 0.75 - k * 0.8)} depthWrite={false} /></sprite>; })}
    {/* the wind: chaff and dust streaming low across the ridge */}
    {wind > 0.01 && Array.from({length: 18}).map((_, i) => { const x = -9 + ((rnd(i + 400) * 18 + f * (0.05 + rnd(i + 410) * 0.06)) % 18), z = -9 + rnd(i + 420) * 12, y = 0.15 + rnd(i + 430) * 1.5 + Math.sin(f * 0.07 + i) * 0.08, s = 0.7 + rnd(i + 440) * 1.3, ed = Math.sin(((x + 9) / 18) * Math.PI);
      return <sprite key={'wd' + i} position={[x, y, z]} scale={[s * 1.6, s * 0.16, 1]}><spriteMaterial map={wispTex()} color={night ? '#b8b8e0' : '#fff0cc'} transparent opacity={wind * ed * (0.16 + 0.1 * Math.sin(f * 0.05 + i))} depthWrite={false} /></sprite>; })}
    {/* "the men" on the path down: one hazy cluster of cloaks from behind, dust at their heels; never a face, never lit */}
    {mp && (o.menA ?? 1) > 0.01 && <group position={[mp[0], mp[1], mp[2]]}>
      <sprite position={[0, 0.95, 0]} scale={[3.5, 2.62, 1]}><spriteMaterial map={menTex(Math.floor(f / 5) % 4)} transparent opacity={(o.menA ?? 1) * 0.88} depthWrite={false} color={night ? '#9a96b8' : '#ffffff'} /></sprite>
      {Array.from({length: 9}).map((_, i) => { const k = ((f * 0.03 + i / 9) % 1), s = 0.8 + k * 1.2; return <sprite key={i} position={[-1.1 + rnd(i + 600) * 2.2 + k * 0.5, 0.12 + k * 0.4, -0.25 - k * 0.5]} scale={[s * 1.3, s, 1]}><spriteMaterial map={puffTex()} color="#ead9b0" transparent opacity={(o.menA ?? 1) * 0.7 * (1 - k)} depthWrite={false} /></sprite>; })}</group>}
    {/* Genesis 18:20: the outcry drawn as abstract dark lines rising over the city (nothing inside the city is shown) */}
    {(o.outcry ?? 0) > 0.01 && [-9, 0, 9].map((dx, i) => <group key={'oc' + i}>{Array.from({length: 5}).map((__, j) => { const k = ((lf * 0.011 + j / 5 + i * 0.13) % 1), w = 9 + k * 30, y = R_CITY[1] + 9 + k * (30 + i * 5) * cl(o.outcry!);
      return <sprite key={j} position={[R_CITY[0] + dx * (1 + k * 0.5), y, R_CITY[2] - 4]} scale={[w, w * 0.5, 1]}><spriteMaterial map={arcTex()} color="#33244a" transparent opacity={cl(o.outcry!) * Math.min(1, k * 6) * (1 - k) * 0.95} depthWrite={false} fog={false} /></sprite>; })}</group>)}
    {/* the "what if" chalk: the ring round the city, the number column with its ticks, the figure-marks */}
    {(o.ring ?? 0) > 0.012 && (o.ringA ?? 1) > 0.01 && <sprite position={[R_CITY[0], R_CITY[1] + 3.4, R_CITY[2] - 14]} scale={[42, 14, 1]}><spriteMaterial map={ringTex(o.ring!)} transparent opacity={cl(o.ringA ?? 1) * (0.9 + 0.1 * Math.sin(lf * 0.2))} depthTest={false} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
    {ca > 0.01 && <group position={CH} scale={1.8}>
      {(o.head ?? 0) > 0.01 && <sprite position={[solo > 0.01 ? -1 : 0.5, (solo > 0.01 ? 14.6 : 5 * RB + (bold ? 8.6 : 5.6)), 0]} scale={[15.5 * (bold ? 1.25 : 1), 4.4 * (bold ? 1.25 : 1), 1]}><spriteMaterial map={bold ? chalkTexB('WHAT IF…?', '#ffcf4a', 120, 640, 180) : chalkTex('WHAT IF…?', '#ffd84a', 120, 640, 180)} transparent opacity={ca * cl(o.head!)} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
      {solo > 0.01 ? (() => { const q = pop(solo); return <sprite position={[-1, 7.6, 0]} scale={[15.5 * q.s, 9.7 * q.s, 1]}><spriteMaterial map={bold ? chalkTexB('50') : chalkTex('50')} transparent opacity={ca * q.a} depthWrite={false} fog={false} toneMapped={false} /></sprite>; })()
        : R_NUMS.map((n, i) => { if (nums <= i) return null; const q = pop(nums - i), y = (5 - i) * RB + 2.6, st = cl((nums - i - 1) / 0.5), tk = ticks - i, tq = tk > 0 ? pop(tk) : null, bm = 1 + 0.28 * (o.bump != null ? Math.max(0, 1 - Math.abs(o.bump - i - 0.5) * 2) : 0), fl = o.flash != null ? Math.max(0, 1 - Math.abs(o.flash - i - 0.5) * 2) : 0;
          return <group key={n} position={[0, y, 0]}>
            <sprite position={[1.6 + (bold ? 0.6 : 0), 0, 0]} scale={[8.4 * q.s * bm * bs, 5.25 * q.s * bm * bs, 1]}><spriteMaterial map={bold ? chalkTexB(n) : chalkTex(n)} transparent opacity={ca * q.a * (st > 0.5 && i < 5 ? 0.72 : 1)} depthWrite={false} fog={false} toneMapped={false} /></sprite>
            {st > 0.01 && i < 5 && <sprite position={[1.6 + (bold ? 0.6 : 0) + 3.6 * bs * (1 - st), -0.1, -0.1]} scale={[7.6 * st * bs, 0.95 * (bold ? 1.3 : 1), 1]}><spriteMaterial map={strikeTex()} transparent opacity={ca * 0.95} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
            {tq && <sprite position={[bold ? -6.6 : -4.7, 0.2, 0]} scale={[4.2 * bs * tq.s * (1 + 0.55 * fl), 4.2 * bs * tq.s * (1 + 0.55 * fl), 1]}><spriteMaterial map={bold ? tickTexB() : tickTex()} transparent opacity={ca * tq.a} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
          </group>; })}
      {(o.marks ?? 0) >= 1 && (o.marksA ?? 1) > 0.01 && <sprite position={[-13, solo > 0.01 ? 2 : 19, 0]} scale={[11, 8.8, 1]}><spriteMaterial map={marksTex(Math.round(o.marks!))} transparent opacity={ca * cl(o.marksA ?? 1)} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
    </group>}
    {/* "a great nation": the fan of tents */}
    {(o.nationA ?? 0) > 0.01 && o.nationP && <sprite position={o.nationP} scale={[2.0, 2.0, 1]}><spriteMaterial map={nationTex(o.nation ?? 0)} transparent opacity={cl(o.nationA!)} depthWrite={false} fog={false} toneMapped={false} /></sprite>}
    {/* the LORD's presence: light only. A soft gold shaft from the sky, a pool on the ground, dust hanging gold in it. No figure. */}
    {g > 0.01 && <group position={[gp[0], lift * 7, gp[1]]}>
      {[[1.5, 0.95, 0.05, '#ffae30'], [0.95, 0.6, 0.075, '#ffba44'], [0.5, 0.3, 0.1, '#ffcc6a']].map(([rt, rb, op, c], i) => <mesh key={'sh' + i} position={[0, 20.4, 0]}><cylinderGeometry args={[(rt as number) * 2 * wide, (rb as number) * wide, 42, 28, 1, true]} /><meshBasicMaterial map={shaftTex()} color={c as string} transparent opacity={Math.min(0.42 * Math.max(1, o.shaftK ?? 1), (op as number) * g * (o.shaftK ?? 1))} depthWrite={false} fog={false} toneMapped={false} blending={o.shaftK != null ? THREE.NormalBlending : THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>)}
      <sprite position={[0, 1.5, 0]} scale={[wide * 3.0, wide * 4.6, 1]}><spriteMaterial map={glowTex()} color="#ffb650" transparent opacity={Math.min(0.3, 0.16 * g)} depthWrite={false} fog={false} toneMapped={false} /></sprite>
      <sprite position={[0, 0.9, 0]} scale={[wide * 1.4, wide * 2.4, 1]}><spriteMaterial map={glowTex()} color="#ffd07a" transparent opacity={Math.min(0.42, 0.26 * g)} depthWrite={false} fog={false} toneMapped={false} /></sprite>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}><circleGeometry args={[wide * 1.9, 36]} /><meshBasicMaterial map={glowTex()} color="#ffc45a" transparent opacity={Math.min(0.5, 0.32 * g) * (1 - lift)} depthWrite={false} toneMapped={false} /></mesh>
      {Array.from({length: 44}).map((_, i) => { const a = rnd(i + 500) * 6.28 + lf * 0.006 * (i % 2 ? 1 : -1), r = 0.1 + rnd(i + 510) * wide * 0.95, y = 0.15 + ((rnd(i + 520) * 5 + lf * (0.006 + rnd(i + 530) * 0.012) * (i % 3 ? 1 : -1) + 50) % 5), s = 0.05 + rnd(i + 540) * 0.08;
        return <sprite key={'m' + i} position={[Math.cos(a) * r, y, Math.sin(a) * r]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color="#fff0c0" transparent opacity={Math.min(1, g * (0.45 + 0.45 * Math.sin(lf * 0.17 + i * 1.7)))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}
      <pointLight position={[0, 1.2, 0]} color="#ffe2a0" intensity={6 * Math.min(1.4, g)} distance={9} decay={1.6} /></group>}
    {/* the later echo: the scene dims and a scroll hangs across the top of the frame (fixed to the camera, so it is always whole and readable) */}
    {dim > 0.01 && <mesh position={at(SD + 0.4, 0)} quaternion={cam.quaternion} renderOrder={996}><planeGeometry args={[hw * 3.2, hh * 3.2]} /><meshBasicMaterial color="#1c1230" transparent opacity={dim * 0.6} depthTest={false} depthWrite={false} fog={false} toneMapped={false} /></mesh>}
    {sk > 0.01 && <mesh position={at(SD, hh * (o.scrollY ?? 0.42) + Math.sin(lf * 0.05) * 0.006)} quaternion={cam.quaternion} renderOrder={998}><planeGeometry args={[hw * 1.7 * (o.scrollS ?? 1), hw * 1.7 * (o.scrollS ?? 1) * 800 / 1200]} /><meshBasicMaterial map={scrollTex(sk, o.verse ?? 0, o.note ?? 0)} transparent depthTest={false} depthWrite={false} fog={false} toneMapped={false} color={gc === '#9aa0d8' ? '#f2e8e0' : '#ffffff'} /></mesh>}
    {/* life in the air: two birds riding the wind off the ridge */}
    {[0, 1].map((i) => { const a = f * 0.007 + i * 2.6, R = 18 + i * 8; return <group key={'bd' + i} position={[6 + Math.cos(a) * R, 9 + i * 4, 26 + Math.sin(a) * R]} rotation={[0, -a, 0]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.36]} rotation={[sd * (Math.PI / 2 + Math.sin(f * 0.12 + i) * 0.2), 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.15, 0.85, 3]} /><meshBasicMaterial color="#3a2a34" /></mesh>)}</group>; })}
  </>;
};
