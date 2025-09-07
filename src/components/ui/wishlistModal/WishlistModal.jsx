import React, { useEffect, useCallback, useMemo, useContext } from "react";
import { useModal } from "@/context/ModalContext";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { FaHeart, FaShoppingCart, FaTimes, FaTrash } from "react-icons/fa";
import { AnimatePresence } from "framer-motion";
import styles from "./WishlistModal.module.css";
import { WishlistContext2 } from "../../../context/WishlistContext2";
import { CartContext2 } from "../../../context/CartContext2";


const WishlistItem = React.memo(({ item, onMoveToCart, onRemove, isRTL }) => {
  const handleMoveToCart = useCallback(() => {
    onMoveToCart(item);
  }, [item, onMoveToCart]);

  const handleRemove = useCallback(() => {
    onRemove(item.id);
  }, [item.id, onRemove]);

  return (
    <div className={`${styles.wishlistItem} row`}>
      <div className={styles.itemImage}>
        <span className={styles.itemIcon}>
          <img src={item.image} alt="img" />
        </span>
      </div>

      <div className={`${styles.itemDetails} column`}>
        <h4 className={styles.itemTitle}>{item.name}</h4>
        <p className={styles.itemPrice}>${item.price}</p>
      </div>

      <div className={`${styles.itemActions} row`}>
        <button
          className={`${styles.actionBtn} ${styles.cartBtn} btn-secondary`}
          onClick={handleMoveToCart}
          style={{fontSize:"10px"}}
       
          aria-label={isRTL ? "إضافة للسلة" : "Add to Cart"}
        >
          {isRTL ? "إضافة للسلة" : "Add to Cart"}
        </button>
        <button
          className={`${styles.actionBtn} ${styles.removeBtn}`}
          onClick={handleRemove}
          aria-label={isRTL ? "إزالة من المفضلة" : "Remove from Wishlist"}
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
});

WishlistItem.displayName = "WishlistItem";

const WishlistModal = () => {
  const { modal, closeModal } = useModal();
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isRTL, t } = useLanguage();
  const { wishlist,removeFromWishlist1 , clearWishlist1}=useContext(WishlistContext2)
  
  const isVisible = modal === "wishlist";

  // Memoized values for performance
  const wishlistTotal = useMemo(() => {
    return wishlist.reduce(
      (total, item) => total + parseFloat(item.price || 0),
      0
    );
  }, [wishlist]);

  const isEmpty = wishlist.length === 0;

  // Handle ESC key
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape" && isVisible) {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => document.removeEventListener("keydown", handleEscKey);
  }, [isVisible, closeModal]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isVisible]);

  const handleMoveToCart = useCallback(
    (item) => {
      addToCart(item);
      removeFromWishlist(item.id);
    },
    [addToCart, removeFromWishlist]
  );
  const handleClearWishlist = useCallback(() => {
    if (
      window.confirm(
        isRTL
          ? "هل تريد إزالة جميع العناصر من المفضلة؟"
          : "Are you sure you want to clear your wishlist?"
      )
    ) {
      clearWishlist();
    }
  }, [clearWishlist, isRTL]);

  const handleMoveAllToCart = useCallback(() => {
    wishlist.forEach((item) => {
      addToCart(item);
    });
    clearWishlist();
  }, [wishlist, addToCart, clearWishlist]);
  const {addCart} = useContext(CartContext2);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className={`${styles.overlay} center`} onClick={closeModal}>
          <div
            className={`${styles.modal} ${
              isRTL ? styles.rtl : ""
            } glass-effect gpu-accelerated column`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`${styles.header} between`}>
              <div className={`${styles.headerLeft} row`}>
                <FaHeart className={styles.headerIcon} />
                <h2 className={styles.title}>
                  {isRTL ? "قائمة المفضلة" : "Wishlist"}
                </h2>
                <span className={styles.itemCount}>
                  ({wishlistItems.length})
                </span>
              </div>

              <button
                className={styles.closeBtn}
                onClick={closeModal}
                aria-label={isRTL ? "إغلاق" : "Close"}
              >
                <FaTimes />
              </button>
            </div>

            {/* Content */}
            <div className={styles.content}>
              {isEmpty ? (
                <div className={`${styles.emptyState} center column`}>
                  <div className={styles.emptyIcon}>💝</div>
                  <h3>
                    {isRTL ? "قائمة المفضلة فارغة" : "Your wishlist is empty"}
                  </h3>
                  <p className={styles.emptyText}>
                    {isRTL
                      ? "ابدأ بإضافة العناصر التي تحبها إلى قائمة المفضلة"
                      : "Start adding items you love to your wishlist"}
                  </p>
                </div>
              ) : (
                <>
                  {/* Actions Bar */}
                  <div className={`${styles.actionsBar} between`}>
                    <div className={styles.totalInfo}>
                      <span className={styles.totalLabel}>
                        {isRTL ? "المجموع:" : "Total:"}
                      </span>
                      <span className={styles.totalAmount}>
                        ${wishlistTotal.toFixed(2)}
                      </span>
                    </div>

                    <div className={`${styles.actions} row`}>
                      <button
                        className={`${styles.bulkBtn} btn-primary`}
                        onClick={handleMoveAllToCart}
                        // style={{bac:"white"}}
                      >
                        <FaShoppingCart />
                        {isRTL ? "إضافة الكل للسلة" : "Add All to Cart"}
                      </button>

                      <button
                        className={`${styles.clearBtn} btn-secondary`}
                        onClick={clearWishlist1}
                      >
                        <FaTrash />
                        {isRTL ? "مسح الكل" : "Clear All"}
                      </button>
                    </div>
                  </div>

                  {/* Wishlist Items */}
                  <div className={styles.itemsList}>
                    {wishlist.map((item) => (
                      <WishlistItem
                        key={item.id}
                        item={item}
                        onMoveToCart={addCart}
                        onRemove={removeFromWishlist1}
                        isRTL={isRTL}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default WishlistModal;
