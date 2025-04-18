import Navbar from "../Shared/Navbar/Navbar";
import Footer from "../Shared/Footer/Footer";
import { Outlet, useLocation } from "react-router-dom";
import { useTContext } from "../hooks/useContext";
import CartWarning from "../components/CartWarning/CartWarning";

const Layout = () => {
  const { cartItems, theme } = useTContext();
  const location = useLocation();
  const noHeaderFooter =
    location.pathname.includes("login") || location.pathname.includes("signup");
  return (
    <div className={theme? "bg-slate-900": "bg-slate-300"}>
      <CartWarning cartItems={cartItems} />

      {noHeaderFooter || <Navbar />}
      <Outlet />
      {noHeaderFooter || <Footer></Footer>}
    </div>
  );
};

export default Layout;
