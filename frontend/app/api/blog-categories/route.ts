import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamGet } from "@/lib/proxyUpstreamFetch";

export async function GET() {
    const upstream = `${getBackendBaseUrl()}/api/blog-categories`;

    try {
        return await passthroughUpstreamGet(upstream);
    } catch (err) {
        console.error("[api/blog-categories]", upstream, err);
        return NextResponse.json({ success: false, categories: [], error: "Upstream unreachable." }, { status: 502 });
    }
}
