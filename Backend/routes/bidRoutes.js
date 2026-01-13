const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  submitBid,
  getBidsForGig,
  hireBid,
} = require("../controllers/bidController");

// Submit a bid (freelancer)
router.post("/", protect, submitBid);

// Get all bids for a gig (owner)
router.get("/:gigId", protect, getBidsForGig);

// Hire a freelancer (owner)
router.patch("/:bidId/hire", protect, hireBid);

module.exports = router;
