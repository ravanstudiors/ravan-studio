import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamGet } from "@/lib/proxyUpstreamFetch";

/** Proxies `/api/blogs` with query string to Express. */
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const qs = searchParams.toString();
    const upstream = `${getBackendBaseUrl()}/api/blogs${qs ? `?${qs}` : ""}`;

    try {
        return await passthroughUpstreamGet(upstream);
    } catch (err) {
        console.error("[api/blogs]", upstream, err);
        return NextResponse.json({ success: false, error: "Upstream unreachable.", blogs: [] }, { status: 502 });
    }
}
