import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q98_mouth.json';
import shapes from './q98_shapes.json';

// They left their nets (Matthew 4:18-22). Timings fit q98_segs.json (30 fps). Rig v7 on every shot with people.
// The Sea of Galilee = the `wild` set with the new `lake` prop (water from z = -3 back to the far hills, wet shore strip), a `net` on the water
// and a `boat` (both new, 26 Dec 2026). Peter + Andrew wade in the shallows with their net; James, John and their father Zebedee (CAST5 elder) are
// in the boat. Jesus speaks only Matthew 4:19 (Chatterbox jesus). The closing is modern (Thandi, CAST5 learnergirl, in her bedroom at night),
// introduced by the narrator ("Today,"); Jesus has no modern lines. God the Father is not shown.
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const LAKE = {k: 'lake' as const, p: [0, 0, 0] as V3};
const NET = (o: number | [number, number][] = 0) => ({k: 'net' as const, p: [-9.0, 0, -6.6] as V3, o});
const BOAT = {k: 'boat' as const, p: [-2.0, 0, -5.8] as V3};
const PE: V3 = [-9.8, 0, -5.0], AN: V3 = [-8.2, 0, -5.0], J: V3 = [-11.2, 0, -1.2], J2: V3 = [-5.8, 0, -1.3];
const peter = (o: Partial<Act> = {}): Act => ({who: 'peter', p: PE, rot: Math.PI - 0.2, emo: 'neutral', arms: 'reach', ...o} as any);
const andrew = (o: Partial<Act> = {}): Act => ({who: 'andrew', p: AN, rot: -Math.PI + 0.2, emo: 'neutral', arms: 'reach', ...o} as any);
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: J, rot: face(J, [-9.0, 0, -5.4]), emo: 'compassion', ...o} as any);
const inboat = (o: Partial<Act> = {}): Act[] => [{who: 'james', p: [-2.9, 0.22, -5.7], rot: 0.5, emo: 'neutral', arms: 'reach', ...o} as any, {who: 'john', p: [-1.8, 0.22, -5.9], rot: -0.3, emo: 'neutral', arms: 'reach', ...o} as any, {who: 'elder', p: [-0.7, 0.22, -5.7], rot: -0.8, emo: 'neutral'} as any];
const thandi = (o: Partial<Act> = {}): Act => ({who: 'learnergirl', p: [0.1, 0, 0.1], rot: 0.2, emo: 'neutral', holds: 'phone', arms: 'clutch', headPitch: 0.25, ...o} as any);

const raw: Shot[] = [
  {id: 's01_hook', frames: 147, light: 'GOLD', set: 'wild', props: [LAKE, NET(0)], desc: 'Hook "Two brothers throw their net into the lake. Their living depends on it.": morning on the Sea of Galilee; Peter and Andrew stand in the shallows, a round net spread on the water between them',
    cam: {pos: [[0, [-9.0, 1.4, -11.6]], [147, [-9.0, 1.4, -10.9]]], look: [-9.0, 1.0, -5.4], fov: 40},
    cast: [peter(), andrew()], focus: null},
  {id: 's02_shore', frames: 179, light: 'GOLD', set: 'wild', props: [LAKE, NET(0)], cine: {fg: 'grass'}, desc: '"Matthew\'s Gospel, chapter 4. Jesus walks by the Sea of Galilee, a lake in northern Israel.": wide, Jesus walks along the shore, the lake and far hills behind',
    cam: {pos: [[0, [-13.0, 1.5, 6.6]], [179, [-12.4, 1.5, 6.2]]], look: [[0, [-14.4, 1.1, -1.4]], [179, [-12.0, 1.1, -1.2]]], fov: 42},
    cast: [{who: 'jesus', p: [[0, [-16.2, 0, -1.4]], [179, [-11.2, 0, -1.2]]], rot: Math.PI / 2, pose: 'walk', emo: 'neutral', lin: true} as any], focus: null},
  {id: 's03_sees', frames: 133, light: 'GOLD', set: 'wild', props: [LAKE, NET(0)], desc: '"He sees Simon, called Peter, and Andrew his brother. Verse 18:": close on Jesus as He stops and looks out at the two brothers',
    cam: {pos: [[0, [-10.0, 1.6, -3.4]], [133, [-10.1, 1.6, -3.2]]], look: [-11.2, 1.6, -1.2], fov: 34},
    cast: [jesus({rot: [[0, Math.PI / 2], [30, face(J, [-9.0, 0, -5.4])]], emo: 'neutral', emo2: 'compassion', mix: [[20, 0], [70, 0.6]]} as any)], focus: [-11.2, 1.7, -1.2], ap: 0.006, blur: 0.012},
  {id: 's04_casting', frames: 102, light: 'GOLD', set: 'wild', props: [LAKE, NET([[0, 0], [150, 1]])], desc: 'Matthew 4:18 "…casting a net into the sea; for they were fishermen.": closer, Peter and Andrew lean over the net as it sinks, hands on the line',
    cam: {pos: [[0, [-9.0, 1.35, -10.0]], [102, [-9.0, 1.35, -9.6]]], look: [-9.0, 0.9, -5.6], fov: 36},
    cast: [peter({lean: 0.2}), andrew({lean: 0.2, emo: 'confident'})], focus: null},
  {id: 's05_calls', frames: 85, light: 'GOLD', set: 'wild', props: [LAKE, NET(1)], desc: '"Jesus calls to them, verse 19:": from behind the brothers, Jesus on the shore lifts a hand toward them',
    cam: {pos: [[0, [-8.8, 1.75, -10.6]], [85, [-8.9, 1.75, -10.2]]], look: [-10.4, 1.3, -1.6], fov: 40},
    cast: [peter({rot: [[0, Math.PI - 0.2], [30, face(PE, J)]], arms: 'down'} as any), andrew({rot: [[10, -Math.PI + 0.2], [45, face(AN, J)]], arms: 'down'} as any), jesus({rot: face(J, [-9.0, 0, -5.4]), arms: 'down', armTo: 'open', armT: [[10, 0], [40, 0.8]]} as any)], focus: null},
  {id: 's06_follow', frames: 90, light: 'GOLD', set: 'wild', props: [LAKE, NET(1)], desc: 'Jesus (Matthew 4:19) "Follow Me, and I will make you fishers of men.": close on Jesus, warm and direct, one open hand',
    cam: {pos: [[0, [-10.4, 1.6, -3.4]], [90, [-10.5, 1.6, -3.2]]], look: [-11.2, 1.62, -1.2], fov: 32},
    cast: [jesus({talk: true, emo: 'love', arms: 'down', armTo: 'open', armT: [[0, 0.5], [30, 0.8]]} as any)], focus: [-11.2, 1.7, -1.2], ap: 0.006, blur: 0.012, bloom: 0.1},
  {id: 's07_left', frames: 118, light: 'GOLD', set: 'wild', props: [LAKE, NET(1)], desc: '"Verse 20: They immediately left their nets and followed Him.": the brothers wade out of the water to Jesus, the net left floating behind them',
    cam: {pos: [[0, [-8.0, 1.5, 3.2]], [118, [-8.3, 1.5, 2.6]]], look: [-9.8, 1.1, -2.6], fov: 42},
    cast: [{who: 'peter', p: [[0, [-9.8, 0, -4.8]], [118, [-10.4, 0, -2.3]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'andrew', p: [[0, [-8.2, 0, -4.8]], [118, [-9.6, 0, -2.2]]], rot: face([-8.2, 0, -4.8], [-9.6, 0, -2.2]), pose: 'walk', emo: 'joy', lin: true} as any, jesus({rot: 0.9, emo: 'joy'} as any)], focus: null},
  {id: 's08_boat', frames: 116, light: 'GOLD', set: 'wild', props: [LAKE, BOAT], desc: '"Further on, James and John sit in a boat with their father, Zebedee.": the fishing boat in the shallows; James and John work at their nets beside their father',
    cam: {pos: [[0, [-2.2, 1.55, 0.6]], [116, [-2.0, 1.55, 0.1]]], look: [-1.8, 1.05, -5.8], fov: 46},
    cast: inboat(), focus: null},
  {id: 's09_too', frames: 91, light: 'GOLD', set: 'wild', props: [LAKE, BOAT], desc: '"Jesus calls them too. Verse 22:": over Jesus\' shoulder on the shore, James and John look up from the boat',
    cam: {pos: [[0, [-8.4, 1.75, 1.8]], [91, [-8.3, 1.75, 1.5]]], look: [-2.2, 1.2, -5.6], fov: 38},
    cast: [{who: 'jesus', p: J2, rot: face(J2, [-2.0, 0, -5.8]), emo: 'compassion', arms: 'down', armTo: 'open', armT: [[5, 0], [35, 0.8]]} as any, ...inboat({arms: 'down', emo: 'surprised'} as any)], focus: null},
  {id: 's10_boatleft', frames: 131, light: 'GOLD', set: 'wild', props: [LAKE, BOAT], desc: 'Matthew 4:22 "…and immediately they left the boat and their father, and followed Him.": James and John wade ashore to Jesus; Zebedee stays in the boat and watches',
    cam: {pos: [[0, [-3.0, 1.5, 3.4]], [131, [-3.3, 1.5, 2.9]]], look: [-3.8, 1.1, -2.6], fov: 44},
    cast: [{who: 'james', p: [[0, [-2.9, 0, -4.0]], [131, [-4.9, 0, -1.7]]], rot: face([-2.9, 0, -4.0], [-4.9, 0, -1.7]), pose: 'walk', emo: 'joy', lin: true} as any, {who: 'john', p: [[0, [-2.0, 0, -4.1]], [131, [-4.2, 0, -1.9]]], rot: face([-2.0, 0, -4.1], [-4.2, 0, -1.9]), pose: 'walk', emo: 'joy', lin: true} as any, {who: 'elder', p: [-0.7, 0.22, -5.7], rot: -0.4, emo: 'neutral'} as any, {who: 'jesus', p: J2, rot: 2.0, emo: 'joy'} as any], focus: null},
  {id: 's11_himself', frames: 167, light: 'GOLD', set: 'wild', props: [LAKE], cine: {fg: 'grass'}, desc: '"Jesus, God the Son, did not hand them a plan. He called them to Himself.": Jesus walks along the shore and the four fishermen follow Him',
    cam: {pos: [[0, [-6.0, 1.6, 6.0]], [167, [-6.8, 1.6, 5.6]]], look: [[0, [-6.0, 1.1, -1.0]], [167, [-8.2, 1.1, -1.0]]], fov: 42},
    cast: [{who: 'jesus', p: [[0, [-4.6, 0, -1.0]], [167, [-9.4, 0, -1.0]]], rot: -Math.PI / 2, pose: 'walk', emo: 'joy', lin: true} as any,
      {who: 'peter', p: [[0, [-3.4, 0, -1.4]], [167, [-8.2, 0, -1.4]]], rot: -Math.PI / 2, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'andrew', p: [[0, [-2.6, 0, -0.6]], [167, [-7.4, 0, -0.6]]], rot: -Math.PI / 2, pose: 'walk', emo: 'neutral', lin: true} as any,
      {who: 'james', p: [[0, [-1.6, 0, -1.5]], [167, [-6.4, 0, -1.5]]], rot: -Math.PI / 2, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'john', p: [[0, [-0.9, 0, -0.7]], [167, [-5.7, 0, -0.7]]], rot: -Math.PI / 2, pose: 'walk', emo: 'joy', lin: true} as any], focus: null},
  {id: 's12_today', frames: 109, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Today, Thandi is asked to help at the Saturday kids\' club.": a modern bedroom at night; Thandi in her school uniform reads a message on her phone',
    cam: {pos: [[0, [0.3, 1.5, 4.6]], [109, [0.25, 1.45, 3.9]]], look: [[0, [0, 1.0, -0.4]], [109, [0.05, 1.05, -0.2]]], fov: 40},
    cast: [thandi({emo: 'neutral', emo2: 'surprised', mix: [[20, 0], [70, 0.5]]} as any)], focus: null},
  {id: 's13_sleepin', frames: 54, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Saturday is her sleep-in day.": close, her face in the phone light; she sighs and glances away',
    cam: {pos: [[0, [0.9, 1.45, 3.0]], [54, [0.85, 1.45, 2.75]]], look: [0.1, 1.32, 0.1], fov: 34},
    cast: [thandi({rot: 0.35, emo: 'anxious', emo2: 'sad', mix: [[10, 0], [50, 0.5]], headYaw: [[20, 0], [50, -0.35]], headPitch: [[0, 0.3], [50, 0.1]]} as any)], focus: [0.1, 1.35, 0.1], ap: 0.006, blur: 0.012},
  {id: 's14_there', frames: 62, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Thandi: "Okay. I\'ll be there." She decides, a small smile, and types her reply',
    cam: {pos: [[0, [-0.6, 1.45, 3.0]], [62, [-0.55, 1.45, 2.8]]], look: [0.1, 1.35, 0.1], fov: 34},
    cast: [thandi({rot: -0.25, talk: true, emo: 'neutral', emo2: 'joy', mix: [[15, 0], [60, 0.6]], headPitch: [[0, 0.05], [50, 0.25]]} as any)], focus: [0.1, 1.4, 0.1], ap: 0.006, blur: 0.012},
  {id: 's15_question', frames: 97, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"What might Jesus be calling you to leave behind today?": medium, Thandi lowers the phone, thinking, at peace',
    cam: {pos: [[0, [0.9, 1.45, 3.2]], [97, [0.8, 1.45, 2.9]]], look: [0.1, 1.2, 0.1], fov: 38},
    cast: [thandi({rot: 0.3, emo: 'neutral', emo2: 'joy', mix: [[20, 0], [80, 0.4]], arms: 'clutch', armTo: 'down', armT: [[10, 0], [50, 0.8]], headPitch: 0.1} as any)], focus: [0.1, 1.35, 0.1], ap: 0.006, blur: 0.012},
  {id: 's16_end', frames: 103, light: 'GOLD', set: 'wild', props: [LAKE, BOAT], desc: 'Closing: back at the lake, the empty boat with Zebedee, the shore where they followed (Follow card added in finishing)',
    cam: {pos: [[0, [-2.0, 1.6, 2.6]], [103, [-2.0, 1.7, 3.2]]], look: [-1.8, 1.0, -5.8], fov: 44},
    cast: [{who: 'elder', p: [-0.7, 0.22, -5.7], rot: -0.6, emo: 'neutral'} as any], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q98: Episode = {id: 'q98', shots, mouth: mouth as any, shapes: shapes as any};
