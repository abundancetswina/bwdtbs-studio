import {Episode} from '../Engine';
// Look test for the modern clothes and sets (17 Dec 2026); not a story, never posted.
export const MODERN_TEST: Episode = {id: 'modern_test', shots: [
  {id: 'm1_lounge', frames: 60, rig: 'v6', light: 'DAY', set: 'lounge', cam: {pos: [0, 1.5, 5.6], look: [0, 1.1, -0.4], fov: 40}, cast: [{who: 'lutho', p: [-0.5, 0, 0], rot: 0.3, emo: 'neutral', arms: 'gesture'}, {who: 'brother', p: [0.6, 0, -0.1], rot: -0.35, emo: 'joy'}], focus: null},
  {id: 'm2_shop', frames: 60, rig: 'v6', light: 'DAY', set: 'shop', cam: {pos: [0.1, 1.5, 4.6], look: [0.2, 1.2, -1], fov: 40}, cast: [{who: 'lutho', p: [0.2, 0, -1.4], rot: 0, emo: 'sad', holds: 'phone', arms: 'clutch', headPitch: 0.2}], focus: null},
  {id: 'm3_class', frames: 60, rig: 'v6', light: 'DAY', set: 'classroom', cam: {pos: [0, 1.5, 6.4], look: [0, 1.15, -0.4], fov: 40}, cast: [{who: 'learner', p: [-0.55, 0, 0.5], rot: 0.35, emo: 'anxious', holds: 'phone', arms: 'clutch'}, {who: 'learnergirl', p: [0.6, 0, 0.4], rot: -0.35, emo: 'sad'}], focus: null},
  {id: 'm4_bed', frames: 60, rig: 'v6', light: 'NIGHT', set: 'bedroom', cam: {pos: [0.2, 1.5, 5.2], look: [0, 1.0, -0.6], fov: 40}, cast: [{who: 'learnergirl', p: [0.1, 0, 0.1], rot: 0.2, emo: 'sad', holds: 'phone', arms: 'clutch', headPitch: 0.25}], focus: null},
  {id: 'm5_street', frames: 60, rig: 'v6', light: 'GOLD', set: 'street', cam: {pos: [0, 1.6, 6.8], look: [0, 1.6, -2], fov: 42}, cast: [{who: 'ayesha', p: [-0.5, 0, 0.6], rot: 0.5, pose: 'walk', emo: 'neutral'}, {who: 'brother', p: [0.8, 0, 0.2], rot: -0.4, emo: 'joy'}], focus: null},
]};
