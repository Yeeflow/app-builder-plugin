import "./chunk-3DYTH6TW-part29.js";
import { NativeChildRuntimeError, isBuilderWhitespace, anyNativeListSequence, deserializeNativeJson, nativeListObject, mapNativeListSequence, NativeJsonDocument, trimBuilderWhitespace, nativeJsonDomTypes, NativeCollectionSceneToolSupport, NativeJsonDomObject, NativeJsonDomValue, nativeChildAgentRequest, NativeCollectionActionContinuationState, nativeCollectionActionContinuationStateJsonType, NativeJsonDomNode, NativeFormJsonPointer, nativeDataListMetadataJsonTypes, NativeAgentArtifactSource, readNativeFormulaDashboardFrame, matchesNativeAnalyticsContextIdReference, applyNativeDashboardTrustedFieldMeasure, applyNativeDashboardTrustedSort, NativeControlOperationKind, NativeJsonDomArray, emptyNativeContextScope, filterSequence, NativeDirectFormulaBuildError, NativeAnalyticsConfigurationContinuationState, nativeAnalyticsControlSchemaDirectory, nativeAnalyticsControlSchemaScopes, nativeAnalyticsFilterOperators, NativeAnalyticsFormulaRequest, NativeAnalyticsDirectFormulaRequest, nativeAnalyticsConfigurationContinuationJsonType, isNativeFormAnalyticsControlType, getNativeControlSchemaReferences, normalizeNativeFormAnalyticsOptionalId, nativeFormFindById, nativeFormDomView, nativeFormDomNode, NativeFormAnalyticsContinuationState, nativeFormAnalyticsContinuationJsonType, readRequiredNativeFormAnalyticsString, containsNativeFormAnalyticsControlId, NativeDomainDesignerAddress, elementEquals, singleNativeListSequence, NativeJsonElement, allNativeListSequence, NativeDomainDesignerOperationState, NativeJsonValueError, NativeDesignerAgentTypes, NativeDesignerClientToolOptions, NativeDesignerClientToolBridgeCore, nativeDesignerClientToolBridgeMaxResultBytes, NativeDesignerClientToolCall, nativeDesignerJsonPayloadWireOptions, NativeDesignerClientToolStatus, NativeTaskStatus, NativeSuspendReason, throwNativeTableArgumentOutOfRange, ensureNativeTableExistingCellsFit, getNativeTableCellRow, createNativeTableHeadingRequest, setNativeTableCellPosition, getNativeTableAddCellsDimensions, tryGetNativeTableCellIndex, serializeNativeJson, readNativeTableExistingMergeCells, NativeTableMergedRegion, validateNativeTableMergedRegion } from "./chunk-3DYTH6TW-part0.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform } from "./chunk-3DYTH6TW-part11.js";
import { bindNativeDataReportStateInterface, resolveNativeDataReportDelegationChildResources } from "./chunk-3DYTH6TW-part27.js";
import { NativeWorkflowCollectionControlAgentContext, NativeWorkflowKanbanControlAgentContext, NativeDashboardAgentContext } from "./chunk-3DYTH6TW-part19.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { NativeAgentContextRuntime, NativeAgentContextRegistrationRuntime, designerReceiptHash, NativeTaskRuntimeStateAccessor } from "./chunk-3DYTH6TW-part10.js";
import { NativeListFormAgentContext } from "./chunk-3DYTH6TW-part18.js";
import { NativeAnalyticsFormSupport } from "./chunk-3DYTH6TW-part20.js";
import { NativeDesignerChatScopeSupport, NativeDomainDesignerChatContext, NativeDesignerChatState, NativeScopedDesignerDraftDomain, NativeDomainDesignerEditTool, NativeDomainDesignerOperation } from "./chunk-3DYTH6TW-part21.js";
import { NativeAgentContextAccessorRuntime } from "./chunk-3DYTH6TW-part15.js";
import { getNativeTableLayoutDefinition } from "./chunk-3DYTH6TW-part29.js";


// dist/runtime/native-data-report-get-samples-tool.js
var NativeDataReportSampleEntry = class {
  Id;
  Name;
  Description;
  File;
  Tags;
  constructor(Id, Name, Description, File, Tags) {
    this.Id = Id;
    this.Name = Name;
    this.Description = Description;
    this.File = File;
    this.Tags = Tags;
  }
};
var NativeDataReportSampleIndex = class {
  Samples;
  constructor(Samples) {
    this.Samples = Samples;
  }
};
var nativeDataReportSampleEntryJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportGetSamplesTool+SampleEntry", constructorParameters: true, members: [
  { name: "Id", type: { kind: "string" } },
  { name: "Name", type: { kind: "string" } },
  { name: "Description", type: { kind: "string" } },
  { name: "File", type: { kind: "string" } },
  { name: "Tags", type: { kind: "array", element: { kind: "string" } } }
] };
var nativeDataReportSampleIndexJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportGetSamplesTool+SampleIndex", constructorParameters: true, members: [
  { name: "Samples", type: { kind: "array", element: nativeDataReportSampleEntryJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } }
] };
var components = /* @__PURE__ */ new Set(["merge", "append", "group-by", "data-filter", "field-settings", "remove-duplicate", "data-output", "sequence-flow"]);
function invalidData15(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function blank10(value) {
  return value === null || isBuilderWhitespace(value);
}
var NativeDataReportGetSamplesHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ExecuteAsync(component, sampleIds = null, cancellationToken) {
    const b = this.Bindings, resourceCatalog = b.ResourceCatalog, allowedResourceScopes = b.AllowedResourceScopes;
    if (!components.has(component))
      return NativeToolExecutionResult.Reject("datareport_sample_component_invalid", "Select a supported Data Report component.");
    const requestedIds = sampleIds ?? [];
    if (requestedIds.length > 3 || anyNativeListSequence(requestedIds, (id3) => id3 === null || isBuilderWhitespace(id3)) || [...b.DistinctOrdinal(requestedIds)].length !== requestedIds.length)
      return NativeToolExecutionResult.Reject("datareport_sample_ids_invalid", "Select at most three unique, non-empty indexed sample IDs.");
    const directory2 = `samples/datareport/components/${component ?? ""}`, indexDocument = await resourceCatalog.GetAsync(`${directory2}/index.json`, allowedResourceScopes, cancellationToken);
    if (indexDocument === null)
      return NativeToolExecutionResult.Reject("datareport_sample_index_unavailable", `No teaching sample index is available for '${component ?? ""}'.`);
    const index = deserializeNativeJson(indexDocument.Content, nativeDataReportSampleIndexJsonType, "web");
    if (index === null)
      invalidData15(`Data Report sample index '${component ?? ""}' is invalid.`);
    const entries = index.Samples ?? invalidData15(`Data Report sample index '${component ?? ""}' requires samples.`);
    if (anyNativeListSequence(entries, (entry) => entry === null || blank10(entry.Id) || blank10(entry.Name) || blank10(entry.File) || b.IndexOfAny(entry.File, ["/", "\\", ":"]) >= 0 || !nativeListObject(entry.File).endsWith(".json")) || [...b.DistinctOrdinal(mapNativeListSequence(entries, (entry) => nativeListObject(entry).Id))].length !== entries.length)
      invalidData15(`Data Report sample index '${component ?? ""}' contains invalid or duplicated entries.`);
    if (requestedIds.length === 0)
      return NativeToolExecutionResult.Ok({ component, samples: mapNativeListSequence(entries, (entry) => ({ id: nativeListObject(entry).Id, name: entry.Name, description: entry.Description, tags: entry.Tags })) });
    const indexed = b.Dictionary.ToOrdinal(entries, (entry) => nativeListObject(entry).Id, (entry) => entry);
    if (anyNativeListSequence(requestedIds, (id3) => !b.Dictionary.ContainsKey(indexed, id3)))
      return NativeToolExecutionResult.Reject("datareport_sample_not_found", "Use only sample IDs from the selected component's index.");
    const loaded = [];
    for (const id3 of requestedIds) {
      const entry = b.Dictionary.Get(indexed, id3), document = await resourceCatalog.GetAsync(`${directory2}/${nativeListObject(entry).File ?? ""}`, allowedResourceScopes, cancellationToken);
      if (document === null)
        return NativeToolExecutionResult.Reject("datareport_sample_unavailable", `Indexed sample '${id3 ?? ""}' is unavailable.`);
      const sample = new NativeJsonDocument(document.Content);
      try {
        loaded.push({ id: id3, sample: sample.rootElement.clone() });
      } finally {
        sample.dispose();
      }
    }
    return NativeToolExecutionResult.Ok({ component, samples: loaded, instruction: "Use only relevant confirmed structure. Replace example identities once and retain required field lineage/mappings; omit tool-owned positions. When preparing a new graph, leave conditions/filters/calculated expressions empty. Register the graph, then delegate filters by nodeId and formulas by nodeId/fieldId; Tools derive fields and apply child results. Do not copy sample tokens or resubmit the final Resource." });
  }
};
var nativeDataReportGetSamplesInputSchema = `{"type":"object","additionalProperties":false,"required":["component"],"properties":{"component":{"type":"string","enum":["merge","append","group-by","data-filter","field-settings","remove-duplicate","data-output","sequence-flow"]},"sampleIds":{"type":"array","maxItems":3,"uniqueItems":true,"items":{"type":"string","minLength":1},"description":"Omit or pass [] to list sample metadata. Otherwise use exact IDs returned by this component's index."}}}`;
var nativeDataReportGetSamplesParameters = [
  { Name: "component", ClrType: "System.String", Description: "Exact component name from the tool's component enum.", Optional: false },
  { Name: "sampleIds", ClrType: "System.String[]", Description: "Up to three exact indexed sample IDs, or [] to list available samples.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDataReportGetSamplesTool = class _NativeDataReportGetSamplesTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_get_samples";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportGetSamplesTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Data Report Samples";
  }
  get Description() {
    return "List indexed teaching samples for one Data Report component, or load up to three exact sample IDs from that index. Samples explain configuration and references; they are not runtime defaults.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeDataReportGetSamplesInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportGetSamplesHandler(this.Operations.GetExecutionBindings(context)), nativeDataReportGetSamplesParameters);
  }
};

// dist/runtime/native-data-report-load-tool.js
function invalid59(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
function json24(message2) {
  throw new NativeChildRuntimeError("JsonException", message2);
}
var NativeDataReportLoadHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ExecuteAsync(reportId, cancellationToken) {
    const b = this.Bindings, accessor = b.Accessor, resources = b.Resources;
    b.ThrowIfNullOrWhiteSpace(reportId, "reportId");
    const context = accessor.GetRequired(b.ContextType);
    if (context.DataReportState.Draft !== null)
      return NativeToolExecutionResult.Reject("datareport_draft_frozen", "Load the existing report before preparing its graph; an already registered draft cannot change report identity.");
    const normalizedId = trimBuilderWhitespace(nativeListObject(reportId));
    if (b.EqualsOrdinalIgnoreCase(context.Requirements.Operation, "create") || context.DataReportState.Definition !== null && !context.DataReportState.IsEditingExisting)
      return NativeToolExecutionResult.Reject("datareport_load_not_allowed", "datareport_load is only available for editing an existing report, not creating a report.");
    const trustedId = context.Requirements.ReportId;
    if (trustedId !== null && normalizedId !== trustedId)
      return NativeToolExecutionResult.Reject("datareport_id_mismatch", "datareport_load must use the exact trusted reportId supplied for this update.", { expectedReportId: trustedId, reportId: normalizedId });
    if (context.Requirements.IsDesignerDraft) {
      const native = context.DataReportState.DesignerBaseline;
      if (native !== null) {
        if (context.Requirements.ReportId === null)
          return NativeToolExecutionResult.Reject("datareport_id_mismatch", "The designer update requires its trusted reportId.");
        try {
          b.DesignerBaseline.ReadResource(native, normalizedId);
        } catch (error2) {
          if (!b.ExceptionIs(error2, "AIBuilderValidationException"))
            throw error2;
          return NativeToolExecutionResult.Reject("datareport_baseline_invalid", b.ExceptionMessage(error2));
        }
        return NativeToolExecutionResult.Ok({ loaded: true, reportId: normalizedId, definition: native });
      }
    }
    if (context.DataReportState.Definition === null && (context.Requirements.IsDesignerDraft || resources === null))
      return NativeToolExecutionResult.Reject("datareport_baseline_missing", "The current Data Report draft baseline is required.");
    let definition = context.DataReportState.Definition ?? await nativeListObject(resources).GetDataReportAsync(normalizedId, cancellationToken) ?? invalid59(`Data Report '${normalizedId}' was not found.`);
    if (nativeListObject(definition.DataReport).Id !== normalizedId || nativeListObject(definition.ListInfo).ListId !== normalizedId)
      invalid59("The loaded Data Report ID must match its backing ListID and requested reportId.");
    try {
      definition = this.NormalizeLegacyViews(definition);
    } catch (error2) {
      if (!b.ExceptionIs(error2, "JsonException"))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_baseline_invalid", "The existing Data Report contains an invalid View LayoutView: " + b.ExceptionMessage(error2));
    }
    await accessor.UpdateStateAsync(b.ContextType, (current) => {
      const operations2 = current.Bindings.State;
      return bindNativeDataReportStateInterface(operations2.WithRecord(current.State, () => ({ Definition: definition, IsEditingExisting: true })), operations2, current.Bindings.DesignerBaseline);
    }, cancellationToken);
    return NativeToolExecutionResult.Ok({ loaded: true, reportId: normalizedId, definition });
  }
  NormalizeLegacyViews(definition) {
    const b = this.Bindings;
    let normalized = null;
    for (let index = 0; index < nativeListObject(definition.Views).length; index++) {
      const view = nativeListObject(definition.Views)[index];
      if (nativeListObject(view).LayoutView.valueKind === "Object")
        continue;
      if (view.LayoutView.valueKind !== "String")
        json24(`views[${b.FormatInt32CurrentCulture(index)}].LayoutView must be a JSON object or a serialized JSON object.`);
      const serialized = view.LayoutView.getString();
      let layout;
      if (serialized === null || isBuilderWhitespace(serialized))
        layout = b.SerializeDefaultEmptyObjectToElement();
      else {
        const document = new NativeJsonDocument(serialized);
        try {
          if (document.rootElement.valueKind !== "Object")
            json24(`views[${b.FormatInt32CurrentCulture(index)}].LayoutView serialized value must contain a JSON object.`);
          layout = document.rootElement.clone();
        } finally {
          document.dispose();
        }
      }
      normalized ??= [...nativeListObject(definition.Views)];
      normalized[index] = b.WithRecord(view, () => ({ LayoutView: layout }));
    }
    return normalized === null ? definition : b.WithRecord(definition, () => ({ Views: normalized }));
  }
};
var nativeDataReportLoadParameters = [{ Name: "reportId", ClrType: "System.String", Description: null, Optional: false }, { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }];
var NativeDataReportLoadTool = class _NativeDataReportLoadTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_load";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportLoadTool.ToolName;
  }
  get EventDisplayName() {
    return "Load Data Report for Editing";
  }
  get Description() {
    return "Load an existing complete Data Report definition by its trusted report ID.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["reportId"]);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportLoadHandler(this.Operations.GetExecutionBindings(context)), nativeDataReportLoadParameters);
  }
};

// dist/runtime/native-collection-action-tools.js
function invalidData16(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function getNativeCollectionActionRoot(root, context) {
  if (nativeListObject(root).get("type")?.getValue(nativeJsonDomTypes.string) === "kanban")
    return root;
  const primaryId = context instanceof NativeWorkflowCollectionControlAgentContext ? nativeListObject(context.State).SelectedSample?.PrimaryCollectionNodeId ?? null : null;
  return NativeCollectionSceneToolSupport.GetPrimaryCollection(root, primaryId);
}
var NativeCollectionActionHandler = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  async ExecuteAsync(operation4, requirement, actionId = null, usage = null, usages = null, cancellationToken) {
    const b = this.Context, request = b.Actions.ParseRequest(operation4, requirement, actionId, usage, usages);
    const root = b.Support.GetCurrentDefinition(b.AgentContext.Current), collection = getNativeCollectionActionRoot(root, b.AgentContext.Current);
    const existingAction = request.ActionId === null ? null : b.Actions.FindAction(collection, request.ActionId);
    if (request.Operation === "update" && existingAction === null)
      return NativeToolExecutionResult.Reject("collection_action_not_found", `Collection Action '${request.ActionId ?? ""}' was not found.`, { actionId: request.ActionId });
    b.Actions.ValidateUsages(root, collection, request.Usages);
    const intent = new NativeJsonDomObject(void 0, void 0, b.Actions.Primitives.HashContext);
    intent.set("operation", NativeJsonDomValue.create(request.Operation === "update" ? "edit" : "create", nativeJsonDomTypes.string));
    intent.set("requirement", NativeJsonDomValue.create(request.Requirement, nativeJsonDomTypes.string));
    intent.set("ownerType", NativeJsonDomValue.create("collection", nativeJsonDomTypes.string));
    const dataSource = collection.get("attrs")?.get("data");
    if (dataSource != null)
      intent.set("collectionDataSource", dataSource.deepClone());
    if (existingAction !== null)
      intent.set("targetAction", existingAction.deepClone());
    const sequence2 = await createNativeChildAgentSequence(b.ChildFactory, [nativeChildAgentRequest({
      AgentType: "ActionAgent",
      UserMessage: b.SerializeDefaultNode(intent),
      DisplayTitle: request.Operation === "create" ? "Create Collection Action" : "Update Collection Action",
      TargetObjectKey: request.ActionId,
      InitialDefinition: existingAction === null ? null : b.SerializeContextNodeToElement(existingAction)
    })], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeCollectionActionContinuationState(request.Operation, request.ActionId, request.Usages), b.ToolResultSerializer);
  }
};
var NativeCollectionActionContinuation = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  async ResumeAsync(context, cancellationToken) {
    if (nativeListObject(nativeListObject(context).ChildResults).length !== 1)
      return NativeToolExecutionResult.Reject("collection_action_child_result_invalid", "Collection Action upsert expected exactly one ActionAgent result.");
    const child3 = nativeListObject(context.ChildResults[0]);
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("collection_action_agent_failed", child3.ErrorMessage ?? "ActionAgent did not produce a completed Collection Action.", { childRunId: nativeListObject(child3.Task).RunId, ErrorCode: child3.ErrorCode });
    const b = this.Context, state2 = b.DeserializeContextContinuation(context.ContinuationState.getRawText(), nativeCollectionActionContinuationStateJsonType) ?? invalidData16("Collection Action continuation state is invalid.");
    const action = NativeJsonDomNode.parse(nativeListObject(child3.Artifact).Content, void 0, {}, b.Actions.Primitives.HashContext)?.asObject() ?? invalidData16("ActionAgent Artifact must be a JSON object.");
    const actionId = b.Actions.ReadRequiredString(action, "id");
    if (state2.ActionId !== null && state2.ActionId !== actionId)
      return NativeToolExecutionResult.Reject("collection_action_id_changed", "ActionAgent changed the immutable Collection Action ID during update.", { expectedActionId: state2.ActionId, actualActionId: actionId });
    if (action.get("type")?.getValue(nativeJsonDomTypes.string) !== "coll")
      return NativeToolExecutionResult.Reject("collection_action_type_invalid", "Collection Action must have root type 'coll'.");
    await b.AgentContext.SetDefinitionAsync(b.Actions.UpsertActionAndBindUsages(b.Support.GetRequiredDefinition(b.AgentContext.Current), action, actionId, state2.Usages), cancellationToken);
    return new NativeToolExecutionResult({ action: { id: actionId, name: b.Actions.ReadRequiredString(action, "name"), type: "coll" }, operation: state2.Operation, usagesUpdated: nativeListObject(state2.Usages).length });
  }
};
var nativeCollectionActionParameters = [
  { Name: "operation", ClrType: "System.String", Description: "Create a new Collection Action or update an existing one.", Optional: false },
  { Name: "requirement", ClrType: "System.String", Description: "Complete Collection Action business behavior, forwarded verbatim to ActionAgent. Put every action_button binding only in usage or usages.", Optional: false },
  { Name: "actionId", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: "Existing Collection Action ID, required for update and omitted for create.", Optional: true, DefaultValue: null },
  { Name: "usage", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: "Optional one Collection action_button to bind after the Action is created or updated.", Optional: true, DefaultValue: null },
  { Name: "usages", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: "Optional Collection action_buttons to bind after the Action is created or updated.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeCollectionUpsertActionTool = class _NativeCollectionUpsertActionTool extends NativeAIBuilderTool {
  Bindings;
  static ToolName = "collection_upsert_action";
  constructor(Bindings) {
    super(createNativeBuilderToolPlatform(Bindings.Base, Bindings.Factory));
    this.Bindings = Bindings;
  }
  get Name() {
    return _NativeCollectionUpsertActionTool.ToolName;
  }
  get EventDisplayName() {
    return "Upsert Collection Action";
  }
  get AgentContextType() {
    return this.Bindings.GetContextType(NativeWorkflowCollectionControlAgentContext);
  }
  get Description() {
    return "Create or update one Collection-owned Action through ActionAgent. The resulting Action is stored in the current Collection attrs.actions, must use type 'coll', and can be bound to existing Collection action_button controls. The requirement is Action behavior only; pass button binding only through usage or usages.";
  }
  get InputSchemaJson() {
    return nativeCollectionActionInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["operation", "actionId"]);
  }
  CreateHandler(context) {
    return this.Bindings.BindHandler(new NativeCollectionActionHandler(this.Bindings.GetExecutionBindings(context)), nativeCollectionActionParameters);
  }
  CreateContinuationHandler(context) {
    return this.Bindings.MaterializeContinuation(new NativeCollectionActionContinuation(this.Bindings.GetExecutionBindings(context)));
  }
};
var NativeKanbanUpsertActionTool = class extends NativeCollectionUpsertActionTool {
  get Name() {
    return "kanban_upsert_action";
  }
  get EventDisplayName() {
    return "Upsert Kanban Action";
  }
  get AgentContextType() {
    return this.Bindings.GetContextType(NativeWorkflowKanbanControlAgentContext);
  }
  get Description() {
    return super.Description.replaceAll("Collection", "Kanban");
  }
  get InputSchemaJson() {
    return super.InputSchemaJson.replaceAll("Collection", "Kanban").replaceAll("collection_configure_children", "kanban_configure_children");
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["operation", "actionId"]);
  }
};
var nativeCollectionActionInputSchema = `{
  "type": "object",
  "additionalProperties": false,
  "required": ["operation", "requirement"],
  "properties": {
    "operation": { "type": "string", "enum": ["create", "update"] },
    "actionId": { "type": "string", "minLength": 1, "maxLength": 128 },
    "requirement": {
      "type": "string",
      "minLength": 1,
      "maxLength": 20000,
      "description": "Only the complete business behavior of the Action. It is forwarded verbatim to ActionAgent, which owns Step selection and Step attribute defaults. Do not include an action_button, button binding, button ID, control_action, or other control-reference details."
    },
    "usages": {
      "type": "array",
      "maxItems": 20,
      "items": { "$ref": "#/$defs/usage" },
      "description": "Optional Collection action buttons to bind after ActionAgent returns the final Action ID."
    },
    "usage": {
      "$ref": "#/$defs/usage",
      "description": "Optional one Collection action button to bind. Use usages to bind the same Action to more than one button."
    }
  },
  "$defs": {
    "usage": {
      "type": "object",
      "additionalProperties": false,
      "required": ["type", "objectId"],
      "properties": {
        "type": { "const": "action_button" },
        "objectId": {
          "type": "string",
          "minLength": 1,
          "description": "ID returned by collection_configure_children for the Collection action_button to bind."
        }
      }
    }
  },
  "allOf": [
    {
      "if": { "properties": { "operation": { "const": "update" } } },
      "then": { "required": ["actionId"] }
    },
    {
      "if": { "properties": { "operation": { "const": "create" } } },
      "then": { "not": { "required": ["actionId"] } }
    }
  ]
}
`;

// dist/runtime/native-collection-formula-tools.js
function argument21(message2, name) {
  throw new NativeChildRuntimeError("ArgumentException", `${message2} (Parameter '${name}')`, null, name);
}
function invalidData17(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeCollectionFormulaHandler = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  async ApplyAsync(path2, formulaArtifactRunId, fields = null, cancellationToken) {
    const b = this.Context, current = b.AgentContext.GetRequired(b.ContextType), root = b.Support.GetCurrentDefinition(current);
    const collection = NativeCollectionSceneToolSupport.GetPrimaryCollection(root, nativeListObject(current.State).SelectedSample?.PrimaryCollectionNodeId ?? null), fullText = path2 === "/attrs/data/fulltext";
    let properties3 = await b.Support.LoadControlConfigurationsAsync("collection", cancellationToken), property = null;
    for (const segment of NativeFormJsonPointer.Parse(path2)) {
      property = properties3.get(segment)?.asObject() ?? argument21("Path is not documented by the Collection Schema.", "path");
      properties3 = property.get("properties")?.asObject() ?? new NativeJsonDomObject(void 0, void 0, b.HashContext);
    }
    if (!fullText && (property?.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) !== true || property.get("valueType")?.getValue(nativeJsonDomTypes.string) !== "array"))
      argument21("Path must be a Collection Schema-marked isFormula array property.", "path");
    const pending = b.ClonePendingFormulaArtifacts(nativeListObject(current.State).PendingFormulaArtifacts), removed = b.RemovePendingFormulaArtifact(pending, formulaArtifactRunId);
    if (!removed.Removed)
      argument21("Formula artifact must be pending and can only be consumed once.", "formulaArtifactRunId");
    const expression = NativeJsonDomNode.parse(nativeListObject(removed.Value).Expression.getRawText(), void 0, {}, b.HashContext)?.asArray() ?? invalidData17("Formula artifact must contain an expression array.");
    if (expression.count === 0)
      invalidData17("Formula artifact must contain a non-empty expression array.");
    if (path2 === "/attrs/data/sortingfilter")
      b.Query.ValidateSorting(b, collection, expression);
    const value = fullText ? await b.Query.BuildFullTextAsync(b, collection, fields, expression, cancellationToken) : expression;
    NativeFormJsonPointer.Set(collection, path2, value);
    await b.AgentContext.UpdateStateAsync(b.ContextType, (state2) => b.WithCollectionState(state2.State, () => ({ Definition: b.SerializeDefaultNodeToElement(root), PendingFormulaArtifacts: pending })), cancellationToken);
    return new NativeToolExecutionResult({ applied: true, path: path2 });
  }
};
var nativeCollectionFormulaParameters = [
  { Name: "path", ClrType: "System.String", Description: null, Optional: false },
  { Name: "formulaArtifactRunId", ClrType: "System.String", Description: null, Optional: false },
  { Name: "fields", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: null, Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeCollectionApplyFormulaTool = class extends NativeAIBuilderTool {
  Bindings;
  constructor(Bindings) {
    super(createNativeBuilderToolPlatform(Bindings.Base, Bindings.Factory));
    this.Bindings = Bindings;
  }
  get Name() {
    return "collection_apply_formula";
  }
  get EventDisplayName() {
    return "Apply Collection Formula";
  }
  get Description() {
    return "Apply one pending Formula artifact to one exact Schema-marked isFormula array property of the Collection root. Use /attrs/data/fulltext with fields for keyword search on the bound non-Data-Report source; /attrs/data/sortingfilter accepts only a direct sorting-filters variable. Paths are relative to the primary Collection, including scene layouts. Data filters and display rules use their dedicated Tools; never pass Formula tokens.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.Bindings.BindHandler(new NativeCollectionFormulaHandler(this.Bindings.GetExecutionBindings(context)), nativeCollectionFormulaParameters);
  }
};

// dist/runtime/native-data-report-node-property-context.js
var NativeDataReportNodePropertyRequirements = class {
  TargetNodeId;
  FilterFields = [];
  constructor(TargetNodeId) {
    this.TargetNodeId = TargetNodeId;
  }
};
function blank11(value) {
  return value === null || isBuilderWhitespace(value);
}
var nativeDataReportNodePropertyRequirementsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.DataReportNodePropertyRequirements", constructorParameters: true, members: [
  { name: "TargetNodeId", type: { kind: "string" } },
  { name: "FilterFields", type: { kind: "array", element: nativeDataListMetadataJsonTypes.DataListFieldMetadata, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [], constructorParameter: false }
] };
var nativeDataReportNodePropertyStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.DataReportNodePropertyState", members: [
  { name: "Definition", type: { kind: "json-element", nullable: true } },
  { name: "CompiledConditions", type: { kind: "json-element", nullable: true } },
  { name: "CompiledFilters", type: { kind: "json-element", nullable: true } }
] };
function bindNativeDataReportNodePropertyStateInterface(value, operations2) {
  operations2.BindStateInterface(value, {
    GetDefinition: () => operations2.GetStateData(value).Definition,
    WithDefinition: (definition) => bindNativeDataReportNodePropertyStateInterface(operations2.WithRecord(value, () => ({ Definition: definition.clone() })), operations2)
  });
  return value;
}
var NativeDataReportNodePropertyAgentContext = class _NativeDataReportNodePropertyAgentContext extends NativeAgentContextRuntime {
  Bindings;
  AgentType = "DataReportNodePropertyAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, Bindings.RequirementsType, Bindings.State.Type, Bindings.HashContext);
    this.Bindings = Bindings;
    bindNativeDataReportNodePropertyStateInterface(state2, Bindings.State);
  }
  get NodePropertyState() {
    return this.Bindings.State.GetStateData(this.State);
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("DataReportNodePropertyAgent", (execution, requirements2, state2) => new _NativeDataReportNodePropertyAgentContext(execution, requirements2, state2, bindings), bindings.State.Constructor, {
      requirementsType: bindings.RequirementsType,
      stateType: bindings.State.Type,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (value) => value instanceof _NativeDataReportNodePropertyAgentContext,
      childRequirementsFactory: (creation2) => createNativeDataReportNodePropertyRequirements(creation2, bindings),
      artifactSource: NativeAgentArtifactSource.ModelResponse
    });
  }
};
function createNativeDataReportNodePropertyRequirements(creation2, bindings) {
  const requirements2 = new NativeDataReportNodePropertyRequirements(creation2.TargetObjectKey ?? (() => {
    throw new NativeChildRuntimeError("ArgumentException", "A target node ID is required.");
  })());
  const node = creation2.InitialDefinition;
  if (node === null || blank11(creation2.Task.TaskInput))
    return requirements2;
  const stencil = node.getProperty("stencil").getProperty("id").getString();
  if (stencil !== "filter" && stencil !== "input")
    return requirements2;
  const document = new NativeJsonDocument(creation2.Task.TaskInput);
  try {
    const input2 = document.rootElement;
    if (stencil === "input")
      return bindings.WithRecord(requirements2, () => ({ FilterFields: deserializeNativeJson(input2.getProperty("sourceListFields").getRawText(), { kind: "array", element: nativeDataListMetadataJsonTypes.DataListFieldMetadata }, "default") ?? [] }));
    return bindings.WithRecord(requirements2, () => ({ FilterFields: [...mapNativeListSequence(bindings.SelectMany(input2.getProperty("inputs").enumerateArray(), (edge) => edge.getProperty("fields").enumerateArray()), (field) => {
      const id3 = field.getProperty("Id").getString();
      return { FieldID: id3, FieldName: id3, InternalName: id3, Type: field.getProperty("Type").getString(), DisplayName: field.getProperty("Name").getString(), IsUnique: false, IsSystem: false, ReadOnly: false, Rules: field.getProperty("Rules").clone(), DefaultValue: null };
    })] }));
  } finally {
    document.dispose();
  }
}

// dist/runtime/native-data-report-node-filter-tool.js
var NativeDataReportNodeFilterState = class {
  Current;
  Mode;
  LiteralOnly;
  Fields;
  constructor(Current, Mode, LiteralOnly, Fields) {
    this.Current = Current;
    this.Mode = Mode;
    this.LiteralOnly = LiteralOnly;
    this.Fields = Fields;
  }
};
var nativeDataReportNodeFilterStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportNodeFilterTool+FilterState", constructorParameters: true, members: [
  { name: "Current", type: { kind: "json-element" } },
  { name: "Mode", type: { kind: "string" } },
  { name: "LiteralOnly", type: { kind: "boolean" } },
  { name: "Fields", type: { kind: "array", element: nativeDataListMetadataJsonTypes.DataListFieldMetadata, collection: "System.Collections.Generic.IReadOnlyList`1" } }
] };
var NativeDataReportNodeFilterHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ExecuteAsync(requirement, mode = null, ct) {
    const b = this.Bindings, context = b.Factory, agent2 = context.AgentContext.GetRequired(b.ContextType), node = agent2.NodePropertyState.Definition;
    if (requirement === null || isBuilderWhitespace(requirement) || node === null || node.getProperty("id").getString() !== agent2.Requirements.TargetNodeId)
      return NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "A filter requirement and a trusted target node are required.");
    const stencil = node.getProperty("stencil").getProperty("id").getString();
    if (stencil !== "filter" && stencil !== "input")
      return NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "The current node does not support filter conditions.");
    const current = node.getProperty("properties").getProperty("conditions");
    mode ??= current.getArrayLength() === 0 ? "create" : "modify";
    if (mode !== "create" && mode !== "modify" && mode !== "replace" && mode !== "append" && mode !== "delete")
      return NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "Unsupported filter edit mode.");
    const fields = agent2.Requirements.FilterFields;
    if (nativeListObject(fields).length === 0)
      return NativeToolExecutionResult.Reject("datareport_filter_fields_invalid", "No trusted filter fields are available for this node.");
    const literalOnly = stencil === "filter", sequence2 = await createNativeChildAgentSequence(context, [b.FilterPlanning.CreateRequest(b.SerializeDefaultStringToElement(requirement), mode, current, literalOnly, fields)], ct);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeDataReportNodeFilterState(current, mode, literalOnly, fields), b.StorageSerializer);
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings;
    let artifact;
    if (context.ChildResults.length !== 1 || !nativeListObject(context.ChildResults[0]).IsSuccessful || nativeListObject(context.ChildResults[0].Task).AgentType !== "FilterPlanningAgent" || (artifact = context.ChildResults[0].Artifact) === null || artifact.ArtifactType !== "data-filter-plan")
      return NativeToolExecutionResult.Reject("datareport_filter_agent_failed", context.ChildResults[0]?.ErrorMessage ?? "FilterPlanningAgent did not return a filter plan.");
    const state2 = deserializeNativeJson(context.ContinuationState.getRawText(), nativeDataReportNodeFilterStateJsonType, "default");
    try {
      const [conditions, filters] = b.FilterPlanning.Bindings.Core.Compile(artifact.Content, nativeListObject(state2).Current, state2.Mode, state2.LiteralOnly, state2.Fields);
      await context.AgentContext.UpdateStateAsync(b.ContextType, (agent2) => bindNativeDataReportNodePropertyStateInterface(agent2.Bindings.State.WithRecord(agent2.State, () => ({ CompiledConditions: conditions, CompiledFilters: filters })), agent2.Bindings.State), cancellationToken);
      return filters === null ? NativeToolExecutionResult.Ok({ conditions }) : NativeToolExecutionResult.Ok({ conditions, filters });
    } catch (error2) {
      if (!["ArgumentException", "JsonException", "FilterClarificationException"].some((family) => b.ExceptionIs(error2, family)))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_filter_artifact_invalid", b.ExceptionMessage(error2));
    }
  }
};
var nativeDataReportNodeFilterParameters = [{ Name: "requirement", ClrType: "System.String", Description: null, Optional: false }, { Name: "mode", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null }, { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }];
var NativeDataReportNodeFilterTool = class extends NativeAIBuilderTool {
  Operations;
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return "datareport_edit_node_filter";
  }
  get EventDisplayName() {
    return "Edit Data Report Node Filter";
  }
  get Description() {
    return "Plan and compile filter conditions for the current node. Pass the confirmed filter requirement and optional mode (modify, replace, append, delete). Use the returned properties verbatim for conditions and filters.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportNodeFilterHandler(this.Operations.GetExecutionBindings(context)), nativeDataReportNodeFilterParameters);
  }
  CreateContinuationHandler(context) {
    return this.Operations.BindContinuation(new NativeDataReportNodeFilterHandler(this.Operations.GetExecutionBindings(context)));
  }
};

// dist/runtime/native-analytics-variable-references.js
var NativeAnalyticsVariableReferences = class {
  ListFormBindings;
  Primitives;
  constructor(ListFormBindings, Primitives) {
    this.ListFormBindings = ListFormBindings;
    this.Primitives = Primitives;
  }
  IsDashboardVariableReference(contextScope, reference2) {
    const dashboard = this.Primitives.LastOrDefaultFrame(nativeListObject(contextScope).Frames, (frame2) => nativeListObject(frame2).Kind === NativeDashboardAgentContext.FrameKind);
    const data3 = dashboard === null ? null : readNativeFormulaDashboardFrame(dashboard);
    if (data3 === null)
      return false;
    return anyNativeListSequence(nativeListObject(data3.Variables).TempVars, (variable) => matchesNativeAnalyticsContextIdReference(reference2, "__temp_", nativeListObject(variable).Id)) || anyNativeListSequence(nativeListObject(data3.Variables).Filter, (variable) => matchesNativeAnalyticsContextIdReference(reference2, "__filter_", nativeListObject(variable).Id));
  }
  IsListFormVariableReference(contextScope, reference2) {
    let data3;
    try {
      data3 = NativeListFormAgentContext.GetRequiredFrame(contextScope, this.ListFormBindings);
    } catch (error2) {
      if (this.Primitives.IsExecutionStateException(error2))
        return false;
      throw error2;
    }
    return anyNativeListSequence(nativeListObject(data3.Variables).TempVars, (variable) => matchesNativeAnalyticsContextIdReference(reference2, "__temp_", nativeListObject(variable).Id)) || anyNativeListSequence(nativeListObject(data3.Variables).Filter, (variable) => matchesNativeAnalyticsContextIdReference(reference2, "__filter_", nativeListObject(variable).Id));
  }
};

// dist/runtime/native-analytics-control-configure-tool.js
function argument22(message2, parameter2) {
  throw new NativeChildRuntimeError("ArgumentException", parameter2 === void 0 ? message2 : `${message2} (Parameter '${parameter2}')`, null, parameter2 ?? null);
}
function invalid60(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var str2 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var text16 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeAnalyticsControlConfigureHandler = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  async ConfigureAsync(label3 = null, source2 = null, variant = null, rows3 = null, columns = null, values = null, filters = null, sort = null, scaleRange = null, cancellationToken) {
    const b = this.Context, control = b.Support.GetCurrentDefinition(b.AgentContext.Current), type3 = b.Core.RequireAnalyticsType(control), operation4 = b.Support.ReadOperation(b.AgentContext.Current);
    const configurationNode = b.Core.Object();
    for (const [name, value] of [["label", label3], ["source", source2], ["variant", variant], ["rows", rows3], ["columns", columns], ["values", values], ["filters", filters], ["sort", sort], ["scaleRange", scaleRange]])
      b.Core.AddConfigurationValue(configurationNode, name, value);
    if (b.AgentContext.Current.AgentType === "DashboardAnalyticsControlAgent") {
      const analytics = b.AgentContext.GetRequired(b.AnalyticsContextType);
      applyNativeDashboardTrustedFieldMeasure(configurationNode, nativeListObject(analytics.Requirements).ControlIntent, b.IntentOperations, type3 === "pivot-table");
      applyNativeDashboardTrustedSort(configurationNode, nativeListObject(analytics.Requirements).ControlIntent, b.IntentOperations);
    }
    const configuration2 = b.SerializeDefaultNodeToElement(configurationNode), extension = control.get("exts")?.asObject() ?? b.Core.Object();
    control.set("exts", extension);
    b.Core.ConfigureExtensionEnvelope(extension, type3, text16(control.get("id")));
    const exts = b.Core.GetOrCreateExtensionAttributes(extension);
    const labelElement = configuration2.tryGetProperty("label");
    if (labelElement !== void 0) {
      control.set("label", str2(b.Core.ReadNonEmptyString(labelElement, "configuration.label")));
      if (type3 === "dashboard-chart")
        exts.set("label", nativeListObject(control.get("label")).deepClone());
    }
    const sourceElement = configuration2.tryGetProperty("source");
    if (sourceElement !== void 0)
      b.Core.ConfigureSource(exts, sourceElement);
    else if (operation4.Kind === NativeControlOperationKind.Create)
      argument22("Creating an analytics control requires configuration.source.", "configuration");
    const settings = exts.get("settings")?.asObject() ?? b.Core.Object();
    exts.set("settings", settings);
    b.Core.EnsureCreateSelections(type3, operation4, configuration2);
    const rowsElement = configuration2.tryGetProperty("rows");
    if (rowsElement !== void 0)
      settings.set("rows", b.Core.BuildDimensions(rowsElement, type3 === "pivot-table", "rows"));
    const columnsElement = configuration2.tryGetProperty("columns");
    if (columnsElement !== void 0)
      settings.set("columns", b.Core.BuildDimensions(columnsElement, type3 === "pivot-table", "columns"));
    else if (type3 === "pivot-table" && operation4.Kind === NativeControlOperationKind.Create)
      settings.set("columns", new NativeJsonDomArray());
    if (type3 === "pivot-table" && b.Core.Count(settings, "columns") === 0) {
      const attrs = control.get("attrs");
      if (attrs instanceof NativeJsonDomObject)
        attrs.set("columns", b.Core.Object());
    }
    const valuesElement = configuration2.tryGetProperty("values");
    if (valuesElement !== void 0)
      settings.set("values", b.Core.BuildMeasures(valuesElement, type3));
    const variantElement = configuration2.tryGetProperty("variant");
    if (variantElement !== void 0)
      b.Core.ConfigureVariant(exts, type3, variantElement);
    const rangeElement = configuration2.tryGetProperty("scaleRange");
    if (rangeElement !== void 0)
      b.Core.ConfigureScaleRange(exts, type3, rangeElement);
    const sortElement = configuration2.tryGetProperty("sort");
    if (sortElement !== void 0) {
      const supported = await this.LoadSupportedSortsAsync(b.ResourceCatalog, type3, cancellationToken);
      b.Core.ConfigureSort(settings, sortElement, supported);
    }
    const formulas = [], directFormulas = [], filtersElement = configuration2.tryGetProperty("filters");
    if (filtersElement !== void 0)
      settings.set("Conditions", this.BuildFilters(filtersElement, formulas, directFormulas, b.ScopedRequirements(nativeListObject(b.AgentContext.Current).RequirementsObject)?.ContextScope ?? emptyNativeContextScope));
    else if (operation4.Kind === NativeControlOperationKind.Create)
      settings.set("Conditions", new NativeJsonDomArray());
    if (settings.get("preConditions") === null)
      settings.set("preConditions", null);
    if (directFormulas.length > 0) {
      const conditions = nativeListObject(settings.get("Conditions")).asArray();
      for (const direct2 of directFormulas)
        try {
          const resolution = await b.DirectFormulaResolver.ResolveAsync(direct2.Source, cancellationToken), filter = b.Single(filterSequence(conditions, (node) => node instanceof NativeJsonDomObject), (item) => text16(item.get("key")) === direct2.Key);
          filter.set("right", NativeJsonDomNode.parse(resolution.Expression.getRawText(), void 0, {}, b.HashContext));
          filter.set("showCus", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
        } catch (error2) {
          if (!(error2 instanceof NativeDirectFormulaBuildError))
            throw error2;
          return NativeToolExecutionResult.Reject(error2.Code, error2.message, error2.Details);
        }
    }
    b.Core.ValidateSettings(type3, settings);
    if (formulas.length === 0) {
      await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(control), cancellationToken);
      return new NativeToolExecutionResult({ configured: true, controlType: type3, formulasApplied: directFormulas.length, directFormulasApplied: directFormulas.length });
    }
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(control), cancellationToken);
    const sequence2 = await b.CreateChildAgentSequenceAsync([...mapNativeListSequence(formulas, (item) => nativeChildAgentRequest({
      AgentType: "WorkflowFormulaAgent",
      UserMessage: "Build only the formula expression used as the right operand of an analytics filter. The caller already stores the left field name and comparison operator outside this expression. Do not generate a boolean comparison, reference the left list field, request its InternalName/technical ID, or implement condition omission inside the right operand. If the requirement describes a whole condition, extract only its right-side value. Use the inherited trusted context (including Dashboard or List Form variables when present) and this requirement: " + (item.Requirement ?? ""),
      DisplayTitle: "Configure analytics filter formula",
      TargetObjectKey: item.Key
    }))], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeAnalyticsConfigurationContinuationState(type3, formulas, directFormulas.length), b.ResultSerializer);
  }
  async LoadSupportedSortsAsync(resourceCatalog, type3, cancellationToken) {
    const path2 = `${nativeAnalyticsControlSchemaDirectory}/${type3}/schema.json`, document = await resourceCatalog.GetAsync(path2, nativeAnalyticsControlSchemaScopes, cancellationToken) ?? invalid60(`Required Analytics control Schema '${path2}' is unavailable.`);
    const schema = NativeJsonDomNode.parse(document.Content, void 0, {}, this.Context.HashContext)?.asObject() ?? invalid60(`Analytics control Schema '${path2}' must be a JSON object.`);
    const sortEnum = schema.get("configurations")?.get("exts")?.get("properties")?.get("attr")?.get("properties")?.get("settings")?.get("properties")?.get("sort")?.get("enum")?.asObject();
    return sortEnum === void 0 ? /* @__PURE__ */ new Set() : new Set(mapNativeListSequence(sortEnum, (item) => item[0]));
  }
  BuildFilters(value, formulas, directFormulas, scope2) {
    const b = this.Context, input2 = b.Core.RequireJsonKind(value, "Object", "configuration.filters"), logic = b.Core.ReadRequiredString(input2, "logic");
    if (logic !== "and" && logic !== "or")
      argument22("configuration.filters.logic must be and or or.");
    const conditions = input2.tryGetProperty("conditions");
    if (conditions === void 0 || conditions.valueKind !== "Array")
      argument22("configuration.filters.conditions must be an array.");
    const result = new NativeJsonDomArray();
    let index = 0;
    for (const item of conditions.enumerateArray()) {
      const condition = b.Core.RequireJsonKind(item, "Object", `configuration.filters.conditions[${b.Core.Primitives.FormatCurrentCultureInt32(index)}]`), field = b.Core.ReadRequiredString(condition, "field"), operatorName = b.Core.ReadRequiredString(condition, "operator"), op = nativeAnalyticsFilterOperators.get(operatorName);
      if (op === void 0)
        argument22(`Unsupported analytics filter operator '${operatorName}'.`);
      const staticValue = condition.tryGetProperty("staticValue"), formula = condition.tryGetProperty("formulaRequirement"), direct2 = condition.tryGetProperty("formulaDirectSource"), variable = condition.tryGetProperty("filterVariableId");
      const hasStatic = staticValue !== void 0, hasFormula = formula !== void 0, hasDirect = direct2 !== void 0, hasVariable = variable !== void 0;
      if (Number(hasStatic) + Number(hasFormula) + Number(hasDirect) + Number(hasVariable) > 1)
        argument22("An analytics filter accepts only one of staticValue, formulaRequirement, formulaDirectSource, or filterVariableId.");
      const filter = b.Core.Object();
      filter.set("key", str2(b.NextGuid()));
      filter.set("pre", str2(index === 0 ? "and" : logic));
      filter.set("left", str2(field));
      filter.set("op", str2(op));
      if (op === "6" || op === "7") {
        if (hasStatic || hasFormula || hasDirect || hasVariable)
          argument22(`Analytics filter '${operatorName}' does not accept a right operand.`);
        filter.set("right", null);
      } else if (hasVariable) {
        const id3 = b.Core.ReadNonEmptyString(variable, "filterVariableId"), reference2 = b.Core.Object();
        reference2.set("type", str2("expr"));
        reference2.set("exprType", str2("variable"));
        reference2.set("valueType", str2("string"));
        reference2.set("id", str2("__filter_" + id3));
        reference2.set("name", str2(id3));
        const token = b.SerializeDefaultNodeToElement(reference2);
        if (!b.References.IsDashboardVariableReference(scope2, token) && !b.References.IsListFormVariableReference(scope2, token))
          argument22(`Filter variable '${id3}' is absent from the trusted context.`);
        filter.set("right", new NativeJsonDomArray([reference2]));
        filter.set("showCus", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
      } else if (hasFormula) {
        const requirement = b.Core.ReadNonEmptyString(formula, "formulaRequirement");
        filter.set("right", new NativeJsonDomArray());
        filter.set("showCus", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
        formulas.push(new NativeAnalyticsFormulaRequest(text16(nativeListObject(filter.get("key"))), requirement));
      } else if (hasDirect) {
        if (direct2.valueKind !== "Object")
          argument22("formulaDirectSource must be an object.");
        filter.set("right", new NativeJsonDomArray());
        filter.set("showCus", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
        directFormulas.push(new NativeAnalyticsDirectFormulaRequest(text16(nativeListObject(filter.get("key"))), direct2.clone()));
      } else if (hasStatic) {
        filter.set("right", NativeJsonDomNode.parse(staticValue.getRawText(), void 0, {}, b.HashContext));
        filter.set("showCus", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
      } else
        argument22(`Analytics filter '${operatorName}' requires staticValue, formulaRequirement, formulaDirectSource, or filterVariableId.`);
      result.add(filter);
      index = index + 1 | 0;
    }
    return result;
  }
};
var NativeAnalyticsControlConfigureContinuation = class {
  AgentContext;
  Bindings;
  constructor(AgentContext, Bindings) {
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, state2 = deserializeNativeJson(context.ContinuationState.getRawText(), nativeAnalyticsConfigurationContinuationJsonType, "default");
    if (state2 === null)
      invalid60("Analytics configuration continuation state is invalid.");
    if (nativeListObject(context.ChildResults).length !== nativeListObject(state2.Formulas).length)
      return NativeToolExecutionResult.Reject("analytics_formula_result_count_invalid", "Analytics filters did not return every expected Formula result.");
    const control = b.Support.GetCurrentDefinition(this.AgentContext.Current);
    if (b.Core.RequireAnalyticsType(control) !== state2.ControlType)
      invalid60("Analytics control type changed before Formula results were applied.");
    const filters = control.get("exts")?.get("attr")?.get("settings")?.get("Conditions")?.asArray() ?? invalid60("Analytics configuration lost its filter conditions.");
    for (const [formula, childValue] of b.Zip(state2.Formulas, context.ChildResults)) {
      const child3 = nativeListObject(childValue);
      if (!child3.IsSuccessful || child3.Artifact === null)
        return NativeToolExecutionResult.Reject("analytics_formula_agent_failed", child3.ErrorMessage ?? "WorkflowFormulaAgent did not produce an analytics filter formula.", { childRunId: nativeListObject(child3.Task).RunId, ErrorCode: child3.ErrorCode });
      if (nativeListObject(child3.Artifact).ArtifactType !== "workflow-formula-expression")
        return NativeToolExecutionResult.Reject("analytics_formula_artifact_invalid", "Analytics filter Formula result must be a workflow-formula-expression Artifact.");
      const expression = NativeJsonDomNode.parse(nativeListObject(child3.Artifact).Content, void 0, {}, b.HashContext)?.asArray() ?? invalid60("WorkflowFormulaAgent returned an invalid analytics filter formula.");
      const filter = b.SingleOrDefault(filterSequence(filters, (item) => item instanceof NativeJsonDomObject), (item) => text16(item.get("key")) === nativeListObject(formula).Key) ?? invalid60(`Analytics filter '${nativeListObject(formula).Key ?? ""}' no longer exists.`);
      filter.set("right", expression);
      filter.set("showCus", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
    }
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(control), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, controlType: state2.ControlType, formulasApplied: nativeListObject(state2.Formulas).length + state2.DirectFormulasApplied | 0, directFormulasApplied: state2.DirectFormulasApplied });
  }
};
var nativeAnalyticsControlConfigureParameters = [{ "Name": "label", "ClrType": "System.String", "Description": "Optional visual label for the current control.", "Optional": true, "DefaultValue": null }, { "Name": "source", "ClrType": "System.Object", "Description": "Trusted analytics source with appId, listId, and listSetId. Required when creating.", "Optional": true, "DefaultValue": null }, { "Name": "variant", "ClrType": "System.String", "Description": "Semantic chart variant supported by the current control type.", "Optional": true, "DefaultValue": null }, { "Name": "rows", "ClrType": "System.Object", "Description": "Optional row dimensions. Each item has field, optional function, and optional fieldId.", "Optional": true, "DefaultValue": null }, { "Name": "columns", "ClrType": "System.Object", "Description": "Optional column dimensions. Each item has field, optional function, and optional fieldId.", "Optional": true, "DefaultValue": null }, { "Name": "values", "ClrType": "System.Object", "Description": "Value measures. Each item has field, aggregation, and optional fieldId.", "Optional": true, "DefaultValue": null }, { "Name": "filters", "ClrType": "System.Object", "Description": "Optional semantic filter group with logic and conditions.", "Optional": true, "DefaultValue": null }, { "Name": "sort", "ClrType": "System.String", "Description": "Optional category, sub-category, or value sort order supported by the current analytics control type.", "Optional": true, "DefaultValue": null }, { "Name": "scaleRange", "ClrType": "System.Object", "Description": "Optional dashboard-chart scale range with numeric start and end.", "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeAnalyticsControlConfigureInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "properties": {\n    "label": { "type": "string", "minLength": 1, "maxLength": 200 },\n    "source": {\n      "type": "object",\n      "description": "Required for create. The trusted App, List, and ListSet IDs.",\n      "additionalProperties": false,\n      "required": ["appId", "listId", "listSetId"],\n      "properties": {\n        "appId": { "type": ["string", "integer"], "minLength": 1 },\n        "listId": { "type": "string", "minLength": 1, "maxLength": 128 },\n        "listSetId": { "type": "string", "minLength": 1, "maxLength": 128 }\n      }\n    },\n    "variant": { "type": "string", "enum": ["pie", "line", "area", "column", "stacked-column", "bar", "stacked-bar", "funnel", "heatmap", "gauge", "pivot", "summary"] },\n    "rows": { "type": "array", "maxItems": 10, "items": { "$ref": "#/$defs/dimension" } },\n    "columns": { "type": "array", "maxItems": 10, "items": { "$ref": "#/$defs/dimension" } },\n    "values": { "type": "array", "minItems": 1, "maxItems": 10, "items": { "$ref": "#/$defs/measure" } },\n    "filters": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": ["logic", "conditions"],\n      "properties": {\n        "logic": { "type": "string", "enum": ["and", "or"] },\n        "conditions": { "type": "array", "maxItems": 50, "items": { "$ref": "#/$defs/filter" } }\n      }\n    },\n    "sort": {\n      "type": "string",\n      "enum": ["categoryAscending", "categoryDescending", "subCategoryAscending", "subCategoryDescending", "valueAscending", "valueDescending"],\n      "description": "Sort the first row/category, second row/sub-category, or first value measure. Date/time dimensions are the first category."\n    },\n    "scaleRange": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": ["start", "end"],\n      "properties": { "start": { "type": "number" }, "end": { "type": "number" } }\n    }\n  },\n  "$defs": {\n    "dimension": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": ["field"],\n      "properties": {\n        "field": { "type": "string", "minLength": 1, "maxLength": 128 },\n        "function": { "type": "string", "enum": ["none", "date", "day", "month", "quarter", "year"] },\n        "fieldId": { "type": "string", "minLength": 1, "maxLength": 256, "description": "Optional stable field-selection ID supplied only by trusted metadata." }\n      }\n    },\n    "measure": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": ["field", "aggregation"],\n      "properties": {\n        "field": { "type": "string", "minLength": 1, "maxLength": 128 },\n        "aggregation": { "type": "string", "enum": ["count", "countDistinct", "sum", "avg", "max", "min"] },\n        "fieldId": { "type": "string", "minLength": 1, "maxLength": 256, "description": "Optional stable aggregate-selection ID supplied only by trusted metadata." }\n      }\n    },\n    "filter": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": ["field", "operator"],\n      "properties": {\n        "field": { "type": "string", "minLength": 1, "maxLength": 128 },\n        "operator": { "type": "string", "enum": ["equals", "lessThanOrEqual", "greaterThanOrEqual", "greaterThan", "lessThan", "notEqual", "empty", "notEmpty", "startsWith", "in", "contains", "endsWith", "between", "notIn", "notContains"] },\n        "staticValue": {},\n        "formulaRequirement": { "type": "string", "minLength": 1, "maxLength": 20000, "description": "Describe only the right operand expression. Do not ask for a comparison, left field reference, operator, or whole filter condition." },\n        "formulaDirectSource": { "type": "object", "additionalProperties": false, "required": ["kind"], "description": "Use only when the entire right operand is one literal, Workflow variable, Workflow list variable, temporary variable, filter variable, or List field.", "properties": { "kind": { "type": "string", "enum": ["string","number","boolean","empty","workflowVariable","workflowListVariable","temporaryVariable","filterVariable","listField"] }, "value": {}, "id": { "type": "string", "minLength": 1 }, "fieldId": { "type": "string", "minLength": 1 } } },\n        "filterVariableId": { "type": "string", "minLength": 1, "description": "Exact trusted Dashboard/List Form filter ID for a direct right operand binding, e.g. filterSeverity. No Formula Agent is needed. Mutually exclusive with staticValue and formulaRequirement." }\n      },\n      "allOf": [\n        { "not": { "required": ["staticValue", "formulaRequirement"] } },\n        { "not": { "required": ["staticValue", "formulaDirectSource"] } },\n        { "not": { "required": ["staticValue", "filterVariableId"] } },\n        { "not": { "required": ["formulaRequirement", "formulaDirectSource"] } },\n        { "not": { "required": ["formulaRequirement", "filterVariableId"] } },\n        { "not": { "required": ["formulaDirectSource", "filterVariableId"] } }\n      ]\n    }\n  }\n}';
var NativeAnalyticsControlConfigureTool = class _NativeAnalyticsControlConfigureTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "analytics_control_configure";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeAnalyticsControlConfigureTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Analytics Control";
  }
  get Description() {
    return "Configure one analytics control's logical data source, dimensions, measures, semantic filters, sort order, and chart variant. It writes the payload to exts.attr and generates the exts category, key, and i envelope fields. For a dynamic filter operand, use formulaDirectSource for one complete supported literal or trusted source; otherwise use formulaRequirement. It never writes the raw Formcraft _ak_c_opt envelope. Pass source, rows, columns, and values as separate semantic arguments.";
  }
  get InputSchemaJson() {
    return nativeAnalyticsControlConfigureInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["label"]);
  }
  CreateHandler(context) {
    const handler = new NativeAnalyticsControlConfigureHandler(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ConfigureAsync(...args);
    return this.bindings.BindHandler(execute2, nativeAnalyticsControlConfigureParameters);
  }
  CreateContinuationHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context);
    return this.bindings.MaterializeContinuation(new NativeAnalyticsControlConfigureContinuation(execution.AgentContext, execution));
  }
};

// dist/runtime/native-analytics-control-schema-tool.js
function invalid61(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeAnalyticsControlSchemaHandler = class {
  ResourceCatalog;
  AgentContext;
  Bindings;
  constructor(ResourceCatalog, AgentContext, Bindings) {
    this.ResourceCatalog = ResourceCatalog;
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
  }
  async GetAsync(cancellationToken) {
    const b = this.Bindings, operation4 = b.Support.ReadOperation(this.AgentContext.Current), type3 = operation4.ControlType;
    if (!isNativeFormAnalyticsControlType(type3))
      return NativeToolExecutionResult.Reject("analytics_control_type_required", `Control type '${type3}' is not supported by the Analytics control Tool.`);
    const path2 = `${nativeAnalyticsControlSchemaDirectory}/${type3}/schema.json`, document = await this.ResourceCatalog.GetAsync(path2, nativeAnalyticsControlSchemaScopes, cancellationToken) ?? invalid61(`Required Analytics control Schema '${path2}' is unavailable in the resource catalog.`);
    const schema = NativeJsonDomNode.parse(document.Content, void 0, {}, b.HashContext)?.asObject() ?? invalid61(`Analytics control Schema '${path2}' must be a JSON object.`);
    const types2 = schema.get("control_types")?.asArray(), declaresType = types2 !== void 0 && anyNativeListSequence(types2, (item) => (item?.getValue(nativeJsonDomTypes.string) ?? null) === type3);
    if (!declaresType)
      invalid61(`Analytics control Schema '${path2}' does not declare '${type3}'.`);
    const sharedSchemas = /* @__PURE__ */ new Map();
    for (const reference2 of b.DistinctOrdinalStrings(getNativeControlSchemaReferences(schema))) {
      const shared = await this.ResourceCatalog.GetAsync(reference2, nativeAnalyticsControlSchemaScopes, cancellationToken) ?? invalid61(`Shared control schema '${reference2}' is unavailable.`);
      sharedSchemas.set(reference2, deserializeNativeJson(shared.Content, { kind: "json-element" }, "default"));
    }
    return new NativeToolExecutionResult({ type: type3, path: document.RelativePath, schema: b.SerializeDefaultNodeToElement(schema), sharedSchemas });
  }
};
var nativeAnalyticsControlGetSchemaParameters = [{ "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeAnalyticsControlGetSchemaTool = class _NativeAnalyticsControlGetSchemaTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "analytics_control_get_schema";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeAnalyticsControlGetSchemaTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Analytics Control Schema";
  }
  get Description() {
    return "Load the exact Schema for the trusted current analytics control type. Call this before configuring an analytics control; no resource path is required or accepted.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeAnalyticsControlSchemaHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.GetAsync(...args);
    return this.bindings.BindHandler(execute2, nativeAnalyticsControlGetSchemaParameters);
  }
};

// dist/runtime/native-form-add-analytics-control-tool.js
function argument23(message2, parameter2) {
  throw new NativeChildRuntimeError("ArgumentException", parameter2 === void 0 ? message2 : `${message2} (Parameter '${parameter2}')`, null, parameter2 ?? null);
}
function invalid62(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function required2(value, name) {
  if (value === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  if (isBuilderWhitespace(value))
    argument23(`The value cannot be an empty string or composed entirely of whitespace.`, name);
}
var str3 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var text17 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeFormAddAnalyticsControlHandler = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  async AddAsync(controlType, purpose, operation4, parentControlId = null, beforeControlId = null, afterControlId = null, targetControlId = null, cancellationToken) {
    required2(controlType, "controlType");
    required2(purpose, "purpose");
    required2(operation4, "operation");
    const type3 = trimBuilderWhitespace(controlType);
    purpose = trimBuilderWhitespace(purpose);
    operation4 = trimBuilderWhitespace(operation4);
    if (!isNativeFormAnalyticsControlType(type3))
      return NativeToolExecutionResult.Reject("form_analytics_control_type_unsupported", `Form analytics type '${type3}' is not supported.`);
    if (operation4 !== "create" && operation4 !== "update")
      argument23("form_add_analytics_control supports only create or update operations.", "operation");
    const b = this.Context, intent = new NativeJsonDomObject(void 0, void 0, b.HashContext);
    intent.set("controlType", str3(type3));
    intent.set("purpose", str3(purpose));
    intent.set("operation", str3(operation4));
    const parent = normalizeNativeFormAnalyticsOptionalId(parentControlId), before = normalizeNativeFormAnalyticsOptionalId(beforeControlId), after = normalizeNativeFormAnalyticsOptionalId(afterControlId);
    let initial;
    if (operation4 === "create") {
      if (Number(parent !== null) + Number(before !== null) + Number(after !== null) !== 1)
        argument23("Create requires exactly one of parentControlId, beforeControlId, or afterControlId.");
      if (parent !== null)
        intent.set("parentControlId", str3(parent));
    } else if (parent !== null || before !== null || after !== null)
      argument23("parentControlId, beforeControlId, and afterControlId are only valid for create.");
    targetControlId = normalizeNativeFormAnalyticsOptionalId(targetControlId);
    if (operation4 === "update") {
      if (targetControlId === null)
        argument23("An analytics control update requires targetControlId.", "targetControlId");
      const form = NativeAnalyticsFormSupport.Read(b.AgentContext, b.Form), existing = NativeAnalyticsFormSupport.Find(form.Definition, targetControlId) ?? (() => {
        throw new NativeChildRuntimeError("InvalidOperationException", `Form control '${targetControlId}' was not found.`);
      })();
      if (type3 === "summary") {
        const siblingsLocation = nativeFormFindById(nativeFormDomView(form.Definition.get("children")), targetControlId), siblings = siblingsLocation?.siblings === void 0 ? null : nativeListObject(nativeFormDomNode(siblingsLocation.siblings)).asArray();
        const titleControl = siblings === null ? null : b.FirstOrDefault(filterSequence(siblings, (node) => node instanceof NativeJsonDomObject), (node) => text17(node.get("type")) === "heading" && text17(node.get("nv_label")) === "kpi_card_summary_title");
        const title = titleControl?.get("attrs")?.get("headc")?.get("title");
        if (title instanceof NativeJsonDomObject) {
          const titleValue = text17(title.get("value"));
          const hasFormula = () => {
            const variable = title.get("variable");
            return variable instanceof NativeJsonDomArray && variable.count > 0;
          };
          if (titleValue !== null && !isBuilderWhitespace(titleValue) || hasFormula())
            intent.set("parentTitle", title.deepClone());
        }
      }
      NativeAnalyticsFormSupport.AttachExtension(existing, NativeAnalyticsFormSupport.ReadExtension(form.Definition, targetControlId));
      intent.set("targetControlId", str3(targetControlId));
      intent.set("existingControl", existing.deepClone());
      const replacesType = text17(existing.get("type")) !== type3;
      if (replacesType)
        intent.set("startsFromSample", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
      initial = replacesType ? await b.BuildSupport.PrepareInitialControlAsync(type3, cancellationToken, targetControlId) : b.SerializeContextNodeToElement(existing);
    } else if (targetControlId !== null)
      argument23("targetControlId is only valid for update.", "targetControlId");
    else
      initial = await b.BuildSupport.PrepareInitialControlAsync(type3, cancellationToken);
    const sequence2 = await b.CreateChildAgentSequenceAsync([nativeChildAgentRequest({ AgentType: "DashboardAnalyticsControlAgent", UserMessage: intent.toJsonString(), DisplayTitle: `Create or update ${type3} Form control`, InitialDefinition: initial })], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeFormAnalyticsContinuationState(parent, before, after, type3, operation4, targetControlId), b.ResultSerializer);
  }
};
var NativeFormAddAnalyticsControlContinuation = class {
  Accessor;
  Bindings;
  constructor(Accessor, Bindings) {
    this.Accessor = Accessor;
    this.Bindings = Bindings;
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, state2 = deserializeNativeJson(context.ContinuationState.getRawText(), nativeFormAnalyticsContinuationJsonType, "default");
    if (state2 === null)
      invalid62("Form analytics continuation state is invalid.");
    const child3 = nativeListObject(context.ChildResults).length === 1 ? nativeListObject(context.ChildResults[0]) : invalid62("Form analytics creation requires exactly one child result.");
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("form_analytics_agent_failed", child3.ErrorMessage ?? "DashboardAnalyticsControlAgent did not produce a control definition.", { childRunId: nativeListObject(child3.Task).RunId, ErrorCode: child3.ErrorCode });
    if (nativeListObject(child3.Artifact).ArtifactType !== "dashboard-analytics-control-definition")
      return NativeToolExecutionResult.Reject("dashboard_analytics_artifact_invalid", "Dashboard analytics child returned an unexpected Artifact type.", { expected: "dashboard-analytics-control-definition", actual: nativeListObject(child3.Artifact).ArtifactType });
    const control = NativeJsonDomNode.parse(nativeListObject(child3.Artifact).Content, void 0, {}, b.HashContext)?.asObject() ?? invalid62("Dashboard analytics Artifact must be a JSON object.");
    const id3 = readRequiredNativeFormAnalyticsString(control, "id", "Dashboard analytics Artifact"), type3 = readRequiredNativeFormAnalyticsString(control, "type", "Dashboard analytics Artifact");
    if (type3 !== state2.ControlType)
      return NativeToolExecutionResult.Reject("dashboard_analytics_type_changed", "DashboardAnalyticsControlAgent changed the requested control type.", { expected: state2.ControlType, actual: type3 });
    const validExtension = () => {
      const extension2 = control.get("exts");
      return extension2 instanceof NativeJsonDomObject && extension2.get("attr") instanceof NativeJsonDomObject && text17(extension2.get("category")) === "___Pivot___" && text17(extension2.get("i")) === id3 && (() => {
        const key2 = text17(extension2.get("key"));
        return key2 !== null && !isBuilderWhitespace(key2);
      })();
    };
    if (!(control.get("attrs") instanceof NativeJsonDomObject) || !validExtension())
      invalid62("Dashboard analytics Artifact must contain an exts envelope with category, key, i, and attr.");
    const form = NativeAnalyticsFormSupport.Read(this.Accessor, b.Form);
    let target2 = form.Roots, insertionIndex = target2.count;
    if (state2.Operation === "create") {
      if (state2.ParentControlId !== null) {
        const parent = NativeAnalyticsFormSupport.Find(form.Definition, state2.ParentControlId) ?? (() => {
          throw new NativeChildRuntimeError("InvalidOperationException", `Form parent control '${state2.ParentControlId}' was not found.`);
        })();
        const children = parent.get("children");
        target2 = children instanceof NativeJsonDomArray ? children : new NativeJsonDomArray();
        parent.set("children", target2);
        insertionIndex = target2.count;
      } else {
        const anchorId = state2.BeforeControlId ?? state2.AfterControlId ?? invalid62("Analytics create placement target is missing."), anchor = nativeFormFindById(nativeFormDomView(form.Definition.get("children")), anchorId) ?? (() => {
          throw new NativeChildRuntimeError("InvalidOperationException", `Form insertion anchor '${anchorId}' was not found.`);
        })();
        target2 = anchor.siblings === void 0 ? invalid62(`Form insertion anchor '${anchorId}' does not belong to a control array.`) : nativeListObject(nativeFormDomNode(anchor.siblings)).asArray();
        insertionIndex = state2.BeforeControlId !== null ? anchor.index : anchor.index + 1 | 0;
      }
    }
    if (state2.Operation === "update") {
      if (id3 !== state2.TargetControlId)
        invalid62(`Analytics Artifact id '${id3}' does not match target control '${state2.TargetControlId ?? ""}'.`);
      NativeAnalyticsFormSupport.ReplaceControl(form.Definition, state2.TargetControlId, control);
    } else {
      if (containsNativeFormAnalyticsControlId(form.Roots, id3))
        invalid62(`Form analytics Artifact id '${id3}' already exists.`);
      target2.insert(insertionIndex, control);
    }
    const extension = nativeListObject(control.get("exts")).asObject();
    NativeAnalyticsFormSupport.ReplaceExtension(form.Definition, id3, extension);
    await form.SaveAsync(form.Definition, cancellationToken);
    return new NativeToolExecutionResult({
      operation: state2.Operation,
      added: state2.Operation === "create" ? id3 : null,
      updated: state2.Operation === "update" ? id3 : null,
      type: type3,
      parentControlId: state2.ParentControlId,
      beforeControlId: state2.BeforeControlId,
      afterControlId: state2.AfterControlId
    });
  }
};
var nativeFormAddAnalyticsControlParameters = [{ "Name": "controlType", "ClrType": "System.String", "Description": "Analytics control type, such as summary or bar-chart.", "Optional": false }, { "Name": "purpose", "ClrType": "System.String", "Description": "Natural-language purpose and confirmed analytics requirements for this one control.", "Optional": false }, { "Name": "operation", "ClrType": "System.String", "Description": "create inserts a new analytics control; update replaces an existing target control in place.", "Optional": false }, { "Name": "parentControlId", "ClrType": "System.String", "Description": "Existing parent control ID whose children array receives a new analytics control.", "Optional": true, "DefaultValue": null }, { "Name": "beforeControlId", "ClrType": "System.String", "Description": "Existing direct child control ID before which a new analytics control is inserted.", "Optional": true, "DefaultValue": null }, { "Name": "afterControlId", "ClrType": "System.String", "Description": "Existing direct child control ID after which a new analytics control is inserted.", "Optional": true, "DefaultValue": null }, { "Name": "targetControlId", "ClrType": "System.String", "Description": "Required for update: ID of any control already existing in the Form. Its whole subtree is replaced by the analytics control and this ID is preserved.", "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeFormAddAnalyticsControlInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["controlType", "purpose", "operation"],\n  "properties": {\n    "controlType": {\n      "type": "string",\n      "minLength": 1,\n      "description": "Analytics control type, such as summary, bar-chart, line-chart, pie-chart, or pivot-table."\n    },\n    "purpose": {\n      "type": "string",\n      "minLength": 1,\n      "maxLength": 20000,\n      "description": "Natural-language purpose and confirmed analytics requirements for this one control. Must include the authoritative Data List ID (listId) the control reads from, and for every field the control uses, its exact fieldName — never a display label or business name alone."\n    },\n    "operation": {\n      "type": "string",\n      "enum": ["create", "update"],\n      "description": "create inserts a new analytics control; update replaces the existing target control in place."\n    },\n    "parentControlId": {\n      "type": "string",\n      "minLength": 1,\n      "description": "Existing parent control ID whose children array receives a new analytics control."\n    },\n    "beforeControlId": {\n      "type": "string",\n      "minLength": 1,\n      "description": "Existing direct child control ID before which a new analytics control is inserted."\n    },\n    "afterControlId": {\n      "type": "string",\n      "minLength": 1,\n      "description": "Existing direct child control ID after which a new analytics control is inserted."\n    },\n    "targetControlId": {\n      "type": "string",\n      "minLength": 1,\n      "description": "Required for update: ID of a control already existing anywhere in the Form. The existing control may have any type; update replaces that whole control with the analytics control and preserves this ID."\n    }\n  },\n  "allOf": [\n    {\n      "if": {\n        "properties": { "operation": { "const": "create" } }\n      },\n      "then": {\n        "allOf": [\n          {\n            "oneOf": [\n              {\n                "required": ["parentControlId"],\n                "not": { "anyOf": [\n                  { "required": ["beforeControlId"] },\n                  { "required": ["afterControlId"] }\n                ] }\n              },\n              {\n                "required": ["beforeControlId"],\n                "not": { "anyOf": [\n                  { "required": ["parentControlId"] },\n                  { "required": ["afterControlId"] }\n                ] }\n              },\n              {\n                "required": ["afterControlId"],\n                "not": { "anyOf": [\n                  { "required": ["parentControlId"] },\n                  { "required": ["beforeControlId"] }\n                ] }\n              }\n            ]\n          },\n          { "not": { "required": ["targetControlId"] } }\n        ]\n      }\n    },\n    {\n      "if": {\n        "properties": { "operation": { "const": "update" } }\n      },\n      "then": {\n        "allOf": [\n          { "required": ["targetControlId"] },\n          { "not": { "anyOf": [\n            { "required": ["parentControlId"] },\n            { "required": ["beforeControlId"] },\n            { "required": ["afterControlId"] }\n          ] } }\n        ]\n      }\n    }\n  ]\n}';
var NativeFormAddAnalyticsControlTool = class _NativeFormAddAnalyticsControlTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_add_analytics_control";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormAddAnalyticsControlTool.ToolName;
  }
  get EventDisplayName() {
    return "Add Form Analytics Control";
  }
  get Description() {
    return "Create one Dashboard or Data List Form analytics control, or update one existing Form control by replacing its entire subtree with the validated analytics control. controlType, purpose, and operation are required. For create, provide one placement target: parentControlId, beforeControlId, or afterControlId. For update, provide targetControlId for an already existing Form control; its original type does not matter because the completed analytics control replaces that control in place and keeps its ID.";
  }
  get AgentContextType() {
    return null;
  }
  get InputSchemaJson() {
    return nativeFormAddAnalyticsControlInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["controlType"]);
  }
  CreateHandler(context) {
    const handler = new NativeFormAddAnalyticsControlHandler(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.AddAsync(...args);
    return this.bindings.BindHandler(execute2, nativeFormAddAnalyticsControlParameters);
  }
  CreateContinuationHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context);
    return this.bindings.MaterializeContinuation(new NativeFormAddAnalyticsControlContinuation(execution.AgentContext, execution));
  }
};

// dist/runtime/native-data-report-designer-context.js
var NativeDataReportDesignerScope = class {
  ReportID;
  Frames;
  constructor(ReportID, Frames) {
    this.ReportID = ReportID;
    this.Frames = Frames;
  }
  Validate() {
    NativeDesignerChatScopeSupport.RequireIdentity(this.ReportID, "reportID");
  }
};
function nativeDataReportDesignerScopeJsonType(frameType) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DataReportDesignerScope", constructorParameters: true, members: [
    { name: "ReportID", jsonName: "reportID", type: { kind: "string" } },
    { name: "Frames", jsonName: "frames", type: { kind: "array", element: frameType, collection: "System.Collections.Generic.IReadOnlyList`1" } }
  ] };
}
var NativeDataReportDesignerChatAgentContext = class _NativeDataReportDesignerChatAgentContext extends NativeDomainDesignerChatContext {
  AgentType = "DataReportDesignerChatAgent";
  constructor(execution, requirements2, state2, bindings) {
    super(execution, requirements2, state2, bindings);
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("DataReportDesignerChatAgent", (execution, requirements2, state2) => new _NativeDataReportDesignerChatAgentContext(execution, requirements2, state2, bindings), NativeDesignerChatState, { requirementsType: bindings.RequirementsType, stateType: bindings.StateType, getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value), stateContextIs: (context) => bindings.IsDesignerChatStateContext(context) });
  }
};
function createNativeDataReportDesignerContextType(bindings) {
  return {
    name: "DataReportDesignerChatAgentContext",
    is: (value) => value instanceof NativeDataReportDesignerChatAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}

// dist/runtime/native-data-report-designer-edit-tool.js
function argument24(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalid63(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
var NativeDataReportDesignerDomain = class _NativeDataReportDesignerDomain extends NativeScopedDesignerDraftDomain {
  Bindings;
  nodeId;
  constructor(Bindings, nodeId = null) {
    super(createNativeDataReportDesignerContextType(Bindings.Context));
    this.Bindings = Bindings;
    this.nodeId = nodeId;
  }
  get RootAgentType() {
    return "DataReportDesignerChatAgent";
  }
  get ChildAgentType() {
    return this.nodeId === null ? "DataReportAgent" : "DataReportNodePropertyAgent";
  }
  ForNode(targetNodeId) {
    return targetNodeId === null ? this : new _NativeDataReportDesignerDomain(this.Bindings, targetNodeId);
  }
  get Kind() {
    return "dataReport";
  }
  get EditToolName() {
    return "datareport_designer_edit";
  }
  ChildResources(context) {
    return this.nodeId === null ? resolveNativeDataReportDelegationChildResources(this.Bindings.GetDelegationBindings(context)) : null;
  }
  Target(context) {
    return new NativeDomainDesignerAddress(this.Kind, nativeListObject(this.Scope(context)).ReportID);
  }
  ChildInitialDefinition(definition) {
    return this.nodeId === null ? this.Bindings.Primitives.SerializeDefaultObjectToElement({ designerDataReportBaseline: definition }) : this.ReadNode(definition);
  }
  CheckBaseline(context, definition) {
    this.Bindings.Baseline.ReadResource(definition, nativeListObject(this.Scope(context)).ReportID);
  }
  ChildInput(context, definition, requirement) {
    return this.nodeId === null ? this.Bindings.Primitives.SerializeDefaultObject({ operation: "update", reportId: nativeListObject(this.Scope(context)).ReportID, requirement, designerDraft: true }) : this.Bindings.Primitives.SerializeDefaultObject({ requirement, node: this.ReadNode(definition) });
  }
  ReadNode(definition) {
    const b = this.Bindings, graph = b.Baseline.IsResource(definition) ? definition : b.Baseline.ReadResource(definition, definition.getProperty("datareport").getProperty("ID").getString());
    const matches6 = [...filterSequence(graph.getProperty("childshapes").enumerateArray(), (node) => node.getProperty("id").getString() === this.nodeId)];
    if (matches6.length !== 1 || matches6[0].getProperty("stencil").getProperty("id").getString() === "SequenceFlow")
      argument24("The target must identify one existing Data Report node.");
    return matches6[0];
  }
  MaterializeCandidate(baseline, artifact) {
    if (this.nodeId === null)
      return artifact;
    const original = this.ReadNode(baseline).getProperty("properties");
    if (artifact.getProperty("targetNodeId").getString() !== this.nodeId)
      argument24("The property result does not match the target node.");
    const properties3 = artifact.getProperty("properties");
    return elementEquals(original, properties3) ? baseline : this.ReplaceProperties(baseline, properties3);
  }
  ReplaceProperties(baseline, properties3) {
    const b = this.Bindings, p = b.Primitives, candidate3 = nativeListObject(NativeJsonDomNode.parse(baseline.getRawText(), void 0, {}, p.HashContext)).asObject(), resourceOnly = b.Baseline.IsResource(baseline);
    const graph = resourceOnly ? candidate3 : nativeListObject(NativeJsonDomNode.parse(nativeListObject(nativeListObject(candidate3.get("datareport")).get("Resource")).getValue("System.String"), void 0, {}, p.HashContext)).asObject();
    const target2 = nativeListObject(singleNativeListSequence(nativeListObject(graph.get("childshapes")).asArray(), (node) => nativeListObject(nativeListObject(node).get("id")).getValue("System.String") === this.nodeId));
    target2.set("properties", NativeJsonDomNode.parse(properties3.getRawText(), void 0, {}, p.HashContext));
    if (!resourceOnly)
      nativeListObject(candidate3.get("datareport")).set("Resource", NativeJsonDomValue.create(graph.toJsonString(), nativeJsonDomTypes.string));
    return p.SerializeDefaultObjectToElement(candidate3);
  }
  async PrepareChildInputAsync(context, definition, requirement, impact, ct) {
    const b = this.Bindings, p = b.Primitives, d = p.Dictionary;
    if (this.nodeId === null)
      return impact === null ? this.ChildInput(context, definition, requirement) : p.SerializeDefaultObject({ operation: "update", reportId: nativeListObject(this.Scope(context)).ReportID, requirement, designerDraft: true, targetNodeId: impact.TargetNodeId, affectedDownstreamNodeIds: impact.AffectedNodes });
    const node = this.ReadNode(definition), graph = b.Baseline.ReadResource(definition, nativeListObject(this.Scope(context)).ReportID), lists = d.NewOrdinal();
    const sourceFields = await this.ReadSourceFieldsAsync(context, graph, lists, ct), resolved = await b.Graph.PrepareGraphAsync(graph, context.ResourceCatalog, ct, sourceFields), stencil = node.getProperty("stencil").getProperty("id").getString();
    const factory = context, schema = await factory.ResourceCatalog.GetAsync(b.Schema.ComponentPath(stencil), factory.AllowedResourceScopes, ct) ?? invalid63(`The Data Report schema for '${stencil ?? ""}' is unavailable.`);
    const componentSchema = new NativeJsonElement(schema.Content), inputs = mapNativeListSequence(filterSequence(this.Connections(graph), (flow) => flow.Target === this.nodeId), (flow) => ({
      flowId: flow.Id,
      sourceNodeId: flow.Source,
      fields: mapNativeListSequence(d.Get(nativeListObject(resolved.Graph).NodeFields, flow.Source), (field) => ({ Id: nativeListObject(field).Id, Name: field.Name, Type: field.Type, Rules: field.Rules, controlType: field.ControlType }))
    }));
    const sourceListFields = stencil === "input" ? d.Get(lists, node.getProperty("properties").getProperty("listId").getString()).Fields : null;
    return p.SerializeDefaultObject({ requirement, node, inputs, sourceListFields, componentSchema });
  }
  async ValidateChildChangesAsync(context, child3, baseline, candidate3, ct) {
    const original = this.ReadNode(baseline), stencil = original.getProperty("stencil").getProperty("id").getString();
    if (stencil !== "input" && stencil !== "filter")
      return;
    const before = original.getProperty("properties"), after = this.ReadNode(candidate3).getProperty("properties");
    if (this.SameProperty(before, after, "conditions") && this.SameProperty(before, after, "filters"))
      return;
    const factory = context, store = factory.AgentContextStore ?? invalid63("Filter edits require a persisted child Agent context.");
    const childContext = await NativeAgentContextAccessorRuntime.LoadAsync(child3.Task, store, factory.ContextRegistry, this.Bindings.ContextAccessorHost, ct), compiled = childContext.GetRequired(this.Bindings.NodeContextType).NodePropertyState;
    const conditions = compiled.CompiledConditions;
    let proposed;
    if (conditions === null || (proposed = after.tryGetProperty("conditions")) === void 0 || !elementEquals(conditions, proposed))
      argument24("Filter changes must match the result of datareport_edit_node_filter.");
    if (stencil === "filter") {
      const filters = compiled.CompiledFilters, runtime = filters === null ? void 0 : after.tryGetProperty("filters");
      if (filters === null || runtime === void 0 || !elementEquals(filters, runtime))
        argument24("Filter changes must match the result of datareport_edit_node_filter.");
    }
  }
  SameProperty(before, after, name) {
    const previous = before.tryGetProperty(name);
    if (previous === void 0)
      return after.tryGetProperty(name) === void 0;
    const value = after.tryGetProperty(name);
    return value !== void 0 && elementEquals(previous, value);
  }
  async AssessNodeEditAsync(context, baseline, candidate3, ct) {
    const b = this.Bindings, p = b.Primitives, d = p.Dictionary, before = b.Baseline.ReadResource(baseline, nativeListObject(this.Scope(context)).ReportID), after = b.Baseline.ReadResource(candidate3, nativeListObject(this.Scope(context)).ReportID), lists = d.NewOrdinal();
    const beforeFields = await this.ReadSourceFieldsAsync(context, before, lists, ct), afterFields = await this.ReadSourceFieldsAsync(context, after, lists, ct);
    const original = await b.Graph.PrepareGraphAsync(before, context.ResourceCatalog, ct, beforeFields, this.nodeId), updated = await b.Graph.PrepareGraphAsync(after, context.ResourceCatalog, ct, afterFields, this.nodeId);
    const normalizedProperties = this.ReadNode(updated.Resource).getProperty("properties"), originalProperties = this.ReadNode(baseline).getProperty("properties"), requestedProperties = this.ReadNode(candidate3).getProperty("properties"), merged = nativeListObject(NativeJsonDomNode.parse(originalProperties.getRawText(), void 0, {}, p.HashContext)).asObject();
    for (const property of originalProperties.enumerateObject())
      if (requestedProperties.tryGetProperty(property.name) === void 0)
        merged.remove(property.name);
    for (const property of requestedProperties.enumerateObject()) {
      const value = originalProperties.tryGetProperty(property.name);
      if (value === void 0 || !elementEquals(value, property.value))
        merged.set(property.name, NativeJsonDomNode.parse(normalizedProperties.getProperty(property.name).getRawText(), void 0, {}, p.HashContext));
    }
    const normalizedCandidate = this.ReplaceProperties(baseline, p.SerializeDefaultObjectToElement(merged));
    if (this.SameInputContract(original.Graph, updated.Graph))
      return { Candidate: normalizedCandidate, AffectedNodes: [] };
    const edges = p.ToLookupOrdinal(this.Connections(before), (flow) => flow.Source, (flow) => flow.Target), visited = /* @__PURE__ */ new Set([this.nodeId]), pending = p.NewQueue();
    pending.Enqueue(this.nodeId);
    for (let source2 = pending.TryDequeue(); source2.Found; source2 = pending.TryDequeue())
      for (const target2 of edges.Get(source2.Value))
        if (!visited.has(target2)) {
          visited.add(target2);
          pending.Enqueue(target2);
        }
    visited.delete(this.nodeId);
    return { Candidate: normalizedCandidate, AffectedNodes: [...visited] };
  }
  SameInputContract(before, after) {
    const b = this.Bindings;
    return b.Baseline.SameOutput(b.Baseline.OutputFields(before), b.Baseline.OutputFields(after)) && allNativeListSequence(b.Primitives.Zip(nativeListObject(before).OutputFields, nativeListObject(after).OutputFields), (pair) => allNativeListSequence(["fieldName", "source", "src"], (property) => {
      const first2 = this.ReadLineage(pair.First, property);
      if (first2 === null)
        return this.ReadLineage(pair.Second, property) === null;
      const second = this.ReadLineage(pair.Second, property);
      return second !== null && elementEquals(first2, second);
    }));
  }
  ReadLineage(field, property) {
    return nativeListObject(field).Definition.valueKind === "Object" ? field.Definition.tryGetProperty(property) ?? null : null;
  }
  Connections(graph) {
    return mapNativeListSequence(filterSequence(graph.getProperty("childshapes").enumerateArray(), (shape) => shape.getProperty("stencil").getProperty("id").getString() === "SequenceFlow"), (flow) => ({ Id: flow.getProperty("id").getString(), Source: flow.getProperty("source").getProperty("id").getString(), Target: flow.getProperty("target").getProperty("id").getString() }));
  }
  async ValidateAsync(context, baseline, candidate3, ct) {
    const b = this.Bindings, d = b.Primitives.Dictionary;
    b.Baseline.ValidatePreservedMetadata(baseline, candidate3, nativeListObject(this.Scope(context)).ReportID);
    const graph = b.Baseline.ReadResource(candidate3, nativeListObject(this.Scope(context)).ReportID), lists = d.NewOrdinal(), sourceFields = await this.ReadSourceFieldsAsync(context, graph, lists, ct), prepared2 = await b.Graph.PrepareGraphAsync(graph, context.ResourceCatalog, ct, sourceFields);
    if (!b.Baseline.IsResource(baseline)) {
      const originalGraph = b.Baseline.ReadResource(baseline, nativeListObject(this.Scope(context)).ReportID), originalFields = await this.ReadSourceFieldsAsync(context, originalGraph, lists, ct), originalPrepared = await b.Graph.PrepareGraphAsync(originalGraph, context.ResourceCatalog, ct, originalFields);
      if (!b.Baseline.SameOutput(b.Baseline.OutputFields(originalPrepared.Graph), b.Baseline.OutputFields(prepared2.Graph)))
        argument24("This designer cannot change backing fields. Keep the existing output fields unchanged.");
    }
    return NativeToolExecutionResult.Ok();
  }
  async ReadSourceFieldsAsync(context, graph, lists, ct) {
    const p = this.Bindings.Primitives, d = p.Dictionary, fieldsByNode = d.NewOrdinal();
    for (const node of filterSequence(graph.getProperty("childshapes").enumerateArray(), (node2) => node2.getProperty("stencil").getProperty("id").getString() === "input")) {
      const properties3 = node.getProperty("properties"), nodeId = node.getProperty("id").getString(), listId = properties3.getProperty("listId").getString(), found = d.TryGet(lists, listId);
      let list = found.Value;
      if (!found.Found) {
        list = await (context.HostServices.DataLists ?? argument24("The host must provide Data List metadata to validate the report draft.")).GetDataListMetadataAsync(listId, ct) ?? argument24(`Source List '${listId ?? ""}' was not found.`);
        d.Add(lists, listId, list);
      }
      if (nativeListObject(list).ListId !== listId || list.AppId !== p.GetInt32(properties3.getProperty("appId")) || list.ListSetId !== properties3.getProperty("listSetId").getString())
        argument24(`Data Source '${nodeId ?? ""}' does not match its authoritative List identity.`);
      for (const selected2 of properties3.getProperty("fields").enumerateArray()) {
        const field = p.SingleOrDefault(nativeListObject(list).Fields, (field2) => nativeListObject(field2).FieldName === selected2.getProperty("fieldName").getString());
        if (field === null || field.Type !== selected2.getProperty("type").getString())
          argument24(`Data Source '${nodeId ?? ""}' selects an unknown field or a different authoritative field type.`);
      }
      d.Add(fieldsByNode, nodeId, [...mapNativeListSequence(nativeListObject(list).Fields, (field) => nativeListObject(field).FieldName)]);
    }
    return fieldsByNode;
  }
};
var nativeDataReportDesignerEditParameters = [{ Name: "requirement", ClrType: "System.String", Description: null, Optional: false }, { Name: "nodeId", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null }];
var NativeDataReportDesignerEditTool = class extends NativeDomainDesignerEditTool {
  editorBindings;
  DomainBindings;
  constructor(platform, editorBindings, DomainBindings) {
    super(platform, new NativeDataReportDesignerDomain(DomainBindings), editorBindings);
    this.editorBindings = editorBindings;
    this.DomainBindings = DomainBindings;
  }
  get EventDisplayName() {
    return "Edit Data Report Draft";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(factory) {
    const context = this.editorBindings.GetFactoryContext(factory);
    return this.editorBindings.BindNodeRequirementHandler((requirement, nodeId = null) => requirement === null || isBuilderWhitespace(requirement) || nodeId !== null && isBuilderWhitespace(nodeId) ? NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "Provide a requirement and, for a node edit, a nonempty nodeId.") : NativeDomainDesignerOperation.Read(new NativeDomainDesignerOperationState(new NativeDataReportDesignerDomain(this.DomainBindings).Target(context), requirement, { NodeId: nodeId })), nativeDataReportDesignerEditParameters);
  }
};

// dist/runtime/native-domain-designer-protocol.js
var NativeDomainDesignerProtocol = class {
  Baseline;
  Primitives;
  constructor(Baseline, Primitives) {
    this.Baseline = Baseline;
    this.Primitives = Primitives;
  }
  static Json(value, serializer) {
    return serializer.SerializeStorageToElement(value);
  }
  ValidateResult(kind2, call, result) {
    try {
      this.ValidateResultCore(kind2, call, result);
    } catch (error2) {
      const families = ["KeyNotFoundException", "InvalidOperationException", "FormatException", "OverflowException"];
      if (!(error2 instanceof NativeJsonValueError && families.includes(error2.exceptionType)) && !(error2 instanceof NativeChildRuntimeError && families.includes(error2.exceptionType)) && !families.some((family) => this.Primitives.ExceptionIs(error2, family)))
        throw error2;
      throw new NativeChildRuntimeError("AIBuilderValidationException", "INVALID_STRUCTURE: Malformed domain Designer response.", "AI_INVALID_REQUEST");
    }
  }
  ValidateResultCore(kind2, call, result) {
    if (nativeListObject(call).ToolName === "applyDesignerChanges") {
      const changes = call.Arguments.getProperty("changes");
      this.Require(changes.getArrayLength() === 1, "Exactly one whole-draft replacement is required.");
      const expected = this.Primitives.ElementAt(changes, 0).getProperty("target");
      this.ValidateAddress(expected, kind2);
      this.Require(result.getProperty("deleted").getArrayLength() === 0, "Whole-draft editing cannot delete its owner.");
      const changed = result.getProperty("changed"), dirty = result.getProperty("isDirty").getBoolean();
      this.Require(changed.getArrayLength() === (dirty ? 1 : 0), "Unexpected changed target count.");
      if (dirty)
        this.Require(elementEquals(expected, this.Primitives.ElementAt(changed, 0)), "Applied target does not match the invocation.");
      return;
    }
    const data3 = result.getProperty("data"), items2 = data3.getProperty("items");
    if (call.ToolName === "readDesignerObjects" && call.Arguments.getProperty("targets").getArrayLength() === 0)
      this.Require(items2.getArrayLength() === 1, "The draft directory must contain its owner.");
    for (const item of items2.enumerateArray()) {
      if (!item.getProperty("ok").getBoolean())
        continue;
      const target2 = item.getProperty("target"), detail2 = item.getProperty("detail").getString();
      if (kind2 === "form" && call.ToolName === "readDesignerObjects" && detail2 === "self" && target2.getProperty("kind").getString() === "control") {
        const self = item.getProperty("self"), id3 = self.tryGetProperty("id");
        this.Require(id3 !== void 0 && elementEquals(id3, target2.getProperty("id")), "Control self.id must match the requested control ID.");
        this.Require(self.tryGetProperty("children") === void 0, "Control self must omit children.");
        continue;
      }
      this.ValidateAddress(target2, kind2);
      const payload = item.getProperty(detail2);
      if (kind2 === "dataReport" && (detail2 === "self" || detail2 === "subtree") && this.Baseline.IsResource(payload))
        this.Baseline.ReadResource(payload, target2.getProperty("id").getString());
      else if (detail2 === "subtree") {
        let valid;
        if (kind2 === "form")
          valid = payload.tryGetProperty("children")?.valueKind === "Array";
        else
          valid = payload.tryGetProperty("datareport")?.valueKind === "Object" && payload.tryGetProperty("listInfo")?.valueKind === "Object";
        this.Require(valid, "subtree must be the complete native definition, without a definition/revision wrapper.");
      }
    }
  }
  ValidateAddress(address2, kind2) {
    let valid = address2.valueKind === "Object";
    if (valid) {
      let count = 0;
      for (const _property of address2.enumerateObject())
        count++;
      const actualKind = count === 2 ? address2.tryGetProperty("kind") : void 0;
      if (actualKind?.valueKind !== "String" || actualKind.getString() !== kind2)
        valid = false;
      else {
        const id3 = address2.tryGetProperty("id");
        valid = id3?.valueKind === "String" && !isBuilderWhitespace(id3.getString() ?? "");
      }
    }
    this.Require(valid, "Invalid domain draft address.");
  }
  Require(condition, message2) {
    if (!condition)
      throw new NativeChildRuntimeError("AIBuilderValidationException", "INVALID_STRUCTURE: " + message2, "AI_INVALID_REQUEST");
  }
};

// dist/runtime/native-designer-client-protocol-registry.js
var NativeDesignerClientProtocol = class {
  RootAgentType;
  ValidateResult;
  constructor(RootAgentType, ValidateResult) {
    this.RootAgentType = RootAgentType;
    this.ValidateResult = ValidateResult;
  }
};
function validation(message2) {
  throw new NativeChildRuntimeError("AIBuilderValidationException", message2, "AI_INVALID_REQUEST");
}
function notNull(value, parameter2) {
  if (value === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${parameter2}')`, null, parameter2);
  return value;
}
function* concat(first2, second) {
  yield* first2;
  yield* second;
}
var NativeDesignerClientProtocolRegistry = class _NativeDesignerClientProtocolRegistry {
  Bindings;
  protocols;
  static CreateDefault(bindings) {
    return new _NativeDesignerClientProtocolRegistry([], bindings);
  }
  constructor(additionalProtocols, Bindings) {
    this.Bindings = Bindings;
    notNull(additionalProtocols, "additionalProtocols");
    const entries = /* @__PURE__ */ new Map([
      ["WorkflowDesignerChatAgent", new NativeDesignerClientProtocol("WorkflowDesignerChatAgent", (_call, result) => this.ValidateWorkflowTargets(result))],
      ["ListFormDesignerChatAgent", new NativeDesignerClientProtocol("ListFormDesignerChatAgent", (call, result) => Bindings.Domain.ValidateResult("form", call, result))],
      ["PublicFormDesignerChatAgent", new NativeDesignerClientProtocol("PublicFormDesignerChatAgent", (call, result) => Bindings.Domain.ValidateResult("form", call, result))],
      ["DashboardDesignerChatAgent", new NativeDesignerClientProtocol("DashboardDesignerChatAgent", (call, result) => Bindings.Domain.ValidateResult("form", call, result))],
      ["DataReportDesignerChatAgent", new NativeDesignerClientProtocol("DataReportDesignerChatAgent", (call, result) => Bindings.Domain.ValidateResult("dataReport", call, result))]
    ]);
    for (const protocol of additionalProtocols) {
      const value = notNull(protocol, "protocol");
      notNull(value.ValidateResult, "protocol.ValidateResult");
      if (!NativeDesignerAgentTypes.Contains(value.RootAgentType))
        throw new NativeChildRuntimeError("ArgumentException", `Unknown Designer root '${value.RootAgentType ?? ""}'. (Parameter 'additionalProtocols')`, null, "additionalProtocols");
      if (entries.has(value.RootAgentType))
        throw new NativeChildRuntimeError("ArgumentException", `Duplicate Designer protocol '${value.RootAgentType ?? ""}'. (Parameter 'additionalProtocols')`, null, "additionalProtocols");
      entries.set(value.RootAgentType, value);
    }
    this.protocols = entries;
  }
  ValidateWorkflowTargets(result) {
    const data3 = result.tryGetProperty("data");
    const targets = data3 !== void 0 ? mapNativeListSequence(filterSequence(data3.getProperty("items").enumerateArray(), (item) => item.getProperty("ok").getBoolean()), (item) => item.getProperty("target")) : concat(result.getProperty("changed").enumerateArray(), result.getProperty("deleted").enumerateArray());
    if (anyNativeListSequence(targets, (target2) => target2.getProperty("kind").getString() === "dataReport"))
      validation("INVALID_STRUCTURE: Data Report is not a Workflow target.");
    if (data3?.valueKind === "Object")
      for (const item of data3.getProperty("items").enumerateArray()) {
        if (item.getProperty("ok").getBoolean() && item.getProperty("target").getProperty("kind").getString() === "form" && item.getProperty("detail").getString() === "subtree") {
          const form = item.getProperty("subtree").tryGetProperty("formdef");
          if (form === void 0 || form.valueKind !== "Object" || form.tryGetProperty("children")?.valueKind !== "Array")
            validation("INVALID_STRUCTURE: Workflow Form subtree requires native formdef.children.");
        }
      }
  }
  ValidateReadTargets(call, result) {
    if (call.ToolName === "searchDesignerObjects") {
      for (const item of result.getProperty("data").getProperty("items").enumerateArray()) {
        const target2 = item.getProperty("target"), targetKind = target2.getProperty("kind").getString(), kinds2 = call.Arguments.tryGetProperty("kinds");
        if (kinds2 !== void 0 && !anyNativeListSequence(kinds2.enumerateArray(), (kind2) => kind2.getString() === target2.getProperty("kind").getString()))
          validation("INVALID_STRUCTURE: Search result does not match its filters.");
        if (targetKind === "form" || targetKind === "control") {
          const forms = call.Arguments.tryGetProperty("formIDs");
          if (forms !== void 0 && !anyNativeListSequence(forms.enumerateArray(), (id3) => {
            const value = id3.getString(), owner = target2.tryGetProperty("formID");
            return value === (owner !== void 0 ? owner.getString() : target2.tryGetProperty("id")?.getString() ?? null);
          }))
            validation("INVALID_STRUCTURE: Search result does not match its filters.");
        }
      }
      return;
    }
    if (call.ToolName !== "readDesignerObjects")
      return;
    const targets = call.Arguments.getProperty("targets");
    let detail2;
    if (targets.getArrayLength() === 0)
      detail2 = "summary";
    else {
      const requested = call.Arguments.tryGetProperty("detail");
      detail2 = requested !== void 0 ? requested.getString() : "summary";
    }
    const data3 = result.getProperty("data"), items2 = data3.getProperty("items");
    if (data3.getProperty("isComplete").getBoolean() && targets.getArrayLength() > 0) {
      if (items2.getArrayLength() !== targets.getArrayLength())
        validation("INVALID_STRUCTURE: A complete read must return every requested target in order.");
      let index = 0;
      if (anyNativeListSequence(items2.enumerateArray(), (item) => !elementEquals(item.getProperty("target"), this.Bindings.ElementAt(targets, index++))))
        validation("INVALID_STRUCTURE: A complete read must return every requested target in order.");
    }
    for (const item of items2.enumerateArray()) {
      if (targets.getArrayLength() > 0 && !anyNativeListSequence(targets.enumerateArray(), (target2) => elementEquals(target2, item.getProperty("target"))))
        validation("INVALID_STRUCTURE: Returned target was not requested.");
      if (item.getProperty("ok").getBoolean() && item.getProperty("detail").getString() !== detail2)
        validation("INVALID_STRUCTURE: Returned detail differs from the requested projection.");
    }
  }
  Validate(rootAgentType, call, result) {
    notNull(call, "call");
    if (rootAgentType === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
    const protocol = this.protocols.get(rootAgentType);
    if (protocol === void 0)
      validation(`UNSUPPORTED_DESIGNER_PROTOCOL: No client protocol is registered for '${rootAgentType}'.`);
    if (call.ToolName !== "searchDesignerObjects" && call.ToolName !== "readDesignerObjects" && call.ToolName !== "applyDesignerChanges")
      validation("INVALID_ARGUMENT: Unknown Designer client tool.");
    if (this.Bindings.GetUtf8ByteCount(result) > NativeDesignerClientToolOptions.GetResultLimit(call))
      validation("RESULT_TOO_LARGE: Client result exceeds this invocation's configured limit.");
    let ok;
    if (result.valueKind !== "Object" || (ok = result.tryGetProperty("ok")) === void 0 || ok.valueKind !== "True" && ok.valueKind !== "False")
      validation("INVALID_ARGUMENT: Client result must contain boolean ok.");
    this.Bindings.ResultValidator.Validate(call.ToolName, result);
    if (!nativeListObject(ok).getBoolean())
      return;
    this.ValidateReadTargets(call, result);
    nativeListObject(protocol.ValidateResult)(call, result);
  }
};

// dist/runtime/native-designer-client-tool-services.js
var NativeDesignerClientToolServices = class {
  Store;
  Dispatcher;
  Protocols;
  Options;
  constructor(Store, Dispatcher, defaultProtocols, values = {}) {
    this.Store = Store;
    this.Dispatcher = Dispatcher;
    this.Protocols = values.Protocols === void 0 ? defaultProtocols : values.Protocols;
    this.Options = values.Options === void 0 ? new NativeDesignerClientToolOptions() : values.Options;
  }
};

// dist/runtime/native-designer-client-tool-bridge.js
var nativeDesignerClientActionJsonType = { kind: "object", name: "DesignerClientToolBridge.Action", members: [
  { name: "type", type: { kind: "string" } },
  { name: "cardId", type: { kind: "string" } },
  { name: "toolName", type: { kind: "string" } },
  { name: "toolCallID", type: { kind: "string" } },
  { name: "rootRunID", type: { kind: "string" } },
  { name: "runID", type: { kind: "string" } },
  { name: "expiresAt", type: { kind: "date-time-offset" } },
  { name: "arguments", type: { kind: "json-element" } },
  { name: "limits", type: { kind: "object", name: "DesignerClientToolBridge.Action.Limits", members: [{ name: "maxResultBytes", type: { kind: "int32" } }] } }
] };
function state(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
function nullableLongValue(value) {
  if (value === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Nullable object must have a value.");
  return value;
}
var NativeDesignerClientToolBridge = class _NativeDesignerClientToolBridge {
  Services;
  Executions;
  Ids;
  Core;
  Primitives;
  static MaxActionBytes = NativeDesignerClientToolBridgeCore.MaxActionBytes;
  static MaxResultBytes = nativeDesignerClientToolBridgeMaxResultBytes;
  static MaxCalls = NativeDesignerClientToolBridgeCore.MaxCalls;
  constructor(Services, Executions, Ids, Core, Primitives) {
    this.Services = Services;
    this.Executions = Executions;
    this.Ids = Ids;
    this.Core = Core;
    this.Primitives = Primitives;
  }
  static Hash(value) {
    return designerReceiptHash(value);
  }
  static IsTerminal(status) {
    return NativeDesignerClientToolBridgeCore.IsTerminal(status);
  }
  CreateAction(call) {
    return {
      type: "designer.tool",
      cardId: this.Primitives.FormatInt64Invariant(nativeListObject(call).CardId),
      toolName: call.ToolName,
      toolCallID: call.ToolCallId,
      rootRunID: this.Primitives.FormatInt64Invariant(call.RootRunId),
      runID: this.Primitives.FormatInt64Invariant(call.RunId),
      expiresAt: call.ExpiresAt,
      arguments: call.Arguments,
      limits: { maxResultBytes: NativeDesignerClientToolOptions.GetResultLimit(call) }
    };
  }
  ValidateInvocation(invocation) {
    this.Core.ValidateInvocation(invocation);
  }
  async PrepareAsync(task, toolCallId, invocation, cancellationToken) {
    this.ValidateInvocation(invocation);
    nativeListObject(nativeListObject(this.Services).Options).Validate();
    if (nativeListObject(task).ChatId === null || nullableLongValue(task.ChatId) <= 0n || toolCallId === null || isBuilderWhitespace(toolCallId))
      state("Designer tools require a Chat and a real tool call identity.");
    const plan2 = await nativeListObject(this.Executions).GetPlanAsync(task.TenantId, task.PlanId, cancellationToken) ?? state("Designer execution plan was not found.");
    const root = await this.Executions.GetCurrentChatRootAsync(task.TenantId, nullableLongValue(task.ChatId), cancellationToken);
    if ((root?.RunId ?? null) !== plan2.RootRunId || NativeDesignerClientToolBridgeCore.IsTerminal(nativeListObject(root).Status))
      state("Designer execution is no longer current.");
    const existing = await nativeListObject(this.Services.Store).ListByPlanAsync(task.TenantId, task.PlanId, cancellationToken);
    const previous = this.Primitives.Query.SingleOrDefault(existing, (call) => nativeListObject(call).RunId === task.RunId && call.ToolCallId === toolCallId);
    if (previous !== null) {
      if (previous.ToolName !== invocation.ToolName || _NativeDesignerClientToolBridge.Hash(previous.Arguments) !== _NativeDesignerClientToolBridge.Hash(invocation.Arguments))
        throw new NativeChildRuntimeError("AIExecutionConflictException", "The Designer tool call identity already has different arguments.", "AI_EXECUTION_CONFLICT", null, true);
      return previous;
    }
    if (((nativeListObject(existing).length + 1 | 0) + invocation.RequiredFollowupCalls | 0) > _NativeDesignerClientToolBridge.MaxCalls)
      throw new NativeChildRuntimeError("AIBuilderValidationException", "LIMIT_EXCEEDED: Designer tool budget cannot cover this call and its required context refresh.", "AI_INVALID_REQUEST");
    const now = this.Primitives.UtcNow;
    const prepared2 = new NativeDesignerClientToolCall({
      TenantId: task.TenantId,
      PlanId: task.PlanId,
      ChatId: nullableLongValue(task.ChatId),
      RootRunId: plan2.RootRunId,
      RunId: task.RunId,
      RootMessageId: task.RootMessageId,
      MessageId: task.RootMessageId,
      UserId: task.RunAsUserId,
      CardId: nativeListObject(this.Ids).NextId(),
      ToolCallId: toolCallId,
      ToolName: invocation.ToolName,
      Arguments: invocation.Arguments.clone(),
      IsInternal: invocation.ContinuationState !== null,
      CreatedAt: now,
      ExpiresAt: this.Primitives.AddHours(now, 24),
      MaxResultBytes: Math.min(_NativeDesignerClientToolBridge.MaxResultBytes, nativeListObject(this.Services.Options).MaxResultBytes),
      EnvelopeAllowanceBytes: nativeListObject(this.Services.Options).EnvelopeAllowanceBytes
    });
    if (BigInt(this.Primitives.GetSerializedUtf8ByteCount(this.CreateAction(prepared2), nativeDesignerClientActionJsonType, nativeDesignerJsonPayloadWireOptions)) + BigInt(nativeListObject(this.Services.Options).EnvelopeAllowanceBytes) > BigInt(nativeListObject(this.Services.Options).MaxActionBytes))
      throw new NativeChildRuntimeError("AIBuilderValidationException", "LIMIT_EXCEEDED: Designer action exceeds the complete-message limit.", "AI_INVALID_REQUEST");
    return await nativeListObject(this.Services.Store).CreateOrGetAsync(prepared2, cancellationToken);
  }
  async DispatchAsync(call, cancellationToken) {
    const task = await nativeListObject(this.Executions).GetTaskAsync(nativeListObject(call).TenantId, call.RunId, cancellationToken);
    const root = await this.Executions.GetCurrentChatRootAsync(call.TenantId, call.ChatId, cancellationToken);
    const checkpoint = await this.Executions.GetCheckpointAsync(call.TenantId, call.RunId, cancellationToken);
    const current = await nativeListObject(nativeListObject(this.Services).Store).GetAsync(call.TenantId, call.CardId, cancellationToken);
    if ((current?.Status ?? null) !== NativeDesignerClientToolStatus.Pending || this.Primitives.DateTimeOffsetLessThanOrEqual(nativeListObject(current).ExpiresAt, this.Primitives.UtcNow) || (root?.RunId ?? null) !== call.RootRunId || NativeDesignerClientToolBridgeCore.IsTerminal(nativeListObject(root).Status) || (task?.Status ?? null) !== NativeTaskStatus.AwaitingQueue || nativeListObject(task).SuspendReason !== NativeSuspendReason.ExternalJob || (checkpoint?.ExternalJobId ?? null) !== this.Primitives.FormatInt64Invariant(call.CardId) || nativeListObject(checkpoint).PendingToolCall !== call.ToolCallId && NativeTaskRuntimeStateAccessor.Create(nativeListObject(checkpoint).StateData, this.Primitives.RuntimeStateSerializer).GetPendingToolContinuation()?.ExternalToolCallId !== call.ToolCallId)
      return;
    await nativeListObject(this.Services.Dispatcher).DispatchAsync(nativeListObject(current), cancellationToken);
  }
};

// dist/runtime/native-table-legacy-layout-tools.js
function invalid64(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation14(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function argument25(message2, parameter2) {
  throw new NativeChildRuntimeError("ArgumentException", parameter2 === void 0 ? message2 : `${message2} (Parameter '${parameter2}')`, null, parameter2 ?? null);
}
var str4 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var text18 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeCapturedTableHandler = class {
  ResourceCatalog;
  AgentContext;
  Bindings;
  constructor(ResourceCatalog, AgentContext, Bindings) {
    this.ResourceCatalog = ResourceCatalog;
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Bindings.HashContext);
  }
};
var NativeTableConfigureLayoutHandler = class extends NativeCapturedTableHandler {
  async ConfigureAsync(columns, dataRows, label3 = null, headerHeight = null, rowHeight = null, cancellationToken) {
    if (columns.valueKind !== "Array" || columns.getArrayLength() === 0)
      argument25("columns must be a non-empty JSON array.", "columns");
    if (dataRows < 1 || dataRows > 100)
      throwNativeTableArgumentOutOfRange("dataRows");
    const actualHeaderHeight = headerHeight ?? 48, actualRowHeight = rowHeight ?? 70;
    if (actualHeaderHeight <= 0 || actualRowHeight <= 0)
      throwNativeTableArgumentOutOfRange("Table row heights must be greater than zero.");
    const b = this.Bindings, table = getNativeTableLayoutDefinition(this.AgentContext.Current, b.Support), requested = [];
    for (const column of columns.enumerateArray()) {
      const title = trimBuilderWhitespace(column.getProperty("title").getString() ?? "");
      if (title.length === 0)
        argument25("Every table column needs a title.", "columns");
      const widthElement = column.tryGetProperty("width"), width = widthElement === void 0 ? 180 : b.GetDouble(widthElement);
      if (width <= 0)
        argument25("Every table column width must be greater than zero.", "columns");
      requested.push([title, width]);
    }
    const rowCount = dataRows + 1 | 0;
    ensureNativeTableExistingCellsFit(table, rowCount, requested.length);
    const attrs = table.get("attrs")?.asObject() ?? invalid64("table-v2 must contain an attrs object.");
    const columnDevices = this.Object(), columnSettings = this.Object();
    const columnTracks = [...mapNativeListSequence(requested, (column) => {
      const node = this.Object();
      node.set("value", NativeJsonDomValue.create(column[1], nativeJsonDomTypes.double));
      node.set("unit", str4("px"));
      return node;
    })];
    columnSettings.set("list", new NativeJsonDomArray(columnTracks));
    columnDevices.set("1", columnSettings);
    attrs.set("columns", columnDevices);
    const rowDevices = this.Object(), rowSettings = this.Object();
    const rowTracks = [...mapNativeListSequence(b.Range(0, rowCount), (index) => {
      const node = this.Object();
      node.set("value", NativeJsonDomValue.create(index === 0 ? actualHeaderHeight : actualRowHeight, nativeJsonDomTypes.double));
      node.set("unit", str4("px"));
      return node;
    })];
    rowSettings.set("list", new NativeJsonDomArray(rowTracks));
    rowDevices.set("1", rowSettings);
    attrs.set("rows", rowDevices);
    attrs.remove("table-merges");
    if (label3 !== null && !isBuilderWhitespace(label3))
      table.set("label", str4(trimBuilderWhitespace(label3)));
    const children = table.get("children")?.asArray() ?? invalid64("table-v2 must expose a children array.");
    for (let index = children.count - 1 | 0; index >= 0; index = index - 1 | 0) {
      const child3 = children.getAt(index)?.asObject() ?? invalid64("A table child must be an object.");
      if (text18(child3.get("type")) === "heading" && getNativeTableCellRow(child3) === 0)
        children.removeAt(index);
    }
    for (const [title] of requested) {
      const request = createNativeTableHeadingRequest(title), heading2 = await b.Support.BuildFromRequestAsync(request, 1, cancellationToken);
      heading2.set("label", str4(title));
      setNativeTableCellPosition(heading2, 0, b.Count(children, (child3) => getNativeTableCellRow(child3?.asObject() ?? null) === 0));
      children.add(heading2);
    }
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(table), cancellationToken);
    return new NativeToolExecutionResult({ columns: requested.length, rows: rowCount, headerCells: requested.length });
  }
};
var NativeTableAddCellsHandler = class extends NativeCapturedTableHandler {
  async AddAsync(cells, cancellationToken) {
    if (cells.valueKind !== "Array" || cells.getArrayLength() === 0)
      argument25("cells must be a non-empty JSON array.", "cells");
    const b = this.Bindings, table = getNativeTableLayoutDefinition(this.AgentContext.Current, b.Support), [rows3, columns] = getNativeTableAddCellsDimensions(table), children = nativeListObject(table.get("children")).asArray(), p = b.Grid.Primitives, occupied = p.CreateCoordinateSet();
    for (const existing of children) {
      const control = existing?.asObject() ?? invalid64("A table child must be an object."), row = tryGetNativeTableCellIndex(control, "table-row-index");
      if (!row.success)
        invalid64("Every table child must have table row and column indexes.");
      const column = tryGetNativeTableCellIndex(control, "table-col-index");
      if (!column.success)
        invalid64("Every table child must have table row and column indexes.");
      p.AddCoordinate(occupied, row.value, column.value);
    }
    const ids = [];
    for (const cell of cells.enumerateArray()) {
      const row = b.GetInt32(cell.getProperty("row")), column = b.GetInt32(cell.getProperty("column"));
      if (row < 1 || row >= rows3 || column < 0 || column >= columns)
        throwNativeTableArgumentOutOfRange("cells", "Table cell position is outside the configured data grid.");
      if (!p.AddCoordinate(occupied, row, column))
        invalidOperation14(`Table cell (${b.FormatCurrentCultureInt32(row)}, ${b.FormatCurrentCultureInt32(column)}) is already occupied.`);
      const request = new NativeJsonElement(serializeNativeJson({ type: cell.getProperty("type").getString(), properties: cell.getProperty("properties").clone() }, { kind: "object", name: "System.Object", members: [{ name: "type", type: { kind: "string" } }, { name: "properties", type: { kind: "json-element" } }] }, "default"));
      const control = await b.Support.BuildFromRequestAsync(request, 1, cancellationToken);
      setNativeTableCellPosition(control, row, column);
      children.add(control);
      ids.push(text18(nativeListObject(control.get("id"))));
    }
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(table), cancellationToken);
    return new NativeToolExecutionResult({ ids });
  }
};
var NativeTableSetDataCellDisplayLabelsHandler = class {
  AgentContext;
  Bindings;
  constructor(AgentContext, Bindings) {
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
  }
  async SetAsync(displayLabel, cancellationToken) {
    const b = this.Bindings, table = getNativeTableLayoutDefinition(this.AgentContext.Current, b.Support), children = table.get("children")?.asArray() ?? invalid64("table-v2 must expose a children array.");
    let changed = 0;
    for (const node of children) {
      const cell = node?.asObject() ?? invalid64("A table child must be an object."), row = tryGetNativeTableCellIndex(cell, "table-row-index");
      if (!row.success || row.value < 0)
        invalid64("Every table child must have a table row index.");
      if (row.value === 0)
        continue;
      cell.set("displayLabel", NativeJsonDomValue.create(displayLabel, nativeJsonDomTypes.boolean));
      changed = changed + 1 | 0;
    }
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(table), cancellationToken);
    return new NativeToolExecutionResult({ displayLabel, changed });
  }
};
var NativeTableAddMergedRegionsHandler = class extends NativeCapturedTableHandler {
  async AddAsync(additionalRows, additionalColumns, regions, rowHeight = null, columnWidth = null, cancellationToken) {
    if (additionalRows < 0 || additionalRows > 50)
      throwNativeTableArgumentOutOfRange("additionalRows");
    if (additionalColumns < 0 || additionalColumns > 50)
      throwNativeTableArgumentOutOfRange("additionalColumns");
    if (regions.valueKind !== "Array" || regions.getArrayLength() === 0)
      argument25("regions must be a non-empty JSON array.", "regions");
    const actualRowHeight = rowHeight ?? 70, actualColumnWidth = columnWidth ?? 180;
    if (actualRowHeight <= 0 || actualColumnWidth <= 0)
      throwNativeTableArgumentOutOfRange("Appended table sizes must be greater than zero.");
    const b = this.Bindings, table = getNativeTableLayoutDefinition(this.AgentContext.Current, b.Support);
    const columns = table.get("attrs")?.get("columns")?.get("1")?.get("list")?.asArray() ?? invalidOperation14("Configure the table layout before adding merged regions.");
    const rows3 = table.get("attrs")?.get("rows")?.get("1")?.get("list")?.asArray() ?? invalidOperation14("Configure the table layout before adding merged regions.");
    if (columns.count === 0 || rows3.count === 0)
      invalidOperation14("Configure the table layout before adding merged regions.");
    for (let index = 0; index < additionalColumns; index = index + 1 | 0) {
      const track = this.Object();
      track.set("value", NativeJsonDomValue.create(actualColumnWidth, nativeJsonDomTypes.double));
      track.set("unit", str4("px"));
      columns.add(track);
    }
    for (let index = 0; index < additionalRows; index = index + 1 | 0) {
      const track = this.Object();
      track.set("value", NativeJsonDomValue.create(actualRowHeight, nativeJsonDomTypes.double));
      track.set("unit", str4("px"));
      rows3.add(track);
    }
    const rowCount = rows3.count, columnCount = columns.count, children = table.get("children")?.asArray() ?? invalid64("table-v2 must expose a children array."), p = b.Grid.Primitives, usedCells = p.CreateCoordinateSet();
    for (const node of children) {
      const cell = node?.asObject() ?? invalid64("A table child must be an object."), row = tryGetNativeTableCellIndex(cell, "table-row-index");
      if (!row.success)
        invalid64("Every table child must have table row and column indexes.");
      const column = tryGetNativeTableCellIndex(cell, "table-col-index");
      if (!column.success)
        invalid64("Every table child must have table row and column indexes.");
      p.AddCoordinate(usedCells, row.value, column.value);
    }
    const attrs = nativeListObject(table.get("attrs")).asObject(), merges = attrs.get("table-merges")?.asObject() ?? this.Object();
    attrs.set("table-merges", merges);
    const occupiedByMerge = readNativeTableExistingMergeCells(merges, p), requested = [];
    for (const region of regions.enumerateArray()) {
      const item = new NativeTableMergedRegion(b.GetInt32(region.getProperty("startRow")), b.GetInt32(region.getProperty("startColumn")), b.GetInt32(region.getProperty("endRow")), b.GetInt32(region.getProperty("endColumn")), trimBuilderWhitespace(region.getProperty("text").getString() ?? ""));
      validateNativeTableMergedRegion(item, rowCount, columnCount);
      for (const [row, column] of item.Cells()) {
        const label3 = () => `Merged region (${b.FormatCurrentCultureInt32(item.StartRow)}, ${b.FormatCurrentCultureInt32(item.StartColumn)}) to (${b.FormatCurrentCultureInt32(item.EndRow)}, ${b.FormatCurrentCultureInt32(item.EndColumn)})`;
        if (p.ContainsCoordinate(usedCells, row, column))
          invalidOperation14(label3() + " overlaps an existing table cell.");
        if (!p.AddCoordinate(occupiedByMerge, row, column))
          invalidOperation14(label3() + " overlaps another merged region.");
      }
      requested.push(item);
    }
    const ids = [];
    for (const region of requested) {
      const mergeCells = new NativeJsonDomArray();
      for (const [row, column] of region.Cells()) {
        const cell = new NativeJsonDomArray();
        cell.add(NativeJsonDomValue.create(row, nativeJsonDomTypes.int32));
        cell.add(NativeJsonDomValue.create(column, nativeJsonDomTypes.int32));
        mergeCells.add(cell);
      }
      merges.set(b.FormatCurrentCultureInt32(region.StartRow) + "," + b.FormatCurrentCultureInt32(region.StartColumn), mergeCells);
      const request = createNativeTableHeadingRequest(region.Text), heading2 = await b.Support.BuildFromRequestAsync(request, 1, cancellationToken);
      heading2.set("label", str4(region.Text));
      setNativeTableCellPosition(heading2, region.StartRow, region.StartColumn);
      children.add(heading2);
      ids.push(text18(nativeListObject(heading2.get("id"))));
    }
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(table), cancellationToken);
    return new NativeToolExecutionResult({ ids, rows: rowCount, columns: columnCount });
  }
};
var nativeTableConfigureLayoutParameters = [{ "Name": "columns", "ClrType": "System.Text.Json.JsonElement", "Description": "Ordered header columns. A width is in pixels; omitted widths default to 180.", "Optional": false }, { "Name": "dataRows", "ClrType": "System.Int32", "Description": "Number of editable rows below the generated header row.", "Optional": false }, { "Name": "label", "ClrType": "System.String", "Description": "Optional table label.", "Optional": true, "DefaultValue": null }, { "Name": "headerHeight", "ClrType": "System.Nullable`1[System.Double]", "Description": "Optional header row height in pixels; defaults to 48.", "Optional": true, "DefaultValue": null }, { "Name": "rowHeight", "ClrType": "System.Nullable`1[System.Double]", "Description": "Optional data row height in pixels; defaults to 70.", "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeTableConfigureLayoutInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["columns", "dataRows"],\n  "properties": {\n    "label": { "type": "string", "minLength": 1, "maxLength": 200 },\n    "columns": {\n      "type": "array",\n      "minItems": 1,\n      "maxItems": 50,\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "required": ["title"],\n        "properties": {\n          "title": { "type": "string", "minLength": 1, "maxLength": 200 },\n          "width": { "type": "number", "exclusiveMinimum": 0 }\n        }\n      }\n    },\n    "dataRows": { "type": "integer", "minimum": 1, "maximum": 100 },\n    "headerHeight": { "type": "number", "exclusiveMinimum": 0 },\n    "rowHeight": { "type": "number", "exclusiveMinimum": 0 }\n  }\n}';
var NativeTableConfigureLayoutTool = class _NativeTableConfigureLayoutTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "table_configure_layout";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeTableConfigureLayoutTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Table Layout";
  }
  get Description() {
    return "Configure a table-v2 grid and create its header cells from approved heading Samples. Existing non-header cells are preserved when they still fit the requested grid.";
  }
  get InputSchemaJson() {
    return nativeTableConfigureLayoutInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["label"]);
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context);
    const handler = new NativeTableConfigureLayoutHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.ConfigureAsync(...args);
    return this.bindings.BindHandler(execute2, nativeTableConfigureLayoutParameters);
  }
};
var nativeTableAddCellsParameters = [{ "Name": "cells", "ClrType": "System.Text.Json.JsonElement", "Description": "Controls to add. Row zero is reserved for headers created by table_configure_layout.", "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeTableAddCellsInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["cells"],\n  "properties": {\n    "cells": {\n      "type": "array",\n      "minItems": 1,\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "required": ["row", "column", "type", "properties"],\n        "properties": {\n          "row": { "type": "integer", "minimum": 1 },\n          "column": { "type": "integer", "minimum": 0 },\n          "type": { "type": "string", "minLength": 1 },\n          "properties": { "type": "array" }\n        }\n      }\n    }\n  }\n}';
var NativeTableAddCellsTool = class _NativeTableAddCellsTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "table_add_cells";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeTableAddCellsTool.ToolName;
  }
  get EventDisplayName() {
    return "Add Table Cells";
  }
  get Description() {
    return "Add sample-based controls to unoccupied table-v2 cells. Placement is validated against the configured table grid.";
  }
  get InputSchemaJson() {
    return nativeTableAddCellsInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context);
    const handler = new NativeTableAddCellsHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.AddAsync(...args);
    return this.bindings.BindHandler(execute2, nativeTableAddCellsParameters);
  }
};
var nativeTableSetDataCellDisplayLabelsParameters = [{ "Name": "displayLabel", "ClrType": "System.Boolean", "Description": "Whether input-control titles should be displayed.", "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeTableSetDataCellDisplayLabelsInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["displayLabel"],\n  "properties": {\n    "displayLabel": { "type": "boolean" }\n  }\n}';
var NativeTableSetDataCellDisplayLabelsTool = class _NativeTableSetDataCellDisplayLabelsTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "table_set_data_cell_display_labels";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeTableSetDataCellDisplayLabelsTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Table Cell Labels";
  }
  get Description() {
    return "Set displayLabel for every data-row control in table-v2 while preserving each control's label text. Header cells are never changed.";
  }
  get InputSchemaJson() {
    return nativeTableSetDataCellDisplayLabelsInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["displayLabel"]);
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context);
    const handler = new NativeTableSetDataCellDisplayLabelsHandler(execution.AgentContext, execution);
    const execute2 = (...args) => handler.SetAsync(...args);
    return this.bindings.BindHandler(execute2, nativeTableSetDataCellDisplayLabelsParameters);
  }
};
var nativeTableAddMergedRegionsParameters = [{ "Name": "additionalRows", "ClrType": "System.Int32", "Description": "Rows to append before merging. Use zero when the existing grid is sufficient.", "Optional": false }, { "Name": "additionalColumns", "ClrType": "System.Int32", "Description": "Columns to append before merging. Use zero when the existing grid is sufficient.", "Optional": false }, { "Name": "regions", "ClrType": "System.Text.Json.JsonElement", "Description": "Merged regions, each with inclusive start/end coordinates and the text placed in its anchor cell.", "Optional": false }, { "Name": "rowHeight", "ClrType": "System.Nullable`1[System.Double]", "Description": "Height in pixels for appended rows; defaults to 70.", "Optional": true, "DefaultValue": null }, { "Name": "columnWidth", "ClrType": "System.Nullable`1[System.Double]", "Description": "Width in pixels for appended columns; defaults to 180.", "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeTableAddMergedRegionsInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["additionalRows", "additionalColumns", "regions"],\n  "properties": {\n    "additionalRows": { "type": "integer", "minimum": 0, "maximum": 50 },\n    "additionalColumns": { "type": "integer", "minimum": 0, "maximum": 50 },\n    "rowHeight": { "type": "number", "exclusiveMinimum": 0 },\n    "columnWidth": { "type": "number", "exclusiveMinimum": 0 },\n    "regions": {\n      "type": "array",\n      "minItems": 1,\n      "maxItems": 20,\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "required": ["startRow", "startColumn", "endRow", "endColumn", "text"],\n        "properties": {\n          "startRow": { "type": "integer", "minimum": 0 },\n          "startColumn": { "type": "integer", "minimum": 0 },\n          "endRow": { "type": "integer", "minimum": 0 },\n          "endColumn": { "type": "integer", "minimum": 0 },\n          "text": { "type": "string", "minLength": 1, "maxLength": 500 }\n        }\n      }\n    }\n  }\n}';
var NativeTableAddMergedRegionsTool = class _NativeTableAddMergedRegionsTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "table_add_merged_regions";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeTableAddMergedRegionsTool.ToolName;
  }
  get EventDisplayName() {
    return "Add Table Merged Regions";
  }
  get Description() {
    return "Extend a table-v2 grid when needed, then add merged, empty-cell regions containing text. Existing cells and merged regions are never overwritten.";
  }
  get InputSchemaJson() {
    return nativeTableAddMergedRegionsInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context);
    const handler = new NativeTableAddMergedRegionsHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.AddAsync(...args);
    return this.bindings.BindHandler(execute2, nativeTableAddMergedRegionsParameters);
  }
};

// dist/runtime/native-collection-configure-tool.js
function collectionArgument(message2, parameter2 = null) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter2 === null ? "" : ` (Parameter '${parameter2}')`), null, parameter2);
}
function collectionInvalid(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var collectionText = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
var collectionBlank = (value) => value === null || isBuilderWhitespace(value);
var collectionOrdinal = (a, b) => a < b ? -1 : a > b ? 1 : 0;
function collectionObject(hash3, initializer) {
  const result = new NativeJsonDomObject(void 0, void 0, hash3);
  if (initializer !== void 0)
    for (const [key2, value] of initializer())
      result.set(key2, value());
  return result;
}
var NativeCollectionConfigureHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  get hash() {
    return this.Bindings.Support.Bindings.JsonDomHashContext;
  }
  scalar(value) {
    return NativeJsonDomValue.create(value, typeof value === "bigint" ? nativeJsonDomTypes.int64 : typeof value === "number" ? nativeJsonDomTypes.int32 : typeof value === "boolean" ? nativeJsonDomTypes.boolean : nativeJsonDomTypes.string, void 0, this.hash);
  }
  object(initializer) {
    return collectionObject(this.hash, initializer);
  }
  array(values) {
    return new NativeJsonDomArray(values, void 0, this.hash);
  }
  async ConfigureAsync(configuration2 = null, cancellationToken) {
    if (configuration2 === null || configuration2.valueKind !== "Object")
      return NativeToolExecutionResult.Reject("collection_configuration_required", "collection_configure requires a configuration object. Call it as { configuration: { label, source, columns, displayPreference } }, not with label, source, columns, or displayPreference at the top level.");
    const b = this.Bindings, accessor = b.AgentContext, operation4 = b.Support.ReadOperation(accessor.Current), root = b.Support.GetCurrentDefinition(accessor.Current), collection = this.GetCollection(root, accessor.Current);
    if (operation4.Kind === NativeControlOperationKind.Create && configuration2.tryGetProperty("source") === void 0)
      collectionArgument("Creating a collection requires a source.", "configuration");
    const attrs = collection.get("attrs")?.asObject() ?? collectionInvalid("collection must contain an attrs object.");
    const label3 = configuration2.tryGetProperty("label");
    if (label3 !== void 0)
      collection.set("label", this.scalar(this.ReadNonEmptyString(label3, "label")));
    const source2 = configuration2.tryGetProperty("source");
    if (source2 !== void 0)
      NativeCollectionSceneToolSupport.ReplaceDataListBindings(root, this.ConfigureSource(attrs, source2, operation4.Kind === NativeControlOperationKind.Create));
    const columns = configuration2.tryGetProperty("columns"), configuredColumns = columns !== void 0 ? this.ConfigureColumns(collection, columns, this.ReplaceColumnsOnCreate(accessor.Current, operation4)) : [];
    const preference = configuration2.tryGetProperty("displayPreference");
    if (preference !== void 0) {
      const display = this.ReadEnum(preference, "displayPreference", ["default", "list", "card"]);
      attrs.set("list-display-preference", this.scalar(display));
      if (display === "default" || display === "card")
        this.SetMobileCardColumnsToOne(attrs);
    } else if (operation4.Kind === NativeControlOperationKind.Create) {
      const display = collectionText(attrs.get("list-display-preference"));
      if (display === "default" || display === "card")
        this.SetMobileCardColumnsToOne(attrs);
    }
    await accessor.SetDefinitionAsync(b.Support.Bindings.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({
      configured: true,
      operation: operation4.Kind === NativeControlOperationKind.Create ? "create" : "update",
      columns: configuredColumns,
      columnCount: configuredColumns.length
    });
  }
  ReplaceColumnsOnCreate(context, operation4) {
    return operation4.Kind === NativeControlOperationKind.Create && (!(context instanceof NativeWorkflowCollectionControlAgentContext) || nativeListObject(context.State).SelectedSample?.RootType !== "container");
  }
  GetCollection(root, context) {
    return NativeCollectionSceneToolSupport.GetPrimaryCollection(root, context instanceof NativeWorkflowCollectionControlAgentContext ? nativeListObject(context.State).SelectedSample?.PrimaryCollectionNodeId ?? null : null);
  }
  ConfigureSource(attrs, source2, replace) {
    if (source2.valueKind !== "Object")
      collectionArgument("source must be an object.", "source");
    const data3 = this.EnsureObject(attrs, "data"), list = replace ? this.object() : this.EnsureObject(data3, "list");
    data3.set("list", list);
    const appId2 = source2.tryGetProperty("appId");
    if (appId2 !== void 0)
      list.set("AppID", this.scalar(this.ReadPositiveInteger(appId2, "source.appId")));
    list.set("ListID", this.scalar(this.ReadRequiredString(source2, "listId")));
    const set5 = source2.tryGetProperty("listSetId");
    if (set5 !== void 0)
      list.set("ListSetID", this.scalar(this.ReadNonEmptyString(set5, "source.listSetId")));
    const title = source2.tryGetProperty("title");
    if (title !== void 0)
      list.set("Title", this.scalar(this.ReadNonEmptyString(title, "source.title")));
    const type3 = source2.tryGetProperty("type");
    if (type3 !== void 0)
      list.set("Type", this.scalar(this.ReadNonNegativeInteger(type3, "source.type")));
    const portal = source2.tryGetProperty("extPortalId");
    if (portal !== void 0)
      list.set("ExtPortal", this.object(() => [["id", () => this.scalar(this.ReadPositiveInteger(portal, "source.extPortalId"))]]));
    return list;
  }
  ConfigureColumns(collection, requests, replace) {
    if (requests.valueKind !== "Array" || requests.getArrayLength() === 0)
      collectionArgument("columns must be a non-empty array.", "requests");
    const listColumns = this.EnsureListColumns(collection), columns = replace ? this.array() : listColumns.get("children")?.asArray() ?? collectionInvalid("list-columns must contain a children array.");
    const existing = /* @__PURE__ */ new Map();
    if (!replace)
      for (const node of columns) {
        const column = node?.asObject() ?? collectionInvalid("Each existing collection column must be an object."), id3 = collectionText(column.get("id")) ?? collectionInvalid("Each existing collection column must contain an id.");
        if (existing.has(id3))
          collectionInvalid(`collection contains duplicate column id '${id3}'.`);
        existing.set(id3, column);
      }
    const requestedIds = /* @__PURE__ */ new Set(), configured = [];
    for (const request of requests.enumerateArray()) {
      if (request.valueKind !== "Object")
        collectionArgument("Each collection column must be an object.", "requests");
      let column;
      const requested = request.tryGetProperty("columnId");
      if (requested !== void 0) {
        const id3 = this.ReadNonEmptyString(requested, "columns.columnId");
        if (requestedIds.has(id3))
          collectionArgument(`Column '${id3}' was supplied more than once.`, "requests");
        requestedIds.add(id3);
        const current = existing.get(id3);
        if (current === void 0) {
          const available = existing.size === 0 ? "There are no existing columns; omit columnId to add a new column." : `Use one of the current column IDs: ${[...existing.keys()].sort(collectionOrdinal).join(", ")}.`;
          collectionArgument(`Collection column '${id3}' does not exist. ${available}`, "requests");
        }
        column = current;
      } else {
        column = this.CreateColumn();
        columns.add(column);
      }
      this.ConfigureColumn(column, request);
      configured.push({
        ColumnId: collectionText(column.get("id")) ?? collectionInvalid("Collection column must contain an id."),
        Title: collectionText(column.get("attrs")?.get("title")?.get("value")) ?? collectionInvalid("Collection column must contain a title.")
      });
    }
    listColumns.set("children", columns);
    return configured;
  }
  EnsureListColumns(collection) {
    const children = collection.get("children")?.asArray() ?? collectionInvalid("collection must contain a children array.");
    let existing = null;
    for (const child3 of children)
      if (child3 instanceof NativeJsonDomObject && collectionText(child3.get("type")) === "list-columns") {
        existing = child3;
        break;
      }
    if (existing !== null) {
      if (!(existing.get("children") instanceof NativeJsonDomArray))
        collectionInvalid("list-columns must contain a children array.");
      return existing;
    }
    const created = this.object(() => [
      ["id", () => this.scalar(this.Bindings.NextGuid())],
      ["type", () => this.scalar("list-columns")],
      ["attrs", () => this.object()],
      ["children", () => this.array()]
    ]);
    children.add(created);
    return created;
  }
  CreateColumn() {
    return this.object(() => [
      ["id", () => this.scalar(this.Bindings.NextGuid())],
      ["mapkey", () => this.scalar(this.Bindings.NextGuid())],
      ["type", () => this.scalar("list-column")],
      ["attrs", () => this.object(() => [
        ["title", () => this.object(() => [["value", () => this.scalar("")]])],
        ["iconType", () => this.scalar("1")],
        ["sortingEnabled", () => this.scalar(false)],
        ["style", () => this.object()]
      ])],
      ["children", () => this.array()]
    ]);
  }
  ConfigureColumn(column, request) {
    const attrs = this.EnsureObject(column, "attrs"), title = this.EnsureObject(attrs, "title");
    title.set("value", this.scalar(this.ReadRequiredString(request, "title")));
    const sortable = request.tryGetProperty("sortable");
    if (sortable !== void 0) {
      if (sortable.valueKind !== "True" && sortable.valueKind !== "False")
        collectionArgument("columns.sortable must be a boolean.");
      attrs.set("sortingEnabled", this.scalar(sortable.getBoolean()));
    }
    const field = request.tryGetProperty("sortingField");
    if (field !== void 0)
      attrs.set("sortingField", this.scalar(this.ReadNonEmptyString(field, "columns.sortingField")));
  }
  EnsureObject(parent, name) {
    const value = parent.get(name);
    if (value instanceof NativeJsonDomObject)
      return value;
    const created = this.object();
    parent.set(name, created);
    return created;
  }
  SetMobileCardColumnsToOne(attrs) {
    const layout = this.EnsureObject(attrs, "layout"), existing = layout.get("col")?.asArray(), pc = existing !== void 0 && existing.count > 1 ? existing.getAt(1)?.deepClone() ?? null : this.scalar(3), pad = existing !== void 0 && existing.count > 2 ? existing.getAt(2)?.deepClone() ?? null : pc?.deepClone() ?? this.scalar(3);
    layout.set("col", this.array([
      null,
      pc,
      pad,
      this.scalar(1)
    ]));
  }
  ReadRequiredString(source2, name) {
    return this.ReadNonEmptyString(source2.tryGetProperty(name) ?? collectionArgument(`${name} is required.`), name);
  }
  ReadNonEmptyString(value, name) {
    if (value.valueKind !== "String")
      collectionArgument(`${name} must be a string.`);
    const result = trimBuilderWhitespace(value.getString() ?? "");
    return result.length > 0 ? result : collectionArgument(`${name} cannot be empty.`);
  }
  ReadEnum(value, name, allowed2) {
    const result = this.ReadNonEmptyString(value, name);
    return allowed2.includes(result) ? result : collectionArgument(`${name} must be one of: ${allowed2.join(", ")}.`);
  }
  ReadPositiveInteger(source2, name) {
    const value = source2.valueKind === "Object" ? source2.tryGetProperty(name) ?? collectionArgument(`${name} is required.`) : source2, result = this.Bindings.TryGetInt64(value);
    if (!result.success || result.value < 1n)
      collectionArgument(`${name} must be a positive integer.`);
    return result.value;
  }
  ReadNonNegativeInteger(value, name) {
    const result = this.Bindings.TryGetInt64(value);
    if (!result.success || result.value < 0n)
      collectionArgument(`${name} must be a non-negative integer.`);
    return result.value;
  }
};
var NativeCollectionConfigureTool = class _NativeCollectionConfigureTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "collection_configure";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCollectionConfigureTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Collection";
  }
  get Description() {
    return "Configure a collection control's data source, list-column titles, clickable column-header sorting and display preference. Use collection_configure_children to build Collection card or list-column child controls.";
  }
  get InputSchemaJson() {
    return nativeCollectionConfigureInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["configuration.label"]);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeCollectionConfigureHandler(this.Operations.GetExecutionBindings(context)), nativeCollectionConfigureParameters);
  }
};
var nativeCollectionConfigureParameters = [{
  Name: "configuration",
  ClrType: "System.Nullable`1[System.Text.Json.JsonElement]",
  Description: "The bounded collection configuration. On create, source is required.",
  Optional: true,
  DefaultValue: null
}, {
  Name: "cancellationToken",
  ClrType: "System.Threading.CancellationToken",
  Description: null,
  Optional: true
}];
var nativeCollectionConfigureInputSchema = `{
  "type": "object",
  "additionalProperties": false,
  "required": ["configuration"],
  "properties": {
    "configuration": {
      "type": "object",
      "additionalProperties": false,
      "minProperties": 1,
      "properties": {
    "label": { "type": "string", "minLength": 1, "maxLength": 200 },
    "source": {
      "type": "object",
      "additionalProperties": false,
      "required": ["listId"],
      "properties": {
        "appId": { "type": "integer", "minimum": 1 },
        "listId": { "type": "string", "minLength": 1, "maxLength": 128 },
        "listSetId": { "type": "string", "minLength": 1, "maxLength": 128 },
        "title": { "type": "string", "minLength": 1, "maxLength": 200 },
        "type": { "type": "integer", "minimum": 0 },
        "extPortalId": { "type": "integer", "minimum": 1 }
      }
    },
    "columns": {
      "type": "array",
      "minItems": 1,
      "maxItems": 50,
      "items": { "$ref": "#/properties/configuration/$defs/column" }
    },
    "displayPreference": { "type": "string", "enum": ["default", "list", "card"] }
  },
  "$defs": {
    "column": {
      "type": "object",
      "additionalProperties": false,
      "required": ["title"],
      "properties": {
        "columnId": { "type": "string", "minLength": 1, "maxLength": 128 },
        "title": { "type": "string", "minLength": 1, "maxLength": 200 },
        "sortable": { "type": "boolean" },
        "sortingField": { "type": "string", "minLength": 1, "maxLength": 128 }
      }
    }
  }
    }
  }
}`;
export { collectionObject, collectionArgument, collectionText, collectionInvalid, collectionOrdinal, collectionBlank, NativeDataReportSampleEntry, NativeDataReportSampleIndex, nativeDataReportSampleEntryJsonType, nativeDataReportSampleIndexJsonType, NativeDataReportGetSamplesHandler, nativeDataReportGetSamplesInputSchema, nativeDataReportGetSamplesParameters, NativeDataReportGetSamplesTool, NativeDataReportLoadHandler, nativeDataReportLoadParameters, NativeDataReportLoadTool, getNativeCollectionActionRoot, NativeCollectionActionHandler, NativeCollectionActionContinuation, nativeCollectionActionParameters, NativeCollectionUpsertActionTool, NativeKanbanUpsertActionTool, nativeCollectionActionInputSchema, NativeCollectionFormulaHandler, nativeCollectionFormulaParameters, NativeCollectionApplyFormulaTool, NativeDataReportNodePropertyRequirements, nativeDataReportNodePropertyRequirementsJsonType, nativeDataReportNodePropertyStateJsonType, bindNativeDataReportNodePropertyStateInterface, NativeDataReportNodePropertyAgentContext, createNativeDataReportNodePropertyRequirements, NativeDataReportNodeFilterState, nativeDataReportNodeFilterStateJsonType, NativeDataReportNodeFilterHandler, nativeDataReportNodeFilterParameters, NativeDataReportNodeFilterTool, NativeAnalyticsVariableReferences, NativeAnalyticsControlConfigureHandler, NativeAnalyticsControlConfigureContinuation, nativeAnalyticsControlConfigureParameters, nativeAnalyticsControlConfigureInputSchemaJson, NativeAnalyticsControlConfigureTool, NativeAnalyticsControlSchemaHandler, nativeAnalyticsControlGetSchemaParameters, NativeAnalyticsControlGetSchemaTool, NativeFormAddAnalyticsControlHandler, NativeFormAddAnalyticsControlContinuation, nativeFormAddAnalyticsControlParameters, nativeFormAddAnalyticsControlInputSchemaJson, NativeFormAddAnalyticsControlTool, NativeDataReportDesignerScope, nativeDataReportDesignerScopeJsonType, NativeDataReportDesignerChatAgentContext, createNativeDataReportDesignerContextType, NativeDataReportDesignerDomain, nativeDataReportDesignerEditParameters, NativeDataReportDesignerEditTool, NativeDomainDesignerProtocol, NativeDesignerClientProtocol, NativeDesignerClientProtocolRegistry, NativeDesignerClientToolServices, nativeDesignerClientActionJsonType, NativeDesignerClientToolBridge, NativeTableConfigureLayoutHandler, NativeTableAddCellsHandler, NativeTableSetDataCellDisplayLabelsHandler, NativeTableAddMergedRegionsHandler, nativeTableConfigureLayoutParameters, nativeTableConfigureLayoutInputSchemaJson, NativeTableConfigureLayoutTool, nativeTableAddCellsParameters, nativeTableAddCellsInputSchemaJson, NativeTableAddCellsTool, nativeTableSetDataCellDisplayLabelsParameters, nativeTableSetDataCellDisplayLabelsInputSchemaJson, NativeTableSetDataCellDisplayLabelsTool, nativeTableAddMergedRegionsParameters, nativeTableAddMergedRegionsInputSchemaJson, NativeTableAddMergedRegionsTool, NativeCollectionConfigureHandler, NativeCollectionConfigureTool, nativeCollectionConfigureParameters, nativeCollectionConfigureInputSchema };
