const { nodeEnv } = require("../config/env");

// Express recognises error middleware by its 4 arguments, keep `next`.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  if (!err.isOperational) {
    console.error("UNEXPECTED ERROR:", err);
  }

  res.status(statusCode).json({
    success: false,
    // Don't leak internal error details to clients in production
    message:
      err.isOperational || nodeEnv !== "production"
        ? err.message
        : "Something went wrong on our side",
  });
};

module.exports = errorHandler;