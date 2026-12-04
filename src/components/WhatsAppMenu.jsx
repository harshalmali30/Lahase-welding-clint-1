import { useId, useState } from "react";
import { useLanguage } from "../LanguageContext.jsx";
import { contactDetails } from "../utils/contact.js";
import StarBorder from "./StarBorder.jsx";

export default function WhatsAppMenu({ children, className = "", triggerClassName = "", ariaLabel, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const optionsId = useId();
  const { t } = useLanguage();

  function closeMenu() {
    setIsOpen(false);
    onSelect?.();
  }

  return (
    <div className={`whatsapp-menu${className ? ` ${className}` : ""}`}>
      <StarBorder
        color="#f07824"
        trailColor="#f07824"
        backgroundColor="transparent"
        borderColor="rgb(240 120 36 / 28%)"
        duration={4}
        radius={triggerClassName.includes("contact-shortcut") ? 24 : 2}
        className={`whatsapp-menu__trigger${triggerClassName ? ` ${triggerClassName}` : ""}`}
        type="button"
        aria-expanded={isOpen}
        aria-controls={optionsId}
        aria-label={ariaLabel}
        onClick={() => setIsOpen((open) => !open)}
      >
        {children}
      </StarBorder>
      <div className="whatsapp-menu__options" id={optionsId} hidden={!isOpen}>
        {contactDetails.phoneNumbers.map((phone) => (
          <a
            href={phone.whatsappUrl}
            key={phone.tel}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            {t("WhatsApp")} {phone.display}
          </a>
        ))}
      </div>
    </div>
  );
}
