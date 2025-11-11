import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const { cart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUserInfo = localStorage.getItem("userInfo");
    if (storedUserInfo) {
      const parsedInfo = JSON.parse(storedUserInfo);
      setIsLoggedIn(true);
      setUserInfo(parsedInfo);
    }
  }, []);

  // Listen for profile picture updates
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUserInfo = localStorage.getItem("userInfo");
      if (storedUserInfo) {
        const parsedInfo = JSON.parse(storedUserInfo);
        setUserInfo(parsedInfo);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <nav className="bg-red-600 p-4 text-white flex justify-between items-center relative">
      <h1 className="text-xl font-bold">CardioCare</h1>
      <div className="flex space-x-4 items-center">
        <NavLink
          className="px-3"
          to="/"
          activeClassName="text-red-300"
          exact
        >
          Home
        </NavLink>
        <NavLink
          className="px-3"
          to="/about"
          activeClassName="text-red-300"
        >
          About
        </NavLink>
        <NavLink
          className="px-3"
          to="/services"
          activeClassName="text-red-300"
        >
          Services
        </NavLink>
        <NavLink
          className="px-3"
          to="/doctors"
          activeClassName="text-red-300"
        >
          Find a Doctor
        </NavLink>
        <NavLink
          className="px-3"
          to="/check-health"
          activeClassName="text-red-300"
        >
          Check Health
        </NavLink>
        <NavLink
          className="px-3"
          to="/contact"
          activeClassName="text-red-300"
        >
          Contact
        </NavLink>
        <NavLink
          className="px-3"
          to="/chatbot"
          activeClassName="text-red-300"
        >
          Chatbot
        </NavLink>
        <NavLink
          className="px-3"
          to="/medication"
          activeClassName="text-red-300"
        >
          Medication
        </NavLink>
        {isLoggedIn && (
          <NavLink
            className="px-3 relative"
            to="/cart"
            activeClassName="text-red-300"
          >
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-red-600 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </NavLink>
        )}

        {isLoggedIn ? (
          <NavLink
            className="px-3 flex items-center"
            to="/profile"
            activeClassName="text-red-300"
          >
            {userInfo?.user?.profilePicture ? (
              <img
                src={`http://localhost:5001${userInfo.user.profilePicture}`}
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-white text-red-600 flex items-center justify-center font-bold">
                {userInfo?.user?.firstName?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
          </NavLink>
        ) : (
          <NavLink
            className="px-3"
            to="/login"
            activeClassName="text-red-300"
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
