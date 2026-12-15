import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C } from '../config';
import { drift } from '../motion';

/** Soft green light behind every scene, drifting slowly (parallax layer). */
export const Backdrop = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.surface2, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 1400, height: 1400, borderRadius: '50%', left: -420 + drift(f, 60, 900), top: -700 + drift(f, 40, 700, 100), background: `radial-gradient(circle, ${C.light}33 0%, transparent 62%)` }} />
      <div style={{ position: 'absolute', width: 1200, height: 1200, borderRadius: '50%', right: -380 + drift(f, 50, 800, 300), bottom: -640 + drift(f, 30, 1000), background: `radial-gradient(circle, ${C.mid}22 0%, transparent 62%)` }} />
    </AbsoluteFill>
  );
};
