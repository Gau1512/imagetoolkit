import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://imgtoolkit.com";

  const routes = [
    "",
    "/compress-image",
    "/jpg-to-png",
    "/png-to-webp",
    "/resize-image",
    "/image-to-pdf",
    "/jpg-to-pdf",
    "/png-to-pdf",
    "/ppt-to-pdf",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
