import { SITE_URL, recordTypes } from '@/data/site';

export default function sitemap() {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    ...Object.keys(recordTypes).map((type) => ({
      url: `${SITE_URL}/records/${type}`,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
