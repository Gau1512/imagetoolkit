const express = require("express");
const multer = require("multer");
const path = require("path");
const { convertImage } = require("../services/imageService");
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

    const targetFormat = req.body.format || "png";
    const validFormats = ["png", "jpeg", "webp"];
    if (!validFormats.includes(targetFormat)) {
      return res.status(400).json({ error: `Invalid format. Allowed: ${validFormats.join(", ")}` });
    }

    const outputDir = path.join(__dirname, "..", "output");
    const outputPath = await convertImage(req.file.path, outputDir, targetFormat);

    let url;
    try {
      const mimeTypes = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp" };
      url = await uploadToS3(outputPath, mimeTypes[targetFormat]);
    } catch {
      url = null;
    }

    deleteTempFile(req.file.path);
    deleteTempFile(outputPath);

    res.json({
      success: true,
      url: url || "File processed (S3 not configured)",
      format: targetFormat,
    });
  } catch (err) {
    console.error("Convert error:", err);
    if (req.file) deleteTempFile(req.file.path);
    res.status(500).json({ error: "Conversion failed" });
  }
});

module.exports = router;
