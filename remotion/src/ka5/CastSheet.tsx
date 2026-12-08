import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {World} from '../Kit3D';
import {Actor5, Emo} from './Actor5';

// KA v5 cast sheet: one character in four views (front, three-quarter, side, back), or six expressions.
const SKY = {top: '#e8dcc8', mid: '#efe4d2', horizon: '#f6eee0', sun: [-6, 10, 12] as [number, number, number], sunColor: '#fff4e0', sunI: 2.2, amb: 1.9, fog: [60, 120] as [number, number]};
export const CastSheet: React.FC<{who: string; mode?: 'turn' | 'faces'}> = ({who, mode = 'turn'}) => {
  const f = useCurrentFrame() + 40;
  if (mode === 'faces') {
    const E: Emo[] = ['neutral', 'joy', 'love', 'sad', 'surprised', 'anxious'];
    const shot = {from: [0, 1.62, 4.4] as [number, number, number], to: [0, 1.62, 4.4] as [number, number, number], look: [0, 1.55, 0] as [number, number, number], fov: 22, frames: 1};
    return <AbsoluteFill style={{background: '#efe4d2'}}><World f={f} shot={shot} sky={SKY} dust={false} grade="none">
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#e4d6be" /></mesh>
      {E.map((e, i) => <Actor5 key={e} who={who} p={[-1.5 + i * 0.6, 0, 0]} rot={0} f={f + i * 7} emo={e} id={'cf' + i} gaze={[0, 0]} />)}
    </World></AbsoluteFill>;
  }
  const shot = {from: [0, 1.0, 6.2] as [number, number, number], to: [0, 1.0, 6.2] as [number, number, number], look: [0, 0.95, 0] as [number, number, number], fov: 26, frames: 1};
  return <AbsoluteFill style={{background: '#efe4d2'}}><World f={f} shot={shot} sky={SKY} dust={false} grade="none">
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#e4d6be" /></mesh>
    {[0, 0.75, Math.PI / 2, Math.PI].map((r, i) => <Actor5 key={i} who={who} p={[-1.65 + i * 1.1, 0, 0]} rot={r} f={f + i * 5} emo="neutral" id={'cs' + i} gaze={[0, 0]} />)}
  </World></AbsoluteFill>;
};
