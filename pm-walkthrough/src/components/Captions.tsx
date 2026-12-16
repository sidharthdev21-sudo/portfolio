import React from 'react';
import { interpolate } from 'remotion';
import { Cue } from '../captions';
import { C, FONT } from '../theme';

export const Captions: React.FC<{ cues: Cue[]; t: number }> = ({ cues, t }) => {
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;
  const o = Math.min(
    interpolate(t, [cue.start, cue.start + 0.15], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(t, [cue.end - 0.15, cue.end], [1, 0], { extrapolateLeft: 'clamp' }),
  );
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 44, display: 'flex', justifyContent: 'center', opacity: o }}>
      <div
        style={{
          maxWidth: 1500,
          background: C.ink,
          color: '#FFFFFF',
          fontFamily: FONT,
          fontSize: 42,
          fontWeight: 600,
          lineHeight: 1.3,
          padding: '14px 32px',
          borderRadius: 14,
          textAlign: 'center',
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};
