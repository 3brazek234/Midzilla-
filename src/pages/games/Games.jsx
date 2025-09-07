import React, { useState, useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Games.module.css";

// Dummy games data
const gamesData = [
  {
    id: 1,
    name: "Call of Duty: Warzone",
    nameAr: "كول أوف ديوتي: وارزون",
    category: "pc",
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
    rating: 4.5,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "Battle Royale",
    genreAr: "باتل رويال",
    description:
      "Experience the ultimate battle royale with stunning graphics and intense gameplay.",
    descriptionAr:
      "استمتع بتجربة الباتل رويال النهائية مع رسومات مذهلة وأسلوب لعب مثير.",
    tags: ["Action", "Multiplayer", "Shooter"],
    tagsAr: ["أكشن", "متعدد اللاعبين", "إطلاق نار"],
  },
  {
    id: 2,
    name: "PUBG Mobile",
    nameAr: "ببجي موبايل",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
    rating: 4.2,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "Battle Royale",
    genreAr: "باتل رويال",
    description:
      "The world's most popular mobile battle royale game with millions of players.",
    descriptionAr:
      "لعبة الباتل رويال الأكثر شعبية في العالم مع ملايين اللاعبين.",
    tags: ["Action", "Mobile", "Free"],
    tagsAr: ["أكشن", "موبايل", "مجاني"],
  },
  {
    id: 3,
    name: "Cyberpunk 2077",
    nameAr: "سايبربانك 2077",
    category: "pc",
    price: 39.99,
    originalPrice: 59.99,
    discount: 33,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop",
    rating: 4.0,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "RPG",
    genreAr: "آر بي جي",
    description:
      "An open-world, action-adventure story set in Night City, a megalopolis obsessed with power.",
    descriptionAr:
      "قصة مغامرة وأكشن في عالم مفتوح تدور في نايت سيتي، مدينة ضخمة مهووسة بالقوة.",
    tags: ["RPG", "Open World", "Sci-Fi"],
    tagsAr: ["آر بي جي", "عالم مفتوح", "خيال علمي"],
  },
  {
    id: 4,
    name: "Genshin Impact",
    nameAr: "جينشين إمباكت",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop",
    rating: 4.7,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "Action RPG",
    genreAr: "أكشن آر بي جي",
    description:
      "Explore a magical world of adventure with beautiful anime-style graphics.",
    descriptionAr: "استكشف عالماً سحرياً من المغامرات مع رسومات أنمي جميلة.",
    tags: ["RPG", "Adventure", "Anime"],
    tagsAr: ["آر بي جي", "مغامرة", "أنمي"],
  },
  {
    id: 5,
    name: "FIFA 24",
    nameAr: "فيفا 24",
    category: "pc",
    price: 69.99,
    originalPrice: 79.99,
    discount: 13,
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
    rating: 4.3,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "Sports",
    genreAr: "رياضة",
    description:
      "The world's most popular football simulation game with realistic gameplay.",
    descriptionAr:
      "لعبة محاكاة كرة القدم الأكثر شعبية في العالم مع أسلوب لعب واقعي.",
    tags: ["Sports", "Simulation", "Football"],
    tagsAr: ["رياضة", "محاكاة", "كرة قدم"],
  },
  {
    id: 6,
    name: "Mobile Legends",
    nameAr: "موبايل ليجيندز",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    image:
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
    rating: 4.1,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "MOBA",
    genreAr: "موبا",
    description: "5v5 MOBA showdown with your friends in real-time battles.",
    descriptionAr: "معارك موبا 5 ضد 5 مع أصدقائك في معارك الوقت الفعلي.",
    tags: ["MOBA", "Strategy", "Multiplayer"],
    tagsAr: ["موبا", "استراتيجية", "متعدد اللاعبين"],
  },
  {
    id: 7,
    name: "Valorant",
    nameAr: "فالورانت",
    category: "pc",
    price: 0,
    originalPrice: 0,
    discount: 0,
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
    rating: 4.4,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "Tactical Shooter",
    genreAr: "إطلاق نار تكتيكي",
    description:
      "A character-based 5v5 tactical shooter with unique agent abilities.",
    descriptionAr: "لعبة إطلاق نار تكتيكية 5 ضد 5 مع قدرات فريدة للشخصيات.",
    tags: ["Shooter", "Tactical", "Competitive"],
    tagsAr: ["إطلاق نار", "تكتيكي", "تنافسي"],
  },
  {
    id: 8,
    name: "Clash Royale",
    nameAr: "كلاش رويال",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    image:
      "https://images.unsplash.com/photo-1586182987320-4f376d39d6de?w=400&h=300&fit=crop",
    rating: 4.0,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "Strategy",
    genreAr: "استراتيجية",
    description:
      "Real-time strategy game with cards and tower defense elements.",
    descriptionAr:
      "لعبة استراتيجية في الوقت الفعلي مع بطاقات وعناصر الدفاع عن البرج.",
    tags: ["Strategy", "Cards", "Real-time"],
    tagsAr: ["استراتيجية", "بطاقات", "وقت فعلي"],
  },
];

export default function Games() {
  const { category } = useParams();
  const { isDarkMode } = useTheme();
  const { language, isRTL } = useLanguage();

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");

  // Set initial filter based on URL parameter
  useEffect(() => {
    if (category && (category === "mobile" || category === "pc")) {
      setActiveFilter(category);
    } else {
      setActiveFilter("all");
    }
  }, [category]);

  // Translations
  const translations = {
    title: {
      en: "Games Library",
      ar: "مكتبة الألعاب",
    },
    subtitle: {
      en: "Discover amazing PC and mobile games",
      ar: "اكتشف ألعاب رائعة للكمبيوتر والموبايل",
    },
    filters: {
      all: { en: "All Games", ar: "جميع الألعاب" },
      pc: { en: "PC Games", ar: "ألعاب الكمبيوتر" },
      mobile: { en: "Mobile Games", ar: "ألعاب الموبايل" },
    },
    search: {
      en: "Search games...",
      ar: "ابحث عن الألعاب...",
    },
    sortBy: {
      en: "Sort by:",
      ar: "ترتيب حسب:",
    },
    sortOptions: {
      name: { en: "Name", ar: "الاسم" },
      price: { en: "Price", ar: "السعر" },
      rating: { en: "Rating", ar: "التقييم" },
    },
    free: {
      en: "Free",
      ar: "مجاني",
    },
    buyNow: {
      en: "Buy Now",
      ar: "اشتري الآن",
    },
    download: {
      en: "Download",
      ar: "تحميل",
    },
    noResults: {
      en: "No games found matching your criteria",
      ar: "لم يتم العثور على ألعاب تطابق المعايير",
    },
  };

  // Filter and search games
  const filteredGames = useMemo(() => {
    let filtered = gamesData;

    // Apply category filter
    if (activeFilter !== "all") {
      filtered = filtered.filter((game) => game.category === activeFilter);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((game) => {
        const name = language === "ar" ? game.nameAr : game.name;
        const genre = language === "ar" ? game.genreAr : game.genre;
        return (
          name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          genre.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price;
        case "rating":
          return b.rating - a.rating;
        case "name":
        default:
          const nameA = language === "ar" ? a.nameAr : a.name;
          const nameB = language === "ar" ? b.nameAr : b.name;
          return nameA.localeCompare(nameB);
      }
    });

    return filtered;
  }, [activeFilter, searchTerm, sortBy, language]);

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

  return (
    <div
      className={`${styles.gamesPage} ${
        isDarkMode ? styles.dark : styles.light
      } ${isRTL ? styles.rtl : styles.ltr}`}
    >
      {/* Header Section */}
      <div className={styles.header}>
        <div className={styles.container}>
          <h1 className={styles.title}>{translations.title[language]}</h1>
          <p className={styles.subtitle}>{translations.subtitle[language]}</p>
        </div>
      </div>

      {/* Filters and Search Section */}
      <div className={styles.filtersSection}>
        <div className={styles.container}>
          {/* Category Filters */}
          <div className={styles.categoryFilters}>
            {Object.entries(translations.filters).map(([key, value]) => (
              <button
                key={key}
                className={`${styles.filterBtn} ${
                  activeFilter === key ? styles.active : ""
                }`}
                onClick={() => setActiveFilter(key)}
              >
                {value[language]}
              </button>
            ))}
          </div>

          {/* Search and Sort */}
          <div className={styles.searchSort}>
            <div className={styles.searchBox}>
              <input
                type="text"
                placeholder={translations.search[language]}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
              <span className={styles.searchIcon}>🔍</span>
            </div>

            <div className={styles.sortBox}>
              <label className={styles.sortLabel}>
                {translations.sortBy[language]}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                {Object.entries(translations.sortOptions).map(
                  ([key, value]) => (
                    <option key={key} value={key}>
                      {value[language]}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className={styles.gamesSection}>
        <div className={styles.container}>
          {filteredGames.length > 0 ? (
            <div className={styles.gamesGrid}>
              {filteredGames.map((game) => (
                <div key={game.id} className={styles.gameCard}>
                  <Link to={`/game/${game.id}`} className={styles.gameLink}>
                    <div className={styles.imageContainer}>
                      <img
                        src={game.image}
                        alt={language === "ar" ? game.nameAr : game.name}
                        className={styles.gameImage}
                      />
                      {game.discount > 0 && (
                        <div className={styles.discountBadge}>
                          -{game.discount}%
                        </div>
                      )}
                      <div className={styles.platformBadge}>
                        {language === "ar" ? game.platformAr : game.platform}
                      </div>
                    </div>
                  </Link>

                  <div className={styles.gameInfo}>
                    <h3 className={styles.gameName}>
                      {language === "ar" ? game.nameAr : game.name}
                    </h3>

                    <p className={styles.gameGenre}>
                      {language === "ar" ? game.genreAr : game.genre}
                    </p>

                    <div className={styles.rating}>
                      {renderStars(game.rating)}
                      <span className={styles.ratingValue}>
                        ({game.rating})
                      </span>
                    </div>

                    <p className={styles.gameDescription}>
                      {language === "ar"
                        ? game.descriptionAr
                        : game.description}
                    </p>

                    <div className={styles.tags}>
                      {(language === "ar" ? game.tagsAr : game.tags).map(
                        (tag, index) => (
                          <span key={index} className={styles.tag}>
                            {tag}
                          </span>
                        )
                      )}
                    </div>

                    <div className={styles.gameFooter}>
                      <div className={styles.priceContainer}>
                        {game.price === 0 ? (
                          <span className={styles.freePrice}>
                            {translations.free[language]}
                          </span>
                        ) : (
                          <>
                            <span className={styles.currentPrice}>
                              ${game.price}
                            </span>
                            {game.originalPrice > game.price && (
                              <span className={styles.originalPrice}>
                                ${game.originalPrice}
                              </span>
                            )}
                          </>
                        )}
                      </div>

                      <button className={styles.actionBtn}>
                        {game.price === 0
                          ? translations.download[language]
                          : translations.buyNow[language]}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>🎮</div>
              <h3 className={styles.noResultsTitle}>
                {translations.noResults[language]}
              </h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
