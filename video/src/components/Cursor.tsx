import { interpolate } from 'remotion';
import { easeInOut, press } from '../motion';

type P = { x: number; y: number };

/**
 * A hand-like cursor: travels on a quadratic arc (control point 15% of the distance off the straight line),
 * eases in and out, settles with a small overshoot, and presses on click.
 */
export const Cursor = ({ f, from, to, start, end, clickAt, appear = start - 12, hideAt }: { f: number; from: P; to: P; start: number; end: number; clickAt?: number; appear?: number; hideAt?: number }) => {
  const raw = interpolate(f, [start, end], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut });
  // overshoot then settle over 10 frames after arrival
  const settle = interpolate(f, [end, end + 5, end + 10], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const c = { x: (from.x + to.x) / 2 - (dy / dist) * dist * 0.15, y: (from.y + to.y) / 2 + (dx / dist) * dist * 0.15 };
  const t = raw;
  const x = (1 - t) ** 2 * from.x + 2 * (1 - t) * t * c.x + t ** 2 * to.x + (dx / dist) * settle * 5;
  const y = (1 - t) ** 2 * from.y + 2 * (1 - t) * t * c.y + t ** 2 * to.y + (dy / dist) * settle * 5;
  const s = clickAt === undefined ? 1 : press(f, clickAt) * (f >= clickAt && f < clickAt + 8 ? 0.94 : 1);
  const o = interpolate(f, [appear, appear + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    (hideAt === undefined ? 1 : interpolate(f, [hideAt, hideAt + 12], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: '4px 4px', opacity: o, zIndex: 50 }}>
      <svg width="40" height="46" viewBox="0 0 20 23" style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))' }}>
        <path d="M2 1.5 L2 18.5 L6.4 14.4 L9.3 21 L12.4 19.6 L9.6 13.2 L15.6 13 Z" fill="#0a0a0a" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
