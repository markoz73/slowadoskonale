import { notFound } from "next/navigation";
import { SITE_NAME } from "../data/site";

// Metadane podstrony: tytuł, opis, canonical, Open Graph.
// Niepublikowane strony dostają noindex.
export function pageMetadata(page) {
  const path = `/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    robots: page.published ? undefined : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: SITE_NAME,
      title: `${page.title} | ${SITE_NAME}`,
      description: page.description,
      url: path,
      images: ["/logo.png"],
    },
  };
}

// Strona robocza jest niewidoczna na produkcji (404), ale działa lokalnie i na podglądach.
export function ensureVisible(page) {
  if (!page.published && process.env.VERCEL_ENV === "production") notFound();
}
