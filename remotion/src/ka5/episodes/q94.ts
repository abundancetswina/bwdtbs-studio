import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q94_mouth.json';
import shapes from './q94_shapes.json';

// The shortcut after forty days (Matthew 4:1-11). Timings fit q94_segs.json (30 fps, voice at 1.02x). Rig v7 on every shot with people.
// Opening and closing are modern (bedroom in the evening), introduced by the narrator ("Today after school" / "Back in his room").
// Sipho (CAST5 learner) is fictional; Jesus has no modern lines (He speaks only Matthew 4:4). The devil is NEVER shown in any form:
// the tempter's words are read by the narrator over the stones and the empty wilderness, with wind (`fx: 'wind'`) only.
// The angels of 4:11 = CAST5 angel + angelb in soft light. God the Father is not shown.
const J: V3 = [-4.0, 0, 0.5];
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: J, rot: 0.3, emo: 'neutral', ...o} as any);
const sipho = (o: Partial<Act> = {}): Act => ({who: 'learner', p: [0.1, 0, 0.1], rot: 0.2, emo: 'neutral', holds: 'phone', arms: 'clutch', headPitch: 0.25, ...o} as any);

const raw: Shot[] = [
  {id: 's01_buzz', frames: 95, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Hook "Today after school, Sipho\'s phone buzzes.": a modern bedroom in the evening; Sipho in his school uniform looks down at his phone',
    cam: {pos: [[0, [0.3, 1.5, 4.6]], [95, [0.25, 1.45, 3.9]]], look: [[0, [0, 1.0, -0.4]], [95, [0.05, 1.05, -0.2]]], fov: 40},
    cast: [sipho({emo: 'neutral', emo2: 'surprised', mix: [[30, 0], [80, 0.6]]} as any)], focus: null},
  {id: 's02_leak', frames: 95, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Tomorrow\'s test, leaked in the class chat.": close, his face in the phone light, eyes wide, tempted',
    cam: {pos: [[0, [0.9, 1.4, 3.0]], [95, [0.85, 1.4, 2.75]]], look: [0.1, 1.27, 0.1], fov: 34},
    cast: [sipho({rot: 0.35, emo: 'surprised', emo2: 'anxious', mix: [[20, 0], [80, 0.6]]} as any)], focus: [0.1, 1.3, 0.1], ap: 0.006, blur: 0.012},
  {id: 's03_wild', frames: 140, light: 'GOLD', set: 'wild', cine: {fg: 'rocks'}, desc: '"Matthew\'s Gospel, chapter 4. The Spirit leads Jesus into the wilderness,": wide, Jesus walks alone into the empty wilderness',
    cam: {pos: [[0, [-6.0, 1.4, 9.0]], [140, [-5.4, 1.5, 9.4]]], look: [[0, [-4.6, 1.3, 0.0]], [140, [-4.0, 1.4, 0.4]]], fov: 44},
    cast: [{who: 'jesus', p: [[0, [-6.6, 0, -2.0]], [140, [-4.0, 0, 0.5]]], rot: 0.8, pose: 'walk', emo: 'neutral', lin: true} as any], focus: null},
  {id: 's04_tempt', frames: 90, light: 'SUNSET', set: 'wild', fx: 'wind', desc: '"where the devil tempts Him.": dusk, wind moves over the rocks; Jesus alone, watchful (the devil is never shown)',
    cam: {pos: [[0, [-2.8, 1.5, 3.4]], [90, [-2.9, 1.5, 3.1]]], look: [-4.0, 1.5, 0.5], fov: 38},
    cast: [jesus({rot: 0.6, emo: 'neutral', emo2: 'stern', mix: [[20, 0], [80, 0.4]], headYaw: [[0, 0], [50, -0.3]]} as any)], focus: [-4.0, 1.6, 0.5], ap: 0.006, blur: 0.012},
  {id: 's05_hungry', frames: 85, light: 'SUNSET', set: 'wild', desc: '"After forty days of fasting, He is hungry. Verse 3:": Jesus stands on the dry ground, weary, head bowed',
    cam: {pos: [[0, [-3.1, 1.55, 3.0]], [85, [-3.15, 1.55, 2.8]]], look: [-4.0, 1.45, 0.5], fov: 38},
    cast: [jesus({emo: 'sad', headPitch: 0.3} as any)], focus: [-4.0, 1.6, 0.5], ap: 0.006, blur: 0.012},
  {id: 's06_stones', frames: 123, light: 'SUNSET', set: 'wild', fx: 'wind', cine: {fg: 'rocks'}, desc: 'Matthew 4:3 "If You are the Son of God, command that these stones become bread.": low over the stones of the ground, Jesus standing beyond them, looking down at them',
    cam: {pos: [[0, [-3.3, 0.8, 3.9]], [123, [-3.35, 0.85, 3.6]]], look: [-4.0, 1.25, 0.5], fov: 46},
    cast: [jesus({emo: 'sad', emo2: 'neutral', mix: [[40, 0], [110, 0.5]], headPitch: 0.45} as any)], focus: [-4.0, 1.4, 0.5], ap: 0.006, blur: 0.012},
  {id: 's07_could', frames: 105, light: 'SUNSET', set: 'wild', desc: '"Jesus could do it. He answers, verse 4:": close on Jesus; He lifts His head, calm and resolved',
    cam: {pos: [[0, [-3.35, 1.62, 2.75]], [105, [-3.4, 1.62, 2.55]]], look: [-4.0, 1.6, 0.5], fov: 34},
    cast: [jesus({emo: 'neutral', emo2: 'confident', mix: [[20, 0], [90, 0.7]], headPitch: [[0, 0.35], [60, 0]]} as any)], focus: [-4.0, 1.7, 0.5], ap: 0.006, blur: 0.012},
  {id: 's08_written', frames: 207, light: 'SUNSET', set: 'wild', desc: 'Jesus (Matthew 4:4) "It is written, \'Man shall not live by bread alone, but by every word that proceeds from the mouth of God.\'": close, Jesus answers, one hand on His heart',
    cam: {pos: [[0, [-3.3, 1.6, 2.8]], [207, [-3.35, 1.6, 2.55]]], look: [-4.0, 1.57, 0.5], fov: 34},
    cast: [jesus({rot: 0.4, talk: true, emo: 'confident', emo2: 'compassion', mix: [[60, 0], [200, 0.4]], arms: 'down', armTo: 'heart', armT: [[20, 0], [55, 0.85], [190, 0.85]]} as any)], focus: [-4.0, 1.7, 0.5], ap: 0.006, blur: 0.012, bloom: 0.1},
  {id: 's09_twice', frames: 120, light: 'SUNSET', set: 'wild', fx: 'wind', cine: {fg: 'rocks'}, desc: '"Twice more the devil offers a shortcut,": wide, Jesus stands on a high ridge above the land at sunset, wind in His robe (no other figure)',
    cam: {pos: [[0, [-7.0, 1.2, 8.6]], [120, [-6.4, 1.3, 8.9]]], look: [[0, [-4.0, 1.6, 0.5]], [120, [-4.0, 1.7, 0.5]]], fov: 44},
    cast: [jesus({rot: Math.PI - 0.3, emo: 'neutral', headPitch: 0.05} as any)], focus: null},
  {id: 's10_scripture', frames: 81, light: 'SUNSET', set: 'wild', fx: 'wind', desc: '"and twice more Jesus answers with Scripture. Verse 11:": close, Jesus turns His face away from the view, firm',
    cam: {pos: [[0, [-3.4, 1.62, 2.4]], [81, [-3.45, 1.62, 2.2]]], look: [-4.0, 1.62, 0.5], fov: 34},
    cast: [jesus({rot: [[0, -0.2], [45, 0.6]], emo: 'stern', emo2: 'confident', mix: [[30, 0], [75, 0.6]]} as any)], focus: [-4.0, 1.7, 0.5], ap: 0.006, blur: 0.012},
  {id: 's11_angels', frames: 149, light: 'GOLD', set: 'wild', glow: [[0, 0], [60, 0.7]], desc: 'Matthew 4:11 "Then the devil left Him, and behold, angels came and ministered to Him.": the wind stills; light; two angels in white come to Jesus and kneel beside Him',
    cam: {pos: [[0, [-4.0, 1.5, 7.4]], [149, [-4.0, 1.5, 6.8]]], look: [-4.0, 1.2, 0.4], fov: 44},
    cast: [jesus({rot: 0, emo: 'neutral', emo2: 'joy', mix: [[50, 0], [140, 0.4]]} as any), {who: 'angel', p: [[0, [-6.6, 0, -0.6]], [80, [-4.9, 0, 0.4]]], rot: 1.3, pose: 'walk', emo: 'compassion', lin: true} as any, {who: 'angelb', p: [[0, [-1.4, 0, -0.6]], [80, [-3.1, 0, 0.4]]], rot: -1.3, pose: 'walk', emo: 'compassion', lin: true} as any], focus: null, bloom: 0.15},
  {id: 's12_son', frames: 162, light: 'GOLD', set: 'wild', glow: 0.6, desc: '"Jesus, God the Son, was truly hungry, and still trusted His Father.": close on Jesus in soft light, at peace, a small smile',
    cam: {pos: [[0, [-3.5, 1.62, 2.65]], [162, [-3.55, 1.62, 2.4]]], look: [-4.0, 1.6, 0.5], fov: 34},
    cast: [jesus({rot: 0.25, emo: 'love', emo2: 'joy', mix: [[30, 0], [140, 0.4]]} as any)], focus: [-4.0, 1.7, 0.5], ap: 0.006, blur: 0.012, bloom: 0.16},
  {id: 's13_hover', frames: 108, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Back in his room, Sipho\'s thumb hovers over the file.": Sipho stares at his phone, frozen',
    cam: {pos: [[0, [1.0, 1.45, 3.1]], [108, [0.95, 1.45, 2.85]]], look: [0.1, 1.25, 0.1], fov: 34},
    cast: [sipho({rot: 0.35, emo: 'anxious', headPitch: 0.3} as any)], focus: [0.1, 1.3, 0.1], ap: 0.006, blur: 0.012},
  {id: 's14_nah', frames: 90, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Sipho: "Nah. I\'m deleting it. I\'ll just study." He taps the screen and lowers the phone',
    cam: {pos: [[0, [-0.6, 1.4, 3.0]], [90, [-0.55, 1.4, 2.8]]], look: [0.1, 1.3, 0.1], fov: 34},
    cast: [sipho({rot: -0.25, talk: true, emo: 'neutral', emo2: 'confident', mix: [[10, 0], [70, 0.6]], armTo: 'down', armT: [[50, 0], [88, 0.8]], headPitch: [[0, 0.25], [60, 0.05]]} as any)], focus: [0.1, 1.35, 0.1], ap: 0.006, blur: 0.012},
  {id: 's15_question', frames: 75, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"What shortcut is waiting on your phone?": medium, Sipho alone in the lamplight, phone lowered, thinking',
    cam: {pos: [[0, [0.9, 1.45, 3.2]], [75, [0.8, 1.45, 2.9]]], look: [0.1, 1.15, 0.1], fov: 38},
    cast: [{who: 'learner', p: [0.1, 0, 0.1], rot: 0.3, emo: 'neutral', headPitch: 0.1} as any], focus: [0.1, 1.3, 0.1], ap: 0.006, blur: 0.012},
  {id: 's16_end', frames: 98, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Closing: wide bedroom, Sipho at peace (Follow card added in finishing)',
    cam: {pos: [[0, [0.3, 1.55, 5.2]], [98, [0.3, 1.6, 5.6]]], look: [0, 1.0, -0.5], fov: 42},
    cast: [{who: 'learner', p: [0.1, 0, 0.1], rot: 0.15, emo: 'joy', headPitch: 0.05} as any], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q94: Episode = {id: 'q94', shots, mouth: mouth as any, shapes: shapes as any};
