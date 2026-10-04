const AppError = require("../utils/AppError");
const { SERVICES } = require("../utils/constants");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContact = (req, res, next) => {
  const body = req.body || {};

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const service = String(body.service || "").trim();
  const email = String(body.email || "").trim();

  if (name.length < 2 || name.length > 100) {
    throw new AppError("Name must be between 2 and 100 characters", 400);
  }

  const phoneDigits = phone.replace(/[\s()+-]/g, "");
  if (!/^\d{10,15}$/.test(phoneDigits)) {
    throw new AppError("Please enter a valid phone number", 400);
  }

  if (!SERVICES.includes(service)) {
    throw new AppError("Please select a valid service", 400);
  }

  if (email && (email.length > 254 || !EMAIL_REGEX.test(email))) {
    throw new AppError("Please enter a valid email address", 400);
  }

  // Replace the raw body with the cleaned values
  req.body = { name, phone, service, email };
  next();
};

module.exports = validateContact;