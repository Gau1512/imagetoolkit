"use client";

import ToolCard from "@/components/ToolCard";
import SEOContent from "@/components/SEOContent";
import AdBanner from "@/components/AdBanner";

// --- Hero Icons ---
const HeroIcon = () => (
  <div className="flex -space-x-2 overflow-hidden mb-6 justify-center">
    {[ "bg-blue-500", "bg-green-500", "bg-amber-500", "bg-indigo-500" ].map((color, i) => (
      <div key={i} className={`inline-block h-12 w-12 rounded-full ring-4 ring-white ${color} flex items-center justify-center text-white shadow-lg`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v20M2 12h20"/></svg>
      </div>
    ))}
  </div>
);

// --- Icons (Shared with Navbar categories) ---
const CompressIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m8 17 4 4 4-4"/></svg>;
const ResizeIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8M9 9 3 3m6 6V4.2M9 9H4.2"/></svg>;
const ConvertIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>;
const SecurityIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const EditorIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>;
const PdfIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>;

const tools = [
  { title: "Compress Image", description: "Reduce file size maintaining quality without visual loss.", icon: <CompressIcon />, href: "/compress-image", color: "green" as const },
  { title: "Watermark Remover", description: "Automatically remove watermarks using AI logic.", icon: <SecurityIcon />, href: "/watermark-remover", color: "blue" as const },
  { title: "PPT to PDF", description: "Convert PowerPoint slides to PDF documents instantly.", icon: <PdfIcon />, href: "/ppt-to-pdf", color: "red" as const },
  { title: "Resize Image", description: "Change original dimensions and aspect ratio easily.", icon: <ResizeIcon />, href: "/resize-image", color: "blue" as const },
  { title: "Photo Editor", description: "Filter, crop, and enhance photos in your browser.", icon: <EditorIcon />, href: "/photo-editor", color: "pink" as const },
  { title: "JPG to PNG", description: "Convert JPG formats to transparent PNG format.", icon: <ConvertIcon />, href: "/jpg-to-png", color: "amber" as const },
  { title: "PNG to PDF", description: "Convert transparent graphics into secure PDF.", icon: <PdfIcon />, href: "/png-to-pdf", color: "red" as const },
  { title: "Blur Face", description: "Detect faces and blur them for privacy protection.", icon: <SecurityIcon />, href: "/blur-face", color: "indigo" as const },
  { title: "Crop Image", description: "Trim your images precisely to any size.", icon: <ResizeIcon />, href: "/crop-image", color: "blue" as const },
  { title: "Rotate Image", description: "Rotate or flip images to get the right angle.", icon: <ResizeIcon />, href: "/rotate-image", color: "blue" as const },
  { title: "Image to PDF", description: "Batch convert multiple images into one PDF file.", icon: <PdfIcon />, href: "/image-to-pdf", color: "red" as const },
  { title: "PNG to WebP", description: "Next-gen compression for lightweight web images.", icon: <CompressIcon />, href: "/png-to-webp", color: "green" as const },
];

const seoData = {
  why: { title: "Professional Browser-Based Image Toolkit", text: "ImgToolkit provides enterprise-grade compression, conversion, and modification algorithms. Unlike other tools, we never upload your files to a server—minimizing risk and maximizing speed." },
};

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      
      {/* ── HERO SECTION: Brand Message ── */}
      <section className="pt-20 pb-16 px-4 md:px-8 bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 overflow-hidden relative">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <HeroIcon />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
            Every Image Tool <span className="text-blue-600 block sm:inline">You’ll Ever Need.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Free, simple, and 100% private. All processing happens right in your browser—no files are ever uploaded or stored on any server.
          </p>

        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none -z-0">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </section>

      {/* ── ADSENSE BANNER ── */}
      <div className="container-main">
        <AdBanner dataAdSlot="PLEASE_REPLACE_WITH_REAL_SLOT_ID" />
      </div>

      {/* ── TOOLS GRID SECTION ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Discover our professional toolkit</h2>
              <p className="text-slate-500 font-medium text-lg">Batch process images, convert formats, and clean up watermarks instantly.</p>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              {tools.length} Tools Available
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {tools.map((tool, idx) => (
              <ToolCard key={idx} {...tool} />
            ))}
          </div>
        </div>
      </section>

      {/* ── MORE SECTION ── */}
      <section className="py-20 bg-slate-900 text-white rounded-[2rem] mx-4 md:mx-8 mb-20 overflow-hidden relative">
         <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Why trust ImgToolkit?</h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Most online image editors upload your sensitive data to their servers. We changed that. By using the latest WebAssembly and Canvas technology, our tools process everything locally on your GPU/CPU. Your privacy isn't just a policy—it's built into the code.
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
               <div className="flex flex-col items-center">
                  <div className="text-4xl font-black text-blue-400 mb-1">0%</div>
                  <div className="text-xs uppercase tracking-widest font-bold opacity-60">Server Uploads</div>
               </div>
               <div className="flex flex-col items-center">
                  <div className="text-4xl font-black text-green-400 mb-1">100%</div>
                  <div className="text-xs uppercase tracking-widest font-bold opacity-60">Privacy</div>
               </div>
               <div className="flex flex-col items-center">
                  <div className="text-4xl font-black text-amber-400 mb-1">4K+</div>
                  <div className="text-xs uppercase tracking-widest font-bold opacity-60">Resolution OK</div>
               </div>
            </div>
         </div>
         {/* Glow effect */}
         <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full"></div>
         <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-600/20 blur-[100px] rounded-full"></div>
      </section>

      {/* ── SEO CONTENT ── */}
      <div className="pb-20">
        <SEOContent {...seoData} />
      </div>
    </div>
  );
}
