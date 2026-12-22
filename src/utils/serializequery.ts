/**
 * Serializes query params the way the API's OpenAPI specs declare them (style=form, explode=true):
 * object properties become top-level params (`{ pageable: { page: 0 } }` -> `page=0`) and
 * arrays repeat the key (`{ sort: ["a", "b"] }` -> `sort=a&sort=b`).
 */
export function serializeQuery(params: Record<string, any>): string {
  const search = new URLSearchParams();

  const append = (key: string, value: any) => {
    if (value === undefined || value === null) return;
    if (value instanceof Date) search.append(key, value.toISOString());
    else if (Array.isArray(value)) value.forEach((item) => append(key, item));
    else if (typeof value === "object") Object.keys(value).forEach((name) => append(name, value[name]));
    else search.append(key, String(value));
  };

  Object.keys(params).forEach((key) => append(key, params[key]));
  return search.toString();
}
