// Galilee hillside (q100 Matthew 5:1-12, 28 Dec 2026). Ground height shared by the set (World.tsx Hill) and the episodes:
// flat shore and road for z >= 6, then one even green slope rising toward -z (0.17 m per metre) up to the brow at z = -17, where the top levels off (so the sky sits behind the rock).
export const hillY = (_x: number, z: number) => (z >= 6 ? 0 : (6 - Math.max(z, -17)) * 0.17);
export const onHill = (x: number, z: number, dy = 0): [number, number, number] => [x, hillY(x, z) + dy, z];
