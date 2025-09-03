import mongoose from "mongoose";

const votesSchema = new mongoose.Schema({
  up:   [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  down: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { _id: false });

const answerSchema = new mongoose.Schema({
  question: { type: mongoose.Schema.Types.ObjectId, ref: "Question", index: true, required: true },
  bodyMd:   { type: String, required: true },
  owner:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ownerStatus: { type: String, default: "active" },
  votes:    { type: votesSchema, default: () => ({ up: [], down: [] }) },
  score:    { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model("Answer", answerSchema);
