import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/" && request.method === "POST") {
    return NextResponse.rewrite(new URL("/api/webhook/send_article", request.url));
  }

  const { pathname, searchParams } = request.nextUrl;
  if (pathname === "/paged" || pathname.startsWith("/paged/")) {
    return new NextResponse(null, { status: 404 });
  }
  if ((request.method === "GET" || request.method === "HEAD") &&
      ["/products", "/news", "/blog"].includes(pathname) && searchParams.has("page")) {
    const target = request.nextUrl.clone();
    target.pathname = "/paged" + pathname;
    return NextResponse.rewrite(target);
  }

  if (request.nextUrl.pathname.startsWith("/admin")) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-pathname", request.nextUrl.pathname);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  return NextResponse.next();
}

export const config = { matcher: ["/", "/admin/:path*", "/products", "/news", "/blog", "/paged/:path*"] };
