import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Rig2, Pose2, Mouth, HandShape, solve2, Hand, LIGHTS} from './Rig2';
import {JESUS2, PETER2, FACE} from './Chars2';
import {P, track, blend, STAND, STAND_RELAXED, KNEEL_ONE, KNEEL, KNEEL_BOW, SIT, BOW, PRAY, OPEN_ARMS, POINT_R, TALK_GESTURE, REACH_R, RECOIL} from './Poses2';
import {walk, blinkAt, breath, easeInOut, easeBack} from './Motion';
import {Lake} from './RigTest';

// Animation testing laboratory (Engine 2.0). One composition, `test` prop picks the test:
// turnaround | poses | faces | mouths | hands | walk | run | kneel | sit | turn | interact | light
// Each test isolates one system so it can be checked without rendering an episode.
export const LAB_TESTS = ['scene', 'proportions', 'turnaround', 'poses', 'faces', 'mouths', 'hands', 'walk', 'run', 'kneel', 'sit', 'turn', 'interact', 'light'];

const Studio: React.FC<{ground: number; night?: boolean; label: string}> = ({ground, night, label}) => (
  <g>
    <defs><linearGradient id="lab_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={night ? '#1c2244' : '#c9c2b8'} /><stop offset="1" stopColor={night ? '#2e3460' : '#ece6da'} /></linearGradient></defs>
    <rect x={-500} y={-500} width={2100} height={3000} fill="url(#lab_bg)" />
    <rect x={-500} y={ground} width={2100} height={1500} fill={night ? '#3a3a58' : '#b8ad98'} />
    {Array.from({length: 23}).map((_, i) => <path key={i} d={`M${-100 + i * 60} ${ground} L${-100 + i * 60} ${ground + 600}`} stroke="#000" opacity={0.06} strokeWidth={2} />)}
    <text x={40} y={90} fontFamily="Poppins" fontWeight={700} fontSize={44} fill={night ? '#fff' : '#3a3030'}>LAB · {label.toUpperCase()}</text>
  </g>
);
const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={26} fill="#3a3030">{t}</text>;

export const Lab: React.FC<{test: string}> = ({test}) => {
  const f = useCurrentFrame();
  const G = 1500;
  let body: React.ReactNode = null;
  const br = breath(f);
  if (test === 'turnaround') {
    const yaws = [0, 0.5, 1, 1.5, 2];
    body = <g>{yaws.map((y, i) => <g key={i}>
      <Rig2 id={'tj' + i} c={JESUS2} x={130 + i * 205} ground={1000} s={0.62} pose={P({yaw: y})} breathe={br} t={f} />
      <Rig2 id={'tp' + i} c={PETER2} x={130 + i * 205} ground={1620} s={0.62} pose={P({yaw: y})} breathe={br} t={f} />
      <Label x={130 + i * 205} y={1700} t={`yaw ${y}`} /></g>)}</g>;
  } else if (test === 'poses') {
    const list: [string, Pose2][] = [['stand', STAND], ['kneel 1', KNEEL_ONE], ['kneel', KNEEL], ['fallen', KNEEL_BOW], ['sit', SIT], ['bow', BOW], ['pray', PRAY], ['open', OPEN_ARMS], ['point', POINT_R], ['reach', REACH_R], ['recoil', RECOIL], ['talk', TALK_GESTURE]];
    body = <g>{list.map(([n, p], i) => { const x = 140 + (i % 4) * 265, g = 640 + Math.floor(i / 4) * 560;
      return <g key={n}>{n === 'sit' && <rect x={x - 70} y={g - 70} width={140} height={70} fill="#7a5a3e" stroke="#1a1418" strokeWidth={4} />}
        <Rig2 id={'p' + i} c={i % 2 ? PETER2 : JESUS2} x={x} ground={g} s={0.56} pose={{...p, yaw: 0.62, seat: n === 'sit' ? 70 / 0.56 : p.seat}} breathe={br} t={f} />
        <Label x={x} y={g + 40} t={n} /></g>; })}</g>;
  } else if (test === 'faces') {
    const names = Object.keys(FACE);
    body = <g>{names.map((n, i) => { const x = 170 + (i % 3) * 370, g = 360 + Math.floor(i / 3) * 390;
      return <g key={n}><defs><clipPath id={'fcc' + i}><rect x={x - 180} y={g - 190} width={360} height={360} rx={20} /></clipPath></defs>
        <rect x={x - 180} y={g - 190} width={360} height={360} rx={20} fill="#ddd5c8" />
        <g clipPath={`url(#fcc${i})`}><g transform={`translate(${x} ${g}) scale(1.7) translate(${-x} ${-g})`}>
        <Rig2 id={'fc' + i} c={i % 2 ? PETER2 : JESUS2} x={x} ground={g + (i % 2 ? 300 : 334)} s={0.75} pose={P({...FACE[n], yaw: 0.25})} blink={false} t={f} /></g></g>
        <Label x={x} y={g + 155} t={n} /></g>; })}</g>;
  } else if (test === 'mouths') {
    const ms: Mouth[] = ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    body = <g>{ms.map((m, i) => { const x = 190 + (i % 3) * 350, g = 400 + Math.floor(i / 3) * 420;
      return <g key={m}><defs><clipPath id={'mc' + i}><rect x={x - 160} y={g - 160} width={320} height={320} rx={20} /></clipPath></defs>
        <rect x={x - 160} y={g - 160} width={320} height={320} rx={20} fill="#ddd5c8" />
        <g clipPath={`url(#mc${i})`}><g transform={`translate(${x} ${g}) scale(2.4) translate(${-x} ${-g})`}><Rig2 id={'m' + i} c={JESUS2} x={x} ground={g + 300} s={0.7} pose={P({yaw: 0.15})} mouth={m} t={f} /></g></g>
        <Label x={x} y={g + 200} t={m} /></g>; })}</g>;
  } else if (test === 'hands') {
    const hs: HandShape[] = ['relax', 'open', 'point', 'fist', 'grip', 'pray'];
    body = <g>{hs.map((h, i) => { const x = 220 + (i % 3) * 320, g = 500 + Math.floor(i / 3) * 560;
      return <g key={h}><rect x={x - 140} y={g - 160} width={280} height={400} rx={20} fill="#ddd5c8" />
        <path d={`M${x} ${g - 150} L${x} ${g - 30}`} stroke="#1a1418" strokeWidth={34} strokeLinecap="round" /><path d={`M${x} ${g - 150} L${x} ${g - 30}`} stroke="#9a6644" strokeWidth={22} strokeLinecap="round" />
        <Hand p={[x, g - 30]} dir={0} shape={h} r={60} skin="#9a6644" shade="#784c30" flip={1} />
        <Label x={x} y={g + 220} t={h} /></g>; })}</g>;
  } else if (test === 'walk' || test === 'run') {
    const run = test === 'run', s = 0.95;
    const w = walk(f % 150, {f0: 0, f1: 150, x0: -150, x1: 1230, ground: G, s, hip: 10, period: run ? 16 : 30, lift: run ? 46 : 22});
    const swing = w.swing;
    const p = P({yaw: 0.85, lean: run ? 14 : 3, armL: {a: (run ? 48 : 22) * -swing, b: run ? 85 : 18}, armR: {a: (run ? 48 : 22) * swing, b: run ? 85 : 18}, smile: 0.4});
    body = <Rig2 id="wk" c={run ? PETER2 : JESUS2} x={w.x} ground={G} s={s} pose={p} feet={w.feet ? {l: [w.feet.l[0], w.feet.l[1] - w.feet.liftL * s], r: [w.feet.r[0], w.feet.r[1] - w.feet.liftR * s]} : undefined} bob={w.bob * (run ? 2 : 1)} breathe={br} wind={run ? 0.8 : 0.3} t={f} />;
  } else if (test === 'kneel') {
    // stand -> (anticipation: weight shifts, slight dip) -> one knee -> both knees -> bowed (Peter, Luke 5:8) -> looks up
    const pose = track(f, [
      [0, P({...STAND, yaw: 0.6, ...FACE.surprise})],
      [14, P({...STAND, yaw: 0.6, lean: -4, ...FACE.surprise, armL: {a: 20, b: 40}, armR: {a: 20, b: 40}}), 10],
      [36, P({...KNEEL_ONE, yaw: 0.6, ...FACE.fear}), 20, easeInOut],
      [56, P({...KNEEL, yaw: 0.6, ...FACE.fear}), 18],
      [80, P({...KNEEL_BOW, yaw: 0.6}), 22],
      [125, P({...KNEEL, yaw: 0.6, ...FACE.wonder, nod: -14, lookY: -0.7, armL: {a: 22, b: 60, hand: 'open'}, armR: {a: 22, b: 60, hand: 'open'}}), 26],
    ]);
    body = <Rig2 id="kn" c={PETER2} x={560} ground={G} s={1.25} pose={pose} breathe={breath(f, 2, pose.worry > 0.7 ? 1.8 : 1)} blink={blinkAt(f, 4, [50])} t={f} />;
  } else if (test === 'sit') {
    const pose = track(f, [
      [0, P({...STAND, yaw: 0.65})],
      [12, P({...STAND, yaw: 0.65, lean: 16, armL: {a: 30, b: 20}, armR: {a: 30, b: 20}}), 12],                  // anticipation: lean forward, hands reach back
      [40, P({...SIT, yaw: 0.65, seat: 125, lean: 8}), 26],
      [52, P({...SIT, yaw: 0.65, seat: 125}), 10, easeBack],                                                          // settle
      [100, P({...SIT, yaw: 0.65, seat: 125, lean: 18, armL: {a: 26, b: 30}, armR: {a: 26, b: 30}}), 14],          // lean to stand
      [128, P({...STAND, yaw: 0.65}), 26],
    ]);
    body = <g><rect x={430} y={G - 125 * 1.2} width={260} height={125 * 1.2} fill="#7a5a3e" stroke="#1a1418" strokeWidth={6} /><Rig2 id="st" c={JESUS2} x={540} ground={G} s={1.2} pose={pose} breathe={br} t={f} /></g>;
  } else if (test === 'turn') {
    const y = f < 20 ? 0 : f < 120 ? 2 * easeInOut((f - 20) / 100) : 2 - 2 * easeInOut(Math.min(1, (f - 120) / 30));
    body = <Rig2 id="tn" c={JESUS2} x={540} ground={G} s={1.4} pose={P({yaw: y, ...FACE.peace})} breathe={br} t={f} wind={0.4} />;
  } else if (test === 'interact') {
    // Jesus walks up, Peter turns; Jesus' hand rests on Peter's shoulder (contact follows Peter's breathing), then an embrace
    const ps = 1.0, js = 1.0;
    const pPose = track(f, [[0, P({yaw: 0.3, ...FACE.doubt})], [40, P({yaw: -0.6, ...FACE.surprise})], [90, P({yaw: -0.6, ...FACE.joy, armL: {a: 60, b: 70, hand: 'open'}, armR: {a: 50, b: 80, hand: 'open'}})]]);
    const pIn = {c: PETER2, x: 700, ground: G, s: ps, pose: pPose, breathe: breath(f, 3)};
    const pJ = solve2(pIn);
    const reach = Math.min(1, Math.max(0, (f - 50) / 18)), hug = Math.min(1, Math.max(0, (f - 95) / 20));
    const jx = 300 + 190 * easeInOut(Math.min(1, f / 45)) + 40 * hug;
    const jBase = P({yaw: 0.6, ...FACE.compassion});
    const jFK = solve2({c: JESUS2, x: jx, ground: G, s: js, pose: jBase});
    const tR: [number, number] = [jFK.wrR[0] + (pJ.shL[0] + 6 - jFK.wrR[0]) * reach, jFK.wrR[1] + (pJ.shL[1] + 4 - jFK.wrR[1]) * reach];
    const tL: [number, number] = [jFK.wrL[0] + (pJ.shR[0] - 20 - jFK.wrL[0]) * hug, jFK.wrL[1] + (pJ.shR[1] + 40 - jFK.wrL[1]) * hug];
    const jPose = blend(jBase, P({...jBase, ...FACE.joy, yaw: 0.6, lean: 8}), hug);
    jPose.armR = {a: 0, b: 0, hand: reach > 0.6 ? 'grip' : 'open', target: tR};
    if (hug > 0) jPose.armL = {a: 0, b: 0, hand: 'open', target: tL};
    body = <g><Rig2 id="ip" {...pIn} blink={blinkAt(f, 5, [40])} t={f} /><Rig2 id="ij" c={JESUS2} x={jx} ground={G} s={js} pose={jPose} breathe={breath(f, 1)} blink={blinkAt(f, 2)} t={f} /></g>;
  } else if (test === 'scene') {
    // the new cast inside a painted set (look check against Season 1/2)
    const pPose = P({...KNEEL, yaw: -0.6, ...FACE.wonder, nod: -10, lookY: -0.6, lookX: -0.5, armL: {a: 22, b: 60, hand: 'open'}, armR: {a: 22, b: 60, hand: 'open'}});
    const pIn = {c: PETER2, x: 720, ground: 1520, s: 1.3, pose: pPose, breathe: breath(f, 3)};
    const pJ = solve2(pIn);
    const jPose = P({yaw: 0.55, ...FACE.compassion, lookY: 0.5, nod: 8, armR: {a: 0, b: 0, hand: 'open', target: [pJ.shL[0] + 6, pJ.shL[1] + 4]}, armL: {a: 14, b: 40, hand: 'relax'}});
    body = <g><Lake f={f} /><Rig2 id="sp" {...pIn} light={LIGHTS.dawn} t={f} wind={0.3} /><Rig2 id="sj" c={JESUS2} x={420} ground={1500} s={1.3} pose={jPose} light={LIGHTS.dawn} breathe={br} t={f} wind={0.3} />
      <rect width={1080} height={1920} fill="#ff9a50" opacity={0.06} /></g>;
  } else if (test === 'light') {
    // the same pose under each scene light preset (reference comparison)
    const names = ['studio', 'day', 'dawn', 'lamp', 'night'];
    const bg: Record<string, string> = {studio: '#c9c2b8', day: '#9ac0e0', dawn: '#e8a888', lamp: '#3a2418', night: '#1c2448'};
    body = <g>{names.map((n, i) => { const x = 120 + (i % 3) * 420, g = 860 + Math.floor(i / 3) * 820;
      return <g key={n}><rect x={x - 170} y={g - 700} width={340} height={760} rx={18} fill={bg[n]} />
        <Rig2 id={'lt' + i} c={i % 2 ? PETER2 : JESUS2} x={x} ground={g} s={1.0} pose={P({yaw: 0.35, ...FACE.peace})} light={LIGHTS[n]} t={f} />
        <Label x={x} y={g + 45} t={n} /></g>; })}</g>;
  } else if (test === 'proportions') {
    // height chart: head share of total height per character
    body = <g>{[JESUS2, PETER2].map((c, i) => { const x = 330 + i * 420, g = 1500, sc = 1.6;
      const j = solve2({c, x, ground: g, s: sc, pose: P({yaw: 0.2})});
      const top = j.head[1] - c.headR * sc * 1.2, chin = j.head[1] + c.headR * sc * 1.02, h = g - top;
      return <g key={i}><Rig2 id={'pr' + i} c={c} x={x} ground={g} s={sc} pose={P({yaw: 0.2})} light={LIGHTS.studio} t={f} />
        <path d={`M${x + 190} ${top} L${x + 190} ${g} M${x + 175} ${top} L${x + 205} ${top} M${x + 175} ${chin} L${x + 205} ${chin} M${x + 175} ${g} L${x + 205} ${g}`} stroke="#3a3030" strokeWidth={4} />
        <Label x={x} y={g + 60} t={`${c.name}: head ${Math.round(((chin - top) / h) * 100)}% of height`} /></g>; })}</g>;
  }
  return <AbsoluteFill style={{background: '#000'}}><svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <Studio ground={test === 'turnaround' || test === 'proportions' || test === 'poses' || test === 'faces' || test === 'mouths' || test === 'hands' ? 3000 : G} label={test} night={false} />
    {test === 'turnaround' && <><rect x={-500} y={1000} width={2100} height={8} fill="#b8ad98" /><rect x={-500} y={1620} width={2100} height={8} fill="#b8ad98" /></>}
    {body}
  </svg></AbsoluteFill>;
};
export const _keep = [STAND_RELAXED];
