import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";

function Header() {
    const { totalCount } = useCart();
    const { theme, toggleTheme } = useTheme();
    const { t, i18n } = useTranslation();
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const currentLang = i18n.language?.startsWith("en") ? "en" : "ru";

    const toggleLanguage = () => {
        i18n.changeLanguage(currentLang === "ru" ? "en" : "ru");
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();

        if (trimmed) {
            navigate(`/catalog?search=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/catalog");
        }
    };

    return (
        <header className="header-container">
            <Link to='/' className="header-logo">
                <img src="/images/logo.png" alt="Логотип" width={160} height={160}/>
            </Link>
            <ul className="header-right">
                <li>
                    <search>
                        <form role="search" className="search-form" onSubmit={handleSearch}>
                            <label htmlFor="board-search" className="visually-hidden"></label>
                            <input
                                className="search-form-input"
                                type="search"
                                id="board-search"
                                name="q"
                                placeholder={t("header.searchPlaceholder")}
                                autoComplete="off"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button type="submit" aria-label={t("header.searchAria")} className="header-button">
                                <img src="/images/search.png" alt="Поиск" width={40} height={40}/>
                            </button>
                        </form>
                    </search>
                </li>
                <li>
                    <button type="button" onClick={toggleLanguage} className="header-button lang-btn" title={t("header.switchLang")}>
                        {currentLang === "ru" ? "RU" : "EN"}
                    </button>
                </li>
                <li>
                    <button 
                        type="button"
                        onClick={toggleTheme}
                        className="header-button theme-btn"
                        title={theme === 'dark' ? t("header.themeToLight") : t("header.themeToDark")}
                        aria-label="Переключить тему"
                        >
                            <img
                                src={theme === 'dark' ? '/images/sun.png' : '/images/moon.png'}
                                alt=""
                                aria-hidden="true"
                                width={40}
                                height={40}
                            />
                    </button>
                </li>
                <li>
                    <Link to='/favorites' className="header-button" title={t("header.favoritesTitle")}>
                        <img src="/images/izbranoe.png" alt="" aria-hidden="true" width={40} height={40}/>
                    </Link>
                </li>
                <li>
                    <Link to='/login' className="header-button" title={t("header.loginTitle")}>
                        <img src="/images/inter.png" alt="" aria-hidden="true" width={40} height={40}/>
                    </Link>
                </li>
                <li>
                    <Link to='/cart' className="header-button header-cart-link" title={t("header.cartTitle")}>
                        <img src="/images/card.png" alt="" aria-hidden="true" width={50} height={50}/>
                        { totalCount > 0 && (
                            <span className="cart-badge">{totalCount}</span>
                        )}
                    </Link>
                </li>
            </ul>
        </header>
    )
}

export default Header;
