// Reports which voice-over and screenshots the next render will use.
import fs from 'fs';
import path from 'path';

const root = path.join(__dirname, '..');
const pub = path.join(root, 'public');
const VO = /^voice[-_ ]?over\.(mp3|wav|m4a|aac|ogg)$/i;
const AUDIO = /\.(mp3|wav|m4a|aac|ogg|flac|aiff?)$/i;

const list = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);
const vo = [...list(pub).map((f) => f), ...list(path.join(pub, 'audio')).map((f) => `audio/${f}`)].find((f) => VO.test(path.basename(f)));

if (vo) {
  console.log(`Voice-over: public/${vo} will play from 0:00.`);
} else {
  console.log('Voice-over: none found. Save it as public/voiceover.mp3 (or .wav, .m4a, .aac, .ogg).');
  const stray = [...list(root), ...list(pub)].filter((f) => AUDIO.test(f));
  if (stray.length) console.log(`  Audio files that were NOT picked up (rename/move them): ${stray.join(', ')}`);
}
const shots = list(path.join(pub, 'shots')).filter((f) => /^stage-[1-9]\.png$/.test(f));
console.log(`Screenshots: ${shots.length ? shots.join(', ') : 'none (all stages show labelled mocks)'}`);
const wrongShots = list(path.join(pub, 'shots')).filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !/^stage-[1-9]\.png$/.test(f));
if (wrongShots.length) console.log(`  Ignored (must be stage-1.png … stage-9.png): ${wrongShots.join(', ')}`);
