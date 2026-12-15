import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { At, Camera } from '../components/Camera';
import { C, COPY, SANS, SCENES, SERIF } from '../config';
import { drift, easeOut, exitOut, pop, tween } from '../motion';

const CELLS = [
  ['Date', 'Description', 'Debit', 'Credit', 'Balance', 'Category', 'Note'],
  ['01/10', 'UPI/SWIGGY/88213', '412', '', '41,288', '??', ''],
  ['01/10', 'NEFT RENT OCT', '18,000', '', '23,288', 'Rent?', 'split?'],
  ['02/10', 'AMZN PAY IN', '2,349', '', '20,939', '', '#VALUE!'],
  ['03/10', 'UBER BV', '286', '', '20,653', 'Travel', ''],
  ['05/10', 'SALARY CR', '', '1,24,000', '1,44,653', '', ''],
  ['06/10', 'BBNOW 5521', '3,120', '', '1,41,533', 'Food??', '#REF!'],
  ['07/10', 'MYNTRA', '4,299', '', '1,37,234', '', 'return?'],
  ['08/10', 'POS 4471 PETROL', '2,500', '', '1,34,734', '', ''],
];
const W = 150;
const H = 54;
// deterministic "random" offsets so every render is identical
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5;
};

export const Problem = () => {
  const f = useCurrentFrame();
  const len = SCENES.problem;
  const out = exitOut(f, len);
  const mess = tween(f, 20, 110, 0, 1, easeOut);
  const mascot = pop(f, 100, 12);
  return (
    <AbsoluteFill style={{ opacity: out, transform: `scale(${0.97 + 0.03 * out})` }}>
      <Camera x={tween(f, 0, len, 90, -90)} scale={1.02 + tween(f, 0, len, 0, 0.03)}>
        <At y={-90} style={{ opacity: tween(f, 0, 16, 0, 1) }}>
          <div style={{ position: 'relative', width: W * 7, height: H * CELLS.length, fontFamily: SANS, fontSize: 22 }}>
            {CELLS.flatMap((row, r) =>
              row.map((cell, c) => {
                const i = r * 7 + c;
                const bad = /\?|#/.test(cell);
                const dx = rnd(i, 1) * 70 * mess;
                const dy = rnd(i, 2) * 34 * mess + drift(f, 2, 200, i * 13);
                const rot = rnd(i, 3) * 9 * mess;
                return (
                  <div key={i} style={{ position: 'absolute', left: c * W, top: r * H, width: W - 2, height: H - 2, transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, background: r === 0 ? '#ececec' : bad ? '#fdf3e7' : '#fff', border: `1px solid ${bad ? '#f0c99a' : C.border}`, color: bad ? C.warn : r === 0 ? C.text : C.text2, fontWeight: r === 0 ? 600 : 400, display: 'flex', alignItems: 'center', padding: '0 12px', overflow: 'hidden', whiteSpace: 'nowrap', boxSizing: 'border-box' }}>
                    {cell}
                  </div>
                );
              }),
            )}
          </div>
        </At>

        {/* the mascot peeks in from the right, worried */}
        <At x={1120 - 420 * Math.min(mascot, 1.05)} y={-120 + drift(f, 8, 180)}>
          <Img src={staticFile('brand/mascot-anxious.svg')} style={{ width: 250, transform: `rotate(${-8 + drift(f, 3, 150)}deg)` }} />
        </At>

        {/* Statements. Spreadsheets. Guesswork. */}
        <At y={330}>
          <div style={{ display: 'flex', gap: 30, fontFamily: SERIF, fontSize: 104, color: C.text, whiteSpace: 'nowrap' }}>
            {COPY.problemWords.map((w, i) => {
              const p = pop(f, 40 + i * 36);
              return <span key={w} style={{ display: 'inline-block', opacity: Math.min(1, p * 1.4), transform: `translateY(${40 * (1 - p)}px)`, fontStyle: i === 2 ? 'italic' : 'normal', color: i === 2 ? C.warn : C.text }}>{w}</span>;
            })}
          </div>
        </At>
      </Camera>
    </AbsoluteFill>
  );
};
