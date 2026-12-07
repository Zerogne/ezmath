/**
 * Canonical public origin for metadata, sitemap, robots and auth redirects. Defaults to the main production
 * address; set NEXT_PUBLIC_SITE_URL when a custom domain goes live.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ezmath-rho.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "EzMath";
export const SITE_DESCRIPTION = "ЭЕШ болон SAT-ын математикийн шалгалтад өмнөх оны хувилбар, mock сорил, хичээл, ахицын тайлангаар бэлдэх онлайн платформ.";

/**
 * Origin that auth redirects (OAuth callback, post-login) must use. In a Vercel production deployment this is
 * always the canonical SITE_URL, so a visit on a *.vercel.app alias or deployment URL never sends Google/Supabase
 * back to that alias. Previews and local dev keep the origin the request came in on.
 */
export function authOrigin(request: Request) {
  if (process.env.VERCEL_ENV === "production") return SITE_URL;
  const url = new URL(request.url);
  const host = request.headers.get("x-forwarded-host");
  const proto = request.headers.get("x-forwarded-proto");
  return host ? `${proto ?? url.protocol.replace(":", "")}://${host}` : url.origin;
}
