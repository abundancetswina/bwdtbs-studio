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
  spring: {obs: [{name: 'spring pool', c: [-4, 14], r: 1.4}, {name: 'acacia', c: [-9.8, 15.5], r: 0.4}, {name: 'road marker', c: [1.75, 4], r: 0.6}, {name: 'well marker', c: [-1.9, 11.9], r: 0.6},
    {name: 'crag', c: [-12.6, 21.5], r: 3.8}, {name: 'crag', c: [-9, 25.5], r: 3.0}, {name: 'crag', c: [-15.5, 16.5], r: 2.5}, {name: 'crag', c: [3.2, 27], r: 3.2}, {name: 'rock', c: [-8.4, 12], r: 0.5},
    {name: 'crag', c: [6.8, -5.5], r: 2.9}, {name: 'rock', c: [9.6, -2.8], r: 1.0}, {name: 'crag', c: [-7.5, -9], r: 2.4}, {name: 'crag', c: [7.4, 17], r: 2.5}, {name: 'rock', c: [5.2, 9.5], r: 0.7}, {name: 'rock', c: [-6.2, 2.2], r: 0.8},
    {name: 'second well (aside)', c: [60, 30], r: 1.0}, {name: 'awning (aside)', box: [37.2, 42.8, -31.9, -31.1]}]},
  hill: {obs: [{name: 'rock where He sits', c: [0, -14], r: 0.8}, {name: 'rock', c: [-4.6, -17], r: 0.8}, {name: 'rock', c: [5.2, -10], r: 0.6}, {name: 'rock', c: [-6.4, -3], r: 0.6}, {name: 'rock', c: [6.6, 1], r: 0.5}, {name: 'rock', c: [-3.2, 8.4], r: 0.45}]},
  // q102 (rc/Galilee.tsx). house: the back wall is listed as boxes round the door (x -1.75..-0.85) so people can use the doorway and the camera can stand outside
  shore: {obs: [{name: 'salt mound', c: [-1.5, -1.9], r: 0.6}, {name: 'SALT jar', c: [-0.35, -1.5], r: 0.3}, {name: 'tasteless jar', c: [2.1, 0.45], r: 0.42}, {name: 'boat on the sand', c: [3.9, -6.6], r: 1.9}, {name: 'fish table', box: [1.45, 2.35, -2.6, -2.0]},
    ...[[-2.5, -3.9], [-1.55, -4.0], [-0.6, -3.85], [0.5, -3.4], [1.4, -3.9], [-3.3, -3.1]].map((c) => ({name: 'basket', c: c as [number, number], r: 0.32})), {name: 'drying rack', box: [-4.6, -1.2, -6.45, -6.15]}, {name: 'board SALTED FISH', box: [-1.8, 0.0, -5.1, -4.9]}], walls: {zMin: -9}},
  house: {obs: [{name: 'low table', box: [-0.78, 0.08, -0.85, -0.35]}, {name: 'lampstand', c: [0.85, -0.9], r: 0.2}, {name: 'water jar', c: [2.05, -1.6], r: 0.4}, {name: 'bed mat', box: [-2.3, -1.2, -0.1, 1.9]}, {name: 'grinding stone', c: [1.95, 0.5], r: 0.3},
    {name: 'back wall', box: [-2.75, -1.75, -2.35, -2.05]}, {name: 'back wall', box: [-0.85, 2.75, -2.35, -2.05]}, {name: 'side wall W', box: [-2.75, -2.45, -2.35, 2.55]}, {name: 'side wall E', box: [2.45, 2.75, -2.35, 2.55]}]},
  hilltown: {obs: [{name: 'boat', c: [-0.9, -3.2], r: 0.2}, {name: 'near house', box: [0.7, 3.9, 4.85, 5.15]}], walls: {zMin: -17}},
  // q104 (rc/Scribe.tsx): synagogue hall (the platform and its step are walkable: only the cabinet itself is solid), the real-size scribe's desk, the gate of light
  synagogue: {obs: [{name: 'scroll cabinet', box: [-1.0, 1.0, -6.9, -6.1]}, {name: 'reading table', box: [-0.78, 0.78, -3.05, -2.15]}, {name: 'lampstand W', c: [-1.7, -5.3], r: 0.26}, {name: 'lampstand E', c: [1.7, -5.3], r: 0.26},
    {name: 'bench W', box: [-3.75, -2.85, -6.3, 9.3]}, {name: 'bench E', box: [2.85, 3.75, -6.3, 9.3]}, ...[-4.4, -1.5, 1.4, 4.3, 7.2].flatMap((z) => [{name: 'column W', c: [-2.35, z] as [number, number], r: 0.36}, {name: 'column E', c: [2.35, z] as [number, number], r: 0.36}])], walls: {xMin: -3.75, xMax: 3.75, zMin: -7.1}},
  desk: {obs: [{name: 'writing table', box: [-0.5, 0.5, -0.27, 0.23]}]},
  gate: {obs: [{name: 'gate tower W', box: [-8.0, -4.4, -11.8, -8.6]}, {name: 'gate tower E', box: [4.4, 8.0, -11.8, -8.6]}, {name: 'wall W', box: [-44, -1.45, -11.3, -9.7]}, {name: 'wall E', box: [1.45, 44, -11.3, -9.7]}]},
  // q103 (rc/Pasture.tsx): the knoll and the camp; the big tent is listed as its body only, so people can walk up to and into its door
  pasture: {obs: [{name: 'terebinth', c: [-3.4, -4.6], r: 0.9}, {name: 'name board', box: [-1.1, 0.7, -2.05, -1.8]}, {name: 'staff', c: [0.95, -1.85], r: 0.12}, {name: 'CANAAN stone', c: [-1.9, 3.4], r: 0.7},
    {name: 'big tent', c: [24.23, -22.33], r: 1.7}, {name: 'tent', c: [32.5, -27], r: 2.4}, {name: 'tent', c: [18.5, -30.5], r: 2.2}, {name: 'cradle basket', c: [21.63, -20.31], r: 0.5}, {name: 'water jars', c: [24.3, -18.1], r: 0.6}, {name: 'water jar', c: [19.7, -21.9], r: 0.3}, {name: 'sheep fold', c: [15.4, -22], r: 2.4},
    ...[[-6.2, 0.4, 0.8], [5.4, -4.6, 0.6], [-4.6, -1.2, 0.35], [3.9, 2.9, 0.3], [-2.6, 5.4, 0.5], [7.5, 3.5, 0.7], [-8.5, -6.5, 0.9], [9.5, -9.5, 0.8], [2.6, -6.2, 0.45]].map(([x, z, k]) => ({name: 'rock', c: [x, z] as [number, number], r: 0.9 * k}))]},
  // q105 (rc/Mamre.tsx): the big tent is listed as its walls only (the door, x -0.85..0.85 at z = 0, is open and people stand inside)
  mamre: {obs: [{name: 'tent front wall W', box: [-3.3, -0.85, -0.1, 0.1]}, {name: 'tent front wall E', box: [0.85, 3.3, -0.1, 0.1]}, {name: 'tent side W', box: [-3.4, -3.2, -5, 0]}, {name: 'tent side E', box: [3.2, 3.4, -5, 0]}, {name: 'tent back', box: [-3.3, 3.3, -5.1, -4.9]},
    {name: 'great terebinth', c: [0.9, 9.6], r: 0.85}, {name: 'meal mat', box: [-0.95, 1.35, 6.0, 7.2]}, {name: 'water jar', c: [-1.7, 5.6], r: 0.35}, {name: 'basin', c: [-2.32, 5.9], r: 0.3}, {name: 'empty basket', c: [0.7, -0.85], r: 0.42}, {name: 'kneading trough', c: [-1.75, -1.7], r: 0.6},
    {name: 'tent pole', c: [-1.3, -2.5], r: 0.1}, {name: 'tent pole', c: [1.5, -2.5], r: 0.1}, {name: 'awning pole', c: [-2.15, 2.45], r: 0.1}, {name: 'awning pole', c: [2.15, 2.45], r: 0.1}, {name: 'MAMRE stone', c: [-2.7, 10.2], r: 1.0}, {name: 'jars', c: [-2.75, 0.85], r: 0.5}]},
  // q106 (rc/Temple.tsx): the altar court (altar, its ramp, the tie-rail, colonnade, gate wall), the brother's house (wall left and right of the doorway), the judge's dais and prison wall, Paul's table
  altar: {obs: [{name: 'great altar', box: [-15.75, -8.25, -3.75, 3.75]}, {name: 'altar ramp', box: [-13.6, -10.4, 3.75, 11.5]}, {name: 'tie-rail', box: [-7.98, -7.82, -2.7, 2.7]}, {name: 'sanctuary', box: [-43, -29.5, -15, 15]}, {name: 'gate wall N', box: [26.2, 27.8, -18.6, -3.2]}, {name: 'gate wall S', box: [26.2, 27.8, 3.2, 18.6]}, {name: 'balustrade', box: [-32, 28, 13.2, 13.6]},
    ...Array.from({length: 16}).map((_, i) => ({name: 'column', c: [-32 + i * 4, -14] as [number, number], r: 0.6}))], walls: {zMin: -17.8}},
  door: {obs: [{name: 'house wall W', box: [-5.55, -0.55, -2.6, -2.0]}, {name: 'house wall E', box: [0.55, 5.55, -2.6, -2.0]}, {name: 'bench', box: [1.75, 3.25, -1.87, -1.37]}, {name: 'water jar', c: [-1.9, -1.55], r: 0.32}, {name: 'low wall', box: [5.1, 7.7, 2.67, 3.13]}]},
  judge: {obs: [{name: 'dais', box: [-1.8, 1.8, -3.7, -1.3]}, {name: 'prison wall', box: [1.5, 7.1, -3.97, -3.35]}], walls: {zMin: -3.7}},
  study: {obs: [{name: 'table', box: [-0.85, 0.85, -0.4, 0.4]}], walls: {xMin: -3.75, xMax: 3.75, zMin: -2.15}},
  // q107 (rc/Ridge.tsx): the crest of the ridge: the SODOM waymarker, the place of the planted staff, outcrops. The path and the fall of the ground are open
  ridge: {obs: [{name: 'SODOM waymarker', c: [2.2, -0.5], r: 0.6}, {name: 'planted staff', c: [0.55, -1.75], r: 0.04}, {name: 'rock', c: [-4.4, -1.0], r: 0.55}, {name: 'rock', c: [4.6, -3.2], r: 0.4}, {name: 'rock', c: [-3.2, -6.5], r: 0.3}, {name: 'rock', c: [5.8, 1.5], r: 0.7}, {name: 'rock', c: [-6.5, 2.2], r: 0.8}, {name: 'rock', c: [2.6, -9], r: 0.35}, {name: 'rock', c: [-2.9, 3.6], r: 0.42}]},
  // q108 (rc/Heart.tsx): the washing courtyard (basin, jars, line pole, bench, the back and side walls), the house wall with the weed (the wall itself), the lane at dusk (its walls, jars, a bench; the doorway is at z = -8)
  wash: {obs: [{name: 'stone basin', c: [-1.5, -1.55], r: 0.6}, {name: 'water jar', c: [-2.55, -2.05], r: 0.4}, {name: 'water jar', c: [-3.1, -1.5], r: 0.3}, {name: 'line pole', c: [-3.3, -1.1], r: 0.1}, {name: 'bench', box: [4.8, 5.8, -2.33, -1.77]}], walls: {xMin: -4.9, xMax: 5.9, zMin: -2.6}},
  weed: {obs: [{name: 'house wall', box: [-0.3, 0.3, -6, 0]}]},
  lane: {obs: [{name: 'jar', c: [-1.0, 3.6], r: 0.3}, {name: 'bench', box: [0.8, 1.2, -2.25, -0.95]}], walls: {xMin: -1.3, xMax: 1.3, zMin: -8}},
  // q110 (rc/Market.tsx): the potter's stall (counter, posts, shelves, baskets), the stalls across the lane; the sky-and-land flight and Paul's corner
  market: {obs: [{name: 'counter' /* its back edge is at z -0.14: the seller stands against it */, box: [-0.3, 1.78, 0.0, 0.74]}, {name: 'awning post', c: [-1.34, 0.62], r: 0.06}, {name: 'awning post', c: [1.95, 0.62], r: 0.06}, {name: 'shelves', box: [0.4, 2.3, -1.8, -1.28]}, {name: 'basket', c: [1.95, 1.15], r: 0.34}, {name: 'stall W', c: [-3.0, -3.4], r: 1.1}, {name: 'stall E', c: [1.0, -5.2], r: 1.1},
    {name: 'stall across W', box: [-3.5, -1.1, 4.8, 6.2]}, {name: 'stall across', box: [-0.45, 1.95, 5.0, 6.4]}, {name: 'stall across E', box: [2.6, 5.0, 4.8, 6.2]}], walls: {xMin: -6.0, xMax: 6.6, zMax: 7}},
  aloft: {obs: []},
  nook: {obs: [{name: 'table', box: [-0.95, 0.95, -0.4, 0.5]}], walls: {xMin: -2.15, xMax: 2.15, zMin: -1.58}},
  // lf11 (rc/Eden.tsx): the tree in the midst, the trunks of the hiding place, the nearest garden trees; outside: rocks; the gate's trees and wall; the tomb
  gden: {obs: [{name: 'the tree', c: [0, -4], r: 0.8}, {name: 'trunk', c: [11.5, 3.5], r: 0.45}, {name: 'trunk', c: [14.45, 3.3], r: 0.5}, {name: 'trunk', c: [13.1, 2.0], r: 0.4}, {name: 'tree', c: [7.6, -7.4], r: 0.4}, {name: 'tree', c: [8.2, 12.5], r: 0.4}, {name: 'tree', c: [-3.4, 11.5], r: 0.4}, {name: 'tree of life', c: [9.5, -15], r: 0.7}]},
  gout: {obs: [{name: 'rock', c: [-6.2, -3.5], r: 1.1}, {name: 'rock', c: [6.4, -2.6], r: 0.9}, {name: 'rock', c: [-5.4, 2.4], r: 0.5}, {name: 'rock', c: [5.2, 2.8], r: 0.45}, {name: 'bare tree', c: [-7.4, -6.5], r: 0.4}]},
  ggate: {obs: [{name: 'gate tree W', c: [-2.45, 0.2], r: 0.45}, {name: 'gate tree E', c: [2.45, 0.2], r: 0.45}, {name: 'garden wall W', box: [-30, -2.9, -1.4, 0.6]}, {name: 'garden wall E', box: [2.9, 30, -1.4, 0.6]}, {name: 'rock', c: [-5, 6], r: 0.7}, {name: 'rock', c: [4.2, 4.4], r: 0.4}]},
  gtomb: {obs: [{name: 'rolled stone', box: [1.0, 3.3, -1.8, -1.2]}], walls: {zMin: -1.8}},
  // q109 (rc/Sodom.tsx): Lot's house front (left and right of its open door), the lane's houses, the gate towers and the city wall, benches; on the plain the walls of Zoar
  sodom: {obs: [{name: 'house front W', box: [-5.2, -0.55, -6.6, -6.0]}, {name: 'house front E', box: [0.55, 5.2, -6.6, -6.0]}, {name: 'bench', box: [1.7, 3.0, -5.75, -5.25]}, {name: 'jar', c: [-2.05, -5.3], r: 0.34}, {name: 'lane houses W', box: [-5.7, -2.1, -5.9, 9.9]}, {name: 'lane houses E', box: [2.1, 5.7, -5.9, 9.8]},
    {name: 'jar', c: [-1.72, 0.4], r: 0.26}, {name: 'jar', c: [1.72, 3.9], r: 0.3}, {name: 'crate', c: [1.72, -0.6], r: 0.3}, {name: 'gate tower W', box: [-5.2, -1.5, 10.6, 14.2]}, {name: 'gate tower E', box: [1.5, 5.2, 10.6, 14.2]}, {name: 'city wall W', box: [-31, -5, 11.2, 13.6]}, {name: 'city wall E', box: [5, 31, 11.2, 13.6]}, {name: 'bench W', box: [-3.45, -1.95, 14.45, 15.05]}, {name: 'bench E', box: [1.95, 3.45, 14.45, 15.05]}]},
  zoar: {obs: [{name: 'Zoar wall W', box: [-1.7, 3.85, -62.2, -60.8]}, {name: 'Zoar wall E', box: [6.15, 11.7, -62.2, -60.8]}, {name: 'jar', c: [6.75, -63.6], r: 0.3}]},
  jroad: {obs: [{name: 'stone wall W', box: [-2.8, -2.0, -29, 9.5]}, {name: 'stone wall E', box: [2.0, 2.8, -29, 9.5]}]},
  jstreet: {obs: [
    {name: 'jar+crate', c: [-1.45, 5.1], r: 0.55}, {name: 'jar+crate', c: [1.7, -5.9], r: 0.55}, {name: 'jar+crate', c: [-1.3, -13.9], r: 0.55},
  ], walls: {xMin: -1.9, xMax: 1.9}},
};
