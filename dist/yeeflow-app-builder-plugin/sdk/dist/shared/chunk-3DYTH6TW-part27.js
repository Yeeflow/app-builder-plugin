import "./chunk-3DYTH6TW-part26.js";
import { NativeChildRuntimeError, isBuilderWhitespace, NativeJsonValueError, NativeJsonSerializerError, nativeListObject, NativeAgentPlanConfirmationMode, NativePlanConfirmationStatus, NativeDesignObjectRef, trimBuilderWhitespace, NativeAppExecutionPlan, filterSequence, anyNativeListSequence, NativeAgentChildResultMode, mapNativeListSequence, writeNativeDataReportDelegationIntent, NativeDesignPlanExecutionFrame, nativeDesignPlanExecutionFrameJsonType, NativeExternalResources, nativeChildAgentRequest, NativeDataReportDelegationContinuationState, readNativeDataReportDelegationContinuationState, deserializeNativeJson, nativeDataReportDefinitionJsonType, getRequiredApplicationScopeFromToolContext, NativeJsonDomNode, NativeJsonDomObject, NativeJsonDomValue, nativeJsonDomTypes, validateCompleteNativeReportViewResults, allNativeListSequence, NativeJsonDocument, singleNativeListSequence, validateAllNativeDataListLayouts, nativeListEnumerable, validateCompleteNativeFormReportViewFields, nativeDataReportGraphSchemaBase, NativeDataReportGraphSchema, nativeDataReportGraphComponentFiles, nativeApplicationScopeJsonType, nativeApplicationScopeEquals, NativeAppSettingsInputException, NativeAppSharedResourceSnapshot, NativeAppSettingsSavePhase, NativeAppSettingsPreparedBatch, compileNativeJsonSchemaRaw, NativeAppConfigurationSupport, NativeJsonDomArray, NativeAppSettingsInputSchema, NativeAppSettingsRecordBinding, NativeAppMenusDefinition, NativeAppMenuResource, createNativeDataListDefinition, completeNativeReportViewsForLayoutEditing, NativeDataReportAgentRequirements, readNativeDataReportRequirementString, NativeAgentArtifactSource, normalizeNativeDataReportRequirement, emptyNativeContextScope, validateCompleteNativeReportViewResult, validateNativeDataListLayout, NativeDesignPlanAgentTypes, NativeAppPlanCompletion, NativeDesignPlanNodeStatus, NativeDesignPlanValidator, NativeDataListPermissionChanges, nativeDataListDeletionTargetEquals, NativeDataListDeletionKind, createNativeDesignPlanNode, createNativeDesignPlanContract, nativeListDeletionImpactMarkdown, nativeSingleNodeInputHashJsonType, NativeDesignPlanTree, nativeDesignPlanJsonPolicy, NativeChildAgentStartMode, NativeDesignPlanAgentRequirements, NativeDataListPlanContinuationState, createNativePlanRef, NativeJsonElement, NativeDesignPlanStatus, NativeResourceBaselineRef, NativeTaskStatus, hasNativeNonEmptyControlType, tryParseNativeStructuredControlIntent, applyNativeControlToolOverrides, nativeFormFindById, nativeFormDomView, nativeFormDomNode, expandNativeControlToolObjectOverrides, ordinalIgnoreCaseKey, NativeLookupControlFieldError, NativeFormJsonPointer, visitNativeControlToolTree, validateNativeFormControlTypeName, normalizeNativeLookupListMultiple, nativeLookupControlAttrs, validateNativeLookupControlFilterSource, resolveNativeLookupControlSourceFields, validateNativeTableTrack, tryGetNativeTableCellIndex } from "./chunk-3DYTH6TW-part0.js";
import { NativeDataReportDesignerBaseline } from "./chunk-3DYTH6TW-part26.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, NativeChildArtifactApplicatorBase, createNativeBuilderToolPlatform } from "./chunk-3DYTH6TW-part11.js";
import { createNativeContextFrame, nativeChildNotNull, NativeAgentContextRuntime, NativeAgentContextRegistrationRuntime, appendNativeContextFrames, nativeExecutionStateError } from "./chunk-3DYTH6TW-part10.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { completeNativeReportViewApplicationCategory } from "./chunk-3DYTH6TW-part18.js";
import { describeNativePlanningFailure, nativeListPlanRepairLimitCode, NativeControlToolSupport } from "./chunk-3DYTH6TW-part24.js";
import { NativeListAgentContext, NativeWorkflowControlAgentContext, NativeWorkflowSublistControlAgentContext, NativeDashboardAnalyticsControlAgentContext, NativeWorkflowCollectionControlAgentContext, NativeWorkflowKanbanControlAgentContext, NativeWorkflowGanttControlAgentContext, NativeWorkflowTableControlAgentContext } from "./chunk-3DYTH6TW-part19.js";
import { NativeWorkflowFormDefinitionValidator } from "./chunk-3DYTH6TW-part16.js";
import { readNativeControlStyleCatalog } from "./chunk-3DYTH6TW-part22.js";


// dist/runtime/native-data-report-delegation-tool.js
var invalid42 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function requiredText4(value, name) {
  if (value === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  if (isBuilderWhitespace(value))
    throw new NativeChildRuntimeError("ArgumentException", `The value cannot be an empty string or composed entirely of whitespace. (Parameter '${name}')`, null, name);
}
function is3(b, error2, family) {
  if (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) {
    if (error2.exceptionType === family || family === "ArgumentException" && ["ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
      return true;
  }
  return b.ExceptionIs(error2, family);
}
function resolveNativeDataReportDelegationChildResources(b) {
  if (!b.IsDataReportDesignerChatContext(b.GetChildFactoryContext().AgentContext.Current))
    return null;
  const resources = b.GetChildFactoryContext().AgentRegistry.GetRequired("DataReportAgent").Resources ?? (() => {
    throw new NativeChildRuntimeError("AIBuilderConfigurationException", "Data Report Designer requires a resource binding.", "AI_CONFIGURATION_INVALID");
  })();
  return b.WithRecord(resources, () => ({ ResultSchemaPath: NativeDataReportDesignerBaseline.ResultSchemaPath }));
}
var NativeDataReportDelegationHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async DelegateAsync(operation4, requirement, title = null, reportId = null, planRef = null, retryApprovedPlan = false, cancellationToken) {
    void retryApprovedPlan;
    void title;
    if (operation4 !== "create" && operation4 !== "update")
      return NativeToolExecutionResult.Reject("invalid_datareport_operation", "operation must be create or update.");
    requiredText4(requirement, "requirement");
    const b = this.Bindings, context = b.Factory;
    const approvedPlan = await b.AppExecution.ConfirmationAsync(context, cancellationToken, planRef);
    if (nativeListObject(b.GetChildFactoryContext().AgentDefinition.Planning).ConfirmationMode === NativeAgentPlanConfirmationMode.User && approvedPlan?.Status !== NativePlanConfirmationStatus.Approved)
      return NativeToolExecutionResult.Reject("approved_plan_required", "DataReportAgent cannot be delegated until the user approves the current plan.", { planStatus: approvedPlan === null ? "missing" : b.FormatPlanConfirmationStatus(approvedPlan.Status) });
    let tree, node;
    if (context.Task.AgentType === "DataReportChatAgent")
      planRef ??= approvedPlan?.RootPlanRef ?? null;
    try {
      const resolved = await b.SingleNode.ResolveAsync(context, planRef, "datareport", cancellationToken);
      tree = resolved.Tree;
      node = resolved.Node;
    } catch (error2) {
      if (is3(b, error2, "InvalidDataException"))
        return NativeToolExecutionResult.Reject("approved_plan_ref_required", b.ExceptionMessage(error2));
      throw error2;
    }
    const resources = nativeListObject(b.GetDataReportResources()), replay = await b.BusinessExecution.ResumePreparedAsync(context, tree, node, b.DataReportType, (value) => new NativeDesignObjectRef("datareport", nativeListObject(value.DataReport).Id), resources.SaveDataReportAsync.bind(resources), cancellationToken);
    if (replay !== null)
      return replay;
    const normalizedReportId = isBuilderWhitespace(reportId ?? "") ? null : trimBuilderWhitespace(reportId), target2 = NativeAppExecutionPlan.Target(tree, node);
    if (operation4 === "create" !== (target2 === null) || target2 !== null && (target2.Kind !== "datareport" || target2.Id !== normalizedReportId))
      return NativeToolExecutionResult.Reject("datareport_target_mismatch", "Execute the approved Data Report target and action.");
    if (operation4 === "create" && normalizedReportId !== null)
      return NativeToolExecutionResult.Reject("datareport_id_forbidden_on_create", "reportId is generated for a new Data Report. Omit it.");
    if (operation4 === "update" && normalizedReportId === null)
      return NativeToolExecutionResult.Reject("datareport_update_id_required", "Updating a Data Report requires its exact persisted reportId.");
    if (isBuilderWhitespace(nativeListObject(node.Contract).DataReportName ?? ""))
      return NativeToolExecutionResult.Reject("approved_datareport_name_required", "The approved Data Report plan does not contain an authoritative report name.");
    const listRefs = [...filterSequence(nativeListObject(node.Contract).ResourceRefs, (reference2) => nativeListObject(reference2).Kind === "datalist")];
    if (listRefs.length === 0 || listRefs.length !== nativeListObject(nativeListObject(node.Contract).ResourceRefs).length || anyNativeListSequence(listRefs, (reference2) => isBuilderWhitespace(nativeListObject(reference2).Id ?? "")))
      return NativeToolExecutionResult.Reject("approved_list_references_required", "The approved Data Report plan must contain its authoritative Data List references.");
    const allowed2 = anyNativeListSequence(b.GetChildFactoryContext().AgentDefinition.ChildAgents, (binding2) => nativeListObject(binding2).Enabled && binding2.ResultMode === NativeAgentChildResultMode.ReturnToParent && binding2.AgentType === "DataReportAgent");
    if (!allowed2)
      throw new NativeChildRuntimeError("AIExecutionStateException", "DataReportChatAgent cannot delegate directly to DataReportAgent.", "AI_EXECUTION_INVALID_STATE");
    let sourceLists = [];
    try {
      let hasSharedSource = false;
      for (const reference2 of listRefs) {
        const found = await b.SharedResolver.FindAsync(context, tree, node, nativeListObject(reference2).Id, "list", cancellationToken) !== null;
        hasSharedSource = hasSharedSource || found;
      }
      if (hasSharedSource)
        sourceLists = await b.SharedResolver.ListsAsync(context, tree, node, mapNativeListSequence(listRefs, (reference2) => nativeListObject(reference2).Id), cancellationToken);
    } catch (error2) {
      if (is3(b, error2, "InvalidDataException"))
        return NativeToolExecutionResult.Reject("datareport_source_unavailable", b.ExceptionMessage(error2));
      throw error2;
    }
    const titleError = await b.TitleAvailability.CheckAsync(context, "datareport", nativeListObject(node.Contract).DataReportName, target2?.Id ?? null, cancellationToken);
    if (titleError !== null)
      return titleError;
    let normalizedTitle = node.Title;
    if (isBuilderWhitespace(normalizedTitle ?? ""))
      normalizedTitle = "Data Report";
    requirement = b.SingleNode.ExecutionInstructions(tree, node);
    const childAgent = b.GetChildFactoryContext().AgentRegistry.GetRequired("DataReportAgent");
    const intent = writeNativeDataReportDelegationIntent({ operation: operation4, reportId: normalizedReportId, requirement });
    const additionalContextFrames = [createNativeContextFrame(NativeDesignPlanExecutionFrame.Kind, nativeListObject(planRef).NodeId, { value: new NativeDesignPlanExecutionFrame(planRef, nativeListObject(tree.Revision).TreeHash), type: nativeDesignPlanExecutionFrameJsonType })];
    if (sourceLists.length > 0)
      additionalContextFrames.push(new NativeExternalResources(sourceLists).ToFrame("DataReportAgent", b.ExternalFrames));
    const sequence2 = await createNativeChildAgentSequence(b.GetChildFactoryContext(), [nativeChildAgentRequest({
      AgentType: "DataReportAgent",
      Resources: resolveNativeDataReportDelegationChildResources(b),
      UserMessage: intent,
      DisplayTitle: trimBuilderWhitespace(normalizedTitle),
      TargetObjectKey: normalizedReportId,
      InitialDefinition: (await b.BusinessExecution.Baselines.ResolveAsync(context, tree, node, cancellationToken))?.Definition ?? null,
      OperationKey: b.BusinessExecution.OperationId(context.Task.TenantId, tree, nativeListObject(planRef), operation4),
      AdditionalContextFrames: additionalContextFrames
    })], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeDataReportDelegationContinuationState(childAgent.OutputArtifactType, normalizedReportId, planRef, sourceLists.length === 0 ? null : [...b.DefinitionValidator.Primitives.DistinctOrdinal(mapNativeListSequence(sourceLists, (source2) => nativeListObject(source2).Id))]), b.StorageSerializer);
  }
};
var NativeDataReportDelegationContinuation = class {
  Bindings;
  Resources;
  ResourceCatalog;
  constructor(Bindings, Resources, ResourceCatalog) {
    this.Bindings = Bindings;
    this.Resources = Resources;
    this.ResourceCatalog = ResourceCatalog;
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, state2 = readNativeDataReportDelegationContinuationState(nativeListObject(context).ContinuationState.getRawText()) ?? invalid42("DataReportAgent delegation continuation state is invalid.");
    const replay = await b.BusinessExecution.ReplayAsync(b.Factory, state2.PlanRef, cancellationToken);
    if (replay !== null)
      return replay;
    const child3 = nativeListObject(context.ChildResults).length === 1 ? nativeListObject(context.ChildResults[0]) : invalid42("DataReportAgent delegation must receive exactly one child result.");
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("delegated_agent_failed", child3.ErrorMessage ?? "DataReportAgent did not produce a completed Artifact.", { childRunId: nativeListObject(child3.Task).RunId, ErrorCode: child3.ErrorCode });
    if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
      return NativeToolExecutionResult.Reject("unexpected_delegated_agent_artifact", "DataReportAgent returned an unexpected Artifact type.", { expected: state2.ExpectedArtifactType, actual: child3.Artifact.ArtifactType });
    let definition;
    try {
      definition = deserializeNativeJson(child3.Artifact.Content, nativeDataReportDefinitionJsonType, "context") ?? (() => {
        throw new NativeChildRuntimeError("JsonException", "The Artifact is empty.");
      })();
    } catch (error2) {
      if (is3(b, error2, "JsonException"))
        return NativeToolExecutionResult.Reject("datareport_definition_invalid", `DataReportAgent returned an invalid definition: ${b.ExceptionMessage(error2)}`);
      throw error2;
    }
    if (state2.TargetKey !== null && (state2.TargetKey !== nativeListObject(definition.DataReport).Id || state2.TargetKey !== nativeListObject(definition.ListInfo).ListId))
      return NativeToolExecutionResult.Reject("datareport_target_mismatch", "The returned Data Report ID does not match the authoritative update target.", { expected: state2.TargetKey, actual: nativeListObject(definition.DataReport).Id });
    const tree = await nativeListObject(b.Factory.DesignPlans).GetAsync(b.Factory.Task.TenantId, nativeListObject(state2.PlanRef).RevisionId, cancellationToken) ?? invalid42("Data Report revision is missing.");
    const node = b.BusinessExecution.Baselines.Validator.Resolve(tree, state2.PlanRef);
    const effectiveNode = state2.ResolvedSourceIds === null ? node : b.WithRecord(node, () => ({ Contract: b.WithRecord(nativeListObject(node.Contract), () => ({
      ResourceRefs: [...mapNativeListSequence(state2.ResolvedSourceIds, (id3) => new NativeDesignObjectRef("datalist", id3))]
    })) }));
    let baselineDefinition = null;
    if (state2.TargetKey !== null) {
      const baseline = await b.BusinessExecution.Baselines.ResolveAsync(b.Factory, tree, node, cancellationToken) ?? invalid42("The existing Data Report baseline is unavailable.");
      baselineDefinition = b.BusinessExecution.Baselines.Bindings.Serialization.Deserialize(baseline.Definition, b.DataReportType, "context") ?? invalid42("The existing Data Report baseline is invalid.");
      if (nativeListObject(baselineDefinition.DataReport).Id !== state2.TargetKey || nativeListObject(baselineDefinition.ListInfo).ListId !== state2.TargetKey)
        invalid42("The existing Data Report baseline identity is invalid.");
      if (!nativeListObject(definition.ListInfo).IsItemPerm)
        definition = b.WithRecord(definition, () => ({ ListInfo: b.WithRecord(nativeListObject(definition.ListInfo), () => ({ IsItemPerm: true })) }));
    }
    try {
      await b.DefinitionValidator.ValidateDefinitionAsync(definition, effectiveNode, this.ResourceCatalog, b.SharedResolver.Bindings.DataLists(b.Factory), state2.TargetKey === null, baselineDefinition === null ? null : nativeListObject(baselineDefinition.ListInfo).LayoutView, cancellationToken, completeNativeReportViewApplicationCategory(nativeListObject(node.Contract).ReportViews, () => getRequiredApplicationScopeFromToolContext(b.Factory)));
    } catch (error2) {
      if (is3(b, error2, "AIExecutionStateException") || is3(b, error2, "ArgumentException") || is3(b, error2, "JsonException"))
        return NativeToolExecutionResult.Reject("datareport_definition_invalid", `DataReportAgent returned an invalid definition: ${b.ExceptionMessage(error2)}`);
      throw error2;
    }
    const titleError = await b.TitleAvailability.CheckAsync(b.Factory, "datareport", nativeListObject(definition.ListInfo).Title, state2.TargetKey, cancellationToken);
    if (titleError !== null)
      return titleError;
    const saved = await b.BusinessExecution.SaveAsync(b.Factory, state2.PlanRef, definition, b.DataReportType, (value) => new NativeDesignObjectRef("datareport", nativeListObject(value.DataReport).Id), this.Resources.SaveDataReportAsync.bind(this.Resources), cancellationToken);
    if (nativeListObject(saved.DataReport).Id !== nativeListObject(definition.DataReport).Id || nativeListObject(saved.ListInfo).ListId !== nativeListObject(definition.ListInfo).ListId || nativeListObject(saved.ListInfo).Title !== nativeListObject(definition.ListInfo).Title)
      invalid42("The host changed the approved Data Report identity or title.");
    await b.DefinitionValidator.ValidateDefinitionAsync(saved, effectiveNode, this.ResourceCatalog, b.SharedResolver.Bindings.DataLists(b.Factory), state2.TargetKey === null, baselineDefinition === null ? null : nativeListObject(baselineDefinition.ListInfo).LayoutView, cancellationToken, completeNativeReportViewApplicationCategory(nativeListObject(node.Contract).ReportViews, () => getRequiredApplicationScopeFromToolContext(b.Factory)));
    await b.Progress.RecordSavedAsync(b.Factory, state2.PlanRef, new NativeDesignObjectRef("datareport", nativeListObject(saved.DataReport).Id), nativeListObject(child3.Task).RunId, cancellationToken);
    const permissions = await b.Permissions.EnsureAsync(b.Factory, state2.PlanRef, cancellationToken), publication2 = await b.Publication.PublishAsync(b.Factory, state2.PlanRef, cancellationToken);
    return new NativeToolExecutionResult({
      saved: true,
      publication: publication2,
      status: "completed",
      permissions,
      targetKey: nativeListObject(saved.DataReport).Id,
      reportName: nativeListObject(saved.DataReport).Name,
      savedViews: [...mapNativeListSequence(saved.Views, (view) => nativeListObject(view).Title)],
      viewConfigurationVerified: ((views) => views !== null && views.length > 0)(nativeListObject(node.Contract).ReportViews)
    }, {
      delegated: true,
      agentType: "DataReportAgent",
      runId: b.FormatInt64Invariant(nativeListObject(child3.Task).RunId),
      resourceRef: new NativeDesignObjectRef("datareport", nativeListObject(saved.DataReport).Id),
      operationId: await b.BusinessExecution.SavedOperationIdAsync(b.Factory, state2.PlanRef, cancellationToken),
      artifact: { type: child3.Artifact.ArtifactType, schemaVersion: child3.Artifact.SchemaVersion, contentHash: child3.Artifact.ContentHash }
    });
  }
};
var nativeDataReportDelegationParameters = [
  { Name: "operation", ClrType: "System.String", Description: "create for a new Data Report; update for an existing report.", Optional: false },
  { Name: "requirement", ClrType: "System.String", Description: "Complete task instructions for DataReportAgent.", Optional: false },
  { Name: "title", ClrType: "System.String", Description: "Short report title shown in task progress.", Optional: true, DefaultValue: null },
  { Name: "reportId", ClrType: "System.String", Description: "Required authoritative Data Report ID for update; forbidden for create.", Optional: true, DefaultValue: null },
  { Name: "planRef", ClrType: "Akmii.AIBuilder.Engine.DesignPlans.PlanRef", Optional: true, DefaultValue: null },
  { Name: "retryApprovedPlan", ClrType: "System.Boolean", Optional: true, DefaultValue: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Optional: true }
];
var NativeDataReportAgentDelegationTool = class _NativeDataReportAgentDelegationTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "delegate_to_datareport_agent";
  static ResolveChildResources(bindings) {
    return resolveNativeDataReportDelegationChildResources(bindings);
  }
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportAgentDelegationTool.ToolName;
  }
  get EventDisplayName() {
    return "Data Report Agent";
  }
  get Description() {
    return "Delegate an approved Data Report create or update task and wait for its validated, persisted result.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextInterfaceType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["operation", "title"]);
  }
  get InputSchemaJson() {
    return nativeDataReportDelegationInputSchema;
  }
  GetInputSchemaJson(context) {
    const b = this.Operations.GetExecutionBindings(context);
    if (b.Factory.Task.AgentType !== "DataReportChatAgent")
      return this.InputSchemaJson;
    const schema = nativeListObject(NativeJsonDomNode.parse(this.InputSchemaJson, void 0, {}, b.JsonDomHashContext)).asObject();
    nativeListObject(schema.get("properties")).asObject().remove("planRef");
    const required3 = nativeListObject(schema.get("required")).asArray();
    let match = null, found = false;
    for (const item of required3)
      if (nativeListObject(item).getValue("System.String") === "planRef") {
        if (found)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
        found = true;
        match = item;
      }
    if (!found)
      throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no matching element");
    required3.remove(match);
    nativeListObject(schema.get("properties")).set("retryApprovedPlan", new NativeJsonDomObject([
      ["type", NativeJsonDomValue.create("boolean", nativeJsonDomTypes.string)],
      ["description", NativeJsonDomValue.create("Legacy compatibility flag. Approval recovery always verifies the current fixed approved plan and does not depend on this flag.", nativeJsonDomTypes.string)]
    ], void 0, b.JsonDomHashContext));
    return schema.toJsonString();
  }
  CreateHandler(context) {
    return this.Operations.MaterializeHandler(new NativeDataReportDelegationHandler(this.Operations.GetExecutionBindings(context)), nativeDataReportDelegationParameters);
  }
  CreateContinuationHandler(context) {
    const b = this.Operations.GetExecutionBindings(context), resources = b.GetDataReportResources() ?? (() => {
      throw new NativeChildRuntimeError("InvalidOperationException", "The host must provide IDataReportResourceService before enabling the Data Report Agent Tool.");
    })();
    return this.Operations.MaterializeContinuationHandler(new NativeDataReportDelegationContinuation(b, resources, b.ResourceCatalog));
  }
};
var nativeDataReportDelegationInputSchema = '{"type":"object","additionalProperties":false,"required":["operation","requirement","planRef"],"properties":{"planRef":{"type":"object","additionalProperties":false,"required":["revisionId","nodeId"],"properties":{"revisionId":{"type":"string"},"nodeId":{"type":"string"}}},"operation":{"type":"string","enum":["create","update"]},"requirement":{"type":"string","minLength":1},"title":{"type":"string","minLength":1,"maxLength":200},"reportId":{"type":"string","minLength":1}}}';

// dist/runtime/native-data-report-delegation-validation.js
var invalid43 = (message2) => {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
};
function validateDataReportItemPermission(value) {
  if (value !== true)
    invalid43("Data Report backing List IsItemPerm must be enabled.");
}
var NativeDataReportDelegationDefinitionValidator = class {
  Fields;
  Graph;
  Backing;
  Primitives;
  ViewOperations;
  constructor(Fields, Graph, Backing, Primitives, ViewOperations) {
    this.Fields = Fields;
    this.Graph = Graph;
    this.Backing = Backing;
    this.Primitives = Primitives;
    this.ViewOperations = ViewOperations;
  }
  async ValidateDefinitionAsync(definition, planNode, catalog, dataLists, isCreate, baselineLayoutView, cancellationToken, applicationCategory = null) {
    const reportId = nativeListObject(nativeListObject(definition).DataReport).Id;
    validateCompleteNativeReportViewResults(nativeListObject(nativeListObject(planNode).Contract).ReportViews, definition.Views, definition.Fields, this.ViewOperations, applicationCategory);
    if (isBuilderWhitespace(reportId ?? "") || !allNativeListSequence(reportId, (character) => character >= "0" && character <= "9") || reportId !== nativeListObject(definition.ListInfo).ListId)
      invalid43("Data Report ID and backing ListID must be the same non-empty numeric value.");
    if (nativeListObject(definition.ListInfo).Type !== 64 || nativeListObject(definition.ListInfo).Status !== 1 || nativeListObject(definition.ListInfo).Flags !== 1 || nativeListObject(definition.ListInfo).IsVerRecord || nativeListObject(definition.ListInfo).HasComment)
      invalid43("Data Report backing List metadata is invalid.");
    validateDataReportItemPermission(nativeListObject(definition.ListInfo).IsItemPerm);
    const plannedName = nativeListObject(planNode.Contract).DataReportName;
    if (nativeListObject(definition.ListInfo).Title !== (plannedName === null ? null : trimBuilderWhitespace(plannedName)))
      invalid43("The returned Data Report name does not match the approved plan.");
    this.ValidateLayoutView(nativeListObject(definition.ListInfo).LayoutView, isCreate, baselineLayoutView);
    const resource = new NativeJsonDocument(nativeListObject(definition.DataReport).Resource);
    try {
      const sourceConditionFields = await this.ResolveSourceConditionFieldsAsync(resource.rootElement, dataLists, cancellationToken);
      const outputFields = await this.Graph.ValidateAndResolveOutputAsync(resource.rootElement, catalog, cancellationToken, sourceConditionFields), flow = nativeListObject(planNode.Contract).DataReportFlow;
      if (flow !== null && !this.Primitives.SequenceEqualOrdinal(mapNativeListSequence(outputFields, (field) => nativeListObject(field).Name), mapNativeListSequence(nativeListObject(singleNativeListSequence(flow.Components, (node) => nativeListObject(node).Type === "output")).Fields, (field) => nativeListObject(field).Name)))
        invalid43("Data Report output columns/order do not match the approved field flow. Preserve the planned Field Settings projection before saving.");
      const approvedLists = [...this.Primitives.OrderOrdinal(mapNativeListSequence(filterSequence(nativeListObject(planNode.Contract).ResourceRefs, (reference2) => nativeListObject(reference2).Kind === "datalist"), (reference2) => nativeListObject(reference2).Id))];
      const actualLists = [...this.Primitives.OrderOrdinal(this.Primitives.DistinctOrdinal(mapNativeListSequence(filterSequence(resource.rootElement.getProperty("childshapes").enumerateArray(), (shape) => shape.getProperty("stencil").getProperty("id").getString() === "input"), (shape) => shape.getProperty("properties").getProperty("listId").getString())))];
      if (!this.Primitives.SequenceEqualOrdinal(approvedLists, actualLists))
        invalid43("Data Report Data Sources do not match the approved Data List references.");
      await this.Fields.ValidateFieldsAsync(definition.Fields, 64, catalog, cancellationToken);
      validateAllNativeDataListLayouts(definition.Views, 64);
      for (const view of nativeListEnumerable(definition.Views))
        validateCompleteNativeFormReportViewFields(nativeListObject(view), definition.Fields);
      this.Backing.Validate(definition.Fields, outputFields, isCreate);
    } finally {
      resource.dispose();
    }
  }
  async ResolveSourceConditionFieldsAsync(resource, dataLists, cancellationToken) {
    const childShapes = resource.tryGetProperty("childshapes");
    if (childShapes === void 0 || childShapes.valueKind !== "Array")
      return null;
    const sources = [...filterSequence(childShapes.enumerateArray(), (shape) => {
      const stencil = shape.tryGetProperty("stencil");
      if (stencil === void 0 || stencil.valueKind !== "Object")
        return false;
      const stencilId = stencil.tryGetProperty("id");
      return stencilId !== void 0 && stencilId.valueKind === "String" && stencilId.getString() === "input";
    })];
    const requiringMetadata = [...filterSequence(sources, (source2) => {
      const properties3 = source2.tryGetProperty("properties");
      if (properties3 === void 0 || properties3.valueKind !== "Object")
        return false;
      const fields = properties3.tryGetProperty("fields");
      if (fields === void 0 || fields.valueKind !== "Array")
        return false;
      const conditions = properties3.tryGetProperty("conditions");
      if (conditions === void 0 || conditions.valueKind !== "Array")
        return false;
      const selected2 = this.Primitives.ToOrdinalStringSet(mapNativeListSequence(filterSequence(fields.enumerateArray(), (field) => {
        if (field.valueKind !== "Object")
          return false;
        const name = field.tryGetProperty("fieldName");
        return name !== void 0 && name.valueKind === "String";
      }), (field) => field.getProperty("fieldName").getString()));
      return anyNativeListSequence(this.ConditionFields(conditions), (field) => !this.Primitives.Contains(selected2, field));
    })];
    if (requiringMetadata.length === 0)
      return null;
    const service2 = dataLists ?? invalid43("Authoritative Data List metadata is required to validate unprojected Data Source condition fields.");
    const p = this.Primitives, lists = p.NewOrdinalDictionary(), fieldsByNode = p.NewOrdinalDictionary();
    for (const source2 of requiringMetadata) {
      const properties3 = source2.getProperty("properties"), nodeId = source2.getProperty("id").getString(), listId = properties3.getProperty("listId").getString();
      const lookup = p.TryGetValue(lists, listId);
      let list = lookup.value;
      if (!lookup.found) {
        try {
          list = await service2.GetDataListMetadataAsync(listId, cancellationToken) ?? invalid43(`Source List '${listId ?? ""}' was not found.`);
        } catch (error2) {
          if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "NotSupportedException" || p.ExceptionIs(error2, "NotSupportedException")) {
            const failure = new NativeChildRuntimeError("ArgumentException", "The host cannot validate unprojected Data Source condition fields.");
            failure.cause = error2;
            throw failure;
          }
          throw error2;
        }
        p.Add(lists, listId, list);
      }
      if (nativeListObject(list).ListId !== listId)
        invalid43(`Source List '${listId ?? ""}' returned mismatched authoritative identity '${nativeListObject(list).ListId ?? ""}'.`);
      p.Add(fieldsByNode, nodeId, [...mapNativeListSequence(nativeListObject(list).Fields, (field) => nativeListObject(field).FieldName)]);
    }
    return fieldsByNode;
  }
  *ConditionFields(conditions) {
    if (conditions.valueKind !== "Array")
      return;
    for (const condition of conditions.enumerateArray()) {
      if (condition.valueKind !== "Object")
        continue;
      const nested = condition.tryGetProperty("conditions");
      if (nested !== void 0 && nested.valueKind === "Array" && nested.getArrayLength() > 0)
        yield* this.ConditionFields(nested);
      else {
        const left = condition.tryGetProperty("left");
        if (left !== void 0 && left.valueKind === "String" && !isBuilderWhitespace(left.getString() ?? ""))
          yield left.getString();
      }
    }
  }
  ValidateLayoutView(layoutView, isCreate, baselineLayoutView) {
    if (layoutView.valueKind !== "Object")
      invalid43("Data Report backing List LayoutView is invalid.");
    const properties3 = [...layoutView.enumerateObject()], isPublish = layoutView.tryGetProperty("IsPublish"), hasIsPublish = isPublish !== void 0, expectedPropertyCount = hasIsPublish ? 3 : 2;
    let isViewDetail, isExport;
    if (properties3.length !== expectedPropertyCount || anyNativeListSequence(properties3, (property) => !["isViewDetail", "isExport", "IsPublish"].includes(property.name)) || (isViewDetail = layoutView.tryGetProperty("isViewDetail")) === void 0 || isViewDetail.valueKind !== "True" || (isExport = layoutView.tryGetProperty("isExport")) === void 0 || isExport.valueKind !== "True" || hasIsPublish && !["True", "False"].includes(isPublish.valueKind) || isCreate && hasIsPublish)
      invalid43("Data Report backing List LayoutView is invalid.");
    if (isCreate)
      return;
    if (baselineLayoutView === null || baselineLayoutView.valueKind !== "Object")
      invalid43("The existing Data Report backing List LayoutView is invalid.");
    const baselineIsPublish = baselineLayoutView.tryGetProperty("IsPublish"), baselineHasIsPublish = baselineIsPublish !== void 0;
    if (baselineHasIsPublish && !["True", "False"].includes(baselineIsPublish.valueKind))
      invalid43("The existing Data Report backing List IsPublish state is invalid.");
    if (hasIsPublish !== baselineHasIsPublish || hasIsPublish && isPublish.getBoolean() !== baselineIsPublish.getBoolean())
      invalid43("Data Report backing List LayoutView.IsPublish must be preserved unchanged during update.");
  }
};

// dist/runtime/native-data-report-graph-support.js
var NativeDataReportGraphSupport = class {
  Core;
  Schemas;
  constructor(Core, Schemas) {
    this.Core = Core;
    this.Schemas = Schemas;
  }
  async PrepareGraphAsync(resource, resourceCatalog, cancellationToken, sourceConditionFields, throughNodeId = null) {
    const schemas = await this.Schemas.LoadAsync(resourceCatalog, cancellationToken);
    return this.Core.PrepareGraph(resource, schemas, sourceConditionFields, throughNodeId);
  }
  async ValidateAndResolveOutputAsync(resource, resourceCatalog, cancellationToken, sourceConditionFields = null) {
    return nativeListObject(await this.ValidateAndResolveGraphAsync(resource, resourceCatalog, cancellationToken, sourceConditionFields)).OutputFields;
  }
  async ValidateAndResolveGraphAsync(resource, resourceCatalog, cancellationToken, sourceConditionFields = null) {
    const schemas = await this.Schemas.LoadAsync(resourceCatalog, cancellationToken);
    return this.Core.ValidateAndResolveGraph(resource, schemas, sourceConditionFields);
  }
};

// dist/runtime/native-data-report-graph-schema.js
var NativeDataReportGraphSchemaLoader = class {
  Primitives;
  CorePrimitives;
  constructor(Primitives, CorePrimitives) {
    this.Primitives = Primitives;
    this.CorePrimitives = CorePrimitives;
  }
  async LoadAsync(resourceCatalog, cancellationToken) {
    const p = this.Primitives, registry = p.NewSchemaRegistry(), components2 = p.NewOrdinalComponents();
    const load = async (relative3, scopes) => {
      const path2 = "schemas/" + relative3;
      const document = await nativeListObject(resourceCatalog).GetAsync(path2, scopes, cancellationToken) ?? (() => {
        throw new NativeChildRuntimeError("InvalidOperationException", `Required Data Report Schema '${path2}' is unavailable.`);
      })();
      const content = NativeJsonDomNode.parse(document.Content, void 0, {}, p.HashContext) ?? (() => {
        throw new NativeChildRuntimeError("InvalidOperationException", `Data Report Schema '${path2}' is empty.`);
      })();
      const uri = p.NewUri(nativeDataReportGraphSchemaBase + relative3);
      if (content instanceof NativeJsonDomObject && content.get("$id") === null)
        content.set("$id", NativeJsonDomNode.convertFromValue(p.AbsoluteUri(uri), nativeJsonDomTypes.string));
      NativeDataReportGraphSchema.RemoveAuthoringAnnotations(content);
      const loaded = p.FromText(content.toJsonString(), { SchemaRegistry: registry });
      p.Register(registry, uri, loaded);
      return loaded;
    };
    for (const [stencil, file] of nativeDataReportGraphComponentFiles)
      p.AddComponent(components2, stencil, await load(`datareport/components/${file}.schema.json`, ["datareport"]));
    await load("data-filter/schema.json", ["data-filter"]);
    return new NativeDataReportGraphSchema(await load("datareport/resource.schema.json", ["datareport"]), components2, this.CorePrimitives);
  }
};

// dist/runtime/native-app-settings-batch-persistence.js
var invalid44 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var receiptType = { kind: "object", name: "AppSettingsBatchPersistence.Receipt", members: [
  { name: "section", type: { kind: "string" } },
  { name: "status", type: { kind: "string" } },
  { name: "scope", type: nativeApplicationScopeJsonType },
  { name: "recordCount", type: { kind: "int32" } }
] };
var NativeAppSettingsBatchPersistence = class {
  Context;
  Bindings;
  constructor(Context, Bindings) {
    this.Context = Context;
    this.Bindings = Bindings;
  }
  get Scope() {
    return getRequiredApplicationScopeFromToolContext(this.Context);
  }
  get Host() {
    return nativeListObject(this.Context.HostServices).AppResources ?? invalid44("Application persistence is unavailable.");
  }
  get P() {
    return this.Bindings.Primitives;
  }
  async PrepareAsync(section, data3, ct) {
    this.Bindings.InputSchema.Validate(this.Context, section, data3);
    if (section === "user-groups" || section === "metadata" || section === "tags")
      await this.ReadAppAsync(ct);
    switch (section) {
      case "app-info":
        return this.Batch(await this.PrepareInfoAsync(data3, ct), this.P.AppType);
      case "layout":
        return await this.PrepareLayoutAsync(data3, ct);
      case "styles":
        return this.Batch(await this.PrepareStylesAsync(data3, ct), this.P.ThemeType);
      case "user-groups": {
        const existing = await this.Host.GetAppGroupsAsync(ct), changes = this.Read(data3, this.P.GroupsChangesType);
        const nextId = this.Context.IdGenerator.NextId.bind(this.Context.IdGenerator);
        const groups = this.Bindings.SharedBatch.Groups(existing, changes, nextId);
        if ([...nativeListEnumerable(groups.Bindings)].some((binding2) => nativeListObject(binding2).Ref !== null)) {
          const shared = await this.Context.SharedResources.ReadAsync(ct);
          for (const binding2 of nativeListEnumerable(groups.Bindings))
            if (nativeListObject(binding2).Ref !== null) {
              const prior = this.P.SingleOrDefault(nativeListEnumerable(shared.Resources), (resource) => nativeListObject(resource).Ref === binding2.Ref);
              if (prior !== null && (prior.Type !== "usergroup" || prior.Id !== binding2.Id || !nativeApplicationScopeEquals(prior.Scope, this.Scope)))
                throw new NativeAppSettingsInputException(binding2.InputPath, "The group ref is already bound to another saved resource; no host save was performed.");
            }
        }
        this.ValidateShared(new NativeAppSharedResourceSnapshot(this.Scope, section, groups.Records));
        return this.Batch(groups.Records, this.P.GroupsType, groups.Bindings);
      }
      case "metadata": {
        const existing = await this.Host.GetAppMetadatasAsync(ct), changes = this.Read(data3, this.P.MetadataChangesType);
        const nextId = this.Context.IdGenerator.NextId.bind(this.Context.IdGenerator), metadata2 = this.Bindings.SharedBatch.Metadata(existing, changes, nextId);
        this.ValidateShared(new NativeAppSharedResourceSnapshot(this.Scope, section, null, metadata2.Records));
        return this.Batch(metadata2.Records, this.P.MetadataType, metadata2.Bindings);
      }
      case "tags": {
        const existing = await this.Host.GetAppTagsAsync(ct), changes = this.Read(data3, this.P.TagsChangesType);
        const nextId = this.Context.IdGenerator.NextId.bind(this.Context.IdGenerator), tags = this.Bindings.SharedBatch.Tags(existing, changes, nextId);
        this.ValidateShared(new NativeAppSharedResourceSnapshot(this.Scope, section, null, null, tags.Records));
        return this.Batch([...nativeListEnumerable(tags.Records)].filter((category2) => nativeListObject(category2).ID > 0n), this.P.TagsType, tags.Bindings);
      }
      default:
        throw new NativeAppSettingsInputException("$.section", "Unsupported application settings classification.");
    }
  }
  async SaveAsync(value, requestOrToken, token) {
    if (typeof value !== "string") {
      const operation4 = value, ct2 = requestOrToken;
      this.RequireScope(operation4);
      operation4.ValidateStored();
      if (operation4.Phase !== NativeAppSettingsSavePhase.Saving)
        invalid44("Only a durably claimed settings batch may call the host.");
      return await this.SaveAsync(nativeListObject(operation4.Identity).Section, operation4.PreparedDefinition, ct2);
    }
    const section = value, request = requestOrToken, ct = token;
    switch (section) {
      case "app-info":
      case "layout": {
        const app = this.Read(request, this.P.AppType);
        this.ValidateScope(app);
        const receipt = await this.Host.SaveAppAsync(app, ct);
        if (nativeListObject(receipt).AppId !== this.Scope.AppId || receipt.ListSetId !== this.Scope.ListSetId || receipt.Name !== app.Title)
          invalid44("The application receipt differs from the submitted application identity.");
        break;
      }
      case "styles": {
        const theme = this.Read(request, this.P.ThemeType), savedTheme = this.Bindings.Styles.Find(await this.Host.SaveAppThemesAsync([theme], ct), this.Scope);
        if (savedTheme === null || !this.Equivalent(this.P.SerializeToElement(savedTheme, this.P.ThemeType, "context"), request))
          invalid44("The host returned a different application theme.");
        break;
      }
      case "user-groups":
        this.CheckReceipt(await this.Host.SaveAppGroupsAsync(this.Read(request, this.P.GroupsType), ct), this.P.GroupsType, request);
        break;
      case "metadata":
        this.CheckReceipt(await this.Host.SaveAppMetadatasAsync(this.Read(request, this.P.MetadataType), ct), this.P.MetadataType, request);
        break;
      case "tags":
        this.CheckReceipt(await this.Host.SaveAppTagsAsync(this.Read(request, this.P.TagsType), ct), this.P.TagsType, request);
        break;
      default:
        invalid44("The settings request has an unsupported section.");
    }
    return this.Receipt(section, request);
  }
  async VerifyAsync(operation4, ct) {
    this.RequireScope(operation4);
    let current;
    switch (nativeListObject(operation4.Identity).Section) {
      case "app-info":
      case "layout":
      case "permissions":
        current = await this.Host.GetAppAsync(ct);
        break;
      case "styles":
        current = this.Bindings.Styles.Find(await this.Host.GetAppThemesAsync(ct), this.Scope);
        break;
      case "user-groups":
        current = await this.Host.GetAppGroupsAsync(ct);
        break;
      case "metadata":
        current = await this.Host.GetAppMetadatasAsync(ct);
        break;
      case "tags":
        current = [...nativeListEnumerable(await this.Host.GetAppTagsAsync(ct))].filter((category2) => nativeListObject(category2).ID > 0n);
        break;
      default:
        invalid44("The fixed request has an unsupported section.");
    }
    return current !== null && this.Equivalent(this.P.SerializeObjectToElement(current, "context"), operation4.PreparedDefinition) ? this.ReceiptOperation(operation4) : null;
  }
  ReceiptOperation(operation4) {
    return this.Receipt(nativeListObject(operation4.Identity).Section, operation4.PreparedDefinition);
  }
  Receipt(section, request) {
    return this.P.SerializeReceipt({ section, status: "saved", scope: this.Scope, recordCount: request.valueKind === "Array" ? request.getArrayLength() : 1 }, receiptType, "context");
  }
  RequireScope(operation4) {
    if (nativeListObject(nativeListObject(operation4).Identity).TenantId !== nativeListObject(this.Context.Task).TenantId || !nativeApplicationScopeEquals(operation4.Identity.Application, this.Scope))
      invalid44("The fixed settings request belongs to another application.");
  }
  CheckReceipt(records, type3, request) {
    if (!this.Equivalent(this.P.SerializeToElement(records, type3, "context"), request))
      invalid44("The host shared-resource receipt differs from the submitted batch.");
  }
  Equivalent(current, prepared2) {
    return this.Bindings.Support.Equivalent(current, prepared2);
  }
  Read(element7, type3) {
    return this.P.Deserialize(element7, type3, "context") ?? invalid44("The typed settings request is empty.");
  }
  Batch(definition, type3, bindings = null) {
    return new NativeAppSettingsPreparedBatch(this.P.SerializeToElement(definition, type3, "context"), this.P.SerializeToElement(bindings ?? [], this.P.BindingsType, "context"));
  }
  ValidateShared(snapshot) {
    this.Bindings.SharedResources.Validate(this.Context, snapshot);
  }
  async ReadAppAsync(ct) {
    const app = await this.Host.GetAppAsync(ct) ?? invalid44("The bound application does not exist; settings cannot create an application.");
    this.ValidateScope(app);
    return app;
  }
  ValidateScope(app) {
    if (this.P.FormatInt64Invariant(nativeListObject(app).ID) !== this.Scope.ListSetId || isBuilderWhitespace(app.Title ?? ""))
      invalid44("The application definition differs from its trusted host scope.");
  }
  ValidateOutput(section, definition) {
    const compiled = compileNativeJsonSchemaRaw(this.Bindings.InputSchema.Required(this.Context, section));
    const result = compiled.evaluateHierarchyText(this.P.SerializeObjectToElement(definition, "context").getRawText());
    if (!result.valid)
      throw new NativeAppSettingsInputException("$.data", "The complete " + section + " definition does not match its schema.");
  }
  async PrepareInfoAsync(data3, ct) {
    const changes = this.Read(data3, this.P.InfoChangesType), app = await this.ReadAppAsync(ct);
    let layoutView = app.LayoutView;
    const icon = changes.IconUrl;
    if (icon !== null && this.P.TrimStart(icon).startsWith("{")) {
      const value = this.P.DeserializeElementDefault(icon);
      if (value.valueKind !== "Object" || [...value.enumerateObject()].length !== 3 || ["b", "i", "c"].some((key2) => {
        const field = value.tryGetProperty(key2);
        return field === void 0 || field.valueKind !== "String" || isBuilderWhitespace(nativeListObject(field.getString()));
      }))
        throw new NativeAppSettingsInputException("$.data.IconUrl", "Icon configuration requires nonempty b, i and c strings.");
      const background = nativeListObject(value.getProperty("b").getString());
      if (!this.P.EqualsOrdinalIgnoreCase(background, this.Bindings.Support.ReadIconBackground(app.IconUrl))) {
        const layout = layoutView?.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(layoutView.getRawText(), void 0, {}, this.P.HashContext)).asObject() : new NativeJsonDomObject([], void 0, this.P.HashContext);
        NativeAppConfigurationSupport.Merge(layout, new NativeJsonDomObject([["attrs", new NativeJsonDomObject([
          ["appearance", new NativeJsonDomObject([["bgc", NativeJsonDomNode.convertFromValue(background, nativeJsonDomTypes.string)]], void 0, this.P.HashContext)],
          ["navigator-menu", new NativeJsonDomObject([["bgc", NativeJsonDomNode.convertFromValue(background, nativeJsonDomTypes.string)]], void 0, this.P.HashContext)]
        ], void 0, this.P.HashContext)]], void 0, this.P.HashContext));
        const settings = layout.get("settings");
        if (settings instanceof NativeJsonDomObject)
          settings.set("background", NativeJsonDomNode.convertFromValue(background, nativeJsonDomTypes.string));
        layoutView = this.P.SerializeNodeDefault(layout);
      }
    }
    return { ...app, Title: changes.Title === null ? app.Title : trimBuilderWhitespace(changes.Title), Description: changes.Description === null ? app.Description : isBuilderWhitespace(changes.Description) ? null : trimBuilderWhitespace(changes.Description), IconUrl: changes.IconUrl ?? app.IconUrl, LayoutView: layoutView };
  }
  async PrepareStylesAsync(data3, ct) {
    this.Read(data3, this.P.StylesChangesType);
    const app = await this.ReadAppAsync(ct);
    const current = this.Bindings.Styles.Find(await this.Host.GetAppThemesAsync(ct), this.Scope) ?? this.Bindings.Styles.Find(app.Themes, this.Scope);
    const theme = current ?? { ID: this.Scope.AppCategory, Type: 0, Name: "application style", Description: null, Config: null, Ext: null };
    const patch = nativeListObject(NativeJsonDomNode.parse(data3.getRawText(), void 0, {}, this.P.HashContext)).asObject(), control = patch.get("controlDefaultId")?.getValue(nativeJsonDomTypes.string);
    patch.remove("controlDefaultId");
    let config;
    if (theme.Config?.valueKind === "Object") {
      config = nativeListObject(NativeJsonDomNode.parse(theme.Config.getRawText(), void 0, {}, this.P.HashContext)).asObject();
      NativeAppConfigurationSupport.Merge(config, patch);
    } else {
      if (current !== null || !compileNativeJsonSchemaRaw(this.Bindings.InputSchema.Required(this.Context, "styles")).evaluateHierarchyText(this.P.SerializeNodeDefault(patch).getRawText()).valid)
        throw new NativeAppSettingsInputException("$.data", "The current application style could not be read. A partial update would reset existing settings.");
      config = patch;
    }
    let extension = theme.Ext;
    if (control != null && control !== this.Bindings.Styles.Project(theme)?.ControlDefaultId) {
      const schema = nativeListObject(NativeJsonDomNode.parse(this.Bindings.InputSchema.Required(this.Context, "styles"), void 0, {}, this.P.HashContext));
      const allowed2 = schema.get("$defs")?.get("systemControlStyleId")?.get("enum");
      if (!(allowed2 instanceof NativeJsonDomArray) || ![...allowed2].some((item) => item?.getValue(nativeJsonDomTypes.string) === control))
        throw new NativeAppSettingsInputException("$.data.controlDefaultId", "Choose a supported system control style.");
      const ext2 = extension === null || extension.valueKind === "Null" ? new NativeJsonDomObject([], void 0, this.P.HashContext) : NativeJsonDomNode.parse(extension.getRawText(), void 0, {}, this.P.HashContext);
      const extObject = ext2 instanceof NativeJsonDomObject ? ext2 : invalid44("The application theme extension is not an object.");
      extObject.set("controlDefaultId", NativeJsonDomNode.convertFromValue(control, nativeJsonDomTypes.string));
      extension = this.P.SerializeNodeDefault(extObject);
    }
    const output = { ...nativeListObject(this.P.Deserialize(this.P.SerializeNodeDefault(config), this.P.StylesType, "context")), ControlDefaultId: control ?? this.Bindings.Styles.Project(theme)?.ControlDefaultId ?? null };
    this.ValidateOutput("styles", output);
    return { ...theme, Config: this.P.SerializeNodeDefault(config), Ext: extension };
  }
  async PrepareLayoutAsync(data3, ct) {
    const changes = this.Read(data3, this.P.LayoutChangesType), app = await this.ReadAppAsync(ct);
    const layout = app.LayoutView?.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(app.LayoutView.getRawText(), void 0, {}, this.P.HashContext)).asObject() : new NativeJsonDomObject([], void 0, this.P.HashContext);
    const bindings = [], suppliedAttrs = data3.tryGetProperty("attrs");
    if (suppliedAttrs !== void 0) {
      const baseline = layout.get("attrs") instanceof NativeJsonDomObject ? layout.get("attrs") : new NativeJsonDomObject([], void 0, this.P.HashContext);
      const attrs = nativeListObject(NativeJsonDomNode.parse(suppliedAttrs.getRawText(), void 0, {}, this.P.HashContext)).asObject();
      const border = attrs.get("navigator-menu")?.get("border");
      if (border instanceof NativeJsonDomObject) {
        const borderType = border.get("type");
        if (borderType instanceof NativeJsonDomValue) {
          const borderName = borderType.tryGetValue(nativeJsonDomTypes.string);
          if (borderName.success) {
            const nativeType = NativeAppSettingsInputSchema.NavigationBorderTypes.get(borderName.value);
            if (nativeType !== void 0)
              border.set("type", NativeJsonDomNode.convertFromValue(nativeType, nativeJsonDomTypes.string));
          }
        }
      }
      const seen = /* @__PURE__ */ new Set();
      for (const collection of ["CustomColors", "CustomFonts"]) {
        const supplied = attrs.get(collection);
        if (!(supplied instanceof NativeJsonDomArray))
          continue;
        const old = baseline.get(collection) instanceof NativeJsonDomArray ? baseline.get(collection) : new NativeJsonDomArray(), merged = old.deepClone().asArray();
        for (let index = 0; index < supplied.count; index++) {
          const item = nativeListObject(supplied.getAt(index)).asObject(), id3 = item.get("id")?.getValue(nativeJsonDomTypes.string);
          const path2 = `$.data.attrs.${collection}[${this.P.FormatCurrentCultureInt32(index)}]`;
          if (id3 != null) {
            if (seen.has(id3))
              throw new NativeAppSettingsInputException(path2 + ".id", "A color/font ID appears more than once in this batch.");
            seen.add(id3);
          }
          const previous = this.P.SingleOrDefault((function* () {
            for (const record5 of old)
              if (record5 instanceof NativeJsonDomObject)
                yield record5;
          })(), (record5) => record5.get("id")?.getValue(nativeJsonDomTypes.string) === (id3 ?? void 0));
          if (id3 != null && previous === null)
            throw new NativeAppSettingsInputException(path2 + ".id", "An existing color/font ID is unavailable.");
          const record4 = previous?.deepClone().asObject() ?? new NativeJsonDomObject([["id", NativeJsonDomNode.convertFromValue(this.P.NewGuidToString(), nativeJsonDomTypes.string)]], void 0, this.P.HashContext);
          NativeAppConfigurationSupport.Merge(record4, item);
          if (previous === null)
            merged.add(record4);
          else
            merged.setAt([...old].findIndex((value) => value === previous), record4);
          bindings.push(new NativeAppSettingsRecordBinding(path2, nativeListObject(record4.get("id")).getValue(nativeJsonDomTypes.string), previous === null));
        }
        attrs.set(collection, merged);
      }
      const canonical = this.P.Deserialize(this.P.SerializeNodeDefault(attrs), this.P.AppearanceType, "context");
      const assembled = this.Bindings.Appearance.Assemble(this.P.SerializeToElement(canonical, this.P.AppearanceType, "context"), data3.getProperty("defaultLabels"), this.P.DeserializeNode(baseline, this.P.AppearanceType, "context"), this.Bindings.InputSchema.Required(this.Context, "appearance"));
      const patch = nativeListObject(NativeJsonDomNode.parse(assembled.getRawText(), void 0, {}, this.P.HashContext)).asObject();
      for (const collection of ["CustomColors", "CustomFonts"]) {
        const normalized = patch.get(collection), original = baseline.get(collection);
        if (normalized instanceof NativeJsonDomArray && original instanceof NativeJsonDomArray)
          patch.set(collection, this.Bindings.Support.PreserveRecordExtensions(original, normalized, "id"));
      }
      NativeAppConfigurationSupport.Merge(baseline, patch);
      layout.set("attrs", baseline.deepClone());
    }
    const changesMenus = changes.Sort !== null || changes.SortVer !== null || changes.Closeautoadd !== null || changes.RemoveEmptyMenuGroupIds !== null;
    if (changesMenus) {
      const before = nativeListObject(this.P.DeserializeNode(layout, this.P.LayoutType, "context"));
      const previous = new NativeAppMenusDefinition({ Sort: before.Sort ?? [], SortVer: before.SortVer ?? 1, Closeautoadd: before.Closeautoadd ?? false });
      const resources = this.P.NewMenuResourceDictionary();
      const include = (menus2) => {
        for (const value of nativeListEnumerable(menus2)) {
          const menu = nativeListObject(value);
          if (menu.Type.valueKind === "Number" && menu.ListID !== null && !isBuilderWhitespace(menu.Title ?? ""))
            this.P.SetMenuResource(resources, menu.ListID, new NativeAppMenuResource({ ListID: menu.ListID, Type: this.P.GetElementInt32(menu.Type), Title: menu.Title }));
          if (menu.List !== null)
            include(menu.List);
        }
      };
      include(previous.Sort);
      const savedResourceIds = new Set(resources.keys()), references = [];
      const requested = (menus2) => {
        for (const value of nativeListEnumerable(menus2)) {
          const menu = nativeListObject(value);
          if (menu.Type.valueKind === "Number" && menu.ListID !== null) {
            const saved = resources.get(menu.ListID);
            if (saved === void 0 || saved.Type !== this.P.GetElementInt32(menu.Type) || isBuilderWhitespace(saved.Title ?? ""))
              references.push(new NativeAppMenuResource({ ListID: menu.ListID, Type: this.P.GetElementInt32(menu.Type) }));
          }
          if (menu.List !== null)
            requested(menu.List);
        }
      };
      requested(changes.Sort ?? []);
      if (references.length > 0) {
        const requestedResources = [...this.P.DistinctMenuReferences(references)], actual = await this.Host.ResolveAppMenuResourcesAsync(requestedResources, ct);
        for (const reference2 of requestedResources) {
          const resource = this.P.SingleOrDefault(nativeListEnumerable(actual), (item) => nativeListObject(item).ListID === reference2.ListID && item.Type === reference2.Type);
          if (resource === null || isBuilderWhitespace(resource.Title ?? ""))
            throw new NativeAppSettingsInputException("$.data.sort", "The requested menu resource is unavailable in this application.");
          this.P.SetMenuResource(resources, resource.ListID, resource);
        }
      }
      const patch = new NativeJsonDomObject([], void 0, this.P.HashContext);
      for (const key2 of ["sort", "sortVer", "closeautoadd"]) {
        const value = data3.tryGetProperty(key2);
        if (value !== void 0)
          patch.set(key2, NativeJsonDomNode.parse(value.getRawText(), void 0, {}, this.P.HashContext));
      }
      const defaultDisplayNames = (entries) => {
        for (const entry of entries)
          if (entry instanceof NativeJsonDomObject) {
            const type3 = entry.get("Type");
            if (type3 instanceof NativeJsonDomValue && type3.tryGetValue(nativeJsonDomTypes.int32).success) {
              const id3 = entry.get("ListID")?.getValue(nativeJsonDomTypes.string);
              if (id3 != null && entry.get("DisplayName") === null && !this.Bindings.Support.HasExistingDisplayName(previous.Sort, id3))
                entry.set("DisplayName", NativeJsonDomNode.convertFromValue(this.P.GetMenuResource(resources, id3).Title, nativeJsonDomTypes.string));
            }
            const children = entry.get("list");
            if (children instanceof NativeJsonDomArray)
              defaultDisplayNames(children);
          }
      };
      const bindMenuIds = (entries, existingEntries, path2) => {
        for (let index = 0; index < entries.count; index++) {
          const entry = nativeListObject(entries.getAt(index)).asObject(), inputPath = `${path2}[${this.P.FormatCurrentCultureInt32(index)}]`;
          let id3 = entry.get("ID")?.getValue(nativeJsonDomTypes.string);
          const listId = entry.get("ListID")?.getValue(nativeJsonDomTypes.string);
          const prior = this.P.SingleOrDefault(nativeListEnumerable(existingEntries), (item) => id3 != null ? nativeListObject(item).ID === id3 : listId != null && nativeListObject(item).ListID === listId);
          if (id3 != null && prior === null)
            throw new NativeAppSettingsInputException(inputPath + ".ID", "An existing menu ID is unavailable at this location.");
          const type3 = entry.get("Type");
          if (type3?.getValueKind() === "String") {
            const name = type3.getValue(nativeJsonDomTypes.string);
            if (name === "link" || name === "classes") {
              id3 ??= this.P.NewGuidToString();
              entry.set("ID", NativeJsonDomNode.convertFromValue(id3, nativeJsonDomTypes.string));
            }
          }
          bindings.push(new NativeAppSettingsRecordBinding(inputPath, listId ?? id3 ?? null, prior === null && (listId == null || !savedResourceIds.has(listId))));
          const children = entry.get("list");
          if (children instanceof NativeJsonDomArray)
            bindMenuIds(children, prior?.List ?? [], inputPath + ".list");
        }
      };
      if (patch.count === 0)
        patch.set("sort", new NativeJsonDomArray());
      const requestedMenus = patch.get("sort");
      if (requestedMenus instanceof NativeJsonDomArray) {
        bindMenuIds(requestedMenus, previous.Sort, "$.data.sort");
        defaultDisplayNames(requestedMenus);
      }
      const output = this.Bindings.Menus.Assemble(this.P.SerializeNodeDefault(patch), previous, [...resources.values()], this.Scope, this.Bindings.InputSchema.Required(this.Context, "menus"), changes.ReorderMenus !== true);
      const menus = nativeListObject(this.P.SerializeToNode(output, this.Bindings.Menus.Primitives.MenusType, "context")).asObject(), old = layout.get("sort");
      if (old instanceof NativeJsonDomArray)
        menus.set("sort", this.Bindings.Support.PreserveRecordExtensions(old, nativeListObject(menus.get("sort")).asArray(), "ListID", "ID", [...this.Bindings.Menus.Flatten(old)]));
      NativeAppConfigurationSupport.Merge(layout, menus);
    }
    if (changes.RemoveEmptyMenuGroupIds !== null) {
      const rows3 = layout.get("sort") instanceof NativeJsonDomArray ? layout.get("sort") : new NativeJsonDomArray(), entries = [...this.Bindings.Menus.Flatten(rows3)];
      for (const id3 of changes.RemoveEmptyMenuGroupIds) {
        const group = this.P.SingleOrDefault(entries, (entry) => entry.get("ID")?.getValue(nativeJsonDomTypes.string) === id3 && entry.get("Type")?.getValueKind() === "String" && entry.get("Type").getValue(nativeJsonDomTypes.string) === "classes");
        const children = group?.get("list");
        if (!(children instanceof NativeJsonDomArray) || children.count !== 0 || !(group.parent instanceof NativeJsonDomArray))
          throw new NativeAppSettingsInputException("$.data.removeEmptyMenuGroupIds", "Only an existing empty navigation menu group can be removed.");
        group.parent.remove(group);
      }
    }
    if (changes.CustomCss !== null)
      layout.set("customcss", NativeJsonDomNode.convertFromValue(changes.CustomCss, nativeJsonDomTypes.string));
    this.ValidateOutput("layout", this.P.SerializeNodeDefault(layout));
    const attrsOutput = layout.get("attrs");
    if (changes.Attrs !== null && attrsOutput instanceof NativeJsonDomObject)
      this.ValidateOutput("appearance", this.P.DeserializeNode(attrsOutput, this.P.AppearanceType, "context"));
    if (changesMenus && layout.get("sort") !== null) {
      const output = nativeListObject(this.P.DeserializeNode(layout, this.P.LayoutType, "context"));
      this.ValidateOutput("menus", new NativeAppMenusDefinition({ Sort: output.Sort ?? [], SortVer: output.SortVer ?? 1, Closeautoadd: output.Closeautoadd ?? false }));
    }
    return this.Batch({ ...app, LayoutView: this.P.SerializeNodeDefault(layout) }, this.P.AppType, bindings);
  }
};

// dist/runtime/native-data-report-model-conversation.js
var NativeDataReportModelConversation = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Project(state2, messages) {
    nativeChildNotNull(state2, "state");
    nativeChildNotNull(messages, "messages");
    const draft = state2.Draft;
    if (draft === null)
      return messages;
    const p = this.Primitives, names = p.NewCallNames();
    for (let index = 0; index < messages.length; index++)
      for (const content of nativeListEnumerable(p.Contents(nativeListObject(messages[index])))) {
        const call = p.AsFunctionCall(content);
        if (call !== null)
          p.SetCallName(names, p.CallId(call), p.CallName(call));
      }
    const prepared2 = /* @__PURE__ */ new Set();
    let lastResult = -1;
    for (let index = 0; index < messages.length; index++)
      for (const content of nativeListEnumerable(p.Contents(nativeListObject(messages[index])))) {
        const result = p.AsFunctionResult(content);
        if (result === null)
          continue;
        const name = p.TryGetCallName(names, p.ResultCallId(result));
        if (!name.Found || name.Value !== "datareport_prepare_graph" && name.Value !== "datareport_prepare_update" || !this.IsSuccessfulPrepareResult(p.ResultValue(result), draft.DraftId))
          continue;
        prepared2.add(p.ResultCallId(result));
        lastResult = index;
      }
    if (lastResult < 0)
      return messages;
    return messages.map((message2, index) => this.ProjectMessage(message2, index, lastResult, draft, names, prepared2));
  }
  ProjectMessage(message2, index, lastResult, draft, names, prepared2) {
    const p = this.Primitives;
    let changed = false;
    const contents = Array.from(nativeListEnumerable(p.Contents(nativeListObject(message2))), (content) => {
      if (p.IsAssistant(message2)) {
        const call = p.AsFunctionCall(content);
        if (call !== null && p.CallName(call) === "datareport_prepare_graph" && prepared2.has(p.CallId(call))) {
          const initial = p.CallArguments(call);
          if (initial !== null && nativeListObject(p.CallArguments(call)).has("resource")) {
            const argumentsValue = p.CloneArguments(nativeListObject(p.CallArguments(call)));
            argumentsValue.set("resource", {
              consumed: true,
              draftId: draft.DraftId,
              instruction: "The successful Resource payload is frozen in trusted Data Report draft State."
            });
            changed = true;
            const projected2 = p.NewFunctionCall(p.CallId(call), p.CallName(call), argumentsValue);
            p.SetCallException(projected2, p.CallException(call));
            return projected2;
          }
        }
      }
      if (p.IsTool(message2) && index < lastResult) {
        const result = p.AsFunctionResult(content);
        if (result !== null) {
          const name = p.TryGetCallName(names, p.ResultCallId(result));
          if (name.Found) {
            const receipt = this.TryCreateConsumedToolReceipt(name.Value, p.ResultValue(result));
            if (receipt !== null) {
              changed = true;
              return p.NewFunctionResult(p.ResultCallId(result), receipt);
            }
          }
        }
      }
      return content;
    });
    if (!changed)
      return message2;
    const projected = p.CloneMessage(message2);
    p.SetContents(projected, contents);
    return projected;
  }
  IsSuccessfulPrepareResult(result, draftId) {
    try {
      const value = this.Primitives.SerializeContextToNode(result);
      if (!(value instanceof NativeJsonDomObject))
        return false;
      const prepared2 = value.get("prepared");
      if (!(prepared2 instanceof NativeJsonDomValue))
        return false;
      const flag = prepared2.tryGetValue(nativeJsonDomTypes.boolean);
      if (!flag.success || !flag.value)
        return false;
      const id3 = value.get("draftId");
      if (!(id3 instanceof NativeJsonDomValue))
        return false;
      const actual = id3.tryGetValue(nativeJsonDomTypes.string);
      return actual.success && actual.value === draftId;
    } catch (error2) {
      if (!this.Primitives.IsJsonOrNotSupportedException(error2))
        throw error2;
      return false;
    }
  }
  TryCreateConsumedToolReceipt(name, result) {
    if (name === "get_builder_resource")
      return this.TryCreateConsumedSchemaReceipt(result);
    if (name === "datareport_get_samples")
      return this.TryCreateConsumedSamplesReceipt(result);
    return null;
  }
  TryCreateConsumedSchemaReceipt(result) {
    try {
      const value = this.Primitives.SerializeContextToNode(result);
      if (!(value instanceof NativeJsonDomObject) || !this.TryGetBoolean(value, "found") || !this.Primitives.EqualsOrdinalIgnoreCase(this.GetString(value, "kind"), "Schema") || !this.TryGetProperty(value, "Content").Found)
        return null;
      const compact = this.Primitives.NewReceipt([
        ["found", true],
        ["kind", "Schema"],
        ["consumed", true],
        ["instruction", "Schema content was consumed by successful prepare_graph. Load it again only for a new graph revision."]
      ]);
      this.AddIfPresent(compact, "relativePath", this.GetString(value, "RelativePath") ?? this.GetString(value, "path"));
      this.AddIfPresent(compact, "mediaType", this.GetString(value, "MediaType"));
      this.AddIfPresent(compact, "contentHash", this.GetString(value, "ContentHash"));
      return compact;
    } catch (error2) {
      if (!this.Primitives.IsJsonOrNotSupportedException(error2))
        throw error2;
      return null;
    }
  }
  TryCreateConsumedSamplesReceipt(result) {
    try {
      const value = this.Primitives.SerializeContextToNode(result);
      if (!(value instanceof NativeJsonDomObject) || this.Blank(this.GetString(value, "component")))
        return null;
      const found = this.TryGetProperty(value, "samples");
      if (!found.Found || !(found.Value instanceof NativeJsonDomArray))
        return null;
      const samples2 = found.Value, loaded = anyNativeListSequence(samples2, (item) => item instanceof NativeJsonDomObject && this.TryGetProperty(item, "sample").Found);
      const compact = this.Primitives.NewReceipt([
        ["component", this.GetString(value, "component")],
        ["consumed", true],
        ["mode", loaded ? "samples" : "index"],
        ["instruction", "Sample discovery was consumed by successful prepare_graph. Load it again only for a new graph revision."]
      ]);
      if (loaded)
        compact.set("sampleIds", Array.from((function* (self) {
          for (const sample of samples2)
            if (sample instanceof NativeJsonDomObject) {
              const id3 = self.GetString(sample, "id");
              if (!self.Blank(id3))
                yield id3;
            }
        })(this)));
      else
        compact.set("sampleCount", samples2.count);
      return compact;
    } catch (error2) {
      if (!this.Primitives.IsJsonOrNotSupportedException(error2))
        throw error2;
      return null;
    }
  }
  TryGetBoolean(value, name) {
    const found = this.TryGetProperty(value, name);
    if (!found.Found || !(found.Value instanceof NativeJsonDomValue))
      return false;
    const result = found.Value.tryGetValue(nativeJsonDomTypes.boolean);
    return result.success && result.value === true;
  }
  GetString(value, name) {
    const found = this.TryGetProperty(value, name);
    if (!found.Found || !(found.Value instanceof NativeJsonDomValue))
      return null;
    const result = found.Value.tryGetValue(nativeJsonDomTypes.string);
    return result.success ? result.value : null;
  }
  TryGetProperty(value, name) {
    for (const [key2, node] of value)
      if (this.Primitives.EqualsOrdinalIgnoreCase(key2, name))
        return { Found: true, Value: node };
    return { Found: false, Value: null };
  }
  AddIfPresent(target2, name, value) {
    if (!this.Blank(value))
      target2.set(name, value);
  }
  Blank(value) {
    return value === null || isBuilderWhitespace(value);
  }
};

// dist/runtime/native-data-report-agent-context.js
var invalid45 = (message2) => {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
};
function bindNativeDataReportStateInterface(state2, operations2, baselineReader) {
  operations2.BindStateInterface(state2, {
    GetDefinition() {
      const value = operations2.GetStateData(state2);
      return value.DesignerResult ?? (value.Definition === null ? null : operations2.SerializeDefinitionToElement(value.Definition));
    },
    WithDefinition(definition) {
      const baseline = definition.valueKind === "Object" ? definition.tryGetProperty("designerDataReportBaseline") : void 0;
      let updated;
      if (baseline !== void 0) {
        if (baselineReader.IsResource(baseline))
          updated = operations2.WithRecord(state2, () => ({
            Definition: null,
            DesignerBaseline: baseline.clone(),
            DesignerResult: null,
            DesignerPreparedResource: null,
            DesignerOutputFields: null,
            IsEditingExisting: true,
            ViewDraft: null
          }));
        else {
          const reportId = baseline.getProperty("datareport").getProperty("ID").getString() ?? invalid45("Designer report ID is required.");
          updated = operations2.WithRecord(state2, () => ({
            Definition: baselineReader.Read(baseline, reportId),
            DesignerBaseline: baseline.clone(),
            DesignerResult: null,
            DesignerPreparedResource: null,
            DesignerOutputFields: null,
            IsEditingExisting: true,
            ViewDraft: null
          }));
        }
      } else
        updated = operations2.WithRecord(state2, () => ({
          Definition: operations2.DeserializeDefinition(definition) ?? invalid45("Data Report definition must be a valid composite definition."),
          DesignerBaseline: null,
          DesignerResult: null,
          DesignerPreparedResource: null,
          DesignerOutputFields: null,
          IsEditingExisting: true,
          ViewDraft: null
        }));
      return bindNativeDataReportStateInterface(updated, operations2, baselineReader);
    }
  });
  return state2;
}
function getNativeDataReportBaselineResource(state2, baselineReader) {
  const resource = state2.Definition === null ? null : nativeListObject(state2.Definition.DataReport).Resource;
  return resource ?? (state2.DesignerBaseline !== null && baselineReader.IsResource(state2.DesignerBaseline) ? state2.DesignerBaseline.getRawText() : null);
}
var NativeDataReportAgentContextRuntime = class _NativeDataReportAgentContextRuntime extends NativeAgentContextRuntime {
  Bindings;
  AgentType = "DataReportAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, Bindings.RequirementsType, Bindings.State.Type, Bindings.HashContext);
    this.Bindings = Bindings;
    bindNativeDataReportStateInterface(state2, Bindings.State, Bindings.DesignerBaseline);
  }
  get DataReportState() {
    return this.Bindings.State.GetStateData(this.State);
  }
  ProjectModelMessages(messages) {
    return this.Bindings.Conversation.Project(this.DataReportState, messages);
  }
  GetDataListDefinition() {
    const state2 = this.DataReportState, definition = state2.Definition ?? invalid45("Build the Data Report backing fields before delegating views.");
    const result = createNativeDataListDefinition(null);
    result.ListInfo = definition.ListInfo;
    result.Fields = definition.Fields;
    result.Layouts = completeNativeReportViewsForLayoutEditing(state2.ViewDraft !== null && !state2.ViewDraft.Completed ? state2.ViewDraft.ResolveViews(this.Bindings.ViewDraftPrimitives) : definition.Views, definition.Fields, this.Bindings.NodeSerialization, this.Bindings.HashContext);
    return result;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("DataReportAgent", (execution, requirements2, state2) => new _NativeDataReportAgentContextRuntime(execution, requirements2, state2, bindings), bindings.State.Constructor, {
      requirementsType: bindings.RequirementsType,
      stateType: bindings.State.Type,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (value) => value instanceof _NativeDataReportAgentContextRuntime,
      rootRequirementsFactory: (task) => bindings.InitializeRequirements(new NativeDataReportAgentRequirements(readNativeDataReportRequirementString(task.TaskInput, "reportId", "dataReportId", "targetKey"), readNativeDataReportRequirementString(task.TaskInput, "operation", "action")), () => ({ UseDraftWorkflow: true })),
      childRequirementsFactory: (creation2) => createNativeDataReportChildRequirements(creation2, bindings),
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
};
function createNativeDataReportChildRequirements(creation2, bindings) {
  const requirements2 = new NativeDataReportAgentRequirements(normalizeNativeDataReportRequirement(creation2.TargetObjectKey) ?? readNativeDataReportRequirementString(creation2.Task.TaskInput, "reportId", "dataReportId"), readNativeDataReportRequirementString(creation2.Task.TaskInput, "operation", "action"));
  return bindings.InitializeRequirements(requirements2, () => {
    const UseDraftWorkflow = true, IsDesignerDraft = bindings.IsDesignerContext(creation2.ParentContext), SourceLists = bindings.ExternalFrames.Read(creation2.AdditionalContextFrames, "DataReportAgent")?.Resources ?? [], scoped = bindings.GetScopedRequirements(creation2.ParentContext.RequirementsObject);
    return { UseDraftWorkflow, IsDesignerDraft, SourceLists, ContextScope: appendNativeContextFrames(scoped === null ? emptyNativeContextScope : scoped.ContextScope, creation2.AdditionalContextFrames) };
  });
}

// dist/runtime/native-data-report-artifact-applicators.js
var NativeDataReportChildArtifactApplicator = class {
  ArtifactType;
  DraftSupport;
  ParentAgentType = "DataReportAgent";
  constructor(ArtifactType, DraftSupport) {
    this.ArtifactType = ArtifactType;
    this.DraftSupport = DraftSupport;
  }
  ApplyAsync(parentContext, artifact, expectedTargetKey, cancellationToken) {
    return this.DraftSupport.ApplyAsync(parentContext, artifact, expectedTargetKey, cancellationToken);
  }
};
var NativeDataReportLayoutArtifactApplicator = class _NativeDataReportLayoutArtifactApplicator extends NativeChildArtifactApplicatorBase {
  Bindings;
  constructor(Bindings) {
    super("DataReportAgent", "list-layout-definition", Bindings.LayoutType);
    this.Bindings = Bindings;
  }
  async ApplyAsync(parentContext, artifact, expectedTargetKey, cancellationToken) {
    const layout = this.Parse(artifact), layoutId = _NativeDataReportLayoutArtifactApplicator.ValidateTargetKey(artifact, expectedTargetKey, layout.LayoutId, "LayoutID");
    let stateChanged = false;
    await parentContext.UpdateStateAsync(this.Bindings.ContextType, (current) => {
      const operations2 = current.Bindings.State, state2 = operations2.GetStateData(current.State), draft = state2.ViewDraft ?? nativeExecutionStateError("Data Report views must be registered before applying a child layout.");
      const operation4 = this.Bindings.SingleOrDefault(draft.Operations, (item) => nativeListObject(item).ChildRunId === artifact.RunId) ?? nativeExecutionStateError("This child run is not a registered Data Report view operation.");
      if (operation4.AppliedContentHash !== null) {
        if (operation4.AppliedContentHash !== artifact.ContentHash)
          nativeExecutionStateError("The view child was already applied with a different content hash.");
        return current.State;
      }
      const request = operation4.Request;
      if (nativeListObject(request).LayoutId !== null && request.LayoutId !== layoutId || request.LayoutId === null && anyNativeListSequence(draft.RetainedViews, (view) => nativeListObject(view).LayoutId === layoutId) || anyNativeListSequence(draft.Operations, (item) => nativeListObject(item).ChildRunId !== artifact.RunId && (item.Result?.LayoutId ?? null) === layoutId) || request.Title !== layout.Title || request.Type !== layout.Type || request.IsDefault !== layout.IsDefault)
        nativeExecutionStateError("The returned view does not match its registered identity, title, Type or default status.");
      validateCompleteNativeFormReportViewFields(layout, nativeListObject(state2.Definition).Fields);
      const approved = state2.ApprovedViews === null ? null : this.Bindings.SingleOrDefault(state2.ApprovedViews, (view) => nativeListObject(view).Title === layout.Title);
      if (approved !== null)
        validateCompleteNativeReportViewResult(approved, layout, nativeListObject(state2.Definition).Fields, this.Bindings.ViewResultOperations, state2.ApprovedViewApplicationCategory);
      validateNativeDataListLayout(layout, 64);
      const updated = this.Bindings.Records.WithRecord(draft, () => ({ Operations: Array.from(nativeListEnumerable(draft.Operations), (item) => nativeListObject(item).ChildRunId === artifact.RunId ? this.Bindings.Records.WithRecord(nativeListObject(item), () => ({ Result: layout, AppliedContentHash: artifact.ContentHash })) : item) }));
      validateAllNativeDataListLayouts(updated.ResolveViews(this.Bindings.Records), 64, false);
      stateChanged = true;
      return bindNativeDataReportStateInterface(operations2.WithRecord(current.State, () => ({ ViewDraft: updated })), operations2, current.Bindings.DesignerBaseline);
    }, cancellationToken);
    return [layoutId, stateChanged];
  }
};

// dist/runtime/native-data-list-plan-completion.js
var invalid46 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var blank5 = (value) => value === null || isBuilderWhitespace(value);
var trim2 = (value) => trimBuilderWhitespace(nativeListObject(value));
var NativeDataListPlanCompletion = class _NativeDataListPlanCompletion {
  Bindings;
  static MaxChildRepairs = 2;
  static RepairLimitMessage = "List Workflow planning failed after two repairs. The design has been stopped.";
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && (error2.exceptionType === family || family === "ArgumentException" && (error2.exceptionType === "ArgumentNullException" || error2.exceptionType === "ArgumentOutOfRangeException")) || this.Bindings.Primitives.ExceptionIs(error2, family);
  }
  Reject(code, error2) {
    return NativeToolExecutionResult.Reject(code, this.Bindings.Primitives.ExceptionMessage(error2));
  }
  async CompleteAsync(context, tree, node, requirements2, draft, ct) {
    const { Validator: validator, Baselines: baselines, Primitives: p } = this.Bindings;
    if (nativeListObject(nativeListObject(context).Task).AgentType !== NativeDesignPlanAgentTypes.DataList && context.Task.AgentType !== NativeDesignPlanAgentTypes.DocumentLibrary || nativeListObject(node).Kind !== "datalist-plan" || node.ParentNodeId !== null && !NativeAppPlanCompletion.IsAppChild(tree, node))
      return NativeToolExecutionResult.Reject("invalid_datalist_plan_node", "The planner must complete its assigned unfinished node.");
    requirements2 = NativeAppPlanCompletion.ResolveRequirements(tree, node, requirements2);
    const repairing = anyNativeListSequence(nativeListObject(tree).Nodes, (value) => nativeListObject(value).ParentNodeId === node.NodeId && value.Status === NativeDesignPlanNodeStatus.Failed);
    if (node.Status === NativeDesignPlanNodeStatus.Finalized && !repairing)
      return await this.DispatchAsync(context, tree, node, ct);
    if (repairing && p.GetRepairCount(nativeListObject(nativeListObject(tree.Revision).Generation).RepairCounts, node.NodeId) >= _NativeDataListPlanCompletion.MaxChildRepairs)
      return await this.StopAsync(context, tree, node.NodeId, null, ct);
    if (blank5(nativeListObject(draft).Title) || nativeListObject(draft.Title).length > 200 || blank5(draft.Summary) || nativeListObject(draft.Summary).length > 1e3 || blank5(draft.Markdown) || nativeListObject(draft.Markdown).length > 64e3 || draft.ResourceRefs === null)
      return NativeToolExecutionResult.Reject("invalid_plan_content", "Provide title, summary, complete Markdown and resource references.");
    const sourceIds = new Set(mapNativeListSequence(nativeListObject(tree.Revision).Sources, (value) => nativeListObject(value).Id));
    if (nativeListObject(requirements2).length === 0 || p.DistinctStringCount(mapNativeListSequence(requirements2, (value) => nativeListObject(value).Id), "Ordinal") !== requirements2.length || anyNativeListSequence(requirements2, (value) => !NativeDesignPlanValidator.HasValidRequirementSources(nativeListObject(value), sourceIds)))
      return NativeToolExecutionResult.Reject("invalid_requirement_source", "Use unique requirements and valid fixed source IDs. Only assumptions may have empty sourceRefs.");
    const permissions = draft.DataListPermissions;
    if (permissions !== null) {
      try {
        (permissions instanceof NativeDataListPermissionChanges ? permissions : NativeDataListPermissionChanges.FromData(permissions, this.Bindings.Permissions)).Validate();
      } catch (error2) {
        if (this.Is(error2, "ArgumentException"))
          return this.Reject("invalid_datalist_permissions", error2);
        throw error2;
      }
    }
    let deletionPlan = null;
    const deletions = draft.DataListDeletionTargets;
    if (deletions !== null && deletions.length > 0) {
      try {
        const captured = await this.Bindings.DeletionCapture.CaptureAsync(context, tree, node, deletions, ct);
        tree = captured[0];
        node = captured[1];
        const baseline = captured[2], additional = draft.DataListAdditionalChanges;
        if (additional !== null && (additional.length > 20 || anyNativeListSequence(additional, (change) => blank5(change) || nativeListObject(change).length > 2e3 || !anyNativeListSequence(nativeListObject(tree.Revision).Sources, (source2) => nativeListObject(nativeListObject(source2).Text).includes(nativeListObject(change))))))
          return NativeToolExecutionResult.Reject("datalist_deletion_invalid", "Additional edits must be exact excerpts from the fixed user input sources. Set dataListAdditionalChanges to [] for deletion-only requests; do not put automatic column, sort, query/search or bound-control cascade there.");
        const deletion = this.Bindings.DefinitionDeletion.Build(baseline, deletions, draft.DataListAdditionalChanges, draft.DataListFieldReplacements);
        await this.Bindings.DefinitionValidator.ValidateAsync(deletion.Definition, context.ResourceCatalog, ct, baseline, !anyNativeListSequence(baseline.Layouts, (view) => nativeListObject(view).IsDefault && anyNativeListSequence(deletions, (target2) => nativeDataListDeletionTargetEquals(target2, { Kind: NativeDataListDeletionKind.View, Id: view.LayoutId }))));
        deletionPlan = deletion.Plan;
      } catch (error2) {
        if (this.Is(error2, "OperationCanceledException") && ct?.aborted)
          throw error2;
        if (this.Is(error2, "InvalidDataException") || this.Is(error2, "AIExecutionStateException") || this.Is(error2, "ArgumentException") || this.Is(error2, "DataListFieldRulesValidationException"))
          return this.Reject("datalist_deletion_invalid", error2);
        if (!this.Is(error2, "OutOfMemoryException"))
          return NativeToolExecutionResult.Reject("datalist_deletion_validation_unavailable", "The fixed Data List baseline could not be validated for deletion.");
        throw error2;
      }
    }
    const declarations = draft.Children === null ? [] : Array.from(draft.Children);
    if (declarations.length > 20 || p.DistinctStringCount(mapNativeListSequence(declarations, (child3) => nativeListObject(child3).Key), "OrdinalIgnoreCase") !== declarations.length || anyNativeListSequence(declarations, (child3) => blank5(nativeListObject(child3).Key) || child3.Key === node.Key || !p.RegexIsMatch(nativeListObject(child3.Key), "^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$", "CultureInvariant") || child3.Kind !== "workflow-plan" || child3.RequirementRefs === null || child3.RequirementRefs.length === 0 || anyNativeListSequence(child3.RequirementRefs, (id3) => !anyNativeListSequence(requirements2, (value) => nativeListObject(value).Id === id3))))
      return NativeToolExecutionResult.Reject("invalid_datalist_plan_children", "Declare only unique List Workflow child keys with existing requirement references.");
    const existingChildren = [...filterSequence(tree.Nodes, (value) => nativeListObject(value).ParentNodeId === node.NodeId)];
    if (repairing && (declarations.length !== existingChildren.length || anyNativeListSequence(declarations, (child3) => !anyNativeListSequence(existingChildren, (value) => nativeListObject(value).Key === nativeListObject(child3).Key))))
      return NativeToolExecutionResult.Reject("invalid_repair_children", "Repair the existing workflow declarations without adding, removing or renaming children.");
    const children = declarations.map((value, index) => {
      const child3 = nativeListObject(value);
      return createNativeDesignPlanNode({
        RevisionId: nativeListObject(tree.Revision).RevisionId,
        NodeId: repairing ? nativeListObject(validator.Bindings.Query.Single(existingChildren, (item) => nativeListObject(item).Key === child3.Key)).NodeId : nativeListObject(context.IdGenerator).NextStringId(),
        ParentNodeId: node.NodeId,
        Kind: child3.Kind,
        Key: child3.Key,
        SortOrder: index,
        RequirementRefs: child3.RequirementRefs,
        PlannerAgentType: NativeDesignPlanAgentTypes.ListWorkflow,
        Contract: createNativeDesignPlanContract({ TargetRef: child3.TargetRef, ContractVersion: nativeListObject(node.Contract).ContractVersion, SkipPublish: draft.SkipPublish })
      });
    });
    node = {
      ...node,
      Title: trim2(draft.Title),
      Summary: trim2(draft.Summary),
      Markdown: trim2(draft.Markdown) + (deletionPlan === null ? "" : nativeListDeletionImpactMarkdown(deletionPlan, nativeListObject(nativeListObject(tree.Revision).Language))),
      Contract: createNativeDesignPlanContract({
        TargetRef: nativeListObject(node.Contract).TargetRef,
        Baseline: node.Contract.Baseline,
        ContractVersion: node.Contract.ContractVersion,
        ResourceRefs: draft.ResourceRefs,
        DataListPermissions: permissions,
        DataListDeletion: deletionPlan,
        SkipPublish: draft.SkipPublish
      }),
      RequirementRefs: [...mapNativeListSequence(requirements2, (value) => nativeListObject(value).Id)],
      Status: NativeDesignPlanNodeStatus.Finalized,
      ProducerRunId: context.Task.RunId,
      VersionNo: p.AddInt64Unchecked(node.VersionNo, 1n),
      InputHash: validator.Hash({
        Sources: nativeListObject(tree.Revision).Sources,
        requirements: requirements2,
        SnapshotId: context.ResourceSnapshot.SnapshotId
      }, nativeSingleNodeInputHashJsonType())
    };
    node = { ...node, ContentHash: validator.ContentHash(node) };
    let generation = nativeListObject(tree.Revision).Generation;
    if (repairing) {
      const runs = p.CopyRunsOrdinal(nativeListObject(generation).ActiveRuns);
      for (const child3 of existingChildren)
        p.RemoveRunId(runs, nativeListObject(child3).NodeId);
      const repairs = p.CopyRepairsOrdinal(nativeListObject(generation).RepairCounts);
      p.SetRepairCount(repairs, node.NodeId, p.GetRepairCount(repairs, node.NodeId) + 1 | 0);
      generation = { ...nativeListObject(generation), ActiveRuns: runs, RepairCounts: repairs };
    }
    tree = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Requirements: node.ParentNodeId === null ? requirements2 : tree.Revision.Requirements, Generation: generation }, [...mapNativeListSequence(filterSequence(tree.Nodes, (value) => !repairing || nativeListObject(value).ParentNodeId !== node.NodeId), (value) => nativeListObject(value).NodeId === node.NodeId ? node : value), ...children]);
    try {
      for (const child3 of children)
        tree = await baselines.CaptureAsync(context, tree, child3, ct);
      if (children.length === 0 && node.ParentNodeId === null)
        tree = validator.Freeze(tree);
      else
        validator.Validate(tree, false);
    } catch (error2) {
      if (this.Is(error2, "InvalidDataException"))
        return this.Reject("invalid_complete_design_plan", error2);
      throw error2;
    }
    await baselines.SaveTreeAsync(context, tree, ct);
    return await this.DispatchAsync(context, tree, node, ct);
  }
  async DispatchAsync(context, tree, node, ct) {
    const { Validator: validator, Baselines: baselines, Primitives: p } = this.Bindings;
    let children = [...filterSequence(validator.OrderedNodes(tree), (child3) => nativeListObject(child3).ParentNodeId === nativeListObject(node).NodeId)];
    if (children.length === 0)
      return await this.FinishAsync(context, node, ct);
    let previous;
    try {
      const loaded = await baselines.LoadPreviousAsync(context, tree, ct);
      previous = p.ToChildBaselineDictionary(children, (child3) => nativeListObject(child3).NodeId, (child3) => baselines.RevisionInputs.ForNode(loaded, tree, child3));
    } catch (error2) {
      if (this.Is(error2, "InvalidDataException"))
        return this.Reject("invalid_revision_baseline", error2);
      throw error2;
    }
    for (let retry2 = 0; ; retry2++) {
      tree = await baselines.GetStore(context).GetAsync(context.Task.TenantId, nativeListObject(tree.Revision).RevisionId, ct) ?? invalid46("The Data List design revision disappeared.");
      const runs = p.CopyRunsOrdinal(nativeListObject(nativeListObject(tree.Revision).Generation).ActiveRuns);
      if (allNativeListSequence(children, (child3) => p.TryGetRunId(runs, nativeListObject(child3).NodeId).Found))
        break;
      for (const child3 of children)
        if (!p.TryGetRunId(runs, nativeListObject(child3).NodeId).Found)
          p.SetRunId(runs, child3.NodeId, nativeListObject(context.IdGenerator).NextId());
      const reserved = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Generation: { ...nativeListObject(nativeListObject(tree.Revision).Generation), ActiveRuns: runs } }, tree.Nodes);
      if (await baselines.GetStore(context).TrySaveAsync(reserved, tree.Revision.VersionNo, ct)) {
        tree = reserved;
        break;
      }
      if (retry2 === 2)
        invalid46("Could not reserve child planning runs.");
    }
    children = children.map((child3) => nativeListObject(validator.Bindings.Query.Single(tree.Nodes, (value) => nativeListObject(value).NodeId === child3.NodeId)));
    const requests = [];
    for (const child3 of children) {
      const planningScope = await this.Bindings.BaselineContext.BuildAsync(context, tree, child3, ct);
      const reservedRunId = p.GetRunId(nativeListObject(nativeListObject(tree.Revision).Generation).ActiveRuns, child3.NodeId), agentType = child3.PlannerAgentType, displayTitle = child3.Key, operationKey = "design-plan:" + (tree.Revision.RevisionId ?? "") + ":" + (child3.NodeId ?? "");
      const instructions = p.SerializeInstructions({
        Language: nativeListObject(tree.Revision).Language,
        Sources: tree.Revision.Sources,
        targetRef: nativeListObject(child3.Contract).TargetRef,
        requirements: [...filterSequence(tree.Revision.Requirements, (value) => p.ContainsString(child3.RequirementRefs, nativeListObject(value).Id))],
        previousPlan: p.GetChildBaseline(previous, child3.NodeId),
        changeRequest: tree.Revision.BasedOnRevisionId === null ? null : p.Last(tree.Revision.Sources),
        parentContract: node.Contract,
        parentPlan: node,
        currentNode: createNativeDesignPlanNode({
          RevisionId: child3.RevisionId,
          NodeId: child3.NodeId,
          ParentNodeId: child3.ParentNodeId,
          Kind: child3.Kind,
          Key: child3.Key,
          SortOrder: child3.SortOrder,
          RequirementRefs: child3.RequirementRefs,
          PlannerAgentType: child3.PlannerAgentType,
          Contract: child3.Contract
        })
      }, p.InstructionsType, nativeDesignPlanJsonPolicy);
      requests.push(nativeChildAgentRequest({
        ReservedRunId: reservedRunId,
        AgentType: agentType,
        DisplayTitle: displayTitle,
        OperationKey: operationKey,
        StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan,
        UserMessage: p.Serialize(new NativeDesignPlanAgentRequirements(tree.Revision.RevisionId, child3.NodeId, instructions, p.GetChildBaseline(previous, child3.NodeId) !== null, planningScope), p.AgentRequirementsType, nativeDesignPlanJsonPolicy)
      }));
    }
    const childSequence = await createNativeChildAgentSequence(context, requests, ct);
    return NativeToolExecutionResult.WaitForChildAgents(childSequence, new NativeDataListPlanContinuationState(nativeListObject(tree.Revision).RevisionId, node.NodeId, children.map((child3) => child3.NodeId)), p.ContinuationStorageSerializer);
  }
  async FinishAsync(context, node, ct) {
    const reference2 = createNativePlanRef(nativeListObject(node).RevisionId, node.NodeId, node.ContentHash);
    await context.AgentContext.SetDefinitionAsync(this.Bindings.Primitives.SerializePlanRefToElement(reference2, nativeDesignPlanJsonPolicy), ct);
    return NativeToolExecutionResult.CompleteAgent("Complete domain design finalized.", reference2);
  }
  async StopAsync(context, tree, nodeId, child3, ct) {
    const node = nativeListObject(this.Bindings.Validator.Bindings.Query.Single(tree.Nodes, (value) => nativeListObject(value).NodeId === nodeId));
    const message2 = _NativeDataListPlanCompletion.RepairLimitMessage;
    if (NativeAppPlanCompletion.IsAppChild(tree, node)) {
      const outcome = child3?.StructuredOutcome;
      const details2 = describeNativePlanningFailure(outcome) ? outcome : new NativeJsonElement(JSON.stringify({
        outcome: "error",
        summary: message2,
        data: { reason: child3?.ErrorMessage ?? message2 }
      }));
      return NativeToolExecutionResult.FailAgent(nativeListPlanRepairLimitCode, message2, details2);
    }
    if (nativeListObject(nativeListObject(tree).Revision).Status === NativeDesignPlanStatus.Draft)
      await this.Bindings.Baselines.SaveTreeAsync(context, new NativeDesignPlanTree({ ...tree.Revision, Status: NativeDesignPlanStatus.Failed }, tree.Nodes), ct);
    const details = child3 === null ? null : { childRunId: child3.Task.RunId, StructuredOutcome: child3.StructuredOutcome, ErrorMessage: child3.ErrorMessage };
    return NativeToolExecutionResult.FailAgent(nativeListPlanRepairLimitCode, message2, details);
  }
  CreateContinuation(factory) {
    return new NativeDataListPlanCompletionContinuation(this, factory);
  }
};
var NativeDataListPlanCompletionContinuation = class {
  Completion;
  Factory;
  constructor(Completion, Factory) {
    this.Completion = Completion;
    this.Factory = Factory;
  }
  async ResumeAsync(context, ct) {
    const { Validator: validator, Baselines: baselines, Primitives: p } = this.Completion.Bindings, factory = this.Factory;
    const state2 = p.Deserialize(context.ContinuationState, p.ContinuationType, nativeDesignPlanJsonPolicy) ?? invalid46("Missing Data List plan continuation.");
    let tree = await baselines.GetStore(factory).GetAsync(factory.Task.TenantId, state2.RevisionId, ct) ?? invalid46("The Data List design revision is unavailable.");
    if (context.ChildResults.length !== nativeListObject(state2.ChildNodeIds).length)
      return NativeToolExecutionResult.Reject("design_plan_child_failed", "Every declared Data List child must complete before publication.");
    for (let index = 0; index < context.ChildResults.length; index++) {
      const child3 = nativeListObject(context.ChildResults[index]), childNodeId = state2.ChildNodeIds[index], active = p.TryGetRunId(nativeListObject(nativeListObject(tree.Revision).Generation).ActiveRuns, childNodeId);
      if (active.Found && active.Value !== child3.Task.RunId)
        return NativeToolExecutionResult.Reject("stale_design_plan_child", "The child result belongs to an earlier planning generation.");
      const terminal2 = child3.TerminalError;
      if (terminal2 !== null)
        return NativeToolExecutionResult.FailAgent(terminal2.Code, terminal2.Message, terminal2.Details);
      if (!child3.IsSuccessful || (child3.Artifact?.ArtifactType ?? null) !== "design-plan-ref") {
        if (nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Draft)
          return NativeToolExecutionResult.Reject("design_plan_child_failed", "A failed child cannot modify a frozen design.");
        if (nativeListObject(validator.Bindings.Query.Single(tree.Nodes, (value) => nativeListObject(value).NodeId === childNodeId)).Status !== NativeDesignPlanNodeStatus.Failed) {
          tree = new NativeDesignPlanTree(tree.Revision, [...mapNativeListSequence(tree.Nodes, (value) => nativeListObject(value).NodeId === childNodeId ? { ...value, Status: NativeDesignPlanNodeStatus.Failed } : value)]);
          await baselines.SaveTreeAsync(factory, tree, ct);
          tree = await baselines.GetStore(factory).GetAsync(factory.Task.TenantId, state2.RevisionId, ct) ?? invalid46("The design disappeared after recording child failure.");
        }
        if (p.GetRepairCount(nativeListObject(nativeListObject(tree.Revision).Generation).RepairCounts, state2.NodeId) >= NativeDataListPlanCompletion.MaxChildRepairs)
          return await this.Completion.StopAsync(factory, tree, state2.NodeId, child3, ct);
        if (!child3.IsSuccessful) {
          const outcome = child3.StructuredOutcome;
          if (outcome !== null)
            return new NativeToolExecutionResult(outcome.clone());
        }
        return NativeToolExecutionResult.Reject("design_plan_child_failed", child3.ErrorMessage ?? "The List Workflow planner did not produce a complete design.", { childRunId: child3.Task.RunId, ErrorCode: child3.ErrorCode });
      }
    }
    for (let index = 0; index < nativeListObject(state2.ChildNodeIds).length; index++)
      validator.ValidateArtifactReference(tree, state2.ChildNodeIds[index], nativeListObject(context.ChildResults[index]).Artifact);
    try {
      if (nativeListObject(tree.Revision).Status === NativeDesignPlanStatus.ReadyForReview)
        validator.ValidateFrozen(tree);
      else {
        if (nativeListObject(validator.Bindings.Query.Single(tree.Nodes, (value) => nativeListObject(value).NodeId === state2.NodeId)).ParentNodeId === null)
          tree = validator.Freeze(tree);
        else
          validator.Validate(tree, false);
        await baselines.SaveTreeAsync(factory, tree, ct);
      }
    } catch (error2) {
      if (this.Completion.Is(error2, "InvalidDataException"))
        return NativeToolExecutionResult.Reject("invalid_complete_design_plan", p.ExceptionMessage(error2));
      throw error2;
    }
    return await this.Completion.FinishAsync(factory, nativeListObject(validator.Bindings.Query.Single(tree.Nodes, (value) => nativeListObject(value).NodeId === state2.NodeId)), ct);
  }
};

// dist/runtime/native-data-list-planning-baselines.js
var invalid47 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeDataListPlanningBaselines = class {
  Baselines;
  Reader;
  Primitives;
  constructor(Baselines, Reader, Primitives) {
    this.Baselines = Baselines;
    this.Reader = Reader;
    this.Primitives = Primitives;
  }
  async ReadAsync(context, tree, node, baseline, path2, objectId, ct) {
    if (nativeListObject(node).PlannerAgentType !== NativeDesignPlanAgentTypes.DataList && node.PlannerAgentType !== NativeDesignPlanAgentTypes.DocumentLibrary)
      return [baseline, nativeListObject(node.Contract).Baseline, path2];
    let nestedPath = null, requestedIndex;
    const parts = path2?.split("/", 3);
    if (objectId && !isBuilderWhitespace(objectId) && parts?.length === 3 && parts[0] === "" && (parts[1] === "views" || parts[1] === "forms")) {
      if (!/^[0-9]+$/.test(parts[2]) || Number(parts[2]) > 2147483647)
        invalid47("Use a numeric projection index for a List object.");
      requestedIndex = Number(parts[2]);
      nestedPath = path2;
      path2 = "/" + parts[1];
    }
    if (path2 !== "/views" && path2 !== "/forms" && path2 !== "/notifications" && path2 !== "/workflows" && path2 !== "/listFlowMappings" && path2 !== "/publicForms")
      return [baseline, nativeListObject(node.Contract).Baseline, path2];
    let definition = this.Baselines.ReadDataListDefinition(nativeListObject(baseline).Definition);
    const indexJson = nativeListObject(definition.AdditionalProperties).get("objectIndex");
    if (indexJson === void 0)
      invalid47("The fixed List object index is unavailable.");
    const index = this.Reader.Serialization.DeserializeContextObjectIndex(indexJson) ?? invalid47("The fixed List object index is invalid.");
    const scope2 = {
      Views: [...filterSequence(index.Views, (x) => path2 === "/views" && nativeListObject(x).LayoutId === objectId)],
      Forms: [...filterSequence(index.Forms, (x) => path2 === "/forms" && nativeListObject(x).LayoutId === objectId)],
      Notifications: [...filterSequence(index.Notifications, (x) => path2 === "/notifications" && nativeListObject(x).NotificationId === objectId)],
      Workflows: [...filterSequence(index.Workflows, (x) => path2 === "/workflows" && nativeListObject(x).WorkflowId === objectId || path2 === "/listFlowMappings" && nativeListObject(x).MappingId === objectId)],
      PublicForms: [...filterSequence(index.PublicForms, (x) => path2 === "/publicForms" && nativeListObject(x).PublicFormId === objectId)]
    };
    if (objectId === null || isBuilderWhitespace(objectId)) {
      const indexed = path2 === "/views" ? nativeListObject(index.Views).length : path2 === "/forms" ? nativeListObject(index.Forms).length : path2 === "/notifications" ? nativeListObject(index.Notifications).length : path2 === "/publicForms" ? nativeListObject(index.PublicForms).length : nativeListObject(index.Workflows).length;
      if (baseline.Definition.getProperty(path2.slice(1)).getArrayLength() < indexed)
        invalid47("This List baseline is a partial projection. Read /objectIndex, then pass path and the exact indexed objectId to freeze that object's body in this draft.");
      return [baseline, nativeListObject(node.Contract).Baseline, path2];
    }
    if ((nativeListObject(scope2.Views).length + nativeListObject(scope2.Forms).length + nativeListObject(scope2.Notifications).length + nativeListObject(scope2.Workflows).length + nativeListObject(scope2.PublicForms).length | 0) !== 1)
      invalid47("The objectId must identify exactly one object of this type in the fixed List index.");
    const position = (value) => {
      switch (path2) {
        case "/views":
          return Array.from(nativeListEnumerable(nativeListObject(value).Layouts)).findIndex((x) => nativeListObject(x).LayoutId === objectId);
        case "/forms":
          return Array.from(nativeListEnumerable(nativeListObject(value).Forms)).findIndex((x) => nativeListObject(x).LayoutId === objectId);
        case "/notifications":
          return Array.from(nativeListEnumerable(nativeListObject(value).Notifications)).findIndex((x) => this.Baselines.Bindings.FormatInt64Invariant(nativeListObject(x).ID) === objectId);
        case "/workflows":
          return Array.from(nativeListEnumerable(nativeListObject(value).Workflows)).findIndex((x) => nativeListObject(x).Id === objectId);
        case "/listFlowMappings":
          return Array.from(nativeListEnumerable(nativeListObject(value).ListFlowMappings)).findIndex((x) => this.Baselines.Bindings.FormatInt64Invariant(nativeListObject(x).ID) === objectId);
        default:
          return Array.from(nativeListEnumerable(nativeListObject(value).PublicForms)).findIndex((x) => this.Baselines.Bindings.FormatInt64Invariant(nativeListObject(x).ID) === objectId);
      }
    };
    const existingPosition = position(definition);
    if (requestedIndex !== void 0) {
      const expected = existingPosition >= 0 ? existingPosition : baseline.Definition.getProperty(path2.slice(1)).getArrayLength();
      if (requestedIndex !== expected)
        invalid47("The projection index does not match objectId. Read the collection by objectId first.");
    }
    if (existingPosition >= 0)
      return [baseline, nativeListObject(node.Contract).Baseline, nestedPath ?? path2 + "/" + this.Primitives.FormatInt32CurrentCulture(existingPosition)];
    if (nativeListObject(nativeListObject(tree).Revision).Status !== NativeDesignPlanStatus.Draft)
      invalid47("Only draft plans may capture an indexed List object body.");
    definition = await this.Reader.ReadObjectsAsync(nativeListObject(nativeListObject(context).HostServices).DataLists ?? invalid47("List object queries are unavailable."), definition, scope2, true, ct);
    const payload = this.Baselines.Bindings.Serialization.SerializeToElement(definition, this.Baselines.Bindings.DefinitionTypes.DataList, "context");
    const expanded = {
      ...baseline,
      BaselineId: nativeListObject(context.IdGenerator).NextStringId(),
      Definition: payload,
      ContentHash: this.Baselines.Bindings.Integrity.Hash(payload),
      CapturedAt: this.Baselines.Bindings.Clock.UtcNow()
    };
    const reference2 = new NativeResourceBaselineRef(tree.Revision.RevisionId, expanded.BaselineId, expanded.ResourceRef, expanded.ContentHash);
    node = { ...node, Contract: { ...nativeListObject(node.Contract), Baseline: reference2 } };
    tree = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Baselines: [...nativeListEnumerable(tree.Revision.Baselines ?? []), expanded] }, [...mapNativeListSequence(tree.Nodes, (item) => nativeListObject(item).NodeId === node.NodeId ? node : item)]);
    this.Baselines.Bindings.Integrity.Validate(tree, this.Baselines.Validator.Bindings.Query);
    await this.Baselines.SaveTreeAsync(context, tree, ct);
    return [expanded, reference2, nestedPath ?? path2 + "/" + this.Primitives.FormatInt32CurrentCulture(position(definition))];
  }
};

// dist/runtime/native-data-list-planning-reservations.js
var invalid48 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var blank6 = (value) => value === null || isBuilderWhitespace(value);
var terminal = (status) => status === NativeTaskStatus.Completed || status === NativeTaskStatus.Failed || status === NativeTaskStatus.Cancelled;
var NativeDataListPlanningReservations = class {
  Baselines;
  Serialization;
  RetryIdentity;
  Primitives;
  constructor(Baselines, Serialization, RetryIdentity, Primitives) {
    this.Baselines = Baselines;
    this.Serialization = Serialization;
    this.RetryIdentity = RetryIdentity;
    this.Primitives = Primitives;
  }
  async ReadAsync(context, node, baseline, path2, objectId, ct) {
    if (path2 !== "/listFlowMappings" || nativeListObject(node).PlannerAgentType !== NativeDesignPlanAgentTypes.DataList && node.PlannerAgentType !== NativeDesignPlanAgentTypes.DocumentLibrary)
      return null;
    const mappingId = this.Primitives.TryParseInvariantInt64NumberStylesNone(objectId);
    if (mappingId === null || mappingId <= 1n)
      return null;
    const chatId = nativeListObject(nativeListObject(context).Task).ChatId;
    if (chatId === null)
      return null;
    const store = context.ExecutionStore;
    if (store === null)
      return null;
    const contexts = context.AgentContextStore;
    if (contexts === null)
      return null;
    const definition = this.Baselines.ReadDataListDefinition(nativeListObject(baseline).Definition), indexJson = nativeListObject(definition.AdditionalProperties).get("objectIndex");
    if (indexJson === void 0)
      return null;
    const index = this.Serialization.DeserializeContextObjectIndex(indexJson) ?? invalid48("The fixed List object index is invalid.");
    if (anyNativeListSequence(index.Workflows, (item) => nativeListObject(item).MappingId === objectId))
      return null;
    const tasks = await store.GetTasksByChatAsync(context.Task.TenantId, chatId, ct), byId = this.Primitives.ToTaskDictionary(tasks);
    const candidates = [...filterSequence(tasks, (task) => nativeListObject(task).AgentType === "ListAgent" && task.TenantId === context.Task.TenantId && task.ChatId === chatId && task.PlanId !== context.Task.PlanId && task.RunAsUserId === context.Task.RunAsUserId && terminal(task.Status))];
    const ordered = candidates.map((task) => ({ task, runId: nativeListObject(task).RunId }));
    ordered.sort((left, right) => left.runId > right.runId ? -1 : left.runId < right.runId ? 1 : 0);
    for (const candidate3 of ordered) {
      const source2 = nativeListObject(candidate3.task), record4 = await contexts.GetAsync(source2.TenantId, source2.RunId, ct);
      if (record4 === null)
        continue;
      const loaded = context.ContextRegistry.Deserialize(source2, record4);
      if (!(loaded instanceof NativeListAgentContext))
        continue;
      const previous = loaded, state2 = previous.State;
      if ((state2.ListDefinition === null ? null : nativeListObject(state2.ListDefinition.ListInfo).ListId) !== nativeListObject(definition.ListInfo).ListId || !nativeListObject(state2.PendingListWorkflows).has(mappingId))
        continue;
      const pending = state2.PendingListWorkflows.get(mappingId);
      let root = source2;
      const visited = /* @__PURE__ */ new Set();
      while (root.ParentRunId !== null) {
        const parent = root.ParentRunId;
        if (visited.has(root.RunId))
          break;
        visited.add(root.RunId);
        if (!byId.has(parent))
          break;
        root = nativeListObject(byId.get(parent));
      }
      if (root.ParentRunId !== null || !await this.RetryIdentity.MatchesAsync(contexts, context.ContextRegistry, root, context.Task.RunAsUserId, context.RunContext, ct))
        continue;
      if (anyNativeListSequence(tasks, (task) => nativeListObject(task).PlanId === source2.PlanId && !terminal(task.Status)) || nativeListObject(state2.PendingObjectWrites).size > 0)
        invalid48("The previous execution is active or has an unknown write outcome; resolve it before creating a replacement workflow.");
      if (nativeListObject(state2.ObjectWrites).has("workflow:" + (objectId ?? "")) || anyNativeListSequence(nativeListObject(state2.ListDefinition).ListFlowMappings, (mapping) => nativeListObject(mapping).ID === mappingId))
        invalid48("The previous workflow was applied or acknowledged; its absence from the fixed index requires reconciliation.");
      if (nativeListObject(nativeListObject(pending).Mapping).ID !== mappingId || blank6(nativeListObject(pending.Workflow).Key) || pending.Mapping.DefKey !== pending.Workflow.Key || anyNativeListSequence(index.Workflows, (item) => this.Primitives.EqualsOrdinalIgnoreCase(nativeListObject(item).WorkflowKey, pending.Workflow.Key)))
        invalid48("The reserved workflow identity conflicts with the fixed List index.");
      const current = await (nativeListObject(context.HostServices).DataLists ?? invalid48("List object queries are unavailable.")).ListObjectsAsync(nativeListObject(definition.ListInfo).ListId, ct) ?? invalid48("The current List object index is unavailable.");
      if (this.Baselines.Bindings.Integrity.Hash(this.Serialization.SerializeContextObjectIndexToElement(current)) !== this.Baselines.Bindings.Integrity.Hash(indexJson))
        invalid48("The List object scope changed after planning. Refresh the plan before resolving the reservation.");
      return NativeToolExecutionResult.Ok({
        baseline: nativeListObject(node.Contract).Baseline,
        persisted: false,
        state: "reserved_not_saved",
        reservation: { mappingId: objectId, workflowKey: pending.Workflow.Key, name: pending.Workflow.Name, sourceRunId: this.Primitives.FormatInt64Invariant(source2.RunId) },
        instruction: "This mapping exists only in a previous terminal execution's reservation. Plan the requested workflow as a creation from the current saved baseline; execution tools allocate its IDs. Do not use the reserved mapping as an existing Workflow target or require platform maintenance solely because it is absent from the saved index."
      });
    }
    return null;
  }
};

// dist/runtime/native-control-record-sort-validation.js
var NativeControlRecordSortValidation = class {
  Core;
  constructor(Core) {
    this.Core = Core;
  }
  ReadParentIntent(context) {
    const workflow = nativeListObject(nativeListObject(context).AgentContext).Current;
    if (!(workflow instanceof NativeWorkflowControlAgentContext))
      return null;
    let value = nativeListObject(workflow.Requirements).ControlIntent;
    if (!hasNativeNonEmptyControlType(value)) {
      const recovered = tryParseNativeStructuredControlIntent(nativeListObject(context.Task).TaskInput);
      if (recovered !== void 0)
        value = recovered;
    }
    return this.Core.ReadIntent(value);
  }
};

// dist/runtime/native-specialized-control-support.js
function invalid49(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function argument11(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeKanbanSupport = class {
  Core;
  Support;
  Primitives;
  constructor(Core, Support, Primitives) {
    this.Core = Core;
    this.Support = Support;
    this.Primitives = Primitives;
  }
  ValidateContext(root, context, validateRecordSort = true) {
    const intent = this.Intent(context), typed2 = this.Primitives.CastKanbanContext(context);
    this.Core.Validate(root, intent, nativeListObject(nativeListObject(typed2).State.PendingFormulaArtifacts).size > 0, null, validateRecordSort);
  }
  Validate(root, intent, hasPendingFormulas = false, hostFields = null, validateRecordSort = true) {
    this.Core.Validate(root, intent, hasPendingFormulas, hostFields, validateRecordSort);
  }
  Intent(context) {
    const typed2 = this.Primitives.CastKanbanContext(context);
    let intent = nativeListObject(NativeJsonDomNode.parse(nativeListObject(nativeListObject(typed2).Requirements).ControlIntent.getRawText(), void 0, {}, this.Core.Primitives.JsonDomHashContext)).asObject();
    if (!intent.containsKey("controlType")) {
      const instructions = intent.get("Instructions");
      if (instructions instanceof NativeJsonDomValue)
        intent = nativeListObject(NativeJsonDomNode.parse(instructions.getValue(nativeJsonDomTypes.string), void 0, {}, this.Core.Primitives.JsonDomHashContext)).asObject();
    }
    const state2 = nativeListObject(nativeListObject(typed2).State);
    if (intent.get("dataSource") === null && state2.ResolvedDataSource instanceof NativeJsonElement)
      intent.set("dataSource", NativeJsonDomNode.parse(state2.ResolvedDataSource.getRawText(), void 0, {}, this.Core.Primitives.JsonDomHashContext));
    if (intent.get("fields") === null && state2.ResolvedFields instanceof NativeJsonElement)
      intent.set("fields", NativeJsonDomNode.parse(state2.ResolvedFields.getRawText(), void 0, {}, this.Core.Primitives.JsonDomHashContext));
    return intent;
  }
  Root(context) {
    const root = this.Support.GetCurrentDefinition(context);
    if (root.get("type")?.getValue(nativeJsonDomTypes.string) !== "kanban")
      invalid49("Expected kanban root.");
    return root;
  }
  Node(type3) {
    return this.Core.Node(type3);
  }
  Obj(parent, key2) {
    return this.Core.Obj(parent, key2);
  }
  FieldContext(context, id3) {
    return this.Core.Field(this.Intent(context), id3);
  }
  Field(intent, id3) {
    return this.Core.Field(intent, id3);
  }
  Variable(field) {
    return this.Core.Variable(field);
  }
  Region(root, region) {
    return this.Core.Region(root, region);
  }
  Find(root, id3) {
    return this.Core.Find(root, id3);
  }
  Contains(root, target2) {
    return this.Core.Contains(root, target2);
  }
  Summary(root) {
    return this.Core.Summary(root);
  }
  EnsureUnreferenced(root, node) {
    this.Core.EnsureUnreferenced(root, node);
  }
  async Overrides(catalog, node, properties3, prefixes, cancellationToken) {
    for (const property of properties3) {
      if (!(property instanceof NativeJsonDomObject))
        continue;
      const path2 = nativeListObject(property.get("path")).getValue(nativeJsonDomTypes.string);
      let prefix2 = false;
      for (const candidate3 of nativeListObject(prefixes))
        if (nativeListObject(path2).startsWith(candidate3)) {
          prefix2 = true;
          break;
        }
      if (!prefix2 || path2.includes("control_action") || path2.includes("control_display") || path2.includes("control_event") || path2.includes("control_validation") || this.Primitives.EndsWithCurrentCulture(path2, "/variable") || this.Primitives.EndsWithCurrentCulture(path2, "/defaultvalue") || path2.includes("/source") || path2.includes("/obj-f"))
        argument11(`Property '${path2 ?? ""}' has a dedicated binding/behavior owner.`);
    }
    const bindings = this.Support.Bindings;
    const support = new NativeControlToolSupport({
      ResourceCatalog: catalog,
      get AgentContext() {
        return bindings.AgentContext;
      },
      get RunContext() {
        return bindings.RunContext;
      },
      get JsonDomHashContext() {
        return bindings.JsonDomHashContext;
      },
      get CurrentCulture() {
        return bindings.CurrentCulture;
      },
      get DirectFormulaResolver() {
        return bindings.DirectFormulaResolver;
      },
      get ContextOperations() {
        return bindings.ContextOperations;
      },
      get Normalization() {
        return bindings.Normalization;
      },
      StateFromObject: (value) => bindings.StateFromObject(value),
      DeserializeDefaultJsonObject: (value) => bindings.DeserializeDefaultJsonObject(value),
      SerializeDefaultNodeToElement: (value) => bindings.SerializeDefaultNodeToElement(value)
    });
    const contract4 = await support.LoadControlToolContractAsync(nativeListObject(node.get("type")).getValue(nativeJsonDomTypes.string), cancellationToken, true);
    applyNativeControlToolOverrides(node, this.Primitives.SerializeDefaultArrayToElement(properties3), contract4, false, true, bindings.CurrentCulture, bindings.Normalization, bindings.JsonDomHashContext);
  }
};
var NativeGanttSupport = class {
  Core;
  Support;
  Primitives;
  constructor(Core, Support, Primitives) {
    this.Core = Core;
    this.Support = Support;
    this.Primitives = Primitives;
  }
  Root(context) {
    return this.Support.GetCurrentDefinition(context);
  }
  Obj(owner, name) {
    return this.Core.Obj(owner, name);
  }
  Source(context) {
    return this.Intent(context).get("dataSource")?.asObject() ?? invalid49("dependency_required: trusted intent.dataSource is missing.");
  }
  Intent(context) {
    const typed2 = this.Primitives.CastGanttContext(context);
    const intent = nativeListObject(NativeJsonDomNode.parse(nativeListObject(nativeListObject(typed2).Requirements).ControlIntent.getRawText(), void 0, {}, this.Core.Primitives.JsonDomHashContext)).asObject();
    if (!intent.containsKey("controlType")) {
      const instructions = intent.get("Instructions");
      if (instructions instanceof NativeJsonDomValue)
        return nativeListObject(NativeJsonDomNode.parse(instructions.getValue(nativeJsonDomTypes.string), void 0, {}, this.Core.Primitives.JsonDomHashContext)).asObject();
    }
    return intent;
  }
  FieldContext(context, id3) {
    return this.Core.Field(this.Intent(context), id3);
  }
  Field(intent, id3) {
    return this.Core.Field(intent, id3);
  }
  ValidateContext(root, context, validateRecordSort = true) {
    const intent = this.Intent(context), typed2 = this.Primitives.CastGanttContext(context);
    this.Core.Validate(root, intent, nativeListObject(nativeListObject(typed2).State.PendingFormulaArtifacts).size > 0, null, validateRecordSort);
  }
  Validate(root, intent, hasPendingFormulas = false, hostFields = null, validateRecordSort = true) {
    this.Core.Validate(root, intent, hasPendingFormulas, hostFields, validateRecordSort);
  }
};

// dist/runtime/native-control-property-tools.js
var invalid50 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var blank7 = (value) => value === null || isBuilderWhitespace(value);
var text10 = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
var literal = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var path = (property) => property.getProperty("path").getString();
var dataListId = (control) => control.get("attrs")?.get("data")?.get("list")?.get("ListID")?.toString() ?? null;
function exceptionIs(error2, family, bindings) {
  return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || bindings.ExceptionIs(error2, family);
}
function supportFor(bindings) {
  return new NativeControlToolSupport({
    get ResourceCatalog() {
      return bindings.ResourceCatalog;
    },
    get AgentContext() {
      return bindings.AgentContext;
    },
    get RunContext() {
      return bindings.RunContext;
    },
    get JsonDomHashContext() {
      return bindings.JsonDomHashContext;
    },
    get CurrentCulture() {
      return bindings.CurrentCulture;
    },
    get DirectFormulaResolver() {
      return bindings.DirectFormulaResolver;
    },
    get ContextOperations() {
      return bindings.ContextOperations;
    },
    get Normalization() {
      return bindings.Normalization;
    },
    StateFromObject: (value) => bindings.StateFromObject(value),
    DeserializeDefaultJsonObject: (value) => bindings.DeserializeDefaultJsonObject(value),
    SerializeDefaultNodeToElement: (value) => bindings.SerializeDefaultNodeToElement(value)
  });
}
var NativeControlSetPropertiesHandler = class {
  Context;
  Support;
  constructor(Context) {
    this.Context = Context;
    this.Support = supportFor(Context);
  }
  get resourceCatalog() {
    return this.Context.ResourceCatalog;
  }
  get agentContext() {
    return this.Context.AgentContext;
  }
  async SetAsync(properties3, controlId = null, cancellationToken) {
    if (properties3.valueKind !== "Array" || properties3.getArrayLength() === 0)
      throw new NativeChildRuntimeError("ArgumentException", "properties must be a non-empty JSON array. (Parameter 'properties')", null, "properties");
    const definition = this.Support.GetCurrentDefinition(this.agentContext.Current);
    let control = definition, toggleParent = null;
    if (controlId !== null) {
      if (!(this.agentContext.Current instanceof NativeWorkflowSublistControlAgentContext) && !(this.agentContext.Current instanceof NativeWorkflowControlAgentContext))
        return NativeToolExecutionResult.Reject("control_child_target_unsupported", "controlId is supported only for a Workflow Control data query or a Sublist layout child.");
      const location = nativeFormFindById(nativeFormDomView(definition), controlId), target2 = location === void 0 ? null : nativeFormDomNode(location.control);
      if (target2 === null)
        return this.agentContext.Current instanceof NativeWorkflowSublistControlAgentContext ? NativeToolExecutionResult.Reject("sublist_child_not_found", "The requested controlId is not in the current Sublist layout.") : NativeToolExecutionResult.Reject("control_child_not_found", "The requested controlId is not in the current control subtree.");
      if (this.agentContext.Current instanceof NativeWorkflowControlAgentContext) {
        const isNestedTogglePanel = text10(target2.get("type")) === "toggle-panel";
        const parent = location?.parent === void 0 || location.parent === null ? null : nativeFormDomNode(location.parent);
        if (isNestedTogglePanel && text10(parent?.get("type")) !== "toggle")
          return NativeToolExecutionResult.Reject("toggle_panel_parent_invalid", "A toggle-panel must belong to a toggle control.");
        const supported = isNestedTogglePanel ? ["/attrs/title/value", "/attrs/title/variable", "/attrs/control_display", "/attrs/active-default"] : ["/attrs/common/grid/position", "/attrs/data/sort", "/attrs/data/limit", "/attrs/data/ps"];
        if (target2 === definition || anyNativeListSequence(properties3.enumerateArray(), (item) => !supported.includes(path(item))))
          return NativeToolExecutionResult.Reject("control_child_property_unsupported", isNestedTogglePanel ? "A toggle-panel supports title, display rules, and its parent toggle's /attrs/active-default setting." : "For a nested controlId, only /attrs/common/grid/position, /attrs/data/sort, /attrs/data/limit, and /attrs/data/ps are supported; omit controlId for the root.");
        if (isNestedTogglePanel)
          toggleParent = parent;
      }
      if (this.agentContext.Current instanceof NativeWorkflowSublistControlAgentContext && target2.get("attrs")?.get("list_field")?.getValue(nativeJsonDomTypes.boolean) === true)
        return NativeToolExecutionResult.Reject("sublist_field_requires_dedicated_tool", "Use sublist_set_field_properties to synchronize field editors and layout copies.");
      control = target2;
    }
    const type3 = text10(control.get("type")) ?? invalid50("Current control definition must contain type.");
    if (type3 === "codein" && anyNativeListSequence(properties3.enumerateArray(), (item) => path(item) === "/label")) {
      const hasNavigationName = anyNativeListSequence(properties3.enumerateArray(), (item) => path(item) === "/nv_label");
      const normalized = nativeListObject(NativeJsonDomNode.parse(properties3.getRawText(), void 0, {}, this.Context.JsonDomHashContext)).asArray();
      for (const property of [...filterSequence(normalized, (node) => node instanceof NativeJsonDomObject)]) {
        if (text10(property.get("path")) !== "/label")
          continue;
        if (hasNavigationName)
          normalized.remove(property);
        else
          property.set("path", literal("/nv_label"));
      }
      properties3 = this.Context.SerializeDefaultNodeToElement(normalized);
    }
    const isTogglePanel = type3 === "toggle-panel" && toggleParent !== null;
    const contract4 = isTogglePanel ? await this.Support.LoadTogglePanelControlToolContractAsync(cancellationToken) : await this.Support.LoadControlToolContractAsync(type3, cancellationToken, true);
    properties3 = expandNativeControlToolObjectOverrides(properties3, contract4);
    if (anyNativeListSequence(properties3.enumerateArray(), (item) => {
      const pointer = path(item);
      return pointer !== null && (["/id", "/type", "/children"].includes(pointer) || pointer.startsWith("/children/"));
    }))
      return NativeToolExecutionResult.Reject("control_property_structural", "Control identity and children must be changed with the dedicated structural Tools.");
    if (this.agentContext.Current instanceof NativeWorkflowControlAgentContext && ["collection", "kanban", "gantt"].includes(type3) && anyNativeListSequence(properties3.enumerateArray(), (item) => {
      const pointer = path(item) ?? "";
      return pointer === "/attrs/data" || pointer === "/attrs/data/list" || pointer.startsWith("/attrs/data/list/");
    }))
      return NativeToolExecutionResult.Reject("control_data_source_specialist_owned", "The data source of a specialized control must be configured by its specialist Agent.");
    if (this.agentContext.Current.AgentType === "DashboardAnalyticsControlAgent" && anyNativeListSequence(properties3.enumerateArray(), (item) => (path(item) ?? "").startsWith("/exts")))
      return NativeToolExecutionResult.Reject("analytics_settings_require_configure_tool", "Analytics ext settings must be changed with analytics_control_configure, not control_set_properties.");
    if (this.agentContext.Current.AgentType === "WorkflowSublistControlAgent") {
      const owned = ["/binding", "/attrs/list-fields", "/attrs/list-variables", "/attrs/actions", "/attrs/list-pattern", "/attrs/list-display-preference", "/attrs/control_display", "/attrs/control_action", "/attrs/control_event_rule"];
      if (anyNativeListSequence(properties3.enumerateArray(), (item) => anyNativeListSequence(owned, (owner) => path(item) === owner || (path(item) ?? "").startsWith(owner + "/"))))
        return NativeToolExecutionResult.Reject("sublist_property_requires_dedicated_tool", "Use the dedicated Sublist tools for identity, fields, layouts, Actions and display rules.");
    }
    const panelProperties = isTogglePanel ? [...filterSequence(properties3.enumerateArray(), (item) => path(item) !== "/attrs/active-default")] : [...properties3.enumerateArray()];
    const parentProperties = isTogglePanel ? [...filterSequence(properties3.enumerateArray(), (item) => path(item) === "/attrs/active-default")] : [];
    if (anyNativeListSequence(properties3.enumerateArray(), (item) => {
      const rules = nativeListObject(contract4.Properties), property = rules.get(path(item) ?? "");
      return property === void 0 ? false : nativeListObject(property).IsCode;
    }))
      return NativeToolExecutionResult.Reject("control_code_requires_configure_tool", "A Schema property marked isCode must be configured through control_configure_codein.");
    for (const property of properties3.enumerateArray()) {
      if (path(property) !== "/attrs/data/sort" || property.getProperty("value").valueKind === "Null")
        continue;
      const error2 = await this.ValidateDataSortAsync(control, property.getProperty("value"), cancellationToken);
      if (error2 !== null)
        return error2;
    }
    const setCheckRangeOptions = type3 === "check-range" && anyNativeListSequence(properties3.enumerateArray(), (item) => path(item) === "/attrs/options" && item.getProperty("value").valueKind === "Array");
    let previousOptions = null;
    if (setCheckRangeOptions && this.agentContext.Current instanceof NativeWorkflowControlAgentContext) {
      const operation4 = nativeListObject(this.agentContext.Current.Requirements).ControlIntent.tryGetProperty("operation");
      if (operation4?.valueKind === "String" && operation4.getString() === "update") {
        const clone = control.get("attrs")?.get("options")?.deepClone();
        previousOptions = clone instanceof NativeJsonDomArray ? clone : null;
      }
    }
    if (setCheckRangeOptions) {
      const options = this.Context.Last(properties3.enumerateArray(), (item) => path(item) === "/attrs/options" && item.getProperty("value").valueKind === "Array").getProperty("value");
      const existingCounts = /* @__PURE__ */ new Map();
      for (const option of previousOptions ?? []) {
        if (!(option instanceof NativeJsonDomObject))
          continue;
        const key2 = this.ReadMapKey(option);
        if (!blank7(key2)) {
          const normalized = ordinalIgnoreCaseKey(key2);
          existingCounts.set(normalized, (existingCounts.get(normalized) ?? 0) + 1 | 0);
        }
      }
      const suppliedCounts = /* @__PURE__ */ new Map();
      for (const option of options.enumerateArray()) {
        if (option.valueKind !== "Object")
          continue;
        const mapKey = option.tryGetProperty("mapkey");
        if (mapKey === void 0 || mapKey.valueKind === "Null")
          continue;
        if (mapKey.valueKind !== "String")
          continue;
        const key2 = mapKey.getString();
        if (blank7(key2))
          continue;
        const normalized = ordinalIgnoreCaseKey(key2), suppliedCount = suppliedCounts.has(normalized) ? suppliedCounts.get(normalized) + 1 | 0 : 1;
        suppliedCounts.set(normalized, suppliedCount);
        const existingCount = existingCounts.get(normalized) ?? 0;
        if (!this.Context.TryParseGuid(key2) && suppliedCount > existingCount || suppliedCount > Math.max(1, existingCount))
          return NativeToolExecutionResult.Reject("check_range_option_mapkey_invalid", "New check-range option mapkeys must be distinct UUIDs; omit mapkey to generate one.");
      }
    }
    let preserveUnspecified = false;
    if (this.agentContext.Current instanceof NativeWorkflowControlAgentContext && this.agentContext.Current.Requirements.ControlIntent.valueKind === "Object") {
      const operation4 = this.agentContext.Current.Requirements.ControlIntent.tryGetProperty("operation");
      preserveUnspecified = operation4?.valueKind === "String" && operation4.getString() === "update";
    }
    preserveUnspecified = preserveUnspecified || controlId !== null;
    const previousTimelineListId = type3 === "timeline-h" || type3 === "timeline-v" ? dataListId(control) : null;
    if (panelProperties.length > 0) {
      try {
        this.ApplyOverrides(control, this.Context.SerializeDefaultElementsToElement(panelProperties), contract4, !preserveUnspecified);
      } catch (error2) {
        if (!(error2 instanceof NativeLookupControlFieldError))
          throw error2;
        return NativeToolExecutionResult.Reject("lookup_source_field_invalid", error2.message, { controlId: text10(control.get("id")), path: "/attrs/" + error2.path.replaceAll(".", "/") });
      }
    }
    if (parentProperties.length > 0) {
      const toggleContract = await this.Support.LoadControlToolContractAsync("toggle", cancellationToken, true);
      this.ApplyOverrides(nativeListObject(toggleParent), this.Context.SerializeDefaultElementsToElement(parentProperties), toggleContract, !preserveUnspecified);
    }
    if (setCheckRangeOptions) {
      const options = control.get("attrs")?.get("options");
      this.EnsureCheckRangeOptionKeys(options instanceof NativeJsonDomArray ? options : null, previousOptions);
    }
    if (type3 === "applicantInfo" && anyNativeListSequence(properties3.enumerateArray(), (item) => ["/attrs", "/attrs/user-attribute", "/attrs/user-attribute/layout"].includes(path(item))))
      this.EnsureApplicantId(control);
    if ((type3 === "timeline-h" || type3 === "timeline-v") && previousTimelineListId !== dataListId(control))
      await this.RefreshTimelineLabelsAsync(control, cancellationToken);
    if (this.agentContext.Current.AgentType === "WorkflowSublistControlAgent") {
      const issues = [];
      await new NativeWorkflowFormDefinitionValidator(this.resourceCatalog, this.Context.FormValidatorBindings).ValidateControlAsync(definition, text10(nativeListObject(definition.get("type"))), "$", issues, cancellationToken);
      if (issues.length > 0)
        return NativeToolExecutionResult.Reject("sublist_root_property_invalid", "Root properties failed Schema validation.", { issues });
    }
    await this.agentContext.SetDefinitionAsync(this.Context.SerializeDefaultNodeToElement(definition), cancellationToken);
    return new NativeToolExecutionResult({ paths: [...mapNativeListSequence(properties3.enumerateArray(), path)] });
  }
  ApplyOverrides(control, properties3, contract4, defaults) {
    applyNativeControlToolOverrides(control, properties3, contract4, false, defaults, this.Context.CurrentCulture, this.Context.Normalization, this.Context.JsonDomHashContext);
  }
  EnsureApplicantId(control) {
    const attributes = control.get("attrs")?.get("user-attribute");
    if (!(attributes instanceof NativeJsonDomObject) || attributes.count === 0)
      return;
    const layout = attributes.get("layout");
    if (!(layout instanceof NativeJsonDomArray) || layout.count === 0)
      return;
    if (anyNativeListSequence(filterSequence(layout, (field2) => field2 instanceof NativeJsonDomObject), (field2) => {
      const value = field2.get("FieldName");
      if (!(value instanceof NativeJsonDomValue))
        return false;
      const name = value.tryGetValue(nativeJsonDomTypes.string);
      return name.success && name.value === "ApplicantID";
    }))
      return;
    const field = new NativeJsonDomObject(void 0, void 0, this.Context.JsonDomHashContext);
    field.set("FieldName", literal("ApplicantID"));
    layout.insert(0, field);
  }
  EnsureCheckRangeOptionKeys(options, previousOptions) {
    if (options === null)
      return;
    const used = /* @__PURE__ */ new Set();
    for (const option of options)
      if (option instanceof NativeJsonDomObject) {
        const key2 = this.ReadMapKey(option);
        if (!blank7(key2))
          used.add(ordinalIgnoreCaseKey(key2));
      }
    for (const option of options) {
      if (!(option instanceof NativeJsonDomObject) || !blank7(this.ReadMapKey(option)))
        continue;
      const matches6 = [];
      for (const previous of previousOptions ?? [])
        if (previous instanceof NativeJsonDomObject && option.get("min") !== null && option.get("max") !== null && NativeJsonDomNode.deepEquals(previous.get("min"), option.get("min")) && NativeJsonDomNode.deepEquals(previous.get("max"), option.get("max")))
          matches6.push(previous);
      let key2 = matches6.length === 1 ? this.ReadMapKey(nativeListObject(matches6[0])) : null;
      const add2 = (key3) => {
        const normalized = ordinalIgnoreCaseKey(key3);
        if (used.has(normalized))
          return false;
        used.add(normalized);
        return true;
      };
      if (!this.Context.TryParseGuid(key2) || !add2(key2))
        do {
          key2 = this.Context.NextGuidD();
        } while (!add2(key2));
      option.set("mapkey", literal(key2));
    }
  }
  ReadMapKey(option) {
    const value = option.get("mapkey");
    if (!(value instanceof NativeJsonDomValue))
      return null;
    const key2 = value.tryGetValue(nativeJsonDomTypes.string);
    return key2.success ? key2.value : null;
  }
  async ValidateDataSortAsync(control, value, cancellationToken) {
    if (value.valueKind !== "Array")
      return NativeToolExecutionResult.Reject("control_sort_invalid", "Data sort must be an array.");
    const listId = dataListId(control), intent = this.Context.RecordSort.ReadParentIntent(this.Context);
    let hostFields = null;
    const lists = nativeListObject(this.Context.HostServices).DataLists;
    if (lists !== null)
      try {
        const metadata2 = blank7(listId) ? null : await lists.GetDataListMetadataAsync(listId, cancellationToken);
        if (metadata2 !== null)
          hostFields = [...mapNativeListSequence(nativeListEnumerable(metadata2.Fields), (field) => nativeListObject(field).FieldName)];
      } catch (error2) {
        if (!exceptionIs(error2, "NotSupportedException", this.Context))
          throw error2;
      }
    const issue4 = this.Context.RecordSort.Core.Check(nativeListObject(NativeJsonDomNode.parse(value.getRawText(), void 0, {}, this.Context.JsonDomHashContext)).asArray(), listId, intent, hostFields);
    return issue4 === null ? null : NativeToolExecutionResult.Reject(issue4.Code, issue4.Message);
  }
  async RefreshTimelineLabelsAsync(control, cancellationToken) {
    const tokens = control.get("attrs")?.get("data")?.get("title")?.get("variable");
    if (!(tokens instanceof NativeJsonDomArray))
      return;
    const listId = dataListId(control);
    if (blank7(listId))
      return;
    const lists = nativeListObject(this.Context.HostServices).DataLists;
    if (lists === null)
      return;
    let metadata2;
    try {
      metadata2 = await lists.GetDataListMetadataAsync(listId, cancellationToken);
    } catch (error2) {
      if (!exceptionIs(error2, "NotSupportedException", this.Context))
        throw error2;
      return;
    }
    if ((metadata2?.ListId ?? null) !== listId)
      return;
    for (const token of tokens) {
      if (!(token instanceof NativeJsonDomObject))
        continue;
      if (token.get("exprType")?.toString() !== "variable_ctx" || token.get("ctx")?.toString() !== "__ctx_coll" || token.get("id")?.toString() === "ListDataID")
        continue;
      const field = this.Context.SingleOrDefaultEnumerable(nativeListEnumerable(nativeListObject(metadata2).Fields), (item) => nativeListObject(item).FieldName === (token.get("id")?.toString() ?? null));
      if (field === null) {
        tokens.clear();
        return;
      }
      token.set("valueType", literal(field.Type));
      token.set("name", literal("Collection item:" + (field.DisplayName ?? "")));
    }
  }
};
var NativeControlValidateHandler = class {
  Context;
  Support;
  constructor(Context) {
    this.Context = Context;
    this.Support = supportFor(Context);
  }
  get resourceCatalog() {
    return this.Context.ResourceCatalog;
  }
  get agentContext() {
    return this.Context.AgentContext;
  }
  async isPresentationOnlyUpdate(root, intent, type3, signal) {
    const baseline = intent?.get("existingControl");
    if (!intent || text10(intent.get("operation")) !== "update" || intent.get("startsFromSample")?.getValue(nativeJsonDomTypes.boolean) === true || !(baseline instanceof NativeJsonDomObject))
      return false;
    const original = baseline.deepClone().asObject(), candidate3 = root.deepClone().asObject();
    NativeFormJsonPointer.Remove(original, "/attrs/control_display");
    NativeFormJsonPointer.Remove(candidate3, "/attrs/control_display");
    if (NativeJsonDomNode.deepEquals(original, candidate3))
      return true;
    const data3 = baseline.get("attrs")?.get("data");
    if (intent.get("dataSource") || intent.get("fields") || !data3 || blank7(dataListId(baseline)) || intent.get("targetControlId") && !NativeJsonDomNode.deepEquals(intent.get("targetControlId"), root.get("id")) || intent.get("controlType") && text10(intent.get("controlType")) !== type3 || !NativeJsonDomNode.deepEquals(data3, root.get("attrs")?.get("data") ?? null))
      return false;
    if (type3 === "kanban" ? blank7(text10(data3.get("cateField"))) : ["text", "start_date", "end_date"].some((role) => blank7(text10(data3.get("gantt")?.get("fields")?.get(role)?.get("FieldName")))))
      return false;
    const catalog = await readNativeControlStyleCatalog(this.resourceCatalog, ["control"], type3, null, null, null, signal);
    for (const { path: path2 } of catalog.fields) {
      const value = NativeFormJsonPointer.Get(candidate3, path2, this.Context.CurrentCulture);
      if (value && !NativeJsonDomNode.deepEquals(value, NativeFormJsonPointer.Get(original, path2, this.Context.CurrentCulture)))
        NativeFormJsonPointer.Set(original, path2, value);
    }
    return NativeJsonDomNode.deepEquals(original, candidate3);
  }
  async ValidateAsync(summary = null, cancellationToken) {
    if (blank7(summary) && (summary !== null || this.agentContext.Current instanceof NativeWorkflowControlAgentContext))
      return NativeToolExecutionResult.Reject("control_summary_required", "Provide a non-empty completion summary describing the requirement outcomes.");
    const root = this.Support.GetCurrentDefinition(this.agentContext.Current);
    if (this.agentContext.Current instanceof NativeDashboardAnalyticsControlAgentContext && nativeListObject(nativeListObject(this.agentContext.Current.State).PendingFormulaArtifacts).size > 0)
      return NativeToolExecutionResult.Reject("analytics_formula_unapplied", "Apply every pending display-condition Formula artifact before completing the analytics control.");
    if (this.agentContext.Current instanceof NativeWorkflowControlAgentContext && nativeListObject(nativeListObject(this.agentContext.Current.State).PendingFormulaArtifacts).size > 0)
      return NativeToolExecutionResult.Reject("control_formula_unapplied", "Apply every pending Formula artifact before completing the control.", {
        agentRunId: nativeListObject(this.Context.Task).RunId,
        controlId: root.get("id")?.toString() ?? null,
        controlType: root.get("type")?.toString() ?? null,
        pendingFormulaRunIds: [...nativeListObject(this.agentContext.Current.State.PendingFormulaArtifacts).keys()].sort()
      });
    if (this.agentContext.Current instanceof NativeWorkflowCollectionControlAgentContext && nativeListObject(nativeListObject(this.agentContext.Current.State).PendingFormulaArtifacts).size > 0)
      return NativeToolExecutionResult.Reject("collection_formula_unapplied", "Apply every pending Formula artifact before completing the Collection.");
    if (this.agentContext.Current instanceof NativeWorkflowKanbanControlAgentContext)
      this.Context.Kanban.ValidateContext(root, this.agentContext.Current, false);
    if (this.agentContext.Current instanceof NativeWorkflowGanttControlAgentContext)
      this.Context.Gantt.ValidateContext(root, this.agentContext.Current, false);
    if (this.agentContext.Current instanceof NativeWorkflowControlAgentContext) {
      const intent2 = this.Context.RecordSort.ReadParentIntent(this.Context), type3 = root.get("type")?.toString() ?? null;
      if ((type3 === "kanban" || type3 === "gantt") && !await this.isPresentationOnlyUpdate(root, intent2, type3, cancellationToken)) {
        if (intent2 === null)
          return NativeToolExecutionResult.Reject("control_trusted_intent_missing", "Trusted control intent is required to validate this specialized control.");
        let hostFields = null;
        const listId = dataListId(root);
        if (root.get("attrs")?.get("data")?.get("sort") instanceof NativeJsonDomArray && !blank7(listId)) {
          const lists = nativeListObject(this.Context.HostServices).DataLists;
          if (lists !== null)
            try {
              const metadata2 = await lists.GetDataListMetadataAsync(listId, cancellationToken);
              hostFields = metadata2 === null ? null : [...mapNativeListSequence(nativeListEnumerable(metadata2.Fields), (field) => nativeListObject(field).FieldName)];
            } catch (error2) {
              if (!exceptionIs(error2, "NotSupportedException", this.Context))
                throw error2;
            }
        }
        try {
          if (type3 === "kanban")
            this.Context.Kanban.Validate(root, intent2, false, hostFields);
          else
            this.Context.Gantt.Validate(root, intent2, false, hostFields);
        } catch (error2) {
          if (!exceptionIs(error2, "InvalidDataException", this.Context))
            throw error2;
          return NativeToolExecutionResult.Reject("control_specialized_validation_failed", this.Context.ExceptionMessage(error2));
        }
      }
    }
    const ids = /* @__PURE__ */ new Set();
    if (text10(root.get("type")) === "list")
      for (const field of root.get("attrs")?.get("list-fields")?.asArray() ?? []) {
        if (!(field instanceof NativeJsonDomObject))
          continue;
        const editorId = text10(field.get("control")?.get("id"));
        if (editorId !== null) {
          if (ids.has(editorId))
            invalid50(`Sublist field editor contains duplicate id '${editorId}'.`);
          ids.add(editorId);
        }
      }
    const types2 = /* @__PURE__ */ new Set(), controls = [];
    let nodes = 0;
    visitNativeControlToolTree(root, 0, (node) => {
      nodes = nodes + 1 | 0;
      if (nodes > 500)
        invalid50("A control subtree cannot contain more than 500 nodes.");
      const id3 = text10(node.get("id")) ?? invalid50("Every control node must contain a string id.");
      if (ids.has(id3))
        invalid50(`Control subtree contains duplicate id '${id3}'.`);
      ids.add(id3);
      const type3 = text10(node.get("type")) ?? invalid50(`Control '${id3}' must contain a string type.`);
      validateNativeFormControlTypeName(type3);
      if (type3 === "collection")
        this.ValidateCollectionListLayout(node);
      if (!(node.get("attrs") instanceof NativeJsonDomObject))
        invalid50(`Control '${id3}' must contain an attrs object.`);
      if (type3 === "table-v2") {
        this.ValidateTableLayout(node);
        this.Context.TableGrid.Validate(node, this.agentContext.Current instanceof NativeWorkflowTableControlAgentContext);
      }
      controls.push(node);
      if (!["list-columns", "list-column", "list-body", "list-footer"].includes(type3))
        types2.add(type3);
    });
    const intent = this.Context.RecordSort.ReadParentIntent(this.Context), existing = intent?.get("existingControl");
    const propertyIssues = [];
    const validator = new NativeWorkflowFormDefinitionValidator(this.resourceCatalog, this.Context.FormValidatorBindings, text10(intent?.get("operation")) === "update" && existing instanceof NativeJsonDomObject ? existing : void 0);
    let lookupChanged = false;
    for (const control of controls) {
      this.Context.ThrowIfCancellationRequested(cancellationToken);
      lookupChanged = normalizeNativeLookupListMultiple(control) || lookupChanged;
      await validator.ValidateControlAsync(control, text10(nativeListObject(control.get("type"))), "$", propertyIssues, cancellationToken);
    }
    if (propertyIssues.length > 0)
      return NativeToolExecutionResult.Reject("control_validation_failed", "Workflow control validation failed: " + propertyIssues.slice(0, 20).map((issue4) => `${issue4.Path ?? ""} [${issue4.Code ?? ""}] ${issue4.Message ?? ""}`).join("; "), { issues: propertyIssues });
    for (const control of controls) {
      const attrs = nativeLookupControlAttrs(control);
      if (attrs === null)
        continue;
      const controlId = text10(control.get("id"));
      const originalControl = existing instanceof NativeJsonDomObject ? nativeFormDomNode(nativeFormFindById(nativeFormDomView(existing), controlId)?.control) : null;
      const original = originalControl instanceof NativeJsonDomObject ? nativeLookupControlAttrs(originalControl) : null;
      const changed = original === null ? null : new Set([...attrs].filter(([key2, value]) => !NativeJsonDomNode.deepEquals(value, original.get(key2))).map(([key2]) => key2));
      const before = attrs.deepClone();
      try {
        validateNativeLookupControlFilterSource(attrs, original);
        await resolveNativeLookupControlSourceFields(this.Context.HostServices.DataLists, attrs, changed, cancellationToken);
      } catch (error2) {
        if (!(error2 instanceof NativeLookupControlFieldError))
          throw error2;
        return NativeToolExecutionResult.Reject("lookup_source_field_invalid", error2.message, { controlId, path: "attrs." + error2.path });
      }
      lookupChanged ||= !NativeJsonDomNode.deepEquals(attrs, before);
    }
    if (lookupChanged)
      await this.agentContext.SetDefinitionAsync(this.Context.SerializeDefaultNodeToElement(root), cancellationToken);
    return NativeToolExecutionResult.CompleteAgent(summary === null ? "Workflow control validation passed." : trimBuilderWhitespace(summary), { valid: true, nodes, types: [...types2].sort((left, right) => this.Context.CompareCurrentCultureStrings(left, right)) });
  }
  ValidateTableLayout(table) {
    const columns = table.get("attrs")?.get("columns")?.get("1")?.get("list")?.asArray() ?? invalid50("table-v2 must contain attrs.columns['1'].list.");
    const rows3 = table.get("attrs")?.get("rows")?.get("1")?.get("list")?.asArray() ?? invalid50("table-v2 must contain attrs.rows['1'].list.");
    if (columns.count === 0 || rows3.count === 0)
      invalid50("table-v2 must contain at least one row and one column.");
    for (const [name, count] of [["columns", columns.count], ["rows", rows3.count]])
      for (const [device, settings] of nativeListObject(nativeListObject(table.get("attrs")).get(name)).asObject()) {
        const tracks = ["1", "2", "3"].includes(device) ? settings?.get("list") : null;
        if (!["1", "2", "3"].includes(device) || !(tracks instanceof NativeJsonDomArray) || tracks.count !== count)
          invalid50(`table-v2 ${name} must use device 1/2/3 with ${this.Context.FormatCurrentCultureInt32(count)} tracks.`);
        for (const track of tracks)
          validateNativeTableTrack(this.Context.SerializeDefaultNodeToElement(track), name === "rows", this.Context.TableGrid.Primitives);
      }
    const occupied = this.Context.TableGrid.Primitives.CreateCoordinateSet();
    for (const node of table.get("children")?.asArray() ?? []) {
      const cell = node?.asObject() ?? invalid50("A table-v2 child must be an object."), row = tryGetNativeTableCellIndex(cell, "table-row-index");
      const column = row.success ? tryGetNativeTableCellIndex(cell, "table-col-index") : { success: false, value: -1 };
      if (!row.success || !column.success || row.value < 0 || row.value >= rows3.count || column.value < 0 || column.value >= columns.count)
        invalid50("Each table-v2 child must have an in-bounds table row and column index.");
      if (!this.Context.TableGrid.Primitives.AddCoordinate(occupied, row.value, column.value))
        invalid50(`table-v2 contains multiple controls at cell (${this.Context.FormatCurrentCultureInt32(row.value)}, ${this.Context.FormatCurrentCultureInt32(column.value)}).`);
    }
  }
  ValidateCollectionListLayout(collection) {
    const children = collection.get("children")?.asArray() ?? invalid50("collection must contain a children array.");
    const listColumnsNodes = [...filterSequence(filterSequence(children, (child3) => child3 instanceof NativeJsonDomObject), (child3) => text10(child3.get("type")) === "list-columns")];
    if (listColumnsNodes.length > 1)
      invalid50("collection can contain at most one list-columns child.");
    for (const listColumns of listColumnsNodes) {
      const columns = listColumns.get("children")?.asArray() ?? invalid50("list-columns must contain a children array.");
      for (const node of columns) {
        const column = node?.asObject() ?? invalid50("Every list-columns child must be an object.");
        if (text10(column.get("type")) !== "list-column")
          invalid50("list-columns may contain only list-column children.");
        if (blank7(text10(column.get("mapkey"))))
          invalid50("Every list-column must contain a mapkey.");
      }
    }
  }
};
var cancellation7 = { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true };
var nativeControlSetPropertiesParameters = [
  { Name: "properties", ClrType: "System.Text.Json.JsonElement", Description: "Editable root-control properties, each containing a JSON Pointer path and value.", Optional: false },
  { Name: "controlId", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  cancellation7
];
var nativeControlValidateParameters = [
  { Name: "summary", ClrType: "System.String", Description: "Completion summary in the request's language: changes made, requirements already satisfied without changes and why, and unfinished requirements with reasons. FormControlAgent must provide it even for a no-op.", Optional: true, DefaultValue: null },
  cancellation7
];
var NativeControlSetPropertiesTool = class _NativeControlSetPropertiesTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "control_set_properties";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeControlSetPropertiesTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Control Properties";
  }
  get Description() {
    return nativeControlSetPropertiesDescription;
  }
  get InputSchemaJson() {
    return nativeControlSetPropertiesInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeControlSetPropertiesHandler(this.bindings.GetExecutionBindings(context));
    return this.bindings.BindSetPropertiesHandler((properties3, controlId, cancellationToken) => handler.SetAsync(properties3, controlId, cancellationToken), nativeControlSetPropertiesParameters);
  }
};
var NativeControlValidateTool = class _NativeControlValidateTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "control_validate";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeControlValidateTool.ToolName;
  }
  get EventDisplayName() {
    return "Validate Control";
  }
  get Description() {
    return "Validate the control subtree and complete the Agent. Supply summary describing fulfilled requirements, requirements already satisfied without changes (and why), and unfinished requirements with reasons. Base it on the final state, not validation success alone. Missing Schemas and undocumented properties are ignored.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeControlValidateHandler(this.bindings.GetExecutionBindings(context));
    return this.bindings.BindValidateHandler((summary, cancellationToken) => handler.ValidateAsync(summary, cancellationToken), nativeControlValidateParameters);
  }
};
var nativeControlSetPropertiesDescription = "Set Schema-marked editable properties on the current root control. For nested controls, controlId supports grid position and data sort, limit, and page-size properties; within a Sublist, it supports existing non-field layout children. Also supports shared control-container properties under /attrs/common: css, hide, cid, class, zidx, margin, padding, and grid/position. Schema object containers such as /attrs/data/list accept an object; supplied fields are validated and merged as individual child properties. Record sort fields are checked against the bound List and trusted field metadata. For check-range /attrs/options, omit mapkey: the Tool generates missing option UUIDs. For applicantInfo /attrs/user-attribute/layout, a non-empty custom layout always includes FieldName ApplicantID; the Tool inserts it when omitted. Removed or empty configurations retain platform defaults. For codein, /label is treated as /nv_label; an explicit /nv_label in the same batch takes precedence. A null value removes the property at that path. Submit one property batch; this Tool cannot change id, type, or children.";
var nativeControlSetPropertiesInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["properties"],\n  "properties": {\n    "controlId": {"type":"string","minLength":1,"description":"Optional ID of an existing nested control. Supports grid position and data sort, limit, and page-size properties, or non-field layout children within a Sublist."},\n    "properties": {\n      "type": "array",\n      "minItems": 1,\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "required": ["path", "value"],\n        "properties": {\n          "path": {\n            "type": "string",\n            "minLength": 1,\n            "description": "Schema-marked paths for this control, or shared paths /attrs/common/css, /attrs/common/hide, /attrs/common/cid, /attrs/common/class, /attrs/common/zidx, /attrs/common/margin, /attrs/common/padding, and /attrs/common/grid/position."\n          },\n          "value": {}\n        }\n      }\n    }\n  }\n}';
export { getNativeDataReportBaselineResource, bindNativeDataReportStateInterface, resolveNativeDataReportDelegationChildResources, NativeAppSettingsBatchPersistence, NativeDataReportDelegationHandler, NativeDataReportDelegationContinuation, nativeDataReportDelegationParameters, NativeDataReportAgentDelegationTool, nativeDataReportDelegationInputSchema, validateDataReportItemPermission, NativeDataReportDelegationDefinitionValidator, NativeDataReportGraphSupport, NativeDataReportGraphSchemaLoader, NativeDataReportModelConversation, NativeDataReportAgentContextRuntime, createNativeDataReportChildRequirements, NativeDataReportChildArtifactApplicator, NativeDataReportLayoutArtifactApplicator, NativeDataListPlanCompletion, NativeDataListPlanCompletionContinuation, NativeDataListPlanningBaselines, NativeDataListPlanningReservations, NativeControlRecordSortValidation, NativeKanbanSupport, NativeGanttSupport, NativeControlSetPropertiesHandler, NativeControlValidateHandler, nativeControlSetPropertiesParameters, nativeControlValidateParameters, NativeControlSetPropertiesTool, NativeControlValidateTool, nativeControlSetPropertiesDescription, nativeControlSetPropertiesInputSchemaJson };
