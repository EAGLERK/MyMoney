import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { At, Camera } from '../components/Camera';
import { countValue } from '../components/Counter';
import { Cursor } from '../components/Cursor';
import { Icon } from '../components/Icon';
import { C, COPY, SANS, SCENES, SERIF, rupees } from '../config';
import { drift, easeIn, easeInOut, easeOut, exitOut, pop, press, tween } from '../motion';

// Dashboard is drawn at 1600 × 900 (frame coordinates, origin top-left) and shown at K scale, centred at y = OY.
const K = 0.82;
const OY = -50;
const BTN = { x: 1250, y: 55, w: 310, h: 64 }; // Import button in frame coordinates
const toCanvas = (x: number, y: number) => ({ x: (x - 800) * K, y: (y - 450) * K + OY });

const NAV = [['nav-dashboard', 'Dashboard'], ['nav-transactions', 'Transactions'], ['nav-goals', 'Goals'], ['nav-notes', 'Notes'], ['nav-settings', 'Settings']];

const Card = ({ x, y, w, h, children, style }: { x: number; y: number; w: number; h: number; children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: '#fff', border: `1px solid ${C.border}`, borderRadius: 20, boxSizing: 'border-box', padding: 26, ...style }}>{children}</div>
);

export const Dashboard = () => {
  const f = useCurrentFrame();
  const len = SCENES.dashboard;
  const out = exitOut(f, len);
  const enter = pop(f, 0);
  const CLICK = 92;

  // camera: push toward the Import button for the click, then ease back out
  const zin = tween(f, 40, 92, 0, 1, easeInOut);
  const zout = tween(f, 118, 172, 0, 1, easeInOut);
  const k = zin * (1 - zout);
  const btn = toCanvas(BTN.x + BTN.w / 2, BTN.y + BTN.h / 2);

  const empty = 1 - tween(f, 110, 126, 0, 1, easeIn);
  const chipIn = pop(f, CLICK + 4);
  const chipFly = tween(f, 118, 150, 0, 1, easeInOut);
  const chipGone = tween(f, 142, 156, 1, 0, easeIn);

  const stats: [string, number, (n: number) => string, string][] = [
    ['Income', COPY.income, rupees, C.text],
    ['Spend', COPY.spent, rupees, C.text],
    ['Savings rate', COPY.savingsRate, (n) => `${Math.round(n)}%`, C.accent],
  ];
  const max = Math.max(...COPY.categories.map((c) => c[1]));
  const caption = pop(f, 262);

  return (
    <AbsoluteFill style={{ opacity: out, transform: `scale(${0.97 + 0.03 * out})` }}>
      <Camera scale={(1 + 0.3 * k) * (1 + tween(f, 0, len, 0, 0.03))} ox={btn.x} oy={btn.y} x={-k * btn.x * 0.2} y={-k * btn.y * 0.6}>
        <At y={OY + 40 * (1 - enter) + drift(f, 3, 300)} style={{ opacity: Math.min(1, enter * 1.5) }}>
          <div style={{ position: 'relative', width: 1600, height: 900, transform: `scale(${K * (0.94 + 0.06 * enter)})`, background: '#fff', borderRadius: 28, boxShadow: '0 40px 90px rgba(0,0,0,0.12)', overflow: 'hidden', fontFamily: SANS, color: C.text }}>
            {/* sidebar */}
            <div style={{ position: 'absolute', left: 0, top: 0, width: 300, height: 900, borderRight: `1px solid ${C.border}`, padding: '34px 22px', boxSizing: 'border-box' }}>
              <Img src={staticFile('brand/logo-light.svg')} style={{ width: 170, height: 56, marginLeft: 12 }} />
              <div style={{ marginTop: 44, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {NAV.map(([icon, label], i) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', borderRadius: 14, fontSize: 24, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? C.text : C.text2, background: i === 0 ? C.surface2 : 'transparent', boxShadow: i === 0 ? '0 0 4px rgba(0,0,0,0.25)' : 'none' }}>
                    <Icon name={icon} size={26} />{label}
                  </div>
                ))}
              </div>
            </div>

            {/* top bar */}
            <div style={{ position: 'absolute', left: 340, top: 55, width: 520, height: 64, border: `1px solid ${C.border}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', boxSizing: 'border-box', color: C.muted, fontSize: 22 }}>
              <Icon name="search" size={24} />Search a transaction...
            </div>
            <div style={{ position: 'absolute', left: BTN.x, top: BTN.y, width: BTN.w, height: BTN.h, borderRadius: 14, background: C.accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontSize: 23, fontWeight: 600, transform: `scale(${press(f, CLICK)})`, boxShadow: f >= CLICK && f < CLICK + 20 ? `0 0 0 ${tween(f, CLICK, CLICK + 20, 0, 14)}px ${C.light}${Math.round(tween(f, CLICK, CLICK + 20, 120, 0)).toString(16).padStart(2, '0')}` : 'none' }}>
              <Icon name="import" size={26} color="#fff" />Import statement
            </div>

            {/* title */}
            <div style={{ position: 'absolute', left: 340, top: 160 }}>
              <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-0.02em' }}>Overview</div>
              <div style={{ fontSize: 22, color: C.text2, marginTop: 4 }}>October 2026</div>
            </div>

            {/* empty state before the import */}
            <Card x={340} y={290} w={1220} h={220} style={{ opacity: empty, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <div style={{ fontSize: 30, fontWeight: 600 }}>Nothing here yet</div>
              <div style={{ fontSize: 22, color: C.text2 }}>Import a statement and this page fills in.</div>
            </Card>

            {/* stat cards, staggered */}
            {stats.map(([label, value, fmt, color], i) => {
              const p = pop(f, 150 + i * 4);
              const v = countValue(f, 158 + i * 4, value);
              return (
                <Card key={label} x={340 + i * 415} y={290 + 40 * (1 - p)} w={390} h={170} style={{ opacity: Math.min(1, p * 1.5) }}>
                  <div style={{ fontSize: 22, color: C.text2, fontWeight: 500 }}>{label}</div>
                  <div style={{ fontSize: 54, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 14, color, fontVariantNumeric: 'tabular-nums' }}>{fmt(v)}</div>
                </Card>
              );
            })}

            {/* spending by category */}
            {(() => {
              const p = pop(f, 196);
              return (
                <Card x={340} y={490 + 40 * (1 - p)} w={1220} h={370} style={{ opacity: Math.min(1, p * 1.5) }}>
                  <div style={{ fontSize: 26, fontWeight: 600 }}>Spending by category</div>
                  <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {COPY.categories.map(([name, amt], i) => {
                      const g = tween(f, 212 + i * 4, 252 + i * 4, 0, 1, easeOut);
                      const shade = [C.deep, C.mid, C.light][i % 3];
                      return (
                        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 21 }}>
                          <span style={{ width: 120, color: C.text2 }}>{name}</span>
                          <div style={{ flex: 1, height: 26, background: C.surface2, borderRadius: 8 }}>
                            <div style={{ width: `${(amt / max) * 100 * g}%`, height: '100%', background: shade, borderRadius: 8 }} />
                          </div>
                          <span style={{ width: 130, textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>{rupees(amt * g)}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              );
            })()}

            {/* the statement file, out of the button and into the page */}
            {chipIn > 0 && chipGone > 0 && (
              <div style={{ position: 'absolute', left: BTN.x - 40 + (950 - BTN.x + 40) * chipFly, top: BTN.y + 90 + (360 - BTN.y - 90) * chipFly, opacity: Math.min(1, chipIn) * chipGone, transform: `scale(${(0.8 + 0.2 * chipIn) * (1.25 - 0.3 * chipFly)})`, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', background: '#fff', border: `1px solid ${C.border}`, borderRadius: 14, boxShadow: '0 14px 40px rgba(0,0,0,0.14)', fontSize: 22, fontWeight: 500 }}>
                <Icon name="file" size={26} color={C.accent} />statement-oct.csv
              </div>
            )}

            <Cursor f={f} from={{ x: 1180 - 800, y: 820 - 450 }} to={{ x: BTN.x + BTN.w / 2 - 800 + 20, y: BTN.y + BTN.h / 2 - 450 + 8 }} start={42} end={86} clickAt={CLICK} hideAt={140} />
          </div>
        </At>

        <At y={440}>
          <div style={{ fontFamily: SERIF, fontSize: 80, color: C.text, whiteSpace: 'nowrap', opacity: Math.min(1, caption * 1.4), transform: `translateY(${36 * (1 - caption)}px)` }}>{COPY.dashCaption}</div>
        </At>
      </Camera>
    </AbsoluteFill>
  );
};
