import { MessageCircle, Moon, Phone, Sun } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";
import { useTheme } from "../ThemeContext.jsx";
import { publicAsset } from "../lib/public-asset.js";
import WhatsAppMenu from "./WhatsAppMenu.jsx";
import RubberSegment from "./ui/rubber-segment.jsx";
import StaggeredMenu from "./ui/staggered-menu.jsx";
import { contactDetails } from "../utils/contact.js";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const themeToggleLabel = theme === "dark" ? t("Switch to light theme") : t("Switch to dark theme");
  const knownRoutes = ["/", "/about", "/services", "/gallery", "/contact"];

  return (
    <StaggeredMenu
      isFixed
      items={links.map(({ to, label }) => ({ link: to, label: t(label), ariaLabel: t(label) }))}
      logoEmblemUrl={publicAsset("images/logo/lahase-welding-logo.png")}
      logoUrl={publicAsset("images/logo/lahase-wordmark.png")}
      logoAlt={t("Lahase Welding & Fabrication")}
      logoFilter={knownRoutes.includes(pathname) ? undefined : "brightness(0)"}
      menuLabel={t("Menu")}
      closeLabel={t("Close")}
      navigationLabel={t("Main navigation")}
      menuButtonColor="#f07824"
      openMenuButtonColor="#171717"
      accentColor="#f07824"
      colors={["#171717", "#353535"]}
      displaySocials={false}
      panelFooter={(closeMenu) => (
        <div className="staggered-menu-footer">
          <div className="staggered-menu-footer__contacts">
            <WhatsAppMenu
              className="staggered-menu-whatsapp"
              triggerClassName="staggered-menu-footer__link"
              ariaLabel={t("WhatsApp")}
              onSelect={closeMenu}
            >
              <><MessageCircle size={16} aria-hidden="true" />{t("WhatsApp")}</>
            </WhatsAppMenu>
            {contactDetails.phoneNumbers.map((phone) => (
              <a
                key={phone.tel}
                className="staggered-menu-footer__link"
                href={`tel:${phone.tel}`}
                aria-label={`${t("Call")} ${phone.display}`}
                onClick={closeMenu}
              >
                <Phone size={16} aria-hidden="true" />
                {phone.display}
              </a>
            ))}
          </div>
          <div className="nav-preferences staggered-menu-footer__preferences">
            <RubberSegment
              className="language-picker"
              items={[
                { value: "en", label: "EN" },
                { value: "mr", label: "मराठी" },
              ]}
              value={language}
              onChange={(value) => setLanguage(value)}
              aria-label={t("Select language")}
              trackColor="#343434"
              thumbColor="#f07824"
              textColor="#f5f5f5"
              activeTextColor="#171717"
              size="md"
              radius={8}
              inset={3}
              animated={false}
              draggable={false}
              equalSlots
            />
            <RubberSegment
              className="theme-picker"
              items={[
                { value: "light", label: "", icon: <Sun size={15} aria-hidden="true" /> },
                { value: "dark", label: "", icon: <Moon size={15} aria-hidden="true" /> },
              ]}
              value={theme}
              onChange={(value) => {
                if (value !== theme) toggleTheme();
              }}
              aria-label={themeToggleLabel}
              trackColor="#343434"
              thumbColor="#f07824"
              textColor="#f5f5f5"
              activeTextColor="#171717"
              size="md"
              radius={8}
              inset={3}
              animated={false}
              draggable={false}
              equalSlots
            />
          </div>
        </div>
      )}
    />
  );
}
