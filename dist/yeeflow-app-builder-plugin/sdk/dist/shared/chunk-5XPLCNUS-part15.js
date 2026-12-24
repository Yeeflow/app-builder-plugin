import "./chunk-5XPLCNUS-part14.js";
import { assertJson, exact, int64, requireValue, contentDigest, canonicalJson, nativeLayoutResources, object, requireFixedResource, NativeJsonDocument, ProtocolError, ordinalIgnoreCaseKey, NativeJsonValueError, isBuilderWhitespace, parseNativeGuid, NativeJsonElement, trimBuilderWhitespace, NativeChildRuntimeError, NativeDirectFormulaBuildError, NativeJsonParseError, NativeSchemaBuildError } from "./chunk-5XPLCNUS-part0.js";
import { configureLayout, candidate, normalizeNativeFilterCurrentElement, readNativeFilterNodesJson, writeNativeFilterNodesJson, nativeFilterJsonOptions, nativeFilterPlanJsonType, LAYOUT_CONTRACTS, layoutResources } from "./chunk-5XPLCNUS-part8.js";
import { configureRowColors, anyNativeListSequence, filterSequence, nativeDataListInfoDefinitionJsonType, nativeDataListFieldDefinitionJsonType, normalizeNativeDataListInfoDefinition, normalizeNativeDataListFieldDefinition, getNextNativeDataListFieldIndex, createNativeDataListFieldName, NativeReportNullReferenceError, normalizeNativeDataListFieldRules, createCompleteNativeReportTitle, createCompleteNativeReportBackingFields, nativeDataListMetadataJsonTypes } from "./chunk-5XPLCNUS-part11.js";
import { compileNativeJsonSchemaRaw } from "./chunk-5XPLCNUS-part3.js";
import { FilterSourceError, nativeDataFilterOperatorDefinitions, nativeFilterFiniteNumber, NativeFilterNullReferenceError, filterStaticValueCategory, filterFieldOperatorCapabilities, nativeJsonNodeDeepEquals, filterScalarTextTypes, filterReferenceTypes, filterNumericTypes, filterDateTypes, nativeFilterBoolean, parseNativeInvariantDate, compiledViewFilterValidation, isNativeDataFilterOperator, nativeDataFilterRequiresRightOperand, AkAgentInitializationError, nativeNodeObject, cloneNativeJsonNode, writeNativeJsonNode } from "./chunk-5XPLCNUS-part4.js";
import { serializeNativeJson, deserializeNativeJson, hasNativeFormText, NativeJsonSerializerError, requireFormMutation, FormMutationError, trimNativeFormText, resolveNativeJsonSerializerPolicy } from "./chunk-5XPLCNUS-part6.js";
import { NativeJsonDomNode, NativeJsonDomArray, NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomObject, readFormPropertyResource, nativeFormTryString, nativeFormParse, nativeFormObject, isNativeFormNull, nativeFormLiteral, nativeFormArray, nativeFormObjectProperty, nativeFormArrayProperty, nativeFormFind, cloneNativeFormNode, nativeFormFindById, nativeFormPointerSet, serializeNativeFormDefinition } from "./chunk-5XPLCNUS-part7.js";
import { nativeFormulaWorkflowName } from "./chunk-5XPLCNUS-part9.js";
import { writeNativeAkAgentDefinition, readNativeAkAgentDefinition, serializeCompleteNativeAkAgentNodeValue, withNativeAkAgentDefinition, nativeAkAgentNullReference, updateCompleteNativeAkAgentComponent, initializeCompleteNativeAkAgentComponent, validateCompleteNativeAkAgentArtifact, NativeAkAgentDefinitionError, NativeAkAgentArtifactSchemaError, NativeAkAgentListComponentSettingsError } from "./chunk-5XPLCNUS-part13.js";
import { getNativeSchemaListDetails } from "./chunk-5XPLCNUS-part2.js";


// dist/core/domains/list/view-layout-update.js
function prepareViewLayoutUpdate(input2, resources3) {
  assertJson(input2);
  exact(input2, ["target", "baseline", "baselineEvidence", "context", "change"], [], "layoutUpdate");
  const { target: target6, baseline, context: context3, change } = input2;
  exact(target6, ["applicationId", "listId", "objectId", "listType"], [], "target");
  int64(target6.applicationId);
  int64(target6.listId);
  int64(target6.objectId);
  requireValue(baseline.LayoutID === target6.objectId && (baseline.ListID === void 0 || baseline.ListID === target6.listId), "ViewOwnerMismatch", "baseline");
  exact(input2.baselineEvidence, ["source", "complete", "contentHash"], [], "baselineEvidence");
  requireValue(["HostRead", "McpRead"].includes(input2.baselineEvidence.source) && input2.baselineEvidence.complete === true && input2.baselineEvidence.contentHash === contentDigest(canonicalJson(baseline)), "BaselineHashMismatch", "baselineEvidence");
  exact(context3, ["fields", "layouts", "viewIndex"], ["appCategory"], "context");
  requireValue(Array.isArray(context3.fields) && Array.isArray(context3.layouts) && Array.isArray(context3.viewIndex) && context3.layouts.filter((layout2) => layout2.LayoutID === target6.objectId).length === 1 && canonicalJson(context3.layouts.find((layout2) => layout2.LayoutID === target6.objectId)) === canonicalJson(baseline), "IncompleteLayoutContext", "context");
  const schemaPath2 = nativeLayoutResources(baseline.Type).schema;
  const schema4 = object(JSON.parse(requireFixedResource(resources3, schemaPath2, "Schema").content), "layoutMetadata");
  requireValue(schema4.type === baseline.Type, "LayoutMetadataMismatch", schemaPath2);
  let definition2;
  if (change.kind === "Settings") {
    exact(change, ["kind", "settings"], ["title", "isDefault"], "change");
    if (Object.hasOwn(change, "title"))
      requireValue(typeof change.title === "string", "InvalidLayoutTitle", "title");
    if (Object.hasOwn(change, "isDefault"))
      requireValue(typeof change.isDefault === "boolean", "InvalidDefaultView", "isDefault");
    const result3 = configureLayout({
      operation: "update",
      settings: change.settings,
      ...change.title === void 0 ? {} : { title: change.title },
      ...change.isDefault === void 0 ? {} : { isDefault: change.isDefault }
    }, { ...context3, listType: target6.listType, existing: baseline, resources: resources3 });
    requireValue(result3.formulas.length === 0, "LayoutFormulaPending", "change.settings");
    definition2 = result3.definition;
  } else {
    requireValue(change.kind === "RowColors", "InvalidLayoutChange", "kind");
    exact(change, ["kind", "rowColors", "generatedIds"], [], "change");
    definition2 = configureRowColors(baseline, change.rowColors, context3.fields, target6.listType, context3.layouts, change.generatedIds);
  }
  for (const key2 of ["Read", "Ext2", "Ext3"])
    if (Object.hasOwn(baseline, key2) && !Object.hasOwn(definition2, key2))
      definition2[key2] = structuredClone(baseline[key2]);
  const paths3 = Object.keys(definition2).filter((key2) => baseline[key2] === void 0 || canonicalJson(definition2[key2]) !== canonicalJson(baseline[key2])).map((key2) => "/" + key2);
  const names3 = /* @__PURE__ */ new Set();
  if (change.kind === "RowColors")
    for (const row of change.rowColors)
      for (const condition of row.conditions)
        names3.add(condition.fieldName.trim());
  const add = (value3) => {
    if (typeof value3 === "string")
      names3.add(value3);
    else if (value3 && !Array.isArray(value3) && typeof value3 === "object" && typeof value3.FieldName === "string")
      names3.add(value3.FieldName);
  };
  const view3 = object(definition2.LayoutView, "LayoutView"), ext = object(definition2.Ext1 ?? {}, "Ext1");
  for (const key2 of ["layout", "query", "OtherField"])
    if (Array.isArray(view3[key2]))
      for (const value3 of view3[key2])
        add(value3);
  for (const key2 of ["sort", "Sort"])
    if (Array.isArray(view3[key2]))
      for (const value3 of view3[key2])
        add(object(value3, key2).SortName);
  for (const key2 of ["ColorClass", "TitleField", "ImageField", "SummaryField", "TaskNameField", "StartDateField", "EndDateField", "GroupByField"])
    add(view3[key2]);
  if ([100, 102].includes(definition2.Type))
    for (const value3 of Object.values(object(view3.Columns, "Columns")))
      add(value3);
  for (const key2 of ["TitleField", "CoverField", "CategoryField"])
    add(ext[key2]);
  return candidate({
    objectKind: "View",
    operation: "Update",
    target: target6,
    baseline,
    definition: definition2,
    changedPaths: paths3,
    references: context3.fields.filter((field3) => names3.has(field3.FieldName) && /^[1-9][0-9]*$/.test(field3.FieldID)).map((field3) => ({ id: int64(field3.FieldID), kind: "Field", ownerId: target6.listId })),
    resources: resources3
  });
}

// dist/core/domains/list/native-filter-schema.js
var validators = /* @__PURE__ */ new WeakMap();
function compiledNativeFilterValidation(value3) {
  return validators.get(value3);
}
function compileNativeFilterOutputSchema(schemaText) {
  const compiler = compileNativeJsonSchemaRaw(schemaText, { assertFormats: false });
  const validateJson = (valueText) => {
    const document = new NativeJsonDocument(compiler.evaluateListJson(valueText));
    try {
      const valid = document.rootElement.getProperty("valid").valueKind;
      requireValue(valid === "True" || valid === "False", "InvalidSchemaEvaluation", "valid");
      if (valid === "False")
        throw new ProtocolError("FilterSchemaInvalid", "/filter");
    } finally {
      document.dispose();
    }
  };
  const validator3 = { validateJson };
  validators.set(validator3, validateJson);
  return validator3;
}

// dist/core/domains/list/native-filter-mutation.js
var fieldName3 = (field3) => "FieldName" in field3 ? field3.FieldName : field3.fieldName;
var fieldType = (field3) => "Type" in field3 ? field3.Type : field3.type;
var fieldRules = (field3) => "Rules" in field3 ? field3.Rules : field3.rules;
var NativeFilterClarificationError = class extends FilterSourceError {
  candidates;
  constructor(message2, candidates2 = null) {
    super("NativeFilterClarification", "filter", message2, "Akmii.AIBuilder.Engine.Tools.BuiltIn.Filter.FilterClarificationException");
    this.candidates = candidates2;
  }
  get Candidates() {
    return this.candidates;
  }
};
var names2 = ["Eq", "Leq", "Geq", "Gt", "Lt", "Neq", "IsNull", "IsNotNull", "StartsWith", "In", "Contains", "Me", "ContainsMe", "", "EndsWith", "", "Between", "NotIn", "NotContains"];
var semanticCodes = new Map(nativeDataFilterOperatorDefinitions.map(({ label, code }) => [label, code]));
var codes2 = new Map(nativeDataFilterOperatorDefinitions.map(({ label, code }) => [ordinalIgnoreCaseKey(label), code]));
for (let i = 0; i < names2.length; i++)
  if (names2[i]) {
    codes2.set(ordinalIgnoreCaseKey(names2[i]), String(i));
    codes2.set(String(i), String(i));
  }
function argument2(message2) {
  throw new FilterSourceError("NativeFilterArgument", "filter", message2);
}
function clarification(message2, candidates2) {
  throw new NativeFilterClarificationError(message2, candidates2);
}
function notNull(value3, parameter) {
  if (value3 === null)
    throw new NativeJsonValueError("ArgumentNullException", `Value cannot be null. (Parameter '${parameter}')`);
}
function detached(text58) {
  const document = new NativeJsonDocument(text58);
  try {
    return document.rootElement.clone();
  } finally {
    document.dispose();
  }
}
function serializeRight(value3) {
  return detached(serializeNativeJson(value3, { kind: typeof value3 === "string" ? "string" : "json-element", nullable: true }));
}
function nativeFilterOperator(name) {
  return codes2.get(ordinalIgnoreCaseKey(name)) ?? argument2(`Unsupported filter operator '${name}'.`);
}
function operator(name, options) {
  const p = options.sourcePrimitives;
  if (p === void 0)
    return nativeFilterOperator(name);
  const semantic2 = p.TryGetOrdinalIgnoreCase(semanticCodes, name);
  if (semantic2.Found)
    return semantic2.Value;
  const index3 = names2.findIndex((value3) => value3.length > 0 && p.EqualsOrdinalIgnoreCase(value3, name));
  if (index3 >= 0)
    return p.FormatInt32Invariant(index3);
  const parsed = p.TryParseInt32CurrentCulture(name);
  if (parsed.Success && parsed.Value >= 0 && parsed.Value < names2.length && names2[parsed.Value].length > 0 && name === p.FormatInt32Invariant(parsed.Value))
    return name;
  return argument2(`Unsupported filter operator '${name ?? ""}'.`);
}
function finiteElement(value3, options) {
  const parsed = options.sourcePrimitives?.TryGetDouble(value3);
  return parsed === void 0 ? Number.isFinite(Number(value3.getRawText())) : parsed.Success && Number.isFinite(parsed.Value);
}
function finiteString(value3, options) {
  const parsed = options.sourcePrimitives?.TryParseDouble(value3, "Float", "InvariantCulture");
  return parsed === void 0 ? nativeFilterFiniteNumber(value3) : parsed.Success && Number.isFinite(parsed.Value);
}
function indexOf(list8, node3, options) {
  return options.sourcePrimitives?.IndexOfNode(list8, node3) ?? list8.indexOf(node3);
}
function remove(list8, node3, options) {
  if (options.sourcePrimitives !== void 0)
    options.sourcePrimitives.RemoveNode(list8, node3);
  else {
    const index3 = list8.indexOf(node3);
    if (index3 >= 0)
      list8.splice(index3, 1);
  }
}
var isGroup = (node3) => (node3.Conditions?.length ?? 0) > 0;
function* enumerate2(nodes2) {
  for (const node3 of nodes2) {
    if (node3 === null)
      argument2("A filter node cannot be null.");
    yield { node: node3, list: nodes2, group: null };
    for (const child2 of node3.Conditions ?? []) {
      if (child2 === null)
        argument2("A filter node cannot be null.");
      yield { node: child2, list: node3.Conditions, group: node3.Key };
    }
  }
}
function hasText(value3) {
  return value3 !== null && !isBuilderWhitespace(value3);
}
function normalizeFieldType(type3, environment, primitives) {
  if (type3 === null)
    throw new NativeFilterNullReferenceError();
  const lower2 = primitives !== void 0 ? primitives.LowerInvariant(type3) : type3.split("").map((character) => {
    const code = character.charCodeAt(0);
    if (code < 128)
      return code >= 65 && code <= 90 ? String.fromCharCode(code + 32) : character;
    requireValue(environment?.lowerInvariantCharacter, "DependencyIncomplete", "lowerInvariantCharacter");
    return environment.lowerInvariantCharacter({ value: character });
  }).join("");
  return lower2 === "user" || lower2 === "identity" ? "identity-picker" : lower2;
}
function effectiveType(field3, environment, primitives) {
  if (fieldType(field3) !== "calculated-column")
    return normalizeFieldType(fieldType(field3), environment, primitives);
  if (fieldRules(field3).valueKind === "Object") {
    const result3 = fieldRules(field3).tryGetProperty("calculated_result");
    if (result3?.valueKind === "Object") {
      const value3 = result3.tryGetProperty("type");
      if (value3?.valueKind === "String") {
        const name = value3.getString();
        if (name !== null && name.length > 0 && name !== "calculated-column")
          return normalizeFieldType(name, environment, primitives);
      }
    }
  }
  return clarification(`Calculated field '${fieldName3(field3) ?? ""}' is missing Rules.calculated_result.type.`);
}
function fieldFor2(left, fields2) {
  let found = null;
  for (const field3 of fields2) {
    if (field3 === null)
      throw new NativeFilterNullReferenceError();
    if (fieldName3(field3) !== left)
      continue;
    if (found !== null)
      throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
    found = field3;
  }
  return found ?? clarification(`Field '${left ?? ""}' is not present in the bound data source.`);
}
function resolveNativeLookupFieldName(fields2, reference) {
  const matches7 = /* @__PURE__ */ new Set();
  for (const field3 of fields2) {
    if (field3 === null)
      throw new NativeFilterNullReferenceError();
    if (fieldName3(field3) === reference || "InternalName" in field3 && field3.InternalName === reference)
      matches7.add(fieldName3(field3));
  }
  return matches7.size === 1 ? [...matches7][0] ?? null : null;
}
function resolveLookup(reference, options) {
  if (reference === null || !options.resolveLookupFields || options.fields == null)
    return reference;
  return resolveNativeLookupFieldName(options.fields, reference) ?? clarification(`Field '${reference}' is missing or ambiguous in the bound data source.`);
}
function category2(field3, environment, primitives) {
  const type3 = fieldName3(field3) === "ListDataID" ? "input_number" : effectiveType(field3, environment, primitives);
  const special2 = ["mutiple-metadata", "lookup", "identity-picker", "cost-center-picker", "organization-picker", "location-picker", "tag", "checkbox", "file-upload", "icon-upload", "signer"];
  return special2.includes(type3) ? "string" : filterStaticValueCategory(primitives?.LowerInvariant(type3) ?? type3) ?? clarification(`Static filter field type '${type3}' has no confirmed scalar mapping.`);
}
function allowedOperators(field3, type3) {
  if (fieldName3(field3) === "_Path")
    return [...filterFieldOperatorCapabilities(fieldName3(field3), type3, false, false)];
  const multiple = fieldRules(field3).valueKind === "Object" && fieldRules(field3).tryGetProperty("multiple")?.valueKind === "True", encrypted = fieldRules(field3).valueKind === "Object" && fieldRules(field3).tryGetProperty("encrypt")?.valueKind === "True";
  const result3 = filterFieldOperatorCapabilities(fieldName3(field3), type3, multiple, encrypted);
  return result3 ? [...result3] : clarification(`Field type '${fieldType(field3) ?? ""}' requires an explicit operator capability mapping.`);
}
function nativeFilterEffectiveType(field3, environment) {
  if (field3 === null)
    throw new NativeFilterNullReferenceError();
  return effectiveType(field3, environment);
}
function nativeFilterAllowedOperators(field3, type3) {
  if (field3 === null)
    throw new NativeFilterNullReferenceError();
  return allowedOperators(field3, type3);
}
function setValue2(node3, value3, formulaRef, options) {
  if (["6", "7", "11", "12"].includes(node3.Op ?? "")) {
    if (value3 !== null || formulaRef !== null)
      argument2("This operator does not accept a right operand.");
    return;
  }
  if (formulaRef !== null) {
    if (value3 !== null || options.formulas === null || options.formulas === void 0)
      argument2("A formula requires a validated FormulaAgent reference, never inline tokens.");
    const expression = options.formulas.get(formulaRef);
    if (expression === void 0)
      argument2("A formula requires a validated FormulaAgent reference, never inline tokens.");
    if (node3.Op === "16")
      argument2("Between does not support formulas.");
    node3.Right = expression.clone();
    node3.ShowCus = false;
    return;
  }
  if (value3 === null)
    argument2("A static value is required.");
  if (options.fields !== null && options.fields !== void 0) {
    const field3 = fieldFor2(node3.Left, options.fields), kind3 = category2(field3, options.dateEnvironment, options.sourcePrimitives);
    const check = (scalar6) => {
      if (kind3 === "number" && (scalar6.valueKind !== "Number" || !finiteElement(scalar6, options)) || kind3 === "boolean" && !["True", "False"].includes(scalar6.valueKind) || ["string", "datetime"].includes(kind3) && scalar6.valueKind !== "String")
        argument2(`Static input for '${fieldName3(field3) ?? ""}' must be ${kind3}; supply a typed value before storage serialization.`);
    };
    if (["9", "17"].includes(node3.Op ?? "") && value3.valueKind === "Array")
      for (const item3 of value3.enumerateArray())
        check(item3);
    else if (node3.Op !== "16")
      check(value3);
  }
  let persisted2;
  if (["9", "17"].includes(node3.Op ?? "")) {
    if (value3.valueKind !== "Array")
      argument2("In/NotIn require an array.");
    persisted2 = value3.getRawText();
  } else if (node3.Op === "16") {
    const start = value3.valueKind === "Object" ? value3.tryGetProperty("start") : void 0, end = start !== void 0 ? value3.tryGetProperty("end") : void 0;
    if (start?.valueKind !== "String" || end?.valueKind !== "String")
      argument2("Between requires static {start,end}.");
    persisted2 = start.getString() + "~" + end.getString();
  } else {
    if (["Array", "Object", "Null"].includes(value3.valueKind))
      argument2("A static scalar is required.");
    persisted2 = value3.valueKind === "True" ? "true" : value3.valueKind === "False" ? "false" : options.controlType === "data-list" && value3.valueKind !== "String" ? value3.getRawText() : value3;
  }
  node3.Right = options.sourcePrimitives?.SerializeDefaultRight(persisted2) ?? serializeRight(persisted2);
  node3.ShowCus = true;
}
function update(node3, set2, options) {
  const allowed2 = ["fieldName", "operator", "value", "formulaRef", "pre"];
  if (anyNativeListSequence(set2.enumerateObject(), (property7) => !allowed2.includes(property7.name)))
    argument2("set contains unsupported fields; use semantic fieldName/operator/value/formulaRef/pre.");
  const field3 = set2.tryGetProperty("fieldName");
  if (field3)
    node3.Left = resolveLookup(field3.getString(), options);
  const op = set2.tryGetProperty("operator");
  if (op)
    node3.Op = operator(op.getString() ?? "", options);
  const pre = set2.tryGetProperty("pre");
  if (pre)
    node3.Pre = pre.getString();
  const value3 = set2.tryGetProperty("value"), reference = set2.tryGetProperty("formulaRef");
  if (reference && (reference.valueKind !== "String" || !hasText(reference.getString())))
    argument2("formulaRef must be a non-empty validated reference.");
  if (["6", "7", "11", "12"].includes(node3.Op ?? "")) {
    if (value3 || reference)
      argument2("This operator does not accept a right operand.");
    node3.Right = null;
    node3.ShowCus = null;
  } else if (value3 || reference)
    setValue2(node3, value3 ?? null, reference?.getString() ?? null, options);
}
function matches5(node3, group4, index3, match2, options) {
  return (match2.Key !== null || match2.Left !== null || match2.Op !== null || match2.Right.valueKind !== "Undefined" || match2.GroupKey !== null || match2.Pre !== null || match2.Index !== null) && !(match2.Key === null && (match2.Left !== null || match2.Op !== null || match2.Right.valueKind !== "Undefined") && isGroup(node3)) && (match2.Key === null || node3.Key === match2.Key) && (match2.Left === null || node3.Left === match2.Left) && (match2.Op === null || node3.Op === operator(match2.Op, options)) && (match2.GroupKey === null || group4 === match2.GroupKey) && (match2.Index === null || index3 === match2.Index) && (match2.Pre === null || node3.Pre === match2.Pre) && (match2.Right.valueKind === "Undefined" || (options.sourcePrimitives === void 0 ? nativeJsonNodeDeepEquals(serializeRight(node3.Right), serializeRight(match2.Right)) : NativeJsonDomNode.deepEquals(options.sourcePrimitives.SerializeNullableElementToNode(node3.Right), options.sourcePrimitives.SerializeElementToNode(match2.Right))));
}
function validateField(node3, field3, options) {
  const type3 = fieldName3(field3) === "ListDataID" ? "input_number" : effectiveType(field3, options.dateEnvironment, options.sourcePrimitives), hasRight = !["6", "7", "11", "12"].includes(node3.Op ?? ""), isText = filterScalarTextTypes.includes(type3), isReference = filterReferenceTypes.includes(type3);
  if (!allowedOperators(field3, type3).includes(node3.Op))
    argument2(`Operator '${node3.Op ?? ""}' is incompatible with field '${fieldName3(field3) ?? ""}' of type '${fieldType(field3) ?? ""}'.`);
  if (hasRight && node3.ShowCus === true && (isText || isReference) && node3.Right !== null && node3.Right.valueKind !== "String")
    argument2(`Field '${fieldName3(field3) ?? ""}' requires a string or ID operand.`);
  if (node3.ShowCus === true && ["9", "17"].includes(node3.Op ?? "")) {
    const values3 = new NativeJsonDocument(node3.Right.getString());
    try {
      for (const item3 of values3.rootElement.enumerateArray())
        if ((isText || isReference) && item3.valueKind !== "String" || filterNumericTypes.includes(type3) && (item3.valueKind !== "Number" || !finiteElement(item3, options)))
          argument2(`Collection operands must match field type '${fieldType(field3) ?? ""}'.`);
    } finally {
      values3.dispose();
    }
  }
  if ((filterNumericTypes.includes(type3) || filterDateTypes.includes(type3) || ["boolean", "bool", "switch"].includes(type3)) && hasRight && node3.ShowCus === true && node3.Right !== null && !["9", "17", "16"].includes(node3.Op ?? "")) {
    const scalar6 = node3.Right.valueKind === "String" ? node3.Right.getString() : node3.Right.getRawText();
    if (filterNumericTypes.includes(type3) && !finiteString(scalar6, options) || ["boolean", "bool", "switch"].includes(type3) && !(options.sourcePrimitives?.TryParseBoolean(scalar6) ?? nativeFilterBoolean(scalar6)) || filterDateTypes.includes(type3) && !parseDate(scalar6, options))
      argument2(`Invalid operand for field '${fieldName3(field3) ?? ""}' of type '${fieldType(field3) ?? ""}'.`);
  }
}
function parseDate(text58, options) {
  if (options.sourcePrimitives !== void 0) {
    const result3 = options.sourcePrimitives.TryParseDateTime(text58, "InvariantCulture", "None");
    return result3.Success ? { Kind: "Source", Value: result3.Value } : null;
  }
  requireValue(options.dateEnvironment?.context, "DependencyIncomplete", "nativeDateContext");
  const value3 = parseNativeInvariantDate(text58, options.dateEnvironment);
  return value3 === null ? null : { Kind: "Legacy", Value: value3 };
}
function greaterDate(left, right, options) {
  if (left.Kind === "Source" && right.Kind === "Source")
    return options.sourcePrimitives.DateTimeGreaterThan(left.Value, right.Value);
  if (left.Kind === "Legacy" && right.Kind === "Legacy")
    return BigInt(left.Value.ticks) > BigInt(right.Value.ticks);
  throw new NativeFilterNullReferenceError();
}
function validate(nodes2, fields2, options) {
  const keys = /* @__PURE__ */ new Set();
  if (nodes2.length > 50)
    argument2("At most 50 root conditions are supported.");
  for (const { node: node3, group: group4 } of enumerate2(nodes2)) {
    const key2 = options.sourcePrimitives === void 0 ? node3.Key === null ? null : parseNativeGuid(node3.Key) : options.sourcePrimitives.TryParseGuidCanonical(node3.Key);
    if (key2 === null || keys.has(key2))
      argument2("Filter keys must be unique UUIDs.");
    keys.add(key2);
    if (node3.Pre !== "and" && node3.Pre !== "or")
      argument2("pre must be and/or.");
    if (isGroup(node3)) {
      if (group4 !== null || node3.Conditions.length > 50)
        argument2("Only one level of groups is supported.");
      continue;
    }
    if (!hasText(node3.Left))
      argument2("A leaf requires a field name.");
    const op = operator(node3.Op ?? "", options);
    if (node3.ShowCus === false && op === "16")
      argument2("Between does not support formulas.");
    if (["6", "7", "11", "12"].includes(op)) {
      if (node3.Right !== null && node3.Right.valueKind !== "Null")
        argument2("Operator does not accept a right operand.");
    } else if (node3.ShowCus === false) {
      if (node3.Right?.valueKind !== "Array" || node3.Right.getArrayLength() === 0)
        argument2("A formula must contain tokens.");
    } else {
      if (node3.ShowCus !== true || node3.Right === null)
        argument2("Static right operands require showCus=true and a value.");
      const right = node3.Right;
      if (["8", "10", "14", "18"].includes(op) && right.valueKind !== "String")
        argument2("String operators require string operands.");
      if (["9", "17"].includes(op) && (right.valueKind !== "String" || (options.sourcePrimitives === void 0 ? detached(right.getString()).valueKind !== "Array" : !(options.sourcePrimitives.ParseJsonNode(right.getString()) instanceof NativeJsonDomArray))))
        argument2("In/NotIn must persist a JSON array string.");
      if (op === "16") {
        const parts2 = right.valueKind === "String" ? right.getString().split("~") : [], start = parts2.length === 2 ? parseDate(parts2[0], options) : null, end = start ? parseDate(parts2[1], options) : null;
        if (!start || !end || greaterDate(start, end, options))
          argument2("Between requires an ordered date/time interval start~end.");
      }
    }
    if (fields2 !== null && fields2 !== void 0)
      validateField(node3, fieldFor2(node3.Left, fields2), options);
  }
}
function applyNativeFilterCore(current, plan, options, outputValidation) {
  notNull(plan, "plan");
  notNull(plan.Unresolved, "plan.Unresolved");
  notNull(plan.Conditions, "plan.Conditions");
  notNull(plan.Changes, "plan.Changes");
  if (plan.Unresolved.length)
    clarification(plan.Unresolved.map((value3) => value3 ?? "").join("; "));
  const normalized = current === null || current.valueKind === "Null" ? { nodes: [], json: null, allocatedKeys: [] } : normalizeNativeFilterCurrentElement(current, options.fixedKeys, options.sourcePrimitives?.NewGuidString.bind(options.sourcePrimitives), options.nodeCodec, options.sourcePrimitives?.TryParseGuidCanonical.bind(options.sourcePrimitives));
  let nodes2 = normalized.json === null ? [] : (options.nodeCodec === void 0 ? readNativeFilterNodesJson(normalized.json) : options.nodeCodec.ReadNodes(normalized.json)) ?? argument2("Existing filter must be an array or null.");
  const allocatedKeys = [...normalized.allocatedKeys], originalGroups = new Set(nodes2.filter((node3) => node3 !== null && isGroup(node3)).map((node3) => node3.Key));
  const nextKey = () => {
    const key2 = options.sourcePrimitives?.NewGuidString() ?? options.fixedKeys[allocatedKeys.length];
    requireValue(typeof key2 === "string", "FixedKeysExhausted", "fixedKeys");
    allocatedKeys.push(key2);
    return key2;
  };
  const build = (inputs, depth) => {
    if (inputs.length > 50)
      argument2("At most 50 conditions per level are supported.");
    return inputs.map((input2) => {
      if (input2 === null)
        argument2("A semantic condition cannot be null.");
      const node3 = { Key: nextKey(), Pre: input2.Pre, Left: null, Op: null, Right: null, ShowCus: null, Conditions: null, Extra: null };
      if (input2.Conditions !== null) {
        if (depth > 0 || input2.Conditions.length === 0)
          argument2("Groups must contain leaves and cannot be nested.");
        if (input2.FieldName !== null || input2.Operator !== null || input2.Value !== null || input2.FormulaRef !== null)
          argument2("Semantic groups cannot also contain leaf operands.");
        node3.Conditions = build(input2.Conditions, depth + 1);
      } else {
        node3.Left = resolveLookup(input2.FieldName, options);
        node3.Op = operator(input2.Operator ?? "", options);
        setValue2(node3, input2.Value, input2.FormulaRef, options);
      }
      return node3;
    });
  };
  let operation = plan.Operation, expected2 = options.mode === "modify" ? "update" : options.mode === "auto" ? operation : options.mode;
  if (operation === "add")
    operation = "append";
  if (expected2 === "modify")
    expected2 = "update";
  if (options.mode !== "auto" && operation !== expected2 && !(options.mode === "modify" && (operation === "move" || operation === "updateGroup")) && !(operation === "clear" && (options.mode === "delete" || options.mode === "replace" || options.mode === "modify")))
    argument2("mode conflicts with the requested plan operation.");
  switch (operation) {
    case "create":
      if (nodes2.length)
        clarification("Filter already exists; specify replace to overwrite it.");
      nodes2 = build(plan.Conditions, 0);
      break;
    case "replace":
      nodes2 = build(plan.Conditions, 0);
      break;
    case "append":
      nodes2.push(...build(plan.Conditions, 0));
      break;
    case "clear":
      nodes2.length = 0;
      break;
    case "update":
    case "delete":
    case "move":
    case "updateGroup":
      if (!plan.Changes.length)
        argument2("A mutation requires changes.");
      for (const change of plan.Changes) {
        if (change === null || change.Match === null)
          argument2("Each change requires a match object.");
        const match2 = { ...change.Match, Left: resolveLookup(change.Match.Left, options) };
        const found = [...filterSequence(enumerate2(nodes2), (item3) => matches5(item3.node, item3.group, indexOf(item3.list, item3.node, options), match2, options))];
        if (!found.length)
          clarification("No matching filter condition was found.");
        if (found.length > 1 && !(operation === "delete" && change.All))
          clarification("Multiple filter conditions match; specify a key.", found.map((item3) => item3.node));
        for (const item3 of found) {
          if (operation === "delete") {
            remove(item3.list, item3.node, options);
            continue;
          }
          if (operation === "move") {
            let target6 = nodes2;
            if (change.GroupKey !== null) {
              const groups = [...filterSequence(nodes2, (node3) => {
                if (node3 === null)
                  throw new NativeFilterNullReferenceError();
                return node3.Key === change.GroupKey && isGroup(node3);
              })];
              if (groups.length > 1)
                throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
              target6 = groups[0]?.Conditions ?? argument2("Destination group does not exist.");
            }
            if (isGroup(item3.node) && target6 !== nodes2)
              argument2("Groups cannot be nested.");
            remove(item3.list, item3.node, options);
            const index3 = change.Index ?? argument2("move requires index.");
            if (index3 < 0 || index3 > target6.length)
              argument2("Move index is outside the target list.");
            target6.splice(index3, 0, item3.node);
            continue;
          }
          const set2 = change.Set;
          if (set2 === null || set2.valueKind !== "Object")
            argument2("update requires a set object.");
          if (isGroup(item3.node)) {
            if (operation !== "updateGroup")
              argument2("Use updateGroup for a condition group.");
            for (const property7 of set2.enumerateObject())
              if (property7.name !== "pre")
                argument2("updateGroup changes pre; edit children by their keys.");
            const pre = set2.tryGetProperty("pre");
            if (pre)
              item3.node.Pre = pre.getString();
            continue;
          }
          if (operation === "updateGroup")
            argument2("updateGroup requires a group target.");
          update(item3.node, set2, options);
        }
        for (let i = 0; i < nodes2.length; ) {
          const node3 = nodes2[i];
          if (node3 === null)
            throw new NativeFilterNullReferenceError();
          if (node3?.Conditions?.length === 0 && originalGroups.has(node3.Key))
            nodes2.splice(i, 1);
          else
            i++;
        }
      }
      break;
    default:
      argument2(`Unsupported plan operation '${operation ?? ""}'.`);
  }
  validate(nodes2, options.fields, options);
  const json6 = options.nodeCodec?.WriteNodes(nodes2) ?? writeNativeFilterNodesJson(nodes2);
  const validateOutput = outputValidation();
  try {
    validateOutput(json6);
  } catch (error2) {
    if (error2 instanceof ProtocolError)
      argument2("Data Filter output failed structural Schema validation.");
    throw error2;
  }
  validate(options.nodeCodec === void 0 ? readNativeFilterNodesJson(json6) : options.nodeCodec.ReadNodes(json6), null, options);
  return { nodes: nodes2, json: json6, allocatedKeys };
}
function applyNativeFilter(current, plan, options) {
  return applyNativeFilterCore(current, plan, options, () => {
    const validateSchema = compiledViewFilterValidation(options.outputSchema);
    requireValue(validateSchema, "DependencyIncomplete", "filterOutputSchema");
    return (json6) => validateSchema(JSON.parse(json6));
  });
}
function applyNativeFilterRawSchema(current, plan, options) {
  return applyNativeFilterCore(current, plan, options, () => {
    const validateSchema = compiledNativeFilterValidation(options.outputSchema);
    requireValue(validateSchema, "DependencyIncomplete", "filterOutputSchema");
    return validateSchema;
  });
}
function validateNativeFilterOutputRawSchema(value3, outputSchema, fields2 = null, dateEnvironment) {
  const validateSchema = compiledNativeFilterValidation(outputSchema);
  requireValue(validateSchema, "DependencyIncomplete", "filterOutputSchema");
  try {
    validateSchema(value3.getRawText());
  } catch (error2) {
    if (error2 instanceof ProtocolError)
      argument2("Data Filter output failed structural Schema validation.");
    throw error2;
  }
  validate(readNativeFilterNodesJson(value3.getRawText()), fields2, { mode: "auto", controlType: "filter", fixedKeys: [], ...dateEnvironment === void 0 ? {} : { dateEnvironment } });
}
function createNativeFilterMutationOutputSchema(p) {
  return p.CreateLazy(() => {
    const stream = p.GetManifestResourceStream("Akmii.AIBuilder.Engine.Resources.DataFilterSchema.json");
    if (stream === null)
      throw new NativeJsonValueError("InvalidOperationException", "Embedded Data Filter Schema is missing.");
    try {
      const reader = p.CreateStreamReader(stream);
      try {
        return p.FromText(p.ReadToEnd(reader), { SchemaRegistry: p.NewSchemaRegistry() });
      } finally {
        p.DisposeReader(reader);
      }
    } finally {
      p.DisposeStream(stream);
    }
  });
}
var NativeFilterMutationEngine = class {
  OutputSchema;
  Schemas;
  Primitives;
  Codec;
  constructor(OutputSchema, Schemas, Primitives, Codec) {
    this.OutputSchema = OutputSchema;
    this.Schemas = Schemas;
    this.Primitives = Primitives;
    this.Codec = Codec;
  }
  Context(mode = "auto", controlType2 = "filter", formulas = null, fields2 = null) {
    return { mode, controlType: controlType2, fixedKeys: [], formulas, fields: fields2, sourcePrimitives: this.Primitives, nodeCodec: this.Codec };
  }
  Op(name) {
    return operator(name, this.Context());
  }
  EffectiveType(field3) {
    if (field3 === null)
      throw new NativeFilterNullReferenceError();
    return effectiveType(field3, void 0, this.Primitives);
  }
  AllowedOperators(field3, type3) {
    if (field3 === null)
      throw new NativeFilterNullReferenceError();
    return allowedOperators(field3, type3);
  }
  NormalizeCurrent(value3) {
    return detached(normalizeNativeFilterCurrentElement(value3, [], () => this.Primitives.NewGuidString(), this.Codec, (value4) => this.Primitives.TryParseGuidCanonical(value4)).json);
  }
  Validate(nodes2, fields2) {
    if (nodes2 === null)
      throw new NativeFilterNullReferenceError();
    validate(nodes2, fields2, this.Context());
  }
  ValidateOutput(value3, fields2 = null) {
    if (!this.Schemas.IsValid(this.Schemas.Evaluate(this.OutputSchema.Value, value3)))
      argument2("Data Filter output failed structural Schema validation.");
    this.Validate(this.Codec.ReadNodes(value3.getRawText()), fields2);
  }
  Apply(current, plan, mode, controlType2, formulas = null, fields2 = null) {
    const result3 = applyNativeFilterCore(current, plan, this.Context(mode, controlType2, formulas, fields2), () => (json6) => {
      if (!this.Schemas.IsValid(this.Schemas.Evaluate(this.OutputSchema.Value, new NativeJsonElement(json6))))
        argument2("Data Filter output failed structural Schema validation.");
    });
    return detached(result3.json);
  }
};

// dist/core/domains/list/native-layout-definition.js
var nativeDataListLayoutDefinitionJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.DataListLayoutDefinition",
  extensionData: "AdditionalProperties",
  members: [
    { name: "LayoutId", jsonName: "LayoutID", type: { kind: "string" }, required: true },
    { name: "Type", type: { kind: "int32" } },
    { name: "Title", type: { kind: "string" }, defaultValue: "", ignore: "never" },
    { name: "LayoutView", type: { kind: "json-element" } },
    { name: "IsDefault", type: { kind: "boolean" } },
    { name: "IsItemPerm", type: { kind: "boolean" } },
    { name: "Read", type: { kind: "json-element", nullable: true }, ignore: "null" },
    { name: "Ext1", type: { kind: "json-element", nullable: true } },
    { name: "Ext2", type: { kind: "json-element", nullable: true } },
    { name: "Ext3", type: { kind: "json-element", nullable: true } }
  ]
};
function normalizeNativeDataListLayoutDefinition(value3) {
  if (value3)
    value3.AdditionalProperties ??= /* @__PURE__ */ new Map();
  return value3;
}
function readNativeDataListLayoutDefinition(text58) {
  return normalizeNativeDataListLayoutDefinition(deserializeNativeJson(text58, nativeDataListLayoutDefinitionJsonType, "context"));
}
function writeNativeDataListLayoutDefinition(value3) {
  return serializeNativeJson(value3, nativeDataListLayoutDefinitionJsonType, "context");
}
function withNativeDefaultViewTitle(value3) {
  return hasNativeFormText(value3.Title) ? value3 : { ...value3, Title: "All Items" };
}

// dist/core/domains/list/native-filter-metadata-context.js
var NativeFilterHostException = class extends Error {
  exceptionType;
  constructor(exceptionType, message2, options) {
    super(message2, options);
    this.exceptionType = exceptionType;
  }
};
function nativeFilterExceptionType(error2) {
  if (error2 instanceof NativeFilterHostException || error2 instanceof NativeJsonValueError)
    return error2.exceptionType.replace(/^System\./, "");
  if (error2 instanceof Error && "exceptionType" in error2 && typeof error2.exceptionType === "string")
    return error2.exceptionType.replace(/^System\./, "");
  return null;
}
function nativeFilterExceptionMessage(error2) {
  if (error2 instanceof Error && "sourceMessage" in error2 && typeof error2.sourceMessage === "string")
    return error2.sourceMessage;
  return error2 instanceof Error ? error2.message : String(error2);
}
var text11 = { kind: "string" };
var item2 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Filter.FilterMetadataContext+QueryItem",
  constructorParameters: true,
  members: ["Id", "CategoryId", "Name", "Code"].map((name) => ({ name, type: text11 }))
};
var response = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Filter.FilterMetadataContext+QueryResult",
  constructorParameters: true,
  members: [
    { name: "Success", type: { kind: "boolean" } },
    { name: "Truncated", type: { kind: "boolean", nullable: true } },
    { name: "TotalCount", type: { kind: "int32", nullable: true } },
    { name: "Items", type: { kind: "array", element: item2 } }
  ]
};
var readText = (node3, key2) => {
  const value3 = node3.tryGetProperty(key2);
  return value3?.valueKind === "String" ? value3.getString() : null;
};
function readNativeFilterCheckpointMetadata(checkpoint, listId, source3, categoryId, listSetId) {
  const contents = checkpoint.Messages.flatMap((message2) => message2.Contents), calls = /* @__PURE__ */ new Map();
  for (const content of contents)
    if (content.Kind === "FunctionCall" && content.Name === "execute_tool" && content.Arguments !== null)
      calls.set(content.CallId, content);
  for (const result3 of [...contents].reverse()) {
    if (result3.Kind !== "FunctionResult")
      continue;
    const call = calls.get(result3.CallId);
    if (call === void 0)
      continue;
    const argumentsValue = call.Arguments, input2 = new NativeJsonElement(serializeNativeJson(argumentsValue.value, argumentsValue.type, "context"), { maxDepth: 224 }), name = input2.tryGetProperty("toolName");
    let args = input2.tryGetProperty("arguments");
    if (name === void 0 || args?.valueKind !== "Object")
      continue;
    let query;
    if (name.getString() === "query_metadata") {
      const request = args.tryGetProperty("request");
      if (request !== void 0) {
        const parameters2 = request.valueKind === "Object" ? request.tryGetProperty("parameters") : void 0;
        if (request.valueKind !== "Object" || readText(request, "action") !== "queryItems" || parameters2?.valueKind !== "Object")
          continue;
        query = parameters2;
        args = query;
      } else {
        const value3 = args.tryGetProperty("query");
        if (value3?.valueKind !== "Object")
          continue;
        query = value3;
      }
      if (readText(query, "mode") !== "id")
        continue;
    } else if (name.getString() === "query_metadata_by_category_id")
      query = args;
    else
      continue;
    if (readText(query, "categoryid") !== categoryId || readText(query, "parentid") !== "-1")
      continue;
    const scope = readText(args, "listsetid");
    if (source3 === "0" ? scope !== null : scope === null || isBuilderWhitespace(scope) || scope !== (source3 === "app" ? listSetId : source3))
      continue;
    let parsed;
    const data2 = serializeNativeJson(result3.Result.value, result3.Result.type, "context");
    try {
      parsed = deserializeNativeJson(data2, response, "web");
    } catch (error2) {
      if (["Text.Json.JsonException", "JsonException", "Text.Json.JsonReaderException", "JsonReaderException"].includes(nativeFilterExceptionType(error2) ?? ""))
        continue;
      throw error2;
    }
    const items = parsed?.Items;
    if (parsed?.Success !== true || parsed.Truncated !== false || items == null || parsed.TotalCount !== items.length || items.some((value3) => value3 === null || value3.CategoryId !== categoryId))
      continue;
    return { ListId: listId, Source: source3, CategoryId: categoryId, Items: items.map((value3) => ({ Id: value3.Id, Name: value3.Name, Code: value3.Code })), Name: null };
  }
  return null;
}

// dist/core/domains/list/native-data-filter-configuration.js
var codes3 = new Map(nativeDataFilterOperatorDefinitions.map(({ label, code }) => [label, code]));
var argument3 = (message2) => {
  throw new NativeJsonValueError("ArgumentException", message2);
};
var invalidData2 = (message2) => {
  throw new NativeFilterHostException("System.IO.InvalidDataException", message2);
};
var nonnull = (value3) => {
  if (value3 === null)
    throw new NativeFilterNullReferenceError();
  return value3;
};
function nonempty13(value3, name) {
  if (value3.valueKind !== "String" || isBuilderWhitespace(value3.getString()))
    argument3(`${name} must be a non-empty string.`);
  return trimBuilderWhitespace(value3.getString());
}
function required6(source3, name) {
  const value3 = source3.tryGetProperty(name);
  return value3 === void 0 ? argument3(`${name} is required.`) : nonempty13(value3, name);
}
function logic(source3, name) {
  const value3 = required6(source3, name);
  return value3 === "and" || value3 === "or" ? value3 : argument3(`${name} must be 'and' or 'or'.`);
}
function parseLeaf(node3) {
  const field3 = required6(node3, "field"), requestedOperator = required6(node3, "operator"), op = codes3.get(requestedOperator) ?? requestedOperator;
  if (!isNativeDataFilterOperator(op))
    argument3(`Unsupported Data Filter operator '${requestedOperator}'.`);
  const value3 = node3.tryGetProperty("staticValue"), formulaValue = node3.tryGetProperty("formulaRequirement"), label = node3.tryGetProperty("aiLabel"), description = node3.tryGetProperty("aiDescription"), aiLabel = label === void 0 ? null : nonempty13(label, "aiLabel"), aiDescription = description === void 0 ? null : nonempty13(description, "aiDescription"), operandKinds = (value3 === void 0 ? 0 : 1) + (formulaValue === void 0 ? 0 : 1) + (aiLabel !== null || aiDescription !== null ? 1 : 0);
  if (operandKinds > 1)
    argument3("A Data Filter leaf must use one right-operand mode: staticValue, formulaRequirement, or aiLabel/aiDescription.");
  if (aiLabel === null !== (aiDescription === null))
    argument3("aiLabel and aiDescription must be supplied together.");
  return { Kind: "Leaf", Field: field3, Operator: op, StaticValue: value3?.clone() ?? null, FormulaRequirement: formulaValue === void 0 ? null : nonempty13(formulaValue, "formulaRequirement"), AiLabel: aiLabel, AiDescription: aiDescription };
}
function parseNode(node3) {
  if (node3.valueKind !== "Object")
    argument3("Each Data Filter node must be an object.");
  const conditions = node3.tryGetProperty("conditions"), isGroup2 = conditions !== void 0, hasLeafParts = node3.tryGetProperty("field") !== void 0 || node3.tryGetProperty("operator") !== void 0;
  if (isGroup2 === hasLeafParts)
    argument3("Each Data Filter node must be exactly one leaf or one group.");
  if (isGroup2) {
    if (conditions.valueKind !== "Array" || conditions.getArrayLength() === 0)
      argument3("A Data Filter group requires non-empty conditions.");
    if (conditions.getArrayLength() > 50)
      argument3("A Data Filter group cannot contain more than 50 conditions.");
    const leaves2 = [...conditions.enumerateArray()].map(parseLeaf);
    return { Kind: "Group", Logic: logic(node3, "logic"), Conditions: leaves2 };
  }
  return parseLeaf(node3);
}
function parseNativeDataFilterConfiguration(source3) {
  if (source3 === null || source3.valueKind !== "Object")
    argument3("data_filter_configure requires a configuration object.");
  const selected = nonnull(source3), rootLogic = logic(selected, "logic"), filters = selected.tryGetProperty("filters");
  if (filters?.valueKind !== "Array")
    argument3("configuration.filters must be an array.");
  if (filters.getArrayLength() > 50)
    argument3("configuration.filters cannot contain more than 50 nodes.");
  return { Logic: rootLogic, Filters: [...filters.enumerateArray()].map(parseNode) };
}
var text12 = (value3, hash) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, hash);
function serializeNativeDataFilterStaticValue(op, value3, controlType2, hash) {
  if (op === "9" || op === "17") {
    if (value3.valueKind !== "Array")
      argument3("IN and NOT IN filters require staticValue to be an array.");
    return nonnull(text12(value3.getRawText(), hash));
  }
  if (op === "16") {
    const start = value3.valueKind === "Object" ? value3.tryGetProperty("start") : void 0, end = value3.valueKind === "Object" ? value3.tryGetProperty("end") : void 0;
    if (start?.valueKind !== "String" || end?.valueKind !== "String" || isBuilderWhitespace(start.getString()) || isBuilderWhitespace(end.getString()))
      argument3("BETWEEN filters require staticValue { start, end } with non-empty string values.");
    return nonnull(text12(start.getString() + "~" + end.getString(), hash));
  }
  if (["Array", "Object", "Null"].includes(value3.valueKind))
    argument3("A static Data Filter right operand must be a scalar except for IN, NOT IN, and BETWEEN.");
  if (value3.valueKind === "True" || value3.valueKind === "False")
    return nonnull(text12(value3.valueKind === "True" ? "true" : "false", hash));
  if (controlType2 === "data-list") {
    const serialized = value3.valueKind === "String" ? value3.getString() : value3.valueKind === "Number" ? value3.getRawText() : argument3("A Data List static Data Filter right operand must be a scalar.");
    return nonnull(text12(serialized, hash));
  }
  return nonnull(NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hash));
}
function buildNativeDataFilterConfiguration(nodes2, rootLogic, controlType2, depth, formulas, hash, newGuid, aiComponentMode = false) {
  if (depth > 1)
    argument3("Data Filter groups cannot be nested more than one level for UI compatibility.");
  const filters = new NativeJsonDomArray(void 0, void 0, hash);
  for (let index3 = 0; index3 < nodes2.length; index3++) {
    const node3 = nodes2[index3], pre = index3 === 0 ? "and" : rootLogic;
    if (node3.Kind === "Group") {
      if (depth !== 0)
        argument3("A Data Filter group can contain only leaf conditions.");
      const group4 = new NativeJsonDomObject(void 0, void 0, hash);
      group4.set("key", text12(newGuid(), hash));
      group4.set("pre", text12(pre, hash));
      group4.set("conditions", buildNativeDataFilterConfiguration(node3.Conditions, node3.Logic, controlType2, depth + 1, formulas, hash, newGuid, aiComponentMode));
      filters.add(group4);
      continue;
    }
    if (node3.Kind !== "Leaf")
      invalidData2("Unknown Data Filter request node.");
    const key2 = newGuid(), leaf = new NativeJsonDomObject(void 0, void 0, hash);
    leaf.set("key", text12(key2, hash));
    leaf.set("pre", text12(pre, hash));
    leaf.set("left", text12(node3.Field, hash));
    leaf.set("op", text12(node3.Operator, hash));
    if (!nativeDataFilterRequiresRightOperand(node3.Operator)) {
      if (node3.StaticValue !== null || node3.FormulaRequirement !== null || node3.AiLabel !== null)
        argument3(`Operator '${node3.Operator}' does not accept a right operand.`);
      leaf.set("right", null);
    } else if (node3.AiLabel !== null || node3.AiDescription !== null) {
      if (!aiComponentMode)
        argument3("aiLabel and aiDescription are supported only for AIAgent Query Items filters.");
      if (node3.AiLabel === null || node3.AiDescription === null || node3.StaticValue !== null || node3.FormulaRequirement !== null)
        argument3("AI-generated right operands require aiLabel and aiDescription only.");
      const right = new NativeJsonDomObject(void 0, void 0, hash);
      right.set("Label", text12(node3.AiLabel, hash));
      right.set("Desc", text12(node3.AiDescription, hash));
      leaf.set("right", right);
      leaf.set("showCus", text12("2", hash));
    } else if (node3.FormulaRequirement !== null) {
      if (node3.Operator === "16")
        argument3("Between does not support formulas.");
      leaf.set("right", new NativeJsonDomArray(void 0, void 0, hash));
      leaf.set("showCus", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean, void 0, hash));
      formulas.push({ Key: key2, Field: node3.Field, Operator: node3.Operator, Requirement: node3.FormulaRequirement });
    } else {
      if (node3.StaticValue === null)
        argument3(`Operator '${node3.Operator}' requires staticValue or formulaRequirement.`);
      leaf.set("right", serializeNativeDataFilterStaticValue(node3.Operator, nonnull(node3.StaticValue), controlType2, hash));
      leaf.set("showCus", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, hash));
    }
    filters.add(leaf);
  }
  return filters;
}
function* getNativeDataFilterRequestedFields(nodes2) {
  for (const node3 of nodes2)
    if (node3.Kind === "Leaf")
      yield node3.Field;
    else if (node3.Kind === "Group")
      yield* getNativeDataFilterRequestedFields(node3.Conditions);
}
function nativeDataFilterPlanningInput(node3, pre, hash) {
  const result3 = new NativeJsonDomObject(void 0, void 0, hash);
  result3.set("pre", text12(pre, hash));
  if (node3.Kind === "Leaf") {
    result3.remove("pre");
    result3.set("fieldName", text12(node3.Field, hash));
    result3.set("operator", text12(node3.Operator, hash));
    if (node3.StaticValue !== null)
      result3.set("value", NativeJsonDomNode.parse(node3.StaticValue.getRawText(), void 0, {}, hash));
    if (node3.FormulaRequirement !== null)
      result3.set("formulaRequirement", text12(node3.FormulaRequirement, hash));
    result3.set("pre", text12(pre, hash));
  } else if (node3.Kind === "Group")
    result3.set("conditions", new NativeJsonDomArray(node3.Conditions.map((leaf, index3) => nativeDataFilterPlanningInput(leaf, index3 === 0 ? "and" : node3.Logic, hash)), void 0, hash));
  else
    invalidData2("Unknown filter request node.");
  return result3;
}
function getNativeDataFilterTargetPath(target6) {
  const segments2 = [target6.Property];
  let node3 = target6.Parent;
  while (node3.parent !== null) {
    const parent = node3.parent;
    const segment = parent instanceof NativeJsonDomArray ? String(parent.indexOf(node3)) : [...parent.asObject()].find(([, value3]) => value3 === node3)?.[0];
    if (segment === void 0)
      throw new NativeJsonValueError("InvalidOperationException", "Sequence contains no matching element");
    segments2.push(segment);
    node3 = parent;
  }
  return "/" + segments2.reverse().map((segment) => segment.replaceAll("~", "~0").replaceAll("/", "~1")).join("/");
}
function findNativeDataFilterLeafByKey(nodes2, key2) {
  for (const raw3 of nodes2) {
    if (!(raw3 instanceof NativeJsonDomObject))
      continue;
    if (raw3.get("key")?.getValue("System.String") === key2 && raw3.containsKey("left"))
      return raw3;
    const conditions = raw3.get("conditions");
    if (conditions instanceof NativeJsonDomArray) {
      const found = findNativeDataFilterLeafByKey(conditions, key2);
      if (found !== null)
        return found;
    }
  }
  return null;
}
function readNativeDataFilterControlString(control, name) {
  const value3 = control.get(name), result3 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue("System.String") : null;
  return result3?.success && !isBuilderWhitespace(result3.value) ? result3.value : invalidData2(`Data Filter control must contain non-empty '${name}'.`);
}
function ensureNativeDataFilterDataSource(control, controlType2) {
  const attrs = control.get("attrs")?.asObject() ?? invalidData2("A Data Filter control must contain attrs."), listId = controlType2 === "lookup" ? attrs.get("listid")?.getValue("System.String") : attrs.get("data")?.get("list")?.get("ListID")?.getValue("System.String");
  if (listId == null || isBuilderWhitespace(listId))
    throw new NativeJsonValueError("InvalidOperationException", `${controlType2} requires a data-source ListID before configuring Data Filters.`);
}
function applyNativeDataFilterControl(control, controlType2, filters) {
  const attrs = control.get("attrs")?.asObject() ?? invalidData2("A Data Filter control must contain attrs.");
  if (controlType2 === "lookup") {
    attrs.set("listfilter", filters);
    return;
  }
  const data2 = attrs.get("data")?.asObject() ?? invalidData2(`${controlType2} must contain attrs.data.`);
  data2.set("filter", filters);
}
var buildNativeDataFilterFormulaTask = (formula) => "Build only the expression-editor formula used as a Data Filter right operand. The parent tool already owns the left field and comparison operator; do not reference, infer, or request metadata for them. Construct the formula solely from the following requirement and the inherited trusted workflow context: " + formula.Requirement;

// dist/core/domains/workflow/native-direct-formula.js
var nativeDirectFormulaSourceSchemaPath = "schemas/workflow/formula/direct-source.schema.json";
var nativeDirectFormulaResourceScopes = Object.freeze(["workflow"]);
var nativeDirectFormulaCatalogPath = "schemas/workflow/formula/schema.json";
var referenceType = { kind: "object", name: "System.Object", members: ["type", "exprType", "valueType", "prop", "id", "name"].map((name) => ({ name, type: { kind: "string", nullable: true } })) };
var literalType = { kind: "object", name: "System.Object", members: [{ name: "type", type: { kind: "string" } }, { name: "value", type: { kind: "string", nullable: true } }] };
function token(value3, boolean20 = false) {
  const members2 = (boolean20 ? { ...literalType, members: [literalType.members[0], { name: "value", type: { kind: "boolean" } }] } : "value" in value3 ? literalType : referenceType).members.filter((member8) => Object.hasOwn(value3, member8.name));
  return new NativeJsonElement(serializeNativeJson(value3, { kind: "object", name: "System.Object", members: members2 }, "default"));
}
function notNull2(value3) {
  if (value3 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return value3;
}
function sequence2(value3) {
  if (value3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return value3;
}
function lastFrame(scope, kind3) {
  return [...sequence2(notNull2(scope).Frames)].reverse().find((frame3) => notNull2(frame3).Kind === kind3);
}
var errorType = (error2) => error2 instanceof Error && "exceptionType" in error2 && typeof error2.exceptionType === "string" ? error2.exceptionType.replace(/^System\./, "") : null;
var sourceNotFound = (source3, id11) => new NativeDirectFormulaBuildError("direct_formula_source_not_found", `${source3} '${id11}' is not present in the inherited trusted Context.`);
var sourceAmbiguous = (source3, id11) => new NativeDirectFormulaBuildError("direct_formula_source_ambiguous", `${source3} '${id11}' appears more than once in the inherited trusted Context.`);
var sourceNotAllowed = (source3, id11, scope, contextKind) => new NativeDirectFormulaBuildError("direct_formula_source_not_allowed", `${source3} '${id11}' is not available for Formula scope '${scope}' and context '${contextKind}'.`);
function readRequiredString(source3, propertyName2) {
  const value3 = source3.tryGetProperty(propertyName2), text58 = value3?.valueKind === "String" ? value3.getString() : null;
  if (text58 === null || isBuilderWhitespace(text58))
    throw new NativeDirectFormulaBuildError("direct_formula_source_invalid", `Direct Formula source property '${propertyName2}' must be a non-empty string.`);
  return text58;
}
var tryGetProperty = (source3, first2, second) => source3.tryGetProperty(first2) ?? source3.tryGetProperty(second);
function tryReadString(source3, first2, second) {
  const property7 = tryGetProperty(source3, first2, second), value3 = property7?.valueKind === "String" ? property7.getString() : null;
  return value3 === null || isBuilderWhitespace(value3) ? null : value3;
}
var NativeDirectFormulaBuilder = class {
  contextOperations;
  static SourceSchemaPath = nativeDirectFormulaSourceSchemaPath;
  static ResourceScopes = nativeDirectFormulaResourceScopes;
  constructor(contextOperations) {
    this.contextOperations = contextOperations;
  }
  Build(source3, contextScope, catalog, scope, contextKind) {
    const kind3 = readRequiredString(source3, "kind");
    let built;
    switch (kind3) {
      case "string":
        built = token({ type: "str", value: source3.getProperty("value").getString() });
        break;
      case "number":
        built = this.BuildNumberToken(source3.getProperty("value"));
        break;
      case "boolean":
        built = token({ type: "bool", value: source3.getProperty("value").getBoolean() }, true);
        break;
      case "empty":
        built = token({ type: "str", value: "" });
        break;
      case "workflowVariable":
        built = this.BuildWorkflowVariable(contextScope, catalog, scope, contextKind, readRequiredString(source3, "id"), false);
        break;
      case "workflowListVariable":
        built = this.BuildWorkflowVariable(contextScope, catalog, scope, contextKind, readRequiredString(source3, "id"), true);
        break;
      case "temporaryVariable":
        built = this.BuildContextVariable(contextScope, scope, contextKind, catalog, readRequiredString(source3, "id"), true);
        break;
      case "filterVariable":
        built = this.BuildContextVariable(contextScope, scope, contextKind, catalog, readRequiredString(source3, "id"), false);
        break;
      case "listField":
        built = this.BuildListField(contextScope, scope, contextKind, catalog, readRequiredString(source3, "fieldId"));
        break;
      default:
        throw new NativeDirectFormulaBuildError("direct_formula_source_invalid", `Direct Formula source kind '${kind3}' is not supported.`);
    }
    return new NativeJsonElement(serializeNativeJson([built], { kind: "array", element: { kind: "json-element" }, clrArray: true }, "default"));
  }
  BuildNumberToken(value3) {
    if (value3.valueKind === "Number")
      return token({ type: "num", value: value3.getRawText() });
    if (value3.valueKind === "String")
      return token({ type: "num", value: value3.getString() });
    throw new NativeDirectFormulaBuildError("direct_formula_source_invalid", "A direct number source requires a JSON number or canonical decimal string.");
  }
  BuildWorkflowVariable(contextScope, catalog, scope, contextKind, id11, requireList) {
    let workflow4;
    try {
      workflow4 = this.contextOperations.GetRequiredWorkflowFrame(contextScope);
    } catch (error2) {
      if (["AIExecutionStateException", "JsonException", "JsonReaderException"].includes(errorType(error2) ?? ""))
        throw new NativeDirectFormulaBuildError("direct_formula_context_unavailable", "The inherited Context does not contain authoritative Workflow variables.");
      throw error2;
    }
    const matches7 = sequence2(notNull2(workflow4.Variables).Basic).filter((variable6) => notNull2(variable6).Id === id11), source3 = requireList ? "Workflow list variable" : "Workflow variable";
    if (matches7.length === 0)
      throw sourceNotFound(source3, id11);
    if (matches7.length > 1)
      throw sourceAmbiguous(source3, id11);
    const variable5 = notNull2(matches7[0]), isList = variable5.Type === "list";
    if (isList !== requireList)
      throw new NativeDirectFormulaBuildError("direct_formula_source_type_mismatch", `Workflow variable '${id11}' has type '${variable5.Type ?? ""}', but source kind requires a ${requireList ? "list" : "non-list"} variable.`);
    const built = token({ type: "expr", exprType: "variable", valueType: variable5.Type, id: variable5.Id, name: nativeFormulaWorkflowName(variable5.Name) });
    if (!nativeDirectFormulaMatchesCatalogReference(catalog, built, scope, contextKind))
      throw sourceNotAllowed(source3, id11, scope, contextKind);
    return built;
  }
  BuildContextVariable(contextScope, scope, contextKind, catalog, id11, temporary) {
    const available = this.ReadContextVariableIds(contextScope, scope, temporary), matches7 = available.filter((candidate2) => candidate2 === id11).length, source3 = temporary ? "Temporary variable" : "Filter variable";
    if (matches7 === 0)
      throw sourceNotFound(source3, id11);
    if (matches7 > 1)
      throw sourceAmbiguous(source3, id11);
    const built = token({ type: "expr", exprType: "variable", valueType: "string", id: (temporary ? "__temp_" : "__filter_") + id11, name: id11 });
    if (!nativeDirectFormulaMatchesCatalogReference(catalog, built, scope, contextKind))
      throw sourceNotAllowed(source3, id11, scope, contextKind);
    return built;
  }
  ReadContextVariableIds(contextScope, scope, temporary) {
    if (scope === "dashboard") {
      const frame4 = lastFrame(contextScope, "dashboard"), dashboard2 = frame4 === void 0 ? null : this.contextOperations.GetDashboardFrameData(frame4);
      if (dashboard2 === null)
        return [];
      const variables7 = notNull2(dashboard2.Variables);
      return sequence2(temporary ? variables7.TempVars : variables7.Filter).map((item3) => notNull2(item3).Id);
    }
    if (scope === "list.form") {
      const frame4 = lastFrame(contextScope, "datalist.form"), listForm2 = frame4 === void 0 ? null : this.contextOperations.GetListFormFrameData(frame4);
      if (listForm2 === null)
        return [];
      const variables7 = notNull2(listForm2.Variables);
      return sequence2(temporary ? variables7.TempVars : variables7.Filter).map((item3) => notNull2(item3).Id);
    }
    const frame3 = lastFrame(contextScope, "workflow"), workflow4 = frame3 === void 0 ? null : this.contextOperations.GetWorkflowFrameData(frame3);
    if (workflow4 === null)
      return [];
    const variables6 = notNull2(workflow4.Variables);
    return sequence2(temporary ? variables6.TemporaryVariables : variables6.Filters).map((item3) => notNull2(item3).Id);
  }
  BuildListField(contextScope, scope, contextKind, catalog, fieldId) {
    if (scope === "datareport")
      return this.BuildDataReportField(contextScope, scope, contextKind, catalog, fieldId);
    const data2 = lastFrame(contextScope, "datalist")?.Data, fields2 = data2?.valueKind === "Object" ? tryGetProperty(data2, "fields", "Fields") : void 0;
    if (fields2?.valueKind !== "Array")
      throw new NativeDirectFormulaBuildError("direct_formula_context_unavailable", "The inherited Context does not contain authoritative Data List fields.");
    const matches7 = [...fields2.enumerateArray()].filter((field4) => field4.valueKind === "Object" && tryReadString(field4, "FieldID", "fieldId") === fieldId).map((field4) => field4.clone());
    if (matches7.length === 0)
      throw sourceNotFound("List field", fieldId);
    if (matches7.length > 1)
      throw sourceAmbiguous("List field", fieldId);
    const field3 = matches7[0];
    const requiredMetadata = (first2, second) => {
      const value3 = tryReadString(field3, first2, second);
      if (value3 === null)
        throw new NativeDirectFormulaBuildError("direct_formula_context_invalid", `List field '${fieldId}' is missing Type, FieldName, InternalName, or DisplayName metadata.`);
      return value3;
    };
    const valueType2 = requiredMetadata("Type", "type"), fieldName4 = requiredMetadata("FieldName", "fieldName"), internalName = requiredMetadata("InternalName", "internalName"), displayName = requiredMetadata("DisplayName", "displayName");
    const built = token({ type: "expr", exprType: "list_field", valueType: valueType2, prop: fieldName4, id: internalName, name: "List Fields:" + displayName });
    if (!this.contextOperations.IsListFieldReference(contextScope, built) || !nativeDirectFormulaMatchesCatalogReference(catalog, built, scope, contextKind))
      throw sourceNotAllowed("List field", fieldId, scope, contextKind);
    return built;
  }
  BuildDataReportField(contextScope, scope, contextKind, catalog, fieldId) {
    const references2 = this.contextOperations.BuildContextReferences(contextScope, scope, contextKind);
    const matches7 = [...references2.enumerateArray()].map((reference) => reference.getProperty("token")).filter((built2) => built2.getProperty("id").getString() === fieldId);
    if (matches7.length === 0)
      throw sourceNotFound("Data Report component-output field", fieldId);
    if (matches7.length > 1)
      throw sourceAmbiguous("Data Report component-output field", fieldId);
    const built = matches7[0];
    if (!nativeDirectFormulaMatchesCatalogReference(catalog, built, scope, contextKind))
      throw sourceNotAllowed("Data Report component-output field", fieldId, scope, contextKind);
    return built;
  }
};
function nativeDirectFormulaMatchesCatalogReference(catalog, reference, scope, contextKind = "general") {
  return containsMatching(catalog.getProperty("variableSources"), reference, scope, null, null, null, contextKind);
}
function stringSet2(element18, key2) {
  const values3 = element18.tryGetProperty(key2);
  if (values3?.valueKind !== "Array")
    return null;
  return new Set([...values3.enumerateArray()].filter((item3) => item3.valueKind === "String").map((item3) => item3.getString()));
}
function excludedKinds(element18) {
  const mappings = element18.tryGetProperty("excludedContextKindsByScope");
  if (mappings?.valueKind !== "Object")
    return null;
  const result3 = /* @__PURE__ */ new Map();
  for (const property7 of mappings.enumerateObject()) {
    const name = property7.name;
    const values3 = new Set([...property7.value.enumerateArray()].filter((item3) => item3.valueKind === "String").map((item3) => item3.getString()));
    if (result3.has(name))
      throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: ${name}`);
    result3.set(name, values3);
  }
  return result3;
}
function containsMatching(element18, reference, scope, scopes, kinds, excluded, contextKind) {
  if (element18.valueKind !== "Object")
    return false;
  const effectiveScopes = stringSet2(element18, "scope") ?? scopes, effectiveKinds = stringSet2(element18, "contextKinds") ?? kinds, effectiveExcluded = excludedKinds(element18) ?? excluded;
  if (element18.tryGetProperty("type")?.valueKind === "String" && element18.getProperty("type").getString() === "expr" && (effectiveScopes === null || effectiveScopes.size === 0 || effectiveScopes.has(scope)) && (effectiveKinds === null || effectiveKinds.size === 0 || effectiveKinds.has(contextKind) || ["kanban", "gantt"].includes(contextKind) && effectiveKinds.has("collection")) && !effectiveExcluded?.get(scope)?.has(contextKind) && matchesTemplate(element18, reference))
    return true;
  for (const property7 of element18.enumerateObject())
    if (property7.value.valueKind === "Object" && containsMatching(property7.value, reference, scope, effectiveScopes, effectiveKinds, effectiveExcluded, contextKind))
      return true;
  return false;
}
function matchesTemplate(template, reference) {
  const replacements = /* @__PURE__ */ new Map();
  for (const field3 of ["type", "exprType", "valueType", "id", "name", "key", "ctx", "prop"]) {
    const expected2 = template.tryGetProperty(field3), actual = reference.tryGetProperty(field3);
    if (expected2 !== void 0 !== (actual !== void 0))
      return false;
    if (expected2 === void 0)
      continue;
    if (expected2.valueKind !== "String" || actual.valueKind !== "String" || !matchesTemplateValue(expected2.getString(), actual.getString(), replacements))
      return false;
  }
  return true;
}
function matchesTemplateValue(template, actual, replacements) {
  const placeholders = [...template.matchAll(/\{\{([A-Za-z][A-Za-z0-9]*)\}\}/g)];
  if (placeholders.length === 0)
    return template === actual;
  const escape6 = (value3) => value3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let pattern2 = "^", offset = 0;
  for (const placeholder of placeholders) {
    pattern2 += escape6(template.slice(offset, placeholder.index)) + "([^\n]+?)";
    offset = placeholder.index + placeholder[0].length;
  }
  const match2 = new RegExp(pattern2 + escape6(template.slice(offset)) + "(?=(?:\n)?(?![\\s\\S]))").exec(actual);
  if (match2 === null)
    return false;
  for (let index3 = 0; index3 < placeholders.length; index3++) {
    const name = placeholders[index3][1], value3 = match2[index3 + 1];
    if (replacements.has(name) && replacements.get(name) !== value3)
      return false;
    replacements.set(name, value3);
  }
  return true;
}

// dist/core/native-delegated-intent.js
function findNativeDelegatedPlanIntent(value3, taskKey) {
  if (value3.valueKind === "Object") {
    for (const property7 of value3.enumerateObject()) {
      if (property7.value.valueKind === "Object") {
        const nested2 = findNativeDelegatedPlanIntent(property7.value, taskKey);
        if (nested2 !== void 0)
          return nested2;
      }
      if (property7.value.valueKind !== "Array")
        continue;
      for (const item3 of property7.value.enumerateArray()) {
        if (item3.valueKind !== "Object")
          continue;
        const key2 = item3.tryGetProperty("key");
        if (key2 !== void 0 && key2.getString() === taskKey)
          return item3.clone();
      }
    }
  }
  return void 0;
}
var fallbackType = {
  kind: "object",
  name: "System.Object",
  members: [
    { name: "Title", type: { kind: "string" } },
    { name: "Instructions", type: { kind: "string" } }
  ]
};
function nativeDelegatedTaskInstructions(creation) {
  return new NativeJsonElement(serializeNativeJson({ Title: creation.Task.Title, Instructions: creation.Task.TaskInput }, fallbackType, "default"));
}

// dist/core/domains/workflow/native-delegated-intent.js
function hasNativeNonEmptyControlType(intent3) {
  if (intent3.valueKind !== "Object")
    return false;
  const controlType2 = intent3.tryGetProperty("controlType");
  return controlType2?.valueKind === "String" && !isBuilderWhitespace(controlType2.getString());
}
function tryParseNativeStructuredControlIntent(taskInput) {
  if (taskInput === null || isBuilderWhitespace(taskInput))
    return void 0;
  try {
    const root2 = new NativeJsonElement(taskInput);
    return hasNativeNonEmptyControlType(root2) ? root2.clone() : void 0;
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return void 0;
  }
}
function resolveNativeWorkflowDelegatedIntent(creation) {
  if (creation.PlanDetails !== null && creation.TaskKey !== null && !isBuilderWhitespace(creation.TaskKey)) {
    const intent3 = findNativeDelegatedPlanIntent(creation.PlanDetails, creation.TaskKey);
    if (intent3 !== void 0) {
      if (hasNativeNonEmptyControlType(intent3))
        return intent3;
      return tryParseNativeStructuredControlIntent(creation.Task.TaskInput) ?? intent3;
    }
  }
  return tryParseNativeStructuredControlIntent(creation.Task.TaskInput) ?? nativeDelegatedTaskInstructions(creation);
}
function parseNativeWorkflowDelegatedIntent(intent3) {
  if (intent3.valueKind !== "Object")
    return intent3;
  const instructions = intent3.tryGetProperty("Instructions");
  if (instructions?.valueKind !== "String")
    return intent3;
  try {
    const root2 = new NativeJsonElement(instructions.getString());
    return root2.valueKind === "Object" ? root2.clone() : intent3;
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return intent3;
  }
}
function resolveNativeWorkflowObjectKey(intent3, ...names3) {
  const source3 = parseNativeWorkflowDelegatedIntent(intent3);
  for (const name of names3) {
    const property7 = source3.valueKind === "Object" ? source3.tryGetProperty(name) : void 0;
    const value3 = property7?.valueKind === "String" ? property7.getString() : null;
    const trimmed = value3 === null ? null : trimBuilderWhitespace(value3);
    if (trimmed !== null && !isBuilderWhitespace(trimmed))
      return trimmed;
  }
  return null;
}

// dist/core/domains/list/native-delegated-intent.js
function resolveNativeListDelegatedIntent(creation) {
  if (creation.PlanDetails !== null && creation.TaskKey !== null && !isBuilderWhitespace(creation.TaskKey)) {
    const intent3 = findNativeDelegatedPlanIntent(creation.PlanDetails, creation.TaskKey);
    if (intent3 !== void 0)
      return intent3;
  }
  try {
    const root2 = new NativeJsonElement(creation.Task.TaskInput);
    if (root2.valueKind === "Object" && root2.tryGetProperty("operation")?.valueKind === "String")
      return root2.clone();
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
  }
  return nativeDelegatedTaskInstructions(creation);
}

// dist/core/domains/form-report/native-definition-json.js
var nativeFormReportInfoDefinitionJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.FormReportInfoDefinition",
  members: [
    { name: "Id", jsonName: "ID", type: { kind: "string" }, required: true },
    { name: "DefKey", jsonName: "DefKey", type: { kind: "string" }, required: true },
    { name: "Name", jsonName: "Name", type: { kind: "string" }, required: true },
    { name: "Description", jsonName: "Description", type: { kind: "string" }, defaultValue: "" },
    { name: "Attr", jsonName: "Attr", type: { kind: "string" }, required: true },
    { name: "Settings", jsonName: "Settings", type: { kind: "string" }, required: true }
  ]
};
var nativeFormReportDefinitionJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.FormReportDefinition",
  members: [
    { name: "ListInfo", jsonName: "listInfo", type: nativeDataListInfoDefinitionJsonType, required: true },
    { name: "Fields", jsonName: "fields", type: { kind: "array", element: nativeDataListFieldDefinitionJsonType }, defaultValue: [] },
    { name: "Views", jsonName: "views", type: { kind: "array", element: nativeDataListLayoutDefinitionJsonType }, defaultValue: [] },
    { name: "FormReport", jsonName: "formreport", type: nativeFormReportInfoDefinitionJsonType, required: true }
  ]
};
function readCompleteNativeFormReportDefinition(text58) {
  const value3 = deserializeNativeJson(text58, nativeFormReportDefinitionJsonType, "context");
  if (value3 !== null) {
    normalizeNativeDataListInfoDefinition(value3.ListInfo);
    if (value3.Fields !== null)
      for (const field3 of value3.Fields)
        normalizeNativeDataListFieldDefinition(field3);
    if (value3.Views !== null)
      for (const view3 of value3.Views)
        normalizeNativeDataListLayoutDefinition(view3);
  }
  return value3;
}
function writeCompleteNativeFormReportDefinition(value3) {
  return serializeNativeJson(value3, nativeFormReportDefinitionJsonType, "context");
}

// dist/core/domains/form-report/native-fields.js
function readCompleteNativeFormReportBackingRules(reportField, fieldType2, hashContext, normalizeRoundedTo) {
  const rules3 = reportField.tryGetProperty("Rules");
  if (rules3?.valueKind !== "Object")
    return new NativeJsonElement("{}");
  const sourceType = fieldType2 === "textarea" ? reportField.tryGetProperty("Type") : void 0;
  if (sourceType?.valueKind === "String" && sourceType.getString() === "list")
    return new NativeJsonElement("{}");
  const normalized = NativeJsonDomNode.parse(rules3.getRawText(), void 0, {}, hashContext).asObject();
  if (fieldType2 !== null && ["input_number", "currency", "percent"].includes(fieldType2))
    normalizeRoundedTo(normalized);
  if (fieldType2 === "currency" && normalized.remove(""))
    normalized.set("displayFormat", NativeJsonDomValue.create("symbol", nativeJsonDomTypes.string));
  if (fieldType2 === "organization-picker") {
    const value3 = normalized.get("treeselect");
    if (normalized.remove("treeselect"))
      normalized.set("metadata-treeselect", value3);
  }
  return new NativeJsonElement(normalized.toJsonString("context"), { maxDepth: 224 });
}
function resolveCompleteNativeFormReportFieldType(type3) {
  return ["input_number", "currency", "percent"].includes(type3 ?? "") ? "Decimal" : ["datepicker", "time"].includes(type3 ?? "") ? "Datetime" : type3 === "switch" ? "Bit" : type3 === "metadata" ? "Bigint" : "Text";
}
function createCompleteNativeFormReportFields(settings3, existingFields, nextId, hashContext, normalizeRoundedTo, getNextFieldIndex = getNextNativeDataListFieldIndex, createFieldName = createNativeDataListFieldName) {
  const reportFields = [...settings3.getProperty("Fields").enumerateArray()];
  let requestTitle = null;
  for (const field3 of reportFields)
    if (field3.getProperty("Key").getString() === "RequestTitle") {
      requestTitle = field3;
      break;
    }
  const existingTitle = existingFields?.find((field3) => {
    if (field3 === null)
      throw new NativeReportNullReferenceError();
    return field3.FieldName === "Title";
  });
  const title = existingTitle ? {
    ...existingTitle,
    DisplayName: requestTitle?.getProperty("Label").getString() ?? existingTitle.DisplayName,
    Rules: normalizeNativeDataListFieldRules(requestTitle ? readCompleteNativeFormReportBackingRules(requestTitle, null, hashContext, normalizeRoundedTo) : existingTitle.Rules)
  } : createCompleteNativeReportTitle(nextId, "RequestTitle", requestTitle?.getProperty("Label").getString() ?? "Request title", requestTitle ? readCompleteNativeFormReportBackingRules(requestTitle, null, hashContext, normalizeRoundedTo) : new NativeJsonElement("{}"));
  function* outputFields() {
    for (const field3 of reportFields) {
      if (field3.getProperty("Key").getString() === "RequestTitle")
        continue;
      const type3 = field3.getProperty("L_Type").getString();
      yield {
        InternalName: field3.getProperty("Key").getString(),
        DisplayName: field3.getProperty("Label").getString(),
        Type: type3,
        FieldType: resolveCompleteNativeFormReportFieldType(type3),
        Rules: readCompleteNativeFormReportBackingRules(field3, type3, hashContext, normalizeRoundedTo)
      };
    }
  }
  return createCompleteNativeReportBackingFields(nextId, title, outputFields(), existingFields, getNextFieldIndex, createFieldName);
}

// dist/core/domains/form-report/native-input-schema.js
var nativeFormReportDefinitionSchemaPath = "schemas/workflow/formreport/schema.json";
var NativeFormReportConfigurationError = class extends Error {
  exceptionType = "AIBuilderConfigurationException";
};
var string14 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
function allowToolOwnedFilterKeys(node3) {
  if (node3 instanceof NativeJsonDomObject) {
    const properties3 = node3.get("properties"), key2 = properties3 instanceof NativeJsonDomObject ? properties3.get("key") : null;
    if (properties3 instanceof NativeJsonDomObject && key2 instanceof NativeJsonDomObject && properties3.containsKey("pre") && properties3.containsKey("op")) {
      key2.set("description", string14("Tool-owned condition UUID. Omit for new conditions; preserve a loaded key on update. The Tool generates missing IDs and normalizes UUID formatting."));
      const required12 = node3.get("required");
      if (required12 instanceof NativeJsonDomArray) {
        const matches7 = [];
        for (const item3 of required12)
          if (item3?.getValue("System.String") === "key")
            matches7.push(item3);
        for (const item3 of matches7)
          required12.remove(item3);
      }
    }
    for (const child2 of [...node3.values])
      allowToolOwnedFilterKeys(child2);
  } else if (node3 instanceof NativeJsonDomArray)
    for (const child2 of node3)
      allowToolOwnedFilterKeys(child2);
}
function buildCompleteNativeFormReportInputSchema(resultSchemaJson, hashContext) {
  if (resultSchemaJson === null)
    throw new NativeFormReportConfigurationError(`FormReportAgent must configure '${nativeFormReportDefinitionSchemaPath}' as its result Schema.`);
  const definitionSchema = NativeJsonDomNode.parse(resultSchemaJson, void 0, {}, hashContext)?.asObject();
  if (!definitionSchema)
    throw new NativeFormReportConfigurationError(`Form Report Schema '${nativeFormReportDefinitionSchemaPath}' must be a JSON object.`);
  const definitions = definitionSchema.get("$defs")?.deepClone() ?? null;
  const settingsSchema = definitionSchema.get("$defs")?.get("formReportSettings")?.deepClone();
  if (!settingsSchema)
    throw new NativeFormReportConfigurationError(`Form Report Schema '${nativeFormReportDefinitionSchemaPath}' must define $defs.formReportSettings.`);
  const schema4 = NativeJsonDomNode.parse(String.raw`{
    "type":"object","additionalProperties":false,"required":["name","description","settings"],
    "properties":{
      "name":{"type":"string","minLength":1,"pattern":"\\S","description":"Confirmed Form Report display name."},
      "description":{"type":"string","description":"Confirmed Form Report description. Use an empty string when none was requested."},
      "allowViewDetails":{"type":"boolean","default":true,"description":"Whether clicking a record in the default report view opens its details."},
      "hasCustomViews":{"type":"boolean","default":false,"description":"True when any approved view needs configuration, including sorting, columns, filters, access or type-specific settings on the standard/default view."}
    }
  }`, void 0, {}, hashContext).asObject();
  const properties3 = schema4.get("properties").asObject();
  properties3.insert(2, "settings", settingsSchema);
  if (definitions !== null)
    schema4.set("$defs", definitions);
  allowToolOwnedFilterKeys(schema4);
  return schema4.toJsonString();
}

// dist/core/native-context-json.js
var nativeContextFrameJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AIContextFrame",
  members: [
    { name: "Kind", type: { kind: "string" }, required: true },
    { name: "ObjectKey", type: { kind: "string" } },
    { name: "Data", type: { kind: "json-element", nullable: true } }
  ]
};
var nativeContextFramesJsonType = { kind: "array", element: nativeContextFrameJsonType };
var nativeContextScopeChainJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AIContextScopeChain",
  members: [
    { name: "Frames", type: nativeContextFramesJsonType, defaultValue: [] }
  ]
};
function readNativeContextFrame(text58) {
  return deserializeNativeJson(text58, nativeContextFrameJsonType, "context");
}
function writeNativeContextFrame(value3) {
  return serializeNativeJson(value3, nativeContextFrameJsonType, "context");
}
function readNativeContextScopeChain(text58) {
  return deserializeNativeJson(text58, nativeContextScopeChainJsonType, "context");
}
function writeNativeContextScopeChain(value3) {
  return serializeNativeJson(value3, nativeContextScopeChainJsonType, "context");
}

// dist/core/domains/agent-copilot/native-definition-editing.js
var isObject8 = (value3) => value3 instanceof Map || value3 instanceof NativeJsonElement && value3.valueKind === "Object";
var nil8 = (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null";
function text13(value3) {
  if (nil8(value3))
    return null;
  if (value3 instanceof NativeJsonElement && value3.valueKind === "String")
    return value3.getString();
  throw new NativeJsonValueError("InvalidOperationException", value3 instanceof NativeJsonElement && ["Number", "True", "False"].includes(value3.valueKind) ? `An element of type '${value3.valueKind}' cannot be converted to a 'System.String'.` : "The node must be of type 'JsonValue'.");
}
var literal = (value3) => new NativeJsonElement(value3);
var invalid15 = (message2) => {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
};
function prepareCompleteNativeAkAgentInitializationPatch(value3, baseline, componentsPrepared = false) {
  if (value3.valueKind !== "Object")
    invalid15("definition must be an object.");
  const patch = nativeNodeObject(new NativeJsonElement(value3.getRawText()));
  if (patch.has("resType") || patch.has("messageToDisplay"))
    invalid15("resType and messageToDisplay belong to Tool component Settings, not the Agent/Copilot definition root.");
  const draftNode = patch.get("Draft");
  if (!isObject8(draftNode))
    return patch;
  const draft2 = nativeNodeObject(draftNode), modelNode = draft2.get("Model");
  if (!isObject8(modelNode) || componentsPrepared)
    return patch;
  const model5 = nativeNodeObject(modelNode);
  if (model5.has("Temperature")) {
    const temperature = model5.get("Temperature");
    let number3 = null;
    if (temperature instanceof NativeJsonElement && temperature.valueKind === "Number") {
      try {
        number3 = deserializeNativeJson(temperature.getRawText(), { kind: "double" });
      } catch (error2) {
        if (!(error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException"))
          throw error2;
      }
    }
    if (number3 === null || !Number.isFinite(number3) || number3 < 0 || number3 > 2)
      invalid15("/Draft/Model/Temperature: must be a number between 0 and 2.");
  }
  if (baseline !== null && !["Id", "Type", "ConnectionId"].some((key2) => model5.has(key2)))
    return patch;
  if (text13(model5.get("Id")) === "default" && !model5.has("Type"))
    model5.set("Type", literal('""'));
  const type3 = model5.has("Type") ? text13(model5.get("Type")) : baseline?.Type ?? "";
  if (type3 === "" && model5.has("Type") && !model5.has("Id"))
    model5.set("Id", literal('"default"'));
  const identityChanged = baseline === null || model5.has("Id") && text13(model5.get("Id")) !== baseline.Id || model5.has("Type") && type3 !== baseline.Type || model5.has("ConnectionId") && text13(model5.get("ConnectionId")) !== baseline.ConnectionId;
  if (type3 === "connection") {
    if ((baseline?.Type !== type3 || model5.has("ConnectionId") && text13(model5.get("ConnectionId")) !== baseline.ConnectionId) && !model5.has("Id"))
      invalid15("/Draft/Model/Id: supply the selected connection's DefaultModel or a Models entry.");
    model5.set("Reasoning", null);
  } else {
    if (type3 !== "" && type3 !== baseline?.Type && !model5.has("Id"))
      invalid15("/Draft/Model/Id: supply the queried model when changing provider.");
    model5.set("ConnectionId", literal('""'));
    if (identityChanged && !model5.has("Reasoning"))
      model5.set("Reasoning", type3 === "" ? literal('"medium"') : null);
  }
  draft2.set("Model", model5);
  patch.set("Draft", draft2);
  return patch;
}
function mergeCompleteNativeAkAgentDefinitionNodes(baseline, patch) {
  if (!isObject8(baseline) || !isObject8(patch))
    return cloneNativeJsonNode(patch);
  const target6 = nativeNodeObject(baseline), changes = nativeNodeObject(patch);
  for (const [key2, value3] of changes)
    target6.set(key2, isObject8(target6.get(key2)) && isObject8(value3) ? mergeCompleteNativeAkAgentDefinitionNodes(target6.get(key2), value3) : cloneNativeJsonNode(value3));
  return target6;
}
function readCompleteNativeAkAgentDefinitionPatch(patch, baseline, copilot, componentsPrepared = false) {
  if (baseline !== null && !componentsPrepared && patch.has("Components"))
    throw new AkAgentInitializationError("agent_components_configure_required", "Use agent_components_configure to add, edit or remove components.");
  const original = baseline === null ? null : nativeNodeObject(new NativeJsonElement(writeNativeAkAgentDefinition(baseline), { maxDepth: 224 }));
  const merged = original === null || componentsPrepared ? patch : nativeNodeObject(mergeCompleteNativeAkAgentDefinitionNodes(cloneNativeJsonNode(original), patch));
  if (original !== null)
    for (const key2 of ["ID", "Type", "IsPublished"]) {
      if (original.has(key2))
        merged.set(key2, cloneNativeJsonNode(original.get(key2)));
      else
        merged.delete(key2);
    }
  if (baseline === null && copilot && isObject8(merged.get("Draft"))) {
    const draft2 = nativeNodeObject(merged.get("Draft"));
    if (!draft2.has("Prompt"))
      draft2.set("Prompt", null);
    merged.set("Draft", draft2);
  }
  return readNativeAkAgentDefinition(serializeCompleteNativeAkAgentNodeValue(merged).getRawText());
}
function compareCompleteNativeAkAgentDefinitionChanges(before, after) {
  const changes = [];
  function compare(original, updated, path) {
    if (nativeJsonNodeDeepEquals(original, updated))
      return;
    if (isObject8(original) && isObject8(updated)) {
      const a = nativeNodeObject(original), b = nativeNodeObject(updated);
      for (const key2 of /* @__PURE__ */ new Set([...a.keys(), ...b.keys()])) {
        const child2 = path + "/" + key2.replaceAll("~", "~0").replaceAll("/", "~1");
        if (!b.has(key2))
          changes.push({ path: child2, value: null, removed: true });
        else if (!a.has(key2))
          changes.push({ path: child2, value: serializeCompleteNativeAkAgentNodeValue(b.get(key2)), removed: false });
        else
          compare(a.get(key2), b.get(key2), child2);
      }
    } else
      changes.push({ path, value: serializeCompleteNativeAkAgentNodeValue(updated), removed: false });
  }
  compare(new NativeJsonElement(writeNativeAkAgentDefinition(before), { maxDepth: 224 }), new NativeJsonElement(writeNativeAkAgentDefinition(after), { maxDepth: 224 }), "");
  return changes;
}

// dist/core/domains/form/section-continuation.js
var sourceNamespace2 = "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.";
var string15 = { kind: "string" };
var boolean4 = { kind: "boolean" };
var int325 = { kind: "int32" };
var member5 = (name, type3, defaultValue2) => ({ name, type: type3, ...defaultValue2 === void 0 ? {} : { defaultValue: defaultValue2 } });
var target4 = {
  kind: "object",
  name: sourceNamespace2 + "FormControlAddTarget",
  constructorParameters: true,
  members: [member5("Kind", string15), member5("Id", string15)]
};
var direct = {
  kind: "object",
  name: sourceNamespace2 + "FormAddSectionTool+SectionDirectPlacement",
  constructorParameters: true,
  members: [member5("ParentControlId", string15), member5("DisplayIndex", int325), member5("Id", string15)]
};
var stateType = {
  kind: "object",
  name: sourceNamespace2 + "FormAddSectionTool+SectionContinuationState",
  constructorParameters: true,
  members: [
    member5("SectionId", string15),
    member5("Reused", boolean4),
    member5("ContentAreaIds", { kind: "array", element: string15 }),
    member5("Direct", { kind: "array", element: direct }),
    member5("ExistingControlIds", { kind: "array", element: string15 }),
    member5("DelegatedControlCount", int325)
  ]
};
var nativeFormSectionContinuationType = stateType;
var placementType = {
  kind: "object",
  name: sourceNamespace2 + "FormControlAgentPlacement",
  constructorParameters: true,
  members: [
    member5("Kind", string15),
    member5("Target", target4),
    member5("ControlId", string15),
    member5("ParentControlId", string15),
    member5("DisplayIndex", int325),
    member5("Type", string15),
    member5("PropertyPath", string15),
    member5("AgentType", string15),
    member5("OneRow", boolean4),
    member5("Placeholder", string15),
    member5("NvLabel", string15)
  ]
};
function runIdentity(value3) {
  requireFormMutation(typeof value3 === "bigint" || Number.isSafeInteger(value3), "Native Int64 run identity requires bigint outside the exact number range.");
  return new NativeJsonElement(serializeNativeJson(BigInt(value3), { kind: "int64" }));
}
function rejection(message2, code, details) {
  const raw3 = new NativeJsonElement(writeNativeJsonNode(new Map(details), "basic-latin", 64));
  return new FormMutationError(message2, code, readFormPropertyResource(raw3.getRawText()).value, raw3);
}
function required7(control, key2, source3) {
  const value3 = nativeFormTryString(control.get(key2));
  requireFormMutation(hasNativeFormText(value3), `${source3} must contain a non-empty ${key2}.`);
  return value3;
}
function parse2(json6, context3) {
  return context3 === void 0 ? new NativeJsonElement(json6) : nativeFormParse(json6, context3);
}
function special(child2, placement3, context3) {
  const artifact = child2.artifact, path = placement3.PropertyPath ?? "";
  if (placement3.AgentType === "FrontendCustomCodeAgent") {
    requireFormMutation(artifact.artifactType === "frontend-custom-code", `Custom Code Agent result for '${path}' has artifact type '${artifact.artifactType}'.`);
    const root2 = parse2(artifact.content, context3);
    const code = nativeFormObject(root2);
    if (!code && !isNativeFormNull(root2))
      throw new FormMutationError("The node must be of type 'JsonObject'.");
    requireFormMutation(code, `Custom Code Agent artifact for '${path}' must be a JSON object.`);
    const value3 = nativeFormTryString(code.get("code"));
    requireFormMutation(hasNativeFormText(value3), `Custom Code Agent artifact for '${path}' must contain non-empty code.`);
    return nativeFormLiteral(value3);
  }
  if (placement3.AgentType === "WorkflowFormulaAgent") {
    requireFormMutation(artifact.artifactType === "workflow-formula-expression", `Formula Agent result for '${path}' has artifact type '${artifact.artifactType}'.`);
    const root2 = parse2(artifact.content, context3), expression = nativeFormArray(root2);
    if (!expression && !isNativeFormNull(root2))
      throw new FormMutationError("The node must be of type 'JsonArray'.");
    requireFormMutation(expression, `Formula Agent artifact for '${path}' must be an array.`);
    requireFormMutation(expression.length > 0, `Formula Agent artifact for '${path}' must be non-empty.`);
    return expression;
  }
  throw new FormMutationError(`Unsupported property Agent '${placement3.AgentType ?? ""}' for '${path}'.`);
}
function objectOrReplace(parent, key2) {
  const value3 = nativeFormObjectProperty(parent, key2);
  if (value3)
    return value3;
  parent.set(key2, /* @__PURE__ */ new Map());
  return nativeFormObject(parent.get(key2));
}
function presentation2(control, placement3) {
  const attrs = objectOrReplace(control, "attrs"), common = objectOrReplace(attrs, "common");
  if (common.get("margin") == null || common.get("margin") instanceof NativeJsonElement && common.get("margin").valueKind === "Null")
    common.set("margin", new NativeJsonElement('[null,{"top":0,"right":0,"bottom":0,"left":0}]'));
  if (placement3.Placeholder !== null)
    attrs.set("placeholder", nativeFormLiteral(placement3.Placeholder));
  if (placement3.NvLabel !== null)
    control.set("nv_label", nativeFormLiteral(placement3.NvLabel));
  if (placement3.OneRow) {
    const grid = objectOrReplace(common, "grid");
    if (!nativeFormArrayProperty(grid, "position"))
      grid.set("position", []);
    const position = nativeFormArrayProperty(grid, "position");
    const desktop = position.length > 1 ? position[1] : null;
    if (position.length === 0)
      position.splice(0, 0, null);
    if (position.length < 2 || isNativeFormNull(desktop))
      position.splice(1, 1, new NativeJsonElement('{"type":"2","cStart":1,"cEnd":-1}'));
  }
}
function compatible(control) {
  const type3 = nativeFormTryString(control.get("type"));
  if (type3 === "collection")
    return true;
  if (type3 !== "container")
    return false;
  let count5 = 0;
  function visit3(node3) {
    const object35 = nativeFormObject(node3);
    if (object35) {
      if (nativeFormTryString(object35.get("type")) === "collection")
        count5++;
      for (const child2 of object35.values())
        visit3(child2);
    } else {
      const array19 = nativeFormArray(node3);
      if (array19)
        array19.forEach(visit3);
    }
  }
  visit3(control);
  return count5 === 1;
}
function completionSummary(child2) {
  if (hasNativeFormText(child2.artifact?.summary))
    return child2.artifact.summary;
  const outcome = child2.structuredOutcome;
  return outcome?.valueKind === "Object" && outcome.tryGetProperty("summary")?.valueKind === "String" ? outcome.getProperty("summary").getString() : null;
}
function findControl2(definition2, id11) {
  const form4 = nativeFormObjectProperty(definition2, "formDef") ?? nativeFormObjectProperty(definition2, "formdef") ?? (nativeFormArrayProperty(definition2, "children") ? definition2 : void 0);
  requireFormMutation(form4, "Form definition must contain a formDef/formdef object or a root children array.");
  const controls3 = nativeFormArrayProperty(form4, "children");
  if (!controls3 && !isNativeFormNull(form4.get("children")))
    throw new FormMutationError("The node must be of type 'JsonArray'.");
  requireFormMutation(controls3, "Form definition must contain a children array.");
  requireFormMutation(id11 !== null, "Value cannot be null. (Parameter 'controlId')");
  requireFormMutation(hasNativeFormText(id11), "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'controlId')");
  return nativeFormFind(controls3, (control) => nativeFormTryString(control.get("id")) === trimNativeFormText(id11));
}
function resumeNativeFormSection(value3, continuationState, children3) {
  return resumeSection(value3, continuationState, children3);
}
function resumeNativeFormSectionWithDomContext(value3, continuationState, children3, context3) {
  if (context3 === void 0)
    throw new TypeError("The host NativeJsonDomHashContext is required.");
  return resumeSection(value3, continuationState, children3, context3);
}
function resumeNativeFormSectionFromState(readDefinition, continuationState, children3, context3) {
  if (context3 === void 0)
    throw new TypeError("The host NativeJsonDomHashContext is required.");
  return resumeSection(readDefinition, continuationState, children3, context3);
}
function resumeSection(source3, continuationState, children3, context3) {
  const state2 = deserializeNativeJson(continuationState.getRawText(), stateType, "context");
  requireFormMutation(state2, "Section continuation state is invalid.");
  requireFormMutation(children3.length === state2.DelegatedControlCount, "Section continuation did not receive every delegated control result.");
  const controls3 = [];
  const properties3 = [];
  for (const child2 of children3) {
    if (!child2.isSuccessful || !child2.artifact) {
      if (child2.structuredOutcome)
        return { content: child2.structuredOutcome.clone() };
      throw rejection(child2.errorMessage ?? "A delegated control Agent did not produce a result.", "control_agent_failed", [["childRunId", runIdentity(child2.runId)], ["ErrorCode", nativeFormLiteral(child2.errorCode ?? null)], ["StructuredOutcome", null]]);
    }
    requireFormMutation(child2.resumeData, "Delegated control result is missing placement data.");
    const placement3 = deserializeNativeJson(child2.resumeData.getRawText(), placementType, "context");
    requireFormMutation(placement3, "Delegated control placement data is invalid.");
    if (placement3.Kind === "property") {
      const result3 = special(child2, placement3, context3);
      requireFormMutation(placement3.PropertyPath !== null, "Delegated property path is missing.");
      properties3.push({ controlId: placement3.ControlId, path: placement3.PropertyPath, value: result3 });
      continue;
    }
    requireFormMutation(placement3.Kind === "control", `Unsupported delegated control result kind '${placement3.Kind}'.`);
    const root2 = parse2(child2.artifact.content, context3), control = nativeFormObject(root2);
    if (!control && !isNativeFormNull(root2))
      throw new FormMutationError("The node must be of type 'JsonObject'.");
    requireFormMutation(control, "Delegated control artifact must be an object.");
    const id11 = required7(control, "id", "Delegated control artifact"), type3 = required7(control, "type", "Delegated control artifact");
    if (type3 !== placement3.Type && !(placement3.Type === "collection" && compatible(control)))
      throw rejection("Delegated control Agent returned a control with a different type.", "control_type_changed", [["expectedType", nativeFormLiteral(placement3.Type)], ["actualType", nativeFormLiteral(type3)], ["childRunId", runIdentity(child2.runId)]]);
    requireFormMutation(control.get("attrs") instanceof Map || control.get("attrs") instanceof NativeJsonElement && control.get("attrs").valueKind === "Object", "Delegated control artifact must contain an attrs object.");
    presentation2(control, placement3);
    controls3.push({ placement: placement3, id: id11, control, summary: completionSummary(child2) });
  }
  const value3 = typeof source3 === "function" ? source3() : source3;
  requireFormMutation(!isNativeFormNull(value3), "Workflow form definition is unavailable during continuation.");
  const definition2 = nativeFormObject(value3 instanceof NativeJsonElement ? parse2(value3.getRawText(), context3) : cloneNativeFormNode(value3));
  requireFormMutation(definition2, "The node must be of type 'JsonObject'.");
  requireFormMutation(state2.Direct !== null, "Value cannot be null. (Parameter 'source')");
  const placed = [...state2.Direct];
  for (const completed of [...controls3].sort((a, b) => a.placement.DisplayIndex - b.placement.DisplayIndex)) {
    requireFormMutation(completed.placement.Target !== null, "Object reference not set to an instance of an object.");
    requireFormMutation(completed.placement.Target.Kind === "parent", "Delegated control placement target must be a parent control.");
    const parentId3 = completed.placement.Target.Id;
    const parent = findControl2(definition2, parentId3);
    requireFormMutation(parent, `Control parent '${parentId3}' was not found.`);
    const childNodes = nativeFormArrayProperty(parent, "children");
    if (!childNodes && parent.has("children") && parent.get("children") instanceof NativeJsonElement && parent.get("children").valueKind !== "Null")
      throw new FormMutationError("The node must be of type 'JsonArray'.");
    requireFormMutation(childNodes, "Delegated control parent must contain a children array.");
    if (findControl2(definition2, completed.id))
      throw rejection("Delegated control Agent returned an ID that already exists in the form.", "control_id_conflict", [["id", nativeFormLiteral(completed.id)]]);
    const indexOf2 = (id11) => {
      const found = nativeFormFindById(childNodes, id11);
      return found?.parent === void 0 ? found?.index ?? -1 : -1;
    };
    const next = placed.filter((item3) => item3.ParentControlId === parentId3 && item3.DisplayIndex > completed.placement.DisplayIndex).sort((a, b) => a.DisplayIndex - b.DisplayIndex)[0];
    const previous = placed.filter((item3) => item3.ParentControlId === parentId3 && item3.DisplayIndex < completed.placement.DisplayIndex).sort((a, b) => b.DisplayIndex - a.DisplayIndex)[0];
    const index3 = next && indexOf2(next.Id) >= 0 ? indexOf2(next.Id) : previous && indexOf2(previous.Id) >= 0 ? indexOf2(previous.Id) + 1 : childNodes.length;
    childNodes.splice(index3, 0, completed.control);
    placed.push({ ParentControlId: parentId3, DisplayIndex: completed.placement.DisplayIndex, Id: completed.id });
  }
  for (const property7 of properties3) {
    const control = findControl2(definition2, property7.controlId);
    requireFormMutation(control, `Control '${property7.controlId}' was not found.`);
    nativeFormPointerSet(control, property7.path, property7.value);
  }
  const definitionRaw = serializeNativeFormDefinition(definition2);
  if (state2.ExistingControlIds === null)
    return { definition: definition2, definitionRaw, error: new FormMutationError("Value cannot be null. (Parameter 'first')") };
  return { definition: definition2, definitionRaw, content: {
    SectionId: state2.SectionId,
    Reused: state2.Reused,
    ids: state2.ContentAreaIds,
    controlIds: [...state2.ExistingControlIds, ...state2.Direct.map((item3) => item3.Id), ...controls3.map((item3) => item3.id)],
    completionSummaries: [...controls3].sort((a, b) => a.placement.DisplayIndex - b.placement.DisplayIndex).map((item3) => ({ controlId: item3.id, summary: item3.summary }))
  } };
}

// dist/core/native-ai-json-options.js
var NATIVE_AI_JSON_DEFAULT_MAX_DEPTH = 224;
function createNativeAIJsonOptions(source3) {
  const original = source3 ?? { ...resolveNativeJsonSerializerPolicy("default"), maxDepth: 0 };
  return resolveNativeJsonSerializerPolicy({
    ...original,
    encoder: "storage",
    maxDepth: original.maxDepth === 0 ? NATIVE_AI_JSON_DEFAULT_MAX_DEPTH : original.maxDepth
  });
}
var nativeAIJsonStorageOptions = createNativeAIJsonOptions();

// dist/core/native-object-schema-dom.js
function allowNativeObjectSchemaAdditionalProperties(schema4) {
  if (!(schema4 instanceof NativeJsonDomObject))
    return;
  schema4.remove("displayRuleType");
  for (const keyword of ["additionalProperties", "unevaluatedProperties"])
    if (schema4.containsKey(keyword))
      schema4.set(keyword, NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
  for (const keyword of ["properties", "patternProperties", "$defs", "definitions", "dependentSchemas", "dependencies"]) {
    const map = schema4.get(keyword);
    if (map instanceof NativeJsonDomObject)
      for (const child2 of map.values)
        allowNativeObjectSchemaAdditionalProperties(child2);
  }
  for (const keyword of ["items", "additionalItems", "contains", "not", "if", "then", "else", "propertyNames", "contentSchema"]) {
    const child2 = schema4.get(keyword);
    if (child2 instanceof NativeJsonDomArray)
      for (const item3 of child2)
        allowNativeObjectSchemaAdditionalProperties(item3);
    else
      allowNativeObjectSchemaAdditionalProperties(child2);
  }
  for (const keyword of ["allOf", "anyOf", "oneOf", "prefixItems"]) {
    const children3 = schema4.get(keyword);
    if (children3 instanceof NativeJsonDomArray)
      for (const child2 of children3)
        allowNativeObjectSchemaAdditionalProperties(child2);
  }
}

// dist/core/embedded-schema-native.js
var schemaFix2 = "The validator resource schema must be corrected; this is not necessarily caused by the generated form value.";
var invalid16 = (message2) => [{
  code: "EMBEDDED_SCHEMA_INVALID",
  instancePointer: "",
  message: message2,
  schemaPointer: null,
  suggestedFix: schemaFix2
}];
function evaluateNativeEmbeddedSchema(schemaText, value3, options) {
  try {
    const schema4 = NativeJsonDomNode.parse(schemaText, void 0, {}, options.hashContext);
    if (schema4 === null)
      return invalid16("The embedded JSON Schema is invalid JSON: Embedded JSON Schema must be a JSON object.");
    allowNativeObjectSchemaAdditionalProperties(schema4);
    const text58 = schema4.toJsonString();
    const legacy = text58.includes("#/definitions/") || schema4 instanceof NativeJsonDomObject && schema4.containsKey("definitions");
    const element18 = new NativeJsonElement(value3.toJsonString(nativeAIJsonStorageOptions), { maxDepth: NATIVE_AI_JSON_DEFAULT_MAX_DEPTH });
    const result3 = compileNativeJsonSchemaRaw(text58, {
      ...options.baseUri === void 0 ? {} : { baseUri: options.baseUri },
      ...legacy ? { defaultDialect: "http://json-schema.org/draft-07/schema#" } : {}
    }).evaluateHierarchyText(element18.getRawText());
    if (result3.valid)
      return [];
    const seen = /* @__PURE__ */ new Set(), diagnostics = [];
    for (const detail of getNativeSchemaListDetails(result3)) {
      if (detail.valid || !Object.keys(detail.errors).length)
        continue;
      const message2 = [...new Set(Object.values(detail.errors))].join("; ");
      if (!trimBuilderWhitespace(message2))
        continue;
      const diagnostic2 = {
        code: "EMBEDDED_SCHEMA_VALUE_INVALID",
        instancePointer: detail.path,
        message: message2,
        schemaPointer: detail.schemaPath,
        suggestedFix: "Update the value at this path so it conforms to the embedded JSON Schema."
      };
      const key2 = JSON.stringify(diagnostic2);
      if (seen.has(key2))
        continue;
      seen.add(key2);
      diagnostics.push(diagnostic2);
      if (diagnostics.length === 20)
        break;
    }
    return diagnostics.length ? diagnostics : [{
      code: "EMBEDDED_SCHEMA_VALUE_INVALID",
      instancePointer: "",
      message: "Value does not match its embedded JSON Schema.",
      schemaPointer: null,
      suggestedFix: "Update this value so it conforms to the embedded JSON Schema."
    }];
  } catch (error2) {
    if (error2 instanceof NativeSchemaBuildError && ["JsonSchemaException", "RefResolutionException"].includes(error2.exceptionType))
      return invalid16("The embedded JSON Schema is invalid: " + error2.nativeMessage);
    if (error2 instanceof NativeSchemaBuildError && error2.exceptionType === "JsonException")
      return invalid16("The embedded JSON Schema is invalid JSON: " + error2.nativeMessage);
    if (error2 instanceof NativeJsonParseError)
      return invalid16("The embedded JSON Schema is invalid JSON: " + error2.message);
    if ((error2 instanceof NativeJsonSerializerError || error2 instanceof NativeChildRuntimeError) && ["JsonException", "JsonReaderException"].includes(error2.exceptionType))
      return invalid16("The embedded JSON Schema is invalid JSON: " + error2.message);
    if ((error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError || error2 instanceof NativeChildRuntimeError) && ["InvalidOperationException", "ObjectDisposedException"].includes(error2.exceptionType))
      return invalid16("The embedded JSON Schema could not be evaluated: " + error2.nativeMessage);
    throw error2;
  }
}

// dist/core/domains/agent-copilot/native-definition-handler.js
var reject6 = (code, message2) => ({ accepted: false, rejection: { code, message: message2 } });
function knowledgeNameDescType(component3, name, description) {
  if (component3.NameDescType === 2)
    return 2;
  return component3.NameDescType === 1 || name !== null && !isBuilderWhitespace(name) && description !== null && !isBuilderWhitespace(description) ? 1 : 2;
}
function* delegate(iterator) {
  let step = iterator.next();
  while (!step.done) {
    let reply;
    try {
      reply = yield step.value;
    } catch (error2) {
      step = iterator.throw(error2);
      continue;
    }
    step = iterator.next(reply);
  }
  return step.value;
}
function* executeCompleteNativeAkAgentDefinition(definition2, baseline, currentConnections, copilot, creationType, nextTemplateId, sameConnections, exceptionIs, componentsPrepared = false, suppliedConnections = null, changedComponentId = null) {
  if (definition2.valueKind !== "Object")
    return reject6("agent_definition_invalid", "definition must be an object.");
  try {
    const patch = prepareCompleteNativeAkAgentInitializationPatch(definition2, baseline?.Draft?.Model ?? null, componentsPrepared);
    let input2 = readCompleteNativeAkAgentDefinitionPatch(patch, baseline, copilot, componentsPrepared);
    if (input2 === null)
      return reject6("agent_definition_invalid", "definition must contain an AgentInfo object.");
    if (baseline === null && (input2.Draft === null || input2.Draft.InputVariables === null || input2.Draft.OutputVariables === null || input2.Components === null || input2.Components.some((component3) => component3 === null)))
      return reject6("agent_definition_invalid", "Draft and variable arrays must not be null; Components must contain component objects.");
    yield { kind: "ValidateTemperatureDraft", model: input2.Draft?.Model ?? null, baseline: baseline?.Draft?.Model ?? null };
    input2 = withNativeAkAgentDefinition(input2, { Type: baseline?.Type ?? creationType ?? input2.Type });
    if (baseline === null && input2.Type === 1 && !patch.has("Status"))
      input2 = withNativeAkAgentDefinition(input2, { Status: 0 });
    if (baseline === null && copilot) {
      if (input2.Type !== 1)
        return reject6("copilot_type_invalid", "Copilot requires Type 1.");
      if (input2.Draft.Prompt !== null || input2.Draft.InputVariables.length !== 0 || input2.Draft.OutputVariables.length !== 0)
        return reject6("copilot_draft_invalid", "Copilot uses Instructions; Prompt must be null and variables empty.");
      input2 = withNativeAkAgentDefinition(input2, { Draft: { ...input2.Draft, Suggestions: input2.Draft.Suggestions ?? [] } });
    }
    const metadataOnly = baseline !== null && !componentsPrepared;
    const needsConnections = suppliedConnections === null && !metadataOnly && (input2.Components ?? []).some((component3) => {
      if (component3 === null)
        nativeAkAgentNullReference();
      return component3.Type === 2 && [7, 9].includes(component3.SubType);
    });
    const effectiveConnections = suppliedConnections ?? (needsConnections ? yield { kind: "ResolveConnections" } : currentConnections);
    const agentId = baseline?.ID ?? (yield { kind: "NextId" }), initialized = [];
    for (const component3 of input2.Components ?? []) {
      if (component3 === null)
        nativeAkAgentNullReference();
      const isNew = baseline === null || component3.ID === 0n;
      const previous = baseline?.Components?.find((item3) => {
        if (item3 === null)
          nativeAkAgentNullReference();
        return item3.ID === component3.ID;
      });
      const refresh = componentsPrepared && changedComponentId === component3.ID && !sameConnections(currentConnections, effectiveConnections);
      const settings3 = yield* delegate(previous ? updateCompleteNativeAkAgentComponent(component3, previous, refresh) : initializeCompleteNativeAkAgentComponent(component3, baseline?.Type ?? input2.Type, nextTemplateId));
      const name = component3.Name, description = isNew ? component3.Description ?? "" : component3.Description;
      const nameDescType = isNew ? component3.Type === 2 ? 1 : knowledgeNameDescType(component3, name, description) : component3.NameDescType;
      if ((!previous || previous.Name !== name) && (name === null || isBuilderWhitespace(name)) || (!previous || previous.Description !== description) && description === null)
        return { accepted: false, rejection: { code: "agent_component_name_invalid", message: component3.Type === 2 ? "Tool components require a Name and Description." : "Custom Knowledge components require a Name and Description.", componentId: component3.ID, Type: component3.Type } };
      initialized.push({
        ...component3,
        ID: isNew ? yield { kind: "NextId" } : component3.ID,
        Published: isNew ? false : component3.Published,
        NameDescType: nameDescType,
        Name: name,
        Description: description,
        Status: isNew ? 1 : component3.Status,
        Settings: settings3
      });
    }
    const result3 = withNativeAkAgentDefinition(input2, { ID: agentId, Components: input2.Components === null ? null : initialized }, { clearOriginal: baseline === null });
    let invalid50;
    try {
      const validationBaseline = yield { kind: "ResolveValidationBaseline" };
      const iterator = validateCompleteNativeAkAgentArtifact(result3, copilot, validationBaseline);
      let step = iterator.next();
      while (!step.done) {
        let reply;
        try {
          reply = yield step.value;
        } catch (error2) {
          step = iterator.throw(error2);
          continue;
        }
        step = iterator.next(reply);
      }
      invalid50 = step.value;
    } catch (error2) {
      if (error2 instanceof NativeAkAgentDefinitionError || error2 instanceof NativeAkAgentArtifactSchemaError || error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException" || exceptionIs(error2, "InvalidDataException") || exceptionIs(error2, "JsonException"))
        return reject6("agent_definition_invalid", error2.message);
      throw error2;
    }
    if (invalid50 !== null)
      return { accepted: false, rejection: invalid50 };
    const resultJson = new NativeJsonElement(writeNativeAkAgentDefinition(result3), { maxDepth: 224 });
    yield { kind: "UpdateAgentState", definition: result3, connections: effectiveConnections };
    return { accepted: true, message: baseline === null ? "AgentInfo definition was generated and validated." : "AgentInfo definition was modified and validated.", definition: resultJson };
  } catch (error2) {
    if (error2 instanceof NativeAkAgentListComponentSettingsError)
      return reject6("agent_component_source_binding_invalid", error2.message);
    if (error2 instanceof AkAgentInitializationError)
      return reject6(error2.code, error2.message);
    if (error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError || error2 instanceof NativeAkAgentDefinitionError || error2 instanceof NativeAkAgentArtifactSchemaError || error2 instanceof NativeJsonValueError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException", "InvalidOperationException", "ObjectDisposedException"].includes(error2.exceptionType) || ["JsonException", "ArgumentException", "InvalidOperationException", "InvalidDataException", "NotSupportedException", "AIBuilderValidationException"].some((family) => exceptionIs(error2, family)))
      return reject6("agent_definition_invalid", error2.message);
    throw error2;
  }
}

// dist/core/domains/agent-copilot/native-definition-tools.js
function* executeCompleteNativeAkAgentInitialization(usesUpdateTool, snapshotInstructions, ...args) {
  if (args[1] !== null && usesUpdateTool && snapshotInstructions.includes("agent_update"))
    return { accepted: false, rejection: {
      code: "agent_already_initialized",
      message: "The draft is already loaded. Use agent_update for metadata or agent_components_configure for components."
    } };
  return yield* executeCompleteNativeAkAgentDefinition(...args);
}
function* executeCompleteNativeAkAgentUpdate(...args) {
  const before = args[1];
  if (before === null)
    return { accepted: false, rejection: {
      code: "agent_not_initialized",
      message: "Load an existing Agent or create it with agent_initialize before agent_update."
    } };
  const result3 = yield* executeCompleteNativeAkAgentDefinition(...args);
  if (!result3.accepted)
    return result3;
  const after = yield { kind: "ReadCurrentDefinition" };
  if (after === null)
    nativeAkAgentNullReference();
  return { accepted: true, result: {
    agentId: after.ID.toString(),
    validated: true,
    saved: false,
    changes: compareCompleteNativeAkAgentDefinitionChanges(before, after),
    componentIds: (after.Components ?? []).map((component3) => {
      if (component3 === null)
        nativeAkAgentNullReference();
      return component3.ID.toString();
    })
  } };
}

// dist/core/domains/agent-copilot/native-tool-contract.js
var reject7 = (code, message2) => ({ accepted: false, code, message: message2 });
function property3(text58, key2) {
  const root2 = new NativeJsonElement(text58);
  if (root2.valueKind === "Null")
    return null;
  if (root2.valueKind !== "Object")
    throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
  return nativeNodeObject(root2).get(key2) ?? null;
}
function removeEditorMetadata(node3) {
  if (node3 instanceof Map || node3 instanceof NativeJsonElement && node3.valueKind === "Object") {
    const object35 = nativeNodeObject(node3);
    object35.delete("allowDevice");
    for (const [key2, value3] of object35)
      object35.set(key2, removeEditorMetadata(value3));
    return object35;
  }
  if (Array.isArray(node3) || node3 instanceof NativeJsonElement && node3.valueKind === "Array") {
    const values3 = Array.isArray(node3) ? node3 : [...node3.enumerateArray()];
    return values3.map(removeEditorMetadata);
  }
  return node3;
}
function* readCompleteNativeAkAgentToolContract(subType, generateMode = "generate") {
  if (subType < 1 || subType > 11 || subType === 11 && !["generate", "template"].includes(generateMode))
    return reject7("agent_tool_contract_invalid", "Use a subtype from 1 to 11 and a supported document mode.");
  const schemaPath2 = `schemas/akagent/components/subtype-${subType}.schema.json`;
  const samplePath = `samples/akagent/components/subtype-${subType}${subType === 11 && generateMode === "template" ? "-template" : ""}.json`;
  const schema4 = yield { kind: "ReadToolContractResource", relativePath: schemaPath2 };
  const sample2 = yield { kind: "ReadToolContractResource", relativePath: samplePath };
  if (schema4 === null || sample2 === null)
    return reject7("agent_tool_contract_unavailable", "The authorized subtype contract or sample is unavailable.");
  const contract3 = property3(schema4.content, "configurations"), settings3 = property3(sample2.content, "Settings");
  if (contract3 === null || contract3 instanceof NativeJsonElement && contract3.valueKind === "Null" || settings3 === null || settings3 instanceof NativeJsonElement && settings3.valueKind === "Null")
    return reject7("agent_tool_contract_invalid", "The subtype resources lack configurations or sample Settings.");
  return { accepted: true, result: {
    SubType: subType,
    Resources: [{ Path: schema4.relativePath, ContentHash: schema4.contentHash }, { Path: sample2.relativePath, ContentHash: sample2.contentHash }],
    Configuration: serializeCompleteNativeAkAgentNodeValue(removeEditorMetadata(contract3), "default"),
    SampleSettings: serializeCompleteNativeAkAgentNodeValue(settings3, "default")
  } };
}

// dist/core/domains/agent-copilot/native-tool-schema.js
var originalSchema = String.raw`{
  "type": "object",
  "additionalProperties": false,
  "required": ["definition"],
  "properties": {
    "definition": {
      "type": "object",
      "additionalProperties": false,
      "required": [],
      "properties": {
        "Name": { "type": "string", "minLength": 1 },
        "Description": { "type": "string" },
        "IconUrl": {
          "type": "object", "additionalProperties": true,
          "description": "Icon presentation. Patch only changed i (icon), b (background) or c (foreground) on an existing Agent/Copilot; provide all three on creation or omit for defaults.",
          "properties": { "i": { "type": "string", "minLength": 1 }, "b": { "type": "string" }, "c": { "type": "string" } }
        },
        "Settings": { "type": "object", "additionalProperties": true },
        "Attr": { "type": "object", "additionalProperties": true },
        "Status": { "type": "integer", "enum": [0, 1], "description": "0 disabled; 1 enabled. On creation, defaults to 0 for Copilot and 1 for AI Agent. On update, omit to preserve the current status." },
        "Draft": {
          "type": "object",
          "additionalProperties": true,
          "required": [],
          "properties": {
            "Prompt": { "type": "string" },
            "InputVariables": { "$ref": "#/$defs/variables" },
            "OutputVariables": { "$ref": "#/$defs/variables" },
            "EnableWebSearch": { "type": "boolean", "default": false },
            "Model": {
              "type": "object",
              "additionalProperties": true,
              "description": "Use the approved model query results. Default: Id default, Type empty. Platform: Type is the outer provider dictionary key and Id is the inner model dictionary key from list_ai_agent_models, never the nested metadata Id; use supported Reasoning. Connection: Type connection, actual ConnectionId and selected DefaultModel or Models Id; omit Reasoning. Supply Id when changing provider or connection. Change Temperature only to the approved value when that selected model's AllowTemperature is true; omit to preserve the current value.",
              "properties": {
                "Id": { "type": "string", "default": "default" },
                "Type": { "type": "string", "default": "" },
                "ConnectionId": { "type": "string", "default": "" },
                "Temperature": { "type": "number", "minimum": 0, "maximum": 2, "description": "Requested temperature, only when the approved selected-model metadata has AllowTemperature=true." },
                "Reasoning": { "type": ["string", "null"], "description": "Only a queried supported effort. Omit for connection or unsupported models; use null to clear an existing effort. The default model uses medium unless explicitly overridden." }
              }
            },
            "Skills": {
              "type": "array",
              "default": [],
              "uniqueItems": true,
              "items": { "type": "string", "enum": ["image"] }
            }
          }
        }
      }
    }
  },
  "$defs": {
    "variables": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": true,
        "required": ["id", "type", "description"],
        "properties": {
          "id": { "type": "string", "minLength": 1 },
          "type": { "type": "string", "enum": ["text", "number", "boolean", "date", "img", "file", "richtext"] },
          "description": { "type": "string" }
        }
      }
    }
  }
}`;
var object29 = (value3) => nativeNodeObject(value3);
var strings4 = (...values3) => values3.map((value3) => new NativeJsonElement(JSON.stringify(value3)));
function buildCompleteNativeAkAgentInputSchema(isCreate, copilot) {
  const schema4 = object29(new NativeJsonElement(originalSchema));
  const rootProperties = object29(schema4.get("properties")), definition2 = object29(rootProperties.get("definition"));
  const properties3 = object29(definition2.get("properties")), draft2 = object29(properties3.get("Draft"));
  const draftProperties = object29(draft2.get("properties"));
  if (isCreate) {
    definition2.set("required", strings4("Name", "Description", "Draft"));
    draft2.set("required", strings4("Prompt"));
  }
  if (copilot) {
    draft2.set("required", isCreate ? strings4("Instructions") : []);
    for (const key2 of ["Prompt", "InputVariables", "OutputVariables"])
      draftProperties.delete(key2);
    draftProperties.set("Instructions", new NativeJsonElement('{"type":"string","minLength":1}'));
    draftProperties.set("Suggestions", new NativeJsonElement('{"type":"array","description":"Suggested prompts displayed when the user opens this Copilot.","items":{"type":"string"}}'));
    const skills3 = object29(draftProperties.get("Skills")), items = object29(skills3.get("items"));
    items.set("enum", strings4("canvas", "image"));
    skills3.set("items", items);
    draftProperties.set("Skills", skills3);
  }
  draft2.set("properties", draftProperties);
  properties3.set("Draft", draft2);
  definition2.set("properties", properties3);
  rootProperties.set("definition", definition2);
  schema4.set("properties", rootProperties);
  return serializeCompleteNativeAkAgentNodeValue(schema4, "default").getRawText();
}

// dist/core/domains/list/native-filter-metadata.js
var text14 = { kind: "string", nullable: true };
var stringList = { kind: "array", element: text14 };
var strings5 = { kind: "array", element: text14, clrArray: true };
var optionType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.FilterMetadataOption",
  constructorParameters: true,
  members: ["Id", "Name", "Code"].map((name) => ({ name, type: text14 }))
};
var categoryType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.FilterMetadataCategory",
  constructorParameters: true,
  members: [
    ...["ListId", "Source", "CategoryId"].map((name) => ({ name, type: text14 })),
    { name: "Items", type: { kind: "array", element: optionType } },
    { name: "Name", type: text14 }
  ]
};
var contractType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Filter.FilterFieldContract",
  constructorParameters: true,
  members: [{ name: "FieldName", type: text14 }, { name: "Operators", type: stringList }, { name: "Metadata", type: categoryType }, { name: "MetadataQueryError", type: text14 }]
};
var nativeFilterFieldContractJsonType = contractType;
function readNativeFilterFieldContractsJson(json6) {
  return deserializeNativeJson(json6, { kind: "array", element: contractType, clrArray: true }, nativeFilterJsonOptions);
}
function requireNativeFilterMetadataValue(value3) {
  if (value3 === null || value3 === void 0)
    throw new NativeFilterNullReferenceError();
  return value3;
}
function requireNativeFilterMetadataSequence(values3) {
  if (values3 === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", void 0, "source");
  return values3;
}
var notNull3 = requireNativeFilterMetadataValue;
var sourceSequence = requireNativeFilterMetadataSequence;
function single3(values3, predicate) {
  let found = null, hasValue = false;
  for (const value3 of values3)
    if (predicate(value3)) {
      if (hasValue)
        throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
      found = value3;
      hasValue = true;
    }
  return found;
}
function rootArray(json6, hashContext) {
  return notNull3(NativeJsonDomNode.parse(json6, void 0, {}, hashContext)).asArray();
}
function* leaves(nodes2) {
  for (const node3 of nodes2) {
    if (!(node3 instanceof NativeJsonDomObject))
      continue;
    const children3 = node3.get("conditions");
    if (children3 instanceof NativeJsonDomArray && children3.count > 0)
      yield* leaves(children3);
    else
      yield node3;
  }
}
function resolveNativeFilterMetadataOption(category3, value3) {
  const items = sourceSequence(notNull3(category3).Items);
  const exact6 = single3(items, (item3) => notNull3(item3).Id === value3);
  if (exact6 !== null)
    return exact6;
  const matches7 = items.filter((item3) => notNull3(item3).Name === value3 || notNull3(item3).Code === value3);
  if (matches7.length === 1)
    return notNull3(matches7[0]);
  throw new NativeFilterClarificationError(`Metadata option '${value3 ?? ""}' is missing or ambiguous in category '${category3.CategoryId ?? ""}'.`);
}
function nativeFilterMetadataExpression(input2, fieldName4, source3) {
  const value3 = input2.tryGetProperty("fieldContracts"), contracts = value3 === void 0 ? null : readNativeFilterFieldContractsJson(value3.getRawText()), contract3 = contracts === null ? null : single3(contracts, (item3) => notNull3(item3).FieldName === fieldName4), category3 = contract3?.Metadata;
  if (category3 == null)
    throw new NativeFilterClarificationError(contract3?.MetadataQueryError ?? "The metadata expression requires the trusted field's category options.");
  const id11 = source3.tryGetProperty("id");
  if (id11?.valueKind !== "String")
    throw new NativeFilterClarificationError("Use an exact metadata ID from the trusted category options.");
  const option = single3(sourceSequence(category3.Items), (item3) => notNull3(item3).Id === id11.getString());
  if (option === null)
    throw new NativeFilterClarificationError("The metadata expression ID is not in this field's trusted category.");
  const token2 = { type: "expr", exprType: "metadata", valueType: "string", id: option.Id, name: `${category3.Name ?? fieldName4 ?? ""}:${option.Name ?? ""}` }, tokenType = { kind: "object", name: "FilterMetadataExpression", members: Object.keys(token2).map((name) => ({ name, type: text14 })) };
  return new NativeJsonElement(serializeNativeJson([token2], { kind: "array", element: tokenType, clrArray: true }));
}
function resolveNativeFilterMetadata(filter2, contracts, currentFilter = null, hashContext) {
  if (contracts === null)
    return filter2.getRawText();
  const nodes2 = rootArray(filter2.getRawText(), hashContext), existing = currentFilter?.valueKind === "Array" ? [...leaves(rootArray(currentFilter.getRawText(), hashContext))] : [];
  for (const node3 of leaves(nodes2)) {
    if (existing.some((previous) => ["key", "left", "op", "showCus", "right"].every((key2) => NativeJsonDomNode.deepEquals(previous.get(key2), node3.get(key2)))))
      continue;
    const contract3 = single3(contracts, (item3) => notNull3(item3).FieldName === (node3.get("left")?.getValue("System.String") ?? null));
    if (contract3 === null)
      continue;
    const marker2 = node3.get("showCus");
    if (!(marker2 instanceof NativeJsonDomValue))
      continue;
    const isStatic = marker2.tryGetValue("System.Boolean");
    if (!isStatic.success || isStatic.value !== true)
      continue;
    const right = node3.get("right");
    if (!(right instanceof NativeJsonDomValue))
      continue;
    const raw3 = right.tryGetValue("System.String");
    if (!raw3.success)
      continue;
    if (contract3.Metadata === null && contract3.MetadataQueryError === null)
      continue;
    const metadata5 = contract3.Metadata;
    if (metadata5 === null)
      throw new NativeFilterClarificationError(contract3.MetadataQueryError);
    const op = node3.get("op")?.getValue("System.String"), multiple = op === "9" || op === "17", values3 = multiple ? notNull3(deserializeNativeJson(raw3.value, strings5)) : [raw3.value];
    for (let index3 = 0; index3 < values3.length; index3++)
      values3[index3] = resolveNativeFilterMetadataOption(metadata5, values3[index3]).Id;
    const value3 = multiple ? serializeNativeJson(values3, strings5) : values3[0];
    node3.set("right", NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, hashContext));
  }
  return nodes2.toJsonString(nativeFilterJsonOptions);
}

// dist/core/domains/list/native-filter-configure.js
var nullableText = { kind: "string", nullable: true };
var fieldsType = { kind: "array", element: nativeDataListMetadataJsonTypes.DataListFieldMetadata };
var nativeFilterPlanArtifactJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Filter.FilterPlanArtifact",
  constructorParameters: true,
  members: [{ name: "Plan", type: nativeFilterPlanJsonType }, { name: "Formulas", type: { kind: "dictionary", value: { kind: "json-element" }, collection: "System.Collections.Generic.IReadOnlyDictionary`2" } }]
};
var stateType2 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Filter.FilterConfigureState",
  constructorParameters: true,
  members: [
    ...["Kind", "Path", "Mode", "ControlType"].map((name) => ({ name, type: nullableText })),
    { name: "CurrentFilter", type: { kind: "json-element" } },
    { name: "Fields", type: fieldsType },
    { name: "Legacy", type: { kind: "boolean" }, defaultValue: false },
    { name: "FieldContracts", type: { kind: "array", element: nativeFilterFieldContractJsonType } },
    { name: "BoundListId", type: nullableText, defaultValue: null }
  ]
};
function readNativeFilterPlanArtifact(json6) {
  return deserializeNativeJson(json6, nativeFilterPlanArtifactJsonType, nativeFilterJsonOptions);
}
function readNativeFilterConfigureState(element18) {
  const state2 = deserializeNativeJson(element18.getRawText(), stateType2, nativeFilterJsonOptions);
  for (const field3 of state2?.Fields ?? [])
    if (field3 !== null)
      field3.Rules = normalizeNativeDataListFieldRules(field3.Rules);
  return state2;
}
var writeNativeFilterConfigureState = (state2) => serializeNativeJson(state2, stateType2, nativeFilterJsonOptions);
function normalizeNativeLookupFilterFields(input2, fields2, hashContext, strict = false, listId = null) {
  const root2 = NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, hashContext).asArray();
  const visit3 = (array19) => {
    for (const node3 of array19) {
      if (!(node3 instanceof NativeJsonDomObject))
        continue;
      const children3 = node3.get("conditions");
      if (children3 instanceof NativeJsonDomArray && children3.count > 0) {
        visit3(children3);
        continue;
      }
      const left = node3.get("left"), text58 = left instanceof NativeJsonDomValue ? left.tryGetValue("System.String") : null;
      if (!text58?.success)
        continue;
      const reference = text58.value, resolved = resolveNativeLookupFieldName(fields2, reference);
      if (resolved === null && strict)
        throw new NativeFilterClarificationError(`Field '${reference}' is missing or ambiguous in the bound list '${listId ?? ""}'.`);
      if (resolved !== null)
        node3.set("left", NativeJsonDomValue.create(resolved, nativeJsonDomTypes.string, void 0, hashContext));
    }
  };
  visit3(root2);
  return new NativeJsonElement(root2.toJsonString());
}
var nonnull2 = (value3) => {
  if (value3 === null)
    throw new NativeFilterNullReferenceError();
  return value3;
};
var readString2 = (node3, key2) => {
  const value3 = node3.tryGetProperty(key2);
  return value3?.valueKind === "String" ? value3.getString() : null;
};
function fieldMetadata(fieldId, name, internal, type3, label, isUnique, isSystem, rules3) {
  return {
    FieldID: fieldId,
    FieldName: name,
    InternalName: internal,
    Type: type3,
    DisplayName: label,
    IsUnique: isUnique,
    IsSystem: isSystem,
    ReadOnly: false,
    Rules: normalizeNativeDataListFieldRules(rules3),
    DefaultValue: null
  };
}
function resolveSourceType(field3) {
  if (field3.Type !== null && !isBuilderWhitespace(field3.Type))
    return field3.Type;
  const name = field3.FieldName, known2 = name === "Title" || name === "_Path" ? "input" : name === "ListDataID" ? "input_number" : name === "Created" || name === "Modified" ? "datepicker" : name === "CreatedBy" || name === "ModifiedBy" ? "identity-picker" : null;
  if (known2 !== null)
    return known2;
  if (name === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'input')", void 0, "input");
  const match2 = /^(Text|Datetime|Decimal|Bigint|Bit)[1-9][0-9]*$/.exec(name);
  if (match2 !== null && match2[0].length === name.length)
    return match2[1] === "Text" ? "input" : match2[1] === "Datetime" ? "datepicker" : match2[1] === "Bit" ? "switch" : "input_number";
  throw new NativeFilterClarificationError(`Cannot infer the storage type of field '${name}'; supply its type for this non-standard FieldName.`);
}
function nativeFilterSourceFields(source3) {
  if (source3.Fields == null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", void 0, "source");
  return source3.Fields.map((value3) => {
    const field3 = nonnull2(value3);
    return fieldMetadata("", field3.FieldName, field3.InternalName ?? field3.FieldName, resolveSourceType(field3), field3.DisplayName ?? field3.FieldName, false, false, field3.Rules.clone());
  });
}
var nativeFilterScopeFields = (fields2) => {
  if (fields2 == null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", void 0, "source");
  return fields2.map((value3) => {
    const field3 = nonnull2(value3);
    return fieldMetadata(field3.FieldId, field3.FieldName, field3.InternalName, field3.Type, field3.DisplayName, field3.IsUnique, field3.IsSystem, field3.Rules);
  });
};
function readNativeFilterTrustedControlFields(intent3) {
  const source3 = intent3.tryGetProperty("fields");
  if (source3?.valueKind !== "Array")
    return null;
  const fields2 = [];
  for (const field3 of source3.enumerateArray()) {
    if (field3.valueKind !== "Object")
      return null;
    const name = readString2(field3, "id") ?? readString2(field3, "fieldName") ?? readString2(field3, "FieldName"), type3 = readString2(field3, "type") ?? readString2(field3, "Type");
    if (name === null || isBuilderWhitespace(name) || type3 === null || isBuilderWhitespace(type3))
      return null;
    const label = readString2(field3, "label") ?? readString2(field3, "name") ?? readString2(field3, "displayName") ?? name, value3 = field3.tryGetProperty("rules"), rules3 = value3?.valueKind === "Object" ? value3.clone() : new NativeJsonElement("{}");
    fields2.push(fieldMetadata("", name, name, type3, label, false, false, rules3));
  }
  return fields2;
}
function containsNativeFilterFormulaRequirement(element18) {
  if (element18.valueKind === "Object")
    return [...element18.enumerateObject()].some((property7) => property7.name === "formulaRequirement" || property7.name === "formulaRef" || containsNativeFilterFormulaRequirement(property7.value));
  return element18.valueKind === "Array" && [...element18.enumerateArray()].some(containsNativeFilterFormulaRequirement);
}
function normalizeNativeFilterPlanRequirement(requirement, { hashContext }) {
  if (requirement.valueKind !== "Object")
    return requirement;
  const root2 = nonnull2(NativeJsonDomNode.parse(requirement.getRawText(), void 0, {}, hashContext)).asObject(), operation = root2.get("operation");
  let changed3 = false;
  const name = operation instanceof NativeJsonDomValue ? operation.tryGetValue("System.String") : null;
  if (name?.success && ordinalIgnoreCaseKey(name.value) === "MODIFY") {
    root2.set("operation", NativeJsonDomValue.create("update", nativeJsonDomTypes.string, void 0, hashContext));
    changed3 = true;
  }
  const rawMatch = root2.get("match");
  if (root2.containsKey("changes") || !(rawMatch instanceof NativeJsonDomObject))
    return changed3 ? new NativeJsonElement(root2.toJsonString()) : requirement;
  const match2 = rawMatch.deepClone().asObject(), field3 = match2.get("fieldName");
  if (field3 !== null) {
    match2.set("left", field3.deepClone());
    match2.remove("fieldName");
  }
  const comparison = match2.get("operator"), comparisonName = comparison instanceof NativeJsonDomValue ? comparison.tryGetValue("System.String") : null;
  if (comparisonName?.success) {
    match2.set("op", NativeJsonDomValue.create(nativeFilterOperator(comparisonName.value), nativeJsonDomTypes.string, void 0, hashContext));
    match2.remove("operator");
  }
  const value3 = match2.get("value");
  if (value3 !== null) {
    match2.set("right", value3.deepClone());
    match2.remove("value");
  }
  const change = new NativeJsonDomObject(void 0, void 0, hashContext);
  change.set("match", match2);
  for (const key2 of ["set", "all", "index", "groupKey"]) {
    const node3 = root2.get(key2);
    if (node3 !== null)
      change.set(key2, node3.deepClone());
  }
  for (const key2 of ["match", "set", "all", "index", "groupKey"])
    root2.remove(key2);
  root2.set("changes", new NativeJsonDomArray([change], void 0, hashContext));
  return new NativeJsonElement(root2.toJsonString());
}

// dist/core/domains/list/native-filter-formula-validation.js
function collectNativeFilterFormulaExpressions(value3) {
  const expressions = [];
  function collect2(nodes2) {
    for (const node3 of nodes2.enumerateArray()) {
      const children3 = node3.tryGetProperty("conditions");
      if (children3 !== void 0 && children3.getArrayLength() > 0)
        collect2(children3);
      else if (node3.tryGetProperty("showCus")?.valueKind === "False") {
        const right = node3.tryGetProperty("right");
        if (right?.valueKind === "Array")
          expressions.push(right);
      }
    }
  }
  collect2(value3);
  return expressions;
}
function collectNativeFilterFormulaFunctions(expression) {
  const functions = /* @__PURE__ */ new Set();
  function walk3(element18) {
    if (element18.valueKind === "Object") {
      const functionName = element18.tryGetProperty("func");
      if (functionName !== void 0)
        functions.add(functionName.getString());
      for (const property7 of element18.enumerateObject())
        walk3(property7.value);
    } else if (element18.valueKind === "Array")
      for (const child2 of element18.enumerateArray())
        walk3(child2);
  }
  walk3(expression);
  return [...functions];
}

// dist/core/domains/list/native-filter-target.js
var argument4 = (message2, parameter) => {
  throw new NativeJsonValueError("ArgumentException", message2, void 0, parameter);
};
var nonnull3 = (value3) => {
  if (value3 === null)
    throw new NativeFilterNullReferenceError();
  return value3;
};
var at5 = (node3, keys) => {
  for (const key2 of keys)
    node3 = node3?.get(key2) ?? null;
  return node3;
};
var string16 = (node3) => node3?.getValue("System.String") ?? null;
function pointerParts3(pointer2) {
  if (pointer2 == null || isBuilderWhitespace(pointer2) || !pointer2.startsWith("/"))
    argument4(`'${pointer2 ?? ""}' is not a valid non-root JSON Pointer. (Parameter 'pointer')`, "pointer");
  const parts2 = pointer2.split("/").slice(1);
  if (parts2.length === 0 || parts2.some((value3) => value3.length === 0))
    argument4(`'${pointer2}' is not a valid non-root JSON Pointer. (Parameter 'pointer')`, "pointer");
  return parts2.map((value3) => value3.replaceAll("~1", "/").replaceAll("~0", "~"));
}
var escape5 = (value3) => value3.replaceAll("~", "~0").replaceAll("/", "~1");
var NativeFilterTarget = class {
  Root;
  Parent;
  Property;
  Owner;
  Type;
  hashContext;
  constructor(Root, Parent, Property, Owner, Type, hashContext) {
    this.Root = Root;
    this.Parent = Parent;
    this.Property = Property;
    this.Owner = Owner;
    this.Type = Type;
    this.hashContext = hashContext;
  }
  get Current() {
    return new NativeJsonElement((this.Parent.get(this.Property) ?? new NativeJsonDomArray(void 0, void 0, this.hashContext)).toJsonString());
  }
  get IsLookupControlFilter() {
    return this.Property === "listfilter" && (this.Type === "lookup" || this.Type === "lookup-list");
  }
  set(value3) {
    this.Parent.set(this.Property, NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, this.hashContext));
    if (this.Type === "knowledge-source")
      this.Parent.set("FilterConfigured", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, this.hashContext));
  }
  get ListId() {
    return string16(this.Parent.get("ListID")) ?? string16(at5(this.Owner, ["attrs", "data", "list", "ListID"])) ?? string16(at5(this.Owner, ["attrs", "listid"])) ?? string16(at5(this.Owner, ["attrs", "querydata_list", "ListID"])) ?? string16(at5(this.Owner, ["attrs", "list", "ListID"])) ?? string16(at5(this.Owner, ["properties", "listid"])) ?? string16(at5(this.Owner, ["exts", "attr", "ListID"])) ?? string16(at5(this.Owner, ["exts", "ListID"])) ?? string16(at5(this.Owner, ["Rules", "listid"]));
  }
};
function parseNativeFilterTargetDocument(definition2, hashContext) {
  return nonnull3(NativeJsonDomNode.parse(definition2.getRawText(), void 0, {}, hashContext));
}
function routeNativeFilterTarget(path, definition2, knowledge, hashContext, tryParseInt32) {
  if (knowledge !== void 0) {
    const state2 = knowledge;
    if (state2.Draft === null || state2.Completed)
      argument4("Prepare knowledge source settings before filtering; completed knowledge is immutable.");
    const parts3 = pointerParts3(path), index3 = parts3.length === 3 ? tryParseInt32(parts3[1]) : null;
    if (parts3.length !== 3 || parts3[0] !== "sources" || parts3[2] !== "Conditions" || index3 === null || index3 < 0 || index3 >= state2.SourceCount || parts3[1] !== String(index3))
      argument4("Knowledge filter path must be /sources/{index}/Conditions from app_knowledge_prepare.");
    const root3 = nonnull3(state2.Draft), source3 = nonnull3(nonnull3(root3.get("sources")).get(index3)).asObject();
    return new NativeFilterTarget(root3, source3, "Conditions", source3, "knowledge-source", hashContext);
  }
  const root2 = parseNativeFilterTargetDocument(nonnull3(definition2), hashContext), parts2 = pointerParts3(path);
  if (/~(?![01])/.test(path))
    argument4("Invalid JSON Pointer escape.");
  const candidates2 = [];
  let current = root2;
  for (let index3 = 0; index3 < parts2.length; index3++) {
    if (current instanceof NativeJsonDomObject)
      candidates2.push(current);
    if (index3 === parts2.length - 1)
      break;
    if (current instanceof NativeJsonDomObject) {
      const previous = current.get(parts2[index3]);
      if (previous === null) {
        const created = new NativeJsonDomObject(void 0, void 0, hashContext);
        current.set(parts2[index3], created);
        current = created;
      } else
        current = previous;
    } else if (current instanceof NativeJsonDomArray) {
      const position = tryParseInt32(parts2[index3]);
      current = position !== null && position >= 0 && position < current.count ? current.getAt(position) : null;
    } else
      current = null;
    if (current === null)
      argument4("The Filter parent path does not exist.");
  }
  if (!(current instanceof NativeJsonDomObject))
    argument4("A Filter must be an object property.");
  const parent = current, reversed = [...candidates2].reverse(), owner = reversed.find((value3) => ["attrs", "properties", "exts", "Rules"].some((key2) => value3.get(key2) instanceof NativeJsonDomObject) || value3.containsKey("LayoutView")) ?? reversed.find((value3) => value3.get("type") instanceof NativeJsonDomValue || value3.get("Type") instanceof NativeJsonDomValue || value3.get("stencil") instanceof NativeJsonDomObject || value3.containsKey("LayoutView")) ?? (root2 instanceof NativeJsonDomObject ? root2 : parent), typeNode = owner.get("type"), typeResult = typeNode instanceof NativeJsonDomValue ? typeNode.tryGetValue("System.String") : null, fieldTypeNode = owner.get("Type"), fieldType2 = fieldTypeNode instanceof NativeJsonDomValue ? fieldTypeNode.tryGetValue("System.String") : null, type3 = string16(at5(owner, ["stencil", "id"])) ?? (typeResult?.success ? typeResult.value : null) ?? (fieldType2?.success && fieldType2.value === "lookup" && owner.get("Rules") === parent ? "lookup" : null) ?? (owner.containsKey("LayoutView") ? "list-layout" : "filter");
  return new NativeFilterTarget(root2, parent, parts2[parts2.length - 1], owner, type3, hashContext);
}
function ownerSchemaPath(owner, type3, fieldType2, stencil3) {
  if (stencil3 === "QueryData" || stencil3 === "ContentList")
    return `schemas/workflow/node/${stencil3}/schema.json`;
  if (type3 === "querydata" || type3 === "setdatalist")
    return `schemas/action/step/${type3}/schema.json`;
  if (fieldType2 === "lookup")
    return "schemas/datalist/field/lookup/schema.json";
  if (owner.containsKey("LayoutView")) {
    const node3 = owner.get("Type"), value3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue("System.Int32") : null;
    if (!value3?.success || !Object.hasOwn(LAYOUT_CONTRACTS, String(value3.value)))
      argument4("Layout Type must be a supported integer before resolving a layout Schema path.");
    return layoutResources(value3.value).schema;
  }
  return type3 !== null && /^[A-Za-z0-9-]*$/.test(type3) ? `schemas/control/${type3}/schema.json` : null;
}
function schemaScopes(path) {
  return path.startsWith("schemas/workflow/") ? ["workflow"] : path.startsWith("schemas/control/") ? ["control"] : path.startsWith("schemas/action/step/") ? ["action/step"] : ["datalist"];
}
function* enumerateNativeFilterSchemaOwners(node3, path) {
  if (node3 instanceof NativeJsonDomObject) {
    const typeNode = node3.get("type"), fieldNode2 = node3.get("Type"), type3 = typeNode instanceof NativeJsonDomValue ? typeNode.tryGetValue("System.String") : null, field3 = fieldNode2 instanceof NativeJsonDomValue ? fieldNode2.tryGetValue("System.String") : null, schemaPath2 = ownerSchemaPath(node3, type3?.success ? type3.value : null, field3?.success ? field3.value : null, string16(at5(node3, ["stencil", "id"])));
    if (schemaPath2 !== null)
      yield { owner: node3, path, schemaPath: schemaPath2, scopes: schemaScopes(schemaPath2) };
    for (const [key2, child2] of node3)
      yield* enumerateNativeFilterSchemaOwners(child2, path + "/" + escape5(key2));
  } else if (node3 instanceof NativeJsonDomArray)
    for (let index3 = 0; index3 < node3.count; index3++)
      yield* enumerateNativeFilterSchemaOwners(node3.getAt(index3), path + "/" + index3);
}
function collectNativeFilterSchemaPaths(owner, path, content, hashContext, paths3) {
  const configurations = NativeJsonDomNode.parse(content, void 0, {}, hashContext)?.get("configurations");
  if (configurations instanceof NativeJsonDomObject)
    discover(owner, configurations, path);
  function discover(value3, properties3, path2) {
    for (const [key2, raw3] of properties3) {
      if (!(raw3 instanceof NativeJsonDomObject))
        continue;
      let declaration = raw3;
      const childPath = path2 + "/" + escape5(key2);
      if (declaration.get("isDataFilter")?.getValue("System.Boolean") === true) {
        paths3.add(childPath);
        continue;
      }
      const description = declaration.get("description"), text58 = description instanceof NativeJsonDomValue ? description.tryGetValue("System.String") : null;
      if (text58?.success && trimBuilderWhitespace(text58.value).startsWith("{"))
        declaration = nonnull3(NativeJsonDomNode.parse(text58.value, void 0, {}, hashContext)).asObject();
      const child2 = value3.get(key2), childProperties = declaration.get("properties");
      if (child2 instanceof NativeJsonDomObject && childProperties instanceof NativeJsonDomObject)
        discover(child2, childProperties, childPath);
      else if (child2 instanceof NativeJsonDomArray) {
        const itemProperties = at5(declaration, ["items", "properties"]);
        if (itemProperties instanceof NativeJsonDomObject)
          for (let index3 = 0; index3 < child2.count; index3++) {
            const item3 = child2.getAt(index3);
            if (item3 instanceof NativeJsonDomObject)
              discover(item3, itemProperties, childPath + "/" + index3);
          }
      }
    }
  }
}
export { nativeFormSectionContinuationType, nativeAIJsonStorageOptions, evaluateNativeEmbeddedSchema, nativeDataListLayoutDefinitionJsonType, normalizeNativeDataListLayoutDefinition, nativeFilterOperator, applyNativeFilterRawSchema, nativeContextScopeChainJsonType, nativeFormReportDefinitionJsonType, readCompleteNativeFormReportDefinition, nativeContextFramesJsonType, writeNativeDataListLayoutDefinition, withNativeDefaultViewTitle, parseNativeWorkflowDelegatedIntent, validateNativeFilterOutputRawSchema, allowNativeObjectSchemaAdditionalProperties, nativeFilterPlanArtifactJsonType, NATIVE_AI_JSON_DEFAULT_MAX_DEPTH, prepareViewLayoutUpdate, compileNativeFilterOutputSchema, NativeFilterClarificationError, resolveNativeLookupFieldName, nativeFilterEffectiveType, nativeFilterAllowedOperators, applyNativeFilter, createNativeFilterMutationOutputSchema, NativeFilterMutationEngine, readNativeDataListLayoutDefinition, NativeFilterHostException, nativeFilterExceptionType, nativeFilterExceptionMessage, readNativeFilterCheckpointMetadata, parseNativeDataFilterConfiguration, serializeNativeDataFilterStaticValue, buildNativeDataFilterConfiguration, getNativeDataFilterRequestedFields, nativeDataFilterPlanningInput, getNativeDataFilterTargetPath, findNativeDataFilterLeafByKey, readNativeDataFilterControlString, ensureNativeDataFilterDataSource, applyNativeDataFilterControl, buildNativeDataFilterFormulaTask, nativeDirectFormulaSourceSchemaPath, nativeDirectFormulaResourceScopes, nativeDirectFormulaCatalogPath, NativeDirectFormulaBuilder, nativeDirectFormulaMatchesCatalogReference, findNativeDelegatedPlanIntent, nativeDelegatedTaskInstructions, hasNativeNonEmptyControlType, tryParseNativeStructuredControlIntent, resolveNativeWorkflowDelegatedIntent, resolveNativeWorkflowObjectKey, resolveNativeListDelegatedIntent, nativeFormReportInfoDefinitionJsonType, writeCompleteNativeFormReportDefinition, readCompleteNativeFormReportBackingRules, resolveCompleteNativeFormReportFieldType, createCompleteNativeFormReportFields, nativeFormReportDefinitionSchemaPath, NativeFormReportConfigurationError, buildCompleteNativeFormReportInputSchema, nativeContextFrameJsonType, readNativeContextFrame, writeNativeContextFrame, readNativeContextScopeChain, writeNativeContextScopeChain, prepareCompleteNativeAkAgentInitializationPatch, mergeCompleteNativeAkAgentDefinitionNodes, readCompleteNativeAkAgentDefinitionPatch, compareCompleteNativeAkAgentDefinitionChanges, resumeNativeFormSection, resumeNativeFormSectionWithDomContext, resumeNativeFormSectionFromState, createNativeAIJsonOptions, executeCompleteNativeAkAgentDefinition, executeCompleteNativeAkAgentInitialization, executeCompleteNativeAkAgentUpdate, readCompleteNativeAkAgentToolContract, buildCompleteNativeAkAgentInputSchema, nativeFilterFieldContractJsonType, readNativeFilterFieldContractsJson, requireNativeFilterMetadataValue, requireNativeFilterMetadataSequence, resolveNativeFilterMetadataOption, nativeFilterMetadataExpression, resolveNativeFilterMetadata, readNativeFilterPlanArtifact, readNativeFilterConfigureState, writeNativeFilterConfigureState, normalizeNativeLookupFilterFields, nativeFilterSourceFields, nativeFilterScopeFields, readNativeFilterTrustedControlFields, containsNativeFilterFormulaRequirement, normalizeNativeFilterPlanRequirement, collectNativeFilterFormulaExpressions, collectNativeFilterFormulaFunctions, NativeFilterTarget, parseNativeFilterTargetDocument, routeNativeFilterTarget, enumerateNativeFilterSchemaOwners, collectNativeFilterSchemaPaths };
