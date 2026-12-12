import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q62_mouth.json';

// What if YOU lived in the Garden of Eden? (Genesis 2:8-9, 15; 3:8; John 10:10; Revelation 22), 59.7 s. Timings fit q62_segs.json (30 fps).
// POV episode: Eden shots have no people (the viewer is the one "in" the garden); God only ever as light. Jesus in the village set.
const PI = Math.PI;
const J: V3 = [1.3, 0, 0.1];
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: J, rot: -0.74, emo: 'compassion', gaze: [0, 0], headPitch: 0, ...o});

const shots: Shot[] = [
  {id: 's01_wake', frames: 125, light: 'GOLD', set: 'eden', desc: 'Hook "Picture this. You wake up in a garden": POV low glide over flowers toward the river and fruit trees',
    cam: {pos: [[0, [0.4, 0.45, 9.5]], [125, [0.1, 1.3, 5.6]]], look: [[0, [0, 1.0, -6]], [125, [0, 1.6, -7]]], fov: 44}, cast: [], focus: null},
  {id: 's02_wide', frames: 118, light: 'DAY', set: 'eden', desc: '"Genesis, chapter 2": crane up to reveal the whole garden',
    cam: {pos: [[0, [0, 1.6, 8]], [118, [0, 4.5, 11]]], look: [[0, [0, 1.6, -6]], [118, [0, 1.0, -7]]], fov: 46}, cast: [], focus: null},
  {id: 's03_planted', frames: 170, light: 'GOLD', set: 'eden', glow: [[0, 0], [90, 1]], desc: '"The LORD God planted a garden": soft beams of light come down over Eden (God only as light)',
    cam: {pos: [[0, [0, 1.1, 6.5]], [170, [0, 0.9, 4.4]]], look: [[0, [0, 1.6, -8]], [170, [0, 4.2, -8]]], fov: 44}, cast: [], focus: null},
  {id: 's04_fruit', frames: 139, light: 'DAY', set: 'eden', desc: 'Verse 9 "pleasant to the sight and good for food": close on a fruit tree heavy with fruit',
    cam: {pos: [[0, [1.8, 1.7, -2.4]], [139, [2.4, 2.2, -3.4]]], look: [3.5, 2.5, -7], fov: 40}, cast: [], focus: [3.5, 2.4, -7], ap: 0.003},
  {id: 's05_river', frames: 115, light: 'DAY', set: 'eden', desc: '"A river running past you. No fear.": the river with the ox and donkey grazing in peace',
    cam: {pos: [[0, [0.6, 1.6, 1.6]], [115, [-0.3, 1.5, 0.8]]], look: [[0, [-3.4, 0.7, -5.4]], [115, [-4.0, 0.7, -5.6]]], fov: 44}, cast: [], focus: [-4.2, 0.7, -5.6], ap: 0.003},
  {id: 's06_tend', frames: 122, light: 'GOLD', set: 'eden', desc: 'Verse 15 "to tend and keep it": slow track along the flower beds, butterflies',
    cam: {pos: [[0, [-1.2, 0.7, 3.6]], [122, [0.4, 0.8, 3.0]]], look: [[0, [-0.4, 0.6, 0.8]], [122, [0.6, 0.7, 0.6]]], fov: 42}, cast: [], focus: null},
  {id: 's07_near', frames: 130, light: 'SUNSET', set: 'eden', glow: 0.8, desc: '"God was near": light over the garden at the cool of the day (God only as light)',
    cam: {pos: [[0, [1.6, 0.7, 5.0]], [130, [0.6, 2.2, 3.0]]], look: [[0, [0.2, 2.2, -9]], [130, [0.2, 3.6, -9]]], fov: 42}, cast: [], focus: null, bloom: 0.3},
  {id: 's08_walking', frames: 137, light: 'SUNSET', set: 'eden', glow: 0.5, desc: 'Genesis 3:8 "walking in the garden in the cool of the day": POV walk along the river bank at sunset',
    cam: {pos: [[0, [-4, 1.6, 0.5]], [137, [-1, 1.6, 0.3]]], look: [[0, [0, 1.4, -6]], [137, [2, 1.4, -6]]], fov: 46}, cast: [], focus: null},
  {id: 's09_lost', frames: 130, light: 'SUNSET', set: 'eden', glow: [[0, 0.5], [70, 0]], desc: '"The garden was lost": the light fades as the camera pulls far back and away',
    cam: {pos: [[0, [0, 1.3, 8.5]], [130, [0, 6.5, 14]]], look: [[0, [0, 1.4, -5]], [130, [0, 0.6, -6]]], fov: 44}, cast: [], focus: null},
  {id: 's10_jesuswalk', frames: 129, light: 'GOLD', life: false, desc: '"Jesus came to give back what was lost": Jesus walks along the village road with Peter and John',
    cam: {pos: [[0, [-0.4, 1.45, 2.7]], [129, [-0.8, 1.5, 2.3]]], look: [[0, [2.8, 1.35, 0.4]], [129, [1.1, 1.45, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [3.4, 0, 0.4]], [129, [1.2, 0, 0.4]]], rot: -PI / 2, pose: 'walk', emo: 'compassion'},
      {who: 'peter', p: [[0, [4.7, 0, -0.2]], [129, [2.5, 0, -0.2]]], rot: -PI / 2, pose: 'walk', emo: 'neutral', fo: 9},
      {who: 'john', p: [[0, [4.8, 0, 1.0]], [129, [2.6, 0, 1.0]]], rot: -PI / 2, pose: 'walk', emo: 'joy', fo: 4}],
    focus: [[0, [3.4, 1.5, 0.4]], [129, [1.2, 1.5, 0.4]]], ap: 0.003},
  {id: 's11_life', frames: 146, light: 'GOLD', life: false, desc: 'John 10:10 "I have come that they may have life": close on Jesus speaking, slow push in, hands open',
    cam: {pos: [[0, [1.55, 1.55, 2.7]], [146, [1.35, 1.62, 1.95]]], look: [1.05, 1.62, 0.4], fov: 34},
    cast: [{who: 'jesus', p: [1.05, 0, 0.4], rot: 0.25, talk: true, emo: 'compassion', emo2: 'love', mix: [[10, 0], [90, 1]], gaze: [0, 0], arms: [[0, 'down'], [60, 'open']]}],
    focus: [1.05, 1.62, 0.4], ap: 0.008, blur: 0.016, bloom: 0.16},
  {id: 's12_tree', frames: 161, light: 'GOLD', set: 'eden', glow: 0.6, desc: 'Revelation 22 "the tree of life is back": crane over the river toward the fruit trees in golden light',
    cam: {pos: [[0, [0, 0.8, 4]], [161, [0, 3.2, 1.5]]], look: [[0, [0, 1.8, -8]], [161, [0, 2.2, -9]]], fov: 44}, cast: [], focus: null, bloom: 0.3},
  {id: 's13_question', frames: 60, light: 'SUNSET', set: 'eden', desc: '"What would you miss most about Eden?": low glide over the flowers at sunset',
    cam: {pos: [[0, [0.5, 0.6, 5]], [60, [0.3, 0.7, 4.2]]], look: [0, 0.9, -5], fov: 44}, cast: [], focus: null},
  {id: 's14_end', frames: 108, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [108, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [108, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [jesus({arms: [[0, 'open'], [70, 'offer']], emo: 'love'})],
    focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q62: Episode = {id: 'q62', shots, mouth: mouth as any};
