import {
  ArrowUpRight,
  Check,
  ClipboardList,
  Clock,
  Infinity as InfinityIcon,
  MessageCircle,
  Music2,
  Search,
  ShoppingBag,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { Header } from "@/components/site/header";
import { PlatformLogos, InstagramLogo, FacebookLogo } from "@/components/site/platform-logos";
import { Wordmark, Isotype } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";
import { Faq } from "@/components/site/faq";
import { FloatingCta, HeroHeadline } from "@/components/site/motion-pieces";
import { Mascot3D } from "@/components/site/mascot-3d";
import { DotField } from "@/components/site/dot-field";
import { CreativesMarquee } from "@/components/site/creatives";
import { ToolsMarquee } from "@/components/site/tools";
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
  key: "basic" | "premium";
  label: string;
  sub: string;
  badge?: string;
  href: string;
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  { key: "basic", label: "PLAN BÁSICO", sub: "Solo Pauta Digital", badge: "Para empezar", href: WA.activa, cta: "Elige Básico" },
  {
    key: "premium",
    label: "PLAN PREMIUM",
    sub: "Estrategia + Pauta Digital",
    badge: "Más completo",
    href: WA.estrategico,
    cta: "Elige Premium",
    featured: true,
  },
];

/* One entry per comparison row: what each plan offers for the same benefit, so the
   two cards line up row by row. "no" = shown crossed out, null = not part of the plan. */
type Cell = { text: string; kind?: "no"; note?: string } | null;
const PLAN_ROWS: { basic: Cell; premium: Cell }[] = [
  {
    basic: { text: "Anuncios por Meta Ads", note: "Google Ads y TikTok Ads" },
    premium: { text: "Anuncios en 3 plataformas: Meta Ads, Google Ads, TikTok Ads" },
  },
  { basic: { text: "10 creativos con IA al mes" }, premium: { text: "50 creativos con IA al mes" } },
  { basic: { text: "8 anuncios activos" }, premium: { text: "30 anuncios activos" } },
  { basic: { text: "Optimización semanal" }, premium: { text: "Gestión y optimización de campañas" } },
  { basic: { text: "Producción Audiovisual Profesional", kind: "no" }, premium: { text: "1 Producción Audiovisual Profesional por mes" } },
  { basic: { text: "Acompañamiento 1 a 1 semanal", kind: "no" }, premium: { text: "Acompañamiento 1 a 1 semanal" } },
  { basic: { text: "Estrategia de Marketing", kind: "no" }, premium: { text: "Estrategia de Marketing" } },
  { basic: { text: "Diagnóstico del negocio", kind: "no" }, premium: { text: "Diagnóstico del negocio" } },
  { basic: { text: "Investigación de mercado", kind: "no" }, premium: { text: "Investigación de mercado" } },
  { basic: { text: "Herramientas de IA ampliadas", kind: "no" }, premium: { text: "Herramientas de IA ampliadas" } },
  { basic: { text: "Trabajamos con el contenido que ya tienes" }, premium: null },
  { basic: { text: "Informe mensual" }, premium: null },
];

const DIFFERENCE: { label: string; them: string; us: string }[] = [
  { label: "Antes de cobrarte", them: "Te venden un paquete sin conocer tu negocio.", us: "Diagnóstico de 20 minutos, sin costo." },
  { label: "La propuesta", them: "Planes genéricos, iguales para todos.", us: "Propuesta y alcance por escrito, hechos para ti." },
  { label: "Los creativos", them: "Plantillas recicladas y pocas piezas al mes.", us: "Creativos con IA cada mes, revisados por personas." },
  { label: "Tu dinero en pauta", them: "Lo manejan ellos y no sabes en qué se gastó.", us: "Se paga directo a la plataforma, desde tu cuenta." },
  { label: "Las campañas", them: "Las lanzan y las dejan correr solas.", us: "Las ajustamos cada semana." },
  { label: "Los reportes", them: "Likes, alcance y seguidores.", us: "Mensajes, clientes y ventas: lo que te importa." },
  { label: "La atención", them: "Un ejecutivo que responde días después.", us: "El equipo, directo por WhatsApp." },
];

const FOR_YOU = [
  { text: "Tu producto o servicio ya se vende.", Icon: ShoppingBag },
  { text: "Cuentas con un presupuesto mensual para invertir en publicidad.", Icon: Wallet },
  { text: "Tu margen bruto es de 30% o más.", Icon: TrendingUp },
  { text: "Respondes a tus clientes en menos de 1 hora.", Icon: Clock },
  { text: "Registras tus ventas en un CRM o en WhatsApp Business.", Icon: ClipboardList },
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
    a: "No. Garantizamos método, medición y trabajo semanal.",
  },
  {
    q: "¿Qué plan me conviene?",
    a: "Si ya tienes contenido y solo necesitas que alguien maneje tus anuncios en Facebook e Instagram, el Plan Básico (Solo Pauta Digital): trabajamos con lo que tienes y sumamos 10 creativos al mes. Si quieres estrategia, investigación de mercado y campañas en Meta, Google y TikTok para escalar, el Plan Premium, con 50 creativos al mes. En el diagnóstico te lo decimos con números.",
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
      <Header logo={<Wordmark className="block w-[104px] sm:w-[120px]" />} />

      <main id="inicio">
        {/* HERO */}
        <section className="p-2 sm:p-3">
          <div className="grain relative overflow-hidden rounded-[28px] bg-[#171717] px-6 pb-12 pt-28 sm:rounded-[36px] sm:px-10 sm:pb-16 lg:px-14">
            <div className="calm-bg" aria-hidden>
              <span className="blur-blob bb1" />
              <span className="blur-blob bb2" />
              <span className="blur-blob bb3" />
              <span className="blur-blob bb4" />
              <DotField className="absolute inset-0 h-full w-full opacity-60 [mask-image:radial-gradient(120%_90%_at_70%_40%,#000_35%,transparent_80%)]" />
            </div>

            <div className="relative z-10 flex min-h-[78svh] flex-col items-center justify-center text-center">
              <HeroHeadline parts={[{ text: "Publicidad que" }, { text: "mueve", accent: true }, { text: "negocios." }]} />

              <div className="relative mx-auto mt-4 w-full max-w-[210px] pt-16 sm:max-w-[240px] sm:pt-0 lg:max-w-[260px]">
                <p className="bubble-in absolute inset-x-0 top-0 z-10 mx-auto w-fit max-w-[230px] rounded-2xl rounded-bl-sm border border-lime/30 bg-[#101010]/90 px-4 py-3 text-left text-sm text-foreground shadow-lg backdrop-blur sm:inset-x-auto sm:left-full sm:top-6 sm:-ml-8 sm:mx-0 sm:w-max sm:max-w-[220px]">
                  Hola, nos encargamos de tus anuncios en redes sociales.
                </p>
                <Mascot3D />
              </div>

              <Reveal delay={0.45}>
                <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
                  Backtwogrow crea anuncios publicitarios desde Meta Ads, Google Ads y TikTok Ads.
                </p>
              </Reveal>
              <Reveal delay={0.6}>
                <div className="mx-auto mt-8 flex w-full flex-col items-center gap-3 sm:w-fit">
                  <CtaPrimary href={WA.diagnostico}>Agenda tu diagnóstico de 20 minutos</CtaPrimary>
                  <p className="text-center text-sm text-muted-foreground">Sin costo · Pocos negocios a la vez</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FACTS STRIP */}
        <section id="seccion-2" aria-label="Cómo trabajamos" className="overflow-hidden border-b border-border py-6">
          <div className="marquee-track flex w-max gap-12 pr-12">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center gap-12" aria-hidden={k === 1}>
                {[
                  ["Meta · Google · TikTok", "en un solo equipo"],
                  ["Anuncios que venden", "creados con IA y criterio humano"],
                  ["Semanal", "optimización de campañas"],
                  ["20 min", "de diagnóstico sin costo"],
                ].map(([big, small]) => (
                  <li key={big} className="flex items-baseline gap-3 whitespace-nowrap">
                    {big === "Meta · Google · TikTok" ? (
                      <PlatformLogos className="self-center" />
                    ) : (
                      <span className="font-display text-2xl font-bold text-lime">{big}</span>
                    )}
                    <span className="text-muted-foreground">{small}</span>
                    <Isotype className="ml-9 block w-4 text-foreground/20" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* PROBLEM */}
        <section aria-labelledby="problema" className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 sm:py-32 lg:px-14">
          <h2 id="problema" className="sr-only">El problema</h2>

          {/* Two big animated speech bubbles: the real problem, then what we do */}
          <div className="mx-auto flex max-w-3xl flex-col gap-8">
            <Reveal className="sm:mr-16">
              <div className="big-bubble glow-ring relative rounded-[32px] rounded-bl-md bg-[#1b2414] p-7 shadow-[0_30px_80px_-40px_rgba(110,232,39,0.7)] sm:p-10">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime">Somos una agencia de publicidad</p>
                <p className="mt-4 text-[clamp(1.2rem,2.4vw,1.5rem)] leading-snug text-muted-foreground">¿No te llegan clientes?</p>
                <p className="mt-3 text-[clamp(1.5rem,3.2vw,2.1rem)] font-medium leading-[1.15] tracking-[-0.02em] text-foreground">
                  Aprendimos a encontrarlos <span className="text-lime">en redes sociales con publicidad digital.</span>
                </p>
                <span className="absolute -bottom-3 left-8 size-6 rotate-45 rounded-sm bg-[#1b2414]" aria-hidden />
              </div>
            </Reveal>

            <Reveal delay={0.12} className="sm:ml-16">
              <div className="big-bubble b2 relative rounded-[32px] rounded-br-md border border-white/10 bg-[#1d1d1d] p-7 shadow-[0_30px_80px_-40px_rgba(0,205,146,0.5)] sm:p-10">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-mint">Lo que hacemos</p>
                <p className="mt-4 text-[clamp(1.35rem,2.8vw,1.8rem)] font-medium leading-[1.2] tracking-[-0.02em] text-foreground">
                  Ponemos <span className="text-mint">varios anuncios a vender al mismo tiempo.</span>
                </p>
                <p className="mt-3 text-lg text-foreground/75">
                  No te grabas, no escribes guiones, no editas nada. Nuestro equipo se encarga de todo.
                </p>
                <div className="mt-6 rounded-2xl border border-mint/25 bg-mint/[0.06] p-4 sm:p-5">
                  <p className="font-medium text-foreground">¿Y qué es volumen de anuncios?</p>
                  <p className="mt-1.5 text-foreground/75">
                    Muchos anuncios activos a la vez, probando mensajes y públicos, para que tu presupuesto se quede con los que sí venden.
                  </p>
                </div>
                <span className="absolute -bottom-3 right-8 size-6 rotate-45 rounded-sm border-b border-r border-white/10 bg-[#1d1d1d]" aria-hidden />
              </div>
            </Reveal>
          </div>

          <Reveal className="mx-auto mt-20 flex max-w-2xl flex-col items-center text-center">
            <span className="h-28 w-px bg-gradient-to-b from-transparent via-lime to-transparent shadow-[0_0_24px_2px_rgba(110,232,39,0.55)]" aria-hidden />
            <p className="mt-10 text-[clamp(1.35rem,3vw,1.9rem)] leading-snug text-foreground/90">
              ¿Y si un <span className="text-lime">equipo experto</span> creara, publicara y optimizara tus anuncios en{" "}
              <span className="text-foreground">Meta Ads</span>, <span className="text-foreground">Google Ads</span> y{" "}
              <span className="text-foreground">TikTok Ads</span> <span className="text-mint">mientras tú atiendes tu negocio</span>?
            </p>
            <a href="#metodo" className="press mt-8 inline-flex min-h-12 items-center rounded-full border border-lime/60 px-6 font-medium text-lime hover:bg-lime/10">
              Ver cómo lo hacemos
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
            Ejemplos ilustrativos de creativos. Productos e imágenes creados con IA, sin relación con ninguna marca.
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

        {/* TOOLS */}
        <section id="herramientas" aria-labelledby="herramientas-title" className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
            <SectionHead
              id="herramientas-title"
              eyebrow="Herramientas"
              title="Skills"
            />
          </div>
          <ToolsMarquee />
          <p className="mx-auto mt-6 max-w-[1400px] px-6 text-sm text-muted-foreground/70 sm:px-10 lg:px-14">
            Imágenes ilustrativas creadas con IA. Los nombres de las plataformas pertenecen a sus respectivos dueños.
          </p>
        </section>

        {/* PLANS */}
        <section id="planes" className={SEC}>
          <SectionHead center eyebrow="Planes" title="Elige cómo quieres crecer." sub="Te damos la propuesta con cifras en el diagnóstico." />
          {/* Cards share their row tracks (CSS subgrid) so equivalent benefits sit at the same height */}
          <div className="mx-auto grid max-w-[880px] gap-5 md:grid-cols-2 md:gap-x-5 md:gap-y-0">
            {PLANS.map((p, i) => (
              <Reveal key={p.key} delay={i * 0.07} className="md:row-span-16 md:grid md:grid-rows-subgrid">
                <article
                  className={`group relative flex flex-col rounded-[24px] p-6 transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 md:row-span-16 md:grid md:grid-rows-subgrid ${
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
                  <h3 className={`mt-6 font-display text-2xl font-bold leading-tight ${p.featured ? "text-lime" : "text-foreground"}`}>{p.sub}</h3>

                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`press mt-6 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full px-5 font-medium md:w-full ${
                      p.featured ? "glow-ring bg-lime text-[#141414] hover:bg-pale" : "border border-lime/50 text-lime hover:bg-lime/10"
                    }`}
                  >
                    {p.cta}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>

                  <p className="mt-7 pb-1 text-sm font-medium text-foreground">Incluye:</p>
                  <ul className="flex flex-col md:row-span-12 md:grid md:grid-rows-subgrid">
                    {PLAN_ROWS.map((row, r) => {
                      const cell = row[p.key];
                      if (!cell)
                        return (
                          <li key={r} className="hidden border-t border-white/[0.06] py-2.5 md:block" aria-hidden />
                        );
                      return (
                        <li key={r} className="flex gap-2.5 border-t border-white/[0.06] py-2.5 text-[15px]">
                          {cell.kind === "no" ? (
                            <X className="mt-0.5 size-4 shrink-0 text-[#F0705A]/70" aria-hidden />
                          ) : (
                            <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
                          )}
                          <span>
                            <span className={cell.kind === "no" ? "text-muted-foreground/70 line-through decoration-white/20" : "text-foreground/85"}>
                              {cell.kind === "no" && <span className="sr-only">No incluye: </span>}
                              {cell.text}
                            </span>
                            {cell.note && (
                              <span className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground/70">
                                <X className="size-3.5 shrink-0 text-[#F0705A]/70" aria-hidden />
                                <span className="line-through decoration-white/20">
                                  <span className="sr-only">No incluye: </span>
                                  {cell.note}
                                </span>
                              </span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-12 max-w-[880px]">
            <div className="overflow-hidden rounded-[28px] border border-lime/25 bg-gradient-to-br from-lime/[0.08] via-card to-card">
              <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[0.9fr_1.4fr] md:items-center">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime">Antes de agendar</p>
                  <h3 className="mt-3 text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl">Es para ti si…</h3>
                  <p className="mt-3 text-muted-foreground">Si cumples estos puntos, en el diagnóstico armamos tu plan con números.</p>
                </div>
                <ul className="grid gap-3">
                  {FOR_YOU.map(({ text, Icon }) => (
                    <li key={text} className="flex items-center gap-4 rounded-2xl border border-border bg-[#141414]/70 px-4 py-3.5 transition-colors duration-200 hover:border-lime/40">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime/12 text-lime">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="text-foreground/90">{text}</span>
                      <Check className="ml-auto size-5 shrink-0 text-lime" aria-hidden />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SOCIAL */}
        <section id="redes" className={SEC}>
          <SectionHead eyebrow="Redes sociales" title="Síguenos" sub="Mira lo que hacemos día a día." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { name: "Instagram", handle: "@backtwogrow", href: "https://www.instagram.com/backtwogrow", Logo: InstagramLogo },
              { name: "Facebook", handle: "Backtwogrow", href: "https://www.facebook.com/share/14xYCxxHPEe/", Logo: FacebookLogo },
            ].map(({ name, handle, href, Logo }, i) => (
              <Reveal as="li" key={name} delay={i * 0.06}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press group flex items-center gap-5 rounded-[24px] border border-border bg-card p-6 transition-colors duration-300 hover:border-lime/40"
                >
                  <Logo className="size-14 shrink-0" />
                  <span className="flex flex-col">
                    <span className="text-xl font-medium text-foreground">{name}</span>
                    <span className="text-muted-foreground">{handle}</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-5 text-muted-foreground transition-colors group-hover:text-lime" aria-hidden />
                </a>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* WHY B2G */}
        <section className={SEC}>
          <SectionHead
            eyebrow="Por qué BACK2GROW"
            title={<>No somos otra agencia más. <span className="text-muted-foreground">Compara y decide.</span></>}
          />
          <div className="relative grid gap-4 md:grid-cols-2 md:gap-6">
            <Reveal className="h-full">
              <article className="h-full rounded-[28px] border border-white/5 bg-[#151515] p-6 sm:p-8">
                <header className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#F0705A]/15 text-[#F0705A]">
                    <X className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-xl font-medium text-muted-foreground">Agencia tradicional</h3>
                </header>
                <dl className="mt-6 divide-y divide-white/5">
                  {DIFFERENCE.map((d) => (
                    <div key={d.label} className="py-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground/60">{d.label}</dt>
                      <dd className="mt-1.5 flex gap-2.5 text-muted-foreground">
                        <X className="mt-1 size-4 shrink-0 text-[#F0705A]/80" aria-hidden />
                        <span>{d.them}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>

            <span
              className="absolute left-1/2 top-1/2 z-10 hidden size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime/40 bg-[#141414] font-display text-lg font-black text-lime shadow-[0_0_40px_-6px_rgba(110,232,39,0.6)] md:flex"
              aria-hidden
            >
              VS
            </span>

            <Reveal delay={0.08} className="h-full">
              <article className="glow-ring h-full rounded-[28px] bg-[#1b2414] p-6 shadow-[0_30px_80px_-40px_rgba(110,232,39,0.7)] sm:p-8">
                <header className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-lime text-[#141414]">
                    <Check className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-xl font-medium text-lime">BACK2GROW</h3>
                </header>
                <dl className="mt-6 divide-y divide-lime/15">
                  {DIFFERENCE.map((d) => (
                    <div key={d.label} className="py-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.14em] text-lime/70">{d.label}</dt>
                      <dd className="mt-1.5 flex gap-2.5 text-foreground sm:text-lg">
                        <Check className="mt-1 size-4 shrink-0 text-lime" aria-hidden />
                        <span className="font-medium">{d.us}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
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

        {/* FAQ */}
        <section id="preguntas" className={`${SEC} pt-24 sm:pt-32`}>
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
      </main>

      <SiteFooter />

      <FloatingCta href={WA.diagnostico} label="Agendar diagnóstico" showAfterId="seccion-2" />
    </>
  );
}

/* ---------- footer ---------- */

function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-[#101010]">
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-32 pt-16 sm:px-10 sm:pb-28 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-10">
          <div>
            <Wordmark className="block w-40 text-foreground" />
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
          <p className="lg:text-right">© 2026 BACK2GROW. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
