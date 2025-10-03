import React from "react";
import logo from "../assets/user1.jpg";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm py-3 px-8 flex items-center justify-between z-30">
      {/* Logo & Brand */}
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="Logo"
          className="h-12 w-12 object-contain rounded-full"
        />
        <div>
          <span className="font-bold text-xl text-gray-900" style={{ fontFamily: 'cursive' }}>
            Mr. Devesh & Team
          </span>
          <br />
          <span className="text-gray-500 text-sm font-medium">
            Photography & Videography
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        <a href="#home" className="text-gray-700 font-semibold hover:text-red-600 transition">Home</a>
        <a href="#about" className="text-gray-700 font-semibold hover:text-red-600 transition">About</a>
        <a href="#services" className="text-gray-700 font-semibold hover:text-red-600 transition">Services</a>
        <a href="#portfolio" className="text-gray-700 font-semibold hover:text-red-600 transition">Portfolio</a>
        <a href="#Testimonials" className="text-gray-700 font-semibold hover:text-red-600 transition">Testimonials</a>
        <a href="#contact" className="text-gray-700 font-semibold hover:text-red-600 transition">Contact</a>
       <a href="#contact"><button 
          className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2 rounded-lg shadow transition ml-2"
        >
          Book Now
        </button></a> 
      </div>
    </nav>
  );
};

export default Navbar;
