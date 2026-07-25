import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import leadRouter from "./module/lead/lead.routes.js";
import authRouter from "./module/auth/auth.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientPath = path.resolve(__dirname, "../../client");

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/leads", leadRouter);

app.use(express.static(clientPath));

app.get("/admin", (req, res) => {
  res.sendFile(path.join(clientPath, "admin.html"));
});

app.get("/", (req, res) => {
  res.sendFile(path.join(clientPath, "index.html"));
});

app.get("/api", (req, res) => {
  res.json({ success: true, message: "LeadDesk API is running" });
});

export default app;