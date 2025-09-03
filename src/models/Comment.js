import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  parentType: { type: String, enum: ["question","answer"], required: true },
  parentId:   { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  bodyMd:     { type: String, required: true },
  owner:      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ownerStatus:{ type: String, default: "active" }
}, { timestamps: true });

export default mongoose.model("Comment", commentSchema);
