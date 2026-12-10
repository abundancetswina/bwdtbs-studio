import React from 'react';
import {AbsoluteFill} from 'remotion';
import {D, S, Cam} from '../Kit';
import {WORLD, H} from '../Scenes';
import {Actor, Emo} from './Actor';
import {LIGHTS, LightP} from './Light';
import {interpolate, Easing} from 'remotion';
import {Sky, Mountains, Ground, House, OliveTree, PalmTree, Well, Stall, Chicken, Graded, Air} from './World';
import {Dust} from '../Kit';

const ez = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)} as const;

// the village street set, lit by one preset; `mid` and `front` are the actors
const Street: React.FC<{L: LightP; f: number; cam: Cam; id: string; mid?: React.ReactNode; front?: React.ReactNode; fg?: boolean}> = ({L, f, cam, id, mid, front, fg = true}) => <Graded L={L}>
  <D f={f} cam={cam} k={0.04}><S><Sky L={L} id={id + 'sky'} f={f} /></S></D>
  <D f={f} cam={cam} k={0.14}><S><Mountains L={L} y={1000} seed={3} k={0.1} id={id + 'm1'} /><Mountains L={L} y={1060} seed={9} k={0.3} id={id + 'm2'} />
    <path d="M500 1080 Q760 760 1080 1080 Z" fill="#a89270" opacity={0.9} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <House key={i} L={L} id={`${id}t${i}`} x={600 + i * 52 - (i % 3) * 8} y={1000 - Math.sin(i / 6 * Math.PI) * 170 + 30} w={46} h={40 + (i % 2) * 18} d={14} k={0.05} clutter={false} door={false} win={0} stone={false} />)}
    <Air L={L} k={0.25} /></S></D>
  <D f={f} cam={cam} k={0.32}><S>
    <Ground L={L} y={1080} id={id + 'g0'} road={false} />
    {[0, 1, 2, 3, 4, 5].map((i) => <House key={i} L={L} id={`${id}f${i}`} x={-300 + i * 330} y={1110 - (i % 2) * 14} w={250 + (i % 3) * 40} h={190 + (i % 2) * 70} d={60} k={0.35} clutter={i % 2 === 0} win={i % 2} door={i % 3 !== 1} />)}
    <OliveTree L={L} x={1180} y={1100} s={0.5} f={f} k={0.4} />
    <Air L={L} k={0.55} />
  </S></D>
  <D f={f} cam={cam} k={0.58}><S>
    <Ground L={L} y={1190} id={id + 'g1'} />
    <House L={L} id={id + 'h1'} x={-260} y={1250} w={420} h={600} d={100} stairs awning="#2e7a78" win={2} />
    <House L={L} id={id + 'h2'} x={1130} y={1240} w={420} h={560} d={100} win={2} door={false} />
    <Stall L={L} x={1010} y={1290} s={0.8} />
    <PalmTree L={L} x={330} y={1240} s={0.9} f={f} />
    <Well L={L} x={560} y={1290} s={0.62} />
  </S></D>
  <D f={f} cam={cam} k={0.78}><S>{mid}
    <Chicken L={L} x={430} y={1470} f={f} s={0.8} seed={1} /><Chicken L={L} x={500} y={1500} f={f} s={0.75} seed={4} /><Chicken L={L} x={1150} y={1480} f={f} s={0.8} seed={2} />
  </S></D>
  <D f={f} cam={cam} k={0.95}><S>{front}</S></D>
  {fg && <D f={f} cam={cam} k={1.35} blur={12}><S><path d="M-300 2100 Q-100 1800 200 1840 L260 2100 Z" fill="#5a4a30" /><OliveTree L={L} x={1480} y={2300} s={1.4} f={f} /></S></D>}
  <D f={f} cam={cam} k={0.6}><S><Dust f={f} n={26} c={L.name === 'sunset' ? '#ffd8a0' : '#fff6e0'} /></S></D>
</Graded>;


type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};
const walk2 = (f: number, a: number, b: number) => interpolate(f, [0, 240], [a, b]);
const still: Cam = {from: 210, to: 210, push: [1, 1]};

export const LAB: Record<string, Sc> = {
  ka_day_street: {frames: 240, amb: 'crowd', desc: 'KA lab: daylight village street (Judea), Jesus speaks with the rich young ruler, villagers and market around them', render: (f) => {
    const L = LIGHTS.day, cam: Cam = {from: 180, to: 300, push: [1.0, 1.08]};
    return <Street L={L} f={f} cam={cam} id="kd"
      mid={<>
        <Actor who="villwoman" x={1060} y={1430} s={0.6} f={f} light={L} emo="neutral" arms="reach" id="kdvw" />
        <Actor who="villager" x={walk2(f, 300, 420)} y={1440} s={0.6} f={f} pose="walk" light={L} emo="neutral" prop="staff" arms="down" id="kdv" />
        <Actor who="mother" x={1240} y={1470} s={0.62} f={f} light={L} emo="surprised" face={-1} id="kdm" />
        <Actor who="child" x={1170} y={1480} s={0.62} f={f} light={L} emo="joy" arms="point" face={-1} id="kdc" />
        <Actor who="peter" x={420} y={1520} s={0.72} f={f} light={L} emo="anxious" id="kdp" />
        <Actor who="john" x={560} y={1540} s={0.72} f={f} light={L} emo="neutral" id="kdj" />
      </>}
      front={<>
        <Actor who="jesus" x={620} y={1800} s={1.12} f={f} light={L} emo="compassion" talk={f % 120 < 70} arms="open" id="kdjs" />
        <Actor who="ruler" x={960} y={1820} s={1.1} f={f} light={L} emo="confident" arms="heart" face={-1} id="kdr" />
      </>} />;
  }},
  ka_sunset_street: {frames: 240, amb: 'wind', desc: 'KA lab: the same street at sunset; the ruler walks away sad while Jesus watches with love', render: (f) => {
    const L = LIGHTS.sunset, cam: Cam = {from: 300, to: 200, push: [1.1, 1.0], y0: -140};
    const rx = interpolate(f, [0, 240], [880, 1010]);
    return <Street L={L} f={f} cam={cam} id="ks"
      mid={<>
        <Actor who="ruler" x={rx} y={interpolate(f, [0, 240], [1500, 1430])} s={interpolate(f, [0, 240], [0.78, 0.6])} f={f} pose="walk" light={L} emo="sad" face={1} id="ksr" headTilt={6} />
        <Actor who="peter" x={1150} y={1560} s={0.78} f={f} light={L} emo="anxious" face={-1} id="ksp" />
      </>}
      front={<>
        <Actor who="jesus" x={520} y={1820} s={1.15} f={f} light={L} emo="love" gaze={[0.8, -0.1]} id="ksj" />
        <Actor who="james" x={330} y={1850} s={1.05} f={f} light={L} emo="sad" gaze={[0.8, 0]} id="ksja" />
      </>} />;
  }},
  ka_run_kneel: {frames: 240, amb: 'wind', desc: 'KA lab: low tracking shot, the ruler runs down the road and drops to his knees before Jesus', render: (f) => {
    const L = LIGHTS.day, cam: Cam = {from: 0, to: 0, push: [1.14, 1.2], y0: -160, keys: [[0, -120], [60, 180], [112, 520], [170, 560]]};
    const kneelT = interpolate(f, [92, 122], [0, 1], ez);
    const rx = interpolate(f, [0, 110, 130], [60, 840, 870], {extrapolateRight: 'clamp'});
    return <Street L={L} f={f} cam={cam} id="kr" fg={false}
      mid={<Actor who="peter" x={1230} y={1520} s={0.72} f={f} light={L} emo="surprised" face={-1} id="krp" />}
      front={<>
        <Actor who="jesus" x={1130} y={1800} s={1.12} f={f} light={L} emo={kneelT > 0.5 ? 'compassion' : 'neutral'} gaze={[-0.7, kneelT * 0.6]} face={-1} id="krj" />
        <Actor who="ruler" x={rx} y={1830} s={1.12} f={f} pose="run" pose2="kneel" poseT={kneelT} phase={f} light={L} emo="anxious" emo2="surprised" mixT={kneelT * 0.4} arms={kneelT > 0.6 ? 'pray' : 'down'} id="krr" gaze={[0.8, -0.4 * kneelT]} />
        {f < 125 && [0, 1, 2, 3, 4].map((i) => { const age = (f - i * 6) % 30, px = interpolate(f - age, [0, 110], [60, 840], {extrapolateRight: 'clamp'}) - 20;
          return <ellipse key={i} cx={px - age * 2} cy={1830 - age * 1.6} rx={14 + age * 2} ry={8 + age} fill="#e8d4b0" opacity={Math.max(0, 0.6 - age / 30)} />; })}
        {f >= 118 && f < 160 && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={870 + (i - 1.5) * (f - 118) * 3} cy={1830 - (f - 118) * 0.8} rx={20 + (f - 118) * 1.5} ry={10 + (f - 118) * 0.6} fill="#e8d4b0" opacity={Math.max(0, 0.6 - (f - 118) / 50)} />)}
      </>} />;
  }},
  ka_love_close: {frames: 240, amb: 'room', desc: 'KA lab: slow push-in; the kneeling ruler looks up, and Jesus looks at him and loves him (Mark 10:21)', render: (f) => {
    const L = LIGHTS.day, cam: Cam = {from: 330, to: 370, push: [1.04, 1.2], y0: -380};
    const t = interpolate(f, [40, 140], [0, 1], ez);
    return <Street L={L} f={f} cam={cam} id="kl" fg={false}
      mid={<Actor who="peter" x={1240} y={1560} s={0.78} f={f} light={L} emo="neutral" face={-1} id="klp" />}
      front={<>
        <Actor who="jesus" x={1010} y={1720} s={1.6} f={f} light={L} emo="neutral" emo2="love" mixT={t} gaze={[-0.8, 0.55]} face={-1} id="klj" arms="down" headTilt={-5 * t} />
        <Actor who="ruler" x={700} y={1760} s={1.6} f={f} pose="kneel" light={L} emo="anxious" emo2="surprised" mixT={t * 0.5} arms="pray" gaze={[0.8, -0.8]} id="klr" />
      </>} />;
  }},
  ka_lineup: {frames: 120, amb: 'room', desc: 'KA lab: eight-character lineup in daylight', render: (f) => {
    const L = LIGHTS.day;
    const top = ['ruler', 'jesus', 'peter', 'james'], bot = ['john', 'mother', 'child', 'elder'];
    return <>
      <D f={f} cam={still} k={1}><S>
        <defs><linearGradient id="lu_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2e8d2" /><stop offset="1" stopColor="#e2d2b0" /></linearGradient></defs>
        <rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="url(#lu_bg)" />
        <rect x={-400} y={1000} width={WORLD + 800} height={18} fill="#cbb48a" /><rect x={-400} y={1560} width={WORLD + 800} height={18} fill="#cbb48a" />
        {top.map((w, i) => <Actor key={w} who={w} x={415 + i * 225} y={1000} s={0.92} f={f} light={L} emo={w === 'jesus' ? 'compassion' : w === 'ruler' ? 'confident' : 'neutral'} />)}
        {bot.map((w, i) => <Actor key={w} who={w} x={415 + i * 225} y={1560} s={0.92} f={f + 30} light={L} emo={w === 'child' ? 'joy' : 'neutral'} />)}
      </S></D>
    </>;
  }},
  ka_jesus_faces: {frames: 120, amb: 'room', desc: 'KA lab: Jesus expression sheet (compassion, love, joy, sad, surprised, stern)', render: (f) => {
    const L = LIGHTS.day;
    const emos: Emo[] = ['compassion', 'love', 'joy', 'sad', 'surprised', 'stern'];
    return <>
      <D f={f} cam={still} k={1}><S>
        <rect x={-400} y={-200} width={WORLD + 800} height={H + 400} fill="#e9dcc0" />
        {emos.map((e, i) => { const cx = 485 + (i % 2) * 530, cy = 520 + Math.floor(i / 2) * 560; return <g key={e}>
          <defs><clipPath id={`jfc${i}`}><rect x={cx - 250} y={cy - 250} width={500} height={500} rx={30} /></clipPath></defs>
          <rect x={cx - 250} y={cy - 250} width={500} height={500} rx={30} fill="#f6efe0" />
          <g clipPath={`url(#jfc${i})`}><Actor who="jesus" x={cx} y={cy + 820} s={2.0} f={60} light={L} emo={e} blink={false} id={`jf${i}`} /></g>
          <text x={cx} y={cy + 230} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={36} fill="#5a4630">{e}</text>
        </g>; })}
      </S></D>
    </>;
  }},
};
