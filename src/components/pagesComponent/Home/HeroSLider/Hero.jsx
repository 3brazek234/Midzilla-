// import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaCompass, FaRocket, FaSearch } from "react-icons/fa";
// import { apiCLient } from "../../../../lib/api-client";
// import { SLIDER_API } from "../../../../utils/constants";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import img1 from "../../../../assets/hero/genshin_impact_banner.jpg";
import img2 from "../../../../assets/hero/Wild_Rift_green_banner.jpg";
import img3 from "../../../../assets/hero/Wuthering_waves_new_banner_green.jpg";
import styles from "./Hero.module.css";
const slides = [
  {
    id: 1,
    title: "Slide 1",
    image_url:
      img1  ,
    button_text: "Shop Now",
    button_link: "https://example.com/shop",
  },
  {
    id: 2,
    title: "Slide 2",
    image_url: img2,
    button_text: "Explore",
    button_link: "https://example.com/explore",
  },
  {
    id: 3,
    title: "Slide 3",
    image_url: img3,
    button_text: "Discover",
    button_link: "https://example.com/discover",
  },
];

export default function Hero() {
  // const [slides, setSlides] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);

  // Get data from API using axios instance
  // const fetchSlides = async () => {
  //   try {
  //     console.log("Starting API call...");
  //     console.log("SLIDER_API:", SLIDER_API);
  //     console.log("API Client baseURL:", apiCLient.defaults.baseURL);

  //     setLoading(true);
  //     setError(null);

  //     const response = await apiCLient.get(SLIDER_API);

  //     console.log("Full API Response:", response);
  //     console.log("Response data:", response.data);
  //     console.log("Response status:", response.status);

  //     if (
  //       response.data &&
  //       response.data.success &&
  //       response.data.data &&
  //       response.data.data.sliders
  //     ) {
  //       const activeSlides = response.data.data.sliders
  //         .filter((slide) => slide.is_active)
  //         .sort((a, b) => a.order - b.order);

  //       setSlides(activeSlides);
  //     } else {
  //       setError("No valid data received from API");
  //     }
  //   } catch (error) {
  //     setError(`API Error: ${error.message}`);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchSlides();
  // }, []);

  // Show loading state
  // if (loading) {
  //   return (
  //     <div className={styles.heroContainer}>
  //       <div className={`${styles.loadingContainer} center`}>
  //         <p style={{ color: "white" }}>Loading slides...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // Show error state
  // if (error) {
  //   return (
  //     <div className={styles.heroContainer}>
  //       <div className={`${styles.loadingContainer} center`}>
  //         <p style={{ color: "red" }}>Error: {error}</p>
  //         <button
  //           onClick={fetchSlides}
  //           style={{ marginTop: "10px", padding: "5px 10px" }}
  //         >
  //           Retry
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }

  // Show empty state if no slides
  // if (!slides || slides.length === 0) {
  //   return (
  //     <div className={styles.heroContainer}>
  //       <div className={`${styles.loadingContainer} center`}>
  //         <p style={{ color: "white" }}>No slides available</p>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className={styles.heroContainer}>
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className={styles.swiper}
      >
        {slides.map((slide, index) => {
          // Get icon based on slide index
          const getIcon = () => {
            const icons = [
              <FaShoppingCart />,
              <FaCompass />,
              <FaRocket />,
              <FaSearch />,
            ];
            return icons[index % icons.length];
          };

          return (
            <SwiperSlide key={slide.id} className={styles.slide}>
              <div
                className={styles.slideImage}
                style={{ backgroundImage: `url(${slide.image_url})` }}
                role="img"
                aria-label={slide.title}
              ></div>
              <div className={styles.overlay}></div>
              <div className={`${styles.slideContent} column center`}>
                <Link
                  to={slide.button_link}
                  className={`${styles.ctaButton} center`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getIcon()}
                  <span>{slide.button_text}</span>
                </Link>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
