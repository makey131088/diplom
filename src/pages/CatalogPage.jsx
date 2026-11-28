import React from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/ProductCard/ProductCard";
import { products } from "../data/products";

function CatalogPage() {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const rawQuery = searchParams.get("search") || "";
    const searchQuery = rawQuery.toLowerCase().trim();

    const filteredProducts = products.filter((product) => {
        const titleMatch = typeof product.title === "object"
            ? product.title.ru.toLowerCase().includes(searchQuery) || product.title.en.toLowerCase().includes(searchQuery)
            : product.title.toLowerCase().includes(searchQuery);
        const brandMatch = product.brand.toLowerCase().includes(searchQuery);
        return titleMatch || brandMatch;
    });

    return (
        <div className="catalog-page">
            <h1 className="popular-products-title">
                {searchQuery ? t("catalog.searchResults", { query: rawQuery }) : t("catalog.title")}
            </h1>

            {filteredProducts.length > 0 ? (
                <div className="products-grid">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            brand={product.brand}
                            title={product.title}
                            price={product.price}
                            image={product.image}
                        />
                    ))}
                </div>
            ) : (
                <p>{t("catalog.nothingFound")}</p>
            )}
        </div>
    );
}

export default CatalogPage;
