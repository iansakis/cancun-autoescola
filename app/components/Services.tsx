import Link from "next/link";
import { CheckIcon } from "@/app/components/icons";

const SERVICES = [
  {
    title: "Primeira Habilitação A e B",
    description:
      "Do zero até a sua primeira CNH, moto, carro ou as duas categorias.",
    href: "/primeira-habilitacao",
  },
  {
    title: "Adição de Categoria",
    description: "Já tem CNH? Adicione a categoria que ainda falta.",
    href: "/adicao-de-categoria",
  },
  {
    title: "Reabilitação",
    description: "Processo de reabilitação com todo o suporte necessário.",
    href: "/reabilitacao",
  },
  {
    title: "Cassação",
    description: "Orientação completa para o processo de cassação.",
    href: "/reabilitacao",
  },
];

const MORE_LINKS = [
  { href: "/cnh-categoria-a", label: "CNH categoria A (moto)" },
  { href: "/cnh-categoria-b", label: "CNH categoria B (carro)" },
  { href: "/cnh-carro-e-moto", label: "CNH de carro e moto" },
  { href: "/aulas-praticas", label: "Aulas práticas" },
];

export function Services() {
  return (
    <section id="servicos" className="bg-[var(--color-offwhite)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--color-navy)] sm:text-3xl">
            Serviços
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group rounded-2xl border border-black/5 bg-white p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-navy)]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-whatsapp)]/10 text-[var(--color-whatsapp-dark)]">
                <CheckIcon className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-[15.5px] font-bold text-[var(--color-navy)]">
                {service.title}
              </h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--color-navy)]/60">
                {service.description}
              </p>
              <span className="mt-3 inline-block text-[13px] font-semibold text-[var(--color-navy)] underline decoration-[var(--color-navy)]/25 underline-offset-4 group-hover:decoration-[var(--color-navy)]">
                Saiba mais
              </span>
            </Link>
          ))}
        </div>

        <nav
          aria-label="Outros serviços"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {MORE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-[var(--color-navy)]/15 bg-white px-4 py-2 text-[13.5px] font-medium text-[var(--color-navy)] transition-colors hover:border-[var(--color-navy)]/30"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
