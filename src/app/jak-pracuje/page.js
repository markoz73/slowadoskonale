import SubPage from "../../components/SubPage";
import { getPage } from "../../data/site";
import { pageMetadata, ensureVisible } from "../../lib/seo";

const page = getPage("jak-pracuje");

export const metadata = pageMetadata(page);

export default function JakPracujePage() {
  ensureVisible(page);
  return (
    <SubPage
      eyebrow="Jak pracuję"
      title="Jak wygląda współpraca przy redakcji i korekcie tekstu"
      intro="[Do uzupełnienia: 1–2 zdania wstępu o sposobie pracy.]"
      draft={!page.published}
    >
      <h2>Etapy współpracy</h2>
      <p>[Do uzupełnienia: od pierwszego kontaktu, przez próbkę i wycenę, po oddanie tekstu.]</p>

      <h2>Formaty plików i narzędzia</h2>
      <p>[Do uzupełnienia: w jakich plikach pracujesz, jak oznaczasz zmiany i komentarze.]</p>

      <h2>Terminy i rozliczenie</h2>
      <p>[Do uzupełnienia: jak ustalasz termin, jak wygląda wycena.]</p>
    </SubPage>
  );
}
