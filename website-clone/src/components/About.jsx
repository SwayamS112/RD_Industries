import React from "react";
import { Heart, Star, Award } from "lucide-react";
import aboutImg from "../assets/about.jpg";

const About = () => {
  return (
    <section id="about" className="py-16 md:py-20 px-4 bg-white">
      {/* Heading with colored words and underline */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-3 leading-tight tracking-tight text-gray-900">
        About{" "}
        <span className="bg-gradient-to-r from-red-600 via-purple-600 to-blue-700 bg-clip-text text-transparent">
          Mr. Devesh & Team
        </span>
        <div className="flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-red-500 via-purple-500 to-blue-600 rounded mb-10"></div>
      </div>
      </h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Story box and stats */}
        <div>
          <div className="bg-gray-50 rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-xl font-bold mb-3">Our Story</h3>
            <p className="text-gray-700 mb-3">
              With over 8 years of experience in the photography and videography industry, Mr. Devesh leads a passionate team of creative professionals dedicated to capturing life’s most precious moments.
            </p>
            <p className="text-gray-700">
              Our journey began with a simple belief: every moment tells a story, and every story deserves to be told beautifully. From intimate weddings to grand corporate events, we bring artistry and technical excellence to every project.
            </p>
          </div>
          <div className="flex gap-6">
            <div className="bg-red-100 rounded-2xl py-8 flex-1 flex flex-col items-center shadow text-center">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-red-500 mb-2">
                <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2"><circle cx="11" cy="11" r="9"/><circle cx="11" cy="11" r="3"/></svg>
              </span>
              <span className="text-2xl font-bold text-red-700">500+</span>
              <span className="font-semibold text-gray-700">Events Captured</span>
            </div>
            <div className="bg-blue-100 rounded-2xl py-8 flex-1 flex flex-col items-center shadow text-center">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 mb-2">
                <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2"><circle cx="11" cy="11" r="9"/><path d="M11 15v-3a3 3 0 1 0-3-3h6a3 3 0 1 0-3 3v3z"/></svg>
              </span>
              <span className="text-2xl font-bold text-blue-700">98%</span>
              <span className="font-semibold text-gray-700">Client Satisfaction</span>
            </div>
          </div>
        </div>
        {/* Right: Image with badge */}
        <div className="relative flex justify-center">
          <img
            src={aboutImg}
            alt="Photographer at wedding"
            className="rounded-2xl shadow-2xl w-full h-[370px] object-cover"
          />
          <div className="absolute -bottom-7 left-5 bg-white shadow-lg rounded-xl px-7 py-3 flex items-center gap-3 min-w-[200px]">
            <Award className="text-purple-500" size={24} />
            <div>
              <span className="font-semibold text-gray-800">Mr. Devesh</span>
              <div className="text-xs text-gray-400">Lead Photographer</div>
            </div>
          </div>
        </div>
      </div>
      {/* Values row */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mt-16 text-center">
        <div>
          <div className="bg-red-100 w-14 h-14 flex items-center justify-center rounded-full mx-auto mb-4">
            <Heart className="text-red-500" size={28} />
          </div>
          <h4 className="font-bold text-lg mb-2">Creative Vision</h4>
          <p className="text-gray-600">
            We see beyond the lens, capturing not just images but emotions and stories that last a lifetime.
          </p>
        </div>
        <div>
          <div className="bg-blue-100 w-14 h-14 flex items-center justify-center rounded-full mx-auto mb-4">
            <Star className="text-blue-600" size={28} />
          </div>
          <h4 className="font-bold text-lg mb-2">Excellence</h4>
          <p className="text-gray-600">
            Every project receives our complete attention to detail and commitment to delivering exceptional results.
          </p>
        </div>
        <div>
          <div className="bg-purple-100 w-14 h-14 flex items-center justify-center rounded-full mx-auto mb-4">
            <Award className="text-purple-500" size={28} />
          </div>
          <h4 className="font-bold text-lg mb-2">Passion</h4>
          <p className="text-gray-600">
            Our love for photography and videography drives us to constantly innovate and exceed expectations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
