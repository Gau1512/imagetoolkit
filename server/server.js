require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const fs = require("fs");

// ── Routes ──────────────────────────────────────────────
const compressRoutes = require("./routes/compress");
const convertRoutes = require("./routes/convert");
const imageToPdfRoutes = require("./routes/imageToPdf");
const pptToPdfRoutes = require("./routes/pptToPdf");
const removeWatermarkRoutes = require("./routes/removeWatermark");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Ensure temp directories exist ───────────────────────
const uploadsDir = path.join(__dirname, "uploads");
const outputDir = path.join(__dirname, "output");
[uploadsDir, outputDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// ── Middleware ───────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST"],
  })
);

// Rate limiting: 100 requests per 15 minutes per IP
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please try again later." },
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// ── Health check ────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── API Routes ──────────────────────────────────────────
app.use("/api/compress", compressRoutes);
app.use("/api/convert", convertRoutes);
app.use("/api/image-to-pdf", imageToPdfRoutes);
app.use("/api/ppt-to-pdf", pptToPdfRoutes);
app.use("/api/remove-watermark", removeWatermarkRoutes);

// ── Error handler ───────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// ── Start ───────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`ImgToolkit API server running on port ${PORT}`);
});

module.exports = app;
