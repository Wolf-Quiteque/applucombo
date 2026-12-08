import { Composition } from 'remotion';
import { Intro } from './Intro';
import { FPS, TOTAL_FRAMES } from './timeline';

export const RemotionRoot = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="IntroLandscape" component={Intro} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
  </>
);
