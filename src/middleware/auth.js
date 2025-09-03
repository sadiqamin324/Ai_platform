import { verifyAccess } from "../utils/jwt.js";
import User from "../models/User.js";

export async function requireAuth(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ error: { message: "Missing token" } });
  try {
    const payload = verifyAccess(token);
    const user = await User.findById(payload.sub).lean();
    if (!user) return res.status(401).json({ error: { message: "User not found" } });
    if (user.status === "banned") return res.status(403).json({ error: { message: "Banned" } });
    req.user = { id: user._id.toString(), role: user.role, status: user.status, ver: payload.ver };
    next();
  } catch {
    return res.status(401).json({ error: { message: "Invalid/expired token" } });
  }
}
