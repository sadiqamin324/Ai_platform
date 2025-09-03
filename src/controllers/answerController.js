import Answer from "../models/Answer.js";
import Question from "../models/Question.js";
import User from "../models/User.js";

export const createAnswer = async (req, res) => {
  const { bodyMd } = req.body;
  const q = await Question.findById(req.params.id);
  if (!q) return res.status(404).json({ error:{message:"Not found"} });
  const a = await Answer.create({
    question:q._id, bodyMd, owner:req.user.id, ownerStatus: req.user.status
  });
  await User.findByIdAndUpdate(req.user.id, { $inc: { "stats.answers": 1 } });
  res.status(201).json({ id:a._id });
};

export const updateAnswer = async (req, res) => {
  const a = await Answer.findById(req.params.id);
  if (!a) return res.status(404).json({ error:{message:"Not found"} });
  if (a.owner.toString() !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error:{message:"Forbidden"} });
  if (req.body.bodyMd!==undefined) a.bodyMd = req.body.bodyMd;
  await a.save();
  res.json({ ok:true });
};

export const deleteAnswer = async (req, res) => {
  const a = await Answer.findById(req.params.id);
  if (!a) return res.status(404).json({ error:{message:"Not found"} });
  if (a.owner.toString() !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error:{message:"Forbidden"} });
  await a.deleteOne();
  res.json({ ok:true });
};

export const voteAnswer = async (req, res) => {
  const { value } = req.body; // 1 | -1 | 0
  const a = await Answer.findById(req.params.id);
  if (!a) return res.status(404).json({ error:{message:"Not found"} });
  a.votes.up = a.votes.up.filter(u=>u.toString()!==req.user.id);
  a.votes.down = a.votes.down.filter(u=>u.toString()!==req.user.id);
  if (value===1) a.votes.up.push(req.user.id);
  if (value===-1) a.votes.down.push(req.user.id);
  a.score = a.votes.up.length - a.votes.down.length;
  await a.save();
  res.json({ score: a.score });
};
