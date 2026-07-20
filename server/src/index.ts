import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import routineRoutes from "./routes/routines";
import progressRoutes from "./routes/progress";
import reminderRoutes from "./routes/reminders";
import childrenRoutes from "./routes/children";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/routines", routineRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/children", childrenRoutes);

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => {
  console.log(`ABA Home server listening on http://localhost:${PORT}`);
});
