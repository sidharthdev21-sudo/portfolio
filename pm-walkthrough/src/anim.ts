import { interpolate, Easing } from 'remotion';

/** 0→1 progress for an element that starts at `start` seconds and takes `dur` seconds. */
export const prog = (t: number, start: number, dur = 0.5) =>
  interpolate(t, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

/** Fade + small rise style. */
export const rise = (t: number, start: number, dur = 0.5, dist = 24): React.CSSProperties => {
  const p = prog(t, start, dur);
  return { opacity: p, transform: `translateY(${(1 - p) * dist}px)` };
};

/** Pop-in (scale) style. */
export const pop = (t: number, start: number, dur = 0.4): React.CSSProperties => {
  const p = prog(t, start, dur);
  return { opacity: p, transform: `scale(${0.85 + 0.15 * p})` };
};
