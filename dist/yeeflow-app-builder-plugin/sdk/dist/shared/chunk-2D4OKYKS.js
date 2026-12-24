import {
  requireValue
} from "./chunk-XFH4Z5FT.js";

// dist/contracts/text.js
function isBuilderWhitespace(value) {
  return /^[\u0009-\u000d\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]*$/.test(value);
}
function trimBuilderWhitespace(value) {
  let start = 0, end = value.length;
  while (start < end && isBuilderWhitespace(value[start]))
    start++;
  while (end > start && isBuilderWhitespace(value[end - 1]))
    end--;
  return value.slice(start, end);
}

// dist/contracts/ordinal.js
function ordinalIgnoreCaseKey(text) {
  return [...text].map((value) => {
    const point = value.codePointAt(0);
    if (point >= 68976 && point <= 68997)
      return value;
    if (point === 42959 || point === 42963 || point === 42965)
      return String.fromCodePoint(point - 1);
    if (point >= 8064 && point <= 8071 || point >= 8080 && point <= 8087 || point >= 8096 && point <= 8103)
      return String.fromCodePoint(point + 8);
    if (point === 8115 || point === 8131 || point === 8179)
      return String.fromCodePoint(point + 9);
    const upper = value === "ı" || value === "ſ" ? value : value.toUpperCase();
    return upper.length === value.length ? upper : value;
  }).join("");
}

// dist/contracts/resource-scope.js
function resourcePath(path) {
  requireValue(typeof path === "string" && path.length > 0 && !path.includes("\\") && !/[\x00-\x1f\x7f:%?#]/.test(path) && path.split("/").every((part) => part && part !== "." && part !== ".."), "PathEscape", "resource");
  requireValue(!path.startsWith("resources/"), "ResourceRootPrefix", path);
  return path;
}
function normalizedScopes(scopes) {
  return scopes.map((scope) => ordinalIgnoreCaseKey(resourcePath(scope.replace(/\\/g, "/").replace(/^\/+|\/+$/g, ""))).replace(/[A-Z]/g, (character) => character.toLowerCase()));
}
function scopeAllows(path, scopes) {
  const parts = ordinalIgnoreCaseKey(path).split("/");
  const scope = parts.length === 2 ? parts[0] : parts.slice(1).join("/");
  return scopes.some((value) => {
    const allowed = ordinalIgnoreCaseKey(value);
    return scope === allowed || scope.startsWith(allowed + "/");
  });
}

export {
  isBuilderWhitespace,
  trimBuilderWhitespace,
  ordinalIgnoreCaseKey,
  resourcePath,
  normalizedScopes,
  scopeAllows
};
