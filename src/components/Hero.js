import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="top" className="hero" data-testid="hero-section">
      <span className="hero-corner" aria-hidden="true"></span>
      <div className="hero-grid">
        <div className="reveal">
          <div className="hero-kicker">Profesjonalna redakcja & korekta</div>
          {/* <h1>
            Twoje słowa
            <br />
            w <em>perfekcyjnym</em> wydaniu
          </h1> */}
          {/* seo */}
        <h1>
          Redakcja i korekta tekstów.
          <br />
          Twój tekst. Twój styl. <em>Dopracowana</em> forma
        </h1>          
          <p className="lead">
            Współpracuję z pisarzami, twórcami artykułów i tekstów użytkowych. Pomagam przełożyć myśli na klarowny przekaz: porządkuję strukturę i dbam o poprawność językową. Zwracam uwagę na szczegóły, ale zawsze patrzę też na całość – sens, logikę i charakter tekstu.</p>
          <div className="hero-cta">
            <a href="#wycena" className="btn btn-gold btn-large" data-testid="hero-cta-primary">
              Bezpłatna wycena
              <ArrowRight size={18} strokeWidth={2} />
            </a>
            <a
              href="#oferta"
              className="btn btn-outline btn-large"
              data-testid="hero-cta-secondary"
            >
              Poznaj ofertę
            </a>
          </div>
        </div>
        <div className="hero-visual reveal" data-testid="hero-visual">
          <img
            src="/hero.jpeg"
            alt="Pisanie — pióro i notatnik na biurku"
            loading="eager"
          />
          <div className="stamp">
            Dopracowany tekst zaczyna się od uważnego czytania
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
