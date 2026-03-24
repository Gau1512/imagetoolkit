import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resize Image Online Free - Change Image Dimensions Instantly",
  description:
    "Resize image online free. Set exact width and height, lock aspect ratio. Supports JPG, PNG, WebP. No signup, 100% private.",
  alternates: { canonical: "https://imgtoolkit.com/resize-image" },
  openGraph: {
    title: "Resize Image Online Free - ImgToolkit",
    description: "Resize images to exact dimensions instantly. Free and private.",
  },
};

export default function ResizeImageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
