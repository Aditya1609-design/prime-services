const express = require("express");
const contactRoutes = require("./contact.routes");

const router = express.Router();

// Health check (same as your old "Test route")
router.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

router.use("/contact", contactRoutes);

module.exports = router;