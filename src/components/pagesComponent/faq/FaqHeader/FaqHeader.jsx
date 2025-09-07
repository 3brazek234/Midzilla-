import React, { useContext } from 'react';
import { LanguageContext } from '../../../../context/LanguageContext';
import { faqTranslations } from '../../../../data/faqData';
import styles from './FaqHeader.module.css';

const FaqHeader = () => {
  const { language } = useContext(LanguageContext);
  const isRTL = language === 'ar';
  const t = faqTranslations[language] || faqTranslations.en;

  return (
    <div className={`${styles.faqHeader} ${isRTL ? styles.rtl : ''}`}>
      <div className="container">
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.subtitle}>
          {t.subtitle}
        </p>
      </div>
    </div>
  );
};

export default React.memo(FaqHeader);
