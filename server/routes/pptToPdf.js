const express = require("express");
const multer = require("multer");
const path = require("path");
const { convertPptToPdf } = require("../services/pdfService");
const { uploadToS3, deleteTempFile } = require("../services/s3Service");
const { validatePpt } = require("../utils/fileValidation");

const router = express.Router();
const upload = multer({
  dest: path.join(__dirname, "..", "uploads"),
  limits: { fileSize: 50 * 1024 * 1024 },
});

router.post("/", upload.single("file"), async (req, res) => {
  let pdfPath = null;

  try {
    const error = validatePpt(req.file);
    if (error) return res.status(400).json({ error });

    const outputDir = path.join(__dirname, "..", "output");
    pdfPath = await convertPptToPdf(req.file.path, outputDir);

    // Upload to S3
    let url;
    try {
      url = await uploadToS3(pdfPath, "application/pdf");
    } catch (s3Err) {
      console.warn("S3 upload failed, returning local message:", s3Err.message);
      url = null;
    }

    // Cleanup
    deleteTempFile(req.file.path);
    deleteTempFile(pdfPath);

    res.json({
      success: true,
      url: url || "PDF created (S3 not configured — configure AWS credentials in .env)",
    });
  } catch (err) {
    console.error("PPT to PDF error:", err);
    if (req.file) deleteTempFile(req.file.path);
    if (pdfPath) deleteTempFile(pdfPath);
    res.status(500).json({
      error: err.message || "PPT to PDF conversion failed. Ensure LibreOffice is installed.",
    });
  }
});

module.exports = router;
