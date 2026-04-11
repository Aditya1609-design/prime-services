import React from "react";
import { motion } from "framer-motion";

const stats = [
  { number: "100+", label: "Happy Clients" },
  { number: "1+", label: "Years Experience" },
  { number: "100+", label: "Projects Completed" },
  { number: "24/7", label: "Customer Support" },
];

export default function Stats() {
  return (
    <section className="py-20 px-6 bg-blue-900 text-white text-center">
      
      <h2 className="text-4xl font-bold mb-12">
        Our Achievements
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="p-6"
          >
            <h3 className="text-4xl font-bold text-orange-400 mb-2">
              {stat.number}
            </h3>
            <p className="text-gray-200">{stat.label}</p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}
