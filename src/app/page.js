import Hero from "../components/Hero";
import Offer from "../components/Offer";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Quote from "../components/Quote";
import Contact from "../components/Contact";
import { SITE_URL, SITE_NAME } from "../data/site";

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Słowa Doskonale – Agnieszka Kozak",
  url: `${SITE_URL}/`,
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description: "Redakcja, korekta, korekta po składzie i rewizja tekstów.",
  email: "agnieszka.kozak@slowadoskonale.pl",
  telephone: "+48609620240",
  areaServed: "PL",
  founder: {
    "@type": "Person",
    name: "Agnieszka Kozak",
    jobTitle: "Redaktorka i korektorka",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <Hero />
      <Offer />
      <About />
      <Testimonials />
      <Quote />
      <Contact />
    </>
  );
}
