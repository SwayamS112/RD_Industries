import React, { useState } from "react";
import heroImg from "../assets/hero.jpg";
import bgImg from "../assets/portfolio2.jpg";

const Hero = () => {
  const [isImgHovered, setIsImgHovered] = useState(false);

  return (
    <section
      id="hero"
      className="relative pt-28 overflow-hidden min-h-[90vh] bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImg})`,
      }}
    >
      {/* Fixed Bottom-Left Floating Button */}
      <div className="fixed left-6 bottom-6 z-40">
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2C5.8 2 2 5.8 2 10s3.8 8 8 8 8-3.8 8-8-3.8-8-8-8zm0 14.5C6.4 16.5 3.5 13.6 3.5 10S6.4 3.5 10 3.5 16.5 6.4 16.5 10 13.6 16.5 10 16.5z"/>
            <circle cx="10" cy="10" r="3"/>
          </svg>
          Proud Member of BNI
        </button>
      </div>

      {/* Fixed Bottom-Right Floating Button */}
      <div className="fixed right-6 bottom-6 z-40">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18.333A8.333 8.333 0 1 1 10 1.667a8.333 8.333 0 0 1 0 16.666zm0-15A6.667 6.667 0 1 0 10 16.667 6.667 6.667 0 0 0 10 3.333zm.833 10V11.5a.833.833 0 1 0-1.667 0v1.833a.833.833 0 0 0 1.667 0zm-1.666-5A.833.833 0 1 0 10 6.667a.833.833 0 0 0-.833.833z"/>
          </svg>
          Secured by VoltSec.io
        </button>
      </div>

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 px-6 relative z-10">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-7">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            <span>Professional <br /></span>
            <span className="text-orange-400">Event Photography</span>
            <span> &amp; </span>
            <span className="block text-white">Cinematic Videography</span>
          </h1>
          <p className="text-gray-100 text-lg font-medium max-w-lg">
            Capturing corporate events, conferences, and special occasions with cinematic excellence. From Varanasi to destinations across India, we deliver premium visual storytelling.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#contact"><button className="bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-4 rounded-lg text-lg transition shadow-lg">Book Your Event</button></a>
            <a href="#portfolio"><button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-4 rounded-lg text-lg transition shadow-lg">View Portfolio</button></a>
          </div>
          {/* Hero Stats */}
          <div className="flex gap-14 mt-12 text-center">
            <div>
              <h3 className="text-4xl font-extrabold text-white">500+</h3>
              <p className="text-gray-200 font-medium">Events Captured</p>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-white">8+</h3>
              <p className="text-gray-200 font-medium">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-white">98%</h3>
              <p className="text-gray-200 font-medium">Happy Clients</p>
            </div>
          </div>
        </div>
        {/* Right Side Tilted Image */}
        <div className="md:w-1/2 relative flex justify-end">
          {/* Premium Badge */}
          <div className="absolute right-6 top-6 z-30 flex items-center gap-2 bg-white px-5 py-3 rounded-xl shadow-lg">
            <span className="bg-red-500 text-white text-xl px-2 py-1 rounded-full">🏅</span>
            <span>
              <span className="text-red-600 font-semibold text-sm mr-1">Premium Quality</span>
              <span className="text-xs text-gray-600 block">4K Video + RAW Photos</span>
            </span>
          </div>
          {/* Image */}
          <div 
            className={`relative z-20 transition-transform duration-500 ${isImgHovered ? "rotate-0 scale-105" : "rotate-[8deg] scale-100"}`}
            style={{ 
              maxWidth: "610px", 
              height: "630px", 
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
              borderRadius: "1.5rem",
              overflow: "hidden",
            }}
            onMouseEnter={() => setIsImgHovered(true)}
            onMouseLeave={() => setIsImgHovered(false)}
          >
            <img
              src={heroImg}
              alt="Hero"
              className="w-full h-full object-cover border-4 border-white"
              style={{
                borderRadius: "1.5rem"
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
