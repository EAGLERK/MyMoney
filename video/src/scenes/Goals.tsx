import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { At, Camera } from '../components/Camera';
import { countValue } from '../components/Counter';
import { Cursor } from '../components/Cursor';
import { C, COPY, SANS, SCENES, SERIF, rupees } from '../config';
import { drift, easeIn, easeInOut, exitOut, pop, press, tween } from '../motion';

const GOALS: [string, string, string][] = [
  ['goal-car', 'Car', `${rupees(COPY.goalDownPayment)} down payment`],
  ['goal-house', 'House', `${rupees(1500000)} down payment`],
  ['goal-bike', 'Bike', `${rupees(180000)} by 2027`],
];

export const Goals = () => {
  const f = useCurrentFrame();
  const len = SCENES.goals;
  const out = exitOut(f, len);
  const CLICK = 118;
  const others = 1 - tween(f, 124, 146, 0, 1, easeIn); // house and bike leave, 60% of an entrance
  const move = tween(f, 126, 170, 0, 1, easeInOut); // car slides left
  const panel = pop(f, 150);
  const ready = pop(f, 250, 12);
  const caption = (i: number) => pop(f, 8 + i * 6);

  return (
    <AbsoluteFill style={{ opacity: out, transform: `scale(${0.97 + 0.03 * out})` }}>
      <Camera scale={1 + tween(f, 0, len, 0, 0.03) + 0.04 * tween(f, 140, 200, 0, 1, easeInOut)} oy={40}>
        <At y={-395}>
          <div style={{ display: 'flex', gap: 22, fontFamily: SERIF, fontSize: 88, color: C.text, whiteSpace: 'nowrap' }}>
            {['Plan the car.', 'The house.', 'The bike.'].map((w, i) => (
              <span key={w} style={{ display: 'inline-block', opacity: Math.min(1, caption(i) * 1.4), transform: `translateY(${36 * (1 - caption(i))}px)` }}>{w}</span>
            ))}
          </div>
        </At>

        {GOALS.map(([img, title, sub], i) => {
          const p = pop(f, 22 + i * 4);
          const isCar = i === 0;
          const x = isCar ? -460 + (-340 + 460) * move : (i - 0) * 460 - 460;
          const o = isCar ? 1 : others;
          const s = isCar ? press(f, CLICK) * (1 + 0.08 * move) : 1 - 0.1 * (1 - others);
          return (
            <At key={img} x={x + (isCar ? 0 : 60 * (1 - others))} y={60 + 60 * (1 - p) + drift(f, 4, 260, i * 40)} style={{ opacity: Math.min(1, p * 1.5) * o }}>
              <div style={{ width: 400, height: 470, background: '#fff', borderRadius: 28, border: `1px solid ${isCar && f >= CLICK ? C.accent : C.border}`, boxShadow: '0 24px 60px rgba(0,0,0,0.08)', transform: `scale(${s})`, fontFamily: SANS, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 30, boxSizing: 'border-box' }}>
                <div style={{ height: 270, display: 'flex', alignItems: 'center' }}>
                  <Img src={staticFile(`brand/${img}.png`)} style={{ maxWidth: 300, maxHeight: 250 }} />
                </div>
                <div style={{ fontSize: 40, fontWeight: 700, marginTop: 18, letterSpacing: '-0.02em' }}>{title}</div>
                <div style={{ fontSize: 23, color: C.text2, marginTop: 6 }}>{sub}</div>
              </div>
            </At>
          );
        })}

        {/* the plan for the car */}
        <At x={260 + 60 * (1 - panel)} y={60} style={{ opacity: Math.min(1, panel * 1.5) }}>
          <div style={{ width: 660, background: '#fff', borderRadius: 28, border: `1px solid ${C.border}`, boxShadow: '0 24px 60px rgba(0,0,0,0.1)', padding: '40px 46px', boxSizing: 'border-box', fontFamily: SANS, transform: `scale(${0.94 + 0.06 * panel})` }}>
            <div style={{ fontSize: 24, color: C.text2, fontWeight: 500 }}>Down payment</div>
            <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{rupees(countValue(f, 164, COPY.goalDownPayment))}</div>
            <div style={{ fontSize: 24, color: C.text2, fontWeight: 500, marginTop: 26 }}>Save each month</div>
            <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: '-0.03em', color: C.accent, fontVariantNumeric: 'tabular-nums' }}>{rupees(countValue(f, 176, COPY.goalMonthly))}</div>
            <div style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px', background: C.mint, borderRadius: 16, opacity: Math.min(1, ready * 1.5), transform: `translateY(${20 * (1 - ready)}px)` }}>
              <svg width="44" height="44" viewBox="0 0 44 44" style={{ transform: `scale(${ready})`, flex: 'none' }}>
                <circle cx="22" cy="22" r="22" fill={C.accent} />
                <path d="M12 23 L19 30 L32 15" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="34" strokeDashoffset={34 * (1 - tween(f, 256, 280, 0, 1))} />
              </svg>
              <span style={{ fontSize: 30, fontWeight: 600, color: C.deep }}>{COPY.goalReady}</span>
            </div>
          </div>
        </At>

        <Cursor f={f} from={{ x: 380, y: 440 }} to={{ x: -440, y: 150 }} start={70} end={112} clickAt={CLICK} hideAt={136} />
      </Camera>
    </AbsoluteFill>
  );
};
