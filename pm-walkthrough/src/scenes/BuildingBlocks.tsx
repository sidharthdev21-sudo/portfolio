import React from 'react';
import { AbsoluteFill } from 'remotion';
import { pop, rise } from '../anim';
import { BUILDING_BLOCKS } from '../content';
import { C, FONT, shadow } from '../theme';

export const BuildingBlocks: React.FC<{ t: number }> = ({ t }) => {
  const [conn, skills, plugins] = BUILDING_BLOCKS.cards;
  const card = (c: typeof conn, i: number, extra?: React.ReactNode) => (
    <div
      key={c.name}
      style={{
        ...rise(t, c.at, 0.6, 40),
        width: 500,
        height: 470,
        background: i === 2 ? C.greenSoft : C.panel,
        border: `3px solid ${i === 2 ? C.green : C.line}`,
        borderRadius: 30,
        boxShadow: shadow,
        padding: '40px 40px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 800, color: C.green, letterSpacing: 2 }}>{i + 1}</div>
      <div style={{ fontSize: 60, fontWeight: 800, marginTop: 6 }}>{c.name}</div>
      <div style={{ fontSize: 40, fontWeight: 600, marginTop: 16, lineHeight: 1.2 }}>{c.line}</div>
      <div style={{ fontSize: 28, fontWeight: 600, color: C.muted, marginTop: 18 }}>{c.example}</div>
      {extra}
    </div>
  );
  const chip = (label: string, at: number) => (
    <span style={{ ...pop(t, at), display: 'inline-block', background: C.panel, border: `2px solid ${C.green}`, color: C.green, fontWeight: 800, fontSize: 26, padding: '8px 18px', borderRadius: 999 }}>
      {label}
    </span>
  );
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, alignItems: 'center', paddingTop: 140 }}>
      <div style={{ ...rise(t, 0.3), fontSize: 76, fontWeight: 800 }}>{BUILDING_BLOCKS.heading}</div>
      <div style={{ display: 'flex', gap: 50, marginTop: 70 }}>
        {card(conn, 0)}
        {card(skills, 1)}
        {card(plugins, 2, <div style={{ display: 'flex', gap: 12, marginTop: 30 }}>{chip(conn.name, plugins.at + 0.8)}{chip(skills.name, plugins.at + 1.1)}</div>)}
      </div>
    </AbsoluteFill>
  );
};
