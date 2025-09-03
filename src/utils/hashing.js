import bcrypt from "bcryptjs";
export const hash = (s) => bcrypt.hash(s, 10);
export const compare = (s, h) => bcrypt.compare(s, h);
export const toSlug = (s) => s.toLowerCase().trim().replace(/\s+/g, "-");
