import React, { useContext } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { LanguageContext } from "../../../../context/LanguageContext";
import { FaStar } from "react-icons/fa";


// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import styles from "./CustomersReview.module.css";

const translations = {
  mainTitle: {
    en: "What Our Customers Say",
    ar: "ماذا يقول عملاؤنا",
  },
  subtitle: {
    en: "Real experiences from our valued customers",
    ar: "تجارب حقيقية من عملائنا الكرام",
  },
  verifiedPurchase: {
    en: "Verified Purchase",
    ar: "شراء موثق",
  },
  purchased: {
    en: "Service Used",
    ar: "الخدمة المستخدمة",
  },
};

// Memoize star rendering component
const StarRating = React.memo(({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <FaStar
        key={i}
        className={
          i <= Math.round(rating) ? styles.starFilled : styles.starEmpty
        }
      />
    );
  }
  return <div className={styles.stars}>{stars}</div>;
});

StarRating.displayName = "StarRating";

const CustomersReview = () => {
  const { language } = useContext(LanguageContext);
  const isRTL = language === "ar";

  // Dummy customer reviews data
  const data = {
    is_visible_on_homepage: true,
    testimonials: [
      {
        id: 1,
        name_en: "John Doe",
        name_ar: "جون دو",
        avatar_url: "https://randomuser.me/api/portraits/men/1.jpg",
        created_at: "2025-08-15T12:00:00Z",
        rating: 5,
        content_en: "Amazing service! Fast delivery and great support.",
        content_ar: "خدمة رائعة! توصيل سريع ودعم ممتاز.",
        service_en: "PlayStation Gift Card",
        service_ar: "بطاقة هدايا بلايستيشن",
        is_active: "1",
      },
      {
        id: 2,
        name_en: "Sarah Smith",
        name_ar: "سارة سميث",
        avatar_url: "https://randomuser.me/api/portraits/women/2.jpg",
        created_at: "2025-07-10T09:30:00Z",
        rating: 4,
        content_en: "Good prices and easy to use website.",
        content_ar: "أسعار جيدة وموقع سهل الاستخدام.",
        service_en: "Steam Wallet Code",
        service_ar: "كود محفظة ستيم",
        is_active: "1",
      },
      {
        id: 3,
        name_en: "Ali Hassan",
        name_ar: "علي حسن",
        avatar_url: "https://randomuser.me/api/portraits/men/3.jpg",
        created_at: "2025-06-20T15:45:00Z",
        rating: 5,
        content_en: "Very satisfied with my purchase. Will buy again!",
        content_ar: "راضٍ جدًا عن الشراء. سأشتري مرة أخرى!",
        service_en: "PUBG Mobile UC",
        service_ar: "شدات ببجي موبايل",
        is_active: "1",
      },
      {
        id: 4,
        name_en: "Mona Khaled",
        name_ar: "منى خالد",
        avatar_url: "https://randomuser.me/api/portraits/women/4.jpg",
        created_at: "2025-05-05T18:20:00Z",
        rating: 4,
        content_en: "Quick response and helpful team.",
        content_ar: "استجابة سريعة وفريق متعاون.",
        service_en: "Xbox Live Gold",
        service_ar: "اكس بوكس لايف جولد",
        is_active: "1",
      },
    ],
  };




  // Don't render if section is not visible
  if (!data?.is_visible_on_homepage) {
    return null;
  }


  // Filter active testimonials
  const activeTestimonials = data.testimonials.filter(
    (testimonial) => testimonial.is_active === "1"
  );

  return (
    <section className={`${styles.section} ${isRTL ? styles.rtl : ""}`}>
      <div className={`container`}>
        <div className={styles.titleGroup}>
          <h2 className={styles.title}>{translations.mainTitle[language]}</h2>
          <p className={styles.subtitle}>{translations.subtitle[language]}</p>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            reverseDirection: isRTL,
          }}
          className={`${styles.reviewsSwiper} ${
            isRTL ? styles.rtl : styles.ltr
          }`}
          key={language}
          breakpoints={{
            320: {
              slidesPerView: 1,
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
          }}
        >
          {activeTestimonials.map((review) => (
            <SwiperSlide key={review.id}>
              <div className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div className={styles.userInfo}>
                    {review.avatar_url && (
                      <img
                        src={review.avatar_url}
                        alt={isRTL ? review.name_ar : review.name_en}
                        className={styles.userAvatar}
                      />
                    )}
                    <div>
                      <h3 className={styles.userName}>
                        {isRTL ? review.name_ar : review.name_en}
                      </h3>
                      <p className={styles.date}>
                        {new Date(review.created_at).toLocaleDateString(
                          isRTL ? "ar-EG" : "en-US",
                          { year: "numeric", month: "long", day: "numeric" }
                        )}
                      </p>
                    </div>
                  </div>
                  <div className={styles.verifiedBadge}>
                    {translations.verifiedPurchase[language]}
                  </div>
                </div>

                <StarRating rating={Number(review.rating)} />

                <p className={styles.reviewText}>
                  {isRTL ? review.content_ar : review.content_en}
                </p>

                <div className={styles.productInfo}>
                  <span className={styles.purchasedLabel}>
                    {translations.purchased[language]}:
                  </span>
                  <span className={styles.productName}>
                    {isRTL ? review.service_ar : review.service_en}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default React.memo(CustomersReview);
