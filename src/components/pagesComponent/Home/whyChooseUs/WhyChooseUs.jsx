// import React, { useContext, useEffect, useState } from "react";
// import { LanguageContext } from "@/context/LanguageContext";
// import styles from "./WhyChooseUs.module.css";
// import { apiCLient } from "@/lib/api-client";
// import { WHY_US_API } from "@/utils/constants";

// function WhyChooseUs() {
//   const { language } = useContext(LanguageContext);
//   const isRTL = language === "ar";
//   // const [data, setData] = useState(null);
//   // const [loading, setLoading] = useState(true);
//   // const [error, setError] = useState(null);

//   // useEffect(() => {
//   //   const fetchData = async () => {
//   //     try {
//   //       setLoading(true);
//   //       const response = await apiCLient.get(WHY_US_API);
//   //       setData(response.data.data);
//   //     } catch (err) {
//   //       setError(err.message);
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchData();
//   // }, []);

//   // if (loading) {
//   //   return (
//   //     <section className={styles.section}>
//   //       <div className="container">
//   //         <div className={styles.loading}>Loading...</div>
//   //       </div>
//   //     </section>
//   //   );
//   // }

//   // if (error) {
//   //   return (
//   //     <section className={styles.section}>
//   //       <div className="container">
//   //         <div className={styles.error}>Error: {error}</div>
//   //       </div>
//   //     </section>
//   //   );
//   // }

//   // Don't render if section is not visible
//   // if (!data?.is_visible_on_homepage) {
//   //   return null;
//   // }

//   // const { section_settings, features } = data;

//   return (
//     <section className={`${styles.section} ${isRTL ? styles.rtl : ""}`}>
//       <div className={`${styles.container} container`}>
//         <div className={`${styles.titleGroup} column center`}>
//           <h2 className={styles.title}>
//             {isRTL ? section_settings.title_ar : section_settings.title_en}
//           </h2>
//           <p className={styles.subtitle}>
//             {isRTL
//               ? section_settings.description_ar
//               : section_settings.description_en}
//           </p>
//         </div>
//         <div className={styles.featuresGrid}>
//           {features.map((feature) => (
//             <div key={feature.id} className={`${styles.featureCard} between`}>
//               <div className={`${styles.cardIconWrapper} center`}>
//                 <img
//                   src={feature.icon_url}
//                   alt={isRTL ? feature.title_ar : feature.title_en}
//                   className={styles.featureIcon}
//                 />
//               </div>
//               <div className={styles.cardText}>
//                 <h3 className={styles.cardTitle}>
//                   {isRTL ? feature.title_ar : feature.title_en}
//                 </h3>
//                 <p className={styles.cardDescription}>
//                   {isRTL ? feature.description_ar : feature.description_en}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default React.memo(WhyChooseUs);
