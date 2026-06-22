import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    searchQuery,
    setSearchQuery,
    debouncedSearchQuery,
    getCartCount,
  } = useAppContext();

  const logout = () => {
    setUser(null);
    navigate("/");
    setOpen(false);
  };

  useEffect(() => {
    if (debouncedSearchQuery.trim()) {
      navigate("/products");
    }
  }, [debouncedSearchQuery]);

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="flex-shrink-0"
          >
            <img
              src={assets.logo}
              alt="logo"
              className="w-28 sm:w-32"
            />
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center flex-1 justify-end gap-4 lg:gap-6">

            <NavLink
              to="/"
              className="font-medium whitespace-nowrap"
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              className="font-medium whitespace-nowrap"
            >
              Products
            </NavLink>

            <NavLink
              to="/seller"
              className=" text-xs border border-gray-300 rounded-full px-3 py-1 whitespace-nowrap hover:bg-gray-100 transition"
            >
              Seller Dashboard
            </NavLink>

            {/* Desktop Search */}
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-2 w-[180px] lg:w-[260px]">

              <input
                type="text"
                placeholder="Search products..."
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                className="w-full bg-transparent outline-none text-sm"
              />

              <img
                src={assets.search_icon}
                alt="search"
                className="w-4 h-4 opacity-70"
              />
            </div>

            {/* Cart */}
            <div
              onClick={() => navigate("/cart")}
              className="relative cursor-pointer flex-shrink-0"
            >
              <img
                src={assets.nav_cart_icon}
                alt="cart"
                className="w-6"
              />

              <span
                className="absolute -top-2 -right-2 bg-primary text-white
                text-[10px] w-4 h-4 rounded-full flex items-center justify-center"
              >
                {getCartCount()}
              </span>
            </div>

            {/* User */}
            {!user ? (
              <button
                onClick={() => setShowUserLogin(true)}
                className="bg-primary text-white px-5 py-2 rounded-full text-sm whitespace-nowrap cursor-pointer"
              >
                Login
              </button>
            ) : (
              <div className="relative group">

                <img
                  src={assets.profile_icon}
                  alt="profile"
                  className="w-8 cursor-pointer"
                />

                <div
                  className="absolute right-0 top-8 hidden group-hover:block
                  bg-white border border-gray-200 shadow-lg rounded-lg w-40 overflow-hidden"
                >
                  <button
                    onClick={() => navigate("/my-orders")}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    My Orders
                  </button>

                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Right */}
          <div className="flex md:hidden items-center gap-4">

            {/* Cart */}
            <div
              onClick={() => navigate("/cart")}
              className="relative cursor-pointer"
            >
              <img
                src={assets.nav_cart_icon}
                alt="cart"
                className="w-6"
              />

              <span
                className="absolute -top-2 -right-2 bg-primary text-white
                text-[10px] w-4 h-4 rounded-full flex items-center justify-center"
              >
                {getCartCount()}
              </span>
            </div>

            {/* Menu */}
            <button
              onClick={() => setOpen(!open)}
            >
              <img
                src={
                  open
                    ? assets.cross_icon
                    : assets.menu_icon
                }
                alt="menu"
                className="w-6"
              />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">

          <div className="flex items-center border border-gray-300 rounded-full px-3 py-2">

            <input
              type="text"
              placeholder="Search products..."
              value={
                typeof searchQuery === "string"
                  ? searchQuery
                  : ""
              }
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              className="w-full bg-transparent outline-none text-sm"
            />

            <img
              src={assets.search_icon}
              alt="search"
              className="w-4 h-4 opacity-70"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="md:hidden border-t border-gray-200 bg-white px-6 py-5 space-y-4 shadow-lg"
        >
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="block"
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            onClick={() => setOpen(false)}
            className="block"
          >
            Products
          </NavLink>

          <NavLink
            to="/seller"
            onClick={() => setOpen(false)}
            className="block"
          >
            Seller Dashboard
          </NavLink>

          {user && (
            <NavLink
              to="/my-orders"
              onClick={() => setOpen(false)}
              className="block"
            >
              My Orders
            </NavLink>
          )}

          {!user ? (
            <button
              onClick={() => {
                setOpen(false);
                setShowUserLogin(true);
              }}
              className="bg-primary text-white px-5 py-2 rounded-full text-sm"
            >
              Login
            </button>
          ) : (
            <button
              onClick={logout}
              className="bg-primary text-white px-5 py-2 rounded-full text-sm"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;