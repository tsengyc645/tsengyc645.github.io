import { AUTHOR_NAME, AUTHOR_PATH, LOGO, SITE_NAME, SITE_TAGLINE, SITE_URL } from '../site.config';

export type Crumb = { name: string; url?: string };
export type SchemaInput = {
  type: 'WebPage' | 'CollectionPage' | 'ProfilePage';
  url: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  published?: string;
  modified?: string;
  image?: { url: string; width: number; height: number; caption?: string };
  article?: { headline: string; keywords: string[]; sections: string[] };
  faq?: { q: string; a: string }[];
  withAuthor?: boolean;
};

const abs = (p: string) => (p.startsWith('http') ? p : SITE_URL + p);
const personId = `${SITE_URL}/#/schema/person/3bfdbf5d03c069b20a893923fc63dd84`;
const orgId = `${SITE_URL}/#organization`;
const logoId = `${SITE_URL}/#/schema/logo/image/`;

const person = {
  '@type': 'Person',
  '@id': personId,
  name: AUTHOR_NAME,
  image: abs('/wp-content/uploads/2026/12/healthergo-about-portrait.webp'),
  description:
    '物理治療師，國立清華大學工業工程與工程管理學系博士候選人（人因工程組），中華民國人因工程學會人因工程專業認證。專長上班族肩頸痠痛、運動傷害與職場人因。',
  sameAs: [
    SITE_URL,
    `${SITE_URL}/#about`,
    'https://instagram.com/janemine1016',
    'https://www.facebook.com/janemine1016/',
    'https://www.youtube.com/@janemine1016',
    'https://www.threads.net/@healthergo',
  ],
  url: SITE_URL + AUTHOR_PATH,
  alternateName: ['Yen-Chen Tseng', 'Yen-Chen (Jasmine) Tseng'],
  jobTitle: '物理治療師',
  knowsAbout: ['人因工程', '職場肌肉骨骼傷害', '上班族肩頸痠痛', '電腦工作站設定', '運動傷害', '物理治療'],
  alumniOf: ['國立清華大學', '慈濟大學'].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
  hasCredential: [
    ['主治物理治療師', '台灣物理治療學會'],
    ['人因工程專業認證', '中華民國人因工程學會'],
  ].map(([name, org]) => ({
    '@type': 'EducationalOccupationalCredential',
    name,
    recognizedBy: { '@type': 'Organization', name: org },
  })),
};

/** 給 Google 看的結構化資料（文章、作者、麵包屑、網站） */
export function buildGraph(p: SchemaInput) {
  const url = abs(p.url);
  const imageRef = p.image && { '@id': `${url}#primaryimage` };
  const graph: object[] = [];
  if (p.article) {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      isPartOf: { '@id': url },
      author: { name: AUTHOR_NAME, '@id': personId },
      headline: p.article.headline,
      datePublished: p.published,
      dateModified: p.modified,
      mainEntityOfPage: { '@id': url },
      publisher: { '@id': orgId },
      image: imageRef,
      thumbnailUrl: p.image && abs(p.image.url),
      keywords: p.article.keywords.length ? p.article.keywords : undefined,
      articleSection: p.article.sections,
      inLanguage: 'zh-TW',
    });
  }
  graph.push({
    '@type': p.type,
    '@id': url,
    url,
    name: p.title,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    primaryImageOfPage: imageRef,
    image: imageRef,
    thumbnailUrl: p.image && abs(p.image.url),
    datePublished: p.published,
    dateModified: p.modified,
    description: p.description,
    breadcrumb: { '@id': `${url}#breadcrumb` },
    inLanguage: 'zh-TW',
  });
  if (p.image) {
    graph.push({
      '@type': 'ImageObject',
      inLanguage: 'zh-TW',
      '@id': `${url}#primaryimage`,
      url: abs(p.image.url),
      contentUrl: abs(p.image.url),
      width: p.image.width,
      height: p.image.height,
      caption: p.image.caption || undefined,
    });
  }
  graph.push(
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: p.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url && abs(c.url) })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_TAGLINE,
      publisher: { '@id': orgId },
      inLanguage: 'zh-TW',
    },
    {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: { '@type': 'ImageObject', inLanguage: 'zh-TW', '@id': logoId, url: abs(LOGO), contentUrl: abs(LOGO), width: 160, height: 32, caption: SITE_NAME },
      image: { '@id': logoId },
    },
  );
  if (p.withAuthor) graph.push(person);
  return { '@context': 'https://schema.org', '@graph': graph };
}

export const buildFaq = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
