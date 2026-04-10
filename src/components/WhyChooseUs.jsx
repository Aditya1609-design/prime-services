import React from "react";
import { CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-gray-100">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-blue-900">
            Why Choose Prime Services?
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            We focus on delivering reliable solutions that help you save money,
            secure your future, and make smarter financial decisions with confidence.
          </p>

          <div className="space-y-4">

            <div className="flex items-start gap-3">
              <CheckCircle className="text-orange-400 mt-1" />
              <p className="text-gray-700">
                Expert guidance tailored to your needs
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-orange-400 mt-1" />
              <p className="text-gray-700">
                Affordable and reliable solutions
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-orange-400 mt-1" />
              <p className="text-gray-700">
                End-to-end support from start to finish
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-orange-400 mt-1" />
              <p className="text-gray-700">
                Trusted by multiple satisfied clients
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc"
            alt="professional service"
            className="rounded-2xl shadow-lg"
          />
        </div>

      </div>

    </section>
  );
}