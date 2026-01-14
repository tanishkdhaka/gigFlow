import Bid from "../models/bid.js";
import Gig from "../models/gig.js";

export const createBid = async (req, res) => {
  const { gigId, amount, message } = req.body;
  const bidderId = req.user._id;

  if (!gigId || !amount || !message) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const gig = await Gig.findById(gigId);
  if (!gig) {
    return res.status(404).json({ message: "Gig not found" });
  }

  if (gig.status !== "open") {
    return res.status(400).json({ message: "Gig is not open" });
  }

  if (gig.ownerId.toString() === bidderId.toString()) {
    return res.status(403).json({ message: "Cannot bid on your own gig" });
  }

  try {
    const bid = await Bid.create({
      gigId,
      bidderId,
      amount,
      message
    });

    res.status(201).json(bid);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Already bid on this gig" });
    }
    throw err;
  }
};

export const getBidsForGig = async (req, res) => {
    const { gigId } = req.params;
  
    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }
  
    if (gig.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }
  
    const bids = await Bid.find({ gigId })
      .populate("bidderId", "email")
      .sort({ createdAt: 1 });
  
    res.json(bids);
  };
  export const hireBid = async (req, res) => {
    const { bidId } = req.params;
  
    const bid = await Bid.findById(bidId);
    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }
  
    const gig = await Gig.findById(bid.gigId);
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }
  
    if (gig.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }
  
    if (gig.status !== "open") {
      return res.status(400).json({ message: "Gig already closed" });
    }
  
   
    await Bid.updateMany(
      { gigId: gig._id },
      { status: "rejected" }
    );
  
    bid.status = "accepted";
    await bid.save();
  
    gig.status = "assigned";
    await gig.save();
  
    res.json({ message: "Bid accepted, gig assigned" });
  };
  
  