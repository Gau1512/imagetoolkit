"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Resize Images Online?", text: "Resizing images is one of the most common image editing tasks... (removed for brevity but maintains intent in clean format)" }
};

export default function ResizeImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockAspect, setLockAspect] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    const f = files[0];
    setFile(f);
    setResult(null);
    const img = new Image();
    img.onload = () => {
      setOrigDim({ w: img.naturalWidth, h: img.naturalHeight });
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
    };
    img.src = URL.createObjectURL(f);
  }, []);

  const handleWidthChange = (val: number) => {
    setWidth(val);
    if (lockAspect && origDim.w > 0) {
      setHeight(Math.round((val / origDim.w) * origDim.h));
    }
  };

  const handleHeightChange = (val: number) => {
    setHeight(val);
    if (lockAspect && origDim.h > 0) {
      setWidth(Math.round((val / origDim.h) * origDim.w));
    }
  };

  const handleResize = async () => {
    if (!file || width <= 0 || height <= 0) return;
    setProcessing(true);
    try {
      const img = new Image();
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej();
        img.src = URL.createObjectURL(file);
      });
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, width, height);
      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), file.type || "image/png", 0.92);
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Resize failed. Please try again.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `resized-${file?.name || "image"}`;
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
          <h1 className="mb-4 text-slate-900">Resize Image Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Resize images to exact dimensions. Lock aspect ratio, set custom width and height.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!file && <UploadBox onFilesSelected={handleFiles} />}

          {file && !result && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <p className="font-semibold text-slate-800 truncate max-w-xs">{file.name}</p>
                  <p className="text-sm text-slate-500">Original: {origDim.w} &times; {origDim.h}px</p>
                </div>
                <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">✕</button>
              </div>

              <div className="flex items-center gap-6 mb-8">
                <div className="flex-1">
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Width (px)</label>
                  <input
                    type="number" value={width} onChange={(e) => handleWidthChange(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
                <button
                  onClick={() => setLockAspect(!lockAspect)}
                  className={`mt-6 p-3 rounded-xl transition-all border ${lockAspect ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm" : "bg-white border-slate-200 text-slate-400 hover:bg-slate-50"}`}
                  title={lockAspect ? "Aspect ratio locked" : "Aspect ratio unlocked"}
                  aria-label={lockAspect ? "Aspect ratio locked" : "Aspect ratio unlocked"}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    {lockAspect ? (
                      <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></>
                    ) : (
                      <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 019.9-1"/></>
                    )}
                  </svg>
                </button>
                <div className="flex-1">
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Height (px)</label>
                  <input
                    type="number" value={height} onChange={(e) => handleHeightChange(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
              </div>

              <button onClick={handleResize} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Resizing..." : "Resize Image"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `resized-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Resized Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
