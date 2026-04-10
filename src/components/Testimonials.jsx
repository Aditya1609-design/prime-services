import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Sharma",
    text: "Excellent service! Helped me install solar panels and save a lot on electricity bills. Highly recommended.",
  },
  {
    name: "Priya Verma",
    text: "Very professional and trustworthy. Got the best insurance plan for my family with complete guidance.",
  },
  {
    name: "Amit Gupta",
    text: "Smooth and hassle-free experience while opening my Demat account. Great support throughout.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-gray-100 text-center">
      
      <h2 className="text-4xl font-bold mb-12">
        What Our Clients Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <p className="text-gray-600 mb-4 leading-relaxed">
              “{t.text}”
            </p>

            <h4 className="font-semibold text-blue-900">
              — {t.name}
            </h4>
          </motion.div>
        ))}

      </div>

    </section>
  );
}