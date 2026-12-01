"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Groby — the BACK2GROW mascot: a gentle robot dinosaur.
 * Idle: floats, breathes, blinks, wags its tail, its belly screen "reads" campaign bars.
 * Interactive: eyes and head follow the visitor's pointer. Waves once on load.
 * Everything calms down to a still pose under prefers-reduced-motion.
 */
export function Mascot({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 });
  const eyeX = useTransform(sx, [-1, 1], [-7, 7]);
  const eyeY = useTransform(sy, [-1, 1], [-5, 5]);
  const headRot = useTransform(sx, [-1, 1], [-5, 5]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width * 0.62;
      const cy = r.top + r.height * 0.34;
      px.set(Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2))));
      py.set(Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2))));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, px, py]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 420 420"
      className={`dino ${reduce ? "dino--still" : ""} ${className}`}
      role="img"
      aria-label="Groby, la mascota de BACK2GROW: un robot dinosaurio amable que saluda"
    >
      <defs>
        <linearGradient id="dino-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4d4d4d" />
          <stop offset="1" stopColor="#262626" />
        </linearGradient>
        <linearGradient id="dino-head" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5a5a5a" />
          <stop offset="1" stopColor="#2c2c2c" />
        </linearGradient>
        <linearGradient id="dino-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BEFFB0" />
          <stop offset="1" stopColor="#6EE827" />
        </linearGradient>
        <radialGradient id="dino-eye" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#E9FFE0" />
          <stop offset="0.45" stopColor="#6EE827" />
          <stop offset="1" stopColor="#2E8C12" />
        </radialGradient>
        <radialGradient id="dino-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#6EE827" stopOpacity="0.35" />
          <stop offset="1" stopColor="#6EE827" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* halo + ground shadow */}
      <circle cx="215" cy="215" r="190" fill="url(#dino-halo)" />
      <ellipse className="dino-shadow" cx="208" cy="394" rx="118" ry="13" fill="#000" opacity="0.45" />

      <g className="dino-float">
        {/* tail */}
        <g className="dino-tail">
          <path
            d="M128 300 C 78 312, 40 292, 30 254 C 26 238, 46 232, 52 248 C 64 274, 92 284, 132 268 Z"
            fill="url(#dino-body)"
          />
          <path d="M44 246 l-8 -16 l16 6 Z M62 270 l-6 -18 l15 9 Z" fill="url(#dino-plate)" className="dino-plates" />
        </g>

        {/* legs */}
        <rect x="140" y="318" width="48" height="64" rx="22" fill="url(#dino-body)" />
        <rect x="232" y="318" width="48" height="64" rx="22" fill="url(#dino-body)" />
        <path d="M142 372 h44 M234 372 h44" stroke="#6EE827" strokeWidth="6" strokeLinecap="round" opacity="0.85" />

        {/* back plates along the body */}
        <g className="dino-plates" fill="url(#dino-plate)">
          <path d="M98 250 q-6 -30 18 -40 q4 22 -18 40 Z" />
          <path d="M114 214 q-2 -32 24 -38 q0 24 -24 38 Z" />
          <path d="M140 188 q4 -30 30 -32 q-4 24 -30 32 Z" />
        </g>

        {/* body */}
        <ellipse cx="210" cy="274" rx="104" ry="88" fill="url(#dino-body)" stroke="#BEFFB0" strokeOpacity="0.14" strokeWidth="2" />
        <ellipse cx="190" cy="236" rx="60" ry="22" fill="#fff" opacity="0.05" />

        {/* belly screen */}
        <rect x="160" y="248" width="104" height="78" rx="26" fill="#0d0d0d" stroke="#00CD92" strokeOpacity="0.45" strokeWidth="2" />
        <g className="dino-bars">
          <rect className="dino-bar b1" x="178" y="300" width="12" height="16" rx="4" fill="#00CD92" />
          <rect className="dino-bar b2" x="196" y="300" width="12" height="16" rx="4" fill="#6EE827" />
          <rect className="dino-bar b3" x="214" y="300" width="12" height="16" rx="4" fill="#6EE827" />
          <rect className="dino-bar b4" x="232" y="300" width="12" height="16" rx="4" fill="#BEFFB0" />
        </g>
        <path d="M176 270 C 196 262, 214 274, 246 258" stroke="#6EE827" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.9" />
        <circle cx="246" cy="258" r="4" fill="#BEFFB0" />

        {/* bolts */}
        <circle cx="132" cy="286" r="4" fill="#555" />
        <circle cx="290" cy="290" r="4" fill="#555" />

        {/* left arm */}
        <rect x="134" y="246" width="22" height="50" rx="11" fill="url(#dino-head)" transform="rotate(18 145 250)" />

        {/* neck */}
        <rect x="214" y="176" width="64" height="70" rx="28" fill="url(#dino-body)" />

        {/* head (follows pointer) */}
        <motion.g style={reduce ? undefined : { rotate: headRot, transformBox: "view-box", originX: "250px", originY: "200px" }}>
          {/* antenna */}
          <line x1="256" y1="74" x2="256" y2="44" stroke="#555" strokeWidth="5" strokeLinecap="round" />
          <circle className="dino-antenna" cx="256" cy="38" r="10" fill="#6EE827" />

          {/* head plates */}
          <g className="dino-plates" fill="url(#dino-plate)">
            <path d="M184 112 q-18 -18 -6 -38 q14 14 6 38 Z" />
            <path d="M200 86 q-10 -24 8 -38 q8 20 -8 38 Z" />
          </g>

          <rect x="172" y="68" width="196" height="144" rx="66" fill="url(#dino-head)" stroke="#BEFFB0" strokeOpacity="0.14" strokeWidth="2" />
          {/* snout */}
          <ellipse cx="330" cy="168" rx="52" ry="40" fill="url(#dino-head)" />
          <ellipse cx="300" cy="96" rx="60" ry="16" fill="#fff" opacity="0.06" />

          {/* visor */}
          <rect x="208" y="104" width="136" height="66" rx="33" fill="#0b0b0b" stroke="#6EE827" strokeOpacity="0.35" strokeWidth="2" />

          {/* eyes */}
          <motion.g style={reduce ? undefined : { x: eyeX, y: eyeY }}>
            <g className="dino-blink">
              <ellipse cx="250" cy="137" rx="14" ry="17" fill="url(#dino-eye)" />
              <ellipse cx="304" cy="137" rx="14" ry="17" fill="url(#dino-eye)" />
              <circle cx="245" cy="130" r="4.5" fill="#fff" />
              <circle cx="299" cy="130" r="4.5" fill="#fff" />
            </g>
          </motion.g>

          {/* cheeks + smile */}
          <ellipse cx="226" cy="186" rx="11" ry="6" fill="#BEFFB0" opacity="0.28" />
          <ellipse cx="350" cy="184" rx="11" ry="6" fill="#BEFFB0" opacity="0.28" />
          <path d="M276 186 Q 300 202 324 186" stroke="#6EE827" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="362" cy="160" r="3" fill="#111" />
        </motion.g>
        {/* right arm: waves */}
        <g className="dino-wave">
          <rect x="312" y="230" width="22" height="58" rx="11" fill="url(#dino-head)" stroke="#BEFFB0" strokeOpacity="0.14" strokeWidth="2" />
          <circle cx="323" cy="228" r="14" fill="url(#dino-head)" stroke="#BEFFB0" strokeOpacity="0.14" strokeWidth="2" />
          <path d="M313 219 l-4 -9 M323 214 v-10 M333 219 l4 -9" stroke="#6EE827" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
