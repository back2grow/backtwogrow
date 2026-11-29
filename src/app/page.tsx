import { ArrowUpRight, Check, MessageCircle, X } from "lucide-react";
import { Header } from "@/components/site/header";
import { Wordmark, Isotype } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";
import { Faq } from "@/components/site/faq";
import { AttributionSteps, FloatingCta, HeroHeadline, IncentiveChart, ProgressRail } from "@/components/site/motion-pieces";
import { WA } from "@/lib/site";

/* ---------- content ---------- */

const PILLARS = [
  {
    title: "Publicidad digital",
    text: "Meta Ads, Google Ads, TikTok Ads y Pinterest Ads, elegidos según tu diagnóstico.",
  },
  {
    title: "Estrategia",
    text: "Oferta, públicos, embudo y presupuesto pensados para vender, no para sumar likes.",
  },
  {
    title: "Herramientas de IA",
    text: "Usamos herramientas de inteligencia artificial para investigar, analizar y optimizar más rápido, siempre con criterio humano.",
  },
];

const PLATFORMS = [
  {
    name: "Meta Ads",
    where: "Facebook · Instagram · Messenger",
    text: "Para conseguir mensajes, contactos, visitas y ventas.",
  },
  {
    name: "Google Ads",
    where: "Búsqueda · YouTube · Display",
    text: "Apareces cuando las personas buscan lo que tu empresa ofrece.",
  },
  {
    name: "TikTok Ads",
    where: "Video corto",
    text: "Nuevos públicos con video, para impulsar interés, contactos y compras.",
  },
  {
    name: "Pinterest Ads",
    where: "Contenido visual",
    text: "Para categorías donde la inspiración influye en la compra.",
  },
];

const STEPS = [
  {
    title: "Diagnóstico",
    text: "Revisamos tu oferta, tus clientes, tu competencia y lo que ya has probado en pauta.",
  },
  {
    title: "Estrategia",
    text: "Definimos objetivo, canales, públicos, mensajes y presupuesto.",
  },
  {
    title: "Lanzamiento y pruebas",
    text: "Activamos campañas y probamos públicos y anuncios para encontrar lo que vende.",
  },
  {
    title: "Optimización",
    text: "Ajustamos cada semana y te mostramos ventas atribuidas, no solo clics.",
  },
];

const PLAN_RESULTADOS = [
  "Diagnóstico de oferta, público y competencia",
  "Estrategia de pauta: objetivo, embudo y presupuesto",
  "Hasta 2 plataformas (Meta + Google o TikTok)",
  "Hasta 3 campañas activas con pruebas A/B",
  "Medición: píxel, API de conversiones y códigos de WhatsApp",
  "Copy de anuncios y guion de creativos",
  "Optimización semanal y reporte quincenal de ventas",
  "Reunión mensual de resultados",
];

const PLAN_PAUTA = ["1 plataforma", "Hasta 3 campañas activas", "Optimización semanal", "Informe mensual"];

const ESTRATEGICO_WHEN = [
  "Prefieres un costo fijo, sin comisión sobre ventas",
  "Vas a lanzar un producto, un mercado o un canal nuevo",
  "Necesitas investigación antes de invertir en pauta",
  "Tus ventas se cierran fuera de canales medibles",
];

const PLAN_ESTRATEGICO = [
  "Diagnóstico del negocio y de su presencia digital",
  "Investigación de mercado y de públicos",
  "Planeación estratégica y selección de canales",
  "Gestión, seguimiento y optimización de campañas",
  "Herramientas de IA para investigación, análisis y planeación",
];

const DIFFERENCE: [string, string, string][] = [
  ["Cómo cobra", "Una mensualidad fija alta", "Fee base bajo + comisión sobre ventas atribuidas"],
  ["Si no vendes", "Pagas la mensualidad completa", "Pagas solo el fee base"],
  ["Qué te reporta", "Alcance, clics y seguidores", "Ventas atribuidas, venta por venta"],
  ["Su incentivo", "Mantener el contrato", "Que vendas más"],
];

const ATTRIBUTION = [
  {
    title: "Anuncio con código",
    text: "Cada anuncio lleva un código o enlace propio que identifica de dónde llega el cliente.",
  },
  {
    title: "Chat etiquetado",
    text: "Tu equipo marca ese chat en WhatsApp Business o en tu CRM como “Pauta B2G”.",
  },
  {
    title: "Venta en 30 días",
    text: "Cuenta la venta neta pagada dentro de los 30 días desde el primer contacto.",
  },
  {
    title: "Tú revisas",
    text: "Te enviamos la lista venta por venta y tienes 5 días para objetar antes de facturar.",
  },
];

const FOR_YOU = [
  "Tu producto o servicio ya se vende.",
  "Puedes invertir desde $1.500.000 al mes en pauta.",
  "Tu margen bruto es de 30% o más.",
  "Respondes a tus clientes en menos de 1 hora.",
  "Registras tus ventas en un CRM o en WhatsApp Business.",
];

const NOT_INCLUDED = [
  "La inversión en pauta: la pagas directo a la plataforma",
  "Grabación y edición de video",
  "Contenido orgánico diario",
  "Atención de mensajes o cierre de ventas",
  "CRM, web o tienda online",
];

const FAQ = [
  {
    q: "¿Qué es exactamente BACK2GROW?",
    a: "Una agencia de publicidad digital y estrategia que usa herramientas de inteligencia artificial. Trabajamos con empresas que ya venden y quieren un aliado estratégico que mida su pauta en ventas, no en likes.",
  },
  {
    q: "¿El 9% no es mucho?",
    a: "Aplica al Plan Basic y es solo sobre ventas que llegaron por nuestras campañas, ventas que antes no tenías. Con una agencia de fee fijo pagas lo mismo aunque no vendas nada.",
  },
  {
    q: "¿Cómo saben qué venta vino de sus campañas?",
    a: "Cada anuncio lleva un código o enlace propio, tu equipo etiqueta el chat en WhatsApp Business o en tu CRM, y solo cuentan las ventas pagadas dentro de los 30 días desde el primer contacto. Te enviamos la lista venta por venta y tienes 5 días para objetar antes de facturar.",
  },
  {
    q: "¿Quién paga la pauta?",
    a: "Tú, directo a Meta o Google con tu tarjeta. Nunca la mezclamos con nuestros honorarios.",
  },
  {
    q: "¿Cuánto dura el contrato?",
    a: "Mínimo 4 meses. El primer mes es de aprendizaje del algoritmo y de ajuste de tu oferta.",
  },
  {
    q: "¿Garantizan resultados?",
    a: "No. Garantizamos método, medición y trabajo semanal. Por eso parte de nuestro ingreso depende de tus ventas.",
  },
  {
    q: "¿Qué plan me conviene?",
    a: "Si ya vendes, inviertes en pauta y puedes registrar tus ventas, el Plan Basic: fee base bajo más comisión sobre ventas. Si prefieres un costo fijo o necesitas estrategia e investigación antes de escalar, el Plan Premium. Si tu presupuesto es ajustado y solo necesitas anuncios en una plataforma, el Plan Solo Pauta Digital. En el diagnóstico te lo decimos con números.",
  },
  {
    q: "¿Qué pasa en el diagnóstico de 20 minutos?",
    a: "Revisamos tu oferta y tu pauta por videollamada, y te decimos con números qué plan tiene sentido para tu negocio. No tiene costo.",
  },
  {
    q: "Tengo otras dudas.",
    a: (
      <>
        Escríbenos por{" "}
        <a href={WA.dudas} target="_blank" rel="noopener noreferrer" className="text-lime underline underline-offset-4">
          WhatsApp
        </a>{" "}
        y te respondemos nosotros, no un bot.
      </>
    ),
  },
];

/* ---------- small pieces ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-lime">
      <span className="size-1.5 rounded-full bg-lime" aria-hidden />
      {children}
    </p>
  );
}

function CtaPrimary({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`press group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-center font-medium text-[#141414] hover:bg-pale ${className}`}
    >
      {children}
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5"
        aria-hidden
      />
    </a>
  );
}

function CtaGhost({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="press inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-lime/60 px-6 py-3 text-center font-medium text-lime hover:bg-lime/10"
    >
      {children}
    </a>
  );
}

/* ---------- page ---------- */

function PlanList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`mt-8 grid gap-3 border-t pt-8 ${dark ? "border-[#141414]/15" : "border-border"}`}>
      {items.map((f) => (
        <li key={f} className={`flex gap-3 ${dark ? "" : "text-foreground/85"}`}>
          <Check className={`mt-0.5 size-5 shrink-0 ${dark ? "" : "text-lime"}`} aria-hidden />
          {f}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Header logo={<Wordmark className="block w-[104px] sm:w-[120px] [&_svg]:h-auto [&_svg]:w-full" />} />

      <main id="inicio">
        {/* HERO */}
        <section className="p-2 sm:p-3">
          <div className="glow-hero grain relative flex min-h-[92svh] flex-col justify-end overflow-hidden rounded-[28px] px-6 pb-10 pt-32 sm:rounded-[36px] sm:px-10 sm:pb-14 lg:px-14">
            <Isotype className="pointer-events-none absolute -right-[18%] top-[8%] block w-[90%] text-lime/[0.07] sm:-right-[6%] sm:w-[58%] lg:w-[46%] [&_svg]:h-auto [&_svg]:w-full" />

            <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <Reveal>
                  <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-3 py-1.5 text-xs font-medium text-pale">
                    <span className="size-1.5 rounded-full bg-lime" aria-hidden />
                    Ganamos cuando tú vendes
                  </p>
                </Reveal>
                <HeroHeadline parts={[{ text: "Publicidad que" }, { text: "mueve", accent: true }, { text: "negocios." }]} />
              </div>

              <Reveal delay={0.55} className="max-w-md lg:justify-self-end">
                <p className="text-lg leading-relaxed text-foreground/80">
                  Un modelo de agencia en el que nuestro ingreso crece solo cuando crecen tus ventas. Medimos tu pauta
                  en ventas, venta por venta, no en likes.
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  <CtaPrimary href={WA.diagnostico}>Agenda tu diagnóstico de 20 minutos</CtaPrimary>
                  <p className="text-sm text-muted-foreground">
                    Sin costo · Trabajamos con pocos negocios a la vez
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FACTS STRIP */}
        <section aria-label="Cómo trabajamos" className="overflow-hidden border-b border-border py-6">
          <div className="marquee-track flex w-max gap-12 pr-12">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center gap-12" aria-hidden={k === 1}>
                {[
                  ["Fee base bajo", "y comisión solo sobre ventas atribuidas"],
                  ["Venta por venta", "así te reportamos resultados"],
                  ["Semanal", "optimización de campañas"],
                  ["20 min", "de diagnóstico sin costo"],
                ].map(([big, small]) => (
                  <li key={big} className="flex items-baseline gap-3 whitespace-nowrap">
                    <span className="font-display text-2xl font-bold text-lime">{big}</span>
                    <span className="text-muted-foreground">{small}</span>
                    <Isotype className="ml-9 block w-4 text-foreground/20 [&_svg]:h-auto [&_svg]:w-full" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* PROBLEM */}
        <section aria-labelledby="problema" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 sm:py-32 lg:px-14">
          <Reveal className="max-w-3xl">
            <Eyebrow>El problema</Eyebrow>
            <h2 id="problema" className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              Pagas pauta. Recibes likes. <span className="text-muted-foreground">¿Y las ventas?</span>
            </h2>
          </Reveal>
          <Reveal className="mt-12 rounded-[28px] border border-lime/30 bg-lime/[0.06] p-7 shadow-[0_24px_80px_-32px_rgba(110,232,39,0.45)] sm:p-12">
            <p className="max-w-4xl text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em]">
              La publicidad sí funciona. El problema es pagarla sin medirla en lo único que le importa a tu negocio:{" "}
              <span className="text-lime">ventas.</span>
            </p>
            <div className="mt-8">
              <CtaGhost href="#planes">Ver cómo trabajamos distinto</CtaGhost>
            </div>
          </Reveal>
        </section>

        {/* WHO WE ARE */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <Reveal>
              <Eyebrow>Quiénes somos</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Una agencia de publicidad digital y estrategia que usa herramientas de IA.{" "}
                <span className="text-muted-foreground">Un aliado, no un proveedor de anuncios.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
                Trabajamos con empresas que ya venden y quieren crecer con un equipo que piense su pauta en ventas. Usamos
                herramientas de inteligencia artificial para investigar tu mercado, analizar tus campañas y optimizarlas más
                rápido, siempre con criterio humano.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col justify-end">
              <ul className="border-t border-border">
                {PILLARS.map((p, i) => (
                  <li key={p.title} className="grid grid-cols-[1fr_auto] gap-2 border-b border-border py-5">
                    <span className="font-medium">{p.title}</span>
                    <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                    <span className="col-span-2 text-muted-foreground">{p.text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* PLATFORMS */}
        <section id="plataformas" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="rounded-[28px] bg-card p-6 sm:rounded-[36px] sm:p-10 lg:p-14">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <Reveal className="max-w-2xl">
                <Eyebrow>Plataformas</Eyebrow>
                <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">La plataforma no se elige por moda.</h2>
              </Reveal>
              <Reveal delay={0.06} className="max-w-sm">
                <p className="text-muted-foreground">
                  Se define en el diagnóstico, según dónde busca tu cliente, qué vendes y qué acción queremos conseguir.
                </p>
              </Reveal>
            </div>

            <ul className="mt-12 border-t border-border">
              {PLATFORMS.map((p, i) => (
                <Reveal as="li" key={p.name} delay={i * 0.05} className="group grid gap-2 border-b border-border py-7 sm:grid-cols-[3rem_1fr_1.2fr] sm:items-baseline sm:gap-8">
                  <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{p.name}</h3>
                    <p className="mt-1 text-sm text-lime">{p.where}</p>
                  </div>
                  <p className="text-foreground/80 sm:text-lg">{p.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* METHOD */}
        <section id="metodo" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>Cómo trabajamos</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Cuatro pasos, de tu diagnóstico a ventas medibles.</h2>
              <p className="mt-6 max-w-sm text-muted-foreground">
                Usamos herramientas de inteligencia artificial para investigar, analizar y optimizar, siempre con criterio
                humano. Las herramientas de IA apoyan; no prometen ventas.
              </p>
              <div className="mt-8">
                <CtaGhost href="#planes">Ver los planes</CtaGhost>
              </div>
            </Reveal>

            <ProgressRail>
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.05} className="relative grid grid-cols-[48px_1fr] gap-6 pb-10 last:pb-0">
                  <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-lime/50 bg-background font-display font-bold text-lime">
                    0{i + 1}
                  </span>
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="text-xl font-medium">{s.title}</h3>
                    <p className="mt-2 text-muted-foreground">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ProgressRail>
          </div>
        </section>

        {/* PLANS */}
        <section id="planes" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <Reveal className="mb-12 max-w-2xl">
            <Eyebrow>Nuestros planes</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Dos formas de crecer con nosotros.</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              La diferencia está en cómo pagas y en cuánta estrategia necesitas. En el diagnóstico te decimos cuál tiene
              sentido para tu negocio y te damos la propuesta con cifras, por escrito.
            </p>
          </Reveal>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* PLAN BASIC */}
            <Reveal className="relative flex flex-col overflow-hidden rounded-[28px] bg-lime p-7 pt-20 text-[#141414] sm:p-10 sm:pt-24">
              <Isotype className="pointer-events-none absolute -bottom-16 -right-16 block w-72 text-[#141414]/[0.07] [&_svg]:h-auto [&_svg]:w-full" />
              <a
                href={WA.resultados}
                target="_blank"
                rel="noopener noreferrer"
                className="press absolute right-5 top-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#141414] px-4 text-sm font-bold tracking-wide text-lime hover:bg-[#262626] sm:right-7 sm:top-7"
              >
                PLAN BASIC
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <span className="absolute left-7 top-7 rounded-full border border-[#141414]/30 px-3 py-1 text-xs font-medium sm:left-10 sm:top-9">
                Recomendado
              </span>

              <p className="relative text-sm font-medium text-[#141414]/70">Pauta a Resultados</p>
              <h3 className="relative mt-2 text-[clamp(1.875rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-tight">
                Pagas poco fijo. Ganamos con tus ventas.
              </h3>

              <div className="relative mt-6 rounded-2xl bg-[#141414] p-5 text-foreground">
                <p className="text-sm text-muted-foreground">Cómo pagas</p>
                <p className="mt-1 text-xl font-medium text-lime sm:text-2xl">Fee base bajo + comisión solo sobre lo que vendas</p>
              </div>

              <ul className="relative mt-6 flex flex-wrap gap-2" aria-label="Lo más importante">
                {["Fee base bajo", "Comisión solo si vendes", "Ventas medidas venta por venta", "Hasta 2 plataformas"].map((t) => (
                  <li key={t} className="rounded-full border border-[#141414]/25 bg-[#141414]/[0.06] px-4 py-2 text-sm font-semibold">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="relative">
                <PlanList items={PLAN_RESULTADOS} dark />
              </div>
              <p className="relative mt-8 max-w-lg text-[#141414]/75">
                Si tus campañas venden más, ganamos más. Si no venden, solo pagas el fee base.
              </p>
              <a
                href={WA.resultados}
                target="_blank"
                rel="noopener noreferrer"
                className="press relative mt-8 inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3 font-medium text-lime hover:bg-[#262626]"
              >
                Agendar diagnóstico para el Plan Basic
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </Reveal>

            {/* PLAN PREMIUM */}
            <Reveal delay={0.08} className="relative flex flex-col overflow-hidden rounded-[28px] border border-pale/25 bg-gradient-to-b from-[#1c1c1c] to-card p-7 pt-20 sm:p-10 sm:pt-24">
              <a
                href={WA.estrategico}
                target="_blank"
                rel="noopener noreferrer"
                className="press absolute right-5 top-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-pale/60 bg-pale/10 px-4 text-sm font-bold tracking-wide text-pale hover:bg-pale hover:text-[#141414] sm:right-7 sm:top-7"
              >
                PLAN PREMIUM
                <ArrowUpRight className="size-4" aria-hidden />
              </a>

              <p className="text-sm font-medium text-muted-foreground">Estrategia integral + pauta</p>
              <h3 className="mt-2 text-[clamp(1.875rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-tight">
                Estrategia completa antes de escalar.
              </h3>

              <div className="mt-6 rounded-2xl border border-border bg-background p-5">
                <p className="text-sm text-muted-foreground">Cómo pagas</p>
                <p className="mt-1 text-xl font-medium text-pale sm:text-2xl">Fee fijo mensual, sin comisión sobre ventas</p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Lo más importante">
                {["Fee fijo", "Sin comisión", "Investigación de mercado", "Herramientas de IA ampliadas"].map((t) => (
                  <li key={t} className="rounded-full border border-pale/25 bg-pale/[0.06] px-4 py-2 text-sm font-semibold text-pale">
                    {t}
                  </li>
                ))}
              </ul>

              <PlanList items={PLAN_ESTRATEGICO} />
              <h4 className="mt-8 font-medium">Cuándo elegirlo</h4>
              <ul className="mt-3 grid gap-2 text-muted-foreground">
                {ESTRATEGICO_WHEN.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-pale" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <CtaGhost href={WA.estrategico}>Agendar diagnóstico para el Plan Premium</CtaGhost>
              </div>
            </Reveal>
          </div>

          {/* SOLO PAUTA DIGITAL */}
          <Reveal className="mt-4">
            <div className="relative grid gap-8 overflow-hidden rounded-[28px] border-2 border-dashed border-lime/50 p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
              <div>
                <span className="inline-flex rounded-full bg-lime/15 px-3 py-1 text-xs font-bold text-lime">
                  ¿Presupuesto más ajustado?
                </span>
                <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-tight">
                  Plan Solo Pauta Digital
                </h3>
                <p className="mt-3 max-w-xl text-lg text-foreground/80">
                  Si ya tienes contenido y solo necesitas que más personas te conozcan, administramos tus anuncios en una
                  plataforma con un fee fijo accesible. Es la forma más económica de empezar con nosotros.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {PLAN_PAUTA.map((t) => (
                    <li key={t} className="rounded-full border border-lime/30 px-4 py-2 text-sm font-semibold text-lime">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <CtaPrimary href={WA.activa}>Quiero solo pauta digital</CtaPrimary>
                <p className="text-sm text-muted-foreground lg:text-right">
                  Te contamos el precio por WhatsApp. La inversión en pauta va aparte.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* DIFFERENCE */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <Reveal className="mb-10 max-w-3xl">
            <Eyebrow>La diferencia</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              Una agencia tradicional gana igual vendas o no.{" "}
              <span className="text-muted-foreground">Nosotros, no.</span>
            </h2>
          </Reveal>
          <Reveal>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] table-fixed border-collapse text-left">
                <caption className="sr-only">Agencia tradicional frente al Plan Basic de BACK2GROW</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-[24%] pb-4 pr-4"><span className="sr-only">Aspecto</span></th>
                    <th scope="col" className="pb-4 px-4 text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">
                      Agencia tradicional
                    </th>
                    <th scope="col" className="pb-4 pl-4 text-sm font-medium uppercase tracking-[0.15em] text-lime">
                      BACK2GROW · Plan Basic
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DIFFERENCE.map(([label, them, us]) => (
                    <tr key={label} className="border-b border-border align-top">
                      <th scope="row" className="py-5 pr-4 text-sm font-medium text-muted-foreground">{label}</th>
                      <td className="py-5 px-4 text-muted-foreground sm:text-lg">{them}</td>
                      <td className="py-5 pl-4 text-foreground sm:text-lg">{us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal className="mt-10">
            <IncentiveChart />
          </Reveal>
        </section>

        {/* TRANSPARENCY */}
        <section id="transparencia" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="rounded-[28px] bg-card p-6 sm:rounded-[36px] sm:p-10 lg:p-14">
            <Reveal className="mb-12 max-w-3xl">
              <Eyebrow>Transparencia</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Así sabemos qué venta vino de nuestras campañas.</h2>
            </Reveal>
            <AttributionSteps steps={ATTRIBUTION} />
            <p className="mt-8 text-sm text-muted-foreground">
              Los clientes que ya te compraban antes de la campaña no cuentan. Aplica al Plan Basic.
            </p>
          </div>
        </section>

        {/* FIT */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <Reveal className="mb-12 max-w-3xl">
            <Eyebrow>Para quién es</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Trabajamos con pocos negocios, los que pueden crecer con este modelo.</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal className="rounded-[28px] border border-lime/30 bg-card p-7 sm:p-10">
              <h3 className="text-xl font-medium text-lime">Es para ti si</h3>
              <ul className="mt-6 grid gap-4">
                {FOR_YOU.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-lime text-[#141414]">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.06} className="rounded-[28px] border border-border p-7 sm:p-10">
              <h3 className="text-xl font-medium text-muted-foreground">No incluye</h3>
              <ul className="mt-6 grid gap-4">
                {NOT_INCLUDED.map((t) => (
                  <li key={t} className="flex gap-3 text-muted-foreground">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-border">
                      <X className="size-3.5" aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">Estos servicios se cotizan aparte si los necesitas.</p>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="preguntas" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>Preguntas frecuentes</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Lo que nos preguntan antes de empezar.</h2>
            </Reveal>
            <Reveal delay={0.06}>
              <Faq items={FAQ} />
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="p-2 sm:p-3">
          <div className="glow-cta grain relative overflow-hidden rounded-[28px] px-6 py-20 sm:rounded-[36px] sm:px-10 sm:py-28 lg:px-14">
            <Isotype className="pointer-events-none absolute -bottom-[20%] -right-[10%] block w-[70%] text-lime/[0.08] sm:w-[40%] [&_svg]:h-auto [&_svg]:w-full" />
            <Reveal className="relative max-w-3xl">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-lime">Siguiente paso</p>
              <h2 className="text-[clamp(2.25rem,6vw,5rem)] font-medium leading-[1] tracking-[-0.035em]">
                Agenda tu diagnóstico <span className="text-lime">de 20 minutos.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg text-foreground/80">
                Revisamos tu oferta y tu pauta, y te decimos con números qué plan tiene sentido para tu negocio.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <CtaPrimary href={WA.diagnostico}>Agendar mi diagnóstico</CtaPrimary>
                <CtaGhost href={WA.dudas}>
                  <MessageCircle className="size-4" aria-hidden />
                  ¿Dudas? Escríbenos
                </CtaGhost>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

<SiteFooter />

      <FloatingCta href={WA.diagnostico} label="Agendar diagnóstico" />
    </>
  );
}

/* ---------- footer ---------- */

const FOOTER_COMMITMENTS = [
  "Propuesta y alcance por escrito antes de empezar",
  "Tu pauta se paga directo a la plataforma, nunca a nosotros",
  "Revisas cada venta 5 días antes de que facturemos",
  "Reporte de ventas atribuidas, venta por venta",
];

function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-[#101010]">
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-32 pt-16 sm:px-10 sm:pb-28 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <Wordmark className="block w-40 text-foreground [&_svg]:h-auto [&_svg]:w-full" />
            <p className="mt-5 max-w-xs text-lg leading-snug text-foreground">Publicidad que mueve negocios.</p>
            <p className="mt-3 max-w-xs text-muted-foreground">
              Agencia de publicidad digital y estrategia en Colombia. Usamos herramientas de IA. Ganamos cuando tú vendes.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <h2 className="text-sm font-medium text-foreground">Explora</h2>
            <ul className="mt-4 grid gap-3 text-muted-foreground">
              {[
                ["#metodo", "Cómo trabajamos"],
                ["#planes", "Planes"],
                ["#transparencia", "Cómo medimos tus ventas"],
                ["#preguntas", "Preguntas frecuentes"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-foreground focus-visible:text-foreground">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-medium text-foreground">Publicidad en</h2>
            <ul className="mt-4 grid gap-3 text-muted-foreground">
              {["Meta Ads", "Google Ads", "TikTok Ads", "Pinterest Ads"].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium text-foreground">Nuestro compromiso</h2>
            <ul className="mt-4 grid gap-3 text-muted-foreground">
              {FOOTER_COMMITMENTS.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">¿Hablamos de tu negocio? Te responde una persona del equipo, no un bot.</p>
          <a
            href={WA.general}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border px-5 text-sm text-muted-foreground hover:border-foreground/40 hover:text-foreground"
          >
            <MessageCircle className="size-4" aria-hidden />
            Escríbenos por WhatsApp
          </a>
        </div>

        <div className="mt-10 grid gap-4 border-t border-border pt-6 text-sm text-muted-foreground lg:grid-cols-[1fr_auto] lg:gap-10">
          <p className="max-w-3xl">
            Meta, Facebook, Instagram, Google, TikTok y Pinterest son marcas de sus propietarios. BACK2GROW no está
            afiliado a estas plataformas ni es respaldado por ellas. Los ejemplos y resultados son ilustrativos y no
            garantizan resultados para tu negocio.
          </p>
          <p className="lg:text-right">© 2026 BACK2GROW. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
