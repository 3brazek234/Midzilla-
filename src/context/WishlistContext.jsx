import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const storedWishlist = localStorage.getItem("wishlist");
    if (storedWishlist) {
      try {
        setWishlistItems(JSON.parse(storedWishlist));
      } catch (error) {
        console.error("Error parsing stored wishlist:", error);
        localStorage.removeItem("wishlist");
      }
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Add item to wishlist
  const addToWishlist = useCallback((product) => {
    setWishlistItems((prevItems) => {
      const isAlreadyInWishlist = prevItems.some(
        (item) => item.id === product.id
      );

      if (isAlreadyInWishlist) {
        return prevItems; // Don't add duplicates
      }

      return [...prevItems, { ...product, addedAt: new Date().toISOString() }];
    });
  }, []);

  // Remove item from wishlist
  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  }, []);

  // Toggle item in wishlist
  const toggleWishlist = useCallback((product) => {
    setWishlistItems((prevItems) => {
      const isInWishlist = prevItems.some((item) => item.id === product.id);

      if (isInWishlist) {
        return prevItems.filter((item) => item.id !== product.id);
      } else {
        return [
          ...prevItems,
          { ...product, addedAt: new Date().toISOString() },
        ];
      }
    });
  }, []);

  // Clear entire wishlist
  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
  }, []);

  // Check if item is in wishlist
  const isInWishlist = useCallback(
    (productId) => {
      return wishlistItems.some((item) => item.id === productId);
    },
    [wishlistItems]
  );

  // Get wishlist count
  const getWishlistCount = useCallback(() => {
    return wishlistItems.length;
  }, [wishlistItems]);

  // Move item from wishlist to cart
  const moveToCart = useCallback(
    (productId, addToCartFunction) => {
      const item = wishlistItems.find((item) => item.id === productId);
      if (item && addToCartFunction) {
        addToCartFunction(item, 1);
        removeFromWishlist(productId);
      }
    },
    [wishlistItems, removeFromWishlist]
  );

  // Memoized values
  const wishlistValues = useMemo(
    () => ({
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
      isInWishlist,
      getWishlistCount,
      moveToCart,
      wishlistCount: wishlistItems.length,
    }),
    [
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
      isInWishlist,
      getWishlistCount,
      moveToCart,
    ]
  );

  return (
    <WishlistContext.Provider value={wishlistValues}>
      {children}
    </WishlistContext.Provider>
  );
};
