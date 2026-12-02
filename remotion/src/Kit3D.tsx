import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, Easing, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Toon} from './Toon';
import {S1Toon, S1CAST} from './S1Cast';
import {LOOKS} from './Scenes';

// TRUE 3D scene kit (29 Nov 2026, Abundance: "too cartoonish... I want the characters and the surroundings 3-D",
// like the early 3D clips / S1E5 and the 1poun reference: real perspective worlds, solid shaded characters,
// real cast shadows, haze, camera moves). three.js rendered inside Remotion (@remotion/three).
// Units: 1 = about 1 metre. Characters are ~1.7 tall. Camera looks along -z.

export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type V3 = [number, number, number];

// ---------- procedural textures (made once per scene) ----------
const texCache: Record<string, THREE.Texture> = {};
export const tex = (kind: 'grass' | 'sand' | 'cobble' | 'stone' | 'wood' | 'plaster' | 'dirt' | 'hay' | 'brick', rep = 8): THREE.Texture => {
  const key = kind + rep;
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!;
  const base: Record<string, string> = {grass: '#6c9a3e', sand: '#d6b884', cobble: '#a8a090', stone: '#9a8c7a', wood: '#8a5a34', plaster: '#e2d2b0', dirt: '#a8865e', hay: '#d8b860', brick: '#b8946a'};
  g.fillStyle = base[kind]; g.fillRect(0, 0, 512, 512);
  const speck = (n: number, cols: string[], r0: number, r1: number) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.25 + rnd(i * 3) * 0.4; g.beginPath(); g.ellipse(rnd(i) * 512, rnd(i * 7) * 512, r0 + rnd(i * 5) * (r1 - r0), r0 + rnd(i * 11) * (r1 - r0) * 0.6, rnd(i) * 3, 0, 7); g.fill(); } g.globalAlpha = 1; };
  if (kind === 'grass') { speck(1400, ['#5a8a32', '#7aac4a', '#4e7a2c', '#86b852'], 2, 9); speck(40, ['#f2d050', '#ffffff', '#e87a8a'], 2, 4); }
  if (kind === 'sand' || kind === 'dirt') speck(1200, ['#c8a874', '#e2c898', '#b8966a'], 1, 6);
  if (kind === 'hay') { for (let i = 0; i < 900; i++) { g.strokeStyle = ['#e8c870', '#c8a040', '#f0d890'][i % 3]; g.lineWidth = 2; g.beginPath(); const x = rnd(i) * 512, y = rnd(i * 3) * 512; g.moveTo(x, y); g.lineTo(x + rnd(i * 5) * 30 - 15, y + rnd(i * 7) * 30 - 15); g.stroke(); } }
  if (kind === 'cobble' || kind === 'stone' || kind === 'brick') {
    const rows = kind === 'brick' ? 12 : 8, cols = kind === 'brick' ? 6 : 8;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols + 1; k++) {
      const w = 512 / cols, h = 512 / rows, x = k * w - ((r % 2) * w) / 2, y = r * h, sh = 0.85 + rnd(r * 31 + k) * 0.3;
      const col = new THREE.Color(base[kind]).multiplyScalar(sh);
      g.fillStyle = `#${col.getHexString()}`;
      if (kind === 'cobble') { g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w * 0.44, h * 0.42, 0, 0, 7); g.fill(); }
      else g.fillRect(x + 3, y + 3, w - 6, h - 6);
    }
    if (kind !== 'brick') speck(400, ['#00000022'], 1, 3);
  }
  if (kind === 'wood') for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#7a4e2c' : '#94643a'; g.fillRect(0, i * 32, 512, 30); g.fillStyle = '#5a3a20'; g.fillRect(0, i * 32 + 30, 512, 2); }
  if (kind === 'plaster') speck(500, ['#d4c29e', '#ecdcbc'], 4, 18);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  texCache[key] = t; return t;
};

// ---------- camera ----------
export type Shot = {from: V3; to: V3; look: V3; lookTo?: V3; fov?: number; frames?: number};
export const camAt = (f: number, shot: Shot) => {
  const p = interpolate(f, [0, shot.frames ?? 240], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const pos = shot.from.map((a, i) => a + (shot.to[i] - a) * p) as V3;
  const lt = shot.lookTo ?? shot.look; const look = shot.look.map((a, i) => a + (lt[i] - a) * p) as V3;
  return {pos, look, fov: shot.fov ?? 38};
};
const CamRig: React.FC<{f: number; shot: Shot}> = ({f, shot}) => {
  const {camera, size} = useThree();
  const {pos, look, fov} = camAt(f, shot);
  const c = camera as THREE.PerspectiveCamera;
  c.position.set(...pos); c.fov = fov; c.near = 0.1; c.far = 400; c.aspect = size.width / size.height; c.lookAt(...look); c.updateProjectionMatrix();
  return null;
};

// ---------- flat series characters standing in the 3D world (S1E5 / reference look) ----------
// Each actor is the series' own 2D Toon character, placed by projecting its 3D feet/head position through the
// same camera; an invisible body-shaped proxy casts its real shadow onto the 3D ground.
export type Actor = {who: string; p: V3; h?: number; expr?: any; arms?: any; flip?: boolean; tilt?: number; talk?: boolean; seed?: number; baby?: boolean; light?: number};
const ShadowProxy: React.FC<{a: Actor}> = ({a}) => {
  const k = (a.h ?? 1.75) / 1.75;
  return <group position={a.p} scale={k}>
    <mesh position={[0, 0.62, 0]} castShadow><cylinderGeometry args={[0.2, 0.26, 1.15, 12]} /><meshBasicMaterial colorWrite={false} depthWrite={false} /></mesh>
    <mesh position={[0, 1.42, 0]} castShadow><sphereGeometry args={[0.36, 16, 12]} /><meshBasicMaterial colorWrite={false} depthWrite={false} /></mesh>
  </group>;
};
const Actors: React.FC<{f: number; shot: Shot; cast: Actor[]; w: number; hgt: number; tint: string; s1?: boolean}> = ({f, shot, cast, w, hgt, tint, s1}) => {
  const {pos, look, fov} = camAt(f, shot);
  const cam = new THREE.PerspectiveCamera(fov, w / hgt, 0.1, 400); cam.position.set(...pos); cam.lookAt(...look); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const scr = (v: V3) => { const q = new THREE.Vector3(...v).project(cam); return {x: (q.x + 1) / 2 * w, y: (1 - q.y) / 2 * hgt, z: q.z}; };
  const items = cast.map((a, i) => { const ft = scr(a.p), hd = scr([a.p[0], a.p[1] + (a.h ?? 1.75), a.p[2]]); const d = new THREE.Vector3(...a.p).distanceTo(new THREE.Vector3(...pos));
    return {a, i, x: ft.x, y: ft.y, s: Math.max(0.05, (ft.y - hd.y) / 474), d, ok: ft.z < 1}; }).filter((o) => o.ok).sort((m, n) => n.d - m.d);
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{items.map(({a, i, x, y, s}) =>
    <div key={i} style={{position: 'absolute', inset: 0, filter: `${tint} brightness(${a.light ?? 1})`}}>
      {s1 ? <S1Toon look={S1CAST[a.who]} x={x - 150 * s} y={y - 474 * s} scale={s} expr={a.talk ? 'talk' : a.expr} arms={a.arms} flip={a.flip} seed={a.seed ?? i} baby={a.baby} tilt={a.tilt} />
        : <Toon look={LOOKS[a.who]} x={x - 150 * s} y={y - 474 * s} scale={s} expr={a.talk ? 'talk' : a.expr} arms={a.arms} flip={a.flip} seed={a.seed ?? i} baby={a.baby} tilt={a.tilt} />}
    </div>)}</AbsoluteFill>;
};

// ---------- world ----------
export type Sky = {top: string; mid: string; horizon: string; sun?: V3; sunColor?: string; sunI?: number; amb?: number; fog?: [number, number]; night?: boolean};
export const SKIES: Record<string, Sky> = {
  day: {top: '#5f9ad8', mid: '#a8ccec', horizon: '#eef0e2', sun: [12, 18, 8], sunColor: '#fff1d6', sunI: 2.6, amb: 1.1, fog: [30, 110]},
  golden: {top: '#5a6ab0', mid: '#e8a888', horizon: '#ffdcaa', sun: [-12, 9, 10], sunColor: '#ffcf98', sunI: 2.8, amb: 1.05, fog: [26, 100]},
  dawn: {top: '#4a5aa0', mid: '#d898a8', horizon: '#ffe0b8', sun: [10, 5, -14], sunColor: '#ffd4a8', sunI: 2.2, amb: 0.95, fog: [22, 90]},
  dusk: {top: '#2a2448', mid: '#9a5a6a', horizon: '#f0a070', sun: [-12, 4, -16], sunColor: '#ff9a60', sunI: 2.0, amb: 0.7, fog: [20, 80]},
  night: {top: '#0a1030', mid: '#1a2858', horizon: '#3a4878', sun: [-8, 14, 6], sunColor: '#a8b8ff', sunI: 0.9, amb: 0.5, fog: [18, 70], night: true},
  interior: {top: '#2a1c14', mid: '#3a281c', horizon: '#4a3424', sun: [4, 9, 6], sunColor: '#ffc880', sunI: 1.6, amb: 0.6, fog: [14, 50]},
};

export const World: React.FC<{f: number; shot: Shot; sky?: keyof typeof SKIES | Sky; stars?: boolean; children?: React.ReactNode; grade?: string; dust?: boolean; cast?: Actor[]; tint?: string; clouds?: boolean; front?: React.ReactNode; s1?: boolean}> = ({f, shot, sky = 'day', stars, children, grade, dust = true, cast = [], tint, clouds, front, s1}) => {
  const {width, height} = useVideoConfig();
  const S = typeof sky === 'string' ? SKIES[sky] : sky;
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${S.top} 0%, ${S.mid} 45%, ${S.horizon} 70%)`}}>
    {clouds && <AbsoluteFill>{[[60, 180, 1], [520, 120, 1.3], [820, 330, 0.9], [250, 420, 0.7]].map(([x, y, k], i) => { const xx = (x + f * (0.25 + i * 0.08)) % 1300 - 150;
      return <div key={i} style={{position: 'absolute', left: xx, top: y, transform: `scale(${k})`}}>{[[0, 30, 90], [70, 0, 120], [160, 25, 95], [230, 45, 70]].map(([cx, cy, r], j) => <div key={j} style={{position: 'absolute', left: cx, top: cy, width: r, height: r, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #ffffff 55%, #dfe8f2 100%)'}} />)}</div>; })}</AbsoluteFill>}
    {stars && <AbsoluteFill>{Array.from({length: 120}).map((_, i) => <div key={i} style={{position: 'absolute', left: `${rnd(i) * 100}%`, top: `${rnd(i * 3) * 55}%`, width: 3 + rnd(i * 5) * 3, height: 3 + rnd(i * 5) * 3, borderRadius: 9, background: '#fff8e0', opacity: 0.4 + 0.5 * Math.abs(Math.sin(f / 15 + i))}} />)}</AbsoluteFill>}
    <ThreeCanvas width={width} height={height} linear={false} flat={false} shadows={{type: THREE.PCFSoftShadowMap}} gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}}
      onCreated={({gl}) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; }}>
      <CamRig f={f} shot={shot} />
      <fog attach="fog" args={[S.horizon, S.fog?.[0] ?? 30, S.fog?.[1] ?? 110]} />
      <hemisphereLight args={[S.mid, S.night ? '#1a1a2a' : '#6a5a40', S.amb ?? 1]} />
      <directionalLight position={S.sun ?? [10, 16, 8]} intensity={S.sunI ?? 2.4} color={S.sunColor ?? '#fff1d6'} castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} shadow-camera-far={80} shadow-bias={-0.0004} shadow-radius={4} />
      {children}
      {cast.map((a, i) => <ShadowProxy key={i} a={a} />)}
    </ThreeCanvas>
    <Actors s1={s1} f={f} shot={shot} cast={cast} w={width} hgt={height} tint={tint ?? (S.night ? 'saturate(0.85) brightness(0.78)' : 'saturate(1.02)')} />
    {front}
    {dust && <AbsoluteFill style={{pointerEvents: 'none'}}>{Array.from({length: 26}).map((_, i) => { const x = (rnd(i) * 1080 + f * (0.3 + rnd(i * 2) * 0.8)) % 1080; const y = 300 + rnd(i * 7) * 1300 + Math.sin(f / 25 + i) * 20;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: 4 + rnd(i * 3) * 6, height: 4 + rnd(i * 3) * 6, borderRadius: 9, background: S.night ? '#dde4ff' : '#fff1c8', opacity: 0.18 + 0.2 * Math.sin(f / 18 + i), filter: 'blur(1px)'}} />; })}</AbsoluteFill>}
    <AbsoluteFill style={{pointerEvents: 'none', background: grade ?? 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.42) 100%)'}} />
    <AbsoluteFill style={{pointerEvents: 'none', background: 'rgba(255,170,90,0.06)', mixBlendMode: 'soft-light'}} />
  </AbsoluteFill>;
};

// ---------- set pieces ----------
const std = (color: string, extra: any = {}) => <meshStandardMaterial color={color} roughness={0.85} metalness={0} {...extra} />;
export const Ground: React.FC<{kind?: Parameters<typeof tex>[0]; size?: number; rep?: number; y?: number; color?: string}> = ({kind = 'grass', size = 240, rep = 40, y = 0, color = '#ffffff'}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow><planeGeometry args={[size, size]} /><meshStandardMaterial map={tex(kind, rep)} color={color} roughness={1} /></mesh>
);
export const Path: React.FC<{from: V3; to: V3; w?: number; kind?: Parameters<typeof tex>[0]}> = ({from, to, w = 2.2, kind = 'dirt'}) => {
  const dx = to[0] - from[0], dz = to[2] - from[2], len = Math.hypot(dx, dz), a = Math.atan2(dx, dz);
  const t = useMemo(() => { const x = tex(kind, 1).clone(); x.repeat.set(w / 1.2, len / 1.2); x.needsUpdate = true; return x; }, [kind, w, len]);
  return <mesh rotation={[-Math.PI / 2, 0, a]} position={[(from[0] + to[0]) / 2, 0.01, (from[2] + to[2]) / 2]} receiveShadow><planeGeometry args={[w, len]} /><meshStandardMaterial map={t} roughness={1} /></mesh>;
};
export const Tree: React.FC<{p: V3; s?: number; c?: string; f?: number; seed?: number; fruit?: string}> = ({p, s = 1, c = '#5f9a3a', f = 0, seed = 0, fruit}) => {
  const sw = Math.sin(f / 40 + seed) * 0.03;
  return <group position={p} scale={s} rotation={[0, seed, sw]}>
    <mesh position={[0, 1.1, 0]} castShadow><cylinderGeometry args={[0.14, 0.24, 2.2, 7]} />{std('#6a4a2c', {flatShading: true})}</mesh>
    {[[0, 2.7, 0, 1.15], [0.7, 2.3, 0.2, 0.8], [-0.7, 2.35, -0.1, 0.85], [0.1, 3.3, -0.2, 0.8]].map(([x, y, z, r], i) =>
      <mesh key={i} position={[x, y, z]} castShadow receiveShadow><icosahedronGeometry args={[r, 1]} />{std(new THREE.Color(c).offsetHSL(0, 0, (rnd(i + seed) - 0.5) * 0.08).getStyle(), {flatShading: true})}</mesh>)}
    {fruit && Array.from({length: 14}).map((_, i) => { const a = rnd(i * 3 + seed) * 6.28, y = 2.1 + rnd(i * 5) * 1.5, r = 0.95 + rnd(i) * 0.25;
      return <mesh key={'f' + i} position={[Math.cos(a) * r, y, Math.sin(a) * r]} castShadow><sphereGeometry args={[0.13, 12, 10]} />{std(fruit, {roughness: 0.5})}</mesh>; })}
  </group>;
};
export const Palm: React.FC<{p: V3; s?: number; f?: number; seed?: number}> = ({p, s = 1, f = 0, seed = 0}) => (
  <group position={p} scale={s}>
    <mesh position={[0, 2, 0]} rotation={[0, 0, 0.08]} castShadow><cylinderGeometry args={[0.12, 0.2, 4, 7]} />{std('#8a6a44', {flatShading: true})}</mesh>
    {Array.from({length: 7}).map((_, i) => <mesh key={i} position={[0.15, 4, 0]} rotation={[0.9 + Math.sin(f / 30 + i) * 0.05, (i / 7) * 6.28 + seed, 0]} castShadow>
      <boxGeometry args={[0.35, 0.04, 2.2]} />{std('#4f8a3a', {flatShading: true})}</mesh>)}
  </group>
);
export const Rock: React.FC<{p: V3; s?: number | V3; c?: string; seed?: number}> = ({p, s = 1, c = '#9a8c7a', seed = 0}) => (
  <mesh position={p} scale={s as any} rotation={[rnd(seed) * 3, rnd(seed * 3) * 3, 0]} castShadow receiveShadow><dodecahedronGeometry args={[0.6, 0]} />{std(c, {flatShading: true})}</mesh>
);
export const Hill: React.FC<{p: V3; r: number; h: number; c?: string; kind?: Parameters<typeof tex>[0]}> = ({p, r, h, c = '#ffffff', kind = 'grass'}) => (
  <mesh position={p} scale={[r, h, r]} receiveShadow castShadow><sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial map={tex(kind, 6)} color={c} roughness={1} /></mesh>
);
export const Mountain: React.FC<{p: V3; r: number; h: number; c?: string; seed?: number}> = ({p, r, h, c = '#8a7a8a', seed = 0}) => (
  <mesh position={p} rotation={[0, seed, 0]} receiveShadow><coneGeometry args={[r, h, 7, 3]} />{std(c, {flatShading: true})}</mesh>
);
export const House: React.FC<{p: V3; w?: number; d?: number; h?: number; c?: string; roof?: 'flat' | 'gable'; rot?: number; lit?: boolean}> = ({p, w = 3, d = 3, h = 2.6, c = '#e2d2b0', roof = 'flat', rot = 0, lit}) => (
  <group position={p} rotation={[0, rot, 0]}>
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><meshStandardMaterial map={tex('plaster', 1)} color={c} roughness={0.95} /></mesh>
    {roof === 'flat' ? <mesh position={[0, h + 0.08, 0]} castShadow><boxGeometry args={[w + 0.25, 0.16, d + 0.25]} />{std('#b8a07a')}</mesh>
      : <mesh position={[0, h + 0.7, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[Math.max(w, d) * 0.78, 1.4, 4]} />{std('#a8584a', {flatShading: true})}</mesh>}
    <mesh position={[0, 0.85, d / 2 + 0.01]}><planeGeometry args={[0.8, 1.7]} />{std(lit ? '#ffc870' : '#4a3020', lit ? {emissive: '#ffb050', emissiveIntensity: 1.2} : {})}</mesh>
    <mesh position={[w * 0.28, h * 0.62, d / 2 + 0.01]}><planeGeometry args={[0.5, 0.5]} />{std(lit ? '#ffd890' : '#3a2a1e', lit ? {emissive: '#ffc060', emissiveIntensity: 1} : {})}</mesh>
  </group>
);
export const Wall: React.FC<{p: V3; w: number; h: number; d?: number; rot?: number; kind?: Parameters<typeof tex>[0]; c?: string}> = ({p, w, h, d = 0.5, rot = 0, kind = 'stone', c = '#ffffff'}) => {
  const t = useMemo(() => { const x = tex(kind, 1).clone(); x.repeat.set(w / 2, h / 2); x.needsUpdate = true; return x; }, [kind, w, h]);
  return <mesh position={[p[0], p[1] + h / 2, p[2]]} rotation={[0, rot, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><meshStandardMaterial map={t} color={c} roughness={0.95} /></mesh>;
};
export const Box: React.FC<{p: V3; s: V3; c?: string; rot?: V3; kind?: Parameters<typeof tex>[0]; emissive?: string}> = ({p, s, c = '#8a5a34', rot = [0, 0, 0], kind, emissive}) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow><boxGeometry args={s} />{kind ? <meshStandardMaterial map={tex(kind, 1)} color={c} roughness={0.9} /> : std(c, emissive ? {emissive, emissiveIntensity: 1} : {})}</mesh>
);
export const Cross: React.FC<{p: V3; s?: number; rot?: number}> = ({p, s = 1, rot = 0}) => (
  <group position={p} scale={s} rotation={[0, rot, 0]}>
    <mesh position={[0, 2, 0]} castShadow><boxGeometry args={[0.28, 4, 0.24]} /><meshStandardMaterial map={tex('wood', 1)} color="#a07850" /></mesh>
    <mesh position={[0, 3.1, 0]} castShadow><boxGeometry args={[2.2, 0.26, 0.22]} /><meshStandardMaterial map={tex('wood', 1)} color="#a07850" /></mesh>
  </group>
);
export const Lamp: React.FC<{p: V3; f: number; i?: number; c?: string; d?: number}> = ({p, f, i = 6, c = '#ffb860', d = 9}) => (
  <group position={p}>
    <pointLight intensity={i * (1 + Math.sin(f / 2.3) * 0.06)} distance={d} decay={1.6} color={c} castShadow shadow-mapSize-width={512} shadow-mapSize-height={512} />
    <mesh><sphereGeometry args={[0.07, 10, 8]} /><meshBasicMaterial color="#fff0c0" /></mesh>
    <mesh position={[0, -0.1, 0]} scale={[1.4, 0.5, 1]}><sphereGeometry args={[0.12, 12, 8]} />{std('#a8744e')}</mesh>
  </group>
);
export const Glow: React.FC<{p: V3; r?: number; c?: string; o?: number}> = ({p, r = 2, c = '#fff4d0', o = 0.5}) => (
  <mesh position={p}><sphereGeometry args={[r, 24, 16]} /><meshBasicMaterial color={c} transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
);
export const Sheep: React.FC<{p: V3; f: number; s?: number; rot?: number; seed?: number}> = ({p, f, s = 1, rot = 0, seed = 0}) => (
  <group position={[p[0], p[1] + Math.abs(Math.sin((f + seed * 17) / 14)) * 0.02, p[2]]} scale={s} rotation={[0, rot, 0]}>
    {[[0, 0.55, 0, 0.42], [0.25, 0.6, 0.1, 0.3], [-0.25, 0.6, -0.1, 0.3], [0, 0.62, 0.28, 0.3], [0, 0.62, -0.28, 0.3]].map(([x, y, z, r], i) =>
      <mesh key={i} position={[x, y, z]} castShadow><icosahedronGeometry args={[r, 1]} />{std('#f2eee4', {flatShading: true})}</mesh>)}
    <mesh position={[0.52, 0.72, 0]} castShadow scale={[1, 1.15, 0.85]}><sphereGeometry args={[0.18, 12, 10]} />{std('#3a2a22')}</mesh>
    {[[0.2, 0.15], [-0.2, 0.15], [0.2, -0.15], [-0.2, -0.15]].map(([x, z], i) => <mesh key={'l' + i} position={[x, 0.18, z]} castShadow><cylinderGeometry args={[0.04, 0.04, 0.36, 6]} />{std('#3a2a22')}</mesh>)}
  </group>
);
export const Animal: React.FC<{p: V3; f: number; kind: 'ox' | 'donkey'; rot?: number; s?: number}> = ({p, f, kind, rot = 0, s = 1}) => {
  const c = kind === 'ox' ? '#8a6448' : '#8a8288', L = kind === 'ox' ? 1.5 : 1.15, H = kind === 'ox' ? 0.95 : 0.8;
  const nod = Math.sin(f / 9) * 0.08;
  return <group position={p} rotation={[0, rot, 0]} scale={s}>
    <mesh position={[0, H, 0]} castShadow scale={[L, 0.75, 0.6]}><sphereGeometry args={[0.6, 16, 12]} />{std(c)}</mesh>
    {[[0.55, 0.25], [-0.55, 0.25], [0.55, -0.25], [-0.55, -0.25]].map(([x, z], i) => <mesh key={i} position={[x * L / 1.3, H / 2 - 0.05, z]} castShadow><cylinderGeometry args={[0.08, 0.07, H, 7]} />{std(c)}</mesh>)}
    <group position={[L * 0.62, H + 0.25, 0]} rotation={[0, 0, -0.5 + nod]}>
      <mesh castShadow scale={[1.3, 0.8, 0.75]}><sphereGeometry args={[0.32, 14, 10]} />{std(c)}</mesh>
      <mesh position={[0.36, -0.06, 0]} castShadow scale={[0.8, 0.7, 0.8]}><sphereGeometry args={[0.2, 12, 10]} />{std(kind === 'ox' ? '#c8a88a' : '#d8d0d0')}</mesh>
      {[0.16, -0.16].map((z, i) => <mesh key={i} position={[0.12, 0.12, z]}><sphereGeometry args={[0.045, 8, 6]} />{std('#141016')}</mesh>)}
      {kind === 'ox' ? [0.2, -0.2].map((z, i) => <mesh key={'h' + i} position={[-0.05, 0.28, z * 1.4]} rotation={[z > 0 ? 0.6 : -0.6, 0, 0]}><coneGeometry args={[0.05, 0.35, 8]} />{std('#efe6d0')}</mesh>)
        : [0.1, -0.1].map((z, i) => <mesh key={'e' + i} position={[-0.1, 0.38, z]} rotation={[z > 0 ? 0.3 : -0.3, 0, 0.2]}><coneGeometry args={[0.07, 0.42, 8]} />{std(c)}</mesh>)}
    </group>
  </group>;
};
export const Trough: React.FC<{p: V3; rot?: number; baby?: boolean; f?: number}> = ({p, rot = 0, baby, f = 0}) => (
  <group position={p} rotation={[0, rot, 0]}>
    {[[-0.55, 0.3], [0.55, 0.3], [-0.55, -0.3], [0.55, -0.3]].map(([x, z], i) => <mesh key={i} position={[x, 0.25, z]} rotation={[z > 0 ? -0.2 : 0.2, 0, 0]} castShadow><boxGeometry args={[0.08, 0.55, 0.08]} />{std('#5a3a22')}</mesh>)}
    <mesh position={[0, 0.62, 0]} castShadow receiveShadow><boxGeometry args={[1.4, 0.36, 0.7]} /><meshStandardMaterial map={tex('wood', 1)} color="#c09070" /></mesh>
    <mesh position={[0, 0.82, 0]} receiveShadow scale={[1, 0.35, 1]}><sphereGeometry args={[0.6, 16, 10]} /><meshStandardMaterial map={tex('hay', 2)} roughness={1} /></mesh>
    {baby && <group position={[0, 0.98 + Math.sin(f / 20) * 0.005, 0]}>
      <mesh castShadow scale={[1.6, 0.6, 0.75]}><sphereGeometry args={[0.2, 16, 12]} />{std('#f6eedb')}</mesh>
      <mesh position={[-0.3, 0.04, 0]} castShadow><sphereGeometry args={[0.13, 20, 16]} />{std('#a8744e', {roughness: 0.6})}</mesh>
    </group>}
  </group>
);

// ---------- characters (solid 3D, same cast colours as the series) ----------
export type Look = {robe?: boolean; tunic: string; skin: string; toga?: string; hair?: string; beard?: string; shortBeard?: boolean; headcloth?: string; band?: string; dress?: string; longHair?: string; hoodie?: boolean; wings?: boolean; staff?: boolean; crown?: boolean; helmet?: boolean};
export type Pose = 'down' | 'open' | 'up' | 'point' | 'wave' | 'hold' | 'pray' | 'shrug' | 'carry';
export type Face = 'smile' | 'talk' | 'wow' | 'joy' | 'sleep' | 'skeptic' | 'sad';
const ARM: Record<Pose, [number, number, number, number]> = {
  // [left raise(z), left forward(x), right raise, right forward] in radians
  down: [0.12, 0, 0.12, 0], open: [1.0, 0.25, 1.0, 0.25], up: [2.6, 0.1, 2.6, 0.1], point: [0.15, 0, 1.45, 0.55], wave: [0.12, 0, 2.5, 0.2],
  hold: [0.35, 1.2, 0.35, 1.2], pray: [0.25, 1.35, 0.25, 1.35], shrug: [0.9, 0.6, 0.9, 0.6], carry: [2.2, 0.5, 0.3, 1.0],
};
const mat = (c: string, r = 0.75) => <meshStandardMaterial color={c} roughness={r} />;
const ROBE = (() => { const pts: THREE.Vector2[] = []; const prof: [number, number][] = [[0.15, 1.47], [0.25, 1.43], [0.3, 1.36], [0.29, 1.2], [0.26, 1.02], [0.27, 0.9], [0.31, 0.6], [0.36, 0.3], [0.4, 0.06], [0.39, 0.0], [0.0, 0.0]];
  prof.forEach(([r, y]) => pts.push(new THREE.Vector2(r, y))); return new THREE.LatheGeometry(pts, 40); })();
const TUNIC = (() => { const pts: THREE.Vector2[] = []; const prof: [number, number][] = [[0.15, 1.47], [0.25, 1.43], [0.29, 1.36], [0.28, 1.15], [0.27, 1.0], [0.31, 0.78], [0.32, 0.72], [0.0, 0.72]];
  prof.forEach(([r, y]) => pts.push(new THREE.Vector2(r, y))); return new THREE.LatheGeometry(pts, 40); })();
const DRESS = (() => { const pts: THREE.Vector2[] = []; const prof: [number, number][] = [[0.14, 1.45], [0.23, 1.41], [0.27, 1.34], [0.25, 1.15], [0.24, 1.0], [0.3, 0.6], [0.4, 0.15], [0.43, 0.02], [0.42, 0.0], [0.0, 0.0]];
  prof.forEach(([r, y]) => pts.push(new THREE.Vector2(r, y))); return new THREE.LatheGeometry(pts, 40); })();
export const Person: React.FC<{look: Look; p: V3; rot?: number; s?: number; f: number; pose?: Pose; face?: Face; talk?: boolean; walk?: boolean; seed?: number; tilt?: number; glow?: boolean; kneel?: boolean; sit?: boolean}> =
  ({look, p, rot = 0, s = 1, f, pose = 'down', face = 'smile', talk, walk, seed = 0, tilt = 0, glow, kneel, sit}) => {
  const t = f + seed * 23;
  const breathe = Math.sin(t / 22) * 0.012, bob = walk ? Math.abs(Math.sin(t / 5)) * 0.05 : 0;
  const blink = (t % 110) < 4 ? 0.12 : 1;
  const mouthOpen = talk ? 0.35 + Math.abs(Math.sin(t / 2.6)) * 0.9 : face === 'wow' ? 1.1 : 0;
  const swing = walk ? Math.sin(t / 5) * 0.5 : 0;
  const [lr, lf, rr, rf] = ARM[pose];
  const wav = pose === 'wave' ? Math.sin(t / 4) * 0.35 : 0;
  const legY = kneel ? 0.25 : sit ? 0.42 : 0.82;
  const bodyC = look.dress ?? look.tunic; const long = !!(look.dress || look.robe);
  return <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, rot, 0]} scale={s}>
    {glow && <pointLight position={[0, 1.4, 0.8]} intensity={2.5} distance={4} color="#fff2d0" />}
    {/* legs */}
    {!long && !sit && [-1, 1].map((d) => <group key={d} position={[d * 0.11, legY, 0]} rotation={[kneel ? (d > 0 ? 1.5 : 0) : swing * d, 0, 0]}>
      <mesh position={[0, -legY / 2 + 0.02, 0]} castShadow><capsuleGeometry args={[0.065, legY - 0.12, 4, 10]} />{mat('#3a2a22')}</mesh>
      <mesh position={[0, -legY + 0.05, 0.06]} castShadow scale={[1, 0.6, 1.5]}><sphereGeometry args={[0.08, 10, 8]} />{mat('#2a1e18')}</mesh></group>)}
    {sit && [-1, 1].map((d) => <group key={d} position={[d * 0.11, 0.45, 0.2]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><capsuleGeometry args={[0.065, 0.3, 4, 10]} />{mat('#3a2a22')}</mesh>
      <mesh position={[0, -0.22, 0.2]} castShadow><capsuleGeometry args={[0.06, 0.32, 4, 10]} />{mat('#3a2a22')}</mesh></group>)}
    <group position={[0, (kneel ? -0.45 : sit ? -0.3 : 0) + breathe, 0]} rotation={[0, 0, tilt * 0.01]}>
      {/* body / robe (lathe-shaped: shoulders, waist, flared hem) */}
      <mesh geometry={look.dress ? DRESS : long ? ROBE : TUNIC} castShadow receiveShadow>{mat(bodyC, 0.88)}</mesh>
      {long && !look.dress && <mesh position={[0, 1.0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.262, 0.028, 8, 32]} />{mat(look.toga ? new THREE.Color(look.toga).multiplyScalar(0.8).getStyle() : '#6a4a2c')}</mesh>}
      {long && !sit && !kneel && [-1, 1].map((d) => <mesh key={'ft' + d} position={[d * 0.12, 0.04, 0.3]} scale={[1, 0.55, 1.5]} castShadow><sphereGeometry args={[0.075, 10, 8]} />{mat('#5a3a22')}</mesh>)}
      <mesh position={[0, 1.52, 0]} castShadow><cylinderGeometry args={[0.09, 0.11, 0.16, 14]} />{mat(look.skin, 0.6)}</mesh>
      {look.toga && <group position={[0, 1.17, 0]} rotation={[0, 0, -0.62]}><mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.08, 0.86, 1]} castShadow><torusGeometry args={[0.29, 0.05, 8, 40]} />{mat(look.toga, 0.8)}</mesh></group>}
      {look.hoodie && <mesh position={[0, 1.38, -0.12]} castShadow scale={[1, 0.7, 0.8]}><torusGeometry args={[0.18, 0.07, 8, 16]} />{mat(bodyC)}</mesh>}
      {/* arms (shoulder pivots) */}
      {[-1, 1].map((d) => { const raise = d < 0 ? lr : rr, fwd = (d < 0 ? lf : rf) + (walk ? -swing * d * 0.6 : 0); const extra = d > 0 ? wav : 0;
        return <group key={d} position={[d * 0.29, 1.38, 0]} rotation={[-fwd, 0, d * (raise + extra)]}>
          <mesh position={[0, -0.24, 0]} castShadow><cylinderGeometry args={[0.075, 0.1, 0.48, 14]} />{mat(bodyC, 0.85)}</mesh>
          <mesh position={[0, -0.53, 0]} castShadow><capsuleGeometry args={[0.04, 0.12, 4, 8]} />{mat(look.skin, 0.6)}</mesh>
          <mesh position={[0, -0.64, 0.01]} castShadow scale={[0.8, 1, 0.55]}><sphereGeometry args={[0.07, 12, 10]} />{mat(look.skin, 0.6)}</mesh>
        </group>; })}
      {look.staff && <mesh position={[-0.45, 1.0, 0.15]} rotation={[0, 0, 0.05]} castShadow><cylinderGeometry args={[0.03, 0.035, 2.0, 7]} />{mat('#6a4a2c')}</mesh>}
      {/* head */}
      <group position={[0, 1.86, 0]} scale={0.84} rotation={[Math.sin(t / 30) * 0.03, Math.sin(t / 41) * 0.08, tilt * 0.012]}>
        <mesh castShadow><sphereGeometry args={[0.36, 32, 24]} />{mat(look.skin, 0.55)}</mesh>
        {look.longHair && <mesh position={[0, -0.1, -0.08]} castShadow scale={[1.05, 1.15, 0.95]}><sphereGeometry args={[0.37, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.62]} />{mat(look.longHair, 0.8)}</mesh>}
        {look.hair && !look.headcloth && <mesh position={[0, 0.02, -0.03]} rotation={[-0.35, 0, 0]} castShadow><sphereGeometry args={[0.372, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.4]} />{mat(look.hair, 0.8)}</mesh>}
        {look.headcloth && <><mesh position={[0, 0.0, -0.03]} castShadow scale={[1.08, 1.12, 1.08]}><sphereGeometry args={[0.37, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.5]} />{mat(look.headcloth, 0.9)}</mesh>
          <mesh position={[0, -0.18, -0.12]} castShadow><cylinderGeometry args={[0.36, 0.42, 0.5, 20, 1, true, Math.PI * 0.55, Math.PI * 0.9]} /><meshStandardMaterial color={look.headcloth} side={THREE.DoubleSide} roughness={0.9} /></mesh>
          <mesh position={[0, 0.13, 0]} rotation={[Math.PI / 2 - 0.15, 0, 0]}><torusGeometry args={[0.37, 0.035, 8, 32]} />{mat(look.band ?? '#3f6aa0')}</mesh></>}
        {look.helmet && <><mesh position={[0, 0.05, 0]} castShadow><sphereGeometry args={[0.39, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} /><meshStandardMaterial color="#c8a858" metalness={0.6} roughness={0.35} /></mesh>
          <mesh position={[0, 0.46, -0.05]} castShadow scale={[0.25, 1, 1.4]}><sphereGeometry args={[0.18, 12, 10]} />{mat('#b8322f')}</mesh></>}
        {look.crown && <mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.22, 0.24, 0.16, 8, 1, true]} /><meshStandardMaterial color="#f2c03c" metalness={0.6} roughness={0.3} side={THREE.DoubleSide} /></mesh>}
        {look.beard && <mesh position={[0, -0.12, 0.05]} castShadow scale={[1.02, look.shortBeard ? 0.85 : 1.1, 1.0]}><sphereGeometry args={[0.36, 24, 18, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.6, Math.PI * 0.36]} /><meshStandardMaterial color={look.beard} roughness={0.9} side={THREE.DoubleSide} /></mesh>}
        {look.beard && <mesh position={[0, -0.075, 0.335]} scale={[1, 0.35, 0.4]}><sphereGeometry args={[0.09, 12, 8]} />{mat(look.beard, 0.9)}</mesh>}
        {/* face */}
        {[-1, 1].map((d) => <group key={d} position={[d * 0.12, 0.05, 0.325]}>
          <mesh scale={[1, (face === 'sleep' || face === 'joy') ? 0.15 : blink * (face === 'wow' ? 1.25 : 1), 0.5]}><sphereGeometry args={[0.052, 14, 12]} />{mat('#141016', 0.3)}</mesh>
          {face !== 'sleep' && face !== 'joy' && blink > 0.5 && <mesh position={[0.015, 0.018, 0.022]}><sphereGeometry args={[0.014, 8, 6]} /><meshBasicMaterial color="#ffffff" /></mesh>}
          <mesh position={[0, 0.1 + (face === 'wow' ? 0.03 : 0), -0.01]} rotation={[0, 0, (face === 'skeptic' ? 0.35 : face === 'sad' ? -0.3 : 0.05) * -d]}><boxGeometry args={[0.1, 0.022, 0.03]} />{mat(look.beard ?? look.hair ?? '#2a1a10')}</mesh>
        </group>)}
        <mesh position={[0, -0.02, 0.35]} scale={[1, 0.8, 0.7]}><sphereGeometry args={[0.04, 10, 8]} />{mat(new THREE.Color(look.skin).multiplyScalar(0.88).getStyle(), 0.5)}</mesh>
        {[-1, 1].map((d) => <mesh key={'ch' + d} position={[d * 0.2, -0.06, 0.28]} scale={[1, 0.6, 0.3]}><sphereGeometry args={[0.05, 10, 8]} /><meshStandardMaterial color="#e86a6a" transparent opacity={0.28} /></mesh>)}
        {mouthOpen > 0
          ? <mesh position={[0, -0.13, 0.33]} scale={[1, mouthOpen, 0.4]}><sphereGeometry args={[0.045, 12, 10]} />{mat('#3a1414', 0.4)}</mesh>
          : <mesh position={[0, face === 'sad' ? -0.16 : -0.12, 0.325]} rotation={[0, 0, face === 'sad' ? 0 : Math.PI]}><torusGeometry args={[face === 'joy' ? 0.075 : 0.06, 0.014, 6, 16, Math.PI]} />{mat('#3a1414', 0.4)}</mesh>}
      </group>
      {look.wings && [-1, 1].map((d) => <mesh key={'w' + d} position={[d * 0.35, 1.4, -0.2]} rotation={[0.2, d * 0.5, d * (0.5 + Math.sin(t / 6) * 0.12)]} castShadow scale={[0.5, 1, 0.08]}><sphereGeometry args={[0.6, 16, 12]} />{mat('#fbf8f0', 0.5)}</mesh>)}
    </group>
  </group>;
};

// cast (same colours as the 2D series cast in Toon.tsx/Scenes.tsx)
export const CAST3: Record<string, Look> = {
  jesus: {robe: true, tunic: '#efe6d2', toga: '#3f6aa0', skin: '#a8744e', hair: '#3a2618', longHair: '#3a2618', beard: '#3a2618', shortBeard: true},
  sam: {tunic: '#2f8f8a', skin: '#8a5a3c', hair: '#1e1714', hoodie: true},
  tumi: {tunic: '#e07a2e', skin: '#6e4630', hair: '#140f0d'},
  mary: {tunic: '#3f6aa0', dress: '#3f6aa0', skin: '#a8744e', headcloth: '#f4ecd8', band: '#3f6aa0'},
  joseph: {robe: true, tunic: '#8a6446', toga: '#5a6a3a', skin: '#a8744e', headcloth: '#e8dcc0', band: '#3f5a6a', beard: '#3a2618', shortBeard: true},
  abraham: {robe: true, tunic: '#7a6a9c', toga: '#c9a46a', skin: '#c99067', beard: '#f4f1ea', headcloth: '#efe3c8', band: '#5a6a3a', staff: true},
  moses: {robe: true, tunic: '#8a3a2a', toga: '#d9c9a0', skin: '#b07a50', beard: '#e8e2d6', headcloth: '#d9c9a0', band: '#3f6aa0', staff: true},
  peter: {robe: true, tunic: '#3f6aa0', toga: '#8a6446', skin: '#a8744e', hair: '#2a1a10', beard: '#2a1a10', shortBeard: true},
  andrew: {robe: true, tunic: '#c0532e', skin: '#8a5a3c', hair: '#1e1714', beard: '#1e1714', shortBeard: true},
  paul: {robe: true, tunic: '#7a3a3a', toga: '#c9a46a', skin: '#b07a50', beard: '#3a2618', shortBeard: true, hair: '#3a2618'},
  elder: {robe: true, tunic: '#5a4a7a', toga: '#c9a46a', skin: '#c99067', beard: '#f4f1ea', headcloth: '#f4ecd8', band: '#3f6aa0'},
  woman2: {tunic: '#c0532e', dress: '#c0532e', skin: '#a8744e', headcloth: '#efe3c8', band: '#7a3a3a'},
  sarah: {tunic: '#7a6a9c', dress: '#7a6a9c', skin: '#c99067', headcloth: '#efe3c8', band: '#c0532e'},
  shepherd: {robe: true, tunic: '#8a6446', toga: '#d9c9a0', skin: '#b07a50', headcloth: '#d9c9a0', band: '#5a6a3a', beard: '#3a2618', shortBeard: true, staff: true},
  traveler: {robe: true, tunic: '#2e8a56', skin: '#6e4630', headcloth: '#e8dcc0', band: '#8a3a2a'},
  fam1: {tunic: '#e07a2e', skin: '#4a2e20', hair: '#140f0d'},
  fam3: {tunic: '#2e8a56', skin: '#c99067', hair: '#1e1714'},
  guard: {tunic: '#b8322f', toga: '#c9a46a', skin: '#c99067', hair: '#3a2618', helmet: true},
  angel: {tunic: '#fbf8f0', toga: '#f2c03c', skin: '#c99067', hair: '#e8c070', wings: true},
  adam: {robe: true, tunic: '#7a8a4a', skin: '#b07a50', hair: '#3a2618', beard: '#3a2618', shortBeard: true},
  eve: {tunic: '#5a8a5a', dress: '#5a8a5a', skin: '#a8744e', longHair: '#3a2212', hair: '#3a2212'},
};
export const P3: React.FC<Omit<React.ComponentProps<typeof Person>, 'look'> & {who: string}> = ({who, ...r}) => <Person look={CAST3[who]} {...r} />;
export const lerp3 = (f: number, a: V3, b: V3, frames = 240): V3 => { const p = interpolate(f, [0, frames], [0, 1], clamp); return a.map((x, i) => x + (b[i] - x) * p) as V3; };
