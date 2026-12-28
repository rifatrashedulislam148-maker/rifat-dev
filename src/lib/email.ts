import "server-only";
import { ownerEmail } from "@/lib/auth";

export const escapeHtml = (text: string) =>
    text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Sends an email to the owner through Brevo. The address never comes from a visitor. */
export async function emailOwner(subject: string, html: string, replyTo?: string): Promise<boolean> {
    const to = ownerEmail();
    if (!to || !process.env.BREVO_API_KEY) return false;
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-key": process.env.BREVO_API_KEY },
        body: JSON.stringify({
            sender: { name: "Rifat portfolio", email: process.env.BREVO_SENDER || "rifatrashedulislam148@gmail.com" },
            to: [{ email: to }],
            ...(replyTo ? { replyTo: { email: replyTo } } : {}),
            subject,
            htmlContent: html,
        }),
        signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error("Brevo error:", response.status);
    return response.ok;
}
