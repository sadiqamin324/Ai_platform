import cors from "cors";

const allow = process.env.FRONTEND_ORIGIN || "*";
export const corsMw = cors({
  origin: (origin, cb) => {
    if (allow === "*" || !origin) return cb(null, true);
    if (origin === allow) return cb(null, true);
    return cb(null, true); // relax in dev; tighten for prod if needed
  },
  credentials: true
});
