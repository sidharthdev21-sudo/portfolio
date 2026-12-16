import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, continueRender, delayRender, getStaticFiles, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { buildCues } from './captions';
import { Captions } from './components/Captions';
import { ProgressBar } from './components/ProgressBar';
import { SCENES, SceneDef, sceneStarts, VIDEO } from './content';
import { BuildingBlocks } from './scenes/BuildingBlocks';
import { Close } from './scenes/Close';
import { Hook } from './scenes/Hook';
import { StageScene } from './scenes/StageScene';
import { C } from './theme';

const cues = buildCues();
/** Drop public/voiceover.mp3 (.wav, .m4a, .aac, .ogg; any capitalisation) in and it plays from 0:00. */
export const VOICEOVER_RE = /^(audio\/)?voice[-_ ]?over\.(mp3|wav|m4a|aac|ogg)$/i;
const voiceover = getStaticFiles().find((f) => VOICEOVER_RE.test(f.name))?.name;
const starts = sceneStarts();

const SceneBody: React.FC<{ scene: SceneDef; t: number }> = ({ scene, t }) => {
  switch (scene.kind) {
    case 'hook': return <Hook t={t} />;
    case 'blocks': return <BuildingBlocks t={t} />;
    case 'stage': return <StageScene stage={scene.stage} t={t} />;
    case 'close': return <Close t={t} />;
  }
};

/** Fades a scene in and out inside its own length. */
const Faded: React.FC<{ scene: SceneDef; isFirst: boolean; isLast: boolean }> = ({ scene, isFirst, isLast }) => {
  const f = useCurrentFrame();
  const total = scene.seconds * VIDEO.fps;
  const ff = VIDEO.fadeFrames;
  const o = Math.min(
    isFirst ? 1 : interpolate(f, [0, ff], [0, 1], { extrapolateRight: 'clamp' }),
    isLast ? interpolate(f, [total - 20, total], [1, 0], { extrapolateLeft: 'clamp' }) : interpolate(f, [total - ff, total], [1, 0], { extrapolateLeft: 'clamp' }),
  );
  const y = isFirst ? 0 : interpolate(f, [0, ff], [16, 0], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: o, transform: `translateY(${y}px)` }}>
      <SceneBody scene={scene} t={f / VIDEO.fps} />
    </AbsoluteFill>
  );
};

export const Walkthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / VIDEO.fps;
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['500', '600', '700', '800'].map((w) => document.fonts.load(`${w} 40px Inter`))).then(() => continueRender(handle));
  }, [handle]);

  const idx = Math.max(0, starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1])));
  const scene = SCENES[idx];
  const stageIdx = scene.kind === 'stage' ? scene.stage.n - 1 : -1;
  // progress bar fades in at the first stage and out after the last
  const firstStage = SCENES.findIndex((s) => s.kind === 'stage');
  const lastStage = SCENES.length - 1 - [...SCENES].reverse().findIndex((s) => s.kind === 'stage');
  const a = starts[firstStage];
  const b = starts[lastStage] + SCENES[lastStage].seconds;
  const barOpacity = interpolate(t, [a, a + 0.4, b - 0.4, b], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {SCENES.map((s, i) => (
        <Sequence key={s.key} from={Math.round(starts[i] * VIDEO.fps)} durationInFrames={Math.round(s.seconds * VIDEO.fps)}>
          <Faded scene={s} isFirst={i === 0} isLast={i === SCENES.length - 1} />
        </Sequence>
      ))}
      {barOpacity > 0 ? <ProgressBar active={Math.max(0, stageIdx === -1 ? 8 : stageIdx)} opacity={barOpacity} /> : null}
      <Captions cues={cues} t={t} />
      {voiceover ? <Audio src={staticFile(voiceover)} /> : null}
    </AbsoluteFill>
  );
};
