import { AbsoluteFill, Sequence } from 'remotion';
import { Backdrop } from './components/Backdrop';
import { useFonts } from './components/Fonts';
import { SCENES } from './config';
import { Dashboard } from './scenes/Dashboard';
import { Goals } from './scenes/Goals';
import { Hook } from './scenes/Hook';
import { Logo } from './scenes/Logo';
import { Payoff } from './scenes/Payoff';
import { Problem } from './scenes/Problem';

const ORDER = [
  ['hook', Hook],
  ['problem', Problem],
  ['dashboard', Dashboard],
  ['goals', Goals],
  ['payoff', Payoff],
  ['logo', Logo],
] as const;

export const Launch = () => {
  useFonts();
  let from = 0;
  return (
    <AbsoluteFill>
      <Backdrop />
      {ORDER.map(([key, Scene]) => {
        const at = from;
        from += SCENES[key];
        return (
          <Sequence key={key} from={at} durationInFrames={SCENES[key]} name={key}>
            <Scene />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
