import User from "../models/User.js";
import { hash, compare } from "../utils/hashing.js";
import { signAccess, signRefresh, verifyRefresh } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    const { name, username, email, password } = req.body;
    if (!name || !username || !email || !password) return res.status(400).json({ error:{message:"Missing fields"} });
    const exists = await User.findOne({ $or:[{email},{username}] });
    if (exists) return res.status(409).json({ error:{message:"User exists"} });
    const user = await User.create({
      name, username, email, passwordHash: await hash(password)
    });
    return res.json({
      user: { id:user._id, name:user.name, username:user.username, role:user.role, email:user.email },
      accessToken: signAccess(user),
      refreshToken: signRefresh(user)
    });
  } catch (e) { return res.status(500).json({ error:{message:e.message} }); }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await compare(password, user.passwordHash))) {
    return res.status(401).json({ error:{message:"Invalid credentials"} });
  }
  return res.json({
    user: { id:user._id, name:user.name, username:user.username, role:user.role, email:user.email },
    accessToken: signAccess(user),
    refreshToken: signRefresh(user)
  });
};

export const me = async (req, res) => {
  const u = await User.findById(req.user.id).lean();
  res.json({
    id: u._id, name: u.name, username: u.username, role: u.role,
    email: u.email, bio: u.bio, avatarUrl: u.avatarUrl, stats: u.stats
  });
};

export const refresh = async (req, res) => {
  const { refreshToken } = req.body;
  try {
    const payload = verifyRefresh(refreshToken);
    const user = await User.findById(payload.sub);
    if (!user || user.tokenVersion !== payload.ver) throw new Error("stale");
    return res.json({ accessToken: signAccess(user) });
  } catch {
    return res.status(401).json({ error:{message:"Invalid refresh token"} });
  }
};

export const updateProfile = async (req, res) => {
  const { name, email, bio, avatarUrl } = req.body;
  const u = await User.findByIdAndUpdate(req.user.id,
    { $set: { name, email, bio: bio?.slice(0,280) || "", avatarUrl } },
    { new: true }
  ).lean();
  res.json({ id:u._id, name:u.name, email:u.email, bio:u.bio, avatarUrl:u.avatarUrl });
};

export const updatePassword = async (req, res) => {
  const { newPassword } = req.body;
  if (!newPassword || newPassword.length < 8) return res.status(400).json({ error:{message:"Weak password"} });
  await User.findByIdAndUpdate(req.user.id, { $set: { passwordHash: await hash(newPassword) } });
  res.json({ ok:true });
};
