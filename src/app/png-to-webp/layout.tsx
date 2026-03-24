import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PNG to WebP Converter Online Free - Convert PNG to WebP",
  description:
    "Convert PNG to WebP online free. Smaller file sizes, same quality. Supports transparency. No signup, no watermarks.",
  alternates: { canonical: "https://imgtoolkit.com/png-to-webp" },
  openGraph: {
    title: "PNG to WebP Converter Online Free - ImgToolkit",
    description: "Convert PNG to WebP for faster web performance. Free and instant.",
  },
};

export default function PngToWebpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
