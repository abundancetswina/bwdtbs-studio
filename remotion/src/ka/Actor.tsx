import React from 'react';
import {LightP, LIGHTS, mix} from './Light';

// KA character engine (7 Dec 2026). A stylised 2D cartoon actor drawn inside the 3D-ish world SVG:
// articulated arms (shoulder/elbow/hand) and legs (hip/knee/foot) by forward kinematics, automatic ground
// contact, run/walk cycles, kneel and sit, robe hem that follows the knees and sways, eyes with gaze and
// eyelids, brows and mouth shapes driven by blendable emotions, directional key/shadow/rim lighting from the
// shot's light preset, contact + cast shadows. Origin = point between the feet on the ground.

export type Cast = {
  skin: string; robe: string; under?: string; trim?: string; belt?: string; mantle?: string;
  hair?: string; hairStyle?: 'short' | 'long' | 'curly' | 'none'; beard?: string; beardStyle?: 'short' | 'full' | 'long';
  wrap?: string; band?: string; veil?: string; circlet?: boolean; brow?: string;
  hW?: number; hH?: number; jaw?: number; h?: number; w?: number; child?: boolean; nose?: number;
  belly?: number; flare?: number; stoop?: number; sleeve?: number;
};

export const KCAST: Record<string, Cast> = {
  // Jesus keeps the series outfit: cream robe, blue sash, long brown hair and beard
  jesus: {skin: '#a8744e', robe: '#efe6d2', mantle: '#3f6aa0', belt: '#b89a5a', hair: '#3a2416', hairStyle: 'long', beard: '#3a2416', beardStyle: 'full', hW: 64, hH: 74, jaw: 0.45, h: 1.04, nose: 1},
  ruler: {skin: '#c08a60', robe: '#8a1c2c', trim: '#e0b030', belt: '#e0b030', under: '#6a1422', hair: '#1e140e', hairStyle: 'short', circlet: true, hW: 62, hH: 68, jaw: 0.25, h: 1.05, w: 0.9, nose: 0.8, flare: 0.1},
  peter: {skin: '#a06c46', robe: '#c8582a', under: '#6a4a30', belt: '#8a6a3a', wrap: '#c8a060', band: '#8a6a3a', beard: '#8a8a90', beardStyle: 'full', brow: '#6a6a70', hW: 72, hH: 64, jaw: 0.85, h: 0.97, w: 1.18, nose: 1.3, belly: 1, sleeve: 1},
  james: {skin: '#b07a50', robe: '#2e7a78', mantle: '#e8dcc0', belt: '#8a6a3a', wrap: '#efe3c8', band: '#2e7a78', beard: '#1a120e', beardStyle: 'full', hW: 60, hH: 74, jaw: 0.6, h: 1.06, w: 0.98, nose: 1.1, sleeve: 0.6},
  john: {skin: '#c08a5e', robe: '#e8dcc0', under: '#d0582a', belt: '#8a4a1a', hair: '#4a2a18', hairStyle: 'curly', hW: 60, hH: 66, jaw: 0.1, h: 0.95, w: 0.92, nose: 0.7},
  mother: {skin: '#9a6a44', robe: '#d89a20', belt: '#8a4a1a', veil: '#2e8a80', hW: 58, hH: 66, jaw: 0.1, h: 0.93, w: 0.94, nose: 0.8, flare: 0.6, sleeve: 0.8},
  child: {skin: '#8a5a3c', robe: '#efe3c8', under: '#c0532e', belt: '#c0532e', hair: '#1e140e', hairStyle: 'curly', hW: 62, hH: 60, jaw: 0, h: 0.62, w: 0.8, child: true, nose: 0.5},
  elder: {skin: '#c99067', robe: '#e8dcc0', under: '#3f6aa0', belt: '#3f6aa0', wrap: '#f4ecd8', band: '#3f6aa0', beard: '#ecebf2', beardStyle: 'long', brow: '#ecebf2', hW: 60, hH: 76, jaw: 0.5, h: 0.95, w: 0.92, nose: 1.4, stoop: 7, sleeve: 1},
  villager: {skin: '#8a5a3c', robe: '#7a6a4a', belt: '#4a3a2a', wrap: '#d8cca8', band: '#7a3a2a', beard: '#2a1a10', beardStyle: 'short', hW: 64, hH: 66, jaw: 0.6, nose: 1.1},
  villwoman: {skin: '#b07a50', robe: '#6a4a7a', belt: '#c8a050', veil: '#e8dcc0', hW: 58, hH: 66, jaw: 0.1, h: 0.93, nose: 0.8},
};

export type Emo = 'neutral' | 'compassion' | 'joy' | 'sad' | 'surprised' | 'confident' | 'anxious' | 'stern' | 'love';
export type EP = {bi: number; bo: number; lid: number; low: number; mouth: string; gx: number; gy: number; smile: number};
// bi/bo = inner/outer brow raise (px, + = up); lid = upper lid closed 0..1; low = lower lid (squint) 0..1
export const EMO: Record<Emo, EP> = {
  neutral: {bi: 0, bo: 0, lid: 0.06, low: 0, mouth: 'flat', gx: 0, gy: 0, smile: 0},
  compassion: {bi: 8, bo: -1, lid: 0.12, low: 0.22, mouth: 'soft', gx: 0, gy: 0.1, smile: 0.55},
  love: {bi: 9, bo: -3, lid: 0.12, low: 0.32, mouth: 'soft', gx: 0, gy: 0, smile: 0.7},
  joy: {bi: 4, bo: 4, lid: 0.1, low: 0.55, mouth: 'grin', gx: 0, gy: 0, smile: 1},
  sad: {bi: 10, bo: -6, lid: 0.32, low: 0, mouth: 'frown', gx: 0, gy: 0.5, smile: -0.8},
  surprised: {bi: 10, bo: 10, lid: 0, low: 0, mouth: 'o', gx: 0, gy: 0, smile: 0},
  confident: {bi: -3, bo: 4, lid: 0.22, low: 0.15, mouth: 'smirk', gx: 0, gy: 0, smile: 0.6},
  anxious: {bi: 8, bo: -2, lid: 0.05, low: 0, mouth: 'tight', gx: 0.4, gy: 0, smile: -0.3},
  stern: {bi: -6, bo: 2, lid: 0.2, low: 0.1, mouth: 'flat', gx: 0, gy: 0, smile: -0.2},
};

export type Pose = 'stand' | 'walk' | 'run' | 'kneel' | 'sit';
export type ArmP = 'down' | 'open' | 'point' | 'pray' | 'heart' | 'reach' | 'wave' | 'bless' | 'swing';

const R = Math.PI / 180;
const fk = (x: number, y: number, a: number, L: number) => [x + Math.sin(a * R) * L, y + Math.cos(a * R) * L];
const INK = '#1c1418';

export const Actor: React.FC<{
  who: string; x: number; y: number; s?: number; f: number; pose?: Pose; pose2?: Pose; poseT?: number; phase?: number; arms?: ArmP;
  emo?: Emo; emo2?: Emo; mixT?: number; talk?: boolean; gaze?: [number, number]; face?: 1 | -1;
  light?: LightP; wind?: number; id?: string; lean?: number; blink?: boolean; headTilt?: number; prop?: 'staff' | 'jar' | 'none';
}> = ({who, x, y, s = 1, f, pose = 'stand', pose2, poseT = 0, phase, arms = 'down', emo = 'neutral', emo2, mixT = 0, talk, gaze, face = 1,
  light = LIGHTS.day, wind = 1, id: idIn, lean: leanIn = 0, blink = true, headTilt = 0, prop = 'none'}) => {
  const c = KCAST[who];
  const id = (idIn ?? `${who}${Math.round(x)}`).replace(/[^a-z0-9]/gi, '');
  const H = c.h ?? 1, W = c.w ?? 1;
  const L1 = 92 * H, L2 = 88 * H, A1 = 74 * H, A2 = 70 * H;
  const t = phase ?? f;

  // ---------- body pose by forward kinematics ----------
  const poseLegs = (P: Pose): {legs: [number, number][]; lean: number; bounce: number} => {
    if (P === 'walk') { const p = t * 0.19; return {legs: [[24 * Math.sin(p), Math.max(0, 40 * Math.sin(p - 1.2))], [-24 * Math.sin(p), Math.max(0, 40 * Math.sin(p + Math.PI - 1.2))]], lean: 3, bounce: Math.abs(Math.sin(p)) * 6}; }
    if (P === 'run') { const p = t * 0.32; return {legs: [[48 * Math.sin(p) + 8, 20 + Math.max(0, 85 * Math.sin(p - 1.4))], [-48 * Math.sin(p) + 8, 20 + Math.max(0, 85 * Math.sin(p + Math.PI - 1.4))]], lean: 17, bounce: Math.abs(Math.sin(p)) * 16}; }
    if (P === 'kneel') return {legs: [[-6, 92], [82, 84]], lean: 4, bounce: 0};
    if (P === 'sit') return {legs: [[86, 88], [80, 84]], lean: 0, bounce: 0};
    return {legs: [[-3, 0], [3, 0]], lean: 0, bounce: 0};
  };
  const PA = poseLegs(pose), PB = poseLegs(pose2 ?? pose), pt = pose2 ? poseT : 0;
  let legs: [number, number][] = PA.legs.map((lg, i) => [lg[0] + (PB.legs[i][0] - lg[0]) * pt, lg[1] + (PB.legs[i][1] - lg[1]) * pt]) as [number, number][];
  let lean = leanIn + (c.stoop ?? 0) + PA.lean + (PB.lean - PA.lean) * pt;
  const bounce = PA.bounce * (1 - pt) + PB.bounce * pt;
  const sway = Math.sin(f / 30) * 1.2;
  const fl = face; // limbs mirror for facing left
  legs = legs.map(([a, k]) => [a * fl, k * fl]) as [number, number][];
  // leg end points relative to hip (0,0)
  const legPts = legs.map(([a, k]) => { const kn = fk(0, 0, a, L1); const ft = fk(kn[0], kn[1], a - k, L2); return {kn, ft}; });
  const lowest = Math.max(...legPts.map((p) => Math.max(p.ft[1] + 8, p.kn[1] + 10)));
  const hipY = -lowest - bounce * 0.3;
  const hipW = 24 * W;
  const hips = [[-hipW * 0.6, hipY], [hipW * 0.6, hipY]];
  const knees = legPts.map((p, i) => [hips[i][0] + p.kn[0], hipY + p.kn[1]]);
  const feet = legPts.map((p, i) => [hips[i][0] + p.ft[0], hipY + p.ft[1]]);
  // upper body (rotated by lean around hip)
  const torso = 150 * H, shW = 50 * W;
  const ly = hipY - torso;

  // ---------- arms ----------
  const ph = t * (pose === 'run' ? 0.32 : 0.19);
  const AP: Record<ArmP, [[number, number], [number, number]]> = { // [shoulder angle, elbow bend] for L and R arm (screen; + = toward +x)
    down: [[-17, -8], [17, 8]], open: [[-72, -14], [72, 14]], point: [[-17, -8], [84, 4]], pray: [[24, 108], [-24, -108]],
    heart: [[-17, -8], [-26, -118]], reach: [[44, 10], [70, 8]], wave: [[-17, -8], [150 + Math.sin(f / 4) * 14, 30]], bless: [[-17, -8], [62, 70]],
    swing: [[-22 * Math.sin(ph) * (pose === 'run' ? 2 : 1), (pose === 'run' ? 90 : 14)], [22 * Math.sin(ph) * (pose === 'run' ? 2 : 1), (pose === 'run' ? 90 : 14)]],
  };
  const moving = (pose === 'walk' || pose === 'run') && pt < 0.5;
  const armP = moving && arms === 'down' ? AP.swing : AP[arms];
  const shoulders = [[-shW, ly + 22], [shW, ly + 22]];
  const armPts = armP.map(([a, e], i) => {
    const aa = a * fl + (i === 0 ? -1 : 1) * Math.sin(f / 26 + i) * 1.5 * wind;
    const el = fk(shoulders[i][0], shoulders[i][1], aa, A1); const hd = fk(el[0], el[1], aa + e * fl, A2);
    return {el, hd};
  });

  // ---------- emotion blend ----------
  const E0 = EMO[emo], E1 = EMO[emo2 ?? emo];
  const m = (k: keyof EP) => (E0[k] as number) + (((E1[k] as number) - (E0[k] as number)) * mixT);
  const bi = m('bi'), bo = m('bo'), low = m('low'), smile = m('smile');
  const blinkNow = blink && ((f + (id.length * 17)) % 110) < 4;
  const lid = blinkNow ? 1 : m('lid');
  const mouthKind = mixT > 0.5 ? E1.mouth : E0.mouth;
  const gx = (gaze?.[0] ?? m('gx') * fl) , gy = gaze?.[1] ?? m('gy');

  // ---------- lighting ----------
  const L = light, lx = L.lx, lyv = L.ly;
  const g1 = [50 + lx * 50, 50 + lyv * 50], g2 = [50 - lx * 50, 50 - lyv * 50];
  const lg = (gid: string, base: string) => <linearGradient id={gid} x1={`${g1[0]}%`} y1={`${g1[1]}%`} x2={`${g2[0]}%`} y2={`${g2[1]}%`}>
    <stop offset="0" stopColor={mix(base, L.key, L.keyK)} /><stop offset="0.5" stopColor={base} /><stop offset="1" stopColor={mix(base, L.amb, L.shadeK)} /></linearGradient>;
  const rimG = (gid: string) => <linearGradient id={gid} x1={`${g1[0]}%`} y1={`${g1[1]}%`} x2={`${g2[0]}%`} y2={`${g2[1]}%`}>
    <stop offset="0" stopColor={L.rim} stopOpacity={0.95} /><stop offset="0.35" stopColor={L.rim} stopOpacity={0} /></linearGradient>;

  // ---------- robe (shoulders -> knees -> hem that follows the shins, with wind sway) ----------
  const curP = pt > 0.5 ? pose2 : pose;
  const robeLen = curP === 'kneel' ? 0.5 : curP === 'sit' ? 0.9 : curP === 'run' ? 0.32 : 0.86;
  const pad = (curP === 'run' ? 16 : 26) * W + (c.flare ?? 0) * 40;
  const hem = feet.map((ft, i) => { const kn = knees[i]; const tt = robeLen; return [kn[0] + (ft[0] - kn[0]) * tt, Math.min(-6, kn[1] + (ft[1] - kn[1]) * tt)]; });
  const sw = (k: number) => Math.sin(f / 9 + k) * 4 * wind;
  const minX = Math.min(hem[0][0], hem[1][0], knees[0][0], knees[1][0]) - pad;
  const maxX = Math.max(hem[0][0], hem[1][0], knees[0][0], knees[1][0]) + pad;
  const hemY = Math.max(hem[0][1], hem[1][1]);
  const la = (lean * fl + sway * 0.3) * R;
  const rp = (px: number, py: number) => { const dy = py - hipY; return `${px * Math.cos(la) - dy * Math.sin(la)} ${hipY + px * Math.sin(la) + dy * Math.cos(la)}`; };
  const bodyPath = [
    `M${rp(-shW - 6, ly + 30)}`, `Q${rp(-shW, ly - 2)} ${rp(-shW * 0.4, ly)}`, `L${rp(shW * 0.4, ly)}`, `Q${rp(shW, ly - 2)} ${rp(shW + 6, ly + 30)}`,
    `Q${rp(shW + 8 + (c.belly ?? 0) * 26, (ly + hipY) / 2 + 20)} ${shW + 4 + (c.belly ?? 0) * 12} ${hipY}`,
    `Q${maxX + 4} ${(hipY + hemY) / 2} ${maxX + sw(1)} ${hemY}`,
    `Q${(minX + maxX) / 2} ${hemY + 10 + sw(2)} ${minX + sw(3)} ${hemY}`,
    `Q${minX - 4} ${(hipY + hemY) / 2} ${-shW - 4 - (c.belly ?? 0) * 12} ${hipY}`, `Q${rp(-shW - 8 - (c.belly ?? 0) * 26, (ly + hipY) / 2 + 20)} ${rp(-shW - 6, ly + 30)}`, 'Z'].join(' ');

  const limb = (a: number[], b: number[], cc: number[] | null, w1: number, col: string, key: string) => (
    <path key={key} d={cc ? `M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${cc[0]} ${cc[1]}` : `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={col} strokeWidth={w1} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  const legDraw = (i: number) => {
    const hp = hips[i], kn = knees[i], ft = feet[i];
    const shinCol = mix(c.skin, L.amb, i === 0 ? 0.25 : 0.08);
    const dirx = Math.sign(ft[0] - kn[0] || fl);
    return <g key={`leg${i}`}>
      {limb(hp, kn, ft, 26 * W, INK, 'lo')}{limb(hp, kn, ft, 18 * W, shinCol, 'lc')}
      <path d={`M${ft[0] - 16 * fl} ${ft[1] + 4} Q${ft[0] - 16 * fl} ${ft[1] - 12} ${ft[0] + 6 * fl} ${ft[1] - 8} L${ft[0] + 26 * fl + dirx} ${ft[1] - 2} Q${ft[0] + 30 * fl} ${ft[1] + 6} ${ft[0] + 18 * fl} ${ft[1] + 7} Z`} fill="#5a3420" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>;
  };
  const armDraw = (i: number, back: boolean) => {
    const sh = shoulders[i], {el, hd} = armPts[i];
    const sleeve = mix(c.mantle && i === 1 ? c.robe : c.robe, L.amb, back ? 0.3 : 0);
    const skin = mix(c.skin, L.amb, back ? 0.3 : 0.05);
    const mid = [el[0] + (hd[0] - el[0]) * 0.45, el[1] + (hd[1] - el[1]) * 0.45];
    return <g key={`arm${i}`}>
      {limb(sh, el, hd, 28 * W, INK, 'o')}
      {limb(el, mid, null, 22 * W, skin, 's1')}{limb(mid, hd, null, 20 * W, skin, 's2')}
      {limb(sh, el, mid, (22 + (c.sleeve ?? 0) * 8) * W, sleeve, 'sl')}
      <path d={`M${mid[0]} ${mid[1]} L${mid[0]} ${mid[1]}`} stroke={mix(sleeve, INK, 0.3)} strokeWidth={24 * W} strokeLinecap="round" opacity={0.25} />
      <ellipse cx={hd[0]} cy={hd[1]} rx={13 * W} ry={15 * W} fill={skin} stroke={INK} strokeWidth={4} />
      <ellipse cx={hd[0] + (i === 0 ? 9 : -9)} cy={hd[1] - 6} rx={5 * W} ry={8 * W} fill={skin} stroke={INK} strokeWidth={3} transform={`rotate(${i === 0 ? -30 : 30} ${hd[0]} ${hd[1]})`} />
    </g>;
  };

  // ---------- head ----------
  const hW = (c.hW ?? 64) * (c.child ? 1.05 : 1), hHh = (c.hH ?? 70) * (c.child ? 1 : 1);
  const jaw = c.jaw ?? 0.3;
  const headY = ly - hHh * 0.86;
  const headPath = `M0 ${-hHh} C${hW * 0.62} ${-hHh} ${hW} ${-hHh * 0.55} ${hW} ${-hHh * 0.05} C${hW} ${hHh * 0.45} ${hW * (0.45 + jaw * 0.35)} ${hHh} 0 ${hHh} C${-hW * (0.45 + jaw * 0.35)} ${hHh} ${-hW} ${hHh * 0.45} ${-hW} ${-hHh * 0.05} C${-hW} ${-hHh * 0.55} ${-hW * 0.62} ${-hHh} 0 ${-hHh} Z`;
  const turn = 0.12 * fl; // slight 3/4 turn toward facing direction
  const fx = (v: number) => v + turn * hW;
  const eyeY = -hHh * 0.02, eyeDX = hW * 0.36, eR = hW * 0.17;
  const browC = c.brow ?? c.hair ?? c.beard ?? '#2a1a10';
  const talkO = talk ? (0.35 + 0.65 * Math.abs(Math.sin(f * 0.9)) * (0.5 + 0.5 * Math.abs(Math.sin(f * 0.27)))) : 0;
  const mY = hHh * 0.56;
  const mouth = () => {
    const w = hW * 0.26;
    if (talk) return <g><ellipse cx={fx(0)} cy={mY} rx={w * (0.8 + smile * 0.1)} ry={3 + 12 * talkO} fill="#3a1418" stroke={INK} strokeWidth={4} /><ellipse cx={fx(0)} cy={mY + 4 + 5 * talkO} rx={w * 0.45} ry={2 + 4 * talkO} fill="#c8505a" /></g>;
    if (mouthKind === 'o') return <ellipse cx={fx(0)} cy={mY + 2} rx={w * 0.45} ry={w * 0.6} fill="#3a1418" stroke={INK} strokeWidth={4} />;
    if (mouthKind === 'grin') return <path d={`M${fx(-w)} ${mY - 4} Q${fx(0)} ${mY + w * 1.1} ${fx(w)} ${mY - 4} Z`} fill="#3a1418" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
    if (mouthKind === 'smirk') return <path d={`M${fx(-w * 0.8)} ${mY + 2} Q${fx(0)} ${mY + 8} ${fx(w)} ${mY - 6}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    if (mouthKind === 'tight') return <path d={`M${fx(-w * 0.6)} ${mY + 3} Q${fx(-w * 0.2)} ${mY - 2} ${fx(0)} ${mY + 2} Q${fx(w * 0.3)} ${mY - 1} ${fx(w * 0.6)} ${mY + 3}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    if (mouthKind === 'soft') return <path d={`M${fx(-w * 0.85)} ${mY - 3} Q${fx(0)} ${mY + 4 + smile * 12} ${fx(w * 0.85)} ${mY - 3} Q${fx(0)} ${mY + 2 + smile * 5} ${fx(-w * 0.85)} ${mY - 3} Z`} fill="#5a2a24" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
    const curve = smile * 12;
    return <path d={`M${fx(-w)} ${mY - curve * 0.3} Q${fx(0)} ${mY + curve} ${fx(w)} ${mY - curve * 0.3}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
  };
  const eye = (side: number) => {
    const ex = fx(side * eyeDX), ey = eyeY;
    const lidY = ey - eR * 1.15 + lid * eR * 2.2;
    const lowY = ey + eR * 1.15 - low * eR * 1.1;
    const cid = `${id}e${side}`;
    return <g key={side}>
      <defs><clipPath id={cid}><ellipse cx={ex} cy={ey} rx={eR * 0.95} ry={eR * 1.15} /></clipPath></defs>
      <ellipse cx={ex} cy={ey} rx={eR * 0.95} ry={eR * 1.15} fill="#fbf7f0" />
      <g clipPath={`url(#${cid})`}>
        <circle cx={ex + gx * eR * 0.45} cy={ey + gy * eR * 0.4 + 2} r={eR * 0.66} fill="#2a1a12" />
        <circle cx={ex + gx * eR * 0.45 + eR * 0.22} cy={ey + gy * eR * 0.4 - eR * 0.2} r={eR * 0.2} fill="#fff" />
        <rect x={ex - eR * 1.2} y={ey - eR * 2} width={eR * 2.4} height={Math.max(0, lidY - (ey - eR * 2))} fill={mix(c.skin, L.amb, 0.12)} />
        <rect x={ex - eR * 1.2} y={lowY} width={eR * 2.4} height={eR * 2} fill={mix(c.skin, L.amb, 0.05)} />
      </g>
      <path d={`M${ex - eR * 1.05} ${Math.min(lidY, ey + eR * 0.9)} Q${ex} ${Math.min(lidY, ey + eR) - eR * 0.35} ${ex + eR * 1.05} ${Math.min(lidY, ey + eR * 0.9)}`} stroke={INK} strokeWidth={lid > 0.2 ? 5 : 3.5} fill="none" strokeLinecap="round" />
    </g>;
  };
  const brow = (side: number) => {
    const ex = fx(side * eyeDX), by = eyeY - eR * 1.75;
    const inner = [ex - side * eR * 1.0, by - bi], outer = [ex + side * eR * 1.1, by - bo + 2];
    return <path key={`b${side}`} d={`M${inner[0]} ${inner[1]} Q${ex} ${Math.min(inner[1], outer[1]) - 5} ${outer[0]} ${outer[1]}`} stroke={mix(browC, INK, 0.25)} strokeWidth={hW * 0.13} fill="none" strokeLinecap="round" />;
  };
  const hairSw = Math.sin(f / 14) * 3 * wind;

  const head = <g transform={`translate(${Math.sin(lean * R) * 0} ${headY}) rotate(${headTilt + sway * 0.6})`}>
    <defs>
      <clipPath id={`${id}hc`}><path d={headPath} /></clipPath>
      {lg(`${id}hg`, c.skin)}{rimG(`${id}hr`)}
    </defs>
    {/* behind head: long hair / veil / wrap tails */}
    {c.hairStyle === 'long' && <path d={`M${-hW * 1.02} ${-hHh * 0.2} Q${-hW * 1.15 + hairSw} ${hHh * 1.1} ${-hW * 0.55 + hairSw} ${hHh * 1.45} L${hW * 0.55 + hairSw} ${hHh * 1.45} Q${hW * 1.15 + hairSw} ${hHh * 1.1} ${hW * 1.02} ${-hHh * 0.2} Z`} fill={mix(c.hair!, L.amb, 0.15)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
    {(c.veil || c.wrap) && <path d={`M${-hW * 1.12} ${-hHh * 0.3} Q${-hW * 1.3 + hairSw} ${hHh * 1.2} ${-hW * 1.05 + hairSw} ${hHh * (c.veil ? 2.1 : 1.6)} L${hW * 1.05 + hairSw} ${hHh * (c.veil ? 2.1 : 1.6)} Q${hW * 1.3 + hairSw} ${hHh * 1.2} ${hW * 1.12} ${-hHh * 0.3} Z`} fill={mix(c.veil ?? c.wrap!, L.amb, 0.2)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
    {/* face */}
    <path d={headPath} fill={`url(#${id}hg)`} stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id}hc)`}>
      <path d={`M${-lx * hW * 0.25} ${-hHh * 1.2} Q${-lx * hW * 1.25} 0 ${-lx * hW * 0.2} ${hHh * 1.2} L${-lx * hW * 2} ${hHh * 1.2} L${-lx * hW * 2} ${-hHh * 1.2} Z`} fill={L.amb} opacity={L.shadeK * 0.55} />
      <ellipse cx={fx(-hW * 0.5)} cy={hHh * 0.32} rx={hW * 0.2} ry={hHh * 0.1} fill="#e2605a" opacity={0.26} />
      <ellipse cx={fx(hW * 0.5)} cy={hHh * 0.32} rx={hW * 0.2} ry={hHh * 0.1} fill="#e2605a" opacity={0.26} />
    </g>
    <path d={headPath} fill="none" stroke={`url(#${id}hr)`} strokeWidth={5} transform="scale(0.94)" />
    {/* ears */}
    {!c.veil && !c.wrap && c.hairStyle !== 'long' && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * hW * 0.98} cy={hHh * 0.08} rx={hW * 0.13} ry={hHh * 0.2} fill={mix(c.skin, L.amb, sd * lx > 0 ? 0 : 0.25)} stroke={INK} strokeWidth={4} />)}
    {/* nose */}
    <path d={`M${fx(hW * 0.02)} ${hHh * 0.12} q${hW * 0.1 * (c.nose ?? 1) * fl} ${hHh * 0.12} ${-hW * 0.04 * fl} ${hHh * 0.2 * (c.nose ?? 1) * 0.8}`} stroke={mix(c.skin, INK, 0.45)} strokeWidth={4} fill="none" strokeLinecap="round" />
    {/* beard */}
    {c.beard && <g>
      <path d={c.beardStyle === 'short'
        ? `M${-hW * 0.92} ${hHh * 0.15} Q${-hW * 0.75} ${hHh * 1.15} 0 ${hHh * 1.15} Q${hW * 0.75} ${hHh * 1.15} ${hW * 0.92} ${hHh * 0.15} Q${hW * 0.6} ${hHh * 0.62} ${fx(0)} ${hHh * 0.38} Q${-hW * 0.6} ${hHh * 0.62} ${-hW * 0.92} ${hHh * 0.15} Z`
        : `M${-hW * 0.97} ${hHh * 0.22} Q${-hW * 0.95} ${hHh * (c.beardStyle === 'long' ? 1.9 : 1.4)} ${hairSw * 0.5} ${hHh * (c.beardStyle === 'long' ? 2.0 : 1.45)} Q${hW * 0.95} ${hHh * (c.beardStyle === 'long' ? 1.9 : 1.4)} ${hW * 0.97} ${hHh * 0.22} Q${hW * 0.78} ${hHh * 0.5} ${hW * 0.5} ${hHh * 0.52} Q${hW * 0.3} ${hHh * 0.74} ${fx(0)} ${hHh * 0.74} Q${-hW * 0.3} ${hHh * 0.74} ${-hW * 0.5} ${hHh * 0.52} Q${-hW * 0.78} ${hHh * 0.5} ${-hW * 0.97} ${hHh * 0.22} Z`}
        fill={c.beard} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${fx(-hW * 0.36)} ${hHh * 0.5} Q${fx(-hW * 0.15)} ${hHh * 0.36} ${fx(0)} ${hHh * 0.44} Q${fx(hW * 0.15)} ${hHh * 0.36} ${fx(hW * 0.36)} ${hHh * 0.5} Q${fx(0)} ${hHh * 0.46} ${fx(-hW * 0.36)} ${hHh * 0.5} Z`} fill={c.beard} stroke={INK} strokeWidth={3} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${(k - 1) * hW * 0.35} ${hHh * 0.85} q${hairSw * 0.3} ${hHh * 0.3} 0 ${hHh * 0.5}`} stroke={mix(c.beard, INK, 0.25)} strokeWidth={3} fill="none" opacity={0.6} />)}
    </g>}
    {mouth()}
    {eye(-1)}{eye(1)}
    {brow(-1)}{brow(1)}
    {/* hair on top */}
    {c.hairStyle && c.hairStyle !== 'none' && !c.wrap && !c.veil && <path d={
      c.hairStyle === 'curly' ? `M${-hW * 1.02} ${-hHh * 0.1} ${Array.from({length: 7}).map((_, k) => { const a = Math.PI + (k + 1) * Math.PI / 8; return `Q${Math.cos(a - 0.2) * hW * 1.25} ${Math.sin(a - 0.2) * hHh * 1.2} ${Math.cos(a) * hW * 1.05} ${Math.sin(a) * hHh * 1.05}`; }).join(' ')} Q${hW * 0.6} ${-hHh * 0.55} 0 ${-hHh * 0.6} Q${-hW * 0.6} ${-hHh * 0.55} ${-hW * 1.02} ${-hHh * 0.1} Z`
        : c.hairStyle === 'long' ? `M${-hW * 1.04} ${hHh * 0.1} Q${-hW * 1.1} ${-hHh * 1.15} 0 ${-hHh * 1.08} Q${hW * 1.1} ${-hHh * 1.15} ${hW * 1.04} ${hHh * 0.1} Q${hW * 0.85} ${-hHh * 0.55} ${hW * 0.1} ${-hHh * 0.62} Q${-hW * 0.4} ${-hHh * 0.5} ${-hW * 1.04} ${hHh * 0.1} Z`
          : `M${-hW * 1.0} ${-hHh * 0.05} Q${-hW * 1.05} ${-hHh * 1.12} 0 ${-hHh * 1.08} Q${hW * 1.05} ${-hHh * 1.12} ${hW * 1.0} ${-hHh * 0.05} Q${hW * 0.8} ${-hHh * 0.55} ${hW * 0.3} ${-hHh * 0.6} Q${-hW * 0.2} ${-hHh * 0.45} ${-hW * 0.55} ${-hHh * 0.62} Q${-hW * 0.85} ${-hHh * 0.5} ${-hW * 1.0} ${-hHh * 0.05} Z`}
      fill={mix(c.hair!, L.key, 0.08)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
    {c.hair && c.hairStyle !== 'none' && !c.wrap && !c.veil && <path d={`M${lx * hW * 0.7} ${-hHh * 0.98} Q${lx * hW * 0.2} ${-hHh * 0.9} ${lx * hW * 0.05} ${-hHh * 0.72}`} stroke={mix(c.hair, '#ffffff', 0.35)} strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />}
    {/* head wrap / veil front */}
    {(c.wrap || c.veil) && <>
      <path d={`M${-hW * 1.16} ${hHh * 0.35} Q${-hW * 1.28} ${-hHh * 1.25} 0 ${-hHh * 1.22} Q${hW * 1.28} ${-hHh * 1.25} ${hW * 1.16} ${hHh * 0.35} Q${hW * 1.02} ${-hHh * 0.42} 0 ${-hHh * 0.5} Q${-hW * 1.02} ${-hHh * 0.42} ${-hW * 1.16} ${hHh * 0.35} Z`} fill={`url(#${id}wg)`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <defs>{lg(`${id}wg`, c.veil ?? c.wrap!)}</defs>
      {c.band && <path d={`M${-hW * 1.02} ${-hHh * 0.4} Q0 ${-hHh * 0.72} ${hW * 1.02} ${-hHh * 0.4}`} stroke={c.band} strokeWidth={hHh * 0.16} fill="none" strokeLinecap="round" />}
      {[-0.5, 0.2, 0.7].map((k) => <path key={k} d={`M${k * hW} ${-hHh * 1.1} Q${k * hW * 1.3} ${-hHh * 0.2} ${k * hW * 1.5} ${hHh * 0.3}`} stroke={mix(c.veil ?? c.wrap!, INK, 0.2)} strokeWidth={3} fill="none" opacity={0.5} />)}
    </>}
    {c.circlet && <g>
      <path d={`M${-hW * 0.98} ${-hHh * 0.42} Q0 ${-hHh * 0.74} ${hW * 0.98} ${-hHh * 0.42}`} stroke="#e8b830" strokeWidth={hHh * 0.13} fill="none" strokeLinecap="round" />
      <path d={`M${-hW * 0.98} ${-hHh * 0.42} Q0 ${-hHh * 0.74} ${hW * 0.98} ${-hHh * 0.42}`} stroke="#fff2b0" strokeWidth={2} fill="none" opacity={0.8} transform="translate(0 -4)" />
      <path d={`M0 ${-hHh * 0.78} l-9 11 l9 11 l9 -11 Z`} fill="#c8202a" stroke={INK} strokeWidth={3} />
    </g>}
  </g>;

  // ---------- shadows ----------
  const shLen = L.shadow.len * 420 * H;
  const shX = -lx * shLen * 0.5;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>{lg(`${id}rg`, c.robe)}{rimG(`${id}rr`)}{c.mantle && lg(`${id}mg`, c.mantle)}</defs>
    {/* cast shadow on the ground, opposite the light */}
    <ellipse cx={shX} cy={6} rx={Math.abs(shX) + 70 * W} ry={26 * W} fill={L.shadow.c} opacity={L.shadow.o * 0.7} style={{filter: 'blur(7px)'}} />
    <ellipse cx={0} cy={4} rx={70 * W} ry={14 * W} fill={L.shadow.c} opacity={L.shadow.o + 0.15} style={{filter: 'blur(4px)'}} />
    <g transform={`translate(0 ${-bounce})`}>
      <g transform={`rotate(${lean * fl + sway * 0.3} 0 ${hipY})`}>{armDraw(fl === 1 ? 0 : 1, true)}</g>
      {legDraw(fl === 1 ? 0 : 1)}
      {legDraw(fl === 1 ? 1 : 0)}
      {/* robe */}
      <path d={bodyPath} fill={`url(#${id}rg)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <g>
        <defs><clipPath id={`${id}bc`}><path d={bodyPath} /></clipPath></defs>
        <g clipPath={`url(#${id}bc)`}>
          {c.under && <rect x={-200} y={hipY + 6} width={400} height={400} fill={mix(c.under, L.amb, 0.1)} />}
          {[-0.5, 0, 0.5].map((k) => <path key={k} d={`M${k * shW * 0.8} ${ly + 40} Q${k * shW + sw(k)} ${hipY} ${k * (maxX - minX) * 0.45 + (minX + maxX) / 2 + sw(k + 2)} ${hemY + 10}`} stroke={mix(c.robe, INK, 0.3)} strokeWidth={3} fill="none" opacity={0.45} />)}
          {c.mantle && <path transform={`rotate(${lean * fl + sway * 0.3} 0 ${hipY})`} d={`M${-shW - 10} ${ly + 6} L${-shW * 0.2} ${ly - 4} L${shW + 30} ${hipY + 40} L${shW + 30} ${hipY + 100} Z`} fill={`url(#${id}mg)`} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
          {c.trim && <path d={`M${minX - 20} ${hemY - 14} Q${(minX + maxX) / 2} ${hemY - 4} ${maxX + 20} ${hemY - 14}`} stroke={c.trim} strokeWidth={10} fill="none" />}
          {c.trim && <path d={`M${-8} ${ly} L${-8} ${hipY}`} stroke={c.trim} strokeWidth={8} opacity={0.9} />}
          <rect x={-200} y={hipY - 16} width={400} height={18} fill={c.belt ?? '#8a6a3a'} stroke={INK} strokeWidth={3} />
          <path d={`M${-lx * 200} ${ly - 100} L${-lx * 60} ${ly - 100} L${-lx * 60 - lx * 20} ${hemY + 40} L${-lx * 200} ${hemY + 40} Z`} fill={L.amb} opacity={L.shadeK * 0.35} />
        </g>
        <path d={bodyPath} fill="none" stroke={`url(#${id}rr)`} strokeWidth={5} transform={`translate(${-lx * 2} ${-lyv * 2})`} />
        <path d={`M${-6} ${hipY + 2} l-8 30 l10 -4 Z M${6} ${hipY + 2} l8 30 l-10 -4 Z`} fill={c.belt ?? '#8a6a3a'} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <g transform={`rotate(${lean * fl + sway * 0.3} 0 ${hipY})`}>
      <ellipse cx={0} cy={ly + 2} rx={shW * 0.45} ry={10} fill={mix(c.skin, L.amb, 0.45)} />
      {head}
      {prop === 'staff' && <path d={`M${armPts[1].hd[0]} ${armPts[1].hd[1] - 110} L${armPts[1].hd[0] + 8} ${-4}`} stroke="#6a4424" strokeWidth={11} strokeLinecap="round" />}
      {armDraw(fl === 1 ? 1 : 0, false)}
      </g>
    </g>
  </g>;
};
