import React, { useState, useMemo, useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import styles from "./Programs.module.css";
import {
  FaWindows,
  FaApple,
  FaLinux,
  FaAndroid,
  FaMobile,
  FaDesktop,
  FaDownload,
  FaShieldAlt,
  FaRocket,
  FaStar,
  FaUsers,
  FaHeadset,
  FaGift,
  FaCode,
  FaPalette,
  FaGamepad,
  FaVideo,
  FaMusic,
  FaImage,
  FaDatabase,
  FaCloud,
  FaLock,
  FaTools,
  FaFilter,
  FaSearch,
  FaTags,
  FaHeart,
  FaShare,
  FaEye,
  FaCheckCircle,
} from "react-icons/fa";
import { WishlistContext2 } from "../../context/WishlistContext2";

const Programs = () => {
  const { language } = useContext(LanguageContext);
  const isRTL = language === "ar";
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState(new Set());

  const translations = useMemo(
    () => ({
      en: {
        pageTitle: "Software & Programs",
        pageSubtitle:
          "Discover premium software and programs for all your needs",
        searchPlaceholder: "Search programs...",
        categories: "Categories",
        platforms: "Platforms",
        filters: "Filters",
        allCategories: "All Categories",
        allPlatforms: "All Platforms",
        noResults: "No programs found matching your criteria",
        tryDifferent: "Try different search terms or filters",
        features: "Key Features",
        requirements: "System Requirements",
        download: "Download",
        addToFavorites: "Add to Favorites",
        removeFromFavorites: "Remove from Favorites",
        share: "Share",
        viewDetails: "View Details",
        freeDownload: "Free Download",
        premiumVersion: "Premium Version",
        rating: "Rating",
        downloads: "Downloads",
        size: "Size",
        version: "Version",
        developer: "Developer",
        releaseDate: "Release Date",
        license: "License",
        languages: "Languages",
        categoryOptions: {
          productivity: "Productivity",
          design: "Design & Graphics",
          development: "Development",
          gaming: "Gaming",
          multimedia: "Multimedia",
          security: "Security",
          utilities: "Utilities",
          education: "Education",
          business: "Business",
        },
        platformOptions: {
          windows: "Windows",
          mac: "macOS",
          linux: "Linux",
          android: "Android",
          ios: "iOS",
        },
        whyChooseOur: "Why Choose Our Software?",
        benefits: [
          {
            title: "Verified & Safe",
            description: "All software is scanned and verified for security",
            icon: <FaShieldAlt />,
          },
          {
            title: "Latest Versions",
            description: "Always up-to-date with the newest releases",
            icon: <FaRocket />,
          },
          {
            title: "Premium Support",
            description: "24/7 technical support for all your needs",
            icon: <FaHeadset />,
          },
          {
            title: "Exclusive Deals",
            description: "Special discounts and offers for members",
            icon: <FaGift />,
          },
        ],
      },
      ar: {
        pageTitle: "البرامج والتطبيقات",
        pageSubtitle: "اكتشف البرامج والتطبيقات المميزة لجميع احتياجاتك",
        searchPlaceholder: "ابحث عن البرامج...",
        categories: "الفئات",
        platforms: "المنصات",
        filters: "المرشحات",
        allCategories: "جميع الفئات",
        allPlatforms: "جميع المنصات",
        noResults: "لم يتم العثور على برامج تطابق معاييرك",
        tryDifferent: "جرب كلمات بحث أو مرشحات مختلفة",
        features: "الميزات الرئيسية",
        requirements: "متطلبات النظام",
        download: "تحميل",
        addToFavorites: "إضافة للمفضلة",
        removeFromFavorites: "إزالة من المفضلة",
        share: "مشاركة",
        viewDetails: "عرض التفاصيل",
        freeDownload: "تحميل مجاني",
        premiumVersion: "النسخة المميزة",
        rating: "التقييم",
        downloads: "التحميلات",
        size: "الحجم",
        version: "الإصدار",
        developer: "المطور",
        releaseDate: "تاريخ الإصدار",
        license: "الترخيص",
        languages: "اللغات",
        categoryOptions: {
          productivity: "الإنتاجية",
          design: "التصميم والجرافيك",
          development: "التطوير",
          gaming: "الألعاب",
          multimedia: "الوسائط المتعددة",
          security: "الأمان",
          utilities: "الأدوات المساعدة",
          education: "التعليم",
          business: "الأعمال",
        },
        platformOptions: {
          windows: "ويندوز",
          mac: "ماك",
          linux: "لينكس",
          android: "أندرويد",
          ios: "آي أو إس",
        },
        whyChooseOur: "لماذا تختار برامجنا؟",
        benefits: [
          {
            title: "موثوق وآمن",
            description: "جميع البرامج مفحوصة ومتحقق من أمانها",
            icon: <FaShieldAlt />,
          },
          {
            title: "أحدث الإصدارات",
            description: "دائماً محدثة بأحدث الإصدارات",
            icon: <FaRocket />,
          },
          {
            title: "دعم مميز",
            description: "دعم فني على مدار الساعة لجميع احتياجاتك",
            icon: <FaHeadset />,
          },
          {
            title: "عروض حصرية",
            description: "خصومات وعروض خاصة للأعضاء",
            icon: <FaGift />,
          },
        ],
      },
    }),
    []
  );
  const {addWishList} = useContext(WishlistContext2);
  const t = translations[language] || translations.en;

  const programsData = useMemo(
    () => [
      {
        id: 1,
        name: "Adobe Photoshop 2024",
        category: "design",
        platforms: ["windows", "mac"],
        rating: 4.8,
        downloads: "10M+",
        size: "2.8 GB",
        version: "25.0",
        developer: "Adobe Inc.",
        price: "$20.99/month",
        isPremium: true,
        image: "/api/placeholder/300/200",
        description: {
          en: "Professional image editing software with advanced features",
          ar: "برنامج تحرير الصور الاحترافي مع ميزات متقدمة",
        },
        features: {
          en: [
            "AI-powered tools",
            "Advanced layer system",
            "Professional filters",
            "Cloud sync",
          ],
          ar: [
            "أدوات مدعومة بالذكاء الاصطناعي",
            "نظام طبقات متقدم",
            "مرشحات احترافية",
            "مزامنة سحابية",
          ],
        },
        icon: <FaPalette />,
      },
      {
        id: 2,
        name: "Visual Studio Code",
        category: "development",
        platforms: ["windows", "mac", "linux"],
        rating: 4.9,
        downloads: "50M+",
        size: "85 MB",
        version: "1.85",
        developer: "Microsoft",
        price: "Free",
        isPremium: false,
        image: "/api/placeholder/300/200",
        description: {
          en: "Lightweight but powerful source code editor",
          ar: "محرر كود مصدري خفيف ولكن قوي",
        },
        features: {
          en: [
            "IntelliSense",
            "Git integration",
            "Extensions marketplace",
            "Multi-language support",
          ],
          ar: [
            "الإكمال الذكي",
            "تكامل Git",
            "متجر الإضافات",
            "دعم متعدد اللغات",
          ],
        },
        icon: <FaCode />,
      },
      {
        id: 3,
        name: "Steam",
        category: "gaming",
        platforms: ["windows", "mac", "linux"],
        rating: 4.7,
        downloads: "100M+",
        size: "1.2 GB",
        version: "Latest",
        developer: "Valve Corporation",
        price: "Free",
        isPremium: false,
        image: "/api/placeholder/300/200",
        description: {
          en: "Ultimate gaming platform with thousands of games",
          ar: "منصة الألعاب النهائية مع آلاف الألعاب",
        },
        features: {
          en: [
            "Huge game library",
            "Community features",
            "Workshop support",
            "Cloud saves",
          ],
          ar: [
            "مكتبة ألعاب ضخمة",
            "ميزات المجتمع",
            "دعم الورشة",
            "الحفظ السحابي",
          ],
        },
        icon: <FaGamepad />,
      },
      {
        id: 4,
        name: "VLC Media Player",
        category: "multimedia",
        platforms: ["windows", "mac", "linux", "android", "ios"],
        rating: 4.6,
        downloads: "3B+",
        size: "45 MB",
        version: "3.0.20",
        developer: "VideoLAN",
        price: "Free",
        isPremium: false,
        image: "/api/placeholder/300/200",
        description: {
          en: "Free and open source cross-platform multimedia player",
          ar: "مشغل وسائط متعددة مجاني ومفتوح المصدر",
        },
        features: {
          en: [
            "Plays all formats",
            "No ads",
            "Subtitle support",
            "Stream online content",
          ],
          ar: [
            "يشغل جميع الصيغ",
            "بدون إعلانات",
            "دعم الترجمة",
            "بث المحتوى الإلكتروني",
          ],
        },
        icon: <FaVideo />,
      },
      {
        id: 5,
        name: "Spotify",
        category: "multimedia",
        platforms: ["windows", "mac", "linux", "android", "ios"],
        rating: 4.5,
        downloads: "1B+",
        size: "150 MB",
        version: "1.2.25",
        developer: "Spotify AB",
        price: "$9.99/month",
        isPremium: true,
        image: "/api/placeholder/300/200",
        description: {
          en: "Music streaming service with millions of songs",
          ar: "خدمة بث الموسيقى مع ملايين الأغاني",
        },
        features: {
          en: [
            "Offline downloads",
            "High quality audio",
            "Personalized playlists",
            "Podcast support",
          ],
          ar: [
            "التحميل للاستخدام بدون إنترنت",
            "صوت عالي الجودة",
            "قوائم تشغيل شخصية",
            "دعم البودكاست",
          ],
        },
        icon: <FaMusic />,
      },
      {
        id: 6,
        name: "Microsoft Office 365",
        category: "productivity",
        platforms: ["windows", "mac", "android", "ios"],
        rating: 4.4,
        downloads: "500M+",
        size: "3.5 GB",
        version: "2024",
        developer: "Microsoft",
        price: "$6.99/month",
        isPremium: true,
        image: "/api/placeholder/300/200",
        description: {
          en: "Complete productivity suite for work and personal use",
          ar: "مجموعة إنتاجية كاملة للعمل والاستخدام الشخصي",
        },
        features: {
          en: [
            "Word, Excel, PowerPoint",
            "Cloud storage",
            "Real-time collaboration",
            "Mobile apps",
          ],
          ar: [
            "Word، Excel، PowerPoint",
            "التخزين السحابي",
            "التعاون في الوقت الفعلي",
            "تطبيقات الجوال",
          ],
        },
        icon: <FaDesktop />,
      },
    ],
    []
  );

  const categoryIcons = {
    productivity: <FaDesktop />,
    design: <FaPalette />,
    development: <FaCode />,
    gaming: <FaGamepad />,
    multimedia: <FaVideo />,
    security: <FaShieldAlt />,
    utilities: <FaTools />,
    education: <FaUsers />,
    business: <FaDatabase />,
  };

  const platformIcons = {
    windows: <FaWindows />,
    mac: <FaApple />,
    linux: <FaLinux />,
    android: <FaAndroid />,
    ios: <FaMobile />,
  };

  const filteredPrograms = useMemo(() => {
    return programsData.filter((program) => {
      const matchesCategory =
        selectedCategory === "all" || program.category === selectedCategory;
      const matchesPlatform =
        selectedPlatform === "all" ||
        program.platforms.includes(selectedPlatform);
      const matchesSearch =
        searchTerm === "" ||
        program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        program.description[language]
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      return matchesCategory && matchesPlatform && matchesSearch;
    });
  }, [programsData, selectedCategory, selectedPlatform, searchTerm, language]);

  const toggleFavorite = (programId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(programId)) {
      newFavorites.delete(programId);
    } else {
      newFavorites.add(programId);
    }
    setFavorites(newFavorites);
  };

const show =(pr)=>{
  
  addWishList(pr)
   
}

  return (
    <div className={`${styles.programsPage} ${isRTL ? styles.rtl : ""}`}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={`${styles.heroContent} center column`}>
            <div className={styles.heroIcon}>
              <FaDesktop />
            </div>
            <h1 className={styles.pageTitle}>{t.pageTitle}</h1>
            <p className={styles.pageSubtitle}>{t.pageSubtitle}</p>
          </div>
        </div>
      </section>

      {/* Search and Filters Section */}
      <section className={styles.filtersSection}>
        <div className="container">
          <div className={styles.filtersContainer}>
            <div className={styles.searchBox}>
              <FaSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            <div className={styles.filterGroup}>
              <div className={styles.filterItem}>
                <label className={styles.filterLabel}>
                  <FaTags className={styles.filterIcon} />
                  {t.categories}
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="all">{t.allCategories}</option>
                  {Object.entries(t.categoryOptions).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label className={styles.filterLabel}>
                  <FaDesktop className={styles.filterIcon} />
                  {t.platforms}
                </label>
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="all">{t.allPlatforms}</option>
                  {Object.entries(t.platformOptions).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid Section */}
      <section className={styles.programsSection}>
        <div className="container">
          {filteredPrograms.length > 0 ? (
            <div className={styles.programsGrid}>
              {filteredPrograms.map((program) => (
                <div key={program.id} className={styles.programCard}>
                  <div className={styles.cardHeader}>
                    <div className={styles.programImage}>
                      <div className={styles.programIcon}>{program.icon}</div>
                      {program.isPremium && (
                        <div className={styles.premiumBadge}>
                          <FaStar />
                        </div>
                      )}
                    </div>
                    <button
                       onClick={()=>show(program)}
                    // style={{color:"blue",background:"green"}}
                      className={`${styles.favoriteBtn} ${
                        favorites.has(program.id) ? styles.active : ""
                      }`}
                      // onClick={() => toggleFavorite(program.id)}
                   
                      aria-label={
                        favorites.has(program.id)
                          ? t.removeFromFavorites
                          : t.addToFavorites
                      }
                    >
                      <FaHeart />
                    </button>
                
                  </div>

                  <div className={styles.cardContent}>
                    <h3 className={styles.programName}>{program.name}</h3>
                    <p className={styles.programDescription}>
                      {program.description[language]}
                    </p>

                    <div className={styles.programMeta}>
                      <div className={styles.metaItem}>
                        <FaStar className={styles.metaIcon} />
                        <span>{program.rating}</span>
                      </div>
                      <div className={styles.metaItem}>
                        <FaDownload className={styles.metaIcon} />
                        <span>{program.downloads}</span>
                      </div>
                      <div className={styles.metaItem}>
                        <FaDatabase className={styles.metaIcon} />
                        <span>{program.size}</span>
                      </div>
                    </div>

                    <div className={styles.platforms}>
                      {program.platforms.map((platform) => (
                        <span key={platform} className={styles.platformBadge}>
                          {platformIcons[platform]}
                          <span>{t.platformOptions[platform]}</span>
                        </span>
                      ))}
                    </div>

                    <div className={styles.features}>
                      <h4 className={styles.featuresTitle}>{t.features}</h4>
                      <ul className={styles.featuresList}>
                        {program.features[language]
                          .slice(0, 3)
                          .map((feature, index) => (
                            <li key={index} className={styles.featureItem}>
                              <FaCheckCircle className={styles.featureIcon} />
                              {feature}
                            </li>
                          ))}
                      </ul>
                    </div>
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.priceSection}>
                      <span className={styles.price}>{program.price}</span>
                      {!program.isPremium && (
                        <span className={styles.freeLabel}>
                          {t.freeDownload}
                        </span>
                      )}
                    </div>
                    <div className={styles.actionButtons}>
                      <button className={styles.downloadBtn}>
                        <FaDownload />
                        {t.download}
                      </button>
                      <button className={styles.shareBtn}>
                        <FaShare />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>
                <FaSearch />
              </div>
              <h3 className={styles.noResultsTitle}>{t.noResults}</h3>
              <p className={styles.noResultsText}>{t.tryDifferent}</p>
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefitsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>{t.whyChooseOur}</h2>
          <div className={styles.benefitsGrid}>
            {t.benefits.map((benefit, index) => (
              <div key={index} className={styles.benefitCard}>
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                <p className={styles.benefitDescription}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default React.memo(Programs);
