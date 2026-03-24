"use client";

import { useCallback, useState } from "react";
import { useDropzone, Accept } from "react-dropzone";

interface UploadBoxProps {
  onFilesSelected: (files: File[]) => void;
  accept?: Accept;
  multiple?: boolean;
  maxSize?: number; // in bytes
  label?: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

export default function UploadBox({
  onFilesSelected,
  accept = {
    "image/*": [".jpeg", ".jpg", ".png", ".webp", ".gif", ".bmp"],
  },
  multiple = false,
  maxSize = 25 * 1024 * 1024,
  label = "Select images",
  sublabel = "or drop images here",
}: UploadBoxProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      setError(null);
      if (rejectedFiles.length > 0) {
        const errorMsg = rejectedFiles[0].errors[0].message;
        setError(`Cannot upload file: ${errorMsg}`);
        return;
      }
      if (acceptedFiles.length > 0) {
        onFilesSelected(acceptedFiles);
      }
    },
    [onFilesSelected]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxSize,
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`w-full border-[3px] border-dashed border-blue-200 bg-blue-50/30 hover:bg-blue-50 rounded-xl transition-all duration-300 cursor-pointer overflow-hidden p-12 md:p-20 text-center relative group min-h-[300px] flex flex-col items-center justify-center ${isDragActive ? "border-blue-500 bg-blue-100" : ""
          }`}
      >
        <label htmlFor="fileUpload" className="sr-only">Upload file</label>
        <input {...getInputProps({ id: "fileUpload" })} />
        <button
          type="button"
          className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xl md:text-2xl px-10 py-5 rounded-lg shadow-lg shadow-blue-500/30 transition-all duration-200 mb-4 tracking-tight"
          onClick={(e) => e.preventDefault()}
        >
          {label}
        </button>
        <p className="text-slate-500 text-lg md:text-xl font-medium tracking-wide">
          {sublabel}
        </p>
      </div>

      {error && (
        <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm md:text-base font-medium text-center flex items-center justify-center gap-2">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
}
