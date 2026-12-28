// RC world (upgrade sprint, 26 Dec 2026): inked, painted 3D sets for the card actors, built from what first-century
// Jerusalem looked like: pale limestone ("Jerusalem stone") houses of two storeys with flat roofs and parapets (Deut 22:8),
// outside stairs, small high windows, wooden doors and arches; stepped, narrow streets; Herod's Temple on its platform with
// the huge margined ashlar retaining walls, a white and gold facade and colonnades; the wealthy Upper City with courtyard
// mansions (columns, mosaic floors, red and ochre fresco panels like the Herodian Quarter finds); Passover at full moon;
// clay oil lamps and charcoal braziers. Every solid gets a black ink outline (inverted hull) like a drawn cartoon.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {hillY} from './hill';

type V3 = [number, number, number];
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const TC: Record<string, THREE.Texture> = {};
const canvasTex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  const k = key + rep.join('x'); if (TC[k]) return TC[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TC[k] = t; return t;
};
const shade = (hex: string, k: number) => { const c = new THREE.Color(hex).multiplyScalar(k); return '#' + c.getHexString(); };
// Herodian margined ashlars: big blocks with a sunken margin and a raised boss
const ashlarDraw = (base: string, big = false) => (g: CanvasRenderingContext2D, w: number, h: number) => {
  g.fillStyle = shade(base, 0.62); g.fillRect(0, 0, w, h);
  const rows = big ? 4 : 6; const rh = h / rows; let s = big ? 3 : 1;
  for (let r = 0; r < rows; r++) { let x = -(rnd(r + s) * 120); while (x < w) { const bw = (big ? 220 : 120) + rnd(x + r * 13 + s) * (big ? 160 : 90); const k = 0.9 + rnd(x * 0.3 + r) * 0.2;
      g.fillStyle = shade(base, k * 0.92); g.fillRect(x + 3, r * rh + 3, bw - 6, rh - 6);
      g.fillStyle = shade(base, k); g.fillRect(x + (big ? 16 : 9), r * rh + (big ? 14 : 8), bw - (big ? 32 : 18), rh - (big ? 28 : 16));
      for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(0,0,0,${0.04 + rnd(i + x + r) * 0.05})`; g.fillRect(x + rnd(i * 3 + x) * bw, r * rh + rnd(i * 7 + r) * rh, 2 + rnd(i) * 6, 2 + rnd(i * 5) * 5); }
      x += bw; } }
  const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, 'rgba(255,255,255,0.05)'); grd.addColorStop(1, 'rgba(60,40,20,0.18)'); g.fillStyle = grd; g.fillRect(0, 0, w, h);
};
const plasterDraw = (base: string) => (g: CanvasRenderingContext2D, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const x = rnd(i) * w, y = rnd(i * 3) * h, r = 20 + rnd(i * 5) * 80, gr = g.createRadialGradient(x, y, 0, x, y, r), k = 0.85 + rnd(i * 7) * 0.25;
    gr.addColorStop(0, shade(base, k) + '66'); gr.addColorStop(1, shade(base, k) + '00'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(40,24,12,0.12)'; g.lineWidth = 1.5; g.beginPath(); const x = rnd(i * 11) * w, y = rnd(i * 13) * h; g.moveTo(x, y); g.lineTo(x + (rnd(i) - 0.5) * 40, y + rnd(i * 2) * 50); g.stroke(); }
};
const frescoDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { // red and ochre panels with a dado, like the Upper City mansions
  g.fillStyle = '#efe0c0'; g.fillRect(0, 0, w, h); const pw = w / 3;
  for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? '#a8382a' : '#c8902e'; g.fillRect(i * pw + 14, h * 0.18, pw - 28, h * 0.5); g.strokeStyle = '#2a1a10'; g.lineWidth = 6; g.strokeRect(i * pw + 14, h * 0.18, pw - 28, h * 0.5);
    g.strokeStyle = '#efe0c0'; g.lineWidth = 3; g.strokeRect(i * pw + 30, h * 0.18 + 16, pw - 60, h * 0.5 - 32); }
  g.fillStyle = '#5a2a1e'; g.fillRect(0, h * 0.74, w, h * 0.26); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#7a3a24' : '#8a6a3a'; g.fillRect(i * w / 12 + 6, h * 0.78, w / 12 - 12, h * 0.18); }
  g.fillStyle = '#2a1a10'; g.fillRect(0, h * 0.72, w, 8);
};
const mosaicDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { // black, white and red tesserae with a rosette, Herodian style
  g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, w, h); const t = 8;
  for (let y = 0; y < h; y += t) for (let x = 0; x < w; x += t) { const k = 0.9 + rnd(x * 7 + y) * 0.15; g.fillStyle = shade('#e8dcc4', k); g.fillRect(x + 0.5, y + 0.5, t - 1, t - 1); }
  g.strokeStyle = '#2a2420'; g.lineWidth = 14; g.strokeRect(24, 24, w - 48, h - 48); g.strokeStyle = '#a8382a'; g.lineWidth = 8; g.strokeRect(48, 48, w - 96, h - 96);
  g.save(); g.translate(w / 2, h / 2); for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.ellipse(0, 60, 22, 60, 0, 0, Math.PI * 2); g.fillStyle = i % 2 ? '#2a2420' : '#a8382a'; g.fill(); } g.restore();
};
const woodDraw = (base: string) => (g: CanvasRenderingContext2D, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h); const n = 6;
  for (let i = 0; i < n; i++) { g.fillStyle = shade(base, 0.85 + rnd(i) * 0.3); g.fillRect(i * w / n + 2, 0, w / n - 4, h);
    for (let k = 0; k < 18; k++) { g.strokeStyle = 'rgba(30,15,5,0.22)'; g.lineWidth = 1.5; g.beginPath(); const x = i * w / n + rnd(i * 31 + k) * w / n; g.moveTo(x, 0); g.bezierCurveTo(x + 6, h * 0.3, x - 6, h * 0.6, x + 3, h); g.stroke(); } }
};
const cobbleDraw = (base: string) => (g: CanvasRenderingContext2D, w: number, h: number) => {
  g.fillStyle = shade(base, 0.55); g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 64) for (let x = (y / 64) % 2 ? -50 : 0; x < w; x += 100) { g.fillStyle = shade(base, 0.85 + rnd(x + y) * 0.3); g.beginPath(); g.roundRect(x + 5, y + 5, 90, 54, 12); g.fill(); }
};
export const T = {
  ashlar: (c = '#e2cfa4', rep: [number, number] = [1, 1]) => canvasTex('ash' + c, 1024, 512, ashlarDraw(c), rep),
  bigAshlar: (c = '#d8c49a', rep: [number, number] = [1, 1]) => canvasTex('bash' + c, 1024, 512, ashlarDraw(c, true), rep),
  plaster: (c = '#e6d4b0', rep: [number, number] = [1, 1]) => canvasTex('pl' + c, 512, 512, plasterDraw(c), rep),
  fresco: (rep: [number, number] = [1, 1]) => canvasTex('fresco', 1024, 512, frescoDraw, rep),
  mosaic: (rep: [number, number] = [1, 1]) => canvasTex('mosaic', 512, 512, mosaicDraw, rep),
  wood: (c = '#7a5232', rep: [number, number] = [1, 1]) => canvasTex('wd' + c, 512, 512, woodDraw(c), rep),
  cobble: (c = '#c8b48c', rep: [number, number] = [1, 1]) => canvasTex('cb' + c, 512, 512, cobbleDraw(c), rep),
};
const INK = new THREE.MeshBasicMaterial({color: '#160e08', side: THREE.BackSide});
// inked box: a toon-lit box plus a slightly larger black back-face shell
export const IB: React.FC<{p: V3; s: V3; c?: string; map?: THREE.Texture; r?: number; ink?: number; e?: string; ei?: number}> = ({p, s, c = '#ffffff', map, r = 0, ink = 0.035, e, ei}) => <group position={p} rotation={[0, r, 0]}>
  <mesh castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} map={map} roughness={0.92} emissive={e ?? '#000'} emissiveIntensity={ei ?? 0} /></mesh>
  {ink > 0 && <mesh material={INK}><boxGeometry args={[s[0] + ink, s[1] + ink, s[2] + ink]} /></mesh>}
</group>;
export const ICyl: React.FC<{p: V3; r0: number; r1?: number; h: number; c?: string; map?: THREE.Texture; seg?: number; ink?: number}> = ({p, r0, r1, h, c = '#fff', map, seg = 16, ink = 0.03}) => <group position={p}>
  <mesh castShadow receiveShadow><cylinderGeometry args={[r1 ?? r0, r0, h, seg]} /><meshStandardMaterial color={c} map={map} roughness={0.9} /></mesh>
  {ink > 0 && <mesh material={INK}><cylinderGeometry args={[(r1 ?? r0) + ink / 2, r0 + ink / 2, h + ink, seg]} /></mesh>}
</group>;
// ---------- fire: layered flickering flame tongues, glow, rising embers and a flickering warm point light ----------
const drawFlame = (g: CanvasRenderingContext2D, f: number, seed: number) => {
  const W = 256, H = 384; g.clearRect(0, 0, W, H);
  const tongue = (cx: number, base: number, w: number, h: number, ph: number, c: string) => {
    const sway = Math.sin(f * 0.21 + ph) * w * 0.35 + Math.sin(f * 0.53 + ph * 2) * w * 0.15, hh = h * (0.86 + 0.14 * Math.sin(f * 0.37 + ph * 3));
    g.beginPath(); g.moveTo(cx - w, base); g.bezierCurveTo(cx - w * 1.05, base - hh * 0.45, cx - w * 0.2 + sway * 0.5, base - hh * 0.7, cx + sway, base - hh);
    g.bezierCurveTo(cx + w * 0.25 + sway * 0.5, base - hh * 0.68, cx + w * 1.05, base - hh * 0.45, cx + w, base); g.quadraticCurveTo(cx, base + w * 0.5, cx - w, base); g.closePath(); g.fillStyle = c; g.fill(); };
  const base = H - 40;
  tongue(W / 2 - 34, base, 34, 170, seed + 1, '#ff5a14'); tongue(W / 2 + 36, base, 32, 160, seed + 2.2, '#ff5a14');
  tongue(W / 2, base, 64, 300, seed, '#ff7a1a'); tongue(W / 2 + 4, base, 46, 230, seed + 0.7, '#ffb02a'); tongue(W / 2 + 2, base + 4, 28, 140, seed + 1.4, '#fff0b0');
};
export const Fire: React.FC<{p: V3; f: number; s?: number; light?: number; seed?: number}> = ({p, f, s = 1, light = 1, seed = 0}) => {
  const {camera} = useThree();
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = 256; c.height = 384; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; }, [cv]);
  drawFlame(cv.getContext('2d')!, f, seed); tex.needsUpdate = true;
  const yaw = Math.atan2(camera.position.x - p[0], camera.position.z - p[2]);
  const fl = 1 + 0.14 * Math.sin(f * 0.53 + seed) + 0.09 * Math.sin(f * 1.31 + seed * 2) + 0.06 * Math.sin(f * 2.7 + seed);
  return <group position={p} scale={s}>
    <mesh position={[0, 0.42, 0]} rotation={[0, yaw, 0]}><planeGeometry args={[0.6, 0.9]} /><meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} /></mesh>
    {[0.32, 0.6, 1.0].map((r, i) => <mesh key={'g' + i} position={[0, 0.32, 0]}><sphereGeometry args={[r * fl, 14, 10]} /><meshBasicMaterial color="#ff8a30" transparent opacity={[0.16, 0.07, 0.03][i]} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>)}
    {Array.from({length: 12}).map((_, i) => { const t = ((f + i * 11 + seed * 7) % 54) / 54; return <mesh key={'e' + i} position={[Math.sin(i * 2.3 + f * 0.05) * 0.22 * t, 0.35 + t * 1.5, Math.cos(i * 1.7) * 0.18 * t]}>
      <sphereGeometry args={[0.014, 6, 4]} /><meshBasicMaterial color="#ffc060" transparent opacity={1 - t} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>; })}
    <pointLight position={[0, 0.6, 0]} color="#ff9a48" intensity={22 * light * fl} distance={9} decay={1.6} castShadow={false} />
  </group>;
};
// clay oil lamp (Herodian, wheel-made with a spout) with a small flame
export const Lamp: React.FC<{p: V3; f: number; light?: number; seed?: number}> = ({p, f, light = 1, seed = 0}) => { const fl = 1 + 0.12 * Math.sin(f * 0.9 + seed) + 0.08 * Math.sin(f * 2.1 + seed);
  return <group position={p}>
    <mesh castShadow scale={[1, 0.45, 0.8]}><sphereGeometry args={[0.09, 14, 10]} /><meshStandardMaterial color="#b0703e" roughness={0.8} /></mesh>
    <mesh position={[0.1, 0.01, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.03, 0.08, 8]} /><meshStandardMaterial color="#a0643a" /></mesh>
    <mesh position={[0.15, 0.06 * fl, 0]} scale={[0.6, fl, 0.6]}><coneGeometry args={[0.025, 0.1, 6]} /><meshBasicMaterial color="#ffd88a" toneMapped={false} /></mesh>
    <mesh position={[0.15, 0.06, 0]}><sphereGeometry args={[0.09 * fl, 10, 8]} /><meshBasicMaterial color="#ffa850" transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
    <pointLight position={[0.15, 0.15, 0]} color="#ffb060" intensity={4.2 * light * fl} distance={5} decay={1.7} />
  </group>; };
// iron brazier on three legs with a charcoal fire
export const Brazier: React.FC<{p: V3; f: number; seed?: number}> = ({p, f, seed = 0}) => <group position={p}>
  {[0, 1, 2].map((i) => <mesh key={i} position={[Math.cos(i * 2.09) * 0.22, 0.4, Math.sin(i * 2.09) * 0.22]} rotation={[Math.sin(i * 2.09) * 0.2, 0, -Math.cos(i * 2.09) * 0.2]}><cylinderGeometry args={[0.025, 0.025, 0.85, 6]} /><meshStandardMaterial color="#2a2420" metalness={0.6} roughness={0.5} /></mesh>)}
  <ICyl p={[0, 0.86, 0]} r0={0.22} r1={0.36} h={0.2} c="#3a2e26" />
  <mesh position={[0, 0.95, 0]}><cylinderGeometry args={[0.33, 0.33, 0.04, 16]} /><meshBasicMaterial color="#ff5a1a" toneMapped={false} /></mesh>
  <Fire p={[0, 0.95, 0]} f={f} s={0.9} seed={seed} />
</group>;
// thirty silver coins poured out of a leather pouch onto the table: each coin is released at t0 + i*dt (frames), falls with gravity,
// spins, bounces once, slides into the heap and lies flat; mirror-like silver with a warm environment reflection and star sparkles
const ENV: {t?: THREE.Texture} = {};
const envTex = () => { if (ENV.t) return ENV.t; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#3a2a40'); gr.addColorStop(0.45, '#c8a080'); gr.addColorStop(0.55, '#6a4030'); gr.addColorStop(1, '#2a1810'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (const [x, y, r, col] of [[120, 90, 40, '#fff0c8'], [330, 100, 26, '#ffd090'], [430, 70, 18, '#ffffff'], [60, 120, 14, '#ffe0b0']] as [number, number, number, string][]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; ENV.t = t; return t; };
const starTex = () => { const k = 'star'; if (TC[k]) return TC[k]; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.15, 'rgba(255,250,230,0.8)'); q.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(255,255,255,0.95)'; for (const r of [0, Math.PI / 2]) { g.save(); g.translate(64, 64); g.rotate(r); g.beginPath(); g.moveTo(-62, 0); g.quadraticCurveTo(0, -4, 62, 0); g.quadraticCurveTo(0, 4, -62, 0); g.fill(); g.restore(); }
  const t = new THREE.CanvasTexture(c); TC[k] = t; return t; };
export const Coins: React.FC<{p: V3; n: number; f: number; t0?: number; dt?: number; lf?: number; pour?: V3}> = ({p, f, t0, dt = 2.6, lf, pour = [0.22, 0.42, -0.05]}) => {
  const {camera} = useThree();
  const L = lf ?? f, start = t0 ?? 0;
  const heap = useMemo(() => Array.from({length: 30}).map((_, i) => { const r = 0.02 + Math.sqrt(i / 30) * 0.13, a = i * 2.39996; return [Math.cos(a) * r, 0.004 + (i < 8 ? 0.008 : 0) + (i < 3 ? 0.008 : 0), Math.sin(a) * r * 0.85] as V3; }), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#e8ecf4', metalness: 1, roughness: 0.42, envMap: envTex(), envMapIntensity: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color('#3a3a40')}), []);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({color: '#9aa0ac', metalness: 1, roughness: 0.3, envMap: envTex(), envMapIntensity: 1.2}), []);
  const yawS = Math.atan2(camera.position.x - p[0], camera.position.z - p[2]);
  const released = Math.max(0, Math.min(30, Math.floor((L - start) / dt) + 1));
  const shake = released > 0 && released < 30 ? Math.sin(L * 1.7) * 0.05 : 0;
  return <group position={p}>
    {/* the pouch, tipped over the table while the coins pour */}
    <group position={[pour[0] + 0.03, pour[1] + 0.06, pour[2]]} rotation={[0, 0, (released > 0 ? (released < 30 ? 2.1 : 1.6) : 0.4) + shake]}>
      <mesh castShadow scale={[1, 1.15, 0.9]}><sphereGeometry args={[0.07, 18, 14]} /><meshStandardMaterial color="#7a5230" roughness={0.9} /></mesh>
      <mesh position={[0, 0.085, 0]}><cylinderGeometry args={[0.025, 0.04, 0.05, 12]} /><meshStandardMaterial color="#6a4528" roughness={0.9} /></mesh>
      <mesh position={[0, 0.07, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.035, 0.006, 6, 18]} /><meshStandardMaterial color="#d8b060" metalness={0.5} roughness={0.4} /></mesh>
      <mesh material={INK} scale={[1.07, 1.22, 0.97]}><sphereGeometry args={[0.07, 18, 14]} /></mesh>
    </group>
    {heap.map((q, i) => { const tr = start + i * dt; if (L < tr) return null; const age = L - tr;
      const fallT = 9, g = 2 * pour[1] / (fallT * fallT); // frames to reach the table
      let x: number, y: number, z: number, rx: number, rz: number;
      const h = hhC(i), vx = (q[0] - pour[0]) / (fallT + 6), vz = (q[2] - pour[2]) / (fallT + 6);
      if (age < fallT) { x = pour[0] + vx * age; z = pour[2] + vz * age; y = pour[1] - 0.5 * g * age * age; rx = age * (0.5 + h * 0.6); rz = age * 0.3; }
      else if (age < fallT + 6) { const k = (age - fallT) / 6, bounce = Math.sin(k * Math.PI) * 0.035 * (1 - k); x = pour[0] + vx * age; z = pour[2] + vz * age; y = q[1] + bounce; rx = (fallT * (0.5 + h * 0.6)) * (1 - k) + (h - 0.5) * 0.3 * k; rz = 0.4 * (1 - k); }
      else { const k = Math.min(1, (age - fallT - 6) / 8); x = q[0]; z = q[2]; y = q[1]; rx = (h - 0.5) * 0.06 * (1 - k * 0.5); rz = 0; }
      const spark = ((L + i * 37) % 67) < 2 && age > fallT + 6;
      return <group key={i} position={[x, y, z]}>
        <group rotation={[rx, h * 6, rz]}>
          <mesh castShadow material={mat}><cylinderGeometry args={[0.03, 0.03, 0.006, 28]} /></mesh>
          <mesh position={[0, 0.0034, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.024, 0.0265, 28]} /><meshStandardMaterial color="#6a707a" metalness={1} roughness={0.35} envMap={envTex()} side={THREE.DoubleSide} /></mesh>
          <mesh position={[0, 0.0036, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.011, 18]} /><meshStandardMaterial color="#8a909a" metalness={1} roughness={0.45} envMap={envTex()} /></mesh>
          <mesh material={edge} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.0295, 0.0028, 5, 28]} /></mesh>
        </group>
        {spark && <mesh position={[0.01, 0.012, 0.01]} rotation={[0, yawS, ((L + i) % 4) * 0.4]}><planeGeometry args={[0.09, 0.09]} /><meshBasicMaterial map={starTex()} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>}
      </group>; })}
    <pointLight position={[0.1, 0.5, 0.25]} color="#ffe6c0" intensity={0.9} distance={2.5} decay={1.4} />
  </group>;
};
const hhC = (i: number) => { const x = Math.sin(i * 57.3 + 9.1) * 43758.5453; return x - Math.floor(x); };
// ---------- a first-century house front (two storeys, flat roof with parapet, door, small windows, outside stair) ----------
export const House: React.FC<{p: V3; w?: number; h?: number; d?: number; r?: number; seed?: number; lit?: boolean; f: number; stair?: boolean}> = ({p, w = 5, h = 5.2, d = 5, r = 0, seed = 0, lit = false, f, stair = false}) => {
  const tone = ['#e6d2a8', '#dcc69a', '#e8d8b8', '#d4bc90'][seed % 4];
  return <group position={p} rotation={[0, r, 0]}>
    <IB p={[0, h / 2, 0]} s={[w, h, d]} c="#ffffff" map={T.ashlar(tone, [w / 4, h / 3])} />
    <IB p={[0, h + 0.25, 0]} s={[w + 0.12, 0.5, d + 0.12]} c={shade(tone, 0.92)} map={T.plaster(tone)} />
    <IB p={[0, h + 0.03, d / 2 + 0.1]} s={[w + 0.3, 0.12, 0.25]} c="#6a4a2c" ink={0.02} />
    <group position={[-w * 0.15, 0, d / 2 + 0.02]}>
      <IB p={[0, 1.05, 0]} s={[1.05, 2.1, 0.06]} c="#ffffff" map={T.wood('#6a4428')} ink={0.03} />
      <IB p={[0, 2.2, 0.04]} s={[1.4, 0.18, 0.14]} c="#c8b088" ink={0.02} />
      {lit && <><mesh position={[0, 1.05, 0.05]}><planeGeometry args={[0.2, 1.9]} /><meshBasicMaterial color="#ffb060" transparent opacity={0.5} toneMapped={false} /></mesh><pointLight position={[0, 1.4, 0.8]} color="#ffa050" intensity={6} distance={6} decay={1.6} /></>}
    </group>
    {[-0.3, 0.25].map((x, i) => <group key={i} position={[x * w, h * 0.72, d / 2 + 0.02]}>
      <IB p={[0, 0, 0]} s={[0.55, 0.7, 0.05]} c={lit && i === 1 ? '#ffb468' : '#1a120c'} e={lit && i === 1 ? '#ff9a40' : undefined} ei={lit && i === 1 ? 1.4 : 0} ink={0.02} />
      <IB p={[0, -0.42, 0.05]} s={[0.75, 0.1, 0.12]} c="#c8b088" ink={0.02} /></group>)}
    {stair && Array.from({length: 9}).map((_, i) => <IB key={'s' + i} p={[w / 2 + 0.45, 0.28 + i * 0.56, d / 2 - 0.4 - i * 0.48]} s={[0.9, 0.56 + i * 0.0, 0.48]} c="#ffffff" map={T.ashlar(shade(tone, 0.95))} ink={0.025} />)}
    {seed % 3 === 0 && <IB p={[w * 0.32, 2.5, d / 2 + 0.45]} s={[1.4, 0.06, 0.9]} c="#8a3a2a" ink={0.02} />}
    {seed % 2 === 0 && <group position={[w * 0.3, h + 0.65, d * 0.2]}>{[0, 1, 2].map((j) => <mesh key={j} position={[j * 0.35 - 0.35, 0, 0]} castShadow><cylinderGeometry args={[0.13, 0.16, 0.4, 10]} /><meshStandardMaterial color="#a8683a" roughness={0.8} /></mesh>)}</group>}
  </group>;
};
// ---------- Herod's Temple far away on its platform, gleaming white and gold (only for wide shots) ----------
export const Temple: React.FC<{p: V3; f: number; s?: number}> = ({p, f, s = 1}) => <group position={p} scale={s}>
  <IB p={[0, 9, 0]} s={[80, 18, 60]} c="#ffffff" map={T.bigAshlar('#d8c49a', [14, 3])} ink={0.25} e="#6a5030" ei={0.5} />
  {Array.from({length: 22}).map((_, i) => <ICyl key={'c' + i} p={[-36 + i * 3.4, 21, 28]} r0={0.5} h={6} c="#f0e8d6" ink={0.15} />)}
  <IB p={[0, 24.4, 28]} s={[78, 1.0, 4]} c="#e8dcc4" ink={0.15} />
  <IB p={[0, 31, -4]} s={[18, 26, 16]} c="#f6f2e8" ink={0.2} e="#8a7a60" ei={0.7} />
  <IB p={[0, 37, -4]} s={[34, 14, 16]} c="#f6f2e8" ink={0.2} e="#8a7a60" ei={0.7} />
  <IB p={[0, 33, 4.1]} s={[7, 16, 0.4]} c="#d8a830" e="#c88a20" ei={0.35} ink={0.12} />
  <IB p={[0, 44.4, -4]} s={[34.6, 0.8, 16.6]} c="#e8c050" e="#a87a20" ei={0.3} ink={0.12} />
  {Array.from({length: 16}).map((_, i) => <mesh key={'sp' + i} position={[-16 + i * 2.13, 45.3, 3.8]}><coneGeometry args={[0.15, 1.2, 6]} /><meshStandardMaterial color="#f0c850" metalness={0.8} roughness={0.3} emissive="#7a5a10" /></mesh>)}
  <pointLight position={[0, 30, 30]} color="#ffb860" intensity={600} distance={120} decay={1.4} />
</group>;
export const Moon: React.FC<{p: V3}> = ({p}) => <group position={p}>
  <mesh><sphereGeometry args={[6, 24, 16]} /><meshBasicMaterial color="#fff8e6" toneMapped={false} /></mesh>
  {[10, 18, 30].map((r, i) => <mesh key={i}><sphereGeometry args={[r, 20, 14]} /><meshBasicMaterial color="#c8d4ff" transparent opacity={[0.18, 0.08, 0.035][i]} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>)}
</group>;

// ---------- the sets ----------
// jstreet: a narrow stepped street of the Upper City at night (street runs along z, from z = +20 to z = -30; width 4.4 m)
export const JStreet: React.FC<{f: number}> = ({f}) => {
  const houses = useMemo(() => Array.from({length: 7}).map((_, i) => ({z: 14 - i * 6.2, hl: 4.6 + rnd(i) * 1.8, hr: 4.6 + rnd(i + 9) * 1.8})), []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, -8]}><planeGeometry args={[4.6, 60]} /><meshStandardMaterial map={T.cobble('#cdb894', [3, 36])} roughness={0.95} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -8]}><planeGeometry args={[200, 200]} /><meshStandardMaterial color="#5a4a38" /></mesh>
    {houses.map((q, i) => <React.Fragment key={i}>
      <House p={[-4.8, 0, q.z]} w={5.2} d={5.6} h={q.hl} r={Math.PI / 2} seed={i} f={f} lit={i % 2 === 0} stair={i === 2} />
      <House p={[4.8, 0, q.z - 2.5]} w={5.2} d={5.6} h={q.hr} r={-Math.PI / 2} seed={i + 3} f={f} lit={i % 3 === 1} />
    </React.Fragment>)}
    {[[ -2.05, 2.6, 9], [2.05, 2.4, 0], [-2.05, 2.5, -9], [2.05, 2.6, -18]].map(([x, y, z], i) => <group key={'lt' + i}>
      <IB p={[x, y, z]} s={[0.08, 0.08, 0.5]} c="#3a2a1e" ink={0.015} />
      <Lamp p={[x * 0.93, y - 0.08, z + 0.25]} f={f} light={2.2} seed={i * 3} /></group>)}
    {[[-1.6, 0, 5], [1.5, 0, -6], [-1.5, 0, -14]].map(([x, y, z], i) => <group key={'jar' + i} position={[x, y, z]}>
      <mesh castShadow position={[0, 0.35, 0]} scale={[1, 1.3, 1]}><sphereGeometry args={[0.26, 14, 10]} /><meshStandardMaterial color="#b0703e" roughness={0.85} /></mesh>
      <mesh castShadow position={[0.5, 0.2, 0.2]}><boxGeometry args={[0.5, 0.4, 0.5]} /><meshStandardMaterial map={T.wood('#7a5232')} /></mesh></group>)}
    <IB p={[0, 6.3, -27]} s={[4.6, 0.6, 0.8]} c="#ffffff" map={T.ashlar('#e2cfa4')} />
    <IB p={[-2.6, 3.2, -27]} s={[0.8, 6.4, 0.9]} c="#ffffff" map={T.ashlar('#e2cfa4')} /><IB p={[2.6, 3.2, -27]} s={[0.8, 6.4, 0.9]} c="#ffffff" map={T.ashlar('#e2cfa4')} />
    <Temple p={[10, -2, -78]} f={f} s={0.75} />
    <Moon p={[-30, 60, -150]} />
  </>;
};
// court: the courtyard of the high priest's mansion: columns, mosaic floor, frescoed walls, braziers, a table for the silver
export const Court: React.FC<{f: number}> = ({f}) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[16, 16]} /><meshStandardMaterial map={T.mosaic([4, 4])} roughness={0.7} /></mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}><planeGeometry args={[80, 80]} /><meshStandardMaterial color="#4a3a2a" /></mesh>
  {[[-8, 0], [8, 0]].map(([x], i) => <IB key={'w' + i} p={[x, 3, 0]} s={[0.4, 6, 16]} c="#ffffff" map={T.fresco([4, 1])} />)}
  <IB p={[0, 3, -8]} s={[16, 6, 0.4]} c="#ffffff" map={T.fresco([4, 1])} />
  {Array.from({length: 10}).map((_, i) => { const side = i < 5 ? -1 : 1, k = i % 5; return <group key={'col' + i}>
    <ICyl p={[side * 5.2, 2.2, -6 + k * 3]} r0={0.28} r1={0.24} h={4.4} c="#f2eadc" map={T.plaster('#efe6d4')} seg={18} />
    <IB p={[side * 5.2, 4.55, -6 + k * 3]} s={[0.8, 0.3, 0.8]} c="#e8dcc4" /><IB p={[side * 5.2, 0.1, -6 + k * 3]} s={[0.7, 0.2, 0.7]} c="#e8dcc4" /></group>; })}
  <IB p={[-5.2, 4.9, -0]} s={[0.9, 0.4, 13]} c="#e8dcc4" map={T.plaster('#e8dcc4')} /><IB p={[5.2, 4.9, 0]} s={[0.9, 0.4, 13]} c="#e8dcc4" map={T.plaster('#e8dcc4')} />
  <Brazier p={[-3.2, 0, -2.5]} f={f} seed={1} /><Brazier p={[3.4, 0, -3.2]} f={f} seed={4} /><Brazier p={[0.2, 0, 3.6]} f={f} seed={7} />
  <IB p={[0, 0.48, -1.2]} s={[2.2, 0.08, 1.1]} c="#ffffff" map={T.wood('#6a4428')} />
  {[[-0.95, -0.4], [0.95, -0.4], [-0.95, 0.4], [0.95, 0.4]].map(([x, z], i) => <IB key={'tl' + i} p={[x, 0.22, -1.2 + z]} s={[0.1, 0.44, 0.1]} c="#5a3a22" ink={0.02} />)}
  <group position={[0.75, 0.6, -1.25]}><mesh castShadow scale={[1, 0.8, 1]}><sphereGeometry args={[0.12, 12, 10]} /><meshStandardMaterial color="#6a4a2a" /></mesh></group>
  <Lamp p={[-0.8, 0.56, -1.0]} f={f} light={1.5} seed={2} />
  {/* doorway to the street on the open side */}
  <IB p={[0, 6.6, 8]} s={[16, 1.2, 0.5]} c="#ffffff" map={T.ashlar('#dcc69a')} />
</>;
// upper: the large furnished upper room for the Passover (Mark 14:15): low table, cushions, flat unleavened bread, cups, lamps
export const Upper: React.FC<{f: number}> = ({f}) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 12]} /><meshStandardMaterial map={T.wood('#6a4830', [4, 3])} roughness={0.9} /></mesh>
  {[[-7, 0, Math.PI / 2], [7, 0, -Math.PI / 2]].map(([x, z, r], i) => <IB key={'w' + i} p={[x, 2.6, 0]} s={[0.3, 5.2, 12]} c="#ffffff" map={T.plaster('#e8cc9a', [3, 1.5])} />)}
  <IB p={[0, 2.6, -6]} s={[14, 5.2, 0.3]} c="#ffffff" map={T.fresco([3, 1])} />
  {Array.from({length: 6}).map((_, i) => <IB key={'bm' + i} p={[-6 + i * 2.4, 5.1, 0]} s={[0.3, 0.3, 12]} c="#ffffff" map={T.wood('#5a3a22')} />)}
  {[-3.5, 3.5].map((x, i) => <group key={'win' + i} position={[x, 3.2, -5.84]}><IB p={[0, 0, 0]} s={[1.0, 1.3, 0.05]} c="#8aa8e8" e="#4a68b8" ei={0.9} ink={0.03} /><IB p={[0, 0, 0.03]} s={[0.06, 1.3, 0.05]} c="#3a2a1e" ink={0} /></group>)}
  <mesh position={[0, 5.3, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow><planeGeometry args={[14, 12]} /><meshStandardMaterial map={T.wood('#4a3020', [4, 3])} side={THREE.DoubleSide} /></mesh>
  <pointLight position={[-3.5, 3.2, -4.8]} color="#7a94ff" intensity={5} distance={7} decay={1.6} />
  <pointLight position={[0, 3.6, 1]} color="#ffb870" intensity={14} distance={14} decay={1.4} />
  {[-4.6, 4.6].map((x, i) => <group key={'tx' + i} position={[x, 3.0, -5.8]}><IB p={[0, 0, 0]} s={[1.6, 2.4, 0.04]} c={i ? '#8a2a2a' : '#2a4a7a'} ink={0.03} /><IB p={[0, 0, 0.03]} s={[1.6, 0.18, 0.05]} c="#d8b060" ink={0} /><IB p={[0, -0.9, 0.03]} s={[1.6, 0.18, 0.05]} c="#d8b060" ink={0} /></group>)}
  {[[-6.2, 3.4], [-6.2, 2.6], [6.2, -3.0]].map(([x, z], i) => <group key={'am' + i} position={[x, 0, z]}><mesh castShadow position={[0, 0.5, 0]} scale={[1, 1.6, 1]}><sphereGeometry args={[0.3, 14, 10]} /><meshStandardMaterial color="#b06a3a" roughness={0.85} /></mesh><mesh position={[0, 1.05, 0]}><cylinderGeometry args={[0.1, 0.14, 0.25, 10]} /><meshStandardMaterial color="#a0603a" /></mesh></group>)}
  {/* low U-shaped table with cushions */}
  <IB p={[0, 0.32, -1.2]} s={[4.6, 0.12, 1.2]} c="#ffffff" map={T.wood('#7a5232')} />
  {[[-2.1, 0.32], [2.1, 0.32]].map(([x], i) => <IB key={'arm' + i} p={[x, 0.32, 0.6]} s={[1.1, 0.12, 2.6]} c="#ffffff" map={T.wood('#7a5232')} />)}
  {Array.from({length: 10}).map((_, i) => { const a = i / 9; const x = -2.8 + a * 5.6; return <mesh key={'cu' + i} position={[x, 0.12, -2.25]} castShadow><boxGeometry args={[0.5, 0.24, 0.6]} /><meshStandardMaterial color={['#8a2a2a', '#2a4a7a', '#7a6a2a'][i % 3]} roughness={1} /></mesh>; })}
  {[-1.5, -0.5, 0.5, 1.5].map((x, i) => <group key={'br' + i} position={[x, 0.4, -1.1]}>
    <mesh castShadow scale={[1, 0.15, 1]}><cylinderGeometry args={[0.16, 0.16, 0.2, 18]} /><meshStandardMaterial color="#e6c890" roughness={1} /></mesh>
    <mesh position={[0.35, 0.07, 0.15]} castShadow><cylinderGeometry args={[0.05, 0.035, 0.13, 10]} /><meshStandardMaterial color="#8a5a3a" /></mesh></group>)}
  <mesh position={[0, 0.45, -1.15]}><cylinderGeometry args={[0.09, 0.07, 0.12, 14]} /><meshStandardMaterial color="#b0803e" metalness={0.4} /></mesh>
  {[[-2.4, -1.5], [0.9, -1.55], [2.4, -1.5], [-2.1, 1.4], [2.1, 1.4]].map(([x, z], i) => <Lamp key={'lp' + i} p={[x, 0.4, z]} f={f} light={0.85} seed={i * 2} />)}
  {[[-5.8, -4.8], [5.8, -4.8]].map(([x, z], i) => <group key={'st' + i} position={[x, 0, z]}><ICyl p={[0, 0.7, 0]} r0={0.06} h={1.4} c="#5a3a22" /><Lamp p={[0, 1.45, 0]} f={f} light={2.4} seed={i * 5 + 1} /></group>)}
  <IB p={[5.2, 0.6, -5.4]} s={[1.0, 1.2, 0.8]} c="#ffffff" map={T.wood('#6a4428')} />
</>;

// ---------- v4 additions (26 Dec 2026): in-world signs, the temple treasury hall, the potter's field, a coin spray ----------
// Sign: a painted board / plaque / paper with bold text (Ricks Clips puts the joke or the fact into the world as a label).
// kind: 'wood' plank, 'stone' plaque, 'paper' receipt. Billboards toward the camera unless r is given.
const signTex = (text: string, kind: string, w: number, h: number) => canvasTex('sg' + kind + text, Math.round(256 * w / h), 256, (g, W, H) => {
  const bg = kind === 'paper' ? '#f4ecd6' : kind === 'stone' ? '#e6dcc4' : kind === 'clay' ? '#c58a5c' : kind === 'gold' ? '#ffd24a' : '#9a6a3c';
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  if (kind === 'wood') { for (let y = 0; y < H; y += 9) { g.strokeStyle = 'rgba(60,34,16,0.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y + rnd(y) * 4); g.bezierCurveTo(W / 3, y + 6, W * 0.6, y - 6, W, y + rnd(y + 1) * 4); g.stroke(); } }
  if (kind === 'paper') { g.strokeStyle = 'rgba(0,0,0,0.12)'; for (let y = 40; y < H; y += 34) { g.beginPath(); g.moveTo(14, y); g.lineTo(W - 14, y); g.stroke(); } }
  g.strokeStyle = '#241726'; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10);
  const lines = text.split('\n'); const fs = Math.min(H * 0.62 / lines.length, W * 1.32 / Math.max(1, ...lines.map((l) => l.length)));
  g.font = `900 ${fs}px Poppins, Arial Black, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => { const y = H / 2 + (i - (lines.length - 1) / 2) * fs * 1.1;
    g.fillStyle = kind === 'wood' ? '#fff3dc' : kind === 'paper' ? (l.includes('FINAL') ? '#c0282a' : '#241726') : kind === 'clay' ? (l.includes('SIGNED') ? '#fff0c0' : '#3a1e10') : '#5a3a18'; g.fillText(l, W / 2, y); });
});
export const Sign: React.FC<{p: V3; w?: number; h?: number; text: string; kind?: 'wood' | 'stone' | 'paper' | 'clay' | 'gold'; r?: number; tilt?: number; spin?: number}> = ({p, w = 1.2, h = 0.4, text, kind = 'wood', r, tilt = 0, spin = 0}) => {
  const {camera} = useThree(); const yaw = r ?? Math.atan2(camera.position.x - p[0], camera.position.z - p[2]);
  const tex = signTex(text, kind, w, h);
  return <group position={p} rotation={[tilt, yaw + spin, 0]}>
    <mesh><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} toneMapped={false} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, 0, -0.012]} scale={[1.04, 1.08, 1]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#160e08" side={THREE.DoubleSide} /></mesh>
    {kind === 'wood' && <><mesh position={[-w * 0.38, -h * 0.5 - 0.5, -0.02]}><boxGeometry args={[0.07, 1.0, 0.07]} /><meshStandardMaterial color="#5a3a22" /></mesh>
      <mesh position={[w * 0.38, -h * 0.5 - 0.5, -0.02]}><boxGeometry args={[0.07, 1.0, 0.07]} /><meshStandardMaterial color="#5a3a22" /></mesh></>}
  </group>;
};
// coin spray: a thrown bag bursts at `at` (frame) from `o`, coins fly out and roll across the floor (y = 0), settling in a fan
export const CoinSpray: React.FC<{o: V3; at: number; f: number; n?: number; dir?: number}> = ({o, at, f, n = 30, dir = 0}) => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#e8ecf4', metalness: 1, roughness: 0.3, envMap: envTex(), envMapIntensity: 0.62, side: THREE.DoubleSide, emissive: new THREE.Color('#3a3a40')}), []);
  const age = f - at; if (age < 0) return null;
  return <>{Array.from({length: n}).map((_, i) => { const h = hhC(i + 3), a = dir + (h - 0.5) * 2.2, sp = 1.4 + hhC(i + 40) * 2.4, up = 0.25 + hhC(i + 80) * 0.7;
    const tt = age / 30; const tl = Math.min(tt, up * 2 / 9.8); const fly = tt < up * 2 / 9.8;
    const roll = Math.max(0, tt - tl), d = sp * tl + (sp * 0.5) * (1 - Math.exp(-roll * 2.2)) / 2.2 * 2.2;
    const x = o[0] + Math.sin(a) * d, z = o[2] + Math.cos(a) * d, y = fly ? Math.max(0.004, o[1] + up * tt - 4.9 * tt * tt) : 0.004;
    return <group key={i} position={[x, y, z]} rotation={[fly ? tt * 14 + i : Math.PI / 2 * 0 , i, fly ? tt * 9 : (roll < 0.5 ? Math.sin(roll * 20) * (0.5 - roll) : 0)]}>
      <mesh material={mat} castShadow><cylinderGeometry args={[0.05, 0.05, 0.009, 24]} /></mesh></group>; })}</>;
};
// static silver heap on a surface (for shots after the count)
export const CoinPile: React.FC<{p: V3; n?: number}> = ({p, n = 30}) => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#e8ecf4', metalness: 1, roughness: 0.3, envMap: envTex(), envMapIntensity: 0.62, emissive: new THREE.Color('#3a3a40')}), []);
  return <group position={p}>{Array.from({length: n}).map((_, i) => { const r = 0.02 + Math.sqrt(i / n) * 0.13, a = i * 2.39996;
    return <mesh key={i} material={mat} position={[Math.cos(a) * r, 0.004 + (i < 8 ? 0.008 : 0) + (i < 3 ? 0.008 : 0), Math.sin(a) * r * 0.85]} rotation={[(hhC(i) - 0.5) * 0.08, i, 0]}><cylinderGeometry args={[0.03, 0.03, 0.006, 24]} /></mesh>; })}</group>;
};
// temple: the treasury hall of Herod's temple (Royal Stoa style): polished stone floor, tall columns with gilded capitals, gold
// trim, hanging lamps, the treasury chest with its trumpet-shaped slot, a carved screen, morning light shafts through high windows
export const TempleIn: React.FC<{f: number}> = ({f}) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[18, 18]} /><meshStandardMaterial map={T.bigAshlar('#efe4cc', [4, 4])} roughness={0.35} metalness={0.05} /></mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}><planeGeometry args={[90, 90]} /><meshStandardMaterial color="#6a5a44" /></mesh>
  <IB p={[0, 3.5, -8]} s={[18, 7, 0.5]} c="#ffffff" map={T.bigAshlar('#e8dcbe', [4, 2])} />
  {[-1, 1].map((sd) => <IB key={'sw' + sd} p={[sd * 9, 3.5, 0]} s={[0.5, 7, 18]} c="#ffffff" map={T.bigAshlar('#e8dcbe', [4, 2])} />)}
  <IB p={[0, 3.5, 9]} s={[18, 7, 0.5]} c="#ffffff" map={T.bigAshlar('#e8dcbe', [4, 2])} />
  <mesh position={[0, 7.0, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[18, 18]} /><meshStandardMaterial map={T.plaster('#e8d4a8', [4, 4])} emissive="#5a4630" emissiveIntensity={0.5} side={THREE.DoubleSide} /></mesh>
  <pointLight position={[0, 5.5, 0]} color="#ffd8a8" intensity={10} distance={16} decay={1.3} />
  {Array.from({length: 12}).map((_, i) => { const sd = i < 6 ? -1 : 1, k = i % 6; return <group key={'tc' + i}>
    <ICyl p={[sd * 5.6, 2.9, -6.5 + k * 2.6]} r0={0.34} r1={0.3} h={5.8} c="#faf4e6" map={T.plaster('#f6eedc')} seg={20} />
    <IB p={[sd * 5.6, 5.95, -6.5 + k * 2.6]} s={[0.95, 0.3, 0.95]} c="#e8c25a" e="#6a4a10" ei={0.25} /><IB p={[sd * 5.6, 0.12, -6.5 + k * 2.6]} s={[0.85, 0.24, 0.85]} c="#e8dcc4" /></group>; })}
  <IB p={[-5.6, 6.3, 0]} s={[1.0, 0.5, 16]} c="#e8c25a" e="#6a4a10" ei={0.2} /><IB p={[5.6, 6.3, 0]} s={[1.0, 0.5, 16]} c="#e8c25a" e="#6a4a10" ei={0.2} />
  {/* high windows with cool morning light shafts */}
  {[-3, 0, 3].map((x, i) => <group key={'wn' + i}><IB p={[x, 5.4, -7.72]} s={[1.0, 1.6, 0.05]} c="#bcd4ff" e="#7a9ae8" ei={1.0} ink={0.02} />
    <mesh position={[x, 3.0, -5.6]} rotation={[0.62, 0, 0]}><planeGeometry args={[1.0, 6.5]} /><meshBasicMaterial color="#cfe0ff" transparent opacity={0.09} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh></group>)}
  <directionalLight position={[2, 9, -6]} intensity={1.2} color="#cfdcff" />
  {/* the treasury chest */}
  <group position={[2.2, 0, -4.6]}>
    <IB p={[0, 0.45, 0]} s={[1.3, 0.9, 0.8]} c="#ffffff" map={T.wood('#7a4a26')} />
    <IB p={[0, 0.92, 0]} s={[1.4, 0.06, 0.9]} c="#d8b048" e="#5a3a08" ei={0.2} />
    <mesh position={[0, 1.12, 0]}><cylinderGeometry args={[0.2, 0.06, 0.36, 18, 1, true]} /><meshStandardMaterial color="#d0a840" metalness={0.7} roughness={0.35} side={THREE.DoubleSide} /></mesh>
  </group>
  <Sign p={[2.2, 1.65, -4.55]} w={1.3} h={0.32} text="TREASURY" kind="stone" r={0} />
  {[[-3.5, 3.8, -3], [3.5, 3.8, -1], [-3.5, 3.8, 2.5], [3.5, 3.8, 4]].map(([x, y, z], i) => <group key={'hl' + i}>
    <mesh position={[x, y + 1.0, z]}><cylinderGeometry args={[0.008, 0.008, 2.0, 4]} /><meshBasicMaterial color="#2a1a10" /></mesh>
    <Lamp p={[x, y, z]} f={f} light={1.4} seed={i * 3 + 1} /></group>)}
  <Brazier p={[-2.6, 0, -4.2]} f={f} seed={9} />
</>;
// field: the potter's field outside the city: dry clay ground, broken pottery, a disused potter's wheel, low stone walls, olive
// trees and the city wall far off, bright morning (Matthew 27:7)
export const Field: React.FC<{f: number}> = ({f}) => {
  const shards = useMemo(() => Array.from({length: 46}).map((_, i) => ({x: (rnd(i) - 0.5) * 9, z: (rnd(i + 50) - 0.5) * 9 - 1, r: rnd(i + 90) * 6, s: 0.06 + rnd(i + 130) * 0.12, c: ['#b0603a', '#c47a4a', '#9a4e2e'][i % 3]})), []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[120, 120]} /><meshStandardMaterial map={T.plaster('#c9a77a', [24, 24])} roughness={1} /></mesh>
    {shards.map((q, i) => <mesh key={i} position={[q.x, 0.02, q.z]} rotation={[-Math.PI / 2 + 0.2, 0, q.r]} castShadow><circleGeometry args={[q.s, 3 + (i % 3), 0, Math.PI * (0.6 + rnd(i) * 0.6)]} /><meshStandardMaterial color={q.c} side={THREE.DoubleSide} /></mesh>)}
    {[[-2.4, -1.5], [2.8, -2.6], [-1.2, 2.2]].map(([x, z], i) => <mesh key={'pot' + i} position={[x, 0.22, z]} rotation={[0.4 + i, i, 1.3]} castShadow scale={[1, 1.3, 1]}><sphereGeometry args={[0.24, 14, 10, 0, Math.PI * 1.4]} /><meshStandardMaterial color="#b86a3e" side={THREE.DoubleSide} /></mesh>)}
    <group position={[1.6, 0, 0.6]}><ICyl p={[0, 0.35, 0]} r0={0.05} h={0.7} c="#6a4a2e" /><ICyl p={[0, 0.72, 0]} r0={0.38} h={0.08} c="#8a6a48" /><ICyl p={[0, 0.06, 0]} r0={0.42} h={0.08} c="#5a3a22" /></group>
    {[[-6, 0, 6], [6, 0, -4]].map(([x, , z], i) => <IB key={'lw' + i} p={[x, 0.4, z]} s={[0.6, 0.8, 9]} c="#ffffff" map={T.ashlar('#d8c49a', [2, 1])} r={i ? 0.3 : -0.2} />)}
    {[[-8, -10], [7, -12], [-12, -18], [10, -20], [-4, -16]].map(([x, z], i) => <group key={'ol' + i} position={[x, 0, z]}>
      <ICyl p={[0, 0.9, 0]} r0={0.16} r1={0.22} h={1.8} c="#6a5440" />
      <mesh position={[0, 2.3, 0]} scale={[1.5, 1, 1.4]} castShadow><sphereGeometry args={[1.1, 12, 9]} /><meshStandardMaterial color="#7a8a4a" roughness={1} /></mesh></group>)}
    <IB p={[0, 3, -48]} s={[90, 6, 2]} c="#ffffff" map={T.bigAshlar('#e0cc9e', [12, 1])} />
    <Temple p={[14, 0, -70]} f={f} s={0.7} />
  </>;
};

// ---------- camp (q99 Genesis 15, 27 Dec 2026): Abram's tent camp under a real 3D star dome ----------
// Layout (m): black goat-hair tent at (-3.4, -3.6) opening toward +x/+z, campfire at (1.9, -1.1), a terebinth and a small servants'
// tent behind; the covenant ground is a flat hill top 24 m toward +z (two rows of covered bundles along z = 21..27 at x = -1.0 and
// x = +1.0 with a clear path on x = 0, and a rock at (2.9, 24.4)). The tomb for Romans 4:24 stands off to the side at (30, 0, 46).
// God the Father is never shown: starlight, a soft glow, and in Genesis 15:17 only the smoking firepot and the burning torch.
export type CampO = {pieces?: boolean; pot?: [number, V3][]; birds?: boolean; starK?: number; glow?: number; sweep?: number; tomb?: boolean};
const linK = (k: [number, V3][], f: number): V3 => { if (f <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (f <= k[i][0]) { const [f0, a] = k[i - 1], [f1, b] = k[i], t = (f - f0) / (f1 - f0); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; } return k[k.length - 1][1]; };
// inked slab with a free rotation (tent roofs, flaps)
const Slab: React.FC<{p: V3; s: V3; rot: V3; c?: string; map?: THREE.Texture; ink?: number; e?: string; ei?: number}> = ({p, s, rot, c = '#fff', map, ink = 0.04, e, ei}) => <group position={p} rotation={rot}>
  <mesh castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} map={map} roughness={0.95} emissive={e ?? '#000'} emissiveIntensity={ei ?? 0} /></mesh>
  <mesh material={INK}><boxGeometry args={[s[0] + ink, s[1] + ink, s[2] + ink]} /></mesh></group>;
const goatDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#3a2c26'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { g.fillStyle = (x / 64) % 3 === 0 ? '#6a5240' : (x / 64) % 3 === 1 ? '#2e221e' : '#4a3a30'; g.fillRect(x, 0, 60, h); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,230,200' : '0,0,0'},${0.03 + rnd(i + 3) * 0.06})`; g.fillRect(rnd(i + 7) * w, rnd(i + 11) * h, 2 + rnd(i) * 26, 2); } };
const sandDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#c9a56c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { const d = rnd(i) > 0.5; g.fillStyle = `rgba(${d ? '90,64,40' : '240,216,170'},${0.05 + rnd(i + 5) * 0.12})`; g.beginPath(); g.ellipse(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 3) * 14, 1 + rnd(i + 4) * 4, rnd(i) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(70,50,34,${0.25 + rnd(i) * 0.3})`; g.beginPath(); g.arc(rnd(i + 21) * w, rnd(i + 22) * h, 2 + rnd(i + 23) * 4, 0, 7); g.fill(); } };
// the star dome follows the camera (stars are infinitely far): ~2600 points in 4 twinkle groups, a Milky Way band, 46 large cross stars
const glowTex = () => { const k = 'softglow'; if (TC[k]) return TC[k]; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!;
  const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,0.55)'); q.addColorStop(0.6, 'rgba(255,255,255,0.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); TC[k] = t; return t; };
const StarDome: React.FC<{f: number; k: number}> = ({f, k}) => {
  const {camera, size} = useThree();
  const G = useMemo(() => { const groups = [0, 1, 2, 3].map(() => [] as number[]); const big: V3[] = [];
    const put = (i: number, th: number, y: number) => { const r = Math.sqrt(1 - y * y), R = 300; groups[i % 4].push(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R); };
    for (let i = 0; i < 2300; i++) put(i, rnd(i) * Math.PI * 2, 0.03 + rnd(i + 5000) * 0.97);
    // Milky Way: a tilted great-circle band crossing the sky over the camp
    const ax = new THREE.Vector3(0.75, 0.42, 0.5).normalize(), u = new THREE.Vector3(0, 1, 0).cross(ax).normalize(), v = ax.clone().cross(u);
    for (let i = 0; i < 3200; i++) { const a = rnd(i + 90) * Math.PI * 2, w = (rnd(i + 190) + rnd(i + 290) + rnd(i + 390) - 1.5) * 0.2; const d = u.clone().multiplyScalar(Math.cos(a)).add(v.clone().multiplyScalar(Math.sin(a))).add(ax.clone().multiplyScalar(w)).normalize();
      if (d.y > 0.03) groups[i % 4].push(d.x * 300, d.y * 300, d.z * 300); }
    for (let i = 0; i < 46; i++) { const th = rnd(i + 700) * Math.PI * 2, y = 0.1 + rnd(i + 800) * 0.85, r = Math.sqrt(1 - y * y); big.push([Math.cos(th) * r * 290, y * 290, Math.sin(th) * r * 290]); }
    return {geos: groups.map((a) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return g; }), big}; }, []);
  if (k <= 0.01) return null;
  const px = size.height / 1920; const tex = starTex();
  return <group position={[camera.position.x, 0, camera.position.z]} rotation={[0, f * 0.0007, 0]}>
    {G.geos.map((g, i) => <points key={i} geometry={g} frustumCulled={false}><pointsMaterial map={tex} color={['#ffffff', '#dfe8ff', '#fff0d0', '#ffffff'][i]} size={(5.2 + i * 1.5) * px} sizeAttenuation={false} transparent depthWrite={false} fog={false} toneMapped={false}
      opacity={Math.min(1, k * (0.62 + 0.3 * Math.sin(f * (0.07 + i * 0.021) + i * 1.7)))} blending={THREE.AdditiveBlending} /></points>)}
    {G.big.map((p, i) => { const tw = 0.75 + 0.25 * Math.sin(f * (0.09 + (i % 5) * 0.02) + i * 2.1), s = (5 + (i % 4) * 2.6) * tw * (0.6 + 0.4 * Math.min(1.6, k));
      return <sprite key={'b' + i} position={p} scale={[s, s, 1]}><spriteMaterial map={tex} color={i % 3 ? '#ffffff' : '#ffe8b8'} transparent opacity={Math.min(1, k)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>; })}
  </group>;
};
// covered bundle (the covenant pieces stay under cloth: nothing graphic is ever shown)
const Bundle: React.FC<{p: V3; s?: number; c?: string; r?: number}> = ({p, s = 1, c = '#d9c7a0', r = 0}) => <group position={p} rotation={[0, r, 0]} scale={s}>
  <mesh castShadow scale={[0.52, 0.3, 0.36]} position={[0, 0.2, 0]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color={c} roughness={1} /></mesh>
  <mesh material={INK} scale={[0.55, 0.325, 0.385]} position={[0, 0.2, 0]}><sphereGeometry args={[1, 14, 10]} /></mesh>
  <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.66, 18]} /><meshStandardMaterial color={shade(c, 0.62)} roughness={1} /></mesh>
  {[-0.2, 0.2].map((x) => <mesh key={x} position={[x, 0.2, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1, 0.82, 1]}><torusGeometry args={[0.345, 0.022, 6, 20]} /><meshStandardMaterial color="#5a3a22" roughness={1} /></mesh>)}
  <mesh position={[-0.2, 0.47, 0.03]}><sphereGeometry args={[0.045, 8, 6]} /><meshStandardMaterial color="#5a3a22" /></mesh></group>;
const Rock: React.FC<{p: V3; s: V3; c?: string; r?: number}> = ({p, s, c = '#8a7a66', r = 0}) => <group position={p} rotation={[0, r, 0]} scale={s}>
  <mesh castShadow receiveShadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color={c} roughness={1} flatShading /></mesh>
  <mesh material={INK} scale={1.035}><dodecahedronGeometry args={[1, 1]} /></mesh></group>;
const TentB: React.FC<{p: V3; r?: number; s?: number; f: number; lit?: boolean}> = ({p, r = 0, s = 1, f, lit = true}) => { const goat = canvasTex('goat', 512, 256, goatDraw, [3, 1]);
  return <group position={p} rotation={[0, r, 0]} scale={s}>
    {/* low, wide goat-hair roof: two long slopes and a front awning held by poles */}
    <Slab p={[0, 1.95, -0.95]} s={[5.6, 0.07, 2.4]} rot={[0.42, 0, 0]} c="#ffffff" map={goat} />
    <Slab p={[0, 1.95, 0.95]} s={[5.6, 0.07, 2.4]} rot={[-0.42, 0, 0]} c="#ffffff" map={goat} />
    <Slab p={[0, 1.2, -2.05]} s={[5.6, 1.7, 0.06]} rot={[0.12, 0, 0]} c="#ffffff" map={goat} />
    <Slab p={[-2.78, 1.05, 0]} s={[0.06, 2.0, 4.0]} rot={[0, 0, 0]} c="#ffffff" map={goat} /><Slab p={[2.78, 1.05, 0]} s={[0.06, 2.0, 4.0]} rot={[0, 0, 0]} c="#ffffff" map={goat} />
    <Slab p={[-1.9, 1.0, 2.02]} s={[1.8, 1.9, 0.05]} rot={[-0.1, 0, 0]} c="#ffffff" map={goat} /><Slab p={[2.2, 1.0, 2.02]} s={[1.2, 1.9, 0.05]} rot={[-0.1, 0, 0]} c="#ffffff" map={goat} />
    <Slab p={[0.3, 2.1, 2.9]} s={[3.4, 0.05, 1.9]} rot={[0.16, 0, 0]} c="#ffffff" map={goat} />
    {[[-1.3, 3.75], [1.9, 3.75], [-2.7, 0], [2.7, 0], [0, 0]].map(([x, z], i) => <ICyl key={i} p={[x, i === 4 ? 1.25 : 0.98, z]} r0={0.05} h={i === 4 ? 2.5 : 1.96} c="#6a4a2e" seg={8} ink={0.02} />)}
    {[[-3.6, 3.2], [3.6, 3.2], [-3.6, -3.0], [3.6, -3.0]].map(([x, z], i) => <mesh key={'rp' + i} position={[x * 0.88, 0.95, z * 0.82]} rotation={[z > 0 ? 0.9 : -0.9, 0, x > 0 ? -0.5 : 0.5]}><cylinderGeometry args={[0.012, 0.012, 2.6, 4]} /><meshBasicMaterial color="#2a1e16" /></mesh>)}
    {/* inside: a rug, cushions, a lamp glow */}
    <mesh position={[0.2, 0.02, 0.4]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[4.6, 3.2]} /><meshStandardMaterial map={T.fresco([2, 1])} roughness={1} /></mesh>
    <IB p={[-1.9, 0.18, -1.2]} s={[1.2, 0.3, 0.7]} c="#a8483a" ink={0.03} /><IB p={[1.7, 0.16, -1.3]} s={[0.9, 0.28, 0.6]} c="#7a5a3a" ink={0.03} />
    {lit && <><Lamp p={[-0.6, 0.55, -1.1]} f={f} light={2.6} seed={4} /><IB p={[-0.6, 0.26, -1.1]} s={[0.4, 0.5, 0.4]} c="#7a5232" map={T.wood('#7a5232')} ink={0.02} />
      <mesh position={[0.2, 1.0, 0.6]}><sphereGeometry args={[1.7, 12, 8]} /><meshBasicMaterial color="#ffb060" transparent opacity={0.05} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh></>}
    {/* the empty cradle, just inside the opening */}
    <group position={[0.55, 0, 1.15]} rotation={[0, 0.35, Math.sin(f * 0.06) * 0.07]}>
      {[-0.3, 0.3].map((x) => <mesh key={x} position={[x, 0.3, 0]} rotation={[0, Math.PI / 2, Math.PI]}><torusGeometry args={[0.3, 0.04, 6, 16, Math.PI]} /><meshStandardMaterial color="#5a3a20" /></mesh>)}
      <IB p={[0, 0.3, 0]} s={[0.8, 0.06, 0.42]} c="#ffffff" map={T.wood('#b88a56')} ink={0.03} />
      <IB p={[0, 0.44, 0.2]} s={[0.8, 0.26, 0.04]} c="#ffffff" map={T.wood('#b88a56')} ink={0.03} /><IB p={[0, 0.44, -0.2]} s={[0.8, 0.26, 0.04]} c="#ffffff" map={T.wood('#b88a56')} ink={0.03} />
      <IB p={[-0.4, 0.56, 0]} s={[0.04, 0.5, 0.44]} c="#ffffff" map={T.wood('#a87a48')} ink={0.03} /><IB p={[0.4, 0.46, 0]} s={[0.04, 0.3, 0.44]} c="#ffffff" map={T.wood('#a87a48')} ink={0.03} />
      <IB p={[0.05, 0.36, 0]} s={[0.62, 0.05, 0.32]} c="#f4ecd8" ink={0} /><IB p={[-0.26, 0.41, 0]} s={[0.16, 0.06, 0.24]} c="#ffffff" ink={0.015} />
    </group>
  </group>; };
export const Camp: React.FC<{f: number; lf: number; night: boolean; o?: CampO}> = ({f, lf, night, o = {}}) => {
  const sand = canvasTex('sand', 512, 512, sandDraw, [40, 40]);
  const hills = useMemo(() => Array.from({length: 22}).map((_, i) => { const a = i / 22 * Math.PI * 2 + rnd(i) * 0.2, d = 70 + rnd(i + 30) * 46; return {x: Math.cos(a) * d, z: Math.sin(a) * d + 10, w: 22 + rnd(i + 60) * 26, h: 5 + rnd(i + 90) * 11}; }), []);
  const tufts = useMemo(() => Array.from({length: 70}).map((_, i) => ({x: (rnd(i + 400) - 0.5) * 44, z: (rnd(i + 500) - 0.5) * 60 + 10, s: 0.5 + rnd(i + 600)})).filter((q) => !(Math.abs(q.x) < 2.2 && q.z > 19 && q.z < 29) && Math.hypot(q.x + 3.4, q.z + 3.6) > 5 && Math.hypot(q.x - 1.9, q.z + 1.1) > 1.2), []);
  const k = o.starK ?? (night ? 1 : 0), pot = o.pot ? linK(o.pot, lf) : null;
  const dark = night ? 0.62 : 1;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 10]}><planeGeometry args={[420, 420]} /><meshStandardMaterial map={sand} roughness={1} color={night ? '#b8b0d0' : '#ffe6bc'} /></mesh>
    {hills.map((q, i) => <mesh key={'h' + i} position={[q.x, -q.h * 0.25, q.z]} scale={[q.w, q.h, q.w * 0.8]}><sphereGeometry args={[1, 14, 8]} /><meshStandardMaterial color={night ? ['#2e3466', '#3a3a72', '#343c6c'][i % 3] : ['#b09468', '#a48a62', '#bca074'][i % 3]} roughness={1} /></mesh>)}
    {tufts.map((q, i) => <group key={'t' + i} position={[q.x, 0, q.z]} scale={q.s}>{i % 4 === 0 ? <Rock p={[0, 0.1, 0]} s={[0.32, 0.2, 0.26]} c={shade('#8a7a66', dark)} r={i} />
      : [0, 1, 2, 3].map((j) => <mesh key={j} position={[(j - 1.5) * 0.06, 0.16, 0]} rotation={[0, 0, (j - 1.5) * 0.3 + Math.sin(f * 0.04 + i + j) * 0.05]}><coneGeometry args={[0.025, 0.36, 4]} /><meshStandardMaterial color={shade(j % 2 ? '#8a8a4a' : '#a89a58', dark)} /></mesh>)}</group>)}
    <StarDome f={f} k={k} />
    {/* God's presence is only ever light: a soft glow in the sky over the camp, and starlight sweeping the land */}
    {(o.glow ?? 0) > 0 && <><sprite position={[0, 70, -110]} scale={[150, 150, 1]}><spriteMaterial map={glowTex()} color="#dfe4ff" transparent opacity={Math.min(1, 0.36 * o.glow!)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <sprite position={[0, 70, -110]} scale={[60, 60, 1]}><spriteMaterial map={glowTex()} color="#fff4d8" transparent opacity={Math.min(1, 0.4 * o.glow!)} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <pointLight position={[0, 9, -2]} color="#dfe6ff" intensity={60 * o.glow!} distance={40} decay={1.4} /></>}
    {(o.sweep ?? 0) > 0 && <mesh position={[-60 + o.sweep! * 120, 0.2, -60]} rotation={[-Math.PI / 2, 0, 0.4]}><planeGeometry args={[46, 220]} /><meshBasicMaterial color="#dfe8ff" transparent opacity={0.13} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>}
    {/* the camp */}
    <TentB p={[-3.4, 0, -3.6]} r={0.5} f={f} lit={night} />
    <TentB p={[9.5, 0, -11]} r={-0.5} s={0.72} f={f + 40} lit={false} />
    <group position={[1.9, 0, -1.1]}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Rock key={i} p={[Math.cos(i * 0.9) * 0.42, 0.07, Math.sin(i * 0.9) * 0.42]} s={[0.13, 0.1, 0.12]} c="#6a5a4c" r={i} />)}
      {[0.3, 1.4, 2.6].map((r, i) => <mesh key={'lg' + i} position={[0, 0.09, 0]} rotation={[0, r, Math.PI / 2 - 0.12]} castShadow><cylinderGeometry args={[0.05, 0.06, 0.7, 7]} /><meshStandardMaterial color="#3a2a1e" /></mesh>)}
      {night ? <Fire p={[0, 0.02, 0]} f={f} s={1.15} seed={2} /> : <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.3, 12]} /><meshStandardMaterial color="#4a4038" /></mesh>}
    </group>
    {[[2.7, 0.9, 0.4], [-1.4, 2.6, 0.2]].map(([x, z, r], i) => <group key={'jar' + i} position={[x, 0, z]}><mesh castShadow position={[0, 0.3, 0]} scale={[1, 1.3, 1]}><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color={shade('#b0703e', dark)} roughness={0.85} /></mesh>
      <mesh material={INK} position={[0, 0.3, 0]} scale={[1.06, 1.36, 1.06]}><sphereGeometry args={[0.22, 14, 10]} /></mesh><ICyl p={[0, 0.62, 0]} r0={0.09} r1={0.12} h={0.12} c={shade('#a0643a', dark)} ink={0.02} /></group>)}
    {/* the terebinth (oak of Mamre country) */}
    {[[5.6, -6.4, 1], [-9.5, -9, 0.8], [-7, 15, 0.9]].map(([x, z, s], i) => <group key={'tr' + i} position={[x, 0, z]} scale={s}>
      <ICyl p={[0, 1.3, 0]} r0={0.32} r1={0.2} h={2.6} c={shade('#5a4636', dark)} seg={8} />
      {[[0, 3.5, 0, 2.0], [-1.3, 3.0, 0.4, 1.3], [1.4, 3.1, -0.3, 1.4], [0.3, 4.3, 0.2, 1.3]].map(([a, b, c, r], j) => <group key={j} position={[a + Math.sin(f * 0.02 + j) * 0.03, b, c]}><mesh castShadow scale={[1, 0.72, 1]}><sphereGeometry args={[r, 10, 8]} /><meshStandardMaterial color={night ? '#27405a' : '#5f7a3a'} roughness={1} flatShading /></mesh>
        <mesh material={INK} scale={[1.03, 0.75, 1.03]}><sphereGeometry args={[r, 10, 8]} /></mesh></group>)}</group>)}
    {/* the covenant ground: a rock to rest against; the covered pieces in two rows with one clear path */}
    <Rock p={[2.9, 0.42, 24.4]} s={[0.85, 0.7, 0.7]} c={shade('#9a8a74', dark)} r={0.6} /><Rock p={[-3.4, 0.25, 26.8]} s={[0.6, 0.4, 0.5]} c={shade('#8a7a66', dark)} r={2} /><Rock p={[3.6, 0.2, 20.3]} s={[0.4, 0.3, 0.4]} c={shade('#8a7a66', dark)} r={4} />
    {o.pieces && <>{[0, 1, 2].map((i) => [-1, 1].map((sd) => <Bundle key={i + '_' + sd} p={[sd * 1.25, 0, 21.6 + i * 1.9]} s={[1.15, 0.9, 1.0][i]} c={shade(['#d9c7a0', '#cdb98e', '#d4c096'][i], night ? 0.7 : 1)} r={sd * 0.1 + i * 0.2} />))}
      {[-1, 1].map((sd) => <Bundle key={'bd' + sd} p={[sd * 1.25, 0, 27.2]} s={0.5} c={shade('#d6c49c', night ? 0.7 : 1)} r={sd} />)}
      <mesh position={[0, 0.012, 24.3]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.3, 8.6]} /><meshStandardMaterial color={night ? '#8a82a8' : '#d4bc8e'} roughness={1} transparent opacity={0.55} /></mesh></>}
    {/* Genesis 15:11: birds of prey circling */}
    {o.birds && [0, 1, 2, 3].map((i) => { const a = f * 0.035 + i * 1.6, R = 1.6 + i * 0.7, y = 2.5 + i * 0.45 + Math.sin(f * 0.05 + i) * 0.3, fl = Math.sin(f * 0.8 + i * 2) * 0.55;
      return <group key={'vb' + i} position={[Math.cos(a) * R - 1.6, y, 24.2 + Math.sin(a) * R]} rotation={[0, -a, 0]} scale={0.9}>
        {[-1, 1].map((sd) => <group key={sd} rotation={[sd * fl, 0, 0]}><mesh position={[0.02, 0, sd * 0.5]} rotation={[sd * Math.PI / 2, 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.2, 1.0, 3]} /><meshBasicMaterial color="#2a1e24" /></mesh>
          <mesh position={[-0.12, 0, sd * 0.3]} rotation={[sd * Math.PI / 2, 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.16, 0.6, 3]} /><meshBasicMaterial color="#3a2a2e" /></mesh></group>)}
        <mesh scale={[0.34, 0.09, 0.1]}><sphereGeometry args={[1, 8, 6]} /><meshBasicMaterial color="#2a1e24" /></mesh>
        <mesh position={[0.34, 0.02, 0]} scale={[0.09, 0.07, 0.07]}><sphereGeometry args={[1, 8, 6]} /><meshBasicMaterial color="#e8dcc8" /></mesh>
        <mesh position={[-0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.1, 1, 1]}><coneGeometry args={[0.16, 0.3, 3]} /><meshBasicMaterial color="#2a1e24" /></mesh></group>; })}
    {/* Genesis 15:17: "a smoking oven and a burning torch that passed between those pieces": a clay firepot trailing smoke and a torch flame, no figure */}
    {pot && <>
      <group position={pot}>
        <mesh castShadow position={[0, 0.3, 0]} scale={[1, 1.15, 1]}><sphereGeometry args={[0.26, 16, 12]} /><meshStandardMaterial color="#9a5a36" roughness={0.85} emissive="#ff4a10" emissiveIntensity={0.07 + 0.03 * Math.sin(f * 0.4)} /></mesh>
        <mesh material={INK} position={[0, 0.3, 0]} scale={[1.07, 1.22, 1.07]}><sphereGeometry args={[0.26, 16, 12]} /></mesh>
        <ICyl p={[0, 0.6, 0]} r0={0.15} r1={0.19} h={0.1} c="#8a4e2e" ink={0.03} /><mesh position={[0, 0.655, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.17, 14]} /><meshBasicMaterial color="#ffb040" toneMapped={false} /></mesh>
        {[0.18, -0.2].map((y, i) => <mesh key={'bd' + i} position={[0, 0.3 + y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.26 * (i ? 0.78 : 0.9), 0.012, 5, 20]} /><meshBasicMaterial color="#3a2018" /></mesh>)}
        {[0.5, 0.9].map((r, i) => <mesh key={i} position={[0, 0.45, 0]}><sphereGeometry args={[r, 12, 8]} /><meshBasicMaterial color="#ff8a30" transparent opacity={[0.07, 0.03][i]} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>)}
        <pointLight position={[0, 0.8, 0]} color="#ff9a48" intensity={11} distance={8} decay={1.6} />
      </group>
      {/* the torch floats beside it, a little ahead */}
      <group position={[pot[0] + 0.5, pot[1] + 0.75 + Math.sin(f * 0.11) * 0.05, pot[2] - 0.45]}>
        <mesh rotation={[0.15, 0, -0.1]} position={[0, -0.28, 0]}><cylinderGeometry args={[0.035, 0.028, 0.6, 7]} /><meshStandardMaterial color="#5a3a22" /></mesh>
        <Fire p={[0, -0.05, 0]} f={f} s={0.75} seed={5} light={0.9} /></group>
      {Array.from({length: 26}).map((_, i) => { const born = Math.floor(lf / 3) * 3 - i * 3; if (born < o.pot![0][0]) return null; const age = lf - born, kk = age / 78, q = linK(o.pot!, born);
        return <mesh key={'sm' + i} position={[q[0] + Math.sin(born * 0.7) * 0.12 * kk * 3, q[1] + 0.7 + age * 0.032, q[2] + Math.cos(born) * 0.1 * kk * 3]}><sprite scale={[0.3 + kk * 1.3, 0.3 + kk * 1.3, 1]}><spriteMaterial map={glowTex()} color="#cfc6dc" transparent opacity={Math.max(0, 0.5 - kk * 0.5)} depthWrite={false} /></sprite></mesh>; })}
    </>}
    {/* Romans 4:24: an empty rock tomb at dawn, light pouring from the open doorway, the stone rolled aside; no figure */}
    {o.tomb && <group position={[30, 0, 46]}>
      <Rock p={[0, 1.6, -2.2]} s={[5.2, 2.6, 2.4]} c="#c8b494" r={0.2} /><Rock p={[-4.2, 0.9, -1.6]} s={[2.4, 1.5, 1.8]} c="#bca888" r={1.3} /><Rock p={[4.4, 1.0, -1.8]} s={[2.6, 1.7, 1.8]} c="#c2ae8e" r={2.4} />
      <IB p={[0, 0.8, 0.42]} s={[1.6, 1.6, 0.3]} c="#3a2a24" ink={0.05} /><mesh position={[0, 1.6, 0.42]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.8, 0.8, 0.3, 24, 1, false, -Math.PI / 2, Math.PI]} /><meshStandardMaterial color="#3a2a24" /></mesh>
      <mesh position={[0, 0.78, 0.58]}><planeGeometry args={[1.2, 1.56]} /><meshBasicMaterial color="#ffe9b0" /></mesh><mesh position={[0, 1.56, 0.58]}><circleGeometry args={[0.6, 24, 0, Math.PI]} /><meshBasicMaterial color="#ffe9b0" /></mesh>
      <mesh position={[0, 0.3, 0.6]}><planeGeometry args={[1.2, 0.6]} /><meshBasicMaterial color="#f0c078" transparent opacity={0.55} /></mesh>
      {[1.0, 1.7, 2.8].map((r, i) => <mesh key={i} position={[0, 0.9, 0.8]}><sphereGeometry args={[r * (1 + 0.04 * Math.sin(f * 0.08 + i)), 14, 10]} /><meshBasicMaterial color="#fff0c0" transparent opacity={[0.1, 0.05, 0.025][i]} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
      {[-0.5, 0, 0.5].map((x, i) => <mesh key={'sh' + i} position={[x * 1.6, 0.5, 2.6]} rotation={[-1.25, 0, x * 0.5]}><planeGeometry args={[0.7, 5.6]} /><meshBasicMaterial color="#fff2c8" transparent opacity={0.05} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>)}
      <sprite position={[0, 0.95, 0.95]} scale={[4.6, 4.6, 1]}><spriteMaterial map={glowTex()} color="#fff0c0" transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
      <pointLight position={[0, 1.0, 1.9]} color="#ffe6b0" intensity={7} distance={14} decay={1.5} />
      <group position={[1.8, 0.88, 0.75]} rotation={[Math.PI / 2, 0, 0.12]}><mesh castShadow><cylinderGeometry args={[0.92, 0.92, 0.28, 24]} /><meshStandardMaterial color="#84705c" roughness={1} /></mesh><mesh material={INK}><cylinderGeometry args={[0.95, 0.95, 0.31, 24]} /></mesh></group>
      {[[-2.6, 2.2], [2.9, 2.8], [-1.2, 4.0]].map(([x, z], i) => <group key={'ol' + i} position={[x * 1.6, 0, z + 2]}>{[0, 1, 2, 3, 4].map((j) => <mesh key={j} position={[(j - 2) * 0.09, 0.2, 0]} rotation={[0, 0, (j - 2) * 0.25]}><coneGeometry args={[0.03, 0.42, 4]} /><meshStandardMaterial color="#7a9a4a" /></mesh>)}</group>)}
    </group>}
  </>;
};

// ---------- hill (q100 Matthew 5:1-12, 28 Dec 2026): a green Galilee hillside above the lake ----------
// Layout (m): the lake lies toward +z (shore at z = 30, boats beyond), a fishing village on the shore to the west, a dirt road
// along x at z = 13, then the slope rises toward -z (see hill.ts hillY). The rock where Jesus sits is at (0, -14). Spring flowers
// (red anemones, yellow mustard), olive trees, limestone rocks. Options: stretcher = a carried stretcher with a covered sick person
// (Matthew 4:24), crutch = a walking stick left lying on the ground, key = a key drawn in light (a labelled picture, not Scripture).
export type HillO = {stretcher?: [number, V3][]; crutch?: V3; key?: V3; keyS?: number; gold?: boolean};
const grassDraw = (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = '#7fb24a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd(i) * w, y = rnd(i + 3) * h, r = 20 + rnd(i + 5) * 60, q = g.createRadialGradient(x, y, 0, x, y, r); const c = ['110,170,60', '150,196,84', '92,150,58', '176,206,96'][i % 4];
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const q2 = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); q2.addColorStop(0, `rgba(${c},0.5)`); q2.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q2; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } void q; }
  for (let i = 0; i < 1500; i++) { g.strokeStyle = `rgba(${rnd(i) > 0.5 ? '52,104,40' : '200,226,120'},${0.18 + rnd(i + 9) * 0.25})`; g.lineWidth = 1.6; const x = rnd(i + 1) * w, y = rnd(i + 2) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i + 4) - 0.5) * 6, y - 5 - rnd(i + 6) * 9); g.stroke(); } };
const Olive: React.FC<{p: V3; s?: number; f: number; i: number}> = ({p, s = 1, f, i}) => <group position={p} scale={s}>
  <ICyl p={[0, 0.9, 0]} r0={0.26} r1={0.15} h={1.8} c="#6a5440" seg={7} />
  {[[0, 2.5, 0, 1.25], [-0.95, 2.15, 0.3, 0.85], [1.0, 2.2, -0.2, 0.9], [0.2, 3.1, 0.1, 0.8]].map(([a, b, c, r], j) => <group key={j} position={[a + Math.sin(f * 0.03 + j + i) * 0.035, b, c]}>
    <mesh castShadow scale={[1, 0.74, 1]}><sphereGeometry args={[r, 10, 8]} /><meshStandardMaterial color={j % 2 ? '#7d9a58' : '#6c8a4c'} roughness={1} flatShading /></mesh>
    <mesh material={INK} scale={[1.03, 0.77, 1.03]}><sphereGeometry args={[r, 10, 8]} /></mesh></group>)}</group>;
const Boat: React.FC<{p: V3; f: number; i: number; s?: number}> = ({p, f, i, s = 1}) => <group position={[p[0] + Math.sin(f * 0.011 + i * 2) * 1.2, p[1] + Math.sin(f * 0.06 + i) * 0.06, p[2]]} rotation={[0, 0.3 * i, Math.sin(f * 0.05 + i) * 0.03]} scale={s}>
  <IB p={[0, 0.3, 0]} s={[4.2, 0.6, 1.3]} c="#ffffff" map={T.wood('#7a5232')} ink={0.08} /><IB p={[2.3, 0.45, 0]} s={[0.6, 0.6, 0.8]} c="#6a4628" ink={0.08} /><IB p={[-2.3, 0.45, 0]} s={[0.6, 0.6, 0.8]} c="#6a4628" ink={0.08} />
  <ICyl p={[0, 2.4, 0]} r0={0.07} h={4.0} c="#5a3c22" seg={6} ink={0.05} />
  <mesh position={[0.05, 2.7, 0]} rotation={[0, 0.15 + Math.sin(f * 0.04 + i) * 0.08, 0]}><planeGeometry args={[2.6, 2.9]} /><meshBasicMaterial color="#f4ead0" side={THREE.DoubleSide} toneMapped={false} /></mesh>
  <mesh position={[0.05, 2.7, 0.04]} rotation={[0, 0.15, 0]} scale={[1.05, 1.04, 1]}><planeGeometry args={[2.6, 2.9]} /><meshBasicMaterial color="#160e08" side={THREE.DoubleSide} /></mesh></group>;
export const Hill: React.FC<{f: number; lf: number; o?: HillO}> = ({f, lf, o = {}}) => {
  const grass = canvasTex('grass', 512, 512, grassDraw, [36, 8]), grassF = canvasTex('grass', 512, 512, grassDraw, [36, 8]), grassP = canvasTex('grass', 512, 512, grassDraw, [36, 14]);
  const a = Math.atan(0.17), SL = 23 / Math.cos(a), TOP = 23 * 0.17;
  const fl = useMemo(() => Array.from({length: 420}).map((_, i) => { const x = (rnd(i + 900) - 0.5) * 46, z = 9 - rnd(i + 1000) * 44; return {x, z, c: ['#e23a2a', '#f4cf3a', '#e23a2a', '#fbf6ee', '#e86a9a', '#f4cf3a'][i % 6], h: 0.14 + rnd(i + 1100) * 0.16, r: 0.045 + rnd(i + 1200) * 0.03}; })
    .filter((q) => !(Math.abs(q.z - 13) < 1.6) && Math.hypot(q.x, q.z + 14) > 1.3), []);
  const tufts = useMemo(() => Array.from({length: 150}).map((_, i) => ({x: (rnd(i + 2000) - 0.5) * 50, z: 10 - rnd(i + 2100) * 46, s: 0.6 + rnd(i + 2200) * 0.9})).filter((q) => Math.abs(q.z - 13) > 1.6), []);
  const st = o.stretcher ? linK(o.stretcher, lf) : null;
  const warm = o.gold ? 1 : 0;
  return <>
    {/* the slope, the flat shore, the road, the beach and the lake */}
    <mesh rotation={[-Math.PI / 2 + a, 0, 0]} position={[0, TOP / 2, -5.5]} receiveShadow><planeGeometry args={[220, SL]} /><meshStandardMaterial map={grass} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, TOP, -38]} receiveShadow><planeGeometry args={[220, 42]} /><meshStandardMaterial map={grassP} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 18]} receiveShadow><planeGeometry args={[220, 24]} /><meshStandardMaterial map={grassF} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 13]} receiveShadow><planeGeometry args={[220, 2.6]} /><meshStandardMaterial map={T.plaster('#cdaa78', [40, 1])} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 28.6]} receiveShadow><planeGeometry args={[220, 4.4]} /><meshStandardMaterial map={T.plaster('#e2cf9e', [40, 1])} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 131]}><planeGeometry args={[520, 202]} /><meshStandardMaterial color={warm ? '#4f9ed0' : '#3f95c8'} roughness={0.18} metalness={0.2} emissive={warm ? '#2a6a94' : '#1e5a84'} emissiveIntensity={0.42} /></mesh>
    {Array.from({length: 90}).map((_, i) => <mesh key={'w' + i} rotation={[-Math.PI / 2, 0, 0]} position={[-110 + ((rnd(i + 40) * 220 + f * (0.02 + rnd(i) * 0.03)) % 220), 0.0, 32 + rnd(i + 80) * 120]}><planeGeometry args={[1.4 + rnd(i + 5) * 4, 0.09 + rnd(i) * 0.08]} /><meshBasicMaterial color={warm ? '#ffe8b8' : '#eaf6ff'} transparent opacity={0.55} toneMapped={false} /></mesh>)}
    {/* the far shore: hazy blue hills across the lake, and green shoulders left and right of the slope */}
    {[[-150, 190, 90, 24], [-40, 210, 110, 30], [70, 200, 100, 26], [170, 190, 90, 22], [0, 230, 160, 20]].map(([x, z, w, h], i) => <mesh key={'fh' + i} position={[x, -h * 0.3, z]} scale={[w, h, w * 0.5]}><sphereGeometry args={[1, 18, 10]} /><meshBasicMaterial color={warm ? ['#b89ab0', '#c4a4b0', '#b494ac'][i % 3] : ['#8fb0d8', '#9cbce0', '#86a8d0'][i % 3]} fog={false} /></mesh>)}
    {[[-62, -6, 40, 15], [58, -10, 44, 17], [-34, -66, 60, 16], [38, -70, 64, 18], [0, -78, 50, 13]].map(([x, z, w, h], i) => <mesh key={'sh' + i} position={[x, -h * 0.35 + (i > 1 ? 4 : 0), z]} scale={[w, h, w * 0.8]}><sphereGeometry args={[1, 18, 10]} /><meshStandardMaterial color={['#86b254', '#7aa64c', '#8fba5c', '#7eac50', '#88b456'][i]} roughness={1} /></mesh>)}
    {/* flowers and grass tufts */}
    {fl.map((q, i) => <group key={'f' + i} position={[q.x, hillY(q.x, q.z), q.z]} rotation={[0, 0, Math.sin(f * 0.05 + i) * 0.1]}>
      <mesh position={[0, q.h / 2, 0]}><cylinderGeometry args={[0.008, 0.008, q.h, 4]} /><meshBasicMaterial color="#3f7a2c" /></mesh>
      <mesh position={[0, q.h, 0]}><sphereGeometry args={[q.r, 7, 5]} /><meshBasicMaterial color={q.c} toneMapped={false} /></mesh></group>)}
    {tufts.map((q, i) => <group key={'t' + i} position={[q.x, hillY(q.x, q.z), q.z]} scale={q.s}>{[0, 1, 2, 3].map((j) => <mesh key={j} position={[(j - 1.5) * 0.06, 0.15, 0]} rotation={[0, 0, (j - 1.5) * 0.3 + Math.sin(f * 0.05 + i + j) * 0.07]}><coneGeometry args={[0.026, 0.34, 4]} /><meshStandardMaterial color={j % 2 ? '#4f8a34' : '#6aa040'} /></mesh>)}</group>)}
    {/* the rock where He sits, other limestone rocks, olive trees */}
    <Rock p={[0, hillY(0, -14) + 0.16, -14]} s={[0.95, 0.42, 0.7]} c="#cdbb9c" r={0.4} /><Rock p={[0.05, hillY(0, -12.95) + 0.1, -12.95]} s={[0.5, 0.2, 0.3]} c="#c4b292" r={1.1} />
    {[[-4.6, -17, 0.9], [5.2, -10, 0.6], [-6.4, -3, 0.7], [6.6, 1, 0.5], [-3.2, 8.4, 0.45], [9, -20, 1.1], [-10, -12, 0.8]].map(([x, z, k], i) => <Rock key={'rk' + i} p={[x, hillY(x, z) + 0.2 * k, z]} s={[0.9 * k, 0.5 * k, 0.7 * k]} c={['#c8b696', '#bcaa8a', '#d2c0a0'][i % 3]} r={i * 1.3} />)}
    {[[-8.5, -8, 1.1], [8.8, -15, 1.2], [-12, -24, 1.3], [12.5, -4, 1.0], [-14, 3, 1.1], [15, 9, 1.2], [5, -27, 1.2], [-5.5, -28, 1.1], [-20, -16, 1.3], [21, -22, 1.3]].map(([x, z, k], i) => <Olive key={'ol' + i} p={[x, hillY(x, z) - 0.05, z]} s={k} f={f} i={i} />)}
    {/* a fishing village on the shore, boats on the lake */}
    {[[-24, 22, 5, 0.2], [-31, 24, 4.4, -0.1], [-27, 17, 4, 0.5], [-37, 19, 5, 0.1], [26, 23, 4.6, -0.3], [33, 20, 4.2, 0.2]].map(([x, z, w, r], i) => <House key={'hs' + i} p={[x, 0, z]} w={w} h={3.4 + (i % 2) * 0.8} d={w} r={r} seed={i} f={f} />)}
    {[[-9, 0, 44, 1], [7, 0, 58, 1.1], [22, 0, 40, 0.9], [-26, 0, 66, 1.2], [38, 0, 78, 1.2], [-3, 0, 92, 1.3]].map(([x, y, z, s], i) => <Boat key={'bt' + i} p={[x, y, z]} f={f} i={i} s={s} />)}
    {/* birds over the water */}
    {[0, 1, 2, 3, 4].map((i) => { const x = -30 + ((f * 0.06 + i * 17) % 60), y = 9 + i * 1.1 + Math.sin(f * 0.05 + i) * 0.4, fl2 = Math.sin(f * 0.5 + i * 2) * 0.5;
      return <group key={'bd' + i} position={[x, y, 46 + i * 7]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.32]} rotation={[sd * (Math.PI / 2 + fl2), 0, 0]} scale={[1, 1, 0.12]}><coneGeometry args={[0.12, 0.7, 3]} /><meshBasicMaterial color="#3a3040" /></mesh>)}</group>; })}
    {o.gold && <sprite position={[-40, 26, 150]} scale={[150, 150, 1]}><spriteMaterial map={glowTex()} color="#ffd9a0" transparent opacity={0.55} depthWrite={false} fog={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>}
    {/* Matthew 4:24: the sick are carried to Him; the person stays covered by a blanket */}
    {st && <group position={st}>
      <IB p={[0, 0.9, 0]} s={[0.62, 0.05, 1.9]} c="#e8dcc0" ink={0.04} />
      {[-0.36, 0.36].map((x) => <mesh key={x} position={[x, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.03, 0.03, 2.6, 6]} /><meshStandardMaterial color="#5a3a22" /></mesh>)}
      <mesh position={[0, 1.02, 0.1]} scale={[0.27, 0.13, 0.74]} castShadow><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#b86a52" roughness={1} /></mesh>
      <mesh material={INK} position={[0, 1.02, 0.1]} scale={[0.29, 0.15, 0.77]}><sphereGeometry args={[1, 14, 10]} /></mesh>
      <mesh position={[0, 1.06, -0.72]} castShadow><sphereGeometry args={[0.13, 12, 10]} /><meshStandardMaterial color="#e2b088" roughness={1} /></mesh>
      <mesh material={INK} position={[0, 1.06, -0.72]} scale={1.1}><sphereGeometry args={[0.13, 12, 10]} /></mesh></group>}
    {o.crutch && <group position={o.crutch} rotation={[0, 0.5, 0]}><mesh position={[0, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.028, 0.034, 1.5, 7]} /><meshStandardMaterial color="#7a4b2a" /></mesh>
      <mesh position={[0, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} material={INK}><cylinderGeometry args={[0.045, 0.05, 1.53, 7]} /></mesh>
      <mesh position={[0.75, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.03, 0.03, 0.36, 7]} /><meshStandardMaterial color="#6a3f22" /></mesh></group>}
    {/* a key drawn in light: a labelled picture of "theirs is", never an object in the story */}
    {o.key && <group position={[o.key[0], o.key[1] + Math.sin(lf * 0.12) * 0.015, o.key[2]]} rotation={[0, Math.sin(lf * 0.05) * 0.35, 0.5]} scale={(o.keyS ?? 1) * Math.min(1, 0.2 + lf / 10)}>
      <mesh><torusGeometry args={[0.07, 0.022, 8, 22]} /><meshBasicMaterial color="#fff2b0" toneMapped={false} /></mesh>
      <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.018, 0.018, 0.28, 8]} /><meshBasicMaterial color="#fff2b0" toneMapped={false} /></mesh>
      {[0.26, 0.32].map((x) => <mesh key={x} position={[x, -0.04, 0]}><boxGeometry args={[0.03, 0.07, 0.03]} /><meshBasicMaterial color="#fff2b0" toneMapped={false} /></mesh>)}
      <sprite position={[0.12, 0, 0]} scale={[0.9, 0.9, 1]}><spriteMaterial map={glowTex()} color="#ffd870" transparent opacity={0.6 + 0.15 * Math.sin(lf * 0.2)} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>
      <pointLight color="#ffe090" intensity={1.6} distance={3} decay={1.6} /></group>}
  </>;
};
