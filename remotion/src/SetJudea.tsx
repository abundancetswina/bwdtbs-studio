import React from 'react';
import {interpolate} from 'remotion';
import {D, S, SkyG, Sun, Ridge, Fog, Dust, Fig, walk, Look3D, Cam, grad} from './Kit';
import {LOOKS, Palm, Olive, WORLD, H} from './Scenes';

// Judea town kit (7 Dec 2026, "3D town" look): sunlit flat-roof plaster houses drawn as boxes
// (lit front, shaded side, pale roof, parapet), teal roof beams and shutters, cast shadows on the road.
// Sun from the upper left, so side faces and shadows fall to the right.

Object.assign(LOOKS, {
  ruler: {tunic: '#8a1e2e', trim: '#e0b030', belt: '#e0b030', circlet: true, skin: '#c99067', hair: '#2a1a10'},
  james: {tunic: '#2e7a78', skirt: '#2e7a78', toga: '#e8dcc0', skin: '#b07a50', beard: '#1e1410', headcloth: '#efe3c8', band: '#2e7a78'},
  john_y: {tunic: '#e8dcc0', skirt: '#d0582a', skin: '#c08a5e', hair: '#4a2a18'},
  mother: {tunic: '#e0a020', dress: '#e0a020', skin: '#a8744e', headcloth: '#2e8a80', band: '#2e8a80', belt: '#8a4a1a'},
  elder_w: {tunic: '#e8dcc0', skirt: '#3f6aa0', skin: '#c99067', beard: '#e8e4f0', brows: '#e8e4f0', headcloth: '#f4ecd8', band: '#3f6aa0'},
  peter_r: {tunic: '#d0582a', skirt: '#6a4a30', skin: '#a8744e', beard: '#8a8a90', brows: '#6a6a70', headcloth: '#c8a060', band: '#8a6a3a'},
});

export const HouseBox: React.FC<{x: number; y: number; w: number; h: number; d?: number; c?: string; id: string; door?: boolean; win?: number; beams?: boolean; shadow?: number}> =
  ({x, y, w, h, d = 70, c = '#ecdcb8', id, door = true, win = 1, beams = true, shadow = 1}) => {
  const top = y - h, rise = d * 0.45;
  return <g>
    <defs>{grad(id + 'f', [[0, '#fff2d6'], [0.7, c], [1, '#d8bf94']])}{grad(id + 's', [[0, '#b0906a'], [1, '#8a6c4c']])}</defs>
    {shadow > 0 && <path d={`M${x + w} ${y} L${x + w + d} ${y - rise} L${x + w + d + 150 * shadow} ${y + 10} L${x + w + 70 * shadow} ${y + 40} Z`} fill="#4a2e1c" opacity={0.34} />}
    {shadow < 0 && <path d={`M${x} ${y} L${x + w} ${y} L${x + w - 260 * shadow} ${y + 90} L${x - 260 * shadow * 0.2} ${y + 110} Z`} fill="#4a2e1c" opacity={0.3} />}
    <path d={`M${x + w} ${top} L${x + w + d} ${top - rise} L${x + w + d} ${y - rise} L${x + w} ${y} Z`} fill={`url(#${id}s)`} stroke="#6a5038" strokeWidth={3} />
    <path d={`M${x} ${top} L${x + d} ${top - rise} L${x + w + d} ${top - rise} L${x + w} ${top} Z`} fill="#f8eed8" stroke="#8a7050" strokeWidth={3} />
    <rect x={x} y={top} width={w} height={h} fill={`url(#${id}f)`} stroke="#8a7050" strokeWidth={3} />
    <rect x={x - 6} y={top - 16} width={w + 12} height={18} fill="#f4e6c8" stroke="#8a7050" strokeWidth={3} />
    {beams && Array.from({length: Math.max(2, Math.floor(w / 70))}).map((_, i) => <rect key={i} x={x + 24 + i * 70} y={top + 14} width={16} height={34} fill="#2a7a7a" stroke="#1a4a4a" strokeWidth={2} />)}
    {door && <><path d={`M${x + w * 0.3} ${y - h * 0.58} L${x + w * 0.7} ${y - h * 0.58} L${x + w * 0.76} ${y - h * 0.46} L${x + w * 0.24} ${y - h * 0.46} Z`} fill="#2e8a80" stroke="#1a4a4a" strokeWidth={3} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x + w * (0.26 + k * 0.16)} ${y - h * 0.46} l${w * 0.08} 0`} stroke="#f4ecd8" strokeWidth={6} />)}<path d={`M${x + w * 0.26} ${y - h * 0.44} L${x + w * 0.74} ${y - h * 0.44} L${x + w * 0.8} ${y - h * 0.3} L${x + w * 0.32} ${y - h * 0.3} Z`} fill="#4a2e1c" opacity={0.18} /><path d={`M${x + w * 0.38} ${y} L${x + w * 0.38} ${y - h * 0.42} Q${x + w * 0.5} ${y - h * 0.55} ${x + w * 0.62} ${y - h * 0.42} L${x + w * 0.62} ${y} Z`} fill="#5a3a22" stroke="#3a2414" strokeWidth={4} />
      <rect x={x + w * 0.38 - 8} y={y - 10} width={w * 0.24 + 16} height={10} fill="#d8c8a8" /></>}
    {Array.from({length: win}).map((_, i) => { const wx = x + (win === 1 ? w * 0.72 : w * (0.16 + i * 0.6)); return <g key={i}>
      <rect x={wx} y={top + h * 0.3} width={w * 0.16} height={h * 0.18} fill="#3a2a22" stroke="#6a5038" strokeWidth={3} />
      <rect x={wx - w * 0.06} y={top + h * 0.3} width={w * 0.06} height={h * 0.18} fill="#2e8a80" stroke="#1a4a4a" strokeWidth={2} /></g>; })}
  </g>;
};

export const SCENES_J: Record<string, {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode}> = {
  v3_road_test: {frames: 240, amb: 'crowd', desc: 'TEST (7 Dec 2026, new robes + Judea town look): a sunny village street in Judea, flat-roof plaster houses with teal roof beams casting shadows; a rich young ruler in a wine-red robe with a gold circlet pleads with open hands before Jesus, while Peter, James and John watch and a mother with her child looks on', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.02, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.05}><S><SkyG id="jt_sk" c={['#3a7ad8', '#8ec0f0', '#e8f4ff']} /><Sun id="jt_su" x={150} y={320} r={420} /></S></D>
      <D f={f} cam={cam} k={0.25} blur={2}><S><Ridge id="jt_r" y={1060} amp={120} seed={14} c="#c8b48a" c2="#e8dcc0" /><Olive x={1250} y={1060} s={0.7} /><Fog id="jt_f" y={1050} c="#fff8ea" o={0.45} /></S></D>
      <D f={f} cam={cam} k={0.5}><S>
        <rect x={-400} y={1150} width={WORLD + 800} height={900} fill="#e0c89a" />
        <HouseBox id="jt_h1" x={-120} y={1180} w={360} h={330} d={80} />
        <HouseBox id="jt_h2" x={330} y={1160} w={300} h={260} d={70} c="#e8d4aa" win={0} />
        <HouseBox id="jt_h3" x={760} y={1170} w={420} h={380} d={90} win={2} door={false} />
        <HouseBox id="jt_h4" x={1260} y={1180} w={300} h={300} d={70} c="#e4cea0" />
        <Palm x={690} y={1170} s={1.0} f={f} />
      </S>
        <Fig who="mother" x={1040} ground={1240} s={0.62} arms="hold" expr="wow" seed={7} flip />
        <Fig who="child" x={1120} ground={1250} s={0.4} arms="point" expr="wow" seed={8} flip />
      </D>
      <D f={f} cam={cam} k={0.72}><S><path d="M-400 1500 C 300 1420 1000 1400 1900 1440 L1900 2200 L-400 2200 Z" fill="#e4c890" />
        {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={-100 + i * 330} cy={1560 + (i % 2) * 60} rx={40} ry={10} fill="#c8aa78" opacity={0.6} />)}</S>
        <Fig who="peter_r" x={340} ground={1460} s={0.78} arms="hold" expr="wow" seed={3} />
        <Fig who="james" x={520} ground={1450} s={0.78} arms="down" expr="smile" seed={4} />
        <Fig who="john_y" x={690} ground={1470} s={0.74} arms="hold" expr="smile" seed={5} />
      </D>
      <D f={f} cam={cam} k={0.92}>
        <Fig who="jesus" x={560} ground={1760} s={1.15} arms="open" talk seed={1} />
        <Fig who="ruler" x={980} ground={1780} s={1.15} arms="hold" expr="wow" seed={5} flip />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={15} ly={18} kc="rgba(255,236,190,0.45)" warm={0.07} vig={0.42} />
    </>;
  }},
  v3_sunset_walkaway: {frames: 240, amb: 'wind', desc: 'TEST (7 Dec 2026, new look): late afternoon in a Judean village street, long golden light; the rich young ruler walks away down the road, head bowed and sad, while Jesus watches him go with love and the disciples stand behind', render: (f) => {
    const cam: Cam = {from: 300, to: 200, push: [1.08, 1.0]};
    return <>
      <D f={f} cam={cam} k={0.05}><S><SkyG id="sw_sk" c={['#4a5aa8', '#e89a78', '#ffd8a0']} /><Sun id="sw_su" x={1250} y={820} r={520} c="#ffd8a0" /></S></D>
      <D f={f} cam={cam} k={0.25} blur={2}><S><Ridge id="sw_r" y={1080} amp={110} seed={22} c="#a8806a" c2="#d8a888" /><Fog id="sw_f" y={1070} c="#ffe0c0" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.5}><S>
        <rect x={-400} y={1150} width={WORLD + 800} height={900} fill="#d8a878" />
        <HouseBox id="sw_h1" x={-200} y={1200} w={420} h={400} d={90} c="#e8c8a0" shadow={-1} />
        <HouseBox id="sw_h2" x={1180} y={1180} w={340} h={320} d={70} c="#e8c8a0" win={0} shadow={-1} />
        <Olive x={980} y={1170} s={0.9} />
        <path d="M300 2200 L640 1150 L860 1150 L1400 2200 Z" fill="#ecc090" opacity={0.6} />
      </S>
        <Fig who="ruler" x={walk(f, 760, 820)} ground={interpolate(f, [0, 240], [1300, 1250])} s={interpolate(f, [0, 240], [0.62, 0.52])} arms="down" expr="sleep" seed={2} tilt={10} />
      </D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="peter_r" x={1100} ground={1690} s={0.95} arms="hold" expr="wow" seed={3} flip />
        <Fig who="john_y" x={1280} ground={1710} s={0.9} arms="down" expr="sleep" seed={5} flip />
        <Fig who="jesus" x={430} ground={1760} s={1.2} arms="down" expr="smile" seed={1} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#ffe0b0" /></S></D>
      <Look3D lx={85} ly={45} kc="rgba(255,190,130,0.5)" warm={0.1} vig={0.5} />
    </>;
  }},
  v3_cast_lineup: {frames: 240, amb: 'room', desc: 'TEST: the cast in the new robes style, side by side', render: (f) => {
    const cam: Cam = {from: 250, to: 250};
    const who = ['ruler', 'jesus', 'peter_r', 'james', 'john_y', 'mother', 'child', 'elder_w'];
    return <>
      <D f={f} cam={cam} k={0.3}><S><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="#efe3c8" /><rect x={-400} y={1420} width={WORLD + 800} height={800} fill="#d8c8a0" /></S></D>
      <D f={f} cam={cam} k={1}>{who.slice(0, 4).map((w, i) => <Fig key={w} who={w} x={400 + i * 235} ground={1000} s={0.72} arms="down" expr="smile" seed={i} />)}
        {who.slice(4).map((w, i) => <Fig key={w} who={w} x={400 + i * 235} ground={1440} s={w === 'child' ? 0.5 : 0.72} arms="down" expr="smile" seed={i + 4} />)}</D>
    </>;
  }},
};
