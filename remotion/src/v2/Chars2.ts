import {Char2, Pose2} from './Rig2';

// Character library for rig v2 (see docs/engine-v2/CHARACTER_BIBLE.md).
export const JESUS2: Char2 = {
  name: 'Jesus', skin: '#b07a52', skinShade: '#8e5c3c', iris: '#4a2c18', brows: '#2e1e14',
  hair: '#3a2618', hairStyle: 'long', beard: '#3a2618', beardStyle: 'short',
  robe: '#efe6d2', robeShade: '#c9bca0', robeLen: 0.92, mantle: '#3f6aa0', mantleShade: '#2c4c78', sleeve: 'long',
  headR: 58, neck: 14, torso: 176, shoulderW: 52, hipW: 26, thigh: 98, shin: 94, upper: 84, fore: 80, hand: 13, posture: 0,
};
export const PETER2: Char2 = {
  name: 'Peter', skin: '#9a6644', skinShade: '#784c30', iris: '#3a2416', brows: '#231812',
  hair: '#2a1e16', hairStyle: 'curly', beard: '#3e3028', beardStyle: 'full',
  robe: '#8a6446', robeShade: '#664830', robeLen: 0.55, belt: '#c9a46a', sleeve: 'rolled',
  headR: 62, neck: 10, torso: 160, shoulderW: 64, hipW: 32, thigh: 86, shin: 82, upper: 80, fore: 78, hand: 15.5, posture: 1,
};

export const FACE: Record<string, Partial<Pose2>> = {
  peace: {brow: 0.1, worry: 0, lid: 0.25, smile: 0.5},
  joy: {brow: 0.5, worry: 0, lid: 0.05, smile: 1},
  compassion: {brow: 0.25, worry: 0.55, lid: 0.18, smile: 0.35},
  fear: {brow: 0.75, worry: 0.95, lid: 0, smile: -0.6},
  doubt: {brow: -0.2, worry: -0.4, lid: 0.32, smile: -0.2},
  surprise: {brow: 1, worry: 0.2, lid: 0, smile: 0},
  wonder: {brow: 0.85, worry: 0.35, lid: 0, smile: 0.6},
  grief: {brow: 0.1, worry: 1, lid: 0.5, smile: -0.8},
  determination: {brow: -0.45, worry: -0.6, lid: 0.18, smile: 0.1},
  confusion: {brow: 0.4, worry: -0.3, lid: 0.1, smile: -0.2},
};
