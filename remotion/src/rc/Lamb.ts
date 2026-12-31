// q106 (31 Dec 2026, Matthew 5:23-24): the gift at the altar is drawn as a lamb (the text says only "gift"). One drawing, used twice:
// in a card's arms (rc/Card.tsx holds 'lamb') and as a standing billboard (rc/Temple.tsx LambB). Same plum ink and soft shading as the cards.
// Also a first-fruits basket (holds 'basket') so the stream of worshippers does not all carry the same thing.
type G = CanvasRenderingContext2D;
const INK = '#241726';
const circ = (g: G, x: number, y: number, r: number, c: string) => { g.beginPath(); g.arc(x, y, Math.max(0.5, r), 0, Math.PI * 2); g.fillStyle = c; g.fill(); };
const ell = (g: G, x: number, y: number, rx: number, ry: number, c: string, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, Math.PI * 2); g.fillStyle = c; g.fill(); };
const line = (g: G, a: [number, number], b: [number, number], w: number, c: string) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineWidth = w; g.strokeStyle = c; g.lineCap = 'round'; g.stroke(); };

/** cx = middle of the body, by = the ground under the feet (or the lowest point of a carried lamb), L = body length in px, face = +1 looks right.
 *  look -1..1 turns the head (negative = back over its shoulder); held = carried (legs tucked and dangling); f drives ear and tail twitches. */
export const drawLamb = (g: G, cx: number, by: number, L: number, face: number, o: {f?: number; look?: number; held?: boolean; collar?: boolean} = {}) => {
  const f = o.f ?? 0, look = o.look ?? 0, held = !!o.held, wool = '#f7f0e0', woolSh = '#d6cab6', skin = '#efd6bc', hoof = '#5a4640', iw = L * 0.03;
  const bodyY = by - L * (held ? 0.3 : 0.47), X = (k: number) => cx + k * L * face;
  // tail (twitches)
  const tw = Math.sin(f * 0.5) * 0.03 * (Math.sin(f * 0.07) > 0.3 ? 1 : 0.2);
  circ(g, X(-0.47), bodyY - L * (0.02 + tw), L * 0.085 + iw, INK); circ(g, X(-0.47), bodyY - L * (0.02 + tw), L * 0.085, wool);
  // legs: far pair darker, near pair on top
  const legs: [number, number][] = held ? [[-0.24, 1], [-0.12, 0], [0.14, 1], [0.24, 0]] : [[-0.3, 1], [-0.2, 0], [0.16, 1], [0.27, 0]];
  for (const [k, far] of legs) { const x0 = X(k), y0 = bodyY + L * 0.1, x1 = x0 + (held ? face * L * 0.03 : 0), y1 = held ? bodyY + L * 0.3 : by - L * 0.02;
    line(g, [x0, y0], [x1, y1], L * 0.085 + iw * 2, INK); line(g, [x0, y0], [x1, y1], L * 0.085, far ? woolSh : wool); line(g, [x1, y1 - L * 0.03], [x1, y1], L * 0.085, hoof); }
  // woolly body: a cloud of puffs (ink pass, shadow pass, light pass)
  const P: [number, number, number][] = [[-0.3, -0.02, 0.2], [-0.13, -0.11, 0.23], [0.07, -0.11, 0.23], [0.25, -0.03, 0.2], [0.0, 0.05, 0.24], [-0.2, 0.07, 0.19], [0.19, 0.08, 0.19]];
  for (const [x, y, r] of P) circ(g, X(x), bodyY + y * L, r * L + iw, INK);
  for (const [x, y, r] of P) circ(g, X(x), bodyY + y * L, r * L, woolSh);
  for (const [x, y, r] of P) circ(g, X(x) - L * 0.022, bodyY + y * L - L * 0.035, r * L * 0.86, wool);
  g.strokeStyle = 'rgba(36,23,38,0.28)'; g.lineWidth = L * 0.012; g.lineCap = 'round';
  for (const [x, y] of [[-0.2, -0.02], [0.02, -0.05], [0.14, 0.04], [-0.06, 0.1]]) { g.beginPath(); g.arc(X(x), bodyY + y * L, L * 0.07, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
  // head: turns with `look` (the features slide and flip toward where it looks)
  const hd = look < -0.25 ? -face : face, hk = Math.abs(look) < 0.25 ? 1 : 0.8, hx = X(0.4) - face * L * 0.07 * (look < -0.25 ? 1 : 0), hy = bodyY - L * 0.2 + Math.sin(f * 0.09) * L * 0.006;
  const ear = (sd: number) => { const tw2 = Math.sin(f * 0.6 + sd) * 0.25 * (Math.sin(f * 0.05 + sd * 2) > 0.5 ? 1 : 0.1), ex = hx - hd * L * 0.03 + sd * L * 0.14, ey = hy - L * 0.03;
    ell(g, ex, ey, L * 0.085 + iw * 0.8, L * 0.04 + iw * 0.8, INK, sd * (0.5 + tw2)); ell(g, ex, ey, L * 0.085, L * 0.04, skin, sd * (0.5 + tw2)); };
  ear(-1); ear(1);
  ell(g, hx, hy, L * 0.135 + iw, L * 0.125 + iw, INK); ell(g, hx, hy, L * 0.135, L * 0.125, skin);
  ell(g, hx + hd * L * 0.05 * hk, hy + L * 0.045, L * 0.075, L * 0.06, '#f6e4d0');
  for (const [x, y, r] of [[-0.06, -0.1, 0.07], [0.03, -0.12, 0.075], [-0.01, -0.08, 0.06]] as [number, number, number][]) { circ(g, hx + x * L * hd, hy + y * L, r * L + iw * 0.7, INK); }
  for (const [x, y, r] of [[-0.06, -0.1, 0.07], [0.03, -0.12, 0.075], [-0.01, -0.08, 0.06]] as [number, number, number][]) { circ(g, hx + x * L * hd, hy + y * L, r * L, wool); }
  const blink = (Math.floor(f) % 70) < 3;
  for (const k of [-1, 1]) { const ex = hx + hd * L * 0.035 * hk + k * L * 0.052, ey = hy - L * 0.012; if (blink) line(g, [ex - L * 0.018, ey], [ex + L * 0.018, ey], L * 0.012, INK); else { circ(g, ex, ey, L * 0.021, INK); circ(g, ex - L * 0.006, ey - L * 0.007, L * 0.006, '#ffffff'); } }
  const nx = hx + hd * L * 0.055 * hk, ny = hy + L * 0.05; ell(g, nx, ny, L * 0.022, L * 0.015, '#d98a8a'); line(g, [nx, ny + L * 0.012], [nx, ny + L * 0.035], L * 0.01, INK);
  g.beginPath(); g.moveTo(nx - L * 0.025, ny + L * 0.035); g.quadraticCurveTo(nx, ny + L * 0.05, nx + L * 0.025, ny + L * 0.035); g.lineWidth = L * 0.01; g.strokeStyle = INK; g.stroke();
  if (o.collar !== false) { g.beginPath(); g.arc(X(0.33), bodyY - L * 0.05, L * 0.11, face > 0 ? -0.5 : Math.PI - 0.9, face > 0 ? 0.9 : Math.PI + 0.5); g.lineWidth = L * 0.03; g.strokeStyle = '#8a5230'; g.stroke(); }
};

/** a wicker basket of first fruits, centred on (cx, cy), S = width in px */
export const drawBasket = (g: G, cx: number, cy: number, S: number) => {
  const iw = S * 0.035;
  for (const [x, y, r, c] of [[-0.24, -0.2, 0.15, '#7a2e5a'], [0.0, -0.27, 0.17, '#c8442e'], [0.24, -0.2, 0.15, '#d8a83a'], [-0.1, -0.14, 0.13, '#5a7a2e'], [0.13, -0.13, 0.13, '#8a3a6a']] as [number, number, number, string][]) { circ(g, cx + x * S, cy + y * S, r * S + iw * 0.7, INK); circ(g, cx + x * S, cy + y * S, r * S, c); circ(g, cx + x * S - r * S * 0.3, cy + y * S - r * S * 0.3, r * S * 0.25, 'rgba(255,255,255,0.35)'); }
  g.beginPath(); g.moveTo(cx - S * 0.5, cy - S * 0.12); g.lineTo(cx + S * 0.5, cy - S * 0.12); g.lineTo(cx + S * 0.38, cy + S * 0.32); g.quadraticCurveTo(cx, cy + S * 0.4, cx - S * 0.38, cy + S * 0.32); g.closePath();
  g.fillStyle = '#b98a4e'; g.fill(); g.lineWidth = iw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  g.save(); g.clip(); g.strokeStyle = 'rgba(70,40,16,0.55)'; g.lineWidth = S * 0.02;
  for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(cx + i * S * 0.12, cy - S * 0.12); g.lineTo(cx + i * S * 0.1, cy + S * 0.4); g.stroke(); }
  for (const k of [0.02, 0.16]) { g.beginPath(); g.moveTo(cx - S * 0.5, cy + k * S); g.quadraticCurveTo(cx, cy + (k + 0.07) * S, cx + S * 0.5, cy + k * S); g.stroke(); }
  g.restore(); line(g, [cx - S * 0.52, cy - S * 0.12], [cx + S * 0.52, cy - S * 0.12], S * 0.07, '#8a6232');
};
