import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Quick} from './Quick';
import {SceneAll} from './SceneAll';
import {EpisodeView, total} from './ka5/Engine';
import {RYR} from './ka5/episodes/ryr';
import {Q61} from './ka5/episodes/q61';
import {Q53} from './ka5/episodes/q53';
import {Q62} from './ka5/episodes/q62';
import {Q84} from './ka5/episodes/q84';
import {LF01} from './ka5/episodes/lf01';
import {Q63} from './ka5/episodes/q63';
import {Q54} from './ka5/episodes/q54';
import {Q64} from './ka5/episodes/q64';
import {Q55} from './ka5/episodes/q55';
import {Q65} from './ka5/episodes/q65';
import {Q56} from './ka5/episodes/q56';
import {Q66} from './ka5/episodes/q66';
import {Q57} from './ka5/episodes/q57';
import {Q67} from './ka5/episodes/q67';
import {Q68} from './ka5/episodes/q68';
import {Q95} from './ka5/episodes/q95';
import {Q85} from './ka5/episodes/q85';
import {MOVE6, MOVE7, MOVECHK} from './ka5/episodes/style_move';
import {Q85C} from './ka5/episodes/q85c';
import {Q86} from './ka5/episodes/q86';
import {Q89} from './ka5/episodes/q89';
import {Q87} from './ka5/episodes/q87';
import {Q90} from './ka5/episodes/q90';
import {Q69} from './ka5/episodes/q69';
import {Q91} from './ka5/episodes/q91';
import {Q70} from './ka5/episodes/q70';
import {Q92} from './ka5/episodes/q92';
import {Q71} from './ka5/episodes/q71';
import {Q93} from './ka5/episodes/q93';
import {Q96} from './ka5/episodes/q96';
import {Q94} from './ka5/episodes/q94';
import {LF05} from './ka5/episodes/lf05';
import {JUDAS4} from './ka5/episodes/judas4';
import {Q99} from './ka5/episodes/q99';
import {Q100} from './ka5/episodes/q100';
import {Q101} from './ka5/episodes/q101';
import {Q102} from './ka5/episodes/q102';
import {Q103} from './ka5/episodes/q103';
import {Q104} from './ka5/episodes/q104';
import {Q106} from './ka5/episodes/q106';
import {Q105} from './ka5/episodes/q105';
import {Q108} from './ka5/episodes/q108';
import {Q109} from './ka5/episodes/q109';
import {Q107} from './ka5/episodes/q107';
import {Q110} from './ka5/episodes/q110';
import {LF11} from './ka5/episodes/lf11';
import {Q97} from './ka5/episodes/q97';
import {Q98} from './ka5/episodes/q98';
import {SPRINT_A} from './ka5/episodes/sprint_a';
import {JUDAS} from './ka5/episodes/judas';
import {RC_TEST} from './ka5/episodes/rc_test';
import {LF09} from './ka5/episodes/lf09';
import {LF10} from './ka5/episodes/lf10';
import {Q88} from './ka5/episodes/q88';
import {LF04} from './ka5/episodes/lf04';
import {Q58} from './ka5/episodes/q58';
import {LF02} from './ka5/episodes/lf02';
import {LF03} from './ka5/episodes/lf03';
import {MODERN_TEST} from './ka5/episodes/modern_test';
import {CastSheet} from './ka5/CastSheet';
import {CastCompare} from './ka5/CastCompare';
const EPS: Record<string, any> = {lf11: LF11, q109: Q109, q110: Q110, q108: Q108, q107: Q107, ryr: RYR, q61: Q61, q53: Q53, q62: Q62, q84: Q84, lf01: LF01, q63: Q63, q54: Q54, q64: Q64, q55: Q55, q65: Q65, q56: Q56, q66: Q66, q57: Q57, q67: Q67, modern_test: MODERN_TEST, q58: Q58, lf02: LF02, lf03: LF03, q68: Q68, q95: Q95, q85: Q85, style_move6: MOVE6, style_move7: MOVE7, style_movechk: MOVECHK, q85c: Q85C, q88: Q88, lf04: LF04, q86: Q86, q89: Q89, q87: Q87, q90: Q90, lf09: LF09, q69: Q69, q91: Q91, q70: Q70, q92: Q92, q71: Q71, q93: Q93, q96: Q96, q94: Q94, lf05: LF05, q97: Q97, q98: Q98, sprint_a: SPRINT_A, judas: JUDAS, rc_test: RC_TEST, judas4: JUDAS4, q99: Q99, q100: Q100, q101: Q101, q102: Q102, q103: Q103, q104: Q104, q106: Q106, q105: Q105, lf10: LF10};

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
  <Composition id="Episode" component={((p: any) => { (globalThis as any).KAQ = p.q ?? {}; return <EpisodeView ep={EPS[p.ep]} />; }) as any} durationInFrames={total(RYR)} fps={30} width={1080} height={1920}
    defaultProps={{ep: 'ryr'}} calculateMetadata={({props}: any) => ({durationInFrames: total(EPS[props.ep])})} />
  {/* EpisodeWide (12 Dec 2026): the same KA v5 engine in 16:9 1920x1080 for long-form YouTube episodes */}
  <Composition id="EpisodeWide" component={((p: any) => { (globalThis as any).KAQ = p.q ?? {}; return <EpisodeView ep={EPS[p.ep]} />; }) as any} durationInFrames={total(RYR)} fps={30} width={1920} height={1080}
    defaultProps={{ep: 'lf01'}} calculateMetadata={({props}: any) => ({durationInFrames: total(EPS[props.ep])})} />
  <Composition id="CastCompare" component={CastCompare as any} durationInFrames={1} fps={30} width={2400} height={1350} defaultProps={{who: 'jesus', mode: 'turn', rig: 'v7'}} />
  <Composition id="CastSheet" component={CastSheet as any} durationInFrames={1} fps={30} width={2400} height={1350} defaultProps={{who: 'jesus', mode: 'turn'}} />
</>);
