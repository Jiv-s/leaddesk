import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import leadRouter from "../src/module/lead/lead.routes.js"

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "LeadDesk API is running",
  });
});

export default app;