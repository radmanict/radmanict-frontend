import { NextRequest, NextResponse } from "next/server";

const LOCALES = new Set(["fa", "en"]);

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const segments = url.pathname.split("/");
  const locale = segments[1];

  if (!LOCALES.has(locale)) return NextResponse.next();

  const cleanPath = "/" + segments.slice(2).join("/");
  url.pathname = cleanPath === "/" ? "/" : cleanPath;
  request.cookies.set("radman-locale", locale);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-radman-locale", locale);
  const response = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  response.cookies.set("radman-locale", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: true,
  });
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|fonts|brand|images).*)"],
};
