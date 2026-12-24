import "./chunk-5XPLCNUS-part15.js";
import { NativeChildRuntimeError, isBuilderWhitespace, NativeJsonElement, nativeChildAgentRequest, NativeJsonValueError, serializeProviderJsonNode, trimBuilderWhitespace, ordinalIgnoreCaseKey, nativeJsonRethrowableExceptionSource, nativeJsonAssemblyExceptionSource, parseNativeGuid, nativeLayoutTypes, NativeJsonParseError, contentDigest } from "./chunk-5XPLCNUS-part0.js";
import { nativeListObject, anyNativeListSequence, NativeReportNullReferenceError, normalizeNativeDataListFieldRules } from "./chunk-5XPLCNUS-part11.js";
import { NativeJsonDomObject, NativeJsonDomArray, NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomNode, nativeFormImportDom, nativeFormDomView, nativeFormFind, nativeFormTryString, nativeFormDomNode, nativeFormFindById } from "./chunk-5XPLCNUS-part7.js";
import { deserializeNativeJson, resolveNativeJsonSerializerPolicy, requireFormMutation, serializeNativeJson, NativeJsonSerializerError, NativeJsonDictionary } from "./chunk-5XPLCNUS-part6.js";
import { nativeWorkflowControlSchemaContextJsonType, nativeControlStyleParentFrameKind, nativeControlStyleParentContextJsonType, mergeCompleteNativeAkAgentComponentDefinition, readNativeWorkflowControlSchemaContext } from "./chunk-5XPLCNUS-part12.js";
import { nativeFormSectionContinuationType, nativeAIJsonStorageOptions, evaluateNativeEmbeddedSchema, nativeDataListLayoutDefinitionJsonType, normalizeNativeDataListLayoutDefinition } from "./chunk-5XPLCNUS-part15.js";
import { nativeNodeObject, nativeJsonNodeToString, nativeJsonNodeDeepEquals, cloneNativeJsonNode } from "./chunk-5XPLCNUS-part4.js";
import { nativeAkAgentNullReference, writeNativeAkAgentDefinition, readNativeCallApiConnectionDetails, serializeCompleteNativeAkAgentNodeValue, readNativeCallApiConnectionDetailsArray, validateNativeCallApiConnectionDetails, getRequiredApplicationScope, tryParseNativeCurrentCultureInt32 } from "./chunk-5XPLCNUS-part13.js";
import { formulaNullReference, readNativeFormulaWorkflowFrame, readNativeFormulaDashboardFrame, readNativeFormulaListFormFrame, NativeFormulaContextError, buildNativeFormulaContextReferences, createNativeFormulaReferenceFrames, nativeFormulaListFieldReferenceElement, nativeWorkflowVariablesJsonType } from "./chunk-5XPLCNUS-part9.js";
import { LAYOUT_CONTRACTS } from "./chunk-5XPLCNUS-part8.js";


// dist/core/domains/form/native-control-query-formula-support.js
var nativeControlSortingBindingFrameKind = "sorting-filter-bindings";
var NativeControlSortingProducerContext = class {
  VariableIds;
  constructor(VariableIds) {
    this.VariableIds = VariableIds;
  }
};
var NativeControlQueryField = class {
  FieldName;
  constructor(FieldName) {
    this.FieldName = FieldName;
  }
};
var NativeControlQuerySource = class {
  ListID;
  Type;
  Fields;
  constructor(ListID, Type, Fields) {
    this.ListID = ListID;
    this.Type = Type;
    this.Fields = Fields;
  }
};
var nativeControlSortingProducerContextJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.ControlQueryFormulaSupport+SortingProducerContext",
  constructorParameters: true,
  members: [{ name: "VariableIds", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }]
};
var nativeControlQueryFieldJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.ControlQueryFormulaSupport+QueryField",
  constructorParameters: true,
  members: [{ name: "FieldName", type: { kind: "string" } }]
};
var nativeControlQuerySourceJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.ControlQueryFormulaSupport+QuerySource",
  constructorParameters: true,
  members: [
    { name: "ListID", type: { kind: "string" } },
    { name: "Type", type: { kind: "int32", nullable: true } },
    { name: "Fields", type: { kind: "array", element: nativeControlQueryFieldJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } }
  ]
};
var nativeControlQuerySourceJsonOptions = "web";
function argument5(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeControlQueryFormulaSupportCore = class {
  HashContext;
  Primitives;
  constructor(HashContext, Primitives) {
    this.HashContext = HashContext;
    this.Primitives = Primitives;
  }
  RequireSource(control) {
    const listId = nativeListObject(control).get("attrs")?.get("data")?.get("list")?.get("ListID")?.toString() ?? null;
    return listId !== null && listId.length > 0 ? listId : argument5("Select a data source before configuring search or sorting.");
  }
  ValidateSortingReference(control, expression) {
    if (!["data-list", "collection", "kanban", "gallery", "timeline-h", "timeline-v"].includes(nativeListObject(control).get("type")?.toString() ?? ""))
      argument5("This control does not support sortingfilter.");
    this.RequireSource(control);
    if (nativeListObject(expression).count !== 1)
      argument5("sortingfilter requires one direct sorting-filter variable reference.");
    const token2 = expression.getAt(0);
    if (!(token2 instanceof NativeJsonDomObject) || token2.get("type")?.toString() !== "expr" || token2.get("exprType")?.toString() !== "variable" || token2.get("valueType")?.toString() !== "string" || anyNativeListSequence(token2, (pair) => !["type", "exprType", "valueType", "id", "name"].includes(pair[0])))
      argument5("sortingfilter requires one direct sorting-filter variable reference.");
    const id11 = token2.get("id")?.toString() ?? null;
    if (id11 === null || !id11.startsWith("__filter_"))
      argument5("sortingfilter requires one direct sorting-filter variable reference.");
    return id11;
  }
  ValidateSortingConfirmation(id11, producer, bindings) {
    const count5 = producer !== null ? this.Primitives.Count(producer.VariableIds, (value3) => value3 === id11.slice(9)) : bindings === null ? null : this.Primitives.Count(bindings, (binding3) => nativeListObject(binding3).FilterVariableId === id11.slice(9));
    if (count5 !== 1)
      argument5("The variable must be confirmed by a sorting-filters binding in the trusted context.");
  }
  ReadQuerySource(value3) {
    return deserializeNativeJson(value3.getRawText(), nativeControlQuerySourceJsonType, nativeControlQuerySourceJsonOptions);
  }
  BuildFullText(fields2, expression, sourceType, sourceFields) {
    if (sourceType === 64)
      argument5("Data Report sources do not support fulltext.");
    if (sourceFields === null || sourceType === null)
      argument5("Full-text search requires trusted source type and field metadata.");
    if (fields2 === null || fields2.valueKind !== "Array" || fields2.getArrayLength() === 0)
      argument5("fullText requires a non-empty fields array.");
    const names3 = new NativeJsonDomArray(), used = /* @__PURE__ */ new Set();
    for (const field3 of fields2.enumerateArray()) {
      const name = field3.valueKind === "String" ? field3.getString() : null;
      if (name === null || isBuilderWhitespace(name) || !sourceFields.includes(name) || used.has(name))
        argument5("Full-text fields must be distinct FieldNames from the bound source.");
      used.add(name);
      names3.add(NativeJsonDomValue.create(name, nativeJsonDomTypes.string));
    }
    const query = new NativeJsonDomObject(void 0, void 0, this.HashContext);
    query.set("fields", names3);
    query.set("value", expression);
    return new NativeJsonDomArray([query]);
  }
};

// dist/core/domains/form/native-child-request.js
var string17 = { kind: "string" };
var int326 = { kind: "int32" };
var boolean5 = { kind: "boolean" };
var ns3 = "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.";
var target5 = { kind: "object", name: ns3 + "FormControlAddTarget", constructorParameters: true, members: [
  { name: "Kind", type: string17 },
  { name: "Id", type: string17 },
  { name: "Description", type: string17, constructorParameter: false }
] };
var placement2 = { kind: "object", name: ns3 + "FormControlAgentPlacement", constructorParameters: true, members: [
  { name: "Kind", type: string17 },
  { name: "Target", type: target5 },
  { name: "ControlId", type: string17 },
  { name: "ParentControlId", type: string17 },
  { name: "DisplayIndex", type: int326 },
  { name: "Type", type: string17 },
  { name: "PropertyPath", type: string17 },
  { name: "AgentType", type: string17 },
  { name: "OneRow", type: boolean5 },
  { name: "Placeholder", type: string17 },
  { name: "NvLabel", type: string17 }
] };
var nativeFormControlPlacementJsonType = placement2;
function nativePreparedFormElement(value3, profile = "context") {
  const options = resolveNativeJsonSerializerPolicy(profile);
  return new NativeJsonElement(new NativeJsonElement(JSON.stringify(value3), { maxDepth: 224 }).write(options.encoder, { maxDepth: options.maxDepth }), { maxDepth: options.maxDepth });
}
function frame2(value3) {
  let data2 = null;
  if (value3.data !== null) {
    requireFormMutation(typeof value3.data === "object" && !Array.isArray(value3.data), "A typed Form child Context Frame is required.");
    let type3, model5;
    if (value3.kind === "workflow.control.schema") {
      type3 = nativeWorkflowControlSchemaContextJsonType;
      model5 = { ControlType: value3.data.ControlType, ControlSchema: nativePreparedFormElement(value3.data.ControlSchema, "default") };
    } else if (value3.kind === nativeControlStyleParentFrameKind) {
      type3 = nativeControlStyleParentContextJsonType;
      model5 = { ParentType: value3.data.ParentType };
    } else {
      requireFormMutation(value3.kind === "sorting-filter-bindings", `Unsupported Form child Context Frame '${value3.kind}'.`);
      type3 = nativeControlSortingProducerContextJsonType;
      model5 = value3.data;
    }
    data2 = new NativeJsonElement(serializeNativeJson(model5, type3, "context"), { maxDepth: 224 });
  }
  return { Kind: value3.kind, ObjectKey: value3.objectKey, Data: data2 };
}
function nativeFormControlBuildRequest(request) {
  return nativeChildAgentRequest({
    AgentType: request.agentType,
    UserMessage: nativePreparedFormElement(request.userMessage, request.agentType === "WorkflowFormulaAgent" ? "default" : "context").getRawText(),
    DisplayTitle: request.displayTitle,
    TargetObjectKey: request.targetObjectKey,
    InitialDefinition: request.initialDefinition === null ? null : nativePreparedFormElement(request.initialDefinition),
    AdditionalContextFrames: request.additionalContextFrames.map(frame2),
    ResumeData: request.resumeData
  });
}
function serializeNativeFormPlacement(value3) {
  const model5 = { ...value3, Target: value3.Target === null ? null : { ...value3.Target, Description: "parent control" } };
  return new NativeJsonElement(serializeNativeJson(model5, placement2), { maxDepth: 64 });
}
function serializeNativeFormSectionState(value3) {
  return new NativeJsonElement(serializeNativeJson(value3, nativeFormSectionContinuationType, nativeAIJsonStorageOptions), { maxDepth: 224 });
}

// dist/core/domains/agent-copilot/native-component-batch.js
var reject8 = (code, message2) => ({ accepted: false, rejection: { code, message: message2 } });
var nil9 = (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null";
var isObject9 = (value3) => value3 instanceof Map || value3 instanceof NativeJsonElement && value3.valueKind === "Object";
function object30(value3) {
  const result3 = nativeNodeObject(value3);
  if (result3)
    return result3;
  throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
}
var array14 = (value3) => Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : null;
var text15 = (value3) => new NativeJsonElement(serializeProviderJsonNode(value3));
var property4 = (value3, key2) => nil9(value3) ? void 0 : object30(value3).get(key2);
function integer6(value3) {
  if (nil9(value3))
    return null;
  if (value3 instanceof NativeJsonElement && value3.valueKind === "Number") {
    try {
      return deserializeNativeJson(value3.getRawText(), { kind: "int32" });
    } catch (error2) {
      if (!(error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException"))
        throw error2;
    }
  }
  throw new NativeJsonValueError("InvalidOperationException", value3 instanceof NativeJsonElement && !["Array", "Object"].includes(value3.valueKind) ? `An element of type '${value3.valueKind}' cannot be converted to a 'System.Int32'.` : "The node must be of type 'JsonValue'.");
}
function findById(components, id11) {
  return components.findIndex((component3) => nativeJsonNodeToString(property4(component3, "ID")) === id11);
}
function changesSource(existing, patch) {
  if (patch.has("Source") && !nativeJsonNodeDeepEquals(existing.get("Source") ?? null, patch.get("Source")))
    return true;
  const scope = patch.get("SourceScope");
  if (isObject9(scope) && nativeJsonNodeToString(property4(existing.get("Settings"), "Category")) !== `${nativeJsonNodeToString(property4(scope, "appID")) ?? ""}_${nativeJsonNodeToString(property4(scope, "listSetID")) ?? ""}`)
    return true;
  if (!isObject9(patch.get("Settings")))
    return false;
  const settings3 = object30(patch.get("Settings"));
  if (settings3.has("Data")) {
    const original = property4(existing.get("Settings"), "Data"), changed3 = settings3.get("Data");
    if (!isObject9(changed3))
      return !nativeJsonNodeDeepEquals(original ?? null, changed3);
    for (const [key2, value3] of object30(changed3))
      if (!nativeJsonNodeDeepEquals(property4(original, key2) ?? null, value3))
        return true;
  }
  return integer6(existing.get("Type")) === 1 && settings3.has("Category") && !nativeJsonNodeDeepEquals(property4(existing.get("Settings"), "Category") ?? null, settings3.get("Category"));
}
function* apply(request, removeIds, hasKnowledge, sameConnection, exceptionIs, isCancellationRequested) {
  const current = yield { kind: "ReadCurrentDefinition" };
  if (current === null)
    nativeAkAgentNullReference();
  try {
    const definition2 = object30(new NativeJsonElement(writeNativeAkAgentDefinition(current), { maxDepth: 224 }));
    const components = definition2.get("Components"), originalComponents = array14(components), merged = originalComponents ?? [];
    if (nil9(components) || originalComponents !== null)
      definition2.set("Components", merged);
    if (removeIds !== null)
      for (const value3 of removeIds.enumerateArray()) {
        const id11 = value3.getString(), index3 = findById(merged, id11);
        if (index3 < 0)
          return reject8("agent_component_not_found", `Component '${id11}' is not present in the current Agent.`);
        merged.splice(index3, 1);
      }
    const requested = request === null ? null : object30(new NativeJsonElement(request.getRawText()));
    const usesConnections = requested !== null && nativeJsonNodeToString(requested.get("Type")) === "2" && ["7", "9"].includes(nativeJsonNodeToString(requested.get("SubType")) ?? "");
    const connections = new Map(yield { kind: usesConnections ? "ResolveConnections" : "ReadCurrentConnections" });
    if (requested !== null) {
      const id11 = nativeJsonNodeToString(requested.get("ID")), index3 = id11 === null ? -1 : findById(merged, id11);
      if (id11 !== null && index3 < 0)
        return reject8("agent_component_not_found", `Component '${id11}' is not present in the current Agent.`);
      const existing = index3 >= 0 && isObject9(merged[index3]) ? object30(merged[index3]) : null;
      if (existing !== null && (integer6(existing.get("Type")) !== integer6(requested.get("Type")) || integer6(existing.get("SubType")) !== integer6(requested.get("SubType"))))
        return reject8("agent_component_identity_immutable", `Component '${id11}' cannot change Type or SubType.`);
      if (existing !== null && changesSource(existing, requested))
        return reject8("agent_component_source_immutable", `Component '${id11}' cannot change its data source. Remove it and add a new component instead.`);
      const effective = existing === null ? object30(cloneNativeJsonNode(requested)) : mergeCompleteNativeAkAgentComponentDefinition(existing, requested);
      for (const key2 of ["SourceScope", "ConnectionDetails", "insertBeforeId"])
        effective.delete(key2);
      const resourceChanges = requested.get("Settings");
      if (integer6(effective.get("Type")) === 2 && integer6(effective.get("SubType")) === 10 && (existing === null || isObject9(resourceChanges) && (object30(resourceChanges).has("Data") || object30(resourceChanges).has("resources"))))
        yield { kind: "BindAccessResources", component: effective };
      const connectionJson = requested.get("ConnectionDetails");
      if (!nil9(connectionJson)) {
        const subType = integer6(effective.get("SubType"));
        if (integer6(effective.get("Type")) !== 2 || subType !== 7 && subType !== 9)
          return reject8("agent_components_invalid", "ConnectionDetails is supported only for Call API and Invoke Service components.");
        let selected;
        if (subType === 7 && isObject9(connectionJson))
          selected = [readNativeCallApiConnectionDetails(serializeCompleteNativeAkAgentNodeValue(connectionJson).getRawText())];
        else if (subType === 9 && array14(connectionJson) !== null)
          selected = readNativeCallApiConnectionDetailsArray(serializeCompleteNativeAkAgentNodeValue(connectionJson).getRawText());
        else
          throw new NativeJsonValueError("InvalidOperationException", "Call API ConnectionDetails must be an object; Invoke Service ConnectionDetails must be an array.");
        if (selected === null)
          nativeAkAgentNullReference();
        const supplied = /* @__PURE__ */ new Set();
        for (const details of selected) {
          if (details === null)
            nativeAkAgentNullReference();
          validateNativeCallApiConnectionDetails(details);
          const settings3 = effective.get("Settings");
          if (subType === 7 && details.Id !== nativeJsonNodeToString(property4(property4(settings3, "Data"), "Value")))
            return reject8("agent_components_invalid", "ConnectionDetails.Id must match Settings.Data.Value.");
          if (subType === 9 && !(array14(property4(settings3, "Connections")) ?? []).some((binding3) => nativeJsonNodeToString(property4(property4(binding3, "Value"), "connectionid")) === details.Id))
            return reject8("agent_components_invalid", "ConnectionDetails.Id must match a selected Service Connections binding.");
          if (supplied.has(details.Id) && !sameConnection(connections.get(details.Id), details))
            return reject8("agent_components_invalid", "Conflicting ConnectionDetails for the same connection in one batch.");
          supplied.add(details.Id);
          connections.set(details.Id, details);
        }
      }
      if (existing === null && integer6(effective.get("Type")) === 2 && integer6(effective.get("SubType")) === 1) {
        const settings3 = isObject9(effective.get("Settings")) ? object30(effective.get("Settings")) : null;
        if (array14(settings3?.get("Inputs")) === null || nativeJsonNodeToString(settings3?.get("runType")) !== "2" && array14(settings3?.get("Outputs")) === null)
          return reject8("agent_run_bindings_required", "New Run Agent components require explicit Settings.Inputs and, for runType '1', Settings.Outputs arrays. Read the selected Agent variables and encode approved input/output bindings with FillType '2' and Value using the agent_ctx/agent_input reference to the current Agent variable, or type 2 with WorkflowFormulaAgent tokens. Use empty arrays only when no input customization or output selection is needed by the approved design.");
      }
      if (integer6(effective.get("Type")) === 1 && existing === null) {
        const sourceId7 = nativeJsonNodeToString(effective.get("Source"));
        if (sourceId7 === null || isBuilderWhitespace(sourceId7) || !hasKnowledge)
          return reject8("agent_component_source_unavailable", "Knowledge components require an accessible selected Knowledge source.");
        if (current.Components === null)
          nativeAkAgentNullReference();
        if (current.Components.some((item3) => {
          if (item3 === null)
            nativeAkAgentNullReference();
          return item3.Type === 1 && item3.Source === sourceId7;
        }))
          return reject8("agent_component_source_duplicate", `Knowledge source '${sourceId7}' is already present in the current Agent/Copilot.`);
        const knowledge = yield { kind: "ReadKnowledge", sourceId: sourceId7 };
        if (knowledge === null || knowledge.ID.toString() !== sourceId7)
          return reject8("agent_component_source_invalid", `Knowledge source '${sourceId7}' was not found or is not accessible.`);
        effective.set("Source", text15(knowledge.ID.toString()));
        if (nil9(effective.get("Name")))
          effective.set("Name", knowledge.Name === null ? null : text15(knowledge.Name));
        if (nil9(effective.get("Description")))
          effective.set("Description", text15(knowledge.Description ?? ""));
        if (nil9(requested.get("Name")) && nil9(requested.get("Description")))
          effective.set("NameDescType", new NativeJsonElement("2"));
        if (knowledge.IconUrl === null || isBuilderWhitespace(knowledge.IconUrl))
          effective.delete("IconUrl");
        else
          effective.set("IconUrl", trimBuilderWhitespace(knowledge.IconUrl).startsWith("{") ? object30(new NativeJsonElement(knowledge.IconUrl)) : text15(knowledge.IconUrl));
        const configured = effective.get("Settings");
        const settings3 = isObject9(configured) ? object30(configured) : configured instanceof NativeJsonElement && configured.valueKind === "String" ? object30(new NativeJsonElement(configured.getString())) : /* @__PURE__ */ new Map();
        if (isObject9(requested.get("SourceScope")))
          settings3.set("Category", text15(getRequiredApplicationScope(object30(requested.get("SourceScope"))).AppCategory));
        const value3 = settings3.get("Category"), category3 = value3 instanceof NativeJsonElement && value3.valueKind === "String" ? value3.getString() : null;
        const separator = category3?.indexOf("_") ?? -1;
        const sourceAppId = separator > 0 && separator < category3.length - 1 ? yield { kind: "TryParseNonNegativeInvariantInt32", text: category3.slice(0, separator) } : null;
        if (separator <= 0 || separator === category3.length - 1 || sourceAppId === null || sourceAppId < 0 || isBuilderWhitespace(category3.slice(separator + 1)))
          return reject8("agent_component_source_scope_required", "Supply the Knowledge SourceScope from its application query, or Settings.Category as app_id_list_set_id from that scope. Knowledge itself has no Category property.");
        effective.set("Settings", settings3);
      }
      const beforeId = requested.get("insertBeforeId");
      if (!nil9(beforeId)) {
        const beforeIndex = findById(merged, nativeJsonNodeToString(beforeId));
        if (existing !== null || beforeIndex < 0)
          return reject8("agent_components_invalid", "insertBeforeId must identify an existing component and is supported only for additions.");
        merged.splice(beforeIndex, 0, effective);
      } else if (index3 >= 0)
        merged[index3] = effective;
      else
        merged.push(effective);
    }
    const candidate2 = serializeCompleteNativeAkAgentNodeValue(definition2);
    const changedComponentId = requested === null ? 0n : yield { kind: "ParseInvariantInt64", text: nativeJsonNodeToString(requested.get("ID")) ?? "0" };
    return yield { kind: "ApplyComponentCandidate", definition: candidate2, connections, changedComponentId };
  } catch (error2) {
    if (exceptionIs(error2, "OperationCanceledException") && isCancellationRequested())
      throw error2;
    return reject8("agent_components_invalid", error2.message);
  }
}
function* configureCompleteNativeAkAgentComponents(components, removeIds, hasKnowledge, sameConnection, exceptionIs, isCancellationRequested, toToolError) {
  const current = yield { kind: "ReadCurrentDefinition" };
  if (current === null)
    return reject8("agent_not_initialized", "Call agent_initialize before configuring components.");
  if (components.valueKind !== "Array" || removeIds !== null && removeIds.valueKind !== "Array")
    return reject8("agent_components_invalid", "components and removeIds must be arrays.");
  if (components.getArrayLength() === 0 && (removeIds?.getArrayLength() ?? 0) === 0)
    return reject8("agent_components_invalid", "Supply components or removeIds.");
  const ids = /* @__PURE__ */ new Set();
  for (const component3 of components.enumerateArray()) {
    if (component3.valueKind !== "Object")
      return reject8("agent_components_invalid", "Each component must be an object.");
    const id11 = component3.tryGetProperty("ID");
    if (id11 !== void 0) {
      if (id11.valueKind !== "String" || ids.has(id11.getString()))
        return reject8("agent_components_invalid", "Component IDs must be strings and may occur only once in a batch.");
      ids.add(id11.getString());
    }
  }
  if (removeIds !== null)
    for (const id11 of removeIds.enumerateArray()) {
      if (id11.valueKind !== "String" || ids.has(id11.getString()))
        return reject8("agent_components_invalid", "A component may be edited or removed only once in a batch.");
      ids.add(id11.getString());
    }
  let removedCount = 0;
  if ((removeIds?.getArrayLength() ?? 0) > 0) {
    const removal = yield* apply(null, removeIds, hasKnowledge, sameConnection, exceptionIs, isCancellationRequested);
    if (!removal.accepted)
      return removal;
    removedCount = removeIds.getArrayLength();
  }
  const successes = [], failures = [];
  let index3 = 0;
  for (const component3 of components.enumerateArray()) {
    const before = yield { kind: "ReadCurrentDefinition" };
    const result3 = yield* apply(component3, null, hasKnowledge, sameConnection, exceptionIs, isCancellationRequested);
    const requestedId = component3.tryGetProperty("ID");
    if (!result3.accepted) {
      const name = component3.tryGetProperty("Name");
      failures.push({ Index: index3, ID: requestedId?.getString() ?? null, Name: name?.valueKind === "String" ? name.getString() : null, Error: toToolError(result3.rejection), Retry: component3.clone() });
    } else {
      const after2 = yield { kind: "ReadCurrentDefinition" };
      let id11;
      if (requestedId !== void 0)
        id11 = yield { kind: "ParseInvariantInt64", text: requestedId.getString() };
      else {
        if (after2 === null || after2.Components === null)
          nativeAkAgentNullReference();
        let added = null;
        for (const item3 of after2.Components) {
          if (item3 === null || before === null || before.Components === null)
            nativeAkAgentNullReference();
          if (before.Components.some((previous) => {
            if (previous === null)
              nativeAkAgentNullReference();
            return previous.ID === item3.ID;
          }))
            continue;
          if (added !== null)
            throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
          added = item3;
        }
        if (added === null)
          throw new NativeJsonValueError("InvalidOperationException", "Sequence contains no matching element");
        id11 = added.ID;
      }
      successes.push({ Index: index3, ID: id11.toString(), Added: requestedId === void 0 });
    }
    index3++;
  }
  for (const failure of failures)
    if (failure.ID === null) {
      const nextId = successes.find((item3) => item3.Index > failure.Index && item3.Added)?.ID;
      if (nextId === void 0)
        continue;
      const retry = object30(new NativeJsonElement(failure.Retry.getRawText()));
      if (nil9(retry.get("insertBeforeId")))
        retry.set("insertBeforeId", text15(nextId));
      failure.Retry = serializeCompleteNativeAkAgentNodeValue(retry, "default");
    }
  const after = yield { kind: "ReadCurrentDefinition" };
  if (after === null)
    nativeAkAgentNullReference();
  const receipt = {
    configuredCount: successes.length,
    removedCount,
    removedIds: removeIds === null ? [] : [...removeIds.enumerateArray()].map((value3) => value3.getString()),
    validated: failures.length === 0,
    saved: false,
    successes,
    failures,
    components: after.Components
  };
  if (failures.length === 0)
    return { accepted: true, result: receipt };
  return { accepted: false, rejection: {
    code: successes.length === 0 && removedCount === 0 ? failures.length === 1 ? failures[0].Error.Code : "agent_components_invalid" : "agent_components_partial_failure",
    message: "Successful changes are retained in the draft. Correct and retry only failed entries; do not resend successful additions. " + failures[0].Error.Message
  }, result: receipt };
}
var completeNativeAkAgentComponentBatchInputSchema = String.raw`{
  "type":"object","additionalProperties":false,"required":["components"],
  "properties":{"components":{"type":"array","items":{
    "type":"object","additionalProperties":false,"required":["Type","SubType"],
    "properties":{
      "ID":{"type":"string","pattern":"^[1-9][0-9]*$","description":"Existing component ID only when updating a component."},
      "insertBeforeId":{"type":"string","pattern":"^[1-9][0-9]*$","description":"For new components only: insert before this existing ID. Reuse the failed entry's retry payload to preserve batch order."},
      "Type":{"type":"integer","enum":[1,2]},
      "SubType":{"type":"integer","enum":[0,1,2,3,4,5,6,7,8,9,10,11]},
      "Name":{"type":"string"},"Description":{"type":"string"},
      "Source":{"type":"string","description":"Selected Knowledge ID. The tool copies its icon and inherits its name/description unless explicitly overridden. Omit for Tool components."},
      "SourceScope":{"type":"object","additionalProperties":false,"required":["appID","listSetID"],"description":"Knowledge source application's scope from the host resource query. The tool builds Settings.Category from these values; SourceScope is not persisted.","properties":{"appID":{"type":"integer","minimum":0},"listSetID":{"type":"string","minLength":1}}},
      "Settings":{"type":"object","description":"Subtype-specific business configuration and selected source references. Omit editor defaults and generated fields."},
      "ConnectionDetails":{"description":"Copy non-secret get_connections results. Call API uses one object; Invoke Service uses an array containing every selected connection. Reused for updates and validation; never persisted in Agent Settings.","oneOf":[{"$ref":"#/$defs/connection"},{"type":"array","items":{"$ref":"#/$defs/connection"}}]},
      "Attr":{"type":"object","additionalProperties":true}
    }
  }},"removeIds":{"type":"array","uniqueItems":true,"items":{"type":"string","pattern":"^[1-9][0-9]*$"},"description":"Existing component IDs to remove. Pass components:[] for a deletion-only batch."}},
  "$defs":{"connection":{"type":"object","additionalProperties":false,"required":["Id","Type","Status"],"properties":{
    "Id":{"type":"string","pattern":"^[1-9][0-9]*$"},
    "Type":{"type":"string","enum":["HTTPAPI","OAuth","OAUTH","OAuth2_0_API"]},
    "Scope":{"type":["string","null"]},"Status":{"type":"string"},
    "UserConnectionID":{"type":["string","null"]},
    "Config":{"type":["object","null"],"additionalProperties":false,"required":["AllowedMethods"],"properties":{
      "AuthorizationMode":{"type":["string","null"]},
      "AllowedMethods":{"type":"array","minItems":1,"items":{"type":"string","minLength":1}}
    }}
  }}}
}`;

// dist/core/domains/form-report/native-settings.js
var systemKeys = ["FormID", "TrackingNo", "RequestTitle", "EmployeeNo", "Applicant", "Submitter", "LineManager", "Department", "Submitted", "LastModified", "Status"];
var stringValue4 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
var boolValue = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.boolean);
var nodeString2 = (value3) => {
  if (!(value3 instanceof NativeJsonDomValue))
    return null;
  const read7 = value3.tryGetValue("System.String");
  return read7.success ? read7.value : null;
};
function property5(value3, key2) {
  return value3.valueKind === "Object" ? value3.tryGetProperty(key2) : void 0;
}
var elementString2 = (value3, key2) => {
  const result3 = property5(value3, key2);
  return result3?.valueKind === "String" ? result3.getString() : null;
};
function required8(value3, key2) {
  const result3 = elementString2(value3, key2);
  if (result3 !== null)
    return result3;
  throw new NativeJsonValueError("ArgumentException", `Workflow metadata property '${key2}' is required.`);
}
var getArray = (value3, key2) => {
  const result3 = property5(value3, key2);
  return result3?.valueKind === "Array" ? result3 : new NativeJsonElement("[]");
};
function findListChild(variable5, references2, propertyName2, key2) {
  const value3 = property5(variable5, "value");
  if (required8(variable5, "type") !== "list" || value3?.valueKind !== "String")
    throw new NativeJsonValueError("ArgumentException", `Report field '${key2 ?? propertyName2}' specifies PropName but its source is not a Workflow list variable.`);
  const id11 = value3.getString();
  for (const reference of references2.enumerateArray()) {
    const children3 = property5(reference, "fields");
    if (elementString2(reference, "id") !== id11 || children3?.valueKind !== "Array")
      continue;
    for (const child2 of children3.enumerateArray())
      if (elementString2(child2, "id") === propertyName2)
        return child2;
  }
  throw new NativeJsonValueError("ArgumentException", `Report field '${key2 ?? propertyName2}' does not match an authoritative Workflow list child.`);
}
function normalizeCompleteNativeFormReportSourceFields(settings3, variables6) {
  const fields2 = settings3.get("Fields");
  if (!(fields2 instanceof NativeJsonDomArray))
    return;
  const basic = getArray(variables6, "basic"), references2 = getArray(variables6, "listref");
  const keys = /* @__PURE__ */ new Map();
  const add = (key2, variable5) => keys.set(key2, [...keys.get(key2) ?? [], variable5]);
  for (const variable5 of basic.enumerateArray()) {
    const id11 = elementString2(variable5, "id"), type3 = elementString2(variable5, "type");
    if (id11 === null || type3 === null || isBuilderWhitespace(id11) || isBuilderWhitespace(type3))
      continue;
    add((type3 === "list" ? "vlist_" : "v_") + id11, variable5);
    const value3 = property5(variable5, "value");
    if (type3 !== "list" || value3?.valueKind !== "String")
      continue;
    for (const reference of references2.enumerateArray()) {
      if (elementString2(reference, "id") !== value3.getString())
        continue;
      for (const child2 of getArray(reference, "fields").enumerateArray()) {
        const childId = elementString2(child2, "id");
        if (childId)
          add(`vlist_${id11}_${childId}`, variable5);
      }
    }
  }
  for (const field3 of fields2) {
    if (!(field3 instanceof NativeJsonDomObject) || systemKeys.includes(nodeString2(field3.get("Key")) ?? ""))
      continue;
    const id11 = nodeString2(field3.get("ID")), key2 = nodeString2(field3.get("Key"));
    const byKey = key2 === null ? [] : keys.get(key2) ?? [];
    if (byKey.length > 1)
      throw new NativeChildRuntimeError("InvalidDataException", `Ambiguous Workflow field '${key2}'.`);
    const byId = [...basic.enumerateArray()].filter((variable6) => id11 !== null && elementString2(variable6, "id") === id11);
    const selectedId = byId.length ? id11 : byKey[0] && elementString2(byKey[0], "id");
    const parents = [...basic.enumerateArray()].filter((variable6) => selectedId !== null && selectedId !== void 0 && elementString2(variable6, "id") === selectedId);
    const variable5 = parents.length === 1 ? parents[0] : null;
    if (variable5 === null)
      throw new NativeChildRuntimeError("InvalidDataException", `Report field '${key2 ?? id11 ?? ""}' does not match an authoritative Workflow variable.`);
    const variableId = required8(variable5, "id");
    let type3 = required8(variable5, "type");
    const propertyName2 = nodeString2(field3.get("PropName")) ?? "";
    const canonical = `${propertyName2 || type3 === "list" ? "vlist_" : "v_"}${variableId}${propertyName2 ? "_" + propertyName2 : ""}`;
    const canonicalMatches = keys.get(canonical) ?? [];
    if (canonicalMatches.length > 1)
      throw new NativeChildRuntimeError("InvalidDataException", `Ambiguous Workflow field '${canonical}'.`);
    if (canonicalMatches.length === 0)
      throw new NativeChildRuntimeError("InvalidDataException", `Report field '${key2 ?? id11 ?? ""}' does not match an authoritative Workflow variable.`);
    let name;
    if (propertyName2.length > 0) {
      const child2 = findListChild(variable5, references2, propertyName2, key2);
      name = required8(child2, "name");
      type3 = required8(child2, "type");
      field3.set("Key", stringValue4(`vlist_${variableId}_${propertyName2}`));
    } else {
      name = required8(variable5, "name");
      field3.set("Key", stringValue4(type3 === "list" ? `vlist_${variableId}` : `v_${variableId}`));
    }
    field3.set("Name", stringValue4(name));
    const label = nodeString2(field3.get("Label"));
    if (label === null || isBuilderWhitespace(label))
      field3.set("Label", stringValue4(name));
    field3.set("ID", stringValue4(variableId));
    field3.set("Type", stringValue4(type3));
    if (type3 === "img") {
      field3.set("L_Type", stringValue4("icon-upload"));
      field3.set("Rules", null);
    }
    field3.set("IsSystem", boolValue(false));
    field3.set("Required", boolValue(false));
    field3.set("PropName", stringValue4(propertyName2));
    field3.set("Error", new NativeJsonDomObject(void 0, void 0, settings3.hashContext));
  }
}
function rules2(field3, values3) {
  return new NativeJsonDomObject(values3, void 0, field3.hashContext);
}
function setSystemField(field3, name, key2, type3, required12, rule2) {
  const requested = nodeString2(field3.get("Label")), label = requested !== null && !isBuilderWhitespace(requested) ? requested : name;
  for (const [property7, value3] of [["Name", name], ["Label", label], ["ID", key2], ["Key", key2], ["Type", type3]])
    field3.set(property7, stringValue4(value3));
  field3.set("IsSystem", boolValue(true));
  field3.set("Required", boolValue(required12));
  field3.set("PropName", stringValue4(""));
  field3.set("L_Type", stringValue4(type3));
  field3.set("Rules", rule2);
  field3.set("Error", new NativeJsonDomObject(void 0, void 0, field3.hashContext));
}
function normalizeCompleteNativeFormReportSystemFields(settings3) {
  const fields2 = settings3.get("Fields");
  if (!(fields2 instanceof NativeJsonDomArray))
    return;
  for (const field3 of fields2) {
    if (!(field3 instanceof NativeJsonDomObject))
      continue;
    const key2 = nodeString2(field3.get("Key"));
    switch (key2) {
      case "FormID":
        setSystemField(field3, "Form ID", key2, "input", true, null);
        break;
      case "TrackingNo":
        setSystemField(field3, "Tracking No.", key2, "input", false, null);
        break;
      case "RequestTitle":
        setSystemField(field3, "Request title", key2, "input", false, null);
        break;
      case "EmployeeNo":
        setSystemField(field3, "Employee No.", key2, "input", false, null);
        break;
      case "Applicant":
        setSystemField(field3, "Applicant", key2, "identity-picker", false, rules2(field3, [["multiple", boolValue(false)]]));
        break;
      case "Submitter":
        setSystemField(field3, "Submitter", key2, "identity-picker", false, rules2(field3, [["multiple", boolValue(false)]]));
        break;
      case "LineManager":
        setSystemField(field3, "Line Manager", key2, "identity-picker", false, rules2(field3, [["multiple", boolValue(false)]]));
        break;
      case "Department":
        setSystemField(field3, "Department", key2, "organization-picker", false, rules2(field3, [["multiple", boolValue(false)], ["treeselect", boolValue(true)]]));
        break;
      case "Submitted":
        setSystemField(field3, "Submission Date", key2, "datepicker", false, rules2(field3, [["showtime", boolValue(true)], ["dateformat", stringValue4("0")]]));
        break;
      case "LastModified":
        setSystemField(field3, "Modified Time", key2, "datepicker", false, rules2(field3, [["showtime", boolValue(true)], ["dateformat", stringValue4("0")]]));
        break;
      case "Status":
        setSystemField(field3, "Flow status", key2, "radio", false, rules2(field3, [
          ["displayStyle", stringValue4("dropdown")],
          ["choices", new NativeJsonDomArray(["In process", "Completed", "Rejected", "Error", "Recalled", "Canceled"].map(stringValue4), void 0, field3.hashContext)]
        ]));
        break;
    }
  }
}
function normalizeCompleteNativeFormReportNumericRules(settings3, normalizeRoundedTo) {
  const fields2 = settings3.get("Fields");
  if (!(fields2 instanceof NativeJsonDomArray))
    return;
  for (const field3 of fields2) {
    if (!(field3 instanceof NativeJsonDomObject))
      continue;
    const type3 = nodeString2(field3.get("L_Type")), rules3 = field3.get("Rules");
    if (type3 !== null && ["input_number", "currency", "percent"].includes(type3) && rules3 instanceof NativeJsonDomObject)
      normalizeRoundedTo(rules3);
  }
}
function* normalizeCompleteNativeFormReportFilterKeys(settings3) {
  const used = /* @__PURE__ */ new Set();
  function* normalize6(conditions) {
    for (const condition of conditions) {
      if (!(condition instanceof NativeJsonDomObject))
        continue;
      const value3 = condition.get("key"), parsed = value3 instanceof NativeJsonDomValue ? value3.tryGetValue("System.String") : null;
      if (value3 === null || parsed?.success) {
        const key2 = value3 === null ? null : value3.getValue("System.String");
        let id11 = yield { kind: "ParseGuid", value: key2 };
        if (id11 === null || used.has(id11)) {
          do {
            id11 = yield { kind: "NewGuid" };
          } while (used.has(id11));
        }
        used.add(id11);
        condition.set("key", stringValue4(id11));
      }
      const children3 = condition.get("conditions");
      if (children3 instanceof NativeJsonDomArray)
        yield* normalize6(children3);
    }
  }
  const filters = settings3.get("Filters");
  if (filters instanceof NativeJsonDomArray)
    yield* normalize6(filters);
}

// dist/core/domains/agent-copilot/native-tool-set.js
var completeNativeAkAgentToolSetName = "AkAgentToolSet";
function createCompleteNativeAkAgentToolBindings(createRegistration, createBinding) {
  const types3 = [
    "JsonDocumentSymbolsTool",
    "JsonDocumentReadTool",
    "CopilotDelegateResponseTool",
    "DataFilterConfigureTool",
    "AkAgentInitializeTool",
    "AkAgentUpdateTool",
    "AkAgentComponentConfigureTool"
  ];
  return types3.map((type3) => createBinding(createRegistration(type3), type3 === "CopilotDelegateResponseTool" ? ["Copilot"] : ["AkAgent", "Copilot"]));
}

// dist/core/domains/agent-copilot/native-model-projection.js
function filterCompleteNativeAkAgentTools(definition2, tools2, preferUpdateTool = true) {
  const excluded = definition2 === null || !preferUpdateTool ? "agent_update" : "agent_initialize";
  return tools2.filter((tool) => tool.Name !== excluded);
}
function projectReceipt(receipt) {
  if (!(receipt instanceof NativeJsonDomObject))
    return null;
  const failures = receipt.get("failures");
  if (!(failures instanceof NativeJsonDomArray) || failures.count !== 0)
    return null;
  const components = receipt.get("components");
  if (!(components instanceof NativeJsonDomArray))
    return null;
  const deletionOnly = receipt.get("configuredCount")?.toString() === "0" && (receipt.get("removedCount")?.getValue("System.Int32") ?? 0) > 0;
  if (!deletionOnly) {
    for (const component3 of components)
      if (!(component3 instanceof NativeJsonDomObject) || component3.get("Type")?.toString() !== "2" || component3.get("SubType")?.toString() !== "11")
        return null;
  }
  const projected = [];
  for (const component3 of components) {
    if (!(component3 instanceof NativeJsonDomObject))
      continue;
    const item3 = new NativeJsonDomObject([
      ["ID", component3.get("ID")?.deepClone() ?? null],
      ["Name", component3.get("Name")?.deepClone() ?? null],
      ["Type", component3.get("Type")?.deepClone() ?? null],
      ["SubType", component3.get("SubType")?.deepClone() ?? null]
    ], void 0, receipt.hashContext);
    const templates = component3.get("Settings")?.get("templateFiles");
    let templateIds = null;
    if (templates instanceof NativeJsonDomArray) {
      templateIds = new NativeJsonDomArray(void 0, void 0, receipt.hashContext);
      for (const template of templates)
        templateIds.add(template?.get("id")?.deepClone() ?? null);
    }
    item3.set("templateIds", templateIds);
    projected.push(item3);
  }
  receipt.set("components", new NativeJsonDomArray(projected, void 0, receipt.hashContext));
  return receipt;
}
function projectCompleteNativeAkAgentMessages(messages2, getContents, asCall, asResult, isToolMessage, serializeResult, serializeReceipt, newResult, cloneWithContents) {
  const calls = /* @__PURE__ */ new Set();
  for (const message2 of messages2)
    for (const content of getContents(message2)) {
      const call = asCall(content);
      if (call !== null && call.Name === "agent_components_configure")
        calls.add(call.CallId);
    }
  return messages2.map((message2) => {
    if (!isToolMessage(message2))
      return message2;
    let changed3 = false;
    const contents = getContents(message2).map((content) => {
      const result3 = asResult(content);
      if (result3 === null || !calls.has(result3.CallId))
        return content;
      const receipt = projectReceipt(serializeResult(result3));
      if (receipt === null)
        return content;
      changed3 = true;
      return newResult(result3.CallId, serializeReceipt(receipt));
    });
    return changed3 ? cloneWithContents(message2, contents) : message2;
  });
}

// dist/core/domains/workflow/formula-direct-context.js
var string18 = { kind: "string", nullable: true };
function referenceElement(reference) {
  const tokenType = {
    kind: "object",
    name: "System.Object",
    members: Object.keys(reference.token).map((name) => ({ name, type: string18 }))
  };
  const token2 = new NativeJsonElement(serializeNativeJson(reference.token, tokenType, "default"));
  const members2 = [{ name: "source", type: string18 }];
  const value3 = { source: reference.source };
  if (reference.valueType !== void 0) {
    members2.push({ name: "valueType", type: string18 });
    value3.valueType = reference.valueType;
  }
  members2.push({ name: "token", type: { kind: "json-element" } });
  value3.token = token2;
  return new NativeJsonElement(serializeNativeJson(value3, { kind: "object", name: "System.Object", members: members2 }, "default"));
}
function frameData(frame3, read7) {
  if (frame3 === null)
    formulaNullReference();
  return read7(frame3);
}
function createNativeDirectFormulaContextOperations(targetFieldCodec) {
  return {
    GetWorkflowFrameData: (frame3) => frameData(frame3, readNativeFormulaWorkflowFrame),
    GetDashboardFrameData: (frame3) => frameData(frame3, readNativeFormulaDashboardFrame),
    GetListFormFrameData: (frame3) => frameData(frame3, readNativeFormulaListFormFrame),
    GetRequiredWorkflowFrame(scope) {
      if (scope === null)
        throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'scope')");
      if (scope.Frames === null)
        throw new NativeFormulaContextError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
      const first2 = scope.Frames.find((frame3) => frame3 === null ? formulaNullReference() : frame3.Kind === "workflow");
      const value3 = first2 === void 0 ? null : readNativeFormulaWorkflowFrame(first2);
      if (value3 === null)
        throw new NativeFormulaContextError("AIExecutionStateException", "Workflow Context Scope must contain a typed workflow Frame.");
      return value3;
    },
    BuildContextReferences(scope, formulaScope, contextKind) {
      const needsFrames = formulaScope === "datareport" || formulaScope === "akagent" || ["list.field", "list.form", "list.workflow", "list.workflow.form"].includes(formulaScope) || contextKind === "sublist" && formulaScope === "workflow.form";
      const references2 = needsFrames ? buildNativeFormulaContextReferences(createNativeFormulaReferenceFrames(scope === null ? formulaNullReference() : scope.Frames), formulaScope, contextKind, targetFieldCodec) : [];
      const elements2 = references2.map((reference) => referenceElement(reference));
      return new NativeJsonElement(serializeNativeJson(elements2, {
        kind: "array",
        element: { kind: "json-element" },
        clrArray: true
      }, "default"));
    },
    IsListFieldReference: (scope, token2) => nativeFormulaListFieldReferenceElement(createNativeFormulaReferenceFrames(scope === null ? formulaNullReference() : scope.Frames), token2, targetFieldCodec)
  };
}

// dist/core/domains/form/native-json-pointer.js
function invalidPointer(pointer2, read7) {
  throw new NativeChildRuntimeError("ArgumentException", `'${pointer2 ?? ""}' is not a valid ${read7 ? "" : "non-root "}JSON Pointer. (Parameter 'pointer')`, null, "pointer");
}
var decode = (segment) => segment.replace(/~1/g, "/").replace(/~0/g, "~");
function invalidData3(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function nullReference2() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var NativeFormJsonPointer = class {
  static Parse(pointer2) {
    if (pointer2 === null || isBuilderWhitespace(pointer2) || !pointer2.startsWith("/"))
      invalidPointer(pointer2, false);
    const segments2 = pointer2.split("/").slice(1);
    if (segments2.length === 0 || segments2.some((segment) => segment.length === 0))
      invalidPointer(pointer2, false);
    return segments2.map(decode);
  }
  static ParseRead(pointer2) {
    if (pointer2 === "#" || pointer2 === "$")
      return [];
    if (pointer2.startsWith("#"))
      pointer2 = pointer2.slice(1);
    if (pointer2 === "" || pointer2 === "/")
      return [];
    if (!pointer2.startsWith("/"))
      invalidPointer(pointer2, true);
    return pointer2.split("/").filter((segment) => segment.length > 0).map(decode);
  }
  static Get(target6, pointer2, currentCulture) {
    if (pointer2 === null || pointer2.length === 0)
      return target6;
    let current = target6;
    for (const segment of this.ParseRead(pointer2)) {
      if (current instanceof NativeJsonDomObject)
        current = current.get(segment);
      else if (current instanceof NativeJsonDomArray) {
        const index3 = tryParseNativeCurrentCultureInt32(segment, currentCulture);
        current = index3 !== null && index3 >= 0 && index3 < current.count ? current.getAt(index3) : null;
      } else
        current = null;
      if (current === null)
        return null;
    }
    return current;
  }
  static SetElement(target6, pointer2, value3, hashContext) {
    const node3 = NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext);
    if (node3 === null)
      throw new NativeChildRuntimeError("InvalidDataException", "JSON Pointer value must be valid JSON.");
    this.Set(target6, pointer2, node3);
  }
  static Set(target6, pointer2, value3) {
    const segments2 = this.Parse(pointer2);
    let current = target6;
    for (const segment of segments2.slice(0, -1)) {
      if (current === null)
        nullReference2();
      if (current.get(segment) === null)
        current.set(segment, new NativeJsonDomObject(void 0, void 0, current.hashContext));
      current = current.get(segment)?.asObject() ?? invalidData3(`JSON definition does not contain object path '${pointer2}'.`);
    }
    const cloned = value3 === null ? nullReference2() : value3.deepClone();
    if (current === null)
      nullReference2();
    current.set(segments2.at(-1), cloned);
  }
  static Remove(target6, pointer2) {
    const segments2 = this.Parse(pointer2);
    let current = target6;
    for (const segment of segments2.slice(0, -1)) {
      current = current instanceof NativeJsonDomObject ? current.get(segment) : null;
      if (current === null)
        return;
    }
    if (current instanceof NativeJsonDomObject)
      current.remove(segments2.at(-1));
  }
  static Combine(parent, child2) {
    if (child2 === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    return `${parent ?? ""}/${child2.replace(/~/g, "~0").replace(/\//g, "~1")}`;
  }
};

// dist/core/domains/form/native-workflow-form-validator.js
var NativeWorkflowFormValidationResult = class {
  Issues;
  constructor(Issues) {
    this.Issues = Issues;
  }
  get IsValid() {
    return nativeListObject(this.Issues).length === 0;
  }
};
var nativeWorkflowFormValidationIssueJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowFormValidationIssue", constructorParameters: true, members: [
  { name: "Code", jsonName: "code", type: { kind: "string" } },
  { name: "Path", jsonName: "path", type: { kind: "string" } },
  { name: "Message", jsonName: "message", type: { kind: "string" } },
  { name: "Fragment", jsonName: "fragment", type: { kind: "json-element", nullable: true } },
  { name: "SchemaPath", jsonName: "schemaPath", type: { kind: "string" } },
  { name: "SuggestedFix", jsonName: "suggestedFix", type: { kind: "string" } }
] };
function nativeWorkflowFormJsonPath(path, property7) {
  return `${path ?? ""}['${nativeListObject(property7).replace(/'/g, "\\'")}']`;
}
function parseNativeWorkflowFormLocationSegments(location) {
  if (location === "" || location === "#" || location === "$")
    return [];
  if (nativeListObject(location).startsWith("#"))
    location = location.slice(1);
  if (location.startsWith("/"))
    return location.split("/").filter((segment) => segment.length > 0).map((segment) => segment.replace(/~1/g, "/").replace(/~0/g, "~"));
  const segments2 = [];
  let index3 = location.startsWith("$") ? 1 : 0;
  while (index3 < location.length) {
    if (location[index3] === ".") {
      const start = ++index3;
      while (index3 < location.length && location[index3] !== "." && location[index3] !== "[")
        index3++;
      if (index3 > start)
        segments2.push(location.slice(start, index3));
      continue;
    }
    if (location[index3] === "[") {
      const end = location.indexOf("]", index3 + 1);
      if (end < 0)
        break;
      let segment = trimBuilderWhitespace(location.slice(index3 + 1, end));
      if (segment.length >= 2 && segment[0] === "'" && segment.at(-1) === "'")
        segment = segment.slice(1, -1).replace(/\\'/g, "'");
      segments2.push(segment);
      index3 = end + 1;
      continue;
    }
    index3++;
  }
  return segments2;
}
function appendNativeWorkflowFormJsonPointer(path, pointer2, currentCulture) {
  if (pointer2 === null || pointer2.length === 0)
    return path;
  return (path ?? "") + parseNativeWorkflowFormLocationSegments(pointer2).map((segment) => tryParseNativeCurrentCultureInt32(segment, currentCulture) !== null ? `[${segment}]` : nativeWorkflowFormJsonPath("", segment)).join("");
}
var NativeWorkflowFormPropertyValidator = class {
  Operations;
  constructor(Operations) {
    this.Operations = Operations;
  }
  Error(code, path, message2, fragment = null, schemaPath2 = null, suggestedFix = null) {
    return { Code: code, Path: path, Message: message2, Fragment: fragment === null ? null : this.Operations.SerializeDefinitionNodeToElement(fragment, nativeAIJsonStorageOptions), SchemaPath: schemaPath2, SuggestedFix: suggestedFix };
  }
  ValidateDocumentProperties(value3, definitions, path, issues) {
    for (const [propertyName2, propertyValue] of nativeListObject(value3)) {
      const definition2 = nativeListObject(definitions).get(propertyName2);
      if (!(definition2 instanceof NativeJsonDomObject) || propertyValue === null)
        continue;
      this.ValidateDefinition(propertyValue, definition2, nativeWorkflowFormJsonPath(path, propertyName2), issues);
    }
  }
  ValidateProperty(value3, definition2, path) {
    const issues = [];
    if (value3 !== null)
      this.ValidateDefinition(value3, definition2, path, issues);
    return issues;
  }
  TryValidateEmbeddedSchema(schemaText, value3) {
    return evaluateNativeEmbeddedSchema(schemaText, value3, { hashContext: this.Operations.JsonDomHashContext });
  }
  AppendEmbeddedDiagnostic(issues, diagnostic2, path, value3) {
    issues.push(this.Error(diagnostic2.code, appendNativeWorkflowFormJsonPointer(path, diagnostic2.instancePointer, this.Operations.CurrentCulture), diagnostic2.message, NativeFormJsonPointer.Get(value3, diagnostic2.instancePointer, this.Operations.CurrentCulture) ?? value3, diagnostic2.schemaPointer, diagnostic2.suggestedFix));
  }
  ValidateDefinition(value3, definition2, path, issues) {
    if (nativeListObject(definition2).get("validateDeviceSlots")?.getValue(nativeJsonDomTypes.boolean) === true) {
      let slots;
      if (value3 instanceof NativeJsonDomArray && value3.count >= 2 && value3.count <= 4 && value3.getAt(0) === null) {
        slots = (function* () {
          let index3 = 0;
          for (const item3 of value3) {
            if (index3++ === 0)
              continue;
            yield [`[${index3 - 1}]`, item3];
          }
        })();
      } else if (value3 instanceof NativeJsonDomObject && value3.count > 0 && [...value3].every(([key2]) => key2 === "1" || key2 === "2" || key2 === "3")) {
        slots = (function* () {
          for (const [key2, item3] of value3)
            yield [`['${key2}']`, item3];
        })();
      } else {
        issues.push(this.Error("DEVICE_VALUE_INVALID", path, "Expected [null, desktopValue, tabletValue, mobileValue] or a device map keyed by 1, 2, 3.", value3));
        return;
      }
      for (const [slot, item3] of slots) {
        if (item3 === null)
          continue;
        const slotPath = (path ?? "") + slot, slotSchema = definition2.get("responsiveValueSchema");
        if (slotSchema instanceof NativeJsonDomObject)
          for (const diagnostic2 of this.TryValidateEmbeddedSchema(slotSchema.toJsonString(), item3))
            this.AppendEmbeddedDiagnostic(issues, diagnostic2, slotPath, item3);
        else
          this.ValidateScalar(item3, nativeListObject(definition2.get("valueType")).getValue(nativeJsonDomTypes.string), definition2, slotPath, issues);
      }
      return;
    }
    const properties3 = definition2.get("properties");
    if (properties3 instanceof NativeJsonDomObject) {
      if (!(value3 instanceof NativeJsonDomObject)) {
        issues.push(this.Error("VALUE_TYPE_INVALID", path, "Expected an object.", value3));
        return;
      }
      const required12 = definition2.get("required");
      if (required12 instanceof NativeJsonDomArray)
        for (const name of required12) {
          const key2 = name instanceof NativeJsonDomValue ? name.tryGetValue(nativeJsonDomTypes.string) : null;
          if (key2?.success && key2.value !== null && value3.get(key2.value) === null)
            issues.push(this.Error("PROPERTY_REQUIRED", nativeWorkflowFormJsonPath(path, key2.value), "Required setting is missing.", value3));
        }
      this.ValidateDocumentProperties(value3, properties3, path, issues);
      return;
    }
    const valueType2 = definition2.get("valueType")?.getValue(nativeJsonDomTypes.string);
    if (valueType2 == null || isBuilderWhitespace(valueType2)) {
      issues.push(this.Error("SCHEMA_PROPERTY_INVALID", path, "A property definition must specify properties or valueType.", value3));
      return;
    }
    if (definition2.get("allowDevice")?.getValue(nativeJsonDomTypes.boolean) === true && value3 instanceof NativeJsonDomArray) {
      if (ordinalIgnoreCaseKey(valueType2) === "ARRAY")
        return;
      for (let index3 = 0; index3 < value3.count; index3++) {
        const item3 = value3.getAt(index3);
        if (item3 !== null)
          this.ValidateScalar(item3, valueType2, definition2, `${path}[${index3}]`, issues);
      }
      return;
    }
    this.ValidateScalar(value3, valueType2, definition2, path, issues);
    if (definition2.get("validateItems")?.getValue(nativeJsonDomTypes.boolean) === true) {
      const itemDefinition = definition2.get("items");
      if (itemDefinition instanceof NativeJsonDomObject && value3 instanceof NativeJsonDomArray)
        for (let index3 = 0; index3 < value3.count; index3++) {
          const item3 = value3.getAt(index3);
          if (item3 !== null)
            this.ValidateDefinition(item3, itemDefinition, `${path}[${index3}]`, issues);
          else
            issues.push(this.Error("VALUE_TYPE_INVALID", `${path}[${index3}]`, "Expected a setting object."));
        }
    }
  }
  ValidateScalar(value3, valueType2, definition2, path, issues) {
    if (definition2.get("isFormulaVars")?.getValue(nativeJsonDomTypes.boolean) === true && value3 instanceof NativeJsonDomObject) {
      let validReference = true;
      for (const key2 of ["exprType", "valueType", "id", "type", "name"]) {
        const node3 = value3.get(key2), text58 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
        if (!text58?.success || text58.value === null || isBuilderWhitespace(text58.value)) {
          validReference = false;
          break;
        }
      }
      validReference = validReference && nativeListObject(value3.get("type")).getValue(nativeJsonDomTypes.string) === "expr" && ["variable", "list_field", "application", "simple"].includes(nativeListObject(value3.get("exprType")).getValue(nativeJsonDomTypes.string));
      if (!validReference) {
        issues.push(this.Error("FORMULA_VARIABLE_INVALID", path, "Expected a complete variable, List field, context, instance, or static reference object.", value3));
        return;
      }
      if (valueType2 === "string")
        return;
    }
    const alternatives = definition2.get("acceptedValueTypes");
    let matches7;
    if (alternatives instanceof NativeJsonDomArray) {
      matches7 = false;
      for (const type3 of alternatives) {
        const name = type3 instanceof NativeJsonDomValue ? type3.tryGetValue(nativeJsonDomTypes.string) : null;
        if (name?.success && name.value !== null && (name.value === "string" ? value3.getValueKind() === "String" : this.MatchesValueType(value3, name.value))) {
          matches7 = true;
          break;
        }
      }
    } else
      matches7 = this.MatchesValueType(value3, valueType2);
    if (!matches7) {
      issues.push(this.Error("VALUE_TYPE_INVALID", path, `Expected '${valueType2 ?? ""}' but found '${value3.getValueKind().toLowerCase()}'.`, value3));
      return;
    }
    if (ordinalIgnoreCaseKey(nativeListObject(valueType2)) === "ENUM") {
      const enumValues = definition2.get("enum");
      if (enumValues instanceof NativeJsonDomObject) {
        const text58 = value3.toJsonString();
        let start = 0, end = text58.length;
        while (start < end && text58[start] === '"')
          start++;
        while (end > start && text58[end - 1] === '"')
          end--;
        const actual = text58.slice(start, end);
        if (!this.MatchesEnumValue(enumValues, actual))
          issues.push(this.Error("ENUM_VALUE_INVALID", path, `Value '${actual}' is not one of the documented enum values.`, value3));
      }
    }
    const schemaText = definition2.get("validationSchema")?.toJsonString() ?? definition2.get("description")?.getValue(nativeJsonDomTypes.string);
    if (schemaText !== null && schemaText !== void 0 && trimBuilderWhitespace(schemaText).startsWith("{")) {
      const embeddedIssues = this.TryValidateEmbeddedSchema(schemaText, value3);
      if (embeddedIssues.length > 0)
        for (const diagnostic2 of embeddedIssues) {
          const fragment = NativeFormJsonPointer.Get(value3, diagnostic2.instancePointer, this.Operations.CurrentCulture);
          issues.push(this.Error(diagnostic2.code, appendNativeWorkflowFormJsonPointer(path, diagnostic2.instancePointer, this.Operations.CurrentCulture), diagnostic2.message, fragment ?? value3, diagnostic2.schemaPointer, diagnostic2.suggestedFix));
        }
    }
  }
  MatchesEnumValue(enumValues, actual) {
    return enumValues.containsKey(actual) || enumValues.containsKey("{LayoutID}") && actual.length > 0 && !/[^0-9]/.test(actual);
  }
  MatchesValueType(value3, valueType2) {
    switch (this.Operations.ToLowerInvariant(nativeListObject(valueType2))) {
      case "string":
        return value3 instanceof NativeJsonDomValue && ["String", "Number"].includes(value3.getValueKind());
      case "number":
        return value3 instanceof NativeJsonDomValue && value3.getValueKind() === "Number";
      case "boolean":
        return value3 instanceof NativeJsonDomValue && ["True", "False"].includes(value3.getValueKind());
      case "array":
        return value3 instanceof NativeJsonDomArray;
      case "object":
        return value3 instanceof NativeJsonDomObject;
      case "enum":
        return value3 instanceof NativeJsonDomValue && ["String", "Number"].includes(value3.getValueKind());
      default:
        return false;
    }
  }
};
function validateNativeWorkflowFormPropertyIssues(value3, definition2, path, operations) {
  return new NativeWorkflowFormPropertyValidator(operations).ValidateProperty(value3, definition2, path);
}

// dist/core/domains/workflow/form-schema-native.js
function validator2(context3) {
  return new NativeWorkflowFormPropertyValidator({
    JsonDomHashContext: context3.hashContext,
    CurrentCulture: context3.currentCultureIntegerInfo,
    ToLowerInvariant: (value3) => context3.ToLowerInvariant(value3),
    SerializeDefinitionNodeToElement: (value3, options) => context3.SerializeDefinitionNodeToElement(value3, options)
  });
}
function result2(issues) {
  return { valid: issues.length === 0, issues: issues.map((issue4) => ({
    code: issue4.Code,
    path: issue4.Path,
    message: issue4.Message,
    fragment: issue4.Fragment,
    schemaPath: issue4.SchemaPath,
    suggestedFix: issue4.SuggestedFix
  })) };
}
function validateNativeWorkflowFormProperty(value3, definition2, path, context3) {
  return result2(validator2(context3).ValidateProperty(value3, definition2, path));
}
function validateNativeWorkflowFormDocumentProperties(value3, definitions, path, context3) {
  const issues = [];
  validator2(context3).ValidateDocumentProperties(value3, definitions, path, issues);
  return result2(issues);
}
function validateNativeWorkflowFormPropertyTree(value3, definition2, path, context3) {
  const node3 = nativeFormImportDom(value3, context3.hashContext);
  if (node3 === null)
    return { valid: true, issues: [] };
  const schema4 = nativeFormImportDom(definition2, context3.hashContext);
  if (schema4 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return validateNativeWorkflowFormProperty(node3, schema4.asObject(), path, context3);
}

// dist/core/domains/form/native-workflow-form-frame.js
var frameEnum = {
  kind: "clr-enum",
  name: "Akmii.AIBuilder.Engine.Context.AIWorkflowFormContextFrameType",
  enumName: "AIWorkflowFormContextFrameType",
  underlying: "int32",
  flags: false,
  fields: [
    { name: "Request", value: 1n },
    { name: "Approve", value: 2n },
    { name: "PublicForm", value: 3n },
    { name: "Print", value: 4n },
    { name: "PrintV2", value: 5n }
  ],
  converter: { allowStrings: false, allowNumbers: true, namingPolicy: "none" }
};
var frameType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AIWorkflowFormContextFrame", constructorParameters: true, members: [
  { name: "Id", jsonName: "id", type: { kind: "string" } },
  { name: "Title", jsonName: "title", type: { kind: "string" } },
  { name: "Type", jsonName: "type", type: frameEnum }
] };
function readNativeWorkflowFormContextFrame(text58) {
  const value3 = deserializeNativeJson(text58, frameType, "context");
  return value3 === null ? null : {
    Id: value3.Id,
    Title: value3.Title,
    Type: Number(value3.Type)
  };
}
function writeNativeWorkflowFormContextFrame(value3) {
  return serializeNativeJson({ Id: value3.Id, Title: value3.Title, Type: BigInt(value3.Type) }, frameType, "context");
}
function getInt32(value3) {
  const raw3 = value3.getRawText();
  if (value3.valueKind !== "Number")
    throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'Number', but the target element has type '${value3.valueKind}'.`, nativeJsonRethrowableExceptionSource);
  try {
    return deserializeNativeJson(raw3, { kind: "int32" });
  } catch (error2) {
    if (!(error2 instanceof NativeJsonSerializerError) || error2.exceptionType !== "JsonException")
      throw error2;
    throw new NativeJsonValueError("FormatException", "One of the identified items was in an invalid format.", nativeJsonAssemblyExceptionSource);
  }
}
function tryCreateNativeWorkflowFormContextFrame(definition2) {
  const id11 = definition2.valueKind === "Object" ? definition2.tryGetProperty("id") : void 0;
  if (id11 === void 0)
    return null;
  const idText = id11.getString();
  if (idText === null)
    throw new NativeChildRuntimeError("AIExecutionStateException", "Workflow Form Context Frame definition id must be a non-empty string.", "AI_EXECUTION_INVALID_STATE");
  const title = definition2.getProperty("title").getString();
  if (title === null)
    throw new NativeChildRuntimeError("AIExecutionStateException", "Workflow Form Context Frame definition title must be a non-empty string.", "AI_EXECUTION_INVALID_STATE");
  const type3 = getInt32(definition2.getProperty("type"));
  if (!frameEnum.fields.some((field3) => field3.value === BigInt(type3)))
    throw new NativeChildRuntimeError("AIExecutionStateException", `Workflow Form Context Frame type '${type3}' is not supported.`, "AI_EXECUTION_INVALID_STATE");
  return { Id: trimBuilderWhitespace(idText), Title: trimBuilderWhitespace(title), Type: type3 };
}

// dist/core/domains/list/native-layout-contract.js
var setting2 = (Type, values3 = {}) => ({ Type, Properties: null, RequiredProperties: null, AllowedIntegerValues: null, AllowedStringValues: null, DefaultValue: null, ...values3 });
var set = (...values3) => new Set(values3);
var nativeDataListNewsOtherFieldNames = set("CreatedBy", "Created", "Modified", "ModifiedBy");
var emptySettings = /* @__PURE__ */ new Map();
var settings2 = /* @__PURE__ */ new Map([
  [100, /* @__PURE__ */ new Map([["Columns", setting2("object", { Properties: set("StartTime", "EndTime", "Title", "Description"), RequiredProperties: set("StartTime", "EndTime", "Title") })], ["Scope", setting2("integer", { AllowedIntegerValues: /* @__PURE__ */ new Set([2, 4, 8]) })]])],
  [102, /* @__PURE__ */ new Map([["Columns", setting2("object", { Properties: set("DateTime", "SubTitle", "Title", "Description"), RequiredProperties: set("DateTime", "Title") })], ["Scope", setting2("integer", { AllowedIntegerValues: /* @__PURE__ */ new Set([1, 2]) })]])],
  [998, /* @__PURE__ */ new Map([["Columns", setting2("integer", { DefaultValue: 2 })]])],
  [105, /* @__PURE__ */ new Map([["Scope", setting2("string", { AllowedStringValues: set("weeks", "month", "quarter", "year"), DefaultValue: "month" })]])]
]);
var viewProperties = new Map(Object.entries(LAYOUT_CONTRACTS).map(([type3, value3]) => [Number(type3), new Set(value3.view)]));
var extProperties = new Map(Object.entries(LAYOUT_CONTRACTS).map(([type3, value3]) => [Number(type3), new Set(value3.ext)]));
var requiredViewProperties = new Map(Object.entries(LAYOUT_CONTRACTS).map(([type3, value3]) => [Number(type3), new Set(value3.requiredView)]));
var requiredExtProperties = new Map(Object.entries(LAYOUT_CONTRACTS).map(([type3, value3]) => [Number(type3), new Set(value3.requiredExt)]));
var resources2 = new Map(Object.entries(LAYOUT_CONTRACTS).map(([type3, value3]) => [Number(type3), value3]));
function known(type3, values3) {
  const result3 = values3.get(type3);
  if (result3 !== void 0)
    return result3;
  throw new NativeJsonValueError("ArgumentOutOfRangeException", `Unsupported Data List layout Type. (Parameter 'type')
Actual value was ${type3}.`, void 0, "type");
}
function tryNativeDataListLayoutInt32(value3) {
  if (value3.valueKind !== "Number")
    return null;
  const node3 = NativeJsonDomNode.fromElement(value3), result3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue("System.Int32") : null;
  return result3?.success ? result3.value : null;
}
var nonempty14 = (value3) => value3.valueKind === "String" && !isBuilderWhitespace(value3.getString());
var hexDigits = (value3) => !/[^0-9a-fA-F]/.test(value3);
function hexColor(value3) {
  if (!nonempty14(value3))
    return false;
  const text58 = value3.getString();
  return text58[0] === "#" && [4, 5, 7, 9].includes(text58.length) && hexDigits(text58.slice(1));
}
function rowColorError(view3) {
  const colors = view3.tryGetProperty("rowColor");
  if (colors === void 0)
    return null;
  if (colors.valueKind !== "Array")
    return "LayoutView.rowColor must be an array.";
  const ids = /* @__PURE__ */ new Set();
  for (const color2 of colors.enumerateArray()) {
    if (color2.valueKind !== "Object")
      return "LayoutView.rowColor entries must be objects.";
    let value3 = color2.tryGetProperty("c");
    if (value3?.valueKind !== "String" || value3.getString().length !== 7 || value3.getString()[0] !== "#" || !hexDigits(value3.getString().slice(1)))
      return "LayoutView.rowColor[].c must use #RRGGBB format.";
    value3 = color2.tryGetProperty("id");
    const id11 = value3?.valueKind === "String" ? parseNativeGuid(value3.getString()) : null;
    if (id11 === null || ids.has(id11))
      return "LayoutView.rowColor[].id must be a unique UUID.";
    ids.add(id11);
    value3 = color2.tryGetProperty("r");
    if (value3?.valueKind !== "Array" || value3.getArrayLength() === 0)
      return "LayoutView.rowColor[].r must be a non-empty array.";
    for (const rule2 of value3.enumerateArray()) {
      if (rule2.valueKind !== "Object")
        return "LayoutView.rowColor[].r[] requires FieldName and integer Compare.";
      const field3 = rule2.tryGetProperty("FieldName");
      if (field3 === void 0 || !nonempty14(field3))
        return "LayoutView.rowColor[].r[] requires FieldName and integer Compare.";
      const compare = rule2.tryGetProperty("Compare");
      if (compare === void 0 || tryNativeDataListLayoutInt32(compare) === null)
        return "LayoutView.rowColor[].r[] requires FieldName and integer Compare.";
    }
  }
  return null;
}
function mobileError(type3, view3) {
  const columns = view3.tryGetProperty("layout");
  if (columns?.valueKind !== "Array")
    return null;
  const positions = /* @__PURE__ */ new Map();
  for (const column2 of columns.enumerateArray()) {
    if (column2.valueKind !== "Object")
      continue;
    const mobile = column2.tryGetProperty("Mobile");
    if (mobile === void 0)
      continue;
    const position = tryNativeDataListLayoutInt32(mobile);
    if (position === null || position < 0 || position > 5)
      return "LayoutView.layout[].Mobile must be an integer from 0 through 5.";
    if (type3 !== 0 && position !== 0)
      return "LayoutView.layout[].Mobile is supported only for List Type 0 and must be 0 for other layout Types.";
    if (position === 0)
      continue;
    const field3 = column2.tryGetProperty("FieldName"), name = field3?.valueKind === "String" ? field3.getString() ?? "<unknown>" : "<unknown>", existing = positions.get(position);
    if (existing !== void 0)
      return `LayoutView.layout[].Mobile position ${position} is assigned to both '${existing}' and '${name}'.`;
    positions.set(position, name);
  }
  return null;
}
function calendarColorError(value3, path) {
  if (value3.valueKind !== "Object")
    return `${path} must be an object containing background and color hex values for Calendar Type 100.`;
  const background = value3.tryGetProperty("background");
  if (background === void 0 || !hexColor(background))
    return `${path} must contain background and color hexadecimal CSS values for Calendar Type 100.`;
  const foreground = value3.tryGetProperty("color");
  if (foreground === void 0 || !hexColor(foreground))
    return `${path} must contain background and color hexadecimal CSS values for Calendar Type 100.`;
  return ordinalIgnoreCaseKey(background.getString()) === ordinalIgnoreCaseKey(foreground.getString()) ? `${path}.background and ${path}.color must not be the same for Calendar Type 100.` : null;
}
function calendarError(view3) {
  const defaultColor = view3.tryGetProperty("DefaultColor");
  if (defaultColor !== void 0) {
    const error2 = calendarColorError(defaultColor, "LayoutView.DefaultColor");
    if (error2 !== null)
      return error2;
  }
  const mappings = view3.tryGetProperty("ColorClassSetting");
  if (mappings !== void 0) {
    if (mappings.valueKind !== "Array")
      return "LayoutView.ColorClassSetting must be an array for Calendar Type 100.";
    for (const mapping2 of mappings.enumerateArray()) {
      if (mapping2.valueKind !== "Object")
        return "LayoutView.ColorClassSetting entries must be objects for Calendar Type 100.";
      const color2 = mapping2.tryGetProperty("Color");
      if (color2 === void 0)
        return "LayoutView.ColorClassSetting.Color is required for Calendar Type 100.";
      const error2 = calendarColorError(color2, "LayoutView.ColorClassSetting.Color");
      if (error2 !== null)
        return error2;
    }
  }
  const sources2 = view3.tryGetProperty("ExternalSetting");
  if (sources2 === void 0)
    return null;
  if (sources2.valueKind !== "Array")
    return "LayoutView.ExternalSetting must be an array for Calendar Type 100.";
  for (const source3 of sources2.enumerateArray()) {
    if (source3.valueKind !== "Object")
      return "LayoutView.ExternalSetting entries must be objects for Calendar Type 100.";
    if (source3.tryGetProperty("Begin") !== void 0 || source3.tryGetProperty("End") !== void 0 || source3.tryGetProperty("Title") !== void 0)
      return "External Calendar field mappings must be in ExternalSetting.Columns using StartTime, EndTime, and Title; Begin, End, and Title are not valid source properties.";
    const columns = source3.tryGetProperty("Columns");
    if (columns?.valueKind !== "Object")
      return "LayoutView.ExternalSetting.Columns must be an object for Calendar Type 100.";
    if (source3.tryGetProperty("AppID")?.valueKind !== "Number")
      return "LayoutView.ExternalSetting.AppID is required for Calendar Type 100.";
    const listId = source3.tryGetProperty("ListID");
    if (listId === void 0 || !nonempty14(listId))
      return "LayoutView.ExternalSetting.ListID is required for Calendar Type 100.";
    for (const name of ["StartTime", "EndTime", "Title"]) {
      const value3 = columns.tryGetProperty(name);
      if (value3 === void 0 || !nonempty14(value3))
        return `LayoutView.ExternalSetting.Columns.${name} is required for Calendar Type 100.`;
    }
    const viewMode = source3.tryGetProperty("View");
    if (viewMode !== void 0) {
      const mode = tryNativeDataListLayoutInt32(viewMode);
      if (mode !== 1 && mode !== 2)
        return "LayoutView.ExternalSetting.View must be 1 or 2 for Calendar Type 100.";
    }
    const color2 = source3.tryGetProperty("DefaultColor");
    if (color2 !== void 0) {
      const error2 = calendarColorError(color2, "LayoutView.ExternalSetting.DefaultColor");
      if (error2 !== null)
        return error2;
    }
  }
  return null;
}
function getNativeDataListLayoutSettingValidationError(type3, view3) {
  if (type3 === 998) {
    const otherFields = view3.tryGetProperty("OtherField");
    if (otherFields !== void 0) {
      if (otherFields.valueKind !== "Array")
        return "LayoutView.OtherField must contain only CreatedBy, Created, Modified, or ModifiedBy for News Type 998.";
      for (const field3 of otherFields.enumerateArray())
        if (field3.valueKind !== "String" || !nativeDataListNewsOtherFieldNames.has(field3.getString()))
          return "LayoutView.OtherField must contain only CreatedBy, Created, Modified, or ModifiedBy for News Type 998.";
    }
  }
  for (const [name, contract3] of settings2.get(type3) ?? emptySettings) {
    const value3 = view3.tryGetProperty(name);
    if (value3 === void 0)
      continue;
    const path = "LayoutView." + name;
    if (contract3.Type === "object") {
      if (value3.valueKind !== "Object")
        return `${path} must be an object for Type ${type3}.`;
      for (const property7 of value3.enumerateObject()) {
        if (!contract3.Properties.has(property7.name))
          return `${path}.${property7.name} is not valid for Type ${type3}.`;
        if (!nonempty14(property7.value))
          return `${path}.${property7.name} must be a non-empty string for Type ${type3}.`;
      }
      for (const property7 of contract3.RequiredProperties)
        if (value3.tryGetProperty(property7) === void 0)
          return `${path}.${property7} is required for Type ${type3}.`;
    } else if (contract3.Type === "integer") {
      const integer16 = tryNativeDataListLayoutInt32(value3);
      if (integer16 === null)
        return `${path} must be an integer for Type ${type3}.`;
      if (contract3.AllowedIntegerValues !== null && !contract3.AllowedIntegerValues.has(integer16))
        return `${path} must be one of ${[...contract3.AllowedIntegerValues].sort((a, b) => a - b).join(", ")} for Type ${type3}.`;
    } else {
      if (!nonempty14(value3))
        return `${path} must be a non-empty string for Type ${type3}.`;
      if (contract3.AllowedStringValues !== null && !contract3.AllowedStringValues.has(value3.getString()))
        return `${path} must be one of ${[...contract3.AllowedStringValues].sort().join(", ")} for Type ${type3}.`;
    }
  }
  return mobileError(type3, view3) ?? rowColorError(view3) ?? (type3 === 100 ? calendarError(view3) : null);
}
var nativeDataListLayoutContract = {
  NewsOtherFieldNames: nativeDataListNewsOtherFieldNames,
  IsKnownType: (type3) => viewProperties.has(type3),
  GetSchemaPath: (type3) => "schemas/datalist/layout/" + known(type3, resources2).schema + "/schema.json",
  GetSamplePath: (type3) => "samples/datalist/layout/" + known(type3, resources2).sample + ".json",
  GetSampleName: (type3) => known(type3, resources2).sample,
  GetViewProperties: (type3) => known(type3, viewProperties),
  GetExt1Properties: (type3) => known(type3, extProperties),
  GetRequiredViewProperties: (type3) => known(type3, requiredViewProperties),
  GetRequiredExt1Properties: (type3) => known(type3, requiredExtProperties),
  GetSettingContracts: (type3) => settings2.get(type3) ?? emptySettings,
  GetSettingValidationError: getNativeDataListLayoutSettingValidationError,
  GetSupportedTypes: (listType) => new Set(nativeLayoutTypes(listType))
};

// dist/core/domains/form-report/native-view-support.js
var requiredSource = (source3) => {
  if (source3 === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", void 0, "source");
  return source3;
};
function applyCompleteNativeFormReportDefaultViewDetail(views2, allowViewDetails, hashContext) {
  return requiredSource(views2).map((view3) => {
    if (view3 === null)
      throw new NativeReportNullReferenceError();
    if (!view3.IsDefault)
      return view3;
    const layout2 = NativeJsonDomNode.parse(view3.LayoutView.getRawText(), void 0, {}, hashContext)?.asObject() ?? new NativeJsonDomObject(void 0, void 0, hashContext);
    layout2.set("Attr_IsViewDetail", NativeJsonDomValue.create(allowViewDetails, nativeJsonDomTypes.boolean));
    return { ...view3, LayoutView: new NativeJsonElement(layout2.toJsonString("context"), { maxDepth: 224 }) };
  });
}
function completeNativeFormReportViewsForDataListValidation(views2, hashContext) {
  return requiredSource(views2).map((view3) => {
    if (view3 === null)
      throw new NativeReportNullReferenceError();
    if (view3.LayoutView.tryGetProperty("Attr_IsViewDetail") === void 0)
      return view3;
    const layout2 = NativeJsonDomNode.parse(view3.LayoutView.getRawText(), void 0, {}, hashContext)?.asObject() ?? new NativeJsonDomObject(void 0, void 0, hashContext);
    layout2.remove("Attr_IsViewDetail");
    return { ...view3, LayoutView: new NativeJsonElement(layout2.toJsonString("context"), { maxDepth: 224 }) };
  });
}
var otherFieldType = { kind: "object", name: "FormReportViewFieldValidator.OtherField", members: [{ name: "OtherField", type: { kind: "json-element" } }] };
var invalid17 = (message2) => {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
};
function isFieldBinding(path) {
  return path.endsWith(".FieldName") || path.endsWith(".SortName") && (path.startsWith("LayoutView.sort[") || path.startsWith("LayoutView.Sort[")) || path.endsWith(".left") && (path.startsWith("LayoutView.filter[") || path.startsWith("LayoutView.Filter[")) || [
    "LayoutView.TitleField",
    "LayoutView.ImageField",
    "LayoutView.SummaryField",
    "LayoutView.TaskNameField",
    "LayoutView.StartDateField",
    "LayoutView.EndDateField",
    "LayoutView.GroupByField",
    "LayoutView.ColorClass",
    "LayoutView.Columns.StartTime",
    "LayoutView.Columns.EndTime",
    "LayoutView.Columns.DateTime",
    "LayoutView.Columns.Title",
    "LayoutView.Columns.SubTitle",
    "LayoutView.Columns.Description",
    "Ext1.TitleField",
    "Ext1.CoverField",
    "Ext1.CategoryField"
  ].includes(path);
}
function validateCompleteNativeFormReportViewFields(view3, fields2, getSettingValidationError = getNativeDataListLayoutSettingValidationError) {
  if (view3 === null)
    throw new NativeReportNullReferenceError();
  if (view3.Type === 998) {
    const otherFields = view3.LayoutView.tryGetProperty("OtherField");
    if (otherFields !== void 0) {
      const error2 = getSettingValidationError(998, new NativeJsonElement(serializeNativeJson({ OtherField: otherFields }, otherFieldType, "default")));
      if (error2 !== null)
        invalid17(error2);
    }
  }
  const sourceFields = requiredSource(fields2), byName = /* @__PURE__ */ new Map();
  for (const field3 of sourceFields) {
    if (field3 === null)
      throw new NativeReportNullReferenceError();
    if (field3.FieldName === null)
      throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", void 0, "key");
    if (byName.has(field3.FieldName))
      throw new NativeJsonValueError("ArgumentException", `An item with the same key has already been added. Key: ${field3.FieldName}`);
    byName.set(field3.FieldName, field3);
  }
  const requireKnown = (name, path) => {
    const field3 = name === null || isBuilderWhitespace(name) ? void 0 : byName.get(name);
    if (field3 === void 0)
      return invalid17(`${path} references unknown backing List FieldName '${name ?? ""}'.`);
    return field3;
  };
  function visit3(element18, path) {
    if (element18.valueKind === "String") {
      if (isFieldBinding(path))
        requireKnown(element18.getString(), path);
      return;
    }
    if (element18.valueKind === "Array") {
      let index3 = 0;
      for (const child2 of element18.enumerateArray())
        visit3(child2, `${path}[${index3++}]`);
      return;
    }
    if (element18.valueKind !== "Object")
      return;
    const name = element18.tryGetProperty("FieldName");
    if (name?.valueKind === "String") {
      const id11 = element18.tryGetProperty("FieldID");
      if (id11?.valueKind === "String") {
        const field3 = requireKnown(name.getString(), `${path}.FieldName`);
        if (id11.getString() !== field3.FieldId)
          invalid17(`${path}.FieldID does not match backing List field '${field3.FieldName ?? ""}'.`);
      }
    }
    for (const property7 of element18.enumerateObject())
      if (property7.name !== "ExternalSetting")
        visit3(property7.value, `${path}.${property7.name}`);
  }
  visit3(view3.LayoutView, "LayoutView");
  if (view3.Ext1?.valueKind === "Object")
    for (const property7 of ["TitleField", "CoverField", "CategoryField"]) {
      const descriptor2 = view3.Ext1.tryGetProperty(property7);
      if (descriptor2 !== void 0)
        visit3(descriptor2, `Ext1.${property7}`);
    }
}

// dist/core/domains/form/native-init-support.js
function invalidData4(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function readNativeFormRequiredString(control, name, description = "Form object") {
  if (control === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const node3 = control.get(name);
  const result3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
  return result3?.success && typeof result3.value === "string" && !isBuilderWhitespace(result3.value) ? result3.value : invalidData4(`${description} must contain a non-empty ${name}.`);
}
function projectNativeFormControl(control) {
  const id11 = readNativeFormRequiredString(control, "id"), type3 = readNativeFormRequiredString(control, "type");
  const result3 = new NativeJsonDomObject(void 0, void 0, control.hashContext);
  result3.set("id", NativeJsonDomValue.create(id11, nativeJsonDomTypes.string));
  result3.set("type", NativeJsonDomValue.create(type3, nativeJsonDomTypes.string));
  result3.set("label", control.get("label")?.deepClone() ?? null);
  result3.set("nv_label", control.get("nv_label")?.deepClone() ?? null);
  const children3 = new NativeJsonDomArray();
  const source3 = control.get("children");
  if (source3 instanceof NativeJsonDomArray) {
    for (const child2 of source3) {
      if (!(child2 instanceof NativeJsonDomObject))
        invalidData4(`Control '${id11}' contains a non-object child.`);
      children3.add(projectNativeFormControl(child2));
    }
  }
  result3.set("children", children3);
  return result3;
}
function projectNativeFormRoots(root2) {
  const result3 = new NativeJsonDomArray();
  for (const child2 of root2.asArray()) {
    if (!(child2 instanceof NativeJsonDomObject))
      invalidData4("Every form child must be a control object.");
    result3.add(projectNativeFormControl(child2));
  }
  return result3;
}
function projectNativeFormControlSummary(control) {
  const result3 = new NativeJsonDomObject(void 0, void 0, control.hashContext);
  result3.set("id", NativeJsonDomValue.create(readNativeFormRequiredString(control, "id"), nativeJsonDomTypes.string));
  result3.set("type", NativeJsonDomValue.create(readNativeFormRequiredString(control, "type"), nativeJsonDomTypes.string));
  for (const name of ["label", "nv_label", "binding"])
    result3.set(name, control.get(name)?.deepClone() ?? null);
  return result3;
}
function projectNativeFormControlSummaryTree(control) {
  const result3 = projectNativeFormControlSummary(control), source3 = control.get("children");
  if (source3 instanceof NativeJsonDomArray) {
    const children3 = new NativeJsonDomArray();
    for (const child2 of source3) {
      if (!(child2 instanceof NativeJsonDomObject))
        invalidData4(`Control '${readNativeFormRequiredString(control, "id")}' contains a non-object child.`);
      children3.add(projectNativeFormControlSummaryTree(child2));
    }
    result3.set("children", children3);
  }
  return result3;
}
function projectNativeFormControlDetails(control, recursiveChildren = false) {
  const result3 = new NativeJsonDomObject(void 0, void 0, control.hashContext);
  for (const [name, value3] of control)
    if (name !== "children")
      result3.set(name, value3?.deepClone() ?? null);
  const children3 = new NativeJsonDomArray(), source3 = control.get("children");
  if (source3 instanceof NativeJsonDomArray) {
    for (const child2 of source3) {
      if (!(child2 instanceof NativeJsonDomObject))
        invalidData4(`Control '${readNativeFormRequiredString(control, "id")}' contains a non-object child.`);
      children3.add(recursiveChildren ? projectNativeFormControlSummaryTree(child2) : projectNativeFormControlSummary(child2));
    }
  }
  result3.set("children", children3);
  return result3;
}
function updateNativeWorkflowFormHeadingTitles(formDefinition, name, description) {
  const root2 = nativeFormDomView(formDefinition);
  for (const [label, value3] of [["page_title_text", name], ["page_title_description", description]]) {
    const match2 = nativeFormFind(root2, (control) => nativeFormTryString(control.get("nv_label")) === label);
    const heading = match2 === void 0 ? null : nativeFormDomNode(match2);
    const title = heading?.get("attrs")?.get("headc")?.get("title");
    if (title instanceof NativeJsonDomObject)
      title.set("value", NativeJsonDomValue.create(value3, nativeJsonDomTypes.string));
  }
}
function findPublicFormControl(node3, label) {
  if (node3 instanceof NativeJsonDomObject && node3.get("nv_label")?.getValue(nativeJsonDomTypes.string) === label)
    return node3;
  if (node3 instanceof NativeJsonDomObject) {
    for (const [, child2] of node3) {
      const result3 = findPublicFormControl(child2, label);
      if (result3 !== null)
        return result3;
    }
  } else if (node3 instanceof NativeJsonDomArray) {
    for (const child2 of node3) {
      const result3 = findPublicFormControl(child2, label);
      if (result3 !== null)
        return result3;
    }
  }
  return null;
}
function setNativePublicFormHeadingValue(definition2, label, value3) {
  const control = findPublicFormControl(definition2.get("children"), label);
  const attrs = control?.get("attrs");
  if (!(attrs instanceof NativeJsonDomObject))
    return;
  const headc = attrs.get("headc");
  if (!(headc instanceof NativeJsonDomObject))
    return;
  const title = headc.get("title");
  (title instanceof NativeJsonDomObject ? title : headc).set("value", NativeJsonDomValue.create(value3, nativeJsonDomTypes.string));
}
function readNativeDataListFormOptionalString(control, name) {
  if (control === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const node3 = control.get(name);
  const value3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
  return value3?.success ? value3.value : null;
}
function readNativeDataListFormOptionalBoolean(control, name) {
  if (control === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const node3 = control.get(name);
  const value3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.boolean) : null;
  return value3?.success ? value3.value : null;
}
function summarizeNativeDataListForm(node3) {
  if (node3 instanceof NativeJsonDomArray)
    return [...node3].map(summarizeNativeDataListForm);
  if (!(node3 instanceof NativeJsonDomObject) || !node3.containsKey("type"))
    return {};
  const id11 = readNativeDataListFormOptionalString(node3, "id"), type3 = readNativeDataListFormOptionalString(node3, "type"), label = node3.get("label")?.deepClone() ?? null;
  const nv_label = readNativeDataListFormOptionalString(node3, "nv_label"), binding3 = readNativeDataListFormOptionalString(node3, "binding"), fieldID = readNativeDataListFormOptionalString(node3, "fieldID");
  const isSystem = readNativeDataListFormOptionalBoolean(node3, "isSystem"), children3 = node3.get("children");
  return {
    id: id11,
    type: type3,
    label,
    nv_label,
    binding: binding3,
    fieldID,
    isSystem,
    children: children3 instanceof NativeJsonDomArray ? [...children3].map(summarizeNativeDataListForm) : []
  };
}

// dist/core/domains/form/native-control-model-context.js
function nullReference3() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function frames(scope) {
  if (scope === null)
    nullReference3();
  if (scope.Frames === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return scope.Frames;
}
function kind2(frame3) {
  return frame3 === null ? nullReference3() : frame3.Kind;
}
function getString(source3, name) {
  const value3 = source3.tryGetProperty(name);
  return value3?.valueKind === "String" ? value3.getString() : null;
}
function getProperty(source3, name) {
  return source3.tryGetProperty(name)?.clone() ?? null;
}
function getObjectProperty(source3, ...path) {
  let current = source3;
  for (const name of path) {
    const value3 = current.valueKind === "Object" ? current.tryGetProperty(name) : void 0;
    if (value3?.valueKind !== "Object")
      return null;
    current = value3;
  }
  return current;
}
function getChildren(source3) {
  const value3 = source3.tryGetProperty("children");
  return value3?.valueKind === "Array" ? { [Symbol.iterator]: () => value3.enumerateArray()[Symbol.iterator]() } : [];
}
function parseNativeWorkflowControlModelIntent(intent3) {
  if (intent3.valueKind !== "Object" || intent3.tryGetProperty("controlType") !== void 0)
    return intent3;
  const instructions = intent3.tryGetProperty("Instructions");
  if (instructions?.valueKind !== "String")
    return intent3;
  try {
    const parsed = new NativeJsonElement(instructions.getString());
    return parsed.valueKind === "Object" ? parsed.clone() : intent3;
  } catch (error2) {
    if (error2 instanceof NativeJsonParseError)
      return intent3;
    throw error2;
  }
}
function enrichCurrentControlFrame(scope, definition2, bindings) {
  if (definition2 === null || definition2.valueKind !== "Object")
    return scope;
  const id11 = getString(definition2, "id"), type3 = getString(definition2, "type"), label = getString(definition2, "label");
  if (id11 === null || type3 === null || label === null)
    return scope;
  const values3 = [...frames(scope)];
  let index3 = -1;
  for (let at6 = values3.length - 1; at6 >= 0; at6--) {
    const name = kind2(values3[at6]);
    if (name === null)
      nullReference3();
    if (name.startsWith("workflow.form.control")) {
      index3 = at6;
      break;
    }
  }
  if (index3 < 0)
    return scope;
  values3[index3] = bindings.CreateFrame(values3[index3].Kind, id11, { value: { id: id11, type: type3, label }, type: {
    kind: "object",
    name: "System.Object",
    members: ["id", "type", "label"].map((name) => ({ name, type: { kind: "string" } }))
  } });
  return { ...scope, Frames: values3 };
}
function resolveControlSchema(intent3, scope) {
  const controlType2 = getString(intent3, "controlType");
  let selected = null;
  for (const frame3 of frames(scope)) {
    if (kind2(frame3) !== "workflow.control.schema")
      continue;
    const schema4 = frame3.Data === null ? null : readNativeWorkflowControlSchemaContext(frame3.Data.getRawText());
    if ((schema4?.ControlType ?? null) === controlType2)
      selected = schema4;
  }
  return selected !== null ? selected.ControlSchema.clone() : intent3.valueKind === "Object" ? getProperty(intent3, "controlSchema") : null;
}
function summarizeIntent(intent3, schemaAvailable, includeRequirement) {
  intent3 = parseNativeWorkflowControlModelIntent(intent3);
  if (intent3.valueKind !== "Object")
    return {};
  return {
    key: getString(intent3, "key"),
    title: getString(intent3, "title"),
    requirement: includeRequirement ? getString(intent3, "requirement") : null,
    operation: getString(intent3, "operation") ?? "create",
    controlType: getString(intent3, "controlType"),
    controlSchemaAvailable: schemaAvailable,
    parentControlId: getString(intent3, "parentControlId"),
    requestedChanges: getProperty(intent3, "requestedChanges"),
    dataSource: getProperty(intent3, "dataSource"),
    fields: getProperty(intent3, "fields"),
    targetControlId: getString(intent3, "targetControlId"),
    existingControlAvailable: intent3.tryGetProperty("existingControl") !== void 0,
    standaloneDebug: intent3.tryGetProperty("standaloneDebug")?.valueKind === "True"
  };
}
function collectFieldBindings(node3, fields2) {
  const attributes4 = getObjectProperty(node3, "attrs"), field3 = attributes4 === null ? null : getString(attributes4, "obj-f");
  if (field3 !== null && !fields2.includes(field3))
    fields2.push(field3);
  for (const child2 of getChildren(node3))
    collectFieldBindings(child2, fields2);
}
function getFieldBindings(node3) {
  const fields2 = [];
  collectFieldBindings(node3, fields2);
  return fields2;
}
function collectCollectionsWithPaths(node3, path, collections) {
  if (node3.valueKind !== "Object")
    return;
  if (getString(node3, "type") === "collection")
    collections.push({ Value: node3, Path: path });
  let index3 = 0;
  for (const child2 of getChildren(node3))
    collectCollectionsWithPaths(child2, `${path}/children/${index3++}`, collections);
}
function summarizeCollection(root2, primaryCollectionId) {
  const collections = [];
  collectCollectionsWithPaths(root2, "", collections);
  const matches7 = getString(root2, "type") === "collection" ? [collections[0]] : primaryCollectionId !== null && !isBuilderWhitespace(primaryCollectionId) ? collections.filter((item3) => getString(item3.Value, "id") === primaryCollectionId) : collections;
  if (matches7.length !== 1)
    return null;
  const found = matches7[0], value3 = found.Value, data2 = getObjectProperty(value3, "attrs", "data");
  const source3 = data2 === null ? null : getObjectProperty(data2, "list");
  let listColumns = null;
  for (const child2 of getChildren(value3))
    if (getString(child2, "type") === "list-columns") {
      listColumns = child2;
      break;
    }
  const id11 = getString(value3, "id"), path = found.Path, label = getString(value3, "label"), clonedSource = source3?.clone() ?? null;
  const sort = data2 === null ? null : getProperty(data2, "sort"), pageSize = data2 === null ? null : getProperty(data2, "ps");
  const limit = data2 === null ? null : getProperty(data2, "limit");
  const columnSource = listColumns === null ? [] : getChildren(listColumns);
  function* columns() {
    for (const column2 of columnSource) {
      if (getString(column2, "type") !== "list-column")
        continue;
      const columnId = getString(column2, "id"), titleValue2 = getObjectProperty(column2, "attrs", "title");
      const title = titleValue2 === null ? null : getString(titleValue2, "value");
      const sorting = getObjectProperty(column2, "attrs"), sortingEnabled = sorting === null ? null : getProperty(sorting, "sortingEnabled");
      const sortingAttributes = getObjectProperty(column2, "attrs"), sortingField = sortingAttributes === null ? null : getString(sortingAttributes, "sortingField");
      yield { columnId, title, sortingEnabled, sortingField, fields: getFieldBindings(column2) };
    }
  }
  return { id: id11, path, label, source: clonedSource, sort, pageSize, limit, columns: listColumns === null ? [] : { [Symbol.iterator]: columns } };
}
function summarizeDefinition(definition2, primaryCollectionId) {
  if (definition2.valueKind !== "Object")
    return { initialized: true };
  const children3 = definition2.tryGetProperty("children"), childCount = children3?.valueKind === "Array" ? children3.getArrayLength() : 0;
  return {
    initialized: true,
    id: getString(definition2, "id"),
    type: getString(definition2, "type"),
    label: getString(definition2, "label"),
    childCount,
    collection: summarizeCollection(definition2, primaryCollectionId)
  };
}
function buildNativeWorkflowControlModelContext(first2, second, third, fourth, fifth) {
  if (first2 === null)
    nullReference3();
  if (!(first2 instanceof NativeJsonElement))
    return buildNativeWorkflowControlModelContext(first2.ControlIntent, first2.ContextScope, second, third, fourth);
  const intent3 = first2, scope = second, plan = third, state2 = fourth, bindings = fifth;
  let pendingFormulas = null;
  if (bindings.ControlStateType.is(state2))
    pendingFormulas = state2.PendingFormulaArtifacts;
  else
    for (const port of [bindings.Analytics, bindings.Table, bindings.Kanban, bindings.Gantt, bindings.Collection, bindings.Sublist]) {
      if (port.StateType.is(state2)) {
        pendingFormulas = port.GetPendingFormulaArtifacts(state2);
        break;
      }
    }
  const pendingExpressions = bindings.ControlStateType.is(state2) ? state2.PendingExpressionArtifacts : null;
  if (state2 === null)
    nullReference3();
  const effectiveScope = enrichCurrentControlFrame(scope, state2.Definition, bindings), parsedIntent = parseNativeWorkflowControlModelIntent(intent3);
  const controlSchema = resolveControlSchema(parsedIntent, scope);
  let controlSummary = null;
  if (bindings.ControlStateType.is(state2) && state2.Definition !== null) {
    const node3 = NativeJsonDomNode.parse(state2.Definition.getRawText(), void 0, {}, bindings.JsonDomHashContext);
    if (node3 === null)
      nullReference3();
    controlSummary = projectNativeFormControlDetails(node3.asObject(), true);
  }
  if (controlSummary !== null && parsedIntent.valueKind === "Object") {
    const input2 = parsedIntent.tryGetProperty("controlSummary");
    if (input2 !== void 0 && NativeJsonDomNode.deepEquals(controlSummary, NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, bindings.JsonDomHashContext)))
      controlSummary = null;
  }
  const startsFromSample = getString(parsedIntent, "operation") !== "update" || parsedIntent.valueKind === "Object" && parsedIntent.tryGetProperty("startsFromSample")?.valueKind === "True";
  const model5 = {
    contextScope: { ...effectiveScope, Frames: frames(effectiveScope).filter((frame3) => kind2(frame3) !== "workflow.control.schema") },
    control: summarizeIntent(intent3, controlSchema !== null, !bindings.ControlStateType.is(state2)),
    controlSchema,
    plan: plan?.clone() ?? null,
    initialControl: !bindings.ControlStateType.is(state2) && startsFromSample && state2.Definition !== null ? state2.Definition.clone() : null,
    controlSummary,
    state: state2.Definition === null ? null : summarizeDefinition(state2.Definition, bindings.Collection.StateType.is(state2) ? bindings.Collection.GetSelectedSample(state2)?.PrimaryCollectionNodeId ?? null : null),
    pendingChildArtifacts: pendingFormulas === null ? null : { formulas: pendingFormulas, expressions: pendingExpressions }
  };
  return "Required Agent inputs (immutable trusted data):\n" + bindings.SerializeContextModel(model5) + "\n\nUse control_read for a required non-root branch instead of requesting the full control subtree.";
}

// dist/core/domains/workflow/native-workflow-definitions.js
var ns4 = "Akmii.AIBuilder.Engine.Context.";
var string19 = { kind: "string" };
var int2 = { kind: "int32" };
var element4 = { kind: "json-element" };
var elements = { kind: "array", element: element4 };
var nativeEmptyWorkflowVariables = { Basic: [], ListReferences: [], Filters: [], TemporaryVariables: [], ExtensionData: null };
var nativeScheduledWorkflowSettingsJsonType = { kind: "object", name: ns4 + "ScheduledWorkflowSettings", members: [
  { name: "TimeZone", jsonName: "TimeZone", type: string19, required: true },
  { name: "Times", jsonName: "Times", type: { kind: "array", element: string19 }, required: true },
  ...["StartDate", "EndDate", "Frequency"].map((name) => ({ name, jsonName: name, type: string19, required: true })),
  { name: "Interval", jsonName: "Interval", type: int2 },
  { name: "Values", jsonName: "Values", type: { kind: "array", element: string19 }, ignore: "null" },
  { name: "IsWorkday", jsonName: "IsWorkday", type: { kind: "boolean" } }
] };
var nativeWorkflowNoRuleInfoJsonType = { kind: "object", name: ns4 + "FormNoRuleInfo", members: [
  { name: "Prefix", jsonName: "Prefix", type: string19, required: true },
  ...["StartIndex", "CustomLength", "AutoIncrement"].map((name) => ({ name, jsonName: name, type: int2 }))
] };
var nativeWorkflowFormDefinitionJsonType = { kind: "object", name: ns4 + "WorkflowFormDefinition", members: [
  { name: "Id", jsonName: "id", type: string19, required: true },
  { name: "Type", jsonName: "type", type: int2 },
  { name: "Name", jsonName: "name", type: string19 },
  { name: "Title", jsonName: "title", type: string19, required: true },
  { name: "PageType", jsonName: "pagetype", type: int2 }
] };
var nativeWorkflowNodeStencilDefinitionJsonType = { kind: "object", name: ns4 + "WorkflowNodeStencilDefinition", extensionData: "ExtensionData", members: [
  { name: "Id", jsonName: "id", type: string19, required: true }
] };
var nativeWorkflowNodePositionDefinitionJsonType = { kind: "object", name: ns4 + "WorkflowNodePositionDefinition", constructorParameters: true, members: [
  { name: "X", jsonName: "x", type: { kind: "decimal" } },
  { name: "Y", jsonName: "y", type: { kind: "decimal" } }
] };
var nativeWorkflowNodeReferenceDefinitionJsonType = { kind: "object", name: ns4 + "WorkflowNodeReferenceDefinition", constructorParameters: true, members: [
  { name: "Id", jsonName: "id", type: string19 },
  { name: "ResourceId", jsonName: "resourceid", type: string19 }
] };
var nativeWorkflowNodeDefinitionJsonType = { kind: "object", name: ns4 + "WorkflowNodeDefinition", extensionData: "ExtensionData", members: [
  { name: "Id", jsonName: "id", type: string19, required: true },
  { name: "ResourceId", jsonName: "resourceid", type: string19, required: true },
  { name: "Stencil", jsonName: "stencil", type: nativeWorkflowNodeStencilDefinitionJsonType, required: true },
  { name: "Properties", jsonName: "properties", type: element4 },
  { name: "Position", jsonName: "position", type: nativeWorkflowNodePositionDefinitionJsonType },
  ...["Incoming", "Outgoing"].map((name) => ({ name, jsonName: name.toLowerCase(), type: { kind: "array", element: nativeWorkflowNodeReferenceDefinitionJsonType } })),
  { name: "Source", jsonName: "source", type: nativeWorkflowNodeReferenceDefinitionJsonType },
  { name: "Target", jsonName: "target", type: nativeWorkflowNodeReferenceDefinitionJsonType }
] };
var nativeWorkflowNodeGraphDefinitionJsonType = { kind: "object", name: ns4 + "WorkflowNodeGraphDefinition", members: [
  { name: "Nodes", jsonName: "nodes", type: { kind: "array", element: nativeWorkflowNodeDefinitionJsonType }, required: true }
] };
var NativeWorkflowFormDefinitionValue = class {
  Members;
  constructor(Members) {
    this.Members = Members;
  }
  get Id() {
    return this.Members.Id;
  }
  get Type() {
    return this.Members.Type;
  }
  get Name() {
    return this.Members.Name;
  }
  get Title() {
    return this.Members.Title;
  }
  get PageType() {
    return this.Members.PageType;
  }
};
var NativeWorkflowNodeDefinitionValue = class {
  Members;
  constructor(Members) {
    this.Members = Members;
  }
  get Id() {
    return this.Members.Id;
  }
  get ResourceId() {
    return this.Members.ResourceId;
  }
  get Stencil() {
    return this.Members.Stencil;
  }
  get Properties() {
    return this.Members.Properties;
  }
  get Position() {
    return this.Members.Position;
  }
  get Incoming() {
    return this.Members.Incoming;
  }
  get Outgoing() {
    return this.Members.Outgoing;
  }
  get Source() {
    return this.Members.Source;
  }
  get Target() {
    return this.Members.Target;
  }
  get ExtensionData() {
    return this.Members.ExtensionData;
  }
};
var nativeWorkflowFormDefinitionType = {
  name: "WorkflowFormDefinition",
  is: (value3) => value3 instanceof NativeWorkflowFormDefinitionValue,
  serialize: (value3) => serializeNativeJson(value3.Members, nativeWorkflowFormDefinitionJsonType, "context"),
  deserialize(json6) {
    const value3 = deserializeNativeJson(json6, nativeWorkflowFormDefinitionJsonType, "context");
    return value3 === null ? null : new NativeWorkflowFormDefinitionValue(value3);
  }
};
var nativeWorkflowNodeDefinitionType = {
  name: "WorkflowNodeDefinition",
  is: (value3) => value3 instanceof NativeWorkflowNodeDefinitionValue,
  serialize: (value3) => serializeNativeJson(value3.Members, nativeWorkflowNodeDefinitionJsonType, "context"),
  deserialize(json6) {
    const value3 = deserializeNativeJson(json6, nativeWorkflowNodeDefinitionJsonType, "context");
    return value3 === null ? null : new NativeWorkflowNodeDefinitionValue(value3);
  }
};
var readNativeWorkflowNodeGraphDefinition = (json6) => deserializeNativeJson(json6, nativeWorkflowNodeGraphDefinitionJsonType, "context");
var writeNativeWorkflowNodeGraphDefinition = (value3) => serializeNativeJson(value3, nativeWorkflowNodeGraphDefinitionJsonType, "context");
var knownBodyProperties = /* @__PURE__ */ new Set(["variables", "pageurls", "childshapes", "nodes", "workflowType", "graphver"]);
function converterError(message2) {
  throw new NativeJsonSerializerError("JsonException", message2, null, null, null);
}
function readNativeWorkflowDefinitionJson(root2, options, hashContext) {
  if (root2.valueKind !== "Object")
    converterError("Workflow definition must be an object.");
  const shapes = root2.tryGetProperty("childshapes"), legacy = root2.tryGetProperty("nodes");
  if (shapes !== void 0 && legacy !== void 0 && !NativeJsonDomNode.deepEquals(NativeJsonDomNode.parse(shapes.getRawText(), void 0, {}, hashContext), NativeJsonDomNode.parse(legacy.getRawText(), void 0, {}, hashContext)))
    converterError("Workflow childshapes and legacy nodes conflict.");
  const nodes2 = shapes ?? legacy;
  if (nodes2 !== void 0 && nodes2.valueKind !== "Array")
    converterError("Workflow childshapes must be an array.");
  const extension3 = new NativeJsonDictionary(element4);
  for (const property7 of root2.enumerateObject())
    if (!knownBodyProperties.has(property7.name))
      extension3.add(property7.name, property7.value.clone());
  const readProperty = (name, fallback3, type3) => {
    const value3 = root2.tryGetProperty(name);
    return value3 === void 0 ? fallback3 : deserializeNativeJson(value3.getRawText(), type3, options);
  };
  return {
    ExtensionData: extension3,
    Variables: readProperty("variables", nativeEmptyWorkflowVariables, nativeWorkflowVariablesJsonType),
    PageUrls: readProperty("pageurls", [], elements),
    Nodes: nodes2 === void 0 ? [] : deserializeNativeJson(nodes2.getRawText(), elements, options),
    WorkflowType: readProperty("workflowType", 0, int2),
    Graphver: readProperty("graphver", 2, int2)
  };
}
var bodyWriteType = { kind: "object", name: ns4 + "WorkflowDefinitionJson", extensionData: "ExtensionData", members: [
  { name: "Variables", jsonName: "variables", type: nativeWorkflowVariablesJsonType },
  { name: "PageUrls", jsonName: "pageurls", type: elements },
  { name: "Nodes", jsonName: "childshapes", type: elements },
  { name: "WorkflowType", jsonName: "workflowType", type: int2, ignore: "never", numberHandling: 0 },
  { name: "Graphver", jsonName: "graphver", type: int2, ignore: "never", numberHandling: 0 }
] };
function writeNativeWorkflowDefinitionJson(value3, options) {
  const extension3 = new NativeJsonDictionary(element4);
  for (const [key2, item3] of value3.ExtensionData ?? [])
    if (!knownBodyProperties.has(key2))
      extension3.add(key2, item3);
  const policy = resolveNativeJsonSerializerPolicy(options);
  const type3 = { ...bodyWriteType, members: bodyWriteType.members.map((member8) => member8.name === "WorkflowType" || member8.name === "Graphver" ? member8 : { ...member8, ignore: policy.defaultIgnoreCondition === "when-writing-null" ? "null" : "never" }) };
  return serializeNativeJson({
    Variables: value3.Variables,
    PageUrls: value3.PageUrls,
    Nodes: value3.Nodes,
    WorkflowType: value3.WorkflowType,
    Graphver: value3.Graphver,
    ExtensionData: extension3
  }, type3, options);
}
function createNativeWorkflowDefinitionJsonType(bodyType, reading = false) {
  return { kind: "object", name: ns4 + "WorkflowDefinition", extensionData: "ExtensionData", members: [
    { name: "Id", jsonName: "id", type: string19, ignore: "null" },
    { name: "Key", jsonName: "key", type: string19, required: true },
    { name: "Name", jsonName: "Name", type: string19, required: true },
    { name: "Description", jsonName: "Description", type: string19, defaultValue: "" },
    { name: "Settings", jsonName: "Settings", type: nativeScheduledWorkflowSettingsJsonType, ignore: "null" },
    { name: "WorkflowType", jsonName: "workflowType", type: int2, ...reading ? { ignore: "always" } : {} },
    { name: "NoRule", jsonName: "NoRule", type: nativeWorkflowNoRuleInfoJsonType, ignore: "null" },
    { name: "RequestTitle", jsonName: "requestTitle", type: string19, ignore: "null" },
    { name: "DefinitionJson", jsonName: "definitionJson", type: bodyType, required: true }
  ] };
}
var NativeWorkflowDefinitionValue = class {
  Members;
  constructor(Members) {
    this.Members = Members;
  }
  get ExtensionData() {
    return this.Members.ExtensionData;
  }
  get Id() {
    return this.Members.Id;
  }
  get Key() {
    return this.Members.Key;
  }
  get Name() {
    return this.Members.Name;
  }
  get Description() {
    return this.Members.Description;
  }
  get Settings() {
    return this.Members.Settings;
  }
  get NoRule() {
    return this.Members.NoRule;
  }
  get RequestTitle() {
    return this.Members.RequestTitle;
  }
  get DefinitionJson() {
    return this.Members.DefinitionJson;
  }
  get WorkflowType() {
    if (this.DefinitionJson === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    return this.DefinitionJson.WorkflowType;
  }
};
function createNativeWorkflowDefinitionCodec(bodyType) {
  const ReadJsonType = createNativeWorkflowDefinitionJsonType(bodyType, true), WriteJsonType = createNativeWorkflowDefinitionJsonType(bodyType);
  const Materialize = (value3) => new NativeWorkflowDefinitionValue(value3);
  return {
    name: "WorkflowDefinition",
    ReadJsonType,
    WriteJsonType,
    Materialize,
    is: (value3) => value3 instanceof NativeWorkflowDefinitionValue,
    serialize: (value3) => serializeNativeJson(value3, WriteJsonType, "context"),
    deserialize(json6) {
      const value3 = deserializeNativeJson(json6, ReadJsonType, "context");
      return value3 === null ? null : Materialize(value3);
    }
  };
}

// dist/core/domains/workflow/native-workflow-initialization.js
var infoType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AIWorkflowInfoContext", constructorParameters: true, members: [
  ...["Id", "Key", "Name", "Description"].map((name) => ({ name, type: { kind: "string" } })),
  { name: "WorkflowType", type: { kind: "int32" } }
] };
var nativeWorkflowContextRequirementsJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AIWorkflowContextRequirements",
  constructorParameters: true,
  members: [
    { name: "Workflow", type: infoType },
    { name: "Variables", type: nativeWorkflowVariablesJsonType }
  ]
};
var NativeWorkflowContextRequirementsValue = class {
  Workflow;
  Variables;
  constructor(Workflow, Variables) {
    this.Workflow = Workflow;
    this.Variables = Variables;
  }
};
var nativeWorkflowContextRequirementsType = {
  name: "AIWorkflowContextRequirements",
  is: (value3) => value3 instanceof NativeWorkflowContextRequirementsValue,
  serialize: (value3) => serializeNativeJson(value3, nativeWorkflowContextRequirementsJsonType, "context"),
  deserialize(json6) {
    const value3 = deserializeNativeJson(json6, nativeWorkflowContextRequirementsJsonType, "context");
    return value3 === null ? null : new NativeWorkflowContextRequirementsValue(value3.Workflow, value3.Variables);
  }
};
function extensionProperties(value3, known2) {
  const properties3 = new NativeJsonDictionary({ kind: "json-element" });
  for (const property7 of value3.enumerateObject())
    if (!known2.includes(property7.name))
      properties3.add(property7.name, property7.value.clone());
  return properties3.size === 0 ? null : properties3;
}
function parseVariable(variable5) {
  const Id = variable5.getProperty("id").getString(), Name = variable5.getProperty("name").getString(), Type = variable5.getProperty("type").getString();
  const Value = variable5.tryGetProperty("value")?.clone() ?? null;
  return { Id, Name, Type, Value, ExtensionData: extensionProperties(variable5, ["id", "name", "type", "value"]) };
}
function parseIdReferences(references2) {
  return [...references2.enumerateArray()].map((reference) => ({ Id: reference.getProperty("id").getString(), ExtensionData: extensionProperties(reference, ["id"]) }));
}
function ensureUnique(values3, propertyName2) {
  const unique3 = /* @__PURE__ */ new Set();
  for (const value3 of values3) {
    if (unique3.has(value3))
      throw new NativeChildRuntimeError("AIPlanningException", `Workflow variable registry contains duplicate ${propertyName2} '${value3 ?? ""}'.`, "AI_PLAN_INVALID");
    unique3.add(value3);
  }
}
function parseNativeWorkflowInitializationVariables(variables6) {
  const basic = [...variables6.getProperty("basic").enumerateArray()].map(parseVariable);
  const listReferences = [...variables6.getProperty("listref").enumerateArray()].map((reference) => {
    const Id = reference.getProperty("id").getString(), Name = reference.getProperty("name").getString();
    const Fields = [...reference.getProperty("fields").enumerateArray()].map(parseVariable);
    return { Id, Name, Fields, ExtensionData: extensionProperties(reference, ["id", "name", "fields"]) };
  });
  const filters = parseIdReferences(variables6.getProperty("filter")), temporaryVariables = parseIdReferences(variables6.getProperty("tempVars"));
  ensureUnique(basic.map((value3) => value3.Id), "id in basic");
  ensureUnique(listReferences.map((value3) => value3.Id), "id in listref");
  ensureUnique(filters.map((value3) => value3.Id), "id in filter");
  ensureUnique(temporaryVariables.map((value3) => value3.Id), "id in tempVars");
  for (const reference of listReferences)
    ensureUnique(reference.Fields.map((value3) => value3.Id), `field id in listref '${reference.Id ?? ""}'`);
  return {
    Basic: basic,
    ListReferences: listReferences,
    Filters: filters,
    TemporaryVariables: temporaryVariables,
    ExtensionData: extensionProperties(variables6, ["basic", "listref", "filter", "tempVars"])
  };
}
function getInt322(value3) {
  const raw3 = value3.getRawText();
  if (value3.valueKind !== "Number")
    throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'Number', but the target element has type '${value3.valueKind}'.`, nativeJsonRethrowableExceptionSource);
  try {
    return deserializeNativeJson(raw3, { kind: "int32" });
  } catch (error2) {
    if (!(error2 instanceof NativeJsonSerializerError) || error2.exceptionType !== "JsonException")
      throw error2;
    throw new NativeJsonValueError("FormatException", "One of the identified items was in an invalid format.", nativeJsonAssemblyExceptionSource);
  }
}
function readNativeWorkflowInitializationRequirements(source3) {
  if (source3.valueKind !== "Object")
    throw new NativeChildRuntimeError("InvalidOperationException", "Workflow initialization input must contain workflow and variables.");
  const workflow4 = source3.tryGetProperty("workflow");
  if (workflow4?.valueKind !== "Object")
    throw new NativeChildRuntimeError("InvalidOperationException", "Workflow initialization input must contain workflow and variables.");
  const variables6 = source3.tryGetProperty("variables");
  if (variables6?.valueKind !== "Object")
    throw new NativeChildRuntimeError("InvalidOperationException", "Workflow initialization input must contain workflow and variables.");
  const parsedVariables = parseNativeWorkflowInitializationVariables(variables6);
  const nestedId = workflow4.tryGetProperty("id");
  const rootId = nestedId?.valueKind === "String" ? void 0 : source3.tryGetProperty("id");
  const id11 = nestedId?.valueKind === "String" ? nestedId.getString() : rootId?.valueKind === "String" ? rootId.getString() : null;
  return new NativeWorkflowContextRequirementsValue({
    Id: id11 === null ? null : trimBuilderWhitespace(id11),
    Key: workflow4.getProperty("key").getString(),
    Name: workflow4.getProperty("name").getString(),
    Description: workflow4.getProperty("description").getString() ?? "",
    WorkflowType: getInt322(workflow4.getProperty("workflowType"))
  }, parsedVariables);
}

// dist/core/domains/form-report/native-update-support.js
function nativeFormReportNotNull(value3) {
  if (value3 === null)
    throw new NativeReportNullReferenceError();
  return value3;
}
function nativeFormReportSource(value3) {
  if (value3 === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", void 0, "source");
  return value3;
}
function nativeFormReportSingle(values3, predicate, required12 = false) {
  let found = null, hasMatch = false;
  for (const value3 of values3)
    if (predicate(value3)) {
      if (hasMatch)
        throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
      found = value3;
      hasMatch = true;
    }
  if (!hasMatch && required12)
    throw new NativeJsonValueError("InvalidOperationException", "Sequence contains no matching element");
  return found;
}
function completeNativeFormReportViewProgress(definition2, plans5, category3, validateResult, exceptionIs) {
  const verified = [];
  let pending = false;
  for (const plan of plans5 ?? []) {
    const view3 = nativeFormReportSingle(nativeFormReportSource(definition2.Views), (item3) => nativeFormReportNotNull(item3).Title === nativeFormReportNotNull(plan).Title);
    if (view3 === null) {
      pending = true;
      continue;
    }
    try {
      validateResult(nativeFormReportNotNull(plan), view3, definition2.Fields, category3);
      verified.push(view3.LayoutId);
    } catch (error2) {
      if (exceptionIs(error2, "ArgumentException"))
        pending = true;
      else
        throw error2;
    }
  }
  return { Pending: pending, Verified: verified };
}
function checkCompleteNativeFormReportPrepared(state2, hashDefinition) {
  if (!state2.IsEditingExisting || state2.Definition === null || state2.UpdateBaseline === null)
    throw new NativeJsonValueError("ArgumentException", "Call formreport_prepare_update after loading the existing report.");
  if (state2.UpdateBaselineHash !== hashDefinition(state2.UpdateBaseline))
    throw new NativeChildRuntimeError("AIExecutionStateException", "The prepared Form Report baseline changed; reload before editing.", "AI_EXECUTION_INVALID_STATE");
}
function describeCompleteNativeFormReportUpdate(state2) {
  const definition2 = nativeFormReportNotNull(state2.Definition), info = nativeFormReportNotNull(definition2.FormReport), settings3 = new NativeJsonElement(info.Settings);
  return {
    prepared: true,
    reportId: info.Id,
    name: info.Name,
    description: info.Description,
    fields: [...settings3.getProperty("Fields").enumerateArray()].map((field3) => ({
      key: field3.getProperty("Key").getString(),
      name: field3.getProperty("Label").getString(),
      type: field3.getProperty("Type").getString(),
      control: field3.getProperty("L_Type").getString()
    })),
    views: nativeFormReportSource(definition2.Views).map((item3) => {
      const view3 = nativeFormReportNotNull(item3);
      return { layoutId: view3.LayoutId, title: view3.Title, type: view3.Type, isDefault: view3.IsDefault };
    }),
    pendingViews: (state2.ApprovedViews ?? []).filter((plan) => !nativeFormReportSource(definition2.Views).some((item3) => {
      const view3 = nativeFormReportNotNull(item3);
      return view3.Title === nativeFormReportNotNull(plan).Title && nativeFormReportSource(state2.AppliedCustomViewIds).includes(view3.LayoutId);
    })).map((plan) => nativeFormReportNotNull(plan).Title),
    customViewsPending: state2.CustomViewsPending
  };
}

// dist/core/domains/form-report/native-mutations.js
var argument6 = (message2) => {
  throw new NativeJsonValueError("ArgumentException", message2);
};
var str4 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
var read5 = (value3) => value3?.getValue("System.String") ?? null;
function requiredCompleteNativeFormReportMutation(value3, name) {
  const property7 = value3.tryGetProperty(name);
  return property7?.valueKind === "String" && !isBuilderWhitespace(property7.getString()) ? property7.getString() : argument6(`Mutation requires non-empty '${name}'.`);
}
function allowCompleteNativeFormReportMutation(value3, names3) {
  if (value3.valueKind !== "Object")
    argument6(`Supply only supported properties: ${names3.join(", ")}.`);
  let any2 = false;
  for (const _property of value3.enumerateObject()) {
    any2 = true;
    break;
  }
  if (!any2)
    argument6(`Supply only supported properties: ${names3.join(", ")}.`);
  for (const property7 of value3.enumerateObject())
    if (!names3.includes(property7.name))
      argument6(`Supply only supported properties: ${names3.join(", ")}.`);
}
function findCompleteNativeFormReportMutationField(fields2, key2) {
  const result3 = nativeFormReportSingle([...fields2].filter((field3) => field3 instanceof NativeJsonDomObject), (field3) => read5(field3.get("Key")) === key2);
  return result3 ?? argument6(`Report field '${key2 ?? ""}' does not exist.`);
}
function mutateFilter2(settings3, operation, kind3, hashContext) {
  const current = settings3.get("Filters"), filters = current instanceof NativeJsonDomArray ? current : new NativeJsonDomArray(void 0, void 0, hashContext);
  if (current === null)
    settings3.set("Filters", filters);
  function* conditions() {
    for (const condition of filters)
      if (condition instanceof NativeJsonDomObject) {
        yield condition;
        const children3 = condition.get("conditions");
        if (children3 instanceof NativeJsonDomArray) {
          for (const child2 of children3)
            if (child2 instanceof NativeJsonDomObject)
              yield child2;
        }
      }
  }
  const existing = (key2) => nativeFormReportSingle(conditions(), (condition) => read5(condition.get("key")) === key2) ?? argument6(`Filter condition '${key2}' does not exist.`);
  if (kind3 === "addFilter") {
    const parent = operation.tryGetProperty("parentKey");
    let target6 = filters;
    if (parent !== void 0) {
      const children3 = existing(requiredCompleteNativeFormReportMutation(operation, "parentKey")).get("conditions");
      target6 = children3 instanceof NativeJsonDomArray ? children3 : argument6("parentKey must identify an existing condition group.");
    }
    const condition = nativeFormReportNotNull(NativeJsonDomNode.parse(operation.getProperty("condition").getRawText(), void 0, {}, hashContext)).asObject();
    if (parent !== void 0 && condition.containsKey("conditions"))
      argument6("Nested condition groups are unsupported.");
    const key2 = condition.get("key");
    if (key2 instanceof NativeJsonDomValue) {
      for (const item3 of conditions())
        if (read5(item3.get("key")) === key2.getValue("System.String"))
          argument6("A new filter cannot reuse an existing condition key.");
    }
    target6.add(condition);
  } else {
    const condition = existing(requiredCompleteNativeFormReportMutation(operation, "conditionKey"));
    if (kind3 === "removeFilter")
      nativeFormReportNotNull(condition.parent).asArray().remove(condition);
    else {
      const properties3 = operation.getProperty("properties");
      allowCompleteNativeFormReportMutation(properties3, ["pre", "left", "op", "right"]);
      for (const property7 of properties3.enumerateObject())
        condition.set(property7.name, NativeJsonDomNode.parse(property7.value.getRawText(), void 0, {}, hashContext));
    }
  }
}
function* applyCompleteNativeFormReportMutations(original, operations, hashContext, serializeDefaultNodeToElement) {
  const settings3 = nativeFormReportNotNull(NativeJsonDomNode.parse(nativeFormReportNotNull(original.FormReport).Settings, void 0, {}, hashContext)).asObject(), fields2 = nativeFormReportNotNull(settings3.get("Fields")).asArray();
  let candidate2 = original, settingsChanged = false;
  const changed3 = /* @__PURE__ */ new Set(), rebuilt = /* @__PURE__ */ new Set(), added = /* @__PURE__ */ new Set();
  const allowed2 = {
    updateMetadata: ["properties"],
    renameField: ["key", "name"],
    updateField: ["key", "properties"],
    addField: ["field"],
    removeField: ["key"],
    reorderFields: ["keys"],
    setFilters: ["filters"],
    addFilter: ["condition", "parentKey"],
    updateFilter: ["conditionKey", "properties"],
    removeFilter: ["conditionKey"],
    setSubList: ["subListId"],
    removeView: ["layoutId"]
  };
  for (const operation of operations.enumerateArray()) {
    const kind3 = requiredCompleteNativeFormReportMutation(operation, "kind"), names3 = Object.hasOwn(allowed2, kind3) ? allowed2[kind3] : void 0;
    if (names3 === void 0)
      argument6(`Unknown Form Report mutation '${kind3}'.`);
    allowCompleteNativeFormReportMutation(operation, ["kind", ...names3]);
    if (kind3 === "updateMetadata") {
      const properties3 = operation.getProperty("properties");
      allowCompleteNativeFormReportMutation(properties3, ["name", "description", "allowViewDetails"]);
      let info = candidate2.FormReport, list8 = candidate2.ListInfo;
      if (properties3.tryGetProperty("name") !== void 0) {
        const name = requiredCompleteNativeFormReportMutation(properties3, "name");
        info = { ...nativeFormReportNotNull(info), Name: name };
        list8 = { ...nativeFormReportNotNull(list8), Title: name };
      }
      const description = properties3.tryGetProperty("description");
      if (description !== void 0) {
        const text58 = description.getString() ?? argument6("Description must be a string.");
        info = { ...nativeFormReportNotNull(info), Description: text58 };
        list8 = { ...nativeFormReportNotNull(list8), Description: text58 };
      }
      const details = properties3.tryGetProperty("allowViewDetails");
      if (details !== void 0) {
        const enabled = details.getBoolean(), attributes4 = nativeFormReportNotNull(NativeJsonDomNode.parse(nativeFormReportNotNull(info).Attr, void 0, {}, hashContext)).asObject();
        attributes4.set("isViewDetail", NativeJsonDomValue.create(enabled, nativeJsonDomTypes.boolean));
        const layout2 = nativeFormReportNotNull(NativeJsonDomNode.parse(nativeFormReportNotNull(list8).LayoutView.getRawText(), void 0, {}, hashContext)).asObject();
        layout2.set("isViewDetail", NativeJsonDomValue.create(enabled, nativeJsonDomTypes.boolean));
        info = { ...nativeFormReportNotNull(info), Attr: attributes4.toJsonString() };
        list8 = { ...nativeFormReportNotNull(list8), LayoutView: serializeDefaultNodeToElement(layout2) };
        candidate2 = { ...candidate2, Views: applyCompleteNativeFormReportDefaultViewDetail(candidate2.Views, enabled, hashContext) };
      }
      candidate2 = { ...candidate2, FormReport: info, ListInfo: list8 };
      continue;
    }
    if (kind3 === "removeView") {
      const id11 = requiredCompleteNativeFormReportMutation(operation, "layoutId");
      if (!nativeFormReportSource(candidate2.Views).some((view3) => nativeFormReportNotNull(view3).LayoutId === id11))
        argument6(`View '${id11}' does not exist.`);
      candidate2 = { ...candidate2, Views: nativeFormReportSource(candidate2.Views).filter((view3) => nativeFormReportNotNull(view3).LayoutId !== id11) };
      continue;
    }
    settingsChanged = true;
    switch (kind3) {
      case "renameField":
      case "updateField": {
        const key2 = requiredCompleteNativeFormReportMutation(operation, "key"), field3 = findCompleteNativeFormReportMutationField(fields2, key2);
        if (kind3 === "renameField")
          field3.set("Label", str4(requiredCompleteNativeFormReportMutation(operation, "name")));
        else {
          const properties3 = operation.getProperty("properties");
          allowCompleteNativeFormReportMutation(properties3, ["Label", "L_Type", "Rules"]);
          for (const property7 of properties3.enumerateObject()) {
            const rules3 = property7.name === "Rules" && property7.value.valueKind === "Object" ? field3.get("Rules") : null;
            if (rules3 instanceof NativeJsonDomObject)
              for (const rule2 of property7.value.enumerateObject())
                rules3.set(rule2.name, NativeJsonDomNode.parse(rule2.value.getRawText(), void 0, {}, hashContext));
            else
              field3.set(property7.name, NativeJsonDomNode.parse(property7.value.getRawText(), void 0, {}, hashContext));
          }
          if (properties3.tryGetProperty("L_Type") !== void 0 || properties3.tryGetProperty("Rules") !== void 0)
            rebuilt.add(key2);
        }
        changed3.add(key2);
        break;
      }
      case "addField": {
        const field3 = nativeFormReportNotNull(NativeJsonDomNode.parse(operation.getProperty("field").getRawText(), void 0, {}, hashContext)).asObject(), key2 = read5(field3.get("Key")) ?? argument6("A new field requires its authoritative Key.");
        if ([...fields2].some((item3) => read5(item3?.get("Key") ?? null) === key2))
          argument6(`Field '${key2}' already exists.`);
        fields2.add(field3);
        added.add(key2);
        changed3.add(key2);
        rebuilt.add(key2);
        break;
      }
      case "removeField": {
        const key2 = requiredCompleteNativeFormReportMutation(operation, "key");
        if (key2 === "FormID")
          argument6("The required Form ID field cannot be removed.");
        fields2.remove(findCompleteNativeFormReportMutationField(fields2, key2));
        changed3.add(key2);
        break;
      }
      case "reorderFields": {
        const keys = [...operation.getProperty("keys").enumerateArray()].map((item3) => item3.getString());
        if (keys.length !== fields2.count || new Set(keys).size !== keys.length)
          argument6("reorderFields must contain every current field Key exactly once.");
        const ordered2 = keys.map((key2) => findCompleteNativeFormReportMutationField(fields2, key2).deepClone());
        fields2.clear();
        for (const field3 of ordered2)
          fields2.add(field3);
        break;
      }
      case "setFilters": {
        const filters = operation.getProperty("filters");
        if (filters.valueKind === "Null")
          settings3.remove("Filters");
        else
          settings3.set("Filters", NativeJsonDomNode.parse(filters.getRawText(), void 0, {}, hashContext));
        yield* normalizeCompleteNativeFormReportFilterKeys(settings3);
        break;
      }
      case "addFilter":
      case "updateFilter":
      case "removeFilter":
        mutateFilter2(settings3, operation, kind3, hashContext);
        yield* normalizeCompleteNativeFormReportFilterKeys(settings3);
        break;
      case "setSubList":
        settings3.set("SubListID", str4(operation.getProperty("subListId").getString()));
        break;
    }
  }
  return { Candidate: candidate2, Settings: settings3, Fields: fields2, Changed: changed3, Rebuilt: rebuilt, Added: added, SettingsChanged: settingsChanged };
}
function projectCompleteNativeFormReportMutationFields(original, built, fields2, changed3, rebuilt) {
  const projected = [];
  for (const item3 of nativeFormReportSource(original))
    if (nativeFormReportNotNull(item3).FieldName === "Title") {
      if (rebuilt.has("RequestTitle"))
        projected.push(nativeFormReportSingle(nativeFormReportSource(built), (field3) => nativeFormReportNotNull(field3).FieldName === "Title", true));
      else {
        const title = changed3.has("RequestTitle") ? nativeFormReportSingle([...fields2].filter((field3) => field3 instanceof NativeJsonDomObject), (field3) => read5(field3.get("Key")) === "RequestTitle") : null;
        projected.push(title ? { ...nativeFormReportNotNull(item3), DisplayName: read5(nativeFormReportNotNull(title.get("Label"))) } : item3);
      }
    }
  for (const field3 of fields2) {
    const key2 = nativeFormReportNotNull(nativeFormReportNotNull(field3).get("Key")).getValue("System.String");
    if (key2 === "RequestTitle")
      continue;
    const previous = nativeFormReportSingle(nativeFormReportSource(original), (item3) => nativeFormReportNotNull(item3).InternalName === key2);
    let next = rebuilt.has(key2) ? nativeFormReportSingle(nativeFormReportSource(built), (item3) => nativeFormReportNotNull(item3).InternalName === key2, true) : changed3.has(key2) ? { ...nativeFormReportNotNull(previous), DisplayName: read5(nativeFormReportNotNull(findCompleteNativeFormReportMutationField(fields2, key2).get("Label"))) } : previous;
    if (previous !== null && nativeFormReportNotNull(next).FieldType !== previous.FieldType)
      argument6(`Field '${key2 ?? ""}' cannot change its physical storage family in place.`);
    if (previous !== null && rebuilt.has(key2))
      next = { ...previous, Type: nativeFormReportNotNull(next).Type, DisplayName: nativeFormReportNotNull(next).DisplayName, Rules: normalizeNativeDataListFieldRules(nativeFormReportNotNull(next).Rules) };
    projected.push(next);
  }
  return projected;
}

// dist/core/native-design-plan-json.js
var nativeDesignPlanJsonPolicy = resolveNativeJsonSerializerPolicy({
  ...resolveNativeJsonSerializerPolicy("web"),
  unmappedMemberHandling: "disallow",
  encoder: "storage",
  maxDepth: 224
});
var nativeDesignPlanHashPolicy = resolveNativeJsonSerializerPolicy({
  ...nativeDesignPlanJsonPolicy,
  encoder: "basic-latin"
});
function hashNativeDesignPlanValue(value3, type3) {
  return contentDigest(serializeNativeJson(value3, type3, nativeDesignPlanHashPolicy));
}

// dist/core/domains/list/native-definition.js
function createNativeDataListDefinition(ListInfo, values3 = {}) {
  return {
    AdditionalProperties: /* @__PURE__ */ new Map(),
    Items: /* @__PURE__ */ new Map(),
    ListInfo,
    Fields: [],
    Layouts: [],
    Forms: [],
    Notifications: [],
    ListFlowMappings: [],
    Workflows: [],
    PublicForms: [],
    ...values3
  };
}
function readNativeDataListDefinition(json6, codec) {
  const value3 = codec.deserialize(json6);
  if (value3 !== null)
    value3.AdditionalProperties.delete("permissions");
  return value3;
}
var string20 = { kind: "string" };
var int327 = { kind: "int32" };
var long = { kind: "int64", longString: true };
var element5 = { kind: "json-element" };
var object31 = (name, members2) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context." + name,
  constructorParameters: false,
  extensionData: "AdditionalProperties",
  members: members2
});
var nativeListRemindRuleInfoJsonType = object31("ListRemindRuleInfo", [
  { name: "ID", jsonName: "ID", type: long },
  { name: "CategoryID", jsonName: "CategoryID", type: { ...long, nullable: true }, ignore: "null" },
  { name: "Title", jsonName: "Title", type: string20, defaultValue: "" },
  { name: "SendType", jsonName: "SendType", type: int327, defaultValue: 1 },
  { name: "Type", jsonName: "Type", type: int327, defaultValue: 1 },
  ...["From", "Subject", "Content"].map((name) => ({ name, jsonName: name, type: string20, defaultValue: "" })),
  { name: "Rules", jsonName: "Rules", type: element5 },
  { name: "Receiver", jsonName: "Receiver", type: element5, ignore: "default" },
  { name: "Status", jsonName: "Status", type: int327 }
]);
var nativeListFlowMappingInfoJsonType = object31("ListFlowMappingInfo", [
  { name: "ID", jsonName: "ID", type: long },
  ...["Setting", "Title", "Description", "DefKey", "Ext1", "Ext2", "Ext3"].map((name) => ({ name, jsonName: name, type: string20, defaultValue: "" }))
]);
var nativeDataListPublicFormInfoJsonType = object31("DataListPublicFormInfo", [
  { name: "ID", jsonName: "ID", type: long },
  { name: "Type", jsonName: "Type", type: int327 },
  ...["Name", "Desc"].map((name) => ({ name, jsonName: name, type: string20, defaultValue: "" })),
  { name: "Ext", jsonName: "Ext", type: element5, defaultValue: new NativeJsonElement("{}") },
  { name: "Status", jsonName: "Status", type: int327 },
  { name: "Resource", jsonName: "Resource", type: element5, defaultValue: new NativeJsonElement("{}") }
]);
var ownedTypes = { ListRemindRuleInfo: nativeListRemindRuleInfoJsonType, ListFlowMappingInfo: nativeListFlowMappingInfoJsonType, DataListPublicFormInfo: nativeDataListPublicFormInfoJsonType };
function readNativeListOwnedJson(json6, type3) {
  const value3 = deserializeNativeJson(json6, ownedTypes[type3], "context");
  if (value3)
    value3.AdditionalProperties ??= /* @__PURE__ */ new Map();
  return value3;
}
function writeNativeListOwnedJson(value3, type3) {
  return serializeNativeJson(value3, ownedTypes[type3], "context");
}
var NativeDataListObjectWriteMode;
(function(NativeDataListObjectWriteMode2) {
  NativeDataListObjectWriteMode2[NativeDataListObjectWriteMode2["Create"] = 0] = "Create";
  NativeDataListObjectWriteMode2[NativeDataListObjectWriteMode2["Update"] = 1] = "Update";
  NativeDataListObjectWriteMode2[NativeDataListObjectWriteMode2["Delete"] = 2] = "Delete";
})(NativeDataListObjectWriteMode || (NativeDataListObjectWriteMode = {}));
var NativeDataListObjectKind;
(function(NativeDataListObjectKind2) {
  NativeDataListObjectKind2[NativeDataListObjectKind2["ListInfo"] = 0] = "ListInfo";
  NativeDataListObjectKind2[NativeDataListObjectKind2["Fields"] = 1] = "Fields";
  NativeDataListObjectKind2[NativeDataListObjectKind2["View"] = 2] = "View";
  NativeDataListObjectKind2[NativeDataListObjectKind2["Form"] = 3] = "Form";
  NativeDataListObjectKind2[NativeDataListObjectKind2["Notification"] = 4] = "Notification";
  NativeDataListObjectKind2[NativeDataListObjectKind2["WorkflowBundle"] = 5] = "WorkflowBundle";
  NativeDataListObjectKind2[NativeDataListObjectKind2["PublicForm"] = 6] = "PublicForm";
  NativeDataListObjectKind2[NativeDataListObjectKind2["SampleRecords"] = 7] = "SampleRecords";
})(NativeDataListObjectKind || (NativeDataListObjectKind = {}));
var nativeDataListExecutionResultArtifactType = "datalist.execution-result";
var createNativeDataListSavedObject = (Kind, ObjectId, Mode = NativeDataListObjectWriteMode.Update) => ({ Kind, ObjectId, Mode });
function nativeDataListSavedObjectEquals(left, right) {
  return left === right || left !== null && right !== null && left.Kind === right.Kind && left.ObjectId === right.ObjectId && left.Mode === right.Mode;
}

// dist/core/domains/list/native-layout-context-contract.js
var nativeListLayoutAgentContextFrameJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AIListLayoutAgentContextFrame",
  members: [
    { name: "Intent", jsonName: "intent", type: { kind: "json-element" }, required: true },
    { name: "TargetLayout", jsonName: "targetLayout", type: nativeDataListLayoutDefinitionJsonType }
  ]
};
function getRequiredNativeListLayoutAgentFrame(scope) {
  if (scope == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'scope')", null, "scope");
  let frame3;
  for (let index3 = scope.Frames.length - 1; index3 >= 0; index3--) {
    const item3 = scope.Frames[index3];
    if (item3 == null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (item3.Kind === "datalist.layout") {
      frame3 = item3;
      break;
    }
  }
  const value3 = frame3?.Data == null ? null : deserializeNativeJson(frame3.Data.getRawText(), nativeListLayoutAgentContextFrameJsonType, "context");
  if (value3 === null)
    throw new NativeChildRuntimeError("AIExecutionStateException", "Data List layout Context Scope must contain a typed datalist.layout Frame.", "AI_EXECUTION_INVALID_STATE");
  normalizeNativeDataListLayoutDefinition(value3.TargetLayout);
  return value3;
}
function tryNativeListJsonInteger(value3, type3) {
  if (value3.valueKind !== "Number") {
    if (value3.valueKind === "Undefined")
      value3.getRawText();
    throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'Number', but the target element has type '${value3.valueKind}'.`, nativeJsonRethrowableExceptionSource);
  }
  const node3 = NativeJsonDomNode.fromElement(value3), result3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(type3) : null;
  return result3?.success ? result3.value : null;
}
function addDictionaryValue(target6, name, value3) {
  if (target6.has(name))
    throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: ${name}`);
  target6.set(name, value3);
}
function isNativeListLayoutIntegerEnum(schema4, numbers) {
  const values3 = schema4.tryGetProperty("enum");
  if (values3?.valueKind !== "Object")
    return false;
  if (values3.enumerateObject().next().done)
    return false;
  for (const item3 of values3.enumerateObject())
    if (numbers.TryParseInt32(item3.name) === null)
      return false;
  return true;
}
function copyNativeListLayoutSchemaMetadata(schema4, target6, propertyNames) {
  for (const name of propertyNames) {
    const value3 = schema4.tryGetProperty(name);
    if (value3 !== void 0)
      target6.set(name === "default" ? "defaultValue" : name, value3.valueKind === "Null" ? null : new NativeJsonElement(value3.getRawText()));
  }
}
function addNativeListLayoutRequiredOptional(schema4, properties3, target6) {
  const element18 = schema4.tryGetProperty("required"), required12 = /* @__PURE__ */ new Set();
  if (element18?.valueKind === "Array") {
    for (const item3 of element18.enumerateArray())
      if (item3.valueKind === "String")
        required12.add(item3.getString());
  }
  const names3 = [...properties3.enumerateObject()].map((item3) => item3.name);
  target6.set("requiredProperties", names3.filter((name) => required12.has(name)));
  target6.set("optionalProperties", names3.filter((name) => !required12.has(name)));
}
function createNativeListLayoutSchemaPropertyContract(schema4, numbers) {
  const valueType2 = schema4.tryGetProperty("valueType")?.getString() ?? "unknown";
  const type3 = valueType2 === "enum" ? isNativeListLayoutIntegerEnum(schema4, numbers) ? "integer" : "string" : valueType2;
  const contract3 = /* @__PURE__ */ new Map([["type", type3]]);
  copyNativeListLayoutSchemaMetadata(schema4, contract3, ["description", "default", "minimum", "maximum", "isDataFilter", "isFormula", "requiredWhen", "addedByToolWhenOmitted"]);
  const values3 = schema4.tryGetProperty("enum");
  if (values3?.valueKind === "Object") {
    contract3.set("allowedValues", [...values3.enumerateObject()].map((item3) => type3 === "integer" ? numbers.TryParseInt32(item3.name) ?? item3.name : item3.name));
    const descriptions = /* @__PURE__ */ new Map();
    for (const item3 of values3.enumerateObject())
      addDictionaryValue(descriptions, item3.name, item3.value.getString());
    contract3.set("valueDescriptions", descriptions);
  }
  if (type3 === "object") {
    const properties3 = schema4.tryGetProperty("properties");
    if (properties3?.valueKind === "Object") {
      contract3.set("properties", createNativeListLayoutSchemaSettingContracts(properties3, numbers));
      addNativeListLayoutRequiredOptional(schema4, properties3, contract3);
      contract3.set("additionalProperties", false);
    }
  }
  if (type3 === "array") {
    const items = schema4.tryGetProperty("items");
    if (items !== void 0)
      contract3.set("items", createNativeListLayoutSchemaPropertyContract(items, numbers));
  }
  return contract3;
}
function createNativeListLayoutSchemaSettingContracts(properties3, numbers) {
  const contract3 = /* @__PURE__ */ new Map();
  for (const item3 of properties3.enumerateObject())
    addDictionaryValue(contract3, item3.name, createNativeListLayoutSchemaPropertyContract(item3.value, numbers));
  return contract3;
}
function createNativeListLayoutRuntimeContract(type3, schemaJson, numbers) {
  if (schemaJson === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'schemaJson')", null, "schemaJson");
  const schema4 = new NativeJsonElement(schemaJson), view3 = schema4.getProperty("configurations").getProperty("LayoutView"), properties3 = view3.getProperty("properties");
  const requiredValue = view3.tryGetProperty("required");
  const required12 = new Set(requiredValue === void 0 ? [] : [...requiredValue.enumerateArray()].map((item3) => item3.getString()));
  const names3 = [...properties3.enumerateObject()].map((item3) => item3.name), requiredExt = nativeDataListLayoutContract.GetRequiredExt1Properties(type3);
  const settingContracts = createNativeListLayoutSchemaSettingContracts(properties3, numbers);
  const sort = (values3) => [...values3].sort((a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1);
  return /* @__PURE__ */ new Map([
    ["type", type3],
    ["requiredSettings", sort(required12)],
    ["optionalSettings", sort(new Set(names3.filter((name) => !required12.has(name))))],
    ["requiredExt1Settings", sort(requiredExt)],
    ["optionalExt1Settings", sort(new Set([...nativeDataListLayoutContract.GetExt1Properties(type3)].filter((name) => !requiredExt.has(name))))],
    ["settingContracts", settingContracts]
  ]);
}
function createNativeListLayoutSettingContract(contract3) {
  const required12 = contract3.RequiredProperties ?? /* @__PURE__ */ new Set();
  return /* @__PURE__ */ new Map([
    ["type", contract3.Type],
    ["properties", contract3.Properties === null ? null : new Map([...contract3.Properties].sort().map((name) => [name, "string"]))],
    ["requiredProperties", contract3.RequiredProperties === null ? null : [...contract3.RequiredProperties].sort()],
    ["optionalProperties", contract3.Properties === null ? null : [...contract3.Properties].filter((name) => !required12.has(name)).sort()],
    ["allowedValues", contract3.AllowedIntegerValues === null ? contract3.AllowedStringValues === null ? null : [...contract3.AllowedStringValues].sort() : [...contract3.AllowedIntegerValues].sort((a, b) => a - b)],
    ["defaultValue", contract3.DefaultValue],
    ["additionalProperties", contract3.Type === "object" ? false : null]
  ]);
}

// dist/core/domains/form-report/native-field-samples.js
var recordName = "Akmii.AIBuilder.Engine.Tools.BuiltIn.FormReport.FormReportGetFieldSamplesTool";
var nativeFormReportFieldSampleMappingJsonType = {
  kind: "object",
  name: `${recordName}+Mapping`,
  constructorParameters: true,
  members: [{ name: "Type", type: { kind: "string" } }, { name: "LType", type: { kind: "string" } }]
};
var nativeFormReportFieldSampleMappingsJsonType = { kind: "array", element: nativeFormReportFieldSampleMappingJsonType, clrArray: true };
var nativeFormReportFieldSampleEntryJsonType = {
  kind: "object",
  name: `${recordName}+Entry`,
  constructorParameters: true,
  members: [...nativeFormReportFieldSampleMappingJsonType.members, { name: "File", type: { kind: "string" } }, { name: "Description", type: { kind: "string" } }]
};
var nativeFormReportFieldSampleIndexJsonType = {
  kind: "object",
  name: `${recordName}+Index`,
  constructorParameters: true,
  members: [{ name: "Mappings", type: { kind: "array", element: nativeFormReportFieldSampleEntryJsonType } }]
};
function hasEmptyPair(mapping2) {
  return mapping2 === null || mapping2.Type === null || isBuilderWhitespace(mapping2.Type) || mapping2.LType === null || isBuilderWhitespace(mapping2.LType);
}
function uniquePairs(mappings) {
  const seen = /* @__PURE__ */ new Map();
  for (const mapping2 of mappings) {
    if (mapping2 === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    const values3 = seen.get(mapping2.Type);
    if (values3?.has(mapping2.LType))
      return false;
    if (values3 === void 0)
      seen.set(mapping2.Type, /* @__PURE__ */ new Set([mapping2.LType]));
    else
      values3.add(mapping2.LType);
  }
  return true;
}
function validCompleteNativeFormReportFieldSampleMappings(mappings) {
  return mappings !== null && mappings.length <= 48 && !mappings.some(hasEmptyPair) && uniquePairs(mappings);
}
function readCompleteNativeFormReportFieldSampleIndex(content) {
  const index3 = deserializeNativeJson(content, nativeFormReportFieldSampleIndexJsonType, "web");
  if (index3 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Invalid Form Report field sample index.");
  const mappings = index3.Mappings;
  if (mappings === null || mappings.some((entry) => hasEmptyPair(entry) || entry.File === null || isBuilderWhitespace(entry.File) || /[\\/:]/.test(entry.File) || !entry.File.endsWith(".json")) || !uniquePairs(mappings))
    throw new NativeChildRuntimeError("InvalidDataException", "The Form Report sample index requires unique mappings and local JSON filenames.");
  return mappings;
}

// dist/core/domains/form/native-control-query.js
function invalidData5(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function argument7(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function readNativeFormDefinition(stateDefinition, owner, hashContext) {
  const definition2 = NativeJsonDomNode.parse(stateDefinition.getRawText(), void 0, {}, hashContext)?.asObject() ?? invalidData5(`${owner} definition must contain a JSON object.`);
  const formRoot2 = resolveNativeFormRoot(definition2, owner);
  const controls3 = formRoot2.get("children")?.asArray() ?? invalidData5(`${owner} definition must contain a children array.`);
  return { Definition: definition2, FormRoot: formRoot2, Controls: controls3 };
}
function resolveNativeFormRoot(definition2, owner = "Form") {
  if (definition2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const formDef = definition2.get("formDef");
  if (formDef instanceof NativeJsonDomObject)
    return formDef;
  const formdef = definition2.get("formdef");
  if (formdef instanceof NativeJsonDomObject)
    return formdef;
  if (definition2.get("children") instanceof NativeJsonDomArray)
    return definition2;
  return invalidData5(`${owner} definition must contain a formDef/formdef object or a root children array.`);
}
function findNativeFormControlLocation(definition2, controlId) {
  const formRoot2 = resolveNativeFormRoot(definition2);
  const controls3 = formRoot2.get("children")?.asArray() ?? invalidData5("Form definition must contain a children array.");
  return nativeFormFindById(nativeFormDomView(controls3), controlId, nativeFormDomView(formRoot2));
}
function findNativeFormControlIn(root2, controlId, rootParent = null) {
  return nativeFormFindById(nativeFormDomView(root2), controlId, rootParent === null ? void 0 : nativeFormDomView(rootParent));
}
function findNativeFormRequiredControl(controls3, formRoot2, controlId) {
  return findNativeFormControlIn(controls3, controlId, formRoot2) ?? invalidOperation(`Form control '${controlId}' was not found.`);
}
function readNativeFormParentId(parent, formRoot2) {
  const parentId3 = parent === null ? null : readNativeDataListFormOptionalString(parent, "id");
  if (parentId3 !== null && !isBuilderWhitespace(parentId3))
    return parentId3;
  const formId = readNativeDataListFormOptionalString(formRoot2, "id");
  return formId !== null && !isBuilderWhitespace(formId) ? formId : "formdef";
}
function findNativeFormReferences(definition2, target6, targetId7) {
  const references2 = [];
  function visit3(node3, path) {
    if (node3 === target6)
      return;
    if (node3 instanceof NativeJsonDomObject) {
      for (const [name, value3] of node3) {
        const childPath = `${path}/${name}`;
        if (name !== "id" && value3 instanceof NativeJsonDomValue) {
          const text58 = value3.tryGetValue(nativeJsonDomTypes.string);
          if (text58.success && text58.value === targetId7)
            references2.push(childPath);
        }
        visit3(value3, childPath);
      }
    } else if (node3 instanceof NativeJsonDomArray)
      for (let index3 = 0; index3 < node3.count; index3++)
        visit3(node3.getAt(index3), `${path}/${index3}`);
  }
  visit3(definition2, "$");
  return [...new Set(references2)];
}
var hasText2 = (value3) => value3 != null && !isBuilderWhitespace(value3);
function matchesString(control, name, expected2) {
  if (!hasText2(expected2))
    return true;
  const value3 = control.get(name);
  if (!(value3 instanceof NativeJsonDomValue))
    return false;
  const result3 = value3.tryGetValue(nativeJsonDomTypes.string);
  return result3.success && result3.value === expected2;
}
function matches6(control, query) {
  return matchesString(control, "binding", query.binding) && matchesString(control, "nv_label", query.nvLabel) && matchesString(control, "label", query.label) && matchesString(control, "type", query.controlType);
}
function searchControl(result3, control, query) {
  if (matches6(control, query))
    result3.add(projectNativeFormControlSummary(control));
  const children3 = control.get("children");
  if (!(children3 instanceof NativeJsonDomArray))
    return;
  for (const node3 of children3) {
    if (!(node3 instanceof NativeJsonDomObject))
      invalidData5("Every form child must be a control object.");
    searchControl(result3, node3, query);
  }
}
function search(controls3, query) {
  const result3 = new NativeJsonDomArray();
  for (const node3 of controls3) {
    if (!(node3 instanceof NativeJsonDomObject))
      invalidData5("Every form child must be a control object.");
    searchControl(result3, node3, query);
  }
  return result3;
}
function isId(value3, expected2) {
  const id11 = value3.get("id");
  if (!(id11 instanceof NativeJsonDomValue))
    return false;
  const result3 = id11.tryGetValue(nativeJsonDomTypes.string);
  return result3.success && result3.value === expected2;
}
function getNativeFormControls(definition2, query = {}, controlContext = false) {
  if (controlContext) {
    const hasSearch2 = hasText2(query.binding) || hasText2(query.nvLabel) || hasText2(query.label) || hasText2(query.controlType);
    if (hasText2(query.controlId) && hasSearch2)
      argument7("controlId cannot be combined with search criteria.");
    if (hasText2(query.controlId)) {
      const found = nativeFormFindById(nativeFormDomView(definition2), query.controlId);
      const control = found === void 0 ? invalidOperation(`Control '${query.controlId}' was not found in the current definition.`) : nativeFormDomNode(found.control).asObject();
      return projectNativeFormControlDetails(control);
    }
    return hasSearch2 ? search(new NativeJsonDomArray([definition2]), query) : projectNativeFormControlSummaryTree(definition2);
  }
  const root2 = resolveNativeFormRoot(definition2), controls3 = root2.get("children")?.asArray() ?? invalidData5("Form definition must contain a children array.");
  const hasControlId = hasText2(query.controlId) && !(isId(definition2, query.controlId) || isId(root2, query.controlId));
  const hasSearch = hasText2(query.binding) || hasText2(query.nvLabel) || hasText2(query.label) || hasText2(query.controlType);
  if (hasControlId && hasSearch)
    argument7("controlId cannot be combined with binding, nvLabel, label, or controlType.");
  if (hasControlId) {
    const location = findNativeFormControlLocation(definition2, query.controlId) ?? invalidOperation(`Control '${query.controlId}' was not found in the current definition.`);
    return projectNativeFormControlDetails(nativeFormDomNode(location.control).asObject());
  }
  return hasSearch ? search(controls3, query) : projectNativeFormRoots(controls3);
}
export { tryNativeDataListLayoutInt32, nativeDataListLayoutContract, nativeDesignPlanJsonPolicy, NativeFormJsonPointer, readNativeDataListFormOptionalString, nativeListRemindRuleInfoJsonType, resolveNativeFormRoot, findNativeFormRequiredControl, readNativeFormParentId, findNativeFormControlIn, nativeFormControlPlacementJsonType, writeNativeListOwnedJson, NativeDataListObjectKind, tryNativeListJsonInteger, hashNativeDesignPlanValue, NativeDataListObjectWriteMode, nativeWorkflowNodeGraphDefinitionJsonType, nativeScheduledWorkflowSettingsJsonType, createNativeDataListDefinition, nativeDesignPlanHashPolicy, nativeWorkflowFormValidationIssueJsonType, nativeControlSortingBindingFrameKind, NativeControlSortingProducerContext, NativeControlQueryField, NativeControlQuerySource, nativeControlSortingProducerContextJsonType, nativeControlQueryFieldJsonType, nativeControlQuerySourceJsonType, nativeControlQuerySourceJsonOptions, NativeControlQueryFormulaSupportCore, nativePreparedFormElement, nativeFormControlBuildRequest, serializeNativeFormPlacement, serializeNativeFormSectionState, configureCompleteNativeAkAgentComponents, completeNativeAkAgentComponentBatchInputSchema, normalizeCompleteNativeFormReportSourceFields, normalizeCompleteNativeFormReportSystemFields, normalizeCompleteNativeFormReportNumericRules, normalizeCompleteNativeFormReportFilterKeys, completeNativeAkAgentToolSetName, createCompleteNativeAkAgentToolBindings, filterCompleteNativeAkAgentTools, projectCompleteNativeAkAgentMessages, createNativeDirectFormulaContextOperations, NativeWorkflowFormValidationResult, nativeWorkflowFormJsonPath, parseNativeWorkflowFormLocationSegments, appendNativeWorkflowFormJsonPointer, NativeWorkflowFormPropertyValidator, validateNativeWorkflowFormPropertyIssues, validateNativeWorkflowFormProperty, validateNativeWorkflowFormDocumentProperties, validateNativeWorkflowFormPropertyTree, readNativeWorkflowFormContextFrame, writeNativeWorkflowFormContextFrame, tryCreateNativeWorkflowFormContextFrame, nativeDataListNewsOtherFieldNames, getNativeDataListLayoutSettingValidationError, applyCompleteNativeFormReportDefaultViewDetail, completeNativeFormReportViewsForDataListValidation, validateCompleteNativeFormReportViewFields, readNativeFormRequiredString, projectNativeFormControl, projectNativeFormRoots, projectNativeFormControlSummary, projectNativeFormControlSummaryTree, projectNativeFormControlDetails, updateNativeWorkflowFormHeadingTitles, setNativePublicFormHeadingValue, readNativeDataListFormOptionalBoolean, summarizeNativeDataListForm, parseNativeWorkflowControlModelIntent, buildNativeWorkflowControlModelContext, nativeEmptyWorkflowVariables, nativeWorkflowNoRuleInfoJsonType, nativeWorkflowFormDefinitionJsonType, nativeWorkflowNodeStencilDefinitionJsonType, nativeWorkflowNodePositionDefinitionJsonType, nativeWorkflowNodeReferenceDefinitionJsonType, nativeWorkflowNodeDefinitionJsonType, NativeWorkflowFormDefinitionValue, NativeWorkflowNodeDefinitionValue, nativeWorkflowFormDefinitionType, nativeWorkflowNodeDefinitionType, readNativeWorkflowNodeGraphDefinition, writeNativeWorkflowNodeGraphDefinition, readNativeWorkflowDefinitionJson, writeNativeWorkflowDefinitionJson, createNativeWorkflowDefinitionJsonType, NativeWorkflowDefinitionValue, createNativeWorkflowDefinitionCodec, nativeWorkflowContextRequirementsJsonType, NativeWorkflowContextRequirementsValue, nativeWorkflowContextRequirementsType, parseNativeWorkflowInitializationVariables, readNativeWorkflowInitializationRequirements, nativeFormReportNotNull, nativeFormReportSource, nativeFormReportSingle, completeNativeFormReportViewProgress, checkCompleteNativeFormReportPrepared, describeCompleteNativeFormReportUpdate, requiredCompleteNativeFormReportMutation, allowCompleteNativeFormReportMutation, findCompleteNativeFormReportMutationField, applyCompleteNativeFormReportMutations, projectCompleteNativeFormReportMutationFields, readNativeDataListDefinition, nativeListFlowMappingInfoJsonType, nativeDataListPublicFormInfoJsonType, readNativeListOwnedJson, nativeDataListExecutionResultArtifactType, createNativeDataListSavedObject, nativeDataListSavedObjectEquals, nativeListLayoutAgentContextFrameJsonType, getRequiredNativeListLayoutAgentFrame, isNativeListLayoutIntegerEnum, copyNativeListLayoutSchemaMetadata, addNativeListLayoutRequiredOptional, createNativeListLayoutSchemaPropertyContract, createNativeListLayoutSchemaSettingContracts, createNativeListLayoutRuntimeContract, createNativeListLayoutSettingContract, nativeFormReportFieldSampleMappingJsonType, nativeFormReportFieldSampleMappingsJsonType, nativeFormReportFieldSampleEntryJsonType, nativeFormReportFieldSampleIndexJsonType, validCompleteNativeFormReportFieldSampleMappings, readCompleteNativeFormReportFieldSampleIndex, readNativeFormDefinition, findNativeFormControlLocation, findNativeFormReferences, getNativeFormControls };
