import Bid from "../models/Bid.js";
import Job from "../models/Job.js";

export const placeBid = async (req, res) => {
  try {
    const { gigId, message, price } = req.body;

    const newBid = await Bid.create({
      gigId,
      userId: req.userId,  
      message,
      price,
      status: "pending"
    });

    return res.json({ success: true, bid: newBid });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to submit bid" });
  }
};

export const getBidsByJob = async (req, res) => {
  try {
    const { gigId } = req.params;
    const bids = await Bid.find({ gigId })
      .populate("userId", "name email");

    res.json({ success: true, bids });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch bids" });
  }
};

export const hireBid = async (req, res) => {
  try {
    const { bidId } = req.params;

    const selectedBid = await Bid.findById(bidId);
    if (!selectedBid) {
      return res.status(404).json({ error: "Bid not found" });
    }

    await Job.findByIdAndUpdate(selectedBid.gigId, { status: "assigned" });
    await Bid.findByIdAndUpdate(bidId, { status: "hired" });

    await Bid.updateMany(
      { gigId: selectedBid.gigId, _id: { $ne: bidId } },
      { status: "rejected" }
    );

    res.json({ success: true, message: "Freelancer hired successfully!" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to hire freelancer" });
  }
};

export const rejectBid = async (req, res) => {
  try {
    const { bidId } = req.params;

    const bid = await Bid.findById(bidId);
    if (!bid) return res.status(404).json({ error: "Bid not found" });

    await Bid.findByIdAndUpdate(bidId, { status: "rejected" });

    res.json({ success: true, message: "Bid rejected" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to reject bid" });
  }
};
