require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");

const app = express();

// ✅ Correct port (IMPORTANT for Render)
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
  origin: "https://prime-services-lyart.vercel.app" // ❌ no slash at end
}));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// Contact API
app.post("/contact", async (req, res) => {
  const { name, phone, service, email } = req.body;

  try {
    // Send email using Resend
    await resend.emails.send({
      from: "onboarding@resend.dev", // default sender (works without domain setup)
      to: "yadav16092004@gmail.com", // your email
      subject: "New Contact Form Submission",
      text: `
New Lead Received:

Name: ${name}
Phone: ${phone}
Service: ${service}
Email: ${email || "Not provided"}
      `,
    });

    res.json({
      success: true,
      message: "Form submitted successfully ✅",
    });

  } catch (error) {
    console.error("ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});