import express from "express";
import Poll from "../models/Poll.js";

const router = express.Router();

// Create poll
router.post("/create", async (req, res) => {
  try {
    const poll = await Poll.create(req.body);
    res.json(poll);
  } catch (error) {
    res.status(500).json({ message: "Error creating poll", error });
  }
});

// Get poll by ID
router.get("/:id", async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);
    res.json(poll);
  } catch (error) {
    res.status(404).json({ message: "Poll not found" });
  }
});

export default router;
