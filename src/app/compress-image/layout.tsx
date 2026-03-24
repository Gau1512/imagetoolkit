import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compress Image Online Free - Reduce Image Size Without Losing Quality",
  description:
    "Compress image online free. Reduce file size without losing quality. Supports JPG, PNG, WEBP. No signup required. Fast, private, browser-based compression.",
  alternates: { canonical: "https://imgtoolkit.com/compress-image" },
  openGraph: {
    title: "Compress Image Online Free - ImgToolkit",
    description: "Reduce image file size without losing quality. Free, fast, and private.",
  },
};

export default function CompressImageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
