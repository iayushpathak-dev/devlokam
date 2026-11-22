// Deep-merge a locale override onto the English base content.
//
// - Objects merge key by key.
// - Arrays of objects that have an "id" or "slug" merge item by item on that
//   key (so a translation file can list only the temples it translates).
// - Other arrays of objects/arrays merge by position (so link "href"s inside
//   rich-text paragraphs survive when only "text" is translated).
// - Arrays of only strings/numbers are replaced by the override.
// - Empty strings / null in the override are ignored (keep English).
const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

const isPrimitive = (v) => v === null || typeof v !== "object";

function mergeArray(base, override) {
  if (!override.length) return base;
  if (base.every(isPrimitive)) return override;
  const key = base.every(isObj) && ["id", "slug"].find((k) => base.every((item) => k in item));
  if (key) {
    const byKey = new Map(override.filter(isObj).map((o) => [o[key], o]));
    return base.map((item) => (byKey.has(item[key]) ? deepMerge(item, byKey.get(item[key])) : item));
  }
  return base.map((item, i) => (i < override.length ? deepMerge(item, override[i]) : item));
}

export function deepMerge(base, override) {
  if (override === undefined || override === null || override === "") return base;
  if (Array.isArray(base) && Array.isArray(override)) return mergeArray(base, override);
  if (isObj(base) && isObj(override)) {
    const out = { ...base };
    for (const [k, v] of Object.entries(override)) out[k] = k in base ? deepMerge(base[k], v) : v;
    return out;
  }
  return override;
}

// format("Hello {name}", { name: "Ram" }) -> "Hello Ram"
export function format(template, vars = {}) {
  return String(template ?? "").replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
