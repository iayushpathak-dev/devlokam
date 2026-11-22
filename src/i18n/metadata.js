import { LOCALE_CODES, DEFAULT_LOCALE } from "./config";
import { getLang } from "@/lib/content";

// canonical + hreflang links for a locale-free path like "/about".
export async function pageAlternates(path) {
  const lang = await getLang();
  const suffix = path === "/" ? "" : path;
  const languages = Object.fromEntries(LOCALE_CODES.map((l) => [l, `/${l}${suffix}`]));
  languages["x-default"] = `/${DEFAULT_LOCALE}${suffix}`;
  return { canonical: `/${lang}${suffix}`, languages };
}
