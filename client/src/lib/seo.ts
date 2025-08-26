export interface PageMetadataOptions {
  title?: string;
  description?: string;
  keywords?: string[] | string;
  ogTitle?: string;
  ogDescription?: string;
}

function upsertMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  if (!content) return;
  const selector = `${attr}="${name}"`;
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${selector}]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attr, name);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function setPageMetadata(options: PageMetadataOptions) {
  const {
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
  } = options;

  if (title) {
    document.title = title;
    upsertMeta('og:title', ogTitle || title, 'property');
    upsertMeta('twitter:title', ogTitle || title);
  }

  if (description) {
    upsertMeta('description', description);
    upsertMeta('og:description', ogDescription || description, 'property');
    upsertMeta('twitter:description', ogDescription || description);
  }

  if (keywords) {
    const content = Array.isArray(keywords) ? keywords.join(', ') : keywords;
    upsertMeta('keywords', content);
  }

  // Baseline social tags
  upsertMeta('og:type', 'website', 'property');
  upsertMeta('twitter:card', 'summary_large_image');
}


