import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Vercel cannot load one part of firebase-admin (jose) with require(), so it is built into the server code
    transpilePackages: ["firebase-admin"],
    // The public site and the login pages have separate root layouts, so the 404 page needs its own file
    experimental: { globalNotFound: true },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "DENY" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                ],
            },
        ];
    },
};

export default nextConfig;
