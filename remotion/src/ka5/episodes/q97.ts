import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q97_mouth.json';
import shapes from './q97_shapes.json';

// Genesis: Bread and Wine from a King-Priest (Genesis 14:17-24; Hebrews 7:17). Timings fit q97_segs.json (30 fps). Rig v7 on every shot with people.
// Abram returns from rescuing Lot (the battle is never shown) to the open valley of the `wild` set. Melchizedek (new CAST5 line, king of Salem and
// priest of God Most High) brings bread and wine; the king of Sodom (CAST5 ruler) stands by the recovered goods. Abram speaks part of Genesis 14:23
// (Chatterbox oldman). God the Father is never shown (soft light only). The Jesus shots illustrate Hebrews 7:17, not Genesis 14.
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const AB: V3 = [-4.8, 0, 0.4];
const MZ: V3 = [-3.2, 0, 0.7];
const KS: V3 = [-6.6, 0, 1.0];
const MEAL = [{k: 'jar' as const, p: [-2.7, 0, 1.3] as V3}]; // a wine jar at Melchizedek's feet; he carries the bread in a bowl (holds: 'bowl')
const GOODS = [{k: 'coins' as const, p: [-7.4, 0, 1.8] as V3}, {k: 'jar' as const, p: [-7.0, 0, 2.3] as V3}, {k: 'bundle' as const, p: [-7.7, 0, 2.4] as V3}, {k: 'pot' as const, p: [-6.9, 0, 1.9] as V3}, {k: 'bundle' as const, p: [-7.9, 0, 1.5] as V3}];
const CAMP = [{k: 'tent' as const, p: [-8.6, 0, -4.2] as V3, r: 0.3, s: 1.2}, {k: 'donkey' as const, p: [-1.6, 0, -2.2] as V3}];
const abram = (o: Partial<Act> = {}): Act => ({who: 'abram', p: AB, rot: face(AB, MZ), emo: 'neutral', holds: 'staff', ...o} as any);
const melch = (o: Partial<Act> = {}): Act => ({who: 'melchizedek', p: MZ, rot: face(MZ, AB), emo: 'compassion', holds: 'bowl', arms: 'offer', ...o} as any);
const sodom = (o: Partial<Act> = {}): Act => ({who: 'ruler', p: KS, rot: face(KS, AB), emo: 'confident', ...o} as any);

const raw: Shot[] = [
  {id: 's01_hook', frames: 77, light: 'GOLD', set: 'wild', props: [...CAMP], desc: 'Hook "Two kings walk out to meet Abram.": Abram, grey beard and staff, walks home across the valley, his nephew Lot behind him',
    cam: {pos: [[0, [-4.6, 1.6, 4.6]], [77, [-4.5, 1.6, 3.9]]], look: [[0, [-4.8, 1.5, -0.4]], [77, [-4.8, 1.55, 0.4]]], fov: 36},
    cast: [{who: 'abram', p: [[0, [-4.8, 0, -1.6]], [77, [-4.8, 0, 0.2]]], rot: 0, pose: 'walk', emo: 'neutral', holds: 'staff', lin: true} as any, {who: 'lot', p: [[0, [-3.7, 0, -3.0]], [77, [-3.7, 0, -1.2]]], rot: 0, pose: 'walk', emo: 'neutral', lin: true} as any], focus: null},
  {id: 's02_bread', frames: 39, light: 'GOLD', set: 'wild', props: [...MEAL], desc: '"One brings bread.": Melchizedek, in cream and royal purple with a gold circlet, holding a bowl of bread, a jar of wine at his feet',
    cam: {pos: [[0, [-2.4, 1.5, 3.3]], [39, [-2.5, 1.5, 3.0]]], look: [-3.1, 1.35, 0.7], fov: 36},
    cast: [melch({rot: face(MZ, [-2.4, 0, 3.3]) - 0.4, emo: 'compassion'} as any)], focus: [-3.4, 1.3, 0.9], ap: 0.006, blur: 0.012},
  {id: 's03_deal', frames: 53, light: 'GOLD', set: 'wild', props: [...GOODS], desc: '"One brings a deal.": the king of Sodom, in red and gold, opens his hand over a pile of recovered goods',
    cam: {pos: [[0, [-5.6, 1.5, 4.0]], [53, [-5.7, 1.5, 3.7]]], look: [-6.7, 1.3, 1.2], fov: 40},
    cast: [sodom({rot: face(KS, [-5.6, 0, 4.0]) + 0.3, arms: 'down', armTo: 'offer', armT: [[0, 0], [25, 0.8]]} as any)], focus: null},
  {id: 's04_genesis', frames: 201, light: 'GOLD', set: 'wild', props: [...CAMP], cine: {fg: 'rocks'}, desc: '"Genesis, the Bible\'s first book, chapter 14. Abram has just rescued his nephew Lot from raiders.": wide, Abram leads Lot and the freed household back across the valley with a donkey',
    cam: {pos: [[0, [-3.0, 1.8, 11.0]], [201, [-3.4, 1.8, 10.2]]], look: [-4.2, 1.0, 0.0], fov: 44},
    cast: [{who: 'abram', p: [[0, [-6.4, 0, -0.6]], [201, [-4.8, 0, 0.4]]], rot: 1.0, pose: 'walk', emo: 'neutral', holds: 'staff', lin: true} as any, {who: 'lot', p: [[0, [-7.6, 0, -1.6]], [201, [-6.0, 0, -0.6]]], rot: 1.0, pose: 'walk', emo: 'neutral', lin: true} as any, {who: 'villwoman', p: [[0, [-8.6, 0, -0.4]], [201, [-7.0, 0, 0.6]]], rot: 1.0, pose: 'walk', emo: 'neutral', lin: true} as any], focus: null},
  {id: 's05_comes', frames: 104, light: 'GOLD', set: 'wild', props: [...MEAL], desc: '"A priest-king comes out to meet him. Verse 18:": Melchizedek walks toward Abram, who stops and turns',
    cam: {pos: [[0, [-4.0, 1.55, 5.2]], [104, [-4.0, 1.55, 4.7]]], look: [-4.0, 1.4, 0.6], fov: 40},
    cast: [abram({rot: face(AB, MZ)}), {who: 'melchizedek', p: [[0, [-1.6, 0, 0.9]], [104, [-3.2, 0, 0.7]]], rot: face(MZ, AB), pose: 'walk', emo: 'compassion', lin: true} as any], focus: null},
  {id: 's06_offer', frames: 185, light: 'GOLD', set: 'wild', props: [...MEAL], desc: 'Genesis 14:18 "Then Melchizedek king of Salem brought out bread and wine; he was the priest of God Most High.": over Abram\'s shoulder, Melchizedek offers the bread and wine with open hands',
    cam: {pos: [[0, [-5.6, 1.62, 2.4]], [185, [-5.5, 1.62, 2.15]]], look: [-3.4, 1.35, 0.8], fov: 36},
    cast: [abram(), melch({arms: 'down', armTo: 'offer', armT: [[10, 0], [45, 0.85]]} as any)], focus: [-3.3, 1.4, 0.8], ap: 0.006, blur: 0.012},
  {id: 's07_bless', frames: 110, light: 'GOLD', set: 'wild', props: [...MEAL], desc: '"He blesses Abram, and Abram gives him a tenth of everything.": Melchizedek raises his hands in blessing; Abram bows his head',
    cam: {pos: [[0, [-4.0, 1.55, 5.6]], [110, [-4.0, 1.55, 5.2]]], look: [-4.0, 1.4, 0.6], fov: 42},
    cast: [abram({emo: 'reverent' as any, headPitch: [[0, 0], [30, 0.35]]} as any), melch({arms: 'down', armTo: 'bless', armT: [[0, 0], [30, 0.9]]} as any)], focus: null},
  {id: 's08_spoils', frames: 154, light: 'GOLD', set: 'wild', props: [...GOODS, ...MEAL], desc: '"Then the king of Sodom offers him the spoils. Abram answers, verse 23:": the king of Sodom sweeps a hand over the goods toward Abram',
    cam: {pos: [[0, [-5.7, 1.6, 7.2]], [154, [-5.6, 1.6, 6.8]]], look: [-5.8, 1.25, 0.9], fov: 44},
    cast: [abram({rot: face(AB, KS)}), sodom({talk: false, arms: 'down', armTo: 'offer', armT: [[5, 0], [35, 0.85]], emo: 'confident', emo2: 'joy', mix: [[0, 0], [50, 0.4]]} as any)], focus: null},
  {id: 's09_nothing', frames: 120, light: 'GOLD', set: 'wild', props: [...GOODS], desc: 'Abram (Genesis 14:23) "…I will take nothing, from a thread to a sandal strap…": close on Abram, one hand raised, firm and calm',
    cam: {pos: [[0, [-5.3, 1.6, 2.6]], [120, [-5.35, 1.6, 2.4]]], look: [-4.8, 1.62, 0.4], fov: 32},
    cast: [abram({rot: face(AB, KS) + 0.5, holds: undefined, talk: true, emo: 'confident', arms: 'down', armTo: 'bless', armT: [[10, 0], [40, 0.7], [120, 0.7]]} as any)], focus: [-4.8, 1.7, 0.4], ap: 0.006, blur: 0.012},
  {id: 's10_rich', frames: 142, light: 'GOLD', set: 'wild', props: [...GOODS, ...MEAL], desc: '"No one will say Sodom made Abram rich. His blessing comes from God.": Abram turns from the goods back toward Melchizedek and the bread; the king of Sodom lowers his hand',
    cam: {pos: [[0, [-4.9, 1.75, 9.4]], [142, [-4.8, 1.75, 8.9]]], look: [-4.9, 1.15, 0.8], fov: 46},
    cast: [abram({rot: [[0, face(AB, KS)], [50, face(AB, MZ)]]} as any), sodom({emo: 'surprised', arms: 'offer', armTo: 'down', armT: [[20, 0], [60, 0.9]]} as any), melch({emo: 'joy'})], focus: null},
  {id: 's11_hebrews', frames: 155, light: 'SUNSET', set: 'wild', glow: [[0, 0.1], [60, 0.35]], desc: '"Centuries later, the letter to the Hebrews, chapter 7, verse 17, says of Jesus:": evening, Melchizedek alone in the valley, soft light',
    cam: {pos: [[0, [-2.2, 1.5, 4.0]], [155, [-2.35, 1.5, 3.6]]], look: [-3.2, 1.55, 0.7], fov: 36},
    cast: [melch({rot: face(MZ, [-2.2, 0, 4.0]) - 0.6, emo: 'reverent' as any, headPitch: -0.1} as any)], focus: [-3.2, 1.6, 0.7], ap: 0.006, blur: 0.012, bloom: 0.12},
  {id: 's12_priest', frames: 139, light: 'GOLD', set: 'village', desc: 'Hebrews 7:17 "You are a priest forever According to the order of Melchizedek.": illustration, Jesus in a village street in warm light, looking up',
    cam: {pos: [[0, [1.9, 1.5, 3.0]], [139, [1.85, 1.5, 2.7]]], look: [1.1, 1.55, 0.2], fov: 34},
    cast: [{who: 'jesus', p: [1.1, 0, 0.2], rot: 0.6, emo: 'compassion', emo2: 'love', mix: [[20, 0], [100, 0.5]], headPitch: -0.08} as any], focus: [1.1, 1.65, 0.2], ap: 0.006, blur: 0.012, bloom: 0.15},
  {id: 's13_forever', frames: 142, light: 'GOLD', set: 'village', desc: '"Jesus, God the Son, is the Priest-King whose blessing never ends.": Jesus blesses a villager and a child who come to Him',
    cam: {pos: [[0, [1.6, 1.45, 4.2]], [142, [1.6, 1.45, 3.8]]], look: [1.5, 1.2, 0.3], fov: 40},
    cast: [{who: 'jesus', p: [1.1, 0, 0.2], rot: 1.1, emo: 'love', arms: 'down', armTo: 'bless', armT: [[10, 0], [40, 0.85]]} as any, {who: 'villager', p: [2.3, 0, 0.5], rot: -1.5, emo: 'joy'} as any, {who: 'child', p: [1.9, 0, 0.9], rot: -1.9, emo: 'joy'} as any], focus: null},
  {id: 's14_question', frames: 66, light: 'SUNSET', set: 'wild', props: [...MEAL], desc: '"Whose offer are you reaching for?": back in the valley at sunset, close on Abram, at peace beside the bread and wine',
    cam: {pos: [[0, [-4.15, 1.6, 2.9]], [66, [-4.2, 1.6, 2.7]]], look: [-4.8, 1.62, 0.4], fov: 34},
    cast: [abram({rot: 0.6, emo: 'confident', emo2: 'joy', mix: [[0, 0], [50, 0.4]]} as any)], focus: [-4.8, 1.7, 0.4], ap: 0.006, blur: 0.012, bloom: 0.12},
  {id: 's15_end', frames: 102, light: 'SUNSET', set: 'wild', props: [...CAMP, ...MEAL], desc: 'Closing: wide, Abram and Melchizedek in the valley at sunset (Follow card added in finishing)',
    cam: {pos: [[0, [-4.0, 1.7, 9.6]], [102, [-4.0, 1.75, 10.2]]], look: [-4.0, 1.1, 0.5], fov: 44},
    cast: [abram({emo: 'joy'}), melch({emo: 'joy'})], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q97: Episode = {id: 'q97', shots, mouth: mouth as any, shapes: shapes as any};
