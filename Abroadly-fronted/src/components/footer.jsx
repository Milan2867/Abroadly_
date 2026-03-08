import React from "react";
import Logo from "../assets/assets_frontend/logo.png";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 text-sm">
        {/* ====== Left Section ======= */}
        <div className="flex">
          <img className="mb-5 w-40" src={Logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6 my-10">
            Abroadly is a modern platform for searching colleges worldwide and
            managing admission choices. It simplifies college discovery and
            makes higher education more accessible for students globally.
          </p>
        </div>
        {/* -------- Center Section-------- */}
        <div>
          <p className="text-xl font-medium mb-5 uppercase">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Contact US</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        {/* ======== Right Section ====== */}
        <div>
          <p className="text-xl font-medium mb-5 uppercase">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>91+ 7568861988</li>
            <li>Abroadly@gmail.com</li>
          </ul>
        </div>
      </div>
      <div>
        {/* ======CopyRight Text ======= */}
        <div>
          <hr />
          <p className="py-5 text-sm text-center">
            Copyright © 2025 GreatStack - All Right Reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
