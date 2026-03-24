"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Watermark Your Images?", text: "A watermark protects your intellectual property from theft and unauthorized distribution. Whether you're a photographer, digital artist, or business owner, adding a text watermark ensures your work remains identifiable anywhere it's shared." },
  features: { title: "Features", items: ["Custom text watermarking", "Adjustable placement (Center, Bottom Right, etc.)", "Customizable text color and size", "Fully local processing keeps your un-watermarked art secure"] },
  steps: { title: "How to Add a Watermark", items: ["Upload your image.", "Type in your watermark text.", "Select the font size and color.", "Click Apply Watermark and download."] }
};

export default function WatermarkImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [text, setText] = useState("© My Watermark");
  const [color, setColor] = useState("#ffffff");
  const [size, setSize] = useState(48);
  const [position, setPosition] = useState("center"); // center, bottom-right

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setPreviewUrl(URL.createObjectURL(files[0]));
    setResult(null);
  }, []);

  const handleWatermark = async () => {
    if (!file || !text) return;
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
      
      ctx.drawImage(img, 0, 0);
      
      ctx.font = `bold ${size}px Arial`;
      ctx.fillStyle = color;
      
      // Calculate position
      const textMetrics = ctx.measureText(text);
      let x = canvas.width / 2;
      let y = canvas.height / 2;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      if (position === "bottom-right") {
        ctx.textAlign = "right";
        ctx.textBaseline = "bottom";
        x = canvas.width - 40;
        y = canvas.height - 40;
      }
      
      // Add subtle drop shadow to text for readability
      ctx.shadowColor = "rgba(0,0,0,0.8)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      ctx.fillText(text, x, y);

      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), file.type);
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Watermarking failed.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `watermark-${file?.name || "image"}`;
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
          <h1 className="mb-4 text-slate-900">Add Watermark to Image</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Protect your images by adding a custom text watermark instantly.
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

              <div className="space-y-6 mb-8">
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Watermark Text</label>
                  <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none" placeholder="Enter text..." />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Font Size ({size}px)</label>
                    <input type="range" min="12" max="200" value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mt-2" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Color</label>
                    <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-full h-10 rounded shadow-sm border border-slate-200 cursor-pointer" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Position</label>
                  <select value={position} onChange={(e) => setPosition(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none bg-white">
                    <option value="center">Center</option>
                    <option value="bottom-right">Bottom Right</option>
                  </select>
                </div>
              </div>

              <button onClick={handleWatermark} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Applying Watermark..." : "Apply Watermark"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `watermarked-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Protected Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
