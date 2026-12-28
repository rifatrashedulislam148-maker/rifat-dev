import type { MetadataRoute } from "next";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://rifat-dev-omega.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: site, changeFrequency: "weekly", priority: 1 }];
}
