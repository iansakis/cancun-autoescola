export const WHATSAPP_NUMBER = "5511996065988";
export const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Auto Escola Cancun e gostaria de mais informações.";
export const WHATSAPP_DISPLAY = "(11) 99606-5988";
export const PHONE_E164 = "+5511996065988";

export const INSTAGRAM_URL = "https://www.instagram.com/cancun_auto_escola/";
export const INSTAGRAM_HANDLE = "@cancun_auto_escola";

/** Nome comercial único usado em títulos, dados estruturados e rodapé (NAP). */
export const BUSINESS_NAME = "Auto Escola Cancun";

export const ADDRESS = {
  street: "Av. Dr. José Maciel, 315",
  neighborhood: "Jardim Maria Rosa",
  city: "Taboão da Serra",
  state: "SP",
  postalCode: "06763-270",
  country: "BR",
} as const;

export const ADDRESS_LINES = [
  ADDRESS.street,
  ADDRESS.neighborhood,
  `${ADDRESS.city} - ${ADDRESS.state}`,
  `CEP ${ADDRESS.postalCode}`,
];

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    `${ADDRESS.street}, ${ADDRESS.neighborhood}, ${ADDRESS.city} - ${ADDRESS.state}, ${ADDRESS.postalCode}`,
  );

export const SITE_URL = "https://cancunautoescola.com.br";

/** Data da última revisão de conteúdo (usada no sitemap.xml). */
export const CONTENT_UPDATED_AT = "2026-12-02";

export const OG_IMAGE = {
  url: "/images/og/og-cancun.jpg",
  width: 1200,
  height: 630,
  alt: "Carro de aulas práticas da Auto Escola Cancun em Taboão da Serra",
};

export function getWhatsappUrl(message: string = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Serializa JSON-LD com escape de "<" para evitar quebra do <script>. */
export function toJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const BUSINESS_ID = `${SITE_URL}/#autoescola`;

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  "@id": BUSINESS_ID,
  name: BUSINESS_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/logo-cancun-600.png`,
  image: [`${SITE_URL}${OG_IMAGE.url}`, `${SITE_URL}/images/frota/motos-fachada.jpeg`],
  description:
    "Auto escola em Taboão da Serra com 26 anos de atuação: primeira habilitação nas categorias A e B, adição de categoria, reabilitação e pacotes de aulas práticas de carro e moto.",
  telephone: PHONE_E164,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${ADDRESS.street} - ${ADDRESS.neighborhood}`,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.state,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.country,
  },
  hasMap: MAPS_URL,
  areaServed: {
    "@type": "City",
    name: "Taboão da Serra",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE_E164,
    contactType: "customer service",
    availableLanguage: "pt-BR",
  },
  sameAs: [INSTAGRAM_URL],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS_NAME,
  inLanguage: "pt-BR",
  publisher: { "@id": BUSINESS_ID },
};
