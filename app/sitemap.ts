import type { MetadataRoute } from "next";
import { CONTENT } from "../content/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CONTENT.seo.siteUrl;
  const staticRoutes = ["/", "/about", "/experiments", "/resume"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const workRoutes = CONTENT.projects
    .filter((project) => project.visibility === "public")
    .map((project) => ({
      url: `${base}/work/${project.slug}`,
      lastModified: new Date(),
    }));

  return [...staticRoutes, ...workRoutes];
}
