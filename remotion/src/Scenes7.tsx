import React from 'react';
import {interpolate} from 'remotion';
import {D, S, SkyG, Sun, Ridge, Field, Fog, Beams, Dust, Tree, Boulder, Grass, House, Temple, Fig, walk, Look3D, Cam, grad, rgrad} from './Kit';
import {LOOKS, Stars, Sheep, Shelves, Column, Olive, Palm, WORLD, H, rnd, clamp} from './Scenes';
import {Pot} from './Scenes4';
import {Night, Interior, LampGlow, Desk, Quill} from './Scenes5';
import {crowd} from './Scenes3';

// New scenes for q43-q45 (6 Dec 2026), drawn per script line in the original Season 1/2 look.
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};

Object.assign(LOOKS, {
  cowper: {tunic: '#2a3a4a', skin: '#f0c8a8', hair: '#e8e4dc', brows: '#b8b0a4'},
  modern_m: {tunic: '#3a6a9a', skin: '#8a5a3c', hair: '#1e1410', hoodie: true},
  neighbor_old: {tunic: '#8a6a9a', dress: '#8a6a9a', skin: '#e0b48a', hair: '#d8d4cc'},
  isaiah: {tunic: '#4a4a6a', toga: '#b8a07a', skin: '#a8744e', beard: '#6a5a4a', brows: '#6a5a4a', headcloth: '#d9c9a0', band: '#4a4a6a', staff: true},
  philip: {tunic: '#8a6a3a', toga: '#5a7a8a', skin: '#b07a50', hair: '#3a2618', beard: '#3a2618', shortBeard: true},
  hannah: {tunic: '#3f6a8a', dress: '#3f6a8a', skin: '#a8744e', headcloth: '#e8dcc0', band: '#8a4a3a'},
  eli: {tunic: '#e8e0cc', toga: '#3f5a8a', skin: '#b07a50', beard: '#e8e2d6', brows: '#e8e2d6', headcloth: '#f4ecd8', band: '#3f5a8a'},
  david_young: {tunic: '#7a5a2a', toga: '#3f6a5a', skin: '#c08a5e', hair: '#b5602c', beard: '#b5602c', shortBeard: true},
  dad: {tunic: '#5a7a3a', skin: '#8a5a3c', hair: '#1e1410', beard: '#1e1410', shortBeard: true},
  polonius: {tunic: '#2a2440', toga: '#6a2a3a', skin: '#f0c8a8', hair: '#e0dcd4', beard: '#e8e4dc', brows: '#d0c8bc'},
  laertes: {tunic: '#3a5a8a', toga: '#7a5a3a', skin: '#e8b890', hair: '#7a4a24'},
  elkanah: {tunic: '#6a4a7a', toga: '#c9a46a', skin: '#a8744e', hair: '#2a1a10', beard: '#2a1a10', shortBeard: true},
});

// ---------- props ----------
const Halo: React.FC<{x: number; y: number; r: number; f: number; id: string; o?: number}> = ({x, y, r, f, id, o = 0.55}) => <>
  <defs>{rgrad(id, [[0, '#fff6d8', o], [0.5, '#ffe8a8', o * 0.4], [1, '#ffe8a8', 0]])}</defs>
  <circle cx={x} cy={y} r={r * (1 + Math.sin(f / 10) * 0.03)} fill={`url(#${id})`} />
</>;
const Basin: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-150 -40 Q-140 60 0 70 Q140 60 150 -40 Z" fill="#b87a4a" stroke="#6a4024" strokeWidth={8} />
  <ellipse cx={0} cy={-40} rx={150} ry={34} fill="#8a5a34" /><ellipse cx={0} cy={-36} rx={128} ry={24} fill="#7ab0d0" />
  {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-36} rx={(30 + ((f * 2 + i * 40) % 120))} ry={(6 + ((f * 2 + i * 40) % 120) * 0.18)} fill="none" stroke="#e8f6ff" strokeWidth={3} opacity={0.6 - ((f * 2 + i * 40) % 120) / 220} />)}
</g>;
const Jug: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <path d="M-50 -120 Q-80 -60 -70 0 Q-60 50 0 50 Q60 50 70 0 Q80 -60 50 -120 Z" fill="#c0703e" stroke="#6a3a1e" strokeWidth={6} />
  <rect x={-30} y={-150} width={60} height={36} rx={8} fill="#a85a2e" /><path d="M60 -90 Q120 -60 64 -10" stroke="#6a3a1e" strokeWidth={12} fill="none" />
</g>;
const Towel: React.FC<{x: number; y: number; w?: number; r?: number}> = ({x, y, w = 160, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r})`}>
  <path d={`M0 0 L${w} 0 L${w - 10} 90 Q${w / 2} 110 10 90 Z`} fill="#f4ecd8" stroke="#c8b898" strokeWidth={4} />
  {[0, 1].map((i) => <path key={i} d={`M8 ${70 + i * 10} L${w - 8} ${70 + i * 10}`} stroke="#b8a888" strokeWidth={3} />)}
</g>;
const Table: React.FC<{x: number; y: number; w: number; bread?: boolean}> = ({x, y, w, bread = true}) => <g>
  <rect x={x} y={y} width={w} height={44} rx={8} fill="#7a4a26" /><rect x={x + 20} y={y + 44} width={w - 40} height={120} fill="#5a3418" />
  {bread && [0, 1, 2].map((i) => <ellipse key={i} cx={x + 120 + i * (w - 240) / 2} cy={y - 8} rx={46} ry={16} fill="#d09a52" />)}
  {[0, 1].map((i) => <g key={i}><rect x={x + 200 + i * (w - 400)} y={y - 46} width={34} height={46} rx={8} fill="#8a3a3a" /></g>)}
</g>;
const Bed: React.FC<{x: number; y: number}> = ({x, y}) => <g>
  <rect x={x} y={y} width={620} height={130} rx={20} fill="#5a6a9a" /><rect x={x} y={y + 120} width={620} height={90} fill="#3a2a22" />
  <rect x={x - 30} y={y - 160} width={40} height={370} rx={10} fill="#3a2a22" /><ellipse cx={x + 90} cy={y - 10} rx={90} ry={34} fill="#e8e4f0" />
</g>;
const Lampstand: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => <g>
  <rect x={x - 8} y={y} width={16} height={260} fill="#c8a040" /><path d={`M${x - 90} ${y} Q${x} ${y + 40} ${x + 90} ${y}`} stroke="#c8a040" strokeWidth={10} fill="none" />
  {[-90, -45, 0, 45, 90].map((dx) => <ellipse key={dx} cx={x + dx} cy={y - 22 + Math.sin(f / 3 + dx) * 2} rx={8} ry={16} fill="#ffc870" />)}
  <circle cx={x} cy={y - 10} r={160} fill="#ffc870" opacity={0.12} />
</g>;
const Tent: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => <g>
  <path d={`M${x} ${y} L${x + w * 0.1} ${y - h} L${x + w * 0.9} ${y - h} L${x + w} ${y} Z`} fill="#c8b48a" stroke="#8a744e" strokeWidth={8} />
  {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${x + w * (0.1 + i * 0.16)} ${y - h} L${x + w * (0.05 + i * 0.18)} ${y}`} stroke="#a8946a" strokeWidth={6} />)}
  <rect x={x + w * 0.4} y={y - h * 0.75} width={w * 0.2} height={h * 0.75} fill="#3a2414" /><rect x={x + w * 0.38} y={y - h * 0.8} width={20} height={h * 0.8} fill="#6a4a2a" />
</g>;
const WinMoon: React.FC<{x: number; y: number}> = ({x, y}) => <g>
  <rect x={x} y={y} width={260} height={320} rx={10} fill="#1a2448" /><circle cx={x + 180} cy={y + 90} r={42} fill="#f4f0d8" />
  <rect x={x} y={y} width={260} height={320} rx={10} fill="none" stroke="#e8e0d0" strokeWidth={16} /><rect x={x + 122} y={y} width={16} height={320} fill="#e8e0d0" /><rect x={x} y={y + 152} width={260} height={16} fill="#e8e0d0" />
</g>;

export const SCENES7: Record<string, Sc> = {
  // ================= q43 God works in mysterious ways =================
  bench_comfort_modern: {frames: 240, amb: 'wind', desc: 'A city park of today at golden dusk: two friends sit on a bench, a young man in a hoodie looks down troubled while a young woman beside him shrugs gently as if offering a stock answer; autumn trees, street lamps coming on (people say "God works in mysterious ways")', render: (f) => {
    const cam: Cam = {from: 200, to: 300, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="bc_s" c={['#5a6aa8', '#e8a088', '#ffd8a8']} /><Sun id="bc_sun" x={1200} y={900} r={480} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={4}><S>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-200 + i * 330} y={520 + (i % 3) * 120} width={220} height={700} fill="#6a6080" opacity={0.6} />)}<Fog id="bc_f" y={1100} c="#ffe0c8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.65}><S><Field id="bc_g" y={1300} c="#9a9a5a" c2="#6a6a3a" /><Tree id="bc_t" x={150} y={1310} s={1.4} f={f} c="#c8803a" c2="#8a4a2a" /><Tree id="bc_t2" x={1350} y={1300} s={1.2} f={f} c="#d89a4a" c2="#9a5a2a" />
        {[420, 1180].map((x) => <g key={x}><rect x={x - 8} y={820} width={16} height={480} fill="#2a2a32" /><circle cx={x} cy={810} r={24} fill="#ffe0a0" opacity={interpolate(f, [0, 120], [0.4, 1], clamp)} /></g>)}</S></D>
      <D f={f} cam={cam} k={0.9}><S><rect x={430} y={1520} width={620} height={30} rx={8} fill="#8a5a30" /><rect x={430} y={1420} width={620} height={24} rx={8} fill="#8a5a30" /><rect x={470} y={1550} width={20} height={120} fill="#2a2a32" /><rect x={990} y={1550} width={20} height={120} fill="#2a2a32" /></S>
        <Fig who="modern_m" x={620} ground={1640} s={1.2} arms="hold" expr="sleep" seed={2} />
        <Fig who="modern_w" x={880} ground={1640} s={1.15} arms="shrug" talk seed={4} flip />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={100 + i * 420} cy={1980} rx={160} ry={50} fill={['#c8603a', '#e09a3a'][i % 2]} />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S>{Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={(rnd(i) * 1600 + f * 1.5) % 1700 - 100} cy={(rnd(i * 7) * 900 + f * (2 + rnd(i))) % 1500 + 300} rx={12} ry={7} fill="#d8803a" opacity={0.8} />)}<Dust f={f} n={18} /></S></D>
      <Look3D lx={80} ly={45} kc="rgba(255,190,130,0.4)" />
    </>;
  }},
  polonius_advice: {frames: 240, amb: 'crowd', desc: 'London, about 1600: a performance of Shakespeare\'s play Hamlet on the wooden stage of an open-air theatre; the old royal adviser Polonius, grey-bearded in a dark robe, raises a finger as he gives parting advice to his son Laertes, who stands ready to travel with a bag; red curtain and timber galleries behind, audience heads in the foreground (Polonius: "to thine own self be true")', render: (f) => {
    const cam: Cam = {from: 200, to: 260, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="pa_s" c={['#7ab0e0', '#b8d4ec', '#f4e8d0']} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>
        {[0, 1, 2].map((i) => <g key={i}><rect x={-400} y={300 + i * 260} width={WORLD + 800} height={30} fill="#5a3a22" /><rect x={-400} y={330 + i * 260} width={WORLD + 800} height={230} fill={['#e8dcc4', '#e0d2b8', '#d8c8ac'][i]} />
          {Array.from({length: 14}).map((_, j) => <rect key={j} x={-400 + j * 160} y={330 + i * 260} width={18} height={230} fill="#6a4428" />)}
          {Array.from({length: 20}).map((_, j) => <circle key={'h' + j} cx={-380 + j * 110 + rnd(i * 31 + j) * 40} cy={500 + i * 260} r={26} fill={['#6a4a3a', '#3a2a22', '#8a6a4a'][(i + j) % 3]} />)}</g>)}
        <rect x={240} y={700} width={1120} height={560} fill="#8a1e2a" />{Array.from({length: 9}).map((_, i) => <rect key={i} x={260 + i * 124} y={700} width={20} height={560} fill="#6a1420" opacity={0.7} />)}
        <rect x={200} y={660} width={1200} height={60} fill="#c9a04a" /><rect x={200} y={660} width={60} height={640} fill="#b08a3a" /><rect x={1340} y={660} width={60} height={640} fill="#b08a3a" />
        <Beams x={300} y={200} f={f} dir={60} spread={30} n={6} o={0.14} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1260} width={WORLD + 800} height={120} fill="#a8783e" /><rect x={-400} y={1380} width={WORLD + 800} height={900} fill="#6a4424" /><rect x={-400} y={1640} width={WORLD + 800} height={700} fill="#4a3a2a" />
        {Array.from({length: 16}).map((_, i) => <rect key={i} x={-400 + i * 140} y={1260} width={6} height={120} fill="#7a5428" />)}</S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="polonius" x={520} ground={1340} s={1.2} arms="point" expr="talk" seed={4} />
        <Fig who="laertes" x={1000} ground={1340} s={1.15} arms="hold" expr="smile" flip seed={7} />
        <S><rect x={1080} y={1200} width={120} height={110} rx={20} fill="#7a5a32" /><rect x={1110} y={1180} width={60} height={30} rx={10} fill="none" stroke="#5a3a1a" strokeWidth={10} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S>{Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={-100 + i * 230} cy={1880 + (i % 2) * 50} rx={130} ry={160} fill={['#2a1e18', '#3a2a20', '#1e1612'][i % 3]} />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} /></S></D>
      <Look3D lx={30} ly={20} kc="rgba(255,210,150,0.35)" />
    </>;
  }},
  cowper_writes: {frames: 240, amb: 'room', desc: 'England, 1773: the poet William Cowper, white-haired in a dark coat, writes a poem with a quill by candlelight at a wooden desk in a cosy cottage room; snow falls past the window, books on the shelf (William Cowper writes "God moves in a mysterious way")', render: (f) => {
    const cam: Cam = {from: 240, to: 200, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="cw" c={['#3a3040', '#5a4a48', '#2e2430']} win="none" />
        <rect x={920} y={440} width={340} height={420} fill="#2a3458" />{Array.from({length: 22}).map((_, i) => <circle key={i} cx={940 + rnd(i) * 300} cy={460 + ((rnd(i * 3) * 400 + f * 2.2) % 400)} r={5} fill="#fff" opacity={0.8} />)}
        <rect x={920} y={440} width={340} height={420} fill="none" stroke="#e8e0d0" strokeWidth={20} /><rect x={1080} y={440} width={16} height={420} fill="#e8e0d0" /><rect x={920} y={640} width={340} height={14} fill="#e8e0d0" />
        <Shelves x={60} y={460} w={380} h={700} /><LampGlow x={760} y={1250} f={f} id="cw_g" r={760} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="cowper" x={640} ground={1620} s={1.3} arms="hold" expr="talk" seed={3} />
        <S><Desk f={f} x={300} y={1400} w={820} /><Quill f={f} x={640} y={1370} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={1100} y={1760} width={700} height={300} rx={30} fill="#1e1820" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffd8a0" /></S></D>
      <Look3D lx={60} ly={62} kc="rgba(255,190,110,0.42)" night vig={0.6} />
    </>;
  }},
  village_church_hymn: {frames: 240, amb: 'crowd', desc: 'Inside a small English village church of the 1700s, morning light through tall windows: the villagers stand in wooden pews holding hymn books and singing together, a clerk leading at the front (the poem becomes a well-loved hymn)', render: (f) => {
    const cam: Cam = {from: 180, to: 280, push: [1.0, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="#d8ccb4" />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-60 + i * 440} y={380} width={180} height={520} rx={90} fill="#cfe4f0" /><rect x={-60 + i * 440} y={380} width={180} height={520} rx={90} fill="none" stroke="#8a7a62" strokeWidth={14} /></g>)}
        <Beams x={600} y={300} f={f} dir={60} spread={30} n={7} o={0.16} /><rect x={-400} y={1250} width={WORLD + 800} height={900} fill="#9a7a5a" /></S></D>
      <D f={f} cam={cam} k={0.65}><Fig who="monk" x={760} ground={1260} s={0.7} arms="up" talk seed={8} /></D>
      <D f={f} cam={cam} k={0.9}>
        {[0, 1, 2, 3].map((i) => <Fig key={i} who={['villager', 'villwoman', 'cowper', 'child'][i]} x={330 + i * 270} ground={1640 + (i % 2) * 30} s={i === 3 ? 0.75 : 1.05} arms="hold" expr="talk" seed={i + 2} />)}
        <S><rect x={150} y={1560} width={1250} height={40} fill="#6a4424" /><rect x={150} y={1600} width={1250} height={200} fill="#5a3818" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={300 + i * 270} y={1420 + (i % 2) * 30} width={60} height={44} rx={4} fill="#3a2a5a" />)}</S>
      </D>
      <D f={f} cam={cam} k={0.6}><S>{[0, 1, 2].map((i) => <text key={i} x={400 + i * 300 + Math.sin(f / 20 + i) * 30} y={1100 - ((f * 1.5 + i * 80) % 300)} fontSize={60} fill="#5a4a3a" opacity={0.4}>♪</text>)}<Dust f={f} n={26} /></S></D>
      <Look3D lx={35} ly={25} />
    </>;
  }},
  isaiah_night_sky: {frames: 240, amb: 'crickets', desc: 'Night on a rocky hill above Jerusalem, about 700 BC: the prophet Isaiah, bearded with a staff, stands looking up in awe at a vast starry sky and the Milky Way, the walled city small below (Through the prophet Isaiah, God says His ways are higher)', render: (f) => {
    const cam: Cam = {from: 220, to: 260, push: [1.0, 1.12], rise: 30};
    return <>
      <D f={f} cam={cam} k={0.05}><S><Night f={f} id="in_s" /><path d="M-200 900 C 300 500 900 400 1800 100" stroke="#c8d0ff" strokeWidth={180} opacity={0.12} fill="none" style={{filter: 'blur(30px)'}} /><Stars f={f} n={80} maxY={900} seed={4} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={2}><S><Ridge id="in_r" y={1200} amp={110} seed={51} c="#2a2a46" c2="#3a3a5a" />
        <rect x={900} y={1110} width={460} height={80} fill="#4a4660" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={920 + i * 90} y={1090} width={50} height={30} fill="#4a4660" />)}<rect x={1060} y={1040} width={90} height={70} fill="#4a4660" />
        {[0, 1, 2].map((i) => <circle key={i} cx={980 + i * 140} cy={1150} r={6} fill="#ffc870" />)}</S></D>
      <D f={f} cam={cam} k={0.8}><S><path d="M-400 1520 C 100 1360 700 1380 1100 1560 L1100 2200 L-400 2200 Z" fill="#26243a" /><Boulder id="in_b" x={60} y={1520} w={240} h={140} c="#3a3850" c2="#26243a" /></S>
        <Fig who="isaiah" x={500} ground={1540} s={1.25} arms="up" expr="wow" seed={2} dim={0.15} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={14} c="#e8eeff" /></S></D>
      <Look3D lx={60} ly={20} kc="rgba(210,220,255,0.35)" night vig={0.62} warm={0} />
    </>;
  }},
  heavens_over_earth: {frames: 240, amb: 'wind', desc: 'An immense dawn sky towering over the earth: layers of mountains, a winding river and fields far below, clouds and the last stars high above, with one tiny traveller on a ridge to show the scale (as the heavens are higher than the earth)', render: (f) => {
    const cam: Cam = {from: 250, to: 250, push: [1.18, 1.0], rise: -60};
    return <>
      <D f={f} cam={cam} k={0.05}><S><SkyG id="he_s" c={['#1e2a6a', '#8a7ac0', '#ffc8a0']} /><Stars f={f} n={50} maxY={500} seed={7} /><Sun id="he_sun" x={750} y={1180} r={700} /></S></D>
      <D f={f} cam={cam} k={0.15}><S>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(200 + i * 420 + f * (0.4 + i * 0.1)) % 1900 - 200} cy={620 + i * 70} rx={260} ry={46} fill="#ffe0d0" opacity={0.35} />)}</S></D>
      <D f={f} cam={cam} k={0.25} blur={2}><S><Ridge id="he_r1" y={1150} amp={220} seed={3} c="#6a6a9a" c2="#9a8ab0" /><Fog id="he_f" y={1120} c="#ffe0d8" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.4}><S><Ridge id="he_r2" y={1300} amp={140} seed={9} c="#5a7a6a" c2="#8aa088" /><path d="M-200 1500 C 300 1380 600 1460 900 1400 C 1200 1340 1500 1420 1800 1380" stroke="#c8e0f0" strokeWidth={30} fill="none" opacity={0.8} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><path d="M-400 1700 C 200 1560 800 1600 1900 1720 L1900 2200 L-400 2200 Z" fill="#3a5a3a" /></S>
        <Fig who="traveler" x={walk(f, 900, 980)} ground={1630} s={0.35} arms="down" seed={3} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Beams x={750} y={1180} f={f} dir={-90} spread={80} n={9} o={0.12} /><Dust f={f} n={16} /></S></D>
      <Look3D lx={50} ly={60} kc="rgba(255,210,170,0.38)" />
    </>;
  }},
  paul_wonder_night: {frames: 240, amb: 'room', desc: 'Late at night on a flat rooftop in a Roman city, Paul, bearded, stands beside his writing table with an unrolled letter and lifts both hands toward the starry sky in wonder and praise, an oil lamp burning (Romans 11:33, "Oh, the depth of the riches…")', render: (f) => {
    const cam: Cam = {from: 260, to: 200, push: [1.02, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.06}><S><Night f={f} id="pw7_s" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S>{Array.from({length: 8}).map((_, i) => <House key={i} id={`pw7_h${i}`} x={-200 + i * 240} y={1180 - (i % 3) * 40} w={200} h={200 + (i % 2) * 80} c="#4a4660" c2="#34304a" lit={i % 3 === 0} />)}<Column x={1300} y={1180} h={400} c="#8a86a0" /></S></D>
      <D f={f} cam={cam} k={0.8}><S><rect x={-400} y={1380} width={WORLD + 800} height={900} fill="#5a4a50" /><rect x={-400} y={1360} width={WORLD + 800} height={30} fill="#7a6a6a" />
        <rect x={860} y={1380} width={360} height={30} fill="#7a4a26" /><rect x={880} y={1410} width={24} height={200} fill="#5a3418" /><rect x={1176} y={1410} width={24} height={200} fill="#5a3418" />
        <rect x={900} y={1350} width={220} height={34} rx={8} fill="#f1e6cc" /><ellipse cx={1150} cy={1340 + Math.sin(f / 3) * 2} rx={9} ry={18} fill="#ffc870" /><circle cx={1150} cy={1345} r={120} fill="#ffc870" opacity={0.18} /></S>
        <Fig who="paul" x={600} ground={1640} s={1.3} arms="up" expr="joy" seed={3} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={16} c="#ffe8c0" /></S></D>
      <Look3D lx={70} ly={60} kc="rgba(255,200,140,0.38)" night vig={0.6} />
    </>;
  }},
  jesus_philip_supper: {frames: 240, amb: 'room', desc: 'A lamp-lit upper room at supper: Philip, a disciple with a short beard, asks a question with open hands, and Jesus, seated at the low table, turns to him and gently places a hand on His own chest as He answers; other disciples listen (John 14:9, "He who has seen Me has seen the Father")', render: (f) => {
    const cam: Cam = {from: 220, to: 270, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={2}><S><Interior id="jps" c={['#3a2a24', '#5a3e2e', '#2a1e18']} win="night" /><LampGlow x={760} y={1150} f={f} id="jps_g" r={760} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.6}><Fig who="thomas" x={1150} ground={1360} s={0.8} arms="hold" expr="smile" seed={6} flip dim={0.15} /><Fig who="andrew" x={380} ground={1360} s={0.8} arms="down" expr="smile" seed={7} dim={0.15} /></D>
      <D f={f} cam={cam} k={0.88}>
        <Fig who="jesus" x={660} ground={1660} s={1.25} arms="hold" talk seed={1} />
        <Fig who="philip" x={1000} ground={1660} s={1.2} arms="open" expr="wow" seed={4} flip />
        <S><Table x={300} y={1560} w={950} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={-300} y={1780} width={600} height={300} rx={30} fill="#1e1410" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffd8a0" /></S></D>
      <Look3D lx={55} ly={58} kc="rgba(255,190,110,0.42)" night vig={0.58} />
    </>;
  }},
  jesus_sunrise_people: {frames: 240, amb: 'birds', desc: 'Sunrise on a quiet road outside a village: Jesus walks toward the camera with a warm smile, beckoning, as people of today and of long ago turn and follow Him, light breaking over the hills (Want to know what God is like? Look at Jesus.)', render: (f) => {
    const cam: Cam = {from: 250, to: 250, push: [1.0, 1.16]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="jsp_s" c={['#7a8ad0', '#f6c49a', '#fff0d0']} /><Sun id="jsp_sun" x={750} y={900} r={620} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="jsp_r" y={1150} amp={130} seed={88} c="#9aa080" c2="#d8c8a0" /><Fog id="jsp_f" y={1140} c="#fff2d8" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.6}><S><rect x={-400} y={1250} width={WORLD + 800} height={900} fill="#c8b080" /><path d="M550 1250 L950 1250 L1400 2200 L100 2200 Z" fill="#e0c898" /><Olive x={120} y={1280} s={1.3} /><Olive x={1380} y={1270} s={1.2} /></S>
        <Fig who="modern_w" x={walk(f, 560, 590)} ground={1330} s={0.6} arms="down" expr="joy" seed={6} />
        <Fig who="shepherd" x={walk(f, 960, 930)} ground={1330} s={0.6} arms="down" expr="joy" seed={7} flip />
      </D>
      <D f={f} cam={cam} k={0.9}><S><Halo x={750} y={1300} r={360} f={f} id="jsp_h" /></S>
        <Fig who="jesus" x={750} ground={interpolate(f, [0, 240], [1620, 1680])} s={interpolate(f, [0, 240], [1.15, 1.3])} arms="open" expr="joy" seed={1} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Beams x={750} y={900} f={f} dir={-90} spread={60} o={0.14} /><Dust f={f} /></S></D>
      <Look3D lx={50} ly={46} />
    </>;
  }},

  // ================= q44 Jesus washes feet =================
  upper_room_towel: {frames: 240, amb: 'room', desc: 'Night in the lamp-lit upper room in Jerusalem: the disciples recline at the long low supper table while Jesus rises from His place and takes up a white towel, the disciples turning in surprise (John 13:4, He rose from supper and took a towel)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.04, 1.16]};
    const up = interpolate(f, [0, 70], [60, 0], clamp);
    return <>
      <D f={f} cam={cam} k={0.3} blur={2}><S><Interior id="urt" c={['#3a2a24', '#5a3e2e', '#2a1e18']} win="night" /><LampGlow x={750} y={1150} f={f} id="urt_g" r={800} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.6}>{[0, 1, 2, 3].map((i) => <Fig key={i} who={['andrew', 'thomas', 'matthew', 'john'][i]} x={330 + i * 260 + (i > 1 ? 200 : 0)} ground={1400} s={0.8} arms="hold" expr="wow" seed={i + 3} flip={i > 1} dim={0.12} />)}
        <S><Table x={150} y={1380} w={1300} /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="jesus" x={760} ground={1680 + up} s={1.3} arms="hold" expr="smile" seed={1} />
        <S><Towel x={680} y={1320 + up} w={170} r={-6} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={1150} y={1780} width={700} height={300} rx={30} fill="#1e1410" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffd8a0" /></S></D>
      <Look3D lx={50} ly={60} kc="rgba(255,190,110,0.42)" night vig={0.58} />
    </>;
  }},
  dusty_sandals_road: {frames: 240, amb: 'wind', desc: 'A hot, dusty road into Jerusalem in Jesus\' day: travellers in sandals trudge along with bundles, dust puffing up at every step, a donkey and the city wall ahead (people walked dusty roads in sandals)', render: (f) => {
    const cam: Cam = {from: 180, to: 300, push: [1.02, 1.1]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="dsr_s" c={['#8ab0e0', '#f0e0c0', '#fff2d0']} /><Sun id="dsr_sun" x={1300} y={460} r={440} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><rect x={700} y={900} width={900} height={260} fill="#d8c09a" />{Array.from({length: 10}).map((_, i) => <rect key={i} x={700 + i * 90} y={870} width={50} height={40} fill="#d8c09a" />)}<rect x={1000} y={980} width={120} height={180} rx={60} fill="#5a4030" /><Fog id="dsr_f" y={1080} c="#fff0d8" o={0.6} /></S></D>
      <D f={f} cam={cam} k={0.75}><S><rect x={-400} y={1250} width={WORLD + 800} height={900} fill="#d0b48a" /><path d="M-400 1500 L1900 1350 L1900 1600 L-400 1800 Z" fill="#e4cca0" /></S></D>
      <D f={f} cam={cam} k={0.9}>
        {[0, 1, 2].map((i) => <Fig key={i} who={['traveler', 'villwoman', 'elder'][i]} x={walk(f, 260 + i * 320, 460 + i * 320)} ground={1680 - i * 50} s={1.15 - i * 0.12} arms={i === 1 ? 'hold' : 'down'} expr="sleep" seed={i + 2} />)}
        <S>{[0, 1, 2].map((i) => [0, 1].map((j) => { const t = (f + i * 17 + j * 40) % 60; return <circle key={`${i}${j}`} cx={walk(f, 260 + i * 320, 460 + i * 320) - 30 + j * 60 - t * 0.6} cy={1680 - i * 50 - t * 0.5} r={14 + t * 0.6} fill="#e8d4b0" opacity={0.6 - t / 100} />; }))}</S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Boulder id="dsr_b" x={1250} y={2000} w={500} h={260} c="#8a7458" c2="#4a3e30" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={40} c="#f0dcb8" /></S></D>
      <Look3D lx={85} ly={25} />
    </>;
  }},
  basin_water_pour: {frames: 240, amb: 'room', desc: 'Close-up in the lamp-lit upper room: Jesus kneels on the floor with the towel tied at His waist, pouring water from a clay jug into a wide basin, ripples catching the lamplight, a disciple\'s sandals set aside (John 13:5, He poured water into a basin)', render: (f) => {
    const cam: Cam = {from: 230, to: 250, push: [1.06, 1.18]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={6}><S><Interior id="bwp" c={['#3a2a24', '#5a3e2e', '#2a1e18']} win="none" /><LampGlow x={1100} y={1000} f={f} id="bwp_g" r={800} o={0.55} /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="jesus" x={520} ground={1700} s={1.35} arms="hold" expr="smile" seed={1} tilt={10} />
        <S><Towel x={440} y={1450} w={170} />
          <Basin x={900} y={1700} s={1.1} f={f} /><Jug x={960} y={1440} s={1.0} r={-55} />
          <path d={`M1010 1440 Q${990 + Math.sin(f / 4) * 4} 1560 940 1650`} stroke="#bfe4ff" strokeWidth={14} fill="none" opacity={0.8} />
          <path d="M1180 1760 l70 0 l10 18 l-90 0 Z M1270 1770 l70 0 l10 18 l-90 0 Z" fill="#8a5a30" /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={24} c="#ffd8a0" /></S></D>
      <Look3D lx={70} ly={50} kc="rgba(255,190,110,0.45)" night vig={0.6} />
    </>;
  }},
  peter_refuses_wash: {frames: 240, amb: 'room', desc: 'In the upper room, Peter, the bold fisherman with a dark beard, sits on a bench and throws up his hands in protest, while Jesus kneels before him with the basin and towel, looking up at him calmly and kindly (John 13:8, "If I do not wash you, you have no part with Me")', render: (f) => {
    const cam: Cam = {from: 220, to: 260, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="prw" c={['#3a2a24', '#5a3e2e', '#2a1e18']} win="night" /><LampGlow x={750} y={1100} f={f} id="prw_g" r={760} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.6}><Fig who="john" x={1200} ground={1380} s={0.8} arms="hold" expr="wow" seed={5} flip dim={0.12} /></D>
      <D f={f} cam={cam} k={0.88}>
        <S><rect x={720} y={1520} width={520} height={40} rx={8} fill="#7a4a26" /><rect x={740} y={1560} width={24} height={140} fill="#5a3418" /><rect x={1196} y={1560} width={24} height={140} fill="#5a3418" /></S>
        <Fig who="peter" x={980} ground={1680} s={1.25} arms="up" expr="wow" seed={2} flip />
        <Fig who="jesus" x={540} ground={1720} s={1.2} arms="open" talk seed={1} tilt={8} />
        <S><Basin x={760} y={1790} s={0.85} f={f} /><Towel x={470} y={1520} w={150} /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={20} c="#ffd8a0" /></S></D>
      <Look3D lx={50} ly={55} kc="rgba(255,190,110,0.42)" night vig={0.58} />
    </>;
  }},
  jesus_teaches_table: {frames: 240, amb: 'room', desc: 'Back at the supper table in the lamp-lit upper room, Jesus, seated in the middle with the towel laid beside Him, speaks earnestly to the disciples gathered close around Him, one hand open toward them (John 13:14, "you also ought to wash one another\'s feet")', render: (f) => {
    const cam: Cam = {from: 280, to: 200, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="jtt" c={['#3a2a24', '#5a3e2e', '#2a1e18']} win="night" /><Lampstand x={1250} y={980} f={f} /><LampGlow x={750} y={1150} f={f} id="jtt_g" r={820} o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.88}>
        {[0, 1].map((i) => <Fig key={i} who={['peter', 'andrew'][i]} x={300 + i * 190} ground={1640 + i * 20} s={1.0} arms="hold" expr="smile" seed={i + 2} />)}
        <Fig who="jesus" x={760} ground={1620} s={1.2} arms="open" talk seed={1} />
        {[0, 1].map((i) => <Fig key={i} who={['john', 'matthew'][i]} x={1040 + i * 190} ground={1640 + i * 20} s={1.0} arms="hold" expr="smile" seed={i + 5} flip />)}
        <S><Table x={200} y={1560} w={1200} /><Towel x={680} y={1500} w={130} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><rect x={-300} y={1780} width={600} height={300} rx={30} fill="#1e1410" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffd8a0" /></S></D>
      <Look3D lx={50} ly={55} kc="rgba(255,190,110,0.42)" night vig={0.58} />
    </>;
  }},
  modern_serving_neighbor: {frames: 240, amb: 'birds', desc: 'A street of today on a sunny morning: a young man in a hoodie carries heavy grocery bags up the steps for an elderly neighbour with grey hair, who smiles gratefully; a girl nearby waters the old lady\'s plants (serving the people nobody notices)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="msn_s" c={['#6a9ad8', '#c8e0f0', '#fff4d8']} /><Sun id="msn_sun" x={300} y={500} r={420} /></S></D>
      <D f={f} cam={cam} k={0.35} blur={3}><S>{[0, 1, 2].map((i) => <g key={i}><rect x={-150 + i * 560} y={500} width={500} height={900} fill={['#c87a5a', '#e0c08a', '#8aa0b8'][i]} />{[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={-90 + i * 560 + c * 220} y={600 + r * 260} width={150} height={180} fill="#e8f0f8" stroke="#fff" strokeWidth={10} />))}</g>)}</S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1380} width={WORLD + 800} height={900} fill="#b0aaa8" />{[0, 1, 2].map((i) => <rect key={i} x={800 + i * 40} y={1380 - i * 50} width={400 - i * 40} height={50} fill="#d0c8c0" />)}<rect x={980} y={1000} width={180} height={250} fill="#5a3a2a" />
        <Pot x={1250} y={1360} s={0.9} c="#c0603a" /><Tree id="msn_t" x={1260} y={1300} s={0.45} f={f} /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="modern_m" x={walk(f, 560, 700)} ground={1660} s={1.2} arms="hold" expr="smile" seed={2} />
        <S>{[0, 1].map((i) => <path key={i} d={`M${walk(f, 560, 700) - 120 + i * 210} 1440 l70 0 l10 120 l-90 0 Z`} fill="#e8dcc0" stroke="#a8946a" strokeWidth={4} />)}</S>
        <Fig who="neighbor_old" x={1020} ground={1600} s={1.1} arms="open" expr="joy" seed={4} flip />
        <Fig who="child" x={360} ground={1700} s={0.7} arms="point" expr="joy" seed={6} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={20} /></S></D>
      <Look3D lx={25} ly={28} />
    </>;
  }},
  jesus_kneels_close: {frames: 240, amb: 'room', desc: 'Close, warm shot in the upper room: Jesus kneels with the towel over His arm and looks up with a gentle smile, soft light glowing around Him in the lamp-lit room, the basin at His side (the King of heaven took the servant\'s towel and knelt first)', render: (f) => {
    const cam: Cam = {from: 250, to: 250, push: [1.02, 1.16]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={6}><S><Interior id="kneelroom" c={['#3a2a24', '#5a3e2e', '#2a1e18']} win="none" /><LampGlow x={750} y={1100} f={f} id="kneel_g" r={800} o={0.55} /></S></D>
      <D f={f} cam={cam} k={0.85}><S><Halo x={750} y={1150} r={420} f={f} id="kneel_h" o={0.4} /></S>
        <Fig who="jesus" x={750} ground={1760} s={1.45} arms="hold" expr="joy" seed={1} tilt={6} />
        <S><Towel x={640} y={1460} w={200} r={4} /><Basin x={1130} y={1770} s={0.9} f={f} /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} c="#ffe0a0" /></S></D>
      <Look3D lx={50} ly={50} kc="rgba(255,214,150,0.45)" night vig={0.6} />
    </>;
  }},

  // ================= q45 Does God hear my prayers? =================
  hannah_prays_shiloh: {frames: 240, amb: 'wind', desc: 'Evening at the house of the LORD in Shiloh, ancient Israel: a woman, Hannah, stands with eyes closed and hands lifted, praying silently with only her lips moving, while the old priest Eli sits on a seat by the doorpost frowning at her (1 Samuel 1:13, Eli thought she was drunk)', render: (f) => {
    const cam: Cam = {from: 240, to: 220, push: [1.02, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="hps_s" c={['#5a5a9a', '#e09a88', '#ffd0a0']} /><Sun id="hps_sun" x={250} y={900} r={480} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="hps_r" y={1150} amp={140} seed={17} c="#8a8a7a" c2="#c0b098" /><Fog id="hps_f" y={1120} c="#ffe8d0" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.65}><S><rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#c8aa7a" /><Tent x={700} y={1320} w={760} h={560} /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="hannah" x={480} ground={1680} s={1.25} arms="up" expr="sleep" seed={2} />
        <S><rect x={940} y={1520} width={200} height={30} rx={8} fill="#7a4a26" /><rect x={950} y={1550} width={20} height={110} fill="#5a3418" /><rect x={1110} y={1550} width={20} height={110} fill="#5a3418" /></S>
        <Fig who="eli" x={1040} ground={1660} s={1.1} arms="hold" expr="skeptic" seed={4} flip />
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={150} y={2000} s={2.2} f={f} c="#7a6a3a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffe0c0" /></S></D>
      <Look3D lx={20} ly={45} kc="rgba(255,190,140,0.4)" />
    </>;
  }},
  hannah_alone_weeps: {frames: 240, amb: 'crickets', desc: 'Dusk outside a family house in ancient Israel: Hannah sits alone on a low wall, head bowed and weeping, an untouched bowl of food beside her, while children\'s toys and another family\'s laughter glow from a lit doorway behind (Hannah longs for a child)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.04, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="haw_s" c={['#2a3060', '#7a6a9a', '#e8a890']} /><Stars f={f} n={30} maxY={500} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="haw_r" y={1150} amp={120} seed={29} c="#4a4a6a" c2="#6a6080" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><rect x={-400} y={1280} width={WORLD + 800} height={900} fill="#8a7460" /><House id="haw_h" x={850} y={1300} w={620} h={600} c="#a89070" c2="#7a6650" lit /><rect x={1040} y={1050} width={140} height={250} rx={60} fill="#ffcf7a" /><circle cx={1110} cy={1180} r={260} fill="#ffcf7a" opacity={0.14} /></S>
        <Fig who="elkanah" x={1000} ground={1320} s={0.55} arms="hold" expr="joy" seed={5} dim={0.3} /><Fig who="child" x={1200} ground={1320} s={0.35} arms="up" expr="joy" seed={6} dim={0.3} />
      </D>
      <D f={f} cam={cam} k={0.9}><S><rect x={250} y={1560} width={700} height={140} rx={14} fill="#7a6a5a" /><path d="M820 1550 Q860 1520 900 1550 Z" fill="#8a5a34" /><ellipse cx={860} cy={1548} rx={44} ry={12} fill="#a87a4a" /></S>
        <Fig who="hannah" x={560} ground={1640} s={1.25} arms="hold" expr="sleep" seed={2} tilt={-8} />
        <S>{[0, 1].map((i) => { const t = (f + i * 45) % 90; return <ellipse key={i} cx={545 + i * 36} cy={1200 + t * 1.4} rx={5} ry={8} fill="#bfe0ff" opacity={1 - t / 90} />; })}</S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={14} c="#e8e0ff" /></S></D>
      <Look3D lx={75} ly={55} kc="rgba(255,190,120,0.3)" night vig={0.62} />
    </>;
  }},
  eli_watches_doorpost: {frames: 240, amb: 'wind', desc: 'Closer view at Shiloh: the old grey-bearded priest Eli leans forward on his seat by the doorpost of the tabernacle, squinting suspiciously, while in the foreground Hannah prays with her lips moving silently, hands pressed to her heart (only her lips moved, but her voice was not heard)', render: (f) => {
    const cam: Cam = {from: 260, to: 200, push: [1.04, 1.16]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="ewd_s" c={['#5a5a9a', '#e09a88', '#ffd0a0']} /></S></D>
      <D f={f} cam={cam} k={0.4} blur={4}><S><rect x={-400} y={1300} width={WORLD + 800} height={900} fill="#c8aa7a" /><Tent x={400} y={1340} w={1100} h={900} /><Lampstand x={1060} y={1000} f={f} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={520} y={880} width={36} height={520} fill="#6a4a2a" /><rect x={600} y={1460} width={260} height={30} rx={8} fill="#7a4a26" /><rect x={610} y={1490} width={20} height={90} fill="#5a3418" /><rect x={830} y={1490} width={20} height={90} fill="#5a3418" /></S>
        <Fig who="eli" x={730} ground={1580} s={1.05} arms="hold" expr="skeptic" seed={4} tilt={8} />
      </D>
      <D f={f} cam={cam} k={1.0}><Fig who="hannah" x={1140} ground={1820} s={1.4} arms="hold" talk seed={2} flip /></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffe0c0" /></S></D>
      <Look3D lx={30} ly={40} kc="rgba(255,190,140,0.4)" />
    </>;
  }},
  hannah_baby_samuel: {frames: 240, amb: 'birds', desc: 'Bright morning in the courtyard of a home in ancient Israel: Hannah, radiant with joy, holds her newborn son Samuel wrapped in cloth and lifts her face to the sky in thanks, birds flying, a fig tree and her husband smiling nearby (Hannah holds her baby boy, Samuel)', render: (f) => {
    const cam: Cam = {from: 220, to: 270, push: [1.0, 1.14]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="hbs_s" c={['#7aa8e0', '#d8ecf0', '#fff4d8']} /><Sun id="hbs_sun" x={1100} y={560} r={480} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="hbs_r" y={1100} amp={150} seed={36} c="#9ab070" c2="#d0d0a0" /><Fog id="hbs_f" y={1100} c="#fffae8" o={0.5} /></S></D>
      <D f={f} cam={cam} k={0.65}><S><rect x={-400} y={1280} width={WORLD + 800} height={900} fill="#d0b888" /><House id="hbs_h" x={-150} y={1300} w={560} h={560} c="#e4cca0" c2="#b49470" /><Tree id="hbs_t" x={1300} y={1300} s={1.3} f={f} c="#6a9a4a" c2="#3a6a2a" /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="hannah" x={720} ground={1660} s={1.3} arms="hold" expr="joy" seed={2} baby />
        <Fig who="elkanah" x={1020} ground={1640} s={1.15} arms="open" expr="joy" seed={5} flip />
      </D>
      <D f={f} cam={cam} k={0.6}><S>{[0, 1, 2].map((i) => <path key={i} d={`M${(200 + i * 300 + f * 3) % 1700} ${500 + i * 60 + Math.sin(f / 8 + i) * 20} q20 -16 40 0 q20 -16 40 0`} stroke="#3a3a4a" strokeWidth={6} fill="none" />)}<Dust f={f} n={26} /></S></D>
      <Look3D lx={70} ly={28} />
    </>;
  }},
  david_psalm_night: {frames: 240, amb: 'crickets', desc: 'Night in a rocky cave hideout in the wilderness of Judah: young David, red-bearded, not yet king, sits by a small fire with his harp in his lap and writes a song on a scroll, stars visible through the cave mouth (David wrote Psalm 34:17, "the LORD hears")', render: (f) => {
    const cam: Cam = {from: 230, to: 260, push: [1.04, 1.16]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><Night f={f} id="dpn_s" /></S></D>
      <D f={f} cam={cam} k={0.45}><S>
        <defs>{grad('dpn_rk', [[0, '#3a2a22'], [1, '#1e140e']])}</defs>
        <path d={`M-400 -200 L${WORLD + 400} -200 L${WORLD + 400} ${H + 400} L-400 ${H + 400} Z M300 1400 Q350 600 800 520 Q1250 600 1250 1400 Z`} fill="url(#dpn_rk)" fillRule="evenodd" />
        <rect x={-400} y={1380} width={WORLD + 800} height={900} fill="#4a3a2e" /></S></D>
      <D f={f} cam={cam} k={0.85}>
        <Fig who="david_young" x={620} ground={1660} s={1.3} arms="hold" talk seed={2} />
        <S><path d="M760 1480 q50 -90 10 -160 l-70 160 Z" fill="none" stroke="#c89040" strokeWidth={12} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${712 + i * 14} 1470 L${726 + i * 12} ${1350 + i * 18}`} stroke="#f4ecd8" strokeWidth={3} />)}
          <rect x={380} y={1600} width={180} height={60} rx={6} fill="#f1e6cc" />
          <path d="M860 1670 l120 0 M880 1650 l90 30" stroke="#5a3418" strokeWidth={16} /><path d={`M960 1660 l-80 0 l40 -${120 + Math.sin(f / 3) * 20} Z`} fill="#ff9a3a" /><path d={`M945 1660 l-50 0 l25 -${70 + Math.sin(f / 2) * 12} Z`} fill="#ffe08a" /><circle cx={920} cy={1620} r={300} fill="#ff9a3a" opacity={0.16} /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S>{[0, 1, 2, 3].map((i) => { const t = (f * 2 + i * 50) % 200; return <circle key={i} cx={920 + Math.sin(t / 20 + i) * 30} cy={1600 - t * 3} r={4} fill="#ffc870" opacity={1 - t / 200} />; })}</S></D>
      <Look3D lx={60} ly={60} kc="rgba(255,170,90,0.42)" night vig={0.62} />
    </>;
  }},
  father_gives_bread: {frames: 240, amb: 'crowd', desc: 'On a hillside in Galilee, Jesus teaches the crowd; in the foreground a father kneels and hands a warm loaf of bread to his eager little son, both smiling, as Jesus points to them (Matthew 7:11, how much more will your Father in heaven give good things)', render: (f) => {
    const cam: Cam = {from: 240, to: 220, push: [1.02, 1.12]};
    const ppl = crowd(8, 1420, 21, 0.55);
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="fgb_s" c={['#6a9ad8', '#c8e4f0', '#fff4d8']} /><Sun id="fgb_sun" x={1250} y={560} r={440} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><rect x={-400} y={1000} width={WORLD + 800} height={240} fill="#4a8ab8" /><Ridge id="fgb_r" y={1000} amp={110} seed={63} c="#7a8aa0" c2="#a8b8c8" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><path d="M-400 1200 C 300 1150 1000 1150 1900 1200 L1900 2200 L-400 2200 Z" fill="#8ab05a" /></S>
        <Fig who="jesus" x={1100} ground={1360} s={0.85} arms="point" talk seed={1} flip />
        {ppl.map((p) => <Fig key={p.seed} who={p.who} x={p.x} ground={p.g} s={p.s} arms="hold" expr="smile" seed={p.seed} flip={p.x > 1100} dim={0.1} />)}
      </D>
      <D f={f} cam={cam} k={0.92}>
        <Fig who="dad" x={520} ground={1740} s={1.2} arms="hold" expr="joy" seed={3} tilt={6} />
        <Fig who="child" x={790} ground={1760} s={0.75} arms="up" expr="joy" seed={4} flip />
        <S><ellipse cx={interpolate(f, [0, 120], [600, 680], clamp)} cy={1420} rx={58} ry={24} fill="#d09a52" /><ellipse cx={interpolate(f, [0, 120], [594, 674], clamp)} cy={1412} rx={42} ry={12} fill="#e8b46a" /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={1400} y={2000} s={2.3} f={f} c="#5a7a32" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} /></S></D>
      <Look3D lx={80} ly={28} />
    </>;
  }},
  modern_prayer_bedside: {frames: 240, amb: 'room', desc: 'A small bedroom of today at night: a young woman in a hoodie stands by her bed with hands folded and eyes closed, praying; her phone lies face-down, moonlight through the window and a soft warm glow slowly fills the room around her (He hears; through Jesus you can come to Him anytime)', render: (f) => {
    const cam: Cam = {from: 230, to: 260, push: [1.04, 1.18]};
    const L = interpolate(f, [0, 200], [0.2, 0.6], clamp);
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="mpb" c={['#2a2a44', '#3a3a5a', '#22223a']} win="none" /><WinMoon x={940} y={420} /><Beams x={1070} y={580} f={f} dir={120} spread={20} n={5} o={0.12} c="#d8e4ff" />
        {Array.from({length: 8}).map((_, i) => <circle key={i} cx={-100 + i * 150} cy={360 + Math.sin(i) * 20} r={9} fill="#ffd870" opacity={0.6 + Math.sin(f / 9 + i) * 0.3} />)}</S></D>
      <D f={f} cam={cam} k={0.85}><S><Bed x={620} y={1440} /><rect x={1000} y={1430} width={70} height={14} rx={4} fill="#1e1e28" /><Halo x={560} y={1300} r={520} f={f} id="mpb_h" o={L} /></S>
        <Fig who="modern_w" x={520} ground={1720} s={1.3} arms="hold" expr="sleep" seed={4} tilt={6} />
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#fff0c8" /></S></D>
      <Look3D lx={45} ly={55} kc={`rgba(255,214,150,${L})`} night vig={0.6} />
    </>;
  }},
  // ---- extra cuts so no shot runs longer than ~8 s ----
  paul_letters_table: {frames: 240, amb: 'room', desc: 'Daytime in a simple room: Paul, bearded, hands a sealed rolled letter to a young messenger with a travel bag, more letters stacked on the table and a map of the Mediterranean on the wall (Paul, who wrote much of the New Testament)', render: (f) => {
    const cam: Cam = {from: 200, to: 280, push: [1.02, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Interior id="plt" c={['#6a5440', '#8a6e52', '#4a3a2c']} win="day" />
        <rect x={250} y={480} width={520} height={340} rx={10} fill="#e8d8b0" stroke="#8a6a4a" strokeWidth={10} /><path d="M290 700 C 380 600 470 640 560 600 C 640 570 700 620 740 560" stroke="#6a9ac0" strokeWidth={40} fill="none" opacity={0.7} />
        <Beams x={1100} y={600} f={f} dir={40} spread={22} n={6} o={0.14} /></S></D>
      <D f={f} cam={cam} k={0.88}>
        <Fig who="paul" x={560} ground={1660} s={1.25} arms="point" talk seed={3} />
        <Fig who="young_listener" x={walk(f, 980, 1060)} ground={1680} s={1.1} arms="hold" expr="joy" seed={5} flip />
        <S><rect x={280} y={1540} width={420} height={36} fill="#7a4a26" /><rect x={300} y={1576} width={24} height={150} fill="#5a3418" /><rect x={656} y={1576} width={24} height={150} fill="#5a3418" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={330 + (i % 2) * 120} y={1500 - Math.floor(i / 2) * 40} width={110} height={36} rx={16} fill="#f1e6cc" stroke="#a8743e" strokeWidth={4} />)}
          <rect x={760} y={1330} width={120} height={40} rx={18} fill="#f1e6cc" stroke="#a8743e" strokeWidth={4} /><circle cx={820} cy={1350} r={12} fill="#b8322f" /></S>
      </D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} /></S></D>
      <Look3D lx={70} ly={35} kc="rgba(255,214,150,0.38)" />
    </>;
  }},
  calvary_distant: {frames: 240, amb: 'wind', desc: 'Seen from far away at a dark, cloudy dusk: a bare hill outside the walls of Jerusalem with three empty wooden crosses standing against the sky, a thin break of light in the clouds (the next day He would give His life; no figures, no violence)', render: (f) => {
    const cam: Cam = {from: 250, to: 250, push: [1.0, 1.12]};
    return <>
      <D f={f} cam={cam} k={0.06}><S><SkyG id="cd_s" c={['#2a2a3a', '#5a4a5a', '#a87a6a']} />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={(i * 380 + f * (0.5 + i * 0.15)) % 1900 - 200} cy={400 + i * 90} rx={320} ry={70} fill="#3a3040" opacity={0.6} />)}
        <Sun id="cd_sun" x={750} y={980} r={360} c="#ffd0a0" /></S></D>
      <D f={f} cam={cam} k={0.3} blur={2}><S><rect x={1050} y={1100} width={600} height={160} fill="#4a4050" />{Array.from({length: 7}).map((_, i) => <rect key={i} x={1060 + i * 85} y={1075} width={45} height={30} fill="#4a4050" />)}</S></D>
      <D f={f} cam={cam} k={0.6}><S><path d="M200 1450 C 500 1150 1000 1150 1300 1450 Z" fill="#3a3238" /><rect x={-400} y={1440} width={WORLD + 800} height={900} fill="#2e282e" />
        {[[600, 0.75], [750, 1], [900, 0.75]].map(([x, k]) => <g key={x as number}><rect x={(x as number) - 9 * (k as number)} y={1250 - 300 * (k as number)} width={18 * (k as number)} height={300 * (k as number) + 20} fill="#1e1814" /><rect x={(x as number) - 70 * (k as number)} y={1250 - 230 * (k as number)} width={140 * (k as number)} height={16 * (k as number)} fill="#1e1814" /></g>)}</S></D>
      <Look3D lx={50} ly={50} kc="rgba(255,200,160,0.3)" vig={0.65} warm={0.02} />
    </>;
  }},
  david_wilderness_walk: {frames: 240, amb: 'wind', desc: 'Dusk in the rocky wilderness of Judah: young David, red-bearded and not yet king, walks with his staff and harp slung on his back among the cliffs, looking up at the first evening star (David, later Israel\'s king, wrote Psalm 34)', render: (f) => {
    const cam: Cam = {from: 160, to: 300, push: [1.0, 1.08]};
    return <>
      <D f={f} cam={cam} k={0.08}><S><SkyG id="dww_s" c={['#3a3a7a', '#c07a7a', '#ffc890']} /><circle cx={1150} cy={420} r={10} fill="#fffbe8" /><circle cx={1150} cy={420} r={40} fill="#fffbe8" opacity={0.2} /></S></D>
      <D f={f} cam={cam} k={0.3} blur={3}><S><Ridge id="dww_r" y={1100} amp={240} seed={71} c="#8a6a5a" c2="#b08a70" /><Fog id="dww_f" y={1100} c="#ffd8c0" o={0.45} /></S></D>
      <D f={f} cam={cam} k={0.7}><S><rect x={-400} y={1280} width={WORLD + 800} height={900} fill="#a0806a" /><Boulder id="dww_b1" x={-100} y={1300} w={420} h={380} c="#8a6a58" c2="#5a4438" /><Boulder id="dww_b2" x={1200} y={1300} w={460} h={300} c="#8a6a58" c2="#5a4438" /></S></D>
      <D f={f} cam={cam} k={0.9}>
        <Fig who="david_young" x={walk(f, 520, 820)} ground={1680} s={1.25} arms="hold" expr="wow" seed={2} />
        <S><path d={`M${walk(f, 520, 820) - 110} 1360 q50 -90 10 -160 l-70 160 Z`} fill="none" stroke="#c89040" strokeWidth={10} /></S>
      </D>
      <D f={f} cam={cam} k={1.35} blur={12}><S><Grass x={1400} y={2000} s={2.2} f={f} c="#6a5a3a" /></S></D>
      <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={22} c="#ffe0c0" /></S></D>
      <Look3D lx={75} ly={22} kc="rgba(255,190,140,0.4)" />
    </>;
  }},
};
