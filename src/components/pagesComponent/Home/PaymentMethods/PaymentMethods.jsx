import { useContext, useEffect, useState } from "react";
import React from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { apiCLient } from "@/lib/api-client";
import { PAYMENT_API } from "@/utils/constants";
import styles from "./PaymentMethods.module.css";
import { FaMoneyCheckAlt } from "react-icons/fa";

const PaymentMethods = () => {
  const { language } = useContext(LanguageContext);
  const isRTL = language === "ar";
  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPaymentData = async () => {
      try {
        const response = await apiCLient.get(PAYMENT_API);
        setPaymentData(response.data.data);
      } catch (error) {
        console.error("Error fetching payment methods:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentData();
  }, []);

  if (loading || !paymentData || !paymentData.is_visible_on_homepage) {
    return null;
  }

  const { settings, payment_methods } = paymentData;

  return (
    <section className={`${styles.paymentSection} ${isRTL ? styles.rtl : ""}`}>
      <div className="container">
        <header className={`${styles.sectionHeader} center column`}>
          <h2 className={styles.sectionTitle}>
            {language === "ar" ? settings.title.ar : settings.title.en}
          </h2>
          <p className={styles.sectionDescription}>
            {language === "ar"
              ? settings.description.ar
              : settings.description.en}
          </p>
        </header>

        <div className={styles.paymentContainer}>
          <div className={`${styles.containerHeader} center`}>
            <h3 className={styles.containerTitle}>
              {language === "ar"
                ? "وسائل الدفع المدعومة"
                : "Supported Payment Methods"}
            </h3>
            <FaMoneyCheckAlt className={styles.headerIcon} />
          </div>

          <div className={styles.methodsGrid}>
            {payment_methods.map((method) => (
              <article
                key={method.id}
                className={styles.methodCard}
                style={{ "--method-color": "#3b82f6" }}
              >
                <div className={styles.cardIconWrapper}>
                  <img
                    src={method.icon}
                    alt={language === "ar" ? method.name.ar : method.name.en}
                    className={styles.cardIcon}
                  />
                </div>
                <div className={styles.cardContent}>
                  <h4 className={styles.cardTitle}>
                    {language === "ar" ? method.name.ar : method.name.en}
                  </h4>
                  <p className={styles.cardDescription}>
                    {language === "ar"
                      ? method.description.ar
                      : method.description.en}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(PaymentMethods);
