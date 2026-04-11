import React from "react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://prime-services-t7uo.onrender.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

alert(data.message);

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <section id="contact" className="py-16 px-6 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />
         <input
            type="text"
            name="email"
            placeholder="Gmail"
            onChange={handleChange}
            className="p-3 border rounded-lg"
          /> 

          <select
            name="service"
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          >
            <option value="">Select Service</option>
            <option>Solar Solutions</option>
            <option>Insurance Plans</option>
            <option>Mutual Funds</option>
            <option>Demat Account</option>
          </select>

          <button className="bg-orange-400 text-white py-3 rounded-lg hover:bg-orange-500">
            Submit
          </button>
        </form>
        
      </div>
    </section>
  );
}
