import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home/Home";
import MainLayout from "../components/layouts/MainLayout";
import Products from "../pages/products/AllProducts/Products";
import SingleProduct from "../pages/products/SingleProduct/SingleProduct";
import StarsSystem from "../pages/starsSystem/StarsSystem";
import Offers from "../pages/offers/Offers";
import Cart from "../pages/cart/Cart";
import ContactUs from "../pages/contactUs/ContactUs";
import Faq from "../pages/faq/Faq";
import About from "../pages/about/About";
import ShippingPolicy from "../pages/shippingPolicy/ShippingPolicy";
import Payment from "../pages/payment/Payment";
import Programs from "../pages/programs/Programs";
import Card from "../pages/card/Card";
import Games from "../pages/games/Games";
import GameDetails from "../pages/gameDetails/GameDetails";
import Tickets from "../pages/tickets/Tickets";
import Orders from "../pages/orders/Orders";
import ErrorBoundary from "../components/common/ErrorBoundary";

const routes = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "games",
        element: <Games />,
      },
      {
        path: "games/:category",
        element: <Games />,
      },
      {
        path: "game/:id",
        element: <GameDetails />,
      },
      {
        path: "stars-system",
        element: <StarsSystem />,
      },
      {
        path: "offers",
        element: <Offers />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "contact",
        element: <ContactUs />,
      },
      {
        path: "faq",
        element: <Faq />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/shipping-policy",
        element: <ShippingPolicy />,
      },
      {
        path: "/payment",
        element: <Payment />,
      },
      {
        path: "/programs",
        element: <Programs />,
      },
      // {
      //   path: "/card",
      //   element: <Card />,
      // },
      {
        path: "/cards",
        element: <Card />,
      },
      {
        path: "/tickets",
        element: <Tickets />,
      },
      {
        path: "/orders",
        element: <Orders />,
      },
    ],
  },
]);
export default routes;
