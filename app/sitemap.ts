import type { MetadataRoute } from "next";
import { projects } from "./components/project/projectData";

// Lista de páginas para Google: la portada y una por proyecto.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.alilekhal.com";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${base}/project/${p.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
