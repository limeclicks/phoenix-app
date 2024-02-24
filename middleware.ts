import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;
  const searchPattern = /^\/search\/(\d+)$/;
  const blogPattern = /^\/blog\/(.*)$/;

  if (searchPattern.test(pathname)) {
    url.pathname = "/search"; 
    return NextResponse.redirect(url, 301); 
  }

  const match = pathname.match(blogPattern);
  if (match) {
    const blogPath = match[1]; 
    const newUrl = `https://blog.audiosocket.com/${blogPath}`;
    return NextResponse.redirect(newUrl, 301); 
  }

  return NextResponse.next();
}
