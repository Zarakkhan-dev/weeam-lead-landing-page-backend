const express = require("express");
const { submitContact, getSubmissions } = require("../controllers/contactController");
const { protect } = require("../middleware/auth");
const { adminOnly } = require("../middleware/roles");

const router = express.Router();

router.post("/", submitContact);
router.get("/", protect, adminOnly, getSubmissions);

module.exports = router;
