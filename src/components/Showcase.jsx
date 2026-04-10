import React from "react";
import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1509391366360-2e959784a276",
  "https://images.unsplash.com/photo-1604147495798-57beb5d6af73",
  "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc",
  "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e",
];

export default function Showcase() {
  return (
    <section className="py-24 px-6 bg-white text-center">
      
      <h2 className="text-4xl font-bold mb-4">
        Our Work & Solutions
      </h2>

      <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
        Take a look at the solutions we provide to help our clients save energy,
        secure their future, and grow their investments.
      </p>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        
        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <img
              src={img}
              alt="showcase"
              className="w-full h-56 object-cover hover:scale-110 transition duration-500"
            />
          </motion.div>
        ))}

      </div>

    </section>
  );
}