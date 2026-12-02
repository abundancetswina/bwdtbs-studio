import React from 'react';
import {interpolate} from 'remotion';
import {D, S, SkyG, Sun, Ridge, Peak, Field, Fog, Beams, Dust, Tree, Boulder, Grass, House, Torch, Fig, walk, Look3D, Cam, grad, rgrad} from './Kit';
import {LOOKS, Stars, Sheep, Lamp, Shelves, Window, WORLD, H, rnd, clamp} from './Scenes';
import {INK} from './Toon';

// New scenes for q36-q38 (1 Dec 2026), drawn per script line in the original Season 1/2 look:
// the Toon cast (head on a tall pill body), soft painted backgrounds, warm lamp / night light.
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};

Object.assign(LOOKS, {
  saul: {tunic: '#2a2a3a', toga: '#8a3a2a', skin: '#b07a50', hair: '#1e1410', beard: '#1e1410', shortBeard: true},
  paul_old: {tunic: '#7a3a3a', toga: '#c9a46a', skin: '#b07a50', hair: '#d8d2c8', beard: '#d8d2c8', brows: '#d8d2c8', shortBeard: true},
  guard2: {tunic: '#8a2a24', toga: '#c9a46a', skin: '#a8744e', hair: '#1e1410'},
  villager: {tunic: '#5a7a8a', skin: '#a8744e', hair: '#2a1a10', beard: '#2a1a10', shortBeard: true},
  villwoman: {tunic: '#a85a7a', dress: '#a85a7a', skin: '#8a5a3c', headcloth: '#efe3c8', band: '#5a4a7a'},
  child: {tunic: '#e0b040', skin: '#8a5a3c', hair: '#1e1410'},
  modern_w: {tunic: '#d0603a', skin: '#6e4630', hair: '#140f0d', longHair: '#140f0d', hoodie: true},
  scribe: {tunic: '#5a6a7a', toga: '#d9c9a0', skin: '#c99067', hair: '#5a3a22'},
  bishop: {tunic: '#e8e0cc', toga: '#7a2a4a', skin: '#e0b48a', hair: '#b8b0a4', beard: '#b8b0a4', brows: '#b8b0a4'},
  matthew: {tunic: '#3a6a5a', toga: '#c9a46a', skin: '#b07a50', hair: '#2a1a10', beard: '#2a1a10', shortBeard: true},
  mark: {tunic: '#c0532e', skin: '#a8744e', hair: '#3a2618'},
  luke: {tunic: '#3f5a8a', toga: '#e8dcc0', skin: '#c99067', hair: '#6a4a2a', beard: '#6a4a2a', shortBeard: true},
  john_old: {tunic: '#e8dcc0', toga: '#3f6a8a', skin: '#b07a50', hair: '#e8e2d6', beard: '#e8e2d6', brows: '#e8e2d6'},
  witness: {tunic: '#8a6446', toga: '#5a6a3a', skin: '#8a5a3c', headcloth: '#e8dcc0', band: '#8a3a2a', beard: '#3a2618', shortBeard: true},
  judge: {tunic: '#5a4a7a', toga: '#c9a46a', skin: '#c99067', beard: '#f4f1ea', brows: '#f4f1ea', headcloth: '#f4ecd8', band: '#7a2a4a'},
});

// ---------- sets ----------
export const Night: React.FC<{f: number; id: string}> = ({f, id}) => <><SkyG id={id} c={['#0c1230', '#1c2856', '#34447a']} /><Stars f={f} n={120} maxY={1000} /></>;
export const Interior: React.FC<{id: string; c?: [string, string, string]; win?: 'night' | 'day' | 'none'}> = ({id, c = ['#4a3424', '#6e4c32', '#3a281c'], win = 'night'}) => <>
  <defs>{grad(id, [[0, c[0]], [0.6, c[1]], [1, c[2]]])}{grad(id + 'fl', [[0, '#7a5a3e'], [1, '#3e2c1e']])}</defs>
  <rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill={`url(#${id})`} />
  {Array.from({length: 12}).map((_, i) => <rect key={i} x={-300 + i * 190} y={260 + (i % 3) * 60} width={150} height={64} fill="#000" opacity={0.07} />)}
  {win !== 'none' && <><rect x={980} y={460} width={240} height={300} rx={110} fill={win === 'night' ? '#1a2448' : '#bfe0f0'} />
    <rect x={980} y={460} width={240} height={300} rx={110} fill="none" stroke="#2a1a10" strokeWidth={18} /></>}
  <rect x={-400} y={1300} width={WORLD + 800} height={900} fill={`url(#${id}fl)`} />
</>;
export const LampGlow: React.FC<{x: number; y: number; f: number; id: string; r?: number; o?: number}> = ({x, y, f, id, r = 700, o = 0.6}) => <>
  <defs>{rgrad(id, [[0, '#ffc870', o], [0.4, '#ff9a3a', o * 0.35], [1, '#ff9a3a', 0]])}</defs>
  <circle cx={x} cy={y} r={r * (1 + Math.sin(f / 3) * 0.02)} fill={`url(#${id})`} />
</>;
// writing desk with a scroll being written and an oil lamp
export const Desk: React.FC<{f: number; x: number; y: number; w?: number; lamp?: boolean}> = ({f, x, y, w = 760, lamp = true}) => <g>
  <rect x={x} y={y} width={w} height={50} fill="#8a5a30" />
  <rect x={x} y={y + 40} width={w} height={14} fill="#5a3a20" />
  <rect x={x + 40} y={y + 50} width={36} height={240} fill="#6e4424" /><rect x={x + w - 76} y={y + 50} width={36} height={240} fill="#6e4424" />
  <rect x={x + 180} y={y - 34} width={300} height={40} rx={8} fill="#f1e6cc" />
  {Array.from({length: 4}).map((_, i) => <path key={i} d={`M${x + 205} ${y - 22 + i * 7} L${x + 205 + Math.min(250, Math.max(0, (f - i * 55) * 1.3))} ${y - 22 + i * 7}`} stroke="#3a2618" strokeWidth={2.5} />)}
  <circle cx={x + 180} cy={y - 14} r={24} fill="#e0cfa8" /><circle cx={x + 480} cy={y - 14} r={24} fill="#e0cfa8" />
  {lamp && <Lamp x={x + w - 160} y={y + 4} f={f} />}
</g>;
export const Quill: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => {
  const wx = x + Math.sin(f / 4) * 14;
  return <path d={`M${wx} ${y} L${wx + 46} ${y - 96}`} stroke="#f4ecd8" strokeWidth={7} strokeLinecap="round" />;
};
export const Street: React.FC<{f: number; id: string; lit?: boolean}> = ({f, id, lit = true}) => <>
  {[0, 1, 2, 3, 4].map((i) => <House key={i} id={`${id}h${i}`} x={-200 + i * 380} y={1300} w={330} h={420 + (i % 2) * 120} c="#6a5a78" c2="#3e3450" lit={lit && i % 2 === 0} />)}
  <rect x={-400} y={1290} width={WORLD + 800} height={900} fill="#3a3448" />
  {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={rnd(i * 3) * 1800 - 200} cy={1320 + rnd(i * 7) * 600} rx={30 + rnd(i) * 30} ry={8} fill="#000" opacity={0.12} />)}
</>;
const Cross: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#6e4a2a'}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-22} y={-520} width={44} height={520} fill={c} /><rect x={-170} y={-420} width={340} height={40} fill={c} />
  <rect x={-22} y={-520} width={14} height={520} fill="#fff" opacity={0.12} /></g>;
const Sack: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#8a7a5a'}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-110 0 Q-140 -150 -40 -190 L40 -190 Q140 -150 110 0 Z" fill={c} /><path d="M-50 -190 L-30 -230 L30 -230 L50 -190" fill="#6a5a3e" />
  <path d="M-70 -120 Q0 -100 70 -130" stroke="#000" strokeOpacity={0.15} strokeWidth={8} fill="none" /></g>;

export const SCENES5: Record<string, Sc> = {
  // ================= q36 Can God really forgive anything? =================
  saul_door: {frames: 240, amb: 'crickets', desc: 'Night street in Jerusalem: stern young Saul in a dark cloak points at a lamp-lit doorway while two temple guards with torches step up behind him; a frightened family looks out (Acts 8:3, Saul hunting Christians house by house; no violence)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><Night f={f} id="sd_s" /><Sun id="sd_m" x={300} y={420} r={200} c="#dfe8ff" /></S></D>
      <D f={f} cam={cam} k={0.35} blur={3}><S>{[0, 1, 2, 3].map((i) => <House key={i} id={`sd_b${i}`} x={-150 + i * 460} y={1150} w={380} h={360} c="#3e3a5a" c2="#2a2640" lit={i === 1} />)}</S></D>
      <D f={f} cam={cam} k={0.7}><S>
        <rect x={-400} y={1250} width={WORLD + 800} height={900} fill="#3a3448" />
        <rect x={880} y={560} width={560} height={720} fill="#7a6a8a" /><rect x={870} y={540} width={580} height={30} fill="#4e4260" />
        <LampGlow x={1080} y={1050} f={f} id="sd_lg" r={480} o={0.55} />
        <rect x={980} y={880} width={200} height={400} rx={10} fill="#ffcf7a" /><rect x={1270} y={700} width={110} height={110} fill="#ffd890" />
      </S>
        <Fig who="villwoman" x={1060} ground={1290} s={0.75} arms="hold" expr="wow" seed={3} flip />
        <Fig who="child" x={1140} ground={1290} s={0.5} arms="up" expr="wow" seed={8} flip />
      </D>
      <D f={f} cam={cam} k={0.9}>
        <S><Torch x={230} y={1180} f={f} id="sd_t1" /><Torch x={760} y={1200} f={f + 30} id="sd_t2" /></S>
        <Fig who="guard2" x={300} ground={1560} s={1.05} arms="hold" expr="skeptic" seed={2} helmet />
        <Fig who="guard2" x={700} ground={1580} s={1.05} arms="down" expr="skeptic" seed={5} helmet />
        <Fig who="saul" x={560} ground={1700} s={1.35} arms="point" expr="skeptic" seed={1} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={-300} y={1780} width={600} height={300} rx={40} fill="#1e1a28" /></S></D>
      <Look3D lx={70} ly={52} kc="rgba(255,190,110,0.4)" night vig={0.62} warm={0.04} />
    </>;
  }},
  saul_street: {frames: 240, amb: 'crowd', desc: 'Morning Jerusalem street: Saul strides ahead holding an arrest letter while guards lead a man and a woman away down the stone street, neighbours watching from doorways (Acts 8:3, "committing them to prison"; no violence)', render: (f) => {
    const cam: Cam = {from: 120, to: 300, push: [1.0, 1.08]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="ss_s" c={['#7a8ac0', '#e8b890', '#ffe0b0']} /><Sun id="ss_sun" x={1200} y={640} r={420} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>{[0, 1, 2, 3, 4].map((i) => <House key={i} id={`ss_f${i}`} x={-260 + i * 400} y={1120} w={340} h={300 + (i % 3) * 80} c="#e0c49a" c2="#b08a5e" />)}<Fog id="ss_fg" y={1100} c="#ffe8c8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.7}><S>
        {[0, 1, 2, 3].map((i) => <House key={i} id={`ss_h${i}`} x={-300 + i * 520} y={1300} w={420} h={520} c="#d8b98a" c2="#a8845e" />)}
        <rect x={-400} y={1290} width={WORLD + 800} height={900} fill="#b8a07a" />
        {Array.from({length: 50}).map((_, i) => <rect key={i} x={-300 + (i % 10) * 200 + (Math.floor(i / 10) % 2) * 100} y={1310 + Math.floor(i / 10) * 70} width={180} height={56} rx={10} fill="#a08860" opacity={0.6} />)}
      </S>
        <Fig who="villager" x={380} ground={1290} s={0.6} arms="shrug" expr="wow" seed={4} />
        <Fig who="villwoman" x={1250} ground={1290} s={0.6} arms="hold" expr="wow" seed={6} flip />
      </D>
      <D f={f} cam={cam} k={0.95}>
        <Fig who="guard2" x={walk(f, 560, 800)} ground={1540} s={0.95} arms="hold" seed={2} helmet />
        <Fig who="witness" x={walk(f, 700, 940)} ground={1550} s={0.95} arms="down" expr="sleep" seed={3} />
        <Fig who="villwoman" x={walk(f, 840, 1080)} ground={1560} s={0.9} arms="down" expr="sleep" seed={5} />
        <Fig who="saul" x={walk(f, 260, 500)} ground={1700} s={1.3} arms="hold" expr="skeptic" seed={1} />
        <S><rect x={walk(f, 260, 500) + 40} y={1355} width={70} height={90} rx={8} fill="#f1e6cc" /><circle cx={walk(f, 260, 500) + 75} cy={1430} r={12} fill="#b8322f" /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={85} ly={35} />
    </>;
  }},
  damascus_road: {frames: 240, amb: 'wind', desc: 'The desert road to Damascus at midday: a blinding light from heaven bursts over Saul, who has fallen to the ground shielding his eyes, his companions stunned behind him (Acts 9:3-4; Jesus only as light and voice)', render: (f) => {
    const cam: Cam = {from: 200, to: 230, push: [1.0, 1.14], rise: 20};
    const L = interpolate(f, [0, 40], [0.2, 1], clamp);
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="dr_s" c={['#8ab0e0', '#e8d8b0', '#f6e6c0']} /></S></D>
      <D f={f} cam={cam} k={0.25} blur={3}><S><Ridge id="dr_r" y={1100} amp={160} seed={21} c="#c8a878" c2="#e0c8a0" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1150 + i * 40} y={1020 - (i % 3) * 30} width={34} height={80 + (i % 3) * 30} fill="#b89a70" />)}<Fog id="dr_f" y={1080} c="#fff0d0" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.8}><S>
        <rect x={-400} y={1200} width={WORLD + 800} height={900} fill="#d8b888" />
        <path d="M-400 1700 C 300 1500 900 1320 1900 1260 L1900 1360 C 900 1420 300 1620 -400 1900 Z" fill="#c8a070" />
        <Boulder id="dr_b" x={1300} y={1360} w={240} h={150} c="#b89a78" c2="#7a6450" />
      </S>
        <Fig who="villager" x={1060} ground={1420} s={0.85} arms="up" expr="wow" seed={3} flip />
        <Fig who="guard2" x={1230} ground={1440} s={0.85} arms="shrug" expr="wow" seed={6} flip />
        <Fig who="saul" x={520} ground={1640} s={1.3} arms="up" expr="wow" seed={1} tilt={22} />
      </D>
      <D f={f} cam={cam} k={0.5}><S><Sun id="dr_glow" x={600} y={420} r={1100 * L} c="#fffbe8" core={false} /><Beams x={600} y={300} f={f} dir={0} spread={60} n={11} o={0.32 * L} c="#fffbe8" /></S></D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={1350} y={2000} s={2.2} f={f} c="#8a7a4a" /><Boulder id="dr_b2" x={60} y={2000} w={500} h={300} c="#8a7458" c2="#4a3e30" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} /></S></D>
      <Look3D lx={45} ly={20} kc={`rgba(255,252,230,${0.6 * L})`} warm={0.02} />
    </>;
  }},
  paul_old_writes: {frames: 240, amb: 'room', desc: 'Years later: an older, grey-bearded Paul writes a letter on a scroll by oil-lamp light in a plain stone room, a small window of night sky behind him (1 Timothy 1:15, Paul writes "of whom I am chief")', render: (f) => {
    const cam: Cam = {from: 160, to: 250, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="pw" c={['#5a4a3a', '#7a6248', '#3e3024']} /><Shelves x={80} y={480} w={420} h={700} /><LampGlow x={1000} y={1200} f={f} id="pw_g" r={820} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="paul_old" x={700} ground={1600} s={1.3} arms="hold" expr={(f % 100) < 75 ? 'smile' : 'talk'} tilt={8} seed={2} />
        <S><Desk f={f} x={340} y={1380} w={860} /><Quill f={f} x={720} y={1350} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={1100} y={1760} width={600} height={300} rx={30} fill="#2a1e14" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={24} c="#ffd8a0" /></S></D>
      <Look3D lx={72} ly={60} kc="rgba(255,190,110,0.42)" night vig={0.6} />
    </>;
  }},
  confess_night: {frames: 240, amb: 'room', desc: 'A young man of today stands by his bed at night, eyes closed and hands folded, praying; warm light slowly fills the dark bedroom from the window (1 John 1:9, "If we confess our sins, He is faithful and just to forgive")', render: (f) => {
    const cam: Cam = {from: 220, to: 180, push: [1.02, 1.12]};
    const L = interpolate(f, [0, 200], [0.15, 0.75], clamp);
    return <>
      <D f={f} cam={cam} k={0.3}><S>
        <rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="#2a2a44" />
        <Window x={760} y={420} w={520} h={520} f={f} />
        <Beams x={1020} y={500} f={f} dir={-30} spread={30} n={7} o={0.25 * L} c="#ffe8b0" len={1800} />
        <rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#3a3048" />
      </S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={180} y={1180} width={720} height={200} rx={30} fill="#5a6a9a" /><rect x={160} y={1060} width={200} height={140} rx={40} fill="#e8e0d0" />
        <rect x={180} y={1360} width={720} height={60} fill="#3a3048" />
      </S>
        <Fig who="sam" x={1000} ground={1640} s={1.3} arms="hold" expr="sleep" tilt={-10} seed={2} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffe8b0" /></S></D>
      <Look3D lx={75} ly={28} kc={`rgba(255,224,160,${L * 0.6})`} night vig={0.6} warm={0.03} />
    </>;
  }},
  risen_morning: {frames: 240, amb: 'birds', desc: 'Sunrise outside the empty tomb in a garden: the risen Jesus walks out into the light with open arms, the round stone rolled away behind Him, flowers and birds (Jesus paid for sin on the cross and rose again)', render: (f) => {
    const cam: Cam = {from: 260, to: 180, push: [1.0, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="rm_s" c={['#7a8ad0', '#f6b88a', '#ffe8b8']} /><Sun id="rm_sun" x={1150} y={880} r={700} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="rm_r" y={1120} amp={180} seed={31} c="#8aa06a" c2="#c8c08a" /><Fog id="rm_f" y={1110} c="#fff0d0" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.65}><S>
        <defs>{grad('rm_rk', [[0, '#c9a47a'], [1, '#7a5a3e']])}</defs>
        <path d="M-200 1300 C-160 800 60 680 360 690 C620 700 760 900 800 1300 Z" fill="url(#rm_rk)" />
        <ellipse cx={330} cy={1150} rx={120} ry={150} fill="#1e140c" />
        <circle cx={640} cy={1180} r={130} fill="#9a8468" /><circle cx={640} cy={1180} r={92} fill="none" stroke="#7a6450" strokeWidth={8} />
        <Tree id="rm_t" x={1350} y={1300} s={1.3} f={f} />
      </S></D>
      <D f={f} cam={cam} k={0.9}><S><Field id="rm_g" y={1380} c="#8ab05a" c2="#5a7a3a" spots="#f2d060" /><Beams x={1150} y={880} f={f} dir={-100} spread={60} o={0.14} /></S>
        <Fig who="jesus" x={walk(f, 900, 980)} ground={1680} s={1.35} arms="open" expr="joy" seed={1} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#5a7a32" /><Grass x={1450} y={2000} s={2.2} f={f} c="#4a6a2a" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={80} ly={45} />
    </>;
  }},

  // ================= q37 "God won't give you more than you can handle" =================
  overwhelmed_night: {frames: 240, amb: 'room', desc: 'Late at night a young woman of today sits at her kitchen table under one lamp, head in her hands, surrounded by piles of bills, a laptop and a phone buzzing (feeling it is more than you can handle)', render: (f) => {
    const cam: Cam = {from: 180, to: 240, push: [1.02, 1.12]};
    const buzz = (f % 60) < 10 ? Math.sin(f * 3) * 4 : 0;
    return <>
      <D f={f} cam={cam} k={0.3}><S><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="#2a2a40" />
        <Window x={880} y={460} w={460} h={480} f={f} />
        <rect x={160} y={560} width={300} height={200} fill="#3a3a58" /><rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#2e2a3a" />
        <LampGlow x={650} y={1000} f={0} id="ow_g" r={620} o={0.55} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="modern_w" x={650} ground={1600} s={1.3} arms="hold" expr="sleep" tilt={16} seed={2} />
        <S>
          <path d="M600 600 L700 600 L740 760 L560 760 Z" fill="#f2c03c" opacity={0.9} /><rect x={646} y={560} width={8} height={40} fill="#444" />
          <rect x={180} y={1380} width={1000} height={44} fill="#8a6a4a" /><rect x={220} y={1424} width={30} height={260} fill="#5a3e28" /><rect x={1110} y={1424} width={30} height={260} fill="#5a3e28" />
          {Array.from({length: 9}).map((_, i) => <rect key={i} x={230 + (i % 3) * 60 + rnd(i) * 20} y={1350 - Math.floor(i / 3) * 18} width={150} height={20} rx={3} fill={i % 2 ? '#f4f0e6' : '#e8e2d2'} transform={`rotate(${rnd(i * 3) * 10 - 5} 300 1360)`} />)}
          {Array.from({length: 6}).map((_, i) => <rect key={i} x={880 + (i % 2) * 70} y={1352 - Math.floor(i / 2) * 18} width={160} height={20} rx={3} fill="#f4f0e6" transform={`rotate(${rnd(i * 5) * 12 - 6} 940 1360)`} />)}
          <rect x={1060 + buzz} y={1350} width={50} height={30} rx={6} fill="#111" /><rect x={1064 + buzz} y={1354} width={42} height={22} rx={4} fill="#9ad0ff" opacity={(f % 60) < 10 ? 1 : 0.4} />
        </S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={-300} y={1760} width={700} height={300} rx={30} fill="#1a1824" /></S></D>
      <Look3D lx={55} ly={35} kc="rgba(255,200,120,0.4)" night vig={0.65} warm={0.03} />
    </>;
  }},
  paul_dictates: {frames: 240, amb: 'room', desc: 'In a sunlit room in Ephesus, Paul walks and speaks with one hand raised while a young scribe at a desk writes his letter to the church in Corinth on a scroll (1 Corinthians, a letter from Paul)', render: (f) => {
    const cam: Cam = {from: 140, to: 260, push: [1.02, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="pd" c={['#a8865e', '#c9a47a', '#7a5a3e']} win="day" /><Beams x={1100} y={560} f={f} dir={-120} spread={30} n={6} o={0.18} len={1800} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="paul" x={walk(f, 380, 460)} ground={1620} s={1.3} arms="point" talk seed={1} />
        <Fig who="scribe" x={1020} ground={1560} s={1.1} arms="hold" expr="smile" seed={4} flip tilt={6} />
        <S><Desk f={f} x={700} y={1400} w={640} lamp={false} /><Quill f={f} x={1000} y={1370} /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={85} ly={30} kc="rgba(255,236,200,0.38)" />
    </>;
  }},
  fork_road: {frames: 240, amb: 'wind', desc: 'A young man of today stands where a road splits at dusk: one way leads into dark, tangled shadows, the other is lit by warm golden light; he turns toward the light (temptation, and God making a way out)', render: (f) => {
    const cam: Cam = {from: 200, to: 260, push: [1.0, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="fr_s" c={['#2a2a5a', '#7a5a8a', '#e8a878']} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="fr_r" y={1120} amp={200} seed={41} c="#3a3050" c2="#5a4a6a" />
        <Sun id="fr_sun" x={1200} y={1060} r={520} c="#ffe2a0" /></S></D>
      <D f={f} cam={cam} k={0.8}><S>
        <rect x={-400} y={1180} width={WORLD + 800} height={900} fill="#4a4050" />
        <path d="M700 2000 L760 1500 L300 1200 L380 1190 L820 1480 L1180 1180 L1270 1190 L900 1500 L980 2000 Z" fill="#a8906a" />
        <path d="M820 1480 L1180 1180 L1270 1190 L900 1500 Z" fill="#ffd890" opacity={0.6} />
        {[[160, 1240], [80, 1300], [260, 1180]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} l-30 -200 M${x} ${y} l40 -180 M${x} ${y} l-70 -120`} stroke="#1e1a24" strokeWidth={10} /></g>)}
        <Beams x={1200} y={1060} f={f} dir={-60} spread={40} n={7} o={0.18} />
      </S>
        <Fig who="tumi" x={850} ground={1680} s={1.3} arms="point" expr="wow" seed={2} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#2a2430" /><Grass x={1450} y={2000} s={2.2} f={f} c="#3a3440" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} c="#ffe0a0" /></S></D>
      <Look3D lx={78} ly={50} kc="rgba(255,214,150,0.4)" vig={0.6} />
    </>;
  }},
  door_light: {frames: 240, amb: 'room', desc: 'A dark stone room: a door swings open and warm light floods in, showing the way out; a young man looks up from the floor and starts to rise toward it (God "will also make the way of escape", 1 Corinthians 10:13)', render: (f) => {
    const cam: Cam = {from: 220, to: 220, push: [1.0, 1.14]};
    const o = interpolate(f, [10, 70], [0.05, 1], clamp);
    return <>
      <D f={f} cam={cam} k={0.3}><S><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="#24202c" />
        {Array.from({length: 30}).map((_, i) => <rect key={i} x={-300 + (i % 6) * 360 + (Math.floor(i / 6) % 2) * 180} y={200 + Math.floor(i / 6) * 220} width={340} height={200} rx={20} fill="#2e2a38" />)}
        <rect x={900} y={560} width={360} height={740} fill={`rgba(255,230,170,${o})`} />
        <path d={`M900 560 L${900 + 360 * (1 - o * 0.85)} ${560 + 40 * o} L${900 + 360 * (1 - o * 0.85)} ${1300 - 40 * o} L900 1300 Z`} fill="#4a3424" />
        <Beams x={1080} y={900} f={f} dir={-80} spread={40} n={7} o={0.2 * o} len={1600} />
        <rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#2a2632" />
        <path d={`M900 1300 L1260 1300 L${1500} 2000 L${600} 2000 Z`} fill={`rgba(255,220,150,${0.45 * o})`} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="tumi" x={520} ground={1680} s={1.3} arms={f < 90 ? 'hold' : 'point'} expr={f < 60 ? 'sleep' : 'wow'} tilt={f < 90 ? -12 : 0} seed={2} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#ffe0a0" /></S></D>
      <Look3D lx={75} ly={45} kc={`rgba(255,220,150,${0.45 * o})`} night vig={0.65} />
    </>;
  }},
  paul_weary: {frames: 240, amb: 'wind', desc: 'At dusk in the hills of Asia (western Turkey) Paul sits exhausted on a rock beside a dusty road, head bowed, while his companion Timothy rests a hand on his shoulder; dark clouds overhead (2 Corinthians 1:8, "burdened beyond measure")', render: (f) => {
    const cam: Cam = {from: 180, to: 240, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="pwy_s" c={['#2a2a44', '#5a4a5a', '#b07a6a']} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(200 + i * 420 + f * 0.6) % 1800 - 150} cy={300 + (i % 2) * 140} rx={380} ry={110} fill="#1e1c2a" opacity={0.7} />)}</S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="pwy_r" y={1120} amp={220} seed={51} c="#3a3444" c2="#5a4a54" /><Fog id="pwy_f" y={1110} c="#c8a0a0" o={0.35} /></S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={-400} y={1230} width={WORLD + 800} height={900} fill="#6a5a4a" />
        <path d="M-400 1600 C 300 1450 900 1330 1900 1290 L1900 1380 C 900 1420 300 1560 -400 1760 Z" fill="#8a7458" />
        <Boulder id="pwy_b" x={640} y={1560} w={420} h={200} c="#8a7a68" c2="#4a3e34" />
      </S>
        <Fig who="paul" x={640} ground={1520} s={1.25} arms="hold" expr="sleep" tilt={16} seed={1} />
        <Fig who="mark" x={980} ground={1640} s={1.15} arms="point" expr="smile" flip seed={4} tilt={-6} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#3a3428" /><Grass x={1450} y={2000} s={2.2} f={f} c="#3a3428" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#e8c8a0" /></S></D>
      <Look3D lx={80} ly={45} kc="rgba(230,170,130,0.3)" vig={0.62} warm={0.02} />
    </>;
  }},
  jesus_calls: {frames: 240, amb: 'crowd', desc: 'On a hillside by Galilee at golden hour, Jesus stands with open arms as tired working people come up the path to Him: a farmer with a heavy basket, a mother with a child, an old man with a stick (Matthew 11:28, "Come to Me, all you who labor and are heavy laden")', render: (f) => {
    const cam: Cam = {from: 240, to: 200, push: [1.0, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="jc_s" c={['#6a8ad0', '#f2b880', '#ffe4b0']} /><Sun id="jc_sun" x={760} y={760} r={640} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="jc_r" y={1080} amp={140} seed={61} c="#7a9a8a" c2="#b8c0a0" />
        <rect x={-400} y={1040} width={WORLD + 800} height={60} fill="#8ab8d0" opacity={0.7} /><Fog id="jc_f" y={1060} c="#fff0d0" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><Field id="jc_g" y={1180} c="#9ab860" c2="#6a8a40" spots="#f2d060" /><Beams x={760} y={760} f={f} dir={180} spread={70} o={0.12} /></S>
        <Fig who="jesus" x={760} ground={1330} s={0.95} arms="open" expr="joy" seed={1} />
      </D>
      <D f={f} cam={cam} k={0.95}>
        <Fig who="villager" x={walk(f, 260, 380)} ground={1620} s={1.15} arms="hold" expr="smile" seed={2} />
        <S><Sack x={walk(f, 260, 380)} y={1400} s={0.55} c="#b89a5a" /></S>
        <Fig who="villwoman" x={walk(f, 1150, 1080)} ground={1640} s={1.15} arms="hold" expr="smile" flip seed={5} />
        <Fig who="child" x={walk(f, 1290, 1210)} ground={1660} s={0.65} arms="up" expr="joy" flip seed={7} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#5a7a32" /><Grass x={1450} y={2000} s={2.2} f={f} c="#4a6a2a" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={50} ly={40} />
    </>;
  }},
  jesus_lifts: {frames: 240, amb: 'birds', desc: 'On a road at sunrise a young man of today bent under a huge heavy sack stops as Jesus steps beside him and lifts the weight onto His own shoulders; the man straightens up and smiles (Jesus carried our heaviest load; you are not alone)', render: (f) => {
    const cam: Cam = {from: 200, to: 240, push: [1.02, 1.12]};
    const p = interpolate(f, [40, 130], [0, 1], clamp);
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="jl_s" c={['#8a9ad8', '#f6c090', '#ffeac0']} /><Sun id="jl_sun" x={1200} y={900} r={640} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="jl_r" y={1140} amp={160} seed={71} c="#8aa07a" c2="#c8c09a" /><Fog id="jl_f" y={1130} c="#fff0d0" o={0.55} /></S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={-400} y={1250} width={WORLD + 800} height={900} fill="#9ab060" />
        <path d="M-400 1800 C 300 1600 900 1420 1900 1340 L1900 1440 C 900 1500 300 1700 -400 1980 Z" fill="#d0b888" />
        <Beams x={1200} y={900} f={f} dir={-100} spread={60} o={0.14} />
      </S>
        <Fig who="tumi" x={520} ground={1680} s={1.3} arms="hold" expr={p < 0.6 ? 'sleep' : 'joy'} tilt={18 * (1 - p)} seed={2} />
        <Fig who="jesus" x={900} ground={1660} s={1.3} arms={p < 0.3 ? 'open' : 'up'} expr="smile" flip seed={1} />
        <S><Sack x={520 + 380 * p} y={1270 - 60 * p} s={0.95} c="#7a6a4a" /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#5a7a32" /><Grass x={1450} y={2000} s={2.2} f={f} c="#4a6a2a" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={80} ly={45} />
    </>;
  }},

  // ================= q38 Why are there four Gospels? =================
  bishop_lamp: {frames: 240, amb: 'room', desc: 'Around AD 180 in Lyon, Gaul: the grey-bearded bishop Irenaeus writes by lamp-light at a desk on which lie exactly four scrolls; he looks up from his work (four Gospels, no more, no fewer)', render: (f) => {
    const cam: Cam = {from: 200, to: 260, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="bl" c={['#3e3440', '#5a4a50', '#2e2430']} /><Shelves x={120} y={460} w={420} h={760} /><LampGlow x={900} y={1150} f={f} id="bl_g" r={800} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="bishop" x={760} ground={1600} s={1.3} arms="point" talk seed={2} />
        <S><Desk f={f} x={380} y={1390} w={880} /><Quill f={f} x={820} y={1360} />
          {[0, 1, 2, 3].map((i) => <g key={i}><rect x={420 + i * 80} y={1340} width={60} height={44} rx={10} fill={['#efe3c8', '#e0cfa8', '#efe3c8', '#e8d8b0'][i]} /><circle cx={450 + i * 80} cy={1350} r={8} fill="#8a5a30" /></g>)}</S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={-300} y={1760} width={700} height={300} rx={30} fill="#1e1820" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={24} c="#ffd8a0" /></S></D>
      <Look3D lx={65} ly={58} kc="rgba(255,190,110,0.42)" night vig={0.6} />
    </>;
  }},
  four_witnesses: {frames: 240, amb: 'crowd', desc: 'An ancient courtyard court: an elder judge listens as four different witnesses stand in a row, each telling what they saw with their own gestures (several witnesses make the evidence strong, Deuteronomy 19:15)', render: (f) => {
    const cam: Cam = {from: 120, to: 300, push: [1.0, 1.08]};
    const who = ['witness', 'villwoman', 'villager', 'traveler'];
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="fw_s" c={['#7a9ad0', '#e8c8a0', '#ffe6c0']} /></S></D>
      <D f={f} cam={cam} k={0.35} blur={3}><S>
        <rect x={-400} y={560} width={WORLD + 800} height={700} fill="#e0c8a0" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><rect x={-200 + i * 280} y={600} width={70} height={640} fill="#f4e8d0" /><rect x={-220 + i * 280} y={580} width={110} height={30} fill="#d8c4a0" /></g>)}
        <rect x={-400} y={540} width={WORLD + 800} height={50} fill="#c8b088" /></S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1240} width={WORLD + 800} height={900} fill="#c8b08a" />
        <rect x={1100} y={1100} width={300} height={160} rx={10} fill="#8a6446" /></S>
        <Fig who="judge" x={1250} ground={1260} s={0.85} arms="hold" expr="smile" flip seed={9} />
      </D>
      <D f={f} cam={cam} k={0.95}>
        {who.map((w, i) => <Fig key={i} who={w} x={160 + i * 270} ground={1620 + (i % 2) * 30} s={1.05} arms={['point', 'open', 'shrug', 'wave'][i]} talk={Math.floor(f / 60) % 4 === i} seed={i * 3} />)}
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} /></S></D>
      <Look3D lx={70} ly={30} />
    </>;
  }},
  four_writers: {frames: 240, amb: 'room', desc: 'Four writers side by side, each at his own desk with a scroll: Matthew the former tax collector with a coin pouch, young Mark, Luke the doctor with a small medicine bag, and old John (the four Gospel writers)', render: (f) => {
    const cam: Cam = {from: 60, to: 360, push: [1.0, 1.06]};
    const who = ['matthew', 'mark', 'luke', 'john_old'];
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="fwr" c={['#6a5240', '#8a6a4e', '#4a3828']} win="none" />
        {[0, 1, 2, 3].map((i) => <LampGlow key={i} x={180 + i * 380} y={1200} f={f + i * 20} id={`fwr_g${i}`} r={380} o={0.4} />)}</S></D>
      <D f={f} cam={cam} k={0.85}>
        {who.map((w, i) => <React.Fragment key={i}>
          <Fig who={w} x={180 + i * 380} ground={1560} s={1.0} arms="hold" expr="smile" tilt={6} seed={i * 4} />
          <S><Desk f={f + i * 40} x={30 + i * 380} y={1420} w={300} lamp={false} /><Quill f={f + i * 13} x={200 + i * 380} y={1390} />
            {i === 0 && <g><ellipse cx={90} cy={1406} rx={30} ry={18} fill="#8a6a2a" /><circle cx={124} cy={1414} r={9} fill="#f2c03c" /><circle cx={140} cy={1416} r={9} fill="#f2c03c" /></g>}
            {i === 2 && <rect x={790} y={1380} width={60} height={42} rx={8} fill="#7a3a2a" />}
          </S>
        </React.Fragment>)}
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={30} c="#ffd8a0" /></S></D>
      <Look3D lx={50} ly={55} kc="rgba(255,190,110,0.35)" night vig={0.55} />
    </>;
  }},
  luke_listens: {frames: 240, amb: 'birds', desc: 'In a courtyard under an olive tree, Luke the doctor sits with a wax tablet taking careful notes while an older woman and an old fisherman tell him what they saw (Luke 1:1-3, Luke investigated from eyewitnesses and wrote an orderly account)', render: (f) => {
    const cam: Cam = {from: 200, to: 260, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="ll_s" c={['#7a9ad8', '#e8d0a8', '#ffeacc']} /><Sun id="ll_sun" x={1250} y={700} r={500} /></S></D>
      <D f={f} cam={cam} k={0.35} blur={3}><S><rect x={-400} y={700} width={WORLD + 800} height={600} fill="#e0c8a0" />
        <rect x={300} y={820} width={200} height={300} rx={90} fill="#5a4030" /><Tree id="ll_t" x={1150} y={1250} s={1.6} c="#7a9a5a" c2="#4a6a3a" f={f} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><rect x={-400} y={1260} width={WORLD + 800} height={900} fill="#c8b08a" />
        <rect x={120} y={1470} width={460} height={40} rx={10} fill="#a08060" /></S>
        <Fig who="luke" x={360} ground={1700} s={1.3} arms="hold" expr="smile" tilt={8} seed={1} />
        <S><rect x={420} y={1450} width={90} height={70} rx={6} fill="#c8a060" /><rect x={430} y={1460} width={70} height={50} fill="#5a4a2a" /><Quill f={f} x={450} y={1490} /></S>
        <Fig who="mary" x={820} ground={1640} s={1.15} arms="open" talk={(f % 120) < 60} flip seed={3} />
        <Fig who="peter" x={1110} ground={1660} s={1.15} arms="point" talk={(f % 120) >= 60} flip seed={5} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#6a7a3a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={80} ly={36} />
    </>;
  }},
  four_angles: {frames: 240, amb: 'crowd', desc: 'Jesus teaching on a green hill above the Sea of Galilee, seen from all sides: four followers watch from four different spots around Him (four angles on one story)', render: (f) => {
    const cam: Cam = {from: 320, to: 100, push: [1.04, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="fa_s" c={['#6a9ae0', '#bcd8f0', '#f4ecd0']} /><Sun id="fa_sun" x={1000} y={500} r={420} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><rect x={-400} y={980} width={WORLD + 800} height={120} fill="#6aa8d0" /><Ridge id="fa_r" y={990} amp={120} seed={81} c="#7a9a7a" c2="#a8b890" /></S></D>
      <D f={f} cam={cam} k={0.65}><S>
        <path d="M-400 1400 C 200 1080 1300 1060 1900 1400 L1900 2100 L-400 2100 Z" fill="#8ab858" />
        <Tree id="fa_t" x={100} y={1250} s={1.0} f={f} />
      </S>
        <Fig who="jesus" x={760} ground={1260} s={0.9} arms="open" talk seed={1} />
        <Fig who="john_b" x={330} ground={1300} s={0.7} arms="hold" expr="smile" seed={4} />
        <Fig who="woman2" x={1220} ground={1300} s={0.7} arms="hold" expr="smile" flip seed={6} />
      </D>
      <D f={f} cam={cam} k={1.0}>
        <Fig who="matthew" x={300} ground={1700} s={1.25} arms="hold" expr="wow" seed={2} />
        <Fig who="luke" x={1220} ground={1700} s={1.25} arms="hold" expr="smile" flip seed={7} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={760} y={2010} s={2.4} f={f} c="#5a7a32" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={65} ly={26} />
    </>;
  }},
  john_sea: {frames: 240, amb: 'wind', desc: 'An old, white-haired John sits on a terrace above the blue sea at sunset, finishing a scroll and looking up with a peaceful smile, sea birds in the sky (John 20:31, "these are written that you may believe")', render: (f) => {
    const cam: Cam = {from: 220, to: 160, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="js_s" c={['#4a5aa0', '#e89a7a', '#ffd8a0']} /><Sun id="js_sun" x={1100} y={1000} r={560} /></S></D>
      <D f={f} cam={cam} k={0.25}><S><rect x={-400} y={1060} width={WORLD + 800} height={400} fill="#3a6a9a" />
        {Array.from({length: 24}).map((_, i) => <rect key={i} x={((i * 97 + f * 0.8) % 1900) - 200} y={1080 + (i % 6) * 40} width={80 + (i % 3) * 40} height={5} fill="#ffd8a0" opacity={0.5} />)}
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(${300 + i * 260 + f * 0.6} ${520 + i * 60})`} d={`M-30 ${-Math.sin(f / 4 + i) * 12} Q-15 -8 0 0 Q15 -8 30 ${-Math.sin(f / 4 + i) * 12}`} stroke="#2a2030" strokeWidth={5} fill="none" />)}</S></D>
      <D f={f} cam={cam} k={0.85}><S>
        <rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#c8a880" />
        <rect x={-400} y={1240} width={WORLD + 800} height={70} fill="#e0c8a0" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-200 + i * 260} y={1110} width={40} height={140} fill="#f0dcb8" />)}
        <rect x={360} y={1500} width={520} height={40} rx={10} fill="#a08060" />
      </S>
        <Fig who="john_old" x={620} ground={1720} s={1.3} arms="hold" expr="joy" tilt={-6} seed={2} />
        <S><rect x={560} y={1440} width={240} height={34} rx={8} fill="#f1e6cc" /><circle cx={560} cy={1457} r={20} fill="#e0cfa8" /><circle cx={800} cy={1457} r={20} fill="#e0cfa8" /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} c="#ffe0b0" /></S></D>
      <Look3D lx={75} ly={52} kc="rgba(255,190,130,0.4)" />
    </>;
  }},
  reader_jesus: {frames: 240, amb: 'birds', desc: 'A young woman of today sits on a hill at sunrise reading an open Bible; she looks up and smiles as Jesus sits down beside her in the warm light (four Gospels, one goal: that you would meet Jesus and live)', render: (f) => {
    const cam: Cam = {from: 240, to: 200, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="rj_s" c={['#8a9ae0', '#f6c49a', '#ffecc8']} /><Sun id="rj_sun" x={1050} y={980} r={680} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="rj_r" y={1160} amp={150} seed={91} c="#90a880" c2="#d0c8a0" /><Fog id="rj_f" y={1150} c="#fff2d8" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><Field id="rj_g" y={1300} c="#9ab860" c2="#6a8a40" spots="#f2d060" /><Beams x={1050} y={980} f={f} dir={-100} spread={60} o={0.15} /></S>
        <Fig who="modern_w" x={500} ground={1680} s={1.3} arms="hold" expr={f < 100 ? 'smile' : 'joy'} tilt={f < 100 ? 10 : -4} seed={2} />
        <S><path d="M430 1410 L500 1380 L570 1410 L570 1470 L500 1440 L430 1470 Z" fill="#f4ecd8" /><path d="M500 1380 L500 1440" stroke="#8a3a2a" strokeWidth={5} /></S>
        <Fig who="jesus" x={900} ground={1670} s={1.3} arms="open" expr="smile" flip seed={1} />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.4} f={f} c="#5a7a32" /><Grass x={1450} y={2000} s={2.2} f={f} c="#4a6a2a" seed={4} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} /></S></D>
      <Look3D lx={75} ly={48} />
    </>;
  }},
};
