import React from "react";
import { MessageCircle } from "lucide-react";
import { HAS_PHONE, WHATSAPP_LINK } from "../config/contact";

const DEFAULT_MESSAGE =
  "Hi, I'd like to know more about your services (solar, insurance, mutual funds, demat).";

export default function WhatsAppButton() {
  // If the phone number setting is missing, don't show a broken button
  if (!HAS_PHONE) return null;

  const link = `${WHATSAPP_LINK}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center"
    >
      {/* Label: appears on hover (desktop only) */}
      <span className="hidden md:block mr-3 px-3 py-2 rounded-lg bg-white text-blue-900 text-sm font-semibold shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition">
        Chat with us
      </span>

      <span className="relative flex h-14 w-14">
        {/* Soft pulse ring to draw attention (disabled for reduced-motion users) */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 animate-ping motion-reduce:animate-none"></span>
        <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg group-hover:bg-green-600 transition">
          <MessageCircle size={28} />
        </span>
      </span>
    </a>
  );
}