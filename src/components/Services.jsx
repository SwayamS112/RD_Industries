import React, { useState } from "react";
import { Heart, Building2, Video, Plane, Image, User } from "lucide-react";
import Card from "./Card";

const services = [
  {
    icon: Heart,
    title: "Wedding Photography",
    desc: "Capturing your special day with artistic flair and emotional depth, from intimate moments to grand celebrations.",
    features: [
      "Pre-wedding shoots",
      "Ceremony coverage",
      "Reception highlights",
      "Couple portraits",
    ],
  },
  {
    icon: Building2,
    title: "Corporate Events",
    desc: "Professional documentation of business events, conferences, and corporate milestones with precision.",
    features: [
      "Conference coverage",
      "Team events",
      "Product launches",
      "Award ceremonies",
    ],
  },
  {
    icon: Video,
    title: "Cinematic Videography",
    desc: "Creating stunning video stories that capture the essence and emotion of your special moments.",
    features: [
      "Wedding films",
      "Event highlights",
      "Promotional videos",
      "Documentary style",
    ],
  },
  {
    icon: Plane,
    title: "Drone Coverage",
    desc: "Aerial photography and videography adding a unique perspective to your events and venues.",
    features: [
      "Aerial photography",
      "Venue overviews",
      "Landscape shots",
      "Dynamic sequences",
    ],
  },
  {
    icon: Image,
    title: "Event Photography",
    desc: "Comprehensive coverage of birthdays, anniversaries, parties, and special celebrations.",
    features: [
      "Birthday parties",
      "Anniversaries",
      "Family gatherings",
      "Cultural events",
    ],
  },
  {
    icon: User,
    title: "Portrait Sessions",
    desc: "Professional individual and family portraits that showcase personality and create lasting memories.",
    features: [
      "Individual portraits",
      "Family sessions",
      "Professional headshots",
      "Maternity shoots",
    ],
  },
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="services"
      className="bg-gray-50 py-20 px-6"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-3 leading-tight tracking-tight text-gray-900">
        Our{" "}
        <span className="bg-gradient-to-r from-red-600 via-purple-600 to-blue-700 bg-clip-text text-transparent">
          Services
        </span>
        <div className="flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-red-500 via-purple-500 to-blue-600 rounded mb-10"></div>
      </div>
      </h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mt-2 mb-16 text-base md:text-lg leading-relaxed tracking-normal">
        From intimate ceremonies to grand celebrations, we offer comprehensive photography and videography services tailored to your unique needs.
      </p>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 mb-20">
        {services.map((service, idx) => (
          <Card
            key={service.title}
            Icon={service.icon}
            title={service.title}
            desc={service.desc}
            features={service.features}
            isActive={activeIndex === idx}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          />
        ))}
      </div>
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
        <h3 className="text-xl font-bold mb-4">
          Ready to Create Something Beautiful?
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Let’s discuss your vision and create a customized package that perfectly fits your needs and budget.
        </p>
        <div className="flex flex-col md:flex-row gap-5 justify-center">
          <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow">
            Get Quote
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow">
            View Work
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
