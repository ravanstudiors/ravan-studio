import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/backendApi";

interface RouteContext {
    params: Promise<{ slug: string }>;
}

/**
 * Proxies PDF download requests to the Express backend.
 * The backend streams the PDF file with proper Content-Disposition headers.
 */
export async function GET(_request: Request, context: RouteContext) {
    const { slug } = await context.params;

    if (!slug) {
        return NextResponse.json({ success: false, message: "Invalid slug." }, { status: 400 });
    }

    const enc = encodeURIComponent(slug);
    const upstream = `${getBackendBaseUrl()}/api/resources/${enc}/download-pdf`;

    try {
        const response = await fetch(upstream);

        if (!response.ok) {
            // If backend returns an error, proxy the error response
            const contentType = response.headers.get("content-type");
            if (contentType?.includes("application/json")) {
                const errorData = await response.json();
                return NextResponse.json(errorData, { status: response.status });
            }
            return NextResponse.json(
                { success: false, message: `Backend error: ${response.statusText}` },
                { status: response.status }
            );
        }

        // Stream the PDF file from backend
        const arrayBuffer = await response.arrayBuffer();
        return new NextResponse(arrayBuffer, {
            status: 200,
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": response.headers.get("Content-Disposition") || `attachment; filename="${slug}.pdf"`,
            },
        });
    } catch (err) {
        console.error("[api/resources/[slug]/download-pdf] upstream fetch failed:", upstream, err);
        return NextResponse.json(
            {
                success: false,
                message: "Could not reach the server. Ensure the backend is running.",
            },
            { status: 502 }
        );
    }
}
