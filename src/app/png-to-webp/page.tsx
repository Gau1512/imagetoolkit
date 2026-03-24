"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Convert PNG to WebP?", text: "WebP is a modern image format developed by Google that provides superior lossless and lossy compression for web images. Converting PNGs to WebP can drastically reduce file sizes—often by 25% to 35%—while maintaining the same visual quality, including transparency. This translates to faster website load times, better Google PageSpeed scores, and reduced bandwidth costs. ImgToolkit provides a fast, browser-based PNG to WebP converter to optimize your images instantly." },
  features: { title: "Features of Our Converter", items: ["Adjustable WebP compression quality", "Preserves alpha channel (transparency)", "Extremely fast client-side processing", "Local conversion guarantees 100% privacy"] },
  steps: { title: "How to Convert PNG to WebP", items: ["Upload your PNG image.", "Set your desired WebP quality (80% is recommended).", "Click Convert and wait for processing.", "Download the optimized WebP image."] },
};

export default function PngToWebpPage() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState<number>(0.8);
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
        canvas.toBlob((b) => (b ? res(b) : rej()), "image/webp", quality);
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
    a.download = `${file?.name.split(".")[0] || "image"}.webp`;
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
          <h1 className="mb-4 text-slate-900">Convert PNG to WebP Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Optimize your PNG images by converting them to the next-gen WebP format.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!file && <UploadBox onFilesSelected={handleFiles} accept={{ "image/png": [".png"] }} />}

          {file && !result && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <p className="font-semibold text-slate-800 truncate max-w-xs">{file.name}</p>
                </div>
                <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">✕</button>
              </div>

              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">WebP Quality</label>
                  <span className="text-sm font-bold text-blue-600">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <button onClick={handleConvert} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Converting..." : "Convert to WebP"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `${file!.name.split(".")[0]}.webp`, size: result.blob.size, url: result.url, type: "image/webp" }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download WebP Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
