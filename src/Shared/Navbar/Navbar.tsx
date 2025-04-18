import { HeartIcon, MoonIcon, SunIcon } from "@heroicons/react/16/solid";
import { Link, NavLink } from "react-router-dom";
import { useTContext } from "../../hooks/useContext";
import {  BiLogIn } from "react-icons/bi";

const Navbar = () => {
  const {  setTheme, theme } = useTContext();
  const nav = (
    <>
      <li>
        <NavLink to="/">| Home |</NavLink>
      </li>
      <li>
        <NavLink to="/cars">| Cars |</NavLink>
      </li>
      <li>
        <NavLink to="/products">| Bookings |</NavLink>
      </li>
      <li>
        <NavLink to="/contact">| Contact |</NavLink>
      </li>
      <li>
        <NavLink to="/about">| About |</NavLink>
      </li>
      <li className="md:hidden">
        {theme ? (
          <SunIcon
            onClick={() => setTheme(false)}
            className="w-14 tooltip text-slate-400 ms-4"
          />
        ) : (
          <MoonIcon
            onClick={() => setTheme(true)}
            className="w-14 tooltip text-slate-400 ms-4"
          />
        )}{" "}
      </li>

      <li className="md:hidden">
        <NavLink
          to="/favourites"
          className="btn w-20 bg-gradient-to-l from-amber-800 to-amber-600 text-white border-none font-serif text-center"
        >
          Login
        </NavLink>
      </li>
    </>
  );
  return (
    <>
      <div className=" hidden md:footer md:h-10 md:text-center md:flex md:justify-center footer-center bg-[#83a9f09a] text-white text-sm font-semibold font-sans p-4">
        <aside>
          <p className="inline-flex items-center px-0 -mt-4">
            {"  "}
            <img
              className="w-14 px-2 py-0"
              src="https://static.wixstatic.com/media/25e212_168a60c5792f4f22bb2cd27ecc44d7e8~mv2.png/v1/fill/w_250,h_250,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/circle-20-off-png-1.png"
              alt=""
            />
            as a Thank You on Your Third Rental!{" "}
          </p>
        </aside>
      </div>
      <div
        className={
          theme
            ? `navbar bg-black  text-white`
            : `navbar bg-gradient-to-b to-white from-slate-300  text-black `
        }
      >
        <div className="flex gap-0">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost md:hidden -ms-[50%]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className={` ${
                  theme ? "bg-slate-800" : "bg-slate-300"
                }menu menu-sm dropdown-content  rounded-box z-[1] mt-3 w-52 p-2 shadow`}
              >
                {nav}
              </ul>
            </div>
          </div>
          <NavLink
            to="/"
            className="btn btn-ghost flex items-center navbar-center text-2xl italic font-serif w-12 md:w-[300px]"
          >
            <img
              className={`${
                theme ? "bg-slate-100 rounded-full bg-opacity-25" : ""
              } md:w-[80px] w-1/6 mb-5`}
              src="/c.png"
              alt=""
            />
            <h1 className="-mt-6 text-lg md:text-2xl">
              Auto<span className="text-blue-800 md:text-3xl">V</span>oyage
            </h1>
          </NavLink>
        </div>
        <div className=" md:navbar-end md:dropdown dropdown-end md:flex md:justify-end ms-[30%] hidden">
          <div  role="button" className="btn btn-ghost btn-circle">
            <Link to='/favourites'  >
            <HeartIcon
                        className={`w-10 h-10 ${
                          theme ? "text-amber-200":  "text-red-500"
                        }`}
                      />
            </Link>
          </div>
        </div>
        {/* <div className=" md:navbar-end md:dropdown dropdown-end md:flex md:justify-end ms-[30%] hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <ShoppingCartIcon
                className={theme ? `w-9 text-amber-200` : `text-slate-700 w-9`}
              />
              <span className="badge badge-sm bg-blue-400 border-none text-white indicator-item">
                {cartItems?.length}
              </span>
            </div>
          </div>
          <div
            tabIndex={0}
            className="card card-compact dropdown-content bg-slate-300 z-[1] mt-3 w-52 shadow"
          >
            <div className="card-body">
              <span className="text-lg font-bold">
                {cartItems?.length}
                Items
              </span>
              <span className="text-info font-semibold ">
                Subtotal: $ {calculateTotalPrice().toFixed(2)}
              </span>
              <div className="card-actions">
                <Link to="/cart" className="btn btn-primary btn-block">
                  View cart
                </Link>
              </div>
            </div>
          </div>
        </div> */}
        {theme ? (
          <SunIcon
            onClick={() => setTheme(false)}
            className="md:w-[80px] tooltip text-amber-300 ms-4 md:navbar hidden "
          />
        ) : (
          <MoonIcon
            onClick={() => setTheme(true)}
            className="md:navbar md:w-[70px] tooltip text-slate-400 ms-4 hidden"
          />
        )}

        <NavLink
          to="/login"
          className="ms-6 md:navbar md:w-[100px] py-0 md:h-[50px] hidden btn bg-gradient-to-l from-blue-300 to-blue-600 text-white border-none font-serif text-center"
        >
          {" "}
          Login
          <BiLogIn className="tooltip text-red-900" />
        </NavLink>
      </div>
      <div
        className={`${
          theme
            ? "bg-gradient-to-b from-black to-slate-900 text-slate-200"
            : "bg-gradient-to-t from-slate-300 to-white text-base-200"
        } md:navbar md:flex flex-col-reverse hidden`}
      >
        <div className={`navbar-center hidden md:flex md:justify-center`}>
          <ul className={`menu menu-horizontal px-1 t`}>{nav}</ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
