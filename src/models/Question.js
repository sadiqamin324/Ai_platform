import mongoose from "mongoose";

const votesSchema = new mongoose.Schema({
  up:   [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  down: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { _id: false });

const questionSchema = new mongoose.Schema({
  title:   { type: String, required: true, index: "text" },
  bodyMd:  { type: String, default: "", index: "text" },
  owner:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ownerStatus: { type: String, default: "active" },
  tags:    [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
  votes:   { type: votesSchema, default: () => ({ up: [], down: [] }) },
  score:   { type: Number, default: 0 },
  bookmarkCount: { type: Number, default: 0 },
  viewCount: { type: Number, default: 0 },
  pinnedAt: { type: Date, default: null }
}, { timestamps: true });

export default mongoose.model("Question", questionSchema);
