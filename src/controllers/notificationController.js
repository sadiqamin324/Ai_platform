import Notification from "../models/Notification.js";

export const listNotifications = async (req, res) => {
  const n = await Notification.find({ user: req.user.id }).sort({ createdAt:-1 }).lean();
  res.json(n.map(x=>({ id:x._id, text:x.text, read:x.read, createdAt:x.createdAt })));
};

export const markAllRead = async (req, res) => {
  await Notification.updateMany({ user:req.user.id, read:false }, { $set: { read:true } });
  res.json({ ok:true });
};
