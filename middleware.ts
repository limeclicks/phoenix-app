import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;

  // Combine all patterns and redirection logic into a single block
  const searchPattern = /^\/search\/(\d+)$/;
  const blogPattern = /^\/blog\/(.*)$/;
  const playlistSharePattern = /^\/music\/share-playlist\/([a-zA-Z0-9]+)$/;
  const contentCreationAppsPattern = /^\/content-creation\/(.*)\/feed$/;
  const updatesFeedPattern = /^\/audiosocket-updates\/(.*)\/feed$/;
  const communityFeedPattern = /^\/audiosocket-community\/(.*)\/feed$/;
  const filmmakingPattern = /^\/filmmaking\/(.*)$/;
  const musicLicensingPattern = /^\/music-licensing-copyright\/(.*)$/;

  // Check and handle each pattern sequentially
  if (searchPattern.test(pathname)) {
    url.pathname = "/search";
    return NextResponse.redirect(url, 301);
  } else if (blogPattern.test(pathname)) {
    const blogPath = pathname.match(blogPattern)?.[1];
    if (blogPath) {
      return NextResponse.redirect(
        `https://blog.audiosocket.com/${blogPath}`,
        301
      );
    }
  } else if (playlistSharePattern.test(pathname)) {
    url.pathname = "/playlists/list/all";
    return NextResponse.redirect(url, 301);
  } else if (
    contentCreationAppsPattern.test(pathname) ||
    updatesFeedPattern.test(pathname) ||
    communityFeedPattern.test(pathname) ||
    filmmakingPattern.test(pathname) ||
    musicLicensingPattern.test(pathname)
  ) {
    let newUrl = pathname.replace("/feed/", "/");
    // For content creation apps, extract the specific path
    if (contentCreationAppsPattern.test(pathname)) {
      const contentPath = pathname.match(contentCreationAppsPattern)?.[1];
      if (contentPath) {
        newUrl = `/content-creation/${contentPath}`;
      }
    }
    return NextResponse.redirect(`https://blog.audiosocket.com${newUrl}`, 301);
  }

  return NextResponse.next();
}
