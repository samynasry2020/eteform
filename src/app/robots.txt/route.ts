import { NextResponse } from "next/server";
import { absoluteUrl } from "@/lib/site";
import { buildRobotsTxt } from "@/lib/robots-policy";
import { shouldIncludeActivityTemplatesInSitemap } from "@/lib/sitemap-seo-policy";

export const dynamic = "force-static";
export const revalidate = 3600;

/**
 * Serve /robots.txt as plain text with Bing-friendly headers.
 * (Avoids MetadataRoute quirks + Host: + Set-Cookie from middleware.)
 */
export function GET() {
  const childSitemaps = [
    absoluteUrl("/sitemaps/pages.xml"),
    absoluteUrl("/sitemaps/catalog.xml"),
    ...(shouldIncludeActivityTemplatesInSitemap()
      ? [absoluteUrl("/sitemaps/activities.xml")]
      : []),
    absoluteUrl("/sitemaps/guides.xml"),
  ];
  const body = buildRobotsTxt(absoluteUrl("/sitemap.xml"), childSitemaps);
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
