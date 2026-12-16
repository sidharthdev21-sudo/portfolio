import { CAPTION_PAD, SCENES, sceneStarts } from './content';

export type Cue = { start: number; end: number; text: string };

/** Split narration into sentences; long sentences split at commas so a cue fits on two lines. */
const splitNarration = (text: string): string[] => {
  const sentences = text.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()) ?? [text];
  const out: string[] = [];
  for (const s of sentences) {
    if (s.length <= 70) {
      out.push(s);
      continue;
    }
    const i = s.indexOf(', ');
    if (i > 15 && i < s.length - 15) {
      out.push(s.slice(0, i + 1), s.slice(i + 2));
    } else out.push(s);
  }
  return out;
};

/** Caption cues for the whole video, in seconds. Time is shared by text length. */
export const buildCues = (): Cue[] => {
  const starts = sceneStarts();
  const cues: Cue[] = [];
  SCENES.forEach((scene, i) => {
    const parts = splitNarration(scene.narration);
    const a = starts[i] + CAPTION_PAD.start;
    const b = starts[i] + scene.seconds - CAPTION_PAD.end;
    const total = parts.reduce((n, p) => n + p.length + 12, 0);
    let t = a;
    for (const p of parts) {
      const d = ((p.length + 12) / total) * (b - a);
      cues.push({ start: t, end: t + d, text: p });
      t += d;
    }
  });
  return cues;
};
