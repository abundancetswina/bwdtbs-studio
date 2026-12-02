import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';

// ============================================================================================
// SEASON 1/2 CHARACTERS, LOCKED (cast-s1, Dec 2026). See docs/CHARACTER_BIBLE.md.
// Matches the original 3D-world clips (jesus_crowd, manager, house_child, temple_day, garden_night):
//   - head about 1/3 of the height, long thin taupe legs, small brown feet
//   - small dot eyes, short brows, SMALL mouth (calm by default, no big grins, no blush)
//   - dark-plum outline, soft light-to-shadow gradients on face and clothes (light from upper left)
//   - beards are a dark bowl over the chin with thin vertical hatch lines; Jesus' hair frames the face
//   - headcloths are an off-white ring with a coloured band across the forehead
// Same drop-in footprint as Toon: viewBox 300 x 520, feet at y 474, centre x 150.
// Every recurring person is defined ONCE in S1CAST below. Scenes must not restyle them.
// ============================================================================================

export const INK1 = '#2a1a22';
export type Look1 = {
  skin: string; robe: string;            // face colour, main garment
  sash?: string; belt?: string;          // diagonal sash (left shoulder -> right hip), thin belt band
  dress?: boolean;                       // long robe to the ground (women)
  hair?: string; hood?: boolean;         // hair colour; hood = hair frames the whole face (Jesus)
  beard?: string; mustache?: boolean; grey?: boolean;
  cloth?: string; band?: string;         // headcloth ring + forehead band
  turban?: string;                       // magi: big wrapped headdress colour (band = trim)
  crown?: boolean; wings?: boolean; staff?: boolean; hoodie?: boolean; kid?: boolean;
};
export type Expr1 = 'calm' | 'smile' | 'talk' | 'wow' | 'sad' | 'stern' | 'peace' | 'skeptic' | 'joy' | 'sleep';
export type Arms1 = 'down' | 'shrug' | 'wave' | 'point' | 'up' | 'hold' | 'open' | 'pray';

const ARMS: Record<Arms1, [number, number, number, number]> = {
  // [left angle, right angle, left length, right length]; 0 = right, 90 = down
  down: [100, 80, 118, 118], shrug: [190, -10, 100, 100], wave: [100, -70, 118, 118], point: [100, -8, 118, 128],
  up: [240, -60, 110, 110], hold: [55, 125, 64, 64], open: [150, 30, 112, 112], pray: [60, 120, 52, 52],
};
const shade = (hex: string, k: number) => { // k < 0 darker, k > 0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = k < 0 ? 0 : 255, p = Math.abs(k);
  r = Math.round(r + (t - r) * p); g = Math.round(g + (t - g) * p); b = Math.round(b + (t - b) * p);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};
// legacy expression names used by older scenes map onto the calmer S1 set
const EXPR_MAP: Record<string, Expr1> = {smile: 'smile', talk: 'talk', wow: 'wow', sleep: 'peace', skeptic: 'skeptic', joy: 'joy'};

export const S1Toon: React.FC<{
  look: Look1; x: number; y: number; scale?: number; expr?: Expr1 | string; arms?: Arms1 | string; flip?: boolean;
  seed?: number; baby?: boolean; tilt?: number;
}> = ({look, x, y, scale = 1, expr: e0 = 'calm', arms: a0 = 'down', flip, seed = 0, baby, tilt = 0}) => {
  const f = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const expr: Expr1 = (EXPR_MAP[e0 as string] ?? e0) as Expr1;
  const arms: Arms1 = (ARMS[a0 as Arms1] ? a0 : 'down') as Arms1;
  const blink = !['peace', 'sleep'].includes(expr) && (f + seed * 37) % 110 < 4;
  const bob = Math.sin((f + seed * 20) / 13) * 2.5;          // gentle breathing, not bouncing
  const sway = Math.sin((f + seed * 13) / 11);
  const [la, ra, ll, rl] = ARMS[arms];
  const wob = arms === 'wave' ? Math.sin(f / 4) * 16 : sway * 2;
  const g = (k: string) => `${uid}${k}`;
  const kid = look.kid;
  // geometry (kids: same parts, shorter legs, slightly bigger head ratio)
  const HC = {x: 150, y: kid ? 150 : 98};                       // head centre
  const legTop = kid ? 352 : 330, hemY = legTop, shoulderY = kid ? 214 : 168;
  const bodyW = kid ? 92 : 104, bx0 = 150 - bodyW / 2, bx1 = 150 + bodyW / 2;
  const talking = expr === 'talk';

  const arm = (sx: number, sy: number, ang: number, len: number, side: number) => {
    const a = ((ang + wob * side) * Math.PI) / 180;
    const ex = sx + Math.cos(a) * len, ey = sy + Math.sin(a) * len;
    const mx = (sx + ex) / 2 - Math.sin(a) * 8 * side, my = (sy + ey) / 2 + Math.cos(a) * 8 * side;
    const d = `M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`;
    return <g>
      <path d={d} stroke={INK1} strokeWidth={6.5} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#8a7e78" strokeWidth={3.2} fill="none" strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={7.5} fill={INK1} />
      {look.staff && side === 1 && <path d={`M${ex} ${ey - 90} L${ex + 5} ${ey + 200}`} stroke="#6e4424" strokeWidth={9} strokeLinecap="round" />}
    </g>;
  };

  // ---------------- face ----------------
  const wrapped = look.hood || look.cloth || look.turban;
  const FR = {rx: wrapped ? 61 : 68, ry: wrapped ? 64 : 72};
  const FC = {x: HC.x, y: HC.y + (wrapped ? 10 : 2)};
  const eyeY = FC.y - 6, eyeDX = 19;
  const browC = look.grey ? '#cfc8bc' : look.hair ?? look.beard ?? INK1;
  const eyes = () => {
    if (expr === 'peace' || expr === 'sleep') return [-1, 1].map((s) => <path key={s} d={`M${FC.x + s * eyeDX - 7} ${eyeY} Q${FC.x + s * eyeDX} ${eyeY + 5} ${FC.x + s * eyeDX + 7} ${eyeY}`} stroke={INK1} strokeWidth={3.2} fill="none" strokeLinecap="round" />);
    if (expr === 'wow') return [-1, 1].map((s) => <g key={s}><circle cx={FC.x + s * (eyeDX + 2)} cy={eyeY} r={11} fill="#fbf8f0" stroke={INK1} strokeWidth={3} /><circle cx={FC.x + s * (eyeDX + 2)} cy={eyeY + 1} r={4.6} fill={INK1} /></g>);
    if (expr === 'joy') return [-1, 1].map((s) => <path key={s} d={`M${FC.x + s * eyeDX - 7} ${eyeY + 2} Q${FC.x + s * eyeDX} ${eyeY - 5} ${FC.x + s * eyeDX + 7} ${eyeY + 2}`} stroke={INK1} strokeWidth={3.4} fill="none" strokeLinecap="round" />);
    return [-1, 1].map((s) => <ellipse key={s} cx={FC.x + s * eyeDX} cy={eyeY} rx={4.6} ry={blink ? 1 : 5.4} fill={INK1} />);
  };
  const brows = () => {
    if (expr === 'peace' || expr === 'sleep' || expr === 'wow') return null;
    const by = eyeY - 14;
    if (look.dress && expr !== 'stern' && expr !== 'sad') return null;   // women: band sits on the brow line, as in the originals
    const inner = expr === 'stern' ? 6 : expr === 'sad' ? -5 : expr === 'skeptic' ? 3 : 0;   // + = furrowed (inner end lower)
    return <g stroke={browC} strokeWidth={4} strokeLinecap="round" opacity={0.95}>
      <path d={`M${FC.x - eyeDX - 9} ${by - (expr === 'skeptic' ? 6 : 0)} L${FC.x - eyeDX + 7} ${by + inner - (expr === 'skeptic' ? 8 : 0)}`} />
      <path d={`M${FC.x + eyeDX + 9} ${by} L${FC.x + eyeDX - 7} ${by + inner}`} />
    </g>;
  };
  const my = FC.y + 22;
  const mouth = () => {
    if (talking) {
      const h = 2 + 6 * Math.abs(Math.sin((f + seed) * 0.8)) * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.21)));
      return <ellipse cx={FC.x} cy={my + 1} rx={6.5} ry={h} fill={INK1} />;
    }
    if (expr === 'wow') return <ellipse cx={FC.x} cy={my + 3} rx={6} ry={7.5} fill={INK1} />;
    if (expr === 'sad') return <path d={`M${FC.x - 9} ${my + 3} Q${FC.x} ${my - 3} ${FC.x + 9} ${my + 3}`} stroke={INK1} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
    if (expr === 'stern' || expr === 'skeptic' || expr === 'calm') return <path d={`M${FC.x - 8} ${my} L${FC.x + 8} ${my + (expr === 'skeptic' ? -2 : 0)}`} stroke={INK1} strokeWidth={3.2} strokeLinecap="round" />;
    const w = expr === 'joy' ? 13 : 10, d = expr === 'joy' ? 7 : 5;
    return <path d={`M${FC.x - w} ${my - 1} Q${FC.x} ${my + d} ${FC.x + w} ${my - 1}`} stroke={INK1} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
  };
  const beardPath = `M${FC.x - FR.rx + 1} ${my - 2} Q${FC.x} ${my + 14} ${FC.x + FR.rx - 1} ${my - 2} Q${FC.x + FR.rx + 2} ${FC.y + FR.ry + 12} ${FC.x} ${FC.y + FR.ry + 18} Q${FC.x - FR.rx - 2} ${FC.y + FR.ry + 12} ${FC.x - FR.rx + 1} ${my - 2} Z`;

  // ---------------- body ----------------
  const bodyPath = look.dress
    ? `M150 ${shoulderY - 6} C${bx1 + 14} ${shoulderY - 6} ${bx1 + 16} ${shoulderY + 40} ${bx1 + 18} ${shoulderY + 80} L${bx1 + 34} 462 Q150 478 ${bx0 - 34} 462 L${bx0 - 18} ${shoulderY + 80} C${bx0 - 16} ${shoulderY + 40} ${bx0 - 14} ${shoulderY - 6} 150 ${shoulderY - 6} Z`
    : `M150 ${shoulderY - 6} C${bx1 + 4} ${shoulderY - 6} ${bx1 + 4} ${shoulderY + 30} ${bx1 + 4} ${shoulderY + 60} L${bx1 + 8} ${hemY} L${bx0 - 8} ${hemY} L${bx0 - 4} ${shoulderY + 60} C${bx0 - 4} ${shoulderY + 30} ${bx0 - 4} ${shoulderY - 6} 150 ${shoulderY - 6} Z`;
  const beltY = look.dress ? shoulderY + 112 : shoulderY + Math.round((hemY - shoulderY) * 0.66);

  return (
    <svg width={300 * scale} height={520 * scale} viewBox="0 0 300 520" style={{
      position: 'absolute', left: x, top: y + bob * scale, overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined,
    }}>
      <defs>
        <linearGradient id={g('skin')} x1="0.15" y1="0.05" x2="0.85" y2="0.95"><stop offset="0" stopColor={shade(look.skin, 0.12)} /><stop offset="0.55" stopColor={look.skin} /><stop offset="1" stopColor={shade(look.skin, -0.2)} /></linearGradient>
        <linearGradient id={g('robe')} x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor={shade(look.robe, 0.1)} /><stop offset="0.5" stopColor={look.robe} /><stop offset="1" stopColor={shade(look.robe, -0.16)} /></linearGradient>
        {look.hair && <linearGradient id={g('hair')} x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor={shade(look.hair, 0.12)} /><stop offset="1" stopColor={shade(look.hair, -0.18)} /></linearGradient>}
        {(look.cloth || look.turban) && <linearGradient id={g('cloth')} x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stopColor={shade(look.turban ?? look.cloth!, 0.1)} /><stop offset="1" stopColor={shade(look.turban ?? look.cloth!, -0.16)} /></linearGradient>}
        {look.beard && <linearGradient id={g('beard')} x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor={shade(look.beard, 0.08)} /><stop offset="1" stopColor={shade(look.beard, -0.2)} /></linearGradient>}
        <clipPath id={g('face')}><ellipse cx={FC.x} cy={FC.y} rx={FR.rx} ry={FR.ry} /></clipPath>
      </defs>
      {look.wings && [1, -1].map((s) => <g key={s} transform={`translate(150 250) scale(${s} 1) rotate(${-6 + Math.sin(f / 6) * 7}) translate(-150 -250)`}>
        <path d="M150 220 C70 140 -10 170 20 270 C46 262 62 280 70 312 C98 290 126 276 150 268 Z" fill="#f6f2e8" stroke={INK1} strokeWidth={4.5} />
        <path d="M48 246 C76 246 104 246 136 244 M60 284 C88 276 112 266 140 258" stroke="#d6cfbe" strokeWidth={3.5} fill="none" /></g>)}
      {/* legs: long, thin, taupe, small brown feet */}
      {!look.dress && <g strokeLinecap="round">
        {[-1, 1].map((s) => <g key={s}>
          <path d={`M${150 + s * 18} ${legTop - 4} L${150 + s * 20} 468`} stroke={INK1} strokeWidth={8} />
          <path d={`M${150 + s * 18} ${legTop - 4} L${150 + s * 20} 468`} stroke="#9a8c84" strokeWidth={4.4} />
          <ellipse cx={150 + s * 26} cy={472} rx={16} ry={6.5} fill="#5a3424" stroke={INK1} strokeWidth={2.5} />
        </g>)}
      </g>}
      {/* garment */}
      <path d={bodyPath} fill={`url(#${g('robe')})`} stroke={INK1} strokeWidth={5} strokeLinejoin="round" />
      {look.hoodie && <><path d={`M${bx0 + 14} ${shoulderY + 90} L${bx1 - 14} ${shoulderY + 90} L${bx1 - 10} ${shoulderY + 124} L${bx0 + 10} ${shoulderY + 124} Z`} fill="rgba(0,0,0,0.16)" stroke={INK1} strokeWidth={3} />
        <path d={`M140 ${shoulderY + 14} L137 ${shoulderY + 56} M160 ${shoulderY + 14} L163 ${shoulderY + 56}`} stroke="#f2efe6" strokeWidth={3.5} strokeLinecap="round" /></>}
      {look.sash && <path d={`M${bx0 + 6} ${shoulderY + 4} L${bx0 + 24} ${shoulderY - 4} L${bx1 + 6} ${beltY + 6} L${bx1 - 6} ${beltY + 22} Z`} fill={look.sash} stroke={INK1} strokeWidth={3} strokeLinejoin="round" />}
      {(look.belt ?? '#e8b84a') !== 'none' && !look.hoodie && <path d={`M${look.dress ? bx0 - 22 : bx0 - 4} ${beltY} L${look.dress ? bx1 + 22 : bx1 + 4} ${beltY}`} stroke={look.belt ?? '#e8b84a'} strokeWidth={6} />}
      {look.cloth && <path d={`M${FC.x - 72} ${FC.y - 10} L${FC.x - 64} ${shoulderY + 44} Q150 ${shoulderY + 34} ${FC.x + 64} ${shoulderY + 44} L${FC.x + 72} ${FC.y - 10} Z`} fill={`url(#${g('cloth')})`} stroke={INK1} strokeWidth={4} strokeLinejoin="round" />}
      {baby && <g>
        <ellipse cx={150} cy={shoulderY + 70} rx={56} ry={30} fill="#f6eedb" stroke={INK1} strokeWidth={4} />
        <circle cx={110} cy={shoulderY + 62} r={22} fill={look.skin} stroke={INK1} strokeWidth={3.5} />
        <path d={`M101 ${shoulderY + 61} Q105 ${shoulderY + 65} 109 ${shoulderY + 61} M113 ${shoulderY + 61} Q117 ${shoulderY + 65} 121 ${shoulderY + 61}`} stroke={INK1} strokeWidth={2.5} fill="none" />
      </g>}
      {/* arms */}
      {arm(bx0 + 2, shoulderY + 34, la, ll, -1)}
      {arm(bx1 - 2, shoulderY + 34, ra, rl, 1)}
      {/* head */}
      <g transform={`rotate(${tilt + sway * 1.2} 150 ${HC.y + 70})`}>
        {look.hood && <ellipse cx={HC.x} cy={HC.y + 4} rx={78} ry={86} fill={`url(#${g('hair')})`} stroke={INK1} strokeWidth={5} />}
        {look.cloth && <ellipse cx={HC.x} cy={HC.y + 6} rx={77} ry={82} fill={`url(#${g('cloth')})`} stroke={INK1} strokeWidth={5} />}
        {look.turban && <><ellipse cx={HC.x} cy={HC.y + 4} rx={82} ry={86} fill={`url(#${g('cloth')})`} stroke={INK1} strokeWidth={5} />
          <path d={`M${HC.x - 66} ${HC.y - 14} Q${HC.x} ${HC.y - 50} ${HC.x + 66} ${HC.y - 14}`} stroke={shade(look.turban, -0.25)} strokeWidth={3} fill="none" /></>}
        <ellipse cx={FC.x} cy={FC.y} rx={FR.rx} ry={FR.ry} fill={`url(#${g('skin')})`} stroke={INK1} strokeWidth={5} />
        {/* hair cap (bare-headed) / fringe (hood) */}
        {look.hair && !look.cloth && !look.turban && <g clipPath={`url(#${g('face')})`}>
          <path d={look.hood
            ? `M${FC.x - 70} ${FC.y - 80} L${FC.x + 70} ${FC.y - 80} L${FC.x + 70} ${eyeY - 18} Q${FC.x} ${eyeY - 8} ${FC.x - 70} ${eyeY - 18} Z`
            : `M${FC.x - 80} ${FC.y - 90} L${FC.x + 80} ${FC.y - 90} L${FC.x + 80} ${eyeY - 24} Q${FC.x + 30} ${eyeY - 40} ${FC.x} ${eyeY - 26} Q${FC.x - 34} ${eyeY - 38} ${FC.x - 80} ${eyeY - 20} Z`}
            fill={`url(#${g('hair')})`} />
          {look.hood && <path d={`M${FC.x} ${eyeY - 44} L${FC.x - 2} ${eyeY - 26}`} stroke={shade(look.hair, 0.25)} strokeWidth={2.5} strokeLinecap="round" />}
        </g>}
        {look.hair && !look.cloth && !look.turban && <ellipse cx={FC.x} cy={FC.y} rx={FR.rx} ry={FR.ry} fill="none" stroke={INK1} strokeWidth={5} />}
        {/* forehead band */}
        {(look.cloth || look.turban) && look.band && <path d={`M${FC.x - 68} ${FC.y - 38} Q${FC.x} ${FC.y - 74} ${FC.x + 68} ${FC.y - 38}`} stroke={look.band} strokeWidth={9} fill="none" strokeLinecap="round" />}
        {(look.cloth || look.turban) && look.band && <path d={`M${FC.x - 68} ${FC.y - 38} Q${FC.x} ${FC.y - 74} ${FC.x + 68} ${FC.y - 38}`} stroke={shade(look.band, -0.3)} strokeWidth={2} fill="none" strokeDasharray="10 14" />}
        {/* beard: dark bowl over the chin with hatch lines */}
        {look.beard && <g>
          <path d={beardPath} fill={`url(#${g('beard')})`} stroke={INK1} strokeWidth={4} strokeLinejoin="round" />
          {[-30, -15, 0, 15, 30].map((dx) => <path key={dx} d={`M${FC.x + dx} ${my + 14} L${FC.x + dx * 1.05} ${FC.y + FR.ry + (Math.abs(dx) > 20 ? 6 : 12)}`} stroke={shade(look.beard!, look.grey ? -0.25 : 0.28)} strokeWidth={1.8} strokeLinecap="round" />)}
        </g>}
        {eyes()}
        {brows()}
        {look.mustache !== false && look.beard && <path d={`M${FC.x - 13} ${my - 4} Q${FC.x - 6} ${my - 9} ${FC.x} ${my - 5} Q${FC.x + 6} ${my - 9} ${FC.x + 13} ${my - 4}`} stroke={shade(look.beard, -0.1)} strokeWidth={3.6} fill="none" strokeLinecap="round" />}
        {mouth()}
        {look.crown && <path d={`M${HC.x - 44} ${HC.y - 52} L${HC.x - 44} ${HC.y - 86} L${HC.x - 22} ${HC.y - 66} L${HC.x} ${HC.y - 92} L${HC.x + 22} ${HC.y - 66} L${HC.x + 44} ${HC.y - 86} L${HC.x + 44} ${HC.y - 52} Z`} fill="#e8b84a" stroke={INK1} strokeWidth={4} strokeLinejoin="round" />}
      </g>
    </svg>
  );
};

// ============================================================================================
// THE LOCKED CAST. One entry per recurring person; scenes pick by name and never restyle.
// Colours sampled from the original Season 1/2 clips.
// ============================================================================================
const SKIN = {light: '#e0b48a', tan: '#c99067', mid: '#b07a50', warm: '#a8744e', deep: '#8a5a3c', dark: '#6e4630'};
export const S1CAST: Record<string, Look1> = {
  // --- Jesus: white robe, blue sash, gold belt, dark-brown hair framing the face, hatched beard
  jesus: {skin: SKIN.warm, robe: '#ece2cf', sash: '#3f6aa0', belt: '#e8b84a', hair: '#4a2e1e', hood: true, beard: '#4a2e1e'},
  // --- the holy family
  mary: {skin: SKIN.warm, robe: '#3f62a0', dress: true, belt: '#e8b84a', cloth: '#efe6d2', band: '#3f6aa0'},
  joseph: {skin: SKIN.mid, robe: '#8a6446', sash: '#5a6a3a', belt: '#c8a050', cloth: '#e8dcc0', band: '#5a6a3a', beard: '#3a2618'},
  baby: {skin: SKIN.warm, robe: '#f2ead8', belt: 'none', kid: true},
  child_jesus: {skin: SKIN.warm, robe: '#f2ead8', sash: '#3f6aa0', belt: '#e8b84a', hair: '#4a2e1e', kid: true},
  // --- shepherds
  shepherd: {skin: SKIN.mid, robe: '#8a6446', sash: '#e0d4b8', belt: '#5a3a22', cloth: '#e8dcc0', band: '#5a6a3a', beard: '#3a2618', staff: true},
  shepherd2: {skin: SKIN.deep, robe: '#6a7a4a', sash: '#c9a46a', belt: '#5a3a22', cloth: '#efe3c8', band: '#8a3a2a', staff: true},
  shepherd_old: {skin: SKIN.tan, robe: '#7a6a9c', sash: '#c9a46a', belt: '#5a3a22', cloth: '#efe3c8', band: '#3f6aa0', beard: '#e8e2d6', grey: true, staff: true},
  // --- wise men (magi): turbans, rich robes, gold sashes
  magi1: {skin: SKIN.dark, robe: '#6a3a8a', sash: '#e0b040', belt: '#e0b040', turban: '#e0a830', band: '#b8322f', beard: '#2a1a12'},
  magi2: {skin: SKIN.tan, robe: '#a8322e', sash: '#e8c870', belt: '#e8c870', turban: '#f0e6d0', band: '#3f6aa0', beard: '#e8e2d6', grey: true},
  magi3: {skin: SKIN.deep, robe: '#1f6a6a', sash: '#e0b040', belt: '#e0b040', turban: '#c06a2a', band: '#6a3a8a', beard: '#1e1410'},
  // --- disciples & apostles
  peter: {skin: SKIN.warm, robe: '#3f6aa0', sash: '#8a6446', belt: '#c8a050', hair: '#2a1a10', beard: '#2a1a10'},
  andrew: {skin: SKIN.deep, robe: '#c0532e', sash: '#e0d4b8', belt: '#5a3a22', hair: '#1e1714', beard: '#1e1714'},
  john: {skin: SKIN.mid, robe: '#e8dcc0', sash: '#3f6a8a', belt: '#c8a050', hair: '#3a2618'},
  thomas: {skin: SKIN.tan, robe: '#5a7a3a', sash: '#c9a46a', belt: '#5a3a22', hair: '#3a2618', beard: '#3a2618'},
  matthew: {skin: SKIN.mid, robe: '#3a6a5a', sash: '#c9a46a', belt: '#c8a050', hair: '#2a1a10', beard: '#2a1a10'},
  paul: {skin: SKIN.mid, robe: '#7a3a3a', sash: '#c9a46a', belt: '#c8a050', hair: '#3a2618', beard: '#3a2618'},
  // --- townspeople (pick these for crowds)
  elder: {skin: SKIN.tan, robe: '#5a4a7a', sash: '#c9a46a', belt: '#c8a050', cloth: '#f4ecd8', band: '#3f6aa0', beard: '#e8e2d6', grey: true},
  villager: {skin: SKIN.warm, robe: '#5a7a8a', sash: '#e0d4b8', belt: '#5a3a22', cloth: '#e8dcc0', band: '#8a3a2a', beard: '#2a1a10'},
  villwoman: {skin: SKIN.deep, robe: '#a85a7a', dress: true, belt: '#e8b84a', cloth: '#efe3c8', band: '#5a4a7a'},
  woman2: {skin: SKIN.light, robe: '#2e8a56', dress: true, belt: '#e8b84a', cloth: '#efe3c8', band: '#c0532e'},
  child: {skin: SKIN.deep, robe: '#e0b040', belt: '#8a3a2a', hair: '#1e1410', kid: true},
  roman: {skin: SKIN.tan, robe: '#f1e9d6', sash: '#b8322f', belt: '#c8a050', hair: '#3a2618'},
  angel: {skin: SKIN.tan, robe: '#f8f4ea', sash: '#e8c060', belt: '#e8c060', hair: '#e8c070', wings: true},
  // --- the show's own pair (only for scenes outside the stage)
  skeptic: {skin: SKIN.deep, robe: '#2f8f8a', belt: 'none', hair: '#1e1714', hoodie: true},
  friend: {skin: SKIN.dark, robe: '#e07a2e', belt: 'none', hair: '#140f0d'},
};
