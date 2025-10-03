import React from "react";
import Slider from "react-slick";
import { FaStar, FaChevronLeft, FaChevronRight, FaHeart, FaCamera, FaRegSmile, FaClock } from "react-icons/fa";

const testimonials = [
  {
    name: "Vikram Singh",
    role: "Birthday Client",
    img: "https://randomuser.me/api/portraits/men/23.jpg", // replace with your own or actual avatar if you like
    text: `Amazing experience with Mr. Devesh team for my daughter's 18th birthday party. They were so creative with their shots and made everyone feel comfortable. The final photos were absolutely stunning and captured the joy of the celebration perfectly.`,
    rating: 5,
  },
  {
    name: "Anjali Patel",
    role: "Corporate Event Manager",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "We hired Mr. Devesh team for our annual corporate conference. Their professionalism and attention to detail was outstanding. They captured all the key moments and delivered high-quality photos within the promised timeline. Excellent service!",
    rating: 5,
  },
  {
    name: "Priya & Rahul Sharma",
    role: "Wedding Couple",
    img: "https://randomuser.me/api/portraits/men/47.jpg",
    text: "Mr. Devesh and his team captured our wedding day perfectly! Every emotion, every moment was beautifully documented. The quality of photography and videography exceeded our expectations. Highly recommended for anyone looking for professional wedding coverage.",
    rating: 5,
  },
  {
    name: "Karan Mehta",
    role: "Corporate Client",
    img: "https://randomuser.me/api/portraits/men/72.jpg",
    text: "Flexible and creative team! They managed our event so smoothly that every guest left with a smile and great memories.",
    rating: 5,
  },
  {
    name: "Meera Singh",
    role: "Brand Manager",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "Top-notch service for our product launch. Professional team, excellent images, and quick delivery! Will hire them again.",
    rating: 5,
  },
];

const PrevArrow = ({ onClick }) => (
  <button
    className="absolute top-1/2 -translate-y-1/2 -left-8 bg-white p-3 rounded-full shadow z-10 hover:bg-gray-100 focus:outline-none"
    onClick={onClick}
    aria-label="Previous Slide"
    type="button"
  >
    <FaChevronLeft size={20} />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    className="absolute top-1/2 -translate-y-1/2 -right-8 bg-white p-3 rounded-full shadow z-10 hover:bg-gray-100 focus:outline-none"
    onClick={onClick}
    aria-label="Next Slide"
    type="button"
  >
    <FaChevronRight size={20} />
  </button>
);

const stats = [
  { icon: <FaHeart size={24} />, value: "500+", label: "Happy Clients", bgColor: "bg-red-600" },
  { icon: <FaCamera size={24} />, value: "1000+", label: "Events Covered", bgColor: "bg-blue-600" },
  { icon: <FaRegSmile size={24} />, value: "98%", label: "Satisfaction Rate", bgColor: "bg-green-600" },
  { icon: <FaClock size={24} />, value: "8+", label: "Years Experience", bgColor: "bg-purple-600" },
];

const TestimonialsCarousel = () => {
  const settings = {
    dots: true,
    infinite: testimonials.length > 1,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: testimonials.length > 1,
    autoplaySpeed: 5000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    appendDots: dots => (
      <div>
        <ul className="flex justify-center space-x-2 mt-6">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-4 h-2 bg-gray-300 rounded-full cursor-pointer"></div>
    ),
  };

  return (
    <section id="Testimonials"className="bg-[#fafbfc] py-14 px-2 lg:px-0">
      <div className="max-w-3xl mx-auto text-center mb-8">
        <h2 className="text-4xl font-extrabold mb-2">
          What <span className="text-[#222]">Our</span>{" "}
          <span className="text-[#c52c5a]">Clients</span>{" "}
          <span className="text-[#3840bb]">Say</span>
        </h2>
        <div className="h-1 w-20 rounded mx-auto mb-2 bg-gradient-to-r from-[#c52c5a] to-[#3840bb]" />
        <p className="text-gray-600 text-lg">
          Don’t just take our word for it. Here’s what our happy clients have to say about their experience with us.
        </p>
      </div>
      <div className="max-w-4xl mx-auto">
        <Slider {...settings}>
          {testimonials.map((item, idx) => (
            <div key={idx}>
              <div className="relative bg-white rounded-2xl shadow-lg flex items-center px-8 py-8 min-h-[200px]">
                <div className="absolute left-[10px]">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="rounded-full w-20 h-20 object-cover border-4 border-white shadow"
                  />
                </div>
                <div className="ml-20 w-full">
                  <div className="flex items-center mb-2">
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 mr-1" size={20} />
                    ))}
                  </div>
                  <p className="italic text-gray-800 leading-snug mb-2 text-[1.05rem]">{`"${item.text}"`}</p>
                  <div className="font-bold text-lg text-gray-900 mt-3">{item.name}</div>
                  <div className="text-gray-500">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
      {/* Stats Row */}
<div className="flex justify-center gap-20 mt-16">
  {stats.map(({ icon, value, label, bgColor }, idx) => (
    <div key={idx} className="flex flex-col items-center space-y-2">
      <div className={`${bgColor} text-white rounded-full p-4 shadow-md`}>
        {icon}
      </div>
      <div className="text-3xl font-extrabold">{value}</div>
      <div className="text-gray-500 font-medium">{label}</div>
    </div>
  ))}
</div>
    </section>
  );
};

export default TestimonialsCarousel;
