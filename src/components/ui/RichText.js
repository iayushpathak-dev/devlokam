import Link from "@/components/ui/Link";

// Renders a paragraph from JSON: either a plain string or an array of
// segments like [{ "text": "..." }, { "text": "link", "href": "/x" }].
export default function RichText({ value, linkClassName = "text-maroon underline hover:text-gold" }) {
  if (typeof value === "string") return value;
  return value.map((seg, i) => {
    if (!seg.href) return <span key={i}>{seg.text}</span>;
    if (/^(https?:|mailto:|tel:)/.test(seg.href)) {
      return (
        <a key={i} href={seg.href} className={linkClassName}>
          {seg.text}
        </a>
      );
    }
    return (
      <Link key={i} href={seg.href} className={linkClassName}>
        {seg.text}
      </Link>
    );
  });
}
