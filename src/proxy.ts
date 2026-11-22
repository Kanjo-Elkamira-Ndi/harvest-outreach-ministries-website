import { NextResponse, type NextRequest } from "next/server";
import { LOGIN_PATH, SESSION_COOKIE } from "@/server/auth/constants";

/**
 * Optimistic redirect for the admin area: no session cookie → sign-in page.
 * This is a UX shortcut only. Real enforcement happens in the Data Access
 * Layer (src/server/auth/dal.ts), which every admin page and action calls.
 * No database access here, by design.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === LOGIN_PATH) return NextResponse.next();
  if (!request.cookies.has(SESSION_COOKIE)) {
    const url = new URL(LOGIN_PATH, request.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
