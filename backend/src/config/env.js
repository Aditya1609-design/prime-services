require("dotenv").config();

const required = ["RESEND_API_KEY", "CONTACT_RECEIVER_EMAIL"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
}

module.exports = {
  port: process.env.PORT || 5001,
  nodeEnv: process.env.NODE_ENV || "development",
  resendApiKey: process.env.RESEND_API_KEY,
  contactReceiverEmail: process.env.CONTACT_RECEIVER_EMAIL,
  mailFrom: process.env.MAIL_FROM || "onboarding@resend.dev",
  // Comma-separated list. Defaults to your deployed Vercel site + local Vite dev server,
  // so you only need to set ALLOWED_ORIGINS if you add a custom domain.
  allowedOrigins: (
    process.env.ALLOWED_ORIGINS ||
    "https://prime-services-lyart.vercel.app,http://localhost:5173"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};