import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white py-10">
      <div className="max-w-5xl mx-auto px-4 md:px-8 text-center">
        
        <Link href="/" className="inline-flex items-center gap-2 mb-4">
          <div className="flex items-center justify-center w-6 h-6 rounded bg-blue-600 text-white shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
          </div>
          <span className="text-lg font-bold text-slate-800 tracking-tight">ImgToolkit</span>
        </Link>
        
        <p className="text-slate-500 text-sm max-w-md mx-auto mb-4 font-medium">
          Professional online tools to compress, resize, and convert your images and documents instantly and securely.
        </p>

        <div className="flex items-center justify-center">
          <Link href="/contact" className="text-slate-600 hover:text-blue-600 text-sm font-bold tracking-wide transition-colors">
            CONTACT
          </Link>
        </div>

      </div>
    </footer>
  );
}
