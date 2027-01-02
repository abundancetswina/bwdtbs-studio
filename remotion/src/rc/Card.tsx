// RC card actors v2 (upgrade sprint, 26 Dec 2026). A 2D drawn character on a card that stands in the inked 3D world and turns to the
// camera. Construction follows measured rules of the "2D cards in an inked 3D world" look (study notes in the MIT ricksclips-style-kit):
// adults 3.5 head-heights; heads a little wider than tall with a pointed crown, fuller jaw, chin taper, ~8% asymmetry toward the facing side
// and a slight tilt; plum ink (#241726) about 3x thicker on the bottom / shadow side; soft crescent shading, no blush, no catchlights;
// lidded deadpan default eyes set close together; thick tapered brows; small mouths shifted to the facing side; bean torsos with a strong
// lit-to-shadow gradient and a rim light; thin single-stroke limbs, ink-dot hands, short stroke feet. Real lip sync (Rhubarb shapes A-H, X).
// Front (3/4) view and a side view for walking across the screen. All drawing code is ours; the cast is our own Bible cast.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {drawProne} from './CardProne'; // q103: pose 'prone' (a man fallen on his face), drawn in its own file
import {drawSalt} from './Hands'; // q109: the pillar of salt
import {drawOutfit, drawMane} from './EdenCard'; // lf11: leaves, fig-leaf garments and skin tunics for adam / eve
import {drawLamb, drawBasket} from './Lamb'; // q106: holds 'lamb' / 'basket' (a gift carried to the altar)

export type CardLook = {skin: string; robe: string; robe2?: string; sash?: string; mantle?: string; hood?: string; cloth?: string; band?: string;
  hair?: string; hairStyle?: 'none' | 'short' | 'long' | 'curly'; beard?: string; beardStyle?: 'none' | 'short' | 'full' | 'long'; brow?: string;
  build?: 'adult' | 'stout' | 'kid' | 'tall'; turban?: string; trim?: string; veil?: string; seed?: number; quirk?: boolean; /** q101: a gently rounded front (Hagar, Genesis 16:4) */ belly?: boolean; /** q110: grey-streaked hair and beard: [light, dark] strokes, and wild tufts at the temples */ streak?: [string, string]; /** lf11 (rc/EdenCard.ts): drawn over the body: leaves in front of it, a garment of fig leaves, a tunic of skin */ outfit?: 'bush' | 'figleaf' | 'hide'; /** lf11: long loose hair over the shoulders */ mane?: boolean; /** lf11: the colour of the (bare) arms */ armC?: string};
export const CARDS: Record<string, CardLook> = {
  jesus: {skin: '#f1c9a0', robe: '#f7f1e4', sash: '#c49a3c', mantle: '#2f63b0', hair: '#6a4226', hairStyle: 'long', beard: '#6a4226', beardStyle: 'short', build: 'tall', seed: 3},
  judas: {skin: '#e2b088', robe: '#6e5a44', robe2: '#4a3c2e', sash: '#9a2c22', hood: '#54443a', hair: '#1e140e', hairStyle: 'curly', beard: '#1e140e', beardStyle: 'short', seed: 11, quirk: true},
  peter: {skin: '#e8b890', robe: '#3a6a9a', sash: '#8a6a3a', cloth: '#e2d2aa', band: '#2a4a74', beard: '#8a7a70', beardStyle: 'full', brow: '#6a5a52', build: 'stout', seed: 5},
  john: {skin: '#f4d0aa', robe: '#ece0c4', sash: '#d0602e', hair: '#5a3420', hairStyle: 'curly', build: 'adult', seed: 7},
  james: {skin: '#e6ba8e', robe: '#2e8a86', sash: '#e8dcc0', hair: '#2a1a10', hairStyle: 'short', beard: '#2a1a10', beardStyle: 'full', seed: 9},
  andrew: {skin: '#d8a476', robe: '#c8742a', sash: '#5a3a1a', hair: '#2a1a10', hairStyle: 'short', beard: '#2a1a10', beardStyle: 'short', seed: 13},
  jamesa: {skin: '#e2b088', robe: '#5a6e9a', sash: '#d8b060', hair: '#3a2414', hairStyle: 'curly', beard: '#3a2414', beardStyle: 'short', build: 'adult', seed: 33}, // James son of Alphaeus
  potter: {skin: '#d4a070', robe: '#8a6a4a', sash: '#c8a050', cloth: '#e8dcc0', beard: '#4a3020', beardStyle: 'full', build: 'stout', seed: 31},
  philip: {skin: '#eec49c', robe: '#b03a3a', sash: '#e8d8b0', hair: '#8a5a2a', hairStyle: 'curly', beard: '#8a5a2a', beardStyle: 'short', seed: 23},
  bartholomew: {skin: '#c8946a', robe: '#3a7a4a', sash: '#d8c070', cloth: '#f0e6cc', beard: '#1a120c', beardStyle: 'full', build: 'stout', seed: 25},
  simon: {skin: '#dcaa7c', robe: '#2a3a6a', sash: '#c04a2a', hair: '#1a120c', hairStyle: 'short', beard: '#1a120c', beardStyle: 'full', seed: 27},
  thaddaeus: {skin: '#f0caa4', robe: '#8a7a3a', sash: '#3a5a8a', hair: '#4a2a18', hairStyle: 'curly', beard: '#4a2a18', beardStyle: 'short', build: 'tall', seed: 29},
  thomas: {skin: '#dcaa80', robe: '#9a4e2a', sash: '#d8b060', hair: '#1e140e', hairStyle: 'short', beard: '#1e140e', beardStyle: 'short', seed: 15},
  matthew: {skin: '#ecc096', robe: '#7a5a8a', sash: '#c8a050', cloth: '#efe3c8', band: '#6a4a7a', beard: '#4a2a18', beardStyle: 'short', seed: 17},
  caiaphas: {skin: '#f0c8a0', robe: '#4e2a72', robe2: '#d8b040', sash: '#e0b030', turban: '#efe4c4', trim: '#e0b030', beard: '#5e5a64', beardStyle: 'long', brow: '#4e4a54', build: 'stout', seed: 19, quirk: true},
  priest2: {skin: '#e2b48a', robe: '#ece2ca', robe2: '#8a2e44', sash: '#d0a840', turban: '#f2e8d4', trim: '#d0a840', beard: '#2a1a10', beardStyle: 'long', seed: 21},
  priest3: {skin: '#d6a47a', robe: '#e2d8be', robe2: '#2e6a6a', sash: '#d0a840', turban: '#ece0c8', trim: '#d0a840', beard: '#6a6064', beardStyle: 'full', build: 'stout', seed: 23},
  guard: {skin: '#d6a074', robe: '#8a2e22', sash: '#3a2a1a', cloth: '#5a4a3a', band: '#8a2e22', beard: '#1e140e', beardStyle: 'short', seed: 25},
  // Old Testament cast (q99 Genesis 15, 27 Dec 2026): Abram is old, white-bearded, in a striped head cloth; Sarai; Eliezer the steward; two plain men for asides
  abram: {skin: '#e0b088', robe: '#b0462e', robe2: '#7a2e20', sash: '#e8d8a8', mantle: '#3a5a7a', cloth: '#efe6cc', band: '#b0462e', beard: '#f2efe8', beardStyle: 'long', brow: '#e6e2da', build: 'adult', seed: 41},
  sarai: {skin: '#ecc09a', robe: '#2e7a78', sash: '#e8c860', veil: '#f0e4c8', seed: 43},
  eliezer: {skin: '#c8946a', robe: '#8a8a5a', sash: '#5a3a22', cloth: '#d8c8a0', band: '#5a3a22', beard: '#2a1a10', beardStyle: 'short', build: 'stout', seed: 45},
  man1: {skin: '#d8a476', robe: '#9a7a52', sash: '#4a3a2a', hair: '#2a1a10', hairStyle: 'short', beard: '#2a1a10', beardStyle: 'full', seed: 47},
  man2: {skin: '#e6ba8e', robe: '#6a7a8a', sash: '#c8b080', hair: '#2a1a10', hairStyle: 'curly', beard: '#2a1a10', beardStyle: 'short', build: 'stout', seed: 49},
  paul: {skin: '#e2b48a', robe: '#7a6a52', sash: '#3a2a1e', mantle: '#5a3a2e', hair: '#3a2a20', hairStyle: 'short', beard: '#3a2a20', beardStyle: 'full', brow: '#2a1a14', seed: 51}, // the apostle Paul (Romans), q99
  // q100 (28 Dec 2026): the crowd on the Galilee hillside (Matthew 4:25-5:1): ordinary people, never named; plus three figures for a labelled aside
  crowd1: {skin: '#d8a476', robe: '#b8a070', sash: '#6a4a2a', cloth: '#e8dcc0', band: '#6a4a2a', beard: '#2a1a10', beardStyle: 'short', seed: 61},
  crowd2: {skin: '#ecc09a', robe: '#a8584a', sash: '#e8d8a8', veil: '#e6d6b4', seed: 63},
  crowd3: {skin: '#c8946a', robe: '#5a7a5a', sash: '#d8c070', hair: '#1a120c', hairStyle: 'short', beard: '#1a120c', beardStyle: 'full', build: 'stout', seed: 65},
  crowd4: {skin: '#e6ba8e', robe: '#d0b890', sash: '#8a3a2a', veil: '#5a6a8a', seed: 67},
  crowd5: {skin: '#dcaa7c', robe: '#8a5a3a', sash: '#d8c8a0', cloth: '#c8b48c', band: '#3a2a1a', beard: '#8a8078', beardStyle: 'long', brow: '#6a6058', seed: 69},
  crowd6: {skin: '#f0caa4', robe: '#6a8aa8', sash: '#e8dcc0', hair: '#4a2a18', hairStyle: 'curly', build: 'kid', seed: 71},
  crowd7: {skin: '#d4a070', robe: '#c88a4a', sash: '#5a3a22', hair: '#2a1a10', hairStyle: 'curly', beard: '#2a1a10', beardStyle: 'short', build: 'tall', seed: 73},
  crowd8: {skin: '#e8b890', robe: '#3a3a44', sash: '#2a2a30', veil: '#2e2e3a', seed: 75}, // a woman in dark mourning clothes
  crowd9: {skin: '#c8946a', robe: '#9a9a7a', sash: '#4a5a3a', cloth: '#e0d4b4', band: '#4a5a3a', beard: '#3a2a20', beardStyle: 'full', seed: 77},
  crowd10: {skin: '#ecc096', robe: '#b87a8a', sash: '#e8d8b0', veil: '#f0e4c8', build: 'stout', seed: 79},
  crowd11: {skin: '#e2b088', robe: '#7a6a9a', sash: '#d0b060', hair: '#3a2414', hairStyle: 'short', beard: '#3a2414', beardStyle: 'short', seed: 81},
  crowd12: {skin: '#d8a476', robe: '#d8c8a0', sash: '#a85a2a', hair: '#1e140e', hairStyle: 'curly', build: 'kid', seed: 83},
  crowd13: {skin: '#dcaa80', robe: '#4a7a8a', sash: '#e0d0a0', cloth: '#efe3c8', band: '#4a7a8a', beard: '#5a4a40', beardStyle: 'short', build: 'stout', seed: 85},
  crowd14: {skin: '#f0c8a0', robe: '#c8a85a', sash: '#6a3a2a', veil: '#a85a4a', seed: 87},
  richman: {skin: '#f0c8a0', robe: '#6a2a7a', robe2: '#d8b040', sash: '#e0b030', turban: '#f4ecd8', trim: '#e0b030', beard: '#3a2a20', beardStyle: 'full', build: 'stout', seed: 89},
  strongman: {skin: '#d6a074', robe: '#8a2e22', sash: '#3a2a1a', hair: '#1e140e', hairStyle: 'short', beard: '#1e140e', beardStyle: 'short', build: 'tall', seed: 91},
  winner: {skin: '#e6ba8e', robe: '#f0e8d8', sash: '#3a8a4a', hair: '#5a3420', hairStyle: 'curly', band: '#3a8a4a', build: 'adult', seed: 93},
  woman: {skin: '#ecbe94', robe: '#7a5a8a', sash: '#c8a050', veil: '#ece0c8', seed: 27},
  // q101 (29 Dec 2026, Genesis 16): Hagar, Sarai's Egyptian maid: warm brown skin, a plain undyed linen dress with a cord belt, a flax headscarf; with child (verse 4)
  // q103 (30 Dec 2026, Genesis 17): Ishmael at thirteen (verse 25), Hagar's and Abram's son: a herd boy in a short undyed tunic
  ishmael: {skin: '#cc9a6c', robe: '#dcc9a0', sash: '#8a5e3a', hair: '#1e140e', hairStyle: 'curly', brow: '#1e140e', build: 'kid', seed: 103},
  // q104 (30 Dec 2026, Matthew 5:20): a scribe and a Pharisee, respected and careful men (no villain look): plain dignified robes, covered heads
  scribe: {skin: '#e2b48a', robe: '#3f5a7a', robe2: '#e8dcc0', sash: '#b8904a', cloth: '#efe6d0', band: '#3f5a7a', beard: '#b8b0a8', beardStyle: 'long', brow: '#8a8078', build: 'adult', seed: 101},
  pharisee: {skin: '#dcaa80', robe: '#2f5f52', robe2: '#efe6d0', sash: '#c8a050', cloth: '#f4ecd8', band: '#2f5f52', beard: '#3a2a20', beardStyle: 'full', brow: '#2a1a14', build: 'tall', seed: 103},
  // q105 (31 Dec 2026, Genesis 18:2): the three men who stand by Abraham: drawn ALIKE on purpose (same plain travelling clothes, same build, same beard), none marked out
  visitor1: {skin: '#dcaa7c', robe: '#cdb88c', sash: '#6a4a2e', mantle: '#8a7450', cloth: '#ece2c8', band: '#6a4a2e', beard: '#2e2018', beardStyle: 'short', brow: '#2e2018', build: 'adult', seed: 111},
  visitor2: {skin: '#dcaa7c', robe: '#cdb88c', sash: '#6a4a2e', mantle: '#8a7450', cloth: '#ece2c8', band: '#6a4a2e', beard: '#2e2018', beardStyle: 'short', brow: '#2e2018', build: 'adult', seed: 113},
  visitor3: {skin: '#dcaa7c', robe: '#cdb88c', sash: '#6a4a2e', mantle: '#8a7450', cloth: '#ece2c8', band: '#6a4a2e', beard: '#2e2018', beardStyle: 'short', brow: '#2e2018', build: 'adult', seed: 115},
  // q106 (31 Dec 2026, Matthew 5:23-26): the worshipper Jesus pictures (madder-red robe, white head cloth with a red band: the one person we follow), his brother (same family colouring, slate-blue robe), a town judge (dark robe, grey beard; a plain office, not a villain)
  giver: {skin: '#e0b088', robe: '#c2382e', robe2: '#a02a24', sash: '#3a2a1e', cloth: '#f6eedb', band: '#c2382e', beard: '#2a1a10', beardStyle: 'short', brow: '#2a1a10', build: 'adult', seed: 111},
  brother: {skin: '#e0b088', robe: '#5b7fa6', sash: '#c89a4a', hair: '#2a1a10', hairStyle: 'curly', beard: '#2a1a10', beardStyle: 'full', brow: '#2a1a10', build: 'stout', seed: 113},
  judge: {skin: '#dcaa80', robe: '#3b3350', robe2: '#e6dcc4', sash: '#8a7a5a', turban: '#ece2cc', trim: '#8a7a5a', beard: '#a8a0a0', beardStyle: 'long', brow: '#6a6268', build: 'stout', seed: 115},
  // q108 (1 Jan 2027, Matthew 5:27-30): the man with clean hands: OUR picture, never named, never badged; a sunflower robe no other card wears (rc/Heart.tsx draws his big hands)
  cleanman: {skin: '#e6b68a', robe: '#f0c02c', sash: '#7a3a6a', hair: '#7a4a2a', hairStyle: 'curly', beard: '#7a4a2a', beardStyle: 'short', brow: '#4a2c18', build: 'adult', seed: 121},
  // q110 (2 Jan 2027, Matthew 5:31-37): the jar seller and the buyer: OUR picture, never named, never badged. He wears the one emerald robe; big hands are rc/Market.tsx
  seller: {skin: '#e0ac80', robe: '#1fa763', sash: '#f2902c', hair: '#8b857f', hairStyle: 'curly', beard: '#8b857f', beardStyle: 'full', brow: '#4c4643', build: 'stout', seed: 131, streak: ['#ece8e1', '#544d49']},
  buyer: {skin: '#dca67a', robe: '#d9523e', sash: '#f2c04a', veil: '#f6ead0', brow: '#3a2418', build: 'adult', seed: 133},
  // q109 (2 Jan 2027, Genesis 19): Lot, Abraham's nephew (peacock-blue robe no other card wears, mustard sash, greying curly hair and beard), his wife (raspberry robe, cream veil), their two daughters, and the two sons-in-law. The two men are visitor1 and visitor2 (q105)
  lot: {skin: '#dfae84', robe: '#0f9fb4', robe2: '#f0dcae', sash: '#e8a82e', hair: '#6e5f58', hairStyle: 'curly', beard: '#6e5f58', beardStyle: 'full', brow: '#43352f', build: 'stout', seed: 131},
  lotwife: {skin: '#ecbe94', robe: '#c43f6c', sash: '#f0c860', veil: '#f6e8cc', brow: '#4a2c20', build: 'adult', seed: 133},
  lotgirl1: {skin: '#ecc09a', robe: '#e88a2c', sash: '#fff0cc', veil: '#f8d48a', brow: '#3a2218', build: 'adult', seed: 135},
  lotgirl2: {skin: '#ecc09a', robe: '#8a66c4', sash: '#f0e0b0', veil: '#d8c4f0', brow: '#3a2218', build: 'adult', seed: 137},
  soninlaw1: {skin: '#d8a476', robe: '#6f9a3a', sash: '#4a3020', hair: '#1e140e', hairStyle: 'curly', beard: '#1e140e', beardStyle: 'short', build: 'tall', seed: 139},
  soninlaw2: {skin: '#e6ba8e', robe: '#d2603a', sash: '#f0dcae', hair: '#5a3420', hairStyle: 'short', brow: '#3a2014', build: 'stout', seed: 141},
  // lf11 (2 Jan 2027, Genesis 3): Adam and Eve, ALWAYS covered: `_bush` before verse 7 (plants from the chest down), plain = fig-leaf garments (3:7), `_hide` = tunics of skin (3:21). One mouth track each (adam, eve)
  adam_bush: {skin: '#d9a070', robe: '#d9a070', hair: '#3a2216', hairStyle: 'curly', beard: '#3a2216', beardStyle: 'short', brow: '#2a170e', build: 'tall', seed: 151, outfit: 'bush', armC: '#c48a5c'},
  adam: {skin: '#d9a070', robe: '#d9a070', hair: '#3a2216', hairStyle: 'curly', beard: '#3a2216', beardStyle: 'short', brow: '#2a170e', build: 'tall', seed: 151, outfit: 'figleaf', armC: '#c48a5c'},
  adam_hide: {skin: '#d9a070', robe: '#96683e', hair: '#3a2216', hairStyle: 'curly', beard: '#3a2216', beardStyle: 'short', brow: '#2a170e', build: 'tall', seed: 151, outfit: 'hide', armC: '#c48a5c'},
  eve_bush: {skin: '#dea87c', robe: '#dea87c', hair: '#4a2618', hairStyle: 'long', brow: '#3a1c12', build: 'adult', seed: 153, outfit: 'bush', mane: true, armC: '#ca9468'},
  eve: {skin: '#dea87c', robe: '#dea87c', hair: '#4a2618', hairStyle: 'long', brow: '#3a1c12', build: 'adult', seed: 153, outfit: 'figleaf', mane: true, armC: '#ca9468'},
  eve_hide: {skin: '#dea87c', robe: '#a8784a', hair: '#4a2618', hairStyle: 'long', brow: '#3a1c12', build: 'adult', seed: 153, outfit: 'hide', mane: true, armC: '#ca9468'},
  hagar: {skin: '#c08c60', robe: '#ece2c8', sash: '#8a5e3a', veil: '#cdb688', brow: '#2a1a12', build: 'adult', belly: true, seed: 97},
};
CARDS.priest = CARDS.priest2; // the chief priest who speaks in Matthew 27:4 (same face as priest2, own mouth track "priest")
const INK = '#241726';
const C3 = (h: string) => new THREE.Color(h);
const mul = (h: string, k: [number, number, number]) => { const c = C3(h); c.r *= k[0]; c.g *= k[1]; c.b *= k[2]; return '#' + c.getHexString(); };
const mix = (a: string, b: string, t: number) => '#' + C3(a).lerp(C3(b), t).getHexString();
const SH_SKIN: [number, number, number] = [0.96, 0.84, 0.82], SH_CLOTH: [number, number, number] = [0.64, 0.66, 0.76];
const hh = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };

export type CardProps = {who: string; p: [number, number, number]; rot?: number; f: number; pose?: string; arms?: string; armBlend?: [string, number];
  emo?: string; emo2?: string; mixT?: number; talkO?: number; shape?: string; headPitch?: number; headYaw?: number; holds?: string; s?: number; id?: string; tint?: string; lean?: number; gaze?: [number, number]; dist?: number; tears?: number; /** q102: brightness 0..1 (a dark room) */ dim?: number;
  /** q103: up / shake = pose 'prone' (head lift 0..1, laughing shoulders); tip = the card falls over about its feet (radians, toward the way it faces); down 0..1 = sinks from standing to its knees (a rise or a kneel inside one shot); pose2 + poseT >= 0.5 = change pose inside a shot; dusty 0..1 = dust on beard and robe */ up?: number; shake?: number; tip?: number; down?: number; pose2?: string; poseT?: number; dusty?: number; /** q105: closed rest mouth (the beard's mouth opening is covered, one dark line) */ shut?: boolean; /** q108: with shut, the closed mouth line curves: +1 smile .. -1 turned down */ smirk?: number; /** q108: eyes never blink */ noblink?: boolean; /** q109: where the hand on the screen's left / right goes (world point + weight 0..1): the arm follows it, so two cards can hold hands */ handL?: [number, number, number, number]; handR?: [number, number, number, number]; /** internal: the same in card units */ hL?: [number, number, number, number]; hR?: [number, number, number, number]; /** q109 fix: the arm that goes to handL / handR is one tapering sleeve: [half width at the shoulder (m), half width at the wrist (m, where the hand is)] */ armW?: [number, number]; /** q109 fix: the near arm is drawn before the robe, so its top is hidden behind the shoulder */ armBack?: boolean; /** q109: 0..1 white salt climbs the figure from the hem up, then a plain pillar (rc/Hands.ts) */ salt?: number; saltWarm?: number};

type Pt = [number, number];
// superellipse blob with crown/jaw exponents, egg taper, asymmetry, rotation and a little hand-drawn wobble
const blob = (cx: number, cy: number, a: number, b: number, o: {nTop: number; nBot: number; egg: number; asym: number; rot: number; seed: number; noise?: number}): Pt[] => {
  const pts: Pt[] = []; const N = 72;
  for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), n = s < 0 ? o.nTop : o.nBot;
    let X = Math.sign(c) * Math.pow(Math.abs(c), 2 / n), Y = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    X *= (1 + o.egg * Y) * (1 + o.asym * Math.sign(X));
    const w = 1 + (o.noise ?? 0.008) * (Math.sin(2 * t + o.seed) + 0.6 * Math.sin(3 * t + o.seed * 2) + 0.4 * Math.sin(4 * t + o.seed * 3));
    let x = a * X * w, y = b * Y * w; const r = o.rot; pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]); }
  return pts;
};
const path = (g: CanvasRenderingContext2D, P: Pt[]) => { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) { const q = P[i], m = P[(i + 1) % P.length]; g.quadraticCurveTo(q[0], q[1], (q[0] + m[0]) / 2, (q[1] + m[1]) / 2); } g.closePath(); };
// shaded, inked shape: ink shadow-offset copy (thick side bottom / away from light), soft crescent shading, rim light, thin top line
const inked = (g: CanvasRenderingContext2D, P: Pt[], fill: string, sh: [number, number, number], w0: number, R: number, light: Pt, opts: {spread?: number; rim?: boolean; clip?: (g: CanvasRenderingContext2D) => void} = {}) => {
  g.save(); path(g, P); g.lineWidth = w0 * 1.25; g.strokeStyle = INK; g.translate(-light[0] * w0 * 0.42, -light[1] * w0 * 0.42); path(g, P); g.stroke(); g.restore();
  g.save(); path(g, P); g.clip();
  g.fillStyle = mul(fill, sh); g.fill();
  const sp = opts.spread ?? 0.3; g.filter = `blur(${(R * (sp > 0.4 ? 0.18 : 0.09)).toFixed(1)}px)`;
  g.translate(light[0] * R * sp, light[1] * R * sp); path(g, P); g.fillStyle = fill; g.fill(); g.filter = 'none';
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (opts.clip) opts.clip(g);
  if (opts.rim) { g.save(); g.translate(-light[0] * 5, -light[1] * 5); g.globalCompositeOperation = 'source-atop'; path(g, P); g.lineWidth = 6; g.strokeStyle = 'rgba(255,240,220,0.0)'; g.stroke(); g.restore(); }
  g.restore();
  path(g, P); g.lineWidth = w0 * 0.55; g.strokeStyle = INK; g.stroke();
};
const stroke = (g: CanvasRenderingContext2D, pts: Pt[], w: number, c = INK) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.lineWidth = w; g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); };
const taper = (g: CanvasRenderingContext2D, a: Pt, b: Pt, w0: number, w1: number, c = INK) => { // a tapered stroke (brows, beards, folds)
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - L * 0.08;
  g.beginPath(); g.moveTo(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2); g.quadraticCurveTo(mx + nx * (w0 + w1) / 4, my + ny * (w0 + w1) / 4, b[0] + nx * w1 / 2, b[1] + ny * w1 / 2);
  g.lineTo(b[0] - nx * w1 / 2, b[1] - ny * w1 / 2); g.quadraticCurveTo(mx - nx * (w0 + w1) / 4, my - ny * (w0 + w1) / 4, a[0] - nx * w0 / 2, a[1] - ny * w0 / 2); g.closePath(); g.fillStyle = c; g.fill();
  g.beginPath(); g.arc(a[0], a[1], w0 / 2, 0, Math.PI * 2); g.arc(b[0], b[1], w1 / 2, 0, Math.PI * 2); g.fill();
};
const dot = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c = INK) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = c; g.fill(); };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, c: string, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, Math.PI * 2); g.fillStyle = c; g.fill(); };

// arm poses as [shoulder->hand angle (deg, 0 = straight down, + = outward), bend (deg), reach (0..1 of max)], near arm then far arm
const ARMS: Record<string, [number, number, number, number, number, number]> = {
  down: [10, 24, 0.96, 10, 24, 0.96], open: [58, -30, 0.95, 58, -30, 0.95], pray: [-22, 70, 0.6, -22, 70, 0.6], reach: [80, -10, 1, 12, 6, 1], bless: [150, -40, 0.85, 12, 6, 1],
  heart: [-35, 80, 0.62, 12, 6, 1], gesture: [48, 40, 0.8, 10, 6, 1], swing: [10, 6, 1, 10, 6, 1], offer: [40, 30, 0.82, 40, 30, 0.82], point: [95, 0, 1, 12, 6, 1],
  clutch: [-24, 80, 0.55, -24, 80, 0.55], gather: [32, 12, 0.95, 26, 14, 0.95], hold: [26, 40, 0.75, 10, 6, 1], fist: [70, 40, 0.8, 10, 6, 1],
  taste: [-150, -60, 0.5, 10, 24, 0.96], // q102: the near hand lifted to the mouth
  toward: [40, -10, 1, 30, -8, 0.95], // q102: both hands held out and down, toward people sitting below
  write: [-4, 46, 0.7, 30, 30, 0.72], count: [112, 64, 0.62, 10, 24, 0.96], carry: [18, 44, 0.74, 18, 44, 0.74], // q104: writing at a table; the near hand up to count on its fingers; both hands in front, carrying a scroll
  extend: [66, -8, 1, 14, 10, 0.98], // q102: the near hand held out and a little down, toward people sitting lower
  rest: [100, 14, 0.9, 10, 24, 0.96], // q103: the near hand out at chest height, resting on something (a board, a wall); hand about 0.59 m to the side, 1.19 m up
  brush: [-158, -70, 0.42, 10, 24, 0.96], // q103: the near hand at the beard (brushing dust off)
  flail: [128, -50, 0.95, 112, 40, 0.9], // q103: both arms thrown up and out (falling)
  thumb: [124, -34, 0.78, 10, 24, 0.96], // q105: the near hand up by the shoulder, jerking a thumb at something behind
  back: [-14, 30, 0.5, -14, 30, 0.5], // q108: both hands behind the back (both arms are drawn behind the robe)
  shade: [169, -40, 0.78, 10, 24, 0.96], // q103: the near hand held flat over the eyes (looking into the distance)
  finger: [142, -44, 0.82, 10, 24, 0.96], five: [150, -30, 0.9, 10, 24, 0.96], ten: [146, -36, 0.84, 146, -36, 0.84], scaleA: [100, -30, 0.86, 54, -16, 0.9], scaleB: [54, -16, 0.9, 100, -30, 0.86], calm: [52, -26, 0.92, 52, -26, 0.92], host: [24, 40, 0.75, 72, -10, 0.95], price: [24, 40, 0.75, 138, -36, 0.86], // q107: (host = the near hand holds the staff, the far hand shows the way) one raised finger; a raised open hand (five); both hands up with all ten fingers; hands weighing like a pair of scales (blend scaleA <-> scaleB); both palms pressed down and out
};
const lerpA = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
// facial expression set (our names -> drawing recipe)
const EXPR: Record<string, string> = {neutral: 'neutral', stern: 'stern', joy: 'grin', sad: 'sad', anxious: 'nervous', surprised: 'shock', compassion: 'smile', love: 'smile_closed', confident: 'smile', reverent: 'closed', attentive: 'open' /* q102: open-eyed listening, plain mouth */, wide: 'wide' /* q102: wide eyes, mouth closed */, awe: 'awe' /* q101: wide eyes, a small round mouth */, caught: 'caught' /* q105: found out: raised inner brows, a small down-turned mouth, a bead of sweat */, longing: 'longing' /* q109: for a PROFILE only: open eye, the brow rising toward the nose, a small level mouth */};

function drawCard(g: CanvasRenderingContext2D, L: CardLook, o: CardProps, face: number, side: boolean) {
  const W0 = 600, H0 = 1000; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W0, H0);
  if (o.pose === 'prone') { drawProne(g, L, o, face, {redraw: (g2, o2) => drawCard(g2, L, o2, face, false), blob, inked, stroke, dot, mix}); return; } // q103
  const f = o.f, seed = L.seed ?? 1;
  const build = L.build ?? 'adult';
  const a = build === 'kid' ? 112 : 118, b = build === 'kid' ? 108 : 111, HH = 2 * b, W = 2 * a, u = W / 100;
  const robeLen = build === 'kid' ? 0.85 : build === 'stout' ? 1.95 : build === 'tall' ? 2.12 : 2.0; // chin -> hem (robes are long)
  const legLen = build === 'kid' ? 0.6 : 0.5;
  const tw = (build === 'stout' ? 0.98 : 0.86) * W; // robe torso width
  const sitg = o.pose === 'sitg', sit = o.pose === 'sit' || sitg, kneel = o.pose === 'kneel'; // 'sit' = on a seat (legs forward); q102 'sitg' = on the ground, cross-legged
  const walk = o.pose === 'walk' || o.pose === 'run';
  // walk cycle from the distance walked (feet plant), 2 steps per cycle, about 0.62 m per step
  const ph = walk ? ((o.dist ?? f * 0.045) / 1.24) * Math.PI * 2 : 0;
  // bob: lowest at contact (legs spread, |sin|=1), highest at passing (sin=0); ~4% of the figure height, a sharp rise like Ricks Clips
  const bob = walk ? (Math.pow(Math.abs(Math.sin(ph)), 0.7) - 0.5) * 30 : 0;
  const squash = walk ? 1 + 0.035 * (Math.abs(Math.sin(ph)) - 0.5) : 1; // a touch wider on contact, taller on the passing step
  const soleY = 975, total = (robeLen + legLen + 1) * HH;
  let crown = soleY - total + bob;
  if (sit) crown += sitg ? (robeLen + legLen - 1.28) * HH : 0.85 * HH; if (kneel) crown += 0.55 * HH; if (o.down) crown += o.down * 0.55 * HH; // q103: down
  if (o.shake) crown += (Math.sin(f * 1.5) * 5 + Math.sin(f * 2.3) * 2) * o.shake; // q105: a standing card shaking with silent laughter (prone cards never reach this line)
  const breathe = walk ? 0 : Math.sin(f / 26 + seed) * 1.6;
  const cx = W0 / 2 + face * 0, tilt = ((hh(seed) - 0.5) * 8 + (o.headYaw ?? 0) * 6 * face + (L.quirk ? 2 : 0)) * Math.PI / 180;
  const sh0 = o.shape ? o.shape[1] : 'X', talkBob = sh0 === 'D' ? 3 : sh0 === 'C' ? 2 : 0;
  const hx = cx + (side ? face * 6 * u : 0), hy = crown + b + breathe * 0.5 + talkBob + (o.headPitch ?? 0) * 30;
  const chin = crown + HH + breathe * 0.3;
  const hemY = Math.min(soleY - 6, chin + robeLen * HH * (sitg ? 1.06 / robeLen : sit ? 0.62 : kneel ? 0.8 : 1 - 0.2 * (o.down ?? 0)) + (o.down ?? 0) * 0.37 * HH);
  const light: Pt = [-0.55, -0.75]; // key light from upper left (canvas), thick ink lands bottom right
  const w0 = 5 * u;
  // side view: forward lean that dips on each contact; front view: weight shifts over the standing foot each step
  const lean = (walk ? (side ? (4 + 1.5 * Math.abs(Math.sin(ph))) * face : 2.4 * Math.cos(ph) + 1.2 * face) : 0) * Math.PI / 180 + (o.lean ?? 0) * 0.08;
  const hemK = walk ? (side ? -0.05 * face * (0.6 + 0.4 * Math.abs(Math.sin(ph))) : 0.03 * Math.sin(ph - 0.7)) : 0; // robe hem trails / sways behind the legs
  g.save(); g.translate(cx, soleY); g.rotate(lean); g.translate(-cx, -soleY);
  // ---------- legs + feet (short below the robe hem) ----------
  const legC = mix(L.robe2 ?? L.robe, INK, 0.6);
  if (!kneel && !((o.down ?? 0) > 0.6)) { // q103: no legs under a figure that has sunk to its knees (down)
    if (sitg) { /* legs are folded under the lap, drawn after the robe */ } else if (sit) { for (const sx of [-1, 1]) { stroke(g, [[cx + sx * 15 * u, hemY - 10], [cx + sx * 20 * u + face * 18 * u, hemY + 30], [cx + sx * 22 * u + face * 22 * u, soleY - 30]], 5.8 * u, legC);
        stroke(g, [[cx + sx * 22 * u + face * 22 * u, soleY - 28], [cx + sx * 22 * u + face * 34 * u, soleY - 28]], 7.5 * u); } }
    else if (side) { for (const k of [0, 1]) { const q = ph + k * Math.PI, sw = walk ? Math.sin(q) : 0, lift = walk ? Math.max(0, Math.cos(q)) : 0;
        const hip: Pt = [cx, hemY - 20], foot: Pt = [cx + face * sw * 26 * u, soleY - lift * 16 * u], knee: Pt = [(hip[0] + foot[0]) / 2 + face * lift * 9 * u, (hip[1] + foot[1]) / 2 - lift * 6 * u];
        stroke(g, [hip, knee, foot], 5.8 * u, k ? mix(legC, INK, 0.4) : legC); stroke(g, [foot, [foot[0] + face * 15 * u, foot[1]]], 7.5 * u); } }
    else { for (const sx of [-1, 1]) { const q = ph + (sx > 0 ? Math.PI : 0), lift = walk ? Math.max(0, Math.cos(q)) * 20 * u : 0, fwd = walk ? Math.sin(q) * 7 * u : 0;
        const hip: Pt = [cx + sx * 13 * u, hemY - 16], foot: Pt = [cx + sx * (21 - (walk ? Math.max(0, Math.cos(q)) * 5 : 0)) * u, soleY - lift + fwd];
        stroke(g, [hip, [cx + sx * 18 * u, (hemY + soleY) / 2 - lift * 0.5], foot], 5.8 * u, legC); stroke(g, [foot, [foot[0] + sx * 13 * u + face * 5 * u, foot[1] + 1]], 7.5 * u); } }
  }
  // ---------- arms (thin strokes, ink-dot hands) ----------
  const Aa = ARMS[o.arms ?? 'down'] ?? ARMS.down, Ab = o.armBlend ? ARMS[o.armBlend[0]] ?? Aa : Aa;
  const A = lerpA(Aa, Ab, o.armBlend ? Math.min(1, Math.max(0, o.armBlend[1])) : 0);
  const swing = walk ? Math.sin(ph) * 16 : 0;
  if (o.holds === 'pouch' && (o.arms ?? 'down') === 'down' && !o.armBlend) { A[0] = -6; A[1] = 34; A[2] = 0.64; } // the money pouch stays tucked at the hip
  // talking hands: while the mouth is open the near hand beats with the words (lifts and settles), like Ricks Clips' gesture on every quoted line
  const talking = !!o.shape && o.shape[1] !== 'X' && !walk && ['down', 'open', undefined].includes(o.arms as any);
  const beat = talking ? Math.max(0, Math.sin(f / 7 + seed)) * 0.6 + 0.25 : 0;
  if (beat && !sit) { const G = ARMS.gesture; for (let i = 0; i < 3; i++) A[i] = A[i] + (G[i] - A[i]) * beat * 0.7; }
  else if (beat && sit) { A[0] += 22 * beat; A[1] += 20 * beat; }
  const shoulderY = chin + 0.16 * HH, armLen = 0.98 * HH;
  const armC = L.armC ?? mix(L.mantle ?? L.robe, INK, 0.45);
  const arm = (sgn: number, ang: number, bend: number, reach: number, sw: number): Pt => {
    const sx = side ? cx + face * 2 * u : cx + sgn * tw * 0.4, sy = shoulderY;
    const t = (ang + sw) * Math.PI / 180, dir = side ? face : sgn;
    const hand: Pt = [sx + Math.sin(t) * armLen * reach * dir, sy + Math.cos(t) * armLen * reach];
    const tg = side ? (sgn > 0 ? (face > 0 ? o.hR : o.hL) : (face > 0 ? o.hL : o.hR)) : sgn > 0 ? o.hR : o.hL; // q109: this hand goes to a point (holding hands); the card's own lean is taken out first
    if (tg && tg[2] < 0) return hand; // q109: weight -1 = this arm is drawn big in front by the set (rc/Sodom.tsx clasp / open), so the thin one is left out
    if (tg && tg[2] > 0.001 && o.armW) { // q109 fix: one unbroken sleeve from the shoulder to the wrist, wider as it comes toward the lens; inked along its sides only, so no open end ever shows
      const dx = tg[0] - cx, dy = tg[1] - soleY, hx1 = cx + dx * Math.cos(lean) + dy * Math.sin(lean), hy1 = soleY - dx * Math.sin(lean) + dy * Math.cos(lean), E: Pt = [hand[0] + (hx1 - hand[0]) * tg[2], hand[1] + (hy1 - hand[1]) * tg[2]], S: Pt = [sx, sy], w0a = o.armW[0] / 0.00215, w1a = o.armW[1] * tg[3];
      const D = Math.hypot(E[0] - S[0], E[1] - S[1]) || 1, M: Pt = [(S[0] + E[0]) / 2 + sgn * 0.1 * D, (S[1] + E[1]) / 2 + 0.06 * D], La: Pt[] = [], Ra: Pt[] = [];
      for (let i = 0; i <= 18; i++) { const q = i / 18, x = (1 - q) ** 2 * S[0] + 2 * q * (1 - q) * M[0] + q * q * E[0], y = (1 - q) ** 2 * S[1] + 2 * q * (1 - q) * M[1] + q * q * E[1], tx = 2 * (1 - q) * (M[0] - S[0]) + 2 * q * (E[0] - M[0]), ty = 2 * (1 - q) * (M[1] - S[1]) + 2 * q * (E[1] - M[1]), n = Math.hypot(tx, ty) || 1, w = w0a + (w1a - w0a) * q; La.push([x - ty / n * w, y + tx / n * w]); Ra.push([x + ty / n * w, y - tx / n * w]); }
      dot(g, S[0], S[1], w0a + 3); dot(g, S[0], S[1], w0a, armC); g.beginPath(); [...La, ...Ra.slice().reverse()].forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = armC; g.fill(); stroke(g, La, 3.2 * u); stroke(g, Ra, 3.2 * u); return E; }
    if (tg && tg[2] > 0.001) { const dx = tg[0] - cx, dy = tg[1] - soleY, hx1 = cx + dx * Math.cos(lean) + dy * Math.sin(lean), hy1 = soleY - dx * Math.sin(lean) + dy * Math.cos(lean); hand[0] += (hx1 - hand[0]) * tg[2]; hand[1] += (hy1 - hand[1]) * tg[2]; bend *= 1 - tg[2]; const D = Math.hypot(hand[0] - sx, hand[1] - sy), sl = Math.max(0, armLen * 0.96 - D) * 0.55 * tg[2];
      g.save(); g.lineCap = 'round'; const m1: Pt = [(sx + hand[0]) / 2, (sy + hand[1]) / 2 + sl]; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(m1[0], m1[1], hand[0], hand[1]); g.lineWidth = 7.4 * u + 6; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7.4 * u; g.strokeStyle = mix(L.mantle ?? L.robe, INK, 0.18); g.stroke(); g.restore(); dot(g, hand[0], hand[1], 5.5 * u); return hand; }
    const mid: Pt = [(sx + hand[0]) / 2 + Math.cos(t) * bend * 0.6 * dir, (sy + hand[1]) / 2 - Math.sin(t) * bend * 0.6 + Math.abs(bend) * 0.2];
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(mid[0], mid[1], hand[0], hand[1]); g.lineWidth = 5.2 * u + 6; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5.2 * u; g.strokeStyle = armC; g.stroke(); g.restore();
    dot(g, hand[0], hand[1], 5.5 * u); return hand;
  };
  if (o.holds === 'bundle' || o.holds === 'bundleB') { const B = blob(cx - face * 0.46 * tw, chin + 0.34 * HH, 0.3 * tw, 0.26 * HH, {nTop: 2.2, nBot: 2.6, egg: 0.1, asym: 0, rot: -face * 0.3, seed: seed + 12, noise: 0.02}); inked(g, B, '#b4905e', SH_CLOTH, w0 * 0.8, 0.3 * tw, light, {spread: 0.4}); stroke(g, [[cx - face * 0.5 * tw, chin + 0.12 * HH], [cx - face * 0.42 * tw, chin + 0.2 * HH]], 3 * u, '#6a4a2e'); } // q101: a cloth bundle carried on the back
  // far arm behind the body
  const handFar = side ? arm(-1, A[3], A[4], A[5], -swing) : arm(-face, A[3], A[4], A[5], -swing);
  const handNearB = !side && (o.armBack || (o.armBlend ? (o.armBlend[0] === 'back' && o.armBlend[1] > 0.6) || (o.arms === 'back' && o.armBlend[1] < 0.4) : o.arms === 'back')) ? arm(face, A[0], A[1], A[2], swing) : null; // q108: arms 'back' = the near arm goes behind the robe too
  // ---------- robe torso (bean) ----------
  const ta = tw / 2 / 1.06, tb = (hemY - (chin - 0.25 * HH)) / 2, tcy = (chin - 0.25 * HH + hemY) / 2;
  g.save(); g.translate(cx, chin); g.transform(squash, 0, hemK, 1, 0, 0); g.translate(-cx, -chin);
  if (L.belly && o.holds === 'bundleB') { const BB = blob(cx + face * (side ? 0.32 : 0.4) * tw, chin + 1.12 * HH, 0.25 * tw, 0.3 * HH, {nTop: 2.1, nBot: 2.3, egg: 0, asym: 0, rot: 0, seed: seed + 14, noise: 0.004}); inked(g, BB, L.robe, SH_CLOTH, w0, 0.2 * tw, light, {spread: 0.5}); } // q101 rework: holds 'bundleB' = the bundle plus a rounded front that shows in the silhouette (hook shots only)
  const T = blob(cx + (side ? face * 2 * u : 0), tcy, side ? ta * 0.72 : ta, tb, {nTop: 2.2, nBot: sit ? 3.2 : 3.8, egg: 0.16, asym: 0.04 * face, rot: 0, seed: seed + 4, noise: 0.004});
  inked(g, T, L.robe, SH_CLOTH, w0, ta, light, {spread: 0.55, clip: (gg) => {
    path(gg, T); gg.clip();
    if (L.robe2) { gg.fillStyle = mul(L.robe2, [0.95, 0.95, 0.95]); gg.beginPath(); gg.moveTo(cx - 0.12 * tw, chin); gg.lineTo(cx + 0.12 * tw, chin); gg.lineTo(cx + 0.2 * tw, hemY + 20); gg.lineTo(cx - 0.2 * tw, hemY + 20); gg.closePath(); gg.fill();
      gg.strokeStyle = INK; gg.lineWidth = 1.6 * u; gg.stroke(); }
    if (L.trim) { gg.strokeStyle = L.trim; gg.lineWidth = 3 * u; gg.beginPath(); gg.moveTo(cx - tw, hemY - 18); gg.quadraticCurveTo(cx, hemY - 4, cx + tw, hemY - 18); gg.stroke(); }
    if (L.mantle) { gg.fillStyle = L.mantle; gg.beginPath(); gg.moveTo(cx + face * 0.5 * tw, chin - 20); gg.quadraticCurveTo(cx + face * 0.1 * tw, chin + 0.7 * HH, cx - face * 0.55 * tw, chin + 1.15 * HH);
      gg.lineTo(cx - face * 0.62 * tw, chin + 1.45 * HH); gg.lineTo(cx - face * 0.7 * tw, chin - 20); gg.closePath(); gg.fill(); gg.strokeStyle = INK; gg.lineWidth = 1.8 * u; gg.stroke();
      gg.fillStyle = 'rgba(0,0,0,0.12)'; gg.fill(); }
    if (L.sash) { const sy = chin + 0.62 * HH; gg.fillStyle = L.sash; gg.fillRect(cx - tw, sy, 2 * tw, 0.12 * HH); gg.strokeStyle = INK; gg.lineWidth = 1.6 * u; gg.strokeRect(cx - tw - 4, sy, 2 * tw + 8, 0.12 * HH);
      gg.fillStyle = mix(L.sash, INK, 0.2); gg.beginPath(); gg.moveTo(cx + face * 0.18 * tw, sy + 0.12 * HH); gg.lineTo(cx + face * 0.24 * tw, sy + 0.42 * HH); gg.lineTo(cx + face * 0.12 * tw, sy + 0.4 * HH); gg.closePath(); gg.fill(); }
    if (L.belly) { const by = chin + 1.1 * HH, bx = cx + face * 0.14 * tw; gg.fillStyle = 'rgba(255,255,255,0.16)'; gg.beginPath(); gg.ellipse(bx, by, 0.36 * tw, 0.3 * HH, 0, 0, Math.PI * 2); gg.fill(); gg.strokeStyle = 'rgba(36,23,38,0.45)'; gg.lineWidth = 1.8 * u; gg.beginPath(); gg.ellipse(bx, by, 0.36 * tw, 0.3 * HH, 0, face > 0 ? -0.5 : Math.PI * 0.45, face > 0 ? Math.PI * 0.55 : Math.PI + 0.5); gg.stroke(); }
    // two soft fold strokes
    gg.strokeStyle = 'rgba(36,23,38,0.35)'; gg.lineWidth = 1.5 * u;
    for (const k of [-0.18, 0.12]) { gg.beginPath(); gg.moveTo(cx + k * tw, chin + 0.9 * HH); gg.quadraticCurveTo(cx + k * tw * 1.3, (chin + hemY) / 2 + 0.6 * HH, cx + k * tw * 1.5, hemY); gg.stroke(); }
  }});
  // rim light on the shadow side of the robe
  g.save(); path(g, T); g.clip(); g.translate(-light[0] * 7, -light[1] * 7); path(g, T); g.lineWidth = 4 * u; g.strokeStyle = (globalThis as any).RC_RIM ?? 'rgba(255,236,214,0.0)'; g.stroke(); g.restore();
  g.restore(); // end robe sway
  if (sitg) { // q102 (29 Dec 2026): sitting on the ground, legs crossed under the robe: a wide lap with the knees out and one foot showing
    const ly = soleY - 0.16 * HH, la = tw * 0.84, lb = 0.2 * HH;
    const Lp = blob(cx, ly, la, lb, {nTop: 2.6, nBot: 3.4, egg: 0.1, asym: 0.03 * face, rot: 0, seed: seed + 14, noise: 0.006});
    inked(g, Lp, mul(L.robe, [0.93, 0.93, 0.95]), SH_CLOTH, w0 * 0.9, la, light, {spread: 0.5});
    g.save(); path(g, Lp); g.clip(); g.strokeStyle = 'rgba(36,23,38,0.4)'; g.lineWidth = 1.8 * u;
    g.beginPath(); g.moveTo(cx - la * 0.75, ly - lb * 0.2); g.quadraticCurveTo(cx, ly + lb * 0.55, cx + la * 0.5, ly - lb * 0.5); g.stroke();
    g.beginPath(); g.moveTo(cx + la * 0.75, ly - lb * 0.1); g.quadraticCurveTo(cx + la * 0.2, ly + lb * 0.3, cx - la * 0.2, ly - lb * 0.4); g.stroke(); g.restore();
    stroke(g, [[cx - face * la * 0.42, soleY - 0.035 * HH], [cx - face * la * 0.2, soleY - 0.03 * HH]], 7.5 * u);
  }
  if (L.outfit) drawOutfit(g, L.outfit, {cx, chin, hemY, HH, tw, u, face, soleY, woman: L.mane}); // lf11
  if (L.mane && L.hair) drawMane(g, hx, hy, chin, a, b, HH, L.hair, f); // lf11
  // ---------- hood / veil / long hair behind the head ----------
  if (L.hood || L.veil) { const c = (L.hood ?? L.veil)!; const P = blob(hx, hy + 0.16 * HH, a * 1.16, b * 1.12, {nTop: 1.9, nBot: 2.0, egg: -0.05, asym: 0.04 * face, rot: tilt, seed: seed + 9});
    inked(g, P, c, SH_CLOTH, w0 * 0.9, a, light, {spread: 0.4}); g.beginPath(); g.moveTo(hx - a * 1.05, hy + 0.3 * HH); g.lineTo(hx - a * 0.85, chin + 0.3 * HH); g.lineTo(hx + a * 0.85, chin + 0.3 * HH); g.lineTo(hx + a * 1.05, hy + 0.3 * HH); g.closePath(); g.fillStyle = mul(c, SH_CLOTH); g.fill(); g.lineWidth = w0 * 0.55; g.strokeStyle = INK; g.stroke(); }
  if (L.hairStyle === 'long' && L.hair) { // two side locks from the temples to the shoulders (hidden behind the head and beard in the middle)
    for (const sx of [-1, 1]) { const P = blob(hx + sx * a * 0.84 - face * 3 * u, hy + 0.36 * HH, a * 0.24, b * 0.78, {nTop: 2, nBot: 2.2, egg: 0.1, asym: 0, rot: tilt + sx * 0.08, seed: seed + 5 + sx}); inked(g, P, L.hair, [0.78, 0.78, 0.84], w0 * 0.8, a * 0.5, light, {spread: 0.3}); } }
  if (L.streak && L.hair) for (const sx of [-1, 1]) { for (const [dx, dy, r, c] of [[1.0, -0.1, 0.3, L.hair], [1.1, -0.36, 0.25, L.streak[0]], [1.02, 0.14, 0.24, L.streak[0]], [0.9, -0.58, 0.24, L.hair]] as [number, number, number, string][]) { const P = blob(hx + sx * a * dx, hy + b * dy, a * r, b * r, {nTop: 2, nBot: 2, egg: 0, asym: 0, rot: tilt, seed: seed + dx * 9, noise: 0.05}); inked(g, P, c, [0.8, 0.8, 0.86], w0 * 0.7, a * 0.3, light, {spread: 0.3}); } } // q110: tufts at the temples
  if (L.cloth) { const P = blob(hx, hy + 0.14 * HH, a * 1.14, b * 1.1, {nTop: 1.9, nBot: 2.1, egg: -0.02, asym: 0.05 * face, rot: tilt, seed: seed + 6}); inked(g, P, L.cloth, SH_CLOTH, w0 * 0.85, a, light, {spread: 0.4}); }
  // ---------- head ----------
  const Hd = blob(hx, hy, a, b * 0.97, {nTop: 1.75 + (hh(seed + 1) - 0.5) * 0.3, nBot: 2.3 + (hh(seed + 2) - 0.5) * 0.3, egg: -0.12, asym: 0.08 * face, rot: tilt, seed});
  inked(g, Hd, L.skin, SH_SKIN, w0, a, light, {spread: 0.3});
  const fx = (x: number, y: number): Pt => { const dx = x - hx, dy = y - hy; return [hx + dx * Math.cos(tilt) - dy * Math.sin(tilt), hy + dx * Math.sin(tilt) + dy * Math.cos(tilt)]; };
  // beard (drawn on the face, lower part), clipped to a jaw shape
  if (L.beardStyle && L.beardStyle !== 'none' && L.beard) {
    const bl = L.beardStyle === 'long' ? 0.5 : L.beardStyle === 'full' ? 0.24 : 0.1;
    // cartoon beard: one shape over cheeks, jaw and chin (hanging down by `bl`), with a hole around the mouth
    const P: Pt[] = []; const t0b = 0.4, t1b = Math.PI - 0.4; for (let i = 0; i <= 30; i++) { const t = t0b + (t1b - t0b) * i / 30; P.push(fx(hx + Math.cos(t) * a * 0.985 + face * 2 * u, hy + Math.sin(t) * b * 0.95 + Math.pow(Math.sin(t), 6) * bl * HH)); }
    const cheek = 0.36 * b; P.push(fx(hx - a * 0.8 + face * 2 * u, hy + cheek)); P.push(fx(hx + face * 6 * u, hy + 0.3 * b)); P.push(fx(hx + a * 0.8 + face * 2 * u, hy + cheek));
    const [mhx, mhy] = fx(hx + face * 8 * u, hy + 20 * u);
    g.save(); g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (const q of P) g.lineTo(q[0], q[1]); g.closePath();
    g.moveTo(mhx + 15 * u, mhy); g.ellipse(mhx, mhy, 13 * u, 9 * u, tilt, 0, Math.PI * 2, true);
    g.fillStyle = L.beard; g.fill('evenodd'); g.lineWidth = w0 * 0.42; g.strokeStyle = INK; g.stroke();
    g.clip('evenodd'); g.fillStyle = 'rgba(30,10,30,0.16)'; g.translate(-light[0] * 10, -light[1] * 10); g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (const q of P) g.lineTo(q[0], q[1]); g.closePath(); g.fill(); g.restore();
    // moustache
    const m0 = fx(hx + face * 8 * u, hy + 14 * u); taper(g, [m0[0] - 13 * u, m0[1] + 2], [m0[0] - 1 * u, m0[1] - 2], 2 * u, 5 * u, L.beard); taper(g, [m0[0] + 13 * u, m0[1] + 2], [m0[0] + 1 * u, m0[1] - 2], 2 * u, 5 * u, L.beard);
  }
  // hair on top / head cloth / turban / hood front edge (low, over the top of the skull)
  const capArc = (cover: number, c: string, extra?: (gg: CanvasRenderingContext2D) => void) => { g.save(); path(g, Hd); g.clip();
    const yb = hy - b + cover * HH; g.beginPath(); g.moveTo(hx - a * 1.3, hy - b * 1.4); g.lineTo(hx + a * 1.3, hy - b * 1.4); g.lineTo(hx + a * 1.3, yb); g.quadraticCurveTo(hx + face * 8 * u, yb + 0.05 * W, hx - a * 1.3, yb); g.closePath(); g.fillStyle = c; g.fill();
    g.lineWidth = w0 * 0.5; g.strokeStyle = INK; g.stroke(); if (extra) extra(g); g.restore(); path(g, Hd); g.lineWidth = w0 * 0.55; g.strokeStyle = INK; g.stroke(); };
  if (L.turban) capArc(0.4, L.turban, (gg) => { gg.strokeStyle = L.trim ?? '#d0a840'; gg.lineWidth = 3.2 * u; const yb = hy - b + 0.33 * HH; gg.beginPath(); gg.moveTo(hx - a * 1.2, yb); gg.quadraticCurveTo(hx, yb + 0.05 * W, hx + a * 1.2, yb); gg.stroke();
    gg.strokeStyle = 'rgba(36,23,38,0.35)'; gg.lineWidth = 1.5 * u; for (const k of [0.12, 0.22]) { gg.beginPath(); gg.moveTo(hx - a * 1.2, hy - b + k * HH); gg.quadraticCurveTo(hx, hy - b + k * HH + 0.04 * W, hx + a * 1.2, hy - b + k * HH); gg.stroke(); } });
  else if (L.cloth) capArc(0.34, L.cloth, (gg) => { if (L.band) { gg.strokeStyle = L.band; gg.lineWidth = 4.2 * u; const yb = hy - b + 0.26 * HH; gg.beginPath(); gg.moveTo(hx - a * 1.2, yb); gg.quadraticCurveTo(hx, yb + 0.05 * W, hx + a * 1.2, yb); gg.stroke(); } });
  else if (L.hood) capArc(0.2, L.hood);
  else if (L.veil) capArc(0.32, L.veil);
  else if (L.hair && L.hairStyle !== 'none') capArc(L.hairStyle === 'long' ? 0.26 : 0.2, L.hair, (gg) => { if (L.hairStyle === 'curly') { gg.fillStyle = L.hair!; for (let i = 0; i < 9; i++) dot(gg, hx - a + i * a / 4, hy - b + 0.2 * HH + 3, 6 * u, L.hair!); }
    gg.strokeStyle = mix(L.hair!, '#ffffff', 0.25); gg.lineWidth = 1.5 * u; gg.beginPath(); gg.moveTo(hx - face * 20 * u, hy - b + 0.05 * HH); gg.quadraticCurveTo(hx, hy - b + 0.1 * HH, hx + face * 30 * u, hy - b + 0.16 * HH); gg.stroke(); });
  if (L.streak && L.beard) { const S = L.streak; // q110: light and dark strokes through the beard and the hair
    { const [bx, by] = fx(hx + face * 2 * u, hy + 0.9 * b); ell(g, bx, by, 0.54 * a, 0.16 * b, mix(L.beard, '#1e0a1e', 0.13), tilt); } // the chin line does not cut through this beard
    const lt = mix(L.beard, S[0], 0.4), dk = mix(L.beard, S[1], 0.4); for (const [k, y0, y1, q] of [[-0.74, 0.5, 0.74, 0], [-0.56, 0.7, 0.96, 1], [-0.38, 0.86, 1.14, 0], [-0.2, 0.96, 1.26, 1], [-0.02, 1.02, 1.3, 0], [0.16, 0.98, 1.26, 1], [0.34, 0.88, 1.16, 0], [0.52, 0.74, 1.0, 1], [0.7, 0.54, 0.78, 0]] as [number, number, number, number][]) taper(g, fx(hx + k * a + face * 2 * u, hy + y0 * b), fx(hx + k * a * 0.86 + face * 2 * u, hy + y1 * b), 3.6 * u, 1.4 * u, q ? dk : lt);
    for (const sx of [-1, 1]) { const m0 = fx(hx + face * 8 * u, hy + 13 * u), m1: Pt = [m0[0] + sx * 21 * u, m0[1] + 7 * u]; taper(g, [m0[0] + sx * 1 * u, m0[1]], m1, 9.5 * u, 3.4 * u, INK); taper(g, [m0[0] + sx * 1 * u, m0[1]], m1, 7.4 * u, 2 * u, mix(L.beard, S[0], 0.72)); } // a pale moustache
    g.save(); path(g, Hd); g.clip(); for (const [k, c] of [[-0.5, 0], [-0.2, 1], [0.12, 0], [0.42, 1]] as [number, number][]) taper(g, fx(hx + k * a * 0.92, hy - 0.9 * b), fx(hx + k * a * 1.16, hy - 0.72 * b), 2 * u, 5 * u, mix(L.hair ?? L.beard, S[c], 0.7)); g.restore(); }
  if ((globalThis as any).RC_FACE !== undefined) { const k = (globalThis as any).RC_FACE as number, m = Math.min(1, Math.abs(k)), dx = (k < 0 ? 1 : -1) * 11 * u; g.save(); path(g, Hd); g.clip(); g.filter = `blur(${1.6 * u}px)`; g.beginPath(); for (const o1 of [0, 1]) { Hd.forEach(([x, y], n) => { const X = x + (o1 ? dx : 0), Y = y + (o1 ? 5 * u : 0); if (n) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.closePath(); } g.fillStyle = `rgba(255,236,176,${0.9 * m})`; g.fill('evenodd'); g.filter = 'none'; g.restore(); path(g, Hd); g.lineWidth = w0 * 0.55; g.strokeStyle = INK; g.stroke(); } // lf11: a crescent of light on one edge of the face
  // ---------- face ----------
  const E0 = EXPR[o.emo ?? 'neutral'] ?? 'neutral', E1 = o.emo2 ? EXPR[o.emo2] ?? E0 : E0, ex = (o.mixT ?? 0) > 0.5 ? E1 : E0;
  // blinks: gaps 0.5-2.3 s, 4-frame half / shut / shut / half
  let lid = 0; { let s0 = -hh(seed * 9) * 60; for (let n = 0; s0 <= f && n < 600; n++) { const k = Math.floor(f - s0); if (k >= 0 && k < 4) { lid = [0.5, 1, 1, 0.5][k]; break; } s0 += 15 + 54 * hh(seed * 31 + n); } }
  if (o.noblink) lid = 0; // q108: no blink (a listener or speaker whose eyes must stay open under a line)
  const dart = Math.floor((f + seed * 5) / 52) % 4, look = (o.gaze ? o.gaze[0] : face * 0.35) + (dart === 1 ? 0.3 : dart === 3 ? -0.2 : 0), lookY = o.gaze ? o.gaze[1] : 0;
  const eyeX = (k: number) => side ? hx + face * 27 * u : hx + face * 7 * u + k * 13 * u;
  const eyeY = hy;
  const brow = (k: number, inner: number, outer: number) => { const x = eyeX(k), y = hy - 20 * u - (L.turban || L.cloth ? -3 * u : 0); const inX = side ? x - face * 7 * u : x - k * 7 * u, outX = side ? x + face * 8 * u : x + k * 9 * u;
    taper(g, fx(inX, y + inner * u + (L.quirk && k === face ? -2 * u : 0)), fx(outX, y + outer * u), 5 * u, 2.6 * u, L.brow ?? L.hair ?? L.beard ?? INK); };
  const ks = side ? [face] : [-1, 1];
  for (const k of ks) {
    const [x, y] = fx(eyeX(k) + look * 4 * u, eyeY + lookY * 3 * u);
    if (lid >= 1 || ex === 'closed') stroke(g, [[x - 8 * u, y + 1 * u], [x, y + 3 * u], [x + 8 * u, y + 1 * u]], 3.8 * u);
    else if (ex === 'shock' || ex === 'awe' || ex === 'wide') { ell(g, x, y, 11 * u, 11 * u * (1 - lid * 0.6), '#ffffff'); g.lineWidth = 3 * u; g.strokeStyle = INK; g.stroke(); dot(g, x + look * 3 * u, y + lookY * 2 * u, 3 * u); }
    else if (ex === 'grin' || ex === 'smile_closed') stroke(g, [[x - 8 * u, y + 2 * u], [x, y - 4 * u], [x + 8 * u, y + 2 * u]], 3.8 * u);
    else if (ex === 'smile' || ex === 'sad' || ex === 'open' || ex === 'caught' || ex === 'longing') { ell(g, x, y, 3.8 * u, 5.5 * u * (1 - lid * 0.85), INK); }
    else if (ex === 'nervous') { ell(g, x, y, 3 * u, 4.5 * u * (1 - lid * 0.85), INK); }
    else { // lidded deadpan: lid line plus a dark half-disc under it
      const ly = y - 1 * u; g.save(); g.beginPath(); g.rect(x - 10 * u, ly, 20 * u, 10 * u); g.clip(); ell(g, x, ly, 7 * u, 6 * u * (1 - lid * 0.85), INK); g.restore();
      stroke(g, [[x - 9 * u, ly], [x + 9 * u, ly]], 3.8 * u); }
  }
  // brows per expression ([inner, outer] offsets in u, + = down)
  const BR: Record<string, [number, number]> = {neutral: [0, -1], stern: [3, -2], grin: [-3, -3], nervous: [-3, 2], shock: [-7, -7], wide: [-7, -7], awe: [-6, -5], smile: [-1, 0], smile_closed: [0, -1], sad: [-4, 3], caught: [-6, 3], closed: [-1, 0], open: [-3, -3], longing: [1, -5]};
  const br = BR[ex] ?? BR.neutral; for (const k of ks) brow(k, br[0], br[1]);
  if ((ex === 'nervous' && (f % 90) < 70) || ex === 'caught') { const [x, y] = fx(hx - face * 30 * u, hy - 26 * u); g.beginPath(); g.moveTo(x, y - 6 * u); g.quadraticCurveTo(x + 4 * u, y + 2 * u, x, y + 4 * u); g.quadraticCurveTo(x - 4 * u, y + 2 * u, x, y - 6 * u); g.fillStyle = '#9fd4ff'; g.fill(); g.lineWidth = 1.2 * u; g.strokeStyle = INK; g.stroke(); }
  if ((o.tears ?? 0) > 0) for (const k of ks) { const sl = ((f * 0.3 + (k > 0 ? 5 : 0)) % 14) * u, [x, y] = fx(eyeX(k) + (side ? 0 : k * 2 * u), eyeY + 10 * u + sl); g.save(); g.globalAlpha = Math.min(1, o.tears!) * (1 - sl / (15 * u)); g.beginPath(); g.moveTo(x, y - 6 * u); g.quadraticCurveTo(x + 4 * u, y + 2 * u, x, y + 4 * u); g.quadraticCurveTo(x - 4 * u, y + 2 * u, x, y - 6 * u); g.fillStyle = '#9fd4ff'; g.fill(); g.lineWidth = 1.2 * u; g.strokeStyle = INK; g.stroke(); g.restore(); } // q101: tears (Act.tears)
  if (side) { const [nx, ny] = fx(hx + face * 44 * u, hy + 4 * u); stroke(g, [[nx, ny], [nx + face * 3 * u, ny + 5 * u], [nx - face * 1 * u, ny + 6 * u]], 3 * u); }
  // mouth: lip sync shape when speaking, else the expression mouth
  const [mx, my] = fx(side ? hx + face * 30 * u : hx + face * 8 * u, hy + 20 * u);
  const MOUTH = '#5a1e28', TONG = '#e86e78';
  const openM = (w: number, h: number, teeth = true, tongue = false) => { ell(g, mx, my, w * u / 2, h * u / 2, MOUTH); g.lineWidth = 3.4 * u; g.strokeStyle = INK; g.stroke();
    g.save(); g.beginPath(); g.ellipse(mx, my, w * u / 2, Math.max(0.5, h * u / 2), 0, 0, Math.PI * 2); g.clip();
    if (teeth && h > 5) { g.fillStyle = '#ffffff'; g.fillRect(mx - w * u / 2, my - h * u / 2, w * u, Math.min(3.2 * u, h * u * 0.32)); }
    if (tongue) ell(g, mx, my + h * u * 0.36, w * u * 0.3, h * u * 0.26, TONG); g.restore(); };
  const sh = o.shape ? o.shape[1] : 'X';
  if (o.shape && sh !== 'X') {
    if (sh === 'A') stroke(g, [[mx - 6 * u, my], [mx + 6 * u, my]], 4 * u);
    else if (sh === 'B') openM(18, 6); else if (sh === 'C') openM(20, 10, true, true); else if (sh === 'D') openM(24, 15, true, true);
    else if (sh === 'E') openM(14, 12, false, true); else if (sh === 'F') openM(9, 9, false); else if (sh === 'G') { openM(18, 7); stroke(g, [[mx - 7 * u, my - 1 * u], [mx + 7 * u, my - 1 * u]], 2.2 * u, '#ffffff'); }
    else if (sh === 'H') openM(18, 10, true, true); else openM(16, 8);
  } else if (o.shut && !side && o.smirk != null) { if (L.beard && L.beardStyle && L.beardStyle !== 'none') { ell(g, mx, my, 14.5 * u, 10.5 * u, L.beard, tilt); g.fillStyle = 'rgba(30,10,30,0.10)'; g.fill(); } g.beginPath(); g.moveTo(mx - 8.5 * u, my - 1.6 * u * o.smirk); g.quadraticCurveTo(mx, my + 5.2 * u * o.smirk, mx + 8.5 * u, my - 1.6 * u * o.smirk); g.lineWidth = 3.8 * u; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); // q108: shut + smirk = a closed mouth line that curves (+1 a proud closed smile, 0 flat, -1 turned down), the beard's mouth opening covered as with shut
  } else if (o.shut && (!side || L.outfit) /* lf11: Adam and Eve also in the side view */) { if (side && L.beard) { const [qx, qy] = fx(hx + face * 8 * u, hy + 20 * u); ell(g, qx, qy, 15 * u, 11 * u, L.beard, tilt); } if (L.beard && L.beardStyle && L.beardStyle !== 'none') { ell(g, mx, my, 14.5 * u, 10.5 * u, L.beard, tilt); g.fillStyle = 'rgba(30,10,30,0.10)'; g.fill(); } stroke(g, [[mx - 6 * u, my + 0.5 * u], [mx + 6 * u, my + 0.5 * u]], 3.6 * u); // q105: shut
  } else if (ex === 'caught') { g.beginPath(); g.moveTo(mx - 5 * u, my + 2.5 * u); g.quadraticCurveTo(mx, my - 2.2 * u, mx + 5 * u, my + 2.5 * u); g.lineWidth = 3.8 * u; g.strokeStyle = INK; g.stroke(); // q105: caught
  } else {
    if (ex === 'grin') openM(24, 8, true, false);
    else if (ex === 'shock') openM(18, 22, false, true);
    else if (ex === 'awe') openM(10, 9, false);
    else if (ex === 'stern') { g.beginPath(); g.moveTo(mx - 7 * u, my + 2 * u); g.quadraticCurveTo(mx, my - 2.5 * u, mx + 7 * u, my + 2 * u); g.lineWidth = 4 * u; g.strokeStyle = INK; g.stroke(); }
    else if (ex === 'nervous') stroke(g, [[mx - 9 * u, my], [mx - 4.5 * u, my - 1.5 * u], [mx, my], [mx + 4.5 * u, my + 1.5 * u], [mx + 9 * u, my]], 3.6 * u);
    else if (ex === 'sad') { g.beginPath(); g.moveTo(mx - 7 * u, my + 3 * u); g.quadraticCurveTo(mx, my - 3 * u, mx + 7 * u, my + 3 * u); g.lineWidth = 4 * u; g.strokeStyle = INK; g.stroke(); }
    else if (ex === 'smile' || ex === 'smile_closed') { g.beginPath(); g.moveTo(mx - 8 * u, my - 1 * u); g.quadraticCurveTo(mx, my + 4.5 * u, mx + 8 * u, my - 1 * u); g.lineWidth = 4 * u; g.strokeStyle = INK; g.stroke(); }
    else stroke(g, [[mx - 5.5 * u, my + 0.4 * u * face], [mx + 5.5 * u, my - 0.4 * u * face]], 4 * u);
  }
  // near arm in front (holding things in front of the body)
  const handNear = handNearB ?? (side ? arm(1, A[0], A[1], A[2], swing) : arm(face, A[0], A[1], A[2], swing));
  if (o.holds === 'pouch') { const h = handNear; g.beginPath(); g.ellipse(h[0], h[1] + 9 * u, 9 * u, 11 * u, 0, 0, Math.PI * 2); g.fillStyle = '#7a5230'; g.fill(); g.lineWidth = 2.6 * u; g.strokeStyle = INK; g.stroke();
    stroke(g, [[h[0] - 5 * u, h[1] + 1 * u], [h[0] + 5 * u, h[1] + 1 * u]], 2 * u, '#d8b060'); dot(g, h[0], h[1], 5.5 * u); }
  if (o.holds === 'bundle' || o.holds === 'bundleB') { const h = handNear; g.beginPath(); g.ellipse(h[0] + face * 2 * u, h[1] + 12 * u, 8 * u, 14 * u, face * 0.25, 0, Math.PI * 2); g.fillStyle = '#8a5e3a'; g.fill(); g.lineWidth = 2.6 * u; g.strokeStyle = INK; g.stroke(); stroke(g, [[h[0] - 3 * u, h[1] - 1 * u], [h[0] + 3 * u, h[1] - 1 * u]], 4 * u, '#5a3a22'); dot(g, h[0], h[1], 5.5 * u); } // q101: a water skin in the near hand
  if (o.holds === 'pen') { const h = handNear; stroke(g, [[h[0] - face * 9 * u, h[1] + 20 * u], [h[0] + face * 15 * u, h[1] - 34 * u]], 3.4 * u + 5); stroke(g, [[h[0] - face * 9 * u, h[1] + 20 * u], [h[0] + face * 15 * u, h[1] - 34 * u]], 3.4 * u, '#cfa95e'); stroke(g, [[h[0] - face * 9 * u, h[1] + 20 * u], [h[0] - face * 6 * u, h[1] + 14 * u]], 3 * u, '#1a1016'); dot(g, h[0], h[1], 5.5 * u); } // q104: a reed pen in the writing hand
  if (o.holds === 'lamb' || o.holds === 'basket') { const a0: Pt = [(handNear[0] + handFar[0]) / 2, (handNear[1] + handFar[1]) / 2]; if (o.holds === 'lamb') drawLamb(g, a0[0] + face * 4 * u, a0[1] + 26 * u, 96 * u, face, {f, held: true}); else drawBasket(g, a0[0], a0[1] + 2 * u, 62 * u); dot(g, handNear[0] + face * 6 * u, handNear[1] + 4 * u, 5.5 * u); dot(g, handFar[0] - face * 2 * u, handFar[1] + 4 * u, 5.5 * u); } // q106: a lamb (or a basket of first fruits) carried in both arms
  if (o.holds === 'scroll') { const a0: Pt = [(handNear[0] + handFar[0]) / 2, (handNear[1] + handFar[1]) / 2 - 3 * u], hw = Math.max(34 * u, Math.abs(handNear[0] - handFar[0]) / 2 + 12 * u); stroke(g, [[a0[0] - hw - 9 * u, a0[1]], [a0[0] + hw + 9 * u, a0[1]]], 4 * u, '#6a4428'); stroke(g, [[a0[0] - hw, a0[1]], [a0[0] + hw, a0[1]]], 17 * u + 6); stroke(g, [[a0[0] - hw, a0[1]], [a0[0] + hw, a0[1]]], 17 * u, '#ead8ac'); stroke(g, [[a0[0] - hw * 0.2, a0[1] - 7.5 * u], [a0[0] - hw * 0.2, a0[1] + 7.5 * u]], 2.2 * u, '#9a3a2e'); dot(g, handNear[0], handNear[1] + 2 * u, 5.5 * u); dot(g, handFar[0], handFar[1] + 2 * u, 5.5 * u); } // q104: a rolled scroll carried in both hands
  if (o.arms === 'count' && (!o.armBlend || o.armBlend[1] < 0.3)) { const n = 1 + Math.floor(f / 7) % 4; for (let i = 0; i < n; i++) stroke(g, [[handNear[0] + (i - 1.5) * 4.2 * u * face, handNear[1] - 3 * u], [handNear[0] + (i - 1.5) * 6.4 * u * face, handNear[1] - 15 * u]], 2.6 * u); } // q104: counting on the fingers, one more finger every 7 frames
  if (o.holds === 'staff') stroke(g, [[handNear[0], handNear[1] - 1.1 * HH], [handNear[0], soleY]], 4 * u, '#7a4b2a');
  if (o.holds === 'hush') { const h = handNear; g.save(); g.translate(h[0] - face * 3 * u, h[1] + 1 * u); g.rotate(-face * 0.35); g.beginPath(); g.ellipse(0, 0, 15 * u, 10.5 * u, 0, 0, Math.PI * 2); g.fillStyle = L.skin; g.fill(); g.lineWidth = 3 * u; g.strokeStyle = INK; g.stroke(); for (const k of [-1, 0, 1]) stroke(g, [[-9 * u, k * 4.6 * u], [5 * u, k * 4.8 * u]], 1.7 * u, 'rgba(36,23,38,0.55)'); g.restore(); } // q105: the near hand clapped flat over the mouth (a mitten hand with finger lines, drawn where the hand is)
  if (o.arms === 'thumb' && (!o.armBlend || o.armBlend[1] < 0.5)) { const h = handNear; stroke(g, [[h[0], h[1]], [h[0] + face * 10 * u, h[1] - 9 * u]], 4.2 * u); } // q105: the thumb, pointing back over the shoulder
  { const aK = (n: string) => o.armBlend ? (o.arms === n ? 1 - o.armBlend[1] : 0) + (o.armBlend[0] === n ? o.armBlend[1] : 0) : o.arms === n ? 1 : 0; // q107: fingers and palms for the new arm poses (drawn only when the pose is mostly reached)
    const fan = (h: Pt, n: number, dir: number, len: number) => { for (let i = 0; i < n; i++) { const t = (n === 1 ? 0 : (i / (n - 1) - 0.5) * 1.5) + dir * 0.12; stroke(g, [[h[0], h[1]], [h[0] + Math.sin(t) * len * u, h[1] - Math.cos(t) * len * u]], 3.1 * u); } dot(g, h[0], h[1], 6.2 * u); };
    if (aK('price') > 0.6) fan(handFar, 5, -face, 14); if (aK('finger') > 0.6) fan(handNear, 1, face, 17); if (aK('five') > 0.6) fan(handNear, 5, face, 14); if (aK('ten') > 0.6) { fan(handNear, 5, face, 14); fan(handFar, 5, -face, 14); }
    if (aK('scaleA') + aK('scaleB') > 0.6) for (const h of [handNear, handFar]) { g.beginPath(); g.moveTo(h[0] - 11 * u, h[1] - 4 * u); g.quadraticCurveTo(h[0], h[1] + 8 * u, h[0] + 11 * u, h[1] - 4 * u); g.lineWidth = 3.4 * u; g.strokeStyle = INK; g.lineCap = 'round'; g.stroke(); }
    if (aK('calm') > 0.6) for (const h of [handNear, handFar]) stroke(g, [[h[0] - 9 * u, h[1] + 1 * u], [h[0] + 9 * u, h[1] + 1 * u]], 4.2 * u); }
  if (o.holds === 'rest') { const h = handNear; for (const k of [-1, 0, 1]) stroke(g, [[h[0] + k * 4.2 * u, h[1] - 1 * u], [h[0] + k * 4.6 * u, h[1] + 8 * u]], 3.6 * u); } // q103: the near hand rests on an edge (fingers curl over it)
  if (o.dusty) { g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = Math.min(1, o.dusty) * 0.5; for (let i = 0; i < 26; i++) { const x = cx + (hh(i * 7 + 1) - 0.5) * 1.5 * tw, y = chin - 0.2 * HH + hh(i * 13 + 2) * 1.9 * HH; ell(g, x, y, (6 + hh(i) * 16) * u * 0.5, (3 + hh(i + 3) * 6) * u * 0.5, '#e6d2a4', hh(i + 5) * 3); } g.restore(); } // q103: dust from the ground on beard and robe
  void handFar; g.restore();
  if (o.salt) { if (o.salt >= 1) g.clearRect(0, 0, W0, H0); drawSalt(g, o.salt, o.saltWarm ?? 0); } // q109
}

export const Card: React.FC<CardProps> = (o) => {
  const L = CARDS[o.who] ?? CARDS.peter;
  const {camera} = useThree();
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = 600; c.height = 1000; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, [cv]);
  const toCam = new THREE.Vector3(camera.position.x - o.p[0], 0, camera.position.z - o.p[2]).normalize();
  const fwd = new THREE.Vector3(Math.sin(o.rot ?? 0), 0, Math.cos(o.rot ?? 0));
  const right = new THREE.Vector3(toCam.z, 0, -toCam.x);
  const sideness = fwd.dot(right), face = sideness >= 0 ? 1 : -1;
  const walk = o.pose === 'walk' || o.pose === 'run';
  const side = walk && Math.abs(sideness) > 0.72; // a side view only for walking across the screen
  const onCard = (h?: [number, number, number, number]): [number, number, number, number] | undefined => { if (!h) return undefined; const d = new THREE.Vector3(h[0], h[1], h[2]).sub(camera.position), b = d.dot(toCam), t = new THREE.Vector3(...o.p).sub(camera.position).dot(toCam) / (Math.abs(b) < 1e-4 ? -1e-4 : b), q = camera.position.clone().addScaledVector(d, t), S = (o.s ?? 1) * 0.00215; return [300 + ((q.x - o.p[0]) * right.x + (q.z - o.p[2]) * right.z) / S, 1000 - (q.y - o.p[1] + 0.05) / S, h[3], t / S]; }; // q109: a world point as seen on this card's plane
  if (o.handL || o.handR) o = {...o, hL: onCard(o.handL), hR: onCard(o.handR)};
  drawCard(cv.getContext('2d')!, L, o.pose2 && (o.poseT ?? 0) >= 0.5 ? {...o, pose: o.pose2} : o, face, side); tex.needsUpdate = true; // q103: pose2 / poseT
  const yaw = Math.atan2(toCam.x, toCam.z), Ht = (o.s ?? 1) * 2.15; // 1000 design units = 2.15 m (adult about 1.65 m)
  // Ricks Clips keeps faces clean: the scene tint reaches the cards at only 35%. Nearby fires add a warm flicker (no darkening)
  const G = globalThis as any, tc = new THREE.Color('#ffffff').lerp(new THREE.Color(o.tint ?? G.RC_TINT ?? '#ffffff'), 0.0); // faces never take the scene tint (Ricks rule)
  const fires: [number, number][] = G.RC_FIRES ?? []; let warm = 0;
  for (const [x, z] of fires) { const d = Math.hypot(o.p[0] - x, o.p[2] - z); warm += Math.min(0.32, 1.1 / (d * d + 0.8)); }
  if (warm > 0) { const fl = 0.82 + 0.1 * Math.sin(o.f * 0.9 + o.p[0] * 3) + 0.08 * Math.sin(o.f * 2.3 + o.p[2]); tc.lerp(new THREE.Color('#ffc890'), Math.min(0.4, warm * fl)); }
  if (o.dim != null) tc.multiplyScalar(Math.max(0, Math.min(1, o.dim))); // q102: a card in a dark room
  const tint = '#' + tc.getHexString();
  return <group position={o.p}>
    <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}><circleGeometry args={[0.36 * (o.s ?? 1), 28]} /><meshBasicMaterial color="#2a1a3a" transparent opacity={0.34} depthWrite={false} /></mesh>
    {o.tip ? <group rotation={[0, yaw, 0]}><group rotation={[0, 0, -face * o.tip]}><mesh position={[0, Ht / 2 - 0.05, 0]}><planeGeometry args={[Ht * 0.6, Ht]} /><meshBasicMaterial map={tex} transparent alphaTest={0.04} color={tint} toneMapped={false} side={THREE.DoubleSide} /></mesh></group></group> /* q103: tip */ :
    <mesh position={[0, Ht / 2 - 0.05, 0]} rotation={[0, yaw, 0]}><planeGeometry args={[Ht * 0.6, Ht]} /><meshBasicMaterial map={tex} transparent alphaTest={0.04} color={tint} toneMapped={false} side={THREE.DoubleSide} /></mesh>}
  </group>;
};
