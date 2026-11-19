import { SITE_URL, publishedPages } from "../data/site";

export default function sitemap() {
  return [
    { url: `${SITE_URL}/` },
    ...publishedPages.map((p) => ({ url: `${SITE_URL}/${p.slug}` })),
  ];
}
