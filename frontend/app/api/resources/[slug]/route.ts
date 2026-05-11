import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamGet } from "@/lib/proxyUpstreamFetch";

interface RouteContext {
    params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
    const { slug } = await context.params;
    const enc = encodeURIComponent(slug);
    const upstream = `${getBackendBaseUrl()}/api/resources/${enc}`;

    try {
        return await passthroughUpstreamGet(upstream);
    } catch (err) {
        console.error("[api/resources/[slug]] upstream fetch failed:", upstream, err);
        return NextResponse.json({ success: false, error: "Upstream backend unreachable." }, { status: 502 });
    }
}
