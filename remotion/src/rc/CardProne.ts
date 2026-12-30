// q103 (Genesis 17, 30 Dec 2026): card pose 'prone' = a man fallen on his face (Genesis 17:3, 17:17): knees under him, back sloping
// down to the head, forehead on the ground, hands by the head. `up` 0..1 lifts the head and shoulders (pushed up on the hands);
// `shake` 0..1 = shoulders shaking (laughing). The head is the card's own head (same face, cloth, beard, expression, blink, lip sync):
// the standing card is drawn off screen and its head is cut out, turned and set on the new body, so the face can never drift.
// Lives in its own file; Card.tsx only calls it for pose 'prone'.
import type {CardLook, CardProps} from './Card';

type Pt = [number, number];
type Helpers = {redraw: (g: CanvasRenderingContext2D, o: CardProps) => void; blob: (cx: number, cy: number, a: number, b: number, o: any) => Pt[];
  inked: (g: CanvasRenderingContext2D, P: Pt[], fill: string, sh: [number, number, number], w0: number, R: number, light: Pt, opts?: any) => void;
  stroke: (g: CanvasRenderingContext2D, pts: Pt[], w: number, c?: string) => void; dot: (g: CanvasRenderingContext2D, x: number, y: number, r: number, c?: string) => void; mix: (a: string, b: string, t: number) => string};
const INK = '#241726', SH: [number, number, number] = [0.64, 0.66, 0.76];
let OFF: HTMLCanvasElement | null = null;
const path = (g: CanvasRenderingContext2D, P: Pt[]) => { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) { const q = P[i], m = P[(i + 1) % P.length]; g.quadraticCurveTo(q[0], q[1], (q[0] + m[0]) / 2, (q[1] + m[1]) / 2); } g.closePath(); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function drawProne(g: CanvasRenderingContext2D, L: CardLook, o: CardProps & {up?: number; shake?: number}, face: number, H: Helpers) {
  const W0 = 600, H0 = 1000, soleY = 975, cx = W0 / 2, f = o.f;
  const build = L.build ?? 'adult', a = build === 'kid' ? 112 : 118, b = build === 'kid' ? 108 : 111, HH = 2 * b, W = 2 * a, u = W / 100;
  const robeLen = build === 'kid' ? 0.85 : build === 'stout' ? 1.95 : build === 'tall' ? 2.12 : 2.0, legLen = build === 'kid' ? 0.6 : 0.5;
  const hy0 = soleY - (robeLen + legLen + 1) * HH + b; // head centre of the standing card
  const up = Math.max(0, Math.min(1, o.up ?? 0)), sk = Math.max(0, o.shake ?? 0), wob = Math.sin(f * 1.25) * sk, wob2 = Math.sin(f * 1.25 + 1.3) * sk;
  if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W0; OFF.height = H0; }
  const og = OFF.getContext('2d')!;
  H.redraw(og, {...o, pose: undefined, arms: 'down', armBlend: undefined, holds: undefined, lean: 0, headPitch: 0, down: 0, tip: 0} as any);
  const light: Pt = [-0.55, -0.75], w0 = 5 * u;
  // skeleton: rump (kept low and back), shoulders, head, hands
  const RX = cx - face * 150, RY = soleY - 122 + wob2 * 3;
  const SX = cx + face * (40 - 12 * up), SY = soleY - 96 - 128 * up + wob * 7;
  const HX = SX + face * (104 - 70 * up), HY = lerp(soleY - 104, SY - 138, up) + wob * 4;
  const R = face * ((1 - up) * 0.98 + 0.05) + wob2 * 0.04;
  const armC = H.mix(L.mantle ?? L.robe, INK, 0.45);
  const arm = (dx: number, dark: boolean) => { const s: Pt = [SX + face * dx, SY + 26], hand: Pt = [SX + face * (lerp(118, 34, up) + dx), soleY - 13], el: Pt = [lerp(SX + face * (26 + dx), s[0] + face * 10, up), lerp(soleY - 34, (s[1] + hand[1]) / 2, up)];
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(s[0], s[1]); g.quadraticCurveTo(el[0], el[1], hand[0], hand[1]); g.lineWidth = 5.2 * u + 6; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5.2 * u; g.strokeStyle = dark ? H.mix(armC, INK, 0.3) : armC; g.stroke(); g.restore();
    H.dot(g, hand[0], hand[1], 5.5 * u); H.stroke(g, [[hand[0], hand[1]], [hand[0] + face * 9 * u, hand[1] + 2]], 4.6 * u); };
  // feet behind the rump, the far arm
  for (const k of [0, 1]) H.stroke(g, [[RX - face * (66 + k * 18), soleY - 12 - k * 6], [RX - face * (104 + k * 14), soleY - 9 - k * 5]], 7.5 * u);
  arm(-34, true);
  // the body: one robe shape from the rump to the shoulders
  const mx = (RX + SX) / 2, my = (RY + SY) / 2 + 8, len = Math.hypot(SX - RX, SY - RY), rot = Math.atan2(SY - RY, (SX - RX) * face) * face;
  const T = H.blob(mx, my, len / 2 + 78, 100 - 10 * up, {nTop: 2.2, nBot: 3.0, egg: 0.0, asym: 0.05 * face, rot, seed: (L.seed ?? 1) + 4, noise: 0.006});
  H.inked(g, T, L.robe, SH, w0, len / 2 + 60, light, {spread: 0.5, clip: (gg: CanvasRenderingContext2D) => { path(gg, T); gg.clip();
    if (L.mantle) { gg.fillStyle = L.mantle; gg.beginPath(); gg.ellipse(SX - face * 26, SY + 4, 84, 150, rot, 0, Math.PI * 2); gg.fill(); gg.strokeStyle = INK; gg.lineWidth = 1.8 * u; gg.stroke(); gg.fillStyle = 'rgba(0,0,0,0.12)'; gg.fill(); }
    if (L.sash) { gg.save(); gg.translate(mx - face * 26, my); gg.rotate(rot); gg.fillStyle = L.sash; gg.fillRect(-13, -160, 26, 320); gg.strokeStyle = INK; gg.lineWidth = 1.6 * u; gg.strokeRect(-13, -160, 26, 320); gg.restore(); }
    gg.strokeStyle = 'rgba(36,23,38,0.35)'; gg.lineWidth = 1.5 * u;
    for (const k of [-0.55, -0.2]) { gg.beginPath(); gg.moveTo(mx + face * k * len, my - 70); gg.quadraticCurveTo(mx + face * (k - 0.08) * len, my, mx + face * (k - 0.02) * len, my + 96); gg.stroke(); } }});
  // the head (cut out of the standing card), turned toward the ground
  g.save(); g.translate(HX, HY); g.rotate(R); g.translate(-cx, -hy0);
  g.beginPath(); g.ellipse(cx, hy0 + 12, 160, 142, 0, 0, Math.PI * 2); g.moveTo(cx + face * 6 + 74, hy0 + 150); g.ellipse(cx + face * 6, hy0 + 150, 74, 86, 0, 0, Math.PI * 2); g.clip();
  g.drawImage(OFF, 0, 0); g.restore();
  arm(4, false);
  // laughing: little shake marks over the back
  if (sk > 0.25) { const k = Math.floor(f / 3) % 2; g.save(); g.globalAlpha = Math.min(1, sk);
    for (const d of [-1, 0, 1]) { const x = mx + face * d * 78 + (k ? 10 : -6), y = my - 132 - (d === 0 ? 16 : 0) - k * 8; H.stroke(g, [[x - 10, y + 16], [x + (d * 9), y - 12]], 3.4 * u); } g.restore(); }
}
