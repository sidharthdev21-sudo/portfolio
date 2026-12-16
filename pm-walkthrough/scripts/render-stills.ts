// Renders one still per scene into out/stills/ (frame near the end of each scene, when everything is on screen)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'fs';
import path from 'path';
import { SCENES, sceneStarts, VIDEO } from '../src/content';

const local = '/opt/pw-browsers/chromium_headless_shell';
const browserExecutable = fs.existsSync(local) ? local : null;

(async () => {
  const serveUrl = await bundle({ entryPoint: path.join(__dirname, '../src/index.ts') });
  const composition = await selectComposition({ serveUrl, id: 'Walkthrough', browserExecutable });
  const starts = sceneStarts();
  const only = process.argv.slice(2).map(Number);
  for (let i = 0; i < SCENES.length; i++) {
    if (only.length && !only.includes(i)) continue;
    const s = SCENES[i];
    const at = s.kind === 'close' ? s.seconds * 0.5 : s.seconds - 1.2;
    const frame = Math.round((starts[i] + at) * VIDEO.fps);
    const output = path.join(__dirname, `../out/stills/scene-${String(i).padStart(2, '0')}.png`);
    await renderStill({ serveUrl, composition, frame, output, browserExecutable });
    console.log(output);
  }
})();
