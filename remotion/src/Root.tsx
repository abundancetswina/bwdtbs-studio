import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Quick} from './Quick';
import {SceneAll} from './SceneAll';
import {RigTest, RIGTEST_FRAMES} from './v2/RigTest';
import {Lab} from './v2/Lab';
import {Luke5, LUKE5_FRAMES} from './v2/Luke5';

const fontHandle = delayRender('fonts');
Promise.all([
  new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, {weight: '700'}).load(),
  new FontFace('Lora', `url(${staticFile('Lora-Variable.ttf')})`, {weight: '400 700'}).load(),
]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(fontHandle); });

export const Root: React.FC = () => (<>
  <Composition id="Scene" component={SceneAll as any} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{name: 'tent_stars'}} />
  <Composition id="Quick" component={Quick as any} durationInFrames={900} fps={30} width={1080} height={1920}
    defaultProps={{plan: {id: 'x', total: 900, titleEnd: 36, title: {lines: []}, segs: [], cuts: [], items: [], cues: [], keywords: [], audio: '', format: 'A'}}}
    calculateMetadata={({props}: any) => ({durationInFrames: props.plan.total})} />
  <Composition id="RigTest" component={RigTest} durationInFrames={RIGTEST_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Lab" component={Lab as any} durationInFrames={150} fps={30} width={1080} height={1920} defaultProps={{test: 'turnaround'}} />
  <Composition id="Luke5" component={Luke5} durationInFrames={LUKE5_FRAMES} fps={30} width={1080} height={1920} />
</>);
