import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {World} from '../Kit3D';
import {Actor6} from './Actor6';
import {Actor7} from './Actor7';
import {Emo} from './Actor5';

// Style test (19 Dec 2026): the same character on the current rig (v6) and the upgraded rig (v7), in turnaround, expressions and poses.
// v7 gets its rim light (part of the upgrade); everything else (camera, sky, sun) is identical so the comparison is fair.
const SKY = {top: '#2a2436', mid: '#5a4a52', horizon: '#9a7a68', sun: [-6, 9, 9] as [number, number, number], sunColor: '#ffe2bc', sunI: 2.6, amb: 1.25, fog: [60, 120] as [number, number]};
const SKY6 = {...SKY, top: '#e8dcc8', mid: '#efe4d2', horizon: '#f6eee0', sunColor: '#fff4e0', sunI: 2.2, amb: 1.9};
export const CastCompare: React.FC<{who: string; mode?: 'turn' | 'faces' | 'poses'; rig?: 'v6' | 'v7'}> = ({who, mode = 'turn', rig = 'v7'}) => {
  const f = useCurrentFrame() + 40; const v7 = rig === 'v7'; const A: React.FC<any> = v7 ? Actor7 : Actor6;
  (globalThis as any).KA_RIM = v7 ? {c: '#ffc890', k: 0.85, d: [0.6, 0.55, -0.75]} : undefined;
  const sky = SKY, bg = '#3a3036'; // one backdrop for both rigs: a mid-dark studio, so light and shading can be compared
  const floor = <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#6a5a50" /></mesh>;
  const rimL = v7 && <directionalLight position={[6, 6, -8]} intensity={1.3} color="#ffc890" />;
  if (mode === 'faces') {
    const E: Emo[] = ['neutral', 'joy', 'love', 'sad', 'surprised', 'stern'];
    const shot = {from: [0, 1.66, 4.6] as [number, number, number], to: [0, 1.66, 4.6] as [number, number, number], look: [0, 1.6, 0] as [number, number, number], fov: 21, frames: 1};
    return <AbsoluteFill style={{background: bg}}><World f={f} shot={shot} sky={sky} dust={false} grade="none">{floor}{rimL}
      {E.map((e, i) => <A key={e} who={who} p={[-1.5 + i * 0.6, 0, 0]} rot={(i - 2.5) * -0.08} f={f + i * 7} emo={e} id={'cf' + i} gaze={[0, 0]} headPitch={e === 'sad' ? 0.12 : e === 'surprised' ? -0.06 : 0} />)}
    </World></AbsoluteFill>;
  }
  if (mode === 'poses') {
    const P: any[] = [{pose: 'stand'}, {pose: 'walk', ff: 8}, {pose: 'run', ff: 5}, {pose: 'kneel', arms: 'pray'}, {arms: 'open', emo: 'joy'}, {arms: 'point', emo: 'confident'}, {arms: 'offer', emo: 'love'}];
    const shot = {from: [0, 1.0, 7.4] as [number, number, number], to: [0, 1.0, 7.4] as [number, number, number], look: [0, 0.92, 0] as [number, number, number], fov: 26, frames: 1};
    return <AbsoluteFill style={{background: bg}}><World f={f} shot={shot} sky={sky} dust={false} grade="none">{floor}{rimL}
      {P.map((o, i) => <A key={i} who={who} p={[-2.7 + i * 0.9, 0, 0]} rot={o.pose === 'walk' || o.pose === 'run' ? 0.9 : 0.25} f={(o.ff ?? 0) + f} pose={o.pose ?? 'stand'} arms={o.arms ?? 'down'} emo={o.emo ?? 'neutral'} id={'cp' + i} />)}
    </World></AbsoluteFill>;
  }
  const shot = {from: [0, 1.0, 6.2] as [number, number, number], to: [0, 1.0, 6.2] as [number, number, number], look: [0, 0.95, 0] as [number, number, number], fov: 26, frames: 1};
  return <AbsoluteFill style={{background: bg}}><World f={f} shot={shot} sky={sky} dust={false} grade="none">{floor}{rimL}
    {[0, 0.75, Math.PI / 2, Math.PI].map((r, i) => <A key={i} who={who} p={[-1.65 + i * 1.1, 0, 0]} rot={r} f={f + i * 5} emo="neutral" id={'cs' + i} gaze={[0, 0]} />)}
  </World></AbsoluteFill>;
};
