import React from 'react';

// Animation Engine 2.0 — character rig v2 (1 Dec 2026, session 2).
// More natural proportions (head ≈ 1/4.5 of height), oval head with jaw, ears and nose, expressive eyes
// (white, iris, pupil, highlight, upper/lower lids), hands with fingers, a robe that drapes over thighs/knees,
// soft two-tone shading with a rim light, and a continuous view angle `yaw`:
//   0 = front, ±0.5 = three-quarter, ±1 = profile (facing screen-right for +), |yaw| > 1 turns toward the back (2 = rear view).
// Limbs are projected from 3D-ish angles, so an arm or shin pointing at the camera foreshortens correctly.
// Legs: FK angles with automatic ground contact (lowest knee/foot touches the ground) or IK to foot targets (walking).

export const INK = '#1a1418';
export type Mouth = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'X';
export type HandShape = 'relax' | 'open' | 'point' | 'fist' | 'grip' | 'pray';
export type Pt = [number, number];

export type Char2 = {
  name: string; skin: string; skinShade: string; iris: string; brows: string;
  hair: string; hairStyle: 'long' | 'curly' | 'short' | 'none'; beard?: string; beardStyle?: 'short' | 'full';
  headcloth?: string; band?: string;
  robe: string; robeShade: string; robeLen: number;     // robe hem as a fraction of the shin below the knee (0.9 = ankle length)
  sash?: string; belt?: string; mantle?: string; mantleShade?: string; sleeve: 'long' | 'rolled';
  headR: number; neck: number; torso: number; shoulderW: number; hipW: number; thigh: number; shin: number; upper: number; fore: number; hand: number;
  posture: number;     // + = shoulders forward (Peter), 0 upright
};

export type Arm = {a: number; b: number; hand?: HandShape; target?: Pt; rel?: Pt; twist?: number};   // rel = hand target relative to the chest (unscaled units, x toward facing)
export type Leg = {t: number; k: number};   // thigh angle from down (+ forward), knee bend (+ shin folds back)
export type Pose2 = {
  yaw: number; lean: number; tilt: number;                 // lean = forward bend at the hips (deg), tilt = sideways (deg)
  headYaw: number; headTilt: number; nod: number;          // head relative to body; nod + = chin down (deg)
  lookX: number; lookY: number; brow: number; worry: number; lid: number; smile: number;
  armL: Arm; armR: Arm; legL: Leg; legR: Leg;
  seat?: number;       // if set, pelvis rests at this height above ground (sitting)
};
export const BASE2: Pose2 = {
  yaw: 0, lean: 0, tilt: 0, headYaw: 0, headTilt: 0, nod: 0, lookX: 0, lookY: 0, brow: 0, worry: 0, lid: 0, smile: 0.3,
  armL: {a: 8, b: 10, hand: 'relax'}, armR: {a: 8, b: 10, hand: 'relax'}, legL: {t: 0, k: 0}, legR: {t: 0, k: 0},
};

export type In2 = {c: Char2; x: number; ground: number; s: number; pose: Pose2;
  feet?: {l: Pt; r: Pt}; breathe?: number; wind?: number; bob?: number; t?: number};

const R = Math.PI / 180;
export const sgn = (v: number) => (v >= 0 ? 1 : -1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lp = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

export const ik2 = (S: Pt, T: Pt, l1: number, l2: number, bend: number): {j: Pt; e: Pt} => {
  let dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.01, dmin = Math.abs(l1 - l2) + 0.01;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; }
  if (d < dmin) { const k = dmin / Math.max(d, 0.01); dx *= k; dy *= k; d = dmin; }
  const a = Math.atan2(dy, dx), A = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const ang = a - bend * A;
  return {j: [S[0] + Math.cos(ang) * l1, S[1] + Math.sin(ang) * l1], e: [S[0] + dx, S[1] + dy]};
};

export type J2 = {pelvis: Pt; chest: Pt; neck: Pt; head: Pt; shL: Pt; shR: Pt; elL: Pt; elR: Pt; wrL: Pt; wrR: Pt;
  hipL: Pt; hipR: Pt; knL: Pt; knR: Pt; ftL: Pt; ftR: Pt; facing: number; front: number; side: number; back: boolean; leanR: number};

// projection helpers: an angle measured from straight down, swinging "outward" (front view) or "forward" (side view)
const proj = (deg: number, len: number, out: number) => [Math.sin(deg * R) * len * out, Math.cos(deg * R) * len] as Pt;

export const solve2 = (inp: In2): J2 => {
  const {c, x, ground, s, pose, feet, breathe = 0, bob = 0} = inp;
  const yawA = Math.min(1, Math.abs(pose.yaw)), back = Math.abs(pose.yaw) > 1;
  const facing = sgn(pose.yaw || 0.0001);
  const side = Math.sin(yawA * Math.PI / 2), front = Math.cos(yawA * Math.PI / 2);   // 1/0 at front view
  const hipW = c.hipW * s * (0.35 + 0.65 * front);
  // ---- legs (relative to pelvis at origin) ----
  const legFK = (leg: Leg, sd: number) => {
    const out = facing * side + 0;                         // forward swing shows only in side-ish views
    const hip: Pt = [sd * hipW, 0];
    const k = proj(leg.t, c.thigh * s, out), kn: Pt = [hip[0] + k[0], hip[1] + k[1]];
    const f = proj(leg.t - leg.k, c.shin * s, out), ft: Pt = [kn[0] + f[0], kn[1] + f[1]];
    return {hip, kn, ft};
  };
  let L = legFK(pose.legL, -1), Rr = legFK(pose.legR, 1);
  const lowest = Math.max(L.kn[1], L.ft[1], Rr.kn[1], Rr.ft[1]);
  const py = pose.seat !== undefined ? ground - pose.seat * s : ground - lowest - 8 * s;
  const pelvis: Pt = [x, py + bob * s];
  const abs = (p: Pt): Pt => [p[0] + pelvis[0], p[1] + pelvis[1]];
  let hipL = abs(L.hip), hipR = abs(Rr.hip), knL = abs(L.kn), knR = abs(Rr.kn), ftL = abs(L.ft), ftR = abs(Rr.ft);
  if (feet) {   // walking: IK to planted foot targets, knees bend forward (toward facing)
    const bend = facing * (side > 0.3 ? 1 : 0.4);
    const a = ik2(hipL, feet.l, c.thigh * s, c.shin * s, -bend), b = ik2(hipR, feet.r, c.thigh * s, c.shin * s, -bend);
    knL = a.j; ftL = a.e; knR = b.j; ftR = b.e;
  }
  // ---- torso: lean forward (toward facing) around the pelvis ----
  const leanR = pose.lean * facing * (0.25 + 0.75 * side) + pose.tilt;
  const rot = (p: Pt, deg: number): Pt => { const a = deg * R, cs = Math.cos(a), sn = Math.sin(a);
    return [pelvis[0] + (p[0] - pelvis[0]) * cs - (p[1] - pelvis[1]) * sn, pelvis[1] + (p[0] - pelvis[0]) * sn + (p[1] - pelvis[1]) * cs]; };
  const tor = c.torso * s * (1 + breathe * 0.01);
  const fwdLean = pose.lean * (1 - side) * 0.35;            // in front view a forward bend shortens the torso
  const torH = tor * Math.cos(fwdLean * R);
  const post = c.posture * s * 10 * facing * side;
  const neck = rot([pelvis[0] + post, pelvis[1] - torH], leanR);
  const chest = rot([pelvis[0] + post * 0.6, pelvis[1] - torH * 0.62], leanR);
  const shW = c.shoulderW * s * (0.3 + 0.7 * front);
  const shY = pelvis[1] - torH + 14 * s;
  const shL = rot([pelvis[0] - shW + post + facing * side * -6 * s, shY], leanR), shR = rot([pelvis[0] + shW + post + facing * side * 6 * s, shY], leanR);
  const head = rot([neck[0] + facing * side * 4 * s, neck[1] - c.neck * s - c.headR * s * 0.95], leanR + pose.headTilt * 0.3);
  // ---- arms ----
  const arm = (S: Pt, A: Arm, sd: number) => {
    const l1 = c.upper * s, l2 = c.fore * s;
    const tgt: Pt | undefined = A.target ?? (A.rel ? [chest[0] + A.rel[0] * s * facing, chest[1] + A.rel[1] * s] : undefined);
    if (tgt) { const r = ik2(S, tgt, l1, l2, -sd * (side > 0.6 ? -facing * sd : 1)); return {el: r.j, wr: r.e}; }
    const out = lerp(sd, facing, side);
    const u = proj(A.a + leanR * sd * 0, l1, out), el: Pt = [S[0] + u[0], S[1] + u[1]];
    const v = proj(A.a - A.b, l2, out), wr: Pt = [el[0] + v[0], el[1] + v[1]];
    return {el, wr};
  };
  const aL = arm(shL, pose.armL, -1), aR = arm(shR, pose.armR, 1);
  return {pelvis, chest, neck, head, shL, shR, elL: aL.el, elR: aR.el, wrL: aL.wr, wrR: aR.wr, hipL, hipR, knL, knR, ftL, ftR,
    facing, front, side, back, leanR};
};

// ---------------- drawing pieces ----------------
const tube = (pts: Pt[], w: number, fill: string, stroke = INK, sw = 5) => {
  const d = 'M' + pts.map((p) => `${p[0]} ${p[1]}`).join(' L');
  return <g><path d={d} stroke={stroke} strokeWidth={w + sw * 2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={fill} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};

export const Hand: React.FC<{p: Pt; dir: number; shape: HandShape; r: number; skin: string; shade: string; flip: number}> = ({p, dir, shape, r, skin, shade, flip}) => {
  // local frame: wrist at 0,0, fingers pointing along +y (down the forearm direction)
  const fingers = (spread: number, curl: number, n = 4) => Array.from({length: n}).map((_, i) => {
    const off = (i - (n - 1) / 2) * r * 0.42, ang = (i - (n - 1) / 2) * spread;
    const len = r * (i === 0 || i === n - 1 ? 1.15 : 1.4) * (1 - curl * 0.5);
    return <g key={i} transform={`translate(${off * 0.9} ${r * 0.7}) rotate(${ang})`}>
      <rect x={-r * 0.2} y={-r * 0.1} width={r * 0.4} height={len + r * 0.1} rx={r * 0.2} fill={skin} stroke={INK} strokeWidth={r * 0.16} /></g>;
  });
  const palm = <ellipse cx={0} cy={r * 0.5} rx={r * 0.78} ry={r * 0.72} fill={skin} stroke={INK} strokeWidth={r * 0.18} />;
  const thumb = (ang: number, len = 0.9) => <g transform={`translate(${flip * r * 0.6} ${r * 0.3}) rotate(${ang * flip})`}><rect x={-r * 0.2} y={0} width={r * 0.42} height={r * len} rx={r * 0.21} fill={skin} stroke={INK} strokeWidth={r * 0.16} /></g>;
  let body: React.ReactNode;
  if (shape === 'fist') body = <g>{palm}<ellipse cx={0} cy={r * 1.05} rx={r * 0.8} ry={r * 0.42} fill={skin} stroke={INK} strokeWidth={r * 0.16} />{[-0.4, 0, 0.4].map((k) => <path key={k} d={`M${k * r} ${r * 0.8} L${k * r} ${r * 1.2}`} stroke={shade} strokeWidth={r * 0.1} />)}{thumb(-70, 0.7)}</g>;
  else if (shape === 'point') body = <g>{palm}<ellipse cx={-flip * r * 0.1} cy={r * 1.05} rx={r * 0.6} ry={r * 0.38} fill={skin} stroke={INK} strokeWidth={r * 0.16} />
    <g transform={`translate(${flip * r * 0.35} ${r * 0.9})`}><rect x={-r * 0.2} y={0} width={r * 0.42} height={r * 1.4} rx={r * 0.21} fill={skin} stroke={INK} strokeWidth={r * 0.16} /></g>{thumb(-40, 0.7)}</g>;
  else if (shape === 'open') body = <g>{palm}{fingers(14, 0)}{thumb(-55)}</g>;
  else if (shape === 'grip') body = <g>{palm}{fingers(4, 0.6)}{thumb(-20, 0.75)}</g>;
  else if (shape === 'pray') body = <g>{palm}{fingers(0, 0)}{thumb(-10, 0.8)}</g>;
  else body = <g>{palm}{fingers(5, 0.25)}{thumb(-25, 0.8)}</g>;
  return <g transform={`translate(${p[0]} ${p[1]}) rotate(${dir})`}>{body}</g>;
};

const MouthV2: React.FC<{m: Mouth; w: number; smile: number; lip: string}> = ({m, w, smile, lip}) => {
  const sk = Math.max(3, w * 0.07), dark = '#3a1016', tongue = '#c84a54', curve = smile * w * 0.2;
  const o = (rx: number, ry: number, cy = 0, teeth = 0, tng = 0) => <g>
    <ellipse cx={0} cy={cy} rx={w * rx} ry={w * ry} fill={dark} stroke={INK} strokeWidth={sk * 0.8} />
    {teeth > 0 && <rect x={-w * rx * 0.75} y={cy - w * ry * 0.92} width={w * rx * 1.5} height={w * teeth} rx={w * 0.03} fill="#fbf6ee" />}
    {tng > 0 && <ellipse cx={0} cy={cy + w * ry * 0.55} rx={w * rx * 0.6} ry={w * tng} fill={tongue} />}
    <path d={`M${-w * rx} ${cy} Q0 ${cy + w * ry * 1.25} ${w * rx} ${cy}`} stroke={lip} strokeWidth={sk * 0.6} fill="none" opacity={0.6} /></g>;
  switch (m) {
    case 'X': return <path d={`M${-w * 0.38} ${-curve * 0.35} Q0 ${curve + 2} ${w * 0.38} ${-curve * 0.35}`} stroke={INK} strokeWidth={sk} fill="none" strokeLinecap="round" />;
    case 'A': return <g><path d={`M${-w * 0.32} 0 Q0 ${curve * 0.3 + 1} ${w * 0.32} 0`} stroke={INK} strokeWidth={sk * 1.3} fill="none" strokeLinecap="round" /><path d={`M${-w * 0.2} ${w * 0.08} Q0 ${w * 0.14} ${w * 0.2} ${w * 0.08}`} stroke={lip} strokeWidth={sk * 0.7} fill="none" opacity={0.7} /></g>;
    case 'B': return o(0.34, 0.1, 0, 0.07);
    case 'C': return o(0.36, 0.2, 0, 0.07, 0.07);
    case 'D': return o(0.42, 0.32, w * 0.05, 0.08, 0.1);
    case 'E': return o(0.26, 0.24, 0, 0, 0.07);
    case 'F': return o(0.13, 0.14);
    case 'G': return o(0.32, 0.12, 0, 0.1);
    case 'H': return o(0.34, 0.22, 0, 0.05, 0.12);
  }
};

// ---------------- light model ----------------
// dx, dy: direction the key light comes FROM (screen space, -1..1). shadow: colour of the shade side (use the scene's
// ambient/sky colour, not black, so characters sit inside the environment). rim: back/edge light colour.
export type Light = {dx: number; dy: number; shadow: string; shadowO: number; rim: string; rimO: number; bounce: string; bounceO: number; soft: number; amb?: number};  // amb: how much the scene's ambient colour tints the whole character (night/lamp)
export const LIGHTS: Record<string, Light> = {
  dawn: {dx: -0.8, dy: -0.5, shadow: '#5a3a6a', shadowO: 0.42, rim: '#ffe2b0', rimO: 0.75, bounce: '#ffb070', bounceO: 0.18, soft: 1, amb: 0.1},
  day: {dx: -0.6, dy: -0.8, shadow: '#3a4a7a', shadowO: 0.32, rim: '#ffffff', rimO: 0.55, bounce: '#e8d8a0', bounceO: 0.14, soft: 1},
  night: {dx: 0.7, dy: -0.4, shadow: '#141a3a', shadowO: 0.55, rim: '#bcd0ff', rimO: 0.6, bounce: '#ff9a50', bounceO: 0.12, soft: 1, amb: 0.42},
  lamp: {dx: 0.8, dy: 0.1, shadow: '#2a1a24', shadowO: 0.55, rim: '#ffc870', rimO: 0.8, bounce: '#ff9a50', bounceO: 0.15, soft: 0.8, amb: 0.3},
  studio: {dx: -0.7, dy: -0.6, shadow: '#4a4058', shadowO: 0.35, rim: '#fff4e0', rimO: 0.6, bounce: '#e8dcc8', bounceO: 0.12, soft: 1},
};
// A filled shape with form shading: a soft core shadow on the side away from the light, a thin rim light on the lit
// edge and a warm bounce from the ground. Built from the shape itself (shifted copies inside a clip), so it follows any pose.
export const Shade: React.FC<{id: string; d: string; fill: string; L: Light; depth: number; sw: number; s: number; rim?: number; bounce?: boolean}> =
  ({id, d, fill, L, depth, sw, s, rim = 1, bounce = true}) => {
  const n = Math.hypot(L.dx, L.dy) || 1, ux = L.dx / n, uy = L.dy / n;
  // masks/rects are sized to the shape's own bounding box: huge mask textures (×camera zoom) break Chromium's GPU raster
  const nums = (d.match(/-?\d+(\.\d+)?(e-?\d+)?/g) ?? []).map(Number);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i + 1 < nums.length; i += 2) { x0 = Math.min(x0, nums[i]); x1 = Math.max(x1, nums[i]); y0 = Math.min(y0, nums[i + 1]); y1 = Math.max(y1, nums[i + 1]); }
  const pad = depth * 1.5 + 30; const bx = x0 - pad, by = y0 - pad, bw = x1 - x0 + pad * 2, bh = y1 - y0 + pad * 2;
  const big = <rect x={bx} y={by} width={bw} height={bh} />;
  return <g>
    <defs>
      <clipPath id={id + 'c'}><path d={d} /></clipPath>
      <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={bx} y={by} width={bw} height={bh}>
        <rect x={bx} y={by} width={bw} height={bh} fill="#fff" />
        <path d={d} transform={`translate(${ux * depth} ${uy * depth})`} fill="#000" /></mask>
      <mask id={id + 'n'} maskUnits="userSpaceOnUse" x={bx} y={by} width={bw} height={bh}>
        <rect x={bx} y={by} width={bw} height={bh} fill="#fff" />
        <path d={d} transform={`translate(${ux * depth * 0.55} ${uy * depth * 0.55})`} fill="#000" /></mask>
      <mask id={id + 'r'} maskUnits="userSpaceOnUse" x={bx} y={by} width={bw} height={bh}>
        <rect x={bx} y={by} width={bw} height={bh} fill="#fff" />
        <path d={d} transform={`translate(${-ux * 6 * s * rim} ${-uy * 6 * s * rim})`} fill="#000" /></mask>
      {bounce && <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stopColor={L.bounce} stopOpacity={0} /><stop offset="1" stopColor={L.bounce} stopOpacity={L.bounceO} /></linearGradient>}
    </defs>
    <path d={d} fill={fill} />
    <g clipPath={`url(#${id}c)`}>
      {React.cloneElement(big, {fill: L.shadow, opacity: L.shadowO * 0.55, mask: `url(#${id}m)`})}
      {React.cloneElement(big, {fill: L.shadow, opacity: L.shadowO * 0.55, mask: `url(#${id}n)`})}
      {rim > 0 && React.cloneElement(big, {fill: L.rim, opacity: L.rimO, mask: `url(#${id}r)`})}
      {bounce && <path d={d} fill={`url(#${id}g)`} />}
    </g>
    <path d={d} fill="none" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
  </g>;
};
// cylinder shading for tubes (arms, legs, neck): a shade band away from the light and a rim stripe toward it
const tubeShade = (pts: Pt[], w: number, L: Light) => {
  const n = Math.hypot(L.dx, L.dy) || 1, ux = L.dx / n, uy = L.dy / n;
  const off = (k: number) => 'M' + pts.map((p) => `${p[0] + ux * w * k} ${p[1] + uy * w * k}`).join(' L');
  return <g>
    <path d={off(-0.24)} stroke={L.shadow} strokeOpacity={L.shadowO} strokeWidth={w * 0.48} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={off(0.34)} stroke={L.rim} strokeOpacity={L.rimO * 0.8} strokeWidth={w * 0.14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>;
};

const hex = (c: string) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
// tint a character's whole palette toward the scene ambient colour so it sits inside night / lamp-lit sets
const tint = (c: Char2, L: Light): Char2 => { const k = L.amb ?? 0; if (!k) return c; const m = (x?: string) => (x && x.startsWith('#') ? mix(x, L.shadow, k) : x);
  return {...c, skin: m(c.skin)!, skinShade: m(c.skinShade)!, hair: m(c.hair)!, beard: m(c.beard), brows: m(c.brows)!, robe: m(c.robe)!, robeShade: m(c.robeShade)!,
    mantle: m(c.mantle), mantleShade: m(c.mantleShade), sash: m(c.sash), belt: m(c.belt), headcloth: m(c.headcloth), iris: m(c.iris)!}; };

const shadeOf = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};

export const Rig2: React.FC<In2 & {id: string; mouth?: Mouth; blink?: boolean; light?: number | Light; carry?: React.ReactNode; carryBack?: React.ReactNode}> = (props) => {
  const {s, pose, id, mouth = 'X', blink, ground, wind = 0, t = 0} = props;
  const Lt: Light = typeof props.light === 'object' ? props.light : {...LIGHTS.studio, dx: (props.light ?? -0.7) < 0 ? -0.7 : 0.7};
  const c = tint(props.c, Lt);
  const white = mix('#fbf8f2', Lt.shadow, (Lt.amb ?? 0) * 0.7);
  const light = Lt.dx;
  const J = solve2(props);
  const {facing, front, side, back} = J;
  const hr = c.headR * s, lw = 9 * s;
  const litX = light < 0 ? 0 : 1;
  const gid = (k: string) => `${id}_${k}`;
  // ----- robe skirt: from the hips, over the thighs, down past the knees (or onto the ground) -----
  const hem = (kn: Pt, ft: Pt): Pt => { const y = Math.min(ground - 3 * s, lerp(kn[1], ft[1], c.robeLen) + 6 * s); return [lerp(kn[0], ft[0], c.robeLen * 0.6), y]; };
  const sway = Math.sin(t / 13) * wind * 14 * s;
  const hw = c.hipW * s * (0.55 + 0.45 * front) + 14 * s;
  const wL: Pt = [J.pelvis[0] - hw, J.pelvis[1] - 10 * s], wR: Pt = [J.pelvis[0] + hw, J.pelvis[1] - 10 * s];
  const hL = hem(J.knL, J.ftL), hR = hem(J.knR, J.ftR);
  const flare = 22 * s;
  const kOutL: Pt = [Math.min(J.knL[0], J.hipL[0]) - 16 * s, J.knL[1]], kOutR: Pt = [Math.max(J.knR[0], J.hipR[0]) + 16 * s, J.knR[1]];
  const skirt = `M${wL[0]} ${wL[1]} Q${kOutL[0] - 4 * s} ${(wL[1] + kOutL[1]) / 2} ${kOutL[0]} ${kOutL[1]} L${Math.min(hL[0], kOutL[0]) - flare + sway} ${hL[1]}
    Q${(hL[0] + hR[0]) / 2 + sway} ${Math.max(hL[1], hR[1]) + 10 * s} ${Math.max(hR[0], kOutR[0]) + flare + sway} ${hR[1]} L${kOutR[0]} ${kOutR[1]} Q${kOutR[0] + 4 * s} ${(wR[1] + kOutR[1]) / 2} ${wR[0]} ${wR[1]} Z`;
  // ----- torso (bodice) in pelvis-rotated frame -----
  const P = J.pelvis, sw = c.shoulderW * s * (0.42 + 0.58 * front) + 10 * s;
  const top = J.neck[1] - P[1];   // negative (already includes lean when rotated? we draw unrotated then rotate)
  const torH = Math.hypot(J.neck[0] - P[0], J.neck[1] - P[1]);
  const bodice = `M${P[0] - sw * 0.92} ${P[1] - torH + 18 * s} Q${P[0]} ${P[1] - torH - 6 * s} ${P[0] + sw * 0.92} ${P[1] - torH + 18 * s}
    Q${P[0] + sw * 1.08} ${P[1] - torH + 40 * s} ${P[0] + sw * 0.98} ${P[1] - torH * 0.45} L${P[0] + hw} ${P[1] + 2 * s} L${P[0] - hw} ${P[1] + 2 * s}
    L${P[0] - sw * 0.98} ${P[1] - torH * 0.45} Q${P[0] - sw * 1.08} ${P[1] - torH + 40 * s} ${P[0] - sw * 0.92} ${P[1] - torH + 18 * s} Z`;
  void top;
  // ----- arms -----
  const nearIsR = facing > 0;
  const armDraw = (S: Pt, E: Pt, W: Pt, A: Arm, sd: number) => {
    const long = c.sleeve === 'long';
    const cuff: Pt = long ? lp(E, W, 0.6) : lp(S, E, 0.75);
    const dir = Math.atan2(W[1] - E[1], W[0] - E[0]) / R - 90;
    return <g key={'arm' + sd}>
      {tube(long ? [cuff, W] : [cuff, E, W], lw * 1.3, c.skin)}{tubeShade(long ? [cuff, W] : [cuff, E, W], lw * 1.3, Lt)}
      {tube(long ? [S, E, cuff] : [S, cuff], 26 * s, c.robe)}{tubeShade(long ? [S, E, cuff] : [S, cuff], 26 * s, Lt)}
      {long && <ellipse cx={cuff[0]} cy={cuff[1]} rx={15 * s} ry={8 * s} fill={shadeOf(c.robe, 0.8)} stroke={INK} strokeWidth={4 * s} transform={`rotate(${dir} ${cuff[0]} ${cuff[1]})`} />}
      <Hand p={W} dir={dir} shape={A.hand ?? 'relax'} r={c.hand * s} skin={c.skin} shade={c.skinShade} flip={sd} />
    </g>;
  };
  const far = nearIsR ? 'L' : 'R';
  const farArm = side > 0.35 ? (far === 'L' ? armDraw(J.shL, J.elL, J.wrL, pose.armL, -1) : armDraw(J.shR, J.elR, J.wrR, pose.armR, 1)) : null;
  const nearArms = side > 0.35 ? (far === 'L' ? armDraw(J.shR, J.elR, J.wrR, pose.armR, 1) : armDraw(J.shL, J.elL, J.wrL, pose.armL, -1))
    : <>{armDraw(J.shL, J.elL, J.wrL, pose.armL, -1)}{armDraw(J.shR, J.elR, J.wrR, pose.armR, 1)}</>;
  // ----- legs (lower legs + sandals, under the robe) -----
  const legDraw = (K: Pt, F: Pt, sd: number) => <g key={'leg' + sd}>
    {tube([K, F], lw * 1.4, c.skin)}{tubeShade([K, F], lw * 1.4, Lt)}
    <path d={`M${F[0] - 14 * s + facing * side * 6 * s} ${F[1] + 2 * s} Q${F[0] + facing * side * 20 * s} ${F[1] - 10 * s} ${F[0] + 16 * s + facing * side * 18 * s} ${F[1] + 2 * s} Z`} fill="#6e4a2a" stroke={INK} strokeWidth={4 * s} />
  </g>;
  // ----- head -----
  const H = J.head, hy = pose.yaw + pose.headYaw;
  const hyA = Math.min(1, Math.abs(hy)), hBack = Math.abs(hy) > 1.15, hf = sgn(hy || 0.0001);
  const fo = Math.sin(hyA * Math.PI / 2) * hf * hr * 0.55;   // feature offset
  const fsq = Math.cos(hyA * Math.PI / 2);                     // feature squash (far side)
  const nod = pose.nod * 0.006;
  const eyeY = H[1] + hr * 0.05 + nod * hr * 0.4;
  const eyeSep = hr * 0.38;
  const lid = blink ? 1 : pose.lid;
  const eye = (k: number) => {           // k = -1 left eye, +1 right eye
    const nearSide = k === hf;
    const scale = nearSide ? 1 : Math.max(0.2, fsq * 0.85 + 0.15);
    if (!nearSide && hyA > 0.88) return null;
    const ex = H[0] + fo + k * eyeSep * (0.35 + 0.65 * fsq) * (nearSide ? 1 : 0.8);
    const rx = hr * 0.17 * scale, ry = hr * 0.21;
    const ix = ex + (pose.lookX + hf * hyA * 0.4) * rx * 0.45, iy = eyeY + pose.lookY * ry * 0.4;
    const lidY = eyeY - ry + 2 * ry * Math.min(1, lid);
    const cid = gid('eye' + k);
    return <g key={'eye' + k}>
      <defs><clipPath id={cid}><ellipse cx={ex} cy={eyeY} rx={rx} ry={ry} /></clipPath></defs>
      <ellipse cx={ex} cy={eyeY} rx={rx} ry={ry} fill={white} />
      <g clipPath={`url(#${cid})`}>
        <circle cx={ix} cy={iy} r={hr * 0.12} fill={c.iris} />
        <circle cx={ix} cy={iy} r={hr * 0.065} fill="#0e0a0c" />
        <circle cx={ix + hr * 0.04} cy={iy - hr * 0.05} r={hr * 0.03} fill="#fff" />
        <rect x={ex - rx - 2} y={eyeY - ry - 2} width={rx * 2 + 4} height={lidY - (eyeY - ry) + 2} fill={c.skin} />
        <rect x={ex - rx - 2} y={eyeY + ry * (1 - pose.smile * 0.25 * (pose.smile > 0 ? 1 : 0)) - 1} width={rx * 2 + 4} height={ry} fill={c.skin} />
      </g>
      <path d={`M${ex - rx * 1.05} ${lidY + 1} Q${ex} ${lidY - ry * 0.25} ${ex + rx * 1.05} ${lidY + 1}`} stroke={INK} strokeWidth={hr * 0.055} fill="none" strokeLinecap="round" />
      {(() => { const by = eyeY - ry - hr * 0.1 - pose.brow * hr * 0.09, inner = -pose.worry * hr * 0.1, outer = pose.worry * hr * 0.03;
        const xi = ex - k * rx * 0.7, xo = ex + k * rx * 1.15;
        return <path d={`M${xi} ${by + inner} Q${(xi + xo) / 2} ${by - hr * 0.05 + (inner + outer) / 2} ${xo} ${by + outer + hr * 0.02}`} stroke={c.brows} strokeWidth={hr * 0.085 * scale + 2} fill="none" strokeLinecap="round" />; })()}
    </g>;
  };
  const headPath = (cx: number, cy: number) => {
    const w = hr * (0.92 + 0.08 * fsq), jaw = hr * 0.72, chinX = cx + fo * 0.35;
    return `M${cx - w} ${cy - hr * 0.1} C${cx - w} ${cy - hr * 1.25} ${cx + w} ${cy - hr * 1.25} ${cx + w} ${cy - hr * 0.1}
      C${cx + w} ${cy + hr * 0.45} ${chinX + jaw} ${cy + hr * 0.95} ${chinX} ${cy + hr * 1.02} C${chinX - jaw} ${cy + hr * 0.95} ${cx - w} ${cy + hr * 0.45} ${cx - w} ${cy - hr * 0.1} Z`;
  };
  const mouthPt: Pt = [H[0] + fo * 0.95, H[1] + hr * 0.6 + nod * hr * 0.2];
  const hairBack = c.hairStyle === 'long' && <path d={`M${H[0] - hr * 1.02} ${H[1] - hr * 0.2} Q${H[0] - hr * 1.15 + sway * 0.3} ${H[1] + hr * 1.3} ${H[0] - hr * 0.6 + sway * 0.5} ${H[1] + hr * 1.55} L${H[0] + hr * 0.6 + sway * 0.5} ${H[1] + hr * 1.55} Q${H[0] + hr * 1.15 + sway * 0.3} ${H[1] + hr * 1.3} ${H[0] + hr * 1.02} ${H[1] - hr * 0.2} Z`} fill={c.hair} stroke={INK} strokeWidth={5 * s} />;
  const hairTop = () => {
    if (c.headcloth) return <g>
      <path d={`M${H[0] - hr * 1.12} ${H[1] + hr * 1.05} L${H[0] - hr * 1.1} ${H[1] - hr * 0.2} C${H[0] - hr * 1.1} ${H[1] - hr * 1.5} ${H[0] + hr * 1.1} ${H[1] - hr * 1.5} ${H[0] + hr * 1.1} ${H[1] - hr * 0.2} L${H[0] + hr * 1.12} ${H[1] + hr * 1.05} Z`} fill={c.headcloth} stroke={INK} strokeWidth={5 * s} />
      <path d={`M${H[0] - hr * 1.02} ${H[1] - hr * 0.55} Q${H[0] + fo * 0.3} ${H[1] - hr * 1.05} ${H[0] + hr * 1.02} ${H[1] - hr * 0.55}`} stroke={c.band ?? '#7a3a2a'} strokeWidth={11 * s} fill="none" /></g>;
    if (c.hairStyle === 'curly') return <g>{Array.from({length: 11}).map((_, i) => { const a = Math.PI * (1.0 + i * 0.1);
      return <circle key={i} cx={H[0] + Math.cos(a) * hr * 0.92 + fo * 0.15} cy={H[1] - hr * 0.15 + Math.sin(a) * hr * 0.92} r={hr * 0.26} fill={c.hair} stroke={INK} strokeWidth={4 * s} />; })}
      {Array.from({length: 4}).map((_, i) => <circle key={'t' + i} cx={H[0] - hr * 0.45 + i * hr * 0.3 + fo * 0.2} cy={H[1] - hr * 0.95} r={hr * 0.24} fill={c.hair} />)}</g>;
    if (c.hairStyle === 'long' || c.hairStyle === 'short') {
      const part = H[0] + fo * 0.5;
      return <path d={`M${H[0] - hr * 0.98} ${H[1] - hr * 0.05} C${H[0] - hr * 1.0} ${H[1] - hr * 1.3} ${H[0] + hr * 1.0} ${H[1] - hr * 1.3} ${H[0] + hr * 0.98} ${H[1] - hr * 0.05}
        Q${H[0] + hr * 0.72} ${H[1] - hr * 0.55} ${part + hr * 0.12} ${H[1] - hr * 0.72} Q${part} ${H[1] - hr * 0.6} ${part - hr * 0.12} ${H[1] - hr * 0.72} Q${H[0] - hr * 0.72} ${H[1] - hr * 0.55} ${H[0] - hr * 0.98} ${H[1] - hr * 0.05} Z`} fill={c.hair} stroke={INK} strokeWidth={5 * s} />;
    }
    return null;
  };
  const beard = c.beard && (() => {
    // jaw beard that frames the face but leaves cheeks and mouth open; full beard is longer and bushier
    const full = c.beardStyle === 'full', w = hr * (full ? 0.97 : 0.9), low = full ? 1.42 : 1.2, cx = H[0] + fo * 0.35;
    const my = mouthPt[1], mx = mouthPt[0];
    const outer = `M${H[0] - w} ${H[1] + hr * 0.05} C${H[0] - w} ${H[1] + hr * 0.9} ${cx - hr * 0.55} ${H[1] + hr * low} ${cx} ${H[1] + hr * low}
      C${cx + hr * 0.55} ${H[1] + hr * low} ${H[0] + w} ${H[1] + hr * 0.9} ${H[0] + w} ${H[1] + hr * 0.05}`;
    const inner = `L${H[0] + w * 0.78} ${H[1] + hr * 0.22} Q${H[0] + w * 0.68 + fo * 0.3} ${my + hr * 0.08} ${mx + hr * 0.34} ${my + hr * 0.16}
      Q${mx} ${my + hr * 0.32} ${mx - hr * 0.34} ${my + hr * 0.16} Q${H[0] - w * 0.68 + fo * 0.3} ${my + hr * 0.08} ${H[0] - w * 0.78} ${H[1] + hr * 0.22} Z`;
    const mustache = `M${mx - hr * 0.36} ${my - hr * 0.02} Q${mx - hr * 0.2} ${my - hr * 0.2} ${mx} ${my - hr * 0.12} Q${mx + hr * 0.2} ${my - hr * 0.2} ${mx + hr * 0.36} ${my - hr * 0.02} Q${mx + hr * 0.18} ${my - hr * 0.06} ${mx} ${my - hr * 0.04} Q${mx - hr * 0.18} ${my - hr * 0.06} ${mx - hr * 0.36} ${my - hr * 0.02} Z`;
    return <g><path d={outer + inner} fill={c.beard} stroke={INK} strokeWidth={4.5 * s} strokeLinejoin="round" />
      <path d={mustache} fill={c.beard} stroke={INK} strokeWidth={3.5 * s} strokeLinejoin="round" /></g>;
  })();
  const ear = (k: number) => { if (c.headcloth || (c.hairStyle === 'long')) return null; const vis = k === -hf ? fsq * 0.6 + 0.4 : fsq; if (vis < 0.25) return null;
    const ex = H[0] + k * hr * 0.95 * (0.3 + 0.7 * fsq) - fo * 0.4; return <ellipse key={'ear' + k} cx={ex} cy={H[1] + hr * 0.12} rx={hr * 0.14 * vis} ry={hr * 0.22} fill={c.skinShade} stroke={INK} strokeWidth={4 * s} />; };
  const nose = <path d={`M${H[0] + fo * 1.15} ${H[1] + hr * 0.12} Q${H[0] + fo * 1.15 + hf * hr * (0.12 + 0.18 * hyA)} ${H[1] + hr * 0.36} ${H[0] + fo * 1.1 - hf * hr * 0.04} ${H[1] + hr * 0.4}`} stroke={INK} strokeWidth={4 * s} fill={hyA > 0.5 ? c.skin : 'none'} strokeLinecap="round" strokeLinejoin="round" />;
  return (
    <g>
      <defs>
        <linearGradient id={gid('r')} x1={litX} y1="0" x2={1 - litX} y2="0"><stop offset="0" stopColor={c.robe} /><stop offset="0.55" stopColor={c.robe} /><stop offset="1" stopColor={c.robeShade} /></linearGradient>
        <linearGradient id={gid('h')} x1={litX} y1="0" x2={1 - litX} y2="0.4"><stop offset="0" stopColor={c.skin} /><stop offset="0.6" stopColor={c.skin} /><stop offset="1" stopColor={c.skinShade} /></linearGradient>
        <linearGradient id={gid('m')} x1={litX} y1="0" x2={1 - litX} y2="0"><stop offset="0" stopColor={c.mantle ?? c.robe} /><stop offset="1" stopColor={c.mantleShade ?? c.robeShade} /></linearGradient>
      </defs>
      {/* contact shadows: under feet, under knees when kneeling, a soft body shadow */}
      <defs><radialGradient id={gid('gs')}><stop offset="0" stopColor={Lt.shadow} stopOpacity={0.55} /><stop offset="1" stopColor={Lt.shadow} stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={J.pelvis[0] - Lt.dx * 40 * s} cy={ground + 4 * s} rx={c.hipW * s * 3.4} ry={20 * s} fill={`url(#${gid('gs')})`} />
      {[J.ftL, J.ftR, J.knL, J.knR].map((p, i) => { const h = ground - p[1]; return h < 30 * s ? <ellipse key={'cs' + i} cx={p[0]} cy={ground + 1} rx={20 * s} ry={6 * s} fill="#000" opacity={0.3 * (1 - h / (30 * s))} /> : null; })}
      {hairBack}
      {farArm}
      {back && c.mantle && <path d={bodice} fill={`url(#${gid('m')})`} />}
      {legDraw(J.knL, J.ftL, -1)}{legDraw(J.knR, J.ftR, 1)}
      {props.carryBack}
      {/* skirt */}
      <Shade id={gid('sk')} d={skirt} fill={c.robe} L={Lt} depth={hw * 0.7} sw={5 * s} s={s} />
      {[0.3, 0.5, 0.7].map((k, i) => { const x0 = lerp(wL[0], wR[0], k), x1 = lerp(Math.min(hL[0], kOutL[0]) - flare, Math.max(hR[0], kOutR[0]) + flare, k) + sway;
        return <path key={i} d={`M${x0} ${wL[1] + 30 * s} Q${(x0 + x1) / 2 + sway * 0.5 + (i - 1) * 4 * s} ${(wL[1] + hL[1]) / 2} ${x1} ${Math.max(hL[1], hR[1]) - 4 * s}`} stroke={c.robeShade} strokeWidth={3.5 * s} fill="none" opacity={0.7} />; })}
      {/* bodice (rotated with the lean) */}
      <g transform={`rotate(${J.leanR} ${P[0]} ${P[1]})`}>
        <Shade id={gid('bd')} d={bodice} fill={c.robe} L={{...Lt, dx: Lt.dx * Math.cos(J.leanR * R) + Lt.dy * Math.sin(J.leanR * R), dy: Lt.dy * Math.cos(J.leanR * R) - Lt.dx * Math.sin(J.leanR * R)}} depth={sw * 0.55} sw={5 * s} s={s} />
        {!back && <path d={`M${P[0] - sw * 0.35} ${P[1] - torH + 8 * s} Q${P[0] + side * facing * sw * 0.2} ${P[1] - torH + 40 * s} ${P[0] + sw * 0.35} ${P[1] - torH + 8 * s}`} stroke={c.robeShade} strokeWidth={4 * s} fill="none" />}
        {c.mantle && !back && <Shade id={gid('mt')} d={`M${P[0] - sw * 0.95} ${P[1] - torH + 20 * s} Q${P[0] - sw * 0.2} ${P[1] - torH * 0.4} ${P[0] + hw * 0.9} ${P[1] + 4 * s} L${P[0] + hw * 0.4} ${P[1] + 4 * s} Q${P[0] - sw * 0.4} ${P[1] - torH * 0.55} ${P[0] - sw * 0.55} ${P[1] - torH + 12 * s} Z`} fill={c.mantle} L={Lt} depth={sw * 0.35} sw={4 * s} s={s} />}
        {c.sash && !back && <path d={`M${P[0] - sw * 0.85} ${P[1] - torH + 26 * s} L${P[0] + hw * 0.95} ${P[1] - 6 * s} L${P[0] + hw * 0.95} ${P[1] + 12 * s} L${P[0] - sw * 0.85} ${P[1] - torH + 46 * s} Z`} fill={c.sash} stroke={INK} strokeWidth={4 * s} strokeLinejoin="round" />}
        {c.belt && <rect x={P[0] - hw} y={P[1] - 14 * s} width={hw * 2} height={14 * s} fill={c.belt} stroke={INK} strokeWidth={4 * s} />}
      </g>
      {tube([J.neck, [H[0] - fo * 0.1, H[1] + hr * 0.75]], hr * 0.46, c.skinShade, INK, 4 * s)}{tubeShade([J.neck, [H[0] - fo * 0.1, H[1] + hr * 0.75]], hr * 0.46, Lt)}
      {props.carry}
      {nearArms}
      {/* head */}
      <g transform={`rotate(${pose.headTilt + J.leanR * 0.4} ${H[0]} ${H[1] + hr})`}>
        {ear(-1)}{ear(1)}
        <Shade id={gid('hd')} d={headPath(H[0], H[1])} fill={c.skin} L={Lt} depth={hr * 0.62} sw={6 * s} s={s} />
        {/* ambient occlusion: hairline shadow on the forehead, eye sockets, under the nose */}
        {!hBack && <g opacity={0.5}>
          <ellipse cx={H[0] + fo * 0.9} cy={H[1] - hr * 0.42} rx={hr * 0.75} ry={hr * 0.14} fill={c.skinShade} opacity={0.5} />
          <ellipse cx={H[0] + fo - eyeSep * fsq} cy={H[1] - hr * 0.08} rx={hr * 0.22} ry={hr * 0.1} fill={c.skinShade} opacity={0.45} />
          <ellipse cx={H[0] + fo + eyeSep * fsq} cy={H[1] - hr * 0.08} rx={hr * 0.22} ry={hr * 0.1} fill={c.skinShade} opacity={0.45} />
        </g>}
        {!hBack && <>
          <ellipse cx={H[0] - hf * hr * 0.4 + fo} cy={H[1] + hr * 0.42} rx={hr * 0.16} ry={hr * 0.09} fill="#e07a6a" opacity={0.18} />
          <g transform={`translate(${mouthPt[0]} ${mouthPt[1]}) scale(${0.75 + 0.25 * fsq} 1)`}><MouthV2 m={mouth} w={hr * 0.74} smile={pose.smile} lip="#8a3a3a" /></g>
          {beard}
          {eye(-1)}{eye(1)}
          {nose}
        </>}
        {hairTop()}
        {hBack && c.hairStyle === 'curly' && <g>{Array.from({length: 14}).map((_, i) => <circle key={i} cx={H[0] + Math.cos(i * 0.9) * hr * 0.55} cy={H[1] - hr * 0.1 + Math.sin(i * 1.3) * hr * 0.6} r={hr * 0.32} fill={c.hair} />)}</g>}
        {hBack && c.hairStyle === 'long' && <path d={headPath(H[0], H[1])} fill={c.hair} stroke={INK} strokeWidth={5 * s} />}
      </g>
    </g>
  );
};
