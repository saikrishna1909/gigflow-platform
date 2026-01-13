const mongoose = require("mongoose");
const Bid = require("../models/Bid");
const Gig = require("../models/Gig");

// Submit a bid (Protected)
exports.submitBid = async (req, res) => {
  try {
    const { gigId, message, price } = req.body;

    if (!gigId || !message || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if gig exists
    const gig = await Gig.findById(gigId);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    // Prevent bidding on assigned gigs
    if (gig.status !== "open") {
      return res.status(400).json({ message: "Cannot bid on assigned gig" });
    }

    const bid = await Bid.create({
      gigId,
      freelancerId: req.user._id,
      message,
      price,
    });

    res.status(201).json({ message: "Bid submitted successfully", bid });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to submit bid" });
  }
};

// Get all bids for a gig (Owner only)
exports.getBidsForGig = async (req, res) => {
  try {
    const gigId = req.params.gigId;

    const gig = await Gig.findById(gigId);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    // Only owner can see bids
    if (gig.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const bids = await Bid.find({ gigId }).populate("freelancerId", "name email");
    res.json(bids);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch bids" });
  }
};

// Hire a freelancer (atomic update with transaction)
exports.hireBid = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const bidId = req.params.bidId;

    // Find the bid
    const bid = await Bid.findById(bidId).session(session);
    if (!bid) return res.status(404).json({ message: "Bid not found" });

    const gig = await Gig.findById(bid.gigId).session(session);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    // Only owner can hire
    if (gig.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Check if gig is already assigned
    if (gig.status === "assigned") {
      return res.status(400).json({ message: "Gig already assigned" });
    }

    // 1️⃣ Update gig status
    gig.status = "assigned";
    await gig.save({ session });

    // 2️⃣ Update selected bid to hired
    bid.status = "hired";
    await bid.save({ session });

    // 3️⃣ Update all other bids to rejected
    await Bid.updateMany(
      { gigId: gig._id, _id: { $ne: bid._id } },
      { $set: { status: "rejected" } },
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    res.json({ message: `Freelancer hired successfully for ${gig.title}` });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error(error);
    res.status(500).json({ message: "Failed to hire freelancer" });
  }
};
