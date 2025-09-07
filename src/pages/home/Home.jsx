import Hero from "@/components/pagesComponent/Home/HeroSLider/Hero";
// import WhyChooseUs from "@/components/pagesComponent/Home/whyChooseUs/WhyChooseUs";
import ProductsCategory from "@/components/pagesComponent/Home/ProductsCategory/ProductsCategory";
import SpecialProducts from "@/components/pagesComponent/Home/SpecialProducts/SpecialProducts";
import CustomersReview from "@/components/pagesComponent/Home/CustomersReview/CustomersReview";
import MobileAppViewer from "@/components/pagesComponent/Home/MobileAppViewer/MobileAppViewer";
import StarsSystem from "@/components/pagesComponent/Home/StartSystem/StarsSystem";
import FAQ from "@/components/pagesComponent/Home/FAQ/FAQ";

import PaymentMethods from "../../components/pagesComponent/Home/PaymentMethods";
import Subscriptions from "../../components/pagesComponent/Home/subscriptions/Subscriptions";

export default function Home() {


  return (
    <>
      <Hero />
      {/* <WhyChooseUs /> */}
      <ProductsCategory />
      <SpecialProducts />
      <CustomersReview />
      <MobileAppViewer />
      <StarsSystem />
      <FAQ />
      <PaymentMethods />
      <Subscriptions/>
    </>
  );
}
