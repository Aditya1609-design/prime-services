require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");



const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({ origin: true }));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// Contact API
app.post("/contact", async (req, res) => {
    console.log("BODY:", req.body);  
    const { name, phone, service , email} = req.body;
  
    try {
      // Create transporter
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
  
      // Email content
      const mailOptions = {
        from:`"Prime Services" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        subject: "New Contact Form Submission",
        text: `
          New Lead Received:
  
          Name: ${name}
          Phone: ${phone}
          Service: ${service}
          Gmail: ${email}
        `,
      };
  
      // Send email
      await transporter.sendMail(mailOptions);
  
      res.json({
        success: true,
        message: "Email sent successfully ✅",
      });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  });

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
