import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/es", "/cv", "/es/cv"].map((path) => ({ url: `${siteUrl}${path}` }));
}
