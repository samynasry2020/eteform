import { NextResponse } from "next/server";
import { absoluteUrl } from "@/lib/site";
import {
  SITEMAP_SEGMENTS,
  buildSitemapSegment,
  sitemapSegmentLastmod,
} from "@/lib/sitemap-build";
import {
  SITEMAP_XML_HEADERS,
  serializeSitemapIndex,
} from "@/lib/sitemap-xml";

export const revalidate = 3600;

/** Sitemap index — Google discovers child sitemaps from here. */
export async function GET() {
  const children = (
    await Promise.all(
      SITEMAP_SEGMENTS.map(async (segment) => {
        const entries = await buildSitemapSegment(segment);
        // Omit empty segments (e.g. activities when templates are sitemap-excluded).
        // An empty <urlset> triggers GSC sitemap errors and wastes crawl discovery.
        if (!entries.length) return null;
        return {
          loc: absoluteUrl(`/sitemaps/${segment}.xml`),
          lastmod: sitemapSegmentLastmod(entries),
        };
      }),
    )
  ).filter((child): child is NonNullable<typeof child> => child != null);

  const xml = serializeSitemapIndex(children);
  return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
}
