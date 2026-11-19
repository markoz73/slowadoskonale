import SubPage from "../../components/SubPage";
import { getPage } from "../../data/site";
import { pageMetadata, ensureVisible } from "../../lib/seo";

const page = getPage("qa");

export const metadata = pageMetadata(page);

// Dodawanie pytań: dopisz kolejny obiekt do tej listy.
// Z tej samej listy powstaje też dane strukturalne FAQ dla Google.
const FAQ = [
  {
    q: "Czym różni się redakcja od korekty?",
    a: "[Do uzupełnienia: krótka, konkretna odpowiedź.]",
  },
  {
    q: "Ile trwa redakcja lub korekta tekstu?",
    a: "[Do uzupełnienia.]",
  },
  {
    q: "W jakim formacie powinienem przesłać tekst?",
    a: "[Do uzupełnienia.]",
  },
  {
    q: "Jak wygląda wycena?",
    a: "[Do uzupełnienia.]",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function QaPage() {
  ensureVisible(page);
  return (
    <SubPage
      eyebrow="Pytania i odpowiedzi"
      title="Najczęstsze pytania o redakcję i korektę tekstu"
      intro="[Do uzupełnienia: krótki wstęp.]"
      draft={!page.published}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <div className="faq">
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </SubPage>
  );
}
