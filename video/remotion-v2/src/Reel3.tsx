import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/red-hat-display/700.css';
import '@fontsource/red-hat-display/900.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import {ci, DM, ease, inOut, INK, LIME, MaskLine, PAPER, PaperGrain, RH} from './common';

/*
  Video 3 — "Lo que no te cuentan"
  Angle: transparency. Traditional agency (top, ash grey) vs BACK2GROW (bottom, lime).
  Signature motion: halves slam together, cards flip on the seam, stamps hit with a shake.
*/

const ASH = '#C9C9C6';
const ASH_INK = '#6b6b68';

const ROUNDS = [
  {topic: 'Antes de cobrarte', them: 'Te venden un paquete sin conocer tu negocio.', us: 'Diagnóstico de 20 minutos, sin costo.'},
  {topic: 'Tu dinero', them: 'Lo manejan ellos y no sabes en qué se gastó.', us: 'Se paga directo a la plataforma, desde tu cuenta.'},
  {topic: 'Tus campañas', them: 'Las lanzan y las dejan correr solas.', us: 'Las ajustamos cada semana.'},
  {topic: 'Lo que te reportan', them: 'Likes, alcance y seguidores.', us: 'Mensajes, clientes y ventas.'},
];
const ROUND = 96; // frames per round

/* ---------- Hook ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const lift = ci(f, [92, 112], [0, 1], Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{background: PAPER, justifyContent: 'center', padding: '0 84px'}}>
      <div style={{fontFamily: RH, fontWeight: 900, fontSize: 132, lineHeight: 0.98, letterSpacing: -5, color: INK, translate: `0 ${-lift * 140}px`, opacity: 1 - lift}}>
        <MaskLine at={4}>Lo que tu</MaskLine>
        <MaskLine at={10}>agencia</MaskLine>
        <MaskLine at={16}>no te cuenta</MaskLine>
        <MaskLine at={22}>de tu pauta.</MaskLine>
      </div>
      <div style={{position: 'absolute', left: 84, bottom: 300, fontFamily: DM, fontSize: 40, color: '#555', opacity: ci(f, [40, 56], [0, 1]) * (1 - lift)}}>
        Compara antes de firmar.
      </div>
      <PaperGrain />
    </AbsoluteFill>
  );
};

/* ---------- Split frame (persistent through the rounds) ---------- */
const Split: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const hit = spring({frame: f, fps, config: {damping: 14, mass: 0.9}});
  const shake = f > 10 && f < 22 ? Math.sin(f * 2.4) * (22 - f) * 1.2 : 0;
  return (
    <AbsoluteFill style={{background: INK}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 960, background: ASH, translate: `0 ${(1 - hit) * -960 + shake}px`}}>
        <PaperGrain opacity={0.14} />
        <div style={{position: 'absolute', left: 64, top: 110, fontFamily: DM, fontWeight: 500, fontSize: 38, color: ASH_INK}}>Agencia tradicional</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 960, background: LIME, translate: `0 ${(1 - hit) * 960 - shake}px`}}>
        <div style={{position: 'absolute', left: 64, bottom: 110, display: 'flex', alignItems: 'center', gap: 18}}>
          <Img src={staticFile('iso-ink.svg')} style={{width: 54}} />
          <span style={{fontFamily: RH, fontWeight: 900, fontSize: 44, color: INK, letterSpacing: -1}}>BACK2GROW</span>
        </div>
      </div>
      {children}
    </AbsoluteFill>
  );
};

const Stamp: React.FC<{at: number; ok: boolean; x: number; y: number}> = ({at, ok, x, y}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - at, fps, config: {damping: 9, mass: 0.5, stiffness: 220}});
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 230, height: 230, borderRadius: 115,
      border: `10px solid ${ok ? INK : '#8c3a32'}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: ok ? INK : '#8c3a32', fontFamily: RH, fontWeight: 900, fontSize: 140, lineHeight: 1,
      scale: `${2.4 - 1.4 * p}`, rotate: `${ok ? -12 : 10}deg`, opacity: ci(f, [at, at + 3], [0, ok ? 1 : 0.85]),
      mixBlendMode: 'multiply'}}>
      {ok ? '✓' : '✕'}
    </div>
  );
};

const Round: React.FC<{r: typeof ROUNDS[number]; last: boolean}> = ({r, last}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const top = spring({frame: f - 4, fps, config: {damping: 16}});
  const bot = spring({frame: f - 18, fps, config: {damping: 16}});
  const out = last ? 0 : ci(f, [ROUND - 12, ROUND], [0, 1], Easing.in(Easing.cubic));
  const pill = spring({frame: f, fps, config: {damping: 18}});
  const textStyle: React.CSSProperties = {position: 'absolute', left: 64, right: 320, fontFamily: RH, fontWeight: 700, fontSize: 86, lineHeight: 1.02, letterSpacing: -2.5};
  return (
    <AbsoluteFill style={{translate: `${-out * 1080}px 0`}}>
      {/* them */}
      <div style={{...textStyle, top: 360, color: '#4d4d4a', transformOrigin: '50% 100%', rotate: `x ${(1 - top) * -90}deg`, opacity: top}}>
        {r.them}
      </div>
      <Stamp at={30} ok={false} x={800} y={420} />
      {/* us */}
      <div style={{...textStyle, top: 1160, color: INK, fontWeight: 900, transformOrigin: '50% 0%', rotate: `x ${(1 - bot) * 90}deg`, opacity: bot}}>
        {r.us}
      </div>
      <Stamp at={48} ok x={800} y={1220} />
      {/* topic pill on the seam */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 960 - 44, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: INK, color: PAPER, fontFamily: DM, fontWeight: 700, fontSize: 44, padding: '22px 50px', borderRadius: 999, scale: `${pill}`}}>{r.topic}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Crumple: grey half folds away, lime takes over ---------- */
const Takeover: React.FC = () => {
  const f = useCurrentFrame();
  const fold = ci(f, [0, 26], [0, 1], Easing.in(Easing.cubic));
  const grow = ci(f, [14, 34], [0, 1], inOut);
  return (
    <AbsoluteFill style={{background: LIME}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 960 * (1 - grow), background: ASH, overflow: 'hidden',
        transformOrigin: '50% 0%', rotate: `${fold * -8}deg`, scale: `${1 - fold * 0.35} ${1 - fold * 0.6}`, opacity: 1 - fold * 0.4}}>
        {Array.from({length: 6}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: `${(i + 1) * 14}%`, height: 3, background: `rgba(0,0,0,${0.12 * fold})`, rotate: `${(i % 2 ? 6 : -5) * fold}deg`}} />
        ))}
        <PaperGrain opacity={0.14} />
      </div>
      <div style={{position: 'absolute', left: 84, right: 84, top: 640, fontFamily: RH, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -6, color: INK}}>
        <MaskLine at={22}>Sin letra</MaskLine>
        <MaskLine at={28}>pequeña.</MaskLine>
      </div>
      <div style={{position: 'absolute', left: 84, right: 84, top: 980, fontFamily: DM, fontSize: 44, lineHeight: 1.3, color: INK}}>
        <MaskLine at={40}>Te enviamos la lista de ventas,</MaskLine>
        <MaskLine at={44}>una por una.</MaskLine>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- End card ---------- */
const End: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wipe = ci(f, [0, 18], [0, 1], inOut);
  const btn = spring({frame: f - 22, fps, config: {damping: 12}});
  return (
    <AbsoluteFill style={{background: LIME}}>
      <div style={{position: 'absolute', inset: 0, background: PAPER, clipPath: `circle(${wipe * 150}% at 50% 100%)`}}>
        <PaperGrain />
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', opacity: ci(f, [8, 22], [0, 1]), translate: `0 ${ci(f, [8, 30], [40, 0])}px`}}>
          <Img src={staticFile('word-ink.svg')} style={{width: 560}} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: RH, fontWeight: 700, fontSize: 64, lineHeight: 1.1, letterSpacing: -1.5, color: INK}}>
          <MaskLine at={16}>Compáralo tú mismo</MaskLine>
          <MaskLine at={20}>en 20 minutos.</MaskLine>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1140, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: INK, color: LIME, fontFamily: DM, fontWeight: 700, fontSize: 48, padding: '36px 64px', borderRadius: 999, scale: `${btn * (1 + 0.02 * Math.sin(f / 5))}`}}>
            Agenda tu diagnóstico
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', fontFamily: DM, fontSize: 38, color: '#444', opacity: ci(f, [34, 46], [0, 1])}}>
          Sin costo, por WhatsApp
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const R3 = {hook: 112, split: 10, rounds: ROUND * ROUNDS.length, takeover: 84, end: 130};
export const R3_TOTAL = R3.hook + R3.split + R3.rounds + R3.takeover + R3.end;

export const Reel3: React.FC = () => {
  const s1 = R3.hook, s2 = s1 + R3.split, s3 = s2 + R3.rounds, s4 = s3 + R3.takeover;
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <Sequence durationInFrames={s1}><Hook /></Sequence>
      <Sequence from={s1} durationInFrames={s3 - s1}>
        <Split>
          {ROUNDS.map((r, i) => (
            <Sequence key={r.topic} from={R3.split + i * ROUND} durationInFrames={ROUND}><Round r={r} last={false} /></Sequence>
          ))}
        </Split>
      </Sequence>
      <Sequence from={s3} durationInFrames={R3.takeover}><Takeover /></Sequence>
      <Sequence from={s4} durationInFrames={R3.end}><End /></Sequence>
      <Audio src={staticFile('music3.mp3')} volume={(f) => interpolate(f, [0, 6, R3_TOTAL - 30, R3_TOTAL], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
