"use client";

import { useState, useCallback, useRef } from "react";
import UploadBox from "@/components/UploadBox";
import Preview from "@/components/Preview";
import SEOContent from "@/components/SEOContent";
import Image from "next/image";

const seoData = {
  why: { title: "Why Rotate Images Online?", text: "Sometimes photos are taken in the wrong orientation due to camera sensors or phone rotation locks. Our online image rotator allows you to fix portrait and landscape orientation issues instantly in your browser." },
  features: { title: "Features", items: ["Rotate left (-90°) or right (+90°)", "Flip 180 degrees", "Lossless visual rotation preview", "Downloads in the original format"] },
  steps: { title: "How to Rotate an Image", items: ["Upload your image.", "Use the rotation buttons to adjust the orientation.", "Click Apply Rotation to process the file.", "Download your securely corrected image."] }
};

export default function RotateImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [angle, setAngle] = useState<number>(0);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setPreviewUrl(URL.createObjectURL(files[0]));
    setAngle(0);
    setResult(null);
  }, []);

  const handleRotate = async () => {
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
      const ctx = canvas.getContext("2d")!;
      
      const normalizedAngle = ((angle % 360) + 360) % 360;
      
      if (normalizedAngle === 90 || normalizedAngle === 270) {
        canvas.width = img.height;
        canvas.height = img.width;
      } else {
        canvas.width = img.width;
        canvas.height = img.height;
      }

      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((angle * Math.PI) / 180);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      const blob = await new Promise<Blob>((res, rej) => {
        canvas.toBlob((b) => (b ? res(b) : rej()), file.type);
      });
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch {
      alert("Rotation failed.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `rotated-${file?.name || "image"}`;
    a.click();
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setAngle(0);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Rotate Image Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Fix the orientation of your photos. Rotate left, right, or upside down.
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
                    style={{ transform: `rotate(${angle}deg)` }}
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <button onClick={() => setAngle(a => a - 90)} className="btn-secondary py-3 flex items-center justify-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                  Rotate Left
                </button>
                <button onClick={() => setAngle(a => a + 90)} className="btn-secondary py-3 flex items-center justify-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{transform: "scaleX(-1)"}}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                  Rotate Right
                </button>
              </div>

              <button onClick={handleRotate} disabled={processing} className="btn-primary w-full py-4 text-lg">
                {processing ? "Applying Rotation..." : "Apply Rotation"}
              </button>
            </div>
          )}

          {result && (
            <Preview
              original={{ name: file!.name, size: file!.size }}
              processed={{ name: `rotated-${file!.name}`, size: result.blob.size, url: result.url, type: file!.type }}
              onDownload={handleDownload}
              onReset={handleReset}
              downloadLabel="Download Rotated Image"
            />
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
