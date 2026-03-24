import Image from "next/image";

interface PreviewProps {
  original: { name: string; size: number };
  processed?: { name: string; size: number; url: string; type?: string };
  onDownload: () => void;
  onReset: () => void;
  downloadLabel?: string;
}

export default function Preview({
  original,
  processed,
  onDownload,
  onReset,
  downloadLabel = "Download",
}: PreviewProps) {
  const isImage = processed?.type?.startsWith("image/");
  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getPercentSaved = () => {
    if (!processed || processed.size >= original.size) return 0;
    return Math.round(((original.size - processed.size) / original.size) * 100);
  };

  const saved = getPercentSaved();

  return (
    <div className="w-full max-w-3xl mx-auto clean-panel p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
        <h3 className="text-xl font-bold text-slate-800">File Processed</h3>
        <button
          onClick={onReset}
          className="p-2 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          title="Start over"
          aria-label="Start over"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Original Stats */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
          <p className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Original</p>
          <p className="font-medium text-slate-800 truncate mb-1" title={original.name}>{original.name}</p>
          <p className="text-2xl font-bold text-slate-700">{formatSize(original.size)}</p>
        </div>

        {/* Processed Stats */}
        {processed && (
          <div className="p-5 rounded-xl bg-blue-50/50 border border-blue-100 relative overflow-hidden">
            {saved > 0 && (
              <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                Saved {saved}%
              </div>
            )}
            <p className="text-xs font-bold uppercase text-blue-600 tracking-wider mb-2">New File</p>
            <p className="font-medium text-slate-800 truncate mb-1" title={processed.name}>{processed.name}</p>
            <p className="text-2xl font-bold text-blue-700">{formatSize(processed.size)}</p>
          </div>
        )}
      </div>

      {isImage && processed && (
        <div className="mb-8 w-full flex justify-center p-4 rounded-xl bg-slate-50 border border-slate-200" style={{ minHeight: "200px" }}>
          <div className="relative w-full max-w-md aspect-auto flex items-center justify-center overflow-hidden rounded-lg shadow-sm">
            <Image
              src={processed.url}
              alt="Processed preview"
              width={800}
              height={800}
              className="object-contain max-h-[400px]"
              unoptimized
            />
          </div>
        </div>
      )}

      {processed && (
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={onDownload} className="btn-primary w-full sm:w-auto">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{downloadLabel}</span>
          </button>
          <button onClick={onReset} className="btn-secondary w-full sm:w-auto">
            Process Another File
          </button>
        </div>
      )}
    </div>
  );
}
