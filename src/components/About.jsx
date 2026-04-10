import React from "react";
import { ShieldCheck, UserCheck, Handshake } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-16 px-6 text-center">
      
      <h2 className="text-3xl font-bold mb-6">
        About Prime Services
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 mb-10">
        Prime Services is your one-stop solution for solar installations,
        insurance planning, and smart investment strategies. Led by Kailash Yadav,
        we aim to provide personalized financial and energy solutions that help
        you secure your future and save money.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
  
        <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100 text-center">
    
          <div className="flex justify-center mb-4">
            <ShieldCheck className="w-10 h-10 text-blue-900" />
          </div>

          <h3 className="font-semibold text-xl mb-3 text-blue-900">
            Trusted Advisor
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Get honest, transparent guidance you can rely on, helping you make confident decisions for your future without confusion or pressure.
          </p>
        </div>


        <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100 text-center">
    
          <div className="flex justify-center mb-4">
            <UserCheck className="w-10 h-10 text-blue-900" />
          </div>

          <h3 className="font-semibold text-xl mb-3 text-blue-900">
            Personalized Plans
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Every solution is tailored to your needs, ensuring your investments, insurance, and energy choices align perfectly with your goals.
          </p>
        </div>


        <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100 text-center">
    
          <div className="flex justify-center mb-4">
            <Handshake className="w-10 h-10 text-blue-900" />
          </div>

          <h3 className="font-semibold text-xl mb-3 text-blue-900">
            End-to-End Support
          </h3>

          <p className="text-gray-600 leading-relaxed">
            From your first consultation to final execution, we stay with you at every step, making the entire process smooth and stress-free.
          </p>
        </div>

      </div>
      
    </section>
  );
}