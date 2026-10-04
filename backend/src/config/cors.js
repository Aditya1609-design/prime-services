const { allowedOrigins } = require("./env");

module.exports = {
  origin: allowedOrigins,
  methods: ["GET", "POST"],
};