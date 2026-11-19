export default function SubPage({ eyebrow, title, intro, draft, children }) {
  return (
    <section className="section subpage">
      <div className="container subpage-inner">
        <div className="reveal">
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="section-title">{title}</h1>
          {intro && <p className="section-sub">{intro}</p>}
          {draft && (
            <p className="draft-note">
              Wersja robocza – treść do uzupełnienia. Strona jest ukryta przed wyszukiwarkami i na
              produkcji.
            </p>
          )}
        </div>
        <div className="subpage-body reveal">{children}</div>
      </div>
    </section>
  );
}
