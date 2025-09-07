import React, { useMemo } from "react";
import { useLanguage } from "../../../../context/LanguageContext";
import { useTheme } from "../../../../context/ThemeContext";

import styles from "./StarsSystem.module.css";

const StarIcon = React.memo(({ filled, color }) => (
  <span
    className={`${styles.starIcon} ${filled ? styles.filled : styles.empty}`}
    style={filled ? { color } : {}}
  >
    {filled ? "★" : "☆"}
  </span>
));

const StarsDisplay = React.memo(({ count, color }) => {
  const stars = useMemo(() => {
    const starArray = [];
    for (let i = 0; i < 5; i++) {
      starArray.push(<StarIcon key={i} filled={i < count} color={color} />);
    }
    return starArray;
  }, [count, color]);

  return <div className={styles.starsDisplay}>{stars}</div>;
});

const LevelCard = React.memo(({ level, language }) => (
  <div className={styles.levelCard} style={{ borderTopColor: level.color }}>
    <div className={styles.cardHeader}>
      <StarsDisplay count={level.stars_required} color={level.color} />
      <h4 className={styles.cardTitle} style={{ color: level.color }}>
        {level.name[language]}
      </h4>
    </div>
    <div className={styles.cardContent}>
      <div className={styles.infoItem}>
        <span className={styles.infoLabel}>
          {language === "en" ? "Benefits:" : "المزايا:"}
        </span>
        <span className={styles.infoValue}>{level.benefits[language]}</span>
      </div>
      <div className={styles.infoItem}>
        <span className={styles.infoLabel}>
          {language === "en" ? "Discount:" : "الخصم:"}
        </span>
        <span className={`${styles.infoValue} ${styles.benefitText}`}>
          {level.discount_text[language]}
        </span>
      </div>
    </div>
  </div>
));

const StarsSystem = React.memo(() => {
  const { language, isRTL } = useLanguage();
  const { isDarkMode } = useTheme();

  // Dummy data for the stars system
  const data = {
    title: {
      en: "Stars Loyalty System",
      ar: "نظام الولاء بالنجوم",
    },
    subtitle: {
      en: "Earn stars and unlock exclusive benefits!",
      ar: "اكسب النجوم واحصل على مزايا حصرية!",
    },
    description: {
      en: "The more you shop, the more stars you earn. Each level brings you new discounts and rewards.",
      ar: "كلما تسوقت أكثر، حصلت على المزيد من النجوم. كل مستوى يمنحك خصومات ومكافآت جديدة.",
    },
    levels: [
      {
        id: 1,
        name: { en: "Bronze", ar: "برونزي" },
        stars_required: 1,
        color: "#cd7f32",
        benefits: {
          en: "Welcome bonus, basic support",
          ar: "مكافأة ترحيبية، دعم أساسي",
        },
        discount_text: { en: "2% off", ar: "خصم 2%" },
      },
      {
        id: 2,
        name: { en: "Silver", ar: "فضي" },
        stars_required: 2,
        color: "#c0c0c0",
        benefits: {
          en: "Priority support, special offers",
          ar: "دعم أولوية، عروض خاصة",
        },
        discount_text: { en: "4% off", ar: "خصم 4%" },
      },
      {
        id: 3,
        name: { en: "Gold", ar: "ذهبي" },
        stars_required: 3,
        color: "#ffd700",
        benefits: {
          en: "Exclusive deals, free shipping",
          ar: "عروض حصرية، شحن مجاني",
        },
        discount_text: { en: "6% off", ar: "خصم 6%" },
      },
      {
        id: 4,
        name: { en: "Platinum", ar: "بلاتينيوم" },
        stars_required: 4,
        color: "#e5e4e2",
        benefits: {
          en: "VIP support, birthday gift",
          ar: "دعم VIP، هدية عيد ميلاد",
        },
        discount_text: { en: "8% off", ar: "خصم 8%" },
      },
      {
        id: 5,
        name: { en: "Diamond", ar: "ماسي" },
        stars_required: 5,
        color: "#b9f2ff",
        benefits: {
          en: "Personal manager, best rates",
          ar: "مدير شخصي، أفضل الأسعار",
        },
        discount_text: { en: "10% off", ar: "خصم 10%" },
      },
    ],
  };

  const containerClasses = `${styles.starsSystem} ${
    isRTL ? styles.rtl : styles.ltr
  } ${isDarkMode ? styles.dark : styles.light}`;



  return (
    <section className={containerClasses}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>
            <span>⭐</span>
            <span>{data.title[language]}</span>
          </div>
          <h2 className={styles.title}>{data.title[language]}</h2>
        </div>

        <div className={styles.introduction}>
          <h3 className={styles.sectionTitle}>{data.subtitle[language]}</h3>
          <p className={styles.description}>{data.description[language]}</p>
        </div>

        <div className={styles.tableContainer}>
          <div className={styles.tableHeader}>
            <div className={styles.headerCell}>
              {language === "en" ? "Level" : "المستوى"}
            </div>
            <div className={styles.headerCell}>
              {language === "en" ? "Title" : "اللقب"}
            </div>
            <div className={styles.headerCell}>
              {language === "en" ? "Benefits" : "المزايا"}
            </div>
            <div className={styles.headerCell}>
              {language === "en" ? "Discount" : "الخصم"}
            </div>
          </div>

          <div className={styles.tableBody}>
            {data.levels.map((level) => (
              <div key={level.id} className={styles.tableRow}>
                <div className={styles.tableCell}>
                  <StarsDisplay
                    count={level.stars_required}
                    color={level.color}
                  />
                </div>
                <div className={styles.tableCell}>
                  <span
                    className={styles.levelTitle}
                    style={{ color: level.color }}
                  >
                    {level.name[language]}
                  </span>
                </div>
                <div className={styles.tableCell}>
                  <span className={styles.levelDesc}>
                    {level.benefits[language]}
                  </span>
                </div>
                <div className={styles.tableCell}>
                  <span className={styles.levelBenefit}>
                    {level.discount_text[language]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.levelCards}>
          {data.levels.map((level) => (
            <LevelCard key={level.id} level={level} language={language} />
          ))}
        </div>
      </div>
    </section>
  );
});

StarsSystem.displayName = "StarsSystem";

export default StarsSystem;
