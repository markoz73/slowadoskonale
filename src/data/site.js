export const SITE_URL = "https://www.slowadoskonale.pl";
export const SITE_NAME = "Słowa Doskonale";

export const DEFAULT_TITLE = "Redakcja i korekta | Słowa Doskonale | Agnieszka Kozak";
export const DEFAULT_DESCRIPTION =
  "Redakcja i korekta tekstów, książek i e-booków. Dopracuję Twój tekst, by był jasny, poprawny i gotowy do publikacji. Napisz po bezpłatną wycenę. Agnieszka Kozak – redakcja i korekta. Słowa Doskonale.";

// Sekcje strony głównej (linki kotwiczne w menu)
export const HOME_NAV = [
  { id: "oferta", label: "Oferta" },
  { id: "o-mnie", label: "O mnie" },
  { id: "opinie", label: "Opinie" },
  { id: "wycena", label: "Wycena" },
  { id: "kontakt", label: "Kontakt" },
];

// Podstrony.
// published: false  -> strona jest ukryta w menu i sitemapie, ma noindex,
//                      a na produkcji (slowadoskonale.pl) zwraca 404.
//                      Lokalnie i na podglądach Vercela jest widoczna.
// published: true   -> strona pojawia się w menu, w sitemapie i w Google.
export const PAGES = [
  {
    slug: "jak-pracuje",
    label: "Jak pracuję",
    title: "Jak pracuję – przebieg współpracy przy redakcji i korekcie",
    description:
      "Jak wygląda współpraca przy redakcji i korekcie tekstu: od bezpłatnej próbki, przez wycenę, po oddanie poprawionego materiału.",
    published: true,
  },
  {
    slug: "qa",
    label: "Pytania i odpowiedzi",
    title: "Pytania i odpowiedzi o redakcję i korektę tekstu",
    description:
      "Najczęstsze pytania o redakcję, korektę, korektę po składzie i rewizję tekstu: zakres usług, terminy, formaty plików i rozliczenie.",
    published: false,
  },
  {
    slug: "publikacje",
    label: "Publikacje",
    title: "Wybrane publikacje, przy których pracowałam",
    description:
      "Wybrane książki i teksty, przy których pracowałam jako redaktorka i korektorka.",
    published: true,
  },
];

// Kolejność pozycji w menu (id sekcji strony głównej lub slug podstrony).
export const NAV_ORDER = [
  "oferta",
  "jak-pracuje",
  "o-mnie",
  "opinie",
  "publikacje",
  "wycena",
  "kontakt",
  "qa",
];

export const publishedPages = PAGES.filter((p) => p.published);
export const getPage = (slug) => PAGES.find((p) => p.slug === slug);
