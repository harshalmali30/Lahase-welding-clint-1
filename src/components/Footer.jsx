import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";
import Brand from "./Brand.jsx";
import WhatsAppMenu from "./WhatsAppMenu.jsx";
import { contactDetails } from "../utils/contact.js";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand />
          <p>{t("Thoughtful metalwork. Made with care. Built to stand the test of time.")}</p>
        </div>
        <div className="footer-column">
          <h3>{t("Explore")}</h3>
          <Link to="/about">{t("About us")}</Link>
          <Link to="/services">{t("Our services")}</Link>
          <Link to="/gallery">{t("Selected work")}</Link>
          <Link to="/contact">{t("Contact")}</Link>
        </div>
        <div className="footer-column">
          <h3>{t("Get in touch")}</h3>
          {contactDetails.phoneNumbers.map((phone) => (
            <a href={`tel:${phone.tel}`} key={phone.tel}>{phone.display}</a>
          ))}
          <WhatsAppMenu className="footer-whatsapp-menu" triggerClassName="footer-whatsapp-trigger">
            <>{t("WhatsApp")} <ArrowUpRight size={14} /></>
          </WhatsAppMenu>
          <a
            className="footer-location"
            href={contactDetails.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={15} /> {t("View location on Google Maps")}
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Lahase Welding & Fabrication</span>
        <span>{t("Crafted with precision.")}</span>
      </div>
    </footer>
  );
}
