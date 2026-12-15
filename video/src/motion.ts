import { Easing, interpolate, spring } from 'remotion';
import { FPS } from './config';

export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
export const easeIn = Easing.bezier(0.55, 0, 1, 0.45);

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Eased value between two frames. */
export const tween = (f: number, from: number, to: number, a: number, b: number, easing = easeInOut) =>
  interpolate(f, [from, to], [a, b], { ...clamp, easing });

/** Entrance with a slight overshoot (about 30 frames). 0 → 1, peaks a little above 1. */
export const pop = (f: number, delay = 0, damping = 14) =>
  spring({ frame: f - delay, fps: FPS, config: { damping, stiffness: 140, mass: 1 } });

/** Exit at the end of a scene: 1 → 0 over `len` frames, ease-in (60% of a 30-frame entrance). */
export const exitOut = (f: number, sceneLen: number, len = 18) => tween(f, sceneLen - len, sceneLen, 1, 0, easeIn);

/** Click press: 1 → 0.96 → 1 over 8 frames starting at `at`. */
export const press = (f: number, at: number) =>
  interpolate(f, [at, at + 4, at + 8], [1, 0.96, 1], { ...clamp, easing: easeInOut });

/** Slow drift so nothing ever fully stops. */
export const drift = (f: number, amp = 4, period = 240, phase = 0) => Math.sin(((f + phase) / period) * Math.PI * 2) * amp;
