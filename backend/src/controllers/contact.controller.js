const { sendLeadEmail } = require("../services/email.service");

const submitContact = async (req, res) => {
  // req.body has already been validated and sanitized by validateContact
  await sendLeadEmail(req.body);

  res.status(200).json({
    success: true,
    message: "Form submitted successfully ✅",
  });
};

module.exports = { submitContact };