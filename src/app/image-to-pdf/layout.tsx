import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Image to PDF Converter Online Free - Convert Images to PDF",
  description:
    "Convert images to PDF online free. Combine multiple photos into one PDF document. Supports JPG, PNG, WebP. No signup, no watermarks.",
  alternates: { canonical: "https://imgtoolkit.com/image-to-pdf" },
  openGraph: {
    title: "Image to PDF Converter Online Free - ImgToolkit",
    description: "Convert multiple images into a single PDF document. Free and instant.",
  },
};

export default function ImageToPdfLayout({ children }: { children: React.ReactNode }) {
  return children;
}
