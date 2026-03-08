import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

import { AppContext } from "../context/AppContext";
import { auth } from "../config/firebase";

import Logo from "../assets/assets_frontend/logo.png";
import profile_pics from "../assets/assets_frontend/profile_pics.jpeg";
import dropdown_icon from "../assets/assets_frontend/dropdown_icon.svg";

const Navbar = () => {

  const navigate = useNavigate();
  const { user, setUser } = useContext(AppContext);

  // Logout function
  const logout = async () => {
    try {

      await signOut(auth);
      setUser(null);
      navigate("/");

    } catch (error) {

      console.error("Logout Error:", error);

    }
  };

  return (

    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-300">

      {/* Logo */}
      <img
        src={Logo}
        className="w-32 cursor-pointer"
        alt="Logo"
        onClick={() => navigate("/")}
      />

      {/* Navigation Links */}
      <ul className="hidden md:flex items-center gap-5 font-medium">

        <NavLink to="/">
          <li className="py-1">HOME</li>
        </NavLink>

        <NavLink to="/university">
          <li className="py-1">UNIVERSITIES</li>
        </NavLink>

        <NavLink to="/about">
          <li className="py-1">ABOUT</li>
        </NavLink>

        <NavLink to="/contact">
          <li className="py-1">CONTACT</li>
        </NavLink>

      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {user ? (

          <div className="flex items-center gap-2 group relative cursor-pointer">

            <img
              className="w-8 h-8 rounded-full"
              src={profile_pics}
              alt="profile"
            />

            <img
              className="w-2.5"
              src={dropdown_icon}
              alt=""
            />

            {/* Dropdown */}
            <div className="absolute top-0 right-0 pt-14 hidden group-hover:block z-20">

              <div className="min-w-48 bg-white border rounded flex flex-col gap-4 p-4 text-gray-600">

                <p
                  onClick={() => navigate("/my-profile")}
                  className="hover:text-black cursor-pointer"
                >
                  My Profile
                </p>

                <p
                  onClick={() => navigate("/my-appointments")}
                  className="hover:text-black cursor-pointer"
                >
                  My Applications
                </p>

                <p
                  onClick={logout}
                  className="hover:text-black cursor-pointer"
                >
                  Logout
                </p>

              </div>

            </div>

          </div>

        ) : (

          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 text-white px-6 py-2 rounded-full"
          >
            Create Account
          </button>

        )}

      </div>

    </div>

  );
};

export default Navbar;