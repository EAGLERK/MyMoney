import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { At, Camera } from '../components/Camera';
import { C, COPY, SANS, SCENES, SERIF } from '../config';
import { drift, easeOut, pop, tween } from '../motion';

export const Logo = () => {
  const f = useCurrentFrame();
  const len = SCENES.logo;
  const mark = pop(f, 0, 12);
  const reveal = tween(f, 14, 50, 0, 1, easeOut); // wordmark wipes on after the mark
  const cta = pop(f, 100);
  const words = COPY.tagline.split(' ');
  return (
    <AbsoluteFill style={{ opacity: tween(f, 0, 12, 0, 1) }}>
      <Camera scale={1 + tween(f, 0, len, 0, 0.06)}>
        <At y={-110 + drift(f, 3, 280)}>
          <div style={{ width: 680, height: 224, transform: `scale(${0.85 + 0.15 * mark})`, clipPath: `inset(0 ${100 - (34 + 66 * reveal)}% 0 0)` }}>
            <Img src={staticFile('brand/logo-light.svg')} style={{ width: 680, height: 224 }} />
          </div>
        </At>
        <At y={90}>
          <div style={{ display: 'flex', gap: 18, fontFamily: SERIF, fontSize: 76, color: C.text, whiteSpace: 'nowrap' }}>
            {words.map((w, i) => {
              const p = pop(f, 56 + i * 4);
              return <span key={i} style={{ display: 'inline-block', opacity: Math.min(1, p * 1.4), transform: `translateY(${30 * (1 - p)}px)` }}>{w}</span>;
            })}
          </div>
        </At>
        <At y={240 + drift(f, 3, 220)}>
          <div style={{ fontFamily: SANS, fontSize: 38, fontWeight: 600, color: '#fff', background: C.accent, padding: '20px 48px', borderRadius: 999, opacity: Math.min(1, cta * 1.5), transform: `scale(${0.8 + 0.2 * cta})`, boxShadow: '0 16px 40px rgba(13,122,78,0.3)' }}>{COPY.cta}</div>
        </At>
      </Camera>
    </AbsoluteFill>
  );
};
