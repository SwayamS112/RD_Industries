import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-12 pb-6 px-6 md:px-20">
      <div className="grid md:grid-cols-3 gap-10 border-b border-gray-700 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
              <span className="text-white text-xl">📸</span>
            </div>
            <h2 className="text-xl font-bold text-white">Mr. Devesh & Team</h2>
          </div>
          <p className="text-gray-400 mb-4">
            Capturing life's most precious moments with artistic vision and professional excellence. Your memories, our passion - creating timeless stories through the lens.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-lg hover:bg-pink-500 transition">
              <Instagram className="text-white" size={20} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-lg hover:bg-red-500 transition">
              <Youtube className="text-white" size={20} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-lg hover:bg-blue-600 transition">
              <Facebook className="text-white" size={20} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-lg hover:bg-blue-700 transition">
              <Linkedin className="text-white" size={20} />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#about" className="hover:text-white transition">About Us</a></li>
            <li><a href="#portfolio" className="hover:text-white transition">Portfolio</a></li>
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#testimonials" className="hover:text-white transition">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-2">
            <li>Wedding Photography</li>
            <li>Corporate Events</li>
            <li>Videography</li>
            <li>Drone Coverage</li>
            <li>Portrait Sessions</li>
          </ul>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-6 py-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center bg-red-600 rounded-lg">
            <Phone size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Call Us</p>
            <p className="text-white font-medium">+91 98765 43210</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center bg-blue-600 rounded-lg">
            <Mail size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Email Us</p>
            <p className="text-white font-medium">info@mrdeveshteam.com</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center bg-green-600 rounded-lg">
            <MapPin size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Location</p>
            <p className="text-white font-medium">Varanasi, Uttar Pradesh</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-sm text-gray-400 gap-3">
        <p>© 2025 Mr. Devesh & Team. All rights reserved. <span>Made In India</span></p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
