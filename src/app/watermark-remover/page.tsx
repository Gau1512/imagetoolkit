"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import UploadBox from "@/components/UploadBox";
import SEOContent from "@/components/SEOContent";
import Image from "next/image";

const seoData = {
  why: { title: "Why an Auto Watermark Remover?", text: "Powered by advanced AI APIs, our tool instantly removes watermarks with zero clicks. No need to manually brush over images or select elements—just drop your file and let the machine learning model handle the rest flawlessly." },
  features: { title: "Features", items: ["100% Automatic Processing", "Zero Clicks Required", "Instant Before/After Comparison", "High Resolution Output"] },
  steps: { title: "How it Works", items: ["Upload your image.", "Wait seconds for automatic detection.", "Compare the before and after.", "Download your pristine photo."] }
};

export default function WatermarkRemoverPage() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);

  // Use a ref to store our AbortController so we can cancel requests strictly on unmount
  const abortControllerRef = useRef<AbortController | null>(null);

  const autoRemoveWatermark = useCallback(async (imageFile: File) => {
    // Prevent overlapping requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    setProcessing(true);
    setError(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Timeout (60 seconds) to allow for potential server cold-starts or heavy processing
    const timeoutId = setTimeout(() => controller.abort("TIMEOUT"), 60000);

    const formData = new FormData();
    formData.append("image", imageFile);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    try {
      const res = await fetch(`${apiUrl}/api/remove-watermark`, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Safe JSON parsing without duplicating text calls
      let responseData: any = {};
      try {
        responseData = await res.json();
      } catch (parseError) {
        // Fallback safely if standard JSON parsing completely fails
        responseData = { error: "Invalid JSON response from the server." };
      }

      if (!res.ok) {
        throw new Error(responseData.error || "Failed to process image automatically.");
      }

      if (!responseData.image) {
        throw new Error("No processed image returned.");
      }

      setResultUrl(responseData.image);
    } catch (err: any) {
      // Suppress logging and UI errors for intentional cancellations (AbortError)
      if (err.name === "AbortError") {
        // Only show UI error if it was actually a timeout triggered by our 60s limit
        if (err.message === "TIMEOUT" || controller.signal.reason === "TIMEOUT") {
          setError("Request timed out. The server took longer than 60 seconds to reply. This can happen during high traffic or server wake-up.");
        }
        return;
      }

      console.error("Watermark processing error:", err);

      if (err instanceof TypeError && err.message === "Failed to fetch") {
        setError("Network error: API unreachable or file too large.");
      } else {
        setError(err.message || "Failed to process image automatically.");
      }
    } finally {
      // Clear interval and ref natively
      clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setProcessing(false);
      }
    }
  }, []);

  const handleFiles = useCallback((files: File[]) => {
    const selectedFile = files[0];
    
    // Revoke previous URLs properly
    if (originalUrl) URL.revokeObjectURL(originalUrl);

    setFile(selectedFile);
    setOriginalUrl(URL.createObjectURL(selectedFile));
    setResultUrl(null);
    setError(null);

    // Trigger processing automatically right after state binds
    autoRemoveWatermark(selectedFile);
  }, [autoRemoveWatermark, originalUrl]);

  // Clean up references correctly when component unmounts
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (originalUrl) URL.revokeObjectURL(originalUrl);
    };
  }, [originalUrl]);

  const handleDownload = async () => {
    if (!resultUrl || !file) return;
    try {
      const response = await fetch(resultUrl);
      const blob = await response.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `watermark-removed-${file.name}`;
      a.click();
    } catch {
      // Fallback if cross-origin native fetch constraints occur
      const a = document.createElement("a");
      a.href = resultUrl;
      a.download = `watermark-removed-${file.name}`;
      a.target = "_blank";
      a.click();
    }
  };

  const handleReset = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    setFile(null);
    setOriginalUrl(null);
    setResultUrl(null);
    setError(null);
  };

  const handleRetry = () => {
    if (file) {
      autoRemoveWatermark(file);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center border-b border-slate-100">
        <div className="container-main">
          <h1 className="mb-4 text-slate-900">Auto Watermark Remover</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            100% automatic AI watermark removal. Just drag and drop your image and watch it disappear.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50/50">
        <div className="container-main max-w-5xl mx-auto space-y-8">
          {!file && <UploadBox onFilesSelected={handleFiles} />}

          {file && (
            <div className="clean-panel p-6 md:p-8 shadow-sm border border-slate-200 rounded-2xl bg-white animate-in fade-in zoom-in-95 duration-300">
               <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-800 truncate pr-4">{file.name}</h3>
                 <button
                   onClick={handleReset}
                   className="p-2 shrink-0 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                   title="Start over"
                   aria-label="Start over"
                   disabled={processing}
                 >
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <line x1="18" y1="6" x2="6" y2="18" />
                     <line x1="6" y1="6" x2="18" y2="18" />
                   </svg>
                 </button>
               </div>

               {processing && (
                 <div className="flex flex-col items-center justify-center p-12 py-20 bg-slate-50 rounded-xl border border-blue-100 mb-8 overflow-hidden relative shine-effect">
                    <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-6"></div>
                    <div className="text-xl font-bold text-slate-800 mb-2">Removing watermark automatically...</div>
                    <div className="text-slate-500">Processing securely. This may take up to a minute for large files.</div>
                 </div>
               )}

               {error && !processing && (
                 <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-xl mb-8 flex flex-col items-center text-center">
                   <svg className="w-12 h-12 text-red-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                   </svg>
                   <p className="font-bold text-lg max-w-md">{error}</p>
                   
                   <div className="flex flex-col sm:flex-row gap-3 mt-6">
                     <button onClick={handleRetry} className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2">
                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 2v6h6"/></svg>
                       Retry Processing
                     </button>
                     <button onClick={handleReset} className="px-6 py-2.5 bg-red-100 hover:bg-red-200 text-red-800 font-semibold rounded-lg transition-colors">
                       Upload Different Image
                     </button>
                   </div>
                 </div>
               )}

               {resultUrl && !processing && (
                 <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                       <div className="flex flex-col bg-slate-50 p-4 rounded-xl border border-slate-200">
                          <span className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-3 text-center">Original Image</span>
                          <div className="relative w-full aspect-square rounded-lg overflow-hidden flex items-center justify-center bg-slate-100">
                            {originalUrl && <Image src={originalUrl} alt="Original" fill className="object-contain" unoptimized />}
                          </div>
                       </div>
                       <div className="flex flex-col bg-blue-50/50 p-4 rounded-xl border border-blue-100 relative shadow-sm shine-effect">
                          <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl z-20">
                            Cleaned!
                          </div>
                          <span className="text-xs font-bold uppercase text-blue-600 tracking-wider mb-3 text-center">Watermark Removed</span>
                          <div className="relative w-full aspect-square rounded-lg overflow-hidden flex items-center justify-center bg-white shadow-inner">
                            <Image src={resultUrl} alt="Cleaned" fill className="object-contain" unoptimized />
                          </div>
                       </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button onClick={handleDownload} className="btn-primary w-full sm:w-auto h-14 md:px-10 text-lg group">
                        <svg className="group-hover:translate-y-1 transition-transform" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span>Download Cleaned Image</span>
                      </button>
                      <button onClick={handleReset} className="btn-secondary w-full sm:w-auto h-14 md:px-10 text-lg">
                        Process Another
                      </button>
                    </div>
                 </div>
               )}
            </div>
          )}
        </div>
      </section>

      <SEOContent {...seoData} />
    </div>
  );
}
