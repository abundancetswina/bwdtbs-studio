import React from 'react';
import {interpolate} from 'remotion';
import {D, S, SkyG, Sun, Ridge, Field, Fog, Beams, Dust, Tree, Boulder, Grass, House, Temple, Torch, Fig, walk, Look3D, Cam, grad, rgrad} from './Kit';
import {LOOKS, Stars, Sheep, Shelves, Column, Palm, Olive, WORLD, H, rnd, clamp} from './Scenes';
import {Ox, Donkey, Trough, Pot, Stable, Bird} from './Scenes4';
import {Night, Interior, LampGlow, Desk, Quill, Street} from './Scenes5';
import {crowd} from './Scenes3';

// New scenes for q39-q41 (2 Dec 2026), drawn per script line in the original Season 1/2 look.
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};

Object.assign(LOOKS, {
  martha: {tunic: '#8a4a6a', dress: '#8a4a6a', skin: '#a8744e', headcloth: '#efe3c8', band: '#3f6a5a'},
  magi1: {tunic: '#5a2a7a', toga: '#e0b040', skin: '#6e4630', beard: '#1e1410', shortBeard: true, headcloth: '#e0b040', band: '#b8322f'},
  magi2: {tunic: '#1f6a6a', toga: '#c0532e', skin: '#c99067', beard: '#e8e2d6', brows: '#e8e2d6', headcloth: '#f4ecd8', band: '#1f6a6a'},
  magi3: {tunic: '#b8322f', toga: '#3f5a8a', skin: '#8a5a3c', hair: '#1e1410', headcloth: '#3f5a8a', band: '#e0b040'},
  augustus: {tunic: '#f4ecd8', toga: '#7a2a5a', skin: '#e0b48a', hair: '#8a6a4a'},
  micah: {tunic: '#6a5a3a', toga: '#a8946a', skin: '#b07a50', beard: '#d8d2c8', brows: '#d8d2c8', headcloth: '#d9c9a0', band: '#5a3a2a', staff: true},
  young_david: {tunic: '#b8622e', skin: '#c08a5e', hair: '#b5602c', staff: true},
  baker: {tunic: '#c08a3a', dress: '#c08a3a', skin: '#8a5a3c', headcloth: '#f4ecd8', band: '#7a3a3a'},
  peter2: {tunic: '#3f6aa0', toga: '#d9c9a0', skin: '#a8744e', hair: '#2a1a10', beard: '#2a1a10', shortBeard: true},
  monk: {tunic: '#6a4a2e', skin: '#e0b48a', hair: '#8a6a4a'},
  old_witness: {tunic: '#6a7a5a', toga: '#c9b490', skin: '#9a6a44', beard: '#e8e2d6', brows: '#e8e2d6', headcloth: '#e8dcc0', band: '#5a4a7a'},
  john: {tunic: '#e8dcc0', toga: '#3f6a8a', skin: '#b07a50', hair: '#3a2618'},
  young_listener: {tunic: '#c0532e', skin: '#a8744e', hair: '#2a1a10'},
});

// ---------- props ----------
const Camel: React.FC<{x: number; y: number; s?: number; f: number; flip?: boolean; c?: string; rug?: string}> = ({x, y, s = 1, f, flip, c = '#c8965a', rug = '#b8322f'}) => {
  const st = Math.sin(f / 7) * 8;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-80, -45, 55, 90].map((lx, i) => <rect key={i} x={lx + (i % 2 ? st : -st) * 0.4} y={-120} width={20} height={150} rx={8} fill="#8a6440" />)}
    <ellipse cx={0} cy={-150} rx={140} ry={70} fill={c} />
    <ellipse cx={-10} cy={-215} rx={70} ry={55} fill={c} />
    <path d="M-60 -200 L50 -200 L40 -140 L-50 -140 Z" fill={rug} /><path d="M-60 -200 L50 -200" stroke="#e0b040" strokeWidth={8} />
    <path d="M120 -170 C170 -200 170 -290 200 -320" stroke={c} strokeWidth={46} fill="none" strokeLinecap="round" />
    <ellipse cx={225} cy={-322} rx={48} ry={26} fill={c} /><circle cx={225} cy={-332} r={6} fill="#141016" />
  </g>;
};
const StarBig: React.FC<{x: number; y: number; f: number; id: string; s?: number}> = ({x, y, f, id, s = 1}) => <>
  <defs>{rgrad(id, [[0, '#fffbe8', 0.95], [0.25, '#fff0b0', 0.45], [1, '#fff0b0', 0]])}</defs>
  <circle cx={x} cy={y} r={260 * s * (1 + Math.sin(f / 6) * 0.04)} fill={`url(#${id})`} />
  <path d={`M${x} ${y - 90 * s} L${x + 14 * s} ${y - 14 * s} L${x + 90 * s} ${y} L${x + 14 * s} ${y + 14 * s} L${x} ${y + 120 * s} L${x - 14 * s} ${y + 14 * s} L${x - 90 * s} ${y} L${x - 14 * s} ${y - 14 * s} Z`} fill="#fffbe8" />
</>;
const Scroll: React.FC<{x: number; y: number; w?: number; seal?: boolean}> = ({x, y, w = 260, seal}) => <g>
  <rect x={x} y={y} width={w} height={150} rx={6} fill="#f1e6cc" />
  {Array.from({length: 5}).map((_, i) => <path key={i} d={`M${x + 24} ${y + 28 + i * 22} L${x + w - 30 - (i % 2) * 40} ${y + 28 + i * 22}`} stroke="#5a4028" strokeWidth={3} />)}
  <rect x={x - 16} y={y - 8} width={22} height={166} rx={10} fill="#a8743e" /><rect x={x + w - 6} y={y - 8} width={22} height={166} rx={10} fill="#a8743e" />
  {seal && <circle cx={x + w - 50} cy={y + 120} r={22} fill="#b8322f" />}
</g>;
const Bars: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => <g>
  {Array.from({length: Math.floor(w / 70)}).map((_, i) => <rect key={i} x={x + i * 70} y={y} width={16} height={h} fill="#2a2228" />)}
  <rect x={x - 10} y={y} width={w + 20} height={20} fill="#2a2228" /><rect x={x - 10} y={y + h - 20} width={w + 20} height={20} fill="#2a2228" />
</g>;
const Loaf: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={60} ry={26} fill="#c88a3e" /><ellipse cx={-6} cy={-8} rx={44} ry={14} fill="#e0a85a" />
  <path d="M-30 -6 L-20 6 M-4 -10 L6 4 M20 -8 L30 4" stroke="#8a5a26" strokeWidth={4} /></g>;
const Halo: React.FC<{x: number; y: number; r: number; f: number; id: string; o?: number}> = ({x, y, r, f, id, o = 0.55}) => <>
  <defs>{rgrad(id, [[0, '#fff6d8', o], [0.5, '#ffe8a8', o * 0.4], [1, '#ffe8a8', 0]])}</defs>
  <circle cx={x} cy={y} r={r * (1 + Math.sin(f / 10) * 0.03)} fill={`url(#${id})`} />
</>;
const Candle: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => <g>
  <rect x={x - 6} y={y} width={12} height={40} fill="#f4ecd8" />
  <ellipse cx={x} cy={y - 10 + Math.sin(f / 3 + x) * 2} rx={7} ry={14} fill="#ffc870" /><circle cx={x} cy={y - 6} r={30} fill="#ffc870" opacity={0.18} />
</g>;
const Hills = (id: string, c = ['#c8a878', '#e0c8a0']) => <Ridge id={id} y={1100} amp={170} seed={id.length * 7} c={c[0]} c2={c[1]} />;

export const SCENES6: Record<string, Sc> = {
  // ================= q39 Did Jesus really rise? =================
  crowd_sees_risen: {frames: 240, amb: 'crowd', desc: 'A green hillside in Galilee at morning: a large crowd of men, women and children stand amazed, some pointing and raising their hands, as the risen Jesus stands on a rise above them in soft light (1 Corinthians 15:6, seen by over 500 at once)', render: (f) => {
    const cam: Cam = {from: 160, to: 300, push: [1.0, 1.1]};
    const ppl = crowd(21, 1430, 3, 0.5);
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="cs_s" c={['#7aa0d8', '#cfe0e8', '#fff0cc']} /><Sun id="cs_sun" x={1000} y={600} r={520} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="cs_r" y={1080} amp={150} seed={44} c="#7a9a6a" c2="#b8c890" /><rect x={-400} y={1150} width={WORLD + 800} height={80} fill="#5a8ab0" opacity={0.7} /><Fog id="cs_f" y={1100} c="#f6faf0" o={0.55} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><path d="M600 1250 C760 1000 1240 1000 1400 1250 Z" fill="#8ab060" /><Halo x={1000} y={1000} r={420} f={f} id="cs_h" /><Beams x={1000} y={600} f={f} dir={-90} spread={50} o={0.16} /></S>
        <Fig who="jesus" x={1000} ground={1180} s={0.85} arms="open" expr="joy" seed={1} />
      </D>
      <D f={f} cam={cam} k={0.85}><S><Field id="cs_g" y={1300} c="#8ab05a" c2="#5a7a3a" spots="#f2d060" /></S>
        {ppl.map((p) => <Fig key={p.seed} who={p.who} x={p.x} ground={p.g} s={p.s} arms={p.seed % 3 === 0 ? 'up' : p.seed % 3 === 1 ? 'point' : 'hold'} expr={p.seed % 2 ? 'wow' : 'joy'} seed={p.seed} flip={p.x > 1000} />)}
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#5a7a32" /><Grass x={1450} y={2000} s={2.2} f={f} c="#4a6a2a" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={65} ly={32} />
    </>;
  }},
  paul_writes_corinth: {frames: 240, amb: 'room', desc: 'Around AD 55: Paul, bearded, writes a letter by lamplight at a wooden desk; through the window a harbour town and ships at dusk (Paul writes to the church in Corinth, Greece)', render: (f) => {
    const cam: Cam = {from: 240, to: 180, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="pw" c={['#4a3a3a', '#6a5040', '#3a2a22']} win="none" />
        <rect x={900} y={420} width={420} height={420} rx={20} fill="#e8a070" /><rect x={900} y={700} width={420} height={140} fill="#3a6a8a" />
        {[0, 1, 2].map((i) => <g key={i}><path d={`M${960 + i * 120} ${760 + Math.sin(f / 15 + i) * 4} l70 0 l-12 26 l-46 0 Z`} fill="#3a2414" /><path d={`M${995 + i * 120} ${760} l0 -60 l30 50 Z`} fill="#f4ecd8" /></g>)}
        <rect x={900} y={420} width={420} height={420} rx={20} fill="none" stroke="#2a1a10" strokeWidth={22} /><rect x={1100} y={420} width={16} height={420} fill="#2a1a10" />
        <Shelves x={60} y={460} w={380} h={700} /><LampGlow x={760} y={1180} f={f} id="pw_g" r={760} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="paul" x={640} ground={1620} s={1.3} arms="hold" expr="talk" seed={3} />
        <S><Desk f={f} x={300} y={1400} w={820} /><Quill f={f} x={640} y={1370} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={1100} y={1760} width={700} height={300} rx={30} fill="#1e1820" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={24} c="#ffd8a0" /></S></D>
      <Look3D lx={60} ly={58} kc="rgba(255,190,110,0.42)" vig={0.58} />
    </>;
  }},
  old_witness_tells: {frames: 240, amb: 'birds', desc: 'A village courtyard under a fig tree: an old grey-bearded man points to the hills and tells eagerly what he saw, while young listeners lean in, amazed (most of the 500 witnesses were still alive: go ask them)', render: (f) => {
    const cam: Cam = {from: 280, to: 200, push: [1.02, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="ow_s" c={['#8ab0e0', '#e8e0c0', '#fff0d0']} /><Sun id="ow_sun" x={300} y={700} r={480} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>{Hills('ow_r', ['#a8a070', '#d8c8a0'])}<Fog id="ow_f" y={1080} c="#fff4e0" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.65}><S>{[0, 1, 2].map((i) => <House key={i} id={`ow_h${i}`} x={-200 + i * 620} y={1280} w={460} h={460} c="#dcc49a" c2="#ac8c62" />)}<rect x={-400} y={1270} width={WORLD + 800} height={900} fill="#c8aa7a" /><Tree id="ow_t" x={1250} y={1300} s={1.4} f={f} c="#6a8a4a" c2="#3a5a2a" /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="old_witness" x={1000} ground={1660} s={1.3} arms="point" talk seed={2} flip />
        <Fig who="young_listener" x={420} ground={1640} s={1.0} arms="hold" expr="wow" seed={4} />
        <Fig who="villwoman" x={640} ground={1700} s={1.05} arms="down" expr="joy" seed={7} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Pot x={120} y={2000} s={2.2} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} /></S></D>
      <Look3D lx={30} ly={38} />
    </>;
  }},
  locked_room: {frames: 240, amb: 'room', desc: 'Night in a dim upper room in Jerusalem: the frightened disciples huddle together by one small lamp, the wooden door barred shut, one peering anxiously at the door (John 20:19, doors shut for fear)', render: (f) => {
    const cam: Cam = {from: 180, to: 260, push: [1.06, 1.16]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={2}><S><Interior id="lr" c={['#1e1a26', '#2e2834', '#1a141c']} win="night" />
        <rect x={160} y={620} width={300} height={680} fill="#4a3020" /><rect x={130} y={880} width={360} height={40} fill="#2a1a10" />
        {[0, 1, 2].map((i) => <rect key={i} x={180 + i * 95} y={640} width={14} height={640} fill="#2a1a10" />)}
        <LampGlow x={820} y={1350} f={f} id="lr_g" r={620} o={0.45} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="peter" x={620} ground={1640} s={1.15} arms="hold" expr="sleep" seed={1} dim={0.2} />
        <Fig who="andrew" x={880} ground={1620} s={1.1} arms="down" expr="wow" seed={3} dim={0.2} />
        <Fig who="thomas" x={1120} ground={1660} s={1.15} arms="hold" expr="skeptic" seed={5} flip dim={0.2} />
        <Fig who="matthew" x={400} ground={1700} s={1.2} arms="point" expr="wow" seed={6} flip dim={0.2} />
        <S><rect x={780} y={1470} width={80} height={36} rx={14} fill="#a8743e" /><ellipse cx={820} cy={1452 + Math.sin(f / 3) * 2} rx={10} ry={18} fill="#ffc870" /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={-300} y={1780} width={700} height={300} rx={30} fill="#120e16" /></S></D>
      <Look3D lx={55} ly={70} kc="rgba(255,180,100,0.38)" night vig={0.68} />
    </>;
  }},
  peter_preaches: {frames: 240, amb: 'crowd', desc: 'Jerusalem in bright daylight: Peter stands on the temple steps with one hand raised, boldly speaking to a large crowd from many nations, the temple behind him (Acts 2, Peter preaches that God raised Jesus)', render: (f) => {
    const cam: Cam = {from: 300, to: 160, push: [1.0, 1.08]};
    const ppl = crowd(14, 1560, 8, 0.75);
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="pp_s" c={['#6a9ad8', '#c8e0f0', '#fff4d8']} /><Sun id="pp_sun" x={1200} y={500} r={460} /></S></D>
      <D f={f} cam={cam} k={0.35} blur={2}><S><Temple id="pp_t" x={750} y={1150} s={1.1} /><Fog id="pp_f" y={1100} c="#fff8e8" o={0.4} /></S></D>
      <D f={f} cam={cam} k={0.7}><S>{[0, 1, 2, 3].map((i) => <rect key={i} x={200 + i * 30} y={1220 + i * 40} width={1100 - i * 60} height={44} fill={i % 2 ? '#e0d0a8' : '#ecdcb6'} />)}</S>
        <Fig who="peter2" x={750} ground={1370} s={1.05} arms="point" talk seed={2} />
      </D>
      <D f={f} cam={cam} k={0.92}><S><rect x={-400} y={1380} width={WORLD + 800} height={900} fill="#d8c09a" /></S>
        {ppl.map((p) => <Fig key={p.seed} who={p.who} x={p.x} ground={p.g} s={p.s} arms={p.seed % 4 === 0 ? 'up' : 'down'} expr={p.seed % 3 ? 'wow' : 'smile'} seed={p.seed} flip={p.x > 750} />)}
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={80} ly={30} />
    </>;
  }},
  apostles_jail: {frames: 240, amb: 'room', desc: 'A stone prison cell at night: Peter and John sit calmly behind iron bars, praying with faces lifted, moonlight falling through a high window (Acts 5, the apostles jailed yet unafraid; no violence shown)', render: (f) => {
    const cam: Cam = {from: 220, to: 240, push: [1.0, 1.16]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={2}><S><Interior id="aj" c={['#2a2a34', '#3a3a46', '#22222a']} win="none" />
        {Array.from({length: 30}).map((_, i) => <rect key={i} x={-300 + (i % 6) * 320 + (Math.floor(i / 6) % 2) * 160} y={200 + Math.floor(i / 6) * 220} width={300} height={200} rx={16} fill="#4a4a56" opacity={0.5} />)}
        <rect x={880} y={380} width={160} height={180} fill="#3a4a7a" /><Beams x={960} y={470} f={f} dir={30} spread={20} n={5} o={0.18} c="#d8e4ff" /></S></D>
      <D f={f} cam={cam} k={0.8}>
        <Fig who="peter" x={620} ground={1600} s={1.15} arms="up" expr="joy" seed={1} />
        <Fig who="john" x={900} ground={1620} s={1.1} arms="hold" expr="smile" seed={4} flip />
      </D>
      <D f={f} cam={cam} k={1.0}><S><Bars x={180} y={700} w={1200} h={1300} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={18} c="#d8e4ff" /></S></D>
      <Look3D lx={65} ly={30} kc="rgba(200,215,255,0.35)" night vig={0.65} warm={0} />
    </>;
  }},
  martha_jesus: {frames: 240, amb: 'wind', desc: 'On a dusty road outside the village of Bethany, Martha, grieving, stands before Jesus, who speaks to her gently with an open hand; olive trees and the village behind (John 11:25, "I am the resurrection and the life")', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="mj_s" c={['#8aa0d0', '#f0c8a0', '#ffe8c0']} /><Sun id="mj_sun" x={1250} y={820} r={560} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>{Hills('mj_r')}{[0, 1, 2, 3].map((i) => <House key={i} id={`mj_h${i}`} x={900 + i * 150} y={1120} w={130} h={120 + (i % 2) * 40} c="#e0c49a" c2="#b08a5e" />)}<Fog id="mj_f" y={1100} c="#fff0d8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.65}><S><rect x={-400} y={1250} width={WORLD + 800} height={900} fill="#d0b080" /><Olive x={150} y={1270} s={1.4} /><Olive x={1350} y={1260} s={1.2} /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="martha" x={500} ground={1680} s={1.25} arms="hold" expr="sleep" seed={3} />
        <Fig who="jesus" x={900} ground={1680} s={1.3} arms="open" talk seed={1} flip />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={1450} y={2000} s={2.2} f={f} c="#8a7a4a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={80} ly={45} />
    </>;
  }},
  tomb_inside_light: {frames: 240, amb: 'birds', desc: 'Inside the empty rock tomb looking out: folded linen cloths lie on the stone shelf while bright sunrise light pours in through the open doorway, the stone rolled aside (the empty tomb: death does not get the last word)', render: (f) => {
    const cam: Cam = {from: 220, to: 240, push: [1.0, 1.18]};
    const L = interpolate(f, [0, 120], [0.6, 1], clamp);
    return <>
      <D f={f} cam={cam} k={0.15}><S><SkyG id="tl_s" c={['#f6c890', '#ffe4b0', '#fff6dc']} /><Sun id="tl_sun" x={750} y={1000} r={600} /><Field id="tl_g" y={1180} c="#a8c070" c2="#6a8a40" spots="#f2d060" /></S></D>
      <D f={f} cam={cam} k={0.45}><S><circle cx={1220} cy={1060} r={200} fill="#8a7458" /><circle cx={1220} cy={1060} r={150} fill="none" stroke="#6a5644" strokeWidth={10} /></S></D>
      <D f={f} cam={cam} k={0.75}><S>
        <defs>{grad('tl_rk', [[0, '#3a2a1e'], [1, '#1e140c']])}</defs>
        <path d={`M-400 -200 L${WORLD + 400} -200 L${WORLD + 400} ${H + 400} L-400 ${H + 400} Z M480 1420 L480 820 Q750 520 1020 820 L1020 1420 Z`} fill="url(#tl_rk)" fillRule="evenodd" />
        <rect x={-400} y={1420} width={WORLD + 800} height={700} fill="#4a3a2a" />
        <Beams x={750} y={900} f={f} dir={180} spread={30} n={9} o={0.22 * L} />
      </S></D>
      <D f={f} cam={cam} k={0.95}><S><rect x={280} y={1500} width={560} height={120} rx={10} fill="#6a5440" />
        <path d="M340 1500 Q480 1440 640 1480 L700 1500 Z" fill="#f4ecd8" /><rect x={680} y={1470} width={110} height={32} rx={8} fill="#ece2c8" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} /></S></D>
      <Look3D lx={50} ly={50} kc={`rgba(255,236,190,${0.5 * L})`} vig={0.6} />
    </>;
  }},

  // ================= q40 wise men not at the manger =================
  nativity_table: {frames: 240, amb: 'room', desc: 'A cosy living room of today at Christmas: a toy nativity set on a table, with little shepherds, three little wise men and a baby in the manger all together under a wooden stable roof, fairy lights glowing (the popular picture of the wise men at the manger)', render: (f) => {
    const cam: Cam = {from: 230, to: 250, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={6}><S><Interior id="nt" c={['#3a2a3a', '#5a3a3a', '#2a1e24']} win="night" />
        {Array.from({length: 18}).map((_, i) => <circle key={i} cx={-200 + i * 110} cy={380 + Math.sin(i) * 40} r={12} fill={['#ffd870', '#ff8a6a', '#8ad0ff'][i % 3]} opacity={0.6 + Math.sin(f / 8 + i) * 0.3} />)}
        <path d="M1200 1300 L1320 700 L1440 1300 Z" fill="#2e6a3a" /></S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={-100} y={1360} width={1700} height={60} fill="#8a5a30" /><rect x={-100} y={1410} width={1700} height={500} fill="#6e4424" />
        <path d="M350 1000 L750 820 L1150 1000 L1150 1040 L350 1040 Z" fill="#8a5a34" /><rect x={380} y={1030} width={30} height={330} fill="#6e4424" /><rect x={1090} y={1030} width={30} height={330} fill="#6e4424" />
        <StarBig x={750} y={760} f={f} id="nt_st" s={0.4} />
        <Trough x={695} y={1330} s={0.42} baby f={f} />
      </S>
        <Fig who="mary" x={570} ground={1360} s={0.48} arms="hold" seed={1} />
        <Fig who="joseph" x={820} ground={1360} s={0.5} arms="down" seed={2} flip />
        <Fig who="shepherd" x={430} ground={1360} s={0.48} arms="hold" seed={3} />
        <Fig who="magi1" x={930} ground={1360} s={0.48} arms="hold" seed={4} flip />
        <Fig who="magi2" x={1030} ground={1360} s={0.48} arms="hold" seed={5} flip />
        <Fig who="magi3" x={1130} ground={1360} s={0.48} arms="hold" seed={6} flip />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={20} c="#ffe0a0" /></S></D>
      <Look3D lx={55} ly={55} kc="rgba(255,200,130,0.38)" night vig={0.6} />
    </>;
  }},
  shepherds_manger: {frames: 240, amb: 'crickets', desc: 'Night in a simple stable in Bethlehem: Mary and Joseph beside the baby Jesus lying in a manger, as two breathless shepherds with staffs hurry in through the doorway and kneel, an ox nearby (Luke 2:16, the shepherds came with haste)', render: (f) => {
    const cam: Cam = {from: 260, to: 200, push: [1.02, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={2}><S><Stable f={f} id="sm" /><LampGlow x={700} y={1250} f={f} id="sm_g" r={700} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.65}><S><Ox x={180} y={1300} s={0.9} f={f} /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="mary" x={500} ground={1600} s={1.1} arms="hold" expr="joy" seed={1} />
        <S><Trough x={720} y={1600} s={0.9} baby f={f} /></S>
        <Fig who="joseph" x={330} ground={1540} s={1.1} arms="down" expr="smile" seed={2} />
        <Fig who="shepherd" x={walk(f, 1240, 1000)} ground={1640} s={1.15} arms="up" expr="wow" seed={3} flip />
        <Fig who="shepherd2" x={walk(f, 1380, 1160)} ground={1600} s={1.05} arms="hold" expr="joy" seed={5} flip />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={20} c="#ffd8a0" /></S></D>
      <Look3D lx={50} ly={62} kc="rgba(255,190,110,0.4)" night vig={0.6} />
    </>;
  }},
  magi_camels_night: {frames: 240, amb: 'wind', desc: 'Night in the desert: three wise men from the East ride camels in a line over the dunes, following one bright star toward the distant hills (Matthew 2, the magi follow the star)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.0, 1.06]};
    return <>
      <D f={f} cam={cam} k={0.06}><S><Night f={f} id="mc_s" /><StarBig x={1250} y={420} f={f} id="mc_st" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="mc_r" y={1150} amp={120} seed={61} c="#3a3a5a" c2="#5a5470" /></S></D>
      <D f={f} cam={cam} k={0.8}><S><path d="M-400 1420 C 200 1260 900 1300 1900 1380 L1900 2200 L-400 2200 Z" fill="#6a5a6a" />
        {[0, 1, 2].map((i) => <Camel key={i} x={walk(f, 280 + i * 330, 420 + i * 330)} y={1520 - i * 40} s={0.9 - i * 0.08} f={f + i * 20} rug={['#b8322f', '#3f5a8a', '#e0b040'][i]} c="#b8946a" />)}
      </S>
        {[0, 1, 2].map((i) => <Fig key={i} who={['magi1', 'magi2', 'magi3'][i]} x={walk(f, 270 + i * 330, 410 + i * 330)} ground={1345 - i * 40} s={0.62 - i * 0.05} arms={i === 1 ? 'point' : 'hold'} expr="wow" seed={i} />)}
      </D>
      <D f={f} cam={cam} k={0.5}><S><Beams x={1250} y={420} f={f} dir={-160} spread={20} n={5} o={0.1} /></S></D>
      <Look3D lx={80} ly={22} kc="rgba(255,245,210,0.38)" night vig={0.62} warm={0.02} />
    </>;
  }},
  magi_house: {frames: 240, amb: 'room', desc: 'Inside a simple stone house in Bethlehem: the young child Jesus (a toddler) stands at Mary\'s knee while the kneeling wise men bow down and worship Him, offering gifts; warm window light (Matthew 2:11, "into the house… the young Child")', render: (f) => {
    const cam: Cam = {from: 200, to: 260, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={2}><S><Interior id="mh" c={['#5a4430', '#7a5a3e', '#4a3424']} win="day" /><Beams x={1100} y={560} f={f} dir={40} spread={22} n={6} o={0.16} /><Pot x={180} y={1300} s={1.2} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="mary" x={420} ground={1600} s={1.15} arms="hold" expr="joy" seed={1} />
        <Fig who="child" x={580} ground={1620} s={0.6} arms="open" expr="joy" seed={2} />
        <Fig who="magi2" x={830} ground={1640} s={1.0} arms="hold" expr="joy" seed={3} flip tilt={-18} />
        <Fig who="magi1" x={1050} ground={1660} s={1.05} arms="up" expr="joy" seed={4} flip tilt={-12} />
        <Fig who="magi3" x={1270} ground={1680} s={1.05} arms="hold" expr="smile" seed={5} flip tilt={-8} />
        <S><rect x={700} y={1580} width={70} height={50} rx={8} fill="#e0b040" stroke="#8a6020" strokeWidth={5} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={-300} y={1780} width={600} height={300} rx={30} fill="#2a1e16" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} c="#ffe0a0" /></S></D>
      <Look3D lx={70} ly={35} kc="rgba(255,214,150,0.38)" />
    </>;
  }},
  bethlehem_house_day: {frames: 240, amb: 'birds', desc: 'Daytime outside a plain flat-roofed house in the little town of Bethlehem: three camels with colourful rugs wait at the door, a palm tree beside it (Matthew says the wise men came to a house)', render: (f) => {
    const cam: Cam = {from: 260, to: 200, push: [1.0, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="bh_s" c={['#6a9ad8', '#c8e0f0', '#fff4d8']} /><Sun id="bh_sun" x={300} y={520} r={440} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>{Hills('bh_r', ['#b8a878', '#e0d0a8'])}{[0, 1, 2, 3, 4].map((i) => <House key={i} id={`bh_f${i}`} x={-200 + i * 380} y={1130} w={300} h={260} c="#e8d4aa" c2="#c0a070" />)}</S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#d8bc8a" />
        <House id="bh_h" x={420} y={1320} w={640} h={620} c="#e8d0a0" c2="#b89468" /><rect x={680} y={1060} width={130} height={260} rx={60} fill="#3a2414" />
        <Palm x={1130} y={1320} s={1.2} f={f} /></S></D>
      <D f={f} cam={cam} k={0.9}><S>{[0, 1, 2].map((i) => <Camel key={i} x={300 + i * 270} y={1760 - i * 30} s={0.85 - i * 0.06} f={f + i * 30} rug={['#b8322f', '#3f5a8a', '#e0b040'][i]} />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} /></S></D>
      <Look3D lx={25} ly={28} />
    </>;
  }},
  three_gifts: {frames: 240, amb: 'room', desc: 'Close-up on a rich cloth: three gifts glowing in lamplight, an open gold chest with coins, a smoking incense burner of frankincense, and a small alabaster jar of myrrh (Matthew 2:11, gold, frankincense, and myrrh)', render: (f) => {
    const cam: Cam = {from: 220, to: 260, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={8}><S><Interior id="tg" c={['#2a1e2a', '#3e2a30', '#1e1418']} win="none" /><LampGlow x={750} y={1100} f={f} id="tg_g" r={900} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <path d="M-200 1350 L1700 1350 L1900 2200 L-400 2200 Z" fill="#5a2a5a" /><path d="M-200 1350 L1700 1350" stroke="#e0b040" strokeWidth={12} />
        <rect x={330} y={1200} width={280} height={200} rx={14} fill="#a8742e" stroke="#5a3a14" strokeWidth={8} /><path d="M330 1200 L360 1080 L580 1080 L610 1200" fill="#c89040" stroke="#5a3a14" strokeWidth={8} />
        {Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={360 + i * 24} cy={1196 - (i % 3) * 10} rx={20} ry={9} fill="#ffd84a" stroke="#b8901a" strokeWidth={3} />)}
        <path d="M690 1400 L730 1240 L830 1240 L870 1400 Z" fill="#c8a050" stroke="#6a4a1a" strokeWidth={6} /><ellipse cx={780} cy={1240} rx={56} ry={16} fill="#6a4a1a" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${780 + i * 8} 1230 C ${730 + Math.sin(f / 12 + i) * 40} 1120 ${830 + Math.sin(f / 10 + i) * 50} 1000 ${780 + Math.sin(f / 9 + i) * 60} ${860 - i * 40}`} stroke="#e8e0f0" strokeWidth={14 - i * 3} fill="none" opacity={0.35} strokeLinecap="round" />)}
        <path d="M940 1400 Q900 1300 960 1240 L960 1180 L1040 1180 L1040 1240 Q1100 1300 1060 1400 Z" fill="#f0e8dc" stroke="#8a7a6a" strokeWidth={6} /><rect x={952} y={1150} width={96} height={34} rx={8} fill="#8a5a3a" />
      </S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#ffe0a0" /></S></D>
      <Look3D lx={50} ly={55} kc="rgba(255,200,120,0.45)" night vig={0.6} />
    </>;
  }},
  medieval_crib: {frames: 240, amb: 'crowd', desc: 'A snowy medieval village square at night: villagers with candles gather around a living nativity scene set up by the church, with a manger, Mary and Joseph, shepherds and kings together (nativity scenes since the Middle Ages put both stories in one picture)', render: (f) => {
    const cam: Cam = {from: 180, to: 280, push: [1.0, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><Night f={f} id="mcr_s" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>
        <rect x={1000} y={500} width={360} height={800} fill="#5a5060" /><path d="M1000 500 L1180 260 L1360 500 Z" fill="#3a3040" /><rect x={1140} y={180} width={80} height={120} fill="#3a3040" />
        <rect x={1120} y={700} width={120} height={180} rx={60} fill="#ffcf7a" />
        {[0, 1, 2].map((i) => <House key={i} id={`mcr_h${i}`} x={-250 + i * 400} y={1250} w={330} h={420} c="#6a5a68" c2="#4a3e4a" lit />)}</S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1280} width={WORLD + 800} height={900} fill="#d8dce8" />
        <path d="M480 1000 L750 880 L1020 1000 L1020 1030 L480 1030 Z" fill="#6a4a2e" /><rect x={500} y={1020} width={24} height={300} fill="#4a3020" /><rect x={976} y={1020} width={24} height={300} fill="#4a3020" />
        <Trough x={750} y={1290} s={0.45} baby f={f} /></S>
        <Fig who="mary" x={640} ground={1300} s={0.55} arms="hold" seed={1} />
        <Fig who="joseph" x={880} ground={1300} s={0.57} arms="down" seed={2} flip />
        <Fig who="shepherd" x={430} ground={1310} s={0.55} arms="hold" seed={3} />
        <Fig who="magi1" x={1080} ground={1310} s={0.55} arms="hold" seed={4} flip />
      </D>
      <D f={f} cam={cam} k={0.95}>
        {[0, 1, 2, 3].map((i) => <Fig key={i} who={['monk', 'villwoman', 'villager', 'child'][i]} x={250 + i * 330} ground={1740 + (i % 2) * 40} s={i === 3 ? 0.7 : 1.05} arms="hold" expr="joy" seed={i + 7} flip={i > 1} />)}
        <S>{[0, 1, 2, 3].map((i) => <Candle key={i} x={300 + i * 330} y={1480 + (i % 2) * 40} f={f} />)}</S>
      </D>
      <D f={f} cam={cam} k={0.6}><S>{Array.from({length: 50}).map((_, i) => <circle key={i} cx={(rnd(i) * 1900 - 200 + Math.sin(f / 20 + i) * 30)} cy={(rnd(i * 3) * 2000 + f * (2 + rnd(i) * 2)) % 2000} r={4 + rnd(i * 5) * 5} fill="#fff" opacity={0.7} />)}</S></D>
      <Look3D lx={50} ly={50} kc="rgba(255,200,130,0.35)" night vig={0.6} />
    </>;
  }},
  all_come_jesus: {frames: 240, amb: 'birds', desc: 'Golden sunrise on a hill: Jesus stands with open arms as all kinds of people come to Him from both sides: a shepherd with his staff, a richly dressed wise man, and people of today in hoodies and work clothes (shepherds and scholars, and anyone who comes, find Him)', render: (f) => {
    const cam: Cam = {from: 240, to: 220, push: [1.0, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="ac_s" c={['#8a9ae0', '#f6c49a', '#ffecc8']} /><Sun id="ac_sun" x={750} y={820} r={640} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="ac_r" y={1150} amp={140} seed={77} c="#90a880" c2="#d0c8a0" /><Fog id="ac_f" y={1150} c="#fff2d8" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><Field id="ac_g" y={1300} c="#9ab860" c2="#6a8a40" spots="#f2d060" /><Beams x={750} y={820} f={f} dir={-90} spread={70} o={0.16} /><Halo x={750} y={1200} r={380} f={f} id="ac_h" /></S>
        <Fig who="jesus" x={750} ground={1480} s={1.05} arms="open" expr="joy" seed={1} />
      </D>
      <D f={f} cam={cam} k={0.92}>
        <Fig who="shepherd" x={walk(f, 300, 450)} ground={1680} s={1.15} arms="hold" expr="joy" seed={3} />
        <Fig who="sam" x={walk(f, 200, 330)} ground={1760} s={1.2} arms="down" expr="smile" seed={5} />
        <Fig who="magi2" x={walk(f, 1180, 1030)} ground={1680} s={1.15} arms="hold" expr="joy" seed={4} flip />
        <Fig who="modern_w" x={walk(f, 1300, 1160)} ground={1760} s={1.2} arms="wave" expr="joy" seed={6} flip />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#5a7a32" /><Grass x={1450} y={2000} s={2.2} f={f} c="#4a6a2a" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={50} ly={42} />
    </>;
  }},

  // ================= q41 Why Bethlehem? =================
  augustus_decree: {frames: 240, amb: 'room', desc: 'A marble hall in Rome: Emperor Caesar Augustus in a purple toga presses his seal onto a scroll decree at a marble table, a scribe beside him, red banners and columns behind (Luke 2:1, the decree from Caesar Augustus)', render: (f) => {
    const cam: Cam = {from: 180, to: 280, push: [1.04, 1.14]};
    const press = interpolate(f, [60, 90, 120], [0, 40, 0], clamp);
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="#e8dcc4" />
        {[0, 1, 2, 3, 4].map((i) => <Column key={i} x={-100 + i * 380} y={1300} h={1000} />)}
        {[0, 1].map((i) => <g key={i}><rect x={250 + i * 760} y={300} width={200} height={620} fill="#9a2a2a" /><circle cx={350 + i * 760} cy={520} r={56} fill="#e0b040" /></g>)}
        <rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#c8b898" /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="augustus" x={620} ground={1640} s={1.3} arms="hold" expr="skeptic" seed={1} />
        <Fig who="scribe" x={1000} ground={1620} s={1.1} arms="hold" expr="smile" seed={4} flip />
        <S><rect x={300} y={1440} width={900} height={60} fill="#f2ece0" /><rect x={340} y={1500} width={820} height={300} fill="#d8d0c0" />
          <Scroll x={560} y={1290} w={320} seal={f > 90} />
          <rect x={790} y={1150 + press} width={40} height={110} rx={8} fill="#e0b040" /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} /></S></D>
      <Look3D lx={60} ly={30} />
    </>;
  }},
  micah_prophet: {frames: 240, amb: 'wind', desc: 'At dusk on a hilltop in Judah, about 700 BC: the old prophet Micah with his staff points down toward a tiny village of a few houses in the valley below (Micah 5:2, little Bethlehem named)', render: (f) => {
    const cam: Cam = {from: 260, to: 180, push: [1.02, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="mp_s" c={['#4a4a8a', '#d0808a', '#ffc890']} /><Sun id="mp_sun" x={1200} y={980} r={520} c="#ffd8a0" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="mp_r" y={1180} amp={130} seed={23} c="#7a6a7a" c2="#b89a8a" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={850 + i * 46} y={1180 - (i % 2) * 20} width={40} height={40 + (i % 2) * 20} fill="#e8c8a0" />)}
        <Fog id="mp_f" y={1170} c="#ffe0c8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.8}><S><path d="M-400 1500 C 0 1300 500 1320 900 1500 L900 2200 L-400 2200 Z" fill="#7a6a50" /><Boulder id="mp_b" x={80} y={1480} w={260} h={160} c="#8a7a68" c2="#5a4a3e" /></S>
        <Fig who="micah" x={440} ground={1500} s={1.3} arms="point" expr="joy" seed={2} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={1350} y={2000} s={2.2} f={f} c="#6a6040" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffe0c0" /></S></D>
      <Look3D lx={80} ly={50} kc="rgba(255,190,140,0.4)" />
    </>;
  }},
  young_david_bethlehem: {frames: 240, amb: 'birds', desc: 'The hills outside Bethlehem long ago: young David, a red-haired shepherd boy, sits on a rock playing a small harp among his sheep, the little town on the ridge behind him (Bethlehem, hometown of King David)', render: (f) => {
    const cam: Cam = {from: 180, to: 280, push: [1.0, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="yd_s" c={['#7aa8e0', '#d8ecf0', '#fff4d8']} /><Sun id="yd_sun" x={1200} y={560} r={460} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="yd_r" y={1060} amp={120} seed={12} c="#a8b070" c2="#d8d0a0" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={250 + i * 52} y={1020 - (i % 3) * 18} width={46} height={50 + (i % 3) * 18} fill="#ecd8b0" />)}<Fog id="yd_f" y={1080} c="#fffae8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.8}><S><Field id="yd_g" y={1250} c="#9ab85a" c2="#6a8a3a" spots="#f6f0d0" />
        {[0, 1, 2, 3].map((i) => <Sheep key={i} x={160 + i * 340 + (i === 2 ? 200 : 0)} y={1450 + (i % 2) * 120} s={0.8} f={f} seed={i} />)}
        <Boulder id="yd_b" x={620} y={1640} w={300} h={140} c="#a8987a" c2="#6a5a48" /></S>
        <Fig who="young_david" x={770} ground={1560} s={1.05} arms="hold" expr="joy" seed={2} />
        <S><path d={`M820 ${1330} q40 -70 10 -120 l-50 120 Z`} fill="none" stroke="#a8743e" strokeWidth={10} />{[0, 1, 2].map((i) => <path key={i} d={`M${790 + i * 12} 1320 L${800 + i * 10} ${1230 + i * 14}`} stroke="#f4ecd8" strokeWidth={2} />)}</S>
      </D>
      <D f={f} cam={cam} k={0.6}><S>{[0, 1].map((i) => <path key={i} d={`M${900 + i * 60 + (f % 120)} ${1200 - (f % 120) * 1.5} q10 -20 0 -40`} stroke="#5a4a3a" strokeWidth={6} fill="none" opacity={0.5} />)}<Dust f={f} n={22} /></S></D>
      <Look3D lx={78} ly={28} />
    </>;
  }},
  nazareth_home: {frames: 240, amb: 'birds', desc: 'Nazareth in the green hills of Galilee, far north: Mary, expecting a baby, and Joseph the carpenter stand outside their small stone house, Joseph holding a tool, a workbench beside them (Mary and Joseph lived in Nazareth)', render: (f) => {
    const cam: Cam = {from: 280, to: 200, push: [1.02, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="nz_s" c={['#7aa8e0', '#d0e8e0', '#fff4d8']} /><Sun id="nz_sun" x={300} y={600} r={460} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="nz_r" y={1080} amp={200} seed={5} c="#6a9a5a" c2="#a8c890" />{[0, 1, 2].map((i) => <House key={i} id={`nz_f${i}`} x={900 + i * 180} y={1060} w={150} h={130} c="#e0d0aa" c2="#b0a07a" />)}<Fog id="nz_f" y={1080} c="#f6faf0" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1280} width={WORLD + 800} height={900} fill="#b8a87a" /><House id="nz_h" x={700} y={1300} w={620} h={560} c="#d8c49a" c2="#a88c62" /><rect x={900} y={1060} width={120} height={240} rx={50} fill="#3a2414" />
        <Tree id="nz_t" x={150} y={1300} s={1.2} f={f} /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="mary" x={720} ground={1680} s={1.25} arms="hold" expr="smile" seed={1} />
        <Fig who="joseph" x={480} ground={1700} s={1.3} arms="hold" expr="talk" seed={2} />
        <S><rect x={1000} y={1560} width={420} height={40} fill="#8a5a30" /><rect x={1030} y={1600} width={24} height={120} fill="#6e4424" /><rect x={1370} y={1600} width={24} height={120} fill="#6e4424" /><rect x={1100} y={1530} width={180} height={30} fill="#c89a5a" /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={24} /></S></D>
      <Look3D lx={25} ly={30} />
    </>;
  }},
  road_to_bethlehem: {frames: 240, amb: 'wind', desc: 'A long dusty road winding south through the hills: Joseph walks with his staff and bundle beside Mary, expecting her baby, other travellers on the road ahead, Bethlehem small on a far ridge (Luke 2:4, Joseph went up from Nazareth to Bethlehem)', render: (f) => {
    const cam: Cam = {from: 160, to: 320, push: [1.0, 1.08]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="rb_s" c={['#7a90d0', '#f0c8a0', '#ffe8c0']} /><Sun id="rb_sun" x={1300} y={760} r={500} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>{Hills('rb_r')}{[0, 1, 2, 3].map((i) => <rect key={i} x={1180 + i * 36} y={1000 - (i % 2) * 16} width={30} height={40 + (i % 2) * 16} fill="#f0d8b0" />)}<Fog id="rb_f" y={1100} c="#fff0d8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1200} width={WORLD + 800} height={900} fill="#c8a878" /><path d="M-400 1900 C 300 1600 900 1350 1700 1220 L1800 1260 C 1000 1420 400 1700 -200 2100 Z" fill="#e0c494" /></S>
        <Fig who="traveler" x={walk(f, 1050, 1180)} ground={1330} s={0.55} arms="down" seed={8} />
        <Fig who="elder" x={walk(f, 1200, 1320)} ground={1300} s={0.5} arms="down" seed={9} />
      </D>
      <D f={f} cam={cam} k={0.92}>
        <Fig who="mary" x={walk(f, 420, 640)} ground={1700} s={1.2} arms="hold" expr="smile" seed={1} />
        <Fig who="joseph" x={walk(f, 650, 870)} ground={1660} s={1.25} arms="hold" expr="talk" seed={2} />
        <S><Sheep x={walk(f, 1000, 1180)} y={1600} s={0.6} f={f} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Boulder id="rb_b" x={1300} y={2000} w={500} h={300} c="#8a7458" c2="#4a3e30" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={34} /></S></D>
      <Look3D lx={85} ly={40} />
    </>;
  }},
  bread_oven: {frames: 240, amb: 'birds', desc: 'Morning in a Bethlehem courtyard: a woman baker pulls round flat loaves from a domed clay oven glowing with fire, a basket full of fresh bread beside her, a child reaching for a loaf (Bethlehem means "house of bread")', render: (f) => {
    const cam: Cam = {from: 220, to: 260, push: [1.04, 1.16]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="bo_s" c={['#8ab0e0', '#f0e0c0', '#fff2d0']} /><Sun id="bo_sun" x={1250} y={500} r={420} /></S></D>
      <D f={f} cam={cam} k={0.35} blur={3}><S>{[0, 1, 2].map((i) => <House key={i} id={`bo_h${i}`} x={-200 + i * 560} y={1280} w={460} h={560} c="#e4cca0" c2="#b49470" />)}<rect x={-400} y={1270} width={WORLD + 800} height={900} fill="#cbb08a" /></S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <path d="M760 1560 C760 1280 1180 1280 1180 1560 Z" fill="#b8683a" /><path d="M870 1560 C870 1450 1070 1450 1070 1560 Z" fill="#2a1410" />
        <ellipse cx={970} cy={1520} rx={100} ry={36} fill="#ff8a3a" opacity={0.6 + Math.sin(f / 3) * 0.2} /><circle cx={970} cy={1480} r={200} fill="#ff9a3a" opacity={0.14} />
        <path d="M320 1600 L580 1600 L550 1720 L350 1720 Z" fill="#a8743e" />{[0, 1, 2, 3].map((i) => <Loaf key={i} x={370 + i * 60} y={1590 - (i % 2) * 18} s={0.7} />)}
      </S>
        <Fig who="baker" x={640} ground={1720} s={1.25} arms="hold" expr="joy" seed={2} />
        <Fig who="child" x={430} ground={1780} s={0.65} arms="up" expr="joy" seed={5} />
        <S><Loaf x={walk(f, 840, 700)} y={1450} s={0.8} /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S>{[0, 1, 2].map((i) => <path key={i} d={`M${970 + i * 20} 1300 C ${930 + Math.sin(f / 12 + i) * 40} 1150 ${1010 + Math.sin(f / 10 + i) * 40} 1000 ${970 + Math.sin(f / 9 + i) * 50} ${880 - i * 30}`} stroke="#f4f0ea" strokeWidth={22 - i * 5} fill="none" opacity={0.25} strokeLinecap="round" />)}<Dust f={f} n={24} /></S></D>
      <Look3D lx={70} ly={60} kc="rgba(255,190,120,0.35)" />
    </>;
  }},
  jesus_bread: {frames: 240, amb: 'crowd', desc: 'On a grassy slope by the Sea of Galilee, Jesus holds up a loaf of bread and speaks to the crowd sitting on the grass, baskets of bread nearby (John 6:35, "I am the bread of life")', render: (f) => {
    const cam: Cam = {from: 260, to: 200, push: [1.02, 1.12]};
    const ppl = crowd(12, 1560, 12, 0.7);
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="jb_s" c={['#6a9ad8', '#c8e4f0', '#fff4d8']} /><Sun id="jb_sun" x={300} y={600} r={440} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><rect x={-400} y={1000} width={WORLD + 800} height={240} fill="#4a8ab8" /><Ridge id="jb_r" y={1000} amp={110} seed={41} c="#7a8aa0" c2="#a8b8c8" /><Fog id="jb_f" y={1000} c="#f0f8ff" o={0.4} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><path d="M-400 1240 C 300 1180 1000 1180 1900 1240 L1900 2200 L-400 2200 Z" fill="#8ab05a" /></S>
        <Fig who="jesus" x={750} ground={1420} s={1.1} arms="up" talk seed={1} />
        <S><Loaf x={830} y={1020} s={0.8} /></S>
      </D>
      <D f={f} cam={cam} k={0.92}>{ppl.map((p) => <Fig key={p.seed} who={p.who} x={p.x} ground={p.g} s={p.s} arms={p.seed % 3 ? 'hold' : 'down'} expr={p.seed % 2 ? 'smile' : 'wow'} seed={p.seed} flip={p.x > 750} />)}
        <S><path d="M80 1800 L300 1800 L270 1900 L110 1900 Z" fill="#a8743e" />{[0, 1, 2].map((i) => <Loaf key={i} x={130 + i * 60} y={1790} s={0.6} />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} /></S></D>
      <Look3D lx={25} ly={30} />
    </>;
  }},
  bethlehem_birth_night: {frames: 240, amb: 'crickets', desc: 'Little Bethlehem at night seen from the hills: the town asleep, one small stable glowing warm with lamplight at its edge and a bright star high above, shepherds\' fire on the hill (the Bread of Life born in the House of Bread)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.0, 1.14], rise: 20};
    return <>
      <D f={f} cam={cam} k={0.06}><S><Night f={f} id="bn_s" /><StarBig x={900} y={380} f={f} id="bn_st" s={1.1} /></S></D>
      <D f={f} cam={cam} k={0.35} blur={2}><S><Ridge id="bn_r" y={1150} amp={150} seed={33} c="#2a2a46" c2="#3a3a5a" />
        {Array.from({length: 9}).map((_, i) => <House key={i} id={`bn_h${i}`} x={180 + i * 130} y={1130 - (i % 3) * 30} w={110} h={110 + (i % 2) * 30} c="#4a4660" c2="#34304a" lit={i % 4 === 1} />)}
        <path d="M820 1180 L900 1120 L980 1180 L980 1240 L820 1240 Z" fill="#5a4030" /><rect x={870} y={1190} width={60} height={50} fill="#ffcf7a" /><Halo x={900} y={1200} r={180} f={f} id="bn_h" o={0.6} />
        <Beams x={900} y={380} f={f} dir={180} spread={8} n={3} o={0.14} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><path d="M-400 1520 C 200 1380 900 1420 1900 1560 L1900 2200 L-400 2200 Z" fill="#26243a" />
        <path d={`M560 1500 l-30 40 l60 0 Z`} fill="#ff9a3a" /><circle cx={560} cy={1520} r={90} fill="#ff9a3a" opacity={0.18} /></S>
        <Fig who="shepherd" x={400} ground={1620} s={0.95} arms="point" expr="wow" seed={3} dim={0.25} />
        <S><Sheep x={720} y={1600} s={0.6} f={f} /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={18} c="#fff2c8" /></S></D>
      <Look3D lx={60} ly={22} kc="rgba(255,240,200,0.35)" night vig={0.62} warm={0.03} />
    </>;
  }},
};
