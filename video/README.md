# MyMoney launch video

A 30-second promo (1920 × 1080, 60 fps, H.264) built in code with [Remotion](https://www.remotion.dev). It is a separate package: nothing here is part of the app build.

```bash
cd video
npm install
npm run studio   # preview and scrub in the browser
npm run render   # writes out/mymoney-launch.mp4
npm run still -- out/frame.png --frame=870   # one frame, for checks
```

- **Edit copy, numbers, colours and scene lengths in `src/config.ts`.** Scene lengths must add up to 1800 frames.
- Scenes live in `src/scenes/` (Hook, Problem, Dashboard, Goals, Payoff, Logo), shared motion helpers in `src/motion.ts`, camera, cursor and counter in `src/components/`.
- Brand art in `public/brand/` is copied from `src/assets/` in the app; the dashboard is redrawn as vectors from the app's layout and tokens, not screenshots.
- Fonts (Inter, Instrument Serif) ship in `public/fonts/` and load before the first frame. Inter's latin-ext file is what carries the ₹ sign.
- Rendering needs Chromium. `remotion.config.ts` uses `REMOTION_CHROME` if set; otherwise Remotion downloads its own.
- `npm run render` renders frames, then re-encodes to standard-range yuv420p (frames are JPEG, which would otherwise give full-range yuvj420p that some players show washed out).
- No audio. Add a track with `<Audio src={staticFile('music.mp3')} />` in `src/Launch.tsx`.
- The end card says "Coming soon" (`COPY.cta`); change it to the site address once MyMoney is live.
