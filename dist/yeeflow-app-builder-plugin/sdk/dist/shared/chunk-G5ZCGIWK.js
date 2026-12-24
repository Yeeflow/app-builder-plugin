import {
  requireFixedResource,
  resolveJsonProperty,
  validateResourceContents
} from "./chunk-DNVN4P64.js";
import {
  DOCUMENT_LAYOUT_CARRIER_PATH,
  appResourceWriteItems,
  assertAkAgentSecretFree,
  hasDashboardSourceExtension,
  matchesMcpEndpoint,
  nativeLayoutTypes,
  product,
  toolPrefix
} from "./chunk-WUI4AJ6C.js";
import {
  ProtocolError,
  assertJson,
  canonicalJson,
  deepFreeze,
  exact,
  int64,
  object,
  requireValue,
  text
} from "./chunk-XFH4Z5FT.js";

// dist/adapters/native-carrier.js
function validateReflectionCarrierShape(value, raw, path, prefix = "Report") {
  const s = object(raw, "schema"), type = String(s.Type).toLowerCase();
  requireValue(value !== null && (type === "object" ? typeof value === "object" && !Array.isArray(value) : type === "array" ? Array.isArray(value) : typeof value === type), prefix + "CarrierType", path);
  if (s.Format === "Int64")
    int64(value, path);
  if (s.Format === "Int32")
    requireValue(Number.isInteger(value) && Number(value) >= -2147483648 && Number(value) <= 2147483647, prefix + "CarrierType", path);
  if (Array.isArray(value))
    value.forEach((v, i) => validateReflectionCarrierShape(v, s.Items, path + "/" + i, prefix));
  else if (type === "object") {
    const props = s.Properties ? object(s.Properties, "Properties") : {};
    for (const key of s.Required ?? [])
      requireValue(Object.hasOwn(value, key), prefix + "CarrierRequired", path + "/" + key);
    for (const [key, child] of Object.entries(object(value, path))) {
      const childSchema = props[key] ?? s.AdditionalProperties;
      requireValue(childSchema !== void 0, prefix + "CarrierExtensionNotExpressible", path + "/" + key);
      validateReflectionCarrierShape(child, childSchema, path + "/" + key, prefix);
    }
  }
}

// dist/adapters/native-file-host.js
var NativeFileHostAdapter = class {
  evidence;
  pluginIdentity;
  constructor(host, evidence) {
    this.pluginIdentity = product.plugins[host];
    if (evidence) {
      exact(evidence, ["mode", "pluginIdentity", "connector", "connection", "binding", "capabilities"], [], "host");
      requireValue(evidence.mode === "offline-simulation" && evidence.pluginIdentity === this.pluginIdentity && evidence.connector === product.connector && matchesMcpEndpoint(evidence.connection) && evidence.binding.environment === evidence.connection.environment && evidence.connection.host === host && evidence.binding.host === host, "UntrustedHostEvidence", "host");
      exact(evidence.capabilities, ["fileRead", "fileWrite", "execution", "confirmation", "cancellation"], [], "capabilities");
      requireValue(Object.values(evidence.capabilities).every((value) => typeof value === "boolean"), "InvalidHostCapabilities", "host");
      this.evidence = deepFreeze(structuredClone(evidence));
    }
  }
  capabilities() {
    return {
      pluginIdentity: this.pluginIdentity,
      connector: product.connector,
      authentication: "host-managed",
      liveAdapter: "unsupported",
      namespace: "unavailable",
      connectionSelection: "unavailable",
      hostTools: this.evidence?.capabilities ?? "unavailable",
      execution: this.evidence ? "offline-simulation" : "unsupported"
    };
  }
  requireHandoff(write) {
    const evidence = this.evidence;
    requireValue(evidence, "TrustedHostUnavailable", "host");
    requireValue(evidence.capabilities.fileRead && evidence.capabilities.fileWrite && evidence.capabilities.execution && (!write || evidence.capabilities.confirmation && evidence.capabilities.cancellation), "RequiredHostCapabilityUnavailable", "host");
    return evidence;
  }
};

// dist/adapters/codex.js
var CodexHostAdapter = class extends NativeFileHostAdapter {
  constructor(evidence) {
    super("codex", evidence);
  }
};

// dist/adapters/codex-mcp.js
async function bindCodexCreationHost(session) {
  const connection = Object.freeze({ ...session.connection });
  const threadId = text(session.threadId, "threadId"), environmentId = session.environmentId;
  const scope = { threadId, ...environmentId === void 0 ? {} : { environmentId } };
  const check = () => requireValue(session.threadId === threadId && session.environmentId === environmentId && connection.host === "codex" && matchesMcpEndpoint(connection) && session.connection.host === connection.host && session.connection.endpoint === connection.endpoint && session.connection.environment === connection.environment && session.connection.connectionIdentity === connection.connectionIdentity, "ReleaseConnectionMismatch", "codex");
  check();
  const status = object(await session.request("mcpServerStatus/list", {
    ...scope,
    serverName: product.connector,
    detail: "toolsAndAuthOnly"
  }), "mcpServerStatus");
  requireValue(Array.isArray(status.data) && status.data.length === 1 && status.nextCursor == null, "HostToolInventoryUnavailable", "serverName");
  const server = object(status.data[0], "server");
  requireValue(server.name === product.connector && server.httpUrl === connection.endpoint && (server.environmentId ?? void 0) === environmentId, "ReleaseConnectionMismatch", "server");
  requireValue(server.toolsError == null && server.authStatus !== "notLoggedIn" && (server.runtimeStatus == null || server.runtimeStatus === "connected"), "HostToolInventoryUnavailable", "server");
  const availableHostTools = Object.freeze(Object.keys(object(server.tools, "tools")));
  const invoke = async (call) => {
    check();
    requireValue(availableHostTools.includes(call.toolName), "HostToolUnavailable", call.toolName);
    const reply = await session.request("mcpServer/tool/call", {
      ...scope,
      server: product.connector,
      tool: call.toolName,
      arguments: call.arguments
    });
    return object(reply, "mcpResponse");
  };
  return {
    connection,
    availableHostTools,
    read(call) {
      requireValue([
        "appbuilder_list_metadata_get",
        "appbuilder_list_contract",
        "appbuilder_list_objects_list",
        "data_fields_get",
        "utils_generate_ids"
      ].includes(call.toolName), "UnexpectedReadTool", call.toolName);
      return invoke(call);
    },
    async write(call, action) {
      check();
      const fixed = structuredClone(call);
      requireValue(await session.authorizeWrite(structuredClone(fixed), structuredClone(action)), "HostWriteDenied", "call");
      return invoke(fixed);
    }
  };
}

// dist/adapters/view-read-json.js
function parseViewReadJson(raw) {
  const result = JSON.parse(raw, (key, value, context) => {
    if (typeof value === "number" && Number.isInteger(value) && !Number.isSafeInteger(value))
      return int64(context?.source, key);
    return value;
  });
  assertJson(result);
  return result;
}

// dist/adapters/uat-view-contract.generated.js
var uat_view_contract_generated_default = { "environment": "uat", "endpoint": "disabled:test-endpoint", "checkedOn": "2026-11-05", "tools": { "appbuilder_list_object_get": { "inputSchemaHash": "65d68a10d007ae91642e66df8f3f9381baa479de0d01161e5b0ac039e500b028", "outputSchemaHash": "b74731e60c46fbc8a2d663d2bc37b11e7dc21610e8ca599d649837d032488a7c", "safeContentHash": "3f8c9d1d5b9e2fd0fe1474cd27af6a832fdab17e77584d6e31259832bd70c1f4" }, "appbuilder_list_metadata_get": { "inputSchemaHash": "2ec658f406a3a30c9234134b326f18e78d571da2879abedb77c52062b9aa4236", "outputSchemaHash": "2171dc250a28b27f6eab190274e6e720c2003079cc866fe0a8d07152b514aac6", "safeContentHash": "1f705e74b9a4e6324fa10a6576c1ddbd5f8789256c919d1c87911ac349b44dba" }, "appbuilder_list_contract": { "inputSchemaHash": "9341cf788da84a66a747bffe9c57b920105b460e0148ccd7f5cf5e4b1cf7b90e", "outputSchemaHash": "22f9e06b58606fabcd0411113875d6494ae24ef5f4d1e5763f1a82e3daab8785", "safeContentHash": "a776260f294a7795461a05083fb4f52215dc4248e7c1526d94a0f998a63c72bc" }, "appbuilder_list_object_write": { "inputSchemaHash": "2d43cef616c75c3ed89bb21587d214098cff8651e264b0196abf7cf75cf81779", "outputSchemaHash": "ac5355f716453c49a71028e762f0088bbd03f0398654606baf72f86d6f19ce67", "safeContentHash": "575350e0faa88f2d760955008b4591d399371cfa31232421898a3e142b23a058" } }, "operationHash": "813b43bd49e84fa290c6b316a8b28f1b1661aa145700109e762528d531246424", "layoutReadSchema": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "layoutWriteSchema": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "fieldReadSchema": { "type": ["object", "null"], "properties": { "FieldID": { "type": "string", "format": "int64" }, "FieldName": { "type": ["string", "null"] }, "FieldType": { "type": ["string", "null"] }, "FieldIndex": { "type": "integer" }, "ListID": { "type": "string", "format": "int64" }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "DisplayName": { "type": ["string", "null"] }, "InternalName": { "type": ["string", "null"] }, "Type": { "type": ["string", "null"] }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsIndex": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Created": { "type": "string", "format": "date-time" }, "Modified": { "type": "string", "format": "date-time" }, "CreatedBy": { "type": ["string", "null"] }, "ModifiedBy": { "type": ["string", "null"] } } } };

// dist/contracts/view-create-source.generated.js
var view_create_source_generated_default = { "operationHash": "bd4bf13ee4039b8a80161845211d2d3bf5973da9f11a28000fb8e7cb91beb9e9", "layoutWriteSchema": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "rules": "input.Definition.Layout must match listId and ObjectId (LayoutID). Form Type must be 1; View Type must not be 1. Update replaces the complete layout including its permissions. Setting a default View retires the previous default. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions.", "sources": [{ "path": "src/Akmii.AIBuilder.Engine/Context/Agents/DataList/Definitions/DataListViewDescriptors.cs", "sha256": "8d41c678768b5257f03e38df696f30d979a85a6b06a7b616a17f99b3383af939" }, { "path": "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/DataListLayoutConfigureTool.cs", "sha256": "1a84cd3f05890fb921569c1d2e85de4b7f404e265aea48ea9ee637ffe73357c5" }, { "path": "src/Akmii.AIBuilder.Engine/Context/Agents/DataList/Definitions/DataListLayoutDefinitionValidator.cs", "sha256": "558e4b7d0df788bf3906746d07f981707006e3ddbceb15a9aa5b8e75433cdcd9" }, { "path": "resources/schemas/datalist/layout/list/schema.json", "sha256": "b0d0712a4c65bddb80fa1a95e56cb0b0b5b946a41328ebd8de29400e9e05ee4a" }], "rulesHash": "4a6ba82c9d31c472ee2f0ee63c17f747d2eaf22f38d5924b066d46a676a5bcb4" };

// dist/adapters/uat-list-view.js
var UAT_VIEW_CONTRACT = deepFreeze(uat_view_contract_generated_default);
var UAT_VIEW_CREATE_CONTRACT = deepFreeze(view_create_source_generated_default);
var json = (value) => {
  assertJson(value);
  return value;
};
var equal = (a, b) => canonicalJson(json(a)) === canonicalJson(json(b));
function schemaTypes(value, schema, path) {
  const s = object(schema, path + ".schema");
  const types = Array.isArray(s.type) ? s.type : [s.type];
  const actual = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
  requireValue(types.includes(actual) || actual === "number" && types.includes("integer") && Number.isSafeInteger(value), "WireSchemaType", path);
  if (s.format === "int64")
    int64(value, path);
  if (s.enum)
    requireValue(s.enum.includes(value), "WireSchemaEnum", path);
  if (value !== null && typeof value === "object") {
    if (Array.isArray(value))
      for (const [i, child] of value.entries())
        schemaTypes(child, s.items, path + "/" + i);
    else
      for (const [key, child] of Object.entries(value)) {
        const properties = s.properties;
        if (properties && Object.hasOwn(properties, key))
          schemaTypes(child, properties[key], path + "/" + key);
      }
  }
}
function parseMcpText(value) {
  try {
    return JSON.parse(value);
  } catch {
    requireValue(false, "InvalidMcpEvidenceJson", "content");
  }
}
function parseMcpBody(response) {
  requireValue(response.isError === void 0 || response.isError === false, "McpIsError", "isError");
  let body;
  if (response.structuredContent !== void 0)
    body = response.structuredContent;
  const texts = response.content?.filter((c) => c.type === "text") ?? [];
  if (body === void 0) {
    requireValue(texts.length === 1 && typeof texts[0]?.text === "string", "InvalidMcpContent", "content");
    body = parseMcpText(texts[0].text);
  } else if (texts.length) {
    requireValue(texts.length === 1 && typeof texts[0]?.text === "string" && equal(parseMcpText(texts[0].text), body), "ConflictingMcpContent", "content");
  }
  return json(body);
}
function decodeUatView(value, target) {
  const layout = object(value, "Data.Layout");
  json(layout);
  schemaTypes(layout, uat_view_contract_generated_default.layoutReadSchema, "Data.Layout");
  for (const key of ["ListID", "LayoutID", "Type", "Title", "LayoutView", "IsDefault", "IsItemPerm"])
    requireValue(Object.hasOwn(layout, key), "IncompleteView", key);
  requireValue(int64(layout.ListID) === target.listId && int64(layout.LayoutID) === target.objectId, "ViewOwnerMismatch", "ListID/LayoutID");
  int64(target.applicationId);
  requireValue(nativeLayoutTypes(target.listType).includes(Number(layout.Type)), "ViewScopeUnsupported", "Type");
  requireValue(typeof layout.Title === "string" && typeof layout.LayoutView === "string" && !Object.hasOwn(layout, "Read"), "ViewCodecUnsupported", "Title/LayoutView/Read");
  const definition = structuredClone(layout);
  definition.LayoutView = json(parseViewReadJson(layout.LayoutView));
  object(definition.LayoutView, "LayoutView");
  if (layout.Ext1 !== void 0 && layout.Ext1 !== null) {
    requireValue(typeof layout.Ext1 === "string", "ViewCodecUnsupported", "Ext1");
    definition.Ext1 = json(parseViewReadJson(layout.Ext1));
    object(definition.Ext1, "Ext1");
  }
  const perms = layout.Perms;
  requireValue(perms === void 0 || perms === null || Array.isArray(perms), "PermissionCodecUnsupported", "Perms");
  const read = (Array.isArray(perms) ? perms : []).map((value2, i) => {
    const p = object(value2, "Perms/" + i);
    requireValue(p.Perm === 1 && [1, 2, 3].includes(Number(p.PermType)), "PermissionCodecUnsupported", "Perms/" + i);
    return { ID: int64(p.PermObjID), Type: p.PermType };
  });
  requireValue(new Set(read.map((p) => p.Type + ":" + p.ID)).size === read.length, "DuplicatePermissionSubject", "Perms");
  requireValue(layout.IsItemPerm === true || read.length === 0, "PermissionCodecUnsupported", "IsItemPerm");
  delete definition.Perms;
  definition.Read = read;
  if (Array.isArray(layout.LayoutInResources)) {
    const ids = layout.LayoutInResources.map((r) => int64(object(r, "LayoutInResources").ID));
    requireValue(new Set(ids).size === ids.length, "DuplicateResourceId", "LayoutInResources");
  }
  return deepFreeze({ target: structuredClone(target), wire: structuredClone(layout), definition });
}
function encodeUatView(decoded, definition, path = "/LayoutView/filter", layoutViewText) {
  requireValue(path.startsWith("/LayoutView/"), "CodecChangeOutsideFilter", "path");
  return encodeUatViewPart(decoded, definition, path, layoutViewText);
}
function encodeUatViewColumns(decoded, definition) {
  return encodeUatViewPart(decoded, definition, "/LayoutView/layout");
}
function validateGalleryFieldDescriptors(ext, previousExt) {
  const settings = object(ext ?? {}, "Ext1");
  const previous = object(previousExt ?? {}, "Ext1");
  for (const key of ["TitleField", "CoverField"]) {
    const value = settings[key];
    if (value == null || equal(value, previous[key] ?? null))
      continue;
    const path = "Ext1." + key;
    const descriptor = object(value, path);
    text(descriptor.DisplayName, path + ".DisplayName");
    text(descriptor.FieldName, path + ".FieldName");
    int64(descriptor.FieldID, path + ".FieldID");
  }
}
function encodeUatViewLayoutUpdate(decoded, definition) {
  const original = decodeUatView(decoded.wire, decoded.target);
  requireValue(equal(decoded.definition, original.definition), "BaselineCodecMismatch", "definition");
  const next = structuredClone(definition), prior = structuredClone(original.definition);
  const keys = ["LayoutView", "Ext1", "Title", "IsDefault"];
  for (const key of keys) {
    delete next[key];
    delete prior[key];
  }
  requireValue(equal(next, prior), "CodecChangeOutsideLayoutSettings", "definition");
  if (definition.Type === 999)
    validateGalleryFieldDescriptors(definition.Ext1, original.definition.Ext1);
  const wire = structuredClone(original.wire);
  for (const key of keys)
    if (!equal(definition[key] ?? null, original.definition[key] ?? null)) {
      requireValue(definition[key] !== void 0, "IncompleteView", key);
      if ((key === "LayoutView" || key === "Ext1") && typeof wire[key] === "string")
        assertJson(JSON.parse(wire[key]));
      wire[key] = key === "LayoutView" || key === "Ext1" ? canonicalJson(definition[key]) : definition[key];
    }
  schemaTypes(wire, uat_view_contract_generated_default.layoutWriteSchema, "input.Definition.Layout");
  requireValue(equal(decodeUatView(wire, decoded.target).definition, definition), "LayoutUpdateCodecMismatch", "definition");
  return wire;
}
function encodeUatViewPart(decoded, definition, path, layoutViewText) {
  const original = decodeUatView(decoded.wire, decoded.target);
  requireValue(equal(decoded.definition, original.definition), "BaselineCodecMismatch", "definition");
  const restored = resolveJsonProperty(definition, path), prior = resolveJsonProperty(original.definition, path);
  delete restored.parent[restored.property];
  delete prior.parent[prior.property];
  requireValue(equal(restored.root, prior.root), path !== "/LayoutView/layout" ? "CodecChangeOutsideFilter" : "CodecChangeOutsideColumns", "definition");
  const wire = structuredClone(decoded.wire);
  if (layoutViewText !== void 0 || !equal(definition.LayoutView, original.definition.LayoutView))
    assertJson(JSON.parse(wire.LayoutView));
  if (layoutViewText !== void 0) {
    requireValue(equal(JSON.parse(layoutViewText), definition.LayoutView), "CodecCandidateMismatch", "LayoutView");
    wire.LayoutView = layoutViewText;
  } else if (!equal(definition.LayoutView, original.definition.LayoutView))
    wire.LayoutView = canonicalJson(definition.LayoutView);
  schemaTypes(wire, uat_view_contract_generated_default.layoutWriteSchema, "input.Definition.Layout");
  return wire;
}
function encodeUatViewCreate(definition, target, isDefault = false) {
  const dto = exact(definition, ["LayoutID", "Type", "Title", "LayoutView", "Ext1", "IsDefault", "IsItemPerm", "Read"], [], "create.definition");
  requireValue(int64(dto.LayoutID) === target.objectId && nativeLayoutTypes(target.listType).includes(Number(dto.Type)) && dto.IsDefault === isDefault, "ViewScopeUnsupported", "Create");
  text(dto.Title, "Title");
  object(dto.LayoutView, "LayoutView");
  text(object(dto.Ext1, "Ext1").Url, "Url");
  if (dto.Type === 999)
    validateGalleryFieldDescriptors(dto.Ext1);
  requireValue(Array.isArray(dto.Read) && typeof dto.IsItemPerm === "boolean" && (dto.IsItemPerm || dto.Read.length === 0), "PermissionCodecUnsupported", "Read");
  const perms = dto.Read.map((p) => {
    const principal = exact(p, ["ID", "Type"], [], "Read");
    int64(principal.ID);
    requireValue([1, 2, 3].includes(Number(principal.Type)) && Number.isInteger(principal.Type), "PermissionCodecUnsupported", "Read.Type");
    return { Perm: 1, PermType: principal.Type, PermObjID: principal.ID };
  });
  requireValue(new Set(perms.map((p) => p.PermType + ":" + p.PermObjID)).size === perms.length, "DuplicatePermissionSubject", "Read");
  const { Read, ...rest } = definition;
  const wire = { ...rest, ListID: target.listId, LayoutView: canonicalJson(definition.LayoutView), Ext1: canonicalJson(definition.Ext1), Perms: perms };
  schemaTypes(wire, view_create_source_generated_default.layoutWriteSchema, "input.Definition.Layout");
  const { ListID, ...roundTrip } = decodeUatView(wire, target).definition;
  requireValue(equal(roundTrip, definition), "CreateCodecMismatch", "definition");
  return json(wire);
}
function decodeUatMetadata(value, target, owner) {
  const data = object(value, "Data");
  json(data);
  requireValue(owner.applicationId === target.applicationId && owner.listId === target.listId && Number.isSafeInteger(data.AppId) && String(data.AppId) === target.applicationId && data.ListId === target.listId && data.ListSetId === owner.listSetId && data.Type === 1 && owner.listType === 1 && owner.scope === "Application", "MetadataOwnerMismatch", "Data");
  requireValue(typeof data.ReadOnly === "boolean" && Array.isArray(data.Fields), "IncompleteMetadata", "ReadOnly/Fields");
  const names = /* @__PURE__ */ new Set(), ids = /* @__PURE__ */ new Set();
  const fields = data.Fields.map((value2, i) => {
    const wrapper = object(value2, "Fields/" + i), f = object(wrapper.Definition, "Fields/" + i + "/Definition");
    requireValue(typeof wrapper.ReadOnly === "boolean", "IncompleteField", "ReadOnly");
    schemaTypes(f, uat_view_contract_generated_default.fieldReadSchema, "Fields/" + i + "/Definition");
    requireValue(int64(f.ListID) === target.listId, "FieldOwnerMismatch", "ListID");
    const id = int64(f.FieldID), name = text(f.FieldName, "FieldName"), type = text(f.Type, "Type");
    requireValue(!ids.has(id) && !names.has(name), "DuplicateField", "Fields");
    ids.add(id);
    names.add(name);
    let rules = null;
    if (f.Rules !== void 0 && f.Rules !== null) {
      requireValue(typeof f.Rules === "string", "FieldCodecUnsupported", "Rules");
      rules = json(parseViewReadJson(f.Rules));
    }
    return { fieldName: name, type, rules };
  });
  return { fields, definitions: structuredClone(data.Fields), readOnly: data.ReadOnly, listSetId: owner.listSetId };
}

// dist/adapters/mcp-permission-denial.js
function denialCode(value) {
  return value === 403 || typeof value === "string" && ["403", "forbidden", "permissiondenied", "accessdenied", "nopermission", "无权限", "没有权限", "权限不足"].includes(value.trim().toLowerCase().replace(/[.。]$/, "").replace(/[_ -]/g, ""));
}
function isMcpPermissionDenied(response) {
  try {
    const body = object(parseMcpBody({ ...response, isError: false }), "response");
    const statuses = [body.Status, body.status];
    if (body.Data === true || body.Success === true || body.success === true || statuses.some((value) => [0, "0", 200, "200", "Succeeded", "Published", "Deployed", "Applied", "Unknown"].some((status) => status === value)))
      return false;
    const error = body.Error ?? body.error;
    const nested = error && typeof error === "object" && !Array.isArray(error) ? object(error, "error") : {};
    return [...statuses, body.Code, body.code, body.Message, body.message, error, nested.Code, nested.code, nested.Message, nested.message].some(denialCode);
  } catch {
    const texts = response.content?.filter((part) => part.type === "text");
    return response.isError === true && response.structuredContent === void 0 && texts?.length === 1 && denialCode(texts[0]?.text);
  }
}

// dist/contracts/uat-view-read-extension.generated.js
var uat_view_read_extension_generated_default = { "formatVersion": "uat-view-read-extension-1.0", "environment": "uat", "endpoint": "disabled:test-endpoint", "origin": { "baselinePath": "docs/plugins/shared-builder/Mcp-contract-baseline.uat.json", "baselineSha256": "ab3cc4b72c9604547f6836f6046b7531d5c86bbdaa5d122d1b05fb841a61054c", "registrationInputPath": "clients/shared-builder-plugin/config/registration-audit-inputs.json", "registrationInputSha256": "7c05d9d620164149a727bc7bfcea169d744f3a054360d58fe504a143c7acf42b", "historicalRawAuditAvailable": false, "scope": "Frozen registered read metadata; status semantics require the actual host policy." }, "tools": { "appbuilder_list_objects_list": { "inputSchemaHash": "2ec658f406a3a30c9234134b326f18e78d571da2879abedb77c52062b9aa4236", "outputSchemaHash": "2ba01c471cddcd04b1952877926ab1071bae191aa7c27102d0b04ad8b393cc6b", "safeContentHash": "27465adf592cc442e9668ba1ac0537982cae332cc383eccfde5ebf6a61f19fee" } } };

// dist/adapters/uat-view-read-extension.js
var UAT_VIEW_READ_EXTENSION = deepFreeze(uat_view_read_extension_generated_default);

// dist/adapters/uat-metadata-read-v2.js
var UAT_METADATA_READ_VERSION = "2.0";
var systemNames = { "-1": "ListDataID", "-2": "CreatedBy", "-3": "ModifiedBy", "-4": "Created", "-5": "Modified" };
function viewCreateFields(metadata) {
  const system = metadata.systemFields.flatMap(({ fieldId, fieldName }) => {
    const definition = metadata.definitions.find(({ Definition }) => Definition.FieldID === fieldId).Definition;
    const field = metadata.updateFields.find((value) => value.fieldName === fieldName);
    return typeof definition.DisplayName === "string" && definition.DisplayName.length > 0 ? [{ ...field, fieldId, displayName: definition.DisplayName }] : [];
  });
  return [...metadata.listFields, ...system];
}
function decodeUatMetadataReadV2(value, expected) {
  const decoded = decodeMetadata(value, { ...expected, listType: 1 });
  return deepFreeze({ ...decoded, version: UAT_METADATA_READ_VERSION, owner: { ...decoded.owner, listType: 1 } });
}
function decodeUatLayoutMetadataRead(value, expected) {
  requireValue(expected.listType === 1 || expected.listType === 16, "MetadataOwnerMismatch", "listType");
  return deepFreeze({ ...decodeMetadata(value, expected), version: "layout-1.0" });
}
function decodeMetadata(value, expected) {
  assertJson(value);
  const data = object(value, "Data"), applicationId = int64(expected.applicationId), listId = int64(expected.listId);
  requireValue(data.ListSetId === applicationId && data.ListId === listId && data.Type === expected.listType, "MetadataOwnerMismatch", "Data");
  requireValue(Number.isSafeInteger(data.AppId) && Number(data.AppId) > 0, "InvalidMetadataAppId", "AppId");
  requireValue(typeof data.ReadOnly === "boolean" && Array.isArray(data.Fields), "IncompleteMetadata", "ReadOnly/Fields");
  const listFields = [], updateFields = [], systemFields = [];
  const ids = /* @__PURE__ */ new Set(), names = /* @__PURE__ */ new Set();
  for (const [index, raw] of data.Fields.entries()) {
    const wrapper = object(raw, "Fields/" + index), f = object(wrapper.Definition, "Fields/" + index + "/Definition");
    requireValue(typeof wrapper.ReadOnly === "boolean" && typeof f.IsSystem === "boolean", "IncompleteField", "ReadOnly/IsSystem");
    const id = text(f.FieldID, "FieldID"), name = text(f.FieldName, "FieldName"), type = text(f.Type, "Type");
    requireValue(!ids.has(id) && !names.has(name), "DuplicateField", "Fields");
    ids.add(id);
    names.add(name);
    let rules = null;
    if (f.Rules !== void 0 && f.Rules !== null) {
      requireValue(typeof f.Rules === "string", "FieldCodecUnsupported", "Rules");
      rules = parseViewReadJson(f.Rules);
      assertJson(rules);
    }
    const field = { fieldName: name, type, rules };
    updateFields.push(field);
    if (id.startsWith("-")) {
      requireValue(Object.hasOwn(systemNames, id) && systemNames[id] === name && f.ListID === "0" && wrapper.ReadOnly === true && f.IsSystem === true, "UnsupportedSystemFieldBinding", "Fields/" + index);
      systemFields.push({ fieldId: id, fieldName: name, contextualOwnerId: listId });
    } else {
      requireValue(f.ListID === listId, "FieldOwnerMismatch", "ListID");
      listFields.push({ ...field, fieldId: int64(id), displayName: text(f.DisplayName, "DisplayName") });
    }
  }
  return {
    owner: { applicationId, listSetId: applicationId, listId, listType: expected.listType, scope: "Application" },
    metadataAppId: Number(data.AppId),
    readOnly: data.ReadOnly,
    listFields,
    updateFields,
    systemFields,
    definitions: structuredClone(data.Fields),
    wire: structuredClone(value)
  };
}

// dist/adapters/uat-fields.js
function decodeFieldsReads(metadata, fields, target) {
  const m = exact(parseMcpBody(metadata), ["Status", "Data"], ["Message", "TotalCount"], "metadata");
  const f = exact(parseMcpBody(fields), ["Status", "Data"], ["Message", "TotalCount"], "fields");
  requireValue(m.Status === 0 && f.Status === 0 && Array.isArray(f.Data), "FieldsReadUnavailable", "Status/Data");
  const decoded = decodeUatMetadataReadV2(m.Data, target);
  requireValue(!decoded.readOnly, "ReadOnlyFields", "metadata");
  const definitions = decoded.definitions.map((w) => w.Definition);
  assertJson(definitions);
  assertJson(f.Data);
  requireValue(canonicalJson(definitions) === canonicalJson(f.Data), "FieldsMetadataMismatch", "Fields");
  assertJson(f.Data);
  return deepFreeze({ definitions: structuredClone(f.Data) });
}
function decodeFieldLookupSources(responses) {
  requireValue(Array.isArray(responses), "InvalidLookupSourceReads", "lookupSources");
  const ids = /* @__PURE__ */ new Set();
  return responses.map((response) => {
    const envelope = exact(parseMcpBody(response), ["Status", "Data"], ["Message", "TotalCount"], "lookupSource");
    requireValue(envelope.Status === 0, "LookupSourceReadUnavailable", "lookupSource.Status");
    const data = object(envelope.Data, "lookupSource.Data");
    const ListId = int64(data.ListId, "ListId"), ListSetId = int64(data.ListSetId, "ListSetId");
    requireValue(!ids.has(ListId), "DuplicateLookupSourceRead", "lookupSource.ListId");
    ids.add(ListId);
    requireValue(data.Type === 1 || data.Type === 16, "UnsupportedLookupSourceReadType", "lookupSource.Type");
    const checked = decodeUatLayoutMetadataRead(data, { applicationId: ListSetId, listId: ListId, listType: data.Type });
    return {
      AppId: checked.metadataAppId,
      ListId,
      ListSetId,
      Fields: checked.definitions.map(({ Definition }) => ({ FieldName: text(Definition.FieldName, "FieldName"), InternalName: text(Definition.InternalName, "InternalName") }))
    };
  });
}
function encodeFields(fields, target) {
  int64(target.applicationId, "applicationId");
  int64(target.listId, "listId");
  int64(target.objectId, "objectId");
  requireValue((target.listType === 1 || target.listType === 16) && target.objectId === target.listId, "FieldsOwnerMismatch", "target");
  requireValue(Array.isArray(fields) && fields.length > 0, "EmptyFieldUpserts", "Fields.Upserts");
  const ids = /* @__PURE__ */ new Set(), names = /* @__PURE__ */ new Set(), internalNames = /* @__PURE__ */ new Set(), indexes = /* @__PURE__ */ new Set();
  for (const field of fields) {
    int64(field.FieldID, "FieldID");
    text(field.FieldName, "FieldName");
    text(field.InternalName, "InternalName");
    requireValue(field.IsSystem === false && typeof field.IsUnique === "boolean" && Number.isInteger(field.Status) && Number.isSafeInteger(field.FieldIndex) && field.FieldIndex > 0 && typeof field.FieldType === "string" && field.FieldType.length > 0 && typeof field.Type === "string" && field.Type.length > 0, "InvalidFieldUpsert", "Fields.Upserts");
    assertJson(field.Rules);
    if (field.DefaultValue !== void 0)
      assertJson(field.DefaultValue);
    const indexKey = field.FieldType + ":" + field.FieldIndex;
    requireValue(!ids.has(field.FieldID) && !names.has(field.FieldName) && !internalNames.has(field.InternalName) && !indexes.has(indexKey), "DuplicateFieldUpsertIdentity", "Fields.Upserts");
    ids.add(field.FieldID);
    names.add(field.FieldName);
    internalNames.add(field.InternalName);
    indexes.add(indexKey);
  }
  return { applicationId: target.applicationId, listId: target.listId, input: { Mode: "Create", Fields: { Upserts: fields.map((f) => ({
    Type: f.Type,
    DisplayName: f.DisplayName,
    FieldID: f.FieldID,
    FieldName: f.FieldName,
    FieldType: f.FieldType,
    FieldIndex: f.FieldIndex,
    InternalName: f.InternalName,
    IsSystem: false,
    IsUnique: f.IsUnique,
    Status: f.Status,
    ListID: target.listId,
    DefaultValue: f.DefaultValue ?? null,
    Rules: JSON.stringify(f.Rules)
  })) } } };
}

// dist/contracts/native-form.generated.js
var native_form_generated_default = { "version": "codex-native-form-v1", "adapterBinding": "codex-native-form-display-v1", "endpoint": "disabled:test-endpoint", "sourceRevision": "e6ada5fe2353f08fa01ce4c1f2ed96a70402c03f", "sources": { "resources/samples/datalist/form/default.json": "1e85378b44a1fd4296662ea089ef2d5320776022e4a03f7005fe50e8a150e47b", "resources/schemas/datalist/form/schema.json": "2750f5f357aa96fbb9ddd40472a479f2d07cf847e4b5c6fb47cb774222e6249c", "resources/samples/dashboard/layout/section-template-1-column-w-grid.json": "1e2d3a8482da4279fa7fe407c136914b93c179a8ac513ba81c55e06a5ada757d", "resources/samples/control/input/default.json": "e292308680ccdc0549a90656e9ca2f687435ece22c000051f515eb3843e0a80f", "resources/samples/control/input_number/default.json": "119e9e9ad8bb20d09a5e27454cd309565ea1f9f853a4a5f5ddba18d8369c0311", "resources/schemas/control/input/schema.json": "8a9f4cb03bff47d51cb9bf596b780a72b17b75dc740934e5aadd6c3634ba3a4e", "resources/schemas/control/input_number/schema.json": "b86d6f3003cddf1f58069a4ce71ccaa6fe38f8397d899d40a27e9bb145ea9df5", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/Form/DataListFormSupport.cs": "2bbe1269263a32e0c9696ab5018488da8b7f00236b3490cbd36cdf84e6a8bdaa", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/Form/DataListFormInitTool.cs": "5dbb1b7a6a911a4cf6d71e14035720c32032470546fe496c1e7d68625f5ef266", "src/Akmii.AIBuilder.Engine/Context/Agents/DataList/Definitions/DataListFormBindings.cs": "47b9156dbbda54f9fb7f93273df5da9d209300db8258f14c67cace44e4f4d6f5" }, "tools": { "appbuilder_list_object_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_object_write", "description": 'Creates, updates or explicitly deletes child objects. Data Lists and Document Libraries use their supported kinds; bound Portal user lists support only View/Form. Reports are read-only on this surface. Call appbuilder_list_contract for the target kind/mode first. Update replaces the complete target object: read it first and preserve unedited properties. Other objects remain unchanged except that setting a default View retires the previous default. WorkflowBundle commits Workflow, Mapping and the complete Triggers array atomically; omitted prior triggers are removed. Publishing is separate. DeleteIds explicitly selects objects; deleting a WorkflowBundle also removes its workflow and triggers.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_object_write(args: { applicationId: string; input: { Definition?: { Layout?: { Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; IsDefault?: boolean; IsItemPerm?: boolean; LayoutID?: string; LayoutInResources?: Array<{ ID?: string; RefId?: string; Resource?: string | null; }> | null; LayoutView?: string | null; ListID?: string; Perms?: Array<{ Perm?: number; PermObjID?: string; PermType?: number; }> | null; Title?: string | null; Type?: number; } | null; Notification?: { CategoryID?: string | null; Content?: string | null; From?: string | null; ID?: string; ListID?: string; Receiver?: string | null; Rules?: string | null; SendType?: number; Status?: number; Subject?: string | null; Title?: string | null; Type?: number; } | null; PublicForm?: { Code?: string | null; Desc?: string | null; Ext?: string | null; ID?: string; ListID?: string; Name?: string | null; RefId?: string; Resource?: string | null; Status?: number; Type?: number; } | null; WorkflowBundle?: { Mapping?: { DefKey?: string | null; Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; FieldName?: string | null; ID?: string; ListID?: string; Method?: number; Setting?: string | null; Title?: string | null; } | null; Triggers?: Array<{ CategoryID?: string | null; Content?: string | null; From?: string | null; ID?: string; ListID?: string; Receiver?: string | null; Rules?: string | null; SendType?: number; Status?: number; Subject?: string | null; Title?: string | null; Type?: number; }> | null; Workflow?: { AppID?: number; Category?: string | null; DefResource?: string | null; DefResourceID?: string; Deployed?: boolean; DeployedDefID?: string; Description?: string | null; Ext?: string | null; IsItemPerm?: boolean; Key?: string | null; ListID?: string; Name?: string | null; NoRule?: { AutoIncrement?: number; CustomLength?: number; Prefix?: string | null; StartIndex?: number; } | null; Perms?: Array<{ Perm?: number; PermObjID?: string; PermType?: number; }> | null; ProcModelID?: string; Settings?: string | null; Status?: number; WorkflowType?: number; } | null; } | null; } | null; DeleteIds?: Array<string> | null; Mode: "Create" | "Update" | "Delete"; ObjectId?: string | null; }; kind: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; listId: string; }): Promise<CallToolResult<{\n  Data?: boolean;\n  Message?: string | null;\n  // Only populated after a successful save and identity/existence read-back. Does not assert full definition equivalence.\n  Receipt?: { Deleted: boolean; DeletedIds?: Array<string> | null; Kind: string | null; ListId: string | null; ObjectIds: Array<string> | null; } | null;\n  Status?: number;\n  TotalCount?: number | null;\n}>>; };\n```', "declarationHash": "45bc5969754df0a3d9c4fedac111d3a69e0d8db0ff8878757c7c3d622ec2bbf5" }, "appbuilder_list_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_write", "description": 'Creates or updates a Data List or Document Library. Call appbuilder_list_contract with target List first. Supply a generated listId on Create. Update merges non-null metadata properties into the current server definition; optional field changes commit atomically. Type is immutable. Unmentioned fields and child objects are retained. Read with lists_get/lists_fields_get before updating. Whole-list deletion uses appbuilder_component_delete.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_write(args: { applicationId: string; input: {\n  // Optional field changes committed atomically with metadata. Create permits additions only. Upserts are complete field definitions; omitted fields are retained.\n  Fields?: { Deletes?: Array<string> | null; Upserts?: Array<{\n  Category?: number;\n  DefaultValue?: string | null;\n  // Unique user-facing field name within the list.\n  DisplayName?: string | null;\n  Ext1?: string | null;\n  Ext2?: string | null;\n  Ext3?: string | null;\n  // ID generated using the Snowflake algorithm.\n  FieldID?: string;\n  // Storage-type-specific index used with FieldType to form FieldName, such as Text1.\n  FieldIndex?: number;\n  // Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.\n  FieldName?: string | null;\n  // Storage type: Bigint, Text, Bit, Decimal, or Datetime.\n  FieldType?: string | null;\n  // Unique field identifier within the list, used by APIs, queries, and mappings.\n  InternalName?: string | null;\n  IsSort?: boolean;\n  IsSystem?: boolean;\n  IsUnique?: boolean;\n  ListID?: string;\n  Rules?: string | null;\n  Status?: number;\n  // Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.\n  Type?: string | null;\n}> | null; } | null;\n  // Metadata patch. Null properties preserve existing values. Status, flags, extensions and permissions are retained on Update.\n  Metadata?: {\n  // Omit or null to retain; empty string clears the description.\n  Description?: string | null;\n  HasComment?: boolean | null;\n  IconUrl?: string | null;\n  IsItemPerm?: boolean | null;\n  IsVerRecord?: boolean | null;\n  // Complete LayoutView JSON string. Omit or null to retain. This property is replaced, not deep merged.\n  LayoutView?: string | null;\n  // Required on Create. Omit or null on Update to retain the current title.\n  Title?: string | null;\n  // Create only: 1 = Data List, 16 = Document Library. Default 1; immutable on Update.\n  Type?: number | null;\n} | null;\n  Mode: "Create" | "Update";\n}; listId: string; }): Promise<CallToolResult<{\n  Data?: boolean;\n  Message?: string | null;\n  // Only populated after a successful save and identity/existence read-back. Does not assert full definition equivalence.\n  Receipt?: { Deleted: boolean; DeletedIds?: Array<string> | null; Kind: string | null; ListId: string | null; ObjectIds: Array<string> | null; } | null;\n  Status?: number;\n  TotalCount?: number | null;\n}>>; };\n```', "declarationHash": "24080fe2b0d532d13f7e5d2f3567de5f93506c3f983868aeea29528d69963ee7" }, "appbuilder_list_metadata_get": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_metadata_get", "description": 'Reads Builder metadata, complete field definitions and child object summaries; verifies the list belongs to applicationId. ReadOnly describes definition mutability, not the user\'s effective permission. Does not load child definition bodies.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_metadata_get(args: { applicationId: string; listId: string; }): Promise<CallToolResult<{ Data?: {\n  AppId?: number;\n  Fields?: Array<{ Definition?: { Category?: number; Created?: string; CreatedBy?: string | null; DefaultValue?: string | null; DisplayName?: string | null; Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; FieldID?: string; FieldIndex?: number; FieldName?: string | null; FieldType?: string | null; InternalName?: string | null; IsIndex?: boolean; IsSort?: boolean; IsSystem?: boolean; IsUnique?: boolean; ListID?: string; Modified?: string; ModifiedBy?: string | null; Rules?: string | null; Status?: number; Type?: string | null; } | null; ReadOnly?: boolean; }> | null;\n  IsVerRecord?: boolean;\n  LayoutView?: string | null;\n  ListId?: string | null;\n  ListSetId?: string | null;\n  ObjectIndex?: { Items?: Array<{ IsDefault?: boolean; Kind?: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; MappingID?: string | null; ObjectID?: string; Title?: string | null; Type?: number; Url?: string | null; WorkflowID?: string | null; WorkflowKey?: string | null; }> | null; } | null;\n  // Definition mutability, matching Builder HostService; not a substitute for user permission checks.\n  ReadOnly?: boolean;\n  Title?: string | null;\n  Type?: number;\n  TypeName?: string | null;\n} | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```', "declarationHash": "64ba24483ea1bdf63998bc36218d319ec7f1c6db5d4e4b4c3543ccab847ffcbe" } }, "formOperation": { "ToolName": "appbuilder_list_object_write", "Target": "Form", "Mode": "Create", "DefinitionMember": "Layout", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "kind": { "type": "string", "enum": ["View", "Form", "Notification", "WorkflowBundle", "PublicForm"] }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update", "Delete"] }, "ObjectId": { "description": "Required for Create/Update. ID must match the definition. Omit on Delete.", "type": ["string", "null"] }, "Definition": { "description": "Complete target object. Supply exactly one matching member: Layout, Notification, WorkflowBundle or PublicForm. Omit on Delete. WorkflowBundle requires the complete Triggers array, including [] to clear triggers. Publishing is separate.", "type": ["object", "null"], "properties": { "Layout": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "Notification": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } }, "WorkflowBundle": { "type": ["object", "null"], "properties": { "Workflow": { "type": ["object", "null"], "properties": { "Category": { "type": ["string", "null"] }, "Name": { "type": ["string", "null"] }, "Key": { "description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.", "type": ["string", "null"] }, "IsItemPerm": { "type": "boolean" }, "AppID": { "type": "integer" }, "ListID": { "type": "string", "format": "int64" }, "ProcModelID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Description": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "DefResourceID": { "type": "string", "format": "int64" }, "DefResource": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "DeployedDefID": { "type": "string", "format": "int64" }, "WorkflowType": { "description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.", "type": "integer" }, "Settings": { "type": ["string", "null"] }, "Deployed": { "type": "boolean" }, "NoRule": { "type": ["object", "null"], "properties": { "Prefix": { "type": ["string", "null"] }, "StartIndex": { "type": "integer" }, "CustomLength": { "type": "integer" }, "AutoIncrement": { "type": "integer" } } }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } } } }, "Mapping": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "ListID": { "type": "string", "format": "int64" }, "Method": { "type": "integer" }, "Setting": { "type": ["string", "null"] }, "Title": { "type": ["string", "null"] }, "DefKey": { "type": ["string", "null"] }, "FieldName": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } }, "Triggers": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } } } } }, "PublicForm": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Name": { "type": ["string", "null"] }, "Desc": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "Code": { "type": ["string", "null"] }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } }, "DeleteIds": { "description": "Delete only: explicit nonempty array of unique numeric-string IDs. Unmentioned objects are retained.", "type": ["array", "null"], "items": { "type": "string" } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "kind", "input"] }, "Rules": "input.Definition.Layout must match listId and ObjectId (LayoutID). Form Type must be 1; View Type must not be 1. Update replaces the complete layout including its permissions. Setting a default View retires the previous default. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "listOperation": { "ToolName": "appbuilder_list_write", "Target": "List", "Mode": "Update", "DefinitionMember": "Metadata", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update"] }, "Metadata": { "description": "Metadata patch. Null properties preserve existing values. Status, flags, extensions and permissions are retained on Update.", "type": ["object", "null"], "properties": { "Title": { "description": "Required on Create. Omit or null on Update to retain the current title.", "type": ["string", "null"] }, "Description": { "description": "Omit or null to retain; empty string clears the description.", "type": ["string", "null"] }, "Type": { "description": "Create only: 1 = Data List, 16 = Document Library. Default 1; immutable on Update.", "type": ["integer", "null"] }, "IsVerRecord": { "type": ["boolean", "null"] }, "HasComment": { "type": ["boolean", "null"] }, "IsItemPerm": { "type": ["boolean", "null"] }, "LayoutView": { "description": "Complete LayoutView JSON string. Omit or null to retain. This property is replaced, not deep merged.", "type": ["string", "null"] }, "IconUrl": { "type": ["string", "null"] } }, "additionalProperties": false }, "Fields": { "description": "Optional field changes committed atomically with metadata. Create permits additions only. Upserts are complete field definitions; omitted fields are retained.", "type": ["object", "null"], "properties": { "Upserts": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ListID": { "type": "string", "format": "int64" }, "FieldID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "FieldName": { "description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.", "type": ["string", "null"] }, "FieldType": { "description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime.", "type": ["string", "null"] }, "FieldIndex": { "description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1.", "type": "integer" }, "DisplayName": { "description": "Unique user-facing field name within the list.", "type": ["string", "null"] }, "InternalName": { "description": "Unique field identifier within the list, used by APIs, queries, and mappings.", "type": ["string", "null"] }, "Type": { "description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.", "type": ["string", "null"] }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } } }, "Deletes": { "type": ["array", "null"], "items": { "type": "string" } } } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "input"] }, "Rules": "input.Metadata is required. Create requires Title; Type defaults to 1 (16 for Document Library). Update: null/omitted properties retain current values; empty Description/IconUrl clears. LayoutView is a complete JSON object string, replaced as a unit. Type is immutable. Status, flags, extensions and permissions are preserved. Optional Fields commit atomically; Create only adds. Mode=Update; target must exist. Read before editing and preserve all unedited target properties. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "resourceCarrier": { "provenance": "Yeeflow data-list-generator custom Form export shape; native LayoutInResources contract", "LayoutView": null, "Ext2": '{"src":true}', "ID": "LayoutID", "RefId": "LayoutID", "Resource": "JSON string", "sourcePath": "skills/yeeflow-data-list-generator/SKILL.md", "sourceSha256": "24b4b0af63c13587eca6ce1ae1496b14cd15b47c8af08556e39904cd0e41bbaa" }, "bindingPaths": ["add", "edit", "view"], "confirmedFields": { "runId": "t12-fields-e43a398d-a9e7-4477-8e24-bb9e02a15e6d", "actionRef": "5a45e60f-1ffc-4197-b362-90deaf8d1544", "bindingsPath": ".ai-builder/test-runs/shared-builder/t12/20261106-fields/t13-bindings.json", "bindingsSha256": "dcc9f757aa44b42205999d8c685eef06e4ac15434fff05d6158040385a0a6d1a", "identities": [{ "fieldId": "2118594465856741376", "fieldName": "Text10", "internalName": "T12UATText" }, { "fieldId": "2118594465856741377", "fieldName": "Decimal1", "internalName": "T12UATAmount" }] } };

// dist/adapters/uat-form.js
var asJson = (value) => {
  assertJson(value);
  return value;
};
var same = (a, b) => canonicalJson(asJson(a)) === canonicalJson(asJson(b));
function encodeForm(definition, target) {
  int64(target.applicationId, "applicationId");
  int64(target.listId, "listId");
  int64(target.objectId, "objectId");
  requireValue((target.listType === 1 || target.listType === 16) && definition.LayoutID === target.objectId && definition.Type === 1 && definition.IsDefault === false, "FormOwnerMismatch", "target/definition");
  requireValue(definition.Ext2 != null && object(definition.Ext2, "Ext2").src === true, "UnsupportedFormCarrier", "Ext2/src");
  return { applicationId: target.applicationId, listId: target.listId, kind: "Form", input: {
    Mode: "Create",
    ObjectId: target.objectId,
    Definition: { Layout: {
      ListID: target.listId,
      LayoutID: target.objectId,
      Type: 1,
      Title: definition.Title,
      LayoutView: null,
      Ext2: JSON.stringify(definition.Ext2),
      IsDefault: false,
      IsItemPerm: false,
      LayoutInResources: [{ ID: target.objectId, RefId: target.objectId, Resource: JSON.stringify(definition.LayoutView) }]
    } }
  } };
}
function encodeFormDisplay(definition, target) {
  int64(target.applicationId, "applicationId");
  int64(target.listId, "listId");
  requireValue((target.listType === 1 || target.listType === 16) && target.objectId === target.listId && definition.ListID === target.listId && definition.Type === target.listType, "FormDisplayOwnerMismatch", "target/definition");
  object(definition.LayoutView, "LayoutView");
  return { applicationId: target.applicationId, listId: target.listId, input: { Mode: "Update", Metadata: { LayoutView: JSON.stringify(definition.LayoutView) } } };
}
function decodeFormUpdateLayout(value, target) {
  const wire = object(value, "Layout");
  asJson(wire);
  const args = { applicationId: target.applicationId, listId: target.listId, kind: "Form", input: { Mode: "Update", ObjectId: target.objectId, Definition: { Layout: wire } } };
  validateFormWire(args, native_form_generated_default.formOperation.InputSchema);
  requireValue((target.listType === 1 || target.listType === 16) && wire.ListID === target.listId && wire.LayoutID === target.objectId && wire.Type === 1, "FormOwnerMismatch", "Layout");
  requireValue(typeof wire.Title === "string" && wire.IsDefault === false && typeof wire.IsItemPerm === "boolean" && typeof wire.Ext2 === "string" && Array.isArray(wire.LayoutInResources), "IncompleteFormBaseline", "Layout");
  const ext = object(JSON.parse(wire.Ext2), "Ext2");
  requireValue(ext.src === true, "UnsupportedFormCarrier", "Ext2/src");
  const indexes = wire.LayoutInResources.flatMap((v, i) => {
    const r = object(v, "LayoutInResources");
    return r.ID === target.objectId && r.RefId === target.objectId ? [i] : [];
  });
  requireValue(indexes.length === 1, "AmbiguousFormResource", "LayoutInResources");
  const resourceIndex = indexes[0], resource = object(wire.LayoutInResources[resourceIndex], "Resource");
  requireValue(typeof resource.Resource === "string", "IncompleteFormBaseline", "Resource");
  const tree = object(JSON.parse(resource.Resource), "Resource");
  asJson(tree);
  const definition = { ...structuredClone(wire), LayoutView: tree, Ext2: ext };
  return deepFreeze({ target: structuredClone(target), wire: structuredClone(wire), definition, resourceIndex });
}
function encodeFormUpdate(decoded, definition) {
  int64(decoded.target.applicationId, "applicationId");
  int64(decoded.target.listId, "listId");
  int64(decoded.target.objectId, "objectId");
  requireValue((decoded.target.listType === 1 || decoded.target.listType === 16) && definition.LayoutID === decoded.target.objectId && definition.Type === 1, "FormOwnerMismatch", "target/definition");
  const original = decodeFormUpdateLayout(decoded.wire, decoded.target);
  requireValue(same(original.definition, decoded.definition) && decoded.resourceIndex === original.resourceIndex, "BaselineCodecMismatch", "Form");
  const restored = { ...structuredClone(definition), Title: original.definition.Title, LayoutView: original.definition.LayoutView };
  requireValue(same(restored, original.definition), "FormCodecChangeOutsideTree", "definition");
  const wire = structuredClone(decoded.wire);
  if (definition.Title !== original.definition.Title) {
    requireValue(typeof definition.Title === "string" && definition.Title.trim().length > 0, "InvalidFormTitle", "Title");
    wire.Title = definition.Title;
  }
  if (!same(definition.LayoutView, original.definition.LayoutView)) {
    const resource = object(wire.LayoutInResources[decoded.resourceIndex], "Resource");
    resource.Resource = canonicalJson(asJson(definition.LayoutView));
    if (typeof wire.LayoutView === "string")
      wire.LayoutView = null;
  }
  const args = {
    applicationId: decoded.target.applicationId,
    listId: decoded.target.listId,
    kind: "Form",
    input: { Mode: "Update", ObjectId: decoded.target.objectId, Definition: { Layout: wire } }
  };
  validateFormWire(args, native_form_generated_default.formOperation.InputSchema);
  return args;
}
function validateFormWire(value, schemaValue, path = "arguments", compatibility) {
  const schema = object(schemaValue, "schema");
  const types = Array.isArray(schema.type) ? schema.type : [schema.type];
  const actual = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
  requireValue(types.includes(actual) || actual === "number" && types.includes("integer") && Number.isSafeInteger(value), "FormWireType", path);
  if (schema.enum)
    requireValue(Array.isArray(schema.enum) && schema.enum.includes(value), "FormWireEnum", path);
  if (schema.format === "int64") {
    const retainedZero = compatibility?.unchangedWorkflowDeploymentZero === true && value === "0" && path === "arguments/input/Definition/WorkflowBundle/Workflow/DeployedDefID";
    if (!retainedZero)
      int64(value, path);
  }
  if (Array.isArray(value))
    for (const [i, child] of value.entries())
      validateFormWire(child, schema.items, path + "/" + i, compatibility);
  else if (value && typeof value === "object") {
    const record = object(value, path), properties = object(schema.properties, "properties");
    for (const key of schema.required ?? [])
      requireValue(Object.hasOwn(record, key), "FormWireRequired", path + "/" + key);
    for (const [key, child] of Object.entries(record)) {
      requireValue(Object.hasOwn(properties, key), "FormWireUnknownMember", path + "/" + key);
      validateFormWire(child, properties[key], path + "/" + key, compatibility);
    }
  }
}

// dist/adapters/notification-rules.js
function decodeNotificationRules(value) {
  const rules = object(JSON.parse(value), "Rules");
  assertJson(rules);
  if (rules.Conditions !== void 0) {
    const conditions = object(rules.Conditions, "Conditions");
    if (typeof conditions.Data === "string" && conditions.Data !== "") {
      const data = JSON.parse(conditions.Data);
      requireValue(data !== null && typeof data === "object", "NotificationConditionDataInvalid", "Conditions.Data");
      assertJson(data);
      conditions.Data = data;
    }
  }
  return rules;
}

// dist/adapters/uat-notification.js
function encodeNotification(definition, target, mode, baselineWire) {
  int64(target.applicationId, "applicationId");
  int64(target.listId, "listId");
  int64(target.objectId, "objectId");
  requireValue((target.listType === 1 || target.listType === 16) && definition.ListID === target.listId && definition.ID === target.objectId && typeof definition.Title === "string" && definition.Title.trim().length > 0, "NotificationOwnerMismatch", "target/definition");
  requireValue(mode === "Update" || baselineWire === void 0, "NotificationBaselineOperationMismatch", "baseline");
  if (baselineWire)
    decodeNotification(baselineWire, target);
  const wire = { ...structuredClone(definition) };
  for (const key of ["Rules", "Receiver"]) {
    const original = baselineWire?.[key];
    const decode = key === "Rules" ? decodeNotificationRules : JSON.parse;
    wire[key] = typeof original === "string" && JSON.stringify(decode(original)) === JSON.stringify(definition[key]) ? original : JSON.stringify(definition[key]);
  }
  return { applicationId: target.applicationId, listId: target.listId, kind: "Notification", input: {
    Mode: mode,
    ObjectId: target.objectId,
    Definition: { Notification: wire }
  } };
}
function decodeNotification(value, target) {
  int64(target.applicationId, "applicationId");
  int64(target.listId, "listId");
  int64(target.objectId, "objectId");
  requireValue(target.listType === 1 || target.listType === 16, "NotificationOwnerMismatch", "target");
  const raw = object(value, "Notification");
  for (const key of ["ID", "ListID", "Title", "SendType", "Type", "From", "Subject", "Content", "Rules", "Receiver", "Status"])
    requireValue(Object.hasOwn(raw, key), "IncompleteNotificationBaseline", key);
  requireValue(int64(raw.ID) === target.objectId && int64(raw.ListID) === target.listId, "NotificationBaselineIdentityMismatch", "ID/ListID");
  requireValue(typeof raw.Rules === "string" && typeof raw.Receiver === "string", "IncompleteNotificationBaseline", "Rules/Receiver");
  return { ...structuredClone(raw), Rules: decodeNotificationRules(raw.Rules), Receiver: JSON.parse(raw.Receiver) };
}

// dist/contracts/workflow-native-codec.generated.js
var workflow_native_codec_generated_default = {
  "formatVersion": "T20-NativeCodec-1.0",
  "environment": "uat",
  "workflowType": 2,
  "coverage": "One unassociated Type2, Start-MultiAssignment-End, Request/Task input/text pages. Diagnostic identity is not a save Receipt.",
  "marker": "::brotli::",
  "rootTemplate": {
    "flowPage": [],
    "ProcModelListID": null,
    "ProcModelListSetID": null,
    "iconURL": "",
    "lineType": "rounded",
    "graphposition": {
      "x": 100,
      "y": 400,
      "width": 910,
      "height": 60
    },
    "graphzoom": 1,
    "ext": {},
    "workflowType": 2,
    "graphver": 2,
    "properties": {}
  },
  "nullableDefaults": [
    "Category",
    "Ext",
    "Settings"
  ],
  "evidence": [
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/inputs.safe.json",
      "sha256": "eb5dafbf255c1ed5de9f056aeefeed8985139dc2119832cba14afe783749b9ae"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/native.definition.json",
      "sha256": "8c11004b87dac4dd5525ed75d720d43ccfc4571b667a2a84b2a5538c28bd69df"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/save.request.json",
      "sha256": "e757744fff34ae60b25091f8a264408b7e7caf4d8f3637956b766c72d66b54cb"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/save.response.json",
      "sha256": "6d569afc2d1ccc24f58c1a81431c9ce11ff1d135f1e57093836876b4cf174db4"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/saved-component.response.json",
      "sha256": "b631cb1ed03c754164d0a0a2950d35fd06b14a8b9f8fa97dd3c57459fc9041a5"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/published-component.response.json",
      "sha256": "51117d80dc408c95380b424b7df6cc0dad74bd63d90fe5ea8cb094af0b2909a3"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/name-update.request.json",
      "sha256": "1c45b6ea50ad1ba44491dc09472445a0086520a980ea2bea31aaac72b54241c6"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/updated-component.response.json",
      "sha256": "5b4d2c791fc06191a0faa743fc5100c40d04ad9d9bf96dd5ba7ec197f10f377e"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/name-update-no-publish.request.json",
      "sha256": "56358f47cc8d049f81f633892c96cb6a39b66f84110172f0e78c820d1c927a58"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/name-update-no-publish-component.response.json",
      "sha256": "b867d3307df4a16e703d7e4dbe3f4ad7b30169bdc69ccf6f257a2bca635f9c90"
    },
    {
      "path": ".ai-builder/test-runs/shared-builder/t20/live-mcp-20261109/verification.safe.json",
      "sha256": "a7b3e3871f2b58121c2b83681c642fcb43fc4507729d5b03ac3bb7cdc4866e10"
    }
  ],
  "fixture": {
    "path": ".ai-builder/test-runs/shared-builder/t20/native-codec-20261109/native-fixture.safe.json",
    "sha256": "c4dbfe091296804fa9d6e2ab509862465d8107c62111637b51e25fb21212839a"
  }
};

// dist/adapters/uat-workflow.js
function validateCarrierShape(value, schemaValue, path) {
  assertJson(value);
  const schema = object(schemaValue, "schema"), type = String(schema.Type).toLowerCase();
  requireValue(value === null ? false : type === "object" ? typeof value === "object" && !Array.isArray(value) : type === "array" ? Array.isArray(value) : typeof value === type, "WorkflowCarrierType", path);
  if (schema.Format === "Int64")
    requireValue(typeof value === "string" && /^(?:0|-?[1-9]\d*)$/.test(value) && BigInt(value) >= -9223372036854775808n && BigInt(value) <= 9223372036854775807n, "WorkflowCarrierType", path);
  if (schema.Format === "Int32")
    requireValue(Number.isInteger(value) && Number(value) >= -2147483648 && Number(value) <= 2147483647, "WorkflowCarrierType", path);
  if (schema.ContentEncoding === "base64")
    requireValue(typeof value === "string" && /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value), "WorkflowCarrierEncoding", path);
  if (type === "object") {
    const properties = object(schema.Properties, "Properties");
    for (const [key, child] of Object.entries(object(value, path))) {
      requireValue(Object.hasOwn(properties, key), "WorkflowCarrierExtensionNotExpressible", path + "/" + key);
      validateCarrierShape(child, properties[key], path + "/" + key);
    }
  } else if (Array.isArray(value))
    value.forEach((child, i) => validateCarrierShape(child, schema.Items, path + "/" + i));
}
function validateWorkflowComponentCarrier(value, schemaValue, workflowType, path = "detail") {
  validateCarrierShape(value, schemaValue, path);
  if (path === "detail") {
    const detail = object(value, path);
    requireValue(detail.WorkflowType === workflowType, "WorkflowCarrierTypeMismatch", "WorkflowType");
    if (detail.ListID !== void 0) {
      if (workflowType === 2)
        requireValue(detail.ListID === "0", "ApprovalWorkflowListIdMustBeZero", "ListID");
      else
        int64(detail.ListID, "ListID");
    }
    if (detail.ProcModelID !== void 0)
      int64(detail.ProcModelID, "ProcModelID");
    if (detail.Key !== void 0)
      requireValue(typeof detail.Key === "string" && /^[a-zA-Z0-9_-]{1,200}$/.test(detail.Key), "WorkflowCarrierKey", "Key");
  }
}
function validateApprovalComponentCarrier(value, schemaValue, path = "detail") {
  validateWorkflowComponentCarrier(value, schemaValue, 2, path);
}
function normalizeApprovalComponentRead(value, schema) {
  assertJson(value);
  const result = structuredClone(value);
  for (const key of workflow_native_codec_generated_default.nullableDefaults)
    if (result[key] === null)
      delete result[key];
  const integer = (record, key) => {
    if (typeof record[key] !== "string")
      return;
    requireValue(/^(?:0|-?[1-9]\d*)$/.test(record[key]), "WorkflowReadInteger", key);
    const parsed = Number(record[key]);
    requireValue(Number.isInteger(parsed) && parsed >= -2147483648 && parsed <= 2147483647, "WorkflowReadInteger", key);
    record[key] = parsed;
  };
  for (const key of ["AppID", "Status", "WorkflowType"])
    integer(result, key);
  if (result.NoRule !== void 0) {
    const rule = object(result.NoRule, "NoRule");
    for (const key of ["StartIndex", "CustomLength", "AutoIncrement"])
      integer(rule, key);
  }
  validateApprovalComponentCarrier(result, schema);
  for (const key of ["Name", "Key", "ProcModelID", "DefResource", "Deployed"])
    requireValue(Object.hasOwn(result, key), "IncompleteWorkflowCarrier", key);
  requireValue(typeof result.Name === "string" && result.Name.length > 0, "WorkflowCarrierNameMissing", "Name");
  return deepFreeze(result);
}
function prepareApprovalComponentRename(baseline, name, schema) {
  requireValue(typeof name === "string" && name.trim().length > 0, "WorkflowCarrierNameMissing", "Name");
  const normalized = normalizeApprovalComponentRead(baseline, schema);
  const detail = { ...structuredClone(normalized), Name: name, Deployed: false };
  validateApprovalComponentCarrier(detail, schema);
  return deepFreeze({
    kind: "ApprovalSaveOnlyRename",
    baseline: structuredClone(baseline),
    detail,
    publicationCommand: "SaveOnly",
    formalIdentity: null,
    nativeSubmit: false
  });
}
function renameApprovalComponentCarrier(baseline, name, schema) {
  return prepareApprovalComponentRename(baseline, name, schema).detail;
}

// dist/adapters/uat-scheduled-workflow.js
function decodeScheduledWorkflowSettings(raw) {
  text(raw, "Settings");
  const value = object(JSON.parse(raw), "Settings");
  assertJson(value);
  return structuredClone(value);
}
function encodeScheduledWorkflowSettings(settings, original) {
  assertJson(settings);
  if (original !== void 0) {
    const prior = decodeScheduledWorkflowSettings(original);
    if (canonicalJson(prior) === canonicalJson(settings))
      return original;
  }
  return canonicalJson(settings);
}
function validateScheduledComponentCarrier(value, schema) {
  validateWorkflowComponentCarrier(value, schema, 3);
  const detail = object(value, "detail");
  requireValue(typeof detail.Settings === "string", "ScheduledSettingsWireStringRequired", "Settings");
  const settings = object(JSON.parse(detail.Settings), "Settings");
  assertJson(settings);
}
function renameScheduledComponentCarrier(baseline, name, schema) {
  validateScheduledComponentCarrier(baseline, schema);
  text(name, "Name");
  text(baseline.Name, "Name");
  for (const key of ["ListID", "ProcModelID", "Key", "DefResource", "WorkflowType", "Settings"])
    requireValue(Object.hasOwn(baseline, key), "IncompleteScheduledCarrier", key);
  return { ...structuredClone(baseline), Name: name };
}

// dist/adapters/uat-workflow-bundle.js
function validateWorkflowBundleCarrier(value, target, mode, schema, baseline) {
  requireValue(["Create", "Update"].includes(mode), "WorkflowBundleCarrierModeUnsupported", "Mode");
  int64(target.applicationId);
  int64(target.listId);
  requireValue([1, 16].includes(target.listType) && target.applicationId !== target.listId && target.workflowId !== target.objectId, "WorkflowBundleCarrierOutsideScope", "target");
  assertJson(value);
  const args = exact(value, ["applicationId", "listId", "kind", "input"], [], "arguments");
  const input = exact(args.input, ["Mode", "ObjectId", "Definition"], [], "input");
  const definition = exact(input.Definition, ["WorkflowBundle"], [], "Definition");
  const bundle = exact(definition.WorkflowBundle, ["Workflow", "Mapping", "Triggers"], [], "WorkflowBundle");
  const workflow = object(bundle.Workflow, "Workflow"), mapping = object(bundle.Mapping, "Mapping");
  let compatibility;
  if (workflow.DeployedDefID === "0") {
    requireValue(mode === "Update" && workflow.Deployed === false, "WorkflowBundleDeploymentSentinelInvalid", "DeployedDefID");
    requireValue(baseline?.Workflow.Deployed === false && baseline.Workflow.DeployedDefID === "0" && baseline.Workflow.WorkflowType === 1 && baseline.Workflow.ProcModelID === target.workflowId && baseline.Workflow.ListID === target.listId && baseline.Workflow.Key === target.key && baseline.Workflow.AppID === workflow.AppID && baseline.Mapping.ID === target.objectId && baseline.Mapping.ListID === target.listId && baseline.Mapping.DefKey.toUpperCase() === target.key.toUpperCase(), "WorkflowBundleDeploymentBaselineMismatch", "baseline");
    compatibility = { unchangedWorkflowDeploymentZero: true };
  }
  validateFormWire(value, schema, "arguments", compatibility);
  requireValue(args.applicationId === target.applicationId && args.listId === target.listId && args.kind === "WorkflowBundle" && input.Mode === mode && input.ObjectId === target.objectId && mapping.ID === target.objectId && mapping.ListID === target.listId && workflow.ListID === target.listId && workflow.ProcModelID === target.workflowId && workflow.WorkflowType === 1 && workflow.Key === target.key && typeof mapping.DefKey === "string" && mapping.DefKey.toUpperCase() === target.key.toUpperCase(), "WorkflowBundleCarrierIdentityMismatch", "Workflow/Mapping");
  requireValue(typeof workflow.DefResource === "string" && workflow.DefResource.length > 0 && typeof mapping.Setting === "string", "WorkflowBundleCarrierIncomplete", "DefResource/Setting");
  requireValue(Array.isArray(bundle.Triggers), "WorkflowBundleCarrierIncomplete", "Triggers");
  const ids = /* @__PURE__ */ new Set([target.objectId, target.workflowId]);
  for (const value2 of bundle.Triggers) {
    const trigger = object(value2, "Trigger");
    int64(trigger.ID);
    requireValue(!ids.has(trigger.ID) && trigger.ListID === target.listId && trigger.CategoryID === target.objectId && trigger.SendType === 16 && [1, 3, 4].includes(Number(trigger.Type)) && [0, 1].includes(Number(trigger.Status)) && trigger.From === "" && trigger.Subject === "" && trigger.Content === "" && !Object.hasOwn(trigger, "Receiver") && typeof trigger.Rules === "string", "WorkflowBundleCarrierTriggerMismatch", "Trigger");
    ids.add(trigger.ID);
    object(JSON.parse(trigger.Rules), "Rules");
  }
}
function preserveWorkflowBundleCarrier(baseline, target, schema, triggerId, title) {
  const wrap = (bundle) => ({
    applicationId: target.applicationId,
    listId: target.listId,
    kind: "WorkflowBundle",
    input: { Mode: "Update", ObjectId: target.objectId, Definition: { WorkflowBundle: bundle } }
  });
  validateWorkflowBundleCarrier(wrap(baseline), target, "Update", schema, baseline);
  requireValue(typeof title === "string" && title.trim().length > 0, "WorkflowBundleCarrierTitleInvalid", "Title");
  const next = structuredClone(baseline), matches = next.Triggers.filter((t) => t.ID === triggerId);
  requireValue(matches.length === 1 && matches[0].Title !== title, "WorkflowBundleCarrierTriggerUnresolved", "ID");
  matches[0].Title = title;
  const args = wrap(next);
  validateWorkflowBundleCarrier(args, target, "Update", schema, baseline);
  return deepFreeze(args);
}
function encodeWorkflowTriggerCandidate(trigger, originalRules) {
  assertJson(trigger);
  if (originalRules !== void 0)
    requireValue(canonicalJson(decodeNotificationRules(originalRules)) === canonicalJson(trigger.Rules), "WorkflowTriggerOriginalRulesMismatch", "Rules");
  return deepFreeze({ ...structuredClone(object(trigger, "trigger")), Rules: originalRules ?? JSON.stringify(trigger.Rules) });
}
function analyzeWorkflowBundleSaveResponse(response, target) {
  int64(target.objectId);
  int64(target.listId);
  const body = object(parseMcpBody(response), "response");
  assertJson(body);
  requireValue(Number.isSafeInteger(body.Status), "WorkflowBundleResponseStatusInvalid", "Status");
  const receipt = body.Receipt ?? null, r = receipt && typeof receipt === "object" && !Array.isArray(receipt) ? receipt : {};
  const exactMapping = body.Status === 0 && r.Kind === "WorkflowBundle" && r.ListId === target.listId && r.Deleted === false && Array.isArray(r.ObjectIds) && r.ObjectIds.length === 1 && r.ObjectIds[0] === target.objectId && Array.isArray(r.DeletedIds) && r.DeletedIds.length === 0;
  return deepFreeze({
    status: body.Status !== 0 ? "Failed" : exactMapping ? "MappingIdentityObserved" : "Unknown",
    callAcknowledged: body.Status === 0,
    actualStatus: body.Status,
    mappingIdentity: exactMapping ? target.objectId : null,
    workflowIdentity: null,
    receipt,
    partialReceipts: Array.isArray(body.PartialReceipts) ? body.PartialReceipts : [],
    rawResponse: structuredClone(body),
    published: false,
    autoReplay: false
  });
}

// dist/adapters/uat-public-form.js
function decodePublicForm(value, target) {
  requireValue(target.listType === 1, "PublicFormScopeUnsupported", "target.listType");
  const wire = structuredClone(object(value, "PublicForm"));
  requireValue(wire.ID === target.objectId && wire.ListID === target.listId && wire.Type === 0 && typeof wire.Status === "number" && [0, 1, 2].includes(wire.Status) && typeof wire.Name === "string" && wire.Name.length > 0 && typeof wire.Desc === "string" && typeof wire.Resource === "string" && typeof wire.Ext === "string", "IncompletePublicFormBaseline", "PublicForm");
  int64(wire.ID);
  int64(wire.ListID);
  const Resource = object(JSON.parse(wire.Resource), "Resource"), Ext = object(JSON.parse(wire.Ext), "Ext");
  requireValue(Array.isArray(Resource.children), "IncompletePublicFormResource", "Resource");
  return { wire, definition: { ...wire, ID: target.objectId, ListID: target.listId, Type: 0, Status: wire.Status, Name: wire.Name, Desc: wire.Desc, Resource, Ext } };
}
function encodePublicForm(definition, target, operation, baseline) {
  int64(target.applicationId, "applicationId");
  int64(target.listId, "listId");
  int64(target.objectId, "objectId");
  requireValue(target.listType === 1 && definition.RefId === target.listId, "PublicFormScopeOrReferenceMismatch", "target/RefId");
  requireValue(definition.ID === target.objectId && definition.ListID === target.listId && definition.Type === 0 && [0, 1, 2].includes(definition.Status), "PublicFormIdentityOrStatusMismatch", "PublicForm");
  requireValue(operation === "Create" ? !baseline : !!baseline && baseline.definition.ID === target.objectId && baseline.definition.ListID === target.listId, "MissingPublicFormBaseline", "baseline");
  const wire = { ...baseline?.wire ?? {}, ...structuredClone(definition) };
  for (const key of ["Resource", "Ext"])
    wire[key] = baseline && canonicalJson(definition[key]) === canonicalJson(baseline.definition[key]) ? baseline.wire[key] : JSON.stringify(definition[key]);
  return { applicationId: target.applicationId, listId: target.listId, kind: "PublicForm", input: { Mode: operation, ObjectId: target.objectId, Definition: { PublicForm: wire } } };
}

// dist/adapters/uat-basic-list.js
function encodeBasicList(definition, target) {
  int64(target.applicationId, "applicationId");
  int64(target.listId, "listId");
  int64(target.objectId, "objectId");
  requireValue(target.listType === 1 && target.objectId === target.listId && definition.ListID === target.listId && definition.Type === 1, "IdentityMismatch", "BasicList");
  if (definition.Fields !== void 0) {
    requireValue(Array.isArray(definition.Fields) && definition.Fields.length > 0, "EmptyBasicListFields", "Fields");
    const ids = /* @__PURE__ */ new Set(), names = /* @__PURE__ */ new Set(), internalNames = /* @__PURE__ */ new Set(), indexes = /* @__PURE__ */ new Set();
    for (const field of definition.Fields) {
      int64(field.FieldID, "FieldID");
      text(field.FieldName, "FieldName");
      text(field.InternalName, "InternalName");
      requireValue(field.ListID === void 0 || field.ListID === target.listId, "FieldOwnerMismatch", "ListID");
      requireValue(Number.isSafeInteger(field.FieldIndex) && field.FieldIndex > 0 && typeof field.FieldType === "string" && field.FieldType.length > 0 && typeof field.Type === "string" && field.Type.length > 0 && Number.isInteger(field.Status) && typeof field.IsSystem === "boolean" && typeof field.IsUnique === "boolean", "InvalidBasicListField", "Fields");
      const indexKey = field.FieldType + ":" + field.FieldIndex;
      requireValue(!ids.has(field.FieldID) && !names.has(field.FieldName) && !internalNames.has(field.InternalName) && !indexes.has(indexKey), "DuplicateBasicListFieldIdentity", "Fields");
      ids.add(field.FieldID);
      names.add(field.FieldName);
      internalNames.add(field.InternalName);
      indexes.add(indexKey);
    }
  }
  return { applicationId: target.applicationId, listId: target.listId, input: {
    Mode: "Create",
    Metadata: { Type: 1, Title: definition.Title, Description: definition.Description },
    ...definition.Fields ? { Fields: { Upserts: definition.Fields.map((f) => ({
      ListID: target.listId,
      FieldID: f.FieldID,
      FieldName: f.FieldName,
      FieldType: f.FieldType,
      FieldIndex: f.FieldIndex,
      DisplayName: f.DisplayName,
      InternalName: f.InternalName,
      Type: f.Type,
      Status: f.Status,
      IsSystem: f.IsSystem,
      IsUnique: f.IsUnique,
      DefaultValue: f.DefaultValue ?? null,
      Rules: JSON.stringify(f.Rules)
    })) } } : {}
  } };
}

// dist/contracts/app-native-read-shapes.generated.js
var app_native_read_shapes_generated_default = { "formatVersion": "T18-AppNativeReadShapes-1.0", "nullableTextPaths": { "Group": ["Code", "Description"], "Metadata": ["Code", "Description", "Metadatas/*/Code", "Metadatas/*/Description"], "Tag": ["Description"] }, "nullableJsonPaths": { "Metadata": ["Ext", "Metadatas/*/Ext"], "Tag": ["Ext", "Tags/*/Ext"] }, "int32ReadStrings": "Canonical signed Int32 only; decode by reflected Format=Int32, preserve raw wire; never decode Int64 IDs or dynamic JSON" };

// dist/contracts/native-app.generated.js
var native_app_generated_default = { "formatVersion": "1.0", "task": "T18", "endpoint": "disabled:test-endpoint", "adapterBinding": "codex-native-app-t18-v1", "tools": [{ "name": "mcp__yeeflow_mcp__appbuilder_application_get", "description": "Gets an App Builder application by ID.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_application_get(args: { applicationId: string; }): Promise<CallToolResult<{ Data?: {\n  // Application description.\n  Description?: string | null;\n  // Application ID.\n  ID?: string;\n  // Application icon URL.\n  IconUrl?: string | null;\n  // Serialized application layout configuration.\n  LayoutView?: string | null;\n  // Application permissions.\n  Perms?: Array<{\n  // Permission flags: 1 = Read, 2 = Write, 4 = Manage.\n  Perm?: number;\n  // ID of the permission subject identified by PermType.\n  PermObjID?: string;\n  // Permission subject type: 1 = User, 2 = Organization, 3 = Group.\n  PermType?: number;\n}> | null;\n  // Themes available to the application.\n  Themes?: Array<{\n  Config?: string | null;\n  Description?: string | null;\n  Ext?: string | null;\n  // Theme ID. Use GlobalStyle_bd3334deb556 when Type is 0; otherwise, use a GUID in xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx format.\n  ID?: string | null;\n  Name?: string | null;\n  // Theme type: 0 = Master, 1 = Control.\n  Type?: number;\n}> | null;\n  // Application title.\n  Title?: string | null;\n  // Workspace ID containing the application.\n  WorkspaceID?: string | null;\n} | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```" }, { "name": "mcp__yeeflow_mcp__appbuilder_resource_contract", "description": 'Returns the static JSON array item contract required by appbuilder_resource_save for a resource type. It does not depend on application data, so it is available when the application has no resources.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_resource_contract(args: { resourceType: "Theme" | "Component" | "Group" | "Credential" | "Tag" | "Metadata" | "Connection"; }): Promise<CallToolResult<{ PayloadProperty: string | null; PayloadType: string | null; Schema: unknown; Type: string | null; }>>; };\n```' }, { "name": "mcp__yeeflow_mcp__appbuilder_resource_get", "description": 'Gets all resources of one type in an App Builder application. The response data is a JSON array.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_resource_get(args: { applicationId: string; resourceType: "Theme" | "Component" | "Group" | "Credential" | "Tag" | "Metadata" | "Connection"; }): Promise<CallToolResult<{ Data?: Array<unknown> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```' }, { "name": "mcp__yeeflow_mcp__appbuilder_resource_save", "description": 'Creates or saves a batch of App Builder resources. items must be a JSON array. For creation, first call appbuilder_resource_contract; it is available even when no resource exists. For updates, first call appbuilder_resource_get and preserve fields not being changed. When deleteMissing is true, existing resources missing from items are deleted; the default is false.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_resource_save(args: { applicationId: string; deleteMissing?: boolean; items: Array<{ [key: string]: unknown; }>; resourceType: "Theme" | "Component" | "Group" | "Credential" | "Tag" | "Metadata" | "Connection"; }): Promise<CallToolResult<{ Data?: boolean; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```' }, { "name": "mcp__yeeflow_mcp__appbuilder_workspace_application_create", "description": "Creates or updates an application by application.ID. A missing ID is generated, and the final ID is returned. Existing themes are kept unless DeleteMissing is true.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_workspace_application_create(args: {\n  // Application definition. Title is required; an existing ID updates the application, while an omitted ID creates it.\n  application: {\n  DeleteMissing?: boolean;\n  // Application description.\n  Description?: string | null;\n  // Application ID.\n  ID?: string;\n  // Application icon URL.\n  IconUrl?: string | null;\n  // Serialized application layout configuration.\n  LayoutView?: string | null;\n  // Application permissions.\n  Perms?: Array<{\n  // Permission flags: 1 = Read, 2 = Write, 4 = Manage.\n  Perm?: number;\n  // ID of the permission subject identified by PermType.\n  PermObjID?: string;\n  // Permission subject type: 1 = User, 2 = Organization, 3 = Group.\n  PermType?: number;\n}> | null;\n  // Themes available to the application.\n  Themes?: Array<{\n  Config?: string | null;\n  Description?: string | null;\n  Ext?: string | null;\n  // Theme ID. Use GlobalStyle_bd3334deb556 when Type is 0; otherwise, use a GUID in xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx format.\n  ID?: string | null;\n  Name?: string | null;\n  // Theme type: 0 = Master, 1 = Control.\n  Type?: number;\n}> | null;\n  // Application title.\n  Title?: string | null;\n  // Workspace ID containing the application.\n  WorkspaceID?: string | null;\n};\n  // Target workspace ID.\n  workspaceId: string;\n}): Promise<CallToolResult<{ Data?: string | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```" }, { "name": "mcp__yeeflow_mcp__appbuilder_workspace_application_list", "description": "Lists applications in one App Builder workspace. keywords is optional.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_workspace_application_list(args: { keywords?: string; workspaceId: string; }): Promise<CallToolResult<{ Data?: Array<{ Description?: string | null; ID?: string | null; IconUrl?: string | null; Status?: number; Title?: string | null; }> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```" }, { "name": "mcp__yeeflow_mcp__workspace_list", "description": "Lists the current user's workspaces.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__workspace_list(args: { [key: string]: unknown; }): Promise<CallToolResult<{ Data?: Array<{ Category?: string | null; Created?: string; CreatedBy?: string; Description?: string | null; ID?: string | null; IsItemPerm?: boolean; Modified?: string; ModifiedBy?: string; Owners?: Array<unknown> | null; Perm?: number; Settings?: string | null; SortIndex?: number; Status?: number; TenantID?: string; Title?: string | null; }> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```" }], "staticContracts": { "Theme": { "Type": "Theme", "PayloadProperty": "items", "PayloadType": "AppThemeInfo", "Schema": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "String", "Description": "Theme ID. Use GlobalStyle_bd3334deb556 when Type is 0; otherwise, use a GUID in xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx format." }, "Type": { "Type": "number", "Format": "Int32", "Description": "Theme type: 0 = Master, 1 = Control." }, "Name": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "Config": { "Type": "string", "Format": "String" }, "Ext": { "Type": "string", "Format": "String" } } } } }, "Group": { "Type": "Group", "PayloadProperty": "items", "PayloadType": "ListGroupInfo", "Schema": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "Code": { "Type": "string", "Format": "String" }, "Name": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" } } } } }, "Metadata": { "Type": "Metadata", "PayloadProperty": "items", "PayloadType": "MetadataCategoryInfo", "Schema": { "Type": "array", "Items": { "Type": "object", "Properties": { "CategoryID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "Name": { "Type": "string", "Format": "String" }, "Code": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "Ext": { "Type": "string", "Format": "String" }, "Status": { "Type": "number", "Format": "Int32" }, "Metadatas": { "Type": "array", "Items": { "Type": "object", "Properties": { "Order": { "Type": "number", "Format": "Int32" }, "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "ParentID": { "Type": "string", "Format": "Int64" }, "Name": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "Code": { "Type": "string", "Format": "String" }, "Ext": { "Type": "string", "Format": "String" }, "Status": { "Type": "number", "Format": "Int32" } } } } } } } }, "Tag": { "Type": "Tag", "PayloadProperty": "items", "PayloadType": "TagCategoryInfo", "Schema": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "Name": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "Ext": { "Type": "string", "Format": "String" }, "Status": { "Type": "number", "Format": "Int32" }, "Tags": { "Type": "array", "Items": { "Type": "object", "Properties": { "TagID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "TagName": { "Type": "string", "Format": "String" }, "Ext": { "Type": "string", "Format": "String" }, "Status": { "Type": "number", "Format": "Int32" }, "TargetTagIDs": { "Type": "array", "Items": { "Type": "string", "Format": "Int64" } } } } } } } } }, "Component": { "Type": "Component", "PayloadProperty": "items", "PayloadType": "AppComponentInfo", "Schema": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "String", "Description": "Component ID as a GUID in xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx format." }, "Type": { "Type": "string", "Format": "String", "Description": 'Component type: "0" = List, "1" = Form.' }, "Name": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "Ext": { "Type": "string", "Format": "String" }, "Config": { "Type": "string", "Format": "String" } } } } }, "Connection": { "Type": "Connection", "PayloadProperty": "items", "PayloadType": "ConnectionInfo", "Schema": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "Type": { "Type": "number", "Format": "Int32", "Description": "Connection type: 0 Akmii; 1 AzureAIDocRecognition; 2 Outlook; 3 Teams; 4 AdobeSign; 5 ChatGPT; 6 OpenAI; 7 DocuSign; 8 PandaDoc; 9 AzureOpenAI; 10 HTTPAPI; 11 OAuth2_0_API; 12 GoogleGeminiAI; 13 AnthropicClaudeAI; 14 ByteDanceDoubaoAI; 15 AliyunQwenAI; 16 DeepSeekAI; 17 CustomAI; 99 Yeeflow; 100 YeeOffice." }, "Name": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "Config": { "Type": "any", "Description": "Dynamic JSON; follow the product contract for its value shape." }, "Status": { "Type": "number", "Format": "Int32", "Description": "Connection status: 0 UnConnected; 1 Connected; 2 Failed; 4 Disabled; 5 Expired." } } } } }, "Credential": { "Type": "Credential", "PayloadProperty": "items", "PayloadType": "AppCredentialInfo", "Schema": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "OAuthUserID": { "Type": "string", "Format": "Int64" }, "Name": { "Type": "string", "Format": "String" }, "OwnerName": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "AppType": { "Type": "number", "Format": "Int32" }, "ClientID": { "Type": "string", "Format": "String" }, "Status": { "Type": "number", "Format": "Int32" }, "AccessTokenLifetime": { "Type": "number", "Format": "Int32" }, "ExpiresAt": { "Type": "string", "Format": "DateTime" }, "IconUrl": { "Type": "string", "Format": "String" }, "RedirectUris": { "Type": "array", "Items": { "Type": "string", "Format": "String" } }, "Scopes": { "Type": "string", "Format": "String" }, "ExtData": { "Type": "string", "Format": "String" }, "Ver": { "Type": "number", "Format": "Int32" } } } } } }, "safety": { "formalAppIdentity": "unconfirmed-appID-listSetID", "nativeSubmit": false, "issueId": "AUTO-008", "groupMembers": "not-provided", "permissionGrants": false, "secrets": "host-owned", "themeMasterId": "GlobalStyle_bd3334deb556" }, "sources": { "resources/schemas/app/app-info/schema.json": "a7996f2290a768108ead7403006d6182d26c65974610f88b1c9aec4740066141", "resources/schemas/app/appearance/schema.json": "70dfdb9b68855512619ca4284fafd580357b6785ebe6b44bc708215e0d996ccb", "resources/schemas/app/menus/schema.json": "4ed6492e281d74547016e350cb6647cd4eb0e56b377cc7d6a1c84f7dfb1eeffb", "resources/schemas/app/styles/schema.json": "4a15ccbe9adbd0d078f7633040952b9cd2ef19af2ba54627a8483b9460712f6a", "resources/schemas/app/user-groups/schema.json": "48bee858f02ae9f6d6548ee67d580dbe3c17dba13cd06f637adcb8321c16f492", "resources/schemas/app/metadata/schema.json": "a484c1be7cbb0630d0e410d32a2488710bd805efdd5f6c69655b40e9cb2f6769", "resources/schemas/app/tags/schema.json": "62dd28be123c43b26bb0903ca7bb437d9fe081aee1d112792a1ecc7ce1f5562a", "src/Akmii.AIBuilder.Engine/HostServices/AppDefinition.cs": "7bbe454a4bb4492e06aac0235d6e5003d2a64622692f588d04dd4473f24e5a39", "src/Akmii.AIBuilder.Engine/Context/Agents/App/Definitions/AppMenusDefinition.cs": "e1689fa3b7abca361dc4f24d8ee7dcf6f5f09e5b3892bc6726e90f638b090013", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/App/AppSettingsBatchPersistence.Layout.cs": "11d3eda17e2f0cf62e6dd155b12b9e0265a048e044a7b9f0f1a2fe6f93e32c0c", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/App/AppSharedSettingsBatch.cs": "d7dd656d75d21ebf039ad055b15bdad48d9b468d2f0500f018234915cc2b4bb2", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/App/AppSharedResources.cs": "9a7264587f76057af2da302efe0d8232a4ef210af3b68c401b808e2798f1e100", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/App/AppAppearanceAssembly.cs": "9dd9f2422a760ce5f86172caa60d68c54555f3ef16608322ddbb9daa60e325fd", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/App/AppMenusAssembly.cs": "f0be4600333833a4c17d11edd716f6d2e35c4aea63b75784f4a2fef86f52979a" }, "resourceHashes": { "schemas/app/app-info/schema.json": "a7996f2290a768108ead7403006d6182d26c65974610f88b1c9aec4740066141", "schemas/app/appearance/schema.json": "70dfdb9b68855512619ca4284fafd580357b6785ebe6b44bc708215e0d996ccb", "schemas/app/menus/schema.json": "4ed6492e281d74547016e350cb6647cd4eb0e56b377cc7d6a1c84f7dfb1eeffb", "schemas/app/styles/schema.json": "4a15ccbe9adbd0d078f7633040952b9cd2ef19af2ba54627a8483b9460712f6a", "schemas/app/user-groups/schema.json": "48bee858f02ae9f6d6548ee67d580dbe3c17dba13cd06f637adcb8321c16f492", "schemas/app/metadata/schema.json": "a484c1be7cbb0630d0e410d32a2488710bd805efdd5f6c69655b40e9cb2f6769", "schemas/app/tags/schema.json": "62dd28be123c43b26bb0903ca7bb437d9fe081aee1d112792a1ecc7ce1f5562a" } };

// dist/adapters/uat-app.js
var json2 = (value) => {
  assertJson(value);
  return value;
};
var same2 = (a, b) => a === b || a !== void 0 && b !== void 0 && canonicalJson(json2(a)) === canonicalJson(json2(b));
function carrier(value, rawSchema, path, category) {
  const schema = object(rawSchema, "schema"), type = String(schema.Type);
  const memberPath = path.replace(/^(?:items|baseline)\/\d+\//, "").replace(/\/\d+(?=\/|$)/g, "/*");
  const nullable = app_native_read_shapes_generated_default.nullableTextPaths[category];
  if (value === null && type === "string" && schema.Format === "String" && nullable?.includes(memberPath))
    return;
  const nullableJson = app_native_read_shapes_generated_default.nullableJsonPaths[category];
  if (value === null && type === "string" && schema.Format === "String" && nullableJson?.includes(memberPath))
    return;
  requireValue(type === "any" || (type === "array" ? Array.isArray(value) : type === "object" ? value !== null && typeof value === "object" && !Array.isArray(value) : typeof value === type), "AppWireType", path);
  if (schema.Format === "Int64")
    int64(value, path);
  if (schema.Format === "Int32")
    requireValue(Number.isInteger(value) && Number(value) >= -2147483648 && Number(value) <= 2147483647, "AppWireInt32", path);
  if (Array.isArray(value))
    value.forEach((v, i) => carrier(v, schema.Items, path + "/" + i, category));
  else if (type === "object") {
    const properties = object(schema.Properties, "properties");
    for (const [key, v] of Object.entries(object(value, path))) {
      requireValue(Object.hasOwn(properties, key), "AppWireUnknownMember", path + "/" + key);
      carrier(json2(v), properties[key], path + "/" + key, category);
    }
  }
}
function decodeAppBaseline(wireValue, identity, responseHash) {
  const wire = structuredClone(object(wireValue, "Data"));
  requireValue(wire.ID === identity.applicationId && wire.WorkspaceID === identity.workspaceId && typeof wire.Title === "string", "AppBaselineOwnerMismatch", "Data");
  const definition = { ...wire };
  if (typeof wire.LayoutView === "string")
    definition.LayoutView = json2(object(JSON.parse(wire.LayoutView), "LayoutView"));
  else
    requireValue(wire.LayoutView === void 0 || wire.LayoutView === null, "AppLayoutEncodingMismatch", "LayoutView");
  return { identity: structuredClone(identity), definition, wire, responseHash, complete: true, source: "IndependentMcpRead" };
}
function encodeApp(prepared, baseline) {
  requireValue(!Array.isArray(prepared.definition) && ["Info", "Appearance", "Menus", "Css"].includes(prepared.category), "WrongAppCodecCategory", "category");
  const definition = prepared.definition;
  requireValue(prepared.operation === "Create" ? !baseline && !prepared.identity && !Object.hasOwn(definition, "ID") : !!baseline && !!prepared.identity && same2(prepared.identity, baseline.identity) && same2(prepared.baseline, baseline.definition) && definition.ID === prepared.identity.applicationId, "AppCodecIdentityMismatch", "baseline");
  const wire = { ...structuredClone(baseline?.wire ?? {}), ...structuredClone(definition) };
  if (Object.hasOwn(definition, "LayoutView"))
    wire.LayoutView = baseline && same2(definition.LayoutView, baseline.definition.LayoutView) ? baseline.wire.LayoutView : definition.LayoutView === null ? null : JSON.stringify(definition.LayoutView);
  exact(wire, ["Title", "WorkspaceID"], ["ID", "Description", "IconUrl", "LayoutView", "Perms", "Themes"], "application");
  requireValue(wire.WorkspaceID === prepared.workspaceId && typeof wire.Title === "string" && wire.Title.trim().length > 0, "AppCodecWorkspaceMismatch", "WorkspaceID");
  for (const key of ["Description", "IconUrl", "LayoutView"])
    requireValue(wire[key] === void 0 || wire[key] === null || typeof wire[key] === "string", "AppWireType", key);
  if (Object.hasOwn(wire, "ID"))
    int64(wire.ID);
  if (wire.Perms !== void 0 && wire.Perms !== null) {
    requireValue(Array.isArray(wire.Perms), "AppWireType", "Perms");
    for (const raw of wire.Perms) {
      const perm = exact(raw, ["Perm", "PermType", "PermObjID"], [], "Perms");
      int64(perm.PermObjID);
      requireValue(typeof perm.Perm === "number" && [1, 2, 4].includes(perm.Perm) && typeof perm.PermType === "number" && [1, 2, 3].includes(perm.PermType), "AppWirePermissionLevel", "Perms");
    }
  }
  if (wire.Themes !== void 0 && wire.Themes !== null) {
    requireValue(Array.isArray(wire.Themes), "AppWireType", "Themes");
    for (const raw of wire.Themes) {
      const theme = exact(raw, [], ["ID", "Type", "Name", "Description", "Config", "Ext"], "Themes");
      for (const key of ["ID", "Name", "Description", "Config", "Ext"])
        requireValue(theme[key] === void 0 || theme[key] === null || typeof theme[key] === "string", "AppWireType", "Themes/" + key);
      requireValue(theme.Type === void 0 || theme.Type === 0 || theme.Type === 1, "AppWireThemeType", "Themes/Type");
    }
  }
  if (baseline)
    for (const key of ["Perms", "Themes"])
      requireValue(same2(wire[key] ?? null, baseline.wire[key] ?? null), "AppUnapprovedPermissionOrThemeChange", key);
  else
    requireValue(!Object.hasOwn(wire, "Perms") && !Object.hasOwn(wire, "Themes") && !Object.hasOwn(wire, "LayoutView"), "AppCreateShellOnly", "application");
  return json2({ workspaceId: prepared.workspaceId, application: wire });
}
function strings(record, properties, baseline, domain) {
  for (const key of ["Config", "Ext"])
    if (Object.hasOwn(record, key) && properties[key] && object(properties[key], key).Type === "string")
      record[key] = baseline && domain && same2(record[key], domain[key]) ? baseline[key] : typeof record[key] === "string" || record[key] === null ? record[key] : JSON.stringify(record[key]);
}
function nativeReadScalars(value, rawSchema, path) {
  const schema = object(rawSchema, "schema");
  if (schema.Format === "Int32") {
    let numeric = value;
    if (typeof value === "string") {
      requireValue(/^(?:0|[1-9][0-9]*|-[1-9][0-9]*)$/.test(value) && value.length <= 11, "AppNativeInt32Read", path);
      numeric = Number(value);
    }
    requireValue(typeof numeric === "number" && Number.isInteger(numeric) && numeric >= -2147483648 && numeric <= 2147483647, "AppNativeInt32Read", path);
    return numeric;
  }
  if (schema.Type === "array" && Array.isArray(value))
    return value.map((v, index) => nativeReadScalars(v, schema.Items, path + "/" + index));
  if (schema.Type === "object" && value !== null && typeof value === "object" && !Array.isArray(value)) {
    const properties = object(schema.Properties, "properties"), result = structuredClone(value);
    for (const [key, v] of Object.entries(result))
      if (properties[key])
        result[key] = nativeReadScalars(v, properties[key], path + "/" + key);
    return result;
  }
  return structuredClone(value);
}
function decodeAppResourceBaseline(category, value) {
  requireValue(["Theme", "Group", "Metadata", "Tag"].includes(category) && Array.isArray(value), "IncompleteAppResourceBaseline", "Data");
  const wire = structuredClone(value).map((v) => {
    assertJson(v);
    return object(v, "item");
  });
  const definition = nativeReadScalars(json2(wire), native_app_generated_default.staticContracts[category].Schema, "baseline");
  if (category === "Theme")
    for (const item of definition.filter((v) => v.Type === 0))
      for (const key of ["Config", "Ext"]) {
        requireValue(typeof item[key] === "string", "AppThemeEncodingMismatch", key);
        item[key] = json2(object(JSON.parse(item[key]), key));
      }
  return { category, wire, definition };
}
function encodeAppResources(prepared, baseline, mode = "FullBatch") {
  requireValue(prepared.operation === "Update" && prepared.identity && Array.isArray(prepared.definition) && prepared.category === baseline.category && same2(prepared.baseline, baseline.definition), "AppResourceCodecMismatch", "baseline");
  requireValue(same2(decodeAppResourceBaseline(baseline.category, baseline.wire).definition, baseline.definition), "AppResourceBaselineDefinitionMismatch", "baseline");
  requireValue(mode === "FullBatch" || mode === "ChangedOnly", "AppResourceWriteMode", "mode");
  if (mode === "FullBatch")
    carrier(nativeReadScalars(json2(baseline.wire), native_app_generated_default.staticContracts[baseline.category].Schema, "baseline"), native_app_generated_default.staticContracts[baseline.category].Schema, "baseline", baseline.category);
  const category = baseline.category, idKey = category === "Metadata" ? "CategoryID" : "ID", items = structuredClone(mode === "ChangedOnly" ? appResourceWriteItems(prepared) : prepared.definition);
  for (const record of items) {
    const index = baseline.wire.findIndex((v) => v[idKey] === record[idKey]);
    const properties = object(native_app_generated_default.staticContracts[category].Schema.Items.Properties, "properties");
    strings(record, properties, baseline.wire[index], baseline.definition[index]);
    const nested = category === "Metadata" ? "Metadatas" : category === "Tag" ? "Tags" : void 0;
    if (nested) {
      const childProperties = object(object(object(properties[nested], nested).Items, "items").Properties, "properties");
      for (const raw of record[nested])
        strings(object(raw, "item"), childProperties);
    }
  }
  carrier(json2(items), native_app_generated_default.staticContracts[category].Schema, "items", category);
  return json2({ applicationId: prepared.identity.applicationId, resourceType: category, items, deleteMissing: false });
}

// dist/contracts/native-document-library.generated.js
var native_document_library_generated_default = { "version": "1.0", "task": "T19", "endpoint": "disabled:test-endpoint", "adapterBinding": "codex-native-document-library-v1", "createOperation": { "ToolName": "appbuilder_list_write", "Target": "List", "Mode": "Create", "DefinitionMember": "Metadata", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update"] }, "Metadata": { "description": "Metadata patch. Null properties preserve existing values. Status, flags, extensions and permissions are retained on Update.", "type": ["object", "null"], "properties": { "Title": { "description": "Required on Create. Omit or null on Update to retain the current title.", "type": ["string", "null"] }, "Description": { "description": "Omit or null to retain; empty string clears the description.", "type": ["string", "null"] }, "Type": { "description": "Create only: 1 = Data List, 16 = Document Library. Default 1; immutable on Update.", "type": ["integer", "null"] }, "IsVerRecord": { "type": ["boolean", "null"] }, "HasComment": { "type": ["boolean", "null"] }, "IsItemPerm": { "type": ["boolean", "null"] }, "LayoutView": { "description": "Complete LayoutView JSON string. Omit or null to retain. This property is replaced, not deep merged.", "type": ["string", "null"] }, "IconUrl": { "type": ["string", "null"] } }, "additionalProperties": false }, "Fields": { "description": "Optional field changes committed atomically with metadata. Create permits additions only. Upserts are complete field definitions; omitted fields are retained.", "type": ["object", "null"], "properties": { "Upserts": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ListID": { "type": "string", "format": "int64" }, "FieldID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "FieldName": { "description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.", "type": ["string", "null"] }, "FieldType": { "description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime.", "type": ["string", "null"] }, "FieldIndex": { "description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1.", "type": "integer" }, "DisplayName": { "description": "Unique user-facing field name within the list.", "type": ["string", "null"] }, "InternalName": { "description": "Unique field identifier within the list, used by APIs, queries, and mappings.", "type": ["string", "null"] }, "Type": { "description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.", "type": ["string", "null"] }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } } }, "Deletes": { "type": ["array", "null"], "items": { "type": "string" } } } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "input"] }, "Rules": "input.Metadata is required. Create requires Title; Type defaults to 1 (16 for Document Library). Update: null/omitted properties retain current values; empty Description/IconUrl clears. LayoutView is a complete JSON object string, replaced as a unit. Type is immutable. Status, flags, extensions and permissions are preserved. Optional Fields commit atomically; Create only adds. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "updateOperation": { "ToolName": "appbuilder_list_write", "Target": "List", "Mode": "Update", "DefinitionMember": "Metadata", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update"] }, "Metadata": { "description": "Metadata patch. Null properties preserve existing values. Status, flags, extensions and permissions are retained on Update.", "type": ["object", "null"], "properties": { "Title": { "description": "Required on Create. Omit or null on Update to retain the current title.", "type": ["string", "null"] }, "Description": { "description": "Omit or null to retain; empty string clears the description.", "type": ["string", "null"] }, "Type": { "description": "Create only: 1 = Data List, 16 = Document Library. Default 1; immutable on Update.", "type": ["integer", "null"] }, "IsVerRecord": { "type": ["boolean", "null"] }, "HasComment": { "type": ["boolean", "null"] }, "IsItemPerm": { "type": ["boolean", "null"] }, "LayoutView": { "description": "Complete LayoutView JSON string. Omit or null to retain. This property is replaced, not deep merged.", "type": ["string", "null"] }, "IconUrl": { "type": ["string", "null"] } }, "additionalProperties": false }, "Fields": { "description": "Optional field changes committed atomically with metadata. Create permits additions only. Upserts are complete field definitions; omitted fields are retained.", "type": ["object", "null"], "properties": { "Upserts": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ListID": { "type": "string", "format": "int64" }, "FieldID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "FieldName": { "description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.", "type": ["string", "null"] }, "FieldType": { "description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime.", "type": ["string", "null"] }, "FieldIndex": { "description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1.", "type": "integer" }, "DisplayName": { "description": "Unique user-facing field name within the list.", "type": ["string", "null"] }, "InternalName": { "description": "Unique field identifier within the list, used by APIs, queries, and mappings.", "type": ["string", "null"] }, "Type": { "description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.", "type": ["string", "null"] }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } } }, "Deletes": { "type": ["array", "null"], "items": { "type": "string" } } } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "input"] }, "Rules": "input.Metadata is required. Create requires Title; Type defaults to 1 (16 for Document Library). Update: null/omitted properties retain current values; empty Description/IconUrl clears. LayoutView is a complete JSON object string, replaced as a unit. Type is immutable. Status, flags, extensions and permissions are preserved. Optional Fields commit atomically; Create only adds. Mode=Update; target must exist. Read before editing and preserve all unedited target properties. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "operations": { "Fields": { "ToolName": "appbuilder_list_fields_write", "Target": "Fields", "Mode": "Create", "DefinitionMember": "Fields", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update", "Delete"] }, "Fields": { "description": "Explicit Upserts and Deletes. Create only adds; Update allows mixed changes; Delete accepts only Deletes. Upserts contain complete field definitions.", "type": ["object", "null"], "properties": { "Upserts": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ListID": { "type": "string", "format": "int64" }, "FieldID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "FieldName": { "description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.", "type": ["string", "null"] }, "FieldType": { "description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime.", "type": ["string", "null"] }, "FieldIndex": { "description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1.", "type": "integer" }, "DisplayName": { "description": "Unique user-facing field name within the list.", "type": ["string", "null"] }, "InternalName": { "description": "Unique field identifier within the list, used by APIs, queries, and mappings.", "type": ["string", "null"] }, "Type": { "description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.", "type": ["string", "null"] }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } } }, "Deletes": { "type": ["array", "null"], "items": { "type": "string" } } } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "input"] }, "Rules": "input.Fields must contain changes. Upserts are complete fields with matching ListID, FieldID, FieldName, FieldType, FieldIndex, InternalName, DisplayName and Type. Read existing fields first. Unmentioned fields are retained. System fields cannot be edited. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "View": { "ToolName": "appbuilder_list_object_write", "Target": "View", "Mode": "Update", "DefinitionMember": "Layout", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "kind": { "type": "string", "enum": ["View", "Form", "Notification", "WorkflowBundle", "PublicForm"] }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update", "Delete"] }, "ObjectId": { "description": "Required for Create/Update. ID must match the definition. Omit on Delete.", "type": ["string", "null"] }, "Definition": { "description": "Complete target object. Supply exactly one matching member: Layout, Notification, WorkflowBundle or PublicForm. Omit on Delete. WorkflowBundle requires the complete Triggers array, including [] to clear triggers. Publishing is separate.", "type": ["object", "null"], "properties": { "Layout": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "Notification": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } }, "WorkflowBundle": { "type": ["object", "null"], "properties": { "Workflow": { "type": ["object", "null"], "properties": { "Category": { "type": ["string", "null"] }, "Name": { "type": ["string", "null"] }, "Key": { "description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.", "type": ["string", "null"] }, "IsItemPerm": { "type": "boolean" }, "AppID": { "type": "integer" }, "ListID": { "type": "string", "format": "int64" }, "ProcModelID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Description": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "DefResourceID": { "type": "string", "format": "int64" }, "DefResource": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "DeployedDefID": { "type": "string", "format": "int64" }, "WorkflowType": { "description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.", "type": "integer" }, "Settings": { "type": ["string", "null"] }, "Deployed": { "type": "boolean" }, "NoRule": { "type": ["object", "null"], "properties": { "Prefix": { "type": ["string", "null"] }, "StartIndex": { "type": "integer" }, "CustomLength": { "type": "integer" }, "AutoIncrement": { "type": "integer" } } }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } } } }, "Mapping": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "ListID": { "type": "string", "format": "int64" }, "Method": { "type": "integer" }, "Setting": { "type": ["string", "null"] }, "Title": { "type": ["string", "null"] }, "DefKey": { "type": ["string", "null"] }, "FieldName": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } }, "Triggers": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } } } } }, "PublicForm": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Name": { "type": ["string", "null"] }, "Desc": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "Code": { "type": ["string", "null"] }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } }, "DeleteIds": { "description": "Delete only: explicit nonempty array of unique numeric-string IDs. Unmentioned objects are retained.", "type": ["array", "null"], "items": { "type": "string" } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "kind", "input"] }, "Rules": "input.Definition.Layout must match listId and ObjectId (LayoutID). Form Type must be 1; View Type must not be 1. Update replaces the complete layout including its permissions. Setting a default View retires the previous default. Mode=Update; target must exist. Read before editing and preserve all unedited target properties. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "Form": { "ToolName": "appbuilder_list_object_write", "Target": "Form", "Mode": "Update", "DefinitionMember": "Layout", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "kind": { "type": "string", "enum": ["View", "Form", "Notification", "WorkflowBundle", "PublicForm"] }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update", "Delete"] }, "ObjectId": { "description": "Required for Create/Update. ID must match the definition. Omit on Delete.", "type": ["string", "null"] }, "Definition": { "description": "Complete target object. Supply exactly one matching member: Layout, Notification, WorkflowBundle or PublicForm. Omit on Delete. WorkflowBundle requires the complete Triggers array, including [] to clear triggers. Publishing is separate.", "type": ["object", "null"], "properties": { "Layout": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "Notification": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } }, "WorkflowBundle": { "type": ["object", "null"], "properties": { "Workflow": { "type": ["object", "null"], "properties": { "Category": { "type": ["string", "null"] }, "Name": { "type": ["string", "null"] }, "Key": { "description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.", "type": ["string", "null"] }, "IsItemPerm": { "type": "boolean" }, "AppID": { "type": "integer" }, "ListID": { "type": "string", "format": "int64" }, "ProcModelID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Description": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "DefResourceID": { "type": "string", "format": "int64" }, "DefResource": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "DeployedDefID": { "type": "string", "format": "int64" }, "WorkflowType": { "description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.", "type": "integer" }, "Settings": { "type": ["string", "null"] }, "Deployed": { "type": "boolean" }, "NoRule": { "type": ["object", "null"], "properties": { "Prefix": { "type": ["string", "null"] }, "StartIndex": { "type": "integer" }, "CustomLength": { "type": "integer" }, "AutoIncrement": { "type": "integer" } } }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } } } }, "Mapping": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "ListID": { "type": "string", "format": "int64" }, "Method": { "type": "integer" }, "Setting": { "type": ["string", "null"] }, "Title": { "type": ["string", "null"] }, "DefKey": { "type": ["string", "null"] }, "FieldName": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } }, "Triggers": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } } } } }, "PublicForm": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Name": { "type": ["string", "null"] }, "Desc": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "Code": { "type": ["string", "null"] }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } }, "DeleteIds": { "description": "Delete only: explicit nonempty array of unique numeric-string IDs. Unmentioned objects are retained.", "type": ["array", "null"], "items": { "type": "string" } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "kind", "input"] }, "Rules": "input.Definition.Layout must match listId and ObjectId (LayoutID). Form Type must be 1; View Type must not be 1. Update replaces the complete layout including its permissions. Setting a default View retires the previous default. Mode=Update; target must exist. Read before editing and preserve all unedited target properties. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "Notification": { "ToolName": "appbuilder_list_object_write", "Target": "Notification", "Mode": "Create", "DefinitionMember": "Notification", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "kind": { "type": "string", "enum": ["View", "Form", "Notification", "WorkflowBundle", "PublicForm"] }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update", "Delete"] }, "ObjectId": { "description": "Required for Create/Update. ID must match the definition. Omit on Delete.", "type": ["string", "null"] }, "Definition": { "description": "Complete target object. Supply exactly one matching member: Layout, Notification, WorkflowBundle or PublicForm. Omit on Delete. WorkflowBundle requires the complete Triggers array, including [] to clear triggers. Publishing is separate.", "type": ["object", "null"], "properties": { "Layout": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "Notification": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } }, "WorkflowBundle": { "type": ["object", "null"], "properties": { "Workflow": { "type": ["object", "null"], "properties": { "Category": { "type": ["string", "null"] }, "Name": { "type": ["string", "null"] }, "Key": { "description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.", "type": ["string", "null"] }, "IsItemPerm": { "type": "boolean" }, "AppID": { "type": "integer" }, "ListID": { "type": "string", "format": "int64" }, "ProcModelID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Description": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "DefResourceID": { "type": "string", "format": "int64" }, "DefResource": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "DeployedDefID": { "type": "string", "format": "int64" }, "WorkflowType": { "description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.", "type": "integer" }, "Settings": { "type": ["string", "null"] }, "Deployed": { "type": "boolean" }, "NoRule": { "type": ["object", "null"], "properties": { "Prefix": { "type": ["string", "null"] }, "StartIndex": { "type": "integer" }, "CustomLength": { "type": "integer" }, "AutoIncrement": { "type": "integer" } } }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } } } }, "Mapping": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "ListID": { "type": "string", "format": "int64" }, "Method": { "type": "integer" }, "Setting": { "type": ["string", "null"] }, "Title": { "type": ["string", "null"] }, "DefKey": { "type": ["string", "null"] }, "FieldName": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } }, "Triggers": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } } } } }, "PublicForm": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Name": { "type": ["string", "null"] }, "Desc": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "Code": { "type": ["string", "null"] }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } }, "DeleteIds": { "description": "Delete only: explicit nonempty array of unique numeric-string IDs. Unmentioned objects are retained.", "type": ["array", "null"], "items": { "type": "string" } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "kind", "input"] }, "Rules": "input.Definition.Notification must match listId and ObjectId (ID). Update replaces the complete object. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "NotificationUpdate": { "ToolName": "appbuilder_list_object_write", "Target": "Notification", "Mode": "Update", "DefinitionMember": "Notification", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "kind": { "type": "string", "enum": ["View", "Form", "Notification", "WorkflowBundle", "PublicForm"] }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update", "Delete"] }, "ObjectId": { "description": "Required for Create/Update. ID must match the definition. Omit on Delete.", "type": ["string", "null"] }, "Definition": { "description": "Complete target object. Supply exactly one matching member: Layout, Notification, WorkflowBundle or PublicForm. Omit on Delete. WorkflowBundle requires the complete Triggers array, including [] to clear triggers. Publishing is separate.", "type": ["object", "null"], "properties": { "Layout": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "LayoutID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Title": { "type": ["string", "null"] }, "LayoutView": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] }, "IsDefault": { "type": "boolean" }, "IsItemPerm": { "type": "boolean" }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } }, "LayoutInResources": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } } }, "Notification": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } }, "WorkflowBundle": { "type": ["object", "null"], "properties": { "Workflow": { "type": ["object", "null"], "properties": { "Category": { "type": ["string", "null"] }, "Name": { "type": ["string", "null"] }, "Key": { "description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.", "type": ["string", "null"] }, "IsItemPerm": { "type": "boolean" }, "AppID": { "type": "integer" }, "ListID": { "type": "string", "format": "int64" }, "ProcModelID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Description": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "DefResourceID": { "type": "string", "format": "int64" }, "DefResource": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "DeployedDefID": { "type": "string", "format": "int64" }, "WorkflowType": { "description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.", "type": "integer" }, "Settings": { "type": ["string", "null"] }, "Deployed": { "type": "boolean" }, "NoRule": { "type": ["object", "null"], "properties": { "Prefix": { "type": ["string", "null"] }, "StartIndex": { "type": "integer" }, "CustomLength": { "type": "integer" }, "AutoIncrement": { "type": "integer" } } }, "Perms": { "type": ["array", "null"], "items": { "type": "object", "properties": { "Perm": { "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.", "type": "integer" }, "PermType": { "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.", "type": "integer" }, "PermObjID": { "description": "ID of the permission subject identified by PermType.", "type": "string", "format": "int64" } } } } } }, "Mapping": { "type": ["object", "null"], "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "ListID": { "type": "string", "format": "int64" }, "Method": { "type": "integer" }, "Setting": { "type": ["string", "null"] }, "Title": { "type": ["string", "null"] }, "DefKey": { "type": ["string", "null"] }, "FieldName": { "type": ["string", "null"] }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } }, "Triggers": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "CategoryID": { "type": ["string", "null"] }, "ListID": { "type": "string", "format": "int64" }, "Title": { "type": ["string", "null"] }, "SendType": { "type": "integer" }, "Type": { "type": "integer" }, "From": { "type": ["string", "null"] }, "Subject": { "type": ["string", "null"] }, "Content": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "Receiver": { "type": ["string", "null"] }, "Status": { "type": "integer" } } } } } }, "PublicForm": { "type": ["object", "null"], "properties": { "ListID": { "type": "string", "format": "int64" }, "ID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "Type": { "type": "integer" }, "Name": { "type": ["string", "null"] }, "Desc": { "type": ["string", "null"] }, "Ext": { "type": ["string", "null"] }, "Status": { "type": "integer" }, "Code": { "type": ["string", "null"] }, "RefId": { "type": "string", "format": "int64" }, "Resource": { "type": ["string", "null"] } } } } }, "DeleteIds": { "description": "Delete only: explicit nonempty array of unique numeric-string IDs. Unmentioned objects are retained.", "type": ["array", "null"], "items": { "type": "string" } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "kind", "input"] }, "Rules": "input.Definition.Notification must match listId and ObjectId (ID). Update replaces the complete object. Mode=Update; target must exist. Read before editing and preserve all unedited target properties. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." } }, "documentContract": { "Type": "Document", "PayloadProperty": "detail", "PayloadType": "DocumentPackageInfo", "Schema": { "Type": "object", "Properties": { "List": { "Type": "object", "Properties": { "ListID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "Title": { "Type": "string", "Format": "String" }, "Description": { "Type": "string", "Format": "String" }, "Status": { "Type": "number", "Format": "Int32" }, "IsItemPerm": { "Type": "boolean" }, "IsVerRecord": { "Type": "boolean" }, "HasComment": { "Type": "boolean" }, "IconUrl": { "Type": "string", "Format": "String" }, "TableCode": { "Type": "string", "Format": "String" }, "Ext1": { "Type": "string", "Format": "String" }, "Ext2": { "Type": "string", "Format": "String" }, "Ext3": { "Type": "string", "Format": "String" }, "Type": { "Type": "number", "Format": "Int32" }, "Flags": { "Type": "number", "Format": "Int32" }, "LayoutView": { "Type": "string", "Format": "String" }, "Perms": { "Type": "array", "Items": { "Type": "object", "Properties": { "Perm": { "Type": "number", "Format": "Int32", "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage." }, "PermType": { "Type": "number", "Format": "Int32", "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group." }, "PermObjID": { "Type": "string", "Format": "Int64", "Description": "ID of the permission subject identified by PermType." } } } }, "AdvancePerms": { "Type": "array", "Items": { "Type": "object", "Properties": { "Perm": { "Type": "number", "Format": "Int32", "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage, 8 = Create, 16 = Edit, 32 = Delete, 64 = Export, 128 = Import." }, "PermType": { "Type": "number", "Format": "Int32", "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group, 999 = Custom field." }, "PermObjID": { "Type": "string", "Format": "String", "Description": "ID of the permission subject; use the custom field identifier when PermType is 999." } } } }, "Items": { "Type": "object", "AdditionalProperties": { "Type": "object", "AdditionalProperties": { "Type": "string", "Format": "String" } }, "Description": 'Initial list data in the format { "itemId": { "fieldName": "fieldValue" } }; complex field values may be JSON strings.' } }, "Description": "Document library definition and settings." }, "Fields": { "Type": "array", "Items": { "Type": "object", "Properties": { "ListID": { "Type": "string", "Format": "Int64" }, "FieldID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "FieldName": { "Type": "string", "Format": "String", "Description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1." }, "FieldType": { "Type": "string", "Format": "String", "Description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime." }, "FieldIndex": { "Type": "number", "Format": "Int32", "Description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1." }, "DisplayName": { "Type": "string", "Format": "String", "Description": "Unique user-facing field name within the list." }, "InternalName": { "Type": "string", "Format": "String", "Description": "Unique field identifier within the list, used by APIs, queries, and mappings." }, "Type": { "Type": "string", "Format": "String", "Description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number." }, "Status": { "Type": "number", "Format": "Int32" }, "Category": { "Type": "number", "Format": "Int32" }, "DefaultValue": { "Type": "string", "Format": "String" }, "Rules": { "Type": "string", "Format": "String" }, "IsSort": { "Type": "boolean" }, "IsSystem": { "Type": "boolean" }, "IsUnique": { "Type": "boolean" }, "Ext1": { "Type": "string", "Format": "String" }, "Ext2": { "Type": "string", "Format": "String" }, "Ext3": { "Type": "string", "Format": "String" } } }, "Description": "Field definitions belonging to the document library." }, "Layouts": { "Type": "array", "Items": { "Type": "object", "Properties": { "ListID": { "Type": "string", "Format": "Int64" }, "LayoutID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "Type": { "Type": "number", "Format": "Int32" }, "Title": { "Type": "string", "Format": "String" }, "LayoutView": { "Type": "string", "Format": "String" }, "Ext1": { "Type": "string", "Format": "String" }, "Ext2": { "Type": "string", "Format": "String" }, "Ext3": { "Type": "string", "Format": "String" }, "IsDefault": { "Type": "boolean" }, "IsItemPerm": { "Type": "boolean" }, "Perms": { "Type": "array", "Items": { "Type": "object", "Properties": { "Perm": { "Type": "number", "Format": "Int32", "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage." }, "PermType": { "Type": "number", "Format": "Int32", "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group." }, "PermObjID": { "Type": "string", "Format": "Int64", "Description": "ID of the permission subject identified by PermType." } } } }, "LayoutInResources": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "RefId": { "Type": "string", "Format": "Int64" }, "Resource": { "Type": "string", "Format": "String" } } } } } }, "Description": "Layout definitions belonging to the document library." }, "RemindRules": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "CategoryID": { "Type": "string", "Format": "String" }, "ListID": { "Type": "string", "Format": "Int64" }, "Title": { "Type": "string", "Format": "String" }, "SendType": { "Type": "number", "Format": "Int32" }, "Type": { "Type": "number", "Format": "Int32" }, "From": { "Type": "string", "Format": "String" }, "Subject": { "Type": "string", "Format": "String" }, "Content": { "Type": "string", "Format": "String" }, "Rules": { "Type": "string", "Format": "String" }, "Receiver": { "Type": "string", "Format": "String" }, "Status": { "Type": "number", "Format": "Int32" } } }, "Description": "Reminder rules belonging to the document library." }, "FlowMappings": { "Type": "array", "Items": { "Type": "object", "Properties": { "ID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "ListID": { "Type": "string", "Format": "Int64" }, "Method": { "Type": "number", "Format": "Int32" }, "Setting": { "Type": "string", "Format": "String" }, "Title": { "Type": "string", "Format": "String" }, "DefKey": { "Type": "string", "Format": "String" }, "FieldName": { "Type": "string", "Format": "String" }, "Ext1": { "Type": "string", "Format": "String" }, "Ext2": { "Type": "string", "Format": "String" }, "Ext3": { "Type": "string", "Format": "String" } } }, "Description": "Workflow field mappings belonging to the document library." }, "Workflows": { "Type": "array", "Items": { "Type": "object", "Properties": { "Category": { "Type": "string", "Format": "String" }, "Name": { "Type": "string", "Format": "String" }, "Key": { "Type": "string", "Format": "String", "Description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}." }, "IsItemPerm": { "Type": "boolean" }, "AppID": { "Type": "number", "Format": "Int32" }, "ListID": { "Type": "string", "Format": "Int64" }, "ProcModelID": { "Type": "string", "Format": "Int64", "Description": "ID generated using the Snowflake algorithm." }, "Description": { "Type": "string", "Format": "String" }, "Ext": { "Type": "string", "Format": "String" }, "DefResourceID": { "Type": "string", "Format": "Int64" }, "DefResource": { "Type": "string", "Format": "byte", "ContentEncoding": "base64", "ContentMediaType": "application/octet-stream", "Description": "Base64-encoded Brotli definition. Use 'utils_compress_resource' to create it and 'utils_decompress_resource' to read it." }, "Status": { "Type": "number", "Format": "Int32" }, "DeployedDefID": { "Type": "string", "Format": "Int64" }, "WorkflowType": { "Type": "number", "Format": "Int32", "Description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow." }, "Settings": { "Type": "string", "Format": "String" }, "Deployed": { "Type": "boolean" }, "NoRule": { "Type": "object", "Properties": { "Prefix": { "Type": "string", "Format": "String" }, "StartIndex": { "Type": "number", "Format": "Int32" }, "CustomLength": { "Type": "number", "Format": "Int32" }, "AutoIncrement": { "Type": "number", "Format": "Int32" } } }, "Perms": { "Type": "array", "Items": { "Type": "object", "Properties": { "Perm": { "Type": "number", "Format": "Int32", "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage." }, "PermType": { "Type": "number", "Format": "Int32", "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group." }, "PermObjID": { "Type": "string", "Format": "Int64", "Description": "ID of the permission subject identified by PermType." } } } } } }, "Description": "Workflows associated with the document library." } }, "Required": ["Fields"] } }, "safety": { "nativeDefaults": "unconfirmed", "intermediateState": "unconfirmed", "issueId": "AUTO-010" }, "tools": { "appbuilder_list_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_write", "declarationHash": "24080fe2b0d532d13f7e5d2f3567de5f93506c3f983868aeea29528d69963ee7" }, "appbuilder_list_fields_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_fields_write", "declarationHash": "1920893fd389bcd48fe13947a3c3662520f975e23ed22554d4b9386cc82b164b" }, "appbuilder_list_object_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_object_write", "declarationHash": "45bc5969754df0a3d9c4fedac111d3a69e0d8db0ff8878757c7c3d622ec2bbf5" }, "appbuilder_list_metadata_get": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_metadata_get", "declarationHash": "64ba24483ea1bdf63998bc36218d319ec7f1c6db5d4e4b4c3543ccab847ffcbe" }, "appbuilder_list_object_get": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_object_get", "declarationHash": "0ae590a69d012f881cddbfca52c9b70974f9015c09256d5471f6cec891779ef0" }, "lists_get": { "registeredName": "mcp__yeeflow_mcp__lists_get", "declarationHash": "aefbf063daa85e90bee259cd6caa74fe90019d7b5bc7a5c4969208af4a0aabb1" }, "lists_fields_get": { "registeredName": "mcp__yeeflow_mcp__lists_fields_get", "declarationHash": "f0a9f257ad3a132cd7ed5df0827da3e7f66384171f7966d11e4c536b2dd652f7" }, "appbuilder_component_list": { "registeredName": "mcp__yeeflow_mcp__appbuilder_component_list", "declarationHash": "2404f23a112f14d7fa91acc73d487d9fb1b39feeaede65943c2d5534d1ff657d" }, "appbuilder_component_contract": { "registeredName": "mcp__yeeflow_mcp__appbuilder_component_contract", "declarationHash": "5bf64011cb8f07e4979317824ca22098baa3fe00f085aee99e3a0d22be2aae15" }, "lists_library_file_add": { "registeredName": "mcp__yeeflow_mcp__lists_library_file_add", "declarationHash": "f4a8a5e4d3ea0e96ecfe7509812c6c0c80645676a1599e8856994d8072709773" }, "lists_library_file_content_get": { "registeredName": "mcp__yeeflow_mcp__lists_library_file_content_get", "declarationHash": "7fdc6d7fba3fbdf31f2ee9148afec425fecab4a46a464a2ede2dd262f08677a2" } }, "sources": { "resources/samples/datalist/listinfo/library-list-system-fields.json": "13d8bf582e1c4fbfa470c8024c413268d2b9211af083eb27873402b62ea609d8", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/DataListDefinitionValidator.cs": "9c302da72a4025e5b653c3533a77f2e1e33c21c51fccf82061b8391af97b077d", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/DataListDefaultViewFields.cs": "b457c3e4efdd9d0e437fee6f11786aca386ed51dc0874712b60ec3981ef205cd", "resources/samples/datalist/field/input/default.json": "e7e6e75dff5082c2fb3f91e584755af3440079e8ab202c056874f4f0a03b8066", "resources/schemas/datalist/field/input/schema.json": "b9790b2a97c2ef94b0d7c5ffd3342fc6d906333416fe1e82af99369eea62192e", "resources/samples/datalist/field/input_number/default.json": "867cc975e48489d22c3ed7d27aea358c7b7592a690ab01548bcb75afb0e51fa7", "resources/schemas/datalist/field/input_number/schema.json": "c523250842f66cc7f5b6676831c8877f9dd131e3732afcbdd743b1e2d5b23aac", "resources/samples/datalist/notification/item-added.json": "b9417c95551c2ed3c61308f5917c1946c9ca7a112c5b005f665131fd79449d02", "resources/schemas/datalist/notification/schema.json": "dd200955e11c0d24b9c6987d7b6c2c62e6eb73456eb58a38e3bd71a049e1c42f", "resources/agents/design-plans/DocmentLibraryPlanAgent/definition.json": "8c04f108461d9a3bd8ab1b4a9c18d7f5ff5e8fc1f2a5f75e814cb2293ab174eb", "resources/samples/datalist/listinfo/library-list.json": "caf72cd6cf1f66c4a406ffc79b6c260edfa63f96d75f34e5f76886af72b55201" }, "resourceHashes": { "samples/datalist/listinfo/library-list-system-fields.json": "13d8bf582e1c4fbfa470c8024c413268d2b9211af083eb27873402b62ea609d8", "samples/datalist/field/input/default.json": "e7e6e75dff5082c2fb3f91e584755af3440079e8ab202c056874f4f0a03b8066", "schemas/datalist/field/input/schema.json": "b9790b2a97c2ef94b0d7c5ffd3342fc6d906333416fe1e82af99369eea62192e", "samples/datalist/field/input_number/default.json": "867cc975e48489d22c3ed7d27aea358c7b7592a690ab01548bcb75afb0e51fa7", "schemas/datalist/field/input_number/schema.json": "c523250842f66cc7f5b6676831c8877f9dd131e3732afcbdd743b1e2d5b23aac", "samples/datalist/notification/item-added.json": "b9417c95551c2ed3c61308f5917c1946c9ca7a112c5b005f665131fd79449d02", "schemas/datalist/notification/schema.json": "dd200955e11c0d24b9c6987d7b6c2c62e6eb73456eb58a38e3bd71a049e1c42f" }, "referenceNotes": { "agent": "DocmentLibraryPlanAgent remains planning.mode=disabled; not enabled or delegated", "libraryList": "Offline native sample includes add=default; sample list/form IDs and permission flags are not target defaults or safe Create authority" } };

// dist/adapters/uat-document-library.js
function documentReadBody(response) {
  const body = object(parseMcpBody(response), "response");
  requireValue(body.Status === 0, "DocumentReadUnavailable", "Status");
  return object(body.Data, "Data");
}
function decodeDocumentList(response, target) {
  requireValue(target.listType === 16 && target.objectId === target.listId, "DocumentIdentityMismatch", "target");
  const value = documentReadBody(response);
  assertJson(value);
  requireValue(value.ListID === target.listId && value.Type === 16 && typeof value.Title === "string" && (value.Description === null || typeof value.Description === "string") && Number.isInteger(value.Status) && Number.isInteger(value.Flags) && (value.LayoutView === null || typeof value.LayoutView === "string"), "DocumentListBaselineIncomplete", "List");
  return deepFreeze(structuredClone(value));
}
function decodeDocumentLayout(response, target, kind) {
  requireValue(target.listType === 16, "DocumentIdentityMismatch", "target");
  const layout = object(documentReadBody(response).Layout, "Layout");
  assertJson(layout);
  requireValue(layout.LayoutID === target.objectId && layout.ListID === target.listId && Number.isInteger(layout.Type) && (kind === "Form" ? layout.Type === 1 : nativeLayoutTypes(16).includes(Number(layout.Type))) && typeof layout.Title === "string" && Object.hasOwn(layout, "LayoutView") && typeof layout.IsDefault === "boolean" && typeof layout.IsItemPerm === "boolean", "DocumentLayoutBaselineIncomplete", "Layout");
  return deepFreeze(structuredClone(layout));
}
function encodeDocument(candidate) {
  const input = candidate.input, target = input.target;
  requireValue(target.listType === 16, "DocumentIdentityMismatch", "target");
  validateResourceContents(input.resources);
  let args, schema;
  if (input.objectKind === "DocumentLibrary") {
    requireValue(target.objectId === target.listId && input.definition.ListID === target.listId && input.definition.Type === 16, "DocumentIdentityMismatch", "definition");
    const d = input.definition;
    requireValue(input.operation === "Create" || input.operation === "Update", "DocumentOperationUnsupported", "operation");
    if (input.operation === "Update")
      requireValue(Array.isArray(input.changedPaths) && input.changedPaths.length > 0 && input.changedPaths.every((path) => ["/Title", "/Description", "/IsVerRecord", "/HasComment", "/IsItemPerm", "/LayoutView"].includes(path)), "DocumentMetadataChangeOutsideScope", "changedPaths");
    const metadata = input.operation === "Create" ? { Type: 16, Title: d.Title, Description: d.Description } : Object.fromEntries(input.changedPaths.map((p) => [p.slice(1), d[p.slice(1)]]));
    args = { applicationId: target.applicationId, listId: target.listId, input: { Mode: input.operation, Metadata: metadata } };
    schema = input.operation === "Create" ? native_document_library_generated_default.createOperation.InputSchema : native_document_library_generated_default.updateOperation.InputSchema;
  } else if (input.objectKind === "View" || input.objectKind === "Form") {
    requireValue(input.operation === "Update", "DocumentNativeLayoutCreateUnconfirmed", "operation");
    requireValue(input.definition.LayoutID === target.objectId && (input.objectKind === "Form" ? input.definition.Type === 1 : nativeLayoutTypes(16).includes(input.definition.Type)) && Array.isArray(input.changedPaths) && input.changedPaths.length > 0, "DocumentLayoutIdentityOrTypeMismatch", "definition");
    let layout = input.definition;
    if (!input.changedPaths.every((p) => p === "/Title")) {
      const carrier2 = JSON.parse(requireFixedResource(input.resources, DOCUMENT_LAYOUT_CARRIER_PATH, "Default").content);
      if (input.objectKind === "Form") {
        requireValue(input.changedPaths.every((p) => p.startsWith("/LayoutView/children/")), "DocumentLayoutOutsideScope", "changedPaths");
        const decoded2 = decodeFormUpdateLayout(carrier2, target);
        requireValue(canonicalJson(input.baseline) === canonicalJson(decoded2.definition), "DocumentLayoutBaselineMismatch", "baseline");
        args = encodeFormUpdate(decoded2, input.definition);
        validateFormWire(args, native_document_library_generated_default.operations.Form.InputSchema);
        return args;
      }
      requireValue(input.changedPaths.every((p) => ["/Title", "/IsDefault", "/LayoutView", "/Ext1"].includes(p) || p.startsWith("/LayoutView/")), "DocumentLayoutOutsideScope", "changedPaths");
      const decoded = decodeUatView(carrier2, target);
      requireValue(canonicalJson(input.baseline) === canonicalJson(decoded.definition), "DocumentLayoutBaselineMismatch", "baseline");
      const settingsUpdate = input.changedPaths.some((p) => ["/IsDefault", "/LayoutView", "/Ext1"].includes(p));
      requireValue(settingsUpdate || input.changedPaths.length === 1, "DocumentLayoutOutsideScope", "changedPaths");
      layout = settingsUpdate ? encodeUatViewLayoutUpdate(decoded, input.definition) : input.changedPaths[0] === "/LayoutView/layout" ? encodeUatViewColumns(decoded, input.definition) : encodeUatView(decoded, input.definition, input.changedPaths[0]);
    }
    args = {
      applicationId: target.applicationId,
      listId: target.listId,
      kind: input.objectKind,
      input: { Mode: "Update", ObjectId: target.objectId, Definition: { Layout: layout } }
    };
    schema = native_document_library_generated_default.operations[input.objectKind].InputSchema;
  } else if (input.objectKind === "Fields") {
    requireValue(input.operation === "Create", "DocumentFieldOperationUnsupported", "operation");
    args = encodeFields(input.definition.Upserts, target);
    schema = native_document_library_generated_default.operations.Fields.InputSchema;
  } else if (input.objectKind === "Notification") {
    requireValue(input.operation === "Create" || input.operation === "Update", "DocumentNotificationOperationUnsupported", "operation");
    args = encodeNotification(input.definition, target, input.operation);
    schema = (input.operation === "Create" ? native_document_library_generated_default.operations.Notification : native_document_library_generated_default.operations.NotificationUpdate).InputSchema;
  } else {
    requireValue(false, "DocumentNativeOperationNotMigrated", input.objectKind);
  }
  validateFormWire(args, schema);
  return args;
}

// dist/adapters/uat-form-report.js
function encodeFormReportJson(value, original) {
  assertJson(value);
  if (original !== void 0) {
    requireValue(canonicalJson(JSON.parse(original)) === canonicalJson(value), "ReportJsonChanged", "original");
    return original;
  }
  return canonicalJson(value);
}
function decodeFormReportCarrier(value, schema) {
  assertJson(value);
  const d = object(structuredClone(value), "detail");
  const list = object(d.List, "List");
  const validationCopy = (value2, rawSchema) => {
    const s = object(rawSchema, "schema");
    if (s.Format === "Int32" && typeof value2 === "string" && /^-?(0|[1-9]\d*)$/.test(value2))
      return Number(value2);
    if (Array.isArray(value2))
      return value2.map((item) => validationCopy(item, s.Items));
    if (value2 !== null && typeof value2 === "object") {
      const props = s.Properties ? object(s.Properties, "Properties") : {};
      const required = Array.isArray(s.Required) ? s.Required : [];
      return Object.fromEntries(Object.entries(value2).filter(([key, child]) => {
        const property = props[key] ?? s.AdditionalProperties;
        if (child !== null || required.includes(key) || !property)
          return true;
        return !["string", "object", "array"].includes(String(object(property, "schema").Type).toLowerCase());
      }).map(([key, child]) => [key, props[key] || s.AdditionalProperties ? validationCopy(child, props[key] ?? s.AdditionalProperties) : child]));
    }
    return value2;
  };
  validateReflectionCarrierShape(validationCopy(d, schema), schema, "detail");
  const model = object(d.Model, "Model");
  int64(model.ID, "Model/ID");
  int64(list.ListID, "List/ListID");
  text(model.DefKey, "DefKey");
  text(model.Name, "Name");
  requireValue(model.ID === list.ListID && Number(list.Type) === 32 && Array.isArray(d.Fields) && d.Fields.length > 0 && Array.isArray(d.Layouts), "FormReportCarrierIdentityMismatch", "Model/List/Fields/Layouts");
  for (const key of ["Attr", "Settings"])
    object(JSON.parse(text(model[key], "Model/" + key)), key);
  const settings = object(JSON.parse(model.Settings), "Settings");
  requireValue(Array.isArray(settings.Fields) && settings.Fields.length > 0 && typeof settings.SubListID === "string", "ReportCarrierSettingsIncomplete", "Settings");
  const ids = /* @__PURE__ */ new Set([model.ID]);
  for (const [kind, entries] of [["Fields", d.Fields], ["Layouts", d.Layouts]]) {
    for (const item of entries) {
      const entry = object(item, kind), id = int64(entry[kind === "Fields" ? "FieldID" : "LayoutID"], kind + "/ID");
      requireValue(entry.ListID === model.ID && !ids.has(id), "ReportCarrierChildIdentityMismatch", kind);
      ids.add(id);
    }
  }
  return d;
}
function encodeFormReportCarrier(value, schema) {
  return decodeFormReportCarrier(value, schema);
}
function renameFormReportCarrier(baseline, name, schema) {
  const d = decodeFormReportCarrier(baseline, schema);
  text(name, "Name");
  d.Model.Name = name;
  d.List.Title = name;
  return d;
}

// dist/adapters/uat-data-report.js
function encodeDataReportJson(value, original) {
  assertJson(value);
  if (original === void 0)
    return canonicalJson(value);
  requireValue(canonicalJson(JSON.parse(original)) === canonicalJson(value), "DataReportJsonChanged", "original");
  return original;
}
function decodeDataReportCarrier(value, schema) {
  assertJson(value);
  validateReflectionCarrierShape(value, schema, "detail", "DataReport");
  const d = object(value, "detail"), m = object(d.Model, "Model"), l = object(d.List, "List");
  int64(m.ID, "Model/ID");
  int64(l.ListID, "List/ListID");
  text(m.Name, "Model/Name");
  requireValue(m.ID === l.ListID && l.Type === 64 && m.Name === l.Title && Array.isArray(d.Fields) && d.Fields.length > 0 && Array.isArray(d.Layouts), "DataReportCarrierIdentityMismatch", "Model/List");
  const graph = object(JSON.parse(text(m.ResourceDraft, "Model/ResourceDraft")), "ResourceDraft");
  requireValue(Array.isArray(graph.childshapes) && typeof graph.lineType === "string", "DataReportCarrierGraphInvalid", "ResourceDraft");
  for (const k of ["Attr", "Settings", "Schedules"])
    if (m[k] !== void 0)
      object(JSON.parse(text(m[k], "Model/" + k)), k);
  if (m.ScheduleTimes !== void 0)
    requireValue(Array.isArray(JSON.parse(text(m.ScheduleTimes, "ScheduleTimes"))), "DataReportCarrierScheduleInvalid", "ScheduleTimes");
  const ids = /* @__PURE__ */ new Set([m.ID]);
  for (const [kind, entries] of [["Fields", d.Fields], ["Layouts", d.Layouts]]) {
    for (const raw of entries) {
      const item = object(raw, kind), id = int64(item[kind === "Fields" ? "FieldID" : "LayoutID"], kind + "/id");
      requireValue(item.ListID === m.ID && !ids.has(id), "DataReportCarrierChildMismatch", kind);
      ids.add(id);
    }
  }
  return structuredClone(value);
}
var encodeDataReportCarrier = (value, schema) => decodeDataReportCarrier(value, schema);
function renameDataReportCarrier(baseline, name, schema) {
  const d = decodeDataReportCarrier(baseline, schema);
  text(name, "Name");
  d.Model.Name = name;
  d.List.Title = name;
  return d;
}

// dist/adapters/uat-dashboard-page.js
function carrierJson(value, path) {
  try {
    const parsed = JSON.parse(value);
    assertJson(parsed);
    return parsed;
  } catch (error) {
    if (error instanceof ProtocolError)
      throw error;
    throw new ProtocolError("DashboardJsonInvalid", path);
  }
}
function pageJson(value, path) {
  return object(carrierJson(value, path), path);
}
function requireDashboardCarrierSourceExtension(carrier2) {
  requireValue(typeof carrier2.Ext2 === "string", "DashboardSourceExtensionRequired", "Ext2");
  const extension = carrierJson(carrier2.Ext2, "Ext2");
  requireValue(typeof extension === "object" && hasDashboardSourceExtension(extension), "DashboardSourceExtensionRequired", "Ext2");
}
function validateDashboardCarrier(carrier2, schema) {
  assertJson(carrier2);
  object(carrier2, "carrier");
  int64(carrier2.ListID);
  int64(carrier2.LayoutID);
  requireValue([103, "103"].includes(carrier2.Type) && typeof carrier2.Title === "string" && typeof carrier2.IsDefault === "boolean" && typeof carrier2.IsItemPerm === "boolean" && Array.isArray(carrier2.LayoutInResources), "DashboardCarrierInvalid", "carrier");
  const projection2 = structuredClone(carrier2), ignored = [];
  if (projection2.Type === "103") {
    projection2.Type = 103;
    ignored.push("/Type");
  }
  for (const k of ["LayoutView", "Ext1", "Ext2", "Ext3", "Perms"])
    if (projection2[k] === null) {
      delete projection2[k];
      ignored.push("/" + k);
    }
  validateReflectionCarrierShape(projection2, schema, "", "Dashboard");
  const ids = /* @__PURE__ */ new Set();
  for (const r of carrier2.LayoutInResources) {
    object(r, "LayoutInResources");
    int64(r.ID);
    requireValue(r.RefId === carrier2.LayoutID && !ids.has(r.ID) && typeof r.Resource === "string", "DashboardResourceOwnershipInvalid", "LayoutInResources");
    ids.add(r.ID);
    const page = pageJson(r.Resource, "Resource");
    requireValue(page.ver === 2 && Array.isArray(page.children) && typeof page.title === "string", "DashboardResourceRootInvalid", "Resource");
    requireValue(page.pagetype === void 0 && page.childshapes === void 0 && page.listInfo === void 0, "DashboardResourceRootMixed", "Resource");
  }
  const primary = carrier2.LayoutInResources.filter((r) => r.ID === carrier2.LayoutID);
  requireValue(primary.length === 1 || typeof carrier2.LayoutView === "string", "DashboardPrimaryResourceMissing", "carrier");
  if (typeof carrier2.LayoutView === "string") {
    const page = pageJson(carrier2.LayoutView, "LayoutView");
    requireValue(page.ver === 2 && Array.isArray(page.children) && page.pagetype === void 0 && page.childshapes === void 0, "DashboardResourceRootMixed", "LayoutView");
    requireValue(primary.length === 0 || canonicalJson(pageJson(primary[0].Resource, "Resource")) === canonicalJson(page), "DashboardAmbiguousRoot", "LayoutView");
  }
  return ignored;
}
function decodeDashboardCarrier(value, schema) {
  const carrier2 = object(value, "carrier");
  validateDashboardCarrier(carrier2, schema);
  return deepFreeze(structuredClone(carrier2));
}
function encodeDashboardCarrier(carrier2, schema) {
  validateDashboardCarrier(carrier2, schema);
  return deepFreeze(structuredClone(carrier2));
}
function validateDashboardWriteCarrier(carrier2, schema) {
  validateDashboardCarrier(carrier2, schema);
  requireDashboardCarrierSourceExtension(carrier2);
  requireValue(carrier2.LayoutView === null && carrier2.LayoutInResources.some((r) => r.ID === carrier2.LayoutID), "DashboardWriteResourceRequired", "LayoutInResources");
}
function renameDashboardCarrier(carrier2, title, schema) {
  validateDashboardCarrier(carrier2, schema);
  requireDashboardCarrierSourceExtension(carrier2);
  const value = { ...structuredClone(carrier2), Title: text(title, "Title") };
  return encodeDashboardCarrier(value, schema);
}
var same3 = (a, b) => {
  if (a === b)
    return true;
  if (a === void 0 || b === void 0)
    return false;
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function encodeDashboardCandidate(candidate, schema, baseline) {
  requireValue(candidate.kind === "DashboardPageCandidate" && ["Create", "Update"].includes(candidate.operation) && candidate.definition.Type === 103, "DashboardCandidateInvalid", "candidate");
  const d = candidate.definition;
  assertJson(d);
  const resource = JSON.stringify(d.LayoutView);
  if (candidate.operation === "Create") {
    const resources = structuredClone(d.LayoutInResources), primary2 = resources.find((item) => item.ID === d.LayoutID);
    if (primary2)
      requireValue(same3(pageJson(primary2.Resource, "Resource"), d.LayoutView), "DashboardAmbiguousRoot", "Resource");
    else
      resources.unshift({ ID: d.LayoutID, RefId: d.LayoutID, Resource: resource });
    const carrier3 = { ...structuredClone(d), LayoutView: null, Ext2: JSON.stringify(d.Ext2), LayoutInResources: resources };
    validateDashboardWriteCarrier(carrier3, schema);
    return encodeDashboardCarrier(carrier3, schema);
  }
  requireValue(baseline && candidate.baseline, "DashboardUpdateBaselineRequired", "candidate");
  const carrier2 = structuredClone(decodeDashboardCarrier(baseline, schema)), before = candidate.baseline.definition;
  requireDashboardCarrierSourceExtension(carrier2);
  const primary = carrier2.LayoutInResources.filter((item) => item.ID === carrier2.LayoutID);
  const page = pageJson(typeof carrier2.LayoutView === "string" ? carrier2.LayoutView : primary[0].Resource, "LayoutView");
  requireValue(d.ListID === before.ListID && d.LayoutID === before.LayoutID && d.Type === before.Type, "DashboardIdentityChanged", "definition");
  for (const [key, value] of Object.entries(before)) {
    let native = carrier2[key];
    if (key === "Type")
      native = Number(carrier2.Type);
    else if (key === "LayoutView")
      native = page;
    else if (key === "Ext2" && typeof value !== "string")
      native = carrierJson(carrier2.Ext2, "Ext2");
    else if (key === "LayoutInResources" && !before.LayoutInResources.some((item) => item.ID === carrier2.LayoutID))
      native = carrier2.LayoutInResources.filter((item) => item.ID !== carrier2.LayoutID);
    requireValue(native !== void 0 && same3(native, value), "DashboardNativeBaselineMismatch", "/" + key);
    requireValue(Object.hasOwn(d, key), "DashboardPropertyRemovalNotExpressible", "/" + key);
  }
  for (const [key, value] of Object.entries(d)) {
    if (key === "LayoutView" || key === "LayoutInResources" || same3(before[key], value))
      continue;
    carrier2[key] = key === "Ext2" && !(typeof before.Ext2 === "string" && typeof value === "string") ? JSON.stringify(value) : structuredClone(value);
  }
  if (!same3(before.LayoutInResources, d.LayoutInResources)) {
    carrier2.LayoutInResources = structuredClone(d.LayoutInResources);
    const replacement = carrier2.LayoutInResources.find((item) => item.ID === carrier2.LayoutID);
    if (replacement)
      requireValue(same3(pageJson(replacement.Resource, "Resource"), d.LayoutView), "DashboardAmbiguousRoot", "Resource");
    else
      carrier2.LayoutInResources.unshift(...primary);
  }
  if (!same3(before.LayoutView, d.LayoutView)) {
    for (const item of carrier2.LayoutInResources)
      if (item.ID === carrier2.LayoutID)
        item.Resource = resource;
  }
  carrier2.LayoutView = null;
  validateDashboardWriteCarrier(carrier2, schema);
  return encodeDashboardCarrier(carrier2, schema);
}

// dist/contracts/scoped-business-components.js
function checkBusinessComponentScope(scope) {
  exact(scope, ["applicationId", "appId", "listSetId"], [], "scope");
  requireValue(int64(scope.applicationId) === int64(scope.listSetId) && Number.isSafeInteger(scope.appId) && scope.appId >= 0 && scope.appId <= 2147483647, "BusinessComponentScopeMismatch", "scope");
}

// dist/adapters/uat-business-components.js
var nativeTypes = { Knowledge: "AppKnowledgeInfo", CustomService: "AppCustomServiceInfo", AIAgent: "AppAgentInfo", Copilot: "AppAgentInfo" };
var knownProperties = {
  Knowledge: ["ID", "Name", "Description", "IconUrl", "Attr", "Status", "Datas"],
  CustomService: ["ID", "Name", "Description", "ImplType", "Status", "DraftCode", "DraftConfig", "ExtData", "IsPublished", "Publisher", "PublishDate"]
};
var equals = (before, after) => canonicalJson(before) === canonicalJson(after);
function decodeBusinessIdAllocation(response, count) {
  const unwrap = (body) => Array.isArray(body) ? body : exact(body, ["result"], [], "allocation").result;
  const { structuredContent, content, ...transport } = response;
  const hasText = content?.some((block) => block.type === "text");
  const structured = structuredContent === void 0 ? void 0 : unwrap(parseMcpBody({ ...transport, structuredContent }));
  const values = hasText || structuredContent === void 0 ? unwrap(parseMcpBody({ ...transport, ...content ? { content } : {} })) : structured;
  requireValue(Array.isArray(values) && values.length === count, "BusinessComponentAllocationMismatch", "allocationResponse");
  if (hasText && structuredContent !== void 0) {
    requireValue(Array.isArray(structured) && equals(values, structured), "ConflictingMcpContent", "allocationResponse");
  }
  const ids = values.map((value, index) => int64(value, `allocationResponse[${index}]`));
  requireValue(new Set(ids).size === ids.length, "BusinessComponentAllocationMismatch", "allocationResponse");
  return ids;
}
function readBody(response, path) {
  requireValue(response.isError !== true, "McpIsError", "isError");
  try {
    return object(parseMcpBody(response), path);
  } catch {
    requireValue(false, "BusinessComponentReadMalformed", path);
  }
}
function readBusinessComponentContract(response, kind) {
  const contract = readBody(response, "contract");
  requireValue(contract.Type === kind && contract.PayloadType === nativeTypes[kind] && contract.PayloadProperty === "detail", "BusinessComponentContractMismatch", "contract");
  const schema = object(contract.Schema, "contract.Schema");
  requireValue(schema.Type === "object", "BusinessComponentContractMismatch", "contract.Schema");
  assertJson(schema);
  return schema;
}
function readBusinessComponentDetail(scope, kind, resourceId, read) {
  checkBusinessComponentScope(scope);
  int64(resourceId);
  const args = object(read.arguments, "get arguments");
  requireValue(args.applicationId === scope.applicationId && args.componentType === kind && args.componentId === resourceId, "BusinessComponentBaselineScopeMismatch", "baseline");
  const result = readBody(read.response, "baseline");
  const detail = object(result.Data, "component.Data");
  requireValue(result.Status === 0 && detail.ID === resourceId && (detail.AppID === void 0 || detail.AppID === scope.appId) && (detail.ListSetID === void 0 || detail.ListSetID === scope.listSetId) && (detail.AppId === void 0 || detail.AppId === scope.appId) && (detail.ListSetId === void 0 || detail.ListSetId === scope.listSetId), "BusinessComponentBaselineIdentityMismatch", "baseline");
  if (kind === "AIAgent" || kind === "Copilot") {
    const types = kind === "AIAgent" ? ["Agent", 0, "0"] : ["Copilot", 1, "1"];
    requireValue(types.includes(detail.Type), "BusinessComponentBaselineKindMismatch", "baseline");
  }
  assertJson(detail);
  assertAkAgentSecretFree(detail);
  return structuredClone(detail);
}
function readBusinessComponentSummaries(scope, response) {
  const result = readBody(response, "components");
  requireValue(result.Status === 0 && Array.isArray(result.Data), "BusinessComponentListMalformed", "components");
  const items = result.Data.map((value) => {
    const item = object(value, "component");
    requireValue((item.AppID === void 0 || item.AppID === scope.appId) && (item.ListSetID === void 0 || item.ListSetID === scope.listSetId), "BusinessComponentScopeMismatch", "component");
    const summary = { id: int64(item.ID), name: text(item.Name ?? item.Title, "component.Name") };
    assertAkAgentSecretFree(summary);
    return summary;
  });
  requireValue(new Set(items.map((item) => item.id)).size === items.length, "BusinessComponentListMalformed", "components");
  return items;
}
function readBusinessCopilotDeployments(scope, response, sourceCopilotId) {
  const result = readBody(response, "deployments");
  requireValue(typeof result.IsComplete === "boolean" && Array.isArray(result.Items), "BusinessDeploymentListMalformed", "deployments");
  const items = result.Items.map((value) => {
    const item = object(value, "deployment");
    const source = int64(item.SourceCopilotId);
    requireValue((sourceCopilotId === void 0 || source === sourceCopilotId) && item.TargetApplicationId === scope.applicationId && (item.Status === "Disabled" || item.Status === "Enabled"), "BusinessDeploymentListIdentityMismatch", "deployment");
    return { id: int64(item.Id), sourceCopilotId: source, targetApplicationId: scope.applicationId, status: item.Status };
  });
  requireValue(new Set(items.map((item) => item.id)).size === items.length, "BusinessDeploymentListMalformed", "deployments");
  return { items, isComplete: result.IsComplete };
}
function validateDetail(detail, schema, kind) {
  assertAkAgentSecretFree(detail);
  requireValue(Object.keys(detail).every((key) => knownProperties[kind].includes(key)), "BusinessComponentBaselineExtensionNotExpressible", "detail");
  const projection2 = Object.fromEntries(Object.entries(detail).filter(([key, value]) => value !== null && !(key === "Publisher" && value === "0")));
  if (kind === "Knowledge") {
    requireValue(Array.isArray(detail.Datas), "KnowledgeSourcesMissing", "detail.Datas");
    requireValue(["Disabled", "Enabled", 0, 1, "0", "1"].includes(detail.Status), "KnowledgeStatusInvalid", "detail.Status");
    projection2.Status = ["Disabled", 0, "0"].includes(detail.Status) ? "Disabled" : "Enabled";
  }
  validateReflectionCarrierShape(projection2, schema, "", kind);
}
function parseJsonString(value, path) {
  requireValue(typeof value === "string", "BusinessComponentJsonCarrierInvalid", path);
  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch {
    requireValue(false, "BusinessComponentJsonCarrierInvalid", path);
  }
  assertJson(parsed);
  return parsed;
}
function decodeKnowledgeDetail(detail, schema) {
  if (Array.isArray(detail.Datas))
    detail = { ...detail, Datas: detail.Datas.map((raw) => {
      const source = object(raw, "Datas");
      return typeof source.Type === "string" && /^(1|8|16|32)$/.test(source.Type) ? { ...source, Type: Number(source.Type) } : source;
    }) };
  validateDetail(detail, schema, "Knowledge");
  const sources = detail.Datas.map((raw) => {
    const source = object(raw, "Datas");
    const settings = parseJsonString(source.Settings, "Datas.Settings");
    const fields = object(settings, "Datas.Settings");
    requireValue(Object.keys(fields).length === 5 && typeof fields.AppID === "number" && Number.isSafeInteger(fields.AppID) && Array.isArray(fields.Fields) && fields.Fields.every((field) => typeof field === "string") && Array.isArray(fields.Conditions) && typeof source.Name === "string" && typeof source.Type === "number" && Number.isInteger(source.Type) && typeof source.IsAuto === "boolean", "KnowledgeSourceSettingsNotExpressible", "Datas.Settings");
    return {
      ID: int64(source.ID),
      Name: source.Name,
      Type: source.Type,
      IsAuto: source.IsAuto,
      Source: int64(source.Source),
      Settings: {
        AppID: fields.AppID,
        ListSetID: int64(fields.ListSetID),
        ListID: int64(fields.ListID),
        Fields: fields.Fields,
        Conditions: fields.Conditions
      }
    };
  });
  requireValue(typeof detail.Name === "string", "KnowledgeNameRequired", "Name");
  const { Attr: attr, Description: description, IconUrl: icon, Status: status } = detail;
  requireValue((description === void 0 || description === null || typeof description === "string") && (icon === void 0 || icon === null || typeof icon === "string"), "KnowledgeMetadataInvalid", "detail");
  return {
    ID: int64(detail.ID),
    Name: detail.Name,
    Status: ["Disabled", 0, "0"].includes(status) ? 0 : 1,
    Datas: sources,
    ...description === void 0 ? {} : { Description: description },
    ...icon === void 0 ? {} : { IconUrl: icon },
    ...attr === void 0 ? {} : { Attr: attr === null || attr === "" ? attr : parseJsonString(attr, "Attr") }
  };
}
function encodeKnowledgeDetail(definition, schema, baseline) {
  const original = baseline && decodeKnowledgeDetail(baseline, schema);
  const { Attr: attr, Datas: sources, Status: status, ...metadata } = definition;
  assertJson(metadata);
  const detail = {
    ...metadata,
    Status: baseline ? baseline.Status : status === 0 ? "Disabled" : "Enabled",
    Datas: sources.map((source) => {
      const index = original?.Datas.findIndex((item) => item.ID === source.ID) ?? -1;
      const unchangedSettings = index >= 0 && equals(original.Datas[index].Settings, source.Settings);
      const prior = unchangedSettings && object(baseline.Datas[index], "Datas");
      return { ...source, Settings: prior ? prior.Settings : JSON.stringify(source.Settings) };
    }),
    ...attr === void 0 ? {} : { Attr: baseline ? baseline.Attr : JSON.stringify(attr) }
  };
  validateDetail(detail, schema, "Knowledge");
  const decoded = decodeKnowledgeDetail(detail, schema);
  assertJson(decoded);
  assertJson(definition);
  requireValue(equals(decoded, definition), "KnowledgeCarrierMappingLoss", "detail");
  return detail;
}
function decodeCustomServiceDetail(detail, schema) {
  validateDetail(detail, schema, "CustomService");
  requireValue(typeof detail.Name === "string" && [0, 1, 2].includes(detail.Status) && detail.ImplType === 0 && typeof detail.DraftCode === "string", "CustomServiceBaselineIncomplete", "detail");
  const description = detail.Description;
  requireValue(description == null || typeof description === "string", "CustomServiceBaselineIncomplete", "Description");
  const config = parseJsonString(detail.DraftConfig, "DraftConfig");
  object(config, "DraftConfig");
  return {
    ID: int64(detail.ID),
    Name: detail.Name,
    ...typeof description === "string" ? { Description: description } : {},
    ImplType: detail.ImplType,
    Status: detail.Status,
    DraftCode: detail.DraftCode,
    DraftConfig: config,
    ...detail.ExtData == null || detail.ExtData === "" ? {} : { ExtData: parseJsonString(detail.ExtData, "ExtData") }
  };
}
function encodeCustomServiceDetail(definition, schema, baseline) {
  const original = baseline && decodeCustomServiceDetail(baseline, schema);
  const { DraftConfig: config, ExtData: extension, ...metadata } = definition;
  assertJson(metadata);
  const detail = {
    ...baseline,
    ...metadata,
    DraftConfig: original && equals(original.DraftConfig, config) ? baseline.DraftConfig : JSON.stringify(config),
    ...extension !== void 0 && !baseline ? { ExtData: JSON.stringify(extension) } : {},
    ...!baseline ? { IsPublished: false } : {}
  };
  const decoded = decodeCustomServiceDetail(detail, schema);
  assertJson(decoded);
  assertJson(definition);
  requireValue(equals(decoded, definition), "CustomServiceCarrierMappingLoss", "detail");
  return detail;
}

// dist/adapters/uat-agent-copilot.js
var subtypes = ["Default", "RunAgent", "StartWorkflow", "QueryItems", "AddItem", "EditItem", "DeleteItem", "CallAPI", "CallRestAPI", "InvokeService", "AccessAppResources", "GenerateDocument"];
function enumValue(value, names, first = 0) {
  const index = typeof value === "string" ? names.indexOf(value) : -1;
  const numeric = index >= 0 ? index + first : Number(value);
  requireValue((typeof value === "string" || typeof value === "number") && Number.isInteger(numeric) && names[numeric - first] !== void 0 && (index >= 0 || String(numeric) === String(value)), "AkAgentCarrierEnumInvalid", "enum");
  return numeric;
}
function jsonObject(value, path) {
  requireValue(typeof value === "string", "AkAgentCarrierJsonInvalid", path);
  try {
    return object(JSON.parse(value), path);
  } catch {
    requireValue(false, "AkAgentCarrierJsonInvalid", path);
  }
}
function validateAkAgentCarrier(carrier2, kind, schema) {
  assertAkAgentSecretFree(carrier2);
  int64(carrier2.ID);
  requireValue(["AIAgent", "Copilot"].includes(kind) && enumValue(carrier2.Type, ["Agent", "Copilot"]) === (kind === "AIAgent" ? 0 : 1) && Array.isArray(carrier2.Components) && typeof carrier2.IsPublished === "boolean", "AkAgentCarrierKindInvalid", "carrier");
  enumValue(carrier2.Status, ["Disabled", "Enabled"]);
  for (const key of ["IconUrl", "Settings", "Draft"])
    jsonObject(carrier2[key], key);
  const ignored = [];
  const project = (raw, spec, path) => {
    const s = object(spec, "schema");
    if (s.Type === "array")
      return raw.map((v, i) => project(v, s.Items, path + "/" + i));
    if (s.Type !== "object")
      return raw;
    const props = object(s.Properties, "Properties"), result = {};
    for (const [key, v] of Object.entries(object(raw, path))) {
      if (path === "" && key === "Publisher" && v === "0")
        continue;
      if (!Object.hasOwn(props, key) || v === null) {
        ignored.push(path + "/" + key);
        continue;
      }
      const property = object(props[key], "property");
      if (Array.isArray(property.Enum)) {
        const first = key === "Type" && path !== "" || key === "NameDescType" ? 1 : 0;
        result[key] = String(property.Enum[enumValue(v, property.Enum, first) - first]);
      } else
        result[key] = project(v, property, path + "/" + key);
    }
    return result;
  };
  validateReflectionCarrierShape(project(carrier2, schema, ""), schema, "", "AkAgent");
  const ids = /* @__PURE__ */ new Set();
  for (const c of carrier2.Components) {
    int64(c.ID);
    requireValue(c.ID !== carrier2.ID && !ids.has(c.ID) && (c.AgentID === void 0 || c.AgentID === carrier2.ID), "AkAgentComponentIdentityInvalid", "Components");
    ids.add(c.ID);
    jsonObject(c.Settings, "Components/Settings");
    if (c.IconUrl != null)
      jsonObject(c.IconUrl, "Components/IconUrl");
  }
  return ignored;
}
function decodeAkAgentCarrier(value, kind, schema) {
  const carrier2 = object(value, "carrier");
  validateAkAgentCarrier(carrier2, kind, schema);
  return deepFreeze(structuredClone(carrier2));
}
function akAgentDefinitionFromCarrier(carrier2, kind, schema) {
  validateAkAgentCarrier(carrier2, kind, schema);
  return deepFreeze({
    ...structuredClone(carrier2),
    Type: enumValue(carrier2.Type, ["Agent", "Copilot"]),
    Status: enumValue(carrier2.Status, ["Disabled", "Enabled"]),
    IconUrl: jsonObject(carrier2.IconUrl, "IconUrl"),
    Settings: jsonObject(carrier2.Settings, "Settings"),
    Draft: jsonObject(carrier2.Draft, "Draft"),
    ...carrier2.Attr == null ? {} : { Attr: jsonObject(carrier2.Attr, "Attr") },
    Components: carrier2.Components.map((c) => ({
      ...structuredClone(c),
      Type: enumValue(c.Type, ["Knowledge", "Tool"], 1),
      SubType: enumValue(c.SubType, subtypes),
      NameDescType: enumValue(c.NameDescType, ["Custom", "UseSourceSync"], 1),
      Status: enumValue(c.Status, ["Disabled", "Enabled"]),
      Settings: jsonObject(c.Settings, "Settings"),
      ...c.IconUrl == null ? {} : { IconUrl: jsonObject(c.IconUrl, "IconUrl") },
      ...c.Attr == null ? {} : { Attr: jsonObject(c.Attr, "Attr") }
    }))
  });
}
function encodeComponent(c) {
  return {
    ID: c.ID,
    Type: c.Type === 1 ? "Knowledge" : "Tool",
    SubType: subtypes[c.SubType],
    NameDescType: c.NameDescType === 1 ? "Custom" : "UseSourceSync",
    Name: c.Name,
    Description: c.Description,
    Status: c.Status === 0 ? "Disabled" : "Enabled",
    Settings: JSON.stringify(c.Settings),
    ...c.Source === void 0 ? {} : { Source: c.Source },
    ...c.IconUrl === void 0 ? {} : { IconUrl: JSON.stringify(c.IconUrl) }
  };
}
function encodeAkAgentCandidate(candidate, schema) {
  assertAkAgentSecretFree(candidate);
  const d = candidate.definition;
  let carrier2;
  if (candidate.operation === "Create") {
    carrier2 = {
      ID: d.ID,
      Type: candidate.agentKind === "AIAgent" ? "Agent" : "Copilot",
      Name: d.Name,
      Description: d.Description,
      IconUrl: JSON.stringify(d.IconUrl),
      Settings: JSON.stringify(d.Settings),
      Draft: JSON.stringify(d.Draft),
      Status: "Disabled",
      IsPublished: false,
      Components: d.Components.map(encodeComponent)
    };
  } else {
    const input = candidate.input;
    requireValue("baseline" in input, "AkAgentBaselineInvalid", "input");
    const original = akAgentDefinitionFromCarrier(input.baseline.carrier, candidate.agentKind, schema);
    assertJson(original);
    assertJson(input.baseline.definition);
    requireValue(canonicalJson(original) === canonicalJson(input.baseline.definition), "AkAgentBaselineProjectionMismatch", "baseline");
    carrier2 = structuredClone(input.baseline.carrier);
    for (const key of ["Name", "Description"])
      if (d[key] !== original[key])
        carrier2[key] = d[key];
    assertJson(d.Draft);
    assertJson(original.Draft);
    if (canonicalJson(d.Draft) !== canonicalJson(original.Draft))
      carrier2.Draft = JSON.stringify(d.Draft);
    carrier2.Components = d.Components.map((component, index) => {
      const before = original.Components[index], retained = carrier2.Components[index];
      if (!before || !retained)
        return encodeComponent(component);
      requireValue(before.ID === component.ID, "AkAgentCarrierMappingLoss", "components");
      const result = { ...retained };
      for (const key of ["Name", "Description"])
        if (component[key] !== before[key])
          result[key] = component[key];
      if (component.Status !== before.Status)
        result.Status = component.Status === 1 ? "Enabled" : "Disabled";
      if (canonicalJson(component.Settings) !== canonicalJson(before.Settings))
        result.Settings = JSON.stringify(component.Settings);
      return result;
    });
  }
  const decoded = akAgentDefinitionFromCarrier(carrier2, candidate.agentKind, schema);
  assertJson(decoded);
  assertJson(d);
  requireValue(canonicalJson(decoded) === canonicalJson(d), "AkAgentCarrierMappingLoss", "definition");
  return deepFreeze(carrier2);
}

// dist/adapters/form-report-draft-carrier.js
function formReportDraftWireProjection(value, schema, operation) {
  assertJson(value);
  object(value, "parent");
  const detail = structuredClone(value), omissions = [];
  for (const [kind, key] of [["Fields", "IsFilter"], ["Layouts", "Read"]]) {
    requireValue(Array.isArray(detail[kind]), "ReportDraftChildrenRequired", kind);
    detail[kind].forEach((child, index) => {
      object(child, kind);
      if (Object.hasOwn(child, key)) {
        omissions.push({ path: "/" + kind + "/" + index + "/" + key, original: structuredClone(child[key]) });
        delete child[key];
      }
    });
  }
  if (operation === "Create")
    validateReflectionCarrierShape(detail, schema, "detail");
  else
    checkHistoricalShape(detail, schema, "detail");
  return deepFreeze({ detail, omissions });
}
function checkHistoricalShape(value, schema, path) {
  const s = object(schema, "schema"), type = String(s.Type).toLowerCase();
  if (value === null)
    return;
  if (type === "array") {
    requireValue(Array.isArray(value), "ReportCarrierType", path);
    value.forEach((v, i) => checkHistoricalShape(v, s.Items, path + "/" + i));
  } else if (type === "object") {
    const props = s.Properties ? object(s.Properties, "properties") : {};
    for (const key of s.Required ?? [])
      requireValue(Object.hasOwn(object(value, path), key), "ReportCarrierRequired", path + "/" + key);
    for (const [key, child] of Object.entries(object(value, path))) {
      const childSchema = props[key] ?? s.AdditionalProperties;
      requireValue(childSchema !== void 0, "ReportCarrierExtensionNotExpressible", path + "/" + key);
      checkHistoricalShape(child, childSchema, path + "/" + key);
    }
  } else if (s.Format === "Int32" && typeof value === "string" && /^-?\d+$/.test(value)) {
    requireValue(Number.isInteger(Number(value)) && Number(value) >= -2147483648 && Number(value) <= 2147483647, "ReportCarrierType", path);
  } else
    validateReflectionCarrierShape(value, schema, path);
}

// dist/adapters/uat-data-report-draft-baseline.js
function projection(value, raw, path) {
  const schema = object(raw, "schema"), type = String(schema.Type).toLowerCase();
  if (type === "object") {
    const data = object(value, path), props = object(schema.Properties ?? {}, "Properties"), required = schema.Required ?? [], out = {};
    for (const key of required)
      requireValue(Object.hasOwn(data, key), "DataReportCarrierRequired", path + "/" + key);
    for (const [key, child] of Object.entries(data)) {
      const next = props[key] ?? schema.AdditionalProperties;
      requireValue(next !== void 0, "DataReportCarrierExtensionNotExpressible", path + "/" + key);
      if (child === null) {
        requireValue(!required.includes(key), "DataReportCarrierRequired", path + "/" + key);
        continue;
      }
      out[key] = projection(child, next, path + "/" + key);
    }
    return out;
  }
  if (type === "array") {
    requireValue(Array.isArray(value), "DataReportCarrierType", path);
    return value.map((v, i) => projection(v, schema.Items, path + "/" + i));
  }
  if (type === "number" && schema.Format === "Int32" && typeof value === "string") {
    requireValue(/^-?(0|[1-9]\d*)$/.test(value), "DataReportCarrierType", path);
    const number = Number(value);
    requireValue(Number.isInteger(number) && number >= -2147483648 && number <= 2147483647, "DataReportCarrierType", path);
    return number;
  }
  return value;
}
function inspectDataReportDraftBaseline(value, schema) {
  assertJson(value);
  return decodeDataReportCarrier(projection(value, schema, "detail"), schema);
}

// dist/adapters/claude-code.js
var ClaudeCodeHostAdapter = class extends NativeFileHostAdapter {
  constructor(evidence) {
    super("claude", evidence);
  }
  projectHandoff(result, command, pluginIdentity = product.plugins.claude, host = pluginIdentity === product.plugins.workbuddy ? "workbuddy" : "claude") {
    requireValue(product.plugins[host] === pluginIdentity, "ReleaseConnectionMismatch", "pluginIdentity");
    const call = (value) => {
      const original = object(value, "call");
      const prefix = toolPrefix;
      const registeredName = original.registeredToolName;
      requireValue(registeredName === void 0 || typeof registeredName === "string" && registeredName.startsWith(prefix), "UnregisteredTool", "call.registeredToolName");
      const registeredLogical = typeof registeredName === "string" ? registeredName.slice(prefix.length) : void 0;
      const logicalName = original.toolName ?? registeredLogical;
      requireValue(typeof logicalName === "string" && /^[a-z][a-z0-9_]+$/.test(logicalName), "UnregisteredTool", "call.toolName");
      requireValue(registeredLogical === void 0 || logicalName === registeredLogical, "UnregisteredTool", "call.toolName");
      return {
        toolName: logicalName,
        arguments: original.arguments,
        toolResolution: { connector: product.connector, pluginIdentity, logicalName, required: "LoadedToolInventory" }
      };
    };
    if (command === "plan execute" && result.status === "NeedsMcpCall") {
      const { calls, ...pending } = result;
      requireValue(Array.isArray(calls), "InvalidMcpContinuation", "calls");
      return { ...pending, nativeInvocations: calls.map((entry) => ({ id: entry.id, ...call(entry) })) };
    }
    const continuation = command === "list continuation" && result.continuation ? object(result.continuation, "continuation") : void 0;
    const next = command === "plan next" && result.next ? object(result.next, "next") : void 0;
    const namedCalls = continuation?.calls ?? next?.calls ?? (["fields reconcile", "list reconcile-create", "list reconcile-fields", "list reconcile-default", "list verify-create"].includes(command ?? "") ? result.calls : void 0);
    const namedInvocations = namedCalls ? Object.fromEntries(Object.entries(object(namedCalls, "calls")).map(([key, value]) => [key, Array.isArray(value) ? value.map(call) : call(value)])) : void 0;
    const agentClaim = command === "agent runtime-claim" ? object(result.nativeInvocation, "nativeInvocation") : void 0;
    const wireCall = agentClaim ?? (command === "agent runtime-prepare" ? void 0 : result.call);
    return {
      ...result,
      ...wireCall ? { nativeInvocation: { ...agentClaim, ...call(wireCall) } } : result.registeredToolName ? { nativeInvocation: call(result) } : {},
      ...Array.isArray(result.calls) ? { nativeInvocations: result.calls.map(call) } : {},
      ...namedInvocations ? { nativeInvocations: namedInvocations } : {},
      ...result.execution === "native-host-handoff" || result.execution === "codex-native-host-handoff" ? { execution: host === "claude" ? "claude-code-native-host-handoff" : "workbuddy-native-host-handoff" } : {}
    };
  }
};

// dist/adapters/uat-layout-context.js
function decodeUatLayoutContext(target, definitions, indexValue, layouts) {
  const index = object(indexValue, "objects.Data");
  requireValue(Array.isArray(index.Items), "IncompleteViewIndex", "Items");
  const entries = index.Items.filter((value) => object(value, "object").Kind === "View").map((value) => object(value, "View"));
  const ids = layouts.map((layout) => layout.definition.LayoutID), expected = entries.map((entry) => text(entry.ObjectID, "ObjectID"));
  requireValue(new Set(ids).size === ids.length && new Set(expected).size === expected.length && canonicalJson([...ids].sort()) === canonicalJson([...expected].sort()), "IncompleteLayoutContext", "views/index");
  for (const layout of layouts) {
    requireValue(layout.target.applicationId === target.applicationId && layout.target.listId === target.listId, "ViewOwnerMismatch", "layouts");
    const entry = entries.find((value) => value.ObjectID === layout.definition.LayoutID);
    for (const key of ["Type", "Title", "IsDefault"])
      requireValue(entry[key] === void 0 || entry[key] === layout.definition[key], "ViewIndexMismatch", key);
    requireValue(entry.Url === void 0 || entry.Url === object(layout.definition.Ext1 ?? {}, "Ext1").Url, "ViewIndexMismatch", "Url");
  }
  return { layouts: layouts.map((layout) => structuredClone(layout.definition)), viewIndex: entries.map((entry) => {
    requireValue(entry.Url == null || typeof entry.Url === "string", "IncompleteViewIndex", "Url");
    return { LayoutID: entry.ObjectID, ...entry.Url === void 0 ? {} : { Url: entry.Url } };
  }), fields: definitions.map(({ Definition: field }) => {
    const rules = typeof field.Rules === "string" ? parseViewReadJson(field.Rules) : field.Rules ?? null;
    assertJson(rules);
    return {
      FieldID: text(field.FieldID, "FieldID"),
      FieldName: text(field.FieldName, "FieldName"),
      InternalName: text(field.InternalName, "InternalName"),
      DisplayName: text(field.DisplayName, "DisplayName"),
      Type: text(field.Type, "Type"),
      Rules: rules,
      IsSystem: field.IsSystem === true
    };
  }) };
}

export {
  validateReflectionCarrierShape,
  NativeFileHostAdapter,
  CodexHostAdapter,
  bindCodexCreationHost,
  view_create_source_generated_default,
  UAT_VIEW_CONTRACT,
  UAT_VIEW_CREATE_CONTRACT,
  parseMcpBody,
  decodeUatView,
  encodeUatView,
  encodeUatViewColumns,
  encodeUatViewLayoutUpdate,
  encodeUatViewCreate,
  decodeUatMetadata,
  isMcpPermissionDenied,
  UAT_VIEW_READ_EXTENSION,
  UAT_METADATA_READ_VERSION,
  viewCreateFields,
  decodeUatMetadataReadV2,
  decodeUatLayoutMetadataRead,
  decodeFieldsReads,
  decodeFieldLookupSources,
  encodeFields,
  native_form_generated_default,
  encodeForm,
  encodeFormDisplay,
  decodeFormUpdateLayout,
  encodeFormUpdate,
  validateFormWire,
  decodeNotificationRules,
  encodeNotification,
  decodeNotification,
  workflow_native_codec_generated_default,
  validateWorkflowComponentCarrier,
  validateApprovalComponentCarrier,
  normalizeApprovalComponentRead,
  prepareApprovalComponentRename,
  renameApprovalComponentCarrier,
  decodeScheduledWorkflowSettings,
  encodeScheduledWorkflowSettings,
  validateScheduledComponentCarrier,
  renameScheduledComponentCarrier,
  validateWorkflowBundleCarrier,
  preserveWorkflowBundleCarrier,
  encodeWorkflowTriggerCandidate,
  analyzeWorkflowBundleSaveResponse,
  decodePublicForm,
  encodePublicForm,
  encodeBasicList,
  native_app_generated_default,
  decodeAppBaseline,
  encodeApp,
  decodeAppResourceBaseline,
  encodeAppResources,
  native_document_library_generated_default,
  documentReadBody,
  decodeDocumentList,
  decodeDocumentLayout,
  encodeDocument,
  encodeFormReportJson,
  decodeFormReportCarrier,
  encodeFormReportCarrier,
  renameFormReportCarrier,
  encodeDataReportJson,
  decodeDataReportCarrier,
  encodeDataReportCarrier,
  renameDataReportCarrier,
  requireDashboardCarrierSourceExtension,
  validateDashboardCarrier,
  decodeDashboardCarrier,
  encodeDashboardCarrier,
  validateDashboardWriteCarrier,
  renameDashboardCarrier,
  encodeDashboardCandidate,
  checkBusinessComponentScope,
  decodeBusinessIdAllocation,
  readBusinessComponentContract,
  readBusinessComponentDetail,
  readBusinessComponentSummaries,
  readBusinessCopilotDeployments,
  decodeKnowledgeDetail,
  encodeKnowledgeDetail,
  decodeCustomServiceDetail,
  encodeCustomServiceDetail,
  validateAkAgentCarrier,
  decodeAkAgentCarrier,
  akAgentDefinitionFromCarrier,
  encodeAkAgentCandidate,
  formReportDraftWireProjection,
  inspectDataReportDraftBaseline,
  ClaudeCodeHostAdapter,
  decodeUatLayoutContext
};
