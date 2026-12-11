"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/* ---------- Hero: headline rises word by word on load ---------- */

export function HeroHeadline({ parts }: { parts: { text: string; accent?: boolean }[] }) {
  const reduce = useReducedMotion();
  const words = parts.flatMap((p) => p.text.split(" ").map((w) => ({ w, accent: !!p.accent })));
  const label = parts.map((p) => p.text).join(" ");

  return (
    <h1
      aria-label={label}
      className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-foreground"
    >
      {words.map(({ w, accent: isAccent }, i) => (
        <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${isAccent ? "text-lime-ink" : ""}`}
            initial={reduce ? { opacity: 0 } : { transform: "translateY(105%)" }}
            animate={reduce ? { opacity: 1 } : { transform: "translateY(0%)" }}
            transition={{ duration: reduce ? 0.3 : 0.8, delay: 0.15 + i * 0.09, ease: EASE_OUT }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && "\u00a0"}
        </span>
      ))}
    </h1>
  );
}

/* ---------- Floating CTA: appears once the visitor scrolls past a given section ---------- */

export function FloatingCta({ href, label, showAfterId }: { href: string; label: string; showAfterId?: string }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(!showAfterId);

  useEffect(() => {
    if (!showAfterId) return;
    const el = document.getElementById(showAfterId);
    if (!el) return;
    const update = () => setShow(el.getBoundingClientRect().bottom <= 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [showAfterId]);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="floating-cta"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} por WhatsApp`}
          title={label}
          className="press glow-ring fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-lime text-[#141414] shadow-[0_10px_40px_-8px_rgba(110,232,39,0.55)] hover:bg-pale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime sm:right-6 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(24px)" }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, transform: "translateY(0px)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(18px)" }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          {!reduce && <span className="absolute inset-0 animate-ping rounded-full bg-lime/40 [animation-duration:2.4s]" aria-hidden />}
          <svg viewBox="0 0 24 24" className="relative size-7" fill="currentColor" aria-hidden>
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35ZM12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44Zm8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.3l5.7-1.5a11.35 11.35 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03Z" />
          </svg>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ---------- Method: rail fills as the visitor scrolls the steps ---------- */

export function ProgressRail({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol ref={ref} className={`relative ${className ?? ""}`}>
      <span className="absolute bottom-6 left-[23px] top-6 w-px bg-border" aria-hidden />
      <motion.span
        className="absolute bottom-6 left-[23px] top-6 w-px origin-top bg-gradient-to-b from-lime to-mint"
        style={reduce ? undefined : { scaleY }}
        aria-hidden
      />
      {children}
    </ol>
  );
}

/* ---------- Difference: who earns what as your sales grow ---------- */

export function IncentiveChart() {
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { pathLength: 0 },
    whileInView: reduce ? { opacity: 1 } : { pathLength: 1 },
    viewport: { once: true, margin: "0px 0px -15% 0px" },
    transition: { duration: reduce ? 0.3 : 1.4, delay, ease: EASE_OUT },
  });

  return (
    <figure className="rounded-[28px] border border-border bg-card p-6 sm:p-10">
      <svg
        viewBox="0 0 600 300"
        className="h-auto w-full"
        role="img"
        aria-labelledby="incentive-title incentive-desc"
      >
        <title id="incentive-title">Lo que gana la agencia según tus ventas</title>
        <desc id="incentive-desc">
          La agencia tradicional gana lo mismo aunque tus ventas suban o bajen. Con el Plan Basic, nuestro ingreso
          empieza más bajo y solo sube cuando tus ventas suben.
        </desc>

        {/* axes */}
        <line x1="40" y1="260" x2="580" y2="260" className="stroke-border" strokeWidth="1" />
        <line x1="40" y1="20" x2="40" y2="260" className="stroke-border" strokeWidth="1" />
        <text x="580" y="288" textAnchor="end" className="fill-muted-foreground text-[13px]">
          Tus ventas
        </text>
        <text x="40" y="12" className="fill-muted-foreground text-[13px]">
          Lo que gana la agencia
        </text>

        {/* traditional: flat */}
        <motion.path
          d="M40 120 L580 120"
          fill="none"
          strokeWidth="3"
          strokeDasharray="8 8"
          className="stroke-muted-foreground"
          {...draw(0)}
        />
        <motion.text
          x="574"
          y="108"
          textAnchor="end"
          className="fill-muted-foreground text-[14px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: reduce ? 0 : 1.1, duration: 0.4 }}
        >
          Agencia tradicional
        </motion.text>

        {/* B2G: low base, rises with sales */}
        <motion.path
          d="M40 215 C 200 205, 360 150, 580 60"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          className="stroke-lime"
          {...draw(0.35)}
        />
        <motion.circle
          cx="580"
          cy="60"
          r="7"
          className="fill-lime"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: reduce ? 0 : 1.6, duration: 0.4, ease: EASE_OUT }}
          style={{ transformOrigin: "580px 60px" }}
        />
        <motion.text
          x="560"
          y="44"
          textAnchor="end"
          className="fill-lime text-[14px] font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: reduce ? 0 : 1.6, duration: 0.4 }}
        >
          BACK2GROW
        </motion.text>
      </svg>
      <figcaption className="mt-6 max-w-2xl text-muted-foreground">
        Con fee fijo, la agencia gana lo mismo vendas o no. Con el Plan Basic empezamos con un fee base bajo, y
        nuestro ingreso solo sube cuando suben tus ventas. Gráfica ilustrativa, sin escala.
      </figcaption>
    </figure>
  );
}

/* ---------- Transparency: the four attribution steps light up in order ---------- */

export function AttributionSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const reduce = useReducedMotion();
  const STEP = 0.35;

  return (
    <motion.ol
      className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      initial="off"
      whileInView="on"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      {/* connector on wide screens */}
      <span className="absolute left-[12%] right-[12%] top-[44px] hidden h-px bg-border lg:block" aria-hidden />
      <motion.span
        className="absolute left-[12%] right-[12%] top-[44px] hidden h-px origin-left bg-lime lg:block"
        variants={{ off: { scaleX: reduce ? 1 : 0 }, on: { scaleX: 1 } }}
        transition={{ duration: reduce ? 0 : STEP * (steps.length - 1), ease: "linear" }}
        aria-hidden
      />
      {steps.map((a, i) => (
        <li key={a.title} className="relative rounded-2xl border border-border bg-background p-6">
          <motion.span
            className="flex size-10 items-center justify-center rounded-full border font-display font-bold"
            variants={{
              off: { backgroundColor: "rgba(0,0,0,0)", color: "var(--brand-lime-ink)", borderColor: "var(--border)" },
              on: { backgroundColor: "var(--brand-lime)", color: "#141414", borderColor: "var(--brand-lime)" },
            }}
            transition={{ duration: 0.3, delay: reduce ? 0 : i * STEP }}
          >
            {i + 1}
          </motion.span>
          <motion.div
            variants={{ off: { opacity: reduce ? 1 : 0.35 }, on: { opacity: 1 } }}
            transition={{ duration: 0.4, delay: reduce ? 0 : i * STEP }}
          >
            <h3 className="mt-5 text-lg font-medium">{a.title}</h3>
            <p className="mt-2 text-muted-foreground">{a.text}</p>
          </motion.div>
        </li>
      ))}
    </motion.ol>
  );
}
