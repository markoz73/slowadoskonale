import { OFFERS } from "../data/offers";

const Offer = () => (
  <section id="oferta" className="section offer" data-testid="offer-section">
    <div className="container">
      <div className="offer-head reveal">
        <div>
          <div className="eyebrow">Oferta</div>
          <h2 className="section-title">
            {/* seo */}
            {/* Droga do doskonałego tekstu */}
            Redakcja i korekta tekstów – jak mogę Ci pomóc?
          </h2>
        </div>
        <p className="section-sub">
          Każdy tekst wymaga czegoś innego. Czasem potrzebuje uporządkowania i dopracowania, czasem wystarczy sprawdzić poprawność językową, a czasem warto skontrolować go jeszcze przed publikacją.
          Oferuję cztery rodzaje usług, które możesz zamówić osobno lub połączyć – zależnie od potrzeb materiału.
 
        </p>
      </div>
      <div className="offer-grid">
        {OFFERS.map((o) => (
          <article
            key={o.n}
            className="offer-card reveal"
            data-testid={`offer-card-${o.n}`}
          >
            <div className="offer-num">— {o.n}</div>
            <div className="offer-icon">{o.icon}</div>
            <h3>{o.title}</h3>
            <p>{o.desc}</p>
            <ul className="offer-list">
              {o.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Offer;
