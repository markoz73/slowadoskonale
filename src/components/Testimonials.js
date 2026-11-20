"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "../data/testimonials";

const Stars = () => (
  <div className="t-stars" aria-label="Ocena 5 na 5">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
    ))}
  </div>
);

const TestimonialCard = ({ t, i, onOpen }) => {
  const MAX_LENGTH = 230;

  const getShortQuote = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    const sub = text.slice(0, maxLength);
    const lastSentenceMatch = sub.match(/.*[.!?](?=\s|$)/);
    if (lastSentenceMatch && lastSentenceMatch[0].length > 70) {
      return `${lastSentenceMatch[0].replace(/[.!?]+$/, "")}...`;
    }
    const lastSpace = sub.lastIndexOf(" ");
    if (lastSpace > 0) {
      return `${sub.slice(0, lastSpace)}...`;
    }
    return `${sub}...`;
  };

  const isLong = t.quote.length > MAX_LENGTH;
  const displayText = isLong ? getShortQuote(t.quote, MAX_LENGTH) : t.quote;

  return (
    <article className="t-card" data-testid={`testimonial-card-${i}`}>
      <div>
        <Stars />
        <p className="t-quote">„{displayText}”</p>
        {isLong && (
          <button 
            type="button"
            className="t-expand-btn" 
            onClick={() => onOpen(t)}
          >
            Przeczytaj całą opinię
          </button>
        )}
        {t.pub && (
          <Link href={t.pub} className="t-pub-link">
            {t.pubLabel || "Poznaj Autora i zobacz efekt współpracy"} <ArrowRight size={14} />
          </Link>
        )}
      </div>
      <div className="t-author">
        <div className="t-avatar">
          {t.name.split(" ").map((s) => s[0]).join("")}
        </div>
        <div>
          <div className="t-name">{t.name}</div>
          <div className="t-role">{t.role}</div>
        </div>
      </div>
    </article>
  );
};

const Testimonials = () => {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeReview, setActiveReview] = useState(null); // Obsługa pełnej opinii

  const updateButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateButtons();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, []);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".t-card");
    const step = card ? card.getBoundingClientRect().width + 28 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="opinie" className="section testimonials" data-testid="testimonials-section">
      <div className="container">
        <div className="t-head reveal">
          <div>
            <div className="eyebrow">Opinie twórców</div>
            <h2 className="section-title">Opinie o współpracy – co mówią osoby, z którymi pracowałam?</h2>
            <p className="section-sub">
Najlepiej o współpracy opowiadają osoby, które ją poznały.
Każdy projekt wygląda inaczej. Jedne osoby powierzają mi powieści, inne artykuły naukowe, wpisy blogowe lub dokumenty użytkowe. Łączy je to, że wspólnie szukamy rozwiązań, które pomagają tekstowi spełnić jego cel.
Poniżej znajdziesz wybrane opinie.

            </p>
          </div>
          <div className="t-controls" aria-label="Nawigacja opinii">
            <button
              type="button"
              className="t-arrow"
              onClick={() => scrollBy(-1)}
              disabled={!canPrev}
              aria-label="Poprzednia opinia"
              data-testid="testimonials-prev"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="t-arrow"
              onClick={() => scrollBy(1)}
              disabled={!canNext}
              aria-label="Następna opinia"
              data-testid="testimonials-next"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <div className="t-track" ref={trackRef} data-testid="testimonials-track">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard 
              key={t.name} 
              t={t} 
              i={i} 
              onOpen={(review) => setActiveReview(review)} 
            />
          ))}
        </div>
      </div>

      {/* Okienko pełnej opinii dopasowane do designu strony */}
      {activeReview && (
        <div className="t-modal-overlay" onClick={() => setActiveReview(null)}>
          <div className="t-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="t-modal-close" 
              onClick={() => setActiveReview(null)}
              aria-label="Zamknij"
            >
              ✕
            </button>
            <Stars />
            <div className="t-modal-quote">
              „{activeReview.quote}”
            </div>
            {activeReview.pub && (
              <Link href={activeReview.pub} className="t-pub-link">
                {t.pubLabel || "Poznaj Autora i zobacz efekt współpracy"} <ArrowRight size={14} />
              </Link>
            )}
            <div className="t-author">
              <div className="t-avatar">
                {activeReview.name.split(" ").map((s) => s[0]).join("")}
              </div>
              <div>
                <div className="t-name">{activeReview.name}</div>
                <div className="t-role">{activeReview.role}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;
