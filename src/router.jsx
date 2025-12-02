import { createBrowserRouter } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout ";
import Delivery from "./pages/Delivery ";
import Payment from "./pages/Payment ";
import Warranty from "./pages/Warranty ";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import FAQ from "./pages/FAQ";
import Sale from "./pages/Sale"
import ProductPage from "./pages/ProductPage";
import Profile from "./pages/Profile ";
import Favorites from "./pages/Favorites "

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "catalog", element: <Catalog /> },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout /> },
      { path: "delivery", element: <Delivery /> },
      { path: "payment", element: <Payment /> },
      {
        path: "/warranty",
        element: <Warranty />
      },
      {
  path: "/profile",
  element: <Profile />
},
  {
  path: "/Favorites ",
  element: <Favorites />
},

 { path: "product/:id", element: <ProductPage /> },

      { path: "about", element: <About /> },
      { path: "contacts", element: <Contacts /> },
      { path: "faq", element: <FAQ /> },
       {
    path: "/Sale", // бош орун жок!
    element: <Sale/>,
  },
    ],
  },
]);

export default router;