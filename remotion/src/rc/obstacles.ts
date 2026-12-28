// Floor footprints of the props in the RC sets (x, z in metres). Used by tools/check_paths.mjs so nobody walks
// through a brazier, a lamp, a table or a wall. Keep in step with World.tsx when props move.
export type Ob = {name: string; c?: [number, number]; r?: number; box?: [number, number, number, number]}; // box = [x0, x1, z0, z1]
export const OBSTACLES: Record<string, {obs: Ob[]; walls?: {xMin?: number; xMax?: number; zMin?: number; zMax?: number}}> = {
  court: {obs: [
    {name: 'brazier W', c: [-3.2, -2.5], r: 0.55}, {name: 'brazier E', c: [3.4, -3.2], r: 0.55}, {name: 'brazier front', c: [0.2, 3.6], r: 0.55},
    {name: 'silver table', box: [-1.15, 1.15, -1.8, -0.6]},
    ...[-6, -3, 0, 3, 6].flatMap((z) => [{name: 'column W', c: [-5.2, z] as [number, number], r: 0.45}, {name: 'column E', c: [5.2, z] as [number, number], r: 0.45}]),
  ], walls: {xMin: -7.6, xMax: 7.6, zMin: -7.6}},
  upper: {obs: [
    {name: 'low table', box: [-2.35, 2.35, -1.85, -0.55]}, {name: 'table arm W', box: [-2.7, -1.5, -0.7, 1.95]}, {name: 'table arm E', box: [1.5, 2.7, -0.7, 1.95]},
    {name: 'lamp stand W', c: [-5.8, -4.8], r: 0.3}, {name: 'lamp stand E', c: [5.8, -4.8], r: 0.3},
    {name: 'amphora', c: [-6.2, 3.4], r: 0.4}, {name: 'amphora', c: [-6.2, 2.6], r: 0.4}, {name: 'amphora', c: [6.2, -3.0], r: 0.4}, {name: 'chest', box: [4.7, 5.7, -5.8, -5.0]},
  ], walls: {xMin: -6.7, xMax: 6.7, zMin: -5.7}},
  temple: {obs: [
    {name: 'treasury chest', box: [1.45, 2.95, -5.05, -4.15]}, {name: 'brazier', c: [-2.6, -4.2], r: 0.55},
    ...[-6.5, -3.9, -1.3, 1.3, 3.9, 6.5].flatMap((z) => [{name: 'column W', c: [-5.6, z] as [number, number], r: 0.5}, {name: 'column E', c: [5.6, z] as [number, number], r: 0.5}]),
  ], walls: {xMin: -8.6, xMax: 8.6, zMin: -7.6}},
  field: {obs: [{name: "potter's wheel", c: [1.6, 0.6], r: 0.5}, {name: 'broken jar', c: [-2.4, -1.5], r: 0.3}, {name: 'broken jar', c: [2.8, -2.6], r: 0.3}, {name: 'broken jar', c: [-1.2, 2.2], r: 0.3}]},
  camp: {obs: [{name: 'campfire', c: [1.9, -1.1], r: 0.6}, {name: 'tent', c: [-3.4, -3.6], r: 2.6}, {name: 'rock', c: [2.9, 24.4], r: 0.8}, {name: 'water jar', c: [2.7, 0.9], r: 0.3}, {name: 'water jar', c: [-1.4, 2.6], r: 0.3},
    ...[21.6, 23.5, 25.4, 27.2].flatMap((z) => [{name: 'covered bundle W', c: [-1.25, z] as [number, number], r: 0.5}, {name: 'covered bundle E', c: [1.25, z] as [number, number], r: 0.5}])]},
  hill: {obs: [{name: 'rock where He sits', c: [0, -14], r: 0.8}, {name: 'rock', c: [-4.6, -17], r: 0.8}, {name: 'rock', c: [5.2, -10], r: 0.6}, {name: 'rock', c: [-6.4, -3], r: 0.6}, {name: 'rock', c: [6.6, 1], r: 0.5}, {name: 'rock', c: [-3.2, 8.4], r: 0.45}]},
  jstreet: {obs: [
    {name: 'jar+crate', c: [-1.45, 5.1], r: 0.55}, {name: 'jar+crate', c: [1.7, -5.9], r: 0.55}, {name: 'jar+crate', c: [-1.3, -13.9], r: 0.55},
  ], walls: {xMin: -1.9, xMax: 1.9}},
};
