import React from 'react';
import { pop } from '../anim';
import { C, FONT } from '../theme';

export const Pill: React.FC<{ children: React.ReactNode; tone?: 'tool' | 'green'; style?: React.CSSProperties }> = ({ children, tone = 'tool', style }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 24px',
      borderRadius: 999,
      fontFamily: FONT,
      fontSize: 32,
      fontWeight: 700,
      background: tone === 'green' ? C.green : C.panel,
      color: tone === 'green' ? '#FFFFFF' : C.ink,
      border: `2px solid ${tone === 'green' ? C.green : C.line}`,
      ...style,
    }}
  >
    {children}
  </div>
);

export const ToolPills: React.FC<{ tools: string[]; t: number; start: number }> = ({ tools, t, start }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
    {tools.map((tool, i) => (
      <div key={tool} style={pop(t, start + i * 0.25)}>
        <Pill>
          <span style={{ width: 12, height: 12, borderRadius: 6, background: C.green, display: 'inline-block' }} />
          {tool}
        </Pill>
      </div>
    ))}
  </div>
);
