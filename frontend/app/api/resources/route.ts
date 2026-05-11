import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamGet } from "@/lib/proxyUpstreamFetch";

/** Same-origin proxy to Express `/api/resources` for client-side fetch or debugging. */
export async function GET() {
    const upstream = `${getBackendBaseUrl()}/api/resources`;

    try {
        return await passthroughUpstreamGet(upstream);
    } catch (err) {
        console.error("[api/resources] upstream fetch failed:", upstream, err);
        return NextResponse.json(
            {
                success: false,
                error:
                    "Could not reach the Express backend. Set BACKEND_INTERNAL_URL (e.g. http://127.0.0.1:3002) and ensure the backend is running.",
                resources: [],
            },
            { status: 502 }
        );
    }
}
