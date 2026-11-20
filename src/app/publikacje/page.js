import fs from "fs";
import path from "path";
import SubPage from "../../components/SubPage";
import { getPage, SITE_URL } from "../../data/site";
import { pageMetadata, ensureVisible } from "../../lib/seo";

const page = getPage("publikacje");

export const metadata = pageMetadata(page);

// Dodawanie publikacji: dopisz kolejny obiekt do tej listy.
// Okładkę wrzuć do public/publikacje/ i wpisz tu jej nazwę w polu "cover".
// Dopóki pliku nie ma, strona pokazuje neutralny placeholder.
const PUBLICATIONS = [
  {
    id: "jeanine",
    title: "Jeanine",
    author: "Joanna Zimowska",
    year: "2026",
    pages: 229,
    role: "redakcja, korekta po składzie",
    cover: "/publikacje/jeanine.jpg",
    note: "Thriller osadzony w spokojnym miasteczku w stanie Illinois. Zaginięcie dwojga dzieci uruchamia śledztwo, które odsłania dawne tajemnice mieszkańców. Historia inspirowana prawdziwymi wydarzeniami.",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61557594457852", author: true },
      { label: "Legimi", href: "https://www.legimi.pl/ebook-jeanine-joanna-zimowska,b1571298.html" },
      { label: "Empik", href: "https://www.empik.com/jeanine-joanna-zimowska,p1748886118,ksiazka-p" },
    ],
  },
  {
    id: "czerwona-cegla-czarna-ziemia",
    title: "Czerwona cegła Czarna ziemia",
    author: "Sebastian Kwiatkowski",
    year: "w druku",
    role: "redakcja, korekta, korekta po składzie, rewizja",
    cover: "/publikacje/czerwona-cegla-czarna-ziemia.jpg",
    note: "Powieść historyczna z 1945 roku o rodzinie przesiedlonej z Kresów na Dolny Śląsk. Opowieść o stracie, zaczynaniu od nowa i pamięci o domu, osadzona w realnych wydarzeniach.",
    links: [{ label: "Zobacz na stronie Autora", href: "https://kwiatkowskisebastian.pl/" }],
  },
];

const hasCover = (p) => fs.existsSync(path.join(process.cwd(), "public", p.cover));

const bookLd = (p) => ({
  "@context": "https://schema.org",
  "@type": "Book",
  name: p.title,
  inLanguage: "pl",
  author: { "@type": "Person", name: p.author },
  editor: { "@type": "Person", name: "Agnieszka Kozak" },
  ...(p.year && /^\d{4}$/.test(p.year) ? { datePublished: p.year } : {}),
  ...(p.pages ? { numberOfPages: p.pages } : {}),
  ...(hasCover(p) ? { image: `${SITE_URL}${p.cover}` } : {}),
  url: p.links?.find((l) => !l.author)?.href,
});

export default function PublikacjePage() {
  ensureVisible(page);
  return (
    <SubPage
      eyebrow="Publikacje"
      title="Wybrane publikacje, przy których pracowałam"
      draft={!page.published}
    >
      <div className="pub-list">
        {PUBLICATIONS.map((p) => (
          <article key={p.id} id={p.id} className="pub-item">
            {hasCover(p) ? (
              <img
                className="pub-cover"
                src={p.cover}
                alt={`Okładka książki „${p.title}”, ${p.author}`}
                loading="lazy"
              />
            ) : (
              <div className="pub-cover pub-cover-empty">Okładka wkrótce</div>
            )}
            <div>
              <h2>{p.title}</h2>
              <div className="pub-meta">
                {p.author} · {p.year}
              </div>
              <div className="pub-role">Mój udział: {p.role}</div>
              <p>{p.note}</p>
              <div className="pub-links">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="btn btn-outline"
                    target="_blank"
                    rel="noopener"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(bookLd(p)) }}
            />
          </article>
        ))}
      </div>
    </SubPage>
  );
}
