import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PPT to PDF Converter Online Free - Convert PowerPoint to PDF",
  description:
    "Convert PPT to PDF online free. Preserves layout, fonts, and graphics. Supports .pptx and .ppt. Fast, secure server-side conversion.",
  alternates: { canonical: "https://imgtoolkit.com/ppt-to-pdf" },
  openGraph: {
    title: "PPT to PDF Converter Online Free - ImgToolkit",
    description: "Convert PowerPoint presentations to PDF format. Preserves all formatting.",
  },
};

export default function PptToPdfLayout({ children }: { children: React.ReactNode }) {
  return children;
}
