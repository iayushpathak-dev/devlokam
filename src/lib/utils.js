export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// Read a nested value with a dotted path, e.g. get(obj, "timings.darshan").
export function get(obj, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

// True when a value has something worth rendering.
export function hasValue(v) {
  if (v == null) return false;
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === "object") return Object.values(v).some(hasValue);
  return String(v).trim() !== "";
}

export function titleCase(s) {
  return s
    .trim()
    .split(/\s+/)
    .map((w) => (w.length <= 2 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join(" ");
}
