import { MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../LanguageContext.jsx";
import StarBorder from "./StarBorder.jsx";
import WhatsAppMenu from "./WhatsAppMenu.jsx";
import { contactDetails } from "../utils/contact.js";

export default function WhatsAppButton({ showPhone = false }) {
  const { t } = useLanguage();

  return (
    <div className="contact-shortcuts">
      {showPhone && (
        <StarBorder
          as="a"
          color="#f07824"
          trailColor="#f07824"
          backgroundColor="transparent"
          borderColor="rgb(240 120 36 / 28%)"
          duration={4}
          radius={24}
          className="contact-shortcut contact-shortcut--phone"
          href={`tel:${contactDetails.phoneNumbers[0].tel}`}
          aria-label={`Call ${contactDetails.phoneNumbers[0].display}`}
        >
          <Phone size={19} />
        </StarBorder>
      )}
      <WhatsAppMenu
        className="contact-shortcut-menu"
        triggerClassName="contact-shortcut contact-shortcut--whatsapp"
        ariaLabel={t("Choose a WhatsApp number")}
      >
        <MessageCircle size={21} aria-hidden="true" />
      </WhatsAppMenu>
    </div>
  );
}
