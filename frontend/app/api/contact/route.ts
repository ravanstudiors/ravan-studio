import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamPostJson } from "@/lib/proxyUpstreamFetch";

/** Proxies contact form POST to Express (same-origin /api/contact for the browser). */
export async function POST(request: Request) {
    let body: Record<string, unknown>;
    try {
        body = (await request.json()) as Record<string, unknown>;
    } catch {
        return NextResponse.json({ success: false, message: "Invalid JSON body." }, { status: 400 });
    }

    try {
        return await passthroughUpstreamPostJson(`${getBackendBaseUrl()}/api/contact`, body);
    } catch (err) {
        console.error("[api/contact] upstream failed:", err);
        return NextResponse.json(
            {
                success: false,
                message:
                    "Could not reach the server. Set BACKEND_INTERNAL_URL (e.g. http://127.0.0.1:3002) and ensure the backend is running.",
            },
            { status: 502 },
        );
    }
}
