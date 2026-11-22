// Locale helpers safe to use on server, client and in proxy.js.
// The language list itself lives in src/content/locales.json.
import localesConfig from "@/content/locales.json";

export const LOCALES = localesConfig.locales;
export const LOCALE_CODES = LOCALES.map((l) => l.code);
export const DEFAULT_LOCALE = localesConfig.defaultLocale;
export const LOCALE_COOKIE = localesConfig.cookieName;

export const hasLocale = (code) => LOCALE_CODES.includes(code);
export const getLocaleInfo = (code) => LOCALES.find((l) => l.code === code) ?? LOCALES[0];

const EXTERNAL = /^(https?:|mailto:|tel:|#)/;

// "/search?q=x" -> "/hi/search?q=x". External links and links that already
// carry a locale are returned unchanged. "/#popular" -> "/hi#popular".
export function localizeHref(href, lang) {
  if (!href || EXTERNAL.test(href) || !href.startsWith("/")) return href;
  const first = href.split(/[/?#]/)[1];
  if (hasLocale(first)) return href;
  if (href === "/") return `/${lang}`;
  if (href.startsWith("/#") || href.startsWith("/?")) return `/${lang}${href.slice(1)}`;
  return `/${lang}${href}`;
}

// Replace the locale segment of the current path: "/hi/about" -> "/ta/about".
export function switchLocalePath(pathname, nextLang) {
  const parts = pathname.split("/");
  if (hasLocale(parts[1])) parts[1] = nextLang;
  else parts.splice(1, 0, nextLang);
  return parts.join("/") || `/${nextLang}`;
}
