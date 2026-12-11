// Prefer the configured canonical origin, then deployment hosts; never guess one in production.
const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined);

export function getSiteUrl() {
  // Localhost is useful for development metadata, but must never become a production canonical URL.
  const siteUrl =
    configuredSiteUrl ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : undefined);

  if (!siteUrl) {
    return undefined;
  }

  const url = new URL(siteUrl);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.");
  }

  return new URL(url.origin);
}
