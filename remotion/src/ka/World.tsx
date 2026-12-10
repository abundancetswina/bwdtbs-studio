import React from 'react';
import {AbsoluteFill} from 'remotion';
import {WORLD, H, rnd} from '../Scenes';
import {LightP, mix} from './Light';

// KA environment library (7 Dec 2026): lit plaster/stone houses with texture, roof clutter, stairs,
// awnings, market stall, well, olive trees, palms, chickens, sky/mountains with atmospheric perspective,
// and the final colour grade. Every object takes the shot's light preset so shadows agree.

export const Sky: React.FC<{L: LightP; id: string; f: number}> = ({L, id, f}) => <g>
  <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{L.sky.map((c, i) => <stop key={i} offset={i / (L.sky.length - 1)} stopColor={c} />)}</linearGradient>
    <radialGradient id={id + 'sun'}><stop offset="0" stopColor={L.sun?.c ?? '#fff'} stopOpacity={0.95} /><stop offset="0.18" stopColor={L.sun?.c ?? '#fff'} stopOpacity={0.5} /><stop offset="1" stopColor={L.sun?.c ?? '#fff'} stopOpacity={0} /></radialGradient></defs>
  <rect x={-400} y={-300} width={WORLD + 800} height={H + 600} fill={`url(#${id})`} />
  {L.sun && <><circle cx={L.sun.x} cy={L.sun.y} r={L.sun.r} fill={`url(#${id}sun)`} /><circle cx={L.sun.x} cy={L.sun.y} r={L.sun.r * 0.08} fill="#fffaf0" opacity={0.95} /></>}
  {L.name !== 'night' && L.name !== 'indoor' && Array.from({length: 5}).map((_, i) => {
    const cx = ((rnd(i * 3) * 2200 + f * (0.25 + rnd(i) * 0.3)) % 2400) - 500, cy = 380 + rnd(i * 7) * 360, w = 160 + rnd(i * 11) * 220;
    return <g key={i} opacity={0.75}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={cx + (k - 1.5) * w * 0.32} cy={cy - (k % 2) * w * 0.1} rx={w * 0.3} ry={w * 0.16} fill={mix(L.sky[2], '#ffffff', L.name === 'sunset' ? 0.25 : 0.7)} />)}
      <ellipse cx={cx} cy={cy + w * 0.08} rx={w * 0.7} ry={w * 0.08} fill={mix(L.sky[1], L.amb, 0.25)} opacity={0.5} /></g>;
  })}
</g>;

export const Mountains: React.FC<{L: LightP; y: number; seed: number; k: number; id: string}> = ({L, y, seed, k, id}) => {
  let d = `M-400 ${H} L-400 ${y}`;
  for (let i = 0; i <= 8; i++) { const x = -400 + i * 300; d += ` Q${x - 150} ${y - 120 - rnd(seed + i) * 220} ${x} ${y - rnd(seed + i * 3) * 60}`; }
  d += ` L${WORLD + 400} ${H} Z`;
  const base = mix('#a08a6a', L.amb, 0.25);
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(base, L.air, L.airK * (1 - k) * 1.6)} /><stop offset="1" stopColor={mix(mix(base, '#6a7a4a', 0.3), L.air, L.airK * (1 - k) * 1.2)} /></linearGradient></defs>
    <path d={d} fill={`url(#${id})`} /></g>;
};

export const Ground: React.FC<{L: LightP; y: number; id: string; road?: boolean}> = ({L, y, id, road = true}) => <g>
  <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(L.ground[0], L.air, L.airK * 0.5)} /><stop offset="0.35" stopColor={L.ground[0]} /><stop offset="1" stopColor={L.ground[1]} /></linearGradient></defs>
  <rect x={-400} y={y} width={WORLD + 800} height={H + 400 - y} fill={`url(#${id})`} />
  {road && <path d={`M300 ${H + 200} L640 ${y} L880 ${y} L1300 ${H + 200} Z`} fill={mix(L.ground[0], '#ffffff', 0.12)} opacity={0.55} />}
  {Array.from({length: 70}).map((_, i) => { const yy = y + 30 + rnd(i * 5) * (H + 200 - y), sc = 0.4 + (yy - y) / (H - y);
    return <ellipse key={i} cx={-300 + rnd(i * 3) * (WORLD + 600)} cy={yy} rx={(4 + rnd(i) * 9) * sc} ry={(2 + rnd(i * 2) * 4) * sc} fill={i % 3 ? mix(L.ground[1], '#000', 0.15) : mix(L.ground[0], '#fff', 0.25)} opacity={0.7} />; })}
</g>;

// lit box house. Side face is on the right; it is lit when the light comes from the right.
export const House: React.FC<{L: LightP; x: number; y: number; w: number; h: number; d?: number; id: string; c?: string;
  door?: boolean; win?: number; stairs?: boolean; awning?: string; clutter?: boolean; stone?: boolean; k?: number}> =
  ({L, x, y, w, h, d = 80, id, c = '#e6d2aa', door = true, win = 1, stairs, awning, clutter = true, stone = true, k = 1}) => {
  const top = y - h, rise = d * 0.42;
  const air = (col: string) => mix(col, L.air, L.airK * (1 - k) * 1.3);
  const front = air(mix(c, L.key, L.lx < 0 ? L.keyK * 0.8 : 0));
  const side = air(L.lx > 0 ? mix(c, L.key, L.keyK) : mix(c, L.amb, L.shadeK * 0.9));
  const roof = air(mix(c, '#ffffff', 0.25));
  const shLen = L.shadow.len * h * 0.9, sdx = -Math.sign(L.lx || -1) * shLen;
  const sh = L.lx < 0
    ? `M${x + w} ${y} L${x + w + d} ${y - rise} L${x + w + d + sdx * 0.6} ${y - rise + 30} L${x + w + sdx * 0.6} ${y + 40} Z`
    : `M${x} ${y} L${x + w} ${y} L${x + w + sdx * 0.25} ${y + 50} L${x + sdx} ${y + 60} Z`;
  return <g>
    <path d={sh} fill={L.shadow.c} opacity={L.shadow.o * 0.85} />
    <path d={`M${x + w} ${top} L${x + w + d} ${top - rise} L${x + w + d} ${y - rise} L${x + w} ${y} Z`} fill={side} stroke="#4a3626" strokeWidth={3} />
    <path d={`M${x} ${top} L${x + d} ${top - rise} L${x + w + d} ${top - rise} L${x + w} ${top} Z`} fill={roof} stroke="#6a5038" strokeWidth={3} />
    <rect x={x} y={top} width={w} height={h} fill={front} stroke="#4a3626" strokeWidth={3} />
    {/* plaster texture + stone base */}
    {Array.from({length: Math.floor(w * h / 9000)}).map((_, i) => <ellipse key={i} cx={x + 20 + rnd(i * 7 + w) * (w - 40)} cy={top + 20 + rnd(i * 13 + h) * (h - 40)} rx={10 + rnd(i) * 30} ry={5 + rnd(i * 3) * 12} fill={i % 2 ? '#ffffff' : '#6a5038'} opacity={0.08} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M${x + w * (0.15 + i * 0.3)} ${top + h * (0.2 + rnd(i + w) * 0.3)} l${8 + rnd(i) * 10} ${18} l-6 ${14}`} stroke="#6a5038" strokeWidth={2} fill="none" opacity={0.35} />)}
    {stone && Array.from({length: Math.ceil(w / 46)}).map((_, i) => <rect key={i} x={x + i * 46 + (i % 2) * 6} y={y - 34 - (i % 2) * 6} width={42} height={30 + (i % 2) * 6} rx={6} fill={mix(front, '#8a7458', 0.35)} stroke="#5a4430" strokeWidth={2} />)}
    {/* parapet + beams */}
    <rect x={x - 6} y={top - 16} width={w + 12} height={18} fill={mix(front, '#ffffff', 0.15)} stroke="#4a3626" strokeWidth={3} />
    {Array.from({length: Math.max(2, Math.floor(w / 64))}).map((_, i) => <g key={i}><rect x={x + 22 + i * 64} y={top + 12} width={18} height={18} rx={3} fill="#5a3a22" stroke="#2a1a10" strokeWidth={2} /><path d={`M${x + 40 + i * 64} ${top + 30} l${-L.lx * 22} 18`} stroke={L.shadow.c} strokeWidth={10} opacity={0.18} /></g>)}
    {/* roof clutter */}
    {clutter && <g>
      <path d={`M${x + w * 0.2} ${top - 16} Q${x + w * 0.2 + 18} ${top - 70} ${x + w * 0.2 + 36} ${top - 16} Z`} fill="#b8683a" stroke="#4a2a14" strokeWidth={3} />
      <rect x={x + w * 0.55} y={top - 46} width={44} height={30} rx={8} fill="#c8a060" stroke="#5a4020" strokeWidth={3} />
      <path d={`M${x + w * 0.66} ${top - 70} L${x + w * 0.98} ${top - 66}`} stroke="#5a4030" strokeWidth={2} />
      <path d={`M${x + w * 0.7} ${top - 69} l0 44 l26 0 l0 -43 Z`} fill="#e8dcc0" stroke="#8a7a60" strokeWidth={2} />
      <path d={`M${x + w * 0.83} ${top - 67} l0 36 l22 0 l0 -36 Z`} fill="#3f6aa0" stroke="#2a4060" strokeWidth={2} />
    </g>}
    {/* door */}
    {door && <g>
      <path d={`M${x + w * 0.36} ${y} L${x + w * 0.36} ${y - h * 0.46} Q${x + w * 0.5} ${y - h * 0.6} ${x + w * 0.64} ${y - h * 0.46} L${x + w * 0.64} ${y} Z`} fill="#4a2e1a" stroke="#2a1a10" strokeWidth={4} />
      {[1, 2, 3].map((i) => <path key={i} d={`M${x + w * (0.36 + i * 0.07)} ${y - h * 0.5} L${x + w * (0.36 + i * 0.07)} ${y}`} stroke="#2a1a10" strokeWidth={2} opacity={0.6} />)}
      <path d={`M${x + w * 0.36} ${y - h * 0.46} Q${x + w * 0.5} ${y - h * 0.6} ${x + w * 0.64} ${y - h * 0.46}`} stroke={L.shadow.c} strokeWidth={14} fill="none" opacity={0.3} />
      <rect x={x + w * 0.33} y={y - 12} width={w * 0.34} height={12} fill={mix(front, '#8a7458', 0.4)} stroke="#4a3626" strokeWidth={2} />
    </g>}
    {Array.from({length: win}).map((_, i) => { const wx = x + (win === 1 ? w * 0.74 : w * (0.1 + i * 0.62)), wy = top + h * 0.26; return <g key={i}>
      <rect x={wx} y={wy} width={w * 0.15} height={h * 0.2} fill="#2a1c16" stroke="#4a3626" strokeWidth={3} />
      {[1, 2].map((j) => <path key={j} d={`M${wx + w * 0.05 * j} ${wy} l0 ${h * 0.2} M${wx} ${wy + h * 0.067 * j} l${w * 0.15} 0`} stroke="#8a6a44" strokeWidth={3} />)}
      <rect x={wx - 4} y={wy + h * 0.2} width={w * 0.15 + 8} height={8} fill={mix(front, '#ffffff', 0.2)} /></g>; })}
    {stairs && <g>{Array.from({length: 7}).map((_, i) => <rect key={i} x={x - 120 + i * 17} y={y - 18 - i * (h / 7.4)} width={140 - i * 17} height={h / 7.4} fill={mix(front, L.amb, 0.12 + i * 0.02)} stroke="#4a3626" strokeWidth={2} />)}</g>}
    {awning && <g>
      <path d={`M${x + w * 0.12} ${y - h * 0.58} L${x + w * 0.88} ${y - h * 0.58} L${x + w * 0.96} ${y - h * 0.4} L${x + w * 0.04} ${y - h * 0.4} Z`} fill={awning} stroke="#2a1a10" strokeWidth={3} />
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${x + w * (0.06 + i * 0.16)} ${y - h * 0.4} l${w * 0.07} 0 l${-w * 0.05} ${-h * 0.18}`} fill="#f4ecd8" opacity={0.85} />)}
      <path d={`M${x + w * 0.04} ${y - h * 0.4} L${x + w * 0.96} ${y - h * 0.4} L${x + w * 0.96 - L.lx * 40} ${y - h * 0.22} L${x + w * 0.04 - L.lx * 40} ${y - h * 0.22} Z`} fill={L.shadow.c} opacity={L.shadow.o * 0.5} />
    </g>}
    <rect x={x} y={y - 26} width={w} height={26} fill={L.shadow.c} opacity={0.12} />
  </g>;
};

export const OliveTree: React.FC<{L: LightP; x: number; y: number; s?: number; f: number; k?: number}> = ({L, x, y, s = 1, f, k = 1}) => {
  const lf = mix(mix('#6a8a4a', L.key, L.keyK), L.air, L.airK * (1 - k)), df = mix(mix('#3e5a30', L.amb, 0.3), L.air, L.airK * (1 - k));
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-L.lx * 120} cy={8} rx={140 + Math.abs(L.lx) * 80} ry={22} fill={L.shadow.c} opacity={L.shadow.o * 0.7} />
    <path d="M-18 0 Q-30 -90 -6 -150 Q-40 -200 -70 -230 M-6 -150 Q20 -210 60 -240 M-10 -120 Q30 -150 50 -170" stroke="#5a4232" strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M-18 0 Q-30 -90 -6 -150" stroke="#3a2a20" strokeWidth={8} fill="none" opacity={0.5} transform="translate(8 0)" />
    {Array.from({length: 13}).map((_, i) => { const a = (i / 13) * Math.PI * 2, r = 70 + rnd(i) * 40;
      const cx = Math.cos(a) * r * 1.3 + Math.sin(f / 20 + i) * 3, cy = -250 + Math.sin(a) * r * 0.6;
      const lit = (Math.cos(a) * -L.lx + Math.sin(a) * -L.ly) > 0;
      return <ellipse key={i} cx={cx} cy={cy} rx={60} ry={42} fill={lit ? lf : df} stroke="#2a3a1e" strokeWidth={3} />; })}
    {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-90 + rnd(i * 3) * 180} cy={-300 + rnd(i * 5) * 110} rx={9} ry={5} fill={mix(lf, '#ffffff', 0.3)} opacity={0.7} transform={`rotate(${rnd(i) * 60 - 30})`} />)}
  </g>;
};

export const PalmTree: React.FC<{L: LightP; x: number; y: number; s?: number; f: number}> = ({L, x, y, s = 1, f}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={-L.lx * 160} cy={6} rx={120 + Math.abs(L.lx) * 120} ry={18} fill={L.shadow.c} opacity={L.shadow.o * 0.6} />
  {Array.from({length: 16}).map((_, i) => <path key={i} d={`M${-12 + i * 1.2 + Math.sin(i / 3) * 4} ${-i * 34} l26 -6 l0 -30 l-26 6 Z`} fill={i % 2 ? '#8a6a48' : '#7a5a3c'} stroke="#3a2a1a" strokeWidth={2} />)}
  {Array.from({length: 9}).map((_, i) => { const a = -170 + i * 40 + Math.sin(f / 18 + i) * 4, rad = a * Math.PI / 180, L2 = 230;
    const ex = Math.cos(rad) * L2, ey = -560 + Math.sin(rad) * L2 * 0.5 + 90;
    return <g key={i}><path d={`M0 -560 Q${ex * 0.5} ${-640 + (ey + 560) * 0.1} ${ex} ${ey}`} stroke="#3e6a2e" strokeWidth={10} fill="none" strokeLinecap="round" />
      {Array.from({length: 9}).map((_, j) => { const t = (j + 1) / 10, px = ex * t, py = -560 + (ey + 560) * t * t - 60 * t * (1 - t);
        return <path key={j} d={`M${px} ${py} l${(Math.cos(rad + 1.2)) * 46 * (1 - t * 0.5)} ${30 + 20 * t} M${px} ${py} l${Math.cos(rad - 1.2) * 46 * (1 - t * 0.5)} ${28 + 20 * t}`} stroke={(i + j) % 3 ? '#5a8a3a' : '#7aa44a'} strokeWidth={9} strokeLinecap="round" />; })}</g>; })}
  <circle cx={-10} cy={-548} r={16} fill="#8a5a2a" /><circle cx={12} cy={-540} r={14} fill="#7a4a22" />
</g>;

export const Well: React.FC<{L: LightP; x: number; y: number; s?: number}> = ({L, x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={-L.lx * 80} cy={6} rx={150} ry={26} fill={L.shadow.c} opacity={L.shadow.o * 0.7} />
  <path d="M-110 -100 L-110 0 Q0 30 110 0 L110 -100 Z" fill={mix('#a8947a', L.amb, 0.15)} stroke="#3a2a1e" strokeWidth={4} />
  {Array.from({length: 10}).map((_, i) => <rect key={i} x={-104 + (i % 5) * 42 + (Math.floor(i / 5) % 2) * 20} y={-92 + Math.floor(i / 5) * 46} width={38} height={40} rx={8} fill={mix('#c0ac8e', i % 2 ? L.amb : L.key, 0.15)} stroke="#5a4634" strokeWidth={2} />)}
  <ellipse cx={0} cy={-100} rx={110} ry={26} fill="#2a1e18" stroke="#3a2a1e" strokeWidth={4} /><ellipse cx={0} cy={-100} rx={110} ry={26} fill="none" stroke={mix('#d8c8a8', L.key, 0.3)} strokeWidth={10} />
  <path d="M-90 -100 L-90 -250 M90 -100 L90 -250 M-104 -250 L104 -250" stroke="#5a3a22" strokeWidth={14} strokeLinecap="round" />
  <path d="M0 -250 L0 -160" stroke="#c8b48a" strokeWidth={4} /><path d="M-22 -160 L22 -160 L16 -120 L-16 -120 Z" fill="#7a5032" stroke="#3a2416" strokeWidth={3} />
</g>;

export const Stall: React.FC<{L: LightP; x: number; y: number; s?: number; c?: string}> = ({L, x, y, s = 1, c = '#b8322f'}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d={`M-160 0 L160 0 L${160 - L.lx * 120} 40 L${-160 - L.lx * 120} 40 Z`} fill={L.shadow.c} opacity={L.shadow.o * 0.6} />
  {[-150, 150].map((px) => <rect key={px} x={px - 6} y={-260} width={12} height={260} fill="#5a3a22" />)}
  <path d="M-180 -260 L180 -260 L200 -200 L-200 -200 Z" fill={c} stroke="#2a1a10" strokeWidth={3} />
  {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${-200 + i * 50} -200 l25 0 l-8 -60 l-25 0 Z`} fill="#f4ecd8" opacity={0.9} />)}
  <rect x={-160} y={-110} width={320} height={22} fill="#7a4a26" stroke="#3a2414" strokeWidth={3} /><rect x={-150} y={-88} width={300} height={88} fill={mix('#6a4024', L.amb, 0.2)} />
  {[[-110, '#c8323a'], [-35, '#7a4a8a'], [40, '#e0a030'], [115, '#c88a4a']].map(([px, col], i) => <g key={i}>
    <path d={`M${(px as number) - 34} -110 Q${px} -80 ${(px as number) + 34} -110 Z`} fill="#a8783e" stroke="#4a3014" strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={(px as number) - 20 + j * 10} cy={-120 - (j % 2) * 10} r={10} fill={col as string} stroke="#2a1a10" strokeWidth={2} />)}</g>)}
</g>;

export const Chicken: React.FC<{x: number; y: number; f: number; s?: number; seed?: number; L: LightP}> = ({x, y, f, s = 1, seed = 0, L}) => {
  const peck = Math.max(0, Math.sin(f / 7 + seed * 2)) ** 6 * 26, dx = Math.sin(f / 40 + seed) * 30;
  return <g transform={`translate(${x + dx} ${y}) scale(${s * (Math.cos(f / 40 + seed) > 0 ? 1 : -1)} ${s})`}>
    <ellipse cx={-L.lx * 20} cy={3} rx={30} ry={6} fill={L.shadow.c} opacity={L.shadow.o * 0.7} />
    <path d="M-10 0 L-10 -18 M8 0 L8 -18" stroke="#c88a2a" strokeWidth={4} />
    <ellipse cx={0} cy={-34} rx={30} ry={22} fill="#f4ecd8" stroke="#3a2a1e" strokeWidth={3} /><path d="M-26 -40 L-44 -60 L-30 -30 Z" fill="#e8dcc8" stroke="#3a2a1e" strokeWidth={3} />
    <g transform={`rotate(${peck} 20 -40)`}><circle cx={26} cy={-56} r={13} fill="#f4ecd8" stroke="#3a2a1e" strokeWidth={3} /><path d="M38 -56 l10 4 l-10 4 Z" fill="#e0a020" /><path d="M22 -68 q4 -8 8 0 q4 -8 8 0" fill="#c8282a" /><circle cx={29} cy={-58} r={2.5} fill="#1a1414" /></g>
  </g>;
};

// whole-frame grade: contrast/saturation/exposure, tint, vignette
export const Graded: React.FC<{L: LightP; children: React.ReactNode}> = ({L, children}) => <>
  <AbsoluteFill style={{filter: `contrast(${L.grade.contrast}) saturate(${L.grade.saturate}) brightness(${L.grade.bright})`}}>{children}</AbsoluteFill>
  <AbsoluteFill style={{pointerEvents: 'none', background: L.grade.tint, opacity: L.grade.tintO, mixBlendMode: 'soft-light'}} />
  <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse at ${50 - L.lx * 22}% ${42 + L.ly * 10}%, rgba(0,0,0,0) 48%, rgba(0,0,0,${L.grade.vig}) 100%)`}} />
</>;

// atmospheric perspective for a depth layer (k: 0 far .. 1 subject)
export const Air: React.FC<{L: LightP; k: number}> = ({L, k}) => <rect x={-400} y={-300} width={WORLD + 800} height={H + 600} fill={L.air} opacity={Math.max(0, L.airK * (1 - k) * 0.55)} />;
