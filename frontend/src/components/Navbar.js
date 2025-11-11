import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/find-doctor", label: "Find a Doctor" },
  { path: "/heart-care", label: "Heart Care" },
  { path: "/medication", label: "Medication" },
  { path: "/cart", label: "Cart" },
  { path: "/checkout", label: "Checkout" },
  { path: "/lab-consult", label: "Lab Consult" },
  { path: "/nutrition", label: "Nutrition" },
  { path: "/emergency", label: "Emergency" },
  { path: "/services", label: "Services" },
  { path: "/contact", label: "Contact" },
];


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Check if the user is logged in
  const userInfo = localStorage.getItem("userInfo");
  const isLoggedIn = userInfo ? JSON.parse(userInfo).token : null;
  const parsedUserInfo = userInfo ? JSON.parse(userInfo) : null;

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    navigate("/login"); // Redirect to login page after logout
  };

  // Fetch recent orders
  const fetchRecentOrders = async () => {
    try {
      const userInfo = localStorage.getItem("userInfo");
      if (!userInfo) return;
      const { token } = JSON.parse(userInfo);
      const response = await fetch(`http://localhost:5001/api/orders?page=1&limit=5`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (response.ok) {
        setOrders(result.orders);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fetch orders when dropdown opens
  useEffect(() => {
    if (isDropdownOpen && isLoggedIn) {
      fetchRecentOrders();
    }
  }, [isDropdownOpen, isLoggedIn]);

  return (
    <nav
      className="p-5 flex justify-between items-center w-full shadow-md"
      style={{
        backgroundImage: "url('/images/header-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Logo */}
      <div className="flex items-center space-x-2">
-        <span className="text-3xl font-bold text-blue-600">CardioRisk</span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex space-x-6 flex-grow justify-center">
        {navLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="text-black font-medium hover:text-blue-600"
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Account/Login Button */}
      <div className="hidden md:flex ml-auto relative" ref={dropdownRef}>
        {isLoggedIn ? (
          <div>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 flex items-center"
            >
              {parsedUserInfo?.user?.profilePicture ? (
                <img
                  src={`http://localhost:5001${parsedUserInfo.user.profilePicture}`}
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover mr-2"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold mr-2">
                  {parsedUserInfo?.user?.firstName?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <Link to="/profile" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsDropdownOpen(false)}>
                  My Profile
                </Link>
                <div className="border-t border-gray-200">
                  <div className="px-4 py-2 text-gray-800 font-medium">Orders</div>
                  {orders.length > 0 ? (
                    <div className="max-h-48 overflow-y-auto">
                      {orders.map((order) => (
                        <div key={order._id} className="px-4 py-2 hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
                          <div className="text-sm font-medium text-gray-900">Order #{order.orderNumber}</div>
                          <div className="text-xs text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</div>
                          <div className="text-xs text-gray-500">₹{order.pricing.total.toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-2 text-sm text-gray-500">No orders yet</div>
                  )}
                  <Link to="/orders" className="block px-4 py-2 text-blue-600 hover:bg-gray-100 text-sm" onClick={() => setIsDropdownOpen(false)}>
                    View All Orders
                  </Link>
                </div>
                <button
                  onClick={() => { handleLogout(); setIsDropdownOpen(false); }}
                  className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
              Login
            </button>
          </Link>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-black">
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-lg flex flex-col items-center space-y-4 p-4">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-black font-medium hover:text-blue-600"
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile: Account/Login */}
          {isLoggedIn ? (
            <div className="w-full">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 flex items-center justify-center w-full"
              >
                {parsedUserInfo?.user?.profilePicture ? (
                  <img
                    src={`http://localhost:5001${parsedUserInfo.user.profilePicture}`}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover mr-2"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold mr-2">
                    {parsedUserInfo?.user?.firstName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                )}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isDropdownOpen && (
                <div className="mt-2 bg-white border border-gray-200 rounded-md shadow-lg w-64">
                  <Link to="/profile" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => { setIsDropdownOpen(false); setIsOpen(false); }}>
                    My Profile
                  </Link>
                  <div className="border-t border-gray-200">
                    <div className="px-4 py-2 text-gray-800 font-medium">Orders</div>
                    {orders.length > 0 ? (
                      <div className="max-h-48 overflow-y-auto">
                        {orders.map((order) => (
                          <div key={order._id} className="px-4 py-2 hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
                            <div className="text-sm font-medium text-gray-900">Order #{order.orderNumber}</div>
                            <div className="text-xs text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</div>
                            <div className="text-xs text-gray-500">₹{order.pricing.total.toFixed(2)}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="px-4 py-2 text-sm text-gray-500">No orders yet</div>
                    )}
                    <Link to="/orders" className="block px-4 py-2 text-blue-600 hover:bg-gray-100 text-sm" onClick={() => { setIsDropdownOpen(false); setIsOpen(false); }}>
                      View All Orders
                    </Link>
                  </div>
                  <button
                    onClick={() => { handleLogout(); setIsDropdownOpen(false); setIsOpen(false); }}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)}>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
                Login
              </button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
