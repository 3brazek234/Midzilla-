import styles from "./LoginModal.module.css";
import { useModal } from "@/context/ModalContext";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
export default function LoginModal() {
  const { modal, closeModal } = useModal();
  const { t } = useContext(LanguageContext);
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { openModal } = useModal();
  const isVisible = modal === "login";
  const { isRTL } = useLanguage();
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(""); // Clear error when user types
  };
  const switchToLogin = () => {
    closeModal();
   openModal("register");

  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(t.nav.invalidEmail || "Please enter a valid email address");
      return;
    }

    // Validate password length
    if (formData.password.length < 8) {
      setError(
        t.nav.passwordTooShort || "Password must be at least 8 characters long"
      );
      return;
    }

    try {
      const result = await login(formData);
      if (result.success) {
        closeModal();
        setFormData({ email: "", password: "" });
        setError("");
      } else {
        setError(result.error || t.nav.loginFailed || "Login failed");
      }
    } catch (err) {
      setError(t.nav.loginError || "An error occurred. Please try again.");
    }
  };


  return (
    <AnimatePresence>
      {isVisible && (
        <div className={`${styles.overlay} center`} onClick={closeModal}>
          <div
            className={`${styles.modal} column`}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeButton} onClick={closeModal}>
              &times;
            </button>
            <h2>{t.nav.login}</h2>
            <form className={`${styles.form} column`} onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder={t.nav.email}
                value={formData.email}
                onChange={handleInputChange}
                disabled={isLoading}
              />
              <input
                type="password"
                name="password"
                placeholder={t.nav.password}
                value={formData.password}
                onChange={handleInputChange}
                disabled={isLoading}
              />
              {error && <div className={styles.error}>{error}</div>}
              <button
                type="submit"
                className={styles.submitButton}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className={styles.spinner}></div>
                    {t.nav.loggingIn || "Logging in..."}
                  </>
                ) : (
                  t.nav.login
                )}
              </button>
              
              
            </form>
              <p className={styles.switchText}>
                            {isRTL ? " ليس لديك حساب تسجيل " : "Don't  have an account Register?"}{" "}
                            <button className={styles.switchButton} onClick={switchToLogin}>
                         { isRTL ? "انشاء حساب " :   Register}
                            </button>
                          </p>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
