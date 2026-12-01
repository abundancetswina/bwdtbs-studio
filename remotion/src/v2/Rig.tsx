import React from 'react';

// Animation Engine 2.0 — skeletal character rig (Phase 1, 1 Dec 2026).
// One connected body per character: pelvis -> torso -> neck -> head, shoulders -> elbows -> hands,
// hips -> knees -> feet. Arms use forward kinematics (angles) or 2-bone IK (hand targets, for contact);
// legs always use 2-bone IK to foot targets, so planted feet never slide.
// Faces: eye direction, lids, blinks, two-part brows, nose, and the 9 Rhubarb mouth shapes (A–H, X).
// All coordinates are absolute frame pixels; s = character scale.

export const INK = '#141016';
export type Mouth = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'X';

export type CharSpec = {
  name: string;
  skin: string; tunic: string; tunic2?: string; sash?: string; belt?: string;
  hair?: string; hairStyle?: 'short' | 'long' | 'curly';
  beard?: string; beardStyle?: 'short' | 'full'; brows: string;
  headcloth?: string; band?: string;
  nose?: 'button' | 'broad' | 'none';
  headR: number; bodyW: number; bodyH: number; thigh: number; shin: number; upper: number; fore: number;
  hand: number; sleeve: 'long' | 'rolled';
};

export type Pose = {
  lean: number;        // torso lean, degrees (screen clockwise)
  kneel: number;       // 0 stand .. 1 kneeling (pelvis drops, shins fold back)
  headTilt: number;    // degrees
  headTurn: number;    // -1 (looks screen-left) .. 1 (screen-right)
  lookX: number; lookY: number;   // eye direction -1..1
  brow: number;        // -1 lowered .. 1 raised
  worry: number;       // 0..1 inner brow corners up (fear/grief/compassion); negative = angry
  lid: number;         // 0 open .. 1 closed
  smile: number;       // -1 sad .. 1 happy (rest mouth curve)
  la: number; lb: number; ra: number; rb: number; // arms FK: upper angle from straight down (outward +), elbow bend (inward +)
};
export const NEUTRAL: Pose = {lean: 0, kneel: 0, headTilt: 0, headTurn: 0, lookX: 0, lookY: 0, brow: 0, worry: 0, lid: 0, smile: 0.3, la: 10, lb: 8, ra: 10, rb: 8};

export type Pt = [number, number];
export type RigInput = {c: CharSpec; x: number; ground: number; s: number; pose: Pose; feet?: {l: Pt; r: Pt; liftL?: number; liftR?: number};
  handL?: Pt; handR?: Pt; bob?: number; breathe?: number};

const rad = (d: number) => (d * Math.PI) / 180;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// 2-bone IK: start S, target T, lengths, bend = +1/-1 (which side the middle joint goes)
export const ik = (S: Pt, T: Pt, l1: number, l2: number, bend: number): {j: Pt; e: Pt} => {
  let dx = T[0] - S[0], dy = T[1] - S[1];
  let d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.001, dmin = Math.abs(l1 - l2) + 0.001;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; }
  if (d < dmin) { const k = dmin / Math.max(d, 0.001); dx *= k; dy *= k; d = dmin; }
  const a = Math.atan2(dy, dx);
  const A = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const ang = a - bend * A;
  return {j: [S[0] + Math.cos(ang) * l1, S[1] + Math.sin(ang) * l1], e: [S[0] + dx, S[1] + dy]};
};
const rot = (p: Pt, o: Pt, deg: number): Pt => {
  const a = rad(deg), c = Math.cos(a), sn = Math.sin(a);
  return [o[0] + (p[0] - o[0]) * c - (p[1] - o[1]) * sn, o[1] + (p[0] - o[0]) * sn + (p[1] - o[1]) * c];
};

export type Joints = {pelvis: Pt; neck: Pt; head: Pt; shoulderL: Pt; shoulderR: Pt; elbowL: Pt; elbowR: Pt; handL: Pt; handR: Pt;
  hipL: Pt; hipR: Pt; kneeL: Pt; kneeR: Pt; footL: Pt; footR: Pt; shinK: number};

// Forward pass: pose -> joint positions (used for drawing AND by other characters/objects for contact)
export const solve = ({c, x, ground, s, pose, feet, handL, handR, bob = 0, breathe = 0}: RigInput): Joints => {
  const shinK = 1 - 0.92 * pose.kneel;
  const legLen = (c.thigh + c.shin * shinK) * s;
  const pelvis: Pt = [x, ground - legLen - 6 * s + bob * s];
  const torso = (c.bodyH - 30) * s * (1 + breathe * 0.012);
  const neck = rot([x, pelvis[1] - torso], pelvis, pose.lean);
  const head = rot([neck[0], neck[1] - c.headR * 0.78 * s], neck, pose.headTilt * 0.6);
  const sw = c.bodyW * 0.42 * s, shY = 26 * s;
  const shoulderL = rot([x - sw, pelvis[1] - torso + shY], pelvis, pose.lean);
  const shoulderR = rot([x + sw, pelvis[1] - torso + shY], pelvis, pose.lean);
  const arm = (S: Pt, side: number, a: number, b: number, target?: Pt) => {
    const l1 = c.upper * s, l2 = c.fore * s;
    if (target) { const r = ik(S, target, l1, l2, -side); return {j: r.j, e: r.e}; }  // elbows bend down/outward
    const t1 = rad(a + pose.lean * side * 0), t2 = rad(a - b);
    const j: Pt = [S[0] + side * Math.sin(t1) * l1, S[1] + Math.cos(t1) * l1];
    return {j, e: [j[0] + side * Math.sin(t2) * l2, j[1] + Math.cos(t2) * l2] as Pt};
  };
  const aL = arm(shoulderL, -1, pose.la, pose.lb, handL), aR = arm(shoulderR, 1, pose.ra, pose.rb, handR);
  const hw = c.bodyW * 0.2 * s;
  const hipL: Pt = [x - hw, pelvis[1]], hipR: Pt = [x + hw, pelvis[1]];
  const fL: Pt = feet?.l ?? [x - hw - 4 * s, ground], fR: Pt = feet?.r ?? [x + hw + 4 * s, ground];
  const fLy: Pt = [fL[0], fL[1] - (feet?.liftL ?? 0) * s], fRy: Pt = [fR[0], fR[1] - (feet?.liftR ?? 0) * s];
  const lL = ik(hipL, fLy, c.thigh * s, c.shin * shinK * s, 1), lR = ik(hipR, fRy, c.thigh * s, c.shin * shinK * s, -1);
  return {pelvis, neck, head, shoulderL, shoulderR, elbowL: aL.j, elbowR: aR.j, handL: aL.e, handR: aR.e,
    hipL, hipR, kneeL: lL.j, kneeR: lR.j, footL: lL.e, footR: lR.e, shinK};
};

// ---------- mouths (Rhubarb / Preston Blair set), drawn around (0,0), width w ----------
const MouthShape: React.FC<{m: Mouth; w: number; smile: number}> = ({m, w, smile}) => {
  const sk = Math.max(4, w * 0.075), dark = '#3a0f14', tongue = '#d6505a';
  const curve = smile * w * 0.22;
  switch (m) {
    case 'X': return <path d={`M${-w * 0.42} ${-curve * 0.3} Q0 ${curve} ${w * 0.42} ${-curve * 0.3}`} stroke={INK} strokeWidth={sk} fill="none" strokeLinecap="round" />;
    case 'A': return <path d={`M${-w * 0.36} 0 Q0 ${curve * 0.4 + 2} ${w * 0.36} 0`} stroke={INK} strokeWidth={sk * 1.25} fill="none" strokeLinecap="round" />;
    case 'B': return <g><rect x={-w * 0.36} y={-w * 0.09} width={w * 0.72} height={w * 0.18} rx={w * 0.09} fill={dark} stroke={INK} strokeWidth={sk * 0.8} />
      <rect x={-w * 0.3} y={-w * 0.06} width={w * 0.6} height={w * 0.07} rx={3} fill="#fff" /></g>;
    case 'C': return <g><ellipse cx={0} cy={0} rx={w * 0.38} ry={w * 0.2} fill={dark} stroke={INK} strokeWidth={sk * 0.8} />
      <rect x={-w * 0.28} y={-w * 0.17} width={w * 0.56} height={w * 0.07} rx={3} fill="#fff" /><ellipse cx={0} cy={w * 0.11} rx={w * 0.2} ry={w * 0.06} fill={tongue} /></g>;
    case 'D': return <g><ellipse cx={0} cy={w * 0.04} rx={w * 0.44} ry={w * 0.32} fill={dark} stroke={INK} strokeWidth={sk * 0.8} />
      <rect x={-w * 0.32} y={-w * 0.25} width={w * 0.64} height={w * 0.08} rx={3} fill="#fff" /><ellipse cx={0} cy={w * 0.22} rx={w * 0.25} ry={w * 0.09} fill={tongue} /></g>;
    case 'E': return <g><ellipse cx={0} cy={0} rx={w * 0.27} ry={w * 0.25} fill={dark} stroke={INK} strokeWidth={sk * 0.8} /><ellipse cx={0} cy={w * 0.13} rx={w * 0.14} ry={w * 0.06} fill={tongue} /></g>;
    case 'F': return <ellipse cx={0} cy={0} rx={w * 0.14} ry={w * 0.15} fill={dark} stroke={INK} strokeWidth={sk} />;
    case 'G': return <g><ellipse cx={0} cy={0} rx={w * 0.34} ry={w * 0.12} fill={dark} stroke={INK} strokeWidth={sk * 0.8} />
      <rect x={-w * 0.26} y={-w * 0.11} width={w * 0.52} height={w * 0.1} rx={3} fill="#fff" /></g>;
    case 'H': return <g><ellipse cx={0} cy={0} rx={w * 0.36} ry={w * 0.22} fill={dark} stroke={INK} strokeWidth={sk * 0.8} />
      <ellipse cx={0} cy={-w * 0.06} rx={w * 0.16} ry={w * 0.1} fill={tongue} /></g>;
  }
};

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};

// ---------- drawing ----------
export const Rig: React.FC<RigInput & {id: string; mouth?: Mouth; blink?: boolean; light?: number; carry?: React.ReactNode}> = (props) => {
  const {c, s, pose, id, mouth = 'X', blink, light = -1} = props;
  const J = solve(props);
  const hr = c.headR * s, lw = 11 * s, sleeveW = 30 * s;
  const limb = (a: Pt, b: Pt, e: Pt, w: number, col = INK) => <path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${e[0]} ${e[1]}`} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  const hand = (p: Pt) => <circle cx={p[0]} cy={p[1]} r={c.hand * s} fill={c.skin} stroke={INK} strokeWidth={5 * s} />;
  const foot = (p: Pt, side: number) => <ellipse cx={p[0] + side * 8 * s} cy={p[1] - 2 * s} rx={(J.shinK < 0.6 ? 14 : 24) * s} ry={10 * s} fill={INK} />;
  // torso path in local frame then rotated
  const P = J.pelvis, tw = c.bodyW * s / 2, th = (c.bodyH) * s;
  const top = P[1] - th + 26 * s, bot = P[1] + 34 * s;
  const body = `M${P[0]} ${top} C${P[0] + tw * 0.98} ${top} ${P[0] + tw} ${top + tw * 0.5} ${P[0] + tw} ${top + tw} L${P[0] + tw} ${bot - tw * 0.55} Q${P[0] + tw} ${bot} ${P[0] + tw * 0.45} ${bot} L${P[0] - tw * 0.45} ${bot} Q${P[0] - tw} ${bot} ${P[0] - tw} ${bot - tw * 0.55} L${P[0] - tw} ${top + tw} C${P[0] - tw} ${top + tw * 0.5} ${P[0] - tw * 0.98} ${top} ${P[0]} ${top} Z`;
  const H = J.head, turn = pose.headTurn, fx = turn * hr * 0.26;
  const eyeY = H[1] - hr * 0.02, eyeDX = hr * 0.36;
  const lid = blink ? 1 : pose.lid;
  const eye = (ex: number) => {
    const ry = hr * 0.15 * Math.max(0.08, 1 - lid), rx = hr * 0.105;
    const lx = pose.lookX * hr * 0.05, ly = pose.lookY * hr * 0.05;
    return <g key={'eye' + ex}>
      <ellipse cx={ex + lx} cy={eyeY + ly + (hr * 0.15 - ry) * 0.7} rx={rx} ry={ry} fill={INK} />
      {lid < 0.6 && <circle cx={ex + lx + rx * 0.35} cy={eyeY + ly - ry * 0.4} r={rx * 0.3} fill="#fff" opacity={0.9} />}
    </g>;
  };
  const brow = (ex: number, side: number) => {
    const by = eyeY - hr * 0.3 - pose.brow * hr * 0.08;
    const inner = -pose.worry * hr * 0.09, outer = pose.worry * hr * 0.03;
    const xi = ex - side * hr * 0.14, xo = ex + side * hr * 0.16;
    return <path key={'brow' + ex} d={`M${xi} ${by + inner} Q${(xi + xo) / 2} ${by - hr * 0.04 + (inner + outer) / 2} ${xo} ${by + outer}`} stroke={c.brows} strokeWidth={8 * s} fill="none" strokeLinecap="round" />;
  };
  const gid = `${id}_g`;
  const lit = light > 0 ? 1 : 0;
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1={lit} y1="0" x2={1 - lit} y2="0"><stop offset="0" stopColor={shade(c.tunic, 1.08)} /><stop offset="1" stopColor={shade(c.tunic, 0.78)} /></linearGradient>
        <linearGradient id={gid + 'h'} x1={lit} y1="0" x2={1 - lit} y2="0"><stop offset="0" stopColor={shade(c.skin, 1.1)} /><stop offset="1" stopColor={shade(c.skin, 0.86)} /></linearGradient>
      </defs>
      {/* contact shadows */}
      <ellipse cx={P[0]} cy={props.ground + 4 * s} rx={tw * 1.3} ry={16 * s} fill="#000" opacity={0.28} />
      {[J.footL, J.footR].map((f, i) => <ellipse key={i} cx={f[0]} cy={props.ground + 2 * s} rx={22 * s * clamp01(1 - (props.ground - f[1]) / (60 * s))} ry={7 * s} fill="#000" opacity={0.3} />)}
      {/* long hair behind */}
      {c.hairStyle === 'long' && <path d={`M${H[0] - hr * 0.95 + fx * 0.4} ${H[1] - hr * 0.1} Q${H[0] - hr * 1.05} ${H[1] + hr * 1.1} ${H[0] - hr * 0.55} ${H[1] + hr * 1.15} L${H[0] + hr * 0.55} ${H[1] + hr * 1.15} Q${H[0] + hr * 1.05} ${H[1] + hr * 1.1} ${H[0] + hr * 0.95 + fx * 0.4} ${H[1] - hr * 0.1} Z`} fill={c.hair} stroke={INK} strokeWidth={6 * s} />}
      {/* legs */}
      {limb(J.hipL, J.kneeL, J.footL, lw)}{limb(J.hipR, J.kneeR, J.footR, lw)}
      {foot(J.footL, -1)}{foot(J.footR, 1)}
      {pose.kneel > 0.4 && [J.kneeL, J.kneeR].map((k, i) => <ellipse key={i} cx={k[0]} cy={k[1] - 2 * s} rx={17 * s} ry={13 * s} fill={INK} opacity={Math.min(1, (pose.kneel - 0.4) * 3)} />)}
      {/* back arm sleeves drawn before body when crossing? keep simple: arms after body */}
      <g transform={`rotate(${pose.lean} ${P[0]} ${P[1]})`}>
        <path d={body} fill={`url(#${gid})`} stroke={INK} strokeWidth={6 * s} strokeLinejoin="round" />
        {c.sash && <path d={`M${P[0] - tw * 0.72} ${top + tw * 0.55} L${P[0] + tw * 0.6} ${bot - tw * 0.2} L${P[0] + tw * 0.86} ${bot - tw * 0.48} L${P[0] - tw * 0.42} ${top + tw * 0.3} Z`} fill={c.sash} stroke={INK} strokeWidth={4 * s} strokeLinejoin="round" />}
        {c.belt && <rect x={P[0] - tw * 0.99} y={P[1] - 10 * s} width={tw * 1.98} height={18 * s} fill={c.belt} stroke={INK} strokeWidth={4 * s} />}
        {c.tunic2 && <path d={`M${P[0] - tw * 0.35} ${top + 4 * s} L${P[0]} ${top + tw * 0.55} L${P[0] + tw * 0.35} ${top + 4 * s}`} stroke={c.tunic2} strokeWidth={9 * s} fill="none" />}
      </g>
      {/* arms: bare ink limb from where the sleeve ends, sleeve drawn over it */}
      {[[J.shoulderL, J.elbowL, J.handL], [J.shoulderR, J.elbowR, J.handR]].map(([S, E, Hd], i) => {
        const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
        const long = c.sleeve === 'long';
        const sEnd = long ? lerp(E, Hd, 0.5) : lerp(S, E, 0.55);
        return <g key={i}>
          {long ? limb(sEnd, Hd, Hd, lw) : limb(sEnd, E, Hd, lw)}
          {long ? <>{limb(S, E, sEnd, sleeveW + 10 * s)}{limb(S, E, sEnd, sleeveW, c.tunic)}</> : <>{limb(S, sEnd, sEnd, sleeveW + 10 * s)}{limb(S, sEnd, sEnd, sleeveW, c.tunic)}</>}
        </g>;
      })}
      {props.carry}
      {hand(J.handL)}{hand(J.handR)}
      {/* head */}
      <g transform={`rotate(${pose.headTilt} ${H[0]} ${H[1] + hr})`}>
        {c.headcloth && <path d={`M${H[0] - hr * 1.12} ${H[1] + hr * 0.95} L${H[0] - hr * 1.12} ${H[1] - hr * 0.1} A${hr * 1.12} ${hr * 1.12} 0 0 1 ${H[0] + hr * 1.12} ${H[1] - hr * 0.1} L${H[0] + hr * 1.12} ${H[1] + hr * 0.95} Z`} fill={c.headcloth} stroke={INK} strokeWidth={6 * s} />}
        <circle cx={H[0]} cy={H[1]} r={hr} fill={`url(#${gid}h)`} stroke={INK} strokeWidth={7 * s} />
        {c.beard && (c.beardStyle === 'full'
          ? <path d={`M${H[0] - hr * 0.97 + fx * 0.3} ${H[1] + hr * 0.05} Q${H[0] - hr * 0.85} ${H[1] + hr * 1.3} ${H[0] + fx * 0.5} ${H[1] + hr * 1.32} Q${H[0] + hr * 0.85} ${H[1] + hr * 1.3} ${H[0] + hr * 0.97 + fx * 0.3} ${H[1] + hr * 0.05} Q${H[0] + hr * 0.6} ${H[1] + hr * 0.62} ${H[0] + fx} ${H[1] + hr * 0.62} Q${H[0] - hr * 0.6} ${H[1] + hr * 0.62} ${H[0] - hr * 0.97 + fx * 0.3} ${H[1] + hr * 0.05} Z`} fill={c.beard} stroke={INK} strokeWidth={6 * s} />
          : <path d={`M${H[0] - hr * 0.9 + fx * 0.3} ${H[1] + hr * 0.25} Q${H[0] - hr * 0.75} ${H[1] + hr * 1.02} ${H[0] + fx * 0.5} ${H[1] + hr * 1.05} Q${H[0] + hr * 0.75} ${H[1] + hr * 1.02} ${H[0] + hr * 0.9 + fx * 0.3} ${H[1] + hr * 0.25} Q${H[0] + hr * 0.55} ${H[1] + hr * 0.66} ${H[0] + fx} ${H[1] + hr * 0.66} Q${H[0] - hr * 0.55} ${H[1] + hr * 0.66} ${H[0] - hr * 0.9 + fx * 0.3} ${H[1] + hr * 0.25} Z`} fill={c.beard} stroke={INK} strokeWidth={6 * s} />)}
        {c.hair && !c.headcloth && (c.hairStyle === 'curly'
          ? <g>{Array.from({length: 9}).map((_, i) => { const a = Math.PI * (1.05 + i * 0.112); return <circle key={i} cx={H[0] + Math.cos(a) * hr * 0.86 + fx * 0.3} cy={H[1] - hr * 0.05 + Math.sin(a) * hr * 0.86} r={hr * 0.26} fill={c.hair} stroke={INK} strokeWidth={5 * s} />; })}</g>
          : <path d={`M${H[0] - hr} ${H[1] - hr * 0.05} A${hr} ${hr} 0 0 1 ${H[0] + hr} ${H[1] - hr * 0.05} Q${H[0] + hr * 0.7 + fx} ${H[1] - hr * 0.62} ${H[0] + hr * 0.25 + fx} ${H[1] - hr * 0.55} Q${H[0] + fx * 0.5} ${H[1] - hr * 0.78} ${H[0] - hr * 0.3 + fx} ${H[1] - hr * 0.52} Q${H[0] - hr * 0.75 + fx} ${H[1] - hr * 0.6} ${H[0] - hr} ${H[1] - hr * 0.05} Z`} fill={c.hair} stroke={INK} strokeWidth={6 * s} />)}
        {c.headcloth && <path d={`M${H[0] - hr * 0.92} ${H[1] - hr * 0.5} Q${H[0]} ${H[1] - hr * 1.0} ${H[0] + hr * 0.92} ${H[1] - hr * 0.5}`} stroke={c.band ?? '#8a3a2a'} strokeWidth={13 * s} fill="none" />}
        {eye(H[0] - eyeDX + fx)}{eye(H[0] + eyeDX + fx)}
        {brow(H[0] - eyeDX + fx, -1)}{brow(H[0] + eyeDX + fx, 1)}
        {c.nose === 'broad' && <path d={`M${H[0] + fx * 1.2 - hr * 0.08} ${H[1] + hr * 0.12} Q${H[0] + fx * 1.2 + hr * 0.2} ${H[1] + hr * 0.24} ${H[0] + fx * 1.2 - hr * 0.06} ${H[1] + hr * 0.3}`} stroke={INK} strokeWidth={5 * s} fill="none" strokeLinecap="round" />}
        {c.nose === 'button' && <path d={`M${H[0] + fx * 1.2 - hr * 0.05} ${H[1] + hr * 0.16} Q${H[0] + fx * 1.2 + hr * 0.1} ${H[1] + hr * 0.22} ${H[0] + fx * 1.2 - hr * 0.03} ${H[1] + hr * 0.27}`} stroke={INK} strokeWidth={4.5 * s} fill="none" strokeLinecap="round" />}
        <g transform={`translate(${H[0] + fx * 1.1} ${H[1] + hr * 0.46})`}><MouthShape m={mouth} w={hr * 0.62} smile={pose.smile} /></g>
      </g>
    </g>
  );
};
