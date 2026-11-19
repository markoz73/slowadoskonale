import SubPage from "../../components/SubPage";
import { getPage } from "../../data/site";
import { pageMetadata, ensureVisible } from "../../lib/seo";

const page = getPage("publikacje");

export const metadata = pageMetadata(page);

// Dodawanie publikacji: dopisz kolejny obiekt do tej listy.
const PUBLICATIONS = [
  {
    title: "[Tytuł publikacji]",
    author: "[Autor]",
    year: "[Rok]",
    role: "[Zakres pracy, np. redakcja i korekta]",
    note: "[Do uzupełnienia: 1–2 zdania o publikacji.]",
  },
];

export default function PublikacjePage() {
  ensureVisible(page);
  return (
    <SubPage
      eyebrow="Publikacje"
      title="Publikacje, przy których pracowałam"
      intro="[Do uzupełnienia: krótki wstęp.]"
      draft={!page.published}
    >
      <div className="pub-list">
        {PUBLICATIONS.map((p) => (
          <article key={p.title} className="pub-item">
            <h2>{p.title}</h2>
            <div className="pub-meta">
              {p.author} · {p.year} · {p.role}
            </div>
            <p>{p.note}</p>
          </article>
        ))}
      </div>
    </SubPage>
  );
}
