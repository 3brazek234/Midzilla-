import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ProductsCategory.module.css";
// import { useProdectCategory } from "../../../../hooks/useProdectCategory";
import { FaGamepad, FaDragon, FaCrown, FaPuzzlePiece, FaFootballBall, FaGhost, FaRocket, FaChessKnight } from "react-icons/fa";
import category1 from "../../../../assets/hero/photo-1505740420928-5e560c06d30e.jpg";
import category2 from "../../../../assets/hero/genshin_impact_banner.jpg";
import category3 from "../../../../assets/hero/Wuthering_waves_new_banner_green.jpg";
import category4 from "../../../../assets/hero/Wild_Rift_green_banner.jpg";
import category5 from "../../../../assets/hero/bg1.avif";
const categories = [
  {
    id: 1,
    title: {
      ar: "ألعاب الأكشن",
      en: "Action Games",
    },
    description: {
      ar: "استعد للمغامرة والإثارة في ألعاب الأكشن.",
      en: "Get ready for adventure and excitement in action games.",
    },
    icon: <FaGamepad />,
    img: category1,
    show: true,
  },
  {
    id: 2,
    title: {
      ar: "ألعاب تقمص الأدوار",
      en: "RPG Games",
    },
    description: {
      ar: "عش تجربة العوالم الخيالية وقم بتطوير شخصيتك.",
      en: "Experience fantasy worlds and develop your character.",
    },
    icon: <FaDragon />,
    img: category2,
    show: true,
  },
  {
    id: 3,
    title: {
      ar: "ألعاب الرياضة",
      en: "Sports Games",
    },
    description: {
      ar: "تنافس في أشهر الألعاب الرياضية مع أصدقائك.",
      en: "Compete in popular sports games with your friends.",
    },
    icon: <FaFootballBall />,
    img: category3,
    show: true,
  },
  {
    id: 4,
    title: {
      ar: "ألعاب الألغاز",
      en: "Puzzle Games",
    },
    description: {
      ar: "اختبر ذكاءك مع مجموعة متنوعة من الألغاز.",
      en: "Test your intelligence with a variety of puzzles.",
    },
    icon: <FaPuzzlePiece />,
    img: category4,
    show: true,
  },
  {
    id: 5,
    title: {
      ar: "ألعاب الرعب",
      en: "Horror Games",
    },
    description: {
      ar: "استعد لتجربة مرعبة ومليئة بالتشويق.",
      en: "Get ready for a scary and thrilling experience.",
    },
    icon: <FaGhost />,
    img: category5,
    show: true,
  },
  {
    id: 6,
    title: {
      ar: "ألعاب الاستراتيجية",
      en: "Strategy Games",
    },
    description: {
      ar: "خطط وحقق النصر في معارك استراتيجية.",
      en: "Plan and achieve victory in strategic battles.",
    },
    icon: <FaChessKnight />,
    img: category1,
    show: true,
  },
  {
    id: 7,
    title: {
      ar: "ألعاب السباق",
      en: "Racing Games",
    },
    description: {
      ar: "انطلق بأقصى سرعة وتحدى الجميع.",
      en: "Race at top speed and challenge everyone.",
    },
    icon: <FaRocket />,
    img: category2,
    show: true,
  },
  {
    id: 8,
    title: {
      ar: "ألعاب العائلة",
      en: "Family Games",
    },
    description: {
      ar: "استمتع بألعاب ممتعة لجميع أفراد العائلة.",
      en: "Enjoy fun games for the whole family.",
    },
    icon: <FaCrown />,
    img: category3,
    show: true,
  },
];

export default function ProductsCategory() {
  const { isDarkMode } = useTheme();
  const { language, isRTL } = useLanguage();
  // const { categories, loading, error } = useProdectCategory();

  return (
    <div
      className={`${styles.productsCategory} ${
        isDarkMode ? styles.dark : styles.light
      }`}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>
          {language === "ar" ? "فئات المنتجات" : "Product Categories"}
        </h2>
        <p className={styles.subtitle}>
          {language === "ar"
            ? "اكتشف جميع فئات منتجات الألعاب المتاحة لدينا"
            : "Discover all our available gaming product categories"}
        </p>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          reverseDirection: isRTL,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 25,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1280: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }}
        modules={[Pagination, Autoplay]}
        className={`${styles.swiper} ${isRTL ? styles.rtl : styles.ltr}`}
        key={language}
      >
        {categories?.map(
          (category, index) =>
            category.show && (
              <SwiperSlide key={index}>
                <div className={styles.categoryCard}>
                  <div className={styles.cardBackground}>
                    <div className={styles.overlay}></div>
                  </div>

                  <div className={styles.imageContainer}>
                    <img
                      src={category.img}
                      alt="category"
                      className={styles.categoryImage}
                    />
                  </div>

                  <div className={styles.categoryContent}>
                    <div className={styles.iconContainer}>
                      <span className={styles.categoryIcon}>
                        {category.icon}
                      </span>
                    </div>

                    <h3 className={styles.categoryName}>
                      {language === "ar"
                        ? category.title.ar
                        : category.title.en}
                    </h3>

                    <p className={styles.categoryDescription}>
                      {language === "ar"
                        ? category.description.ar
                        : category.description.en}
                    </p>

                    {/* <div className={styles.productCount}>
            <span className={styles.countNumber}>
              {category.productCount}
            </span>
            <span className={styles.countLabel}>
              {language === "ar" ? "منتج" : "Products"}
            </span>
          </div> */}

                    <button className={styles.exploreBtn}>
                      {language === "ar" ? "استكشف الآن" : "Explore Now"}
                      <span className={styles.arrow}>{isRTL ? "←" : "→"}</span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            )
        )}
      </Swiper>
    </div>
  );
}
