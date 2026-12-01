import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {Rig2, solve2, Pose2, Pt, LIGHTS, mix} from './Rig2';
import {JESUS2, PETER2, JAMES2, JOHN2, FACE} from './Chars2';
import {P, track, blend, KNEEL_ONE, KNEEL_BOW, KNEEL} from './Poses2';
import {mouthAt, blinkAt, breath, easeInOut, Cue} from './Motion';
import {listen, speak, gaze, idle, Line} from './Acting';
import v5 from '../../public/luke5/peter_v5.lipsync.json';
import v8 from '../../public/luke5/peter_v8.lipsync.json';
import v10 from '../../public/luke5/jesus_v10.lipsync.json';

// Luke 5:4–10 — draft cinematic sequence (Engine 2.0 integration test, NOT the final demonstration).
// Scripture (NKJV): v5 Simon's answer, v6 the great catch / net breaking, v7 partners' boat, both boats filling,
// v8 Simon falls at Jesus' knees ("Depart from me…"), v9 astonishment, v10 "Do not be afraid. From now on you will catch men."
// v8–10 happen on the water (v11: only then are the boats brought to land), so everything is staged in the boat.
// Inferred staging (not stated in the text): dawn light, where people stand in the boat, Jesus' hand on Peter's shoulder,
// camera choices, the partners' boat position.

export const LUKE5_FRAMES = 900;
const L = LIGHTS.dawn;
const WL = 1380;                     // waterline (world)
const BOAT_X = 800;
const LINES = {v5: {cues: v5.mouthCues as Cue[], startFrame: 120}, v8: {cues: v8.mouthCues as Cue[], startFrame: 612}, v10: {cues: v10.mouthCues as Cue[], startFrame: 712}};

// ---------- camera: shot list (world focus point, zoom, where the focus lands on screen, background blur) ----------
type Shot = {a: number; b: number; f0: Pt | ((f: number) => Pt); f1?: Pt | ((f: number) => Pt); z0: number; z1: number; sx?: number; sy?: number; name: string};
const camAt = (f: number, shots: Shot[]) => {
  const sh = shots.find((s) => f >= s.a && f < s.b) ?? shots[shots.length - 1];
  const t = easeInOut(Math.min(1, Math.max(0, (f - sh.a) / (sh.b - sh.a))));
  const pt = (p: Pt | ((f: number) => Pt)) => (typeof p === 'function' ? p(f) : p);
  const A = pt(sh.f0), B = pt(sh.f1 ?? sh.f0);
  const z = sh.z0 + (sh.z1 - sh.z0) * t;
  return {fx: A[0] + (B[0] - A[0]) * t, fy: A[1] + (B[1] - A[1]) * t, z, sx: sh.sx ?? 540, sy: sh.sy ?? 960, name: sh.name};
};

// ---------- set pieces ----------
const Sky: React.FC<{f: number}> = ({f}) => <g>
  <defs>
    <linearGradient id="l5_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5aa0" /><stop offset="0.45" stopColor="#c98aa0" /><stop offset="0.75" stopColor="#f6b88a" /><stop offset="1" stopColor="#ffe2b0" /></linearGradient>
    <radialGradient id="l5_sun"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.18" stopColor="#ffe8b0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb070" stopOpacity="0" /></radialGradient>
  </defs>
  <rect x={-600} y={-400} width={2800} height={WL + 400} fill="url(#l5_sky)" />
  <circle cx={330} cy={1240} r={700} fill="url(#l5_sun)" />
  <circle cx={330} cy={1250} r={60} fill="#fff6dc" />
  {[0, 1, 2, 3].map((i) => { const x = ((i * 520 + f * (0.25 + i * 0.07)) % 2600) - 600, y = 380 + i * 130;
    return <g key={i} opacity={0.55}><ellipse cx={x} cy={y} rx={260} ry={34} fill="#f8d0c0" /><ellipse cx={x + 120} cy={y - 18} rx={160} ry={30} fill="#fbe0d0" /></g>; })}
  <path d={`M-600 ${WL - 70} C -200 ${WL - 150} 200 ${WL - 110} 600 ${WL - 130} C 1000 ${WL - 150} 1400 ${WL - 90} 2200 ${WL - 120} L2200 ${WL} L-600 ${WL} Z`} fill="#9a7a98" />
  <path d={`M-600 ${WL - 30} C 0 ${WL - 70} 500 ${WL - 50} 900 ${WL - 60} C 1300 ${WL - 70} 1700 ${WL - 40} 2200 ${WL - 50} L2200 ${WL} L-600 ${WL} Z`} fill="#7a6a8a" />
  {[0, 1, 2].map((i) => { const x = (300 + i * 420 + f * 1.1) % 2400 - 400, y = 700 + i * 90, w = Math.sin(f / 4 + i) * 12;
    return <path key={i} d={`M${x - 24} ${y - w} Q${x - 11} ${y - 7} ${x} ${y} Q${x + 11} ${y - 7} ${x + 24} ${y - w}`} stroke="#3a3040" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
</g>;

const Water: React.FC<{f: number}> = ({f}) => <g>
  <defs><linearGradient id="l5_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8a890" /><stop offset="0.12" stopColor="#9a8ab8" /><stop offset="0.5" stopColor="#4a6a9a" /><stop offset="1" stopColor="#2a4070" /></linearGradient></defs>
  <rect x={-600} y={WL} width={2800} height={1400} fill="url(#l5_w)" />
  {/* sun glitter path on the water toward the sun */}
  {Array.from({length: 40}).map((_, i) => { const y = WL + 6 + i * i * 0.55, w = 30 + i * 6, x = 330 + Math.sin(f / 7 + i * 1.7) * (10 + i * 3);
    return <rect key={i} x={x - w / 2} y={y} width={w} height={2 + i * 0.12} rx={2} fill="#fff3d0" opacity={Math.max(0, 0.75 - i * 0.017) * (0.6 + 0.4 * Math.sin(f / 5 + i))} />; })}
  {Array.from({length: 60}).map((_, i) => { const y = WL + 10 + (i % 15) * 34 + Math.floor(i / 15) * 8, ph = ((f * (0.5 + (i % 4) * 0.2) + i * 173) % 2600) - 600;
    return <rect key={i} x={ph} y={y} width={40 + (i % 5) * 30} height={3} rx={1.5} fill={i % 3 ? '#c8b8e0' : '#ffffff'} opacity={0.18 + 0.12 * Math.sin(f / 9 + i)} />; })}
</g>;

const Hull: React.FC<{x: number; y: number; w?: number; front?: boolean; c?: string}> = ({x, y, w = 760, front, c = '#7a4a2a'}) => {
  const h = w * 0.2;
  return front
    ? <g><path d={`M${x - w / 2} ${y - h * 0.55} Q${x} ${y - h * 0.4} ${x + w / 2} ${y - h * 0.62} L${x + w * 0.42} ${y + h * 0.5} Q${x} ${y + h * 0.68} ${x - w * 0.42} ${y + h * 0.5} Z`} fill={c} stroke="#1a1418" strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${x - w * 0.47} ${y - h * 0.3} Q${x} ${y - h * 0.15} ${x + w * 0.47} ${y - h * 0.36}`} stroke={mix(c, '#ffd8a0', 0.25)} strokeWidth={8} fill="none" />
      {[0.15, 0.3].map((k) => <path key={k} d={`M${x - w * 0.45} ${y - h * 0.3 + h * k * 2} Q${x} ${y - h * 0.15 + h * k * 2} ${x + w * 0.45} ${y - h * 0.36 + h * k * 2}`} stroke="#000" strokeOpacity={0.18} strokeWidth={4} fill="none" />)}
      <path d={`M${x - w / 2} ${y - h * 0.55} Q${x} ${y - h * 0.4} ${x + w / 2} ${y - h * 0.62}`} stroke="#c9945e" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
    : <path d={`M${x - w / 2 + 20} ${y - h * 0.62} Q${x} ${y - h * 0.8} ${x + w / 2 - 20} ${y - h * 0.68} L${x + w / 2} ${y - h * 0.55} Q${x} ${y - h * 0.42} ${x - w / 2} ${y - h * 0.55} Z`} fill={mix(c, '#000000', 0.35)} />;
};

const Fish: React.FC<{x: number; y: number; s: number; f: number; seed: number}> = ({x, y, s, f, seed}) => {
  const wig = Math.sin(f / 2.5 + seed) * 18, dir = seed % 2 ? 1 : -1;
  return <g transform={`translate(${x} ${y}) rotate(${wig + (seed * 37) % 60 - 30}) scale(${s * dir} ${s})`}>
    <ellipse cx={0} cy={0} rx={22} ry={9} fill="#c8d0d8" stroke="#3a4050" strokeWidth={2.5} />
    <path d="M18 0 L32 -9 L32 9 Z" fill="#a8b0bc" stroke="#3a4050" strokeWidth={2.5} strokeLinejoin="round" />
    <circle cx={-12} cy={-2} r={2.4} fill="#1a1418" /><path d="M-4 -8 Q2 0 -4 8" stroke="#8a94a4" strokeWidth={2} fill="none" />
  </g>;
};

export const Luke5: React.FC = () => {
  const f = useCurrentFrame();
  // ---------- boat motion: gentle heave/roll; the catch pulls the net side down (v6–7) ----------
  const load = interpolate(f, [340, 450], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const heave = Math.sin(f / 22) * 6 + load * 18, roll = Math.sin(f / 29) * 1.6 + load * 3.2;
  const deck = 1318 + heave;
  // ---------- Peter ----------
  const PT = (o: Partial<Pose2>) => P({yaw: -0.55, ...o});
  const peterKeys: [number, Pose2, number?][] = [
    [0, PT({...FACE.peace, lid: 0.45, lean: 6, smile: 0, armL: {a: 30, b: 70, hand: 'grip'}, armR: {a: 34, b: 80, hand: 'grip'}})],           // tired after a night of fishing
    [150, PT({...FACE.doubt, lid: 0.35, worry: 0.2, armL: {a: 20, b: 40}, armR: {a: 40, b: 70, hand: 'open'}}), 20],                          // "we have toiled all night…"
    [235, PT({...FACE.determination, brow: 0.1, lid: 0.15, armR: {a: 30, b: 60, hand: 'open'}}), 16],                                         // "nevertheless at Your word…"
    [318, P({yaw: 0.6, lean: 18, ...FACE.determination, armL: {a: 60, b: 20, hand: 'grip'}, armR: {a: 66, b: 16, hand: 'grip'}}), 24],       // lets the net down over the side
    [372, P({yaw: 0.6, lean: 4, ...FACE.surprise, armL: {a: 70, b: 10, hand: 'grip'}, armR: {a: 76, b: 6, hand: 'grip'}}), 14],             // the net goes heavy: he leans back, straining
    [452, P({yaw: 0.6, lean: -6, ...FACE.surprise, brow: 1, armL: {a: 74, b: 10, hand: 'grip'}, armR: {a: 80, b: 4, hand: 'grip'}}), 30],
    [505, PT({...FACE.fear, worry: 0.6, lookX: -0.8, armL: {a: 26, b: 40, hand: 'open'}, armR: {a: 26, b: 40, hand: 'open'}}), 20],            // turns to Jesus, astonished (v9)
    [585, PT({...KNEEL_ONE, yaw: -0.55, ...FACE.fear}), 18],                                                                                     // falls down at Jesus' knees (v8)
    [606, PT({...KNEEL_BOW, yaw: -0.55, lean: 52, nod: 26}), 18],
    [800, PT({...KNEEL_BOW, yaw: -0.55, lean: 50, nod: 22, lid: 0.3, worry: 0.7}), 30],
    [850, PT({...KNEEL, legL: {t: 70, k: 158}, legR: {t: 66, k: 156}, yaw: -0.55, ...FACE.wonder, nod: -16, lookY: -0.8, lookX: -0.6, armL: {a: 24, b: 70, hand: 'open'}, armR: {a: 24, b: 70, hand: 'open'}}), 34],
  ];
  let pp = track(f, peterKeys);
  const px = interpolate(f, [290, 320, 500, 530, 565, 600], [920, 950, 950, 920, 920, 790], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut});
  // ---------- Jesus ----------
  const JT = (o: Partial<Pose2>) => P({yaw: 0.55, ...o});
  const jesusKeys: [number, Pose2, number?][] = [
    [0, JT({...FACE.peace, armL: {a: 10, b: 20}, armR: {a: 10, b: 20}})],
    [330, JT({...FACE.peace, smile: 0.55, lookX: 0.6, lookY: 0.4})],
    [520, JT({...FACE.compassion, lookY: 0.2}), 30],
    [640, JT({...FACE.compassion, nod: 14, lookY: 0.8, lean: 6}), 26],
    [712, JT({...FACE.compassion, nod: 12, lookY: 0.7, lean: 8, smile: 0.5}), 10],
  ];
  let jp = track(f, jesusKeys);
  const jx = 580;
  // ---------- joints (for gaze, contact, camera) ----------
  const pIn = {c: PETER2, x: px, ground: deck + 22, s: 1.0, pose: pp, breathe: breath(f, 3, f > 560 && f < 800 ? 1.8 : 1), wind: 0.4, t: f};
  const jIn = {c: JESUS2, x: jx, ground: deck + 22, s: 1.0, pose: jp, breathe: breath(f, 1), wind: 0.4, t: f};
  let pJ = solve2(pIn); const jJ = solve2(jIn);
  // acting: Jesus listens to v5 and v8; Peter listens to v10
  const jl = listen(f, [LINES.v5, LINES.v8], {strength: 0.9});
  const pl = listen(f, [LINES.v10], {strength: 0.7});
  const ps5 = speak(f, LINES.v5, {strength: 0.9}), ps8 = speak(f, LINES.v8, {strength: 1.1}), js10 = speak(f, LINES.v10, {strength: 0.8});
  const jIdle = idle(f, 1), pIdle = idle(f, 5);
  const jg = gaze(jJ.head, f > 330 && f < 470 ? [1250, 1430] : pJ.head, jp.yaw);
  jp = {...jp, lookX: jg.lookX, lookY: Math.max(jp.lookY * 0.5, jg.lookY), nod: jp.nod + jl.nod + js10.nod, brow: jp.brow + jl.brow + js10.brow, headTilt: jp.headTilt + jIdle.tilt};
  if (f < 330 || f > 470) { const pg = gaze(pJ.head, jJ.head, pp.yaw); if (f < 300 || f > 495) pp = {...pp, lookX: f > 600 && f < 800 ? pp.lookX : pg.lookX}; }
  pp = {...pp, nod: pp.nod + pl.nod + ps5.nod + ps8.nod, brow: pp.brow + pl.brow * 0.5 + ps5.brow + ps8.brow, headTilt: pp.headTilt + pIdle.tilt};
  // net rope: while hauling, Peter's hands hold the rope at the gunwale (contact constraint)
  const netK = interpolate(f, [300, 330], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * (1 - interpolate(f, [495, 515], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const rope: Pt = [1050, solve2(pIn).pelvis[1] + 34];
  if (netK > 0) {
    const fk = solve2({...pIn, pose: pp});
    pp = {...pp, armL: {...pp.armL, target: [fk.wrL[0] + (rope[0] - 30 - fk.wrL[0]) * netK, fk.wrL[1] + (rope[1] + 6 - fk.wrL[1]) * netK]},
      armR: {...pp.armR, target: [fk.wrR[0] + (rope[0] - fk.wrR[0]) * netK, fk.wrR[1] + (rope[1] - fk.wrR[1]) * netK]}};
  }
  pJ = solve2({...pIn, pose: pp});
  // Jesus' hand on Peter's shoulder during "Do not be afraid" (inferred staging; v10 records only the words)
  const touch = interpolate(f, [726, 752], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut});
  if (touch > 0) {
    const fk = solve2({...jIn, pose: jp}), T: Pt = [pJ.shL[0] + 8, pJ.shL[1] + 6];
    jp = {...jp, armR: {a: 0, b: 0, hand: touch > 0.7 ? 'grip' : 'open', target: [fk.wrR[0] + (T[0] - fk.wrR[0]) * touch, fk.wrR[1] + (T[1] - fk.wrR[1]) * touch]}};
  }
  const jMouth = mouthAt(f, LINES.v10.cues, LINES.v10.startFrame);
  const pMouth = f < 400 ? mouthAt(f, LINES.v5.cues, LINES.v5.startFrame) : mouthAt(f, LINES.v8.cues, LINES.v8.startFrame);
  // ---------- camera ----------
  const pHead = (): Pt => [pJ.head[0], pJ.head[1] + 20], jHead = (): Pt => [jJ.head[0], jJ.head[1] + 20];
  const shots: Shot[] = [
    {a: 0, b: 110, f0: [760, 1080], f1: [780, 1100], z0: 0.72, z1: 0.8, sy: 1000, name: 'establishing: two boats at dawn'},
    {a: 110, b: 300, f0: [770, 1060], f1: [780, 1070], z0: 1.32, z1: 1.4, sy: 900, name: 'two-shot: Simon answers (v5)'},
    {a: 300, b: 370, f0: [1020, 1180], z0: 1.15, z1: 1.2, sy: 960, name: 'medium: the net goes down'},
    {a: 370, b: 470, f0: [1150, 1340], f1: [1120, 1300], z0: 1.25, z1: 1.45, sy: 1000, name: 'insert: the net fills (v6)'},
    {a: 470, b: 560, f0: pHead, z0: 2.3, z1: 2.5, sx: 600, sy: 760, name: 'close-up: astonishment (v9)'},
    {a: 560, b: 700, f0: [720, 1130], f1: [710, 1160], z0: 1.4, z1: 1.55, sy: 880, name: 'medium: Simon falls at His knees (v8)'},
    {a: 700, b: 800, f0: jHead, z0: 2.2, z1: 2.35, sx: 480, sy: 760, name: 'close-up: "Do not be afraid" (v10)'},
    {a: 800, b: 900, f0: pHead, f1: [720, 1120], z0: 2.2, z1: 0.95, sx: 600, sy: 760, name: 'close-up to wide: wonder'},
  ];
  const cam = camAt(f, shots);
  const tx = cam.sx - cam.fx * cam.z, ty = cam.sy - cam.fy * cam.z;
  const dof = Math.max(0, (cam.z - 1) * 5);                  // background softness grows with the zoom (depth of field)
  // ---------- fish + net ----------
  const nFish = Math.floor(interpolate(f, [345, 470], [0, 46], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const netBulge = 60 + load * 140;
  const net = <g>
    <path d={`M${rope[0]} ${rope[1]} Q${rope[0] + 120} ${WL + netBulge} ${rope[0] + 300} ${WL + 10} L${rope[0] + 330} ${WL + 30} Q${rope[0] + 140} ${WL + netBulge + 90} ${rope[0] - 10} ${rope[1] + 40} Z`} fill="#c9b48a" opacity={0.28} />
    {Array.from({length: nFish}).map((_, i) => { const u = (i * 0.618) % 1, v = ((i * 0.38) % 1);
      return <Fish key={i} x={rope[0] + 30 + u * 270} y={WL + 20 + v * (netBulge * 0.8) + Math.sin(f / 5 + i) * 4} s={0.9 + (i % 3) * 0.15} f={f} seed={i} />; })}
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${rope[0] + i * 36} ${WL - 4} Q${rope[0] + 40 + i * 30} ${WL + netBulge * 0.7} ${rope[0] + 60 + i * 26} ${WL + netBulge + 60}`} stroke="#5a4a30" strokeWidth={2.5} fill="none" opacity={0.75} />)}
    {Array.from({length: 6}).map((_, i) => <path key={'h' + i} d={`M${rope[0] - 6} ${WL + 10 + i * (netBulge / 5)} Q${rope[0] + 160} ${WL + 30 + i * (netBulge / 5) + 30} ${rope[0] + 320} ${WL + 14 + i * 6}`} stroke="#5a4a30" strokeWidth={2.5} fill="none" opacity={0.75} />)}
    {load > 0.75 && <path d={`M${rope[0] + 150} ${WL + netBulge * 0.9} l14 18 m4 -16 l10 20`} stroke="#5a4a30" strokeWidth={3} opacity={0.9} />}{/* "their net was breaking" (v6) */}
    {/* splashes */}
    {nFish > 4 && Array.from({length: 8}).map((_, i) => { const ph = ((f + i * 11) % 24) / 24, x = rope[0] + 40 + (i * 37) % 260;
      return <circle key={'s' + i} cx={x + ph * 10} cy={WL - Math.sin(Math.PI * ph) * (30 + (i % 3) * 14)} r={4 + (i % 3)} fill="#ffffff" opacity={0.85 * (1 - ph)} />; })}
  </g>;
  const lineIn = f < 300 && f >= 0;
  void lineIn;
  // ---------- render ----------
  const boatGroup = (refl: boolean) => <g transform={`rotate(${roll} ${BOAT_X} ${WL})`}>
    <Hull x={BOAT_X} y={deck + 70} />
    {!refl && <>
      {f < 575 && <Rig2 id="pe" {...pIn} pose={pp} mouth={pMouth} blink={blinkAt(f, 7, [505, 590]) || pl.blink} light={L} />}
      <Rig2 id="je" {...jIn} pose={jp} mouth={jMouth} blink={blinkAt(f, 2, [330]) || jl.blink} light={L} />
      {f >= 575 && <Rig2 id="pe" {...pIn} pose={pp} mouth={pMouth} blink={blinkAt(f, 7, [505, 590]) || pl.blink} light={L} />}
    </>}
    {refl && <><ellipse cx={jx} cy={deck - 150} rx={60} ry={190} fill="#efe6d2" opacity={0.6} /><ellipse cx={px} cy={deck - 130} rx={70} ry={170} fill="#8a6446" opacity={0.6} /></>}
    <Hull x={BOAT_X} y={deck + 70} front />
  </g>;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* background layer: its own SVG, blurred with a CSS filter (depth of field). An SVG feGaussianBlur on a large,
          zoomed group corrupted ~25 % of frames in sequential renders (tiled garbage); the CSS blur does not. */}
      <div style={{position: 'absolute', inset: 0, filter: dof > 0.4 ? `blur(${dof.toFixed(1)}px)` : undefined}}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{overflow: 'hidden', position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(${tx} ${ty}) scale(${cam.z})`}>
            <Sky f={f} />
            {/* partners' boat (James and John, v7, v10) */}
            <g transform={`translate(0 ${Math.sin(f / 19) * 4 + load * 8})`}>
              <Rig2 id="ja" c={JAMES2} x={140} ground={WL - 18} s={0.42} pose={P({yaw: 0.6, armL: {a: 50, b: 30, hand: 'grip'}, armR: {a: 60, b: 20, hand: 'grip'}, lean: 10})} light={L} t={f} />
              <Rig2 id="jo" c={JOHN2} x={250} ground={WL - 18} s={0.42} pose={P({yaw: 0.6, ...FACE.surprise, armL: {a: 40, b: 30}, armR: {a: 80, b: 10, hand: 'point'}})} light={L} t={f} />
              <Hull x={200} y={WL + 10} w={320} front />
            </g>
          </g>
        </svg>
      </div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{overflow: 'hidden', position: 'absolute', left: 0, top: 0}}>
        <defs>
          <clipPath id="l5_below"><rect x={-600} y={WL} width={2800} height={1400} /></clipPath>
          <radialGradient id="l5_vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#1a0a20" stopOpacity="0.55" /></radialGradient>
        </defs>
        <g transform={`translate(${tx} ${ty}) scale(${cam.z})`}>
          <Water f={f} />
          {/* reflection of the boat, squashed and broken up by ripples */}
          <g clipPath="url(#l5_below)" opacity={0.3}>
            <g transform={`translate(0 ${WL + 8}) scale(1 -0.6) translate(0 ${-WL})`}>{boatGroup(true)}</g>
            {Array.from({length: 14}).map((_, i) => <rect key={i} x={300} y={WL + 14 + i * 22} width={1000} height={6} fill="#4a6a9a" opacity={0.7} transform={`translate(${Math.sin(f / 8 + i) * 12} 0)`} />)}
          </g>
          {/* ripples around the hull */}
          {[0, 1, 2].map((i) => { const ph = ((f + i * 30) % 90) / 90; return <ellipse key={i} cx={BOAT_X} cy={WL + 22} rx={400 + ph * 160} ry={14 + ph * 10} fill="none" stroke="#fff" strokeOpacity={0.3 * (1 - ph)} strokeWidth={3} />; })}
          {net}
          {boatGroup(false)}
        </g>
        <rect width={1080} height={1920} fill="#ff9a50" opacity={0.05} />
        <rect width={1080} height={1920} fill="url(#l5_vig)" />
      </svg>
      <Sequence from={LINES.v5.startFrame}><Audio src={staticFile('luke5/peter_v5.mp3')} /></Sequence>
      <Sequence from={LINES.v8.startFrame}><Audio src={staticFile('luke5/peter_v8.mp3')} /></Sequence>
      <Sequence from={LINES.v10.startFrame}><Audio src={staticFile('luke5/jesus_v10.mp3')} /></Sequence>
    </AbsoluteFill>
  );
};
export const _k = [blend];
