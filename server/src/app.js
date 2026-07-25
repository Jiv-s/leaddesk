import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import leadRouter from "./module/lead/lead.routes.js";
import authRouter from "./module/auth/auth.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Try multiple candidate locations for the `client` folder so deployments
// (Render, Railway, local) can find the static files regardless of repo root.
const clientCandidates = [
  path.resolve(__dirname, "../../client"), // when running from server/src
  path.resolve(__dirname, "../client"), // alternative layout
  path.resolve(process.cwd(), "client"), // when cwd is repo root
  path.resolve(process.cwd(), "../client"), // when cwd is server/ (monorepo)
];

let clientPath = clientCandidates.find((p) => fs.existsSync(p));
if (!clientPath) {
  // No client folder found — set to a safe default so the app doesn't crash.
  clientPath = path.resolve(__dirname);
  console.warn("Warning: client folder not found. Static pages will not be served from / and /admin.");
}

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/leads", leadRouter);

app.use(express.static(clientPath));

app.get("/admin", (req, res) => {
  const adminFile = path.join(clientPath, "admin.html");
  if (fs.existsSync(adminFile)) return res.sendFile(adminFile);
  return res.send(`
    <h1>Admin UI not deployed</h1>
    <p>The admin static files were not found on the server.</p>
    <p>Please ensure the <code>client</code> folder is included in the deployment or set the correct root directory.</p>
  `);
});

app.get("/", (req, res) => {
  const indexFile = path.join(clientPath, "index.html");
  if (fs.existsSync(indexFile)) return res.sendFile(indexFile);
  return res.json({ success: true, message: "API is running. Frontend static files not found on server." });
});

app.get("/api", (req, res) => {
  res.json({ success: true, message: "LeadDesk API is running" });
});

export default app;