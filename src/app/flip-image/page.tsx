"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Flip Images?", text: "Flipping an image creates a mirror reflection. This is extremely useful for correcting selfies that were saved backwards, adjusting compositional symmetry, or preparing dual-sided design materials." },
  features: { title: "Features", items: ["Horizontal Mirror (Left to Right)", "Vertical Mirror (Top to Bottom)", "Maintains native image quality", "Zero uploading necessary - fast & private"] },
  steps: { title: "How to Flip an Image", items: ["Upload your image.", "Select Horizontal or Vertical flip.", "Verify the visual preview.", "Save the mirrored file."] }
};

export default function FlipImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [scaleX, setScaleX] = useState<number>(1);
  const [scaleY, setScaleY] = useState<number>(1);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setPreviewUrl(URL.createObjectURL(files[0]));
    setScaleX(1);
    setScaleY(1);
    setResult(null);
  }, []);

  const handleFlip = async () => {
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
      
      ctx.translate(scaleX === -1 ? canvas.width : 0, scaleY === -1 ? canvas.height : 0);
      ctx.scale(scaleX, scaleY);
      ctx.drawImage(img, 0, 0);

      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), file.type);
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Flip failed.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `flipped-${file?.name || "image"}`;
    a.click();
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setScaleX(1);
    setScaleY(1);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Flip Image Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Mirror your images horizontally or vertically in seconds. Completely private processing.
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

              <div className="mb-8 w-full flex justify-center p-4 bg-slate-50 rounded-xl border border-slate-200 min-h-[300px] items-center overflow-hidden">
                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="max-h-[350px] object-contain transition-transform duration-300"
                    style={{ transform: `scale(${scaleX}, ${scaleY})` }}
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <button onClick={() => setScaleX(x => x * -1)} className="btn-secondary py-3 flex items-center justify-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="17 4 17 20 7 12 17 4"/></svg>
                  Flip Horizontally
                </button>
                <button onClick={() => setScaleY(y => y * -1)} className="btn-secondary py-3 flex items-center justify-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{transform:"rotate(90deg)"}}><polyline points="17 4 17 20 7 12 17 4"/></svg>
                  Flip Vertically
                </button>
              </div>

              <button onClick={handleFlip} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Mirroring Image..." : "Apply Mirror"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `flipped-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Mirrored Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
