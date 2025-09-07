import React from "react";
import ResponsiveNav from "../common/nav/responsiveNave/ResponsiveNav";
import Footer from "../common/footer/Footer";
import { Outlet } from "react-router-dom";
import LoginModal from "@/components/ui/LoginModal/LoginModal";
import RegisterModal from "@/components/ui/registerModal/RegisterModal";
import SearchModal from "@/components/ui/searchModal/SearchModal";
import WishlistModal from "@/components/ui/wishlistModal/WishlistModal";
import { ProfileModal } from "@/components/ui/profile";
import { ResetPasswordModal } from "@/components/ui/resetPassword";
import ScrollToTop from "../common/ScrollToTop";
import ThemePerformanceOptimizer from "../common/ThemePerformanceOptimizer";

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <ThemePerformanceOptimizer />
      <ResponsiveNav />
      <LoginModal />
      <RegisterModal />
      <SearchModal />
      <WishlistModal />
      <ProfileModal />
      <ResetPasswordModal />
      <main style={{ paddingTop: "80px" }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
