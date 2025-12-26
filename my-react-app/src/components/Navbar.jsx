import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Clear the session from storage
    localStorage.removeItem("user");

    // 2. Reset the global state so Navbar updates instantly
    setUser(null);

    // 3. Send the user back to the login page
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-teal-50 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo Section */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="bg-teal-800 p-2 rounded-xl group-hover:bg-teal-700 transition-colors">
          <span className="text-white text-xl">🌿</span>
        </div>
        <span className="text-xl font-black text-teal-900 tracking-tight">
          Serenity Journal
        </span>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        <Link
          to="/analytics"
          className="text-gray-600 font-medium hover:text-teal-800 transition-colors"
        >
          My Progress
        </Link>
        <Link
          to="/about"
          className="text-gray-600 font-medium hover:text-teal-800 transition-colors"
        >
          About
        </Link>

        {/* Conditional Logic: Name or Login Button */}
        {user ? (
          <div className="flex items-center gap-5 pl-4 border-l border-gray-200">
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                Welcome back
              </span>
              <span className="text-teal-900 font-bold">Hi, {user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-red-100 transition-all border border-red-100"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-teal-800 text-white px-8 py-2.5 rounded-2xl font-bold hover:bg-teal-900 transition-all shadow-lg shadow-teal-100"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
