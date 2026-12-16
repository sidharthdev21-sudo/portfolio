import React from 'react';
import { getStaticFiles, Img, staticFile } from 'remotion';
import { C, FONT, shadow } from '../theme';

/** Returns the screenshot path for a stage if public/shots/stage-N.png exists. */
export const findShot = (n: number): string | null => {
  const name = `shots/stage-${n}.png`;
  return getStaticFiles().some((f) => f.name === name) ? name : null;
};

export const IllustrationBadge: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 22,
      right: 22,
      background: C.amberSoft,
      color: C.amber,
      border: `2px solid #E9C987`,
      borderRadius: 999,
      padding: '6px 18px',
      fontFamily: FONT,
      fontSize: 22,
      fontWeight: 800,
      letterSpacing: 1,
    }}
  >
    ILLUSTRATION
  </div>
);

/** Output area: real screenshot if present, otherwise a labelled mock. */
export const OutputCard: React.FC<{ n: number; title: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ n, title, style, children }) => {
  const shot = findShot(n);
  const box: React.CSSProperties = {
    position: 'relative',
    background: C.panel,
    border: `2px solid ${C.line}`,
    borderRadius: 26,
    boxShadow: shadow,
    overflow: 'hidden',
    fontFamily: FONT,
    color: C.ink,
    ...style,
  };
  if (shot) {
    return (
      <div style={box}>
        <Img src={staticFile(shot)} style={{ width: '100%', height: '100%', objectFit: 'contain', background: C.panel }} />
      </div>
    );
  }
  return (
    <div style={{ ...box, padding: '30px 40px' }}>
      <IllustrationBadge />
      <div style={{ fontSize: 22, fontWeight: 700, color: C.muted, letterSpacing: 1.5 }}>CLAUDE'S OUTPUT</div>
      <div style={{ fontSize: 40, fontWeight: 800, marginTop: 6, marginBottom: 22, paddingRight: 220 }}>{title}</div>
      {children}
    </div>
  );
};
