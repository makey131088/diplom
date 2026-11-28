import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./AuthPage.css";

function RegisterPage() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccessMessage("");

        if (!formData.name.trim() || !formData.email.trim() || !formData.password || !formData.confirmPassword) {
            setError(t("auth.errorEmpty"));
            return;
        }

        if (!formData.email.includes("@") || !formData.email.includes(".")) {
            setError(t("auth.errorEmail"));
            return;
        }

        if (formData.password.length < 6) {
            setError(t("auth.errorPasswordLength"));
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError(t("auth.errorPasswordMatch"));
            return;
        }

        const payload = {
            name: formData.name.trim(),
            email: formData.email.trim().toLowerCase(),
            password: formData.password
        };

        console.log("Данные для регистрации (готово к отправке в PostgreSQL):", payload);
        setSuccessMessage(t("auth.registerSuccess"));
    };

    return (
        <div className="auth-page">
            <h1 className="popular-products-title">{t("auth.registerTitle")}</h1>
            <div className="auth-card">
                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    {error && <p className="auth-error">{error}</p>}
                    {successMessage && <p className="auth-success">{successMessage}</p>}

                    <div className="auth-field">
                        <label htmlFor="reg-name" className="auth-label">{t("auth.nameLabel")}</label>
                        <input
                            id="reg-name"
                            type="text"
                            name="name"
                            className="auth-input"
                            placeholder={t("auth.namePlaceholder")}
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="reg-email" className="auth-label">{t("auth.emailLabel")}</label>
                        <input
                            id="reg-email"
                            type="email"
                            name="email"
                            className="auth-input"
                            placeholder={t("auth.emailPlaceholder")}
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="reg-password" className="auth-label">{t("auth.passwordLabel")}</label>
                        <input
                            id="reg-password"
                            type="password"
                            name="password"
                            className="auth-input"
                            placeholder={t("auth.passwordPlaceholder")}
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="new-password"
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="reg-confirm" className="auth-label">{t("auth.confirmPasswordLabel")}</label>
                        <input
                            id="reg-confirm"
                            type="password"
                            name="confirmPassword"
                            className="auth-input"
                            placeholder={t("auth.confirmPasswordPlaceholder")}
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                        />
                    </div>

                    <button type="submit" className="auth-submit-btn">
                        {t("auth.registerSubmit")}
                    </button>
                </form>

                <p className="auth-switch-text">
                    {t("auth.hasAccount")}{" "}
                    <Link to="/login" className="auth-switch-link">
                        {t("auth.loginLink")}
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default RegisterPage;
