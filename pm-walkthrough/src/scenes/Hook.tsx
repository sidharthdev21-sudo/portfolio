import React from 'react';
import { AbsoluteFill } from 'remotion';
import { pop, rise } from '../anim';
import { HOOK, STAGES, VIDEO } from '../content';
import { C, FONT } from '../theme';

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  const T = HOOK.timing;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, alignItems: 'center', paddingTop: 200 }}>
      <div style={{ ...rise(t, T.title, 0.7, 30), fontSize: 92, fontWeight: 800, lineHeight: 1.08, textAlign: 'center', maxWidth: 1500 }}>
        {VIDEO.title}
      </div>
      <div style={{ ...rise(t, T.product), marginTop: 34, fontSize: 44, fontWeight: 700, color: C.green }}>
        Example product: {VIDEO.product} · {VIDEO.productLine}
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 90 }}>
        {STAGES.map((s, i) => (
          <div key={s.n} style={{ ...pop(t, T.stages + i * T.stageGap), width: 176, textAlign: 'center' }}>
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 38,
                margin: '0 auto',
                background: C.green,
                color: '#fff',
                fontSize: 36,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {s.n}
            </div>
            <div style={{ fontSize: 25, fontWeight: 700, marginTop: 14, lineHeight: 1.15 }}>{s.name}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
