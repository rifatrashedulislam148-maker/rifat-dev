import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getOwner } from "@/lib/auth";
import { loadContent } from "@/lib/content";
import Site from "@/portfolio/markup/Site";
import PortfolioApp from "@/portfolio/PortfolioApp";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
    if (!(await getOwner())) redirect("/admin/login");
    const { data, version } = await loadContent();
    return (
        <>
            <Site admin />
            <PortfolioApp admin content={data} version={version} />
        </>
    );
}
