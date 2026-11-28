import { useTranslation } from "react-i18next";

function Banner() {
    const { t } = useTranslation();
    
    return (
        <section className="banner">
            <div className="info">
                <img src="/images/logo.png" alt="" width={160} height={160} />
                    <div className="brands">
                        <span className="brand-capita">CAPiTA</span>
                        <span className="divider">×</span>
                        <span className="brand-union">UNION</span>
                    </div>
                <h1 className="title">
                    {t("banner.titleLine1")} <br />
                    {t("banner.Line2")}
                </h1>

                <ul className="features">
                    <li>
                        <img src="/images/shield.png" alt="" aria-hidden="true" />
                        <span>{("banner.feature1")}"</span>
                    </li>
                    <li>
                        <img src="/images/truck.png" alt="" aria-hidden="true" />
                        <span>{("banner.feature2")}</span>
                    </li>
                </ul>
            </div>
        </section>
    )
}

export default Banner;