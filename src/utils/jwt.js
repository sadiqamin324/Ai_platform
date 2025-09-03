import jwt from "jsonwebtoken";
const ACCESS_TTL = "60m";
const REFRESH_TTL = "7d";

export function signAccess(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, ver: user.tokenVersion },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: ACCESS_TTL }
  );
}
export function signRefresh(user) {
  return jwt.sign(
    { sub: user._id.toString(), ver: user.tokenVersion },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: REFRESH_TTL }
  );
}
export function verifyAccess(token) {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
}
export function verifyRefresh(token) {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
}
