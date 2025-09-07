import { removeItem } from "framer-motion";
import { Children, createContext, useState } from "react";
import { toast } from "react-toastify";
import { LanguageContext } from "./LanguageContext";

export const CartContext2 = createContext();
export const CartProvider2 = ({ children }) => {

  
  const getStoredProducts = () => {
    try {
      const stored = localStorage.getItem("products");
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Error parsing stored products:", error);
      return [];
    }
  };

  const [cartItem, setCartItem] = useState(getStoredProducts());

  const addCart = (product) => {
    setCartItem((prev) => {
      const isExist = prev?.find((item) => item.id === product.id);
      let items;
      if (isExist) {
        items = prev?.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        localStorage.setItem("products", JSON.stringify(items));
   
      } else {
        items = [...prev, { ...product, quantity: 1 }];
        localStorage.setItem("products", JSON.stringify(items));
              }
              toast.success("تم اضافه المنتج الي العربة")

      return items; // Return the updated items to update state
    });
  };
  const removeItem = (id) => {
    setCartItem((prev) => {
      const updatedCart = prev.filter((item) => item.id !== id);
      localStorage.setItem("products", JSON.stringify(updatedCart));
      return updatedCart;
    });
                  toast.success("تم حذف المنتج من العربة")

  };
  const decreament = (id) => {
      setCartItem((prev)=> {
     const items=   prev?.map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          ).filter(item => item.quantity > 0); 
          localStorage.setItem("products", JSON.stringify(items));
          return items;
      })
  }
  return (
    <CartContext2.Provider value={{ addCart, cartItem, removeItem, decreament }}>
      {children}
    </CartContext2.Provider>
  );
};
