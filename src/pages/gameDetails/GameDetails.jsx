import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import styles from "./GameDetails.module.css";

// Extended games data with more details
const gamesDetailedData = {
  1: {
    id: 1,
    name: "Call of Duty: Warzone",
    nameAr: "كول أوف ديوتي: وارزون",
    category: "pc",
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    rating: 4.5,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "Battle Royale",
    genreAr: "باتل رويال",
    developer: "Activision",
    developerAr: "أكتيفيجن",
    releaseDate: "2020-03-10",
    releaseDateAr: "10 مارس 2020",
    description:
      "Experience the ultimate battle royale with stunning graphics and intense gameplay. Fight for survival in this massive multiplayer experience.",
    descriptionAr:
      "استمتع بتجربة الباتل رويال النهائية مع رسومات مذهلة وأسلوب لعب مثير. قاتل من أجل البقاء في هذه التجربة الضخمة متعددة اللاعبين.",
    longDescription:
      "Call of Duty: Warzone is a free-to-play battle royale video game developed by Infinity Ward and Raven Software, and published by Activision. The game features cross-platform play and a shared progression system with the 2019 title Call of Duty: Modern Warfare.",
    longDescriptionAr:
      "كول أوف ديوتي: وارزون هي لعبة فيديو باتل رويال مجانية طورتها إنفينيتي وارد وريفين سوفتوير، ونشرتها أكتيفيجن. تتميز اللعبة باللعب عبر المنصات ونظام تقدم مشترك مع لعبة كول أوف ديوتي: مودرن وارفير 2019.",
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
    ],
    tags: ["Action", "Multiplayer", "Shooter", "Battle Royale"],
    tagsAr: ["أكشن", "متعدد اللاعبين", "إطلاق نار", "باتل رويال"],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i3-4340 / AMD FX-6300",
        memory: "8 GB RAM",
        graphics: "NVIDIA GeForce GTX 670 / AMD Radeon HD 7950",
        storage: "175 GB available space",
      },
      recommended: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-2500K / AMD Ryzen R5 1600X",
        memory: "12 GB RAM",
        graphics: "NVIDIA GeForce GTX 970 / AMD Radeon R9 390",
        storage: "175 GB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "ويندوز 10 64-بت",
        processor: "Intel Core i3-4340 / AMD FX-6300",
        memory: "8 جيجابايت رام",
        graphics: "NVIDIA GeForce GTX 670 / AMD Radeon HD 7950",
        storage: "175 جيجابايت مساحة متاحة",
      },
      recommended: {
        os: "ويندوز 10 64-بت",
        processor: "Intel Core i5-2500K / AMD Ryzen R5 1600X",
        memory: "12 جيجابايت رام",
        graphics: "NVIDIA GeForce GTX 970 / AMD Radeon R9 390",
        storage: "175 جيجابايت مساحة متاحة",
      },
    },
    features: [
      "Cross-platform gameplay",
      "150 players battle royale",
      "Regular content updates",
      "Realistic weapon mechanics",
      "Squad-based gameplay",
    ],
    featuresAr: [
      "لعب عبر المنصات",
      "باتل رويال 150 لاعب",
      "تحديثات محتوى منتظمة",
      "آليات أسلحة واقعية",
      "لعب جماعي",
    ],
  },
  2: {
    id: 2,
    name: "PUBG Mobile",
    nameAr: "ببجي موبايل",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    rating: 4.2,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "Battle Royale",
    genreAr: "باتل رويال",
    developer: "PUBG Corporation",
    developerAr: "مؤسسة ببجي",
    releaseDate: "2018-03-19",
    releaseDateAr: "19 مارس 2018",
    description:
      "The world's most popular mobile battle royale game with millions of players worldwide.",
    descriptionAr:
      "لعبة الباتل رويال الأكثر شعبية في العالم مع ملايين اللاعبين حول العالم.",
    longDescription:
      "PUBG MOBILE is the FREE battle royale shooter that chosen by over 1 billion players worldwide. Extreme battles in 10-minute matches, play anytime, anywhere!",
    longDescriptionAr:
      "ببجي موبايل هي لعبة باتل رويال مجانية اختارها أكثر من مليار لاعب حول العالم. معارك شديدة في مباريات 10 دقائق، العب في أي وقت وأي مكان!",
    images: [
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
    ],
    tags: ["Action", "Mobile", "Free", "Battle Royale"],
    tagsAr: ["أكشن", "موبايل", "مجاني", "باتل رويال"],
    systemRequirements: {
      minimum: {
        os: "Android 5.1.1 / iOS 9.0",
        processor: "1.8 GHz Octa-core",
        memory: "3 GB RAM",
        graphics: "Adreno 530 / Mali-G71 MP8",
        storage: "2 GB available space",
      },
      recommended: {
        os: "Android 8.0 / iOS 12.0",
        processor: "2.4 GHz Octa-core",
        memory: "6 GB RAM",
        graphics: "Adreno 640 / Mali-G76 MP12",
        storage: "4 GB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "أندرويد 5.1.1 / iOS 9.0",
        processor: "1.8 جيجاهرتز ثماني النواة",
        memory: "3 جيجابايت رام",
        graphics: "Adreno 530 / Mali-G71 MP8",
        storage: "2 جيجابايت مساحة متاحة",
      },
      recommended: {
        os: "أندرويد 8.0 / iOS 12.0",
        processor: "2.4 جيجاهرتز ثماني النواة",
        memory: "6 جيجابايت رام",
        graphics: "Adreno 640 / Mali-G76 MP12",
        storage: "4 جيجابايت مساحة متاحة",
      },
    },
    features: [
      "100 players battle royale",
      "Multiple game modes",
      "Regular updates and events",
      "Customizable controls",
      "Social features",
    ],
    featuresAr: [
      "باتل رويال 100 لاعب",
      "أنماط لعب متعددة",
      "تحديثات وفعاليات منتظمة",
      "تحكم قابل للتخصيص",
      "ميزات اجتماعية",
    ],
  },
  3: {
    id: 3,
    name: "Genshin Impact",
    nameAr: "جينشين إمباكت",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    rating: 4.6,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "RPG",
    genreAr: "آر بي جي",
    developer: "miHoYo",
    developerAr: "مايهويو",
    releaseDate: "2020-09-28",
    releaseDateAr: "28 سبتمبر 2020",
    description:
      "An open-world adventure RPG with stunning visuals and elemental combat.",
    descriptionAr: "لعبة مغامرة عالم مفتوح مع مرئيات مذهلة وقتال عنصري.",
    longDescription:
      "Genshin Impact is an open-world action RPG that takes you on a journey across Teyvat. In this vast world, you can explore seven nations, meet a diverse cast of characters with unique personalities and abilities, and unravel the countless mysteries that Teyvat holds.",
    longDescriptionAr:
      "جينشين إمباكت هي لعبة أكشن آر بي جي عالم مفتوح تأخذك في رحلة عبر تيفات. في هذا العالم الواسع، يمكنك استكشاف سبع دول، ومقابلة مجموعة متنوعة من الشخصيات ذات الشخصيات والقدرات الفريدة، وكشف الألغاز التي لا تعد ولا تحصى التي تحتويها تيفات.",
    images: [
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
    ],
    tags: ["RPG", "Open World", "Free", "Anime"],
    tagsAr: ["آر بي جي", "عالم مفتوح", "مجاني", "أنمي"],
    systemRequirements: {
      minimum: {
        os: "Android 7.0 / iOS 9.0",
        processor: "ARM64",
        memory: "3 GB RAM",
        graphics: "Adreno 530, Mali-G71 MP8",
        storage: "8 GB available space",
      },
      recommended: {
        os: "Android 8.1 / iOS 11.0",
        processor: "Snapdragon 845",
        memory: "4 GB RAM",
        graphics: "Adreno 630, Mali-G76 MP12",
        storage: "8 GB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "أندرويد 7.0 / iOS 9.0",
        processor: "ARM64",
        memory: "3 جيجابايت رام",
        graphics: "Adreno 530, Mali-G71 MP8",
        storage: "8 جيجابايت مساحة متاحة",
      },
      recommended: {
        os: "أندرويد 8.1 / iOS 11.0",
        processor: "Snapdragon 845",
        memory: "4 جيجابايت رام",
        graphics: "Adreno 630, Mali-G76 MP12",
        storage: "8 جيجابايت مساحة متاحة",
      },
    },
    features: [
      "Open world exploration",
      "Elemental combat system",
      "Co-op multiplayer",
      "Regular content updates",
      "Gacha system",
    ],
    featuresAr: [
      "استكشاف العالم المفتوح",
      "نظام قتال عنصري",
      "لعب تعاوني متعدد",
      "تحديثات محتوى منتظمة",
      "نظام جاتشا",
    ],
  },
  4: {
    id: 4,
    name: "Cyberpunk 2077",
    nameAr: "سايبربانك 2077",
    category: "pc",
    price: 39.99,
    originalPrice: 59.99,
    discount: 33,
    rating: 4.1,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "Action RPG",
    genreAr: "أكشن آر بي جي",
    developer: "CD Projekt RED",
    developerAr: "سي دي بروجكت ريد",
    releaseDate: "2020-12-10",
    releaseDateAr: "10 ديسمبر 2020",
    description: "An open-world, action-adventure story set in Night City.",
    descriptionAr: "قصة مغامرة أكشن عالم مفتوح تدور في مدينة الليل.",
    longDescription:
      "Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.",
    longDescriptionAr:
      "سايبربانك 2077 هي قصة مغامرة أكشن عالم مفتوح تدور في مدينة الليل، وهي مدينة عملاقة مهووسة بالسلطة والبريق وتعديل الجسم. تلعب دور في، مرتزق خارج عن القانون يسعى وراء غرسة فريدة من نوعها هي مفتاح الخلود.",
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
    ],
    tags: ["RPG", "Open World", "Cyberpunk", "Mature"],
    tagsAr: ["آر بي جي", "عالم مفتوح", "سايبربانك", "للبالغين"],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-3570K / AMD FX-8310",
        memory: "8 GB RAM",
        graphics: "NVIDIA GeForce GTX 780 / AMD Radeon RX 470",
        storage: "70 GB available space",
      },
      recommended: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i7-4790 / AMD Ryzen 3 3200G",
        memory: "12 GB RAM",
        graphics: "NVIDIA GeForce GTX 1060 / AMD Radeon R9 Fury",
        storage: "70 GB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "ويندوز 10 64-بت",
        processor: "Intel Core i5-3570K / AMD FX-8310",
        memory: "8 جيجابايت رام",
        graphics: "NVIDIA GeForce GTX 780 / AMD Radeon RX 470",
        storage: "70 جيجابايت مساحة متاحة",
      },
      recommended: {
        os: "ويندوز 10 64-بت",
        processor: "Intel Core i7-4790 / AMD Ryzen 3 3200G",
        memory: "12 جيجابايت رام",
        graphics: "NVIDIA GeForce GTX 1060 / AMD Radeon R9 Fury",
        storage: "70 جيجابايت مساحة متاحة",
      },
    },
    features: [
      "Deep character customization",
      "Multiple story paths",
      "Advanced AI enemies",
      "Weapon crafting system",
      "Vehicle customization",
    ],
    featuresAr: [
      "تخصيص شخصية عميق",
      "مسارات قصة متعددة",
      "أعداء ذكاء اصطناعي متقدم",
      "نظام صناعة الأسلحة",
      "تخصيص المركبات",
    ],
  },
  5: {
    id: 5,
    name: "Minecraft",
    nameAr: "ماين كرافت",
    category: "pc",
    price: 26.95,
    originalPrice: 26.95,
    discount: 0,
    rating: 4.8,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "Sandbox",
    genreAr: "صندوق رمل",
    developer: "Mojang Studios",
    developerAr: "موجانغ ستوديوز",
    releaseDate: "2011-11-18",
    releaseDateAr: "18 نوفمبر 2011",
    description: "A sandbox game where you can build, explore, and survive.",
    descriptionAr:
      "لعبة صندوق رمل حيث يمكنك البناء والاستكشاف والبقاء على قيد الحياة.",
    longDescription:
      "Minecraft is a sandbox video game developed by Mojang Studios. In Minecraft, players explore a blocky, procedurally-generated 3D world with virtually infinite terrain, and may discover and extract raw materials, craft tools and items, and build structures or earthworks.",
    longDescriptionAr:
      "ماين كرافت هي لعبة فيديو صندوق رمل طورتها موجانغ ستوديوز. في ماين كرافت، يستكشف اللاعبون عالماً ثلاثي الأبعاد مكون من كتل ومولد إجرائياً مع تضاريس لا نهائية تقريباً، وقد يكتشفون ويستخرجون المواد الخام، ويصنعون الأدوات والعناصر، ويبنون الهياكل أو الأعمال الترابية.",
    images: [
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
    ],
    tags: ["Sandbox", "Building", "Creative", "Multiplayer"],
    tagsAr: ["صندوق رمل", "بناء", "إبداعي", "متعدد اللاعبين"],
    systemRequirements: {
      minimum: {
        os: "Windows 7 or newer",
        processor: "Intel Core i3-3210 / AMD A8-7600 APU",
        memory: "4 GB RAM",
        graphics: "Intel HD Graphics 4000 / AMD Radeon R5",
        storage: "4 GB available space",
      },
      recommended: {
        os: "Windows 10",
        processor: "Intel Core i5-4690 / AMD A10-7800 APU",
        memory: "8 GB RAM",
        graphics: "GeForce 700 Series / AMD Radeon Rx 200",
        storage: "4 GB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "ويندوز 7 أو أحدث",
        processor: "Intel Core i3-3210 / AMD A8-7600 APU",
        memory: "4 جيجابايت رام",
        graphics: "Intel HD Graphics 4000 / AMD Radeon R5",
        storage: "4 جيجابايت مساحة متاحة",
      },
      recommended: {
        os: "ويندوز 10",
        processor: "Intel Core i5-4690 / AMD A10-7800 APU",
        memory: "8 جيجابايت رام",
        graphics: "GeForce 700 Series / AMD Radeon Rx 200",
        storage: "4 جيجابايت مساحة متاحة",
      },
    },
    features: [
      "Infinite world generation",
      "Creative and survival modes",
      "Multiplayer support",
      "Mod support",
      "Cross-platform play",
    ],
    featuresAr: [
      "توليد عالم لا نهائي",
      "أنماط إبداعية وبقاء",
      "دعم متعدد اللاعبين",
      "دعم التعديلات",
      "لعب عبر المنصات",
    ],
  },
  6: {
    id: 6,
    name: "Among Us",
    nameAr: "أمونغ آس",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    rating: 4.3,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "Social Deduction",
    genreAr: "استنتاج اجتماعي",
    developer: "InnerSloth",
    developerAr: "إنرسلوث",
    releaseDate: "2018-06-15",
    releaseDateAr: "15 يونيو 2018",
    description:
      "A multiplayer social deduction game with crewmates and impostors.",
    descriptionAr:
      "لعبة استنتاج اجتماعي متعددة اللاعبين مع أعضاء الطاقم والمحتالين.",
    longDescription:
      "Among Us is a 2018 online multiplayer social deduction game developed and published by American game studio InnerSloth. The game takes place in a space-themed setting, in which players each take on one of two roles, most being Crewmates, and the rest being Impostors.",
    longDescriptionAr:
      "أمونغ آس هي لعبة استنتاج اجتماعي متعددة اللاعبين عبر الإنترنت لعام 2018 طورتها ونشرتها استوديو الألعاب الأمريكي إنرسلوث. تدور اللعبة في بيئة فضائية، حيث يأخذ كل لاعب أحد دورين، معظمهم أعضاء طاقم، والباقي محتالون.",
    images: [
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
    ],
    tags: ["Social", "Multiplayer", "Free", "Casual"],
    tagsAr: ["اجتماعي", "متعدد اللاعبين", "مجاني", "عادي"],
    systemRequirements: {
      minimum: {
        os: "Android 4.2 / iOS 10.0",
        processor: "1 GHz",
        memory: "1 GB RAM",
        graphics: "OpenGL ES 2.0",
        storage: "250 MB available space",
      },
      recommended: {
        os: "Android 7.0 / iOS 12.0",
        processor: "1.5 GHz",
        memory: "2 GB RAM",
        graphics: "OpenGL ES 3.0",
        storage: "250 MB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "أندرويد 4.2 / iOS 10.0",
        processor: "1 جيجاهرتز",
        memory: "1 جيجابايت رام",
        graphics: "OpenGL ES 2.0",
        storage: "250 ميجابايت مساحة متاحة",
      },
      recommended: {
        os: "أندرويد 7.0 / iOS 12.0",
        processor: "1.5 جيجاهرتز",
        memory: "2 جيجابايت رام",
        graphics: "OpenGL ES 3.0",
        storage: "250 ميجابايت مساحة متاحة",
      },
    },
    features: [
      "4-15 player multiplayer",
      "Customizable characters",
      "Multiple maps",
      "Voice chat support",
      "Quick match system",
    ],
    featuresAr: [
      "متعدد اللاعبين 4-15",
      "شخصيات قابلة للتخصيص",
      "خرائط متعددة",
      "دعم الدردشة الصوتية",
      "نظام مباراة سريعة",
    ],
  },
  7: {
    id: 7,
    name: "Valorant",
    nameAr: "فالورانت",
    category: "pc",
    price: 0,
    originalPrice: 0,
    discount: 0,
    rating: 4.4,
    platform: "PC",
    platformAr: "كمبيوتر",
    genre: "Tactical Shooter",
    genreAr: "إطلاق نار تكتيكي",
    developer: "Riot Games",
    developerAr: "رايت جيمز",
    releaseDate: "2020-06-02",
    releaseDateAr: "2 يونيو 2020",
    description:
      "A character-based 5v5 tactical shooter with unique agent abilities.",
    descriptionAr: "لعبة إطلاق نار تكتيكية 5 ضد 5 مع قدرات فريدة للشخصيات.",
    longDescription:
      "Valorant is a free-to-play first-person hero shooter developed and published by Riot Games, for Microsoft Windows. Teased under the codename Project A in October 2019, the game began a closed beta period with limited access on April 7, 2020, followed by an official launch on June 2, 2020.",
    longDescriptionAr:
      "فالورانت هي لعبة إطلاق نار بطولية مجانية من منظور الشخص الأول طورتها ونشرتها رايت جيمز لمايكروسوفت ويندوز. تم الإعلان عنها تحت الاسم الرمزي مشروع أ في أكتوبر 2019، بدأت اللعبة فترة بيتا مغلقة مع وصول محدود في 7 أبريل 2020، تلاها إطلاق رسمي في 2 يونيو 2020.",
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
    ],
    tags: ["Shooter", "Tactical", "Competitive", "Free"],
    tagsAr: ["إطلاق نار", "تكتيكي", "تنافسي", "مجاني"],
    systemRequirements: {
      minimum: {
        os: "Windows 7/8/10 64-bit",
        processor: "Intel Core 2 Duo E8400",
        memory: "4 GB RAM",
        graphics: "Intel HD 4000",
        storage: "8 GB available space",
      },
      recommended: {
        os: "Windows 7/8/10 64-bit",
        processor: "Intel i3-4150",
        memory: "4 GB RAM",
        graphics: "Geforce GT 730",
        storage: "8 GB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "ويندوز 7/8/10 64-بت",
        processor: "Intel Core 2 Duo E8400",
        memory: "4 جيجابايت رام",
        graphics: "Intel HD 4000",
        storage: "8 جيجابايت مساحة متاحة",
      },
      recommended: {
        os: "ويندوز 7/8/10 64-بت",
        processor: "Intel i3-4150",
        memory: "4 جيجابايت رام",
        graphics: "Geforce GT 730",
        storage: "8 جيجابايت مساحة متاحة",
      },
    },
    features: [
      "5v5 competitive matches",
      "Unique agent abilities",
      "Precise gunplay",
      "Anti-cheat system",
      "Ranked competitive mode",
    ],
    featuresAr: [
      "مباريات تنافسية 5 ضد 5",
      "قدرات عميل فريدة",
      "لعب إطلاق نار دقيق",
      "نظام مكافحة الغش",
      "نمط تنافسي مصنف",
    ],
  },
  8: {
    id: 8,
    name: "Clash Royale",
    nameAr: "كلاش رويال",
    category: "mobile",
    price: 0,
    originalPrice: 0,
    discount: 0,
    rating: 4.0,
    platform: "Mobile",
    platformAr: "موبايل",
    genre: "Strategy",
    genreAr: "استراتيجية",
    developer: "Supercell",
    developerAr: "سوبرسيل",
    releaseDate: "2016-03-02",
    releaseDateAr: "2 مارس 2016",
    description:
      "Real-time strategy game with cards and tower defense elements.",
    descriptionAr:
      "لعبة استراتيجية في الوقت الفعلي مع بطاقات وعناصر الدفاع عن البرج.",
    longDescription:
      "Clash Royale is a real-time strategy video game developed and published by Supercell. The game combines elements from collectible card games, tower defense, and multiplayer online battle arena. The game was released globally on March 2, 2016.",
    longDescriptionAr:
      "كلاش رويال هي لعبة فيديو استراتيجية في الوقت الفعلي طورتها ونشرتها سوبرسيل. تجمع اللعبة عناصر من ألعاب البطاقات القابلة للجمع والدفاع عن البرج وساحة معركة متعددة اللاعبين عبر الإنترنت. تم إصدار اللعبة عالمياً في 2 مارس 2016.",
    images: [
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
    ],
    tags: ["Strategy", "Cards", "Real-time", "Competitive"],
    tagsAr: ["استراتيجية", "بطاقات", "وقت فعلي", "تنافسي"],
    systemRequirements: {
      minimum: {
        os: "Android 5.0 / iOS 9.0",
        processor: "1.5 GHz",
        memory: "2 GB RAM",
        graphics: "Adreno 405, Mali-T720",
        storage: "3 GB available space",
      },
      recommended: {
        os: "Android 7.0 / iOS 11.0",
        processor: "2.0 GHz",
        memory: "3 GB RAM",
        graphics: "Adreno 530, Mali-G71",
        storage: "3 GB available space",
      },
    },
    systemRequirementsAr: {
      minimum: {
        os: "أندرويد 5.0 / iOS 9.0",
        processor: "1.5 جيجاهرتز",
        memory: "2 جيجابايت رام",
        graphics: "Adreno 405, Mali-T720",
        storage: "3 جيجابايت مساحة متاحة",
      },
      recommended: {
        os: "أندرويد 7.0 / iOS 11.0",
        processor: "2.0 جيجاهرتز",
        memory: "3 جيجابايت رام",
        graphics: "Adreno 530, Mali-G71",
        storage: "3 جيجابايت مساحة متاحة",
      },
    },
    features: [
      "Real-time card battles",
      "Clan system",
      "Tournament mode",
      "Card collection and upgrade",
      "Global leaderboards",
    ],
    featuresAr: [
      "معارك بطاقات في الوقت الفعلي",
      "نظام العشيرة",
      "نمط البطولة",
      "جمع وترقية البطاقات",
      "لوحات المتصدرين العالمية",
    ],
  },
};

export default function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const { language, isRTL } = useLanguage();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedTab, setSelectedTab] = useState("description");

  const game = gamesDetailedData[id];

  // Redirect if game not found
  useEffect(() => {
    if (!game) {
      navigate("/games");
    }
  }, [game, navigate]);

  if (!game) {
    return null;
  }

  // Translations
  const translations = {
    backToGames: {
      en: "← Back to Games",
      ar: "← العودة للألعاب",
    },
    buyNow: {
      en: "Buy Now",
      ar: "اشتري الآن",
    },
    download: {
      en: "Download Free",
      ar: "تحميل مجاني",
    },
    addToCart: {
      en: "Add to Cart",
      ar: "أضف للسلة",
    },
    developer: {
      en: "Developer:",
      ar: "المطور:",
    },
    releaseDate: {
      en: "Release Date:",
      ar: "تاريخ الإصدار:",
    },
    genre: {
      en: "Genre:",
      ar: "النوع:",
    },
    platform: {
      en: "Platform:",
      ar: "المنصة:",
    },
    tabs: {
      description: {
        en: "Description",
        ar: "الوصف",
      },
      systemReqs: {
        en: "System Requirements",
        ar: "متطلبات النظام",
      },
      features: {
        en: "Features",
        ar: "المميزات",
      },
    },
    systemReqsLabels: {
      minimum: {
        en: "Minimum Requirements",
        ar: "الحد الأدنى للمتطلبات",
      },
      recommended: {
        en: "Recommended Requirements",
        ar: "المتطلبات الموصى بها",
      },
      os: {
        en: "Operating System:",
        ar: "نظام التشغيل:",
      },
      processor: {
        en: "Processor:",
        ar: "المعالج:",
      },
      memory: {
        en: "Memory:",
        ar: "الذاكرة:",
      },
      graphics: {
        en: "Graphics:",
        ar: "كارت الشاشة:",
      },
      storage: {
        en: "Storage:",
        ar: "التخزين:",
      },
    },
  };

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
      className={`${styles.gameDetails} ${
        isDarkMode ? styles.dark : styles.light
      } ${isRTL ? styles.rtl : styles.ltr}`}
    >
      {/* Back Button */}
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => navigate("/games")}>
          {isRTL ? "→" : "←"} {translations.backToGames[language].slice(2)}
        </button>
      </div>

      {/* Game Header */}
      <div className={styles.gameHeader}>
        <div className={styles.container}>
          <div className={styles.headerContent}>
            {/* Game Images */}
            <div className={styles.imagesSection}>
              <div className={styles.mainImage}>
                <img
                  src={game.images[selectedImage]}
                  alt={language === "ar" ? game.nameAr : game.name}
                  className={styles.selectedImage}
                />
                {game.discount > 0 && (
                  <div className={styles.discountBadge}>-{game.discount}%</div>
                )}
                <div className={styles.platformBadge}>
                  {language === "ar" ? game.platformAr : game.platform}
                </div>
              </div>

              <div className={styles.thumbnails}>
                {game.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Screenshot ${index + 1}`}
                    className={`${styles.thumbnail} ${
                      selectedImage === index ? styles.active : ""
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Game Info */}
            <div className={styles.gameInfo}>
              <h1 className={styles.gameName}>
                {language === "ar" ? game.nameAr : game.name}
              </h1>

              <div className={styles.rating}>
                {renderStars(game.rating)}
                <span className={styles.ratingValue}>({game.rating})</span>
              </div>

              <div className={styles.gameMetadata}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>
                    {translations.developer[language]}
                  </span>
                  <span className={styles.metaValue}>
                    {language === "ar" ? game.developerAr : game.developer}
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>
                    {translations.releaseDate[language]}
                  </span>
                  <span className={styles.metaValue}>
                    {language === "ar" ? game.releaseDateAr : game.releaseDate}
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>
                    {translations.genre[language]}
                  </span>
                  <span className={styles.metaValue}>
                    {language === "ar" ? game.genreAr : game.genre}
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>
                    {translations.platform[language]}
                  </span>
                  <span className={styles.metaValue}>
                    {language === "ar" ? game.platformAr : game.platform}
                  </span>
                </div>
              </div>

              <div className={styles.tags}>
                {(language === "ar" ? game.tagsAr : game.tags).map(
                  (tag, index) => (
                    <span key={index} className={styles.tag}>
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className={styles.pricing}>
                {game.price === 0 ? (
                  <span className={styles.freePrice}>FREE</span>
                ) : (
                  <div className={styles.priceContainer}>
                    <span className={styles.currentPrice}>${game.price}</span>
                    {game.originalPrice > game.price && (
                      <span className={styles.originalPrice}>
                        ${game.originalPrice}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className={styles.actions}>
                <button className={styles.primaryBtn}>
                  {game.price === 0
                    ? translations.download[language]
                    : translations.buyNow[language]}
                </button>
                {game.price > 0 && (
                  <button className={styles.secondaryBtn}>
                    {translations.addToCart[language]}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Game Details Tabs */}
      <div className={styles.detailsSection}>
        <div className={styles.container}>
          {/* Tabs Navigation */}
          <div className={styles.tabsNav}>
            {Object.entries(translations.tabs).map(([key, value]) => (
              <button
                key={key}
                className={`${styles.tabBtn} ${
                  selectedTab === key ? styles.active : ""
                }`}
                onClick={() => setSelectedTab(key)}
              >
                {value[language]}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className={styles.tabContent}>
            {selectedTab === "description" && (
              <div className={styles.descriptionTab}>
                <h3 className={styles.tabTitle}>
                  {translations.tabs.description[language]}
                </h3>
                <p className={styles.shortDesc}>
                  {language === "ar" ? game.descriptionAr : game.description}
                </p>
                <p className={styles.longDesc}>
                  {language === "ar"
                    ? game.longDescriptionAr
                    : game.longDescription}
                </p>
              </div>
            )}

            {selectedTab === "systemReqs" && (
              <div className={styles.systemReqsTab}>
                <h3 className={styles.tabTitle}>
                  {translations.tabs.systemReqs[language]}
                </h3>
                <div className={styles.reqsContainer}>
                  <div className={styles.reqsColumn}>
                    <h4 className={styles.reqsTitle}>
                      {translations.systemReqsLabels.minimum[language]}
                    </h4>
                    <div className={styles.reqsList}>
                      {Object.entries(
                        language === "ar"
                          ? game.systemRequirementsAr.minimum
                          : game.systemRequirements.minimum
                      ).map(([key, value]) => (
                        <div key={key} className={styles.reqItem}>
                          <span className={styles.reqLabel}>
                            {translations.systemReqsLabels[key][language]}
                          </span>
                          <span className={styles.reqValue}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={styles.reqsColumn}>
                    <h4 className={styles.reqsTitle}>
                      {translations.systemReqsLabels.recommended[language]}
                    </h4>
                    <div className={styles.reqsList}>
                      {Object.entries(
                        language === "ar"
                          ? game.systemRequirementsAr.recommended
                          : game.systemRequirements.recommended
                      ).map(([key, value]) => (
                        <div key={key} className={styles.reqItem}>
                          <span className={styles.reqLabel}>
                            {translations.systemReqsLabels[key][language]}
                          </span>
                          <span className={styles.reqValue}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedTab === "features" && (
              <div className={styles.featuresTab}>
                <h3 className={styles.tabTitle}>
                  {translations.tabs.features[language]}
                </h3>
                <ul className={styles.featuresList}>
                  {(language === "ar" ? game.featuresAr : game.features).map(
                    (feature, index) => (
                      <li key={index} className={styles.featureItem}>
                        <span className={styles.featureIcon}>✓</span>
                        {feature}
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
