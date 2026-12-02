import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Enforce HTTPS in production behind a TLS-terminating proxy/CDN,
 * while leaving localhost and LAN preview untouched.
 */
export function proxy(request: NextRequest) {
  const proto = request.headers.get("x-forwarded-proto");
  const host = request.headers.get("host") ?? "";

  const isLocal =
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("0.0.0.0") ||
    host.startsWith("[::1]") ||
    host.startsWith("192.168.") ||
    host.startsWith("10.");

  if (!isLocal && proto === "http") {
    const httpsUrl = request.nextUrl.clone();
    httpsUrl.protocol = "https:";
    return NextResponse.redirect(httpsUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images/|resume/|favicon.ico).*)",
  ],
};
