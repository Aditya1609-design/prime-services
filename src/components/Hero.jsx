import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative text-white py-32 px-6 text-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509391366360-2e959784a276')",
      }}
    >
      <div className="absolute inset-0 bg-blue-950/80"></div>

      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Your Trusted Partner in Solar, Insurance & Investments
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-lg mb-6 max-w-2xl mx-auto"
        >
          We provide affordable solar solutions, secure insurance plans,
          and smart investment options to grow your future.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#contact"
            className="bg-orange-400 px-6 py-3 rounded-lg font-semibold hover:bg-orange-500 transition"
          >
            Get Free Consultation
          </a>

          <a
            href="#services"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-900 transition"
          >
            Learn More
          </a>
        </motion.div>
      </div>
    </section>
  );
}