import styles from "./LangToggle.module.css";
import { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";

export default function LangToggle() {
  const { language, changeLanguage } = useContext(LanguageContext);

  const handleToggle = () => {
    changeLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <button
      onClick={handleToggle}
      className={styles.langToggle}
      aria-label={`Switch to ${language === "en" ? "Arabic" : "English"}`}
      title={`Switch to ${language === "en" ? "Arabic" : "English"}`}
    >
      {language === "en" ? "EN" : "ع"}
    </button>
  );
}
