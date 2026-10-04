const express = require("express");
const { submitContact } = require("../controllers/contact.controller");
const validateContact = require("../middlewares/validateContact");

const router = express.Router();

// POST /contact
router.post("/", validateContact, submitContact);

module.exports = router;