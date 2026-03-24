const { execFile } = require("child_process");
const path = require("path");
const fs = require("fs");
const os = require("os");

const isWindows = os.platform() === "win32";
const libreOfficeCmd = process.env.LIBREOFFICE_PATH || (isWindows ? "C:\\Program Files\\LibreOffice\\program\\soffice.exe" : "libreoffice");

/**
 * Convert a PPT/PPTX file to PDF using LibreOffice CLI.
 * Requires LibreOffice installed and accessible via `libreoffice` command.
 *
 * @param {string} inputPath  Path to input .pptx/.ppt file
 * @param {string} outputDir  Directory for the output PDF
 * @returns {Promise<string>} Path to generated PDF file
 */
function convertPptToPdf(inputPath, outputDir) {
  return new Promise((resolve, reject) => {
    const args = [
      "--headless",
      "--convert-to",
      "pdf",
      inputPath,
      "--outdir",
      outputDir,
    ];

    execFile(libreOfficeCmd, args, { timeout: 120000 }, (error, stdout, stderr) => {
      if (error) {
        console.error("LibreOffice error:", stderr);
        return reject(new Error("PPT to PDF conversion failed. Is LibreOffice installed?"));
      }

      // Find the output PDF
      const baseName = path.basename(inputPath, path.extname(inputPath));
      const pdfPath = path.join(outputDir, `${baseName}.pdf`);

      if (!fs.existsSync(pdfPath)) {
        return reject(new Error("PDF output not found after conversion."));
      }

      resolve(pdfPath);
    });
  });
}

module.exports = { convertPptToPdf };
