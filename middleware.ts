import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Preview hosts on *.vercel.app must not compete with https://nofal.in in search.
 * Canonical URLs and the sitemap always point at nofal.in; this header blocks indexing of the preview.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const response = NextResponse.next();

  if (host.includes("vercel.app")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm|txt|xml)$).*)"],
};
