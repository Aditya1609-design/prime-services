// Error with an HTTP status code, so controllers/services can throw
// meaningful errors and the error middleware knows how to respond.
class AppError extends Error {
    constructor(message, statusCode = 500) {
      super(message);
      this.statusCode = statusCode;
      this.isOperational = true;
    }
  }
  
  module.exports = AppError;