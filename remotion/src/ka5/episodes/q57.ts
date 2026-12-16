import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q57_mouth.json';

// Why is Jesus called the Lamb of God? (John 1:29; Exodus 12:13; 1 Peter 1:19). Timings fit q57_segs.json (30 fps).
// The Jordan = the `river` prop in the `wild` set around x = 20. The Passover doors = house 0 of the village (door at x = -15.31).
// No killing shown: the lamb is only ever alive, the door marks are plain paint-like marks, the cross is empty and far away.
const PI = Math.PI;
const RIV = {k: 'river' as const, p: [20, 0, -3.2] as V3};
const DOOR = [{k: 'doormarks' as const, p: [-15.312, 0, -2.9] as V3}];
const OPEN = [{k: 'stone' as const, p: [62.8, 0, -3.1] as V3, r: -0.15}];
const JB: V3 = [19.3, 0, 0.6];
const JJ: V3 = [20.75, 0, 0.5];
const john = (o: Partial<Act> = {}): Act => ({who: 'baptist', p: JB, rot: 0.2, emo: 'neutral', ...o});

const shots: Shot[] = [
  {id: 's01_coming', frames: 72, light: 'GOLD', set: 'wild', props: [RIV], desc: 'Hook "A prophet sees Jesus coming": over John the Baptist\'s shoulder, Jesus walks toward him along the Jordan',
    cam: {pos: [[0, [17.5, 1.75, 3.7]], [72, [17.7, 1.7, 3.4]]], look: [[0, [20.9, 1.4, -0.2]], [72, [20.9, 1.4, -0.2]]], fov: 42},
    cast: [john({p: [18.75, 0, 1.75], rot: 2.1, emo: 'surprised'}), {who: 'jesus', p: [[0, [23.4, 0, -0.9]], [72, [21.9, 0, -0.35]]], rot: -1.0, pose: 'walk', emo: 'compassion'}], focus: null},
  {id: 's02_lamb', frames: 66, light: 'GOLD', set: 'wild', props: [RIV, {k: 'lamb', p: [20, 0, 0.4], r: -0.75}], desc: '"and calls Him a lamb. Why?": close on a small white lamb looking at us',
    cam: {pos: [[0, [20.5, 0.75, 2.3]], [66, [20.45, 0.68, 1.95]]], look: [20.07, 0.5, 0.4], fov: 32}, cast: [], focus: null},
  {id: 's03_jordan', frames: 78, light: 'DAY', set: 'wild', props: [RIV], desc: '"John the Baptist is at the Jordan River": John on the bank, people gathered by the water',
    cam: {pos: [[0, [20.3, 1.7, 8.0]], [78, [20.1, 1.65, 7.2]]], look: [[0, [19.8, 1.35, -0.2]], [78, [19.8, 1.35, -0.2]]], fov: 40},
    cast: [john({p: [19.7, 0, 0.8], rot: 0.3, emo: 'confident', arms: 'gesture'}), {who: 'villager', p: [20.9, 0, -0.2], rot: -0.9, emo: 'neutral'}, {who: 'villwoman', p: [18.75, 0, -0.3], rot: 0.9, emo: 'neutral'}], focus: null},
  {id: 's04_approach', frames: 60, light: 'GOLD', set: 'wild', props: [RIV], desc: '"John 1, verse 29": Jesus draws near, calm and warm',
    cam: {pos: [[0, [20.5, 1.6, 3.7]], [60, [20.45, 1.6, 3.4]]], look: [[0, [20.9, 1.45, -0.4]], [60, [20.8, 1.5, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [[0, [21.1, 0, -0.9]], [60, [20.8, 0, 0.1]]], rot: -0.2, pose: 'walk', emo: 'compassion'}], focus: null},
  {id: 's05_behold', frames: 72, light: 'GOLD', set: 'wild', props: [RIV], desc: 'John 1:29 "Behold! The Lamb of God": John, close, points to Jesus',
    cam: {pos: [[0, [20.0, 1.6, 3.4]], [72, [19.9, 1.6, 3.0]]], look: [[0, [19.6, 1.5, 0.6]], [72, [19.6, 1.52, 0.6]]], fov: 36},
    cast: [john({rot: 0.65, talk: true, emo: 'surprised', emo2: 'joy', mix: [[15, 0], [50, 1]], arms: 'down', armTo: 'point', armT: [[2, 0], [20, 1]]})], focus: null},
  {id: 's06_takes', frames: 70, light: 'GOLD', set: 'wild', props: [RIV], desc: '"who takes away the sin of the world!": John points, Jesus stands before him, the crowd turns to look',
    cam: {pos: [[0, [20.0, 1.65, 7.4]], [70, [20.0, 1.6, 6.7]]], look: [20.0, 1.35, 0.4], fov: 40},
    cast: [john({p: [19.2, 0, 0.6], rot: 1.1, talk: true, emo: 'joy', arms: 'point'}), {who: 'jesus', p: JJ, rot: -0.75, emo: 'love'}, {who: 'villwoman', p: [19.95, 0, -0.9], rot: 0.35, emo: 'surprised'}], focus: null},
  {id: 's07_slaves', frames: 110, light: 'SUNSET', set: 'wild', desc: '"Centuries earlier, John\'s people were slaves in Egypt": weary workers bent low, walking in a line',
    cam: {pos: [[0, [18.2, 1.2, 7.6]], [110, [17.6, 1.3, 7.2]]], look: [[0, [19.7, 1.15, 0.2]], [110, [18.4, 1.15, 0.6]]], fov: 40},
    cast: [{who: 'servant', p: [[0, [18.9, 0, 0.6]], [110, [17.7, 0, 1.2]]], rot: -1.1, pose: 'walk', lean: 0.3, emo: 'sad', headPitch: 0.15, arms: 'clutch'}, {who: 'villager', p: [[0, [20.0, 0, 0.1]], [110, [18.8, 0, 0.7]]], rot: -1.1, pose: 'walk', lean: 0.34, emo: 'sad', headPitch: 0.15, arms: 'clutch', fo: 9}, {who: 'beggar', p: [[0, [21.1, 0, -0.5]], [110, [19.9, 0, 0.1]]], rot: -1.1, pose: 'walk', lean: 0.2, emo: 'sad', arms: 'clutch', fo: 17}], focus: null},
  {id: 's08_marked', frames: 111, light: 'SUNSET', dusk: true, life: false, props: DOOR, desc: '"families marked their doors with a lamb\'s blood": a father reaches up to the marked door frame, his child beside him',
    cam: {pos: [[0, [-13.7, 1.5, 3.0]], [111, [-13.9, 1.5, 2.2]]], look: [[0, [-14.65, 1.25, -2.6]], [111, [-14.7, 1.25, -2.6]]], fov: 40},
    cast: [{who: 'james', p: [-14.65, 0, -2.2], rot: [[0, -2.5], [111, -2.5]], emo: 'neutral', arms: 'reach', headPitch: -0.15}, {who: 'child', p: [-14.1, 0, -1.7], rot: -1.5, emo: 'neutral'}], focus: null},
  {id: 's09_night', frames: 96, light: 'NIGHT', dusk: true, life: false, props: DOOR, desc: '"God said, in Exodus 12, verse 13": night, the street is empty; slow push to the marked door, warm light inside',
    cam: {pos: [[0, [-14.5, 1.5, 3.6]], [96, [-14.9, 1.5, 1.6]]], look: [[0, [-15.0, 1.5, -2.9]], [96, [-15.2, 1.45, -2.9]]], fov: 40}, cast: [], focus: null, bloom: 0.2},
  {id: 's10_passover', frames: 84, light: 'NIGHT', dusk: true, life: false, props: DOOR, desc: '"when I see the blood, I will pass over you": the camera rises past the marked lintel and over the roof to the stars',
    cam: {pos: [[0, [-15.2, 1.7, 0.4]], [84, [-15.0, 5.6, 2.4]]], look: [[0, [-15.31, 1.8, -2.9]], [84, [-14.8, 4.2, -8]]], fov: 42}, cast: [], focus: null, bloom: 0.2},
  {id: 's11_meal', frames: 60, light: 'NIGHT', set: 'room', lamp: 1.6, props: [{k: 'bread', p: [1.4, 0.36, -1.62], s: 0.8}], desc: '"That was the first Passover": the family kneels around the low table by lamplight',
    cam: {pos: [[0, [1.3, 1.6, 5.4]], [60, [1.32, 1.5, 4.9]]], look: [1.32, 0.88, -1.5], fov: 40},
    cast: [{who: 'james', p: [0.4, 0, -1.35], rot: 1.0, pose: 'kneel', emo: 'neutral', arms: 'pray'}, {who: 'villwoman', p: [2.25, 0, -1.25], rot: -1.0, pose: 'kneel', emo: 'neutral', arms: 'pray'}], focus: null},
  {id: 's12_firstborn', frames: 88, light: 'GOLD', set: 'room', lamp: 0.6, desc: '"A lamb died, and the firstborn lived": morning, the parents kneel beside their smiling child',
    cam: {pos: [[0, [0.3, 1.35, 5.8]], [88, [0.3, 1.25, 5.2]]], look: [[0, [0.3, 0.95, -0.4]], [88, [0.3, 0.92, -0.4]]], fov: 38},
    cast: [{who: 'child', p: [0.3, 0, -0.2], rot: 0, emo: 'joy', arms: 'open'}, {who: 'james', p: [-0.5, 0, -0.5], rot: 0.8, pose: 'kneel', emo: 'joy', arms: 'offer'}, {who: 'villwoman', p: [1.1, 0, -0.5], rot: -0.8, pose: 'kneel', emo: 'joy', arms: 'heart'}], focus: null},
  {id: 's13_nolamb', frames: 83, light: 'SUNSET', set: 'wild', props: [{k: 'lamb', p: [20, 0, -1], r: -0.5}], desc: '"But no lamb could take away the world\'s sin": one small lamb alone under a wide sky',
    cam: {pos: [[0, [20.6, 0.7, 2.4]], [83, [20.9, 1.0, 4.6]]], look: [[0, [20, 0.8, -1]], [83, [20, 1.3, -1]]], fov: 40}, cast: [], focus: null},
  {id: 's14_himself', frames: 73, light: 'GOLD', set: 'village', life: false, desc: '"So God the Son came Himself": Jesus walks down the village road toward us',
    cam: {pos: [[0, [-0.6, 1.15, 5.2]], [73, [-0.3, 1.2, 4.2]]], look: [[0, [-1.1, 1.45, -1.0]], [73, [-0.1, 1.5, 0.3]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [-1.2, 0, -1.2]], [73, [-0.1, 0, 0.3]]], rot: 0.55, pose: 'walk', emo: 'compassion'}], focus: null, bloom: 0.22},
  {id: 's15_peter', frames: 120, light: 'NIGHT', set: 'room', lamp: 1.6, props: [{k: 'note', p: [1.36, 0.37, -1.55], s: 1.6, r: 0.1}], desc: '"The apostle Peter writes": Peter kneels at the table with his letter by lamplight',
    cam: {pos: [[0, [2.0, 1.4, 3.1]], [120, [1.8, 1.3, 2.4]]], look: [[0, [0.85, 0.95, -1.4]], [120, [0.82, 0.95, -1.4]]], fov: 38},
    cast: [{who: 'peter', p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'neutral', emo2: 'compassion', mix: [[20, 0], [90, 1]], headPitch: [[0, 0.3], [60, 0.05]], arms: 'gesture'}], focus: null},
  {id: 's16_precious', frames: 77, light: 'GOLD', set: 'wild', props: [RIV], desc: '1 Peter 1:19 "the precious blood of Christ": close on Jesus, full of love',
    cam: {pos: [[0, [20.35, 1.6, 2.9]], [77, [20.45, 1.6, 2.4]]], look: [20.75, 1.56, 0.5], fov: 34},
    cast: [{who: 'jesus', p: JJ, rot: -0.2, emo: 'compassion', emo2: 'love', mix: [[10, 0], [60, 1]], arms: 'down', armTo: 'heart', armT: [[10, 0], [45, 1]]}], focus: [20.75, 1.6, 0.5], ap: 0.007, blur: 0.014, bloom: 0.2},
  {id: 's17_blemish', frames: 75, light: 'GOLD', set: 'wild', props: [RIV, {k: 'lamb', p: [19.75, 0, 0.75], r: -0.35}], desc: '"as of a lamb without blemish and without spot": Jesus kneels beside the lamb',
    cam: {pos: [[0, [20.3, 1.1, 5.2]], [75, [20.28, 1.0, 4.7]]], look: [[0, [20.25, 0.85, 0.5]], [75, [20.25, 0.83, 0.5]]], fov: 38},
    cast: [{who: 'jesus', p: [20.65, 0, 0.4], rot: -0.9, pose: 'kneel', emo: 'love', headPitch: 0.2, arms: 'offer'}], focus: null, bloom: 0.22},
  {id: 's18_cross', frames: 57, light: 'SUNSET', set: 'wild', props: [{k: 'cross', p: [20, 0, -8], s: 1.15, r: -0.2}], desc: '"Jesus died in our place": an empty cross against the evening sky, far off',
    cam: {pos: [[0, [19.2, 0.8, 3.8]], [57, [19.3, 0.85, 3.0]]], look: [20, 2.5, -8], fov: 34}, cast: [], focus: null, bloom: 0.24},
  {id: 's19_rose', frames: 52, light: 'GOLD', set: 'wild', props: OPEN, desc: '"Then He rose": Jesus alive in the morning light outside the open tomb',
    cam: {pos: [[0, [60.9, 1.3, 4.0]], [52, [60.7, 1.4, 3.4]]], look: [60.0, 1.5, -1.2], fov: 38},
    cast: [{who: 'jesus', p: [60.0, 0, -1.2], rot: 0.2, emo: 'love', arms: 'down', armTo: 'open', armT: [[4, 0], [36, 1]]}], focus: null, bloom: 0.28},
  {id: 's20_yours', frames: 81, light: 'GOLD', set: 'village', life: false, desc: '"And the sin of the world includes yours": Jesus looks at us and holds out His hand',
    cam: {pos: [[0, [-0.8, 1.2, 3.6]], [81, [-0.6, 1.28, 2.95]]], look: [[0, [-0.1, 1.42, 0.4]], [81, [-0.1, 1.47, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [0, 0, 0.4], rot: -0.2, emo: 'love', arms: 'down', armTo: 'offer', armT: [[0, 0], [30, 1]]}], focus: [0, 1.6, 0.4], ap: 0.004, bloom: 0.22},
  {id: 's21_end', frames: 140, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [140, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [140, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q57: Episode = {id: 'q57', shots, mouth: mouth as any};
