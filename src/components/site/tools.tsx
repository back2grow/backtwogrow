import Image from "next/image";

/**
 * "Herramientas" — the platforms the team works with, shown as a slow carousel.
 * Each card is an AI-generated, unbranded office photo of someone running that tool
 * (screens only evoke each platform's colors); the tool name lives in HTML.
 */

type Tool = { img: string; name: string; text: string; alt: string; accent: string };

const TOOLS: Tool[] = [
  {
    img: "/herramientas/meta.webp",
    name: "Meta Ads",
    text: "Campañas en Facebook e Instagram que generan mensajes y ventas.",
    alt: "Mujer con audífonos gestionando campañas en un monitor, en una oficina oscura",
    accent: "#4C8DFF",
  },
  {
    img: "/herramientas/google.webp",
    name: "Google Ads",
    text: "Apareces justo cuando tu cliente te está buscando.",
    alt: "Hombre trabajando con un panel de anuncios de búsqueda en su monitor",
    accent: "#F4B400",
  },
  {
    img: "/herramientas/tiktok.webp",
    name: "TikTok Ads",
    text: "Video corto para llegar a públicos nuevos.",
    alt: "Creador revisando anuncios en video vertical en un monitor con luces rosa y cian",
    accent: "#FE2C55",
  },
  {
    img: "/herramientas/shopify.webp",
    name: "Shopify",
    text: "Conectamos tus anuncios con tu tienda y medimos cada venta.",
    alt: "Mujer revisando pedidos de una tienda online frente a estantes con cajas de envío",
    accent: "#95BF47",
  },
  {
    img: "/herramientas/hotmart.webp",
    name: "Hotmart",
    text: "Lanzamientos y ventas de cursos y productos digitales.",
    alt: "Hombre con gafas revisando ventas de cursos digitales en su monitor",
    accent: "#F04E23",
  },
  {
    img: "/herramientas/atencion-ia.webp",
    name: "Atención al Cliente con IA",
    text: "Respuestas rápidas a tus clientes, de día y de noche.",
    alt: "Agente de atención con diadema respondiendo chats con ayuda de inteligencia artificial",
    accent: "#00CD92",
  },
  {
    img: "/herramientas/ecommerce.webp",
    name: "Ecommerce",
    text: "Catálogo, pedidos y métricas de tu tienda en un solo lugar.",
    alt: "Dos personas analizando el catálogo y las ventas de una tienda en una pantalla grande",
    accent: "#BEFFB0",
  },
];

function ToolCard({ t }: { t: Tool }) {
  return (
    <figure className="relative aspect-square w-[280px] shrink-0 overflow-hidden rounded-[22px] bg-[#111] ring-1 ring-white/10 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.85)] sm:w-[340px]">
      <Image src={t.img} alt={t.alt} fill sizes="(min-width: 640px) 340px, 280px" className="object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/90 via-black/55 to-transparent" aria-hidden />
      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        <span className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
          <span className="size-2 rounded-full" style={{ background: t.accent, boxShadow: `0 0 12px ${t.accent}` }} aria-hidden />
          {t.name}
        </span>
        <span className="mt-1 block text-sm leading-snug text-white/75">{t.text}</span>
      </figcaption>
    </figure>
  );
}

export function ToolsMarquee() {
  const loop = [...TOOLS, ...TOOLS];
  return (
    <div className="marquee-pause">
      <div className="fade-x overflow-hidden py-3">
        <ul className="marquee-slow flex w-max gap-5 pr-5">
          {loop.map((t, i) => (
            <li key={`${t.name}-${i}`} aria-hidden={i >= TOOLS.length}>
              <ToolCard t={t} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
