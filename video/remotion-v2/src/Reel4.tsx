import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/red-hat-display/700.css';
import '@fontsource/red-hat-display/900.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import {ci, DM, ease, inOut, INK, LIME, MaskLine, MINT, RH} from './common';

/*
  Video 4 — "Empieza sin riesgo"
  Angle: zero-risk first step (free 20-min diagnosis) + the 4-step process.
  Signature motion: a faithful WhatsApp conversation, then a lime route that draws itself through the steps.
*/

const BG = '#151715';

const Blobs: React.FC = () => {
  const f = useCurrentFrame();
  const b = (x: number, y: number, r: number, c: string, sp: number) => (
    <div style={{position: 'absolute', left: x + Math.sin(f / sp) * 60, top: y + Math.cos(f / (sp * 1.3)) * 50, width: r, height: r, borderRadius: r,
      background: c, filter: 'blur(120px)', opacity: 0.35}} />
  );
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      {b(-200, 200, 700, MINT, 40)}
      {b(600, 1100, 760, LIME, 52)}
      {b(300, -200, 500, '#2f6b1a', 34)}
    </AbsoluteFill>
  );
};

/* ---------- Hook ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 84px'}}>
      <div style={{fontFamily: RH, fontWeight: 900, fontSize: 138, lineHeight: 0.98, letterSpacing: -5, color: '#fff'}}>
        <MaskLine at={4} out={76}>¿Y si empiezas</MaskLine>
        <MaskLine at={10} out={78}>sin arriesgar</MaskLine>
        <MaskLine at={16} out={80}><span style={{color: LIME}}>ni un peso?</span></MaskLine>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- WhatsApp conversation ---------- */
type Msg = {at: number; out: boolean; text: string; time: string};
const MSGS: Msg[] = [
  {at: 14, out: true, text: 'Hola BACK2GROW, quiero agendar mi diagnóstico de 20 minutos.', time: '10:24'},
  {at: 70, out: false, text: '¡Hola! Claro 🙌 Por videollamada revisamos tu oferta y tu pauta.', time: '10:25'},
  {at: 112, out: false, text: 'Y te decimos con números qué plan tiene sentido para tu negocio. No tiene costo.', time: '10:25'},
  {at: 160, out: true, text: 'Perfecto, ¿mañana a las 10?', time: '10:26'},
  {at: 196, out: false, text: 'Agendado ✅', time: '10:26'},
];
const TYPING = [[40, 68], [134, 158], [176, 194]];

const Ticks: React.FC<{read: boolean}> = ({read}) => (
  <svg width="30" height="20" viewBox="0 0 16 11" style={{marginLeft: 6}}>
    <path d="M1 6l3 3 6-7M6 8l1.2 1.2L14 2" fill="none" stroke={read ? '#53BDEB' : '#8696a0'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Bubble: React.FC<{m: Msg}> = ({m}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - m.at, fps, config: {damping: 15, mass: 0.6}});
  if (f < m.at) return null;
  return (
    <div style={{display: 'flex', justifyContent: m.out ? 'flex-end' : 'flex-start', marginTop: 14}}>
      <div style={{maxWidth: '78%', background: m.out ? '#005C4B' : '#202C33', color: '#E9EDEF', fontFamily: DM, fontSize: 34, lineHeight: 1.32,
        padding: '18px 24px 12px', borderRadius: 26, borderTopRightRadius: m.out ? 6 : 26, borderTopLeftRadius: m.out ? 26 : 6,
        transformOrigin: m.out ? '100% 0%' : '0% 0%', scale: `${0.6 + 0.4 * p}`, opacity: p}}>
        {m.text}
        <div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', fontSize: 22, color: '#a5b3ba', marginTop: 4}}>
          {m.time}{m.out && <Ticks read={f > m.at + 22} />}
        </div>
      </div>
    </div>
  );
};

const Typing: React.FC = () => {
  const f = useCurrentFrame();
  const active = TYPING.find(([a, b]) => f >= a && f < b);
  if (!active) return null;
  return (
    <div style={{display: 'flex', marginTop: 14}}>
      <div style={{background: '#202C33', borderRadius: 26, borderTopLeftRadius: 6, padding: '24px 28px', display: 'flex', gap: 10}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: '#8696a0', translate: `0 ${Math.sin((f - active[0]) / 3 - i) * -6}px`}} />
        ))}
      </div>
    </div>
  );
};

const Chat: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: f, fps, config: {damping: 18, mass: 1}});
  const scroll = ci(f, [150, 175], [0, -170], inOut) + ci(f, [190, 210], [0, -120], inOut);
  const exit = ci(f, [220, 236], [0, 1], Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', perspective: 1600}}>
      <div style={{position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center', fontFamily: DM, fontWeight: 500, fontSize: 42, color: '#dfe7df', opacity: ci(f, [10, 24], [0, 1]) * (1 - exit)}}>
        Así empieza todo:
      </div>
      <div style={{width: 920, height: 1280, borderRadius: 56, overflow: 'hidden', background: '#0B141A',
        boxShadow: '0 60px 140px -40px rgba(0,0,0,.85), 0 0 0 2px rgba(255,255,255,.06)',
        rotate: `x ${(1 - enter) * 28 + exit * -20}deg`, translate: `0 ${(1 - enter) * 500 + exit * -1400}px ${0}px`,
        scale: `${0.92 + 0.08 * enter}`}}>
        {/* header */}
        <div style={{height: 150, background: '#1F2C34', display: 'flex', alignItems: 'center', gap: 22, padding: '0 32px', position: 'relative', zIndex: 2}}>
          <span style={{color: '#E9EDEF', fontSize: 44}}>‹</span>
          <Img src={staticFile('ig/avatar.jpg')} style={{width: 84, height: 84, borderRadius: 42}} />
          <div style={{fontFamily: DM, color: '#E9EDEF'}}>
            <div style={{fontSize: 36, fontWeight: 700}}>BACK2GROW</div>
            <div style={{fontSize: 24, color: '#a5b3ba'}}>{TYPING.some(([a, b]) => f >= a && f < b) ? 'escribiendo…' : 'en línea'}</div>
          </div>
        </div>
        {/* wallpaper + messages */}
        <div style={{position: 'relative', height: 1130, padding: '20px 30px',
          backgroundImage: 'radial-gradient(rgba(255,255,255,.035) 2px, transparent 2px)', backgroundSize: '38px 38px'}}>
          <div style={{translate: `0 ${scroll}px`}}>
            <div style={{display: 'flex', justifyContent: 'center', margin: '10px 0 6px'}}>
              <span style={{background: '#182229', color: '#8696a0', fontFamily: DM, fontSize: 24, padding: '8px 20px', borderRadius: 12}}>Hoy</span>
            </div>
            {MSGS.map((m, i) => <Bubble key={i} m={m} />)}
            <Typing />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Route through the 4 steps ---------- */
const STEPS = [
  'Entendemos tu negocio en 20 minutos.',
  'Definimos canal, público y presupuesto.',
  'Creamos y publicamos tus anuncios.',
  'Ajustamos cada semana para vender más.',
];
const NODE_Y = [360, 800, 1240, 1680];
const NODE_X = [250, 830, 250, 830];
const PATH = 'M 540 0 C 540 200, 250 200, 250 360 C 250 600, 830 560, 830 800 C 830 1040, 250 1000, 250 1240 C 250 1480, 830 1440, 830 1680 C 830 1820, 540 1860, 540 2100';
const LEN = 3200;

const Route: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = ci(f, [6, 196], [0, 1], Easing.bezier(0.45, 0, 0.55, 1));
  const cam = ci(f, [20, 204], [0, -1180], Easing.bezier(0.45, 0, 0.55, 1));
  const exit = ci(f, [200, 216], [0, 1], Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{opacity: 1 - exit}}>
      <div style={{position: 'absolute', left: 0, top: 120, width: 1080, height: 2200, translate: `0 ${cam}px`}}>
        <svg width="1080" height="2200" viewBox="0 0 1080 2200" style={{position: 'absolute', inset: 0}}>
          <path d={PATH} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="10" strokeDasharray="2 22" strokeLinecap="round" />
          <path d={PATH} fill="none" stroke={LIME} strokeWidth="12" strokeLinecap="round" strokeDasharray={LEN} strokeDashoffset={LEN * (1 - draw)}
            style={{filter: 'drop-shadow(0 0 18px rgba(110,232,39,.7))'}} />
        </svg>
        {STEPS.map((s, i) => {
          const at = 26 + i * 44;
          const p = spring({frame: f - at, fps, config: {damping: 11, mass: 0.6}});
          const left = NODE_X[i] < 540;
          return (
            <React.Fragment key={s}>
              <div style={{position: 'absolute', left: NODE_X[i] - 70, top: NODE_Y[i] - 70, width: 140, height: 140, borderRadius: 70, background: f >= at ? LIME : BG,
                border: `6px solid ${LIME}`, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${0.5 + 0.5 * p}`,
                fontFamily: RH, fontWeight: 900, fontSize: 70, color: INK, boxShadow: '0 0 60px rgba(110,232,39,.5)'}}>{i + 1}</div>
              <div style={{position: 'absolute', top: NODE_Y[i] - 64, width: 520, left: left ? 360 : 200, textAlign: left ? 'left' : 'right',
                fontFamily: RH, fontWeight: 700, fontSize: 56, lineHeight: 1.06, letterSpacing: -1.5, color: '#fff'}}>
                <MaskLine at={at + 6}>{s}</MaskLine>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Statement ---------- */
const Statement: React.FC = () => (
  <AbsoluteFill style={{justifyContent: 'center', padding: '0 84px'}}>
    <div style={{fontFamily: RH, fontWeight: 900, fontSize: 150, lineHeight: 0.96, letterSpacing: -6, color: '#fff'}}>
      <MaskLine at={2} out={58}>Tú apruebas.</MaskLine>
    </div>
    <div style={{fontFamily: RH, fontWeight: 900, fontSize: 96, lineHeight: 1, letterSpacing: -3, color: LIME, marginTop: 30}}>
      <MaskLine at={18} out={60}>Nosotros hacemos</MaskLine>
      <MaskLine at={22} out={62}>el resto.</MaskLine>
    </div>
  </AbsoluteFill>
);

/* ---------- End: 20-min counter + tap on the CTA ---------- */
const End: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = Math.round(ci(f, [4, 40], [0, 20], Easing.out(Easing.cubic)));
  const btnIn = spring({frame: f - 30, fps, config: {damping: 14}});
  const tap = 68;
  const press = f >= tap && f < tap + 8 ? 0.94 : 1;
  const finger = ci(f, [44, tap], [0, 1], inOut);
  const ripple = ci(f, [tap, tap + 22], [0, 1]);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ci(f, [0, 12], [0, 1])}}>
        <Img src={staticFile('word-white.svg')} style={{width: 360}} />
      </div>
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, textAlign: 'center', fontFamily: RH, fontWeight: 900, color: '#fff'}}>
        <span style={{fontSize: 330, letterSpacing: -14, lineHeight: 1}}>{n}</span>
        <span style={{fontSize: 110, letterSpacing: -3, color: MINT}}> min</span>
      </div>
      <div style={{position: 'absolute', top: 920, left: 0, right: 0, textAlign: 'center', fontFamily: DM, fontSize: 46, color: '#dfe7df'}}>
        <MaskLine at={20}>Diagnóstico por videollamada, sin costo.</MaskLine>
      </div>
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', scale: `${btnIn * press}`}}>
          <div style={{background: LIME, color: INK, fontFamily: DM, fontWeight: 700, fontSize: 50, padding: '38px 70px', borderRadius: 999,
            boxShadow: '0 30px 90px -20px rgba(110,232,39,.7)'}}>Escríbenos por WhatsApp</div>
          {f >= tap && (
            <div style={{position: 'absolute', left: '93%', top: '62%', width: 60, height: 60, marginLeft: -30, marginTop: -30, borderRadius: 30,
              border: '6px solid #fff', scale: `${1 + ripple * 4}`, opacity: 1 - ripple}} />
          )}
        </div>
      </div>
      {/* finger */}
      <div style={{position: 'absolute', left: 838, top: 1196, width: 90, height: 90, borderRadius: 45, background: 'rgba(255,255,255,.9)',
        boxShadow: '0 10px 30px rgba(0,0,0,.4)', translate: `${(1 - finger) * 260}px ${(1 - finger) * 420}px`, scale: `${f >= tap && f < tap + 8 ? 0.8 : 1}`,
        opacity: ci(f, [44, 52], [0, 1]) * (1 - ci(f, [tap + 20, tap + 32], [0, 1]))}} />
      <div style={{position: 'absolute', top: 1330, left: 0, right: 0, textAlign: 'center', fontFamily: DM, fontSize: 34, color: '#9aa59a', opacity: ci(f, [80, 92], [0, 1])}}>
        Trabajamos con pocos negocios a la vez
      </div>
    </AbsoluteFill>
  );
};

export const R4 = {hook: 90, chat: 236, route: 216, statement: 72, end: 106};
export const R4_TOTAL = R4.hook + R4.chat + R4.route + R4.statement + R4.end;

export const Reel4: React.FC = () => {
  const s1 = R4.hook, s2 = s1 + R4.chat, s3 = s2 + R4.route, s4 = s3 + R4.statement;
  return (
    <AbsoluteFill>
      <Blobs />
      <Sequence durationInFrames={s1}><Hook /></Sequence>
      <Sequence from={s1} durationInFrames={R4.chat}><Chat /></Sequence>
      <Sequence from={s2} durationInFrames={R4.route}><Route /></Sequence>
      <Sequence from={s3} durationInFrames={R4.statement}><Statement /></Sequence>
      <Sequence from={s4} durationInFrames={R4.end}><End /></Sequence>
      <Audio src={staticFile('music4.mp3')} volume={(f) => interpolate(f, [0, 6, R4_TOTAL - 30, R4_TOTAL], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
