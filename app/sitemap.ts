import type { MetadataRoute } from "next";
import { SERVICES } from "@/app/lib/services";
import { CONTENT_UPDATED_AT, SITE_URL } from "@/app/lib/site";

// Gerado a partir de app/lib/services.ts: novas páginas de serviço entram
// automaticamente no sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_UPDATED_AT);

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...SERVICES.map((service) => ({
      url: `${SITE_URL}/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
