import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamPostJson } from "@/lib/proxyUpstreamFetch";

interface RouteContext {
    params: Promise<{ slug: string }>;
}

/** Proxies resource download requests to Express (emails the visitor a link). */
export async function POST(request: Request, context: RouteContext) {
    const { slug } = await context.params;
    let body: Record<string, unknown>;
    try {
        body = (await request.json()) as Record<string, unknown>;
    } catch {
        return NextResponse.json({ success: false, message: "Invalid JSON body." }, { status: 400 });
    }

    const enc = encodeURIComponent(slug);
    const upstream = `${getBackendBaseUrl()}/api/resources/${enc}/request-download`;

    try {
        return await passthroughUpstreamPostJson(upstream, body);
    } catch (err) {
        console.error("[api/resources/[slug]/request-download] upstream failed:", upstream, err);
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
