"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="font-sans bg-gray-900 text-gray-100">
      {/* Header */}
      <header className="bg-black text-white p-6 flex justify-between items-center shadow-lg fixed w-full top-0 z-50">
        <h1 className="text-2xl font-bold">Dream Interiors</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-yellow-400">Home</a>
          <a href="#" className="hover:text-yellow-400">About</a>
          <a href="#" className="hover:text-yellow-400">Services</a>
          <a href="#" className="hover:text-yellow-400">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="h-[100vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-gray-800 via-black to-gray-900 px-6">
        <motion.h2
          className="text-5xl font-extrabold mb-4 text-yellow-400"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Stylish & Modern Interiors
        </motion.h2>
        <motion.p
          className="max-w-2xl text-lg mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          At Dream Interiors, we create luxurious, stylish, and unique spaces that define elegance. 
          Your home, your office, your world – designed to perfection.
        </motion.p>
        <motion.button
          className="bg-yellow-500 text-black px-8 py-3 rounded-full hover:bg-yellow-400"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Explore Services
        </motion.button>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 text-center bg-gray-800">
        <motion.h3
          className="text-4xl font-bold mb-6 text-yellow-400"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          About Us
        </motion.h3>
        <p className="max-w-4xl mx-auto text-lg leading-relaxed">
          We are a creative interior design agency with a passion for modern spaces.
          Our mission is to combine functionality and beauty in every project.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-gray-900">
        <h3 className="text-4xl font-bold mb-12 text-center text-yellow-400">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { title: "🏠 Residential Design", text: "Cozy and stylish interiors for homes." },
            { title: "🏢 Office Interiors", text: "Boost productivity with modern office setups." },
            { title: "🏬 Commercial Projects", text: "Luxurious interiors for hotels & restaurants." },
          ].map((service, i) => (
            <motion.div
              key={i}
              className="p-6 bg-gray-800 rounded-lg shadow-lg hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.3 }}
            >
              <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
              <p>{service.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 bg-gray-800 text-center">
        <h3 className="text-4xl font-bold mb-6 text-yellow-400">Contact Us</h3>
        <p className="max-w-xl mx-auto mb-8">
          Let’s transform your dream space into reality. Get in touch with us today!
        </p>
        <form className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded mb-4 text-black"
          ></textarea>
          <button className="w-full bg-yellow-500 py-3 font-semibold rounded hover:bg-yellow-400">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center">
        <p>© 2025 Dream Interiors Dark | Designed by Sheeza Fatima</p>
      </footer>
    </div>
  );
}
