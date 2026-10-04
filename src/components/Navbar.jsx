import React, { useState, useEffect, useRef } from "react";
import { Phone, Copy, Check, MessageCircle, Menu, X } from "lucide-react";
import { HAS_PHONE, TEL_NUMBER, PHONE_DISPLAY, WHATSAPP_LINK } from "../config/contact";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCallCard, setShowCallCard] = useState(false);
  const [copied, setCopied] = useState(false);
  const callRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the call card when clicking outside it or pressing Escape
  useEffect(() => {
    if (!showCallCard) return;

    const handleClickOutside = (e) => {
      if (callRef.current && !callRef.current.contains(e.target)) {
        setShowCallCard(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setShowCallCard(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showCallCard]);

  // Close the mobile menu when clicking outside it or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const handleCallClick = (e) => {
    // Phones/tablets have a touchscreen as the main input: let the tel: link dial.
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    // Laptops/desktops can't place calls: show the number instead of the
    // confusing "open FaceTime/Skype" browser pop-up.
    e.preventDefault();
    setShowCallCard((prev) => !prev);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(TEL_NUMBER);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 sm:px-8 py-4 transition duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md text-blue-900"
          : "text-white"
      }`}
    >
      {/* Logo */}
      <h1 className="text-xl sm:text-2xl font-bold">
        Prime <span className="text-orange-400">Services</span>
      </h1>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-6">
        {NAV_LINKS.map((link) => (
          <li key={link.href} className="hover:text-orange-400 cursor-pointer">
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        {/* Call Now (hidden if no phone number is configured) */}
        {HAS_PHONE && (
        <div className="relative" ref={callRef}>
          <a
            href={`tel:${TEL_NUMBER}`}
            onClick={handleCallClick}
            aria-label="Call now"
            className="bg-orange-400 text-white px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-orange-500 transition shadow-md inline-flex items-center gap-2"
          >
            <Phone size={18} />
            <span className="hidden sm:inline">Call Now</span>
          </a>

          {showCallCard && (
            <div className="absolute right-0 mt-3 w-72 bg-white text-blue-900 rounded-xl shadow-xl border border-gray-100 p-4 text-left">
              <p className="text-sm text-gray-500 mb-1">Call us on</p>
              <p className="text-xl font-bold mb-4">{PHONE_DISPLAY}</p>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-blue-900 rounded-lg py-2 text-sm font-semibold hover:bg-blue-900 hover:text-white transition"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied!" : "Copy number"}
                </button>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-green-500 text-white rounded-lg py-2 text-sm font-semibold hover:bg-green-600 transition"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
        )}

        {/* Mobile menu (hamburger) - only visible below md */}
        <div className="md:hidden" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {menuOpen && (
            <ul className="absolute top-full left-0 w-full bg-white text-blue-900 shadow-lg border-t border-gray-100">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="border-b border-gray-100 last:border-b-0">
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-6 py-4 font-medium hover:bg-gray-50 hover:text-orange-500 transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}