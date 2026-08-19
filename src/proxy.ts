import { NextRequest, NextResponse } from "next/server";

/**
 * Realm routing by host.
 *
 *   admin.<domain>     → platform admin portal, served from /admin/*
 *   <tenant>.<domain>  → tenant dashboard, served from /dashboard/*
 *   www.<domain>       → public marketing site, served from /
 *
 * These are *guards and redirects*, not rewrites. `(admin)`, `(tenant)` and
 * `(public)` are route groups: parentheses mean they never appear in the
 * URL, so the pages already live at the real paths their sidebars link to
 * (`/admin/...`, `/dashboard/...`) — there is no `/admin` or `/tenant`
 * folder to rewrite into. The host only decides which realm a visitor may
 * enter and where `/` lands.
 */

const PUBLIC_SUBDOMAINS = ["www"];
const ADMIN_SUBDOMAIN = "admin";

const ADMIN_ROOT = "/admin";
const TENANT_ROOT = "/dashboard";
const PUBLIC_LOGIN = "/login";

const APP_ENV = process.env.APP_ENV || "development";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0];
  const { pathname } = request.nextUrl;

  /**
   * Development on localhost has no wildcard subdomains, so every realm is
   * reachable by path and routing is left to the developer: /, /admin, /dashboard
   */
  if (APP_ENV === "development" && isLocalHost(host)) {
    return NextResponse.next();
  }

  /**
   * Vercel preview/demo deployments live on a single `*.vercel.app` host with
   * no wildcard subdomains of their own, so realm routing has nothing to key
   * off — every request would otherwise land on the tenant dashboard. Bypass
   * it here too, same as localhost, so a design review can reach /, /admin
   * and /dashboard directly by path. This stops applying automatically once
   * a real custom domain is attached to the project.
   */
  if (isVercelPreviewHost(host)) {
    return NextResponse.next();
  }

  const subdomain = host.split(".")[0];

  // Platform admin host.
  if (subdomain === ADMIN_SUBDOMAIN) {
    if (isUnder(pathname, TENANT_ROOT)) {
      return redirect(request, ADMIN_ROOT);
    }
    if (pathname === "/") {
      return redirect(request, ADMIN_ROOT);
    }
    return NextResponse.next();
  }

  // Public marketing host.
  if (PUBLIC_SUBDOMAINS.includes(subdomain) || !host.includes(".")) {
    if (isUnder(pathname, ADMIN_ROOT) || isUnder(pathname, TENANT_ROOT)) {
      return redirect(request, PUBLIC_LOGIN);
    }
    return NextResponse.next();
  }

  // Tenant host.
  if (isUnder(pathname, ADMIN_ROOT)) {
    return redirect(request, TENANT_ROOT);
  }
  if (pathname === "/") {
    return redirect(request, TENANT_ROOT);
  }
  return NextResponse.next();
}

function isLocalHost(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]";
}

function isVercelPreviewHost(host: string): boolean {
  return host.endsWith(".vercel.app");
}

function isUnder(pathname: string, root: string): boolean {
  return pathname === root || pathname.startsWith(`${root}/`);
}

function redirect(request: NextRequest, pathname: string) {
  return NextResponse.redirect(new URL(pathname, request.url));
}

export const config = {
  /**
   * `/api/*` and `/socket.io/*` are excluded: both are proxied to the
   * backend by rewrites in next.config.ts and must reach it with the host,
   * cookies and headers the API authenticates on, untouched.
   */
  matcher: ["/((?!api|socket.io|_next/static|_next/image|favicon.ico).*)"],
};
