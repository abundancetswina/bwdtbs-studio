// Kingdom Animations lighting presets (KA engine, 7 Dec 2026).
// One preset drives everything in a shot: sky, sun position, the direction characters are lit from,
// shadow direction/length/colour, atmospheric perspective per depth layer, and the final grade.
export type LightP = {
  name: string;
  sky: string[];          // top -> horizon
  sun?: {x: number; y: number; r: number; c: string};
  lx: number; ly: number; // unit-ish vector pointing TOWARD the light (screen space, y down)
  key: string;            // key light colour (lit side)
  amb: string;            // ambient/bounce colour (shadow side)
  rim: string;            // rim light colour
  keyK: number;           // lit-side strength 0..1
  shadeK: number;         // shadow-side strength 0..1
  shadow: {c: string; o: number; len: number}; // cast shadow colour, opacity, length (x ground units per unit height)
  air: string;            // atmospheric perspective colour (far layers fade toward it)
  airK: number;           // 0..1 how strong
  ground: [string, string];
  grade: {contrast: number; saturate: number; bright: number; tint: string; tintO: number; vig: number};
};

export const LIGHTS: Record<string, LightP> = {
  day: {name: 'day', sky: ['#2f6fc8', '#6fa8e6', '#cfe4f4'], sun: {x: 160, y: 260, r: 380, c: '#fff6dc'},
    lx: -0.62, ly: -0.78, key: '#fff3d6', amb: '#5a6a9a', rim: '#fff8e8', keyK: 0.22, shadeK: 0.34,
    shadow: {c: '#2a1c2e', o: 0.42, len: 0.55}, air: '#d8e6f0', airK: 0.32, ground: ['#d9b783', '#b8925e'],
    grade: {contrast: 1.12, saturate: 1.12, bright: 1.0, tint: '#ffd9a0', tintO: 0.05, vig: 0.34}},
  sunset: {name: 'sunset', sky: ['#3a3a7a', '#c86a62', '#ffb070'], sun: {x: 1240, y: 900, r: 560, c: '#ffc480'},
    lx: 0.9, ly: -0.3, key: '#ffb870', amb: '#4a3a7a', rim: '#ffcf90', keyK: 0.3, shadeK: 0.45,
    shadow: {c: '#2a1430', o: 0.5, len: 1.8}, air: '#f0a080', airK: 0.42, ground: ['#c8885a', '#8a5a40'],
    grade: {contrast: 1.14, saturate: 1.18, bright: 0.98, tint: '#ff8a50', tintO: 0.1, vig: 0.46}},
  night: {name: 'night', sky: ['#060a20', '#141e48', '#2a3466'], sun: {x: 1150, y: 300, r: 200, c: '#dfe8ff'},
    lx: 0.5, ly: -0.86, key: '#c8d6ff', amb: '#141a40', rim: '#a8c0ff', keyK: 0.14, shadeK: 0.55,
    shadow: {c: '#04061a', o: 0.55, len: 0.6}, air: '#1a2450', airK: 0.45, ground: ['#3a3a52', '#22223a'],
    grade: {contrast: 1.1, saturate: 0.9, bright: 0.86, tint: '#3a5aff', tintO: 0.08, vig: 0.55}},
  indoor: {name: 'indoor', sky: ['#3a2a22', '#5a4030', '#2a1e18'], lx: 0.7, ly: -0.5, key: '#ffd8a0', amb: '#3a2a3a', rim: '#ffd8a0',
    keyK: 0.22, shadeK: 0.5, shadow: {c: '#1a0e0a', o: 0.5, len: 0.4}, air: '#3a2a22', airK: 0.2, ground: ['#6a4a32', '#4a3222'],
    grade: {contrast: 1.12, saturate: 1.08, bright: 0.96, tint: '#ffb060', tintO: 0.08, vig: 0.5}},
  fire: {name: 'fire', sky: ['#0c0a18', '#1a1428', '#2a1a20'], lx: 0.2, ly: 0.4, key: '#ffa040', amb: '#1a1440', rim: '#ffb060',
    keyK: 0.34, shadeK: 0.6, shadow: {c: '#05030a', o: 0.55, len: 0.5}, air: '#1a1428', airK: 0.5, ground: ['#3a2a22', '#1a1210'],
    grade: {contrast: 1.16, saturate: 1.15, bright: 0.9, tint: '#ff7020', tintO: 0.1, vig: 0.6}},
  storm: {name: 'storm', sky: ['#1e2430', '#3a4250', '#5a6470'], lx: -0.3, ly: -0.95, key: '#c8d0d8', amb: '#2a3040', rim: '#d8e0f0',
    keyK: 0.1, shadeK: 0.4, shadow: {c: '#10141a', o: 0.3, len: 0.2}, air: '#6a7480', airK: 0.5, ground: ['#5a5a58', '#3a3a3a'],
    grade: {contrast: 1.1, saturate: 0.75, bright: 0.92, tint: '#4a6a8a', tintO: 0.08, vig: 0.5}},
};

export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const A = p(a), B = p(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
};
