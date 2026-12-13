import type { Metadata } from "next";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import PriceList from "./components/PriceList";
import HowItWorks from "./components/HowItWorks";
import Gallery from "./components/Gallery";
import InquiryForm from "./components/InquiryForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SnapSection from "./components/SnapSection";
import SnapController from "./components/SnapController";
import SectionDots from "./components/SectionDots";
import { getContent } from "../../lib/sheets";
import fallback from "../../data/content.json";
import "./v2.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

// Záloha, kdyby Google Sheets nebyly dostupné (např. lokálně bez klíčů).
const FALLBACK_CONTACT = {
  name: fallback.companies[0].name,
  web: fallback.companies[0].web,
  phone: fallback.companies[0].phone,
  instagram: fallback.companies[0].instagram,
  mail: fallback.companies[0].email ?? "",
};
const FALLBACK_SERVICES = [
  "Generální a pravidelné úklidy",
  "Tepování koberců a sedaček",
  "Mytí oken a žaluzií",
  "Stavební úklidy",
  "Úklid parním profesionálním přístrojem (až 160 °C)",
  "Organizace vašich skříní a úložných prostor",
];

export default async function HomeV2() {
  const content = await getContent();
  const contact = { ...FALLBACK_CONTACT, ...content.contact };
  const services = content.services.length ? content.services : FALLBACK_SERVICES;

  return (
    <main className="v2">
      <SnapController />
      <Header />
      <SectionDots />

      <SnapSection id="uvod" arrow={{ href: "#services", label: "Služby" }} prominent>
        <Hero />
      </SnapSection>

      <SnapSection arrow={{ href: "#cenik", label: "Ceník" }}>
        <Services services={services} />
      </SnapSection>

      <SnapSection arrow={{ href: "#jak-to-funguje", label: "Jak to funguje" }}>
        <PriceList />
      </SnapSection>

      <section className="px-4 lg:py-14">
        <div className="page-container grid lg:grid-cols-2 gap-6 items-stretch">
          <SnapSection contentsOnDesktop centered arrow={{ href: "#fotky", label: "Fotky" }}>
            <HowItWorks />
          </SnapSection>
          <SnapSection contentsOnDesktop centered arrow={{ href: "#objednavka", label: "Poptávka" }}>
            <Gallery />
          </SnapSection>
        </div>
      </section>

      <section className="px-4 lg:py-14">
        <div className="page-container grid lg:grid-cols-2 gap-8 items-start">
          <SnapSection contentsOnDesktop arrow={{ href: "#kontakt", label: "Kontakt" }}>
            <InquiryForm />
          </SnapSection>
          <SnapSection contentsOnDesktop centered>
            <Contact contact={contact} />
            <div className="lg:hidden mt-6">
              <Footer compact />
            </div>
          </SnapSection>
        </div>
      </section>

      <div className="hidden lg:block">
        <Footer />
      </div>
    </main>
  );
}
