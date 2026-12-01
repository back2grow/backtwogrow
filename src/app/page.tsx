import { ArrowUpRight, Check, MessageCircle, Search, Infinity as InfinityIcon, Music2 } from "lucide-react";
import { Header } from "@/components/site/header";
import { Wordmark, Isotype } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";
import { Faq } from "@/components/site/faq";
import { FloatingCta, HeroHeadline } from "@/components/site/motion-pieces";
import { Mascot3D } from "@/components/site/mascot-3d";
import { DotField } from "@/components/site/dot-field";
import { CreativesMarquee } from "@/components/site/creatives";
import { WA } from "@/lib/site";

/* ---------- content ---------- */

const STEPS = [
  { title: "Diagnóstico", text: "Entendemos tu negocio en 20 minutos." },
  { title: "Estrategia", text: "Definimos canal, público y presupuesto." },
  { title: "Lanzamiento", text: "Creamos y publicamos tus anuncios." },
  { title: "Optimización", text: "Ajustamos cada semana para vender más." },
];

const CHANNELS = [
  {
    name: "Meta Ads",
    where: "Facebook · Instagram · WhatsApp",
    text: "Te ven mientras navegan y te escriben directo.",
    more: "Ideal para generar mensajes y ventas rápidas.",
    Icon: InfinityIcon,
  },
  {
    name: "Google Ads",
    where: "Búsqueda · YouTube",
    text: "Apareces justo cuando te están buscando.",
    more: "Ideal para clientes que ya saben lo que quieren.",
    Icon: Search,
  },
  {
    name: "TikTok Ads",
    where: "Video corto",
    text: "Llegas a públicos nuevos con video.",
    more: "Ideal para marcas que quieren darse a conocer.",
    Icon: Music2,
  },
];

type Plan = {
  key: string;
  label: string;
  sub: string;
  pay: string;
  badge?: string;
  href: string;
  cta: string;
  featured?: boolean;
  includes: string[];
};

const PLANS: Plan[] = [
  {
    key: "basic",
    label: "PLAN BASIC",
    sub: "Pauta Digital a Resultados",
    pay: "Fee base bajo + %",
    badge: "Recomendado",
    href: WA.resultados,
    cta: "Elige Basic",
    featured: true,
    includes: [
      "Diagnóstico de oferta y público",
      "Estrategia de pauta",
      "Hasta 2 plataformas",
      "Hasta 3 campañas con pruebas A/B",
      "Copy y guion de creativos",
      "Reporte quincenal de ventas",
    ],
  },
  {
    key: "premium",
    label: "PLAN PREMIUM",
    sub: "Estrategia + Pauta Digital",
    pay: "Fee base alto",
    href: WA.estrategico,
    cta: "Elige Premium",
    includes: [
      "Diagnóstico del negocio",
      "Investigación de mercado",
      "Estrategia y selección de canales",
      "Gestión y optimización de campañas",
      "Herramientas de IA ampliadas",
    ],
  },
  {
    key: "pauta",
    label: "SOLO PAUTA",
    sub: "Solo Pauta Digital",
    pay: "Fee fijo accesible",
    badge: "Presupuesto ajustado",
    href: WA.activa,
    cta: "Elige Solo Pauta",
    includes: ["1 plataforma", "Hasta 3 campañas activas", "Optimización semanal", "Informe mensual"],
  },
];

const DIFFERENCE: [string, string, string][] = [
  ["Cómo cobra", "Una mensualidad fija alta", "Fee base bajo + %"],
  ["Si no vendes", "Pagas la mensualidad completa", "Pagas solo el fee base"],
  ["Qué te reporta", "Alcance, clics y seguidores", "Ventas atribuidas, venta por venta"],
  ["Su incentivo", "Mantener el contrato", "Que vendas más"],
];

const FOR_YOU = [
  "Tu producto o servicio ya se vende.",
  "Puedes invertir desde $1.500.000 al mes en pauta.",
  "Tu margen bruto es de 30% o más.",
  "Respondes a tus clientes en menos de 1 hora.",
  "Registras tus ventas en un CRM o en WhatsApp Business.",
];

const FAQ = [
  {
    q: "¿Qué es exactamente BACK2GROW?",
    a: "Una agencia de publicidad digital y estrategia que usa herramientas de inteligencia artificial. Trabajamos con empresas que ya venden y quieren un aliado estratégico que mida su pauta en ventas, no en likes.",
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
    a: "Todos nuestros contratos son de 3 meses. El primer mes es de aprendizaje del algoritmo y de ajuste de tu oferta.",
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
      className={`press glow-ring group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-center font-medium text-[#141414] hover:bg-pale ${className}`}
    >
      {children}
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5"
        aria-hidden
      />
    </a>
  );
}

/* ---------- page ---------- */

function SectionHead({ eyebrow, title, sub, center = false, id }: { eyebrow: string; title: React.ReactNode; sub?: string; center?: boolean; id?: string }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? "mx-auto text-center [&>p:first-child]:justify-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
        {title}
      </h2>
      {sub && <p className="mt-5 text-lg text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

const SEC = "mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32 lg:px-14";

export default function Home() {
  return (
    <>
      <Header logo={<Wordmark className="block w-[104px] sm:w-[120px] [&_svg]:h-auto [&_svg]:w-full" />} />

      <main id="inicio">
        {/* HERO */}
        <section className="p-2 sm:p-3">
          <div className="grain relative overflow-hidden rounded-[28px] bg-[#171717] px-6 pb-12 pt-28 sm:rounded-[36px] sm:px-10 sm:pb-16 lg:px-14">
            <div className="calm-bg" aria-hidden>
              <span className="calm-blob b1" />
              <span className="calm-blob b2" />
              <span className="calm-blob b3" />
              <DotField className="absolute inset-0 h-full w-full opacity-60 [mask-image:radial-gradient(120%_90%_at_70%_40%,#000_35%,transparent_80%)]" />
            </div>

            <div className="relative z-10 grid min-h-[78svh] items-center gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
              <div className="order-2 lg:order-1">
                <HeroHeadline parts={[{ text: "Publicidad que" }, { text: "mueve", accent: true }, { text: "negocios." }]} />
                <Reveal delay={0.45}>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
                    BACK2GROW crea campañas completas para Meta, Google y TikTok sin que toques el Administrador de
                    Anuncios.
                  </p>
                </Reveal>
                <Reveal delay={0.6}>
                  <div className="mt-8 flex w-full flex-col gap-3 sm:w-fit">
                    <CtaPrimary href={WA.diagnostico}>Agenda tu diagnóstico de 20 minutos</CtaPrimary>
                    <p className="text-center text-sm text-muted-foreground">Sin costo · Pocos negocios a la vez</p>
                  </div>
                  <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-lime/40 bg-lime/10 px-4 py-2 text-sm font-medium text-pale">
                    <span className="size-2 rounded-full bg-lime" aria-hidden />
                    Ganamos cuando tú vendes
                  </p>
                </Reveal>
              </div>

              <div className="relative order-1 mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:order-2 lg:max-w-[480px]">
                <p className="bubble-in absolute -top-2 left-0 z-10 max-w-[200px] rounded-2xl rounded-bl-sm border border-lime/30 bg-[#101010]/90 px-4 py-3 text-sm text-foreground shadow-lg backdrop-blur sm:left-2 sm:top-4">
                  ¡Hola! Tú vendes, yo me encargo de tus anuncios.
                </p>
                <Mascot3D />
              </div>
            </div>
          </div>
        </section>

        {/* FACTS STRIP */}
        <section aria-label="Cómo trabajamos" className="overflow-hidden border-b border-border py-6">
          <div className="marquee-track flex w-max gap-12 pr-12">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center gap-12" aria-hidden={k === 1}>
                {[
                  ["Meta · Google · TikTok", "en un solo equipo"],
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
          <SectionHead id="problema" eyebrow="El problema" title={<>Pagas pauta. Recibes likes. <span className="text-muted-foreground">¿Y las ventas?</span></>} />
          <Reveal className="rounded-[28px] border border-lime/30 bg-lime/[0.06] p-7 shadow-[0_24px_80px_-32px_rgba(110,232,39,0.45)] sm:p-12">
            <p className="max-w-4xl text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em]">
              Publicas, inviertes, te esfuerzas… y sientes que <span className="text-lime">nadie ve tu marca.</span>
            </p>
            <p className="mt-5 max-w-2xl text-lg text-foreground/80">
              Tu producto es bueno. Solo falta que le llegue a la gente que sí te compraría.
            </p>
            <a href="#metodo" className="press mt-8 inline-flex min-h-12 items-center rounded-full border border-lime/60 px-6 font-medium text-lime hover:bg-lime/10">
              Ver cómo lo resolvemos
            </a>
          </Reveal>
        </section>

        {/* TESTIMONIOS */}
        <section id="testimonios" aria-labelledby="testimonios-title" className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
            <SectionHead
              id="testimonios-title"
              eyebrow="Testimonios"
              title="Creativos que venden."
              sub="Así se ven los anuncios que hacemos con herramientas de IA y criterio humano."
            />
          </div>
          <CreativesMarquee />
          <p className="mx-auto mt-6 max-w-[1400px] px-6 text-sm text-muted-foreground/70 sm:px-10 lg:px-14">
            Ejemplos ilustrativos de creativos. Las marcas que aparecen son ficticias.
          </p>
        </section>

        {/* HOW IT WORKS */}
        <section id="metodo" className={SEC}>
          <SectionHead eyebrow="Cómo funciona" title="Tú apruebas. Nosotros hacemos el resto." sub="Del diagnóstico a tus primeras ventas, sin que aprendas marketing." />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="group rounded-[24px] border border-border bg-card p-6 transition-colors duration-300 hover:border-lime/40">
                <span className="font-display text-4xl font-bold text-lime/80 transition-colors group-hover:text-lime">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* CHANNELS */}
        <section id="canales" className={SEC}>
          <SectionHead eyebrow="Canales" title="Decide dónde te van a ver." sub="Elegimos el canal según dónde está tu cliente." />
          <div className="grid gap-4 md:grid-cols-3">
            {CHANNELS.map(({ name, where, text, more, Icon }, i) => (
              <Reveal key={name} delay={i * 0.06}>
                <article tabIndex={0} className="group relative h-full overflow-hidden rounded-[28px] border border-border bg-card p-7 outline-none transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5 hover:border-lime/50 hover:shadow-[0_24px_60px_-28px_rgba(110,232,39,0.55)] focus-visible:-translate-y-1.5 focus-visible:border-lime/50 sm:p-8">
                  <span className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-lime/0 blur-3xl transition-colors duration-500 group-hover:bg-lime/20 group-focus-visible:bg-lime/20" aria-hidden />
                  <span className="relative flex size-14 items-center justify-center rounded-2xl border border-lime/30 bg-lime/10 text-lime transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-rotate-6 group-hover:scale-110 group-focus-visible:scale-110">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="relative mt-8 text-2xl font-medium tracking-tight">{name}</h3>
                  <p className="relative mt-1 text-sm text-lime">{where}</p>
                  <p className="relative mt-4 text-foreground/80">{text}</p>
                  <p className="relative mt-3 text-sm text-muted-foreground opacity-70 transition-[opacity,transform] duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {more}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WHY B2G */}
        <section className={SEC}>
          <SectionHead
            eyebrow="Por qué BACK2GROW"
            title={<>No somos otra agencia más. <span className="text-muted-foreground">Ganamos cuando tú vendes.</span></>}
          />
          <Reveal>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] table-fixed border-collapse text-left">
                <caption className="sr-only">Agencia tradicional frente a BACK2GROW</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-[24%] pb-4 pr-4"><span className="sr-only">Aspecto</span></th>
                    <th scope="col" className="px-4 pb-4 text-sm font-medium text-muted-foreground">Agencia tradicional</th>
                    <th scope="col" className="pb-4 pl-4 text-sm font-medium text-lime">BACK2GROW</th>
                  </tr>
                </thead>
                <tbody>
                  {DIFFERENCE.map(([label, them, us]) => (
                    <tr key={label} className="border-b border-border align-top">
                      <th scope="row" className="py-5 pr-4 text-sm font-medium text-muted-foreground">{label}</th>
                      <td className="px-4 py-5 text-muted-foreground sm:text-lg">{them}</td>
                      <td className="py-5 pl-4 text-foreground sm:text-lg">{us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        {/* PLANS */}
        <section id="planes" className={SEC}>
          <SectionHead center eyebrow="Planes" title="Elige cómo quieres crecer." sub="Te damos la propuesta con cifras en el diagnóstico." />
          <div className="mx-auto grid max-w-[1120px] gap-5 md:grid-cols-3 md:items-stretch">
            {PLANS.map((p, i) => (
              <Reveal key={p.key} delay={i * 0.07} className="h-full">
                <article
                  className={`group relative flex h-full flex-col rounded-[24px] p-6 transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 ${
                    p.featured
                      ? "glow-ring bg-[#1b2414] shadow-[0_30px_80px_-40px_rgba(110,232,39,0.7)]"
                      : "border border-border bg-card hover:border-lime/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold tracking-wide ${p.featured ? "bg-lime text-[#141414]" : "border border-border text-foreground"}`}>
                      {p.label}
                    </span>
                    {p.badge && (
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${p.featured ? "bg-lime/15 text-lime" : "bg-muted text-muted-foreground"}`}>
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-foreground/90">{p.sub}</h3>
                  <p className={`mt-2 font-display text-[1.75rem] font-bold leading-tight ${p.featured ? "text-lime" : "text-foreground"}`}>{p.pay}</p>

                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`press mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 font-medium ${
                      p.featured ? "glow-ring bg-lime text-[#141414] hover:bg-pale" : "border border-lime/50 text-lime hover:bg-lime/10"
                    }`}
                  >
                    {p.cta}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>

                  <p className="mt-7 text-sm font-medium text-foreground">Incluye:</p>
                  <ul className="mt-3 grid gap-2.5 text-[15px] text-foreground/80">
                    {p.includes.map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-7 text-xs text-muted-foreground/70">La inversión en pauta va aparte.</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-10 max-w-[1120px]">
            <p className="text-sm font-medium text-foreground">Es para ti si:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {FOR_YOU.map((t) => (
                <li key={t} className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="preguntas" className={SEC}>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>Preguntas</Eyebrow>
              <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">¿Tienes alguna pregunta?</h2>
            </Reveal>
            <Reveal delay={0.06}>
              <Faq items={FAQ} />
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="p-2 sm:p-3">
          <div className="grain relative overflow-hidden rounded-[28px] bg-[#171717] px-6 py-20 sm:rounded-[36px] sm:px-10 sm:py-28 lg:px-14">
            <div className="calm-bg" aria-hidden>
              <span className="calm-blob b2" />
              <span className="calm-blob b3" />
            </div>
            <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
              <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1] tracking-[-0.035em]">
                Mientras lo piensas, tu competencia <span className="text-lime">ya se está anunciando.</span>
              </h2>
              <div className="mt-10 flex flex-col items-center gap-3">
                <CtaPrimary href={WA.diagnostico}>Agendar mi diagnóstico</CtaPrimary>
                <p className="text-sm text-muted-foreground">20 minutos · Sin costo</p>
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
