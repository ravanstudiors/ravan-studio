import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamGet } from "@/lib/proxyUpstreamFetch";

interface RouteContext {
    params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
    const { slug } = await context.params;
    const upstream = `${getBackendBaseUrl()}/api/blogs/${encodeURIComponent(slug)}`;

    try {
        return await passthroughUpstreamGet(upstream);
    } catch (err) {
        console.error("[api/blogs/[slug]]", upstream, err);
        return NextResponse.json({ success: false, error: "Upstream unreachable." }, { status: 502 });
    }
}
