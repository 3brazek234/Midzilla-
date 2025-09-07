import React, {
  useState,
  useContext,
  useMemo,
  useCallback,
} from "react";
import { LanguageContext } from "../../../../context/LanguageContext";
import styles from "./MobileAppViewer.module.css";


// Memoized Modal Component
const NotificationModal = React.memo(
  ({ isOpen, onClose, isRTL }) => {
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState("");
    const translations = useMemo(
      () => ({
        title: isRTL ? "اشترك للحصول على إشعار" : "Subscribe for Notifications",
        emailLabel: isRTL ? "البريد الإلكتروني" : "Email Address",
        emailPlaceholder: isRTL
          ? "أدخل بريدك الإلكتروني"
          : "Enter your email address",
        registerBtn: isRTL ? "سجل الآن" : "Register Now",
        submitting: isRTL ? "جاري التسجيل..." : "Registering...",
        success: isRTL
          ? "تم التسجيل بنجاح! سنرسل لك إشعار عند توفر التطبيق."
          : "Registration successful! We will notify you when the app is available.",
      }),
      [isRTL]
    );

    const handleSubmit = useCallback(
      async (e) => {
        e.preventDefault();
        if (!email) return;
        setIsSubmitting(true);
        setTimeout(() => {
          setSubmitMessage(translations.success);
          setIsSubmitting(false);
          setEmail("");
          setTimeout(() => {
            onClose();
            setSubmitMessage("");
          }, 3000);
        }, 1500);
      },
      [email, translations.success, onClose]
    );

    const handleClose = useCallback(() => {
      onClose();
      setEmail("");
      setSubmitMessage("");
      setIsSubmitting(false);
    }, [onClose]);
    if (!isOpen) return null;
    return (
      <div className={styles.modalOverlay} onClick={handleClose}>
        <div
          className={styles.modalContent}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.modalHeader}>
            <h3 className={styles.modalTitle}>{translations.title}</h3>
            <button className={styles.modalClose} onClick={handleClose}>
              ✕
            </button>
          </div>

          <div className={styles.modalBody}>
            {submitMessage ? (
              <div className={styles.successMessage}>
                <div className={styles.successIcon}>✅</div>
                <p>{submitMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>
                    {translations.emailLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={translations.emailPlaceholder}
                    className={styles.formInput}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting || !email}
                >
                  {isSubmitting ? (
                    <>
                      <div className={styles.spinner}></div>
                      {translations.submitting}
                    </>
                  ) : (
                    <>
                      📧
                      {translations.registerBtn}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }
);

NotificationModal.displayName = "NotificationModal";

const MobileAppViewer = () => {
  const { language } = useContext(LanguageContext);
  const [showModal, setShowModal] = useState(false);
  const isRTL = language === "ar";

  // Dummy data for the app section
  const data = {
    is_visible_on_homepage: true,
    main_title: {
      en: "Download the Midzilla App",
      ar: "حمل تطبيق ميدزيلا",
    },
    subtitle: {
      en: "Experience gaming on the go with our mobile app!",
      ar: "استمتع بالألعاب أثناء التنقل مع تطبيقنا!",
    },
    phone_features: [
      {
        title: {
          en: "Easy Top Up",
          ar: "شحن سهل",
        },
        description: {
          en: "Recharge your wallet in seconds.",
          ar: "اشحن محفظتك في ثوانٍ.",
        },
      },
      {
        title: {
          en: "Secure Payments",
          ar: "مدفوعات آمنة",
        },
        description: {
          en: "Your transactions are always protected.",
          ar: "معاملاتك محمية دائمًا.",
        },
      },
      {
        title: {
          en: "Instant Delivery",
          ar: "توصيل فوري",
        },
        description: {
          en: "Get your codes instantly after purchase.",
          ar: "احصل على أكوادك فور الشراء.",
        },
      },
    ],
    side_features: [
      {
        en: "Fast & Reliable",
        ar: "سريع وموثوق",
      },
      {
        en: "24/7 Support",
        ar: "دعم 24/7",
      },
      {
        en: "Notifications",
        ar: "إشعارات",
      },
      {
        en: "User Friendly",
        ar: "سهل الاستخدام",
      },
    ],
    download_buttons: {
      app_store: {
        text: {
          en: "Download on the App Store",
          ar: "حمل من آب ستور",
        },
        url: "#",
      },
      google_play: {
        text: {
          en: "Get it on Google Play",
          ar: "حمل من جوجل بلاي",
        },
        url: "#",
      },
    },
    register_button_text: {
      en: "Notify Me",
      ar: "أبلغني",
    },
  };

  const openModal = useCallback(() => setShowModal(true), []);
  const closeModal = useCallback(() => setShowModal(false), []);



  // Don't render if section is not visible
  if (!data?.is_visible_on_homepage) {
    return null;
  }

  const {
    main_title,
    subtitle,
    phone_features,
    side_features,
    download_buttons,
    register_button_text,
  } = data;

  const storeButtons = [
    {
      icon: "🍎",
      subtitle: download_buttons.app_store.text[language],
      title: "App Store",
      url: download_buttons.app_store.url,
    },
    {
      icon: "🤖",
      subtitle: download_buttons.google_play.text[language],
      title: "Google Play",
      url: download_buttons.google_play.url,
    },
  ];

  return (
    <section className={`${styles.section} ${isRTL ? styles.rtl : ""}`}>
      <div className="container">
        <div className={styles.content}>
          {/* Text Content */}
          <div className={styles.textContent}>
            <h2 className={styles.title}>{main_title[language]}</h2>
            <p className={styles.description}>{subtitle[language]}</p>

            {/* Benefits */}
            <div className={styles.benefits}>
              {side_features.map((benefit, index) => (
                <div key={index} className={styles.benefitItem}>
                  <div className={styles.benefitIcon}>
                    {["⚡", "🔧", "🔔", "📱"][index]}
                  </div>
                  <span className={styles.benefitText}>
                    {benefit[language]}
                  </span>
                </div>
              ))}
            </div>

            {/* Store Badges */}
            <div className={styles.storeBadges}>
              {storeButtons.map((store, index) => (
                <a
                  key={index}
                  className={styles.storeBadge}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className={styles.storeIcon}>{store.icon}</div>
                  <div className={styles.storeText}>
                    <span className={styles.storeSubtitle}>
                      {store.subtitle}
                    </span>
                    <span className={styles.storeTitle}>{store.title}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <button className={styles.ctaButton} onClick={openModal}>
              <span className={styles.ctaText}>
                {register_button_text[language]}
              </span>
              <div className={styles.ctaIcon}>📧</div>
            </button>
          </div>

          {/* Phone Mockup */}
          <div className={styles.phoneMockup}>
            <div className={styles.phoneFrame}>
              <div className={styles.phoneScreen}>
                <div className={styles.appInterface}>
                  <div className={styles.appHeader}>
                    <div className={styles.appLogo}>🎮</div>
                    <span className={styles.appName}>Midzilla</span>
                  </div>

                  <div className={styles.appContent}>
                    {phone_features.map((feature, index) => (
                      <div key={index} className={styles.featureCard}>
                        <div className={styles.featureIcon}>
                          {["🎯", "💳", "⚡"][index]}
                        </div>
                        <div className={styles.featureText}>
                          <h4>{feature.title[language]}</h4>
                          <p>{feature.description[language]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NotificationModal
        isOpen={showModal}
        onClose={closeModal}
        isRTL={isRTL}
      />
    </section>
  );
};

export default React.memo(MobileAppViewer);
