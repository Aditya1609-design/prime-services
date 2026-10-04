// The phone number is NOT written in the code. It comes from the environment
// variable VITE_PHONE_NUMBER (set in .env.local on your computer, and in the
// Vercel dashboard for the live site).
//
// Format: digits only, with country code, no "+" or spaces. Example: 91XXXXXXXXXX
const digits = String(import.meta.env.VITE_PHONE_NUMBER || "").replace(/\D/g, "");

export const HAS_PHONE = digits.length >= 10;

// For tel: links and copying, e.g. "+91XXXXXXXXXX"
export const TEL_NUMBER = HAS_PHONE ? `+${digits}` : "";

// For wa.me links (digits only)
export const WHATSAPP_NUMBER = HAS_PHONE ? digits : "";

// Pretty version shown to visitors, e.g. "+91 XXXXX XXXXX"
export const PHONE_DISPLAY = !HAS_PHONE
  ? ""
  : digits.startsWith("91") && digits.length === 12
  ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`
  : `+${digits}`;

export const WHATSAPP_LINK = HAS_PHONE ? `https://wa.me/${digits}` : "";