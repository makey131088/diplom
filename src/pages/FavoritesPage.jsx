import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useFavorites } from "../context/FavoritesContext";

function FavoritesPage() {
    const { t, i18n } = useTranslation();
    const { favoriteItems, toggleFavorite } = useFavorites();
    const lang = i18n.language?.startsWith("en") ? "en" : "ru";

    if (favoriteItems.length === 0) {
        return (
            <div className="favorites-page">
                <h1 className="popular-products-title">{t("favorites.title")}</h1>
                <div className="cart-container">
                    <p className="cart-empty-text">{t("favorites.emptyTitle")}</p>
                    <p className="cart-empty-subtext">
                        {t("favorites.emptySubtext")}
                    </p>
                    <Link to="/catalog" className="add-to-cart-btn">
                        {t("favorites.goToCatalog")}
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="favorites-page">
            <h1 className="popular-products-title">
                {t("favorites.titleWithCount", { count: favoriteItems.length })}
            </h1>

            <div className="favorites-grid">
                {favoriteItems.map((item) => {
                    const displayTitle = typeof item.title === "object" ? item.title[lang] : item.title;

                    return (
                        <div key={item.id} className="favorite-card">
                            <Link to={`/product/${item.id}`} className="favorite-card-link">
                                <img src={item.image} alt={displayTitle} />
                                <p className="product-brand">{item.brand}</p>
                                <h3 className="product-title">{displayTitle}</h3>
                                <p className="product-price">
                                    {item.price.toLocaleString("ru-RU")} ₽
                                </p>
                            </Link>

                            <button
                                type="button"
                                className="product-favorite-text-btn active"
                                onClick={() => toggleFavorite(item)}
                            >
                                {t("favorites.remove")}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default FavoritesPage;
