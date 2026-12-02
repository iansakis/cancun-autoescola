/**
 * Rastreamento de conversões do Google Ads.
 *
 * Ponto único de disparo para TODOS os links de WhatsApp do site
 * (WhatsappButton, botão flutuante e pop-up de promoção). Nenhum outro
 * componente deve chamar gtag("event", "conversion") diretamente.
 *
 * A tag base (gtag.js + config AW-16919657566) é carregada em app/layout.tsx.
 */

export const GOOGLE_ADS_WHATSAPP_CONVERSION = "AW-16919657566/OZRhCNjQgJYdEN749YM";

/**
 * Intervalo mínimo entre duas conversões. Evita que um toque duplo ou um
 * clique repetido acidental registre a mesma intenção duas vezes.
 */
const DEDUPE_WINDOW_MS = 1500;

let lastConversionAt = 0;

type Gtag = (...args: unknown[]) => void;

/**
 * Dispara uma única conversão de clique no WhatsApp.
 * Deve ser chamada apenas no onClick do próprio link (sem listeners globais).
 */
export function trackWhatsappConversion() {
  if (typeof window === "undefined") return;

  const now = Date.now();
  if (now - lastConversionAt < DEDUPE_WINDOW_MS) return;

  const { gtag } = window as Window & { gtag?: Gtag };
  if (typeof gtag !== "function") return;

  lastConversionAt = now;
  gtag("event", "conversion", {
    send_to: GOOGLE_ADS_WHATSAPP_CONVERSION,
    value: 1.0,
    currency: "BRL",
  });
}
