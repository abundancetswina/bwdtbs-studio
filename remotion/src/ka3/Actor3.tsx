import React, {useMemo} from 'react';
import * as THREE from 'three';
import {EMO, Emo, EP} from '../ka/Actor';

// KA engine v3 (7 Dec 2026): true 3D toon characters for the 2.5D/3D hybrid look learned from the reference
// (solid 3D bodies + hand-drawn faces, real cast shadows, real camera). Cel-shaded (3-step toon ramp) with an
// ink outline (inverted hull). Articulated hips/knees/feet and shoulders/elbows/hands; run/walk/kneel/sit with
// blending; the face is a canvas drawing (eyes with gaze + lids, brows, 8 mouth shapes, beard/mustache) wrapped
// on the front of the head, so turning the body gives real profile and back views.
type V3 = [number, number, number];
export type C3 = {skin: string; robe: string; under?: string; trim?: string; belt?: string; mantle?: string; hair?: string; hairStyle?: 'short' | 'long' | 'curly';
  beard?: string; beardStyle?: 'short' | 'full' | 'long'; wrap?: string; band?: string; veil?: string; circlet?: boolean; h?: number; w?: number; head?: number; belly?: number; flare?: number; brow?: string};
export const CAST3K: Record<string, C3> = {
  jesus: {skin: '#a8744e', robe: '#efe6d2', mantle: '#3f6aa0', belt: '#b89a5a', hair: '#5a3820', hairStyle: 'long', beard: '#5a3820', beardStyle: 'full', h: 1.03},
  ruler: {skin: '#c08a60', robe: '#8a1c2c', trim: '#e0b030', belt: '#e0b030', under: '#6a1422', hair: '#1e140e', hairStyle: 'short', circlet: true, h: 1.02, w: 0.92},
  peter: {skin: '#a06c46', robe: '#c8582a', under: '#6a4a30', belt: '#8a6a3a', wrap: '#c8a060', band: '#8a6a3a', beard: '#8a8a90', beardStyle: 'full', brow: '#5a5a60', w: 1.15, belly: 1},
  james: {skin: '#b07a50', robe: '#2e7a78', mantle: '#e8dcc0', belt: '#8a6a3a', wrap: '#efe3c8', band: '#2e7a78', beard: '#3a2a20', beardStyle: 'full', h: 1.04},
  john: {skin: '#c08a5e', robe: '#e8dcc0', under: '#d0582a', belt: '#8a4a1a', hair: '#4a2a18', hairStyle: 'curly', h: 0.97, w: 0.92},
  mother: {skin: '#9a6a44', robe: '#d89a20', belt: '#8a4a1a', veil: '#2e8a80', h: 0.95, flare: 1},
  child: {skin: '#8a5a3c', robe: '#efe3c8', under: '#c0532e', belt: '#c0532e', hair: '#1e140e', hairStyle: 'curly', h: 0.62, head: 1.1},
  elder: {skin: '#c99067', robe: '#e8dcc0', under: '#3f6aa0', belt: '#3f6aa0', wrap: '#f4ecd8', band: '#3f6aa0', beard: '#ecebf2', beardStyle: 'long', brow: '#ecebf2', h: 0.97},
  villager: {skin: '#8a5a3c', robe: '#7a6a4a', belt: '#4a3a2a', wrap: '#d8cca8', band: '#7a3a2a', beard: '#2a1a10', beardStyle: 'short'},
  villwoman: {skin: '#b07a50', robe: '#6a4a7a', belt: '#c8a050', veil: '#e8dcc0', h: 0.94, flare: 0.6},
  servant: {skin: '#7a4e34', robe: '#c8b894', belt: '#6a4a2a', hair: '#1a120e', hairStyle: 'short', w: 0.95},
};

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
const lathe = (prof: [number, number][]) => new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 36);

// ---------- face drawing ----------
const shadeHex = (h: string, k: number) => { const c = new THREE.Color(h); return '#' + c.multiplyScalar(k).getHexString(); };
const drawFace = (g: CanvasRenderingContext2D, c: C3, e: EP & {mouthKind: string}, talkO: number, gaze: [number, number], lid: number) => {
  const W = 512; g.clearRect(0, 0, W, W);
  const cx = 256, eyeY = 228, dx = 70, eR = 30;
  // cheeks
  g.fillStyle = 'rgba(226,96,90,0.28)'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(cx + s * 112, 300, 34, 20, 0, 0, 7); g.fill(); });
  // beard (drawn) — mouth sits in it
  if (c.beard) {
    g.fillStyle = c.beard; g.strokeStyle = INK; g.lineWidth = 9;
    const bl = c.beardStyle === 'long' ? 512 : c.beardStyle === 'full' ? 450 : 410;
    g.beginPath(); g.moveTo(cx - 175, 290); g.quadraticCurveTo(cx - 175, bl, cx, bl); g.quadraticCurveTo(cx + 175, bl, cx + 175, 290);
    g.quadraticCurveTo(cx + 135, 345, cx + 80, 340); g.quadraticCurveTo(cx, 392, cx - 80, 340); g.quadraticCurveTo(cx - 135, 345, cx - 175, 290); g.fill(); g.stroke();
    g.strokeStyle = shadeHex(c.beard, 0.75); g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 50, 380); g.quadraticCurveTo(cx + i * 54, 420, cx + i * 48, bl - 30); g.stroke(); }
  }
  // nose
  g.strokeStyle = shadeHex(c.skin, 0.62); g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + 4, 262); g.quadraticCurveTo(cx + 24, 292, cx - 6, 300); g.stroke();
  // mouth
  const mY = 340; const w = 44; g.lineWidth = 9; g.strokeStyle = INK;
  if (talkO > 0) { g.fillStyle = '#3a1418'; g.beginPath(); g.ellipse(cx, mY, w * 0.85, 6 + 26 * talkO, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c8505a'; g.beginPath(); g.ellipse(cx, mY + 8 + 10 * talkO, w * 0.45, 4 + 8 * talkO, 0, 0, 7); g.fill(); }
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
    g.save(); g.beginPath(); g.ellipse(ex, eyeY, eR * 0.95, eR * 1.15, 0, 0, 7); g.fillStyle = '#fbf7f0'; g.fill(); g.clip();
    g.fillStyle = '#2a1a12'; g.beginPath(); g.arc(ex + gaze[0] * eR * 0.45, eyeY + gaze[1] * eR * 0.4 + 2, eR * 0.66, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ex + gaze[0] * eR * 0.45 + eR * 0.22, eyeY + gaze[1] * eR * 0.4 - eR * 0.2, eR * 0.2, 0, 7); g.fill();
    const lidY = eyeY - eR * 1.15 + lid * eR * 2.3, lowY = eyeY + eR * 1.15 - e.low * eR * 1.1;
    g.fillStyle = c.skin; g.fillRect(ex - eR * 1.3, eyeY - eR * 2, eR * 2.6, Math.max(0, lidY - (eyeY - eR * 2))); g.fillRect(ex - eR * 1.3, lowY, eR * 2.6, eR * 2);
    g.restore();
    g.strokeStyle = INK; g.lineWidth = lid > 0.2 ? 8 : 6; g.beginPath(); g.moveTo(ex - eR * 1.05, Math.min(lidY, eyeY + eR * 0.9)); g.quadraticCurveTo(ex, Math.min(lidY, eyeY + eR) - eR * 0.35, ex + eR * 1.05, Math.min(lidY, eyeY + eR * 0.9)); g.stroke();
    // brow
    const by = eyeY - eR * 1.8, inner = [ex - s * eR * 1.0, by - e.bi * 2.2], outer = [ex + s * eR * 1.15, by - e.bo * 2.2 + 4];
    g.strokeStyle = shadeHex(c.brow ?? c.hair ?? c.beard ?? '#2a1a10', 0.8); g.lineWidth = 15; g.beginPath(); g.moveTo(inner[0], inner[1]); g.quadraticCurveTo(ex, Math.min(inner[1], outer[1]) - 10, outer[0], outer[1]); g.stroke();
  });
};

const FaceDecal: React.FC<{c: C3; R: number; f: number; emo: Emo; emo2?: Emo; mixT: number; talk?: boolean; gaze?: [number, number]; id: string}> = ({c, R, f, emo, emo2, mixT, talk, gaze, id}) => {
  const {canvas, tex} = useMemo(() => { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return {canvas: cv, tex: t}; }, [id]);
  const E0 = EMO[emo], E1 = EMO[emo2 ?? emo];
  const m = (k: keyof EP) => (E0[k] as number) + ((E1[k] as number) - (E0[k] as number)) * mixT;
  const e = {bi: m('bi'), bo: m('bo'), lid: m('lid'), low: m('low'), smile: m('smile'), gx: m('gx'), gy: m('gy'), mouth: '', mouthKind: mixT > 0.5 ? E1.mouth : E0.mouth};
  const blink = ((f + id.length * 17) % 113) < 4;
  const talkO = talk ? 0.3 + 0.7 * Math.abs(Math.sin(f * 0.9)) * (0.5 + 0.5 * Math.abs(Math.sin(f * 0.27))) : 0;
  drawFace(canvas.getContext('2d')!, c, e, talkO, gaze ?? [e.gx, e.gy], blink ? 1 : e.lid);
  tex.needsUpdate = true;
  return <mesh><sphereGeometry args={[R * 1.004, 40, 30, Math.PI / 2 - 1.15, 2.3, 0.45, 2.05]} /><meshToonMaterial map={tex} transparent gradientMap={rampSkin()} depthWrite={false} polygonOffset polygonOffsetFactor={-2} /></mesh>;
};

export type Pose3 = 'stand' | 'walk' | 'run' | 'kneel' | 'sit';
export type Arm3 = 'down' | 'open' | 'pray' | 'reach' | 'bless' | 'heart' | 'gesture' | 'swing';
const T1 = 0.34, T2 = 0.33; // thigh, shin
const legsFor = (P: Pose3, t: number): {legs: [number, number][]; lean: number; bounce: number} => {
  if (P === 'walk') { const p = t * 0.2; return {legs: [[0.42 * Math.sin(p), Math.max(0, 0.7 * Math.sin(p - 1.2))], [-0.42 * Math.sin(p), Math.max(0, 0.7 * Math.sin(p + Math.PI - 1.2))]], lean: 0.05, bounce: Math.abs(Math.sin(p)) * 0.03}; }
  if (P === 'run') { const p = t * 0.34; return {legs: [[0.85 * Math.sin(p) + 0.15, 0.35 + Math.max(0, 1.5 * Math.sin(p - 1.4))], [-0.85 * Math.sin(p) + 0.15, 0.35 + Math.max(0, 1.5 * Math.sin(p + Math.PI - 1.4))]], lean: 0.26, bounce: Math.abs(Math.sin(p)) * 0.07}; }
  if (P === 'kneel') return {legs: [[1.45, 1.5], [-0.15, 1.62]], lean: 0.06, bounce: 0};
  if (P === 'sit') return {legs: [[1.5, 1.5], [1.4, 1.45]], lean: 0, bounce: 0};
  return {legs: [[0.03, 0], [-0.03, 0]], lean: 0, bounce: 0};
};

export const Actor3: React.FC<{who: string; p: V3; rot?: number; f: number; pose?: Pose3; pose2?: Pose3; poseT?: number; arms?: Arm3; emo?: Emo; emo2?: Emo; mixT?: number;
  talk?: boolean; gaze?: [number, number]; s?: number; headYaw?: number; headPitch?: number; lean?: number; id?: string; wind?: number}> =
  ({who, p, rot = 0, f, pose = 'stand', pose2, poseT = 0, arms = 'down', emo = 'neutral', emo2, mixT = 0, talk, gaze, s = 1, headYaw = 0, headPitch = 0, lean: leanIn = 0, id: idIn, wind = 1}) => {
  const c = CAST3K[who]; const id = idIn ?? who;
  const H = c.h ?? 1, Wd = c.w ?? 1;
  const A = legsFor(pose, f), B = legsFor(pose2 ?? pose, f), pt = pose2 ? poseT : 0;
  const legs = A.legs.map((l, i) => [l[0] + (B.legs[i][0] - l[0]) * pt, l[1] + (B.legs[i][1] - l[1]) * pt]);
  const lean = leanIn + A.lean + (B.lean - A.lean) * pt, bounce = A.bounce * (1 - pt) + B.bounce * pt;
  // hip height so the lowest point (foot or knee) touches the ground
  const ext = legs.map(([a, k]) => Math.max(T1 * Math.cos(a) + T2 * Math.cos(a - k) + 0.05, T1 * Math.cos(a) + 0.06));
  const hipY = Math.max(...ext) + bounce;
  const breathe = Math.sin(f / 22) * 0.008;
  const torso = 0.46, sh = 0.19 * Wd, R = 0.25 * (c.head ?? 1);
  const cur = pt > 0.5 ? pose2 : pose;
  const skirtL = cur === 'run' ? 0.3 : cur === 'kneel' ? hipY - 0.02 : cur === 'sit' ? 0.38 : hipY - 0.05;
  const hem = 0.27 * Wd + (c.flare ?? 0) * 0.08 + (cur === 'kneel' ? 0.16 : 0);
  const sway = Math.sin(f / 9) * 0.015 * wind;
  const skirt = useMemo(() => lathe(([[0.0, 0], [0.19 * Wd + (c.belly ?? 0) * 0.05, 0], [0.21 * Wd + (c.belly ?? 0) * 0.05, -0.1], [hem * 0.92, -skirtL * 0.7], [hem, -skirtL], [hem - 0.01, -skirtL - 0.015], [0, -skirtL - 0.015]] as [number, number][]).reverse()), [Wd, hem, skirtL, c.belly]);
  const upper = useMemo(() => lathe([[0, 0], [0.19 * Wd + (c.belly ?? 0) * 0.06, 0], [0.205 * Wd + (c.belly ?? 0) * 0.07, 0.16], [0.2 * Wd, 0.32], [sh, torso - 0.04], [0.11, torso + 0.02], [0.07, torso + 0.05], [0, torso + 0.05]]), [Wd, sh, c.belly]);
  const ph = f * (cur === 'run' ? 0.34 : 0.2);
  const AP: Record<Arm3, [number, number, number][]> = { // per arm: [out, forward, elbow]
    down: [[0.13, 0.05, 0.12], [0.13, 0.05, 0.12]], open: [[1.0, 0.35, 0.25], [1.0, 0.35, 0.25]], pray: [[0.3, 0.75, 1.75], [0.3, 0.75, 1.75]],
    reach: [[0.2, 1.25, 0.25], [0.2, 1.35, 0.15]], bless: [[0.13, 0.05, 0.12], [0.35, 0.85, 1.2]], heart: [[0.13, 0.05, 0.12], [0.15, 0.55, 2.0]],
    gesture: [[0.13, 0.05, 0.12], [0.45, 0.7 + Math.sin(f / 12) * 0.12, 0.7]],
    swing: [[0.15, (cur === 'run' ? 0.9 : 0.4) * Math.sin(ph), cur === 'run' ? 1.5 : 0.3], [0.15, -(cur === 'run' ? 0.9 : 0.4) * Math.sin(ph), cur === 'run' ? 1.5 : 0.3]],
  };
  const armP = (cur === 'walk' || cur === 'run') && arms === 'down' ? AP.swing : AP[arms];
  const robeC = c.robe;
  return <group position={p} rotation={[0, rot, 0]} scale={s * H}>
    {/* legs */}
    {legs.map(([a, k], i) => { const d = i === 0 ? 1 : -1;
      return <group key={i} position={[d * 0.085 * Wd, hipY, 0]} rotation={[-a, 0, 0]}>
        <M g={<capsuleGeometry args={[0.07, T1 - 0.05, 4, 10]} />} c={shadeHex(c.under ?? c.robe, 0.92)} p={[0, -T1 / 2, 0]} ink={1.12} />
        <group position={[0, -T1, 0]} rotation={[k, 0, 0]}>
          <M g={<capsuleGeometry args={[0.038, T2 - 0.05, 4, 10]} />} c={shadeHex(c.skin, 0.9)} p={[0, -T2 / 2, 0]} ink={1.2} skin />
          <group position={[0, -T2, 0]} rotation={[a - k, 0, 0]}><M g={<boxGeometry args={[0.085, 0.045, 0.19]} />} c="#5a3420" p={[0, -0.01, 0.05]} ink={1.1} /></group>
        </group>
      </group>; })}
    {/* skirt hangs from the hips; front swings with the knees */}
    <group position={[0, hipY + breathe, 0]} rotation={[sway - (legs[0][0] + legs[1][0]) * 0.12, 0, 0]}>
      <M g={<primitive object={skirt} attach="geometry" />} c={c.under ?? robeC} ink={1.025} />
      {c.trim && <mesh position={[0, -skirtL + 0.035, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[hem - 0.005, 0.016, 6, 36]} /><Toon c={c.trim} /></mesh>}
    </group>
    {/* torso (leans from the hips) */}
    <group position={[0, hipY + breathe, 0]} rotation={[lean, 0, Math.sin(f / 31) * 0.015]}>
      <M g={<primitive object={upper} attach="geometry" />} c={robeC} ink={1.03} />
      {c.trim && <mesh position={[0, torso * 0.5, 0.2 * Wd]} ><boxGeometry args={[0.035, torso * 0.9, 0.02]} /><Toon c={c.trim} /></mesh>}
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.2 * Wd + (c.belly ?? 0) * 0.06, 0.028, 8, 36]} /><Toon c={c.belt ?? '#8a6a3a'} /></mesh>
      {c.mantle && <group rotation={[0, 0, -0.62]} position={[0, 0.28, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.02, 0.85, 1]}><torusGeometry args={[0.215 * Wd, 0.05, 8, 40]} /><Toon c={c.mantle} /></mesh></group>}
      {/* arms */}
      {armP.map(([out, fw, el], i) => { const d = i === 0 ? -1 : 1;
        return <group key={i} position={[d * sh, torso - 0.07, 0]} rotation={[-fw, 0, d * out]}>
          <M g={<cylinderGeometry args={[0.05, 0.068, 0.27, 12]} />} c={robeC} p={[0, -0.13, 0]} ink={1.12} />
          <group position={[0, -0.26, 0]} rotation={[-el, 0, 0]}>
            <M g={<cylinderGeometry args={[0.062, 0.075, 0.09, 12]} />} c={robeC} p={[0, -0.02, 0]} ink={1.1} />
            <M g={<capsuleGeometry args={[0.034, 0.15, 4, 10]} />} c={shadeHex(c.skin, 0.95)} p={[0, -0.12, 0]} ink={1.18} skin />
            <group position={[0, -0.245, 0.005]}>
              <M g={<boxGeometry args={[0.075, 0.085, 0.032]} />} c={c.skin} s={1} ink={1.14} skin />
              <M g={<capsuleGeometry args={[0.016, 0.06, 3, 8]} />} c={c.skin} p={[0, -0.065, 0.004]} s={[2.1, 1, 1]} ink={1.14} skin />
              <M g={<capsuleGeometry args={[0.014, 0.035, 3, 8]} />} c={c.skin} p={[d * -0.045, -0.01, 0.018]} r={[0.5, 0, d * 0.7]} ink={1.16} skin />
            </group>
          </group>
        </group>; })}
      {/* head */}
      <group position={[0, torso + 0.05 + R * 0.95, 0]} rotation={[headPitch + Math.sin(f / 33) * 0.03, headYaw + Math.sin(f / 47) * 0.05, Math.sin(f / 29) * 0.03]}>
        {c.hairStyle === 'long' && <M g={<sphereGeometry args={[R * 1.03, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.75]} />} c={c.hair!} p={[0, -0.04, -0.035]} s={[1.08, 1.18, 0.98]} ink={1.03} />}
        <M g={<sphereGeometry args={[R, 36, 28]} />} c={c.skin} s={[1, 1.06, 0.96]} ink={1.028} skin />
        <group scale={[1, 1.06, 0.96]}><FaceDecal c={c} R={R} f={f} emo={emo} emo2={emo2} mixT={mixT} talk={talk} gaze={gaze} id={id} /></group>
        {[-1, 1].map((d) => !c.wrap && !c.veil && c.hairStyle !== 'long' && <M key={d} g={<sphereGeometry args={[R * 0.2, 12, 10]} />} c={c.skin} p={[d * R * 0.98, -0.01, 0]} s={[0.55, 1, 0.8]} ink={1.1} skin />)}
        {c.beard && <M g={<sphereGeometry args={[R * 0.6, 20, 14]} />} c={c.beard} p={[0, -R * (c.beardStyle === 'long' ? 0.72 : 0.62), R * 0.02]} s={[1.0, c.beardStyle === 'long' ? 1.05 : 0.75, 0.75]} ink={1.04} />}
        {c.hair && c.hairStyle !== 'long' && !c.wrap && <M g={<sphereGeometry args={[R * 1.035, 28, 18, 0, Math.PI * 2, 0, Math.PI * (c.hairStyle === 'curly' ? 0.42 : 0.38)]} />} c={c.hair} p={[0, 0.01, -0.02]} r={[-0.42, 0, 0]} ink={1.03} />}
        {c.hairStyle === 'long' && <M g={<sphereGeometry args={[R * 1.04, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.36]} />} c={c.hair!} p={[0, 0.01, -0.01]} r={[-0.35, 0, 0]} ink={1.03} />}
        {(c.wrap || c.veil) && <>
          <M g={<sphereGeometry args={[R * 1.08, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5]} />} c={c.wrap ?? c.veil!} p={[0, 0.0, -0.025]} r={[-0.3, 0, 0]} ink={1.03} />
          <mesh position={[0, -R * 0.55, -R * 0.35]} castShadow><cylinderGeometry args={[R * 1.02, R * (c.veil ? 1.45 : 1.25), R * (c.veil ? 1.9 : 1.3), 24, 1, true, Math.PI * 0.62, Math.PI * 0.76]} /><Toon c={shadeHex(c.wrap ?? c.veil!, 0.92)} side={THREE.DoubleSide} /></mesh>
          {c.band && <mesh position={[0, R * 0.42, R * 0.06]} rotation={[Math.PI / 2 - 0.42, 0, 0]}><torusGeometry args={[R * 0.97, R * 0.07, 8, 36]} /><Toon c={c.band} /></mesh>}
        </>}
        {c.circlet && <group position={[0, R * 0.45, 0.01]} rotation={[Math.PI / 2 - 0.3, 0, 0]}><mesh><torusGeometry args={[R * 0.99, R * 0.055, 8, 40]} /><meshStandardMaterial color="#f0c040" metalness={0.7} roughness={0.25} /></mesh>
          <mesh position={[0, R * 0.99, 0]}><octahedronGeometry args={[R * 0.1]} /><meshStandardMaterial color="#d0202a" metalness={0.3} roughness={0.2} /></mesh></group>}
      </group>
    </group>
  </group>;
};
