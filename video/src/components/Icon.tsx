import { staticFile } from 'remotion';

/** The app's Figma icons, painted through a mask so they take any colour (as in the app). */
export const Icon = ({ name, size = 28, color = 'currentColor' }: { name: string; size?: number; color?: string }) => {
  const url = `url(${staticFile(`brand/${name}.svg`)})`;
  return <span style={{ display: 'inline-block', width: size, height: size, background: color, WebkitMaskImage: url, maskImage: url, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center', flex: 'none' }} />;
};
