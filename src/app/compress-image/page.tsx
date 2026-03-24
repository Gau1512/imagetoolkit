"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Compress Images Online?", text: "Large image files can slow down your website, take up precious storage space, and make sharing via email difficult. Our free online image compressor uses advanced browser-side technology to reduce file sizes by up to 80% with virtually no loss in visual quality. Everything happens locally on your device, ensuring maximum privacy." },
  features: { title: "Features of Our Image Compressor", items: ["Adjustable compression quality (1% to 100%)", "No server uploads — 100% private browser processing", "Supports JPG, PNG, WebP, and BMPformats", "Instant real-time preview of file savings", "Preserves image dimensions and metadata"] },
  steps: { title: "How to Compress an Image", items: ["Upload your image by dragging and dropping or clicking the upload area.", "Use the slider to adjust the compression quality.", "Review the file size savings in the preview panel.", "Click 'Download Compressed Image' to save your file."] },
  benefits: { title: "Benefits of Compressing Images", items: ["Improve website loading speed and SEO ranking", "Save storage space on your hard drive or cloud", "Easily share images via email or messaging apps", "Zero cost and zero privacy concerns", "No software installation required"] },
  faq: { title: "Frequently Asked Questions", items: [
    { q: "Will my image lose quality?", a: "To reduce file size, some data must be removed. However, our smart compression algorithm ensures that visual quality remains nearly identical to the original at standard settings (70-80%)." },
    { q: "Are my images uploaded to your server?", a: "No! All compression happens entirely within your web browser using JavaScript. Your files never leave your device." },
    { q: "Is there a file size limit?", a: "You can compress images up to 50MB in size directly in your browser." }
  ]},
  relatedTools: [
    { name: "Resize Image", href: "/resize-image" },
    { name: "JPG to PNG", href: "/jpg-to-png" },
    { name: "Image to PDF", href: "/image-to-pdf" },
    { name: "PNG to WebP", href: "/png-to-webp" },
  ],
};

export default function CompressImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState<number>(0.8);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setResult(null);
  }, []);

  const handleCompress = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const imageCompression = (await import("browser-image-compression")).default;
      const options = {
        maxSizeMB: file.size / 1024 / 1024,
        useWebWorker: true,
        initialQuality: quality,
        alwaysKeepResolution: true,
      };
      const compressedFile = await imageCompression(file, options);
      const url = URL.createObjectURL(compressedFile);
      setResult({ blob: compressedFile, url });
    } catch {
      alert("Compression failed. Please try again.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `compressed-${file?.name || "image"}`;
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
          <h1 className="mb-4 text-slate-900">Compress Image Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Reduce image file size by up to 80% without losing quality. 100% secure client-side processing.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!file && <UploadBox onFilesSelected={handleFiles} />}

          {file && !result && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <p className="font-semibold text-slate-800 truncate max-w-xs md:max-w-md">{file.name}</p>
                  <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>

              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">Compression Quality</label>
                  <span className="text-sm font-bold text-blue-600">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={quality}
                  onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between mt-2 text-xs text-slate-400 font-medium tracking-wide">
                  <span>SMALLER FILE</span>
                  <span>BETTER QUALITY</span>
                </div>
              </div>

              <button onClick={handleCompress} disabled={processing} className="btn-primary w-full shadow-sm text-lg py-4">
                {processing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                    Compressing...
                  </span>
                ) : "Compress Image"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `compressed-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Compressed Image"
            />
          )}
        </div>
      </section>

      <SEOContent {...seoData} />
    </div>
  );
}
