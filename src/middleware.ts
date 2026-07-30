import { NextRequest, NextResponse } from "next/server";

const PUBLIC_SUBDOMAINS = ["www"];
const ADMIN_SUBDOMAIN = "admin";

const APP_ENV = process.env.APP_ENV || "development";

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";

  // Remove port
  const host = hostname.split(":")[0];

  /**
   * Development
   * localhost:3000
   *
   * Allow manual routing:
   * /admin
   * /dashboard
   * /
   */
  if (APP_ENV === "development" && host === "localhost") {
    return NextResponse.next();
  }

  /**
   * Production:
   * admin.yourplatform.com
   */
  const subdomain = host.split(".")[0];

  if (subdomain === ADMIN_SUBDOMAIN) {
    return NextResponse.rewrite(
      new URL(`/admin${request.nextUrl.pathname}`, request.url),
    );
  }

  /**
   * Production:
   * tenant.yourplatform.com
   */
  if (!PUBLIC_SUBDOMAINS.includes(subdomain)) {
    return NextResponse.rewrite(
      new URL(`/tenant${request.nextUrl.pathname}`, request.url),
    );
  }

  /**
   * Public website
   */
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
