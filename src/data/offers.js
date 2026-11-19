import { PenLine, Feather, BookOpen, SearchCheck } from "lucide-react";

export const OFFERS = [
  {
    n: "01",
    icon: <PenLine size={22} strokeWidth={1.5} />,
    title: "Redakcja - Tekst, który dobrze się czyta",
    desc:
      "Pracuję nad tekstem jako całością. Sprawdzam jego konstrukcję, logikę i spójność. Poprawiam niejasne sformułowania, niezręczności językowe i powtórzenia. Dbam o rytm zdań oraz płynność narracji. Szukam rozwiązań, które pomagają lepiej przekazać Twoje myśli, nie zmieniając tekstu w mój sposób pisania.",
    bullets: ["Spójna konstrukcja", "Jasny przekaz", "Płynność i styl"],
  },
  {
    n: "02",
    icon: <Feather size={22} strokeWidth={1.5} />,
    title: "Korekta - Poprawność w każdym szczególe",
    desc:
      "Sprawdzam tekst pod kątem błędów ortograficznych, interpunkcyjnych, gramatycznych i składniowych. Wychwytuję literówki, błędy językowe oraz niekonsekwencje w zapisie. Zwracam uwagę na szczegóły, które łatwo przeoczyć podczas samodzielnego czytania.",
    bullets: ["Ortografia i interpunkcja", "Gramatyka i składnia", "Staranność zapisu"],
  },
  {
    n: "03",
    icon: <BookOpen size={22} strokeWidth={1.5} />,
    title: "Korekta po składzie (PDF) - Ostatnie czytanie przed publikacją",
    desc:
      "Sprawdzam książkę lub inną publikację po składzie, w jej docelowym układzie graficznym. Weryfikuję podziały wyrazów, układ tekstu i poprawność typograficzną. Wychwytuję również literówki i inne błędy, które mogły pozostać po wcześniejszych etapach pracy.",
    bullets: ["Kontrola składu", "Podziały wyrazów i typografia", "Weryfikacja przed publikacją"],
  },
  {
    n: "04",
    icon: <SearchCheck size={22} strokeWidth={1.5} />,
    title: "Rewizja - Kontrola wprowadzonych zmian",
    desc:
      "Sprawdzam, czy poprawki korekty po składzie zostały prawidłowo wdrożone. Kontroluję spójność tekstu i wychwytuję ewentualne błędy, które pojawiły się podczas wprowadzania zmian lub przygotowania publikacji do druku.",
    bullets: ["Weryfikacja poprawek", "Kontrola spójności", "Ostatnia kontrola tekstu"],
  },
];
