// RC card actors (upgrade sprint, 26 Dec 2026): a 2D hand-drawn character (bean head, thick ink outline, big expressive
// eyes and brows, real mouth shapes from Rhubarb lip sync) painted on a canvas every frame and stood in the 3D world as a
// card that always turns to face the camera. Inspired by the "2D cards in an inked 3D world" look (Ricks Clips style
// study); our own drawing code and cast. Used by the KA engine with `rig: 'card'` on a shot.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';

export type CardLook = {skin: string; robe: string; robe2?: string; sash?: string; mantle?: string; hood?: string; cloth?: string; band?: string;
  hair?: string; hairStyle?: 'none' | 'short' | 'long' | 'curly'; beard?: string; beardStyle?: 'none' | 'short' | 'full' | 'long'; brow?: string;
  h?: number; w?: number; head?: number; old?: boolean; priest?: boolean; turban?: string; trim?: string; female?: boolean; veil?: string};
export const CARDS: Record<string, CardLook> = {
  jesus: {skin: '#c08a60', robe: '#f6f0e2', sash: '#2f5f9e', mantle: '#3a6aa8', hair: '#5a3a22', hairStyle: 'long', beard: '#5a3a22', beardStyle: 'short', h: 1.02},
  judas: {skin: '#a87048', robe: '#5a4a3a', robe2: '#3e3228', sash: '#8a2a20', hood: '#2e2620', hair: '#1a120c', hairStyle: 'curly', beard: '#1a120c', beardStyle: 'short', h: 0.98},
  peter: {skin: '#a06a44', robe: '#2f5d8a', sash: '#8a6a3a', cloth: '#d8c8a0', band: '#2f5d8a', beard: '#6a5a50', beardStyle: 'full', hair: '#6a5a50', hairStyle: 'short', h: 1.02, w: 1.12},
  john: {skin: '#c08a5e', robe: '#e6d8bc', sash: '#cc5a2a', hair: '#4a2a18', hairStyle: 'curly', h: 0.95},
  james: {skin: '#b07a50', robe: '#2e7a78', sash: '#e8dcc0', hair: '#2a1a10', hairStyle: 'short', beard: '#2a1a10', beardStyle: 'full', h: 1.02},
  andrew: {skin: '#94603e', robe: '#5a6e3a', sash: '#3a2a1a', cloth: '#d8c8a0', band: '#5a6e3a', beard: '#2a1a10', beardStyle: 'short', h: 1.0},
  thomas: {skin: '#a87450', robe: '#8a4a2a', sash: '#d8b060', hair: '#17100c', hairStyle: 'short', beard: '#17100c', beardStyle: 'short', h: 0.99},
  matthew: {skin: '#b48058', robe: '#6a4a7a', sash: '#c8a050', cloth: '#efe3c8', band: '#6a4a7a', beard: '#3a2214', beardStyle: 'short', h: 1.0},
  caiaphas: {skin: '#c09068', robe: '#ece4f0', robe2: '#3a4a8a', sash: '#d8a830', turban: '#f4eef8', trim: '#d8a830', beard: '#9a9aa0', beardStyle: 'long', brow: '#8a8a90', old: true, priest: true, h: 1.04, w: 1.08},
  priest2: {skin: '#b07a52', robe: '#e6dcc4', robe2: '#6a2a3a', sash: '#c8a040', turban: '#efe6d0', trim: '#c8a040', beard: '#2a1a10', beardStyle: 'long', priest: true, h: 1.0},
  priest3: {skin: '#9e6c48', robe: '#d8cdb4', robe2: '#2e5a5a', sash: '#c8a040', turban: '#e8dcc4', trim: '#c8a040', beard: '#5a5054', beardStyle: 'full', priest: true, h: 0.98, w: 1.1},
  guard: {skin: '#94603e', robe: '#7a2a20', sash: '#3a2a1a', cloth: '#4a3a2a', band: '#7a2a20', beard: '#17100c', beardStyle: 'short', h: 1.04},
  woman: {skin: '#b07a50', robe: '#6a4a7a', sash: '#c8a050', veil: '#e8dcc0', female: true, h: 0.93},
};
const INK = '#1c120c';
const mix = (a: string, b: string, t: number) => { const pa = new THREE.Color(a), pb = new THREE.Color(b); return '#' + pa.lerp(pb, t).getHexString(); };
export type CardProps = {who: string; p: [number, number, number]; rot?: number; f: number; pose?: string; arms?: string; armBlend?: [string, number];
  emo?: string; emo2?: string; mixT?: number; talkO?: number; shape?: string; headPitch?: number; headYaw?: number; holds?: string; s?: number; id?: string; tint?: string; lean?: number; gaze?: [number, number]};

// arm poses: [upper-arm angle, forearm angle] in degrees from straight down (positive = outward), for the near and far arm
const ARMS: Record<string, [number, number, number, number]> = {
  down: [8, 4, 8, 4], open: [48, 70, 48, 70], pray: [-20, -150, -20, -150], reach: [62, 80, 14, 8], bless: [40, 150, 10, 6], heart: [-10, -120, 10, 6],
  gesture: [30, 95, 8, 4], swing: [8, 4, 8, 4], offer: [28, 88, 28, 88], point: [80, 88, 10, 6], clutch: [-6, -100, -6, -100], fist: [20, 120, 8, 4], hold: [18, 70, 8, 4],
};
const lerpA = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);

function drawCard(g: CanvasRenderingContext2D, L: CardLook, o: CardProps, face: number) {
  const W = 512, H = 1024; g.clearRect(0, 0, W, H);
  const f = o.f, seed = (o.id ?? o.who).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const walk = o.pose === 'walk' || o.pose === 'run', sit = o.pose === 'sit', kneel = o.pose === 'kneel';
  const wk = walk ? Math.sin(f * (o.pose === 'run' ? 0.5 : 0.32)) : 0;
  const breathe = Math.sin(f / 22 + seed) * 4, bob = walk ? Math.abs(wk) * -10 : 0;
  const wS = L.w ?? 1, hS = L.h ?? 1;
  const cx = W / 2, groundY = H - 30;
  const bodyH = (sit ? 300 : kneel ? 320 : 400) * hS, bodyW = 210 * wS;
  const hipY = groundY - (sit ? 150 : kneel ? 120 : 210) + bob;
  const shY = hipY - bodyH * 0.62 + breathe * 0.3;
  const sh0 = o.shape ? o.shape[1] : 'X', talkBob = sh0 === 'C' || sh0 === 'D' ? -4 : sh0 === 'B' || sh0 === 'E' ? -2 : 0;
  const headR = 128 * (L.head ?? 1), headCY = shY - headR * 0.78 + breathe * 0.5 - (o.headPitch ?? 0) * -40 + talkBob + Math.sin(f / 37 + seed) * 2;
  g.lineJoin = 'round'; g.lineCap = 'round';
  const ink = (lw = 11) => { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); };
  // ---- legs / feet ----
  const legs = (sx: number, ph: number) => {
    const lx = cx + sx * 34 * wS, kx = lx + (walk ? Math.sin(f * 0.32 + ph) * 26 : 0), fy = groundY - (walk ? Math.max(0, Math.sin(f * 0.32 + ph)) * 16 : 0);
    if (sit) { g.beginPath(); g.moveTo(lx, hipY + 10); g.lineTo(lx + face * 70, hipY + 30); g.lineTo(lx + face * 70, groundY - 10); g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); g.strokeStyle = mix(L.skin, '#000', 0.25); g.lineWidth = 16; g.stroke();
      g.beginPath(); g.ellipse(lx + face * 84, groundY - 8, 30, 13, 0, 0, Math.PI * 2); g.fillStyle = '#4a3222'; g.fill(); ink(7); return; }
    g.beginPath(); g.moveTo(lx, hipY + 60); g.lineTo(kx, fy - 14); g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); g.strokeStyle = mix(L.skin, '#000', 0.25); g.lineWidth = 16; g.stroke();
    g.beginPath(); g.ellipse(kx + face * 14, fy - 8, 30, 13, 0, 0, Math.PI * 2); g.fillStyle = '#4a3222'; g.fill(); ink(7);
  };
  if (!kneel) { legs(-1, 0); legs(1, Math.PI); }
  // ---- arms (far arm behind the body) ----
  const A0 = ARMS[o.arms ?? 'down'] ?? ARMS.down, A1 = o.armBlend ? ARMS[o.armBlend[0]] ?? A0 : A0;
  const A = lerpA(A0, A1, o.armBlend ? Math.min(1, Math.max(0, o.armBlend[1])) : 0);
  const swing = walk ? wk * 22 : Math.sin(f / 30 + seed) * 2;
  const arm = (side: number, up: number, fore: number, behind: boolean) => {
    const sx = cx + side * bodyW * 0.42, sy = shY + 26, la = 92 * hS, lb = 84 * hS;
    const a1 = (up + (behind ? -swing : swing)) * Math.PI / 180 * side, a2 = (fore + (behind ? -swing : swing) * 0.6) * Math.PI / 180 * side;
    const ex = sx + Math.sin(a1) * la, ey = sy + Math.cos(a1) * la, hx = ex + Math.sin(a2) * lb, hy = ey + Math.cos(a2) * lb;
    g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.lineTo(hx, hy); g.strokeStyle = INK; g.lineWidth = 48; g.stroke();
    g.strokeStyle = behind ? mix(L.robe2 ?? L.robe, '#000', 0.18) : (L.mantle ?? L.robe2 ?? L.robe); g.lineWidth = 32; g.stroke();
    g.beginPath(); g.arc(hx, hy, 19, 0, Math.PI * 2); g.fillStyle = L.skin; g.fill(); ink(8);
    return [hx, hy];
  };
  const far = arm(-face, A[2], A[3], true);
  // ---- body (robe) ----
  g.beginPath();
  const top = shY, bot = sit ? hipY + 40 : kneel ? groundY - 10 : groundY - 26, tw = bodyW * 0.62, bw = bodyW * (sit ? 0.95 : 1.0);
  g.moveTo(cx - tw / 2, top + 12); g.quadraticCurveTo(cx, top - 14, cx + tw / 2, top + 12);
  g.quadraticCurveTo(cx + bw * 0.56, (top + bot) / 2, cx + bw / 2, bot); g.quadraticCurveTo(cx, bot + 16, cx - bw / 2, bot);
  g.quadraticCurveTo(cx - bw * 0.56, (top + bot) / 2, cx - tw / 2, top + 12); g.closePath();
  const grd = g.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0); grd.addColorStop(0, mix(L.robe, '#000', 0.12)); grd.addColorStop(0.45, L.robe); grd.addColorStop(1, mix(L.robe, '#000', 0.22));
  g.fillStyle = grd; g.fill(); ink(12);
  // folds
  g.strokeStyle = mix(L.robe, '#000', 0.3); g.lineWidth = 4;
  for (const k of [-0.22, 0.05, 0.27]) { g.beginPath(); g.moveTo(cx + k * bw, top + bodyH * 0.45); g.quadraticCurveTo(cx + k * bw * 1.1 + 6, (top + bot) * 0.5 + 80, cx + k * bw * 1.25, bot - 8); g.stroke(); }
  if (L.robe2) { g.beginPath(); g.moveTo(cx - tw * 0.18, top + 4); g.lineTo(cx + tw * 0.18, top + 4); g.lineTo(cx + bw * 0.2, bot); g.lineTo(cx - bw * 0.2, bot); g.closePath(); g.fillStyle = L.robe2; g.fill(); ink(6); }
  if (L.trim) { g.strokeStyle = L.trim; g.lineWidth = 9; g.beginPath(); g.moveTo(cx - bw / 2 + 6, bot - 10); g.quadraticCurveTo(cx, bot + 6, cx + bw / 2 - 6, bot - 10); g.stroke(); }
  if (L.mantle) { g.beginPath(); g.moveTo(cx + tw * 0.5, top + 8); g.quadraticCurveTo(cx + bw * 0.1, top + bodyH * 0.45, cx - bw * 0.42, top + bodyH * 0.62); g.lineTo(cx - bw * 0.3, top + bodyH * 0.72); g.quadraticCurveTo(cx + bw * 0.3, top + bodyH * 0.5, cx + tw * 0.62, top + 30); g.closePath(); g.fillStyle = L.mantle; g.fill(); ink(7); }
  if (L.sash) { const sy2 = top + bodyH * 0.42; g.beginPath(); g.moveTo(cx - bw * 0.43, sy2); g.quadraticCurveTo(cx, sy2 + 16, cx + bw * 0.43, sy2); g.lineTo(cx + bw * 0.44, sy2 + 24); g.quadraticCurveTo(cx, sy2 + 40, cx - bw * 0.44, sy2 + 24); g.closePath(); g.fillStyle = L.sash; g.fill(); ink(6); }
  if (o.holds === 'pouch') { const [hx, hy] = far; g.beginPath(); g.ellipse(hx, hy + 30, 28, 34, 0, 0, Math.PI * 2); g.fillStyle = '#6a4a2a'; g.fill(); ink(7); g.beginPath(); g.moveTo(hx - 12, hy + 2); g.lineTo(hx + 12, hy + 2); g.strokeStyle = '#c8a050'; g.lineWidth = 5; g.stroke(); }
  // hood/veil behind head
  if (L.hood || L.veil) { g.beginPath(); g.ellipse(cx, headCY + 18, headR * 1.12, headR * 1.12, 0, Math.PI * 0.95, Math.PI * 2.05); g.lineTo(cx + headR * 1.0, shY + 40); g.lineTo(cx - headR * 1.0, shY + 40); g.closePath(); g.fillStyle = (L.hood ?? L.veil)!; g.fill(); ink(9); }
  if (L.hairStyle === 'long') { g.beginPath(); g.ellipse(cx, headCY + 40, headR * 1.02, headR * 1.1, 0, 0, Math.PI * 2); g.fillStyle = L.hair!; g.fill(); ink(9); }
  // ---- head ----
  const hx0 = cx + face * (o.headYaw ?? 0) * 18;
  g.beginPath(); g.ellipse(hx0, headCY, headR * 1.06, headR, 0, 0, Math.PI * 2);
  const hg = g.createRadialGradient(hx0 - headR * 0.3, headCY - headR * 0.4, headR * 0.2, hx0, headCY, headR * 1.1); hg.addColorStop(0, mix(L.skin, '#fff', 0.12)); hg.addColorStop(1, mix(L.skin, '#000', 0.1));
  g.fillStyle = hg; g.fill(); ink(12);
  // ears
  g.beginPath(); g.ellipse(hx0 - face * headR * 1.02, headCY + 8, 16, 24, 0, 0, Math.PI * 2); g.fillStyle = L.skin; g.fill(); ink(7);
  // beard
  if (L.beardStyle && L.beardStyle !== 'none') {
    const bl = L.beardStyle === 'long' ? 1.15 : L.beardStyle === 'full' ? 0.85 : 0.55;
    g.beginPath(); g.moveTo(hx0 - headR * 0.92, headCY + headR * 0.05); g.quadraticCurveTo(hx0 - headR * 0.85, headCY + headR * (0.55 + bl * 0.4), hx0, headCY + headR * (0.75 + bl * 0.45));
    g.quadraticCurveTo(hx0 + headR * 0.85, headCY + headR * (0.55 + bl * 0.4), hx0 + headR * 0.92, headCY + headR * 0.05);
    g.quadraticCurveTo(hx0 + headR * 0.55, headCY + headR * 0.42, hx0, headCY + headR * 0.44); g.quadraticCurveTo(hx0 - headR * 0.55, headCY + headR * 0.42, hx0 - headR * 0.92, headCY + headR * 0.05);
    g.fillStyle = L.beard!; g.fill(); ink(8);
  }
  // hair / head cloth / turban
  if (L.turban) { g.beginPath(); g.ellipse(hx0, headCY - headR * 0.62, headR * 1.0, headR * 0.5, 0, Math.PI, Math.PI * 2); g.lineTo(hx0 + headR * 0.95, headCY - headR * 0.5); g.quadraticCurveTo(hx0, headCY - headR * 0.32, hx0 - headR * 0.95, headCY - headR * 0.5); g.closePath(); g.fillStyle = L.turban; g.fill(); ink(9);
    g.beginPath(); g.moveTo(hx0 - headR * 0.9, headCY - headR * 0.58); g.quadraticCurveTo(hx0, headCY - headR * 0.4, hx0 + headR * 0.9, headCY - headR * 0.58); g.strokeStyle = L.trim ?? '#c8a040'; g.lineWidth = 10; g.stroke(); }
  else if (L.cloth) { g.beginPath(); g.ellipse(hx0, headCY - headR * 0.15, headR * 1.12, headR * 0.95, 0, Math.PI * 1.02, Math.PI * 1.98); g.lineTo(hx0 + headR * 1.15, headCY + headR * 0.6); g.lineTo(hx0 + headR * 0.92, headCY + headR * 0.62); g.lineTo(hx0 + headR * 0.86, headCY - headR * 0.25);
    g.quadraticCurveTo(hx0, headCY - headR * 0.55, hx0 - headR * 0.86, headCY - headR * 0.25); g.lineTo(hx0 - headR * 0.92, headCY + headR * 0.62); g.lineTo(hx0 - headR * 1.15, headCY + headR * 0.6); g.closePath(); g.fillStyle = L.cloth; g.fill(); ink(9);
    if (L.band) { g.beginPath(); g.moveTo(hx0 - headR * 0.95, headCY - headR * 0.42); g.quadraticCurveTo(hx0, headCY - headR * 0.72, hx0 + headR * 0.95, headCY - headR * 0.42); g.strokeStyle = L.band; g.lineWidth = 14; g.stroke(); } }
  else if (L.hood) { g.beginPath(); g.ellipse(hx0, headCY - headR * 0.1, headR * 1.12, headR * 1.0, 0, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(hx0, headCY - headR * 0.6, hx0 - headR * 1.1, headCY - headR * 0.12); g.closePath(); g.fillStyle = L.hood; g.fill(); ink(9); }
  else if (L.veil) { g.beginPath(); g.ellipse(hx0, headCY - headR * 0.1, headR * 1.12, headR * 1.0, 0, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(hx0, headCY - headR * 0.55, hx0 - headR * 1.1, headCY - headR * 0.12); g.closePath(); g.fillStyle = L.veil; g.fill(); ink(9); }
  else if (L.hair && L.hairStyle !== 'none') { g.beginPath(); g.ellipse(hx0, headCY - headR * 0.35, headR * 1.04, headR * 0.7, 0, Math.PI * 1.05, Math.PI * 1.95);
    if (L.hairStyle === 'curly') for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.05 + i * 0.9 / 8); g.arc(hx0 + Math.cos(a) * headR * 0.95, headCY - headR * 0.3 + Math.sin(a) * headR * 0.7, 18, 0, Math.PI * 2); }
    g.quadraticCurveTo(hx0, headCY - headR * 0.62, hx0 - headR * 1.0, headCY - headR * 0.35); g.fillStyle = L.hair; g.fill(); ink(8);
    if (L.hairStyle === 'long') { g.beginPath(); g.moveTo(hx0 - headR * 0.2, headCY - headR * 0.95); g.quadraticCurveTo(hx0 + face * headR * 0.1, headCY - headR * 0.6, hx0 + face * headR * 0.55, headCY - headR * 0.5); g.strokeStyle = mix(L.hair, '#fff', 0.15); g.lineWidth = 5; g.stroke(); } }
  // ---- face ----
  const E = o.emo ?? 'neutral', E2 = o.emo2, mt = o.mixT ?? 0, em = (mt > 0.5 && E2) ? E2 : E;
  const blinkT = (f + seed * 7) % 140, blink = blinkT < 4 ? 1 - Math.abs(blinkT - 2) / 2 : 0;
  const dart = Math.floor((f + seed * 3) / 47) % 3, gz0 = o.gaze ?? [face * 0.25, 0], gz = [gz0[0] + (dart === 1 ? 0.25 : dart === 2 ? -0.15 : 0), gz0[1] + (dart === 2 ? 0.1 : 0)];
  const ex = headR * 0.38, ey = headCY - headR * 0.08, eyeH = (em === 'surprised' ? 46 : em === 'stern' || em === 'anxious' ? 32 : 38) * (1 - blink * 0.92);
  for (const s of [-1, 1]) {
    const x = hx0 + s * ex + face * 8;
    if (em === 'joy' && !blink) { g.beginPath(); g.arc(x, ey + 8, 20, Math.PI * 1.1, Math.PI * 1.9); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); }
    else if (em === 'surprised') { g.beginPath(); g.ellipse(x, ey, 26, eyeH * 0.62, 0, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); ink(7); g.beginPath(); g.arc(x + gz[0] * 10, ey + gz[1] * 8, 9, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); }
    else { g.beginPath(); g.ellipse(x + gz[0] * 6, ey + gz[1] * 5, 15, Math.max(2, eyeH * 0.5), 0, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
      if (!blink) { g.beginPath(); g.arc(x + gz[0] * 6 - 4, ey - eyeH * 0.18, 4.5, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); } }
    if ((em === 'anxious' || em === 'stern' || em === 'sad') && !blink) { g.beginPath(); g.moveTo(x - 22, ey - eyeH * 0.32 + (em === 'stern' ? -s * 6 : s * 2)); g.lineTo(x + 22, ey - eyeH * 0.32 + (em === 'stern' ? s * 6 : -s * 2)); g.strokeStyle = mix(L.skin, '#000', 0.25); g.lineWidth = 12; g.stroke(); }
    // brows
    const bc = L.brow ?? L.hair ?? L.beard ?? INK;
    const by = ey - 44 - (em === 'surprised' ? 14 : 0), tilt = em === 'stern' ? s * -9 : em === 'sad' || em === 'anxious' || em === 'compassion' ? s * 8 : em === 'love' ? s * 4 : 0;
    g.beginPath(); g.moveTo(x - 24, by + tilt); g.quadraticCurveTo(x, by - 10 - (em === 'joy' ? 4 : 0), x + 24, by - tilt); g.strokeStyle = bc; g.lineWidth = 12; g.stroke();
  }
  // nose (small)
  g.beginPath(); g.moveTo(hx0 + face * 10, ey + 22); g.quadraticCurveTo(hx0 + face * 24, ey + 44, hx0 + face * 6, ey + 50); g.strokeStyle = mix(L.skin, '#000', 0.35); g.lineWidth = 6; g.stroke();
  // mouth: Rhubarb shape letter (A..H, X); otherwise the resting mouth for the emotion
  const my = headCY + headR * 0.42, mx = hx0 + face * 6;
  const sh = o.shape ? o.shape[1] : 'X';
  const lip = L.beard ? mix(L.beard, '#000', 0.2) : INK;
  const open = (w: number, h: number, round = 0.6) => { g.beginPath(); g.ellipse(mx, my + h * 0.3, w, Math.max(3, h), 0, 0, Math.PI * 2); g.fillStyle = '#3a0e0c'; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
    if (h > 10) { g.save(); g.clip(); g.beginPath(); g.ellipse(mx, my - h * 0.55 + h * 0.3, w * 0.8, h * 0.35, 0, 0, Math.PI * 2); g.fillStyle = '#f4f0e8'; g.fill(); g.beginPath(); g.ellipse(mx, my + h * 0.95, w * 0.55, h * 0.4, 0, 0, Math.PI * 2); g.fillStyle = '#c8505a'; g.fill(); g.restore(); } };
  const talking = o.shape && sh !== 'X';
  if (talking) {
    if (sh === 'A') { g.beginPath(); g.moveTo(mx - 26, my); g.lineTo(mx + 26, my); g.strokeStyle = lip; g.lineWidth = 9; g.stroke(); }
    else if (sh === 'B') open(28, 9); else if (sh === 'C') open(30, 17); else if (sh === 'D') open(34, 27); else if (sh === 'E') open(22, 20);
    else if (sh === 'F') open(13, 11); else if (sh === 'G') { open(26, 10); g.beginPath(); g.moveTo(mx - 20, my - 4); g.lineTo(mx + 20, my - 4); g.strokeStyle = '#f4f0e8'; g.lineWidth = 7; g.stroke(); }
    else if (sh === 'H') { open(28, 16); g.beginPath(); g.ellipse(mx, my + 8, 12, 7, 0, 0, Math.PI * 2); g.fillStyle = '#e06070'; g.fill(); }
    else open(26, 12);
  } else {
    g.beginPath();
    if (em === 'joy' || em === 'love') { g.moveTo(mx - 30, my - 4); g.quadraticCurveTo(mx, my + 26, mx + 30, my - 4); }
    else if (em === 'sad' || em === 'anxious') { g.moveTo(mx - 24, my + 8); g.quadraticCurveTo(mx, my - 8, mx + 24, my + 8); }
    else if (em === 'surprised') { open(16, 16); }
    else if (em === 'stern') { g.moveTo(mx - 24, my + 2); g.lineTo(mx + 24, my + 2); }
    else if (em === 'compassion') { g.moveTo(mx - 24, my); g.quadraticCurveTo(mx, my + 10, mx + 24, my); }
    else { g.moveTo(mx - 24, my); g.quadraticCurveTo(mx, my + 8, mx + 24, my); }
    if (em !== 'surprised') { g.strokeStyle = lip; g.lineWidth = 9; g.stroke(); }
  }
  // near arm in front of the body
  arm(face, A[0], A[1], false);
}

export const Card: React.FC<CardProps> = (o) => {
  const L = CARDS[o.who] ?? CARDS.peter;
  const {camera} = useThree();
  const cv = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = 1024; return c; }, []);
  const tex = useMemo(() => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, [cv]);
  // which way the character faces on screen: compare its facing with the direction to the camera
  const toCam = new THREE.Vector3(camera.position.x - o.p[0], 0, camera.position.z - o.p[2]).normalize();
  const fwd = new THREE.Vector3(Math.sin(o.rot ?? 0), 0, Math.cos(o.rot ?? 0));
  const right = new THREE.Vector3(toCam.z, 0, -toCam.x); // screen right as seen from the camera
  const face = fwd.dot(right) >= 0 ? 1 : -1;
  drawCard(cv.getContext('2d')!, L, o, face); tex.needsUpdate = true;
  const yaw = Math.atan2(toCam.x, toCam.z), S = (o.s ?? 1) * 1.9;
  const tint = o.tint ?? (globalThis as any).RC_TINT ?? '#ffffff';
  return <group position={o.p}>
    <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.42 * (o.s ?? 1), 24]} /><meshBasicMaterial color="#000" transparent opacity={0.32} depthWrite={false} /></mesh>
    <mesh position={[0, S / 2, 0]} rotation={[0, yaw, (o.lean ?? 0) * -0.15]}><planeGeometry args={[S / 2, S]} /><meshBasicMaterial map={tex} transparent alphaTest={0.05} color={tint} toneMapped={false} side={THREE.DoubleSide} /></mesh>
  </group>;
};
