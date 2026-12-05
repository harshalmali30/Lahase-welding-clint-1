import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "../LanguageContext.jsx";
import { publicAsset } from "../lib/public-asset.js";
import Button from "../components/Button.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import FadeContent from "../components/ui/fade-content.jsx";

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <FadeContent className="container page-hero__content" effect="mist" trigger="mount" duration={1.2}>
          <span className="eyebrow eyebrow--light">{t("About Lahase")}</span>
          <h1>{t("Good work starts")}<br />{t("with good people.")}</h1>
          <p>{t("We bring a hands-on approach and a respect for the craft to every piece of metalwork we take on.")}</p>
        </FadeContent>
      </section>
      <section className="section-pad">
        <FadeContent className="container about-grid" effect="mist" duration={1.1} stagger={0.12}>
          <div className="about-image"><img src={publicAsset("images/forge-floor.svg")} alt={t("Illustrated metal fabrication workshop")} /></div>
          <div className="about-copy">
            <SectionHeading eyebrow={t("Our point of view")} title={t("Make it right. Make it last.")} />
            <p className="body-copy">{t("Lahase Welding & Fabrication is built on a straightforward belief: the details matter. A clean finish, a careful fit, a clear conversation — each is part of doing the job properly.")}</p>
            <ul className="check-list">
              <li><Check size={17} /> {t("Clear communication from the start")}</li>
              <li><Check size={17} /> {t("Practical solutions, thoughtfully made")}</li>
              <li><Check size={17} /> {t("Pride in every cut, joint, and finish")}</li>
            </ul>
            <Button to="/contact" variant="outline-dark">{t("Tell us about your project")} <ArrowRight size={16} /></Button>
          </div>
        </FadeContent>
      </section>
    </>
  );
}
