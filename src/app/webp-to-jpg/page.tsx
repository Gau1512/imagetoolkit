"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Convert WebP to JPG?", text: "While WebP is excellent for web optimization, many legacy applications, older devices, and standard image viewers still lack full support for it. Converting your WebP files to JPG ensures maximum usability and compatibility across all platforms." },
  features: { title: "Features", items: ["Direct WebP to JPG conversion in your browser", "Selectable output quality", "Preserves original resolution", "No data leaves your computer - completely private"] },
  steps: { title: "How to Convert WebP to JPG", items: ["Upload your WebP file.", "Select the desired compression quality.", "Click Convert to JPG.", "Save your newly formatted image."] }
};

export default function WebpToJpgPage() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState<number>(0.92);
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
      ctx.fillStyle = "#ffffff"; // WebP might have transparency, convert to white for JPG
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      
      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), "image/jpeg", quality);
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
    a.download = `${file?.name.split(".")[0] || "image"}.jpg`;
    a.click();
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Convert WebP to JPG Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Change your next-gen WebP images back into universally compatible JPGs.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!file && <UploadBox onFilesSelected={handleFiles} accept={{ "image/webp": [".webp"] }} label="Drop WebP image here" />}

          {file && !result && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in shadow-md rounded-2xl bg-white">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <p className="font-semibold text-slate-800 truncate max-w-xs">{file.name}</p>
                </div>
                <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">✕</button>
              </div>

              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">JPG Quality</label>
                  <span className="text-sm font-bold text-blue-600">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <button onClick={handleConvert} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Converting..." : "Convert to JPG"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `${file!.name.split(".")[0]}.jpg`, size: result.blob.size, url: result.url, type: "image/jpeg" }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download JPG Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
