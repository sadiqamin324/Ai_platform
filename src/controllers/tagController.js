import Tag from "../models/Tag.js";
import { toSlug } from "../utils/hashing.js";
import Question from "../models/Question.js";

export const listTags = async (_req, res) => {
  const tags = await Tag.find({}, { name:1, slug:1 }).sort({ name:1 }).lean();
  res.json(tags);
};

export const createTag = async (req, res) => {
  const { name, description = "" } = req.body;
  const slug = toSlug(name);
  const t = await Tag.create({ name, slug, description });
  res.status(201).json(t);
};

export const updateTag = async (req, res) => {
  const t = await Tag.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
  res.json(t);
};

export const deleteTag = async (req, res) => {
  await Tag.findByIdAndDelete(req.params.id);
  res.json({ ok:true });
};

export const mergeTags = async (req, res) => {
  const { fromSlug, toSlug } = req.body;
  const to = await Tag.findOne({ slug: toSlug });
  const from = await Tag.findOne({ slug: fromSlug });
  if (!to || !from) return res.status(404).json({ error:{message:"Tag not found"} });
  await Question.updateMany({ tags: from._id }, { $addToSet: { tags: to._id }, $pull: { tags: from._id } });
  await Tag.deleteOne({ _id: from._id });
  res.json({ ok:true });
};
