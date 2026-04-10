import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, ClipboardList, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: <MessageCircle className="w-10 h-10 text-orange-400" />,
    title: "Consultation",
    desc: "We understand your needs and suggest the best solutions tailored specifically for you.",
  },
  {
    icon: <ClipboardList className="w-10 h-10 text-orange-400" />,
    title: "Planning",
    desc: "We design a clear plan to ensure efficient execution with maximum benefits.",
  },
  {
    icon: <CheckCircle className="w-10 h-10 text-orange-400" />,
    title: "Execution",
    desc: "We implement the solution smoothly and provide full support at every step.",
  },
];

export default function Process() {
  return (
    <section className="py-24 px-6 bg-gray-50 text-center">
      
      <h2 className="text-4xl font-bold mb-4">
        How We Work
      </h2>

      <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
        Our simple and effective process ensures you get the best results with complete transparency and support.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {steps.map((step, index) => (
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
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <div className="flex justify-center mb-4">
              {step.icon}
            </div>

            <h3 className="text-xl font-semibold mb-3 text-blue-900">
              {step.title}
            </h3>

            <p className="text-gray-600 leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}