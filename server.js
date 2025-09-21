import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import resultsRoute from "./routes/results.js";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

// Load assessment config
const assessments = JSON.parse(fs.readFileSync("./config/assessments.json"));
app.get("/api/config", (req, res) => {
  res.json(assessments);
});

// Routes
app.use("/api/results", resultsRoute);

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/assessmentDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error(err));

app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));