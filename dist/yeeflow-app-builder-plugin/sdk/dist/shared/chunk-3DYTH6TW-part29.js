import "./chunk-3DYTH6TW-part28.js";
import { NativeChildRuntimeError, nativeJsonDomTypes, deserializeNativeJson, nativeDesignerObjectAddressJsonType, nativeListObject, parseNativeWorkflowInitializationVariables, nativeListEnumerable, NativeJsonDomObject, NativeJsonDomValue, nativeWorkflowFormDefinitionType, isBuilderWhitespace, equalNativeDesignerObjectAddresses, NativeJsonDomArray, NativeJsonDomNode, NativeJsonElement, serializeNativeJson, readNativeFormulaWorkflowFrame, NativeToolExecutionStatus, canonicalFormControlType, readAllowedDynamicDisplayActions, findNativeWorkflowVariableById, serializeNativeWorkflowVariables, validateNativeWorkflowVariableDraft, nativeFormulaWorkflowFrameJsonType, nativeFormulaWorkflowFrameValue, nativeDesignerOperationStateJsonType, nativeAIJsonStorageOptions, NativeDesignerObjectAddress, elementEquals, NativeDesignerBusinessSchemas, NativeDesignerOperationState, NativeChildAgentStartMode, projectNativeDesignerNodeConfigurationResult, nativeDesignerShapesToAgentGraph, nativeChildAgentRequest, NativeWorkflowNodeDraftValidationContent, nativeDesignerGraphToClientShapes, NativeDataReportDraftMetadata, trimBuilderWhitespace, anyNativeListSequence, validateCompleteNativeReportViewResults, singleNativeListSequence, NativeJsonDocument, mapNativeListSequence, filterSequence, NativeDataReportDraftMutation, NativeDataReportDraftNode, NativeDataReportDraftField, NativeDataReportGraphDraft, NativeDataReportDraftOperation, nativeDataListMetadataJsonTypes, setNativeTableCellPosition, applyNativeControlToolOverrides, NativeFormJsonPointer, validateNativeTableTrack, nativeDataReportFormulaFieldContextJsonType } from "./chunk-3DYTH6TW-part0.js";
import { withNativeWorkflowConnectionEndpoints, nativeExecutionStateError, replaceOrAppendNativeContextFrame, createNativeContextFrame } from "./chunk-3DYTH6TW-part10.js";
import { NativeToolExecutionResult, NativeDesignerClientToolInvocation, NativeAIBuilderTool, createNativeBuilderToolPlatform, NativeAIToolExecutionPolicy, NativeWorkflowNodeAgentContext } from "./chunk-3DYTH6TW-part11.js";
import { NativeWorkflowDesignerScope } from "./chunk-3DYTH6TW-part21.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { validateNativeWorkflowNodeDraftGraph } from "./chunk-3DYTH6TW-part15.js";
import { bindNativeDataReportStateInterface, getNativeDataReportBaselineResource } from "./chunk-3DYTH6TW-part27.js";
import { loadCompleteNativeReportViewPlans, completeNativeReportViewApplicationCategory } from "./chunk-3DYTH6TW-part18.js";
import { NativeWorkflowFormDefinitionValidator } from "./chunk-3DYTH6TW-part16.js";


// dist/runtime/native-workflow-designer-frame-projection.js
function invalid55(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var text13 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
function requiredElement(value) {
  if (value === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Nullable object must have a value.");
  return value;
}
function address(value) {
  return deserializeNativeJson(value.getRawText(), nativeDesignerObjectAddressJsonType, "default");
}
function paths(value) {
  return deserializeNativeJson(value.getRawText(), { kind: "array", element: { kind: "string" }, clrArray: true }, "default");
}
function projectNativeDesignerWorkflowFrame(frame2, state2, changes, serialization) {
  if (nativeListObject(state2).Operation === "variables")
    return { ...nativeListObject(frame2), Variables: parseNativeWorkflowInitializationVariables(requiredElement(state2.Variables)) };
  for (const change of changes.enumerateArray()) {
    const target2 = address(change.getProperty("target"));
    if (nativeListObject(target2).Kind === "form") {
      if (change.getProperty("op").getString() === "delete")
        frame2 = { ...nativeListObject(frame2), Pages: [...nativeListEnumerable(frame2.Pages)].filter((page) => nativeListObject(page).Id !== target2.Id) };
      else {
        const value = change.getProperty("value"), source2 = state2.Original !== null && state2.Operation === "edit" ? serialization.DeserializeAIJsonObject(state2.Original) : new NativeJsonDomObject([], void 0, serialization.JsonDomHashContext);
        mergeNativeDesignerObjects(source2, serialization.DeserializeAIJsonObject(value));
        const unset = change.tryGetProperty("unsetPaths");
        if (unset !== void 0)
          unsetNativeDesignerObjectPaths(source2, paths(unset), serialization);
        nativeListObject(source2).set("id", NativeJsonDomValue.create(target2.Id, nativeJsonDomTypes.string, void 0, source2.hashContext));
        frame2 = withNativeDesignerWorkflowForm(frame2, serialization.SerializeContextNodeToElement(source2));
      }
    } else if (target2.Kind === "flow")
      frame2 = { ...nativeListObject(frame2), Nodes: [...designerNodes(change.getProperty("value").getProperty("childshapes"))] };
    else if (target2.Kind === "node" && change.getProperty("op").getString() === "upsert") {
      const node = state2.Original !== null ? serialization.DeserializeAIJsonObject(state2.Original) : invalid55("A node edit requires its original definition.");
      mergeNativeDesignerObjects(node, serialization.DeserializeAIJsonObject(change.getProperty("value")));
      const unset = change.tryGetProperty("unsetPaths");
      if (unset !== void 0)
        unsetNativeDesignerObjectPaths(node, paths(unset), serialization);
      const type3 = text13(nativeListObject(node).get("stencil")?.get("id") ?? null) ?? invalid55("The edited node has no stencil type."), name = text13(node.get("properties")?.get("name") ?? null), nodes = [...nativeListEnumerable(nativeListObject(frame2).Nodes)], index = nodes.findIndex((item) => nativeListObject(item).Id === target2.Id);
      if (index < 0)
        invalid55("The edited node is absent from the Workflow context.");
      nodes[index] = { ...nativeListObject(nodes[index]), Type: type3, Name: name };
      frame2 = { ...frame2, Nodes: nodes };
    }
  }
  return frame2;
}
function withNativeDesignerWorkflowForm(frame2, value) {
  const form = nativeWorkflowFormDefinitionType.deserialize(value.getRawText()) ?? invalid55("Form metadata is missing.");
  if (isBuilderWhitespace(form.Id ?? "") || isBuilderWhitespace(form.Title ?? "") || ![1, 2, 5].includes(form.Type))
    invalid55("Form metadata has invalid identity, title or type.");
  const page = { Id: form.Id, Type: form.Type, Name: form.Name, Title: form.Title, PageType: form.PageType === 0 ? form.Type : form.PageType }, pages = [...nativeListEnumerable(nativeListObject(frame2).Pages)], index = pages.findIndex((existing) => nativeListObject(existing).Id === form.Id);
  if (index < 0)
    pages.push(page);
  else
    pages[index] = page;
  return { ...frame2, Pages: pages };
}
function* designerNodes(shapes, includeEndpoints = true) {
  for (const shape of shapes.enumerateArray()) {
    const identity2 = shape.tryGetProperty("resourceid") ?? shape.tryGetProperty("resourceId") ?? shape.getProperty("id"), id3 = identity2.getString(), type3 = shape.getProperty("stencil").getProperty("id").getString(), properties3 = shape.tryGetProperty("properties"), label3 = properties3?.tryGetProperty("name"), name = label3?.valueKind === "String" ? label3.getString() : null;
    const node = { Id: id3, Type: type3, Name: name, SourceNodeId: null, TargetNodeId: null };
    yield includeEndpoints ? withNativeWorkflowConnectionEndpoints(node, shape) : node;
    const children = shape.tryGetProperty("childshapes");
    if (children?.valueKind === "Array")
      yield* designerNodes(children, false);
  }
}
function nativeDesignerReceiptMatches(state2, receipt) {
  const expected = [...requiredElement(nativeListObject(state2).Changes).enumerateArray()].map((change) => ({ Op: change.getProperty("op").getString(), Target: address(change.getProperty("target")) })), changed = [...receipt.getProperty("changed").enumerateArray()].map(address), deleted = [...receipt.getProperty("deleted").enumerateArray()].map(address);
  if (changed.length === 0 && deleted.length === 0)
    return false;
  if (changed.some((target2) => !expected.some((item) => item.Op !== "delete" && equalNativeDesignerObjectAddresses(item.Target, target2))))
    return false;
  if (deleted.some((target2) => !expected.some((item) => item.Op === "delete" && equalNativeDesignerObjectAddresses(item.Target, target2)) && !expected.some((item) => nativeListObject(item.Target).Kind === "flow" && ["node", "sequenceFlow"].includes(nativeListObject(target2).Kind)) && !expected.some((item) => nativeListObject(item.Target).Kind === "form" && nativeListObject(target2).Kind === "control" && target2.FormId === item.Target.Id) && !isRemovedControlDescendant(state2, target2)))
    return false;
  return true;
}
function isRemovedControlDescendant(state2, target2) {
  if (nativeListObject(target2).Kind !== "control" || state2.Original === null)
    return false;
  const original = state2.Original;
  for (const change of requiredElement(state2.Changes).enumerateArray()) {
    const owner = address(change.getProperty("target"));
    if (change.getProperty("op").getString() !== "upsert" || nativeListObject(owner).Kind !== "control" || owner.FormId !== target2.FormId || owner.Id === target2.Id)
      continue;
    const originalControl = findControl(original.tryGetProperty("formdef") ?? original, owner.Id);
    if (originalControl === null || !containsControl(originalControl, target2.Id))
      continue;
    const replace = change.tryGetProperty("replaceDefinition");
    if (replace?.valueKind === "True")
      return !containsControl(change.getProperty("value"), target2.Id);
    const children = change.getProperty("value").tryGetProperty("children");
    if (children !== void 0)
      return !containsControl(children, target2.Id);
    const unset = change.tryGetProperty("unsetPaths");
    if (unset !== void 0 && [...unset.enumerateArray()].some((path2) => path2.getString() === "/children"))
      return true;
  }
  return false;
}
function findControl(value, id3) {
  if (value.valueKind === "Array") {
    for (const child3 of value.enumerateArray()) {
      const found = findControl(child3, id3);
      if (found !== null)
        return found;
    }
  } else if (value.valueKind === "Object") {
    const identity2 = value.tryGetProperty("id");
    if (identity2 !== void 0 && identity2.getString() === id3)
      return value;
    const children = value.tryGetProperty("children");
    if (children !== void 0)
      return findControl(children, id3);
  }
  return null;
}
function containsControl(value, id3) {
  if (value.valueKind === "Array") {
    for (const child3 of value.enumerateArray())
      if (containsControl(child3, id3))
        return true;
    return false;
  }
  if (value.valueKind !== "Object")
    return false;
  const identity2 = value.tryGetProperty("id");
  if (identity2 !== void 0 && identity2.getString() === id3)
    return true;
  const children = value.tryGetProperty("children");
  return children !== void 0 && containsControl(children, id3);
}
function mergeNativeDesignerObjects(target2, patch) {
  rejectUnsafeKeys(patch);
  for (const [name, value] of nativeListObject(patch)) {
    if (value instanceof NativeJsonDomObject) {
      const current = nativeListObject(target2).get(name);
      if (current instanceof NativeJsonDomObject) {
        mergeNativeDesignerObjects(current, value);
        continue;
      }
    }
    nativeListObject(target2).set(name, value?.deepClone() ?? null);
  }
}
function rejectUnsafeKeys(node) {
  if (node instanceof NativeJsonDomObject)
    for (const [name, value] of node) {
      if (["__proto__", "prototype", "constructor"].includes(name))
        invalid55("Unsafe property name.");
      rejectUnsafeKeys(value);
    }
  else if (node instanceof NativeJsonDomArray)
    for (const item of node)
      rejectUnsafeKeys(item);
}
var protectedFields2 = /* @__PURE__ */ new Set(["id", "idx", "type", "resourceid", "stencil", "fields", "children", "formdef", "pageurls", "childshapes", "source", "target", "incoming", "outgoing", "__proto__", "prototype", "constructor"]);
function unsetNativeDesignerObjectPaths(target2, values, primitives) {
  for (const pointer of values ?? []) {
    if (!nativeListObject(pointer).startsWith("/") || pointer.length === 1)
      invalid55("unsetPaths requires object JSON Pointers.");
    const parts = pointer.slice(1).split("/").map((segment) => {
      for (let i = 0; i < segment.length; i++)
        if (segment[i] === "~" && (++i >= segment.length || segment[i] !== "0" && segment[i] !== "1"))
          invalid55("Invalid JSON Pointer escape.");
      return segment.replaceAll("~1", "/").replaceAll("~0", "~");
    });
    if (parts.some((part) => primitives.TryParseInt32CurrentCulture(part) || protectedFields2.has(part)))
      invalid55("unsetPaths cannot remove protected fields or address array elements.");
    let current = target2;
    for (const part of parts.slice(0, -1)) {
      if (current?.get(part) instanceof NativeJsonDomArray)
        invalid55("unsetPaths cannot traverse arrays.");
      const value = current?.get(part) ?? null;
      current = value instanceof NativeJsonDomObject ? value : null;
    }
    current?.remove(parts.at(-1));
  }
}
function validateNativeDesignerVariableRegistry(registry, originalRegistry) {
  for (const group of ["basic", "listref", "filter", "tempVars"]) {
    const ids = [...nativeListObject(nativeListObject(registry).get(group)).asArray()].map((item) => text13(nativeListObject(nativeListObject(item).get("id"))));
    if (new Set(ids).size !== ids.length)
      invalid55("Duplicate variable identities.");
  }
  const objects = (array5) => [...array5].filter((node) => node instanceof NativeJsonDomObject), basics = objects(nativeListObject(registry.get("basic")).asArray()), lists = objects(nativeListObject(registry.get("listref")).asArray()), originalBasics = objects(nativeListObject(nativeListObject(originalRegistry).get("basic")).asArray()), originalLists = objects(nativeListObject(originalRegistry.get("listref")).asArray());
  const referenced = (values, list) => values.some((variable) => {
    const type3 = text13(variable.get("type"));
    return (type3 === "dict" || type3 === "list") && NativeJsonDomNode.deepEquals(variable.get("value"), list.get("id"));
  });
  for (const variable of basics) {
    const type3 = text13(variable.get("type"));
    if ((type3 === "dict" || type3 === "list") && !lists.some((list) => NativeJsonDomNode.deepEquals(variable.get("value"), list.get("id"))))
      invalid55("A dict/list variable requires an existing listref.");
  }
  for (const list of lists) {
    if (!referenced(basics, list) && (referenced(originalBasics, list) || !originalLists.some((original) => NativeJsonDomNode.deepEquals(original, list))))
      invalid55("A listref must be referenced by a dict/list variable.");
    const fields = [...nativeListObject(list.get("fields")).asArray()].map((field) => text13(nativeListObject(nativeListObject(field).get("id"))));
    if (new Set(fields).size !== fields.length)
      invalid55("Duplicate listref field identities.");
  }
}

// dist/runtime/native-workflow-designer-chat-tools.js
var text14 = { kind: "string" };
var strings = { kind: "array", element: text14, clrArray: true };
var readType2 = { kind: "object", name: "System.Object", members: [
  { name: "targets", type: { kind: "json-element" } },
  { name: "detail", type: text14 },
  { name: "limit", type: { kind: "int32" } },
  { name: "cursor", type: text14 }
] };
var searchType = { kind: "object", name: "System.Object", members: [
  ...["kinds", "formIDs", "variableGroups"].map((name) => ({ name, type: strings })),
  { name: "keyword", type: text14 },
  { name: "fields", type: strings },
  ...["match", "sourceID", "targetID"].map((name) => ({ name, type: text14 })),
  { name: "limit", type: { kind: "int32" } },
  { name: "cursor", type: text14 }
] };
function readNativeDesignerObjects(targets, detail2 = "summary", limit = 50, cursor = null) {
  if (!["summary", "self", "subtree"].includes(detail2) || limit < 1 || limit > 100)
    return NativeToolExecutionResult.Reject("invalid_designer_read", "Use summary/self/subtree and a limit from 1 to 100.");
  if (targets.valueKind !== "Array")
    return NativeToolExecutionResult.Reject("invalid_designer_read", "targets must be an array.");
  return NativeToolExecutionResult.WaitForDesignerClient("readDesignerObjects", new NativeJsonElement(serializeNativeJson({ targets, detail: detail2, limit, cursor }, readType2, "wire")));
}
function listFieldSearch(context, keyword, formIDs) {
  if (keyword === null || isBuilderWhitespace(keyword))
    return NativeToolExecutionResult.Reject("invalid_designer_search", "Supply one exact Data List FieldName in keyword.");
  if (!context)
    return NativeToolExecutionResult.Reject("invalid_designer_search", "Data List field lookup is available for List Forms, Public Forms and List Workflow forms.");
  const { owner, scope: scope2 } = context;
  if (owner.kind === "form") {
    if (formIDs !== null && (formIDs.length !== 1 || formIDs[0] !== owner.formId))
      return NativeToolExecutionResult.Reject("invalid_designer_search", "Use the current form ID for Data List field lookup.");
    formIDs = [owner.formId];
  } else {
    const frame2 = scope2.Frames.find((item) => item.Kind === "workflow");
    const workflow = frame2 && readNativeFormulaWorkflowFrame(frame2);
    if (workflow?.WorkflowType !== 1 || !formIDs?.length || formIDs.some((id3) => !workflow.Pages.some((page) => page.Id === id3)))
      return NativeToolExecutionResult.Reject("invalid_designer_search", "Use formIDs from the current List Workflow's pages.");
  }
  const frames3 = scope2.Frames.filter((frame2) => frame2.Kind === "datalist");
  const data3 = frames3.length === 1 ? frames3[0]?.Data : null;
  const fields = data3?.valueKind === "Object" ? data3.tryGetProperty("fields") : void 0;
  const matches6 = fields?.valueKind === "Array" ? [...fields.enumerateArray()].filter((field) => {
    const name = field.valueKind === "Object" ? field.tryGetProperty("FieldName") : void 0;
    return name?.valueKind === "String" && name.getString() === keyword;
  }) : [];
  if (matches6.length !== 1)
    return NativeToolExecutionResult.Reject("designer_list_field_mapping_missing", `The current datalist frame must contain a unique mapping for FieldName '${keyword}'.`);
  if (owner.kind === "form")
    return { formIDs, keyword };
  const internalName = matches6[0].tryGetProperty("InternalName");
  const binding2 = internalName?.valueKind === "String" ? internalName.getString() : null;
  if (binding2 === null || isBuilderWhitespace(binding2))
    return NativeToolExecutionResult.Reject("designer_list_field_mapping_missing", `The current datalist frame is missing InternalName for FieldName '${keyword}'.`);
  return { formIDs, keyword: "____customListFields_" + binding2 };
}
var searchNativeDesignerObjects = createNativeDesignerSearchHandler(false);
function createNativeDesignerSearchHandler(includeControlCapabilities, getFieldContext) {
  return function search(kinds2 = null, formIDs = null, variableGroups2 = null, keyword = null, fields = null, match = "contains", sourceID = null, targetID = null, limit = 50, cursor = null, resolveListFieldBinding = false) {
    if (fields?.some((field) => !["id", "label", "nv_label", "type", "name", "binding", "title", "variableGroup"].includes(field)))
      return NativeToolExecutionResult.Reject("invalid_designer_search", "fields must contain searchable object property names such as binding. Supply one search value in keyword.");
    if (!["contains", "exact"].includes(match) || limit < 1 || limit > 100 || kinds2?.some((kind2) => !["dataReport", "form", "control", "flow", "node", "sequenceFlow", "variable"].includes(kind2)) || variableGroups2?.some((group) => !["basic", "listref", "tempVars", "filter"].includes(group)))
      return NativeToolExecutionResult.Reject("invalid_designer_search", "Search filters or pagination are invalid.");
    let value = { kinds: kinds2, formIDs, variableGroups: variableGroups2, keyword, fields, match, sourceID, targetID, limit, cursor };
    if (resolveListFieldBinding) {
      const resolved = listFieldSearch(getFieldContext?.(), keyword, formIDs);
      if (resolved instanceof NativeToolExecutionResult)
        return resolved;
      value = {
        ...resolved,
        kinds: ["control"],
        fields: ["binding"],
        match: "exact",
        limit,
        cursor,
        variableGroups: null,
        sourceID: null,
        targetID: null
      };
    }
    const args = new NativeJsonElement(serializeNativeJson(value, searchType, "wire"));
    const state2 = includeControlCapabilities && (!value.kinds?.length || value.kinds.includes("control")) ? new NativeJsonElement("{}") : null;
    return new NativeToolExecutionResult(null, new NativeDesignerClientToolInvocation("searchDesignerObjects", args, state2), NativeToolExecutionStatus.AwaitingExternalJob);
  };
}
function nestedObject(node) {
  return node instanceof NativeJsonDomObject ? node : void 0;
}
async function readControlActions(type3, bindings, signal) {
  const inline = type3 === "toggle-panel";
  const owner = canonicalFormControlType(inline ? "toggle" : type3);
  const path2 = `schemas/control/${owner}/schema.json`;
  const resource = await bindings.ResourceCatalog.GetAsync(path2, bindings.AllowedResourceScopes, signal);
  if (resource === null)
    return null;
  const schema = JSON.parse(resource.Content);
  if (!Array.isArray(schema?.control_types) || !schema.control_types.includes(owner) || !schema.configurations || typeof schema.configurations !== "object" || Array.isArray(schema.configurations))
    throw new NativeChildRuntimeError("InvalidDataException", `Control Schema '${path2}' must declare '${owner}' and contain configurations.`);
  const description2 = schema.configurations.children?.description;
  const configuration2 = inline && typeof description2 === "string" ? JSON.parse(description2)?.items?.properties : schema.configurations;
  return configuration2 == null ? null : readAllowedDynamicDisplayActions(configuration2.attrs?.properties, inline);
}
function createControlCapabilityContinuation(bindings) {
  return async (resume, signal) => {
    const receipt = resume.ExternalResult ?? nativeExecutionStateError("Designer search continuation requires its client receipt.");
    if (!receipt.getProperty("ok").getBoolean())
      return NativeToolExecutionResult.Ok(receipt);
    const hash3 = bindings.JsonDomHashContext;
    const result = NativeJsonDomNode.parse(receipt.getRawText(), void 0, {}, hash3).asObject();
    const actionsByType = /* @__PURE__ */ new Map();
    for (const item of result.get("data").asObject().get("items").asArray()) {
      if (!(item instanceof NativeJsonDomObject) || item.get("ok")?.getValue(nativeJsonDomTypes.boolean) !== true || nestedObject(item.get("target"))?.get("kind")?.getValue(nativeJsonDomTypes.string) !== "control")
        continue;
      const value = nestedObject(item.get("summary"))?.get("type");
      const type3 = value instanceof NativeJsonDomValue ? value.tryGetValue(nativeJsonDomTypes.string).value : null;
      if (typeof type3 !== "string" || isBuilderWhitespace(type3) || /[/\\]/u.test(type3) || type3 === "." || type3 === "..")
        continue;
      if (!actionsByType.has(type3))
        actionsByType.set(type3, await readControlActions(type3, bindings, signal));
      const actions3 = actionsByType.get(type3);
      if (actions3 != null)
        item.set("allowedDynamicDisplayActions", NativeJsonDomNode.parse(JSON.stringify(actions3), void 0, {}, hash3));
    }
    return NativeToolExecutionResult.Ok(new NativeJsonElement(result.toJsonString()));
  };
}
var NativeDesignerReadObjectsTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "readDesignerObjects";
  }
  get EventDisplayName() {
    return "Read designer draft";
  }
  get Description() {
    return "Read authoritative unsaved client draft objects. Use summary to locate objects; use an exact control target with detail self to inspect its required, readonly, validation and dynamic-rule configuration without reading its descendants or modifying it. A missing property in a summary does not establish that configuration is unavailable. Each subtree item contains one complete native nested definition. Pagination splits targets, never descendants. Empty targets return the current designer root directory summaries.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["detail"]);
  }
  CreateHandler(_context) {
    return this.bindings.BindHandler(readNativeDesignerObjects, [
      { Name: "targets", ClrType: "System.Text.Json.JsonElement", Description: null, Optional: false },
      { Name: "detail", ClrType: "System.String", Description: null, Optional: true, DefaultValue: "summary" },
      { Name: "limit", ClrType: "System.Int32", Description: null, Optional: true, DefaultValue: 50 },
      { Name: "cursor", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null }
    ]);
  }
};
var NativeDesignerSearchObjectsTool = class extends NativeAIBuilderTool {
  bindings;
  getFieldContext;
  constructor(bindings, getFieldContext) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
    this.getFieldContext = getFieldContext;
  }
  get Name() {
    return "searchDesignerObjects";
  }
  get EventDisplayName() {
    return "Search designer draft";
  }
  get Description() {
    return "Locate draft objects by identity, name, type or binding and return summaries. fields selects searchable object properties such as binding. Use keyword for one search value per call.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["keyword"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeDesignerSearchHandler(this.bindings.controlCapabilities !== void 0, () => this.bindings.GetListFieldSearchContext?.(context) ?? this.getFieldContext?.(context)), [
      ...["kinds", "formIDs", "variableGroups"].map((Name) => ({ Name, ClrType: "System.String[]", Description: null, Optional: true, DefaultValue: null })),
      { Name: "keyword", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
      { Name: "fields", ClrType: "System.String[]", Description: null, Optional: true, DefaultValue: null },
      { Name: "match", ClrType: "System.String", Description: null, Optional: true, DefaultValue: "contains" },
      ...["sourceID", "targetID"].map((Name) => ({ Name, ClrType: "System.String", Description: null, Optional: true, DefaultValue: null })),
      { Name: "limit", ClrType: "System.Int32", Description: null, Optional: true, DefaultValue: 50 },
      { Name: "cursor", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
      {
        Name: "resolveListFieldBinding",
        ClrType: "System.Boolean",
        Optional: true,
        DefaultValue: false,
        Description: "Resolve one exact Data List FieldName in keyword against the current datalist frame and search its control binding. For a List Workflow supply formIDs from the current Workflow pages."
      }
    ]);
  }
  CreateContinuationHandler(context) {
    const capabilities = this.bindings.controlCapabilities;
    return capabilities ? capabilities.BindContinuation(createControlCapabilityContinuation(capabilities.GetExecutionBindings(context))) : null;
  }
};

// dist/runtime/native-workflow-designer-operation.js
import { randomUUID as randomUUID22 } from "node:crypto";

// dist/runtime/native-workflow-designer-variables.js
function immutableChanged(existing, patch) {
  return ["type", "idx"].some((key2) => patch.containsKey(key2) && !NativeJsonDomNode.deepEquals(existing.get(key2), patch.get(key2)));
}
function preserveListrefFields(existing, patch) {
  const fields = patch.get("fields"), previous = existing.get("fields");
  if (!(fields instanceof NativeJsonDomArray) || !(previous instanceof NativeJsonDomArray))
    return true;
  for (let index = 0; index < fields.count; index++) {
    const field = fields.get(index);
    if (!(field instanceof NativeJsonDomObject))
      continue;
    const id3 = field.get("id")?.toString();
    if (id3 === void 0)
      continue;
    const oldIndex = findNativeWorkflowVariableById(previous, id3);
    if (oldIndex < 0)
      continue;
    const merged = previous.get(oldIndex).deepClone().asObject();
    if (immutableChanged(merged, field))
      return false;
    mergeNativeDesignerObjects(merged, field);
    fields.set(index, merged);
  }
  return true;
}
async function prepareNativeWorkflowDesignerVariableChanges(variables, mutations, bindings, signal) {
  const hash3 = bindings.JsonDomHashContext, baseline = serializeNativeWorkflowVariables(variables, bindings), registry = baseline.deepClone().asObject();
  const failure = (code, message2, issues = []) => ({ error: { code, message: message2, issues } });
  const changes = [];
  for (const mutation2 of mutations.enumerateArray()) {
    const operation4 = mutation2.getProperty("operation").getString(), id3 = mutation2.getProperty("id").getString(), group = mutation2.getProperty("variableGroup").getString(), target2 = JSON.stringify({ kind: "variable", id: id3, variableGroup: group });
    const entries = registry.get(group).asArray(), index = findNativeWorkflowVariableById(entries, id3);
    if (operation4 === "create" ? index >= 0 : index < 0)
      return failure(operation4 === "create" ? "OBJECT_ALREADY_EXISTS" : "OBJECT_NOT_FOUND", "Variable operation precondition failed.");
    if (operation4 === "delete") {
      entries.removeAt(index);
      changes.push(`{"op":"delete","target":${target2}}`);
      continue;
    }
    const patch = NativeJsonDomNode.parse(mutation2.getProperty("value").getRawText(), void 0, {}, hash3).asObject();
    const idNode = NativeJsonDomValue.create(id3, nativeJsonDomTypes.string, void 0, hash3);
    if (patch.containsKey("id") && !NativeJsonDomNode.deepEquals(patch.get("id"), idNode))
      return failure("IDENTITY_MISMATCH", "Variable value.id must match its address.");
    const merged = index < 0 ? new NativeJsonDomObject([], void 0, hash3) : entries.get(index).deepClone().asObject();
    if (index >= 0 && (immutableChanged(merged, patch) || group === "listref" && !preserveListrefFields(merged, patch)))
      return failure("IDENTITY_MISMATCH", "Existing variable and listref field type and idx are immutable.");
    mergeNativeDesignerObjects(merged, patch);
    merged.set("id", idNode);
    const paths2 = mutation2.tryGetProperty("unsetPaths");
    if (paths2)
      unsetNativeDesignerObjectPaths(merged, [...paths2.enumerateArray()].map((path2) => path2.getString()), bindings);
    if (index < 0)
      entries.add(merged);
    else
      entries.set(index, merged);
    changes.push(`{"op":"upsert","target":${target2},"value":${merged.toJsonString()}${paths2 ? `,"unsetPaths":${paths2.getRawText()}` : ""}}`);
  }
  const schema = await bindings.ReadVariableSchema(signal);
  signal?.throwIfAborted();
  if (schema === null)
    return failure("designer_variable_schema_unavailable", "The variable schema is unavailable.");
  const validation2 = validateNativeWorkflowVariableDraft(registry, baseline, schema, bindings);
  if (validation2.Errors?.length)
    return failure("workflow_variable_invalid", "The changed Workflow variable configuration does not match the authoritative Schema.", validation2.Errors.slice(0, 20));
  validateNativeDesignerVariableRegistry(registry, baseline);
  return {
    changes: new NativeJsonElement(`[${changes.join(",")}]`, { maxDepth: 224 }),
    variables: new NativeJsonElement(registry.toJsonString(), { maxDepth: 224 }),
    warnings: validation2.Warnings ?? []
  };
}

// dist/runtime/native-workflow-designer-operation.js
function createNativeWorkflowDesignerOperation(context, bindings) {
  const accessor = context.AgentContext, parent = () => accessor.GetRequired(bindings.contextType);
  const catalog = context.ResourceCatalog, variablePrimitives = bindings.variablePrimitives;
  const scope2 = () => NativeWorkflowDesignerScope.FromContext(parent().RunContext, bindings.scopePrimitives, bindings.maxInputBytes);
  const serializeFrame = (frame2) => serializeNativeJson(frame2, nativeFormulaWorkflowFrameJsonType, "context");
  const currentFrame = () => {
    const data3 = parent().CurrentScope.Frames.find((frame3) => frame3.Kind === "workflow")?.Data;
    const frame2 = data3 && deserializeNativeJson(data3.getRawText(), nativeFormulaWorkflowFrameJsonType, "context");
    if (!frame2)
      throw new Error("The current Designer scope has no Workflow frame.");
    return frame2;
  };
  return new NativeWorkflowDesignerOperation({
    validator: bindings.validator,
    serialization: bindings.serialization,
    ...bindings.child ? { child: bindings.child, DispatchChild: (request, signal) => createNativeChildAgentSequence(context, [request], signal) } : {},
    ...catalog && variablePrimitives ? { variables: { ...variablePrimitives, async ReadVariableSchema(signal) {
      return (await catalog.GetAsync("schemas/workflow/variables/schema.json", bindings.allowedResourceScopes, signal))?.Content ?? null;
    } } } : {},
    CurrentFrame: currentFrame,
    CurrentScope: () => parent().CurrentScope,
    CheckFrameBudget(frame2) {
      const initial = scope2();
      if (initial.WorkflowID !== frame2.Id)
        throw new Error("The Workflow frame no longer identifies the open draft.");
      const parentScope = replaceOrAppendNativeContextFrame(parent().CurrentScope, createNativeContextFrame("workflow", frame2.Key, nativeFormulaWorkflowFrameValue(frame2)));
      const contextWithCandidate = new Map(parent().RunContext);
      contextWithCandidate.set("Scope", new NativeWorkflowDesignerScope(initial.WorkflowID, parentScope.Frames).ToJson());
      NativeWorkflowDesignerScope.FromContext(contextWithCandidate, bindings.scopePrimitives, bindings.maxInputBytes);
    },
    async SaveFrame(frame2, signal) {
      if (serializeFrame(currentFrame()) !== serializeFrame(frame2))
        await accessor.UpdateStateAsync(bindings.contextType, (value) => value.State.With({ Workflow: frame2 }), signal);
    }
  });
}
var storage = {
  SerializeStorageToElement(state2) {
    return new NativeJsonElement(serializeNativeJson(state2, nativeDesignerOperationStateJsonType, nativeAIJsonStorageOptions), { maxDepth: 224 });
  }
};
var json23 = (value) => new NativeJsonElement(JSON.stringify(value), { maxDepth: 224 });
var string19 = (value, name) => value.tryGetProperty(name)?.getString() ?? null;
function readAddress(value) {
  return new NativeDesignerObjectAddress(string19(value, "kind"), string19(value, "id"), string19(value, "formID"), string19(value, "variableGroup"));
}
function wireAddress(address2) {
  return {
    kind: address2.Kind,
    ...address2.Id !== null ? { id: address2.Id } : {},
    ...address2.FormId !== null ? { formID: address2.FormId } : {},
    ...address2.VariableGroup !== null ? { variableGroup: address2.VariableGroup } : {}
  };
}
function controlPatch(state2) {
  if (state2.Operation !== "edit" || state2.Target?.Kind !== "control" || state2.ReplacementType !== null || state2.ReadRevision === null || state2.Changes?.getArrayLength() !== 1)
    return void 0;
  const change = [...state2.Changes.enumerateArray()][0];
  const value = change.tryGetProperty("value"), unset = change.tryGetProperty("unsetPaths");
  if (value?.valueKind !== "Object" || [...value.enumerateObject()].length !== 1 || (unset?.getArrayLength() ?? 0) !== 0)
    return void 0;
  const attrs = value.tryGetProperty("attrs");
  if (attrs?.valueKind !== "Object")
    return void 0;
  const regions = [...attrs.enumerateObject()];
  return regions.length > 0 && regions.every(({ name }) => ["common", "lab", "edit", "reonly", "heads", "button", "item", "pagination"].includes(name)) ? attrs : void 0;
}
function objectMember(value, name) {
  return value?.valueKind === "Object" ? value.tryGetProperty(name) : void 0;
}
function sameMember(before, after, name) {
  const left = objectMember(before, name), right = objectMember(after, name);
  return left === void 0 || right === void 0 ? left === right : elementEquals(left, right);
}
function containsPatch(actual, patch) {
  return actual !== void 0 && (patch.valueKind === "Object" ? actual.valueKind === "Object" && [...patch.enumerateObject()].every(({ name, value }) => containsPatch(actual.tryGetProperty(name), value)) : elementEquals(actual, patch));
}
function childRoute(target2) {
  switch (target2.Kind) {
    case "form":
      return { agent: "WorkflowFormAgent", target: target2, key: target2.Id };
    case "control":
      return { agent: "FormControlAgent", target: target2, key: target2.Id };
    case "node":
      return { agent: "WorkflowNodePropertyAgent", target: target2, key: target2.Id };
    default:
      return { agent: "WorkflowNodeAgent", target: new NativeDesignerObjectAddress("flow"), key: "workflow-node-graph" };
  }
}
function containsGraphTarget(shapes, id3) {
  for (const shape of shapes.enumerateArray()) {
    if (id3 !== null && ["id", "resourceid", "resourceId"].some((name) => string19(shape, name) === id3))
      return true;
    const nested = shape.tryGetProperty("childshapes");
    if (nested?.valueKind === "Array" && containsGraphTarget(nested, id3))
      return true;
  }
  return false;
}
var ReadFailure = class extends Error {
  code;
  constructor(code) {
    super("The client could not read the addressed object.");
    this.code = code;
  }
};
function detail(item, required3) {
  if (!item.getProperty("ok").getBoolean())
    throw new ReadFailure(string19(item.getProperty("error"), "code") ?? "INVALID_STRUCTURE");
  const value = item.tryGetProperty(required3);
  if (string19(item, "detail") !== required3 || value?.valueKind !== "Object")
    throw new ReadFailure("INVALID_STRUCTURE");
  return value;
}
function single2(result, address2, mode) {
  const data3 = result.getProperty("data"), items2 = [...data3.getProperty("items").enumerateArray()];
  if (items2.length !== 1 || data3.getProperty("hasMore").getBoolean())
    throw new ReadFailure("INVALID_STRUCTURE");
  const item = items2[0], value = detail(item, mode);
  if (!equalNativeDesignerObjectAddresses(readAddress(item.getProperty("target")), address2) || address2.Kind !== "flow" && string19(value, "id") !== address2.Id || address2.Kind === "form" && mode === "subtree" && value.tryGetProperty("formdef")?.tryGetProperty("children")?.valueKind !== "Array")
    throw new ReadFailure("INVALID_STRUCTURE");
  return { value, revision: string19(item, "revision") };
}
var NativeWorkflowDesignerOperation = class {
  bindings;
  constructor(bindings) {
    this.bindings = bindings;
  }
  get CurrentScope() {
    return this.bindings.CurrentScope?.();
  }
  Edit(target2, requirement, replacementType = null) {
    if (!NativeDesignerBusinessSchemas.ValidTarget(target2) || !requirement.trim() || replacementType !== null && (string19(target2, "kind") !== "control" || !replacementType.trim()))
      return NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "Provide an exact target, a nonempty requirement, and use replacementType only for a control.");
    if (!this.bindings.child || !this.bindings.DispatchChild)
      return NativeToolExecutionResult.Reject("designer_child_bridge_unavailable", "This host cannot delegate and validate Workflow Designer edits.");
    const address2 = readAddress(target2);
    return this.Read(new NativeDesignerOperationState({
      Operation: "edit",
      Phase: "Reading",
      Target: address2,
      Requirement: requirement,
      ReplacementType: replacementType
    }), this.EditReadTarget(address2, replacementType));
  }
  ManageForm(operation4, formName = null, formType = null, requirement = null, sourceID = null, formID = null) {
    const valid = operation4 === "create" ? formName?.trim() && [1, 2, 5].includes(formType) && sourceID === null && formID === null && (requirement === null || requirement.trim()) : operation4 === "copy" ? formName?.trim() && [2, 5].includes(formType) && sourceID?.trim() && formID === null && requirement === null : operation4 === "delete" && formID?.trim() && formName === null && formType === null && sourceID === null && requirement === null;
    if (!valid)
      return NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "Use the fields required by the selected Form operation.");
    if (requirement !== null && (!this.bindings.child || !this.bindings.DispatchChild))
      return NativeToolExecutionResult.Reject("designer_child_bridge_unavailable", "This host cannot delegate and validate Form content.");
    const state2 = new NativeDesignerOperationState({
      Operation: operation4,
      Phase: "Reading",
      FormName: formName,
      FormType: formType,
      Requirement: requirement,
      SourceId: sourceID,
      Target: new NativeDesignerObjectAddress("form", operation4 === "delete" ? formID : randomUUID22())
    });
    return operation4 === "create" ? this.Directory(state2, null) : this.Read(state2, new NativeDesignerObjectAddress("form", sourceID ?? formID));
  }
  async ChangeVariables(mutations, signal) {
    if (!NativeDesignerBusinessSchemas.ValidMutations(mutations))
      return NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "Provide 1–100 valid variable operations.");
    if (!this.bindings.variables)
      return NativeToolExecutionResult.Reject("designer_variable_schema_unavailable", "This host cannot read the authorized variable schema.");
    try {
      signal?.throwIfAborted();
      const prepared2 = await prepareNativeWorkflowDesignerVariableChanges(this.bindings.CurrentFrame().Variables, mutations, this.bindings.variables, signal);
      if ("error" in prepared2)
        return NativeToolExecutionResult.Reject(prepared2.error.code, prepared2.error.message, { issues: prepared2.error.issues });
      return this.Apply(new NativeDesignerOperationState({
        Operation: "variables",
        Phase: "BuildingVariables",
        Variables: prepared2.variables,
        VariableWarnings: prepared2.warnings
      }), prepared2.changes);
    } catch (error2) {
      signal?.throwIfAborted();
      return NativeToolExecutionResult.Reject("INVALID_STRUCTURE", error2.message);
    }
  }
  async ResumeAsync(resume, signal) {
    signal?.throwIfAborted();
    const stored = deserializeNativeJson(resume.ContinuationState.getRawText(), nativeDesignerOperationStateJsonType, nativeAIJsonStorageOptions);
    if (stored?.SchemaVersion !== 2)
      throw new Error("Invalid Workflow Designer continuation version.");
    let state2 = new NativeDesignerOperationState(stored);
    const receipt = resume.ExternalResult;
    try {
      if (state2.Phase === "Generating") {
        if (!this.bindings.child || !state2.Child)
          throw new Error("Workflow Designer child continuation is unavailable.");
        if (resume.ChildResults.length !== 1)
          throw new Error("Expected exactly one Workflow Designer child.");
        const child3 = resume.ChildResults[0];
        if (!child3.IsSuccessful || !child3.Artifact)
          return NativeToolExecutionResult.Reject("delegated_agent_failed", "This edit was not applied to the designer draft. " + (child3.ErrorMessage ?? "The child did not produce an artifact."), { applied: false });
        if (child3.Task.ParentRunId !== resume.Execution.RunId || child3.Task.TenantId !== resume.Execution.TenantId || child3.Task.AgentType !== state2.Child.AgentType || child3.Artifact.ArtifactType !== state2.Child.ArtifactType)
          return NativeToolExecutionResult.Reject("designer_artifact_type_mismatch", "The child artifact does not identify the delegated draft edit.");
        const proposal = await this.bindings.child.Complete(state2, resume, signal);
        if ("error" in proposal)
          return proposal.error;
        const changes = [...proposal.changes.enumerateArray()], expected = childRoute(state2.Target).target;
        if (changes.length !== 1 || string19(changes[0], "op") !== "upsert" || !equalNativeDesignerObjectAddresses(readAddress(changes[0].getProperty("target")), expected))
          return NativeToolExecutionResult.Reject("designer_workflow_scope_mismatch", "The child proposal does not match the addressed draft scope.");
        return this.Apply(state2.With({ CompletionSummary: child3.CompletionSummary, GraphValidation: proposal.validation }), proposal.changes);
      }
      if (state2.Phase === "RecoveringControlPatch")
        return this.Read(state2.With({ Phase: "ConfirmingControlPatch", RecoveryAttempt: state2.RecoveryAttempt + 1 }), state2.Target);
      if (state2.Phase === "RecoveringContext")
        return await this.Refresh(state2.With({ Phase: "RefreshingContext", RecoveryAttempt: state2.RecoveryAttempt + 1 }), signal);
      if (state2.Phase === "Applying" && !receipt && controlPatch(state2))
        return this.Read(state2.With({ Phase: "ConfirmingControlPatch" }), state2.Target);
      if (!receipt)
        throw new Error("Workflow Designer continuation requires a client receipt.");
      const applying = state2.Phase === "Applying";
      this.bindings.validator.Validate(applying ? "applyDesignerChanges" : "readDesignerObjects", receipt);
      if (!receipt.getProperty("ok").getBoolean())
        throw new ReadFailure(string19(receipt, "code"));
      if (applying) {
        if (!receipt.getProperty("isDirty").getBoolean())
          return controlPatch(state2) ? this.Read(state2.With({ Phase: "ConfirmingControlPatch", Receipt: receipt.clone() }), state2.Target) : this.Success(state2, receipt);
        if (!nativeDesignerReceiptMatches(state2, receipt))
          return NativeToolExecutionResult.FailAgent("designer_context_refresh_failed", "The client applied an unexpected target set; reconcile the current draft before editing again.");
        state2 = state2.With({ Receipt: receipt.clone(), Phase: "RefreshingContext" });
        return await this.Refresh(state2, signal);
      }
      if (state2.Phase === "Reading")
        return await this.AfterRead(state2, receipt, signal);
      if (state2.Phase === "ConfirmingControlPatch" || state2.Phase === "RebasingControlPatch")
        return await this.ReconcileControlPatch(state2, receipt, signal);
      if (state2.Phase === "RefreshingContext" && state2.Candidate && state2.Receipt && state2.Target) {
        const { value, revision: revision2 } = single2(receipt, state2.Target, "self");
        if (revision2 !== string19(state2.Receipt, "revision"))
          throw new ReadFailure("DRAFT_CHANGED");
        return await this.Save(state2, withNativeDesignerWorkflowForm(state2.Candidate, value), signal);
      }
      throw new Error("Invalid Workflow Designer continuation phase.");
    } catch (error2) {
      signal?.throwIfAborted();
      if (state2.Phase === "ConfirmingControlPatch")
        return NativeToolExecutionResult.WaitForRecovery(state2.With({ Phase: "RecoveringControlPatch" }), storage);
      if (state2.Phase === "Applying" && !state2.RebasedControlPatch && controlPatch(state2) && error2 instanceof ReadFailure && error2.code === "DRAFT_CHANGED")
        return this.Read(state2.With({ Phase: "RebasingControlPatch" }), state2.Target);
      if (error2 instanceof ReadFailure && ["DRAFT_CHANGED", "EXECUTION_BLOCKED"].includes(error2.code))
        return NativeToolExecutionResult.FailAgent(error2.code, "Start a new turn with the current draft.");
      if (state2.Receipt)
        return NativeToolExecutionResult.WaitForRecovery(state2.With({ Phase: "RecoveringContext" }), storage);
      if (state2.Phase === "Applying" && (!(error2 instanceof ReadFailure) || !receipt))
        return NativeToolExecutionResult.FailAgent("designer_apply_unconfirmed", "The apply result is unknown; reconcile the current draft before editing again.");
      if (state2.Phase === "Reading" || state2.Phase === "RebasingControlPatch" || error2 instanceof ReadFailure)
        return NativeToolExecutionResult.Reject(error2 instanceof ReadFailure ? error2.code : "INVALID_STRUCTURE", error2.message);
      throw error2;
    }
  }
  EditReadTarget(address2, replacementType) {
    return replacementType !== null ? new NativeDesignerObjectAddress("form", address2.FormId) : address2.Kind === "sequenceFlow" ? new NativeDesignerObjectAddress("flow") : address2;
  }
  Read(state2, address2, mode = "subtree") {
    return NativeToolExecutionResult.WaitForDesignerClient("readDesignerObjects", json23({ targets: [wireAddress(address2)], detail: mode }), state2, state2.RecoveryAttempt ? `${state2.Phase}-${state2.RecoveryAttempt}` : state2.Phase, 0, storage);
  }
  Directory(state2, cursor) {
    return NativeToolExecutionResult.WaitForDesignerClient("readDesignerObjects", json23({ targets: [], detail: "summary", limit: 100, ...cursor === null ? {} : { cursor } }), state2, `directory-${state2.Page}`, 0, storage);
  }
  async AfterRead(state2, result, signal) {
    const target2 = state2.Target, form = { id: target2.Id, title: state2.FormName, type: state2.FormType };
    if (state2.Operation === "create") {
      const data3 = result.getProperty("data");
      let revision3 = state2.ReadRevision;
      for (const item of data3.getProperty("items").enumerateArray()) {
        const summary = detail(item, "summary"), address2 = readAddress(item.getProperty("target"));
        const current = string19(item, "revision");
        if (revision3 !== null && revision3 !== current)
          throw new ReadFailure("DRAFT_CHANGED");
        revision3 = current;
        if (address2.Kind !== "form")
          continue;
        if (address2.Id === target2.Id)
          return NativeToolExecutionResult.Reject("IDENTITY_MISMATCH", "The reserved Form ID already exists.");
        if (state2.FormType === 1 && summary.tryGetProperty("type")?.getRawText() === "1")
          return NativeToolExecutionResult.Reject("INVALID_FORM_TYPE", "An application Form already exists.");
      }
      state2 = state2.With({ ReadRevision: revision3 });
      if (data3.getProperty("hasMore").getBoolean()) {
        const cursor = string19(data3, "cursor");
        const seen = state2.Cursors ?? [];
        if (state2.Page >= 1e3 || seen.includes(cursor))
          throw new ReadFailure("INVALID_STRUCTURE");
        return this.Directory(state2.With({ Page: state2.Page + 1, Cursors: [...seen, cursor] }), cursor);
      }
      if (!data3.getProperty("isComplete").getBoolean())
        throw new ReadFailure("INVALID_STRUCTURE");
      if (state2.FormType === 1 && this.bindings.CurrentFrame().WorkflowType === 3)
        return NativeToolExecutionResult.Reject("INVALID_FORM_TYPE", "Scheduled workflows cannot contain an application Form.");
      if (state2.Requirement !== null)
        return this.StartChild(state2, json23(form), signal);
      return this.Apply(state2, json23([{ op: "upsert", target: wireAddress(target2), value: form }]));
    }
    const readTarget2 = state2.Operation === "copy" ? new NativeDesignerObjectAddress("form", state2.SourceId) : this.EditReadTarget(target2, state2.ReplacementType);
    const { value: original, revision: revision2 } = single2(result, readTarget2, "subtree");
    state2 = state2.With({ ReadRevision: revision2 });
    if (target2.Kind === "sequenceFlow" && !containsGraphTarget(original.getProperty("childshapes"), target2.Id))
      return NativeToolExecutionResult.Reject("OBJECT_NOT_FOUND", "The addressed graph object does not exist.");
    if (state2.Operation === "edit")
      return this.StartChild(state2, original, signal);
    return this.Apply(state2.With({ Original: original }), json23(state2.Operation === "copy" ? [{ op: "upsert", target: wireAddress(target2), sourceID: state2.SourceId, value: form }] : [{ op: "delete", target: wireAddress(target2) }]));
  }
  async StartChild(state2, original, signal) {
    const proposal = await this.bindings.child.Prepare(state2, original, signal);
    if ("error" in proposal)
      return proposal.error;
    const route2 = childRoute(state2.Target);
    if (proposal.child.AgentType !== route2.agent || proposal.child.TargetKey !== route2.key || proposal.request.AgentType !== route2.agent || proposal.request.TargetObjectKey !== route2.key || proposal.request.StartMode !== NativeChildAgentStartMode.ExecuteApprovedPlan)
      return NativeToolExecutionResult.Reject("designer_child_not_authorized", "The prepared child does not match the addressed draft scope.");
    const sequence2 = await this.bindings.DispatchChild(proposal.request, signal);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, state2.With({ Original: original, Child: proposal.child, Phase: "Generating" }), storage);
  }
  Apply(state2, changes) {
    state2 = state2.With({ Changes: changes });
    const candidate3 = projectNativeDesignerWorkflowFrame(this.bindings.CurrentFrame(), state2, changes, this.bindings.serialization);
    this.bindings.CheckFrameBudget(candidate3);
    const followup = state2.Operation === "create" || state2.Operation === "copy" || controlPatch(state2) ? 1 : 0;
    const revision2 = state2.ReadRevision === null ? "" : `,"expectedRevision":${JSON.stringify(state2.ReadRevision)}`;
    return NativeToolExecutionResult.WaitForDesignerClient("applyDesignerChanges", new NativeJsonElement(`{"changes":${changes.getRawText()}${revision2}}`, { maxDepth: 224 }), state2.With({ Phase: "Applying", Candidate: candidate3 }), state2.RebasedControlPatch ? "apply-rebased-control" : "apply", followup, storage);
  }
  async ReconcileControlPatch(state2, result, signal) {
    const { value: actual, revision: revision2 } = single2(result, state2.Target, "subtree");
    const baseline = state2.Original, patch = controlPatch(state2);
    const sameIdentity2 = sameMember(actual, baseline, "type") && sameMember(actual, baseline, "parentCol");
    const attrs = actual.tryGetProperty("attrs");
    if (sameIdentity2 && containsPatch(attrs, patch)) {
      const receipt = state2.Receipt ?? json23({ isDirty: false, changed: [], deleted: [], warnings: [] });
      return await this.Save(state2.With({ Receipt: receipt }), state2.Candidate, signal);
    }
    if (state2.Phase === "ConfirmingControlPatch")
      return NativeToolExecutionResult.WaitForRecovery(state2.With({ Phase: "RecoveringControlPatch" }), storage);
    const originalAttrs = baseline.tryGetProperty("attrs");
    if (!sameIdentity2 || attrs !== void 0 && attrs.valueKind !== "Object" || [...patch.enumerateObject()].some(({ name }) => !sameMember(originalAttrs, attrs, name)))
      return NativeToolExecutionResult.FailAgent("DRAFT_CHANGED", "The target style changed. Start a new turn with the current draft.");
    return this.Apply(state2.With({ ReadRevision: revision2, RebasedControlPatch: true }), state2.Changes);
  }
  async Refresh(state2, signal) {
    if (!state2.Receipt || !state2.Candidate)
      return NativeToolExecutionResult.FailAgent("designer_context_refresh_failed", "The applied draft cannot be reconciled automatically.");
    if (state2.Operation === "create" || state2.Operation === "copy")
      return this.Read(state2, state2.Target, "self");
    return this.Save(state2, state2.Candidate, signal);
  }
  async Save(state2, candidate3, signal) {
    this.bindings.CheckFrameBudget(candidate3);
    await this.bindings.SaveFrame(candidate3, signal);
    return this.Success(state2, state2.Receipt);
  }
  Success(state2, receipt) {
    const dirty = receipt.getProperty("isDirty").getBoolean();
    const warnings = [...receipt.getProperty("warnings").enumerateArray()].map((warning) => JSON.parse(warning.getRawText()));
    const variableWarnings = (state2.VariableWarnings ?? []).flatMap((warning) => warning ? [{
      code: warning.Code,
      message: warning.Message,
      path: warning.Path,
      variableGroup: warning.VariableGroup,
      id: warning.Id,
      name: warning.Name,
      listrefId: warning.ListrefId
    }] : []);
    const unique = new Map([...warnings, ...state2.GraphValidation?.Warnings ?? [], ...variableWarnings].map((warning) => [JSON.stringify(warning), warning]));
    return NativeToolExecutionResult.Ok({
      ok: true,
      status: dirty ? "applied" : "no_change",
      isDirty: dirty,
      changed: JSON.parse(receipt.getProperty("changed").getRawText()),
      deleted: JSON.parse(receipt.getProperty("deleted").getRawText()),
      warnings: [...unique.values()],
      executionReady: state2.GraphValidation?.ExecutionReady ?? null,
      formID: state2.Target?.Kind === "form" ? state2.Target.Id : null,
      sourceID: state2.SourceId,
      completionSummary: state2.CompletionSummary,
      configuredNodes: JSON.parse(projectNativeDesignerNodeConfigurationResult(state2, dirty, this.bindings.serialization.JsonDomHashContext).toJsonString())
    });
  }
};

// dist/runtime/native-workflow-designer-tool-set.js
var business = {
  designer_edit: {
    method: "Edit",
    fields: ["target", "requirement", "replacementType"],
    event: "Edit designer object",
    paths: ["target.kind", "target.id"],
    description: "Edit one exact draft control subtree, form, or workflow graph target using the user requirement. Use replacementType only for a single control type change."
  },
  designer_manage_form: {
    method: "ManageForm",
    fields: ["operation", "formName", "formType", "requirement", "sourceID", "formID"],
    event: "Manage designer Form",
    paths: ["operation", "formID", "sourceID"],
    description: "Create, copy or delete one Form in the current draft. The Engine reserves new IDs and waits for client commit."
  },
  designer_change_variables: {
    method: "ChangeVariables",
    fields: ["operations"],
    event: "Change workflow variables",
    paths: ["operations"],
    description: "Change 1–100 variables atomically using the current Workflow frame. Group related basic and listref changes in one batch. Updates preserve unchanged fields."
  }
};
var WorkflowDesignerBusinessTool = class extends NativeAIBuilderTool {
  Name;
  bindings;
  constructor(Name, bindings) {
    super(bindings.base);
    this.Name = Name;
    this.bindings = bindings;
  }
  get AgentContextType() {
    return this.bindings.contextType;
  }
  get Policy() {
    return this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false));
  }
  get EventDisplayName() {
    return business[this.Name].event;
  }
  get Description() {
    return business[this.Name].description;
  }
  GetInputSchemaJson() {
    return this.bindings.schemas.For(this.Name);
  }
  CreateHandler(context) {
    const operation4 = this.bindings.CreateOperation(context), { method, fields } = business[this.Name];
    return this.bindings.BindBusiness(operation4[method].bind(operation4), fields);
  }
  CreateContinuationHandler(context) {
    return this.bindings.BindContinuation(this.bindings.CreateOperation(context));
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, business[this.Name].paths);
  }
};
var NativeWorkflowDesignerChatAgentToolSet = class {
  Bindings;
  constructor(platform) {
    const search = new NativeDesignerSearchObjectsTool(platform.search, (context) => {
      const scope2 = platform.CreateOperation(context).CurrentScope;
      return scope2 ? { scope: scope2, owner: { kind: "workflow" } } : void 0;
    });
    const tools = [
      new NativeDesignerReadObjectsTool(platform.read),
      search,
      new WorkflowDesignerBusinessTool("designer_manage_form", platform)
    ];
    if (platform.capabilities.childBridge)
      tools.push(new WorkflowDesignerBusinessTool("designer_edit", platform));
    if (platform.capabilities.variableSchema)
      tools.push(new WorkflowDesignerBusinessTool("designer_change_variables", platform));
    this.Bindings = tools.map((tool2) => platform.CreateBinding(tool2.CreateRegistration(), ["WorkflowDesignerChatAgent"]));
  }
};

// dist/runtime/native-workflow-designer-graph-bridge.js
var graphAgent = "WorkflowNodeAgent";
var graphTarget2 = "workflow-node-graph";
var graphArtifact = "workflow-node-graph-definition";
function createNativeWorkflowDesignerGraphBridge(context, serialization, validation2, otherTargets) {
  const unavailable3 = () => ({ error: NativeToolExecutionResult.Reject("designer_child_bridge_unavailable", "This host has no validated Workflow Designer bridge for this target.") });
  return {
    async Prepare(state2, original, signal) {
      const kind2 = state2.Target?.Kind;
      if (kind2 !== "flow" && kind2 !== "sequenceFlow")
        return otherTargets?.Prepare(state2, original, signal) ?? unavailable3();
      if (!context.ResourceCatalog)
        return unavailable3();
      signal?.throwIfAborted();
      if (!context.AgentDefinition.ChildAgents.some((binding2) => binding2.Enabled && binding2.AgentType === graphAgent))
        return { error: NativeToolExecutionResult.Reject("designer_child_not_authorized", "The Workflow Designer entry point did not authorize the graph child.") };
      const agent2 = context.AgentRegistry.GetRequired(graphAgent);
      if (agent2.OutputArtifactType !== graphArtifact)
        return { error: NativeToolExecutionResult.Reject("designer_artifact_type_mismatch", "The graph child declares an unsupported artifact.") };
      const initial = nativeDesignerShapesToAgentGraph(original.getProperty("childshapes"), serialization);
      const request = nativeChildAgentRequest({
        AgentType: graphAgent,
        TargetObjectKey: graphTarget2,
        InitialDefinition: initial,
        UserMessage: JSON.stringify({ request: state2.Requirement, target: { kind: kind2, ...state2.Target.Id === null ? {} : { id: state2.Target.Id } } }),
        DisplayTitle: `Edit designer ${kind2}`,
        StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan
      });
      return { request, child: {
        AgentType: graphAgent,
        ArtifactType: graphArtifact,
        TargetKey: graphTarget2,
        DraftVersion: null,
        OriginalDefinition: original,
        FormId: null,
        ControlType: null,
        ControlOnly: false,
        ReplacementType: null,
        ApprovedRequest: state2.Requirement
      } };
    },
    async Complete(state2, resume, signal) {
      if (state2.Child?.AgentType !== graphAgent)
        return otherTargets?.Complete(state2, resume, signal) ?? unavailable3();
      if (!context.ResourceCatalog)
        return unavailable3();
      signal?.throwIfAborted();
      const child3 = resume.ChildResults[0], artifact = child3?.Artifact;
      if (!artifact || artifact.RunId !== child3.Task.RunId || artifact.ArtifactType !== graphArtifact || state2.Child.TargetKey !== graphTarget2)
        return { error: NativeToolExecutionResult.Reject("designer_artifact_type_mismatch", "The graph artifact does not belong to the authorized child.") };
      const graph = new NativeJsonElement(artifact.Content, { maxDepth: 224 });
      const originals = state2.Child.OriginalDefinition.getProperty("childshapes");
      const baseline = nativeDesignerShapesToAgentGraph(originals, serialization);
      const restored = context.ContextRegistry.CreateChild(child3.Task, context.AgentContext.Current, null, null, graphTarget2, null, graph);
      if (!(restored instanceof NativeWorkflowNodeAgentContext) || !restored.Requirements.IsDesignerDraft)
        return { error: NativeToolExecutionResult.Reject("designer_workflow_scope_mismatch", "The graph child did not restore a Workflow Designer draft context.") };
      const candidate3 = new NativeWorkflowNodeAgentContext(restored.Execution, restored.Requirements, restored.State.With({ DesignerBaseline: baseline }), restored.Bindings);
      const checked = await validateNativeWorkflowNodeDraftGraph(context.ResourceCatalog, candidate3, validation2, signal);
      if (checked.Status !== NativeToolExecutionStatus.Completed || !(checked.Content instanceof NativeWorkflowNodeDraftValidationContent))
        return { error: NativeToolExecutionResult.Reject("designer_graph_validation_failed", "The graph failed Workflow Designer draft validation.", checked.Content) };
      const shapes = nativeDesignerGraphToClientShapes(graph, originals, serialization);
      return {
        changes: new NativeJsonElement(`[{"op":"upsert","target":{"kind":"flow"},"replaceDefinition":true,"value":{"childshapes":${shapes.getRawText()}}}]`, { maxDepth: 224 }),
        validation: { ExecutionReady: checked.Content.executionReady, Warnings: checked.Content.warnings }
      };
    }
  };
}

// dist/runtime/native-data-report-draft-tools.js
var metadataScheduleType = { kind: "object", name: "DataReportSetMetadataTool.Handler.Schedule", members: [
  { name: "refresh", type: { kind: "boolean" } },
  { name: "times", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "frequency", type: { kind: "object", name: "DataReportSetMetadataTool.Handler.Frequency", members: [{ name: "type", type: { kind: "int32" } }, { name: "value", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }] } },
  { name: "notify", type: { kind: "object", name: "DataReportSetMetadataTool.Handler.Notify", members: [{ name: "admin", type: { kind: "boolean" } }, { name: "others", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }] } }
] };
function invalid56(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
var NativeDataReportDraftToolsHandlers = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  WithState(current, initializer) {
    const operations2 = current.Bindings.State;
    return bindNativeDataReportStateInterface(operations2.WithRecord(current.State, initializer), operations2, current.Bindings.DesignerBaseline);
  }
  async SetMetadataAsync(name, description2, refreshTimes = null, frequencyType = null, weekdays = null, notifyAdmin = null, notifyOthers = null, refresh = null, timeZone = null, cancellationToken) {
    const b = this.Bindings, context = b.Factory;
    try {
      b.DraftSupport.EnsureCanAuthor(context.AgentContext);
    } catch (error2) {
      if (!b.ExceptionIs(error2, "ArgumentException"))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_draft_invalid", b.ExceptionMessage(error2));
    }
    if (name === null || isBuilderWhitespace(name) || description2 === null)
      return NativeToolExecutionResult.Reject("datareport_metadata_invalid", "A non-empty name and a description string are required.");
    const state2 = context.AgentContext.GetRequired(b.ContextType).DataReportState;
    if (state2.DesignerBaseline !== null)
      return NativeToolExecutionResult.Reject("datareport_designer_metadata_unsupported", "The Data Report designer edits the graph only; report settings remain unchanged.");
    const previous = state2.Metadata?.Schedules ?? (state2.Definition === null ? null : nativeListObject(state2.Definition.DataReport).Schedules), enabled = refresh ?? previous?.Refresh ?? true;
    const frequency = frequencyType ?? (previous === null ? null : nativeListObject(previous.Frequency).Type) ?? 1;
    const schedule2 = b.DefinitionSupport.Primitives.SerializeToElement({
      refresh: enabled,
      times: refreshTimes === null || !enabled && refreshTimes.length === 0 ? previous?.Times ?? ["1:00AM"] : refreshTimes,
      frequency: { type: frequency, value: weekdays ?? ((previous === null ? null : nativeListObject(previous.Frequency).Type) === frequency ? nativeListObject(previous).Frequency.Value : []) },
      notify: { admin: notifyAdmin ?? (previous === null ? null : nativeListObject(previous.Notify).Admin) ?? true, others: notifyOthers ?? (previous === null ? null : nativeListObject(previous.Notify).Others) ?? [] }
    }, metadataScheduleType, "default");
    const created = b.SetDefinition.TryCreateSchedule(schedule2, context.RunContext, timeZone ?? previous?.TimeZone ?? null);
    if (!created.Success)
      return NativeToolExecutionResult.Reject("datareport_schedule_invalid", created.Error);
    const schedules = created.Schedules, times = created.ScheduleTimes, metadata2 = new NativeDataReportDraftMetadata(trimBuilderWhitespace(name), trimBuilderWhitespace(description2), schedules, times);
    let approvedViews;
    try {
      approvedViews = await loadCompleteNativeReportViewPlans(b.ViewPlans, cancellationToken);
    } catch (error2) {
      if (!b.ExceptionIs(error2, "ArgumentException"))
        throw error2;
      return NativeToolExecutionResult.Reject("report_view_plan_invalid", b.ExceptionMessage(error2));
    }
    await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => this.WithState(current, () => ({
      Metadata: metadata2,
      ApprovedViews: approvedViews,
      ApprovedViewApplicationCategory: completeNativeReportViewApplicationCategory(approvedViews, () => b.ViewPlans.GetRequiredApplicationScope())
    })), cancellationToken);
    return NativeToolExecutionResult.Ok({ configured: true, name: metadata2.Name, schedules, scheduleTimes: times });
  }
  async PrepareGraphAsync(resource, sourceFilterNodeIds = null, cancellationToken) {
    const b = this.Bindings;
    try {
      b.DraftSupport.EnsureCanAuthor(b.Factory.AgentContext);
      const draft = await b.DraftSupport.PrepareAsync(b.Factory, resource, sourceFilterNodeIds ?? [], cancellationToken);
      return NativeToolExecutionResult.Ok(b.DraftSupport.Bindings.Core.Describe(draft));
    } catch (error2) {
      if (!["ArgumentException", "InvalidOperationException", "JsonException", "JsonSchemaException", "KeyNotFoundException"].some((family) => b.ExceptionIs(error2, family)))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_draft_invalid", b.ExceptionMessage(error2));
    }
  }
  async FinalizeAsync(cancellationToken) {
    const b = this.Bindings, context = b.Factory, agent2 = context.AgentContext.GetRequired(b.ContextType), state2 = agent2.DataReportState, draft = state2.Draft;
    if (draft === null || state2.DesignerBaseline === null && state2.Metadata === null)
      return NativeToolExecutionResult.Reject("datareport_draft_missing", "Set report metadata and prepare its graph before finalizing.");
    try {
      b.DraftSupport.Bindings.Core.ValidateIntegrity(draft);
    } catch (error2) {
      if (!b.ExceptionIs(error2, "AIExecutionStateException"))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_draft_integrity_invalid", b.ExceptionMessage(error2));
    }
    const requiresBuild = state2.FinalizedDraftId !== draft.DraftId;
    if (requiresBuild && draft.BaselineResourceHash !== null) {
      const baselineResource = getNativeDataReportBaselineResource(state2, agent2.Bindings.DesignerBaseline);
      if (baselineResource !== null && draft.BaselineResourceHash !== b.DraftSupport.Bindings.Core.HashResource(baselineResource))
        return NativeToolExecutionResult.Reject("datareport_baseline_changed", "The loaded Data Report baseline changed after update preparation; reload before applying mutations.");
    }
    if (anyNativeListSequence(draft.Operations, (operation4) => nativeListObject(operation4).AppliedContentHash === null))
      return NativeToolExecutionResult.Reject("datareport_draft_incomplete", "Complete every pending filter/formula operation before finalizing.", b.DraftSupport.Bindings.Core.Describe(draft));
    if (state2.ViewDraft !== null && !state2.ViewDraft.Completed)
      return NativeToolExecutionResult.Reject("datareport_views_incomplete", "Every registered custom view must be applied before finalizing.");
    if (state2.ApprovedViews !== null && state2.ApprovedViews.length > 0 && state2.ViewDraft === null)
      return NativeToolExecutionResult.Reject("datareport_views_required", "The approved views include explicit settings. Call datareport_build_views even for a standard/default view.", { views: state2.ApprovedViews });
    if (state2.DesignerBaseline !== null)
      return await this.FinalizeDesignerAsync(state2, draft, requiresBuild, cancellationToken);
    if (requiresBuild) {
      const built = await b.SetDefinition.BuildAsync(state2.Metadata, draft.Resource, cancellationToken);
      if (built.Status !== NativeToolExecutionStatus.Completed)
        return built;
    }
    const definition = context.AgentContext.GetRequired(b.ContextType).DataReportState.Definition;
    try {
      validateCompleteNativeReportViewResults(state2.ApprovedViews, nativeListObject(definition).Views, definition.Fields, b.ViewResults, state2.ApprovedViewApplicationCategory);
    } catch (error2) {
      if (!b.ExceptionIs(error2, "ArgumentException"))
        throw error2;
      return NativeToolExecutionResult.Reject("report_view_configuration_mismatch", b.ExceptionMessage(error2));
    }
    return NativeToolExecutionResult.CompleteAgent("The Data Report definition has been built and validated.", { configured: true, reportId: nativeListObject(definition.DataReport).Id, outputFieldCount: nativeListObject(nativeListObject(singleNativeListSequence(draft.Nodes, (node) => nativeListObject(node).Stencil === "output")).Fields).length, viewCount: nativeListObject(definition.Views).length });
  }
  async FinalizeDesignerAsync(state2, draft, requiresBuild, cancellationToken) {
    const b = this.Bindings, context = b.Factory, agent2 = context.AgentContext.GetRequired(b.ContextType);
    const reportId = agent2.Requirements.ReportId ?? (state2.Definition === null ? null : nativeListObject(state2.Definition.DataReport).Id) ?? invalid56("The Data Report designer identity is missing.");
    const baselineResource = getNativeDataReportBaselineResource(state2, agent2.Bindings.DesignerBaseline) ?? invalid56("The Data Report designer baseline is missing.");
    const isResource = b.DesignerBaseline.IsResource(nativeListObject(state2.DesignerBaseline));
    if (requiresBuild) {
      const prepared2 = state2.DesignerPreparedResource;
      if (prepared2 === null || state2.DesignerOutputFields === null)
        return NativeToolExecutionResult.Reject("datareport_designer_baseline_missing", "Prepare the current designer graph before finalizing.");
      try {
        const nativeGraph = new NativeJsonDocument(baselineResource);
        try {
          const resource = b.DesignerMerge.Apply(nativeGraph.rootElement, prepared2, draft.Resource), fields = b.DraftSupport.Bindings.Core.SourceConditionFields(draft);
          const validated = await b.Graph.PrepareGraphAsync(resource, context.ResourceCatalog, cancellationToken, fields), output = b.DesignerBaseline.OutputFields(validated.Graph);
          if (!isResource && !b.DesignerBaseline.SameOutput(state2.DesignerOutputFields, output))
            return NativeToolExecutionResult.Reject("datareport_designer_output_change_unsupported", "This designer cannot change backing fields. Keep the existing output fields unchanged.");
          let result = resource;
          if (!isResource) {
            const candidate3 = nativeListObject(NativeJsonDomNode.parse(nativeListObject(state2.DesignerBaseline).getRawText(), void 0, {}, b.DefinitionSupport.Primitives.HashContext)).asObject();
            nativeListObject(candidate3.get("datareport")).set("Resource", NativeJsonDomValue.create(resource.getRawText(), nativeJsonDomTypes.string));
            result = b.DefinitionSupport.Primitives.SerializeToElement(candidate3, { kind: "object", name: "System.Text.Json.Nodes.JsonObject", members: [] }, "default");
          }
          b.DesignerBaseline.ValidatePreservedMetadata(nativeListObject(state2.DesignerBaseline), result, reportId);
          const validation2 = b.DefinitionSupport.Schemas.Evaluate(b.DefinitionSupport.Schemas.FromText(context.ResourceSnapshot.ResultSchemaJson), result, null);
          if (!b.DefinitionSupport.Schemas.IsValid(validation2))
            return NativeToolExecutionResult.Reject("datareport_definition_invalid", "The native Data Report draft does not match the designer result Schema.");
          await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => this.WithState(current, () => {
            const definition = state2.Definition;
            return { Definition: definition !== null ? b.DraftSupport.Bindings.Core.Primitives.WithRecord(definition, () => ({ DataReport: b.DraftSupport.Bindings.Core.Primitives.WithRecord(definition.DataReport, () => ({ Resource: resource.getRawText() })) })) : null, DesignerResult: result, FinalizedDraftId: draft.DraftId };
          }), cancellationToken);
        } finally {
          nativeGraph.dispose();
        }
      } catch (error2) {
        if (!["ArgumentException", "InvalidOperationException", "JsonException", "JsonSchemaException", "AIBuilderValidationException"].some((family) => b.ExceptionIs(error2, family)))
          throw error2;
        return NativeToolExecutionResult.Reject("datareport_designer_validation_failed", b.ExceptionMessage(error2));
      }
    }
    return NativeToolExecutionResult.CompleteAgent("The Data Report graph has been validated.", { configured: true, reportId, outputFieldCount: nativeListObject(nativeListObject(singleNativeListSequence(draft.Nodes, (node) => nativeListObject(node).Stencil === "output")).Fields).length });
  }
};
var nativeDataReportSetMetadataParameters = [
  { Name: "name", ClrType: "System.String", Description: null, Optional: false },
  { Name: "description", ClrType: "System.String", Description: null, Optional: false },
  { Name: "refreshTimes", ClrType: "System.String[]", Description: "Local h:mmAM/PM times. Omit to preserve existing times or default to 1:00AM. When refresh=false, [] also preserves/defaults; never clear stored times to disable refresh.", Optional: true, DefaultValue: null },
  { Name: "frequencyType", ClrType: "System.Nullable`1[System.Int32]", Description: "1=daily; 2=weekly. Omit to preserve existing frequency or default to daily.", Optional: true, DefaultValue: null },
  { Name: "weekdays", ClrType: "System.String[]", Description: "Daily: []; weekly: selected strings 0=Sunday through 6=Saturday. Omit to retain weekdays for the same frequency.", Optional: true, DefaultValue: null },
  { Name: "notifyAdmin", ClrType: "System.Nullable`1[System.Boolean]", Description: "Whether to notify administrators when ETL fails. Omit to retain existing choice or default to true; independent of refresh.", Optional: true, DefaultValue: null },
  { Name: "notifyOthers", ClrType: "System.String[]", Description: "Resolved additional recipient user IDs only; [] disables other recipients. Omit to retain existing recipients or default to none.", Optional: true, DefaultValue: null },
  { Name: "refresh", ClrType: "System.Nullable`1[System.Boolean]", Description: "Whether automatic refresh is enabled. false disables it without clearing times/frequency/notifications. Omit to retain the existing switch or default to true.", Optional: true, DefaultValue: null },
  { Name: "timeZone", ClrType: "System.String", Description: "Explicit refresh timezone: Windows ID (for example Aleutian Standard Time) or IANA ID (Asia/Shanghai). Omit to retain the current/loaded timezone; on creation defaults to the merchant timezone. Local refresh times are interpreted in this timezone.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeDataReportPrepareGraphParameters = [
  { Name: "resource", ClrType: "System.Text.Json.JsonElement", Description: "Complete Resource object with childshapes and lineType=rounded. Omit component positions, SequenceFlow vertices, Data Source field source/type, and Append field type. Data Source types are derived from authoritative List fieldNames. Inherited map fields need only upstream id and optional name (display alias); the Tool derives their physical fieldName, type and lineage, and derives every Append output type from src. New formulas/conditions/filters are [].", Optional: false },
  { Name: "sourceFilterNodeIds", ClrType: "System.String[]", Description: "Data Source node IDs whose conditions need delegation, including replacements during update. All new Data Filter nodes and empty calculated fields are automatically pending.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeDataReportFinalizeParameters = [{ Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }];
var NativeDataReportSetMetadataTool = class _NativeDataReportSetMetadataTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_set_metadata";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportSetMetadataTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Data Report Settings";
  }
  get Description() {
    return "Validate and store approved report settings separately from the graph. refresh=false disables automatic refresh without clearing schedule settings. Omitted settings retain loaded/current values; creation defaults to daily 1:00AM in the merchant timezone and administrator-only notifications. Optional timeZone overrides the refresh timezone only. The Tool builds Schedules and UTC times. Never pass a nested payload.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["name"]);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportDraftToolsHandlers(this.Operations.GetExecutionBindings(context)), "SetMetadataAsync", nativeDataReportSetMetadataParameters);
  }
};
var NativeDataReportPrepareGraphTool = class _NativeDataReportPrepareGraphTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_prepare_graph";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportPrepareGraphTool.ToolName;
  }
  get EventDisplayName() {
    return "Prepare Data Report Graph";
  }
  get Description() {
    return "Register the complete logical graph once, derive Data Source field types from authoritative List metadata, inherited Field Settings attributes and Append output types from upstream field IDs, allocate numeric IDs and freeze identities. For inherited selections supply id and optional display name only; omit Append field type because the Tool derives it from src. Leave new filter conditions/filters and calculated expressions empty. Delegate using only returned nodeId/fieldId. Source filtering must be declared in sourceFilterNodeIds.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportDraftToolsHandlers(this.Operations.GetExecutionBindings(context)), "PrepareGraphAsync", nativeDataReportPrepareGraphParameters);
  }
};
var NativeDataReportFinalizeTool = class _NativeDataReportFinalizeTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_finalize";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportFinalizeTool.ToolName;
  }
  get EventDisplayName() {
    return "Build Data Report";
  }
  get Description() {
    return "Finalize the stored graph and report settings after all pending operations have been applied. No arguments and no Resource resubmission. Builds the validated four-part definition and completes this Agent; the parent owns persistence.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  get StrictFunctionCalling() {
    return true;
  }
  get InputSchemaJson() {
    return '{"type":"object","properties":{},"additionalProperties":false}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportDraftToolsHandlers(this.Operations.GetExecutionBindings(context)), "FinalizeAsync", nativeDataReportFinalizeParameters);
  }
};

// dist/runtime/native-data-report-mutation-tools.js
var NativeDataReportMutationResult = class {
  Draft;
  Aliases;
  constructor(Draft, Aliases) {
    this.Draft = Draft;
    this.Aliases = Aliases;
  }
};
var NativeDataReportSourceFieldSelection = class {
  Alias;
  Metadata;
  constructor(Alias, Metadata) {
    this.Alias = Alias;
    this.Metadata = Metadata;
  }
};
function argument18(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalid57(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
function addSet(values, value) {
  if (values.has(value))
    return false;
  values.add(value);
  return true;
}
var NativeDataReportMutationHandlers = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Baseline(agent2) {
    return getNativeDataReportBaselineResource(agent2.DataReportState, agent2.Bindings.DesignerBaseline);
  }
  WithState(current, initializer) {
    const operations2 = current.Bindings.State;
    return bindNativeDataReportStateInterface(operations2.WithRecord(current.State, initializer), operations2, current.Bindings.DesignerBaseline);
  }
  async PrepareUpdateAsync(cancellationToken) {
    const b = this.Bindings, context = b.Factory;
    try {
      b.DraftSupport.EnsureCanAuthor(context.AgentContext);
      const agent2 = context.AgentContext.GetRequired(b.ContextType);
      if (!agent2.DataReportState.IsEditingExisting || this.Baseline(agent2) === null)
        argument18("Load the existing Data Report before preparing an update.");
      const draft = await b.DraftSupport.PrepareAsync(context, this.Parse(this.Baseline(agent2)), [], cancellationToken);
      if (agent2.Requirements.IsDesignerDraft && agent2.DataReportState.DesignerBaseline !== null && agent2.DataReportState.DesignerPreparedResource === null)
        await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => this.WithState(current, () => ({
          DesignerPreparedResource: draft.Resource.clone(),
          DesignerOutputFields: nativeListObject(singleNativeListSequence(draft.Nodes, (node) => nativeListObject(node).Stencil === "output")).Fields
        })), cancellationToken);
      return NativeToolExecutionResult.Ok(b.DraftSupport.Bindings.Core.Describe(draft));
    } catch (error2) {
      if (!["ArgumentException", "InvalidOperationException", "JsonException", "JsonSchemaException", "KeyNotFoundException"].some((family) => b.ExceptionIs(error2, family)))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_update_baseline_invalid", b.ExceptionMessage(error2));
    }
  }
  Parse(value) {
    const document = new NativeJsonDocument(value);
    try {
      return document.rootElement.clone();
    } finally {
      document.dispose();
    }
  }
  async ExecuteAsync(operations2, cancellationToken) {
    const b = this.Bindings, context = b.Factory, core = b.DraftSupport.Bindings.Core;
    try {
      b.DraftSupport.EnsureCanAuthor(context.AgentContext);
      const agent2 = context.AgentContext.GetRequired(b.ContextType);
      if (!agent2.DataReportState.IsEditingExisting || this.Baseline(agent2) === null)
        argument18("Graph mutation is available only for a loaded Data Report update.");
      const draft = b.DraftSupport.RequiredDraft(context.AgentContext);
      core.ValidateIntegrity(draft);
      if (draft.BaselineResourceHash === null || draft.BaselineResourceHash !== core.HashResource(this.Baseline(agent2)))
        invalid57("The loaded Data Report baseline changed after update preparation.");
      if (nativeListObject(draft.Operations).length > 0)
        argument18("Apply every graph mutation in one batch before registering or delegating filter and formula changes.");
      if (operations2.valueKind !== "Array" || operations2.getArrayLength() === 0)
        argument18("operations must be a non-empty array.");
      const result = await this.ApplyAsync(draft, operations2, cancellationToken);
      await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => this.WithState(current, () => ({ Draft: result.Draft })), cancellationToken);
      return NativeToolExecutionResult.Ok({ mutated: true, aliases: result.Aliases, draft: core.Describe(result.Draft) });
    } catch (error2) {
      if (!["ArgumentException", "InvalidOperationException", "JsonException", "JsonSchemaException", "KeyNotFoundException", "AIExecutionStateException"].some((family) => b.ExceptionIs(error2, family)))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_graph_mutation_invalid", b.ExceptionMessage(error2));
    }
  }
  async ApplyAsync(draft, operations2, cancellationToken) {
    const b = this.Bindings, context = b.Factory, core = b.DraftSupport.Bindings.Core, p = core.Primitives, m = b.Primitives, d = m.Dictionary;
    const root = nativeListObject(NativeJsonDomNode.parse(draft.Resource.getRawText(), void 0, {}, p.HashContext)).asObject(), shapes = nativeListObject(root.get("childshapes")).asArray();
    const aliases = d.NewOrdinal(), mutations = m.CopyList(draft.Mutations);
    const reservedIds = new Set(m.SelectMany(draft.Nodes, (node) => m.Append(mapNativeListSequence(nativeListObject(node).Fields, (field) => nativeListObject(field).Id), node.NodeId)));
    let sourceFields = d.ToOrdinal(filterSequence(draft.Nodes, (node) => nativeListObject(node).Stencil === "input"), (node) => nativeListObject(node).NodeId, (node) => nativeListObject(node).SourceFields), generated = 0;
    for (const operation4 of operations2.enumerateArray()) {
      const kind2 = this.RequiredString(operation4, "kind");
      switch (kind2) {
        case "updateNode": {
          const nodeId = this.Resolve(this.RequiredString(operation4, "nodeId"), aliases), node = this.RequiredComponent(shapes, nodeId);
          const changes = this.ResolveAliases(this.RequiredObject(operation4, "properties"), aliases).asObject();
          this.ValidatePropertyMutation(draft, node, changes);
          const properties3 = nativeListObject(node.get("properties")).asObject();
          for (const [name, value] of changes)
            properties3.set(name, value?.deepClone() ?? null);
          mutations.push(new NativeDataReportDraftMutation(kind2, nodeId, [...mapNativeListSequence(changes, (item) => item[0])]));
          break;
        }
        case "renameField": {
          this.EnsureOnlyProperties(operation4, "renameField", ["kind", "nodeId", "fieldId", "name"]);
          const nodeId = this.Resolve(this.RequiredString(operation4, "nodeId"), aliases), node = this.RequiredComponent(shapes, nodeId);
          if (this.Stencil(node) !== "map")
            argument18("renameField is available only for a Field Settings component.");
          const fieldId = this.RequiredString(operation4, "fieldId"), name = this.RequiredString(operation4, "name"), fields = node.get("properties")?.get("fields");
          const matches6 = fields === null || fields === void 0 ? [] : [...filterSequence(this.OfObjects(fields.asArray()), (field) => this.Id(field) === fieldId)];
          if (matches6.length !== 1)
            argument18(`Unknown Field Settings field '${fieldId}' in component '${nodeId ?? ""}'.`);
          matches6[0].set("name", this.String(name));
          mutations.push(new NativeDataReportDraftMutation(kind2, nodeId, [`fields[${fieldId}].name`]));
          break;
        }
        case "removeField": {
          this.EnsureOnlyProperties(operation4, "removeField", ["kind", "nodeId", "fieldId"]);
          const nodeId = this.Resolve(this.RequiredString(operation4, "nodeId"), aliases), node = this.RequiredComponent(shapes, nodeId), value = node.get("properties")?.get("fields");
          const fields = value instanceof NativeJsonDomArray ? value : argument18("removeField is available only for a component with an explicit fields collection.");
          const fieldId = this.RequiredString(operation4, "fieldId"), matches6 = [...filterSequence(this.OfObjects(fields), (field) => this.Id(field) === fieldId)];
          if (matches6.length !== 1)
            argument18(`Unknown field '${fieldId}' in component '${nodeId ?? ""}'.`);
          if (fields.count === 1)
            argument18(`Component '${nodeId ?? ""}' must retain at least one field.`);
          fields.remove(matches6[0]);
          mutations.push(new NativeDataReportDraftMutation(kind2, nodeId, [`fields[${fieldId}]`]));
          break;
        }
        case "addDataSource": {
          this.EnsureOnlyProperties(operation4, "addDataSource", ["kind", "alias", "listId", "fields", "name", "description"]);
          const alias = this.RequiredAvailableAlias(operation4, reservedIds, aliases);
          if (!this.IsLogicalAlias(alias, "s_"))
            argument18("addDataSource node alias must begin with 's_'.");
          d.Add(aliases, alias, alias);
          const listId = this.RequiredString(operation4, "listId"), list = await this.ResolveListAsync(listId, cancellationToken);
          const selections = this.RequiredSourceFields(operation4, list, reservedIds, aliases);
          const fields = new NativeJsonDomArray([...mapNativeListSequence(selections, (selection) => {
            const field = this.Object();
            field.set("id", this.String(selection.Alias));
            field.set("fieldName", this.String(nativeListObject(selection.Metadata).FieldName));
            field.set("name", this.String(nativeListObject(selection.Metadata).DisplayName));
            field.set("type", this.String(nativeListObject(selection.Metadata).Type));
            return field;
          })], void 0, p.HashContext);
          const node = this.Object();
          node.set("id", this.String(alias));
          const stencil = this.Object();
          stencil.set("id", this.String("input"));
          node.set("stencil", stencil);
          const properties3 = this.Object();
          properties3.set("name", this.String(this.OptionalString(operation4, "name") ?? list.Title));
          properties3.set("desc", this.String(this.OptionalString(operation4, "description") ?? ""));
          properties3.set("appId", NativeJsonDomValue.create(list.AppId, nativeJsonDomTypes.int32));
          properties3.set("listSetId", this.String(list.ListSetId));
          properties3.set("listId", this.String(list.ListId));
          properties3.set("fields", fields);
          properties3.set("conditions", this.Array());
          node.set("properties", properties3);
          node.set("incoming", this.Array());
          node.set("outgoing", this.Array());
          shapes.add(node);
          for (const selection of selections)
            d.Add(aliases, selection.Alias, selection.Alias);
          d.Add(sourceFields, alias, list.Fields);
          mutations.push(new NativeDataReportDraftMutation(kind2, alias, ["name", "desc", "appId", "listSetId", "listId", "fields"]));
          break;
        }
        case "addNode": {
          const alias = this.RequiredAvailableAlias(operation4, reservedIds, aliases), stencil = this.RequiredString(operation4, "stencil");
          generated = m.IncrementInt32(generated);
          const provisionalId = `s_mutation_${p.FormatInt32CurrentCulture(generated)}`;
          const properties3 = this.ResolveAliases(this.RequiredObject(operation4, "properties"), aliases).asObject();
          this.ValidateNewNode(stencil, properties3);
          const node = this.Object();
          node.set("id", this.String(provisionalId));
          const stencilNode = this.Object();
          stencilNode.set("id", this.String(stencil));
          node.set("stencil", stencilNode);
          node.set("properties", properties3);
          node.set("incoming", this.Array());
          node.set("outgoing", this.Array());
          shapes.add(node);
          d.Add(aliases, alias, provisionalId);
          mutations.push(new NativeDataReportDraftMutation(kind2, alias, [...mapNativeListSequence(properties3, (item) => item[0])]));
          break;
        }
        case "removeNode": {
          const nodeId = this.Resolve(this.RequiredString(operation4, "nodeId"), aliases), node = this.RequiredComponent(shapes, nodeId);
          if (this.Stencil(node) === "output")
            argument18("The Data Output component cannot be removed; update or replace its upstream topology instead.");
          for (const flow of [...filterSequence(filterSequence(this.OfObjects(shapes), (flow2) => this.IsFlow(flow2)), (flow2) => this.Id(nativeListObject(flow2.get("source")).asObject()) === nodeId || this.Id(nativeListObject(flow2.get("target")).asObject()) === nodeId)])
            shapes.remove(flow);
          shapes.remove(node);
          mutations.push(new NativeDataReportDraftMutation(kind2, nodeId, []));
          break;
        }
        case "connect": {
          const sourceId2 = this.Resolve(this.RequiredString(operation4, "sourceNodeId"), aliases), targetId2 = this.Resolve(this.RequiredString(operation4, "targetNodeId"), aliases);
          this.RequiredComponent(shapes, sourceId2);
          this.RequiredComponent(shapes, targetId2);
          if (anyNativeListSequence(filterSequence(this.OfObjects(shapes), (flow) => this.IsFlow(flow)), (flow) => this.Id(nativeListObject(flow.get("source")).asObject()) === sourceId2 && this.Id(nativeListObject(flow.get("target")).asObject()) === targetId2))
            argument18(`A connection from '${sourceId2 ?? ""}' to '${targetId2 ?? ""}' already exists.`);
          generated = m.IncrementInt32(generated);
          const provisionalId = `s_mutation_${p.FormatInt32CurrentCulture(generated)}`, node = this.Object();
          node.set("id", this.String(provisionalId));
          const stencil = this.Object();
          stencil.set("id", this.String("SequenceFlow"));
          node.set("stencil", stencil);
          const properties3 = this.Object();
          properties3.set("name", this.String(this.OptionalString(operation4, "name") ?? "next"));
          properties3.set("desc", this.String(this.OptionalString(operation4, "description") ?? ""));
          properties3.set("linetype", this.String("rounded"));
          node.set("properties", properties3);
          const sourceNode = this.Object();
          sourceNode.set("id", this.String(sourceId2));
          node.set("source", sourceNode);
          const targetNode = this.Object();
          targetNode.set("id", this.String(targetId2));
          node.set("target", targetNode);
          shapes.add(node);
          mutations.push(new NativeDataReportDraftMutation(kind2, `${sourceId2 ?? ""}->${targetId2 ?? ""}`, []));
          break;
        }
        case "disconnect": {
          const connectionId = this.Resolve(this.RequiredString(operation4, "connectionId"), aliases), found = this.Find(shapes, connectionId), flow = found !== null && this.IsFlow(found) ? found : argument18(`Unknown Sequence Flow '${connectionId ?? ""}'.`);
          shapes.remove(flow);
          mutations.push(new NativeDataReportDraftMutation(kind2, connectionId, []));
          break;
        }
        default:
          argument18(`Unsupported Data Report mutation '${kind2}'.`);
      }
    }
    this.RebuildReferences(shapes);
    const logical = p.SerializeDefaultToElement(root, { kind: "object", name: "System.Text.Json.Nodes.JsonObject", members: [] });
    const previous = draft.Resource.getRawText(), generator = context.IdGenerator, nextStringId = generator.NextStringId;
    const identity2 = b.Identity.Normalize(logical, previous, () => nextStringId.call(generator), true);
    for (const alias of [...aliases.keys()])
      d.Set(aliases, alias, p.GetValueOrDefaultWithDefault(identity2.Replacements, d.Get(aliases, alias), d.Get(aliases, alias)));
    sourceFields = d.ToOrdinal(sourceFields, (pair) => p.GetValueOrDefaultWithDefault(identity2.Replacements, pair[0], pair[0]), (pair) => pair[1]);
    const layout = b.Layout.Apply(identity2.Resource, draft.Resource.getRawText());
    b.Graph.Core.ValidateSourceSuccessors(layout.Resource);
    const conditionFields = d.ToOrdinal(filterSequence(sourceFields, (pair) => anyNativeListSequence(layout.Resource.getProperty("childshapes").enumerateArray(), (shape) => this.Id(shape) === pair[0])), (pair) => pair[0], (pair) => [...mapNativeListSequence(pair[1], (field) => nativeListObject(field).FieldName)]);
    const prepared2 = await b.Graph.PrepareGraphAsync(layout.Resource, context.ResourceCatalog, cancellationToken, conditionFields);
    const preparedShapes = [...prepared2.Resource.getProperty("childshapes").enumerateArray()];
    const nodes = [...mapNativeListSequence(filterSequence(preparedShapes, (shape) => this.Stencil(shape) !== "SequenceFlow"), (shape) => {
      const id3 = this.Id(shape), inputs = [...mapNativeListSequence(filterSequence(preparedShapes, (flow) => this.Stencil(flow) === "SequenceFlow" && this.Id(flow.getProperty("target")) === id3), (flow) => this.Id(flow.getProperty("source")))];
      return new NativeDataReportDraftNode(id3, this.Stencil(shape), inputs, [...mapNativeListSequence(d.Get(nativeListObject(prepared2.Graph).NodeFields, id3), (field) => new NativeDataReportDraftField(nativeListObject(field).Id, field.Name, field.ControlType, field.Rules))], d.GetValueOrDefault(sourceFields, id3) ?? []);
    })];
    const pending = this.FindNewDelegations(draft.Resource, prepared2.Resource), resourceHash = core.HashResource(prepared2.Resource);
    const updated = p.InitializeRecord(new NativeDataReportGraphDraft(resourceHash, prepared2.Resource, nodes, pending), () => ({ ResourceHash: resourceHash, BaselineResourceHash: draft.BaselineResourceHash, Mutations: mutations }));
    return new NativeDataReportMutationResult(updated, aliases);
  }
  EnsureOnlyProperties(operation4, kind2, allowed2) {
    const allowedNames = new Set(allowed2), unsupported4 = [...mapNativeListSequence(filterSequence(operation4.enumerateObject(), (item) => !allowedNames.has(item.name)), (item) => item.name)];
    if (unsupported4.length > 0)
      argument18(`${kind2} accepts only ${allowed2.slice(1).join(", ")}; remove '${unsupported4.join("', '")}'.`);
  }
  FindNewDelegations(previous, current) {
    const d = this.Bindings.Primitives.Dictionary, oldNodes = d.ToOrdinal(filterSequence(previous.getProperty("childshapes").enumerateArray(), (shape) => this.Stencil(shape) !== "SequenceFlow"), (shape) => this.Id(shape), (shape) => shape), operations2 = [];
    for (const node of filterSequence(current.getProperty("childshapes").enumerateArray(), (shape) => this.Stencil(shape) !== "SequenceFlow")) {
      const id3 = this.Id(node), stencil = this.Stencil(node), properties3 = node.getProperty("properties");
      if (stencil === "filter" && properties3.getProperty("conditions").getArrayLength() === 0 && !d.ContainsKey(oldNodes, id3))
        operations2.push(new NativeDataReportDraftOperation(id3, "filter"));
      if (stencil !== "map")
        continue;
      const old = d.TryGet(oldNodes, id3), oldFields = old.Found ? new Set(mapNativeListSequence(old.Value.getProperty("properties").getProperty("fields").enumerateArray(), (field) => this.Id(field))) : /* @__PURE__ */ new Set();
      for (const field of filterSequence(properties3.getProperty("fields").enumerateArray(), (field2) => field2.getProperty("type").getString() === "calculated" && field2.getProperty("rules").getProperty("calculated").getArrayLength() === 0 && !oldFields.has(this.Id(field2))))
        operations2.push(new NativeDataReportDraftOperation(id3, "formula", this.Id(field)));
    }
    return operations2;
  }
  ValidatePropertyMutation(draft, node, changes) {
    const stencil = this.Stencil(node);
    if (changes.containsKey("conditions") || changes.containsKey("filters"))
      argument18("Change filters through datareport_plan_filter so existing condition identities can be preserved.");
    if (stencil === "input" && anyNativeListSequence(changes, (change) => change[0] === "appId" || change[0] === "listSetId" || change[0] === "listId"))
      argument18("Changing a Data Source identity requires an explicit source-replacement operation, which is not supported by in-place update.");
    if (stencil === "input") {
      const sourceFields = changes.get("fields");
      if (sourceFields instanceof NativeJsonDomArray)
        this.ValidateSourceFieldChanges(draft, this.Id(node), sourceFields);
    }
    if (stencil === "map") {
      const fields = changes.get("fields");
      if (fields instanceof NativeJsonDomArray)
        this.ValidateFormulaChanges(nativeListObject(nativeListObject(node.get("properties")).get("fields")).asArray(), fields);
    }
  }
  ValidateSourceFieldChanges(draft, nodeId, fields) {
    const b = this.Bindings, p = b.DraftSupport.Bindings.Core.Primitives, d = b.Primitives.Dictionary, sourceNode = nativeListObject(singleNativeListSequence(draft.Nodes, (node) => nativeListObject(node).NodeId === nodeId));
    if (fields.count === 0)
      argument18("A Data Source must retain at least one selected field.");
    const existing = d.ToOrdinal(this.OfObjects(nativeListObject(nativeListObject(nativeListObject(NativeJsonDomNode.parse(b.DraftSupport.Bindings.Core.FindNode(draft.Resource, nodeId).getRawText(), void 0, {}, p.HashContext)).get("properties")).get("fields")).asArray()), (field) => nativeListObject(field.get("fieldName")).getValue("System.String"), (field) => field);
    const ids = /* @__PURE__ */ new Set(), names = /* @__PURE__ */ new Set();
    let provisionalId = 0;
    for (const field of this.OfObjects(fields)) {
      const fieldNameValue = field.get("fieldName"), fieldNameResult = fieldNameValue instanceof NativeJsonDomValue ? fieldNameValue.tryGetValue("System.String") : null;
      if (fieldNameResult === null || !fieldNameResult.success || fieldNameResult.value === null || isBuilderWhitespace(fieldNameResult.value))
        argument18("Every Data Source selected field requires an authoritative fieldName.");
      const fieldName = fieldNameResult.value;
      if (!addSet(names, fieldName))
        argument18(`Data Source fieldName '${fieldName}' is selected more than once.`);
      const metadata2 = p.SingleOrDefault(sourceNode.SourceFields, (item) => nativeListObject(item).FieldName === fieldName) ?? argument18(`Data Source fieldName '${fieldName}' is not present in the loaded List metadata.`);
      const prior = d.TryGet(existing, fieldName);
      let id3;
      if (prior.Found)
        id3 = this.Id(prior.Value);
      else {
        provisionalId = b.Primitives.IncrementInt32(provisionalId);
        id3 = `f_mutation_source_${p.FormatInt32CurrentCulture(provisionalId)}`;
      }
      if (!addSet(ids, id3))
        argument18(`Data Source field ID '${id3 ?? ""}' is duplicated.`);
      field.set("id", this.String(id3));
      field.set("name", this.String(metadata2.DisplayName));
      field.set("type", this.String(metadata2.Type));
    }
    if (fields.count !== ids.size)
      argument18("Every Data Source selected field must be an object.");
  }
  ValidateFormulaChanges(existingFields, changedFields) {
    const d = this.Bindings.Primitives.Dictionary, existing = d.ToOrdinal(this.OfObjects(existingFields), (field) => this.Id(field), (field) => field);
    for (const field of filterSequence(this.OfObjects(changedFields), (field2) => field2.get("type")?.getValue("System.String") === "calculated")) {
      const formula = field.get("rules")?.get("calculated") ?? null, prior = d.TryGet(existing, this.Id(field));
      if (prior.Found && !NativeJsonDomNode.deepEquals(formula, prior.Value.get("rules")?.get("calculated") ?? null))
        argument18(`Change calculated field '${this.Id(field) ?? ""}' through datareport_build_formula.`);
      if (!d.ContainsKey(existing, this.Id(field)) && formula instanceof NativeJsonDomArray && formula.count > 0)
        argument18(`Leave new calculated field '${this.Id(field) ?? ""}' formula empty and delegate it after mutation.`);
    }
  }
  ResolveAliases(node, aliases, referenceContext = false) {
    const d = this.Bindings.Primitives.Dictionary, p = this.Bindings.DraftSupport.Bindings.Core.Primitives;
    if (node instanceof NativeJsonDomObject) {
      const resolved = this.Object();
      for (const [key2, value] of node) {
        const resolvedKey = referenceContext ? p.GetValueOrDefaultWithDefault(aliases, key2, key2) : key2;
        if (resolved.containsKey(resolvedKey))
          argument18(`Alias resolution produces duplicate property '${resolvedKey ?? ""}'.`);
        const childReferenceContext = referenceContext || key2 === "dataSort" || key2 === "relation" || key2 === "src" || key2 === "id";
        resolved.set(resolvedKey, value === null ? null : this.ResolveAliases(value, aliases, childReferenceContext));
      }
      return resolved;
    }
    if (node instanceof NativeJsonDomArray)
      return new NativeJsonDomArray([...mapNativeListSequence(node, (value) => value === null ? null : this.ResolveAliases(value, aliases, referenceContext))], void 0, p.HashContext);
    if (referenceContext && node instanceof NativeJsonDomValue) {
      const text26 = node.tryGetValue("System.String");
      if (text26.success && text26.value !== null) {
        const replacement = d.TryGet(aliases, text26.value);
        if (replacement.Found)
          return nativeListObject(this.String(replacement.Value));
      }
    }
    return node.deepClone();
  }
  RequiredAvailableAlias(operation4, reservedIds, aliases) {
    const alias = this.RequiredString(operation4, "alias");
    if (this.Bindings.Primitives.Dictionary.ContainsKey(aliases, alias) || reservedIds.has(alias))
      argument18(`Data Report mutation alias '${alias}' is duplicated.`);
    return alias;
  }
  IsLogicalAlias(alias, prefix2) {
    if (!alias.startsWith(prefix2) || alias.length <= prefix2.length)
      return false;
    for (let index = prefix2.length; index < alias.length; index++) {
      const character = alias.charCodeAt(index);
      if (!(character >= 65 && character <= 90 || character >= 97 && character <= 122 || character >= 48 && character <= 57 || character === 95))
        return false;
    }
    return true;
  }
  async ResolveListAsync(listId, cancellationToken) {
    const b = this.Bindings, context = b.Factory, agent2 = context.AgentContext.GetRequired(b.ContextType), p = b.DraftSupport.Bindings.Core.Primitives;
    let list = p.SingleOrDefaultValue(p.DistinctByDefault(filterSequence(mapNativeListSequence(agent2.Requirements.SourceLists, (item) => nativeListObject(item).GetData(nativeDataListMetadataJsonTypes.DataListMetadata, b.DraftSupport.Bindings.ExternalSerialization)), (item) => item?.ListId === listId), (item) => nativeListObject(item).ListId));
    if (list === null)
      list = await (context.HostServices.DataLists ?? argument18("The host must provide Data List metadata to add a Data Source.")).GetDataListMetadataAsync(listId, cancellationToken);
    if (list === null)
      argument18(`Source List '${listId}' was not found.`);
    if (list.ListId !== listId)
      argument18(`Source List '${listId}' returned mismatched authoritative identity '${list.ListId ?? ""}'.`);
    return list;
  }
  RequiredSourceFields(operation4, list, reservedIds, aliases) {
    const fields = operation4.tryGetProperty("fields");
    if (fields === void 0 || fields.valueKind !== "Array" || fields.getArrayLength() === 0)
      argument18("addDataSource requires a non-empty 'fields' array.");
    const fieldNames = /* @__PURE__ */ new Set(), selections = [];
    for (const field of fields.enumerateArray()) {
      if (field.valueKind !== "Object" || anyNativeListSequence(field.enumerateObject(), (item) => item.name !== "fieldName" && item.name !== "alias"))
        argument18("Each addDataSource field accepts only fieldName and alias.");
      const fieldName = this.RequiredString(field, "fieldName");
      if (!addSet(fieldNames, fieldName))
        argument18(`Data Source fieldName '${fieldName}' is selected more than once.`);
      const alias = this.RequiredAvailableAlias(field, reservedIds, aliases);
      if (!this.IsLogicalAlias(alias, "f_"))
        argument18("addDataSource field alias must begin with 'f_'.");
      if (anyNativeListSequence(selections, (selection) => selection.Alias === alias))
        argument18(`Data Report mutation alias '${alias}' is duplicated.`);
      const metadata2 = this.Bindings.DraftSupport.Bindings.Core.Primitives.SingleOrDefault(list.Fields, (candidate3) => nativeListObject(candidate3).FieldName === fieldName) ?? argument18(`Data Source fieldName '${fieldName}' is not present in authoritative List '${list.ListId ?? ""}' metadata.`);
      selections.push(new NativeDataReportSourceFieldSelection(alias, metadata2));
    }
    return selections;
  }
  ValidateNewNode(stencil, properties3) {
    if (stencil === "filter") {
      const conditions = properties3.get("conditions");
      if (!(conditions instanceof NativeJsonDomArray && conditions.count === 0))
        argument18("A new Data Filter must use empty conditions and filters before delegation.");
      const filters = properties3.get("filters");
      if (!(filters instanceof NativeJsonDomArray && filters.count === 0))
        argument18("A new Data Filter must use empty conditions and filters before delegation.");
    }
    if (stencil === "map") {
      const fields = properties3.get("fields");
      if (fields instanceof NativeJsonDomArray)
        for (const field of filterSequence(this.OfObjects(fields), (field2) => field2.get("type")?.getValue("System.String") === "calculated")) {
          const formula = field.get("rules")?.get("calculated");
          if (!(formula instanceof NativeJsonDomArray && formula.count === 0))
            argument18("A new calculated field must use an empty formula before delegation.");
        }
    }
  }
  RebuildReferences(shapes) {
    const components2 = [...filterSequence(this.OfObjects(shapes), (shape) => !this.IsFlow(shape))];
    for (const component of components2) {
      component.set("incoming", this.Array());
      component.set("outgoing", this.Array());
    }
    const d = this.Bindings.Primitives.Dictionary, byId = d.ToOrdinal(components2, (component) => this.Id(component), (component) => component);
    for (const flow of filterSequence(this.OfObjects(shapes), (shape) => this.IsFlow(shape))) {
      const flowId = this.Id(flow), sourceId2 = this.Id(nativeListObject(flow.get("source")).asObject()), targetId2 = this.Id(nativeListObject(flow.get("target")).asObject()), sourceNode = d.TryGet(byId, sourceId2), target2 = sourceNode.Found ? d.TryGet(byId, targetId2) : null;
      if (!sourceNode.Found || !target2?.Found)
        argument18(`Sequence Flow '${flowId ?? ""}' references a removed component.`);
      const outgoing = nativeListObject(sourceNode.Value.get("outgoing")).asArray(), outgoingReference = this.Object();
      outgoingReference.set("id", this.String(flowId));
      outgoing.add(outgoingReference);
      const incoming = nativeListObject(target2.Value.get("incoming")).asArray(), incomingReference = this.Object();
      incomingReference.set("id", this.String(flowId));
      incoming.add(incomingReference);
    }
  }
  RequiredComponent(shapes, id3) {
    const node = this.Find(shapes, id3);
    return node !== null && !this.IsFlow(node) ? node : argument18(`Unknown Data Report component '${id3 ?? ""}'.`);
  }
  Find(shapes, id3) {
    return this.Bindings.DraftSupport.Bindings.Core.Primitives.SingleOrDefault(this.OfObjects(shapes), (shape) => this.Id(shape) === id3);
  }
  Resolve(value, aliases) {
    return this.Bindings.DraftSupport.Bindings.Core.Primitives.GetValueOrDefaultWithDefault(aliases, value, value);
  }
  RequiredObject(value, property) {
    const item = value.tryGetProperty(property);
    return item !== void 0 && item.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(item.getRawText(), void 0, {}, this.Bindings.DraftSupport.Bindings.Core.Primitives.HashContext)).asObject() : argument18(`Mutation '${this.RequiredString(value, "kind")}' requires object '${property}'.`);
  }
  RequiredString(value, property) {
    const item = value.tryGetProperty(property);
    return item !== void 0 && item.valueKind === "String" && !isBuilderWhitespace(item.getString()) ? trimBuilderWhitespace(item.getString()) : argument18(`Mutation requires non-empty '${property}'.`);
  }
  OptionalString(value, property) {
    const item = value.tryGetProperty(property);
    return item !== void 0 && item.valueKind === "String" ? item.getString() : null;
  }
  Id(value) {
    return value instanceof NativeJsonElement ? value.getProperty("id").getString() : nativeListObject(value.get("id")).getValue("System.String");
  }
  Stencil(value) {
    return value instanceof NativeJsonElement ? this.Id(value.getProperty("stencil")) : this.Id(nativeListObject(value.get("stencil")).asObject());
  }
  IsFlow(value) {
    return this.Stencil(value) === "SequenceFlow";
  }
  OfObjects(values) {
    const items2 = nativeListEnumerable(values);
    return (function* () {
      for (const item of items2)
        if (item instanceof NativeJsonDomObject)
          yield item;
    })();
  }
  Object() {
    return new NativeJsonDomObject([], void 0, this.Bindings.DraftSupport.Bindings.Core.Primitives.HashContext);
  }
  Array() {
    return new NativeJsonDomArray([], void 0, this.Bindings.DraftSupport.Bindings.Core.Primitives.HashContext);
  }
  String(value) {
    return NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
  }
};
var nativeDataReportPrepareUpdateParameters = [{ Name: "token", ClrType: "System.Threading.CancellationToken", Description: null, Optional: false }];
var nativeDataReportMutationParameters = [
  { Name: "operations", ClrType: "System.Text.Json.JsonElement", Description: "Ordered domain mutation operations. References may use existing IDs or aliases introduced by an earlier addDataSource/addNode in this batch.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeDataReportMutationInputSchemaJson = `{
  "type":"object","additionalProperties":false,"required":["operations"],
  "properties":{"operations":{"type":"array","minItems":1,"maxItems":50,"items":{
    "type":"object","additionalProperties":false,"required":["kind"],
    "properties":{
      "kind":{"type":"string","enum":["updateNode","renameField","removeField","addDataSource","addNode","removeNode","connect","disconnect"]},
      "nodeId":{"type":"string","minLength":1},"fieldId":{"type":"string","minLength":1},"alias":{"type":"string","minLength":1},
      "listId":{"type":"string","pattern":"^[1-9][0-9]*$"},
      "fields":{"type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["fieldName","alias"],"properties":{"fieldName":{"type":"string","minLength":1},"alias":{"type":"string","pattern":"^f_[A-Za-z0-9_]+$"}}}},
      "stencil":{"type":"string","enum":["join","append","group","map","filter","distinct"]},"properties":{"type":"object","minProperties":1},
      "sourceNodeId":{"type":"string","minLength":1},"targetNodeId":{"type":"string","minLength":1},"connectionId":{"type":"string","minLength":1},"name":{"type":"string"},"description":{"type":"string"}
    },
    "allOf":[
      {"if":{"properties":{"kind":{"const":"renameField"}}},"then":{"required":["nodeId","fieldId","name"]}},
      {"if":{"properties":{"kind":{"const":"removeField"}}},"then":{"required":["nodeId","fieldId"]}},
      {"if":{"properties":{"kind":{"const":"addDataSource"}}},"then":{"required":["alias","listId","fields"],"properties":{"alias":{"pattern":"^s_[A-Za-z0-9_]+$"}}}}
    ]
  }}}
}`;
var NativeDataReportPrepareUpdateTool = class _NativeDataReportPrepareUpdateTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_prepare_update";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportPrepareUpdateTool.ToolName;
  }
  get EventDisplayName() {
    return "Prepare Data Report Update";
  }
  get Description() {
    return "Clone and validate the loaded Data Report graph as the trusted update baseline. Call after datareport_load. No Resource argument is accepted. The returned node and field IDs are the only valid mutation targets.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  get StrictFunctionCalling() {
    return true;
  }
  get InputSchemaJson() {
    return '{"type":"object","properties":{},"additionalProperties":false}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportMutationHandlers(this.Operations.GetExecutionBindings(context)), "PrepareUpdateAsync", nativeDataReportPrepareUpdateParameters);
  }
};
var NativeDataReportMutateGraphTool = class _NativeDataReportMutateGraphTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_mutate_graph";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportMutateGraphTool.ToolName;
  }
  get EventDisplayName() {
    return "Modify Data Report Graph";
  }
  get Description() {
    return "Apply approved in-place changes to the prepared existing graph. Supported operations are updateNode, renameField, removeField, addDataSource, addNode, removeNode, connect and disconnect. addDataSource reads authoritative List metadata and creates selected source fields from fieldName/alias pairs. renameField changes only one Field Settings field display name. removeField removes one field from a component's explicit fields collection. Both preserve every untargeted field, including its type, lineage, formula and position. updateNode merges only supplied component properties and replaces a supplied array property as a whole. Add non-source transform nodes with addNode. Later operations in the same batch may reference node and field aliases introduced by addDataSource, or node aliases introduced by addNode. IDs, source identity, source-field metadata, topology references, positions and connector vertices are Tool-owned. Filters and calculated expressions must be changed through their dedicated Tools.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeDataReportMutationInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportMutationHandlers(this.Operations.GetExecutionBindings(context)), "ExecuteAsync", nativeDataReportMutationParameters);
  }
};

// dist/runtime/native-table-control-tools.js
function argument19(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalid58(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var text15 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var str = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var integer2 = (value) => nativeListObject(value).getValue(nativeJsonDomTypes.int32);
function getNativeTableLayoutDefinition(context, support) {
  const table = support.GetCurrentDefinition(context);
  if (text15(table.get("type")) !== "table-v2")
    throw new NativeChildRuntimeError("InvalidOperationException", "The table layout Tools require the current root control to be type 'table-v2'.");
  return table;
}
var NativeTableControlToolHandlers = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Context.HashContext);
  }
  Position(row, column) {
    return this.Context.FormatCurrentCultureInt32(row) + "," + this.Context.FormatCurrentCultureInt32(column);
  }
  async ConfigureGrid(rows3, columns, label3, ct) {
    if (rows3 < 1 || rows3 > 100 || columns < 1 || columns > 50)
      argument19("Grid limits: 1–100 rows, 1–50 columns.");
    const b = this.Context, table = getNativeTableLayoutDefinition(b.AgentContext.Current, b.Support);
    for (const [row, column] of b.Coordinates(b.Grid.Occupied(table)))
      if (row >= rows3 || column >= columns)
        throw new NativeChildRuntimeError("InvalidOperationException", "Resizing would discard an existing cell or merge.");
    const attrs = nativeListObject(table.get("attrs")).asObject();
    for (const [name, count, defaultSize] of [["rows", rows3, 70], ["columns", columns, 180]]) {
      const previous = attrs.get(name);
      let devices;
      if (previous instanceof NativeJsonDomObject)
        devices = previous;
      else {
        devices = this.Object();
        const settings = this.Object();
        settings.set("list", new NativeJsonDomArray());
        devices.set("1", settings);
      }
      for (const [, value] of devices) {
        const tracks = nativeListObject(nativeListObject(value).get("list")).asArray();
        while (tracks.count > count)
          tracks.removeAt(tracks.count - 1 | 0);
        while (tracks.count < count) {
          const track = this.Object();
          track.set("value", NativeJsonDomValue.create(defaultSize, nativeJsonDomTypes.int32));
          track.set("unit", str("px"));
          tracks.add(track);
        }
      }
      if (devices.parent === null)
        attrs.set(name, devices);
    }
    if (label3 !== null)
      table.set("label", str(label3));
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(table), ct);
    return new NativeToolExecutionResult({ rows: rows3, columns });
  }
  async UpsertCells(cells, ct) {
    const b = this.Context, table = getNativeTableLayoutDefinition(b.AgentContext.Current, b.Support), children = nativeListObject(table.get("children")).asArray();
    const mergeNode2 = nativeListObject(table.get("attrs")).get("table-merges"), merges = mergeNode2 instanceof NativeJsonDomObject ? mergeNode2 : this.Object();
    if (merges.parent === null)
      nativeListObject(table.get("attrs")).set("table-merges", merges);
    const results = [];
    for (const input2 of cells.enumerateArray()) {
      const idValue = input2.tryGetProperty("controlId"), id3 = idValue === void 0 ? null : idValue.getString();
      let cell = id3 === null ? null : b.SingleOrDefault(filterSequence(children, (node) => node instanceof NativeJsonDomObject), (node) => text15(node.get("id")) === id3);
      if (id3 !== null && cell === null)
        argument19("controlId is not an existing direct table cell.");
      const create = cell === null;
      if (create) {
        const type3 = input2.getProperty("type").getString(), sample = await b.Support.LoadDefaultControlSampleAsync(type3, ct);
        cell = this.Object();
        cell.set("id", str(b.NextGuid()));
        cell.set("type", str(type3));
        cell.set("label", str(input2.getProperty("label").getString()));
        cell.set("attrs", this.Object());
        if (sample.get("children") instanceof NativeJsonDomArray)
          argument19("Table cells must be primitive controls; nested layout controls require their own builder.");
        for (const key2 of ["ver", "showtime", "date_picker", "displayStyle"]) {
          const value = sample.get("attrs")?.get(key2);
          if (value !== void 0 && value !== null)
            nativeListObject(cell.get("attrs")).set(key2, value.deepClone());
        }
      } else {
        const typeValue = input2.tryGetProperty("type");
        if (typeValue !== void 0 && typeValue.getString() !== text15(nativeListObject(nativeListObject(cell).get("type"))))
          argument19("Changing an existing cell type is not an attribute update.");
      }
      const oldRow = create ? -1 : integer2(nativeListObject(nativeListObject(cell).get("attrs")).get("table-row-index")), oldColumn = create ? -1 : integer2(nativeListObject(nativeListObject(cell).get("attrs")).get("table-col-index"));
      const placement = create || anyNativeListSequence(["row", "column", "rowSpan", "columnSpan"], (key2) => input2.tryGetProperty(key2) !== void 0);
      if (placement) {
        const previous = merges.get(this.Position(oldRow, oldColumn)), oldMerge = previous instanceof NativeJsonDomArray ? previous : null;
        const oldRowSpan = oldMerge === null ? 1 : b.Max(oldMerge, (node) => integer2(nativeListObject(node).get(0))) - oldRow + 1 | 0;
        const oldColumnSpan = oldMerge === null ? 1 : b.Max(oldMerge, (node) => integer2(nativeListObject(node).get(1))) - oldColumn + 1 | 0;
        const read3 = (key2, fallback) => {
          const value = input2.tryGetProperty(key2);
          return value === void 0 ? fallback : b.GetInt32(value);
        };
        const row = read3("row", oldRow), column = read3("column", oldColumn), rs = read3("rowSpan", oldRowSpan), cs = read3("columnSpan", oldColumnSpan);
        if (row < 0 || column < 0 || rs < 1 || cs < 1)
          argument19("Create requires a valid row/column and positive spans.");
        if (!create) {
          children.remove(cell);
          merges.remove(this.Position(oldRow, oldColumn));
        }
        const occupied = b.Grid.Occupied(table), rowCount = nativeListObject(nativeListObject(nativeListObject(nativeListObject(table.get("attrs")).get("rows")).get("1")).get("list")).asArray().count;
        const columnCount = nativeListObject(nativeListObject(nativeListObject(nativeListObject(table.get("attrs")).get("columns")).get("1")).get("list")).asArray().count, coords = new NativeJsonDomArray();
        for (let r = row; r < (row + rs | 0); r = r + 1 | 0)
          for (let c = column; c < (column + cs | 0); c = c + 1 | 0) {
            if (r >= rowCount || c >= columnCount || b.Grid.Primitives.ContainsCoordinate(occupied, r, c))
              argument19("Cell/span overlaps an existing cell or exceeds the grid.");
            coords.add(new NativeJsonDomArray([NativeJsonDomValue.create(r, nativeJsonDomTypes.int32), NativeJsonDomValue.create(c, nativeJsonDomTypes.int32)]));
          }
        if (Math.imul(rs, cs) > 1)
          merges.set(this.Position(row, column), coords);
        setNativeTableCellPosition(nativeListObject(cell), row, column);
        children.add(cell);
      }
      const label3 = input2.tryGetProperty("label");
      if (label3 !== void 0)
        nativeListObject(cell).set("label", str(label3.getString()));
      const display = input2.tryGetProperty("displayLabel");
      if (display !== void 0)
        nativeListObject(cell).set("displayLabel", new NativeJsonDomArray([null, NativeJsonDomValue.create(display.getBoolean(), nativeJsonDomTypes.boolean)]));
      const cellType = text15(nativeListObject(nativeListObject(cell).get("type"))), schema = await b.Support.LoadControlConfigurationsAsync(cellType, ct);
      let properties3 = input2.tryGetProperty("properties") ?? b.SerializeDefaultEmptyObjectArrayToElement();
      properties3 = b.Grid.NormalizeProperties(schema, nativeListObject(cell), properties3);
      const contract4 = await b.Support.LoadControlToolContractAsync(cellType, ct, true);
      applyNativeControlToolOverrides(nativeListObject(cell), properties3, contract4, false, true, b.Support.Bindings.CurrentCulture, b.Support.Bindings.Normalization, b.HashContext);
      if (create) {
        for (const [key2] of filterSequence(contract4.Properties, (pair) => nativeListObject(pair[1]).Required))
          if (NativeFormJsonPointer.Get(nativeListObject(cell), key2, b.Support.Bindings.CurrentCulture) === null)
            argument19(`Control type '${cellType}' requires property '${key2}' or its documented children.`);
      }
      const issues = [];
      await new NativeWorkflowFormDefinitionValidator(b.Support.Bindings.ResourceCatalog, b.FormValidatorBindings).ValidateControlAsync(nativeListObject(cell), cellType, "$", issues, ct);
      if (issues.length > 0)
        return NativeToolExecutionResult.Reject("table_cell_properties_invalid", "Cell properties failed Schema validation.", { issues });
      results.push({ id: text15(nativeListObject(nativeListObject(cell).get("id"))), label: text15(nativeListObject(cell).get("label")), row: integer2(nativeListObject(nativeListObject(cell).get("attrs")).get("table-row-index")), column: integer2(nativeListObject(nativeListObject(cell).get("attrs")).get("table-col-index")) });
    }
    b.Grid.Validate(table, false);
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(table), ct);
    return new NativeToolExecutionResult({ cells: results });
  }
  async ApplyFormula(controlId, path2, formulaArtifactRunId, errorFormulaArtifactRunId = null, validationId = null, errorMessage = null, ct) {
    const b = this.Context, current = b.AgentContext.GetRequired(b.ContextType), pending = b.ClonePendingFormulaArtifacts(nativeListObject(current.State).PendingFormulaArtifacts);
    const read3 = (id3) => {
      const removed = b.RemovePendingFormulaArtifact(pending, id3);
      if (!removed.Removed)
        argument19("Formula artifact must be pending for this table and can be consumed only once.");
      const expression = nativeListObject(NativeJsonDomNode.parse(nativeListObject(removed.Value).Expression.getRawText(), void 0, {}, b.HashContext)).asArray();
      if (expression.count === 0)
        argument19("Formula must not be empty.");
      return expression;
    };
    const table = getNativeTableLayoutDefinition(current, b.Support), target2 = b.SingleOrDefault(filterSequence(nativeListObject(table.get("children")).asArray(), (node) => node instanceof NativeJsonDomObject), (cell) => text15(cell.get("id")) === controlId) ?? argument19("Unknown table cell controlId.");
    const type3 = text15(nativeListObject(target2.get("type"))), schema = await b.Support.LoadControlConfigurationsAsync(type3, ct), property = b.Grid.Property(schema, path2);
    if (path2 === "/attrs/control_validation") {
      const blankBinding = () => {
        const binding2 = text15(target2.get("binding"));
        return binding2 === null || isBuilderWhitespace(binding2);
      };
      if (text15(property.get("valueType")) !== "array" || blankBinding() || errorFormulaArtifactRunId === null === (errorMessage === null))
        argument19("Validation needs a supported bound cell and separate condition/error artifacts.");
      const previous = nativeListObject(target2.get("attrs")).get("control_validation"), rules = previous instanceof NativeJsonDomArray ? previous : new NativeJsonDomArray();
      let rule2;
      if (validationId === null) {
        rule2 = this.Object();
        rule2.set("id", str(b.NextGuid()));
        rule2.set("controlId", str(controlId));
      } else
        rule2 = b.SingleOrDefault(filterSequence(rules, (node) => node instanceof NativeJsonDomObject), (entry) => text15(entry.get("id")) === validationId) ?? argument19("Unknown validationId.");
      rule2.set("formulas", read3(formulaArtifactRunId));
      if (errorMessage === null)
        rule2.set("error", read3(errorFormulaArtifactRunId));
      else {
        const token = this.Object();
        token.set("type", str("str"));
        token.set("value", str(errorMessage));
        rule2.set("error", new NativeJsonDomArray([token]));
      }
      if (validationId === null)
        rules.add(rule2);
      if (rules.parent === null)
        nativeListObject(target2.get("attrs")).set("control_validation", rules);
    } else {
      if (property.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) !== true || text15(property.get("valueType")) !== "array" || errorFormulaArtifactRunId !== null || errorMessage !== null || validationId !== null)
        argument19("Path must be an isFormula array property. Display rules use control_upsert_dynamic_display_rule.");
      NativeFormJsonPointer.SetElement(target2, path2, b.SerializeDefaultNodeToElement(read3(formulaArtifactRunId)), b.HashContext);
    }
    const issues = [];
    await new NativeWorkflowFormDefinitionValidator(b.Support.Bindings.ResourceCatalog, b.FormValidatorBindings).ValidateControlAsync(target2, type3, "$", issues, ct);
    if (issues.length > 0)
      return NativeToolExecutionResult.Reject("table_formula_invalid", "Formula property failed Schema validation.", { issues });
    await b.AgentContext.UpdateStateAsync(b.ContextType, (value) => b.WithTableState(value.State, () => ({ Definition: b.SerializeDefaultNodeToElement(table), PendingFormulaArtifacts: pending })), ct);
    return new NativeToolExecutionResult({ applied: true, controlId, path: path2 });
  }
};
var NativeTableConfigureDimensionsHandler = class {
  AgentContext;
  Context;
  constructor(AgentContext, Context) {
    this.AgentContext = AgentContext;
    this.Context = Context;
  }
  async ConfigureAsync(device = 1, label3 = null, columns = null, rows3 = null, cancellationToken) {
    if (device < 1 || device > 3)
      argument19("device must be 1, 2 or 3.");
    if (label3 === null && columns === null && rows3 === null)
      argument19("Provide label, columns or rows.");
    if (label3 !== null && (isBuilderWhitespace(label3) || label3.length > 200))
      argument19("label must contain 1–200 characters.");
    const b = this.Context, table = b.Support.GetCurrentDefinition(this.AgentContext.Current);
    if (text15(table.get("type")) !== "table-v2")
      invalid58("Expected table-v2.");
    const attrs = nativeListObject(table.get("attrs")).asObject();
    for (const [name, list] of [["columns", columns], ["rows", rows3]]) {
      if (list === null)
        continue;
      const count = attrs.get(name)?.get("1")?.get("list")?.asArray().count ?? invalid58("Configure the PC grid first.");
      if (list.valueKind !== "Array" || list.getArrayLength() !== count || count === 0)
        argument19(`${name} must contain exactly ${b.FormatCurrentCultureInt32(count)} tracks; this tool cannot resize the grid.`);
      for (const track of list.enumerateArray())
        validateNativeTableTrack(track, name === "rows", b.Grid.Primitives);
      const devices = nativeListObject(attrs.get(name)).asObject(), settings = devices.get(b.FormatCurrentCultureInt32(device))?.asObject() ?? new NativeJsonDomObject(void 0, void 0, b.HashContext);
      settings.set("list", NativeJsonDomNode.parse(list.getRawText(), void 0, {}, b.HashContext));
      if (settings.parent === null)
        devices.set(b.FormatCurrentCultureInt32(device), settings);
    }
    if (label3 !== null)
      table.set("label", str(label3));
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(table), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, device });
  }
};
var nativeTableConfigureGridParameters = [{ "Name": "rows", "ClrType": "System.Int32", "Description": null, "Optional": false }, { "Name": "columns", "ClrType": "System.Int32", "Description": null, "Optional": false }, { "Name": "label", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "ct", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": false }];
var NativeTableConfigureGridTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "table_configure_grid";
  }
  get EventDisplayName() {
    return "Configure Table Grid";
  }
  get Description() {
    return "Set the fixed table-v2 grid size without creating a header or cells. Preserves existing cells, merges, IDs and track sizes. Appended tracks use 180px columns and 70px rows; use table_configure_dimensions for individual device sizes. Cannot shrink across occupied cells or merges.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["label"]);
  }
  CreateHandler(context) {
    const handler = new NativeTableControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ConfigureGrid(...args);
    return this.bindings.BindHandler("ConfigureGrid", execute2, nativeTableConfigureGridParameters);
  }
};
var nativeTableUpsertCellsParameters = [{ "Name": "cells", "ClrType": "System.Text.Json.JsonElement", "Description": null, "Optional": false }, { "Name": "ct", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": false }];
var nativeTableUpsertCellsInputSchemaJson = '{"type":"object","additionalProperties":false,"required":["cells"],"properties":{"cells":{"type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"properties":{\n"controlId":{"type":"string"},"type":{"type":"string"},"row":{"type":"integer","minimum":0},"column":{"type":"integer","minimum":0},"rowSpan":{"type":"integer","minimum":1},"columnSpan":{"type":"integer","minimum":1},"label":{"type":"string"},"displayLabel":{"type":"boolean"},"properties":{"type":"array","items":{"type":"object","required":["path","value"],"properties":{"path":{"type":"string"},"value":{}}}}\n}}}}}';
var NativeTableUpsertCellsTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "table_upsert_cells";
  }
  get EventDisplayName() {
    return "Configure Table Cells";
  }
  get Description() {
    return "Create or update fixed table cells, including row zero. On create supply type,row,column,label; optional rowSpan/columnSpan merge a rectangle and may contain any supported control. On update supply existing controlId; omit unchanged placement/spans/properties to preserve them. Properties accept all documented static Schema paths, not just key properties. Static objects are merged by documented leaves; scalar responsive values set PC only (or provide an explicit device array). Formula properties, validation and Action bindings require dedicated tools. Never rebuild an existing cell just to change its properties.";
  }
  get InputSchemaJson() {
    return nativeTableUpsertCellsInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeTableControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.UpsertCells(...args);
    return this.bindings.BindHandler("UpsertCells", execute2, nativeTableUpsertCellsParameters);
  }
};
var nativeTableConfigureDimensionsParameters = [{ "Name": "device", "ClrType": "System.Int32", "Description": null, "Optional": true, "DefaultValue": 1 }, { "Name": "label", "ClrType": "System.String", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "columns", "ClrType": "System.Nullable`1[System.Text.Json.JsonElement]", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "rows", "ClrType": "System.Nullable`1[System.Text.Json.JsonElement]", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeTableConfigureDimensionsInputSchemaJson = '{"type":"object","additionalProperties":false,"properties":{\n  "device":{"type":"integer","enum":[1,2,3]},\n  "label":{"type":"string","minLength":1,"maxLength":200},\n  "columns":{"type":"array","minItems":1,"items":{"type":"object"}},\n  "rows":{"type":"array","minItems":1,"items":{"type":"object"}}\n},"anyOf":[{"required":["label"]},{"required":["columns"]},{"required":["rows"]}]}';
var NativeTableConfigureDimensionsTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "table_configure_dimensions";
  }
  get EventDisplayName() {
    return "Configure Table Dimensions";
  }
  get Description() {
    return "Update a table-v2 label and/or complete column/row sizing lists for one device (1 PC, 2 Pad, 3 Mobile). Track counts must match the existing grid. Preserves all cells, merges, and other device settings. Each track uses {sizing:default,value:number,unit:px|%|fr|em|rem|vw|vh|auto}, or {sizing:minmax,min:number,minU:unit,max:number,maxU:unit}. Rows do not support % or em. Use value:null with auto.";
  }
  get InputSchemaJson() {
    return nativeTableConfigureDimensionsInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["device", "label"]);
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeTableConfigureDimensionsHandler(execution.AgentContext, execution);
    const execute2 = (...args) => handler.ConfigureAsync(...args);
    return this.bindings.BindHandler("ConfigureDimensions", execute2, nativeTableConfigureDimensionsParameters);
  }
};
var nativeTableApplyFormulaParameters = [{ "Name": "controlId", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "path", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "formulaArtifactRunId", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "errorFormulaArtifactRunId", "ClrType": "System.String", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "validationId", "ClrType": "System.String", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "errorMessage", "ClrType": "System.String", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "ct", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeTableApplyFormulaTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "table_apply_formula";
  }
  get EventDisplayName() {
    return "Apply Table Cell Formula";
  }
  get Description() {
    return "Apply a pending Formula Agent artifact to a cell's Schema-marked isFormula array property. For custom validation use path=/attrs/control_validation and additionally provide errorMessage for a literal message, or errorFormulaArtifactRunId for a computed message: formulaArtifactRunId is the boolean failure condition, errorFormulaArtifactRunId is the string error message. Never send formula tokens. Existing validation rules are preserved; optional validationId updates an existing rule in place.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["controlId"]);
  }
  CreateHandler(context) {
    const handler = new NativeTableControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ApplyFormula(...args);
    return this.bindings.BindHandler("ApplyFormula", execute2, nativeTableApplyFormulaParameters);
  }
};

// dist/runtime/native-data-report-formula-tool.js
var NativeDataReportFormulaContinuationState = class {
  Fields;
  NodeId;
  FieldId;
  constructor(Fields = null, NodeId = null, FieldId = null) {
    this.Fields = Fields;
    this.NodeId = NodeId;
    this.FieldId = FieldId;
  }
};
function nativeDataReportFormulaContinuationStateJsonType() {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportFormulaTool+FormulaContinuationState", constructorParameters: true, members: [
    { name: "Fields", type: { kind: "array", element: nativeDataReportFormulaFieldContextJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: null },
    { name: "NodeId", type: { kind: "string" }, defaultValue: null },
    { name: "FieldId", type: { kind: "string" }, defaultValue: null }
  ] };
}
function argument20(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeDataReportFormulaHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ExecuteAsync(requirement, fields = null, nodeId = null, fieldId = null, cancellationToken) {
    const b = this.Bindings, context = b.Factory, drafts = b.DraftSupport, core = drafts.Bindings.Core;
    let available, draft = null, operation4 = null, initialDefinition = null;
    try {
      if (nodeId !== null) {
        if (fields !== null)
          argument20("Do not pass fields with nodeId; the Tool derives them.");
        draft = drafts.RequiredDraft(context.AgentContext);
        const formula = singleNativeListSequence(singleNativeListSequence(draft.Resource.getProperty("childshapes").enumerateArray(), (node) => node.getProperty("id").getString() === nodeId).getProperty("properties").getProperty("fields").enumerateArray(), (field) => field.getProperty("id").getString() === fieldId).getProperty("rules").getProperty("calculated");
        const mode = formula.getArrayLength() === 0 ? "create" : "modify";
        operation4 = await drafts.EnsureOperationAsync(context.AgentContext, nodeId, fieldId, "formula", mode, cancellationToken);
        draft = drafts.RequiredDraft(context.AgentContext);
        initialDefinition = formula.getArrayLength() === 0 ? null : formula.clone();
        core.ValidateRequirementIdentity(operation4, core.HashRequirement(requirement));
        if (operation4.AppliedContentHash !== null)
          return NativeToolExecutionResult.Ok({ applied: true, alreadyApplied: true, nodeId, fieldId });
        if (operation4.ChildRunId !== null)
          argument20("This formula has already been delegated; do not create another child for the same target.");
        available = [...mapNativeListSequence(core.UpstreamFields(draft, nodeId), (field) => ({ Id: nativeListObject(field).Id, Name: field.Name, ValueType: field.Type }))];
      } else {
        if (context.AgentContext.GetRequired(b.ContextType).DataReportState.Draft !== null || context.AgentContext.GetRequired(b.ContextType).Requirements.UseDraftWorkflow)
          argument20("Use nodeId and fieldId for the registered draft; manual field bindings are forbidden.");
        available = this.ParseFields(fields ?? new NativeJsonElement());
      }
    } catch (error2) {
      if (!b.ExceptionIs(error2, "ArgumentException"))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_formula_fields_invalid", b.ExceptionMessage(error2));
    }
    const sequence2 = await createNativeChildAgentSequence(context, [nativeChildAgentRequest({
      AgentType: "WorkflowFormulaAgent",
      OperationKey: operation4?.TargetKey ?? null,
      UserMessage: trimBuilderWhitespace(nativeListObject(requirement)) + " Return one non-empty Formula expression token array.",
      DisplayTitle: "Build Data Report calculated formula",
      InitialDefinition: initialDefinition,
      AdditionalContextFrames: [b.CreateDataReportFormulaFrame({ Fields: available })]
    })], cancellationToken);
    if (draft !== null)
      await drafts.BindChildAsync(context.AgentContext, draft.DraftId, nativeListObject(operation4).TargetKey, nativeListObject(b.SingleValue(sequence2.Items)).RunId, core.HashRequirement(requirement), cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeDataReportFormulaContinuationState(available, nodeId, fieldId), b.StorageSerializer);
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings;
    if (context.ChildResults.length !== 1)
      return NativeToolExecutionResult.Reject("datareport_formula_result_count_invalid", "Data Report formula delegation expected exactly one Formula Agent result.");
    const child3 = context.ChildResults[0];
    if (!nativeListObject(child3).IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("datareport_formula_agent_failed", child3.ErrorMessage ?? "Formula Agent did not produce a Data Report expression.");
    if (child3.Artifact.ArtifactType !== "workflow-formula-expression")
      return NativeToolExecutionResult.Reject("datareport_formula_artifact_invalid", "Formula Agent returned an unexpected Artifact type.");
    const state2 = deserializeNativeJson(context.ContinuationState.getRawText(), nativeDataReportFormulaContinuationStateJsonType(), "default");
    if (state2 === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Data Report formula continuation state is invalid.");
    if (state2.NodeId !== null) {
      try {
        const applied = await b.Integrator.ApplyArtifactAsync(context.AgentContext, child3.Artifact, `${state2.NodeId}/${state2.FieldId ?? ""}`, cancellationToken);
        return NativeToolExecutionResult.Ok({ applied: true, nodeId: state2.NodeId, fieldId: state2.FieldId, stateChanged: applied.StateChanged });
      } catch (error2) {
        if (!b.ExceptionIs(error2, "ArgumentException") && !b.ExceptionIs(error2, "JsonException"))
          throw error2;
        return NativeToolExecutionResult.Reject("datareport_formula_artifact_invalid", b.ExceptionMessage(error2));
      }
    }
    let formula;
    try {
      const document = new NativeJsonDocument(child3.Artifact.Content);
      try {
        formula = document.rootElement.clone();
        if (formula.valueKind !== "Array" || formula.getArrayLength() === 0)
          argument20("Formula Agent must return a non-empty expression token array.");
        if (state2.Fields !== null)
          b.DraftSupport.Bindings.Graph.Core.ValidateFormulaFields(formula, new Set(mapNativeListSequence(state2.Fields, (field) => nativeListObject(field).Id)));
      } finally {
        document.dispose();
      }
    } catch (error2) {
      if (!b.ExceptionIs(error2, "ArgumentException") && !b.ExceptionIs(error2, "JsonException"))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_formula_artifact_invalid", b.ExceptionMessage(error2));
    }
    return NativeToolExecutionResult.Ok({ formula, fields: state2.Fields ?? [], instruction: "Copy formula verbatim. These fields are the exact upstream bindings used by this result; retain their IDs in the graph. Do not regenerate field IDs or re-delegate merely to rename them." });
  }
  ParseFields(fields) {
    if (fields.valueKind !== "Array" || fields.getArrayLength() === 0)
      argument20("At least one immediate-upstream field is required.");
    const ids = /* @__PURE__ */ new Set();
    return [...mapNativeListSequence(fields.enumerateArray(), (field) => {
      const id3 = this.RequiredString(field, "id");
      if (ids.has(id3))
        argument20(`Duplicate upstream field ID '${id3}'.`);
      ids.add(id3);
      return { Id: id3, Name: this.RequiredString(field, "name"), ValueType: this.RequiredString(field, "valueType") };
    })];
  }
  RequiredString(value, property) {
    const item = value.valueKind === "Object" ? value.tryGetProperty(property) : void 0;
    return item !== void 0 && item.valueKind === "String" && !isBuilderWhitespace(item.getString()) ? item.getString() : argument20(`Each formula field requires non-empty '${property}'.`);
  }
};
var nativeDataReportFormulaDraftInputSchema = '{"type":"object","additionalProperties":false,"required":["requirement","nodeId","fieldId"],"properties":{"requirement":{"type":"string","minLength":1},"nodeId":{"type":"string","minLength":1},"fieldId":{"type":"string","minLength":1}}}';
var nativeDataReportFormulaInputSchema = '{"type":"object","additionalProperties":false,"required":["requirement"],"anyOf":[{"required":["nodeId","fieldId"]},{"required":["fields"]}],"properties":{"requirement":{"type":"string","minLength":1,"maxLength":20000},"nodeId":{"type":"string","minLength":1},"fieldId":{"type":"string","minLength":1},"fields":{"description":"Legacy runs only; omit when using the graph draft.","type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["id","name","valueType"],"properties":{"id":{"type":"string","minLength":1},"name":{"type":"string","minLength":1},"valueType":{"type":"string","minLength":1}}}}}}';
var nativeDataReportFormulaParameters = [
  { Name: "requirement", ClrType: "System.String", Description: "Complete calculation semantics and expected result; do not prescribe token syntax.", Optional: false },
  { Name: "fields", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: "Legacy runs only; omit for a registered graph draft.", Optional: true, DefaultValue: null },
  { Name: "nodeId", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  { Name: "fieldId", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDataReportFormulaTool = class _NativeDataReportFormulaTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_build_formula";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportFormulaTool.ToolName;
  }
  get EventDisplayName() {
    return "Build Data Report Formula";
  }
  get Description() {
    return "Build and automatically apply one Field Settings formula in the registered draft. Pass requirement, nodeId and fieldId; the Tool derives upstream fields. Never submit fields or copy Formula tokens yourself.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeDataReportFormulaInputSchema;
  }
  GetInputSchemaJson(context) {
    const b = this.Operations.GetExecutionBindings(context);
    return !b.Factory.AgentContext.GetRequired(b.ContextType).Requirements.UseDraftWorkflow && b.Factory.AgentContext.GetRequired(b.ContextType).DataReportState.Draft === null ? this.InputSchemaJson : nativeDataReportFormulaDraftInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportFormulaHandler(this.Operations.GetExecutionBindings(context)), nativeDataReportFormulaParameters);
  }
  CreateContinuationHandler(context) {
    return this.Operations.BindContinuation(new NativeDataReportFormulaHandler(this.Operations.GetExecutionBindings(context)));
  }
};
export { getNativeTableLayoutDefinition, projectNativeDesignerWorkflowFrame, withNativeDesignerWorkflowForm, nativeDesignerReceiptMatches, mergeNativeDesignerObjects, unsetNativeDesignerObjectPaths, validateNativeDesignerVariableRegistry, readNativeDesignerObjects, searchNativeDesignerObjects, createNativeDesignerSearchHandler, NativeDesignerReadObjectsTool, NativeDesignerSearchObjectsTool, createNativeWorkflowDesignerOperation, NativeWorkflowDesignerOperation, NativeWorkflowDesignerChatAgentToolSet, createNativeWorkflowDesignerGraphBridge, NativeDataReportDraftToolsHandlers, nativeDataReportSetMetadataParameters, nativeDataReportPrepareGraphParameters, nativeDataReportFinalizeParameters, NativeDataReportSetMetadataTool, NativeDataReportPrepareGraphTool, NativeDataReportFinalizeTool, NativeDataReportMutationResult, NativeDataReportSourceFieldSelection, NativeDataReportMutationHandlers, nativeDataReportPrepareUpdateParameters, nativeDataReportMutationParameters, nativeDataReportMutationInputSchemaJson, NativeDataReportPrepareUpdateTool, NativeDataReportMutateGraphTool, NativeTableControlToolHandlers, NativeTableConfigureDimensionsHandler, nativeTableConfigureGridParameters, NativeTableConfigureGridTool, nativeTableUpsertCellsParameters, nativeTableUpsertCellsInputSchemaJson, NativeTableUpsertCellsTool, nativeTableConfigureDimensionsParameters, nativeTableConfigureDimensionsInputSchemaJson, NativeTableConfigureDimensionsTool, nativeTableApplyFormulaParameters, NativeTableApplyFormulaTool, NativeDataReportFormulaContinuationState, nativeDataReportFormulaContinuationStateJsonType, NativeDataReportFormulaHandler, nativeDataReportFormulaDraftInputSchema, nativeDataReportFormulaInputSchema, nativeDataReportFormulaParameters, NativeDataReportFormulaTool };
