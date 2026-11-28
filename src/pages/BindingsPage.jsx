import React from "react";
import { useTranslation } from "react-i18next";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard/ProductCard";

function BindingsPage() {
    const { t } = useTranslation();
    const bindings = products.filter((item) => item.category === "bindings");

    return (
        <div className="catalog-page">
            <h1 className="popular-products-title">{t("catalog.bindingsPageTitle")}</h1>
            <div className="products-grid">
                {bindings.map((product) => (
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
        </div>
    );
}

export default BindingsPage;
