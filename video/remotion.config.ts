import { existsSync } from 'node:fs';
import { Config } from '@remotion/cli/config';

// Use an already installed Chromium when there is one (REMOTION_CHROME, or the cloud sandbox's copy)
// instead of downloading a browser at render time.
const local = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const chrome = process.env.REMOTION_CHROME || (existsSync(local) ? local : undefined);
if (chrome) Config.setBrowserExecutable(chrome);
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setConcurrency(4);
