import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {Look, Expr, Arms} from './Toon';

// "Robes" cast style (Abundance, 7 Dec 2026, from his Rich Young Ruler cast sheet):
// big round head with a bold ink outline, rosy cheeks, angled brows, eye highlights; long ankle robes with
// side shading, belt + knot, hem trim, diagonal mantle; head wraps / veils / circlet; full beards; thin dark
// arms, short legs, brown shoes. Light comes from the upper left: the right side of face and robe is shaded.
// Same footprint and props as Toon (viewBox 300x520, feet at y~476) so every scene can use it unchanged.
export const INK2 = '#1a1418';

export type LookR = Look & {trim?: string; belt?: string; circlet?: boolean; skirt?: string; pants?: string};

const ARMS: Record<Arms, [number, number, number, number]> = {
  down: [100, 80, 150, 150], shrug: [200, -20, 115, 115], wave: [100, -65, 150, 130],
  point: [100, -5, 150, 145], up: [235, -55, 130, 130], hold: [60, 120, 85, 85], open: [150, 30, 140, 140],
};

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.replace('#', ''), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

export const ToonR: React.FC<{
  look: LookR; x: number; y: number; scale?: number; expr?: Expr; arms?: Arms; flip?: boolean;
  seed?: number; talkFrom?: number; talkTo?: number; baby?: boolean; tilt?: number;
}> = ({look, x, y, scale = 1, expr = 'smile', arms = 'down', flip, seed = 0, talkFrom = -1, talkTo = -1, baby, tilt = 0}) => {
  const f = useCurrentFrame();
  const id = `tr${seed}_${(look.tunic + (look.dress ?? '') + (look.skin ?? '')).replace(/[^a-z0-9]/gi, '')}`;
  const talking = expr === 'talk' || (f >= talkFrom && f < talkTo);
  const blink = expr !== 'sleep' && (f + seed * 37) % 96 < 4;
  const bob = Math.sin((f + seed * 20) / 11) * 3;
  const sway = Math.sin((f + seed * 13) / 9);
  const [la, ra, ll, rl] = ARMS[arms];
  const wob = arms === 'wave' ? Math.sin(f / 4) * 18 : arms === 'shrug' ? sway * 6 : sway * 2.5;
  const modern = !!look.hoodie || !!look.pants;
  const robe = look.dress ?? look.tunic;
  const trim = look.trim ?? shade(robe, -0.35);
  const belt = look.belt ?? (look.dress ? shade(robe, -0.4) : '#c8902e');
  const skin = look.skin;
  const sk2 = shade(skin, -0.16);

  const arm = (sx: number, sy: number, ang: number, len: number, side: number) => {
    const a = ((ang + wob * side) * Math.PI) / 180;
    const ex = sx + Math.cos(a) * len, ey = sy + Math.sin(a) * len;
    const mx = (sx + ex) / 2 - Math.sin(a) * 8 * side, my = (sy + ey) / 2 + Math.cos(a) * 8 * side;
    return <g>
      <path d={`M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`} stroke={INK2} strokeWidth={10} fill="none" strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={10} fill={INK2} />
      {look.staff && side === 1 && <path d={`M${ex} ${ey - 80} L${ex + 6} ${ey + 200}`} stroke="#6e4424" strokeWidth={12} strokeLinecap="round" />}
    </g>;
  };

  // body outline: ankle robe (or modern top + trousers)
  const robePath = look.dress
    ? 'M110 196 Q150 186 190 196 Q212 202 214 228 L226 452 Q150 466 74 452 L86 228 Q88 202 110 196 Z'
    : modern ? 'M106 196 Q150 186 194 196 Q214 202 214 228 L214 366 Q150 376 86 366 L86 228 Q86 202 106 196 Z'
      : 'M106 196 Q150 186 194 196 Q214 202 214 228 L218 442 Q150 452 82 442 L86 228 Q86 202 106 196 Z';
  const hemY = look.dress ? 432 : modern ? 350 : 424;

  const mouthY = 162;
  const mouth = () => {
    if (expr === 'sleep') return <path d={`M138 ${mouthY} Q150 ${mouthY + 6} 162 ${mouthY}`} stroke={INK2} strokeWidth={6} fill="none" strokeLinecap="round" />;
    if (expr === 'wow') return <ellipse cx={150} cy={mouthY + 2} rx={12} ry={15} fill={INK2} />;
    if (talking) {
      const h = 5 + 12 * Math.abs(Math.sin((f + seed) * 0.85)) * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.23)));
      return <g><ellipse cx={150} cy={mouthY} rx={15} ry={h} fill={INK2} /><ellipse cx={150} cy={mouthY + h * 0.45} rx={8} ry={Math.max(0, h * 0.35)} fill="#d6505a" /></g>;
    }
    if (expr === 'skeptic') return <path d={`M134 ${mouthY + 3} L166 ${mouthY - 3}`} stroke={INK2} strokeWidth={6} strokeLinecap="round" />;
    const w = expr === 'joy' ? 24 : 16;
    return <path d={`M${150 - w} ${mouthY - 5} Q150 ${mouthY + (expr === 'joy' ? 22 : 12)} ${150 + w} ${mouthY - 5}`} stroke={INK2} strokeWidth={6} fill={expr === 'joy' ? INK2 : 'none'} strokeLinecap="round" />;
  };
  const eyes = () => {
    if (expr === 'sleep' || expr === 'joy') return [120, 180].map((ex) => <path key={ex} d={`M${ex - 13} 120 Q${ex} ${expr === 'joy' ? 106 : 130} ${ex + 13} 120`} stroke={INK2} strokeWidth={6} fill="none" strokeLinecap="round" />);
    const big = expr === 'wow' ? 1.35 : 1;
    return [120, 180].map((ex) => <g key={ex}>
      <ellipse cx={ex} cy={120} rx={9 * big} ry={blink ? 2 : 11 * big} fill={INK2} />
      {!blink && <circle cx={ex + 3} cy={116} r={3 * big} fill="#fff" />}
    </g>);
  };
  const browC = look.brows ?? look.hair ?? look.beard ?? INK2;
  const brows = () => {
    if (expr === 'sleep') return null;
    const d = expr === 'skeptic' ? ['M100 96 L136 104', 'M164 100 L200 88']
      : expr === 'wow' ? ['M102 92 Q118 84 134 90', 'M166 90 Q182 84 198 92']
        : expr === 'joy' ? ['M102 98 Q118 90 134 96', 'M166 96 Q182 90 198 98']
          : expr === 'talk' || talking ? ['M102 100 L134 98', 'M166 98 L198 100'] : ['M102 100 Q118 94 134 98', 'M166 98 Q182 94 198 100'];
    return <g stroke={browC === INK2 ? INK2 : shade(browC, -0.2)} strokeWidth={8} strokeLinecap="round" fill="none">{d.map((p) => <path key={p} d={p} />)}</g>;
  };

  return (
    <svg width={300 * scale} height={520 * scale} viewBox="0 0 300 520" style={{position: 'absolute', left: x, top: y + bob * scale, overflow: 'visible', transform: flip ? 'scaleX(-1)' : ''}}>
      <defs>
        <clipPath id={`${id}_rc`}><path d={robePath} /></clipPath>
        <clipPath id={`${id}_hc`}><circle cx={150} cy={118} r={84} /></clipPath>
        <linearGradient id={`${id}_lg`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="0.62" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.32" /></linearGradient>
      </defs>
      {look.wings && [1, -1].map((s) => (
        <g key={s} transform={`translate(150 300) scale(${s} 1) rotate(${-8 + Math.sin(f / 5) * 9}) translate(-150 -300)`}>
          <path d="M150 270 C60 170 -30 210 10 330 C40 320 60 340 70 380 C100 350 130 330 150 320 Z" fill="#fbf8f0" stroke={INK2} strokeWidth={6} />
        </g>
      ))}
      {/* long hair / head cloth hanging behind the shoulders */}
      {look.longHair && <path d="M70 100 Q58 190 84 236 Q96 250 110 236 L190 236 Q204 250 216 236 Q242 190 230 100 Z" fill={look.longHair} stroke={INK2} strokeWidth={6} strokeLinejoin="round" />}
      {look.headcloth && <path d={look.dress ? 'M58 112 Q52 210 64 262 Q150 280 236 262 Q248 210 242 112 Z' : 'M62 112 Q58 200 70 240 Q150 254 230 240 Q242 200 238 112 Z'} fill={look.headcloth} stroke={INK2} strokeWidth={6} strokeLinejoin="round" />}
      {/* legs + shoes */}
      {!look.dress && <g stroke={INK2} strokeWidth={10} strokeLinecap="round">{modern
        ? <><path d="M126 360 L124 462" stroke={look.pants ?? '#2a3448'} strokeWidth={34} strokeLinecap="butt" /><path d="M174 360 L176 462" stroke={look.pants ?? '#2a3448'} strokeWidth={34} strokeLinecap="butt" /></>
        : <><path d="M132 440 L130 466" /><path d="M168 440 L170 466" /></>}</g>}
      <g fill="#5a3420" stroke={INK2} strokeWidth={4}><ellipse cx={look.dress ? 128 : 122} cy={472} rx={20} ry={10} /><ellipse cx={look.dress ? 172 : 178} cy={472} rx={20} ry={10} /></g>
      {/* robe */}
      <path d={robePath} fill={robe} stroke={INK2} strokeWidth={6} strokeLinejoin="round" />
      <g clipPath={`url(#${id}_rc)`}>
        {look.skirt && <rect x={60} y={330} width={180} height={140} fill={look.skirt} />}
        {!modern && <path d="M150 200 L146 440 M120 330 L112 440 M180 330 L188 440" stroke={shade(robe, -0.18)} strokeWidth={3} opacity={0.6} />}
        {look.toga && <path d="M80 200 L130 190 L236 360 L236 420 Z" fill={look.toga} stroke={INK2} strokeWidth={5} strokeLinejoin="round" />}
        {look.toga && <path d="M108 194 L224 384" stroke={shade(look.toga, 0.25)} strokeWidth={4} opacity={0.7} />}
        <rect x={60} y={hemY} width={180} height={14} fill={trim} />
        {look.trim && <rect x={60} y={hemY + 18} width={180} height={5} fill={trim} />}
        {!modern && <rect x={60} y={318} width={180} height={16} fill={belt} stroke={INK2} strokeWidth={3} />}
        {look.hoodie && <><path d="M128 220 L124 270 M172 220 L176 270" stroke="#f2efe6" strokeWidth={5} strokeLinecap="round" /><rect x={112} y={300} width={76} height={40} rx={8} fill="rgba(0,0,0,0.14)" /></>}
        <rect x={60} y={180} width={180} height={300} fill={`url(#${id}_lg)`} />
      </g>
      {!modern && <g stroke={INK2} strokeWidth={3}><path d="M142 334 L134 372 L146 368 Z" fill={belt} /><path d="M156 334 L164 372 L152 368 Z" fill={belt} /></g>}
      {baby && <g>
        <ellipse cx={150} cy={278} rx={70} ry={36} fill="#f6eedb" stroke={INK2} strokeWidth={6} />
        <circle cx={100} cy={270} r={28} fill={skin} stroke={INK2} strokeWidth={5} />
        <path d="M88 268 Q93 273 98 268 M104 268 Q109 273 114 268" stroke={INK2} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>}
      {arm(92, 214, la, ll, -1)}
      {arm(208, 214, ra, rl, 1)}
      {/* head */}
      <g transform={`rotate(${tilt + sway * 1.2} 150 200)`}>
        <circle cx={150} cy={118} r={84} fill={skin} stroke={INK2} strokeWidth={7} />
        <g clipPath={`url(#${id}_hc)`}>
          <path d="M190 30 Q252 118 190 210 L260 210 L260 30 Z" fill={sk2} opacity={0.75} />
          <ellipse cx={104} cy={146} rx={15} ry={9} fill="#e86a6a" opacity={0.32} />
          <ellipse cx={196} cy={146} rx={15} ry={9} fill="#e86a6a" opacity={0.32} />
        </g>
        {look.beard && (look.shortBeard
          ? <path d="M78 140 Q84 206 150 212 Q216 206 222 140 Q206 176 176 172 Q150 184 124 172 Q94 176 78 140 Z" fill={look.beard} stroke={INK2} strokeWidth={6} strokeLinejoin="round" />
          : <path d="M72 132 Q72 234 150 240 Q228 234 228 132 Q210 176 178 170 Q150 186 122 170 Q90 176 72 132 Z" fill={look.beard} stroke={INK2} strokeWidth={6} strokeLinejoin="round" />)}
        {look.beard && <path d="M128 150 Q150 142 172 150" stroke={shade(look.beard, -0.25)} strokeWidth={7} fill="none" strokeLinecap="round" />}
        {/* hair on top */}
        {look.hair && !look.headcloth && <path d={look.longHair ? 'M66 120 Q62 40 150 32 Q238 40 234 120 Q220 70 186 64 Q150 84 114 64 Q80 70 66 120 Z' : 'M68 112 Q66 36 150 32 Q234 36 232 112 Q214 64 178 70 Q150 56 118 70 Q86 64 68 112 Z'} fill={look.hair} stroke={INK2} strokeWidth={6} strokeLinejoin="round" />}
        {look.hoodie && <path d="M64 120 Q56 30 150 28 Q244 30 236 120 Q238 70 150 60 Q62 70 64 120 Z" fill={look.tunic} stroke={INK2} strokeWidth={6} />}
        {look.headcloth && <>
          <path d="M60 128 Q54 26 150 22 Q246 26 240 128 Q226 84 150 80 Q74 84 60 128 Z" fill={look.headcloth} stroke={INK2} strokeWidth={6} strokeLinejoin="round" />
          <path d="M66 96 Q150 64 234 96" stroke={look.band ?? shade(look.headcloth, -0.35)} strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d="M70 120 Q64 60 150 52" stroke={shade(look.headcloth, 0.3)} strokeWidth={5} fill="none" opacity={0.7} />
        </>}
        {eyes()}
        {brows()}
        {mouth()}
        {look.circlet && <g>
          <path d="M70 84 Q150 56 230 84" stroke="#e8b830" strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d="M70 84 Q150 56 230 84" stroke={INK2} strokeWidth={2} fill="none" />
          <path d="M150 58 L140 70 L150 80 L160 70 Z" fill="#c8282a" stroke={INK2} strokeWidth={3} />
        </g>}
        {look.crown && <g>
          <path d="M96 52 L96 8 L120 32 L150 -4 L180 32 L204 8 L204 52 Z" fill="#f2c03c" stroke={INK2} strokeWidth={6} strokeLinejoin="round" />
          {[96, 150, 204].map((cx, i) => <circle key={i} cx={cx} cy={i === 1 ? -4 : 8} r={8} fill="#d63a30" stroke={INK2} strokeWidth={4} />)}
        </g>}
      </g>
    </svg>
  );
};
