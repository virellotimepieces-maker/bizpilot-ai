import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/constants";
import { canonicalMarketingRedirect } from "@/lib/marketing/canonical-host";

const PRIVATE_PREFIXES = ["/app", "/account", "/billing"];

function isPrivatePath(pathname: string) {
  return PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function proxy(request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const redirectTo = canonicalMarketingRedirect(host, request.nextUrl.pathname, request.nextUrl.search);
  if (redirectTo) {
    return NextResponse.redirect(redirectTo, 308);
  }

  if (!isPrivatePath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const authed = Boolean(request.cookies.get(SESSION_COOKIE)?.value);
  if (!authed) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
