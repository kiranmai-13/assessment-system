import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  registerNumber: String,
  assessmentType: String,
  score: Number,
  grade: String
});

export default mongoose.model("Result", resultSchema);