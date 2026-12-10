import type { ServiceItem } from "~/data/services";
import type { FaqItem } from "~/data/faq";

export type Crumb = { label: string; path: string };

/**
 * Чистые билдеры JSON-LD (без useHead — вставляет <JsonLd />).
 * Возвращают null, если canonical-домен не настроен,
 * чтобы на staging не уезжали относительные URL в разметку.
 */

export function breadcrumbSchema(crumbs: Crumb[]) {
  const siteUrl = useSiteUrl();
  if (!siteUrl || !crumbs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqSchema(items: FaqItem[]) {
  const siteUrl = useSiteUrl();
  if (!siteUrl || !items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceSchema(svc: ServiceItem) {
  const siteUrl = useSiteUrl();
  if (!siteUrl) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    description: svc.description,
    url: absoluteUrl(`/uslugi/${svc.slug}`),
    serviceType: svc.name,
    areaServed: { "@type": "City", name: "Красноярск" },
    provider: { "@id": `${siteUrl}/#organization` },
  };
}
