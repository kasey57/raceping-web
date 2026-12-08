import { localizedPath } from './site';

const OG_IMAGE = '/opengraph.png';

// SEO metadata for indexable pages that exist in both languages:
// canonical + hreflang, Open Graph and Twitter card all built from one title/description.
export function pageMetadata({ lang, path, title, description }) {
  const url = localizedPath(path, lang);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { 'en-US': localizedPath(path, 'en'), 'pl-PL': localizedPath(path, 'pl') },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: 'RacePing',
      title,
      description,
      locale: lang === 'pl' ? 'pl_PL' : 'en_US',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: lang === 'pl' ? 'Logo RacePing' : 'RacePing logo' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  };
}
