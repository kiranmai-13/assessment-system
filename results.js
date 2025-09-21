import express from "express";
import Result from "../models/Result.js";

const router = express.Router();

// Get result by register number
router.get("/:regNo", async (req, res) => {
  try {
    const results = await Result.find({ registerNumber: req.params.regNo });
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add result
router.post("/", async (req, res) => {
  try {
    const result = new Result(req.body);
    await result.save();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;