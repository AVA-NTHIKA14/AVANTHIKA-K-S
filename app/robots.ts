import type { MetadataRoute } from "next";
import { CONTENT } from "../content/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${CONTENT.seo.siteUrl}/sitemap.xml`,
  };
}
