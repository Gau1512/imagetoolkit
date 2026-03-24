const path = require("path");
const mime = require("mime-types");

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/bmp",
];

const ALLOWED_PPT_TYPES = [
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
];

const MAX_FILE_SIZE = (Number(process.env.MAX_FILE_SIZE_MB) || 50) * 1024 * 1024;

function validateImage(file) {
  if (!file) return "No file provided";
  if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    return `Invalid file type: ${file.mimetype}. Allowed: ${ALLOWED_IMAGE_TYPES.join(", ")}`;
  }
  if (file.size > MAX_FILE_SIZE) {
    return `File too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Max: ${MAX_FILE_SIZE / 1024 / 1024}MB`;
  }
  return null;
}

function validatePpt(file) {
  if (!file) return "No file provided";
  const ext = path.extname(file.originalname).toLowerCase();
  if (![".pptx", ".ppt"].includes(ext) && !ALLOWED_PPT_TYPES.includes(file.mimetype)) {
    return "Invalid file type. Please upload a .pptx or .ppt file.";
  }
  if (file.size > MAX_FILE_SIZE) {
    return `File too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Max: ${MAX_FILE_SIZE / 1024 / 1024}MB`;
  }
  return null;
}

module.exports = { validateImage, validatePpt, ALLOWED_IMAGE_TYPES, ALLOWED_PPT_TYPES, MAX_FILE_SIZE };
