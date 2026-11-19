import { Send } from "lucide-react";

const Quote = () => {
  return (
    <section id="wycena" className="section quote" data-testid="quote-section">
      <div className="quote-inner reveal">
        <div className="eyebrow" style={{ justifyContent: "center" }}>Bezpłatna wycena</div>
        <h2 style={{ textAlign: "left" }}>
          Bezpłatna wycena redakcji i korekty tekstu
          
        </h2>
        <div className="quote-divider" />
<div className="quote-text">
          <p>
           Zobacz, jak pracuję, zanim zdecydujesz się na współpracę.
            Każdy tekst jest inny, dlatego zależy mi, żeby przed podjęciem decyzji było jasne, czego możesz się spodziewać.
            Prześlij mi krótki fragment swojej pracy, a ja przygotuję bezpłatną próbkę redakcji i/lub korekty.
            Zobaczysz moje propozycje zmian, komentarze i sposób pracy z tekstem.

          </p>
          <p>
           Jak to wygląda?
          </p>

          <ol className="quote-steps">
            <li>
              Prześlij fragment tekstu. Wystarczy 1–2 strony, najlepiej ze środka materiału, w pliku DOCX.

            </li>
            <li>
             Przygotuję bezpłatną próbkę. Zredaguję i/lub skoryguję przesłany fragment. Zobaczysz moje poprawki i komentarze, a także sposób, w jaki pracuję z tekstem.

            </li>
            <li>
              Zdecydujesz, czy chcesz współpracować. Spokojnie zapoznasz się z propozycjami. Jeśli uznasz, że odpowiada Ci mój sposób pracy, przejdziemy do kolejnego etapu.

            </li>
            <li>
              Otrzymasz wycenę i termin. Po zapoznaniu się z całością materiału przygotuję indywidualną wycenę i zaproponuję harmonogram prac.

            </li>
          </ol>

          <p>
            Napisz do mnie i opowiedz kilka słów o swoim projekcie. Chętnie go poznam!
          </p>

        </div>        <a href="mailto:agnieszka.kozak@slowadoskonale.pl" className="btn btn-gold btn-large" data-testid="quote-cta">
            <Send size={18} strokeWidth={2} />
            Wyślij zapytanie
          </a>

      </div>
    </section>
  );
};

export default Quote;
