import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../LanguageContext.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import FadeContent from "../components/ui/fade-content.jsx";
import WhatsAppMenu from "../components/WhatsAppMenu.jsx";
import { contactDetails } from "../utils/contact.js";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero page-hero--compact">
        <FadeContent className="container page-hero__content" effect="mist" trigger="mount" duration={1.2}>
          <span className="eyebrow eyebrow--light">{t("Contact")}</span>
          <h1>{t("Let's talk about")}<br />{t("what you're making.")}</h1>
          <p>{t("Call or message us directly to talk about your project.")}</p>
        </FadeContent>
      </section>
      <section className="section-pad">
        <div className="container contact-grid contact-grid--single">
          <FadeContent className="contact-info" effect="mist" duration={1.1} stagger={0.1}>
            <SectionHeading eyebrow={t("Get in touch")} title={t("A good conversation is a good start.")} />
            <p className="body-copy">{t("Call or message us directly. We would be happy to discuss your project.")}</p>
            {contactDetails.phoneNumbers.map((phone) => (
              <a className="contact-info__item" href={`tel:${phone.tel}`} key={phone.tel}>
                <span className="contact-info__icon"><Phone size={20} /></span>
                <span><small>{t("Call us")}</small><strong>{phone.display}</strong></span>
              </a>
            ))}
            <WhatsAppMenu className="contact-info__whatsapp-menu" triggerClassName="contact-info__item contact-info__whatsapp-trigger">
              <span className="contact-info__icon"><MessageCircle size={20} /></span>
              <span><small>{t("WhatsApp")}</small><strong>{t("Choose a number")}</strong></span>
            </WhatsAppMenu>
            <a
              className="contact-info__item"
              href={contactDetails.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-info__icon"><MapPin size={20} /></span>
              <span><small>{t("Service area")}</small><strong>{t("View location on Google Maps")}</strong></span>
            </a>
          </FadeContent>
        </div>
      </section>
    </>
  );
}
