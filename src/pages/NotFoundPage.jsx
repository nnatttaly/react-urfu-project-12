import { Link } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";
import routes from "../routes.js";

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <section className="not-found">
      <h1>{t("notFound.title")}</h1>
      <p>
        <Trans
          i18nKey="notFound.description"
          components={{ homeLink: <Link to={routes.home} /> }}
        />
      </p>
    </section>
  );
}
