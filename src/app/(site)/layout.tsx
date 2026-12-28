import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/portfolio/portfolio.css";

const geist = localFont({ src: "../../fonts/Geist.woff2", variable: "--font-geist-sans", weight: "100 900" });

const description =
    "4th-year Computer Science and Engineering student at Southeast University, Bangladesh. Founder of BellaRossa Campora. Research interests: agentic AI, RAG, NLP and low-resource languages.";

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://rifat-dev-omega.vercel.app"),
    title: { default: "Rashedul Islam Rifat", template: "%s | Rashedul Islam Rifat" },
    description,
    openGraph: { title: "Rashedul Islam Rifat", description, type: "profile", images: ["/portfolio/share.jpg"] },
    twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b0a14" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={geist.variable}>
            <body>{children}</body>
        </html>
    );
}
