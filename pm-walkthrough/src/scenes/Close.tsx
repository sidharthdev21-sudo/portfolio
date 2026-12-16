import React from 'react';
import { AbsoluteFill } from 'remotion';
import { prog, rise } from '../anim';
import { CLOSE } from '../content';
import { PromptBox } from '../components/PromptBox';
import { C, FONT, shadow } from '../theme';

export const Close: React.FC<{ t: number }> = ({ t }) => {
  const T = CLOSE.timing;
  const out = 1 - prog(t, T.final - 0.5, 0.5);
  const picked = t >= T.pick;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink }}>
      <div style={{ opacity: out, position: 'absolute', inset: 0 }}>
        <div
          style={{
            ...rise(t, T.plugin, 0.6, 30),
            position: 'absolute',
            left: 160,
            top: 150,
            width: 700,
            background: C.greenSoft,
            border: `3px solid ${C.green}`,
            borderRadius: 30,
            padding: '40px 44px',
            boxShadow: shadow,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, color: C.green, letterSpacing: 2 }}>INSTALL ONE PLUGIN</div>
          <div style={{ fontSize: 58, fontWeight: 800, marginTop: 10, lineHeight: 1.1 }}>{CLOSE.plugin.name}</div>
          <div style={{ fontSize: 34, fontWeight: 600, marginTop: 16, color: C.muted }}>{CLOSE.plugin.line}</div>
        </div>
        <div style={{ ...rise(t, T.slash - 0.4), position: 'absolute', left: 160, top: 560, width: 700 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.muted, letterSpacing: 2, marginBottom: 12 }}>THEN TYPE / TO PICK A SKILL</div>
          <PromptBox prompt={picked ? CLOSE.picked : CLOSE.slash} t={t} start={T.slash} end={T.slash + 0.2} minHeight={140} />
        </div>
        <div style={{ position: 'absolute', left: 980, top: 150, width: 780 }}>
          <div
            style={{
              ...rise(t, T.menu, 0.4, 20),
              background: C.panel,
              border: `2px solid ${C.line}`,
              borderRadius: 24,
              boxShadow: shadow,
              padding: '16px 16px',
            }}
          >
            {CLOSE.menu.map((m, i) => {
              const on = picked && m === CLOSE.picked;
              return (
                <div
                  key={m}
                  style={{
                    ...rise(t, T.menu + 0.15 + i * 0.18, 0.3, 10),
                    fontSize: 38,
                    fontWeight: 700,
                    padding: '14px 24px',
                    borderRadius: 14,
                    background: on ? C.green : 'transparent',
                    color: on ? '#fff' : C.ink,
                  }}
                >
                  {m}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 120 }}>
        {CLOSE.finalLines.map((l, i) => (
          <div key={l} style={{ ...rise(t, T.final + i * 0.7, 0.6, 30), fontSize: i === 0 ? 80 : 64, fontWeight: 800, color: i === 2 ? C.green : C.ink, marginTop: i ? 18 : 0 }}>
            {l}
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
