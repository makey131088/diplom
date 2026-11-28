import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./AuthPage.css";

function LoginPage() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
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
        if (!formData.email.trim() || !formData.password.trim()) {
            setError(t("auth.errorEmpty"));
            return;
        }
        
        if (formData.password.length < 6) {
            setError(t("auth.errorPasswordLength"));
            return;
        }

        const payload = {
            email: formData.email.trim().toLowerCase(),
            password: formData.password
        };

        console.log("Данные для входа (готово к отправке на сервер):", payload);
        setSuccessMessage(t("auth.loginSuccess"));
    };

    return (
        <div className="auth-page">
            <h1 className="popular-products-title">{t("auth.loginTitle")}</h1>
            <div className="auth-card">
                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    {error && <p className="auth-error">{error}</p>}
                    {successMessage && <p className="auth-success">{successMessage}</p>}

                    <div className="auth-field">
                        <label htmlFor="login-email" className="auth-label">{t("auth.emailLabel")}</label>
                        <input
                            id="login-email"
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
                        <label htmlFor="login-password" className="auth-label">{t("auth.passwordLabel")}</label>
                        <input
                            id="login-password"
                            type="password"
                            name="password"
                            className="auth-input"
                            placeholder={t("auth.passwordPlaceholder")}
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                        />
                    </div>

                    <button type="submit" className="auth-submit-btn">
                        {t("auth.loginSubmit")}
                    </button>
                </form>

                <p className="auth-switch-text">
                    {t("auth.noAccount")}{" "}
                    <Link to="/register" className="auth-switch-link">
                        {t("auth.registerLink")}
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default LoginPage;
