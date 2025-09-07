import React, { useContext } from "react";
import { LanguageContext } from "../../../../context/LanguageContext";
import styles from "./AccordionItem.module.css";

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  const { language } = useContext(LanguageContext);
  const isRTL = language === 'ar';

  return (
    <div className={`${styles.accordionItem} ${isOpen ? styles.open : ""} ${isRTL ? styles.rtl : ""}`}>
      <button className={styles.accordionHeader} onClick={onClick}>
        <span className={styles.question}>{question}</span>
        <span className={styles.icon}>{isOpen ? "−" : "+"}</span>
      </button>
      <div className={styles.accordionContent}>
        <p className={styles.answer}>{answer}</p>
      </div>
    </div>
  );
};

export default React.memo(AccordionItem);
