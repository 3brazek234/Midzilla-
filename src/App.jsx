import { RouterProvider } from "react-router-dom";
import routes from "./routes/routes";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ModalProvider } from "./context/ModalContext";
import { SearchProvider } from "./context/SearchContext";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CartProvider2 } from "./context/CartContext2";
import { WishlistProvider2 } from "./context/WishlistContext2";
import { ToastContainer } from "react-toastify";




function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          
          <AuthProvider>
            <CartProvider2>
              <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
// transition={Bounce}
/>
          <CartProvider>
          <WishlistProvider2>
            <WishlistProvider>
              <ModalProvider>
                <SearchProvider>
                  <RouterProvider router={routes} />
                </SearchProvider>
              </ModalProvider>
            </WishlistProvider>
            </WishlistProvider2>
          </CartProvider>
          </CartProvider2>
        </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
