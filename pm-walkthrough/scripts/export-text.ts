// Writes narration.txt and captions.srt from src/content.ts
import fs from 'fs';
import path from 'path';
import { buildCues } from '../src/captions';
import { SCENES, sceneStarts } from '../src/content';

const root = path.join(__dirname, '..');
const stamp = (s: number) => {
  const ms = Math.round(s * 1000);
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), sec = Math.floor((ms % 60000) / 1000), r = ms % 1000;
  const p = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${p(h)}:${p(m)}:${p(sec)},${p(r, 3)}`;
};
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const starts = sceneStarts();
const titles: Record<string, string> = { hook: 'Hook', blocks: 'Building blocks', close: 'Close' };
const narration = SCENES.map((s, i) => {
  const name = s.kind === 'stage' ? `Stage ${s.stage.n}: ${s.stage.name}` : titles[s.kind];
  return `[${mmss(starts[i])}–${mmss(starts[i] + s.seconds)}] ${name} (${s.seconds}s)\n${s.narration}\n`;
}).join('\n');
fs.writeFileSync(path.join(root, 'narration.txt'), narration);
const srt = buildCues().map((c, i) => `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n');
fs.writeFileSync(path.join(root, 'captions.srt'), srt);
console.log('wrote narration.txt and captions.srt');
