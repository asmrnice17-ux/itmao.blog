import { SITE } from '@/data/site';

export function buildCanonical(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalized = clean.endsWith('/') || clean.endsWith('.html') || clean.endsWith('.xml') ? clean : `${clean}/`;
  return new URL(normalized, SITE.url).toString();
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: SITE.englishName,
    url: SITE.url,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/favicon.svg`,
    },
    description: SITE.description,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial',
      email: SITE.email,
      availableLanguage: ['zh-CN', 'en'],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    alternateName: `${SITE.name} (${SITE.domain})`,
    inLanguage: SITE.language,
    publisher: {
      '@id': `${SITE.url}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/search/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : buildCanonical(item.url),
    })),
  };
}

export interface ArticleSchemaInput {
  type?: 'Article' | 'BlogPosting' | 'TechArticle';
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  section?: string;
  keywords?: string[];
}

export function buildArticleSchema(input: ArticleSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': input.type || 'Article',
    headline: input.title,
    description: input.description,
    url: input.url.startsWith('http') ? input.url : buildCanonical(input.url),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': input.url.startsWith('http') ? input.url : buildCanonical(input.url),
    },
    image: input.image
      ? input.image.startsWith('http')
        ? input.image
        : `${SITE.url}${input.image}`
      : `${SITE.url}${SITE.defaultOgImage}`,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt,
    inLanguage: SITE.language,
    author: {
      '@type': 'Organization',
      name: input.authorName,
      url: `${SITE.url}/about/`,
    },
    publisher: {
      '@id': `${SITE.url}/#organization`,
    },
    ...(input.section ? { articleSection: input.section } : {}),
    ...(input.keywords?.length ? { keywords: input.keywords.join(', ') } : {}),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function buildItemListSchema(
  name: string,
  items: { name: string; url: string; description?: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : buildCanonical(item.url),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}
