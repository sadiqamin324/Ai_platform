import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  question: { type: mongoose.Schema.Types.ObjectId, ref: "Question", index: true }
}, { timestamps: true });

bookmarkSchema.index({ user: 1, question: 1 }, { unique: true });

export default mongoose.model("Bookmark", bookmarkSchema);
