import { NextResponse } from "next/server";
import {
  buildSitemapSegment,
  isSitemapSegment,
} from "@/lib/sitemap-build";
import {
  SITEMAP_XML_HEADERS,
  serializeUrlSet,
} from "@/lib/sitemap-xml";

export const revalidate = 3600;

type Params = { params: Promise<{ name: string }> };

/** Child sitemaps: /sitemaps/pages.xml | catalog.xml | activities.xml | guides.xml */
export async function GET(_req: Request, { params }: Params) {
  const { name: raw } = await params;
  const name = raw.replace(/\.xml$/i, "");
  // Retired empty child (was briefly stubbed); Gone so GSC stops treating it as a feed.
  if (name === "services") {
    return new NextResponse(null, { status: 410 });
  }
  if (!isSitemapSegment(name)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const entries = await buildSitemapSegment(name);
  const xml = serializeUrlSet(entries);
  return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
}
