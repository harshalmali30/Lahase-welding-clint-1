import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";

export default function ServiceCard({ service, index = 0 }) {
  const { t } = useLanguage();
  const Icon = service.icon;
  return (
    <article className="service-card">
      <div className="service-card__top">
        <span className="service-card__number">0{index + 1}</span>
        <Icon size={25} strokeWidth={1.6} />
      </div>
      <h3>{t(service.title)}</h3>
      <p>{t(service.description)}</p>
      <Link to="/services" className="text-link">{t("Explore service")} <ArrowUpRight size={16} /></Link>
    </article>
  );
}
