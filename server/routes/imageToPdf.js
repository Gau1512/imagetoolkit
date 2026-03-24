const express = require("express");
const multer = require("multer");
const path = require("path");
const { uploadToS3, deleteTempFile } = require("../services/s3Service");
const { validateImage } = require("../utils/fileValidation");

const router = express.Router();
const upload = multer({
  dest: path.join(__dirname, "..", "uploads"),
  limits: { fileSize: 50 * 1024 * 1024 },
});

router.post("/", upload.array("files", 50), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No files provided" });
    }

    for (const file of req.files) {
      const error = validateImage(file);
      if (error) {
        req.files.forEach((f) => deleteTempFile(f.path));
        return res.status(400).json({ error: `${file.originalname}: ${error}` });
      }
    }

    // For server-side image-to-pdf, we would use a library like PDFKit
    // For now, this endpoint acknowledges the files and returns info
    const fileInfos = req.files.map((f) => ({
      name: f.originalname,
      size: f.size,
      type: f.mimetype,
    }));

    req.files.forEach((f) => deleteTempFile(f.path));

    res.json({
      success: true,
      message: "Images received. Client-side PDF generation is recommended for this operation.",
      files: fileInfos,
    });
  } catch (err) {
    console.error("Image to PDF error:", err);
    if (req.files) req.files.forEach((f) => deleteTempFile(f.path));
    res.status(500).json({ error: "Processing failed" });
  }
});

module.exports = router;
