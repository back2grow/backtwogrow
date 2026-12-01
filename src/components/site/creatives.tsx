import type { ReactNode } from "react";

/* Product illustrations, 200×200 viewBox. Simple, studio-lit shapes. */
const PRODUCTS: Record<string, ReactNode> = {
  perfume: (
    <>
      <rect x="84" y="34" width="32" height="26" rx="6" fill="#2b2b2b" />
      <rect x="92" y="56" width="16" height="12" fill="#c9a85a" />
      <rect x="52" y="66" width="96" height="104" rx="22" fill="#f4d9a6" opacity="0.92" />
      <rect x="60" y="74" width="24" height="88" rx="12" fill="#fff" opacity="0.35" />
      <rect x="78" y="108" width="44" height="28" rx="4" fill="#2b2b2b" opacity="0.85" />
    </>
  ),
  sneaker: (
    <>
      <path d="M22 132 C 30 96, 60 86, 84 96 L 120 108 C 140 114, 166 118, 178 132 L 180 146 L 20 146 Z" fill="#fafafa" />
      <path d="M20 146 H 180 V 156 C 180 160, 176 162, 172 162 H 28 C 24 162, 20 160, 20 156 Z" fill="#ff5a3c" />
      <path d="M62 100 L 92 132 M80 98 L 108 128 M98 104 L 122 126" stroke="#222" strokeWidth="4" strokeLinecap="round" />
      <path d="M128 118 C 146 120, 162 124, 172 134" stroke="#ff5a3c" strokeWidth="8" strokeLinecap="round" fill="none" />
    </>
  ),
  coffee: (
    <>
      <path d="M56 46 H 144 L 152 168 H 48 Z" fill="#6b4226" />
      <path d="M56 46 H 144 L 140 60 H 60 Z" fill="#4e2f1a" />
      <rect x="66" y="90" width="68" height="52" rx="8" fill="#f3e6d3" />
      <circle cx="100" cy="112" r="12" fill="#6b4226" />
      <path d="M100 100 C 94 108, 106 116, 100 124" stroke="#f3e6d3" strokeWidth="3" fill="none" />
      <rect x="78" y="128" width="44" height="6" rx="3" fill="#6b4226" opacity="0.6" />
    </>
  ),
  serum: (
    <>
      <rect x="86" y="30" width="28" height="34" rx="12" fill="#1f1f1f" />
      <rect x="90" y="60" width="20" height="10" fill="#c9c9c9" />
      <rect x="64" y="70" width="72" height="100" rx="18" fill="#d9f2ff" opacity="0.9" />
      <rect x="64" y="110" width="72" height="60" rx="18" fill="#8fd3f4" opacity="0.8" />
      <rect x="72" y="78" width="14" height="84" rx="7" fill="#fff" opacity="0.5" />
      <rect x="80" y="122" width="40" height="18" rx="4" fill="#fff" />
    </>
  ),
  headphones: (
    <>
      <path d="M44 120 C 44 60, 156 60, 156 120" stroke="#1d1d1d" strokeWidth="14" fill="none" strokeLinecap="round" />
      <rect x="30" y="108" width="40" height="60" rx="18" fill="#1d1d1d" />
      <rect x="130" y="108" width="40" height="60" rx="18" fill="#1d1d1d" />
      <rect x="40" y="118" width="20" height="40" rx="10" fill="#e85d9a" />
      <rect x="140" y="118" width="20" height="40" rx="10" fill="#e85d9a" />
    </>
  ),
  watch: (
    <>
      <rect x="78" y="20" width="44" height="48" rx="10" fill="#e7e2da" />
      <rect x="78" y="132" width="44" height="48" rx="10" fill="#e7e2da" />
      <rect x="56" y="56" width="88" height="88" rx="24" fill="#1d1d1d" />
      <rect x="64" y="64" width="72" height="72" rx="18" fill="#0d0d0d" />
      <circle cx="100" cy="100" r="22" stroke="#6EE827" strokeWidth="6" fill="none" strokeDasharray="100 140" strokeLinecap="round" />
      <rect x="144" y="86" width="6" height="18" rx="3" fill="#888" />
    </>
  ),
  burger: (
    <>
      <path d="M40 100 C 40 56, 160 56, 160 100 Z" fill="#e8a23a" />
      <circle cx="78" cy="78" r="3" fill="#fff4d6" /><circle cx="104" cy="70" r="3" fill="#fff4d6" /><circle cx="126" cy="82" r="3" fill="#fff4d6" />
      <path d="M36 104 C 60 116, 140 116, 164 104 L 164 110 C 140 122, 60 122, 36 110 Z" fill="#62b33a" />
      <rect x="38" y="112" width="124" height="16" rx="8" fill="#5a2e1a" />
      <path d="M40 128 H 160 L 152 140 H 48 Z" fill="#ffc531" />
      <path d="M42 140 H 158 C 158 156, 42 156, 42 140 Z" fill="#e8a23a" />
    </>
  ),
  sunglasses: (
    <>
      <path d="M20 86 H 180" stroke="#1d1d1d" strokeWidth="8" strokeLinecap="round" />
      <path d="M26 86 H 92 C 92 120, 82 134, 58 134 C 34 134, 26 116, 26 86 Z" fill="#1d1d1d" />
      <path d="M108 86 H 174 C 174 116, 166 134, 142 134 C 118 134, 108 120, 108 86 Z" fill="#1d1d1d" />
      <path d="M36 96 C 44 94, 58 94, 66 100" stroke="#ff9f6b" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      <path d="M118 96 C 126 94, 140 94, 148 100" stroke="#ff9f6b" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
    </>
  ),
  bag: (
    <>
      <path d="M72 72 C 72 40, 128 40, 128 72" stroke="#7a4b2a" strokeWidth="10" fill="none" />
      <path d="M44 72 H 156 L 168 166 H 32 Z" fill="#b5703f" />
      <rect x="86" y="96" width="28" height="16" rx="4" fill="#e6c27a" />
      <path d="M44 72 H 156 L 158 88 H 42 Z" fill="#9a5c32" />
    </>
  ),
  plant: (
    <>
      <path d="M100 116 C 70 100, 52 70, 60 40 C 88 54, 102 84, 100 116 Z" fill="#3fa34d" />
      <path d="M100 116 C 126 96, 150 84, 158 56 C 128 58, 104 82, 100 116 Z" fill="#59c06a" />
      <path d="M100 118 C 92 86, 98 62, 112 44" stroke="#2f7d3a" strokeWidth="4" fill="none" />
      <path d="M62 116 H 138 L 128 172 H 72 Z" fill="#e9e1d4" />
      <rect x="58" y="110" width="84" height="14" rx="6" fill="#d8cdbb" />
    </>
  ),
};

type Creative = { brand: string; product: keyof typeof PRODUCTS; headline: string; offer: string; cta: string; bg: string };

const ROW_A: Creative[] = [
  { brand: "Aura Parfums", product: "perfume", headline: "Tu aroma, todo el día", offer: "2x1 hoy", cta: "Comprar ahora", bg: "linear-gradient(160deg,#f7ead2,#e8c99a)" },
  { brand: "Kinetic", product: "sneaker", headline: "Corre más liviano", offer: "-30%", cta: "Ver tallas", bg: "linear-gradient(160deg,#e9eef5,#c7d3e3)" },
  { brand: "Café Origen", product: "coffee", headline: "Café de finca a tu taza", offer: "Envío gratis", cta: "Pedir ahora", bg: "linear-gradient(160deg,#f3e6d3,#d9b48c)" },
  { brand: "Lumi Skin", product: "serum", headline: "Piel radiante en 14 días", offer: "Nuevo", cta: "Comprar ahora", bg: "linear-gradient(160deg,#e6f6ff,#b9e3f7)" },
  { brand: "Sonora", product: "headphones", headline: "Silencio cuando lo necesitas", offer: "-25%", cta: "Ver modelo", bg: "linear-gradient(160deg,#fde6f0,#f4b8d2)" },
];
const ROW_B: Creative[] = [
  { brand: "Pulse", product: "watch", headline: "Tu salud en tu muñeca", offer: "Cuotas sin interés", cta: "Comprar ahora", bg: "linear-gradient(160deg,#eef2ea,#cfdcc6)" },
  { brand: "La Parrilla", product: "burger", headline: "Hambre resuelta en 30 min", offer: "Domicilio gratis", cta: "Pedir ahora", bg: "linear-gradient(160deg,#fff1d6,#ffd08a)" },
  { brand: "Solar Eye", product: "sunglasses", headline: "Estilo bajo el sol", offer: "-40%", cta: "Ver colección", bg: "linear-gradient(160deg,#fff0e6,#ffc9a6)" },
  { brand: "Cuero Andino", product: "bag", headline: "Hecho a mano en Colombia", offer: "Edición limitada", cta: "Comprar ahora", bg: "linear-gradient(160deg,#f6ebe1,#e0bf9f)" },
  { brand: "Verde Casa", product: "plant", headline: "Llena tu casa de vida", offer: "3x2", cta: "Escríbenos", bg: "linear-gradient(160deg,#eaf6e6,#bfe3b4)" },
];

function AdCard({ c }: { c: Creative }) {
  return (
    <figure className="w-[210px] shrink-0 overflow-hidden rounded-2xl bg-white text-[#141414] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] sm:w-[230px]">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <span className="size-6 rounded-full" style={{ background: c.bg }} aria-hidden />
        <span className="text-[13px] font-semibold leading-tight">
          {c.brand}
          <span className="block text-[11px] font-normal text-[#141414]/55">Publicidad</span>
        </span>
      </div>
      <div className="relative aspect-[4/5]" style={{ background: c.bg }}>
        <span className="absolute left-3 top-3 rounded-full bg-[#141414] px-2.5 py-1 text-[11px] font-bold text-white">{c.offer}</span>
        <svg viewBox="0 0 200 200" className="absolute inset-x-6 top-8 drop-shadow-[0_16px_18px_rgba(0,0,0,0.22)]" aria-hidden>
          {PRODUCTS[c.product]}
        </svg>
        <p className="absolute inset-x-3 bottom-3 text-lg font-semibold leading-tight tracking-tight">{c.headline}</p>
      </div>
      <figcaption className="flex items-center justify-between bg-[#f2f2f2] px-3 py-2.5 text-[13px] font-semibold">
        {c.cta}
        <span aria-hidden>›</span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: Creative[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="fade-x overflow-hidden py-3">
      <div className={`flex w-max gap-5 pr-5 ${reverse ? "marquee-reverse" : "marquee-slow"}`}>
        {loop.map((c, i) => (
          <div key={`${c.brand}-${i}`} aria-hidden={i >= items.length}>
            <AdCard c={c} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CreativesMarquee() {
  return (
    <div className="marquee-pause">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </div>
  );
}
