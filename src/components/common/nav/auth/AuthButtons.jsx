import styles from "./AuthButtons.module.css";
import { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { useAuth } from "@/context/AuthContext";
import UserIcons from "./UserIcons";

export default function AuthButtons() {
  const { t } = useContext(LanguageContext);
  const { openModal } = useModal();
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className={`${styles.authButtons} row`}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
        </div>
      </div>
    );
  }

  // Show user icons if authenticated, otherwise show auth buttons
  if (isAuthenticated) {
    return <UserIcons />;
  }

  return (
    <div className={`${styles.authButtons} row`}>
      <button className={styles.signup} onClick={() => openModal("register")}>
        {t.nav.signup}
      </button>
    </div>
  );
}
