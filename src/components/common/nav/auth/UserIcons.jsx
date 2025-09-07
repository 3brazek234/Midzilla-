import React from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useModal } from "@/context/ModalContext";
import { FaUser, FaHeart } from "react-icons/fa";
import styles from "./UserIcons.module.css";

const UserIcons = React.memo(() => {
  const { t, isRTL } = useContext(LanguageContext);
  const { user } = useAuth();
  const { wishlistCount } = useWishlist();
  const { openModal } = useModal();

  return (
    <div className={`${styles.userIcons} ${isRTL ? styles.rtl : ""} row`}>
      {/* Wishlist Icon */}
      <Link
        to="/wishlist"
        className={styles.iconLink}
        onClick={(e) => {
          e.preventDefault();
          openModal("wishlist");
        }}
      >
        <div className={styles.iconWrapper}>
          <FaHeart className={styles.icon} />
          {wishlistCount > 0 && (
            <span className={styles.badge}>{wishlistCount}</span>
          )}
        </div>
      </Link>

      {/* Profile Icon */}
      <button
        className={styles.iconLink}
        onClick={() => openModal("profile")}
        aria-label={isRTL ? "الملف الشخصي" : "Profile"}
      >
        <div className={styles.iconWrapper}>
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className={styles.avatar} />
          ) : (
            <FaUser className={styles.icon} />
          )}
        </div>
      </button>
    </div>
  );
});

UserIcons.displayName = "UserIcons";

export default UserIcons;
