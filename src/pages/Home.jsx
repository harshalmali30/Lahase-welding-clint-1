import { ArrowDown, ArrowRight, BadgeCheck, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";
import { publicAsset } from "../lib/public-asset.js";
import Button from "../components/Button.jsx";
import FadeContent from "../components/ui/fade-content.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { projects } from "../data/projects.js";
import { services } from "../data/services.js";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero">
        <img className="hero__image" src={publicAsset("images/forge-floor.svg")} alt="" />
        <div className="hero__shade" />
        <FadeContent
            className="container hero__content"
            effect="mist"
            trigger="mount"
            duration={1.2}
            ease="power2.out"
        >
            <span className="eyebrow eyebrow--light"><span className="eyebrow-dot" /> {t("Welding & fabrication")}</span>
            <h1>{t("Made with purpose.")}<br /><span>{t("Built to last.")}</span></h1>
            <p>{t("Thoughtful metalwork for the spaces, structures, and ideas that matter.")}</p>
            <div className="hero__actions">
              <Button to="/contact">{t("Start a project")} <ArrowRight size={17} /></Button>
              <Link className="hero__secondary" to="/gallery">{t("Explore our work")} <MoveUpRight size={16} /></Link>
            </div>
          <div className="hero__foot">
            <span>{t("Skilled hands. Solid work.")}</span>
            <a href="#intro">{t("Scroll to discover")} <ArrowDown size={14} /></a>
          </div>
        </FadeContent>
      </section>

      <section className="intro-section section-pad" id="intro">
        <FadeContent className="container intro-grid" effect="mist" duration={1.1} stagger={0.12}>
          <SectionHeading eyebrow={t("The Lahase approach")} title={<>{t("Good work is built")}<br />{t("into every detail.")}</>} />
          <div className="intro-copy">
            <p>{t("From a first sketch to the final weld, we bring care, precision, and practical thinking to every job. The result is metalwork that looks considered and works hard for years to come.")}</p>
            <Link to="/about" className="text-link">{t("Get to know us")} <ArrowRight size={16} /></Link>
          </div>
        </FadeContent>
        <FadeContent className="container values-strip" effect="mist" duration={1} stagger={0.1}>
          <div><BadgeCheck size={19} /><span>{t("Built around your brief")}</span></div>
          <div><BadgeCheck size={19} /><span>{t("Made with attention to detail")}</span></div>
          <div><BadgeCheck size={19} /><span>{t("Quality materials, honest craft")}</span></div>
        </FadeContent>
      </section>

      <section className="services-section section-pad section-dark">
        <div className="container">
          <FadeContent className="section-topline" effect="mist" duration={1.1} stagger={0.1}>
            <SectionHeading eyebrow={t("What we do")} title={t("Made for the real world.")} description={t("From durable structural work to one-of-a-kind details, we make metal work for you.")} light />
            <Button to="/services" variant="outline">{t("All services")} <ArrowRight size={16} /></Button>
          </FadeContent>
          <FadeContent className="service-grid" effect="mist" duration={1.1} stagger={0.12}>
            {services.slice(0, 3).map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
          </FadeContent>
        </div>
      </section>

      <section className="work-section section-pad">
        <div className="container">
          <FadeContent className="section-topline" effect="mist" duration={1.1} stagger={0.1}>
            <SectionHeading eyebrow={t("A few things we've made")} title={t("Work with a lasting impression.")} />
            <Button to="/gallery" variant="outline-dark">{t("View selected work")} <ArrowRight size={16} /></Button>
          </FadeContent>
          <FadeContent
            className="project-grid"
            effect="mist"
            duration={1.1}
            stagger={0.15}
          >
            {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
          </FadeContent>
        </div>
      </section>

      <section className="cta-band">
        <FadeContent className="container cta-band__inner" effect="mist" duration={1.1} stagger={0.12}>
          <div><span className="eyebrow eyebrow--light">{t("Have a project in mind?")}</span><h2>{t("Let's make something solid.")}</h2></div>
          <Button to="/contact">{t("Talk to our team")} <ArrowRight size={17} /></Button>
        </FadeContent>
      </section>
    </>
  );
}
