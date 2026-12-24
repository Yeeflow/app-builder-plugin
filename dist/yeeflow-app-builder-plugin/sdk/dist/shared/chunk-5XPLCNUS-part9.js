import "./chunk-5XPLCNUS-part8.js";
import { assertJson, exact, requireValue, int64, text, sha256, object, canonicalJson, isBuilderWhitespace, ProtocolError, requireFixedResource, isNativeGuid, trimBuilderWhitespace, NativeJsonParseError, NativeJsonElement, nativeRecord, readNativeValue, parseNativeJson, materializeProviderJson, ordinalIgnoreCaseKey, serializeProviderJsonNode, NativeChildRuntimeError, validateResourceContents, deepFreeze } from "./chunk-5XPLCNUS-part0.js";
import { filterKey, mutateFilter, resolveFilterMetadata } from "./chunk-5XPLCNUS-part5.js";
import { supportedLayoutTypes, selectDefaultViewFields, defaultViewColumns, configureLayout, resolveDataFilterTarget, buildViewColumn, validateViewDefinitionFilter, candidate, workflowStorageJsonString } from "./chunk-5XPLCNUS-part8.js";
import { readNativeJsonDateTimeOffsetToken, writeNativeJsonDateTimeOffset, deserializeNativeJson, NativeJsonSerializerError, serializeNativeJson } from "./chunk-5XPLCNUS-part6.js";
import { NativeJsonDomArray, NativeJsonDomObject, NativeJsonDomNode, NativeJsonDomValue, nativeJsonDomTypes } from "./chunk-5XPLCNUS-part7.js";
import { nextFieldIndex, compileNativeJsonSchema, compileNativeJsonSchemaRaw } from "./chunk-5XPLCNUS-part3.js";
import { getNativeSchemaListDetails } from "./chunk-5XPLCNUS-part2.js";


// dist/core/domains/list/view-create.js
var systemFieldNames = { "-1": "ListDataID", "-2": "CreatedBy", "-3": "ModifiedBy", "-4": "Created", "-5": "Modified" };
function viewCreateFilterPath(input2) {
  return [0, 999, 104].includes(input2.layout?.type ?? 0) ? "/LayoutView/filter" : "/LayoutView/Filter";
}
function checkViewCreateInput(input2) {
  assertJson(input2);
  exact(input2, ["operation", "target", "owner", "metadataEvidence", "readActionHash", "fields", "title", "url", "isItemPerm", "read", "columns", "sort", "query", "filter", "fixedKeys"], ["isDefault", "layout"], "create");
  requireValue(input2.operation === "Create", "ViewModeUnsupported", "operation");
  exact(input2.target, ["applicationId", "listId", "objectId", "listType"], [], "target");
  int64(input2.target.applicationId);
  int64(input2.target.listId);
  int64(input2.target.objectId);
  exact(input2.owner, ["applicationId", "listId", "listSetId", "listType", "scope"], [], "owner");
  requireValue((input2.target.listType === 1 || input2.target.listType === 16 && input2.layout !== void 0) && input2.owner.listType === input2.target.listType && input2.owner.scope === "Application" && input2.owner.applicationId === input2.target.applicationId && input2.owner.listId === input2.target.listId, "ViewOwnerMismatch", "owner");
  text(input2.owner.listSetId, "listSetId");
  exact(input2.metadataEvidence, ["source", "contentHash", "complete"], [], "metadataEvidence");
  requireValue(["HostRead", "McpRead"].includes(input2.metadataEvidence.source) && input2.metadataEvidence.complete === true, "UntrustedMetadata", "metadataEvidence");
  sha256(input2.metadataEvidence.contentHash);
  sha256(input2.readActionHash);
  exact(input2.fields, ["listId", "values"], [], "fields");
  requireValue(input2.fields.listId === input2.target.listId && Array.isArray(input2.fields.values), "FieldSourceMismatch", "fields");
  const names3 = /* @__PURE__ */ new Set(), ids = /* @__PURE__ */ new Set();
  for (const field3 of input2.fields.values) {
    exact(field3, ["fieldId", "displayName", "fieldName", "type", "rules"], [], "field");
    const name = text(field3.fieldName, "fieldName"), rawId = text(field3.fieldId, "fieldId");
    const id11 = rawId.startsWith("-") ? rawId : int64(rawId);
    if (id11.startsWith("-"))
      requireValue(systemFieldNames[id11] === name, "UnsupportedSystemFieldBinding", "fields");
    text(field3.displayName, "displayName");
    text(field3.type, "type");
    requireValue(!ids.has(id11) && !names3.has(name), "DuplicateField", "fields");
    names3.add(name);
    ids.add(id11);
  }
  if (Object.hasOwn(input2, "isDefault"))
    requireValue(typeof input2.isDefault === "boolean", "InvalidDefaultView", "isDefault");
  text(input2.title, "title");
  text(input2.url, "url");
  requireValue(typeof input2.isItemPerm === "boolean" && Array.isArray(input2.read) && (input2.isItemPerm || input2.read.length === 0), "InvalidViewRead", "read");
  const principals2 = /* @__PURE__ */ new Set();
  for (const p of input2.read) {
    exact(p, ["ID", "Type"], [], "read");
    int64(p.ID);
    requireValue([1, 2, 3].includes(p.Type) && !principals2.has(p.Type + ":" + p.ID), "InvalidViewPrincipal", "read");
    principals2.add(p.Type + ":" + p.ID);
  }
  requireValue(Array.isArray(input2.columns) && (input2.layout !== void 0 || input2.columns.length > 0) && Array.isArray(input2.sort) && input2.sort.length <= 2 && Array.isArray(input2.query), "InvalidViewShape", "layout/sort/query");
  const selected = /* @__PURE__ */ new Set(), mobile = /* @__PURE__ */ new Set();
  for (const c of input2.columns) {
    exact(c, ["fieldName", "show", "mobile"], [], "columns");
    requireValue(names3.has(c.fieldName) && !selected.has(c.fieldName), "UnknownOrDuplicateField", "columns");
    selected.add(c.fieldName);
    requireValue(typeof c.show === "boolean" && Number.isInteger(c.mobile) && c.mobile >= 0 && c.mobile <= 5 && (c.mobile === 0 || !mobile.has(c.mobile)), "InvalidColumnSetting", "columns");
    if (c.mobile)
      mobile.add(c.mobile);
  }
  const sorts = /* @__PURE__ */ new Set();
  for (const s of input2.sort) {
    exact(s, ["fieldName", "descending"], [], "sort");
    requireValue(names3.has(s.fieldName) && !sorts.has(s.fieldName) && typeof s.descending === "boolean", "InvalidSort", "sort");
    sorts.add(s.fieldName);
  }
  requireValue(input2.query.every((name) => names3.has(name)) && new Set(input2.query).size === input2.query.length, "InvalidQuery", "query");
  requireValue(Array.isArray(input2.fixedKeys), "InvalidFixedKeys", "fixedKeys");
  const keys = input2.fixedKeys.map(filterKey);
  requireValue(new Set(keys).size === keys.length, "DuplicateFilterKey", "fixedKeys");
  requireValue(input2.filter.operation === "create", "InvalidFilterMode", "filter.operation");
  if (input2.layout) {
    exact(input2.layout, ["type", "settings", "context"], [], "layout");
    exact(input2.layout.context, ["fields", "layouts", "viewIndex"], ["appCategory"], "layout.context");
    requireValue(supportedLayoutTypes(input2.target.listType).includes(input2.layout.type), "UnsupportedViewType", "layout.type");
    object(input2.layout.settings, "layout.settings");
    requireValue(input2.columns.length === 0 && input2.sort.length === 0 && input2.query.length === 0, "AmbiguousLayoutSettings", "columns/sort/query");
    requireValue(Array.isArray(input2.layout.context.fields) && Array.isArray(input2.layout.context.layouts) && Array.isArray(input2.layout.context.viewIndex), "IncompleteLayoutContext", "layout.context");
    const native2 = input2.layout.context.fields;
    for (const field3 of input2.fields.values) {
      const matches7 = native2.filter((f) => f.FieldID === field3.fieldId);
      requireValue(matches7.length === 1 && matches7[0].FieldName === field3.fieldName && matches7[0].Type === field3.type && matches7[0].DisplayName === field3.displayName && canonicalJson(matches7[0].Rules) === canonicalJson(field3.rules), "LayoutFieldSourceMismatch", "layout.context.fields");
    }
  }
}
function buildViewCreate(input2, resources3 = []) {
  if (input2.layout) {
    const settings3 = structuredClone(input2.layout.settings);
    const ext = settings3.Ext1 === void 0 ? {} : object(settings3.Ext1, "settings.Ext1");
    requireValue(ext.Url === void 0 || ext.Url === input2.url, "AmbiguousLayoutSettings", "url");
    settings3.Ext1 = { ...ext, Url: input2.url };
    const { fields: fields3, viewIndex } = input2.layout.context;
    if (input2.target.listType === 1 && input2.layout.type === 0 && (input2.isDefault ?? viewIndex.length === 0) && !Object.hasOwn(settings3, "layout")) {
      const selected = selectDefaultViewFields(1, fields3);
      const title = fields3.find((field3) => field3.InternalName === "Title");
      if (title && !selected.includes(title))
        selected.unshift(title);
      settings3.layout = defaultViewColumns(selected);
    }
    const configured = configureLayout({
      operation: "create",
      type: input2.layout.type,
      settings: settings3,
      title: input2.title,
      isItemPerm: input2.isItemPerm,
      read: input2.read,
      ...input2.isDefault === void 0 ? {} : { isDefault: input2.isDefault }
    }, { ...input2.layout.context, listType: input2.target.listType, generatedId: input2.target.objectId, resources: resources3 });
    requireValue(configured.formulas.length === 0, "LayoutFormulaPending", "layout.settings");
    const target6 = resolveDataFilterTarget(configured.definition, viewCreateFilterPath(input2));
    const changed4 = mutateFilter(void 0, input2.filter, "create", input2.fields.values, input2.fixedKeys);
    resolveFilterMetadata(changed4.nodes, void 0, input2.fields.values);
    target6.parent[target6.property] = changed4.nodes;
    return { definition: target6.root, allocatedKeys: changed4.allocatedKeys };
  }
  const fields2 = new Map(input2.fields.values.map((f) => [f.fieldName, f]));
  const changed3 = mutateFilter(void 0, input2.filter, "create", input2.fields.values, input2.fixedKeys);
  resolveFilterMetadata(changed3.nodes, void 0, input2.fields.values);
  const definition2 = {
    LayoutID: input2.target.objectId,
    Type: 0,
    Title: input2.title,
    LayoutView: {
      layout: input2.columns.map((c, i) => {
        const f = fields2.get(c.fieldName);
        return buildViewColumn(f, c.show, i + 1, c.mobile);
      }),
      sort: input2.sort.map((s) => ({ SortName: s.fieldName, SortByDesc: s.descending })),
      query: input2.query.map((name) => {
        const f = fields2.get(name);
        return { FieldName: f.fieldName, ID: f.fieldId, Name: f.displayName, Type: f.type };
      }),
      filter: changed3.nodes
    },
    Ext1: { Url: input2.url },
    IsDefault: input2.isDefault ?? false,
    IsItemPerm: input2.isItemPerm,
    Read: structuredClone(input2.read)
  };
  return { definition: definition2, allocatedKeys: changed3.allocatedKeys };
}
function finishViewCreate(input2, built, resources3, validator3, dateEnvironment) {
  validateViewDefinitionFilter(input2.target, input2.fields.values, built.definition, validator3, viewCreateFilterPath(input2), dateEnvironment);
  const expected2 = buildViewCreate(input2, resources3);
  requireValue(canonicalJson(built.definition) === canonicalJson(expected2.definition) && canonicalJson(built.allocatedKeys) === canonicalJson(expected2.allocatedKeys), "CreateDefinitionMismatch", "definition");
  const paths3 = Object.keys(built.definition).map((key2) => "/" + key2);
  const referencedNames = /* @__PURE__ */ new Set([...input2.columns.map((c) => c.fieldName), ...input2.query, ...input2.sort.map((s) => s.fieldName)]);
  if (input2.layout) {
    const view3 = object(built.definition.LayoutView, "LayoutView");
    const ext = object(built.definition.Ext1, "Ext1");
    const add = (value3) => {
      if (typeof value3 === "string")
        referencedNames.add(value3);
      else if (value3 && !Array.isArray(value3) && typeof value3 === "object" && typeof value3.FieldName === "string")
        referencedNames.add(value3.FieldName);
    };
    for (const key2 of ["layout", "query"])
      if (Array.isArray(view3[key2]))
        view3[key2].forEach(add);
    for (const key2 of ["sort", "Sort"])
      if (Array.isArray(view3[key2]))
        for (const sort of view3[key2])
          add(object(sort, key2).SortName);
    for (const key2 of ["ColorClass", "TitleField", "ImageField", "SummaryField", "TaskNameField", "StartDateField", "EndDateField", "GroupByField"])
      add(view3[key2]);
    if ([100, 102].includes(built.definition.Type))
      Object.values(object(view3.Columns, "Columns")).forEach((v) => add(v));
    if (Array.isArray(view3.OtherField))
      view3.OtherField.forEach(add);
    for (const key2 of ["TitleField", "CoverField", "CategoryField"])
      add(ext[key2]);
    if (Array.isArray(view3.rowColor))
      for (const color2 of view3.rowColor) {
        const rules3 = object(color2, "rowColor").r;
        if (Array.isArray(rules3))
          for (const rule2 of rules3)
            add(object(rule2, "rowColor.r").FieldName);
      }
  }
  const nodes2 = resolveDataFilterTarget(built.definition, viewCreateFilterPath(input2)).current;
  for (const node3 of nodes2) {
    const leaves2 = Array.isArray(node3.conditions) && node3.conditions.length ? node3.conditions : [node3];
    for (const leaf of leaves2)
      referencedNames.add(text(object(leaf, "filter").left, "filter.left"));
  }
  const result3 = candidate({
    objectKind: "View",
    operation: "Create",
    target: input2.target,
    definition: built.definition,
    changedPaths: paths3,
    references: input2.fields.values.filter((f) => referencedNames.has(f.fieldName) && !f.fieldId.startsWith("-")).map((f) => ({ id: int64(f.fieldId), kind: "Field", ownerId: input2.target.listId })),
    resources: resources3
  });
  return { candidate: result3, diffPaths: paths3, allocatedKeys: built.allocatedKeys, projectionIgnored: [], payloadRemoved: [] };
}

// dist/core/domains/list/radio-choices.js
var palette = ["#1677ff", "#13c2c2", "#52c41a", "#faad14", "#fa541c", "#f5222d", "#722ed1", "#eb2f96"];
var record16 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var text4 = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3);
function radioChoiceColors(rules3, baseline, uuid2, fail12) {
  if (rules3.options != null)
    fail12("radio Rules.options is not supported; use Rules.choices.");
  if (!["choices", "show_color", "color_choices"].some((key2) => Object.hasOwn(rules3, key2)))
    return;
  const read7 = (key2) => Object.hasOwn(rules3, key2) ? rules3[key2] : baseline?.[key2];
  const choices = read7("choices"), enabled = read7("show_color");
  if (rules3.choices != null && !Array.isArray(rules3.choices))
    fail12("radio Rules.choices must be an array of non-empty strings.");
  if (Array.isArray(choices) && !choices.every(text4))
    fail12("radio Rules.choices entries must be non-empty strings; label/value objects are not supported.");
  if (enabled == null || enabled === false)
    return;
  if (enabled !== true)
    fail12("radio Rules.show_color must be a boolean.");
  if (!Array.isArray(choices) || !choices.length || !choices.every(text4))
    return fail12("radio Rules.show_color requires a non-empty Rules.choices array.");
  const requested = /* @__PURE__ */ new Map(), existing = /* @__PURE__ */ new Map();
  if (Object.hasOwn(rules3, "color_choices")) {
    if (!Array.isArray(rules3.color_choices))
      return fail12("radio Rules.color_choices must be an array.");
    for (const item3 of rules3.color_choices) {
      if (!record16(item3) || typeof item3.value !== "string" || requested.has(item3.value))
        return fail12("Each radio color must identify one unique choice by value.");
      requested.set(item3.value, item3);
    }
  }
  if (Array.isArray(baseline?.color_choices))
    for (const item3 of baseline.color_choices) {
      if (record16(item3) && typeof item3.value === "string")
        existing.set(item3.value, existing.has(item3.value) ? null : item3);
    }
  const colors = choices.map((value3, index3) => {
    const item3 = structuredClone(existing.get(value3) ?? { value: value3 }), change = requested.get(value3);
    existing.delete(value3);
    requested.delete(value3);
    item3.key ??= uuid2();
    if (change && Object.hasOwn(change, "color")) {
      if (!record16(change.color) || !text4(change.color.background) || !text4(change.color.color))
        return fail12("Each radio color requires background and foreground color strings.");
      item3.color = structuredClone(change.color);
    }
    item3.color ??= { background: palette[index3 % palette.length], color: "#ffffff" };
    return item3;
  });
  if (requested.size)
    fail12("radio Rules.color_choices contains an unknown choice.");
  return colors;
}

// dist/core/domains/list/field-rules.js
var record17 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var nonblank3 = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3);
function dataListLookupSourceIssue(rules3, integerToken = true) {
  if (!record17(rules3))
    return { path: "Rules", message: "Specify the source list and display field when creating a Lookup field." };
  const appId = rules3.appid;
  if (!integerToken || typeof appId !== "number" || !Number.isInteger(appId) || appId < -2147483648 || appId > 2147483647)
    return { path: "Rules.appid", message: "Specify the AppID of the Lookup source list." };
  for (const property7 of ["listid", "listsetid", "listfield"])
    if (!nonblank3(rules3[property7]))
      return { path: `Rules.${property7}`, message: `Specify the Lookup source ${property7}.` };
}
var FieldRulesError = class extends ProtocolError {
  details;
  constructor(type3, path, message2, allowed2, sample2) {
    super("datalist_field_rules_invalid", message2);
    this.message = message2;
    this.details = {
      fieldType: type3,
      invalidPath: path,
      allowedRules: fieldRuleContracts(allowed2),
      sampleRules: structuredClone(sample2 ?? null),
      retryInstruction: "Correct invalidPath using allowedRules and sampleRules, preserving unrecognized properties. Formula-backed values must be delegated to the Formula Agent."
    };
  }
};
function fieldRuleContracts(allowed2) {
  return Object.entries(allowed2).map(([name, node3]) => {
    const contract3 = record17(node3) ? node3 : {};
    return {
      name,
      valueType: typeof contract3.valueType === "string" ? contract3.valueType : null,
      description: typeof contract3.description === "string" ? contract3.description : null,
      enumValues: record17(contract3.enum) ? Object.keys(contract3.enum) : null,
      properties: record17(contract3.properties) ? fieldRuleContracts(contract3.properties) : null
    };
  });
}
function validateDataListFieldRules(type3, rules3, resources3, options = {}) {
  assertJson(rules3);
  if (record17(rules3) && Object.keys(rules3).length === 0)
    return;
  const schema4 = object(JSON.parse(requireFixedResource(resources3, `schemas/datalist/field/${type3}/schema.json`, "Schema").content), "schema");
  const allowed2 = object(object(object(schema4.configurations, "configurations").Rules, "Rules").properties, "properties");
  const fail12 = (path, message2) => {
    throw new FieldRulesError(type3, path, message2, allowed2, options.sampleRules);
  };
  if (!record17(rules3))
    fail12("Rules", "Data List field Rules must be a JSON object.");
  const requested = rules3, baseline = record17(options.baselineRules) ? options.baselineRules : void 0;
  const same20 = (a, b) => canonicalJson(a ?? null) === canonicalJson(b ?? null);
  const changed3 = (...keys) => !baseline || keys.some((key2) => !same20(requested[key2], baseline[key2]));
  function stringArray(value3, path, emptyMessage, entryMessage) {
    if (!Array.isArray(value3))
      fail12(path, emptyMessage);
    if (!value3.every(nonblank3))
      fail12(path, entryMessage);
  }
  if (type3 === "radio" && changed3("choices") && Object.hasOwn(requested, "choices"))
    stringArray(requested.choices, "Rules.choices", "Rules.choices must be an array of non-empty strings.", "Rules.choices entries must be non-empty strings; label/value objects are not supported.");
  if (type3 === "richtext" && changed3("richtext-type", "richtext-choose-toolbar")) {
    const custom = requested["richtext-type"] === "custom", has = Object.hasOwn(requested, "richtext-choose-toolbar");
    if (has && !custom)
      fail12("Rules.richtext-choose-toolbar", "Rules.richtext-choose-toolbar is allowed only when Rules.richtext-type is 'custom'.");
    if (custom)
      stringArray(requested["richtext-choose-toolbar"], "Rules.richtext-choose-toolbar", "Rules.richtext-type 'custom' requires Rules.richtext-choose-toolbar as a string array.", "Rules.richtext-choose-toolbar entries must be non-empty strings.");
  }
  if (type3 === "rate" && changed3("rate-type", "icon")) {
    const custom = requested["rate-type"] === "custom";
    if (Object.hasOwn(requested, "icon") && !custom)
      fail12("Rules.icon", "Rules.icon is allowed only when Rules.rate-type is 'custom'.");
    if (custom && !nonblank3(requested.icon))
      fail12("Rules.icon", "Rules.rate-type 'custom' requires a non-empty FontAwesome class in Rules.icon.");
  }
  if (type3 === "list" && changed3("list-variables") && Object.hasOwn(requested, "list-variables")) {
    const variables6 = requested["list-variables"];
    if (!Array.isArray(variables6) || variables6.length === 0)
      fail12("Rules.list-variables", "Rules.list-variables must be a non-empty array.");
    for (const [index3, entry] of variables6.entries()) {
      const path = `Rules.list-variables[${index3}]`;
      if (!record17(entry))
        fail12(path, `${path} must be an object.`);
      const variable5 = entry;
      if (!nonblank3(variable5.idx))
        fail12(`${path}.idx`, `${path}.idx must be a non-empty string.`);
      if (!isNativeGuid(String(variable5.idx)))
        fail12(`${path}.idx`, `${path}.idx must be a UUID.`);
      for (const key2 of ["id", "name", "type"])
        if (!nonblank3(variable5[key2]))
          fail12(`${path}.${key2}`, `${path}.${key2} must be a non-empty string.`);
      const childType = trimBuilderWhitespace(String(variable5.type));
      if (!["text", "number", "boolean", "date", "file", "metadata", "user", "costcenter", "groupselect", "location", "lookup", "img", "mutiple-metadata"].includes(childType))
        fail12(`${path}.type`, `${path}.type is not a supported list-variable type.`);
      if (typeof variable5.editable !== "boolean")
        fail12(`${path}.editable`, `${path}.editable must be a boolean.`);
      if (Object.hasOwn(variable5, "displayFieldName") && !nonblank3(variable5.displayFieldName))
        fail12(`${path}.displayFieldName`, `${path}.displayFieldName must be a non-empty FieldName string.`);
      if (!Object.hasOwn(variable5, "value")) {
        if (["metadata", "mutiple-metadata", "lookup"].includes(childType))
          fail12(`${path}.value`, `${path}.value is required when type is '${childType}'.`);
        continue;
      }
      let value3 = variable5.value;
      if (childType === "lookup" && typeof value3 === "string") {
        try {
          value3 = JSON.parse(value3);
        } catch {
          fail12(`${path}.value`, `${path}.value must be a JSON object for lookup fields.`);
        }
      }
      if (!record17(value3))
        fail12(`${path}.value`, `${path}.value must be an object.`);
      const source3 = value3;
      if (["metadata", "mutiple-metadata"].includes(childType) && (!(typeof source3.source === "string" && ["0", "app"].includes(source3.source)) || !nonblank3(source3.categoryId)))
        fail12(`${path}.value`, `${path}.value requires source ('0' or 'app') and non-empty categoryId.`);
      if (childType === "lookup" && !nonblank3(source3.ListID))
        fail12(`${path}.value.ListID`, `${path}.value.ListID must be a non-empty string.`);
    }
  }
  function visit3(value3, contracts, path, original) {
    for (const [name, item3] of Object.entries(value3)) {
      if (original && Object.hasOwn(original, name) && same20(item3, original[name]))
        continue;
      const contract3 = contracts[name];
      if (!record17(contract3))
        continue;
      const location = `${path}.${name}`, formula = contract3.isFormula === true;
      if (formula && !options.allowFormulaValues)
        fail12(location, `${location} is formula-backed and must be configured through a Formula Agent.`);
      if (item3 === null)
        fail12(location, `${location} cannot be null.`);
      const kind3 = contract3.valueType;
      const valid = kind3 === "string" ? typeof item3 === "string" : kind3 === "boolean" ? typeof item3 === "boolean" : kind3 === "number" ? typeof item3 === "number" : kind3 === "array" ? Array.isArray(item3) : kind3 === "object" ? record17(item3) : kind3 === "enum" ? !record17(item3) && !Array.isArray(item3) : true;
      if (!valid)
        fail12(location, `${location} must have Schema valueType '${kind3}'.`);
      if (formula && options.allowFormulaValues && Array.isArray(item3) && item3.length === 0)
        fail12(location, `${location} must contain a non-empty formula token array.`);
      if (record17(contract3.properties) && record17(item3))
        visit3(item3, contract3.properties, location, record17(original?.[name]) ? original[name] : void 0);
      if (kind3 === "enum" && record17(contract3.enum) && !Object.hasOwn(contract3.enum, JSON.stringify(item3).replace(/^"|"$/g, "")))
        fail12(location, `${location} must be one of: ${Object.keys(contract3.enum).join(", ")}.`);
    }
  }
  visit3(requested, allowed2, "Rules", baseline);
}

// dist/core/domains/list/field-date-default.js
var datePickerMode = "date_type";
var datePickerTimeZoneResource = "timezone/timezone.json";
var unixEpochTicks = 621355968000000000n;
var utcOffset = () => ({ offsetTicks: "0" });
function zoneCandidates(timeZone) {
  if (typeof timeZone === "string") {
    const zone = trimBuilderWhitespace(timeZone);
    if (!zone.startsWith("{"))
      return zone ? [zone] : [];
    try {
      timeZone = JSON.parse(zone);
    } catch {
      return [];
    }
  }
  if (timeZone === null || typeof timeZone !== "object")
    return [];
  const profile = timeZone;
  return [profile.fe, profile.be].flatMap((value3) => typeof value3 === "string" && !isBuilderWhitespace(value3) ? [trimBuilderWhitespace(value3)] : []);
}
function zoneFormat(zone) {
  if (/^[+-]/.test(zone))
    return void 0;
  try {
    return new Intl.DateTimeFormat("en", { timeZone: zone, calendar: "gregory", numberingSystem: "latn", year: "numeric", month: "2-digit", day: "2-digit" });
  } catch (error2) {
    if (!(error2 instanceof RangeError))
      throw error2;
  }
}
function timeZoneFormat(timeZone, loadZones) {
  let zones;
  for (const candidate2 of zoneCandidates(timeZone)) {
    const direct2 = zoneFormat(candidate2);
    if (direct2)
      return direct2;
    zones ??= loadZones();
    if (!Array.isArray(zones))
      continue;
    const mapped = zones.find((entry) => typeof entry?.be === "string" && entry.be.toLowerCase() === candidate2.toLowerCase());
    const format = typeof mapped?.fe === "string" ? zoneFormat(mapped.fe) : void 0;
    if (format)
      return format;
  }
}
function validateSpecifiedDatePickerDefault(defaultValue2, invalid50) {
  if (typeof defaultValue2 === "string" && readNativeJsonDateTimeOffsetToken(JSON.stringify(defaultValue2), utcOffset))
    return defaultValue2;
  return invalid50("DefaultValue", "Rules.date_type '1' requires a valid ISO date in DefaultValue.");
}
function resolveDatePickerDefault(mode, defaultValue2, context3, loadZones, invalid50) {
  if (mode === "none")
    return void 0;
  if (mode === "1")
    return validateSpecifiedDatePickerDefault(defaultValue2, invalid50);
  if (mode !== "0")
    return invalid50("Rules.date_type", "Rules.date_type must be the string 'none', '0', or '1'.");
  const timestamp = context3.currentTime;
  const parsed = typeof timestamp === "string" ? readNativeJsonDateTimeOffsetToken(JSON.stringify(timestamp), utcOffset) : void 0;
  if (!parsed)
    return invalid50("DefaultValue", "The run context currentTime must be a valid ISO date-time for a 'today' default.");
  const format = timeZoneFormat(context3.timeZone, loadZones);
  if (!format)
    return writeNativeJsonDateTimeOffset(parsed).slice(1, 11);
  const ticks = parsed.utcTicks - unixEpochTicks;
  const utcMilliseconds = Number((ticks < 0n ? ticks - 9999n : ticks) / 10000n);
  const parts2 = new Map(format.formatToParts(utcMilliseconds).map((part3) => [part3.type, part3.value]));
  return `${parts2.get("year").padStart(4, "0")}-${parts2.get("month")}-${parts2.get("day")}`;
}

// dist/core/domains/list/field-lookup.js
var ancillary = ["list_tooltip_field", "sort-first", "sort-second", "search-fields", "addition"];
var isArray = (node3) => node3 instanceof NativeJsonDomArray || Array.isArray(node3);
var isObject2 = (node3) => node3 instanceof NativeJsonDomObject || node3 !== null && typeof node3 === "object" && !(node3 instanceof NativeJsonDomNode) && !Array.isArray(node3);
var get = (owner, key2) => owner instanceof NativeJsonDomObject ? owner.get(key2) : Object.hasOwn(owner, key2) ? owner[key2] : null;
var at4 = (array19, index3) => array19 instanceof NativeJsonDomArray ? array19.get(index3) : array19[index3];
var count = (array19) => array19 instanceof NativeJsonDomArray ? array19.count : array19.length;
function setString(owner, key2, value3) {
  if (owner instanceof NativeJsonDomNode)
    owner.set(key2, NativeJsonDomValue.create(value3, nativeJsonDomTypes.string));
  else if (Array.isArray(owner))
    owner[key2] = value3;
  else
    owner[key2] = value3;
}
var string2 = (node3) => {
  if (typeof node3 === "string")
    return node3;
  if (!(node3 instanceof NativeJsonDomValue))
    return null;
  const value3 = node3.tryGetValue(nativeJsonDomTypes.string);
  return value3.success && typeof value3.value === "string" ? value3.value : null;
};
var nodeText2 = (node3) => node3 === null ? null : string2(node3) ?? (node3 instanceof NativeJsonDomNode ? node3.toJsonString() : JSON.stringify(node3));
var fieldName2 = (node3) => {
  const value3 = string2(node3);
  return value3 === null || isBuilderWhitespace(value3) ? null : trimBuilderWhitespace(value3);
};
function rejectDirectFieldLookupFilter(requested, fail12) {
  if (requested?.tryGetProperty("listfilter") !== void 0)
    fail12("Rules.listfilter", "Configure Lookup filters through data_filter_configure.");
}
function validateFieldLookupRebind(rules3, original, changes, requested, fail12) {
  const previous = nodeText2(original === null ? null : get(original, "listid"));
  if (previous === null || isBuilderWhitespace(previous) || /^0+$/.test(previous) || previous === nodeText2(get(rules3, "listid")))
    return;
  const filter2 = get(rules3, "listfilter");
  if (isArray(filter2) && count(filter2) > 0)
    fail12("Rules.listfilter", "Clear the existing Lookup filter before changing the source list, then configure the filter against the new source through data_filter_configure.");
  for (const property7 of ancillary) {
    if (requested?.tryGetProperty(property7)?.valueKind !== "Null")
      continue;
    if (rules3 instanceof NativeJsonDomObject)
      rules3.remove(property7);
    else
      delete rules3[property7];
  }
  if (get(changes, "listfield") === null || fieldName2(get(rules3, "listfield")) === null)
    fail12("Rules.listfield", "Specify the display field of the new Lookup source list.");
  const requireReference = (path, node3, change) => {
    if (change === null && (isArray(node3) ? count(node3) > 0 : isObject2(node3) || fieldName2(node3) !== null))
      fail12(`Rules.${path.replace("/", ".")}`, `Specify or clear the Lookup ${path} setting when changing the source list.`);
  };
  requireReference("list_tooltip_field", get(rules3, "list_tooltip_field"), get(changes, "list_tooltip_field"));
  for (const property7 of ["sort-first", "sort-second"]) {
    const sort = get(rules3, property7), sortChange = get(changes, property7);
    if (isObject2(sort))
      requireReference(`${property7}/SortName`, get(sort, "SortName"), isObject2(sortChange) ? get(sortChange, "SortName") : null);
  }
  for (const property7 of ["search-fields", "addition"])
    requireReference(property7, get(rules3, property7), get(changes, property7));
}
function addReference(references2, owner, key2, path) {
  const name = fieldName2(get(owner, key2));
  if (name !== null)
    references2.push({ name, path, set: (value3) => setString(owner, key2, value3) });
}
function sourceBinding(rules3, requested, fail12) {
  const includes = (name) => requested?.tryGetProperty(name) !== void 0;
  const sourceChanged = requested === null || ["listid", "appid", "listsetid"].some(includes);
  const references2 = [];
  for (const name of ["listfield", "list_tooltip_field"])
    if (sourceChanged || includes(name))
      addReference(references2, rules3, name, `Rules.${name}`);
  for (const name of ["sort-first", "sort-second"]) {
    const sort = get(rules3, name);
    if ((sourceChanged || includes(name)) && isObject2(sort))
      addReference(references2, sort, "SortName", `Rules.${name}.SortName`);
  }
  const search2 = get(rules3, "search-fields");
  if ((sourceChanged || includes("search-fields")) && isArray(search2))
    for (let index3 = 0; index3 < count(search2); index3++) {
      const name = string2(at4(search2, index3)), path = `Rules.search-fields[${index3}]`;
      if (name === null || isBuilderWhitespace(name))
        fail12(path, "Each Lookup search field must be a non-empty source field reference.");
      const position = index3;
      references2.push({ name, path, set: (value3) => setString(search2, position, value3) });
    }
  const listId = nodeText2(get(rules3, "listid"));
  const addition = get(rules3, "addition");
  if ((sourceChanged || includes("addition")) && isArray(addition) && listId !== null && !isBuilderWhitespace(listId))
    for (let index3 = 0; index3 < count(addition); index3++) {
      const mapping2 = at4(addition, index3);
      if (isObject2(mapping2))
        addReference(references2, mapping2, "FieldName", `Rules.addition[${index3}].FieldName`);
    }
  if (references2.length === 0)
    return [];
  if (listId === null || isBuilderWhitespace(listId))
    fail12("Rules.listid", "Specify the source list before configuring Lookup source fields.");
  return [{ listId, appId: get(rules3, "appid"), listSetId: get(rules3, "listsetid"), path: "Rules.", references: references2 }];
}
function sublistBindings(rules3) {
  const variables6 = get(rules3, "list-variables");
  if (!isArray(variables6))
    return [];
  const result3 = [];
  const display2 = (node3) => isObject2(node3) ? fieldName2(get(node3, "FieldName")) ?? fieldName2(get(node3, "fieldName")) : fieldName2(node3);
  for (let index3 = 0; index3 < count(variables6); index3++) {
    const variable5 = at4(variables6, index3);
    if (!isObject2(variable5) || string2(get(variable5, "type")) !== "lookup")
      continue;
    const raw3 = get(variable5, "value");
    let value3 = isObject2(raw3) ? raw3 : null;
    const encoded = fieldName2(raw3);
    if (encoded !== null) {
      try {
        const parsed = variable5 instanceof NativeJsonDomObject ? NativeJsonDomNode.parse(encoded, void 0, {}, variable5.hashContext) : JSON.parse(encoded);
        if (isObject2(parsed))
          value3 = parsed;
      } catch (error2) {
        if (!(error2 instanceof NativeJsonParseError || error2 instanceof SyntaxError))
          throw error2;
      }
    }
    if (value3 === null)
      continue;
    const name = display2(get(variable5, "displayFieldName")) ?? ["displayFieldName", "listfield", "listField", "displayField"].map((property7) => display2(get(value3, property7))).find((reference) => reference !== null);
    const listId = fieldName2(get(value3, "ListID")), path = `Rules.list-variables[${index3}]`;
    if (!name || listId === null)
      continue;
    result3.push({
      listId,
      appId: get(value3, "AppID"),
      listSetId: get(value3, "ListSetID"),
      path: `${path}.value.`,
      sublist: true,
      references: [{ name, path: `${path}.displayFieldName`, set: (resolved) => setString(variable5, "displayFieldName", resolved) }]
    });
  }
  return result3;
}
function collectFieldLookupBindings(type3, rules3, requested, fail12) {
  if (type3 === "lookup")
    return sourceBinding(rules3, requested, fail12);
  if (type3 === "list" && (requested === null || requested.tryGetProperty("list-variables") !== void 0))
    return sublistBindings(rules3);
  return [];
}
function applyFieldLookupBinding(binding3, metadata5, fail12) {
  const { listId, path, sublist, appId, listSetId, references: references2 } = binding3;
  const listKey = sublist ? "ListID" : "listid", appKey = sublist ? "AppID" : "appid", setKey = sublist ? "ListSetID" : "listsetid";
  if (metadata5?.ListId !== listId || metadata5.Fields === null)
    fail12(path + listKey, `Cannot verify the fields of Lookup source list '${listId}'.`);
  if (appId !== null && nodeText2(appId) !== String(metadata5.AppId))
    fail12(path + appKey, `The ${appKey} does not match Lookup source list '${listId}'.`);
  if (listSetId !== null && nodeText2(listSetId) !== metadata5.ListSetId)
    fail12(path + setKey, `The ${setKey} does not match Lookup source list '${listId}'.`);
  for (const { name, path: fieldPath, set: set2 } of references2) {
    const matches7 = /* @__PURE__ */ new Set();
    for (const field3 of metadata5.Fields)
      if (field3 !== null && (field3.FieldName === name || field3.InternalName === name))
        matches7.add(field3.FieldName);
    const [resolved] = matches7;
    if (matches7.size !== 1 || resolved == null)
      fail12(fieldPath, `Field '${name}' is missing or ambiguous in Lookup source list '${listId}'.`);
    set2(resolved);
  }
}

// dist/core/domains/list/field-configure.js
var record18 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var nonblank4 = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3);
var DATA_LIST_FIELD_METADATA = {
  autonumber: ["Text", false, 3],
  checkbox: ["Text", true, 1],
  "cost-center-picker": ["Text", false, 1],
  currency: ["Decimal", false, 1],
  datepicker: ["Datetime", true, 1],
  "file-upload": ["Text", false, 1],
  hyperlink: ["Text", false, 1],
  "icon-upload": ["Text", false, 1],
  "identity-picker": ["Text", false, 1],
  input: ["Text", true, 1],
  input_number: ["Decimal", false, 1],
  list: ["Text", false, 1],
  "location-picker": ["Text", false, 1],
  lookup: ["Text", false, 1],
  metadata: ["Bigint", true, 1],
  "mutiple-metadata": ["Text", true, 1],
  "organization-picker": ["Text", false, 1],
  percent: ["Decimal", false, 1],
  radio: ["Text", true, 1],
  rate: ["Decimal", false, 1],
  richtext: ["Text", false, 1],
  signer: ["Text", false, 1],
  switch: ["Bit", false, 1],
  tag: ["Text", false, 1],
  textarea: ["Text", false, 1],
  time: ["Datetime", false, 1]
};
function merge(target6, changes) {
  for (const [key2, value3] of Object.entries(changes)) {
    if (record18(target6[key2]) && record18(value3))
      merge(target6[key2], value3);
    else
      target6[key2] = structuredClone(value3);
  }
}
function precision(rules3) {
  const value3 = rules3["rounded-to"];
  if (value3 == null)
    return;
  const normalized = typeof value3 === "string" && /^[0-9]+$/.test(value3) ? Number(value3) : value3;
  requireValue(typeof normalized === "number" && Number.isInteger(normalized) && normalized >= 0 && normalized <= 10, "datalist_field_invalid", "rules.rounded-to must be a string or number from 0 to 10.");
  rules3["rounded-to"] = String(normalized);
}
function thousandths(rules3) {
  if (typeof rules3.displayThousandths === "number" && Number.isInteger(rules3.displayThousandths) && rules3.displayThousandths >= -2147483648 && rules3.displayThousandths <= 2147483647)
    rules3.displayThousandths = String(rules3.displayThousandths);
}
function percent(value3, name) {
  let numeric;
  if (typeof value3 === "number")
    numeric = value3;
  else {
    requireValue(nonblank4(value3), "datalist_field_invalid", `${name} must be a number or a percentage such as '20%'.`);
    let trimmed = trimBuilderWhitespace(value3);
    const suffix = trimmed.endsWith("%");
    if (suffix)
      trimmed = trimBuilderWhitespace(trimmed.slice(0, -1));
    requireValue(/^[+-]?(?:[\d,]+(?:\.\d*)?|\.\d+)[+-]?$/.test(trimmed), "datalist_field_invalid", `${name} must be a number or a percentage such as '20%'.`);
    if (/[+-]$/.test(trimmed))
      trimmed = trimmed.at(-1) + trimmed.slice(0, -1);
    numeric = Number(trimmed.replace(/,/g, ""));
    if (suffix || Math.abs(numeric) > 1)
      numeric /= 100;
  }
  requireValue(Number.isFinite(numeric), "datalist_field_invalid", name);
  return Math.abs(numeric) > 1 ? numeric / 100 : numeric;
}
function normalizeDataListFieldDefault(type3, value3) {
  if (type3 === "switch") {
    const requested = typeof value3 === "boolean" ? String(value3) : typeof value3 === "string" ? trimBuilderWhitespace(value3).toLowerCase() : "";
    if (["true", "yes", "y", "1", "是", "是的", "对", "开启", "开", "启用"].includes(requested))
      return "true";
    if (["false", "no", "n", "0", "否", "不是", "不", "关闭", "关", "禁用"].includes(requested))
      return "false";
    throw new Error("switch defaultValue must clearly mean true/yes/是 or false/no/否.");
  }
  if (["organization-picker", "identity-picker", "location-picker"].includes(type3) && typeof value3 === "string" && (["CurrentUser", "当前用户"].includes(trimBuilderWhitespace(value3)) || type3 === "organization-picker" && ["当前用户部门", "当前用户所属部门"].includes(trimBuilderWhitespace(value3))))
    return "CurrentUser";
  return type3 === "percent" ? String(percent(value3, "defaultValue")) : structuredClone(value3);
}
var fileCategories = { doc: "word", docx: "word", xls: "excel", xlsx: "excel", ppt: "ppt", pptx: "ppt", pdf: "pdf", jpg: "img", jpeg: "img", png: "img", gif: "img", webp: "img", mp4: "video", mov: "video", avi: "video", mkv: "video", mp3: "audio", wav: "audio", aac: "audio", flac: "audio" };
function fileTypes(rules3) {
  const supplied = rules3.file_types, configured = record18(supplied) ? supplied : {}, requested = Array.isArray(supplied) ? supplied : configured.value;
  requireValue(Array.isArray(requested), "datalist_field_invalid", "file-upload Rules.file_types must be an array of extensions or an object with a value array.");
  const values3 = [], custom = [];
  for (const item3 of requested) {
    requireValue(nonblank4(item3), "datalist_field_invalid", "file-upload Rules.file_types.value entries must be non-empty strings.");
    const value3 = trimBuilderWhitespace(item3).toLowerCase(), category3 = ["word", "excel", "ppt", "pdf", "img", "video", "audio"].includes(value3) ? value3 : fileCategories[value3];
    if (category3) {
      if (!values3.includes(category3))
        values3.push(category3);
    } else if (value3 !== "other")
      custom.push(value3.replace(/^\.+/, ""));
  }
  if (nonblank4(configured.cusValue))
    custom.push(...configured.cusValue.split(",").map((value3) => trimBuilderWhitespace(value3).replace(/^\.+/, "").toLowerCase()).filter(Boolean));
  const unique3 = [...new Set(custom)];
  requireValue(!requested.some((value3) => typeof value3 === "string" && value3.toLowerCase() === "other") || unique3.length > 0, "datalist_field_invalid", "file-upload Rules.file_types.value 'other' requires Rules.file_types.cusValue.");
  if (unique3.length) {
    values3.push("other");
    configured.cusValue = unique3.join(",");
  } else
    delete configured.cusValue;
  configured.value = values3;
  rules3.file_types = configured;
  rules3.file_typeslimit = true;
}
function normalizeRequested(type3, rules3, create, uuid2, baseline) {
  const result3 = structuredClone(rules3);
  if (type3 === "calculated-column") {
    if (nonblank4(result3.calculated_result))
      result3.calculated_result = { type: result3.calculated_result };
    if (record18(result3.calculated_result) && result3.calculated_result.type === "textarea")
      result3.calculated_result.type = "text";
  }
  if (type3 === "autonumber") {
    for (const key2 of ["prefix", "suffix"])
      if (typeof result3[key2] === "string")
        result3[key2] = { value: result3[key2] };
  }
  if (type3 === "radio") {
    const colors = radioChoiceColors(result3, baseline, uuid2, (message2) => {
      throw new ProtocolError("datalist_field_invalid", message2);
    });
    if (colors)
      result3.color_choices = colors;
  }
  if (type3 === "file-upload") {
    if (result3.file_types != null)
      fileTypes(result3);
    else if (create)
      result3.file_typeslimit = false;
  }
  if (type3 === "lookup" && Array.isArray(result3.addition)) {
    for (const item3 of result3.addition)
      if (record18(item3))
        item3.IsShow ??= true;
  }
  if (type3 === "percent") {
    for (const key2 of ["number_min", "number_max"])
      if (result3[key2] != null)
        result3[key2] = percent(result3[key2], `rules.${key2}`);
  }
  if (["input_number", "currency", "percent"].includes(type3))
    precision(result3);
  if (["input_number", "currency"].includes(type3))
    thousandths(result3);
  if (create && type3 === "list" && Array.isArray(result3["list-variables"]))
    result3["list-variables"] = result3["list-variables"].map((entry, index3) => {
      if (!record18(entry) || Object.keys(entry).some((key2) => !["idx", "id", "name", "type", "editable", "value", "displayFieldName"].includes(key2)) || !Object.hasOwn(entry, "type") || !Object.hasOwn(entry, "editable"))
        return entry;
      const normalized = { idx: uuid2(), id: `field_${index3 + 1}`, name: nonblank4(entry.name) ? trimBuilderWhitespace(entry.name) : `field${index3 + 1}`, type: structuredClone(entry.type), editable: structuredClone(entry.editable) };
      for (const key2 of ["value", "displayFieldName"])
        if (entry[key2] != null)
          normalized[key2] = structuredClone(entry[key2]);
      return normalized;
    });
  return result3;
}
function validateListFieldCreateRules(change, resources3, uuid2) {
  const { type: type3, rules: rules3 } = change;
  if (change.defaultValue !== void 0)
    normalizeDataListFieldDefault(type3, change.defaultValue);
  if (rules3 === void 0)
    return;
  const normalized = normalizeRequested(type3, rules3, true, uuid2);
  validateDataListFieldRules(type3, normalized, resources3, { allowFormulaValues: type3 === "calculated-column" });
}
function normalizeRules(field3, create) {
  const rules3 = object(field3.Rules, "Rules"), type3 = field3.Type;
  if (["input_number", "currency", "percent"].includes(type3)) {
    precision(rules3);
    rules3["rounded-to"] ??= "0";
    if (type3 !== "percent") {
      thousandths(rules3);
      rules3.displayThousandths ??= "0";
    }
    return;
  }
  if (create && ["radio", "checkbox"].includes(type3)) {
    rules3.displayStyle ??= "dropdown";
    return;
  }
  if (create && type3 === "file-upload") {
    if (rules3.file_types == null)
      rules3.file_typeslimit = false;
    return;
  }
  if (type3 === "calculated-column" && record18(rules3.calculated_result)) {
    const result3 = rules3.calculated_result;
    if (!record18(result3.attrs))
      result3.attrs = {};
    if (["number", "currency"].includes(String(result3.type))) {
      const attrs = result3.attrs;
      precision(attrs);
      attrs["rounded-to"] ??= "0";
      thousandths(attrs);
      attrs.displayThousandths ??= "0";
    }
  }
}
function configureDataListFields(input2) {
  assertJson(input2.fields);
  assertJson(input2.changes);
  requireValue(input2.changes.length > 0, "EmptyFieldsBatch", "changes");
  const fields2 = structuredClone(input2.fields), configured = [];
  for (const field3 of fields2) {
    field3.Rules ??= {};
    if (field3.DefaultValue == null)
      delete field3.DefaultValue;
  }
  for (const [changeIndex, change] of input2.changes.entries()) {
    requireValue(nonblank4(change.type), "InvalidString", "type");
    const type3 = trimBuilderWhitespace(change.type);
    requireValue(Object.hasOwn(DATA_LIST_FIELD_METADATA, type3) || type3 === "calculated-column", "UnsupportedFieldType", type3);
    const fieldName4 = nonblank4(change.fieldName) ? trimBuilderWhitespace(change.fieldName) : void 0;
    requireValue(!input2.createOnly || !fieldName4, "ExistingFieldOutsideCreateScope", "fieldName");
    const matches7 = fields2.filter((field4) => field4.FieldName === fieldName4);
    requireValue(!fieldName4 || matches7.length === 1, "FieldNotFoundOrAmbiguous", fieldName4 ?? "fieldName");
    const existing = fieldName4 ? matches7[0] : void 0, create = !existing;
    requireValue(create || change.internalName === void 0 || existing?.InternalName === change.internalName, "ImmutableFieldInternalName", "InternalName");
    requireValue(!create || change.displayName !== void 0 && change.internalName !== void 0, "FieldNamesRequired", "displayName/internalName");
    if (create && type3 === "lookup") {
      const issue4 = dataListLookupSourceIssue(change.rules);
      if (issue4)
        throw new FieldRulesError(type3, issue4.path, issue4.message, {});
    }
    const allocation = input2.allocations[changeIndex];
    let uuidIndex = 0;
    const uuid2 = () => text(allocation?.uuids?.[uuidIndex++], "allocatedUuid");
    const sample2 = () => {
      const value3 = object(JSON.parse(requireFixedResource(input2.resources, `samples/datalist/field/${type3}/default.json`, "Sample").content), "sample");
      requireValue(value3.Type === type3, "FieldSampleMismatch", type3);
      return value3;
    };
    let field3 = existing ? structuredClone(existing) : sample2();
    if (create) {
      requireValue(allocation, "MissingFieldIdAllocation", type3);
      field3.FieldID = int64(allocation.fieldId);
      field3.DefaultValue = null;
      normalizeRules(field3, true);
    }
    const originalType = field3.Type;
    if (existing?.IsSystem) {
      requireValue(existing.FieldName === "Title", "SystemFieldProtected", fieldName4);
      requireValue(change.isUnique === void 0, "SystemTitleUniqueProtected", "IsUnique");
    }
    if (originalType !== type3) {
      requireValue(!(originalType === "input" && record18(field3.Rules) && field3.Rules.encrypt === true), "EncryptedFieldTypeImmutable", "Type");
      requireValue(["input", "radio"].includes(originalType) && ["input", "radio"].includes(type3) || ["input_number", "currency", "percent"].includes(originalType) && ["input_number", "currency", "percent"].includes(type3), "FieldTypeChangeNotAllowed", "Type");
      const replacement = sample2();
      for (const key2 of ["FieldID", "FieldName", "InternalName", "DisplayName", "IsUnique", "IsSystem"])
        replacement[key2] = structuredClone(field3[key2] ?? null);
      field3 = replacement;
    }
    if (change.displayName !== void 0) {
      requireValue(nonblank4(change.displayName), "InvalidString", "displayName");
      field3.DisplayName = trimBuilderWhitespace(change.displayName);
    }
    if (create) {
      requireValue(nonblank4(change.internalName), "InvalidString", "internalName");
      field3.InternalName = trimBuilderWhitespace(change.internalName);
    }
    if (Object.hasOwn(change, "defaultValue"))
      field3.DefaultValue = normalizeDataListFieldDefault(type3, change.defaultValue);
    if (change.isUnique !== void 0)
      field3.IsUnique = change.isUnique;
    if (change.rules !== void 0) {
      let requested = structuredClone(object(change.rules, "rules"));
      const lookup2 = type3 === "lookup" || type3 === "list";
      const raw3 = lookup2 ? new NativeJsonElement(JSON.stringify(requested)) : null;
      const fail12 = (path, message2) => {
        throw new FieldRulesError(type3, path, message2, {});
      };
      if (type3 === "lookup")
        rejectDirectFieldLookupFilter(raw3, fail12);
      requested = normalizeRequested(type3, requested, create, uuid2, !create && originalType === type3 && record18(existing?.Rules) ? existing.Rules : void 0);
      if (!create && originalType === type3) {
        const merged = record18(field3.Rules) ? structuredClone(field3.Rules) : {};
        merge(merged, requested);
        if (type3 === "lookup")
          validateFieldLookupRebind(merged, record18(field3.Rules) ? field3.Rules : null, requested, raw3, fail12);
        requested = merged;
      }
      validateDataListFieldRules(type3, requested, input2.resources, { sampleRules: field3.Rules, allowFormulaValues: type3 === "calculated-column" && input2.allowCalculatedFormula === true, ...!create && originalType === type3 ? { baselineRules: existing.Rules } : {} });
      if (lookup2) {
        for (const binding3 of collectFieldLookupBindings(type3, requested, create || originalType !== type3 ? null : raw3, fail12)) {
          const sources2 = input2.lookupSources?.filter((source3) => source3.ListId === binding3.listId);
          applyFieldLookupBinding(binding3, sources2?.length === 1 ? sources2[0] : null, fail12);
        }
      }
      field3.Rules = requested;
      if (create || originalType !== type3)
        normalizeRules(field3, create);
    }
    if (create) {
      const rules3 = object(field3.Rules, "Rules");
      if (["metadata", "mutiple-metadata", "datepicker", "time"].includes(type3) || type3 === "radio" && rules3.displayStyle === "dropdown") {
        if (!nonblank4(rules3.placeholder)) {
          const name = trimBuilderWhitespace(field3.DisplayName);
          rules3.placeholder = /[\u3400-\u9fff\uf900-\ufaff]/.test(name) ? `请选择${name}` : `Please select ${name}`;
        }
      }
    }
    if (type3 === "datepicker") {
      const rules3 = object(field3.Rules, "Rules");
      const modeSupplied = change.rules !== void 0 && Object.hasOwn(change.rules, datePickerMode);
      if (create || modeSupplied || Object.hasOwn(change, "defaultValue") && Object.hasOwn(rules3, datePickerMode)) {
        if (create && !modeSupplied)
          rules3[datePickerMode] = change.defaultValue == null ? "none" : "1";
        const value3 = resolveDatePickerDefault(rules3[datePickerMode], change.defaultValue, input2.dateContext ?? {}, () => {
          return input2.resources.some((item3) => item3.relativePath === datePickerTimeZoneResource) ? JSON.parse(requireFixedResource(input2.resources, datePickerTimeZoneResource, "Timezone").content) : void 0;
        }, (path, message2) => {
          throw new FieldRulesError(type3, path, message2, {});
        });
        if (value3 === void 0)
          delete field3.DefaultValue;
        else
          field3.DefaultValue = value3;
      }
    }
    if (create || originalType !== type3 || change.rules && Object.hasOwn(change.rules, "show_color")) {
      let metadata5 = DATA_LIST_FIELD_METADATA[type3];
      if (type3 === "calculated-column") {
        const result3 = object(object(field3.Rules, "Rules").calculated_result, "calculated_result"), storage = { input: "Text", text: "Text", number: "Decimal", currency: "Decimal", datetime: "Datetime", boolean: "Bit" }[String(result3.type)];
        requireValue(storage, "InvalidCalculatedResultType", "calculated_result.type");
        metadata5 = [storage, false, 3];
      }
      requireValue(metadata5, "MissingFieldMetadata", type3);
      field3.FieldType = metadata5[0];
      field3.IsFilter = type3 === "radio" && object(field3.Rules, "Rules").show_color === true ? false : metadata5[1];
      field3.Status = metadata5[2];
      field3.IsSystem = field3.IsSystem === true;
    }
    if (create) {
      field3.FieldIndex = nextFieldIndex([...fields2, ...input2.reservedFields ?? []], field3.FieldType);
      field3.FieldName = field3.FieldType + field3.FieldIndex;
    }
    const others = fields2.filter((value3) => value3.FieldID !== field3.FieldID);
    requireValue(type3 !== "tag" || !others.some((value3) => value3.Type === "tag"), "DuplicateTagField", "Type");
    for (const key2 of ["FieldName", "InternalName", "DisplayName"])
      requireValue(!others.some((value3) => value3[key2] === field3[key2]), "DuplicateFieldIdentity", key2);
    if (field3.DefaultValue == null)
      delete field3.DefaultValue;
    field3.FieldIndex ??= 0;
    if (create)
      fields2.push(field3);
    else
      for (let index3 = 0; index3 < fields2.length; index3++)
        if (fields2[index3].FieldID === field3.FieldID)
          fields2[index3] = field3;
    configured.push(field3);
  }
  return { fields: fields2, configured };
}

// dist/core/domains/workflow/calculation.js
var record19 = (v) => nativeRecord(v);
var variableName = (name) => name.startsWith("Workflow Variables:") ? name : "Workflow Variables:" + name;
function normalizeWorkflowCalculation(expression, variables6) {
  assertJson(expression);
  function normalize6(node3) {
    if (Array.isArray(node3))
      return node3.map(normalize6);
    if (!record19(node3))
      return node3;
    const token2 = Object.fromEntries(Object.entries(node3).map(([name, value3]) => [name, normalize6(value3)]));
    if (token2.type !== "func" || !Array.isArray(token2.params))
      return token2;
    const literal4 = (v) => Array.isArray(v) && v.length === 1 && record19(v[0]) && v[0].type === "str" && typeof v[0].value === "string" ? v[0] : void 0;
    const source3 = literal4(token2.params[0]);
    if (String(token2.func).toLowerCase() === "split" && token2.params.length === 2 && source3) {
      const delimiter = literal4(token2.params[1]);
      if (delimiter && typeof delimiter.value === "string" && delimiter.value && !source3.value.includes(delimiter.value))
        return structuredClone(source3);
    }
    if (String(token2.func).toLowerCase() === "jsonparse" && token2.params.length === 1 && source3) {
      try {
        const values3 = JSON.parse(source3.value);
        if (Array.isArray(values3) && values3.length === 1) {
          const value3 = values3[0];
          if (typeof value3 === "string")
            return { type: "str", value: value3 };
          if (typeof value3 === "boolean")
            return { type: "bool", value: value3 };
          if (typeof value3 === "number")
            return { type: "num", value: source3.value.trim().slice(1, -1).trim() };
        }
      } catch (error2) {
        if (!(error2 instanceof SyntaxError))
          throw error2;
      }
    }
    return token2;
  }
  const normalized = normalize6(expression);
  if (variables6) {
    let visit3 = function(node3) {
      if (Array.isArray(node3)) {
        node3.forEach(visit3);
        return;
      }
      if (!record19(node3))
        return;
      const variable5 = unique3.find((v) => v.id === node3.id);
      if (node3.type === "expr" && node3.exprType === "variable" && variable5 && !listref.has(variable5.id)) {
        node3.valueType = variable5.type;
        node3.name = variableName(variable5.name);
      }
      if (Array.isArray(node3.params))
        visit3(node3.params);
    };
    const unique3 = variables6.basic.filter((v) => variables6.basic.filter((other) => other.id === v.id).length === 1), listref = new Set(variables6.listref.map((v) => v.id));
    visit3(normalized);
  }
  return normalized;
}
function validateCalculationTokenOrder(expression, path = "$", allowOperatorlessCollection = false) {
  if (!Array.isArray(expression) || !expression.length)
    return [];
  const issue4 = (location, message2) => [{ code: "EXPRESSION_TOKEN_ORDER_INVALID", path: location, message: message2 }];
  const parameters2 = (token2, location) => {
    if (!record19(token2) || token2.type !== "func" || !Array.isArray(token2.params))
      return [];
    for (let i = 0; i < token2.params.length; i++)
      if (Array.isArray(token2.params[i])) {
        const errors = validateCalculationTokenOrder(token2.params[i], `${location}.params[${i}]`, true);
        if (errors.length)
          return errors;
      }
    return [];
  };
  if (allowOperatorlessCollection && !expression.some((token2) => record19(token2) && token2.type === "op")) {
    for (let i = 0; i < expression.length; i++) {
      const errors = parameters2(expression[i], `${path}[${i}]`);
      if (errors.length)
        return errors;
    }
    return [];
  }
  let expectsOperand = true, depth = 0;
  for (let i = 0; i < expression.length; i++) {
    const token2 = expression[i], location = `${path}[${i}]`;
    if (!record19(token2))
      continue;
    if (token2.type !== "op") {
      if (!expectsOperand)
        return issue4(location, "Expected an operator after the preceding operand, but found another operand. Binary expressions must use infix order: left operand, operator, right operand.");
      expectsOperand = false;
      const errors = parameters2(token2, location);
      if (errors.length)
        return errors;
    } else if (token2.op === "(") {
      if (!expectsOperand)
        return issue4(location, "Expected an operator after the preceding operand, but found '('. Implicit multiplication is not supported.");
      depth++;
    } else if (token2.op === ")") {
      if (expectsOperand)
        return issue4(location, "A closing parenthesis must follow an operand or another closing parenthesis.");
      if (!depth)
        return issue4(location, "Closing parenthesis has no matching opening parenthesis.");
      depth--;
    } else {
      if (expectsOperand)
        return issue4(location, "A binary operator must follow a left operand. Formula arrays use infix order: left operand, operator, right operand.");
      expectsOperand = true;
    }
  }
  if (expectsOperand)
    return issue4(`${path}[${expression.length - 1}]`, "Expression cannot end with a binary operator or an opening parenthesis; a right operand is required.");
  return depth ? issue4(path, "Expression contains an opening parenthesis without a matching closing parenthesis.") : [];
}
function templateValue(template, actual, substitutions) {
  const placeholders = [...template.matchAll(/\{\{([A-Za-z][A-Za-z0-9]*)\}\}/g)];
  if (!placeholders.length)
    return template === actual;
  const escape6 = (v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let pattern2 = "^", offset = 0;
  for (const match2 of placeholders) {
    pattern2 += escape6(template.slice(offset, match2.index)) + "(.+?)";
    offset = match2.index + match2[0].length;
  }
  const values3 = new RegExp(pattern2 + escape6(template.slice(offset)) + "$").exec(actual);
  if (!values3)
    return false;
  for (let i = 0; i < placeholders.length; i++) {
    const key2 = placeholders[i][1], value3 = values3[i + 1];
    if (substitutions.has(key2) && substitutions.get(key2) !== value3)
      return false;
    substitutions.set(key2, value3);
  }
  return true;
}
function calculationMatchesCatalogReference(catalog, reference, scope, contextKind = "general") {
  if (!record19(catalog) || !record19(reference))
    return false;
  const submitted = reference;
  const strings10 = (v) => Array.isArray(v) ? v.filter((s) => typeof s === "string") : void 0;
  function visit3(node3, scopes, kinds, excluded) {
    if (!record19(node3))
      return false;
    const currentScopes = strings10(node3.scope) ?? scopes, currentKinds = strings10(node3.contextKinds) ?? kinds, currentExcluded = record19(node3.excludedContextKindsByScope) ? node3.excludedContextKindsByScope : excluded;
    if (node3.type === "expr" && (!currentScopes?.length || currentScopes.includes(scope)) && (!currentKinds?.length || currentKinds.includes(contextKind) || ["kanban", "gantt"].includes(contextKind) && currentKinds.includes("collection")) && !strings10(currentExcluded?.[scope])?.includes(contextKind)) {
      const replacements = /* @__PURE__ */ new Map();
      const fields2 = ["type", "exprType", "valueType", "id", "name", "key", "ctx", "prop"];
      if (fields2.every((field3) => {
        if (Object.hasOwn(node3, field3) !== Object.hasOwn(submitted, field3))
          return false;
        if (!Object.hasOwn(node3, field3))
          return true;
        return typeof node3[field3] === "string" && typeof submitted[field3] === "string" && templateValue(node3[field3], submitted[field3], replacements);
      }))
        return true;
    }
    return Object.values(node3).some((child2) => record19(child2) && visit3(child2, currentScopes, currentKinds, currentExcluded));
  }
  return visit3(catalog.variableSources);
}
function calculationFunctionTokens(expression) {
  if (!Array.isArray(expression))
    return [];
  return expression.flatMap((token2) => record19(token2) && token2.type === "func" ? [token2, ...Array.isArray(token2.params) ? token2.params.flatMap(calculationFunctionTokens) : []] : []);
}
function validateCalculationFunctionSignatures(expression, schemas) {
  const issues = [];
  for (const token2 of calculationFunctionTokens(expression)) {
    const name = String(token2.func), schema4 = schemas[name];
    if (!record19(schema4) || !Array.isArray(schema4.params) || !Array.isArray(token2.params))
      continue;
    const definitions = schema4.params, args = token2.params, required12 = definitions.filter((p) => !record19(p) || p.optional !== true).length;
    if (args.length < required12 || args.length > definitions.length) {
      issues.push({ code: "FUNCTION_PARAMETER_COUNT_INVALID", path: "$", message: `Function '${name}' requires ${required12} to ${definitions.length} parameters but received ${args.length}.` });
      continue;
    }
    args.forEach((arg, index3) => {
      const definition2 = definitions[index3];
      if (!record19(definition2) || !Array.isArray(definition2.enum))
        return;
      const allowed2 = definition2.enum, rawString = allowed2.length > 0 && allowed2.every((v) => typeof v === "string");
      if (rawString && typeof arg !== "string")
        issues.push({ code: "FUNCTION_PARAMETER_ENUM_INVALID", path: "$", message: `Function '${name}' parameter ${index3 + 1} must be a raw enum string; do not wrap it in a literal token or expression array.` });
      else if (typeof arg === "string" && !allowed2.some((v) => v === arg || record19(v) && v.key === arg))
        issues.push({ code: "FUNCTION_PARAMETER_ENUM_INVALID", path: "$", message: `Function '${name}' parameter ${index3 + 1} does not allow value '${arg}'.` });
    });
  }
  return issues;
}

// dist/core/domains/workflow/formula-context.js
var record20 = (value3) => nativeRecord(value3);
var rows = (value3) => Array.isArray(value3) ? value3.filter(record20) : [];
var text5 = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3) ? value3 : void 0;
var named = (value3, ...keys) => keys.map((key2) => text5(value3[key2])).find((value4) => value4 !== void 0);
var typed = (value3, name) => value3[name];
var obj2 = (value3) => record20(value3) ? value3 : {};
var firstProperty = (value3, primary, alias2) => Object.hasOwn(value3, primary) ? value3[primary] : value3[alias2];
var exactStrings = (reference, expected2) => Object.entries(expected2).every(([key2, value3]) => value3 !== void 0 && reference[key2] === value3);
var variableName2 = (value3) => value3?.startsWith("Workflow Variables:") ? value3 : "Workflow Variables:" + (value3 ?? "");
function lastMatching(frames2, predicate) {
  for (let i = frames2.length - 1; i >= 0; i--)
    if (predicate(frames2[i]))
      return frames2[i];
  return void 0;
}
var last = (frames2, kind3) => lastMatching(frames2, (frame3) => frame3.kind === kind3);
var data = (frames2, kind3) => obj2(last(frames2, kind3)?.data);
function formulaWorkflowVariables(frames2) {
  return obj2(typed(data(frames2, "workflow"), "Variables"));
}
function requiredFormulaWorkflowVariables(frames2) {
  const first2 = frames2.find((frame3) => frame3.kind === "workflow");
  return obj2(obj2(first2?.data).Variables);
}
var variables3 = (frames2, kind3) => obj2(typed(data(frames2, kind3), "Variables"));
var variableRows = (value3, name) => rows(typed(value3, name));
var fieldScopes = /* @__PURE__ */ new Set(["list.field", "list.form", "list.workflow", "list.workflow.form"]);
var controls2 = /* @__PURE__ */ new Map([["workflow.form.control.collection", "collection"], ["workflow.form.control.list", "sublist"], ["workflow.form.control.kanban", "kanban"], ["workflow.form.control.gantt", "gantt"]]);
function resolveFormulaScope(frames2) {
  assertJson(frames2);
  return resolveFormulaScopeValues(frames2);
}
function resolveFormulaScopeValues(frames2, workflowTypeOverride) {
  const workflow4 = data(frames2, "workflow"), workflowType = workflowTypeOverride === void 0 ? Object.hasOwn(workflow4, "WorkflowType") ? workflow4.WorkflowType : workflow4.workflowType : workflowTypeOverride;
  const nonWorkflowForm = frames2.some((frame3) => ["dashboard", "datalist.form"].includes(frame3.kind));
  for (const frame3 of [...frames2].reverse()) {
    const kind3 = frame3.kind;
    if (nonWorkflowForm && (kind3 === "workflow.form.action" || kind3 === "workflow.form.action.step" || kind3 === "workflow.form.control" || kind3.startsWith("workflow.form.control.")))
      continue;
    if (["workflow.formula", "workflow.control.schema", "workflow.control.style-parent", "workflow.node.references"].includes(kind3))
      continue;
    const parts2 = kind3.split(".").filter(Boolean), first2 = parts2[0];
    if (first2 === "datareport")
      return "datareport";
    if (["akagent", "copilot"].includes(first2 ?? ""))
      return "akagent";
    if (first2 === "datalist")
      return parts2[1] === "form" ? "list.form" : "list.field";
    if (first2 === "list")
      return parts2[1] === "form" ? "list.form" : parts2[1] === "workflow" ? "list.workflow" : "list.field";
    if (first2 === "dashboard")
      return "dashboard";
    if (first2 === "workflow")
      return workflowType === 1 ? parts2[1] === "form" ? "list.workflow.form" : "list.workflow" : parts2[1] === "form" ? "workflow.form" : "workflow";
  }
  return workflowType === 1 ? "list.workflow" : "workflow";
}
function resolveFormulaContextKind(frames2) {
  const invocation2 = data(frames2, "workflow.formula.invocation");
  if (invocation2.formulaSurface === "approval-log-row")
    return "approval-log-row";
  const action2 = lastMatching(frames2, (frame3) => ["workflow.form.action", "datalist.form.action"].includes(frame3.kind));
  if (action2)
    return obj2(action2.data).type === "coll" ? "collection" : obj2(action2.data).type === "list" ? "sublist" : "general";
  const control = lastMatching(frames2, (frame3) => controls2.has(frame3.kind));
  return control ? controls2.get(control.kind) : "general";
}
function ruleObject(field3) {
  const value3 = firstProperty(field3, "Rules", "rules");
  if (record20(value3))
    return value3;
  if (typeof value3 !== "string" || isBuilderWhitespace(value3))
    return void 0;
  try {
    const parsed = JSON.parse(value3);
    return record20(parsed) ? parsed : void 0;
  } catch (error2) {
    if (!(error2 instanceof SyntaxError))
      throw error2;
    return void 0;
  }
}
function buildFormulaContextReferences(frames2, scope = resolveFormulaScope(frames2), contextKind = resolveFormulaContextKind(frames2)) {
  const references2 = [], addSublist = (ctx, id11, name, valueType2) => references2.push({ source: "sublistField", token: { type: "expr", exprType: "variable_ctx", valueType: valueType2, id: id11, ctx, name: "Current object:" + name } });
  if (scope === "datareport") {
    for (const field3 of rows(typed(data(frames2, "datareport.component-output"), "fields"))) {
      const id11 = text5(typed(field3, "id")), name = text5(typed(field3, "name")), valueType2 = text5(typed(field3, "valueType"));
      if (id11 && name && valueType2)
        references2.push({ source: "dataReportField", valueType: valueType2, token: { id: id11, exprType: "list_field", type: "expr", name } });
    }
    return references2;
  }
  if (scope === "akagent") {
    const frame3 = data(frames2, "akagent"), declaredDraft = firstProperty(frame3, "Draft", "draft"), draft2 = record20(declaredDraft) ? declaredDraft : frame3;
    for (const variable5 of rows(firstProperty(draft2, "InputVariables", "inputVariables")))
      if (text5(variable5.id) && ["text", "number", "boolean", "date", "file", "img", "richtext"].includes(String(variable5.type)))
        references2.push({ source: "akAgentInputVariable", token: { exprType: "agent_ctx", valueType: variable5.type, id: variable5.id, ctx: "agent_input", type: "expr", name: "Input variables:" + variable5.id } });
    return references2;
  }
  const fields2 = rows(data(frames2, "datalist").fields);
  if (contextKind === "sublist") {
    if (scope === "list.form") {
      for (const field3 of fields2)
        if (field3.Type === "list" && text5(field3.FieldName)) {
          for (const variable5 of rows(ruleObject(field3)?.["list-variables"]))
            if (text5(variable5.id) && text5(variable5.name) && text5(variable5.type))
              addSublist(field3.FieldName, variable5.id, variable5.name, variable5.type);
        }
    } else if (["workflow.form", "list.workflow.form"].includes(scope)) {
      const vars = formulaWorkflowVariables(frames2), lists = variableRows(vars, "listref");
      for (const variable5 of variableRows(vars, "basic"))
        if (typed(variable5, "type") === "list" && text5(typed(variable5, "value"))) {
          const matches7 = lists.filter((list8) => typed(list8, "id") === typed(variable5, "value"));
          if (matches7.length === 1)
            for (const field3 of variableRows(matches7[0], "fields"))
              addSublist(String(typed(variable5, "id")), String(typed(field3, "id")), String(typed(field3, "name")), String(typed(field3, "type")));
        }
    }
  }
  if (!fieldScopes.has(scope))
    return references2;
  for (const field3 of fields2)
    if (["Type", "FieldName", "InternalName", "DisplayName"].every((name) => text5(field3[name]))) {
      const token2 = { type: "expr", exprType: "list_field", valueType: field3.Type, prop: field3.FieldName, id: field3.InternalName, name: "List Fields:" + field3.DisplayName };
      if (isListFieldReference(frames2, token2))
        references2.push({ source: "listField", token: token2 });
    }
  return references2;
}
function currentField(frames2, reference) {
  const frame3 = data(frames2, "datalist.field"), target6 = frame3.targetField;
  const candidate2 = record20(target6) ? target6 : frame3;
  const full = ["Type", "DisplayName", "FieldID", "FieldName", "FieldType", "InternalName"].every((name) => typed(candidate2, name) !== void 0);
  const fieldName4 = full ? text5(typed(candidate2, "FieldName")) : text5(firstProperty(frame3, "fieldName", "FieldName"));
  const internalName = full ? text5(typed(candidate2, "InternalName")) : text5(firstProperty(frame3, "internalName", "InternalName"));
  const fieldId = full ? text5(typed(candidate2, "FieldID")) : text5(firstProperty(frame3, "fieldId", "FieldID"));
  return !!(fieldName4 && reference.prop === fieldName4 || internalName && reference.id === internalName || fieldId && reference.id === fieldId);
}
function isListFieldReference(frames2, reference) {
  if (currentField(frames2, reference) || Object.hasOwn(reference, "key") || Object.hasOwn(reference, "ctx"))
    return false;
  return rows(data(frames2, "datalist").fields).some((field3) => ["Type", "FieldName", "InternalName", "DisplayName"].every((name) => text5(field3[name])) && exactStrings(reference, { type: "expr", exprType: "list_field", valueType: text5(field3.Type), prop: text5(field3.FieldName), id: text5(field3.InternalName), name: "List Fields:" + field3.DisplayName }));
}
function nodeReference(frames2, reference) {
  const allowed2 = { event: ["SignalEvent"], loop: ["Loop"], loop_ctx: ["Loop"], datalist: ["ContentList"], task: ["CandidateTask", "MultiAssignmentTask"] };
  const types3 = allowed2[String(reference.exprType)];
  if (!types3)
    return true;
  const frame3 = last(frames2, "workflow.node.references");
  if (!frame3)
    return true;
  const value3 = obj2(frame3.data), id11 = text5(reference.id), requireName = reference.exprType !== "loop_ctx";
  if (!id11 || requireName && !text5(reference.name))
    return false;
  return rows(firstProperty(value3, "Nodes", "nodes")).some((node3) => {
    const nodeId = named(node3, "Id", "id"), name = named(node3, "Name", "name"), type3 = named(node3, "Type", "type");
    return !!(nodeId && name && type3 && types3.includes(type3) && id11 === nodeId && (!requireName || String(reference.name).startsWith(name + ":")));
  });
}
function contextId(reference, vars, name, prefix4) {
  return variableRows(vars, name).some((variable5) => exactStrings(reference, { type: "expr", exprType: "variable", valueType: "string", id: prefix4 + typed(variable5, "id"), name: text5(typed(variable5, "id")) }) && !Object.hasOwn(reference, "key") && !Object.hasOwn(reference, "ctx"));
}
function workflowVariable(frames2, reference) {
  requireValue(last(frames2, "workflow"), "WorkflowFormulaContextMissing", "frames");
  const vars = requiredFormulaWorkflowVariables(frames2), basic = variableRows(vars, "basic"), lists = variableRows(vars, "listref");
  const matches7 = (variable5, type3) => exactStrings(reference, { type: "expr", exprType: "variable", valueType: type3, id: text5(typed(variable5, "id")), name: variableName2(text5(typed(variable5, "name"))) }) && !Object.hasOwn(reference, "key") && !Object.hasOwn(reference, "ctx");
  return basic.some((variable5) => matches7(variable5, String(typed(variable5, "type")))) || lists.some((list8) => !basic.some((variable5) => typed(variable5, "type") === "list" && typed(variable5, "value") === typed(list8, "id")) && matches7(list8, "list")) || contextId(reference, vars, "tempVars", "__temp_");
}
function isFormulaReferenceValid(frames2, catalog, reference, scope = resolveFormulaScope(frames2), contextKind = resolveFormulaContextKind(frames2)) {
  if (!record20(reference) || typeof reference.exprType !== "string" || !nodeReference(frames2, reference))
    return false;
  const matchesCatalog = () => calculationMatchesCatalogReference(catalog, reference, scope, contextKind), id11 = text5(reference.id);
  if (reference.exprType === "variable") {
    if (scope === "dashboard" || scope === "list.form" && (id11?.startsWith("__temp_") || id11?.startsWith("__filter_"))) {
      const vars = variables3(frames2, scope === "dashboard" ? "dashboard" : "datalist.form");
      return (contextId(reference, vars, "tempVars", "__temp_") || contextId(reference, vars, "filter", "__filter_")) && matchesCatalog();
    }
    if (scope === "workflow.form" && id11?.startsWith("__filter_"))
      return contextId(reference, requiredFormulaWorkflowVariables(frames2), "filter", "__filter_") && matchesCatalog();
    if (["list.form", "list.workflow.form"].includes(scope) && (id11?.startsWith("__filter_") || id11?.startsWith("__temp_")))
      return matchesCatalog();
    return workflowVariable(frames2, reference);
  }
  if (reference.exprType === "agent_ctx")
    return scope === "akagent" && Object.keys(reference).length === 6 && Object.keys(reference).every((name) => ["exprType", "valueType", "id", "ctx", "type", "name"].includes(name)) && buildFormulaContextReferences(frames2, scope).some((item3) => exactStrings(reference, item3.token)) && matchesCatalog();
  if (reference.exprType === "list_field") {
    const contextMatch = scope === "datareport" ? Object.keys(reference).length === 4 && Object.keys(reference).every((name) => ["id", "exprType", "type", "name"].includes(name)) && buildFormulaContextReferences(frames2, scope).some((item3) => exactStrings(reference, item3.token)) : isListFieldReference(frames2, reference);
    return contextMatch && matchesCatalog();
  }
  if (reference.exprType === "variable_ctx" && contextKind === "sublist")
    return !Object.hasOwn(reference, "key") && !Object.hasOwn(reference, "prop") && buildFormulaContextReferences(frames2, scope, contextKind).filter((item3) => item3.source === "sublistField").some((item3) => Object.values(item3.token).every((value3) => typeof value3 === "string" && !isBuilderWhitespace(value3)) && exactStrings(reference, item3.token)) && matchesCatalog();
  return matchesCatalog();
}

// dist/core/domains/workflow/formula-native-context.js
var NativeFormulaContextError = class extends Error {
  exceptionType;
  nativeMessage;
  constructor(exceptionType, message2) {
    super(message2);
    this.exceptionType = exceptionType;
    this.nativeMessage = message2;
  }
};
function formulaNullReference() {
  throw new NativeFormulaContextError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var ns = "Akmii.AIBuilder.Engine.Context.";
var string3 = { kind: "string" };
var int = { kind: "int32" };
var raw = { kind: "json-element", nullable: true };
var strings2 = (names3) => names3.map((name) => ({ name, type: string3 }));
var variable2 = { kind: "object", name: ns + "AIWorkflowVariableContext", constructorParameters: true, extensionData: "ExtensionData", members: [...["Id", "Name", "Type"].map((name) => ({ name, jsonName: name.toLowerCase(), type: string3 })), { name: "Value", jsonName: "value", type: raw }] };
var list2 = { kind: "object", name: ns + "AIWorkflowListReferenceContext", constructorParameters: true, extensionData: "ExtensionData", members: [
  { name: "Id", jsonName: "id", type: string3 },
  { name: "Name", jsonName: "name", type: string3 },
  { name: "Fields", jsonName: "fields", type: { kind: "array", element: variable2 } }
] };
var id = { kind: "object", name: ns + "AIWorkflowIdReferenceContext", constructorParameters: true, extensionData: "ExtensionData", members: [{ name: "Id", jsonName: "id", type: string3 }] };
var variables4 = { kind: "object", name: ns + "AIWorkflowVariablesContext", constructorParameters: true, extensionData: "ExtensionData", members: [
  { name: "Basic", jsonName: "basic", type: { kind: "array", element: variable2 } },
  { name: "ListReferences", jsonName: "listref", type: { kind: "array", element: list2 } },
  { name: "Filters", jsonName: "filter", type: { kind: "array", element: id } },
  { name: "TemporaryVariables", jsonName: "tempVars", type: { kind: "array", element: id } }
] };
var nativeWorkflowVariableJsonType = variable2;
var nativeWorkflowListReferenceJsonType = list2;
var nativeWorkflowIdReferenceJsonType = id;
var nativeWorkflowVariablesJsonType = variables4;
var page = { kind: "object", name: ns + "AIWorkflowPageContext", constructorParameters: true, members: [...strings2(["Id", "Name", "Title"]), { name: "Type", type: int }, { name: "PageType", type: int }] };
var node = { kind: "object", name: ns + "AIWorkflowNodeContext", constructorParameters: true, members: [...strings2(["Id", "Type", "Name"]), ...strings2(["SourceNodeId", "TargetNodeId"]).map((member8) => ({ ...member8, constructorParameter: false }))] };
var workflow = { kind: "object", name: ns + "AIWorkflowContextFrame", constructorParameters: true, members: [
  ...strings2(["Key", "Name", "Description"]),
  { name: "WorkflowType", type: int },
  { name: "Variables", type: variables4 },
  { name: "Id", type: string3 },
  { name: "Pages", type: { kind: "array", element: page }, defaultValue: [], constructorParameter: false },
  { name: "Nodes", type: { kind: "array", element: node }, defaultValue: [], constructorParameter: false }
] };
var nativeFormulaWorkflowFrameJsonType = workflow;
var invocation = { kind: "object", name: ns + "AIWorkflowFormulaInvocationContextFrame", constructorParameters: true, members: [
  { name: "NodeType", jsonName: "nodeType", type: string3 },
  { name: "Path", jsonName: "path", type: string3 },
  { name: "FormulaSurface", jsonName: "formulaSurface", type: string3 }
] };
var nativeDataReportFormulaFieldContextJsonType = { kind: "object", name: ns + "AIDataReportFormulaFieldContext", constructorParameters: true, members: ["Id", "Name", "ValueType"].map((name) => ({ name, jsonName: name[0].toLowerCase() + name.slice(1), type: string3 })) };
var report = { kind: "object", name: ns + "AIDataReportFormulaContextFrame", members: [
  { name: "Fields", jsonName: "fields", type: { kind: "array", element: nativeDataReportFormulaFieldContextJsonType }, defaultValue: [] }
] };
var referenceId = (name) => ({
  kind: "object",
  name: ns + name,
  constructorParameters: true,
  members: [{ name: "Id", jsonName: "id", type: string3 }]
});
var action = (name) => ({
  kind: "object",
  name: ns + name,
  constructorParameters: true,
  members: ["Id", "Name"].map((name2) => ({ name: name2, jsonName: name2.toLowerCase(), type: string3 }))
});
var formVariables = (name, idType) => ({
  kind: "object",
  name: ns + name,
  constructorParameters: true,
  members: [
    { name: "TempVars", jsonName: "tempVars", type: { kind: "array", element: idType } },
    { name: "Filter", jsonName: "filter", type: { kind: "array", element: idType } }
  ]
});
var listForm = { kind: "object", name: ns + "AIListFormContextFrame", constructorParameters: true, members: [
  { name: "Variables", type: formVariables("AIListFormVariablesContext", referenceId("AIListFormIdReferenceContext")) },
  { name: "Actions", type: { kind: "array", element: action("AIListFormActionContext") } }
] };
var filterSource = {
  kind: "object",
  name: ns + "AIDashboardFilterSourceContext",
  constructorParameters: true,
  members: ["AppId", "ListId", "ListSetId"].map((name) => ({ name, jsonName: name[0].toLowerCase() + name.slice(1), type: string3 }))
};
var filterBinding = { kind: "object", name: ns + "AIDashboardFilterBindingContext", constructorParameters: true, members: [
  ...["FilterVariableId", "FieldName", "Operator"].map((name) => ({ name, jsonName: name[0].toLowerCase() + name.slice(1), type: string3 })),
  { name: "Source", jsonName: "source", type: filterSource }
] };
var sortingOption = {
  kind: "object",
  name: ns + "AIDashboardSortingOptionContext",
  constructorParameters: true,
  members: ["Value", "FieldName", "Order"].map((name) => ({ name, jsonName: name[0].toLowerCase() + name.slice(1), type: string3 }))
};
var sortingBinding = { kind: "object", name: ns + "AIDashboardSortingBindingContext", constructorParameters: true, members: [
  { name: "FilterVariableId", jsonName: "filterVariableId", type: string3 },
  { name: "Source", jsonName: "source", type: filterSource },
  { name: "Options", jsonName: "options", type: { kind: "array", element: sortingOption } }
] };
var dashboard = { kind: "object", name: ns + "AIDashboardContextFrame", constructorParameters: true, members: [
  { name: "Variables", type: formVariables("AIDashboardVariablesContext", referenceId("AIDashboardIdReferenceContext")) },
  { name: "Actions", type: { kind: "array", element: action("AIDashboardActionContext") } },
  { name: "FilterBindings", type: { kind: "array", element: filterBinding } },
  { name: "SortingBindings", type: { kind: "array", element: sortingBinding } }
] };
var nativeFormulaDashboardFrameValue = (value3) => ({ value: value3, type: dashboard });
var nativeFormulaDashboardFilterBindingJsonType = filterBinding;
var sourceData = /* @__PURE__ */ new WeakMap();
var sourceFrames = /* @__PURE__ */ new WeakMap();
function nativeFormulaFrameData(frame3) {
  if (sourceFrames.has(frame3)) {
    const source3 = sourceFrames.get(frame3);
    return source3 === null ? formulaNullReference() : source3.Data;
  }
  return sourceData.get(frame3) ?? null;
}
var readNativeFormulaWorkflowFrame = (frame3) => frame3.Data === null ? null : deserializeNativeJson(frame3.Data.getRawText(), workflow, "context");
var readNativeFormulaDashboardFrame = (frame3) => frame3.Data === null ? null : deserializeNativeJson(frame3.Data.getRawText(), dashboard, "context");
var readNativeFormulaListFormFrame = (frame3) => frame3.Data === null ? null : deserializeNativeJson(frame3.Data.getRawText(), listForm, "context");
var nativeFormulaWorkflowFrameValue = (value3) => ({ value: value3, type: workflow });
function createNativeFormulaReferenceFrames(source3) {
  if (source3 === null)
    throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
  return source3.map((frame3) => {
    const entry = {};
    const current = () => frame3 === null ? formulaNullReference() : frame3;
    Object.defineProperties(entry, {
      kind: { enumerable: true, get: () => current().Kind },
      objectKey: { enumerable: true, get: () => current().ObjectKey },
      data: { enumerable: true, get: () => {
        const selected = current(), data2 = selected.Data;
        if (data2 === null)
          return void 0;
        const type3 = selected.Kind === "workflow" ? workflow : selected.Kind === "dashboard" ? dashboard : selected.Kind === "datalist.form" ? listForm : selected.Kind === "datareport.component-output" ? report : null;
        return type3 === null ? readNativeValue(data2.getRawText()) : model(deserializeNativeJson(data2.getRawText(), type3, "context"), type3);
      } }
    });
    sourceFrames.set(entry, frame3);
    return entry;
  });
}
function nativeFormulaListFieldContextFrameJsonType(fieldType2) {
  return { kind: "object", name: ns + "AIListFieldContextFrame", members: [
    { name: "Intent", jsonName: "intent", type: { kind: "json-element" }, required: true },
    { name: "TargetField", jsonName: "targetField", type: fieldType2 }
  ] };
}
function readNativeListFieldTargetField(data2, codec) {
  if (data2?.valueKind !== "Object")
    return null;
  if (!codec)
    throw new ProtocolError("WorkflowDependencyIncomplete", "Formula.NativeDataListFieldDefinitionCodec");
  if (data2.tryGetProperty("targetField") !== void 0) {
    const frameType2 = nativeFormulaListFieldContextFrameJsonType(codec.jsonType);
    const result3 = deserializeNativeJson(data2.getRawText(), frameType2, "context");
    return codec.normalize(result3?.TargetField);
  }
  try {
    return codec.normalize(deserializeNativeJson(data2.getRawText(), codec.jsonType, "context"));
  } catch (error2) {
    if (!(error2 instanceof NativeJsonSerializerError) || error2.exceptionType !== "JsonException")
      throw error2;
    return null;
  }
}
function nativeFormulaTargetField(frame3, codec) {
  return readNativeListFieldTargetField(frame3 === void 0 ? null : nativeFormulaFrameData(frame3), codec);
}
function nativeFormulaExpectedResultType(frames2, codec) {
  const frame3 = [...frames2].reverse().find((frame4) => frame4.kind === "datalist.field");
  const field3 = nativeFormulaTargetField(frame3, codec), data2 = frame3 === void 0 ? null : nativeFormulaFrameData(frame3);
  const rules3 = field3?.Rules ?? (data2?.valueKind === "Object" ? data2.tryGetProperty("rules") ?? data2.tryGetProperty("Rules") : void 0);
  const result3 = rules3?.valueKind === "Object" ? rules3.tryGetProperty("calculated_result") : void 0;
  const type3 = result3?.valueKind === "Object" ? result3.tryGetProperty("type") : void 0;
  const value3 = type3?.valueKind === "String" ? type3.getString() : null;
  return value3 !== null && !isBuilderWhitespace(value3) ? value3 : null;
}
function nativeFormulaExpectedResultTypeFromFrames(frames2, codec) {
  if (frames2 === null)
    throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
  const field3 = [...frames2].reverse().find((frame3) => frame3 === null ? formulaNullReference() : frame3.Kind === "datalist.field");
  if (field3 === void 0)
    return null;
  const view3 = { kind: field3.Kind, objectKey: field3.ObjectKey };
  sourceData.set(view3, field3.Data);
  return nativeFormulaExpectedResultType([view3], codec);
}
function model(value3, type3) {
  if (value3 instanceof NativeJsonElement)
    return readNativeValue(value3.getRawText());
  if (value3 === null || typeof value3 !== "object")
    return value3;
  if (type3.kind === "array")
    return value3.map((item3) => model(item3, type3.element));
  if (type3.kind !== "object")
    throw new TypeError("Invalid native Formula DTO model.");
  const record51 = value3;
  const entries2 = type3.members.map((member8) => [member8.jsonName ?? member8.name, model(record51[member8.name], member8.type)]);
  if (type3.extensionData && record51[type3.extensionData] instanceof Map)
    for (const [key2, item3] of record51[type3.extensionData])
      entries2.push([key2, model(item3, raw)]);
  return Object.fromEntries(entries2);
}
function nativeFormulaWorkflowName(value3) {
  if (value3 === null)
    throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'contextName')");
  if (isBuilderWhitespace(value3))
    throw new NativeFormulaContextError("ArgumentException", "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'contextName')");
  return value3.startsWith("Workflow Variables:") ? value3 : "Workflow Variables:" + value3;
}
function prepareNativeFormulaFrames(source3) {
  if (source3 === null || source3.some((frame3) => frame3 === null))
    formulaNullReference();
  const lastWorkflow = [...source3].reverse().find((frame3) => frame3.Kind === "workflow");
  let lastData;
  if (lastWorkflow?.Data !== null && lastWorkflow?.Data !== void 0) {
    const parsed = deserializeNativeJson(lastWorkflow.Data.getRawText(), workflow, "context");
    lastData = model(parsed, workflow);
    if (lastData !== null) {
      const vars = lastData.Variables;
      if (vars === null)
        formulaNullReference();
      if (vars.basic === null)
        throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
      const basic = vars.basic, counts = /* @__PURE__ */ new Map();
      for (const item3 of basic) {
        if (item3 === null)
          formulaNullReference();
        counts.set(item3.id, (counts.get(item3.id) ?? 0) + 1);
      }
      if (counts.get(null) === 1)
        throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
      if (vars.listref === null)
        throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
      if (vars.listref.some((item3) => item3 === null))
        formulaNullReference();
    }
  }
  const frames2 = source3.map((frame3) => {
    let data2 = frame3.Data === null ? void 0 : readNativeValue(frame3.Data.getRawText());
    if (frame3 === lastWorkflow)
      data2 = lastData;
    const entry = { kind: frame3.Kind, objectKey: frame3.ObjectKey };
    sourceData.set(entry, frame3.Data);
    if (data2 !== void 0)
      entry.data = data2;
    if (frame3.Kind === "workflow.formula.invocation" && frame3.Data !== null)
      Object.defineProperty(entry, "data", { enumerable: true, get: () => model(deserializeNativeJson(frame3.Data.getRawText(), invocation, "context"), invocation) });
    if (frame3.Kind === "datareport.component-output" && frame3.Data !== null)
      Object.defineProperty(entry, "data", { enumerable: true, get: () => model(deserializeNativeJson(frame3.Data.getRawText(), report, "context"), report) });
    if (frame3.Kind === "workflow" && frame3 !== lastWorkflow && frame3.Data !== null)
      Object.defineProperty(entry, "data", { enumerable: true, get: () => model(deserializeNativeJson(frame3.Data.getRawText(), workflow, "context"), workflow) });
    if (frame3.Kind === "dashboard" && frame3.Data !== null)
      Object.defineProperty(entry, "data", { enumerable: true, get: () => model(deserializeNativeJson(frame3.Data.getRawText(), dashboard, "context"), dashboard) });
    if (frame3.Kind === "datalist.form" && frame3.Data !== null)
      Object.defineProperty(entry, "data", { enumerable: true, get: () => model(deserializeNativeJson(frame3.Data.getRawText(), listForm, "context"), listForm) });
    return entry;
  });
  return frames2;
}
function resolveNativeFormulaScope(frames2, source3) {
  if (frames2.some((frame3) => frame3.kind === null))
    formulaNullReference();
  const data2 = [...source3].reverse().find((frame3) => frame3.Kind === "workflow")?.Data;
  let workflowType = null;
  if (data2?.valueKind === "Object") {
    const type3 = data2.tryGetProperty("WorkflowType") ?? data2.tryGetProperty("workflowType");
    if (type3?.valueKind === "Number") {
      try {
        workflowType = deserializeNativeJson(type3.getRawText(), int, "context");
      } catch (error2) {
        if (!(error2 instanceof NativeJsonSerializerError))
          throw error2;
      }
    }
  }
  return resolveFormulaScopeValues(frames2, workflowType);
}
function requiredWorkflowVariables(frames2) {
  const value3 = frames2.find((frame3) => frame3.kind === "workflow")?.data;
  if (value3 === void 0 || value3 === null)
    throw new NativeFormulaContextError("AIExecutionStateException", "Workflow Context Scope must contain a typed workflow Frame.");
  const vars = value3.Variables;
  if (vars === null)
    formulaNullReference();
  return vars;
}
function sequence(value3) {
  if (value3 === null)
    throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
  return value3;
}
var any = (value3, predicate) => sequence(value3).some(predicate);
var member = (value3, key2) => value3 === null ? formulaNullReference() : value3[key2];
var exact4 = (reference, key2, expected2) => typeof reference[key2] === "string" && reference[key2] === expected2;
function nativeFormulaFormVariableReference(frames2, reference, kind3) {
  const data2 = [...frames2].reverse().find((frame3) => frame3.kind === kind3)?.data;
  if (data2 === null || data2 === void 0)
    return false;
  const vars = member(data2, "Variables");
  const match2 = (prefix4, id11) => exact4(reference, "type", "expr") && exact4(reference, "exprType", "variable") && exact4(reference, "valueType", "string") && exact4(reference, "id", prefix4 + (id11 ?? "")) && exact4(reference, "name", id11) && !Object.hasOwn(reference, "key") && !Object.hasOwn(reference, "ctx");
  return any(member(vars, "tempVars"), (variable5) => match2("__temp_", member(variable5, "id"))) || any(member(vars, "filter"), (variable5) => match2("__filter_", member(variable5, "id")));
}
function nativeWorkflowVariableReference(frames2, reference) {
  const vars = requiredWorkflowVariables(frames2), noPlacement = () => !Object.hasOwn(reference, "key") && !Object.hasOwn(reference, "ctx");
  return any(vars.basic, (variable5) => exact4(reference, "valueType", member(variable5, "type")) && exact4(reference, "id", member(variable5, "id")) && exact4(reference, "name", nativeFormulaWorkflowName(member(variable5, "name"))) && noPlacement()) || any(vars.listref, (variable5) => !any(vars.basic, (binding3) => member(binding3, "type") === "list" && typeof member(binding3, "value") === "string" && member(binding3, "value") === member(variable5, "id")) && exact4(reference, "valueType", "list") && exact4(reference, "id", member(variable5, "id")) && exact4(reference, "name", nativeFormulaWorkflowName(member(variable5, "name"))) && noPlacement()) || any(vars.tempVars, (variable5) => exact4(reference, "valueType", "string") && exact4(reference, "id", "__temp_" + (member(variable5, "id") ?? "")) && exact4(reference, "name", member(variable5, "id")) && noPlacement());
}
function nativeWorkflowFilterReference(frames2, reference) {
  let vars;
  try {
    vars = requiredWorkflowVariables(frames2);
  } catch (error2) {
    if (error2 instanceof NativeJsonSerializerError || error2 instanceof NativeFormulaContextError && error2.exceptionType === "AIExecutionStateException")
      return false;
    throw error2;
  }
  return any(vars.filter, (variable5) => exact4(reference, "valueType", "string") && exact4(reference, "id", "__filter_" + (member(variable5, "id") ?? "")) && exact4(reference, "name", member(variable5, "id")) && !Object.hasOwn(reference, "key") && !Object.hasOwn(reference, "ctx"));
}
function nativeWorkflowVariableIssue(frames2, id11) {
  const vars = requiredWorkflowVariables(frames2);
  const variable5 = sequence(vars.basic).find((variable6) => member(variable6, "id") === id11);
  const display2 = (value3) => value3 === null ? "" : String(value3);
  if (variable5) {
    return `Workflow variable '${id11}' exists. Reference it exactly as type=expr, exprType=variable, valueType=${display2(variable5.type)}, id=${display2(variable5.id)}, name=${nativeFormulaWorkflowName(variable5.name)}; do not use the ID as its display name.`;
  }
  const binding3 = sequence(vars.basic).find((variable6) => member(variable6, "type") === "list" && typeof member(variable6, "value") === "string" && member(variable6, "value") === id11);
  if (!binding3)
    return void 0;
  return `Listref '${id11}' is bound to Workflow list variable '${display2(binding3.id)}'. Reference the list value exactly as type=expr, exprType=variable, valueType=list, id=${display2(binding3.id)}, name=${nativeFormulaWorkflowName(binding3.name)}; use the listref only to resolve its field IDs and types.`;
}
function nativeDataReportFieldReference(frames2, reference) {
  const value3 = [...frames2].reverse().find((frame3) => frame3.kind === "datareport.component-output")?.data;
  if (value3 === void 0 || value3 === null)
    return false;
  const allowed2 = ["id", "exprType", "type", "name"];
  if (Object.keys(reference).length !== allowed2.length || Object.keys(reference).some((key2) => !allowed2.includes(key2)))
    return false;
  return any(value3.fields, (field3) => {
    const id11 = member(field3, "id"), name = member(field3, "name"), type3 = member(field3, "valueType");
    return typeof id11 === "string" && !isBuilderWhitespace(id11) && typeof name === "string" && !isBuilderWhitespace(name) && typeof type3 === "string" && !isBuilderWhitespace(type3) && exact4(reference, "id", id11) && exact4(reference, "exprType", "list_field") && exact4(reference, "type", "expr") && exact4(reference, "name", name);
  });
}

// dist/core/domains/workflow/formula-normalization.js
function validateWorkflowFormulaUniqueProperties(node3, path = "$") {
  const issues = [];
  const visit3 = (node4, path2) => {
    if (Array.isArray(node4))
      node4.forEach((child2, index3) => visit3(child2, path2 + "/" + index3));
    else if (node4 !== null && typeof node4 === "object" && "properties" in node4) {
      const names3 = /* @__PURE__ */ new Set();
      for (const [name, child2] of node4.properties) {
        if (names3.has(name))
          issues.push({
            code: "DUPLICATE_JSON_PROPERTY",
            path: path2 + "/" + name,
            message: "Every JSON object property must appear exactly once."
          });
        names3.add(name);
        visit3(child2, path2 + "/" + name);
      }
    }
  };
  visit3(node3, path);
  return issues;
}
var readString = (node3, key2) => {
  const value3 = node3.get(key2);
  return typeof value3 === "string" ? value3 : void 0;
};
function stringLiteral(value3) {
  return Array.isArray(value3) && value3.length === 1 && value3[0] instanceof Map && readString(value3[0], "type") === "str" && typeof value3[0].get("value") === "string" ? value3[0] : void 0;
}
function scalarArray(text58) {
  let node3;
  try {
    node3 = parseNativeJson(text58);
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return void 0;
  }
  if (!Array.isArray(node3) || node3.length !== 1)
    return void 0;
  const value3 = node3[0];
  if (typeof value3 === "string")
    return /* @__PURE__ */ new Map([["type", "str"], ["value", materializeProviderJson(value3)]]);
  if (typeof value3 === "boolean")
    return /* @__PURE__ */ new Map([["type", "bool"], ["value", value3]]);
  if (value3 !== null && typeof value3 === "object" && !Array.isArray(value3) && "number" in value3)
    return /* @__PURE__ */ new Map([["type", "num"], ["value", value3.number]]);
  return void 0;
}
function normalizeSingletons(node3) {
  if (Array.isArray(node3))
    return node3.map(normalizeSingletons);
  if (!(node3 instanceof Map))
    return node3;
  for (const [key2, child2] of node3)
    node3.set(key2, normalizeSingletons(child2));
  if (readString(node3, "type") !== "func" || !Array.isArray(node3.get("params")))
    return node3;
  const parameters2 = node3.get("params"), name = ordinalIgnoreCaseKey(readString(node3, "func") ?? "");
  if (name === ordinalIgnoreCaseKey("split") && parameters2.length === 2) {
    const source3 = stringLiteral(parameters2[0]), delimiter = stringLiteral(parameters2[1]);
    const separator = delimiter && readString(delimiter, "value");
    if (source3 && separator && !readString(source3, "value").includes(separator))
      return structuredClone(source3);
  }
  if (name === ordinalIgnoreCaseKey("JSONParse") && parameters2.length === 1) {
    const source3 = stringLiteral(parameters2[0]);
    if (source3)
      return scalarArray(readString(source3, "value")) ?? node3;
  }
  return node3;
}
function normalizeBasicVariables(node3, frames2, native2 = false) {
  const variables6 = formulaWorkflowVariables(frames2), basic = Array.isArray(variables6.basic) ? variables6.basic : [];
  const rows5 = basic.filter((value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3));
  const unique3 = /* @__PURE__ */ new Map(), duplicates = /* @__PURE__ */ new Set();
  for (const row of rows5)
    if (typeof row.id === "string") {
      if (unique3.has(row.id))
        duplicates.add(row.id);
      else
        unique3.set(row.id, row);
    }
  for (const id11 of duplicates)
    unique3.delete(id11);
  const listIds = new Set((Array.isArray(variables6.listref) ? variables6.listref : []).flatMap((value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3) && typeof value3.id === "string" ? [value3.id] : []));
  const visit3 = (node4) => {
    if (Array.isArray(node4)) {
      node4.forEach(visit3);
      return;
    }
    if (!(node4 instanceof Map))
      return;
    const id11 = readString(node4, "id"), variable5 = id11 === void 0 ? void 0 : unique3.get(id11);
    if (readString(node4, "type") === "expr" && readString(node4, "exprType") === "variable" && variable5 && !listIds.has(id11)) {
      node4.set("valueType", variable5.type);
      const name = variable5.name;
      node4.set("name", native2 ? nativeFormulaWorkflowName(name) : name.startsWith("Workflow Variables:") ? name : "Workflow Variables:" + name);
    }
    const parameters2 = node4.get("params");
    if (Array.isArray(parameters2))
      visit3(parameters2);
  };
  visit3(node3);
}
var WorkflowFormulaSubmissionError = class extends Error {
  exceptionType = "InvalidDataException";
  nativeMessage;
  constructor(message2) {
    super(message2);
    this.nativeMessage = message2;
  }
};
function storageJson(node3) {
  if (node3 instanceof Map)
    return "{" + [...node3].map(([key2, value3]) => workflowStorageJsonString(key2) + ":" + storageJson(value3)).join(",") + "}";
  if (Array.isArray(node3))
    return "[" + node3.map(storageJson).join(",") + "]";
  if (typeof node3 === "string")
    return workflowStorageJsonString(node3);
  return node3 !== null && typeof node3 === "object" ? node3.number : String(node3);
}
function normalizeNativeWorkflowFormula(expression, frames2) {
  const parsed = parseNativeJson(expression.getRawText()), duplicates = validateWorkflowFormulaUniqueProperties(parsed);
  if (duplicates.length)
    return { accepted: false, issues: duplicates };
  const root2 = materializeProviderJson(parsed);
  if (root2 === null)
    throw new WorkflowFormulaSubmissionError("Formula expression cannot be null.");
  const normalized = normalizeSingletons(root2);
  normalizeBasicVariables(normalized, frames2, true);
  return { accepted: true, definition: new NativeJsonElement(serializeProviderJsonNode(normalized)) };
}
function normalizeTypedWorkflowFormula(expressionJson, frames2) {
  const parsed = parseNativeJson(expressionJson), duplicates = validateWorkflowFormulaUniqueProperties(parsed);
  if (duplicates.length)
    return { accepted: false, issues: duplicates };
  const root2 = materializeProviderJson(parsed);
  if (root2 === null)
    throw new WorkflowFormulaSubmissionError("Formula expression cannot be null.");
  const normalized = normalizeSingletons(root2);
  normalizeBasicVariables(normalized, frames2);
  const definitionJson = storageJson(normalized), definition2 = JSON.parse(serializeProviderJsonNode(normalized));
  assertJson(definition2);
  return { accepted: true, definition: definition2, definitionJson };
}
function normalizeNativeFormulaSubmission(expression, source3) {
  const singletons = normalizeNativeWorkflowFormula(expression, []);
  if (!singletons.accepted)
    return singletons;
  if (source3 === null)
    formulaNullReference();
  let workflow4;
  for (let index3 = source3.length - 1; index3 >= 0; index3--) {
    const frame3 = source3[index3];
    if (frame3 === null)
      formulaNullReference();
    if (frame3.Kind === "workflow") {
      workflow4 = frame3;
      break;
    }
  }
  if (workflow4 === void 0 || workflow4.Data === null)
    return { accepted: true, definition: singletons.definition.clone() };
  const frames2 = prepareNativeFormulaFrames([workflow4]);
  const normalized = materializeProviderJson(parseNativeJson(singletons.definition.getRawText()));
  normalizeBasicVariables(normalized, frames2, true);
  return { accepted: true, definition: new NativeJsonElement(serializeProviderJsonNode(normalized)) };
}

// dist/core/native-uri-parser-host.js
var marker = Symbol("NativeUriHost");
var owned = /* @__PURE__ */ new WeakMap();
var NativeUriHostDependencyError = class extends Error {
  service;
  constructor(service) {
    super("The original URI host service is unavailable: " + service);
    this.service = service;
    this.name = "NativeUriHostDependencyError";
  }
};
function requireNativeUriHostService(nativeServices, key2) {
  const services = nativeServices === null ? void 0 : owned.get(nativeServices);
  if (!services)
    throw new NativeUriHostDependencyError("ownedHost");
  const method = services[key2];
  if (typeof method !== "function")
    throw new NativeUriHostDependencyError(key2);
  return method.bind(services);
}

// dist/core/native-uri-casing.js
function lowerNativeUriInvariant(value3, nativeServices) {
  let firstUpper = -1;
  for (let i = 0; i < value3.length; i++) {
    const code = value3.charCodeAt(i);
    if (code > 127)
      return requireNativeUriHostService(nativeServices, "lowerInvariant")(value3);
    if (firstUpper < 0 && code >= 65 && code <= 90)
      firstUpper = i;
  }
  if (firstUpper < 0)
    return value3;
  const output2 = [value3.slice(0, firstUpper)];
  for (let i = firstUpper; i < value3.length; i++) {
    const code = value3.charCodeAt(i);
    output2.push(code >= 65 && code <= 90 ? String.fromCharCode(code + 32) : value3[i]);
  }
  return output2.join("");
}

// dist/core/domains/workflow/native-formula-resources.js
var nativeFormulaResourcePaths = {
  FunctionIndex: "schemas/workflow/function/index.json",
  Catalog: "schemas/workflow/formula/schema.json",
  SampleIndex: "samples/workflow/formula/index.json",
  DefaultSample: "samples/workflow/formula/default.json",
  ListFieldDefaultSample: "samples/workflow/formula/list-field-default.json"
};
function nullReference() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function nativeFormulaResourceArgument(message2, parameter = null) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter === null ? "" : ` (Parameter '${parameter}')`), null, parameter);
}
var count2 = (values3) => values3 === null ? nullReference() : values3.length;
var ordinal2 = (a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1;
var lower = (value3, casingContext) => lowerNativeUriInvariant(value3, casingContext);
function getNativeFormulaSnapshotJson(snapshot, path) {
  if (snapshot === null)
    nullReference();
  if (snapshot.Resources === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  let found = null;
  for (const resource8 of snapshot.Resources) {
    if (resource8 === null)
      nullReference();
    if (resource8.RelativePath !== null && ordinalIgnoreCaseKey(resource8.RelativePath) === ordinalIgnoreCaseKey(path)) {
      if (found !== null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
      found = resource8;
    }
  }
  if (found === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no matching element");
  return new NativeJsonElement(found.Content).clone();
}
function nativeFormulaFunctionSupportsScope(functionValue, scope) {
  for (const value3 of functionValue.getProperty("scope").enumerateArray())
    if (value3.getString() === scope)
      return true;
  return false;
}
function findNativeFormulaFunction(index3, name) {
  for (const group4 of index3.getProperty("functionGroups").enumerateObject())
    for (const functionValue of group4.value.getProperty("functions").enumerateArray())
      if (functionValue.getProperty("name").getString() === name)
        return functionValue.clone();
  return null;
}
var string4 = { kind: "string" };
var element = { kind: "json-element", nullable: true };
var compactType = { kind: "object", name: "System.Object", members: [
  { name: "name", type: string4 },
  { name: "description", type: string4 },
  { name: "signature", type: element }
] };
var groupType = { kind: "object", name: "System.Object", members: [
  { name: "name", type: string4 },
  { name: "description", type: string4 },
  { name: "functions", type: { kind: "array", element: compactType } }
] };
function compact(value3) {
  return { name: value3.getProperty("name").getString(), description: value3.getProperty("description").getString(), signature: value3.tryGetProperty("signature")?.clone() ?? null };
}
function functionResult(scope, groups, raw3 = false) {
  const type3 = raw3 ? { ...groupType, members: groupType.members.map((member8) => member8.name === "functions" ? { ...member8, type: { kind: "array", element } } : member8) } : groupType;
  return new NativeJsonElement(serializeNativeJson({ scope, groups }, { kind: "object", name: "System.Object", members: [{ name: "scope", type: string4 }, { name: "groups", type: { kind: "array", element: type3 } }] }));
}
function filterNativeFormulaFunctionIndex(index3, scope) {
  const groups = [];
  for (const group4 of index3.getProperty("functionGroups").enumerateObject()) {
    const description = group4.value.getProperty("description").getString(), functions = [];
    for (const value3 of group4.value.getProperty("functions").enumerateArray())
      if (nativeFormulaFunctionSupportsScope(value3, scope))
        functions.push(compact(value3));
    if (functions.length)
      groups.push({ name: group4.name, description, functions });
  }
  return functionResult(scope, groups);
}
function selectNativeFormulaFunctionIndex(index3, scope, functionNames) {
  if (count2(functionNames) > 8)
    nativeFormulaResourceArgument("Select no more than eight exact Formula functions.", "functionNames");
  const requested = new Set(functionNames.filter((value3) => value3 !== null && !isBuilderWhitespace(value3)).map((value3) => trimBuilderWhitespace(value3)));
  const filtered = filterNativeFormulaFunctionIndex(index3, scope), groups = [];
  for (const group4 of filtered.getProperty("groups").enumerateArray()) {
    const name = group4.getProperty("name").getString(), description = group4.getProperty("description").getString(), functions = [];
    for (const value3 of group4.getProperty("functions").enumerateArray())
      if (requested.has(value3.getProperty("name").getString()))
        functions.push(value3.clone());
    if (functions.length)
      groups.push({ name, description, functions });
  }
  return functionResult(scope, groups, true);
}
function normalizeNativeFormulaSearchTerms(queries, casingContext = null) {
  if (count2(queries) > 4)
    nativeFormulaResourceArgument("Provide no more than four Formula resource searches.", "queries");
  const ignored = /* @__PURE__ */ new Set(["and", "for", "from", "into", "the", "to", "with"]), terms = /* @__PURE__ */ new Set();
  for (const query of queries)
    if (query !== null && !isBuilderWhitespace(query))
      for (const match2 of query.matchAll(/[A-Za-z0-9_]+/g)) {
        const term = lower(match2[0], casingContext);
        if (term.length > 1 && !ignored.has(term))
          terms.add(term);
      }
  return [...terms];
}
function scoreText(text58, terms, casingContext) {
  if (text58 === null || isBuilderWhitespace(text58))
    return 0;
  const value3 = lower(text58, casingContext);
  return terms.reduce((score, term) => score + (value3.includes(term) ? 1 : 0), 0);
}
function scoreExactName(name, terms, casingContext) {
  return name !== null && !isBuilderWhitespace(name) && terms.includes(lower(name, casingContext)) ? 1e3 : 0;
}
function scoreMetadata(value3, terms, casingContext) {
  const name = value3.getProperty("name").getString() ?? "", description = value3.getProperty("description").getString() ?? "";
  const signature = value3.tryGetProperty("signature")?.getRawText() ?? "";
  return scoreText(`${name} ${description} ${signature}`, terms, casingContext);
}
function scoreAliases(value3, terms, casingContext) {
  const aliases4 = value3.tryGetProperty("searchAliases");
  if (aliases4?.valueKind !== "Array")
    return 0;
  const text58 = [...aliases4.enumerateArray()].filter((value4) => value4.valueKind === "String").map((value4) => value4.getString()).join(" ");
  return scoreText(text58, terms, casingContext) * 2;
}
function searchNativeFormulaFunctionIndex(index3, scope, queries, casingContext = null) {
  const terms = normalizeNativeFormulaSearchTerms(queries, casingContext);
  if (!terms.length)
    return functionResult(scope, []);
  const matches7 = [];
  for (const group4 of index3.getProperty("functionGroups").enumerateObject())
    for (const value3 of group4.value.getProperty("functions").enumerateArray())
      if (nativeFormulaFunctionSupportsScope(value3, scope)) {
        const description = group4.value.getProperty("description").getString(), cloned = value3.clone();
        const score = scoreExactName(value3.getProperty("name").getString(), terms, casingContext) + scoreMetadata(value3, terms, casingContext) + scoreAliases(value3, terms, casingContext) + scoreText(group4.name, terms, casingContext);
        if (score > 0)
          matches7.push({ group: group4.name, description, value: cloned, score });
      }
  matches7.sort((a, b) => b.score - a.score || ordinal2(a.value.getProperty("name").getString(), b.value.getProperty("name").getString()));
  const groups = [];
  for (const match2 of matches7.slice(0, 12)) {
    let group4 = groups.find((group5) => group5.name === match2.group && group5.description === match2.description);
    if (group4 === void 0) {
      group4 = { name: match2.group, description: match2.description, functions: [] };
      groups.push(group4);
    }
    group4.functions.push(compact(match2.value));
  }
  return functionResult(scope, groups);
}
function selectNativeHighConfidenceFormulaFunctions(index3, scope, queries, maxCount = 2, casingContext = null) {
  if (maxCount <= 0)
    return [];
  const terms = normalizeNativeFormulaSearchTerms(queries, casingContext);
  if (!terms.length)
    return [];
  const names3 = /* @__PURE__ */ new Map();
  for (const group4 of index3.getProperty("functionGroups").enumerateObject())
    for (const value3 of group4.value.getProperty("functions").enumerateArray())
      if (nativeFormulaFunctionSupportsScope(value3, scope)) {
        const name = value3.getProperty("name").getString();
        const score = scoreExactName(value3.getProperty("name").getString(), terms, casingContext) + scoreMetadata(value3, terms, casingContext) + scoreAliases(value3, terms, casingContext) + scoreText(group4.name, terms, casingContext);
        if (score > 0 && (!names3.has(name) || names3.get(name).score < score))
          names3.set(name, { name, score });
      }
  const ranked = [...names3.values()].sort((a, b) => b.score - a.score || ordinal2(a.name, b.name));
  if (!ranked.length)
    return [];
  const minimum = terms.length === 1 ? 3 : Math.max(4, Math.ceil(terms.length * 0.75)), top = ranked[0].score;
  if (top < minimum)
    return [];
  const threshold2 = Math.max(minimum, Math.ceil(top * 0.75)), competitive = ranked.filter((value3) => value3.score >= threshold2).slice(0, maxCount + 1);
  return competitive.length > maxCount ? [] : competitive.map((value3) => value3.name);
}
function stringSet(object35, name) {
  const values3 = object35.get(name);
  if (!(values3 instanceof NativeJsonDomArray))
    return null;
  const result3 = /* @__PURE__ */ new Set();
  for (const value3 of values3) {
    const text58 = value3?.getValue("System.String");
    if (text58 != null)
      result3.add(text58);
  }
  return result3;
}
function contextKindsByScope(object35, name) {
  const mappings = object35.get(name);
  if (!(mappings instanceof NativeJsonDomObject))
    return null;
  const result3 = /* @__PURE__ */ new Map();
  for (const [key2, values3] of mappings) {
    const set2 = /* @__PURE__ */ new Set();
    if (values3 instanceof NativeJsonDomArray)
      for (const value3 of values3) {
        const text58 = value3?.getValue("System.String");
        if (text58 != null)
          set2.add(text58);
      }
    result3.set(key2, set2);
  }
  return result3;
}
var supportsSet = (set2, value3) => set2 === null || set2.size === 0 || set2.has(value3);
var supportsContext = (set2, value3) => supportsSet(set2, value3) || (value3 === "kanban" || value3 === "gantt") && set2.has("collection");
function filterCatalogNode(node3, scope, contextKind, inheritedScopes, inheritedKinds, inheritedExcluded) {
  const scopes = stringSet(node3, "scope") ?? inheritedScopes, kinds = stringSet(node3, "contextKinds") ?? inheritedKinds;
  const excluded = contextKindsByScope(node3, "excludedContextKindsByScope") ?? inheritedExcluded;
  const expression = node3.get("type")?.getValue("System.String") === "expr";
  if (expression)
    return supportsSet(scopes, scope) && supportsContext(kinds, contextKind) && !(excluded?.get(scope)?.has(contextKind) ?? false);
  const properties3 = node3.get("properties");
  if (!(properties3 instanceof NativeJsonDomObject))
    return supportsSet(scopes, scope) && supportsContext(kinds, contextKind) && !(excluded?.get(scope)?.has(contextKind) ?? false);
  for (const name of [...properties3].map(([name2]) => name2)) {
    const child2 = properties3.get(name);
    if (child2 instanceof NativeJsonDomObject && !filterCatalogNode(child2, scope, contextKind, scopes, kinds, excluded))
      properties3.remove(name);
  }
  return properties3.count > 0;
}
var parseObject = (value3, hash) => (NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hash) ?? nullReference()).asObject();
var toElement = (value3) => new NativeJsonElement(value3.toJsonString("default"));
function filterNativeFormulaCatalog(catalog, scope, contextKind, hash) {
  const result3 = parseObject(catalog, hash), sources2 = (result3.get("variableSources") ?? nullReference()).asObject();
  for (const name of [...sources2].map(([name2]) => name2))
    if (!filterCatalogNode((sources2.get(name) ?? nullReference()).asObject(), scope, contextKind, null, null, null))
      sources2.remove(name);
  return toElement(result3);
}
function searchNativeFormulaCatalog(catalog, scope, contextKind, sections, hash, includeLiteralsAndOperators = true) {
  if (count2(sections) > 8)
    nativeFormulaResourceArgument("Select no more than eight Formula catalog sections.", "requestedSections");
  const result3 = parseObject(filterNativeFormulaCatalog(catalog, scope, contextKind, hash), hash), sources2 = (result3.get("variableSources") ?? nullReference()).asObject();
  const requested = new Set(sections.filter((value3) => value3 !== null && !isBuilderWhitespace(value3)).map((value3) => ordinalIgnoreCaseKey(trimBuilderWhitespace(value3))));
  for (const name of [...sources2].map(([name2]) => name2))
    if (!requested.has(ordinalIgnoreCaseKey(name)))
      sources2.remove(name);
  if (!includeLiteralsAndOperators)
    result3.remove("literalsAndOperators");
  return toElement(result3);
}
function filterNativeFormulaSampleIndex(index3, scope, contextKind, hash) {
  const result3 = parseObject(index3, hash), samples2 = (result3.get("samples") ?? nullReference()).asArray();
  for (let at6 = samples2.count - 1; at6 >= 0; at6--) {
    const value3 = (samples2.getAt(at6) ?? nullReference()).asObject();
    if (!supportsSet(stringSet(value3, "scope"), scope) || !supportsContext(stringSet(value3, "contextKinds"), contextKind))
      samples2.removeAt(at6);
  }
  return toElement(result3);
}
function searchNativeFormulaSampleIndex(index3, scope, contextKind, queries, hash, casingContext = null) {
  const filtered = filterNativeFormulaSampleIndex(index3, scope, contextKind, hash), terms = normalizeNativeFormulaSearchTerms(queries, casingContext);
  const ranked = [];
  if (terms.length)
    for (const sample2 of filtered.getProperty("samples").enumerateArray()) {
      const value3 = sample2.clone(), score = scoreText(sample2.getRawText(), terms, casingContext);
      if (score > 0)
        ranked.push({ value: value3, score });
    }
  ranked.sort((a, b) => b.score - a.score || ordinal2(a.value.getProperty("id").getString(), b.value.getProperty("id").getString()));
  return new NativeJsonElement(serializeNativeJson({ samples: ranked.slice(0, 6).map((value3) => value3.value) }, { kind: "object", name: "System.Object", members: [{ name: "samples", type: { kind: "array", element } }] }));
}
function normalizeNativeFormulaResourceNames(values3) {
  return [...new Set((values3 ?? []).filter((value3) => value3 !== null && !isBuilderWhitespace(value3)).map((value3) => trimBuilderWhitespace(value3)))].sort(ordinal2);
}
function mergeNativeFormulaLoadedResources(current, added) {
  if (current === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'first')", null, "first");
  return [.../* @__PURE__ */ new Set([...current, ...added])].sort(ordinal2);
}

// dist/core/domains/workflow/formula-native-references.js
var record21 = (value3) => value3 !== void 0 && nativeRecord(value3);
var text6 = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3) ? value3 : void 0;
var exact5 = (value3, name, expected2) => typeof value3[name] === "string" && value3[name] === expected2;
var noProperty = (value3, ...names3) => names3.every((name) => !Object.hasOwn(value3, name));
var firstProperty2 = (value3, first2, second) => Object.hasOwn(value3, first2) ? value3[first2] : value3[second];
var last2 = (frames2, kind3) => [...frames2].reverse().find((frame3) => frame3.kind === kind3);
var objectData = (frames2, kind3) => {
  const value3 = last2(frames2, kind3)?.data;
  return record21(value3) ? value3 : void 0;
};
var rawFields = (frames2) => {
  const value3 = objectData(frames2, "datalist")?.fields;
  return Array.isArray(value3) ? value3.filter(record21) : [];
};
function typedMember(value3, name) {
  if (value3 === null)
    formulaNullReference();
  return value3[name];
}
function typedSequence(value3) {
  if (value3 === null)
    formulaNullReference();
  return value3;
}
function uniqueListReferences(value3) {
  if (value3 === null)
    throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
  const groups = /* @__PURE__ */ new Map();
  for (const item3 of typedSequence(value3)) {
    const id11 = typedMember(item3, "id"), previous = groups.get(id11);
    if (previous)
      previous.count++;
    else
      groups.set(id11, { count: 1, value: item3 });
  }
  const unique3 = /* @__PURE__ */ new Map();
  for (const [id11, group4] of groups)
    if (group4.count === 1) {
      if (id11 === null)
        throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
      unique3.set(id11, group4.value);
    }
  return unique3;
}
function rulesObject(field3) {
  const rules3 = firstProperty2(field3, "Rules", "rules");
  if (record21(rules3))
    return rules3;
  if (typeof rules3 !== "string" || isBuilderWhitespace(rules3))
    return void 0;
  try {
    const element18 = new NativeJsonElement(rules3);
    return element18.valueKind === "Object" ? readNativeValue(element18.getRawText()) : void 0;
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return void 0;
  }
}
function nativeFormulaNodeReference(frames2, token2) {
  const allowed2 = {
    event: ["SignalEvent"],
    loop: ["Loop"],
    loop_ctx: ["Loop"],
    datalist: ["ContentList"],
    task: ["CandidateTask", "MultiAssignmentTask"]
  };
  const types3 = typeof token2.exprType === "string" && Object.hasOwn(allowed2, token2.exprType) ? allowed2[token2.exprType] : void 0;
  if (!types3)
    return true;
  const frame3 = last2(frames2, "workflow.node.references");
  if (!frame3)
    return true;
  const data2 = frame3.data, id11 = text6(token2.id), requireName = token2.exprType !== "loop_ctx";
  if (!record21(data2) || !id11 || requireName && !text6(token2.name))
    return false;
  const nodes2 = firstProperty2(data2, "Nodes", "nodes");
  if (!Array.isArray(nodes2))
    return false;
  return nodes2.some((node3) => {
    if (!record21(node3))
      return false;
    const nodeId = text6(node3.Id) ?? text6(node3.id), name = text6(node3.Name) ?? text6(node3.name), type3 = text6(node3.Type) ?? text6(node3.type);
    return !!(nodeId && name && type3 && types3.includes(type3) && id11 === nodeId && (!requireName || token2.name.startsWith(name + ":")));
  });
}
function currentListField(frames2, reference, codec) {
  const frame3 = last2(frames2, "datalist.field"), target6 = nativeFormulaTargetField(frame3, codec);
  if (target6)
    return exact5(reference, "prop", target6.FieldName) || exact5(reference, "id", target6.InternalName) || exact5(reference, "id", target6.FieldId);
  const data2 = frame3?.data;
  if (!record21(data2))
    return false;
  return exact5(reference, "prop", text6(firstProperty2(data2, "fieldName", "FieldName"))) || exact5(reference, "id", text6(firstProperty2(data2, "internalName", "InternalName"))) || exact5(reference, "id", text6(firstProperty2(data2, "fieldId", "FieldID")));
}
function nativeFormulaListFieldReference(frames2, token2, codec) {
  if (currentListField(frames2, token2, codec))
    return false;
  return rawFields(frames2).some((field3) => text6(field3.Type) && text6(field3.FieldName) && text6(field3.InternalName) && text6(field3.DisplayName) && exact5(token2, "type", "expr") && exact5(token2, "exprType", "list_field") && exact5(token2, "valueType", field3.Type) && exact5(token2, "prop", field3.FieldName) && exact5(token2, "id", field3.InternalName) && exact5(token2, "name", "List Fields:" + field3.DisplayName) && noProperty(token2, "key", "ctx"));
}
function nativeFormulaListFieldReferenceElement(frames2, reference, codec) {
  const hasExact = (name, expected2) => {
    const value3 = reference.tryGetProperty(name);
    return value3?.valueKind === "String" && value3.getString() === expected2;
  };
  const optional6 = (data3, first2, second = first2) => {
    const value3 = data3.tryGetProperty(first2) ?? data3.tryGetProperty(second), content = value3?.valueKind === "String" ? value3.getString() : null;
    return content === null || isBuilderWhitespace(content) ? null : content;
  };
  const current = last2(frames2, "datalist.field"), target6 = nativeFormulaTargetField(current, codec);
  if (target6 !== null) {
    if (hasExact("prop", target6.FieldName) || hasExact("id", target6.InternalName) || hasExact("id", target6.FieldId))
      return false;
  } else {
    const data3 = current === void 0 ? null : nativeFormulaFrameData(current);
    if (data3?.valueKind === "Object") {
      const name = optional6(data3, "fieldName", "FieldName"), internal = optional6(data3, "internalName", "InternalName"), id11 = optional6(data3, "fieldId", "FieldID");
      if (name !== null && hasExact("prop", name) || internal !== null && hasExact("id", internal) || id11 !== null && hasExact("id", id11))
        return false;
    }
  }
  const owner = last2(frames2, "datalist"), data2 = owner === void 0 ? null : nativeFormulaFrameData(owner);
  const fields2 = data2?.valueKind === "Object" ? data2.tryGetProperty("fields") : void 0;
  if (fields2?.valueKind !== "Array")
    return false;
  for (const field3 of fields2.enumerateArray()) {
    if (field3.valueKind !== "Object")
      continue;
    const type3 = optional6(field3, "Type");
    if (type3 === null)
      continue;
    const name = optional6(field3, "FieldName");
    if (name === null)
      continue;
    const internal = optional6(field3, "InternalName");
    if (internal === null)
      continue;
    const display2 = optional6(field3, "DisplayName");
    if (display2 === null)
      continue;
    if (hasExact("type", "expr") && hasExact("exprType", "list_field") && hasExact("valueType", type3) && hasExact("prop", name) && hasExact("id", internal) && hasExact("name", "List Fields:" + display2) && reference.tryGetProperty("key") === void 0 && reference.tryGetProperty("ctx") === void 0)
      return true;
  }
  return false;
}
function buildNativeFormulaContextReferences(frames2, scope, contextKind = "general", codec) {
  const references2 = [];
  const addSublist = (ctx, id11, name, valueType2) => references2.push({
    source: "sublistField",
    token: { type: "expr", exprType: "variable_ctx", valueType: valueType2, id: id11, ctx, name: "Current object:" + (name ?? "") }
  });
  if (scope === "datareport") {
    const data2 = last2(frames2, "datareport.component-output")?.data;
    if (data2 === null || data2 === void 0)
      return references2;
    for (const field3 of typedSequence(data2.fields)) {
      const id11 = typedMember(field3, "id"), name = typedMember(field3, "name"), valueType2 = typedMember(field3, "valueType");
      if (!text6(id11) || !text6(name) || !text6(valueType2))
        continue;
      const token2 = { id: id11, exprType: "list_field", type: "expr", name };
      if (nativeDataReportFieldReference(frames2, token2))
        references2.push({ source: "dataReportField", valueType: valueType2, token: token2 });
    }
    return references2;
  }
  if (scope === "akagent") {
    const data2 = objectData(frames2, "akagent");
    if (!data2)
      return references2;
    const declared = firstProperty2(data2, "Draft", "draft"), draft2 = record21(declared) ? declared : data2;
    const variables6 = firstProperty2(draft2, "InputVariables", "inputVariables");
    if (!Array.isArray(variables6))
      return references2;
    for (const variable5 of variables6)
      if (record21(variable5)) {
        const id11 = text6(variable5.id), valueType2 = text6(variable5.type);
        if (id11 && valueType2 && ["text", "number", "boolean", "date", "file", "img", "richtext"].includes(valueType2))
          references2.push({ source: "akAgentInputVariable", token: {
            exprType: "agent_ctx",
            valueType: valueType2,
            id: id11,
            ctx: "agent_input",
            type: "expr",
            name: "Input variables:" + id11
          } });
      }
    return references2;
  }
  if (contextKind === "sublist") {
    if (scope === "list.form") {
      for (const field3 of rawFields(frames2))
        if (field3.Type === "list" && text6(field3.FieldName)) {
          const variables6 = rulesObject(field3)?.["list-variables"];
          if (!Array.isArray(variables6))
            continue;
          for (const variable5 of variables6)
            if (record21(variable5) && text6(variable5.id) && text6(variable5.name) && text6(variable5.type))
              addSublist(field3.FieldName, variable5.id, variable5.name, variable5.type);
        }
    } else if (scope === "workflow.form" || scope === "list.workflow.form") {
      const data2 = last2(frames2, "workflow")?.data;
      if (data2 !== null && data2 !== void 0) {
        const vars = typedMember(data2, "Variables");
        const lists = uniqueListReferences(typedMember(vars, "listref"));
        for (const variable5 of typedSequence(typedMember(vars, "basic"))) {
          if (typedMember(variable5, "type") !== "list")
            continue;
          const value3 = typedMember(variable5, "value"), list8 = typeof value3 === "string" && text6(value3) ? lists.get(value3) : void 0;
          if (!list8)
            continue;
          for (const field3 of typedSequence(list8.fields))
            addSublist(typedMember(variable5, "id"), typedMember(field3, "id"), typedMember(field3, "name"), typedMember(field3, "type"));
        }
      }
    }
  }
  if (!["list.field", "list.form", "list.workflow", "list.workflow.form"].includes(scope))
    return references2;
  for (const field3 of rawFields(frames2))
    if (text6(field3.Type) && text6(field3.FieldName) && text6(field3.InternalName) && text6(field3.DisplayName)) {
      const token2 = {
        type: "expr",
        exprType: "list_field",
        valueType: field3.Type,
        prop: field3.FieldName,
        id: field3.InternalName,
        name: "List Fields:" + field3.DisplayName
      };
      if (nativeFormulaListFieldReference(frames2, token2, codec))
        references2.push({ source: "listField", token: token2 });
    }
  return references2;
}
function isNativeFormulaReferenceValid(frames2, catalog, token2, scope, contextKind, codec) {
  if (typeof token2.exprType !== "string" || !nativeFormulaNodeReference(frames2, token2))
    return false;
  const catalogMatch = () => calculationMatchesCatalogReference(catalog, token2, scope, contextKind), id11 = text6(token2.id);
  if (token2.exprType === "variable") {
    if (scope === "dashboard")
      return nativeFormulaFormVariableReference(frames2, token2, "dashboard") && catalogMatch();
    if (scope === "list.form" && (id11?.startsWith("__temp_") || id11?.startsWith("__filter_")))
      return nativeFormulaFormVariableReference(frames2, token2, "datalist.form") && catalogMatch();
    if (scope === "workflow.form" && id11?.startsWith("__filter_"))
      return nativeWorkflowFilterReference(frames2, token2) && catalogMatch();
    if ((scope === "list.form" || scope === "list.workflow.form") && (id11?.startsWith("__temp_") || id11?.startsWith("__filter_")))
      return catalogMatch();
    return nativeWorkflowVariableReference(frames2, token2);
  }
  if (token2.exprType === "agent_ctx") {
    const names3 = ["exprType", "valueType", "id", "ctx", "type", "name"];
    return scope === "akagent" && Object.keys(token2).length === names3.length && noUnexpectedProperties(token2, names3) && buildNativeFormulaContextReferences(frames2, "akagent").some((item3) => item3.source === "akAgentInputVariable" && names3.every((name) => text6(item3.token[name]) !== void 0 && exact5(token2, name, item3.token[name]))) && catalogMatch();
  }
  if (token2.exprType === "list_field")
    return (scope === "datareport" ? nativeDataReportFieldReference(frames2, token2) : nativeFormulaListFieldReference(frames2, token2, codec)) && catalogMatch();
  if (token2.exprType === "variable_ctx" && contextKind === "sublist")
    return buildNativeFormulaContextReferences(frames2, scope, "sublist", codec).some((item3) => item3.source === "sublistField" && ["valueType", "id", "ctx", "name"].every((name) => text6(item3.token[name]) !== void 0) && ["type", "exprType", "valueType", "id", "ctx", "name"].every((name) => exact5(token2, name, item3.token[name])) && noProperty(token2, "key", "prop")) && catalogMatch();
  return catalogMatch();
}
var noUnexpectedProperties = (value3, names3) => Object.keys(value3).every((name) => names3.includes(name));

// dist/core/domains/workflow/formula-validation.js
var record22 = (value3) => nativeRecord(value3);
var text7 = (value3) => typeof value3 === "string" ? value3 : void 0;
var rows2 = (value3) => Array.isArray(value3) ? value3.filter(record22) : [];
var blank3 = (value3) => value3 === void 0 || isBuilderWhitespace(value3);
var typed2 = (value3, name) => value3[name];
var variableName3 = (name) => name.startsWith("Workflow Variables:") ? name : "Workflow Variables:" + name;
function walk(expression, visit3) {
  for (const token2 of rows2(expression)) {
    visit3(token2);
    if (token2.type === "func" && Array.isArray(token2.params))
      token2.params.forEach((parameter) => walk(parameter, visit3));
  }
}
var collectionField = (token2) => token2.type === "expr" && token2.exprType === "variable_ctx" && token2.ctx === "__ctx_coll" && token2.id !== "ListDataID" && typeof token2.name === "string" && token2.name.startsWith("Collection item:");
function collectionAuthorized(token2, state2) {
  const id11 = text7(token2.id), valueType2 = text7(token2.valueType), name = text7(token2.name);
  if (blank3(id11) || blank3(valueType2) || blank3(name))
    return false;
  if (state2.intent.includes(id11) && state2.intent.includes(valueType2) && state2.intent.includes(name.slice("Collection item:".length)))
    return true;
  let found = false;
  if (state2.existingFormula)
    walk(state2.existingFormula, (candidate2) => {
      if (collectionField(candidate2) && ["id", "valueType", "name"].every((field3) => candidate2[field3] === token2[field3]))
        found = true;
    });
  return found;
}
function variableIssue(frames2, scope, id11, native2 = false) {
  if (blank3(id11) || ["dashboard", "list.form"].includes(scope))
    return void 0;
  if (native2)
    return nativeWorkflowVariableIssue(frames2, id11);
  const vars = requiredFormulaWorkflowVariables(frames2), basic = rows2(typed2(vars, "basic")), variable5 = basic.find((variable6) => typed2(variable6, "id") === id11);
  if (variable5)
    return `Workflow variable '${id11}' exists. Reference it exactly as type=expr, exprType=variable, valueType=${typed2(variable5, "type")}, id=${typed2(variable5, "id")}, name=${variableName3(String(typed2(variable5, "name")))}; do not use the ID as its display name.`;
  const binding3 = basic.find((variable6) => typed2(variable6, "type") === "list" && typed2(variable6, "value") === id11);
  return binding3 ? `Listref '${id11}' is bound to Workflow list variable '${typed2(binding3, "id")}'. Reference the list value exactly as type=expr, exprType=variable, valueType=list, id=${typed2(binding3, "id")}, name=${variableName3(String(typed2(binding3, "name")))}; use the listref only to resolve its field IDs and types.` : void 0;
}
function listFieldIssue(frames2, scope, token2) {
  if (!["list.field", "list.form", "list.workflow", "list.workflow.form"].includes(scope))
    return void 0;
  let frame3;
  for (const candidate2 of frames2)
    if (candidate2.kind === "datalist")
      frame3 = candidate2;
  const fields2 = rows2(record22(frame3?.data) ? frame3.data.fields : void 0).filter((field4) => ["Type", "FieldName", "InternalName", "DisplayName"].every((name) => !blank3(text7(field4[name]))));
  const matches7 = fields2.filter((field4) => ["id", "prop"].some((name) => !blank3(text7(token2[name])) && ["FieldID", "FieldName", "InternalName"].some((fieldName4) => token2[name] === field4[fieldName4])) || !blank3(text7(token2.name)) && [field4.DisplayName, "List Fields:" + field4.DisplayName].includes(token2.name));
  if (matches7.length !== 1)
    return void 0;
  const field3 = matches7[0];
  return `List field '${field3.DisplayName}' exists (FieldID=${text7(field3.FieldID) ?? ""}). Reference it exactly as type=expr, exprType=list_field, valueType=${field3.Type}, prop=${field3.FieldName}, id=${field3.InternalName}, name=List Fields:${field3.DisplayName}; use FieldName as prop and InternalName as id, and never use FieldID as the Formula id.`;
}
function validateWorkflowFormulaFunctionSemantics(expression, path = "$") {
  if (!Array.isArray(expression))
    return [];
  for (let i = 0; i < expression.length; i++) {
    const token2 = expression[i];
    if (!record22(token2) || token2.type !== "func" || !Array.isArray(token2.params))
      continue;
    const source3 = token2.params[0], reference = Array.isArray(source3) && source3.length === 1 ? source3[0] : void 0;
    if (token2.func === "getAttr" && record22(reference) && reference.type === "expr" && reference.exprType === "variable" && reference.valueType === "lookup")
      return [{ code: "LOOKUP_FIELD_REQUIRES_LIST_LOOKUP", path: `${path}[${i}].params[0]`, message: "A Workflow lookup variable identifies a selected Data List record; it is not a generic object. Use listLookup with the trusted lookup list identity, selected-record filter, exact source field metadata, and required default value. Do not use getAttr to read a field from a lookup variable." }];
    for (let j = 0; j < token2.params.length; j++) {
      const issues = validateWorkflowFormulaFunctionSemantics(token2.params[j], `${path}[${i}].params[${j}]`);
      if (issues.length)
        return issues;
    }
  }
  return [];
}
var WorkflowFormulaValidator = class {
  targetFieldCodec;
  schema;
  rawSchema;
  catalog;
  functions;
  operators;
  functionSchemas;
  constructor(snapshot, targetFieldCodec) {
    this.targetFieldCodec = targetFieldCodec;
    validateResourceContents([snapshot.resultSchema, snapshot.catalog, snapshot.functionIndex, ...snapshot.functionSchemas]);
    requireValue(snapshot.resultSchema.relativePath === "agents/workflow-agent/formula-agent/schemas/result.schema.json" && snapshot.catalog.relativePath === "schemas/workflow/formula/schema.json" && snapshot.functionIndex.relativePath === "schemas/workflow/function/index.json" && [snapshot.resultSchema, snapshot.catalog, snapshot.functionIndex, ...snapshot.functionSchemas].every((resource8) => resource8.kind === "Schema"), "FormulaSnapshotBindingMismatch", "snapshot");
    this.schema = compileNativeJsonSchema(JSON.parse(snapshot.resultSchema.content));
    this.rawSchema = compileNativeJsonSchemaRaw(snapshot.resultSchema.content);
    this.catalog = deepFreeze(JSON.parse(snapshot.catalog.content));
    const index3 = deepFreeze(object(JSON.parse(snapshot.functionIndex.content), "functionIndex"));
    const functions = /* @__PURE__ */ new Map();
    for (const group4 of Object.values(object(index3.functionGroups, "functionGroups"))) {
      for (const definition2 of rows2(record22(group4) ? group4.functions : void 0)) {
        const name = text7(definition2.name);
        if (name && !functions.has(name))
          functions.set(name, definition2);
      }
    }
    this.functions = functions;
    this.operators = new Set(rows2(record22(this.catalog) ? objOperators(this.catalog) : void 0).map((item3) => String(item3.op)));
    this.functionSchemas = deepFreeze(Object.fromEntries(snapshot.functionSchemas.map((resource8) => {
      const path = /^schemas\/workflow\/function\/([^/]+)\/schema.json$/.exec(resource8.relativePath);
      requireValue(path, "FormulaFunctionSchemaBindingMismatch", resource8.relativePath);
      return [path[1], JSON.parse(resource8.content)];
    })));
  }
  validate(expression, frames2, state2) {
    assertJson(expression);
    assertJson(frames2);
    assertJson(state2);
    const schema4 = this.schema.evaluateList(expression);
    if (!schema4.valid)
      return [{ code: "EXPRESSION_SCHEMA_INVALID", path: "$", message: schema4.diagnostics.flatMap((detail) => Object.values(detail.errors)).join("; ") }];
    return this.validateSemantics(expression, frames2, state2, resolveFormulaScope(frames2));
  }
  /** Native Submit stages; target fields consume the shared complete DataListFieldDefinition codec. */
  evaluateNativeSubmission(expression, frames2, state2) {
    const singletons = normalizeNativeWorkflowFormula(expression, []);
    if (!singletons.accepted)
      return singletons;
    const parsedFrames = prepareNativeFormulaFrames(frames2);
    const normalized = normalizeNativeWorkflowFormula(singletons.definition, parsedFrames);
    if (!normalized.accepted)
      return normalized;
    const shape2 = JSON.parse(this.rawSchema.evaluateListJson(normalized.definition.getRawText()));
    if (!shape2.valid)
      return { accepted: false, issues: [{
        code: "EXPRESSION_SCHEMA_INVALID",
        path: "$",
        message: shape2.diagnostics.flatMap((detail) => Object.values(detail.errors)).join("; ")
      }] };
    const expressionValues = readNativeValue(normalized.definition.getRawText());
    const order = validateCalculationTokenOrder(expressionValues);
    if (order.length)
      return { accepted: false, issues: order };
    const scope = resolveNativeFormulaScope(parsedFrames, frames2);
    const semanticState = { ...state2, existingFormula: state2.existingFormula === null ? void 0 : readNativeValue(state2.existingFormula.getRawText()) };
    const issues = this.validateSemantics(expressionValues, parsedFrames, semanticState, scope, true);
    return issues.length ? { accepted: false, issues } : normalized;
  }
  validateSemantics(expression, frames2, state2, scope, native2 = false) {
    if (!native2) {
      const order = validateCalculationTokenOrder(expression);
      if (order.length)
        return order;
    }
    const contextKind = resolveFormulaContextKind(frames2), issues = [];
    const vars = rows2(typed2(formulaWorkflowVariables(frames2), "basic"));
    const basic = /* @__PURE__ */ new Map();
    const duplicates = /* @__PURE__ */ new Set();
    for (const variable5 of vars) {
      const id11 = typed2(variable5, "id");
      if (basic.has(id11))
        duplicates.add(id11);
      else
        basic.set(id11, variable5);
    }
    for (const id11 of duplicates)
      basic.delete(id11);
    const add = (code, message2) => issues.push({ code, path: "$", message: message2 });
    const display2 = (value3) => native2 ? value3 ?? "" : value3;
    walk(expression, (token2) => {
      const id11 = text7(token2.id), exprType = text7(token2.exprType), variable5 = basic.get(id11);
      if (token2.type === "expr" && exprType !== "variable" && variable5)
        add("WORKFLOW_VARIABLE_KIND_MISMATCH", `Workflow variable '${id11}' exists and must be referenced as type=expr, exprType=variable, valueType=${display2(typed2(variable5, "type"))}, id=${display2(typed2(variable5, "id"))}, name=${native2 ? nativeFormulaWorkflowName(variable5.name) : variableName3(String(typed2(variable5, "name")))}; do not reinterpret its valueType '${display2(typed2(variable5, "type"))}' as exprType '${exprType ?? ""}'.`);
      else if (collectionField(token2) && !collectionAuthorized(token2, state2))
        add("COLLECTION_ITEM_FIELD_NOT_AUTHORIZED", `Collection item field references must be backed by exact field metadata from the current Formula intent or preserved unchanged from ExistingFormula. No matching evidence was found for id='${id11 ?? ""}', name='${text7(token2.name) ?? ""}', valueType='${text7(token2.valueType) ?? ""}'. The caller must provide the exact id, name, and valueType; do not invent field identifiers or infer missing metadata.`);
      else if (token2.type === "expr" && !this.referenceValid(frames2, token2, scope, contextKind, native2)) {
        const variableMessage = exprType === "variable" ? variableIssue(frames2, scope, id11, native2) : void 0;
        const fieldMessage = exprType === "list_field" ? listFieldIssue(frames2, scope, token2) : void 0;
        add(variableMessage ? "VARIABLE_NOT_AVAILABLE" : fieldMessage ? "LIST_FIELD_REFERENCE_MISMATCH" : exprType === "variable" ? "VARIABLE_NOT_AVAILABLE" : "REFERENCE_SCHEMA_NOT_MATCHED", variableMessage ?? fieldMessage ?? (exprType === "variable" ? `Workflow variable '${id11 ?? ""}' is not available in the inherited Workflow Context.` : `Reference '${id11 ?? ""}' does not match an element template available for Formula scope '${scope}' and context '${contextKind}'.`));
      } else if (token2.type === "op" && !this.operators.has(String(token2.op)))
        add("OPERATOR_NOT_AVAILABLE", `Operator '${token2.op}' is not available in the Formula Catalog.`);
      else if (token2.type === "func") {
        const name = String(token2.func), functionDefinition = this.functions.get(name);
        if (!functionDefinition)
          add("FUNCTION_NOT_INDEXED", `Function '${name}' is not present in the authoritative index.`);
        else if (!Array.isArray(functionDefinition.scope) || !functionDefinition.scope.includes(scope))
          add("FUNCTION_SCOPE_NOT_SUPPORTED", `Function '${name}' does not support scope '${scope}'.`);
        if (state2.loadedFunctions === null)
          formulaNullReference();
        if (!state2.loadedFunctions.includes(name))
          add("FUNCTION_RESOURCE_NOT_LOADED", `Call formula_get_resources for function '${name}' before submitting it.`);
      }
    });
    if (issues.length)
      return issues;
    const semantics = validateWorkflowFormulaFunctionSemantics(expression);
    return semantics.length ? semantics : validateCalculationFunctionSignatures(expression, this.functionSchemas);
  }
  referenceValid(frames2, token2, scope, contextKind, native2) {
    if (native2)
      return isNativeFormulaReferenceValid(frames2, this.catalog, token2, scope, contextKind, this.targetFieldCodec);
    return isFormulaReferenceValid(frames2, this.catalog, token2, scope, contextKind);
  }
};
function objOperators(catalog) {
  const literals = catalog.literalsAndOperators;
  return record22(literals) && record22(literals.properties) && record22(literals.properties.operators) ? literals.properties.operators.enum : void 0;
}
function validateNativeFormulaUniqueProperties(expression) {
  return validateWorkflowFormulaUniqueProperties(parseNativeJson(expression.getRawText()));
}
function validateNativeFormulaResultSchema(expression, schemaJson) {
  if (schemaJson === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Formula Agent resource snapshot has no result Schema.");
  const result3 = compileNativeJsonSchemaRaw(schemaJson).evaluateHierarchyText(expression.getRawText());
  return result3.valid ? [] : [{
    code: "EXPRESSION_SCHEMA_INVALID",
    path: "$",
    message: getNativeSchemaListDetails(result3).filter((detail) => !detail.valid && Object.keys(detail.errors).length > 0).flatMap((detail) => Object.values(detail.errors)).join("; ")
  }];
}
function nativeString3(element18, name) {
  const value3 = element18.tryGetProperty(name);
  return value3?.valueKind === "String" ? value3.getString() : null;
}
function nativeCollectionField(token2) {
  return nativeString3(token2, "type") === "expr" && nativeString3(token2, "exprType") === "variable_ctx" && nativeString3(token2, "ctx") === "__ctx_coll" && nativeString3(token2, "id") !== "ListDataID" && nativeString3(token2, "name")?.startsWith("Collection item:") === true;
}
function nativeCollectionAuthorized(token2, state2) {
  const id11 = nativeString3(token2, "id"), valueType2 = nativeString3(token2, "valueType"), name = nativeString3(token2, "name");
  if (id11 === null || isBuilderWhitespace(id11) || valueType2 === null || isBuilderWhitespace(valueType2) || name === null || isBuilderWhitespace(name))
    return false;
  let intent3 = state2.TaskInput;
  if (intent3 === null || isBuilderWhitespace(intent3)) {
    const delegation = state2.DelegationInput;
    intent3 = delegation.valueKind === "String" ? delegation.getString() ?? "" : delegation.valueKind === "Object" || delegation.valueKind === "Array" ? delegation.getRawText() : "";
  }
  if (intent3.includes(id11) && intent3.includes(valueType2) && intent3.includes(name.slice("Collection item:".length)))
    return true;
  const existingFormula = state2.ExistingFormula;
  if (existingFormula === null)
    return false;
  let found = false;
  walkNativeFormulaTokens(existingFormula, (candidate2) => {
    if (!found && nativeCollectionField(candidate2) && ["id", "valueType", "name"].every((key2) => nativeString3(token2, key2) === nativeString3(candidate2, key2)))
      found = true;
  });
  return found;
}
function walkNativeFormulaTokens(expression, visit3) {
  if (expression.valueKind !== "Array")
    return;
  for (const token2 of expression.enumerateArray()) {
    if (token2.valueKind !== "Object")
      continue;
    visit3(token2);
    if (token2.tryGetProperty("type")?.getString() === "func") {
      const parameters2 = token2.tryGetProperty("params");
      if (parameters2 !== void 0)
        for (const parameter of parameters2.enumerateArray())
          walkNativeFormulaTokens(parameter, visit3);
    }
  }
}
function* enumerateNativeFormulaFunctionTokens(expression) {
  if (expression.valueKind !== "Array")
    return;
  for (const token2 of expression.enumerateArray()) {
    if (token2.valueKind !== "Object" || token2.tryGetProperty("type")?.getString() !== "func")
      continue;
    yield token2;
    for (const parameter of token2.getProperty("params").enumerateArray())
      yield* enumerateNativeFormulaFunctionTokens(parameter);
  }
}
function validateNativeFormulaTokens(expression, index3, snapshot, frames2, scope, contextKind, state2, targetFieldCodec) {
  const catalogElement = getNativeFormulaSnapshotJson(snapshot, nativeFormulaResourcePaths.Catalog);
  const operators5 = new Set([...catalogElement.getProperty("literalsAndOperators").getProperty("properties").getProperty("operators").getProperty("enum").enumerateArray()].map((item3) => item3.getProperty("op").getString()));
  const referenceFrames = typeof frames2 === "function" ? frames2() : frames2;
  const workflow4 = [...referenceFrames].reverse().find((frame3) => frame3.kind === "workflow")?.data;
  const basic = /* @__PURE__ */ new Map(), duplicates = /* @__PURE__ */ new Set();
  if (workflow4 !== void 0 && workflow4 !== null) {
    const variables6 = workflow4.Variables;
    if (variables6 === null)
      formulaNullReference();
    const values3 = variables6.basic;
    if (values3 === null)
      throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
    for (const variable5 of values3) {
      if (variable5 === null)
        formulaNullReference();
      const id11 = variable5.id;
      if (basic.has(id11))
        duplicates.add(id11);
      else
        basic.set(id11, variable5);
    }
    for (const id11 of duplicates)
      basic.delete(id11);
    if (basic.has(null))
      throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
  }
  const issues = [], add = (code, message2) => issues.push({ code, path: "$", message: message2 });
  walkNativeFormulaTokens(expression, (token2) => {
    const typeElement = token2.tryGetProperty("type");
    if (typeElement === void 0)
      return;
    const type3 = typeElement.getString(), exprType = token2.tryGetProperty("exprType")?.getString() ?? null, id11 = token2.tryGetProperty("id")?.getString() ?? null;
    const variable5 = id11 === null ? void 0 : basic.get(id11);
    if (type3 === "expr" && exprType !== "variable" && variable5 !== void 0) {
      add("WORKFLOW_VARIABLE_KIND_MISMATCH", `Workflow variable '${id11}' exists and must be referenced as type=expr, exprType=variable, valueType=${variable5.type ?? ""}, id=${variable5.id ?? ""}, name=${nativeFormulaWorkflowName(variable5.name)}; do not reinterpret its valueType '${variable5.type ?? ""}' as exprType '${exprType ?? ""}'.`);
    } else if (nativeCollectionField(token2) && !nativeCollectionAuthorized(token2, state2)) {
      add("COLLECTION_ITEM_FIELD_NOT_AUTHORIZED", `Collection item field references must be backed by exact field metadata from the current Formula intent or preserved unchanged from ExistingFormula. No matching evidence was found for id='${id11 ?? ""}', name='${nativeString3(token2, "name") ?? ""}', valueType='${nativeString3(token2, "valueType") ?? ""}'. The caller must provide the exact id, name, and valueType; do not invent field identifiers or infer missing metadata.`);
    } else if (type3 === "expr" && !isNativeFormulaReferenceValid(referenceFrames, readNativeValue(catalogElement.getRawText()), readNativeValue(token2.getRawText()), scope, contextKind, targetFieldCodec)) {
      const variableMessage = exprType === "variable" && id11 !== null && !isBuilderWhitespace(id11) && scope !== "dashboard" && scope !== "list.form" ? nativeWorkflowVariableIssue(referenceFrames, id11) : void 0;
      const fieldMessage = exprType === "list_field" ? listFieldIssue(referenceFrames, scope, readNativeValue(token2.getRawText())) : void 0;
      add(variableMessage !== void 0 ? "VARIABLE_NOT_AVAILABLE" : fieldMessage !== void 0 ? "LIST_FIELD_REFERENCE_MISMATCH" : exprType === "variable" ? "VARIABLE_NOT_AVAILABLE" : "REFERENCE_SCHEMA_NOT_MATCHED", variableMessage ?? fieldMessage ?? (exprType === "variable" ? `Workflow variable '${id11 ?? ""}' is not available in the inherited Workflow Context.` : `Reference '${id11 ?? ""}' does not match an element template available for Formula scope '${scope}' and context '${contextKind}'.`));
    } else if (type3 === "op") {
      const op = token2.getProperty("op").getString();
      if (op === null || !operators5.has(op))
        add("OPERATOR_NOT_AVAILABLE", `Operator '${op ?? ""}' is not available in the Formula Catalog.`);
    } else if (type3 === "func") {
      const name = token2.getProperty("func").getString(), indexed = findNativeFormulaFunction(index3, name);
      if (indexed === null)
        add("FUNCTION_NOT_INDEXED", `Function '${name ?? ""}' is not present in the authoritative index.`);
      else if (!nativeFormulaFunctionSupportsScope(indexed, scope))
        add("FUNCTION_SCOPE_NOT_SUPPORTED", `Function '${name ?? ""}' does not support scope '${scope}'.`);
      const loadedFunctions = state2.LoadedFunctions;
      if (loadedFunctions === null)
        throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
      if (!loadedFunctions.includes(name))
        add("FUNCTION_RESOURCE_NOT_LOADED", `Call formula_get_resources for function '${name ?? ""}' before submitting it.`);
    }
  });
  return issues;
}
function validateNativeFormulaFunctionSignature(token2, schema4) {
  const definitions = schema4.tryGetProperty("params");
  if (definitions === void 0 || definitions.valueKind !== "Array")
    return [];
  const parameters2 = [...definitions.enumerateArray()], args = [...token2.getProperty("params").enumerateArray()];
  const required12 = parameters2.filter((parameter) => parameter.tryGetProperty("optional")?.valueKind !== "True").length;
  const name = token2.getProperty("func").getString() ?? "", issues = [];
  if (args.length < required12 || args.length > parameters2.length)
    return [{
      code: "FUNCTION_PARAMETER_COUNT_INVALID",
      path: "$",
      message: `Function '${name}' requires ${required12} to ${parameters2.length} parameters but received ${args.length}.`
    }];
  for (let index3 = 0; index3 < args.length; index3++) {
    const allowed2 = parameters2[index3].tryGetProperty("enum");
    if (allowed2 === void 0)
      continue;
    const argument52 = args[index3];
    const requiresRawString = allowed2.valueKind === "Array" && allowed2.getArrayLength() > 0 && [...allowed2.enumerateArray()].every((item3) => item3.valueKind === "String");
    if (requiresRawString && argument52.valueKind !== "String") {
      issues.push({ code: "FUNCTION_PARAMETER_ENUM_INVALID", path: "$", message: `Function '${name}' parameter ${index3 + 1} must be a raw enum string; do not wrap it in a literal token or expression array.` });
      continue;
    }
    if (argument52.valueKind !== "String")
      continue;
    const value3 = argument52.getString();
    if (![...allowed2.enumerateArray()].some((item3) => item3.valueKind === "String" ? item3.getString() === value3 : item3.valueKind === "Object" && item3.tryGetProperty("key")?.valueKind === "String" && item3.getProperty("key").getString() === value3))
      issues.push({ code: "FUNCTION_PARAMETER_ENUM_INVALID", path: "$", message: `Function '${name}' parameter ${index3 + 1} does not allow value '${value3 ?? ""}'.` });
  }
  return issues;
}
function validateNativeFormulaTokenOrder(expression) {
  return validateCalculationTokenOrder(readNativeValue(expression.getRawText()));
}
function validateNativeFormulaFunctionSemantics(expression) {
  return validateWorkflowFormulaFunctionSemantics(readNativeValue(expression.getRawText()));
}
export { WorkflowFormulaValidator, DATA_LIST_FIELD_METADATA, configureDataListFields, validateDataListFieldRules, FieldRulesError, normalizeTypedWorkflowFormula, nativeFormulaWorkflowName, formulaNullReference, readNativeFormulaWorkflowFrame, readNativeFormulaDashboardFrame, readNativeFormulaListFormFrame, NativeFormulaContextError, buildNativeFormulaContextReferences, createNativeFormulaReferenceFrames, nativeFormulaListFieldReferenceElement, nativeWorkflowVariablesJsonType, dataListLookupSourceIssue, nativeFormulaDashboardFilterBindingJsonType, nativeFormulaDashboardFrameValue, radioChoiceColors, nativeFormulaListFieldContextFrameJsonType, readNativeListFieldTargetField, lowerNativeUriInvariant, nativeFormulaWorkflowFrameJsonType, viewCreateFilterPath, checkViewCreateInput, buildViewCreate, finishViewCreate, datePickerMode, datePickerTimeZoneResource, validateSpecifiedDatePickerDefault, resolveDatePickerDefault, rejectDirectFieldLookupFilter, validateFieldLookupRebind, collectFieldLookupBindings, applyFieldLookupBinding, normalizeDataListFieldDefault, validateListFieldCreateRules, normalizeWorkflowCalculation, validateCalculationTokenOrder, calculationMatchesCatalogReference, calculationFunctionTokens, validateCalculationFunctionSignatures, formulaWorkflowVariables, requiredFormulaWorkflowVariables, resolveFormulaScope, resolveFormulaScopeValues, resolveFormulaContextKind, buildFormulaContextReferences, isFormulaReferenceValid, nativeWorkflowVariableJsonType, nativeWorkflowListReferenceJsonType, nativeWorkflowIdReferenceJsonType, nativeDataReportFormulaFieldContextJsonType, nativeFormulaFrameData, nativeFormulaWorkflowFrameValue, nativeFormulaTargetField, nativeFormulaExpectedResultType, nativeFormulaExpectedResultTypeFromFrames, prepareNativeFormulaFrames, resolveNativeFormulaScope, nativeFormulaFormVariableReference, nativeWorkflowVariableReference, nativeWorkflowFilterReference, nativeWorkflowVariableIssue, nativeDataReportFieldReference, validateWorkflowFormulaUniqueProperties, WorkflowFormulaSubmissionError, normalizeNativeWorkflowFormula, normalizeNativeFormulaSubmission, nativeFormulaResourcePaths, nativeFormulaResourceArgument, getNativeFormulaSnapshotJson, nativeFormulaFunctionSupportsScope, findNativeFormulaFunction, filterNativeFormulaFunctionIndex, selectNativeFormulaFunctionIndex, normalizeNativeFormulaSearchTerms, searchNativeFormulaFunctionIndex, selectNativeHighConfidenceFormulaFunctions, filterNativeFormulaCatalog, searchNativeFormulaCatalog, filterNativeFormulaSampleIndex, searchNativeFormulaSampleIndex, normalizeNativeFormulaResourceNames, mergeNativeFormulaLoadedResources, nativeFormulaNodeReference, nativeFormulaListFieldReference, isNativeFormulaReferenceValid, validateWorkflowFormulaFunctionSemantics, validateNativeFormulaUniqueProperties, validateNativeFormulaResultSchema, enumerateNativeFormulaFunctionTokens, validateNativeFormulaTokens, validateNativeFormulaFunctionSignature, validateNativeFormulaTokenOrder, validateNativeFormulaFunctionSemantics };
