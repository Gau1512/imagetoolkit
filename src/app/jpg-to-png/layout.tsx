import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JPG to PNG Converter Online Free - Convert JPEG to PNG",
  description:
    "Convert JPG to PNG online free. Supports transparency. No quality loss, no signup. Fast, private, browser-based conversion.",
  alternates: { canonical: "https://imgtoolkit.com/jpg-to-png" },
  openGraph: {
    title: "JPG to PNG Converter Online Free - ImgToolkit",
    description: "Convert JPG images to PNG format with transparency support. Free and instant.",
  },
};

export default function JpgToPngLayout({ children }: { children: React.ReactNode }) {
  return children;
}
