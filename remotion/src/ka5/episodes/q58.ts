import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q58_mouth.json';

// Did the angels sing at Jesus' birth? (Luke 2:8-16). Timings fit q58_segs.json (30 fps).
// Angels are men in shining white without wings (Luke mentions none). God's glory is only light (`beam`).
const PI = Math.PI;
const PAST = {k: 'pasture' as const, p: [20, 0, 0] as V3};
const sheep = (x: number, z: number, r: number, s = 1.35) => ({k: 'lamb' as const, p: [x, 0, z] as V3, r, s});
const beam = (x: number, z: number) => ({k: 'beam' as const, p: [x, 0, z] as V3});
const warm = (x: number, y: number, z: number) => ({k: 'warm' as const, p: [x, y, z] as V3});
const FLOCK = [PAST, sheep(18.4, -0.6, -0.4), sheep(21.9, -0.9, -2.7), sheep(20.6, -2.3, -0.2), sheep(18.9, -2.8, 3.4)];
const CRIB = [{k: 'manger' as const, p: [5.15, 0, -0.55] as V3}, {k: 'bundle' as const, p: [5.12, 0.42, -0.5] as V3}, warm(5.5, 1.6, 0.9)];
const AN: V3 = [20.3, 0.25, -1.4];
// the host: rows of angels above the hills; dy lifts or lowers the whole group
const HOST: [number, number, number][] = [[18.4, 2.9, -4.4], [20, 3.15, -4.6], [21.6, 2.9, -4.4], [17.5, 4.5, -6], [19.2, 4.8, -6.2], [20.8, 4.8, -6.2], [22.5, 4.5, -6], [18.4, 6.5, -7.8], [20, 6.8, -8], [21.6, 6.5, -7.8]];
const host = (from = 0, frames = 1, o: Partial<Act> = {}): Act[] => HOST.map(([x, y, z], i) => ({who: i % 2 ? 'angelb' : 'angel', p: from ? [[i * 2, [x, y + from, z]], [Math.min(frames, i * 2 + frames * 0.6), [x, y, z]]] as any : [x, y, z], rot: (20 - x) * 0.1,
  emo: 'joy' as const, arms: (['open', 'bless', 'open', 'heart'] as const)[i % 4], headPitch: 0.1, fo: i * 11, ...o}));
const TRIO: [number, number, number][] = [[19.2, 3.0, -4.9], [20, 3.05, -4.4], [20.8, 3.0, -4.9]];
const trio = (o: Partial<Act> = {}): Act[] => TRIO.map(([x, y, z], i) => ({who: i % 2 ? 'angel' : 'angelb', p: [x, y, z] as V3, rot: (20 - x) * 0.25, emo: 'joy' as const, arms: (['bless', 'heart', 'down'] as const)[i], fo: i * 11, ...o}));
const TOWN = [warm(-7, 2.4, -0.6), warm(-2.4, 2.4, -0.6), warm(2.4, 2.4, -0.8), warm(6.6, 2.4, -0.8)];
const HG = [beam(20, -6.8), warm(20, 4.4, -2.0), warm(18.2, 6.2, -4.0), warm(21.8, 6.2, -4.0)];
const angel = (o: Partial<Act> = {}): Act => ({who: 'angel', p: AN, rot: 0, emo: 'love', ...o});

const shots: Shot[] = [
  {id: 's01_host', frames: 100, light: 'NIGHT', set: 'wild', props: [...FLOCK, ...HG], desc: 'Hook "Every Christmas, we sing that the angels sang": the host of angels shining over the dark hills',
    cam: {pos: [[0, [20, 1.6, 8.2]], [100, [20, 2.4, 6.8]]], look: [[0, [20, 6.0, -5]], [100, [20, 5.6, -5]]], fov: 48}, cast: host(), focus: null, bloom: 0.26},
  {id: 's02_didthey', frames: 34, light: 'NIGHT', set: 'wild', props: [PAST, beam(20.3, -2.2)], desc: '"But did they?": one angel, close, looks straight at us',
    cam: {pos: [[0, [20.5, 2.0, 1.9]], [34, [20.45, 2.0, 1.5]]], look: [[0, [20.3, 2.08, -1.4]], [34, [20.3, 2.08, -1.4]]], fov: 34}, cast: [angel({emo: 'confident', headYaw: [[0, 0.2], [14, 0]]})], focus: null, bloom: 0.24},
  {id: 's03_bethlehem', frames: 102, light: 'NIGHT', set: 'village', dusk: true, life: false, props: TOWN, desc: '"It\'s night near Bethlehem, a small town in Judea": the sleeping town, lamps in the windows, stars',
    cam: {pos: [[0, [4.0, 5.6, 10.5]], [102, [3.4, 4.6, 9.4]]], look: [[0, [-0.4, 1.6, -4]], [102, [0.0, 1.6, -4]]], fov: 46}, cast: [], focus: null, bloom: 0.2},
  {id: 's04_shepherds', frames: 52, light: 'NIGHT', set: 'wild', props: [...FLOCK, warm(20.2, 1.8, 2.6)], desc: '"Shepherds watch their sheep": two shepherds and a boy with the flock at night',
    cam: {pos: [[0, [20.2, 1.6, 5.9]], [52, [20.1, 1.5, 5.3]]], look: [20.1, 0.95, -0.3], fov: 40},
    cast: [{who: 'villager', p: [19.45, 0, 0], rot: 0.35, emo: 'neutral', holds: 'staff'}, {who: 'andrew', p: [20.95, 0, -0.1], rot: -0.35, pose: 'sit', emo: 'neutral'}, {who: 'child', p: [20.25, 0, 0.1], rot: 0.1, emo: 'neutral'}], focus: null},
  {id: 's05_stands', frames: 72, light: 'NIGHT', set: 'wild', props: [PAST, beam(20.3, -1.6), sheep(18.7, -1.7, -0.3), sheep(22.0, -1.8, 3.3)], desc: '"Suddenly an angel stands before them": past the shepherds, an angel in shining white',
    cam: {pos: [[0, [19.9, 1.75, 5.6]], [72, [20.0, 1.7, 5.0]]], look: [20.25, 1.4, -1.2], fov: 40},
    cast: [angel({arms: 'down', armTo: 'open', armT: [[6, 0], [40, 0.6]]}), {who: 'villager', p: [19.5, 0, 1.0], rot: 2.6, emo: 'surprised'}, {who: 'andrew', p: [21.1, 0, 0.9], rot: -2.6, emo: 'surprised'}], focus: null, bloom: 0.28},
  {id: 's06_glory', frames: 54, light: 'NIGHT', set: 'wild', props: [...FLOCK, beam(20.3, -1.6), beam(18.6, -3.4), beam(22.2, -3.4)], desc: '"God\'s glory shines": wide, light pours over the whole hillside',
    cam: {pos: [[0, [20.2, 1.5, 7.4]], [54, [20.2, 2.0, 8.2]]], look: [20.2, 1.9, -1.5], fov: 44},
    cast: [angel({arms: 'open'}), {who: 'villager', p: [19.2, 0, 1.0], rot: 2.6, emo: 'surprised', pose: 'kneel'}, {who: 'andrew', p: [21.35, 0, 0.9], rot: -2.6, emo: 'surprised', pose: 'kneel'}], focus: null, bloom: 0.32},
  {id: 's07_terrified', frames: 46, light: 'NIGHT', set: 'wild', props: [PAST, warm(20.2, 2.2, 2.6)], desc: '"and they are terrified": the shepherds\' faces in the light, eyes wide',
    cam: {pos: [[0, [20.2, 1.4, 5.2]], [46, [20.2, 1.35, 4.7]]], look: [[0, [20.2, 1.08, 0.2]], [46, [20.2, 1.08, 0.2]]], fov: 38},
    cast: [{who: 'villager', p: [19.75, 0, 0.2], rot: 0.2, pose: 'kneel', emo: 'surprised', arms: 'clutch', headPitch: -0.15}, {who: 'andrew', p: [20.7, 0, 0.1], rot: -0.2, pose: 'kneel', emo: 'anxious', arms: 'clutch', headPitch: -0.15}, {who: 'child', p: [20.25, 0, -0.3], rot: 0, emo: 'surprised', headPitch: -0.2}], focus: null},
  {id: 's08_says', frames: 93, light: 'NIGHT', set: 'wild', props: [PAST, beam(20.3, -2.0)], desc: '"The angel says, in Luke 2, verse 11": the angel lifts a hand to speak',
    cam: {pos: [[0, [20.0, 1.6, 4.4]], [93, [20.1, 1.65, 3.6]]], look: [20.3, 1.55, -1.4], fov: 38},
    cast: [angel({emo: 'compassion', emo2: 'love', mix: [[10, 0], [60, 1]], arms: 'down', armTo: 'bless', armT: [[20, 0], [55, 1]]})], focus: null, bloom: 0.26},
  {id: 's09_born', frames: 62, light: 'NIGHT', set: 'wild', props: [PAST, beam(20.3, -2.2)], desc: 'Luke 2:11 "For there is born to you this day": the angel speaks, close',
    cam: {pos: [[0, [20.65, 1.85, 2.3]], [62, [20.6, 1.85, 1.9]]], look: [20.3, 1.75, -1.4], fov: 36},
    cast: [angel({talk: true, emo: 'joy', rot: 0.1, arms: 'gesture'})], focus: null, bloom: 0.24},
  {id: 's10_david', frames: 37, light: 'NIGHT', set: 'village', dusk: true, life: false, props: TOWN, desc: '"in the city of David": the lamplit street of Bethlehem',
    cam: {pos: [[0, [-3.4, 2.6, 5.4]], [37, [-3.0, 2.5, 4.8]]], look: [[0, [1.5, 1.7, -4]], [37, [1.7, 1.7, -4]]], fov: 44}, cast: [], focus: null, bloom: 0.2},
  {id: 's11_savior', frames: 81, light: 'NIGHT', set: 'wild', props: [PAST, beam(20.3, -2.0), sheep(21.9, -1.6, 3.4)], desc: '"a Savior, who is Christ the Lord": the angel, arms wide, a shepherd listening on his knees',
    cam: {pos: [[0, [19.9, 1.55, 5.5]], [81, [19.95, 1.55, 4.9]]], look: [[0, [20.1, 1.35, -0.8]], [81, [20.1, 1.35, -0.8]]], fov: 38},
    cast: [angel({talk: true, emo: 'joy', rot: -0.15, arms: 'gesture', armTo: 'open', armT: [[4, 0], [34, 1]]}), {who: 'villager', p: [19.55, 0, 0.1], rot: 2.2, pose: 'kneel', emo: 'surprised', headPitch: -0.2}], focus: null, bloom: 0.26},
  {id: 's12_army', frames: 84, light: 'NIGHT', set: 'wild', props: [PAST, ...HG, beam(20.3, -2.0)], desc: '"Then a whole army of angels appears": shining figures come down out of the night sky around the angel',
    cam: {pos: [[0, [20, 1.6, 5.6]], [84, [20, 2.0, 6.4]]], look: [[0, [20, 2.4, -4]], [84, [20, 3.5, -5]]], fov: 46}, cast: [angel({p: [20, 0.2, -1.6], arms: 'open', emo: 'joy'}), ...host(9, 84)], focus: null, bloom: 0.28},
  {id: 's13_lookup', frames: 60, light: 'NIGHT', set: 'wild', props: [PAST, ...HG, warm(20, 1.6, 0.2)], desc: '"Verses 13 and 14": from behind the kneeling shepherds, the sky full of angels',
    cam: {pos: [[0, [20.2, 1.15, 6.4]], [60, [20.1, 1.1, 5.9]]], look: [20, 3.0, -4], fov: 46},
    cast: [...host(), {who: 'villager', p: [19.3, 0, 1.5], rot: PI - 0.2, pose: 'kneel', emo: 'surprised', headPitch: -0.3}, {who: 'andrew', p: [20.8, 0, 1.4], rot: PI + 0.2, pose: 'kneel', emo: 'surprised', headPitch: -0.3}], focus: null, bloom: 0.28},
  {id: 's14_praising', frames: 50, light: 'NIGHT', set: 'wild', props: [PAST, beam(20, -6.0), warm(20, 4.2, -2.2)], desc: 'Luke 2:13 "praising God and saying": three angels, close, faces lifted',
    cam: {pos: [[0, [20.1, 3.9, 1.6]], [50, [20.05, 4.0, 1.0]]], look: [[0, [20, 4.2, -4.6]], [50, [20, 4.2, -4.6]]], fov: 40}, cast: trio({headPitch: -0.15}), focus: null, bloom: 0.26},
  {id: 's15_glory', frames: 63, light: 'NIGHT', set: 'wild', props: [PAST, ...HG], desc: '"Glory to God in the highest": the camera rises past the angels toward the light above',
    cam: {pos: [[0, [20.6, 2.6, 3.4]], [63, [20.3, 4.6, 3.4]]], look: [[0, [20, 4.6, -5.5]], [63, [20, 7.6, -6.5]]], fov: 46}, cast: host(0, 1, {arms: 'open', headPitch: -0.3}), focus: null, bloom: 0.3},
  {id: 's16_peace', frames: 45, light: 'NIGHT', set: 'wild', props: [...FLOCK, warm(21, 2.0, 1.8)], desc: '"And on earth peace": the sheep rest quietly on the hillside',
    cam: {pos: [[0, [20.6, 1.2, 4.2]], [45, [21.0, 1.15, 4.0]]], look: [[0, [21.1, 0.7, -1.4]], [45, [21.1, 0.7, -1.4]]], fov: 40}, cast: [], focus: null},
  {id: 's17_goodwill', frames: 43, light: 'NIGHT', set: 'wild', props: [PAST, warm(20.2, 2.2, 2.6)], desc: '"goodwill toward men!": the shepherds\' fear turns to joy',
    cam: {pos: [[0, [20.2, 1.4, 5.1]], [43, [20.2, 1.35, 4.6]]], look: [[0, [20.2, 1.08, 0.2]], [43, [20.2, 1.08, 0.2]]], fov: 38},
    cast: [{who: 'villager', p: [19.75, 0, 0.2], rot: 0.2, pose: 'kneel', emo: 'surprised', emo2: 'joy', mix: [[4, 0], [20, 1]], arms: 'heart', headPitch: -0.15}, {who: 'andrew', p: [20.7, 0, 0.1], rot: -0.2, pose: 'kneel', emo: 'surprised', emo2: 'joy', mix: [[8, 0], [24, 1]], arms: 'pray', headPitch: -0.15}, {who: 'child', p: [20.25, 0, -0.3], rot: 0, emo: 'joy', headPitch: -0.2}], focus: null},
  {id: 's18_luke', frames: 57, light: 'NIGHT', set: 'room', lamp: 1.6, props: [{k: 'note', p: [1.36, 0.37, -1.55], s: 1.7, r: 0.1}], desc: '"Luke writes saying": Luke at his scroll by lamplight',
    cam: {pos: [[0, [2.0, 1.4, 3.1]], [57, [1.85, 1.3, 2.5]]], look: [0.86, 0.95, -1.4], fov: 38},
    cast: [{who: 'philip', p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'neutral', headPitch: 0.25, arms: 'gesture'}], focus: null},
  {id: 's19_spoken', frames: 78, light: 'NIGHT', set: 'wild', props: [PAST, beam(20, -6.0), warm(20, 4.2, -2.2)], desc: '"Spoken or sung? He doesn\'t tell us": slow drift past the angels\' faces',
    cam: {pos: [[0, [19.1, 4.2, -1.0]], [78, [20.9, 4.3, -1.0]]], look: [[0, [19.3, 4.35, -4.7]], [78, [20.7, 4.35, -4.7]]], fov: 40}, cast: trio({emo: 'love', arms: 'down'}), focus: null, bloom: 0.24},
  {id: 's20_song', frames: 49, light: 'NIGHT', set: 'wild', props: [...FLOCK, warm(20.5, 1.6, 1.8)], desc: '"It could be a song": the shepherd boy listens, delighted, a sheep beside him',
    cam: {pos: [[0, [20.5, 1.0, 2.9]], [49, [20.45, 1.0, 2.5]]], look: [20.2, 0.88, 0.1], fov: 36},
    cast: [{who: 'child', p: [20.15, 0, 0.1], rot: 0.2, emo: 'joy', headPitch: -0.2, gaze: [0.2, -0.5], arms: 'heart'}], focus: null},
  {id: 's21_why', frames: 81, light: 'NIGHT', set: 'village', dusk: true, life: false, props: CRIB, desc: '"But he does tell us why heaven was praising": from the stars down to a small light in Bethlehem',
    cam: {pos: [[0, [5.0, 2.4, 7.0]], [81, [4.8, 1.7, 5.2]]], look: [[0, [4.9, 5.6, -4]], [50, [4.8, 1.6, -1]], [81, [5.1, 1.1, -0.6]]], fov: 42},
    cast: [{who: 'villwoman', p: [4.25, 0, -0.75], rot: 0.95, pose: 'kneel', emo: 'love', headPitch: 0.2, arms: 'pray'}, {who: 'james', p: [6.05, 0, -0.95], rot: -0.6, emo: 'love', headPitch: 0.25}], focus: null, bloom: 0.22},
  {id: 's22_manger', frames: 83, light: 'NIGHT', set: 'village', dusk: true, life: false, props: CRIB, desc: '"That baby in the manger is Christ the Lord": Mary and Joseph beside the manger',
    cam: {pos: [[0, [5.95, 1.5, 5.6]], [83, [5.85, 1.4, 5.0]]], look: [[0, [5.15, 1.0, -0.6]], [83, [5.15, 0.95, -0.6]]], fov: 38},
    cast: [{who: 'villwoman', p: [4.25, 0, -0.75], rot: 0.95, pose: 'kneel', emo: 'love', headPitch: 0.2, arms: 'pray'}, {who: 'james', p: [6.05, 0, -0.95], rot: -0.7, pose: 'kneel', emo: 'love', headPitch: 0.2}], focus: null, bloom: 0.22},
  {id: 's23_baby', frames: 79, light: 'NIGHT', set: 'village', dusk: true, life: false, props: CRIB, desc: '"God the Son, born to save us": close on the sleeping child in the straw',
    cam: {pos: [[0, [5.15, 1.35, 1.4]], [79, [5.28, 1.15, 1.0]]], look: [5.26, 0.58, -0.5], fov: 34}, cast: [], focus: null, bloom: 0.22},
  {id: 's24_first', frames: 46, light: 'NIGHT', set: 'village', dusk: true, life: false, props: [warm(0.5, 2.0, 3.0)], desc: '"And who heard it first?": the shepherds hurry down the street of Bethlehem',
    cam: {pos: [[0, [1.6, 1.5, 4.6]], [46, [1.7, 1.5, 4.4]]], look: [[0, [-0.6, 1.1, 0.3]], [46, [0.8, 1.1, 0.5]]], fov: 42},
    cast: [{who: 'villager', p: [[0, [-0.9, 0, 0.3]], [46, [0.9, 0, 0.5]]], rot: 1.1, pose: 'run', emo: 'joy'}, {who: 'andrew', p: [[0, [-1.9, 0, -0.1]], [46, [-0.1, 0, 0.1]]], rot: 1.1, pose: 'run', emo: 'joy', fo: 7}], focus: null, bloom: 0.2},
  {id: 's25_ordinary', frames: 45, light: 'NIGHT', set: 'village', dusk: true, life: false, props: CRIB, desc: '"Ordinary shepherds": a shepherd and his boy on their knees at the manger',
    cam: {pos: [[0, [5.95, 1.5, 5.5]], [45, [5.9, 1.45, 5.1]]], look: [[0, [5.12, 0.95, -0.5]], [45, [5.12, 0.95, -0.5]]], fov: 38},
    cast: [{who: 'villager', p: [4.25, 0, -0.6], rot: 0.8, pose: 'kneel', emo: 'joy', headPitch: 0.15, arms: 'pray'}, {who: 'child', p: [5.95, 0, -0.4], rot: -0.7, emo: 'joy', headPitch: 0.15}], focus: null, bloom: 0.22},
  {id: 's26_carol', frames: 65, light: 'NIGHT', set: 'village', dusk: true, life: false, props: [warm(0.2, 1.9, 2.6)], desc: '"Which Christmas carol is your favorite?": a family on the lamplit street smiles at us',
    cam: {pos: [[0, [0.55, 1.45, 5.0]], [65, [0.5, 1.4, 4.6]]], look: [[0, [0.35, 1.12, 0]], [65, [0.35, 1.12, 0]]], fov: 42},
    cast: [{who: 'villwoman', p: [-0.25, 0, 0], rot: 0.2, emo: 'joy', arms: 'heart'}, {who: 'child', p: [0.35, 0, 0.35], rot: 0, emo: 'joy', arms: 'open'}, {who: 'james', p: [0.95, 0, -0.05], rot: -0.2, emo: 'joy'}], focus: null, bloom: 0.2},
  {id: 's27_end', frames: 94, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [2.9, 1.55, 2.3]], [94, [2.55, 1.61, 1.8]]], look: [[0, [1.3, 1.5, 0.1]], [94, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: 0.6, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [60, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q58: Episode = {id: 'q58', shots, mouth: mouth as any};
