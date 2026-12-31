import { BIZLYRO_PUBLIC_ORIGIN } from "@/lib/public-origin";

const LEGACY_MARKETING_HOSTS = new Set([
  "www.mybizpilotai.com",
  "mybizpilotai.com",
  "bizpilot-ai-mocha.vercel.app",
]);

const LEGACY_KEEP_PREFIXES = [
  "/api",
  "/app",
  "/account",
  "/billing",
  "/login",
  "/signup",
  "/embed",
  "/w",
  "/_next",
  "/robots.txt",
  "/sitemap.xml",
];

export function hostnameFromHeader(hostHeader: string | null | undefined) {
  return (hostHeader ?? "").split(",")[0]?.trim().toLowerCase().replace(/:\d+$/, "") ?? "";
}

function staysOnLegacyHost(pathname: string) {
  return LEGACY_KEEP_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/** Permanent redirect target for duplicate marketing hosts. Widget, auth, and billing paths stay put. */
export function canonicalMarketingRedirect(hostHeader: string | null | undefined, pathname: string, search = "") {
  const hostname = hostnameFromHeader(hostHeader);
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const suffix = `${path}${search}`;

  if (hostname === "www.bizlyro.com") {
    return `${BIZLYRO_PUBLIC_ORIGIN}${suffix === "/" ? "/" : suffix}`;
  }

  if (!LEGACY_MARKETING_HOSTS.has(hostname) || staysOnLegacyHost(path)) {
    return null;
  }

  return `${BIZLYRO_PUBLIC_ORIGIN}${path === "/" ? "/" : suffix}`;
}
