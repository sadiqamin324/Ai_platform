import mongoose from "mongoose";

const tagSchema = new mongoose.Schema({
  name: { type: String, unique: true, required: true, index: true },
  slug: { type: String, unique: true, required: true, index: true },
  description: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Tag", tagSchema);
