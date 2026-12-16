import React from 'react';
import { C, FONT, shadow } from '../theme';

/** Chat input that types `command` then `prompt` between `start` and `end` seconds. */
export const PromptBox: React.FC<{ command?: string; prompt: string; t: number; start: number; end: number; minHeight?: number }> = ({
  command,
  prompt,
  t,
  start,
  end,
  minHeight = 260,
}) => {
  const full = (command ? command + '  ' : '') + prompt;
  const p = Math.max(0, Math.min(1, (t - start) / (end - start)));
  const n = Math.round(full.length * p);
  const cmdLen = command ? command.length : 0;
  const typedCmd = full.slice(0, Math.min(n, cmdLen));
  const typedRest = full.slice(cmdLen, Math.max(n, cmdLen));
  const cursorOn = Math.floor(t * 2.2) % 2 === 0 || (p > 0 && p < 1);
  return (
    <div
      style={{
        background: C.panel,
        border: `2px solid ${C.line}`,
        borderRadius: 22,
        boxShadow: shadow,
        padding: '26px 30px',
        minHeight,
        fontFamily: FONT,
        fontSize: 38,
        lineHeight: 1.35,
        color: C.ink,
        fontWeight: 500,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 700, color: C.muted, letterSpacing: 1.5, marginBottom: 12 }}>YOUR PROMPT</div>
      {command ? <span style={{ color: C.green, fontWeight: 800 }}>{typedCmd}</span> : null}
      <span>{typedRest}</span>
      <span style={{ display: 'inline-block', width: 4, height: 40, marginLeft: 3, background: C.green, verticalAlign: -6, opacity: cursorOn ? 1 : 0 }} />
    </div>
  );
};
