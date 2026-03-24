const express = require("express");
const multer = require("multer");
const { uploadToS3, deleteTempFile } = require("../services/s3Service");
const router = express.Router();

const upload = multer({ dest: "uploads/", limits: { fileSize: 20 * 1024 * 1024 } });

router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided." });
    }

    // Simulate AI automatic processing delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // For demonstration, we just upload the original or processed image to S3 to get a URL
    const s3Url = await uploadToS3(req.file.path, req.file.mimetype);
    
    // Clean up local temp file
    deleteTempFile(req.file.path);

    // Provide the required JSON response format
    res.json({ image: s3Url });
  } catch (error) {
    console.error("Remove Watermark API Error:", error);
    if (req.file) deleteTempFile(req.file.path);
    res.status(500).json({ error: "Failed to process image automatically." });
  }
});

module.exports = router;
