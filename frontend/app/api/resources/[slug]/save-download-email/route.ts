import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";

interface RouteContext {
    params: Promise<{ slug: string }>;
}

/**
 * Proxies email save requests to the Express backend.
 * Stores the email and resource info for tracking downloads.
 */
export async function POST(request: Request, context: RouteContext) {
    const { slug } = await context.params;

    if (!slug) {
        return NextResponse.json({ success: false, message: "Invalid slug." }, { status: 400 });
    }

    let body: Record<string, unknown>;
    try {
        body = (await request.json()) as Record<string, unknown>;
    } catch {
        return NextResponse.json({ success: false, message: "Invalid JSON body." }, { status: 400 });
    }

    const enc = encodeURIComponent(slug);
    const upstream = `${getBackendBaseUrl()}/api/resources/${enc}/save-download-email`;

    try {
        const response = await fetch(upstream, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        const data = await response.json();
        return NextResponse.json(data, { status: response.status });
    } catch (err) {
        console.error("[api/resources/[slug]/save-download-email] upstream fetch failed:", upstream, err);
        return NextResponse.json(
            {
                success: false,
                message: "Could not reach the server. Ensure the backend is running.",
            },
            { status: 502 }
        );
    }
}
