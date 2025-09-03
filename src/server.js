import "dotenv/config.js";
import express from "express";
import morgan from "morgan";
import { corsMw } from "./config/cors.js";
import { connectDB } from "./config/db.js";

// routes
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import tagRoutes from "./routes/tags.js";
import questionRoutes from "./routes/questions.js";
import answerRoutes from "./routes/answers.js";
import commentRoutes from "./routes/comments.js";
import adminRoutes from "./routes/admin.js";
import notificationRoutes from "./routes/notifications.js";
import analyticsRoutes from "./routes/analytics.js";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(corsMw);

const base = "/api/v1";
app.use(`${base}/auth`, authRoutes);
app.use(`${base}/users`, userRoutes);
app.use(`${base}/tags`, tagRoutes);
app.use(`${base}/questions`, questionRoutes);
app.use(`${base}/answers`, answerRoutes);
app.use(`${base}/comments`, commentRoutes);
app.use(`${base}/admin`, adminRoutes);
app.use(`${base}/notifications`, notificationRoutes);
app.use(`${base}`, analyticsRoutes); // /me/analytics

app.get(`${base}/health`, (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 4000;
connectDB(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log(`🚀 API on http://localhost:${port}${base}`)))
  .catch(err => { console.error("Mongo error", err); process.exit(1); });
