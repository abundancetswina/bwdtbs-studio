import {Hand} from './HandsV6';
import {Phone} from './Modern';
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {EMO, Emo, EP} from '../ka/Actor';
import {CAST5, C3} from './Actor5';
export type {Emo};

// KA rig v7 (19 Dec 2026, STYLE TEST — not used by daily episodes until Abundance approves). Same cast, same identities (CAST5),
// upgraded execution: natural proportions, richer dimensional skin, rim light, cleaner hair and robe shapes, eye/brow/blink acting,
// walk/run/kneel/turn mechanics with weight, follow-through and speech gestures. Built from Actor6 (v6).
// KA engine v5 (8 Dec 2026): redesigned cast (taller, individual head shapes, modelled hair locks, robe folds,
// props in hand, audio-driven talking + nods). Built on the v3/v4 rig:
// KA engine v3 (7 Dec 2026): true 3D toon characters for the 2.5D/3D hybrid look learned from the reference
// (solid 3D bodies + hand-drawn faces, real cast shadows, real camera). Cel-shaded (3-step toon ramp) with an
// ink outline (inverted hull). Articulated hips/knees/feet and shoulders/elbows/hands; run/walk/kneel/sit with
// blending; the face is a canvas drawing (eyes with gaze + lids, brows, 8 mouth shapes, beard/mustache) wrapped
// on the front of the head, so turning the body gives real profile and back views.
type V3 = [number, number, number];
// One cast list for both rigs: add or change characters in Actor5.tsx only.

const INK = '#1c1418';
// v4 (8 Dec 2026): softer 4-step ramps; skin gets the softest ramp so faces never split half-dark
const RAMPS: Record<string, THREE.DataTexture> = {};
const mk = (k: string, v: number[], smooth = false) => { if (RAMPS[k]) return RAMPS[k]; const d = new Uint8Array(v.flatMap((x) => [x, x, x, 255]));
  const t = new THREE.DataTexture(d, v.length, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = smooth ? THREE.LinearFilter : THREE.NearestFilter; t.needsUpdate = true; return (RAMPS[k] = t); };
const ramp = () => mk('cloth7b', [96, 150, 202, 232, 242]); // top step kept under white so cream robes don't clip to yellow // crisp cel steps with a deeper shadow step (more contrast than v6)
// v7 skin: a wider, smooth ramp (real modelling on the face) + a warm emissive "blood under the skin" tint, so shadows on brown skin stay warm and never turn grey
const rampSkin = () => mk('skin7b', [138, 168, 202, 228, 242, 250], true); // lifted shadow end: detail stays visible in brown skin
// richer complexion: a little more saturation and depth, same hue (keeps each character's identity)
const SK: Record<string, string> = {};
export const rich = (h: string) => { if (SK[h]) return SK[h]; const c = new THREE.Color(h); const hsl = {h: 0, s: 0, l: 0}; c.getHSL(hsl);
  c.setHSL(hsl.h - 0.008, Math.min(0.62, hsl.s * 1.16 + 0.03), hsl.l * 0.94); return (SK[h] = '#' + c.getHexString()); };
const warm = (h: string) => { const c = new THREE.Color(h); c.offsetHSL(-0.02, 0.12, -0.18); return '#' + c.getHexString(); };
export const Toon: React.FC<{c: string; side?: THREE.Side; skin?: boolean}> = ({c, side, skin}) => skin
  ? <meshToonMaterial color={c} gradientMap={rampSkin()} side={side} emissive={warm(c)} emissiveIntensity={0.1} />
  : <meshToonMaterial color={c} gradientMap={ramp()} side={side} />;
// rim (back) light: additive fresnel edge on the side facing the engine's rim light (globalThis.KA_RIM = {c, k, d}); gives the cinematic edge that separates people from the background
const RIM_V = 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vV = normalize(-mv.xyz); vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv; }';
const RIM_F = 'uniform vec3 uC; uniform float uK; uniform vec3 uD; varying vec3 vN; varying vec3 vV; void main(){ vec3 L = normalize((viewMatrix * vec4(uD,0.0)).xyz); float fr = pow(1.0 - max(dot(vN, vV), 0.0), 2.1); float side = smoothstep(-0.35, 0.45, dot(vN, L)); gl_FragColor = vec4(uC * fr * side * uK, 1.0); }';
const RimM: React.FC = () => { const r = (globalThis as any).KA_RIM ?? {c: '#ffd8a0', k: 0.9, d: [0.3, 0.5, -1]};
  const u = useMemo(() => ({uC: {value: new THREE.Color(r.c)}, uK: {value: r.k}, uD: {value: new THREE.Vector3(...r.d).normalize()}}), [r.c, r.k, r.d[0], r.d[1], r.d[2]]);
  return <shaderMaterial vertexShader={RIM_V} fragmentShader={RIM_F} uniforms={u} transparent blending={THREE.AdditiveBlending} depthWrite={false} />; };
const InkM = () => <meshBasicMaterial color={INK} side={THREE.BackSide} />;

// mesh + inverted-hull outline
// debug passes (style test): KAQ.dbg = {noInk, noShadow, noRobe} isolates the outline, cast-shadow and cloth passes
const DBG = () => ((globalThis as any).KAQ?.dbg ?? {}) as {noInk?: boolean; noShadow?: boolean; noRobe?: boolean};
// v7.1: `geo` passes a geometry object to the mesh, the outline and the rim each as a prop (one shared <primitive> left the robe stale in continuous renders: the black fan);
// `lined` shades the inside of open cloth (sleeves, robe) so the black outline shell is never seen through an opening
const M: React.FC<{g?: React.ReactNode; geo?: THREE.BufferGeometry; c: string; p?: V3; r?: V3; s?: V3 | number; ink?: number; shadow?: boolean; skin?: boolean; rim?: boolean; lined?: boolean}> = ({g, geo, c, p, r, s, ink: ink0 = 1.06, shadow: sh0 = true, skin, rim = true, lined}) => {
  const ink = DBG().noInk ? 0 : ink0, shadow = DBG().noShadow ? false : sh0;
  const sc = typeof s === 'number' ? [s, s, s] as V3 : s ?? [1, 1, 1];
  return <group position={p} rotation={r}>
    <mesh scale={sc} castShadow={shadow} receiveShadow={!skin} geometry={geo}>{g}<Toon c={c} skin={skin} /></mesh>
    {lined && <mesh scale={sc} geometry={geo}>{g}<meshToonMaterial color={shadeHex(c, 0.62)} gradientMap={ramp()} side={THREE.BackSide} /></mesh>}
    {rim && (globalThis as any).KA_RIM && <mesh scale={sc.map((v) => v * 1.002) as V3} geometry={geo}>{g}<RimM /></mesh>}
    {ink > 0 && <mesh scale={sc.map((v) => v * ink) as V3} geometry={geo}>{g}<InkM /></mesh>}
  </group>;
};
const lathe = (prof: [number, number][], folds = 0) => { const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 48);
  if (folds) { const P = g.attributes.position; const ys = prof.map((q) => q[1]); const lo = Math.min(...ys), hi = Math.max(...ys);
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = P.getY(i); const a = Math.atan2(z, x), r = Math.hypot(x, z); if (r < 1e-4) continue;
      const k = 1 + folds * Math.pow((hi - y) / (hi - lo + 1e-6), 1.5) * (0.6 * Math.sin(a * 9) + 0.4 * Math.sin(a * 5 + 1.3)); P.setX(i, x * k); P.setZ(i, z * k); }
    g.computeVertexNormals(); }
  return g; };

// ---------- face drawing ----------
const shadeHex = (h: string, k: number) => { const c = new THREE.Color(h); return '#' + c.multiplyScalar(k).getHexString(); };
// Rhubarb mouth shapes: [half width, opening, upper teeth, tongue up, lower lip under teeth]
const VIS: Record<string, number[]> = {X: [36, 0, 0, 0, 0], A: [36, 0, 0, 0, 0], B: [42, 15, 1, 0, 0], C: [40, 26, 0.7, 0, 0], D: [43, 42, 0.6, 0, 0], E: [31, 31, 0.25, 0, 0], F: [18, 19, 0, 0, 0], G: [34, 12, 1, 0, 1], H: [38, 29, 0.6, 1, 0]};
const drawFace = (g: CanvasRenderingContext2D, c: C3, e: EP & {mouthKind: string}, talkO: number, gaze: [number, number], lid: number, tears = 0, f = 0, shape?: string, bro: [number, number] = [0, 0]) => {
  const W = 512; g.setTransform(2,0,0,2,0,0);g.clearRect(0, 0, W, W);
  const cx = 256, eyeY = 228, dx = 70, eR = 30;
  // cheeks
  for(const d of [-1,1]){
    const x=cx+d*108;let flush=g.createRadialGradient(x,293,4,x,293,50)
    flush.addColorStop(0,'rgba(206,58,46,.245)');flush.addColorStop(1,'rgba(206,58,46,0)')
    g.fillStyle=flush;g.fillRect(x-50,243,100,100)
  }
  // beard (drawn) — mouth sits in it
  if (c.beard) {
    g.fillStyle = c.beard; g.strokeStyle = INK; g.lineWidth = 9;
    const bl = c.beardStyle === 'long' ? 512 : c.beardStyle === 'full' ? 450 : 410;
    // 17 Dec 2026: the beard line follows the mood (dr 0 = smiling, 1 = sad), so a sad man no longer looks like he is grinning
    const dr = Math.min(1, Math.max(0, 0.4 - e.smile * 0.75)), sy = 290 + 34 * dr, cy = 345 - 22 * dr, my = 340 - 26 * dr;
    g.beginPath(); g.moveTo(cx - 175, sy); g.quadraticCurveTo(cx - 175, bl, cx, bl); g.quadraticCurveTo(cx + 175, bl, cx + 175, sy);
    g.quadraticCurveTo(cx + 135, cy, cx + 80, my); g.lineTo(cx + 58, my + 10 * dr); g.quadraticCurveTo(cx, 392 + 12 * dr, cx - 58, my + 10 * dr); g.lineTo(cx - 80, my); g.quadraticCurveTo(cx - 135, cy, cx - 175, sy); g.fill(); g.stroke();
    g.strokeStyle = shadeHex(c.beard, 0.75); g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 50, 380); g.quadraticCurveTo(cx + i * 54, 420, cx + i * 48, bl - 30); g.stroke(); }
  }
  if(c.beard){
    for(let j=-5;j<=5;j++){
      const x=j*26,y=401-Math.abs(j)**2*1.9
      g.strokeStyle='rgba(212,145,95,.22)';g.lineWidth=3;g.beginPath()
      g.moveTo(cx+x,y-12);g.quadraticCurveTo(cx+x*.94,y+3,cx+x*.84,y+15);g.stroke()
    }
  }
  // nose
  g.strokeStyle = shadeHex(c.skin, 0.62); g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + 4, 262); g.quadraticCurveTo(cx + 24, 292, cx - 6, 300); g.stroke();
  // mouth
  const mY = 340; const w = 44; g.lineWidth = 9; g.strokeStyle = INK;
  if (shape) { // v7.1: while a line is spoken the mouth always follows the audio shapes; X/A close the lips (no grin flashing between syllables). Mouth shapes from ka_docs/v6_shapes.mjs: the frame before, this one and the one after, blended
    const P = [0.25, 0.5, 0.25].reduce((a, k, i) => { const v = VIS[shape[i]] ?? VIS.X; return a.map((x, j) => x + v[j] * k); }, [0, 0, 0, 0, 0]);
    const loud = 0.72 + 0.28 * Math.min(1, talkO * 1.3), rw = P[0], h = P[1] * loud, teeth = P[2], tongue = P[3], lip = P[4];
    if (h < 2.2) { g.lineWidth = 8; g.beginPath(); g.moveTo(cx - rw, mY + 1); g.quadraticCurveTo(cx, mY + 5 + e.smile * 6, cx + rw, mY + 1); g.stroke(); }
    else {
      const lips = new Path2D(); lips.moveTo(cx - rw, mY); lips.bezierCurveTo(cx - rw * 0.7, mY - h * 0.95, cx + rw * 0.7, mY - h * 0.95, cx + rw, mY); lips.bezierCurveTo(cx + rw * 0.8, mY + h * 1.45, cx - rw * 0.8, mY + h * 1.45, cx - rw, mY);
      lips.closePath(); g.fillStyle = '#3a1418'; g.fill(lips); g.save(); g.clip(lips);
      g.fillStyle = '#c8505a'; g.beginPath(); g.ellipse(cx, mY + h * (1.15 - 0.75 * tongue), rw * 0.62, h * 0.5, 0, 0, 7); g.fill();
      if (teeth > 0.15) { g.fillStyle = '#fff1d9'; g.beginPath(); g.ellipse(cx, mY - h * 0.72, rw * 0.9, Math.max(3, h * 0.62 * teeth), 0, 0, 7); g.fill(); }
      g.restore(); g.lineWidth = 6; g.stroke(lips);
      if (lip > 0.3) { g.strokeStyle = shadeHex(c.skin, 0.55); g.lineWidth = 5; g.beginPath(); g.moveTo(cx - rw * 0.6, mY + h * 0.75); g.quadraticCurveTo(cx, mY + h * 0.4, cx + rw * 0.6, mY + h * 0.75); g.stroke(); g.strokeStyle = INK; }
    }
  }
  else if(talkO>.055){
    const rw=27+talkO*11+5*Math.cos(f*.44),h=2+talkO*27,up=2+e.smile*5
    g.beginPath();g.moveTo(cx-rw,mY-up)
    g.bezierCurveTo(cx-.65*rw,mY-h*1.15,cx+.7*rw,mY-h*1.15,cx+rw,mY-up)
    g.bezierCurveTo(cx+.75*rw,mY+h*1.44,cx-.75*rw,mY+h*1.44,cx-rw,mY-up)
    g.closePath();g.fillStyle='#3a1418';g.fill();g.lineWidth=6;g.stroke()
    g.save();g.clip();g.fillStyle='#c8505a';g.beginPath();g.ellipse(cx,mY+h,rw*.65,h*.52,0,0,7);g.fill()
    if(talkO>.25){g.fillStyle='#fff1d9';g.beginPath();g.ellipse(cx,mY-h*1.12,rw*.87,h*.62,0,0,7);g.fill()}
    g.restore()
  }
  else if (e.mouthKind === 'o') { g.fillStyle = '#3a1418'; g.beginPath(); g.ellipse(cx, mY + 4, 20, 26, 0, 0, 7); g.fill(); g.stroke(); }
  else if (e.mouthKind === 'grin') { g.fillStyle = '#3a1418'; g.beginPath(); g.moveTo(cx - w, mY - 6); g.quadraticCurveTo(cx, mY + 60, cx + w, mY - 6); g.closePath(); g.fill(); g.stroke(); }
  else if (e.mouthKind === 'soft') { g.fillStyle = '#5a2a24'; g.beginPath(); g.moveTo(cx - w * 0.8, mY - 4); g.quadraticCurveTo(cx, mY + 10 + e.smile * 22, cx + w * 0.8, mY - 4); g.quadraticCurveTo(cx, mY + 4 + e.smile * 8, cx - w * 0.8, mY - 4); g.fill(); g.stroke(); }
  else if (e.mouthKind === 'smirk') { g.beginPath(); g.moveTo(cx - w * 0.8, mY + 4); g.quadraticCurveTo(cx, mY + 14, cx + w, mY - 12); g.stroke(); }
  else if (e.mouthKind === 'tight') { g.beginPath(); g.moveTo(cx - w * 0.6, mY + 6); g.quadraticCurveTo(cx - w * 0.2, mY - 4, cx, mY + 4); g.quadraticCurveTo(cx + w * 0.3, mY - 2, cx + w * 0.6, mY + 6); g.stroke(); }
  else { const cv = e.smile * 22; g.beginPath(); g.moveTo(cx - w, mY - cv * 0.3); g.quadraticCurveTo(cx, mY + cv, cx + w, mY - cv * 0.3); g.stroke(); }
  if (c.beard) { g.fillStyle = c.beard; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 70, 322); g.quadraticCurveTo(cx - 30, 296, cx, 312); g.quadraticCurveTo(cx + 30, 296, cx + 70, 322); g.quadraticCurveTo(cx, 312, cx - 70, 322); g.fill(); g.stroke(); }
  // eyes
  [-1, 1].forEach((s) => {
    const ex = cx + s * dx;
    const ix=ex+gaze[0]*13+1.1*Math.sin(f*.085),iy=eyeY+gaze[1]*12
    const lower=eyeY+31-e.low*24
    const top=eyeY-34+lid*(lower-eyeY+34)
    const edge=eyeY+(lower-eyeY)*lid
    const eye=new Path2D()
    eye.moveTo(ex-29,edge);eye.bezierCurveTo(ex-26,top-(edge-top)*.31,ex+26,top-(edge-top)*.31,ex+29,edge)
    eye.bezierCurveTo(ex+26,lower+.31*(lower-edge),ex-26,lower+.31*(lower-edge),ex-29,edge)
    g.save();g.clip(eye)
    const white=g.createLinearGradient(ex,top,ex,lower);white.addColorStop(0,'#b29580');white.addColorStop(.33,'#fff9ef');white.addColorStop(1,'#fdeedb')
    g.fillStyle=white;g.fill(eye)
    function disk(x:number,y:number,r:number,color:string|CanvasGradient){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
    const iris=g.createLinearGradient(ix,iy-20,ix,iy+20);iris.addColorStop(0,'#21100d');iris.addColorStop(.55,'#522919');iris.addColorStop(1,'#bc7332')
    disk(ix,iy,21,'#291715');disk(ix,iy,18.3,iris);disk(ix,iy-1,13.7,'#160f12')
    disk(ix-7,iy-9,6.6,'#fffbf4');disk(ix+9,iy+7,3.0,'#ffdda9')
    g.restore()
    g.strokeStyle=INK;g.lineWidth=lid>.65?7:6.4;g.beginPath();g.moveTo(ex-31,edge+1)
    g.bezierCurveTo(ex-26,top-(edge-top)*.31,ex+26,top-(edge-top)*.31,ex+31,edge-2);g.stroke()
    if(lid<.8){g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(ex+s*27,edge-3);g.lineTo(ex+s*37,edge-9);g.stroke()} // outer lash flick: reads at phone size
    g.strokeStyle='rgba(107,45,22,.48)';g.lineWidth=2.2;g.beginPath();g.moveTo(ex-20,lower-3);g.quadraticCurveTo(ex,lower+8,ex+18,lower-4);g.stroke()
    // brow
    const by = eyeY - eR * 1.8 - 1.2*Math.sin(f/23+s*.4) - talkO*7 - (s < 0 ? bro[0] : bro[1]), inner = [ex - s * eR * 1.0, by - e.bi * 3.0], outer = [ex + s * eR * 1.2, by - e.bo * 2.9 + 4];
    g.strokeStyle = shadeHex(c.brow ?? c.hair ?? c.beard ?? '#2a1a10', 0.8); g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(inner[0], inner[1]); g.quadraticCurveTo(ex + s * 4, Math.min(inner[1], outer[1]) - 12, outer[0], outer[1]); g.stroke();
  });
  // tears (15 Dec 2026, John 11:35): a wet track under each eye with a drop sliding down; only when a shot sets `tears`
  if (tears > 0) [-1, 1].forEach((s, i) => {
    const ex = cx + s * (dx + 10), y0 = eyeY + eR * 1.05, len = 78 * Math.min(1, tears); g.lineCap = 'round';
    g.strokeStyle = 'rgba(206,234,250,0.75)'; g.lineWidth = 9; g.beginPath(); g.moveTo(ex, y0); g.quadraticCurveTo(ex + s * 10, y0 + len * 0.5, ex + s * 8, y0 + len); g.stroke();
    const k = ((f / 55 + i * 0.45) % 1) * Math.min(1, tears), dy = y0 + 78 * k;
    g.fillStyle = '#e4f5ff'; g.strokeStyle = '#7aaac8'; g.lineWidth = 3; g.beginPath(); g.ellipse(ex + s * 8 * k, dy, 9, 13, 0, 0, 7); g.fill(); g.stroke();
  });
};

// 'reverent' (v7.1, prayer): softened brows, eyes lowered, mouth at rest
const EMO7: Record<string, EP> = {...EMO, reverent: {bi: 6, bo: -2, lid: 0.5, low: 0.08, mouth: 'flat', gx: 0, gy: 0.45, smile: 0.08}};
const FaceDecal: React.FC<{c: C3; R: number; f: number; emo: Emo; emo2?: Emo; mixT: number; talk?: boolean; talkO?: number; gaze?: [number, number]; id: string; tears?: number; shape?: string; eyeLead?: number}> = ({c, R, f, emo, emo2, mixT, talk, talkO: tIn, gaze, id, tears, shape, eyeLead = 0}) => {
  const {canvas, tex} = useMemo(() => { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return {canvas: cv, tex: t}; }, [id]);
  const E0 = EMO7[emo] ?? EMO.neutral, E1 = EMO7[emo2 ?? emo] ?? E0;
  const m = (k: keyof EP) => (E0[k] as number) + ((E1[k] as number) - (E0[k] as number)) * mixT;
  const e = {bi: m('bi'), bo: m('bo'), lid: m('lid'), low: m('low'), smile: m('smile'), gx: m('gx'), gy: m('gy'), mouth: '', mouthKind: mixT > 0.5 ? E1.mouth : E0.mouth};
  const offset=Array.from(id).reduce((sum,ch)=>(sum*31+ch.charCodeAt(0))%113,0);
  // v7: blinks at irregular times (2-5 s apart, sometimes a double blink) and on every change of feeling
  const hz=(n:number)=>{const x=Math.sin(n*127.1+offset*3.7)*43758.5;return x-Math.floor(x)};
  let blink=0; for(let k=Math.floor((f+offset)/96)-1;k<=Math.floor((f+offset)/96)+1;k++){const t0=k*96+hz(k)*70;blink=Math.max(blink,Math.exp(-Math.pow((f+offset)-t0,2)/3.2));if(hz(k+50)>.72)blink=Math.max(blink,Math.exp(-Math.pow((f+offset)-t0-9,2)/3.2))}
  // (v7.1: the blink tied to a change of feeling was removed: with a slow change it held the eyes half shut for seconds)
  // eye darts (saccades): tiny steps every 0.8-1.6 s, eased, so eyes look alive instead of fixed
  const sk=Math.floor((f+offset)/36),sw=Math.min(1,((f+offset)%36)/4),sv=(k:number,j:number)=>(hz(k*2+j)-.5)*.32;
  const sac:[number,number]=[sv(sk-1,0)+(sv(sk,0)-sv(sk-1,0))*sw,(sv(sk-1,1)+(sv(sk,1)-sv(sk-1,1))*sw)*.6];
  const talkO = tIn !== undefined ? tIn : talk ? 0.3 + 0.7 * Math.abs(Math.sin(f * 0.9)) * (0.5 + 0.5 * Math.abs(Math.sin(f * 0.27))) : 0;
  const gz=gaze ?? [e.gx, e.gy]; const bro:[number,number]=[talkO*6*(hz(Math.floor(f/40)+9)>.5?1:.3),talkO*6*(hz(Math.floor(f/40)+3)>.5?1:.3)];
  drawFace(canvas.getContext('2d')!, c, e, talkO, [Math.max(-1,Math.min(1,gz[0]+sac[0]+eyeLead)),gz[1]+sac[1]], e.lid+(1-e.lid)*Math.min(1,blink), tears, f, shape, bro);
  tex.needsUpdate = true;
  return <mesh><sphereGeometry args={[R * 1.004, 40, 30, Math.PI / 2 - 1.15, 2.3, 0.45, 2.05]} /><meshToonMaterial map={tex} transparent gradientMap={rampSkin()} emissive={warm(c.skin)} emissiveIntensity={0.09} depthWrite={false} polygonOffset polygonOffsetFactor={-2} /></mesh>;
};

export type Pose3 = 'stand' | 'walk' | 'run' | 'kneel' | 'sit';
export type Arm3 = 'down' | 'open' | 'pray' | 'reach' | 'bless' | 'heart' | 'gesture' | 'swing' | 'offer' | 'point' | 'clutch';
const T1 = 0.36, T2 = 0.35; // v7: longer thigh and shin (more natural proportions, same characters)
// v7 cycles: the body is lowest at contact (legs spread) and highest when the legs pass; hips roll and twist, shoulders counter-twist;
// the knee stays soft on the standing leg; idle standing shifts weight from one leg to the other.
type LegS = {legs: [number, number][]; lean: number; bounce: number; roll: number; twist: number; foot: number[]};
const legsFor = (P: Pose3, t: number): LegS => {
  if (P === 'walk') { const p = t * 0.19, k = (q: number) => 0.12 + Math.max(0, 0.78 * Math.sin(q - 1.1));
    return {legs: [[0.46 * Math.sin(p), k(p)], [-0.46 * Math.sin(p), k(p + Math.PI)]], lean: 0.06, bounce: 0.034 * (1 - Math.abs(Math.sin(p))), roll: 0.035 * Math.sin(p), twist: 0.11 * Math.sin(p),
      foot: [0.35 * Math.max(0, -Math.sin(p - 0.5)), 0.35 * Math.max(0, Math.sin(p - 0.5))]}; }
  if (P === 'run') { const p = t * 0.33, k = (q: number) => 0.4 + Math.max(0, 1.65 * Math.sin(q - 1.3));
    return {legs: [[0.95 * Math.sin(p) + 0.2, k(p)], [-0.95 * Math.sin(p) + 0.2, k(p + Math.PI)]], lean: 0.3, bounce: 0.085 * Math.abs(Math.cos(p)), roll: 0.03 * Math.sin(p), twist: 0.16 * Math.sin(p),
      foot: [0.5 * Math.max(0, -Math.sin(p - 0.4)), 0.5 * Math.max(0, Math.sin(p - 0.4))]}; }
  if (P === 'kneel') return {legs: [[1.28, 1.33], [-0.12, 1.62]], // v7.1: forward thigh slopes down so the knee sits under the drape; trailing knee under the hip
     lean: 0.1, bounce: 0, roll: 0, twist: 0, foot: [0, 0.6]};
  if (P === 'sit') return {legs: [[1.5, 1.5], [1.4, 1.45]], lean: 0, bounce: 0, roll: 0, twist: 0, foot: [0, 0]};
  const w = Math.sin(t / 70); // idle weight shift
  return {legs: [[0.03 + 0.03 * w, Math.max(0, 0.1 * w)], [-0.03 + 0.03 * w, Math.max(0, -0.1 * w)]], lean: 0, bounce: -0.006 * Math.abs(w), roll: 0.022 * w, twist: 0.02 * w, foot: [0, 0]};
};
// v7.1 (19 Dec 2026 fix): walk and run are driven by distance travelled, with 2-bone IK. A stance foot is locked in world space
// (it moves back exactly as fast as the body moves forward), the swing foot arcs forward, hip height comes from what the legs can reach.
const GAIT = {walk: {S: 1.04, beta: 0.62, lift: 0.1, zc: 0.0, nom: 0.965}, run: {S: 1.7, beta: 0.36, lift: 0.26, zc: -0.12, nom: 0.93}};
const sstep = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
type Gait = {legs: [number, number][]; hipY: number; foot: number[]; roll: number; twist: number; swing: number; zf: number[]};
const gait = (P: 'walk' | 'run', phase: number): Gait => { const G = GAIT[P], L = T1 + T2, legs: [number, number][] = [], foot: number[] = [], tg: [number, number][] = [];
  [0, 0.5].forEach((o) => { const q = ((phase + o) % 1 + 1) % 1; let z, y, pitch = 0;
    if (q < G.beta) { z = G.zc + G.S * (G.beta / 2 - q); y = 0; pitch = P === 'walk' ? 0.45 * sstep((q - G.beta + 0.14) / 0.14) : 0.3 * sstep((q - G.beta + 0.1) / 0.1); }
    else { const s = (q - G.beta) / (1 - G.beta); z = G.zc + G.S * (-G.beta / 2 + G.beta * sstep(s)); y = G.lift * Math.sin(Math.PI * s); pitch = (P === 'walk' ? 0.35 : 0.5) * (1 - s) - 0.15 * Math.sin(Math.PI * s * 0.9); }
    tg.push([z, y]); foot.push(pitch); });
  const ank = 0.05; let hip = G.nom * L + ank; tg.forEach(([z, y]) => { const r = L - 0.004; hip = Math.min(hip, y + ank + Math.sqrt(Math.max(0, r * r - z * z))); });
  tg.forEach(([z, y]) => { const dz = z, dy = hip - (y + ank), D = Math.min(L - 0.004, Math.hypot(dz, dy)); const ph0 = Math.atan2(dz, dy);
    const al = Math.acos(Math.min(1, Math.max(-1, (T1 * T1 + D * D - T2 * T2) / (2 * T1 * D)))), ga = Math.acos(Math.min(1, Math.max(-1, (T1 * T1 + T2 * T2 - D * D) / (2 * T1 * T2))));
    legs.push([ph0 + al, Math.PI - ga]); });
  const zr = (tg[0][0] - tg[1][0]) / G.S; // +: right leg (+x) forward
  return {legs, hipY: hip, foot, roll: 0.03 * Math.sin(2 * Math.PI * phase), twist: -0.14 * zr, swing: zr, zf: tg.map((t) => t[0])};
};
const backOut = (x: number) => { const c1 = 1.4, c3 = c1 + 1, y = x - 1; return 1 + c3 * y * y * y + c1 * y * y; }; // anticipation/overshoot for arm moves

export const Actor7: React.FC<{who: string; p: V3; rot?: number; f: number; pose?: Pose3; pose2?: Pose3; poseT?: number; arms?: Arm3; emo?: Emo; emo2?: Emo; mixT?: number;
  talk?: boolean; talkO?: number; gaze?: [number, number]; s?: number; headYaw?: number; headPitch?: number; lean?: number; id?: string; wind?: number; holds?: 'pouch' | 'bowl' | 'staff' | 'phone' | 'brick' | 'charger'; armBlend?: [Arm3, number]; tears?: number; shape?: string; rotVel?: number;
  /** world metres walked so far (drives the gait); rl = rotation lead/lag [eyes, head, shoulders, feet] minus pelvis; rv = turn speed now, 4 and 10 frames ago */ dist?: number; rl?: number[]; rv?: number[]}> =
  ({who, p, rot = 0, f, pose = 'stand', pose2, poseT = 0, arms = 'down', emo = 'neutral', emo2, mixT = 0, talk, talkO, gaze, s = 1, headYaw = 0, headPitch = 0, lean: leanIn = 0, id: idIn, wind = 1, holds, armBlend: abIn, tears, shape, rotVel = 0, dist, rl = [0, 0, 0, 0], rv = [0, 0, 0]}) => {
  const c0 = CAST5[who]; const c: C3 = {...c0, skin: rich(c0.skin)}; const id = idIn ?? who;
  const tk = talkO ?? (talk ? 0.3 + 0.35 * Math.abs(Math.sin(f * 0.21)) : 0); const nod = tk * 0.07;
  const armBlend: [Arm3, number] | undefined = abIn ? [abIn[0], backOut(Math.min(1, Math.max(0, abIn[1])))] : undefined;
  const H = c.h ?? 1, Wd = c.w ?? 1;
  const phase = (P: Pose3) => (dist !== undefined ? dist / (s * H) : f * 0.031 * (P === 'run' ? 1.7 : 1)) / (P === 'run' ? GAIT.run.S : GAIT.walk.S);
  const one = (P: Pose3) => { if (P === 'walk' || P === 'run') { const g = gait(P, phase(P)); return {legs: g.legs, lean: P === 'run' ? 0.24 : 0.045, hip: g.hipY, roll: g.roll, twist: g.twist, foot: g.foot, swing: g.swing, zf: g.zf}; }
    const l = legsFor(P, f); const ext = l.legs.map(([a, k]) => Math.max(T1 * Math.cos(a) + T2 * Math.cos(a - k) + 0.05, T1 * Math.cos(a) + 0.06));
    return {legs: l.legs, lean: l.lean, hip: Math.max(...ext) + l.bounce, roll: l.roll, twist: l.twist, foot: l.foot, swing: 0, zf: [0, 0]}; };
  const A = one(pose), B = one(pose2 ?? pose), pt = pose2 ? poseT : 0;
  const legs = A.legs.map((l, i) => [l[0] + (B.legs[i][0] - l[0]) * pt, l[1] + (B.legs[i][1] - l[1]) * pt]);
  const mixL = (k: 'roll' | 'twist' | 'swing') => A[k] * (1 - pt) + B[k] * pt;
  const roll = mixL('roll'), twist = mixL('twist'), swingK = mixL('swing'), foot = A.foot.map((v, i) => v * (1 - pt) + B.foot[i] * pt);
  const kneelW = (pose === 'kneel' ? 1 - pt : 0) + (pose2 === 'kneel' ? pt : 0);
  const dip = pose2 && pose2 !== pose ? Math.sin(Math.PI * Math.min(1, Math.max(0, pt))) : 0; // a pose change bends the body through it (anticipation)
  const lean = leanIn + A.lean + (B.lean - A.lean) * pt + dip * 0.12;
  const turnLead = Math.max(-0.5, Math.min(0.5, rotVel * 7)); // the head leads a turn, the body follows, the robe trails
  // hip height so the lowest point (foot or knee) touches the ground
  const hipY = A.hip * (1 - pt) + B.hip * pt;
  const breathe = kneelW > 0.9 ? Math.sin(f / 38) * 0.012 : Math.sin(f / 22) * 0.008; // quiet, slower breath while kneeling
  const torso = 0.53, sh = 0.2 * Wd, R = 0.212 * (c.head ?? 1);
  const cur = pt > 0.5 ? pose2 : pose;
  // v7: robe length and hem blend smoothly between poses (no broken robe when someone kneels on camera)
  const sL = (q?: Pose3) => q === 'run' ? 0.3 : q === 'kneel' ? hipY - 0.02 : q === 'sit' ? 0.38 : q === 'walk' ? hipY - 0.11 : hipY - 0.05;
  const hM = (q?: Pose3) => 0.28 * Wd + (c.flare ?? 0) * 0.085 + (q === 'kneel' ? 0.06 : 0); // kneeling: the drape below covers the legs instead of a stiff wide cone
  const skirtL = Math.round((sL(pose) * (1 - pt) + sL(pose2 ?? pose) * pt) * 200) / 200, hem = Math.round((hM(pose) * (1 - pt) + hM(pose2 ?? pose) * pt) * 200) / 200;
  const sway = Math.sin(f / 9) * 0.015 * wind * (1 - kneelW);
  const kw = Math.round(kneelW * 40) / 40;
  // leg lines in hip space for the walking drape: [hip x, knee z, knee y, ankle z, ankle y]
  const lw = Math.round((1 - kneelW) * ((pose === 'walk' || pose === 'run' ? 1 - pt : 0) + (pose2 === 'walk' || pose2 === 'run' ? pt : 0)) * 20) / 20;
  const LG = legs.map(([a2, k2], i) => { const kz = T1 * Math.sin(a2), ky = -T1 * Math.cos(a2); return [(i === 0 ? 1 : -1) * 0.085 * Wd, kz, ky, kz + T2 * Math.sin(a2 - k2), ky - T2 * Math.cos(a2 - k2)].map((v) => Math.round(v * 100) / 100); });
  const lkey = lw > 0 ? LG.flat().join(',') : '';
  const skirt = useMemo(() => { const g = lathe(([[0.0, 0], [0.19 * Wd + (c.belly ?? 0) * 0.05, 0], [0.21 * Wd + (c.belly ?? 0) * 0.05, -0.1], [hem * 0.9, -skirtL * 0.68], [hem, -skirtL], [hem - 0.012, -skirtL - 0.018], [0, -skirtL - 0.018]] as [number, number][]).reverse(), 0.1);
    if (kw > 0) { // kneel drape: the front panel is pushed out over the forward (+x) thigh and knee and hangs down over the shin; the back spreads over the trailing shin on the ground; nothing goes below the ground
      const P = g.attributes.position, kz = (T1 + 0.16) * kw;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); const u = Math.min(1, Math.max(0, -y / (skirtL + 0.02)));
        const fr = Math.max(0, z) / Math.max(1e-4, Math.hypot(x, z)), side = 0.55 + 0.45 * Math.max(-1, Math.min(1, x / 0.25));
        // v7.2: the cloth is pulled tight over the forward knee (a readable knee shape) and relaxes away from it
        const ka = Math.atan2(0.33, 0.085 * Wd), da = Math.atan2(Math.sin(Math.atan2(z, x) - ka), Math.cos(Math.atan2(z, x) - ka)), kn = Math.exp(-(da * da) / 0.16);
        const zf = z + Math.max(0, kz * fr * (0.35 + 0.65 * kn) * side * Math.min(1, 0.4 + u * 8)) + 0.09 * kw * kn * Math.sin(Math.PI * Math.min(1, u * 1.3));
        const bk = Math.max(0, -z) / Math.max(1e-4, Math.hypot(x, z)), zb = -0.17 * kw * bk * bk * Math.min(1, u * 1.6) * (0.55 - 0.45 * Math.max(-1, Math.min(1, x / 0.25)));
        P.setZ(i, zf + zb); P.setY(i, Math.max(y, -hipY + 0.012)); }
      g.computeVertexNormals(); }
    if (lw > 0) { // walking/running: the cloth is pushed out ahead of each knee and shin (it never cuts through the leg) and hangs behind the trailing leg
      const P = g.attributes.position;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z); if (r < 1e-4) continue; const al = Math.atan2(z, x); let r2 = r;
        LG.forEach(([lx, kz, ky, az, ay]) => { if (y > 0 || y < ay) return; const lz = y >= ky ? kz * (y / ky) : kz + (az - kz) * ((y - ky) / (ay - ky));
          const zz = lz + Math.sign(lz || 1) * 0.075, rl = Math.hypot(lx, zz), d = Math.atan2(Math.sin(al - Math.atan2(zz, lx)), Math.cos(al - Math.atan2(zz, lx))), w = Math.exp(-(d * d) / 0.28) * lw;
          r2 = Math.max(r2, r + Math.max(0, rl - r) * w); });
        if (r2 > r) { P.setX(i, x * r2 / r); P.setZ(i, z * r2 / r); } }
      g.computeVertexNormals(); }
    return g; }, [Wd, hem, skirtL, c.belly, kw, lkey]);
  const upper = useMemo(() => lathe([[0, 0], [0.185 * Wd + (c.belly ?? 0) * 0.06, 0], [0.19 * Wd + (c.belly ?? 0) * 0.07, 0.14], [0.205 * Wd, 0.33], [sh + 0.012, torso - 0.06], [sh - 0.02, torso - 0.01], [0.1, torso + 0.03], [0.065, torso + 0.05], [0, torso + 0.05]]), [Wd, sh, c.belly]); // v7: tapered waist, broader shoulder line
  const ph = f * (cur === 'run' ? 0.33 : 0.19); // only hair still uses this clock
  const AP: Record<Arm3, [number, number, number][]> = { // per arm: [out, forward, elbow]
    down: [[0.13, 0.05, 0.12], [0.13, 0.05, 0.12]], open: [[1.0, 0.35, 0.25], [1.0, 0.35, 0.25]], pray: [[0.3, 0.75, 1.75], [0.3, 0.75, 1.75]],
    reach: [[0.2, 1.25, 0.25], [0.2, 1.35, 0.15]], bless: [[0.13, 0.05, 0.12], [0.35, 0.85, 1.2]], heart: [[0.13, 0.05, 0.12], [0.15, 0.55, 2.0]],
    gesture: [[0.13, 0.05, 0.12], [0.45, 0.7 + Math.sin(f / 12) * 0.12, 0.7]],
    offer: [[0.13, 0.05, 0.12], [0.35, 1.05, 0.35]], point: [[0.13, 0.05, 0.12], [0.25, 1.45, 0.05]], clutch: [[0.25, 0.7, 1.65], [0.25, 0.7, 1.65]],
    swing: [[0.15, (cur === 'run' ? 1.0 : 0.5) * swingK, cur === 'run' ? 1.6 + 0.2 * swingK : 0.3 + 0.18 * Math.max(0, swingK)], [0.15, -(cur === 'run' ? 1.0 : 0.5) * swingK, cur === 'run' ? 1.6 - 0.2 * swingK : 0.3 + 0.18 * Math.max(0, -swingK)]], // opposite arm to leg, elbows bent
  };
  const armA = (cur === 'walk' || cur === 'run') && arms === 'down' ? AP.swing : AP[arms];
  const armP = (armBlend ? armA.map((a, i) => a.map((v, k) => v + (AP[armBlend[0]][i][k] - v) * armBlend[1])) : armA.map((a) => [...a])) as [number, number, number][];
    // v7.1: no automatic speech gestures (they read as repetitive swings). Gestures come from the shot data: one thought, one gesture, then stillness.
  if (cur === 'stand' && arms === 'down' && !armBlend) armP.forEach((a, i) => { a[1] += 0.03 * Math.sin(f / 70 + i); }); // arms settle with the weight shift
  if(who==='jesus'&&armBlend?.[0]==='offer'){
    const w=armBlend[1]
    armP[1]=[.13-.225*w,.05+.69*w,.12+1.36*w]
  }
  const robeC = c.robe, armC = c.blazer ?? c.robe;
  return <group position={p} rotation={[0, rot, 0]} scale={s * H}><group rotation={[0, twist, roll]}>
    {/* legs */}
    <group rotation={new THREE.Euler(-0, -twist, -roll, 'ZYX')}><group rotation={[0, rl[3], 0]}>{/* legs undo the pelvis sway so planted feet stay locked in world space; feet turn last */}
    {legs.map(([a, k], i) => { const d = i === 0 ? 1 : -1;
      return <group key={i} position={[d * 0.085 * Wd, hipY, 0]} rotation={[-a, 0, 0]}>
        <M g={<capsuleGeometry args={[c.pants ? 0.086 : 0.07, T1 - 0.05, 4, 14]} />} c={c.pants ?? shadeHex(c.under ?? c.robe, 0.92)} p={[0, -T1 / 2, 0]} ink={c.pants ? 1.06 : 1.12} />
        <group position={[0, -T1, 0]} rotation={[k, 0, 0]}>
          {c.pants ? <M g={<cylinderGeometry args={[0.074, 0.078, T2 - 0.02, 14]} />} c={c.pants} p={[0, -T2 / 2 + 0.02, 0]} ink={1.07} /> : <M g={<capsuleGeometry args={[0.038, T2 - 0.05, 4, 10]} />} c={shadeHex(c.skin, 0.9)} p={[0, -T2 / 2, 0]} ink={1.2} skin />}
          <group position={[0, -T2, 0]} rotation={[a - k + (foot[i] ?? 0), 0, 0]}>{c.pants ? <><M g={<sphereGeometry args={[1, 18, 12]} />} s={[0.066, 0.052, 0.125]} p={[0, 0.006, 0.045]} c={c.shoes ?? '#f2f0ea'} ink={1.06} /><M g={<capsuleGeometry args={[0.058, 0.12, 4, 14]} />} r={[Math.PI / 2, 0, 0]} s={[1.08, 1, 0.3]} p={[0, -0.026, 0.045]} c={shadeHex(c.shoes ?? '#f2f0ea', 0.8)} ink={1.05} /></> : <>            <M g={<capsuleGeometry args={[.053,.106,4,14]}/>} r={[Math.PI/2,0,0]} s={[1,1,.23]} p={[0,-.022,.05]} c="#482517" ink={1.09}/>
            <M g={<sphereGeometry args={[1,18,12]}/>} s={[.045,.029,.095]} p={[0,.007,.047]} c={c.skin} skin ink={1.03}/>
            {[.008,.088].map((z,j)=><mesh key={j} position={[0,-.011,z]} rotation={[0,j?-.16*d:.14*d,0]} scale={[1,.97,1]}><torusGeometry args={[.041,.010,7,20,Math.PI]}/><Toon c="#68351e"/></mesh>)}
            </>}</group>
        </group>
      </group>; })}</group></group>
    {/* skirt hangs from the hips; front trails the knees */}
    <group position={[0, hipY + breathe, 0]} rotation={[(sway - (legs[0][0] + legs[1][0]) * 0.1) * (1 - kneelW) - (A.zf[0] + A.zf[1]) * 0.0, -rv[1] * 5 + rv[2] * 2.5, -rv[1] * 1.2]}>
      {!c.pants ? (!DBG().noRobe && <M geo={skirt} c={c.under ?? robeC} ink={1.025} lined />) : <><M g={<sphereGeometry args={[0.19 * Wd, 22, 14]} />} s={[1, 0.62, 0.92]} p={[0, -0.02, 0]} c={c.skirt ?? c.pants} ink={1.03} />
        {c.skirt && cur !== 'kneel' && <M g={<cylinderGeometry args={[0.195 * Wd, 0.29 * Wd, 0.36, 28]} />} p={[0, -0.18, 0]} c={c.skirt} ink={1.03} />}</>}
      {c.trim && !c.pants && cur !== 'kneel' && <mesh position={[0, -skirtL + 0.035, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[hem - 0.005, 0.016, 6, 36]} /><Toon c={c.trim} /></mesh>}
    </group>
    {/* torso (leans from the hips) */}
    <group position={[0, hipY + breathe, 0]} rotation={[lean + (c.stoop ?? 0), -twist * 1.9 + rl[2], Math.sin(f / 31) * 0.015 - roll * 1.4]}>{/* shoulders counter-rotate against the pelvis; they lead a turn */}
      <M geo={upper} c={c.blazer ?? robeC} ink={1.03} />
      {c.blazer && <mesh position={[0, torso * 0.68, 0.176 * Wd]} rotation={[-0.1, 0, Math.PI]} scale={[1, 1, 0.42]}><coneGeometry args={[0.1, torso * 0.62, 20]} /><Toon c={robeC} /></mesh>}
      {c.tie && <group position={[0, torso * 0.66, 0.222 * Wd]} rotation={[-0.14, 0, 0]}><mesh position={[0, 0.1, 0.002]}><boxGeometry args={[0.04, 0.036, 0.02]} /><Toon c={c.tie} /></mesh><mesh position={[0, -0.03, 0]}><boxGeometry args={[0.044, 0.24, 0.012]} /><Toon c={c.tie} /></mesh></group>}
      {c.stripe && <mesh position={[0, torso * 0.52, 0]} scale={[1, 1, 1]}><cylinderGeometry args={[0.207 * Wd, 0.212 * Wd, 0.07, 36, 1, true]} /><Toon c={c.stripe} /></mesh>}
      {c.hood && <><mesh position={[0, torso + 0.015, -0.035]} rotation={[Math.PI / 2 - 0.25, 0, 0]} scale={[1.15, 1, 1.5]} castShadow><torusGeometry args={[0.115, 0.042, 10, 30]} /><Toon c={shadeHex(robeC, 0.9)} /></mesh>
        <M g={<boxGeometry args={[0.2 * Wd, 0.1, 0.02]} />} p={[0, 0.12, 0.205 * Wd]} c={shadeHex(robeC, 0.9)} ink={1.04} />{[-1, 1].map((q) => <mesh key={q} position={[q * 0.035, torso * 0.78, 0.185 * Wd]} rotation={[-0.2, 0, 0]}><cylinderGeometry args={[0.006, 0.006, 0.13, 6]} /><Toon c="#f2ead8" /></mesh>)}</>}
      {c.trim && <mesh position={[0, torso * 0.5, 0.2 * Wd]} ><boxGeometry args={[0.035, torso * 0.9, 0.02]} /><Toon c={c.trim} /></mesh>}
      {c.trim&&<group position={[0,torso*.5,.2*Wd+.011]}>
        {[-1,1].map(d=><mesh key={d} position={[d*.013,0,.001]}><boxGeometry args={[.002,.411,.001]}/><Toon c="#a76c22"/></mesh>)}
        {Array.from({length:12},(_,i)=><mesh key={i+10} rotation={[0,0,.7854]} position={[0,i*.032-.164,.001]}><boxGeometry args={[.011,.011,.001]}/><Toon c="#ffdb72"/></mesh>)}
      </group>}
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.2 * Wd + (c.belly ?? 0) * 0.06, c.pants ? 0.016 : 0.028, 8, 36]} /><Toon c={c.belt ?? (c.pants ? shadeHex(c.blazer ?? robeC, 0.86) : '#8a6a3a')} /></mesh>
      {c.mantle && <group rotation={[0, 0, -0.62]} position={[0, 0.28, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.02, 0.85, 1]}><torusGeometry args={[0.215 * Wd, 0.05, 8, 40]} /><Toon c={c.mantle} /></mesh></group>}
      {/* arms */}
      {armP.map(([out, fw, el], i) => { const d = i === 0 ? -1 : 1;
        return <group key={i} position={[d * sh, torso - 0.07, 0]} rotation={[-fw, 0, d * out]}>
          <M g={<cylinderGeometry args={[0.05, 0.068, 0.27, 12]} />} c={armC} p={[0, -0.13, 0]} ink={1.12} shadow={false} />
          <group position={[0, -0.26, 0]} rotation={[-el, 0, 0]}>
            {c.sleeves === 'long' ? <M g={<cylinderGeometry args={[0.062, 0.05, 0.19, 14]} />} c={armC} p={[0, -0.085, 0]} ink={1.08} shadow={false} /> : c.pants ? <M g={<cylinderGeometry args={[0.062, 0.075, 0.09, 12]} />} c={armC} p={[0, -0.02, 0]} ink={1.1} shadow={false} />
              : <M g={<cylinderGeometry args={[0.064, 0.098, 0.15, 16, 1, true]} />} c={armC} p={[0, -0.05, 0]} r={[0.04 * Math.sin(f / 11 + i), 0, 0]} ink={1.03} lined shadow={false} />}
            <M g={<capsuleGeometry args={[0.034, 0.15, 4, 10]} />} c={shadeHex(c.skin, 0.95)} p={[0, -0.12, 0]} ink={1.18} skin shadow={false} />
            <Hand d={d} color={c.skin} ring={c.rings} f={f} run={cur==='run'} walk={cur==='walk'} phase={ph}
              grip={(holds&&i===1)||arms==='clutch'} point={arms==='point'&&i===1}
              pray={arms==='pray'?1-(armBlend?.[1]??0):armBlend?.[0]==='pray'?armBlend[1]:0}
              offer={i===1?(arms==='offer'?1:armBlend?.[0]==='offer'?armBlend[1]:0):0}
              sad={emo2==='sad'?mixT:0}/>
            {c.trim&&[.047,.059].map((v,j)=><mesh key={j} position={[0,-v,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.074,.0035+j*.001,7,22]}/><Toon c={c.trim!}/></mesh>)}
            <group position={[0,-.245,.005]}>
              {i === 1 && holds === 'pouch' && <group position={[0, -0.09, 0.05]}><M g={<sphereGeometry args={[0.075, 14, 10]} />} c="#7a4a26" s={[1, 1.15, 0.9]} ink={1.08} /><mesh position={[0, 0.085, 0]}><cylinderGeometry args={[0.025, 0.035, 0.04, 8]} /><meshStandardMaterial color="#e6b434" metalness={0.8} roughness={0.3} /></mesh></group>}
              {/* 23 Dec 2026 (Genesis 11:3, q70): a baked mud brick in the right hand */}
              {i === 1 && holds === 'brick' && <group position={[0, -0.11, 0.05]} rotation={[0.2, 0, 0]}><mesh castShadow><boxGeometry args={[0.2, 0.07, 0.11]} /><meshStandardMaterial color="#a8643a" roughness={0.95} /></mesh></group>}
              {i === 1 && holds === 'charger' && <group position={[0, -0.1, 0.04]}><mesh castShadow><boxGeometry args={[0.05, 0.05, 0.044]} /><meshStandardMaterial color="#f2f2ee" roughness={0.4} /></mesh><mesh position={[0, -0.07, 0]}><cylinderGeometry args={[0.004, 0.004, 0.12, 5]} /><meshStandardMaterial color="#f2f2ee" /></mesh></group>}
              {i === 1 && holds === 'phone' && <group position={[0, -0.1, 0.035]} rotation={[Math.PI + 0.25, 0, 0]}><Phone /></group>}
              {i === 1 && holds === 'bowl' && <M g={<sphereGeometry args={[0.09, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />} c="#a0603a" p={[0, -0.06, 0.06]} ink={1.08} />}
              {i === 1 && holds === 'staff' && <mesh position={[0, -0.1, 0.02]}><cylinderGeometry args={[0.02, 0.02, 1.7, 6]} /><meshStandardMaterial color="#6a4628" /></mesh>}
            </group>
          </group>
        </group>; })}
      {/* head */}
      <mesh position={[0, torso + 0.07, 0]} castShadow><cylinderGeometry args={[0.056, 0.07, 0.12, 14]} /><Toon c={shadeHex(c.skin, 0.86)} skin /></mesh>
      {c.collar && <mesh position={[0, torso + 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.1, 0.03, 8, 28]} /><meshStandardMaterial color={c.collar} metalness={0.7} roughness={0.3} /></mesh>}
      <group position={[0, torso + 0.07 + R * 0.95, 0]} rotation={[headPitch + nod * Math.sin(f * 0.23) + Math.sin(f / 33) * 0.025, headYaw + (rl[1] - rl[2]) + Math.sin(f / 47) * 0.04 + twist * 0.9, Math.sin(f / 29) * 0.025 + tk * 0.07 * Math.sin(f / 41) + ((emo2 ?? emo) === 'compassion' || (emo2 ?? emo) === 'love' ? 0.06 * (emo2 ? mixT : 1) : 0) + roll]} scale={[c.hx ?? 1, c.hy ?? 1, 1]}>
        {c.hairStyle === 'long' && <>
          <M g={<sphereGeometry args={[R * 1.05, 28, 18, Math.PI * 0.95, Math.PI * 1.1, 0.15, Math.PI * 0.72]} />} c={c.hair!} p={[0, -0.03, -0.02]} s={[1.06, 1.22, 1.0]} ink={1.03} />
          {[-1, 1].map((d) => <M key={d} g={<capsuleGeometry args={[R * 0.2, R * 1.15, 4, 10]} />} c={c.hair!} p={[d * R * 0.86, -R * 0.62, -R * 0.12]} r={[0.12, 0, d * -0.12]} ink={1.06} />)}
          {[-1, 1].map((d) => <M key={'b' + d} g={<capsuleGeometry args={[R * 0.24, R * 1.0, 4, 10]} />} c={shadeHex(c.hair!, 0.92)} p={[d * R * 0.45, -R * 0.75, -R * 0.62]} r={[0.25, 0, 0]} ink={1.05} />)}
        </>}
        {c.hairStyle === 'long' && [-0.62, -0.22, 0.22, 0.62].map((x, j) => <M key={'bl' + j} g={<capsuleGeometry args={[R * 0.2, R * 0.9, 4, 10]} />} c={j % 2 ? shadeHex(c.hair!, 1.14) : shadeHex(c.hair!, 0.94)} p={[x * R, -R * 0.55, -R * 0.82 + Math.abs(x) * R * 0.25]} r={[0.32 + (cur === 'walk' ? 0.05 * Math.sin(ph * 2 + j) : 0) + Math.abs(turnLead) * 0.2, 0, x * 0.25 - turnLead * 0.25]} ink={1.04} />)}
        {c.hairStyle==='long'&&[-1,1].map(d=><group key={d} position={[d*R*.868,-R*.46,R*.17]} rotation={[.17+(cur==='walk'?.04*Math.sin(ph*2):0),0,d*.112+.016*Math.sin(f/9)-turnLead*.3]}>
          <M g={<sphereGeometry args={[1,16,24]}/>} s={[.049,.246,.069]} c={c.hair!} ink={1.024}/>
          <M g={<sphereGeometry args={[1,12,16]}/>} p={[d*.015,-.02,.045]} s={[.016,.191,.021]} c={shadeHex(c.hair!,1.48)} ink={0}/>
        </group>)}
        <M g={<sphereGeometry args={[R, 36, 28]} />} c={c.skin} s={[1, 1.06, 0.96]} ink={1.028} skin />
        <group scale={[1, 1.06, 0.96]}><FaceDecal c={c} R={R} f={f} emo={emo} emo2={emo2} mixT={mixT} talk={talk} talkO={talkO} gaze={gaze} id={id} tears={tears} shape={shape} eyeLead={Math.max(-0.8, Math.min(0.8, -(rl[0] - rl[1]) * 3))} /></group>
        {[-1, 1].map((d) => !c.wrap && !c.veil && c.hairStyle !== 'long' && <M key={d} g={<sphereGeometry args={[R * 0.2, 12, 10]} />} c={c.skin} p={[d * R * 0.98, -0.01, 0]} s={[0.55, 1, 0.8]} ink={1.1} skin />)}
        {c.beard && <M g={<sphereGeometry args={[R * 0.6, 20, 14]} />} c={c.beard} p={[0, -R * (c.beardStyle === 'long' ? 0.72 : 0.62), R * 0.02]} s={[1.0, c.beardStyle === 'long' ? 1.05 : 0.75, 0.75]} ink={1.04} />}
        {c.hair && c.hairStyle !== 'long' && !c.wrap && <M g={<sphereGeometry args={[R * 1.085, 28, 18, 0, Math.PI * 2, 0, Math.PI * (c.hairStyle === 'curly' ? 0.42 : 0.38)]} />} c={c.hair} p={[0, 0.012, -0.02]} r={[-0.42, 0, 0]} ink={1.03} />}
        {/* v7 hair: short hair gets sculpted clumps and a soft fringe line, curly hair gets coils, so each head has a readable silhouette */}
        {c.hair && c.hairStyle === 'short' && !c.wrap && Array.from({length: 7}).map((_, j) => { const a = (j / 7) * Math.PI * 2 + 0.3; return <M key={'hc' + j} g={<sphereGeometry args={[R * 0.34, 12, 9]} />} c={j % 2 ? shadeHex(c.hair!, 1.12) : c.hair!} p={[Math.cos(a) * R * 0.62, R * 0.72 + Math.sin(a * 2) * R * 0.04, Math.sin(a) * R * 0.62 - R * 0.12]} s={[1.15, 0.55, 1]} ink={1.04} />; })}
        {c.hair && c.hairStyle === 'curly' && !c.wrap && !c.puffs && Array.from({length: 16}).map((_, j) => { const a = j * 2.4, y = 0.5 + (j % 4) * 0.12; return <M key={'cc' + j} g={<icosahedronGeometry args={[R * 0.2, 1]} />} c={j % 3 ? c.hair! : shadeHex(c.hair!, 1.18)} p={[Math.cos(a) * R * (1.06 - y * 0.35), R * (0.3 + y * 0.6), Math.sin(a) * R * (1.06 - y * 0.35) - R * 0.14]} ink={1.05} />; })}
        {c.puffs && [-1, 1].map((d) => <group key={'pf' + d} position={[d * R * 0.86, R * 0.98, -R * 0.12]}><M g={<icosahedronGeometry args={[R * 0.46, 2]} />} c={c.hair!} ink={1.06} /><mesh position={[-d * R * 0.24, -R * 0.26, 0]} rotation={[Math.PI / 2, d * 0.75, 0]}><torusGeometry args={[R * 0.2, R * 0.06, 8, 20]} /><Toon c={c.puffs!} /></mesh></group>)}
        {c.hairStyle === 'long' && <>
          {[-1, 1].map((d) => <M key={d} g={<sphereGeometry args={[R * 1.045, 24, 16, d > 0 ? 0 : Math.PI, Math.PI, 0, Math.PI * 0.34]} />} c={c.hair!} p={[d * 0.004, 0.014, -0.01]} r={[-0.38, 0, d * 0.03]} ink={1.03} />)}
        </>}
        {(c.wrap || c.veil) && <>
          <M g={<sphereGeometry args={[R * 1.12, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5]} />} c={c.wrap ?? c.veil!} p={[0, 0.005, -0.025]} r={[-0.3, 0, 0]} ink={1.03} />
          <mesh position={[0, -R * 0.55, -R * 0.35]} castShadow><cylinderGeometry args={[R * 1.02, R * (c.veil ? 1.45 : 1.25), R * (c.veil ? 1.9 : 1.3), 24, 1, true, Math.PI * 0.62, Math.PI * 0.76]} /><Toon c={shadeHex(c.wrap ?? c.veil!, 0.92)} side={THREE.DoubleSide} /></mesh>
          {/* v7: the cloth frames the face with a folded edge and falls to the shoulders on both sides (stronger silhouette) */}
          {[-1, 1].map((d) => <M key={'dr' + d} g={<capsuleGeometry args={[R * 0.26, R * (c.veil ? 1.5 : 1.0), 4, 12]} />} c={shadeHex(c.wrap ?? c.veil!, 0.96)} p={[d * R * 0.93, -R * (c.veil ? 0.95 : 0.62), -R * 0.22]} r={[0.1 + Math.min(0.3, Math.abs(rv[1]) * 4), -rv[1] * 4 + rv[2] * 2.2, d * (0.12 + 0.02 * Math.sin(f / 13)) - rv[1] * 2.5 + rv[2] * 1.2]} s={[0.42, 1, 1.45]} ink={1.03} />)}
          {c.band && <mesh position={[0, R * 0.42, R * 0.06]} rotation={[Math.PI / 2 - 0.42, 0, 0]}><torusGeometry args={[R * 0.97, R * 0.07, 8, 36]} /><Toon c={c.band} /></mesh>}
        </>}
        {c.circlet && <group position={[0, R * 0.45, 0.01]} rotation={[Math.PI / 2 - 0.3, 0, 0]}><mesh><torusGeometry args={[R * 0.99, R * 0.055, 8, 40]} /><meshStandardMaterial color="#f0c040" metalness={0.7} roughness={0.25} /></mesh>
          <mesh position={[0, R * 0.99, 0]}><octahedronGeometry args={[R * 0.1]} /><meshStandardMaterial color="#d0202a" metalness={0.3} roughness={0.2} /></mesh></group>}
      </group>
    </group>
  </group></group>;
};
