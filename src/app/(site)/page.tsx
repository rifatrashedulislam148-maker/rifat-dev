import type { Metadata } from "next";
import { loadContent, publicContent } from "@/lib/content";
import Site from "@/portfolio/markup/Site";
import PortfolioApp from "@/portfolio/PortfolioApp";

// Built once and kept. Saving in the admin refreshes it at once, and it also refreshes by itself each five minutes.
export const revalidate = 300;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
    const content = publicContent((await loadContent()).data);
    const link = content.link as Record<string, string>;
    const prof = content.prof as Record<string, string>;
    const person = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: prof.name,
        description: prof.say,
        affiliation: { "@type": "CollegeOrUniversity", name: "Southeast University, Bangladesh" },
        knowsAbout: content.c.area.map((area) => area.title),
        sameAs: [link.linkedin, link.github, link.scholar, link.orcid, link.yurl].filter(Boolean),
    };
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
            <Site />
            <PortfolioApp content={content} />
        </>
    );
}
