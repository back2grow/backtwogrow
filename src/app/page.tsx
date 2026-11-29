import { ArrowUpRight, Check, MessageCircle, X } from "lucide-react";
import { Header } from "@/components/site/header";
import { Wordmark, Isotype } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";
import { Faq } from "@/components/site/faq";
import { WA } from "@/lib/site";

/* ---------- content ---------- */

const PROBLEMS = [
  {
    title: "Reportes que no venden",
    text: "Alcance, clics y seguidores llenan el informe, pero nadie te dice cuánto vendiste gracias a la pauta.",
  },
  {
    title: "Una mensualidad que no cambia",
    text: "La agencia cobra lo mismo si tu negocio vende mucho, poco o nada.",
  },
  {
    title: "Promesas de “todo incluido”",
    text: "Contenido, web, CRM y pauta en un solo paquete que nadie alcanza a ejecutar bien.",
  },
];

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
    title: "IA aplicada",
    text: "Investigación, análisis y optimización más rápidos y consistentes, siempre con criterio humano.",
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

const PLAN_ACTIVA = [
  "Administración de anuncios en 1 plataforma",
  "Hasta 3 campañas activas a la vez",
  "Segmentación de públicos y zonas",
  "Pruebas de anuncios y públicos",
  "Optimización semanal",
  "Informe mensual con recomendaciones",
];

const PLAN_ESTRATEGICO = [
  "Diagnóstico del negocio y de su presencia digital",
  "Investigación de mercado y de públicos",
  "Planeación estratégica y selección de canales",
  "Gestión, seguimiento y optimización de campañas",
  "IA ampliada en investigación, análisis y planeación",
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
  "Puedes invertir en pauta cada mes, aparte de nuestros honorarios.",
  "Respondes a tus clientes en menos de 1 hora.",
  "Registras tus ventas en un CRM, Excel o WhatsApp Business.",
  "Quieres un aliado estratégico, no solo un proveedor de anuncios.",
];

const NOT_FOR_YOU = [
  "Todavía estás con la idea y no has vendido.",
  "No piensas invertir en publicidad.",
  "Nadie en tu equipo atiende los mensajes a tiempo.",
  "Buscas un curso para aprender a hacer anuncios.",
  "Esperas ventas garantizadas solo por anunciar.",
];

const IS_ISNT: [string, string][] = [
  ["Un equipo que administra tu publicidad con objetivos de venta", "Un curso ni una formación"],
  ["Medición de ventas atribuidas, venta por venta", "Reportes de likes y seguidores"],
  ["Optimización semanal con capacidad de trabajo definida", "Campañas, cambios o solicitudes ilimitados"],
  ["Copy de anuncios y guion de creativos", "Grabación y edición de video, ni contenido orgánico diario"],
  ["Recomendaciones para conectar la pauta con tu proceso comercial", "Atención de tus mensajes ni cierre de tus ventas"],
];

const FAQ = [
  {
    q: "¿Qué es exactamente BACK2GROW?",
    a: "Una agencia de publicidad digital, estrategia e inteligencia artificial. Trabajamos con empresas que ya venden y quieren un aliado estratégico que mida su pauta en ventas, no en likes.",
  },
  {
    q: "¿Cómo cobran?",
    a: "Depende del plan. Pauta a Resultados combina un fee base bajo con una comisión sobre las ventas que lleguen por nuestras campañas. Publicidad Digital Activa y el Plan Estratégico tienen fee fijo, sin comisión. En el diagnóstico te damos la propuesta con cifras y por escrito.",
  },
  {
    q: "¿Cómo saben qué venta vino de sus campañas?",
    a: "Cada anuncio lleva un código o enlace propio, tu equipo etiqueta el chat en WhatsApp Business o en tu CRM, y solo cuentan las ventas pagadas dentro de los 30 días desde el primer contacto. Te mostramos la lista venta por venta antes de facturar. Los clientes que ya te compraban antes de la campaña no cuentan.",
  },
  {
    q: "¿Quién paga la pauta?",
    a: "Tú, directo a Meta, Google, TikTok o Pinterest con tu tarjeta. Nunca la mezclamos con nuestros honorarios.",
  },
  {
    q: "¿Garantizan resultados?",
    a: "No. Garantizamos método, medición y trabajo semanal. Las ventas también dependen de tu oferta, tu precio y tu atención. Por eso, en Pauta a Resultados, parte de nuestro ingreso depende de que vendas.",
  },
  {
    q: "¿Cuál plan me conviene?",
    a: "Si ya vendes, inviertes en pauta y puedes medir tus ventas, Pauta a Resultados. Si quieres empezar con una sola plataforma y fee fijo, Publicidad Digital Activa. Si vas a lanzar algo nuevo o necesitas investigación antes de invertir, el Plan Estratégico. En el diagnóstico te lo decimos con números.",
  },
  {
    q: "¿Qué pasa en el diagnóstico de 20 minutos?",
    a: "Revisamos tu oferta y tu pauta por videollamada, y te decimos con números si tiene sentido trabajar juntos y con qué plan. No tiene costo.",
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
                    Publicidad digital · Estrategia · IA
                  </p>
                </Reveal>
                <Reveal delay={0.06}>
                  <h1 className="text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.035em] text-foreground">
                    Ganamos cuando <span className="text-lime">tú vendes.</span>
                  </h1>
                </Reveal>
              </div>

              <Reveal delay={0.14} className="max-w-md lg:justify-self-end">
                <p className="text-lg leading-relaxed text-foreground/80">
                  Un modelo de agencia en el que nuestro ingreso crece cuando crecen tus ventas. Medimos tu pauta en
                  ventas, venta por venta, no en likes.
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
        <section className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 sm:py-32 lg:px-14">
          <Reveal className="mb-12 max-w-3xl">
            <Eyebrow>El problema</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              Pagas pauta. Recibes likes. <span className="text-muted-foreground">¿Y las ventas?</span>
            </h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {PROBLEMS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="rounded-[28px] border border-border bg-card p-7 sm:p-8">
                <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-medium">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <Reveal>
              <Eyebrow>Quiénes somos</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Una agencia de publicidad digital, estrategia e IA.{" "}
                <span className="text-muted-foreground">Un aliado, no un proveedor de anuncios.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
                Trabajamos con empresas que ya venden y quieren crecer con un equipo que piense su pauta en ventas.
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
                Usamos inteligencia artificial para investigar, analizar y optimizar, siempre con criterio humano. La IA
                apoya; no promete ventas.
              </p>
              <div className="mt-8">
                <CtaGhost href="#planes">Ver los planes</CtaGhost>
              </div>
            </Reveal>

            <ol className="relative">
              <span className="absolute bottom-6 left-[23px] top-6 w-px bg-gradient-to-b from-lime via-mint/50 to-transparent" aria-hidden />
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
            </ol>
          </div>
        </section>

        {/* PLANS */}
        <section id="planes" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <Reveal className="mb-12 max-w-2xl">
            <Eyebrow>Nuestros planes</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Tres formas de crecer con nosotros.</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              En el diagnóstico te decimos cuál tiene sentido para tu negocio y te damos la propuesta con cifras, por
              escrito.
            </p>
          </Reveal>

          {/* Pauta a Resultados */}
          <Reveal className="relative overflow-hidden rounded-[28px] bg-lime p-7 text-[#141414] sm:p-10 lg:p-14">
            <Isotype className="pointer-events-none absolute -bottom-16 -right-16 block w-72 text-[#141414]/[0.07] [&_svg]:h-auto [&_svg]:w-full" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div className="flex flex-col">
                <span className="inline-flex w-fit rounded-full bg-[#141414] px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-lime">
                  Recomendado
                </span>
                <h3 className="mt-5 text-3xl font-medium tracking-tight sm:text-5xl">Pauta a Resultados</h3>
                <p className="mt-4 max-w-md text-lg text-[#141414]/80">
                  Estrategia y gestión de publicidad digital con un fee base bajo y una comisión solo sobre lo que vendas
                  por nuestras campañas.
                </p>
                <p className="mt-4 max-w-md text-[#141414]/75">
                  Si tus campañas venden más, ganamos más. Si no venden, solo pagas el fee base.
                </p>
                <p className="mt-6 max-w-md text-sm text-[#141414]/70">
                  Para negocios que ya venden, invierten en pauta, responden rápido a sus clientes y pueden registrar
                  sus ventas.
                </p>
                <a
                  href={WA.resultados}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press mt-8 inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3 font-medium text-lime hover:bg-[#262626]"
                >
                  Agendar diagnóstico
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
              <PlanList items={PLAN_RESULTADOS} dark />
            </div>
          </Reveal>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {/* Activa */}
            <Reveal className="flex flex-col rounded-[28px] border border-border bg-card p-7 sm:p-10">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">Fee fijo</span>
              <h3 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">Publicidad Digital Activa</h3>
              <p className="mt-3 max-w-md text-muted-foreground">
                Para negocios que ya tienen contenido y quieren empezar a anunciarse en una plataforma.
              </p>
              <PlanList items={PLAN_ACTIVA} />
              <div className="mt-auto pt-10">
                <CtaGhost href={WA.activa}>Agendar diagnóstico</CtaGhost>
              </div>
            </Reveal>

            {/* Estratégico */}
            <Reveal delay={0.08} className="flex flex-col rounded-[28px] border border-border bg-card p-7 sm:p-10">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">Fee fijo</span>
              <h3 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">Plan Estratégico</h3>
              <p className="mt-3 max-w-md text-muted-foreground">
                Para negocios que van a lanzar un producto, un mercado o un canal nuevo, o necesitan investigación antes
                de invertir en pauta.
              </p>
              <PlanList items={PLAN_ESTRATEGICO} />
              <div className="mt-auto pt-10">
                <CtaGhost href={WA.estrategico}>Agendar diagnóstico</CtaGhost>
              </div>
            </Reveal>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            En todos los planes la inversión en pauta la pagas directo a la plataforma. Grabación y edición de video,
            contenido orgánico diario, CRM, web o tienda online se cotizan aparte.
          </p>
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
                <caption className="sr-only">Agencia tradicional frente a Pauta a Resultados de BACK2GROW</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-[24%] pb-4 pr-4"><span className="sr-only">Aspecto</span></th>
                    <th scope="col" className="pb-4 px-4 text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">
                      Agencia tradicional
                    </th>
                    <th scope="col" className="pb-4 pl-4 text-sm font-medium uppercase tracking-[0.15em] text-lime">
                      BACK2GROW · Pauta a Resultados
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
        </section>

        {/* TRANSPARENCY */}
        <section id="transparencia" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="rounded-[28px] bg-card p-6 sm:rounded-[36px] sm:p-10 lg:p-14">
            <Reveal className="mb-12 max-w-3xl">
              <Eyebrow>Transparencia</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Así sabemos qué venta vino de nuestras campañas.</h2>
            </Reveal>
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {ATTRIBUTION.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 0.05} className="rounded-2xl border border-border bg-background p-6">
                  <span className="flex size-10 items-center justify-center rounded-full border border-lime/50 font-display font-bold text-lime">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-medium">{a.title}</h3>
                  <p className="mt-2 text-muted-foreground">{a.text}</p>
                </Reveal>
              ))}
            </ol>
            <p className="mt-8 text-sm text-muted-foreground">
              Los clientes que ya te compraban antes de la campaña no cuentan. Aplica al plan Pauta a Resultados.
            </p>
          </div>
        </section>

        {/* FIT */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <Reveal className="mb-12 max-w-2xl">
            <Eyebrow>Antes de agendar</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Trabajamos con pocos negocios, los que pueden crecer con este modelo.</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal className="rounded-[28px] border border-lime/30 bg-card p-7 sm:p-10">
              <h3 className="text-xl font-medium text-lime">Es para ti si…</h3>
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
              <h3 className="text-xl font-medium text-muted-foreground">No es para ti si…</h3>
              <ul className="mt-6 grid gap-4">
                {NOT_FOR_YOU.map((t) => (
                  <li key={t} className="flex gap-3 text-muted-foreground">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-border">
                      <X className="size-3.5" aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* IS / ISN'T */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>Sin letra pequeña</Eyebrow>
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Qué sí es y qué no es</h2>
          </Reveal>
          <Reveal>
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">Qué incluye y qué no incluye BACK2GROW</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="pb-4 pr-4 text-sm font-medium uppercase tracking-[0.15em] text-lime">Sí es</th>
                  <th scope="col" className="pb-4 pl-4 text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">No es</th>
                </tr>
              </thead>
              <tbody>
                {IS_ISNT.map(([yes, no]) => (
                  <tr key={yes} className="border-b border-border align-top">
                    <td className="py-5 pr-4 text-foreground sm:text-lg">{yes}</td>
                    <td className="py-5 pl-4 text-muted-foreground sm:text-lg">{no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="preguntas" className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>Preguntas frecuentes</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">Lo que nos preguntan antes de empezar</h2>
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

      <footer className="mx-auto w-full max-w-[1400px] px-6 pb-8 pt-16 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-10 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Wordmark className="block w-40 text-foreground [&_svg]:h-auto [&_svg]:w-full" />
            <p className="mt-4 max-w-xs text-muted-foreground">Publicidad digital · Estrategia · IA. Ganamos cuando tú vendes.</p>
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            <p className="text-sm uppercase tracking-[0.15em] text-muted-foreground">Escríbenos</p>
            <a
              href={WA.general}
              target="_blank"
              rel="noopener noreferrer"
              className="press font-display text-2xl font-bold text-foreground hover:text-lime"
            >
              +57 323 374 1770
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 BACK2GROW. Los resultados de clientes no son una garantía para tu negocio.</p>
          <p>
            Hecho con Claude Web Builder de{" "}
            <a href="https://tododeia.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
              Tododeia
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
