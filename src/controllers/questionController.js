import Question from "../models/Question.js";
import Answer from "../models/Answer.js";
import Comment from "../models/Comment.js";
import Tag from "../models/Tag.js";
import Bookmark from "../models/Bookmark.js";
import User from "../models/User.js";

export const listQuestions = async (req, res) => {
  const { sort="new", page=1, limit=20, q } = req.query;
  const skip = (Math.max(+page,1)-1)*Math.min(+limit,50);
  const query = { ownerStatus: { $ne: "shadowbanned" } };
  if (q) query.$text = { $search: q };

  let items = await Question.find(query)
    .populate("tags", "name slug")
    .skip(skip).limit(Math.min(+limit,50))
    .lean();

  if (sort==="votes") items.sort((a,b)=> (b.score)-(a.score));
  else if (sort==="active") items.sort((a,b)=> new Date(b.updatedAt)-new Date(a.updatedAt));
  else items.sort((a,b)=> new Date(b.createdAt)-new Date(a.createdAt));

  const data = items.map(r => ({
    id: r._id, title: r.title,
    tags: r.tags.map(t=>({ id:t._id, name:t.name, slug:t.slug })),
    votes: r.score, answers: 0, views: r.viewCount, user: "User", when: "now"
  }));
  res.json(data);
};

export const getQuestion = async (req, res) => {
  const q = await Question.findByIdAndUpdate(req.params.id, { $inc:{ viewCount: 1 } }, { new:true })
    .populate("tags", "name slug").lean();
  if (!q) return res.status(404).json({ error:{message:"Not found"} });
  const answers = await Answer.find({ question: q._id, ownerStatus: { $ne:"shadowbanned" } }).lean();
  const comments = await Comment.find({ parentType:"question", parentId: q._id, ownerStatus: { $ne:"shadowbanned" } }).lean();

  res.json({
    id: q._id, title: q.title, bodyMd: q.bodyMd,
    owner: { id: q.owner }, tags: q.tags.map(t=>({ id:t._id, name:t.name, slug:t.slug })),
    votes: { score: q.score }, bookmarkCount: q.bookmarkCount, viewCount: q.viewCount,
    createdAt: q.createdAt,
    answers: answers.map(a=>({
      id:a._id, bodyMd:a.bodyMd, owner:{ id:a.owner },
      votes:{ score: a.score }, createdAt:a.createdAt
    })),
    comments: comments.map(c=>({ id:c._id, bodyMd:c.bodyMd, owner:{ id:c.owner }, createdAt:c.createdAt }))
  });
};

export const createQuestion = async (req, res) => {
  const { title, bodyMd="", tags=[] } = req.body;
  const tagDocs = await Tag.find({ slug: { $in: tags.map(t=>t.toLowerCase()) } });
  const doc = await Question.create({
    title, bodyMd, owner: req.user.id, ownerStatus: req.user.status, tags: tagDocs.map(t=>t._id)
  });
  await User.findByIdAndUpdate(req.user.id, { $inc: { "stats.questions": 1 } });
  res.status(201).json({ id: doc._id });
};

export const updateQuestion = async (req, res) => {
  const q = await Question.findById(req.params.id);
  if (!q) return res.status(404).json({ error:{message:"Not found"} });
  if (q.owner.toString() !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error:{message:"Forbidden"} });
  const { title, bodyMd, tags } = req.body;
  if (title!==undefined) q.title = title;
  if (bodyMd!==undefined) q.bodyMd = bodyMd;
  if (Array.isArray(tags)) {
    const tagDocs = await Tag.find({ slug: { $in: tags.map(t=>t.toLowerCase()) } });
    q.tags = tagDocs.map(t=>t._id);
  }
  await q.save();
  res.json({ ok:true });
};

export const deleteQuestion = async (req, res) => {
  const q = await Question.findById(req.params.id);
  if (!q) return res.status(404).json({ error:{message:"Not found"} });
  if (q.owner.toString() !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error:{message:"Forbidden"} });
  await q.deleteOne();
  res.json({ ok:true });
};

export const voteQuestion = async (req, res) => {
  const { value } = req.body; // 1 | -1 | 0
  const q = await Question.findById(req.params.id);
  if (!q) return res.status(404).json({ error:{message:"Not found"} });
  q.votes.up = q.votes.up.filter(u=>u.toString()!==req.user.id);
  q.votes.down = q.votes.down.filter(u=>u.toString()!==req.user.id);
  if (value===1) q.votes.up.push(req.user.id);
  if (value===-1) q.votes.down.push(req.user.id);
  q.score = q.votes.up.length - q.votes.down.length;
  await q.save();
  res.json({ score: q.score });
};

export const addBookmark = async (req, res) => {
  const exists = await Bookmark.findOne({ user:req.user.id, question:req.params.id });
  if (!exists) {
    await Bookmark.create({ user:req.user.id, question:req.params.id });
    await Question.findByIdAndUpdate(req.params.id, { $inc: { bookmarkCount: 1 } });
  }
  res.json({ ok:true });
};

export const removeBookmark = async (req, res) => {
  const del = await Bookmark.findOneAndDelete({ user:req.user.id, question:req.params.id });
  if (del) await Question.findByIdAndUpdate(req.params.id, { $inc: { bookmarkCount: -1 } });
  res.json({ ok:true });
};

export const myBookmarks = async (req, res) => {
  const bms = await Bookmark.find({ user: req.user.id }).lean();
  res.json(bms.map(x=>x.question.toString()));
};
