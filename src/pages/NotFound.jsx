import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";
import Button from "../components/Button.jsx";
import FadeContent from "../components/ui/fade-content.jsx";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <FadeContent className="not-found" effect="mist" trigger="mount" duration={1.2}>
      <span className="eyebrow">{t("404 — Page not found")}</span>
      <h1>{t("Looks like this piece")}<br />{t("isn't in place.")}</h1>
      <p>{t("The page you were looking for may have moved or doesn't exist.")}</p>
      <Button to="/">{t("Back to homepage")}</Button>
      <Link className="not-found__link" to="/contact">{t("Need a hand? Get in touch.")}</Link>
    </FadeContent>
  );
}
