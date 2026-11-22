import Link from "@/components/ui/Link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  ghost: "hover:bg-accent/30 hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
  saffron: "gradient-saffron text-primary-foreground hover:opacity-95 shadow-glow",
  gold: "gradient-gold text-maroon font-semibold hover:opacity-95 shadow-gold",
};

const SIZES = {
  default: "h-10 px-4 py-2",
  sm: "h-9 rounded-md px-3",
  lg: "h-11 rounded-md px-8",
  icon: "h-9 w-9 sm:h-10 sm:w-10",
};

export function buttonClasses({ variant = "default", size = "default", className } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

// Renders a <Link> when href is given, otherwise a <button>.
export default function Button({ href, variant, size, className, ...props }) {
  const classes = buttonClasses({ variant, size, className });
  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) return <a href={href} className={classes} {...props} />;
    return <Link href={href} className={classes} {...props} />;
  }
  return <button className={classes} {...props} />;
}
