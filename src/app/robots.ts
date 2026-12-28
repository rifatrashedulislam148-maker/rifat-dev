import type { MetadataRoute } from "next";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://rifat-dev-omega.vercel.app";

export default function robots(): MetadataRoute.Robots {
    return { rules: { userAgent: "*", allow: ["/", "/api/media/"], disallow: ["/admin", "/api/"] }, sitemap: `${site}/sitemap.xml` };
}
