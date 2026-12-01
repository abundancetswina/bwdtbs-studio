import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rig, solve, Pose, Pt, NEUTRAL} from './Rig';
import {JESUS, PETER, EXPR} from './Chars';
import {poseAt, num, walk, mouthAt, blinkAt, breath, easeInOut, easeBack, Key} from './Motion';
import cues from '../../public/v2test/jesus_line.lipsync.json';

// Phase 1 technical test (1 Dec 2026): rig, planted-foot walk, IK contact, lip sync, expressions, shot changes.
// Luke 5:8–10 staging: Peter falls down at Jesus' knees (v8) and Jesus says "Do not be afraid. From now on you will catch men." (v10).
// Inferred staging (not in the text): Jesus walking up the shore, Peter holding a net, the hand on Peter's shoulder.

const G = 1500;                 // ground line
const LINE_AT = 150;            // frame Jesus starts speaking
const W = 1080;

const lerpPt = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export const Lake: React.FC<{f: number}> = ({f}) => (
  <g>
    <defs>
      <linearGradient id="t_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6ab0" /><stop offset="0.55" stopColor="#f0a88a" /><stop offset="1" stopColor="#ffe2b0" /></linearGradient>
      <radialGradient id="t_sun"><stop offset="0" stopColor="#fff6d8" stopOpacity="1" /><stop offset="0.3" stopColor="#ffd890" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb070" stopOpacity="0" /></radialGradient>
      <linearGradient id="t_lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8a890" /><stop offset="0.25" stopColor="#7a8ab8" /><stop offset="1" stopColor="#3a5a8a" /></linearGradient>
      <linearGradient id="t_sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8b88a" /><stop offset="1" stopColor="#a8845e" /></linearGradient>
    </defs>
    <rect x={-200} y={-200} width={W + 400} height={1500} fill="url(#t_sky)" />
    <circle cx={300} cy={980} r={520} fill="url(#t_sun)" />
    <path d="M-200 1060 C 100 960 300 1000 520 980 C 760 950 950 1010 1300 990 L1300 1100 L-200 1100 Z" fill="#9a7a98" opacity={0.85} />
    <path d="M-200 1090 C 200 1040 500 1070 800 1050 C 1000 1040 1150 1070 1300 1060 L1300 1110 L-200 1110 Z" fill="#7a6a88" />
    <rect x={-200} y={1100} width={W + 400} height={300} fill="url(#t_lake)" />
    {Array.from({length: 34}).map((_, i) => {
      const y = 1110 + (i % 11) * 26, ph = (f * (0.6 + (i % 5) * 0.15) + i * 97) % 1500 - 200;
      return <rect key={i} x={ph} y={y} width={60 + (i % 4) * 40} height={4} rx={2} fill={i % 3 ? '#ffd8b0' : '#ffffff'} opacity={0.35 + 0.25 * Math.sin(f / 9 + i)} />;
    })}
    {/* boat: bobs and rolls on the water */}
    <g transform={`translate(860 ${1335 + Math.sin(f / 18) * 6}) rotate(${Math.sin(f / 23) * 2})`}>
      <path d="M-300 -40 L300 -40 L240 50 L-240 50 Z" fill="#7a4a2a" stroke="#141016" strokeWidth={6} strokeLinejoin="round" />
      <path d="M-280 -22 L280 -22" stroke="#a8744e" strokeWidth={10} />
      <rect x={-8} y={-330} width={16} height={290} fill="#6e4424" stroke="#141016" strokeWidth={4} />
      <path d="M10 -320 Q120 -200 10 -80 Z" fill="#efe3c8" stroke="#141016" strokeWidth={4} opacity={0.95} />
    </g>
    <path d={`M-200 1390 Q 300 ${1372 + Math.sin(f / 14) * 5} 600 1384 Q 900 ${1396 + Math.sin(f / 11) * 5} 1300 1378 L1300 1420 L-200 1420 Z`} fill="#f4e8d8" opacity={0.6} />
    <rect x={-200} y={1400} width={W + 400} height={700} fill="url(#t_sand)" />
    {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={(i * 131) % 1200} cy={1430 + ((i * 53) % 420)} rx={8 + (i % 5) * 4} ry={3} fill="#8a6a44" opacity={0.25} />)}
    {[[60, 1560], [980, 1600], [150, 1700]].map(([x, y], i) => <g key={i}>{Array.from({length: 7}).map((_, j) => {
      const sw = Math.sin(f / 20 + j + i) * 10;
      return <path key={j} d={`M${x + j * 10} ${y} Q${x + j * 10 + sw * 0.5} ${y - 60} ${x + j * 10 + sw} ${y - 110 - (j % 3) * 20}`} stroke="#6a7a3a" strokeWidth={6} fill="none" strokeLinecap="round" />;
    })}</g>)}
    {[0, 1, 2].map((i) => { const x = (200 + i * 260 + f * 1.4) % 1300 - 100, y = 520 + i * 70, w = Math.sin(f / 4 + i) * 14;
      return <path key={i} d={`M${x - 26} ${y - w} Q${x - 12} ${y - 8} ${x} ${y} Q${x + 12} ${y - 8} ${x + 26} ${y - w}`} stroke="#3a3040" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  </g>
);

export const RigTest: React.FC = () => {
  const f = useCurrentFrame();
  // ---------------- Jesus ----------------
  const js = 1.12, jHip = JESUS.bodyW * 0.2 * js + 4 * js;
  const w = walk(f, {f0: 0, f1: 72, x0: -170, x1: 450, ground: G, s: js, hip: jHip, period: 24, lift: 22});
  const jKeys: Key[] = [
    [0, {...EXPR.peace, headTurn: 0.35, lookX: 0.6}, 0],
    [95, {...EXPR.compassion, headTurn: 0.45, lookX: 0.9, lookY: 0.1}, 16],
    [135, {lookY: 0.55, headTilt: 8, lean: 4}, 18],
    [LINE_AT + 8, {ra: 40, rb: 70, la: 18, lb: 20}, 10, easeBack],          // opening gesture as He starts to speak
    [LINE_AT + 70, {...EXPR.peace, smile: 0.6, lookY: 0.35}, 20],
  ];
  const jp: Pose = poseAt(f, jKeys);
  if (f < 80) { jp.la = 12 + w.swing * 16; jp.ra = 12 - w.swing * 16; jp.lb = 10; jp.rb = 10; }
  const jBlink = blinkAt(f, 3, [96]);
  const jMouth = mouthAt(f, cues.mouthCues, LINE_AT);

  // ---------------- Peter ----------------
  const ps = 1.06, px = 800;
  const pKeys: Key[] = [
    [0, {...EXPR.peace, headTurn: 0, lookX: 0, lookY: 0.6, la: 30, lb: 60, ra: 30, rb: 60}, 0],  // looking down at his net
    [62, {headTurn: -0.55, lookX: -0.9, lookY: 0}, 10],
    [78, {...EXPR.surprise}, 8, easeBack],
    [112, {la: 20, lb: 10, ra: 20, rb: 10}, 12],                                                     // lets go of the net
    [140, {kneel: 1, lean: -10, headTilt: -6, ...EXPR.fear, lookY: 0.7, lookX: -0.4, lid: 0.35, headTurn: -0.4}, 28],
    [205, {lookY: -0.2, lid: 0.1, worry: 0.6, brow: 0.5}, 22],
    [245, {...EXPR.wonder, lookY: -0.75, lookX: -0.7, headTilt: -10, headTurn: -0.5, smile: 0.7}, 28],
  ];
  const pp = poseAt(f, pKeys);
  const pBr = breath(f, 5, pp.worry > 0.6 ? 1.8 : 1);                                                   // faster breathing when afraid
  const pBase = {c: PETER, x: px, ground: G, s: ps, pose: pp, breathe: pBr};
  // net: held in both hands until 98, then falls to the sand
  const netHold = f < 98;
  const netY = netHold ? 0 : num(f, [[98, 0], [116, 1]], (t) => t * t);
  const netL: Pt = [px - 62, 1330], netR: Pt = [px + 62, 1330];
  const prayK = num(f, [[124, 0], [146, 1]]);
  const pJ0 = solve({...pBase});
  const chest: Pt = [pJ0.neck[0] - 8, pJ0.neck[1] + 70 * ps];
  const handLp: Pt | undefined = netHold ? netL : prayK > 0 ? lerpPt(pJ0.handL, [chest[0] - 12, chest[1]], prayK) : undefined;
  const handRp: Pt | undefined = netHold ? netR : prayK > 0 ? lerpPt(pJ0.handR, [chest[0] + 12, chest[1]], prayK) : undefined;
  const pJ = solve({...pBase, handL: handLp, handR: handRp});
  const pBlink = blinkAt(f, 7, [70, 206]);

  // Jesus' right hand reaches to Peter's left shoulder (contact constraint follows Peter's breathing)
  const reach = num(f, [[LINE_AT + 22, 0], [LINE_AT + 46, 1]], easeInOut);
  const jBaseIn = {c: JESUS, x: w.x, ground: G, s: js, pose: jp, feet: w.feet, bob: w.bob, breathe: breath(f, 1)};
  const jFK = solve(jBaseIn);
  const touch: Pt = [pJ.shoulderL[0] + 6, pJ.shoulderL[1] + 4];
  const jHandR = reach > 0 ? lerpPt(jFK.handR, touch, reach) : undefined;

  // net drawn between Peter's hands while held, crumpled on the sand after
  const net = netHold
    ? <g><path d={`M${pJ.handL[0]} ${pJ.handL[1]} Q${px} ${pJ.handL[1] + 150} ${pJ.handR[0]} ${pJ.handR[1]} Z`} fill="#c9b48a" opacity={0.55} stroke="#5a4a30" strokeWidth={4} />
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${pJ.handL[0] + i * 24} ${pJ.handL[1] + 4} L${pJ.handL[0] + 20 + i * 18} ${pJ.handL[1] + 110 - Math.abs(i - 2.5) * 14}`} stroke="#5a4a30" strokeWidth={3} />)}</g>
    : <g opacity={0.95}>{(() => { const y0 = 1340 + netY * (G - 1350), spread = 60 + netY * 70; return <>
        <path d={`M${px - spread} ${y0 + 10} Q${px - spread * 0.4} ${y0 - 30 + netY * 20} ${px} ${y0 - 12} Q${px + spread * 0.5} ${y0 - 34 + netY * 22} ${px + spread} ${y0 + 10} Z`} fill="#c9b48a" stroke="#5a4a30" strokeWidth={4} />
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M${px - spread + i * spread / 3.2} ${y0 + 8} L${px - spread * 0.6 + i * spread / 3.6} ${y0 - 16 + netY * 10}`} stroke="#5a4a30" strokeWidth={3} />)}
        <path d={`M${px - spread * 0.8} ${y0 - 4} Q${px} ${y0 - 20 + netY * 12} ${px + spread * 0.8} ${y0 - 4}`} stroke="#5a4a30" strokeWidth={3} fill="none" /></>; })()}</g>;

  // ---------------- camera: 3 shots ----------------
  const shot = f < 150 ? 0 : f < 215 ? 1 : 2;
  const cam = [
    {cx: 540, cy: 1180, s0: 1.0, s1: 1.06, a: 0, b: 150},           // wide establishing, slow push-in
    {cx: 660, cy: 1190, s0: 1.45, s1: 1.52, a: 150, b: 215},        // medium two-shot for the line
    {cx: 760, cy: 1060, s0: 2.05, s1: 2.2, a: 215, b: 300},         // close-up on Peter's reaction
  ][shot];
  const cs = cam.s0 + (cam.s1 - cam.s0) * easeInOut(Math.min(1, (f - cam.a) / (cam.b - cam.a)));
  const tx = W / 2 - cam.cx * cs, ty = 1920 * 0.5 - cam.cy * cs;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={W} height={1920} viewBox={`0 0 ${W} 1920`}>
        <g transform={`translate(${tx} ${ty}) scale(${cs})`}>
          <Lake f={f} />
          {!netHold && net}
          <Rig id="peter" {...pBase} handL={handLp} handR={handRp} mouth="X" blink={pBlink} light={-1} carry={netHold ? net : undefined} />
          <Rig id="jesus" {...jBaseIn} handR={jHandR} mouth={jMouth} blink={jBlink} light={-1} />
        </g>
        {/* warm grade + vignette */}
        <defs><radialGradient id="t_vig" cx="0.5" cy="0.55" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.5" /></radialGradient></defs>
        <rect width={W} height={1920} fill="#ff9a50" opacity={0.06} />
        <rect width={W} height={1920} fill="url(#t_vig)" />
      </svg>
      <Sequence from={LINE_AT}><Audio src={staticFile('v2test/jesus_line.mp3')} /></Sequence>
    </AbsoluteFill>
  );
};
export const RIGTEST_FRAMES = 300;
export const _unused = NEUTRAL;
