const express = require("express");
const multer = require("multer");
const path = require("path");
const { compressImage } = require("../services/imageService");
const { uploadToS3, deleteTempFile } = require("../services/s3Service");
const { validateImage } = require("../utils/fileValidation");

const router = express.Router();
const upload = multer({
  dest: path.join(__dirname, "..", "uploads"),
  limits: { fileSize: 50 * 1024 * 1024 },
});

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const error = validateImage(req.file);
    if (error) return res.status(400).json({ error });

    const quality = Math.min(100, Math.max(1, Number(req.body.quality) || 80));
    const outputDir = path.join(__dirname, "..", "output");

    const outputPath = await compressImage(req.file.path, outputDir, { quality });

    // Upload to S3
    let url;
    try {
      url = await uploadToS3(outputPath, req.file.mimetype);
    } catch {
      // Fallback: return file info without S3
      url = null;
    }

    // Cleanup temp files
    deleteTempFile(req.file.path);
    deleteTempFile(outputPath);

    res.json({
      success: true,
      url: url || "File processed (S3 not configured)",
      originalSize: req.file.size,
      quality,
    });
  } catch (err) {
    console.error("Compress error:", err);
    if (req.file) deleteTempFile(req.file.path);
    res.status(500).json({ error: "Compression failed" });
  }
});

module.exports = router;
