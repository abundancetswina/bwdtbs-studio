import {CharSpec, Pose} from './Rig';

// Animation Engine 2.0 — character library (Phase 1: Jesus and Peter).
// Each character has its own proportions, silhouette and features (not a recolour of one template).
// Skin tones are Middle-Eastern / Mediterranean browns; see CHARACTER_BIBLE.md for the full sheets.

export const JESUS: CharSpec = {
  name: 'Jesus', skin: '#a8744e', tunic: '#f1e9d6', sash: '#3f6aa0', brows: '#3a2618',
  hair: '#3a2618', hairStyle: 'long', beard: '#3a2618', beardStyle: 'short', nose: 'button',
  headR: 88, bodyW: 116, bodyH: 238, thigh: 74, shin: 70, upper: 86, fore: 82, hand: 13, sleeve: 'long',
};
export const PETER: CharSpec = {
  name: 'Peter', skin: '#9a6a46', tunic: '#8a6446', tunic2: '#6e4e34', belt: '#c9a46a', brows: '#2a1e16',
  hair: '#2a1e16', hairStyle: 'curly', beard: '#4a3a30', beardStyle: 'full', nose: 'broad',
  headR: 94, bodyW: 152, bodyH: 214, thigh: 64, shin: 60, upper: 82, fore: 80, hand: 16, sleeve: 'rolled',
};

// expression presets (face + small posture cues); combine with arm poses
export const EXPR: Record<string, Partial<Pose>> = {
  peace: {brow: 0.1, worry: 0, lid: 0.25, smile: 0.45, headTilt: 3},
  joy: {brow: 0.5, worry: 0, lid: 0, smile: 1},
  compassion: {brow: 0.25, worry: 0.55, lid: 0.15, smile: 0.35, headTilt: 6},
  fear: {brow: 0.7, worry: 0.9, lid: 0, smile: -0.6},
  doubt: {brow: -0.2, worry: -0.4, lid: 0.3, smile: -0.2, headTilt: -5},
  surprise: {brow: 1, worry: 0.2, lid: 0, smile: 0},
  wonder: {brow: 0.8, worry: 0.35, lid: 0, smile: 0.6},
  grief: {brow: 0.1, worry: 1, lid: 0.45, smile: -0.8, headTilt: 8},
  determination: {brow: -0.4, worry: -0.6, lid: 0.15, smile: 0.1},
  confusion: {brow: 0.4, worry: -0.3, lid: 0.1, smile: -0.2, headTilt: -10},
};
