export const WHATSAPP_NUMBER = "573233741770";

export function whatsapp(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: whatsapp("Hola BACK2GROW, quiero agendar mi diagnóstico de 20 minutos."),
  diagnostico: whatsapp("Hola BACK2GROW, quiero agendar mi diagnóstico de 20 minutos."),
  resultados: whatsapp("Hola BACK2GROW, quiero agendar mi diagnóstico para el Plan Basic (Pauta Digital a Resultados)."),
  activa: whatsapp("Hola BACK2GROW, quiero agendar mi diagnóstico para el Plan Solo Pauta Digital."),
  estrategico: whatsapp("Hola BACK2GROW, quiero agendar mi diagnóstico para el Plan Premium (Estrategia + Pauta Digital)."),
  dudas: whatsapp("Hola BACK2GROW, tengo unas dudas antes de agendar mi diagnóstico."),
};

/** Lunes 30 de noviembre de 2026, 11:59 p. m. hora Colombia (UTC-5) */
export const OFFER_DEADLINE = "2026-11-30T23:59:00-05:00";
