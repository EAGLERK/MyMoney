import { Composition } from 'remotion';
import { Launch } from './Launch';
import { FPS, HEIGHT, TOTAL, WIDTH } from './config';

export const Root = () => (
  <Composition id="Launch" component={Launch} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
);
