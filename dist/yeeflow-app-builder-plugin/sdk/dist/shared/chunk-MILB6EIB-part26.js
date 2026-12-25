import "./chunk-MILB6EIB-part25.js";
import { NativeChildRuntimeError, isBuilderWhitespace, NativeJsonDocument, NativeJsonValueError, NativeJsonElement, parseNativeGuidExact, NativeJsonDecimalValue, NativeJsonDateTimeOffsetValue, trimBuilderWhitespace } from "./chunk-MILB6EIB-part0.js";
import { nativeListEnumerable, anyNativeListSequence, nativeListObject, mapNativeListSequence, filterSequence, singleNativeListSequence, nativeDataListMetadataJsonTypes, validateNativeFilterLiteralPlan, validateNativeFilterLiteralConditions, allNativeListSequence } from "./chunk-MILB6EIB-part11.js";
import { NativeJsonDomNode, elementEquals, NativeJsonDomObject, NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomArray } from "./chunk-MILB6EIB-part7.js";
import { permissionTrim, permissionBlank, getNativeSchemaLeafIssues } from "./chunk-MILB6EIB-part2.js";
import { deserializeNativeJson, compareNativeJsonDecimal, serializeNativeJson } from "./chunk-MILB6EIB-part6.js";
import { nativeFilterPlanArtifactJsonType, allowNativeObjectSchemaAdditionalProperties } from "./chunk-MILB6EIB-part15.js";
import { nativeFilterJsonOptions } from "./chunk-MILB6EIB-part8.js";
import { nativeFormulaWorkflowFrameJsonType } from "./chunk-MILB6EIB-part9.js";
import { normalizeNativeWorkflowVariablesForValidation, readNativeWorkflowNodeStencil, readNativeWorkflowTaskOutcomeCondition, resolveNativeWorkflowSchemaPathValues, nativeWorkflowNodeLeft, nativeWorkflowNodeTop, nativeWorkflowNodeRight, nativeWorkflowNodeBottom, nativeWorkflowNodeWidth, nativeWorkflowNodeHeight, nativeWorkflowNodeCenterX, nativeWorkflowNodeCenterY } from "./chunk-MILB6EIB-part24.js";
import { compileNativeJsonSchemaRaw } from "./chunk-MILB6EIB-part3.js";
import { matchesTaskOutcome } from "./chunk-MILB6EIB-part5.js";
import { NativeCollectionSceneToolSupport } from "./chunk-MILB6EIB-part18.js";
import { NativeControlOperationKind } from "./chunk-MILB6EIB-part12.js";
import { isNativeFormAnalyticsControlType } from "./chunk-MILB6EIB-part17.js";


// dist/core/domains/report/native-data-report-view-support.js
var argument45 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
function count4(values3, predicate = () => true) {
  let result3 = 0;
  for (const value3 of nativeListEnumerable(values3))
    if (predicate(value3))
      result3++;
  return result3;
}
function validateNativeDataReportViewRequests(requests, existing, primitives) {
  if (requests === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'requests')", null, "requests");
  if (requests.length === 0 || requests.length > 20 || anyNativeListSequence(requests, (request) => request === null || isBuilderWhitespace(request.Title ?? "") || isBuilderWhitespace(request.Requirement ?? "")))
    argument45("Provide a title and complete approved requirement for every requested view.");
  if (anyNativeListSequence(requests, (request) => ![0, 100, 102, 105, 998, 999].includes(nativeListObject(request).Type)))
    argument45("Data Report custom views support Types 0, 100, 102, 105, 998 and 999.");
  if (count4(primitives.DistinctOrdinal(mapNativeListSequence(filterSequence(requests, (request) => nativeListObject(request).LayoutId !== null), (request) => nativeListObject(request).LayoutId))) !== count4(requests, (request) => nativeListObject(request).LayoutId !== null))
    argument45("Existing layout targets must be unique within the requested changes.");
  for (const request of filterSequence(requests, (request2) => nativeListObject(request2).LayoutId !== null)) {
    const current = primitives.SingleOrDefault(existing, (view3) => nativeListObject(view3).LayoutId === nativeListObject(request).LayoutId) ?? argument45(`Existing view '${nativeListObject(request).LayoutId ?? ""}' was not found.`);
    if (current.Type !== nativeListObject(request).Type)
      argument45("An existing view retains its Type; create a new view for a different Type.");
  }
  const defaults2 = count4(requests, (request) => nativeListObject(request).IsDefault);
  if (defaults2 > 1 || defaults2 === 0 && !anyNativeListSequence(existing, (view3) => nativeListObject(view3).IsDefault && !anyNativeListSequence(requests, (request) => nativeListObject(request).LayoutId === nativeListObject(view3).LayoutId)))
    argument45("The final saved views must have exactly one default view.");
}

// dist/core/domains/form/native-kanban-category-color.js
var NativeKanbanCategoryColor = class {
  Value;
  Color;
  constructor(Value, Color) {
    this.Value = Value;
    this.Color = Color;
  }
};
var nativeKanbanCategoryColorJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.KanbanCategoryColor",
  constructorParameters: true,
  members: [{ name: "Value", type: { kind: "string" } }, { name: "Color", type: { kind: "string" } }]
};

// dist/core/domains/data-report/native-draft-support.js
function argument46(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function nativeDataReportDraftStateError(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
var NativeDataReportDraftSupportCore = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  RequiredOperation(draft2, nodeId, fieldId) {
    return this.Primitives.SingleOrDefault(nativeListObject(draft2).Operations, (operation) => nativeListObject(operation).NodeId === nodeId && operation.FieldId === fieldId) ?? argument46(`No pending operation is registered for component '${nodeId ?? ""}' and field '${fieldId ?? ""}'.`);
  }
  HashResource(resource8) {
    const p = this.Primitives, canonical = NativeJsonDomNode.parse(typeof resource8 === "string" ? resource8 : resource8.getRawText(), void 0, {}, p.HashContext)?.toJsonString() ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", "Data Report Resource must be valid JSON.");
    })();
    return p.ToHexString(p.Sha256HashData(p.Utf8GetBytes(canonical)));
  }
  ValidateIntegrity(draft2) {
    const resourceHash = nativeListObject(draft2).ResourceHash;
    if (resourceHash === null || resourceHash.length === 0)
      return;
    if (draft2.ResourceHash !== this.HashResource(draft2.Resource))
      nativeDataReportDraftStateError("The Data Report draft Resource no longer matches its trusted mutation state.");
  }
  SourceConditionFields(draft2) {
    return this.Primitives.Dictionary.ToOrdinal(filterSequence(nativeListObject(draft2).Nodes, (node3) => nativeListObject(node3).Stencil === "input"), (node3) => nativeListObject(node3).NodeId, (node3) => [...mapNativeListSequence(nativeListObject(node3).SourceFields, (field3) => nativeListObject(field3).FieldName)]);
  }
  UpstreamFields(draft2, nodeId) {
    const node3 = this.Primitives.SingleOrDefault(nativeListObject(draft2).Nodes, (node4) => nativeListObject(node4).NodeId === nodeId) ?? argument46(`Unknown draft component '${nodeId ?? ""}'.`);
    if (nativeListObject(node3.Inputs).length !== 1)
      argument46(`Component '${nodeId ?? ""}' must have exactly one input for delegation.`);
    return nativeListObject(singleNativeListSequence(draft2.Nodes, (input2) => nativeListObject(input2).NodeId === node3.Inputs[0])).Fields;
  }
  FilterFields(draft2, nodeId) {
    const node3 = nativeListObject(singleNativeListSequence(nativeListObject(draft2).Nodes, (node4) => nativeListObject(node4).NodeId === nodeId));
    return node3.Stencil === "input" ? node3.SourceFields : [...mapNativeListSequence(this.UpstreamFields(draft2, nodeId), (field3) => ({
      FieldID: nativeListObject(field3).Id,
      FieldName: field3.Id,
      InternalName: field3.Id,
      Type: field3.Type,
      DisplayName: field3.Name,
      IsUnique: false,
      IsSystem: false,
      ReadOnly: false,
      Rules: field3.Rules,
      DefaultValue: null
    }))];
  }
  HashRequirement(requirement) {
    const p = this.Primitives;
    return p.ToHexString(p.Sha256HashData(p.Utf8GetBytes(permissionTrim(nativeListObject(requirement)))));
  }
  ValidateRequirementIdentity(operation, hash) {
    const original = nativeListObject(operation).RequirementHash;
    if (original !== null && original !== hash)
      argument46("This target is already bound to a different requirement. An applied operation cannot silently replace new business semantics; revise the task instead.");
  }
  Describe(draft2) {
    return {
      prepared: true,
      draftId: nativeListObject(draft2).DraftId,
      baselineResourceHash: draft2.BaselineResourceHash,
      nodes: mapNativeListSequence(draft2.Nodes, (node3) => ({ nodeId: nativeListObject(node3).NodeId, stencil: node3.Stencil, inputs: node3.Inputs, fields: node3.Fields })),
      pending: mapNativeListSequence(filterSequence(draft2.Operations, (operation) => nativeListObject(operation).AppliedContentHash === null), (operation) => ({ nodeId: nativeListObject(operation).NodeId, fieldId: operation.FieldId, kind: operation.Kind })),
      instruction: "Graph identities are frozen. Authoring aliases have been replaced with numeric s_/f_ IDs; use only the returned nodeId/fieldId for delegation, not the submitted aliases. Fields are derived by the Tool and child results are applied automatically. Then call datareport_finalize without resubmitting Resource."
    };
  }
  Id(value3) {
    return value3.getProperty("id").getString();
  }
  Stencil(shape2) {
    return this.Id(shape2.getProperty("stencil"));
  }
  FindNode(resource8, nodeId) {
    return singleNativeListSequence(resource8.getProperty("childshapes").enumerateArray(), (node3) => this.Id(node3) === nodeId);
  }
};

// dist/core/domains/data-report/native-filter-planning.js
var NativeDataReportFilterContinuationState = class {
  Target;
  Fields;
  NodeId;
  constructor(Target, Fields, NodeId = null) {
    this.Target = Target;
    this.Fields = Fields;
    this.NodeId = NodeId;
  }
};
var NativeDataReportFilterField = class {
  Metadata;
  constructor(Metadata) {
    this.Metadata = Metadata;
  }
};
var nativeDataReportFilterContinuationStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportFilterPlanningTool+FilterContinuationState", constructorParameters: true, members: [
  { name: "Target", type: { kind: "string" } },
  { name: "Fields", type: { kind: "array", element: nativeDataListMetadataJsonTypes.DataListFieldMetadata, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "NodeId", type: { kind: "string" }, defaultValue: null }
] };
var nativeDataReportFilterFieldJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportFilterPlanningTool+DataReportFilterField", constructorParameters: true, members: [
  { name: "Metadata", type: nativeDataListMetadataJsonTypes.DataListFieldMetadata }
] };
function argument47(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeDataReportFilterPlanningCore = class {
  Primitives;
  Mutation;
  Graph;
  constructor(Primitives, Mutation, Graph2) {
    this.Primitives = Primitives;
    this.Mutation = Mutation;
    this.Graph = Graph2;
  }
  Compile(content, current, mode, literalOnly, fields2) {
    const planned = deserializeNativeJson(content, nativeFilterPlanArtifactJsonType, nativeFilterJsonOptions);
    if (planned === null)
      argument47("Filter Planning Agent returned an invalid artifact.");
    if (literalOnly)
      validateNativeFilterLiteralPlan(planned);
    const conditions = this.Mutation.Apply(current, planned.Plan, mode, "datareport", planned.Formulas, fields2);
    this.Mutation.ValidateOutput(conditions);
    if (!literalOnly)
      return [conditions, null];
    this.Graph.ValidateFormulaFields(conditions, new Set(mapNativeListSequence(fields2, (field3) => nativeListObject(field3).FieldName)));
    return [conditions, this.ProjectRuntimeFilters(conditions)];
  }
  ProjectRuntimeFilters(conditions) {
    validateNativeFilterLiteralConditions(conditions);
    const nodes2 = [...conditions.enumerateArray()];
    if (anyNativeListSequence(nodes2, (node3) => {
      const nested2 = node3.tryGetProperty("conditions");
      return nested2 !== void 0 && nested2.valueKind === "Array" && nested2.getArrayLength() > 0;
    }))
      argument47("Grouped Data Filter conditions cannot yet be projected to the runtime filters array. Use an equivalent flat condition set.");
    return this.Primitives.SerializeDefaultObjectToElement([...mapNativeListSequence(nodes2, (node3) => this.ToRuntimeFilter(node3))]);
  }
  ValidateAuthoredOperands(resource8, baselineResource) {
    const baseline = baselineResource === null ? null : new NativeJsonDocument(baselineResource);
    try {
      const prior = baseline === null ? null : this.Primitives.Dictionary.ToDefault(filterSequence(baseline.rootElement.getProperty("childshapes").enumerateArray(), (node3) => node3.getProperty("stencil").getProperty("id").getString() === "filter"), (node3) => node3.getProperty("id").getString(), (node3) => node3.getProperty("properties").getProperty("conditions"));
      for (const node3 of filterSequence(resource8.getProperty("childshapes").enumerateArray(), (node4) => node4.getProperty("stencil").getProperty("id").getString() === "filter")) {
        const id11 = node3.getProperty("id").getString(), conditions = node3.getProperty("properties").getProperty("conditions"), previous = prior === null ? null : this.Primitives.Dictionary.TryGet(prior, id11);
        if (previous?.Found && elementEquals(previous.Value, conditions))
          continue;
        try {
          validateNativeFilterLiteralConditions(conditions);
        } catch (error2) {
          if (!this.Primitives.ExceptionIs(error2, "ArgumentException"))
            throw error2;
          throw this.Primitives.ArgumentException(`Data Filter '${id11 ?? ""}': ${this.Primitives.ExceptionMessage(error2)}`, error2);
        }
      }
    } finally {
      baseline?.dispose();
    }
  }
  ToRuntimeFilter(condition) {
    const whereName = condition.getProperty("left").getString(), type3 = this.Primitives.ParseInt32Invariant(condition.getProperty("op").getString()), pre = condition.getProperty("pre").getString();
    const filter2 = this.Primitives.Dictionary.NewDefault();
    filter2.set("WhereName", whereName);
    filter2.set("Type", type3);
    filter2.set("Pre", pre);
    const right = condition.tryGetProperty("right");
    if (right !== void 0)
      filter2.set("Value", right.clone());
    return filter2;
  }
  ParseFields(fields2) {
    if (fields2.valueKind !== "Array" || fields2.getArrayLength() === 0)
      argument47("At least one selectable filter field is required.");
    const ids = /* @__PURE__ */ new Set();
    return [...mapNativeListSequence(fields2.enumerateArray(), (field3) => {
      const id11 = this.RequiredString(field3, "id");
      if (ids.has(id11))
        argument47(`Duplicate filter field ID '${id11 ?? ""}'.`);
      ids.add(id11);
      const type3 = this.RequiredString(field3, "type"), value3 = field3.tryGetProperty("rules"), rules3 = value3 !== void 0 && value3.valueKind === "Object" ? value3.clone() : this.Primitives.SerializeDefaultObjectToElement({});
      const metadata5 = { FieldID: id11, FieldName: id11, InternalName: id11, Type: type3, DisplayName: this.RequiredString(field3, "name"), IsUnique: false, IsSystem: false, ReadOnly: false, Rules: rules3, DefaultValue: null };
      return new NativeDataReportFilterField(metadata5);
    })];
  }
  RequiredString(source3, property7) {
    if (source3.valueKind === "Object") {
      const value3 = source3.tryGetProperty(property7);
      if (value3 !== void 0 && value3.valueKind === "String" && !permissionBlank(value3.getString()))
        return value3.getString();
    }
    return argument47(`Each filter field requires non-empty '${property7}'.`);
  }
};

// dist/core/domains/list/native-initialize-tool.js
var nativeListInitializeDescription = "Initialize a new Data List exactly once. This tool permits one invocation per execution, including a rejected invocation, so validate the complete payload before calling it. Supply a non-empty title and a supported Type. For an eligible Type 1 creation, pass the complete ordered business-field batch in fields, then create eligible standard views with list_create_standard_views. Use ListLayoutAgent only for complex or unsupported views. Existing-list edits receive an authoritative definition from the parent rather than using this tool. Type is immutable after initialization.";
var NativeListInitializeContinuationState = class {
};
var nativeListInitializeContinuationStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.ListInitializeTool+ContinuationState", constructorParameters: false, members: [] };
var nativeListInitializeFormulaIntentJsonType = { kind: "object", name: "System.Object", members: [{ name: "fieldId", type: { kind: "string" } }] };
var nativeListInitializeFormulaResumeJsonType = { kind: "object", name: "System.Object", members: [
  { name: "fieldId", type: { kind: "string" } },
  { name: "rulePath", type: { kind: "string" } }
] };
var nativeListInitializeParameters = [
  { Name: "title", ClrType: "System.String", Description: "Data List title. Required unless supplied by trusted root input.", Optional: true, DefaultValue: null },
  { Name: "titleFieldDisplayName", ClrType: "System.String", Description: "Optional display name for the native Title field. Omit to preserve the platform default label.", Optional: true, DefaultValue: null },
  { Name: "titleFieldPlaceholder", ClrType: "System.String", Description: "Optional placeholder for the platform Title system field. Set only when explicitly required.", Optional: true, DefaultValue: null },
  { Name: "description", ClrType: "System.String", Description: "Optional Data List description.", Optional: true, DefaultValue: null },
  { Name: "type", ClrType: "System.Nullable<System.Int32>", Description: "Immutable List type: 1 = Data List; 16 = Document Library. Omit to use the trusted planning domain; explicit values must match it.", Optional: true, DefaultValue: null },
  { Name: "fields", ClrType: "System.Nullable<System.Text.Json.JsonElement>", Description: "Optional ordered business fields for deterministic new-list creation. Do not include system fields or lookup listfilter.", Optional: true, DefaultValue: null },
  { Name: "defaultFormTitle", ClrType: "System.String", Description: "Exact default Form title from the approved plan. Omission uses the Data List title.", Optional: true, DefaultValue: null },
  { Name: "titleFieldRequired", ClrType: "System.Nullable<System.Boolean>", Description: "Optional explicit required rule for the native Title field. Omit when not requested.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeListInitializeInputSchemaJson = '{\n  "type":"object",\n  "additionalProperties":false,\n    "required":["title"],\n    "properties":{\n    "title":{"type":"string","minLength":1,"description":"Title of the new Data List."},\n    "defaultFormTitle":{"type":"string","minLength":1,"description":"Exact default record Form title from the approved plan. Pass it whenever the plan names the default Form; omission uses the Data List title."},\n    "titleFieldDisplayName":{"type":"string","minLength":1,"description":"Optional display name for the native Title field. Omit to preserve the platform default label."},\n    "titleFieldRequired":{"type":"boolean","description":"Optional explicit required rule for the native Title field; omit to preserve the platform default."},\n    "titleFieldPlaceholder":{"type":"string","minLength":1,"description":"Optional placeholder for the platform Title system field. Only set when explicitly required."},\n    "description":{"type":["string","null"]},\n    "type":{"type":["integer","null"],"enum":[1,16,null],"description":"Data List type: 1 = Data List; 16 = Document Library. Defaults to 1."},\n    "fields":{"type":"array","description":"Optional ordered business-field batch for a new Data List. This fast path is for fields with no lookup listfilter. Each item requires type, displayName, and internalName; rules and defaultValue are optional. Calculated and autonumber fields may additionally use their documented formulaTask."}\n  }\n}';

// dist/core/domains/designer/native-workflow-designer-client-result-validator.js
var boolean16 = (value3) => value3.valueKind === "True" || value3.valueKind === "False";
var Require2 = (condition, message2) => {
  if (!condition)
    throw new NativeChildRuntimeError("AIBuilderValidationException", "INVALID_ARGUMENT: " + message2, "AI_INVALID_REQUEST");
};
function properties2(value3, names3) {
  for (const property7 of value3.enumerateObject())
    if (!names3.includes(property7.name)) {
      Require2(false, "Unexpected response property.");
      break;
    }
}
function text39(target6, name) {
  const value3 = target6.tryGetProperty(name);
  Require2(value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString() ?? ""), `${name} must be a nonempty string.`);
}
function array18(value3, name) {
  Require2(value3.tryGetProperty(name)?.valueKind === "Array", `${name} must be an array.`);
}
var NativeDesignerClientResultValidator = class {
  primitives;
  constructor(primitives) {
    this.primitives = primitives;
  }
  Validate(operation, result3) {
    try {
      this.ValidateCore(operation, result3);
    } catch (error2) {
      const families = ["KeyNotFoundException", "InvalidOperationException", "FormatException"];
      if (!(error2 instanceof NativeJsonValueError && families.includes(error2.exceptionType)) && !(error2 instanceof NativeChildRuntimeError && families.includes(error2.exceptionType)) && !families.some((family) => this.primitives.ExceptionIs(error2, family)))
        throw error2;
      throw new NativeChildRuntimeError("AIBuilderValidationException", "INVALID_STRUCTURE: Malformed Designer response.", "AI_INVALID_REQUEST");
    }
  }
  ValidateCore(operation, result3) {
    Require2(result3.valueKind === "Object", "Result must be an object.");
    Require2(this.primitives.GetUtf8ByteCount(result3) <= 512 * 1024, "Result exceeds the client contract budget.");
    const ok = result3.tryGetProperty("ok");
    Require2(ok !== void 0 && boolean16(ok), "Result must contain boolean ok.");
    if (!ok.getBoolean()) {
      properties2(result3, ["ok", "code", "message", "details", "changeIndex"]);
      this.ValidateError(result3);
      return;
    }
    if (operation === "applyDesignerChanges") {
      properties2(result3, ["ok", "revision", "changed", "deleted", "warnings", "isDirty"]);
      text39(result3, "revision");
      array18(result3, "changed");
      array18(result3, "deleted");
      array18(result3, "warnings");
      for (const target6 of result3.getProperty("changed").enumerateArray())
        this.ValidateTarget(target6);
      for (const target6 of result3.getProperty("deleted").enumerateArray())
        this.ValidateTarget(target6);
      let objects11 = true;
      for (const warning of result3.getProperty("warnings").enumerateArray())
        if (warning.valueKind !== "Object") {
          objects11 = false;
          break;
        }
      Require2(objects11, "Warnings must be objects.");
      const dirty = result3.tryGetProperty("isDirty");
      Require2(dirty !== void 0 && boolean16(dirty), "Apply result must contain boolean isDirty.");
      Require2(dirty.getBoolean() || result3.getProperty("changed").getArrayLength() === 0 && result3.getProperty("deleted").getArrayLength() === 0, "A no-op cannot report changed/deleted objects.");
      return;
    }
    const data2 = result3.tryGetProperty("data");
    Require2(data2?.valueKind === "Object", "Read/search result must contain data.");
    properties2(result3, ["ok", "data"]);
    properties2(data2, ["items", "isComplete", "hasMore", "cursor"]);
    array18(data2, "items");
    Require2(data2.getProperty("items").getArrayLength() <= 100, "At most 100 items are allowed per page.");
    const complete = data2.tryGetProperty("isComplete");
    Require2(complete !== void 0 && boolean16(complete), "data.isComplete must be boolean.");
    const more = data2.tryGetProperty("hasMore");
    Require2(more !== void 0 && boolean16(more), "data.hasMore must be boolean.");
    Require2(!complete.getBoolean() || !more.getBoolean(), "A complete result cannot have more pages.");
    const cursor = data2.tryGetProperty("cursor");
    Require2(cursor !== void 0 && (more.getBoolean() ? cursor.valueKind === "String" && !isBuilderWhitespace(cursor.getString() ?? "") : cursor.valueKind === "Null"), "data.cursor must match pagination state.");
    let revision = null;
    for (const item3 of data2.getProperty("items").enumerateArray()) {
      Require2(item3.valueKind === "Object" && item3.tryGetProperty("target") !== void 0, "Each item must identify its target.");
      const itemOk = item3.tryGetProperty("ok");
      Require2(itemOk !== void 0 && boolean16(itemOk), "Each item must contain boolean ok.");
      if (itemOk.getBoolean()) {
        this.ValidateTarget(item3.getProperty("target"));
        text39(item3, "revision");
        const itemRevision = item3.getProperty("revision").getString();
        Require2(revision === null || revision === itemRevision, "All items must belong to the same draft revision.");
        revision = itemRevision;
        const detail = item3.tryGetProperty("detail");
        Require2(detail?.valueKind === "String" && ["summary", "self", "subtree"].includes(detail.getString()), "Each successful item must specify detail.");
        const value3 = item3.tryGetProperty(detail.getString());
        Require2(value3?.valueKind === "Object", "Each successful item must contain its requested object data.");
        Require2(["summary", "self", "subtree"].filter((name) => item3.tryGetProperty(name) !== void 0).length === 1, "Each successful item must contain exactly its requested data key.");
        let known2 = true;
        for (const property7 of item3.enumerateObject())
          if (!["target", "ok", "detail", "revision", "matchedFields"].includes(property7.name) && property7.name !== detail.getString()) {
            known2 = false;
            break;
          }
        Require2(known2, "Unexpected successful item property.");
        Require2(operation !== "searchDesignerObjects" || detail.getString() === "summary", "Search results must be summaries.");
        const matched = item3.tryGetProperty("matchedFields");
        if (matched !== void 0) {
          let valid = detail.getString() === "summary" && matched.valueKind === "Array";
          if (valid) {
            for (const field3 of matched.enumerateArray())
              if (field3.valueKind !== "String" || isBuilderWhitespace(field3.getString() ?? "")) {
                valid = false;
                break;
              }
          }
          Require2(valid, "matchedFields must be a summary string array.");
        }
        if (item3.getProperty("target").getProperty("kind").getString() === "flow" && detail.getString() !== "summary") {
          let count5 = 0;
          for (const _property of value3.enumerateObject())
            count5++;
          Require2(count5 === 1 && value3.tryGetProperty("childshapes")?.valueKind === "Array", "Flow definitions must contain only the complete childshapes collection.");
        }
      } else {
        properties2(item3, ["target", "ok", "error"]);
        if (operation === "searchDesignerObjects")
          this.ValidateTarget(item3.getProperty("target"));
        const error2 = item3.tryGetProperty("error");
        Require2(error2?.valueKind === "Object", "Failed item must contain an error object.");
        properties2(error2, ["code", "message", "details", "changeIndex"]);
        this.ValidateError(error2);
      }
    }
  }
  ValidateError(error2) {
    text39(error2, "code");
    const message2 = error2.tryGetProperty("message");
    Require2(message2 === void 0 || message2.valueKind === "String", "Error message must be a string.");
    const index3 = error2.tryGetProperty("changeIndex");
    let valid = index3 === void 0;
    if (index3?.valueKind === "Number") {
      const value3 = this.primitives.TryGetInt32(index3);
      valid = value3.Success && value3.Value >= 0;
    }
    Require2(valid, "changeIndex must be a nonnegative integer.");
  }
  ValidateTarget(target6) {
    Require2(target6.valueKind === "Object" && target6.tryGetProperty("kind")?.valueKind === "String", "Target must contain kind.");
    const name = target6.getProperty("kind").getString();
    Require2(["dataReport", "form", "control", "flow", "node", "sequenceFlow", "variable"].includes(name), "Unknown target kind.");
    if (name !== "flow")
      text39(target6, "id");
    if (name === "control")
      text39(target6, "formID");
    if (name === "variable") {
      text39(target6, "variableGroup");
      Require2(["basic", "listref", "tempVars", "filter"].includes(target6.getProperty("variableGroup").getString()), "Unknown variable group.");
    }
    let known2 = true;
    for (const property7 of target6.enumerateObject())
      if (!(property7.name === "kind" || name !== "flow" && property7.name === "id" || name === "control" && property7.name === "formID" || name === "variable" && property7.name === "variableGroup")) {
        known2 = false;
        break;
      }
    Require2(known2, "Target contains unrelated properties.");
  }
};

// dist/core/domains/designer/native-workflow-designer-graph-adapter.js
var identityAliases = ["id", "resourceid", "resourceId"];
function argument48(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var objects9 = (values3) => mapNativeListSequence(values3, (value3) => value3 instanceof NativeJsonDomObject ? value3 : argument48("Every graph shape/reference must be an object."));
function readNativeDesignerGraphIdentity(value3) {
  let id11 = null;
  for (const alias2 of identityAliases) {
    if (!nativeListObject(value3).containsKey(alias2))
      continue;
    const identity2 = value3.get(alias2), read7 = identity2 instanceof NativeJsonDomValue ? identity2.tryGetValue(nativeJsonDomTypes.string) : null;
    if (!read7?.success || isBuilderWhitespace(read7.value ?? ""))
      argument48("Graph identity aliases must be nonempty strings.");
    const actual = read7.value;
    if (id11 !== null && id11 !== actual)
      argument48("Graph identity aliases disagree.");
    id11 = actual;
  }
  return id11 ?? argument48("Graph shape/reference has no identity.");
}
var aliases3 = (value3) => identityAliases.filter((alias2) => nativeListObject(value3).containsKey(alias2));
var assign2 = (value3, key2, text58) => value3.set(key2, NativeJsonDomValue.create(text58, nativeJsonDomTypes.string, void 0, value3.hashContext));
function normalizeReference(reference) {
  const id11 = readNativeDesignerGraphIdentity(reference);
  assign2(reference, "id", id11);
  assign2(reference, "resourceid", id11);
}
function normalize5(node3) {
  const id11 = readNativeDesignerGraphIdentity(node3);
  assign2(node3, "id", id11);
  assign2(node3, "resourceid", id11);
  const origin = node3.get("position") === null ? node3.get("bounds")?.get("upperLeft") : null;
  if (origin instanceof NativeJsonDomObject)
    node3.set("position", new NativeJsonDomObject([["x", origin.get("x")?.deepClone() ?? null], ["y", origin.get("y")?.deepClone() ?? null]], void 0, node3.hashContext));
  for (const property7 of ["incoming", "outgoing"]) {
    const references2 = node3.get(property7);
    if (references2 instanceof NativeJsonDomArray)
      for (const reference of objects9(references2))
        normalizeReference(reference);
  }
  for (const property7 of ["source", "target"]) {
    const reference = node3.get(property7);
    if (reference instanceof NativeJsonDomObject)
      normalizeReference(reference);
  }
  const children3 = node3.get("childshapes");
  if (children3 instanceof NativeJsonDomArray) {
    const existing = node3.get("children");
    if (existing instanceof NativeJsonDomArray && !NativeJsonDomNode.deepEquals(existing, children3))
      argument48("Graph shape contains conflicting children and childshapes arrays.");
    node3.set("children", children3.deepClone());
    node3.remove("childshapes");
  }
  const nested2 = node3.get("children");
  if (nested2 instanceof NativeJsonDomArray)
    for (const child2 of objects9(nested2))
      normalize5(child2);
}
function nativeDesignerShapesToAgentGraph(shapes, serialization) {
  if (shapes.valueKind !== "Array")
    argument48("A complete childshapes array is required.");
  const nodes2 = serialization.DeserializeAIJsonArray(shapes);
  for (const node3 of objects9(nodes2))
    normalize5(node3);
  return serialization.SerializeAIJsonGraphToElement({ nodes: nodes2 });
}
function* flatten2(nodes2) {
  for (const node3 of objects9(nodes2)) {
    yield node3;
    const children3 = node3.get("childshapes") ?? node3.get("children");
    if (children3 instanceof NativeJsonDomArray)
      yield* flatten2(children3);
  }
}
function restoreIdentity(value3, names3) {
  const id11 = readNativeDesignerGraphIdentity(value3);
  for (const alias2 of identityAliases)
    value3.remove(alias2);
  for (const alias2 of names3)
    assign2(value3, alias2, id11);
}
var number2 = (value3) => nativeListObject(value3).getValue(nativeJsonDomTypes.double);
function restore(node3, originals, defaultAliases) {
  const id11 = readNativeDesignerGraphIdentity(node3), original = originals.get(id11), names3 = original === void 0 ? defaultAliases : aliases3(original);
  restoreIdentity(node3, names3);
  const oldPosition = original?.get("position");
  if (oldPosition instanceof NativeJsonDomObject) {
    const updatedPosition = node3.get("position");
    if (updatedPosition instanceof NativeJsonDomObject) {
      for (const [field3, value3] of oldPosition)
        if (!updatedPosition.containsKey(field3))
          updatedPosition.set(field3, value3?.deepClone() ?? null);
    }
  }
  const previous = original?.get("bounds");
  if (previous instanceof NativeJsonDomObject) {
    const position = node3.get("position");
    if (position instanceof NativeJsonDomObject) {
      const x = number2(position.get("x")), y = number2(position.get("y")), sourcePosition = original.get("position"), baseline = sourcePosition instanceof NativeJsonDomObject ? sourcePosition : nativeListObject(previous.get("upperLeft")).asObject(), oldX = number2(baseline.get("x")), oldY = number2(baseline.get("y"));
      if (x !== oldX || y !== oldY) {
        const bounds = previous.deepClone().asObject();
        for (const [corner, coordinate, value3, old] of [["upperLeft", "x", x, oldX], ["upperLeft", "y", y, oldY], ["lowerRight", "x", x, oldX], ["lowerRight", "y", y, oldY]])
          nativeListObject(bounds.get(corner)).set(coordinate, NativeJsonDomValue.create(number2(nativeListObject(previous.get(corner)).get(coordinate)) + value3 - old, nativeJsonDomTypes.double, void 0, node3.hashContext));
        node3.set("bounds", bounds);
      }
      if (!original.containsKey("position"))
        node3.remove("position");
    }
  }
  for (const property7 of ["incoming", "outgoing"]) {
    const references2 = node3.get(property7);
    if (!(references2 instanceof NativeJsonDomArray))
      continue;
    const old = original?.get(property7), previousReferences = old instanceof NativeJsonDomArray ? old : null;
    for (const reference of objects9(references2)) {
      let previousReference = null;
      if (previousReferences !== null) {
        for (const item3 of objects9(previousReferences))
          if (readNativeDesignerGraphIdentity(item3) === readNativeDesignerGraphIdentity(reference)) {
            previousReference = item3;
            break;
          }
      }
      let referenceAliases = names3;
      if (previousReference !== null)
        referenceAliases = aliases3(previousReference);
      else if (previousReferences !== null && previousReferences.count > 0) {
        let found = false;
        for (const first2 of objects9(previousReferences)) {
          referenceAliases = aliases3(first2);
          found = true;
          break;
        }
        if (!found)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no elements");
      }
      restoreIdentity(reference, referenceAliases);
    }
  }
  for (const property7 of ["source", "target"]) {
    const reference = node3.get(property7);
    if (reference instanceof NativeJsonDomObject) {
      const previousReference = original?.get(property7);
      restoreIdentity(reference, previousReference instanceof NativeJsonDomObject ? aliases3(previousReference) : names3);
    }
  }
  const children3 = node3.get("children");
  if (children3 instanceof NativeJsonDomArray) {
    for (const child2 of objects9(children3))
      restore(child2, originals, defaultAliases);
    if (original?.containsKey("childshapes") === true) {
      node3.set("childshapes", children3.deepClone());
      if (!original.containsKey("children"))
        node3.remove("children");
    }
  }
}
function nativeDesignerGraphToClientShapes(graph, originals, serialization) {
  const nodes2 = serialization.DeserializeAIJsonArray(graph.getProperty("nodes")), old = serialization.DeserializeAIJsonArray(originals), indexed = serialization.ToObjectDictionaryOrdinal(flatten2(old), readNativeDesignerGraphIdentity);
  let defaultAliases = ["id", "resourceid"];
  for (const node3 of objects9(old)) {
    const candidate2 = aliases3(node3);
    if (candidate2.length > 0) {
      defaultAliases = candidate2;
      break;
    }
  }
  for (const node3 of objects9(nodes2))
    restore(node3, indexed, defaultAliases);
  return serialization.SerializeAIJsonArrayToElement(nodes2);
}

// dist/core/domains/designer/native-workflow-designer-node-configuration-result.js
function index2(value3, nodes2) {
  if (!(value3 instanceof NativeJsonDomObject))
    return;
  const id11 = value3.get("resourceid")?.toString() ?? value3.get("id")?.toString() ?? null;
  if (id11 !== null && value3.get("stencil") instanceof NativeJsonDomObject)
    nodes2.set(id11, value3);
  for (const field3 of ["childshapes", "children"]) {
    const children3 = value3.get(field3);
    if (children3 instanceof NativeJsonDomArray)
      for (const child2 of children3)
        index2(child2, nodes2);
  }
}
var parse3 = (value3, hash) => NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hash);
function projectNativeDesignerNodeConfigurationResult(state2, applied, hash) {
  const result3 = new NativeJsonDomArray([], void 0, hash), changes = nativeListObject(state2).Changes;
  if (changes === null || changes.valueKind !== "Array")
    return result3;
  const baseline = /* @__PURE__ */ new Map();
  if (state2.Original !== null)
    index2(parse3(state2.Original, hash), baseline);
  for (const change of changes.enumerateArray()) {
    if (change.getProperty("op").getString() !== "upsert")
      continue;
    const kind3 = change.getProperty("target").getProperty("kind").getString();
    if (kind3 !== "flow" && kind3 !== "node" && kind3 !== "sequenceFlow")
      continue;
    const nodes2 = /* @__PURE__ */ new Map(), changeValue = parse3(change.getProperty("value"), hash);
    index2(changeValue, nodes2);
    if (kind3 === "node" && nodes2.size === 0 && changeValue instanceof NativeJsonDomObject) {
      const updated = changeValue.get("properties");
      if (updated instanceof NativeJsonDomObject) {
        const targetId7 = change.getProperty("target").tryGetProperty("id"), nodeId = targetId7?.getString();
        if (nodeId != null && baseline.has(nodeId)) {
          const node3 = baseline.get(nodeId).deepClone().asObject();
          node3.set("properties", updated.deepClone());
          nodes2.set(nodeId, node3);
        }
      }
    }
    for (const [id11, node3] of nodes2) {
      const type3 = node3.get("stencil")?.get("id")?.toString() ?? null;
      if (type3 === null)
        continue;
      const before = baseline.get(id11), props = node3.get("properties"), originalProps = before?.get("properties"), properties3 = props instanceof NativeJsonDomObject ? props : new NativeJsonDomObject([], void 0, hash), originalProperties = originalProps instanceof NativeJsonDomObject ? originalProps : new NativeJsonDomObject([], void 0, hash), changedProperties = new NativeJsonDomObject([], void 0, hash);
      for (const [name, value3] of properties3)
        if (!originalProperties.containsKey(name) || !NativeJsonDomNode.deepEquals(originalProperties.get(name), value3))
          changedProperties.set(name, value3?.deepClone() ?? null);
      const removedProperties = new NativeJsonDomArray([], void 0, hash);
      for (const [name] of originalProperties)
        if (!properties3.containsKey(name))
          removedProperties.add(NativeJsonDomValue.create(name, nativeJsonDomTypes.string, void 0, hash));
      if (before !== void 0 && changedProperties.count === 0 && removedProperties.count === 0)
        continue;
      result3.add(new NativeJsonDomObject([
        ["id", NativeJsonDomValue.create(id11, nativeJsonDomTypes.string, void 0, hash)],
        ["type", NativeJsonDomValue.create(type3, nativeJsonDomTypes.string, void 0, hash)],
        ["name", properties3.get("name")?.deepClone() ?? null],
        ["changeKind", NativeJsonDomValue.create(before === void 0 ? "added" : "updated", nativeJsonDomTypes.string, void 0, hash)],
        ["changedProperties", changedProperties],
        ["removedProperties", removedProperties],
        ["evidence", NativeJsonDomValue.create(applied ? "artifact_applied" : "artifact_no_change", nativeJsonDomTypes.string, void 0, hash)],
        ["runtimeVerified", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean, void 0, hash)]
      ], void 0, hash));
    }
  }
  return result3;
}

// dist/core/domains/designer/native-workflow-designer-operation-models.js
var text40 = { kind: "string" };
var element17 = { kind: "json-element", nullable: true };
var int6 = { kind: "int32" };
var NativeDesignerObjectAddress = class {
  Kind;
  Id;
  FormId;
  VariableGroup;
  constructor(Kind, Id = null, FormId = null, VariableGroup = null) {
    this.Kind = Kind;
    this.Id = Id;
    this.FormId = FormId;
    this.VariableGroup = VariableGroup;
  }
};
var nativeDesignerObjectAddressJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DesignerObjectAddress", constructorParameters: true, members: [
  { name: "Kind", jsonName: "kind", type: text40 },
  ...[["Id", "id"], ["FormId", "formID"], ["VariableGroup", "variableGroup"]].map(([name, jsonName]) => ({ name, jsonName, type: text40, ignore: "null" }))
] };
function equalNativeDesignerObjectAddresses(left, right) {
  return left === right || left !== null && right !== null && left.Kind === right.Kind && left.Id === right.Id && left.FormId === right.FormId && left.VariableGroup === right.VariableGroup;
}
var nativeDesignerVariableMutationJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DesignerVariableMutation", constructorParameters: true, members: [
  ...[["Operation", "operation"], ["VariableGroup", "variableGroup"], ["Id", "id"]].map(([name, jsonName]) => ({ name, jsonName, type: text40 })),
  { name: "Value", jsonName: "value", type: element17 },
  { name: "UnsetPaths", jsonName: "unsetPaths", type: { kind: "array", element: text40, clrArray: true } }
] };
var nativeDesignerGraphValidationResultJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DesignerGraphValidationResult", constructorParameters: true, members: [
  { name: "ExecutionReady", type: { kind: "boolean", nullable: true } },
  { name: "Warnings", type: { kind: "array", element: text40, collection: "System.Collections.Generic.IReadOnlyList`1" } }
] };
var nativeDesignerChildArtifactContextJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DesignerChildArtifactContext", constructorParameters: true, members: [
  ...["AgentType", "ArtifactType", "TargetKey"].map((name) => ({ name, type: text40 })),
  { name: "DraftVersion", type: element17 },
  { name: "OriginalDefinition", type: { kind: "json-element" } },
  ...["FormId", "ControlType"].map((name) => ({ name, type: text40 })),
  { name: "ControlOnly", type: { kind: "boolean" } },
  { name: "ReplacementType", type: text40 },
  { name: "ApprovedRequest", type: text40, defaultValue: "" }
] };
var nativeWorkflowVariableDraftWarningJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.WorkflowVariableDraftWarning", constructorParameters: true, members: [
  ...[["Code", "code"], ["Message", "message"], ["Path", "path"], ["VariableGroup", "variableGroup"], ["Id", "id"], ["Name", "name"], ["ListrefId", "listrefId"]].map(([name, jsonName]) => ({ name, jsonName, type: text40 }))
] };
var nativeWorkflowVariableDraftValidationResultJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.WorkflowVariableDraftValidationResult", constructorParameters: true, members: [
  { name: "Errors", type: { kind: "array", element: text40, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "Warnings", type: { kind: "array", element: nativeWorkflowVariableDraftWarningJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } }
] };
var nativeDesignerOperationStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DesignerOperationState", members: [
  { name: "SchemaVersion", type: int6, defaultValue: 2 },
  { name: "Operation", type: text40, required: true },
  { name: "Phase", type: text40, required: true },
  { name: "Target", type: nativeDesignerObjectAddressJsonType },
  ...["Requirement", "ReplacementType", "FormName"].map((name) => ({ name, type: text40 })),
  { name: "FormType", type: { kind: "int32", nullable: true } },
  { name: "SourceId", type: text40 },
  { name: "Child", type: nativeDesignerChildArtifactContextJsonType },
  { name: "CompletionSummary", type: text40 },
  { name: "GraphValidation", type: nativeDesignerGraphValidationResultJsonType },
  { name: "Original", type: element17 },
  { name: "Changes", type: element17 },
  { name: "Candidate", type: nativeFormulaWorkflowFrameJsonType },
  { name: "Receipt", type: element17 },
  { name: "Mutations", type: { kind: "array", element: nativeDesignerVariableMutationJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [] },
  { name: "VariableTargets", type: { kind: "array", element: nativeDesignerObjectAddressJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [] },
  { name: "Variables", type: element17 },
  { name: "VariableWarnings", type: { kind: "array", element: nativeWorkflowVariableDraftWarningJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [] },
  ...["Offset", "Page", "RecoveryAttempt"].map((name) => ({ name, type: int6 })),
  { name: "Cursors", type: { kind: "array", element: text40, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [] },
  { name: "ReadRevision", type: text40, ignore: "null" },
  { name: "RebasedControlPatch", type: { kind: "boolean" }, ignore: "default" }
] };
var NativeDesignerOperationState = class _NativeDesignerOperationState {
  constructor(values3) {
    Object.assign(this, {
      SchemaVersion: 2,
      Target: null,
      Requirement: null,
      ReplacementType: null,
      FormName: null,
      FormType: null,
      SourceId: null,
      Child: null,
      CompletionSummary: null,
      GraphValidation: null,
      Original: null,
      Changes: null,
      Candidate: null,
      Receipt: null,
      Mutations: [],
      VariableTargets: [],
      Variables: null,
      VariableWarnings: [],
      Offset: 0,
      Page: 0,
      RecoveryAttempt: 0,
      Cursors: [],
      ReadRevision: null,
      RebasedControlPatch: false
    }, values3);
  }
  With(patch) {
    return new _NativeDesignerOperationState({ ...this, ...patch });
  }
};

// dist/core/domains/designer/native-workflow-designer-business-schemas.js
var NativeDesignerBusinessSchemas = class {
  hash;
  constructor(hash) {
    this.hash = hash;
  }
  String(value3) {
    return NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, this.hash);
  }
  Strings(values3) {
    return new NativeJsonDomArray(values3.map((value3) => this.String(value3)), void 0, this.hash);
  }
  Text() {
    return new NativeJsonDomObject([["type", this.String("string")], ["minLength", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32, void 0, this.hash)]], void 0, this.hash);
  }
  Constant(value3) {
    return new NativeJsonDomObject([["const", this.String(value3)]], void 0, this.hash);
  }
  Envelope(properties3, required12) {
    return new NativeJsonDomObject([["type", this.String("object")], ["additionalProperties", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean, void 0, this.hash)], ["properties", properties3], ["required", this.Strings(required12)]], void 0, this.hash);
  }
  Target(kind3) {
    return this.Envelope(new NativeJsonDomObject([["kind", this.Constant(kind3)]], void 0, this.hash), ["kind"]);
  }
  For(action2) {
    if (action2 === "designer_edit") {
      const branches = new NativeJsonDomArray([], void 0, this.hash);
      for (const kind3 of ["control", "form", "flow", "node", "sequenceFlow"]) {
        const target6 = this.Target(kind3);
        if (kind3 !== "flow") {
          nativeListObject(target6.get("properties")).set("id", this.Text());
          nativeListObject(target6.get("required")).asArray().add(this.String("id"));
        }
        if (kind3 === "control") {
          nativeListObject(target6.get("properties")).set("formID", this.Text());
          nativeListObject(target6.get("required")).asArray().add(this.String("formID"));
        }
        branches.add(target6);
      }
      const schema4 = this.Envelope(new NativeJsonDomObject([["target", new NativeJsonDomObject([["oneOf", branches]], void 0, this.hash)], ["requirement", this.Text()], ["replacementType", this.Text()]], void 0, this.hash), ["target", "requirement"]);
      schema4.set("if", new NativeJsonDomObject([["required", this.Strings(["replacementType"])]], void 0, this.hash));
      schema4.set("then", new NativeJsonDomObject([["properties", new NativeJsonDomObject([["target", new NativeJsonDomObject([["properties", new NativeJsonDomObject([["kind", this.Constant("control")]], void 0, this.hash)]], void 0, this.hash)]], void 0, this.hash)]], void 0, this.hash));
      return schema4.toJsonString();
    }
    if (action2 === "designer_manage_form") {
      const branches = new NativeJsonDomArray([], void 0, this.hash);
      for (const operation of ["create", "copy", "delete"]) {
        const properties3 = new NativeJsonDomObject([["operation", this.Constant(operation)]], void 0, this.hash), required12 = ["operation"];
        if (operation === "delete") {
          properties3.set("formID", this.Text());
          required12.push("formID");
        } else {
          properties3.set("formName", this.Text());
          properties3.set("formType", new NativeJsonDomObject([["type", this.String("integer")], ["enum", new NativeJsonDomArray((operation === "create" ? [1, 2, 5] : [2, 5]).map((value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.int32, void 0, this.hash)), void 0, this.hash)]], void 0, this.hash));
          required12.push("formName", "formType");
          if (operation === "create")
            properties3.set("requirement", this.Text());
          else {
            properties3.set("sourceID", this.Text());
            required12.push("sourceID");
          }
        }
        branches.add(this.Envelope(properties3, required12));
      }
      return new NativeJsonDomObject([["oneOf", branches]], void 0, this.hash).toJsonString();
    }
    const mutations = new NativeJsonDomArray([], void 0, this.hash);
    for (const operation of ["create", "update", "delete"]) {
      const properties3 = new NativeJsonDomObject([["operation", this.Constant(operation)], ["id", this.Text()], ["variableGroup", new NativeJsonDomObject([["type", this.String("string")], ["enum", this.Strings(["basic", "listref", "tempVars", "filter"])]], void 0, this.hash)]], void 0, this.hash), required12 = ["operation", "id", "variableGroup"];
      if (operation !== "delete") {
        properties3.set("value", new NativeJsonDomObject([["type", this.String("object")]], void 0, this.hash));
        required12.push("value");
        properties3.set("unsetPaths", new NativeJsonDomObject([["type", this.String("array")], ["items", this.Text()]], void 0, this.hash));
      }
      mutations.add(this.Envelope(properties3, required12));
    }
    return this.Envelope(new NativeJsonDomObject([["operations", new NativeJsonDomObject([["type", this.String("array")], ["minItems", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32, void 0, this.hash)], ["maxItems", NativeJsonDomValue.create(100, nativeJsonDomTypes.int32, void 0, this.hash)], ["items", new NativeJsonDomObject([["oneOf", mutations]], void 0, this.hash)]], void 0, this.hash)]], void 0, this.hash), ["operations"]).toJsonString();
  }
  static ReadString(value3, property7) {
    const field3 = value3.tryGetProperty(property7), text58 = field3?.valueKind === "String" ? field3.getString() : "";
    return [!isBuilderWhitespace(text58), text58];
  }
  static ValidTarget(target6) {
    if (target6.valueKind !== "Object")
      return false;
    const [valid, kind3] = this.ReadString(target6, "kind");
    if (!valid)
      return false;
    const keys = kind3 === "flow" ? ["kind"] : kind3 === "control" ? ["kind", "id", "formID"] : ["form", "node", "sequenceFlow"].includes(kind3) ? ["kind", "id"] : [];
    if (keys.length === 0)
      return false;
    let count5 = 0;
    for (const _property of target6.enumerateObject())
      count5++;
    return count5 === keys.length && keys.every((key2) => this.ReadString(target6, key2)[0]);
  }
  static ValidMutations(source3) {
    if (source3.valueKind !== "Array")
      return false;
    const length2 = source3.getArrayLength();
    if (length2 < 1 || length2 > 100)
      return false;
    for (const item3 of source3.enumerateArray()) {
      if (item3.valueKind !== "Object")
        return false;
      const [operationValid, operation] = this.ReadString(item3, "operation");
      if (!operationValid || !this.ReadString(item3, "id")[0])
        return false;
      const [groupValid, group4] = this.ReadString(item3, "variableGroup");
      if (!groupValid || !["basic", "listref", "tempVars", "filter"].includes(group4))
        return false;
      const allowed2 = operation === "delete" ? ["operation", "id", "variableGroup"] : ["operation", "id", "variableGroup", "value", "unsetPaths"];
      for (const property7 of item3.enumerateObject())
        if (!allowed2.includes(property7.name))
          return false;
      if (operation !== "delete" && (!["create", "update"].includes(operation) || item3.tryGetProperty("value")?.valueKind !== "Object"))
        return false;
      const paths3 = item3.tryGetProperty("unsetPaths");
      if (paths3 !== void 0) {
        if (paths3.valueKind !== "Array")
          return false;
        for (const path of paths3.enumerateArray())
          if (path.valueKind !== "String")
            return false;
      }
    }
    return true;
  }
};

// dist/core/domains/designer/native-workflow-designer-sublist-binding-validator.js
var text41 = (value3, property7) => {
  const item3 = value3.valueKind === "Object" ? value3.tryGetProperty(property7) : void 0;
  return item3?.valueKind === "String" ? item3.getString() : null;
};
function validateNativeDesignerSublistBindings(definition2, variables6) {
  const issues = [];
  const visit3 = (control) => {
    if (control.valueKind === "Array") {
      for (const child2 of control.enumerateArray())
        visit3(child2);
      return;
    }
    if (control.valueKind !== "Object")
      return;
    if (text41(control, "type") === "list") {
      const binding3 = text41(control, "binding");
      let variable5 = null;
      for (const item3 of nativeListEnumerable(nativeListObject(variables6).Basic))
        if (nativeListObject(item3).Id === binding3 && item3.Type === "list") {
          variable5 = item3;
          break;
        }
      const value3 = variable5 === null ? null : nativeListObject(variable5).Value, referenceId2 = value3?.valueKind === "String" ? value3.getString() : null;
      let list8 = null;
      for (const item3 of nativeListEnumerable(variables6.ListReferences))
        if (nativeListObject(item3).Id === referenceId2) {
          list8 = item3;
          break;
        }
      if (list8 === null)
        issues.push(`Sublist '${text41(control, "id") ?? ""}' must bind an existing list variable and listref.`);
      else {
        const attrs = control.tryGetProperty("attrs");
        if (attrs?.valueKind === "Object")
          for (const property7 of ["list-fields", "list-variables"]) {
            const fields2 = attrs.tryGetProperty(property7);
            if (fields2?.valueKind === "Array")
              for (const field3 of fields2.enumerateArray()) {
                let declared = null;
                for (const item3 of nativeListEnumerable(list8.Fields))
                  if (nativeListObject(item3).Id === text41(field3, "id")) {
                    declared = item3;
                    break;
                  }
                if (declared === null || declared.Type !== text41(field3, "type"))
                  issues.push(`Sublist field '${text41(field3, "id") ?? ""}' must match a field and type in listref '${list8.Id ?? ""}'.`);
              }
          }
      }
    }
    const form4 = control.tryGetProperty("formdef");
    if (form4 !== void 0)
      visit3(form4);
    const children3 = control.tryGetProperty("children");
    if (children3 !== void 0)
      visit3(children3);
  };
  visit3(definition2);
  return issues;
}

// dist/core/domains/designer/native-workflow-variable-draft-validation.js
function find4(entries2, entry) {
  for (const original of entries2)
    if (original instanceof NativeJsonDomObject && NativeJsonDomNode.deepEquals(original.get("id"), entry.get("id")))
      return original;
  return null;
}
function validateNativeWorkflowVariableDraft(candidate2, baseline, schemaJson, primitives) {
  const hash = primitives.JsonDomHashContext, schema4 = nativeListObject(NativeJsonDomNode.parse(schemaJson, void 0, {}, hash)).asObject();
  allowNativeObjectSchemaAdditionalProperties(schema4);
  const definitions = nativeListObject(schema4.get("$defs")).asObject(), listSchema = nativeListObject(definitions.get("listReference")).deepClone().asObject();
  nativeListObject(listSchema.get("properties")).set("fields", new NativeJsonDomObject([["type", NativeJsonDomValue.create("array", nativeJsonDomTypes.string, void 0, hash)]], void 0, hash));
  const contracts = /* @__PURE__ */ new Map(), current = normalizeNativeWorkflowVariablesForValidation(candidate2, primitives), previous = normalizeNativeWorkflowVariablesForValidation(baseline, primitives), errors = [], warnings = [];
  const evaluate = (value3, contract3) => {
    let compiled = contracts.get(contract3);
    if (compiled === void 0) {
      compiled = compileNativeJsonSchemaRaw(new NativeJsonDomObject([["$defs", definitions.deepClone()], ["allOf", new NativeJsonDomArray([contract3.deepClone()], void 0, hash)]], void 0, hash).toJsonString());
      contracts.set(contract3, compiled);
    }
    return compiled.evaluateHierarchyText(primitives.SerializeDefaultNodeToElement(value3).getRawText());
  };
  const addErrors = (result3, path) => {
    for (const issue4 of new Set(getNativeSchemaLeafIssues(result3)))
      errors.push(path + issue4);
  };
  const check = (entry, original, definition2, path, group4, listrefId = null, overrideSchema = null) => {
    const contract3 = overrideSchema ?? nativeListObject(definitions.get(definition2)).asObject(), strict = evaluate(entry, contract3);
    if (!NativeJsonDomNode.deepEquals(entry, original)) {
      const preserveValue = original !== null && (definition2 === "basicVariable" || definition2 === "listReferenceField") && NativeJsonDomNode.deepEquals(entry.get("type"), original.get("type")) && entry.containsKey("value") === original.containsKey("value") && NativeJsonDomNode.deepEquals(entry.get("value"), original.get("value"));
      addErrors(preserveValue ? evaluate(entry, nativeListObject(definitions.get("variableCore")).asObject()) : strict, path);
    }
    if (strict.valid)
      return;
    const type3 = entry.get("type")?.toString(), metadata5 = (type3 === "metadata" || type3 === "mutiple-metadata") && !evaluate(entry.get("value"), nativeListObject(definitions.get("metadataReference")).asObject()).valid;
    const message2 = metadata5 ? "Metadata category is not configured correctly: value must contain source ('0' or 'app') and a numeric categoryId. Fix before publishing." : "Existing variable configuration does not match the schema. Fix before publishing. " + [...new Set(getNativeSchemaLeafIssues(strict))].slice(0, 4).join("; ");
    warnings.push({ Code: "workflow_variable_existing_invalid", Message: message2, Path: metadata5 ? path + "/value" : path, VariableGroup: group4, Id: entry.get("id")?.toString() ?? "", Name: entry.get("name")?.toString() ?? null, ListrefId: listrefId });
  };
  for (const group4 of ["basic", "listref", "filter", "tempVars"]) {
    const entries2 = current.get(group4);
    if (!(entries2 instanceof NativeJsonDomArray)) {
      errors.push("/" + group4 + ": Variable group must be an array.");
      continue;
    }
    const originals = previous.get(group4);
    if (!(originals instanceof NativeJsonDomArray)) {
      errors.push("/" + group4 + ": Variable group must be an array.");
      continue;
    }
    for (let index3 = 0; index3 < entries2.count; index3++) {
      const entry = entries2.get(index3);
      if (!(entry instanceof NativeJsonDomObject)) {
        errors.push(`/${group4}/${primitives.FormatInt32CurrentCulture(index3)}: Entry must be an object.`);
        continue;
      }
      const original = find4(originals, entry), path = "/" + group4 + "/" + primitives.FormatInt32CurrentCulture(index3);
      if (group4 !== "listref") {
        check(entry, original, group4 === "basic" ? "basicVariable" : "idReference", path, group4);
        continue;
      }
      check(entry, original, "listReference", path, group4, null, listSchema);
      const fields2 = entry.get("fields");
      if (!(fields2 instanceof NativeJsonDomArray))
        continue;
      const old = original?.get("fields"), originalFields = old instanceof NativeJsonDomArray ? old : new NativeJsonDomArray([], void 0, hash);
      for (let fieldIndex = 0; fieldIndex < fields2.count; fieldIndex++) {
        const field3 = fields2.get(fieldIndex);
        if (!(field3 instanceof NativeJsonDomObject)) {
          errors.push(path + "/fields/" + primitives.FormatInt32CurrentCulture(fieldIndex) + ": Field must be an object.");
          continue;
        }
        check(field3, find4(originalFields, field3), "listReferenceField", path + "/fields/" + primitives.FormatInt32CurrentCulture(fieldIndex), group4, nativeListObject(entry.get("id")).getValue(nativeJsonDomTypes.string));
      }
    }
  }
  return { Errors: errors, Warnings: warnings };
}

// dist/core/domains/workflow/native-workflow-node-outcome-validation.js
var text42 = (value3) => value3?.getValue(nativeJsonDomTypes.string) ?? null;
function isNativeWorkflowTaskOutcomeValidationCondition(condition, taskId, expected2) {
  if (text42(nativeListObject(condition).get("op")) !== "s.=" || text42(condition.get("group")) !== "string")
    return false;
  const leftValue = condition.get("left");
  if (!(leftValue instanceof NativeJsonDomValue))
    return false;
  const left = leftValue.tryGetValue(nativeJsonDomTypes.string);
  if (!left.success)
    return false;
  const rightValue = condition.get("right");
  if (!(rightValue instanceof NativeJsonDomValue))
    return false;
  const right = rightValue.tryGetValue(nativeJsonDomTypes.string);
  if (!right.success)
    return false;
  return matchesTaskOutcome(left.value, right.value, taskId, expected2);
}
function validateNativeWorkflowTaskOutcomeFlows(nodes2, flows, aliases4, errors, primitives) {
  for (const task2 of filterSequence(nodes2, (node3) => ["CandidateTask", "MultiAssignmentTask"].includes(readNativeWorkflowNodeStencil(nativeListObject(node3))))) {
    const taskId = nativeListObject(nativeListObject(task2).get("id")).getValue(nativeJsonDomTypes.string), taskType = text42(nativeListObject(task2).get("properties")?.get("tasktype") ?? null) ?? text42(nativeListObject(task2).get("properties")?.get("tasktype ") ?? null);
    if (taskType !== "approve" && taskType !== "complete")
      continue;
    const outgoing = [...filterSequence(flows, (flow) => text42(nativeListObject(flow).get("source")?.get("id") ?? null) === taskId)];
    for (const flow of outgoing) {
      const flowId = nativeListObject(nativeListObject(flow).get("id")).getValue(nativeJsonDomTypes.string), value3 = nativeListObject(flow).get("properties")?.get("conditioninfo"), conditions = value3 instanceof NativeJsonDomArray ? value3 : new NativeJsonDomArray([], void 0, nativeListObject(flow).hashContext), declared = readNativeWorkflowTaskOutcomeCondition(conditions, primitives);
      if (taskType === "approve" && outgoing.length === 1 && declared === null && conditions.count === 0)
        continue;
      const compatible2 = taskType === "approve" ? declared === "Approved" || declared === "Rejected" : declared === "Completed";
      if (compatible2 && anyNativeListSequence(filterSequence(conditions, (condition) => condition instanceof NativeJsonDomObject), (condition) => isNativeWorkflowTaskOutcomeValidationCondition(condition, taskId, declared)))
        continue;
      const taskAlias = primitives.GetValueOrDefault(aliases4, taskId, taskId), flowAlias = primitives.GetValueOrDefault(aliases4, flowId, flowId);
      nativeListObject(errors).push(`Outgoing SequenceFlow '${flowAlias}' from ${readNativeWorkflowNodeStencil(nativeListObject(task2))} '${taskAlias}' with tasktype '${taskType}' must contain an s.=/string condition comparing that task's Outcome with the explicit business taskOutcome ` + (taskType === "approve" ? "Approved or Rejected." : "Completed."));
    }
  }
}
function nativeWorkflowNormalEndBehaviorKey(node3) {
  const value3 = nativeListObject(node3).get("properties"), properties3 = value3 instanceof NativeJsonDomObject ? value3 : new NativeJsonDomObject([], void 0, node3.hashContext), behavior2 = new NativeJsonDomObject([], void 0, node3.hashContext);
  const ordered2 = [...properties3].filter(([name]) => name !== "documentation").sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0);
  for (const [name, child2] of ordered2)
    behavior2.set(name, child2?.deepClone() ?? null);
  return behavior2.toJsonString();
}
function validateNativeWorkflowEquivalentNormalEndNodes(nodes2, aliases4, errors, primitives) {
  const groups = /* @__PURE__ */ new Map();
  for (const node3 of filterSequence(nodes2, (node4) => readNativeWorkflowNodeStencil(nativeListObject(node4)) === "EndNoneEvent")) {
    const key2 = nativeWorkflowNormalEndBehaviorKey(nativeListObject(node3)), group4 = groups.get(key2);
    if (group4 === void 0)
      groups.set(key2, [node3]);
    else
      group4.push(node3);
  }
  for (const group4 of groups.values()) {
    if (group4.length <= 1)
      continue;
    const aliasesInGroup = [...mapNativeListSequence(mapNativeListSequence(group4, (node3) => text42(nativeListObject(node3).get("id")) ?? ""), (nodeId) => primitives.GetValueOrDefault(aliases4, nodeId, nodeId))].sort((left, right) => left < right ? -1 : left > right ? 1 : 0);
    nativeListObject(errors).push(`Equivalent normal end nodes '${aliasesInGroup.join("', '")}' are redundant. Route their incoming SequenceFlows to one shared EndNoneEvent and remove the other end nodes.`);
  }
}

// dist/core/domains/workflow/native-workflow-node-task-validation.js
function readNativeWorkflowValidationStringValue(node3) {
  const value3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
  return value3?.success ? value3.value : null;
}
function validateNativeWorkflowMailTaskRequiredEmailFields(alias2, stencil3, properties3, errors) {
  if (stencil3 !== "MailTask")
    return;
  for (const name of ["to", "subject", "html"])
    if (isBuilderWhitespace(readNativeWorkflowValidationStringValue(nativeListObject(properties3).get(name)) ?? ""))
      nativeListObject(errors).push(`Element '${alias2}': MailTask property '${name}' must be non-empty.`);
}
function validateNativeWorkflowUserTaskAssignments(alias2, stencil3, properties3, errors, primitives) {
  if (stencil3 !== "CandidateTask" && stencil3 !== "MultiAssignmentTask")
    return;
  const assignments = nativeListObject(properties3).get("usertaskassignment");
  if (!(assignments instanceof NativeJsonDomArray)) {
    if (stencil3 === "CandidateTask")
      nativeListObject(errors).push(`Element '${alias2}': CandidateTask requires a non-empty eligible candidate pool in 'usertaskassignment'.`);
    return;
  }
  if (stencil3 === "CandidateTask" && assignments.count === 0) {
    nativeListObject(errors).push(`Element '${alias2}': CandidateTask requires a non-empty eligible candidate pool in 'usertaskassignment'.`);
    return;
  }
  validateNativeWorkflowTaskAssignments(alias2, "usertaskassignment", assignments, errors, primitives);
}
function validateNativeWorkflowTaskAssignments(alias2, path, assignments, errors, primitives) {
  for (let index3 = 0; index3 < nativeListObject(assignments).count; index3++) {
    const assignment = assignments.get(index3);
    if (!(assignment instanceof NativeJsonDomObject)) {
      nativeListObject(errors).push(`Element '${alias2}': ${path}[${primitives.FormatInt32CurrentCulture(index3)}] must be an object.`);
      continue;
    }
    const type3 = readNativeWorkflowValidationStringValue(assignment.get("type")), method = readNativeWorkflowValidationStringValue(assignment.get("method")), value3 = readNativeWorkflowValidationStringValue(assignment.get("value")), title = readNativeWorkflowValidationStringValue(assignment.get("title")), position = readNativeWorkflowValidationStringValue(assignment.get("position"));
    if (type3 !== "user" && type3 !== "position") {
      nativeListObject(errors).push(`Element '${alias2}': ${path}[${primitives.FormatInt32CurrentCulture(index3)}].type must be 'user' or 'position'.`);
      continue;
    }
    const validMethod = type3 === "user" ? method === "direct" || method === "expression" : ["position", "positionorg", "positionorgexpr", "positionloc", "positionlocexpr"].includes(method);
    if (!validMethod) {
      nativeListObject(errors).push(`Element '${alias2}': ${path}[${primitives.FormatInt32CurrentCulture(index3)}] has invalid type/method combination '${type3}/${method ?? "<missing>"}'.`);
      continue;
    }
    if (isBuilderWhitespace(title ?? ""))
      nativeListObject(errors).push(`Element '${alias2}': ${path}[${primitives.FormatInt32CurrentCulture(index3)}].title must be populated.`);
    if (type3 === "user" && method === "expression" && isBuilderWhitespace(value3 ?? ""))
      nativeListObject(errors).push(`Element '${alias2}': expression assignment path '${path}[${primitives.FormatInt32CurrentCulture(index3)}].value' must be populated through workflow_nodes_delegate_expression.`);
    else if (type3 === "user" && method === "direct" && (isBuilderWhitespace(value3 ?? "") || !primitives.AllAsciiDigits(value3)))
      nativeListObject(errors).push(`Element '${alias2}': direct assignment path '${path}[${primitives.FormatInt32CurrentCulture(index3)}].value' must contain a user ID made only of decimal digits.`);
    else if (type3 === "position" && (isBuilderWhitespace(position ?? "") || !primitives.AllAsciiDigits(position)))
      nativeListObject(errors).push(`Element '${alias2}': position assignment path '${path}[${primitives.FormatInt32CurrentCulture(index3)}].position' must contain a position ID made only of decimal digits.`);
    else if (type3 === "position" && (method === "positionorg" || method === "positionloc") && (isBuilderWhitespace(value3 ?? "") || !primitives.AllAsciiDigits(value3))) {
      const resourceType = method === "positionorg" ? "organization" : "location";
      nativeListObject(errors).push(`Element '${alias2}': fixed position assignment method '${method}' requires '${path}[${primitives.FormatInt32CurrentCulture(index3)}].value' to contain a ${resourceType} ID made only of decimal digits.`);
    } else if (type3 === "position" && (method === "positionorgexpr" || method === "positionlocexpr") && isBuilderWhitespace(value3 ?? ""))
      nativeListObject(errors).push(`Element '${alias2}': position assignment method '${method}' requires '${path}[${primitives.FormatInt32CurrentCulture(index3)}].value'.`);
  }
}
function validateNativeWorkflowTaskDueDate(alias2, stencil3, properties3, errors) {
  if (stencil3 !== "CandidateTask" && stencil3 !== "MultiAssignmentTask" || readNativeWorkflowValidationStringValue(nativeListObject(properties3).get("duedatetype")) !== "express")
    return;
  if (isBuilderWhitespace(readNativeWorkflowValidationStringValue(properties3.get("duedateexpress")) ?? ""))
    nativeListObject(errors).push(`Element '${alias2}': duedateexpress must be populated through workflow_nodes_delegate_expression when duedatetype is 'express'.`);
}
function validateNativeWorkflowNodeGuidFields(alias2, properties3, contract3, errors, primitives) {
  const document = new NativeJsonElement(nativeListObject(properties3).toJsonString()), seen = /* @__PURE__ */ new Set(), paths3 = /* @__PURE__ */ new Set();
  for (const property7 of nativeListObject(nativeListObject(contract3).Properties).values())
    for (const path of nativeListEnumerable(nativeListObject(property7).GuidPaths)) {
      if (paths3.has(path))
        continue;
      paths3.add(path);
      for (const value3 of resolveNativeWorkflowSchemaPathValues(document, path, primitives)) {
        const id11 = value3.valueKind === "String" ? parseNativeGuidExact(value3.getString(), "D") : null;
        if (id11 === null || id11 === "00000000-0000-0000-0000-000000000000")
          nativeListObject(errors).push(`Element '${alias2}': GUID path '${path}' must contain a non-zero GUID.`);
        else if (seen.has(id11))
          nativeListObject(errors).push(`Element '${alias2}': GUID values at Schema-marked paths must be unique; duplicate '${id11}'.`);
        else
          seen.add(id11);
      }
    }
}
function validateNativeWorkflowTaskNotifyRules(alias2, stencil3, properties3, errors, primitives) {
  if (stencil3 !== "MultiAssignmentTask")
    return;
  const rules3 = nativeListObject(properties3).get("notifyrules");
  if (!(rules3 instanceof NativeJsonDomArray))
    return;
  const taskType = readNativeWorkflowValidationStringValue(properties3.get("tasktype"));
  for (let index3 = 0; index3 < rules3.count; index3++) {
    const rule2 = rules3.get(index3);
    if (!(rule2 instanceof NativeJsonDomObject))
      continue;
    const prefix4 = `Element '${alias2}': notifyrules[${primitives.FormatInt32CurrentCulture(index3)}]`, actionType = readNativeWorkflowValidationStringValue(rule2.get("actiontype")), configured = rule2.get("actiondate"), relative = configured instanceof NativeJsonDomObject ? readNativeWorkflowValidationStringValue(configured.get("relative")) : null, actionDate = rule2.get("actiondate");
    if (!(actionDate instanceof NativeJsonDomObject) || relative !== "0" && relative !== "-1" && relative !== "1")
      nativeListObject(errors).push(`${prefix4}.actiondate.relative must be '0', '-1', or '1'.`);
    else if (relative !== "0") {
      const offset = readNativeWorkflowValidationStringValue(actionDate.get("value"));
      const parsed = offset !== null && offset.length > 0 ? primitives.TryParseDecimalCurrentCulture(offset) : null;
      if (parsed === null || compareNativeJsonDecimal(parsed, new NativeJsonDecimalValue(0n)) <= 0 || !["day", "hour", "minute"].includes(readNativeWorkflowValidationStringValue(actionDate.get("type"))))
        nativeListObject(errors).push(`${prefix4}.actiondate requires a positive value and day/hour/minute type for relative offsets.`);
    }
    if (actionType === "1") {
      for (const field3 of ["from", "subject", "content"])
        if (isBuilderWhitespace(readNativeWorkflowValidationStringValue(rule2.get(field3)) ?? ""))
          nativeListObject(errors).push(`${prefix4}.${field3} must be populated for a reminder action.`);
      const recipients = rule2.get("to");
      if (!(recipients instanceof NativeJsonDomArray) || recipients.count === 0)
        nativeListObject(errors).push(`${prefix4}.to must contain at least one recipient for a reminder action.`);
      else
        validateNativeWorkflowTaskAssignments(alias2, `notifyrules[${primitives.FormatInt32CurrentCulture(index3)}].to`, recipients, errors, primitives);
    } else if (actionType === "0") {
      const outcome = readNativeWorkflowValidationStringValue(rule2.get("content")), allowed2 = taskType === "complete" ? ["Completed"] : ["Approved", "Rejected"];
      if (outcome === null || !allowed2.includes(outcome))
        nativeListObject(errors).push(`${prefix4}.content must be one of ${allowed2.join(", ")} for automatic processing.`);
    } else
      nativeListObject(errors).push(`${prefix4}.actiontype must be '0' or '1'.`);
  }
}

// dist/core/domains/workflow/native-workflow-node-topology-validation.js
var text43 = (value3) => value3?.getValue(nativeJsonDomTypes.string) ?? null;
var connectionIdentityNode = (flow, side) => nativeListObject(flow).get(side)?.get("id") ?? null;
var id3 = (value3) => nativeListObject(nativeListObject(value3).get("id")).getValue(nativeJsonDomTypes.string);
var type2 = (value3) => readNativeWorkflowNodeStencil(nativeListObject(value3));
function* descendantsNativeWorkflowValidationElements(elements2) {
  for (const element18 of nativeListObject(elements2)) {
    yield element18;
    const children3 = nativeListObject(element18).get("children");
    if (children3 instanceof NativeJsonDomArray)
      yield* descendantsNativeWorkflowValidationElements(filterSequence(children3, (value3) => value3 instanceof NativeJsonDomObject));
  }
}
function isNativeWorkflowLoopBodyOutgoingFlow(node3, nodeId, flowId) {
  if (type2(node3) !== "LoopBody")
    return false;
  const children3 = node3.get("children");
  return children3 instanceof NativeJsonDomArray && anyNativeListSequence(filterSequence(children3, (value3) => value3 instanceof NativeJsonDomObject), (value3) => {
    const child2 = value3;
    return type2(child2) === "SequenceFlow" && text43(child2.get("id")) === flowId && text43(connectionIdentityNode(child2, "source")) === nodeId && text43(child2.get("source")?.get("port") ?? null) === "start";
  });
}
function validateNativeWorkflowContentListSelections(nodes2, aliases4, errors, primitives) {
  for (const node3 of filterSequence(nodes2, (item3) => type2(item3) === "ContentList")) {
    const properties3 = nativeListObject(node3).get("properties")?.asObject() ?? new NativeJsonDomObject([], void 0, nativeListObject(node3).hashContext), operation = text43(properties3.get("type"));
    if (operation !== "edit" && operation !== "remove")
      continue;
    const wheres = properties3.get("wheres");
    if (wheres instanceof NativeJsonDomArray && wheres.count > 0)
      continue;
    const nodeId = text43(nativeListObject(node3).get("id")) ?? "", alias2 = primitives.GetValueOrDefault(aliases4, nodeId, nodeId);
    nativeListObject(errors).push(`ContentList '${alias2}' with operation '${operation}' requires at least one wheres condition configured through data_filter_configure.`);
  }
}
function validateNativeWorkflowLoopTopology(nodes2, aliases4, errors, primitives) {
  const loops = [...filterSequence(nodes2, (node3) => type2(node3) === "Loop")], bodies = [...filterSequence(nodes2, (node3) => type2(node3) === "LoopBody")], bodiesById = primitives.ToDictionaryOrdinal(bodies, (body2) => text43(nativeListObject(body2).get("id")) ?? ""), referencedBodyIds = /* @__PURE__ */ new Map();
  for (const loop of loops) {
    const loopId = text43(nativeListObject(loop).get("id")) ?? "", loopAlias = primitives.GetValueOrDefault(aliases4, loopId, loopId), bodyRef = readNativeWorkflowValidationStringValue(nativeListObject(loop).get("bodyRef"));
    if (isBuilderWhitespace(bodyRef ?? "") || !bodiesById.has(bodyRef)) {
      nativeListObject(errors).push(`Loop '${loopAlias}' bodyRef must reference a top-level LoopBody node.`);
      continue;
    }
    if (referencedBodyIds.has(bodyRef)) {
      const existingLoop = referencedBodyIds.get(bodyRef), bodyAlias = primitives.GetValueOrDefault(aliases4, bodyRef, bodyRef);
      nativeListObject(errors).push(`LoopBody '${bodyAlias}' is referenced by both Loop '${existingLoop}' and Loop '${loopAlias}'. Each LoopBody may be paired with exactly one Loop.`);
    } else
      referencedBodyIds.set(bodyRef, loopAlias);
  }
  for (const body2 of bodies) {
    const bodyId = text43(nativeListObject(body2).get("id")) ?? "", bodyAlias = primitives.GetValueOrDefault(aliases4, bodyId, bodyId);
    if (!referencedBodyIds.has(bodyId))
      nativeListObject(errors).push(`LoopBody '${bodyAlias}' must be referenced by exactly one Loop.bodyRef.`);
    const value3 = nativeListObject(body2).get("children"), children3 = value3 instanceof NativeJsonDomArray ? value3 : new NativeJsonDomArray([], void 0, nativeListObject(body2).hashContext), childElements = [...filterSequence(children3, (item3) => item3 instanceof NativeJsonDomObject)], childNodes = childElements.filter((child2) => type2(child2) !== "SequenceFlow"), childFlows = childElements.filter((child2) => type2(child2) === "SequenceFlow");
    if (childNodes.length === 0)
      nativeListObject(errors).push(`LoopBody '${bodyAlias}' must contain at least one child business node.`);
    for (const child2 of descendantsNativeWorkflowValidationElements(childElements)) {
      const childType = type2(child2);
      if (childType === "StartNoneEvent")
        nativeListObject(errors).push(`LoopBody '${bodyAlias}' children must not contain StartNoneEvent; the LoopBody is the entry node.`);
      if (childType === "Loop" || childType === "LoopBody")
        nativeListObject(errors).push(`LoopBody '${bodyAlias}' children must not contain nested ${childType} nodes.`);
    }
    if (childNodes.length > 0 && !childFlows.some((flow) => text43(connectionIdentityNode(flow, "source")) === bodyId && childNodes.some((node3) => text43(node3.get("id")) === text43(connectionIdentityNode(flow, "target")))))
      nativeListObject(errors).push(`LoopBody '${bodyAlias}' must start its child workflow with a SequenceFlow from the LoopBody to a child business node.`);
    validateNativeWorkflowConnectors(childNodes, childFlows, aliases4, errors, primitives);
    for (const flow of filterSequence(childFlows, (flow2) => text43(connectionIdentityNode(flow2, "source")) === bodyId && text43(nativeListObject(flow2).get("source")?.get("port") ?? null) !== "start")) {
      const flowId = text43(nativeListObject(flow).get("id")) ?? "", flowAlias = primitives.GetValueOrDefault(aliases4, flowId, flowId);
      nativeListObject(errors).push(`LoopBody '${bodyAlias}' outgoing SequenceFlow '${flowAlias}' source.port must be 'start'.`);
    }
  }
  for (const node3 of filterSequence(nodes2, (node4) => type2(node4) === "LoopBreak")) {
    const nodeId = text43(nativeListObject(node3).get("id")) ?? "";
    nativeListObject(errors).push(`LoopBreak '${primitives.GetValueOrDefault(aliases4, nodeId, nodeId)}' is valid only inside LoopBody.children.`);
  }
}
function validateNativeWorkflowRequiredNodeTypes(nodes2, requiredTypes2, errors) {
  const seen = /* @__PURE__ */ new Set();
  for (const requiredType of nativeListEnumerable(requiredTypes2)) {
    if (seen.has(requiredType))
      continue;
    seen.add(requiredType);
    if (!anyNativeListSequence(nodes2, (node3) => type2(node3) === requiredType))
      nativeListObject(errors).push(`The user explicitly required a ${requiredType ?? ""} node, but the final graph does not contain one.`);
  }
}
function validateNativeWorkflowLoopBodyConnections(nodes2, flows, aliases4, errors, primitives) {
  const bodies = filterSequence(filterSequence(nodes2, (node3) => type2(node3) === "LoopBody"), (node3) => nativeListObject(node3).get("resourceid") !== null), bodiesByResourceId = primitives.ToDictionaryOrdinal(bodies, (node3) => nativeListObject(nativeListObject(node3).get("resourceid")).getValue(nativeJsonDomTypes.string));
  for (const loop of filterSequence(nodes2, (node3) => type2(node3) === "Loop")) {
    const loopId = text43(nativeListObject(loop).get("id")) ?? "", bodyRef = readNativeWorkflowValidationStringValue(nativeListObject(loop).get("bodyRef"));
    if (bodyRef === null || !bodiesByResourceId.has(bodyRef))
      continue;
    const body2 = bodiesByResourceId.get(bodyRef), bodyId = text43(nativeListObject(body2).get("id")) ?? "";
    if (!anyNativeListSequence(flows, (flow) => text43(connectionIdentityNode(flow, "source")) === loopId && text43(connectionIdentityNode(flow, "target")) === bodyId)) {
      const loopAlias = primitives.GetValueOrDefault(aliases4, loopId, loopId), bodyAlias = primitives.GetValueOrDefault(aliases4, bodyId, bodyId);
      nativeListObject(errors).push(`Loop '${loopAlias}' must connect to its paired LoopBody '${bodyAlias}' with a top-level SequenceFlow.`);
    }
  }
}
function targetsBySource(flows, primitives) {
  const groups = /* @__PURE__ */ new Map();
  for (const flow of filterSequence(flows, (flow2) => connectionIdentityNode(flow2, "source") !== null && connectionIdentityNode(flow2, "target") !== null)) {
    const source3 = text43(connectionIdentityNode(flow, "source")), group4 = groups.get(source3);
    if (group4 === void 0)
      groups.set(source3, [flow]);
    else
      group4.push(flow);
  }
  return primitives.ToDictionaryOrdinalWithValue(groups, (group4) => group4[0], (group4) => group4[1].map((flow) => nativeListObject(connectionIdentityNode(flow, "target")).getValue(nativeJsonDomTypes.string)));
}
function reachableNativeWorkflowValidationNodes(roots2, targets, primitives) {
  if (roots2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'collection')", null, "collection");
  const reachable2 = /* @__PURE__ */ new Set(), pending = [...roots2];
  let offset = 0;
  while (offset < pending.length) {
    const current = pending[offset++];
    if (reachable2.has(current))
      continue;
    reachable2.add(current);
    const outgoing = primitives.GetValueOrDefault(targets, current, null);
    if (outgoing === null && !nativeListObject(targets).has(current))
      continue;
    for (const target6 of nativeListObject(outgoing))
      pending.push(target6);
  }
  return reachable2;
}
function validateNativeWorkflowOrdinaryReachabilityAndRoutingNodes(nodes2, flows, aliases4, errors, primitives) {
  const targets = targetsBySource(flows, primitives), startIds = [...mapNativeListSequence(filterSequence(nodes2, (node3) => type2(node3) === "StartNoneEvent"), id3)], ordinary = reachableNativeWorkflowValidationNodes(startIds, targets, primitives), signal = reachableNativeWorkflowValidationNodes((function* () {
    for (const node3 of filterSequence(nodes2, (node4) => type2(node4) === "SignalEvent"))
      yield id3(node3);
  })(), targets, primitives);
  if (startIds.length > 0)
    for (const node3 of filterSequence(nodes2, (node4) => type2(node4) !== "SignalEvent")) {
      const nodeId = id3(node3);
      if (ordinary.has(nodeId) || signal.has(nodeId))
        continue;
      const alias2 = primitives.GetValueOrDefault(aliases4, nodeId, nodeId);
      nativeListObject(errors).push(`Ordinary workflow node '${alias2}' (${type2(node3)}) is not reachable from any StartNoneEvent.`);
    }
  for (const gateway of filterSequence(nodes2, (node3) => type2(node3) === "InclusiveGateway")) {
    const gatewayId = id3(gateway), gatewayAlias = primitives.GetValueOrDefault(aliases4, gatewayId, gatewayId);
    if (!anyNativeListSequence(flows, (flow) => text43(connectionIdentityNode(flow, "target")) === gatewayId))
      nativeListObject(errors).push(`InclusiveGateway '${gatewayAlias}' must have at least one incoming SequenceFlow.`);
    if (!anyNativeListSequence(flows, (flow) => text43(connectionIdentityNode(flow, "source")) === gatewayId))
      nativeListObject(errors).push(`InclusiveGateway '${gatewayAlias}' must have at least one outgoing SequenceFlow.`);
  }
  validateNativeWorkflowConnectors(nodes2, flows, aliases4, errors, primitives);
}
var ordered = (values3) => values3.sort((left, right) => left < right ? -1 : left > right ? 1 : 0);
function getNativeWorkflowConnectorTopologyIssues(nodes2, flows, aliases4, primitives) {
  const connectors = [...filterSequence(nodes2, (node3) => type2(node3) === "Connector")];
  const withAliases = (selected) => ordered([...mapNativeListSequence(mapNativeListSequence(selected, id3), (nodeId) => primitives.GetValueOrDefault(aliases4, nodeId, nodeId))]);
  const fewer = withAliases(filterSequence(connectors, (connector) => {
    let count5 = 0;
    for (const flow of nativeListEnumerable(flows))
      if (text43(connectionIdentityNode(flow, "target")) === id3(connector))
        count5++;
    return count5 < 2;
  }));
  return [fewer, withAliases(filterSequence(connectors, (connector) => !anyNativeListSequence(flows, (flow) => text43(connectionIdentityNode(flow, "source")) === id3(connector))))];
}
function validateNativeWorkflowConnectors(nodes2, flows, aliases4, errors, primitives) {
  const [fewer, without] = getNativeWorkflowConnectorTopologyIssues(nodes2, flows, aliases4, primitives);
  for (const alias2 of fewer)
    nativeListObject(errors).push(`Connector '${alias2}' must merge at least two incoming SequenceFlows.`);
  for (const alias2 of without)
    nativeListObject(errors).push(`Connector '${alias2}' must have at least one outgoing SequenceFlow; it cannot be a terminal or no-op placeholder.`);
}
function getNativeWorkflowTopologyDiagnostics(nodes2, flows, aliases4, hash, primitives) {
  const targets = targetsBySource(flows, primitives), startIds = [...mapNativeListSequence(filterSequence(nodes2, (node3) => type2(node3) === "StartNoneEvent"), id3)], ordinary = reachableNativeWorkflowValidationNodes(startIds, targets, primitives), signal = reachableNativeWorkflowValidationNodes((function* () {
    for (const node3 of filterSequence(nodes2, (node4) => type2(node4) === "SignalEvent"))
      yield id3(node3);
  })(), targets, primitives);
  const unreachable = startIds.length === 0 ? [] : ordered([...mapNativeListSequence(filterSequence(filterSequence(nodes2, (node3) => type2(node3) !== "SignalEvent"), (node3) => {
    const nodeId = id3(node3);
    return !ordinary.has(nodeId) && !signal.has(nodeId);
  }), (node3) => primitives.GetValueOrDefault(aliases4, id3(node3), id3(node3)))]);
  const gateways = [...filterSequence(nodes2, (node3) => type2(node3) === "InclusiveGateway")];
  const incoming = ordered([...mapNativeListSequence(filterSequence(gateways, (gateway) => !anyNativeListSequence(flows, (flow) => text43(connectionIdentityNode(flow, "target")) === id3(gateway))), (gateway) => primitives.GetValueOrDefault(aliases4, id3(gateway), id3(gateway)))]), outgoing = ordered([...mapNativeListSequence(filterSequence(gateways, (gateway) => !anyNativeListSequence(flows, (flow) => text43(connectionIdentityNode(flow, "source")) === id3(gateway))), (gateway) => primitives.GetValueOrDefault(aliases4, id3(gateway), id3(gateway)))]), [fewer, without] = getNativeWorkflowConnectorTopologyIssues(nodes2, flows, aliases4, primitives);
  const strings10 = (values3) => NativeJsonDomNode.parse(serializeNativeJson(values3, { kind: "array", element: { kind: "string" }, clrArray: true }, "default"), void 0, {}, hash);
  return new NativeJsonDomObject([["unreachableOrdinaryNodes", strings10(unreachable)], ["gatewaysWithoutIncoming", strings10(incoming)], ["gatewaysWithoutOutgoing", strings10(outgoing)], ["connectorsWithFewerThanTwoIncoming", strings10(fewer)], ["connectorsWithoutOutgoing", strings10(without)]], void 0, hash);
}
function validateNativeWorkflowSignalEventBranches(nodes2, flows, aliases4, errors, primitives) {
  const nodesById = primitives.ToDictionaryOrdinal(nativeListEnumerable(nodes2), id3), targets = targetsBySource(flows, primitives), ordinary = reachableNativeWorkflowValidationNodes((function* () {
    for (const node3 of filterSequence(nodes2, (node4) => type2(node4) === "StartNoneEvent"))
      yield id3(node3);
  })(), targets, primitives);
  for (const signal of filterSequence(nodes2, (node3) => type2(node3) === "SignalEvent")) {
    const signalId = id3(signal), signalAlias = primitives.GetValueOrDefault(aliases4, signalId, signalId), reachable2 = reachableNativeWorkflowValidationNodes([signalId], targets, primitives), shared = ordered([...mapNativeListSequence(filterSequence(reachable2, (nodeId) => ordinary.has(nodeId)), (nodeId) => primitives.GetValueOrDefault(aliases4, nodeId, nodeId))]);
    if (shared.length > 0)
      nativeListObject(errors).push(`SignalEvent branch '${signalAlias}' shares node(s) '${shared.join("', '")}' with an ordinary StartNoneEvent branch. SignalEvent branches must be independent and may not merge into ordinary branches.`);
    const ends = ordered([...mapNativeListSequence(filterSequence(reachable2, (nodeId) => {
      if (nodeId === signalId || !nodesById.has(nodeId))
        return false;
      const nodeType = type2(nativeListObject(nodesById.get(nodeId)));
      return nodeType === "EndNoneEvent" || nodeType === "EndRejectEvent";
    }), (nodeId) => primitives.GetValueOrDefault(aliases4, nodeId, nodeId))]);
    if (ends.length > 0)
      nativeListObject(errors).push(`SignalEvent branch '${signalAlias}' reaches end event(s) '${ends.join("', '")}'. SignalEvent branches must terminate naturally at their final business node without EndNoneEvent or EndRejectEvent.`);
  }
}

// dist/core/domains/designer/native-data-report-graph-merge.js
var NativeDataReportDesignerGraphMerge = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Apply(native2, prepared, edited) {
    const p = this.Primitives;
    return p.SerializeDefaultNodeToElement(this.Merge(NativeJsonDomNode.parse(native2.getRawText(), void 0, {}, p.HashContext), NativeJsonDomNode.parse(prepared.getRawText(), void 0, {}, p.HashContext), NativeJsonDomNode.parse(edited.getRawText(), void 0, {}, p.HashContext)));
  }
  Merge(native2, prepared, edited) {
    if (NativeJsonDomNode.deepEquals(prepared, edited))
      return native2?.deepClone() ?? null;
    if (prepared instanceof NativeJsonDomObject && edited instanceof NativeJsonDomObject) {
      const result3 = native2 instanceof NativeJsonDomObject ? native2.deepClone().asObject() : new NativeJsonDomObject([], void 0, this.Primitives.HashContext);
      for (const [name] of prepared)
        if (!edited.containsKey(name))
          result3.remove(name);
      for (const [name, value3] of edited) {
        const previous = prepared.tryGetPropertyValue(name);
        if (previous.found)
          result3.set(name, this.Merge(native2 instanceof NativeJsonDomObject ? native2.get(name) : null, previous.value, value3));
        else
          result3.set(name, value3?.deepClone() ?? null);
      }
      return result3;
    }
    if (native2 instanceof NativeJsonDomArray && prepared instanceof NativeJsonDomArray && edited instanceof NativeJsonDomArray) {
      const originalItems = this.TryIndex(native2);
      if (originalItems !== null) {
        const beforeItems = this.TryIndex(prepared);
        if (beforeItems !== null && this.TryIndex(edited) !== null) {
          const result3 = new NativeJsonDomArray([], void 0, this.Primitives.HashContext), d = this.Primitives.Dictionary;
          for (const item3 of edited) {
            const id11 = nativeListObject(nativeListObject(item3).get("id")).getValue("System.String"), original = d.TryGet(originalItems, id11);
            const previous = original.Found ? d.TryGet(beforeItems, id11) : null;
            result3.add(original.Found && previous?.Found ? this.Merge(original.Value, previous.Value, item3) : nativeListObject(item3).deepClone());
          }
          return result3;
        }
      }
    }
    return edited?.deepClone() ?? null;
  }
  TryIndex(array19) {
    const d = this.Primitives.Dictionary, items = d.NewOrdinal();
    for (const item3 of array19) {
      if (!(item3 instanceof NativeJsonDomObject))
        return null;
      const value3 = item3.get("id");
      if (!(value3 instanceof NativeJsonDomValue))
        return null;
      const id11 = value3.tryGetValue("System.String");
      if (!id11.success || permissionBlank(id11.value) || !d.TryAdd(items, id11.value, item3))
        return null;
    }
    return items;
  }
};

// dist/core/domains/form/native-table-layout-operations.js
function setNativeTableCellPosition(control, row, column2) {
  const attrs = nativeListObject(control).get("attrs")?.asObject();
  if (attrs === void 0)
    throw new NativeChildRuntimeError("InvalidDataException", "Every table cell control must contain an attrs object.");
  attrs.set("table-row-index", NativeJsonDomValue.create(row, nativeJsonDomTypes.int32));
  attrs.set("table-col-index", NativeJsonDomValue.create(column2, nativeJsonDomTypes.int32));
}

// dist/contracts/native-designer-client-tools.js
var NativeDesignerClientToolStatus = Object.freeze({
  Pending: 1n,
  ResultAccepted: 2n,
  OutputCommitted: 3n,
  Enqueued: 4n,
  Cancelled: 5n,
  Expired: 6n
});
var nativeDesignerClientToolBridgeMaxResultBytes = 512 * 1024;
var NativeDesignerClientToolCall = class {
  IsInternal;
  MaxResultBytes;
  EnvelopeAllowanceBytes;
  TenantId;
  PlanId;
  ChatId;
  RootRunId;
  RunId;
  RootMessageId;
  MessageId;
  EventId;
  UserId;
  CardId;
  ToolCallId;
  ToolName;
  Arguments;
  CreatedAt;
  ExpiresAt;
  Status;
  Result;
  ResultHash;
  AuditSequence;
  ReceiptLeaseOwner;
  ReceiptLeaseExpiresAt;
  Version;
  constructor(values3) {
    this.IsInternal = values3.IsInternal === void 0 ? false : values3.IsInternal;
    this.MaxResultBytes = values3.MaxResultBytes === void 0 ? null : values3.MaxResultBytes;
    this.EnvelopeAllowanceBytes = values3.EnvelopeAllowanceBytes === void 0 ? null : values3.EnvelopeAllowanceBytes;
    this.TenantId = values3.TenantId === void 0 ? 0n : values3.TenantId;
    this.PlanId = values3.PlanId === void 0 ? 0n : values3.PlanId;
    this.ChatId = values3.ChatId === void 0 ? 0n : values3.ChatId;
    this.RootRunId = values3.RootRunId === void 0 ? 0n : values3.RootRunId;
    this.RunId = values3.RunId === void 0 ? 0n : values3.RunId;
    this.RootMessageId = values3.RootMessageId === void 0 ? null : values3.RootMessageId;
    this.MessageId = values3.MessageId === void 0 ? null : values3.MessageId;
    this.EventId = values3.EventId === void 0 ? null : values3.EventId;
    this.UserId = values3.UserId === void 0 ? 0n : values3.UserId;
    this.CardId = values3.CardId === void 0 ? 0n : values3.CardId;
    this.ToolCallId = values3.ToolCallId;
    this.ToolName = values3.ToolName;
    this.Arguments = values3.Arguments === void 0 ? new NativeJsonElement() : values3.Arguments;
    this.CreatedAt = values3.CreatedAt === void 0 ? new NativeJsonDateTimeOffsetValue(0n) : values3.CreatedAt;
    this.ExpiresAt = values3.ExpiresAt === void 0 ? new NativeJsonDateTimeOffsetValue(0n) : values3.ExpiresAt;
    this.Status = values3.Status === void 0 ? NativeDesignerClientToolStatus.Pending : values3.Status;
    this.Result = values3.Result === void 0 ? null : values3.Result;
    this.ResultHash = values3.ResultHash === void 0 ? null : values3.ResultHash;
    this.AuditSequence = values3.AuditSequence === void 0 ? null : values3.AuditSequence;
    this.ReceiptLeaseOwner = values3.ReceiptLeaseOwner === void 0 ? null : values3.ReceiptLeaseOwner;
    this.ReceiptLeaseExpiresAt = values3.ReceiptLeaseExpiresAt === void 0 ? null : values3.ReceiptLeaseExpiresAt;
    this.Version = values3.Version === void 0 ? 0n : values3.Version;
  }
};
var NativeDesignerClientToolReceipt = class {
  CardId;
  RunId;
  Accepted;
  AlreadySubmitted;
  constructor(CardId, RunId, Accepted, AlreadySubmitted) {
    this.CardId = CardId;
    this.RunId = RunId;
    this.Accepted = Accepted;
    this.AlreadySubmitted = AlreadySubmitted;
  }
};

// dist/core/domains/designer/native-designer-client-tool-options.js
var NativeDesignerClientToolOptions = class _NativeDesignerClientToolOptions {
  static DefaultMaxInputBytes = 512 * 1024;
  MaxInputBytes;
  MaxResultBytes;
  MaxActionBytes;
  EnvelopeAllowanceBytes;
  constructor(values3 = {}) {
    this.MaxInputBytes = values3.MaxInputBytes === void 0 ? _NativeDesignerClientToolOptions.DefaultMaxInputBytes : values3.MaxInputBytes;
    this.MaxResultBytes = values3.MaxResultBytes === void 0 ? 2 * 1024 * 1024 : values3.MaxResultBytes;
    this.MaxActionBytes = values3.MaxActionBytes === void 0 ? 256 * 1024 : values3.MaxActionBytes;
    this.EnvelopeAllowanceBytes = values3.EnvelopeAllowanceBytes === void 0 ? 16 * 1024 : values3.EnvelopeAllowanceBytes;
  }
  Validate() {
    if (this.MaxInputBytes <= 0 || this.MaxResultBytes <= 0 || this.EnvelopeAllowanceBytes < 0 || BigInt(this.MaxResultBytes) + BigInt(this.EnvelopeAllowanceBytes) > 2147483647n || this.MaxActionBytes <= this.EnvelopeAllowanceBytes)
      throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "Designer byte limits must be positive and leave room for the envelope. (Parameter 'DesignerClientToolOptions')", null, "DesignerClientToolOptions");
  }
  static GetResultLimit(call) {
    return Math.min(nativeListObject(call).MaxResultBytes ?? nativeDesignerClientToolBridgeMaxResultBytes, nativeDesignerClientToolBridgeMaxResultBytes);
  }
  static GetEnvelopeAllowance(call) {
    return nativeListObject(call).EnvelopeAllowanceBytes ?? 4096;
  }
};
var ns7 = "Akmii.AIBuilder.Engine.Designer.";
var int7 = { kind: "int32" };
var long6 = { kind: "int64" };
var text44 = { kind: "string" };
var boolean17 = { kind: "boolean" };
var nativeDesignerClientToolStatusJsonType = {
  kind: "clr-enum",
  name: ns7 + "DesignerClientToolStatus",
  enumName: "DesignerClientToolStatus",
  underlying: "int32",
  flags: false,
  fields: Object.entries(NativeDesignerClientToolStatus).map(([name, value3]) => ({ name, value: value3 })),
  converter: { allowStrings: false, allowNumbers: true, namingPolicy: "none" }
};
var nativeDesignerClientToolCallJsonType = { kind: "object", name: ns7 + "DesignerClientToolCall", members: [
  { name: "IsInternal", type: boolean17 },
  { name: "MaxResultBytes", type: { kind: "int32", nullable: true } },
  { name: "EnvelopeAllowanceBytes", type: { kind: "int32", nullable: true } },
  ...["TenantId", "PlanId", "ChatId", "RootRunId", "RunId"].map((name) => ({ name, type: long6 })),
  { name: "RootMessageId", type: { kind: "int64", nullable: true } },
  { name: "MessageId", type: { kind: "int64", nullable: true } },
  { name: "EventId", type: text44 },
  { name: "UserId", type: long6 },
  { name: "CardId", type: long6 },
  { name: "ToolCallId", type: text44, required: true },
  { name: "ToolName", type: text44, required: true },
  { name: "Arguments", type: { kind: "json-element" }, defaultValue: new NativeJsonElement() },
  { name: "CreatedAt", type: { kind: "date-time-offset" }, defaultValue: new NativeJsonDateTimeOffsetValue(0n) },
  { name: "ExpiresAt", type: { kind: "date-time-offset" }, defaultValue: new NativeJsonDateTimeOffsetValue(0n) },
  { name: "Status", type: nativeDesignerClientToolStatusJsonType, defaultValue: NativeDesignerClientToolStatus.Pending },
  { name: "Result", type: { kind: "json-element", nullable: true } },
  { name: "ResultHash", type: text44 },
  { name: "AuditSequence", type: { kind: "int64", nullable: true } },
  { name: "ReceiptLeaseOwner", type: text44 },
  { name: "ReceiptLeaseExpiresAt", type: { kind: "date-time-offset", nullable: true } },
  { name: "Version", type: long6 }
] };
var nativeDesignerClientToolOptionsJsonType = { kind: "object", name: ns7 + "DesignerClientToolOptions", members: [
  { name: "MaxInputBytes", type: int7, defaultValue: NativeDesignerClientToolOptions.DefaultMaxInputBytes },
  { name: "MaxResultBytes", type: int7, defaultValue: 2 * 1024 * 1024 },
  { name: "MaxActionBytes", type: int7, defaultValue: 256 * 1024 },
  { name: "EnvelopeAllowanceBytes", type: int7, defaultValue: 16 * 1024 }
] };
var nativeDesignerClientToolReceiptJsonType = {
  kind: "object",
  name: ns7 + "DesignerClientToolReceipt",
  constructorParameters: true,
  members: [{ name: "CardId", type: long6 }, { name: "RunId", type: long6 }, { name: "Accepted", type: boolean17 }, { name: "AlreadySubmitted", type: boolean17 }]
};

// dist/core/domains/workflow/native-workflow-node-layout-models.js
var NativeWorkflowWrappedLevelSlot = class {
  Row;
  Column;
  RowLength;
  constructor(Row, Column, RowLength) {
    this.Row = Row;
    this.Column = Column;
    this.RowLength = RowLength;
  }
};
var NativeWorkflowStructuredGatewayBranch = class {
  StartId;
  Path;
  constructor(StartId, Path) {
    this.StartId = StartId;
    this.Path = Path;
  }
};
var NativeWorkflowStructuredGatewayRegion = class {
  GatewayId;
  JoinId;
  Branches;
  constructor(GatewayId, JoinId, Branches) {
    this.GatewayId = GatewayId;
    this.JoinId = JoinId;
    this.Branches = Branches;
  }
};
var NativeWorkflowStructuredGatewayMergeRegion = class {
  SplitId;
  GatewayId;
  SourceIds;
  constructor(SplitId, GatewayId, SourceIds) {
    this.SplitId = SplitId;
    this.GatewayId = GatewayId;
    this.SourceIds = SourceIds;
  }
};
var NativeWorkflowRoutePoint = class {
  X;
  Y;
  constructor(X, Y) {
    this.X = X;
    this.Y = Y;
  }
};
var NativeWorkflowAlignedRouteOrientation;
(function(NativeWorkflowAlignedRouteOrientation2) {
  NativeWorkflowAlignedRouteOrientation2[NativeWorkflowAlignedRouteOrientation2["Horizontal"] = 0] = "Horizontal";
  NativeWorkflowAlignedRouteOrientation2[NativeWorkflowAlignedRouteOrientation2["Vertical"] = 1] = "Vertical";
})(NativeWorkflowAlignedRouteOrientation || (NativeWorkflowAlignedRouteOrientation = {}));
var NativeWorkflowAxisBand = class {
  Start;
  End;
  constructor(Start, End) {
    this.Start = Start;
    this.End = End;
  }
};
var NativeWorkflowLayoutRect = class {
  Left;
  Top;
  Right;
  Bottom;
  constructor(Left, Top, Right, Bottom) {
    this.Left = Left;
    this.Top = Top;
    this.Right = Right;
    this.Bottom = Bottom;
  }
};
var NativeWorkflowNodePositionAdjustment = class {
  Alias;
  PreviousX;
  PreviousY;
  X;
  Y;
  constructor(Alias, PreviousX, PreviousY, X, Y) {
    this.Alias = Alias;
    this.PreviousX = PreviousX;
    this.PreviousY = PreviousY;
    this.X = X;
    this.Y = Y;
  }
};
var NativeWorkflowTerminalRoute = class {
  SourceId;
  TargetId;
  Segments;
  constructor(SourceId, TargetId, Segments) {
    this.SourceId = SourceId;
    this.TargetId = TargetId;
    this.Segments = Segments;
  }
};
var NativeWorkflowAlignedFlowRoute = class {
  Flow;
  SourceId;
  TargetId;
  Source;
  Target;
  DirectSegments;
  Blockers;
  Vertical;
  constructor(Flow2, SourceId, TargetId, Source, Target, DirectSegments, Blockers, Vertical) {
    this.Flow = Flow2;
    this.SourceId = SourceId;
    this.TargetId = TargetId;
    this.Source = Source;
    this.Target = Target;
    this.DirectSegments = DirectSegments;
    this.Blockers = Blockers;
    this.Vertical = Vertical;
  }
};
var NativeWorkflowOccupiedRoute = class {
  ComponentIndex;
  SourceId;
  TargetId;
  Segments;
  constructor(ComponentIndex, SourceId, TargetId, Segments) {
    this.ComponentIndex = ComponentIndex;
    this.SourceId = SourceId;
    this.TargetId = TargetId;
    this.Segments = Segments;
  }
};
var NativeWorkflowRouteSegment = class {
  Start;
  End;
  constructor(Start, End) {
    this.Start = Start;
    this.End = End;
  }
  get IsHorizontal() {
    return Math.abs(this.Start.Y - this.End.Y) <= 1;
  }
  get IsVertical() {
    return Math.abs(this.Start.X - this.End.X) <= 1;
  }
  get MinX() {
    return Math.min(this.Start.X, this.End.X);
  }
  get MaxX() {
    return Math.max(this.Start.X, this.End.X);
  }
  get MinY() {
    return Math.min(this.Start.Y, this.End.Y);
  }
  get MaxY() {
    return Math.max(this.Start.Y, this.End.Y);
  }
  get Length() {
    return Math.abs(this.End.X - this.Start.X) + Math.abs(this.End.Y - this.Start.Y);
  }
};
var nativeWorkflowNodePositionAdjustmentJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowNodesLayoutTool+WorkflowNodePositionAdjustment",
  constructorParameters: true,
  members: [
    { name: "Alias", type: { kind: "string" } },
    ...["PreviousX", "PreviousY", "X", "Y"].map((name) => ({ name, type: { kind: "double" } }))
  ]
};

// dist/core/domains/workflow/native-workflow-node-layout-geometry.js
var NativeWorkflowNodeLayoutGeometry = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Bounds(node3, left, top) {
    if (arguments.length === 1)
      return new NativeWorkflowLayoutRect(nativeWorkflowNodeLeft(node3), nativeWorkflowNodeTop(node3), nativeWorkflowNodeRight(node3, this.Primitives), nativeWorkflowNodeBottom(node3, this.Primitives));
    return new NativeWorkflowLayoutRect(left, top, left + nativeWorkflowNodeWidth(node3, this.Primitives), top + nativeWorkflowNodeHeight(node3, this.Primitives));
  }
  RectanglesOverlap(first2, second, clearance2) {
    return first2.Right + clearance2 > second.Left && first2.Left < second.Right + clearance2 && first2.Bottom + clearance2 > second.Top && first2.Top < second.Bottom + clearance2;
  }
  IsNearlyHorizontal(segment) {
    return Math.abs(segment.Start.Y - segment.End.Y) <= 12;
  }
  IsNearlyVertical(segment) {
    return Math.abs(segment.Start.X - segment.End.X) <= 12;
  }
  ConnectorX(segment) {
    return (segment.Start.X + segment.End.X) / 2;
  }
  ConnectorY(segment) {
    return (segment.Start.Y + segment.End.Y) / 2;
  }
  IsWithinConnectorClearance(segment, bounds, clearance2) {
    if (this.IsNearlyHorizontal(segment)) {
      const y = this.ConnectorY(segment);
      return y > bounds.Top - clearance2 && y < bounds.Bottom + clearance2 && segment.MaxX > bounds.Left - clearance2 && segment.MinX < bounds.Right + clearance2;
    }
    if (this.IsNearlyVertical(segment)) {
      const x = this.ConnectorX(segment);
      return x > bounds.Left - clearance2 && x < bounds.Right + clearance2 && segment.MaxY > bounds.Top - clearance2 && segment.MinY < bounds.Bottom + clearance2;
    }
    return false;
  }
  IsNodePositionAvailable(moving, left, top, nodes2, clearance2) {
    return allNativeListSequence(nodes2, (node3) => node3 === moving || !this.RectanglesOverlap(this.Bounds(moving, left, top), this.Bounds(node3), clearance2));
  }
  FindAvailableRightwardPosition(moving, desiredLeft, nodes2, clearance2) {
    let candidateLeft = desiredLeft;
    const top = nativeWorkflowNodeTop(moving);
    for (let attempt = 0; attempt <= nativeListObject(nodes2).length; attempt++) {
      const collisions = [];
      for (const node3 of nativeListEnumerable(nodes2))
        if (node3 !== moving && this.RectanglesOverlap(this.Bounds(moving, candidateLeft, top), this.Bounds(node3), clearance2))
          collisions.push(node3);
      if (collisions.length === 0)
        return candidateLeft;
      candidateLeft = this.Primitives.MaxDouble(collisions, (node3) => nativeWorkflowNodeRight(node3, this.Primitives)) + clearance2;
    }
    return candidateLeft;
  }
  Center(node3) {
    return new NativeWorkflowRoutePoint(nativeWorkflowNodeCenterX(node3, this.Primitives), nativeWorkflowNodeCenterY(node3, this.Primitives));
  }
  PositionY(node3) {
    return nativeListObject(nativeListObject(nativeListObject(node3).get("position")).get("y")).getValue(nativeJsonDomTypes.double);
  }
  ReadRouteVertices(flow) {
    const value3 = nativeListObject(flow).get("vertices"), vertices = value3 instanceof NativeJsonDomArray ? value3 : [];
    const result3 = [];
    for (const vertex of vertices)
      if (vertex instanceof NativeJsonDomObject)
        result3.push(new NativeWorkflowRoutePoint(nativeListObject(vertex.get("x")).getValue(nativeJsonDomTypes.double), nativeListObject(vertex.get("y")).getValue(nativeJsonDomTypes.double)));
    return result3;
  }
  BoundaryAnchor(node3, toward) {
    const center = this.Center(node3), dx = toward.X - center.X, dy = toward.Y - center.Y;
    const halfWidth = nativeWorkflowNodeWidth(node3, this.Primitives) / 2, halfHeight = nativeWorkflowNodeHeight(node3, this.Primitives) / 2;
    if (Math.abs(dx) * halfHeight >= Math.abs(dy) * halfWidth)
      return new NativeWorkflowRoutePoint(center.X + this.Primitives.SignDouble(dx) * halfWidth, center.Y);
    return new NativeWorkflowRoutePoint(center.X, center.Y + this.Primitives.SignDouble(dy) * halfHeight);
  }
  BuildSegments(source3, target6, vertices) {
    const sourceCenter = this.Center(source3), targetCenter = this.Center(target6), first2 = nativeListObject(vertices).length > 0 ? vertices[0] : targetCenter;
    const last4 = nativeListObject(vertices).length > 0 ? vertices[vertices.length - 1] : sourceCenter;
    const points = [this.BoundaryAnchor(source3, first2)];
    points.push(...nativeListEnumerable(vertices));
    points.push(this.BoundaryAnchor(target6, last4));
    const result3 = [];
    for (const segment of this.Primitives.Zip(points, this.Primitives.Skip(points, 1), (start, end) => new NativeWorkflowRouteSegment(start, end)))
      if (segment.Length > 1)
        result3.push(segment);
    return result3;
  }
  IntersectsNode(segment, node3) {
    const left = nativeWorkflowNodeLeft(node3), top = nativeWorkflowNodeTop(node3), right = nativeWorkflowNodeRight(node3, this.Primitives), bottom = nativeWorkflowNodeBottom(node3, this.Primitives);
    if (segment.IsHorizontal)
      return segment.Start.Y >= top && segment.Start.Y <= bottom && Math.max(segment.MinX, left) <= Math.min(segment.MaxX, right);
    if (segment.IsVertical)
      return segment.Start.X >= left && segment.Start.X <= right && Math.max(segment.MinY, top) <= Math.min(segment.MaxY, bottom);
    return false;
  }
  OverlapLength(left, right) {
    if (left.IsHorizontal && right.IsHorizontal && Math.abs(left.Start.Y - right.Start.Y) <= 1)
      return Math.max(0, Math.min(left.MaxX, right.MaxX) - Math.max(left.MinX, right.MinX));
    if (left.IsVertical && right.IsVertical && Math.abs(left.Start.X - right.Start.X) <= 1)
      return Math.max(0, Math.min(left.MaxY, right.MaxY) - Math.max(left.MinY, right.MinY));
    return 0;
  }
  Crosses(left, right) {
    if (left.IsHorizontal === right.IsHorizontal)
      return false;
    const horizontal = left.IsHorizontal ? left : right, vertical2 = left.IsVertical ? left : right;
    if (!horizontal.IsHorizontal || !vertical2.IsVertical)
      return false;
    const x = vertical2.Start.X, y = horizontal.Start.Y;
    if (x < horizontal.MinX || x > horizontal.MaxX || y < vertical2.MinY || y > vertical2.MaxY)
      return false;
    const intersection = new NativeWorkflowRoutePoint(x, y);
    return !(this.IsEndpoint(horizontal, intersection) && this.IsEndpoint(vertical2, intersection));
  }
  RouteSegmentsConflict(left, right, clearance2) {
    if (this.Crosses(left, right) || this.OverlapLength(left, right) > 1)
      return true;
    if (left.IsVertical && right.IsVertical)
      return Math.abs(left.Start.X - right.Start.X) < clearance2 && Math.max(left.MinY, right.MinY) <= Math.min(left.MaxY, right.MaxY);
    if (left.IsHorizontal && right.IsHorizontal)
      return Math.abs(left.Start.Y - right.Start.Y) < clearance2 && Math.max(left.MinX, right.MinX) <= Math.min(left.MaxX, right.MaxX);
    return false;
  }
  IsEndpoint(segment, point) {
    return this.SamePoint(segment.Start, point) || this.SamePoint(segment.End, point);
  }
  SamePoint(left, right) {
    return Math.abs(left.X - right.X) <= 1 && Math.abs(left.Y - right.Y) <= 1;
  }
  EstimateFlowLabelWidth(label) {
    let width = 0;
    for (let index3 = 0; index3 < nativeListObject(label).length; index3++)
      width += label.charCodeAt(index3) <= 127 ? 6 : 12;
    return width;
  }
  BuildAxisBands(nodes2, rows5) {
    const intervals = [];
    for (const node3 of nativeListEnumerable(nodes2))
      intervals.push(rows5 ? new NativeWorkflowAxisBand(nativeWorkflowNodeTop(node3), nativeWorkflowNodeBottom(node3, this.Primitives)) : new NativeWorkflowAxisBand(nativeWorkflowNodeLeft(node3), nativeWorkflowNodeRight(node3, this.Primitives)));
    intervals.sort((left, right) => this.Primitives.CompareDouble(left.Start, right.Start) || this.Primitives.CompareDouble(left.End, right.End));
    const bands = [];
    for (const interval of intervals) {
      if (bands.length === 0 || interval.Start > bands[bands.length - 1].End + 1) {
        bands.push(interval);
        continue;
      }
      const current = bands[bands.length - 1];
      bands[bands.length - 1] = new NativeWorkflowAxisBand(current.Start, Math.max(current.End, interval.End));
    }
    return bands;
  }
  BuildClearanceChannels(bands, minimumClearance) {
    const gaps = this.Primitives.Zip(bands, this.Primitives.Skip(bands, 1), (first2, second) => ({ Clearance: second.Start - first2.End, Middle: (first2.End + second.Start) / 2 }));
    const result3 = [];
    for (const gap of gaps)
      if (gap.Clearance >= minimumClearance)
        result3.push(gap.Middle);
    return result3;
  }
};

// dist/core/domains/form/native-collection-action-support.js
var NativeCollectionActionUsage = class {
  ObjectId;
  constructor(ObjectId) {
    this.ObjectId = ObjectId;
  }
};
var NativeCollectionActionContinuationState = class {
  Operation;
  ActionId;
  Usages;
  constructor(Operation, ActionId, Usages) {
    this.Operation = Operation;
    this.ActionId = ActionId;
    this.Usages = Usages;
  }
};
var NativeCollectionActionUpsertRequest = class {
  Operation;
  ActionId;
  Requirement;
  Usages;
  constructor(Operation, ActionId, Requirement, Usages) {
    this.Operation = Operation;
    this.ActionId = ActionId;
    this.Requirement = Requirement;
    this.Usages = Usages;
  }
};
var typeName = "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.CollectionUpsertActionTool+";
var text45 = { kind: "string" };
var nativeCollectionActionUsageJsonType = { kind: "object", name: typeName + "Usage", constructorParameters: true, members: [{ name: "ObjectId", type: text45 }] };
var usagesType = { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeCollectionActionUsageJsonType };
var nativeCollectionActionContinuationStateJsonType = {
  kind: "object",
  name: typeName + "ContinuationState",
  constructorParameters: true,
  members: [{ name: "Operation", type: text45 }, { name: "ActionId", type: text45 }, { name: "Usages", type: usagesType }]
};
var nativeCollectionActionUpsertRequestJsonType = {
  kind: "object",
  name: typeName + "UpsertRequest",
  constructorParameters: true,
  members: [{ name: "Operation", type: text45 }, { name: "ActionId", type: text45 }, { name: "Requirement", type: text45 }, { name: "Usages", type: usagesType }]
};
function argument49(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalidData14(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var stringNode4 = (value3, owner) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, owner.hashContext);
var NativeCollectionActionSupport = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  FindAction(collection, actionId) {
    const actions2 = nativeListObject(collection).get("attrs")?.get("actions")?.asArray();
    if (actions2 !== void 0) {
      for (const action2 of actions2)
        if (action2 instanceof NativeJsonDomObject && (action2.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === actionId)
          return action2;
    }
    return null;
  }
  ParseRequest(operation, requirement, actionId, usage, usages) {
    if (operation !== "create" && operation !== "update" || requirement === null || isBuilderWhitespace(requirement) || requirement.length > 2e4)
      argument49("request must contain operation ('create' or 'update') and a non-empty requirement.");
    const normalizedActionId = this.NormalizeActionId(actionId, operation);
    if (operation === "update" && normalizedActionId === null)
      argument49("actionId is required for update.");
    if (usage !== null && usages !== null)
      argument49("Provide either usage or usages, not both.");
    if (usage !== null)
      usages = this.Primitives.SerializeDefaultToElement([usage], { kind: "array", collection: "System.Array", clrArray: true, element: { kind: "json-element" } });
    const parsedUsages = [];
    if (usages !== null) {
      if (usages.valueKind !== "Array")
        argument49("usages must be an array.");
      if (usages.getArrayLength() > 20)
        argument49("usages cannot contain more than 20 references.");
      for (const item3 of usages.enumerateArray()) {
        let type3, objectId;
        if (item3.valueKind !== "Object" || (type3 = item3.tryGetProperty("type")) === void 0 || type3.valueKind !== "String" || type3.getString() !== "action_button" || (objectId = item3.tryGetProperty("objectId")) === void 0 || objectId.valueKind !== "String" || isBuilderWhitespace(objectId.getString() ?? ""))
          argument49("Each Collection Action usage must specify type=action_button and a non-empty objectId.");
        parsedUsages.push(new NativeCollectionActionUsage(trimBuilderWhitespace(nativeListObject(objectId.getString()))));
      }
    }
    return new NativeCollectionActionUpsertRequest(operation, normalizedActionId, trimBuilderWhitespace(requirement), parsedUsages);
  }
  NormalizeActionId(actionId, operation) {
    if (actionId === null || actionId.valueKind === "Null" || actionId.valueKind === "Undefined") {
      if (operation === "create")
        return null;
      return argument49("actionId must be a non-empty string for update.");
    }
    if (operation === "create")
      argument49("actionId must be omitted for create.");
    if (actionId.valueKind !== "String")
      argument49("actionId must be a non-empty string for update.");
    const normalized = trimBuilderWhitespace(actionId.getString() ?? "");
    return normalized.length > 0 ? normalized : argument49("actionId must be a non-empty string for update.");
  }
  ValidateUsages(root2, collection, usages) {
    const unique3 = /* @__PURE__ */ new Set();
    for (const usage of nativeListObject(usages)) {
      const objectId = nativeListObject(usage).ObjectId;
      if (unique3.has(objectId))
        argument49("Duplicate Collection Action usage target.");
      unique3.add(objectId);
      const button = this.FindObjectById(root2, nativeListObject(usage).ObjectId) ?? argument49(`Collection action_button '${nativeListObject(usage).ObjectId ?? ""}' was not found.`);
      if (button.get("type")?.getValue(nativeJsonDomTypes.string) !== "action_button")
        argument49(`Collection Action usage '${nativeListObject(usage).ObjectId ?? ""}' must reference an action_button.`);
      if (this.FindObjectById(collection, nativeListObject(usage).ObjectId) === null)
        argument49(`Collection Action usage '${nativeListObject(usage).ObjectId ?? ""}' must target an action_button inside the Collection. Buttons outside the Collection, such as a scene-level Add button, require a form-level Action.`);
    }
  }
  UpsertActionAndBindUsages(definition2, action2, actionId, usages) {
    const root2 = NativeJsonDomNode.parse(definition2.getRawText(), void 0, {}, this.Primitives.HashContext)?.asObject() ?? invalidData14("Collection scene definition is not a JSON object.");
    const collection = root2.get("type")?.getValue(nativeJsonDomTypes.string) === "kanban" ? root2 : NativeCollectionSceneToolSupport.GetPrimaryCollection(root2, null);
    const attrs = collection.get("attrs")?.asObject() ?? invalidData14("Collection definition must contain attrs.");
    const previous = attrs.get("actions"), actions2 = previous instanceof NativeJsonDomArray ? previous : new NativeJsonDomArray(void 0, void 0, this.Primitives.HashContext);
    attrs.set("actions", actions2);
    let index3 = -1;
    for (let candidate2 = 0; candidate2 < actions2.count; candidate2++) {
      const current = actions2.getAt(candidate2);
      if (current instanceof NativeJsonDomObject && (current.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === actionId) {
        index3 = candidate2;
        break;
      }
    }
    if (index3 < 0)
      actions2.add(action2.deepClone());
    else
      actions2.setAt(index3, action2.deepClone());
    this.ValidateUsages(root2, collection, usages);
    for (const usage of nativeListObject(usages)) {
      const button = this.FindObjectById(root2, nativeListObject(usage).ObjectId) ?? (() => {
        throw new NativeChildRuntimeError("InvalidOperationException", `Collection action_button '${nativeListObject(usage).ObjectId ?? ""}' was not found.`);
      })();
      const previous2 = button.get("attrs"), buttonAttrs = previous2 instanceof NativeJsonDomObject ? previous2 : new NativeJsonDomObject(void 0, void 0, this.Primitives.HashContext);
      button.set("attrs", buttonAttrs);
      buttonAttrs.set("action-type", stringNode4("1", button));
      buttonAttrs.set("control_action", stringNode4(actionId, button));
    }
    return this.Primitives.SerializeDefaultNodeToElement(root2);
  }
  FindObjectById(root2, objectId) {
    return this.FindObject(root2, (value3) => {
      const id11 = value3.get("id");
      if (!(id11 instanceof NativeJsonDomValue))
        return false;
      const candidate2 = id11.tryGetValue(nativeJsonDomTypes.string);
      return candidate2.success && candidate2.value === objectId;
    });
  }
  FindObject(node3, predicate) {
    if (node3 instanceof NativeJsonDomObject) {
      if (predicate(node3))
        return node3;
      for (const [, value3] of node3) {
        const result3 = this.FindObject(value3, predicate);
        if (result3 !== null)
          return result3;
      }
    } else if (node3 instanceof NativeJsonDomArray)
      for (const item3 of node3) {
        const result3 = this.FindObject(item3, predicate);
        if (result3 !== null)
          return result3;
      }
    return null;
  }
  ReadRequiredString(source3, name) {
    const value3 = nativeListObject(source3).get(name)?.getValue(nativeJsonDomTypes.string);
    const trimmed = value3 == null ? null : trimBuilderWhitespace(value3);
    return trimmed !== null && trimmed.length > 0 ? trimmed : invalidData14(`Collection Action must contain non-empty '${name}'.`);
  }
};

// dist/core/domains/workflow/native-workflow-node-layout-flow-topology.js
var text46 = (value3) => value3?.getValue(nativeJsonDomTypes.string) ?? null;
var id4 = (value3) => nativeListObject(nativeListObject(value3).get("id")).getValue(nativeJsonDomTypes.string);
function nativeWorkflowLayoutAliasOf(context3, node3) {
  const identity2 = id4(node3);
  for (const [alias2, reference] of nativeListEnumerable(nativeListObject(nativeListObject(context3).State).Elements))
    if (nativeListObject(reference).Id === identity2)
      return alias2 ?? identity2;
  return identity2;
}
var NativeWorkflowNodeLayoutFlowTopology = class {
  Primitives;
  Outcomes;
  constructor(Primitives, Outcomes) {
    this.Primitives = Primitives;
    this.Outcomes = Outcomes;
  }
  IsRejectEndFlow(flow, nodes2) {
    if (readNativeWorkflowNodeStencil(flow) !== "SequenceFlow")
      return false;
    const sourceId7 = text46(flow.get("source")?.get("id") ?? null), targetId7 = text46(flow.get("target")?.get("id") ?? null);
    if (sourceId7 === null || targetId7 === null)
      return false;
    const source3 = nativeListObject(nodes2).TryGetValue(sourceId7);
    if (!source3.found)
      return false;
    const target6 = nodes2.TryGetValue(targetId7);
    if (!target6.found || readNativeWorkflowNodeStencil(target6.value) !== "EndRejectEvent")
      return false;
    const incoming = target6.value.get("incoming");
    if (incoming instanceof NativeJsonDomArray && incoming.count > 1)
      return true;
    if (!["CandidateTask", "MultiAssignmentTask"].includes(readNativeWorkflowNodeStencil(source3.value)) || text46(source3.value.get("properties")?.get("tasktype") ?? null) !== "approve")
      return false;
    const value3 = flow.get("properties")?.get("conditioninfo"), conditions = value3 instanceof NativeJsonDomArray ? value3 : new NativeJsonDomArray(void 0, void 0, flow.hashContext);
    return readNativeWorkflowTaskOutcomeCondition(conditions, this.Outcomes) === "Rejected";
  }
  HasOnlyRejectOutgoingFlow(source3, flows, nodes2) {
    const sourceId7 = id4(source3), outgoing = [...filterSequence(flows, (flow) => text46(nativeListObject(flow).get("source")?.get("id") ?? null) === sourceId7)];
    return outgoing.length === 1 && this.IsRejectEndFlow(outgoing[0], nodes2);
  }
  IsLoopFeedbackFlow(flow, nodes2) {
    const sourceId7 = text46(nativeListObject(flow).get("source")?.get("id") ?? null), targetId7 = text46(flow.get("target")?.get("id") ?? null);
    if (sourceId7 === null || targetId7 === null)
      return false;
    const source3 = nativeListObject(nodes2).TryGetValue(sourceId7);
    if (!source3.found || readNativeWorkflowNodeStencil(source3.value) !== "Loop")
      return false;
    return text46(source3.value.get("bodyRef")) !== targetId7;
  }
  FindFeedbackFlows(nodes2, flows, byId, context3) {
    const p = this.Primitives, feedback = p.CreateObjectSet();
    const groups = p.GroupByString(filterSequence(flows, (flow) => !feedback.Contains(flow)), (flow) => nativeListObject(nativeListObject(flow.get("source")).get("id")).getValue(nativeJsonDomTypes.string), "default");
    const outgoing = p.ToOrdinalDictionary(groups, (group4) => group4.Key, (group4) => [...p.OrderBy(group4, (flow) => nativeWorkflowLayoutAliasOf(context3, byId.Get(nativeListObject(nativeListObject(flow.get("target")).get("id")).getValue(nativeJsonDomTypes.string))), "ordinal-string")], p.Types.NodeArray);
    const state2 = p.CreateOrdinalDictionary(p.Types.Int32);
    const ordered2 = p.ThenBy(p.OrderBy(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "StartNoneEvent" ? 0 : 1, "int32"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string");
    for (const node3 of ordered2)
      visit3(id4(node3));
    return [...feedback];
    function visit3(identity2) {
      if (state2.ContainsKey(identity2))
        return;
      state2.Set(identity2, 1);
      for (const flow of outgoing.GetValueOrDefault(identity2) ?? []) {
        const target6 = nativeListObject(nativeListObject(flow.get("target")).get("id")).getValue(nativeJsonDomTypes.string);
        if (state2.GetValueOrDefault(target6) === 1)
          feedback.Add(flow);
        else
          visit3(target6);
      }
      state2.Set(identity2, 2);
    }
  }
  GetOrderedComponents(nodes2, flows, context3) {
    const p = this.Primitives, byId = p.ToOrdinalDictionary(nodes2, id4, (node3) => node3, p.Types.Node), neighbors = p.ToOrdinalDictionary(byId.Keys, (value3) => value3, () => [], p.Types.StringList);
    for (const flow of nativeListEnumerable(flows)) {
      const source3 = text46(nativeListObject(flow).get("source")?.get("id") ?? null), target6 = text46(flow.get("target")?.get("id") ?? null);
      if (source3 === null || target6 === null || !neighbors.ContainsKey(source3) || !neighbors.ContainsKey(target6))
        continue;
      neighbors.Get(source3).push(target6);
      neighbors.Get(target6).push(source3);
    }
    const remaining = p.CreateOrdinalStringSet(byId.Keys), components = [];
    while (remaining.Count > 0) {
      const root2 = p.First(p.OrderBy(remaining, (value3) => nativeWorkflowLayoutAliasOf(context3, byId.Get(value3)), "ordinal-string"));
      const pending = p.CreateStringQueue([root2]), componentIds = [];
      for (; ; ) {
        const item3 = pending.TryDequeue();
        if (!item3.found)
          break;
        const identity2 = item3.value;
        if (!remaining.Remove(identity2))
          continue;
        componentIds.push(identity2);
        for (const neighbor of neighbors.Get(identity2))
          pending.Enqueue(neighbor);
      }
      components.push([...mapNativeListSequence(componentIds, (value3) => byId.Get(value3))]);
    }
    return [...p.ThenBy(p.OrderBy(components, (component3) => component3.some((node3) => readNativeWorkflowNodeStencil(node3) === "SignalEvent"), "boolean"), (component3) => p.MinOrdinalString(mapNativeListSequence(component3, (node3) => nativeWorkflowLayoutAliasOf(context3, node3))), "ordinal-string")];
  }
};

// dist/core/domains/dashboard-page/native-analytics-control-configuration.js
var nativeAnalyticsControlSchemaDirectory = "schemas/control";
var nativeAnalyticsControlSchemaScopes = ["control"];
var nativeAnalyticsFilterOperators = /* @__PURE__ */ new Map([
  ["equals", "0"],
  ["lessThanOrEqual", "1"],
  ["greaterThanOrEqual", "2"],
  ["greaterThan", "3"],
  ["lessThan", "4"],
  ["notEqual", "5"],
  ["empty", "6"],
  ["notEmpty", "7"],
  ["startsWith", "8"],
  ["in", "9"],
  ["contains", "10"],
  ["endsWith", "14"],
  ["between", "16"],
  ["notIn", "17"],
  ["notContains", "18"]
]);
var NativeAnalyticsFormulaRequest = class {
  Key;
  Requirement;
  constructor(Key, Requirement) {
    this.Key = Key;
    this.Requirement = Requirement;
  }
};
var NativeAnalyticsDirectFormulaRequest = class {
  Key;
  Source;
  constructor(Key, Source) {
    this.Key = Key;
    this.Source = Source;
  }
};
var NativeAnalyticsConfigurationContinuationState = class {
  ControlType;
  Formulas;
  DirectFormulasApplied;
  constructor(ControlType, Formulas, DirectFormulasApplied) {
    this.ControlType = ControlType;
    this.Formulas = Formulas;
    this.DirectFormulasApplied = DirectFormulasApplied;
  }
};
var ns8 = "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.AnalyticsControlConfigureTool+";
var nativeAnalyticsFormulaRequestJsonType = {
  kind: "object",
  name: ns8 + "FormulaRequest",
  constructorParameters: true,
  members: [{ name: "Key", type: { kind: "string" } }, { name: "Requirement", type: { kind: "string" } }]
};
var nativeAnalyticsDirectFormulaRequestJsonType = {
  kind: "object",
  name: ns8 + "DirectFormulaRequest",
  constructorParameters: true,
  members: [{ name: "Key", type: { kind: "string" } }, { name: "Source", type: { kind: "json-element" } }]
};
var nativeAnalyticsConfigurationContinuationJsonType = { kind: "object", name: ns8 + "ContinuationState", constructorParameters: true, members: [
  { name: "ControlType", type: { kind: "string" } },
  { name: "Formulas", type: { kind: "array", element: nativeAnalyticsFormulaRequestJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "DirectFormulasApplied", type: { kind: "int32" } }
] };
function argument50(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var str7 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
var NativeAnalyticsControlConfiguration = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Primitives.HashContext);
  }
  AddConfigurationValue(target6, name, value3) {
    if (value3 === null || typeof value3 === "string" && isBuilderWhitespace(value3))
      return;
    const element18 = value3 instanceof NativeJsonElement ? value3 : value3 instanceof NativeJsonDocument ? value3.rootElement.clone() : this.Primitives.SerializeDefaultObjectToElement(value3);
    nativeListObject(target6).set(name, NativeJsonDomNode.parse(element18.getRawText(), void 0, {}, this.Primitives.HashContext));
  }
  ConfigureExtensionEnvelope(extension3, type3, controlId) {
    if (controlId === null || isBuilderWhitespace(controlId))
      throw new NativeChildRuntimeError("InvalidOperationException", "Analytics control must have an id before its extension can be configured.");
    nativeListObject(extension3).set("category", str7("___Pivot___"));
    extension3.set("key", str7(type3 === "pivot-table" ? "PivotTable" : type3));
    extension3.set("i", str7(controlId));
  }
  GetOrCreateExtensionAttributes(extension3) {
    const attributes4 = nativeListObject(extension3).get("attr");
    if (attributes4 instanceof NativeJsonDomObject)
      return attributes4;
    const migrated = this.Object();
    for (const [key2, value3] of [...extension3]) {
      if (["category", "key", "i", "attr"].includes(key2))
        continue;
      migrated.set(key2, value3?.deepClone() ?? null);
      extension3.remove(key2);
    }
    extension3.set("attr", migrated);
    return migrated;
  }
  ConfigureSource(exts, source3) {
    source3 = this.RequireJsonKind(source3, "Object", "configuration.source");
    nativeListObject(exts).set("AppID", str7(this.ReadAppId(source3)));
    exts.set("ListID", str7(this.ReadRequiredString(source3, "listId")));
    exts.set("ListSetID", str7(this.ReadRequiredString(source3, "listSetId")));
  }
  BuildDimensions(source3, mapKeys, name) {
    source3 = this.RequireJsonKind(source3, "Array", `configuration.${name}`);
    if (source3.getArrayLength() === 0)
      return new NativeJsonDomArray();
    const result3 = new NativeJsonDomArray();
    let index3 = 0;
    for (const item3 of source3.enumerateArray()) {
      const dimension = this.RequireJsonKind(item3, "Object", `configuration.${name}[${this.Primitives.FormatCurrentCultureInt32(index3)}]`), field3 = this.ReadRequiredString(dimension, "field"), value3 = dimension.tryGetProperty("function");
      const funcName = value3 === void 0 ? "none" : this.ReadNonEmptyString(value3, "function");
      let func;
      switch (funcName) {
        case "none":
          func = "";
          break;
        case "date":
          func = "DATE";
          break;
        case "day":
          func = "DAY";
          break;
        case "month":
          func = "MONTH";
          break;
        case "quarter":
          func = "QUARTER";
          break;
        case "year":
          func = "YEAR";
          break;
        default:
          argument50("Dimension function must be none, date, day, month, quarter, or year.");
      }
      const id11 = mapKeys ? func.length === 0 ? field3 : `${field3}_${func}` : this.ReadOptionalString(dimension, "fieldId") ?? field3;
      const output2 = this.Object();
      output2.set("fieldName", str7(field3));
      output2.set("func", str7(func));
      output2.set("id", str7(id11));
      if (mapKeys)
        output2.set("mapkey", str7("pt_c_" + this.Primitives.FormatCurrentCultureInt32(index3)));
      result3.add(output2);
      index3 = index3 + 1 | 0;
    }
    return result3;
  }
  BuildMeasures(source3, type3) {
    source3 = this.RequireJsonKind(source3, "Array", "configuration.values");
    if (source3.getArrayLength() === 0)
      argument50("configuration.values must be a non-empty array.");
    const result3 = new NativeJsonDomArray();
    let index3 = 0;
    for (const item3 of source3.enumerateArray()) {
      const measure = this.RequireJsonKind(item3, "Object", `configuration.values[${this.Primitives.FormatCurrentCultureInt32(index3)}]`), field3 = this.ReadRequiredString(measure, "field"), aggregation = this.ReadRequiredString(measure, "aggregation");
      let func;
      switch (aggregation) {
        case "count":
          func = "COUNT";
          break;
        case "countDistinct":
          func = "COUNT_DISTINCT";
          break;
        case "sum":
          func = "SUM";
          break;
        case "avg":
          func = "AVG";
          break;
        case "max":
          func = "MAX";
          break;
        case "min":
          func = "MIN";
          break;
        default:
          argument50("Unsupported measure aggregation.");
      }
      const id11 = type3 === "pivot-table" ? `${field3}_${func}` : this.ReadOptionalString(measure, "fieldId") ?? (type3 === "summary" ? field3 : `${field3}_${func}`);
      const output2 = this.Object();
      output2.set("fieldName", str7(field3));
      output2.set("func", str7(func));
      output2.set("id", str7(id11));
      if (type3 === "pivot-table")
        output2.set("mapkey", str7("pt_c_" + this.Primitives.FormatCurrentCultureInt32(index3)));
      result3.add(output2);
      index3 = index3 + 1 | 0;
    }
    return result3;
  }
  ConfigureVariant(exts, type3, value3) {
    const variant = this.ReadNonEmptyString(value3, "configuration.variant");
    let chartType;
    switch (type3 + ":" + variant) {
      case "pie-chart:pie":
        chartType = "0";
        break;
      case "line-chart:line":
        chartType = "1";
        break;
      case "line-chart:area":
        chartType = "6";
        break;
      case "bar-chart:column":
        chartType = "2";
        break;
      case "bar-chart:stacked-column":
        chartType = "3";
        break;
      case "bar-chart:bar":
        chartType = "4";
        break;
      case "bar-chart:stacked-bar":
        chartType = "5";
        break;
      case "funnel-chart:funnel":
        chartType = "7";
        break;
      case "dashboard-chart:gauge":
        chartType = "9";
        break;
      case "colorblock-chart:heatmap":
        chartType = "10";
        break;
      case "pivot-table:pivot":
      case "summary:summary":
        chartType = null;
        break;
      default:
        argument50(`Variant '${variant}' is not supported by analytics control type '${type3}'.`);
    }
    if (type3 === "pivot-table")
      nativeListObject(exts).set("modelType", NativeJsonDomValue.create(3, nativeJsonDomTypes.int32));
    else if (chartType !== null)
      nativeListObject(exts).set("chartType", str7(chartType));
  }
  ConfigureScaleRange(exts, type3, value3) {
    if (type3 !== "dashboard-chart")
      argument50("scaleRange is supported only by dashboard-chart.");
    value3 = this.RequireJsonKind(value3, "Object", "configuration.scaleRange");
    const start = value3.tryGetProperty("start");
    if (start === void 0)
      argument50("scaleRange requires numeric start and end.");
    const end = value3.tryGetProperty("end");
    if (end === void 0 || start.valueKind !== "Number" || end.valueKind !== "Number")
      argument50("scaleRange requires numeric start and end.");
    if (this.Primitives.GetDouble(start) > this.Primitives.GetDouble(end))
      argument50("scaleRange.start cannot exceed scaleRange.end.");
    nativeListObject(exts).set("scaleRange", NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, this.Primitives.HashContext));
  }
  ConfigureSort(settings3, value3, supportedSorts) {
    const sort = this.ReadNonEmptyString(value3, "configuration.sort");
    let persisted2;
    switch (sort) {
      case "categoryAscending":
        persisted2 = "categoryField_0";
        break;
      case "categoryDescending":
        persisted2 = "categoryField_1";
        break;
      case "subCategoryAscending":
        persisted2 = "subCategoryField_0";
        break;
      case "subCategoryDescending":
        persisted2 = "subCategoryField_1";
        break;
      case "valueAscending":
        persisted2 = "valueField_0";
        break;
      case "valueDescending":
        persisted2 = "valueField_1";
        break;
      default:
        argument50("sort must be categoryAscending, categoryDescending, subCategoryAscending, subCategoryDescending, valueAscending, or valueDescending.");
    }
    const rows5 = this.Count(settings3, "rows"), values3 = this.Count(settings3, "values");
    if (persisted2.startsWith("categoryField") && rows5 < 1)
      argument50("Category sorting requires a first row dimension.");
    if (persisted2.startsWith("subCategoryField") && rows5 < 2)
      argument50("Sub-category sorting requires a second row dimension.");
    if (persisted2.startsWith("valueField") && values3 < 1)
      argument50("Value sorting requires a value measure.");
    if (!nativeListObject(supportedSorts).has(persisted2))
      argument50(`The current analytics control Schema does not support sort '${sort}'.`);
    settings3.set("sort", str7(persisted2));
  }
  ValidateSettings(type3, settings3) {
    const rows5 = this.Count(settings3, "rows"), columns = this.Count(settings3, "columns"), values3 = this.Count(settings3, "values");
    if (values3 === 0)
      argument50(`Analytics control '${type3}' requires at least one value measure.`);
    if (type3 === "bar-chart" || type3 === "line-chart") {
      const dimensionless = type3 === "bar-chart" && rows5 === 0 && values3 === 2, invalidRows = rows5 < 1 || rows5 > 2, invalidValues = values3 < 1 || values3 > 2, invalidColumns = columns !== 0, conflicting = rows5 === 2 && values3 === 2;
      if (invalidRows && !dimensionless || invalidValues || invalidColumns || conflicting)
        argument50(type3 === "bar-chart" ? "Analytics control 'bar-chart' requires one or two rows, except that exactly two value measures may be configured without rows; a second row and second value cannot be combined." : `Analytics control '${type3}' requires one or two rows and values.`);
      return;
    }
    if (type3 === "summary" || type3 === "dashboard-chart") {
      if (rows5 !== 0 || columns !== 0 || values3 !== 1)
        argument50(`Analytics control '${type3}' supports exactly one value and no rows or columns.`);
      return;
    }
    if (type3 === "pie-chart" || type3 === "funnel-chart") {
      if (rows5 < 1 || rows5 > 2 || columns !== 0 || values3 !== 1)
        argument50(type3 === "pie-chart" ? "Analytics control 'pie-chart' requires one or two rows, no columns, and one value." : "Analytics control 'funnel-chart' requires one semantic row, no columns, and one value.");
      if (type3 === "funnel-chart") {
        const funnelRows = settings3.get("rows");
        if (funnelRows instanceof NativeJsonDomArray && funnelRows.count === 1)
          funnelRows.add(null);
      }
      return;
    }
    if (type3 === "colorblock-chart") {
      if (rows5 !== 1 || columns !== 1 || values3 !== 1)
        argument50("Analytics control 'colorblock-chart' requires exactly one row, one column, and one value.");
      return;
    }
    if (type3 === "pivot-table") {
      if (rows5 === 0 || values3 === 0)
        argument50("Analytics control 'pivot-table' requires rows and at least one value; columns may be empty.");
      return;
    }
    if (rows5 === 0 || columns !== 0 || values3 !== 1)
      argument50(`Analytics control '${type3}' requires rows and one value, with no columns.`);
  }
  EnsureCreateSelections(type3, operation, configuration2) {
    if (nativeListObject(operation).Kind !== NativeControlOperationKind.Create)
      return;
    if (configuration2.tryGetProperty("values") === void 0)
      argument50("Creating an analytics control requires configuration.values.");
    if (!["summary", "dashboard-chart", "bar-chart"].includes(type3) && configuration2.tryGetProperty("rows") === void 0)
      argument50(`Creating analytics control '${type3}' requires configuration.rows.`);
    if (type3 === "colorblock-chart" && configuration2.tryGetProperty("columns") === void 0)
      argument50(`Creating analytics control '${type3}' requires configuration.columns.`);
  }
  Count(settings3, name) {
    const values3 = nativeListObject(settings3).get(name);
    return values3 instanceof NativeJsonDomArray ? values3.count : 0;
  }
  RequireAnalyticsType(control) {
    const value3 = nativeListObject(control).get("type");
    if (value3 instanceof NativeJsonDomValue) {
      const result3 = value3.tryGetValue(nativeJsonDomTypes.string);
      if (result3.success && isNativeFormAnalyticsControlType(result3.value))
        return result3.value;
    }
    throw new NativeChildRuntimeError("InvalidOperationException", "analytics_control_configure requires an analytics control root.");
  }
  ReadAppId(source3) {
    source3 = this.RequireJsonKind(source3, "Object", "source");
    const value3 = source3.tryGetProperty("appId");
    if (value3 === void 0)
      argument50("source.appId is required.");
    if (value3.valueKind === "String" && !isBuilderWhitespace(value3.getString()))
      return trimBuilderWhitespace(value3.getString());
    if (value3.valueKind === "Number")
      return value3.getRawText();
    return argument50("source.appId must be a non-empty string or integer.");
  }
  ReadRequiredString(source3, name) {
    source3 = this.RequireJsonKind(source3, "Object", `object containing '${name}'`);
    const value3 = source3.tryGetProperty(name);
    return value3 === void 0 ? argument50(`${name} is required.`) : this.ReadNonEmptyString(value3, name);
  }
  ReadOptionalString(source3, name) {
    source3 = this.RequireJsonKind(source3, "Object", `object containing '${name}'`);
    const value3 = source3.tryGetProperty(name);
    return value3 === void 0 ? null : this.ReadNonEmptyString(value3, name);
  }
  ReadNonEmptyString(value3, name) {
    return value3.valueKind === "String" && !isBuilderWhitespace(value3.getString()) ? trimBuilderWhitespace(value3.getString()) : argument50(`${name} must be a non-empty string.`);
  }
  RequireJsonKind(value3, expectedKind, name) {
    if (value3.valueKind === expectedKind)
      return value3;
    return argument50(`${name} must be a JSON ${{ Undefined: "undefined", Object: "object", Array: "array", String: "string", Number: "number", True: "true", False: "false", Null: "null" }[expectedKind]}; quoted JSON is not supported.`);
  }
};
function hasExactNativeAnalyticsReferenceString(element18, name, expected2) {
  const property7 = element18.tryGetProperty(name);
  return property7 !== void 0 && property7.valueKind === "String" && property7.getString() === expected2;
}
function matchesNativeAnalyticsContextIdReference(reference, prefix4, contextId2) {
  return hasExactNativeAnalyticsReferenceString(reference, "type", "expr") && hasExactNativeAnalyticsReferenceString(reference, "exprType", "variable") && hasExactNativeAnalyticsReferenceString(reference, "valueType", "string") && hasExactNativeAnalyticsReferenceString(reference, "id", prefix4 + (contextId2 ?? "")) && hasExactNativeAnalyticsReferenceString(reference, "name", contextId2) && reference.tryGetProperty("key") === void 0 && reference.tryGetProperty("ctx") === void 0;
}
export { NativeWorkflowNodeLayoutGeometry, nativeWorkflowLayoutAliasOf, NativeWorkflowStructuredGatewayBranch, NativeWorkflowStructuredGatewayRegion, NativeWorkflowStructuredGatewayMergeRegion, NativeWorkflowNodeLayoutFlowTopology, NativeWorkflowWrappedLevelSlot, nativeDesignerClientToolBridgeMaxResultBytes, NativeWorkflowRoutePoint, NativeWorkflowOccupiedRoute, NativeWorkflowAlignedFlowRoute, NativeWorkflowAlignedRouteOrientation, NativeWorkflowRouteSegment, NativeWorkflowNodePositionAdjustment, NativeWorkflowTerminalRoute, validateNativeDataReportViewRequests, NativeKanbanCategoryColor, nativeKanbanCategoryColorJsonType, nativeDataReportDraftStateError, NativeDataReportDraftSupportCore, NativeDataReportFilterContinuationState, NativeDataReportFilterField, nativeDataReportFilterContinuationStateJsonType, nativeDataReportFilterFieldJsonType, NativeDataReportFilterPlanningCore, nativeListInitializeDescription, NativeListInitializeContinuationState, nativeListInitializeContinuationStateJsonType, nativeListInitializeFormulaIntentJsonType, nativeListInitializeFormulaResumeJsonType, nativeListInitializeParameters, nativeListInitializeInputSchemaJson, NativeDesignerClientResultValidator, readNativeDesignerGraphIdentity, nativeDesignerShapesToAgentGraph, nativeDesignerGraphToClientShapes, projectNativeDesignerNodeConfigurationResult, NativeDesignerObjectAddress, nativeDesignerObjectAddressJsonType, equalNativeDesignerObjectAddresses, nativeDesignerVariableMutationJsonType, nativeDesignerGraphValidationResultJsonType, nativeDesignerChildArtifactContextJsonType, nativeWorkflowVariableDraftWarningJsonType, nativeWorkflowVariableDraftValidationResultJsonType, nativeDesignerOperationStateJsonType, NativeDesignerOperationState, NativeDesignerBusinessSchemas, validateNativeDesignerSublistBindings, validateNativeWorkflowVariableDraft, isNativeWorkflowTaskOutcomeValidationCondition, validateNativeWorkflowTaskOutcomeFlows, nativeWorkflowNormalEndBehaviorKey, validateNativeWorkflowEquivalentNormalEndNodes, readNativeWorkflowValidationStringValue, validateNativeWorkflowMailTaskRequiredEmailFields, validateNativeWorkflowUserTaskAssignments, validateNativeWorkflowTaskAssignments, validateNativeWorkflowTaskDueDate, validateNativeWorkflowNodeGuidFields, validateNativeWorkflowTaskNotifyRules, descendantsNativeWorkflowValidationElements, isNativeWorkflowLoopBodyOutgoingFlow, validateNativeWorkflowContentListSelections, validateNativeWorkflowLoopTopology, validateNativeWorkflowRequiredNodeTypes, validateNativeWorkflowLoopBodyConnections, reachableNativeWorkflowValidationNodes, validateNativeWorkflowOrdinaryReachabilityAndRoutingNodes, getNativeWorkflowConnectorTopologyIssues, validateNativeWorkflowConnectors, getNativeWorkflowTopologyDiagnostics, validateNativeWorkflowSignalEventBranches, NativeDataReportDesignerGraphMerge, setNativeTableCellPosition, NativeDesignerClientToolStatus, NativeDesignerClientToolCall, NativeDesignerClientToolReceipt, NativeDesignerClientToolOptions, nativeDesignerClientToolStatusJsonType, nativeDesignerClientToolCallJsonType, nativeDesignerClientToolOptionsJsonType, nativeDesignerClientToolReceiptJsonType, NativeWorkflowAxisBand, NativeWorkflowLayoutRect, nativeWorkflowNodePositionAdjustmentJsonType, NativeCollectionActionUsage, NativeCollectionActionContinuationState, NativeCollectionActionUpsertRequest, nativeCollectionActionUsageJsonType, nativeCollectionActionContinuationStateJsonType, nativeCollectionActionUpsertRequestJsonType, NativeCollectionActionSupport, nativeAnalyticsControlSchemaDirectory, nativeAnalyticsControlSchemaScopes, nativeAnalyticsFilterOperators, NativeAnalyticsFormulaRequest, NativeAnalyticsDirectFormulaRequest, NativeAnalyticsConfigurationContinuationState, nativeAnalyticsFormulaRequestJsonType, nativeAnalyticsDirectFormulaRequestJsonType, nativeAnalyticsConfigurationContinuationJsonType, NativeAnalyticsControlConfiguration, hasExactNativeAnalyticsReferenceString, matchesNativeAnalyticsContextIdReference };
