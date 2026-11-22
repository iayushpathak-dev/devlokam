import { NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_CODES, LOCALE_COOKIE, hasLocale } from "@/i18n/config";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

const DASHBOARD = "/dashboard";
const LOGIN = "/dashboard/login";

// Pick a locale: saved cookie > browser Accept-Language > default.
function getLocale(request) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;

  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of preferred) {
    if (hasLocale(tag)) return tag;
    const base = tag.split("-")[0];
    if (hasLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}

// Everything under /dashboard needs a valid session, except the login page.
async function guardDashboard(request) {
  const { pathname } = request.nextUrl;
  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname === LOGIN) {
    if (session) return NextResponse.redirect(new URL(DASHBOARD, request.url));
    return NextResponse.next();
  }
  if (!session) {
    const url = new URL(LOGIN, request.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname === DASHBOARD || pathname.startsWith(`${DASHBOARD}/`)) return guardDashboard(request);

  const first = pathname.split("/")[1];
  if (LOCALE_CODES.includes(first)) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (images, favicon…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
