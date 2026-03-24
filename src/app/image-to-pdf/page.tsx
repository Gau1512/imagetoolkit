"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Convert Images to PDF?", text: "Converting images to PDF is essential for creating professional documents from photo collections, digitizing paperwork, preparing portfolios, and sharing multiple images as a single file. PDF is the universal document format — it looks the same on every device and platform. ImgToolkit's image-to-PDF converter handles it all in your browser — your images never leave your device." },
  features: { title: "Features of Our Converter", items: ["Multi-image upload — combine many images into one PDF", "Automatic page sizing to fit each image perfectly", "100% client-side — images never leave your device", "No watermarks, no file limits, no signup required"] },
  steps: { title: "How to Convert Images to PDF", items: ["Upload your images by dragging and dropping them.", "Review your images in the selection list.", "Click 'Create PDF' to generate the document.", "Download your PDF file instantly."] }
};

export default function ImageToPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handleFiles = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setPdfUrl(null);
  }, []);

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCreatePdf = async () => {
    if (files.length === 0) return;
    setProcessing(true);
    try {
      const { jsPDF } = await import("jspdf");
      const loadImage = (file: File): Promise<HTMLImageElement> =>
        new Promise((res, rej) => {
          const img = new Image();
          img.onload = () => res(img);
          img.onerror = () => rej(new Error(`Failed to load ${file.name}`));
          img.src = URL.createObjectURL(file);
        });

      const firstImg = await loadImage(files[0]);
      const pdf = new jsPDF({
        orientation: firstImg.naturalWidth > firstImg.naturalHeight ? "landscape" : "portrait",
        unit: "px",
        format: [firstImg.naturalWidth, firstImg.naturalHeight],
      });
      pdf.addImage(firstImg.src, "JPEG", 0, 0, firstImg.naturalWidth, firstImg.naturalHeight);

      for (let i = 1; i < files.length; i++) {
        const img = await loadImage(files[i]);
        pdf.addPage([img.naturalWidth, img.naturalHeight], img.naturalWidth > img.naturalHeight ? "landscape" : "portrait");
        pdf.addImage(img.src, "JPEG", 0, 0, img.naturalWidth, img.naturalHeight);
      }

      setPdfUrl(URL.createObjectURL(pdf.output("blob")));
    } catch {
      alert("PDF creation failed. Please try again.");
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
          <h1 className="mb-4 text-slate-900">Image to PDF Converter Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Convert multiple images into a single PDF document. Free, instant, and private.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!pdfUrl && (
            <>
              <UploadBox onFilesSelected={handleFiles} multiple label="Drop images here to create PDF" />

              {files.length > 0 && (
                <div className="clean-panel p-6 md:p-8 animate-in fade-in">
                  <p className="font-semibold text-slate-700 mb-4">{files.length} image{files.length > 1 ? "s" : ""} selected</p>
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
              <h2 className="mb-2 text-slate-800">PDF Created Successfully!</h2>
              <p className="text-slate-500 mb-8">{files.length} image{files.length > 1 ? "s" : ""} combined into one document.</p>
              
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
