import { Router } from "express";
import User from "../models/User.js";

const r = Router();

// public profile
r.get("/:id", async (req, res) => {
  const u = await User.findById(req.params.id).lean();
  if (!u) return res.status(404).json({ error:{message:"Not found"} });
  res.json({
    id: u._id, name: u.name, username: u.username, bio: u.bio, avatarUrl: u.avatarUrl,
    stats: u.stats
  });
});

export default r;
