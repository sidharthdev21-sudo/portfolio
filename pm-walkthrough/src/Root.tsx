import React from 'react';
import { Composition } from 'remotion';
import { TOTAL_SECONDS, VIDEO } from './content';
import { Walkthrough } from './Walkthrough';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Walkthrough"
    component={Walkthrough}
    durationInFrames={Math.round(TOTAL_SECONDS * VIDEO.fps)}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
