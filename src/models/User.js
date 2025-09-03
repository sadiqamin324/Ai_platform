import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username:     { type: String, unique: true, required: true, index: true },
  name:         { type: String, required: true },
  email:        { type: String, unique: true, required: true, index: true },
  passwordHash: { type: String, required: true },
  role:         { type: String, enum: ["user", "admin"], default: "user" },
  status:       { type: String, enum: ["active", "banned", "shadowbanned"], default: "active" },
  bio:          { type: String, default: "" },
  avatarUrl:    { type: String, default: "" },
  stats: {
    reputation:       { type: Number, default: 0 },
    questions:        { type: Number, default: 0 },
    answers:          { type: Number, default: 0 },
    upvotes_received: { type: Number, default: 0 }
  },
  tokenVersion: { type: Number, default: 1 }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
