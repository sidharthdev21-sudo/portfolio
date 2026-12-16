import React from 'react';
import { AbsoluteFill } from 'remotion';
import { rise } from '../anim';
import { STAGE_TIMING, STAGES, Stage } from '../content';
import { OutputCard } from '../components/OutputCard';
import { PromptBox } from '../components/PromptBox';
import { Pill, ToolPills } from '../components/ToolPills';
import { MockBody } from '../mocks/Mocks';
import { C, FONT } from '../theme';

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 22, fontWeight: 800, color: C.muted, letterSpacing: 2, marginBottom: 12 }}>{children}</div>
);

export const StageScene: React.FC<{ stage: Stage; t: number }> = ({ stage, t }) => {
  const T = STAGE_TIMING;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink }}>
      {/* left column: header, tools, prompt */}
      <div style={{ position: 'absolute', left: 100, top: 140, width: 760 }}>
        <div style={rise(t, 0.1)}>
          <div style={{ fontSize: 26, fontWeight: 800, color: C.green, letterSpacing: 2 }}>
            STAGE {stage.n} OF {STAGES.length}
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 4 }}>{stage.name}</div>
        </div>
        <div style={{ marginTop: 30, ...rise(t, T.tools - 0.2) }}>
          <Label>1 · CONNECT</Label>
          <ToolPills tools={stage.tools} t={t} start={T.tools} />
        </div>
        <div style={{ marginTop: 26, ...rise(t, T.tools + 0.9) }}>
          <Label>USE · {stage.commandKind.toUpperCase()}</Label>
          <Pill tone="green">{stage.command}</Pill>
        </div>
        <div style={{ marginTop: 30, ...rise(t, T.prompt - 0.3) }}>
          <Label>2 · ASK</Label>
          <PromptBox prompt={stage.prompt} t={t} start={T.prompt} end={T.typingEnd} minHeight={250} />
        </div>
      </div>
      {/* right column: output */}
      <div style={{ position: 'absolute', left: 920, top: 140, width: 900, ...rise(t, T.output - 0.2, 0.5, 30) }}>
        <Label>3 · GET</Label>
        <OutputCard n={stage.n} title={stage.mock.title} style={{ height: 690 }}>
          <MockBody mock={stage.mock} t={t - T.output - 0.3} />
        </OutputCard>
      </div>
    </AbsoluteFill>
  );
};
