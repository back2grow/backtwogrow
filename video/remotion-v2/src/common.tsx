import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig, spring} from 'remotion';

export const LIME = '#6EE827';
export const MINT = '#00CD92';
export const INK = '#191919';
export const PAPER = '#EBEBEB';
export const RH = '"Red Hat Display"';
export const DM = '"DM Sans"';
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
export const ci = (f: number, i: number[], o: number[], e = ease) =>
  interpolate(f, i, o, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

/** Line that rises out of a clipping mask (no fades, no blur). */
export const MaskLine: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; out?: number}> = ({at, children, style, out}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - at, fps, config: {damping: 200, mass: 0.6}});
  const o = out === undefined ? 0 : ci(f, [out, out + 12], [0, 1], Easing.in(Easing.cubic));
  return (
    <div style={{overflow: 'hidden', paddingBottom: '0.08em', ...style}}>
      <div style={{translate: `0 ${(1 - p) * 110 - o * 110}%`}}>{children}</div>
    </div>
  );
};

export const PaperGrain: React.FC<{opacity?: number}> = ({opacity = 0.08}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity, mixBlendMode: 'multiply', backgroundImage:
    `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3'/></filter><rect width='260' height='260' filter='url(%23n)'/></svg>")`}} />
);
