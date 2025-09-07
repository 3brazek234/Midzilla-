import React, { useState, useContext, useMemo, useCallback } from "react";
import { LanguageContext } from "../../context/LanguageContext";
// import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import styles from "./card.module.css";
import { CartContext2 } from "../../context/CartContext2";

// Static data for gaming cards
const cardData = {
  en: {
    title: "Gaming Cards & Digital Content",
    subtitle:
      "Discover premium gaming cards, gift cards, and digital content for your favorite games",
    categories: [
      { id: "all", name: "All Cards", icon: "🎮" },
      { id: "gift", name: "Gift Cards", icon: "🎁" },
      { id: "game", name: "Game Cards", icon: "🕹️" },
      { id: "currency", name: "In-Game Currency", icon: "💎" },
      { id: "subscription", name: "Subscriptions", icon: "⭐" },
    ],
    cards: [
      {
        id: 1,
        name: "Steam Gift Card",
        category: "gift",
        price: 50,
        originalPrice: 60,
        image: "🎮",
        rating: 4.9,
        reviews: 1250,
        description: "Redeem on Steam for games, software, and more",
        features: ["Instant Delivery", "No Expiry", "Global Use"],
        discount: 17,
        popular: true,
      },
      {
        id: 2,
        name: "Genshin Impact Genesis Crystals",
        category: "currency",
        price: 30,
        originalPrice: 35,
        image: "💎",
        rating: 4.8,
        reviews: 890,
        description: "Premium currency for Genshin Impact",
        features: ["6480 Genesis Crystals", "Instant Top-up", "Safe & Secure"],
        discount: 14,
        popular: false,
      },
      {
        id: 3,
        name: "PlayStation Plus Premium",
        category: "subscription",
        price: 120,
        originalPrice: 140,
        image: "🎯",
        rating: 4.7,
        reviews: 2100,
        description: "12 months PlayStation Plus Premium subscription",
        features: ["Game Catalog", "Cloud Gaming", "Online Multiplayer"],
        discount: 14,
        popular: true,
      },
      {
        id: 4,
        name: "Valorant Points",
        category: "currency",
        price: 25,
        originalPrice: 30,
        image: "🔫",
        rating: 4.9,
        reviews: 1560,
        description: "Premium currency for Valorant",
        features: ["2400 VP", "Instant Delivery", "All Regions"],
        discount: 17,
        popular: false,
      },
      {
        id: 5,
        name: "Xbox Game Pass Ultimate",
        category: "subscription",
        price: 45,
        originalPrice: 50,
        image: "🎮",
        rating: 4.8,
        reviews: 1890,
        description: "3 months Xbox Game Pass Ultimate",
        features: ["100+ Games", "Cloud Gaming", "EA Play Included"],
        discount: 10,
        popular: true,
      },
      {
        id: 6,
        name: "Google Play Gift Card",
        category: "gift",
        price: 25,
        originalPrice: 25,
        image: "📱",
        rating: 4.6,
        reviews: 950,
        description: "Use for apps, games, and digital content",
        features: ["Universal Use", "No Fees", "Instant Code"],
        discount: 0,
        popular: false,
      },
    ],
  },
  ar: {
    title: "بطاقات الألعاب والمحتوى الرقمي",
    subtitle:
      "اكتشف بطاقات الألعاب المميزة وبطاقات الهدايا والمحتوى الرقمي لألعابك المفضلة",
    categories: [
      { id: "all", name: "جميع البطاقات", icon: "🎮" },
      { id: "gift", name: "بطاقات الهدايا", icon: "🎁" },
      { id: "game", name: "بطاقات الألعاب", icon: "🕹️" },
      { id: "currency", name: "عملات اللعبة", icon: "💎" },
      { id: "subscription", name: "الاشتراكات", icon: "⭐" },
    ],
    cards: [
      {
        id: 1,
        name: "بطاقة هدايا ستيم",
        category: "gift",
        price: 50,
        originalPrice: 60,
        image: "🎮",
        rating: 4.9,
        reviews: 1250,
        description: "استخدمها في ستيم للألعاب والبرامج والمزيد",
        features: ["تسليم فوري", "بدون انتهاء صلاحية", "استخدام عالمي"],
        discount: 17,
        popular: true,
      },
      {
        id: 2,
        name: "بلورات جينيسيس - جينشين إمباكت",
        category: "currency",
        price: 30,
        originalPrice: 35,
        image: "💎",
        rating: 4.8,
        reviews: 890,
        description: "العملة المميزة للعبة جينشين إمباكت",
        features: ["6480 بلورة جينيسيس", "شحن فوري", "آمن ومضمون"],
        discount: 14,
        popular: false,
      },
      {
        id: 3,
        name: "بلايستيشن بلس بريميوم",
        category: "subscription",
        price: 120,
        originalPrice: 140,
        image: "🎯",
        rating: 4.7,
        reviews: 2100,
        description: "اشتراك بلايستيشن بلس بريميوم لمدة 12 شهر",
        features: ["كتالوج الألعاب", "الألعاب السحابية", "اللعب الجماعي"],
        discount: 14,
        popular: true,
      },
      {
        id: 4,
        name: "نقاط فالورانت",
        category: "currency",
        price: 25,
        originalPrice: 30,
        image: "🔫",
        rating: 4.9,
        reviews: 1560,
        description: "العملة المميزة للعبة فالورانت",
        features: ["2400 نقطة", "تسليم فوري", "جميع المناطق"],
        discount: 17,
        popular: false,
      },
      {
        id: 5,
        name: "إكس بوكس جيم باس الترا",
        category: "subscription",
        price: 45,
        originalPrice: 50,
        image: "🎮",
        rating: 4.8,
        reviews: 1890,
        description: "اشتراك إكس بوكس جيم باس الترا لمدة 3 أشهر",
        features: ["أكثر من 100 لعبة", "الألعاب السحابية", "EA Play مضمن"],
        discount: 10,
        popular: true,
      },
      {
        id: 6,
        name: "بطاقة هدايا جوجل بلاي",
        category: "gift",
        price: 25,
        originalPrice: 25,
        image: "📱",
        rating: 4.6,
        reviews: 950,
        description: "استخدمها للتطبيقات والألعاب والمحتوى الرقمي",
        features: ["استخدام شامل", "بدون رسوم", "كود فوري"],
        discount: 0,
        popular: false,
      },
    ],
  },
};

// Memoized StarRating component
const StarRating = React.memo(({ rating }) => (
  <div className={styles.stars}>
    {[...Array(5)].map((_, i) => (
      <span
        key={i}
        className={i < rating ? styles.starFilled : styles.starEmpty}
      >
        ★
      </span>
    ))}
  </div>
));

StarRating.displayName = "StarRating";

// Memoized GameCard component
const GameCard = React.memo(({ card, onAddToCart, onAddToWishlist, isRTL }) => {
  const [isLoading, setIsLoading] = useState(false);

  const {addCart}=useContext(CartContext2)

  // const handleAddToCart = useCallback(async () => {
  //   setIsLoading(true);
  //   await onAddToCart(card);
  //   setTimeout(() => setIsLoading(false), 500);
  // }, [card, onAddToCart]);


 const handleAddToCart=()=>{

 addCart(card)
 window.console.log(card,"card")

 }

  const handleAddToWishlist = useCallback(() => {
    onAddToWishlist(card);
  }, [card, onAddToWishlist]);

  return (
    <div className={`${styles.gameCard} ${card.popular ? styles.popular : ""}`}>
      {card.popular && (
        <div className={styles.popularBadge}>
          <span>🔥</span>
          <span>{isRTL ? "الأكثر طلباً" : "Most Popular"}</span>
        </div>
      )}

      {card.discount > 0 && (
        <div className={styles.discountBadge}>-{card.discount}%</div>
      )}

      <div className={styles.cardImage}>
        <span className={styles.gameIcon}>{card.image}</span>
        <div className={styles.cardOverlay}>
          <button
            className={styles.wishlistBtn}
            onClick={handleAddToWishlist}
            aria-label={isRTL ? "إضافة للمفضلة" : "Add to Wishlist"}
          >
            ❤️
          </button>
        </div>
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{card.name}</h3>
        <p className={styles.cardDescription}>{card.description}</p>

        <div className={styles.cardFeatures}>
          {card.features.map((feature, index) => (
            <span key={index} className={styles.feature}>
              ✓ {feature}
            </span>
          ))}
        </div>

        <div className={styles.cardRating}>
          <StarRating rating={Math.floor(card.rating)} />
          <span className={styles.ratingText}>
            {card.rating} ({card.reviews})
          </span>
        </div>

        <div className={styles.cardPrice}>
          {card.discount > 0 && (
            <span className={styles.originalPrice}>${card.originalPrice}</span>
          )}
          <span className={styles.currentPrice}>${card.price}</span>
        </div>

        <button
          className={`${styles.addToCartBtn} ${
            isLoading ? styles.loading : ""
          }`}
          onClick={handleAddToCart}
          // disabled={isLoading}
        >
          {/* {isLoading ? (
            <span className={styles.spinner}></span>
          ) : ( */}
            <span>{isRTL ? "إضافة للسلة" : "Add to Cart"}</span>
          {/* )} */}
        </button>
      </div>
    </div>
  );
});

GameCard.displayName = "GameCard";

const Card = () => {
  const { language } = useContext(LanguageContext);
  const { addToCart } = useContext(CartContext2);
  const { addToWishlist } = useWishlist();
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const isRTL = language === "ar";
  const data = cardData[language] || cardData.en;

  // Memoized filtered and sorted cards
  const filteredCards = useMemo(() => {
    let filtered =
      activeCategory === "all"
        ? data.cards
        : data.cards.filter((card) => card.category === activeCategory);

    // Sort cards
    switch (sortBy) {
      case "price-low":
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
      default:
        filtered = [...filtered].sort((a, b) => b.popular - a.popular);
        break;
    }

    return filtered;
  }, [data.cards, activeCategory, sortBy]);

  const handleAddToCart = useCallback(
    async (card) => {
      await addToCart({
        id: card.id,
        name: card.name,
        price: card.price,
        image: card.image,
        quantity: 1,
      });
    },
    [addToCart]
  );

  const handleAddToWishlist = useCallback(
    (card) => {
      addToWishlist({
        id: card.id,
        name: card.name,
        price: card.price,
        image: card.image,
      });
    },
    [addToWishlist]
  );

  return (
    <div className={`${styles.cardPage} ${isRTL ? styles.rtl : ""}`}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={`${styles.heroContent} center column`}>
            <div className={styles.heroBadge}>
              <span>🎮</span>
              <span>{isRTL ? "بطاقات الألعاب" : "Gaming Cards"}</span>
            </div>
            <h1 className={styles.heroTitle}>{data.title}</h1>
            <p className={styles.heroSubtitle}>{data.subtitle}</p>

            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <div className={styles.statNumber}>500+</div>
                <div className={styles.statLabel}>
                  {isRTL ? "بطاقة متاحة" : "Cards Available"}
                </div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>50K+</div>
                <div className={styles.statLabel}>
                  {isRTL ? "عميل راضٍ" : "Happy Customers"}
                </div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>
                  {isRTL ? "دعم فني" : "Support"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className={styles.filtersSection}>
        <div className="container">
          <div className={`${styles.filters} between`}>
            <div className={styles.categories}>
              {data.categories.map((category) => (
                <button
                  key={category.id}
                  className={`${styles.categoryBtn} ${
                    activeCategory === category.id ? styles.active : ""
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>

            <div className={styles.sortOptions}>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="popular">
                  {isRTL ? "الأكثر شعبية" : "Most Popular"}
                </option>
                <option value="price-low">
                  {isRTL ? "السعر: من الأقل للأعلى" : "Price: Low to High"}
                </option>
                <option value="price-high">
                  {isRTL ? "السعر: من الأعلى للأقل" : "Price: High to Low"}
                </option>
                <option value="rating">
                  {isRTL ? "الأعلى تقييماً" : "Highest Rated"}
                </option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Grid Section */}
      <section className={styles.cardsSection}>
        <div className="container">
          <div className={styles.cardsGrid}>
            {filteredCards.map((card) => (
              <GameCard
                key={card.id}
                card={card}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                isRTL={isRTL}
              />
            ))}
          </div>

          {filteredCards.length === 0 && (
            <div className={`${styles.emptyState} center column`}>
              <span className={styles.emptyIcon}>🎮</span>
              <h3 className={styles.emptyTitle}>
                {isRTL ? "لا توجد بطاقات" : "No Cards Found"}
              </h3>
              <p className={styles.emptyText}>
                {isRTL
                  ? "جرب تغيير الفلاتر للعثور على بطاقات أخرى"
                  : "Try changing the filters to find other cards"}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <div className="container">
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <h3 className={styles.featureTitle}>
                {isRTL ? "تسليم فوري" : "Instant Delivery"}
              </h3>
              <p className={styles.featureText}>
                {isRTL
                  ? "احصل على الكود فوراً بعد إتمام الدفع"
                  : "Get your code instantly after payment completion"}
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔒</div>
              <h3 className={styles.featureTitle}>
                {isRTL ? "دفع آمن" : "Secure Payment"}
              </h3>
              <p className={styles.featureText}>
                {isRTL
                  ? "نستخدم أحدث تقنيات الحماية لضمان أمان معاملاتك"
                  : "We use the latest security technology to protect your transactions"}
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎯</div>
              <h3 className={styles.featureTitle}>
                {isRTL ? "ضمان الجودة" : "Quality Guarantee"}
              </h3>
              <p className={styles.featureText}>
                {isRTL
                  ? "جميع بطاقاتنا أصلية ومضمونة 100%"
                  : "All our cards are authentic and 100% guaranteed"}
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🌍</div>
              <h3 className={styles.featureTitle}>
                {isRTL ? "تغطية عالمية" : "Global Coverage"}
              </h3>
              <p className={styles.featureText}>
                {isRTL
                  ? "نخدم العملاء في جميع أنحاء العالم"
                  : "We serve customers worldwide"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default React.memo(Card);
