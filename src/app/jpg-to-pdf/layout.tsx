import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JPG to PDF Converter Online Free - Convert JPG Photos to PDF",
  description:
    "Convert JPG to PDF online free. Combine multiple JPG photos into one PDF document. No signup, no watermarks. Fast and private.",
  alternates: { canonical: "https://imgtoolkit.com/jpg-to-pdf" },
  openGraph: {
    title: "JPG to PDF Converter Online Free - ImgToolkit",
    description: "Convert JPG photos to PDF format quickly and easily.",
  },
};

export default function JpgToPdfLayout({ children }: { children: React.ReactNode }) {
  return children;
}
