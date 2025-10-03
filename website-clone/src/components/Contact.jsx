import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-white">
      {/* Header */}
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-1">
        Contact <span className="bg-gradient-to-r from-red-500 via-purple-500 to-blue-600 bg-clip-text text-transparent"> & Booking</span>
      </h2>
      <div className="flex justify-center">
        <div className="w-20 h-1 bg-gradient-to-r from-red-500 via-purple-500 to-blue-600 rounded mb-6"></div>
      </div>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
        Ready to capture your special moments? Get in touch with us to discuss your requirements and receive a personalized quote.
      </p>
      {/* Main Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mb-10">
        {/* Left: Contact Info */}
        <div>
          <div className="bg-white rounded-2xl shadow p-8 mb-6">
            <h3 className="font-bold text-lg mb-4">Get In Touch</h3>
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-red-600 rounded-lg p-3"><Phone className="text-white" size={20} /></span>
              <div>
                <div className="font-semibold text-gray-700">Phone</div>
                <div className="text-gray-600 text-sm">+91 98765 43210 <br />+91 87654 32109</div>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-blue-600 rounded-lg p-3"><Mail className="text-white" size={20} /></span>
              <div>
                <div className="font-semibold text-gray-700">Email</div>
                <div className="text-gray-600 text-sm">info@mrdeveshteam.com<br />bookings@mrdeveshteam.com</div>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-green-600 rounded-lg p-3"><MapPin className="text-white" size={20} /></span>
              <div>
                <div className="font-semibold text-gray-700">Location</div>
                <div className="text-gray-600 text-sm">Varanasi, Uttar Pradesh<br />Serving Pan India</div>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener" className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-lg text-center shadow">WhatsApp</a>
              <a href="tel:+919876543210" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-center shadow">Call Now</a>
            </div>
          </div>
          <div className="mt-8 rounded-2xl overflow-hidden shadow">
            <iframe
              title="Location Map"
              src="https://www.google.com/maps?q=Varanasi,+Uttar+Pradesh,+India&output=embed"
              width="100%"
              height="180"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        {/* Right: Booking Form */}
        <div>
          <form className="bg-white rounded-2xl shadow p-8">
            <h3 className="font-bold text-lg mb-4">Book Your Session</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Full Name *" className="w-full border px-4 py-2 rounded-lg" required />
              <input type="email" placeholder="Email Address *" className="w-full border px-4 py-2 rounded-lg" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="tel" placeholder="Phone Number *" className="w-full border px-4 py-2 rounded-lg" required />
              <input type="date" placeholder="Event Date" className="w-full border px-4 py-2 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <select className="w-full border px-4 py-2 rounded-lg">
                <option value="">Select event type</option>
                <option>Wedding</option>
                <option>Corporate</option>
                <option>Birthday</option>
                <option>Portrait</option>
                <option>Other</option>
              </select>
              <input type="text" placeholder="Venue" className="w-full border px-4 py-2 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <select className="w-full border px-4 py-2 rounded-lg">
                <option value="">Select guest count</option>
                <option>Less than 50</option>
                <option>50-150</option>
                <option>150-500</option>
                <option>500+</option>
              </select>
              <select className="w-full border px-4 py-2 rounded-lg">
                <option value="">Select budget range</option>
                <option>Below ₹30k</option>
                <option>₹30k–90k</option>
                <option>₹90k–2L</option>
                <option>₹2L+</option>
              </select>
            </div>
            <div className="mb-4">
              <div className="font-semibold text-gray-700 mb-2">Services Required</div>
              <div className="grid grid-cols-2 gap-2 text-[15px]">
                <label className="flex items-center gap-2"><input type="checkbox" /> Wedding Photography</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> Wedding Videography</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> Corporate Events</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> Birthday Parties</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> Portrait Sessions</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> Drone Coverage</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> Event Highlights</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> Product Photography</label>
              </div>
            </div>
            <div className="mb-6">
              <textarea maxLength={500} rows={3} className="w-full border px-4 py-2 rounded-lg" placeholder="Tell us more about your event, special requirements, or any questions you have."></textarea>
            </div>
            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-3 rounded-lg shadow transition">
              &#x1F4E9; Send Booking Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
