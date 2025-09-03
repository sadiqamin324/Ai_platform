import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  entityType: { type: String, enum: ["question","answer","comment"], required: true },
  entityId:   { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  reporter:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  reason:     { type: String, default: "" },
  status:     { type: String, enum: ["open","resolved"], default: "open" }
}, { timestamps: true });

export default mongoose.model("Report", reportSchema);
 