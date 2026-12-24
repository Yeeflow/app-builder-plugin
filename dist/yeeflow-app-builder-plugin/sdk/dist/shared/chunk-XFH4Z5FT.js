var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// dist/contracts/values.js
var PROTOCOL_VERSION = "1.0";
var SDK_VERSION = "0.1.0";
var ProtocolError = class extends Error {
  code;
  path;
  constructor(code, path) {
    super(`${code}: ${path}`);
    this.code = code;
    this.path = path;
  }
};
function requireValue(condition, code, path) {
  if (!condition)
    throw new ProtocolError(code, path);
}
function int64(value, path = "id") {
  requireValue(typeof value === "string" && /^[1-9]\d*$/.test(value), "InvalidInt64", path);
  requireValue(value.length <= 19 && BigInt(value) <= 9223372036854775807n, "InvalidInt64", path);
  return value;
}
function sha256(value, path = "hash") {
  requireValue(typeof value === "string" && /^[a-f0-9]{64}$/.test(value), "InvalidHash", path);
  return value;
}
function objectPlanId(value) {
  requireValue(typeof value === "string" && /^(?:plan-[a-z0-9_-]{1,64}-[1-9][0-9]*|[a-f0-9]{64})$/.test(value), "InvalidObjectPlanId", "planId");
  return value;
}
function text(value, path) {
  requireValue(typeof value === "string" && value.length > 0, "InvalidString", path);
  return value;
}
function object(value, path) {
  requireValue(value !== null && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype, "InvalidObject", path);
  return value;
}
function exact(value, required, optional, path) {
  const record = object(value, path);
  for (const key of Object.keys(record))
    requireValue(required.includes(key) || optional.includes(key), "UnknownField", `${path}.${key}`);
  for (const key of required)
    requireValue(Object.hasOwn(record, key), "MissingField", `${path}.${key}`);
  return record;
}
function assertJson(value, path = "$", active = /* @__PURE__ */ new Set()) {
  if (value === null || typeof value === "string" || typeof value === "boolean")
    return;
  if (typeof value === "number") {
    requireValue(Number.isFinite(value) && (!Number.isInteger(value) || Number.isSafeInteger(value)), "UnsafeNumber", path);
    return;
  }
  requireValue(typeof value === "object" && value !== null && !active.has(value), "InvalidJson", path);
  active.add(value);
  if (Array.isArray(value))
    value.forEach((item, index) => assertJson(item, `${path}[${index}]`, active));
  else
    for (const [key, item] of Object.entries(object(value, path))) {
      requireValue(!["__proto__", "constructor", "prototype"].includes(key), "UnsafeKey", path);
      assertJson(item, `${path}.${key}`, active);
    }
  active.delete(value);
}
function canonicalJson(value) {
  assertJson(value);
  const encode = (v) => Array.isArray(v) ? `[${v.map(encode).join(",")}]` : v !== null && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${encode(v[k])}`).join(",")}}` : JSON.stringify(v);
  return encode(value);
}
function deepFreeze(value) {
  if (value !== null && typeof value === "object") {
    for (const item of Object.values(value))
      deepFreeze(item);
    Object.freeze(value);
  }
  return value;
}

export {
  __commonJS,
  __toESM,
  PROTOCOL_VERSION,
  SDK_VERSION,
  ProtocolError,
  requireValue,
  int64,
  sha256,
  objectPlanId,
  text,
  object,
  exact,
  assertJson,
  canonicalJson,
  deepFreeze
};
