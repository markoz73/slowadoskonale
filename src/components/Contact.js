import { Mail, Phone } from "lucide-react";

const Contact = () => {
 return (
    <section id="kontakt" className="section contact" data-testid="contact-section">
      <div className="contact-grid">
        <div className="contact-info reveal">
          <div className="eyebrow">Kontakt</div>
          <h3>
            Potrzebujesz redakcji i korekty tekstu? <em>Napisz do mnie.</em>
          </h3>
          <p>
            Opowiedz, czego dotyczy projekt, na jakim jest etapie i jakiego wsparcia potrzebujesz.
          </p>
          <p>
            Nie musisz od razu wiedzieć, czy potrzebujesz redakcji, korekty czy obu usług. Chętnie pomogę Ci ustalić odpowiedni zakres pracy.
          </p>
        </div>

        <aside className="contact-card reveal">
          <ul className="info-list">
            <li>
              <div className="info-icon"><Mail size={18} /></div>
              <div className="info-text">
                <div className="lbl">E-mail</div>
                <a href="mailto:agnieszka.kozak@slowadoskonale.pl" data-testid="contact-email">
                  agnieszka.kozak@slowadoskonale.pl
                </a>
              </div>
            </li>
            <li>
              <div className="info-icon"><Phone size={18} /></div>
              <div className="info-text">
                <div className="lbl">Telefon</div>
                <a href="tel:+48609620240" data-testid="contact-phone">+48 609 620 240</a>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default Contact;
