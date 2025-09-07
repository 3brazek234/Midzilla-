import React, { useContext } from "react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./SpecialProducts.module.css";
import { CartContext2 } from "../../../../context/CartContext2";
import { FaHeart } from "react-icons/fa";
import { WishlistContext2 } from "../../../../context/WishlistContext2";

// Dummy data for special products
const specialProducts = [
  {
    id: 1,
    name: "Gaming Mouse RGB Pro",
    nameAr: "ماوس الألعاب RGB الاحترافي",
    price: 89.99,
    originalPrice: 119.99,
    discount: 25,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
    rating: 4.5,
    badge: "Hot Deal",
    badgeAr: "عرض ساخن",
  },
  {
    id: 2,
    name: "Mechanical Gaming Keyboard",
    nameAr: "لوحة مفاتيح الألعاب الميكانيكية",
    price: 149.99,
    originalPrice: 199.99,
    discount: 25,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop",
    rating: 4.8,
    badge: "Limited",
    badgeAr: "محدود",
  },
  {
    id: 3,
    name: "Gaming Headset 7.1",
    nameAr: "سماعة الألعاب 7.1",
    price: 129.99,
    originalPrice: 159.99,
    discount: 19,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    rating: 4.3,
    badge: "New",
    badgeAr: "جديد",
  },
  {
    id: 4,
    name: 'Gaming Monitor 27" 144Hz',
    nameAr: 'شاشة الألعاب 27" 144Hz',
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",
    rating: 4.7,
    badge: "Bestseller",
    badgeAr: "الأكثر مبيعاً",
  },
  {
    id: 5,
    name: "Gaming Chair Pro",
    nameAr: "كرسي الألعاب الاحترافي",
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    rating: 4.6,
    badge: "Special",
    badgeAr: "مميز",
  },
  {
    id: 6,
    name: "Gaming Mousepad XL",
    nameAr: "باد الألعاب الكبير",
    price: 24.99,
    originalPrice: 34.99,
    discount: 29,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop",
    rating: 4.2,
    badge: "Save",
    badgeAr: "وفر",
  },
];

export default function SpecialProducts() {
  const { addWishList, isAdd } = useContext(WishlistContext2);

  const { isDarkMode } = useTheme();
  const { language, isRTL } = useLanguage();
  const { addCart } = useContext(CartContext2);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className={styles.star}>
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className={styles.halfStar}>
          ★
        </span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className={styles.emptyStar}>
          ★
        </span>
      );
    }

    return stars;
  };
  const handleClick = (product) => {
    addCart(product);
  };
  return (
    <div
      className={`${styles.specialProducts} ${
        isDarkMode ? styles.dark : styles.light
      }`}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>
          {language === "ar" ? "المنتجات المميزة" : "Special Products"}
        </h2>
        <p className={styles.subtitle}>
          {language === "ar"
            ? "اكتشف أفضل المنتجات المميزة بأسعار خاصة"
            : "Discover the best special products at exclusive prices"}
        </p>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 3000,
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
        {specialProducts.map((product) => (
          <SwiperSlide key={product.id}>
            <div className={styles.productCard}>
              <div className={styles.imageContainer}>
                <img
                  src={product.image}
                  alt={language === "ar" ? product.nameAr : product.name}
                  className={styles.productImage}
                />
                <div className={styles.badge}>
                  {language === "ar" ? product.badgeAr : product.badge}
                </div>
                {product.discount && (
                  <div className={styles.discount}>-{product.discount}%</div>
                )}
              </div>

              <div className={styles.productInfo}>
                <div className={styles.head}>
                  <h3 className={styles.productName}>
                    {language === "ar" ? product.nameAr : product.name}
                  </h3>
                  <button
                    className={isAdd ? styles.active : ""}
                    onClick={() => addWishList(product)}
                  >
                    <FaHeart />
                  </button>
                </div>
                <div className={styles.rating}>
                  {renderStars(product.rating)}
                  <span className={styles.ratingValue}>({product.rating})</span>
                </div>

                <div className={styles.priceContainer}>
                  <span className={styles.currentPrice}>${product.price}</span>
                  {product.originalPrice && (
                    <span className={styles.originalPrice}>
                      ${product.originalPrice}
                    </span>
                  )}
                </div>

                <button
                  className={styles.addToCartBtn}
                  onClick={() => handleClick(product)}
                >
                  {language === "ar" ? "أضف للسلة" : "Add to Cart"}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
