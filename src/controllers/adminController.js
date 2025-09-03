import Report from "../models/Report.js";
import User from "../models/User.js";

export const listReports = async (_req, res) => {
  const r = await Report.find({}).sort({ createdAt:-1 }).lean();
  res.json(r.map(x=>({ id:x._id, type:x.entityType, reason:x.reason, status:x.status })));
};

export const resolveReport = async (req, res) => {
  await Report.findByIdAndUpdate(req.params.id, { $set: { status:"resolved" } });
  res.json({ ok:true });
};

export const listUsers = async (_req, res) => {
  const users = await User.find({}, { name:1, email:1, role:1, status:1 }).lean();
  res.json(users.map(u=>({ id:u._id, name:u.name, email:u.email, role:u.role, status:u.status })));
};

export const banUser = async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { $set: { status:"banned" } });
  res.json({ ok:true });
};

export const shadowbanUser = async (req, res) => {
  const u = await User.findById(req.params.id).lean();
  const next = u?.status==="shadowbanned" ? "active" : "shadowbanned";
  await User.findByIdAndUpdate(req.params.id, { $set: { status: next } });
  res.json({ status: next });
};

export const setUserRole = async (req, res) => {
  const { role } = req.body; // "user" | "admin"
  await User.findByIdAndUpdate(req.params.id, { $set: { role } });
  res.json({ ok:true });
};
