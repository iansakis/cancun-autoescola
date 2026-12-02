import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/app/components/Header";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";
import { WhatsappButton } from "@/app/components/WhatsappButton";
import { WhatsappFloatingButton } from "@/app/components/WhatsappFloatingButton";
import { CheckIcon } from "@/app/components/icons";
import {
  SERVICES,
  getService,
  type Service,
  type ServiceImageKey,
} from "@/app/lib/services";
import { BUSINESS_ID, OG_IMAGE, SITE_URL, toJsonLd } from "@/app/lib/site";
import carroImage from "@/public/images/frota/carro-traseira.jpeg";
import motoImage from "@/public/images/frota/motos-fachada.jpeg";
import entardecerImage from "@/public/images/frota/carro-entardecer.jpeg";
import alunoImage from "@/public/images/alunos/aluno-aprovado.jpeg";

const IMAGES: Record<ServiceImageKey, StaticImageData> = {
  carro: carroImage,
  moto: motoImage,
  entardecer: entardecerImage,
  aluno: alunoImage,
};

export function buildServiceMetadata(slug: string): Metadata {
  const service = getService(slug);
  const path = `/${service.slug}`;
  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: service.seoTitle,
      description: service.metaDescription,
      url: path,
      images: [OG_IMAGE],
    },
  };
}

function buildJsonLd(service: Service) {
  const url = `${SITE_URL}/${service.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#servico`,
      name: service.h1,
      serviceType: service.serviceType,
      description: service.metaDescription,
      url,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "City", name: "Taboão da Serra" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: service.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
}

export function ServicePage({ slug }: { slug: string }) {
  const service = getService(slug);
  const related = service.related
    .map((relatedSlug) => SERVICES.find((item) => item.slug === relatedSlug))
    .filter((item): item is Service => Boolean(item));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(buildJsonLd(service)) }}
      />
      <Header whatsappMessage={service.whatsappMessage} />
      <main className="flex-1">
        <section className="bg-[var(--color-offwhite)]">
          <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
            <nav aria-label="Você está em" className="text-[13px] text-[var(--color-navy)]/60">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-[var(--color-navy)] hover:underline">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-[var(--color-navy)]/80">
                  {service.name}
                </li>
              </ol>
            </nav>
          </div>

          <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-14 sm:px-6 sm:pb-20 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--color-navy)] sm:text-4xl lg:text-[40px]">
                {service.h1}
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--color-navy)]/70 sm:text-lg">
                {service.intro}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <WhatsappButton
                  location={`servico-${service.ctaId}`}
                  message={service.whatsappMessage}
                  className="w-full sm:w-auto"
                >
                  {service.ctaLabel}
                </WhatsappButton>
                <Link
                  href="/#pacotes"
                  className="inline-flex w-full items-center justify-center rounded-full border border-[var(--color-navy)]/15 bg-white px-6 py-3.5 text-[15px] font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-navy)]/30 sm:w-auto"
                >
                  Ver pacotes de aulas
                </Link>
              </div>
            </div>

            <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl shadow-xl shadow-[var(--color-navy)]/15 lg:max-w-none">
              <Image
                src={IMAGES[service.image]}
                alt={service.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 520px, (min-width: 640px) 448px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6">
            {service.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-extrabold tracking-tight text-[var(--color-navy)] sm:text-[26px]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-3 text-[15.5px] leading-relaxed text-[var(--color-navy)]/75"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[15px] text-[var(--color-navy)]/80"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-whatsapp)]/10 text-[var(--color-whatsapp-dark)]">
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="rounded-3xl bg-[var(--color-offwhite)] p-6 text-center sm:p-8">
              <p className="text-lg font-bold text-[var(--color-navy)]">
                Tire suas dúvidas com a nossa equipe
              </p>
              <p className="mt-1 text-[14.5px] text-[var(--color-navy)]/65">
                Valores, horários e condições são informados pelo WhatsApp.
              </p>
              <WhatsappButton
                location={`servico-${service.ctaId}-meio`}
                message={service.whatsappMessage}
                className="mt-5 w-full sm:w-auto"
              >
                Falar no WhatsApp
              </WhatsappButton>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-offwhite)] py-14 sm:py-18">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--color-navy)] sm:text-[26px]">
              Perguntas frequentes
            </h2>
            <div className="mt-6 space-y-3">
              {service.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-black/5 bg-white p-5 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15.5px] font-bold text-[var(--color-navy)] [&::-webkit-details-marker]:hidden">
                    <h3>{faq.question}</h3>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-xl leading-none text-[var(--color-navy)]/40 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--color-navy)]/70">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-[var(--color-navy)] sm:text-[26px]">
              Outros serviços da Cancun
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${item.slug}`}
                    className="block h-full rounded-2xl border border-black/5 bg-[var(--color-offwhite)] p-5 transition-shadow hover:shadow-md"
                  >
                    <span className="text-[15.5px] font-bold text-[var(--color-navy)]">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed text-[var(--color-navy)]/60">
                      {item.metaDescription}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact
          whatsappMessage={service.whatsappMessage}
          ctaLocation={`servico-${service.ctaId}-contato`}
        />
      </main>
      <Footer />
      <WhatsappFloatingButton
        message={service.whatsappMessage}
        location={`float-${service.ctaId}`}
      />
    </>
  );
}
