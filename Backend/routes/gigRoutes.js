const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { createGig, getGigs, getGigById } = require("../controllers/gigController");

// Public routes
router.get("/", getGigs);
router.get("/:id", getGigById);

// Protected route
router.post("/", protect, createGig);

module.exports = router;
