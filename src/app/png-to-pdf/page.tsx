"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Convert PNG to PDF?", text: "Converting PNG to PDF ensures your graphics look pixel-perfect on any device, maintain their transparency backgrounds in compatible viewers, and can be organized into multi-page documents. ImgToolkit's converter handles it locally in your browser." },
  features: { title: "Features of Our Converter", items: ["Convert multiple PNG images to PDF", "Preserves transparency and quality", "Automatic page sizing", "100% browser-based private processing"] },
  steps: { title: "How to Convert PNG to PDF", items: ["Drop your PNG images in the upload zone.", "Review the file list.", "Click 'Create PDF'.", "Download your PDF document instantly."] }
};

export default function PngToPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handleFiles = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setPdfUrl(null);
  }, []);

  const removeFile = (index: number) => setFiles((prev) => prev.filter((_, i) => i !== index));

  const handleCreatePdf = async () => {
    if (files.length === 0) return;
    setProcessing(true);
    try {
      const { jsPDF } = await import("jspdf");
      const loadImg = (f: File): Promise<HTMLImageElement> =>
        new Promise((res, rej) => {
          const img = new Image();
          img.onload = () => res(img);
          img.onerror = () => rej();
          img.src = URL.createObjectURL(f);
        });

      const first = await loadImg(files[0]);
      const pdf = new jsPDF({
        orientation: first.naturalWidth > first.naturalHeight ? "landscape" : "portrait",
        unit: "px",
        format: [first.naturalWidth, first.naturalHeight],
      });
      pdf.addImage(first.src, "PNG", 0, 0, first.naturalWidth, first.naturalHeight);

      for (let i = 1; i < files.length; i++) {
        const img = await loadImg(files[i]);
        pdf.addPage([img.naturalWidth, img.naturalHeight], img.naturalWidth > img.naturalHeight ? "landscape" : "portrait");
        pdf.addImage(img.src, "PNG", 0, 0, img.naturalWidth, img.naturalHeight);
      }
      setPdfUrl(URL.createObjectURL(pdf.output("blob")));
    } catch {
      alert("Failed to create PDF.");
    }
    setProcessing(false);
  };

  const handleDownload = () => {
    if (!pdfUrl) return;
    const a = document.createElement("a");
    a.href = pdfUrl;
    a.download = "images.pdf";
    a.click();
  };

  const handleReset = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setFiles([]);
    setPdfUrl(null);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Convert PNG to PDF Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Combine multiple PNG images into one professional PDF document instantly.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!pdfUrl && (
            <>
              <UploadBox onFilesSelected={handleFiles} accept={{ "image/png": [".png"] }} multiple label="Drop your PNG images here" />
              {files.length > 0 && (
                <div className="clean-panel p-6 md:p-8 animate-in fade-in">
                  <p className="font-semibold text-slate-700 mb-4">{files.length} PNG image{files.length > 1 ? "s" : ""} selected</p>
                  <ul className="space-y-3 max-h-64 overflow-y-auto mb-6 pr-2">
                    {files.map((f, i) => (
                      <li key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-sm font-medium text-slate-700 truncate mr-4">{f.name}</span>
                        <button onClick={() => removeFile(i)} className="text-red-500 hover:text-red-700 text-sm font-semibold transition-colors">Remove</button>
                      </li>
                    ))}
                  </ul>
                  <button onClick={handleCreatePdf} disabled={processing} className="btn-primary w-full py-4 text-lg">
                    {processing ? "Creating PDF..." : "Create PDF"}
                  </button>
                </div>
              )}
            </>
          )}

          {pdfUrl && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h2 className="mb-2 text-slate-800">PDF Created!</h2>
              <p className="text-slate-500 mb-8">{files.length} PNG{files.length > 1 ? "s" : ""} combined into one document.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleDownload} className="btn-primary w-full sm:w-auto text-lg px-8">Download PDF</button>
                <button onClick={handleReset} className="btn-secondary w-full sm:w-auto text-lg px-8">Start Over</button>
              </div>
            </div>
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
