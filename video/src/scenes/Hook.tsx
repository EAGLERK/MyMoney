import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { At, Camera } from '../components/Camera';
import { countValue } from '../components/Counter';
import { C, COPY, SANS, SCENES, SERIF, rupees } from '../config';
import { drift, easeIn, exitOut, pop, tween } from '../motion';

const ROWS: [string, string, number][] = [
  ['01 Oct', 'UPI / Swiggy', 412], ['01 Oct', 'Rent transfer', 18000], ['02 Oct', 'Amazon Pay', 2349], ['03 Oct', 'Uber trip', 286],
  ['03 Oct', 'Netflix', 649], ['04 Oct', 'BigBasket', 3120], ['05 Oct', 'UPI / Zomato', 538], ['06 Oct', 'Electricity bill', 1840],
  ['07 Oct', 'Myntra', 4299], ['08 Oct', 'Petrol', 2500], ['09 Oct', 'UPI / Chai point', 120], ['10 Oct', 'Airtel recharge', 599],
  ['11 Oct', 'IndiGo', 6420], ['12 Oct', 'Movie tickets', 780], ['13 Oct', 'UPI / Blinkit', 965], ['14 Oct', 'Gym', 1500],
  ['15 Oct', 'Zara', 3890], ['16 Oct', 'UPI / Swiggy', 655], ['17 Oct', 'Pharmacy', 410], ['18 Oct', 'Ola trip', 342],
  ['19 Oct', 'Spotify', 119], ['20 Oct', 'Croma', 7999], ['21 Oct', 'UPI / Zomato', 702], ['22 Oct', 'Dinner out', 2860],
];

export const Hook = () => {
  const f = useCurrentFrame();
  const len = SCENES.hook;
  const out = exitOut(f, len);
  const scroll = tween(f, 0, 220, 0, -1180, easeIn);
  const card = pop(f, 8);
  const amount = countValue(f, 22, COPY.spent);
  return (
    <AbsoluteFill style={{ opacity: out, transform: `scale(${0.97 + 0.03 * out})` }}>
      <Camera scale={1 + tween(f, 0, len, 0, 0.06)}>
        {/* the statement, scrolling past faster and faster */}
        <At y={drift(f, 4, 300)}>
          <div style={{ width: 980, height: 1180, overflow: 'hidden', opacity: tween(f, 0, 20, 0, 0.5), maskImage: 'linear-gradient(transparent, #000 18%, #000 82%, transparent)' }}>
            <div style={{ transform: `translateY(${scroll}px)`, fontFamily: SANS, fontSize: 30, color: C.text2 }}>
              {[...ROWS, ...ROWS].map(([d, what, amt], i) => (
                <div key={i} style={{ display: 'flex', gap: 40, padding: '18px 36px', borderBottom: `1px solid ${C.border}`, background: '#fff' }}>
                  <span style={{ width: 120, color: C.muted }}>{d}</span>
                  <span style={{ flex: 1 }}>{what}</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums', color: C.text }}>−{rupees(amt)}</span>
                </div>
              ))}
            </div>
          </div>
        </At>
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(245,245,245,0.96) 30%, rgba(245,245,245,0) 100%)' }} />

        {/* counter */}
        <At y={150 + 40 * (1 - card) + drift(f, 3, 260)} style={{ opacity: Math.min(1, card) }}>
          <div style={{ fontFamily: SANS, background: '#fff', border: `1px solid ${C.border}`, borderRadius: 24, padding: '22px 44px', boxShadow: '0 20px 50px rgba(0,0,0,0.08)', textAlign: 'center', transform: `scale(${0.9 + 0.1 * card})` }}>
            <div style={{ fontSize: 26, color: C.text2, fontWeight: 500 }}>{COPY.spentLabel}</div>
            <div style={{ fontSize: 76, fontWeight: 700, color: C.text, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>{rupees(amount)}</div>
          </div>
        </At>

        {/* headline, word by word */}
        <At y={-90}>
          <div style={{ display: 'flex', gap: 34, fontFamily: SERIF, fontSize: 160, color: C.text, whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>
            {COPY.hookHeadline.map((w, i) => {
              const p = pop(f, 70 + i * 6);
              return <span key={i} style={{ display: 'inline-block', opacity: Math.min(1, p * 1.4), transform: `translateY(${50 * (1 - p)}px)` }}>{w}</span>;
            })}
          </div>
        </At>
      </Camera>
    </AbsoluteFill>
  );
};
