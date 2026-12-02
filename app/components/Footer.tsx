import Link from "next/link";
import { SERVICES } from "@/app/lib/services";
import {
  ADDRESS,
  BUSINESS_NAME,
  WHATSAPP_DISPLAY,
} from "@/app/lib/site";

export function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] py-8 text-center text-[13px] text-white/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Serviços da Auto Escola Cancun">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <li>
              <Link href="/" className="hover:text-white">
                Início
              </Link>
            </li>
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}`} className="hover:text-white">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="mt-5 not-italic leading-relaxed">
          <p className="font-semibold text-white/80">{BUSINESS_NAME}</p>
          <p>
            {ADDRESS.street} – {ADDRESS.neighborhood}, {ADDRESS.city} - {ADDRESS.state}, CEP{" "}
            {ADDRESS.postalCode}
          </p>
          <p>WhatsApp: {WHATSAPP_DISPLAY}</p>
        </address>

        <p className="mt-4">© 2026 {BUSINESS_NAME}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
