"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trackWhatsappConversion } from "@/app/lib/tracking";

type PromoPopupProps = {
  /** Caminho da imagem em /public (ex.: "/images/promocoes/halloween.png") */
  imageSrc: string;
  imageAlt: string;
  /** Link aberto ao clicar na imagem */
  href: string;
  /**
   * Chave do localStorage para lembrar que o visitante fechou e ocultar por
   * `hideForHours`. Sem ela, o pop-up aparece a cada carregamento da página.
   */
  storageKey?: string;
  /** Tempo até abrir, em milissegundos */
  delayMs?: number;
  /** Por quanto tempo não exibir de novo após fechar, em horas */
  hideForHours?: number;
  /** Data/hora (ISO com fuso) a partir da qual a promoção deixa de aparecer */
  endsAt?: string;
};

function hasEnded(endsAt?: string) {
  return endsAt ? Date.now() >= new Date(endsAt).getTime() : false;
}

function wasDismissedRecently(storageKey: string | undefined, hideForHours: number) {
  if (!storageKey) return false;
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return false;
    const dismissedAt = Number(saved);
    return Date.now() - dismissedAt < hideForHours * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function saveDismissal(storageKey: string | undefined) {
  if (!storageKey) return;
  try {
    window.localStorage.setItem(storageKey, String(Date.now()));
  } catch {
    // localStorage indisponível (ex.: modo privado): apenas fecha
  }
}

/**
 * Executa `callback` depois que a página inicial terminou de carregar e o
 * navegador ficou ocioso, para o pré-carregamento não disputar banda com a
 * imagem principal (LCP) da home.
 */
function afterPageIdle(callback: () => void) {
  let idleId: number | undefined;
  let timeoutId: number | undefined;
  const schedule = () => {
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(callback, { timeout: 1000 });
    } else {
      timeoutId = window.setTimeout(callback, 200);
    }
  };
  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule, { once: true });
  }
  return () => {
    window.removeEventListener("load", schedule);
    if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(idleId);
    }
    if (timeoutId !== undefined) window.clearTimeout(timeoutId);
  };
}

/**
 * Baixa e decodifica a imagem fora da tela. Resolve só quando ela está pronta
 * para ser pintada sem atraso; rejeita se o download ou a decodificação falhar.
 */
function preloadAndDecode(src: string): {
  image: HTMLImageElement;
  ready: Promise<void>;
} {
  const image = new window.Image();
  image.decoding = "async";
  image.fetchPriority = "low";
  const ready = new Promise<void>((resolve, reject) => {
    image.onload = () => {
      if (typeof image.decode === "function") {
        image.decode().then(resolve, () => {
          // Alguns navegadores rejeitam decode() mesmo com a imagem válida;
          // nesse caso basta ela ter carregado com dimensões reais.
          if (image.naturalWidth > 0) resolve();
          else reject(new Error("decode"));
        });
      } else {
        resolve();
      }
    };
    image.onerror = () => reject(new Error("load"));
  });
  image.src = src;
  return { image, ready };
}

export function PromoPopup({
  imageSrc,
  imageAlt,
  href,
  storageKey,
  delayMs = 2000,
  hideForHours = 24,
  endsAt,
}: PromoPopupProps) {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  // Mantém a imagem decodificada referenciada enquanto o componente existe.
  const preloadedRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (hasEnded(endsAt)) return;
    if (wasDismissedRecently(storageKey, hideForHours)) return;

    let cancelled = false;
    let imageReady = false;
    let delayElapsed = false;

    const tryOpen = () => {
      if (cancelled || !imageReady || !delayElapsed) return;
      if (hasEnded(endsAt)) return;
      setOpen(true);
    };

    // Intervalo mínimo contado a partir da entrada no site.
    const timer = window.setTimeout(() => {
      delayElapsed = true;
      tryOpen();
    }, delayMs);

    const cancelIdle = afterPageIdle(() => {
      if (cancelled) return;
      const { image, ready } = preloadAndDecode(imageSrc);
      preloadedRef.current = image;
      ready.then(
        () => {
          if (cancelled) return;
          setSize({ width: image.naturalWidth, height: image.naturalHeight });
          imageReady = true;
          tryOpen();
        },
        () => {
          // Falha no download/decodificação: o pop-up não é exibido.
          preloadedRef.current = null;
        },
      );
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cancelIdle();
    };
  }, [imageSrc, storageKey, delayMs, hideForHours, endsAt]);

  const close = useCallback(() => {
    saveDismissal(storageKey);
    setOpen(false);
  }, [storageKey]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  if (!open || !size) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={imageAlt}
      onClick={close}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
    >
      <div
        className="relative inline-block"
        onClick={(event) => event.stopPropagation()}
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="whatsapp"
          data-cta-location="promo-popup"
          onClick={() => {
            trackWhatsappConversion();
            close();
          }}
          className="block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- imagem exibida sem recorte nem reprocessamento */}
          <img
            src={imageSrc}
            alt={imageAlt}
            width={size?.width}
            height={size?.height}
            // A imagem já foi baixada e decodificada antes de abrir o pop-up:
            // pintar junto com o diálogo evita o quadro só com o botão X.
            decoding="sync"
            className="block h-auto max-h-[calc(100dvh-2rem)] w-auto max-w-[calc(100vw-2rem)] rounded-lg object-contain shadow-2xl"
          />
        </a>
        <button
          type="button"
          onClick={close}
          aria-label="Fechar promoção"
          className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl font-bold leading-none text-black shadow-lg transition-transform hover:scale-110"
        >
          ×
        </button>
      </div>
    </div>
  );
}
