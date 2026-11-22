"use client";

import NextLink from "next/link";
import { useParams } from "next/navigation";
import { DEFAULT_LOCALE, localizeHref } from "@/i18n/config";

// Drop-in replacement for next/link: hrefs from JSON stay locale-free
// ("/search") and get the current locale prefix here ("/hi/search").
// Always import Link from "@/components/ui/Link", never from "next/link".
export default function Link({ href, ...props }) {
  const params = useParams();
  const lang = params?.lang ?? DEFAULT_LOCALE;
  return <NextLink href={localizeHref(href, lang)} {...props} />;
}
