// RC sets for q104 "Not One Pen-Stroke" (Matthew 5:17-20, 30 Dec 2026). Three new places and a foreground layer:
//   desk      : a scribe's desk seen as a MACRO. Everything is built in "macro units" (MU): 1 MU = 1.67 cm, so a letter body is
//               0.42 MU and the camera can sit a hand's width from the ink (the engine's near plane is 0.1). The hero stroke (a yod, the
//               first letter of "let there be light", Genesis 1:3) lies at the origin; the page is the opening of Genesis in square
//               script (Genesis 1:1-5; the divine Name of four letters does not occur in these verses). Options on `shot.scr`:
//               `pen` nib position, `ink` how much of the stroke is written, `wet` its shine, `blow: [at, frames]` = the desk, the
//               ink pot, the lamp and the wall crumble to dust (noise erosion + dust) while the stroke rises, lit, and the hills,
//               lake and sky stay standing behind it (the "vista"), `full` the finished page, `rest` the pen lying by the stroke,
//               `rings` gold rings that mark a letter, `real` the same desk at real size (1/60) in a small room, for a card scribe.
//   synagogue : a first-century Galilean synagogue hall by lamp light: stone benches along the walls, two rows of columns, hanging
//               lamps, light shafts with dust, the wooden scroll cabinet on its platform (`doors` 0..1 swings it open on rows of
//               scrolls, `tags` 0..2 shows the clay tags THE LAW / THE PROPHETS), the reading table with a scroll (`unroll` 0..1).
//   gate      : an ancient stone gateway filled with plain light (light only: no figure, no throne) at the top of a path before dawn.
// ScrProps (any set): `fg` = soft out-of-focus foreground shapes fixed to the camera (olive leaves, grass, a hanging lamp, a column).
// God the Father is never shown. Nothing modern.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {IB, ICyl, Sign, T} from './World';
import {OilLamp, gk} from './Galilee';

type V3 = [number, number, number];
type K<X> = X | [number, X][];
export type ScrO = {
  pen?: K<V3>; ink?: K<number>; wet?: K<number>; blow?: [number, number]; full?: boolean; rest?: boolean; real?: boolean; lit?: K<number>;
  rings?: {p: V3; r?: number; k?: K<number>}[]; lampK?: K<number>;
  doors?: K<number>; tags?: K<number>; unroll?: K<number>; scroll?: K<V3> | false; rolled?: boolean; shafts?: number;
  gl?: K<number>; out?: boolean; /** exec r1: glint 0..1 = a highlight sweeping the wet stroke; cap = lower parchment / lamp gain (no white clip); */ glint?: K<number>; cap?: boolean;
  fg?: ('olive' | 'grass' | 'lamp' | 'col' | 'arch')[];
};

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lin = (v: number, a: number, b: number) => Math.max(0, Math.min(1, (v - a) / (b - a)));
const shade = (hex: string, k: number) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
const INK = new THREE.MeshBasicMaterial({color: '#160e08', side: THREE.BackSide});
const TC: Record<string, THREE.Texture> = {};
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  const k = key + rep.join('x'); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const glow = () => ctex('sglow', 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,0.55)'); q.addColorStop(0.6, 'rgba(255,255,255,0.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); });
const dot = () => ctex('sdot', 64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.55, 'rgba(255,255,255,0.8)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
// value noise 0..1 (three octaves + grain): the erosion mask of everything that blows away
const noiseT = (rep: [number, number]) => ctex('snoise', 256, 256, (g, w, h) => { const im = g.createImageData(w, h);
  const vn = (x: number, y: number, n: number, s: number) => { const gx = x / w * n, gy = y / h * n, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const r = (a: number, b: number) => rnd(((a % n) + n) % n * 17.3 + ((b % n) + n) % n * 71.9 + s); return (r(x0, y0) * (1 - sx) + r(x0 + 1, y0) * sx) * (1 - sy) + (r(x0, y0 + 1) * (1 - sx) + r(x0 + 1, y0 + 1) * sx) * sy; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0.34 * vn(x, y, 5, 1) + 0.3 * vn(x, y, 16, 2) + 0.36 * vn(x, y, 64, 3) + (rnd(x * 3.1 + y * 7.7) - 0.5) * 0.3;
    v = Math.max(0, Math.min(1, (v - 0.22) / 0.56)); const i = (y * w + x) * 4, c = Math.round(v * 255); im.data[i] = im.data[i + 1] = im.data[i + 2] = c; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); }, rep);
// erosion props for a material: b 0 = whole, 1 = gone (pixels whose noise is under b are thrown away)
const em = (b: number, rep: [number, number] = [2, 2]) => (b > 0.001 ? {alphaMap: noiseT(rep), alphaTest: Math.min(0.999, 0.02 + b * 0.98)} : {});

// ---------- eroding, unlit ("painted") solids: the desk keeps its lamp-lit look under any light preset ----------
// exec r1: in a `blow` shot the solids use a small shader instead: fine isotropic world-space noise, an erosion front that runs one
// way (from +x to -x, with the wind), and a thin sand-coloured rim on the front. Other shots keep the plain material (identical frames).
const E_VS = `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const E_FS = `uniform sampler2D map; uniform float useMap; uniform vec3 color; uniform float b; uniform vec3 fr; uniform vec2 rep; uniform float ink; varying vec2 vUv; varying vec3 vW;
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
void main(){ vec4 c = vec4(color, 1.0); if (useMap > 0.5) c *= texture2D(map, vUv * rep);
  float n = 0.55 * vn(vW * fr.z) + 0.45 * vn(vW * fr.z * 2.7 + 7.0);
  float u = clamp((vW.x - fr.x) / (fr.y - fr.x), 0.0, 1.0);
  float thr = b * 1.9 - 0.9 * (1.0 - u);
  if (b > 0.0 && n < thr) discard;
  if (b > 0.0) { float rim = 1.0 - smoothstep(thr, thr + 0.05, n); c.rgb = mix(c.rgb, vec3(0.62, 0.47, 0.27), rim * 0.8 * (1.0 - ink)); }
  gl_FragColor = c;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
type FR = [number, number, number]; // erosion front: x where it ends, x where it starts, noise cells per unit
const Mat: React.FC<{c?: string; map?: THREE.Texture; b?: number; rep?: [number, number]; fr?: FR; back?: boolean}> = ({c = '#ffffff', map, b = 0, rep, fr, back}) => {
  const m = useMemo(() => new THREE.ShaderMaterial({vertexShader: E_VS, fragmentShader: E_FS, uniforms: {map: {value: null}, useMap: {value: 0}, color: {value: new THREE.Color()}, b: {value: 0}, fr: {value: new THREE.Vector3()}, rep: {value: new THREE.Vector2(1, 1)}, ink: {value: 0}}}), []);
  if (!fr) return <meshBasicMaterial color={c} map={map} fog={false} side={back ? THREE.BackSide : THREE.FrontSide} {...em(b, rep)} />;
  const u = m.uniforms; u.map.value = map ?? null; u.useMap.value = map ? 1 : 0; u.color.value.set(c); u.b.value = b; u.fr.value.set(fr[0], fr[1], fr[2]); u.ink.value = back ? 1 : 0;
  if (map) u.rep.value.set(map.repeat.x, map.repeat.y); m.side = back ? THREE.BackSide : THREE.FrontSide;
  return <primitive object={m} attach="material" />; };
const EB: React.FC<{p: V3; s: V3; c?: string; map?: THREE.Texture; r?: V3; ink?: number; b?: number; rep?: [number, number]; fr?: FR}> = ({p, s, c = '#ffffff', map, r = [0, 0, 0], ink = 0.08, b = 0, rep, fr}) => b >= 1 ? null : <group position={p} rotation={r}>
  <mesh><boxGeometry args={s} /><Mat c={c} map={map} b={b} rep={rep} fr={fr} /></mesh>
  {ink > 0 && <mesh><boxGeometry args={[s[0] + ink, s[1] + ink, s[2] + ink]} /><Mat c="#160e08" b={b} rep={rep} fr={fr} back /></mesh>}</group>;
const EC: React.FC<{p: V3; r0: number; r1?: number; h: number; c?: string; map?: THREE.Texture; rot?: V3; ink?: number; b?: number; seg?: number; rep?: [number, number]; fr?: FR}> = ({p, r0, r1, h, c = '#ffffff', map, rot = [0, 0, 0], ink = 0.08, b = 0, seg = 20, rep, fr}) => b >= 1 ? null : <group position={p} rotation={rot}>
  <mesh><cylinderGeometry args={[r1 ?? r0, r0, h, seg]} /><Mat c={c} map={map} b={b} rep={rep} fr={fr} /></mesh>
  {ink > 0 && <mesh><cylinderGeometry args={[(r1 ?? r0) + ink / 2, r0 + ink / 2, h + ink, seg]} /><Mat c="#160e08" b={b} rep={rep} fr={fr} back /></mesh>}</group>;
const ES: React.FC<{p: V3; s: V3; c?: string; map?: THREE.Texture; ink?: number; b?: number; rep?: [number, number]; fr?: FR}> = ({p, s, c = '#ffffff', map, ink = 0.08, b = 0, rep, fr}) => b >= 1 ? null : <group position={p}>
  <mesh scale={s}><sphereGeometry args={[1, 20, 14]} /><Mat c={c} map={map} b={b} rep={rep} fr={fr} /></mesh>
  {ink > 0 && <mesh scale={[s[0] + ink, s[1] + ink, s[2] + ink]}><sphereGeometry args={[1, 20, 14]} /><Mat c="#160e08" b={b} rep={rep} fr={fr} back /></mesh>}</group>;

// ---------- the page: Genesis 1:1-5 in square script, laid out letter by letter so the episode can aim at any letter ----------
const HEB: Record<string, number> = {'>': 0x5d0, b: 0x5d1, g: 0x5d2, d: 0x5d3, h: 0x5d4, w: 0x5d5, z: 0x5d6, H: 0x5d7, T: 0x5d8, y: 0x5d9, K: 0x5da, k: 0x5db, l: 0x5dc, M: 0x5dd, m: 0x5de, N: 0x5df, n: 0x5e0, s: 0x5e1,
  '`': 0x5e2, P: 0x5e3, p: 0x5e4, C: 0x5e5, c: 0x5e6, q: 0x5e7, r: 0x5e8, S: 0x5e9, t: 0x5ea};
const heb = (s: string) => s.split('').map((c) => (c === ' ' ? ' ' : String.fromCharCode(HEB[c]))).join('');
// transliterated (> alef, ` ayin, H chet, S shin, T tet, capitals M N K C = final forms). Line 3 word 2 letter 0 is the hero yod.
const PAGE = ['br>Syt br> >lhyM >t hSmyM w>t h>rC', 'wh>rC hyth thw wbhw wHSK `l pny thwM', 'wrwH >lhyM mrHpt `l pny hmyM', 'wy>mr >lhyM yhy >wr wyhy >wr wyr> >lhyM',
  '>t h>wr ky Twb wybdl >lhyM byN h>wr', 'wbyN hHSK wyqr> >lhyM l>wr ywM wlHSK', 'qr> lylh wyhy `rb wyhy bqr ywM >Hd'];
const CW = (c: string) => ('wyNz'.includes(c) ? 0.24 : 0.44), SP = 0.2, XR = 3.8 + 2 * 0.2 + 0.12, PITCH = 0.95, LZ0 = 0.1 - 3 * PITCH, PW = 13.0;
type Gl = {c: string; x: number; z: number; line: number; word: number; i: number};
const GLYPHS: Gl[] = (() => { const out: Gl[] = [];
  PAGE.forEach((ln, li) => { const ws = ln.split(' '), wid = ws.reduce((a, w) => a + w.split('').reduce((b, c) => b + CW(c), 0), 0), just = li !== 3 && li !== PAGE.length - 1 && li !== 2;
    const sp = just ? (PW - wid) / (ws.length - 1) : SP; let x = XR;
    ws.forEach((w, wi) => { w.split('').forEach((c, i) => { const cw = CW(c) + (li === PAGE.length - 1 && wi === ws.length - 1 && i === 2 ? 0.07 : 0); if (cw > 0.5) x -= 0.035; out.push({c, x: x - cw / 2, z: LZ0 + li * PITCH, line: li, word: wi, i}); x -= cw; }); x -= sp; }); });
  return out; })();
/** centre of a letter cell on the page, in macro units (y = 0 is the page) */
export const pagePos = (line: number, word: number, i: number): V3 => { const g = GLYPHS.find((q) => q.line === line && q.word === word && q.i === i)!; return [g.x, 0, g.z]; };
const FONT = (px: number) => `700 ${px}px Cardo, FreeSerif, "DejaVu Sans", serif`;
const glyphT = (c: string) => ctex('gly' + c, 512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.font = FONT(380); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#17101a'; g.fillText(String.fromCharCode(HEB[c]), 256, 352); });
const GS = 0.42 * 256 / 104; // plane size so that a letter body is about 0.42 MU tall
const parchT = () => ctex('parch', 1024, 544, (g, w, h) => { const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#f1e2bc'); q.addColorStop(0.5, '#ecd9ae'); q.addColorStop(1, '#e2cc9c'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${rnd(i) > 0.5 ? '120,90,50' : '255,246,220'},${0.04 + rnd(i + 3) * 0.08})`; g.lineWidth = 1 + rnd(i + 5) * 2; const x = rnd(i + 1) * w, y = rnd(i + 2) * h, l = 8 + rnd(i + 4) * 46; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (rnd(i + 6) - 0.5) * 8); g.stroke(); }
  for (let i = 0; i < 26; i++) { const x = rnd(i + 40) * w, y = rnd(i + 41) * h, r = 30 + rnd(i + 42) * 90, q2 = g.createRadialGradient(x, y, 0, x, y, r); q2.addColorStop(0, 'rgba(150,110,60,0.10)'); q2.addColorStop(1, 'rgba(150,110,60,0)'); g.fillStyle = q2; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  // ruled lines scored by the scribe: the letters hang from them. Sheet: x -10.4..5.8, z -4.2..4.4
  g.strokeStyle = 'rgba(110,80,44,0.34)'; g.lineWidth = 1.6; for (let li = 0; li < 9; li++) { const y = (LZ0 + li * PITCH - 0.215 + 4.2) / 8.6 * h; g.beginPath(); g.moveTo((-9.5 + 10.4) / 16.2 * w, y); g.lineTo((4.9 + 10.4) / 16.2 * w, y); g.stroke(); }
  for (const x of [-9.5, 4.9]) { g.beginPath(); g.moveTo((x + 10.4) / 16.2 * w, 20); g.lineTo((x + 10.4) / 16.2 * w, h - 20); g.stroke(); }
  const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, 'rgba(120,80,40,0.22)'); e.addColorStop(0.06, 'rgba(120,80,40,0)'); e.addColorStop(0.94, 'rgba(120,80,40,0)'); e.addColorStop(1, 'rgba(120,80,40,0.25)'); g.fillStyle = e; g.fillRect(0, 0, w, h); });
const woodT = (rep: [number, number]) => ctex('deskwood', 512, 512, (g, w, h) => { g.fillStyle = '#a98454'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5; i++) { g.fillStyle = shade('#a98454', 0.86 + rnd(i) * 0.26); g.fillRect(0, i * h / 5 + 2, w, h / 5 - 4); g.fillStyle = 'rgba(30,16,6,0.6)'; g.fillRect(0, i * h / 5, w, 3); }
  for (let k = 0; k < 150; k++) { g.strokeStyle = `rgba(40,20,8,${0.1 + rnd(k) * 0.22})`; g.lineWidth = 1 + rnd(k + 1) * 2; const y = rnd(k + 2) * h, x = rnd(k + 3) * w, l = 60 + rnd(k + 4) * 240; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y + 5, x + l * 0.6, y - 5, x + l, y + 2); g.stroke(); } }, rep);
const wallT = () => ctex('deskwall', 512, 512, (g, w, h) => { g.fillStyle = '#b89a6c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) { const x = rnd(i) * w, y = rnd(i * 3) * h, r = 20 + rnd(i * 5) * 80, q = g.createRadialGradient(x, y, 0, x, y, r), k = rnd(i * 7) > 0.5; q.addColorStop(0, k ? 'rgba(232,206,160,0.3)' : 'rgba(110,80,50,0.24)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 50; i++) { g.strokeStyle = 'rgba(40,24,12,0.2)'; g.lineWidth = 1.5; g.beginPath(); const x = rnd(i * 11) * w, y = rnd(i * 13) * h; g.moveTo(x, y); g.lineTo(x + (rnd(i) - 0.5) * 50, y + rnd(i * 2) * 60); g.stroke(); }
  const q = g.createRadialGradient(w * 0.3, h * 0.62, 20, w * 0.3, h * 0.62, w * 0.75); q.addColorStop(0, 'rgba(255,190,110,0.5)'); q.addColorStop(0.4, 'rgba(120,70,40,0.0)'); q.addColorStop(1, 'rgba(26,12,30,0.72)'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
const reedT = () => ctex('reed', 64, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, '#8a6a34'); q.addColorStop(0.35, '#e2c078'); q.addColorStop(0.6, '#cfa95e'); q.addColorStop(1, '#7a5a2a'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (const y of [120, 300, 450]) { g.fillStyle = 'rgba(70,44,16,0.7)'; g.fillRect(0, y, w, 7); g.fillStyle = 'rgba(255,236,180,0.4)'; g.fillRect(0, y + 7, w, 3); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(80,54,20,0.25)'; g.lineWidth = 1; const x = rnd(i) * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } });
const cloudT = () => ctex('scloud', 256, 128, (g) => { g.clearRect(0, 0, 256, 128); g.filter = 'blur(5px)'; for (const [x, y, r] of [[60, 78, 34], [104, 60, 44], [150, 66, 40], [194, 80, 30], [126, 86, 46]]) { const q = g.createRadialGradient(x, y - r * 0.3, 0, x, y, r); q.addColorStop(0, 'rgba(255,252,244,0.98)'); q.addColorStop(1, 'rgba(232,226,240,0.9)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.filter = 'none'; });
const skyT = (key: string, stops: [number, string][]) => ctex('ssky' + key, 8, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); stops.forEach(([t, c]) => q.addColorStop(t, c)); g.fillStyle = q; g.fillRect(0, 0, w, h); });

// the hero stroke: redrawn every frame (how much is written, how wet it is, the lamp glinting on the wet ink, the gold edge when it is lit)
const HeroStroke: React.FC<{f: number; ink: number; wet: number; lit: number; p: V3; rx: number; s: number; glint?: number}> = ({f, ink, wet, lit, p, rx, s, glint = -1}) => {
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = c.height = 256; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, [cv]);
  const g = cv.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 256, 256); const ch = String.fromCharCode(HEB.y);
  g.font = FONT(300); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const m = g.measureText(ch), bl = m.actualBoundingBoxLeft, br = m.actualBoundingBoxRight, ba = m.actualBoundingBoxAscent, bd = m.actualBoundingBoxDescent;
  const w = Math.max(1, bl + br), h = Math.max(1, ba + bd), k = 150 / Math.max(w, h), x0 = (bl - br) / 2, y0 = (ba - bd) / 2;
  g.translate(128, 128); g.scale(k, k);
  if (lit > 0.02) { g.save(); g.shadowColor = `rgba(255,206,110,${Math.min(1, lit)})`; g.shadowBlur = 26; g.fillStyle = `rgba(255,214,130,${Math.min(1, lit) * 0.9})`; for (let i = 0; i < 2; i++) g.fillText(ch, x0, y0); g.restore(); }
  g.save(); g.beginPath(); g.rect(-w, -h / 2 - 8, 2 * w, (h + 16) * Math.max(0.04, Math.min(1, ink))); g.clip();
  if (wet > 0.05) { g.shadowColor = 'rgba(30,14,10,0.55)'; g.shadowBlur = 10 * wet; g.shadowOffsetX = 5 * wet; g.shadowOffsetY = 6 * wet; }
  g.fillStyle = '#0e0912'; g.fillText(ch, x0, y0); g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetX = g.shadowOffsetY = 0;
  if (wet > 0.02) { g.globalCompositeOperation = 'source-atop';
    const q = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); q.addColorStop(0, `rgba(120,150,255,${0.42 * wet})`); q.addColorStop(0.5, 'rgba(40,40,90,0)'); q.addColorStop(1, `rgba(255,170,90,${0.5 * wet})`); g.fillStyle = q; g.fillRect(-w, -h, 2 * w, 2 * h);
    g.filter = 'blur(4px)'; const sx = Math.sin(f * 0.16) * w * 0.07, sy = Math.cos(f * 0.11) * h * 0.04;
    for (const [gx, gy, rx2, ry2, a] of [[-0.12, -0.3, 0.2, 0.055, 0.95], [0.1, -0.16, 0.09, 0.04, 0.8], [-0.02, 0.12, 0.05, 0.12, 0.7]]) { g.fillStyle = `rgba(255,250,236,${a * wet})`; g.beginPath(); g.ellipse(gx * w + sx, gy * h + sy, rx2 * w, ry2 * h, -0.5, 0, 7); g.fill(); }
    g.filter = 'none'; g.globalCompositeOperation = 'source-over'; }
  if (glint >= 0 && glint <= 1) { g.globalCompositeOperation = 'source-atop'; g.filter = 'blur(3px)'; const gx = (glint * 2.4 - 1.2) * w; g.save(); g.transform(1, 0, -0.5, 1, 0, 0); g.fillStyle = 'rgba(255,246,222,0.95)'; g.fillRect(gx - w * 0.09, -h, w * 0.18, 2 * h); g.fillStyle = 'rgba(255,214,150,0.6)'; g.fillRect(gx + w * 0.14, -h, w * 0.05, 2 * h); g.restore(); g.filter = 'none'; g.globalCompositeOperation = 'source-over'; }
  g.restore();
  if (lit > 0.02) { g.globalCompositeOperation = 'source-atop'; g.strokeStyle = `rgba(255,220,150,${0.75 * Math.min(1, lit)})`; g.lineWidth = 5 / k; g.strokeText(ch, x0 - 2 / k, y0 - 2 / k); g.globalCompositeOperation = 'source-over'; }
  tex.needsUpdate = true;
  return <mesh position={p} rotation={[rx, 0, 0]} scale={s} renderOrder={6}><planeGeometry args={[0.36, 0.36]} /><meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} fog={false} side={THREE.DoubleSide} /></mesh>;
};

// the reed pen: `nib` is the point of the nib, `dir` the way the reed leans away from it
const Reed: React.FC<{nib: V3; dir: V3; b?: number; fr?: FR; lie?: boolean}> = ({nib, dir, b = 0, fr, lie}) => { const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...dir).normalize()), [dir[0], dir[1], dir[2]]);
  return <group position={nib} quaternion={q}>
    <EC p={[0, 6.7, 0]} r0={0.125} r1={0.115} h={12} c="#ffffff" map={reedT()} ink={0.03} b={b} fr={fr} />
    {lie ? <><EC p={[0, 0.4, 0]} r0={0.03} r1={0.125} h={0.62} c="#d9b56c" ink={0} b={b} seg={12} /><EC p={[0, 0.05, 0]} r0={0.012} r1={0.03} h={0.09} c="#2a1a16" ink={0} b={b} seg={10} /></>
      : <group scale={[1, 1, 0.55]}><EC p={[0, 0.36, 0]} r0={0.028} r1={0.125} h={0.7} c="#d9b56c" ink={0.012} b={b} seg={12} fr={fr} />
      <EC p={[0, 0.1, 0]} r0={0.03} r1={0.058} h={0.2} c="#1a1016" ink={0} b={b} seg={12} fr={fr} /></group>}
    {b < 1 && !lie && <mesh position={[0, 0.3, 0.072]}><boxGeometry args={[0.012, 0.5, 0.01]} /><meshBasicMaterial color="#3a2410" fog={false} /></mesh>}
  </group>; };

// macro clay ink pot and a small clay oil lamp (macro units), both able to erode
const Pot: React.FC<{p: V3; b: number; f: number; fr?: FR}> = ({p, b, f, fr}) => <group position={p}>
  <ES p={[0, 1.25, 0]} s={[2.0, 1.4, 2.0]} c="#a4623a" b={b} rep={[3, 2]} fr={fr} /><EC p={[0, 2.6, 0]} r0={1.25} r1={1.45} h={0.6} c="#8f5330" b={b} fr={fr} />
  {b < 0.6 && <><mesh position={[0, 2.86, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.3, 24]} /><meshBasicMaterial color="#0c0810" fog={false} /></mesh>
    <mesh position={[-0.4 + Math.sin(f * 0.05) * 0.05, 2.87, -0.3]} rotation={[-Math.PI / 2, 0, 0.5]} scale={[1, 0.4, 1]}><circleGeometry args={[0.5, 16]} /><meshBasicMaterial color="#ffd9a0" transparent opacity={0.55} fog={false} toneMapped={false} /></mesh></>}
</group>;
const MLamp: React.FC<{p: V3; b: number; f: number; k?: number; fr?: FR}> = ({p, b, f, k = 1, fr}) => { const fl = 1 + 0.12 * Math.sin(f * 0.9) + 0.08 * Math.sin(f * 2.1) + 0.05 * Math.sin(f * 3.7), on = k * (1 - lin(b, 0.02, 0.3));
  return <group position={p} rotation={[0, -0.5, 0]}>
    <EC p={[0, 0.55, 0]} r0={1.5} r1={1.85} h={0.8} c="#8a4c2a" b={b} fr={fr} /><EC p={[0, 1.12, 0]} r0={1.85} r1={1.2} h={0.36} c="#96552f" b={b} fr={fr} />
    <EB p={[2.3, 0.75, 0]} s={[2.4, 0.56, 1.0]} c="#8a4c2a" b={b} fr={fr} /><EB p={[3.5, 0.85, 0]} s={[0.6, 0.7, 1.16]} c="#7a4024" b={b} fr={fr} />
    {b < 0.5 && <mesh position={[0, 1.31, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.55, 16]} /><meshBasicMaterial color="#2a140c" fog={false} /></mesh>}
    {b < 0.9 && !fr && <mesh position={[-2.2, 0.8, 0]}><torusGeometry args={[0.6, 0.18, 8, 18]} /><meshBasicMaterial color="#6e3a20" fog={false} {...em(b)} /></mesh>}
    {on > 0.02 && <group position={[3.5, 1.25, 0]} scale={on}>
      <mesh position={[0, 1.0 * fl, 0]} scale={[1, fl, 1]}><coneGeometry args={[0.42, 2.2, 9]} /><meshBasicMaterial color="#ff9a28" toneMapped={false} fog={false} /></mesh>
      <mesh position={[0, 0.72 * fl, 0]} scale={[0.55, fl * 0.7, 0.55]}><coneGeometry args={[0.42, 2.2, 9]} /><meshBasicMaterial color="#fff2c0" toneMapped={false} fog={false} /></mesh>
      <sprite position={[0, 1.0, 0]} scale={[8 * fl, 8 * fl, 1]}><spriteMaterial map={glow()} color="#ffc060" transparent opacity={0.7} depthWrite={false} toneMapped={false} fog={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[0, 1.0, 0]} scale={[30 * fl, 30 * fl, 1]}><spriteMaterial map={glow()} color="#ff9a40" transparent opacity={0.2} depthWrite={false} toneMapped={false} fog={false} blending={THREE.AdditiveBlending} /></sprite></group>}
  </group>; };

// heaven and earth: the hills, the lake and the sky that are still standing when the desk is gone (unlit, so any preset shows them the same)
const hillT = (c: string) => ctex('vhill' + c, 64, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, shade(c, 1.16)); q.addColorStop(0.3, c); q.addColorStop(0.5, shade(c, 0.86)); q.addColorStop(1, shade(c, 0.7)); g.fillStyle = q; g.fillRect(0, 0, w, h);
 });
const VHill: React.FC<{p: V3; s: V3; c: string}> = ({p, s, c}) => <group position={p}><mesh scale={s}><sphereGeometry args={[1, 28, 14]} /><meshBasicMaterial map={hillT(c)} fog={false} /></mesh>
  <mesh scale={[s[0] * 1.026, s[1] * 1.026, s[2] * 1.026]}><sphereGeometry args={[1, 28, 14]} /><meshBasicMaterial color="#1c2038" side={THREE.BackSide} fog={false} /></mesh></group>;
const Vista: React.FC<{f: number}> = ({f}) => <>
  <mesh><sphereGeometry args={[396, 32, 20]} /><meshBasicMaterial side={THREE.BackSide} fog={false} toneMapped={false} map={skyT('vista2', [[0, '#1f4fb4'], [0.3, '#3f7fd6'], [0.44, '#84b8ea'], [0.5, '#f2d8ac'], [0.54, '#e8c898'], [1, '#c8a878']])} /></mesh>
  <sprite position={[-64, 52, -360]} scale={[110, 110, 1]}><spriteMaterial map={glow()} color="#ffc878" transparent opacity={0.5} depthWrite={false} fog={false} toneMapped={false} /></sprite>
  {[[-66, 78, -320, 120, 0.85], [50, 100, -324, 150, 0.8], [-10, 128, -318, 130, 0.7], [84, 50, -322, 90, 0.75], [-100, 40, -322, 80, 0.7], [22, 58, -326, 70, 0.7]].map(([x, y, z, s, a], i) => <sprite key={'cl' + i} position={[x + ((f * 0.035 * (1 + i * 0.2)) % 30), y, z]} scale={[s, s * 0.5, 1]}><spriteMaterial map={cloudT()} color="#ead9d0" transparent opacity={a} depthWrite={false} fog={false} toneMapped={false} /></sprite>)}
  {/* far blue hills across the lake, the lake, nearer green shoulders with trees */}
  <VHill p={[-78, -44, -318]} s={[92, 70, 40]} c="#6f8fc8" /><VHill p={[56, -44, -326]} s={[104, 64, 40]} c="#7c9bd0" /><VHill p={[0, -46, -350]} s={[150, 58, 40]} c="#93aede" /><VHill p={[-150, -40, -300]} s={[80, 72, 50]} c="#6486c0" /><VHill p={[150, -40, -300]} s={[90, 66, 50]} c="#6a8ac4" />
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -30, -250]}><planeGeometry args={[1500, 420]} /><meshBasicMaterial color="#3f86c2" fog={false} /></mesh>
  {Array.from({length: 60}).map((_, i) => <mesh key={'gl' + i} rotation={[-Math.PI / 2, 0, 0]} position={[-90 + ((rnd(i + 40) * 180 + f * (0.05 + rnd(i) * 0.06)) % 180), -29.9, -150 - rnd(i + 80) * 150]}><planeGeometry args={[3 + rnd(i + 5) * 9, 0.26 + rnd(i) * 0.26]} /><meshBasicMaterial color={i % 3 ? '#cfe6f6' : '#ffe2b0'} transparent opacity={0.7} toneMapped={false} fog={false} /></mesh>)}
  {[[-30, -29.6, -196, 0.9], [26, -29.6, -214, 1.1], [58, -29.6, -186, 0.8]].map(([x, y, z, k], i) => <group key={'vbt' + i} position={[x + Math.sin(f * 0.01 + i) * 2, y, z]} scale={k}><mesh position={[0, 0.5, 0]}><boxGeometry args={[9, 1.2, 2.6]} /><meshBasicMaterial color="#6a4628" fog={false} /></mesh><mesh position={[0.3, 6, 0]}><planeGeometry args={[5.6, 8]} /><meshBasicMaterial color="#efe2c4" side={THREE.DoubleSide} fog={false} /></mesh><mesh position={[0, 5, 0]}><boxGeometry args={[0.26, 10, 0.26]} /><meshBasicMaterial color="#3a2616" fog={false} /></mesh></group>)}
  <VHill p={[-84, -62, -138]} s={[70, 52, 50]} c="#5e9644" /><VHill p={[78, -66, -150]} s={[76, 56, 52]} c="#69a04a" /><VHill p={[-20, -70, -112]} s={[60, 46, 30]} c="#77ac50" /><VHill p={[40, -72, -100]} s={[50, 46, 26]} c="#6da248" />
  {[[-44, -21, -118, 5], [-30, -25.5, -100, 4], [52, -22, -118, 5.5], [70, -19, -128, 5], [22, -27, -92, 3.5], [-64, -18, -126, 6], [-8, -24.5, -98, 3.2], [36, -26, -84, 3]].map(([x, y, z, s], i) => <group key={'vt' + i} position={[x, y, z]}><mesh scale={[s, s * 0.8, s]}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color={i % 2 ? '#3f6c34' : '#4c7a3c'} fog={false} /></mesh><mesh scale={[s * 1.06, s * 0.86, s * 1.06]}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color="#16200e" side={THREE.BackSide} fog={false} /></mesh><mesh position={[0, -s, 0]}><cylinderGeometry args={[s * 0.12, s * 0.16, s * 1.4, 6]} /><meshBasicMaterial color="#4a3826" fog={false} /></mesh></group>)}
  {Array.from({length: 70}).map((_, i) => { const hl = i % 2 ? [-20, -70, -112, 60, 46, 30] : [40, -72, -100, 50, 46, 26], x = hl[0] + (rnd(i + 700) - 0.5) * hl[3] * 1.3, z = hl[2] + hl[5] * (0.35 + rnd(i + 730) * 0.5), q = 1 - ((x - hl[0]) / hl[3]) ** 2 - ((z - hl[2]) / hl[5]) ** 2; if (q <= 0.02) return null; const y = hl[1] + hl[4] * Math.sqrt(q), fw = i % 5 === 0;
    return <group key={'tf' + i} position={[x, y, z]}>{fw ? <><mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.07, 0.07, 1.8, 4]} /><meshBasicMaterial color="#3f7a2c" fog={false} /></mesh><mesh position={[0, 1.9, 0]}><sphereGeometry args={[0.42, 7, 5]} /><meshBasicMaterial color={['#e23a2a', '#f4cf3a', '#fbf6ee'][i % 3]} fog={false} toneMapped={false} /></mesh></>
      : [0, 1, 2, 3].map((j) => <mesh key={j} position={[(j - 1.5) * 0.5, 1.1, 0]} rotation={[0, 0, (j - 1.5) * 0.3 + Math.sin(f * 0.05 + i + j) * 0.07]}><coneGeometry args={[0.2, 2.6, 4]} /><meshBasicMaterial color={j % 2 ? '#3f7a2c' : '#55903a'} fog={false} /></mesh>)}</group>; })}
  {[0, 1, 2, 3, 4, 5].map((i) => { const x = -34 + ((f * 0.22 + i * 13) % 70), y = 13 + i * 2.6 + Math.sin(f * 0.05 + i) * 0.8, fl2 = Math.sin(f * 0.5 + i * 2) * 0.5;
    return <group key={'vb' + i} position={[x, y, -84 - i * 9]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.9]} rotation={[sd * (Math.PI / 2 + fl2), 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.34, 2.0, 3]} /><meshBasicMaterial color="#3a3040" fog={false} /></mesh>)}</group>; })}
</>;

const WIND = new THREE.Vector3(-1, 0.3, -0.18).normalize();
// dust torn off the desk: born where the erosion passes, carried off by the wind
const DustBlow: React.FC<{lf: number; at: number; dur: number}> = ({lf, at, dur}) => <>
  {Array.from({length: 1500}).map((_, i) => { const cls = i % 5 === 0 ? 2 : i % 2 ? 1 : 0; // 0 page and table near the stroke, 1 the whole desk, 2 the wall
    const o: V3 = cls === 0 ? [(rnd(i) - 0.5) * 6, 0.02 + rnd(i + 1) * 0.15, (rnd(i + 2) - 0.65) * 4] : cls === 1 ? [(rnd(i) - 0.5) * 26, rnd(i + 1) * 2.4, -1 - rnd(i + 2) * 13] : [(rnd(i) - 0.5) * 30, -4 + rnd(i + 1) * 22, -18.5];
    const hw = cls === 0 ? 3 : cls === 1 ? 13 : 15, u = Math.max(0, Math.min(1, (o[0] + hw) / (2 * hw))), t0 = at + dur * ((cls === 2 ? 0.34 : 0.06) + (cls === 2 ? 0.6 : 0.62) * (0.5 + 0.9 * (1 - u)) / 1.9 * 1.25 + rnd(i + 3) * 0.1), age = lf - t0, life = 16 + rnd(i + 4) * 20; if (age < 0 || age > life) return null;
    const k = age / life, sp = (cls === 0 ? 0.045 : cls === 1 ? 0.22 : 0.5) * (0.6 + rnd(i + 5)), d = sp * age * (1 + k * 1.4), sz = (0.0022 + rnd(i + 6) * 0.0034) * (1 - k * 0.4), w = cls === 0 ? 0.03 : cls === 1 ? 0.15 : 0.4;
    return <sprite key={i} position={[o[0] + WIND.x * d + Math.sin(age * 0.3 + i) * w, o[1] + WIND.y * d + Math.sin(age * 0.23 + i * 2) * w * 1.5, o[2] + WIND.z * d]} scale={[sz, sz, 1]}><spriteMaterial map={dot()} color={['#e8d2a0', '#d8bf8c', '#c4a878', '#f2e4c0'][i % 4]} sizeAttenuation={false} transparent opacity={0.9 * (1 - k) * Math.min(1, age / 2)} depthWrite={false} fog={false} toneMapped={false} /></sprite>; })}</>;

const DeskBody: React.FC<{f: number; lf: number; o: ScrO}> = ({f, lf, o}) => {
  const b = o.blow ? lin(lf, o.blow[0], o.blow[0] + o.blow[1]) : 0, real = !!o.real, WZ = real ? -80 : -19;
  const NF: FR | undefined = o.blow ? [-3.2, 3.2, 70] : undefined, MF: FR | undefined = o.blow ? [-13, 13, 22] : undefined, WF: FR | undefined = o.blow ? [-15, 15, 9] : undefined, capK = o.cap ? 0.86 : 1;
  const bSheet = o.blow ? lin(b, 0.0, 0.6) : lin(b, 0.02, 0.5), bTable = o.blow ? lin(b, 0.06, 0.7) : lin(b, 0.08, 0.62), bPot = lin(b, 0.16, 0.66), bLamp = lin(b, 0.24, 0.72), bWall = o.blow ? lin(b, 0.3, 1) : lin(b, 0.34, 0.97);
  const rise = ease(lin(b, 0.16, 0.8)), ink = gk(o.ink, lf, 1) as number, wet = gk(o.wet, lf, 0) as number, lit = gk(o.lit, lf, rise) as number, lampK = gk(o.lampK, lf, 1) as number;
  const pen = o.pen ? gk(o.pen, lf) as V3 : null, fl = 1 + 0.1 * Math.sin(f * 0.9) + 0.06 * Math.sin(f * 2.1);
  const upto = o.full ? null : [3, 2];
  return <>
    {o.blow && <Vista f={f} />}
    {/* walls, floor, a shelf of scrolls behind the desk */}
    {bWall < 1 && <>
      <mesh position={[0, 30, WZ]}><planeGeometry args={[240, 150]} /><Mat map={wallT()} b={bWall} rep={[9, 6]} fr={WF} /></mesh>
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 110, 30, WZ + 110]} rotation={[0, -sd * Math.PI / 2, 0]}><planeGeometry args={[220, 150]} /><Mat map={wallT()} c="#b0a090" b={bWall} rep={[9, 6]} fr={WF} /></mesh>)}
      <mesh position={[0, -37, WZ + 110]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[240, 230]} /><Mat c="#5a4638" map={wallT()} b={bWall} rep={[9, 9]} fr={WF} /></mesh>
      <EB p={[6, 12.5, WZ + 2.2]} s={[30, 0.9, 4.4]} c="#6a4a2c" b={bWall} rep={[5, 1]} fr={WF} />
      {[-5, -1.6, 1.8, 5.2, 9, 13.2].map((x, i) => <group key={'ws' + i}><EC p={[x, 14.5 - (i % 2) * 0.2, WZ + 2.4]} r0={1.45 - (i % 2) * 0.2} h={4} rot={[Math.PI / 2, 0, 0]} c={['#e6d4a8', '#d9c494', '#b0503c', '#e6d4a8', '#4c6a94', '#dcc89a'][i]} b={bWall} fr={WF} />
        {bWall < 0.5 && <mesh position={[x, 14.5 - (i % 2) * 0.2, WZ + 4.45]}><circleGeometry args={[0.36, 10]} /><meshBasicMaterial color="#5a3a22" fog={false} /></mesh>}</group>)}
    </>}
    {/* the table */}
    <EB p={[0, -1.2, -1]} s={[60, 2.4, 30]} c="#f0dcc0" map={woodT([3, 1.5])} ink={0.12} b={bTable} rep={[10, 5]} fr={NF} />
    {[[-27, -13], [27, -13], [-27, 11], [27, 11]].map(([x, z], i) => <EB key={'lg' + i} p={[x, -19.6, z]} s={[2.4, 34.6, 2.4]} c="#7a5632" b={bTable} rep={[1, 6]} fr={MF} />)}
    {bLamp < 0.6 && <mesh position={[-1.5, 0.05, -5]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[40, 30]} /><meshBasicMaterial map={glow()} color="#ffb060" transparent opacity={0.42 * (o.cap ? 0.45 : 1) * fl * lampK * (1 - lin(bLamp, 0, 0.6))} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>}
    {/* the sheet (an open scroll) with its rolled ends */}
    {bSheet < 1 && <><mesh position={[-2.1, 0.018, 0.3]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[16.6, 9.0]} /><meshBasicMaterial color="#2a1608" transparent opacity={0.4 * (1 - bSheet)} depthWrite={false} fog={false} /></mesh>
      <mesh position={[-2.3, 0.03, 0.1]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[16.2, 8.6]} /><Mat map={parchT()} c={shade('#ffffff', capK)} b={bSheet} rep={[7, 4]} fr={NF} /></mesh></>}
    {[[-11.0, 0.72], [6.4, 0.55]].map(([x, r], i) => <group key={'rl' + i}><EC p={[x, r, 0.1]} r0={r} h={8.6} rot={[Math.PI / 2, 0, 0]} c="#e6d3a4" b={bSheet} rep={[2, 4]} fr={MF} />
      <EC p={[x, r, 0.1]} r0={0.2} h={11.4} rot={[Math.PI / 2, 0, 0]} c="#6a4428" b={bSheet} ink={0.05} seg={10} fr={MF} />{[-5.9, 6.1].map((z) => <ES key={z} p={[x, r, z]} s={[0.42, 0.42, 0.3]} c="#7a5030" b={bSheet} ink={0.05} fr={MF} />)}</group>)}
    {/* the letters, one small plane each (sharp at any distance). They NEVER erode (exec r1): in a `blow` shot the written lines stand up with the stroke */}
    <group position={[0, rise * 0.34, 0]} rotation={[Math.PI / 2 * rise, 0, 0]} scale={1 + rise * 0.55}>
    {GLYPHS.map((q, i) => { if (upto && (q.line > upto[0] || (q.line === upto[0] && q.word >= upto[1]))) return null; if (q.line === 3 && q.word === 2 && q.i === 0) return null;
      return <mesh key={'g' + i} position={[q.x, 0.045, q.z]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}><planeGeometry args={[GS, GS]} /><meshBasicMaterial map={glyphT(q.c)} transparent depthWrite={false} fog={false} toneMapped={false} side={THREE.DoubleSide} /></mesh>; })}
    </group>
    {/* gold rings that mark a letter (JOT, TITTLE) */}
    {o.rings?.map((r, i) => { const k = gk(r.k, lf, 1) as number; return k <= 0.01 ? null : <mesh key={'rg' + i} position={[r.p[0], 0.06, r.p[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={(r.r ?? 0.2) * (1.35 - 0.35 * Math.min(1, k) + 0.04 * Math.sin(lf * 0.3))} renderOrder={7}><ringGeometry args={[0.92, 1.08, 40]} /><meshBasicMaterial color="#ffc23a" transparent opacity={Math.min(1, k)} depthWrite={false} fog={false} toneMapped={false} side={THREE.DoubleSide} /></mesh>; })}
    {/* the ink pot, the lamp, a spare rolled scroll, the pen */}
    <Pot p={o.blow ? [10.5, 0, -7.4] : [3.3, 0, -6.4]} b={bPot} f={f} fr={MF} />
    <MLamp p={o.blow ? [-11, 0, -8] : [-4.6, 0, -7.2]} b={bLamp} f={f} k={lampK} fr={MF} />
    <EC p={[-2.5, 0.75, -11.5]} r0={0.75} h={10} rot={[0, 0.12, Math.PI / 2]} c="#dcc694" b={bPot} rep={[4, 1]} fr={MF} /><EC p={[-2.5, 0.75, -11.5]} r0={0.2} h={12.6} rot={[0, 0.12, Math.PI / 2]} c="#6a4428" b={bPot} ink={0.05} seg={10} fr={MF} />
    {pen && <><Reed nib={pen} dir={[0.74, 0.62, -0.26]} />
      {pen[1] < 1.2 && <mesh position={[pen[0] + 0.34 + pen[1] * 0.7, 0.05, pen[2] + 0.02 + pen[1] * 0.25]} rotation={[-Math.PI / 2, 0, 0.32]} scale={[0.9 + pen[1], 0.16 + pen[1] * 0.3, 1]} renderOrder={5}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={glow()} color="#1a0c06" transparent opacity={0.6 * (1 - pen[1] / 1.2)} depthWrite={false} fog={false} /></mesh>}</>}
    {o.rest && <Reed nib={[0.3, 0.13, 0.3]} dir={[0.97, 0.0, 0.2]} b={bSheet} lie />}
    {/* the hero stroke: flat on the page, then standing, lit, when everything else has gone */}
    {rise > 0.02 && <><sprite position={[0, 0.045 + rise * 0.34, -0.06]} scale={[1.25 * rise, 1.25 * rise, 1]}><spriteMaterial map={glow()} color="#ffb24a" transparent opacity={0.5 * lit} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[0, 0.045 + rise * 0.34, -0.08]} scale={[2.6 * rise, 2.6 * rise, 1]}><spriteMaterial map={glow()} color="#ff9a3a" transparent opacity={0.16 * lit} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      {Array.from({length: 14}).map((_, i) => { const a = i * 2.4 + lf * 0.02, r = 0.25 + rnd(i) * 0.5 + Math.sin(lf * 0.05 + i) * 0.05; return <sprite key={'sp' + i} position={[Math.cos(a) * r, 0.045 + rise * 0.34 + Math.sin(a * 1.3) * r * 0.9, -0.04 + Math.sin(i) * 0.1]} scale={[0.03 + rnd(i + 3) * 0.03, 0.03 + rnd(i + 3) * 0.03, 1]}><spriteMaterial map={dot()} color="#ffe6a8" transparent opacity={0.8 * lit * (0.5 + 0.5 * Math.sin(lf * 0.3 + i * 2))} depthWrite={false} fog={false} toneMapped={false} /></sprite>; })}</>}
    {ink > 0 && <HeroStroke f={f} ink={ink} wet={wet} lit={o.lit !== undefined ? lit : rise} p={[0, 0.047 + rise * 0.34, rise * 0.01]} rx={-Math.PI / 2 * (1 - rise)} s={1 + rise * 0.55} glint={gk(o.glint, lf, -1) as number} />}
    {/* dust in the lamp light */}
    {!o.blow && Array.from({length: 34}).map((_, i) => <sprite key={'mt' + i} position={[(rnd(i) - 0.5) * (real ? 40 : 5) + Math.sin(f * 0.02 + i) * 0.2, 0.25 + ((rnd(i + 3) * 2.6 + f * 0.0035 * (1 + rnd(i))) % 2.6) * (real ? 8 : 1), (rnd(i + 5) - 0.6) * (real ? 20 : 4)]} scale={[(0.02 + rnd(i + 7) * 0.03) * (real ? 6 : 1), (0.02 + rnd(i + 7) * 0.03) * (real ? 6 : 1), 1]}><spriteMaterial map={dot()} color="#ffe2a8" transparent opacity={0.3 + 0.3 * Math.sin(f * 0.07 + i)} depthWrite={false} fog={false} toneMapped={false} /></sprite>)}
    {o.blow && <DustBlow lf={lf} at={o.blow[0]} dur={o.blow[1]} />}
  </>;
};
/** where the lamp of the real-size desk stands (for the warm flicker on the scribe's card) */
export const DESK_FIRES: [number, number][] = [[-0.16, -0.13]];
export const Desk: React.FC<{f: number; lf: number; o?: ScrO}> = ({f, lf, o = {}}) => o.real ? <>
  <group position={[0, 0.62, 0]} scale={1 / 60}><DeskBody f={f} lf={lf} o={o} /></group>
  {/* the copyist's room at real size: a stool, a shelf niche with jars, a mat; the lamp is the light */}
  <pointLight position={[-0.16, 1.1, 0.1]} color="#ffb060" intensity={2.4} distance={6} decay={1.4} />
  <IB p={[1.15, 0.3, -0.85]} s={[0.5, 0.6, 0.5]} c="#8a6a48" map={T.wood('#7a5232')} ink={0.03} e="#5a3a20" ei={0.5} />
  {[0, 1, 2].map((i) => <group key={i} position={[1.0 + i * 0.16, 0.6, -0.85 + (i % 2) * 0.1]}><ICyl p={[0, 0.07, 0]} r0={0.055} h={0.5} c={['#e6d4a8', '#b0503c', '#dcc89a'][i]} seg={10} ink={0.02} /></group>)}
  <IB p={[-1.25, 0.02, -0.5]} s={[0.9, 0.04, 1.4]} c="#a8483a" ink={0.02} e="#5a2018" ei={0.5} />
</> : <DeskBody f={f} lf={lf} o={o} />;

// ---------- synagogue ----------
export const SYN_FIRES: [number, number][] = [[-1.7, -5.3], [1.7, -5.3], [0.62, -2.5], [-1.25, 3.2], [1.3, 0.8]];
const flagT = (rep: [number, number]) => ctex('synflag', 512, 512, (g, w, h) => { g.fillStyle = '#5a4c44'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const ox = (y % 2) * 64; g.fillStyle = shade('#b7a488', 0.82 + rnd(x * 7 + y * 3) * 0.3); g.beginPath(); g.roundRect(x * 128 + 4 - ox, y * 128 + 4, 120, 120, 8); g.fill(); g.beginPath(); g.roundRect(x * 128 + 4 - ox + 512, y * 128 + 4, 120, 120, 8); g.fill();
    for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(40,24,20,${0.05 + rnd(i + x + y * 5) * 0.08})`; g.fillRect(x * 128 - ox + rnd(i * 3 + x) * 110, y * 128 + rnd(i * 7 + y) * 110, 4 + rnd(i) * 10, 3 + rnd(i * 5) * 6); } } }, rep);
const matT = () => ctex('synmat', 256, 1024, (g, w, h) => { g.fillStyle = '#8c3a2c'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9b25a'; g.fillRect(14, 14, w - 28, 10); g.fillRect(14, h - 24, w - 28, 10); g.fillRect(14, 14, 10, h - 28); g.fillRect(w - 24, 14, 10, h - 28);
  for (let i = 0; i < 12; i++) { g.save(); g.translate(w / 2, 60 + i * (h - 120) / 11); g.rotate(Math.PI / 4); g.fillStyle = i % 2 ? '#2e4a7a' : '#d9b25a'; g.fillRect(-22, -22, 44, 44); g.fillStyle = '#8c3a2c'; g.fillRect(-10, -10, 20, 20); g.restore(); }
  for (let y = 0; y < h; y += 6) { g.fillStyle = 'rgba(30,10,8,0.12)'; g.fillRect(0, y, w, 2); } });
const scrollEndT = () => ctex('scrollend', 128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#ecdcb4'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = 'rgba(110,80,40,0.75)'; g.lineWidth = 3; g.beginPath(); for (let a = 0; a < 26; a += 0.2) { const r = 6 + a * 2.05; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.stroke();
  g.fillStyle = '#6a4428'; g.beginPath(); g.arc(64, 64, 11, 0, 7); g.fill(); g.strokeStyle = '#160e08'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.stroke(); });
const scrollTextT = () => ctex('scrolltext', 1024, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#e9d7aa'); q.addColorStop(0.5, '#f2e3bc'); q.addColorStop(1, '#e4cf9e'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(120,90,50,${0.04 + rnd(i + 3) * 0.07})`; g.lineWidth = 1 + rnd(i + 5); const x = rnd(i + 1) * w, y = rnd(i + 2) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + rnd(i) * 30, y + (rnd(i + 6) - 0.5) * 5); g.stroke(); }
  g.fillStyle = '#1a1016'; g.font = FONT(19); g.textBaseline = 'alphabetic'; (g as any).direction = 'rtl'; g.textAlign = 'right';
  for (let c = 0; c < 4; c++) { const xr = w - 22 - c * 256; PAGE.concat(PAGE.slice(0, 2)).forEach((ln, i) => { g.fillText(heb(ln).split(' ').slice(0, 4).join(' '), xr, 34 + i * 24, 212); }); g.fillStyle = 'rgba(110,80,44,0.3)'; g.fillRect(xr - 234, 14, 1.5, h - 28); g.fillStyle = '#1a1016'; }
  const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, 'rgba(120,80,40,0.3)'); e.addColorStop(0.1, 'rgba(120,80,40,0)'); e.addColorStop(0.9, 'rgba(120,80,40,0)'); e.addColorStop(1, 'rgba(120,80,40,0.3)'); g.fillStyle = e; g.fillRect(0, 0, w, h); }, [1, 1]);
const shaftT = () => ctex('shaft', 64, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,0.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  const e = g.createLinearGradient(0, 0, w, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.3, 'rgba(0,0,0,0)'); e.addColorStop(0.7, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = e; g.fillRect(0, 0, w, h); });
const Stand: React.FC<{p: V3; f: number; s?: number; seed?: number}> = ({p, f, s = 1, seed = 0}) => <group position={p} scale={s}>
  <ICyl p={[0, 0.06, 0]} r0={0.24} r1={0.17} h={0.12} c="#8a7458" /><ICyl p={[0, 0.74, 0]} r0={0.05} r1={0.04} h={1.26} c="#7a5a30" seg={8} /><ICyl p={[0, 1.4, 0]} r0={0.07} r1={0.17} h={0.08} c="#9a7438" />
  <group position={[-0.02, 1.44, 0]} scale={1.5}><OilLamp p={[0, 0, 0]} f={f + seed * 13} lit={1} power={1.5} b /></group></group>;
const Hang: React.FC<{p: V3; f: number; i: number; top?: number}> = ({p, f, i, top = 5.0}) => { const sw = Math.sin(f * 0.025 + i * 1.7) * 0.03, fl = 1 + 0.12 * Math.sin(f * 0.9 + i) + 0.08 * Math.sin(f * 2.1 + i * 2);
  return <group position={[p[0], top, p[2]]} rotation={[0, 0, sw]}>
    {[-1, 0, 1].map((k) => <mesh key={k} position={[k * 0.07, -(top - p[1]) / 2, k === 0 ? 0.07 : -0.04]} rotation={[0, 0, k * 0.045]}><cylinderGeometry args={[0.008, 0.008, top - p[1], 4]} /><meshBasicMaterial color="#3a2a1a" /></mesh>)}
    <group position={[0, -(top - p[1]), 0]}>
      <mesh rotation={[Math.PI, 0, 0]}><sphereGeometry args={[0.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#b8863a" roughness={0.5} metalness={0.5} emissive="#6a4410" emissiveIntensity={0.9} side={THREE.DoubleSide} /></mesh>
      <mesh rotation={[Math.PI, 0, 0]} scale={1.07}><sphereGeometry args={[0.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshBasicMaterial color="#160e08" side={THREE.BackSide} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.2, 0.018, 6, 20]} /><meshStandardMaterial color="#d8a850" roughness={0.4} metalness={0.5} emissive="#7a5418" emissiveIntensity={0.9} /></mesh>
      <mesh position={[0, 0.09 * fl, 0]} scale={[1, fl, 1]}><coneGeometry args={[0.035, 0.18, 7]} /><meshBasicMaterial color="#ff9a28" toneMapped={false} /></mesh>
      <mesh position={[0, 0.07 * fl, 0]} scale={[0.55, fl * 0.7, 0.55]}><coneGeometry args={[0.035, 0.18, 7]} /><meshBasicMaterial color="#fff2c0" toneMapped={false} /></mesh>
      <sprite position={[0, 0.1, 0]} scale={[0.7 * fl, 0.7 * fl, 1]}><spriteMaterial map={glow()} color="#ffc060" transparent opacity={0.8} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[0, 0.1, 0]} scale={[2.6 * fl, 2.6 * fl, 1]}><spriteMaterial map={glow()} color="#ff9a40" transparent opacity={0.2} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
    </group></group>; };
// a rolled scroll lying along z (its end toward the camera); some wear a cloth wrap
const RScroll: React.FC<{p: V3; r?: number; l?: number; wrap?: string}> = ({p, r = 0.1, l = 0.5, wrap}) => <group position={p}>
  <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, l, 14]} /><meshStandardMaterial color={wrap ?? '#e6d4a8'} roughness={1} emissive={wrap ?? '#8a7448'} emissiveIntensity={0.35} /></mesh>
  <mesh rotation={[Math.PI / 2, 0, 0]} material={INK}><cylinderGeometry args={[r + 0.012, r + 0.012, l + 0.01, 14]} /></mesh>
  <mesh position={[0, 0, l / 2 + 0.004]}><circleGeometry args={[r * (wrap ? 0.82 : 1), 16]} /><meshBasicMaterial map={scrollEndT()} transparent alphaTest={0.3} toneMapped={false} color="#f2e6c8" /></mesh>
  <mesh position={[0, 0, l / 2 + 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r * 0.2, r * 0.2, 0.1, 8]} /><meshStandardMaterial color="#6a4428" roughness={1} emissive="#3a2010" emissiveIntensity={0.6} /></mesh></group>;
// the scroll on the reading table: `u` 0 = closed, 1 = open to its far end
const OpenScroll: React.FC<{p: V3; u: number; s?: number}> = ({p, u, s = 1}) => { const half = 0.07 + 0.52 * u, rl = 0.085 - 0.04 * u, rr = 0.045 + 0.04 * u;
  const tex = useMemo(() => { const t = scrollTextT().clone(); t.needsUpdate = true; return t; }, []); tex.repeat.set((2 * half) / 2.4, 1); tex.offset.set(0.52 - (2 * half) / 2.4 - u * 0.02, 0);
  return <group position={p} scale={s}>
    {u > 0.02 && <><mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2 * half, 0.56]} /><meshBasicMaterial map={tex} toneMapped={false} color="#f4e8cc" /></mesh>
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2 * half + 0.02, 0.585]} /><meshBasicMaterial color="#160e08" /></mesh></>}
    {[[-half - rl * 0.6, rl], [half + rr * 0.6, rr]].map(([x, r], i) => <group key={i} position={[x, r, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, 0.56, 16]} /><meshStandardMaterial color="#ead8ac" roughness={1} emissive="#8a7448" emissiveIntensity={0.45} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={INK}><cylinderGeometry args={[r + 0.01, r + 0.01, 0.57, 16]} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.017, 0.017, 0.86, 8]} /><meshStandardMaterial color="#6a4428" roughness={1} emissive="#3a2010" emissiveIntensity={0.6} /></mesh>
      {[-0.43, 0.43].map((z) => <mesh key={z} position={[0, 0, z]}><sphereGeometry args={[0.032, 10, 8]} /><meshStandardMaterial color="#7a5030" roughness={1} emissive="#3a2010" emissiveIntensity={0.6} /></mesh>)}</group>)}
  </group>; };
export const Synagogue: React.FC<{f: number; lf: number; o?: ScrO}> = ({f, lf, o = {}}) => {
  const doors = gk(o.doors, lf, 0) as number, tags = gk(o.tags, lf, 0) as number, unroll = gk(o.unroll, lf, 0) as number, ang = doors * 2.05;
  const scr = o.scroll === false ? null : (o.scroll ? gk(o.scroll, lf) as V3 : null);
  const stone = '#cdbb98', X = 3.75, ZB = -7.1, H = 5.2, ash = T.ashlar('#d9c8a4', [3, 2]), wd = T.wood('#7a5232'), wdD = T.wood('#5a3a22');
  const CAB: V3 = [0, 0.3, -6.5]; // the cabinet stands on the platform (top y = 0.3), its front face at z = -6.15
  return <>
    {/* floor, mat, walls, ceiling */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} receiveShadow><planeGeometry args={[2 * X + 0.4, 22]} /><meshStandardMaterial map={flagT([5, 13])} roughness={0.95} emissive="#3a2c28" emissiveIntensity={0.55} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 1.6]} receiveShadow><planeGeometry args={[1.5, 7.2]} /><meshStandardMaterial map={matT()} roughness={1} emissive="#5a1e16" emissiveIntensity={0.5} /></mesh>
    <IB p={[0, H / 2, ZB - 0.2]} s={[2 * X + 0.6, H, 0.4]} c={stone} map={ash} ink={0} e="#6a543c" ei={0.42} />
    {[-1, 1].map((sd) => <IB key={sd} p={[sd * (X + 0.2), H / 2, 2]} s={[0.4, H, 22]} c={shade(stone, 0.92)} map={T.ashlar('#d9c8a4', [6, 2])} ink={0} e="#5a4634" ei={0.4} />)}
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H, 2]}><planeGeometry args={[2 * X + 0.4, 22]} /><meshStandardMaterial color="#3e2c22" roughness={1} emissive="#1e1410" emissiveIntensity={0.6} /></mesh>
    {[-6, -4, -2, 0, 2, 4, 6, 8, 10].map((z) => <mesh key={'bm' + z} position={[0, H - 0.14, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.13, 0.13, 2 * X + 0.4, 7]} /><meshStandardMaterial color="#5e4026" roughness={1} emissive="#2a1a0e" emissiveIntensity={0.7} /></mesh>)}
    {/* stone benches in two steps along the side walls and beside the cabinet */}
    {[-1, 1].map((sd) => <group key={'bn' + sd}><IB p={[sd * (X - 0.45), 0.225, 1.5]} s={[0.9, 0.45, 15.5]} c="#c9b690" map={T.ashlar('#d2c09a', [5, 1])} ink={0.03} e="#5a4634" ei={0.4} /><IB p={[sd * (X - 0.2), 0.675, 1.5]} s={[0.42, 0.45, 15.5]} c="#bfac86" map={T.ashlar('#c8b690', [5, 1])} ink={0.03} e="#5a4634" ei={0.4} />
      <IB p={[sd * 2.55, 0.225, ZB + 0.45]} s={[1.9, 0.45, 0.9]} c="#c9b690" map={T.ashlar('#d2c09a', [1, 1])} ink={0.03} e="#5a4634" ei={0.4} /></group>)}
    {/* two rows of columns carrying long beams */}
    {[-1, 1].map((sd) => <group key={'cl' + sd}>{[-4.4, -1.5, 1.4, 4.3, 7.2].map((z) => <group key={z} position={[sd * 2.35, 0, z]}><IB p={[0, 0.14, 0]} s={[0.78, 0.28, 0.78]} c="#bfae8a" ink={0.03} e="#5a4634" ei={0.4} />
      <ICyl p={[0, 2.38, 0]} r0={0.3} r1={0.26} h={4.2} c="#d6c6a2" map={T.plaster('#d9caa8', [2, 3])} seg={14} /><IB p={[0, 4.62, 0]} s={[0.82, 0.3, 0.82]} c="#c8b792" ink={0.03} e="#5a4634" ei={0.4} /></group>)}
      <IB p={[sd * 2.35, 4.92, 1.4]} s={[0.5, 0.3, 15]} c="#6a4a2c" map={wdD} ink={0.03} e="#2a1a0e" ei={0.6} /></group>)}
    {/* small high windows with the first grey light, and shafts of it falling through the dust */}
    {[-2.6, 2.6].map((x) => <group key={'wn' + x}><mesh position={[x, 4.05, ZB + 0.012]}><planeGeometry args={[0.6, 0.85]} /><meshBasicMaterial color="#9db8e8" toneMapped={false} /></mesh><mesh position={[x, 4.05, ZB + 0.008]}><planeGeometry args={[0.74, 0.99]} /><meshBasicMaterial color="#160e08" /></mesh></group>)}
    {[-3.2, 0.4, 4.0].slice(0, o.shafts ?? 3).map((z, i) => <group key={'sf' + i}><mesh position={[-X + 0.01, 4.0, z]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.7, 0.8]} /><meshBasicMaterial color="#b4c8f0" toneMapped={false} /></mesh>
      <mesh position={[-X + 1.9, 2.2, z + 0.3]} rotation={[0, 0.25, -0.82]}><planeGeometry args={[1.5, 5.6]} /><meshBasicMaterial map={shaftT()} color="#cfdcff" transparent opacity={0.2 + 0.03 * Math.sin(f * 0.04 + i)} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>
      {Array.from({length: 16}).map((_, j) => { const t = (rnd(i * 31 + j) + f * 0.0016 * (1 + rnd(j))) % 1; return <sprite key={j} position={[-X + 0.4 + t * 3.4 + Math.sin(f * 0.03 + j) * 0.05, 3.9 - t * 3.6 + (rnd(j + 9) - 0.5) * 0.7, z + 0.3 + (rnd(j + 5) - 0.5) * 1.1]} scale={[0.03, 0.03, 1]}><spriteMaterial map={dot()} color="#f4f0ff" transparent opacity={0.35 + 0.35 * Math.sin(f * 0.1 + j * 2)} depthWrite={false} toneMapped={false} /></sprite>; })}</group>)}
    {/* the platform and the scroll cabinet: an open-fronted wooden chest with a gable, two doors, shelves of scrolls */}
    <IB p={[0, 0.15, -6.25]} s={[3.6, 0.3, 1.7]} c="#c4b28c" map={T.ashlar('#d2c09a', [2, 1])} ink={0.03} e="#5a4634" ei={0.45} /><IB p={[0, 0.075, -5.2]} s={[2.6, 0.15, 0.5]} c="#bba982" ink={0.03} e="#5a4634" ei={0.45} />
    <group position={CAB}>
      <IB p={[0, 1.15, -0.32]} s={[1.9, 2.3, 0.06]} c="#3a2418" ink={0.03} e="#2a1408" ei={0.5 + doors * 0.7} />
      {[-1, 1].map((sd) => <IB key={sd} p={[sd * 0.92, 1.15, 0]} s={[0.08, 2.3, 0.7]} c="#ffffff" map={wd} ink={0.03} e="#4a2c14" ei={0.5} />)}
      <IB p={[0, 0.05, 0]} s={[1.92, 0.1, 0.72]} c="#ffffff" map={wd} ink={0.03} e="#4a2c14" ei={0.5} /><IB p={[0, 2.34, 0]} s={[2.06, 0.1, 0.8]} c="#ffffff" map={wd} ink={0.03} e="#4a2c14" ei={0.5} />
      {[0.8, 1.52].map((y) => <IB key={y} p={[0, y, 0]} s={[1.8, 0.07, 0.66]} c="#ffffff" map={wd} ink={0.02} e="#4a2c14" ei={0.5} />)}
      {/* the gable and its rosette */}
      {[-1, 1].map((sd) => <group key={'gb' + sd} position={[sd * 0.5, 2.64, 0]} rotation={[0, 0, -sd * 0.46]}><IB p={[0, 0, 0]} s={[1.2, 0.1, 0.84]} c="#ffffff" map={wdD} ink={0.03} e="#3a2010" ei={0.5} /></group>)}
      <mesh position={[0, 2.58, 0.2]} scale={[1.75, 0.6, 1]}><circleGeometry args={[0.62, 3, Math.PI / 2, Math.PI * 2]} /><meshStandardMaterial color="#6a4428" roughness={1} emissive="#3a2010" emissiveIntensity={0.6} /></mesh>
      <mesh position={[0, 2.56, 0.215]}><ringGeometry args={[0.07, 0.11, 16]} /><meshBasicMaterial color="#d8a850" toneMapped={false} /></mesh>
      {/* the scrolls: five on the top shelf (the Law), smaller ones below (the Prophets) */}
      {[-0.62, -0.31, 0, 0.31, 0.62].map((x, i) => <RScroll key={'tl' + i} p={[x, 1.7, -0.02]} r={0.135} l={0.54} wrap={[undefined, '#9a3a2e', undefined, '#2e4a84', undefined][i]} />)}
      {[-0.7, -0.47, -0.24, -0.01, 0.22, 0.45, 0.68].map((x, i) => <RScroll key={'pm' + i} p={[x, 0.93, -0.02]} r={0.095} l={0.5} wrap={i === 2 ? '#3a6a52' : i === 5 ? '#8a5a2a' : undefined} />)}
      {[-0.58, -0.35, -0.12, 0.12, 0.35, 0.58].map((x, i) => <RScroll key={'pm2' + i} p={[x, 1.1, -0.04]} r={0.09} l={0.48} wrap={i === 4 ? '#7a3a6a' : undefined} />)}
      {[-0.66, -0.4, -0.14, 0.12, 0.38, 0.64].map((x, i) => <RScroll key={'pb' + i} p={[x, 0.2, -0.02]} r={0.1} l={0.5} wrap={i === 1 ? '#2e4a84' : i === 4 ? '#9a3a2e' : undefined} />)}
      {[-0.52, -0.26, 0, 0.26, 0.52].map((x, i) => <RScroll key={'pb2' + i} p={[x, 0.38, -0.04]} r={0.095} l={0.48} />)}
      {doors > 0.05 && <pointLight position={[0, 1.3, 0.7]} color="#ffc070" intensity={2.4 * doors} distance={3.2} decay={1.4} />}
      {/* the two doors: hinged on the outer edges, swinging out toward the room */}
      {[-1, 1].map((sd) => <group key={'dr' + sd} position={[sd * 0.93, 1.19, 0.36]} rotation={[0, sd * ang, 0]}>
        <IB p={[-sd * 0.465, 0, 0]} s={[0.92, 2.2, 0.06]} c="#ffffff" map={wd} ink={0.03} e="#4a2c14" ei={0.55} />
        {[0.52, -0.52].map((y) => <IB key={y} p={[-sd * 0.465, y, 0.035]} s={[0.62, 0.78, 0.02]} c="#ffffff" map={wdD} ink={0.02} e="#3a2010" ei={0.5} />)}
        <mesh position={[-sd * 0.84, 0, 0.06]}><torusGeometry args={[0.05, 0.012, 6, 14]} /><meshStandardMaterial color="#d8a850" roughness={0.4} metalness={0.6} emissive="#7a5418" emissiveIntensity={0.9} /></mesh></group>)}
      {tags > 0.02 && <Sign p={[0, 2.26, 0.43]} w={0.74 * Math.min(1, tags * 1.2)} h={0.2 * Math.min(1, tags * 1.2)} text="THE LAW" kind="clay" r={0} />}
      {tags > 1.02 && <Sign p={[0, 1.5, 0.43]} w={1.0 * Math.min(1, (tags - 1) * 1.2)} h={0.2 * Math.min(1, (tags - 1) * 1.2)} text="THE PROPHETS" kind="clay" r={0} />}
    </group>
    {/* lamps: two tall stands by the cabinet, hanging lamps down the hall, wall niches */}
    <Stand p={[-1.7, 0.3, -5.3]} f={f} seed={1} /><Stand p={[1.7, 0.3, -5.3]} f={f} seed={2} />
    {[[-1.25, 3.25, 3.2], [1.3, 3.5, 0.8], [-1.2, 3.7, -1.8], [1.15, 3.9, -3.9], [0.9, 3.3, 5.6]].map(([x, y, z], i) => <Hang key={'hg' + i} p={[x, y, z]} f={f} i={i} top={H - 0.2} />)}
    <pointLight position={[0, 3.2, -3.6]} color="#ffb468" intensity={26} distance={13} decay={1.35} /><pointLight position={[0, 3.0, 2.6]} color="#ffae60" intensity={20} distance={13} decay={1.35} />
    <pointLight position={[0, 1.6, -4.6]} color="#ffc078" intensity={6} distance={6} decay={1.4} />
    {/* the reading table with its own small lamp, and the scroll */}
    <IB p={[0, 0.09, -2.6]} s={[1.9, 0.18, 1.3]} c="#c4b28c" map={T.ashlar('#d2c09a', [1, 1])} ink={0.03} e="#5a4634" ei={0.45} />
    {[[-0.6, -2.9], [0.6, -2.9], [-0.6, -2.3], [0.6, -2.3]].map(([x, z], i) => <ICyl key={'rt' + i} p={[x, 0.6, z]} r0={0.05} h={0.84} c="#6a4a2c" seg={8} />)}
    <IB p={[0, 1.05, -2.6]} s={[1.5, 0.07, 0.82]} c="#ffffff" map={wd} ink={0.03} e="#4a2c14" ei={0.55} />
    <group position={[0.62, 1.085, -2.86]} scale={1.2}><OilLamp p={[0, 0, 0]} f={f + 40} lit={1} power={1.2} b /></group>
    {scr && <OpenScroll p={scr} u={unroll} />}
    {/* jars and a folded cloth by the benches */}
    {[[-2.9, 6.0, 0.9], [2.95, 3.0, 0.8], [3.0, -5.4, 0.7]].map(([x, z, s], i) => <group key={'jr' + i} position={[x, 0.45, z]} scale={s}><mesh position={[0, 0.27, 0]} scale={[0.21, 0.27, 0.21]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#b8744a" roughness={1} emissive="#5a3018" emissiveIntensity={0.5} /></mesh><mesh position={[0, 0.27, 0]} scale={[0.24, 0.3, 0.24]} material={INK}><sphereGeometry args={[1, 14, 10]} /></mesh><ICyl p={[0, 0.56, 0]} r0={0.085} r1={0.115} h={0.14} c="#a8683a" /></group>)}
  </>;
};

// ---------- gate of light ----------
export const GATE_FIRES: [number, number][] = [[0, -6.5]];
const gateLightT = () => ctex('gatelight2', 256, 512, (g, w, h) => { const q = g.createRadialGradient(w / 2, h * 0.52, 10, w / 2, h * 0.52, h * 0.62); q.addColorStop(0, '#e2c488'); q.addColorStop(0.45, '#e6b060'); q.addColorStop(1, '#cc7e3a'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) { g.save(); g.translate(w / 2, h * 0.5); g.rotate(i / 14 * Math.PI * 2 + 0.2); const r = g.createLinearGradient(0, 0, 0, h * 0.7); r.addColorStop(0, 'rgba(255,236,190,0.22)'); r.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = r; g.beginPath(); g.moveTo(-5, 0); g.lineTo(-26, h * 0.7); g.lineTo(26, h * 0.7); g.lineTo(5, 0); g.fill(); g.restore(); } });
const groundT = (rep: [number, number]) => ctex('gateground', 512, 512, (g, w, h) => { g.fillStyle = '#6f6a8e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1200; i++) { const d = rnd(i) > 0.5; g.fillStyle = `rgba(${d ? '40,36,70' : '170,160,200'},${0.05 + rnd(i + 5) * 0.1})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 3) * 14, 1 + rnd(i + 4) * 4, rnd(i) * 3, 0, 7); g.fill(); } }, rep);
const pathT = (rep: [number, number]) => ctex('gatepath', 256, 256, (g, w, h) => { g.fillStyle = '#4e4a6c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) { const ox = (y % 2) * 42; g.fillStyle = shade('#a9a2c0', 0.8 + rnd(x * 7 + y * 3) * 0.32); for (const dx of [0, 256]) { g.beginPath(); g.roundRect(x * 85.3 + 4 - ox + dx, y * 64 + 4, 77, 56, 9); g.fill(); } } }, rep);
const poolT = () => ctex('gatepool', 128, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,214,140,0.95)'); q.addColorStop(0.5, 'rgba(255,190,110,0.5)'); q.addColorStop(1, 'rgba(255,180,100,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  const e = g.createLinearGradient(0, 0, w, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.35, 'rgba(0,0,0,0)'); e.addColorStop(0.65, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = e; g.fillRect(0, 0, w, h); });
const DkOlive: React.FC<{p: V3; s?: number; f: number; i: number}> = ({p, s = 1, f, i}) => <group position={p} scale={s}>
  <ICyl p={[0, 0.9, 0]} r0={0.26} r1={0.15} h={1.8} c="#4a4058" seg={7} />
  {[[0, 2.5, 0, 1.25], [-0.95, 2.15, 0.3, 0.85], [1.0, 2.2, -0.2, 0.9], [0.2, 3.1, 0.1, 0.8]].map(([a, b, c, r], j) => <group key={j} position={[a + Math.sin(f * 0.03 + j + i) * 0.035, b, c]}><mesh scale={[r, r * 0.74, r]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color={j % 2 ? '#4c6a5c' : '#3f5c52'} roughness={1} flatShading /></mesh><mesh material={INK} scale={[r * 1.03, r * 0.77, r * 1.03]}><sphereGeometry args={[1, 10, 8]} /></mesh></group>)}</group>;
export const Gate: React.FC<{f: number; lf: number; o?: ScrO}> = ({f, lf, o = {}}) => {
  const gl = gk(o.gl, lf, 1) as number, GZ = -10.5, PY = 1.2, HW = 1.45, OH = 5.3; // wall front face z = GZ + 0.8; opening from the platform (y 1.2) up 5.3 m with a round top
  const wallG = useMemo(() => { const sh = new THREE.Shape(); sh.moveTo(-44, 0); sh.lineTo(44, 0); sh.lineTo(44, 10.2); sh.lineTo(-44, 10.2); sh.closePath();
    const hl = new THREE.Path(); hl.moveTo(-HW, PY); hl.lineTo(HW, PY); hl.lineTo(HW, PY + OH - HW); hl.absarc(0, PY + OH - HW, HW, 0, Math.PI, false); hl.lineTo(-HW, PY); sh.holes.push(hl);
    return new THREE.ExtrudeGeometry(sh, {depth: 1.6, bevelEnabled: false, curveSegments: 20}); }, []);
  const wallM = T.bigAshlar('#b9b0cc', [1 / 7, 1 / 3.4]), pl = 0.85 + 0.15 * Math.sin(f * 0.05);
  return <>
    <mesh><sphereGeometry args={[210, 24, 16]} /><meshBasicMaterial side={THREE.BackSide} fog={false} toneMapped={false} map={skyT('gate', [[0, '#101a52'], [0.3, '#2a2f7c'], [0.44, '#6a4f98'], [0.5, '#e08a7c'], [0.53, '#f6b078'], [0.6, '#7a6a8e'], [1, '#4a4468']])} /></mesh>
    {Array.from({length: 40}).map((_, i) => <sprite key={'st' + i} position={[-150 + rnd(i + 500) * 300, 60 + rnd(i + 530) * 110, (i % 2 ? -1 : 1) * (120 + rnd(i) * 40)]} scale={[1.4 + rnd(i) * 1.6, 1.4 + rnd(i) * 1.6, 1]}><spriteMaterial map={glow()} color="#eef2ff" transparent opacity={0.35 + 0.35 * Math.abs(Math.sin(f * 0.05 + i))} depthWrite={false} fog={false} toneMapped={false} /></sprite>)}
    {[[-90, -130, 70, 22], [60, -140, 90, 26], [0, -160, 140, 18], [-80, 120, 80, 20], [70, 130, 90, 24], [0, 150, 150, 16], [-30, 96, 50, 12]].map(([x, z, w, h], i) => <mesh key={'gh' + i} position={[x, -h * 0.3, z]} scale={[w, h, w * 0.5]}><sphereGeometry args={[1, 18, 10]} /><meshBasicMaterial color={['#3a3a78', '#44428a', '#4e4a94'][i % 3]} fog={false} /></mesh>)}
    {/* ground, the paved path, the steps up to the threshold */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 10]} receiveShadow><planeGeometry args={[200, 120]} /><meshStandardMaterial map={groundT([40, 24])} roughness={1} emissive="#2a2848" emissiveIntensity={0.5} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 14]} receiveShadow><planeGeometry args={[3.0, 40]} /><meshStandardMaterial map={pathT([2, 22])} color="#b4aed0" roughness={1} emissive="#2a2650" emissiveIntensity={0.5} /></mesh>
    {[0, 1, 2, 3, 4, 5].map((i) => <IB key={'sp' + i} p={[0, (i + 1) * 0.1, -5 - i * 0.5 - (3 - i * 0.5) / 2]} s={[4.6, (i + 1) * 0.2, 3 - i * 0.5]} c="#8e87b0" map={T.ashlar('#bdb5d0', [2, 1])} ink={0.03} e="#2a2650" ei={0.5} />)}
    <IB p={[0, PY / 2, -8.85]} s={[6.4, PY, 1.7]} c="#8e87b0" map={T.ashlar('#bdb5d0', [2, 1])} ink={0.03} e="#2a2650" ei={0.5} />
    {/* low walls beside the path, rocks, old olive trees */}
    {[-1, 1].map((sd) => Array.from({length: 22}).map((_, i) => { const z = -3.6 + i * 1.0; return <group key={sd + '_' + i} position={[sd * (2.05 + (rnd(i + sd) - 0.5) * 0.1), 0.2 + (i % 2) * 0.04, z]} rotation={[0, i * 1.7, 0]} scale={[0.34, 0.27 + rnd(i * 3) * 0.1, 0.5]}>
      <mesh castShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color={['#9a94b4', '#8c86a8', '#a8a2c0'][i % 3]} roughness={1} flatShading emissive="#2e2a50" emissiveIntensity={0.5} /></mesh><mesh material={INK} scale={1.05}><dodecahedronGeometry args={[1, 1]} /></mesh></group>; }))}
    {[[-5.6, 2.5, 1.2], [5.2, -1.5, 1.1], [-7.5, -5.5, 1.3], [7.4, 6.5, 1.2], [-4.6, 10, 1.0], [4.8, 13.5, 1.15], [9.5, -6, 1.3], [-10, 5, 1.2]].map(([x, z, s], i) => <DkOlive key={'ol' + i} p={[x, 0, z]} s={s} f={f} i={i} />)}
    {[[-3.6, -2.2, 0.6], [3.4, 3.8, 0.5], [-3.2, 7.2, 0.45], [3.8, -4.2, 0.7], [-6.4, -1, 0.8], [6.2, 2.6, 0.6]].map(([x, z, k], i) => <group key={'rk' + i} position={[x, 0.2 * k, z]} rotation={[0, i * 1.3, 0]} scale={[0.9 * k, 0.5 * k, 0.7 * k]}><mesh castShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#8f89ac" roughness={1} flatShading emissive="#2e2a50" emissiveIntensity={0.5} /></mesh><mesh material={INK} scale={1.04}><dodecahedronGeometry args={[1, 1]} /></mesh></group>)}
    {/* the wall with its arched opening, the towers, the battlements */}
    <mesh geometry={wallG} position={[0, 0, GZ - 0.8]} castShadow receiveShadow><meshStandardMaterial map={wallM} color="#8f88b8" roughness={1} emissive="#232050" emissiveIntensity={0.5} /></mesh>
    {Array.from({length: 13}).map((_, i) => { const a = Math.PI * i / 12, cx = Math.cos(a) * (HW + 0.24), cy = PY + OH - HW + Math.sin(a) * (HW + 0.24); return <group key={'vs' + i} position={[cx, cy, GZ + 0.84]} rotation={[0, 0, a - Math.PI / 2]}><IB p={[0, 0, 0]} s={[0.36, 0.5, 0.16]} c={i === 6 ? '#b0a8cc' : i % 2 ? '#9a92b8' : '#8c84ac'} ink={0.03} e="#4a3a50" ei={0.4 + gl * 0.25} /></group>; })}
    {[-1, 1].map((sd) => <group key={'jm' + sd}>{[0, 1, 2, 3, 4, 5].map((i) => <IB key={i} p={[sd * (HW + 0.24), PY + 0.32 + i * 0.64, GZ + 0.84]} s={[0.5, 0.6, 0.16]} c={i % 2 ? '#9a92b8' : '#8c84ac'} ink={0.03} e="#4a3a50" ei={0.4 + gl * 0.25} />)}
      <IB p={[sd * 6.2, 6.4, GZ + 0.3]} s={[3.6, 12.8, 3.2]} c="#8a83b2" map={T.bigAshlar('#b9b0cc', [1, 3])} ink={0.05} e="#232050" ei={0.5} />
      {[-1.3, 0, 1.3].map((x) => <IB key={x} p={[sd * 6.2 + x, 13.2, GZ + 1.6]} s={[0.8, 0.9, 0.6]} c="#7f78a6" ink={0.04} e="#232050" ei={0.5} />)}</group>)}
    {Array.from({length: 24}).map((_, i) => { const x = -27.6 + i * 2.4; return Math.abs(Math.abs(x) - 6.2) < 2.2 ? null : <IB key={'cr' + i} p={[x, 10.65, GZ + 0.3]} s={[1.3, 0.9, 1.0]} c="#7f78a6" ink={0.04} e="#232050" ei={0.5} />; })}
    {/* the light that fills the gateway: plain light, nothing and nobody in it */}
    <mesh position={[0, PY + OH / 2, GZ - 0.1]}><planeGeometry args={[2 * HW + 0.1, OH + 0.1]} /><meshBasicMaterial map={gateLightT()} color={shade('#ffffff', 0.55 + 0.4 * gl)} toneMapped={false} fog={false} /></mesh>
    <sprite position={[0, PY + OH * 0.55, GZ + 1.2]} scale={[9 * pl, 12 * pl, 1]}><spriteMaterial map={glow()} color="#ffb860" transparent opacity={0.16 * gl * (o.out ? 0.3 : 1)} depthWrite={false} toneMapped={false} fog={false} blending={THREE.AdditiveBlending} /></sprite>
    <sprite position={[0, PY + OH * 0.55, GZ + 1.4]} scale={[24, 26, 1]}><spriteMaterial map={glow()} color="#ff9a58" transparent opacity={0.2 * gl * (o.out ? 0.3 : 1)} depthWrite={false} toneMapped={false} fog={false} blending={THREE.AdditiveBlending} /></sprite>
    {o.out && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, -0.6]} scale={[0.5, 2.6, 1]}><circleGeometry args={[1, 24]} /><meshBasicMaterial map={glow()} color="#1a1030" transparent opacity={0.6} depthWrite={false} /></mesh>}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, PY + 0.02, -8.9]}><planeGeometry args={[3.0, 1.7]} /><meshBasicMaterial color="#ffb868" transparent opacity={0.22 * gl} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, Math.PI]} position={[0, 0.03, 2.6]}><planeGeometry args={[5.4, 18]} /><meshBasicMaterial map={poolT()} transparent opacity={0.62 * gl * pl} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></mesh>
    {[-0.5, -0.25, 0, 0.25, 0.5].map((a, i) => <mesh key={'ry' + i} position={[Math.sin(a) * 4.6, PY + 2.4, GZ + 1.0 + Math.cos(a) * 4.6]} rotation={[-1.25, 0, -a * 0.9]}><planeGeometry args={[1.0 + (i % 2) * 0.5, 10.5]} /><meshBasicMaterial map={shaftT()} color="#ffd596" transparent opacity={(0.1 + 0.04 * Math.sin(f * 0.06 + i * 1.7)) * gl} depthWrite={false} toneMapped={false} fog={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>)}
    {Array.from({length: 46}).map((_, i) => { const t = (rnd(i + 7) + f * 0.003 * (0.5 + rnd(i))) % 1; return <sprite key={'gm' + i} position={[(rnd(i) - 0.5) * (2.2 + t * 4), PY + 0.3 + rnd(i + 3) * 4.6 - t * 1.2 + Math.sin(f * 0.04 + i) * 0.1, GZ + 0.9 + t * 13]} scale={[0.04 + rnd(i + 5) * 0.04, 0.04 + rnd(i + 5) * 0.04, 1]}><spriteMaterial map={dot()} color="#ffe6b0" transparent opacity={0.75 * (1 - t) * gl} depthWrite={false} toneMapped={false} fog={false} /></sprite>; })}
    <pointLight position={[0, PY + 2.6, -6.2]} color="#ffb060" intensity={20 * gl} distance={22} decay={1.4} />
    <pointLight position={[0, 2.2, -1.5]} color="#ffb868" intensity={7 * gl} distance={14} decay={1.5} />
  </>;
};

// ---------- soft foreground shapes fixed to the camera (out of focus: drawn blurred) ----------
const fgT = (kind: string) => ctex('fg' + kind, 256, 256, (g) => { g.clearRect(0, 0, 256, 256); g.filter = 'blur(5px)';
  if (kind === 'olive') { g.strokeStyle = '#3a3020'; g.lineWidth = 6; g.beginPath(); g.moveTo(10, 30); g.quadraticCurveTo(120, 60, 240, 170); g.stroke();
    for (let i = 0; i < 16; i++) { const t = i / 15, x = 20 + t * 210, y = 36 + t * t * 120, a = (i % 2 ? 1 : -1) * 0.9 + 0.4; g.fillStyle = i % 3 ? '#4e6a34' : '#6f8a4a'; g.beginPath(); g.ellipse(x + Math.cos(a) * 20, y + Math.sin(a) * 20, 30, 9, a, 0, 7); g.fill(); } }
  else if (kind === 'grass') { for (let i = 0; i < 26; i++) { const x = 8 + i * 9.6, hgt = 90 + rnd(i) * 130; g.fillStyle = i % 3 ? '#3f7030' : '#5c8e3c'; g.beginPath(); g.moveTo(x - 7, 256); g.quadraticCurveTo(x + (rnd(i + 2) - 0.5) * 30, 256 - hgt * 0.6, x + (rnd(i + 3) - 0.5) * 50, 256 - hgt); g.quadraticCurveTo(x + 6, 256 - hgt * 0.5, x + 8, 256); g.fill(); }
    for (let i = 0; i < 5; i++) { g.fillStyle = ['#e23a2a', '#f4cf3a', '#fbf6ee'][i % 3]; g.beginPath(); g.arc(30 + i * 48, 150 + rnd(i) * 50, 9, 0, 7); g.fill(); } }
  else if (kind === 'lamp') { g.strokeStyle = '#2a1c12'; g.lineWidth = 4; for (const dx of [-16, 0, 16]) { g.beginPath(); g.moveTo(128 + dx * 0.3, 0); g.lineTo(128 + dx * 2, 150); g.stroke(); }
    g.fillStyle = '#8a5e24'; g.beginPath(); g.ellipse(128, 168, 62, 30, 0, 0, Math.PI); g.fill(); g.fillStyle = '#c8923c'; g.fillRect(64, 158, 128, 12); g.fillStyle = '#ffb040'; g.beginPath(); g.ellipse(128, 136, 12, 26, 0, 0, 7); g.fill(); g.fillStyle = '#fff0c0'; g.beginPath(); g.ellipse(128, 142, 6, 14, 0, 0, 7); g.fill(); }
  else if (kind === 'col') { const q = g.createLinearGradient(40, 0, 216, 0); q.addColorStop(0, '#6a5a48'); q.addColorStop(0.4, '#b8a482'); q.addColorStop(1, '#4a3c34'); g.fillStyle = q; g.fillRect(60, -20, 136, 300); }
  else { g.fillStyle = '#3a3050'; g.fillRect(-20, -20, 300, 300); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(52, 300); g.lineTo(52, 120); g.arc(128, 120, 76, Math.PI, 0); g.lineTo(204, 300); g.fill(); g.globalCompositeOperation = 'source-over'; }
  g.filter = 'none'; });
// [texture, right, up, distance, size, sway]
const FGS: Record<string, [number, number, number, number, number][]> = {olive: [[-0.2, 0.36, 1.3, 0.62, 1], [0.24, 0.4, 1.7, 0.6, -1]], grass: [[-0.2, -0.47, 1.2, 0.5, 1], [0.22, -0.49, 1.5, 0.56, -1]], lamp: [[0.2, 0.3, 1.5, 0.5, 1]], col: [[-0.33, 0, 1.4, 1.5, 0]], arch: [[0, 0.0, 2.4, 0.615, 0]]};
export const ScrProps: React.FC<{o: ScrO; f: number; lf: number}> = ({o, f}) => { const {camera} = useThree(); if (!o.fg) return null;
  const fw = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  const fov = (camera as THREE.PerspectiveCamera).fov ?? 40, kf2 = Math.tan(fov * Math.PI / 360) / Math.tan(20 * Math.PI / 180);
  return <>{o.fg.flatMap((kind) => (FGS[kind] ?? []).map(([r, u, d, sz, sw], i) => { const sx = r * d * kf2 * 2 + Math.sin(f * 0.035 + i * 2) * 0.012 * sw, sy = u * d * kf2 * 2 + Math.sin(f * 0.05 + i) * 0.008 * Math.abs(sw);
    const p = camera.position.clone().addScaledVector(fw, d).addScaledVector(rt, sx).addScaledVector(up, sy), flip = kind !== 'arch' && kind !== 'col' && sw < 0 ? -1 : 1;
    return <mesh key={kind + i} position={[p.x, p.y, p.z]} quaternion={camera.quaternion} scale={[sz * d * kf2 * flip, sz * d * kf2 * (kind === 'col' ? 2.6 : kind === 'arch' ? 1.6 : 1), 1]} renderOrder={20}><planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={fgT(kind)} transparent opacity={kind === 'lamp' ? 0.95 : 0.9} depthWrite={false} depthTest={false} fog={false} toneMapped={kind !== 'lamp'} /></mesh>; }))}</>;
};
