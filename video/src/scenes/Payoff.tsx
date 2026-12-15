import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { At, Camera } from '../components/Camera';
import { C, COPY, SANS, SCENES } from '../config';
import { drift, exitOut, pop, tween } from '../motion';

export const Payoff = () => {
  const f = useCurrentFrame();
  const len = SCENES.payoff;
  const out = exitOut(f, len);
  const m = pop(f, 0, 11);
  return (
    <AbsoluteFill style={{ opacity: out, transform: `scale(${0.97 + 0.03 * out})` }}>
      <Camera scale={1 + tween(f, 0, len, 0, 0.04)}>
        <At x={-360} y={10 + 80 * (1 - m) + drift(f, 8, 160)}>
          <Img src={staticFile('brand/mascot-happy.svg')} style={{ width: 400, transform: `scale(${0.6 + 0.4 * m}) rotate(${drift(f, 2.5, 200)}deg)`, opacity: Math.min(1, m * 1.5) }} />
        </At>
        <At x={250} y={0}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 34, fontFamily: SANS }}>
            {COPY.payoffTicks.map((t, i) => {
              const p = pop(f, 26 + i * 12);
              const draw = tween(f, 30 + i * 12, 52 + i * 12, 0, 1);
              return (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 26, opacity: Math.min(1, p * 1.5), transform: `translateX(${50 * (1 - p)}px)`, whiteSpace: 'nowrap' }}>
                  <svg width="64" height="64" viewBox="0 0 44 44" style={{ flex: 'none', transform: `scale(${0.6 + 0.4 * p})` }}>
                    <circle cx="22" cy="22" r="22" fill={C.accent} />
                    <path d="M12 23 L19 30 L32 15" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="34" strokeDashoffset={34 * (1 - draw)} />
                  </svg>
                  <span style={{ fontSize: 62, fontWeight: 600, letterSpacing: '-0.02em', color: C.text }}>{t}</span>
                </div>
              );
            })}
          </div>
        </At>
      </Camera>
    </AbsoluteFill>
  );
};
