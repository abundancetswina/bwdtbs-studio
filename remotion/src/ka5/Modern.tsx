import React, {useEffect, useMemo, useState} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {continueRender, delayRender, staticFile} from 'remotion';

// Modern everyday sets (17 Dec 2026, V6). Furniture and city pieces: KayKit Furniture Bits 1.0 + City Builder Bits 1.0 by Kay Lousberg
// (www.kaylousberg.com), CC0: free for commercial use, licence files in public/kaykit. Walls, boards, phones and shop pieces are drawn here.
// Place people on the same spots as in the `room` set: x -2..2, z -1..1, camera on +z. The street runs along x; people stand at z 0..1.5.
type V3 = [number, number, number];
const CACHE: Record<string, THREE.Object3D> = {};
const load = (url: string) => new Promise<THREE.Object3D>((ok, no) => CACHE[url] ? ok(CACHE[url]) : new GLTFLoader().load(url, (g) => {
  g.scene.traverse((o: any) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material = new THREE.MeshStandardMaterial({map: o.material.map, roughness: 0.9, metalness: 0}); if (o.material.map) o.material.map.anisotropy = 8; } });
  ok((CACHE[url] = g.scene)); }, undefined, no));
export const KK: React.FC<{n: string; pack?: 'furniture' | 'city'; p?: V3; r?: number; s?: number | V3}> = ({n, pack = 'furniture', p = [0, 0, 0], r = 0, s = pack === 'city' ? 5 : 0.72}) => {
  const url = staticFile(`kaykit/${pack}/${n}.gltf`); const [obj, set] = useState<THREE.Object3D | null>(CACHE[url] ?? null); const [h] = useState(() => CACHE[url] ? null : delayRender('kaykit ' + n));
  const advance = useThree((t) => t.advance); const c = useMemo(() => obj?.clone(true), [obj]);
  useEffect(() => { load(url).then(set); }, [url]);
  // the canvas only draws when the frame changes, so draw once more when a model arrives, then let the frame be captured
  useEffect(() => { if (c) { advance(performance.now()); if (h !== null) requestAnimationFrame(() => { advance(performance.now()); continueRender(h); }); } }, [c]);
  return c ? <primitive object={c} position={p} rotation={[0, r, 0]} scale={s} /> : null;
};
const Bx: React.FC<{p: V3; a: V3; c: string; r?: V3; e?: string; ei?: number}> = ({p, a, c, r, e, ei = 1}) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><meshStandardMaterial color={c} roughness={0.85} emissive={e ?? '#000000'} emissiveIntensity={e ? ei : 0} /></mesh>;
const Win: React.FC<{p: V3; w?: number; h?: number; night?: boolean; r?: number}> = ({p, w = 1.3, h = 1.2, night, r = 0}) => <group position={p} rotation={[0, r, 0]}>
  <mesh><planeGeometry args={[w, h]} /><meshStandardMaterial color={night ? '#1c2850' : '#cfe8fb'} emissive={night ? '#2c3c78' : '#bfe0fa'} emissiveIntensity={night ? 0.6 : 0.75} /></mesh>
  {[[0, h / 2, w + 0.12, 0.08], [0, -h / 2, w + 0.2, 0.1], [-w / 2, 0, 0.08, h], [w / 2, 0, 0.08, h], [0, 0, 0.05, h]].map(([x, y, a, b], i) => <Bx key={i} p={[x, y, 0.04]} a={[a, b, 0.08]} c="#f4efe6" />)}
</group>;
const Shell: React.FC<{wall: string; floor: string; side?: string; night?: boolean; lamp?: number; lampP?: V3}> = ({wall, floor, side, night, lamp = 1, lampP = [1.9, 1.7, -1.4]}) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 14]} /><meshStandardMaterial color={floor} roughness={0.9} /></mesh>
  {Array.from({length: 14}).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -2.4 + i * 0.5]}><planeGeometry args={[14, 0.018]} /><meshBasicMaterial color="#000000" transparent opacity={0.13} /></mesh>)}
  <Bx p={[0, 2.6, -2.6]} a={[9, 5.2, 0.2]} c={wall} />{[-1, 1].map((d) => <Bx key={d} p={[d * 4.2, 2.6, 0.4]} a={[0.2, 5.2, 6.2]} c={side ?? wall} />)}
  <Bx p={[0, 0.08, -2.47]} a={[8.4, 0.16, 0.06]} c="#f4efe6" />
  <pointLight position={lampP} color="#ffc27a" intensity={lamp * (night ? 9 : 2)} distance={9} decay={1.6} />
</>;
export const Phone: React.FC<{lit?: boolean; text?: boolean}> = ({lit = true, text = true}) => <group>
  <Bx p={[0, 0, 0]} a={[0.16, 0.32, 0.018]} c="#1a1c22" /><mesh position={[0, 0, 0.0105]}><planeGeometry args={[0.142, 0.295]} /><meshBasicMaterial color={lit ? '#eef4ff' : '#0c0e14'} /></mesh>
  {lit && text && [0, 1, 2, 3].map((i) => <mesh key={i} position={[i % 2 ? 0.018 : -0.018, 0.1 - i * 0.055, 0.012]}><planeGeometry args={[0.092, 0.036]} /><meshBasicMaterial color={i % 2 ? '#3ecf6a' : '#c9d3e4'} /></mesh>)}
</group>;

export type ModernSet = 'lounge' | 'bedroom' | 'classroom' | 'street' | 'shop';
const Lounge: React.FC<any> = ({night, lamp}) => <><Shell wall="#e9d3b4" floor="#b98a5c" night={night} lamp={lamp} lampP={[2.45, 1.75, -1.5]} />
  <Win p={[-1.9, 1.75, -2.48]} night={night} /><KK n="rug_rectangle_stripes_A" p={[0, 0, 0.1]} s={[1, 0.5, 1]} /><KK n="couch_pillows" p={[0.1, 0, -1.65]} /><KK n="lamp_standing" p={[2.45, 0, -1.75]} /><KK n="armchair" p={[-2.5, 0, -1.0]} r={0.9} />
  <KK n="cabinet_medium_decorated" p={[3.3, 0, -0.2]} r={-Math.PI / 2} /><KK n="pictureframe_large_B" p={[0.6, 2.15, -2.42]} /><KK n="pictureframe_small_A" p={[2.0, 2.0, -2.42]} /><KK n="cactus_medium_A" p={[-3.5, 0, -2.0]} s={0.9} /></>;
const Bedroom: React.FC<any> = ({night, lamp}) => <><Shell wall="#b9cbd6" floor="#a77c54" night={night} lamp={lamp} lampP={[1.5, 1.3, -1.6]} />
  <Win p={[1.0, 1.85, -2.48]} night={night} /><KK n="bed_single_A" p={[-1.7, 0, -1.35]} /><KK n="cabinet_small" p={[-0.55, 0, -2.0]} /><KK n="lamp_table" p={[-0.55, 0.72, -2.0]} s={0.55} /><KK n="table_medium" p={[1.75, 0, -1.8]} s={[0.8, 0.72, 0.45]} /><KK n="chair_A" p={[1.6, 0, -1.0]} r={Math.PI} />
  <KK n="book_set" p={[2.1, 0.9, -1.9]} s={0.7} /><KK n="shelf_B_small_decorated" p={[2.6, 1.9, -2.4]} /><KK n="rug_oval_A" p={[0.3, 0, 0.2]} s={[0.85, 0.5, 0.85]} /><KK n="pictureframe_medium" p={[-2.3, 1.95, -2.42]} /></>;
const Desk: React.FC<{p: V3; r?: number}> = ({p, r = 0}) => <group position={p} rotation={[0, r, 0]}><KK n="table_small" p={[0, 0, 0.35]} s={[0.95, 0.68, 0.6]} /><KK n="chair_C" p={[0, 0, -0.25]} s={0.68} /></group>;
const Classroom: React.FC<any> = ({night, lamp}) => <><Shell wall="#e8e2c8" floor="#a89a86" side="#d6dcc4" night={night} lamp={lamp} lampP={[0, 3, 0.5]} />
  <Bx p={[0, 1.75, -2.46]} a={[3.4, 1.5, 0.06]} c="#2f5a46" /><Bx p={[0, 2.53, -2.44]} a={[3.56, 0.08, 0.1]} c="#8a5f3a" /><Bx p={[0, 0.97, -2.42]} a={[3.56, 0.08, 0.16]} c="#8a5f3a" />
  {[[-1.1, 2.1, 1.0], [-0.95, 1.88, 1.3], [0.75, 2.05, 1.2], [0.6, 1.55, 0.8]].map(([x, y, w], i) => <mesh key={i} position={[x, y, -2.42]}><planeGeometry args={[w, 0.035]} /><meshBasicMaterial color="#e8f0e4" transparent opacity={0.75} /></mesh>)}
  <Win p={[3.0, 1.85, -2.48]} night={night} w={1.1} /><KK n="shelf_B_small_decorated" p={[-2.8, 1.5, -2.35]} />{[[-2.1, -1.1], [0, -1.1], [2.1, -1.1]].map(([x, z], i) => <Desk key={i} p={[x, 0, z]} />)}</>;
const Shop: React.FC<any> = ({night, lamp}) => <><Shell wall="#dfe4e0" floor="#9c8f80" side="#c9d2cc" night={night} lamp={lamp} lampP={[0.6, 2.3, -0.6]} />
  <Bx p={[0.3, 0.46, -0.75]} a={[3.2, 0.92, 0.6]} c="#3c6e8f" /><Bx p={[0.3, 0.95, -0.75]} a={[3.35, 0.07, 0.72]} c="#e9dcc4" />{[1.3, 1.95].map((y) => <Bx key={y} p={[0.2, y, -2.36]} a={[4.4, 0.05, 0.28]} c="#8a5f3a" />)}
  {Array.from({length: 18}).map((_, i) => <group key={i} position={[-1.75 + (i % 9) * 0.48, 1.49 + Math.floor(i / 9) * 0.65, -2.34]} rotation={[-0.12, 0, 0]}><Phone lit={i % 3 !== 1} text={i % 2 === 0} /></group>)}
  <group position={[-0.5, 1.0, -0.68]} rotation={[-Math.PI / 2, 0, 0.3]}><Phone lit={false} /></group><group position={[0.95, 1.0, -0.66]} rotation={[-Math.PI / 2, 0, -0.2]}><Phone /></group><KK n="lamp_table" p={[1.6, 0.98, -0.85]} s={0.5} />
  <KK n="chair_stool" p={[-2.4, 0, 0.1]} /><KK n="chair_B" p={[2.75, 0, 0.0]} r={-1.2} /><Win p={[-3.1, 1.75, -2.48]} night={night} w={1.1} /></>;
const Street: React.FC<any> = ({f, night}) => { const car = ((f * 0.055) % 46) - 23; return <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow><planeGeometry args={[220, 220]} /><meshStandardMaterial color="#b4aa98" roughness={1} /></mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -5.2]} receiveShadow><planeGeometry args={[120, 6]} /><meshStandardMaterial color="#5c5c62" roughness={1} /></mesh>
  {Array.from({length: 22}).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-32 + i * 3, 0.01, -5.2]}><planeGeometry args={[1.5, 0.12]} /><meshBasicMaterial color="#f0ead8" /></mesh>)}
  <Bx p={[0, 0.06, -2.1]} a={[120, 0.14, 0.2]} c="#d8d0c0" /><Bx p={[0, 0.06, -8.4]} a={[120, 0.14, 0.2]} c="#d8d0c0" />
  {['building_A', 'building_D', 'building_B', 'building_C', 'building_H', 'building_E', 'building_B', 'building_G'].map((n, i) => <KK key={i} n={n + '_withoutBase'} pack="city" p={[-29 + i * 8.2, -0.5, -13.5]} s={4.6} />)}
  <KK n="car_taxi" pack="city" p={[car, 0.35, -6.5]} r={Math.PI / 2} s={4.4} /><KK n="car_hatchback" pack="city" p={[5.2, 0.35, -3.3]} r={-Math.PI / 2} s={4.4} /><KK n="car_stationwagon" pack="city" p={[-6.4, 0.35, -3.3]} r={-Math.PI / 2} s={4.4} />
  {[-8, 2.6, 13].map((x, i) => <React.Fragment key={i}><KK n="streetlight" pack="city" p={[x, 0, -1.9]} r={Math.PI} s={4} />{night && <pointLight position={[x, 3.6, -2.6]} color="#ffc27a" intensity={14} distance={11} decay={1.5} />}</React.Fragment>)}
  <KK n="bench" pack="city" p={[-2.5, 0, -1.4]} s={4.2} /><KK n="bush" pack="city" p={[-4.3, 0, -1.5]} s={3.2} /><KK n="bush" pack="city" p={[4.3, 0, -1.4]} s={3} /><KK n="firehydrant" pack="city" p={[3.4, 0, -1.6]} s={3} /></>; };
export const Modern: React.FC<{set: ModernSet; f: number; night?: boolean; lamp?: number}> = ({set, ...x}) => set === 'lounge' ? <Lounge {...x} /> : set === 'bedroom' ? <Bedroom {...x} /> : set === 'classroom' ? <Classroom {...x} /> : set === 'shop' ? <Shop {...x} /> : <Street {...x} />;
