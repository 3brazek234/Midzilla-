import React, { useContext } from "react";
import { LanguageContext } from "../../../../context/LanguageContext";
import { faqTranslations } from "../../../../data/faqData";
import styles from "./FaqSidebar.module.css";

const FaqSidebar = ({ categories, activeCategory, onCategoryClick }) => {
  const { language } = useContext(LanguageContext);
  const isRTL = language === "ar";
  const t = faqTranslations[language] || faqTranslations.en;

  return (
    <div className={`${styles.sidebar} ${isRTL ? styles.rtl : ""}`}>
      <h3 className={styles.title}>{t.categories}</h3>
      <ul className={styles.categoryList}>
        {categories.map((category, index) => (
          <li
            key={category.name || index}
            className={`${styles.categoryItem} ${
              activeCategory === category.name ? styles.active : ""
            }`}
            onClick={() => onCategoryClick(category.name)}
          >
            {category.title || category.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default React.memo(FaqSidebar);
