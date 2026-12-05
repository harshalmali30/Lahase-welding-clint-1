import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";
import { publicAsset } from "../lib/public-asset.js";

export default function Brand({ onClick }) {
  const { t } = useLanguage();

  return (
    <Link className="brand" to="/" aria-label={`${t("Lahase Welding & Fabrication")} ${t("Home")}`} onClick={onClick}>
      <img className="brand__emblem" src={publicAsset("images/logo/lahase-welding-logo.png")} alt="" />
      <img className="brand__wordmark" src={publicAsset("images/logo/lahase-wordmark.png")} alt="" />
    </Link>
  );
}
