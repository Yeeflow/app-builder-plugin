import "./chunk-MILB6EIB-part23.js";
import { NativeChildRuntimeError, trimBuilderWhitespace, isBuilderWhitespace, NativeJsonElement, NativeJsonParseError, ordinalIgnoreCaseKey, parseNativeGuidExact, parseNativeGuid, nativePlanRefJsonType, NativeJsonDocument } from "./chunk-MILB6EIB-part0.js";
import { NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomObject, nativeFormTraverse, nativeFormDomView, nativeFormDomNode, NativeFormTreeVisitAction, NativeJsonDomArray, NativeJsonDomNode, serializeNativeFormDefinition, elementEquals } from "./chunk-MILB6EIB-part7.js";
import { serializeNativeJson, NativeJsonSerializerError, deserializeNativeJson, NativeJsonDictionary } from "./chunk-MILB6EIB-part6.js";
import { allowNativeObjectSchemaAdditionalProperties, nativeContextScopeChainJsonType } from "./chunk-MILB6EIB-part15.js";
import { nativeWorkflowVariablesJsonType, nativeFormulaWorkflowFrameJsonType, lowerNativeUriInvariant } from "./chunk-MILB6EIB-part9.js";
import { compileNativeJsonSchemaRaw } from "./chunk-MILB6EIB-part3.js";
import { getNativeSchemaLeafIssues } from "./chunk-MILB6EIB-part2.js";
import { anyNativeListSequence, nativeListObject, nativeListEnumerable, convertNativeDataListFieldToWorkflowFormControl, readNativeListAgentContextFrame, mapNativeListSequence, singleNativeListSequence, getNextNativeDataListFieldIndex, createNativeDataListFieldName, filterSequence, allNativeListSequence, concatNativeListSequence } from "./chunk-MILB6EIB-part11.js";
import { nativeRequirementSourceJsonType, nativeDesignRequirementJsonType, serializeNativeWorkflowExpression } from "./chunk-MILB6EIB-part19.js";
import { NativeRegexMatcher } from "./chunk-MILB6EIB-part20.js";
import { requireNativeWorkflowNodeReference, findNativeWorkflowNodeGraphElement, getNativeWorkflowNodeExpressionKind, NativeWorkflowNodeExpressionKind, nativeWorkflowNodeReferenceJsonType } from "./chunk-MILB6EIB-part21.js";
import { tryNativeListJsonInteger } from "./chunk-MILB6EIB-part16.js";
import { taskOutcomeSourceId, taskOutcomeConstant } from "./chunk-MILB6EIB-part5.js";
import { resolveNativeDataReportMergeOutput } from "./chunk-MILB6EIB-part23.js";


// dist/core/domains/workflow/native-workflow-form-operations.js
function n(value3) {
  if (value3 == null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return value3;
}
function enumerable(value3) {
  if (value3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return value3;
}
function getRequiredNativeWorkflowDefinition(definition2) {
  if (definition2 !== null)
    return definition2;
  throw new NativeChildRuntimeError("AIExecutionStateException", "Workflow definition must be initialized by workflow_initialize before child artifacts are applied.", "AI_EXECUTION_INVALID_STATE");
}
function getNativeWorkflowDefinitionBody(definition2) {
  return n(n(definition2).DefinitionJson);
}
function findNativeWorkflowFormsByName(definition2, type3, title, primitives) {
  return enumerable(getNativeWorkflowDefinitionBody(definition2).PageUrls).filter((form4) => {
    if (primitives.Json.GetInt32(form4.getProperty("type")) !== type3)
      return false;
    const value3 = form4.getProperty("title").getString();
    return (value3 === null ? null : trimBuilderWhitespace(value3)) === trimBuilderWhitespace(n(title));
  });
}
function nativeWorkflowFormNameConflict(matches7) {
  return "Multiple Forms have this type and name. Use an explicit existing Form ID: " + enumerable(matches7).map((form4) => form4.getProperty("id").getString() ?? "").join(", ");
}
function referencesNativeWorkflowFormAction(attrs, propertyName2, actionId) {
  const value3 = attrs.get(propertyName2);
  if (!(value3 instanceof NativeJsonDomValue))
    return false;
  const read7 = value3.tryGetValue(nativeJsonDomTypes.string);
  return read7.success && read7.value === actionId;
}
function isNativeWorkflowFormActionReferenced(formDefinition, actionId) {
  const formAction = formDefinition.get("formAction");
  if (formAction instanceof NativeJsonDomObject)
    for (const [, value3] of formAction) {
      if (!(value3 instanceof NativeJsonDomValue))
        continue;
      const read7 = value3.tryGetValue(nativeJsonDomTypes.string);
      if (read7.success && read7.value === actionId)
        return true;
    }
  let referenced = false;
  nativeFormTraverse(nativeFormDomView(formDefinition.get("children") ?? null), (control) => {
    const physical = n(nativeFormDomNode(control)).asObject(), attrs = physical.get("attrs");
    referenced = attrs instanceof NativeJsonDomObject && (referencesNativeWorkflowFormAction(attrs, "control_event_rule", actionId) || referencesNativeWorkflowFormAction(attrs, "input_change_action", actionId) || referencesNativeWorkflowFormAction(attrs, "control_action", actionId));
    return { action: referenced ? NativeFormTreeVisitAction.Stop : NativeFormTreeVisitAction.Continue };
  });
  return referenced;
}
function removeNativeWorkflowRequestSubmitAction(copiedForm) {
  const formDefinition = copiedForm.get("formdef");
  if (!(formDefinition instanceof NativeJsonDomObject))
    return;
  const formAction = formDefinition.get("formAction");
  if (!(formAction instanceof NativeJsonDomObject))
    return;
  const submitValue = formAction.get("onSubmit");
  if (!(submitValue instanceof NativeJsonDomValue))
    return;
  const read7 = submitValue.tryGetValue(nativeJsonDomTypes.string);
  if (!read7.success)
    return;
  const submitActionId = read7.value;
  formAction.remove("onSubmit");
  if (submitActionId === null || isBuilderWhitespace(submitActionId) || isNativeWorkflowFormActionReferenced(formDefinition, submitActionId))
    return;
  const actions2 = formDefinition.get("actions");
  if (!(actions2 instanceof NativeJsonDomArray))
    return;
  for (let index3 = actions2.count - 1; index3 >= 0; index3--) {
    const action2 = actions2.get(index3);
    if (action2 instanceof NativeJsonDomObject && action2.get("id")?.getValue(nativeJsonDomTypes.string) === submitActionId)
      actions2.removeAt(index3);
  }
}
function copyNativeWorkflowFormWithNewId(source3, formName, formType, isRequestForm, primitives) {
  const node3 = NativeJsonDomNode.parse(source3.getRawText(), void 0, {}, primitives.JsonDomHashContext);
  if (node3 === null)
    throw new NativeChildRuntimeError("AIExecutionStateException", "The source Workflow Form could not be serialized.", "AI_EXECUTION_INVALID_STATE");
  const copied = node3.asObject(), scalar6 = (value3) => NativeJsonDomValue.create(value3, typeof value3 === "string" ? nativeJsonDomTypes.string : typeof value3 === "boolean" ? nativeJsonDomTypes.boolean : nativeJsonDomTypes.int32, void 0, primitives.JsonDomHashContext);
  copied.set("id", scalar6(primitives.NewGuidString()));
  copied.set("type", scalar6(formType));
  copied.set("title", scalar6(formName));
  n(copied.get("formdef")).asObject().set("title", scalar6(formName));
  n(copied.get("formdef")).asObject().set("pagetype", scalar6(formType));
  if (isRequestForm) {
    removeNativeWorkflowRequestSubmitAction(copied);
    nativeFormTraverse(nativeFormDomView(copied.get("formdef")?.get("children") ?? null), (control) => {
      n(nativeFormDomNode(control)).asObject().set("readonly", scalar6(true));
      return { action: NativeFormTreeVisitAction.Continue };
    });
  }
  return new NativeJsonElement(serializeNativeFormDefinition(nativeFormDomView(copied)), { maxDepth: 224 });
}
function* findNativeWorkflowFormStringValue(value3, expected2, path) {
  switch (value3.valueKind) {
    case "Object":
      for (const property7 of value3.enumerateObject())
        yield* findNativeWorkflowFormStringValue(property7.value, expected2, path + "." + property7.name);
      break;
    case "Array": {
      let index3 = 0;
      for (const item3 of value3.enumerateArray()) {
        yield* findNativeWorkflowFormStringValue(item3, expected2, `${path}[${index3}]`);
        index3++;
      }
      break;
    }
    case "String":
      if (value3.getString() === expected2)
        yield path;
      break;
  }
}
function* findNativeWorkflowFormReferences(definition2, formId) {
  const arrayType = { kind: "array", element: { kind: "json-element" } };
  const nodes2 = new NativeJsonElement(serializeNativeJson(getNativeWorkflowDefinitionBody(definition2).Nodes, arrayType, "context"), { maxDepth: 224 });
  yield* findNativeWorkflowFormStringValue(nodes2, formId, "$.definitionJson.childshapes");
  const otherForms = enumerable(getNativeWorkflowDefinitionBody(definition2).PageUrls).filter((form4) => form4.getProperty("id").getString() !== formId);
  const forms = new NativeJsonElement(serializeNativeJson(otherForms, arrayType, "context"), { maxDepth: 224 });
  yield* findNativeWorkflowFormStringValue(forms, formId, "$.definitionJson.pageurls");
}

// dist/core/domains/workflow/native-workflow-variable-operations.js
function n2(value3) {
  if (value3 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return value3;
}
function normalizeNativeWorkflowVariableCategory(category3) {
  const value3 = category3 === null ? "" : trimBuilderWhitespace(category3);
  return ["basic", "listref", "filter", "tempVars"].includes(value3) ? value3 : null;
}
function buildNativeWorkflowVariableUpsertInputSchema(schemaJson, primitives) {
  const schema4 = n2(NativeJsonDomNode.parse(schemaJson, void 0, {}, primitives.JsonDomHashContext)).asObject();
  const definitions = schema4.get("$defs")?.deepClone().asObject();
  if (definitions == null)
    throw new NativeChildRuntimeError("AIBuilderConfigurationException", "Workflow variable Schema 'schemas/workflow/variables/schema.json' must define reusable contracts.", "AI_CONFIGURATION_INVALID");
  for (const [, definition2] of definitions)
    allowNativeObjectSchemaAdditionalProperties(definition2);
  const branches = new NativeJsonDomArray([], void 0, primitives.JsonDomHashContext);
  for (const [category3, definition2] of [["basic", "basicVariable"], ["listref", "listReference"], ["filter", "idReference"], ["tempVars", "idReference"]]) {
    const branch = n2(NativeJsonDomNode.parse('{"type":"object","additionalProperties":false,"required":["category","variable"],"properties":{"category":{},"variable":{}}}', void 0, {}, primitives.JsonDomHashContext)).asObject();
    const properties3 = n2(branch.get("properties")).asObject();
    n2(properties3.get("category")).asObject().set("const", NativeJsonDomValue.create(category3, nativeJsonDomTypes.string, void 0, primitives.JsonDomHashContext));
    n2(properties3.get("variable")).asObject().set("$ref", NativeJsonDomValue.create("#/$defs/" + definition2, nativeJsonDomTypes.string, void 0, primitives.JsonDomHashContext));
    branches.add(branch);
  }
  return new NativeJsonDomObject([["oneOf", branches], ["$defs", definitions]], void 0, primitives.JsonDomHashContext).toJsonString();
}
function serializeNativeWorkflowVariables(variables6, primitives) {
  const serialized = n2(NativeJsonDomNode.serializeToNode(variables6, {
    clrType: "Akmii.AIBuilder.Engine.Context.AIWorkflowVariablesContext",
    jsonType: nativeWorkflowVariablesJsonType,
    serializerOptions: "context"
  }, primitives.JsonDomHashContext)).asObject();
  if (serialized.get("tempVars") === null)
    serialized.set("tempVars", new NativeJsonDomArray([], void 0, primitives.JsonDomHashContext));
  return serialized;
}
function findNativeWorkflowVariableById(entries2, id11) {
  for (let index3 = 0; index3 < entries2.count; index3++)
    if (entries2.get(index3)?.get("id")?.getValue(nativeJsonDomTypes.string) === id11)
      return index3;
  return -1;
}
function normalizeNativeWorkflowVariablesForValidation(variables6, primitives) {
  const validation5 = variables6.deepClone().asObject(), lists = validation5.get("listref");
  if (lists instanceof NativeJsonDomArray) {
    for (const list8 of lists)
      if (list8 instanceof NativeJsonDomObject) {
        const fields2 = list8.get("fields");
        if (fields2 instanceof NativeJsonDomArray) {
          for (const field3 of fields2)
            if (field3 instanceof NativeJsonDomObject) {
              const type3 = field3.get("type");
              if (!(type3 instanceof NativeJsonDomValue))
                continue;
              const name = type3.tryGetValue(nativeJsonDomTypes.string);
              if (!name.success || name.value !== "lookup")
                continue;
              const value3 = field3.get("value");
              if (!(value3 instanceof NativeJsonDomValue))
                continue;
              const read7 = value3.tryGetValue(nativeJsonDomTypes.string);
              if (!read7.success)
                continue;
              try {
                field3.set("value", NativeJsonDomNode.parse(read7.value, void 0, {}, primitives.JsonDomHashContext));
              } catch (error2) {
                if (!(error2 instanceof NativeJsonParseError) && !(error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException") && !primitives.ExceptionIs(error2, "JsonException"))
                  throw error2;
              }
            }
        }
      }
  }
  return validation5;
}
function getNativeWorkflowVariableValidationIssues(variables6, schemaJson, primitives) {
  const validationVariables = normalizeNativeWorkflowVariablesForValidation(variables6, primitives), schema4 = n2(NativeJsonDomNode.parse(schemaJson, void 0, {}, primitives.JsonDomHashContext));
  allowNativeObjectSchemaAdditionalProperties(schema4);
  const compiler = compileNativeJsonSchemaRaw(schema4.toJsonString()), validation5 = compiler.evaluateHierarchyText(primitives.SerializeDefaultNodeToElement(validationVariables).getRawText());
  return validation5.valid ? null : [...new Set(getNativeSchemaLeafIssues(validation5))].slice(0, 20);
}
function buildNativeWorkflowVariableReferenceValues(category3, id11, entry) {
  const ids = /* @__PURE__ */ new Set([id11]), fields2 = category3 === "listref" ? entry?.get("fields") : null;
  if (fields2 instanceof NativeJsonDomArray)
    for (const field3 of fields2) {
      const fieldId = field3?.get("id")?.getValue(nativeJsonDomTypes.string);
      if (fieldId != null && !isBuilderWhitespace(fieldId))
        ids.add(fieldId);
    }
  for (const ownedId of [...ids])
    for (const prefix4 of ["__variables_", "__list_", "__filter_", "__temp_"])
      ids.add(prefix4 + ownedId);
  return ids;
}
function* findNativeWorkflowVariableStringValue(value3, expected2, path) {
  switch (value3.valueKind) {
    case "Object":
      for (const property7 of value3.enumerateObject())
        yield* findNativeWorkflowVariableStringValue(property7.value, expected2, path + "." + property7.name);
      break;
    case "Array": {
      let index3 = 0;
      for (const item3 of value3.enumerateArray()) {
        yield* findNativeWorkflowVariableStringValue(item3, expected2, `${path}[${index3}]`);
        index3++;
      }
      break;
    }
    case "String":
      if (expected2.has(value3.getString()))
        yield path;
      break;
  }
}
function* findNativeWorkflowVariableReferences(definition2, values3, listReferenceId = null) {
  if (listReferenceId !== null) {
    const basic = getNativeWorkflowDefinitionBody(definition2).Variables?.Basic ?? [];
    for (const [index3, entry] of basic.entries()) {
      if ((entry?.Type === "list" || entry?.Type === "dict") && entry.Value?.valueKind === "String" && entry.Value.getString() === listReferenceId)
        yield `$.definitionJson.variables.basic[${index3}].value`;
    }
  }
  const type3 = { kind: "array", element: { kind: "json-element" } };
  const forms = new NativeJsonElement(serializeNativeJson(getNativeWorkflowDefinitionBody(definition2).PageUrls, type3, "context"), { maxDepth: 224 });
  yield* findNativeWorkflowVariableStringValue(forms, values3, "$.definitionJson.pageurls");
  const nodes2 = new NativeJsonElement(serializeNativeJson(getNativeWorkflowDefinitionBody(definition2).Nodes, type3, "context"), { maxDepth: 224 });
  yield* findNativeWorkflowVariableStringValue(nodes2, values3, "$.definitionJson.childshapes");
}

// dist/core/domains/workflow/native-workflow-form-binding-validators.js
function read6(value3, name) {
  const item3 = value3.tryGetProperty(name);
  return item3?.valueKind === "String" ? item3.getString() : null;
}
function issue3(Code, Path, Message, Fragment, SuggestedFix = null) {
  return { Code, Path, Message, Fragment, SchemaPath: null, SuggestedFix };
}
function validateNativeWorkflowFormListFieldBindings(definition2, list8, variables6, primitives) {
  const issues = [];
  if (list8 === null)
    return issues;
  function visit3(value3, path) {
    if (value3.valueKind === "Array") {
      let index3 = 0;
      for (const item3 of value3.enumerateArray())
        visit3(item3, `${path}[${index3++}]`);
      return;
    }
    if (value3.valueKind !== "Object")
      return;
    const binding3 = read6(value3, "binding"), nativeBinding = binding3?.startsWith("____customListFields_") === true, flag2 = value3.tryGetProperty("isListControl"), nativeControl = flag2?.valueKind === "True", nativeName = read6(value3, "nv_label");
    const workflowVariable2 = binding3 !== null && variables6 !== null && (anyNativeListSequence(variables6.Basic, (variable5) => nativeListObject(variable5).Id === binding3) || anyNativeListSequence(variables6.ListReferences, (variable5) => nativeListObject(variable5).Id === binding3) || anyNativeListSequence(variables6.Filters, (variable5) => nativeListObject(variable5).Id === binding3) || anyNativeListSequence(variables6.TemporaryVariables, (variable5) => nativeListObject(variable5).Id === binding3));
    let field3 = null;
    for (const candidate2 of nativeListEnumerable(nativeListObject(list8).Fields))
      if (binding3 !== null && (binding3 === nativeListObject(candidate2).FieldId || binding3 === "____customListFields_" + (nativeListObject(candidate2).InternalName ?? "")) || !workflowVariable2 && nativeName === "field_" + (nativeListObject(candidate2).FieldName ?? "")) {
        field3 = candidate2;
        break;
      }
    if (field3 !== null || nativeBinding || nativeControl) {
      const expected2 = field3 === null ? null : convertNativeDataListFieldToWorkflowFormControl(field3, () => primitives.CreateSampleId(), primitives.JsonDomHashContext);
      if (expected2 === null || ["isListControl", "identifier", "InternalName", "fieldID", "binding"].some((key2) => {
        const actual = value3.tryGetProperty(key2);
        return actual === void 0 || !NativeJsonDomNode.deepEquals(NativeJsonDomNode.parse(actual.getRawText(), void 0, {}, primitives.JsonDomHashContext), expected2.get(key2));
      })) {
        const target6 = field3 === null ? "a trusted Data List field" : `field '${field3.InternalName ?? ""}' (fieldName='${field3.FieldName ?? ""}', fieldID='${field3.FieldId ?? ""}')`;
        const fix = `Remove this invalid generic control with form_delete_control, then use addListField with fields referencing ${target6}. For a read-only field pass properties:[{path:'/readonly',value:true}]; preserve requested label overrides. Do not bind a generic control to a FieldID.`;
        issues.push(issue3("LIST_FIELD_BINDING_INVALID", path, fix, value3.clone(), fix));
      }
    }
    const form4 = value3.tryGetProperty("formdef");
    if (form4 !== void 0)
      visit3(form4, path + ".formdef");
    const children3 = value3.tryGetProperty("children");
    if (children3 !== void 0)
      visit3(children3, path + ".children");
  }
  visit3(definition2, "$");
  return issues;
}
function validateNativeWorkflowFormFilterBindings(form4, variables6) {
  const issues = [];
  function visit3(value3, path) {
    if (value3.valueKind === "Array") {
      let index3 = 0;
      for (const child2 of value3.enumerateArray())
        visit3(child2, `${path}[${index3++}]`);
      return;
    }
    if (value3.valueKind !== "Object")
      return;
    const type3 = read6(value3, "type"), binding3 = read6(value3, "binding");
    const producer = ["search-filter", "select-filter", "check-filter", "radio-filter", "range-filter", "check-range", "date-filter", "hierarchy-filter", "relative-period", "sorting-filters"].includes(type3);
    if (producer || binding3?.startsWith("__filter_") === true) {
      const id11 = binding3?.startsWith("__filter_") === true ? binding3.slice(9) : null;
      let count5 = null;
      if (id11 !== null && !isBuilderWhitespace(id11) && variables6 !== null) {
        count5 = 0;
        for (const variable5 of nativeListEnumerable(variables6.Filters))
          if (nativeListObject(variable5).Id === id11)
            count5++;
      }
      if (id11 === null || isBuilderWhitespace(id11) || count5 !== 1)
        issues.push(issue3("FILTER_VARIABLE_BINDING_INVALID", path + ".binding", `Control '${type3 ?? ""}' must bind to one registered Workflow filter variable. WorkflowAgent must register the logical ID in variables.filter with workflow_upsert_variable, then bind '__filter_<id>'; never retain a Sample binding or use a basic variable.`, value3.clone()));
    }
    const definition2 = value3.tryGetProperty("formdef");
    if (definition2 !== void 0)
      visit3(definition2, path + ".formdef");
    const children3 = value3.tryGetProperty("children");
    if (children3 !== void 0)
      visit3(children3, path + ".children");
  }
  visit3(form4, "$");
  return issues;
}

// dist/core/domains/workflow/native-workflow-plan-completion.js
var nativeWorkflowPlanCompletionInputHashJsonType = {
  kind: "object",
  name: "System.Object",
  members: [
    { name: "Sources", type: { kind: "array", element: nativeRequirementSourceJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
    { name: "requirements", type: { kind: "array", element: nativeDesignRequirementJsonType, clrArray: true } },
    { name: "Language", type: { kind: "string" } },
    { name: "SnapshotId", type: { kind: "string" } }
  ]
};

// dist/core/domains/workflow/native-workflow-node-schema-paths.js
var segments = (path) => nativeListObject(path).split(".").map(trimBuilderWhitespace).filter((value3) => value3.length > 0);
var pattern = "^(?<name>[A-Za-z_][A-Za-z0-9_-]*)(?<array>\\[\\])?$";
function part(segment, primitives) {
  const match2 = new NativeRegexMatcher(pattern, primitives.RegexServices, primitives.RegexTimeoutMilliseconds).match(segment);
  return match2.success ? { name: nativeListObject(match2.groups.find((group4) => group4.name === "name")).value, array: nativeListObject(match2.groups.find((group4) => group4.name === "array")).success } : null;
}
function resolveNativeWorkflowSchemaPathValues(root2, path, primitives) {
  const parts2 = segments(path);
  function* resolve3(current, index3) {
    if (index3 >= parts2.length) {
      yield current;
      return;
    }
    const match2 = part(parts2[index3], primitives);
    if (match2 === null || current.valueKind !== "Object")
      return;
    const child2 = current.tryGetProperty(match2.name);
    if (child2 === void 0)
      return;
    if (match2.array) {
      if (child2.valueKind !== "Array")
        return;
      for (const item3 of child2.enumerateArray())
        yield* resolve3(item3, index3 + 1);
    } else
      yield* resolve3(child2, index3 + 1);
  }
  return resolve3(root2, 0);
}
function* resolveNativeWorkflowConcreteSchemaPathValues(current, parts2, index3, prefix4, primitives) {
  if (index3 >= parts2.length || !(current instanceof NativeJsonDomObject))
    return;
  const match2 = part(parts2[index3], primitives);
  if (match2 === null)
    return;
  const child2 = current.get(match2.name);
  if (child2 === null)
    return;
  const path = prefix4.length === 0 ? match2.name : prefix4 + "." + match2.name;
  if (match2.array) {
    if (!(child2 instanceof NativeJsonDomArray))
      return;
    for (let childIndex = 0; childIndex < child2.count; childIndex++)
      yield* resolveNativeWorkflowConcreteSchemaPathValues(child2.get(childIndex), parts2, index3 + 1, `${path}[${childIndex}]`, primitives);
    return;
  }
  if (index3 === parts2.length - 1) {
    yield [path, child2];
    return;
  }
  yield* resolveNativeWorkflowConcreteSchemaPathValues(child2, parts2, index3 + 1, path, primitives);
}
function formulaPaths(contract3) {
  const paths3 = [];
  for (const property7 of nativeListObject(nativeListObject(contract3).Properties).values())
    for (const path of nativeListEnumerable(nativeListObject(property7).FormulaPaths))
      paths3.push(path);
  return paths3;
}
function findNativeWorkflowEmptyFormulaPaths(values3, contract3, primitives) {
  const paths3 = /* @__PURE__ */ new Set();
  for (const schemaPath2 of new Set(formulaPaths(contract3)))
    for (const [path, value3] of resolveNativeWorkflowConcreteSchemaPathValues(values3, segments(schemaPath2), 0, "", primitives))
      if (value3 instanceof NativeJsonDomArray && value3.count === 0)
        paths3.add(path);
  return [...paths3].sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
}
function getNativeWorkflowFormulaShapeErrors(type3, values3, contract3, primitives) {
  const errors = [];
  for (const path of new Set(formulaPaths(contract3).filter((path2) => path2 === "variablesetting[].value")))
    for (const value3 of resolveNativeWorkflowSchemaPathValues(values3, path, primitives))
      if (value3.valueKind !== "Array")
        errors.push(`Workflow node '${type3}' formula path '${path}' must be a Formula token array. Use [] as the temporary placeholder; do not wrap it in {type:2,value:[...]}.`);
  return errors;
}
function relaxNativeWorkflowDraftCompleteness(node3) {
  if (node3 instanceof NativeJsonDomObject) {
    for (const key2 of ["required", "minLength", "minItems", "minProperties"])
      node3.remove(key2);
    for (const child2 of [...node3.values])
      if (child2 !== null)
        relaxNativeWorkflowDraftCompleteness(child2);
  } else if (node3 instanceof NativeJsonDomArray) {
    for (const child2 of node3)
      if (child2 !== null)
        relaxNativeWorkflowDraftCompleteness(child2);
  }
}
function relaxNativeWorkflowFormulaArrays(node3) {
  if (!(node3 instanceof NativeJsonDomObject))
    return;
  if (node3.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true && node3.get("type")?.getValue(nativeJsonDomTypes.string) === "array")
    node3.set("minItems", NativeJsonDomValue.create(0, nativeJsonDomTypes.int32, void 0, node3.hashContext));
  const properties3 = node3.get("properties");
  if (properties3 instanceof NativeJsonDomObject)
    for (const [, child2] of properties3)
      relaxNativeWorkflowFormulaArrays(child2);
  const items = node3.get("items");
  if (items !== null)
    relaxNativeWorkflowFormulaArrays(items);
  const alternatives = node3.get("oneOf");
  if (alternatives instanceof NativeJsonDomArray)
    for (const alternative of alternatives)
      relaxNativeWorkflowFormulaArrays(alternative);
}
var standard2 = /* @__PURE__ */ new Set(["$schema", "$id", "$ref", "$defs", "title", "description", "type", "enum", "const", "default", "examples", "properties", "patternProperties", "additionalProperties", "required", "dependentRequired", "dependentSchemas", "propertyNames", "items", "prefixItems", "contains", "minContains", "maxContains", "minItems", "maxItems", "uniqueItems", "allOf", "anyOf", "oneOf", "not", "if", "then", "else", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "minLength", "maxLength", "pattern", "format", "minProperties", "maxProperties", "contentEncoding", "contentMediaType", "contentSchema", "readOnly", "writeOnly", "deprecated", "unevaluatedItems", "unevaluatedProperties"]);
function removeNativeWorkflowCustomSchemaKeywords(node3) {
  if (!(node3 instanceof NativeJsonDomObject))
    return;
  const custom = [...node3].map(([key2]) => key2).filter((key2) => !standard2.has(key2));
  for (const key2 of custom)
    node3.remove(key2);
  const properties3 = node3.get("properties");
  if (properties3 instanceof NativeJsonDomObject)
    for (const [, child2] of properties3)
      removeNativeWorkflowCustomSchemaKeywords(child2);
  const items = node3.get("items");
  if (items !== null)
    removeNativeWorkflowCustomSchemaKeywords(items);
  const alternatives = node3.get("oneOf");
  if (alternatives instanceof NativeJsonDomArray)
    for (const child2 of alternatives)
      removeNativeWorkflowCustomSchemaKeywords(child2);
}
function removeNativeWorkflowBuildGuideNoise(node3) {
  if (!(node3 instanceof NativeJsonDomObject))
    return;
  const choices = node3.get("enum") instanceof NativeJsonDomArray || node3.get("const") !== null;
  for (const key2 of ["description", "title", "examples", "default", "allowDevice"])
    if (key2 !== "description" || !choices)
      node3.remove(key2);
  const properties3 = node3.get("properties");
  if (properties3 instanceof NativeJsonDomObject)
    for (const [, child2] of properties3)
      removeNativeWorkflowBuildGuideNoise(child2);
  const items = node3.get("items");
  if (items !== null)
    removeNativeWorkflowBuildGuideNoise(items);
  const prefix4 = node3.get("prefixItems");
  if (prefix4 instanceof NativeJsonDomArray)
    for (const child2 of prefix4)
      removeNativeWorkflowBuildGuideNoise(child2);
  for (const key2 of ["allOf", "anyOf", "oneOf"]) {
    const alternatives = node3.get(key2);
    if (alternatives instanceof NativeJsonDomArray)
      for (const child2 of alternatives)
        removeNativeWorkflowBuildGuideNoise(child2);
  }
  for (const key2 of ["not", "if", "then", "else", "contains"]) {
    const child2 = node3.get(key2);
    if (child2 !== null)
      removeNativeWorkflowBuildGuideNoise(child2);
  }
}
function createNativeWorkflowBuildGuideSchema(schema4) {
  const result3 = schema4.deepClone().asObject();
  removeNativeWorkflowBuildGuideNoise(result3);
  return result3;
}

// dist/core/domains/workflow/native-workflow-node-graph-mutations.js
var nativeWorkflowDefaultNodeWidth = 210;
var nativeWorkflowDefaultNodeHeight = 60;
var nativeWorkflowGatewayWidth = 60;
var nativeWorkflowGatewayHeight = 60;
var nativeWorkflowMaximumDelayDays = 1e3;
var nativeWorkflowSupportedStencilTypes = ["AcrobatSign", "AddWatermark", "AI", "AzureOpenAI", "CandidateTask", "Connector", "ContentList", "ConvertToPdf", "Delay", "DocumentRecognition", "DocuSign", "EndNoneEvent", "EndRejectEvent", "GenerateDocument", "HttpRequest", "InclusiveGateway", "InvokeCode", "Loop", "LoopBody", "LoopBreak", "MailTask", "MultiAssignmentTask", "PandaDoc", "QueryData", "ResponseTo", "SequenceFlow", "SetVariableTask", "SignalEvent", "StartNoneEvent", "StartWorkflowTask"];
var text31 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
function readNativeWorkflowNodeStencil(element18) {
  const stencil3 = text31(nativeListObject(element18).get("stencil")?.get("id") ?? null);
  if (stencil3 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow graph element must contain stencil.id.");
  return stencil3;
}
function normalizeNativeWorkflowNodeFormType(type3, properties3) {
  if (type3 !== "SetVariableTask" || text31(nativeListObject(properties3).get("formtype")) !== "current")
    return;
  properties3.remove("data");
  properties3.remove("formids");
}
function normalizeNativeWorkflowNodeAzureOpenAI(type3, properties3) {
  if (type3 !== "AzureOpenAI")
    return;
  const mode = nativeListObject(properties3).get("type");
  if (!(mode instanceof NativeJsonDomValue))
    return;
  const read7 = mode.tryGetValue(nativeJsonDomTypes.string);
  if (!read7.success)
    return;
  const scalar6 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.boolean, void 0, properties3.hashContext);
  switch (read7.value) {
    case "img":
      properties3.set("showImage", scalar6(true));
      properties3.set("showFile", scalar6(false));
      break;
    case "chat":
      properties3.set("showImage", scalar6(false));
      break;
  }
}
function getNativeWorkflowNodeAzureOpenAIModeErrors(type3, properties3) {
  if (type3 !== "AzureOpenAI")
    return [];
  const read7 = (name, descriptor2) => {
    const value3 = nativeListObject(properties3).get(name);
    if (!(value3 instanceof NativeJsonDomValue))
      return null;
    const result3 = value3.tryGetValue(descriptor2);
    return result3.success ? result3.value : null;
  };
  const mode = read7("type", nativeJsonDomTypes.string), image = read7("showImage", nativeJsonDomTypes.boolean), file2 = read7("showFile", nativeJsonDomTypes.boolean), errors = [];
  if (mode === "img") {
    if (!(properties3.get("image") instanceof NativeJsonDomObject))
      errors.push("Workflow node 'AzureOpenAI' image mode requires property 'image'.");
    if (image !== true)
      errors.push("Workflow node 'AzureOpenAI' image mode requires property 'showImage' to be true.");
    if (file2 !== false)
      errors.push("Workflow node 'AzureOpenAI' image mode requires property 'showFile' to be false.");
  } else if (mode === "chat" && image === true)
    errors.push("Workflow node 'AzureOpenAI' chat mode requires property 'showImage' to be false.");
  return errors;
}
function normalizeNativeWorkflowNodeHttpRequest(type3, properties3, synchronizeUserConnectionId = false) {
  if (type3 !== "HttpRequest")
    return;
  const request = text31(nativeListObject(properties3).get("requesttype"));
  if (request === "connection") {
    properties3.remove("httpauth");
    if (!properties3.containsKey("userConnectionId") || synchronizeUserConnectionId) {
      const connection2 = text31(properties3.get("connectionId"));
      if (connection2 !== null && connection2.length > 0)
        properties3.set("userConnectionId", NativeJsonDomValue.create(connection2, nativeJsonDomTypes.string, void 0, properties3.hashContext));
    }
    return;
  }
  const auth = properties3.get("httpauth");
  if (auth instanceof NativeJsonDomObject && text31(auth.get("type")) === "none")
    auth.set("type", NativeJsonDomValue.create("", nativeJsonDomTypes.string, void 0, properties3.hashContext));
}
function readSize(node3, propertyName2, primitives) {
  const value3 = nativeListObject(node3).get("size")?.get(propertyName2);
  if (!(value3 instanceof NativeJsonDomValue))
    return null;
  const double = value3.tryGetValue(nativeJsonDomTypes.double);
  if (double.success)
    return double.value;
  const integer16 = value3.tryGetValue(nativeJsonDomTypes.int32);
  if (integer16.success)
    return integer16.value;
  const long7 = value3.tryGetValue(nativeJsonDomTypes.int64);
  if (long7.success)
    return primitives.Int64ToDouble(long7.value);
  const decimal2 = value3.tryGetValue(nativeJsonDomTypes.decimal);
  if (decimal2.success)
    return primitives.DecimalToDouble(decimal2.value);
  throw new NativeChildRuntimeError("InvalidDataException", `Workflow node size.${propertyName2} must be numeric.`);
}
var nativeWorkflowNodeWidth = (node3, primitives) => readSize(node3, "width", primitives) ?? (["InclusiveGateway", "Connector"].includes(readNativeWorkflowNodeStencil(node3)) ? nativeWorkflowGatewayWidth : nativeWorkflowDefaultNodeWidth);
function nativeWorkflowNodeHeight(node3, primitives) {
  return readSize(node3, "height", primitives) ?? (["InclusiveGateway", "Connector"].includes(readNativeWorkflowNodeStencil(node3)) ? nativeWorkflowGatewayHeight : nativeWorkflowDefaultNodeHeight);
}
var nativeWorkflowNodeLeft = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("position")).get("x")).getValue(nativeJsonDomTypes.double);
var nativeWorkflowNodeTop = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("position")).get("y")).getValue(nativeJsonDomTypes.double);
var nativeWorkflowNodeRight = (node3, primitives) => nativeWorkflowNodeLeft(node3) + nativeWorkflowNodeWidth(node3, primitives);
var nativeWorkflowNodeBottom = (node3, primitives) => nativeWorkflowNodeTop(node3) + nativeWorkflowNodeHeight(node3, primitives);
var nativeWorkflowNodeCenterX = (node3, primitives) => nativeWorkflowNodeLeft(node3) + nativeWorkflowNodeWidth(node3, primitives) / 2;
var nativeWorkflowNodeCenterY = (node3, primitives) => nativeWorkflowNodeTop(node3) + nativeWorkflowNodeHeight(node3, primitives) / 2;
function validateNativeWorkflowElementAlias(alias2, primitives) {
  if (alias2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'input')", null, "input");
  if (!new NativeRegexMatcher("^[a-z][a-z0-9-]*$", { ...primitives.RegexServices, cultureName: "" }, primitives.RegexTimeoutMilliseconds).test(alias2))
    throw new NativeChildRuntimeError("ArgumentException", `'${alias2}' is not a valid element alias.`);
}
function createNativeWorkflowGraphReference(id11, hashContext) {
  return new NativeJsonDomObject([["id", NativeJsonDomValue.create(id11, nativeJsonDomTypes.string, void 0, hashContext)], ["resourceid", NativeJsonDomValue.create(id11, nativeJsonDomTypes.string, void 0, hashContext)]], void 0, hashContext);
}
function createNativeWorkflowGraphElementReference(reference, hashContext, port = null) {
  const result3 = createNativeWorkflowGraphReference(nativeListObject(reference).Id, hashContext);
  if (port !== null && !isBuilderWhitespace(port))
    result3.set("port", NativeJsonDomValue.create(port, nativeJsonDomTypes.string, void 0, hashContext));
  return result3;
}
function requireNativeWorkflowNodeOnlyReference(state2, alias2) {
  const reference = nativeListObject(requireNativeWorkflowNodeReference(state2, alias2));
  if (reference.StencilId === "SequenceFlow")
    throw new NativeChildRuntimeError("ArgumentException", `Element alias '${alias2}' must refer to a workflow node.`);
  return reference;
}
function ensureNativeWorkflowUniqueFlowEndpoints(elements2, sourceId7, targetId7, requestedAlias, references2, excludedFlowId = null) {
  let existing = null;
  for (const element18 of nativeListEnumerable(elements2)) {
    const item3 = nativeListObject(element18).asObject();
    if (readNativeWorkflowNodeStencil(item3) === "SequenceFlow" && text31(item3.get("id")) !== excludedFlowId && text31(item3.get("source")?.get("id") ?? null) === sourceId7 && text31(item3.get("target")?.get("id") ?? null) === targetId7) {
      existing = item3;
      break;
    }
  }
  if (existing === null)
    return;
  const existingId = nativeListObject(existing.get("id")).getValue(nativeJsonDomTypes.string);
  let alias2 = null;
  for (const [key2, value3] of nativeListEnumerable(references2))
    if (nativeListObject(value3).Id === existingId) {
      alias2 = key2;
      break;
    }
  throw new NativeChildRuntimeError("ArgumentException", `SequenceFlow '${requestedAlias}' duplicates '${alias2 ?? existingId ?? ""}'. Two workflow nodes may have at most one directed SequenceFlow between them.`);
}
function compactNativeWorkflowElement(all, elements2, alias2, reference, selectedProperties) {
  const element18 = findNativeWorkflowNodeGraphElement(all, nativeListObject(reference).Id), source3 = element18.get("source"), target6 = element18.get("target");
  const aliasFor = (graphEndpoint) => {
    const id11 = text31(graphEndpoint?.get("id") ?? null);
    if (id11 === null)
      return null;
    for (const [key2, value3] of nativeListEnumerable(elements2))
      if (nativeListObject(value3).Id === id11)
        return key2;
    return null;
  };
  const properties3 = new NativeJsonDomObject([], void 0, all.hashContext), values3 = element18.get("properties");
  if (values3 instanceof NativeJsonDomObject)
    for (const property7 of nativeListObject(selectedProperties)) {
      if (property7 === "position")
        continue;
      const value3 = values3.get(property7);
      if (value3 !== null)
        properties3.set(property7, value3.deepClone());
    }
  const position = [...nativeListEnumerable(selectedProperties)].includes("position") ? element18.get("position")?.deepClone().asObject() ?? null : null;
  return {
    Alias: alias2,
    Type: reference.StencilId,
    Name: text31(element18.get("properties")?.get("name") ?? null),
    Source: aliasFor(source3 instanceof NativeJsonDomObject ? source3 : null),
    Target: aliasFor(target6 instanceof NativeJsonDomObject ? target6 : null),
    Properties: properties3,
    Position: position
  };
}
function addNativeWorkflowGraphReference(references2, id11, hashContext) {
  for (const item3 of nativeListEnumerable(references2))
    if (text31(item3?.get("id") ?? null) === id11)
      return;
  references2.add(createNativeWorkflowGraphReference(id11, hashContext));
}
function hasNativeWorkflowGraphReference(references2, id11) {
  if (references2 === null)
    return false;
  for (const item3 of nativeListEnumerable(references2))
    if (text31(item3?.get("id") ?? null) === id11)
      return true;
  return false;
}
function removeNativeWorkflowGraphReference(references2, id11) {
  for (let index3 = nativeListObject(references2).count - 1; index3 >= 0; index3--)
    if (text31(references2.get(index3)?.get("id") ?? null) === id11)
      references2.removeAt(index3);
}
function removeNativeWorkflowGraphElement(elements2, id11) {
  for (let index3 = nativeListObject(elements2).count - 1; index3 >= 0; index3--) {
    const element18 = elements2.get(index3);
    if (text31(element18?.get("id") ?? null) === id11) {
      elements2.removeAt(index3);
      continue;
    }
    const children3 = element18?.get("children");
    if (children3 instanceof NativeJsonDomArray)
      removeNativeWorkflowGraphElement(children3, id11);
  }
}
function removeNativeWorkflowGraphConnection(all, flowId) {
  const flow = findNativeWorkflowNodeGraphElement(all, flowId), source3 = nativeListObject(nativeListObject(flow.get("source")).get("id")).getValue(nativeJsonDomTypes.string), target6 = nativeListObject(nativeListObject(flow.get("target")).get("id")).getValue(nativeJsonDomTypes.string);
  removeNativeWorkflowGraphReference(nativeListObject(findNativeWorkflowNodeGraphElement(all, source3).get("outgoing")).asArray(), flowId);
  removeNativeWorkflowGraphReference(nativeListObject(findNativeWorkflowNodeGraphElement(all, target6).get("incoming")).asArray(), flowId);
  removeNativeWorkflowGraphElement(all, flowId);
}

// dist/core/domains/workflow/native-workflow-node-property-validation.js
var argument35 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
function regex(pattern2, primitives, invariant = false) {
  return new NativeRegexMatcher(pattern2, invariant ? { ...primitives.RegexServices, cultureName: "" } : primitives.RegexServices, primitives.RegexTimeoutMilliseconds);
}
function getNativeWorkflowNodeExpressionPaths(contract3) {
  const paths3 = /* @__PURE__ */ new Set();
  for (const property7 of nativeListObject(nativeListObject(contract3).Properties).values()) {
    for (const path of nativeListEnumerable(nativeListObject(property7).FlowExpressionPaths))
      paths3.add(path);
    for (const path of nativeListEnumerable(property7.EmailExpressionPaths))
      paths3.add(path);
  }
  return [...paths3];
}
function getNativeWorkflowRequiredPropertyErrors(type3, values3, contract3) {
  const errors = [];
  for (const name of nativeListEnumerable(nativeListObject(contract3).RequiredProperties))
    if (!nativeListObject(values3).containsKey(name))
      errors.push(`Workflow node '${type3}' requires property '${name}'.`);
  return errors;
}
function validateNativeWorkflowRequiredProperties(type3, values3, contract3) {
  const errors = getNativeWorkflowRequiredPropertyErrors(type3, values3, contract3);
  if (errors.length > 0)
    argument35(errors.join("; "));
}
function validateNativeWorkflowDataFilterOperands(type3, values3, contract3) {
  for (const value3 of values3.enumerateObject()) {
    const property7 = nativeListObject(nativeListObject(contract3).Properties).get(value3.name);
    if (property7 === void 0 || !nativeListObject(property7).IsDataFilter || value3.value.valueKind !== "Array")
      continue;
    validateNativeWorkflowDataFilterNodes(type3, value3.name, value3.value);
  }
}
function validateNativeWorkflowDataFilterNodes(type3, path, filters) {
  let index3 = 0;
  for (const filter2 of filters.enumerateArray()) {
    const filterPath = `${path}[${index3++}]`;
    if (filter2.valueKind !== "Object")
      continue;
    const conditions = filter2.tryGetProperty("conditions");
    if (conditions?.valueKind === "Array" && conditions.getArrayLength() > 0) {
      validateNativeWorkflowDataFilterNodes(type3, filterPath + ".conditions", conditions);
      continue;
    }
    const opElement = filter2.tryGetProperty("op");
    if (opElement?.valueKind !== "String")
      continue;
    const right = filter2.tryGetProperty("right");
    if (right === void 0)
      continue;
    const op = opElement.getString() ?? "", show = filter2.tryGetProperty("showCus");
    const showCus = show?.valueKind === "True" || show?.valueKind === "False" ? show.getBoolean() : null;
    if (["6", "7", "11", "12"].includes(op)) {
      if (right.valueKind !== "Null")
        argument35(`Workflow node '${type3}' data filter '${filterPath}' operator '${op}' does not accept a right operand.`);
      continue;
    }
    if (right.valueKind === "Array") {
      if (showCus !== false)
        argument35(`Workflow node '${type3}' data filter '${filterPath}' formula right operand requires showCus=false.`);
      continue;
    }
    if (["String", "Number", "True", "False"].includes(right.valueKind)) {
      if (showCus !== true)
        argument35(`Workflow node '${type3}' data filter '${filterPath}' static right operand requires showCus=true.`);
      continue;
    }
    argument35(`Workflow node '${type3}' data filter '${filterPath}' requires a static value, a formula array, or null for a null-check operator.`);
  }
}
function isNativeWorkflowDirectContentListLiteralFormula(type3, path, value3, primitives) {
  if (type3 !== "ContentList" || path !== "listdatas[].Data" || value3.valueKind !== "Array" || value3.getArrayLength() !== 1)
    return false;
  const token2 = [...value3.enumerateArray()][0];
  if (token2.valueKind !== "Object" || [...token2.enumerateObject()].length !== 2)
    return false;
  const tokenType = token2.tryGetProperty("type");
  if (tokenType?.valueKind !== "String")
    return false;
  const literal4 = token2.tryGetProperty("value");
  if (literal4 === void 0)
    return false;
  switch (tokenType.getString()) {
    case "str":
      return literal4.valueKind === "String";
    case "num":
      return literal4.valueKind === "Number" || literal4.valueKind === "String" && regex("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?$", primitives, true).test(literal4.getString());
    default:
      return false;
  }
}
function isNativeWorkflowDirectWatermarkLiteralFormula(type3, path, value3, primitives) {
  if (type3 !== "AddWatermark" || !regex("^watermarks\\[\\]\\.content[12]\\.value$", primitives, true).test(path) || value3.valueKind !== "Array" || value3.getArrayLength() !== 1)
    return false;
  const token2 = [...value3.enumerateArray()][0];
  if (token2.valueKind !== "Object" || [...token2.enumerateObject()].length !== 2)
    return false;
  const tokenType = token2.tryGetProperty("type");
  return tokenType?.valueKind === "String" && tokenType.getString() === "str" && token2.tryGetProperty("value")?.valueKind === "String";
}
function validateNativeWorkflowContentListUpdateOperators(type3, values3) {
  if (type3 !== "ContentList")
    return;
  const list8 = values3.tryGetProperty("listdatas");
  if (list8?.valueKind !== "Array")
    return;
  const operationNode = values3.tryGetProperty("type"), operation = operationNode?.valueKind === "String" ? operationNode.getString() : null;
  for (const assignment of list8.enumerateArray()) {
    if (assignment.valueKind !== "Object")
      continue;
    const op = assignment.tryGetProperty("Per");
    if (op?.valueKind !== "String" || op.getString() === "0")
      continue;
    if (operation !== null && operation !== "edit")
      argument35("Workflow node 'ContentList' operators Increase, Decrease, Multiply, and Divide are valid only when property 'type' is 'edit'.");
  }
}
function nativeWorkflowTaskAssignmentRequiresDelegation(assignment, property7) {
  if (property7 !== "title" && property7 !== "value")
    return false;
  const method = assignment.tryGetProperty("method");
  return method?.valueKind === "String" && ["expression", "positionorgexpr", "positionlocexpr"].includes(method.getString());
}
function isNativeWorkflowDynamicPositionTitleStem(assignment, property7, value3, primitives) {
  if (property7 !== "title")
    return false;
  const type3 = assignment.tryGetProperty("type");
  if (type3 === void 0 || type3.getString() !== "position")
    return false;
  const method = assignment.tryGetProperty("method");
  return method !== void 0 && ["positionorgexpr", "positionlocexpr"].includes(method.getString()) && ordinalIgnoreCaseKey(value3).startsWith(ordinalIgnoreCaseKey("Job position: ")) && !ordinalIgnoreCaseKey(value3).includes(ordinalIgnoreCaseKey("<input")) && !regex("(?i)\\s+By\\s+(?:department|location)\\b", primitives).test(value3);
}
function validateNativeWorkflowNodeProperties(type3, values3, contract3, primitives, allowDeterministicTaskOutcomeExpressions = false, draft2 = false) {
  void allowDeterministicTaskOutcomeExpressions;
  if (values3.valueKind !== "Object")
    argument35(`Properties for workflow node '${type3}' must be an object.`);
  for (const value3 of values3.enumerateObject()) {
    const property7 = nativeListObject(nativeListObject(contract3).Properties).get(value3.name);
    if (property7 === void 0)
      continue;
    const kind3 = nativeListObject(property7).ValueType;
    const valid = kind3 === "string" || kind3 === "enum" ? value3.value.valueKind === "String" : kind3 === "boolean" ? ["True", "False"].includes(value3.value.valueKind) : kind3 === "number" ? value3.value.valueKind === "Number" : kind3 === "array" ? value3.value.valueKind === "Array" : kind3 === "object" ? value3.value.valueKind === "Object" : true;
    if (!valid)
      argument35(`Workflow node '${type3}' property '${value3.name}' must be a ${kind3} value.`);
    if (nativeListObject(property7.EnumValues).length > 0 && ![...nativeListEnumerable(property7.EnumValues)].includes(value3.value.getString()))
      argument35(`Workflow node '${type3}' property '${value3.name}' must be one of: ${property7.EnumValues.join(", ")}.`);
  }
  const schemaErrors = validateNativeWorkflowNodePropertySchemas(type3, values3, contract3, primitives, true, draft2);
  if (schemaErrors.length > 0)
    argument35(schemaErrors.join("; "));
  const formulaErrors = getNativeWorkflowFormulaShapeErrors(type3, values3, contract3, primitives);
  if (formulaErrors.length > 0)
    argument35(formulaErrors.join("; "));
  validateNativeWorkflowDataFilterOperands(type3, values3, contract3);
  validateNativeWorkflowContentListUpdateOperators(type3, values3);
  for (const property7 of nativeListObject(nativeListObject(contract3).Properties).values())
    for (const path of nativeListEnumerable(nativeListObject(property7).FormulaPaths))
      for (const value3 of resolveNativeWorkflowSchemaPathValues(values3, path, primitives))
        if (value3.valueKind === "Array" && value3.getArrayLength() > 0 && !isNativeWorkflowDirectContentListLiteralFormula(type3, path, value3, primitives) && !isNativeWorkflowDirectWatermarkLiteralFormula(type3, path, value3, primitives))
          argument35(`Workflow node '${type3}' formula path '${path}' must be populated through workflow_nodes_delegate_formula.`);
  for (const path of getNativeWorkflowNodeExpressionPaths(contract3)) {
    if (path === "notifyrules[].content" && values3.tryGetProperty("notifyrules")?.valueKind === "Array")
      continue;
    const match2 = regex("^usertaskassignment\\[\\]\\.(?<property>title|value)$", primitives).match(path);
    if (!match2.success)
      continue;
    const property7 = nativeListObject(match2.groups.find((group4) => group4.name === "property")).value, assignments = values3.tryGetProperty("usertaskassignment");
    if (assignments?.valueKind !== "Array")
      continue;
    for (const assignment of assignments.enumerateArray()) {
      if (assignment.valueKind !== "Object" || !nativeWorkflowTaskAssignmentRequiresDelegation(assignment, property7))
        continue;
      const expression = assignment.tryGetProperty(property7);
      if (expression?.valueKind === "String" && (expression.getString()?.length ?? 0) > 0 && !isNativeWorkflowDynamicPositionTitleStem(assignment, property7, expression.getString(), primitives))
        argument35(`Workflow node '${type3}' expression path '${path}' must be populated through workflow_nodes_delegate_expression.`);
    }
  }
}
function validateNativeWorkflowNodePropertySchemas(type3, values3, contract3, primitives, allowFormulaPlaceholders, draft2 = false) {
  const errors = [];
  if (type3 === "AI" && values3.tryGetProperty("outputVariables") !== void 0) {
    const aiType = values3.tryGetProperty("type");
    if (aiType !== void 0 && (aiType.valueKind !== "String" || aiType.getString() !== "agent"))
      errors.push("Workflow node 'AI' property 'outputVariables' is valid only when property 'type' is 'agent'.");
  }
  if (!draft2 && type3 === "Delay")
    validateNativeWorkflowDelaySpecificTarget(values3, primitives.DateTime.Now(), errors, primitives.DateTime);
  for (const value3 of values3.enumerateObject()) {
    const property7 = nativeListObject(nativeListObject(contract3).Properties).get(value3.name);
    if (property7 === void 0)
      continue;
    const schema4 = nativeListObject(nativeListObject(property7).ValidationSchema).deepClone().asObject();
    allowNativeObjectSchemaAdditionalProperties(schema4);
    if (allowFormulaPlaceholders)
      relaxNativeWorkflowFormulaArrays(schema4);
    removeNativeWorkflowCustomSchemaKeywords(schema4);
    if (draft2)
      relaxNativeWorkflowDraftCompleteness(schema4);
    const result3 = compileNativeJsonSchemaRaw(schema4.toJsonString()).evaluateListText(value3.value.getRawText());
    if (result3.valid)
      continue;
    const messages2 = /* @__PURE__ */ new Set();
    for (const detail of result3.diagnostics)
      for (const message2 of Object.values(detail.errors))
        messages2.add(message2);
    errors.push(`Workflow node '${type3}' property '${value3.name}' is invalid: ` + ([...messages2].join("; ") || "value does not match its nested Schema."));
  }
  const source3 = values3.tryGetProperty("loopValue"), configured = source3?.valueKind === "Object" ? source3.tryGetProperty("value") : void 0;
  const hasSource = configured !== void 0 && (configured.valueKind === "String" ? !isBuilderWhitespace(configured.getString() ?? "") : configured.valueKind === "Array" ? configured.getArrayLength() > 0 : !["Null", "Undefined"].includes(configured.valueKind));
  const loopType = (!draft2 || hasSource) && type3 === "Loop" ? values3.tryGetProperty("loopType") : void 0;
  if (loopType?.valueKind === "String") {
    const loopValue = source3?.valueKind === "Object" ? source3 : void 0;
    if (loopType.getString() === "list") {
      const prefix4 = loopValue?.tryGetProperty("prefix"), variable5 = loopValue?.tryGetProperty("value");
      if (!(loopValue !== void 0 && prefix4?.valueKind === "String" && prefix4.getString() === "__variables_" && loopValue.tryGetProperty("type") === void 0 && variable5?.valueKind === "String" && !isBuilderWhitespace(variable5.getString() ?? "")))
        errors.push("Workflow node 'Loop' with loopType 'list' requires loopValue.prefix '__variables_' and a non-empty Workflow list-variable ID string in loopValue.value; loopValue.type and Formula expressions are not supported.");
    } else if (loopType.getString() === "number" || loopType.getString() === "values") {
      const sourceType = loopValue?.tryGetProperty("type"), integer16 = sourceType?.valueKind === "Number" ? tryNativeListJsonInteger(sourceType, "System.Int32") : null;
      if (!(loopValue !== void 0 && loopValue.tryGetProperty("prefix") === void 0 && integer16 === 2 && loopValue.tryGetProperty("value")?.valueKind === "Array"))
        errors.push(`Workflow node 'Loop' with loopType '${loopType.getString()}' requires loopValue.type 2 and a Yeeflow Calculation expression array in loopValue.value.`);
    }
  }
  return errors;
}
function delayTargetText(values3) {
  const type3 = values3.tryGetProperty("type");
  if (type3?.valueKind !== "String" || type3.getString() !== "until")
    return null;
  const until = values3.tryGetProperty("until");
  if (until?.valueKind !== "Object")
    return null;
  const sub = until.tryGetProperty("subType");
  if (sub?.valueKind !== "String" || sub.getString() !== "specific")
    return null;
  const specific = until.tryGetProperty("specific");
  if (specific?.valueKind !== "Object")
    return null;
  const date3 = specific.tryGetProperty("date");
  if (date3?.valueKind !== "String")
    return null;
  const time2 = specific.tryGetProperty("time");
  if (time2?.valueKind !== "String")
    return null;
  return [date3.getString() ?? "", time2.getString() ?? ""];
}
function validateNativeWorkflowDelaySpecificTarget(values3, serverNow, errors, primitives) {
  const texts2 = delayTargetText(values3);
  if (texts2 === null || isBuilderWhitespace(texts2[0]) || isBuilderWhitespace(texts2[1]))
    return;
  const requested = texts2[0] + " " + texts2[1], target6 = primitives.TryParseInvariantAllowWhiteSpaces(requested);
  if (target6 === null) {
    nativeListObject(errors).push("Workflow node 'Delay' specific target must contain a valid date and time in properties.until.specific.date and properties.until.specific.time.");
    return;
  }
  if (primitives.Compare(target6, primitives.AddDays(serverNow, nativeWorkflowMaximumDelayDays)) > 0)
    nativeListObject(errors).push(`Workflow node 'Delay' specific target '${requested}' exceeds the maximum delay of ${nativeWorkflowMaximumDelayDays} days from the current server date/time.`);
}
function getNativeWorkflowDelayLimitRejection(alias2, type3, values3, serverNow, primitives) {
  if (type3 !== "Delay")
    return null;
  const texts2 = delayTargetText(values3);
  if (texts2 === null)
    return null;
  const requestedTarget = texts2[0] + " " + texts2[1], target6 = primitives.TryParseInvariantAllowWhiteSpaces(requestedTarget);
  if (target6 === null)
    return null;
  const latest = primitives.AddDays(serverNow, nativeWorkflowMaximumDelayDays);
  if (primitives.Compare(target6, latest) <= 0)
    return null;
  return {
    Code: "delay_target_exceeds_maximum",
    Message: `Workflow node 'Delay' specific target '${requestedTarget}' exceeds the maximum delay of ${nativeWorkflowMaximumDelayDays} days from the current server date/time. A replacement date/time is required from the user before the node graph can continue.`,
    Details: { alias: alias2, requestedTarget, maximumDays: nativeWorkflowMaximumDelayDays, latestAllowedTarget: primitives.FormatInvariant(latest, "yyyy-MM-dd HH:mm:ss"), inputRequired: true, retryable: false }
  };
}

// dist/core/domains/workflow/native-workflow-node-expression-placeholders.js
var text32 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
var readString4 = (node3) => {
  const read7 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
  return read7?.success ? read7.value : null;
};
function matcher(pattern2, primitives) {
  return new NativeRegexMatcher(pattern2, primitives.RegexServices, primitives.RegexTimeoutMilliseconds);
}
var group3 = (match2, name) => nativeListObject(match2.groups.find((group4) => group4.name === name));
function isNativeWorkflowTaskAssignmentPrefix(path, primitives) {
  return matcher("^(?:usertaskassignment\\[[0-9]+\\]|notifyrules\\[[0-9]+\\]\\.to\\[[0-9]+\\])$", primitives).test(path);
}
function nativeWorkflowTaskAssignmentObjectRequiresDelegation(assignment, property7) {
  return (property7 === "title" || property7 === "value") && ["expression", "positionorgexpr", "positionlocexpr"].includes(text32(nativeListObject(assignment).get("method")));
}
function normalizeNativeWorkflowTaskAssignmentTitles(values3, primitives) {
  const assignments = nativeListObject(values3).get("usertaskassignment");
  if (!(assignments instanceof NativeJsonDomArray))
    return;
  for (const assignment of assignments)
    if (assignment instanceof NativeJsonDomObject) {
      if (text32(assignment.get("type")) !== "position")
        continue;
      const title = readString4(assignment.get("title"));
      if (isBuilderWhitespace(title ?? ""))
        continue;
      const method = text32(assignment.get("method")), scope = method === "positionorg" ? "department" : method === "positionloc" ? "location" : "";
      if (scope.length === 0)
        continue;
      const label = scope === "department" ? "Department" : "Location";
      const parts2 = matcher(`(?i)^(?:Job position:\\s*)?(?<position>.+?)\\s*(?:;\\s*${label}\\s*:|\\s+By\\s+${scope}\\s+)\\s*(?<scope>.+)$`, primitives).match(trimBuilderWhitespace(title));
      if (parts2.success)
        assignment.set("title", NativeJsonDomValue.create(`Job position: ${trimBuilderWhitespace(group3(parts2, "position").value)} By ${scope} ${trimBuilderWhitespace(group3(parts2, "scope").value)}`, nativeJsonDomTypes.string, void 0, assignment.hashContext));
    }
}
function normalizeNativeWorkflowExpressionPlaceholders(values3, contract3, primitives, present4 = null) {
  normalizeNativeWorkflowTaskAssignmentTitles(values3, primitives);
  const normalized = [];
  for (const path of getNativeWorkflowNodeExpressionPaths(contract3))
    normalizeAtPath(values3, path.split(".").map(trimBuilderWhitespace).filter((part3) => part3.length > 0), 0, "", normalized, present4, primitives);
  const distinct2 = new Set(normalized), pattern2 = matcher("^(?:usertaskassignment\\[[0-9]+\\]|notifyrules\\[[0-9]+\\]\\.to\\[[0-9]+\\])\\.value$", primitives);
  for (const path of [...distinct2].filter((path2) => pattern2.test(path2)))
    distinct2.delete(path.slice(0, -"value".length) + "title");
  return [...distinct2];
}
function normalizeAtPath(current, segments2, index3, concretePrefix, normalized, present4, primitives) {
  if (index3 >= segments2.length || !(current instanceof NativeJsonDomObject))
    return;
  const match2 = matcher("^(?<name>[A-Za-z_][A-Za-z0-9_-]*)(?<array>\\[\\])?$", primitives).match(segments2[index3]);
  if (!match2.success)
    return;
  const name = group3(match2, "name").value, child2 = current.get(name);
  if (child2 === null)
    return;
  const prefix4 = concretePrefix.length === 0 ? name : concretePrefix + "." + name;
  if (group3(match2, "array").success) {
    if (!(child2 instanceof NativeJsonDomArray))
      return;
    for (let item3 = 0; item3 < child2.count; item3++)
      normalizeAtPath(child2.get(item3), segments2, index3 + 1, `${prefix4}[${item3}]`, normalized, present4, primitives);
    return;
  }
  if (index3 !== segments2.length - 1) {
    normalizeAtPath(child2, segments2, index3 + 1, prefix4, normalized, present4, primitives);
    return;
  }
  present4?.push(prefix4);
  if (name === "title" && isNativeWorkflowTaskAssignmentPrefix(concretePrefix, primitives) && text32(current.get("type")) === "position" && ["positionorgexpr", "positionlocexpr"].includes(text32(current.get("method")))) {
    if (child2 instanceof NativeJsonDomValue) {
      const read8 = child2.tryGetValue(nativeJsonDomTypes.string);
      if (read8.success) {
        const title = read8.value ?? "", match3 = matcher("(?i)\\s+By\\s+(?:department|location)\\s+.*$", primitives).match(title);
        const stem = trimBuilderWhitespace(match3.success ? title.slice(0, match3.index) + title.slice(match3.index + match3.length) : title);
        current.set(name, NativeJsonDomValue.create(ordinalIgnoreCaseKey(stem).startsWith(ordinalIgnoreCaseKey("Job position: ")) ? stem : "Job position: " + stem, nativeJsonDomTypes.string, void 0, current.hashContext));
      }
    }
    return;
  }
  if ((name === "title" || name === "value") && isNativeWorkflowTaskAssignmentPrefix(concretePrefix, primitives) && !nativeWorkflowTaskAssignmentObjectRequiresDelegation(current, name))
    return;
  if (name === "content" && matcher("^notifyrules\\[[0-9]+\\]$", primitives).test(concretePrefix) && text32(current.get("actiontype")) === "0")
    return;
  if (!(child2 instanceof NativeJsonDomValue))
    return;
  const read7 = child2.tryGetValue(nativeJsonDomTypes.string);
  if (!read7.success)
    return;
  if (name === "value" && isNativeWorkflowTaskAssignmentPrefix(concretePrefix, primitives) && nativeWorkflowTaskAssignmentObjectRequiresDelegation(current, name)) {
    current.set(name, NativeJsonDomValue.create("", nativeJsonDomTypes.string, void 0, current.hashContext));
    normalized.push(prefix4);
  } else if (read7.value?.length === 0 || read7.value === null)
    normalized.push(prefix4);
}
function normalizeNativeWorkflowSequenceExpressionPlaceholders(values3, contract3, primitives, present4 = null) {
  const normalized = new Set(normalizeNativeWorkflowExpressionPlaceholders(values3, contract3, primitives, present4)), conditions = nativeListObject(values3).get("conditioninfo");
  if (!(conditions instanceof NativeJsonDomArray))
    return [...normalized];
  for (let index3 = 0; index3 < conditions.count; index3++) {
    const condition = conditions.get(index3);
    if (!(condition instanceof NativeJsonDomObject))
      continue;
    for (const operand2 of ["left", "right"]) {
      const value3 = condition.get(operand2);
      if (!(value3 instanceof NativeJsonDomValue) || !value3.tryGetValue(nativeJsonDomTypes.string).success)
        continue;
      const path = `conditioninfo[${index3}].${operand2}`;
      if ((getNativeWorkflowNodeExpressionKind(contract3, path) & NativeWorkflowNodeExpressionKind.Flow) !== 0) {
        normalized.add(path);
        present4?.push(path);
      }
    }
  }
  return [...normalized];
}

// dist/core/domains/workflow/native-workflow-node-form-references.js
var taskTypes = ["StartNoneEvent", "CandidateTask", "MultiAssignmentTask"];
function bindNativeWorkflowDeterministicFormReference(scope, type3, properties3, bindWhenMissing, operations) {
  if (!taskTypes.includes(type3))
    return;
  if (nativeListObject(nativeListObject(scope).Frames).length === 0)
    return;
  const workflow4 = operations.GetRequiredWorkflowFrame(scope);
  if (type3 === "StartNoneEvent" && (workflow4.WorkflowType === 1 || workflow4.WorkflowType === 3)) {
    nativeListObject(properties3).remove("taskurl");
    return;
  }
  const expected2 = type3 === "StartNoneEvent" ? 1 : 2, candidates2 = [];
  for (const page2 of nativeListEnumerable(workflow4.Pages))
    if (nativeListObject(page2).Type === expected2)
      candidates2.push(page2);
  if (!bindWhenMissing && !nativeListObject(properties3).containsKey("taskurl"))
    return;
  if (candidates2.length === 1) {
    nativeListObject(properties3).set("taskurl", NativeJsonDomValue.create(candidates2[0].Id, nativeJsonDomTypes.string, void 0, properties3.hashContext));
    return;
  }
  if (type3 === "StartNoneEvent")
    properties3.remove("taskurl");
}
function getNativeWorkflowTaskFormReferenceErrors(scope, type3, properties3, operations) {
  if (!taskTypes.includes(type3))
    return [];
  let workflow4 = null;
  for (const frame3 of nativeListEnumerable(nativeListObject(scope).Frames))
    if (nativeListObject(frame3).Kind === "workflow") {
      workflow4 = operations.GetWorkflowFrameData(frame3);
      break;
    }
  if (workflow4 === null)
    return [`Workflow node '${type3}' property 'taskurl' cannot be verified because the workflow Context Frame is missing.`];
  const taskUrl = properties3.valueKind === "Object" ? properties3.tryGetProperty("taskurl") : void 0;
  if (type3 === "StartNoneEvent" && (workflow4.WorkflowType === 1 || workflow4.WorkflowType === 3))
    return taskUrl === void 0 || taskUrl.valueKind === "String" && taskUrl.getString() === "" ? [] : ["Workflow node 'StartNoneEvent' must not define 'taskurl' for a Data List or Scheduled workflow; these workflow types start without a request Form."];
  if (taskUrl === void 0)
    return [`Workflow node '${type3}' property 'taskurl' is required and must reference an existing Form GUID.`];
  const raw3 = taskUrl.valueKind === "String" ? taskUrl.getString() : null, value3 = raw3 === null ? null : trimBuilderWhitespace(raw3);
  if (isBuilderWhitespace(value3 ?? ""))
    return [`Workflow node '${type3}' property 'taskurl' must not be empty.`];
  const id11 = parseNativeGuidExact(value3, "D");
  if (id11 === null)
    return [`Workflow node '${type3}' property 'taskurl' must be a GUID in D format for an existing Workflow Form; a Data List Form LayoutID is not valid here.`];
  if (id11 === "00000000-0000-0000-0000-000000000000")
    return [`Workflow node '${type3}' property 'taskurl' must not be the all-zero GUID.`];
  let form4 = null;
  for (const page2 of nativeListEnumerable(workflow4.Pages)) {
    const pageId = parseNativeGuidExact(nativeListObject(page2).Id, "D");
    if (pageId !== null && pageId === id11) {
      form4 = page2;
      break;
    }
  }
  if (form4 === null)
    return [`Workflow node '${type3}' property 'taskurl' must reference an existing Form GUID from the workflow Context Frame; '${value3}' was not found.`];
  const expected2 = type3 === "StartNoneEvent" ? 1 : 2;
  return form4.Type === expected2 ? [] : [`Workflow node '${type3}' property 'taskurl' must reference a ${expected2 === 1 ? "request" : "task"} Form (type = ${expected2}); '${value3}' has type=${form4.Type}.`];
}
function validateNativeWorkflowTaskFormReference(scope, type3, properties3, operations) {
  const errors = getNativeWorkflowTaskFormReferenceErrors(scope, type3, properties3, operations);
  if (errors.length > 0)
    throw new NativeChildRuntimeError("ArgumentException", errors.join("; "));
}

// dist/core/domains/workflow/native-workflow-node-guid-fields.js
function part2(segment, primitives) {
  const match2 = new NativeRegexMatcher("^(?<name>[A-Za-z_][A-Za-z0-9_-]*)(?<array>\\[\\])?$", primitives.RegexServices, primitives.RegexTimeoutMilliseconds).match(segment);
  return match2.success ? { name: nativeListObject(match2.groups.find((group4) => group4.name === "name")).value, array: nativeListObject(match2.groups.find((group4) => group4.name === "array")).success } : null;
}
function string40(node3) {
  const read7 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
  return read7?.success ? read7.value : null;
}
function* paths2(contract3) {
  const seen = /* @__PURE__ */ new Set();
  for (const property7 of nativeListObject(nativeListObject(contract3).Properties).values())
    for (const path of nativeListEnumerable(nativeListObject(property7).GuidPaths)) {
      if (seen.has(path))
        continue;
      seen.add(path);
      yield nativeListObject(path).split(".").map(trimBuilderWhitespace).filter((part3) => part3.length > 0);
    }
}
function materializeNativeWorkflowGuidFields(values3, contract3, replaceExisting, primitives) {
  for (const path of paths2(contract3))
    materializeNativeWorkflowGuidFieldsAtPath(values3, path, 0, replaceExisting, primitives);
}
function materializeNativeWorkflowGuidFieldsAtPath(current, segments2, index3, replaceExisting, primitives) {
  if (index3 >= segments2.length || !(current instanceof NativeJsonDomObject))
    return;
  const match2 = part2(segments2[index3], primitives);
  if (match2 === null)
    return;
  if (match2.array) {
    const array19 = current.get(match2.name);
    if (!(array19 instanceof NativeJsonDomArray))
      return;
    for (const child2 of array19)
      materializeNativeWorkflowGuidFieldsAtPath(child2, segments2, index3 + 1, replaceExisting, primitives);
    return;
  }
  if (index3 === segments2.length - 1) {
    const value3 = string40(current.get(match2.name));
    if (replaceExisting || isBuilderWhitespace(value3 ?? "") || parseNativeGuid(value3) === "00000000-0000-0000-0000-000000000000")
      current.set(match2.name, NativeJsonDomValue.create(primitives.NewGuidString(), nativeJsonDomTypes.string, void 0, current.hashContext));
    return;
  }
  materializeNativeWorkflowGuidFieldsAtPath(current.get(match2.name), segments2, index3 + 1, replaceExisting, primitives);
}
function materializeNativeWorkflowGuidFieldsForUpdate(values3, existing, contract3, primitives) {
  for (const path of paths2(contract3))
    materializeNativeWorkflowGuidFieldsForUpdateAtPath(values3, existing, path, 0, primitives);
}
function materializeNativeWorkflowGuidFieldsForUpdateAtPath(current, existing, segments2, index3, primitives) {
  if (index3 >= segments2.length || !(current instanceof NativeJsonDomObject))
    return;
  const owner = existing instanceof NativeJsonDomObject ? existing : null, match2 = part2(segments2[index3], primitives);
  if (match2 === null)
    return;
  if (match2.array) {
    const array19 = current.get(match2.name);
    if (!(array19 instanceof NativeJsonDomArray))
      return;
    const old = owner?.get(match2.name), oldArray = old instanceof NativeJsonDomArray ? old : null;
    for (let item3 = 0; item3 < array19.count; item3++) {
      const existingItem = oldArray !== null && item3 < oldArray.count ? oldArray.get(item3) : null;
      materializeNativeWorkflowGuidFieldsForUpdateAtPath(array19.get(item3), existingItem, segments2, index3 + 1, primitives);
    }
    return;
  }
  if (index3 === segments2.length - 1) {
    const id11 = parseNativeGuidExact(string40(owner?.get(match2.name) ?? null), "D");
    current.set(match2.name, NativeJsonDomValue.create(id11 !== null && id11 !== "00000000-0000-0000-0000-000000000000" ? id11 : primitives.NewGuidString(), nativeJsonDomTypes.string, void 0, current.hashContext));
    return;
  }
  materializeNativeWorkflowGuidFieldsForUpdateAtPath(current.get(match2.name), owner?.get(match2.name) ?? null, segments2, index3 + 1, primitives);
}

// dist/core/domains/workflow/native-workflow-node-reference-validation.js
var text33 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
var argument36 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
function lastContextFrame(scope, kind3) {
  const frames2 = nativeListObject(scope).Frames;
  nativeListEnumerable(frames2);
  for (let index3 = frames2.length - 1; index3 >= 0; index3--)
    if (nativeListObject(frames2[index3]).Kind === kind3)
      return frames2[index3];
}
function tryGetNativeWorkflowGraphContext(scope) {
  const data2 = lastContextFrame(scope, "workflow")?.Data;
  return data2 ? deserializeNativeJson(data2.getRawText(), nativeFormulaWorkflowFrameJsonType, "context") : null;
}
function tryGetNativeWorkflowGraphVariables(scope) {
  return tryGetNativeWorkflowGraphContext(scope)?.Variables ?? null;
}
function validateNativeWorkflowLoopListVariableReference(type3, properties3, scope) {
  if (type3 !== "Loop" || text33(properties3.get("loopType")) !== "list")
    return;
  const loopValue = properties3.get("loopValue");
  if (!(loopValue instanceof NativeJsonDomObject))
    return;
  const value3 = loopValue.get("value");
  if (!(value3 instanceof NativeJsonDomValue))
    return;
  const read7 = value3.tryGetValue(nativeJsonDomTypes.string);
  if (!read7.success || isBuilderWhitespace(read7.value ?? ""))
    return;
  const variableId = read7.value, variables6 = tryGetNativeWorkflowGraphVariables(scope);
  if (variables6 === null)
    return;
  let variable5 = null;
  for (const item3 of nativeListEnumerable(variables6.Basic))
    if (nativeListObject(item3).Id === variableId) {
      variable5 = item3;
      break;
    }
  if (variable5 !== null && variable5.Type === "list")
    return;
  let listReference = null;
  for (const item3 of nativeListEnumerable(variables6.ListReferences))
    if (nativeListObject(item3).Id === variableId) {
      listReference = item3;
      break;
    }
  if (listReference !== null) {
    const owners = [];
    for (const item3 of nativeListEnumerable(variables6.Basic))
      if (nativeListObject(item3).Type === "list" && item3.Value instanceof NativeJsonElement && item3.Value.valueKind === "String" && item3.Value.getString() === listReference.Id)
        owners.push(item3.Id);
    const hint = owners.length === 0 ? "Use the owning basic Workflow list variable ID." : `Use its owning basic Workflow list variable ID '${owners.map((value4) => value4 ?? "").join("' or '")}'.`;
    argument36(`Loop.loopValue.value '${variableId}' is a listref schema ID, not a runtime Workflow list variable. ${hint}`);
  }
  argument36(`Loop.loopValue.value '${variableId}' does not identify a basic Workflow variable of type 'list'.`);
}
function validateNativeWorkflowExplicitLoopIterationSource(type3, properties3) {
  if (type3 !== "Loop")
    return;
  const missing2 = [];
  if (!properties3.containsKey("loopType"))
    missing2.push("loopType");
  if (!properties3.containsKey("loopValue"))
    missing2.push("loopValue");
  if (missing2.length === 0)
    return;
  argument36(`Workflow node 'Loop' requires explicit ${missing2.join(" and ")} ${missing2.length === 1 ? "property" : "properties"}. Default samples do not provide a runnable iteration source.`);
}
function extractNativeWorkflowApprovedResourceIds(request, labels2, primitives) {
  const pattern2 = `(?:${labels2.join("|")})[^0-9]{0,40}(?<id>[1-9][0-9]{5,})`, ids = /* @__PURE__ */ new Set();
  for (const match2 of primitives.MatchesIgnoreCaseCultureInvariant(request, pattern2))
    ids.add(nativeListObject(match2.groups.find((group4) => group4.name === "id")).value);
  return ids;
}
function validateNativeWorkflowApprovedResourceId(valueNode, approvedIds, propertyPath2) {
  const read7 = valueNode instanceof NativeJsonDomValue ? valueNode.tryGetValue(nativeJsonDomTypes.string) : null, actual = read7?.success ? read7.value : null;
  if (actual !== null && approvedIds.has(actual))
    return;
  argument36(`GenerateDocument ${propertyPath2} must exactly match an authoritative ID from the approved request. Received '${actual ?? ""}'; expected one of: ${[...approvedIds].sort((a, b) => a < b ? -1 : a > b ? 1 : 0).join(", ")}. Copy the ID verbatim; do not insert, remove, shorten, or retype digits.`);
}
function validateNativeWorkflowGenerateDocumentResources(type3, properties3, request, primitives) {
  if (type3 !== "GenerateDocument")
    return;
  const files2 = properties3.get("templateFiles");
  if (!(files2 instanceof NativeJsonDomArray))
    return;
  const listSets = extractNativeWorkflowApprovedResourceIds(request, ["(?<![A-Za-z0-9])ListSet\\s*ID(?![A-Za-z0-9])"], primitives), lists = extractNativeWorkflowApprovedResourceIds(request, ["(?<![A-Za-z0-9])List\\s*ID(?![A-Za-z0-9])"], primitives), items = extractNativeWorkflowApprovedResourceIds(request, ["(?<![A-Za-z0-9])ListData\\s*ID(?![A-Za-z0-9])", "文档项\\s*ID", "path\\.selected", "(?<![A-Za-z0-9])selected(?![A-Za-z0-9])"], primitives);
  if (files2.count > 0 && (listSets.size === 0 || lists.size === 0 || items.size === 0))
    argument36("GenerateDocument template references require authoritative ListSetID, ListID and ListDataID in the approved request. Leave templateFiles empty for an incomplete Designer draft; never copy sample references.");
  for (let index3 = 0; index3 < files2.count; index3++) {
    const file2 = files2.get(index3);
    if (!(file2 instanceof NativeJsonDomObject))
      continue;
    validateNativeWorkflowApprovedResourceId(file2.get("list")?.get("ListSetID") ?? null, listSets, `templateFiles[${index3}].list.ListSetID`);
    validateNativeWorkflowApprovedResourceId(file2.get("list")?.get("ListID") ?? null, lists, `templateFiles[${index3}].list.ListID`);
    validateNativeWorkflowApprovedResourceId(file2.get("path")?.get("selected") ?? null, items, `templateFiles[${index3}].path.selected`);
  }
}
function validateNativeWorkflowSequenceDirectReferences(conditions, scope, insideLoopBody) {
  const workflow4 = tryGetNativeWorkflowGraphContext(scope), variables6 = workflow4?.Variables;
  if (!variables6)
    return;
  const listFrame = workflow4?.WorkflowType === 1 ? lastContextFrame(scope, "datalist") : void 0;
  let list8 = null;
  for (let index3 = 0; index3 < conditions.count; index3++) {
    const condition = conditions.get(index3);
    if (!(condition instanceof NativeJsonDomObject))
      continue;
    const left = condition.get("left");
    if (!(left instanceof NativeJsonDomObject) || left.get("type")?.getValue(nativeJsonDomTypes.int32) !== 1)
      continue;
    const reference = left.get("value");
    if (!(reference instanceof NativeJsonDomObject) || text33(reference.get("exprType")) !== "list_field")
      continue;
    const id11 = text33(reference.get("id")) ?? "", prop = text33(reference.get("prop")) ?? "";
    let referencedList = null, fieldOwner = null;
    for (const item3 of nativeListEnumerable(variables6.ListReferences))
      if (nativeListObject(item3).Id === id11) {
        referencedList = item3;
        break;
      }
    for (const item3 of nativeListEnumerable(variables6.ListReferences))
      if (anyNativeListSequence(nativeListObject(item3).Fields, (field3) => nativeListObject(field3).Id === id11 || nativeListObject(field3).Id === prop)) {
        fieldOwner = item3;
        break;
      }
    if (referencedList !== null)
      argument36(`SequenceFlow conditioninfo[${index3}].left uses listref ID '${id11}' as a direct list field. A listref is a schema identity, not a runtime variable or field identity. ` + (insideLoopBody ? `Use a type 2 Formula placeholder and delegate the current Loop item field 'LoopItem.${prop}' through FormulaAgent.` : "Use the exact context-confirmed field identity or a Formula expression."));
    if (insideLoopBody && fieldOwner !== null) {
      let selected = null;
      for (const field3 of nativeListEnumerable(fieldOwner.Fields))
        if (nativeListObject(field3).Id === id11 || nativeListObject(field3).Id === prop) {
          selected = field3;
          break;
        }
      if (selected === null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no matching element");
      argument36(`SequenceFlow conditioninfo[${index3}].left references Workflow list field '${selected.Id ?? ""}' inside a LoopBody. Current Loop item fields must use a type 2 Formula placeholder and FormulaAgent with 'LoopItem.${selected.Id ?? ""}', not a type 1 list_field reference.`);
    }
    if (workflow4?.WorkflowType === 1) {
      if (list8 === null && listFrame?.Data)
        list8 = readNativeListAgentContextFrame(listFrame.Data.getRawText());
      if (list8 === null)
        argument36(`SequenceFlow conditioninfo[${index3}].left requires fields from the owning Data List context.`);
      if (!anyNativeListSequence(list8.Fields, (field3) => nativeListObject(field3).InternalName === id11 && nativeListObject(field3).FieldName === prop))
        argument36(`SequenceFlow conditioninfo[${index3}].left references an unknown Data List field (id '${id11}', prop '${prop}'). Copy id from InternalName and prop from FieldName of the same field.`);
    }
  }
}
function* enumerateNativeWorkflowSequenceFlows(elements2, insideLoopBody = false) {
  for (const element18 of elements2)
    if (element18 instanceof NativeJsonDomObject) {
      if (readNativeWorkflowNodeStencil(element18) === "SequenceFlow")
        yield [element18, insideLoopBody];
      const children3 = element18.get("children");
      if (children3 instanceof NativeJsonDomArray)
        yield* enumerateNativeWorkflowSequenceFlows(children3, insideLoopBody || readNativeWorkflowNodeStencil(element18) === "LoopBody");
    }
}

// dist/core/domains/workflow/native-workflow-sequence-flow-conditions.js
function argument37(message2, input2 = false) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (input2 ? " (Parameter 'input')" : ""), null, input2 ? "input" : null);
}
var text34 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
var integer15 = (node3) => node3?.getValue(nativeJsonDomTypes.int32) ?? null;
function scalar5(value3, primitives) {
  return nativeListObject(NativeJsonDomValue.create(value3, typeof value3 === "string" ? nativeJsonDomTypes.string : nativeJsonDomTypes.int32, void 0, primitives.HashContext));
}
function requiredNativeWorkflowGraphString(element18, name) {
  const value3 = element18.tryGetProperty(name);
  if (value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString()))
    return trimBuilderWhitespace(value3.getString());
  return argument37(`'${name}' must be a non-empty string.`);
}
function normalizeNativeWorkflowComparisonAlias(value3, primitives) {
  const trimmed = trimBuilderWhitespace(nativeListObject(value3)), lowered = lowerNativeUriInvariant(trimmed, primitives.InvariantTextContext);
  switch (lowered) {
    case "eq":
      return "=";
    case "ne":
    case "neq":
      return "!=";
    case "gt":
      return ">";
    case "ge":
    case "gte":
      return ">=";
    case "lt":
      return "<";
    case "le":
    case "lte":
      return "<=";
    default:
      return trimBuilderWhitespace(value3);
  }
}
function normalizeNativeWorkflowConditionOperator(group4, value3) {
  value3 = trimBuilderWhitespace(nativeListObject(value3));
  const allowed2 = {
    general: ["isNull", "isNotNull"],
    string: ["s.=", "s.!=", "startWith", "endWith", "contains", "notContains"],
    number: ["n.=", "n.!=", "n.>", "n.>=", "n.<", "n.<="],
    boolean: ["b.=", "b.!=", "b.isTrue", "b.isFalse"],
    datetime: ["dt.=", "dt.!=", "dt.>", "dt.>=", "dt.<", "dt.<="]
  };
  if ((allowed2[group4] ?? []).includes(value3))
    return value3;
  const prefix4 = group4 === "string" ? "s." : group4 === "number" ? "n." : group4 === "boolean" ? "b." : group4 === "datetime" ? "dt." : null;
  if (prefix4 !== null) {
    if (value3 === "=" || value3 === "==")
      return prefix4 + "=";
    if (value3 === "!=")
      return prefix4 + "!=";
    if ((group4 === "number" || group4 === "datetime") && [">", ">=", "<", "<="].includes(value3))
      return prefix4 + value3;
  }
  return value3;
}
function conditionGroup(value3) {
  switch (value3) {
    case "number":
      return "number";
    case "boolean":
      return "boolean";
    case "date":
    case "datetime":
      return "datetime";
    case "text":
    case "string":
      return "string";
    default:
      return "general";
  }
}
function inferNativeWorkflowConditionGroup(expression) {
  if (expression instanceof NativeJsonDomObject)
    return conditionGroup(text34(expression.get("valueType")));
  for (const item3 of expression) {
    const value3 = text34(item3?.get("valueType") ?? null);
    if (value3 !== null && !isBuilderWhitespace(value3))
      return conditionGroup(value3);
  }
  return "general";
}
function validateNativeWorkflowSequenceDirectReference(reference) {
  const expressionType = text34(reference.get("exprType"));
  if (!["variable", "list_field"].includes(expressionType) || text34(reference.get("type")) !== "expr" || isBuilderWhitespace(text34(reference.get("valueType")) ?? "") || isBuilderWhitespace(text34(reference.get("id")) ?? "") || expressionType === "list_field" && isBuilderWhitespace(text34(reference.get("prop")) ?? ""))
    argument37("SequenceFlow direct left references require exprType variable/list_field, valueType, id, and type 'expr'; list_field also requires prop.", true);
}
function normalizeNativeWorkflowSequenceFlowConditions(input2, existing, primitives) {
  if (input2.valueKind !== "Array")
    argument37("SequenceFlow conditioninfo must be an array.", true);
  const result3 = new NativeJsonDomArray([], void 0, primitives.HashContext);
  for (const condition of input2.enumerateArray()) {
    if (condition.valueKind !== "Object")
      argument37("Every SequenceFlow condition must be an object.", true);
    const keyElement = condition.tryGetProperty("key"), requestedKey = keyElement?.valueKind === "String" ? keyElement.getString() : null;
    let matched = false;
    if (requestedKey !== null && existing !== null) {
      for (const row of existing)
        if (row instanceof NativeJsonDomObject && text34(row.get("key")) === requestedKey) {
          matched = true;
          break;
        }
    }
    const key2 = matched ? requestedKey : primitives.NewGuidString(), preElement = condition.tryGetProperty("pre"), pre = preElement?.valueKind === "String" ? preElement.getString() ?? "and" : "and";
    const leftElement = condition.tryGetProperty("left");
    if (leftElement === void 0)
      argument37("Every SequenceFlow condition must contain left.", true);
    let left, leftFormula = null, leftReference = null;
    if (leftElement.valueKind === "String")
      left = scalar5(leftElement.getString() ?? "", primitives);
    else if (leftElement.valueKind === "Object") {
      const leftInput = NativeJsonDomNode.parse(leftElement.getRawText(), void 0, {}, primitives.HashContext);
      if (!(leftInput instanceof NativeJsonDomObject))
        argument37("SequenceFlow condition left must be a direct reference, formula object, or legacy Workflow Expression string.", true);
      const type4 = integer15(leftInput.get("type")), reference = type4 === 1 ? leftInput.get("value") : null;
      if (type4 === 1 && reference instanceof NativeJsonDomObject) {
        validateNativeWorkflowSequenceDirectReference(reference);
        leftReference = reference.deepClone().asObject();
        left = new NativeJsonDomObject([["type", scalar5(1, primitives)], ["value", leftReference]], void 0, primitives.HashContext);
      } else {
        const formula = leftInput.get("value");
        leftFormula = formula instanceof NativeJsonDomArray ? formula.deepClone().asArray() : new NativeJsonDomArray([], void 0, primitives.HashContext);
        left = new NativeJsonDomObject([["type", scalar5(2, primitives)], ["value", leftFormula]], void 0, primitives.HashContext);
      }
    } else
      argument37("SequenceFlow condition left must be a direct reference, formula object, or legacy Workflow Expression string.", true);
    const groupElement = condition.tryGetProperty("group");
    let group4 = groupElement?.valueKind === "String" ? groupElement.getString() ?? "" : "";
    if (!["general", "string", "number", "boolean", "datetime"].includes(group4)) {
      if (leftElement.valueKind === "String")
        argument37("SequenceFlow condition group is required when left is a Workflow Expression string.", true);
      group4 = inferNativeWorkflowConditionGroup(leftReference ?? nativeListObject(leftFormula));
    }
    const operatorElement = condition.tryGetProperty("op");
    let rawOperator;
    if (operatorElement?.valueKind === "String")
      rawOperator = operatorElement.getString() ?? "";
    else {
      const legacy = condition.tryGetProperty("operator");
      rawOperator = legacy?.valueKind === "String" ? legacy.getString() ?? "" : "";
    }
    rawOperator = normalizeNativeWorkflowComparisonAlias(rawOperator, primitives);
    const nullOperator = rawOperator === "isNull" || rawOperator === "isNotNull";
    if (nullOperator)
      group4 = "general";
    const rightElement = condition.tryGetProperty("right");
    if (rightElement === void 0)
      argument37("Every SequenceFlow condition must contain right.", true);
    const parsedRight = rightElement.valueKind === "Object" ? NativeJsonDomNode.parse(rightElement.getRawText(), void 0, {}, primitives.HashContext) : null, rightInput = parsedRight instanceof NativeJsonDomObject ? parsedRight : null;
    const rightType = rightInput?.get("type"), type3 = rightType instanceof NativeJsonDomValue ? rightType.tryGetValue(nativeJsonDomTypes.int32) : null;
    const wrappedNull = type3?.success === true && type3.value === 0 && rightInput.containsKey("value") && rightInput.get("value") === null, nullRight = rightElement.valueKind === "Null" || wrappedNull;
    if (!["String", "Null"].includes(rightElement.valueKind) && rightInput === null)
      argument37("SequenceFlow condition right must be null, a direct/formula object, or a Workflow Expression string.", true);
    if (nullOperator && !nullRight)
      argument37("SequenceFlow isNull/isNotNull conditions must use group 'general' and right null.", true);
    if (!nullOperator && nullRight)
      argument37("SequenceFlow condition right may be null only for isNull/isNotNull.", true);
    if (group4 === "general" && ["=", "==", "!=", ">", ">=", "<", "<="].includes(rawOperator)) {
      const value3 = rightInput?.get("value");
      if (value3 instanceof NativeJsonDomValue) {
        const number3 = value3.tryGetValue(nativeJsonDomTypes.double);
        let numeric = number3.success;
        if (!numeric) {
          const string47 = value3.tryGetValue(nativeJsonDomTypes.string);
          numeric = string47.success && primitives.TryParseInvariantDecimalNumber(string47.value) !== null;
        }
        if (numeric)
          group4 = "number";
      }
    }
    const op = normalizeNativeWorkflowConditionOperator(group4, rawOperator);
    if (op === "s.=" || op === "s.!=") {
      const rightType2 = rightInput?.get("type"), read7 = rightType2 instanceof NativeJsonDomValue ? rightType2.tryGetValue(nativeJsonDomTypes.int32) : null;
      if (read7?.success && read7.value === 0) {
        const value3 = rightInput.get("value"), string47 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
        if (string47?.success && typeof string47.value === "string" && string47.value.length === 0)
          argument37("SequenceFlow empty/non-empty checks must use isNull/isNotNull with group 'general' and right null; do not compare a string with an empty literal.", true);
      }
    }
    let right;
    if (nullOperator)
      right = null;
    else if (rightElement.valueKind === "String")
      right = scalar5(rightElement.getString() ?? "", primitives);
    else {
      const value3 = nativeListObject(rightInput).get("value")?.deepClone() ?? null;
      right = new NativeJsonDomObject([["type", scalar5(value3 instanceof NativeJsonDomArray ? 2 : 0, primitives)], ["value", value3]], void 0, primitives.HashContext);
    }
    result3.add(new NativeJsonDomObject([["key", scalar5(key2, primitives)], ["pre", scalar5(pre, primitives)], ["left", left], ["op", scalar5(op, primitives)], ["right", right], ["group", scalar5(group4, primitives)]], void 0, primitives.HashContext));
  }
  return result3;
}
function applyNativeWorkflowSequenceConditionOperations(operations, existing, primitives) {
  const result3 = existing.deepClone().asArray();
  for (const operation of operations.enumerateArray()) {
    const action2 = requiredNativeWorkflowGraphString(operation, "operation"), key2 = action2 === "add" ? null : requiredNativeWorkflowGraphString(operation, "key"), matches7 = [];
    for (const row2 of result3)
      if (row2 instanceof NativeJsonDomObject && text34(row2.get("key")) === key2)
        matches7.push(row2);
    if (!["add", "update", "remove"].includes(action2))
      argument37("Unknown condition operation.");
    if (action2 !== "add" && matches7.length !== 1)
      argument37("Condition key must identify exactly one existing condition.");
    if (action2 === "remove") {
      result3.remove(matches7[0]);
      continue;
    }
    const value3 = operation.getProperty("condition"), input2 = new NativeJsonElement(serializeNativeJson([value3], { kind: "array", element: { kind: "json-element" } }, "default"));
    const normalized = normalizeNativeWorkflowSequenceFlowConditions(input2, null, primitives), row = nativeListObject(normalized.get(0)).asObject();
    row.set("key", scalar5(key2 ?? primitives.NewGuidString(), primitives));
    if (action2 === "add")
      result3.add(row.deepClone());
    else
      result3.setAt(result3.indexOf(matches7[0]), row.deepClone());
  }
  const counts = /* @__PURE__ */ new Map();
  for (const row of result3)
    if (row instanceof NativeJsonDomObject) {
      const key2 = text34(row.get("key"));
      counts.set(key2, (counts.get(key2) ?? 0) + 1);
    }
  for (const [key2, count5] of counts)
    if (key2 === null || isBuilderWhitespace(key2) || count5 > 1)
      argument37("SequenceFlow condition keys must be nonempty and unique.");
  return result3;
}

// dist/core/domains/workflow/native-workflow-task-outcome-routing.js
var text35 = (value3) => value3?.getValue(nativeJsonDomTypes.string) ?? null;
function stringValue6(value3) {
  const read7 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
  return { success: read7?.success === true, value: read7?.success ? read7.value : null };
}
var argument38 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var task = (source3) => ["CandidateTask", "MultiAssignmentTask"].includes(readNativeWorkflowNodeStencil(source3));
function isNativeWorkflowTaskOutcomeReference(html, _primitives) {
  return taskOutcomeSourceId(html) !== null;
}
function readNativeWorkflowTaskOutcomeSourceId(html, _primitives) {
  return taskOutcomeSourceId(html);
}
function isNativeWorkflowDeterministicTaskOutcomeExpression(html, primitives) {
  if (isNativeWorkflowTaskOutcomeReference(html, primitives))
    return true;
  if (isBuilderWhitespace(html ?? ""))
    return false;
  const decoded3 = nativeListObject(primitives.Expression.HtmlDecode(html));
  for (const outcome of ["Approved", "Rejected", "Completed", "Revoked", "Cancelled", "Terminated"])
    if (decoded3.includes(`data="${outcome}"`) && decoded3.includes(`value="Task outcome:${outcome}"`))
      return true;
  return false;
}
function outcomeRowSource(condition) {
  if (text35(condition.get("op")) !== "s.=")
    return null;
  const group4 = text35(condition.get("group"));
  if (group4 !== "string" && (group4 !== null || !taskOutcomeConstant(stringValue6(condition.get("right")).value)))
    return null;
  return taskOutcomeSourceId(stringValue6(condition.get("left")).value);
}
var string41 = { kind: "string" };
var taskReferenceType = { kind: "object", name: "System.Object", members: [
  { name: "type", type: string41 },
  { name: "param", type: { kind: "object", name: "System.Object", members: [{ name: "defid", type: string41 }] } },
  { name: "prop", type: string41 },
  { name: "label", type: string41 }
] };
var constantType = { kind: "object", name: "System.Object", members: [{ name: "value", type: string41 }, { name: "label", type: string41 }] };
function tokens(value3, type3) {
  return new NativeJsonElement(serializeNativeJson([value3], { kind: "array", element: type3, clrArray: true }, "default"));
}
function ensureNativeWorkflowRequiredTaskOutcomeCondition(conditions, source3, declared, primitives, retainedKey = null) {
  if (!task(source3))
    return null;
  const taskType = text35(source3.get("properties")?.get("tasktype") ?? null) ?? text35(source3.get("properties")?.get("tasktype ") ?? null) ?? "approve";
  let expected2;
  if (taskType === "approve" && (declared === "Approved" || declared === "Rejected"))
    expected2 = declared;
  else if (taskType === "approve" && declared === null)
    expected2 = null;
  else if (taskType === "complete" && (declared === null || declared === "Completed"))
    expected2 = "Completed";
  else if (taskType === "complete")
    return argument38("Every outgoing SequenceFlow from a completion task must use taskOutcome Completed.");
  else if (declared !== null)
    return argument38("taskOutcome is valid only for an outgoing approval/completion task SequenceFlow.");
  else
    expected2 = null;
  if (expected2 === null)
    return null;
  const sourceId7 = text35(nativeListObject(source3.get("id"))), hash = source3.hashContext;
  let index3 = -1;
  for (let item3 = 0; item3 < nativeListObject(conditions).count; item3++) {
    const condition2 = conditions.get(item3);
    if (condition2 instanceof NativeJsonDomObject && outcomeRowSource(condition2) !== null) {
      index3 = item3;
      break;
    }
  }
  if (index3 < 0) {
    const reservations = [];
    for (const condition2 of conditions)
      if (condition2 instanceof NativeJsonDomObject) {
        const key2 = stringValue6(condition2.get("key"));
        if (!key2.success || isBuilderWhitespace(key2.value ?? "") || retainedKey === null || key2.value !== retainedKey || text35(condition2.get("op")) !== "s.=" || text35(condition2.get("group")) !== "string")
          continue;
        const left = stringValue6(condition2.get("left"));
        if (!left.success || !isBuilderWhitespace(left.value ?? ""))
          continue;
        const right = stringValue6(condition2.get("right"));
        if (right.success && isBuilderWhitespace(right.value ?? ""))
          reservations.push(condition2);
      }
    if (reservations.length === 1)
      index3 = conditions.indexOf(reservations[0]);
  }
  let condition;
  if (index3 >= 0) {
    condition = nativeListObject(conditions.get(index3)).asObject();
    if (!condition.get("group"))
      condition.set("group", NativeJsonDomValue.create("string", nativeJsonDomTypes.string, void 0, hash));
  } else {
    index3 = conditions.count;
    condition = new NativeJsonDomObject([
      ["key", NativeJsonDomValue.create(retainedKey ?? primitives.NewGuidString(), nativeJsonDomTypes.string, void 0, hash)],
      ["pre", NativeJsonDomValue.create("and", nativeJsonDomTypes.string, void 0, hash)],
      ["op", NativeJsonDomValue.create("s.=", nativeJsonDomTypes.string, void 0, hash)],
      ["group", NativeJsonDomValue.create("string", nativeJsonDomTypes.string, void 0, hash)]
    ], void 0, hash);
    conditions.add(condition);
  }
  const name = text35(source3.get("properties")?.get("name") ?? null), sourceName = name === null ? readNativeWorkflowNodeStencil(source3) : trimBuilderWhitespace(name);
  const reference = tokens({ type: "task", param: { defid: sourceId7 }, prop: "Outcome", label: (sourceName ?? "") + ":Outcome" }, taskReferenceType);
  const constant = tokens({ value: expected2, label: "Task outcome:" + expected2 }, constantType);
  condition.set("left", NativeJsonDomValue.create(serializeNativeWorkflowExpression(reference, primitives.Expression), nativeJsonDomTypes.string, void 0, hash));
  condition.set("right", NativeJsonDomValue.create(serializeNativeWorkflowExpression(constant, primitives.Expression), nativeJsonDomTypes.string, void 0, hash));
  return { ExpectedOutcome: expected2, DeterministicPaths: /* @__PURE__ */ new Set([`conditioninfo[${index3}].left`, `conditioninfo[${index3}].right`]) };
}
function nativeWorkflowTaskOutcomeConditionKey(conditions, sourceId7, _primitives) {
  for (const condition of nativeListObject(conditions)) {
    if (condition instanceof NativeJsonDomObject && outcomeRowSource(condition) === sourceId7)
      return text35(condition.get("key"));
  }
  return null;
}
function readNativeWorkflowTaskOutcomeCondition(conditions, _primitives) {
  for (const condition of nativeListObject(conditions)) {
    if (!(condition instanceof NativeJsonDomObject) || !outcomeRowSource(condition))
      continue;
    const outcome = taskOutcomeConstant(stringValue6(condition.get("right")).value);
    if (outcome)
      return outcome;
  }
  return null;
}
function removeNativeWorkflowDeterministicTaskOutcomeConditions(conditions, _primitives, retained = null) {
  for (let index3 = nativeListObject(conditions).count - 1; index3 >= 0; index3--) {
    const condition = conditions.get(index3);
    if (condition instanceof NativeJsonDomObject && condition !== retained && outcomeRowSource(condition))
      conditions.removeAt(index3);
  }
}
function findNativeWorkflowDirectTaskOutcomeRoutingErrors(nodes2, flows, aliases4, primitives) {
  const errors = [], nodesById = primitives.ToDictionaryOrdinal(nativeListEnumerable(nodes2), (node3) => text35(nativeListObject(nativeListObject(node3).get("id"))));
  for (const flow of nativeListObject(flows)) {
    const sourceId7 = text35(nativeListObject(flow).get("source")?.get("id") ?? null), targetId7 = text35(flow.get("target")?.get("id") ?? null);
    if (sourceId7 === null || targetId7 === null || !nodesById.has(sourceId7) || !nodesById.has(targetId7))
      continue;
    const source3 = nativeListObject(nodesById.get(sourceId7)), target6 = nativeListObject(nodesById.get(targetId7));
    if (!task(source3))
      continue;
    const flowId = text35(nativeListObject(flow.get("id"))), flowAlias = primitives.GetValueOrDefault(aliases4, flowId, flowId), taskAlias = primitives.GetValueOrDefault(aliases4, sourceId7, sourceId7);
    const taskType = text35(source3.get("properties")?.get("tasktype") ?? null) ?? text35(source3.get("properties")?.get("tasktype ") ?? null), value3 = flow.get("properties")?.get("conditioninfo"), conditions = value3 instanceof NativeJsonDomArray ? value3 : new NativeJsonDomArray([], void 0, flow.hashContext);
    const outcome = readNativeWorkflowTaskOutcomeCondition(conditions, primitives);
    if (readNativeWorkflowNodeStencil(target6) === "EndRejectEvent" && taskType === "approve" && outcome !== "Rejected")
      errors.push(`SequenceFlow '${flowAlias ?? ""}' targets EndRejectEvent directly from task '${taskAlias ?? ""}', so an approval task route must use taskOutcome Rejected.`);
  }
  for (const node3 of nativeListEnumerable(nodes2)) {
    if (!task(node3))
      continue;
    const id11 = text35(nativeListObject(node3.get("id"))), alias2 = primitives.GetValueOrDefault(aliases4, id11, id11), grouped = /* @__PURE__ */ new Map();
    for (const flow of nativeListEnumerable(flows)) {
      if (text35(nativeListObject(flow).get("source")?.get("id") ?? null) !== id11)
        continue;
      const value3 = flow.get("properties")?.get("conditioninfo"), conditions = value3 instanceof NativeJsonDomArray ? value3 : new NativeJsonDomArray([], void 0, flow.hashContext), outcome = readNativeWorkflowTaskOutcomeCondition(conditions, primitives);
      if (conditions.count !== 1 || outcome === null)
        continue;
      const group4 = grouped.get(outcome);
      if (group4 === void 0)
        grouped.set(outcome, [flow]);
      else
        group4.push(flow);
    }
    for (const [outcome, routes] of grouped)
      if (routes.length > 1) {
        const names3 = routes.map((flow) => {
          const id12 = text35(nativeListObject(flow.get("id")));
          return primitives.GetValueOrDefault(aliases4, id12, id12);
        }).sort((a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1);
        errors.push(`Task '${alias2 ?? ""}' has multiple SequenceFlows '${names3.map((value3) => value3 ?? "").join("', '")}' gated only by the same taskOutcome ${outcome}. Add distinct business conditions or keep only one route. If one route represents rejection, create the source with tasktype 'approve' and use taskOutcome Rejected.`);
      }
  }
  return [...new Set(errors)];
}
function synchronizeNativeWorkflowTaskOutcomeConditions(elements2, primitives) {
  function* nodes2() {
    for (const element18 of nativeListEnumerable(elements2)) {
      const value3 = nativeListObject(element18).asObject();
      if (readNativeWorkflowNodeStencil(value3) !== "SequenceFlow")
        yield value3;
    }
  }
  const nodesById = primitives.ToDictionaryOrdinal(nodes2(), (node3) => text35(nativeListObject(node3.get("id"))));
  for (const element18 of nativeListEnumerable(elements2)) {
    const flow = nativeListObject(element18).asObject();
    if (readNativeWorkflowNodeStencil(flow) !== "SequenceFlow")
      continue;
    const sourceId7 = text35(flow.get("source")?.get("id") ?? null);
    if (sourceId7 === null || !nodesById.has(sourceId7))
      continue;
    const source3 = nativeListObject(nodesById.get(sourceId7));
    const properties3 = flow.get("properties")?.asObject() ?? new NativeJsonDomObject([], void 0, flow.hashContext);
    flow.set("properties", properties3);
    const value3 = properties3.get("conditioninfo"), conditions = value3 instanceof NativeJsonDomArray ? value3 : new NativeJsonDomArray([], void 0, flow.hashContext);
    properties3.set("conditioninfo", conditions);
    const declared = readNativeWorkflowTaskOutcomeCondition(conditions, primitives), isTask = task(source3);
    let retained = null;
    if (isTask && declared !== null) {
      for (const condition of conditions)
        if (condition instanceof NativeJsonDomObject) {
          if (outcomeRowSource(condition) === sourceId7 && taskOutcomeConstant(stringValue6(condition.get("right")).value) === declared) {
            retained = condition;
            break;
          }
        }
    }
    removeNativeWorkflowDeterministicTaskOutcomeConditions(conditions, primitives, retained);
    const result3 = ensureNativeWorkflowRequiredTaskOutcomeCondition(conditions, source3, declared, primitives);
    if (result3 === null)
      continue;
    const raw3 = text35(properties3.get("documentation")), documentation = raw3 === null ? "" : trimBuilderWhitespace(raw3);
    if (isBuilderWhitespace(documentation) || ["Approved", "Rejected", "Completed"].includes(documentation))
      properties3.set("documentation", NativeJsonDomValue.create(result3.ExpectedOutcome, nativeJsonDomTypes.string, void 0, properties3.hashContext));
  }
}

// dist/core/domains/form/native-sublist-support.js
function requireNativeSublistObject(source3, name) {
  const object35 = nativeListObject(source3).get(name)?.asObject();
  if (object35 === void 0)
    throw new NativeChildRuntimeError("InvalidDataException", `Sublist must contain object '${name}'.`);
  return object35;
}

// dist/core/domains/form-report/native-delegation-json.js
var NativeFormReportDelegationContinuationState = class {
  ExpectedArtifactType;
  TargetKey;
  WorkflowKey;
  PlanRef;
  constructor(ExpectedArtifactType, TargetKey, WorkflowKey, PlanRef) {
    this.ExpectedArtifactType = ExpectedArtifactType;
    this.TargetKey = TargetKey;
    this.WorkflowKey = WorkflowKey;
    this.PlanRef = PlanRef;
  }
};
var nativeFormReportDelegationContinuationStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Delegation.FormReportAgentDelegationTool+ContinuationState", constructorParameters: true, members: [
  { name: "ExpectedArtifactType", type: { kind: "string" } },
  { name: "TargetKey", type: { kind: "string" } },
  { name: "WorkflowKey", type: { kind: "string" } },
  { name: "PlanRef", type: nativePlanRefJsonType }
] };
function readNativeFormReportDelegationContinuationState(json6) {
  const value3 = deserializeNativeJson(json6, nativeFormReportDelegationContinuationStateJsonType, "default");
  return value3 === null ? null : new NativeFormReportDelegationContinuationState(value3.ExpectedArtifactType, value3.TargetKey, value3.WorkflowKey, value3.PlanRef);
}
var intent = { kind: "object", name: "FormReportAgentDelegationTool.Handler.Intent", members: [
  ...["operation", "workflowKey", "reportId", "requirement"].map((name) => ({ name, type: { kind: "string" } }))
] };
function writeNativeFormReportDelegationIntent(value3) {
  return serializeNativeJson(value3, intent, "context");
}

// dist/core/domains/workflow/native-workflow-node-property-context.js
var string42 = { kind: "string" };
var nativeWorkflowNodePropertyRequirementsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.WorkflowNodePropertyAgentRequirements", constructorParameters: true, members: [
  { name: "Request", type: string42 },
  { name: "TargetNodeId", type: string42 },
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] }, constructorParameter: false }
] };
var nativeWorkflowNodePropertyStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.WorkflowNodePropertyAgentState", members: [
  { name: "Definition", type: { kind: "json-element", nullable: true } },
  ...["PendingExpressions", "AppliedExpressions"].map((name) => ({ name, type: { kind: "dictionary", value: string42, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" }, defaultValue: new NativeJsonDictionary(string42) }))
] };
var nativeWorkflowNodePropertyTrustedInputsJsonType = { kind: "object", name: "System.Object", members: [
  { name: "TargetNodeId", type: string42 },
  { name: "InitialNode", type: { kind: "json-element" } },
  { name: "WorkflowVariables", type: nativeWorkflowVariablesJsonType },
  { name: "ContextNodes", type: { kind: "array", element: nativeWorkflowNodeReferenceJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "AppliedExpressionPaths", type: { kind: "array", element: string42, collection: "System.Collections.Generic.IEnumerable`1" } }
] };
function readNativeWorkflowPropertyNodeId(node3) {
  for (const name of ["resourceid", "resourceId", "id"]) {
    const id11 = node3.tryGetProperty(name);
    if (id11?.valueKind === "String")
      return id11.getString();
  }
  return null;
}
function readNativeWorkflowPropertyNodeName(node3) {
  const properties3 = node3.tryGetProperty("properties"), name = properties3?.valueKind === "Object" ? properties3.tryGetProperty("name") : void 0;
  return name?.valueKind === "String" ? name.getString() : null;
}
function resolveNativeWorkflowNodePropertyRequest(taskInput) {
  if (isBuilderWhitespace(taskInput ?? ""))
    throw new NativeChildRuntimeError("ArgumentException", "Workflow node property request is required. (Parameter 'taskInput')", null, "taskInput");
  try {
    const document = new NativeJsonDocument(taskInput);
    try {
      const node3 = document.rootElement, request = node3.valueKind === "Object" ? node3.tryGetProperty("request") : void 0;
      if (request?.valueKind === "String" && !isBuilderWhitespace(request.getString() ?? ""))
        return trimBuilderWhitespace(request.getString());
    } finally {
      document.dispose();
    }
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
  }
  return trimBuilderWhitespace(taskInput);
}

// dist/core/domains/workflow/native-workflow-node-samples.js
var nativeWorkflowNodeSampleIndexEntryJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowNodeSampleIndexEntry", constructorParameters: true, members: [
  ...["Id", "File", "Name", "Description"].map((name) => ({ name, type: { kind: "string" } })),
  { name: "Tags", type: { kind: "array", element: { kind: "string" }, clrArray: true } }
] };
var text36 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
function required11(entry, name, type3) {
  const value3 = text36(entry.get(name));
  if (value3 !== null && value3.length > 0)
    return value3;
  throw new NativeChildRuntimeError("InvalidDataException", `Workflow node sample index for '${type3}' requires '${name}'.`);
}
function parseNativeWorkflowNodeSampleIndex(content, type3, primitives, hash) {
  const index3 = NativeJsonDomNode.parse(content, void 0, {}, hash)?.asObject();
  if (index3 == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Workflow node sample index for '${type3}' must be a JSON object.`);
  const samples2 = index3.get("samples");
  if (!(samples2 instanceof NativeJsonDomArray))
    return [];
  const result3 = [];
  for (const item3 of samples2) {
    const entry = item3?.asObject();
    if (entry == null)
      throw new NativeChildRuntimeError("InvalidDataException", `Workflow node sample index for '${type3}' contains an invalid entry.`);
    const id11 = required11(entry, "id", type3), file2 = required11(entry, "file", type3);
    if (primitives.GetFileName(file2) !== file2 || !primitives.EndsWithOrdinalIgnoreCase(file2, ".json"))
      throw new NativeChildRuntimeError("InvalidDataException", `Workflow node sample '${id11}' has an unsafe file path.`);
    const name = text36(entry.get("name")) ?? id11, description = text36(entry.get("description")) ?? "", tags = entry.get("tags"), values3 = [];
    if (tags instanceof NativeJsonDomArray)
      for (const tag of tags) {
        const value3 = text36(tag);
        if (value3 !== null)
          values3.push(value3);
      }
    result3.push({ Id: id11, File: file2, Name: name, Description: description, Tags: values3 });
  }
  return result3;
}
function normalizeNativeWorkflowNodeSampleValues(values3, parameterName) {
  const result3 = [], seen = /* @__PURE__ */ new Set();
  for (const value3 of values3 ?? [])
    if (!isBuilderWhitespace(value3 ?? "")) {
      const normalized = trimBuilderWhitespace(value3);
      if (!seen.has(normalized)) {
        seen.add(normalized);
        result3.push(normalized);
      }
    }
  if (result3.length === 0)
    throw new NativeChildRuntimeError("ArgumentException", `Select at least one value. (Parameter '${parameterName}')`, null, parameterName);
  return result3;
}
function isNativeWorkflowNodeSampleTypeSafe(type3) {
  const letter2 = (code) => code >= 65 && code <= 90 || code >= 97 && code <= 122;
  if (!letter2(type3.charCodeAt(0)))
    return false;
  for (let i = 0; i < type3.length; i++) {
    const code = type3.charCodeAt(i);
    if (!letter2(code) && !(code >= 48 && code <= 57))
      return false;
  }
  return true;
}

// dist/core/domains/report/native-data-report-backing-field-support.js
var argument39 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var NativeDataReportBackingFieldSupport = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  TitleOutput(output2) {
    for (const field3 of nativeListEnumerable(output2))
      if (nativeListObject(field3).ControlType === "input")
        return field3;
    return null;
  }
  FieldType(controlType2) {
    switch (controlType2) {
      case "input_number":
      case "currency":
      case "percent":
        return "Decimal";
      case "datepicker":
      case "datetime":
      case "time":
        return "Datetime";
      case "switch":
      case "boolean":
        return "Bit";
      case "metadata":
        return "Bigint";
      default:
        return "Text";
    }
  }
  Validate(fields2, output2, isCreate) {
    const p = this.Primitives, title = p.SingleOrDefault(fields2, (field3) => nativeListObject(field3).FieldName === "Title") ?? argument39("Data Report backing fields must include Title.");
    const separateTitle = title.InternalName === "RequestTitle", ids = mapNativeListSequence(output2, (field3) => nativeListObject(field3).Id);
    function* combined() {
      yield* ids;
      if (separateTitle)
        yield "RequestTitle";
    }
    const expected2 = [...p.OrderOrdinal(combined())];
    if (!p.SequenceEqualOrdinal(expected2, p.OrderOrdinal(mapNativeListSequence(fields2, (field3) => nativeListObject(field3).InternalName))))
      argument39("Data Report output fields do not match the backing List fields.");
    if (!title.IsSystem || title.Type !== "input" || title.FieldType !== "Text")
      argument39("Data Report Title must be a system single-line text field.");
    if (isCreate && title.InternalName !== (this.TitleOutput(output2)?.Id ?? "RequestTitle"))
      argument39("Data Report Title must bind to the first single-line output, or remain separate when none exists.");
    const allocated = [{ FieldType: "Text", FieldIndex: 0, IsSystem: true, FieldName: "Title" }];
    for (const column2 of nativeListEnumerable(output2)) {
      const field3 = nativeListObject(singleNativeListSequence(fields2, (field4) => nativeListObject(field4).InternalName === nativeListObject(column2).Id)), fieldType2 = this.FieldType(nativeListObject(column2).ControlType);
      if (field3.Type !== nativeListObject(column2).ControlType || field3.FieldType !== fieldType2 || field3.DisplayName !== nativeListObject(column2).Name)
        argument39(`Data Report backing field '${nativeListObject(column2).Id ?? ""}' has a different name or type from its graph output.`);
      if (!isCreate || field3.FieldName === "Title")
        continue;
      const index3 = getNextNativeDataListFieldIndex(allocated, fieldType2), name = createNativeDataListFieldName(fieldType2, index3);
      if (field3.FieldName !== name || field3.FieldIndex !== index3 || field3.IsSystem)
        argument39(`Data Report backing field '${nativeListObject(column2).Id ?? ""}' must bind to '${name}' in graph output order.`);
      allocated.push({ FieldType: fieldType2, FieldIndex: index3, IsSystem: false, FieldName: name });
    }
  }
};

// dist/core/domains/report/native-data-report-delegation-json.js
var NativeDataReportDelegationContinuationState = class {
  ExpectedArtifactType;
  TargetKey;
  PlanRef;
  ResolvedSourceIds;
  constructor(ExpectedArtifactType, TargetKey, PlanRef, ResolvedSourceIds = null) {
    this.ExpectedArtifactType = ExpectedArtifactType;
    this.TargetKey = TargetKey;
    this.PlanRef = PlanRef;
    this.ResolvedSourceIds = ResolvedSourceIds;
  }
};
var nativeDataReportDelegationContinuationStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Delegation.DataReportAgentDelegationTool+ContinuationState", constructorParameters: true, members: [
  { name: "ExpectedArtifactType", type: { kind: "string" } },
  { name: "TargetKey", type: { kind: "string" } },
  { name: "PlanRef", type: nativePlanRefJsonType },
  { name: "ResolvedSourceIds", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: null }
] };
function readNativeDataReportDelegationContinuationState(json6) {
  const value3 = deserializeNativeJson(json6, nativeDataReportDelegationContinuationStateJsonType, "default");
  return value3 === null ? null : new NativeDataReportDelegationContinuationState(value3.ExpectedArtifactType, value3.TargetKey, value3.PlanRef, value3.ResolvedSourceIds);
}
var intent2 = { kind: "object", name: "DataReportAgentDelegationTool.Handler.Intent", members: [
  ...["operation", "reportId", "requirement"].map((name) => ({ name, type: { kind: "string" } }))
] };
function writeNativeDataReportDelegationIntent(value3) {
  return serializeNativeJson(value3, intent2, "context");
}

// dist/core/domains/report/native-data-report-draft.js
var NativeDataReportDraftMetadata = class {
  Name;
  Description;
  Schedules;
  ScheduleTimes;
  constructor(Name, Description, Schedules, ScheduleTimes) {
    this.Name = Name;
    this.Description = Description;
    this.Schedules = Schedules;
    this.ScheduleTimes = ScheduleTimes;
  }
};
var NativeDataReportGraphDraft = class {
  DraftId;
  Resource;
  Nodes;
  Operations;
  ResourceHash = "";
  BaselineResourceHash = null;
  Mutations = [];
  constructor(DraftId, Resource, Nodes, Operations) {
    this.DraftId = DraftId;
    this.Resource = Resource;
    this.Nodes = Nodes;
    this.Operations = Operations;
  }
};
var NativeDataReportDraftMutation = class {
  Kind;
  TargetKey;
  ChangedProperties;
  constructor(Kind, TargetKey, ChangedProperties) {
    this.Kind = Kind;
    this.TargetKey = TargetKey;
    this.ChangedProperties = ChangedProperties;
  }
};
var NativeDataReportDraftNode = class {
  NodeId;
  Stencil;
  Inputs;
  Fields;
  SourceFields;
  constructor(NodeId, Stencil, Inputs, Fields, SourceFields) {
    this.NodeId = NodeId;
    this.Stencil = Stencil;
    this.Inputs = Inputs;
    this.Fields = Fields;
    this.SourceFields = SourceFields;
  }
};
var NativeDataReportDraftField = class {
  Id;
  Name;
  Type;
  Rules;
  constructor(Id, Name, Type, Rules) {
    this.Id = Id;
    this.Name = Name;
    this.Type = Type;
    this.Rules = Rules;
  }
};
var NativeDataReportDraftOperation = class {
  NodeId;
  Kind;
  FieldId;
  ChildRunId;
  AppliedContentHash;
  RequirementHash;
  Mode;
  constructor(NodeId, Kind, FieldId = null, ChildRunId = null, AppliedContentHash = null, RequirementHash = null, Mode = "create") {
    this.NodeId = NodeId;
    this.Kind = Kind;
    this.FieldId = FieldId;
    this.ChildRunId = ChildRunId;
    this.AppliedContentHash = AppliedContentHash;
    this.RequirementHash = RequirementHash;
    this.Mode = Mode;
  }
  get TargetKey() {
    return this.FieldId === null ? this.NodeId : `${this.NodeId ?? ""}/${this.FieldId}`;
  }
};

// dist/core/domains/data-report/native-graph-support.js
var NativeDataReportOutputField = class {
  Id;
  Name;
  Type;
  Rules;
  Definition;
  constructor(Id, Name, Type, Rules, Definition = new NativeJsonElement()) {
    this.Id = Id;
    this.Name = Name;
    this.Type = Type;
    this.Rules = Rules;
    this.Definition = Definition;
  }
  Inherit(hashContext) {
    const field3 = new NativeJsonDomObject(void 0, void 0, hashContext);
    field3.set("id", NativeJsonDomValue.create(this.Id, nativeJsonDomTypes.string));
    field3.set("name", NativeJsonDomValue.create(this.Name, nativeJsonDomTypes.string));
    field3.set("type", NativeJsonDomValue.create(this.ControlType, nativeJsonDomTypes.string));
    for (const property7 of ["fieldName", "source", "src", "func", "value_as"]) {
      const value3 = nativeListObject(this.Definition).tryGetProperty(property7);
      if (value3 !== void 0)
        field3.set(property7, NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext));
    }
    return field3;
  }
  get ControlType() {
    if (this.Type === "number") {
      const percentage = nativeListObject(this.Rules).tryGetProperty("percentage");
      if (percentage?.valueKind === "True")
        return "percent";
      return "input_number";
    }
    return this.Type === "datetime" ? "datepicker" : this.Type === "boolean" ? "switch" : this.Type;
  }
};
var NativeDataReportPreparedGraph = class {
  Resource;
  Graph;
  constructor(Resource, Graph2) {
    this.Resource = Resource;
    this.Graph = Graph2;
  }
};
var NativeDataReportResolvedGraph = class {
  OutputFields;
  NodeFields;
  constructor(OutputFields, NodeFields) {
    this.OutputFields = OutputFields;
    this.NodeFields = NodeFields;
  }
};
function argument40(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var optional5 = (node3, keys) => {
  for (const key2 of keys)
    node3 = node3?.get(key2) ?? null;
  return node3;
};
var requiredNode = (node3, keys) => {
  for (const key2 of keys)
    node3 = nativeListObject(node3).get(key2);
  return node3;
};
var string43 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
var NativeDataReportGraphSupportCore = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  PrepareGraph(resource8, schemas, sourceConditionFields, throughNodeId = null) {
    const p = this.Primitives, d = p.Dictionary, root2 = nativeListObject(NativeJsonDomNode.parse(nativeListObject(resource8).getRawText(), void 0, {}, p.HashContext)).asObject(), shapes = nativeListObject(root2.get("childshapes")).asArray();
    const byId = d.ToOrdinal(mapNativeListSequence(shapes, (shape2) => p.SerializeToElement(shape2)), (shape2) => this.RequiredString(shape2, "id"), (shape2) => shape2);
    const indices = d.ToOrdinal(shapes, (shape2) => nativeListObject(requiredNode(shape2, ["id"])).getValue(nativeJsonDomTypes.string), (_shape, index3) => index3);
    const incoming = d.NewOrdinal();
    for (const flow of nativeListEnumerable(d.Values(byId)))
      if (this.Stencil(flow) === "SequenceFlow")
        this.Add(incoming, this.RequiredString(flow.getProperty("target"), "id"), this.RequiredString(flow.getProperty("source"), "id"));
    const visiting = /* @__PURE__ */ new Set(), resolved = d.NewOrdinal();
    const prepare = (id11) => {
      if (d.ContainsKey(resolved, id11))
        return;
      if (visiting.has(id11))
        argument40("Data Report graph must be acyclic.");
      visiting.add(id11);
      const found = d.TryGet(byId, id11);
      if (!found.Found)
        argument40(`Unknown upstream Data Report component '${id11 ?? ""}'.`);
      let node3 = found.Value;
      const index3 = d.Get(indices, id11);
      if (this.Stencil(node3) === "SequenceFlow") {
        schemas.ValidateComponent(node3, index3);
        visiting.delete(id11);
        return;
      }
      const sources2 = d.GetValueOrDefault(incoming, id11) ?? [];
      for (const source3 of sources2)
        prepare(source3);
      const mapFields = this.Stencil(node3) === "map" && sources2.length === 1 ? optional5(root2, ["childshapes", index3, "properties", "fields"]) : null;
      if (mapFields instanceof NativeJsonDomArray) {
        const upstream = d.ToOrdinal(nativeListObject(d.Get(resolved, sources2[0])), (field3) => nativeListObject(field3).Id, (field3) => field3);
        for (let fieldIndex = 0; fieldIndex < mapFields.count; fieldIndex++) {
          const selection = mapFields.getAt(fieldIndex);
          if (!(selection instanceof NativeJsonDomObject))
            continue;
          const type3 = selection.get("type");
          if (type3 instanceof NativeJsonDomValue) {
            const selectedType = type3.tryGetValue(nativeJsonDomTypes.string);
            if (selectedType.success && selectedType.value === "calculated")
              continue;
          }
          const fieldId = selection.get("id")?.getValue(nativeJsonDomTypes.string);
          const original = fieldId == null ? null : d.TryGet(upstream, fieldId);
          if (fieldId == null || !original?.Found)
            argument40(`Component '${id11 ?? ""}' (${this.Stencil(node3)}), /childshapes/${p.FormatCurrentCultureInt32(index3)}/properties/fields/${p.FormatCurrentCultureInt32(fieldIndex)}/id: inherited field '${fieldId ?? ""}' is not emitted by its upstream component.`);
          const inherited = nativeListObject(original.Value).Inherit(p.HashContext), name = selection.tryGetPropertyValue("name");
          if (name.found)
            inherited.set("name", name.value?.deepClone() ?? null);
          mapFields.setAt(fieldIndex, inherited);
        }
        node3 = p.SerializeToElement(shapes.getAt(index3));
        d.Set(byId, id11, node3);
      }
      const append2 = this.Stencil(node3) === "append" ? optional5(root2, ["childshapes", index3, "properties", "fields"]) : null;
      if (append2 instanceof NativeJsonDomArray) {
        const upstream = sources2.map((source3) => d.Get(resolved, source3));
        this.DeriveMappedFieldLineage(append2, sources2, upstream);
        const inherited = this.ResolveAppendFields(p.SerializeToElement(append2), sources2, upstream);
        for (let fieldIndex = 0; fieldIndex < append2.count; fieldIndex++)
          nativeListObject(append2.getAt(fieldIndex)).set("type", string43(nativeListObject(nativeListObject(inherited)[fieldIndex]).ControlType));
        node3 = p.SerializeToElement(shapes.getAt(index3));
        d.Set(byId, id11, node3);
      } else if (this.Stencil(node3) === "group" || this.Stencil(node3) === "distinct") {
        const upstream = sources2.map((source3) => d.Get(resolved, source3)), properties3 = nativeListObject(requiredNode(root2, ["childshapes", index3, "properties"])).asObject();
        if (this.Stencil(node3) === "group") {
          this.DeriveMappedFieldLineage(nativeListObject(properties3.get("groups")).asArray(), sources2, upstream);
          this.DeriveMappedFieldLineage(nativeListObject(properties3.get("metrics")).asArray(), sources2, upstream);
        } else
          this.DeriveMappedFieldLineage(nativeListObject(properties3.get("dimensions")).asArray(), sources2, upstream);
        node3 = p.SerializeToElement(shapes.getAt(index3));
        d.Set(byId, id11, node3);
      }
      schemas.ValidateComponent(node3, index3);
      this.ResolveNode(id11, byId, incoming, /* @__PURE__ */ new Set(), resolved, sourceConditionFields);
      visiting.delete(id11);
    };
    if (throughNodeId !== null) {
      prepare(throughNodeId);
      return new NativeDataReportPreparedGraph(p.SerializeToElement(root2), new NativeDataReportResolvedGraph(d.Get(resolved, throughNodeId), resolved));
    }
    for (const id11 of Array.from(nativeListEnumerable(d.Keys(byId))))
      prepare(id11);
    const normalized = p.SerializeToElement(root2);
    return new NativeDataReportPreparedGraph(normalized, this.ValidateAndResolveGraph(normalized, schemas, sourceConditionFields));
  }
  ValidateAndResolveGraph(resource8, schemas, sourceConditionFields) {
    const d = this.Primitives.Dictionary;
    schemas.ValidateResource(resource8);
    const shapes = Array.from(nativeListObject(resource8).getProperty("childshapes").enumerateArray());
    for (const shape2 of shapes)
      this.RequirePrefix(this.RequiredString(shape2, "id"), "s_", "Data Report shape");
    const byId = d.ToOrdinal(shapes, (shape2) => this.RequiredString(shape2, "id"), (shape2) => shape2), flows = shapes.filter((shape2) => this.Stencil(shape2) === "SequenceFlow"), nodes2 = shapes.filter((shape2) => this.Stencil(shape2) !== "SequenceFlow"), output2 = singleNativeListSequence(nodes2, (node3) => this.Stencil(node3) === "output");
    const incoming = d.NewOrdinal(), outgoing = d.NewOrdinal();
    for (const flow of flows) {
      const flowId = this.RequiredString(flow, "id"), source3 = this.RequiredString(flow.getProperty("source"), "id"), target6 = this.RequiredString(flow.getProperty("target"), "id");
      const sourceNode = d.TryGet(byId, source3);
      if (!sourceNode.Found || this.Stencil(sourceNode.Value) === "SequenceFlow")
        argument40(`Sequence Flow '${flowId}' source '${source3}' is not a node.`);
      const targetNode = d.TryGet(byId, target6);
      if (!targetNode.Found || this.Stencil(targetNode.Value) === "SequenceFlow")
        argument40(`Sequence Flow '${flowId}' target '${target6}' is not a node.`);
      if (this.Stencil(sourceNode.Value) === "input" && this.Stencil(targetNode.Value) === "output")
        argument40(`Data Source '${source3}' cannot connect directly to Data output '${target6}'; add a transform component between them.`);
      this.Add(incoming, target6, source3);
      this.Add(outgoing, source3, target6);
      this.EnsureFlowReference(sourceNode.Value, "outgoing", flowId);
      this.EnsureFlowReference(targetNode.Value, "incoming", flowId);
    }
    for (const node3 of nodes2) {
      const id11 = this.RequiredString(node3, "id"), expectedIncoming = node3.getProperty("incoming").getArrayLength(), expectedOutgoing = node3.getProperty("outgoing").getArrayLength();
      if ((d.GetValueOrDefault(incoming, id11)?.length ?? 0) !== expectedIncoming)
        argument40(`Node '${id11}' incoming references do not match Sequence Flows.`);
      if ((d.GetValueOrDefault(outgoing, id11)?.length ?? 0) !== expectedOutgoing)
        argument40(`Node '${id11}' outgoing references do not match Sequence Flows.`);
    }
    const visiting = /* @__PURE__ */ new Set(), resolved = d.NewOrdinal(), outputFields = this.ResolveNode(this.RequiredString(output2, "id"), byId, incoming, visiting, resolved, sourceConditionFields);
    if (nativeListObject(outputFields).length === 0)
      argument40("Data Report output must expose at least one field.");
    if (new Set(nativeListObject(outputFields).map((field3) => nativeListObject(field3).Id)).size !== outputFields.length)
      argument40("Data Report output field IDs must be unique.");
    const ancestors = this.CollectAncestors(this.RequiredString(output2, "id"), incoming), disconnected = Array.from(filterSequence(mapNativeListSequence(nodes2, (node3) => this.RequiredString(node3, "id")), (id11) => !ancestors.has(id11)));
    if (disconnected.length > 0)
      argument40("Every Data Report node must contribute to Data output. Disconnected: " + disconnected.join(", "));
    return new NativeDataReportResolvedGraph(outputFields, resolved);
  }
  ValidateSourceSuccessors(resource8) {
    const shapes = Array.from(nativeListObject(resource8).getProperty("childshapes").enumerateArray()), d = this.Primitives.Dictionary, byId = d.ToOrdinal(shapes, (shape2) => this.RequiredString(shape2, "id"), (shape2) => shape2);
    for (const flow of shapes)
      if (this.Stencil(flow) === "SequenceFlow") {
        const source3 = d.Get(byId, this.RequiredString(flow.getProperty("source"), "id"));
        if (this.Stencil(source3) !== "input")
          continue;
        const target6 = d.Get(byId, this.RequiredString(flow.getProperty("target"), "id")), type3 = this.Stencil(target6);
        if (type3 === "filter")
          argument40("Data Source cannot connect directly to Data Filter; put source-field predicates in Data Source conditions.");
        if (type3 === "map" && !anyNativeListSequence(target6.getProperty("properties").getProperty("fields").enumerateArray(), (field3) => {
          const fieldType2 = field3.tryGetProperty("type");
          return fieldType2?.valueKind === "String" && fieldType2.getString() === "calculated";
        }))
          argument40("Field Settings directly after Data Source must contain at least one calculated field; inherited-only selection is not allowed there.");
      }
  }
  ResolveNode(nodeId, byId, incoming, visiting, resolved, conditionFields2) {
    const d = this.Primitives.Dictionary, cached = d.TryGet(resolved, nodeId);
    if (cached.Found)
      return cached.Value;
    if (visiting.has(nodeId))
      argument40("Data Report graph must be acyclic.");
    visiting.add(nodeId);
    const node3 = d.Get(byId, nodeId), stencil3 = this.Stencil(node3), properties3 = node3.getProperty("properties"), sources2 = d.GetValueOrDefault(incoming, nodeId) ?? [];
    let fields2;
    switch (stencil3) {
      case "input":
        fields2 = this.ReadFields(properties3.getProperty("fields"));
        break;
      case "append":
        fields2 = this.RequireSources(stencil3, sources2, 2, 2147483647, () => this.ResolveAppend(properties3, sources2, byId, incoming, visiting, resolved, conditionFields2));
        break;
      case "group":
        fields2 = this.RequireSources(stencil3, sources2, 1, 1, () => this.ReadGroupFields(nodeId, properties3));
        break;
      case "map":
        fields2 = this.RequireSources(stencil3, sources2, 1, 1, () => this.ReadFields(properties3.getProperty("fields")));
        break;
      case "join":
        fields2 = this.RequireSources(stencil3, sources2, 2, 2, () => this.ResolveMerge(properties3, sources2, byId, incoming, visiting, resolved, conditionFields2));
        break;
      case "distinct":
        fields2 = this.RequireSources(stencil3, sources2, 1, 1, () => this.ResolveDistinct(properties3, this.ResolveNode(sources2[0], byId, incoming, visiting, resolved, conditionFields2)));
        break;
      case "filter":
      case "output":
        fields2 = this.RequireSources(stencil3, sources2, 1, 1, () => this.ResolveNode(sources2[0], byId, incoming, visiting, resolved, conditionFields2));
        break;
      default:
        argument40(`Unsupported Data Report stencil '${stencil3}'.`);
    }
    this.ValidateNodeSemantics(nodeId, stencil3, properties3, sources2, fields2, byId, incoming, visiting, resolved, conditionFields2);
    visiting.delete(nodeId);
    d.Set(resolved, nodeId, fields2);
    return fields2;
  }
  ValidateNodeSemantics(nodeId, stencil3, properties3, sources2, outputFields, byId, incoming, visiting, resolved, conditionFields2) {
    if (stencil3 === "input") {
      for (const field3 of properties3.getProperty("fields").enumerateArray()) {
        const id11 = this.RequiredString(field3, "id");
        if (this.RequiredString(field3, "source") !== `${nodeId ?? ""}#${id11}`)
          argument40(`Data Source field '${id11}' has invalid lineage.`);
      }
      const selected = conditionFields2 === null ? null : this.Primitives.Dictionary.GetValueOrDefault(conditionFields2, nodeId);
      const fieldNames = new Set(selected ?? Array.from(properties3.getProperty("fields").enumerateArray(), (field3) => this.RequiredString(field3, "fieldName")));
      this.ValidateConditionFields(properties3.getProperty("conditions"), fieldNames, "Data Source");
      return;
    }
    const upstream = sources2.map((source3) => this.ResolveNode(source3, byId, incoming, visiting, resolved, conditionFields2)), upstreamIds = /* @__PURE__ */ new Set();
    for (const fields2 of upstream)
      for (const field3 of nativeListEnumerable(fields2))
        upstreamIds.add(nativeListObject(field3).Id);
    if (stencil3 === "filter") {
      const conditions = properties3.getProperty("conditions");
      this.ValidateConditionFields(conditions, upstreamIds, "Data Filter");
      this.ValidateFormulaFields(conditions, upstreamIds);
      this.ValidateRuntimeFilters(conditions, properties3.getProperty("filters"));
    } else if (stencil3 === "map")
      for (const field3 of properties3.getProperty("fields").enumerateArray()) {
        const id11 = this.RequiredString(field3, "id"), type3 = this.RequiredString(field3, "type");
        if (type3 === "calculated") {
          if (this.RequiredString(field3, "source") !== `${nodeId ?? ""}#${id11}`)
            argument40(`Field Settings calculated field '${id11}' has invalid self lineage.`);
          this.ValidateFormulaFields(field3.getProperty("rules").getProperty("calculated"), upstreamIds);
        } else if (!upstreamIds.has(id11))
          argument40(`Field Settings inherited field '${id11}' is not emitted by its upstream component.`);
      }
    else if (stencil3 === "group") {
      const groups = properties3.getProperty("groups").enumerateArray(), metrics = properties3.getProperty("metrics").enumerateArray();
      for (const field3 of (function* () {
        yield* groups;
        yield* metrics;
      })()) {
        const id11 = this.RequiredString(field3, "id");
        if (upstreamIds.has(id11))
          argument40(`Group output field '${id11}' must use a new generated field ID.`);
        this.ValidateSourceMap(field3, sources2, upstream, true);
        const sourceFieldId = this.RequiredString(field3.getProperty("src"), sources2[0]);
        const sourceType = nativeListObject(singleNativeListSequence(nativeListObject(upstream[0]), (candidate2) => nativeListObject(candidate2).Id === sourceFieldId)).ControlType;
        if (this.RequiredString(field3, "type") !== sourceType)
          argument40(`Group output field '${id11}' type must match its upstream field type '${sourceType ?? ""}'.`);
      }
    } else if (stencil3 === "distinct")
      for (const field3 of properties3.getProperty("dimensions").enumerateArray()) {
        const id11 = this.RequiredString(field3, "id");
        if (!upstreamIds.has(id11))
          argument40(`Component '${stencil3}' field '${id11}' is not emitted by its upstream component.`);
        this.ValidateSourceMap(field3, sources2, upstream);
      }
    else if (stencil3 === "join")
      for (const relation of properties3.getProperty("relation").enumerateArray())
        for (let index3 = 0; index3 < Math.min(sources2.length, upstream.length); index3++) {
          const source3 = sources2[index3], value3 = relation.tryGetProperty(source3);
          if (value3?.valueKind !== "String" || allNativeListSequence(upstream[index3] ?? null, (field3) => nativeListObject(field3).Id !== value3.getString()))
            argument40(`Merge relation does not reference an output field of '${source3 ?? ""}'.`);
        }
    if (new Set(nativeListObject(outputFields).map((field3) => nativeListObject(field3).Id)).size !== outputFields.length)
      argument40(`Component '${nodeId ?? ""}' emits duplicate field IDs.`);
  }
  ValidateFormulaFields(value3, upstreamIds) {
    if (nativeListObject(value3).valueKind === "Array")
      for (const item3 of value3.enumerateArray())
        this.ValidateFormulaFields(item3, upstreamIds);
    else if (value3.valueKind === "Object") {
      const type3 = value3.tryGetProperty("type");
      if (type3?.valueKind === "String" && type3.getString() === "expr") {
        if (this.RequiredString(value3, "exprType") !== "list_field")
          argument40("Data Report formulas can reference only immediate-upstream list_field outputs.");
        const id11 = this.RequiredString(value3, "id");
        if (!nativeListObject(upstreamIds).has(id11))
          argument40(`Data Report formula field '${id11}' is not emitted by its upstream component.`);
      }
      for (const property7 of value3.enumerateObject())
        this.ValidateFormulaFields(property7.value, upstreamIds);
    }
  }
  ValidateSourceMap(field3, sources2, upstream, requireEverySource = false) {
    const src = field3.tryGetProperty("src");
    if (src?.valueKind !== "Object")
      argument40(`Field '${this.RequiredString(field3, "id")}' requires an upstream source map.`);
    for (let index3 = 0; index3 < Math.min(sources2.length, upstream.length); index3++) {
      const source3 = sources2[index3], mapped = src.tryGetProperty(source3);
      if (mapped === void 0) {
        if (requireEverySource)
          argument40(`Field '${this.RequiredString(field3, "id")}' is not mapped from '${source3 ?? ""}'.`);
        continue;
      }
      if (mapped.valueKind !== "String" || allNativeListSequence(upstream[index3] ?? null, (candidate2) => nativeListObject(candidate2).Id !== mapped.getString()))
        argument40(`Field '${this.RequiredString(field3, "id")}' maps an unknown output of '${source3 ?? ""}'.`);
    }
    if (anyNativeListSequence(src.enumerateObject(), (mapping2) => !sources2.includes(mapping2.name)))
      argument40(`Field '${this.RequiredString(field3, "id")}' maps a non-upstream component.`);
  }
  DeriveMappedFieldLineage(fields2, sources2, upstream) {
    for (const field3 of nativeListObject(fields2)) {
      if (!(field3 instanceof NativeJsonDomObject))
        continue;
      const sourceMap2 = field3.get("src");
      if (!(sourceMap2 instanceof NativeJsonDomObject))
        continue;
      const mapped = [];
      for (let index3 = 0; index3 < Math.min(sources2.length, upstream.length); index3++) {
        const value3 = sourceMap2.get(sources2[index3]);
        if (!(value3 instanceof NativeJsonDomValue))
          continue;
        const fieldId = value3.tryGetValue(nativeJsonDomTypes.string);
        if (!fieldId.success)
          continue;
        let candidate2 = null;
        for (const item3 of nativeListEnumerable(upstream[index3] ?? null))
          if (nativeListObject(item3).Id === fieldId.value) {
            candidate2 = item3;
            break;
          }
        if (candidate2 !== null)
          mapped.push(candidate2);
      }
      if (mapped.length === 0)
        continue;
      const sourceValue = field3.get("source"), requested = sourceValue instanceof NativeJsonDomValue ? sourceValue.tryGetValue(nativeJsonDomTypes.string) : null;
      let primary = null;
      for (const candidate2 of mapped) {
        const lineage2 = candidate2.Definition.tryGetProperty("source");
        if (lineage2?.valueKind === "String" && lineage2.getString() === (requested?.success ? requested.value : null)) {
          primary = candidate2;
          break;
        }
      }
      primary ??= nativeListObject(mapped[0]);
      const lineage = primary.Definition.tryGetProperty("source");
      if (lineage?.valueKind === "String")
        field3.set("source", string43(lineage.getString()));
    }
  }
  ValidateConditionFields(conditions, fields2, owner) {
    for (const condition of conditions.enumerateArray()) {
      const children3 = condition.tryGetProperty("conditions");
      if (children3?.valueKind === "Array" && children3.getArrayLength() > 0) {
        this.ValidateConditionFields(children3, fields2, owner);
        continue;
      }
      const left = this.RequiredString(condition, "left");
      if (!nativeListObject(fields2).has(left))
        argument40(`${owner} condition left '${left}' is not an available field.`);
    }
  }
  ValidateRuntimeFilters(conditions, filters) {
    const leaves2 = Array.from(filterSequence(conditions.enumerateArray(), (condition) => {
      const children3 = condition.tryGetProperty("conditions");
      return children3?.valueKind !== "Array" || children3.getArrayLength() === 0;
    }));
    if (leaves2.length !== conditions.getArrayLength())
      argument40("Grouped Data Filter conditions cannot be projected to runtime filters yet.");
    const runtime = Array.from(filters.enumerateArray());
    if (runtime.length !== leaves2.length)
      argument40("Data Filter conditions and runtime filters must have the same count.");
    for (let index3 = 0; index3 < Math.min(leaves2.length, runtime.length); index3++) {
      const condition = nativeListObject(leaves2[index3]), filter2 = nativeListObject(runtime[index3]);
      if (this.RequiredString(filter2, "WhereName") !== this.RequiredString(condition, "left") || this.Primitives.FormatInvariantInt32(this.Primitives.GetInt32(filter2.getProperty("Type"))) !== this.RequiredString(condition, "op") || this.RequiredString(filter2, "Pre") !== this.RequiredString(condition, "pre"))
        argument40("Data Filter runtime filters do not match their editable conditions.");
      const right = condition.tryGetProperty("right"), value3 = filter2.tryGetProperty("Value");
      if (right !== void 0 !== (value3 !== void 0) || right !== void 0 && !elementEquals(right, nativeListObject(value3)))
        argument40("Data Filter runtime filter Value does not match condition.right.");
    }
  }
  ResolveMerge(properties3, sources2, byId, incoming, visiting, resolved, conditionFields2) {
    const dataSort = properties3.tryGetProperty("dataSort"), order = dataSort !== void 0 ? Array.from(dataSort.enumerateArray(), (item3) => item3.getString()) : Array.from(sources2);
    if (order.length !== 2 || new Set(order).size !== 2 || anyNativeListSequence(order, (id11) => !sources2.includes(id11)))
      argument40("Merge dataSort must contain its two incoming node IDs exactly once.");
    const left = this.ResolveNode(order[0], byId, incoming, visiting, resolved, conditionFields2), right = this.ResolveNode(order[1], byId, incoming, visiting, resolved, conditionFields2), mergedRightIds = /* @__PURE__ */ new Set(), join = this.RequiredString(properties3, "join");
    for (const relation of properties3.getProperty("relation").enumerateArray()) {
      const field3 = relation.tryGetProperty(order[1]);
      if (field3 !== void 0)
        mergedRightIds.add(field3.getString());
    }
    return resolveNativeDataReportMergeOutput(left, right, join, properties3.getProperty("mergeFields").getBoolean(), mergedRightIds, (field3) => nativeListObject(field3).Id, (field3) => nativeListObject(field3).Name, (field3, name) => new NativeDataReportOutputField(nativeListObject(field3).Id, name, field3.Type, field3.Rules, field3.Definition), this.Primitives.Merge);
  }
  ResolveDistinct(properties3, upstream) {
    const d = this.Primitives.Dictionary, byId = d.ToOrdinal(upstream, (field3) => nativeListObject(field3).Id, (field3) => field3), keys = Array.from(properties3.getProperty("dimensions").enumerateArray(), (field3) => this.RequiredString(field3, "id"));
    for (const key2 of keys)
      if (!d.ContainsKey(byId, key2))
        argument40(`Remove Duplicate dimension '${key2}' is not emitted by its upstream component.`);
    return Array.from(this.Primitives.Merge.DistinctByOrdinal(concatNativeListSequence(mapNativeListSequence(keys, (key2) => d.Get(byId, key2)), upstream), (field3) => nativeListObject(field3).Id));
  }
  ResolveAppend(properties3, sources2, byId, incoming, visiting, resolved, conditionFields2) {
    const upstream = sources2.map((source3) => this.ResolveNode(source3, byId, incoming, visiting, resolved, conditionFields2));
    return this.ResolveAppendFields(properties3.getProperty("fields"), sources2, upstream);
  }
  ResolveAppendFields(fields2, sources2, upstream) {
    return Array.from(fields2.enumerateArray(), (field3) => {
      this.ValidateSourceMap(field3, sources2, upstream, true);
      const sourceMap2 = field3.getProperty("src");
      const mapped = sources2.map((source3, index3) => {
        const id11 = this.RequiredString(sourceMap2, source3);
        return nativeListObject(singleNativeListSequence(nativeListObject(upstream[index3]), (candidate2) => nativeListObject(candidate2).Id === id11));
      });
      const controlType2 = nativeListObject(mapped[0]).ControlType, mismatch = mapped.findIndex((candidate2) => candidate2.ControlType !== controlType2);
      if (mismatch >= 0)
        argument40(`Append field '${this.RequiredString(field3, "id")}' maps incompatible upstream types: '${sources2[0] ?? ""}#${nativeListObject(mapped[0]).Id ?? ""}' is '${controlType2 ?? ""}', '${sources2[mismatch] ?? ""}#${nativeListObject(mapped[mismatch]).Id ?? ""}' is '${nativeListObject(mapped[mismatch]).ControlType ?? ""}'. Normalize the inputs with Field Settings before appending.`);
      const lineage = this.RequiredString(field3, "source");
      let primary = null;
      for (const candidate2 of mapped) {
        const source3 = candidate2.Definition.tryGetProperty("source");
        if (source3?.valueKind === "String" && source3.getString() === lineage) {
          primary = candidate2;
          break;
        }
      }
      primary ??= nativeListObject(mapped[0]);
      return new NativeDataReportOutputField(this.RequiredString(field3, "id"), this.RequiredString(field3, "name"), primary.Type, primary.Rules, field3.clone());
    });
  }
  ReadFields(fields2) {
    return Array.from(fields2.enumerateArray(), (field3) => {
      const id11 = this.RequiredString(field3, "id");
      this.RequirePrefix(id11, "f_", "Data Report field");
      let type3 = this.RequiredString(field3, "type"), rules3 = this.EmptyObject();
      if (type3 === "calculated") {
        const calculatedRules = field3.getProperty("rules"), result3 = calculatedRules.getProperty("calculated_result");
        type3 = this.RequiredString(result3, "type");
        const attrs = result3.tryGetProperty("attrs");
        rules3 = attrs !== void 0 ? attrs.clone() : this.EmptyObject();
      }
      return new NativeDataReportOutputField(id11, this.RequiredString(field3, "name"), type3, rules3, field3.clone());
    });
  }
  ReadGroupFields(nodeId, properties3) {
    const groups = this.ReadFields(properties3.getProperty("groups")), metrics = Array.from(properties3.getProperty("metrics").enumerateArray(), (field3) => {
      const id11 = this.RequiredString(field3, "id");
      this.RequirePrefix(id11, "f_", "Data Report field");
      const inherited = nativeListObject(NativeJsonDomNode.parse(field3.getRawText(), void 0, {}, this.Primitives.HashContext)).asObject();
      inherited.set("source", string43(`${nodeId ?? ""}#${id11}`));
      return new NativeDataReportOutputField(id11, this.RequiredString(field3, "name"), "input_number", this.EmptyObject(), this.Primitives.SerializeToElement(inherited));
    });
    return [...nativeListEnumerable(groups), ...metrics];
  }
  RequirePrefix(value3, prefix4, kind3) {
    if (!nativeListObject(value3).startsWith(prefix4) || value3.length === prefix4.length)
      argument40(`${kind3} ID '${value3}' must begin with '${prefix4}'.`);
  }
  RequireSources(stencil3, sources2, minimum, maximum2, resolve3) {
    if (nativeListObject(sources2).length < minimum || sources2.length > maximum2)
      argument40(`Component '${stencil3}' has invalid incoming source count.`);
    return resolve3();
  }
  CollectAncestors(outputId, incoming) {
    const result3 = /* @__PURE__ */ new Set(), pending = [outputId];
    while (pending.length > 0) {
      const id11 = pending.pop();
      if (result3.has(id11))
        continue;
      result3.add(id11);
      for (const source3 of this.Primitives.Dictionary.GetValueOrDefault(incoming, id11) ?? [])
        pending.push(source3);
    }
    return result3;
  }
  EnsureFlowReference(node3, property7, flowId) {
    if (!anyNativeListSequence(node3.getProperty(property7).enumerateArray(), (item3) => this.RequiredString(item3, "id") === flowId))
      argument40(`Node '${this.RequiredString(node3, "id")}' does not reference Sequence Flow '${flowId}' in ${property7}.`);
  }
  Add(map, key2, value3) {
    const d = this.Primitives.Dictionary, found = d.TryGet(map, key2);
    let values3 = found.Value;
    if (!found.Found) {
      values3 = [];
      d.Set(map, key2, values3);
    }
    nativeListObject(values3).push(value3);
  }
  Stencil(shape2) {
    return this.RequiredString(nativeListObject(shape2).getProperty("stencil"), "id");
  }
  RequiredString(value3, property7) {
    const item3 = nativeListObject(value3).tryGetProperty(property7);
    if (item3?.valueKind === "String" && !isBuilderWhitespace(item3.getString()))
      return item3.getString();
    return argument40(`Required string '${property7 ?? ""}' is missing.`);
  }
  EmptyObject() {
    return this.Primitives.SerializeAnonymousEmptyObjectToElement();
  }
};
var nativeDataReportOutputFieldJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportOutputField",
  constructorParameters: true,
  members: [{ name: "Id", type: { kind: "string" } }, { name: "Name", type: { kind: "string" } }, { name: "Type", type: { kind: "string" } }, { name: "Rules", type: { kind: "json-element" } }]
};
var nativeDataReportResolvedGraphJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportGraphSupport+ResolvedGraph",
  constructorParameters: true,
  members: [{ name: "OutputFields", type: { kind: "array", element: nativeDataReportOutputFieldJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } }, { name: "NodeFields", type: { kind: "dictionary", value: { kind: "array", element: nativeDataReportOutputFieldJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, comparer: "ordinal", collection: "System.Collections.Generic.IReadOnlyDictionary`2" } }]
};
var nativeDataReportPreparedGraphJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportGraphSupport+PreparedGraph",
  constructorParameters: true,
  members: [{ name: "Resource", type: { kind: "json-element" } }, { name: "Graph", type: nativeDataReportResolvedGraphJsonType }]
};
export { normalizeNativeWorkflowVariablesForValidation, readNativeWorkflowNodeStencil, readNativeWorkflowTaskOutcomeCondition, resolveNativeWorkflowSchemaPathValues, nativeWorkflowNodeLeft, nativeWorkflowNodeTop, nativeWorkflowNodeRight, nativeWorkflowNodeBottom, nativeWorkflowNodeWidth, nativeWorkflowNodeHeight, nativeWorkflowNodeCenterX, nativeWorkflowNodeCenterY, nativeWorkflowDefaultNodeWidth, nativeWorkflowDefaultNodeHeight, requireNativeSublistObject, removeNativeWorkflowGraphReference, addNativeWorkflowGraphReference, createNativeWorkflowGraphReference, createNativeWorkflowBuildGuideSchema, getRequiredNativeWorkflowDefinition, getNativeWorkflowDefinitionBody, findNativeWorkflowFormsByName, nativeWorkflowFormNameConflict, isNativeWorkflowFormActionReferenced, removeNativeWorkflowRequestSubmitAction, copyNativeWorkflowFormWithNewId, findNativeWorkflowFormStringValue, findNativeWorkflowFormReferences, normalizeNativeWorkflowVariableCategory, buildNativeWorkflowVariableUpsertInputSchema, serializeNativeWorkflowVariables, findNativeWorkflowVariableById, getNativeWorkflowVariableValidationIssues, buildNativeWorkflowVariableReferenceValues, findNativeWorkflowVariableStringValue, findNativeWorkflowVariableReferences, validateNativeWorkflowFormListFieldBindings, validateNativeWorkflowFormFilterBindings, nativeWorkflowPlanCompletionInputHashJsonType, resolveNativeWorkflowConcreteSchemaPathValues, findNativeWorkflowEmptyFormulaPaths, getNativeWorkflowFormulaShapeErrors, relaxNativeWorkflowDraftCompleteness, relaxNativeWorkflowFormulaArrays, removeNativeWorkflowCustomSchemaKeywords, removeNativeWorkflowBuildGuideNoise, nativeWorkflowGatewayWidth, nativeWorkflowGatewayHeight, nativeWorkflowMaximumDelayDays, nativeWorkflowSupportedStencilTypes, normalizeNativeWorkflowNodeFormType, normalizeNativeWorkflowNodeAzureOpenAI, getNativeWorkflowNodeAzureOpenAIModeErrors, normalizeNativeWorkflowNodeHttpRequest, validateNativeWorkflowElementAlias, createNativeWorkflowGraphElementReference, requireNativeWorkflowNodeOnlyReference, ensureNativeWorkflowUniqueFlowEndpoints, compactNativeWorkflowElement, hasNativeWorkflowGraphReference, removeNativeWorkflowGraphElement, removeNativeWorkflowGraphConnection, getNativeWorkflowNodeExpressionPaths, getNativeWorkflowRequiredPropertyErrors, validateNativeWorkflowRequiredProperties, validateNativeWorkflowDataFilterOperands, validateNativeWorkflowDataFilterNodes, isNativeWorkflowDirectContentListLiteralFormula, isNativeWorkflowDirectWatermarkLiteralFormula, validateNativeWorkflowContentListUpdateOperators, nativeWorkflowTaskAssignmentRequiresDelegation, isNativeWorkflowDynamicPositionTitleStem, validateNativeWorkflowNodeProperties, validateNativeWorkflowNodePropertySchemas, validateNativeWorkflowDelaySpecificTarget, getNativeWorkflowDelayLimitRejection, isNativeWorkflowTaskAssignmentPrefix, nativeWorkflowTaskAssignmentObjectRequiresDelegation, normalizeNativeWorkflowTaskAssignmentTitles, normalizeNativeWorkflowExpressionPlaceholders, normalizeNativeWorkflowSequenceExpressionPlaceholders, bindNativeWorkflowDeterministicFormReference, getNativeWorkflowTaskFormReferenceErrors, validateNativeWorkflowTaskFormReference, materializeNativeWorkflowGuidFields, materializeNativeWorkflowGuidFieldsAtPath, materializeNativeWorkflowGuidFieldsForUpdate, tryGetNativeWorkflowGraphVariables, validateNativeWorkflowLoopListVariableReference, validateNativeWorkflowExplicitLoopIterationSource, extractNativeWorkflowApprovedResourceIds, validateNativeWorkflowApprovedResourceId, validateNativeWorkflowGenerateDocumentResources, validateNativeWorkflowSequenceDirectReferences, enumerateNativeWorkflowSequenceFlows, requiredNativeWorkflowGraphString, normalizeNativeWorkflowComparisonAlias, normalizeNativeWorkflowConditionOperator, inferNativeWorkflowConditionGroup, validateNativeWorkflowSequenceDirectReference, normalizeNativeWorkflowSequenceFlowConditions, applyNativeWorkflowSequenceConditionOperations, isNativeWorkflowTaskOutcomeReference, readNativeWorkflowTaskOutcomeSourceId, isNativeWorkflowDeterministicTaskOutcomeExpression, ensureNativeWorkflowRequiredTaskOutcomeCondition, nativeWorkflowTaskOutcomeConditionKey, removeNativeWorkflowDeterministicTaskOutcomeConditions, findNativeWorkflowDirectTaskOutcomeRoutingErrors, synchronizeNativeWorkflowTaskOutcomeConditions, NativeFormReportDelegationContinuationState, nativeFormReportDelegationContinuationStateJsonType, readNativeFormReportDelegationContinuationState, writeNativeFormReportDelegationIntent, nativeWorkflowNodePropertyRequirementsJsonType, nativeWorkflowNodePropertyStateJsonType, nativeWorkflowNodePropertyTrustedInputsJsonType, readNativeWorkflowPropertyNodeId, readNativeWorkflowPropertyNodeName, resolveNativeWorkflowNodePropertyRequest, nativeWorkflowNodeSampleIndexEntryJsonType, parseNativeWorkflowNodeSampleIndex, normalizeNativeWorkflowNodeSampleValues, isNativeWorkflowNodeSampleTypeSafe, NativeDataReportBackingFieldSupport, NativeDataReportDelegationContinuationState, nativeDataReportDelegationContinuationStateJsonType, readNativeDataReportDelegationContinuationState, writeNativeDataReportDelegationIntent, NativeDataReportDraftMetadata, NativeDataReportGraphDraft, NativeDataReportDraftMutation, NativeDataReportDraftNode, NativeDataReportDraftField, NativeDataReportDraftOperation, NativeDataReportOutputField, NativeDataReportPreparedGraph, NativeDataReportResolvedGraph, NativeDataReportGraphSupportCore, nativeDataReportOutputFieldJsonType, nativeDataReportResolvedGraphJsonType, nativeDataReportPreparedGraphJsonType };
