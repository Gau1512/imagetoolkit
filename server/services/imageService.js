const sharp = require("sharp");
const path = require("path");

/**
 * Compress an image using Sharp.
 * @param {string} inputPath  Path to input image
 * @param {string} outputDir  Output directory
 * @param {object} options    { quality: 80, format: 'jpeg' }
 * @returns {Promise<string>} Path to compressed output file
 */
async function compressImage(inputPath, outputDir, options = {}) {
  const quality = options.quality || 80;
  const ext = path.extname(inputPath).toLowerCase();
  const baseName = path.basename(inputPath, ext);
  const outputPath = path.join(outputDir, `${baseName}-compressed${ext}`);

  let pipeline = sharp(inputPath);

  if ([".jpg", ".jpeg"].includes(ext)) {
    pipeline = pipeline.jpeg({ quality, mozjpeg: true });
  } else if (ext === ".png") {
    pipeline = pipeline.png({ quality, compressionLevel: 9 });
  } else if (ext === ".webp") {
    pipeline = pipeline.webp({ quality });
  } else {
    pipeline = pipeline.jpeg({ quality, mozjpeg: true });
  }

  await pipeline.toFile(outputPath);
  return outputPath;
}

/**
 * Convert an image format using Sharp.
 * @param {string} inputPath  Path to input image
 * @param {string} outputDir  Output directory
 * @param {string} targetFormat  'png' | 'jpeg' | 'webp'
 * @returns {Promise<string>} Path to converted output file
 */
async function convertImage(inputPath, outputDir, targetFormat = "png") {
  const baseName = path.basename(inputPath, path.extname(inputPath));
  const ext = targetFormat === "jpeg" ? ".jpg" : `.${targetFormat}`;
  const outputPath = path.join(outputDir, `${baseName}${ext}`);

  await sharp(inputPath).toFormat(targetFormat, { quality: 90 }).toFile(outputPath);
  return outputPath;
}

/**
 * Resize an image using Sharp.
 */
async function resizeImage(inputPath, outputDir, width, height) {
  const ext = path.extname(inputPath);
  const baseName = path.basename(inputPath, ext);
  const outputPath = path.join(outputDir, `${baseName}-${width}x${height}${ext}`);

  await sharp(inputPath)
    .resize(width, height, { fit: "fill" })
    .toFile(outputPath);
  return outputPath;
}

module.exports = { compressImage, convertImage, resizeImage };
