import {Hand} from './HandsV6';
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {EMO, Emo, EP} from '../ka/Actor';
export type {Emo};

// KA engine v5 (8 Dec 2026): redesigned cast (taller, individual head shapes, modelled hair locks, robe folds,
// props in hand, audio-driven talking + nods). Built on the v3/v4 rig:
// KA engine v3 (7 Dec 2026): true 3D toon characters for the 2.5D/3D hybrid look learned from the reference
// (solid 3D bodies + hand-drawn faces, real cast shadows, real camera). Cel-shaded (3-step toon ramp) with an
// ink outline (inverted hull). Articulated hips/knees/feet and shoulders/elbows/hands; run/walk/kneel/sit with
// blending; the face is a canvas drawing (eyes with gaze + lids, brows, 8 mouth shapes, beard/mustache) wrapped
// on the front of the head, so turning the body gives real profile and back views.
type V3 = [number, number, number];
export type C3 = {skin: string; robe: string; under?: string; trim?: string; belt?: string; mantle?: string; hair?: string; hairStyle?: 'short' | 'long' | 'curly';
  beard?: string; beardStyle?: 'short' | 'full' | 'long'; wrap?: string; band?: string; veil?: string; circlet?: boolean; h?: number; w?: number; head?: number; belly?: number; flare?: number; brow?: string;
  hx?: number; hy?: number; collar?: string; rings?: boolean; stoop?: number};
export const CAST5: Record<string, C3> = {
  // Jesus: calm, warm; white tunic, blue mantle over one shoulder, shoulder-length dark hair parted at the centre, full short beard
  jesus: {skin: '#a8744e', robe: '#f1e8d6', mantle: '#3a64a0', belt: '#b89a5a', hair: '#4a2e1a', hairStyle: 'long', beard: '#4a2e1a', beardStyle: 'full', h: 1.1, hx: 0.94, hy: 1.1},
  // the rich young ruler: young, clean-shaven, crimson and gold, gold collar, rings, circlet
  ruler: {skin: '#c08a60', robe: '#8e1a2e', trim: '#e6b434', belt: '#e6b434', under: '#5e1020', collar: '#e6b434', rings: true, hair: '#1e140e', hairStyle: 'short', circlet: true, h: 1.08, w: 0.88, hx: 0.96, hy: 1.04},
  peter: {skin: '#a06c46', robe: '#2f5d8a', under: '#5a4632', belt: '#8a6a3a', wrap: '#d8c8a0', band: '#2f5d8a', beard: '#5e4c40', beardStyle: 'full', brow: '#5a5a60', w: 1.18, belly: 1, h: 1.04, hx: 1.08, hy: 0.96},
  john: {skin: '#c08a5e', robe: '#e6d8bc', under: '#cc5a2a', belt: '#8a4a1a', hair: '#4a2a18', hairStyle: 'curly', h: 1.0, w: 0.9, hx: 0.95, hy: 1.02},
  james: {skin: '#b07a50', robe: '#2e7a78', mantle: '#e8dcc0', belt: '#8a6a3a', wrap: '#efe3c8', band: '#2e7a78', beard: '#2a1a10', beardStyle: 'full', h: 1.09, hx: 0.92, hy: 1.1},
  andrew: {skin: '#94603e', robe: '#5a6e3a', belt: '#3a2a1a', wrap: '#d8c8a0', band: '#5a6e3a', beard: '#2a1a10', beardStyle: 'short', h: 1.05, w: 1.0, hx: 1.0, hy: 1.0},
  // Philip (John 14:8, added 12 Dec 2026 for q84): younger, short beard, ochre robe with a rust band
  philip: {skin: '#b48058', robe: '#b8862e', belt: '#5a3a1a', wrap: '#e8dcc0', band: '#9a4a2a', hair: '#3a2214', hairStyle: 'short', beard: '#3a2214', beardStyle: 'short', h: 1.03, w: 0.95, hx: 0.97, hy: 1.02},
  servant: {skin: '#7a4e34', robe: '#c8b894', belt: '#6a4a2a', hair: '#1a120e', hairStyle: 'short', w: 0.95, h: 1.0},
  villager: {skin: '#8a5a3c', robe: '#7a6a4a', belt: '#4a3a2a', wrap: '#d8cca8', band: '#7a3a2a', beard: '#2a1a10', beardStyle: 'short', h: 1.03},
  villwoman: {skin: '#b07a50', robe: '#6a4a7a', belt: '#c8a050', veil: '#e8dcc0', h: 0.98, flare: 0.6, hx: 0.94, hy: 1.04},
  beggar: {skin: '#8a5a3c', robe: '#8a7a62', belt: '#5a4a3a', wrap: '#a89a80', band: '#5a4a3a', beard: '#9a9aa0', beardStyle: 'long', brow: '#9a9aa0', h: 0.98, stoop: 0.2},
  elder: {skin: '#c99067', robe: '#e8dcc0', under: '#3f6aa0', belt: '#3f6aa0', wrap: '#f4ecd8', band: '#3f6aa0', beard: '#ecebf2', beardStyle: 'long', brow: '#ecebf2', h: 1.0, stoop: 0.12},
  // long-form lf01 (12 Dec 2026): Mara (young woman, slate-blue robe, cream veil), Ruth (her friend, terracotta robe, ochre veil),
  // Elijah (prophet: rough brown garment, leather belt, mantle, long greying beard)
  mara: {skin: '#b88056', robe: '#4a6e8e', belt: '#c8a050', veil: '#eadcc0', h: 0.97, flare: 0.6, hx: 0.93, hy: 1.05},
  // Mara wearing Ruth's ochre cloak over her shoulders (lf03, Galatians 3:27 picture); the engine reads the `mara` voice for lip sync
  mara_cloak: {skin: '#b88056', robe: '#4a6e8e', mantle: '#d8a848', belt: '#c8a050', veil: '#eadcc0', h: 0.97, flare: 0.6, hx: 0.93, hy: 1.05},
  ruth: {skin: '#8a5a3c', robe: '#a8502e', belt: '#e8c060', veil: '#d8a848', h: 0.99, flare: 0.65, hx: 0.96, hy: 1.02},
  elijah: {skin: '#9a6a44', robe: '#6a4a2a', belt: '#3a2414', mantle: '#8a7450', hair: '#4a4040', hairStyle: 'long', beard: '#5a5050', beardStyle: 'long', brow: '#4a4040', h: 1.05, w: 1.02},
  // Genesis 3 (13 Dec 2026): Adam and Eve in simple plain garments (family audience); Zacchaeus (Luke 19), short, rich tax collector
  adam: {skin: '#a87450', robe: '#8a9a5a', belt: '#5a4a2a', hair: '#2a1a10', hairStyle: 'curly', beard: '#2a1a10', beardStyle: 'short', h: 1.04, w: 1.0},
  eve: {skin: '#b88056', robe: '#c8b880', belt: '#7a8a3a', hair: '#3a2214', hairStyle: 'long', h: 0.97, flare: 0.6, hx: 0.93, hy: 1.05},
  zacchaeus: {skin: '#b88a60', robe: '#2e6a5e', trim: '#e6b434', belt: '#e6b434', under: '#1e4a40', rings: true, hair: '#1e140e', hairStyle: 'short', beard: '#1e140e', beardStyle: 'short', h: 0.82, w: 1.02, head: 1.06},
  // Lazarus (15 Dec 2026, q56 John 11): plain linen burial clothes and head cloth, face uncovered so he reads as alive
  lazarus: {skin: '#a87a56', robe: '#ece4d0', belt: '#cfc4a6', wrap: '#f2ead8', band: '#cfc4a6', beard: '#3a2214', beardStyle: 'short', h: 1.03, hx: 0.97, hy: 1.03},
  // John the Baptist (John 1:29; Matt 3:4, added 16 Dec 2026 for q57): rough camel-hair garment, leather belt, long dark hair and beard
  baptist: {skin: '#94603e', robe: '#8a6238', belt: '#3a2414', hair: '#2a1a10', hairStyle: 'long', beard: '#2a1a10', beardStyle: 'long', h: 1.07, w: 0.98, hx: 0.96, hy: 1.06},
  // Cain and Abel (Genesis 4, added 17 Dec 2026 for q67): Cain the farmer, broad, dark rust robe, short black hair; Abel the shepherd, slimmer, cream and green, curly hair
  cain: {skin: '#a06c48', robe: '#7a3a24', under: '#4a2a1c', belt: '#2a1a12', hair: '#17100c', hairStyle: 'short', h: 1.08, w: 1.1, hx: 1.02, hy: 1.02},
  abel: {skin: '#b07a52', robe: '#e4d8b8', under: '#7a8a4e', belt: '#6a7a3e', hair: '#4a2e1c', hairStyle: 'curly', h: 1.0, w: 0.92, hx: 0.96, hy: 1.03},
  // an angel (Luke 2, added 17 Dec 2026 for q58): a man in shining white, no wings (Luke mentions none)
  angel: {skin: '#b88862', robe: '#fffdf4', under: '#f6eed8', belt: '#e6b434', trim: '#e6c460', hair: '#2e1e14', hairStyle: 'short', h: 1.14, w: 0.96, hx: 0.95, hy: 1.08},
  angelb: {skin: '#8a5a3c', robe: '#fffdf4', under: '#f6eed8', belt: '#e6b434', trim: '#e6c460', hair: '#17100c', hairStyle: 'curly', h: 1.1, w: 0.98, hx: 0.97, hy: 1.05},
  child: {skin: '#8a5a3c', robe: '#efe3c8', under: '#c0532e', belt: '#c0532e', hair: '#1e140e', hairStyle: 'curly', h: 0.64, head: 1.12},
};
export const CAST3K = CAST5;

const INK = '#1c1418';
// v4 (8 Dec 2026): softer 4-step ramps; skin gets the softest ramp so faces never split half-dark
const RAMPS: Record<string, THREE.DataTexture> = {};
const mk = (k: string, v: number[], smooth = false) => { if (RAMPS[k]) return RAMPS[k]; const d = new Uint8Array(v.flatMap((x) => [x, x, x, 255]));
  const t = new THREE.DataTexture(d, v.length, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = smooth ? THREE.LinearFilter : THREE.NearestFilter; t.needsUpdate = true; return (RAMPS[k] = t); };
const ramp = () => mk('cloth', [138, 182, 222, 255]);
const rampSkin = () => mk('skin', [188, 214, 236, 250, 255], true); // smooth: no hard bands across faces
export const Toon: React.FC<{c: string; side?: THREE.Side; skin?: boolean}> = ({c, side, skin}) => <meshToonMaterial color={c} gradientMap={skin ? rampSkin() : ramp()} side={side} />;
const InkM = () => <meshBasicMaterial color={INK} side={THREE.BackSide} />;

// mesh + inverted-hull outline
const M: React.FC<{g: React.ReactNode; c: string; p?: V3; r?: V3; s?: V3 | number; ink?: number; shadow?: boolean; skin?: boolean}> = ({g, c, p, r, s, ink = 1.06, shadow = true, skin}) => {
  const sc = typeof s === 'number' ? [s, s, s] as V3 : s ?? [1, 1, 1];
  return <group position={p} rotation={r}>
    <mesh scale={sc} castShadow={shadow} receiveShadow={!skin}>{g}<Toon c={c} skin={skin} /></mesh>
    {ink > 0 && <mesh scale={sc.map((v) => v * ink) as V3}>{g}<InkM /></mesh>}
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
const drawFace = (g: CanvasRenderingContext2D, c: C3, e: EP & {mouthKind: string}, talkO: number, gaze: [number, number], lid: number, tears = 0, f = 0) => {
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
    g.beginPath(); g.moveTo(cx - 175, 290); g.quadraticCurveTo(cx - 175, bl, cx, bl); g.quadraticCurveTo(cx + 175, bl, cx + 175, 290);
    g.quadraticCurveTo(cx + 135, 345, cx + 80, 340); g.quadraticCurveTo(cx, 392, cx - 80, 340); g.quadraticCurveTo(cx - 135, 345, cx - 175, 290); g.fill(); g.stroke();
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
  if(talkO>.055){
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
    disk(ix-6,iy-8,5.6,'#fffbf4');disk(ix+9,iy+6,2.4,'#ffdda9')
    g.restore()
    g.strokeStyle=INK;g.lineWidth=lid>.65?6:4.8;g.beginPath();g.moveTo(ex-29,edge)
    g.bezierCurveTo(ex-26,top-(edge-top)*.31,ex+26,top-(edge-top)*.31,ex+29,edge);g.stroke()
    g.strokeStyle='rgba(107,45,22,.48)';g.lineWidth=2.2;g.beginPath();g.moveTo(ex-20,lower-3);g.quadraticCurveTo(ex,lower+8,ex+18,lower-4);g.stroke()
    // brow
    const by = eyeY - eR * 1.8 - 2.2*Math.sin(f/9+s*.4)-talkO*5.8, inner = [ex - s * eR * 1.0, by - e.bi * 2.2], outer = [ex + s * eR * 1.15, by - e.bo * 2.2 + 4];
    g.strokeStyle = shadeHex(c.brow ?? c.hair ?? c.beard ?? '#2a1a10', 0.8); g.lineWidth = 13; g.beginPath(); g.moveTo(inner[0], inner[1]); g.quadraticCurveTo(ex, Math.min(inner[1], outer[1]) - 10, outer[0], outer[1]); g.stroke();
  });
  // tears (15 Dec 2026, John 11:35): a wet track under each eye with a drop sliding down; only when a shot sets `tears`
  if (tears > 0) [-1, 1].forEach((s, i) => {
    const ex = cx + s * (dx + 10), y0 = eyeY + eR * 1.05, len = 78 * Math.min(1, tears); g.lineCap = 'round';
    g.strokeStyle = 'rgba(206,234,250,0.75)'; g.lineWidth = 9; g.beginPath(); g.moveTo(ex, y0); g.quadraticCurveTo(ex + s * 10, y0 + len * 0.5, ex + s * 8, y0 + len); g.stroke();
    const k = ((f / 55 + i * 0.45) % 1) * Math.min(1, tears), dy = y0 + 78 * k;
    g.fillStyle = '#e4f5ff'; g.strokeStyle = '#7aaac8'; g.lineWidth = 3; g.beginPath(); g.ellipse(ex + s * 8 * k, dy, 9, 13, 0, 0, 7); g.fill(); g.stroke();
  });
};

const FaceDecal: React.FC<{c: C3; R: number; f: number; emo: Emo; emo2?: Emo; mixT: number; talk?: boolean; talkO?: number; gaze?: [number, number]; id: string; tears?: number}> = ({c, R, f, emo, emo2, mixT, talk, talkO: tIn, gaze, id, tears}) => {
  const {canvas, tex} = useMemo(() => { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return {canvas: cv, tex: t}; }, [id]);
  const E0 = EMO[emo], E1 = EMO[emo2 ?? emo];
  const m = (k: keyof EP) => (E0[k] as number) + ((E1[k] as number) - (E0[k] as number)) * mixT;
  const e = {bi: m('bi'), bo: m('bo'), lid: m('lid'), low: m('low'), smile: m('smile'), gx: m('gx'), gy: m('gy'), mouth: '', mouthKind: mixT > 0.5 ? E1.mouth : E0.mouth};
  const offset=Array.from(id).reduce((sum,ch)=>(sum*31+ch.charCodeAt(0))%113,0);
  const blink=Math.exp(-Math.pow(((f+offset)%113)-56,2)/3.8);
  const talkO = tIn !== undefined ? tIn : talk ? 0.3 + 0.7 * Math.abs(Math.sin(f * 0.9)) * (0.5 + 0.5 * Math.abs(Math.sin(f * 0.27))) : 0;
  drawFace(canvas.getContext('2d')!, c, e, talkO, gaze ?? [e.gx, e.gy], e.lid+(1-e.lid)*blink, tears, f);
  tex.needsUpdate = true;
  return <mesh><sphereGeometry args={[R * 1.004, 40, 30, Math.PI / 2 - 1.15, 2.3, 0.45, 2.05]} /><meshToonMaterial map={tex} transparent gradientMap={rampSkin()} depthWrite={false} polygonOffset polygonOffsetFactor={-2} /></mesh>;
};

export type Pose3 = 'stand' | 'walk' | 'run' | 'kneel' | 'sit';
export type Arm3 = 'down' | 'open' | 'pray' | 'reach' | 'bless' | 'heart' | 'gesture' | 'swing' | 'offer' | 'point' | 'clutch';
const T1 = 0.34, T2 = 0.33; // thigh, shin
const legsFor = (P: Pose3, t: number): {legs: [number, number][]; lean: number; bounce: number} => {
  if (P === 'walk') { const p = t * 0.2; return {legs: [[0.42 * Math.sin(p), Math.max(0, 0.7 * Math.sin(p - 1.2))], [-0.42 * Math.sin(p), Math.max(0, 0.7 * Math.sin(p + Math.PI - 1.2))]], lean: 0.05, bounce: Math.abs(Math.sin(p)) * 0.03}; }
  if (P === 'run') { const p = t * 0.34; return {legs: [[0.85 * Math.sin(p) + 0.15, 0.35 + Math.max(0, 1.5 * Math.sin(p - 1.4))], [-0.85 * Math.sin(p) + 0.15, 0.35 + Math.max(0, 1.5 * Math.sin(p + Math.PI - 1.4))]], lean: 0.26, bounce: Math.abs(Math.sin(p)) * 0.07}; }
  if (P === 'kneel') return {legs: [[1.45, 1.5], [-0.15, 1.62]], lean: 0.06, bounce: 0};
  if (P === 'sit') return {legs: [[1.5, 1.5], [1.4, 1.45]], lean: 0, bounce: 0};
  return {legs: [[0.03, 0], [-0.03, 0]], lean: 0, bounce: 0};
};

export const Actor6: React.FC<{who: string; p: V3; rot?: number; f: number; pose?: Pose3; pose2?: Pose3; poseT?: number; arms?: Arm3; emo?: Emo; emo2?: Emo; mixT?: number;
  talk?: boolean; talkO?: number; gaze?: [number, number]; s?: number; headYaw?: number; headPitch?: number; lean?: number; id?: string; wind?: number; holds?: 'pouch' | 'bowl' | 'staff'; armBlend?: [Arm3, number]; tears?: number}> =
  ({who, p, rot = 0, f, pose = 'stand', pose2, poseT = 0, arms = 'down', emo = 'neutral', emo2, mixT = 0, talk, talkO, gaze, s = 1, headYaw = 0, headPitch = 0, lean: leanIn = 0, id: idIn, wind = 1, holds, armBlend, tears}) => {
  const c = CAST5[who]; const id = idIn ?? who; const nod = (talkO ?? 0) * 0.06;
  const H = c.h ?? 1, Wd = c.w ?? 1;
  const A = legsFor(pose, f), B = legsFor(pose2 ?? pose, f), pt = pose2 ? poseT : 0;
  const legs = A.legs.map((l, i) => [l[0] + (B.legs[i][0] - l[0]) * pt, l[1] + (B.legs[i][1] - l[1]) * pt]);
  const lean = leanIn + A.lean + (B.lean - A.lean) * pt, bounce = A.bounce * (1 - pt) + B.bounce * pt;
  // hip height so the lowest point (foot or knee) touches the ground
  const ext = legs.map(([a, k]) => Math.max(T1 * Math.cos(a) + T2 * Math.cos(a - k) + 0.05, T1 * Math.cos(a) + 0.06));
  const hipY = Math.max(...ext) + bounce;
  const breathe = Math.sin(f / 22) * 0.008;
  const torso = 0.5, sh = 0.19 * Wd, R = 0.228 * (c.head ?? 1);
  const cur = pt > 0.5 ? pose2 : pose;
  const skirtL = cur === 'run' ? 0.3 : cur === 'kneel' ? hipY - 0.02 : cur === 'sit' ? 0.38 : hipY - 0.05;
  const hem = 0.27 * Wd + (c.flare ?? 0) * 0.08 + (cur === 'kneel' ? 0.16 : 0);
  const sway = Math.sin(f / 9) * 0.015 * wind;
  const skirt = useMemo(() => lathe(([[0.0, 0], [0.19 * Wd + (c.belly ?? 0) * 0.05, 0], [0.21 * Wd + (c.belly ?? 0) * 0.05, -0.1], [hem * 0.92, -skirtL * 0.7], [hem, -skirtL], [hem - 0.01, -skirtL - 0.015], [0, -skirtL - 0.015]] as [number, number][]).reverse(), 0.07), [Wd, hem, skirtL, c.belly]);
  const upper = useMemo(() => lathe([[0, 0], [0.19 * Wd + (c.belly ?? 0) * 0.06, 0], [0.205 * Wd + (c.belly ?? 0) * 0.07, 0.16], [0.2 * Wd, 0.32], [sh, torso - 0.04], [0.11, torso + 0.02], [0.07, torso + 0.05], [0, torso + 0.05]]), [Wd, sh, c.belly]);
  const ph = f * (cur === 'run' ? 0.34 : 0.2);
  const AP: Record<Arm3, [number, number, number][]> = { // per arm: [out, forward, elbow]
    down: [[0.13, 0.05, 0.12], [0.13, 0.05, 0.12]], open: [[1.0, 0.35, 0.25], [1.0, 0.35, 0.25]], pray: [[0.3, 0.75, 1.75], [0.3, 0.75, 1.75]],
    reach: [[0.2, 1.25, 0.25], [0.2, 1.35, 0.15]], bless: [[0.13, 0.05, 0.12], [0.35, 0.85, 1.2]], heart: [[0.13, 0.05, 0.12], [0.15, 0.55, 2.0]],
    gesture: [[0.13, 0.05, 0.12], [0.45, 0.7 + Math.sin(f / 12) * 0.12, 0.7]],
    offer: [[0.13, 0.05, 0.12], [0.35, 1.05, 0.35]], point: [[0.13, 0.05, 0.12], [0.25, 1.45, 0.05]], clutch: [[0.25, 0.7, 1.65], [0.25, 0.7, 1.65]],
    swing: [[0.15, (cur === 'run' ? 0.9 : 0.4) * Math.sin(ph), cur === 'run' ? 1.5 : 0.3], [0.15, -(cur === 'run' ? 0.9 : 0.4) * Math.sin(ph), cur === 'run' ? 1.5 : 0.3]],
  };
  const armA = (cur === 'walk' || cur === 'run') && arms === 'down' ? AP.swing : AP[arms];
  const armP = armBlend ? armA.map((a, i) => a.map((v, k) => v + (AP[armBlend[0]][i][k] - v) * armBlend[1])) as [number, number, number][] : armA;
  if(who==='jesus'&&armBlend?.[0]==='offer'){
    const w=armBlend[1]
    armP[1]=[.13-.225*w,.05+.69*w,.12+1.36*w]
  }
  const robeC = c.robe;
  return <group position={p} rotation={[0, rot, 0]} scale={s * H}>
    {/* legs */}
    {legs.map(([a, k], i) => { const d = i === 0 ? 1 : -1;
      return <group key={i} position={[d * 0.085 * Wd, hipY, 0]} rotation={[-a, 0, 0]}>
        <M g={<capsuleGeometry args={[0.07, T1 - 0.05, 4, 10]} />} c={shadeHex(c.under ?? c.robe, 0.92)} p={[0, -T1 / 2, 0]} ink={1.12} />
        <group position={[0, -T1, 0]} rotation={[k, 0, 0]}>
          <M g={<capsuleGeometry args={[0.038, T2 - 0.05, 4, 10]} />} c={shadeHex(c.skin, 0.9)} p={[0, -T2 / 2, 0]} ink={1.2} skin />
          <group position={[0, -T2, 0]} rotation={[a - k, 0, 0]}>            <M g={<capsuleGeometry args={[.053,.106,4,14]}/>} r={[Math.PI/2,0,0]} s={[1,1,.23]} p={[0,-.022,.05]} c="#482517" ink={1.09}/>
            <M g={<sphereGeometry args={[1,18,12]}/>} s={[.045,.029,.095]} p={[0,.007,.047]} c={c.skin} skin ink={1.03}/>
            {[.008,.088].map((z,j)=><mesh key={j} position={[0,-.011,z]} rotation={[0,j?-.16*d:.14*d,0]} scale={[1,.97,1]}><torusGeometry args={[.041,.010,7,20,Math.PI]}/><Toon c="#68351e"/></mesh>)}
            </group>
        </group>
      </group>; })}
    {/* skirt hangs from the hips; front swings with the knees */}
    <group position={[0, hipY + breathe, 0]} rotation={[sway - (legs[0][0] + legs[1][0]) * 0.12, 0, 0]}>
      <M g={<primitive object={skirt} attach="geometry" />} c={c.under ?? robeC} ink={1.025} />
      {c.trim && cur !== 'kneel' && <mesh position={[0, -skirtL + 0.035, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[hem - 0.005, 0.016, 6, 36]} /><Toon c={c.trim} /></mesh>}
    </group>
    {/* torso (leans from the hips) */}
    <group position={[0, hipY + breathe, 0]} rotation={[lean + (c.stoop ?? 0), 0, Math.sin(f / 31) * 0.015]}>
      <M g={<primitive object={upper} attach="geometry" />} c={robeC} ink={1.03} />
      {c.trim && <mesh position={[0, torso * 0.5, 0.2 * Wd]} ><boxGeometry args={[0.035, torso * 0.9, 0.02]} /><Toon c={c.trim} /></mesh>}
      {c.trim&&<group position={[0,torso*.5,.2*Wd+.011]}>
        {[-1,1].map(d=><mesh key={d} position={[d*.013,0,.001]}><boxGeometry args={[.002,.411,.001]}/><Toon c="#a76c22"/></mesh>)}
        {Array.from({length:12},(_,i)=><mesh key={i+10} rotation={[0,0,.7854]} position={[0,i*.032-.164,.001]}><boxGeometry args={[.011,.011,.001]}/><Toon c="#ffdb72"/></mesh>)}
      </group>}
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.2 * Wd + (c.belly ?? 0) * 0.06, 0.028, 8, 36]} /><Toon c={c.belt ?? '#8a6a3a'} /></mesh>
      {c.mantle && <group rotation={[0, 0, -0.62]} position={[0, 0.28, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.02, 0.85, 1]}><torusGeometry args={[0.215 * Wd, 0.05, 8, 40]} /><Toon c={c.mantle} /></mesh></group>}
      {/* arms */}
      {armP.map(([out, fw, el], i) => { const d = i === 0 ? -1 : 1;
        return <group key={i} position={[d * sh, torso - 0.07, 0]} rotation={[-fw, 0, d * out]}>
          <M g={<cylinderGeometry args={[0.05, 0.068, 0.27, 12]} />} c={robeC} p={[0, -0.13, 0]} ink={1.12} />
          <group position={[0, -0.26, 0]} rotation={[-el, 0, 0]}>
            <M g={<cylinderGeometry args={[0.062, 0.075, 0.09, 12]} />} c={robeC} p={[0, -0.02, 0]} ink={1.1} />
            <M g={<capsuleGeometry args={[0.034, 0.15, 4, 10]} />} c={shadeHex(c.skin, 0.95)} p={[0, -0.12, 0]} ink={1.18} skin />
            <Hand d={d} color={c.skin} ring={c.rings} f={f} run={cur==='run'} walk={cur==='walk'} phase={ph}
              grip={(holds&&i===1)||arms==='clutch'} point={arms==='point'&&i===1}
              pray={arms==='pray'?1-(armBlend?.[1]??0):armBlend?.[0]==='pray'?armBlend[1]:0}
              offer={i===1?(arms==='offer'?1:armBlend?.[0]==='offer'?armBlend[1]:0):0}
              sad={emo2==='sad'?mixT:0}/>
            {c.trim&&[.047,.059].map((v,j)=><mesh key={j} position={[0,-v,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.074,.0035+j*.001,7,22]}/><Toon c={c.trim!}/></mesh>)}
            <group position={[0,-.245,.005]}>
              {i === 1 && holds === 'pouch' && <group position={[0, -0.09, 0.05]}><M g={<sphereGeometry args={[0.075, 14, 10]} />} c="#7a4a26" s={[1, 1.15, 0.9]} ink={1.08} /><mesh position={[0, 0.085, 0]}><cylinderGeometry args={[0.025, 0.035, 0.04, 8]} /><meshStandardMaterial color="#e6b434" metalness={0.8} roughness={0.3} /></mesh></group>}
              {i === 1 && holds === 'bowl' && <M g={<sphereGeometry args={[0.09, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />} c="#a0603a" p={[0, -0.06, 0.06]} ink={1.08} />}
              {i === 1 && holds === 'staff' && <mesh position={[0, -0.1, 0.02]}><cylinderGeometry args={[0.02, 0.02, 1.7, 6]} /><meshStandardMaterial color="#6a4628" /></mesh>}
            </group>
          </group>
        </group>; })}
      {/* head */}
      <mesh position={[0, torso + 0.06, 0]} castShadow><cylinderGeometry args={[0.065, 0.075, 0.1, 12]} /><Toon c={shadeHex(c.skin, 0.88)} skin /></mesh>
      {c.collar && <mesh position={[0, torso + 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.1, 0.03, 8, 28]} /><meshStandardMaterial color={c.collar} metalness={0.7} roughness={0.3} /></mesh>}
      <group position={[0, torso + 0.07 + R * 0.95, 0]} rotation={[headPitch + nod * Math.sin(f * 0.7) + Math.sin(f / 33) * 0.03, headYaw + Math.sin(f / 47) * 0.05, Math.sin(f / 29) * 0.03]} scale={[c.hx ?? 1, c.hy ?? 1, 1]}>
        {c.hairStyle === 'long' && <>
          <M g={<sphereGeometry args={[R * 1.05, 28, 18, Math.PI * 0.95, Math.PI * 1.1, 0.15, Math.PI * 0.72]} />} c={c.hair!} p={[0, -0.03, -0.02]} s={[1.06, 1.22, 1.0]} ink={1.03} />
          {[-1, 1].map((d) => <M key={d} g={<capsuleGeometry args={[R * 0.2, R * 1.15, 4, 10]} />} c={c.hair!} p={[d * R * 0.86, -R * 0.62, -R * 0.12]} r={[0.12, 0, d * -0.12]} ink={1.06} />)}
          {[-1, 1].map((d) => <M key={'b' + d} g={<capsuleGeometry args={[R * 0.24, R * 1.0, 4, 10]} />} c={shadeHex(c.hair!, 0.92)} p={[d * R * 0.45, -R * 0.75, -R * 0.62]} r={[0.25, 0, 0]} ink={1.05} />)}
        </>}
        {c.hairStyle==='long'&&[-1,1].map(d=><group key={d} position={[d*R*.868,-R*.46,R*.17]} rotation={[.17,0,d*.112+.016*Math.sin(f/9)]}>
          <M g={<sphereGeometry args={[1,16,24]}/>} s={[.049,.246,.069]} c={c.hair!} ink={1.024}/>
          <M g={<sphereGeometry args={[1,12,16]}/>} p={[d*.015,-.02,.045]} s={[.016,.191,.021]} c={shadeHex(c.hair!,1.48)} ink={0}/>
        </group>)}
        <M g={<sphereGeometry args={[R, 36, 28]} />} c={c.skin} s={[1, 1.06, 0.96]} ink={1.028} skin />
        <group scale={[1, 1.06, 0.96]}><FaceDecal c={c} R={R} f={f} emo={emo} emo2={emo2} mixT={mixT} talk={talk} talkO={talkO} gaze={gaze} id={id} tears={tears} /></group>
        {[-1, 1].map((d) => !c.wrap && !c.veil && c.hairStyle !== 'long' && <M key={d} g={<sphereGeometry args={[R * 0.2, 12, 10]} />} c={c.skin} p={[d * R * 0.98, -0.01, 0]} s={[0.55, 1, 0.8]} ink={1.1} skin />)}
        {c.beard && <M g={<sphereGeometry args={[R * 0.6, 20, 14]} />} c={c.beard} p={[0, -R * (c.beardStyle === 'long' ? 0.72 : 0.62), R * 0.02]} s={[1.0, c.beardStyle === 'long' ? 1.05 : 0.75, 0.75]} ink={1.04} />}
        {c.hair && c.hairStyle !== 'long' && !c.wrap && <M g={<sphereGeometry args={[R * 1.085, 28, 18, 0, Math.PI * 2, 0, Math.PI * (c.hairStyle === 'curly' ? 0.42 : 0.38)]} />} c={c.hair} p={[0, 0.012, -0.02]} r={[-0.42, 0, 0]} ink={1.03} />}
        {c.hairStyle === 'long' && <>
          {[-1, 1].map((d) => <M key={d} g={<sphereGeometry args={[R * 1.045, 24, 16, d > 0 ? 0 : Math.PI, Math.PI, 0, Math.PI * 0.34]} />} c={c.hair!} p={[d * 0.004, 0.014, -0.01]} r={[-0.38, 0, d * 0.03]} ink={1.03} />)}
        </>}
        {(c.wrap || c.veil) && <>
          <M g={<sphereGeometry args={[R * 1.12, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5]} />} c={c.wrap ?? c.veil!} p={[0, 0.005, -0.025]} r={[-0.3, 0, 0]} ink={1.03} />
          <mesh position={[0, -R * 0.55, -R * 0.35]} castShadow><cylinderGeometry args={[R * 1.02, R * (c.veil ? 1.45 : 1.25), R * (c.veil ? 1.9 : 1.3), 24, 1, true, Math.PI * 0.62, Math.PI * 0.76]} /><Toon c={shadeHex(c.wrap ?? c.veil!, 0.92)} side={THREE.DoubleSide} /></mesh>
          {c.band && <mesh position={[0, R * 0.42, R * 0.06]} rotation={[Math.PI / 2 - 0.42, 0, 0]}><torusGeometry args={[R * 0.97, R * 0.07, 8, 36]} /><Toon c={c.band} /></mesh>}
        </>}
        {c.circlet && <group position={[0, R * 0.45, 0.01]} rotation={[Math.PI / 2 - 0.3, 0, 0]}><mesh><torusGeometry args={[R * 0.99, R * 0.055, 8, 40]} /><meshStandardMaterial color="#f0c040" metalness={0.7} roughness={0.25} /></mesh>
          <mesh position={[0, R * 0.99, 0]}><octahedronGeometry args={[R * 0.1]} /><meshStandardMaterial color="#d0202a" metalness={0.3} roughness={0.2} /></mesh></group>}
      </group>
    </group>
  </group>;
};
