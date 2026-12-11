import Image from "next/image";

/**
 * "Creativos que venden" — ad mock-ups in the style of high-converting social ads:
 * photoreal product or service photo (AI-generated, unbranded), headline, benefit chips,
 * a customer-style review bubble and a rating line. Niches: salud y bienestar, estética, hogar, mascotas.
 * Text lives in HTML (not baked into the image) so it stays sharp and editable.
 */

type Creative = {
  img: string;
  alt: string;
  niche: "Salud y bienestar" | "Hogar" | "Mascotas" | "Estética";
  headline: string;
  chips: string[];
  review: { name: string; text: string };
  proof: string;
  tone: "light" | "dark";
};

const ROW_A: Creative[] = [
  {
    img: "/creatives/salud-suplemento.webp",
    alt: "Frasco ámbar de gomitas vitamínicas sobre una base de piedra con naranja y menta",
    niche: "Salud y bienestar",
    headline: "Energía para todo tu día",
    chips: ["Sin azúcar añadida", "Vitaminas B y C", "Para 30 días"],
    review: { name: "Laura", text: "Me encanta el sabor y ya no se me olvida tomarlas." },
    proof: "+2.000 clientes felices",
    tone: "dark",
  },
  {
    img: "/creatives/hogar-difusor.webp",
    alt: "Difusor de aroma de cerámica blanca soltando bruma en una sala acogedora",
    niche: "Hogar",
    headline: "Tu casa huele a calma",
    chips: ["Silencioso", "8 horas de bruma", "Luz cálida"],
    review: { name: "Andrés", text: "Lo prendo cada noche antes de dormir." },
    proof: "+1.300 hogares lo usan",
    tone: "dark",
  },
  {
    img: "/creatives/mascotas-cama.webp",
    alt: "Golden retriever durmiendo sobre una cama ortopédica gris",
    niche: "Mascotas",
    headline: "El descanso que se merece",
    chips: ["Espuma ortopédica", "Funda lavable"],
    review: { name: "Camila", text: "Mi perro ya no se quiere bajar de ahí." },
    proof: "+900 perros descansan mejor",
    tone: "dark",
  },
  {
    img: "/creatives/salud-yoga.webp",
    alt: "Esterilla de yoga verde salvia, bloques de corcho y botella de acero sobre piso de madera",
    niche: "Salud y bienestar",
    headline: "Tu práctica, en casa",
    chips: ["Antideslizante", "Corcho natural", "Envío gratis"],
    review: { name: "Valentina", text: "No se mueve nada, ni en las posturas difíciles." },
    proof: "+1.100 clientes felices",
    tone: "dark",
  },
  {
    img: "/creatives/estetica-facial.webp",
    alt: "Esteticista con guantes realizando un tratamiento facial a una mujer relajada en una camilla",
    niche: "Estética",
    headline: "Tu piel, en manos expertas",
    chips: ["Limpieza profunda", "Hidratación", "Valoración incluida"],
    review: { name: "Natalia", text: "Salí con la piel radiante y súper relajada." },
    proof: "+800 pacientes atendidas",
    tone: "dark",
  },
];

const ROW_B: Creative[] = [
  {
    img: "/creatives/salud-aceite.webp",
    alt: "Frasco gotero de aceite facial sobre una piedra en agua cristalina con sombras de hojas",
    niche: "Salud y bienestar",
    headline: "Piel luminosa en minutos",
    chips: ["Vegano", "Ligero", "Sin fragancia"],
    review: { name: "Daniela", text: "Se absorbe rapidísimo y no deja la piel grasosa." },
    proof: "+1.800 rutinas lo incluyen",
    tone: "dark",
  },
  {
    img: "/creatives/estetica-led.webp",
    alt: "Mujer recibiendo terapia de luz LED roja en una cabina de estética",
    niche: "Estética",
    headline: "Luz LED para una piel renovada",
    chips: ["Sin dolor", "Sesiones de 20 min", "Agenda hoy"],
    review: { name: "Paula", text: "Desde la tercera sesión noté el cambio." },
    proof: "+500 sesiones este mes",
    tone: "dark",
  },
  {
    img: "/creatives/hogar-lino.webp",
    alt: "Cama tendida con ropa de cama de lino verde salvia y una bandeja con té",
    niche: "Hogar",
    headline: "Duerme como en un hotel",
    chips: ["100% lino", "Más fresco", "Cada lavado, más suave"],
    review: { name: "Mariana", text: "Las sábanas más suaves que he tenido." },
    proof: "+1.000 noches mejores",
    tone: "dark",
  },
  {
    img: "/creatives/mascotas-snacks.webp",
    alt: "Bolsa kraft de galletas para perro y un beagle olfateándolas",
    niche: "Mascotas",
    headline: "Premios naturales que aman",
    chips: ["Ingredientes naturales", "Horneados"],
    review: { name: "Felipe", text: "Mi beagle se sienta solo con oír la bolsa." },
    proof: "+1.400 colas felices",
    tone: "dark",
  },
];

function AdCard({ c }: { c: Creative }) {
  return (
    <figure className="relative aspect-[4/5] w-[190px] shrink-0 overflow-hidden rounded-[18px] bg-[#222] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.85)] ring-1 ring-white/10 sm:w-[220px]">
      <Image src={c.img} alt={c.alt} fill sizes="(min-width: 640px) 220px, 190px" className="object-cover" />

      {/* legibility gradients */}
      <div className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-black/70 via-black/30 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/75 via-black/35 to-transparent" aria-hidden />

      {/* headline + benefits */}
      <div className="absolute inset-x-0 top-0 p-3">
        <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-white/90 backdrop-blur">
          {c.niche}
        </span>
        <p className="mt-1.5 text-[1.05rem] font-semibold leading-[1.1] tracking-[-0.02em] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]">
          {c.headline}
        </p>
        <ul className="mt-2 flex flex-wrap gap-1">
          {c.chips.map((chip) => (
            <li key={chip} className="flex items-center gap-1 rounded-full bg-black/35 px-1.5 py-0.5 text-[9.5px] text-white backdrop-blur-sm">
              <span className="text-[10px] font-bold text-lime-ink" aria-hidden>✓</span>
              {chip}
            </li>
          ))}
        </ul>
      </div>

      {/* review bubble */}
      <div className="absolute bottom-[3rem] left-2.5 right-6 rounded-xl rounded-bl-sm bg-white/95 px-2.5 py-1.5 text-[#141414] shadow-lg">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold text-[#141414]/60">
          <span className="flex size-4 items-center justify-center rounded-full bg-lime text-[9px] font-bold text-[#141414]" aria-hidden>
            {c.review.name[0]}
          </span>
          {c.review.name}
        </p>
        <p className="mt-0.5 text-[10.5px] leading-snug">“{c.review.text}”</p>
      </div>

      {/* rating */}
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-0.5 p-2.5 text-white">
        <span className="text-[13px] leading-none tracking-[0.12em] text-[#FFC83D]" role="img" aria-label="5 de 5 estrellas">
          ★★★★★
        </span>
        <span className="text-[10px] text-white/85">{c.proof}</span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: Creative[]; reverse?: boolean }) {
  // Repeat short lists so one half of the track is always wider than a large screen
  const base = items.length < 7 ? [...items, ...items] : items;
  const loop = [...base, ...base];
  return (
    <div className="fade-x overflow-hidden py-3">
      <div className={`flex w-max gap-4 pr-4 ${reverse ? "marquee-reverse" : "marquee-slow"}`}>
        {loop.map((c, i) => (
          <div key={`${c.img}-${i}`} aria-hidden={i >= items.length}>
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
