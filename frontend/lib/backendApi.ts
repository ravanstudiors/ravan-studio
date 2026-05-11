/** Treat NEXT_PUBLIC_API_URL=http://localhost:3000 as a misconfiguration — that is normally this Next dev server. */
function shouldIgnoreMisconfiguredPublicApiUrl(url: string | undefined): boolean {
    if (!url) return false;
    try {
        const u = new URL(url.includes("://") ? url : `http://${url}`);
        const h = u.hostname.toLowerCase();
        const local =
            h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h === "::1";
        const port = u.port === "" ? (u.protocol === "https:" ? "443" : "80") : u.port;
        return local && port === "3000";
    } catch {
        return false;
    }
}

/**
 * Express API base URL (no trailing slash).
 * Use BACKEND_INTERNAL_URL on the Next server/proxy routes so this never resolves to Next itself (:3000).
 */
export function getBackendBaseUrl(): string {
    const nextPublic =
        process.env.NEXT_PUBLIC_API_URL && !shouldIgnoreMisconfiguredPublicApiUrl(process.env.NEXT_PUBLIC_API_URL)
            ? process.env.NEXT_PUBLIC_API_URL
            : undefined;
    const raw = process.env.BACKEND_INTERNAL_URL || nextPublic || "http://127.0.0.1:3002";
    return raw.replace(/\/+$/, "");
}
