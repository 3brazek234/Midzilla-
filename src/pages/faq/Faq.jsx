import React, { useState, useMemo, useContext, useEffect } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import FaqHeader from "../../components/pagesComponent/faq/FaqHeader/FaqHeader";
import FaqSidebar from "../../components/pagesComponent/faq/FaqSidebar/FaqSidebar";
import FaqList from "../../components/pagesComponent/faq/FaqList/FaqList";
import { faqTranslations } from "../../data/faqData";
import styles from "./faq.module.css";
import { apiCLient } from "../../lib/api-client";
import { FAQ_API } from "../../utils/constants";

const Faq = () => {
  const { language } = useContext(LanguageContext);
  const [activeCategory, setActiveCategory] = useState("All");
  const isRTL = language === "ar";
  const [categories, setCategories] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);










  











  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiCLient.get(FAQ_API);

        if (response.data && response.data.success && response.data.data) {
          const { categories: apiCategories } = response.data.data;

          // Ensure apiCategories is an array
          if (Array.isArray(apiCategories)) {
            setCategories(apiCategories);

            // Flatten all FAQs from all categories
            const allFaqs = apiCategories.flatMap((category) => {
              // Ensure category.faqs is an array
              if (Array.isArray(category.faqs)) {
                return category.faqs.map((faq) => ({
                  ...faq,
                  category: category.name,
                  categoryId: category.id,
                }));
              }
              return [];
            });
            setFaqs(allFaqs);
            console.log("Processed FAQs:", allFaqs);
          } else {
            console.error(
              "API Categories is not an array:",
              typeof apiCategories,
              apiCategories
            );
            setError(
              `Invalid categories data received from API. Expected array, got: ${typeof apiCategories}`
            );
          }
        } else {
          console.error("Invalid response structure:", response.data);
          setError(
            "No valid data received from API - check console for details"
          );
        }
      } catch (error) {
        console.error("Error fetching FAQs:", error);
        console.error("Error details:", {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status,
        });
        setError(
          `API Error: ${error.message}${
            error.response?.status ? ` (Status: ${error.response.status})` : ""
          }`
        );
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  const t = faqTranslations[language] || faqTranslations.en;

  // Create categories list for sidebar (including "All")
  const sidebarCategories = useMemo(() => {
    const allCategory = {
      name: "All",
      title: t.allCategories || "جميع الفئات",
    };

    // Ensure categories is an array before mapping
    if (!Array.isArray(categories)) {
      return [allCategory];
    }

    const apiCategories = categories.map((cat) => ({
      name: cat.name,
      title: cat.title || cat.name,
    }));
    return [allCategory, ...apiCategories];
  }, [categories, t]);

  const filteredFaqs = useMemo(() => {
    // Ensure faqs is an array before filtering
    if (!Array.isArray(faqs)) {
      return [];
    }

    if (activeCategory === "All") {
      return faqs;
    }
    return faqs.filter((faq) => faq.category === activeCategory);
  }, [activeCategory, faqs]);

  if (loading) {
    return (
      <div className={`${styles.faqPage} ${isRTL ? styles.rtl : ""}`}>
        <FaqHeader />
        <div className={`${styles.mainContent} container`}>
          <div className={styles.loadingContainer}>
            <p>جاري تحميل الأسئلة الشائعة...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${styles.faqPage} ${isRTL ? styles.rtl : ""}`}>
        <FaqHeader />
        <div className={`${styles.mainContent} container`}>
          <div className={styles.errorContainer}>
            <p>خطأ: {error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.faqPage} ${isRTL ? styles.rtl : ""}`}>
      <FaqHeader />
      <div className={`${styles.mainContent} container`}>
        <aside className={styles.sidebarWrapper}>
          <FaqSidebar
            categories={sidebarCategories}
            activeCategory={activeCategory}
            onCategoryClick={setActiveCategory}
          />
        </aside>
        <main className={styles.faqListWrapper}>
          {filteredFaqs.length > 0 ? (
            <FaqList faqs={filteredFaqs} />
          ) : (
            <div className={styles.noResults}>
              <p>{t.noResults}</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default React.memo(Faq);
