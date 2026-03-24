"use client";

import { useState, useCallback } from "react";
import UploadBox from "@/components/UploadBox";
import SEOContent from "@/components/SEOContent";

const seoData = {
  why: { title: "Why Convert PPT to PDF?", text: "Converting PPT to PDF ensures your presentation looks exactly the same on every device — no missing fonts, no layout shifts, no compatibility issues. PDF files are also significantly smaller than PPTX files, making them easier to share via email." },
  features: { title: "Features of Our Converter", items: ["Accurate conversion — preserves all layout and graphics", "Supports .pptx and .ppt file formats", "Fast server-side processing", "Files are automatically deleted for privacy"] },
  steps: { title: "How to Convert PPT to PDF", items: ["Upload your PowerPoint file.", "Wait briefly for our secure server to process the file.", "Download your perfect PDF replica."] }
};

export default function PptToPdfPage() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setDownloadUrl(null);
    setError(null);
  }, []);

  const handleConvert = async () => {
    if (!file) return;
    setProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/api/ppt-to-pdf`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }
      const data = await response.json();
      setDownloadUrl(data.url);
    } catch (err) {
      console.error(err);
      setError("Conversion failed. Make sure the backend server is running.");
    }
    setProcessing(false);
  };

  const handleReset = () => {
    setFile(null);
    setDownloadUrl(null);
    setError(null);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Convert PPT to PDF Online Free</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Convert PowerPoint presentations to PDF format. Preserves original layout, fonts, and graphics.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-2xl mx-auto space-y-8">
          {!downloadUrl && (
            <>
              {!file && (
                <UploadBox
                  onFilesSelected={handleFiles}
                  accept={{
                    "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
                    "application/vnd.ms-powerpoint": [".ppt"],
                  }}
                  label="Drop your PowerPoint file here"
                  sublabel="Supports .pptx and .ppt files (Up to 50MB)"
                  maxSize={50 * 1024 * 1024}
                />
              )}

              {file && (
                <div className="clean-panel p-6 md:p-8 animate-in fade-in">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center border border-orange-100 text-orange-500 shadow-sm">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 truncate max-w-xs">{file.name}</p>
                        <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button onClick={handleReset} aria-label="Close" className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">✕</button>
                  </div>

                  {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600 font-medium">{error}</div>
                  )}

                  <div className="mb-6 p-4 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex gap-3 text-sm font-medium">
                    <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    <span>This tool uses our secure cloud server to process your presentation. Files are deleted instantly after completion.</span>
                  </div>

                  <button onClick={handleConvert} disabled={processing} className="btn-primary w-full py-4 text-lg">
                    {processing ? "Converting to PDF..." : "Convert to PDF"}
                  </button>
                </div>
              )}
            </>
          )}

          {downloadUrl && (
            <div className="clean-panel p-6 md:p-8 animate-in fade-in text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h2 className="mb-2 text-slate-800">PDF Ready!</h2>
              <p className="text-slate-500 mb-8">Your presentation has been accurately converted to PDF.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto text-lg px-8 flex items-center justify-center">
                  Download PDF
                </a>
                <button onClick={handleReset} className="btn-secondary w-full sm:w-auto text-lg px-8">Convert Another</button>
              </div>
            </div>
          )}
        </div>
      </section>
      <SEOContent {...seoData} />
    </div>
  );
}
