import React from 'react';
import {interpolate} from 'remotion';
import {D, S, SkyG, Sun, Ridge, Peak, Field, Fog, Beams, Dust, Tree, Boulder, Grass, House, Torch, Fig, walk, Look3D, Cam, grad, rgrad} from './Kit';
import {LOOKS, Stars, Sheep, WORLD, H, rnd, clamp} from './Scenes';
import {INK} from './Toon';

// New 3D-look scenes for q30-q32 (29 Nov 2026), written per script line (CREW.md "NEW SCENES FOR EVERY SCRIPT").
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};

Object.assign(LOOKS, {
  potter: {tunic: '#8a5a3a', toga: '#c9a46a', skin: '#a8744e', hair: '#2a1a10', beard: '#2a1a10', shortBeard: true},
  adam: {tunic: '#7a8a4a', skin: '#b07a50', hair: '#3a2618', beard: '#3a2618', shortBeard: true},
  eve: {tunic: '#5a8a5a', dress: '#5a8a5a', skin: '#a8744e', longHair: '#3a2212', hair: '#3a2212'},
  monk: {tunic: '#5a4030', toga: '#4a3424', skin: '#e0b48a', hair: '#8a6a4a'},
  merchant: {tunic: '#b8822f', toga: '#7a3a3a', skin: '#8a5a3c', headcloth: '#efe3c8', band: '#3f6aa0', beard: '#1e1410', shortBeard: true},
  innkeeper: {tunic: '#6a4a7a', toga: '#c9a46a', skin: '#c99067', headcloth: '#e8dcc0', band: '#8a3a2a', beard: '#5a4a3a', shortBeard: true},
  weakman: {tunic: '#8a7a6a', skin: '#8a5a3c', hair: '#3a2a22', beard: '#3a2a22', shortBeard: true},
  jesus_work: {tunic: '#d8c8a8', toga: '#8a6446', skin: '#a8744e', hair: '#3a2618', longHair: '#3a2618', beard: '#3a2618', shortBeard: true},
});

// ---------- small props ----------
export const Bird: React.FC<{x: number; y: number; f: number; s?: number; c?: string; seed?: number}> = ({x, y, f, s = 1, c = '#3a3040', seed = 0}) => {
  const w = Math.sin(f / 3 + seed) * 18;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-40 ${-w} Q-20 ${-10 - w * 0.3} 0 0 Q20 ${-10 - w * 0.3} 40 ${-w}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />;
};
const Fruit: React.FC<{x: number; y: number; r?: number; c?: string; c2?: string; id: string}> = ({x, y, r = 22, c = '#ffb84a', c2 = '#c8602a', id}) => (
  <><defs>{rgrad(id, [[0, c], [1, c2]])}</defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#fff" opacity={0.45} /></>
);
const FruitTree: React.FC<{x: number; y: number; s?: number; f: number; id: string; fc?: string; fc2?: string; glow?: boolean}> = ({x, y, s = 1, f, id, fc = '#ffc85a', fc2 = '#d0702a', glow}) => {
  const sw = Math.sin(f / 40) * 1.5;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>{rgrad(id, [[0, '#7ab04a'], [1, '#2f5a26']])}{rgrad(id + 'g', [[0, '#fff0b0', 0.6], [1, '#fff0b0', 0]])}</defs>
    {glow && <circle cx={0} cy={-320} r={380} fill={`url(#${id}g)`} />}
    <path d="M-34 0 Q-40 -150 -14 -260 L16 -260 Q36 -150 34 0 Z" fill="#6a4628" />
    <path d="M-10 -200 Q-80 -260 -150 -270 M10 -210 Q90 -270 160 -280" stroke="#6a4628" strokeWidth={18} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${sw} 0 -260)`}>
      {[[-150, -320, 130], [130, -330, 140], [0, -430, 150], [-60, -300, 110], [70, -290, 110], [200, -250, 90], [-210, -250, 90]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={`url(#${id})`} />)}
      {Array.from({length: 16}).map((_, i) => <Fruit key={i} id={`${id}f${i}`} x={-230 + rnd(i * 3) * 460} y={-480 + rnd(i * 7) * 280} r={20} c={fc} c2={fc2} />)}
    </g>
  </g>;
};
export const Ox: React.FC<{x: number; y: number; s?: number; f: number; flip?: boolean; c?: string}> = ({x, y, s = 1, f, flip, c = '#8a6a4a'}) => {
  const chew = Math.sin(f / 5) * 4;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-80, -40, 50, 90].map((lx, i) => <rect key={i} x={lx} y={-40} width={22} height={110} rx={8} fill="#4a3424" />)}
    <ellipse cx={0} cy={-80} rx={150} ry={85} fill={c} />
    <ellipse cx={-20} cy={-110} rx={110} ry={40} fill="#fff" opacity={0.08} />
    <g transform={`translate(160 ${-90 + chew})`}>
      <ellipse cx={0} cy={0} rx={55} ry={65} fill={c} /><ellipse cx={16} cy={40} rx={38} ry={28} fill="#c8a88a" />
      <circle cx={14} cy={-14} r={7} fill={INK} /><circle cx={16} cy={-16} r={2.5} fill="#fff" />
      <path d="M-30 -50 Q-60 -90 -30 -100 M30 -50 Q60 -90 40 -104" stroke="#e8dcc0" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
  </g>;
};
export const Donkey: React.FC<{x: number; y: number; s?: number; f: number; flip?: boolean}> = ({x, y, s = 1, f, flip}) => {
  const ear = Math.sin(f / 9) * 6;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-60, -30, 40, 70].map((lx, i) => <rect key={i} x={lx} y={-30} width={16} height={100} rx={6} fill="#5a5054" />)}
    <ellipse cx={0} cy={-60} rx={115} ry={62} fill="#8a8288" />
    <g transform="translate(118 -110) rotate(-20)">
      <ellipse cx={0} cy={0} rx={36} ry={62} fill="#8a8288" /><ellipse cx={4} cy={48} rx={28} ry={22} fill="#d8d0d0" />
      <circle cx={10} cy={-10} r={6} fill={INK} />
      <path transform={`rotate(${ear} -8 -56)`} d="M-20 -50 L-30 -130 L0 -60 Z" fill="#7a7278" />
      <path transform={`rotate(${-ear} 12 -56)`} d="M8 -54 L22 -132 L26 -58 Z" fill="#7a7278" />
    </g>
  </g>;
};
export const Trough: React.FC<{x: number; y: number; s?: number; baby?: boolean; f?: number}> = ({x, y, s = 1, baby, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-160 -40 L-130 60 M160 -40 L130 60 M-130 60 L-150 110 M130 60 L150 110" stroke="#4a3020" strokeWidth={18} strokeLinecap="round" />
    <path d="M-190 -60 L190 -60 L150 50 L-150 50 Z" fill="#8a5a34" stroke="#3a2414" strokeWidth={6} />
    <path d="M-190 -60 L190 -60" stroke="#a8743e" strokeWidth={10} />
    {Array.from({length: 26}).map((_, i) => <path key={i} d={`M${-180 + i * 14} -56 l${rnd(i) * 30 - 15} ${-24 - rnd(i * 3) * 26}`} stroke="#e8c870" strokeWidth={5} strokeLinecap="round" />)}
    {baby && <g transform={`translate(0 ${-78 + Math.sin(f / 20) * 2})`}>
      <ellipse cx={10} cy={0} rx={96} ry={42} fill="#f6eedb" stroke={INK} strokeWidth={5} />
      <path d="M-40 0 Q20 26 90 -4" stroke="#d9cbb0" strokeWidth={5} fill="none" />
      <circle cx={-70} cy={-10} r={36} fill="#a8744e" stroke={INK} strokeWidth={5} />
      <path d="M-86 -12 Q-80 -6 -74 -12 M-66 -12 Q-60 -6 -54 -12" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-76 4 Q-70 9 -64 4" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </g>}
  </g>
);
const Galaxy: React.FC<{x: number; y: number; f: number; r: number; o?: number}> = ({x, y, f, r, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${f * 0.25}) scale(1 0.5)`} opacity={o}>
    {Array.from({length: 260}).map((_, i) => {
      const arm = i % 3, t = rnd(i * 5) * 1, a = t * 7 + arm * 2.094, rr = t * r;
      return <circle key={i} cx={Math.cos(a) * rr + (rnd(i) - 0.5) * 40} cy={Math.sin(a) * rr + (rnd(i * 9) - 0.5) * 40} r={1.5 + rnd(i * 2) * 3} fill={i % 4 ? '#e8e0ff' : '#ffd8a8'} opacity={0.5 + rnd(i * 3) * 0.5} />;
    })}
  </g>
);
export const Pot: React.FC<{x: number; y: number; s?: number; h?: number; c?: string}> = ({x, y, s = 1, h = 1, c = '#b8683a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * h})`}>
    <path d="M-50 0 Q-80 -60 -40 -110 L-30 -130 L30 -130 L40 -110 Q80 -60 50 0 Z" fill={c} stroke="#5a2e18" strokeWidth={4} />
    <path d="M-30 -130 L30 -130" stroke="#d88a5a" strokeWidth={8} /><path d="M-44 -70 Q0 -60 44 -70" stroke="#e8a070" strokeWidth={4} fill="none" opacity={0.6} />
  </g>
);
const Waves: React.FC<{y0: number; y1: number; f: number; n?: number; c?: string}> = ({y0, y1, f, n = 30, c = '#fff'}) => (
  <g>{Array.from({length: n}).map((_, i) => { const x = (rnd(i) * 2000 + f * (0.8 + rnd(i * 2))) % 2200 - 350, y = y0 + rnd(i * 3) * (y1 - y0); const sc = 0.5 + (y - y0) / (y1 - y0) * 1.5;
    return <path key={i} d={`M${x} ${y} q${30 * sc} ${-8 * sc} ${60 * sc} 0`} stroke={c} strokeWidth={3 * sc} fill="none" opacity={0.4} />; })}</g>
);
const Lamp: React.FC<{x: number; y: number; f: number; id: string; r?: number}> = ({x, y, f, id, r = 380}) => (
  <><defs>{rgrad(id, [[0, '#ffcf7a', 0.7], [1, '#ff9a3a', 0]])}</defs>
    <circle cx={x} cy={y - 20} r={r * (1 + Math.sin(f / 2.5) * 0.04)} fill={`url(#${id})`} />
    <path d={`M${x - 40} ${y + 10} Q${x} ${y + 40} ${x + 40} ${y + 10} L${x + 54} ${y} L${x - 20} ${y - 12} Z`} fill="#a8744e" />
    <path transform={`translate(${x + 48} ${y - 4}) scale(1 ${1 + Math.sin(f / 2.2) * 0.1})`} d="M0 0 Q-10 -40 5 -66 Q22 -34 11 0 Z" fill="#ffd27a" /></>
);
const Stone: React.FC<{id: string; c?: string; c2?: string}> = ({id, c = '#8a7a68', c2 = '#4a3e34'}) => <>
  <defs>{grad(id, [[0, c], [1, c2]])}</defs><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill={`url(#${id})`} />
  {Array.from({length: 60}).map((_, i) => <rect key={i} x={-400 + (i % 10) * 240 + (Math.floor(i / 10) % 2) * 120} y={-100 + Math.floor(i / 10) * 230} width={230} height={220} fill="none" stroke="#000" strokeWidth={6} opacity={0.12} />)}
</>;
const Glow: React.FC<{children: React.ReactNode; c?: string; b?: number}> = ({children, c = 'rgba(255,240,200,0.85)', b = 1}) =>
  <div style={{position: 'absolute', inset: 0, filter: `brightness(${b}) drop-shadow(0 0 38px ${c})`}}>{children}</div>;
export const Arch: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#1e1a24'}) =>
  <path d={`M${x} ${y} L${x} ${y - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L${x + w} ${y} Z`} fill={c} />;

// ---------- shared sets ----------
export const Stable: React.FC<{f: number; id: string}> = ({f, id}) => <>
  <defs>{grad(id, [[0, '#1e1420'], [0.6, '#3a2618'], [1, '#2a1c12']])}</defs>
  <rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill={`url(#${id})`} />
  {Array.from({length: 7}).map((_, i) => <rect key={i} x={-300 + i * 300} y={-200} width={40} height={1500} fill="#2a1a10" opacity={0.7} />)}
  <rect x={-400} y={360} width={WORLD + 800} height={40} fill="#3a2414" />
  <path d="M1080 300 L1380 300 L1380 760 L1080 760 Z" fill="#0e1430" /><Stars f={f} n={30} maxY={700} seed={9} />
  <rect x={-400} y={1280} width={WORLD + 800} height={900} fill="#5a4028" />
  {Array.from({length: 70}).map((_, i) => <path key={i} d={`M${rnd(i) * 1900 - 200} ${1290 + rnd(i * 3) * 600} l${rnd(i * 5) * 40 - 20} -14`} stroke="#c8a860" strokeWidth={4} opacity={0.6} />)}
</>;
const Garden: React.FC<{f: number; id: string}> = ({f, id}) => <>
  <SkyG id={id} c={['#7ab0e0', '#c8e8d8', '#fff4d0']} /><Sun id={id + 's'} x={1150} y={700} r={620} />
  <Ridge id={id + 'r'} y={1100} amp={180} seed={13} c="#6a9a6a" c2="#a8c890" /><Fog id={id + 'f'} y={1100} c="#f0fae0" o={0.6} />
</>;

export const SCENES4: Record<string, Sc> = {
  // ================= q30 who made God =================
  universe_begin: {frames: 240, amb: 'wind', desc: 'Deep space: a burst of light at the beginning of the universe spreads out, galaxies spinning and stars streaking outward, while two young people on a dark hill look up in awe (the universe had a beginning)', render: (f) => {
    const cam: Cam = {from: 200, to: 250, push: [1.0, 1.12], rise: 20};
    const burst = interpolate(f, [0, 240], [0.55, 1.2]);
    return <>
      <D f={f} cam={cam} k={0.05}><S><SkyG id="ub_s" c={['#05040f', '#120a2a', '#2a1440', '#3a2050']} /><Stars f={f} n={220} maxY={1500} /></S></D>
      <D f={f} cam={cam} k={0.15}><S>
        <Fog id="ub_n1" y={650} h={700} c="#8a4ab0" o={0.28} /><Fog id="ub_n2" y={980} h={500} c="#3a6ab0" o={0.25} />
        <Galaxy x={320} y={420} f={f} r={230} o={0.7} /><Galaxy x={1260} y={1050} f={-f} r={180} o={0.55} />
        <Sun id="ub_b" x={780} y={720} r={520 * burst} c="#fff2d8" />
        {Array.from({length: 60}).map((_, i) => { const a = rnd(i) * Math.PI * 2, d0 = 40 + ((f * (2 + rnd(i * 3) * 4) + rnd(i * 7) * 900) % 900);
          return <line key={i} x1={780 + Math.cos(a) * d0} y1={720 + Math.sin(a) * d0} x2={780 + Math.cos(a) * (d0 + 40)} y2={720 + Math.sin(a) * (d0 + 40)} stroke="#fff8e8" strokeWidth={3} opacity={0.7} />; })}
      </S></D>
      <D f={f} cam={cam} k={0.85}><S><path d="M-400 1560 C200 1430 900 1420 1900 1520 L1900 2200 L-400 2200 Z" fill="#120c1a" /></S>
        <Fig who="tumi" x={560} ground={1600} s={1.0} arms="point" expr="wow" tilt={-14} seed={4} dim={0.45} />
        <Fig who="sam" x={860} ground={1610} s={1.2} arms="down" expr="wow" tilt={-12} seed={2} dim={0.45} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={120} y={2000} s={2.6} f={f} c="#0a0810" /><Grass x={1400} y={2010} s={2.3} f={f} c="#0a0810" seed={3} /></S></D>
      <Look3D lx={52} ly={38} kc="rgba(255,236,210,0.4)" night vig={0.6} warm={0.02} />
    </>;
  }},
  genesis_light: {frames: 240, amb: 'wind', desc: 'In the beginning: dark, empty waters under a black sky as golden light breaks through from above and spreads across the deep, the first dawn (Genesis 1:1-3; God shown only as light)', render: (f) => {
    const cam: Cam = {from: 220, to: 230, push: [1.0, 1.14], rise: -30};
    const L = interpolate(f, [0, 200], [0.25, 1], clamp);
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="gl_s" c={['#05060c', '#141a2a', '#2a2a3a']} />
        <Sun id="gl_sun" x={760} y={300} r={1100 * L} c="#fff0c0" core={false} /></S></D>
      <D f={f} cam={cam} k={0.3}><S><Beams x={760} y={-100} f={f} dir={0} spread={60} n={11} o={0.24 * L} len={2600} c="#fff0c8" />
        <Fog id="gl_c" y={600} h={600} c="#3a3a4a" o={0.5 * (1 - L) + 0.1} /></S></D>
      <D f={f} cam={cam} k={0.7}><S>
        <defs>{grad('gl_w', [[0, '#2a3a4a'], [1, '#05080c']])}{rgrad('gl_ref', [[0, '#ffe8b0', 0.7], [1, '#ffe8b0', 0]])}</defs>
        <rect x={-400} y={1150} width={WORLD + 800} height={1200} fill="url(#gl_w)" />
        <ellipse cx={760} cy={1250} rx={600 * L} ry={120 * L} fill="url(#gl_ref)" />
        <Waves y0={1160} y1={2000} f={f} n={50} c="#c8d8e8" />
        <Fog id="gl_f" y={1160} h={260} c="#c8c0b0" o={0.4} />
      </S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} c="#fff0c8" /></S></D>
      <Look3D lx={50} ly={12} kc={`rgba(255,240,200,${0.45 * L})`} night vig={0.55} />
    </>;
  }},
  potter_wheel: {frames: 240, amb: 'room', desc: 'A potter in a warm workshop shapes a clay pot on a spinning wheel; the pot rises in his hands, finished pots on shelves behind (the potter exists before the pot; a pot has a beginning, its maker was already there)', render: (f) => {
    const cam: Cam = {from: 250, to: 290, push: [1.08, 1.18]};
    const grow = interpolate(f, [0, 220], [0.45, 1.05], clamp);
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Stone id="pw_w" c="#9a7a5a" c2="#5a4030" />
        {[0, 1].map((r) => <g key={r}><rect x={-100} y={560 + r * 300} width={1700} height={24} fill="#5a3a22" />
          {Array.from({length: 9}).map((_, i) => <Pot key={i} x={-40 + i * 190 + r * 60} y={560 + r * 300} s={0.9 + rnd(i + r) * 0.4} c={['#b8683a', '#a85a30', '#c88a5a'][(i + r) % 3]} />)}</g>)}
        <rect x={1150} y={200} width={300} height={300} fill="#ffe8b8" /><Beams x={1300} y={350} f={f} dir={-130} spread={30} n={5} o={0.15} len={1800} />
      </S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={-400} y={1420} width={WORLD + 800} height={800} fill="#6e4c30" />
        <rect x={720} y={1300} width={60} height={160} fill="#4a3020" />
        <ellipse cx={750} cy={1300} rx={210} ry={40} fill="#5a3a22" />
        <g transform={`translate(750 1300)`}>{Array.from({length: 6}).map((_, i) => { const a = (f * 0.4 + i * 1.05); return <ellipse key={i} cx={Math.cos(a) * 160} cy={Math.sin(a) * 28} rx={14} ry={5} fill="#8a5a3a" />; })}</g>
        <Pot x={750} y={1295} s={1.25} h={grow} c="#a8603a" />
        {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${700 + i * 14} ${1295 - 150 * grow + (i % 2) * 40} q6 10 0 20`} stroke="#c88a5a" strokeWidth={3} fill="none" opacity={0.5} transform={`translate(${Math.sin(f / 3 + i) * 6} 0)`} />)}
      </S>
        <Fig who="potter" x={430} ground={1700} s={1.4} arms="point" expr="smile" seed={2} tilt={10} />
      </D>
      <D f={f} cam={cam} k={1.4} blur={14}><S><Pot x={1350} y={2060} s={3.2} c="#7a4a2a" /><rect x={-300} y={1800} width={600} height={300} fill="#3a2414" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={34} c="#ffd8a0" /></S></D>
      <Look3D lx={85} ly={20} kc="rgba(255,214,150,0.38)" vig={0.55} />
    </>;
  }},
  moses_pray: {frames: 240, amb: 'wind', desc: 'Old Moses with his staff stands on a rock in the desert at dawn, arms lifted in prayer, great ancient mountains behind him (Psalm 90, "A Prayer of Moses the man of God")', render: (f) => {
    const cam: Cam = {from: 180, to: 240, push: [1.02, 1.12], rise: 20};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="mp_s" c={['#3a4a8a', '#c88a8a', '#f8c890', '#ffe8c0']} /><Sun id="mp_sun" x={1150} y={1000} r={620} /></S></D>
      <D f={f} cam={cam} k={0.22} blur={4}><S><Peak id="mp_p1" x={300} y={1250} w={600} h={700} c="#8a6a7a" c2="#b08a88" /><Peak id="mp_p2" x={1200} y={1250} w={700} h={560} c="#9a7a80" c2="#c09a90" lit="#ffd8a8" /><Fog id="mp_f" y={1200} c="#ffe0c0" o={0.7} /></S></D>
      <D f={f} cam={cam} k={0.5}><S><Beams x={1150} y={1000} f={f} dir={-120} spread={60} o={0.1} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><path d="M-400 1520 C200 1460 1100 1460 1900 1540 L1900 2200 L-400 2200 Z" fill="#b08a5e" />
        <Boulder id="mp_rk" x={640} y={1600} w={620} h={170} c="#a88a6a" c2="#6a5440" /></S>
        <Fig who="moses" x={640} ground={1450} s={1.35} arms="up" expr="smile" tilt={-10} seed={1} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Boulder id="mp_b" x={1400} y={2020} w={560} h={340} c="#8a6a50" c2="#3a2e24" /><Grass x={80} y={2000} s={2.4} f={f} c="#7a6a3a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={80} ly={52} />
    </>;
  }},
  mountains_rise: {frames: 240, amb: 'wind', desc: 'The earth being formed: great mountains slowly rise out of rolling mist and sea under a vast golden sky, clouds racing past (Psalm 90:2, "Before the mountains were brought forth... from everlasting to everlasting")', render: (f) => {
    const cam: Cam = {from: 160, to: 280, push: [1.0, 1.1]};
    const up = (d: number) => interpolate(f, [0, 220], [260 + d, 0], {...clamp});
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="mr_s" c={['#2a3a7a', '#8a7ab0', '#f4b890', '#ffe4b0']} /><Sun id="mr_sun" x={760} y={980} r={760} />
        {Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={(rnd(i) * 1900 + f * (3 + i * 0.6)) % 2200 - 350} cy={320 + i * 80} rx={240} ry={34} fill="#fff0e0" opacity={0.3} />)}</S></D>
      <D f={f} cam={cam} k={0.25}><S><g transform={`translate(0 ${up(80)})`}><Peak id="mr_p1" x={350} y={1300} w={650} h={760} c="#6a5a8a" c2="#9a7a98" lit="#ffd0b0" /><Peak id="mr_p2" x={1150} y={1300} w={720} h={860} c="#5a4a7a" c2="#8a6a8a" lit="#ffd8b0" /></g>
        <Fog id="mr_f1" y={1250} h={500} c="#ffe0d0" o={0.8} /></S></D>
      <D f={f} cam={cam} k={0.5}><S><g transform={`translate(0 ${up(0)})`}><Peak id="mr_p3" x={760} y={1450} w={600} h={620} c="#8a6a70" c2="#5a4450" lit="#ffe0b0" /></g>
        <Fog id="mr_f2" y={1420} h={420} c="#ffe8d8" o={0.75} /><Beams x={760} y={980} f={f} dir={180} spread={170} n={12} o={0.08} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><defs>{grad('mr_w', [[0, '#5a7aa0'], [1, '#2a3a5a']])}</defs><rect x={-400} y={1560} width={WORLD + 800} height={700} fill="url(#mr_w)" /><Waves y0={1570} y1={2000} f={f} n={40} c="#ffe8d0" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={50} ly={50} kc="rgba(255,220,170,0.38)" vig={0.5} />
    </>;
  }},
  endless_sea: {frames: 240, amb: 'wind', desc: 'A young man of today stands on a quiet beach at sunrise looking out at an endless ocean horizon with no edge in sight, waves rolling in (everlasting: no starting point, no end)', render: (f) => {
    const cam: Cam = {from: 220, to: 260, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="es_s" c={['#4a6ab0', '#c8a0b8', '#ffd0a0', '#fff0d0']} /><Sun id="es_sun" x={900} y={1080} r={700} /></S></D>
      <D f={f} cam={cam} k={0.3}><S><defs>{grad('es_w', [[0, '#8aa0c8'], [1, '#2a4a70']])}</defs><rect x={-400} y={1090} width={WORLD + 800} height={600} fill="url(#es_w)" />
        <path d={`M${900 - 60} 1092 L${900 + 60} 1092 L${900 + 260} 1500 L${900 - 260} 1500 Z`} fill="#ffe8b8" opacity={0.35} /><Waves y0={1100} y1={1480} f={f} n={44} c="#ffeedd" />
        {[0, 1, 2].map((i) => <Bird key={i} x={(300 + i * 160 + f * 1.5) % 1700} y={700 + i * 50} f={f} s={0.6} seed={i} c="#5a4a5a" />)}</S></D>
      <D f={f} cam={cam} k={0.7}><S>{Array.from({length: 3}).map((_, i) => { const p = ((f + i * 80) % 240) / 240; return <path key={i} d={`M-400 ${1500 + p * 60} C300 ${1470 + p * 60} 1200 ${1490 + p * 60} 1900 ${1470 + p * 60}`} stroke="#fff" strokeWidth={10} opacity={0.5 * (1 - p)} fill="none" />; })}</S></D>
      <D f={f} cam={cam} k={0.88}><S><path d="M-400 1580 C300 1540 1200 1560 1900 1530 L1900 2200 L-400 2200 Z" fill="#e0c49a" /><path d="M-400 1580 C300 1540 1200 1560 1900 1530" stroke="#b8a07a" strokeWidth={14} fill="none" opacity={0.5} /></S>
        <Fig who="sam" x={520} ground={1760} s={1.4} arms="down" expr="smile" seed={2} flip />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Grass x={1400} y={2010} s={2.6} f={f} c="#8a8a4a" /><Boulder id="es_b" x={60} y={2020} w={500} h={260} c="#8a7a6a" c2="#3a3028" /></S></D>
      <Look3D lx={60} ly={55} kc="rgba(255,226,180,0.42)" vig={0.45} />
    </>;
  }},
  all_things: {frames: 240, amb: 'birds', desc: 'All of creation at once: a lush valley with a river, flowering trees, birds flying, fish leaping, sheep grazing, mountains and a fading moon and stars above (John 1:3, "All things were made through Him")', render: (f) => {
    const cam: Cam = {from: 140, to: 300, push: [1.0, 1.1], rise: 20};
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="at_s" c={['#2a3a7a', '#7ab0e0', '#c8e8f0', '#fff4d8']} /><Stars f={f} n={50} maxY={420} seed={4} /><Sun id="at_m" x={300} y={360} r={160} c="#f0f4ff" /><Sun id="at_sun" x={1200} y={900} r={540} /></S></D>
      <D f={f} cam={cam} k={0.22} blur={4}><S><Peak id="at_p" x={760} y={1150} w={900} h={460} c="#7a8ab0" c2="#a8b8c8" lit="#fff0d0" /><Fog id="at_f" y={1130} c="#f4f8f0" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.5}><S><Field id="at_g1" y={1150} c="#7ab05a" c2="#5a8a3a" />
        {[[-60, 1220, 0.8], [1350, 1210, 0.9], [300, 1200, 0.6]].map(([x, y, s], i) => <Tree key={i} id={`at_t${i}`} x={x} y={y} s={s} f={f} c={i === 2 ? '#f0a0b8' : '#8ac05a'} c2={i === 2 ? '#c06080' : '#3a7a2a'} />)}
        <defs>{grad('at_r', [[0, '#9ad0e8'], [1, '#4a90b8']])}</defs>
        <path d="M600 1160 C700 1250 400 1350 300 1500 L900 1500 C900 1380 800 1260 700 1160 Z" fill="url(#at_r)" />
        {[0, 1].map((i) => { const p = ((f + i * 100) % 120) / 120; return <ellipse key={i} cx={560 + i * 120} cy={1400 - Math.sin(p * Math.PI) * 120} rx={26} ry={10} fill="#e8a040" transform={`rotate(${-40 + p * 80} ${560 + i * 120} ${1400 - Math.sin(p * Math.PI) * 120})`} opacity={p < 0.95 ? 1 : 0} />; })}
        {Array.from({length: 7}).map((_, i) => <Bird key={i} x={(i * 230 + f * (2 + rnd(i))) % 1800 - 150} y={600 + rnd(i * 3) * 300} f={f} s={0.7 + rnd(i) * 0.4} seed={i} />)}
      </S></D>
      <D f={f} cam={cam} k={0.85}><S><Field id="at_g2" y={1480} c="#6aa04a" c2="#3a6a2a" spots="#f2d050" n={70} />
        {[[200, 1640], [1150, 1600], [1350, 1700]].map(([x, y], i) => <Sheep key={i} x={x} y={y} s={0.9} f={f} seed={i} />)}
        {Array.from({length: 30}).map((_, i) => <circle key={i} cx={rnd(i * 3) * 1800 - 200} cy={1500 + rnd(i * 5) * 500} r={6 + rnd(i) * 5} fill={['#f2d050', '#ffffff', '#e87a8a', '#a0a0f0'][i % 4]} />)}</S></D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Grass x={80} y={2000} s={2.6} f={f} /><Grass x={1450} y={2010} s={2.4} f={f} seed={5} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={36} /></S></D>
      <Look3D lx={80} ly={45} />
    </>;
  }},
  jesus_village: {frames: 240, amb: 'crowd', desc: 'Jesus walks down a village street at golden hour and the villagers turn to Him, a child running to meet Him with open arms (the One with no beginning stepped into His own creation)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="jv_s" c={['#6a8ad0', '#f8c090', '#ffe8c0']} /><Sun id="jv_sun" x={760} y={900} r={700} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S><Ridge id="jv_r" y={1050} amp={160} seed={23} c="#a89aa0" c2="#d8c0a8" />
        {Array.from({length: 7}).map((_, i) => <House key={i} id={`jv_h${i}`} x={-250 + i * 270} y={1180 + (i % 2) * 30} w={200} h={180 + (i % 3) * 40} />)}<Fog id="jv_f" y={1150} c="#ffe8c8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Beams x={760} y={900} f={f} dir={180} spread={150} n={12} o={0.09} /><path d="M520 1260 L1000 1260 L1500 2200 L0 2200 Z" fill="#d8b888" opacity={0.6} /></S>
        <Fig who="elder" x={220} ground={1430} s={0.9} arms="wave" expr="joy" seed={6} />
        <Fig who="woman2" x={1300} ground={1440} s={0.92} arms="open" expr="joy" flip seed={7} />
      </D>
      <D f={f} cam={cam} k={0.88}><S><rect x={-400} y={1560} width={WORLD + 800} height={700} fill="#b89a6a" opacity={0.6} /></S>
        <Glow><Fig who="jesus" x={walk(f, 820, 760)} ground={1640} s={1.35} arms="open" expr="joy" seed={3} /></Glow>
        <Fig who="tumi" x={walk(f, 300, 450)} ground={1720} s={0.95} arms="up" expr="joy" seed={4} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><House id="jv_hn" x={1250} y={2100} w={500} h={600} /><Grass x={60} y={2010} s={2.4} f={f} c="#6a7a3a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} /></S></D>
      <Look3D lx={50} ly={46} kc="rgba(255,226,170,0.42)" />
    </>;
  }},

  // ================= q31 the apple myth =================
  eden_tree: {frames: 240, amb: 'birds', desc: 'The garden of Eden: a great tree in the middle of the garden heavy with round golden fruit (no apples), a river and flowers, the first man and woman standing small beneath it (Genesis 2-3, the tree in the middle of the garden)', render: (f) => {
    const cam: Cam = {from: 200, to: 260, push: [1.0, 1.12], rise: 30};
    return <>
      <D f={f} cam={cam} k={0.06}><S><Garden f={f} id="et_g" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>{[[-80, 1200], [1450, 1190], [1200, 1230]].map(([x, y], i) => <Tree key={i} id={`et_t${i}`} x={x} y={y} s={0.9} f={f} c="#7ab05a" c2="#2f6a2a" />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><Field id="et_fl" y={1240} c="#7ab05a" c2="#4a7a3a" spots="#f8f0a0" />
        <FruitTree x={760} y={1300} s={1.3} f={f} id="et_ft" glow />
        <defs>{grad('et_rv', [[0, '#a8e0f0'], [1, '#5a9ac0']])}</defs><path d="M-400 1420 C200 1380 600 1460 1900 1400 L1900 1460 C600 1520 200 1450 -400 1480 Z" fill="url(#et_rv)" />
        {Array.from({length: 5}).map((_, i) => <Bird key={i} x={(i * 300 + f * 2) % 1800 - 150} y={560 + i * 40} f={f} s={0.6} seed={i} />)}</S>
      </D>
      <D f={f} cam={cam} k={0.85}><S><Field id="et_g2" y={1530} c="#6aa04a" c2="#3a6a2a" spots="#ffffff" n={60} /></S>
        <Fig who="adam" x={520} ground={1700} s={1.1} arms="point" expr="wow" seed={1} tilt={-8} />
        <Fig who="eve" x={1000} ground={1690} s={1.05} arms="down" expr="wow" flip seed={4} tilt={-8} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Grass x={80} y={2000} s={2.6} f={f} /><Grass x={1430} y={2010} s={2.4} f={f} seed={3} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} c="#fffbe0" /></S></D>
      <Look3D lx={78} ly={36} kc="rgba(255,240,200,0.38)" />
    </>;
  }},
  eden_walk: {frames: 240, amb: 'birds', desc: 'Adam and Eve walk together through the green garden of Eden among flowering trees and animals, sheep and birds, a river glittering, soft light from above (Genesis 2:8, God planted a garden in Eden; God shown only as light)', render: (f) => {
    const cam: Cam = {from: 160, to: 300, push: [1.02, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.06}><S><Garden f={f} id="ew_g" /><Beams x={900} y={-200} f={f} dir={-8} spread={40} n={8} o={0.14} len={2400} /></S></D>
      <D f={f} cam={cam} k={0.35} blur={2}><S><Field id="ew_f" y={1220} c="#8ac060" c2="#5a8a3a" />
        {[[100, 1260, 0.9, true], [600, 1240, 0.8, false], [1250, 1260, 1.0, true]].map(([x, y, s, fr], i) => fr ? <FruitTree key={i} x={x as number} y={y as number} s={(s as number) * 0.8} f={f} id={`ew_ft${i}`} fc="#f8a0c0" fc2="#c05080" /> : <Tree key={i} id={`ew_t${i}`} x={x as number} y={y as number} s={s as number} f={f} />)}
        <defs>{grad('ew_rv', [[0, '#a8e0f0'], [1, '#5a9ac0']])}</defs><path d="M-400 1330 C300 1300 900 1360 1900 1310 L1900 1370 C900 1420 300 1360 -400 1390 Z" fill="url(#ew_rv)" />
        {Array.from({length: 6}).map((_, i) => <Bird key={i} x={(i * 260 + f * 2.4) % 1800 - 150} y={620 + rnd(i) * 200} f={f} s={0.6} seed={i} />)}</S></D>
      <D f={f} cam={cam} k={0.85}><S><Field id="ew_g2" y={1460} c="#6aa04a" c2="#3a6a2a" spots="#f2d050" />
        <Sheep x={1250} y={1600} s={0.95} f={f} /><Sheep x={1420} y={1650} s={0.8} f={f} seed={3} /></S>
        <Fig who="adam" x={walk(f, 380, 560)} ground={1700} s={1.3} arms="wave" expr="joy" seed={1} />
        <Fig who="eve" x={walk(f, 640, 820)} ground={1690} s={1.25} arms="open" expr="joy" seed={4} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Grass x={80} y={2000} s={2.6} f={f} /><Grass x={1430} y={2010} s={2.4} f={f} seed={3} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} c="#fffbe0" /></S></D>
      <Look3D lx={60} ly={10} kc="rgba(255,248,220,0.38)" />
    </>;
  }},
  eve_fruit: {frames: 240, amb: 'wind', desc: 'Under the forbidden tree, Eve looks up at the round golden fruit and reaches toward it while Adam stands close behind her, the light dimming (Genesis 3:6; no serpent shown)', render: (f) => {
    const cam: Cam = {from: 240, to: 300, push: [1.08, 1.18], rise: 20};
    const dim = interpolate(f, [0, 240], [0, 0.25]);
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="ef_s" c={['#5a7aa8', '#b8c8a0', '#e8d8a8']} /><Sun id="ef_sun" x={300} y={800} r={500} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S><Ridge id="ef_r" y={1150} amp={150} seed={33} c="#5a8a5a" c2="#8aa878" /><Fog id="ef_f" y={1140} c="#e8f0d8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><Field id="ef_g" y={1350} c="#5a8a4a" c2="#3a5a2a" /><FruitTree x={900} y={1420} s={1.7} f={f} id="ef_ft" /></S></D>
      <D f={f} cam={cam} k={0.9}><S><rect x={-400} y={1600} width={WORLD + 800} height={600} fill="#4a7a3a" /></S>
        <Fig who="eve" x={760} ground={1760} s={1.4} arms="up" expr="wow" seed={4} tilt={-14} />
        <Fig who="adam" x={400} ground={1780} s={1.3} arms="down" expr="smile" seed={1} tilt={-6} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Grass x={1400} y={2000} s={2.6} f={f} c="#3a5a2a" /><Grass x={60} y={2010} s={2.3} f={f} c="#3a5a2a" seed={2} /></S></D>
      <div style={{position: 'absolute', inset: 0, background: `rgba(20,20,40,${dim})`}} />
      <Look3D lx={25} ly={40} vig={0.6} />
    </>;
  }},
  fruit_close: {frames: 240, amb: 'wind', desc: 'Close-up in the tree: leafy branches hung with round golden fruit of no named kind, a hand reaching in and taking one (Genesis 3:6, "she took of its fruit and ate"; the Bible names no fruit)', render: (f) => {
    const cam: Cam = {from: 230, to: 280, push: [1.04, 1.14]};
    const hx = interpolate(f, [0, 120, 240], [1700, 980, 1200], clamp), hy = interpolate(f, [0, 120, 240], [1500, 1130, 1260], clamp);
    const taken = f > 125;
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="fc_s" c={['#6a9ad0', '#c8e0c8', '#f0e8c0']} /><Sun id="fc_sun" x={350} y={700} r={600} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S>{Array.from({length: 14}).map((_, i) => <circle key={i} cx={rnd(i) * 1900 - 200} cy={300 + rnd(i * 3) * 1500} r={140 + rnd(i * 5) * 100} fill={i % 2 ? '#4a7a3a' : '#6a9a4a'} opacity={0.7} />)}</S></D>
      <D f={f} cam={cam} k={0.75}><S>
        <path d="M-300 900 Q500 950 1100 1060 Q1400 1120 1800 1000" stroke="#5a3a22" strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d="M400 960 Q500 1200 560 1500" stroke="#5a3a22" strokeWidth={24} fill="none" />
        {Array.from({length: 30}).map((_, i) => { const x = rnd(i * 3) * 1700 - 100, y = 820 + rnd(i * 7) * 700; return <ellipse key={i} cx={x} cy={y} rx={70} ry={30} fill={i % 2 ? '#5a9a3a' : '#7ab04a'} transform={`rotate(${rnd(i) * 180} ${x} ${y})`} />; })}
        {[[700, 1180], [520, 1340], [1300, 1180], [260, 1080], [880, 1340]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y - 70} L${x} ${y - 40}`} stroke="#5a3a22" strokeWidth={6} /><Fruit id={`fc_f${i}`} x={x} y={y} r={46} /></g>)}
        {!taken && <g><path d="M1080 1040 L1080 1080" stroke="#5a3a22" strokeWidth={6} /><Fruit id="fc_fx" x={1080} y={1130} r={50} /></g>}
      </S></D>
      <D f={f} cam={cam} k={0.9}><S><g transform={`translate(${hx} ${hy})`}>
        <path d="M60 30 L700 380" stroke="#5a8a5a" strokeWidth={110} strokeLinecap="round" /><path d="M40 20 L260 140" stroke="#a8744e" strokeWidth={80} strokeLinecap="round" />
        <circle cx={0} cy={0} r={62} fill="#a8744e" stroke={INK} strokeWidth={5} />
        {taken && <Fruit id="fc_fh" x={-20} y={-30} r={50} />}
      </g></S></D>
      <D f={f} cam={cam} k={1.35} blur={13}><S>{[[100, 1900], [1400, 1950]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={260} ry={110} fill="#2f5a26" transform={`rotate(${i ? 20 : -20} ${x} ${y})`} />)}</S></D>
      <Look3D lx={25} ly={35} vig={0.5} />
    </>;
  }},
  fruit_stall: {frames: 240, amb: 'crowd', desc: 'A Middle-Eastern market stall piled with many kinds of fruit (figs, grapes, pomegranates, apricots, dates and apples) while the shopkeeper shrugs as if to say "which one?" (the Bible never names the fruit)', render: (f) => {
    const cam: Cam = {from: 220, to: 300, push: [1.04, 1.12]};
    const piles: [string, string, number][] = [['#7a3a7a', '#4a1a4a', 24], ['#d83a3a', '#8a1a1a', 30], ['#e8a040', '#b8602a', 26], ['#6a2a4a', '#3a0a2a', 20], ['#a0c050', '#5a8a2a', 18], ['#8a4a2a', '#4a2a12', 16]];
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="fs_s" c={['#6aa0e0', '#c8e0f0', '#f8ecd0']} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S>{Array.from({length: 7}).map((_, i) => <House key={i} id={`fs_h${i}`} x={-250 + i * 280} y={1250} w={240} h={420 + (i % 3) * 60} />)}
        <path d="M-400 700 L1900 700" stroke="#7a3a3a" strokeWidth={6} />{Array.from({length: 14}).map((_, i) => <path key={i} d={`M${-300 + i * 160} 700 l60 70 l60 -70`} fill={['#d63a30', '#f2c03c', '#3f6aa0'][i % 3]} />)}</S></D>
      <D f={f} cam={cam} k={0.6} blur={1}><Fig who="woman2" x={1350} ground={1400} s={0.85} arms="hold" flip seed={5} /><Fig who="traveler" x={150} ground={1390} s={0.8} arms="down" seed={8} /></D>
      <D f={f} cam={cam} k={0.85}>
        <S><rect x={-400} y={1500} width={WORLD + 800} height={700} fill="#b89a6a" /><path d="M120 860 L1380 860 L1440 980 L60 980 Z" fill="#c0532e" /><path d="M120 860 L1380 860" stroke="#7a2a1a" strokeWidth={8} /></S>
        <Fig who="merchant" x={760} ground={1460} s={1.2} arms="shrug" expr="wow" seed={2} tilt={Math.sin(f / 10) * 5} />
        <S><rect x={60} y={1300} width={1380} height={360} rx={10} fill="#7a5030" /><rect x={60} y={1300} width={1380} height={30} fill="#9a6a40" />
          {piles.map(([c, c2, r], k) => Array.from({length: 12}).map((_, i) => { const row = Math.floor(i / 5); return <Fruit key={`${k}${i}`} id={`fs_${k}_${i}`} x={140 + k * 225 + (i % 5) * r * 1.6 - row * 10} y={1290 - row * r * 1.4} r={r} c={c} c2={c2} />; }))}</S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><rect x={1200} y={1780} width={600} height={300} rx={20} fill="#5a3a22" /><Fruit id="fs_nf" x={1350} y={1760} r={90} c="#e8a040" c2="#a8501a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={50} ly={25} />
    </>;
  }},
  monk_latin: {frames: 240, amb: 'room', desc: 'A medieval monk copies a big Latin Bible by candlelight in a stone room; on the page the word MALUM glows in red ink (a popular theory: in Latin, malum means evil and malum means apple)', render: (f) => {
    const cam: Cam = {from: 240, to: 300, push: [1.06, 1.16]};
    const ink = interpolate(f, [20, 110], [0, 1], clamp);
    return <>
      <D f={f} cam={cam} k={0.3} blur={4}><S><Stone id="ml_w" c="#5a4a40" c2="#2a221c" /><Arch x={1050} y={1000} w={260} h={600} c="#0e1020" /><Stars f={f} n={14} maxY={900} seed={12} /></S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <Lamp x={1160} y={1210} f={f} id="ml_l" r={520} />
        <rect x={-400} y={1380} width={WORLD + 800} height={700} fill="#4a3020" />
        <g transform="translate(740 1250) rotate(-6)"><rect x={-330} y={-170} width={660} height={300} fill="#5a3a22" />
          <rect x={-310} y={-160} width={300} height={280} fill="#f4ead0" /><rect x={10} y={-160} width={300} height={280} fill="#f0e4c4" /><path d="M0 -160 L0 120" stroke="#c8b890" strokeWidth={6} />
          {Array.from({length: 7}).map((_, i) => <rect key={i} x={-290} y={-130 + i * 34} width={240 - (i % 2) * 40} height={8} fill="#5a4030" opacity={0.6} />)}
          <rect x={-300} y={-150} width={50} height={56} fill="#c03030" /><rect x={-292} y={-142} width={34} height={40} fill="#f2c03c" />
          {Array.from({length: 3}).map((_, i) => <rect key={i} x={30} y={-130 + i * 34} width={240} height={8} fill="#5a4030" opacity={0.6} />)}
          <text x={160} y={10} textAnchor="middle" fontFamily="Lora" fontSize={62} fontWeight={700} fill="#b02020" opacity={ink}>MALUM</text>
          {Array.from({length: 2}).map((_, i) => <rect key={i} x={30} y={50 + i * 34} width={240} height={8} fill="#5a4030" opacity={0.6} />)}
        </g></S>
        <Fig who="monk" x={340} ground={1720} s={1.4} arms="point" expr="smile" seed={2} tilt={12} />
      </D>
      <D f={f} cam={cam} k={1.4} blur={14}><S><rect x={-300} y={1780} width={700} height={300} fill="#2a1a10" /><rect x={1200} y={1700} width={60} height={300} fill="#e8dcc0" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={28} c="#ffd8a0" /></S></D>
      <Look3D lx={78} ly={62} kc="rgba(255,190,110,0.42)" night vig={0.62} />
    </>;
  }},
  apple_painter: {frames: 240, amb: 'room', desc: 'In a stone-arched hall, a European painter paints a large canvas of Adam and Eve beneath a tree full of bright red apples (later European artists painted the fruit as an apple)', render: (f) => {
    const cam: Cam = {from: 220, to: 300, push: [1.04, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Stone id="ap_w" c="#b8a080" c2="#7a644e" />
        {[100, 1200].map((x, i) => <g key={i}><Arch x={x} y={1300} w={300} h={900} c="#e8f0f8" /><Beams x={x + 150} y={600} f={f} dir={i ? -150 : 150} spread={30} n={5} o={0.12} len={1600} /></g>)}</S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={-400} y={1420} width={WORLD + 800} height={800} fill="#7a5a3e" />
        <path d="M760 1520 L900 900 L1040 1520 M900 900 L900 1520" stroke="#5a3a22" strokeWidth={18} />
        <rect x={640} y={760} width={520} height={600} fill="#e8d8b0" stroke="#8a6a3a" strokeWidth={16} />
        <rect x={664} y={784} width={472} height={552} fill="#9ac0d8" /><rect x={664} y={1150} width={472} height={186} fill="#6a9a4a" />
        <g transform="translate(900 1180) scale(0.55)"><path d="M-30 0 Q-36 -150 -12 -260 L14 -260 Q32 -150 30 0 Z" fill="#6a4628" />
          {[[-150, -320, 130], [130, -330, 140], [0, -430, 150]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#3a7a2a" />)}
          {Array.from({length: 12}).map((_, i) => <Fruit key={i} id={`ap_a${i}`} x={-200 + rnd(i * 3) * 400} y={-470 + rnd(i * 7) * 260} r={24} c="#ff4a3a" c2="#a01010" />)}</g>
        {[[760, 1, '#b07a50'], [1040, 0, '#a8744e']].map(([x, m, c], i) => <g key={i}><circle cx={x as number} cy={1170} r={26} fill={c as string} /><rect x={(x as number) - 18} y={1196} width={36} height={90} rx={14} fill={m ? '#7a8a4a' : '#5a8a5a'} /></g>)}
        <Fruit id="ap_hand" x={1010} y={1215} r={14} c="#ff4a3a" c2="#a01010" />
      </S>
        <Fig who="painter" x={360} ground={1700} s={1.4} arms="point" expr="smile" seed={2} tilt={8} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><rect x={1200} y={1720} width={460} height={320} rx={30} fill="#5a3a22" />{['#ff4a3a', '#3a7a2a', '#f2c03c', '#3f6aa0'].map((c, i) => <circle key={i} cx={1270 + i * 85} cy={1740} r={34} fill={c} />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={34} /></S></D>
      <Look3D lx={15} ly={30} kc="rgba(255,236,200,0.35)" />
    </>;
  }},
  cross_hill: {frames: 240, amb: 'wind', desc: 'A single rough wooden cross stands on a green hill under a bright, clearing morning sky; a leafy tree in the foreground frames it (another tree: the cross, 1 Peter 2:24)', render: (f) => {
    const cam: Cam = {from: 240, to: 200, push: [1.0, 1.14], rise: 30};
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="ch_s" c={['#4a6aa8', '#9ab8d8', '#f0e8d0']} /><Sun id="ch_sun" x={1000} y={700} r={600} />
        {Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={(rnd(i) * 1900 + f * (1.5 + i * 0.3)) % 2200 - 350} cy={300 + i * 90} rx={260} ry={60} fill="#5a6a8a" opacity={0.35} />)}</S></D>
      <D f={f} cam={cam} k={0.25} blur={4}><S><Ridge id="ch_r" y={1200} amp={140} seed={43} c="#7a9a7a" c2="#a8b898" /><Fog id="ch_f" y={1200} c="#f0f0e0" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.5}><S><Beams x={1000} y={700} f={f} dir={-160} spread={90} n={10} o={0.1} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><path d="M-400 1520 C300 1260 1200 1260 1900 1520 L1900 2200 L-400 2200 Z" fill="#6a8a4a" />
        <rect x={738} y={640} width={48} height={680} fill="#5a3a24" /><rect x={600} y={770} width={324} height={46} fill="#5a3a24" /><rect x={738} y={640} width={14} height={680} fill="#9a6a44" opacity={0.6} />
        <ellipse cx={762} cy={1325} rx={120} ry={20} fill="#000" opacity={0.25} /></S></D>
      <D f={f} cam={cam} k={1.3} blur={11}><S><Tree id="ch_tn" x={120} y={2100} s={2.6} f={f} c="#5a8a3a" c2="#2a4a1e" /><Grass x={1350} y={2000} s={2.6} f={f} c="#4a6a2a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={65} ly={36} />
    </>;
  }},
  cross_carry: {frames: 240, amb: 'crowd', desc: 'Outside Jerusalem\'s walls Jesus carries a heavy wooden crossbeam on His shoulder along a stone road as a few sad women watch (Jesus bore our sins "on the tree", 1 Peter 2:24; no wounds or violence shown)', render: (f) => {
    const cam: Cam = {from: 160, to: 260, push: [1.02, 1.1]};
    const x = walk(f, 640, 800);
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="cc_s" c={['#5a5a7a', '#a89090', '#e8c8a0']} /><Sun id="cc_sun" x={1200} y={800} r={500} c="#ffe0b0" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S><rect x={-400} y={760} width={WORLD + 800} height={460} fill="#c8a880" />
        {Array.from({length: 16}).map((_, i) => <rect key={i} x={-400 + i * 140} y={720} width={80} height={60} fill="#c8a880" />)}
        {Array.from({length: 40}).map((_, i) => <rect key={i} x={-400 + (i % 10) * 240 + (Math.floor(i / 10) % 2) * 120} y={790 + Math.floor(i / 10) * 100} width={230} height={95} fill="none" stroke="#8a6a4a" strokeWidth={4} opacity={0.4} />)}
        <Fog id="cc_f" y={1220} c="#e8d0b0" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.6} blur={1}><Fig who="mary" x={250} ground={1430} s={0.9} arms="hold" expr="sleep" seed={5} /><Fig who="woman2" x={1300} ground={1440} s={0.88} arms="hold" expr="sleep" flip seed={7} /></D>
      <D f={f} cam={cam} k={0.88}><S><rect x={-400} y={1500} width={WORLD + 800} height={700} fill="#a8906e" />
        {Array.from({length: 50}).map((_, i) => <ellipse key={i} cx={rnd(i) * 1900 - 200} cy={1520 + rnd(i * 3) * 500} rx={40 + rnd(i * 5) * 30} ry={14} fill="#8a7458" opacity={0.5} />)}</S>
        <Fig who="jesus" x={x} ground={1700} s={1.35} arms="hold" expr="sleep" seed={3} tilt={8} />
        <S><g transform={`translate(${x - 30} ${1700 - 474 * 1.35 + 300 * 1.35}) rotate(-24)`}><rect x={-280} y={-26} width={560} height={52} rx={6} fill="#6a4628" stroke="#3a2414" strokeWidth={5} /><rect x={-280} y={-26} width={560} height={14} fill="#9a6a44" opacity={0.6} /></g></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Boulder id="cc_b" x={1400} y={2020} w={560} h={300} c="#8a7058" c2="#3a2e24" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={80} ly={40} vig={0.55} warm={0.05} />
    </>;
  }},
  jesus_garden: {frames: 240, amb: 'birds', desc: 'The risen Jesus stands in a bright garden at sunrise among fruit trees and flowers, arms open in welcome, light all around (one tree brought death, the cross brought life; Jesus didn\'t stay dead)', render: (f) => {
    const cam: Cam = {from: 220, to: 240, push: [1.04, 1.14], rise: -20};
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="jg_s" c={['#6a90d8', '#ffd0a8', '#fff4d8']} /><Sun id="jg_sun" x={760} y={1000} r={800} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S><Ridge id="jg_r" y={1200} amp={150} seed={53} c="#8ab080" c2="#d0d8b0" /><Fog id="jg_f" y={1200} c="#fff4d8" o={0.7} />
        <FruitTree x={150} y={1300} s={0.8} f={f} id="jg_t1" fc="#f8a0c0" fc2="#c05080" /><FruitTree x={1380} y={1300} s={0.85} f={f} id="jg_t2" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Beams x={760} y={1000} f={f} dir={180} spread={170} n={14} o={0.12} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><path d="M-400 1460 C300 1380 1200 1380 1900 1460 L1900 2200 L-400 2200 Z" fill="#7aa04a" />
        {Array.from({length: 50}).map((_, i) => <circle key={i} cx={rnd(i * 3) * 1800 - 200} cy={1440 + rnd(i * 5) * 560} r={6 + rnd(i) * 6} fill={['#f2d050', '#ffffff', '#e87a8a', '#f0a0d0'][i % 4]} opacity={0.85} />)}</S>
        <Glow><Fig who="jesus" x={760} ground={1640} s={1.45} arms="open" expr="joy" seed={3} /></Glow>
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Grass x={100} y={2000} s={2.6} f={f} c="#4a6a2a" /><Grass x={1400} y={2010} s={2.4} f={f} c="#4a6a2a" seed={2} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={46} /></S></D>
      <Look3D lx={50} ly={50} kc="rgba(255,230,180,0.45)" vig={0.4} />
    </>;
  }},

  // ================= q32 why come as a baby =================
  trough_close: {frames: 240, amb: 'crickets', desc: 'Close shot inside a lamp-lit stable at night: baby Jesus wrapped in cloths lies in a wooden feeding trough full of hay, Mary kneeling beside Him, Joseph watching, an ox behind (Luke 2:7, the King of heaven\'s first bed)', render: (f) => {
    const cam: Cam = {from: 230, to: 270, push: [1.1, 1.2], rise: 20};
    return <>
      <D f={f} cam={cam} k={0.3} blur={4}><S><Stable f={f} id="tc_st" /></S></D>
      <D f={f} cam={cam} k={0.55} blur={2}><S><Ox x={1250} y={1280} s={1.0} f={f} flip /></S><Fig who="joseph" x={1100} ground={1420} s={1.0} arms="hold" expr="smile" flip seed={6} /></D>
      <D f={f} cam={cam} k={0.85}><S><Lamp x={260} y={1150} f={f} id="tc_l" r={460} /><defs>{rgrad('tc_bg', [[0, '#fff0c0', 0.7], [1, '#fff0c0', 0]])}</defs><circle cx={760} cy={1380} r={420} fill="url(#tc_bg)" />
        <Trough x={780} y={1500} s={1.5} baby f={f} /></S>
        <Fig who="mary" x={360} ground={1760} s={1.35} arms="hold" expr="smile" seed={1} tilt={10} />
      </D>
      <D f={f} cam={cam} k={1.4} blur={14}><S>{Array.from({length: 30}).map((_, i) => <path key={i} d={`M${rnd(i) * 1900 - 200} 2050 l${rnd(i * 3) * 60 - 30} -120`} stroke="#c8a860" strokeWidth={14} />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#ffe0a0" /></S></D>
      <Look3D lx={50} ly={60} kc="rgba(255,220,150,0.45)" night vig={0.6} />
    </>;
  }},
  bethlehem_inn: {frames: 240, amb: 'crickets', desc: 'A crowded Bethlehem street at night: Joseph knocks at a lit doorway and the innkeeper shakes his head, no room; Mary waits on a donkey (Luke 2:7, "no room for them in the inn")', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="bi_s" c={['#0e1430', '#1e2a5a', '#3a3a6a']} /><Stars f={f} n={120} maxY={900} /><Sun id="bi_star" x={1250} y={300} r={160} c="#fff8e0" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S>{Array.from({length: 8}).map((_, i) => <House key={i} id={`bi_h${i}`} x={-280 + i * 240} y={1180 + (i % 2) * 40} w={200} h={200 + (i % 3) * 50} c="#5a5070" c2="#3a344a" lit={i % 2 === 1} />)}</S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={700} y={700} width={800} height={760} fill="#8a7a6a" /><rect x={700} y={680} width={800} height={30} fill="#6a5a4a" />
        <rect x={920} y={1000} width={250} height={460} rx={10} fill="#ffcf7a" /><rect x={1300} y={820} width={120} height={120} fill="#ffd890" />
        <defs>{rgrad('bi_dg', [[0, '#ffcf7a', 0.6], [1, '#ffcf7a', 0]])}</defs><circle cx={1045} cy={1300} r={420} fill="url(#bi_dg)" />
        <rect x={-400} y={1460} width={WORLD + 800} height={800} fill="#3a344a" /></S>
        <Fig who="innkeeper" x={1045} ground={1470} s={1.1} arms="shrug" expr="skeptic" flip seed={3} tilt={Math.sin(f / 6) * 7} />
        <Fig who="joseph" x={690} ground={1620} s={1.25} arms="point" talk seed={1} />
        <S><Donkey x={330} y={1720} s={1.1} f={f} /></S>
        <Fig who="mary" x={320} ground={1560} s={0.95} arms="hold" expr="smile" seed={5} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><House id="bi_hn" x={-350} y={2100} w={500} h={600} c="#3a344a" c2="#2a2438" /></S></D>
      <Look3D lx={70} ly={60} kc="rgba(255,200,130,0.38)" night vig={0.6} warm={0.04} />
    </>;
  }},
  animals_trough: {frames: 240, amb: 'crickets', desc: 'In a lamp-lit stable an ox and a donkey eat hay from a rough wooden feeding trough, sheep lying nearby (a manger is an animal\'s feeding box)', render: (f) => {
    const cam: Cam = {from: 200, to: 300, push: [1.04, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={4}><S><Stable f={f} id="at2_st" /><Lamp x={1300} y={900} f={f} id="at2_l" r={420} /></S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <Ox x={430} y={1580} s={1.35} f={f} />
        <Trough x={850} y={1580} s={1.5} />
        <Donkey x={1200} y={1600} s={1.3} f={f} flip />
        <Sheep x={330} y={1790} s={0.9} f={f} /><Sheep x={1150} y={1800} s={0.85} f={f} seed={2} />
      </S></D>
      <D f={f} cam={cam} k={1.4} blur={14}><S>{Array.from({length: 30}).map((_, i) => <path key={i} d={`M${rnd(i) * 1900 - 200} 2050 l${rnd(i * 3) * 60 - 30} -120`} stroke="#c8a860" strokeWidth={14} />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#ffe0a0" /></S></D>
      <Look3D lx={85} ly={45} kc="rgba(255,200,130,0.42)" night vig={0.58} />
    </>;
  }},
  paul_writes: {frames: 240, amb: 'room', desc: 'Paul, an older man with a short beard, sits in a plain stone room writing a letter on a scroll while a Roman soldier stands guard by the door, light from a high window (Paul writing to the Philippians while in chains, Philippians 1:13)', render: (f) => {
    const cam: Cam = {from: 240, to: 290, push: [1.06, 1.15]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={4}><S><Stone id="pa_w" c="#a8907a" c2="#5a4a3e" /><rect x={300} y={400} width={200} height={160} fill="#fff0c8" /><Beams x={400} y={480} f={f} dir={150} spread={26} n={5} o={0.16} len={1800} /></S></D>
      <D f={f} cam={cam} k={0.6} blur={1}><Fig who="guard" x={1130} ground={1440} s={1.0} arms="down" expr="smile" flip seed={4} helmet /></D>
      <D f={f} cam={cam} k={0.88}><S><rect x={-400} y={1420} width={WORLD + 800} height={800} fill="#6e5440" />
        <g transform="translate(860 1380)"><rect x={-260} y={0} width={520} height={30} fill="#5a3a22" /><rect x={-230} y={30} width={24} height={300} fill="#4a3020" /><rect x={206} y={30} width={24} height={300} fill="#4a3020" />
          <rect x={-200} y={-40} width={360} height={40} fill="#f2e6c8" /><circle cx={-200} cy={-20} r={24} fill="#d8c8a0" /><circle cx={160} cy={-20} r={24} fill="#d8c8a0" />
          {Array.from({length: 2}).map((_, i) => <rect key={i} x={-170} y={-32 + i * 14} width={200 + i * 60} height={5} fill="#5a4030" opacity={0.6} />)}</g></S>
        <Fig who="paul" x={560} ground={1720} s={1.4} arms="point" expr="smile" seed={2} tilt={10} />
      </D>
      <D f={f} cam={cam} k={1.4} blur={14}><S><rect x={-300} y={1780} width={600} height={300} fill="#3a2414" /><path d="M1100 1800 Q1300 1700 1500 1820" stroke="#6a6a70" strokeWidth={22} fill="none" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={36} c="#fff0c8" /></S></D>
      <Look3D lx={25} ly={22} kc="rgba(255,236,190,0.4)" vig={0.58} />
    </>;
  }},
  jesus_washes: {frames: 240, amb: 'room', desc: 'In a lamp-lit upper room Jesus kneels like a servant with a basin of water and a towel, washing Peter\'s feet, the other disciples watching amazed (John 13; "taking the form of a bondservant")', render: (f) => {
    const cam: Cam = {from: 230, to: 280, push: [1.05, 1.15]};
    const splash = Math.sin(f / 5) * 4;
    return <>
      <D f={f} cam={cam} k={0.3} blur={4}><S><defs>{grad('jw_w', [[0, '#3a281c'], [1, '#5a3e2a']])}</defs><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="url(#jw_w)" />
        <rect x={-400} y={1250} width={WORLD + 800} height={900} fill="#6e4c32" /><Torch x={180} y={950} f={f} id="jw_t1" /><Torch x={1350} y={950} f={f + 30} id="jw_t2" /></S></D>
      <D f={f} cam={cam} k={0.6} blur={2}><Fig who="andrew" x={1150} ground={1420} s={0.9} arms="down" expr="wow" flip seed={6} /><Fig who="thomas" x={1380} ground={1430} s={0.9} arms="shrug" expr="wow" flip seed={7} /></D>
      <D f={f} cam={cam} k={0.88}><S><rect x={-400} y={1560} width={WORLD + 800} height={700} fill="#7a5a3e" /></S>
        <Fig who="peter" x={980} ground={1640} s={1.3} arms="open" expr="wow" flip seed={5} />
        <Glow c="rgba(255,236,200,0.6)"><Fig who="jesus" x={560} ground={1780} s={1.1} arms="point" expr="smile" seed={3} tilt={14} /></Glow>
        <S><ellipse cx={840} cy={1720} rx={150} ry={46} fill="#8a6a4a" stroke="#3a2414" strokeWidth={6} /><ellipse cx={840} cy={1712} rx={128} ry={32} fill="#7ab0c8" />
          <path d={`M780 ${1706 + splash} q30 -10 60 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} /><path d="M600 1600 Q640 1700 620 1760" stroke="#f4ecd8" strokeWidth={30} fill="none" strokeLinecap="round" /></S>
      </D>
      <D f={f} cam={cam} k={1.4} blur={14}><S><rect x={1100} y={1800} width={700} height={300} rx={20} fill="#3a2414" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#ffd8a0" /></S></D>
      <Look3D lx={40} ly={50} kc="rgba(255,200,130,0.4)" night vig={0.58} />
    </>;
  }},
  carpenter_shop: {frames: 240, amb: 'room', desc: 'Sunlit carpenter\'s workshop in Nazareth: the grown Jesus in a work tunic planes a wooden beam at his bench, wood shavings flying, tools on the wall (Mark 6:3, "the carpenter"; a real human life)', render: (f) => {
    const cam: Cam = {from: 220, to: 290, push: [1.04, 1.13]};
    const pl = Math.sin(f / 8) * 60;
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><defs>{grad('cs_w', [[0, '#c8a070'], [1, '#8a6440']])}</defs><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="url(#cs_w)" />
        {Array.from({length: 9}).map((_, i) => <rect key={i} x={-300 + i * 220} y={-200} width={14} height={1500} fill="#6a4a2a" opacity={0.4} />)}
        <rect x={1050} y={300} width={360} height={420} fill="#fff4d0" /><Beams x={1230} y={500} f={f} dir={-140} spread={36} n={6} o={0.18} len={2000} />
        <path d="M100 500 L160 700 M300 480 L300 700 M420 520 Q470 600 420 700" stroke="#5a3a22" strokeWidth={14} strokeLinecap="round" /><rect x={60} y={480} width={480} height={16} fill="#5a3a22" /></S></D>
      <D f={f} cam={cam} k={0.88}><S>
        <rect x={-400} y={1500} width={WORLD + 800} height={700} fill="#9a7a50" />
        <rect x={500} y={1320} width={900} height={50} fill="#7a5030" /><rect x={540} y={1370} width={40} height={260} fill="#5a3a22" /><rect x={1320} y={1370} width={40} height={260} fill="#5a3a22" />
        <rect x={560} y={1270} width={820} height={52} fill="#c8955a" stroke="#6a4628" strokeWidth={4} />
        <rect x={860 + pl} y={1226} width={120} height={46} rx={8} fill="#6a4628" />
        {Array.from({length: 12}).map((_, i) => { const p = ((f * 2 + i * 20) % 120) / 120; return <path key={i} d={`M${980 + pl + p * 160} ${1240 - Math.sin(p * Math.PI) * 120 + i * 3} q10 -14 22 0`} stroke="#f0d098" strokeWidth={5} fill="none" opacity={1 - p} />; })}
        {Array.from({length: 18}).map((_, i) => <path key={i} d={`M${rnd(i) * 1600 - 100} ${1520 + rnd(i * 3) * 400} q14 -16 28 0`} stroke="#f0d098" strokeWidth={6} fill="none" />)}</S>
        <Fig who="jesus_work" x={560} ground={1720} s={1.4} arms="point" expr="smile" seed={3} tilt={8} />
      </D>
      <D f={f} cam={cam} k={1.4} blur={14}><S><rect x={1150} y={1760} width={600} height={340} fill="#6a4628" /><rect x={-300} y={1850} width={400} height={200} fill="#c8955a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={50} c="#fff0c8" /></S></D>
      <Look3D lx={85} ly={22} kc="rgba(255,236,190,0.4)" />
    </>;
  }},
  jesus_heals: {frames: 240, amb: 'crowd', desc: 'In a village street Jesus kneels beside a weak, tired man sitting on the ground and gently lifts him by the hand, the man looking up with hope (Jesus sympathizes with our weaknesses, Hebrews 4:15)', render: (f) => {
    const cam: Cam = {from: 220, to: 280, push: [1.05, 1.14]};
    const lift = interpolate(f, [60, 200], [0, 1], clamp);
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="jh_s" c={['#6a90d0', '#f0c8a0', '#fff0d0']} /><Sun id="jh_sun" x={1200} y={900} r={600} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S>{Array.from({length: 7}).map((_, i) => <House key={i} id={`jh_h${i}`} x={-250 + i * 270} y={1250 + (i % 2) * 20} w={230} h={300 + (i % 3) * 60} />)}<Fog id="jh_f" y={1250} c="#ffe8c8" o={0.45} /></S></D>
      <D f={f} cam={cam} k={0.6} blur={1}><Fig who="elder" x={1300} ground={1420} s={0.85} arms="down" expr="wow" flip seed={6} /><Fig who="fam4" x={160} ground={1420} s={0.8} arms="hold" expr="smile" seed={8} /></D>
      <D f={f} cam={cam} k={0.88}><S><rect x={-400} y={1540} width={WORLD + 800} height={700} fill="#b89a6a" /></S>
        <Fig who="weakman" x={940} ground={1780 - lift * 60} s={1.25} arms={lift > 0.5 ? 'open' : 'down'} expr={lift > 0.5 ? 'joy' : 'sleep'} flip seed={2} tilt={-10 + lift * 10} />
        <Glow c="rgba(255,236,200,0.6)"><Fig who="jesus" x={540} ground={1760} s={1.35} arms="point" expr="smile" seed={3} tilt={10} /></Glow>
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Boulder id="jh_b" x={1450} y={2020} w={520} h={300} c="#9a846a" c2="#4a3c2e" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={34} /></S></D>
      <Look3D lx={80} ly={45} />
    </>;
  }},
  jesus_desert: {frames: 240, amb: 'wind', desc: 'Jesus alone in the harsh Judean wilderness at dusk, sitting tired on a rock among bare hills, hands folded in prayer, wind blowing dust (Matthew 4, Jesus tempted in the wilderness, yet without sin; no devil shown)', render: (f) => {
    const cam: Cam = {from: 200, to: 250, push: [1.02, 1.14], rise: 20};
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="jd2_s" c={['#3a2a4a', '#a85a4a', '#e89a5a', '#f8c88a']} /><Sun id="jd2_sun" x={300} y={1080} r={600} c="#ffc890" /></S></D>
      <D f={f} cam={cam} k={0.25} blur={4}><S><Ridge id="jd2_r" y={1150} amp={260} seed={63} c="#7a4a40" c2="#a86a50" /><Fog id="jd2_f" y={1130} c="#f0a878" o={0.45} /></S></D>
      <D f={f} cam={cam} k={0.5}><S><Peak id="jd2_p" x={1200} y={1400} w={600} h={420} c="#8a5a40" c2="#5a3a2a" lit="#ffb07a" /></S></D>
      <D f={f} cam={cam} k={0.85}><S><path d="M-400 1520 C300 1480 1200 1500 1900 1540 L1900 2200 L-400 2200 Z" fill="#a87a52" />
        {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={rnd(i) * 1900 - 200} cy={1540 + rnd(i * 3) * 600} rx={10 + rnd(i) * 20} ry={5} fill="#6a4a30" opacity={0.4} />)}
        <Boulder id="jd2_rk" x={720} y={1690} w={420} h={170} c="#9a7a5a" c2="#5a4430" /></S>
        <Fig who="jesus" x={720} ground={1560} s={1.3} arms="hold" expr="sleep" seed={3} tilt={6} />
      </D>
      <D f={f} cam={cam} k={0.7}><S>{Array.from({length: 40}).map((_, i) => { const x = (rnd(i) * 2000 + f * (5 + rnd(i * 3) * 5)) % 2200 - 300, y = 1200 + rnd(i * 7) * 700; return <ellipse key={i} cx={x} cy={y} rx={30} ry={3} fill="#e8c090" opacity={0.35} />; })}</S></D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Boulder id="jd2_b" x={1400} y={2030} w={620} h={360} c="#7a5a40" c2="#3a2a20" /><Grass x={80} y={2000} s={2.2} f={f} c="#6a5a2a" /></S></D>
      <Look3D lx={20} ly={55} kc="rgba(255,180,120,0.38)" vig={0.6} warm={0.06} />
    </>;
  }},
  jesus_near: {frames: 240, amb: 'birds', desc: 'A young man of today sits on a park bench at sunset looking down, and Jesus sits beside him with a hand on his shoulder; the young man looks up and smiles (God came small to come close)', render: (f) => {
    const cam: Cam = {from: 220, to: 260, push: [1.06, 1.16]};
    const look = f > 110;
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="jn_s" c={['#4a5aa0', '#d890a0', '#ffc890', '#ffe8c0']} /><Sun id="jn_sun" x={760} y={1100} r={700} /></S></D>
      <D f={f} cam={cam} k={0.25} blur={4}><S>{Array.from({length: 9}).map((_, i) => <rect key={i} x={-300 + i * 220} y={900 - (i % 3) * 120} width={150} height={500 + (i % 3) * 120} fill="#7a6a8a" opacity={0.55} />)}<Fog id="jn_f" y={1250} c="#ffd8c0" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.5}><S><Tree id="jn_t" x={1300} y={1350} s={1.1} f={f} c="#7a9a4a" c2="#3a5a2a" /><Beams x={760} y={1100} f={f} dir={180} spread={160} n={12} o={0.08} /></S></D>
      <D f={f} cam={cam} k={0.88}><S><rect x={-400} y={1560} width={WORLD + 800} height={700} fill="#6a8a4a" />
        <rect x={300} y={1500} width={900} height={36} rx={8} fill="#8a5a34" /><rect x={300} y={1420} width={900} height={26} rx={8} fill="#8a5a34" />
        <rect x={360} y={1530} width={26} height={160} fill="#3a3a40" /><rect x={1110} y={1530} width={26} height={160} fill="#3a3a40" /></S>
        <Fig who="sam" x={560} ground={1700} s={1.3} arms="hold" expr={look ? 'joy' : 'sleep'} seed={2} tilt={look ? -6 : 14} />
        <Glow c="rgba(255,236,200,0.55)"><Fig who="jesus" x={930} ground={1700} s={1.35} arms="point" expr="smile" flip seed={3} tilt={-8} /></Glow>
      </D>
      <D f={f} cam={cam} k={1.35} blur={13}><S><Grass x={80} y={2000} s={2.6} f={f} c="#3a5a2a" /><Grass x={1420} y={2010} s={2.4} f={f} c="#3a5a2a" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} /></S></D>
      <Look3D lx={50} ly={55} kc="rgba(255,220,170,0.42)" vig={0.5} />
    </>;
  }},
};
