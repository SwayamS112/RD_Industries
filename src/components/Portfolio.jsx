import React, { useState } from "react";

import wedding1 from "../assets/portfolio1.jpg";
import wedding2 from "../assets/portfolio2.jpg";
import wedding3 from "../assets/portfolio5.jpg";
import wedding4 from "../assets/portfolio4.jpg";

import corporate1 from "../assets/portfolio3.jpg";
import corporate2 from "../assets/portfolio4.jpg";
import corporate3 from "../assets/portfolio1.jpg";
import corporate4 from "../assets/portfolio2.jpg";
import corporate5 from "../assets/portfolio6.jpg";

import event1 from "../assets/portfolio5.jpg";
import event2 from "../assets/portfolio6.jpg";
import event3 from "../assets/portfolio2.jpg";

import portrait1 from "../assets/portfolio1.jpg";
import portrait2 from "../assets/portfolio2.jpg";
import portrait3 from "../assets/portfolio4.jpg";

const allPortfolio = [
  { img: wedding1, alt: "Wedding Photography", category: "Weddings" },
  { img: wedding2, alt: "Wedding Photography", category: "Weddings" },
  { img: wedding3, alt: "Wedding Photography", category: "Weddings" },
  { img: wedding4, alt: "Wedding Photography", category: "Weddings" },

  { img: corporate1, alt: "Corporate Event", category: "Corporate" },
  { img: corporate2, alt: "Corporate Event", category: "Corporate" },
  { img: corporate3, alt: "Corporate Event", category: "Corporate" },
  { img: corporate4, alt: "Corporate Event", category: "Corporate" },
  { img: corporate5, alt: "Corporate Event", category: "Corporate" },

  { img: event1, alt: "Event Photography", category: "Events" },
  { img: event2, alt: "Event Photography", category: "Events" },
  { img: event3, alt: "Event Photography", category: "Events" },

  { img: portrait1, alt: "Portrait Session", category: "Portraits" },
  { img: portrait2, alt: "Portrait Session", category: "Portraits" },
  { img: portrait3, alt: "Portrait Session", category: "Portraits" },
];

const categories = ["All Work", "Weddings", "Corporate", "Events", "Portraits"];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Work");
  const [showAll, setShowAll] = useState(false);

  // New state for modal view
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredPortfolio =
    selectedCategory === "All Work"
      ? allPortfolio
      : allPortfolio.filter((item) => item.category === selectedCategory);

  const visibleItems = showAll ? filteredPortfolio : filteredPortfolio.slice(0, 9);

  return (
    <section id="portfolio" className="py-20 px-6 bg-gray-50">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Our{" "}
        <span className="bg-gradient-to-r from-red-500 via-purple-600 to-blue-600 bg-clip-text text-transparent">
          Portfolio
        </span>
      </h2>
      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
        Explore our collection of captured moments, from intimate weddings to grand celebrations, each telling its unique story.
      </p>
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setShowAll(false);
              setSelectedImage(null); 
            }}
            className={`px-5 py-2 rounded-full border transition text-sm md:text-base ${
              selectedCategory === cat
                ? "bg-red-500 text-white border-red-500"
                : "bg-white text-gray-800 border-gray-300 hover:bg-red-500 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {visibleItems.map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            onClick={() => setSelectedImage(item)}
          >
            <img
              src={item.img}
              alt={item.alt}
              className="w-full h-64 object-cover transform transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-4">
              <span className="text-white text-lg font-semibold">{item.alt}</span>
            </div>
          </div>
        ))}
      </div>
      {filteredPortfolio.length > 9 && (
  <div className="flex justify-center mt-10">
    {!showAll ? (
      <button
        onClick={() => setShowAll(true)}
        className="px-8 py-3 bg-red-500 text-white font-semibold rounded-full hover:bg-red-600 transition"
      >
        View More
      </button>
    ) : (
      <button
        onClick={() => setShowAll(false)}
        className="px-8 py-3 bg-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-400 transition"
      >
        View Less
      </button>
    )}
  </div>
)}


      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 cursor-pointer"
          onClick={() => setSelectedImage(null)}
          aria-modal="true"
        >
          <img
            src={selectedImage.img}
            alt={selectedImage.alt}
            className="max-w-[90vw] max-h-[80vh] rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()} 
          />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white text-3xl font-bold cursor-pointer"
            aria-label="Close Image"
          >
            &times;
          </button>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
