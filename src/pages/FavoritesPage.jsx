import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function FavoritesPage() {
    const { favoriteItems, toggleFavorite } = useFavorites();

    if (favoriteItems.length === 0) {
        return (
            <div className="favorites-page">
                <h1 className="popular-products-title">Избранные товары</h1>
                <div className="cart-container">
                    <p className="cart-empty-text">Список избранного пуст</p>
                    <p className="cart-empty-subtext">
                        Добавляйте товары в избранное, чтобы не потерять их.
                    </p>
                    <Link to="/catalog" className="add-to-cart-btn">
                        Перейти в каталог
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="favorites-page">
            <h1 className="popular-products-title">
                Избранные товары ({favoriteItems.length})
            </h1>

            <div className="favorites-grid">
                {favoriteItems.map((item) => (
                    <div key={item.id} className="favorite-card">
                        <Link to={`/product/${item.id}`} className="favorite-card-link">
                            <img src={item.image} alt={item.title} />
                            <p className="product-brand">{item.brand}</p>
                            <h3 className="product-title">{item.title}</h3>
                            <p className="product-price">
                                {item.price.toLocaleString("ru-RU")} ₽
                            </p>
                        </Link>

                        <button
                            type="button"
                            className="product-favorite-text-btn active"
                            onClick={() => toggleFavorite(item)}
                        >
                            Удалить из избранного
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FavoritesPage;
