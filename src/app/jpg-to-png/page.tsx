"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Convert JPG to PNG?", text: "JPG is a great format for photographs due to its small file size, but it uses lossy compression and does not support transparency. PNG, on the other hand, uses lossless compression and fully supports transparent backgrounds. Converting from JPG to PNG is essential when you need to preserve maximum image quality for graphic design, web development, or editing purposes. ImgToolkit's converter transforms your images instantly right in your browser." },
  features: { title: "Features of Our Converter", items: ["Lossless conversion from JPG to PNG format", "100% secure client-side processing", "Instant results with no upload delays", "No watermarks and no file size limits", "Free to use for personal and commercial projects"] },
  steps: { title: "How to Convert JPG to PNG", items: ["Upload your JPG image using the upload box above.", "Our browser-based tool will instantly process the image.", "Preview the new PNG file directly on the page.", "Click 'Download PNG Image' to save your file."] },
  benefits: { title: "Benefits of PNG Format", items: ["Supports full alpha channel transparency", "Lossless format ensures no visual degradation", "Perfect for logos, icons, and text-heavy images", "Widely supported across all modern web browsers"] }
};

export default function JpgToPngPage() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setResult(null);
  }, []);

  const handleConvert = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const img = new Image();
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej();
        img.src = URL.createObjectURL(file);
      });
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), "image/png");
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Conversion failed.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `${file?.name.split(".")[0] || "image"}.png`;
    a.click();
  };

  const handleReset = () => {
    if (result?.url) URL.revokeObjectURL(result.url);
    setFile(null);
    setResult(null);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Convert JPG to PNG Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Convert your JPG/JPEG images to PNG format instantly. High quality, free, and private.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!file && <UploadBox onFilesSelected={handleFiles} accept={{ "image/jpeg": [".jpg", ".jpeg"] }} />}

          {file && !result && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <p className="font-semibold text-slate-800 truncate max-w-xs">{file.name}</p>
                  <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">✕</button>
              </div>
              <button onClick={handleConvert} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Converting..." : "Convert to PNG"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `${file!.name.split(".")[0]}.png`, size: result.blob.size, url: result.url, type: "image/png" }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download PNG Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
