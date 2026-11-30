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

/** Child sitemaps: /sitemaps/pages.xml | catalog.xml | activities.xml | guides.xml
 *  Legacy `/sitemaps/services.xml` is not a real segment (UK services live in pages.xml).
 *  Return an empty urlset so old GSC submissions stop 404-ing. */
export async function GET(_req: Request, { params }: Params) {
  const { name: raw } = await params;
  const name = raw.replace(/\.xml$/i, "");
  if (name === "services") {
    const xml = serializeUrlSet([]);
    return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
  }
  if (!isSitemapSegment(name)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const entries = await buildSitemapSegment(name);
  const xml = serializeUrlSet(entries);
  return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
}
