import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PNG to PDF Converter Online Free - Convert PNG Images to PDF",
  description:
    "Convert PNG to PDF online free. Combine multiple PNG images into one PDF document. Preserves quality. No signup, no watermarks.",
  alternates: { canonical: "https://imgtoolkit.com/png-to-pdf" },
  openGraph: {
    title: "PNG to PDF Converter Online Free - ImgToolkit",
    description: "Convert PNG images to PDF documents. Preserves quality and transparency.",
  },
};

export default function PngToPdfLayout({ children }: { children: React.ReactNode }) {
  return children;
}
