import { NextResponse } from "next/server";

/** Forward GET upstream; pass through body and Content-Type as JSON-ish. */
export async function passthroughUpstreamGet(upstreamUrl: string) {
    const res = await fetch(upstreamUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
    });
    const text = await res.text();
    const ct = res.headers.get("content-type") || "application/json";
    return new NextResponse(text, {
        status: res.status,
        headers: { "Content-Type": ct },
    });
}

/** Forward POST with JSON body; pass through upstream status and Content-Type. */
export async function passthroughUpstreamPostJson(upstreamUrl: string, body: Record<string, unknown>) {
    const res = await fetch(upstreamUrl, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        cache: "no-store",
    });
    const text = await res.text();
    const ct = res.headers.get("content-type") || "application/json";
    return new NextResponse(text, {
        status: res.status,
        headers: { "Content-Type": ct },
    });
}
