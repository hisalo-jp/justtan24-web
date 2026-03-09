import { SITE, FAQ_ITEMS, PRICING_PLANS } from "@/lib/constants";
import { SHOPS_DATA } from "@/lib/shopsData";

// Organization構造化データ
function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
  };
}

// LocalBusiness構造化データ（各店舗）
function getLocalBusinessSchemas() {
  return SHOPS_DATA.map((store) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE.name} ${store.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: store.address,
      addressCountry: "JP",
    },
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: `¥${PRICING_PLANS[0].monthlyPriceDisplay}〜¥${PRICING_PLANS[2].monthlyPriceDisplay}/月`,
    url: `${SITE.url}/shops/${store.slug}`,
  }));
}

// FAQ構造化データ
function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function JsonLd() {
  const schemas = [
    getOrganizationSchema(),
    ...getLocalBusinessSchemas(),
    getFAQSchema(),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
