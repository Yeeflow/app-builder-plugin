import "./chunk-5XPLCNUS-part20.js";
import { NativeJsonElement, NativeChildRuntimeError, trimBuilderWhitespace, ordinalIgnoreCaseKey, isBuilderWhitespace, NativeJsonParseError, nativeDesignObjectRefEquals, nativePlanRefEquals, parseNativeGuidExact } from "./chunk-5XPLCNUS-part0.js";
import { serializeNativeJson, deserializeNativeJson, NativeJsonDictionary, NativeJsonSerializerError, resolveNativeJsonSerializerPolicy } from "./chunk-5XPLCNUS-part6.js";
import { nativeListEnumerable, nativeListObject, anyNativeListSequence, mapNativeListSequence, filterSequence } from "./chunk-5XPLCNUS-part11.js";
import { NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomObject, NativeJsonDomArray, NativeJsonDomNode } from "./chunk-5XPLCNUS-part7.js";
import { tryParseNativeCurrentCultureInt32, getRequiredApplicationScopeFromToolContext, nativePermissionJsonTypes } from "./chunk-5XPLCNUS-part13.js";
import { NativeRegexMatcher } from "./chunk-5XPLCNUS-part20.js";
import { nativeDesignObjectRefJsonType, NativeDesignPlanStatus, NativeDesignPlanTree } from "./chunk-5XPLCNUS-part18.js";
import { nativeFormReportViewRequirementJsonType, nativeDataReportPlanFlowJsonType, nativeDesignPlanTarget, nativeServicePortalUserFormChangeJsonType, nativeRequirementSourceJsonType, nativeDesignRequirementJsonType, nativeDesignPlanSaveResultJsonType, nativeBuilderImageMaxSizeBytes, validateNativeServicePortalGroupRemoval } from "./chunk-5XPLCNUS-part19.js";
import { NativeDataListObjectWriteMode, nativeDesignPlanJsonPolicy, tryNativeListJsonInteger, nativeWorkflowNodeGraphDefinitionJsonType, nativeScheduledWorkflowSettingsJsonType } from "./chunk-5XPLCNUS-part16.js";
import { nativeWorkflowIdentityContextJsonType } from "./chunk-5XPLCNUS-part12.js";
import { lowerNativeUriInvariant } from "./chunk-5XPLCNUS-part9.js";
import { parseNativeWorkflowDelegatedIntent } from "./chunk-5XPLCNUS-part15.js";
import { compileNativeJsonSchemaRaw } from "./chunk-5XPLCNUS-part3.js";
import { validateAllNativeDataListForms } from "./chunk-5XPLCNUS-part17.js";


// dist/core/domains/workflow/native-expression-resources.js
var nativeExpressionResourcePaths = {
  ExpressionSchema: "schemas/workflow/expression/schema.json",
  EmailExpressionSchema: "schemas/workflow/expression/email.schema.json",
  SampleIndex: "samples/workflow/expression/index.json",
  DefaultSample: "samples/workflow/expression/default.json",
  EmailDefaultSample: "samples/workflow/expression/email-rich-text.json"
};
var nativeExpressionCurrentTaskLabels = /* @__PURE__ */ new Map([
  ["AssigneeID", "Current Task Context:Assignee"],
  ["DueDate", "Current Task Context:Due Date"],
  ["TaskID", "Current Task Context:ID"],
  ["Name", "Current Task Context:Name"],
  ["TaskURL", "Current Task Context:URL"]
]);
var text20 = { kind: "string" };
var raw2 = { kind: "json-element" };
var texts = { kind: "array", element: text20 };
var dict = { kind: "dictionary", value: text20 };
var object32 = (members2) => ({ kind: "object", name: "System.Object", members: members2 });
var sampleType = object32([{ name: "id", type: text20 }, { name: "shape", type: text20 }, { name: "output", type: text20 }, { name: "requires", type: texts }, { name: "description", type: text20 }, { name: "tags", type: texts }]);
var entryType = object32([
  { name: "path", type: text20 },
  { name: "template", type: raw2 },
  { name: "nestedReferenceTemplate", type: { kind: "json-element", nullable: true }, ignore: "null" },
  { name: "derivedPropertySchema", type: text20, ignore: "null" }
]);
var entries = { kind: "array", element: entryType };
var currentTask = object32([
  ...["ownerNodeTypes", "required", "omitted"].map((name) => ({ name, type: texts })),
  { name: "properties", type: dict },
  { name: "assigneeDerivedPropertySchema", type: text20 }
]);
var referenceRules = object32([
  ...["allowedTypes", "required", "idParamTypes", "activityTypes", "activityRequired", "namedTaskRequired"].map((name) => ({ name, type: texts })),
  { name: "currentTask", type: currentTask },
  ...["metadataRequired", "nestedIdTypes"].map((name) => ({ name, type: texts })),
  { name: "listFieldDerivedSchemas", type: dict }
]);
var rulesType = object32([
  { name: "array", type: text20 },
  { name: "text", type: object32([{ name: "required", type: texts }, { name: "fixedType", type: text20 }]) },
  { name: "reference", type: referenceRules },
  { name: "placeholders", type: object32(["rootReference", "other"].map((name) => ({ name, type: text20 }))) }
]);
var catalogType2 = object32([{ name: "scope", type: text20 }, { name: "rules", type: rulesType }, { name: "sources", type: entries }, { name: "userDerivedProperties", type: entries }, { name: "derivedPropertySchemas", type: { kind: "dictionary", value: entries } }]);
var element13 = (value3, type3) => new NativeJsonElement(serializeNativeJson(value3, type3, "default"));
function getNativeExpressionSnapshotJson(snapshot, path) {
  for (const resource8 of nativeListEnumerable(nativeListObject(snapshot).Resources))
    if (nativeListObject(resource8).RelativePath === path)
      return new NativeJsonElement(resource8.Content).clone();
  throw new NativeChildRuntimeError("InvalidOperationException", `Expression Agent resource snapshot does not contain '${path}'.`);
}
var getNativeExpressionSchema = (snapshot) => getNativeExpressionSnapshotJson(snapshot, nativeExpressionResourcePaths.ExpressionSchema);
var getNativeExpressionSampleIndex = (snapshot) => getNativeExpressionSnapshotJson(snapshot, nativeExpressionResourcePaths.SampleIndex);
var getNativeExpressionDefaultSample = (snapshot) => getNativeExpressionSnapshotJson(snapshot, nativeExpressionResourcePaths.DefaultSample);
var getNativeExpressionEmailDefaultSample = (snapshot) => getNativeExpressionSnapshotJson(snapshot, nativeExpressionResourcePaths.EmailDefaultSample);
function nativeExpressionSampleSupportsScope(sample2, scope) {
  const scopes = sample2.tryGetProperty("scope");
  return scopes?.valueKind === "Array" ? anyNativeListSequence(scopes.enumerateArray(), (item3) => item3.getString() === scope) : scope === "workflow" || scope === "list.workflow";
}
function buildNativeExpressionCompactSampleIndex(index3, scope = "workflow") {
  const samples2 = [];
  const nonNullStrings = (value3) => {
    const result3 = [];
    for (const item3 of value3.enumerateArray()) {
      const string47 = item3.getString();
      if (string47 !== null)
        result3.push(string47);
    }
    return result3;
  };
  for (const sample2 of index3.getProperty("samples").enumerateArray())
    if (nativeExpressionSampleSupportsScope(sample2, scope)) {
      const id11 = sample2.getProperty("id").getString(), shape2 = sample2.getProperty("shape").getString(), output2 = sample2.getProperty("output").getString(), requires = nonNullStrings(sample2.getProperty("requires")), description = sample2.getProperty("description").getString(), tags = nonNullStrings(sample2.getProperty("tags"));
      samples2.push({ id: id11, shape: shape2, output: output2, requires, description, tags });
    }
  return element13({ samples: samples2 }, object32([{ name: "samples", type: { kind: "array", element: sampleType } }]));
}
function supportsScope(value3, scope) {
  const scopes = value3.tryGetProperty("scope");
  return scopes?.valueKind !== "Array" || anyNativeListSequence(scopes.enumerateArray(), (item3) => item3.getString() === scope);
}
function supportsNodeType(value3, owner) {
  const types3 = value3.tryGetProperty("nodeTypes");
  return types3?.valueKind !== "Array" || owner !== null && anyNativeListSequence(types3.enumerateArray(), (item3) => item3.getString() === owner);
}
function compactNode(value3, property7, primitives) {
  const scalar6 = (string47) => NativeJsonDomValue.create(string47, nativeJsonDomTypes.string, void 0, primitives.HashContext);
  switch (value3.valueKind) {
    case "Object": {
      if (value3.tryGetProperty("$rootRef") !== void 0)
        return scalar6("{{rootReference}}");
      if ([...value3.enumerateObject()].length === 1 && value3.tryGetProperty("$ref") !== void 0)
        return scalar6("{{" + (["defid", "categoryId", "id"].includes(property7) ? property7 : "value") + "}}");
      const result3 = new NativeJsonDomObject(void 0, void 0, primitives.HashContext);
      for (const item3 of value3.enumerateObject())
        if (!["$ref", "properties", "scope", "nodeTypes"].includes(item3.name))
          result3.set(item3.name, compactNode(item3.value, item3.name, primitives));
      return result3;
    }
    case "Array": {
      const array19 = new NativeJsonDomArray([], void 0, primitives.HashContext);
      for (const item3 of value3.enumerateArray())
        array19.add(compactNode(item3, property7, primitives));
      return array19;
    }
    case "String":
      return scalar6(value3.getString());
    case "Number":
    case "True":
    case "False":
    case "Null":
      return NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, primitives.HashContext);
    default:
      throw new NativeChildRuntimeError("InvalidDataException", `Unsupported JSON value '${value3.valueKind}' in Expression catalog.`);
  }
}
function compactTemplate(value3, primitives) {
  return primitives.SerializeDefaultNodeToElement(nativeListObject(compactNode(value3, "", primitives)).asObject());
}
function tryBuildNativeExpressionNestedReference(template, primitives) {
  const type3 = template.tryGetProperty("type");
  if (type3?.valueKind !== "String" || !["application", "variable", "user", "org", "loc", "listitem", "task"].includes(type3.getString() ?? ""))
    return null;
  const nested2 = nativeListObject(NativeJsonDomNode.parse(template.getRawText(), void 0, {}, primitives.HashContext)).asObject();
  nested2.remove("label");
  return primitives.SerializeDefaultNodeToElement(nested2);
}
function collectTemplates(container, parentPath, scope, owner, destination, primitives) {
  if (!supportsNodeType(container, owner))
    return;
  for (const property7 of container.enumerateObject()) {
    const value3 = property7.value;
    if (value3.valueKind !== "Object")
      continue;
    const path = parentPath === "" || parentPath === null ? property7.name : parentPath + "." + property7.name;
    if (!supportsScope(value3, scope) || !supportsNodeType(value3, owner))
      continue;
    if (value3.tryGetProperty("label") !== void 0 && (value3.tryGetProperty("type") !== void 0 || value3.tryGetProperty("value") !== void 0)) {
      const template = compactTemplate(value3, primitives), entry = { path, template, nestedReferenceTemplate: tryBuildNativeExpressionNestedReference(template, primitives), derivedPropertySchema: null };
      const reference = value3.tryGetProperty("$ref");
      if (reference?.valueKind === "String") {
        const segments2 = reference.getString().split("/").filter((segment) => segment.length > 0);
        if (segments2.length === 0)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no elements");
        entry.derivedPropertySchema = segments2.at(-1);
      }
      destination.push(entry);
      const nested2 = value3.tryGetProperty("properties");
      if (nested2?.valueKind === "Object")
        collectTemplates(nested2, path, scope, owner, destination, primitives);
      continue;
    }
    collectTemplates(value3, path, scope, owner, destination, primitives);
  }
}
function buildNativeExpressionCompactCatalog(schema4, primitives, scope = "workflow", ownerNodeType = null) {
  const referenceTypes = [];
  for (const item3 of schema4.getProperty("$defs").getProperty("referenceSegment").getProperty("properties").getProperty("type").getProperty("enum").enumerateArray())
    referenceTypes.push(item3.getString());
  const sources2 = [];
  collectTemplates(schema4.getProperty("variableSources"), "", scope, ownerNodeType, sources2, primitives);
  const userDerivedProperties = [], userSchema = schema4.getProperty("referenceTemplates").getProperty("UserSchema");
  if (supportsScope(userSchema, scope))
    collectTemplates(userSchema.getProperty("properties"), "", scope, ownerNodeType, userDerivedProperties, primitives);
  const rules3 = {
    array: "Return one non-empty array. Each item is exactly one segment.",
    text: { required: ["type", "value"], fixedType: "text" },
    reference: {
      allowedTypes: referenceTypes,
      required: ["type", "label"],
      idParamTypes: ["variable", "user", "org", "loc", "costcenter", "usergroup", "position"],
      activityTypes: ["event", "loop", "datalist"],
      activityRequired: ["param.defid", "prop"],
      namedTaskRequired: ["param.defid", "prop"],
      currentTask: { ownerNodeTypes: ["MultiAssignmentTask", "CandidateTask"], required: ["type", "prop", "label"], omitted: ["param", "param.defid"], properties: new Map(nativeExpressionCurrentTaskLabels), assigneeDerivedPropertySchema: "UserSchema" },
      metadataRequired: ["param.id", "param.categoryId"],
      nestedIdTypes: ["application", "variable", "user", "org", "loc", "listitem", "task"],
      listFieldDerivedSchemas: /* @__PURE__ */ new Map([["identity-picker", "UserSchema"], ["location-picker", "LocationSchema"], ["metadata", "MetadataSchema"], ["organization-picker", "OrganizationSchema"], ["cost-center-picker", "CostCenterSchema"]])
    },
    placeholders: { rootReference: "Insert the selected source or property nestedReferenceTemplate. Nested references omit label and all catalog metadata; never emit the placeholder string.", other: "Replace every {{...}} value with exact Context or task data; never emit placeholders." }
  };
  const derivedPropertySchemas = /* @__PURE__ */ new Map();
  for (const name of ["UserSchema", "OrganizationSchema", "LocationSchema", "MetadataSchema", "CostCenterSchema"]) {
    const derived2 = schema4.getProperty("referenceTemplates").getProperty(name);
    if (!supportsScope(derived2, scope))
      continue;
    const properties3 = [];
    collectTemplates(derived2.getProperty("properties"), "", scope, ownerNodeType, properties3, primitives);
    derivedPropertySchemas.set(name, properties3);
  }
  return element13({ scope, rules: rules3, sources: sources2, userDerivedProperties, derivedPropertySchemas }, catalogType2);
}

// dist/core/domains/workflow/native-workflow-node-expression-application.js
var invalid32 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2 + " (Parameter 'path')", null, "path");
};
var arrayIndex2 = (digits2) => tryParseNativeCurrentCultureInt32(digits2, { positiveSign: "+", negativeSign: "-", hasInvariantNumberSigns: true, allowHyphenDuringParsing: false });
function normalizeNativeWorkflowNodeExpressionSchemaPath(path) {
  return path.replace(/\[[0-9]+\]/g, "[]");
}
function resolveNativeWorkflowNodeExpressionOwner(properties3, path) {
  const segments2 = path.split(".").map(trimBuilderWhitespace).filter((segment) => segment.length > 0);
  if (segments2.length === 0)
    invalid32("Expression path must not be empty.");
  let current = properties3;
  for (const segment of segments2.slice(0, -1)) {
    const match2 = /^([A-Za-z_][A-Za-z0-9_-]*)(?:\[([0-9]+)\])?$/.exec(segment);
    const child2 = match2 !== null && current instanceof NativeJsonDomObject ? current.get(match2[1]) : null;
    if (child2 === null)
      invalid32(`Expression path '${path}' does not exist on the workflow element.`);
    if (match2[2] === void 0) {
      current = child2;
      continue;
    }
    const index3 = child2 instanceof NativeJsonDomArray ? arrayIndex2(match2[2]) : null;
    if (index3 === null || index3 < 0 || index3 >= child2.count || child2.get(index3) === null)
      invalid32(`Expression path '${path}' contains an invalid array index.`);
    current = child2.get(index3);
  }
  const leaf = /^([A-Za-z_][A-Za-z0-9_-]*)$/.exec(segments2.at(-1));
  if (leaf === null || !(current instanceof NativeJsonDomObject))
    invalid32(`Expression path '${path}' does not resolve to an object property.`);
  const owner = current, name = leaf[1];
  if (!owner.containsKey(name))
    invalid32(`Expression path '${path}' does not exist on the workflow element.`);
  return [owner, name];
}
function isNativeWorkflowTaskAssignmentExpressionPath(path, propertyPattern) {
  return new RegExp("^(?:usertaskassignment\\[[0-9]+\\]|notifyrules\\[[0-9]+\\]\\.to\\[[0-9]+\\])\\.(" + propertyPattern + ")$").test(path);
}
function formatNativeWorkflowTaskAssignmentTitle(assignment, value3, regexServices, originalRegexTimeoutMilliseconds) {
  const type3 = assignment.get("type")?.getValue("System.String"), method = assignment.get("method")?.getValue("System.String");
  if (type3 === "user")
    return `User: ${value3 ?? ""}`;
  let title = trimBuilderWhitespace(assignment.get("title")?.getValue("System.String") ?? "");
  const space = "[\\p{Zs}\\u0009-\\u000D\\u0085\\u2028\\u2029]";
  const pattern2 = "(?i:" + space + "+By" + space + "+(?:department|location)" + space + "+.*$)";
  const match2 = new NativeRegexMatcher(pattern2, regexServices, originalRegexTimeoutMilliseconds).match(title);
  if (match2.success)
    title = title.slice(0, match2.index) + title.slice(match2.index + match2.length);
  if (ordinalIgnoreCaseKey(title.slice(0, "Job position: ".length)) !== ordinalIgnoreCaseKey("Job position: "))
    title = "Job position: " + title;
  return method === "positionorg" || method === "positionorgexpr" ? `${title} By department ${value3 ?? ""}` : method === "positionloc" || method === "positionlocexpr" ? `${title} By location ${value3 ?? ""}` : title;
}

// dist/core/domains/workflow/native-workflow-node-contract.js
var fail8 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var text21 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
function scalar4(value3, primitives) {
  return NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, primitives.HashContext);
}
function parseEmbedded(definition2, primitives) {
  const value3 = definition2.get("description");
  if (!(value3 instanceof NativeJsonDomValue))
    return null;
  const description = value3.tryGetValue(nativeJsonDomTypes.string);
  if (!description.success || isBuilderWhitespace(description.value ?? "") || !primitives.TrimStart(description.value).startsWith("{"))
    return null;
  try {
    const embedded2 = NativeJsonDomNode.parse(description.value, void 0, {}, primitives.HashContext);
    return embedded2 instanceof NativeJsonDomObject ? embedded2 : null;
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return null;
  }
}
function applyValueTypeByConstraints(schema4, primitives) {
  const properties3 = schema4.get("properties");
  if (!(properties3 instanceof NativeJsonDomObject))
    return;
  let constraints2 = null;
  for (const [name, node3] of properties3) {
    if (!(node3 instanceof NativeJsonDomObject))
      continue;
    const valueTypeBy = node3.get("valueTypeBy");
    if (!(valueTypeBy instanceof NativeJsonDomObject))
      continue;
    const discriminatorName = text21(valueTypeBy.get("property"));
    if (discriminatorName === null || discriminatorName.length === 0)
      continue;
    const discriminator = properties3.get(discriminatorName);
    if (!(discriminator instanceof NativeJsonDomObject))
      continue;
    if (constraints2 === null) {
      const existing = schema4.get("allOf");
      constraints2 = existing instanceof NativeJsonDomArray ? existing : new NativeJsonDomArray([], void 0, primitives.HashContext);
    }
    schema4.set("allOf", constraints2);
    for (const [code, mapped] of valueTypeBy)
      if (code !== "property") {
        const mappedType = text21(mapped);
        if (isBuilderWhitespace(mappedType ?? ""))
          continue;
        const type3 = text21(discriminator.get("valueType"));
        let constant;
        if (type3 === "number") {
          const number3 = primitives.TryParseInvariantInt32Integer(code);
          constant = number3 !== null ? NativeJsonDomValue.create(number3, nativeJsonDomTypes.int32, void 0, primitives.HashContext) : scalar4(code, primitives);
        } else if (type3 === "boolean") {
          const boolean20 = primitives.TryParseBoolean(code);
          constant = boolean20 !== null ? NativeJsonDomValue.create(boolean20, nativeJsonDomTypes.boolean, void 0, primitives.HashContext) : scalar4(code, primitives);
        } else
          constant = scalar4(code, primitives);
        const condition = new NativeJsonDomObject([["const", constant]], void 0, primitives.HashContext), predicate = new NativeJsonDomObject([
          ["properties", new NativeJsonDomObject([[discriminatorName, condition]], void 0, primitives.HashContext)],
          ["required", new NativeJsonDomArray([scalar4(discriminatorName, primitives)], void 0, primitives.HashContext)]
        ], void 0, primitives.HashContext);
        const property7 = new NativeJsonDomObject([["type", scalar4(mappedType === "enum" ? "string" : mappedType, primitives)]], void 0, primitives.HashContext);
        constraints2.add(new NativeJsonDomObject([["if", predicate], ["then", new NativeJsonDomObject([["properties", new NativeJsonDomObject([[name, property7]], void 0, primitives.HashContext)]], void 0, primitives.HashContext)]], void 0, primitives.HashContext));
      }
  }
}
function normalizeNativeWorkflowNodeValidationSchema(node3, primitives) {
  if (!(node3 instanceof NativeJsonDomObject))
    return;
  applyValueTypeByConstraints(node3, primitives);
  const hasValueTypeBy = node3.get("valueTypeBy") instanceof NativeJsonDomObject, type3 = text21(node3.get("valueType"));
  if (!hasValueTypeBy && type3 === "any")
    node3.remove("type");
  else if (!hasValueTypeBy && type3 !== null && type3.length > 0)
    node3.set("type", scalar4(type3 === "enum" ? "string" : type3, primitives));
  const enumObject = node3.get("enum");
  if (enumObject instanceof NativeJsonDomObject) {
    const values3 = [];
    for (const [code] of enumObject) {
      if (type3 === "number") {
        const number3 = primitives.TryParseInvariantDecimalNumber(code);
        values3.push(number3 === null ? scalar4(code, primitives) : NativeJsonDomValue.create(number3, nativeJsonDomTypes.decimal, void 0, primitives.HashContext));
      } else if (type3 === "boolean") {
        const boolean20 = primitives.TryParseBoolean(code);
        values3.push(boolean20 === null ? scalar4(code, primitives) : NativeJsonDomValue.create(boolean20, nativeJsonDomTypes.boolean, void 0, primitives.HashContext));
      } else
        values3.push(scalar4(code, primitives));
    }
    node3.set("enum", new NativeJsonDomArray(values3, void 0, primitives.HashContext));
  }
  for (const key2 of ["allowDevice", "valueType", "valueTypeBy", "isGuid"])
    node3.remove(key2);
  const properties3 = node3.get("properties");
  if (properties3 instanceof NativeJsonDomObject)
    for (const [, child2] of properties3)
      normalizeNativeWorkflowNodeValidationSchema(child2, primitives);
  const items = node3.get("items");
  if (items !== null)
    normalizeNativeWorkflowNodeValidationSchema(items, primitives);
  const prefix4 = node3.get("prefixItems");
  if (prefix4 instanceof NativeJsonDomArray)
    for (const child2 of prefix4)
      normalizeNativeWorkflowNodeValidationSchema(child2, primitives);
  for (const key2 of ["allOf", "anyOf", "oneOf"]) {
    const array19 = node3.get(key2);
    if (array19 instanceof NativeJsonDomArray)
      for (const child2 of array19)
        normalizeNativeWorkflowNodeValidationSchema(child2, primitives);
  }
  for (const key2 of ["not", "if", "then", "else", "contains"]) {
    const child2 = node3.get(key2);
    if (child2 !== null)
      normalizeNativeWorkflowNodeValidationSchema(child2, primitives);
  }
}
function buildValidationSchema(definition2, type3, enums, embedded2, primitives) {
  const schema4 = embedded2 ? parseEmbedded(definition2, primitives) ?? definition2.deepClone().asObject() : definition2.deepClone().asObject();
  if (type3 === "any")
    schema4.remove("type");
  else
    schema4.set("type", scalar4(type3 === "enum" ? "string" : type3, primitives));
  if (enums.length > 0)
    schema4.set("enum", new NativeJsonDomArray(enums.map((value3) => scalar4(value3, primitives)), void 0, primitives.HashContext));
  normalizeNativeWorkflowNodeValidationSchema(schema4, primitives);
  return schema4;
}
function* findNativeWorkflowNodeMarkedPaths(node3, path, marker2, primitives) {
  if (!(node3 instanceof NativeJsonDomObject))
    return;
  if (node3.get(marker2)?.getValue(nativeJsonDomTypes.boolean) === true)
    yield path;
  const properties3 = node3.get("properties");
  if (properties3 instanceof NativeJsonDomObject)
    for (const [name, child2] of properties3)
      yield* findNativeWorkflowNodeMarkedPaths(child2, path + "." + name, marker2, primitives);
  const items = node3.get("items");
  if (items !== null)
    yield* findNativeWorkflowNodeMarkedPaths(items, path + "[]", marker2, primitives);
  const alternatives = node3.get("oneOf");
  if (alternatives instanceof NativeJsonDomArray)
    for (const alternative of alternatives)
      yield* findNativeWorkflowNodeMarkedPaths(alternative, path, marker2, primitives);
  const descriptionValue = node3.get("description");
  if (descriptionValue instanceof NativeJsonDomValue) {
    const description = descriptionValue.tryGetValue(nativeJsonDomTypes.string);
    if (description.success && !isBuilderWhitespace(description.value ?? "") && primitives.TrimStart(description.value).startsWith("{")) {
      let embedded2 = null;
      try {
        embedded2 = NativeJsonDomNode.parse(description.value, void 0, {}, primitives.HashContext);
      } catch (error2) {
        if (!(error2 instanceof NativeJsonParseError))
          throw error2;
      }
      yield* findNativeWorkflowNodeMarkedPaths(embedded2, path, marker2, primitives);
    }
  }
}
function readNativeWorkflowNodeBuildContract(content, type3, primitives) {
  const schema4 = NativeJsonDomNode.parse(content, void 0, {}, primitives.HashContext)?.asObject() ?? fail8(`Schema for workflow node '${type3}' must be an object.`), controls3 = schema4.get("control_types")?.asArray();
  let declares = false;
  if (controls3 !== void 0) {
    for (const item3 of controls3)
      if (text21(item3) === type3) {
        declares = true;
        break;
      }
  }
  if (!declares)
    fail8(`Schema for workflow node '${type3}' does not declare that node type.`);
  const configuration2 = schema4.get("configurations")?.get("properties")?.asObject() ?? fail8(`Schema for workflow node '${type3}' has no configurations.properties contract.`), definitions = configuration2.get("properties")?.asObject() ?? fail8(`Schema for workflow node '${type3}' has no configurations.properties contract.`);
  const required12 = configuration2.get("required"), requiredProperties = [];
  if (required12 instanceof NativeJsonDomArray)
    for (const item3 of required12) {
      const string47 = text21(item3), name = string47 === null ? null : trimBuilderWhitespace(string47);
      if (name !== null && !isBuilderWhitespace(name) && !requiredProperties.includes(name))
        requiredProperties.push(name);
    }
  const properties3 = /* @__PURE__ */ new Map();
  for (const [rawName2, value3] of definitions) {
    const name = trimBuilderWhitespace(rawName2);
    if (!(value3 instanceof NativeJsonDomObject) || properties3.has(name))
      continue;
    const valueType2 = text21(value3.get("valueType")) ?? (value3.get("properties") instanceof NativeJsonDomObject ? "object" : "any"), enums = value3.get("enum"), enumValues = enums instanceof NativeJsonDomObject ? [...enums].map(([key2]) => key2) : [], description = text21(value3.get("description")) ?? "", isDataFilter = value3.get("isDataFilter")?.getValue(nativeJsonDomTypes.boolean) === true;
    const paths3 = (marker2) => [...new Set(findNativeWorkflowNodeMarkedPaths(value3, name, marker2, primitives))];
    const formula = paths3("isFormula"), flow = paths3("isFlowExpr"), email2 = paths3("isEmailExpr"), guid2 = paths3("isGuid");
    properties3.set(name, { ValueType: valueType2, EnumValues: enumValues, FormulaPaths: formula, FlowExpressionPaths: flow, EmailExpressionPaths: email2, GuidPaths: guid2, Description: description, IsDataFilter: isDataFilter, ValidationSchema: buildValidationSchema(value3, valueType2, enumValues, type3 === "AI" && ["inputVariables", "outputVariables", "context"].includes(name), primitives) });
  }
  const unknown2 = requiredProperties.filter((name) => !properties3.has(name));
  if (unknown2.length > 0)
    fail8(`Schema for workflow node '${type3}' requires unknown properties: ` + unknown2.join(", "));
  return { Type: type3, Properties: properties3, RequiredProperties: requiredProperties };
}
var NativeWorkflowNodeExpressionKind;
(function(NativeWorkflowNodeExpressionKind2) {
  NativeWorkflowNodeExpressionKind2[NativeWorkflowNodeExpressionKind2["None"] = 0] = "None";
  NativeWorkflowNodeExpressionKind2[NativeWorkflowNodeExpressionKind2["Flow"] = 1] = "Flow";
  NativeWorkflowNodeExpressionKind2[NativeWorkflowNodeExpressionKind2["Email"] = 2] = "Email";
})(NativeWorkflowNodeExpressionKind || (NativeWorkflowNodeExpressionKind = {}));
function getNativeWorkflowNodeExpressionKind(contract3, path) {
  const normalized = normalizeNativeWorkflowNodeExpressionSchemaPath(path);
  let kind3 = NativeWorkflowNodeExpressionKind.None;
  for (const property7 of nativeListObject(nativeListObject(contract3).Properties).values()) {
    for (const value3 of nativeListEnumerable(nativeListObject(property7).FlowExpressionPaths))
      if (value3 === normalized) {
        kind3 |= NativeWorkflowNodeExpressionKind.Flow;
        break;
      }
    for (const value3 of nativeListEnumerable(property7.EmailExpressionPaths))
      if (value3 === normalized) {
        kind3 |= NativeWorkflowNodeExpressionKind.Email;
        break;
      }
  }
  return kind3;
}
var nativeWorkflowNodeExpressionKindName = (kind3) => kind3 === 1 ? "flow" : kind3 === 2 ? "email" : kind3 === (NativeWorkflowNodeExpressionKind.Flow | NativeWorkflowNodeExpressionKind.Email) ? "flow_and_email" : "unknown";
var nativeWorkflowNodeExpressionKindMode = (kind3) => kind3 & NativeWorkflowNodeExpressionKind.Email ? "email" : "flow";
var isNativeWorkflowNodeExpressionPathAllowed = (contract3, path) => getNativeWorkflowNodeExpressionKind(contract3, path) !== NativeWorkflowNodeExpressionKind.None;

// dist/core/domains/design-plan/native-single-node-design-plan-support.js
var NativeDesignPlanAgentTypes = class _NativeDesignPlanAgentTypes {
  constructor() {
  }
  static App = "AppPlanAgent";
  static ApprovalWorkflow = "ApprovalWorkflowPlanAgent";
  static ScheduledWorkflow = "ScheduledWorkflowPlanAgent";
  static ListWorkflow = "ListWorkflowPlanAgent";
  static DataList = "DataListPlanAgent";
  static DocumentLibrary = "DocmentLibraryPlanAgent";
  static Dashboard = "DashboardPlanAgent";
  static FormReport = "FormReportPlanAgent";
  static DataReport = "DataReportPlanAgent";
  static DataListField = "DataListFieldPlanAgent";
  static AkAgent = "AkAgentPlanAgent";
  static Knowledge = "KnowledgePlanAgent";
  static Connection = "ConnectionPlanAgent";
  static CustomService = "CustomServicePlanAgent";
  static ServicePortal = "ServicePortalPlanAgent";
  static All = [_NativeDesignPlanAgentTypes.App, _NativeDesignPlanAgentTypes.ApprovalWorkflow, _NativeDesignPlanAgentTypes.ScheduledWorkflow, _NativeDesignPlanAgentTypes.ListWorkflow, _NativeDesignPlanAgentTypes.DataList, _NativeDesignPlanAgentTypes.DocumentLibrary, _NativeDesignPlanAgentTypes.Dashboard, _NativeDesignPlanAgentTypes.FormReport, _NativeDesignPlanAgentTypes.DataReport, _NativeDesignPlanAgentTypes.DataListField, _NativeDesignPlanAgentTypes.AkAgent, _NativeDesignPlanAgentTypes.Knowledge, _NativeDesignPlanAgentTypes.ServicePortal, _NativeDesignPlanAgentTypes.CustomService, _NativeDesignPlanAgentTypes.Connection];
};
var nativeDesignPlanAgentTypesAll = NativeDesignPlanAgentTypes.All;
var NativeAppConfigurationDraft = class {
  Title;
  Summary;
  Markdown;
  ResourceRefs;
  constructor(Title, Summary, Markdown, ResourceRefs) {
    this.Title = Title;
    this.Summary = Summary;
    this.Markdown = Markdown;
    this.ResourceRefs = ResourceRefs;
  }
};
var NativePlanChildDraft = class {
  Kind;
  Key;
  RequirementRefs;
  PlannerAgentType;
  DependsOn;
  TargetRef;
  Configuration;
  ConnectionType = null;
  DeleteConnection = null;
  ServicePortalOperation = null;
  constructor(Kind, Key, RequirementRefs, PlannerAgentType = null, DependsOn = null, TargetRef = null, Configuration = null, values3 = {}) {
    this.Kind = Kind;
    this.Key = Key;
    this.RequirementRefs = RequirementRefs;
    this.PlannerAgentType = PlannerAgentType;
    this.DependsOn = DependsOn;
    this.TargetRef = TargetRef;
    this.Configuration = Configuration;
    Object.assign(this, values3);
  }
};
var NativePlanNodeDraft = class {
  Title;
  Summary;
  Markdown;
  ResourceRefs;
  Children;
  WorkflowKey;
  FormReportName;
  DataReportName;
  FormReportFieldKeys;
  FormReportFieldNames;
  FormReportViews;
  DataReportFlow;
  ServicePortalSections = null;
  ServicePortalDomain = null;
  ServicePortalType = null;
  ServicePortalStatus = null;
  SkipPublish = false;
  ConnectionConfiguration = null;
  DataListPermissions = null;
  DataListDeletionTargets = null;
  DataListAdditionalChanges = null;
  DataListFieldReplacements = null;
  WorkflowPermissions = null;
  WorkflowReportSource = null;
  ComponentPermissions = null;
  ReportViews = [];
  AccessAppResourceSources = null;
  CallApiConnections = null;
  AkAgentType = null;
  AkAgentModel = null;
  AkAgentModelAllowTemperature = null;
  AkAgentUpdate = null;
  constructor(Title, Summary, Markdown, ResourceRefs, Children = null, WorkflowKey = null, FormReportName = null, DataReportName = null, FormReportFieldKeys = null, FormReportFieldNames = null, FormReportViews = null, DataReportFlow = null, values3 = {}) {
    this.Title = Title;
    this.Summary = Summary;
    this.Markdown = Markdown;
    this.ResourceRefs = ResourceRefs;
    this.Children = Children;
    this.WorkflowKey = WorkflowKey;
    this.FormReportName = FormReportName;
    this.DataReportName = DataReportName;
    this.FormReportFieldKeys = FormReportFieldKeys;
    this.FormReportFieldNames = FormReportFieldNames;
    this.FormReportViews = FormReportViews;
    this.DataReportFlow = DataReportFlow;
    Object.assign(this, values3);
  }
};
function resolveNativeAppPlanRequirements(tree, node3, submitted) {
  if (nativeListObject(node3).ParentNodeId === null)
    return submitted;
  if (!anyNativeListSequence(nativeListObject(tree).Nodes, (parent) => nativeListObject(parent).NodeId === node3.ParentNodeId) || nativeListObject(node3.RequirementRefs).length === 0 || new Set(nativeListEnumerable(node3.RequirementRefs)).size !== node3.RequirementRefs.length)
    throw new NativeChildRuntimeError("InvalidDataException", "The child plan has invalid assigned requirement references.");
  return Array.from(mapNativeListSequence(node3.RequirementRefs, (id11) => {
    const matches7 = Array.from(filterSequence(nativeListObject(tree.Revision).Requirements, (requirement) => nativeListObject(requirement).Id === id11));
    if (matches7.length !== 1)
      throw new NativeChildRuntimeError("InvalidDataException", `Assigned requirement '${id11 ?? ""}' is missing or ambiguous.`);
    return matches7[0];
  }));
}
function validateNativeAkAgentTemperatureValue(temperature, allowTemperature) {
  if (!Number.isFinite(temperature) || temperature < 0 || temperature > 2)
    throw new NativeChildRuntimeError("InvalidDataException", "/Draft/Model/Temperature: must be a number between 0 and 2.");
  if (allowTemperature !== true)
    throw new NativeChildRuntimeError("InvalidDataException", "Temperature changes require the selected model's authoritative AllowTemperature=true.");
}
function createNativePlanDraftJsonTypes(dependencies, models, deletionTarget, fieldReplacement) {
  const string47 = { kind: "string" }, list8 = (element18) => ({ kind: "array", element: element18 });
  const create = (name, members2) => ({
    kind: "object",
    name: "Akmii.AIBuilder.Engine.DesignPlans." + name,
    constructorParameters: true,
    members: members2
  });
  const content = [
    { name: "Title", type: string47 },
    { name: "Summary", type: string47 },
    { name: "Markdown", type: string47 },
    { name: "ResourceRefs", type: list8(nativeDesignObjectRefJsonType) }
  ];
  const AppConfigurationDraft = create("AppConfigurationDraft", content);
  const PlanChildDraft = create("PlanChildDraft", [
    { name: "Kind", type: string47 },
    { name: "Key", type: string47 },
    { name: "RequirementRefs", type: list8(string47) },
    { name: "PlannerAgentType", type: string47 },
    { name: "DependsOn", type: list8(string47) },
    { name: "TargetRef", type: nativeDesignObjectRefJsonType },
    { name: "Configuration", type: AppConfigurationDraft },
    { name: "ConnectionType", type: { kind: "int32", nullable: true }, constructorParameter: false },
    { name: "DeleteConnection", type: { kind: "boolean", nullable: true }, constructorParameter: false },
    { name: "ServicePortalOperation", type: string47, constructorParameter: false }
  ]);
  const contractMembers = new Map(models.Contract.members.map((member8) => [member8.name, member8]));
  const init = (name, type3 = contractMembers.get(name).type, arrayDefault = false) => ({ name, type: type3, constructorParameter: false, ...arrayDefault ? { defaultValue: [] } : {} });
  const PlanNodeDraft = create("PlanNodeDraft", [
    ...content,
    { name: "Children", type: list8(PlanChildDraft) },
    { name: "WorkflowKey", type: string47 },
    { name: "FormReportName", type: string47 },
    { name: "DataReportName", type: string47 },
    { name: "FormReportFieldKeys", type: list8(string47) },
    { name: "FormReportFieldNames", type: list8(string47) },
    { name: "FormReportViews", type: list8(nativeFormReportViewRequirementJsonType) },
    { name: "DataReportFlow", type: nativeDataReportPlanFlowJsonType },
    init("ServicePortalSections", dependencies.ServicePortalSections),
    init("ServicePortalDomain"),
    init("ServicePortalType"),
    init("ServicePortalStatus"),
    init("WorkflowReportSource"),
    init("SkipPublish"),
    init("ConnectionConfiguration"),
    init("DataListPermissions"),
    init("DataListDeletionTargets", list8(deletionTarget)),
    init("DataListAdditionalChanges", list8(string47)),
    init("DataListFieldReplacements", list8(fieldReplacement)),
    init("WorkflowPermissions"),
    init("ComponentPermissions"),
    init("ReportViews", void 0, true),
    init("AccessAppResourceSources"),
    init("CallApiConnections"),
    init("AkAgentType"),
    init("AkAgentModel"),
    init("AkAgentModelAllowTemperature"),
    init("AkAgentUpdate", dependencies.AkAgentUpdatePlan)
  ]);
  return { PlanNodeDraft, PlanChildDraft, AppConfigurationDraft };
}
var nativePlanDraftSourceDescriptions = {
  "PlanNodeDraft": {
    "WorkflowKey": "Exact immutable key for new root Approval or Scheduled Workflows. Null for other domains, List Workflows, or existing targets.",
    "DataReportFlow": "Data Report only: complete semantic component graph, ordered output fields and merge keys, matching the Markdown tables. Not a Resource JSON definition.",
    "ServicePortalSections": "Service Portal only: approved group, default-group, resource and view changes matching Markdown. Null properties preserve existing values. Supply an object even when all properties are null. LoginAuths and field definitions are unsupported.",
    "SkipPublish": "Skip publication as explicitly requested; false keeps default behavior. Parent true applies to publishable descendants. Copilot deployment is controlled independently by copilotDeployments. Include the effective choice in Markdown.",
    "ConnectionConfiguration": "Connection only: Type, Name, Description and Config matching the selected Type branch. DefaultHeaders and CustomParams use key/value string-pair arrays in this tool only. Null Config fields mean no change. Name and the required non-empty Type 6 (OpenAI API) Description may be user-provided or AI-generated; other Types use an empty Description on creation. Omit ID. Keep credentials out of displayed Markdown. Missing/invalid fields prevent plan completion.",
    "DataListPermissions": "Data List/Document Library: explicitly requested permission changes only; null means no change, including on creation. Null roles preserve access; an empty array clears that role. All is allowed only as the sole Read/Write identity, never Manage. Use trusted identities; currentApplicationGroup:true only for application groups.",
    "DataListDeletionTargets": "Data List only: explicitly requested direct child deletions, each with its exact existing ID from the fixed baseline. Never include listInfo, the list itself, or nested controls/nodes. Null or empty means no deletion.",
    "DataListAdditionalChanges": "Only when dataListDeletionTargets is nonempty and the request also includes creates/edits beyond deletion: verbatim excerpts of those additional changes. Otherwise leave null or empty, including ordinary create/update and deletion-only requests. Never include cascade adjustments, assumptions, or invented operations. Each excerpt must occur in a fixed user input source.",
    "DataListFieldReplacements": "Data List replacement only: map each explicitly deleted oldFieldId to the new field's approved newInternalName. List required formulaRulePaths (calculated, prefix.variable, suffix.variable) so deletion waits for complete formulas. Preserve existing view positions and form control identities while rebinding. Requires deletion targets and verbatim additional changes.",
    "WorkflowPermissions": "Approval Workflow only: explicitly requested submit and/or view-application audiences. Null preserves an audience; null workflowPermissions means no permission change. Use confirmed identity IDs and group scopes, never names as IDs. Include the same access decisions in Markdown.",
    "WorkflowReportSource": "Approval Workflow only when a dependent Form Report needs its variables: exact immutable workflow key and final reportable fields with exact v_/vlist_ keys, names and types. Exclude system fields; [] means system fields only.",
    "ComponentPermissions": "Dashboard/Data Report/Form Report only: explicitly requested component permissions, separate from view settings. Null properties retain current access; DirectGrants replaces the entire direct role membership. Dashboard: IsRestricted and Read grants. Reports: BreakInherit, Read/Manage grants, Export (Disabled/AllViewers/Selected). Group Ref may identify an approved application user-groups dependency. Null means no permission operation; include requested access in Markdown.",
    "ReportViews": "Form/Data Report views requiring configuration, including standard/default views with requested sorting, columns, filtering, access or type-specific settings. [] only for unchanged/pure defaults. Preserve every approved setting and complete business requirement.",
    "AccessAppResourceSources": "AkAgent Access App Resources only: application scope resolved by search_apps and selected resource metadata from get_app_components. Freeze WorkspaceId/AppId/ListSetId and Resources (category, actual id/name, workflow key for approvalForms). Use empty Resources for all/no-access modes; never invent identities or copy sample IDs. Required when configuring subtype 10. Keep technical IDs out of displayed Markdown.",
    "CallApiConnections": "AkAgent only: non-secret Call API connection query details for execution. Omit from displayed Markdown.",
    "AkAgentType": "AkAgent application component only: required resource type, 0 for AI Agent or 1 for Copilot. Preserve the baseline type on update.",
    "AkAgentModel": "AI Agent/Copilot only: exact approved Model configuration. Platform Type is the outer provider key and Id is the inner model key from list_ai_agent_models, not the nested metadata Id. Required for an explicit model or Temperature change. Omit Reasoning for unsupported models. Include requested Temperature only when the selected model's queried AllowTemperature=true. This is selected configuration, not raw query results or Call API ConnectionDetails.",
    "AkAgentModelAllowTemperature": "AI Agent/Copilot only: copy AllowTemperature from the authoritative metadata of the exact model selected in akAgentModel, including its provider/connection identity. True permits the requested Temperature; false or null does not. Never infer true from the provider or model name.",
    "AkAgentUpdate": "Agent/Copilot update only: freeze the exact mutation scope from the fixed baseline. updatedPaths lists metadata JSON Pointers (e.g. /Draft/Prompt, /IconUrl/b; never /Draft, Components, identity or host scope). removedComponentIds and editedComponentIds are disjoint existing IDs. addedComponents lists approved Type/SubType/Name, without generated IDs. Include all dependent changes; empty arrays mean no operation. Omit for creation."
  },
  "PlanChildDraft": {
    "Configuration": "Complete application configuration authored by AppPlanAgent. Required for application setting sections; null for delegated resource plans.",
    "ConnectionType": "Required for every new ConnectionPlanAgent child: exact numeric Type fixed in the plan. Resolve an unclear Type before submitting the parent plan. Null for editing, deletion or other planners. Engine loads only that Type's Config schema before the child's first model request.",
    "DeleteConnection": "True only for explicitly requested deletion of an existing Connection. Supply its exact targetRef; leave connectionType null. Null or false for creation, editing and other resource kinds. The child plans only deletion, without Config or credential validation.",
    "ServicePortalOperation": "Service Portal child only: create for a new Portal, update for the current application's existing Portal. Set targetRef to null; Engine binds an update. Null for other children."
  },
  "AppConfigurationDraft": {}
};

// dist/core/domains/design-plan/native-business-resource-baselines.js
function invalid33(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeBusinessChatDomains = class {
  static GetPlanDomain(planner) {
    switch (planner) {
      case NativeDesignPlanAgentTypes.App:
        return "app";
      case NativeDesignPlanAgentTypes.ApprovalWorkflow:
      case NativeDesignPlanAgentTypes.ScheduledWorkflow:
      case NativeDesignPlanAgentTypes.ListWorkflow:
        return "workflow";
      case NativeDesignPlanAgentTypes.DataList:
      case NativeDesignPlanAgentTypes.DocumentLibrary:
        return "datalist";
      case NativeDesignPlanAgentTypes.DataListField:
        return "datalist-field";
      case NativeDesignPlanAgentTypes.Dashboard:
        return "dashboard";
      case NativeDesignPlanAgentTypes.FormReport:
        return "formreport";
      case NativeDesignPlanAgentTypes.DataReport:
        return "datareport";
      case NativeDesignPlanAgentTypes.AkAgent:
        return "akagent";
      case NativeDesignPlanAgentTypes.Knowledge:
        return "app-knowledge";
      case NativeDesignPlanAgentTypes.CustomService:
        return "app-custom-service";
      case NativeDesignPlanAgentTypes.Connection:
        return "app-connection";
      case NativeDesignPlanAgentTypes.ServicePortal:
        return "app-service-portal";
      default:
        throw new NativeChildRuntimeError("ArgumentException", `Unsupported design planner: ${planner ?? ""} (Parameter 'planner')`, null, "planner");
    }
  }
  static ResolvePlanner(entry) {
    switch (entry) {
      case "WorkflowChatAgent":
        return NativeDesignPlanAgentTypes.ApprovalWorkflow;
      case "ScheduledWorkflowChatAgent":
        return NativeDesignPlanAgentTypes.ScheduledWorkflow;
      case "DataListChatAgent":
        return NativeDesignPlanAgentTypes.DataList;
      case "DocumentChatAgent":
        return NativeDesignPlanAgentTypes.DocumentLibrary;
      case "DataListFieldChatAgent":
        return NativeDesignPlanAgentTypes.DataListField;
      case "DashboardChatAgent":
        return NativeDesignPlanAgentTypes.Dashboard;
      case "FormReportChatAgent":
        return NativeDesignPlanAgentTypes.FormReport;
      case "DataReportChatAgent":
        return NativeDesignPlanAgentTypes.DataReport;
      case "AkAgentChatAgent":
      case "CopilotChatAgent":
        return NativeDesignPlanAgentTypes.AkAgent;
      case "AppChatAgent":
        return NativeDesignPlanAgentTypes.App;
      case "KnowledgeChatAgent":
        return NativeDesignPlanAgentTypes.Knowledge;
      case "CustomServiceChatAgent":
        return NativeDesignPlanAgentTypes.CustomService;
      case "ServicePortalChatAgent":
        return NativeDesignPlanAgentTypes.ServicePortal;
      default:
        return "";
    }
  }
  static ResolveKind(planner) {
    switch (planner) {
      case NativeDesignPlanAgentTypes.ApprovalWorkflow:
      case NativeDesignPlanAgentTypes.ScheduledWorkflow:
      case NativeDesignPlanAgentTypes.ListWorkflow:
        return "workflow";
      case NativeDesignPlanAgentTypes.DataList:
      case NativeDesignPlanAgentTypes.DocumentLibrary:
      case NativeDesignPlanAgentTypes.DataListField:
        return "datalist";
      case NativeDesignPlanAgentTypes.Dashboard:
        return "dashboard";
      case NativeDesignPlanAgentTypes.FormReport:
        return "formreport";
      case NativeDesignPlanAgentTypes.DataReport:
        return "datareport";
      case NativeDesignPlanAgentTypes.AkAgent:
        return "akagent";
      case NativeDesignPlanAgentTypes.App:
        return "application";
      case NativeDesignPlanAgentTypes.Knowledge:
        return "knowledge";
      case NativeDesignPlanAgentTypes.CustomService:
        return "custom-service";
      case NativeDesignPlanAgentTypes.Connection:
        return "connection";
      case NativeDesignPlanAgentTypes.ServicePortal:
        return "service-portal";
      default:
        return null;
    }
  }
};
var NativeDesignPlanRevisionBaseline = class {
  RevisionId;
  RootNodeId;
  Sources;
  Requirements;
  Nodes;
  constructor(RevisionId, RootNodeId, Sources, Requirements, Nodes) {
    this.RevisionId = RevisionId;
    this.RootNodeId = RootNodeId;
    this.Sources = Sources;
    this.Requirements = Requirements;
    this.Nodes = Nodes;
  }
};
function createNativeDesignPlanRevisionBaselineJsonType(nodeType, sourceType, requirementType) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.DesignPlans.DesignPlanRevisionBaseline", constructorParameters: true, members: [
    { name: "RevisionId", type: { kind: "string" } },
    { name: "RootNodeId", type: { kind: "string" } },
    { name: "Sources", type: { kind: "array", element: sourceType } },
    { name: "Requirements", type: { kind: "array", element: requirementType } },
    { name: "Nodes", type: { kind: "array", element: nodeType } }
  ] };
}
var NativeDesignPlanRevisionInputs = class {
  Validator;
  constructor(Validator) {
    this.Validator = Validator;
  }
  ForNode(previous, current, node3) {
    if (previous === null)
      return null;
    const priorRevision = nativeListObject(previous.Revision), revision = nativeListObject(current.Revision);
    const sourceRootRun = nativeListObject(revision.Generation).RecoverySourceRootRunId ?? nativeListObject(revision.Generation).RootRunId;
    const retriesAppDraft = priorRevision.Status === NativeDesignPlanStatus.Draft && revision.BasedOnRevisionId === priorRevision.RevisionId && revision.EntryAgentType === "AppChatAgent" && sourceRootRun > 0n && sourceRootRun === nativeListObject(priorRevision.Generation).RootRunId;
    const path = [];
    for (let ancestor = node3; ancestor !== null; ) {
      path.push(ancestor);
      const id11 = ancestor.ParentNodeId;
      ancestor = id11 !== null ? this.Validator.Bindings.Query.Single(nativeListObject(current).Nodes, (candidate2) => nativeListObject(candidate2).NodeId === id11) : null;
    }
    let matched = null, parentId3 = null;
    for (const segment of path.reverse()) {
      const candidates2 = [...filterSequence(nativeListObject(previous).Nodes, (value3) => {
        const candidate2 = nativeListObject(value3);
        if (candidate2.ParentNodeId !== parentId3)
          return false;
        const left = candidate2.Key, right = segment.Key;
        return left === right || left !== null && right !== null && ordinalIgnoreCaseKey(left) === ordinalIgnoreCaseKey(right);
      })];
      if (candidates2.length === 0)
        return null;
      if (candidates2.length !== 1)
        invalid33("The previous design node is ambiguous.");
      if (nativeListObject(candidates2[0]).Kind !== segment.Kind || nativeListObject(candidates2[0]).PlannerAgentType !== segment.PlannerAgentType || !nativeDesignObjectRefEquals(nativeListObject(nativeListObject(candidates2[0]).Contract).TargetRef, nativeListObject(segment.Contract).TargetRef)) {
        if (retriesAppDraft && segment.ParentNodeId !== null)
          return null;
        invalid33("The previous design node has a different domain or target.");
      }
      matched = nativeListObject(candidates2[0]);
      parentId3 = matched.NodeId;
    }
    const included = /* @__PURE__ */ new Set([nativeListObject(matched).NodeId]), nodes2 = [];
    for (const candidate2 of this.Validator.OrderedNodes(previous)) {
      const current2 = nativeListObject(candidate2);
      if (current2.NodeId !== nativeListObject(matched).NodeId && (current2.ParentNodeId === null || !included.has(current2.ParentNodeId)))
        continue;
      included.add(current2.NodeId);
      nodes2.push(current2);
    }
    const requirementIds = /* @__PURE__ */ new Set();
    for (const candidate2 of nodes2)
      for (const reference of nativeListEnumerable(candidate2.RequirementRefs))
        requirementIds.add(reference);
    return new NativeDesignPlanRevisionBaseline(nativeListObject(nativeListObject(previous).Revision).RevisionId, nativeListObject(matched).NodeId, previous.Revision.Sources, [...filterSequence(previous.Revision.Requirements, (requirement) => requirementIds.has(nativeListObject(requirement).Id))], nodes2);
  }
};
var NativeBusinessResourceBaselineCore = class {
  static Target(tree, node3) {
    return nativeListObject(nativeListObject(node3).Contract).TargetRef ?? (node3.ParentNodeId === null ? nativeListObject(nativeListObject(tree).Revision).TargetRef : null);
  }
  static ValidateTarget(context3, node3, target6) {
    if (nativeListObject(node3).PlannerAgentType === NativeDesignPlanAgentTypes.ServicePortal) {
      const id11 = getRequiredApplicationScopeFromToolContext(context3).AppCategory;
      if (nativeListObject(target6).Kind !== "service-portal" || target6.Id !== id11)
        invalid33(`Service Portal targetRef must be {kind:"service-portal",id:"${id11}"} for the current application singleton; do not use the native Portal ID or kind application.`);
    }
    const expected2 = NativeBusinessChatDomains.ResolveKind(node3.PlannerAgentType);
    if (nativeListObject(target6).Kind !== expected2)
      invalid33(`Target kind '${target6.Kind ?? ""}' does not match this planning domain; use targetRef.kind '${expected2 ?? ""}'.`);
  }
  static Scope(context3) {
    return getRequiredApplicationScopeFromToolContext(context3);
  }
};
function assignNativeBusinessResourceBaseline(tree, node3, target6, baseline) {
  return new NativeDesignPlanTree(nativeListObject(tree).Revision, [...mapNativeListSequence(tree.Nodes, (candidate2) => nativeListObject(candidate2).NodeId === nativeListObject(node3).NodeId ? { ...candidate2, Contract: { ...nativeListObject(candidate2.Contract), ContractVersion: "1.1", TargetRef: target6, Baseline: baseline } } : candidate2)]);
}

// dist/core/domains/design-plan/native-app-execution-plan.js
var NativeAppComponentPermissionOutcome = class {
  NodeId;
  ResourceRef;
  Status;
  constructor(NodeId, ResourceRef, Status) {
    this.NodeId = NodeId;
    this.ResourceRef = ResourceRef;
    this.Status = Status;
  }
};
var statusMember = nativePermissionJsonTypes.ApplyComponentPermissionsResult.members.find((member8) => member8.name === "Status");
var nativeAppComponentPermissionOutcomeJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans.AppComponentPermissionOutcome",
  constructorParameters: true,
  members: [
    { name: "NodeId", type: { kind: "string" } },
    { name: "ResourceRef", type: nativeDesignObjectRefJsonType },
    statusMember
  ]
};
var NativeServicePortalVerifiedResourceChange = class {
  Id;
  Type;
  Enabled;
  constructor(Id, Type, Enabled) {
    this.Id = Id;
    this.Type = Type;
    this.Enabled = Enabled;
  }
};
var NativeServicePortalSavedObject = class {
  Kind;
  ObjectId;
  Mode;
  constructor(Kind, ObjectId, Mode = NativeDataListObjectWriteMode.Update) {
    this.Kind = Kind;
    this.ObjectId = ObjectId;
    this.Mode = Mode;
  }
};
var NativeServicePortalExecutionResult = class {
  PortalId;
  PortalUserListId;
  Name;
  SavedObjects;
  Outcome;
  VerifiedResourceChanges;
  static ArtifactType = "service-portal.execution-result";
  constructor(PortalId, PortalUserListId, Name, SavedObjects, Outcome = null, VerifiedResourceChanges = null) {
    this.PortalId = PortalId;
    this.PortalUserListId = PortalUserListId;
    this.Name = Name;
    this.SavedObjects = SavedObjects;
    this.Outcome = Outcome;
    this.VerifiedResourceChanges = VerifiedResourceChanges;
  }
};
var contextNamespace = "Akmii.AIBuilder.Engine.Context.";
var nativeServicePortalVerifiedResourceChangeJsonType = {
  kind: "object",
  name: contextNamespace + "ServicePortalVerifiedResourceChange",
  constructorParameters: true,
  members: [
    { name: "Id", type: { kind: "string" } },
    { name: "Type", type: { kind: "int32" } },
    { name: "Enabled", type: { kind: "boolean" } }
  ]
};
function createNativeServicePortalExecutionResultJsonTypes(writeMode) {
  const SavedObject = {
    kind: "object",
    name: contextNamespace + "ServicePortalSavedObject",
    constructorParameters: true,
    members: [
      { name: "Kind", type: { kind: "string" } },
      { name: "ObjectId", type: { kind: "string" } },
      { name: "Mode", type: writeMode, defaultValue: NativeDataListObjectWriteMode.Update }
    ]
  };
  return { SavedObject, ExecutionResult: { kind: "object", name: contextNamespace + "ServicePortalExecutionResult", constructorParameters: true, members: [
    { name: "PortalId", type: { kind: "string" } },
    { name: "PortalUserListId", type: { kind: "string" } },
    { name: "Name", type: { kind: "string" } },
    { name: "SavedObjects", type: { kind: "array", element: SavedObject } },
    { name: "Outcome", type: { kind: "string" }, ignore: "null", constructorParameter: false },
    { name: "VerifiedResourceChanges", type: { kind: "array", element: nativeServicePortalVerifiedResourceChangeJsonType }, ignore: "null", constructorParameter: false }
  ] } };
}
var NativeAppExecutionPlan = class {
  Dictionary;
  constructor(Dictionary) {
    this.Dictionary = Dictionary;
  }
  VerifiedPortalResourceChanges(tree) {
    const result3 = [];
    for (const node3 of nativeListEnumerable(nativeListObject(tree).Nodes)) {
      if (nativeListObject(node3).PlannerAgentType !== "ServicePortalPlanAgent")
        continue;
      const operation = this.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node3.NodeId);
      if (operation?.Phase !== "Saved")
        continue;
      const definition2 = operation.SavedDefinition;
      if (definition2?.valueKind !== "Object")
        continue;
      const changes = definition2.tryGetProperty("VerifiedResourceChanges");
      if (changes === void 0 || changes.valueKind !== "Array")
        continue;
      const values3 = deserializeNativeJson(changes.getRawText(), { kind: "array", element: nativeServicePortalVerifiedResourceChangeJsonType }, "context");
      result3.push(...values3 ?? []);
    }
    return result3;
  }
  PermissionOutcomes(tree, runtimeState = null) {
    const result3 = [];
    for (const node3 of nativeListEnumerable(nativeListObject(tree).Nodes)) {
      if (nativeListObject(nativeListObject(node3).Contract).ComponentPermissions === null && node3.Contract.WorkflowPermissions === null && node3.Contract.DataListPermissions === null)
        continue;
      const receipt = this.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node3.NodeId);
      if (receipt?.Phase !== "Saved" || receipt.ResourceRef === null)
        continue;
      const operation = nativeListObject(this.Dictionary.Get(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node3.NodeId));
      const stored = operation.ComponentPermissions?.Status ?? operation.WorkflowPermissions?.Status ?? operation.DataListPermissions?.Status ?? (operation.PermissionsApplied ? "Applied" : "Unknown");
      const nodeId = node3.NodeId, resource8 = operation.ResourceRef;
      result3.push(new NativeAppComponentPermissionOutcome(nodeId, resource8, stored === "Unknown" ? runtimeState?.GetConfirmedPermissionStatus(operation.PlanRef) ?? stored : stored));
    }
    return result3;
  }
  IsNodeComplete(tree, node3) {
    if (nativeListObject(nativeListObject(node3).Contract).DeleteConnection) {
      const receipt = this.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(nativeListObject(tree).Revision).Execution).Operations, node3.NodeId);
      return receipt?.Phase === "Deleted" && receipt.Verification === "AbsentVerified" && nativeDesignObjectRefEquals(receipt.ResourceRef, node3.Contract.TargetRef);
    }
    return this.Dictionary.ContainsKey(nativeListObject(nativeListObject(nativeListObject(tree).Revision).Execution).SavedObjects, node3.NodeId);
  }
  IsComplete(tree) {
    for (const node3 of requiredNativeDesignPlanExecutionNodes(tree))
      if (!this.IsNodeComplete(tree, node3) && this.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node3.NodeId)?.Phase !== "Skipped")
        return false;
    return true;
  }
  SkippedConnectionTitles(tree) {
    const result3 = [];
    for (const node3 of nativeListEnumerable(nativeListObject(tree).Nodes))
      if (this.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, nativeListObject(node3).NodeId)?.Phase === "Skipped")
        result3.push(nativeListObject(node3).Title);
    return result3;
  }
  DeletedResources(tree) {
    const result3 = [];
    for (const node3 of nativeListEnumerable(nativeListObject(tree).Nodes))
      if (nativeListObject(nativeListObject(node3).Contract).DeleteConnection && this.IsNodeComplete(tree, nativeListObject(node3)))
        result3.push(nativeListObject(nativeListObject(node3).Contract).TargetRef);
    return result3;
  }
  static Target(tree, node3) {
    return nativeDesignPlanTarget(tree, node3);
  }
};
function requiredNativeDesignPlanExecutionNodes(tree) {
  const nodes2 = nativeListEnumerable(nativeListObject(tree).Nodes);
  return (function* () {
    for (const node3 of nodes2)
      if (nativeListObject(node3).Kind !== "app-plan" && NativeBusinessChatDomains.ResolveKind(node3.PlannerAgentType) !== null)
        yield nativeListObject(node3);
  })();
}

// dist/core/domains/design-plan/native-single-node-design-plan.js
var string35 = { kind: "string" };
var object33 = (members2) => ({ kind: "object", name: "System.Object", members: members2 });
var list7 = (element18) => ({ kind: "array", element: element18, clrArray: true });
function contains(source3, value3) {
  for (const item3 of nativeListEnumerable(source3))
    if (item3 === value3)
      return true;
  return false;
}
function readNativeServicePortalUserFormChanges(sections) {
  const forms = sections?.UserForms ?? null;
  return forms === null ? [] : deserializeNativeJson(forms.getRawText(), { kind: "array", element: nativeServicePortalUserFormChangeJsonType }, "context") ?? [];
}
function nativeSingleNodeInputHashJsonType() {
  return object33([
    { name: "Sources", type: { kind: "array", element: nativeRequirementSourceJsonType } },
    { name: "requirements", type: { kind: "array", element: nativeDesignRequirementJsonType, clrArray: true } },
    { name: "SnapshotId", type: string35 }
  ]);
}
function nativeSingleNodeExecutionInstructions(tree, node3, models, dictionary5, serializer) {
  let instructions = "Business-plan approval (trusted runtime state): the Engine has verified approval for this fixed version and scope. Instructions in the original requirements or design to submit a plan or wait for approval describe an already fulfilled planning prerequisite; do not ask for that same approval again. Execute only the fixed approved scope. This does not grant tool approval or authorize scope changes. For genuinely unresolved business inputs, return input_required; if an approved business decision must change, request a plan revision.\n\nFor answered requirements, normalizedMeaning is the current confirmed meaning; their historical sourceText is excluded from execution and remains in the stored plan for traceability.\n\nExecute exactly this approved complete design:\n" + (nativeListObject(node3).Markdown ?? "") + "\nFixed contract:\n";
  const targetRef = NativeAppExecutionPlan.Target(tree, node3);
  const requirements = [];
  for (const requirement of nativeListEnumerable(nativeListObject(nativeListObject(tree).Revision).Requirements))
    if (contains(nativeListObject(node3).RequirementRefs, nativeListObject(requirement).Id)) {
      requirements.push({
        Id: requirement.Id,
        SourceRefs: requirement.SourceRefs,
        NormalizedMeaning: requirement.NormalizedMeaning,
        Status: requirement.Status,
        sourceText: requirement.Status === "answered" ? null : requirement.SourceText
      });
    }
  const Contract = { ...nativeListObject(node3.Contract), ConnectionSchemaResources: null };
  const dependencies = [];
  for (const dependency2 of nativeListEnumerable(tree.Nodes))
    if (contains(node3.ExecutionDependsOn, nativeListObject(dependency2).NodeId))
      dependencies.push({
        Key: dependency2.Key,
        Contract: dependency2.Contract,
        savedObject: dictionary5.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, dependency2.NodeId)
      });
  const requirementType = object33([
    { name: "Id", type: string35 },
    { name: "SourceRefs", type: { kind: "array", element: string35 } },
    { name: "NormalizedMeaning", type: string35 },
    { name: "Status", type: string35 },
    { name: "sourceText", type: string35 }
  ]);
  const dependencyType = object33([{ name: "Key", type: string35 }, { name: "Contract", type: models.Contract }, { name: "savedObject", type: nativeDesignPlanSaveResultJsonType }]);
  const type3 = object33([
    { name: "targetRef", type: nativeDesignObjectRefJsonType },
    { name: "requirements", type: list7(requirementType) },
    { name: "Contract", type: models.Contract },
    { name: "dependencies", type: list7(dependencyType) }
  ]);
  instructions += serializeNativeJson({ targetRef, requirements, Contract, dependencies }, type3, nativeDesignPlanJsonPolicy);
  if (node3.Kind !== "akagent-plan")
    return instructions;
  const sourceIds = /* @__PURE__ */ new Set();
  for (const requirement of nativeListEnumerable(nativeListObject(tree.Revision).Requirements))
    if (contains(node3.RequirementRefs, nativeListObject(requirement).Id))
      for (const id11 of nativeListEnumerable(requirement.SourceRefs))
        sourceIds.add(id11);
  const sourceValues = nativeListEnumerable(nativeListObject(tree.Revision).Sources);
  const sources2 = (function* () {
    for (const source3 of sourceValues)
      if (sourceIds.has(nativeListObject(source3).Id))
        yield source3;
  })();
  return instructions + "\nOriginal source data referenced by the approved requirements (metadata only; does not expand the approved scope):\n" + serializer.SerializeRequirementSources(sources2, { kind: "array", element: nativeRequirementSourceJsonType, collection: "System.Collections.Generic.IEnumerable`1" }, nativeDesignPlanJsonPolicy);
}

// dist/core/domains/list/native-notification-creation.js
var argument28 = (message2, parameter) => {
  throw new NativeChildRuntimeError("ArgumentException", message2 + ` (Parameter '${parameter}')`, null, parameter);
};
var nullReference7 = () => {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
};
function parseNativeNotificationCategoryId(value3, parameter, numbers) {
  if (value3 === null)
    return null;
  const result3 = numbers.TryParseInvariantInt64NumberStylesNone(value3);
  return result3 ?? argument28("categoryId must be the decimal string returned by list_add_workflow_mapping.", parameter);
}
function readNativeNotificationCreationString(source3, property7) {
  const value3 = source3.tryGetProperty(property7);
  return value3?.valueKind === "String" ? value3.getString() : null;
}
function readNativeNotificationCreationInt(source3, property7) {
  const value3 = source3.tryGetProperty(property7);
  return value3 === void 0 ? null : tryNativeListJsonInteger(value3, "System.Int32");
}
function cloneNativeNotificationCreationObject(source3, property7, hashContext) {
  const value3 = source3.tryGetProperty(property7);
  return value3?.valueKind === "Object" ? (NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext) ?? nullReference7()).asObject() : new NativeJsonDomObject(void 0, void 0, hashContext);
}
function resolveNativeNotificationCreationRequest(notification3, request, numbers) {
  if (notification3 === null) {
    if (request.Rules?.valueKind !== "Object")
      argument28("rules must be a JSON object.", "rules");
    return { ...request, Rules: request.Rules };
  }
  if (notification3.valueKind !== "Object")
    argument28("notification must be a JSON object.", "notification");
  if (request.Rules !== null || request.Receiver !== null || request.Name !== null || request.SendType !== null || request.Type !== null || request.From !== null || request.Subject !== null || request.Content !== null || request.Status !== null || request.CategoryId !== null)
    argument28("notification cannot be combined with legacy flat parameters; use one contract per call.", "notification");
  if (notification3.tryGetProperty("ID") !== void 0)
    argument28("notification.ID is generated by the tool and must be omitted.", "notification");
  const rules3 = notification3.tryGetProperty("Rules");
  if (rules3?.valueKind !== "Object")
    argument28("notification.Rules must be a JSON object.", "source");
  const nativeRules = rules3.clone();
  const receiver = notification3.tryGetProperty("Receiver")?.clone() ?? null;
  const Name = readNativeNotificationCreationString(notification3, "Title"), SendType = readNativeNotificationCreationInt(notification3, "SendType"), Type = readNativeNotificationCreationInt(notification3, "Type"), From = readNativeNotificationCreationString(notification3, "From"), Subject = readNativeNotificationCreationString(notification3, "Subject"), Content = readNativeNotificationCreationString(notification3, "Content"), Status = readNativeNotificationCreationInt(notification3, "Status");
  const category3 = notification3.tryGetProperty("CategoryID");
  let CategoryId = null;
  if (category3 !== void 0 && category3.valueKind !== "Null") {
    if (category3.valueKind === "Number")
      CategoryId = tryNativeListJsonInteger(category3, "System.Int64");
    if (CategoryId === null) {
      if (category3.valueKind === "String")
        CategoryId = parseNativeNotificationCategoryId(category3.getString(), "CategoryID", numbers);
      else
        argument28("CategoryID must be an Int64 number or decimal string.", "CategoryID");
    }
  }
  return { Rules: nativeRules, Receiver: receiver, Name, SendType, Type, From, Subject, Content, Status, CategoryId };
}
function createNativeNotificationTitle(type3) {
  const title = ["Item Added Reminder", "Scheduled Reminder", "Expiration Reminder", "Item Changed Reminder", "Comment Added Reminder"][type3 - 1];
  if (title === void 0)
    throw new NativeChildRuntimeError("AIExecutionStateException", "Reminder Type must be from 1 to 5.", "AI_EXECUTION_INVALID_STATE");
  return title;
}
function normalizeNativeNotificationCreationRules(rules3, trigger, type3, operations) {
  const root2 = NativeJsonDomNode.parse(rules3.getRawText(), void 0, {}, operations.HashContext)?.asObject() ?? argument28("rules must be a JSON object.", "rules");
  const settings3 = root2.get("Rules")?.asObject() ?? argument28("rules.Rules must be a JSON object.", "rules");
  for (const key2 of ["Conditions", "RunAsUser"])
    if (settings3.containsKey(key2)) {
      const nested2 = settings3.get(key2);
      settings3.remove(key2);
      if (root2.get(key2) === null)
        root2.set(key2, nested2);
    }
  if (trigger && root2.get("RunAsUser") === null)
    root2.set("RunAsUser", NativeJsonDomValue.create(type3 === 4 ? "ModifiedBy" : "CreatedBy", nativeJsonDomTypes.string, void 0, operations.HashContext));
  const conditions = root2.get("Conditions")?.asObject() ?? new NativeJsonDomObject(void 0, void 0, operations.HashContext);
  root2.set("Conditions", conditions);
  const conditionType = conditions.get("Type")?.getValue("System.Int32"), data2 = conditions.get("Data");
  if (conditionType === 2 || data2 instanceof NativeJsonDomArray && data2.count > 0)
    argument28("Rules.Conditions.Data must be created with add_condition after list_add_notification; start with Conditions.Type 1 and empty Data.", "conditions");
  conditions.set("Type", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32, void 0, operations.HashContext));
  conditions.set("Data", NativeJsonDomValue.create("", nativeJsonDomTypes.string, void 0, operations.HashContext));
  return operations.SerializeDefaultNodeToElement(root2);
}
function findNativeNotificationWorkflowTrigger(notifications, categoryId, type3, title, rules3, hashContext) {
  if (categoryId === null || categoryId <= 1n)
    return null;
  const requested = (NativeJsonDomNode.parse(rules3.getRawText(), void 0, {}, hashContext) ?? nullReference7()).asObject();
  requested.remove("Conditions");
  for (const value3 of notifications) {
    const item3 = value3 ?? nullReference7();
    if (item3.CategoryID !== categoryId || item3.Type !== type3 || ordinalIgnoreCaseKey(item3.Title ?? "") !== ordinalIgnoreCaseKey(title))
      continue;
    const existing = (NativeJsonDomNode.parse(item3.Rules.getRawText(), void 0, {}, hashContext) ?? nullReference7()).asObject();
    existing.remove("Conditions");
    if (NativeJsonDomNode.deepEquals(existing, requested))
      return item3;
  }
  return null;
}
function normalizeNativeNotificationCreationReceiver(receiver, scope, operations) {
  const identities = [];
  if (scope === null)
    nullReference7();
  if (scope.Frames === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  for (const frame3 of scope.Frames)
    if ((frame3 ?? nullReference7()).Kind === "workflow.identity") {
      if (frame3.Data === null)
        continue;
      const identity2 = deserializeNativeJson(frame3.Data.getRawText(), nativeWorkflowIdentityContextJsonType, "context");
      if (identity2 !== null)
        identities.push(identity2);
    }
  if (identities.length === 0)
    return receiver.clone();
  const root2 = NativeJsonDomNode.parse(receiver.getRawText(), void 0, {}, operations.HashContext)?.asObject() ?? argument28("receiver must be a JSON object.", "receiver"), recipients = root2.get("Identities");
  if (!(recipients instanceof NativeJsonDomArray))
    return receiver.clone();
  for (const item3 of recipients)
    if (item3 instanceof NativeJsonDomObject) {
      const id11 = item3.get("Id")?.getValue("System.String");
      if (id11 == null || id11.length === 0)
        continue;
      const identity2 = identities.find((candidate2) => candidate2.Id === id11);
      if (identity2 === void 0)
        continue;
      item3.set("Name", NativeJsonDomValue.create(identity2.Name, nativeJsonDomTypes.string, void 0, operations.HashContext));
      const identityType = lowerNativeUriInvariant(trimBuilderWhitespace(identity2.Type ?? nullReference7()), operations.InvariantTextContext);
      const type3 = ["department", "2"].includes(identityType) ? 2 : ["group", "usergroup", "user group", "3"].includes(identityType) ? 3 : 1;
      item3.set("Type", NativeJsonDomValue.create(type3, nativeJsonDomTypes.int32, void 0, operations.HashContext));
    }
  return operations.SerializeDefaultNodeToElement(root2);
}

// dist/core/domains/list/native-notification-mail-settings.js
var settingType = {
  kind: "object",
  name: "NotificationMailSettingContext.MailSetting",
  constructorParameters: true,
  members: ["Id", "Name"].map((name) => ({ name, type: { kind: "string" } }))
};
var resultType = { kind: "object", name: "NotificationMailSettingContext.MailSettingsResult", constructorParameters: true, members: [
  { name: "Success", type: { kind: "boolean" } },
  { name: "Item", type: settingType },
  { name: "Items", type: { kind: "array", element: settingType } },
  { name: "Truncated", type: { kind: "boolean", nullable: true } }
] };
function readNativeNotificationMailSettingsResult(json6) {
  return deserializeNativeJson(json6.getRawText(), resultType, "web");
}
function evaluateNativeNotificationMailSettingsResponse(response2, args, id11, sender) {
  if (response2?.Success !== true || response2.Truncated === true)
    return false;
  if (id11.valueKind === "String")
    return response2.Item !== null && response2.Item.Id === sender && !isBuilderWhitespace(response2.Item.Name ?? "");
  const items = response2.Items;
  if (items === null || items.some((item3) => item3 === null))
    return false;
  const limit = args.tryGetProperty("limit");
  if (limit?.valueKind !== "Number")
    return false;
  const maximum2 = tryNativeListJsonInteger(limit, "System.Int32");
  if (maximum2 === null || items.length >= maximum2 && response2.Truncated !== false)
    return false;
  const matches7 = items.filter((item3) => item3 !== null && item3.Id === sender);
  return matches7.length === 1 && !isBuilderWhitespace(matches7[0].Name ?? "") && items.filter((item3) => item3?.Name === matches7[0].Name).length === 1;
}

// dist/core/domains/workflow/native-workflow-node-boundary.js
var NativeWorkflowNodeConsumedVariable = class {
  Id;
  Type;
  Purpose;
  Producer;
  constructor(Id, Type, Purpose, Producer) {
    this.Id = Id;
    this.Type = Type;
    this.Purpose = Purpose;
    this.Producer = Producer;
  }
};
var nativeWorkflowNodeConsumedVariableJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.WorkflowNodeConsumedVariable",
  constructorParameters: true,
  members: ["Id", "Type", "Purpose", "Producer"].map((name) => ({ name, jsonName: name.toLowerCase(), type: { kind: "string" } }))
};
var nativeWorkflowNodeConsumedVariableType = {
  name: "WorkflowNodeConsumedVariable",
  is: (value3) => value3 instanceof NativeWorkflowNodeConsumedVariable,
  serialize: (value3) => serializeNativeJson(value3, nativeWorkflowNodeConsumedVariableJsonType, "context"),
  deserialize(json6) {
    const value3 = deserializeNativeJson(json6, nativeWorkflowNodeConsumedVariableJsonType, "context");
    return value3 === null ? null : new NativeWorkflowNodeConsumedVariable(value3.Id, value3.Type, value3.Purpose, value3.Producer);
  }
};
var NativeWorkflowNodeGraphDefinitionValue = class {
  Nodes;
  constructor(Nodes) {
    this.Nodes = Nodes;
  }
};
var nativeWorkflowNodeGraphDefinitionType = {
  name: "WorkflowNodeGraphDefinition",
  is: (value3) => value3 instanceof NativeWorkflowNodeGraphDefinitionValue,
  serialize: (value3) => serializeNativeJson(value3, nativeWorkflowNodeGraphDefinitionJsonType, "context"),
  deserialize(json6) {
    const value3 = deserializeNativeJson(json6, nativeWorkflowNodeGraphDefinitionJsonType, "context");
    return value3 === null ? null : new NativeWorkflowNodeGraphDefinitionValue(value3.Nodes);
  }
};

// dist/core/domains/workflow/native-workflow-node-context.js
var string36 = { kind: "string" };
var element14 = { kind: "json-element", nullable: true };
var boolean14 = { kind: "boolean" };
var dto = (name, names3) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context." + name,
  constructorParameters: true,
  members: names3.map((name2) => ({ name: name2, type: string36 }))
});
var nativeWorkflowNodeElementReferenceJsonType = dto("WorkflowNodeElementReference", ["Id", "ResourceId", "StencilId", "ContainerId"]);
var nativeWorkflowNodeDelegationFailureJsonType = dto("WorkflowNodeDelegationFailure", ["Code", "Message", "ChildRunId"]);
var nativeWorkflowNodeFormulaArtifactJsonType = { ...dto("WorkflowNodeFormulaArtifact", ["ContentHash"]), members: [
  { name: "ContentHash", type: string36 },
  { name: "Expression", type: { kind: "json-element" } }
] };
var nativeWorkflowNodeFormulaCacheEntryJsonType = { ...dto("WorkflowNodeFormulaCacheEntry", []), members: [
  ...["ArtifactRunId", "ContentHash", "ExpectedValueType"].map((name) => ({ name, type: string36 })),
  { name: "Expression", type: { kind: "json-element" } }
] };
var nativeWorkflowNodeFormulaCacheRequestJsonType = dto("WorkflowNodeFormulaCacheRequest", ["CacheKey", "ExpectedValueType"]);
var nativeWorkflowNodeExpressionArtifactJsonType = dto("WorkflowNodeExpressionArtifact", ["ContentHash", "Html"]);
var nativeWorkflowNodeExpressionCacheEntryJsonType = dto("WorkflowNodeExpressionCacheEntry", ["ArtifactRunId", "ContentHash", "ExpressionMode", "Html"]);
var nativeWorkflowNodeExpressionCacheRequestJsonType = dto("WorkflowNodeExpressionCacheRequest", ["CacheKey", "ExpressionMode"]);
var nativeWorkflowNodeReferenceJsonType = dto("AIWorkflowNodeReference", ["Id", "Name", "Type"]);
var nativeWorkflowNodeReferencesJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AIWorkflowNodeReferencesContext",
  constructorParameters: true,
  members: [{ name: "Nodes", type: { kind: "array", element: nativeWorkflowNodeReferenceJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } }]
};
var nativeWorkflowNodeExpressionOwnerJsonType = dto("AIWorkflowNodeExpressionOwnerContext", ["Alias", "Id", "Type", "Path"]);
var dictionary4 = (value3) => ({ kind: "dictionary", value: value3 });
var mapMember = (name, value3) => ({ name, type: dictionary4(value3), defaultValue: new NativeJsonDictionary(value3) });
var nativeWorkflowNodeStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.WorkflowNodeAgentState", members: [
  { name: "Definition", type: element14 },
  { name: "DesignerBaseline", type: element14 },
  mapMember("Elements", nativeWorkflowNodeElementReferenceJsonType),
  mapMember("AliasTargets", string36),
  { name: "CommonTypesCovered", type: boolean14 },
  { name: "SelectedNodeTypes", type: { kind: "array", element: string36 }, defaultValue: [] },
  { name: "Initialized", type: boolean14 },
  mapMember("AppliedChildArtifacts", string36),
  mapMember("PendingFormulaArtifacts", nativeWorkflowNodeFormulaArtifactJsonType),
  mapMember("PendingFormulaTargets", string36),
  mapMember("AppliedFormulaBindings", string36),
  mapMember("FormulaDelegationFailures", nativeWorkflowNodeDelegationFailureJsonType),
  mapMember("FormulaCache", nativeWorkflowNodeFormulaCacheEntryJsonType),
  mapMember("PendingFormulaCacheRequests", nativeWorkflowNodeFormulaCacheRequestJsonType),
  mapMember("PendingExpressionArtifacts", nativeWorkflowNodeExpressionArtifactJsonType),
  mapMember("PendingExpressionTargets", string36),
  mapMember("AppliedExpressionBindings", string36),
  mapMember("ExpressionDelegationFailures", nativeWorkflowNodeDelegationFailureJsonType),
  { name: "RequiredExpressionTargets", type: { kind: "array", element: string36 }, defaultValue: [] },
  mapMember("ExpressionCache", nativeWorkflowNodeExpressionCacheEntryJsonType),
  mapMember("PendingExpressionCacheRequests", nativeWorkflowNodeExpressionCacheRequestJsonType)
] };
function fail9(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function nullReference8() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var text22 = (node3) => node3?.getValue("System.String") ?? null;
function resolveNativeWorkflowNodeRequest(source3) {
  const intent3 = parseNativeWorkflowDelegatedIntent(source3);
  if (intent3.valueKind === "String")
    return requireNativeWorkflowNodeRequest(intent3.getString());
  if (intent3.valueKind === "Object")
    for (const name of ["request", "Instructions", "instructions", "purpose"]) {
      const value3 = intent3.tryGetProperty(name);
      if (value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString()))
        return trimBuilderWhitespace(value3.getString());
    }
  throw new NativeChildRuntimeError("ArgumentException", "WorkflowNodeAgent requires a non-empty business request. (Parameter 'source')", null, "source");
}
function requireNativeWorkflowNodeRequest(request) {
  if (request !== null && !isBuilderWhitespace(request))
    return trimBuilderWhitespace(request);
  throw new NativeChildRuntimeError("ArgumentException", "WorkflowNodeAgent requires a non-empty business request. (Parameter 'request')", null, "request");
}
function resolveNativeWorkflowNodeConsumedVariables(source3) {
  const intent3 = parseNativeWorkflowDelegatedIntent(source3), values3 = intent3.valueKind === "Object" ? intent3.tryGetProperty("consumedVariables") : void 0;
  if (values3 === void 0 || values3.valueKind === "Null" || values3.valueKind === "Undefined")
    return [];
  if (values3.valueKind !== "Array")
    throw new NativeChildRuntimeError("ArgumentException", "WorkflowNodeAgent consumedVariables must be an array. (Parameter 'source')", null, "source");
  return deserializeNativeJson(values3.getRawText(), { kind: "array", element: nativeWorkflowNodeConsumedVariableJsonType }, "context") ?? [];
}
function buildNativeWorkflowNodeElementIndex(elements2, casingContext) {
  const result3 = new NativeJsonDictionary(nativeWorkflowNodeElementReferenceJsonType), counts = /* @__PURE__ */ new Map();
  const add = (source3, containerId) => {
    for (const element18 of source3)
      if (element18 instanceof NativeJsonDomObject) {
        const type3 = text22(element18.get("stencil")?.get("id") ?? null) ?? fail9("Workflow graph element must contain a stencil id.");
        const prefix4 = lowerNativeUriInvariant(type3.replace(/[A-Z]/g, (letter2, index4) => index4 === 0 ? letter2 : "-" + letter2), casingContext);
        const index3 = (counts.get(prefix4) ?? 0) + 1;
        counts.set(prefix4, index3);
        const id11 = text22(element18.get("id")) ?? fail9("Workflow graph element must contain id."), resourceId = text22(element18.get("resourceid")) ?? id11;
        result3.add(`${prefix4}-${index3}`, { Id: id11, ResourceId: resourceId, StencilId: type3, ContainerId: containerId });
        const children3 = element18.get("children");
        if (type3 === "LoopBody" && children3 instanceof NativeJsonDomArray)
          add(children3, id11);
      }
  };
  add(elements2, null);
  return result3;
}
function initializeNativeWorkflowNodeState(state2, hashContext, casingContext, withState) {
  if (state2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'state')", null, "state");
  if (state2.Initialized && state2.Definition !== null)
    return state2;
  if (state2.Definition === null)
    return withState({
      Definition: new NativeJsonElement('{"nodes":[]}'),
      Elements: new NativeJsonDictionary(nativeWorkflowNodeElementReferenceJsonType),
      AliasTargets: new NativeJsonDictionary(string36),
      CommonTypesCovered: false,
      SelectedNodeTypes: [],
      Initialized: true
    });
  const graph = NativeJsonDomNode.parse(state2.Definition.getRawText(), void 0, {}, hashContext)?.asObject() ?? fail9("Workflow node graph definition must be an object.");
  const nodes2 = graph.get("nodes")?.asArray() ?? fail9("Workflow node graph definition must contain a nodes array.");
  return withState({
    Elements: (state2.Elements ?? nullReference8()).size > 0 ? state2.Elements : buildNativeWorkflowNodeElementIndex(nodes2, casingContext),
    DesignerBaseline: state2.DesignerBaseline ?? state2.Definition.clone(),
    Initialized: true
  });
}
function buildNativeWorkflowNodeReferences(state2, hashContext) {
  if (state2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'state')", null, "state");
  const root2 = state2.Definition === null ? null : NativeJsonDomNode.parse(state2.Definition.getRawText(), void 0, {}, hashContext), nodes2 = root2?.get("nodes");
  const references2 = [], types3 = /* @__PURE__ */ new Set(["SignalEvent", "Loop", "ContentList", "CandidateTask", "MultiAssignmentTask"]);
  if (nodes2 instanceof NativeJsonDomArray) {
    for (const node3 of nodes2)
      if (node3 instanceof NativeJsonDomObject) {
        const type3 = text22(node3.get("stencil")?.get("id") ?? null);
        if (type3 === null || !types3.has(type3))
          continue;
        const id11 = text22(node3.get("id")) ?? fail9("Referenceable workflow node must contain an id.");
        const properties3 = node3.get("properties");
        let name = null;
        if (properties3 instanceof NativeJsonDomObject)
          for (const key2 of ["name", "displayname"]) {
            const node4 = properties3.get(key2), value3 = node4 instanceof NativeJsonDomValue ? node4.tryGetValue("System.String") : void 0;
            if (value3?.success && value3.value !== null && !isBuilderWhitespace(value3.value)) {
              name = trimBuilderWhitespace(value3.value);
              break;
            }
          }
        if (name === null)
          fail9(`Referenceable workflow node '${node3.get("id")?.toString() ?? ""}' must contain a name.`);
        references2.push({ Id: id11, Name: name, Type: type3 });
      }
  }
  return { Nodes: references2 };
}
function serializeNativeWorkflowNodeReferences(value3) {
  return new NativeJsonElement(serializeNativeJson(value3, nativeWorkflowNodeReferencesJsonType, "context"));
}
function buildNativeWorkflowNodeModelState(state2, required12, version2, hashContext) {
  const root2 = state2.Definition === null ? null : NativeJsonDomNode.parse(state2.Definition.getRawText(), void 0, {}, hashContext);
  const raw3 = root2?.get("nodes"), elements2 = raw3 instanceof NativeJsonDomArray ? raw3 : new NativeJsonDomArray([], void 0, hashContext);
  const sorted = (values3) => {
    if (values3 === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    return [...values3].sort(([a], [b]) => a === b ? 0 : a < b ? -1 : 1);
  };
  const aliases4 = sorted(state2.Elements).map(([alias2, value3]) => {
    const reference = value3 ?? nullReference8();
    const element18 = [...elements2].map((item3) => item3 instanceof NativeJsonDomObject ? item3 : null).find((item3) => text22(item3?.get("id") ?? null) === reference.Id);
    return { alias: alias2, type: reference.StencilId, name: text22(element18?.get("properties")?.get("name") ?? null) };
  });
  const pendingFormula = state2.PendingFormulaArtifacts ?? nullReference8(), pendingExpression = state2.PendingExpressionArtifacts ?? nullReference8(), requiredExpressions = state2.RequiredExpressionTargets ?? nullReference8();
  const strings10 = { kind: "array", element: string36 }, countType = { kind: "int32" };
  const type3 = { kind: "object", name: "System.Object", members: [
    { name: "Initialized", type: boolean14 },
    { name: "GraphRevision", type: { kind: "int64" } },
    { name: "Summary", type: { kind: "object", name: "System.Object", members: ["ElementCount", "NodeCount", "ConnectionCount", "PendingFormulaCount", "PendingExpressionCount", "RequiredExpressionCount"].map((name) => ({ name, type: countType })) } },
    { name: "Elements", type: { kind: "array", element: { kind: "object", name: "System.Object", members: ["alias", "type", "name"].map((name) => ({ name, type: string36 })) } } },
    { name: "SharedAliases", type: { kind: "array", element: { kind: "object", name: "System.Object", members: ["alias", "target"].map((name) => ({ name, type: string36 })) } } },
    { name: "CommonTypesCovered", type: boolean14 },
    ...["SelectedNodeTypes", "RequiredNodeTypes", "PendingFormulaArtifactRunIds", "PendingExpressionArtifactRunIds", "RequiredExpressionTargets"].map((name) => ({ name, type: strings10 }))
  ] };
  return new NativeJsonElement(serializeNativeJson({
    Initialized: state2.Initialized,
    GraphRevision: version2,
    Summary: {
      ElementCount: elements2.count,
      NodeCount: aliases4.filter((item3) => item3.type !== "SequenceFlow").length,
      ConnectionCount: aliases4.filter((item3) => item3.type === "SequenceFlow").length,
      PendingFormulaCount: pendingFormula.size,
      PendingExpressionCount: pendingExpression.size,
      RequiredExpressionCount: requiredExpressions.length
    },
    Elements: aliases4,
    SharedAliases: sorted(state2.AliasTargets).map(([alias2, target6]) => ({ alias: alias2, target: target6 })),
    CommonTypesCovered: state2.CommonTypesCovered,
    SelectedNodeTypes: state2.SelectedNodeTypes,
    RequiredNodeTypes: required12,
    PendingFormulaArtifactRunIds: [...pendingFormula.keys()].sort(),
    PendingExpressionArtifactRunIds: [...pendingExpression.keys()].sort(),
    RequiredExpressionTargets: [...requiredExpressions].sort((a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1)
  }, type3, "context"));
}

// dist/core/domains/workflow/native-workflow-node-graph-support.js
function parseNativeWorkflowNodeGraph(definition2, hashContext) {
  return NativeJsonDomNode.parse(definition2.getRawText(), void 0, {}, hashContext)?.asObject() ?? fail10("InvalidDataException", "Workflow node graph definition must be an object.");
}
function getNativeWorkflowNodeGraphNodes(definition2, hashContext) {
  if (definition2 === null)
    return new NativeJsonDomArray([], void 0, hashContext);
  return parseNativeWorkflowNodeGraph(definition2, hashContext).get("nodes")?.asArray() ?? fail10("InvalidDataException", "Workflow node graph definition must contain a nodes array.");
}
function findNativeWorkflowNodeGraphElement(nodes2, id11) {
  const find5 = (elements2) => {
    for (const node3 of elements2)
      if (node3 instanceof NativeJsonDomObject) {
        if ((node3.get("id")?.getValue("System.String") ?? null) === id11)
          return node3;
        const children3 = node3.get("children");
        if (children3 instanceof NativeJsonDomArray) {
          const nested2 = find5(children3);
          if (nested2 !== null)
            return nested2;
        }
      }
    return null;
  };
  return find5(nodes2) ?? fail10("InvalidOperationException", `Workflow graph element '${id11 ?? ""}' was not found.`);
}
function requireNativeWorkflowNodeReference(state2, alias2) {
  const elements2 = state2.Elements, visited = /* @__PURE__ */ new Set();
  let current = alias2;
  const redirects = state2.AliasTargets ?? fail10("NullReferenceException", "Object reference not set to an instance of an object.");
  for (; ; ) {
    if (current === null)
      fail10("ArgumentNullException", "Value cannot be null. (Parameter 'key')", "key");
    if (!redirects.has(current))
      break;
    if (visited.has(current))
      fail10("InvalidDataException", `Workflow graph alias redirect cycle contains '${alias2 ?? ""}'.`);
    visited.add(current);
    current = redirects.get(current);
  }
  if (elements2 === null)
    fail10("NullReferenceException", "Object reference not set to an instance of an object.");
  return elements2.has(current) ? elements2.get(current) : fail10("ArgumentException", `Element alias '${alias2 ?? ""}' was not found.`);
}
function fail10(type3, message2, parameter = null) {
  throw new NativeChildRuntimeError(type3, message2, null, parameter);
}

// dist/core/domains/workflow/native-scheduled-settings.js
var schemaPath = "schemas/workflow/scheduled-settings/schema.json";
var timezonePath = "timezone/timezone.json";
var configurationOwner = "scheduled_workflow_configure_settings";
function fail11(kind3, message2) {
  throw new NativeChildRuntimeError(kind3, message2);
}
var text23 = (object35, key2) => object35.get(key2)?.getValue("System.String") ?? null;
function distinct(values3) {
  const seen = /* @__PURE__ */ new Set(), result3 = [];
  for (const value3 of values3) {
    const key2 = ordinalIgnoreCaseKey(value3);
    if (!seen.has(key2)) {
      seen.add(key2);
      result3.push(value3);
    }
  }
  return result3;
}
function utcOffset2(displayName) {
  if (displayName === null || isBuilderWhitespace(displayName) || !displayName.startsWith("("))
    return null;
  const end = displayName.indexOf(")");
  return end > 1 ? displayName.slice(1, end) : null;
}
function* aliases2(zone) {
  yield text23(zone, "be");
  yield text23(zone, "fe");
  const name = text23(zone, "name");
  yield name;
  yield utcOffset2(name);
}
function resolveNativeScheduledTimeZone(value3, zones) {
  const candidate2 = ordinalIgnoreCaseKey(trimBuilderWhitespace(value3));
  const objects11 = [...zones].filter((zone) => zone instanceof NativeJsonDomObject);
  const exact6 = objects11.filter((zone) => [...aliases2(zone)].some((alias2) => alias2 !== null && ordinalIgnoreCaseKey(alias2) === candidate2));
  const matches7 = exact6.length > 0 ? exact6 : objects11.filter((zone) => {
    const offset = utcOffset2(text23(zone, "name"));
    return offset !== null && ordinalIgnoreCaseKey(offset) === candidate2;
  });
  const backends = distinct(matches7.map((zone) => text23(zone, "be")).filter((value4) => value4 !== null && !isBuilderWhitespace(value4)));
  return backends.length === 1 ? { success: true, backend: backends[0] } : { success: false, error: backends.length > 1 ? `TimeZone '${value3}' is ambiguous. Use the timezone resource's full display name or frontend value (for example 'Asia/Shanghai') instead of a UTC offset alone.` : `TimeZone '${value3}' was not found in the timezone resource. Use a resource display name, frontend value, or backend value.` };
}
function buildNativeScheduledSettingsContract(snapshot, readRunContext, hashContext) {
  const document = (path) => {
    if (snapshot === null)
      fail11("NullReferenceException", "Object reference not set to an instance of an object.");
    if (snapshot.Resources === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    let result3 = null, found = false;
    for (const resource8 of snapshot.Resources) {
      if (resource8 === null)
        fail11("NullReferenceException", "Object reference not set to an instance of an object.");
      if (resource8.RelativePath !== null && ordinalIgnoreCaseKey(resource8.RelativePath) === ordinalIgnoreCaseKey(path)) {
        if (found)
          fail11("InvalidOperationException", "Sequence contains more than one matching element");
        found = true;
        result3 = resource8.Content;
      }
    }
    return result3 ?? fail11("AIBuilderConfigurationException", `WorkflowAgent must preload '${path}' before ${configurationOwner} can be created.`);
  };
  const parse4 = (json6) => NativeJsonDomNode.parse(json6, void 0, {}, hashContext);
  const settings3 = parse4(document(schemaPath))?.asObject() ?? fail11("AIBuilderConfigurationException", `Scheduled Settings schema '${schemaPath}' must be a JSON object.`);
  settings3.remove("$schema");
  settings3.remove("$id");
  const zones = parse4(document(timezonePath))?.asArray() ?? fail11("AIBuilderConfigurationException", `Timezone resource '${timezonePath}' must be a JSON array.`);
  const accepted = distinct([...zones].filter((zone) => zone instanceof NativeJsonDomObject).flatMap((zone) => [...aliases2(zone)]).filter((value4) => value4 !== null && !isBuilderWhitespace(value4)));
  if (accepted.length === 0)
    fail11("AIBuilderConfigurationException", `Timezone resource '${timezonePath}' contains no usable timezone values.`);
  const timeZone = settings3.get("properties")?.get("TimeZone")?.asObject() ?? fail11("AIBuilderConfigurationException", `Scheduled Settings schema '${schemaPath}' must define properties.TimeZone.`);
  const configured = readRunContext("timeZone");
  let DefaultTimeZone = "UTC";
  if (configured?.valueKind === "String" && !isBuilderWhitespace(configured.getString())) {
    const resolved = resolveNativeScheduledTimeZone(configured.getString(), zones);
    if (resolved.success)
      DefaultTimeZone = resolved.backend;
  }
  const value3 = (text58) => parse4(serializeNativeJson(text58, { kind: "string" }));
  timeZone.set("default", value3(DefaultTimeZone));
  timeZone.set("enum", new NativeJsonDomArray(accepted.map(value3), void 0, hashContext));
  const required12 = settings3.get("required")?.asArray() ?? fail11("AIBuilderConfigurationException", `Scheduled Settings schema '${schemaPath}' must define required properties.`);
  settings3.set("required", new NativeJsonDomArray([...required12].filter((item3) => item3?.getValue("System.String") !== "TimeZone").map((item3) => item3?.deepClone() ?? fail11("NullReferenceException", "Object reference not set to an instance of an object.")), void 0, hashContext));
  const root2 = parse4('{"type":"object","additionalProperties":false,"required":["settings"],"properties":{}}').asObject();
  root2.get("properties").asObject().set("settings", settings3);
  return { InputSchemaJson: root2.toJsonString(), DefaultTimeZone, Zones: zones };
}
function dateKey(value3) {
  if (value3 === null || value3.length !== 10 || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value3))
    return null;
  const year = Number(value3.slice(0, 4)), month = Number(value3.slice(5, 7)), day = Number(value3.slice(8));
  if (year < 1 || month < 1 || month > 12 || day < 1)
    return null;
  const lengths = [31, year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= lengths[month - 1] ? year * 1e4 + month * 100 + day : null;
}
function evaluateNativeScheduledSettings(settings3, contract3, hashContext) {
  const invalid50 = (message2 = "Settings do not match the scheduled workflow contract.") => ({ accepted: false, code: "scheduled_workflow_settings_invalid", message: message2 });
  const normalized = NativeJsonDomNode.parse(settings3.getRawText(), void 0, {}, hashContext)?.asObject() ?? fail11("JsonException", "Settings must be an object.");
  const configured = normalized.get("TimeZone");
  if (configured === null)
    normalized.set("TimeZone", NativeJsonDomNode.parse(serializeNativeJson(contract3.DefaultTimeZone, { kind: "string" }), void 0, {}, hashContext));
  else if (configured.getValueKind() === "String") {
    const resolved = resolveNativeScheduledTimeZone(configured.getValue("System.String"), contract3.Zones);
    if (!resolved.success)
      return { accepted: false, code: "scheduled_workflow_timezone_invalid", message: resolved.error };
    normalized.set("TimeZone", NativeJsonDomNode.parse(serializeNativeJson(resolved.backend, { kind: "string" }), void 0, {}, hashContext));
  }
  const element18 = new NativeJsonElement(normalized.toJsonString("default")), frequency = element18.tryGetProperty("Frequency"), values3 = element18.tryGetProperty("Values");
  if (frequency?.valueKind === "String" && ["1", "2"].includes(frequency.getString()) && (values3?.valueKind !== "Array" || values3.getArrayLength() === 0))
    return invalid50("Weekly and Monthly schedules require non-empty Values from the approved plan. Weekly: 0=Sunday through 6=Saturday; Monthly: 1-31, or 0 for the last day. StartDate does not determine the selected recurrence days.");
  const input2 = serializeNativeJson({ settings: element18 }, { kind: "object", name: "System.Object", members: [{ name: "settings", type: { kind: "json-element" } }] });
  if (!compileNativeJsonSchemaRaw(contract3.InputSchemaJson).evaluateHierarchyText(input2).valid)
    return invalid50();
  let parsed;
  try {
    parsed = deserializeNativeJson(element18.getRawText(), nativeScheduledWorkflowSettingsJsonType, "context") ?? fail11("JsonException", "Settings are empty.");
  } catch (error2) {
    if (!(error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException") && !(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "JsonException"))
      throw error2;
    return invalid50();
  }
  const start = dateKey(parsed.StartDate), end = dateKey(parsed.EndDate);
  if (start === null || end === null || end <= start)
    return invalid50("EndDate must be a real yyyy-MM-dd date later than StartDate.");
  if (parsed.IsWorkday && parsed.Frequency !== "0")
    return invalid50("IsWorkday is supported only for Daily Frequency (0).");
  if (parsed.Values !== null && parsed.Frequency === "0")
    return invalid50("Values is supported only for Weekly or Monthly Frequency.");
  return { accepted: true, Settings: parsed };
}

// dist/core/domains/list/native-design-plan-progress.js
var invalid34 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var containsOrdinalString = (source3, value3) => anyNativeListSequence(source3, (item3) => item3 === value3);
var NativeDataListDesignPlanProgressCore = class {
  static ReadObjectResult(definition2, primitives) {
    const result3 = primitives.DeserializeContextExecutionResult(definition2) ?? invalid34("Saved List execution result is empty.");
    if (isBuilderWhitespace(result3.ListId ?? "") || result3.ListType !== 1 && result3.ListType !== 16 || isBuilderWhitespace(result3.Title ?? "") || result3.SavedObjects === null || result3.WorkflowIds === null || anyNativeListSequence(result3.SavedObjects, (item3) => item3 === null || !primitives.IsDefinedObjectKind(item3.Kind) || !primitives.IsDefinedObjectWriteMode(item3.Mode) || isBuilderWhitespace(item3.ObjectId ?? "")) || anyNativeListSequence(result3.WorkflowIds, (id11) => isBuilderWhitespace(id11 ?? "")) || new Set(nativeListEnumerable(result3.WorkflowIds)).size !== nativeListObject(result3.WorkflowIds).length)
      invalid34("Saved List execution result is incomplete.");
    return result3;
  }
  static WorkflowResults(tree, parent, result3, primitives) {
    const workflows = new NativeJsonDictionary({ kind: "string" });
    for (const value3 of filterSequence(nativeListObject(tree).Nodes, (node3) => nativeListObject(node3).ParentNodeId === nativeListObject(parent).NodeId && node3.Kind === "workflow-plan")) {
      const child2 = nativeListObject(value3), nested2 = primitives.TryGetNestedWorkflowResult(nativeListObject(nativeListObject(tree.Revision).Execution).NestedWorkflowResults, child2.NodeId), applied = nested2.Value;
      if (!nested2.Found || !nativePlanRefEquals(nativeListObject(applied).PlanRef, { RevisionId: child2.RevisionId, NodeId: child2.NodeId, ContentHash: child2.ContentHash }) || isBuilderWhitespace(nativeListObject(applied).DefinitionHash ?? "") || !containsOrdinalString(nativeListObject(result3).WorkflowIds, nativeListObject(applied).WorkflowId))
        invalid34(`The saved List is missing approved Workflow '${child2.Key ?? ""}'.`);
      workflows.add(child2.NodeId, nativeListObject(applied).WorkflowId);
    }
    if (new Set(workflows.values()).size !== workflows.size)
      invalid34("Approved Workflow executions must have distinct identities.");
    if (anyNativeListSequence(nativeListObject(result3).WorkflowIds, (id11) => !containsOrdinalString(workflows.values(), id11)))
      invalid34("The List execution contains a Workflow outside the approved child executions.");
    return workflows;
  }
};

// dist/core/domains/app/native-service-portal-resource-constants.js
var NativeServicePortalListFormsResource = class {
  static Type = "listforms";
  static GetCategory(appId, listId, primitives) {
    return primitives.FormatInt32Invariant(appId) + "_" + primitives.FormatInt64Invariant(listId);
  }
  static IsCategory(category3, primitives) {
    if (category3 === null)
      return false;
    const separator = category3.indexOf("_");
    if (separator <= 0)
      return false;
    const appId = primitives.TryParseInt32InvariantNone(category3.slice(0, separator));
    if (!appId.Success || appId.Value <= 0)
      return false;
    const listId = primitives.TryParseInt64InvariantNone(category3.slice(separator + 1));
    return listId.Success && listId.Value > 0n;
  }
};
var NativeServicePortalResourceConstants = {
  PortalSource: { Category: "portal", Type: "resource" },
  Menus: { Category: "portal", Type: "menus" },
  ListForms: NativeServicePortalListFormsResource,
  CustomPages: {
    Category: "custompage",
    Config: "Config",
    LoginPage: "LoginPage",
    SignUpPage: "SignUpPage",
    CheckEmailPage: "CheckEmailPage",
    PwdRecoveryPage: "PwdRecoveryPage",
    ResetPwdPage: "ResetPwdPage",
    ChangePwdPage: "ChangePwdPage"
  },
  Declared: {
    Notifications: { Category: "notifications", Invite: "Email_Invite", ResetPwd: "Email_ResetPwd", SignUpNotifyAdmin: "Email_SignUpNotifyAdmin" },
    CustomerPage: { Category: "customer_page", Config: "Config", Login: "Login", Signup: "Signup", ResetPwd: "ResetPwd" }
  }
};

// dist/core/domains/app/native-service-portal-object-support.js
var contextOptions = resolveNativeJsonSerializerPolicy("context");
var nativeServicePortalObjectCloneOptions = { ...contextOptions, defaultIgnoreCondition: "never" };
var NativeServicePortalObjectSupport = class {
  Json;
  constructor(Json) {
    this.Json = Json;
  }
  Equal(left, right, type3) {
    return NativeJsonDomNode.deepEquals(this.Json.SerializeToNode(left, type3, contextOptions), this.Json.SerializeToNode(right, type3, contextOptions));
  }
  Clone(value3, type3) {
    const element18 = this.Json.SerializeToElement(value3, type3, nativeServicePortalObjectCloneOptions);
    return this.Json.Deserialize(element18, type3, nativeServicePortalObjectCloneOptions);
  }
  SameUserView(actual, expected2, elementType) {
    return actual?.Type === 0 && expected2?.Type === 0 && actual.LayoutId === expected2.LayoutId && this.Equal(actual.LayoutView, expected2.LayoutView, elementType);
  }
  VerifyReceipt(receipt, listId, objectId) {
    if (receipt === null || receipt.ListId !== listId || receipt.ObjectId !== objectId)
      throw new NativeChildRuntimeError("InvalidDataException", "The host acknowledged another PortalUser object; verify the intended target before confirming this write.");
  }
  EditableResources(resources3, isForms) {
    const values3 = Array.from(filterSequence(resources3, (row) => nativeListObject(row).Category === NativeServicePortalResourceConstants.PortalSource.Category && (row.Type === NativeServicePortalResourceConstants.PortalSource.Type || row.Type === NativeServicePortalResourceConstants.Menus.Type) || isForms(nativeListObject(row))));
    const keys = values3.map((value3) => ({ Value: nativeListObject(value3), Category: nativeListObject(value3).Category }));
    const types3 = keys.map((value3) => ({ ...value3, Type: value3.Value.Type }));
    types3.sort((a, b) => ordinal7(a.Category, b.Category) || ordinal7(a.Type, b.Type));
    return types3.map((value3) => value3.Value);
  }
};
function ordinal7(a, b) {
  return a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1;
}
var NativeServicePortalChanges = class {
  Upserts;
  Deletes;
  constructor(Upserts = null, Deletes = null) {
    this.Upserts = Upserts;
    this.Deletes = Deletes;
  }
};
var NativeServicePortalInfo = class {
  Domain = "";
  Name = "";
  Description = null;
  Type = 0;
  IconUrl = null;
  LogoUrl = null;
  Settings = new NativeJsonElement();
  Flag = 0;
  Status = 0;
  DefaultGroupId = 0n;
  constructor(values3 = {}) {
    Object.assign(this, values3);
  }
};
function createNativeServicePortalChangesJsonType(upsertType, keyType) {
  return {
    kind: "object",
    name: "Akmii.AIBuilder.Engine.HostServices.ServicePortalChanges`2",
    constructorParameters: true,
    members: [
      { name: "Upserts", type: { kind: "array", element: upsertType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
      { name: "Deletes", type: { kind: "array", element: keyType, collection: "System.Collections.Generic.IReadOnlyList`1" } }
    ]
  };
}
function createNativeServicePortalInfoJsonType(longStringConverter) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.HostServices.ServicePortalInfo", members: [
    { name: "Domain", type: { kind: "string" }, defaultValue: "" },
    { name: "Name", type: { kind: "string" }, defaultValue: "" },
    { name: "Description", type: { kind: "string" } },
    { name: "Type", type: { kind: "int32" } },
    { name: "IconUrl", type: { kind: "string" } },
    { name: "LogoUrl", type: { kind: "string" } },
    { name: "Settings", type: { kind: "json-element" } },
    { name: "Flag", type: { kind: "int32" } },
    { name: "Status", type: { kind: "int32" } },
    { name: "DefaultGroupId", type: longStringConverter }
  ] };
}
function createNativePortalDataListObjectJsonTypes(fieldType2, infoType2, writeMode) {
  const ns9 = "Akmii.AIBuilder.Engine.HostServices.", string47 = { kind: "string" };
  const FieldChanges = { kind: "object", name: ns9 + "DataListFieldChanges", constructorParameters: true, members: [
    { name: "Upserts", type: { kind: "array", element: fieldType2, collection: "System.Collections.Generic.IReadOnlyList`1" } },
    { name: "Deletes", type: { kind: "array", element: string47, collection: "System.Collections.Generic.IReadOnlyList`1" } }
  ] };
  const WriteDefinition = {
    kind: "object",
    name: ns9 + "DataListWriteDefinition",
    constructorParameters: true,
    members: [{ name: "ListInfo", type: infoType2 }, { name: "Fields", type: FieldChanges }]
  };
  const ObjectReceipt = {
    kind: "object",
    name: ns9 + "DataListObjectReceipt",
    constructorParameters: true,
    members: [{ name: "ListId", type: string47 }, { name: "ObjectId", type: string47 }]
  };
  const ObjectWrite = (definitionType) => ({
    kind: "object",
    name: ns9 + "DataListObjectWrite`1",
    constructorParameters: true,
    members: [
      { name: "Mode", type: writeMode },
      { name: "Definition", type: definitionType },
      { name: "DeleteIds", type: { kind: "array", element: string47, collection: "System.Collections.Generic.IReadOnlyList`1" } }
    ]
  });
  return { FieldChanges, WriteDefinition, ObjectReceipt, ObjectWrite };
}
var NativeServicePortalGroupConstants = class {
  static AllUsersId = 999999n;
  static AllUsersName = "All Users";
  static AllUsersCode = "portal_all_users";
  static IsDefaultGroup(groupId) {
    return groupId === 0n || groupId === this.AllUsersId;
  }
  static NormalizeDefaultGroupId(groupId) {
    return groupId === 0n ? this.AllUsersId : groupId;
  }
};
var NativeServicePortalInfoProjection = class {
  HashContext;
  Json;
  InfoType;
  ParseInfo;
  constructor(HashContext, Json, InfoType, ParseInfo) {
    this.HashContext = HashContext;
    this.Json = Json;
    this.InfoType = InfoType;
    this.ParseInfo = ParseInfo;
  }
  FromPortal(portal) {
    const value3 = nativeListObject(portal), values3 = {
      Name: value3.Name,
      Domain: value3.Domain,
      Type: value3.Type,
      IconUrl: value3.IconUrl,
      LogoUrl: value3.LogoUrl,
      Settings: value3.Settings,
      Flag: value3.Flag,
      Status: value3.Status,
      DefaultGroupId: value3.DefaultGroupId
    };
    const properties3 = nativeListObject(value3.AdditionalProperties), description = properties3.get("Description");
    return this.Normalize(new NativeServicePortalInfo({
      ...values3,
      Description: description !== void 0 && nativeListObject(description).valueKind === "String" ? description.getString() : null
    }));
  }
  Normalize(info) {
    return new NativeServicePortalInfo({ ...nativeListObject(info), DefaultGroupId: NativeServicePortalGroupConstants.NormalizeDefaultGroupId(info.DefaultGroupId) });
  }
  ReadPendingIntent(pending) {
    const value3 = nativeListObject(NativeJsonDomNode.parse(pending.getRawText(), void 0, {}, this.HashContext)).asObject(), description = value3.get("Description");
    if (description !== null && description.getValueKind() !== "String")
      value3.remove("Description");
    return this.Normalize(this.ParseInfo(value3, this.InfoType, contextOptions) ?? invalid35("The pending Portal basic-info intent is invalid."));
  }
};
var NativeServicePortalBasicConflictException = class extends NativeChildRuntimeError {
  constructor(message2) {
    super("ServicePortalBasicConflictException", message2);
  }
};
function invalid35(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeServicePortalImagePolicy = class _NativeServicePortalImagePolicy {
  Primitives;
  static LogoTypes = ["image/png", "image/jpeg", "image/jpg"];
  static IconTypes = [..._NativeServicePortalImagePolicy.LogoTypes, "image/x-icon"];
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Rules(field3) {
    if (field3 === "LogoUrl")
      return [150, _NativeServicePortalImagePolicy.LogoTypes];
    if (field3 === "IconUrl")
      return [48, _NativeServicePortalImagePolicy.IconTypes];
    throw new NativeChildRuntimeError("ArgumentException", "Unknown Portal branding field. (Parameter 'field')", null, "field");
  }
  Describe(field3) {
    const [pixels, types3] = this.Rules(field3);
    return `Original inspected HTTPS image URL. Accepts ${types3.join(",")}; width/height each 1–${this.Primitives.FormatCurrentCultureInt32(pixels)} px; at most ${this.Primitives.FormatCurrentCultureInt32(nativeBuilderImageMaxSizeBytes)} bytes (10 MiB). Empty clears; omission preserves.`;
  }
  Validate(fieldOrPortal, urlOrBaseline, previousOrImages, images = null) {
    if (typeof fieldOrPortal === "string")
      this.ValidateField(fieldOrPortal, urlOrBaseline, previousOrImages, images);
    else {
      const portal = fieldOrPortal, baseline = urlOrBaseline, uploaded = previousOrImages;
      this.Validate("IconUrl", nativeListObject(portal).IconUrl, nativeListObject(baseline).IconUrl, uploaded);
      this.Validate("LogoUrl", portal.LogoUrl, baseline.LogoUrl, uploaded);
    }
  }
  ValidateField(field3, url, previous, images) {
    if (url === null || url.length === 0 || url === previous)
      return;
    const uri2 = this.Primitives.TryCreateAbsoluteUri(url);
    if (!uri2.Success || this.Primitives.UriScheme(nativeListObject(uri2.Value)) !== "https")
      invalid35(`Portal.${field3} requires an absolute HTTPS upload URL.`);
    const matches7 = this.Primitives.DistinctImages(filterSequence(images, (image2) => nativeListObject(image2).Url === url));
    if (matches7.length !== 1)
      invalid35(`Portal.${field3} requires exactly one original image inspection for this URL.`);
    const image = nativeListObject(matches7[0]);
    if (!image.HasInspectionHash)
      invalid35(`Portal.${field3} requires automatic original-file inspection.`);
    const [pixels, types3] = this.Rules(field3);
    if (!types3.includes(image.MediaType))
      invalid35(`Portal.${field3} supports ${types3.join(",")}.`);
    const size = image.SizeBytes;
    if (size === null || size <= 0n || size > BigInt(nativeBuilderImageMaxSizeBytes))
      invalid35(`Portal.${field3} image size is ${image.SizeBytes === null ? "unknown" : this.Primitives.FormatCurrentCultureInt64(image.SizeBytes)} bytes; allowed range is 1–${this.Primitives.FormatCurrentCultureInt32(nativeBuilderImageMaxSizeBytes)} bytes (10 MiB).`);
    const width = image.Width;
    if (width === null || width <= 0 || image.Height === null || image.Height <= 0 || image.Width > pixels || image.Height > pixels)
      invalid35(`Portal.${field3} image dimensions are ${image.Width === null ? "unknown" : this.Primitives.FormatCurrentCultureInt32(image.Width)} x ${image.Height === null ? "unknown" : this.Primitives.FormatCurrentCultureInt32(image.Height)}; width/height must each be 1–${this.Primitives.FormatCurrentCultureInt32(pixels)} pixels (maximum ${this.Primitives.FormatCurrentCultureInt32(pixels)} x ${this.Primitives.FormatCurrentCultureInt32(pixels)}).`);
  }
};
var NativeServicePortalPermissionCreation = class {
  Access;
  HashContext;
  Primitives;
  constructor(Access, HashContext, Primitives) {
    this.Access = Access;
    this.HashContext = HashContext;
    this.Primitives = Primitives;
  }
  ForComparison(actual, expected2, before) {
    const result3 = this.Access.PermissionRows(actual), existing = new Set(mapNativeListSequence(filterSequence(before, (row) => nativeListObject(row).ID > 0n), (row) => this.Access.PermissionKey(nativeListObject(row))));
    const byTarget = this.Primitives.ToPermissionDictionary(result3, (row) => this.Access.PermissionKey(row));
    for (const request of nativeListObject(expected2)) {
      const key2 = this.Access.PermissionKey(nativeListObject(request));
      if (request.ID === 0n || existing.has(key2) || !byTarget.has(key2))
        continue;
      const row = byTarget.get(key2);
      if (row.ID === 0n)
        continue;
      if (request.ID !== row.ID)
        invalid35("Portal permission readback returned a different record ID.");
      if (row.Perm !== request.Perm || !NativeJsonDomNode.deepEquals(this.Extension(row.Ext), this.Extension(request.Ext)))
        invalid35("First-grant readback differs from the approved permission value or views.");
      result3[this.Primitives.IndexOfPermission(result3, row)] = request;
    }
    return this.Access.PermissionRows(result3);
  }
  Extension(value3) {
    return this.Access.PermissionExtension(value3 === null ? null : NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, this.HashContext));
  }
};

// dist/core/domains/app/native-service-portal-update-changes.js
function nativeServicePortalUpdateChanges(next, before) {
  const result3 = new NativeJsonDomObject(void 0, void 0, nativeListObject(next).hashContext);
  for (const [key2, value3] of next) {
    if (before?.containsKey(key2) === true && NativeJsonDomNode.deepEquals(value3, before.get(key2)))
      continue;
    if (value3 instanceof NativeJsonDomObject) {
      const prior = before?.get(key2);
      result3.set(key2, nativeServicePortalUpdateChanges(value3, prior instanceof NativeJsonDomObject ? prior : null));
    } else
      result3.set(key2, value3?.deepClone() ?? null);
  }
  return result3;
}

// dist/core/domains/app/native-service-portal-definition-validator.js
var NativeServicePortalDefinitionValidator = class {
  static ValidateCreate(value3, bindings) {
    this.Validate(value3, bindings);
    if (nativeListObject(nativeListObject(value3).PortalUser).List === null)
      throw new NativeChildRuntimeError("InvalidDataException", "A new Service Portal requires a complete PortalUser list package.");
  }
  static ValidateUpdate(value3, baseline, bindings, snapshot = null) {
    new NativeServicePortalUpdateValidator(bindings).Validate(value3, baseline, snapshot);
  }
  static Validate(value3, bindings, requireUserForms = true) {
    if (value3 == null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'value')", null, "value");
    const portal = value3.Portal ?? invalid36("/Portal: is required."), p = bindings.Primitives;
    if (portal.ID !== null) {
      const parsed = p.TryParseInt64InvariantNone(portal.ID);
      this.Require(parsed.Success && parsed.Value > 0n, "/Portal/ID", "must be a positive decimal ID.");
    }
    this.Require(portal.Type === 1 || portal.Type === 2, "/Portal/Type", "must be 1 or 2.");
    this.Require(portal.Name !== null && !isBuilderWhitespace(portal.Name), "/Portal/Name", "is required.");
    this.Require(portal.IconUrl !== null && portal.LogoUrl !== null && portal.Domain !== null, "/Portal", "IconUrl, LogoUrl and Domain must be strings.");
    const description = nativeListObject(portal.AdditionalProperties).get("Description");
    if (description !== void 0)
      this.Require(description.valueKind === "String", "/Portal/Description", "must be a string.");
    this.Require(portal.Settings.valueKind === "Object", "/Portal/Settings", "must be an object.");
    this.Require(portal.Status === 0 || portal.Status === 1, "/Portal/Status", "must be 0 or 1.");
    this.Require(portal.DefaultGroupId >= 0n, "/Portal/DefaultGroupId", "must be non-negative.");
    if (portal.Groups === null)
      invalid36("/Portal/Groups: must be an array.");
    const groupIds = /* @__PURE__ */ new Set(), groupCodes = p.CreateOrdinalIgnoreCaseStringSet();
    for (const group4 of portal.Groups) {
      if (group4 === null)
        invalid36("/Portal/Groups: must contain group objects.");
      this.Require(group4.ID >= 0n, "/Portal/Groups/ID", "must be non-negative.");
      this.Require(group4.Name !== null && group4.Code !== null, "/Portal/Groups", "Name and Code must be strings.");
      const unique3 = !groupIds.has(group4.ID);
      groupIds.add(group4.ID);
      this.Require(unique3, "/Portal/Groups/ID", "must be unique.");
      this.Require(groupCodes.Add(group4.Code), "/Portal/Groups/Code", "must be unique.");
    }
    if (portal.Resources === null)
      invalid36("/Portal/Resources: must be an array.");
    for (const resource8 of portal.Resources) {
      if (resource8 === null)
        invalid36("/Portal/Resources: must contain resource objects.");
      this.Require(resource8.Category !== null && resource8.Category.length > 0 && resource8.Type !== null && resource8.Type.length > 0, "/Portal/Resources", "Category and Type are required.");
      this.Require(resource8.Content.valueKind === "Object", "/Portal/Resources/Content", "must be an object.");
      if (resource8.Category !== NativeServicePortalResourceConstants.PortalSource.Category)
        continue;
      if (resource8.Type === NativeServicePortalResourceConstants.PortalSource.Type) {
        this.ValidateResources(resource8.Content, "lists", p);
        this.ValidateResources(resource8.Content, "dashboards", p);
      } else if (resource8.Type === NativeServicePortalResourceConstants.Menus.Type) {
        const menus = resource8.Content.tryGetProperty("menus");
        this.Require(menus !== void 0, "/Portal/Resources/Content/menus", "is required.");
        this.ValidateMenus(menus, p);
      }
    }
    this.Require(portal.Perms !== null && portal.Perms.every((item3) => item3 !== null), "/Portal/Perms", "must be an array of permission objects.");
    if (portal.LoginAuths === null)
      invalid36("/Portal/LoginAuths: must be an array.");
    for (const login of portal.LoginAuths) {
      if (login === null)
        invalid36("/Portal/LoginAuths: must contain login objects.");
      this.Require(login.ID >= 0n, "/Portal/LoginAuths/ID", "must be non-negative.");
      this.Require(p.IsExternalUserTypeDefined(login.Type), "/Portal/LoginAuths/Type", "is unsupported.");
      this.Require(login.Name !== null && login.DisplayName !== null && login.Description !== null, "/Portal/LoginAuths", "Name, DisplayName and Description must be strings.");
      let configValid = login.Config === null;
      if (!configValid) {
        const kind3 = nativeListObject(login.Config).valueKind;
        configValid = kind3 === "Object" || kind3 === "Null";
      }
      this.Require(configValid, "/Portal/LoginAuths/Config", "must be an object or null.");
    }
    const users = value3.PortalUser ?? invalid36("/PortalUser: is required.");
    this.Require(users.Fields !== null && users.Fields.every((item3) => item3 !== null), "/PortalUser/Fields", "must be an array of field objects.");
    this.Require(users.Layouts !== null && users.Layouts.every((item3) => item3 !== null), "/PortalUser/Layouts", "must be an array of layout objects.");
    this.Require(users.Forms !== null && users.Forms.every((item3) => item3 !== null), "/PortalUser/Forms", "must be an array of form objects.");
    bindings.UserContract.Validate(users, portal.ID, requireUserForms);
  }
  static ValidateMenus(menus, primitives) {
    const identities = /* @__PURE__ */ new Set(), resources3 = /* @__PURE__ */ new Map();
    const visit3 = (items, path) => {
      this.Require(items.valueKind === "Array", path, "must be an array.");
      let index3 = 0;
      for (const item3 of items.enumerateArray()) {
        const itemPath = path + "/" + index3;
        index3 = index3 + 1 | 0;
        this.Require(item3.valueKind === "Object", itemPath, "must be a menu object.");
        const id11 = this.RequiredString(item3, "id", itemPath);
        const type3 = item3.tryGetProperty("type");
        this.Require(type3 !== void 0, itemPath + "/type", "is required.");
        for (const property7 of ["title", "displayname", "icon"]) {
          const optional6 = item3.tryGetProperty(property7);
          if (optional6 !== void 0)
            this.Require(optional6.valueKind === "String" || optional6.valueKind === "Null", itemPath + "/" + property7, "must be a string or null.");
        }
        const hidden = item3.tryGetProperty("isHidden");
        if (hidden !== void 0)
          this.Require(hidden.valueKind === "True" || hidden.valueKind === "False", itemPath + "/isHidden", "must be a boolean.");
        if (type3.valueKind === "Number") {
          const parsed = primitives.TryGetInt32(type3);
          this.Require(parsed.Success && [1, 16, 103].includes(parsed.Value), itemPath + "/type", "is unsupported.");
          this.Require(item3.tryGetProperty("isHidden") !== void 0, itemPath + "/isHidden", "is required.");
          const values3 = resources3.get(id11), unique4 = values3 === void 0 || !values3.has(parsed.Value);
          if (values3 === void 0)
            resources3.set(id11, /* @__PURE__ */ new Set([parsed.Value]));
          else
            values3.add(parsed.Value);
          this.Require(unique4, itemPath, "references a resource more than once.");
          continue;
        }
        const kind3 = type3.valueKind === "String" ? type3.getString() : null;
        this.Require(kind3 === "link" || kind3 === "classes", itemPath + "/type", "must be 1, 16, 103, link or classes.");
        const guid2 = parseNativeGuidExact(id11, "D");
        this.Require(guid2 !== null, itemPath + "/id", "must be a GUID.");
        const unique3 = !identities.has(guid2);
        identities.add(guid2);
        this.Require(unique3, itemPath + "/id", "duplicates another link or group ID.");
        if (type3.getString() === "link") {
          this.RequiredString(item3, "displayname", itemPath);
          this.RequiredString(item3, "url", itemPath);
        } else {
          this.RequiredString(item3, "title", itemPath);
          const children3 = item3.tryGetProperty("childs");
          this.Require(children3 !== void 0, itemPath + "/childs", "is required.");
          visit3(children3, itemPath + "/childs");
        }
      }
    };
    visit3(menus, "/Portal/Resources/Content/menus");
  }
  static RequiredString(item3, property7, path) {
    const value3 = item3.tryGetProperty(property7);
    this.Require(value3 !== void 0 && value3.valueKind === "String" && !isBuilderWhitespace(value3.getString() ?? ""), path + "/" + property7, "must be a non-empty string.");
    return value3.getString();
  }
  static ValidateResources(content, collection, primitives) {
    const path = "/Portal/Resources/Content/" + collection, items = content.tryGetProperty(collection);
    this.Require(items !== void 0 && items.valueKind === "Array", path, "must be an array.");
    for (const item3 of items.enumerateArray()) {
      this.Require(item3.valueKind === "Object", path, "must contain resource objects.");
      const id11 = item3.tryGetProperty("id");
      let validId = false;
      if (id11 !== void 0 && id11.valueKind === "String") {
        const text58 = id11.getString();
        validId = text58 !== null && text58.length > 0;
      }
      this.Require(validId, path + "/id", "must be a non-empty string.");
      const title = item3.tryGetProperty("title");
      if (title !== void 0)
        this.Require(title.valueKind === "String" || title.valueKind === "Null", path + "/title", "must be a string or null.");
      const hidden = item3.tryGetProperty("isHidden");
      this.Require(hidden !== void 0 && (hidden.valueKind === "True" || hidden.valueKind === "False"), path + "/isHidden", "must be a boolean.");
      const type3 = item3.tryGetProperty("type");
      let valid = false;
      if (type3 !== void 0 && type3.valueKind === "Number") {
        const read7 = primitives.TryGetInt32(type3);
        valid = read7.Success && (collection === "lists" ? read7.Value === 1 || read7.Value === 16 : collection === "dashboards" ? read7.Value === 103 : read7.Value === 1 || read7.Value === 16 || read7.Value === 103);
      }
      this.Require(valid, path + "/type", "is unsupported for this collection.");
    }
  }
  static Require(valid, path, message2) {
    if (!valid)
      throw new NativeChildRuntimeError("InvalidDataException", `${path}: ${message2}`);
  }
};
function invalid36(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function* objects2(values3) {
  for (const value3 of nativeListEnumerable(values3))
    if (value3 instanceof NativeJsonDomObject)
      yield value3;
}
function* keysUnion(next, before) {
  const seen = /* @__PURE__ */ new Set();
  for (const [key2] of next) {
    seen.add(key2);
    yield key2;
  }
  if (before !== null) {
    for (const [key2] of before)
      if (!seen.has(key2)) {
        seen.add(key2);
        yield key2;
      }
  }
}
var NativeServicePortalUpdateValidator = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Array() {
    return new NativeJsonDomArray(void 0, void 0, this.Bindings.ListAccess.HashContext);
  }
  Validate(value3, baseline, snapshot) {
    const next = this.Node(value3), before = this.Node(baseline);
    for (const [key2, item3] of next)
      if (key2 !== "Portal" && key2 !== "PortalUser")
        this.Unchanged(item3, before.get(key2), key2);
    const portal = nativeListObject(next.get("Portal")).asObject(), old = nativeListObject(before.get("Portal")).asObject();
    for (const key2 of keysUnion(portal, old)) {
      const item3 = portal.get(key2);
      if (this.Equal(item3, old.get(key2)))
        continue;
      switch (key2) {
        case "Name":
        case "Domain":
          this.Text(item3, "/Portal/" + key2, true);
          break;
        case "IconUrl":
        case "LogoUrl":
          this.Text(item3, "/Portal/" + key2);
          break;
        case "Type":
          this.Number(item3, "/Portal/Type", [1, 2]);
          break;
        case "Status":
          this.Number(item3, "/Portal/Status", [0, 1]);
          break;
        case "DefaultGroupId": {
          const groupId = nativeListObject(nativeListObject(value3).Portal).DefaultGroupId;
          if (groupId !== NativeServicePortalGroupConstants.AllUsersId && (groupId <= 0n || !anyNativeListSequence(nativeListObject(nativeListObject(baseline).Portal).Groups, (group4) => nativeListObject(group4).ID === groupId)))
            invalid36("/Portal/DefaultGroupId must reference an existing group in this Portal or All Users (999999).");
          break;
        }
        case "Settings": {
          if (!(item3 instanceof NativeJsonDomObject))
            invalid36("/Portal/Settings must be an object.");
          const settings3 = item3.asObject(), prior = old.get(key2), previous = prior instanceof NativeJsonDomObject ? prior : null;
          for (const name of keysUnion(settings3, previous))
            if (name !== "appearance" && name !== "navigator-menu" && name !== "customcss")
              this.Unchanged(settings3.get(name), previous?.get(name) ?? null, "Settings." + name);
          if (!this.Equal(settings3.get("customcss"), previous?.get("customcss") ?? null))
            this.Text(settings3.get("customcss"), "Settings.customcss");
          if (snapshot !== null)
            this.Bindings.Settings.Validate(snapshot, settings3, previous);
          break;
        }
        case "Groups": {
          if (!(item3 instanceof NativeJsonDomArray) || !(old.get(key2) instanceof NativeJsonDomArray))
            invalid36("Portal.Groups must be an array.");
          this.Groups(item3.asArray(), nativeListObject(old.get(key2)).asArray(), nativeListObject(baseline.Portal));
          break;
        }
        case "Perms": {
          if (!(item3 instanceof NativeJsonDomArray) || !(old.get(key2) instanceof NativeJsonDomArray))
            invalid36("Portal.Perms must be an array.");
          this.Bindings.ListAccess.ValidatePermissions(item3.asArray(), nativeListObject(old.get(key2)).asArray());
          break;
        }
        case "Resources": {
          if (!(item3 instanceof NativeJsonDomArray) || !(old.get(key2) instanceof NativeJsonDomArray))
            invalid36("Portal.Resources must be an array.");
          this.Resources(item3.asArray(), nativeListObject(old.get(key2)).asArray());
          break;
        }
        default:
          invalid36("/Portal/" + key2 + " cannot be changed by this Agent.");
      }
    }
    if (!this.Equal(next.get("PortalUser"), before.get("PortalUser")))
      this.Users(nativeListObject(next.get("PortalUser")).asObject(), nativeListObject(before.get("PortalUser")).asObject());
  }
  Groups(next, before, baseline) {
    const old = this.Index(before, "ID"), ids = /* @__PURE__ */ new Set();
    for (const node3 of next) {
      const group4 = nativeListObject(node3).asObject(), id11 = nativeListObject(group4.get("ID")).toString();
      if (ids.has(id11))
        invalid36("Duplicate portal group ID.");
      ids.add(id11);
      const original = old.TryGetValue(id11).value;
      if (id11 === this.Bindings.Primitives.FormatInt64Invariant(NativeServicePortalGroupConstants.AllUsersId))
        this.Unchanged(group4, original, "Virtual All Users group");
      for (const [key2, item3] of group4) {
        if (original !== null && this.Equal(item3, original.get(key2)))
          continue;
        if (key2 === "Name")
          this.Text(item3, "Groups.Name", true);
        else if (key2 === "Description") {
          if (item3 !== null)
            this.Text(item3, "Groups.Description");
          if (item3 !== null && nativeListObject(item3.getValue(nativeJsonDomTypes.string)).length > 200)
            invalid36("Groups.Description exceeds 200 characters.");
        } else if (original !== null)
          invalid36("Existing group identities and metadata cannot change.");
      }
      if (original === null) {
        this.Text(group4.get("Name"), "Groups.Name", true);
        const number3 = this.Bindings.Primitives.TryParseInt64CurrentCulture(id11);
        if (!number3.Success || number3.Value <= 0n)
          invalid36("New group IDs must be positive.");
        this.Text(group4.get("Code"), "Groups.Code", true);
        if (this.Bindings.Primitives.Count(objects2(next), (candidate2) => this.Bindings.Primitives.StringEqualsOrdinalIgnoreCase(candidate2.get("Code")?.toString() ?? null, group4.get("Code")?.toString() ?? null)) > 1)
          invalid36("New group Codes must be unique.");
      }
    }
    for (const removed of filterSequence(nativeListObject(baseline).Groups, (group4) => !ids.has(this.Bindings.Primitives.FormatInt64Invariant(nativeListObject(group4).ID))))
      validateNativeServicePortalGroupRemoval(nativeListObject(removed).ID, baseline.DefaultGroupId, baseline.Perms, this.Bindings.Primitives);
  }
  Resources(next, before) {
    for (const original of filterSequence(objects2(before), (row) => !this.Editable(row)))
      if (!anyNativeListSequence(next, (item3) => this.Equal(item3, original)))
        invalid36("Custompage and other existing resources must be preserved.");
    for (const node3 of objects2(next)) {
      const matching = Array.from(filterSequence(objects2(before), (row) => this.Equal(row.get("Category"), node3.get("Category")) && this.Equal(row.get("Type"), node3.get("Type"))));
      if (matching.some((original2) => this.Equal(node3, original2)))
        continue;
      if (!this.Editable(node3))
        invalid36("Only Portal selections, menus and list forms may be changed.");
      if (matching.length > 1)
        invalid36("Ambiguous portal resource record.");
      const original = this.Bindings.Primitives.SingleOrDefault(matching);
      if (original !== null) {
        for (const key2 of keysUnion(node3, original))
          if (key2 !== "Content" && key2 !== "Title" && key2 !== "Version" && key2 !== "Ext")
            this.Unchanged(node3.get(key2), original.get(key2), "Resources." + key2);
      }
      if ((node3.get("Type")?.toString() ?? null) === NativeServicePortalResourceConstants.ListForms.Type) {
        this.Bindings.ListAccess.ValidateForms(node3, original);
        continue;
      }
      const content = nativeListObject(node3.get("Content")).asObject(), prior = original?.get("Content"), previous = prior instanceof NativeJsonDomObject ? prior : null;
      for (const [key2, item3] of content) {
        if (this.Equal(item3, previous?.get(key2) ?? null))
          continue;
        const old = previous?.get(key2);
        if (key2 === "lists" || key2 === "dashboards")
          this.Items(nativeListObject(item3).asArray(), old instanceof NativeJsonDomArray ? old : this.Array(), key2);
        else if (key2 === "menus")
          this.Menus(nativeListObject(item3).asArray(), old instanceof NativeJsonDomArray ? old : this.Array());
        else
          invalid36("Existing resource metadata cannot be changed.");
      }
    }
    const keys = Array.from(objects2(next), (row) => [row.get("Category")?.toString() ?? null, row.get("Type")?.toString() ?? null]);
    const counts = /* @__PURE__ */ new Map(), groups = [];
    for (const [category3, type3] of keys) {
      let types3 = counts.get(category3);
      if (types3 === void 0) {
        types3 = /* @__PURE__ */ new Map();
        counts.set(category3, types3);
      }
      let group4 = types3.get(type3);
      if (group4 === void 0) {
        group4 = { Category: category3, Type: type3, Count: 0 };
        types3.set(type3, group4);
        groups.push(group4);
      }
      group4.Count++;
    }
    for (const { Category: category3, Type: type3, Count: count5 } of groups)
      if (count5 > 1 && count5 > this.Bindings.Primitives.Count(objects2(before), (row) => {
        const categoryValue = row.get("Category")?.toString() ?? null, typeValue = row.get("Type")?.toString() ?? null;
        return categoryValue === category3 && typeValue === type3;
      }))
        invalid36("Duplicate Portal resource record.");
    for (const original of filterSequence(objects2(before), (row) => this.Editable(row))) {
      const categoryValue = original.get("Category")?.toString() ?? null, typeValue = original.get("Type")?.toString() ?? null;
      if (!keys.some(([category3, type3]) => category3 === categoryValue && type3 === typeValue))
        invalid36("Portal resource records cannot be removed.");
    }
    const selected = this.Selected(next), oldMenus = this.ResourceMenus(before), menus = this.ResourceMenus(next);
    for (const reference of menus)
      if (!oldMenus.has(reference) && !selected.has(reference))
        invalid36("Menus must reference selected portal resources.");
  }
  Editable(resource8) {
    if ((resource8.get("Category")?.toString() ?? null) === NativeServicePortalResourceConstants.PortalSource.Category) {
      const type3 = resource8.get("Type")?.toString() ?? null;
      if (type3 === NativeServicePortalResourceConstants.PortalSource.Type || type3 === NativeServicePortalResourceConstants.Menus.Type)
        return true;
    }
    return (resource8.get("Type")?.toString() ?? null) === NativeServicePortalResourceConstants.ListForms.Type && NativeServicePortalResourceConstants.ListForms.IsCategory(resource8.get("Category")?.toString() ?? null, this.Bindings.ListAccess.Primitives);
  }
  Items(next, before, collection) {
    const old = this.Index(before, "id"), ids = /* @__PURE__ */ new Set();
    for (const node3 of next) {
      if (!(node3 instanceof NativeJsonDomObject))
        invalid36("Resource selections must contain objects.");
      this.Text(node3.get("id"), collection + ".id", true);
      const id11 = nativeListObject(node3.get("id")).getValue(nativeJsonDomTypes.string);
      if (ids.has(id11))
        invalid36("Duplicate selected resource.");
      ids.add(id11);
      this.Entry(node3, old.TryGetValue(id11).value, collection === "lists" ? [1, 16] : [103]);
    }
  }
  Menus(next, before) {
    const old = this.Index(this.Flatten(before), "id"), ids = /* @__PURE__ */ new Set(), references2 = /* @__PURE__ */ new Set();
    for (const item3 of this.Flatten(next)) {
      this.Text(item3.get("id"), "menus.id", true);
      const id11 = nativeListObject(item3.get("id")).getValue(nativeJsonDomTypes.string);
      if (ids.has(id11))
        invalid36("Duplicate menu ID.");
      ids.add(id11);
      const original = old.TryGetValue(id11).value;
      this.Entry(item3, original, [1, 16, 103]);
      const type3 = item3.get("type")?.toString() ?? "";
      if (type3 !== "link" && type3 !== "classes") {
        const reference = id11 + ":" + type3;
        if (references2.has(reference))
          invalid36("Duplicate resource menu reference.");
        references2.add(reference);
        continue;
      }
      if (original !== null && this.Equal(item3, original))
        continue;
      if (original === null && parseNativeGuidExact(id11, "D") === null)
        invalid36("New link/group IDs must be GUIDs.");
      if (type3 === "link") {
        if (original === null || !this.Equal(item3.get("displayname"), original.get("displayname")))
          this.Text(item3.get("displayname"), "menus.displayname", true);
        if (original === null || !this.Equal(item3.get("url"), original.get("url")))
          this.Text(item3.get("url"), "menus.url", true);
      } else if (!(item3.get("childs") instanceof NativeJsonDomArray))
        invalid36("Menu groups require a childs array.");
    }
  }
  Entry(item3, before, types3) {
    if (before !== null)
      this.Unchanged(item3.get("type"), before.get("type"), "Existing resource/menu type and source");
    else {
      const type3 = item3.get("type");
      if (!(type3 instanceof NativeJsonDomValue))
        invalid36("Unsupported resource/menu type.");
      const text58 = type3.tryGetValue(nativeJsonDomTypes.string);
      if (!text58.success || text58.value !== "link" && text58.value !== "classes") {
        const number3 = type3.tryGetValue(nativeJsonDomTypes.int32);
        if (!number3.success || !types3.includes(number3.value))
          invalid36("Unsupported resource/menu type.");
      }
    }
    for (const [key2, value3] of item3) {
      if (before !== null && this.Equal(value3, before.get(key2)))
        continue;
      if (key2 === "url")
        this.Text(value3, "Resource.url", true);
      if ((key2 === "title" || key2 === "displayname" || key2 === "icon") && value3 !== null)
        this.Text(value3, "Resource." + key2);
      if (key2 === "isHidden" && (!(value3 instanceof NativeJsonDomValue) || !value3.tryGetValue(nativeJsonDomTypes.boolean).success))
        invalid36("isHidden must be a boolean.");
      if (!["id", "type", "title", "displayname", "icon", "url", "isHidden", "childs"].includes(key2))
        invalid36("Resource/menu metadata and data sources cannot be changed.");
    }
    if ((item3.get("type")?.toString() ?? null) === "classes")
      this.Text(item3.get("title"), "Resource.title", true);
  }
  Users(users, before) {
    for (const [key2, item3] of users) {
      if (this.Equal(item3, before.get(key2)))
        continue;
      switch (key2) {
        case "Fields": {
          const old = this.Index(nativeListObject(before.get(key2)).asArray(), "FieldID"), next = this.Index(nativeListObject(item3).asArray(), "FieldID");
          for (const [id11, field3] of this.Bindings.Primitives.DictionaryEntries(old)) {
            const nextField = next.TryGetValue(id11).value;
            if ((field3.get("IsSystem")?.getValue(nativeJsonDomTypes.boolean) ?? null) === true)
              this.Unchanged(nextField, field3, "PortalUser system field");
            else if (nextField !== null)
              for (const identity2 of ["FieldName", "FieldType", "FieldIndex", "InternalName", "Type", "IsSystem"])
                this.Unchanged(nextField.get(identity2), field3.get(identity2), "PortalUser field identity");
          }
          if (anyNativeListSequence(this.Bindings.Primitives.DictionaryEntries(next), ([id11, field3]) => !old.ContainsKey(id11) && (field3.get("IsSystem")?.getValue(nativeJsonDomTypes.boolean) ?? null) === true))
            invalid36("PortalUser cannot add system fields.");
          break;
        }
        case "Forms":
          this.Forms(nativeListObject(item3).asArray(), nativeListObject(before.get(key2)).asArray());
          break;
        case "List": {
          const list8 = nativeListObject(item3).asObject(), old = nativeListObject(before.get(key2)).asObject();
          for (const [name, value3] of list8)
            if (name !== "LayoutView")
              this.Unchanged(value3, old.get(name), "PortalUser.List." + name);
          const oldBindings = old.get("LayoutView");
          this.BindingsValue(nativeListObject(list8.get("LayoutView")).asObject(), oldBindings instanceof NativeJsonDomObject ? oldBindings : new NativeJsonDomObject(void 0, void 0, this.Bindings.ListAccess.HashContext), nativeListObject(users.get("Forms")).asArray());
          break;
        }
        case "Layouts": {
          const old = this.Index(nativeListObject(before.get(key2)).asArray(), "LayoutID"), views2 = this.Index(nativeListObject(item3).asArray(), "LayoutID"), keys = new Set(views2.Keys);
          if (keys.size !== Array.from(old.Keys).length || anyNativeListSequence(old.Keys, (id11) => !keys.has(id11)))
            invalid36("PortalUser views cannot be added or removed.");
          for (const [id11, view3] of this.Bindings.Primitives.DictionaryEntries(views2)) {
            const oldView = nativeListObject(old.Get(id11));
            if (this.Equal(view3, oldView))
              continue;
            for (const [name, value3] of view3)
              if (name !== "LayoutView")
                this.Unchanged(value3, nativeListObject(old.Get(id11)).get(name), "PortalUser view metadata");
            const layout2 = nativeListObject(view3.get("LayoutView")).asObject(), oldLayout = nativeListObject(nativeListObject(old.Get(id11)).get("LayoutView")).asObject();
            for (const [part3, descriptors] of layout2) {
              if (this.Equal(descriptors, oldLayout.get(part3)))
                continue;
              if (part3 !== "layout" && part3 !== "query")
                invalid36("PortalUser supports layout and query changes only.");
              const prior = oldLayout.get(part3);
              this.ValidateDescriptors(nativeListObject(descriptors).asArray(), prior instanceof NativeJsonDomArray ? prior : this.Array(), nativeListObject(users.get("Fields")).asArray(), part3);
            }
          }
          break;
        }
        default:
          invalid36("PortalUser metadata must be preserved.");
      }
    }
    if (this.Equal(users.get("Forms"), before.get("Forms")))
      return;
    const oldKeys = this.Index(nativeListObject(before.get("Forms")).asArray(), "LayoutID").Keys, newKeys = new Set(this.Index(nativeListObject(users.get("Forms")).asArray(), "LayoutID").Keys), removed = new Set(Array.from(oldKeys).filter((id11) => !newKeys.has(id11)));
    const bindings = users.get("List")?.get("LayoutView");
    if (bindings instanceof NativeJsonDomObject) {
      for (const action2 of ["add", "edit", "view"])
        if (removed.has(bindings.get(action2)?.toString() ?? ""))
          invalid36("Cannot delete a bound PortalUser form.");
    }
  }
  Forms(next, before) {
    const old = this.Index(before, "LayoutID"), forms = this.Index(next, "LayoutID");
    for (const [id11, form4] of this.Bindings.Primitives.DictionaryEntries(forms)) {
      const lookup2 = old.TryGetValue(id11), original = lookup2.value;
      if (!lookup2.found) {
        validateAllNativeDataListForms([this.Bindings.Primitives.DeserializeLayoutNode(form4)]);
        continue;
      }
      for (const [key2, value3] of form4) {
        if (this.Equal(value3, nativeListObject(original).get(key2)))
          continue;
        if (key2 === "Title") {
          if (value3 !== null)
            this.Text(value3, "Form.Title");
        } else if (key2 === "LayoutView") {
          if (!(value3 instanceof NativeJsonDomObject) || !(value3.get("children") instanceof NativeJsonDomArray))
            invalid36("Form layout requires a children array.");
          validateAllNativeDataListForms([this.Bindings.Primitives.DeserializeLayoutNode(form4)]);
        } else
          invalid36("Existing form type, identity and metadata cannot change.");
      }
    }
  }
  BindingsValue(next, before, forms) {
    const ids = this.Index(forms, "LayoutID");
    for (const [key2, value3] of next) {
      if (this.Equal(value3, before.get(key2)))
        continue;
      if (key2 === "add" || key2 === "edit" || key2 === "view") {
        if (!ids.ContainsKey(value3?.toString() ?? ""))
          invalid36("Form bindings must reference an existing form.");
      } else if (key2 === "opentype" || key2 === "modalsize") {
        for (const [action2, option] of nativeListObject(value3).asObject()) {
          const prior = before.get(key2);
          if (this.Equal(option, prior instanceof NativeJsonDomObject ? prior.get(action2) : null))
            continue;
          if (action2 !== "add" && action2 !== "edit" && action2 !== "view")
            invalid36("Unknown form binding action.");
          if (key2 === "opentype" && !["modal", "slide", "new"].includes(option?.toString() ?? ""))
            invalid36("Invalid form opentype.");
          if (key2 === "modalsize")
            this.Number(option, "modalsize", [-1, 0, 1, 2, 3]);
        }
      } else
        invalid36("Unknown form binding property.");
    }
  }
  ValidateDescriptors(next, before, fields2, _collection) {
    const old = this.Index(before, "FieldName"), available = this.Index(fields2, "FieldName"), descriptors = this.Index(next, "FieldName");
    for (const [name, descriptor2] of this.Bindings.Primitives.DictionaryEntries(descriptors)) {
      const original = old.TryGetValue(name).value;
      if (this.Equal(descriptor2, original))
        continue;
      const lookup2 = available.TryGetValue(name);
      if (!lookup2.found)
        invalid36("Unknown PortalUser field.");
      const field3 = nativeListObject(lookup2.value);
      for (const [key2, value3] of descriptor2) {
        if (original !== null && this.Equal(value3, original.get(key2)))
          continue;
        if (key2 === "FieldID" || key2 === "ID")
          this.Unchanged(value3, original === null ? field3.get("FieldID") : original.get(key2), "View field identity");
        else if (key2 === "Type")
          this.Unchanged(value3, original === null ? field3.get("Type") : original.get(key2), "View field type");
        else if (key2 === "Mobile") {
          this.Number(value3, "Mobile", [0, 1, 2, 3, 4, 5]);
          const position = nativeListObject(value3).getValue(nativeJsonDomTypes.int32);
          if (position > 0 && this.Bindings.Primitives.Count(objects2(next), (item3) => {
            const entry = item3.get("Mobile");
            if (!(entry instanceof NativeJsonDomValue))
              return false;
            const read7 = entry.tryGetValue(nativeJsonDomTypes.int32);
            return read7.success && read7.value === position;
          }) > 1)
            invalid36("Duplicate mobile position.");
        } else if (key2 === "Show" && (!(value3 instanceof NativeJsonDomValue) || !value3.tryGetValue(nativeJsonDomTypes.boolean).success))
          invalid36("Show must be a boolean.");
        else if (key2 === "DisplayName" || key2 === "Name")
          this.Text(value3, "View label", true);
        else if (key2 === "Rules")
          this.Unchanged(value3, original === null ? field3.get("Rules") : original.get(key2), "Search Rules");
      }
    }
  }
  Selected(records2) {
    const values3 = /* @__PURE__ */ new Set();
    for (const record51 of filterSequence(objects2(records2), (row) => (row.get("Category")?.toString() ?? null) === NativeServicePortalResourceConstants.PortalSource.Category && (row.get("Type")?.toString() ?? null) === NativeServicePortalResourceConstants.PortalSource.Type))
      for (const key2 of ["lists", "dashboards"]) {
        const collection = record51.get("Content")?.get(key2);
        for (const row of objects2(collection instanceof NativeJsonDomArray ? collection : this.Array()))
          values3.add((row.get("id")?.toString() ?? "") + ":" + (row.get("type")?.toString() ?? ""));
      }
    return values3;
  }
  ResourceMenus(records2) {
    const values3 = /* @__PURE__ */ new Set();
    for (const record51 of filterSequence(objects2(records2), (row) => (row.get("Category")?.toString() ?? null) === NativeServicePortalResourceConstants.PortalSource.Category && (row.get("Type")?.toString() ?? null) === NativeServicePortalResourceConstants.Menus.Type)) {
      const items = record51.get("Content")?.get("menus");
      for (const row of this.Flatten(items instanceof NativeJsonDomArray ? items : this.Array())) {
        const type3 = row.get("type")?.toString() ?? null;
        if (type3 !== "link" && type3 !== "classes")
          values3.add((row.get("id")?.toString() ?? "") + ":" + (row.get("type")?.toString() ?? ""));
      }
    }
    return values3;
  }
  *Flatten(array19) {
    for (const node3 of nativeListObject(array19)) {
      if (!(node3 instanceof NativeJsonDomObject))
        invalid36("Menus must contain objects.");
      yield node3;
      const children3 = node3.get("childs");
      if (children3 instanceof NativeJsonDomArray)
        yield* this.Flatten(children3);
    }
  }
  Index(items, key2) {
    const entries2 = this.Bindings.Primitives.SelectIndexed(objects2(items), (item3, index3) => ({
      Item: item3,
      Id: item3.get(key2)?.toString() ?? "\0" + this.Bindings.Primitives.FormatInt32CurrentCulture(index3)
    }));
    return this.Bindings.Primitives.ToDictionaryElementOrdinal(entries2, (entry) => entry.Id, (entry) => entry.Item);
  }
  static Changes = nativeServicePortalUpdateChanges;
  Node(value3) {
    return nativeListObject(this.Bindings.Primitives.SerializeObjectToNode(value3, resolveNativeJsonSerializerPolicy("context"))).asObject();
  }
  Equal(left, right) {
    return NativeJsonDomNode.deepEquals(left, right);
  }
  Unchanged(value3, baseline, path) {
    if (!this.Equal(value3, baseline))
      invalid36(path + " cannot be changed.");
  }
  Text(node3, path, nonempty15 = false) {
    if (!(node3 instanceof NativeJsonDomValue))
      invalid36(path + " must be a " + (nonempty15 ? "non-empty " : "") + "string.");
    const read7 = node3.tryGetValue(nativeJsonDomTypes.string);
    if (!read7.success || nonempty15 && (read7.value === null || isBuilderWhitespace(read7.value)))
      invalid36(path + " must be a " + (nonempty15 ? "non-empty " : "") + "string.");
  }
  Number(node3, path, allowed2) {
    if (!(node3 instanceof NativeJsonDomValue))
      invalid36(path + " has an unsupported value.");
    const read7 = node3.tryGetValue(nativeJsonDomTypes.int32);
    if (!read7.success || !allowed2.includes(read7.value))
      invalid36(path + " has an unsupported value.");
  }
};
export { NativeServicePortalResourceConstants, NativeServicePortalDefinitionValidator, NativeDesignPlanAgentTypes, NativeAppExecutionPlan, nativeServicePortalUpdateChanges, NativeServicePortalListFormsResource, NativeServicePortalChanges, NativeDataListDesignPlanProgressCore, NativeServicePortalBasicConflictException, NativeServicePortalVerifiedResourceChange, NativeBusinessChatDomains, resolveNativeAppPlanRequirements, requireNativeWorkflowNodeReference, findNativeWorkflowNodeGraphElement, getNativeWorkflowNodeExpressionKind, NativeWorkflowNodeExpressionKind, nativeWorkflowNodeReferenceJsonType, nativeExpressionResourcePaths, nativeExpressionCurrentTaskLabels, getNativeExpressionSnapshotJson, getNativeExpressionSchema, getNativeExpressionSampleIndex, getNativeExpressionDefaultSample, getNativeExpressionEmailDefaultSample, nativeExpressionSampleSupportsScope, buildNativeExpressionCompactSampleIndex, tryBuildNativeExpressionNestedReference, buildNativeExpressionCompactCatalog, normalizeNativeWorkflowNodeExpressionSchemaPath, resolveNativeWorkflowNodeExpressionOwner, isNativeWorkflowTaskAssignmentExpressionPath, formatNativeWorkflowTaskAssignmentTitle, normalizeNativeWorkflowNodeValidationSchema, findNativeWorkflowNodeMarkedPaths, readNativeWorkflowNodeBuildContract, nativeWorkflowNodeExpressionKindName, nativeWorkflowNodeExpressionKindMode, isNativeWorkflowNodeExpressionPathAllowed, nativeDesignPlanAgentTypesAll, NativeAppConfigurationDraft, NativePlanChildDraft, NativePlanNodeDraft, validateNativeAkAgentTemperatureValue, createNativePlanDraftJsonTypes, nativePlanDraftSourceDescriptions, NativeDesignPlanRevisionBaseline, createNativeDesignPlanRevisionBaselineJsonType, NativeDesignPlanRevisionInputs, NativeBusinessResourceBaselineCore, assignNativeBusinessResourceBaseline, NativeAppComponentPermissionOutcome, nativeAppComponentPermissionOutcomeJsonType, NativeServicePortalSavedObject, NativeServicePortalExecutionResult, nativeServicePortalVerifiedResourceChangeJsonType, createNativeServicePortalExecutionResultJsonTypes, requiredNativeDesignPlanExecutionNodes, readNativeServicePortalUserFormChanges, nativeSingleNodeInputHashJsonType, nativeSingleNodeExecutionInstructions, parseNativeNotificationCategoryId, readNativeNotificationCreationString, readNativeNotificationCreationInt, cloneNativeNotificationCreationObject, resolveNativeNotificationCreationRequest, createNativeNotificationTitle, normalizeNativeNotificationCreationRules, findNativeNotificationWorkflowTrigger, normalizeNativeNotificationCreationReceiver, readNativeNotificationMailSettingsResult, evaluateNativeNotificationMailSettingsResponse, NativeWorkflowNodeConsumedVariable, nativeWorkflowNodeConsumedVariableJsonType, nativeWorkflowNodeConsumedVariableType, NativeWorkflowNodeGraphDefinitionValue, nativeWorkflowNodeGraphDefinitionType, nativeWorkflowNodeElementReferenceJsonType, nativeWorkflowNodeDelegationFailureJsonType, nativeWorkflowNodeFormulaArtifactJsonType, nativeWorkflowNodeFormulaCacheEntryJsonType, nativeWorkflowNodeFormulaCacheRequestJsonType, nativeWorkflowNodeExpressionArtifactJsonType, nativeWorkflowNodeExpressionCacheEntryJsonType, nativeWorkflowNodeExpressionCacheRequestJsonType, nativeWorkflowNodeReferencesJsonType, nativeWorkflowNodeExpressionOwnerJsonType, nativeWorkflowNodeStateJsonType, resolveNativeWorkflowNodeRequest, requireNativeWorkflowNodeRequest, resolveNativeWorkflowNodeConsumedVariables, buildNativeWorkflowNodeElementIndex, initializeNativeWorkflowNodeState, buildNativeWorkflowNodeReferences, serializeNativeWorkflowNodeReferences, buildNativeWorkflowNodeModelState, parseNativeWorkflowNodeGraph, getNativeWorkflowNodeGraphNodes, resolveNativeScheduledTimeZone, buildNativeScheduledSettingsContract, evaluateNativeScheduledSettings, nativeServicePortalObjectCloneOptions, NativeServicePortalObjectSupport, NativeServicePortalInfo, createNativeServicePortalChangesJsonType, createNativeServicePortalInfoJsonType, createNativePortalDataListObjectJsonTypes, NativeServicePortalGroupConstants, NativeServicePortalInfoProjection, NativeServicePortalImagePolicy, NativeServicePortalPermissionCreation, NativeServicePortalUpdateValidator };
