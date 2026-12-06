import { NextRequest, NextResponse } from "next/server";

import { stripTrackingParams } from "@/lib/trackingQueryParams";

export function middleware(request: NextRequest) {
  // Old post URLs were /blog-details?slug=X — the page moved to /blog/X.
  // Built here rather than as a next.config redirect: a config `has`-based
  // redirect forwards the rest of the query string onto the destination
  // (so /blog-details?slug=x lands on /blog/x?slug=x, a clean URL with a
  // stray param stuck to it), whereas doing it here constructs the
  // destination URL directly with no leftover search params.
  if (request.nextUrl.pathname === "/blog-details") {
    const slug = request.nextUrl.searchParams.get("slug");
    if (slug) {
      const url = request.nextUrl.clone();
      url.pathname = `/blog/${slug}`;
      url.search = "";
      return NextResponse.redirect(url, 308);
    }
  }

  const { hadTrackingParams, cleanSearch } = stripTrackingParams(
    request.nextUrl.searchParams
  );

  if (!hadTrackingParams) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.search = cleanSearch.startsWith("?") ? cleanSearch.slice(1) : cleanSearch;

  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|assets/|scripts/|api/).*)",
  ],
};
