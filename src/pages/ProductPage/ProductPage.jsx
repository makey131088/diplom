import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import "./ProductPage.css";

function ProductPage() {
    const { id } = useParams();
    const { t, i18n } = useTranslation();

    const product = products.find((item) => String(item.id) === id);

    const { addToCart } = useCart();
    const { toggleFavorite, isFavorite } = useFavorites();
    const [isAdded, setIsAdded] = useState(false);
    const [selectedSize, setSelectedSize] = useState("");

    useEffect(() => {
        if (product?.sizes && product.sizes.length > 0) {
            setSelectedSize(product.sizes[0]);
        } else {
            setSelectedSize("");
        }
    }, [product]);

    if (!product) {
        return (
            <div className="product-page">
                <h2>{t("product.notFound")}</h2>
                <Link to="/catalog">{t("product.backToCatalog")}</Link>
            </div>
        );
    }

    const lang = i18n.language?.startsWith("en") ? "en" : "ru";
    const displayTitle = typeof product.title === "object" ? product.title[lang] : product.title;
    const displayDescription = typeof product.description === "object" ? product.description[lang] : product.description;
    const displaySpecs = product.specs && !Array.isArray(product.specs) ? product.specs[lang] : product.specs;

    const favorite = isFavorite(product.id);

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            title: product.title,
            brand: product.brand,
            price: product.price,
            image: product.image,
            size: selectedSize
        });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1000);
    };

    const handleToggleFavorite = () => {
        toggleFavorite({
            id: product.id,
            title: product.title,
            brand: product.brand,
            price: product.price,
            image: product.image
        });
    };

    const categoryName = product.category === "snowboards" ? t("product.snowboards") : t("product.bindings");
    const categoryLink = product.category === "snowboards" ? "/snowboards" : "/bindings";

    return (
        <div className="product-page">
            <div className="product-breadcrumbs">
                <Link to="/catalog">{t("product.catalog")}</Link> /{" "}
                <Link to={categoryLink}>{categoryName}</Link>
            </div>

            <div className="product-details">
                <div className="product-details-image">
                    <img src={product.image} alt={displayTitle} />
                </div>

                <div className="product-details-info">
                    <p className="product-brand">{product.brand}</p>
                    <h1 className="product-title">{displayTitle}</h1>
                    <p className="product-price">
                        {product.price.toLocaleString("ru-RU")} ₽
                    </p>

                    <div className="product-meta">
                        <p><strong>{t("product.category")}:</strong> {categoryName}</p>
                        <p><strong>{t("product.brand")}:</strong> {product.brand}</p>
                        <p><strong>{t("product.sku")}:</strong> #{product.id}</p>
                    </div>

                    {product.sizes && product.sizes.length > 0 && (
                        <div className="product-sizes">
                            <p className="product-sizes-label">
                                {product.category === "snowboards" ? t("product.lengthCm") : t("product.size")}: <span>{selectedSize}</span>
                            </p>
                            <div className="product-sizes-grid">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        className={`product-size-btn ${selectedSize === size ? "active" : ""}`}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="product-actions">
                        <button
                            type="button"
                            className="add-to-cart-btn"
                            onClick={handleAddToCart}
                        >
                            {isAdded ? t("product.added") : t("product.addToCart")}
                        </button>

                        <button
                            type="button"
                            className={`product-favorite-text-btn ${favorite ? "active" : ""}`}
                            onClick={handleToggleFavorite}
                        >
                            {favorite ? t("product.inFavorites") : t("product.toFavorites")}
                        </button>
                    </div>
                </div>
            </div>
            
            {(displayDescription || displaySpecs) && (
                <div className="product-extra">
                    {displayDescription && (
                        <div className="product-section">
                            <h2 className="product-section-title">{t("product.about")}</h2>
                            <p className="product-description-text">{displayDescription}</p>
                        </div>
                    )}

                    {displaySpecs && displaySpecs.length > 0 && (
                        <div className="product-section">
                            <h2 className="product-section-title">{t("product.specs")}</h2>
                            <div className="product-specs-list">
                                {displaySpecs.map((spec, index) => (
                                    <div key={index} className="product-spec-row">
                                        <span className="product-spec-label">{spec.label}</span>
                                        <span className="product-spec-value">{spec.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}        
        </div>
    );
}

export default ProductPage;
