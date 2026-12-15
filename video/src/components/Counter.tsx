import { tween, easeOut } from '../motion';

/** Counts from `from` to `to` over ~1 s (60 frames), ease-out. Never jumps in one frame. */
export const countValue = (f: number, start: number, to: number, from = 0, len = 60) => tween(f, start, start + len, from, to, easeOut);
