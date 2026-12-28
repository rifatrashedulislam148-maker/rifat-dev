import "server-only";
import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase-admin";

const COOKIE = "rifat_admin";
const DAYS = 5;

export const ownerEmail = () => process.env.ADMIN_EMAIL?.trim().toLowerCase() || "";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
} as const;

/** Turns a fresh Firebase login into a private cookie. Only the owner's email gets one. */
export async function startSession(idToken: string): Promise<boolean> {
    const token = await adminAuth().verifyIdToken(idToken, true);
    const fresh = Date.now() / 1000 - token.auth_time < 5 * 60;
    if (!ownerEmail() || token.email?.toLowerCase() !== ownerEmail() || !fresh) return false;
    const expiresIn = DAYS * 24 * 60 * 60 * 1000;
    const value = await adminAuth().createSessionCookie(idToken, { expiresIn });
    (await cookies()).set(COOKIE, value, { ...cookieOptions, maxAge: expiresIn / 1000 });
    return true;
}

/** The signed-in owner, or null. Checks with Firebase that the session was not ended. */
export async function getOwner(): Promise<{ uid: string } | null> {
    const value = (await cookies()).get(COOKIE)?.value;
    if (!value || !ownerEmail()) return null;
    try {
        const user = await adminAuth().verifySessionCookie(value, true);
        return user.email?.toLowerCase() === ownerEmail() ? { uid: user.uid } : null;
    } catch {
        return null;
    }
}

export async function endSession(everywhere: boolean) {
    const owner = everywhere ? await getOwner() : null;
    if (owner) await adminAuth().revokeRefreshTokens(owner.uid);
    (await cookies()).set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
}
