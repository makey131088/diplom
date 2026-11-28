import React, { useState } from "react";
import './ProductCard.css';
import { useTranslation } from "react-i18next";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { Link } from "react-router-dom";


function ProductCard({ id, title, price, image, brand }) {
    const { t, i18n } = useTranslation();
    const { addToCart } = useCart();
    const { toggleFavorite, isFavorite } = useFavorites();
    const[isAdded, setIsAdded] = useState(false);
    const favorite = isFavorite(id);

    const lang = i18n.language?.startsWith("en") ? "en" : "ru";
    const displayTitle = typeof title === "object" ? title[lang] : title;

    const handleAddToCart = () => {
        addToCart({id, title, brand, price, image})
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1000)
    };

    const handleToggleFavorite = () => {
        toggleFavorite({ id, title, price, image, brand });
    };

    return (
        <div className="product-card">
            <div className="product-image-container">
                <button 
                    type="button" 
                    className={`favorite-btn ${favorite ? "active" : ""}`}
                    onClick={handleToggleFavorite}
                    title={favorite ? t("product.removeFromFavorites") : t("product.addToFavorites")}
                    aria-label={t("header.favoritesTitle")}>
                    <img src="/images/heart.png" alt="" className="favorite-icon" />
                </button>
                <Link to={`/product/${id}`}>
                    <img src={image} alt={displayTitle} className="product-image" />
                </Link>
            </div>
            <div className="product-info">
                {brand && <p className="product-brand">{brand}</p>}
                <Link to={`/product/${id}`} className="product-title-link">
                    <h3 className="product-title">{displayTitle}</h3>
                </Link>
                <p className="product-price">{price.toLocaleString('ru-RU')} ₽</p>
                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                    {isAdded ? t("product.added") : t("product.addToCart")}
                </button>
            </div>
        </div>
    );
}

export default ProductCard;