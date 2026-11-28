import React from "react";
import Banner from "../components/Banner/Banner";
import { useTranslation } from "react-i18next";
import CategoryCard from "../components/CategoryCard/CategoryCard";
import ProductCard from "../components/ProductCard/ProductCard";
import { products } from "../data/products";


function HomePage() {
    const { t } = useTranslation();
    const popularIds = [1, 3, 11, 19];
    const popularProducts = products.filter ((item) => popularIds.includes(item.id));
    return (
        <>
            <Banner />
            <section className="catalog-preview">
                <div className="preview-grid">
            
                    <CategoryCard
                        title={t("home.snowboardsTitle")}
                        text={<>{t("home.snowboardsTextLine1")}<br />{t("home.snowboardsTextLine2")}</>}
                        className="card-snowboards"
                        to="/snowboards"
                    />
            
                    <CategoryCard
                        title={t("home.bindingsTitle")}
                        text={<>{t("home.bindingsTextLine1")}<br />{t("home.bindingsTextLine2")}</>}
                        className="card-bindings"
                        to="/bindings"
                    />
                </div>
            </section>
        
            <section className="popular-products">
                <h2 className="popular-products-title">{t("home.popularTitle")}</h2>
                <div className="products-grid">
                    {popularProducts.map((product) => (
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
            </section>
        </>
    );
}

export default HomePage;