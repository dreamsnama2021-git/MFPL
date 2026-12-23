import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LEGACY_CATEGORY_REDIRECTS: Record<string, string> = {
  "hair-care": "/products/hair-care",
  "skin-care": "/products/skin-care",
};

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/products") {
    return NextResponse.next();
  }

  const category = request.nextUrl.searchParams.get("category");
  if (!category) {
    return NextResponse.next();
  }

  const destination = LEGACY_CATEGORY_REDIRECTS[category];
  if (!destination) {
    return NextResponse.next();
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = destination;
  redirectUrl.searchParams.delete("category");

  return NextResponse.redirect(redirectUrl, 308);
}

export const config = {
  matcher: "/products",
};
