import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import Management from "../pages/Management/Management";
import AboutUs from "../pages/AboutUs/AboutUs";
import AddProduct from "../pages/AddProduct/AddProduct";
import Update from "../pages/Update";
import Cart from "../pages/Cart/Cart";
import Favorites from "../pages/Favorites/Favorites";
import Checkout from "../pages/CheckOut/Checkout";
import Payment from "../pages/Payment/Payment";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Login from "../pages/Login/Login";
import Contact from "../pages/Contact/Contact";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        errorElement: <ErrorPage/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "cars",
                element: <Products/>
            },
            {
                path: "cars/:id",
                element: <ProductDetails/>
            },
            {
                path: "/manage",
                element: <Management/>
            },
            {
                path: "/about",
                element: <AboutUs/>
            },
            {
                path: "/add",
                element: <AddProduct/>
            },
            {
                path:"/update/:id",
                element: <Update/>
            },
            {
                path: "/cart",
                element: <Cart/>
            },
            {
                path: "/favourites",
                element: <Favorites/>

            },
            {
                path: "/cart/checkout",
                element: <Checkout/>

            },
            {
                path: "/stripe-payment",
                element: <Payment/>
            },
            {
                path: "/login",
                element: <Login/>
            },
            {
                path:"/contact",
                element: <Contact/>
            }

        ]
    }
])

export default router;