import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Solar Solutions",
    desc: "Affordable solar panel installation to reduce electricity bills.",
  },
  {
    title: "Insurance Plans",
    desc: "Health and term insurance for complete financial protection.",
  },
  {
    title: "Mutual Funds",
    desc: "Smart investment options for long-term wealth growth.",
  },
  {
    title: "Demat Account",
    desc: "Easy account setup for stock market investments.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 px-6 bg-gray-100 text-center">
      
      <h2 className="text-3xl font-bold mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {services.map((service, index) => (
         <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 border border-gray-100"
        >
            <h3 className="text-xl font-semibold mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
}