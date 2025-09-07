import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./CartIcon.module.css";
import { CartContext2 } from "../../../../context/CartContext2";

export default function CartIcon({ onCartClick }) {
  const { itemCount } = useCart();
  const { isRTL } = useLanguage();
  const {cartItem}=useContext(CartContext2)

  const handleClick = (e) => {
    if (onCartClick) {
      onCartClick();
    }
  };

  return (
    <Link
      to="/cart"
      className={`${styles.cartIcon} ${isRTL ? styles.rtl : ""}`}
      aria-label={isRTL ? "عربة التسوق" : "Shopping Cart"}
      onClick={handleClick}
    >
      <div className={styles.iconWrapper}>
        <FaShoppingCart className={styles.icon} />
        {cartItem.length > 0 && <span className={styles.badge}>{cartItem.length}</span>}
      </div>

    </Link>
  ); 
}
