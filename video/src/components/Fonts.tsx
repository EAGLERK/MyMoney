import { useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

const faces: [string, string, Record<string, string>][] = [
  ...(['400', '500', '600', '700'] as const).flatMap((w) => [
    ['Inter', `fonts/inter-latin-${w}-normal.woff2`, { weight: w, unicodeRange: LATIN }] as [string, string, Record<string, string>],
    ['Inter', `fonts/inter-latin-ext-${w}-normal.woff2`, { weight: w, unicodeRange: LATIN_EXT }] as [string, string, Record<string, string>],
  ]),
  ['Instrument Serif', 'fonts/instrument-serif-latin-400-normal.woff2', { weight: '400' }],
  ['Instrument Serif', 'fonts/instrument-serif-latin-400-italic.woff2', { weight: '400', style: 'italic' }],
];

let loading: Promise<unknown> | null = null;

/** Blocks the first frame until every face (including ₹) is loaded, so no fallback font is ever rendered. */
export const useFonts = () => {
  const [handle] = useState(() => delayRender('Loading fonts'));
  if (!loading) {
    loading = Promise.all(
      faces.map(async ([family, file, desc]) => {
        const face = new FontFace(family, `url(${staticFile(file)}) format('woff2')`, desc);
        await face.load();
        (document.fonts as unknown as { add(f: FontFace): void }).add(face);
      }),
    ).then(() => Promise.all([document.fonts.load("600 40px Inter", '₹0'), document.fonts.load("400 40px 'Instrument Serif'")])).then(() => document.fonts.ready);
  }
  loading.then(() => continueRender(handle), (e) => { throw e; });
};
