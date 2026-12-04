import Image from "next/image";

/**
 * "Skills" — the platforms the team works with, shown as a single slow carousel.
 * Each card is an AI-generated, unbranded image of what is most characteristic of that
 * tool (no copied logos); the tool name lives in HTML.
 */

type Tool = { img: string; name: string; text: string; alt: string; accent: string };

const TOOLS: Tool[] = [
  {
    img: "/herramientas/meta.webp",
    name: "Meta Ads",
    text: "Campañas en Facebook, Instagram y WhatsApp que generan mensajes y ventas.",
    alt: "Celular mostrando una publicación patrocinada con reacciones de me gusta y comentarios flotando",
    accent: "#4C8DFF",
  },
  {
    img: "/herramientas/google.webp",
    name: "Google Ads",
    text: "Apareces justo cuando tu cliente te está buscando.",
    alt: "Portátil con un buscador y el primer resultado marcado como anuncio",
    accent: "#F4B400",
  },
  {
    img: "/herramientas/tiktok.webp",
    name: "TikTok Ads",
    text: "Video corto para llegar a públicos nuevos.",
    alt: "Creadora grabando un video vertical con su celular y un aro de luz entre luces rosa y cian",
    accent: "#FE2C55",
  },
  {
    img: "/herramientas/shopify.webp",
    name: "Shopify",
    text: "Conectamos tus anuncios con tu tienda y medimos cada venta.",
    alt: "Tableta con una tienda online, cajas de envío, bolsa de compra y datáfono",
    accent: "#95BF47",
  },
  {
    img: "/herramientas/hotmart.webp",
    name: "Hotmart",
    text: "Lanzamientos y ventas de cursos y productos digitales.",
    alt: "Creador de cursos grabando una clase con cámara y micrófono",
    accent: "#F04E23",
  },
  {
    img: "/herramientas/atencion-ia.webp",
    name: "Atención al Cliente con IA",
    text: "Respuestas rápidas a tus clientes, de día y de noche.",
    alt: "Celular con un chat de atención al cliente respondido por un asistente de inteligencia artificial",
    accent: "#00CD92",
  },
  {
    img: "/herramientas/ecommerce.webp",
    name: "Ecommerce",
    text: "Pedidos y métricas de tu tienda en un solo lugar, con la logística de envíos automatizada.",
    alt: "Manos pagando una compra online con el celular y una tarjeta, con un paquete al fondo",
    accent: "#BEFFB0",
  },
];

function ToolCard({ t }: { t: Tool }) {
  return (
    <figure className="relative aspect-[4/5] w-[190px] shrink-0 overflow-hidden rounded-[18px] bg-[#111] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.85)] ring-1 ring-white/10 sm:w-[220px]">
      <Image src={t.img} alt={t.alt} fill sizes="(min-width: 640px) 220px, 190px" className="object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/90 via-black/55 to-transparent" aria-hidden />
      <figcaption className="absolute inset-x-0 bottom-0 p-3">
        <span className="flex items-center gap-1.5 text-[15px] font-semibold leading-tight tracking-tight text-white">
          <span className="size-1.5 shrink-0 rounded-full" style={{ background: t.accent, boxShadow: `0 0 10px ${t.accent}` }} aria-hidden />
          {t.name}
        </span>
        <span className="mt-1 block text-[11px] leading-snug text-white/75">{t.text}</span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: Tool[]; reverse?: boolean }) {
  // Repeat short lists so one half of the track is always wider than a large screen
  const base = items.length < 7 ? [...items, ...items] : items;
  const loop = [...base, ...base];
  return (
    <div className="fade-x overflow-hidden py-3">
      <ul className={`flex w-max gap-4 pr-4 ${reverse ? "marquee-reverse" : "marquee-slow"}`}>
        {loop.map((t, i) => (
          <li key={`${t.name}-${i}`} aria-hidden={i >= items.length}>
            <ToolCard t={t} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ToolsMarquee() {
  return (
    <div className="marquee-pause">
      <Row items={TOOLS} />
    </div>
  );
}
