import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({ src: "../../fonts/Geist.woff2", variable: "--font-geist-sans", weight: "100 900" });
const geistMono = localFont({ src: "../../fonts/GeistMono.woff2", variable: "--font-geist-mono", weight: "100 900" });

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
            <body className="flex min-h-full flex-col">{children}</body>
        </html>
    );
}
