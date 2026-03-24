"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Use Our Photo Editor?", text: "Adjusting your images shouldn't require complex software. Our online photo editor provides the essential adjustments (brightness, contrast, saturation, and grayscale) right in your browser." },
  features: { title: "Features", items: ["Adjust Brightness & Contrast", "Modify Saturation", "Convert to Grayscale", "Instant visual preview", "Client-side privacy"] },
  steps: { title: "How to Edit a Photo", items: ["Upload your photo.", "Use the sliders to adjust the image properties.", "Click Apply Filters to render the new image.", "Save your edited photo."] }
};

export default function PhotoEditorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Filters
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(100);
  const [grayscale, setGrayscale] = useState(0);

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setPreviewUrl(URL.createObjectURL(files[0]));
    setResult(null);
    setBrightness(100);
    setContrast(100);
    setSaturate(100);
    setGrayscale(0);
  }, []);

  const getFilterString = () => {
    return `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) grayscale(${grayscale}%)`;
  };

  const handleEdit = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const img = new window.Image();
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej();
        img.src = previewUrl!;
      });

      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      
      ctx.filter = getFilterString();
      ctx.drawImage(img, 0, 0);

      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), file.type);
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Editing failed.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `edited-${file?.name || "image"}`;
    a.click();
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Photo Editor Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Enhance your photos securely. Adjust brightness, contrast, and colors instantly.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!file && <UploadBox onFilesSelected={handleFiles} />}

          {file && !result && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in shadow-md rounded-2xl bg-white">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <p className="font-semibold text-slate-800 truncate max-w-xs">{file.name}</p>
                </div>
                <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">✕</button>
              </div>

              <div className="mb-8 w-full flex justify-center p-4 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden shrink-0">
                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="max-h-[300px] object-contain"
                    style={{ filter: getFilterString() }}
                  />
                )}
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold text-slate-700">Brightness</label>
                    <span className="text-sm font-bold text-blue-600">{brightness}%</span>
                  </div>
                  <input type="range" min="0" max="200" value={brightness} onChange={e => setBrightness(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold text-slate-700">Contrast</label>
                    <span className="text-sm font-bold text-blue-600">{contrast}%</span>
                  </div>
                  <input type="range" min="0" max="200" value={contrast} onChange={e => setContrast(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold text-slate-700">Saturation</label>
                    <span className="text-sm font-bold text-blue-600">{saturate}%</span>
                  </div>
                  <input type="range" min="0" max="200" value={saturate} onChange={e => setSaturate(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold text-slate-700">Grayscale</label>
                    <span className="text-sm font-bold text-blue-600">{grayscale}%</span>
                  </div>
                  <input type="range" min="0" max="100" value={grayscale} onChange={e => setGrayscale(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
              </div>

              <button onClick={handleEdit} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Applying Filters..." : "Apply Filters"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `edited-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Edited Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
