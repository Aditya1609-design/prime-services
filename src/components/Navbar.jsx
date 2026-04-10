import React, { useState, useEffect } from "react";
import { Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-4 transition duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md text-blue-900"
          : "text-white"
      }`}
    >
      
      {/* Logo */}
      <h1 className="text-2xl font-bold">
        Prime <span className="text-orange-400">Services</span>
      </h1>

      {/* Links */}
      <ul className="hidden md:flex gap-6">
        <li className="hover:text-orange-400 cursor-pointer">
          <a href="#home">Home</a>
        </li>
        <li className="hover:text-orange-400 cursor-pointer">
          <a href="#services">Services</a>
        </li>
        <li className="hover:text-orange-400 cursor-pointer">
          <a href="#about">About</a>
        </li>
        <li className="hover:text-orange-400 cursor-pointer">
          <a href="#contact">Contact</a>
        </li>
      </ul>

      {/* Button */}
      <button className="bg-orange-400 px-4 py-2 rounded-lg font-semibold hover:bg-orange-500 transition">
      <a
  href="tel:+917206777764"
  className="bg-orange-400 px-4 py-2 rounded-lg font-semibold hover:bg-orange-500 transition shadow-md inline-flex items-center gap-2"
>
  <Phone size={18} />
  Call Now
</a>
      </button>
    </nav>
  );
}