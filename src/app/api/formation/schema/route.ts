import { NextRequest, NextResponse } from "next/server";

import { parseLocale } from "@/lib/locale";

import { getFormationSchema } from "@/server/services/formation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const locale = parseLocale(
      request.nextUrl.searchParams.get("language") ||
        request.headers.get("x-eteform-locale"),
    );
    const includePackageSlug =
      request.nextUrl.searchParams.get("package") ||
      request.nextUrl.searchParams.get("includePackage");
    const schema = await getFormationSchema(locale, { includePackageSlug });
    return NextResponse.json(schema);
  } catch (error) {
    console.error("formation schema", error);
    return NextResponse.json(
      {
        packages: [],
        activities: [],
        addons: [],
        paymentMethods: [],
        fees: { companiesHouse: 135 },
        currency: { code: "USD", prefix: "$" },
        error:
          error instanceof Error
            ? error.message
            : "Failed to load formation schema",
      },
      { status: 200 },
    );
  }
}
