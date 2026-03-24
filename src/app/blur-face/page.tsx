"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Blur Images?", text: "Blurring an image is essential for privacy. Whether you need to obscure faces, hide sensitive information like license plates or documents, or simply create a beautiful blurred background, our tool handles it instantly." },
  features: { title: "Features", items: ["Adjustable blur intensity", "Entirely local rendering for zero privacy risk", "Fast encoding and download"] },
  steps: { title: "How to Blur an Image", items: ["Upload your image.", "Use the slider to adjust the blur intensity.", "Click Apply Blur.", "Download your obscured image securely."] }
};

export default function BlurFacePage() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [intensity, setIntensity] = useState(10); // px

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setPreviewUrl(URL.createObjectURL(files[0]));
    setResult(null);
  }, []);

  const handleBlur = async () => {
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
      
      ctx.filter = `blur(${intensity}px)`;
      // Expand draw area slightly to prevent sharp edges from blur box radius
      ctx.drawImage(img, -intensity, -intensity, canvas.width + intensity * 2, canvas.height + intensity * 2);

      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), file.type);
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Blur failed.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `blurred-${file?.name || "image"}`;
    a.click();
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setIntensity(10);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Blur Image for Privacy</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Obscure faces and sensitive information securely within your browser.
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
                    className="max-h-[350px] object-contain"
                    style={{ filter: `blur(${intensity}px)` }}
                  />
                )}
              </div>

              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">Blur Intensity</label>
                  <span className="text-sm font-bold text-blue-600">{intensity}px</span>
                </div>
                <input type="range" min="1" max="100" value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>

              <button onClick={handleBlur} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Applying Blur..." : "Apply Blur"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `blurred-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Blurred Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
