import type { Service } from "./services";
import { BUSINESS_ID, SITE_URL } from "./site";

/** JSON-LD das páginas de serviço: Service, BreadcrumbList e FAQPage. */
export function buildServiceJsonLd(service: Service) {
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
