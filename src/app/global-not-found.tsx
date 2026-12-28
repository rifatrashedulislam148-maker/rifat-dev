import type { Metadata } from "next";
import "@/portfolio/portfolio.css";

export const metadata: Metadata = { title: "Page not found" };

export default function GlobalNotFound() {
    return (
        <html lang="en">
            <body style={{ minHeight: "100dvh", display: "grid", placeContent: "center", textAlign: "center", padding: 24 }}>
                <h1>Page not found</h1>
                <p className="lead">This page does not exist, or it has moved.</p>
                <p>
                    {/* A full page load, because this page has its own root layout */}
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a className="btn pri" href="/">
                        Go to the portfolio
                    </a>
                </p>
            </body>
        </html>
    );
}
