import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';

/** One camera per scene. x/y move the world (px from centre), scale zooms around (ox, oy) in canvas px from centre. */
export const Camera = ({ scale = 1, x = 0, y = 0, ox = 0, oy = 0, children }: { scale?: number; x?: number; y?: number; ox?: number; oy?: number; children: ReactNode }) => (
  <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, transformOrigin: `calc(50% + ${ox}px) calc(50% + ${oy}px)` }}>
    {children}
  </AbsoluteFill>
);

/** Places children by their centre, measured from the canvas centre. */
export const At = ({ x = 0, y = 0, children, style }: { x?: number; y?: number; children: ReactNode; style?: React.CSSProperties }) => (
  <div style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`, ...style }}>{children}</div>
);
