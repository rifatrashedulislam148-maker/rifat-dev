import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

/** Started on first use, so the public page works without the Firebase keys */
export function adminAuth() {
    const app =
        getApps()[0] ??
        initializeApp({
            projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
            credential: cert({
                projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
                clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
                privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            }),
        });
    return getAuth(app);
}
