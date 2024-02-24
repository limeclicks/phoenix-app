import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;
  const searchPattern = /^\/search\/(\d+)$/;

  if (searchPattern.test(pathname)) {
    url.pathname = "/search"; 
    return NextResponse.redirect(url, 301); 
  }

  return NextResponse.next();
}
