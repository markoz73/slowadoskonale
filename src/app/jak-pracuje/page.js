import Link from "next/link";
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
      intro="Pracuję w sposób przejrzysty: widzisz każdą zmianę, a ostateczna decyzja o tekście zawsze należy do Ciebie."
      draft={!page.published}
    >
      <h2>Współpraca krok po kroku</h2>
      <ol>
        <li>
          <strong>Kontakt i próbka.</strong> Piszesz do mnie o swoim projekcie i przesyłasz
          krótki fragment tekstu. Przygotowuję bezpłatną próbkę redakcji lub korekty.
        </li>
        <li>
          <strong>Wycena.</strong> Po zapoznaniu się z całością materiału przygotowuję
          indywidualną wycenę i proponuję harmonogram prac.
        </li>
        <li>
          <strong>Praca nad tekstem.</strong> Redaguję lub koryguję tekst w programie Word, w
          trybie śledzenia zmian.
        </li>
        <li>
          <strong>Uzgodnienia.</strong> Wszystkie zmiany omawiam z Tobą jako autorem.
        </li>
        <li>
          <strong>Oddanie tekstu i faktura.</strong> Po zakończeniu pracy przekazuję Ci
          gotowy materiał i wystawiam fakturę.
        </li>
        <li>
          <strong>Kontrola pliku PDF.</strong> Jeśli przygotowujesz publikację do druku,
          sprawdzam także ostateczny plik PDF po składzie.
        </li>
      </ol>

      <h2>Śledzenie zmian w Wordzie</h2>
      <p>
        Pracuję w programie Word z włączonym śledzeniem zmian. Każda poprawka jest widoczna, więc
        dokładnie wiesz, co zmieniłam, i możesz każdą zmianę przyjąć albo odrzucić. Pytania i
        uwagi zostawiam w komentarzach.
      </p>

      <h2>Uzgadnianie zmian z autorem</h2>
      <p>
        Wszelkie zmiany uzgadniam z autorem. Większe ingerencje wyjaśniam, a kiedy istnieje kilka
        możliwych rozwiązań, pokazuję je i zostawiam wybór Tobie. Zależy mi na tym, żeby tekst
        zyskał na przejrzystości, a jednocześnie pozostał Twój: z Twoim stylem i indywidualnym
        głosem.
      </p>

      <h2>Próbka, wycena i faktura</h2>
      <p>
        Zanim zdecydujesz się na współpracę, możesz zobaczyć, jak pracuję, dzięki bezpłatnej
        próbce. Wycenę przygotowuję indywidualnie, po zapoznaniu się z całym materiałem. Po
        zakończeniu pracy wystawiam fakturę.
      </p>

      <h2>Kontrola ostatecznego pliku PDF</h2>
      <p>
        Praca nad książką nie kończy się na samym tekście. Po składzie sprawdzam ostateczny plik
        PDF: podziały wyrazów, układ tekstu, poprawność typograficzną oraz błędy, które mogły
        pojawić się na wcześniejszych etapach. Kiedy w pliku wprowadzone zostaną poprawki, mogę
        zrobić rewizję, czyli sprawdzić, czy zostały wdrożone prawidłowo.
      </p>

      <div className="subpage-cta">
        <p>
          Chcesz zobaczyć, jak to wygląda w praktyce? Prześlij fragment tekstu, a przygotuję
          bezpłatną próbkę.
        </p>
        <Link href="/#wycena" className="btn btn-gold btn-large">
          Bezpłatna wycena
        </Link>
        <Link href="/publikacje" className="btn btn-outline btn-large">
          Zobacz publikacje
        </Link>
      </div>
    </SubPage>
  );
}
