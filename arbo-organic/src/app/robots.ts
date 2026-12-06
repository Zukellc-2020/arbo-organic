import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arboorganic.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/checkout", "/api/newsletter", "/success", "/cancel"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
