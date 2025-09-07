import { createContext, useEffect, useState } from "react";

export const WishlistContext2 = createContext();

export const WishlistProvider2 = ({ children }) => {
  const getProducts = () => {
    try {
      const product = localStorage.getItem("wishlists");
      return product ? JSON.parse(product) : [];
    } catch {
      console.error("Error parsing stored products:", error);
      return [];
    }
  };
  const [wishlist, setWishList] = useState(getProducts());
  const [isAdd,setIsAdd]=useState(false)

  useEffect(() => {
    localStorage.setItem("wishlists", JSON.stringify(wishlist));
  }, [wishlist]);

  const addWishList = (product) => {
    // Remove icon property before saving
    const { icon, ...productWithoutIcon } = product;
    setWishList((prev) => {
      const exist = prev.find((item) => item.id == product.id);
      const wishlistData = exist ? prev : [...prev, productWithoutIcon];
      setIsAdd(true)
      localStorage.setItem("wishlists", JSON.stringify(wishlistData));
      return wishlistData; 
    });
  };

  const removeFromWishlist = (id) => {
    setWishList((prev) => {
      setIsAdd(false)
      const updated = prev.filter(item => item.id !== id);
      localStorage.setItem("wishlists", JSON.stringify(updated));
      return updated;
    });
  };

  const clearWishlist1 = () => {
    setIsAdd(false)

    setWishList([]);
    localStorage.setItem("wishlists", JSON.stringify([]));
  };

  return (
    <WishlistContext2.Provider value={{ addWishList, wishlist, isAdd,removeFromWishlist, clearWishlist1 }}>
      {children}
    </WishlistContext2.Provider>
  );
};
