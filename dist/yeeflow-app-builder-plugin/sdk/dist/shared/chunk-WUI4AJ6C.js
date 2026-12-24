import {
  ProtocolError,
  assertJson,
  requireValue,
  sha256
} from "./chunk-XFH4Z5FT.js";

// dist/contracts/product-profile.js
var product = Object.freeze({
  id: "yeeflow",
  connector: "yeeflow_mcp",
  plugins: Object.freeze({ codex: "yeeflow-app-builder", claude: "yeeflow", workbuddy: "yeeflow-business-expert" }),
  endpoints: Object.freeze({ uat: "disabled:test-endpoint", production: "https://api.yeeflow.com/v1/mcp" })
});

// dist/contracts/native-host.js
var isNativeHost = (host) => host === "codex" || host === "claude" || host === "workbuddy";
function matchesMcpEndpoint(connection) {
  const { environment, endpoint } = connection;
  return (environment === "uat" || environment === "production") && typeof endpoint === "string" && endpoint.startsWith("https://") && endpoint === product.endpoints[environment];
}

// dist/contracts/agent-secret-boundary.js
function assertAkAgentSecretFree(value, path = "$") {
  assertJson(value);
  if (typeof value === "string") {
    requireValue(!/(?:Bearer\s+[A-Za-z0-9._~-]+|-----BEGIN [A-Z ]*PRIVATE KEY-----|\bsk-[A-Za-z0-9_-]{12,}|https?:\/\/[^\s/]+:[^\s/]+@)/i.test(value), "AkAgentSecretRejected", path);
    if (/^\s*[\[{]/.test(value)) {
      let parsed;
      try {
        parsed = JSON.parse(value);
      } catch {
        return;
      }
      assertAkAgentSecretFree(parsed, path + "/json");
    }
  } else if (Array.isArray(value))
    value.forEach((v, i) => assertAkAgentSecretFree(v, path + "/" + i));
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) {
      const normalized = k.replace(/[^a-z0-9]/gi, "").toLowerCase();
      requireValue(!/(secret|password|passwd|token|apikey|privatekey)$/.test(normalized) && !["authorization", "credential", "credentials"].includes(normalized), "AkAgentSecretRejected", path);
      assertAkAgentSecretFree(v, path + "/" + k);
    }
}

// dist/contracts/app.js
var APP_SCHEMA_PATHS = {
  Info: "schemas/app/app-info/schema.json",
  Appearance: "schemas/app/appearance/schema.json",
  Menus: "schemas/app/menus/schema.json",
  Theme: "schemas/app/styles/schema.json",
  Group: "schemas/app/user-groups/schema.json",
  Metadata: "schemas/app/metadata/schema.json",
  Tag: "schemas/app/tags/schema.json"
};
function appResourceWriteItems(prepared) {
  requireValue(Array.isArray(prepared.definition), "WrongAppCodecCategory", "definition");
  const indexes = new Set(prepared.changedPaths.map((path) => /^\/(\d+)(?:\/|$)/.exec(path)?.[1]));
  requireValue(!indexes.has(void 0), "InvalidAppResourceChangePath", "changedPaths");
  return prepared.definition.filter((_record, index) => indexes.has(String(index)));
}

// dist/contracts/dashboard-page.js
var dashboardStepTypes = Object.freeze([
  "setvar",
  "setdatalist",
  "querydata",
  "listitem",
  "openform",
  "opendashboard",
  "wf",
  "print",
  "http",
  "script",
  "confirm",
  "redirect",
  "closeW",
  "otheraction",
  "ai",
  "barcode",
  "nfc",
  "invokeservice"
]);
var dashboardCollectionStepTypes = Object.freeze(["deleteitem", "edititem", "viewitem", "updatefields", "triggerlistwf"]);
var dashboardActionSteps = Object.freeze([...dashboardStepTypes, ...dashboardCollectionStepTypes]);
var dashboardControlTypes = Object.freeze([
  "action_button",
  "ak-tabs-tab",
  "aktabs",
  "alert",
  "applicantInfo",
  "apply-button",
  "autonumber",
  "bar-chart",
  "barcode",
  "calculated",
  "calculated-column",
  "check-filter",
  "check-range",
  "checkbox",
  "codein",
  "collection",
  "colorblock-chart",
  "comments",
  "container",
  "cost-center-picker",
  "currency",
  "dashboard-chart",
  "data-list",
  "date-filter",
  "datepicker",
  "daterange",
  "document-embed",
  "document-library",
  "dropbar",
  "dynamic-field",
  "dynamic-file",
  "dynamic-image",
  "dynamic-user",
  "embed",
  "file-upload",
  "flex_grid",
  "funnel-chart",
  "gallery",
  "gantt",
  "gap",
  "heading",
  "hierarchy-filter",
  "hyperlink",
  "icon",
  "icon-upload",
  "icon_list",
  "identity-picker",
  "input",
  "input_number",
  "kanban",
  "line",
  "line-chart",
  "list",
  "list-qrcode",
  "location-picker",
  "lookup",
  "lookup-list",
  "metadata",
  "mutiple-metadata",
  "organization-picker",
  "percent",
  "picture",
  "pie-chart",
  "pivot-table",
  "print",
  "progress",
  "progress-circle",
  "radio",
  "radio-filter",
  "range-filter",
  "rate",
  "relative-period",
  "remove-filters",
  "richtext",
  "search-filter",
  "section",
  "section-column",
  "select-filter",
  "signer",
  "sorting-filters",
  "steps-bar",
  "submit-button",
  "summary",
  "switch",
  "table-v2",
  "tag",
  "text-editor",
  "textarea",
  "time",
  "timeline-h",
  "timeline-v",
  "timer",
  "toggle",
  "wflog",
  "workflowControlPanel",
  "workflowHistory"
]);
function hasDashboardSourceExtension(extension) {
  if (typeof extension === "string") {
    try {
      extension = JSON.parse(extension);
    } catch {
      return false;
    }
  }
  return extension !== null && typeof extension === "object" && !Array.isArray(extension) && Object.hasOwn(extension, "src") && extension.src === true;
}

// dist/contracts/document-library.js
var DOCUMENT_BUILTIN_NAMES = [
  "Title",
  "ParentID",
  "Type",
  "FileSize",
  "Extension",
  "UniqueName",
  "FileInfo",
  "ListDataID",
  "CreatedBy",
  "ModifiedBy",
  "Created",
  "Modified"
];
var DOCUMENT_SAMPLE_PATH = "samples/datalist/listinfo/library-list-system-fields.json";
var DOCUMENT_LAYOUT_CARRIER_PATH = "defaults/datalist/document/layout-carrier.json";
var DOCUMENT_ROOT_MCP_CONTRACT_HASH = "e8c4a89d54246e1a33d39105423445bed3357dab221a165664a5dccd9915bb39";
var DOCUMENT_MCP_CONTRACT_HASHES = Object.freeze({
  appbuilder_list_write: DOCUMENT_ROOT_MCP_CONTRACT_HASH,
  appbuilder_list_fields_write: sha256("sha256:06cf00fb4e11ceb9139c92e93edd1186acc1bfb94f5ab9f16a7eef3d1c866a3f".slice("sha256:".length)),
  appbuilder_list_object_write: sha256("sha256:575350e0faa88f2d760955008b4591d399371cfa31232421898a3e142b23a058".slice("sha256:".length))
});

// dist/contracts/layout.js
function nativeLayoutTypes(listType) {
  if (listType === 128)
    return [0];
  return listType === 1 || listType === 64 ? [0, 999, 100, 104, 998, 105, 102] : listType === 32 ? [0, 999, 100, 998, 105, 102] : listType === 16 ? [0, 999, 100, 998, 105] : [0, 999, 100, 105];
}
var NATIVE_LAYOUT_SOURCES = {
  0: { sample: "list-view", schema: "list" },
  999: { sample: "gallery", schema: "gallery" },
  104: { sample: "kanban", schema: "kanban" },
  100: { sample: "calendar", schema: "calendar" },
  102: { sample: "timeline", schema: "timeline" },
  998: { sample: "news", schema: "news" },
  105: { sample: "gantt", schema: "gantt" }
};
function nativeLayoutResources(type) {
  const source = NATIVE_LAYOUT_SOURCES[type];
  if (!source)
    throw new ProtocolError("UnsupportedLayoutType", String(type));
  return { sample: `samples/datalist/layout/${source.sample}.json`, schema: `schemas/datalist/layout/${source.schema}/schema.json` };
}

// dist/contracts/tool-transport.js
import { existsSync } from "node:fs";
var codexApp = existsSync(new URL("../../../.app.json", import.meta.url));

// dist/contracts/tool-names.js
var registeredAppPrefix = `mcp__codex_apps__${product.id}_`;
var directPrefix = `mcp__${product.connector}__`;
var toolPrefix = codexApp ? registeredAppPrefix : directPrefix;
function registeredTool(name) {
  return `${toolPrefix}${name}`;
}
function logicalTool(name) {
  const appPrefix = `mcp__codex_apps__${product.connector}_`;
  if (name.startsWith(appPrefix))
    return name.slice(appPrefix.length);
  if (name.startsWith(registeredAppPrefix))
    return name.slice(registeredAppPrefix.length);
  return name.startsWith(directPrefix) ? name.slice(directPrefix.length) : name;
}
function pinnedTool(name) {
  return `mcp__yeeflow_mcp__${name}`;
}

export {
  product,
  isNativeHost,
  matchesMcpEndpoint,
  assertAkAgentSecretFree,
  APP_SCHEMA_PATHS,
  appResourceWriteItems,
  dashboardStepTypes,
  dashboardCollectionStepTypes,
  dashboardActionSteps,
  dashboardControlTypes,
  hasDashboardSourceExtension,
  DOCUMENT_BUILTIN_NAMES,
  DOCUMENT_SAMPLE_PATH,
  DOCUMENT_LAYOUT_CARRIER_PATH,
  DOCUMENT_ROOT_MCP_CONTRACT_HASH,
  DOCUMENT_MCP_CONTRACT_HASHES,
  nativeLayoutTypes,
  NATIVE_LAYOUT_SOURCES,
  nativeLayoutResources,
  toolPrefix,
  registeredTool,
  logicalTool,
  pinnedTool
};
