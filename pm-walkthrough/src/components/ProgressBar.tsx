import React from 'react';
import { STAGES } from '../content';
import { C, FONT } from '../theme';

/** Nine-stage progress bar. `active` is the 0-based stage index. */
export const ProgressBar: React.FC<{ active: number; opacity: number }> = ({ active, opacity }) => (
  <div style={{ position: 'absolute', top: 36, left: 100, right: 100, display: 'flex', gap: 10, opacity, fontFamily: FONT }}>
    {STAGES.map((s, i) => {
      const cur = i === active;
      const done = i < active;
      return (
        <div key={s.n} style={{ flex: 1 }}>
          <div style={{ height: 10, borderRadius: 5, background: cur ? C.green : done ? '#9CC7AE' : C.line }} />
          <div
            style={{
              marginTop: 10,
              fontSize: 21,
              fontWeight: cur ? 800 : 600,
              color: cur ? C.green : done ? C.muted : '#8C867D',
              whiteSpace: 'nowrap',
            }}
          >
            {s.n}. {s.name}
          </div>
        </div>
      );
    })}
  </div>
);
