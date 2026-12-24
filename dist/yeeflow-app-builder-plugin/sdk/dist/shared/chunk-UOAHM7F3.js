import {
  contentDigest
} from "./chunk-DPIXWNGD.js";
import {
  isBuilderWhitespace,
  ordinalIgnoreCaseKey,
  scopeAllows,
  trimBuilderWhitespace
} from "./chunk-2D4OKYKS.js";
import {
  parseProviderJson,
  serializeProviderJsonNode
} from "./chunk-LRE6GGZ5.js";
import {
  requireValue
} from "./chunk-XFH4Z5FT.js";

// dist/resources/provider-model.js
function visit(node, action) {
  if (node instanceof Map) {
    if (action(node) === false)
      return;
    for (const child of [...node.values()])
      visit(child, action);
  } else if (Array.isArray(node))
    for (const child of node)
      visit(child, action);
}
function object(node, path) {
  if (node === null)
    throw new Error(`Schema '${path}' is empty.`);
  if (!(node instanceof Map))
    throw new Error("The node must be of type 'JsonObject'.");
  return node;
}
function pathFrom(source, reference) {
  if (/^[a-z][a-z\d+.-]*:/i.test(reference) || reference.startsWith("/") || reference.startsWith("\\\\"))
    throw new Error(`Schema '${source}' references unsupported absolute URI '${reference}'.`);
  const parts = source.split("/").slice(0, -1);
  for (const part of reference.split("/")) {
    if (part === "..") {
      if (!parts.length || parts.at(-1) === "..")
        parts.push("..");
      else
        parts.pop();
    } else if (part !== "." && part !== "")
      parts.push(part);
  }
  const path = parts.join("/").replace(/\\/g, "/");
  if (path.split("/").some((part) => part === ".." || part === "." || part === ""))
    throw new Error(`Resource path '${path}' is invalid.`);
  return path;
}
function projectProviderSchema(sourcePath, documents) {
  const requestedPath = sourcePath;
  if (isBuilderWhitespace(sourcePath))
    throw new Error("The value cannot be an empty string or composed entirely of whitespace. (Parameter 'path')");
  sourcePath = sourcePath.replace(/\\/g, "/").replace(/^\/+/, "");
  if (sourcePath.split("/").some((part) => part === "" || part === "." || part === ".."))
    throw new Error(`Resource path '${requestedPath}' is invalid.`);
  const sources = new Map(documents.map((document) => [ordinalIgnoreCaseKey(document.relativePath), document.content]));
  const paths = /* @__PURE__ */ new Map();
  const read = (path) => {
    const content = sources.get(ordinalIgnoreCaseKey(path));
    if (content === void 0)
      throw new Error(`AI Builder resource '${path}' was not found.`);
    paths.set(ordinalIgnoreCaseKey(path), path);
    return object(parseProviderJson(content), path);
  };
  const root = read(sourcePath), bundled = /* @__PURE__ */ new Map();
  const expand = (node, source) => {
    if (node instanceof Map)
      for (const [key, value] of [...node]) {
        if (key === "$ref" && typeof value === "string" && !isBuilderWhitespace(value) && !value.startsWith("#")) {
          const index = value.indexOf("#"), path = index < 0 ? value : value.slice(0, index), fragment = index < 0 ? "" : value.slice(index);
          if (isBuilderWhitespace(path) || fragment !== "" && fragment !== "#" && !fragment.startsWith("#/"))
            throw new Error(`Schema reference '${value}' is not supported.`);
          const resolved = pathFrom(source, path), identity = ordinalIgnoreCaseKey(resolved);
          let bundleKey = bundled.get(identity);
          if (!bundleKey) {
            bundleKey = "external_" + contentDigest(resolved).slice(0, 12);
            bundled.set(identity, bundleKey);
            const external = read(resolved);
            external.delete("$schema");
            external.delete("$id");
            visit(external, (obj) => {
              const ref = obj.get("$ref");
              if (typeof ref !== "string" || isBuilderWhitespace(ref) || !ref.startsWith("#"))
                return;
              if (ref !== "#" && !ref.startsWith("#/"))
                throw new Error(`Schema reference '${ref}' uses an unsupported local anchor.`);
              obj.set("$ref", "#/$defs/" + bundleKey + (ref === "#" ? "" : ref.slice(1)));
            });
            expand(external, resolved);
            let definitions = root.get("$defs");
            if (!(definitions instanceof Map)) {
              definitions = /* @__PURE__ */ new Map();
              root.set("$defs", definitions);
            }
            definitions.set(bundleKey, external);
          }
          node.set(key, "#/$defs/" + bundleKey + (fragment.length > 1 ? fragment.slice(1) : ""));
        } else
          expand(value, source);
      }
    else if (Array.isArray(node))
      for (const child of node)
        expand(child, source);
  };
  expand(root, sourcePath);
  root.delete("$schema");
  root.delete("$id");
  visit(root, (obj) => {
    if (!obj.has("$ref"))
      return;
    for (const keyword of ["$schema", "$id", "$comment", "title", "description", "default", "examples", "deprecated", "readOnly", "writeOnly"])
      obj.delete(keyword);
    const siblings = [...obj.keys()].filter((key) => key !== "$ref");
    if (siblings.length)
      throw new Error("A response-format $ref cannot have validation siblings: " + siblings.join(", "));
    return false;
  });
  return { schemaJson: serializeProviderJsonNode(root), resourcePaths: [...paths.values()] };
}

// dist/resources/catalog.js
function catalogKind(path) {
  if (ordinalIgnoreCaseKey(path) === "PROMPTS/ACTION/HOST-CAPABILITIES.JSON")
    return "Prompt";
  const kinds = {
    schemas: "Schema",
    samples: "Sample",
    skills: "Skill",
    "best-practices": "BestPractice",
    "custom-code-compiler": "Sdk",
    defaults: "Default",
    timezone: "Timezone",
    sdk: "Sdk"
  };
  return kinds[path.split("/")[0].toLowerCase()];
}
function builderResourcePath(path) {
  requireValue(typeof path === "string" && !!path.trim(), "InvalidResourcePath", "resource");
  const normalized = path.replace(/\\/g, "/").replace(/^\/+/, "");
  requireValue(normalized.split("/").every((part) => part && part !== "." && part !== ".."), "InvalidResourcePath", path);
  return normalized;
}
function builderScopeAllows(path, scopes) {
  if (path.split("/").length < 2)
    return false;
  return scopeAllows(path, scopes.map((scope) => scope.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "")));
}

// dist/resources/search.js
var wellFormed = (value) => value.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "�");
function rankBuilderResourceDocuments(query, documents) {
  requireValue(typeof query === "string" && !isBuilderWhitespace(query), "InvalidQuery", "catalog");
  const fullQuery = ordinalIgnoreCaseKey(query), tokens = query.split(/[ \t\r\n/\-_]+/).map(trimBuilderWhitespace).filter(Boolean).map(ordinalIgnoreCaseKey);
  const result = [];
  for (const document of documents) {
    const searchable = ordinalIgnoreCaseKey(document.relativePath + "\n" + document.content);
    const matches = tokens.filter((token) => searchable.includes(token)).length;
    if (matches === 0 && !searchable.includes(fullQuery))
      continue;
    result.push({
      relativePath: document.relativePath,
      kind: document.kind,
      snippet: wellFormed(document.content.slice(0, 1e3)),
      score: matches + (ordinalIgnoreCaseKey(document.relativePath).includes(fullQuery) ? 2 : 0)
    });
  }
  return result.sort((a, b) => b.score - a.score || (a.relativePath < b.relativePath ? -1 : a.relativePath > b.relativePath ? 1 : 0));
}
function searchBuilderResourceDocuments(query, documents, maxResults = 5) {
  requireValue(Number.isInteger(maxResults) && maxResults >= -2147483648 && maxResults <= 2147483647, "InvalidSearchResultLimit", "maxResults");
  return rankBuilderResourceDocuments(query, documents).slice(0, Math.max(1, Math.min(10, maxResults)));
}

export {
  projectProviderSchema,
  catalogKind,
  builderResourcePath,
  builderScopeAllows,
  rankBuilderResourceDocuments,
  searchBuilderResourceDocuments
};
