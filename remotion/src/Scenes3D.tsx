import React from 'react';
import {World, Ground, Path, Tree, Palm, Rock, Hill, Mountain, House, Wall, Box, Cross, Lamp, Glow, Sheep, Animal, Trough, P3, lerp3, tex} from './Kit3D';

// TRUE 3D scenes (three.js). Pilot set, 29 Nov 2026.
type Sc = {frames: number; desc: string; amb: string; render: (f: number) => React.ReactNode};

export const SCENES3D: Record<string, Sc> = {
  t3_village: {frames: 240, amb: 'crowd', desc: '3D: Jesus walks into a village street at golden hour, villagers turn to Him, a child runs to meet Him', render: (f) =>
    <World f={f} sky="golden" shot={{from: [1.8, 1.8, 6.4], to: [0.6, 1.65, 5.0], look: [0, 1.15, -2.2], lookTo: [0, 1.15, -1.6], fov: 38}}>
      <Ground kind="sand" />
      <Path from={[0, 0, 12]} to={[0, 0, -40]} w={3.2} kind="cobble" />
      {[-1, 1].map((d) => [0, 1, 2, 3, 4].map((i) => <House key={`${d}${i}`} p={[d * (4.2 + (i % 2) * 0.4), 0, -3 - i * 4.2]} w={3.2} d={3.4} h={2.6 + (i % 3) * 0.8} rot={d * Math.PI / 2} lit={i === 2} c={['#e8d6b4', '#dcc8a0', '#eadcc0'][i % 3]} />))}
      <Palm p={[-3.2, 0, 1.5]} f={f} s={1.1} /><Palm p={[3.6, 0, -1]} f={f} seed={2} />
      <Mountain p={[-18, 0, -60]} r={22} h={14} c="#a88a8a" /><Mountain p={[16, 0, -70]} r={26} h={18} c="#9a8090" seed={1} />
      <P3 who="jesus" p={lerp3(f, [0.2, 0, -3.2], [0.1, 0, -1.6])} f={f} pose="open" face="joy" walk seed={3} glow />
      <P3 who="tumi" p={lerp3(f, [-0.9, 0, 1.4], [-0.6, 0, 0.2])} rot={Math.PI - 0.25} s={0.72} f={f} pose="up" face="joy" walk seed={4} />
      <P3 who="elder" p={[-1.35, 0, -1.2]} rot={0.9} f={f} pose="wave" face="joy" seed={6} />
      <P3 who="woman2" p={[1.3, 0, -0.4]} rot={-0.9} f={f} pose="open" face="wow" seed={7} />
      <P3 who="fam3" p={[1.5, 0, -3.6]} rot={-0.6} s={0.95} f={f} pose="down" face="smile" seed={8} />
      <Sheep p={[-2.6, 0, 3]} f={f} rot={0.4} s={0.8} />
    </World>},
  t3_stable: {frames: 240, amb: 'crickets', desc: '3D: inside a lamp-lit stable at night, baby Jesus in a feeding trough of hay, Mary kneeling, Joseph standing, an ox and a donkey', render: (f) =>
    <World f={f} sky="night" stars shot={{from: [2.4, 1.95, 7.4], to: [1.3, 1.75, 6.1], look: [0, 1.0, -0.2], fov: 38}}>
      <Ground kind="hay" rep={20} />
      <Wall p={[0, 0, -2.6]} w={9} h={3.4} kind="wood" c="#b08868" />
      <Wall p={[-4, 0, 0]} w={6} h={3.4} rot={Math.PI / 2} kind="stone" c="#a89888" />
      <Box p={[0, 3.45, -0.5]} s={[9, 0.15, 5]} c="#4a3020" />
      {[-3, 0, 3].map((x) => <Box key={x} p={[x, 1.7, -2.2]} s={[0.22, 3.4, 0.22]} kind="wood" c="#8a6040" />)}
      <Trough p={[0, 0, 0]} baby f={f} />
      <pointLight position={[-0.2, 1.3, 0.3]} intensity={2.2} distance={2.5} color="#fff0c0" />
      <Lamp p={[-1.6, 1.9, -1.8]} f={f} i={7} d={10} /><Box p={[-1.6, 0.9, -1.8]} s={[0.08, 1.8, 0.08]} c="#4a3020" />
      <Lamp p={[1.8, 1.6, 1.2]} f={f + 30} i={3} d={6} />
      <P3 who="mary" p={[-0.85, 0, 0.6]} rot={0.9} f={f} pose="hold" face="smile" kneel seed={1} />
      <P3 who="joseph" p={[0.95, 0, -0.55]} rot={-0.7} f={f} pose="down" face="smile" seed={6} />
      <Animal kind="ox" p={[-1.6, 0, -1.6]} rot={0.5} f={f} />
      <Animal kind="donkey" p={[2.4, 0, -1.6]} rot={Math.PI - 0.4} f={f} />
    </World>},
};
