import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import '@fontsource/red-hat-display/700.css';
import '@fontsource/red-hat-display/900.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';

const LIME = '#6EE827';
const MINT = '#00CD92';
const RH = '"Red Hat Display"';
const DM = '"DM Sans"';
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const ci = (f: number, i: number[], o: number[], e = ease) =>
  interpolate(f, i, o, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

/* ---------- shared bits ---------- */
const Grain: React.FC = () => (
  <AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'overlay', backgroundImage:
    `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/></filter><rect width='220' height='220' filter='url(%23n)'/></svg>")`}} />
);

const Sparks: React.FC<{color?: string; seed?: number}> = ({color = '#fff', seed = 1}) => {
  const f = useCurrentFrame();
  const pts = Array.from({length: 7}, (_, i) => {
    const r = Math.sin((i + 1) * 91.7 * seed) * 0.5 + 0.5;
    const r2 = Math.cos((i + 3) * 37.1 * seed) * 0.5 + 0.5;
    return {x: 80 + r * 920, y: 200 + r2 * 1500, s: 26 + (i % 3) * 16, ph: i * 1.7};
  });
  return (
    <AbsoluteFill>
      {pts.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: p.x, top: p.y - f * 0.6 * (1 + (i % 3) * 0.4),
          fontFamily: RH, fontWeight: 900, fontSize: p.s, color, opacity: 0.25 + 0.35 * Math.abs(Math.sin(f / 18 + p.ph)),
          transform: `rotate(${f * (i % 2 ? 2 : -2)}deg)`}}>+</div>
      ))}
    </AbsoluteFill>
  );
};

/* ---------- Scene 1: 3D phone with BACK2GROW profile ---------- */
const PW = 560, PH = 1140;
// Real @backtwogrow profile (Instagram Graph API, 1 Dec 2026): 12 latest posts, newest first.
const POSTS: {img: string; kind: 'img' | 'carousel' | 'reel'}[] = [
  {img: 'p0', kind: 'img'}, {img: 'p1', kind: 'carousel'}, {img: 'p2', kind: 'carousel'},
  {img: 'p3', kind: 'reel'}, {img: 'p4', kind: 'carousel'}, {img: 'p5', kind: 'reel'},
  {img: 'p6', kind: 'reel'}, {img: 'p7', kind: 'carousel'}, {img: 'p8', kind: 'reel'},
  {img: 'p9', kind: 'carousel'}, {img: 'p10', kind: 'carousel'}, {img: 'p11', kind: 'reel'},
];

const Badge: React.FC<{kind: string}> = ({kind}) => kind === 'img' ? null : (
  <svg width="22" height="22" viewBox="0 0 24 24" style={{position: 'absolute', top: 8, right: 8, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.6))'}}>
    {kind === 'reel'
      ? <><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="none" stroke="#fff" strokeWidth="2" /><path d="M10 8.5v7l6-3.5z" fill="#fff" /></>
      : <><rect x="7" y="2.5" width="14.5" height="14.5" rx="3" fill="#fff" /><path d="M4 7v11a2.5 2.5 0 0 0 2.5 2.5H17" fill="none" stroke="#fff" strokeWidth="2" /></>}
  </svg>
);

const Screen: React.FC = () => (
  <div style={{position: 'absolute', inset: 14, borderRadius: 66, overflow: 'hidden', background: '#000', fontFamily: '-apple-system, "Helvetica Neue", ' + DM, color: '#f5f5f5'}}>
    {/* status bar + island */}
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 46px 0', fontSize: 22, fontWeight: 700}}>
      <span>9:41</span>
      <span style={{display: 'flex', gap: 8, alignItems: 'center'}}>
        <span style={{fontSize: 16, letterSpacing: 1}}>▂▄▆█</span>
        <span style={{width: 34, height: 16, borderRadius: 5, border: '2px solid #ddd', padding: 2, display: 'inline-flex'}}><span style={{flex: 1, background: '#eee', borderRadius: 2}} /></span>
      </span>
    </div>
    <div style={{position: 'absolute', top: 16, left: '50%', marginLeft: -62, width: 124, height: 36, borderRadius: 20, background: '#000', boxShadow: '0 0 0 1px #111'}} />
    {/* header */}
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 26px 0'}}>
      <span style={{fontSize: 30, lineHeight: 1}}>‹</span>
      <span style={{fontSize: 27, fontWeight: 700}}>backtwogrow</span>
      <span style={{display: 'flex', gap: 16, fontSize: 26}}>🔔<span style={{fontWeight: 700}}>···</span></span>
    </div>
    {/* avatar + stats */}
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '22px 22px 0'}}>
      <div style={{width: 150, height: 150, borderRadius: 75, padding: 5, background: 'conic-gradient(#feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5, #feda75)', flexShrink: 0}}>
        <div style={{width: '100%', height: '100%', borderRadius: 70, border: '5px solid #000', overflow: 'hidden'}}>
          <Img src={staticFile('ig/avatar.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
        </div>
      </div>
      {[['88', 'publicaciones'], ['12,8 mil', 'seguidores'], ['155', 'seguidos']].map(([n, l]) => (
        <div key={l} style={{textAlign: 'center', flex: l === 'seguidores' ? 1.25 : 1}}>
          <div style={{fontSize: 27, fontWeight: 700, whiteSpace: 'nowrap'}}>{n}</div>
          <div style={{fontSize: 18, color: '#e5e5e5'}}>{l}</div>
        </div>
      ))}
    </div>
    {/* name + bio (verbatim) */}
    <div style={{padding: '16px 26px 0', fontSize: 20, lineHeight: 1.36}}>
      <div style={{fontWeight: 700}}>Backtwogrow | Anuncios en Redes Sociales</div>
      <div>Donde tu negocio escala con estrategia💰</div>
      <div>Anuncios profesionales con Meta ADS/Google ADS/TikTok ADS</div>
      <div>Consigue AQUÍ más información👇🏻</div>
      <div style={{color: '#e0f1ff', fontWeight: 600}}>🔗 backtwogrow.vercel.app</div>
    </div>
    {/* actions */}
    <div style={{display: 'flex', gap: 8, padding: '16px 26px 0'}}>
      <div style={{flex: 1, background: '#0095f6', borderRadius: 12, padding: '12px 0', textAlign: 'center', fontWeight: 700, fontSize: 20}}>Seguir</div>
      <div style={{flex: 1, background: '#262626', borderRadius: 12, padding: '12px 0', textAlign: 'center', fontWeight: 700, fontSize: 20}}>Mensaje</div>
      <div style={{width: 52, background: '#262626', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18}}>👤+</div>
    </div>
    {/* tabs */}
    <div style={{display: 'flex', marginTop: 20, borderBottom: '1px solid #262626'}}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{flex: 1, display: 'flex', justifyContent: 'center', padding: '12px 0', borderBottom: i === 0 ? '2px solid #fff' : '2px solid transparent', opacity: i === 0 ? 1 : 0.55}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
            {i === 0 && <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /></>}
            {i === 1 && <><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M10 8.5v7l6-3.5z" fill="#fff" /></>}
            {i === 2 && <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="12" cy="10" r="3" /><path d="M6.5 19a6 6 0 0 1 11 0" /></>}
          </svg>
        </div>
      ))}
    </div>
    {/* real grid */}
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2, marginTop: 2}}>
      {POSTS.map((p) => (
        <div key={p.img} style={{position: 'relative'}}>
          <Img src={staticFile(`ig/${p.img}.jpg`)} style={{width: '100%', aspectRatio: '4/5', objectFit: 'cover', display: 'block'}} />
          <Badge kind={p.kind} />
        </div>
      ))}
    </div>
  </div>
);

const PhoneBack: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 80, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden',
    background: 'linear-gradient(135deg,#3a3d3a 0%,#1c1e1c 45%,#2b2e2b 100%)', boxShadow: 'inset 0 0 0 4px #555'}}>
    <div style={{position: 'absolute', left: 36, top: 36, width: 230, height: 230, borderRadius: 64, background: 'rgba(255,255,255,.06)', border: '2px solid #4a4a4a'}}>
      {[[30, 30], [120, 30], [75, 118]].map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x, top: y, width: 84, height: 84, borderRadius: 42, background: 'radial-gradient(circle at 40% 40%,#2c3b52,#050505 60%)', border: '6px solid #555'}} />
      ))}
    </div>
    <Img src={staticFile('iso-lime.svg')} style={{position: 'absolute', left: '50%', top: '52%', width: 120, marginLeft: -60, opacity: 0.9}} />
  </div>
);

const PhoneScene: React.FC = () => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 16) * 9 * ci(f, [50, 80], [0, 1]) * ci(f, [110, 130], [1, 0]);
  const rotY = (f < 75 ? ci(f, [0, 75], [-170, 14]) : ci(f, [75, 125], [14, -10], inOut)) + sway;
  const rotX = ci(f, [0, 75], [22, 10]) + ci(f, [95, 170], [0, 30], inOut);
  const rotZ = ci(f, [0, 75], [-20, -3]) + ci(f, [110, 170], [0, -8], inOut);
  const dive = ci(f, [112, 172], [0, 1], Easing.bezier(0.7, 0, 0.84, 0));
  const s = ci(f, [0, 75], [0.5, 0.98]) * (1 + dive * 6.5);
  // avatar point relative to phone centre
  const ax = -(PW / 2 - 14 - 30 - 75), ay = -(PH / 2 - 14 - 210);
  const KX = 1.3, KY = 0.74;
  const tx = -ax * KX * s * ci(f, [100, 172], [0, 1], inOut);
  const ty = -ay * KY * s * ci(f, [100, 172], [0, 1], inOut) + ci(f, [0, 75], [120, 0]) + Math.sin(f / 12) * 18;
  const speed = f < 75 ? Math.abs(ci(f, [0, 75], [-170, 14]) - ci(f - 1, [0, 75], [-170, 14])) : 0;
  const blur = Math.min(14, speed * 1.4) + dive * 10;
  const glow = 0.5 + 0.5 * Math.sin(f / 14);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(60% 45% at 50% 50%, #12300a 0%, #060a05 70%, #000 100%)'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(110,232,39,.18) 1.5px, transparent 1.6px)', backgroundSize: '44px 44px', opacity: 0.5,
        maskImage: 'radial-gradient(60% 50% at 50% 50%, #000, transparent)'}} />
      <div style={{position: 'absolute', left: '50%', top: '50%', width: 900, height: 900, marginLeft: -450, marginTop: -450, borderRadius: 450,
        background: `radial-gradient(circle, rgba(110,232,39,${0.16 + glow * 0.08}), transparent 65%)`}} />
      <Sparks seed={1.3} />
      <AbsoluteFill style={{perspective: 1800, alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: PW, height: PH, position: 'relative', transformStyle: 'preserve-3d', filter: `blur(${blur}px)`,
          transform: `translate3d(${tx}px,${ty}px,0) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ + Math.sin(f / 20) * 2}deg) scale(${s})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 80, backfaceVisibility: 'hidden',
            background: 'linear-gradient(135deg,#9a9d9a,#3a3c3a 30%,#202220 70%,#8a8d8a)',
            boxShadow: `0 60px 140px -40px rgba(0,0,0,.9), 0 0 120px -30px rgba(110,232,39,${0.35 + glow * 0.2})`}}>
            <Screen />
            <div style={{position: 'absolute', inset: 14, borderRadius: 66, background: 'linear-gradient(115deg, rgba(255,255,255,.14) 0%, transparent 32%, transparent 70%, rgba(255,255,255,.05))'}} />
          </div>
          <PhoneBack />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#000', opacity: ci(f, [160, 175], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- Scene 2: logo rises out of the screen with glowing rings ---------- */
const RiseScene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f - 6, fps, config: {damping: 11, mass: 0.8}});
  const lift = ci(f, [6, 40], [0, -170]);
  return (
    <AbsoluteFill style={{background: '#030503', opacity: ci(f, [0, 6], [0, 1])}}>
      {/* tilted screen surface */}
      <AbsoluteFill style={{perspective: 1100}}>
        <div style={{position: 'absolute', left: -300, right: -300, top: 700, height: 2000, transform: `rotateX(64deg) translateY(${-f * 3}px)`,
          background: 'linear-gradient(#141414,#0b0b0b)', borderRadius: 120, boxShadow: 'inset 0 0 0 6px #2a2a2a'}}>
          {Array.from({length: 9}).map((_, i) => (
            <div key={i} style={{margin: '60px 340px 0', height: 46, borderRadius: 12, width: `${40 + ((i * 37) % 50)}%`, background: 'rgba(255,255,255,.08)', filter: 'blur(3px)'}} />
          ))}
        </div>
      </AbsoluteFill>
      {/* rings */}
      <AbsoluteFill style={{perspective: 1100, alignItems: 'center', justifyContent: 'center'}}>
        {[0, 1, 2, 3].map((i) => {
          const p = ((f + i * 9) % 36) / 36;
          return (
            <div key={i} style={{position: 'absolute', top: 1060, width: 300 + p * 520, height: 300 + p * 520, borderRadius: '50%',
              border: `6px solid ${LIME}`, opacity: (1 - p) * pop, transform: 'rotateX(72deg)',
              boxShadow: `0 0 40px ${LIME}, inset 0 0 40px ${LIME}`}} />
          );
        })}
        <div style={{position: 'absolute', top: 1060, width: 420, height: 420, borderRadius: '50%', transform: 'rotateX(72deg)',
          background: `radial-gradient(circle, rgba(110,232,39,.7), transparent 65%)`, opacity: pop}} />
        <div style={{position: 'absolute', top: 760 + lift, width: 300, height: 300, borderRadius: 78, background: LIME,
          transform: `scale(${pop}) rotateX(${(1 - pop) * 60}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 0 10px rgba(110,232,39,.25), 0 30px 120px rgba(110,232,39,.75)`}}>
          <Img src={staticFile('iso-dark.svg')} style={{width: 170}} />
        </div>
      </AbsoluteFill>
      <Sparks seed={2.1} />
    </AbsoluteFill>
  );
};

/* ---------- Scene 3: spinning logo card with orbiting text ---------- */
const OrbitScene: React.FC = () => {
  const f = useCurrentFrame();
  const spin = ci(f, [0, 60], [-200, 0], Easing.bezier(0.16, 1, 0.3, 1));
  const orbit = 'MÁS VENTAS · MÁS CLIENTES · MÁS VENTAS · MÁS CLIENTES · ';
  const chars = orbit.split('');
  const R = 330;
  const out = ci(f, [58, 72], [0, 1], Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(55% 40% at 50% 50%, #3d8f13 0%, #12360a 45%, #050c03 100%)'}}>
      {/* background outlined words */}
      <AbsoluteFill style={{justifyContent: 'center', opacity: 0.14, transform: `rotate(-12deg) scale(1.3) translateX(${-f * 4}px)`}}>
        {Array.from({length: 7}).map((_, i) => (
          <div key={i} style={{fontFamily: RH, fontWeight: 900, fontSize: 210, lineHeight: 0.95, whiteSpace: 'nowrap', color: 'transparent',
            WebkitTextStroke: '3px #c8ff9c', marginLeft: i % 2 ? -400 : 0}}>BACK2GROW BACK2GROW</div>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{perspective: 1400, alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + out * 5})`, filter: `blur(${out * 20}px)`}}>
        <div style={{position: 'relative', transformStyle: 'preserve-3d', transform: `rotateX(-14deg) rotateZ(-10deg)`}}>
          {/* orbit text */}
          <div style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: `rotateY(${f * 3.2}deg)`}}>
            {chars.map((c, i) => (
              <span key={i} style={{position: 'absolute', left: -20, top: -40, width: 40, textAlign: 'center', fontFamily: RH, fontWeight: 900, fontSize: 58,
                color: '#fff', textShadow: `0 0 20px ${LIME}`,
                transform: `rotateY(${(i / chars.length) * 360}deg) translateZ(${R}px)`}}>{c}</span>
            ))}
          </div>
          <div style={{position: 'absolute', left: -150, top: -150, width: 300, height: 300, borderRadius: 78, background: `linear-gradient(145deg,#a6ff70,${LIME} 45%,#3fae12)`,
            transform: `rotateY(${spin}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 0 3px rgba(255,255,255,.35) inset, 0 40px 140px rgba(110,232,39,.8)`}}>
            <Img src={staticFile('iso-dark.svg')} style={{width: 170}} />
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: ci(f, [64, 72], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- Kinetic typography ---------- */
type W = {
  t: string; at: number; x?: number; y: number; size?: number; color?: string; glow?: string;
  bar?: string; barText?: string; font?: string; weight?: number; from?: [number, number, number]; italic?: boolean; align?: 'center' | 'left' | 'right';
};

const Word: React.FC<{w: W; end: number}> = ({w, end}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - w.at, fps, config: {damping: 15, mass: 0.75, stiffness: 120}});
  const [rx, ry, rz] = w.from ?? [70, 0, 0];
  const o = ci(f, [w.at, w.at + 5], [0, 1]) * ci(f, [end - 8, end], [1, 0]);
  const exit = ci(f, [end - 8, end], [0, 1], Easing.in(Easing.cubic));
  const size = w.size ?? 190;
  const glow = w.glow ? `0 0 18px ${w.glow}, 0 0 60px ${w.glow}, 0 0 120px ${w.glow}` : undefined;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: w.y, display: 'flex', justifyContent: w.align === 'left' ? 'flex-start' : w.align === 'right' ? 'flex-end' : 'center',
      padding: '0 60px', transform: `translateX(${w.x ?? 0}px)`, perspective: 1200}}>
      <div style={{
        fontFamily: w.font ?? RH, fontWeight: w.weight ?? 900, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.045, whiteSpace: 'nowrap',
        color: w.color ?? '#111', textShadow: glow, fontStyle: w.italic ? 'italic' : undefined,
        background: w.bar, padding: w.bar ? `${size * 0.06}px ${size * 0.16}px ${size * 0.12}px` : undefined, borderRadius: w.bar ? size * 0.12 : undefined,
        opacity: o, filter: `blur(${(1 - p) * 22 + exit * 24}px)`,
        transform: `rotateX(${rx * (1 - p)}deg) rotateY(${ry * (1 - p)}deg) rotateZ(${rz * (1 - p)}deg) translateY(${(1 - p) * 120}px) scale(${0.7 + 0.3 * p + exit * 0.25})`,
      }}>{w.t}</div>
    </div>
  );
};

const Card: React.FC<{words: W[]; end: number; dark?: boolean; tilt?: number}> = ({words, end, dark, tilt = 0}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: dark ? '#000' : 'radial-gradient(70% 55% at 50% 48%, #ffffff 0%, #e5e9e2 45%, #8f978c 100%)'}}>
      {dark && <AbsoluteFill style={{background: 'radial-gradient(50% 30% at 50% 50%, rgba(110,232,39,.10), transparent)'}} />}
      <AbsoluteFill style={{perspective: 1600}}>
        <AbsoluteFill style={{transform: `rotateY(${tilt + Math.sin(f / 30) * 4}deg) rotateX(${Math.cos(f / 35) * 3}deg) scale(${1 + f * 0.0012})`}}>
          {words.map((w, i) => <Word key={i} w={w} end={end} />)}
        </AbsoluteFill>
      </AbsoluteFill>
      <Sparks color={dark ? '#fff' : '#111'} seed={tilt + 3} />
    </AbsoluteFill>
  );
};

const Bars: React.FC<{end: number}> = ({end}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const H = [260, 380, 330, 520, 610, 760, 940];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: 'radial-gradient(60% 40% at 50% 70%, rgba(110,232,39,.22), transparent)'}} />
      <AbsoluteFill style={{perspective: 1400}}>
        <div style={{position: 'absolute', left: 90, right: 90, bottom: 360, height: 1000, display: 'flex', alignItems: 'flex-end', gap: 26,
          transform: `rotateY(${-14 + f * 0.25}deg) rotateX(8deg)`}}>
          {H.map((h, i) => {
            const p = spring({frame: f - 2 - i * 2.5, fps, config: {damping: 13, mass: 0.8}});
            return (
              <div key={i} style={{flex: 1, height: h * p, borderRadius: 22, background: `linear-gradient(180deg, ${i === 6 ? '#d6ff9c' : LIME}, rgba(110,232,39,.15))`,
                boxShadow: `0 0 ${i === 6 ? 90 : 40}px rgba(110,232,39,${i === 6 ? 0.9 : 0.45})`, opacity: ci(f, [end - 8, end], [1, 0])}} />
            );
          })}
        </div>
      </AbsoluteFill>
      <Word w={{t: 'y lo ajustamos', at: 10, y: 210, size: 104, color: '#fff', from: [0, -60, 0]}} end={end} />
      <Word w={{t: 'cada semana.', at: 22, y: 330, size: 132, color: LIME, glow: 'rgba(110,232,39,.55)', from: [80, 0, -10]}} end={end} />
      <Sparks seed={5.5} />
    </AbsoluteFill>
  );
};

/* ---------- Final: logo reveal + CTA ---------- */
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - 4, fps, config: {damping: 16, mass: 1}});
  const sweep = ci(f, [14, 50], [-120, 220], inOut);
  const cta = spring({frame: f - 62, fps, config: {damping: 12}});
  const pulse = 1 + 0.025 * Math.sin(f / 6);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: `radial-gradient(45% 25% at 50% 36%, rgba(110,232,39,${0.12 + 0.05 * Math.sin(f / 15)}), transparent)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center',
        opacity: ci(f, [0, 14], [0, 1]), filter: `blur(${(1 - p) * 26}px) drop-shadow(0 0 30px rgba(255,255,255,.35)) drop-shadow(0 0 70px rgba(110,232,39,.35))`,
        transform: `scale(${0.85 + 0.15 * p})`}}>
        <div style={{position: 'relative', width: 620}}>
          <Img src={staticFile('word-white.svg')} style={{width: 620, display: 'block'}} />
          <div style={{position: 'absolute', inset: 0, WebkitMaskImage: `url(${staticFile('word-white.svg')})`, WebkitMaskSize: '100% 100%',
            background: `linear-gradient(100deg, transparent ${sweep - 20}%, ${LIME} ${sweep}%, transparent ${sweep + 20}%)`}} />
        </div>
      </div>
      <Word w={{t: 'Publicidad que mueve negocios.', at: 40, y: 880, size: 60, color: '#e9e9e9', font: DM, weight: 500, from: [60, 0, 0]}} end={9999} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center', opacity: ci(f, [62, 68], [0, 1])}}>
        <div style={{transform: `scale(${cta * pulse})`, background: LIME, color: '#0d0d0d', fontFamily: DM, fontWeight: 700, fontSize: 50, padding: '36px 64px', borderRadius: 999,
          boxShadow: '0 0 0 12px rgba(110,232,39,.15), 0 30px 90px -10px rgba(110,232,39,.75)'}}>Agenda tu diagnóstico →</div>
      </div>
      <Word w={{t: '20 minutos · sin costo · por WhatsApp', at: 80, y: 1280, size: 40, color: '#cfcfcf', font: DM, weight: 400, from: [0, 0, 0]}} end={9999} />
      <Word w={{t: 'Pocos negocios a la vez', at: 92, y: 1350, size: 32, color: '#7d7d7d', font: DM, weight: 400, from: [0, 0, 0]}} end={9999} />
      <Sparks seed={7.7} />
      <AbsoluteFill style={{background: '#000', opacity: ci(f, [110, 123], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- Timeline ---------- */
// beat grid: 128 BPM ≈ 14 frames/beat; drop at frame 300 (10 s)
export const Reel: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence from={0} durationInFrames={176}><PhoneScene /></Sequence>
      <Sequence from={170} durationInFrames={62}><RiseScene /></Sequence>
      <Sequence from={228} durationInFrames={72}><OrbitScene /></Sequence>

      {/* light: the pain */}
      <Sequence from={300} durationInFrames={46}>
        <Card end={46} tilt={-8} words={[
          {t: '¿Sin', at: 0, y: 720, size: 200, from: [0, -80, 0]},
          {t: 'tiempo', at: 12, y: 930, size: 200, color: '#fff', bar: '#111', from: [-70, 0, 8]},
        ]} />
      </Sequence>
      <Sequence from={346} durationInFrames={46}>
        <Card end={46} tilt={8} words={[
          {t: 'para hacer', at: 0, y: 700, size: 150, from: [0, 80, 0]},
          {t: 'anuncios?', at: 12, y: 880, size: 210, color: '#1f5a07', from: [80, 0, -8]},
        ]} />
      </Sequence>
      <Sequence from={392} durationInFrames={44}>
        <Card end={44} tilt={-6} words={[
          {t: 'Tú atiendes', at: 0, y: 700, size: 160, from: [0, -70, 0]},
          {t: 'tu negocio.', at: 12, y: 900, size: 150, color: '#fff', bar: '#111', from: [-60, 0, 0]},
        ]} />
      </Sequence>

      {/* dark: the promise */}
      <Sequence from={436} durationInFrames={48}>
        <Card dark end={48} tilt={6} words={[
          {t: 'Nosotros', at: 0, y: 650, size: 210, color: LIME, glow: 'rgba(110,232,39,.6)', from: [90, 0, 0]},
          {t: 'hacemos', at: 12, y: 870, size: 130, color: '#fff', from: [0, 70, 0]},
          {t: 'el marketing.', at: 20, y: 1010, size: 130, color: '#fff', glow: 'rgba(255,255,255,.25)', from: [0, -70, 0]},
        ]} />
      </Sequence>
      <Sequence from={484} durationInFrames={46}>
        <Card dark end={46} tilt={-8} words={[
          {t: '30 creativos', at: 0, y: 700, size: 170, color: '#fff', glow: 'rgba(255,255,255,.3)', from: [-80, 0, 0]},
          {t: 'con IA', at: 12, y: 890, size: 190, color: MINT, glow: 'rgba(0,205,146,.6)', from: [0, 90, 0]},
          {t: 'cada mes.', at: 22, y: 1080, size: 110, color: '#d9d9d9', from: [70, 0, 0]},
        ]} />
      </Sequence>
      <Sequence from={530} durationInFrames={40}>
        <Card dark end={40} tilt={8} words={[
          {t: 'Meta', at: 0, y: 600, size: 190, color: '#fff', glow: 'rgba(255,255,255,.3)', from: [0, -90, 0]},
          {t: 'Google', at: 8, y: 800, size: 190, color: LIME, glow: 'rgba(110,232,39,.55)', from: [90, 0, 0]},
          {t: 'TikTok', at: 16, y: 1000, size: 190, color: MINT, glow: 'rgba(0,205,146,.55)', from: [0, 90, 0]},
        ]} />
      </Sequence>
      <Sequence from={570} durationInFrames={46}><Bars end={46} /></Sequence>

      <Sequence from={612} durationInFrames={123}><EndScene /></Sequence>

      <AbsoluteFill style={{pointerEvents: 'none'}}><Grain /></AbsoluteFill>
      <Audio src={staticFile('music.mp3')} volume={(f) => interpolate(f, [0, 10, 690, 735], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
          </AbsoluteFill>
  );
};
