import type { MetadataRoute } from "next";

// Permite que los buscadores indexen toda la web y les indica dónde está el sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.alilekhal.com/sitemap.xml",
  };
}
