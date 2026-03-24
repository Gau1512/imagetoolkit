"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Crop Images Online?", text: "Cropping helps you remove unwanted portions of an image, focus on the main subject, or change the aspect ratio for social media platforms. Doing it online means no heavy software is required." },
  features: { title: "Features", items: ["Precise pixel-based cropping", "Maintains original image quality", "100% private browser rendering"] },
  steps: { title: "How to Crop an Image", items: ["Upload your image.", "Define the X/Y coordinates and the new Width/Height.", "Click Apply Crop.", "Download the cropped image."] }
};

export default function CropImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [imgDim, setImgDim] = useState({ w: 0, h: 0 });
  const [crop, setCrop] = useState({ x: 0, y: 0, w: 100, h: 100 });
  
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    const url = URL.createObjectURL(files[0]);
    setPreviewUrl(url);
    const img = new window.Image();
    img.onload = () => {
      setImgDim({ w: img.naturalWidth, h: img.naturalHeight });
      // Default crop: 50% from center
      const w = Math.floor(img.naturalWidth * 0.5);
      const h = Math.floor(img.naturalHeight * 0.5);
      const x = Math.floor((img.naturalWidth - w) / 2);
      const y = Math.floor((img.naturalHeight - h) / 2);
      setCrop({ x, y, w, h });
    };
    img.src = url;
    setResult(null);
  }, []);

  const handleCrop = async () => {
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
      canvas.width = crop.w;
      canvas.height = crop.h;
      const ctx = canvas.getContext("2d")!;
      
      ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h);

      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), file.type);
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Cropping failed.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `cropped-${file?.name || "image"}`;
    a.click();
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (result?.url) URL.revokeObjectURL(result?.url);
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
  };

  const updateCrop = (key: keyof typeof crop, val: number) => {
    setCrop(prev => ({ ...prev, [key]: Math.max(0, val) }));
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Crop Image Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Remove unwanted parts of your image with precision pixel cropping.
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
                  <p className="text-sm text-slate-500">Original Size: {imgDim.w} x {imgDim.h}px</p>
                </div>
                <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">✕</button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Start X (px)</label>
                  <input type="number" value={crop.x} max={imgDim.w - 1} onChange={e => updateCrop('x', Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Start Y (px)</label>
                  <input type="number" value={crop.y} max={imgDim.h - 1} onChange={e => updateCrop('y', Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Crop Width (px)</label>
                  <input type="number" value={crop.w} max={imgDim.w - crop.x} onChange={e => updateCrop('w', Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Crop Height (px)</label>
                  <input type="number" value={crop.h} max={imgDim.h - crop.y} onChange={e => updateCrop('h', Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-200" />
                </div>
              </div>

              <div className="mb-6 p-4 rounded-xl bg-blue-50/50 border border-blue-100 text-sm text-blue-700 font-medium text-center">
                Your new image will be {crop.w} x {crop.h} pixels.
              </div>

              <button onClick={handleCrop} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Cropping..." : "Apply Crop"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `cropped-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Cropped Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
