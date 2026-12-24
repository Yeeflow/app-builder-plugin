import {
  contentDigest
} from "./chunk-DPIXWNGD.js";
import {
  ProtocolError,
  assertJson,
  exact,
  requireValue,
  sha256
} from "./chunk-XFH4Z5FT.js";

// dist/contracts/fixed-resources.js
function assertResourceReleaseIdentity(value) {
  const lock = exact(value, ["formatVersion", "resourceVersion", "packageSha256", "manifestSha256", "sourceRevision", "sdkVersion", "protocolVersion"], [], "release");
  requireValue(lock.formatVersion === "1.0" && lock.sdkVersion === "0.1.0" && lock.protocolVersion === "1.0" && typeof lock.resourceVersion === "string" && /^(?:uat|production)-[a-f0-9]{64}$/.test(lock.resourceVersion) && typeof lock.sourceRevision === "string" && /^[a-f0-9]{40}$/.test(lock.sourceRevision), "InvalidResourceReleaseLock", "release");
  sha256(lock.packageSha256);
  sha256(lock.manifestSha256);
}
var verifiedText = /* @__PURE__ */ new Map();
var maxUnits = 8 * 1024 * 1024;
var retainedUnits = 0;
function verifyContent(content, hash, path) {
  if (verifiedText.get(hash) === content)
    return;
  requireValue(contentDigest(content) === hash, "ResourceHashMismatch", path);
  if (content.length > maxUnits || verifiedText.has(hash))
    return;
  if (verifiedText.size >= 4096 || retainedUnits + content.length > maxUnits) {
    verifiedText.clear();
    retainedUnits = 0;
  }
  verifiedText.set(hash, content);
  retainedUnits += content.length;
}
function validateResourceContents(resources) {
  requireValue(Array.isArray(resources), "InvalidArray", "resources");
  const paths = /* @__PURE__ */ new Set();
  for (const resource of resources) {
    exact(resource, ["relativePath", "content", "contentHash", "kind"], [], "resources");
    requireValue(typeof resource.content === "string", "InvalidResource", "content");
    sha256(resource.contentHash);
    requireValue(typeof resource.relativePath === "string" && /^[a-z][a-z-]*\/.+/.test(resource.relativePath) && !resource.relativePath.split("/").some((p) => ["", ".", ".."].includes(p)) && !resource.relativePath.includes("\\") && !resource.relativePath.startsWith("resources/"), "InvalidResourcePath", "relativePath");
    requireValue(["Schema", "Sample", "Skill", "BestPractice", "Prompt", "Default", "Sdk", "Timezone"].includes(resource.kind), "InvalidResourceKind", "kind");
    requireValue(!paths.has(resource.relativePath), "DuplicateFixedResource", resource.relativePath);
    paths.add(resource.relativePath);
    verifyContent(resource.content, resource.contentHash, resource.relativePath);
  }
}
function requireFixedResource(resources, path, kind) {
  return requireFixedResources(resources, [[path, kind]]).get(path);
}
function requireFixedResources(resources, required) {
  validateResourceContents(resources);
  const selected = /* @__PURE__ */ new Map();
  for (const [path, kind] of required) {
    const resource = resources.find((r) => r.relativePath === path);
    requireValue(resource, "MissingFixedResource", path);
    requireValue(resource.kind === kind, "FixedResourceKindMismatch", path);
    selected.set(path, resource);
  }
  return selected;
}

// dist/contracts/json-pointer.js
var isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var own = (value, key) => Object.hasOwn(value, key) ? value[key] : void 0;
function readJsonPointer(root, pointer) {
  requireValue(pointer.startsWith("/") && !/~(?![01])/.test(pointer), "InvalidJsonPointer", pointer);
  let value = root;
  for (const token of pointer.slice(1).split("/")) {
    const key = token.replace(/~1/g, "/").replace(/~0/g, "~");
    if (isObject(value))
      value = own(value, key);
    else if (Array.isArray(value) && /^(0|[1-9]\d*)$/.test(key))
      value = value[Number(key)];
    else
      return void 0;
  }
  return value;
}
function resolveJsonProperty(definition, pointer, label = "JSON property", errorCode = "InvalidJsonPointer") {
  assertJson(definition);
  const fail = (message) => {
    throw new ProtocolError(errorCode, message);
  };
  if (!pointer.startsWith("/") || pointer.slice(1).split("/").some((segment) => !segment))
    fail(`'${pointer}' is not a valid non-root JSON Pointer. (Parameter 'pointer')`);
  if (/~(?![01])/.test(pointer))
    fail("Invalid JSON Pointer escape.");
  const root = structuredClone(definition);
  const segments = pointer.slice(1).split("/").map((segment) => segment.replace(/~1/g, "/").replace(/~0/g, "~"));
  const ancestors = [];
  let current = root;
  for (let index = 0; index < segments.length; index++) {
    if (isObject(current))
      ancestors.push(current);
    if (index === segments.length - 1)
      break;
    const key = segments[index];
    if (isObject(current)) {
      if (own(current, key) == null)
        Object.defineProperty(current, key, { value: {}, enumerable: true, writable: true, configurable: true });
      current = own(current, key);
    } else if (Array.isArray(current) && /^\s*[+-]?\d+\s*$/.test(key)) {
      const position = Number(key);
      if (position < 0 || position > 2147483647 || position >= current.length)
        fail(`The ${label} parent path does not exist.`);
      current = current[position];
    } else
      fail(`The ${label} parent path does not exist.`);
  }
  if (!isObject(current))
    return fail(`A ${label} must be an object property.`);
  const property = segments.at(-1);
  return { root, parent: current, property, ancestors, current: own(current, property) ?? [] };
}

export {
  assertResourceReleaseIdentity,
  validateResourceContents,
  requireFixedResource,
  requireFixedResources,
  readJsonPointer,
  resolveJsonProperty
};
