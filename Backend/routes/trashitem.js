const express = require("express");
const router = express.Router();
const TrashItem = require("../models/TrashItem");

// add (POST /api/trashitem/add) — used by AddTrash component
router.post("/add", async (req, res) => {
  try {
    const { name, price, image, description } = req.body;
    if (!name || !price) return res.status(400).json({ message: "Name and price required" });

    const item = new TrashItem({ name, price, image, description });
    await item.save();
    return res.json({ message: "Item added", id: item._id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// all (GET /api/trashitem/all)
router.get("/all", async (req, res) => {
  try {
    const items = await TrashItem.find({}).sort({ createdAt: -1 });
    // map to include id field expected by front-end
    const mapped = items.map(i => ({ id: i._id.toString(), name: i.name, price: i.price, image: i.image, description: i.description }));
    return res.json(mapped);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// get single (GET /api/trashitem/:id)
router.get("/:id", async (req, res) => {
  try {
    const item = await TrashItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found" });
    return res.json({ id: item._id.toString(), name: item.name, price: item.price, image: item.image, description: item.description });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// update (PUT /api/trashitem/update/:id)
router.put("/update/:id", async (req, res) => {
  try {
    const { name, price, image, description } = req.body;
    const item = await TrashItem.findByIdAndUpdate(req.params.id, { name, price, image, description }, { new: true });
    if (!item) return res.status(404).json({ message: "Not found" });
    return res.json({ message: "Updated", item });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// delete (DELETE /api/trashitem/delete/:id)
router.delete("/delete/:id", async (req, res) => {
  try {
    const item = await TrashItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found" });
    return res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
