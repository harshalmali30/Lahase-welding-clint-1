import { ArrowRight } from "lucide-react";
import { useLanguage } from "../LanguageContext.jsx";
import Button from "../components/Button.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import FadeContent from "../components/ui/fade-content.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { services } from "../data/services.js";

export default function Services() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <FadeContent className="container page-hero__content" effect="mist" trigger="mount" duration={1.2}>
          <span className="eyebrow eyebrow--light">{t("Our services")}</span>
          <h1>{t("Metalwork for")}<br />{t("what comes next.")}</h1>
          <p>{t("Custom fabrication and welding with a focus on purpose, precision, and lasting quality.")}</p>
        </FadeContent>
      </section>
      <section className="section-pad section-dark">
        <div className="container">
          <FadeContent effect="mist" duration={1.1}>
            <SectionHeading eyebrow={t("What we make")} title={t("Considered from the ground up.")} description={t("Every project is different. We work with you to understand the need and find the right way to build it.")} light />
          </FadeContent>
          <FadeContent className="service-grid service-grid--all" effect="mist" duration={1.1} stagger={0.12}>
            {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
          </FadeContent>
        </div>
      </section>
      <section className="cta-band">
        <FadeContent className="container cta-band__inner" effect="mist" duration={1.1} stagger={0.12}>
          <div><span className="eyebrow eyebrow--light">{t("Your idea, our craft")}</span><h2>{t("Not sure where to start?")}</h2></div>
          <Button to="/contact">{t("Let's talk it through")} <ArrowRight size={17} /></Button>
        </FadeContent>
      </section>
    </>
  );
}
