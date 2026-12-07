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
  if (!isSitemapSegment(name)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const entries = await buildSitemapSegment(name);
  if (!entries.length) {
    // Prefer 404 over an empty urlset so GSC does not keep an erroring child sitemap.
    return new NextResponse("Not Found", { status: 404 });
  }
  const xml = serializeUrlSet(entries);
  return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
}
