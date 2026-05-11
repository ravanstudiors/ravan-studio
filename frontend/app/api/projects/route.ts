import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";
import { passthroughUpstreamGet } from "@/lib/proxyUpstreamFetch";

/** Proxies to Express so browser uses same-origin /api/projects (avoids NEXT_PUBLIC_API_URL pointing at this Next server). */
export async function GET() {
    const upstream = `${getBackendBaseUrl()}/api/projects`;

    try {
        return await passthroughUpstreamGet(upstream);
    } catch (err) {
        console.error("[api/projects] upstream fetch failed:", upstream, err);
        return NextResponse.json(
            {
                success: false,
                error:
                    "Could not reach the Express backend. Set BACKEND_INTERNAL_URL (e.g. http://127.0.0.1:3002) and ensure the backend is running.",
                projects: [],
            },
            { status: 502 }
        );
    }
}
