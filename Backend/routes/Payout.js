const express = require("express");
const router = express.Router();
const Payout = require("../models/Payout");

// ⭐ GET ALL PAYOUTS — /api/payout/all
router.get("/all", async (req, res) => {
  try {
    const payouts = await Payout.find({}).sort({ createdAt: -1 });

    const mapped = payouts.map((p) => ({
      id: p._id.toString(),
      upiId: p.upiId,
      amount: p.amount,
      remarks: p.remarks,
      status: p.status,
    }));

    return res.json(mapped);
  } catch (err) {
    console.error("GET PAYOUT ERROR:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// ⭐ CREATE PAYOUT REQUEST — /api/payout/create
router.post("/create", async (req, res) => {
  try {
    const { upiId, amount, remarks } = req.body;

    if (!upiId || !amount) {
      return res
        .status(400)
        .json({ message: "UPI ID and Amount are required" });
    }

    const payout = await Payout.create({
      upiId,
      amount,
      remarks,
      status: "Pending",
    });

    return res.json({
      message: "Payout request created",
      id: payout._id,
    });
  } catch (err) {
    console.error("CREATE PAYOUT ERROR:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// ⭐ PROCESS PAYOUT — /api/payout/process?requestId=XYZ
router.post("/process", async (req, res) => {
  try {
    const requestId = req.query.requestId;

    if (!requestId)
      return res.status(400).json({ message: "requestId required" });

    const payout = await Payout.findById(requestId);
    if (!payout) return res.status(404).json({ message: "Not found" });

    payout.status = "Completed";
    await payout.save();

    return res.json({
      message: "Payout approved",
      status: payout.status,
    });
  } catch (err) {
    console.error("PROCESS PAYOUT ERROR:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
