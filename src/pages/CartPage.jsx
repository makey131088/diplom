import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";

function CartPage() {
    const { t, i18n } = useTranslation();
    const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();
    const lang = i18n.language?.startsWith("en") ? "en" : "ru";

    return (
        <div className="cart-page">
            <h1 className="popular-products-title">{t("cart.title")}</h1>

            {cartItems.length === 0 ? (
                <div className="cart-container">
                    <p className="cart-empty-text">{t("cart.emptyTitle")}</p>
                    <p className="cart-empty-subtext">
                        {t("cart.emptySubtextBefore")}
                        <Link to="/catalog" className="cart-empty-link">{t("cart.emptyLink")}</Link>
                        {t("cart.emptySubtextAfter")}
                    </p>
                </div>
            ) : (
                <div className="cart-container cart-container-filled">
                    <div className="cart-items-list">
                        {cartItems.map((item) => {
                            const itemKey = item.cartItemId || item.id;
                            const isSnowboardSize = item.size && /^\d/.test(String(item.size));
                            const displayTitle = typeof item.title === "object" ? item.title[lang] : item.title;

                            return (
                                <div key={itemKey} className="cart-item">
                                    <img src={item.image} alt={displayTitle} className="cart-item-img" />
                                    
                                    <div className="cart-item-info">
                                        {item.brand && <p className="cart-item-brand">{item.brand}</p>}
                                        <h3 className="cart-item-title">{displayTitle}</h3>
                                        {item.size && (
                                            <p className="cart-item-size">
                                                {isSnowboardSize ? t("cart.length") : t("cart.size")}: <strong>{item.size}</strong>
                                            </p>
                                        )}
                                        <p className="cart-item-price">{item.price.toLocaleString("ru-RU")} ₽</p>
                                    </div>

                                    <div className="cart-quantity-controls">
                                        <button 
                                            className="cart-qty-btn" 
                                            onClick={() => updateQuantity(itemKey, -1)}
                                        >
                                            -
                                        </button>
                                        <span className="cart-qty-value">{item.quantity}</span>
                                        <button 
                                            className="cart-qty-btn" 
                                            onClick={() => updateQuantity(itemKey, 1)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div className="cart-item-total">
                                        {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                                    </div>

                                    <button 
                                        className="cart-remove-btn" 
                                        onClick={() => removeFromCart(itemKey)}
                                    >
                                        {t("cart.remove")}
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    <div className="cart-summary">
                        <h2 className="cart-total-price">
                            {t("cart.total")} <span>{totalPrice.toLocaleString("ru-RU")} ₽</span>
                        </h2>
                        <button 
                            className="add-to-cart-btn cart-checkout-btn" 
                            onClick={() => alert(t("cart.orderSuccess"))}
                        >
                            {t("cart.checkout")}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CartPage;
