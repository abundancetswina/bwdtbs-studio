import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q70_mouth.json';
import shapes from './q70_shapes.json';

// Genesis: The Tower of Babel (Genesis 11:1-9; Philippians 2:9). Timings fit q70_segs.json (30 fps). Rig v7 on every shot with people.
// The plain of Shinar = the `wild` desert set. New props (23 Dec 2026): 'tower' (stepped mud-brick tower, inspired by Mesopotamian
// ziggurats, never claimed as the real one) and 'bricks' (Genesis 11:3), plus holds: 'brick'. God the Father only as light (`beam`), never a figure.
// "Picture a builder calling for bricks" is labelled staging. The builders are generic villagers from CAST5.
const TW: V3 = [-20, 0, -48];
const TOWER = (o: number | [number, number][] = 0.72) => ({k: 'tower' as const, p: TW, o, s: 0.6});
const BR = (x: number, z: number, r = 0) => ({k: 'bricks' as const, p: [x, 0, z] as V3, r});
const beam = (x: number, y: number, z: number) => ({k: 'beam' as const, p: [x, y, z] as V3});
const UP = Math.PI; // facing the tower (-z)
const A = (who: string, x: number, z: number, o: Partial<Act> = {}): Act => ({who, p: [x, 0, z], rot: UP, emo: 'neutral', ...o});
// carriers walking toward the tower ramp with bricks
const carry = (who: string, x: number, z0: number, z1: number, n: number, o: Partial<Act> = {}): Act => ({who, p: [[0, [x, 0, z0]], [n, [x, 0, z1]]], rot: UP, pose: 'walk', emo: 'neutral', lin: true, holds: 'brick', arms: 'clutch', ...o} as any);
const walk = (who: string, a: V3, b: V3, n: number, o: Partial<Act> = {}): Act => ({who, p: [[0, a], [n, b]], rot: Math.atan2(b[0] - a[0], b[2] - a[2]), pose: 'walk', emo: 'neutral', lin: true, ...o} as any);
const SITE = [TOWER(), BR(-17.2, -20.5, 0.2), BR(-22.6, -21.2, -0.3), BR(-15.4, -23.5, 0.5)];
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: [1.3, 0, 0.1], rot: -0.64, emo: 'compassion', ...o});
const disciples = (): Act[] => [
  {who: 'peter', p: [-0.2, 0, 1.5], rot: 2.32, emo: 'neutral'},
  {who: 'john', p: [0.5, 0, 2.0], rot: 2.74, emo: 'compassion'},
  {who: 'andrew', p: [-0.6, 0, 0.7], rot: 2.0, emo: 'neutral'},
];

const raw: Shot[] = [
  {id: 's01_tower', frames: 100, light: 'GOLD', set: 'wild', props: SITE, cine: {fg: 'rocks'}, desc: 'Hook "A whole city is building a tower to the sky.": low wide, the stepped tower rises; builders carry bricks toward its ramp',
    cam: {pos: [[0, [-13.5, 1.0, -9.5]], [100, [-14.5, 1.15, -10.5]]], look: [[0, [-20, 7, -48]], [100, [-20, 8.5, -48]]], fov: 50},
    cast: [carry('villager', -18.4, -22.5, -26.5, 100), carry('servant', -21.4, -21.0, -25.0, 100), carry('beggar', -19.6, -18.5, -22.5, 100)], focus: null},
  {id: 's02_confused', frames: 86, light: 'GOLD', set: 'wild', props: SITE, desc: '"Then nobody understands anyone.": close, two builders face each other; one speaks, the other frowns, lost',
    cam: {pos: [[0, [-18.7, 1.55, -15.6]], [86, [-18.7, 1.55, -16.1]]], look: [-18.7, 1.45, -20.6], fov: 40},
    cast: [A('villager', -18.2, -20.7, {rot: -1.3, emo: 'confident', emo2: 'surprised', mix: [[30, 0], [70, 0.7]], arms: 'down', armTo: 'gesture', armT: [[0, 0], [20, 0.8], [60, 0.8], [80, 0.2]]} as any),
      A('servant', -19.2, -20.5, {rot: 1.8, emo: 'neutral', emo2: 'anxious', mix: [[20, 0], [60, 0.8]], headYaw: [[30, 0], [60, 0.2]]} as any)], focus: [-18.6, 1.6, -20.6], ap: 0.006, blur: 0.012},
  {id: 's03_plain', frames: 154, light: 'DAY', set: 'wild', props: [TOWER(0.45), BR(-17.2, -20.5, 0.2)], desc: '"Genesis 11, the Bible\'s first book. After the flood, all people speak one language.": wide over the plain, the tower half built, people at work',
    cam: {pos: [[0, [-2.0, 4.0, -6.0]], [154, [-5.0, 4.4, -7.5]]], look: [[0, [-20, 4, -36]], [154, [-20, 4.5, -36]]], fov: 50},
    cast: [carry('villager', -17.6, -21.5, -26.5, 154), carry('servant', -22.0, -20.5, -25.5, 154), A('elder', -14.5, -24.5, {rot: -2.3, emo: 'joy'}), A('villwoman', -13.6, -23.6, {rot: -2.6, emo: 'joy'}), walk('beggar', [-10.5, 0, -19], [-15.5, 0, -24], 154)], focus: null},
  {id: 's04_bricks', frames: 156, light: 'GOLD', set: 'wild', props: SITE, desc: '"In ancient Mesopotamia they bake bricks and say, verse 4:": close, a builder lifts a baked brick from the stack and looks up at the tower',
    cam: {pos: [[0, [-16.0, 1.15, -18.3]], [156, [-16.3, 1.2, -18.8]]], look: [[0, [-17.2, 0.9, -20.8]], [156, [-17.3, 1.5, -21.0]]], fov: 38},
    cast: [A('villager', -17.4, -21.3, {rot: 0.4, emo: 'neutral', emo2: 'confident', mix: [[60, 0], [130, 0.7]], holds: 'brick', arms: 'clutch', headPitch: [[0, 0.35], [90, -0.25]]} as any)], focus: [-17.3, 1.3, -21.0], ap: 0.006, blur: 0.012},
  {id: 's05_name', frames: 152, light: 'GOLD', set: 'wild', props: SITE, desc: 'Genesis 11:4 "...let us make a name for ourselves, lest we be scattered...": the overseer points up at the tower, the builders around him look up',
    cam: {pos: [[0, [-19.4, 1.15, -24.8]], [152, [-19.4, 1.1, -25.3]]], look: [[0, [-19.0, 1.8, -19.6]], [152, [-19.0, 2.0, -19.6]]], fov: 46},
    cast: [A('ruler', -19.0, -20.4, {rot: 2.8, emo: 'confident', arms: 'down', armTo: 'point', armT: [[10, 0], [40, 1]]} as any), A('villager', -17.6, -19.6, {rot: -2.6, emo: 'joy', headPitch: -0.3}), A('elder', -20.6, -19.4, {rot: 2.6, emo: 'confident', headPitch: -0.3}), A('servant', -18.4, -18.4, {rot: -3.0, emo: 'joy', headPitch: -0.35})], focus: null},
  {id: 's06_own', frames: 57, light: 'GOLD', set: 'wild', props: SITE, desc: '"A name of their own.": close on the overseer\'s proud face, the tower behind him',
    cam: {pos: [[0, [-18.4, 1.62, -18.3]], [57, [-18.45, 1.62, -18.6]]], look: [-19.0, 1.7, -20.4], fov: 34},
    cast: [A('ruler', -19.0, -20.4, {rot: 0.3, emo: 'confident', headPitch: -0.15})], focus: [-19.0, 1.72, -20.4], ap: 0.006, blur: 0.012},
  {id: 's07_lord', frames: 70, light: 'GOLD', set: 'wild', props: [TOWER(0.85), beam(-20, 0, -48)], desc: '"Then the LORD says, verse 7:": far wide, the tower against the sky, soft light falls on it from above (light only, no figure)',
    cam: {pos: [[0, [-6, 2.0, 4]], [70, [-6.4, 2.2, 3.2]]], look: [[0, [-20, 9, -48]], [70, [-20, 10, -48]]], fov: 44},
    cast: [], focus: null, bloom: 0.3},
  {id: 's08_confuse', frames: 180, light: 'GOLD', set: 'wild', props: [TOWER(0.85), beam(-20, 0, -48), BR(-17.2, -20.5, 0.2)], desc: 'Genesis 11:7 "Come, let Us go down and there confuse their language...": slow crane up the tower in the light; builders small on the ramp',
    cam: {pos: [[0, [-10, 2.0, -12]], [180, [-11.5, 6.0, -13.5]]], look: [[0, [-20, 5, -48]], [180, [-20, 12, -48]]], fov: 46},
    cast: [carry('villager', -18.6, -23.0, -27.0, 180), carry('servant', -21.0, -22.2, -26.2, 180)], focus: null, bloom: 0.26},
  {id: 's09_call', frames: 105, light: 'GOLD', set: 'wild', props: SITE, desc: '"Picture a builder calling for bricks. No one understands.": a builder on the ramp foot calls and reaches out; the man with the bricks stares, baffled',
    cam: {pos: [[0, [-16.4, 1.5, -17.2]], [105, [-16.7, 1.5, -17.7]]], look: [-18.4, 1.45, -21.2], fov: 40},
    cast: [A('elder', -19.0, -21.8, {rot: 0.9, emo: 'stern', arms: 'down', armTo: 'reach', armT: [[5, 0], [30, 1], [80, 1], [100, 0.4]]} as any),
      A('beggar', -17.6, -20.6, {rot: -2.2, emo: 'surprised', emo2: 'anxious', mix: [[40, 0], [90, 0.7]], holds: 'brick', arms: 'clutch'} as any)], focus: [-18.3, 1.5, -21.2], ap: 0.006, blur: 0.012},
  {id: 's10_scatter', frames: 120, light: 'SUNSET', set: 'wild', props: [TOWER(0.72), BR(-17.2, -20.5, 0.2), BR(-22.6, -21.2, -0.3)], desc: '"The building stops, and the LORD scatters them from Babel.": wide, the unfinished tower; people walk away in different directions',
    cam: {pos: [[0, [-14, 2.6, -6]], [120, [-14.5, 2.9, -5]]], look: [[0, [-19, 3.5, -30]], [120, [-19, 4, -30]]], fov: 48},
    cast: [walk('villager', [-18, 0, -21], [-12.5, 0, -16.5], 120), walk('villwoman', [-20, 0, -20], [-25.5, 0, -15.5], 120), walk('elder', [-19, 0, -23], [-24, 0, -26], 120), walk('servant', [-17, 0, -23], [-11, 0, -25], 120)], focus: null},
  {id: 's11_paul', frames: 170, light: 'GOLD', set: 'village', desc: '"Paul, an apostle, writes about Jesus, God the Son. Philippians 2, verse 9:": Jesus with His disciples in a village street, one open-hand gesture',
    cam: {pos: [[0, [-0.2, 1.62, 1.25]], [170, [-0.05, 1.62, 1.1]]], look: [1.3, 1.58, 0.1], fov: 36},
    cast: [jesus({emo2: 'love', mix: [[20, 0], [110, 0.6]], arms: 'down', armTo: 'open', armT: [[40, 0], [80, 1], [140, 1], [165, 0.5]]} as any), ...disciples()], focus: [1.3, 1.6, 0.1], ap: 0.007, blur: 0.014, bloom: 0.12},
  {id: 's12_exalted', frames: 189, light: 'GOLD', set: 'village', desc: 'Philippians 2:9 "Therefore God also has highly exalted Him...": slow push in on Jesus in warm light, His face calm and kind',
    cam: {pos: [[0, [-0.4, 1.6, 3.9]], [189, [0.1, 1.62, 2.9]]], look: [1.3, 1.55, 0.1], fov: 36},
    cast: [jesus({rot: -0.4, emo: 'love', headPitch: [[0, 0.1], [120, -0.05]]} as any)], focus: [1.3, 1.65, 0.1], ap: 0.006, blur: 0.012, bloom: 0.12},
  {id: 's13_never', frames: 62, light: 'SUNSET', set: 'wild', props: [TOWER(0.72), BR(-17.2, -20.5, 0.2), BR(-22.6, -21.2, -0.3)], desc: '"The greatest name was never built.": the empty building site at sunset, bricks left on the ground',
    cam: {pos: [[0, [-15.6, 0.8, -17.0]], [62, [-15.9, 0.9, -17.6]]], look: [[0, [-19, 2.5, -30]], [62, [-19, 3, -30]]], fov: 44},
    cast: [], focus: null},
  {id: 's14_gave', frames: 62, light: 'GOLD', set: 'village', desc: '"God gave it to Jesus.": close on Jesus turning toward the camera with a gentle smile',
    cam: {pos: [[0, [0.0, 1.62, 2.6]], [62, [0.1, 1.62, 2.4]]], look: [1.3, 1.58, 0.1], fov: 34},
    cast: [jesus({rot: [[0, -0.9], [30, -0.45]], emo: 'compassion', emo2: 'joy', mix: [[10, 0], [50, 0.5]]} as any)], focus: [1.3, 1.65, 0.1], ap: 0.006, blur: 0.012, bloom: 0.14},
  {id: 's15_end', frames: 104, light: 'GOLD', set: 'village', desc: 'Closing: Jesus walks with His disciples down the village street in the warm light (Follow card added in finishing)',
    cam: {pos: [[0, [1.0, 1.55, 6.2]], [104, [1.0, 1.55, 5.4]]], look: [[0, [1.0, 1.2, -0.5]], [104, [1.0, 1.25, 0.2]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [1.0, 0, -2.0]], [104, [1.0, 0, 0.0]]], rot: 0, pose: 'walk', emo: 'compassion', lin: true} as any, {who: 'peter', p: [[0, [0.1, 0, -2.6]], [104, [0.1, 0, -0.6]]], rot: 0, pose: 'walk', emo: 'neutral', lin: true} as any, {who: 'john', p: [[0, [1.9, 0, -2.7]], [104, [1.9, 0, -0.7]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q70: Episode = {id: 'q70', shots, mouth: mouth as any, shapes: shapes as any};
