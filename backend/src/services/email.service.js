const { Resend } = require("resend");
const { resendApiKey, contactReceiverEmail, mailFrom } = require("../config/env");
const AppError = require("../utils/AppError");

const resend = new Resend(resendApiKey);

const sendLeadEmail = async ({ name, phone, service, email }) => {
  // Resend does NOT throw on API failures, it returns { data, error }.
  const { data, error } = await resend.emails.send({
    from: mailFrom,
    to: contactReceiverEmail,
    subject: `New Lead: ${service} - ${name}`,
    text: [
      "New Lead Received:",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Email: ${email || "Not provided"}`,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    throw new AppError("Failed to send email notification", 502);
  }

  return data;
};

module.exports = { sendLeadEmail };