import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/authContext";
import { FaEllipsisV } from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useAuth(); 
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const menuRef = useRef(null);

  const userEmail = user?.email || "guest@example.com";
  const userInitial = userEmail.charAt(0).toUpperCase();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center justify-between w-full h-20 shadow-md">
      {/* Left side */}
      <div
        className="flex items-center px-8"
        style={{
          height: "80px",
          background: "linear-gradient(-90deg, #6A5ACD, black)",
          width: "100%",
        }}
      >
        <h1 className="text-3xl font-bold text-white mx-auto">
          WELCOME TO HRMS
        </h1>
      </div>

      {/* Right side */}
      <div
        className="flex items-center justify-end px-8 gap-6 relative"
        style={{
          height: "80px",
          background: "linear-gradient(90deg, #6A5ACD, black)",
          width: "55%",
        }}
      >
        {/* Profile Avatar (Initials) */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setProfileOpen((prev) => !prev)}
            className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center text-lg font-bold"
          >
            {userInitial}
          </button>

          {/* Profile Card */}
          {profileOpen && (
            <div className="absolute right-0 top-14 w-72 bg-white rounded-lg shadow-lg p-4 z-50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-xl font-bold text-gray-700">
                  {userInitial}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Personal</p>
                  <p className="text-sm text-gray-600">{userEmail}</p>
                  <p className="text-xs text-green-600">✔ Sync is on</p>
                </div>
              </div>
              <div className="border-t pt-2 text-sm text-gray-700">
              </div>
            </div>
          )}
        </div>

        {/* 3-dot Menu */}
        <div ref={menuRef} className="relative">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-white text-xl"
          >
            <FaEllipsisV />
          </button>

          {menuOpen && (
            <ul className="absolute right-0 top-14 bg-white text-black rounded-md shadow-lg w-48 z-50">
              <li>
                <a
                  href="/ChangePassword"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Change Password
                </a>
              </li>
              <li>
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Logout
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
