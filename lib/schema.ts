/**
 * Структуровані дані schema.org (JSON-LD). Усі факти беруться з того, що вже є на сайті
 * (тексти FAQ, тривалість програм, контакти), нічого не вигадуємо: розмітка має збігатися з видимим вмістом.
 */
import { FAQ } from "@/content/faq";
import { REVIEW_VIDEOS } from "@/content/videos";
import { SITE_NAME, SITE_URL, cases, type CaseMeta } from "@/lib/site";

const CTX = "https://schema.org";
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export const CONTACTS = {
  email: "marketingpro.ua@gmail.com",
  phone: "+380637194373",
  instagram: "https://www.instagram.com/marketingpro.company/",
  telegram: "https://t.me/marketingpro_ua",
} as const;

/** Послуги з блоку «Спектр наших рішень» на головній (збіг із видимим текстом перевіряє scripts/verify-build.mjs). */
const SERVICES = [
  "Повний супровід бізнесу",
  "Маркетингова стратегія",
  "Meta Ads",
  "SMM та контент-маркетинг",
  "Аудит бізнесу та маркетингу",
  "Розробка сайтів і лендінгів",
  "Індивідуальне наставництво",
  "Стратегічна бізнес-консультація",
];

const ORG_REF = { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: `${SITE_URL}/` };

/** Компанія + сайт. Виводимо на головній; решта сторінок посилаються на неї через @id. */
export function organizationLd(): object[] {
  return [
    {
      "@context": CTX,
      "@type": "Organization", // не ProfessionalService: це LocalBusiness, а він вимагає поштової адреси
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: `${SITE_NAME} — агенція таргетованої реклами`,
      url: `${SITE_URL}/`,
      description: "Performance-маркетинг у Meta Ads: воронки, що приносять підтверджені продажі.",
      logo: `${SITE_URL}/icon`,
      image: `${SITE_URL}/og/home.png`,
      email: CONTACTS.email,
      telephone: CONTACTS.phone,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: CONTACTS.phone, email: CONTACTS.email, availableLanguage: "uk" },
      areaServed: "UA",
      makesOffer: SERVICES.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      founder: { "@type": "Person", name: "Світлана" },
      sameAs: [CONTACTS.instagram, CONTACTS.telegram],
      knowsAbout: ["Meta Ads", "Performance-маркетинг", "Таргетована реклама", "ROAS"],
    },
    {
      "@context": CTX,
      "@type": "WebSite",
      "@id": SITE_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "uk",
      publisher: { "@id": ORG_ID },
    },
  ];
}

export function faqLd(): object {
  return {
    "@context": CTX,
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path?: string }[]): object {
  return {
    "@context": CTX,
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.path !== undefined ? { item: SITE_URL + it.path } : {}),
    })),
  };
}

/** Дві програми Академії: назви, описи й тривалість взято дослівно зі сторінки /academy. */
export function coursesLd(): object[] {
  const base = {
    "@context": CTX,
    "@type": "Course",
    provider: ORG_REF,
    inLanguage: "uk",
    url: `${SITE_URL}/academy`,
  };
  return [
    {
      ...base,
      name: "Академія таргету: для власників бізнесу та їхніх команд",
      description:
        "Практичне навчання для тих, хто хоче розібратися в таргеті й керувати рекламою свого бізнесу в Meta Ads — впевнено й без зливу бюджету.",
      timeRequired: "P5W",
    },
    {
      ...base,
      name: "Академія таргету: для тих, хто будує карʼєру в таргеті",
      description:
        "Практичне навчання для тих, хто хоче впевнено працювати з таргетованою рекламою, легко знаходити клієнтів і побудувати стабільний дохід.",
      timeRequired: "P10W",
    },
  ];
}

export function casesListLd(): object {
  return {
    "@context": CTX,
    "@type": "ItemList",
    name: "Кейси marketingpro",
    itemListElement: cases.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: c.canonical,
      name: c.title.replace(/\s+—\s+кейс marketingpro$/i, ""),
    })),
  };
}

/** Кейс як стаття: заголовок, фото, автор-агенція, дата оновлення з content/meta.json. */
export function caseArticleLd(c: CaseMeta): object {
  return {
    "@context": CTX,
    "@type": "Article",
    headline: c.seoTitle,
    description: c.seoDescription,
    image: [`${SITE_URL}/assets/img/cases/${c.slug}/cover.jpg`, `${SITE_URL}/og/${c.slug}.png`],
    dateModified: c.updated,
    inLanguage: "uk",
    mainEntityOfPage: c.canonical,
    author: ORG_REF,
    publisher: ORG_REF,
  };
}

export function reviewVideosLd(): object[] {
  return REVIEW_VIDEOS.map((v) => ({
    "@context": CTX,
    "@type": "VideoObject",
    name: v.name,
    description: v.description,
    thumbnailUrl: SITE_URL + v.poster,
    contentUrl: SITE_URL + v.src,
    uploadDate: v.uploaded,
    duration: `PT${v.seconds}S`,
    inLanguage: "uk",
    publisher: ORG_REF,
  }));
}
