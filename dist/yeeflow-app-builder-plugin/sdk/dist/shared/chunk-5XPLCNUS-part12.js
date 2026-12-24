import "./chunk-5XPLCNUS-part11.js";
import { exact, assertJson, requireValue, requireFixedResource, deepFreeze, NativeJsonValueError, NativeJsonElement, canonicalJson, parseNativeJson, materializeProviderJson, NativeDirectFormulaBuildError, text, object, NativeChildRuntimeError, isBuilderWhitespace, trimBuilderWhitespace, int64, ordinalIgnoreCaseKey, serializeProviderJsonNode, NativeJsonParseError } from "./chunk-5XPLCNUS-part0.js";
import { WORKFLOW_VARIABLE_SCHEMA, validateWorkflowVariableRegistryIdentities } from "./chunk-5XPLCNUS-part5.js";
import { compileNativeJsonSchema } from "./chunk-5XPLCNUS-part3.js";
import { getNativeSchemaLeafIssues } from "./chunk-5XPLCNUS-part2.js";
import { FormMutationError, hasNativeFormText, trimNativeFormText, deserializeNativeJson, requireFormMutation, canonicalFormControlType, prepareLegacyFormControlForEdit, formPointerSet, formPointerGet, formPointerSetNode, validateCompactControlSubtree, normalizeWorkflowAgentInputs, NativeJsonDictionary, serializeNativeJson, NativeJsonSerializerError } from "./chunk-5XPLCNUS-part6.js";
import { nativeFormObject, nativeFormArrayProperty, isNativeFormNull, nativeFormNodeGetString, cloneNativeFormNode, nativeFormParse, nativeFormLiteral, nativeFormArray, nativeFormDomNode, nativeFormObjectProperty, nativeFormTryString, nativeFormDomView, nativeFormImportDom, serializeNativeFormDefinition, readFormPropertyResource, prepareFormControlReplacement, validateFormControlReplacement, resolveDataListFormField, dataListWorkflowFieldControl, NativeJsonDomArray, nativeJsonDomTypes, NativeJsonDomValue, validateWorkflowFormDefinition, WorkflowFormValidationError, WorkflowGraphValidationError, withSequentialApprovalLayoutIfMissing, validateWorkflowForms, validateFinalizedApprovalDefinitionStages, createWorkflowDefinitionValidationContext } from "./chunk-5XPLCNUS-part7.js";
import { formIdAllocator, regenerateFormSampleIds } from "./chunk-5XPLCNUS-part10.js";
import { nativeListObject, copyWorkflowForm } from "./chunk-5XPLCNUS-part11.js";
import { AkAgentInitializationError, cloneNativeJsonNode, writeNativeJsonNode, nativeNodeObject, nativeJsonNodeToString, nativeJsonNodeDeepEquals } from "./chunk-5XPLCNUS-part4.js";


// dist/core/domains/workflow/initialization.js
function initializeWorkflowDefinition(input2, resources3) {
  exact(input2, ["workflow", "variables"], [], "input");
  const { workflow: workflow4, variables: variables6 } = input2;
  exact(workflow4, ["key", "name", "description", "workflowType"], [], "workflow");
  assertJson(variables6);
  const length2 = (value3) => typeof value3 === "string" ? [...value3].length : -1;
  requireValue(typeof workflow4.key === "string" && /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(workflow4.key), "workflow_initialization_invalid", "workflow.key");
  requireValue(length2(workflow4.name) >= 1 && length2(workflow4.name) <= 200, "workflow_initialization_invalid", "workflow.name");
  requireValue(length2(workflow4.description) >= 0 && length2(workflow4.description) <= 2e3, "workflow_initialization_invalid", "workflow.description");
  requireValue([1, 2, 3].includes(workflow4.workflowType), "workflow_initialization_invalid", "workflow.workflowType");
  const schema4 = requireFixedResource(resources3, WORKFLOW_VARIABLE_SCHEMA, "Schema");
  const validation5 = compileNativeJsonSchema(JSON.parse(schema4.content)).evaluateHierarchy(variables6);
  requireValue(validation5.valid, "workflow_initialization_invalid", [...new Set(getNativeSchemaLeafIssues(validation5))].slice(0, 20).join("; "));
  validateWorkflowVariableRegistryIdentities(variables6);
  return deepFreeze({
    key: workflow4.key,
    Name: workflow4.name,
    Description: workflow4.description,
    definitionJson: { variables: structuredClone(variables6), pageurls: [], childshapes: [], workflowType: workflow4.workflowType, graphver: 2 }
  });
}

// dist/core/domains/form/node-values.js
function nativeFormNodeString(value3) {
  if (value3 == null)
    return null;
  if (typeof value3 === "string")
    return value3;
  if (typeof value3 === "object")
    throw new FormMutationError("The node must be of type 'JsonValue'.");
  const kind3 = typeof value3 === "number" ? "Number" : value3 ? "True" : "False";
  throw new FormMutationError(`An element of type '${kind3}' cannot be converted to a 'System.String'.`);
}

// dist/core/domains/form/control-state.js
var FormControlInitializationDataError = class extends Error {
  exceptionType = "InvalidDataException";
  nativeMessage = this.message;
};
function requireNative(condition, type3, message2) {
  if (!condition)
    throw new NativeJsonValueError(type3, message2);
}
function requireData(condition, message2) {
  if (!condition)
    throw new FormControlInitializationDataError(message2);
}
function object15(node3) {
  const value3 = nativeFormObject(node3);
  requireNative(value3, "InvalidOperationException", "The node must be of type 'JsonObject'.");
  return value3;
}
function defaultSample(type3, resources3, context3) {
  requireNative(hasNativeFormText(type3) && !/[\\/]/.test(type3) && type3 !== "." && type3 !== "..", "ArgumentException", `'${type3 ?? ""}' is not a valid control type.`);
  if (type3 === "toggle-panel") {
    const toggle = defaultSample("toggle", resources3, context3), children3 = nativeFormArrayProperty(toggle, "children");
    requireNative(children3 || isNativeFormNull(toggle.get("children")), "InvalidOperationException", "The node must be of type 'JsonArray'.");
    for (const child2 of children3 ?? []) {
      const panel = nativeFormObject(child2);
      if (panel && nativeFormNodeGetString(panel.get("type")) === type3)
        return object15(cloneNativeFormNode(panel));
    }
    requireData(false, "Toggle default sample must contain a toggle-panel template.");
  }
  const path = `samples/control/${type3}/default.json`;
  requireNative(resources3.some((resource8) => resource8.relativePath === path), "InvalidOperationException", `Required control resource '${path}' was not found.`);
  const json6 = requireFixedResource(resources3, path, "Sample").content;
  const raw3 = context3 === void 0 ? new NativeJsonElement(json6) : nativeFormParse(json6, context3);
  requireData(!isNativeFormNull(raw3), `Default sample '${path}' must be a JSON object.`);
  const sample2 = object15(raw3);
  requireData(nativeFormNodeGetString(sample2.get("type")) === type3, `Default sample '${path}' does not match control type '${type3}'.`);
  return sample2;
}
function regenerate(node3, nextId) {
  const value3 = nativeFormObject(node3);
  if (value3) {
    if (value3.has("id") && !value3.has("exprType"))
      value3.set("id", nativeFormLiteral(nextId()));
    for (const [key2, child2] of [...value3]) {
      const regenerated = regenerate(child2, nextId);
      if (regenerated !== child2)
        value3.set(key2, regenerated);
    }
    return value3;
  }
  const children3 = nativeFormArray(node3);
  if (!children3)
    return node3;
  if (!nativeFormDomNode(children3))
    return children3.map((child2) => regenerate(child2, nextId));
  for (const child2 of children3)
    regenerate(child2, nextId);
  return children3;
}
function contextDefaults(control, runContext) {
  if (nativeFormNodeGetString(control.get("type")) !== "currency")
    return;
  const attrs = nativeFormObjectProperty(control, "attrs");
  if (!attrs)
    return;
  if (hasNativeFormText(nativeFormTryString(attrs.get("currencyCode"))))
    return;
  const currency = runContext.get("currency");
  if (currency?.valueKind === "String" && hasNativeFormText(currency.getString()))
    attrs.set("currencyCode", nativeFormLiteral(trimNativeFormText(currency.getString())));
}
function initializeNativeFormControl(controlType2, resources3, ids, runContext = /* @__PURE__ */ new Map(), replacementControlId) {
  return initializeNativeFormControlWithIdAllocator(controlType2, resources3, formIdAllocator(ids), runContext, replacementControlId);
}
function initializeNativeFormControlWithDomContext(controlType2, resources3, ids, context3, runContext = /* @__PURE__ */ new Map(), replacementControlId) {
  return initializeNativeFormControlWithIdAllocatorAndDomContext(controlType2, resources3, formIdAllocator(ids), context3, runContext, replacementControlId);
}
function initializeNativeFormControlWithIdAllocatorAndDomContext(controlType2, resources3, nextId, context3, runContext = /* @__PURE__ */ new Map(), replacementControlId) {
  if (context3 === void 0)
    throw new TypeError("The host NativeJsonDomHashContext is required.");
  return initializeControl(controlType2, resources3, nextId, runContext, replacementControlId, context3);
}
function initializeNativeFormControlWithIdAllocator(controlType2, resources3, nextId, runContext = /* @__PURE__ */ new Map(), replacementControlId) {
  return initializeControl(controlType2, resources3, nextId, runContext, replacementControlId);
}
function initializeControl(controlType2, resources3, nextId, runContext, replacementControlId, context3) {
  const literal4 = nativeFormLiteral;
  const fields2 = (items) => {
    const value3 = new Map(items);
    return context3 === void 0 ? value3 : object15(nativeFormDomView(nativeFormImportDom(value3, context3)));
  };
  let control;
  if (replacementControlId == null && controlType2 === "table-v2") {
    control = fields2([["id", literal4(nextId())], ["type", literal4(controlType2)], ["label", literal4("Table")], ["attrs", fields2([])], ["children", []]]);
  } else if (replacementControlId == null && controlType2 === "kanban") {
    const region = (type3) => fields2([["id", literal4(nextId())], ["type", literal4(type3)], ["attrs", fields2([])], ["children", []]]);
    control = fields2([
      ["id", literal4(nextId())],
      ["type", literal4(controlType2)],
      ["label", literal4("Kanban")],
      ["attrs", fields2([["data", fields2([])], ["actions", []]])],
      ["children", [region("kanban-body"), region("kanban-footer")]]
    ]);
  } else if (replacementControlId == null && controlType2 === "gantt") {
    control = fields2([
      ["id", literal4(nextId())],
      ["type", literal4(controlType2)],
      ["label", literal4("Gantt")],
      ["attrs", fields2([["data", fields2([["gantt", fields2([["fields", fields2([])], ["atts", fields2([])]])]])]])]
    ]);
  } else {
    control = object15(regenerate(defaultSample(controlType2, resources3, context3), nextId));
    if (nativeFormNodeGetString(control.get("binding"))?.startsWith("__filter_"))
      control.set("binding", literal4(""));
    contextDefaults(control, runContext);
    if (replacementControlId != null) {
      control.set("id", literal4(replacementControlId));
      const extension3 = nativeFormObjectProperty(control, "exts");
      if (extension3)
        extension3.set("i", literal4(replacementControlId));
    }
  }
  if (controlType2 === "list") {
    const attrs = nativeFormObjectProperty(control, "attrs") ?? fields2([]);
    attrs.set("list-fields", []);
    attrs.set("list-variables", []);
    attrs.set("actions", []);
    control.set("attrs", attrs);
    control.set("binding", literal4(""));
    control.set("children", []);
  }
  return new NativeJsonElement(serializeNativeFormDefinition(control), { maxDepth: 224 });
}
function initializeFormControl(controlType2, resources3, ids, runContext = {}, replacementControlId) {
  return initializeFormControlWithIdAllocator(controlType2, resources3, formIdAllocator(ids), runContext, replacementControlId);
}
function initializeFormControlWithIdAllocator(controlType2, resources3, nextId, runContext = {}, replacementControlId) {
  const context3 = new Map(Object.entries(runContext).map(([key2, value3]) => [key2, new NativeJsonElement(JSON.stringify(value3))]));
  const initialized = initializeNativeFormControlWithIdAllocator(controlType2, resources3, nextId, context3, replacementControlId);
  return readFormPropertyResource(initialized.getRawText()).value;
}

// dist/core/domains/form/bindings.js
var record27 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
function declaredIds(definition2, group4) {
  const values3 = definition2[group4];
  return Array.isArray(values3) ? values3.filter(record27).map((value3) => nativeFormNodeString(value3.id)).filter(hasNativeFormText) : [];
}
function normalizeFormBindings(definition2, context3 = {}) {
  if (definition2.children == null)
    return;
  const filters = /* @__PURE__ */ new Set([...declaredIds(definition2, "filterVars"), ...context3.filterVariableIds ?? [], ...context3.workflowVariables?.filter.map((variable5) => variable5.id) ?? []]), temporary = /* @__PURE__ */ new Set([...declaredIds(definition2, "tempVars"), ...context3.temporaryVariableIds ?? [], ...context3.workflowVariables?.tempVars.map((variable5) => variable5.id) ?? []]);
  const visit3 = (value3) => {
    if (Array.isArray(value3))
      value3.forEach(visit3);
    else if (record27(value3)) {
      if (typeof value3.binding === "string" && !value3.binding.startsWith("__filter_") && !value3.binding.startsWith("__temp_")) {
        if (filters.has(value3.binding))
          value3.binding = "__filter_" + value3.binding;
        else if (temporary.has(value3.binding))
          value3.binding = "__temp_" + value3.binding;
      }
      Object.values(value3).forEach(visit3);
    }
  };
  visit3(definition2.children);
}

// dist/core/domains/form/native-control-context-json.js
var ns2 = "Akmii.AIBuilder.Engine.Context.";
var string8 = { kind: "string" };
var nativeWorkflowIdentityContextJsonType = {
  kind: "object",
  name: ns2 + "WorkflowIdentityContext",
  constructorParameters: true,
  members: ["Id", "Name", "Type"].map((name) => ({ name, type: string8 }))
};
var nativeWorkflowControlSchemaContextJsonType = {
  kind: "object",
  name: ns2 + "WorkflowControlSchemaContext",
  constructorParameters: true,
  members: [{ name: "ControlType", type: string8 }, { name: "ControlSchema", type: { kind: "json-element" } }]
};
var nativeControlStyleParentFrameKind = "workflow.control.style-parent";
var nativeControlStyleParentContextJsonType = {
  kind: "object",
  name: ns2 + "WorkflowControlStyleParentContext",
  constructorParameters: true,
  members: [{ name: "ParentType", type: string8 }]
};
var nativeControlFormulaArtifactJsonType = {
  kind: "object",
  name: ns2 + "WorkflowControlFormulaArtifact",
  constructorParameters: true,
  members: [{ name: "ContentHash", type: string8 }, { name: "Expression", type: { kind: "json-element" } }]
};
var nativeControlExpressionArtifactJsonType = {
  kind: "object",
  name: ns2 + "WorkflowControlExpressionArtifact",
  constructorParameters: true,
  members: [{ name: "ContentHash", type: string8 }, { name: "Html", type: string8 }]
};
function readNativeWorkflowControlSchemaContext(json6) {
  return deserializeNativeJson(json6, nativeWorkflowControlSchemaContextJsonType, "context");
}

// dist/core/domains/form/control-query.js
var record28 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
function requiredString2(control, property7) {
  const value3 = control[property7];
  requireFormMutation(hasNativeFormText(value3), `Form object must contain a non-empty ${property7}.`);
  return value3;
}
function children2(control) {
  if (!Array.isArray(control.children))
    return [];
  return control.children.map((child2) => {
    requireFormMutation(record28(child2), `Control '${requiredString2(control, "id")}' contains a non-object child.`);
    return child2;
  });
}
function projectFormControlSummary(control, recursive = false) {
  const summary = {
    id: requiredString2(control, "id"),
    type: requiredString2(control, "type"),
    label: structuredClone(control.label ?? null),
    nv_label: structuredClone(control.nv_label ?? null),
    binding: structuredClone(control.binding ?? null)
  };
  if (recursive && Array.isArray(control.children))
    summary.children = children2(control).map((child2) => projectFormControlSummary(child2, true));
  return summary;
}
function projectFormControlDetails(control, recursiveChildren = false) {
  const details = structuredClone(control);
  details.children = children2(control).map((child2) => projectFormControlSummary(child2, recursiveChildren));
  return details;
}
function projectControl(control) {
  return {
    id: requiredString2(control, "id"),
    type: requiredString2(control, "type"),
    label: structuredClone(control.label ?? null),
    nv_label: structuredClone(control.nv_label ?? null),
    children: children2(control).map(projectControl)
  };
}
function find(value3, id11) {
  if (Array.isArray(value3)) {
    for (const child2 of value3) {
      const found = find(child2, id11);
      if (found)
        return found;
    }
  } else if (record28(value3)) {
    if (value3.id === id11)
      return value3;
    if (Array.isArray(value3.children))
      return find(value3.children, id11);
  }
}
function getFormControls(value3, query = {}, controlAgent = false) {
  assertJson(value3);
  requireFormMutation(value3 !== null, "Form definition must be initialized before reading controls.");
  if (!record28(value3))
    throw new FormMutationError("The node must be of type 'JsonObject'.");
  const definition2 = value3;
  const criteria = [["binding", query.binding], ["nv_label", query.nvLabel], ["label", query.label], ["type", query.controlType]];
  const hasSearch = criteria.some(([, expected2]) => hasNativeFormText(expected2));
  const search2 = (roots2) => {
    const results = [];
    const visit3 = (raw3) => {
      requireFormMutation(record28(raw3), "Every form child must be a control object.");
      if (criteria.every(([property7, expected2]) => !hasNativeFormText(expected2) || raw3[property7] === expected2))
        results.push(projectFormControlSummary(raw3));
      if (Array.isArray(raw3.children))
        raw3.children.forEach(visit3);
    };
    roots2.forEach(visit3);
    return results;
  };
  if (controlAgent) {
    requireFormMutation(!hasNativeFormText(query.controlId) || !hasSearch, "controlId cannot be combined with search criteria.");
    if (hasNativeFormText(query.controlId)) {
      const selected = find(definition2, trimNativeFormText(query.controlId));
      requireFormMutation(selected, `Control '${query.controlId}' was not found in the current definition.`);
      return projectFormControlDetails(selected);
    }
    return hasSearch ? search2([definition2]) : projectFormControlSummary(definition2, true);
  }
  const root2 = record28(definition2.formDef) ? definition2.formDef : record28(definition2.formdef) ? definition2.formdef : Array.isArray(definition2.children) ? definition2 : void 0;
  requireFormMutation(root2, "Form definition must contain a formDef/formdef object or a root children array.");
  if (root2.children != null && !Array.isArray(root2.children))
    throw new FormMutationError("The node must be of type 'JsonArray'.");
  requireFormMutation(Array.isArray(root2.children), "Form definition must contain a children array.");
  const hasControlId = hasNativeFormText(query.controlId) && definition2.id !== query.controlId && root2.id !== query.controlId;
  requireFormMutation(!hasControlId || !hasSearch, "controlId cannot be combined with binding, nvLabel, label, or controlType.");
  if (hasControlId) {
    const selected = find(root2.children, trimNativeFormText(query.controlId));
    requireFormMutation(selected, `Control '${query.controlId}' was not found in the current definition.`);
    return projectFormControlDetails(selected);
  }
  return hasSearch ? search2(root2.children) : root2.children.map((raw3) => {
    requireFormMutation(record28(raw3), "Every form child must be a control object.");
    return projectControl(raw3);
  });
}

// dist/core/domains/form/control-upsert.js
var record29 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var analytics = (type3) => type3 !== null && ["pie-chart", "line-chart", "bar-chart", "dashboard-chart", "funnel-chart", "colorblock-chart", "summary", "pivot-table"].includes(type3);
var normalize3 = (value3) => hasNativeFormText(value3) ? trimNativeFormText(value3) : null;
function objectNode(value3) {
  if (!record29(value3))
    throw new FormMutationError("The node must be of type 'JsonObject'.");
  return value3;
}
function find2(roots2, id11, parent = null) {
  for (const [index3, raw3] of roots2.entries())
    if (record29(raw3)) {
      if (raw3.id === id11)
        return { control: raw3, parent, children: roots2, index: index3 };
      if (Array.isArray(raw3.children)) {
        const nested2 = find2(raw3.children, id11, raw3);
        if (nested2)
          return nested2;
      }
    }
}
function required2(roots2, form4, id11) {
  const location = find2(roots2, id11, form4);
  requireFormMutation(location, `Form control '${id11}' was not found.`);
  return location;
}
var parentId2 = (parent, form4) => hasNativeFormText(parent?.id) ? parent.id : hasNativeFormText(form4.id) ? form4.id : "formdef";
function read4(value3) {
  assertJson(value3);
  requireFormMutation(value3 !== null, "Form definition must be initialized before mutating controls.");
  const definition2 = structuredClone(objectNode(value3));
  const form4 = record29(definition2.formDef) ? definition2.formDef : record29(definition2.formdef) ? definition2.formdef : Array.isArray(definition2.children) ? definition2 : void 0;
  requireFormMutation(form4, "Form definition must contain a formDef/formdef object or a root children array.");
  if (form4.children != null && !Array.isArray(form4.children))
    throw new FormMutationError("The node must be of type 'JsonArray'.");
  requireFormMutation(Array.isArray(form4.children), "Form definition must contain a children array.");
  return { definition: definition2, form: form4, roots: form4.children };
}
var FormControlMetadataUnsupportedError = class extends Error {
};
function schema2(type3, resources3) {
  requireFormMutation(hasNativeFormText(type3) && !/[\\/]/.test(type3) && type3 !== "." && type3 !== "..", `'${type3}' is not a valid control type.`);
  const path = "schemas/control/" + (type3 === "toggle-panel" ? "toggle" : type3) + "/schema.json";
  requireFormMutation(resources3.some((resource8) => resource8.relativePath === path), `Required control Schema for '${type3}' was not found.`);
  let document = objectNode(JSON.parse(requireFixedResource(resources3, path, "Schema").content));
  if (type3 === "toggle-panel") {
    const configurations = objectNode(document.configurations), declaration = objectNode(configurations.children);
    requireFormMutation(typeof declaration.description === "string", "Toggle Schema must declare its inline toggle-panel definition.");
    const properties3 = objectNode(objectNode(JSON.parse(declaration.description)).items).properties;
    requireFormMutation(record29(properties3), "Toggle Schema must declare inline panel properties.");
    document = { control_types: ["toggle-panel"], configurations: structuredClone(properties3) };
  }
  requireFormMutation(Array.isArray(document.control_types) && document.control_types.includes(type3), `Control Schema does not declare control type '${type3}'.`);
  return document;
}
function applyDataContext(intent3, value3) {
  requireFormMutation(record29(value3), "dataContext must be an object. (Parameter 'dataContext')");
  intent3.dataContext = structuredClone(value3);
  if (Object.hasOwn(value3, "fields"))
    intent3.fields = structuredClone(value3.fields);
  let nested2;
  if (Object.hasOwn(value3, "dataSource")) {
    requireFormMutation(record29(value3.dataSource), "dataContext.dataSource must be an object. (Parameter 'owner')");
    nested2 = value3.dataSource;
  }
  const flat = {};
  for (const key2 of ["AppID", "ListSetID", "ListID"])
    if (Object.hasOwn(value3, key2))
      flat[key2] = structuredClone(value3[key2]);
  requireFormMutation(!nested2 || !Object.entries(flat).some(([key2, field3]) => nested2[key2] != null && canonicalJson(nested2[key2]) !== canonicalJson(field3)), "dataContext.dataSource conflicts with its flat AppID, ListSetID, or ListID values. (Parameter 'dataContext')");
  if (nested2)
    intent3.dataSource = structuredClone(nested2);
  else if (Object.keys(flat).length)
    intent3.dataSource = flat;
}
var nodeText3 = (value3) => value3 == null ? null : typeof value3 === "string" ? value3 : JSON.stringify(value3);
async function kanbanContext(intent3, existing, context3) {
  const attrs = existing.attrs == null ? void 0 : objectNode(existing.attrs), data2 = attrs?.data == null ? void 0 : objectNode(attrs.data);
  if (intent3.dataSource == null)
    intent3.dataSource = structuredClone(data2?.list ?? null);
  if (Array.isArray(intent3.fields) && intent3.fields.length && intent3.fields.every((field3) => record29(field3) && hasNativeFormText(nodeText3(field3.id ?? field3.FieldName)) && hasNativeFormText(nodeText3(field3.label ?? field3.DisplayName)) && hasNativeFormText(nodeText3(field3.type ?? field3.Type))))
    return;
  const listId = record29(intent3.dataSource) ? nodeText3(intent3.dataSource.ListID) : null;
  if (!hasNativeFormText(listId) || !context3.resolveListMetadata)
    throw new FormMutationError("Kanban requires a trusted data source and complete field metadata.", "control_data_context_required");
  let metadata5;
  try {
    metadata5 = await context3.resolveListMetadata(listId);
  } catch (error2) {
    if (!(error2 instanceof FormControlMetadataUnsupportedError))
      throw error2;
    throw new FormMutationError("The host cannot resolve Kanban field metadata; supply complete dataContext.fields.", "control_data_context_required");
  }
  if (!metadata5)
    throw new FormMutationError(`List '${listId}' was not found.`, "list_definition_not_found");
  intent3.fields = metadata5.fields.map((field3) => ({ id: field3.FieldName, label: field3.DisplayName, type: field3.Type }));
}
function sortingFrame(definition2) {
  const ids = [];
  const visit3 = (value3) => {
    if (Array.isArray(value3))
      value3.forEach(visit3);
    else if (record29(value3)) {
      const attrs = record29(value3.attrs) ? value3.attrs : void 0, binding3 = nodeText3(value3.binding);
      if (nodeText3(value3.type) === "sorting-filters" && binding3?.startsWith("__filter_") && Array.isArray(attrs?.sort_list) && attrs.sort_list.length)
        ids.push(binding3.slice(9));
      if (Array.isArray(value3.children))
        visit3(value3.children);
    }
  };
  if (definition2.children != null)
    visit3(definition2.children);
  return { VariableIds: ids };
}
async function prepareFormControlUpsert(value3, input2, resources3, ids, context3) {
  input2 = structuredClone(input2);
  resources3 = structuredClone(resources3);
  const resolveListMetadata = context3.resolveListMetadata, copiedContext = { ...context3 };
  delete copiedContext.resolveListMetadata;
  context3 = structuredClone(copiedContext);
  if (resolveListMetadata)
    context3.resolveListMetadata = resolveListMetadata;
  requireFormMutation(hasNativeFormText(input2.controlType), "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'controlType')");
  requireFormMutation(hasNativeFormText(input2.requirement), "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'requirement')");
  const type3 = canonicalFormControlType(trimNativeFormText(input2.controlType)), requirement = trimNativeFormText(input2.requirement), controlId = normalize3(input2.controlId), requestedParent = normalize3(input2.parentControlId), before = normalize3(input2.beforeControlId), after = normalize3(input2.afterControlId), update2 = controlId !== null;
  requireFormMutation(!update2 || requestedParent === null && before === null && after === null, "Placement parameters are valid only for create.");
  requireFormMutation(update2 || before === null || after === null, "beforeControlId and afterControlId are mutually exclusive.");
  requireFormMutation(update2 || requestedParent !== null || before !== null || after !== null, "Create requires parentControlId, beforeControlId, or afterControlId.");
  if (analytics(type3) && context3.kind === "workflow")
    throw new FormMutationError("Workflow Forms do not support analytics controls.", "workflow_form_analytics_unsupported");
  const { definition: definition2, form: form4, roots: roots2 } = read4(value3), intent3 = { operation: update2 ? "update" : "create", controlType: type3, requirement };
  if (input2.dataContext !== void 0 && input2.dataContext !== null)
    applyDataContext(intent3, input2.dataContext);
  let destinationId, index3, initial, existing, styleParentType;
  if (update2) {
    const location = required2(roots2, form4, controlId);
    existing = location.control;
    if (type3 === "toggle-panel" && nativeFormNodeString(location.parent?.type) !== "toggle")
      throw new FormMutationError("A toggle-panel must belong to a toggle control.", "toggle_panel_parent_invalid");
    destinationId = parentId2(location.parent, form4);
    index3 = location.index;
    styleParentType = nativeFormNodeString(location.parent?.type);
    intent3.targetControlId = controlId;
    intent3.existingControl = structuredClone(existing);
    const oldType = nativeFormNodeString(existing.type), replaces = hasNativeFormText(oldType) && canonicalFormControlType(oldType) !== type3;
    const empty = Object.entries(existing).every(([property7, value4]) => ["id", "type", "label", "nv_label", "exts"].includes(property7) || property7 === "attrs" && (value4 === null || record29(value4) && !Object.keys(value4).length) || property7 === "children" && (value4 === null || Array.isArray(value4) && !value4.length));
    if (replaces || empty) {
      intent3.startsFromSample = true;
      initial = initializeFormControl(type3, resources3, ids, context3.runContext, controlId);
    } else
      initial = prepareLegacyFormControlForEdit(existing);
    if (empty && !replaces) {
      for (const [property7, value4] of Object.entries(existing))
        if (!["type", "attrs", "children"].includes(property7))
          initial[property7] = structuredClone(value4);
    }
  } else {
    const anchor2 = before ?? after;
    if (anchor2 !== null) {
      const location = required2(roots2, form4, anchor2);
      destinationId = parentId2(location.parent, form4);
      index3 = location.index + (before === null ? 1 : 0);
      styleParentType = nativeFormNodeString(location.parent?.type);
    } else {
      destinationId = requestedParent;
      const destination = destinationId === parentId2(form4, form4) ? form4 : find2(roots2, destinationId)?.control;
      requireFormMutation(destination, `Control parent '${destinationId}' was not found.`);
      requireFormMutation(Array.isArray(destination.children), `Control parent '${destinationId}' has no children array.`);
      index3 = destination.children.length;
      styleParentType = destination === form4 ? null : nativeFormNodeString(destination.type);
    }
    if (type3 === "toggle-panel" && (destinationId === nativeFormNodeString(form4.id) || nativeFormNodeString(required2(roots2, form4, destinationId).control.type) !== "toggle"))
      throw new FormMutationError("A toggle-panel must belong to a toggle control.", "toggle_panel_parent_invalid");
    intent3.parentControlId = destinationId;
    initial = initializeFormControl(type3, resources3, ids, context3.runContext);
  }
  if (type3 === "kanban" && nativeFormNodeString(existing?.type) === "kanban")
    await kanbanContext(intent3, existing, context3);
  const request = prepareFormControlChildRequest(type3, intent3, initial, definition2, resources3, context3, controlId, styleParentType);
  return {
    definition: definition2,
    requests: [request],
    state: { Update: update2, Type: type3, ControlId: controlId, ParentId: destinationId, Index: index3, DataContext: structuredClone(input2.dataContext ?? null) }
  };
}
function prepareFormControlChildRequest(type3, intent3, initial, definition2, resources3, context3, controlId = null, styleParentType = null) {
  const frames2 = [];
  if (!analytics(type3)) {
    const contract3 = schema2(type3, resources3), existing = intent3.existingControl;
    if (intent3.startsFromSample === true && record29(existing) && typeof existing.type === "string" && existing.type !== type3)
      initial = prepareFormControlReplacement(existing, initial, contract3, context3.workflowVariables);
    frames2.push({ kind: "workflow.control.schema", objectKey: type3, data: { ControlType: type3, ControlSchema: contract3 } });
    const id11 = nativeFormNodeString(initial.id);
    if (styleParentType !== null && id11 !== null)
      frames2.push({ kind: nativeControlStyleParentFrameKind, objectKey: id11, data: { ParentType: styleParentType } });
  }
  if (context3.kind !== "dashboard")
    frames2.push({ kind: "sorting-filter-bindings", objectKey: null, data: sortingFrame(definition2) });
  intent3.controlSummary = projectFormControlDetails(initial, true);
  requireFormMutation(!analytics(type3) || context3.kind !== "public", "DashboardAnalyticsControlAgent can only be delegated by a Dashboard or ListForm Agent.");
  return {
    agentType: analytics(type3) ? "DashboardAnalyticsControlAgent" : "FormControlAgent",
    userMessage: intent3,
    displayTitle: `${controlId === null ? "Create" : "Update"} ${type3} control`,
    targetObjectKey: controlId,
    initialDefinition: initial,
    additionalContextFrames: frames2
  };
}
function compatibleCollection(control) {
  if (nativeFormNodeString(control.type) === "collection")
    return true;
  if (nativeFormNodeString(control.type) !== "container")
    return false;
  let count5 = 0;
  const visit3 = (value3) => {
    if (Array.isArray(value3))
      value3.forEach(visit3);
    else if (record29(value3)) {
      if (value3.type === "collection")
        count5++;
      Object.values(value3).forEach(visit3);
    }
  };
  visit3(control);
  return count5 === 1;
}
function filterBinding2(control, dataContext) {
  if (!record29(dataContext) || !Array.isArray(dataContext.fields) || dataContext.fields.length !== 1 || !record29(dataContext.fields[0]))
    return null;
  const field3 = dataContext.fields[0];
  const name = Object.hasOwn(field3, "FieldName") ? field3.FieldName : field3.fieldName;
  if (name !== void 0 && name !== null && typeof name !== "string") {
    const kind3 = Array.isArray(name) ? "Array" : record29(name) ? "Object" : typeof name === "boolean" ? name ? "True" : "False" : "Number";
    throw new FormMutationError(`The requested operation requires an element of type 'String', but the target element has type '${kind3}'.`);
  }
  if (!hasNativeFormText(name))
    return null;
  const binding3 = nativeFormNodeString(control.binding), type3 = nativeFormNodeString(control.type);
  if (!binding3?.startsWith("__filter_") || binding3.length <= 9 || ![
    "search-filter",
    "select-filter",
    "check-filter",
    "radio-filter",
    "range-filter",
    "check-range",
    "date-filter",
    "relative-period",
    "hierarchy-filter"
  ].includes(type3 ?? ""))
    return null;
  const sourceText = (key2) => typeof dataContext[key2] === "string" ? trimNativeFormText(dataContext[key2]) : typeof dataContext[key2] === "number" ? JSON.stringify(dataContext[key2]) : null;
  const appId = sourceText("AppID"), listId = sourceText("ListID"), listSetId = sourceText("ListSetID");
  return {
    filterVariableId: binding3.slice(9),
    fieldName: trimNativeFormText(name),
    operator: "equals",
    source: appId !== null && listId !== null && listSetId !== null ? { appId, listId, listSetId } : null
  };
}
function resumeFormControlUpsert(value3, state2, children3, resources3, context3) {
  requireFormMutation(children3.length === 1, "Control upsert expected exactly one child result.");
  const child2 = children3[0];
  if (!child2.isSuccessful || !child2.artifact)
    throw new FormMutationError(child2.errorMessage ?? "Control Agent did not complete the upsert.", "control_agent_failed", { childRunId: child2.runId, ErrorCode: child2.errorCode ?? null });
  const nativeControl = parseNativeJson(child2.artifact.content);
  if (nativeControl !== null && typeof nativeControl === "object" && !Array.isArray(nativeControl) && "properties" in nativeControl)
    materializeProviderJson({ properties: nativeControl.properties.map(([key2]) => [key2, null]) });
  const parsed = JSON.parse(child2.artifact.content);
  requireFormMutation(parsed !== null, "Control Agent artifact must be a JSON object.");
  const control = objectNode(parsed), id11 = control.id, type3 = control.type;
  requireFormMutation(hasNativeFormText(id11), "Control artifact must contain a non-empty id.");
  requireFormMutation(hasNativeFormText(type3), "Control artifact must contain a non-empty type.");
  if (type3 !== state2.Type && !(state2.Type === "collection" && compatibleCollection(control)))
    throw new FormMutationError("Control Agent changed the requested controlType.", "control_type_changed");
  requireFormMutation(record29(control.attrs), "Control Agent artifact must contain attrs.");
  if (state2.Update && id11 !== state2.ControlId)
    throw new FormMutationError("Control Agent changed the control ID.", "control_id_changed");
  const { definition: definition2, form: form4, roots: roots2 } = read4(value3), destination = state2.ParentId === parentId2(form4, form4) ? form4 : find2(roots2, state2.ParentId)?.control;
  requireFormMutation(destination, `Control parent '${state2.ParentId}' was not found.`);
  requireFormMutation(Array.isArray(destination.children), `Control parent '${state2.ParentId}' has no children array.`);
  if (state2.Update) {
    const current = destination.children[state2.Index];
    requireFormMutation(state2.Index >= 0 && record29(current) && nativeFormNodeString(current.id) === state2.ControlId, "The control moved before its delegated update completed.");
    const oldType = nativeFormNodeString(current.type);
    if (hasNativeFormText(oldType) && canonicalFormControlType(oldType) !== type3) {
      const rejection2 = validateFormControlReplacement(definition2, current, control, resources3, context3.workflowVariables);
      if (rejection2)
        throw new FormMutationError(rejection2.message, rejection2.code, rejection2.details);
      if (analytics(oldType) && !analytics(type3) && Array.isArray(definition2.exts))
        definition2.exts = definition2.exts.filter((extension3) => !record29(extension3) || nativeFormNodeString(extension3.i) !== id11);
    }
    if (oldType === "table" && type3 === "table-v2")
      control.type = "table";
    destination.children[state2.Index] = control;
  } else {
    requireFormMutation(!find2(roots2, trimNativeFormText(id11)), `Control ID '${id11}' already exists.`);
    requireFormMutation(state2.Index >= 0 && state2.Index <= destination.children.length, "Index must be within the bounds of the List. (Parameter 'index')");
    destination.children.splice(state2.Index, 0, control);
  }
  materializeProviderJson(nativeControl);
  normalizeFormBindings(definition2, context3);
  if (child2.agentType === "DashboardAnalyticsControlAgent") {
    requireFormMutation(control.exts != null, "Analytics control artifact must contain its extension envelope.");
    objectNode(control.exts);
    const extensions2 = Array.isArray(definition2.exts) ? definition2.exts : [], matches7 = extensions2.map((extension3, index3) => record29(extension3) && nativeFormNodeString(extension3.i) === id11 ? index3 : -1).filter((index3) => index3 >= 0), first2 = matches7[0];
    const retained = extensions2.filter((_, index3) => !matches7.includes(index3));
    retained.splice(first2 === void 0 || first2 > retained.length ? retained.length : first2, 0, structuredClone(control.exts));
    definition2.exts = retained;
  }
  const summary = projectFormControlSummary(control, true);
  const publication = context3.kind === "dashboard" ? filterBinding2(control, state2.DataContext) : null;
  const publishedFilterBindings = context3.kind === "dashboard" ? {
    ...structuredClone(context3.publishedFilterBindings ?? {}),
    ...publication ? { [publication.filterVariableId]: publication } : {}
  } : void 0;
  return { definition: definition2, ...publishedFilterBindings ? { publishedFilterBindings } : {}, content: {
    operation: state2.Update ? "update" : "create",
    id: id11,
    type: type3,
    delegated: true,
    completionSummary: child2.artifact.summary ?? null,
    summary
  } };
}

// dist/core/domains/form/control-build.js
var record30 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var unsupportedWorkflowFormControlTypes = /* @__PURE__ */ new Set(["pie-chart", "line-chart", "bar-chart", "dashboard-chart", "funnel-chart", "colorblock-chart", "summary", "pivot-table"]);
var isUnsupportedWorkflowFormControlType = (type3) => unsupportedWorkflowFormControlTypes.has(type3);
var object16 = (value3) => {
  requireFormMutation(record30(value3), "The node must be of type 'JsonObject'.");
  return value3;
};
var optional2 = (value3) => hasNativeFormText(value3) ? trimNativeFormText(value3) : null;
function validType(type3) {
  requireFormMutation(hasNativeFormText(type3) && !/[\\/]/.test(type3) && ![".", ".."].includes(type3), `'${type3}' is not a valid control type.`);
}
function parse(value3) {
  requireFormMutation(record30(value3) && hasNativeFormText(value3.type), "Each control must specify a non-empty type.");
  let properties3 = null;
  if (Object.hasOwn(value3, "properties")) {
    requireFormMutation(Array.isArray(value3.properties), "Control properties must be an array.");
    properties3 = value3.properties.map((property7) => {
      requireFormMutation(record30(property7) && hasNativeFormText(property7.path), "Each control property must specify a non-empty path and exactly one of value or requirement.");
      const fixed2 = Object.hasOwn(property7, "value"), requirement = optional2(property7.requirement), direct2 = record30(property7.formulaDirectSource) ? property7.formulaDirectSource : null;
      requireFormMutation(Number(fixed2) + Number(requirement !== null) + Number(direct2 !== null) === 1, "Each control property must specify exactly one of value, a non-empty requirement, or formulaDirectSource.");
      return { path: property7.path, ...fixed2 ? { value: structuredClone(property7.value) } : {}, requirement, formulaDirectSource: structuredClone(direct2) };
    });
  }
  const type3 = canonicalFormControlType(trimNativeFormText(value3.type));
  validType(type3);
  return {
    type: type3,
    properties: properties3,
    requirement: typeof value3.requirement === "string" ? trimNativeFormText(value3.requirement) : null,
    placeholder: optional2(value3.placeholder),
    nvLabel: optional2(value3.nv_label)
  };
}
function contract2(type3, resources3) {
  const path = `schemas/control/${type3}/schema.json`;
  const resource8 = resources3.find((resource9) => resource9.relativePath === path);
  if (!resource8)
    return null;
  const schema4 = object16(readFormPropertyResource(resource8.content).value);
  requireFormMutation(Array.isArray(schema4.control_types), "The node must be of type 'JsonArray'.");
  requireFormMutation(schema4.control_types.some((value3) => nativeFormNodeString(value3) === type3), `Control Schema '${path}' does not declare control type '${type3}'.`);
  requireFormMutation(schema4.configurations != null, `Control Schema '${path}' must contain a configurations object.`);
  const configurations = object16(schema4.configurations), rules3 = /* @__PURE__ */ new Map();
  const encode5 = (name) => name.replace(/~/g, "~0").replace(/\//g, "~1");
  function add(path2, value3) {
    if (!record30(value3))
      return;
    if (value3.valueType != null || value3.isKeyAttribute === true || value3.requiredForBuild === true || value3.isFormula === true || value3.isCode === true) {
      requireFormMutation(!rules3.has(path2), `An item with the same key has already been added. Key: ${path2}`);
      requireFormMutation(value3.acceptedValueTypes == null || Array.isArray(value3.acceptedValueTypes), "The node must be of type 'JsonArray'.");
      rules3.set(path2, {
        valueType: typeof value3.valueType === "string" ? value3.valueType : null,
        required: value3.requiredForBuild === true,
        allowDevice: value3.allowDevice === true,
        isFormula: value3.isFormula === true,
        isCode: value3.isCode === true,
        acceptedValueTypes: Array.isArray(value3.acceptedValueTypes) ? value3.acceptedValueTypes.map((item3) => nativeFormNodeString(item3)) : null
      });
    }
    if (record30(value3.properties))
      for (const [name, child2] of Object.entries(value3.properties))
        add(path2 + "/" + encode5(name), child2);
  }
  for (const [name, value3] of Object.entries(configurations)) {
    if (name === "attrs") {
      if (value3 != null) {
        const attrs = object16(value3);
        if (attrs.properties != null)
          for (const [key2, child2] of Object.entries(object16(attrs.properties)))
            add("/attrs/" + encode5(key2), child2);
      }
    } else
      add("/" + encode5(name), value3);
  }
  return rules3;
}
function matches3(value3, type3) {
  return type3 === "string" ? typeof value3 === "string" : type3 === "boolean" ? typeof value3 === "boolean" : type3 === "number" ? typeof value3 === "number" : type3 === "array" ? Array.isArray(value3) : true;
}
function overrides(control, request, rules3, required12 = true) {
  const paths3 = /* @__PURE__ */ new Set();
  for (const property7 of request.properties ?? []) {
    const path = property7.path;
    requireFormMutation(!["/id", "/type", "/children"].includes(path) && !path.startsWith("/children/"), "Control identity and children must be changed with the dedicated structural Tools.");
    const rule2 = rules3.get(path) ?? { valueType: null, required: false, allowDevice: false, isFormula: false, isCode: false, acceptedValueTypes: null };
    requireFormMutation(!(rule2.isCode || rule2.isFormula) || property7.requirement !== null || property7.formulaDirectSource !== null, `Control property '${path}' must use requirement or a supported direct Formula source so its specialist value can be generated.`);
    requireFormMutation(!paths3.has(path), `Control type '${request.type}' has duplicate property path '${path}'.`);
    paths3.add(path);
    if (property7.requirement !== null || property7.formulaDirectSource !== null)
      continue;
    const value3 = property7.value;
    if (rule2.allowDevice) {
      requireFormMutation(Array.isArray(value3), `Control type '${request.type}' property '${path}' must be a device-specific array value.`);
      requireFormMutation(value3.every((slot) => slot === null || matches3(slot, rule2.valueType)), `Control type '${request.type}' property '${path}' contains a device value that must be a ${rule2.valueType ?? ""} value.`);
    } else
      requireFormMutation(matches3(value3, rule2.valueType) || rule2.acceptedValueTypes?.some((type3) => matches3(value3, type3)), `Control type '${request.type}' property '${path}' must be a ${rule2.valueType ?? ""} value.`);
    formPointerSet(control, path, value3);
  }
  if (required12) {
    const missing2 = [...rules3].filter(([path, rule2]) => rule2.required && !paths3.has(path)).map(([path]) => path);
    requireFormMutation(!missing2.length, `Control type '${request.type}' requires properties: ${missing2.join(", ")}.`);
  }
}
function applyFormControlPresentation(control, placeholder = null, nvLabel = null) {
  const attrs = record30(control.attrs) ? control.attrs : {};
  control.attrs = attrs;
  const common = record30(attrs.common) ? attrs.common : {};
  attrs.common = common;
  common.margin ??= [null, { top: 0, right: 0, bottom: 0, left: 0 }];
  if (placeholder !== null)
    attrs.placeholder = placeholder;
  if (nvLabel !== null)
    control.nv_label = nvLabel;
}
function setFormControlOneRow(control) {
  const attrs = record30(control.attrs) ? control.attrs : {};
  control.attrs = attrs;
  const common = record30(attrs.common) ? attrs.common : {};
  attrs.common = common;
  const grid = record30(common.grid) ? common.grid : {};
  common.grid = grid;
  const position = Array.isArray(grid.position) ? grid.position : [];
  grid.position = position;
  while (position.length < 2)
    position.push(null);
  position[1] = { type: "2", cStart: 1, cEnd: -1 };
}
function setFormControlColumnSpan(control, columnSpan) {
  requireFormMutation(Number.isInteger(columnSpan) && columnSpan >= -2147483648 && columnSpan <= 2147483647, "A code-side Int32 columnSpan is required.");
  if (columnSpan <= 0)
    throw new NativeJsonValueError("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values. (Parameter 'columnSpan')", void 0, "columnSpan");
  const attrs = record30(control.attrs) ? control.attrs : {};
  control.attrs = attrs;
  const common = record30(attrs.common) ? attrs.common : {};
  attrs.common = common;
  const grid = record30(common.grid) ? common.grid : {};
  common.grid = grid;
  const existing = Array.isArray(grid.position) ? grid.position : void 0;
  const position = existing ?? [null, {}, null, {}];
  while (position.length < 4)
    position.push(null);
  if (!existing)
    grid.position = position;
  const pc = record30(position[1]) ? position[1] : {};
  position[1] = pc;
  const mobile = record30(position[3]) ? position[3] : {};
  position[3] = mobile;
  pc.cSpan = columnSpan;
  mobile.cSpan = 1;
}
function defaults(control, context3) {
  const attrs = record30(control.attrs) ? control.attrs : void 0, currency = context3.workflowContext.runContext?.currency;
  if (control.type === "currency" && attrs && !hasNativeFormText(nativeFormNodeString(attrs.currencyCode)) && typeof currency === "string" && hasNativeFormText(currency))
    attrs.currencyCode = trimNativeFormText(currency);
}
function placement(request, displayIndex, target6, parentId3, agentType, kind3, controlId, propertyPath2 = null, oneRow = false) {
  return {
    Kind: kind3,
    Target: { ...structuredClone(target6), Description: "parent control" },
    ControlId: controlId,
    ParentControlId: parentId3,
    DisplayIndex: displayIndex,
    Type: request.type,
    PropertyPath: propertyPath2,
    AgentType: agentType,
    OneRow: oneRow,
    Placeholder: kind3 === "control" ? request.placeholder : null,
    NvLabel: kind3 === "control" ? request.nvLabel : null
  };
}
async function buildFormControl(value3, displayIndex, target6, parentId3, oneRow, resources3, ids, context3) {
  return buildFormControlWithIdAllocator(value3, displayIndex, target6, parentId3, oneRow, resources3, formIdAllocator(ids), context3);
}
async function buildFormControlWithIdAllocator(value3, displayIndex, target6, parentId3, oneRow, resources3, nextId, context3, parentType = null) {
  const request = parse(value3), rules3 = contract2(request.type, resources3);
  requireFormMutation(!isUnsupportedWorkflowFormControlType(request.type), "Workflow Forms do not support analytics/chart controls. Use a Dashboard or List Form instead.");
  if (record30(value3) && Object.hasOwn(value3, "sublist")) {
    requireFormMutation(request.type === "list" && context3.buildStandardSublist && request.properties === null && request.requirement === null, "A standard Sublist configuration must be supplied on a list control without delegated requirements or property overrides.");
    const control = context3.buildStandardSublist(value3.sublist);
    if (oneRow)
      setFormControlOneRow(control);
    applyFormControlPresentation(control, request.placeholder, request.nvLabel);
    return { directControl: control, directControlId: nativeFormNodeString(control.id), requests: [] };
  }
  if (record30(value3) && Object.hasOwn(value3, "componentSource")) {
    const path = "/attrs/codein-script";
    requireFormMutation(request.type === "codein" && rules3?.get(path)?.isCode && context3.compileComponent && typeof value3.componentSource === "string" && request.properties === null && request.requirement === null, "A codein componentSource requires the published component compiler and the code property schema.");
    const control = initializeFormControlWithIdAllocator(request.type, resources3, nextId, context3.workflowContext.runContext);
    formPointerSet(control, path, await context3.compileComponent(value3.componentSource));
    if (oneRow)
      setFormControlOneRow(control);
    applyFormControlPresentation(control, request.placeholder, request.nvLabel);
    return { directControl: control, directControlId: nativeFormNodeString(control.id), requests: [] };
  }
  const agentType = request.type === "list" ? "WorkflowSublistControlAgent" : request.type === "gantt" ? "WorkflowGanttControlAgent" : "FormControlAgent";
  if (agentType === "FormControlAgent" && request.requirement === null && rules3 && request.properties !== null && request.properties.every((property7) => rules3.has(property7.path)) && request.properties.every((property7) => property7.requirement === null && property7.formulaDirectSource === null || rules3.get(property7.path).isCode || rules3.get(property7.path).isFormula)) {
    const path = `samples/control/${request.type}/default.json`;
    requireFormMutation(resources3.some((resource8) => resource8.relativePath === path), `Required control resource '${path}' was not found.`);
    const control = structuredClone(object16(readFormPropertyResource(requireFixedResource(resources3, path, "Sample").content).value));
    regenerateFormSampleIds(control, nextId);
    if (nativeFormNodeString(control.binding)?.startsWith("__filter_"))
      control.binding = "";
    if (oneRow)
      setFormControlOneRow(control);
    const label = rules3.get("/label");
    if (context3.variableLabels && label?.valueType === "string" && !label.allowDevice && !label.isFormula && !label.isCode && !request.properties.some((property7) => property7.path === "/label")) {
      const binding3 = request.properties.find((property7) => property7.path === "/binding")?.value;
      const name = typeof binding3 === "string" && context3.variableLabels.get(binding3);
      if (name)
        control.label = name;
    }
    overrides(control, request, rules3);
    applyFormControlPresentation(control, request.placeholder, request.nvLabel);
    defaults(control, context3);
    requireFormMutation(hasNativeFormText(control.id), `Default sample for control type '${request.type}' must contain a non-empty id.`);
    const requests = [];
    for (const property7 of request.properties.filter((property8) => property8.requirement !== null || property8.formulaDirectSource !== null)) {
      const rule2 = rules3.get(property7.path);
      if (property7.formulaDirectSource) {
        requireFormMutation(rule2.isFormula && !rule2.isCode, `Control property '${property7.path}' is not a Formula-only property.`);
        requireFormMutation(context3.resolveDirectFormula, "A trusted Formula direct-source resolver is required.");
        try {
          formPointerSet(control, property7.path, await context3.resolveDirectFormula(property7.formulaDirectSource));
        } catch (error2) {
          if (!(error2 instanceof NativeDirectFormulaBuildError))
            throw error2;
          const converted = new NativeJsonValueError("ArgumentException", `${error2.message} (Parameter '${property7.path}')`, void 0, property7.path);
          Object.defineProperty(converted, "innerException", { value: error2, enumerable: false });
          throw converted;
        }
        continue;
      }
      requireFormMutation(!(rule2.isCode && rule2.isFormula), `Control property '${property7.path}' cannot be marked both isCode and isFormula.`);
      const code = rule2.isCode, agent = code ? "FrontendCustomCodeAgent" : "WorkflowFormulaAgent", existing = formPointerGet(control, property7.path);
      const initialDefinition = code ? { codeType: "component", language: "typescriptreact", code: typeof existing === "string" ? existing : "", documentVersion: 0 } : Array.isArray(existing) && existing.length ? structuredClone(existing) : null;
      requests.push({
        agentType: agent,
        userMessage: code ? { codeType: "component", requirement: property7.requirement, controlId: control.id, propertyPath: property7.path } : { scope: "form", expectedValueType: "array", insertionContext: { targetType: "workflowControlProperty", controlId: control.id, targetPath: property7.path, instruction: property7.requirement }, references: [] },
        displayTitle: code ? `Build ${request.type} custom code` : `Configure ${request.type} calculated formula`,
        targetObjectKey: control.id,
        initialDefinition,
        additionalContextFrames: [{ kind: "form.control", objectKey: control.id, data: null }, { kind: code ? "custom-code" : "formula", objectKey: property7.path, data: null }],
        resumeData: placement(request, displayIndex, target6, parentId3, agent, "property", control.id, property7.path)
      });
    }
    return { directControl: control, directControlId: control.id, requests };
  }
  requireFormMutation(hasNativeFormText(request.requirement), `Control type '${request.type}' must include requirement when it uses a dedicated control Agent or requests properties outside its control Schema.`);
  const intent3 = { operation: "create", controlType: request.type, requirement: request.requirement, parentControlId: parentId3 };
  if (["kanban", "gantt"].includes(request.type)) {
    for (const key2 of ["dataSource", "fields"])
      if (record30(value3) && Object.hasOwn(value3, key2))
        intent3[key2] = structuredClone(value3[key2]);
  }
  const initial = initializeFormControlWithIdAllocator(request.type, resources3, nextId, context3.workflowContext.runContext);
  if (oneRow)
    setFormControlOneRow(initial);
  if (request.properties?.length) {
    requireFormMutation(rules3, `Control type '${request.type}' requires a Schema before applying properties.`);
    overrides(initial, request, rules3, false);
  }
  let child2;
  if (agentType === "FormControlAgent")
    child2 = prepareFormControlChildRequest(request.type, intent3, initial, context3.definition, resources3, context3.workflowContext, null, parentType);
  else {
    const path = `schemas/control/${request.type}/schema.json`;
    const schema4 = object16(readFormPropertyResource(requireFixedResource(resources3, path, "Schema").content).value);
    requireFormMutation(Array.isArray(schema4.control_types) && schema4.control_types.some((value4) => nativeFormNodeString(value4) === request.type), `Control Schema '${path}' does not declare control type '${request.type}'.`);
    intent3.controlSchema = schema4;
    child2 = { agentType, userMessage: intent3, displayTitle: `Create ${request.type} control`, targetObjectKey: null, initialDefinition: initial, additionalContextFrames: [] };
  }
  return { directControl: null, directControlId: null, requests: [{ ...child2, resumeData: placement(request, displayIndex, target6, parentId3, agentType, "control", parentId3, null, oneRow) }] };
}

// dist/core/domains/form/sections.js
var record31 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var object17 = (value3) => {
  requireFormMutation(record31(value3), "The node must be of type 'JsonObject'.");
  return value3;
};
var array4 = (value3) => {
  requireFormMutation(Array.isArray(value3), "The node must be of type 'JsonArray'.");
  return value3;
};
function elementObject(value3) {
  if (!record31(value3))
    new NativeJsonElement(JSON.stringify(value3)).tryGetProperty("type");
  return value3;
}
function elementString(value3) {
  return new NativeJsonElement(JSON.stringify(value3)).getString();
}
function optional3(value3) {
  return typeof value3 === "string" ? trimNativeFormText(value3) : "";
}
function parseContents(value3) {
  requireFormMutation(Array.isArray(value3) && value3.length > 0, "contents must be a non-empty JSON array. (Parameter 'contents')");
  return value3.map((item3) => {
    if (item3 === null)
      return null;
    requireFormMutation(record31(item3), "Each contents item must be null or an object. (Parameter 'contents')");
    requireFormMutation(Array.isArray(item3.controls), "Each contents object must contain a controls array. (Parameter 'contents')");
    return { title: optional3(item3.title), description: optional3(item3.description), controls: structuredClone(item3.controls) };
  });
}
function single2(values3) {
  requireFormMutation(values3.length <= 1, "Sequence contains more than one matching element");
  return values3[0];
}
function walk2(root2, visit3, siblings, index3) {
  if (Array.isArray(root2)) {
    for (let i = 0; i < root2.length; i++) {
      const found = walk2(root2[i], visit3, root2, i);
      if (found)
        return found;
    }
  } else if (record31(root2)) {
    if (visit3(root2, siblings, index3))
      return root2;
    if (Array.isArray(root2.children))
      return walk2(root2.children, visit3);
  }
  return void 0;
}
var find3 = (root2, key2, value3) => root2 === void 0 ? void 0 : walk2(root2, (control) => control[key2] === value3);
function id2(control, source3) {
  requireFormMutation(hasNativeFormText(control.id), `${source3} must contain a non-empty id.`);
  return control.id;
}
function resource7(resources3, path, message2) {
  requireFormMutation(resources3.some((resource8) => resource8.relativePath === path), message2);
  return readFormPropertyResource(requireFixedResource(resources3, path, path.startsWith("schemas/") ? "Schema" : "Sample").content).value;
}
function sectionTemplate(name, resources3, nextId) {
  const path = "samples/workflow/form/section-template.json", raw3 = resource7(resources3, path, "Workflow form section template was not found.");
  requireFormMutation(raw3 !== null, "Workflow form section template must contain a JSON array.");
  const template = single2(array4(raw3).filter(record31).filter((template2) => template2.id === name));
  requireFormMutation(template?.content != null, `Workflow form section template '${name}' was not found. (Parameter 'id')`);
  const section = structuredClone(object17(template.content));
  regenerateFormSampleIds(section, nextId);
  return section;
}
function gridTemplate(columns, resources3, nextId) {
  const name = columns === 3 ? "3-columns" : "2-columns", path = `samples/control/flex_grid/${columns}-column.json`;
  const raw3 = resource7(resources3, path, "Workflow form grid template was not found.");
  requireFormMutation(raw3 != null && object17(raw3).content != null, `Workflow form grid template '${name}' was not found. (Parameter 'id')`);
  const grid = structuredClone(object17(object17(raw3).content));
  regenerateFormSampleIds(grid, nextId);
  return grid;
}
function configureHeader(column2, content) {
  let titleSiblings, titleIndex = -1;
  const area = walk2(column2, (control, siblings, index3) => {
    if (control.nv_label !== "section_title_area")
      return false;
    titleSiblings = siblings;
    titleIndex = index3 ?? -1;
    return true;
  });
  if (content === null || !content.title.length && !content.description.length) {
    if (titleSiblings && titleIndex >= 0)
      titleSiblings.splice(titleIndex, 1);
    return;
  }
  for (const [label, value3] of [["section_title_text", content.title], ["section_title_description", content.description]]) {
    const heading = find3(area, "nv_label", label);
    const attrs = heading?.attrs == null ? void 0 : object17(heading.attrs);
    const headc = attrs?.headc == null ? void 0 : object17(attrs.headc);
    if (record31(headc?.title))
      headc.title.value = value3;
  }
}
function fieldControl2(value3, fields2, nextId, oneRow) {
  if (typeof value3.field !== "string")
    return void 0;
  requireFormMutation(fields2, "A workflow form list field requires a datalist Context Frame.");
  const field3 = resolveDataListFormField(fields2, value3.field), control = dataListWorkflowFieldControl(field3, nextId());
  if (oneRow)
    setFormControlOneRow(control);
  if (Object.hasOwn(value3, "properties")) {
    requireFormMutation(Array.isArray(value3.properties), "Control properties must be an array.");
    for (const rawProperty of value3.properties) {
      const property7 = elementObject(rawProperty);
      requireFormMutation(typeof property7.path === "string" && Object.hasOwn(property7, "value") && !Object.hasOwn(property7, "requirement"), "List field properties must specify path and value; delegated requirements are not supported.");
      requireFormMutation(!["/id", "/type", "/isListControl", "/identifier", "/InternalName", "/fieldID", "/binding"].includes(property7.path), `List field property '${property7.path}' cannot override field identity metadata.`);
      formPointerSetNode(control, property7.path, property7.value);
    }
  }
  control.nv_label = "field_" + field3.FieldName;
  return control;
}
function legacySectionIndex(types3) {
  const index3 = types3.indexOf("workflowControlPanel");
  return index3 >= 0 && index3 === types3.length - 3 && types3[index3 + 1] === "comments" && types3[index3 + 2] === "workflowHistory" ? index3 : -1;
}
async function prepareFormSection(value3, templateId, contents, sectionKey, resources3, ids, context3) {
  return prepareFormSectionWithIdAllocator(value3, templateId, contents, sectionKey, resources3, formIdAllocator(ids), context3);
}
async function prepareFormSectionWithIdAllocator(value3, templateId, contents, sectionKey, resources3, nextId, context3) {
  const requested = parseContents(contents);
  requireFormMutation(sectionKey === null || sectionKey.startsWith("section_") && sectionKey.length > 8 && !/[^A-Za-z0-9_]/.test(sectionKey), "sectionKey must use the format section_xxx_xxx. (Parameter 'sectionKey')");
  requireFormMutation(value3 !== null, "Workflow form definition must be initialized before adding a section.");
  const definition2 = structuredClone(object17(value3)), content = definition2.formdef === void 0 ? void 0 : walk2(definition2.formdef, (control) => control.type === "container" && control.nv_label === "content");
  const roots2 = record31(definition2.formdef) ? definition2.formdef.children : void 0;
  const index3 = !content && Array.isArray(roots2) ? legacySectionIndex(roots2.map((child2) => record31(child2) && child2.type)) : -1;
  requireFormMutation(content || index3 >= 0, "Workflow form definition does not contain a content container or a recognized approval footer. Use form_upsert_control with an explicit parentControlId, beforeControlId, or afterControlId.");
  requireFormMutation(!content || content.children != null, "Workflow form content container must contain a children array.");
  const children3 = array4(content ? content.children : roots2), existing = sectionKey === null ? void 0 : single2(children3.filter(record31).filter((section2) => section2.nv_label === sectionKey));
  const reused = existing !== void 0, section = existing ?? sectionTemplate(templateId, resources3, nextId);
  if (!reused && sectionKey !== null)
    section.nv_label = sectionKey;
  const columns = [];
  walk2(section, (control) => {
    if (typeof control.nv_label === "string" && ["content_card_wrapper", "content_card_60_wrapper", "content_card_40_wrapper"].includes(control.nv_label))
      columns.push(control);
    return false;
  });
  requireFormMutation(requested.length === columns.length, `contents must contain exactly ${columns.length} item(s) for the selected section template. (Parameter 'contents')`);
  if (requested.some((content2) => content2 !== null && content2.controls.length > 0)) {
    const path = "schemas/control/key-controls.json", keys = resource7(resources3, path, `Required control resource '${path}' was not found.`);
    requireFormMutation(keys !== null, `Key control list '${path}' must contain a JSON array.`);
    for (const rawKey of array4(keys)) {
      const key2 = nativeFormNodeString(rawKey);
      requireFormMutation(key2 !== null, `Key control list '${path}' contains an invalid type.`);
      requireFormMutation(hasNativeFormText(key2) && !/[\\/]/.test(key2) && ![".", ".."].includes(key2), `'${key2}' is not a valid control type.`);
    }
  }
  const contentAreaIds = [], direct2 = [], controlIds2 = [], requests = [];
  const buildContext = { ...context3, definition: object17(value3) };
  for (let columnIndex = 0; columnIndex < columns.length; columnIndex++) {
    const column2 = columns[columnIndex], columnContent = requested[columnIndex];
    configureHeader(column2, columnContent);
    const area = find3(column2, "nv_label", "section_content_area");
    requireFormMutation(area, "Section column must contain a section content area.");
    const areaId = id2(area, "Workflow form section content area");
    contentAreaIds.push(areaId);
    let parent = area, parentId3 = areaId, gridColumns = null;
    const onlyControl = columnContent?.controls.length === 1 ? elementObject(columnContent.controls[0]) : void 0;
    const ownGrid = onlyControl !== void 0 && Object.hasOwn(onlyControl, "type") && elementString(onlyControl.type) === "flex_grid";
    if (templateId === "1-column" && columnContent !== null && columnContent.controls.length > 0 && !ownGrid) {
      gridColumns = columnContent.controls.length > 8 ? 3 : 2;
      let grid = reused && area.children != null ? single2(array4(area.children).filter(record31).filter((control) => control.type === "flex_grid")) : void 0;
      if (!grid) {
        grid = gridTemplate(gridColumns, resources3, nextId);
        requireFormMutation(grid.children != null, "Grid template must contain a children array.");
        array4(grid.children);
        array4(area.children).push(grid);
      }
      parent = grid;
      parentId3 = id2(grid, "Workflow form grid");
    }
    requireFormMutation(parent.children != null, "Section control parent must contain a children array.");
    const target6 = array4(parent.children);
    for (let index4 = 0; index4 < (columnContent?.controls.length ?? 0); index4++) {
      const raw3 = elementObject(columnContent.controls[index4]), hasField = hasNativeFormText(raw3.field);
      let label = hasNativeFormText(raw3.nv_label) ? trimNativeFormText(raw3.nv_label) : null;
      if (hasField) {
        requireFormMutation(context3.trustedListFields, "A workflow form list field requires a datalist Context Frame.");
        label = "field_" + resolveDataListFormField(context3.trustedListFields, raw3.field).FieldName;
      }
      if (reused && label !== null) {
        const found = find3(section, "nv_label", label);
        if (found) {
          controlIds2.push(id2(found, "Existing workflow form control"));
          continue;
        }
      }
      requireFormMutation(!reused || label !== null, "A resumable section requires every retried control to specify nv_label. (Parameter 'contents')");
      if (gridColumns !== null && !hasField)
        requireFormMutation(hasNativeFormText(raw3.type), "Each control must specify a non-empty type. (Parameter 'control')");
      const oneRow = gridColumns !== null && (hasField || ["list", "collection", "comments", "kanban", "table-v2", "textarea", "richtext"].includes(trimNativeFormText(raw3.type)));
      const field3 = fieldControl2(raw3, context3.trustedListFields, nextId, oneRow);
      if (field3) {
        target6.push(field3);
        const controlId = id2(field3, "Workflow form list field control");
        direct2.push({ ParentControlId: parentId3, DisplayIndex: index4, Id: controlId });
        controlIds2.push(controlId);
        continue;
      }
      const built = await buildFormControlWithIdAllocator(raw3, index4, { Kind: "parent", Id: parentId3 }, parentId3, oneRow, resources3, nextId, buildContext, typeof parent.type === "string" ? parent.type : null);
      if (built.directControl) {
        target6.push(built.directControl);
        requireFormMutation(built.directControlId !== null, "Direct control build did not return an ID.");
        direct2.push({ ParentControlId: parentId3, DisplayIndex: index4, Id: built.directControlId });
        controlIds2.push(built.directControlId);
      }
      requests.push(...built.requests);
    }
  }
  requireFormMutation(reused || children3.length > 0, "Workflow form content container must contain a trailing standard item.");
  if (!reused)
    children3.splice(content ? children3.length - 1 : index3, 0, section);
  let sectionId;
  try {
    sectionId = id2(section, "Workflow form section");
  } catch (error2) {
    return { definition: definition2, requests, error: { message: error2.message, after: requests.length ? "children" : "definition" } };
  }
  if (!requests.length)
    return { definition: definition2, requests, content: { sectionId, reused, ids: contentAreaIds, controlIds: controlIds2 } };
  return { definition: definition2, requests, state: {
    SectionId: sectionId,
    Reused: reused,
    ContentAreaIds: contentAreaIds,
    Direct: direct2,
    ExistingControlIds: controlIds2,
    DelegatedControlCount: requests.length
  } };
}

// dist/core/domains/workflow/form-state.js
var record32 = (value3) => value3 != null && typeof value3 === "object" && !Array.isArray(value3);
function project(value3) {
  requireFormMutation(record32(value3), "Every form child must be a control object.");
  const id11 = typeof value3.id === "string" && value3.id.trim() ? value3.id : void 0;
  const type3 = typeof value3.type === "string" && value3.type.trim() ? value3.type : void 0;
  requireFormMutation(id11, "Form object must contain a non-empty id.");
  requireFormMutation(type3, "Form object must contain a non-empty type.");
  return { id: id11, type: type3, label: value3.label ?? null, nv_label: value3.nv_label ?? null, children: Array.isArray(value3.children) ? value3.children.map(project) : [] };
}
function result(definition2) {
  requireFormMutation(record32(definition2.formdef) && Array.isArray(definition2.formdef.children), "Workflow Form must contain a children array.");
  return { definition: definition2, content: { initialized: true, title: definition2.title, formType: definition2.type, controls: definition2.formdef.children.map(project) } };
}
function initializeWorkflowForm({ ids, ...input2 }) {
  return initializeWorkflowFormWithIdAllocator(input2, formIdAllocator(ids));
}
function initializeWorkflowFormWithIdAllocator(input2, nextId) {
  const name = text(input2.name, "formName").trim();
  requireFormMutation([1, 2, 5].includes(input2.type), "Form type must be 1 (request), 2 (task), or 5 (print).");
  if (input2.reservedId != null && input2.existing != null) {
    const definition3 = structuredClone(object(input2.existing, "form"));
    requireFormMutation(definition3.id === input2.reservedId && record32(definition3.formdef) && Array.isArray(definition3.formdef.children), "Reserved Form state has an invalid identity or structure.");
    return result(definition3);
  }
  const file2 = input2.sampleFile?.trim() || "default.json";
  requireFormMutation(!/[\\/]/.test(file2) && file2 !== "." && file2 !== "..", "sampleFile must be a file name in samples/workflow/form.");
  const path = `samples/workflow/form/${file2}`, definition2 = structuredClone(object(JSON.parse(requireFixedResource(input2.resources, path, "Sample").content), path));
  requireFormMutation(record32(definition2.formdef), `Workflow form sample '${file2}' must contain a formdef object.`);
  if (input2.reservedId == null)
    regenerateFormSampleIds(definition2, nextId);
  else {
    let collect2 = function(value3) {
      if (Array.isArray(value3)) {
        value3.forEach(collect2);
        return;
      }
      if (!record32(value3))
        return;
      if (typeof value3.id === "string" && !ids.has(value3.id))
        ids.set(value3.id, nextId());
      Object.values(value3).forEach(collect2);
    }, rewrite = function(value3) {
      if (Array.isArray(value3)) {
        value3.forEach((child2, index3) => {
          if (typeof child2 === "string" && ids.has(child2))
            value3[index3] = ids.get(child2);
          else
            rewrite(child2);
        });
        return;
      }
      if (!record32(value3))
        return;
      for (const [key2, child2] of Object.entries(value3))
        if (typeof child2 === "string" && ids.has(child2))
          value3[key2] = ids.get(child2);
        else
          rewrite(child2);
    };
    const ids = /* @__PURE__ */ new Map();
    collect2(definition2);
    if (typeof definition2.id === "string")
      ids.set(definition2.id, input2.reservedId);
    rewrite(definition2);
    definition2.id = input2.reservedId;
  }
  const titles = /* @__PURE__ */ new Map([["page_title_text", name], ["page_title_description", input2.description?.trim() ?? ""]]);
  function headings(value3) {
    if (Array.isArray(value3)) {
      value3.forEach(headings);
      return;
    }
    if (!record32(value3))
      return;
    const label = typeof value3.nv_label === "string" ? value3.nv_label : void 0, heading = label === void 0 ? void 0 : titles.get(label);
    if (heading !== void 0) {
      if (record32(value3.attrs) && record32(value3.attrs.headc) && record32(value3.attrs.headc.title))
        value3.attrs.headc.title.value = heading;
      titles.delete(label);
    }
    if (Array.isArray(value3.children))
      headings(value3.children);
  }
  headings(definition2.formdef);
  definition2.type = input2.type;
  definition2.title = name;
  definition2.formdef.pagetype = input2.type;
  definition2.formdef.title = name;
  return result(definition2);
}

// dist/core/domains/workflow/designer-lint.js
var record33 = (value3) => value3 !== void 0 && value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var rows3 = (value3) => Array.isArray(value3) ? value3 : [];
var nonempty8 = (value3) => typeof value3 === "string" && value3.trim().length > 0;
var stencil2 = (node3) => record33(node3) && record33(node3.stencil) && nonempty8(node3.stencil.id) ? node3.stencil.id : null;
var escape4 = (key2) => key2.replaceAll("~", "~0").replaceAll("/", "~1");
function lintApprovalDesignerGraph(graph, context3 = {}) {
  const { variables: variables6, fieldNamesByNodeId, pageTypesById } = context3;
  assertJson(graph);
  const diagnostics = [];
  const registry2 = record33(variables6) && Array.isArray(variables6.basic) ? new Set(variables6.basic.filter(record33).map((value3) => value3.id)) : void 0;
  const rootById = new Map(graph.filter(record33).map((node3) => [node3.id, node3]));
  const flowTargets = /* @__PURE__ */ new Map();
  for (const node3 of graph) {
    if (!record33(node3) || stencil2(node3) !== "SequenceFlow" || !record33(node3.source) || !record33(node3.target) || !record33(node3.properties) || node3.properties.name !== "body")
      continue;
    if (!nonempty8(node3.source.id) || !nonempty8(node3.target.id))
      continue;
    const targets = flowTargets.get(node3.source.id) ?? /* @__PURE__ */ new Set();
    targets.add(node3.target.id);
    flowTargets.set(node3.source.id, targets);
  }
  const seen = /* @__PURE__ */ new Set();
  const nodeTypeCounts = /* @__PURE__ */ new Map();
  const checkedContentListNodeIds = [];
  function check(item3, nodeIndex, path) {
    const node3 = record33(item3) ? item3 : {}, nodeType = stencil2(item3);
    const nodeId = nonempty8(node3.id) ? node3.id : null;
    const report2 = (pointer2, expected2, actual, hint, severity = "error") => {
      diagnostics.push({
        nodeIndex,
        nodeId,
        nodeType,
        path: pointer2,
        expected: expected2,
        severity,
        hint,
        actual: actual === void 0 ? "missing" : actual !== null && typeof actual === "object" ? Array.isArray(actual) ? "array" : "object" : typeof actual === "string" ? actual.slice(0, 256) : actual
      });
    };
    const propertyPath2 = path + "/properties";
    const props = record33(node3.properties) ? node3.properties : {};
    if (nodeType)
      nodeTypeCounts.set(nodeType, (nodeTypeCounts.get(nodeType) ?? 0) + 1);
    else
      report2(path + "/stencil/id", "node type", void 0, "Use the stencil.id from the Designer definition.");
    if (!nodeId || seen.has(nodeId))
      report2(path + "/id", "unique node ID", node3.id, "Use unique IDs across the graph and LoopBody children.");
    if (nodeId)
      seen.add(nodeId);
    if (pageTypesById && ["StartNoneEvent", "MultiAssignmentTask", "CandidateTask"].includes(nodeType ?? "") && nonempty8(props.taskurl)) {
      const pageType = nodeType === "StartNoneEvent" ? 1 : 2;
      if (pageTypesById.get(props.taskurl.trim().toLowerCase()) !== pageType)
        report2(propertyPath2 + "/taskurl", `ID of a prepared form of type ${pageType}`, props.taskurl, "Set the matching form ID explicitly or update the node binding.");
    }
    if (nodeType === "Loop") {
      const ref = node3.bodyRef;
      const body2 = nonempty8(ref) ? rootById.get(ref) : void 0;
      if (!body2 || stencil2(body2) !== "LoopBody") {
        report2(path + "/bodyRef", "top-level LoopBody ID", node3.bodyRef, "Set bodyRef on the Loop node itself.");
      } else if (nodeId && !flowTargets.get(nodeId)?.has(ref)) {
        report2(path + "/bodyRef", "Loop → LoopBody SequenceFlow named body", node3.bodyRef, "Add a top-level SequenceFlow from this Loop to its paired LoopBody with properties.name set to body.", "warning");
      }
    }
    if (nodeType === "LoopBody" && !rows3(node3.children).length)
      report2(path + "/children", "nonempty array of nodes and SequenceFlows", node3.children, "Place the loop contents in LoopBody.children.");
    function checkChoice(value3, pointer2, choices) {
      if (typeof value3 !== "string" || !choices.includes(value3))
        report2(pointer2, choices.join(" | "), value3, "Use the wire value from the node Schema.");
    }
    if (nodeType === "GenerateDocument") {
      checkChoice(props.generateType, propertyPath2 + "/generateType", ["pdf", "word"]);
      if (record33(props.saveToVariable))
        checkChoice(props.saveToVariable.prefix, propertyPath2 + "/saveToVariable/prefix", ["__variables_"]);
    }
    if (nodeType === "QueryData" && record33(props.result))
      checkChoice(props.result.type, propertyPath2 + "/result/type", ["single", "multiple"]);
    if (nodeType === "ContentList") {
      checkChoice(props.type, propertyPath2 + "/type", ["add", "edit", "remove"]);
      if (props.listtype !== void 0)
        checkChoice(props.listtype, propertyPath2 + "/listtype", ["current", "select"]);
      const fieldValue = nodeId && fieldNamesByNodeId && Object.hasOwn(fieldNamesByNodeId, nodeId) ? fieldNamesByNodeId[nodeId] : void 0;
      if (nodeId && Array.isArray(fieldValue)) {
        checkedContentListNodeIds.push(nodeId);
        const fields2 = new Set(fieldValue);
        rows3(props.listdatas).forEach((entry, i) => {
          if (record33(entry) && (!nonempty8(entry.Columns) || !fields2.has(entry.Columns)))
            report2(`${propertyPath2}/listdatas/${i}/Columns`, "FieldName from the target list", entry.Columns, "Use a FieldName from the target list metadata, including its original casing.");
        });
      }
    }
    function inspect(value3, pointer2, inArray = false) {
      if (Array.isArray(value3)) {
        value3.forEach((child2, i) => inspect(child2, pointer2 + "/" + i, true));
      } else if (record33(value3)) {
        if (value3.type === "expr" && nonempty8(value3.exprType)) {
          if ((inArray || nodeType === "GenerateDocument" && /^\/templateFiles\/\d+\/fields\/\d+\/value\/value$/.test(pointer2.slice(propertyPath2.length))) && !nonempty8(value3.name))
            report2(pointer2 + "/name", "expression display name", value3.name, "Copy the canonical display name from the Formula resource or the source Designer expression.");
          if (!nonempty8(value3.valueType))
            report2(pointer2 + "/valueType", "nonempty expression value type", value3.valueType, "Copy the type from the referenced variable or field.");
          if (value3.exprType === "variable" && registry2 && (!nonempty8(value3.id) || !registry2.has(value3.id)))
            report2(pointer2 + "/id", "variables.basic ID", value3.id, "Bind the expression to a declared Workflow variable.");
        }
        for (const [key2, child2] of Object.entries(value3))
          inspect(child2, pointer2 + "/" + escape4(key2));
      }
    }
    inspect(props, propertyPath2);
    rows3(node3.children).forEach((child2, i) => check(child2, nodeIndex, `${path}/children/${i}`));
  }
  graph.forEach((node3, i) => check(node3, i, "/childshapes/" + i));
  return {
    valid: diagnostics.every((issue4) => issue4.severity !== "error"),
    diagnostics,
    nodeTypeCounts: Object.fromEntries(nodeTypeCounts),
    coverage: { variables: registry2 !== void 0, checkedContentListNodeIds }
  };
}

// dist/core/domains/form/native-control-tool-support.js
var NativeControlOperationKind;
(function(NativeControlOperationKind2) {
  NativeControlOperationKind2[NativeControlOperationKind2["Create"] = 0] = "Create";
  NativeControlOperationKind2[NativeControlOperationKind2["Update"] = 1] = "Update";
})(NativeControlOperationKind || (NativeControlOperationKind = {}));
function invalidData(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function createNativeControlToolDeviceValue(value3) {
  return new NativeJsonDomArray([null, nativeListObject(value3).deepClone()]);
}
function visitNativeControlToolTree(root2, depth, visitor) {
  if (depth > 20)
    invalidData("A control subtree cannot exceed 20 nested children levels.");
  nativeListObject(visitor)(root2);
  if (nativeListObject(root2).get("children") === null)
    return;
  const children3 = root2.get("children")?.asArray() ?? invalidData("A control children property must be an array.");
  for (const child2 of children3)
    visitNativeControlToolTree(child2?.asObject() ?? invalidData("A control child must be an object."), depth + 1 | 0, visitor);
}
function validateNativeControlToolExistingRoot(control, operation) {
  const id11 = nativeListObject(control).get("id")?.getValue(nativeJsonDomTypes.string) ?? invalidData("Existing control must contain id.");
  if (id11 !== nativeListObject(operation).TargetControlId)
    invalidData("Existing control id does not match targetControlId.");
  if ((control.get("type")?.getValue(nativeJsonDomTypes.string) ?? null) !== operation.ControlType)
    invalidData("Existing control type does not match controlType.");
}

// dist/core/domains/form/native-sublist-configuration.js
function throwNativeSublistArgument(message2, parameter) {
  throw new NativeChildRuntimeError("ArgumentException", parameter === void 0 ? message2 : `${message2} (Parameter '${parameter}')`, null, parameter ?? null);
}
function throwNativeSublistInvalidData(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeSublistFieldReference = class {
  Id;
  Name;
  Type;
  ControlId;
  ControlType;
  constructor(Id, Name, Type, ControlId, ControlType) {
    this.Id = Id;
    this.Name = Name;
    this.Type = Type;
    this.ControlId = ControlId;
    this.ControlType = ControlType;
  }
};
var NativeSublistFieldControlMapping = class {
  Default;
  Allowed;
  constructor(Default, Allowed) {
    this.Default = Default;
    this.Allowed = Allowed;
  }
};
var nativeSublistFieldReferenceJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.SublistConfigureTool+FieldReference",
  constructorParameters: true,
  members: ["Id", "Name", "Type", "ControlId", "ControlType"].map((name) => ({ name, type: { kind: "string" } }))
};
var nativeSublistFieldControlMappingJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.SublistConfigureTool+FieldControlMapping",
  constructorParameters: true,
  members: [{ name: "Default", type: { kind: "string" } }, { name: "Allowed", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: { kind: "string" } } }]
};
var nativeSublistFieldControlMappings = /* @__PURE__ */ new Map([
  ["text", new NativeSublistFieldControlMapping("input", ["input", "textarea", "richtext", "radio", "checkbox", "hyperlink", "rate", "calculated"])],
  ["number", new NativeSublistFieldControlMapping("input_number", ["input_number", "percent", "currency", "rate", "calculated"])],
  ["boolean", new NativeSublistFieldControlMapping("switch", ["switch", "calculated"])],
  ["date", new NativeSublistFieldControlMapping("datepicker", ["datepicker", "time", "calculated"])],
  ["metadata", new NativeSublistFieldControlMapping("metadata", ["metadata", "calculated"])],
  ["mutiple-metadata", new NativeSublistFieldControlMapping("mutiple-metadata", ["mutiple-metadata", "calculated"])],
  ["user", new NativeSublistFieldControlMapping("identity-picker", ["identity-picker", "calculated"])],
  ["costcenter", new NativeSublistFieldControlMapping("cost-center-picker", ["cost-center-picker", "calculated"])],
  ["groupselect", new NativeSublistFieldControlMapping("organization-picker", ["organization-picker", "calculated"])],
  ["location", new NativeSublistFieldControlMapping("location-picker", ["location-picker", "calculated"])],
  ["file", new NativeSublistFieldControlMapping("file-upload", ["file-upload", "calculated"])],
  ["lookup", new NativeSublistFieldControlMapping("lookup", ["lookup", "calculated"])],
  ["img", new NativeSublistFieldControlMapping("icon-upload", ["icon-upload", "signer", "calculated"])],
  ["signature", new NativeSublistFieldControlMapping("signer", ["signer"])],
  ["vacation", new NativeSublistFieldControlMapping("vacation", ["vacation"])]
]);
var nativeSublistSupportedFieldTypes = [...nativeSublistFieldControlMappings.keys()];
var nativeSublistSupportedControlTypes = [...new Set([...nativeSublistFieldControlMappings.values()].flatMap((mapping2) => [...nativeListObject(mapping2.Allowed)]))];
function readNativeSublistString(value3, name) {
  return value3.valueKind === "String" && !isBuilderWhitespace(value3.getString() ?? "") ? trimBuilderWhitespace(nativeListObject(value3.getString())) : throwNativeSublistArgument(`${name} must be a non-empty string.`);
}
function readRequiredNativeSublistString(source3, name) {
  const value3 = source3.tryGetProperty(name);
  return value3 !== void 0 ? readNativeSublistString(value3, name) : throwNativeSublistArgument(`${name} is required.`);
}
function readRequiredNativeSublistNodeString(source3, name) {
  const value3 = nativeListObject(source3).get(name)?.getValue(nativeJsonDomTypes.string);
  return value3 != null && value3.length > 0 ? value3 : throwNativeSublistInvalidData(`Sublist must contain non-empty '${name}'.`);
}
function readNativeSublistEnum(value3, name, allowed2) {
  const candidate2 = readNativeSublistString(value3, name);
  return nativeListObject(allowed2).includes(candidate2) ? candidate2 : throwNativeSublistArgument(`${name} must be one of: ${allowed2.map((value4) => value4 ?? "").join(", ")}.`);
}
function nativeSublistDeviceValue(value3) {
  return createNativeControlToolDeviceValue(nativeListObject(NativeJsonDomValue.create(value3, nativeJsonDomTypes.boolean)));
}
function resolveNativeSublistFieldControlType(fieldType2, field3) {
  if (fieldType2 == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
  const mapping2 = nativeSublistFieldControlMappings.get(fieldType2);
  if (mapping2 === void 0)
    throw new NativeChildRuntimeError("KeyNotFoundException", `The given key '${fieldType2}' was not present in the dictionary.`);
  const requested = field3.tryGetProperty("controlType");
  if (requested === void 0)
    return mapping2.Default;
  const controlType2 = readNativeSublistString(requested, "field.controlType");
  if (!nativeListObject(mapping2.Allowed).includes(controlType2))
    throwNativeSublistArgument(`Control type '${controlType2}' is not supported for Sublist field type '${fieldType2}'.`);
  return controlType2;
}
function getNativeSublistFieldDescriptorError(requestedFields, formatInt32) {
  if (requestedFields.valueKind !== "Array" || requestedFields.getArrayLength() === 0)
    return "fields must be a non-empty array. Each item must contain the exact existing listref field id, name, and type.";
  let index3 = 0;
  for (const field3 of requestedFields.enumerateArray()) {
    if (field3.valueKind !== "Object")
      return `fields[${formatInt32(index3)}] must be an object with id, name, and type.`;
    for (const requiredProperty of ["id", "name", "type"]) {
      const property7 = field3.tryGetProperty(requiredProperty);
      if (property7 === void 0 || property7.valueKind !== "String" || isBuilderWhitespace(property7.getString() ?? ""))
        return `fields[${formatInt32(index3)}].${requiredProperty} is required and must be a non-empty string. Use the exact existing listref field ID for id; do not substitute its label, fieldId, or controlType.`;
    }
    index3 = index3 + 1 | 0;
  }
  return null;
}

// dist/core/domains/workflow/standard-sublist.js
var standaloneFieldTypes = /* @__PURE__ */ new Set(["text", "number", "boolean", "date", "file"]);
function buildStandardWorkflowSublist(configuration2, variables6, resources3, nextId) {
  const input2 = exact(configuration2, ["binding", "label"], ["readonly"], "sublist");
  const binding3 = text(input2.binding, "sublist.binding");
  const label = text(input2.label, "sublist.label");
  requireValue(input2.readonly === void 0 || typeof input2.readonly === "boolean", "InvalidSublistReadonly", binding3);
  const variable5 = variables6.basic.find((entry) => entry.id === binding3 && entry.type === "list");
  const reference = variable5 && variables6.listref.find((entry) => entry.id === variable5.value);
  requireValue(reference && reference.fields.length > 0 && reference.fields.length <= 50, "WorkflowSublistBindingRequired", binding3);
  const readonly = input2.readonly === true;
  const control = initializeFormControlWithIdAllocator("list", resources3, nextId);
  const id11 = text(control.id, "sublist.id");
  Object.assign(control, { binding: binding3, label, readonly, displayLabel: [null, true] });
  const attrs = object(control.attrs, "sublist.attrs");
  const listFields = reference.fields.map((field3) => {
    const controlType2 = nativeSublistFieldControlMappings.get(field3.type)?.Default;
    requireValue(controlType2 && standaloneFieldTypes.has(field3.type), "WorkflowSublistFieldRequiresDedicatedConfiguration", field3.id);
    const editor = initializeFormControlWithIdAllocator(controlType2, resources3, nextId);
    Object.assign(editor, { binding: field3.id, label: field3.name, readonly });
    Object.assign(object(editor.attrs, "sublist.editor.attrs"), {
      list_field: true,
      list_field_binding: binding3,
      list_control_id: id11
    });
    const result3 = validateCompactControlSubtree(editor, { resources: resources3 });
    requireValue(result3.valid, "WorkflowSublistEditorInvalid", `${field3.id}: ${result3.issues.map((issue4) => issue4.message).join(", ")}`);
    return { idx: nextId(), id: field3.id, name: field3.name, type: field3.type, editable: !readonly, control: editor };
  });
  Object.assign(attrs, {
    "list-pattern": "standard",
    "list-fields": listFields,
    "list-variables": listFields.map(({ control: editor, ...metadata5 }) => metadata5),
    list_row_disable_add: readonly,
    list_row_disable_remove: readonly
  });
  return control;
}

// dist/core/domains/workflow/local-draft.js
var guid = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
var optionalText = (value3, path) => value3 === void 0 ? void 0 : text(value3, path);
async function prepareLocalApprovalWorkflow(input2, resources3, nextId, compileComponent) {
  assertJson(input2);
  const { workflow: workflow4, variables: variables6, forms, childshapes, graphMode, approvalSteps } = exact(input2, ["workflow", "variables", "forms"], ["childshapes", "graphMode", "approvalSteps"], "workflowInput");
  requireValue(approvalSteps === void 0 || childshapes === void 0 && graphMode !== "designer", "InvalidWorkflowGraphMode", "workflowInput.approvalSteps");
  requireValue(graphMode === void 0 || graphMode === "builder" || graphMode === "designer", "InvalidWorkflowGraphMode", "workflowInput.graphMode");
  const designer = graphMode === "designer";
  requireValue(!designer || childshapes !== void 0, "InvalidWorkflowGraph", "workflowInput.childshapes");
  const metadata5 = exact(workflow4, ["key", "name", "description", "workflowType"], [], "workflowInput.workflow");
  requireValue(metadata5.workflowType === 2, "InvalidWorkflowType", "workflowInput.workflow.workflowType");
  requireValue(typeof metadata5.description === "string", "InvalidString", "workflowInput.workflow.description");
  const legacyVariables = designer ? object(variables6, "workflowInput.variables") : void 0;
  const inputVariables = legacyVariables && !Object.hasOwn(legacyVariables, "tempVars") ? { ...legacyVariables, tempVars: [] } : variables6;
  const root2 = initializeWorkflowDefinition({
    workflow: { key: text(metadata5.key, "workflow.key"), name: text(metadata5.name, "workflow.name"), description: metadata5.description, workflowType: 2 },
    variables: inputVariables
  }, resources3);
  const registry2 = root2.definitionJson.variables;
  const variableLabels = new Map(registry2.basic.map((variable5) => [variable5.id, variable5.name]));
  requireValue(Array.isArray(forms) && forms.length >= (designer ? 1 : 2) && forms.length <= 64, "WorkflowApprovalFormsRequired", "workflowInput.forms");
  requireValue(childshapes === void 0 || Array.isArray(childshapes) && childshapes.length > 0, "InvalidWorkflowGraph", "workflowInput.childshapes");
  const pages = [];
  const omittedControls = [];
  const omissionKeys = /* @__PURE__ */ new Set();
  const reservedIds = /* @__PURE__ */ new Set();
  const formInputs = forms.map((entry, index3) => {
    const path = "workflowInput.forms[" + index3 + "]";
    const { id: id11, name, type: type3, sampleFile, description, sections, copyFrom } = exact(entry, ["name", "type"], ["id", "description", "sampleFile", "sections", "copyFrom"], path);
    requireValue(type3 === 1 || type3 === 2 || type3 === 5, "InvalidWorkflowFormType", path + ".type");
    const formId = id11 === void 0 ? nextId() : text(id11, path + ".id");
    requireValue(guid.test(formId) && !reservedIds.has(formId.toLowerCase()), "InvalidWorkflowFormId", path + ".id");
    reservedIds.add(formId.toLowerCase());
    requireValue(sections === void 0 || Array.isArray(sections) && sections.length <= 64, "InvalidWorkflowFormSections", path + ".sections");
    requireValue(description === void 0 || typeof description === "string", "InvalidString", path + ".description");
    requireValue(copyFrom === void 0 || type3 !== 1 && sampleFile === void 0 && description === void 0, "WorkflowFormCopyConflict", path);
    return {
      path,
      formId,
      name: text(name, path + ".name"),
      type: type3,
      description: description ?? "",
      sampleFile: optionalText(sampleFile, path + ".sampleFile"),
      copyFrom: optionalText(copyFrom, path + ".copyFrom"),
      sections: sections ?? []
    };
  });
  requireValue(formInputs.filter((form4) => form4.type === 1).length === 1 && (designer || formInputs.some((form4) => form4.type === 2)), "WorkflowApprovalFormsRequired", designer ? "provide one request form" : "provide one request form and at least one task form");
  for (const form4 of formInputs) {
    let definition2;
    if (form4.copyFrom !== void 0) {
      const source3 = pages.find((page2) => page2.id === form4.copyFrom);
      requireValue(source3 && form4.type !== 1, "WorkflowFormCopySourceRequired", form4.path + ".copyFrom");
      const copied = copyWorkflowForm(source3, form4.name.trim(), form4.type, form4.formId);
      assertJson(copied);
      definition2 = copied;
    } else {
      definition2 = initializeWorkflowFormWithIdAllocator({
        name: form4.name,
        type: form4.type,
        description: form4.description,
        reservedId: form4.formId,
        sampleFile: form4.sampleFile ?? null,
        resources: resources3
      }, nextId).definition;
    }
    const sectionKeys = /* @__PURE__ */ new Set();
    for (const rawSection of form4.sections) {
      const { templateId, sectionKey, contents } = exact(rawSection, ["templateId", "contents"], ["sectionKey"], form4.path + ".sections");
      assertJson(contents);
      const key2 = optionalText(sectionKey, form4.path + ".sectionKey") ?? null;
      requireValue(key2 === null || !sectionKeys.has(key2), "DuplicateWorkflowFormSection", form4.path + ".sectionKey");
      if (key2 !== null)
        sectionKeys.add(key2);
      const checked = checkSectionInput(contents, form4.path, registry2);
      omittedControls.push(...checked.omitted.map((item3) => ({ formName: form4.name, ...item3 })));
      const prepared = await prepareFormSectionWithIdAllocator(definition2, text(templateId, form4.path + ".templateId"), checked.contents, key2, resources3, nextId, {
        workflowContext: { kind: "workflow", workflowVariables: registry2 },
        variableLabels,
        compileComponent,
        buildStandardSublist: (configuration2) => buildStandardWorkflowSublist(configuration2, registry2, resources3, nextId)
      });
      requireValue(!prepared.error, "WorkflowFormConstructionFailed", prepared.error?.message ?? form4.path);
      definition2 = prepared.definition;
      for (const request of prepared.requests) {
        const placement3 = request.resumeData;
        const controlType2 = placement3.Type ?? "unknown";
        const omissionKey = placement3.Kind === "property" ? placement3.ControlId ?? placement3.NvLabel ?? `${placement3.ParentControlId}:${placement3.DisplayIndex}` : `${placement3.ParentControlId}:${placement3.DisplayIndex}:${placement3.NvLabel ?? ""}`;
        const uniqueOmissionKey = `${form4.formId}:${omissionKey}:${controlType2}`;
        if (omissionKeys.has(uniqueOmissionKey))
          continue;
        omissionKeys.add(uniqueOmissionKey);
        omittedControls.push({
          formName: form4.name,
          controlType: controlType2,
          controlKey: placement3.NvLabel,
          requiredAgent: request.agentType,
          reason: `This local create path has no ${request.agentType} artifact handoff.`
        });
        if (placement3.Kind === "property" && placement3.ControlId !== null)
          removeControlById(definition2, placement3.ControlId);
      }
    }
    const validated = validateWorkflowFormDefinition(definition2, { resources: resources3 }, registry2);
    if (!validated.valid)
      throw new WorkflowFormValidationError(form4.formId, validated.issues);
    pages.push(validated.definition);
  }
  let graph = childshapes;
  if (approvalSteps !== void 0) {
    requireValue(Array.isArray(approvalSteps) && approvalSteps.length > 0 && approvalSteps.length <= 64, "InvalidApprovalSteps", "workflowInput.approvalSteps");
    const template = (type3) => JSON.parse(requireFixedResource(resources3, `samples/workflow/node/${type3}/default.json`, "Sample").content);
    const make = (type3) => {
      const node3 = template(type3), id11 = nextId();
      node3.id = id11;
      node3.resourceid = id11;
      delete node3.incoming;
      delete node3.outgoing;
      delete node3.source;
      delete node3.target;
      return node3;
    };
    const start = make("StartNoneEvent"), end = make("EndNoneEvent");
    start.properties.taskurl = pages.find((page2) => page2.type === 1).id;
    const tasks = approvalSteps.map((raw3, index3) => {
      const step = exact(raw3, ["name", "taskFormId", "assignments"], [], `approvalSteps[${index3}]`);
      const taskFormId = text(step.taskFormId, "taskFormId");
      requireValue(pages.some((page2) => page2.type === 2 && page2.id === taskFormId), "WorkflowTaskFormRequired", taskFormId);
      requireValue(Array.isArray(step.assignments) && step.assignments.length > 0, "WorkflowAssignmentRequired", `approvalSteps[${index3}]`);
      const task2 = make("MultiAssignmentTask");
      task2.properties.name = text(step.name, "name");
      task2.properties.taskurl = taskFormId;
      task2.properties.usertaskassignment = structuredClone(step.assignments);
      return task2;
    });
    const nodes2 = [start, ...tasks, end];
    nodes2.forEach((node3, index3) => {
      node3.position = { x: index3 * 200, y: 0 };
    });
    const refs2 = (node3) => ({ id: node3.id, resourceid: node3.resourceid });
    const routes = nodes2.slice(1).map((target6, index3) => {
      const source3 = nodes2[index3], route = make("SequenceFlow");
      source3.outgoing = [refs2(route)];
      target6.incoming = [refs2(route)];
      route.source = refs2(source3);
      route.target = refs2(target6);
      return route;
    });
    graph = [...nodes2, ...routes];
  }
  const body2 = {
    variables: registry2,
    pageurls: pages,
    childshapes: graph === void 0 ? [] : structuredClone(graph),
    workflowType: 2,
    graphver: 2
  };
  normalizeWorkflowAgentInputs(body2.childshapes, resources3);
  const lint = designer ? lintApprovalDesignerGraph(childshapes, {
    variables: registry2,
    pageTypesById: new Map(pages.map((page2) => [page2.id.toLowerCase(), page2.type]))
  }) : void 0;
  if (lint && !lint.valid)
    throw new WorkflowGraphValidationError("WorkflowDesignerLintFailed", lint.diagnostics, "The supplied Designer graph failed local lint checks.");
  const definitionJson = graph === void 0 || designer ? body2 : withSequentialApprovalLayoutIfMissing(body2);
  if (graph === void 0 || designer)
    validateWorkflowForms(pages, registry2, false, { resources: resources3 });
  else
    validateFinalizedApprovalDefinitionStages(definitionJson, { resources: resources3 }, createWorkflowDefinitionValidationContext(definitionJson, { resources: resources3 }));
  return deepFreeze({
    definition: { ...root2, definitionJson },
    validation: {
      formsValidated: true,
      graphValidated: graph !== void 0 && !designer,
      requestedControlsComplete: omittedControls.length === 0,
      ...lint ? { designerLint: lint, productValidation: "Unknown" } : {}
    },
    nativeSubmit: false,
    formalIdentity: null,
    ...omittedControls.length ? { omittedControls } : {}
  });
}
function checkSectionInput(contents, path, variables6) {
  requireValue(Array.isArray(contents), "InvalidWorkflowFormSectionContents", path);
  const filtered = [], omitted = [];
  for (const [columnIndex, column2] of contents.entries()) {
    if (column2 === null) {
      filtered.push(null);
      continue;
    }
    const { controls: controls3, title, description } = exact(column2, ["controls"], ["title", "description"], path + ".contents");
    requireValue((title === void 0 || typeof title === "string") && (description === void 0 || typeof description === "string") && Array.isArray(controls3) && controls3.length <= 64, "InvalidWorkflowFormSectionContents", path);
    const supported = [];
    for (const rawControl of controls3) {
      const control = exact(rawControl, ["type"], ["properties", "requirement", "placeholder", "nv_label", "sublist", "componentSource", "title"], path + ".control");
      const type3 = canonicalFormControlType(text(control.type, path + ".control.type").trim());
      requireValue(control.sublist === void 0 || type3 === "list", "InvalidWorkflowSublistControl", path + ".control");
      if (isUnsupportedWorkflowFormControlType(type3)) {
        omitted.push({
          controlType: type3,
          controlKey: typeof control.nv_label === "string" ? control.nv_label : null,
          reason: "This control type is not supported on Workflow Forms."
        });
        continue;
      }
      const properties3 = control.properties;
      if (properties3 !== void 0) {
        requireValue(Array.isArray(properties3), "InvalidWorkflowFormControlProperties", path);
        for (const rawProperty of properties3) {
          const { path: pointer2, value: value3 } = exact(rawProperty, ["path", "value"], [], path + ".properties");
          requireValue(typeof pointer2 === "string" && !pointer2.split("/").some((part3) => ["__proto__", "prototype", "constructor"].includes(part3)), "UnsafeWorkflowFormProperty", path + ".properties");
          if (pointer2 === "/binding") {
            const binding3 = text(value3, path + ".control.binding");
            const registered = binding3.startsWith("__filter_") ? variables6.filter.some((variable5) => variable5.id === binding3.slice(9)) : binding3.startsWith("__temp_") ? variables6.tempVars.some((variable5) => variable5.id === binding3.slice(7)) : [...variables6.basic, ...variables6.listref].some((variable5) => variable5.id === binding3);
            requireValue(registered, "WorkflowFormVariableNotFound", path + ".control.binding");
          }
        }
      }
      if (type3 === "lookup" || type3 === "lookup-list")
        validateLookupControl(control, type3, path + `.contents[${columnIndex}]`, variables6);
      if (control.title !== void 0) {
        requireValue(type3 === "heading" && typeof control.title === "string" && control.requirement === void 0 && control.componentSource === void 0 && properties3 === void 0, "InvalidWorkflowHeading", path + ".control.title");
        supported.push({
          type: type3,
          ...typeof control.nv_label === "string" ? { nv_label: control.nv_label } : {},
          ...typeof control.placeholder === "string" ? { placeholder: control.placeholder } : {},
          properties: [{ path: "/attrs/headc/title/value", value: control.title }]
        });
        continue;
      }
      requireValue(control.componentSource === void 0 || type3 === "codein" && typeof control.componentSource === "string" && properties3 === void 0 && control.requirement === void 0, "InvalidWorkflowComponentSource", path + ".control");
      supported.push(rawControl);
    }
    const filteredColumn = { controls: supported };
    if (title !== void 0)
      filteredColumn.title = title;
    if (description !== void 0)
      filteredColumn.description = description;
    filtered.push(filteredColumn);
  }
  return { contents: filtered, omitted };
}
function controlProperty(control, pointer2) {
  if (!Array.isArray(control.properties))
    return void 0;
  const match2 = control.properties.find((value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3) && value3.path === pointer2 && Object.hasOwn(value3, "value"));
  return match2?.value;
}
function validateLookupControl(control, type3, path, variables6) {
  const binding3 = controlProperty(control, "/binding"), appId = controlProperty(control, "/attrs/appid");
  const listSetId = controlProperty(control, "/attrs/listsetid"), listId = controlProperty(control, "/attrs/listid");
  const listField = controlProperty(control, "/attrs/listfield");
  requireValue(typeof binding3 === "string" && typeof appId === "number" && Number.isInteger(appId) && appId > 0 && typeof listSetId === "string" && listSetId.length > 0 && typeof listId === "string" && typeof listField === "string" && listField.length > 0, "WorkflowFormLookupMetadataRequired", path + ".properties");
  const source3 = variables6.basic.find((variable5) => variable5.id === binding3);
  requireValue(source3?.type === "lookup" && source3.value !== void 0 && source3.value !== null && typeof source3.value === "object" && !Array.isArray(source3.value) && source3.value.ListID === listId, "WorkflowFormLookupBindingInvalid", path + ".properties");
  const reference = source3.value;
  requireValue(reference.AppID === appId && reference.ListSetID === listSetId, "WorkflowFormLookupBindingInvalid", path + ".properties");
  if (type3 === "lookup-list") {
    const additionList = controlProperty(control, "/attrs/addition-list");
    const receiving = variables6.basic.find((variable5) => variable5.id === additionList);
    requireValue(typeof additionList === "string" && receiving?.type === "list" && typeof receiving.value === "string" && variables6.listref.some((list8) => list8.id === receiving.value), "WorkflowFormLookupListBindingInvalid", path + ".properties");
  }
}
function removeControlById(root2, id11) {
  if (Array.isArray(root2)) {
    for (let index3 = root2.length - 1; index3 >= 0; index3--) {
      const item3 = root2[index3];
      if (item3 !== null && typeof item3 === "object" && !Array.isArray(item3) && item3.id === id11) {
        root2.splice(index3, 1);
        return true;
      }
      if (item3 !== null && typeof item3 === "object" && !Array.isArray(item3) && Array.isArray(item3.children) && removeControlById(item3.children, id11))
        return true;
    }
  } else if (root2 !== null && typeof root2 === "object") {
    for (const value3 of Object.values(root2))
      if (value3 !== null && typeof value3 === "object" && removeControlById(value3, id11))
        return true;
  }
  return false;
}

// dist/core/control-behavior.js
var visibility = ["hidden", "show"];
var presets = [...visibility, "set_background", "set_border_color", "set_font_color"];
var displayActions = Object.freeze({
  H: visibility,
  HR: [...visibility, "readonly", "editable"],
  HSC: [...visibility, "style_class"],
  HSDI: [...visibility, "style_class", "dynamic_icon"],
  C: presets,
  CR: [...presets, "readonly", "editable"]
});
var ordinal4 = (left, right) => left < right ? -1 : left > right ? 1 : 0;
var child = (value3, key2) => {
  if (value3 == null)
    return void 0;
  requireValue(typeof value3 === "object" && !Array.isArray(value3), "InvalidControlSchemaStructure", key2);
  return value3[key2];
};
var attributeProperties = (schema4) => child(child(child(schema4, "configurations"), "attrs"), "properties");
var displaySetting = (properties3) => child(properties3, "control_display") ?? child(properties3, "control_display_lite");
function inlineDeclaration(schema4) {
  const description = child(child(child(schema4, "configurations"), "children"), "description");
  if (typeof description !== "string" || !description.trimStart().startsWith("{"))
    return void 0;
  const properties3 = child(child(JSON.parse(description), "items"), "properties");
  return { types: child(child(properties3, "type"), "enum"), attrs: child(child(properties3, "attrs"), "properties") };
}
function readAllowedDynamicDisplayActions(properties3, inline = false) {
  const setting3 = displaySetting(properties3);
  if (child(setting3, inline ? "type" : "valueType") !== "array")
    return [];
  const profile = child(setting3, "displayRuleType");
  requireValue(profile == null || typeof profile === "string", "InvalidControlBehaviorMarker", "displayRuleType");
  return typeof profile === "string" && Object.hasOwn(displayActions, profile) ? [...displayActions[profile]] : [];
}
function readControlSchemaBehavior(schema4) {
  const controlTypes = child(schema4, "control_types");
  return Array.isArray(controlTypes) ? { controlTypes, allowedDynamicDisplayActions: readAllowedDynamicDisplayActions(attributeProperties(schema4)) } : void 0;
}
function readTargetControlBehavior(schema4, type3, ownerType) {
  const inline = type3 !== ownerType;
  const declaration = inline ? inlineDeclaration(schema4) : void 0;
  if (inline && (!Array.isArray(declaration?.types) || !declaration.types.includes(type3)))
    return void 0;
  const properties3 = inline ? declaration?.attrs : attributeProperties(schema4);
  const validation5 = child(properties3, "control_validation");
  return {
    allowedDynamicDisplayActions: readAllowedDynamicDisplayActions(properties3, inline),
    customValidation: child(validation5, inline ? "type" : "valueType") === "array" && child(validation5, "isControlValidation") === true
  };
}
function collectCapabilities(schemas, current) {
  const capabilities2 = /* @__PURE__ */ new Map();
  const add = (type3, properties3, inline = false) => {
    const actions2 = current ? readAllowedDynamicDisplayActions(properties3, inline) : [];
    const marker2 = current ? null : child(displaySetting(properties3), "displayRuleType");
    const validation5 = child(child(properties3, "control_validation"), "isControlValidation");
    requireValue(marker2 == null || typeof marker2 === "string", "InvalidControlBehaviorMarker", type3 + "/displayRuleType");
    requireValue(validation5 == null || typeof validation5 === "boolean", "InvalidControlBehaviorMarker", type3 + "/isControlValidation");
    if (!actions2.length && marker2 == null && validation5 !== true)
      return;
    const profile = current ? actions2.map((action2) => "`" + action2 + "`").join(", ") || "None" : marker2 ?? "N";
    capabilities2.set(type3, { profile, validation: validation5 === true });
  };
  for (const { type: type3, schema: schema4 } of schemas) {
    requireValue(typeof type3 === "string", "InvalidControlType", "type");
    requireValue(schema4 !== null && typeof schema4 === "object" && !Array.isArray(schema4), "InvalidControlSchemaStructure", type3);
    add(type3, attributeProperties(schema4));
    const declaration = inlineDeclaration(schema4);
    if (Array.isArray(declaration?.types)) {
      for (const inlineType of declaration.types)
        if (typeof inlineType === "string")
          add(inlineType, declaration.attrs, true);
    }
  }
  return capabilities2;
}
function generateControlBehaviorSummary(schemas, newline = "\n") {
  return renderControlBehaviorSummary(schemas, newline, false);
}
function generateCurrentControlBehaviorSummary(schemas, newline = "\n") {
  return renderControlBehaviorSummary(schemas, newline, true);
}
function renderControlBehaviorSummary(schemas, newline, current) {
  requireValue(newline === "\n" || newline === "\r\n", "InvalidNewline", "newline");
  const capabilities2 = collectCapabilities(schemas, current);
  const groups = /* @__PURE__ */ new Map();
  for (const [type3, capability] of [...capabilities2].sort(([a], [b]) => ordinal4(a, b))) {
    const key2 = JSON.stringify([capability.profile, capability.validation]);
    const group4 = groups.get(key2) ?? { capability, types: [] };
    group4.types.push(type3);
    groups.set(key2, group4);
  }
  let summary = "## Control capabilities derived from Schema markers\n\n" + (current ? "This snapshot lists the exact actions allowed by the control Schemas and rule tool. Custom validation still requires a nonempty binding.\n\n| Control types | Allowed dynamic display actions | Custom validation |\n| --- | --- | --- |\n" : "This snapshot summary is generated from the control Schemas, not maintained separately. Use it to resolve each target's displayRuleType and custom validation support during planning; the display type table above defines the exact allowed actions. Validation still requires a nonempty binding.\n\n| displayRuleType | Custom validation | Control types |\n| --- | --- | --- |\n");
  for (const { capability, types: types3 } of [...groups.values()].sort((a, b) => ordinal4(a.capability.profile, b.capability.profile) || Number(a.capability.validation) - Number(b.capability.validation))) {
    const labels2 = types3.map((type3) => "`" + type3 + "`").join(", "), validation5 = capability.validation ? "yes" : "no";
    summary += `| ${(current ? [labels2, capability.profile, validation5] : [capability.profile, validation5, labels2]).join(" | ")} |${newline}`;
  }
  return summary;
}

// dist/core/domains/form/control-rules/style.js
function project2(value3, path, strings10, scalars = []) {
  const result3 = {};
  const source3 = object(value3, path);
  for (const key2 of [...strings10, ...scalars]) {
    const entry = source3[key2];
    if (entry == null)
      continue;
    requireValue(typeof entry === "string" || scalars.includes(key2) && typeof entry === "number" && Number.isFinite(entry), "ControlRuleStyleValueInvalid", path + "/" + key2);
    result3[key2] = entry;
  }
  return result3;
}
function edges(value3, path) {
  const sides = ["top", "right", "bottom", "left"];
  exact(value3, [], sides, path);
  return project2(value3, path, [], sides);
}
function unit(value3, path) {
  requireValue(typeof value3 === "string", "ControlRuleStyleValueInvalid", path);
  return value3;
}
function devices(value3, path, slot) {
  const projectSlot = (entry, index3) => entry == null ? null : slot(entry, `${path}/${index3}`);
  if (Array.isArray(value3)) {
    requireValue(value3.length >= 2 && value3.length <= 4 && value3[0] === null, "ControlRuleStyleDeviceSlotsInvalid", path);
    return value3.map(projectSlot);
  }
  if (value3 !== null && typeof value3 === "object" && ["1", "2", "3"].some((key2) => Object.hasOwn(value3, key2))) {
    const map = exact(value3, [], ["1", "2", "3"], path);
    return Array.from({ length: Math.max(...Object.keys(map).map(Number)) + 1 }, (_, index3) => projectSlot(map[index3], index3));
  }
  return [null, slot(value3, path + "/1")];
}
function border(value3, path) {
  const slots = ["width", "widthu", "radius", "radiusUnit"];
  const source3 = exact(value3, [], ["type", "color", ...slots, "boxShadow"], path);
  const result3 = project2(source3, path, ["type", "color"]);
  if (result3.type !== void 0)
    requireValue(["99", "0", "1", "2", "3", "4", "5"].includes(result3.type), "ControlRuleStyleBorderInvalid", path + "/type");
  for (const key2 of slots)
    if (source3[key2] != null)
      result3[key2] = devices(source3[key2], path + "/" + key2, key2 === "width" || key2 === "radius" ? edges : unit);
  if (source3.boxShadow != null) {
    const shadow = path + "/boxShadow", scalars = ["x", "y", "blur", "spread"];
    exact(source3.boxShadow, [], ["color", ...scalars, "position"], shadow);
    result3.boxShadow = project2(source3.boxShadow, shadow, ["color", "position"], scalars);
  }
  return result3;
}
function state(value3, path) {
  const source3 = exact(value3, [], ["color", "bgcolor", "border"], path);
  return { ...project2(source3, path, ["color", "bgcolor"]), ...source3.border == null ? {} : { border: border(source3.border, path + "/border") } };
}
function serializeControlRuleStyle(value3) {
  const style = exact(value3, ["normal"], ["hover"], "actionStyle");
  return JSON.stringify({
    normal: state(style.normal, "actionStyle/normal"),
    ...style.hover == null ? {} : { hover: state(style.hover, "actionStyle/hover") }
  });
}

// dist/core/domains/form/control-rules/index.js
var display = "control_display";
var validation = "control_validation";
var actionName = "style_regulation_action";
var colorName = "style_regulation_action_color";
var actionParameters = {
  hidden: "none",
  show: "none",
  readonly: "none",
  editable: "none",
  set_background: "color",
  set_border_color: "color",
  set_font_color: "color",
  style_class: "style",
  dynamic_icon: "icon"
};
var persisted = (action2) => action2 === "style_class" || action2 === "dynamic_icon" ? action2 : `style_regulation_action_${action2}`;
var actionKinds = Object.keys(actionParameters);
var jsonObject = (value3, path) => object(value3, path);
var nonblank6 = (value3, path) => {
  requireValue(typeof value3 === "string" && !isBuilderWhitespace(value3), "ControlRuleTextRequired", path);
  return trimBuilderWhitespace(value3);
};
function visit(node3, consume, parent, depth = 0) {
  requireValue(depth <= 32, "ControlRuleTreeDepthExceeded", "children");
  consume(node3, parent);
  if (node3.children == null)
    return;
  requireValue(Array.isArray(node3.children), "ControlRuleChildrenInvalid", "children");
  for (const child2 of node3.children)
    if (child2 !== null)
      visit(jsonObject(child2, "children"), consume, node3, depth + 1);
}
function sublistFields(root2) {
  const fields2 = jsonObject(root2.attrs, "attrs")["list-fields"];
  requireValue(Array.isArray(fields2), "ControlRuleSublistFieldsInvalid", "attrs/list-fields");
  return fields2.filter((field3) => field3 !== null).map((field3) => jsonObject(field3, "attrs/list-fields"));
}
function sublistEditor(root2, key2) {
  const matches7 = sublistFields(root2).filter((field3) => field3.id === key2);
  requireValue(matches7.length === 1, "ControlRuleSublistFieldUnavailable", key2);
  return jsonObject(matches7[0].control, "attrs/list-fields/control");
}
function locateControlRuleTarget(value3, selector, sublist) {
  const root2 = jsonObject(value3, "definition");
  requireValue(!sublist || root2.type === "list", "ControlRuleSublistRequired", "definition/type");
  const matches7 = [];
  if ("field" in selector) {
    requireValue(sublist, "ControlRuleSublistRequired", "field");
    matches7.push({ node: sublistEditor(root2, nonblank6(selector.field, "field")) });
  } else {
    const id12 = nonblank6(selector.controlId, "controlId");
    visit(root2, (node4, parent2) => {
      if (node4.id === id12)
        matches7.push({ node: node4, ...parent2 ? { parent: parent2 } : {} });
    });
    if (!matches7.length && sublist)
      for (const field4 of sublistFields(root2)) {
        if (field4.control == null)
          continue;
        const editor = jsonObject(field4.control, "attrs/list-fields/control");
        if (editor.id === id12)
          matches7.push({ node: editor });
      }
  }
  requireValue(matches7.length === 1, "ControlRuleTargetUnavailable", "controlId");
  const { node: node3, parent } = matches7[0];
  const type3 = nonblank6(node3.type, "control/type"), id11 = nonblank6(node3.id, "control/id");
  requireValue(/^[a-zA-Z0-9_-]+$/.test(type3), "ControlRuleTypeInvalid", "control/type");
  requireValue(type3 !== "toggle-panel" || parent?.type === "toggle", "ControlRuleInlineOwnerInvalid", "control/type");
  const attrs = jsonObject(node3.attrs, "control/attrs");
  if (sublist && attrs.list_field === true)
    requireValue(attrs.list_control_id === root2.id, "ControlRuleSublistOwnerMismatch", "control/attrs/list_control_id");
  const field3 = "field" in selector ? trimBuilderWhitespace(selector.field) : sublist && attrs.list_field === true ? nonblank6(node3.binding, "control/binding") : void 0;
  const ownerType = type3 === "toggle-panel" ? "toggle" : canonicalFormControlType(type3);
  return { root: root2, node: node3, attrs, id: id11, type: type3, ownerType, ...field3 === void 0 ? {} : { field: field3 } };
}
function behavior(target6, schema4) {
  const document = jsonObject(schema4, "schema");
  requireValue(Array.isArray(document.control_types) && document.control_types.includes(target6.ownerType), "ControlRuleSchemaMissingDeclaration", target6.ownerType);
  const configuration2 = jsonObject(document.configurations, "schema/configurations");
  return {
    configuration: configuration2,
    capabilities: readTargetControlBehavior(schema4, canonicalFormControlType(target6.type), target6.ownerType)
  };
}
function controlValidationSchemaRef(target6, schema4) {
  const { configuration: configuration2, capabilities: capabilities2 } = behavior(target6, schema4);
  requireValue(capabilities2?.customValidation, "ControlRuleValidationUnsupported", target6.type);
  const attrs = jsonObject(configuration2.attrs, "schema/attrs");
  const properties3 = jsonObject(attrs.properties, "schema/attrs/properties");
  const ref = jsonObject(properties3[validation], "schema/attrs/control_validation").schemaRef;
  if (ref === void 0)
    return void 0;
  requireValue(typeof ref === "string" && /^schemas\/control\/shared\/[a-zA-Z0-9_-]+\.json$/u.test(ref), "ControlRuleValidationSchemaRefInvalid", "schemaRef");
  return ref;
}
function ruleArray(attrs, key2) {
  const rules3 = attrs[key2];
  if (rules3 == null)
    return [];
  requireValue(Array.isArray(rules3), "ControlRuleCollectionInvalid", key2);
  return rules3;
}
function readControlRules(target6, schema4) {
  const { capabilities: capabilities2 } = behavior(target6, schema4);
  requireValue(capabilities2, "ControlRuleSchemaMissingDeclaration", target6.ownerType);
  return {
    controlId: target6.id,
    controlType: target6.type,
    schemaOwnerType: target6.ownerType,
    ...capabilities2,
    displayRules: structuredClone(ruleArray(target6.attrs, display)),
    validationRules: structuredClone(ruleArray(target6.attrs, validation))
  };
}
function setRules(target6, key2, rules3, validate2) {
  const forOwner = (id11) => rules3.map((rule2) => rule2 === null ? null : { ...jsonObject(structuredClone(rule2), key2), controlId: id11 });
  if (validate2 && target6.field !== void 0)
    rules3 = forOwner(target6.id);
  validate2?.(rules3, target6.id);
  target6.attrs[key2] = rules3;
  if (target6.field === void 0)
    return;
  const field3 = target6.field;
  const assign3 = (node3) => {
    const id11 = nonblank6(node3.id, "control/id");
    if (node3 === target6.node)
      return;
    if (validate2)
      requireValue(node3.type === target6.type, "ControlRuleSublistCopyTypeMismatch", id11);
    const copyRules = forOwner(id11);
    validate2?.(copyRules, id11);
    jsonObject(node3.attrs, "control/attrs")[key2] = copyRules;
  };
  assign3(sublistEditor(target6.root, field3));
  visit(target6.root, (node3) => {
    if (node3.binding !== field3 || node3.attrs == null)
      return;
    const attrs = jsonObject(node3.attrs, "control/attrs");
    if (attrs.list_field === true && attrs.list_control_id === target6.root.id)
      assign3(node3);
  });
}
function buildAction(edit, allowed2, previous, createId) {
  const attrs = previous === void 0 ? void 0 : jsonObject(previous.attrs, "actions/attrs");
  const kind3 = edit.action ?? actionKinds.find((action2) => persisted(action2) === attrs?.[actionName]);
  requireValue(kind3 && allowed2.includes(kind3) && Object.hasOwn(actionParameters, kind3), "ControlRuleActionUnsupported", "action");
  const parameter = actionParameters[kind3];
  const existing = attrs?.[actionName] === persisted(kind3) ? attrs : void 0;
  requireValue((edit.color === void 0 || parameter === "color") && (edit.actionStyle === void 0 || parameter === "style") && (edit.iconType === void 0 || parameter === "icon"), "ControlRuleActionParameterInvalid", "action");
  const color2 = parameter === "color" ? edit.color ?? existing?.[colorName] ?? null : null;
  const style = parameter === "style" ? edit.actionStyle === void 0 ? existing?.action_style ?? null : serializeControlRuleStyle(edit.actionStyle) : null;
  const icon2 = parameter === "icon" ? edit.iconType === void 0 ? existing?.icon_type ?? null : nonblank6(edit.iconType, "iconType") : null;
  if (parameter === "color")
    requireValue(typeof color2 === "string" && ["red", "yellow", "blue", "black"].includes(color2), "ControlRuleColorInvalid", "color");
  if (parameter === "style")
    nonblank6(style, "actionStyle");
  if (parameter === "icon")
    nonblank6(icon2, "iconType");
  const id11 = previous?.id == null ? createId() : nonblank6(previous.id, "actions/id");
  return { id: id11, type: 1, attrs: { [actionName]: persisted(kind3), [colorName]: color2, action_style: style, icon_type: icon2 } };
}
function existingActionAttrs(rule2) {
  const action2 = rule2.actions;
  if (action2 === null || Array.isArray(action2) || typeof action2 !== "object" || typeof action2.id !== "string")
    return void 0;
  const attrs = action2.attrs;
  return attrs !== null && !Array.isArray(attrs) && typeof attrs === "object" ? attrs : void 0;
}
function stateCondition(rule2) {
  const action2 = existingActionAttrs(rule2)?.[actionName];
  const family = action2 === persisted("show") || action2 === persisted("hidden") ? "visibility" : action2 === persisted("editable") || action2 === persisted("readonly") ? "editability" : null;
  let negated = action2 === persisted("hidden") || action2 === persisted("readonly"), expression = rule2.formulas;
  while (Array.isArray(expression) && expression.length === 1) {
    const token2 = expression[0];
    if (token2 === null || Array.isArray(token2) || typeof token2 !== "object" || token2.type !== "func" || token2.func !== "not" || !Array.isArray(token2.params) || token2.params.length !== 1 || !Array.isArray(token2.params[0]))
      break;
    expression = token2.params[0];
    negated = !negated;
  }
  return { family, expression, negated };
}
function equivalent(left, right) {
  const prior = stateCondition(left), next = stateCondition(right);
  const leftAttrs = existingActionAttrs(left), rightAttrs = existingActionAttrs(right);
  if (!leftAttrs || !rightAttrs || left.formulas === void 0 || right.formulas === void 0)
    return false;
  return prior.family !== null && prior.family === next.family && prior.negated === next.negated && canonicalJson(prior.expression) === canonicalJson(next.expression) || canonicalJson(left.formulas) === canonicalJson(right.formulas) && canonicalJson(leftAttrs) === canonicalJson(rightAttrs);
}
function ruleIndex(rules3, id11) {
  const matches7 = rules3.flatMap((rule2, index3) => rule2.id === id11 ? [index3] : []);
  requireValue(matches7.length === 1, "ControlRuleIdUnavailable", id11);
  return matches7[0];
}
function editDynamicDisplayRule(target6, schema4, edit, formula, createId) {
  exact(edit, ["operation", "controlId"], [
    "ruleId",
    "formulaArtifactRunId",
    "action",
    "color",
    "actionStyle",
    "iconType",
    "insertBeforeRuleId",
    "insertAfterRuleId",
    "deleted"
  ], "dynamicDisplayEdit");
  requireValue(edit.operation === "create" || edit.operation === "update", "ControlRuleOperationInvalid", "operation");
  requireValue(edit.deleted === void 0 || typeof edit.deleted === "boolean", "ControlRuleOperationInvalid", "deleted");
  const allowed2 = behavior(target6, schema4).capabilities?.allowedDynamicDisplayActions;
  requireValue(allowed2?.length, "ControlRuleDisplayUnsupported", target6.type);
  const before = edit.insertBeforeRuleId === void 0 ? void 0 : nonblank6(edit.insertBeforeRuleId, "insertBeforeRuleId");
  const after = edit.insertAfterRuleId === void 0 ? void 0 : nonblank6(edit.insertAfterRuleId, "insertAfterRuleId");
  requireValue(!(before && after), "ControlRulePositionAmbiguous", "position");
  const rules3 = ruleArray(target6.attrs, display).filter((rule2) => rule2 !== null).map((rule2) => jsonObject(rule2, display));
  const create = edit.operation === "create";
  const hasAction = [edit.action, edit.color, edit.actionStyle, edit.iconType].some((value3) => value3 !== void 0);
  const artifact = edit.formulaArtifactRunId === void 0 ? void 0 : int64(edit.formulaArtifactRunId);
  if (create)
    requireValue(!edit.deleted && edit.ruleId === void 0 && artifact && edit.action, "ControlRuleCreateInvalid", "edit");
  else
    requireValue(edit.ruleId !== void 0 && (edit.deleted || artifact || hasAction || before || after), "ControlRuleUpdateInvalid", "edit");
  const index3 = create ? -1 : ruleIndex(rules3, nonblank6(edit.ruleId, "ruleId"));
  const original = rules3[index3];
  requireValue(original === void 0 || original.controlId === target6.id, "ControlRuleOwnerMismatch", "ruleId");
  if (edit.deleted) {
    requireValue(!artifact && !hasAction && !before && !after, "ControlRuleDeleteWithChanges", "edit");
    rules3.splice(index3, 1);
    setRules(target6, display, rules3);
    return { controlId: target6.id, ruleId: original.id, updated: true, deleted: true };
  }
  const action2 = hasAction ? buildAction(edit, allowed2, original ? jsonObject(original.actions, "actions") : void 0, createId) : jsonObject(original?.actions, "actions");
  const next = {
    ...original,
    id: original?.id ?? createId(),
    controlId: target6.id,
    formulas: artifact === void 0 ? original.formulas : formula(artifact, "boolean"),
    actions: action2
  };
  requireValue(Array.isArray(next.formulas) && next.formulas.length > 0, "ControlRuleFormulaTypeInvalid", "formulas");
  const actionId = nonblank6(action2.id, "actions/id");
  const only = rules3.length === 1 ? rules3[0] : void 0;
  if (create && !before && !after && only?.controlId === target6.id && typeof only.id === "string" && equivalent(only, next)) {
    const prior = jsonObject(only.actions, "actions"), priorAttrs = jsonObject(prior.attrs, "actions/attrs");
    const incoming = jsonObject(action2.attrs, "actions/attrs")[actionName];
    const prefer = (incoming === persisted("show") || incoming === persisted("editable")) && incoming !== priorAttrs[actionName];
    if (prefer) {
      only.formulas = next.formulas;
      priorAttrs[actionName] = incoming;
    }
    setRules(target6, display, rules3);
    return { controlId: target6.id, ruleId: only.id, actionId: prior.id, index: 0, created: false, reused: true, updated: prefer, formulaArtifactRunId: artifact };
  }
  if (original)
    rules3.splice(index3, 1);
  const position = before ? ruleIndex(rules3, before) : after ? ruleIndex(rules3, after) + 1 : create ? rules3.length : index3;
  rules3.splice(position, 0, next);
  setRules(target6, display, rules3);
  return {
    controlId: target6.id,
    ruleId: next.id,
    actionId,
    index: position,
    formulaArtifactRunId: artifact ?? null,
    ...create ? { created: true } : { updated: true, deleted: false }
  };
}
function appendControlValidationRule(target6, schema4, edit, formula, createId, validate2) {
  exact(edit, ["field" in edit ? "field" : "controlId", "validationId" in edit ? "validationId" : "failureFormulaArtifactRunId", "errorFormulaArtifactRunId"], [], "validationEdit");
  nonblank6(target6.node.binding, "control/binding");
  requireValue(behavior(target6, schema4).capabilities?.customValidation, "ControlRuleValidationUnsupported", target6.type);
  const error2 = int64(edit.errorFormulaArtifactRunId);
  const rules3 = [...ruleArray(target6.attrs, validation)];
  if ("validationId" in edit) {
    const validationId2 = nonblank6(edit.validationId, "validationId");
    const matches7 = rules3.filter((rule3) => rule3 != null && typeof rule3 === "object" && !Array.isArray(rule3) && rule3.id === validationId2);
    const rule2 = matches7[0];
    requireValue(target6.field === void 0 && edit.controlId === target6.id && matches7.length === 1 && rule2?.controlId === target6.id && Array.isArray(rule2.formulas) && rule2.formulas.length > 0, "ControlRuleValidationTargetInvalid", validationId2);
    rules3[rules3.indexOf(rule2)] = { ...rule2, error: formula(error2, "string") };
    setRules(target6, validation, rules3, validate2);
    return { applied: true, controlId: target6.id, validationId: validationId2, failureFormulaArtifactRunId: null, errorFormulaArtifactRunId: error2, validationCount: rules3.length };
  }
  const failure = int64(edit.failureFormulaArtifactRunId);
  requireValue(failure !== error2, "ControlRuleArtifactsMustDiffer", "edit");
  const validationId = createId();
  rules3.push({ id: validationId, controlId: target6.id, formulas: formula(failure, "boolean"), error: formula(error2, "string") });
  setRules(target6, validation, rules3, validate2);
  return { applied: true, controlId: target6.id, validationId, failureFormulaArtifactRunId: failure, errorFormulaArtifactRunId: error2, validationCount: rules3.length };
}

// dist/core/builder-instructions.js
var paragraph = "\r\n\r\n";
function buildBuilderInstructions(binding3, documents, outputSchemaJson) {
  const source3 = new Map(documents.map((document) => [ordinalIgnoreCaseKey(document.relativePath), document.content]));
  const get3 = (path) => {
    const value3 = source3.get(ordinalIgnoreCaseKey(path));
    requireValue(value3 !== void 0, "MissingInstructionDocument", path);
    return value3;
  };
  const outputContract = outputSchemaJson === null ? "# Output Contract\n\nRespond directly to the user in natural language. Do not return JSON, an outcome envelope, or protocol fields." : get3("prompts/common/output-contract.md").replaceAll("{{OUTPUT_SCHEMA}}", () => outputSchemaJson);
  let outputProtocol = outputSchemaJson === null ? "# User-facing Response\n\nYour response is the visible main-chat reply. Write only natural language suitable for the user and allow it to stream normally. Use authorized Tools for internal control state; never describe Tool payloads or runtime protocol fields in the reply." : get3("prompts/common/output-protocol.md");
  let stateProtocol = outputProtocol;
  if (outputSchemaJson !== null) {
    outputProtocol += paragraph + get3("prompts/common/completion-result.md");
    stateProtocol += paragraph + get3("prompts/common/completion-state.md");
  }
  let authoritative = binding3.instructionResourcePaths.map(get3).join(paragraph);
  const summary = source3.get(ordinalIgnoreCaseKey("prompts/capabilities/control-behavior.generated.md"));
  if (summary !== void 0)
    authoritative += paragraph + summary;
  let instructions = get3(binding3.instructionPath);
  if (binding3.preloadedResourcePaths.length && binding3.toolNames.includes("get_builder_resource"))
    instructions += paragraph + "## Preloaded resource paths" + paragraph + "These exact resource-relative paths are included in this execution snapshot. Use authorized resource tools to read their content when needed; do not guess alternative paths." + paragraph + [...new Set(binding3.preloadedResourcePaths)].map((path) => "- `" + path + "`").join("\n");
  const todos = source3.get(ordinalIgnoreCaseKey("prompts/capabilities/todos.md"));
  if (todos !== void 0)
    instructions += paragraph + todos;
  if (!isBuilderWhitespace(authoritative))
    instructions += paragraph + "## Preloaded authoritative resources" + paragraph + authoritative;
  const render = (contract3, protocol) => get3("prompts/common/main-instructions.md").replaceAll("{{COMMON_CORE_POLICY}}", () => binding3.includeSharedExecutionInstructions === false ? "" : get3("prompts/common/core-policy.md")).replaceAll("{{UNIFIED_OUTPUT_PROTOCOL}}", () => protocol).replaceAll("{{EXECUTION_SOP}}", () => binding3.includeSharedExecutionInstructions === false ? "" : get3("prompts/common/execution-sop.md")).replaceAll("{{AGENT_ROLE}}", () => binding3.role).replaceAll("{{AGENT_INSTRUCTION}}", () => instructions).replaceAll("{{RUN_CONTEXT}}", () => "Runtime identity, task input, dependencies, and authorized resources are supplied by AIContextProviders.").replaceAll("{{OUTPUT_CONTRACT}}", () => contract3);
  const normal = render(outputContract, outputProtocol);
  return { instructions: normal, stateBackedInstructions: outputSchemaJson === null ? normal : render(get3("prompts/common/output-contract.md").replaceAll("{{OUTPUT_SCHEMA}}", () => outputSchemaJson), stateProtocol) };
}

// dist/core/domains/agent-copilot/access-resources-json.js
var prefix2 = "Akmii.AIBuilder.Engine.Tools.BuiltIn.AkAgent.AkAgentAccessAppResourcesSettings+";
var extension = { extensionData: "AdditionalProperties", extensionDataDefault: new NativeJsonDictionary({ kind: "json-element" }) };
var application2 = { kind: "object", name: prefix2 + "AccessApplication", members: [
  { name: "WorkspaceID", type: { kind: "string" }, required: true },
  { name: "AppID", type: { kind: "int32" }, required: true, numberHandling: 1 },
  { name: "ListSetID", type: { kind: "string" }, required: true },
  { name: "Value", type: { kind: "string" } }
] };
var permissions = { kind: "object", name: prefix2 + "AccessResourcePermissions", ...extension, members: [
  { name: "Permissions", jsonName: "permissions", type: { kind: "int32" }, required: true }
] };
var item = { kind: "object", name: prefix2 + "AccessResourceItem", ...extension, members: [
  { name: "Id", jsonName: "id", type: { kind: "string" }, required: true },
  { name: "Permissions", jsonName: "permissions", type: { kind: "int32" }, required: true }
] };
var config = { kind: "object", name: prefix2 + "AccessResourceConfig", ...extension, members: [
  { name: "All", jsonName: "all", type: permissions, ignore: "null" },
  { name: "Items", jsonName: "items", type: { kind: "array", element: item }, ignore: "null" }
] };
var resources = { kind: "dictionary", value: config };
var nativeAccessResourcesJsonTypes = {
  AccessApplication: application2,
  AccessResourceConfig: config,
  AccessResourcePermissions: permissions,
  AccessResourceItem: item,
  Resources: resources
};
function deserializeNativeAccessResourcesJson(text58, type3, options = "default") {
  return deserializeNativeJson(text58, nativeAccessResourcesJsonTypes[type3], options);
}
function serializeNativeAccessResourcesJson(value3, type3, options = "default") {
  return serializeNativeJson(value3, nativeAccessResourcesJsonTypes[type3], options);
}

// dist/core/domains/agent-copilot/native-access-resources.js
function invalid3(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
var masks2 = [["approvalForms", 57], ["dataLists", 15], ["documentLibraries", 15], ["formReports", 8], ["dataReports", 8], ["aiAgents", 1]];
var nil = (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null";
function initializeCompleteNativeAkAgentAccessAppResources(input2) {
  const settings3 = new Map([...input2].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)]));
  const node3 = settings3.get("Data"), data2 = nil(node3) ? null : deserializeNativeAccessResourcesJson(writeNativeJsonNode(node3, "basic-latin", 64), "AccessApplication");
  if (data2 === null)
    invalid3("Access App Resources requires Settings.Data for the selected application.");
  if (data2.WorkspaceID === null || isBuilderWhitespace(data2.WorkspaceID) || data2.AppID < 0 || data2.ListSetID === null || isBuilderWhitespace(data2.ListSetID))
    invalid3("Access App Resources requires non-empty Data.WorkspaceID/ListSetID and a non-negative AppID.");
  if (data2.Value !== null && data2.Value !== data2.ListSetID)
    invalid3("Access App Resources Data.Value must equal the selected application's ListSetID.");
  const mutable = nativeNodeObject(node3);
  mutable.set("Value", new NativeJsonElement(serializeProviderJsonNode(data2.ListSetID)));
  settings3.set("Data", mutable);
  const inputs = settings3.get("Inputs");
  if (!nil(inputs) && !(Array.isArray(inputs) && !inputs.length || inputs instanceof NativeJsonElement && inputs.valueKind === "Array" && ![...inputs.enumerateArray()].length))
    invalid3("Access App Resources has no input parameters; use Inputs: [].");
  const resources3 = settings3.has("resources") ? nil(settings3.get("resources")) ? null : deserializeNativeAccessResourcesJson(writeNativeJsonNode(settings3.get("resources"), "basic-latin", 64), "Resources") : new NativeJsonDictionary(nativeAccessResourcesJsonTypes.AccessResourceConfig);
  if (resources3 === null)
    invalid3("Access App Resources resources must be an object.");
  if ([...resources3.keys()].some((key2) => !masks2.some(([name]) => name === key2)))
    invalid3("Access App Resources contains an unsupported resource category.");
  for (const [key2, mask] of masks2)
    resources3.set(key2, normalize4(key2, resources3.get(key2) ?? null, mask));
  settings3.set("resources", new NativeJsonElement(serializeNativeAccessResourcesJson(resources3, "Resources")));
  return settings3;
}
function normalize4(key2, config4, mask) {
  if (config4 === null)
    return null;
  if (config4.AdditionalProperties.has("permissions"))
    invalid3(`Access App Resources ${key2}.permissions must be inside all or items.`);
  const validateMask = (permissions2) => {
    if (permissions2 < 0 || (permissions2 & ~mask) !== 0)
      invalid3(`Access App Resources ${key2} has unsupported permissions ${permissions2}; allowed mask is ${mask}.`);
  };
  if (config4.All !== null)
    validateMask(config4.All.Permissions);
  const ids = /* @__PURE__ */ new Set();
  for (const item3 of config4.Items ?? []) {
    if (item3 === null || item3.Id === null || isBuilderWhitespace(item3.Id) || ids.has(item3.Id))
      invalid3(`Access App Resources ${key2}.items requires non-empty, unique resource IDs.`);
    ids.add(item3.Id);
    validateMask(item3.Permissions);
  }
  if (config4.All !== null && config4.All.Permissions > 0) {
    if (config4.Items?.length)
      invalid3(`Access App Resources ${key2} must select either all or items, not both.`);
    return { ...config4, Items: null };
  }
  const preserveAll = (config4.All?.AdditionalProperties.size ?? 0) > 0;
  if (config4.Items?.length)
    return preserveAll ? config4 : { ...config4, All: null };
  return config4.AdditionalProperties.size > 0 || preserveAll ? config4 : null;
}
function validateCompleteNativeAkAgentAccessAppResources(settings3) {
  try {
    const parsed = new NativeJsonElement(settings3.getRawText());
    if (parsed.valueKind === "Null")
      throw Object.assign(new Error("Object reference not set to an instance of an object."), { exceptionType: "NullReferenceException" });
    const object35 = nativeNodeObject(parsed);
    if (!object35)
      throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
    initializeCompleteNativeAkAgentAccessAppResources(object35);
    return [];
  } catch (error2) {
    if (error2 instanceof AkAgentInitializationError || error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonValueError && ["InvalidOperationException", "ObjectDisposedException"].includes(error2.exceptionType) || error2 instanceof NativeJsonSerializerError && ["JsonException", "JsonReaderException", "InvalidOperationException"].includes(error2.exceptionType))
      return [error2.message];
    throw error2;
  }
}
function prepareCompleteNativeAkAgentAccessResourceReplacement(input2, patch) {
  if (!isObject4(input2) || !isObject4(patch))
    throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
  const target6 = nativeNodeObject(cloneNativeJsonNode(input2));
  if (nativeJsonNodeToString(target6.get("Type")) !== "2" || nativeJsonNodeToString(target6.get("SubType")) !== "10")
    return target6;
  const settings3 = target6.get("Settings");
  const resources3 = property(settings3, "resources");
  if (!isObject4(resources3))
    return target6;
  const changes = property(property(patch, "Settings"), "resources");
  if (!isObject4(changes))
    return target6;
  const keys = nativeNodeObject(changes);
  if (!keys.size)
    return target6;
  const mutable = nativeNodeObject(resources3);
  for (const key2 of keys.keys())
    mutable.delete(key2);
  const parent = nativeNodeObject(settings3);
  parent.set("resources", mutable);
  target6.set("Settings", parent);
  return target6;
}
function isObject4(node3) {
  return node3 instanceof Map || node3 instanceof NativeJsonElement && node3.valueKind === "Object";
}
function property(node3, key2) {
  if (nil(node3))
    return void 0;
  const object35 = nativeNodeObject(node3);
  if (!object35)
    throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
  return object35.get(key2);
}

// dist/core/domains/agent-copilot/native-component-merge.js
var nil2 = (node3) => node3 == null || node3 instanceof NativeJsonElement && node3.valueKind === "Null";
var isObject5 = (node3) => node3 instanceof Map || node3 instanceof NativeJsonElement && node3.valueKind === "Object";
function object18(node3) {
  const value3 = nativeNodeObject(node3);
  if (!value3)
    throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
  return value3;
}
var array5 = (node3) => Array.isArray(node3) ? node3 : node3 instanceof NativeJsonElement && node3.valueKind === "Array" ? [...node3.enumerateArray()] : void 0;
function conversionFailure(node3, type3) {
  if (!(node3 instanceof NativeJsonElement) || ["Object", "Array"].includes(node3.valueKind))
    throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonValue'.");
  throw new NativeJsonValueError("InvalidOperationException", `An element of type '${node3.valueKind}' cannot be converted to a '${type3}'.`);
}
var tryString = (node3) => node3 instanceof NativeJsonElement && node3.valueKind === "String" ? node3.getString() : null;
function string9(node3) {
  if (nil2(node3))
    return null;
  const text58 = tryString(node3);
  return text58 !== null ? text58 : conversionFailure(node3, "System.String");
}
function integer5(node3) {
  if (nil2(node3))
    return null;
  if (node3 instanceof NativeJsonElement && node3.valueKind === "Number") {
    try {
      return deserializeNativeJson(node3.getRawText(), { kind: "int32" });
    } catch (error2) {
      if (!(error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException"))
        throw error2;
    }
  }
  return conversionFailure(node3, "System.Int32");
}
function restInvalid(message2) {
  throw new NativeJsonValueError("InvalidOperationException", "Call REST API: " + message2);
}
function readCompleteNativeAkAgentRestSchema(node3) {
  if (isObject5(node3))
    return node3;
  const text58 = tryString(node3);
  if (text58 === null || isBuilderWhitespace(text58))
    restInvalid("schema must be supplied by the customer as a JSON object or a JSON string containing an OpenAPI object.");
  try {
    const document = new NativeJsonElement(text58);
    if (!isObject5(document))
      restInvalid("schema must be a JSON object.");
    return document;
  } catch (error2) {
    if (error2 instanceof NativeJsonParseError)
      restInvalid("schema must contain valid JSON: " + error2.message);
    throw error2;
  }
}
function prepareCompleteNativeAkAgentRestSchemaReplacement(input2, patch) {
  const target6 = object18(cloneNativeJsonNode(input2));
  if (integer5(target6.get("Type")) !== 2 || integer5(target6.get("SubType")) !== 8)
    return target6;
  const settings3 = target6.get("Settings");
  if (!isObject5(settings3))
    return target6;
  const changed3 = object18(patch).get("Settings");
  if (!isObject5(changed3))
    return target6;
  const update2 = object18(changed3);
  if (!update2.has("schema"))
    return target6;
  const current = object18(settings3);
  const different = !nativeJsonNodeDeepEquals(readCompleteNativeAkAgentRestSchema(current.get("schema")), readCompleteNativeAkAgentRestSchema(update2.get("schema")));
  current.delete("schema");
  if (different && !update2.has("baseurl"))
    current.delete("baseurl");
  target6.set("Settings", current);
  return target6;
}
function merge4(target6, changes) {
  for (const [key2, value3] of changes) {
    const current = target6.get(key2);
    target6.set(key2, isObject5(current) && isObject5(value3) ? merge4(object18(current), object18(value3)) : cloneNativeJsonNode(value3));
  }
  return target6;
}
var inputIds = (subType) => subType === 3 ? ["Filters", "Fields", "Sorts", "PageNumber", "PageSize"] : subType === 5 || subType === 6 ? ["ListDataID"] : subType === 11 ? ["Content"] : [];
var outputIds = (subType) => subType === 3 ? ["Data", "Message", "Status", "TotalCount"] : [4, 5, 6].includes(subType) ? ["Data", "Message", "Status"] : [7, 8, 10].includes(subType) ? ["Data", "Status"] : subType === 11 ? ["FileObject"] : [];
function preserveFixed(baseline, settings3, property7, fixedIds) {
  if (!fixedIds.length)
    return;
  const original = array5(baseline.get(property7));
  if (!original)
    return;
  const updated = array5(settings3.get(property7)) ?? [];
  const find5 = (predicate) => {
    for (let index3 = 0; index3 < updated.length; index3++) {
      const item3 = updated[index3];
      if (isObject5(item3)) {
        const value3 = object18(item3);
        if (predicate(value3))
          return { index: index3, value: value3 };
      }
    }
    return null;
  };
  for (const item3 of original) {
    if (!isObject5(item3))
      continue;
    const fixed2 = object18(item3), id11 = tryString(fixed2.get("Id"));
    if (id11 === null || !fixedIds.includes(id11))
      continue;
    let requested = find5((value3) => string9(value3.get("Id")) === id11);
    if (!requested) {
      const name = string9(fixed2.get("Name")), type3 = string9(fixed2.get("Type"));
      requested = find5((value3) => string9(value3.get("Name")) === name && string9(value3.get("Type")) === type3);
    }
    const preserved = object18(cloneNativeJsonNode(fixed2));
    if (requested) {
      for (const key2 of ["Label", "Desc", "FillType", "Value"])
        if (requested.value.has(key2))
          preserved.set(key2, cloneNativeJsonNode(requested.value.get(key2)));
    }
    const index3 = requested?.index ?? updated.findIndex(nil2);
    if (index3 >= 0)
      updated[index3] = preserved;
    else
      updated.push(preserved);
  }
  settings3.set(property7, updated);
}
function mergeCompleteNativeAkAgentComponentDefinition(baseline, patch) {
  const prepared = prepareCompleteNativeAkAgentAccessResourceReplacement(prepareCompleteNativeAkAgentRestSchemaReplacement(baseline, patch), patch);
  const merged = merge4(prepared, object18(cloneNativeJsonNode(patch))), original = object18(baseline);
  for (const key2 of ["ID", "Type", "SubType", "NameDescType"])
    if (!nil2(original.get(key2)))
      merged.set(key2, cloneNativeJsonNode(original.get(key2)));
  const baselineNode = original.get("Settings");
  if (isObject5(baselineNode)) {
    const baselineSettings = object18(baselineNode), changedNode = merged.get("Settings");
    const settings3 = isObject5(changedNode) ? object18(changedNode) : /* @__PURE__ */ new Map();
    if (baselineSettings.has("Data"))
      settings3.set("Data", cloneNativeJsonNode(baselineSettings.get("Data")));
    const subType = integer5(original.get("SubType")) ?? 0, patchSettings = object18(patch).get("Settings");
    if (isObject5(patchSettings)) {
      const changes = object18(patchSettings);
      if (changes.has("Inputs"))
        preserveFixed(baselineSettings, settings3, "Inputs", inputIds(subType));
      if (changes.has("Outputs"))
        preserveFixed(baselineSettings, settings3, "Outputs", outputIds(subType));
    }
    merged.set("Settings", settings3);
  }
  return merged;
}

// dist/core/domains/agent-copilot/native-rest-operations.js
var methods = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS", "TRACE"];
var metadata2 = ["$ref", "summary", "description", "servers", "parameters"];
var contentTypes = ["application/json", "application/octet-stream", "multipart/form-data", "application/x-www-form-urlencoded"];
var nil3 = (node3) => node3 == null || node3 instanceof NativeJsonElement && node3.valueKind === "Null";
var isObject6 = (node3) => node3 instanceof Map || node3 instanceof NativeJsonElement && node3.valueKind === "Object";
var array6 = (node3) => Array.isArray(node3) ? node3 : node3 instanceof NativeJsonElement && node3.valueKind === "Array" ? [...node3.enumerateArray()] : void 0;
var textNode = (text58) => new NativeJsonElement(serializeProviderJsonNode(text58));
function invalid4(message2) {
  throw new NativeJsonValueError("InvalidOperationException", "Call REST API: " + message2);
}
function text9(node3, ...keys) {
  for (const key2 of keys) {
    const value3 = node3?.get(key2);
    if (value3 instanceof NativeJsonElement && value3.valueKind === "String") {
      const result3 = value3.getString();
      if (!isBuilderWhitespace(result3))
        return trimBuilderWhitespace(result3);
    }
  }
  return null;
}
var required3 = (node3, key2) => text9(node3, key2) ?? invalid4(`${key2} must be a nonempty string.`);
var first = (node3, a, b) => nil3(node3.get(a)) ? node3.get(b) : node3.get(a);
function* resolveObject(node3, root2, context3) {
  const visited = /* @__PURE__ */ new Set();
  while (isObject6(node3)) {
    const object35 = nativeNodeObject(node3);
    if (!object35.has("$ref"))
      return object35;
    const reference = required3(object35, "$ref");
    if (!reference.startsWith("#/"))
      invalid4(`External reference '${reference}' in ${context3} must be bundled into the customer schema.`);
    if (visited.has(reference))
      invalid4(`Cyclic reference '${reference}' in ${context3}.`);
    visited.add(reference);
    node3 = root2;
    for (const segment of reference.slice(2).split("/")) {
      const key2 = yield { kind: "UnescapeDataString", text: segment };
      node3 = isObject6(node3) ? nativeNodeObject(node3).get(key2.replaceAll("~1", "/").replaceAll("~0", "~")) : null;
    }
    if (nil3(node3))
      invalid4(`Unresolved reference '${reference}' in ${context3}.`);
  }
  return invalid4(`${context3} must be an object.`);
}
function* parameters(path, operation, root2) {
  const result3 = /* @__PURE__ */ new Map();
  for (const node3 of [path, operation]) {
    if (nil3(node3))
      continue;
    const entries2 = array6(node3);
    if (!entries2)
      invalid4("parameters must be an array.");
    const local = /* @__PURE__ */ new Set();
    for (const entry of entries2) {
      const parameter = yield* resolveObject(entry, root2, "parameter");
      const name = required3(parameter, "name"), location = required3(parameter, "in");
      if (!["path", "query", "header", "cookie"].includes(location))
        invalid4("parameters must use path/query/header/cookie locations; Swagger body/formData parameters require conversion to OpenAPI 3.");
      const key2 = serializeProviderJsonNode([name, location]);
      if (local.has(key2))
        invalid4("parameters contain duplicate names and locations.");
      local.add(key2);
      result3.set(key2, parameter);
    }
  }
  return [...result3.values()].map(cloneNativeJsonNode);
}
function* body(node3, root2) {
  if (nil3(node3))
    return [null, ""];
  const request = yield* resolveObject(node3, root2, "requestBody");
  const lower2 = request.get("content"), upper = request.get("Content");
  const content = isObject6(lower2) ? nativeNodeObject(lower2) : isObject6(upper) ? nativeNodeObject(upper) : invalid4("requestBody must declare a content object.");
  const type3 = contentTypes.find((value3) => content.has(value3)) ?? content.keys().next().value ?? invalid4("requestBody.content must declare a media type.");
  const selected = content.get(type3);
  if (!isObject6(selected))
    invalid4("requestBody media type must be an object.");
  const media = nativeNodeObject(selected);
  let schema4 = first(media, "schema", "Schema");
  if (isObject6(schema4))
    schema4 = yield* resolveObject(schema4, root2, "request body schema");
  return [cloneNativeJsonNode(schema4 ?? null), type3];
}
function baseUrl(schema4) {
  const direct2 = text9(schema4, "url", "URL", "baseUrl", "BaseUrl");
  if (direct2 !== null)
    return direct2;
  const servers = array6(first(schema4, "servers", "Servers"));
  for (const server of servers ?? [])
    if (isObject6(server)) {
      const url = text9(nativeNodeObject(server), "url", "URL");
      if (url !== null)
        return url;
    }
  const hostname = text9(schema4, "host", "Host");
  if (hostname === null)
    return null;
  const schemes = array6(first(schema4, "schemes", "Schemes"));
  const scheme = schemes?.some((value3) => nativeJsonNodeToString(value3) === "https") ? "https" : nativeJsonNodeToString(schemes?.[0]) ?? "https";
  return `${scheme}://${hostname}${text9(schema4, "basePath", "BasePath") ?? ""}`;
}
function* initializeCompleteNativeAkAgentRestOperations(settings3) {
  const schemaNode = readCompleteNativeAkAgentRestSchema(settings3.get("schema"));
  const previous = nil3(settings3.get("operations")) ? [] : array6(settings3.get("operations")) ?? invalid4("operations must be an array.");
  const overrides2 = /* @__PURE__ */ new Map();
  for (const node3 of previous) {
    if (!isObject6(node3))
      invalid4("operations entries must be objects.");
    const operation = nativeNodeObject(node3);
    const path = required3(operation, "Path"), method = yield { kind: "ToUpperInvariant", text: required3(operation, "Method") };
    const key2 = serializeProviderJsonNode([path, method]);
    if (overrides2.has(key2))
      invalid4("operations contain duplicate paths and methods.");
    overrides2.set(key2, operation);
  }
  const result3 = [], ids = /* @__PURE__ */ new Set();
  const schema4 = nativeNodeObject(schemaNode);
  const lower2 = schema4.get("paths"), upper = schema4.get("Paths");
  const paths3 = isObject6(lower2) ? nativeNodeObject(lower2) : isObject6(upper) ? nativeNodeObject(upper) : invalid4("schema must contain an OpenAPI paths object.");
  for (const [path, rawPath] of paths3) {
    if (ordinalIgnoreCaseKey(path).startsWith("X-"))
      continue;
    if (!path.startsWith("/"))
      invalid4(`Invalid OpenAPI path '${path}'.`);
    const pathItem = yield* resolveObject(rawPath, schema4, `path '${path}'`);
    for (const [method, rawOperation] of pathItem) {
      if (metadata2.includes(method) || ordinalIgnoreCaseKey(method).startsWith("X-"))
        continue;
      if (!methods.includes(ordinalIgnoreCaseKey(method)))
        invalid4(`Unsupported OpenAPI method '${method}'.`);
      const source3 = yield* resolveObject(rawOperation, schema4, `operation '${method} ${path}'`);
      const verb = yield { kind: "ToUpperInvariant", text: method };
      const previousOperation = overrides2.get(serializeProviderJsonNode([path, verb])) ?? null;
      const selectedParameters = yield* parameters(pathItem.get("parameters"), source3.get("parameters"), schema4);
      const [requestBody, contentType] = yield* body(first(source3, "requestBody", "RequestBody"), schema4);
      const name = text9(source3, "Name", "name", "operationId", "summary") ?? `${verb} ${path}`;
      const id11 = text9(previousOperation, "Id") ?? (yield { kind: "NewGuid" });
      if (ids.has(id11))
        invalid4("operation IDs must be unique.");
      ids.add(id11);
      result3.push(/* @__PURE__ */ new Map([
        ["Name", textNode(name)],
        ["Label", textNode(text9(previousOperation, "Label") ?? name)],
        ["Method", textNode(verb)],
        ["Path", textNode(path)],
        ["Parameters", selectedParameters],
        ["RequestBody", requestBody],
        ["ContentType", textNode(contentType)],
        ["Desc", textNode(text9(previousOperation, "Desc") ?? text9(source3, "Description", "description", "x-description", "summary") ?? name)],
        ["Id", textNode(id11)],
        ["FillType", textNode("1")]
      ]));
      if (result3.length > 30)
        invalid4("schema contains more than 30 operations; provide a document with at most 30.");
    }
  }
  if (!result3.length)
    invalid4("schema contains no supported operations.");
  settings3.set("operations", result3);
  const url = text9(settings3, "baseurl") ?? baseUrl(schema4);
  settings3.set("baseurl", textNode(url ?? ""));
  if (url !== null && !(yield { kind: "IsAbsoluteHttpsUri", text: url }))
    invalid4("baseurl must be an absolute HTTPS URL. Supply a baseurl if schema has no usable URL.");
  if (isObject6(settings3.get("schema")))
    settings3.set("schema", textNode(writeNativeJsonNode(schema4, "basic-latin", 1e3)));
}
export { initializeCompleteNativeAkAgentRestOperations, initializeCompleteNativeAkAgentAccessAppResources, validateCompleteNativeAkAgentAccessAppResources, nativeWorkflowControlSchemaContextJsonType, nativeControlStyleParentFrameKind, nativeControlStyleParentContextJsonType, mergeCompleteNativeAkAgentComponentDefinition, readNativeWorkflowControlSchemaContext, nativeWorkflowIdentityContextJsonType, visitNativeControlToolTree, NativeControlOperationKind, throwNativeSublistArgument, readNativeSublistString, readRequiredNativeSublistNodeString, throwNativeSublistInvalidData, readRequiredNativeSublistString, readNativeSublistEnum, initializeWorkflowDefinition, initializeNativeFormControl, initializeNativeFormControlWithDomContext, initializeNativeFormControlWithIdAllocatorAndDomContext, initializeFormControl, nativeControlFormulaArtifactJsonType, nativeControlExpressionArtifactJsonType, projectFormControlSummary, projectFormControlDetails, getFormControls, FormControlMetadataUnsupportedError, prepareFormControlUpsert, prepareFormControlChildRequest, resumeFormControlUpsert, isUnsupportedWorkflowFormControlType, applyFormControlPresentation, setFormControlOneRow, setFormControlColumnSpan, buildFormControl, buildFormControlWithIdAllocator, legacySectionIndex, prepareFormSection, prepareFormSectionWithIdAllocator, initializeWorkflowForm, initializeWorkflowFormWithIdAllocator, lintApprovalDesignerGraph, createNativeControlToolDeviceValue, validateNativeControlToolExistingRoot, NativeSublistFieldReference, NativeSublistFieldControlMapping, nativeSublistFieldReferenceJsonType, nativeSublistFieldControlMappingJsonType, nativeSublistFieldControlMappings, nativeSublistSupportedFieldTypes, nativeSublistSupportedControlTypes, nativeSublistDeviceValue, resolveNativeSublistFieldControlType, getNativeSublistFieldDescriptorError, prepareLocalApprovalWorkflow, readAllowedDynamicDisplayActions, readControlSchemaBehavior, readTargetControlBehavior, generateControlBehaviorSummary, generateCurrentControlBehaviorSummary, locateControlRuleTarget, controlValidationSchemaRef, readControlRules, editDynamicDisplayRule, appendControlValidationRule, buildBuilderInstructions, nativeAccessResourcesJsonTypes, deserializeNativeAccessResourcesJson, serializeNativeAccessResourcesJson, prepareCompleteNativeAkAgentAccessResourceReplacement, readCompleteNativeAkAgentRestSchema, prepareCompleteNativeAkAgentRestSchemaReplacement };
