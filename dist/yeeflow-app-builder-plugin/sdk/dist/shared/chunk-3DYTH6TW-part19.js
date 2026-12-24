import "./chunk-3DYTH6TW-part18.js";
import { NativeChildRuntimeError, trimBuilderWhitespace, ordinalIgnoreCaseKey, NativeReportNullReferenceError, emptyNativeContextScope, NativeJsonDictionary, nativeFormulaDashboardFilterBindingJsonType, writeNativeDashboardRequirements, readNativeDashboardRequirements, writeNativeDashboardState, readNativeDashboardState, nativeFormReportSource, nativeListObject, readNativeDashboardIdReferences, readNativeDashboardActions, NativeAgentArtifactSource, tryParseNativeDashboardTaskInput, writeNativeDashboardInstructionMetadata, isBuilderWhitespace, resolveNativeDashboardFrameObjectKey, readNativeDashboardIsNew, nativeFormulaDashboardFrameValue, createNativeDashboardFrameData, prepareNativeDashboardControlFilterBinding, nativeContextScopeChainJsonType, nativeControlFormulaArtifactJsonType, serializeNativeJson, deserializeNativeJson, nativeControlExpressionArtifactJsonType, resolveNativeWorkflowDelegatedIntent, nativeWorkflowIdentityContextJsonType, resolveNativeWorkflowObjectKey, buildNativeWorkflowControlModelContext, nativeListEnumerable, NativeDesignPlanExecutionFrame, nativeDesignPlanExecutionFrameJsonType, NativeJsonDomNode, NativeJsonElement, NativeJsonDomObject, compileNativeJsonSchemaRaw, getNativeSchemaListDetails, readNativeWorkflowInitializationRequirements, nativeWorkflowVariablesJsonType, NativeFormReportPlanCompletionCore, NativeSchemaBuildError, NativeJsonParseError, NativeJsonValueError, NativeJsonSerializerError, hashNativeDesignPlanValue, nativeFormReportDefinitionJsonType, completeNativeFormReportViewProgress, validateCompleteNativeReportViewResult, writeCompleteNativeFormReportDefinition, nativeFormReportNotNull, describeCompleteNativeFormReportUpdate, NativeJsonDomArray, normalizeCompleteNativeFormReportSystemFields, normalizeCompleteNativeFormReportSourceFields, findCompleteNativeFormReportMutationField, buildCompleteNativeFormReportInputSchema, checkCompleteNativeFormReportPrepared, applyCompleteNativeFormReportMutations, validateCompleteNativeFormReportDefinitionSchema, createCompleteNativeFormReportFields, projectCompleteNativeFormReportMutationFields, validateCompleteNativeFormReportViewFields, completeNativeFormReportViewsForDataListValidation, validateAllNativeDataListLayouts, applyCompleteNativeFormReportDefaultViewDetail, validateCompleteNativeReportViewResults, readNativeDataListDefinition, tryNativeListJsonInteger, nativeListAgentFrameFromDefinition, frame, getRequiredNativeListAgentFrame, nativeDataListViewIndexFromLayouts, resolveNativeListDelegatedIntent, readNativeDataListViewIndex, nativeListLayoutAgentContextFrameJsonType, nativeDataListLayoutContract, NativeBuilderResourceKind, createNativeListLayoutRuntimeContract, nativeFormReportFieldSampleMappingsJsonType, validCompleteNativeFormReportFieldSampleMappings, readCompleteNativeFormReportFieldSampleIndex, readNativeFormDefinition, getNativeFormControls, nativeFormReportSingle, applyCompleteNativeReportViewFormMetadata, nativeJsonRethrowableExceptionSource, singleNativeDataListField, nativeDataListDefaultViewColumns, NativeJsonDomValue, nativeJsonDomTypes, readNativeDataListLayoutDefinition, normalizeNativeRowColors, writeNativeDataListLayoutDefinition, NativeJsonDocument, queryChangesProperty, applyViewQueryChanges, resolveNativeDataListLayoutFieldName, nativeLibraryDefaultFieldsSamplePath, nativeDataListFieldDefinitionJsonType, normalizeNativeDataListFieldDefinition, selectNativeDataListDefaultViewFields, nativeDataListBusinessFields, NativeDirectFormulaBuildError, nativeChildAgentRequest } from "./chunk-3DYTH6TW-part0.js";
import { nativeChildRequired, nativeExecutionStateError, nativeChildNotNull, NativeAgentContextRuntime, NativeAgentContextRegistrationRuntime, appendNativeContextFrame, appendNativeContextFrames, replaceOrAppendNativeContextFrame, createNativeContextFrame, nativeContextFrameData, nativeChildConfigurationError, nativeChildArgument } from "./chunk-3DYTH6TW-part10.js";
import { getCompleteNativeFormReportContextStateData, NativeListFormAgentContext, loadCompleteNativeReportViewPlans, completeNativeReportViewApplicationCategory, validateCompleteNativeFormReportApprovedFields, resolveFormReportApprovalSource } from "./chunk-3DYTH6TW-part18.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform, NativeAIToolExecutionPolicy, NativeChildArtifactApplicatorBase } from "./chunk-3DYTH6TW-part11.js";


// dist/runtime/form-report-native-load.js
function createCompleteNativeFormReportLoad(bindings) {
  const resources = bindings.resources;
  if (resources === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "The host must provide IFormReportResourceService before enabling formreport_load.");
  return async (reportId, cancellationToken) => {
    nativeChildRequired(reportId, "reportId");
    const context = bindings.accessor.GetRequired(bindings.contextType), normalizedId = trimBuilderWhitespace(reportId);
    if (context.RequirementsObject.Operation !== null && ordinalIgnoreCaseKey(context.RequirementsObject.Operation) === ordinalIgnoreCaseKey("create") || getCompleteNativeFormReportContextStateData(context).Definition !== null && !getCompleteNativeFormReportContextStateData(context).IsEditingExisting)
      return NativeToolExecutionResult.Reject("formreport_load_not_allowed", "formreport_load is only available for editing an existing report, not creating a report.");
    const trustedId = context.RequirementsObject.ReportId;
    if (trustedId !== null && normalizedId !== trustedId)
      return NativeToolExecutionResult.Reject("formreport_id_mismatch", "formreport_load must use the exact trusted reportId supplied for this update.", { expectedReportId: trustedId, reportId: normalizedId });
    const definition = getCompleteNativeFormReportContextStateData(context).Definition ?? await resources.GetFormReportAsync(normalizedId, cancellationToken) ?? nativeExecutionStateError(`Form Report '${normalizedId}' was not found.`);
    if (definition.FormReport === null)
      throw new NativeReportNullReferenceError();
    if (definition.FormReport.Id !== normalizedId)
      nativeExecutionStateError("The loaded Form Report ID must match its backing ListID and requested reportId.");
    if (definition.ListInfo === null)
      throw new NativeReportNullReferenceError();
    if (definition.ListInfo.ListId !== normalizedId)
      nativeExecutionStateError("The loaded Form Report ID must match its backing ListID and requested reportId.");
    if (getCompleteNativeFormReportContextStateData(context).Definition === null)
      await bindings.accessor.UpdateStateAsync(bindings.contextType, (actual) => bindings.asAgentState({ ...getCompleteNativeFormReportContextStateData(actual), Definition: definition, IsEditingExisting: true }), cancellationToken);
    return NativeToolExecutionResult.Ok({ loaded: true, reportId: normalizedId, definition });
  };
}
var NativeFormReportLoadTool = class _NativeFormReportLoadTool {
  platform;
  static ToolName = "formreport_load";
  policy;
  constructor(platform) {
    this.platform = platform;
    this.policy = platform.CreateDefaultExecutionPolicy();
  }
  get Name() {
    return _NativeFormReportLoadTool.ToolName;
  }
  get EventDisplayName() {
    return "Load Form Report for Editing";
  }
  get Description() {
    return "Load an existing complete Form Report definition by its trusted report ID.";
  }
  get AgentContextType() {
    return this.platform.GetFormReportAgentContextType();
  }
  get Policy() {
    return this.policy;
  }
  CreateEventDescription(call) {
    return this.platform.DescribeEvent(call, ["reportId"]);
  }
  GetInputSchemaJson(_context) {
    return null;
  }
  CreateHandler(context) {
    return createCompleteNativeFormReportLoad(this.platform.GetExecutionBindings(context));
  }
  CreateRegistration() {
    const name = this.Name, eventDisplayName = this.EventDisplayName, description2 = this.Description, policy2 = this.Policy;
    nativeChildNotNull(policy2, "policy");
    return this.platform.CreateRegistration({
      OnDemand: false,
      Name: name,
      EventDisplayName: eventDisplayName,
      AgentContextType: this.AgentContextType,
      Policy: policy2,
      ContinuationFactory: (_context) => null,
      ConnectionCredentialContinuation: null,
      EventDescriptionFactory: (call) => this.CreateEventDescription(call),
      Factory: (context) => {
        nativeChildNotNull(context, "context");
        const handler = this.CreateHandler(context);
        return this.platform.CreateFunction(handler, name, description2, null, this.GetInputSchemaJson(context), false, false);
      }
    });
  }
};

// dist/runtime/native-dashboard-context.js
var NativeDashboardAgentRequirements = class {
  DashboardIntent;
  IsNew;
  ContextScope;
  constructor(values = {}) {
    this.DashboardIntent = values.DashboardIntent === void 0 ? null : values.DashboardIntent;
    this.IsNew = values.IsNew === void 0 ? null : values.IsNew;
    this.ContextScope = values.ContextScope === void 0 ? emptyNativeContextScope : values.ContextScope;
  }
};
var NativeDashboardAgentState = class _NativeDashboardAgentState {
  Definition;
  AppliedChildArtifacts;
  PublishedFilterBindings;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary({ kind: "string" }) : values.AppliedChildArtifacts;
    this.PublishedFilterBindings = values.PublishedFilterBindings === void 0 ? new NativeJsonDictionary(nativeFormulaDashboardFilterBindingJsonType) : values.PublishedFilterBindings;
  }
  WithDefinition(definition) {
    return new _NativeDashboardAgentState({ ...this, Definition: definition.clone() });
  }
};
var nativeDashboardRequirementsType = {
  name: "DashboardAgentRequirements",
  is: (value) => value instanceof NativeDashboardAgentRequirements,
  serialize: writeNativeDashboardRequirements,
  deserialize: (json25) => {
    const value = readNativeDashboardRequirements(json25);
    return value === null ? null : new NativeDashboardAgentRequirements(value);
  },
  scopedRequirements: (value) => value
};
var nativeDashboardStateType = {
  name: "DashboardAgentState",
  is: (value) => value instanceof NativeDashboardAgentState,
  serialize: writeNativeDashboardState,
  deserialize: (json25) => {
    const value = readNativeDashboardState(json25);
    return value === null ? null : new NativeDashboardAgentState(value);
  }
};
function createNativeDashboardContextType(bindings) {
  return {
    name: "DashboardAgentContext",
    is: (value) => value instanceof NativeDashboardAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}
function lastDashboardFrame(scope2) {
  const frames3 = nativeFormReportSource(nativeListObject(scope2).Frames);
  for (let index = frames3.length - 1; index >= 0; index--)
    if (nativeListObject(frames3[index]).Kind === NativeDashboardAgentContext.FrameKind)
      return nativeListObject(frames3[index]);
  return null;
}
var NativeDashboardAgentContext = class _NativeDashboardAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "dashboard";
  AgentType = "DashboardAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeDashboardRequirementsType, nativeDashboardStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  get Variables() {
    return { TempVars: readNativeDashboardIdReferences(this.State.Definition, "tempVars"), Filter: readNativeDashboardIdReferences(this.State.Definition, "filterVars") };
  }
  get Actions() {
    return readNativeDashboardActions(this.State.Definition);
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("DashboardAgent", (execution, requirements2, state2) => new _NativeDashboardAgentContext(execution, requirements2, state2, bindings), NativeDashboardAgentState, {
      requirementsType: nativeDashboardRequirementsType,
      stateType: nativeDashboardStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      rootRequirementsFactory: (task) => this.CreateRootRequirements(task),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, null, bindings),
      restoredChildRequirementsFactory: (creation2, state2) => this.CreateChildRequirements(creation2, state2, bindings),
      stateContextIs: (context) => context instanceof _NativeDashboardAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateInitialRequirements(task, definition, isNew, bindings, dashboardId = null) {
    return new NativeDashboardAgentRequirements({
      DashboardIntent: tryParseNativeDashboardTaskInput(task.TaskInput),
      IsNew: isNew,
      ContextScope: appendNativeContextFrame(emptyNativeContextScope, this.CreateFrameForDefinition(definition, dashboardId, null, bindings))
    });
  }
  BuildModelInstructions(resourceSnapshot) {
    let inherited = super.BuildModelInstructions(resourceSnapshot);
    if (typeof this.Requirements.IsNew === "boolean")
      inherited = "Trusted Dashboard operation: " + (this.Requirements.IsNew ? "create" : "modify") + ". The current Form definition has already been initialized by the caller.\n\n" + inherited;
    const variables = this.Variables, actions3 = this.Actions;
    if (variables.TempVars.length === 0 && variables.Filter.length === 0 && actions3.length === 0)
      return inherited;
    const state2 = "Current Dashboard definition metadata (immutable trusted data):\n" + writeNativeDashboardInstructionMetadata(variables, actions3);
    return isBuilderWhitespace(inherited) ? state2 : inherited + "\n\n" + state2;
  }
  static CreateRootRequirements(task) {
    return new NativeDashboardAgentRequirements({ DashboardIntent: tryParseNativeDashboardTaskInput(task.TaskInput) });
  }
  static CreateChildRequirements(creation2, state2, bindings) {
    const scoped = bindings.ScopedRequirements(creation2.ParentContext.RequirementsObject), parentScope = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
    let scope2 = appendNativeContextFrames(nativeListObject(parentScope), creation2.AdditionalContextFrames);
    const definition = state2?.Definition;
    if (definition != null) {
      const existingLayoutId = lastDashboardFrame(scope2)?.ObjectKey ?? null;
      scope2 = replaceOrAppendNativeContextFrame(scope2, this.CreateFrameForDefinition(definition, resolveNativeDashboardFrameObjectKey(definition) ?? existingLayoutId, state2.PublishedFilterBindings, bindings));
    }
    const intent = creation2.PlanDetails !== null && creation2.TaskKey !== null && !isBuilderWhitespace(creation2.TaskKey) ? creation2.PlanDetails.clone() : tryParseNativeDashboardTaskInput(creation2.Task.TaskInput);
    return new NativeDashboardAgentRequirements({ DashboardIntent: intent, IsNew: readNativeDashboardIsNew(creation2.Task.TaskInput), ContextScope: scope2 });
  }
  CreateFrame(layoutId) {
    return _NativeDashboardAgentContext.CreateFrameForDefinition(this.State.Definition, layoutId, this.State.PublishedFilterBindings, this.Bindings);
  }
  static CreateFrameForDefinition(definition, layoutId, published, bindings) {
    return createNativeContextFrame(this.FrameKind, layoutId, nativeFormulaDashboardFrameValue(createNativeDashboardFrameData(definition, published, bindings.JsonDomHashContext)));
  }
  CreateCurrentFrame(parentScope) {
    const layoutId = lastDashboardFrame(this.Requirements.ContextScope)?.ObjectKey ?? null, frame2 = this.CreateFrame(layoutId), parents = nativeFormReportSource(nativeListObject(parentScope).Frames);
    const index = [...parents].findIndex((item) => nativeListObject(item).Kind === _NativeDashboardAgentContext.FrameKind);
    if (index < 0)
      return appendNativeContextFrame(parentScope, frame2);
    const frames3 = [...parents];
    frames3[index] = frame2;
    return { ...parentScope, Frames: frames3 };
  }
  static PrepareFilterBinding(agentContext, control, dataContext) {
    if (!(agentContext instanceof _NativeDashboardAgentContext) || dataContext === null)
      return null;
    return prepareNativeDashboardControlFilterBinding(control, dataContext, agentContext.Bindings);
  }
  static PublishControlFilterBindingAsync(accessor, control, dataContext, bindings, cancellationToken) {
    return this.PublishFilterBindingAsync(accessor, this.PrepareFilterBinding(accessor.Current, control, dataContext), bindings, cancellationToken);
  }
  static PublishFilterBindingAsync(accessor, binding2, bindings, cancellationToken) {
    if (binding2 === null)
      return Promise.resolve();
    return accessor.UpdateStateAsync(createNativeDashboardContextType(bindings), (current) => {
      const published = current.State.PublishedFilterBindings;
      if (published === null)
        throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'dictionary')", null, "dictionary");
      const values = new NativeJsonDictionary(nativeFormulaDashboardFilterBindingJsonType, published);
      values.set(binding2.FilterVariableId, binding2);
      return new NativeDashboardAgentState({ ...current.State, PublishedFilterBindings: values });
    }, cancellationToken);
  }
};

// dist/runtime/native-specialized-control-state.js
var ns4 = "Akmii.AIBuilder.Engine.Context.";
var string7 = { kind: "string" };
var element4 = { kind: "json-element", nullable: true };
var dictionary4 = (value) => ({ kind: "dictionary", value, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" });
var sceneSlot = {
  kind: "object",
  name: ns4 + "WorkflowCollectionSceneSlot",
  constructorParameters: true,
  members: [{ name: "NvLabel", type: string7 }, { name: "Type", type: string7 }]
};
var nativeWorkflowCollectionSampleSelectionJsonType = {
  kind: "object",
  name: ns4 + "WorkflowCollectionSampleSelection",
  constructorParameters: true,
  members: [
    { name: "SampleId", type: string7 },
    { name: "SampleFile", type: string7 },
    { name: "RootType", type: string7 },
    { name: "PrimaryCollectionNodeId", type: string7 },
    { name: "FallbackUsed", type: { kind: "boolean" } },
    { name: "RequestedCapabilities", type: { kind: "array", element: string7 }, constructorParameter: false, defaultValue: [] },
    { name: "SceneSlots", type: dictionary4(sceneSlot), constructorParameter: false, defaultValue: /* @__PURE__ */ new Map() }
  ]
};
function requirementsType2(name) {
  return { kind: "object", name: ns4 + name, constructorParameters: true, members: [
    { name: "ControlIntent", type: { kind: "json-element" } },
    { name: "ContextScope", type: nativeContextScopeChainJsonType, constructorParameter: false, defaultValue: { Frames: [] } }
  ] };
}
function stateType3(name, extra = []) {
  return {
    kind: "object",
    name: ns4 + name,
    members: [
      { name: "Definition", type: element4 },
      ...extra,
      { name: "AppliedChildArtifacts", type: dictionary4(string7), defaultValue: /* @__PURE__ */ new Map() },
      { name: "PendingFormulaArtifacts", type: dictionary4(nativeControlFormulaArtifactJsonType), defaultValue: /* @__PURE__ */ new Map() }
    ]
  };
}
var NativeSpecializedControlStateBase = class {
  Definition;
  AppliedChildArtifacts;
  PendingFormulaArtifacts;
  constructor(values) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary(string7) : values.AppliedChildArtifacts;
    this.PendingFormulaArtifacts = values.PendingFormulaArtifacts === void 0 ? new NativeJsonDictionary(nativeControlFormulaArtifactJsonType) : values.PendingFormulaArtifacts;
  }
};
function createRequirementsCodec(name, ctor) {
  const descriptor = requirementsType2(name);
  return {
    name,
    is: (value) => value instanceof ctor,
    scopedRequirements: (value) => value,
    serialize: (value) => serializeNativeJson({ ControlIntent: value.ControlIntent, ContextScope: value.ContextScope }, descriptor, "context"),
    deserialize(json25) {
      const value = deserializeNativeJson(json25, descriptor, "context");
      return value === null ? null : new ctor(value.ControlIntent, value.ContextScope);
    }
  };
}
function createStateCodec(name, descriptor, ctor) {
  return {
    name,
    is: (value) => value instanceof ctor,
    serialize: (value) => serializeNativeJson(value, descriptor, "context"),
    deserialize(json25) {
      const value = deserializeNativeJson(json25, descriptor, "context");
      return value === null ? null : new ctor(value);
    }
  };
}
var NativeWorkflowTableControlAgentRequirements = class {
  ControlIntent;
  ContextScope;
  constructor(ControlIntent, ContextScope = emptyNativeContextScope) {
    this.ControlIntent = ControlIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowTableControlAgentState = class _NativeWorkflowTableControlAgentState extends NativeSpecializedControlStateBase {
  constructor(values = {}) {
    super(values);
  }
  WithDefinition(definition) {
    return new _NativeWorkflowTableControlAgentState({ ...this, Definition: definition });
  }
};
var nativeWorkflowTableControlRequirementsType = createRequirementsCodec("WorkflowTableControlAgentRequirements", NativeWorkflowTableControlAgentRequirements);
var nativeWorkflowTableControlStateType = createStateCodec("WorkflowTableControlAgentState", stateType3("WorkflowTableControlAgentState"), NativeWorkflowTableControlAgentState);
var NativeWorkflowKanbanControlAgentRequirements = class {
  ControlIntent;
  ContextScope;
  constructor(ControlIntent, ContextScope = emptyNativeContextScope) {
    this.ControlIntent = ControlIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowKanbanControlAgentState = class _NativeWorkflowKanbanControlAgentState extends NativeSpecializedControlStateBase {
  ResolvedDataSource;
  ResolvedFields;
  constructor(values = {}) {
    super(values);
    this.ResolvedDataSource = values.ResolvedDataSource === void 0 ? null : values.ResolvedDataSource;
    this.ResolvedFields = values.ResolvedFields === void 0 ? null : values.ResolvedFields;
  }
  WithDefinition(definition) {
    return new _NativeWorkflowKanbanControlAgentState({ ...this, Definition: definition });
  }
};
var nativeWorkflowKanbanControlRequirementsType = createRequirementsCodec("WorkflowKanbanControlAgentRequirements", NativeWorkflowKanbanControlAgentRequirements);
var nativeWorkflowKanbanControlStateType = createStateCodec("WorkflowKanbanControlAgentState", stateType3("WorkflowKanbanControlAgentState", [{ name: "ResolvedDataSource", type: element4 }, { name: "ResolvedFields", type: element4 }]), NativeWorkflowKanbanControlAgentState);
var NativeWorkflowGanttControlAgentRequirements = class {
  ControlIntent;
  ContextScope;
  constructor(ControlIntent, ContextScope = emptyNativeContextScope) {
    this.ControlIntent = ControlIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowGanttControlAgentState = class _NativeWorkflowGanttControlAgentState extends NativeSpecializedControlStateBase {
  constructor(values = {}) {
    super(values);
  }
  WithDefinition(definition) {
    return new _NativeWorkflowGanttControlAgentState({ ...this, Definition: definition });
  }
};
var nativeWorkflowGanttControlRequirementsType = createRequirementsCodec("WorkflowGanttControlAgentRequirements", NativeWorkflowGanttControlAgentRequirements);
var nativeWorkflowGanttControlStateType = createStateCodec("WorkflowGanttControlAgentState", stateType3("WorkflowGanttControlAgentState"), NativeWorkflowGanttControlAgentState);
var NativeWorkflowCollectionControlAgentRequirements = class {
  ControlIntent;
  ContextScope;
  constructor(ControlIntent, ContextScope = emptyNativeContextScope) {
    this.ControlIntent = ControlIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowCollectionControlAgentState = class _NativeWorkflowCollectionControlAgentState extends NativeSpecializedControlStateBase {
  SelectedSample;
  CardTemplateBodyReplaced;
  constructor(values = {}) {
    super(values);
    this.SelectedSample = values.SelectedSample === void 0 ? null : values.SelectedSample;
    this.CardTemplateBodyReplaced = values.CardTemplateBodyReplaced ?? false;
  }
  WithDefinition(definition) {
    return new _NativeWorkflowCollectionControlAgentState({ ...this, Definition: definition });
  }
};
var nativeWorkflowCollectionControlRequirementsType = createRequirementsCodec("WorkflowCollectionControlAgentRequirements", NativeWorkflowCollectionControlAgentRequirements);
var nativeWorkflowCollectionControlStateType = createStateCodec("WorkflowCollectionControlAgentState", stateType3("WorkflowCollectionControlAgentState", [{ name: "SelectedSample", type: nativeWorkflowCollectionSampleSelectionJsonType }, { name: "CardTemplateBodyReplaced", type: { kind: "boolean" } }]), NativeWorkflowCollectionControlAgentState);
var NativeWorkflowSublistControlAgentRequirements = class {
  ControlIntent;
  ContextScope;
  constructor(ControlIntent, ContextScope = emptyNativeContextScope) {
    this.ControlIntent = ControlIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowSublistControlAgentState = class _NativeWorkflowSublistControlAgentState extends NativeSpecializedControlStateBase {
  OperationColumnIds;
  constructor(values = {}) {
    super(values);
    this.OperationColumnIds = values.OperationColumnIds === void 0 ? [] : values.OperationColumnIds;
  }
  WithDefinition(definition) {
    return new _NativeWorkflowSublistControlAgentState({ ...this, Definition: definition });
  }
};
var nativeWorkflowSublistControlRequirementsType = createRequirementsCodec("WorkflowSublistControlAgentRequirements", NativeWorkflowSublistControlAgentRequirements);
var nativeWorkflowSublistControlStateType = createStateCodec("WorkflowSublistControlAgentState", stateType3("WorkflowSublistControlAgentState", [{ name: "OperationColumnIds", type: { kind: "array", element: string7 }, defaultValue: [] }]), NativeWorkflowSublistControlAgentState);
var NativeDashboardAnalyticsControlAgentRequirements = class {
  ControlIntent;
  ContextScope;
  constructor(ControlIntent, ContextScope = emptyNativeContextScope) {
    this.ControlIntent = ControlIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeDashboardAnalyticsControlAgentState = class _NativeDashboardAnalyticsControlAgentState extends NativeSpecializedControlStateBase {
  constructor(values = {}) {
    super(values);
  }
  WithDefinition(definition) {
    return new _NativeDashboardAnalyticsControlAgentState({ ...this, Definition: definition.clone() });
  }
};
var nativeDashboardAnalyticsControlRequirementsType = createRequirementsCodec("DashboardAnalyticsControlAgentRequirements", NativeDashboardAnalyticsControlAgentRequirements);
var nativeDashboardAnalyticsControlStateType = createStateCodec("DashboardAnalyticsControlAgentState", stateType3("DashboardAnalyticsControlAgentState"), NativeDashboardAnalyticsControlAgentState);
function createNativeSpecializedControlModelStateBindings() {
  return {
    Table: { StateType: nativeWorkflowTableControlStateType, GetPendingFormulaArtifacts: (state2) => state2.PendingFormulaArtifacts },
    Kanban: { StateType: nativeWorkflowKanbanControlStateType, GetPendingFormulaArtifacts: (state2) => state2.PendingFormulaArtifacts },
    Gantt: { StateType: nativeWorkflowGanttControlStateType, GetPendingFormulaArtifacts: (state2) => state2.PendingFormulaArtifacts },
    Collection: { StateType: nativeWorkflowCollectionControlStateType, GetPendingFormulaArtifacts: (state2) => state2.PendingFormulaArtifacts, GetSelectedSample: (state2) => state2.SelectedSample },
    Sublist: { StateType: nativeWorkflowSublistControlStateType, GetPendingFormulaArtifacts: (state2) => state2.PendingFormulaArtifacts },
    Analytics: { StateType: nativeDashboardAnalyticsControlStateType, GetPendingFormulaArtifacts: (state2) => state2.PendingFormulaArtifacts }
  };
}

// dist/runtime/native-control-context.js
var ns5 = "Akmii.AIBuilder.Engine.Context.";
var string8 = { kind: "string" };
var requirementsJsonType3 = { kind: "object", name: ns5 + "WorkflowControlAgentRequirements", constructorParameters: true, members: [
  { name: "ControlIntent", type: { kind: "json-element" } },
  { name: "ContextScope", type: nativeContextScopeChainJsonType, constructorParameter: false, defaultValue: { Frames: [] } }
] };
var dictionary5 = (value) => ({ kind: "dictionary", value, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" });
var stateJsonType = { kind: "object", name: ns5 + "WorkflowControlAgentState", members: [
  { name: "Definition", type: { kind: "json-element", nullable: true } },
  { name: "AppliedChildArtifacts", type: dictionary5(string8), defaultValue: /* @__PURE__ */ new Map() },
  { name: "PendingFormulaArtifacts", type: dictionary5(nativeControlFormulaArtifactJsonType), defaultValue: /* @__PURE__ */ new Map() },
  { name: "PendingExpressionArtifacts", type: dictionary5(nativeControlExpressionArtifactJsonType), defaultValue: /* @__PURE__ */ new Map() }
] };
var NativeWorkflowControlAgentRequirements = class {
  ControlIntent;
  ContextScope;
  constructor(ControlIntent, ContextScope = emptyNativeContextScope) {
    this.ControlIntent = ControlIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowControlAgentState = class _NativeWorkflowControlAgentState {
  Definition;
  AppliedChildArtifacts;
  PendingFormulaArtifacts;
  PendingExpressionArtifacts;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary(string8) : values.AppliedChildArtifacts;
    this.PendingFormulaArtifacts = values.PendingFormulaArtifacts === void 0 ? new NativeJsonDictionary(nativeControlFormulaArtifactJsonType) : values.PendingFormulaArtifacts;
    this.PendingExpressionArtifacts = values.PendingExpressionArtifacts === void 0 ? new NativeJsonDictionary(nativeControlExpressionArtifactJsonType) : values.PendingExpressionArtifacts;
  }
  WithDefinition(definition) {
    return new _NativeWorkflowControlAgentState({ ...this, Definition: definition });
  }
};
var nativeWorkflowControlRequirementsType = {
  name: "WorkflowControlAgentRequirements",
  is: (value) => value instanceof NativeWorkflowControlAgentRequirements,
  scopedRequirements: (value) => value,
  serialize: (value) => serializeNativeJson({ ControlIntent: value.ControlIntent, ContextScope: value.ContextScope }, requirementsJsonType3, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, requirementsJsonType3, "context");
    return value === null ? null : new NativeWorkflowControlAgentRequirements(value.ControlIntent, value.ContextScope);
  }
};
var nativeWorkflowControlStateType = {
  name: "WorkflowControlAgentState",
  is: (value) => value instanceof NativeWorkflowControlAgentState,
  serialize: (value) => serializeNativeJson({
    Definition: value.Definition,
    AppliedChildArtifacts: value.AppliedChildArtifacts,
    PendingFormulaArtifacts: value.PendingFormulaArtifacts,
    PendingExpressionArtifacts: value.PendingExpressionArtifacts
  }, stateJsonType, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, stateJsonType, "context");
    return value === null ? null : new NativeWorkflowControlAgentState(value);
  }
};
function createNativeWorkflowControlContextType(bindings) {
  return {
    name: "WorkflowControlAgentContext",
    is: (value) => value instanceof NativeWorkflowControlAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}
function nullReference5() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var NativeWorkflowControlAgentContext = class _NativeWorkflowControlAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.form.control";
  AgentType = "FormControlAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowControlRequirementsType, nativeWorkflowControlStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("FormControlAgent", (execution, requirements2, state2) => new _NativeWorkflowControlAgentContext(execution, requirements2, this.InitializeUpdateDefinition(requirements2, state2), bindings), NativeWorkflowControlAgentState, {
      requirementsType: nativeWorkflowControlRequirementsType,
      stateType: nativeWorkflowControlStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeWorkflowControlAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static InitializeUpdateDefinition(requirements2, state2) {
    if (state2.Definition !== null || requirements2.ControlIntent.valueKind !== "Object")
      return state2;
    const operation4 = requirements2.ControlIntent.tryGetProperty("operation");
    if (operation4?.valueKind !== "String" || operation4.getString() !== "update")
      return state2;
    const existing = requirements2.ControlIntent.tryGetProperty("existingControl");
    return existing?.valueKind === "Object" ? new NativeWorkflowControlAgentState({ ...state2, Definition: existing }) : state2;
  }
  static CreateChildRequirements(creation2, bindings) {
    const intent = resolveNativeWorkflowDelegatedIntent(creation2), scoped = bindings.ScopedRequirements(creation2.ParentContext.RequirementsObject);
    const inheritedScope = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
    let scope2 = creation2.ParentContext instanceof NativeDashboardAgentContext ? creation2.ParentContext.CreateCurrentFrame(inheritedScope) : creation2.ParentContext instanceof NativeListFormAgentContext ? creation2.ParentContext.CreateCurrentFrame(inheritedScope) : bindings.WorkflowScope.InheritWorkflowScope(creation2);
    scope2 = appendNativeContextFrames(scope2, this.ExtractIdentityFrames(intent));
    if (creation2.AdditionalContextFrames === null)
      nullReference5();
    for (const frame2 of creation2.AdditionalContextFrames) {
      if (frame2 === null)
        nullReference5();
      scope2 = frame2.Kind === "workflow.form" || frame2.Kind === "workflow.control.schema" ? replaceOrAppendNativeContextFrame(scope2, frame2) : appendNativeContextFrame(scope2, frame2);
    }
    return this.CreateRequirements(intent, scope2, creation2.TargetObjectKey);
  }
  static CreateRootRequirements(workflow, intent, bindings) {
    return this.CreateRequirements(intent, appendNativeContextFrames(bindings.WorkflowScope.CreateRootWorkflowScope(workflow), this.ExtractIdentityFrames(intent)), null);
  }
  static ExtractIdentityFrames(intent) {
    const identities2 = intent.valueKind === "Object" ? intent.tryGetProperty("identities") : void 0;
    if (identities2?.valueKind !== "Array")
      return [];
    const result = [], seen = /* @__PURE__ */ new Set();
    for (const identity2 of identities2.enumerateArray()) {
      if (identity2.valueKind !== "Object")
        continue;
      const id3 = identity2.tryGetProperty("id");
      if (id3?.valueKind !== "String")
        continue;
      const name = identity2.tryGetProperty("name");
      if (name?.valueKind !== "String")
        continue;
      const type3 = identity2.tryGetProperty("type");
      if (type3?.valueKind !== "String")
        continue;
      if (isBuilderWhitespace(id3.getString()) || isBuilderWhitespace(name.getString()) || isBuilderWhitespace(type3.getString()))
        continue;
      const value = { Id: trimBuilderWhitespace(id3.getString()), Name: trimBuilderWhitespace(name.getString()), Type: trimBuilderWhitespace(type3.getString()) };
      const frame2 = createNativeContextFrame("workflow.identity", value.Id, { value, type: nativeWorkflowIdentityContextJsonType });
      if (!seen.has(frame2.ObjectKey)) {
        seen.add(frame2.ObjectKey);
        result.push(frame2);
      }
    }
    return result;
  }
  static CreateRequirements(intent, parentScope, targetKey2) {
    const frame2 = createNativeContextFrame(this.FrameKind, targetKey2 ?? resolveNativeWorkflowObjectKey(intent, "targetControlId", "controlId", "id", "key"));
    return new NativeWorkflowControlAgentRequirements(intent, appendNativeContextFrame(parentScope, frame2));
  }
  BuildModelInstructions(_resourceSnapshot) {
    return buildNativeWorkflowControlModelContext(this.Requirements, this.Plan, this.State, {
      ...this.Bindings.Model,
      ...createNativeSpecializedControlModelStateBindings(),
      ControlStateType: nativeWorkflowControlStateType,
      CreateFrame: createNativeContextFrame,
      JsonDomHashContext: this.Bindings.JsonDomHashContext
    });
  }
};

// dist/runtime/native-list-execution-frame.js
function readNativeListDesignPlanExecutionFrame(scope2) {
  const frames3 = nativeListObject(scope2).Frames;
  nativeListEnumerable(frames3);
  for (let index = frames3.length - 1; index >= 0; index--) {
    const frame2 = nativeListObject(frames3[index]);
    if (frame2.Kind === NativeDesignPlanExecutionFrame.Kind)
      return nativeContextFrameData(frame2, nativeDesignPlanExecutionFrameJsonType);
  }
  return null;
}

// dist/runtime/native-workflow-initialize.js
var variablesSchemaPath = "schemas/workflow/variables/schema.json";
var workflowIntentJson = `{
  "type":"object","additionalProperties":false,"required":["key","name","description","workflowType"],
  "properties":{
    "key":{"type":"string","minLength":1,"maxLength":100,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$","description":"Immutable Workflow key for a new Workflow."},
    "name":{"type":"string","minLength":1,"maxLength":200},"description":{"type":"string","maxLength":2000},
    "workflowType":{"type":"integer","enum":[1,2,3],"description":"Immutable Yeeflow Workflow type for a new Workflow: 1 for list, 2 for approval, and 3 for scheduled."}
  }
}`;
var nativeWorkflowInitializeParameters = [
  { Name: "workflow", ClrType: "System.Text.Json.JsonElement", Description: "New Workflow identity and metadata. Include workflowType: 1=list, 2=approval, or 3=scheduled.", Optional: false },
  { Name: "variables", ClrType: "System.Text.Json.JsonElement", Description: "Complete initial Workflow variable registry for the new Workflow.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
function buildNativeWorkflowInitializeInputSchema(context) {
  nativeChildNotNull(context.ResourceSnapshot.Resources, "source");
  let document = null;
  for (const resource of context.ResourceSnapshot.Resources) {
    if (resource === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (resource.RelativePath !== null && ordinalIgnoreCaseKey(resource.RelativePath) === ordinalIgnoreCaseKey(variablesSchemaPath)) {
      if (document !== null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
      document = resource;
    }
  }
  const text26 = document?.Content ?? nativeChildConfigurationError(`WorkflowAgent must preload '${variablesSchemaPath}' before workflow_initialize can be created.`);
  const parse2 = (json25) => NativeJsonDomNode.parse(json25, void 0, {}, context.JsonDomHashContext);
  const variablesSchema = parse2(text26)?.asObject() ?? nativeChildConfigurationError(`Workflow variable Schema '${variablesSchemaPath}' must be a JSON object.`);
  const variableDefinitions = variablesSchema.get("$defs")?.asObject() ?? nativeChildConfigurationError(`Workflow variable Schema '${variablesSchemaPath}' must define its reusable contracts.`);
  const variablesContract = variablesSchema.deepClone().asObject();
  variablesContract.remove("$defs");
  const definitions = variableDefinitions.deepClone().asObject();
  definitions.set("workflowIntent", parse2(workflowIntentJson));
  const schema = parse2(`{"type":"object","additionalProperties":false,"required":["workflow","variables"],"properties":{
    "workflow":{"$ref":"#/$defs/workflowIntent","description":"New Workflow identity, metadata, and immutable workflowType. Use workflowType=2 for an approval Workflow."}
  }}`).asObject();
  schema.get("properties").asObject().set("variables", variablesContract.deepClone());
  schema.set("$defs", definitions);
  schema.get("properties").get("variables").asObject().set("description", parse2('"Complete initial variable registry for a new Workflow. Add one compatible basic variable plus any supporting listref definitions for every persisted Form field already confirmed by the request before delegating Form creation. Required when creating. Empty arrays are allowed only when the Workflow genuinely has no persisted fields."'));
  return schema.toJsonString();
}
var NativeWorkflowInitializeTool = class _NativeWorkflowInitializeTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_initialize";
  policy;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
    this.policy = this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false, true));
  }
  get Name() {
    return _NativeWorkflowInitializeTool.ToolName;
  }
  get EventDisplayName() {
    return "Create Workflow";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Policy() {
    return this.policy;
  }
  get Description() {
    return "Create and initialize the current Workflow exactly once. Pass workflow with key, name, description, and workflowType (1=list, 2=approval, 3=scheduled), plus variables. Put every named or typed business value in variables.basic, including persisted Form fields, QueryData fieldMap targets, routing values, and values referenced by later nodes or formulas, plus any supporting listref definitions. variables.tempVars is only for runtime ID references shaped exactly as {id}; never add name, type, or value and never use it for a QueryData output or routing value. Do not supply or change an ID. This Tool is only available for a new, Engine-owned Definition; the delegating Engine assigns its ID when it persists the result. An empty variable registry is valid only when the new Workflow genuinely has no persisted fields.";
  }
  get Parameters() {
    return nativeWorkflowInitializeParameters;
  }
  GetInputSchemaJson(context) {
    return buildNativeWorkflowInitializeInputSchema(this.bindings.GetExecutionBindings(context));
  }
  CreateEventDescription(call) {
    const args = this.Platform.GetCallArguments(call);
    if (args === null)
      return this.DescribeEvent(call, null);
    const found = this.Platform.TryGetCallArgument(args, "workflow");
    if (found.Found) {
      const value = found.Value;
      if (value !== null) {
        const workflow = value instanceof NativeJsonElement ? value : this.Platform.SerializeDefaultToElement(value);
        if (workflow.valueKind === "Object") {
          const nameProperty = workflow.tryGetProperty("name"), keyProperty = workflow.tryGetProperty("key");
          const name = nameProperty?.valueKind === "String" ? nameProperty.getString() : null, key2 = keyProperty?.valueKind === "String" ? keyProperty.getString() : null;
          if (name !== null && key2 !== null && !isBuilderWhitespace(name) && !isBuilderWhitespace(key2))
            return `'${name}' (key=${key2})`;
        }
      }
    }
    return this.DescribeEvent(call, ["workflow.name", "workflow.key"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowInitializeHandler(this.bindings.GetExecutionBindings(context)), this.Parameters);
  }
};
function createNativeWorkflowInitializeHandler(context) {
  const inputSchema = buildNativeWorkflowInitializeInputSchema(context);
  return async (workflow, variables, signal) => {
    const current = context.AgentContext.GetRequired(context.WorkflowContextType), existing = current.State.WorkflowDefinition;
    if (existing !== null)
      return NativeToolExecutionResult.Reject("workflow_already_initialized", `Workflow '${existing.Key ?? ""}' is already initialized.`, { key: existing.Key });
    const inputNode = new NativeJsonDomObject([
      ["workflow", NativeJsonDomNode.parse(workflow.getRawText(), void 0, {}, context.JsonDomHashContext)],
      ["variables", NativeJsonDomNode.parse(variables.getRawText(), void 0, {}, context.JsonDomHashContext)]
    ], void 0, context.JsonDomHashContext);
    const input2 = new NativeJsonElement(inputNode.toJsonString("default"));
    const result = compileNativeJsonSchemaRaw(inputSchema).evaluateHierarchyText(input2.getRawText());
    if (!result.valid) {
      const issues = [...new Set(getNativeSchemaListDetails(result).filter((detail2) => !detail2.valid).map((detail2) => `${detail2.path} [${detail2.evaluationPath}]`))].slice(0, 20);
      return NativeToolExecutionResult.Reject("workflow_initialization_invalid", "Workflow initialization input does not match the authoritative Schema.", { issues });
    }
    let requirements2;
    try {
      requirements2 = readNativeWorkflowInitializationRequirements(input2);
    } catch (error2) {
      if (!(error2 instanceof NativeChildRuntimeError) || error2.exceptionType !== "AIPlanningException")
        throw error2;
      return NativeToolExecutionResult.Reject("workflow_initialization_invalid", error2.message);
    }
    const definition = requirements2.Workflow, variablesValue = requirements2.Variables;
    const scope2 = current.Requirements?.ContextScope;
    const frame2 = scope2 ? readNativeListDesignPlanExecutionFrame(scope2) : null;
    if (frame2) {
      const plan2 = context.ReportPlan, reference2 = frame2.PlanRef;
      const tree = plan2 && reference2 ? await plan2.store.GetAsync(plan2.tenantId, reference2.RevisionId, signal) : null;
      if (!plan2 || !reference2 || !tree?.Revision || tree.Revision.ChatId !== plan2.chatId || tree.Revision.TreeHash !== frame2.TreeHash)
        return NativeToolExecutionResult.Reject("approved_workflow_plan_unavailable", "The fixed Workflow plan is unavailable.");
      const source2 = plan2.validator.Resolve(tree, reference2).Contract?.WorkflowReportSource;
      if (source2) {
        try {
          if (definition.Key !== source2.WorkflowKey)
            throw new NativeChildRuntimeError("InvalidDataException", "Workflow key does not match the approved Form Report source.");
          const normalized = new NativeJsonElement(serializeNativeJson(variablesValue, nativeWorkflowVariablesJsonType, "context"));
          NativeFormReportPlanCompletionCore.RequireDeclaredWorkflowFields(normalized, source2.Fields ?? []);
        } catch (error2) {
          if (!(error2 instanceof NativeChildRuntimeError) || error2.exceptionType !== "InvalidDataException")
            throw error2;
          return NativeToolExecutionResult.Reject("workflow_report_source_mismatch", error2.message, { retryable: true });
        }
      }
    }
    await context.AgentContext.UpdateStateAsync(context.WorkflowContextType, (current2) => current2.State.Initialize(requirements2), signal);
    if (definition === null || variablesValue === null || variablesValue.Basic === null || variablesValue.ListReferences === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    return new NativeToolExecutionResult({
      initialized: true,
      id: definition.Id,
      key: definition.Key,
      workflowType: definition.WorkflowType,
      variableCount: variablesValue.Basic.length,
      listReferenceCount: variablesValue.ListReferences.length
    });
  };
}

// dist/runtime/form-report-native-update.js
function matches4(error2, families, actual) {
  if (error2 instanceof NativeSchemaBuildError && families.includes("JsonSchemaException"))
    return true;
  if (error2 instanceof NativeJsonParseError && families.includes("JsonException"))
    return true;
  if (error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError || error2 instanceof NativeChildRuntimeError) {
    if (families.includes("ArgumentException") && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
      return true;
    if (families.includes("JsonException") && ["JsonException", "JsonReaderException"].includes(error2.exceptionType))
      return true;
    if (families.includes("InvalidOperationException") && error2.exceptionType === "ObjectDisposedException")
      return true;
    if (families.some((family) => family === error2.exceptionType))
      return true;
  }
  return families.some((family) => actual(error2, family));
}
var message = (error2) => error2 instanceof NativeSchemaBuildError ? error2.nativeMessage : error2.message;
var mutationInputType = { kind: "object", name: "FormReportMutateTool.Input", members: [
  { name: "name", type: { kind: "string" } },
  { name: "description", type: { kind: "string" } },
  { name: "settings", type: { kind: "json-element" } }
] };
var is = (bindings, error2, families) => matches4(error2, families, (value, family) => bindings.exceptionIs(value, family));
var hashDefinition = (bindings, value) => bindings.hashDefinition === void 0 ? hashNativeDesignPlanValue(value, nativeFormReportDefinitionJsonType) : bindings.hashDefinition(value);
var hashOperations = (bindings, value) => bindings.hashOperations === void 0 ? hashNativeDesignPlanValue(value, { kind: "json-element" }) : bindings.hashOperations(value);
var viewProgress = (bindings, definition, plans, category2) => completeNativeFormReportViewProgress(definition, plans, category2, (plan2, view, fields, currentCategory) => validateCompleteNativeReportViewResult(plan2, view, fields, bindings.ViewResultOperations, currentCategory), (error2) => is(bindings, error2, ["ArgumentException"]));
function resultValid(bindings, definition) {
  const schema = compileNativeJsonSchemaRaw(bindings.schemas.resultSchemaJson, bindings.schemas.options);
  const input2 = new NativeJsonElement(writeCompleteNativeFormReportDefinition(definition), { maxDepth: 224 });
  return schema.evaluateHierarchyText(input2.getRawText()).valid;
}
function createCompleteNativeFormReportPrepareUpdate(bindings) {
  return async (signal) => {
    const agent2 = bindings.accessor.GetRequired(bindings.contextType), state2 = getCompleteNativeFormReportContextStateData(agent2), definition = state2.Definition;
    if (!state2.IsEditingExisting || definition === null)
      return NativeToolExecutionResult.Reject("formreport_update_baseline_missing", "Load the existing Form Report before preparing an update.");
    const info = nativeFormReportNotNull(definition.FormReport), requirements2 = agent2.RequirementsObject;
    if (info.Id !== requirements2.ReportId && requirements2.ReportId !== null || info.DefKey !== requirements2.WorkflowKey && requirements2.WorkflowKey !== null)
      return NativeToolExecutionResult.Reject("formreport_update_target_mismatch", "The loaded report differs from the trusted update target.");
    if (state2.UpdateBaseline === null) {
      if (nativeFormReportNotNull(definition.ListInfo).ListId !== info.Id || !resultValid(bindings, definition))
        return NativeToolExecutionResult.Reject("formreport_update_baseline_invalid", "The loaded Form Report baseline is not a valid complete definition.");
      let plans;
      try {
        plans = await loadCompleteNativeReportViewPlans(bindings.ApprovedViewPlanOperations, signal);
      } catch (error2) {
        if (is(bindings, error2, ["ArgumentException"]))
          return NativeToolExecutionResult.Reject("report_view_plan_invalid", message(error2));
        throw error2;
      }
      const category2 = completeNativeReportViewApplicationCategory(plans, () => bindings.ApprovedViewPlanOperations.GetRequiredApplicationScope()), progress = viewProgress(bindings, definition, plans, category2);
      await bindings.accessor.UpdateStateAsync(bindings.contextType, (current) => bindings.asAgentState({
        ...getCompleteNativeFormReportContextStateData(current),
        UpdateBaseline: definition,
        UpdateBaselineHash: hashDefinition(bindings, definition),
        UpdateOperationsHash: null,
        ApprovedViews: plans,
        ApprovedViewApplicationCategory: category2,
        CustomViewsPending: progress.Pending,
        AppliedCustomViewIds: progress.Verified
      }), signal);
    }
    return NativeToolExecutionResult.Ok(describeCompleteNativeFormReportUpdate(getCompleteNativeFormReportContextStateData(bindings.accessor.GetRequired(bindings.contextType))));
  };
}
async function normalizeAdded(bindings, settings, added, workflow) {
  const hashContext = bindings.schemas.snapshot.jsonDomHashContext;
  function* selectedFields() {
    for (const field of nativeFormReportNotNull(settings.get("Fields")).asArray())
      if (added.has(nativeFormReportNotNull(nativeFormReportNotNull(field).get("Key")).getValue("System.String")))
        yield nativeFormReportNotNull(field).deepClone();
  }
  const selected2 = new NativeJsonDomObject([
    ["Fields", new NativeJsonDomArray([...selectedFields()], void 0, hashContext)],
    ["SubListID", nativeFormReportNotNull(settings.get("SubListID")).deepClone()]
  ], void 0, hashContext);
  normalizeCompleteNativeFormReportSystemFields(selected2);
  if ([...nativeFormReportNotNull(selected2.get("Fields")).asArray()].some((field) => nativeFormReportNotNull(field).get("IsSystem")?.getValue("System.Boolean") !== true)) {
    normalizeCompleteNativeFormReportSourceFields(selected2, workflow.Variables);
  }
  const fields = nativeFormReportNotNull(settings.get("Fields")).asArray();
  for (const field of nativeFormReportNotNull(selected2.get("Fields")).asArray()) {
    const key2 = nativeFormReportNotNull(nativeFormReportNotNull(field).get("Key")).getValue("System.String");
    fields.setAt(fields.indexOf(findCompleteNativeFormReportMutationField(fields, key2)), nativeFormReportNotNull(field).deepClone());
  }
}
async function approvedFields(bindings, agent2, settings, signal) {
  buildCompleteNativeFormReportInputSchema(bindings.schemas.resultSchemaJson, bindings.schemas.snapshot.jsonDomHashContext);
  return validateCompleteNativeFormReportApprovedFields(agent2.RequirementsObject.ContextScope, settings, bindings.tenantId, bindings.chatId, bindings.approvedFields, signal);
}
function createCompleteNativeFormReportMutate(bindings) {
  return async (operations2, signal) => {
    try {
      const agent2 = bindings.accessor.GetRequired(bindings.contextType);
      checkCompleteNativeFormReportPrepared(getCompleteNativeFormReportContextStateData(agent2), (value) => hashDefinition(bindings, value));
      if (operations2.valueKind !== "Array" || operations2.getArrayLength() < 1 || operations2.getArrayLength() > 50)
        throw new NativeJsonValueError("ArgumentException", "Supply 1–50 ordered mutation operations.");
      const key2 = nativeFormReportNotNull(nativeFormReportNotNull(getCompleteNativeFormReportContextStateData(agent2).Definition).FormReport).DefKey;
      const workflow = await resolveFormReportApprovalSource(bindings, agent2.RequirementsObject.ContextScope, agent2.RequirementsObject.WorkflowKey ?? key2, key2, signal);
      const hash3 = hashOperations(bindings, operations2), applied = getCompleteNativeFormReportContextStateData(agent2).UpdateOperationsHash;
      if (applied !== null)
        return applied === hash3 ? NativeToolExecutionResult.Ok(describeCompleteNativeFormReportUpdate(getCompleteNativeFormReportContextStateData(agent2))) : NativeToolExecutionResult.Reject("formreport_update_already_mutated", "Apply every definition change in one batch before delegating views.");
      const original = nativeFormReportNotNull(getCompleteNativeFormReportContextStateData(agent2).Definition), draftSteps = applyCompleteNativeFormReportMutations(original, operations2, bindings.schemas.snapshot.jsonDomHashContext, (node) => bindings.SerializeDefaultNodeToElement(node));
      let step = draftSteps.next();
      while (!step.done)
        step = draftSteps.next(step.value.kind === "ParseGuid" ? bindings.parseGuid(step.value.value) : bindings.newGuid());
      const draft = step.value;
      let candidate3 = draft.Candidate;
      if (draft.Added.size > 0)
        await normalizeAdded(bindings, draft.Settings, draft.Added, workflow);
      const planError = await approvedFields(bindings, agent2, draft.Settings, signal);
      if (planError !== null)
        return NativeToolExecutionResult.Reject(planError.code, planError.message, planError.details ?? null);
      const settingsValue = bindings.SerializeDefaultNodeToElement(draft.Settings);
      const input2 = new NativeJsonElement(serializeNativeJson({ name: nativeFormReportNotNull(candidate3.FormReport).Name, description: nativeFormReportNotNull(candidate3.FormReport).Description, settings: settingsValue }, mutationInputType, "default"));
      const inputSchemaJson = buildCompleteNativeFormReportInputSchema(bindings.schemas.resultSchemaJson, bindings.schemas.snapshot.jsonDomHashContext);
      const validation2 = validateCompleteNativeFormReportDefinitionSchema(input2, "settings", { ...bindings.schemas, inputSchemaJson, resultSchemaJson: bindings.schemas.resultSchemaJson });
      if (!validation2.valid)
        return NativeToolExecutionResult.Reject("formreport_mutation_invalid", "The modified metadata or settings do not match the Form Report Schema.", { issues: validation2.issues });
      if (draft.SettingsChanged) {
        const built = draft.Rebuilt.size === 0 ? original.Fields : createCompleteNativeFormReportFields(settingsValue, original.Fields, () => bindings.nextId(), bindings.schemas.snapshot.jsonDomHashContext, (rules) => bindings.normalizeRoundedTo(rules), bindings.getNextFieldIndex === void 0 ? void 0 : (values, storage2) => bindings.getNextFieldIndex(values, storage2), bindings.createFieldName === void 0 ? void 0 : (storage2, index) => bindings.createFieldName(storage2, index));
        const projected = projectCompleteNativeFormReportMutationFields(original.Fields, built, draft.Fields, draft.Changed, draft.Rebuilt);
        await bindings.validateFields(projected, 32, signal);
        candidate3 = { ...candidate3, Fields: projected, FormReport: { ...nativeFormReportNotNull(candidate3.FormReport), Settings: draft.Settings.toJsonString() } };
      }
      const progress = viewProgress(bindings, candidate3, getCompleteNativeFormReportContextStateData(agent2).ApprovedViews, getCompleteNativeFormReportContextStateData(agent2).ApprovedViewApplicationCategory);
      await bindings.accessor.UpdateStateAsync(bindings.contextType, (current) => bindings.asAgentState({
        ...getCompleteNativeFormReportContextStateData(current),
        Definition: candidate3,
        UpdateOperationsHash: hash3,
        CustomViewsPending: progress.Pending,
        AppliedCustomViewIds: progress.Verified
      }), signal);
      return NativeToolExecutionResult.Ok(describeCompleteNativeFormReportUpdate(getCompleteNativeFormReportContextStateData(bindings.accessor.GetRequired(bindings.contextType))));
    } catch (error2) {
      if (is(bindings, error2, ["OperationCanceledException"]) && signal?.aborted)
        throw error2;
      if (is(bindings, error2, ["ArgumentException", "InvalidOperationException", "JsonException", "KeyNotFoundException", "AIExecutionStateException", "JsonSchemaException"]))
        return NativeToolExecutionResult.Reject("formreport_mutation_invalid", message(error2));
      throw error2;
    }
  };
}
function createCompleteNativeFormReportFinalize(bindings) {
  return async (signal) => {
    const context = bindings.accessor.GetRequired(bindings.contextType);
    let definition = getCompleteNativeFormReportContextStateData(context).Definition;
    if (definition === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Form Report definition has not been initialized.");
    const updating = getCompleteNativeFormReportContextStateData(context).UpdateBaseline !== null;
    if (!getCompleteNativeFormReportContextStateData(context).CustomViewsPending && !updating)
      return NativeToolExecutionResult.Reject("formreport_custom_views_not_pending", "No custom Form Report view replacement is pending.");
    if (updating) {
      try {
        checkCompleteNativeFormReportPrepared(getCompleteNativeFormReportContextStateData(context), (value) => hashDefinition(bindings, value));
      } catch (error2) {
        if (is(bindings, error2, ["ArgumentException", "AIExecutionStateException"]))
          return NativeToolExecutionResult.Reject("formreport_update_baseline_invalid", message(error2));
        throw error2;
      }
      const settings = nativeFormReportNotNull(NativeJsonDomNode.parse(nativeFormReportNotNull(definition.FormReport).Settings, void 0, {}, bindings.schemas.snapshot.jsonDomHashContext)).asObject();
      const planError = await approvedFields(bindings, context, settings, signal);
      if (planError !== null)
        return NativeToolExecutionResult.Reject(planError.code, planError.message, planError.details ?? null);
    }
    const appliedIds = new Set(nativeFormReportSource(getCompleteNativeFormReportContextStateData(context).AppliedCustomViewIds)), configured = getCompleteNativeFormReportContextStateData(context).ApprovedViews;
    if (getCompleteNativeFormReportContextStateData(context).CustomViewsPending && configured !== null && configured.length > 0) {
      if (configured.some((plan2) => !nativeFormReportSource(definition.Views).some((view) => nativeFormReportNotNull(view).Title === nativeFormReportNotNull(plan2).Title && appliedIds.has(nativeFormReportNotNull(view).LayoutId))))
        return NativeToolExecutionResult.Reject("report_view_configuration_incomplete", "Apply every approved view configuration before finalizing; unchanged views are retained.");
    } else if (getCompleteNativeFormReportContextStateData(context).CustomViewsPending)
      definition = { ...definition, Views: nativeFormReportSource(definition.Views).filter((view) => appliedIds.has(nativeFormReportNotNull(view).LayoutId)) };
    try {
      if (definition.Views === null)
        throw new NativeReportNullReferenceError();
      for (const view of definition.Views)
        validateCompleteNativeFormReportViewFields(view, definition.Fields, bindings.getLayoutSettingValidationError === void 0 ? void 0 : (type3, settings) => bindings.getLayoutSettingValidationError(type3, settings));
      const views = completeNativeFormReportViewsForDataListValidation(definition.Views, bindings.schemas.snapshot.jsonDomHashContext);
      if (bindings.validateAllLayouts === void 0)
        validateAllNativeDataListLayouts(views, 32);
      else
        bindings.validateAllLayouts(views, 32);
    } catch (error2) {
      if (updating && is(bindings, error2, ["ArgumentException", "AIExecutionStateException"]))
        return NativeToolExecutionResult.Reject("formreport_view_dependency_invalid", message(error2));
      throw error2;
    }
    const allowViewDetails = nativeFormReportNotNull(definition.ListInfo).LayoutView.getProperty("isViewDetail").getBoolean();
    if (!updating)
      definition = { ...definition, Views: applyCompleteNativeFormReportDefaultViewDetail(definition.Views, allowViewDetails, bindings.schemas.snapshot.jsonDomHashContext) };
    try {
      validateCompleteNativeReportViewResults(getCompleteNativeFormReportContextStateData(context).ApprovedViews, definition.Views, definition.Fields, bindings.ViewResultOperations, getCompleteNativeFormReportContextStateData(context).ApprovedViewApplicationCategory);
    } catch (error2) {
      if (is(bindings, error2, ["ArgumentException"]))
        return NativeToolExecutionResult.Reject("report_view_configuration_mismatch", message(error2));
      throw error2;
    }
    if (!resultValid(bindings, definition))
      return NativeToolExecutionResult.Reject("formreport_definition_invalid", "The completed Form Report does not match the authoritative Schema.");
    const finalDefinition = definition;
    await bindings.accessor.UpdateStateAsync(bindings.contextType, (current) => bindings.asAgentState({ ...getCompleteNativeFormReportContextStateData(current), Definition: finalDefinition, CustomViewsPending: false }), signal);
    const result = { finalized: true, reportId: nativeFormReportNotNull(definition.FormReport).Id, viewCount: nativeFormReportNotNull(definition.Views).length };
    return updating ? NativeToolExecutionResult.CompleteAgent("The Form Report update has been validated.", result) : NativeToolExecutionResult.Ok(result);
  };
}

// dist/runtime/form-report-native-update-tools.js
var NativeFormReportPrepareUpdateTool = class extends NativeAIBuilderTool {
  operations;
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get AgentContextType() {
    return this.operations.GetFormReportAgentContextType();
  }
  CreateEventDescription(_call) {
    return null;
  }
  get Name() {
    return "formreport_prepare_update";
  }
  get EventDisplayName() {
    return "Prepare Form Report Update";
  }
  get Description() {
    return "Prepare the trusted loaded Form Report for incremental edits. Accepts no definition or settings; returns existing field keys and view IDs. Unchanged content is retained by the tools.";
  }
  get InputSchemaJson() {
    return '{"type":"object","properties":{},"additionalProperties":false}';
  }
  CreateHandler(context) {
    return this.operations.MaterializeNoArgumentDelegate((cancellationToken) => createCompleteNativeFormReportPrepareUpdate(this.operations.GetExecutionBindings(context))(cancellationToken));
  }
};
var NativeFormReportMutateTool = class extends NativeAIBuilderTool {
  operations;
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get AgentContextType() {
    return this.operations.GetFormReportAgentContextType();
  }
  CreateEventDescription(_call) {
    return null;
  }
  get Name() {
    return "formreport_mutate";
  }
  get EventDisplayName() {
    return "Modify Form Report";
  }
  get Description() {
    return "Apply one ordered batch of incremental edits to the prepared Form Report. Never submit complete settings. Target retained fields by Key; renameField changes only Label. updateField accepts only Label, L_Type and Rules; Rules objects merge supplied options. addField accepts one new field; removeField and reorderFields change selection/order. addFilter/updateFilter/removeFilter preserve other conditions; setFilters is only for approved whole-predicate replacement or clearing. updateMetadata changes only name, description or allowViewDetails. View changes use the layout delegation tool. Unmentioned content and retained IDs remain unchanged.";
  }
  get InputSchemaJson() {
    return `{"type":"object","additionalProperties":false,"required":["operations"],"properties":{
    "operations":{"type":"array","minItems":1,"maxItems":50,"items":{"type":"object","additionalProperties":false,
      "required":["kind"],"properties":{
        "kind":{"type":"string","enum":["updateMetadata","renameField","updateField","addField","removeField","reorderFields","addFilter","updateFilter","removeFilter","setFilters","setSubList","removeView"]},
        "key":{"type":"string","minLength":1},"name":{"type":"string","minLength":1},
        "properties":{"type":"object","minProperties":1},"field":{"type":"object","minProperties":1},
        "keys":{"type":"array","items":{"type":"string"}},"filters":{"type":["array","null"],"items":{"type":"object"}},
        "condition":{"type":"object"},"conditionKey":{"type":"string","minLength":1},"parentKey":{"type":"string","minLength":1},
        "subListId":{"type":"string"},"layoutId":{"type":"string","minLength":1}
      }}}}}`;
  }
  CreateHandler(context) {
    return this.operations.MaterializeMutationDelegate((operations2, cancellationToken) => createCompleteNativeFormReportMutate(this.operations.GetExecutionBindings(context))(operations2, cancellationToken));
  }
};
var NativeFormReportFinalizeDefinitionTool = class _NativeFormReportFinalizeDefinitionTool extends NativeAIBuilderTool {
  operations;
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get AgentContextType() {
    return this.operations.GetFormReportAgentContextType();
  }
  CreateEventDescription(_call) {
    return null;
  }
  static ToolName = "formreport_finalize_definition";
  get Name() {
    return _NativeFormReportFinalizeDefinitionTool.ToolName;
  }
  get EventDisplayName() {
    return "Finalize Form Report";
  }
  get Description() {
    return "Validate the complete current Form Report after incremental edits and approved view updates. For an incremental update this completes the Agent; the parent saves the validated definition.";
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false}';
  }
  CreateHandler(context) {
    return this.operations.MaterializeNoArgumentDelegate((cancellationToken) => createCompleteNativeFormReportFinalize(this.operations.GetExecutionBindings(context))(cancellationToken));
  }
};

// dist/runtime/native-list-context.js
var nativeListAgentRequirements = (values = {}) => ({
  Title: null,
  Description: null,
  Type: null,
  Operation: null,
  ListId: null,
  Requirement: null,
  AppId: null,
  ListSetId: null,
  ContextScope: emptyNativeContextScope,
  ...values
});
var NativeListAgentState = class _NativeListAgentState {
  Codecs;
  InitializeAttempted;
  ObjectWrites;
  PendingObjectWrites;
  ListDefinition;
  PendingForms;
  PendingPublicForms;
  PendingListWorkflows;
  PendingNotificationConditions;
  AppliedChildArtifacts;
  DeletedObjects;
  ExecutionResult;
  constructor(Codecs, values = {}) {
    this.Codecs = Codecs;
    const state2 = {
      InitializeAttempted: false,
      ObjectWrites: /* @__PURE__ */ new Map(),
      PendingObjectWrites: /* @__PURE__ */ new Map(),
      ListDefinition: null,
      PendingForms: /* @__PURE__ */ new Map(),
      PendingPublicForms: /* @__PURE__ */ new Map(),
      PendingListWorkflows: /* @__PURE__ */ new Map(),
      PendingNotificationConditions: [],
      AppliedChildArtifacts: /* @__PURE__ */ new Map(),
      DeletedObjects: [],
      ExecutionResult: null,
      ...values
    };
    this.InitializeAttempted = state2.InitializeAttempted;
    this.ObjectWrites = state2.ObjectWrites;
    this.PendingObjectWrites = state2.PendingObjectWrites;
    this.ListDefinition = state2.ListDefinition;
    this.PendingForms = state2.PendingForms;
    this.PendingPublicForms = state2.PendingPublicForms;
    this.PendingListWorkflows = state2.PendingListWorkflows;
    this.AppliedChildArtifacts = state2.AppliedChildArtifacts;
    this.DeletedObjects = state2.DeletedObjects;
    this.ExecutionResult = state2.ExecutionResult;
    this.PendingNotificationConditions = state2.PendingNotificationConditions;
  }
  get Definition() {
    return this.ExecutionResult !== null ? new NativeJsonElement(this.Codecs.ExecutionResultType.serialize(this.ExecutionResult), { maxDepth: 224 }) : this.ListDefinition === null ? null : new NativeJsonElement(this.Codecs.DefinitionType.serialize(this.ListDefinition), { maxDepth: 224 });
  }
  WithDefinition(definition) {
    const value = readNativeDataListDefinition(definition.getRawText(), this.Codecs.DefinitionType) ?? nativeExecutionStateError("Data List definition must be a valid DataListDefinition object.");
    return new _NativeListAgentState(this.Codecs, { ...this, ListDefinition: value });
  }
};
function readOptionalString(source2, property) {
  const value = source2.tryGetProperty(property);
  if (value?.valueKind !== "String")
    return null;
  const text26 = value.getString();
  return text26 === null ? null : trimBuilderWhitespace(text26);
}
function readOptionalLong(source2, property, numbers2) {
  const value = source2.tryGetProperty(property);
  if (value?.valueKind === "Number")
    return tryNativeListJsonInteger(value, "System.Int64");
  if (value?.valueKind === "String") {
    const text26 = value.getString();
    return numbers2.TryParseInt64(text26 === null ? null : trimBuilderWhitespace(text26));
  }
  return null;
}
function readOptionalIdentifier(source2, property) {
  const value = source2.tryGetProperty(property);
  if (value?.valueKind === "Number")
    return value.getRawText();
  if (value?.valueKind !== "String")
    return null;
  const text26 = value.getString();
  return text26 === null ? null : trimBuilderWhitespace(text26);
}
function tryReadNativeListIdentityType(identity2) {
  const candidate3 = identity2.tryGetProperty("type"), Type = candidate3?.valueKind === "String" ? trimBuilderWhitespace(candidate3.getString() ?? "") : candidate3?.valueKind === "Number" ? candidate3.getRawText() : "";
  return { Success: ["user", "department", "group", "usergroup", "user group", "1", "2", "3"].includes(Type), Type };
}
var readNativeListIdentityType = (identity2) => tryReadNativeListIdentityType(identity2).Type;
function extractNativeListIdentityFrames(source2) {
  const identities2 = source2.tryGetProperty("identities");
  if (identities2?.valueKind !== "Array")
    return emptyNativeContextScope;
  const frames3 = [], seen = /* @__PURE__ */ new Set();
  for (const identity2 of identities2.enumerateArray()) {
    if (identity2.valueKind !== "Object")
      continue;
    const id3 = identity2.tryGetProperty("id");
    if (id3?.valueKind !== "String")
      continue;
    const name = identity2.tryGetProperty("name");
    if (name?.valueKind !== "String" || !tryReadNativeListIdentityType(identity2).Success || isBuilderWhitespace(id3.getString()) || isBuilderWhitespace(name.getString()))
      continue;
    const key2 = trimBuilderWhitespace(id3.getString());
    const value = { Id: key2, Name: trimBuilderWhitespace(name.getString()), Type: readNativeListIdentityType(identity2) };
    const frame2 = createNativeContextFrame("workflow.identity", key2, { value, type: nativeWorkflowIdentityContextJsonType });
    if (!seen.has(frame2.ObjectKey)) {
      seen.add(frame2.ObjectKey);
      frames3.push(frame2);
    }
  }
  return appendNativeContextFrames(emptyNativeContextScope, frames3);
}
function createNativeListRootRequirements(task, host) {
  let source2;
  try {
    source2 = new NativeJsonElement(task.TaskInput).clone();
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return nativeListAgentRequirements();
  }
  if (source2.valueKind !== "Object")
    nativeChildArgument("ListAgent JSON task input must be an object.");
  const Title = readOptionalString(source2, "title") ?? readOptionalString(source2, "name");
  const description2 = source2.tryGetProperty("description"), Description = description2?.valueKind === "String" ? description2.getString() ?? "" : "";
  const type3 = source2.tryGetProperty("type"), Type = type3 === void 0 ? null : tryNativeListJsonInteger(type3, "System.Int32");
  const Operation = readOptionalString(source2, "operation"), ListId = readOptionalString(source2, "listId"), Requirement = readOptionalString(source2, "requirement");
  const AppId = readOptionalLong(source2, "appId", host.Numbers) ?? readOptionalLong(source2, "AppID", host.Numbers);
  const ListSetId = readOptionalIdentifier(source2, "listSetId") ?? readOptionalIdentifier(source2, "ListSetID");
  if (Operation !== null && ordinalIgnoreCaseKey(Operation) === "UPDATE" && isBuilderWhitespace(ListId ?? ""))
    nativeChildArgument("ListAgent update task input must include an exact listId.");
  return nativeListAgentRequirements({ Title, Description, Type, Operation, ListId, Requirement, AppId, ListSetId, ContextScope: extractNativeListIdentityFrames(source2) });
}
function createNativeListFrame(definition) {
  return createNativeContextFrame("datalist", nativeListObject(nativeListObject(definition).ListInfo).ListId, { value: nativeListAgentFrameFromDefinition(definition), type: frame });
}
function inheritNativeDataListScope(creation2, host) {
  const scope2 = host.GetScopedRequirements(creation2.ParentContext.RequirementsObject)?.ContextScope ?? emptyNativeContextScope;
  if (!(creation2.ParentContext instanceof NativeListAgentContext)) {
    getRequiredNativeListAgentFrame(scope2);
    return scope2;
  }
  const definition = creation2.ParentContext.State.ListDefinition ?? nativeExecutionStateError("Data List definition must be initialized or supplied by the parent before a child Agent is delegated.");
  const frame2 = createNativeListFrame(definition), index = scope2.Frames.findIndex((item) => nativeListObject(item).Kind === "datalist");
  if (index < 0)
    return appendNativeContextFrame(scope2, frame2);
  const frames3 = [...scope2.Frames];
  frames3[index] = frame2;
  return { ...scope2, Frames: frames3 };
}
function createNativeListChildRequirements(creation2, host, state2 = null) {
  const requirements2 = createNativeListRootRequirements(creation2.Task, host);
  const parent = host.GetScopedRequirements(creation2.ParentContext.RequirementsObject)?.ContextScope ?? emptyNativeContextScope;
  let scope2 = appendNativeContextFrames(parent, creation2.AdditionalContextFrames);
  if (state2?.ListDefinition != null)
    scope2 = replaceOrAppendNativeContextFrame(scope2, createNativeListFrame(state2.ListDefinition));
  return { ...requirements2, ContextScope: scope2 };
}
var NativeListAgentContext = class extends NativeAgentContextRuntime {
  Host;
  static FrameKind = "datalist";
  AgentType = "ListAgent";
  constructor(execution, requirements2, state2, Host) {
    super(execution, requirements2, state2, Host.RequirementsType, Host.StateType, Host.HashContext, Host.InstructionSerializer);
    this.Host = Host;
  }
  get IsCreateContinuation() {
    return this.State.ListDefinition !== null && this.Requirements.Operation !== null && ordinalIgnoreCaseKey(this.Requirements.Operation) === "CREATE";
  }
  BuildModelInstructions(snapshot) {
    const definition = this.State.ListDefinition;
    const requirements2 = definition === null ? this.Requirements : { ...this.Requirements, ContextScope: replaceOrAppendNativeContextFrame(this.Requirements.ContextScope, createNativeListFrame(definition)) };
    let inherited = this.BuildModelInstructionsFor(snapshot, requirements2);
    if (definition !== null) {
      inherited += "\n\nAn existing Data List definition is loaded in Context. Treat this work as targeted updates to that definition: use its stable IDs, preserve unrelated state, and do not call list_initialize. Create a new entity or configuration only when it is required by the approved plan and is not already present.";
      if (this.IsCreateContinuation)
        inherited += "\n\nThis is a continuation of the same create operation after an interruption, not a new request to revise completed objects. Reconcile the approved plan against the loaded definition before scheduling work. A Form, view, Public Form, workflow mapping, or notification already present in the definition is completed: do not create, delegate, or update it merely to replay the creation plan. Continue only missing requested artifacts and final validation. Change a completed object only when an explicit approved requirement is still absent from its current definition.";
    }
    return inherited;
  }
};
function createNativeListContextRegistration(host) {
  return new NativeAgentContextRegistrationRuntime("ListAgent", (execution, requirements2, state2) => new NativeListAgentContext(execution, requirements2, state2, host), () => new NativeListAgentState(host), {
    requirementsType: host.RequirementsType,
    stateType: host.StateType,
    getRuntimeTypeName: (value) => host.GetRuntimeTypeName(value),
    rootRequirementsFactory: (task) => createNativeListRootRequirements(task, host),
    childRequirementsFactory: (creation2) => createNativeListChildRequirements(creation2, host),
    restoredChildRequirementsFactory: (creation2, state2) => createNativeListChildRequirements(creation2, host, state2),
    stateContextIs: (context) => context instanceof NativeListAgentContext,
    artifactSource: NativeAgentArtifactSource.ContextStateDefinition
  });
}

// dist/runtime/native-list-layout-context.js
function nativeListLayoutAgentRequirements(Intent, ListInfo, Fields, Layouts, ExistingLayout, AppId = null, ListSetId = null) {
  return { Intent, ListInfo, Fields, Layouts, ExistingLayout, AppId, ListSetId, ViewIndex: nativeDataListViewIndexFromLayouts(Layouts), ContextScope: emptyNativeContextScope };
}
var NativeListLayoutAgentState = class _NativeListLayoutAgentState {
  Definition;
  constructor(Definition = null) {
    this.Definition = Definition;
  }
  WithDefinition(definition) {
    return new _NativeListLayoutAgentState(definition.clone());
  }
};
function invalidOperation3(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function readOptionalString2(source2, property) {
  const value = source2.tryGetProperty(property);
  return value?.valueKind === "String" && !isBuilderWhitespace(value.getString()) ? trimBuilderWhitespace(value.getString()) : null;
}
function readNativeListLayoutOptionalInteger(source2, property) {
  const value = source2.tryGetProperty(property);
  return value?.valueKind === "Number" ? tryNativeListJsonInteger(value, "System.Int32") : null;
}
var readNativeListLayoutBoolean = (source2, property) => source2.tryGetProperty(property)?.valueKind === "True";
var isNativeListLayoutUpdate = (intent) => {
  const operation4 = readOptionalString2(intent, "operation");
  return operation4 !== null && ordinalIgnoreCaseKey(operation4) === "UPDATE";
};
var isNativeListLayoutDefaultViewUpdate = (intent) => isNativeListLayoutUpdate(intent) && (readNativeListLayoutBoolean(intent, "targetDefault") || readNativeListLayoutBoolean(intent, "isDefault") || readNativeListLayoutBoolean(intent, "default"));
function createNativeListLayoutChildRequirements(creation2, host) {
  const parent = creation2.ParentContext, listParent = parent instanceof NativeListAgentContext ? parent : null;
  const definition = listParent !== null ? listParent.State.ListDefinition ?? invalidOperation3("Data List definition must be initialized before a layout Agent is delegated.") : host.IsFormReportContext(parent) ? host.GetFormReportDataListDefinition(parent) : host.IsDataReportContext(parent) ? host.GetDataReportDataListDefinition(parent) : invalidOperation3("ListLayoutAgent must be created by ListAgent, FormReportAgent or DataReportAgent.");
  const appId2 = listParent?.Requirements.AppId ?? null, listSetId = listParent?.Requirements.ListSetId ?? null;
  const intent = resolveNativeListDelegatedIntent(creation2);
  let layoutId = creation2.TargetObjectKey ?? readOptionalString2(intent, "layoutId");
  let existing = null;
  if (layoutId !== null)
    for (const item of nativeListEnumerable(definition.Layouts)) {
      const layout = nativeListObject(item);
      if (layout.LayoutId === layoutId) {
        existing = layout;
        break;
      }
    }
  if (layoutId === null && isNativeListLayoutDefaultViewUpdate(intent)) {
    const defaults = [...nativeListEnumerable(definition.Layouts)].filter((item) => nativeListObject(item).IsDefault);
    if (defaults.length !== 1)
      nativeExecutionStateError("Updating the default view requires exactly one current default view.");
    existing = nativeListObject(defaults[0]);
    layoutId = existing.LayoutId;
  }
  if (layoutId === null && isNativeListLayoutUpdate(intent))
    nativeExecutionStateError("Updating a Data List view requires a target LayoutID, unless the request explicitly targets the default view.");
  if (layoutId !== null && existing === null)
    nativeExecutionStateError(`Data List view '${layoutId}' was not found.`);
  const key2 = existing?.LayoutId ?? layoutId ?? `new:${creation2.Task.RunId}`;
  const requirements2 = nativeListLayoutAgentRequirements(intent.clone(), definition.ListInfo, definition.Fields, definition.Layouts, existing, appId2, listSetId);
  const ViewIndex = readNativeDataListViewIndex(definition);
  const inherited = listParent !== null ? inheritNativeDataListScope(creation2, host.ListHost) : appendNativeContextFrame(host.ListHost.GetScopedRequirements(parent.RequirementsObject)?.ContextScope ?? emptyNativeContextScope, createNativeListFrame(definition));
  const ContextScope = appendNativeContextFrame(appendNativeContextFrames(inherited, creation2.AdditionalContextFrames), createNativeContextFrame("datalist.layout", key2, { value: { Intent: intent, TargetLayout: existing }, type: nativeListLayoutAgentContextFrameJsonType }));
  return { ...requirements2, ViewIndex, ContextScope };
}
function singleLayout(layouts, id3) {
  let found = null;
  for (const item of nativeListEnumerable(layouts)) {
    const layout = nativeListObject(item);
    if (layout.LayoutId !== id3)
      continue;
    if (found !== null)
      invalidOperation3("Sequence contains more than one matching element");
    found = layout;
  }
  return found;
}
var NativeListLayoutAgentContext = class extends NativeAgentContextRuntime {
  Host;
  static FrameKind = "datalist.layout";
  AgentType = "ListLayoutAgent";
  constructor(execution, requirements2, state2, Host) {
    super(execution, requirements2, state2, Host.RequirementsType, Host.StateType, Host.HashContext, Host.InstructionSerializer);
    this.Host = Host;
  }
  BuildModelInstructions(snapshot) {
    const base2 = super.BuildModelInstructions(snapshot), requirements2 = this.Requirements;
    const selectedType = requirements2.ExistingLayout?.Type ?? readNativeListLayoutOptionalInteger(requirements2.Intent, "type");
    const layoutSchemaPath = selectedType !== null && nativeDataListLayoutContract.IsKnownType(selectedType) ? nativeDataListLayoutContract.GetSchemaPath(selectedType) : null;
    const schema = layoutSchemaPath === null ? null : snapshot.Resources.find((resource) => nativeListObject(resource).Kind === NativeBuilderResourceKind.Schema && resource.RelativePath === layoutSchemaPath) ?? null;
    const layoutContract = selectedType !== null && nativeDataListLayoutContract.IsKnownType(selectedType) && schema !== null ? createNativeListLayoutRuntimeContract(selectedType, schema.Content, this.Host.ListHost.Numbers) : null;
    const supportedLayoutTypes = [...nativeDataListLayoutContract.GetSupportedTypes(nativeListObject(requirements2.ListInfo).Type)].sort((a, b) => a - b);
    const index = nativeListEnumerable(requirements2.ViewIndex);
    const layouts = (function* () {
      for (const value of index) {
        const item = nativeListObject(value);
        yield {
          LayoutId: item.LayoutId,
          type: singleLayout(requirements2.Layouts, item.LayoutId)?.Type ?? null,
          Title: item.Title,
          url: item.Url,
          IsDefault: item.IsDefault
        };
      }
    })();
    const trusted = {
      supportedLayoutTypes,
      layoutSchemaPath,
      layoutContract,
      layouts,
      currentApplicationUserGroupCategory: requirements2.AppId !== null && requirements2.AppId > 0n && !isBuilderWhitespace(requirements2.ListSetId ?? "") ? `${requirements2.AppId}_${requirements2.ListSetId}` : null,
      state: this.State.Definition
    };
    return base2 + "\n\nLayout runtime constraints and state (immutable trusted data):\n" + this.Host.SerializeTrustedData(trusted);
  }
};
function createNativeListLayoutContextRegistration(host) {
  return NativeAgentContextRegistrationRuntime.Create("ListLayoutAgent", (execution, requirements2, state2) => new NativeListLayoutAgentContext(execution, requirements2, state2, host), NativeListLayoutAgentState, {
    requirementsType: host.RequirementsType,
    stateType: host.StateType,
    getRuntimeTypeName: (value) => host.GetRuntimeTypeName(value),
    rootRequirementsFactory: () => invalidOperation3("ListLayoutAgent must be created by ListAgent."),
    childRequirementsFactory: (creation2) => createNativeListLayoutChildRequirements(creation2, host),
    stateContextIs: (context) => context instanceof NativeListLayoutAgentContext,
    artifactSource: NativeAgentArtifactSource.ContextStateDefinition
  });
}

// dist/runtime/form-report-native-field-samples.js
var directory = "samples/workflow/formreport/fields";
var instruction = "Each fields item is one complete Settings.Fields object. Choose only the approved variant. Replace example Name/ID/Key/Label/PropName and source references with trusted Workflow metadata and approved labels; preserve fixed system identities. Copy Rules only for that exact L_Type, preserving approved formatting, multiplicity and currency. Flattened children use the parent ID and the child PropName. Do not copy unrelated sample fields or example source IDs into the report.";
var nativeFormReportFieldSamplesParameters = [
  {
    Name: "mappings",
    ClrType: "Akmii.AIBuilder.Engine.Tools.BuiltIn.FormReport.FormReportGetFieldSamplesTool+Mapping[]",
    JsonType: nativeFormReportFieldSampleMappingsJsonType,
    Description: "Unique Type/L_Type pairs used by the approved fields, or [] to list available mappings.",
    Optional: false
  },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
function createCompleteNativeFormReportGetFieldSamples(bindings) {
  return async (mappings, cancellationToken) => {
    if (!validCompleteNativeFormReportFieldSampleMappings(mappings))
      return NativeToolExecutionResult.Reject("formreport_sample_mappings_invalid", "Use at most 48 unique, non-empty Type/L_Type pairs.");
    const resourceCatalog = bindings.GetResourceCatalog();
    const document = await resourceCatalog.GetAsync(`${directory}/index.json`, bindings.GetAllowedResourceScopes(), cancellationToken);
    if (document === null)
      return NativeToolExecutionResult.Reject("formreport_sample_index_unavailable", "The Form Report field sample index is unavailable.");
    const entries = readCompleteNativeFormReportFieldSampleIndex(document.Content);
    if (mappings.length === 0)
      return NativeToolExecutionResult.Ok({ mappings: entries.map((entry) => ({ type: entry.Type, lType: entry.LType, description: entry.Description })) });
    const indexed = /* @__PURE__ */ new Map();
    for (const entry of entries) {
      let values = indexed.get(entry.Type);
      if (values === void 0) {
        values = /* @__PURE__ */ new Map();
        indexed.set(entry.Type, values);
      }
      values.set(entry.LType, entry);
    }
    if (mappings.some((mapping) => !indexed.get(mapping.Type)?.has(mapping.LType)))
      return NativeToolExecutionResult.Reject("formreport_sample_mapping_not_found", "Use Type/L_Type pairs returned by the field sample index.");
    const loaded = [];
    for (const mapping of mappings) {
      const entry = indexed.get(mapping.Type).get(mapping.LType);
      const sample = await resourceCatalog.GetAsync(`${directory}/${entry.File}`, bindings.GetAllowedResourceScopes(), cancellationToken);
      if (sample === null)
        return NativeToolExecutionResult.Reject("formreport_sample_unavailable", `Field samples for ${entry.Type}/${entry.LType} are unavailable.`);
      loaded.push({ type: entry.Type, lType: entry.LType, description: entry.Description, fields: new NativeJsonElement(sample.Content).clone() });
    }
    return NativeToolExecutionResult.Ok({ mappings: loaded, instruction });
  };
}
var NativeFormReportGetFieldSamplesTool = class _NativeFormReportGetFieldSamplesTool extends NativeAIBuilderTool {
  operations;
  static ToolName = "formreport_get_field_samples";
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get Name() {
    return _NativeFormReportGetFieldSamplesTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Form Report Field Samples";
  }
  get Description() {
    return "Read complete Settings.Fields teaching examples for the approved Type and L_Type pairs. Pass [] to list mappings. Load only the pairs used by the approved report; examples are not Workflow metadata or runtime defaults.";
  }
  get AgentContextType() {
    return this.operations.GetFormReportAgentContextType();
  }
  CreateEventDescription(_call) {
    return null;
  }
  get InputSchemaJson() {
    return `{"type":"object","additionalProperties":false,"required":["mappings"],"properties":{
    "mappings":{"type":"array","maxItems":48,"uniqueItems":true,"items":{
      "type":"object","additionalProperties":false,"required":["type","lType"],"properties":{
        "type":{"type":"string","minLength":1},"lType":{"type":"string","minLength":1}}}}}}`;
  }
  CreateHandler(context) {
    return this.operations.MaterializeHandler(createCompleteNativeFormReportGetFieldSamples({
      GetResourceCatalog: () => this.operations.GetResourceCatalog(context),
      GetAllowedResourceScopes: () => this.operations.GetAllowedResourceScopes(context)
    }), nativeFormReportFieldSamplesParameters);
  }
};

// dist/runtime/native-form-control-query.js
function readNativeFormContextDefinition(bindings, operation4) {
  const state2 = bindings.StateFromObject(bindings.AgentContext.Current.StateObject);
  if (state2 === null)
    throw new NativeChildRuntimeError("InvalidOperationException", `Agent '${bindings.AgentContext.Current.AgentType}' does not expose a Form definition state.`);
  const definition = state2.Definition;
  if (definition === null)
    throw new NativeChildRuntimeError("InvalidOperationException", `Form definition must be initialized before ${operation4}.`);
  return definition;
}
function readNativeFormDefinitionForContext(bindings, owner, operation4 = "this operation") {
  return readNativeFormDefinition(readNativeFormContextDefinition(bindings, operation4), owner, bindings.JsonDomHashContext);
}
function createNativeFormGetControlsHandler(bindings) {
  return (controlId = null, binding2 = null, nvLabel = null, label3 = null, controlType = null, cancellationToken) => {
    bindings.ThrowIfCancellationRequested(cancellationToken);
    const definition = readNativeFormContextDefinition(bindings, "reading controls");
    const node = NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, bindings.JsonDomHashContext)?.asObject();
    if (node == null)
      throw new NativeChildRuntimeError("InvalidDataException", "The current definition must contain a JSON object.");
    const result = getNativeFormControls(node, { controlId, binding: binding2, nvLabel, label: label3, controlType }, bindings.ControlContextType.is(bindings.AgentContext.Current));
    return Promise.resolve(new NativeToolExecutionResult(result));
  };
}
var nativeFormGetControlsParameters = [
  { Name: "controlId", ClrType: "System.String", Description: "Optional control ID to use as the returned root.", Optional: true, DefaultValue: null },
  { Name: "binding", ClrType: "System.String", Description: "Optional exact binding variable to search for.", Optional: true, DefaultValue: null },
  { Name: "nvLabel", ClrType: "System.String", Description: "Optional exact nv_label value to search for.", Optional: true, DefaultValue: null },
  { Name: "label", ClrType: "System.String", Description: "Optional exact label value to search for.", Optional: true, DefaultValue: null },
  { Name: "controlType", ClrType: "System.String", Description: "Optional exact control type to search for.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeFormGetControlsInputSchemaJson = `{
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "controlId": {
      "type": "string",
      "minLength": 1,
      "description": "Optional control ID. When supplied, that control becomes the returned root."
    },
    "binding": {
      "type": "string",
      "minLength": 1,
      "description": "Optional exact binding variable to search for."
    },
    "nvLabel": {
      "type": "string",
      "minLength": 1,
      "description": "Optional exact nv_label value to search for."
    },
    "label": {
      "type": "string",
      "minLength": 1,
      "description": "Optional exact label value to search for."
    },
    "controlType": {
      "type": "string",
      "minLength": 1,
      "description": "Optional exact control type to search for."
    }
  }
}`;
var NativeFormGetControlsTool = class _NativeFormGetControlsTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_get_controls";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormGetControlsTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Form Controls";
  }
  get Description() {
    return "Read the current form control tree, locate one control by ID, or search controls by binding, nv_label, label, or type. A controlId lookup returns the selected control's complete configuration and one-level child summaries. Search criteria are exact matches and combine with AND. Search results are compact summaries without nested children.";
  }
  get InputSchemaJson() {
    return nativeFormGetControlsInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["controlId"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeFormGetControlsHandler(this.bindings.GetExecutionBindings(context)), nativeFormGetControlsParameters);
  }
};

// dist/runtime/form-report-native-layout-artifact.js
var NativeFormReportLayoutArtifactApplicator = class _NativeFormReportLayoutArtifactApplicator extends NativeChildArtifactApplicatorBase {
  bindings;
  constructor(bindings) {
    super("FormReportAgent", "list-layout-definition", bindings.LayoutType);
    this.bindings = bindings;
  }
  async ApplyAsync(parentContext, artifact, expectedTargetKey, cancellationToken) {
    let layout = this.Parse(artifact);
    const layoutId = _NativeFormReportLayoutArtifactApplicator.ValidateTargetKey(artifact, expectedTargetKey, layout.LayoutId, "LayoutID");
    await parentContext.UpdateStateAsync(this.bindings.ContextType, (current) => {
      const state2 = getCompleteNativeFormReportContextStateData(current), composite = state2.Definition ?? nativeExecutionStateError("Form Report definition must be initialized before views are applied.");
      validateCompleteNativeFormReportViewFields(layout, composite.Fields);
      const approved = state2.ApprovedViews === null ? null : nativeFormReportSingle(state2.ApprovedViews, (view) => nativeFormReportNotNull(view).Title === layout.Title);
      if (approved !== null) {
        layout = applyCompleteNativeReportViewFormMetadata(approved, layout, this.bindings.NodeSerialization, this.bindings.JsonDomHashContext);
        validateCompleteNativeReportViewResult(approved, layout, composite.Fields, this.bindings.ViewResultOperations, state2.ApprovedViewApplicationCategory);
      } else if (state2.ApprovedViews !== null && state2.ApprovedViews.length > 0)
        throw new NativeChildRuntimeError("ArgumentException", `View '${layout.Title ?? ""}' is not an approved configuration target.`);
      function* retained3() {
        for (const view of nativeFormReportSource(composite.Views))
          if (nativeFormReportNotNull(view).LayoutId !== layoutId)
            yield nativeFormReportNotNull(view);
        yield layout;
      }
      function* updated() {
        for (const view of retained3())
          yield view.LayoutId === layoutId ? view : { ...view, IsDefault: layout.IsDefault ? false : view.IsDefault };
      }
      const views = [...updated()];
      const validating = completeNativeFormReportViewsForDataListValidation(views, this.bindings.JsonDomHashContext);
      if (this.bindings.ValidateAll === void 0)
        validateAllNativeDataListLayouts(validating, 32, false);
      else
        this.bindings.ValidateAll(validating, 32, false);
      return this.bindings.AsAgentState({
        ...state2,
        Definition: { ...composite, Views: views },
        AppliedCustomViewIds: nativeFormReportSource(state2.AppliedCustomViewIds).filter((id3) => id3 !== layoutId).concat(layoutId)
      });
    }, cancellationToken);
    return [layoutId, true];
  }
};

// dist/runtime/native-standard-views.js
var element5 = { kind: "json-element" };
var string9 = { kind: "string" };
var int324 = { kind: "int32" };
var boolean4 = { kind: "boolean" };
var emptyArray = { kind: "array", element: { kind: "object", name: "System.Object", members: [] } };
var member2 = (name, type3) => ({ name, type: type3 });
var object3 = (name, members) => ({ kind: "object", name, members });
var grid = object3("ListCreateStandardViews.Grid", [member2("layout", element5), ...["sort", "query", "filter"].map((name) => member2(name, emptyArray))]);
var news = object3("ListCreateStandardViews.News", [
  member2("Columns", int324),
  member2("Records", int324),
  member2("TitleField", string9),
  member2("SummaryField", string9),
  member2("ImageSetting", object3("ListCreateStandardViews.ImageSetting", [member2("Position", string9), member2("Ratio", { kind: "double" }), member2("width", int324)])),
  member2("SummaryLength", int324),
  member2("OtherField", { kind: "array", element: string9 }),
  member2("OtherFieldSplit", string9),
  ...["Sort", "query", "Filter"].map((name) => member2(name, emptyArray))
]);
var calendar = object3("ListCreateStandardViews.Calendar", [
  member2("Scope", int324),
  member2("Columns", object3("ListCreateStandardViews.CalendarColumns", ["StartTime", "EndTime", "Title", "Description"].map((name) => member2(name, string9)))),
  member2("DefaultColor", object3("ListCreateStandardViews.CalendarColor", ["background", "color"].map((name) => member2(name, string9)))),
  member2("Hidden", boolean4),
  ...["ExternalSetting", "query", "Filter"].map((name) => member2(name, emptyArray))
]);
var timeline = object3("ListCreateStandardViews.Timeline", [
  member2("Scope", int324),
  member2("Columns", object3("ListCreateStandardViews.TimelineColumns", ["DateTime", "Title", "Description"].map((name) => member2(name, string9)))),
  member2("DefaultColor", string9),
  ...["query", "Filter"].map((name) => member2(name, emptyArray))
]);
var gantt = object3("ListCreateStandardViews.Gantt", [...["Scope", "TaskNameField", "StartDateField", "EndDateField"].map((name) => member2(name, string9)), ...["Sort", "query", "Filter"].map((name) => member2(name, emptyArray))]);
var ext = object3("ListCreateStandardViews.Ext1", [member2("Url", string9)]);
function invalidOperation4(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function readNativeStandardViewBoolean(value) {
  if (value.valueKind === "True")
    return true;
  if (value.valueKind === "False")
    return false;
  if (value.valueKind === "Undefined")
    value.getRawText();
  throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'Boolean', but the target element has type '${value.valueKind}'.`, nativeJsonRethrowableExceptionSource);
}
function requiredNativeStandardViewValue(source2, property) {
  if (property === "fieldNames[]") {
    if (source2.valueKind === "String" && !isBuilderWhitespace(source2.getString()))
      return trimBuilderWhitespace(source2.getString());
    return nativeChildArgument("fieldNames entries must be non-empty strings.");
  }
  const value = source2.tryGetProperty(property);
  return value?.valueKind === "String" && !isBuilderWhitespace(value.getString()) ? trimBuilderWhitespace(value.getString()) : nativeChildArgument(`views[].${property} is required.`);
}
function nativeStandardViewNameForType(kind2) {
  if (["list", "gallery", "kanban", "calendar", "timeline", "news", "gantt"].includes(kind2))
    return kind2;
  return nativeChildArgument("views[].kind is not a supported standard view type.", "kind");
}
function nativeStandardViewNameFor(type3) {
  const name = (/* @__PURE__ */ new Map([[0, "list"], [999, "gallery"], [104, "kanban"], [100, "calendar"], [102, "timeline"], [998, "news"], [105, "gantt"]])).get(type3);
  if (name !== void 0)
    return name;
  throw new NativeChildRuntimeError("ArgumentOutOfRangeException", `Unsupported standard view type. (Parameter 'type')
Actual value was ${type3}.`, null, "type");
}
function requireNativeStandardViewField(name, fields) {
  return singleNativeDataListField(fields, (field) => field.FieldName === name) ?? nativeChildArgument(`Data List field '${name}' was not found. Use its exact FieldName.`);
}
function readNativeStandardViewFields(names, fields) {
  if (names.valueKind !== "Array")
    nativeChildArgument("fieldNames must be an array.");
  const requested = [...names.enumerateArray()].map((item) => requiredNativeStandardViewValue(item, "fieldNames[]"));
  if (new Set(requested).size !== requested.length)
    nativeChildArgument("fieldNames must not contain duplicates.");
  return requested.map((name) => requireNativeStandardViewField(name, fields));
}
function requireNativeStandardViewType(name, fields, type3, path2) {
  const field = requireNativeStandardViewField(name, fields);
  return field.Type === type3 ? field : nativeChildArgument(`${path2} must reference a ${type3} field.`);
}
function requireNativeStandardViewDisplayable(name, fields, path2) {
  const field = requireNativeStandardViewField(name, fields);
  return !["richtext", "file-upload", "icon-upload", "signer"].includes(field.Type ?? "") ? field : nativeChildArgument(`${path2} cannot reference a ${field.Type} field.`);
}
function optionalNativeStandardViewInt(source2, property) {
  const value = source2.tryGetProperty(property);
  if (value?.valueKind !== "Number")
    return null;
  const result = tryNativeListJsonInteger(value, "System.Int32");
  if (result === null)
    throw new NativeJsonValueError("FormatException", "One of the identified items was in an invalid format.");
  return result;
}
var NativeListCreateStandardViewsHandler = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  async ExecuteAsync(views, signal) {
    if (views.valueKind !== "Array")
      nativeChildArgument("views must be an array.", "views");
    const context = this.Services.AgentContext.GetRequired(this.Services.ContextType), definition = context.State.ListDefinition ?? invalidOperation4("Data List must be initialized before creating views.");
    if (nativeListObject(definition.ListInfo).Type !== 1)
      return NativeToolExecutionResult.Reject("standard_views_list_type_unsupported", "list_create_standard_views currently supports only Data List Type 1.");
    if (readNativeDataListViewIndex(definition).length !== 0)
      return NativeToolExecutionResult.Reject("standard_views_existing_layouts_unsupported", "list_create_standard_views creates the initial view batch only; update or add views through ListLayoutAgent.");
    const inputs = [...views.enumerateArray()];
    if (inputs.length === 0)
      nativeChildArgument("views must not be empty.", "views");
    const result = [];
    for (let index = 0; index < inputs.length; index++)
      result.push(this.Create(inputs[index], index, definition.Fields, result));
    if (result.filter((item) => item.IsDefault).length !== 1)
      nativeChildArgument("The standard view batch must contain exactly one default view.", "views");
    validateAllNativeDataListLayouts(result, nativeListObject(definition.ListInfo).Type);
    await this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: { ...definition, Layouts: result } }), signal);
    return NativeToolExecutionResult.Ok({ created: result.map((view) => ({ layoutId: view.LayoutId, Title: view.Title, Type: view.Type, IsDefault: view.IsDefault })) });
  }
  Create(input2, index, fields, created) {
    if (input2.valueKind !== "Object")
      nativeChildArgument("Each views item must be an object.");
    const kind2 = requiredNativeStandardViewValue(input2, "kind").toLowerCase(), title = requiredNativeStandardViewValue(input2, "title");
    const defaultValue2 = input2.tryGetProperty("isDefault"), isDefault = defaultValue2 === void 0 ? index === 0 : readNativeStandardViewBoolean(defaultValue2);
    const url = input2.tryGetProperty("url") === void 0 ? `view-${nativeStandardViewNameForType(kind2)}-${created.length + 1}` : requiredNativeStandardViewValue(input2, "url");
    switch (kind2) {
      case "list":
        return this.CreateGrid(input2, url, title, isDefault, fields, 0);
      case "gallery":
        return this.CreateGrid(input2, url, title, isDefault, fields, 999);
      case "kanban":
        return this.CreateGrid(input2, url, title, isDefault, fields, 104);
      case "calendar":
        return this.CreateCalendar(input2, url, title, isDefault, fields);
      case "timeline":
        return this.CreateTimeline(input2, url, title, isDefault, fields);
      case "news":
        return this.CreateNews(input2, url, title, isDefault, fields);
      case "gantt":
        return this.CreateGantt(input2, url, title, isDefault, fields);
      default:
        return nativeChildArgument("views[].kind is not a supported standard view type.");
    }
  }
  CreateGrid(input2, url, title, isDefault, fields, type3) {
    const names = input2.tryGetProperty("fieldNames");
    let selected2;
    if (names !== void 0)
      selected2 = readNativeStandardViewFields(names, fields);
    else {
      const sequence2 = nativeListEnumerable(fields), fallback = requireNativeStandardViewField("Title", fields);
      selected2 = [...sequence2].filter((value) => !nativeListObject(value).IsSystem).map(nativeListObject);
      if (selected2.length === 0)
        selected2 = [fallback];
    }
    let columns = nativeDataListDefaultViewColumns(selected2);
    if (type3 !== 0) {
      const normalized = NativeJsonDomNode.parse(columns.getRawText(), void 0, {}, this.Services.HashContext);
      if (!(normalized instanceof NativeJsonDomArray))
        throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonArray'.");
      for (const node of normalized)
        if (node instanceof NativeJsonDomObject)
          node.set("Mobile", NativeJsonDomValue.create(0, nativeJsonDomTypes.int32));
      columns = new NativeJsonElement(normalized.write({ serializerOptions: "context" }), { maxDepth: 224 });
    }
    return this.Layout(type3, url, title, isDefault, { layout: columns, sort: [], query: [], filter: [] }, grid);
  }
  CreateNews(input2, url, title, isDefault, fields) {
    const heading2 = requireNativeStandardViewField(requiredNativeStandardViewValue(input2, "titleFieldName"), fields);
    if (heading2.Type !== "input")
      nativeChildArgument("News titleFieldName must reference an input field.");
    const summary = input2.tryGetProperty("summaryFieldName") === void 0 ? null : requireNativeStandardViewField(requiredNativeStandardViewValue(input2, "summaryFieldName"), fields).FieldName;
    if (summary !== null && requireNativeStandardViewField(summary, fields).Type !== "input")
      nativeChildArgument("News summaryFieldName must reference an input field.");
    const columns = optionalNativeStandardViewInt(input2, "columns") ?? 2, records = optionalNativeStandardViewInt(input2, "records") ?? 10;
    return this.Layout(998, url, title, isDefault, {
      Columns: columns,
      Records: records,
      TitleField: heading2.FieldName,
      SummaryField: summary,
      ImageSetting: { Position: "top", Ratio: 0.5, width: 50 },
      SummaryLength: 50,
      OtherField: [],
      OtherFieldSplit: "",
      Sort: [],
      query: [],
      Filter: []
    }, news);
  }
  CreateCalendar(input2, url, title, isDefault, fields) {
    const start = requireNativeStandardViewType(requiredNativeStandardViewValue(input2, "startDateFieldName"), fields, "datepicker", "Calendar startDateFieldName");
    const end = requireNativeStandardViewType(requiredNativeStandardViewValue(input2, "endDateFieldName"), fields, "datepicker", "Calendar endDateFieldName");
    const heading2 = requireNativeStandardViewDisplayable(requiredNativeStandardViewValue(input2, "titleFieldName"), fields, "Calendar titleFieldName");
    const description2 = input2.tryGetProperty("descriptionFieldName") === void 0 ? null : requireNativeStandardViewDisplayable(requiredNativeStandardViewValue(input2, "descriptionFieldName"), fields, "Calendar descriptionFieldName").FieldName;
    return this.Layout(100, url, title, isDefault, {
      Scope: 8,
      Columns: { StartTime: start.FieldName, EndTime: end.FieldName, Title: heading2.FieldName, Description: description2 },
      DefaultColor: { background: "#1536F6", color: "#ffffff" },
      Hidden: false,
      ExternalSetting: [],
      query: [],
      Filter: []
    }, calendar);
  }
  CreateTimeline(input2, url, title, isDefault, fields) {
    const date = requireNativeStandardViewType(requiredNativeStandardViewValue(input2, "dateTimeFieldName"), fields, "datepicker", "Timeline dateTimeFieldName");
    const heading2 = requireNativeStandardViewDisplayable(requiredNativeStandardViewValue(input2, "titleFieldName"), fields, "Timeline titleFieldName");
    const description2 = input2.tryGetProperty("descriptionFieldName") === void 0 ? null : requireNativeStandardViewDisplayable(requiredNativeStandardViewValue(input2, "descriptionFieldName"), fields, "Timeline descriptionFieldName").FieldName;
    return this.Layout(102, url, title, isDefault, { Scope: 1, Columns: { DateTime: date.FieldName, Title: heading2.FieldName, Description: description2 }, DefaultColor: "#2197f5", query: [], Filter: [] }, timeline);
  }
  CreateGantt(input2, url, title, isDefault, fields) {
    const task = requireNativeStandardViewType(requiredNativeStandardViewValue(input2, "titleFieldName"), fields, "input", "Gantt titleFieldName");
    const start = requireNativeStandardViewType(requiredNativeStandardViewValue(input2, "startDateFieldName"), fields, "datepicker", "Gantt startDateFieldName");
    const end = requireNativeStandardViewType(requiredNativeStandardViewValue(input2, "endDateFieldName"), fields, "datepicker", "Gantt endDateFieldName");
    return this.Layout(105, url, title, isDefault, { Scope: "month", TaskNameField: task.FieldName, StartDateField: start.FieldName, EndDateField: end.FieldName, Sort: [], query: [], Filter: [] }, gantt);
  }
  Layout(type3, url, title, isDefault, view, viewType2) {
    const LayoutId = this.Services.IdGenerator.NextStringId();
    return {
      AdditionalProperties: /* @__PURE__ */ new Map(),
      LayoutId,
      Type: type3,
      Title: title,
      IsDefault: isDefault,
      IsItemPerm: false,
      Read: new NativeJsonElement(serializeNativeJson([], emptyArray, "default")),
      LayoutView: new NativeJsonElement(serializeNativeJson(view, viewType2, "context"), { maxDepth: 224 }),
      Ext1: new NativeJsonElement(serializeNativeJson({ Url: url }, ext, "default")),
      Ext2: null,
      Ext3: null
    };
  }
};
var nativeStandardViewsParameters = [
  { Name: "views", ClrType: "System.Text.Json.JsonElement", Description: "Ordered standard views. Field references are exact current Data List FieldName values.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeListCreateStandardViewsTool = class _NativeListCreateStandardViewsTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_create_standard_views";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeListCreateStandardViewsTool.ToolName;
  }
  get EventDisplayName() {
    return "Create Standard Data List Views";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Description() {
    return "Create one or more new standard Data List views in one deterministic batch. Use only existing exact FieldName values. This Tool does not support filters, formulas, colors, permissions, external sources, or existing-view updates.";
  }
  get Parameters() {
    return nativeStandardViewsParameters;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  get InputSchemaJson() {
    return nativeStandardViewsInputSchema;
  }
  CreateHandler(context) {
    const handler = new NativeListCreateStandardViewsHandler(this.bindings.GetExecutionServices(context));
    return this.bindings.BindHandler((views, cancellationToken) => handler.ExecuteAsync(views, cancellationToken), this.Parameters);
  }
};
var nativeStandardViewsInputSchema = '{"type":"object","additionalProperties":false,"required":["views"],"properties":{"views":{"type":"array","minItems":1,"maxItems":10,"items":{"type":"object","additionalProperties":false,"required":["kind","title"],"properties":{"kind":{"type":"string","enum":["list","gallery","kanban","calendar","timeline","news","gantt"]},"title":{"type":"string","minLength":1,"maxLength":200},"url":{"type":"string","minLength":1,"maxLength":200,"description":"Optional view link URL. When omitted, the server uses view-{kind}-{view sequence number}."},"isDefault":{"type":"boolean"},"fieldNames":{"type":"array","minItems":1,"maxItems":10,"items":{"type":"string","minLength":1}},"titleFieldName":{"type":"string","minLength":1},"summaryFieldName":{"type":"string","minLength":1},"startDateFieldName":{"type":"string","minLength":1},"endDateFieldName":{"type":"string","minLength":1},"dateTimeFieldName":{"type":"string","minLength":1},"descriptionFieldName":{"type":"string","minLength":1},"columns":{"type":"integer","minimum":1,"maximum":6},"records":{"type":"integer","minimum":1,"maximum":100}}}}}}';

// dist/runtime/native-row-colors.js
var NativeDataListRowColorHandler = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  async ExecuteAsync(rowColors, signal) {
    if (rowColors.valueKind !== "Array")
      nativeChildArgument("rowColors must be an array.", "rowColors");
    const context = this.Services.AgentContext.GetRequired(this.Services.ContextType), state2 = context.State.Definition;
    const layout = (state2 === null ? null : readNativeDataListLayoutDefinition(state2.getRawText())) ?? context.Requirements.ExistingLayout;
    if (layout === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Configure or load the target layout before configuring row colors.");
    if (layout.Type === 100 || layout.Type === 102)
      return NativeToolExecutionResult.Reject("datalist_row_color_not_supported", "Calendar (Type 100) and Timeline (Type 102) use DefaultColor, ColorClass, and ColorClassSetting instead of rowColor.");
    const normalized = normalizeNativeRowColors(rowColors, context.Requirements.Fields, () => this.Services.NewGuidString(), this.Services.HashContext);
    const view = NativeJsonDomNode.parse(layout.LayoutView.getRawText(), void 0, {}, this.Services.HashContext)?.asObject() ?? null;
    if (view === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Current LayoutView must be a JSON object.");
    view.set("rowColor", normalized);
    const result = { ...layout, LayoutView: new NativeJsonElement(view.toJsonString("context"), { maxDepth: 224 }) };
    const allLayouts = [...nativeListEnumerable(context.Requirements.Layouts)].filter((item) => nativeListObject(item).LayoutId !== result.LayoutId).map(nativeListObject);
    allLayouts.push(result);
    validateAllNativeDataListLayouts(allLayouts, nativeListObject(context.Requirements.ListInfo).Type, false);
    await this.Services.AgentContext.SetDefinitionAsync(new NativeJsonElement(writeNativeDataListLayoutDefinition(result), { maxDepth: 224 }), signal);
    return NativeToolExecutionResult.Ok({ configured: true, rowColorCount: normalized.count });
  }
};
var nativeRowColorParameters = [
  { Name: "rowColors", ClrType: "System.Text.Json.JsonElement", Description: null, Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDataListLayoutRowColorConfigureTool = class _NativeDataListLayoutRowColorConfigureTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_layout_configure_row_color";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeDataListLayoutRowColorConfigureTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Data List Row Colors";
  }
  get Description() {
    return "Replace conditional row-color rules on the current layout view. Each rule uses a trusted FieldName and a comparison supported by that field Type.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Parameters() {
    return nativeRowColorParameters;
  }
  get InputSchemaJson() {
    return nativeRowColorInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["rowColors"]);
  }
  CreateHandler(context) {
    const handler = new NativeDataListRowColorHandler(this.bindings.GetExecutionServices(context));
    return this.bindings.BindHandler((rowColors, cancellationToken) => handler.ExecuteAsync(rowColors, cancellationToken), this.Parameters);
  }
};
var nativeRowColorInputSchema = '{\n          "type":"object", "additionalProperties":false, "required":["rowColors"],\n          "properties": {\n            "rowColors":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["color","conditions"],"properties":{\n              "id":{"type":"string","description":"Existing row-color UUID to preserve during replacement. Omit for a new rule."},\n              "color":{"type":"string","description":"Row background colour in #RRGGBB format."},\n              "conditions":{"type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["fieldName","compare"],"properties":{\n                "fieldName":{"type":"string","minLength":1,"description":"Trusted Data List FieldName."},\n                "compare":{"type":"integer","description":"Type-specific ContentListWhereType comparison code."},\n                "value":{"description":"Comparison value. Omit for null, not-null, current-user, and contains-current-user comparisons."}\n              }}}\n            }}}\n          }\n        }';

// dist/runtime/native-list-layout-artifact.js
var NativeDataListLayoutArtifactApplicator = class _NativeDataListLayoutArtifactApplicator extends NativeChildArtifactApplicatorBase {
  ContextType;
  constructor(artifactType3, ContextType) {
    super("ListAgent", "list-layout-definition", artifactType3);
    this.ContextType = ContextType;
  }
  async ApplyAsync(parentContext, artifact, expectedTargetKey, signal) {
    const layout = this.Parse(artifact), context = parentContext.GetRequired(this.ContextType);
    context.State.ListDefinition ?? nativeExecutionStateError("Data List definition must be initialized before child layouts are applied.");
    const layoutId = _NativeDataListLayoutArtifactApplicator.ValidateTargetKey(artifact, expectedTargetKey, layout.LayoutId, "LayoutID");
    if (_NativeDataListLayoutArtifactApplicator.IsAlreadyApplied(context.State.AppliedChildArtifacts, artifact))
      return [layoutId, false];
    await parentContext.UpdateStateAsync(this.ContextType, (current) => {
      const currentDefinition = current.State.ListDefinition ?? nativeExecutionStateError("Data List definition must be initialized before child layouts are applied.");
      const layouts = _NativeDataListLayoutArtifactApplicator.Upsert(currentDefinition.Layouts, (item) => nativeListObject(item).LayoutId, layoutId, layout).map((value) => {
        const item = nativeListObject(value);
        return { ...item, IsDefault: item.LayoutId === layoutId ? layout.IsDefault : layout.IsDefault ? false : item.IsDefault };
      });
      validateAllNativeDataListLayouts(layouts, nativeListObject(currentDefinition.ListInfo).Type, false);
      return new NativeListAgentState(current.State.Codecs, {
        ...current.State,
        ListDefinition: { ...currentDefinition, Layouts: layouts },
        AppliedChildArtifacts: _NativeDataListLayoutArtifactApplicator.AddApplied(current.State.AppliedChildArtifacts, artifact)
      });
    }, signal);
    return [layoutId, true];
  }
};

// dist/runtime/native-specialized-control-context.js
var ns6 = "Akmii.AIBuilder.Engine.Context.";
var dataSourceContext = {
  kind: "object",
  name: ns6 + "WorkflowSpecializedControlScope+ControlDataSourceContext",
  constructorParameters: true,
  members: [{ name: "DataSource", type: { kind: "json-element", nullable: true } }, { name: "Fields", type: { kind: "json-element", nullable: true } }]
};
function nullReference6() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function resolveNativeAnalyticsIntent(creation2) {
  const details = creation2.PlanDetails;
  if (details !== null && details.valueKind === "Object")
    return details.clone();
  const input2 = creation2.Task.TaskInput;
  if (input2 !== null && !isBuilderWhitespace(input2)) {
    try {
      const document = new NativeJsonDocument(input2);
      try {
        if (document.rootElement.valueKind === "Object")
          return document.rootElement.clone();
      } finally {
        document.dispose();
      }
    } catch (error2) {
      if (!(error2 instanceof NativeJsonParseError))
        throw error2;
    }
  }
  return new NativeJsonElement(serializeNativeJson({ Title: creation2.Task.Title, Instructions: input2 }, {
    kind: "object",
    name: "System.Object",
    members: [
      { name: "Title", type: { kind: "string" } },
      { name: "Instructions", type: { kind: "string" } }
    ]
  }, "default"));
}
function resolveNativeAnalyticsObjectKey(intent) {
  for (const name of ["targetControlId", "controlId", "id", "key"]) {
    const value = intent.valueKind === "Object" ? intent.tryGetProperty(name) : void 0;
    if (value?.valueKind === "String") {
      const text26 = value.getString();
      if (!isBuilderWhitespace(text26))
        return trimBuilderWhitespace(text26);
    }
  }
  return null;
}
function preloadNativeSpecializedControlUpdate(intent, state2) {
  if (state2.Definition !== null || intent.valueKind !== "Object")
    return state2;
  const operation4 = intent.tryGetProperty("operation");
  if (operation4?.valueKind !== "String" || operation4.getString() !== "update")
    return state2;
  const type3 = intent.tryGetProperty("controlType");
  if (type3?.valueKind !== "String")
    return state2;
  const existing = intent.tryGetProperty("existingControl");
  if (existing?.valueKind !== "Object")
    return state2;
  const existingType = existing.tryGetProperty("type");
  if (existingType?.valueKind !== "String" || existingType.getString() !== type3.getString())
    return state2;
  return state2.WithDefinition(existing.clone());
}
function createSpecializedFrame(frameKind3, intent, targetKey2) {
  const key2 = targetKey2 ?? resolveNativeWorkflowObjectKey(intent, "targetControlId", "controlId", "id", "key");
  if (frameKind3 === NativeWorkflowKanbanControlAgentContext.FrameKind || frameKind3 === NativeWorkflowGanttControlAgentContext.FrameKind) {
    return createNativeContextFrame(frameKind3, key2, { value: {
      DataSource: intent.tryGetProperty("dataSource")?.clone() ?? null,
      Fields: intent.tryGetProperty("fields")?.clone() ?? null
    }, type: dataSourceContext });
  }
  return createNativeContextFrame(frameKind3, key2);
}
function setSpecializedScope(requirements2, scope2) {
  if (requirements2 instanceof NativeWorkflowKanbanControlAgentRequirements)
    return new NativeWorkflowKanbanControlAgentRequirements(requirements2.ControlIntent, scope2);
  if (requirements2 instanceof NativeWorkflowGanttControlAgentRequirements)
    return new NativeWorkflowGanttControlAgentRequirements(requirements2.ControlIntent, scope2);
  if (requirements2 instanceof NativeWorkflowTableControlAgentRequirements)
    return new NativeWorkflowTableControlAgentRequirements(requirements2.ControlIntent, scope2);
  if (requirements2 instanceof NativeWorkflowCollectionControlAgentRequirements)
    return new NativeWorkflowCollectionControlAgentRequirements(requirements2.ControlIntent, scope2);
  if (requirements2 instanceof NativeWorkflowSublistControlAgentRequirements)
    return new NativeWorkflowSublistControlAgentRequirements(requirements2.ControlIntent, scope2);
  throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values. (Parameter 'requirements')", null, "requirements");
}
function hasInheritedFormScope(scope2) {
  if (scope2 === null)
    nullReference6();
  if (scope2.Frames === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return scope2.Frames.some((frame2) => frame2 === null ? nullReference6() : frame2.Kind === "dashboard" || frame2.Kind === NativeListFormAgentContext.FrameKind);
}
function createSpecializedChild(creation2, frameKind3, create, bindings) {
  const intent = creation2.ParentContext instanceof NativeWorkflowControlAgentContext ? creation2.ParentContext.Requirements.ControlIntent.clone() : resolveNativeWorkflowDelegatedIntent(creation2);
  const scoped = bindings.ScopedRequirements(creation2.ParentContext.RequirementsObject), inherited = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
  const scope2 = bindings.Dashboard.ContextType.is(creation2.ParentContext) ? bindings.Dashboard.CreateCurrentFrame(creation2.ParentContext, inherited) : creation2.ParentContext instanceof NativeListFormAgentContext ? creation2.ParentContext.CreateCurrentFrame(inherited) : hasInheritedFormScope(inherited) ? inherited : bindings.WorkflowScope.InheritWorkflowScope(creation2);
  const requirements2 = create(intent);
  return setSpecializedScope(requirements2, appendNativeContextFrame(appendNativeContextFrames(scope2, creation2.AdditionalContextFrames), createSpecializedFrame(frameKind3, intent, creation2.TargetObjectKey)));
}
function createSpecializedRoot(workflow, frameKind3, intent, create, bindings) {
  const requirements2 = create(intent);
  return setSpecializedScope(requirements2, appendNativeContextFrame(bindings.WorkflowScope.CreateRootWorkflowScope(workflow), createSpecializedFrame(frameKind3, intent, null)));
}
function modelBindings(bindings) {
  return {
    ...bindings.Model,
    ...createNativeSpecializedControlModelStateBindings(),
    ControlStateType: nativeWorkflowControlStateType,
    CreateFrame: createNativeContextFrame,
    JsonDomHashContext: bindings.JsonDomHashContext
  };
}
var NativeWorkflowTableControlAgentContext = class _NativeWorkflowTableControlAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.form.control.table";
  AgentType = "WorkflowTableControlAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowTableControlRequirementsType, nativeWorkflowTableControlStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("WorkflowTableControlAgent", (execution, requirements2, state2) => new _NativeWorkflowTableControlAgentContext(execution, requirements2, preloadNativeSpecializedControlUpdate(requirements2.ControlIntent, state2), bindings), NativeWorkflowTableControlAgentState, {
      requirementsType: nativeWorkflowTableControlRequirementsType,
      stateType: nativeWorkflowTableControlStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeWorkflowTableControlAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    return createSpecializedChild(creation2, this.FrameKind, (intent) => new NativeWorkflowTableControlAgentRequirements(intent), bindings);
  }
  static CreateRootRequirements(workflow, intent, bindings) {
    return createSpecializedRoot(workflow, this.FrameKind, intent, (value) => new NativeWorkflowTableControlAgentRequirements(value), bindings);
  }
  BuildModelInstructions(_resourceSnapshot) {
    return buildNativeWorkflowControlModelContext(this.Requirements, this.Plan, this.State, modelBindings(this.Bindings));
  }
};
function createNativeWorkflowTableControlContextType(bindings) {
  return {
    name: "WorkflowTableControlAgentContext",
    is: (value) => value instanceof NativeWorkflowTableControlAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25, "WorkflowTableControlAgentContext")
  };
}
var NativeWorkflowKanbanControlAgentContext = class _NativeWorkflowKanbanControlAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.form.control.kanban";
  AgentType = "WorkflowKanbanControlAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowKanbanControlRequirementsType, nativeWorkflowKanbanControlStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("WorkflowKanbanControlAgent", (execution, requirements2, state2) => new _NativeWorkflowKanbanControlAgentContext(execution, requirements2, preloadNativeSpecializedControlUpdate(requirements2.ControlIntent, state2), bindings), NativeWorkflowKanbanControlAgentState, {
      requirementsType: nativeWorkflowKanbanControlRequirementsType,
      stateType: nativeWorkflowKanbanControlStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeWorkflowKanbanControlAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    return createSpecializedChild(creation2, this.FrameKind, (intent) => new NativeWorkflowKanbanControlAgentRequirements(intent), bindings);
  }
  static CreateRootRequirements(workflow, intent, bindings) {
    return createSpecializedRoot(workflow, this.FrameKind, intent, (value) => new NativeWorkflowKanbanControlAgentRequirements(value), bindings);
  }
  BuildModelInstructions(_resourceSnapshot) {
    return buildNativeWorkflowControlModelContext(this.Requirements, this.Plan, this.State, modelBindings(this.Bindings));
  }
};
function createNativeWorkflowKanbanControlContextType(bindings) {
  return {
    name: "WorkflowKanbanControlAgentContext",
    is: (value) => value instanceof NativeWorkflowKanbanControlAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25, "WorkflowKanbanControlAgentContext")
  };
}
var NativeWorkflowGanttControlAgentContext = class _NativeWorkflowGanttControlAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.form.control.gantt";
  AgentType = "WorkflowGanttControlAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowGanttControlRequirementsType, nativeWorkflowGanttControlStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("WorkflowGanttControlAgent", (execution, requirements2, state2) => new _NativeWorkflowGanttControlAgentContext(execution, requirements2, preloadNativeSpecializedControlUpdate(requirements2.ControlIntent, state2), bindings), NativeWorkflowGanttControlAgentState, {
      requirementsType: nativeWorkflowGanttControlRequirementsType,
      stateType: nativeWorkflowGanttControlStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeWorkflowGanttControlAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    return createSpecializedChild(creation2, this.FrameKind, (intent) => new NativeWorkflowGanttControlAgentRequirements(intent), bindings);
  }
  static CreateRootRequirements(workflow, intent, bindings) {
    return createSpecializedRoot(workflow, this.FrameKind, intent, (value) => new NativeWorkflowGanttControlAgentRequirements(value), bindings);
  }
  BuildModelInstructions(_resourceSnapshot) {
    return buildNativeWorkflowControlModelContext(this.Requirements, this.Plan, this.State, modelBindings(this.Bindings));
  }
};
function createNativeWorkflowGanttControlContextType(bindings) {
  return {
    name: "WorkflowGanttControlAgentContext",
    is: (value) => value instanceof NativeWorkflowGanttControlAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25, "WorkflowGanttControlAgentContext")
  };
}
var NativeWorkflowCollectionControlAgentContext = class _NativeWorkflowCollectionControlAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.form.control.collection";
  AgentType = "WorkflowCollectionControlAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowCollectionControlRequirementsType, nativeWorkflowCollectionControlStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("WorkflowCollectionControlAgent", (execution, requirements2, state2) => new _NativeWorkflowCollectionControlAgentContext(execution, requirements2, preloadNativeSpecializedControlUpdate(requirements2.ControlIntent, state2), bindings), NativeWorkflowCollectionControlAgentState, {
      requirementsType: nativeWorkflowCollectionControlRequirementsType,
      stateType: nativeWorkflowCollectionControlStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeWorkflowCollectionControlAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    return createSpecializedChild(creation2, this.FrameKind, (intent) => new NativeWorkflowCollectionControlAgentRequirements(intent), bindings);
  }
  static CreateRootRequirements(workflow, intent, bindings) {
    return createSpecializedRoot(workflow, this.FrameKind, intent, (value) => new NativeWorkflowCollectionControlAgentRequirements(value), bindings);
  }
  BuildModelInstructions(_resourceSnapshot) {
    return buildNativeWorkflowControlModelContext(this.Requirements, this.Plan, this.State, modelBindings(this.Bindings));
  }
};
function createNativeWorkflowCollectionControlContextType(bindings) {
  return {
    name: "WorkflowCollectionControlAgentContext",
    is: (value) => value instanceof NativeWorkflowCollectionControlAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25, "WorkflowCollectionControlAgentContext")
  };
}
var NativeWorkflowSublistControlAgentContext = class _NativeWorkflowSublistControlAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.form.control.list";
  AgentType = "WorkflowSublistControlAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowSublistControlRequirementsType, nativeWorkflowSublistControlStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("WorkflowSublistControlAgent", (execution, requirements2, state2) => new _NativeWorkflowSublistControlAgentContext(execution, requirements2, preloadNativeSpecializedControlUpdate(requirements2.ControlIntent, state2), bindings), NativeWorkflowSublistControlAgentState, {
      requirementsType: nativeWorkflowSublistControlRequirementsType,
      stateType: nativeWorkflowSublistControlStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeWorkflowSublistControlAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    return createSpecializedChild(creation2, this.FrameKind, (intent) => new NativeWorkflowSublistControlAgentRequirements(intent), bindings);
  }
  static CreateRootRequirements(workflow, intent, bindings) {
    return createSpecializedRoot(workflow, this.FrameKind, intent, (value) => new NativeWorkflowSublistControlAgentRequirements(value), bindings);
  }
  BuildModelInstructions(_resourceSnapshot) {
    const pending = this.State.PendingFormulaArtifacts;
    if (pending === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    const pendingFormulaArtifacts = [...pending].sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0).map(([runId2, artifact]) => {
      if (artifact === null)
        nullReference6();
      return { runId: runId2, ContentHash: artifact.ContentHash };
    });
    const completeContext = buildNativeWorkflowControlModelContext(this.Requirements, this.Plan, this.State, modelBindings(this.Bindings));
    const metadata2 = serializeNativeJson({ stateRevision: this.Version, pendingFormulaArtifacts }, {
      kind: "object",
      name: "System.Object",
      members: [
        { name: "stateRevision", type: { kind: "int64" } },
        { name: "pendingFormulaArtifacts", type: { kind: "array", element: { kind: "object", name: "System.Object", members: [
          { name: "runId", type: { kind: "string" } },
          { name: "ContentHash", type: { kind: "string" } }
        ] } } }
      ]
    }, "context");
    return completeContext + "\n\nCurrent Sublist runtime metadata (trusted data):\n" + metadata2 + "\nFormula artifacts are applied by their owning Tool.";
  }
};
function createNativeWorkflowSublistControlContextType(bindings) {
  return {
    name: "WorkflowSublistControlAgentContext",
    is: (value) => value instanceof NativeWorkflowSublistControlAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25, "WorkflowSublistControlAgentContext")
  };
}
var NativeDashboardAnalyticsControlAgentContext = class _NativeDashboardAnalyticsControlAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "dashboard.control.analytics";
  AgentType = "DashboardAnalyticsControlAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeDashboardAnalyticsControlRequirementsType, nativeDashboardAnalyticsControlStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("DashboardAnalyticsControlAgent", (execution, requirements2, state2) => new _NativeDashboardAnalyticsControlAgentContext(execution, requirements2, preloadNativeSpecializedControlUpdate(requirements2.ControlIntent, state2), bindings), NativeDashboardAnalyticsControlAgentState, {
      requirementsType: nativeDashboardAnalyticsControlRequirementsType,
      stateType: nativeDashboardAnalyticsControlStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeDashboardAnalyticsControlAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    const parentAgentType = creation2.ParentContext.AgentType;
    if (parentAgentType !== "DashboardAgent" && parentAgentType !== "ListFormAgent")
      throw new NativeChildRuntimeError("InvalidOperationException", "DashboardAnalyticsControlAgent can only be delegated by a Dashboard or ListForm Agent.");
    const intent = resolveNativeAnalyticsIntent(creation2), scoped = bindings.ScopedRequirements(creation2.ParentContext.RequirementsObject);
    let scope2 = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
    if (creation2.ParentContext instanceof NativeDashboardAgentContext)
      scope2 = creation2.ParentContext.CreateCurrentFrame(scope2);
    else if (creation2.ParentContext instanceof NativeListFormAgentContext)
      scope2 = creation2.ParentContext.CreateCurrentFrame(scope2);
    return new NativeDashboardAnalyticsControlAgentRequirements(intent, appendNativeContextFrame(appendNativeContextFrames(scope2, creation2.AdditionalContextFrames), createNativeContextFrame(this.FrameKind, creation2.TargetObjectKey ?? resolveNativeAnalyticsObjectKey(intent))));
  }
  BuildModelInstructions(_resourceSnapshot) {
    return buildNativeWorkflowControlModelContext(this.Requirements, this.Plan, this.State, modelBindings(this.Bindings));
  }
};
function createNativeDashboardAnalyticsControlContextType(bindings) {
  return {
    name: "DashboardAnalyticsControlAgentContext",
    is: (value) => value instanceof NativeDashboardAnalyticsControlAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25, "DashboardAnalyticsControlAgentContext")
  };
}

// dist/runtime/native-layout-configure.js
var nativeLayoutFormulaContinuationJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.DataListLayoutConfigureTool+FormulaContinuationState",
  constructorParameters: true,
  members: [
    { name: "Formulas", type: { kind: "array", element: {
      kind: "object",
      name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.DataListLayoutConfigureTool+FormulaTargetState",
      constructorParameters: true,
      members: [{ name: "Root", type: { kind: "string" } }, { name: "Pointer", type: { kind: "string" } }]
    } } },
    { name: "DirectFormulasApplied", type: { kind: "int32" } }
  ]
};
function invalidOperation5(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function invalidData4(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var isJsonException = (error2) => error2 instanceof NativeJsonSerializerError && (error2.exceptionType === "JsonException" || error2.exceptionType === "JsonReaderException");
var isArgumentException = (error2) => error2 instanceof NativeChildRuntimeError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType);
var NativeDataListLayoutConfigureHandler = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  async ExecuteAsync(operation4, settings, type3 = null, layoutId = null, title = null, isDefault = null, isItemPerm = null, read3 = null, signal) {
    const services = this.Services, configuration2 = services.Configuration, context = services.AgentContext.GetRequired(services.ContextType);
    if (settings.valueKind !== "Object")
      nativeChildArgument("settings must be an object.");
    const create = operation4 === "create";
    let existing = null;
    if (!create) {
      try {
        existing = context.State.Definition === null ? context.Requirements.ExistingLayout : readNativeDataListLayoutDefinition(context.State.Definition.getRawText());
      } catch (error2) {
        if (!isJsonException(error2))
          throw error2;
        return NativeToolExecutionResult.Reject("datalist_layout_definition_invalid", "The current layout definition is invalid. Reload the complete target layout, including LayoutID, before updating it.");
      }
      if (existing !== null && isBuilderWhitespace(existing.LayoutId ?? ""))
        return NativeToolExecutionResult.Reject("datalist_layout_definition_invalid", "The current layout definition must contain a nonempty LayoutID. Reload the target layout before updating it.");
    }
    if (!create && existing === null)
      invalidOperation5("update requires an existing target layout.");
    if (!create && !isBuilderWhitespace(layoutId ?? "") && trimBuilderWhitespace(layoutId) !== existing.LayoutId)
      nativeChildArgument("layoutId must match the trusted target layout when supplied.", "layoutId");
    if (create && !isBuilderWhitespace(layoutId ?? ""))
      nativeChildArgument("layoutId is system-generated when creating a layout.", "layoutId");
    const actualType = create ? type3 ?? nativeChildArgument("type is required when creating a layout.") : existing.Type;
    if (!create && type3 !== null && type3 !== actualType)
      invalidOperation5("Layout Type is immutable; create a new layout to change view type.");
    if (!nativeDataListLayoutContract.IsKnownType(actualType))
      nativeChildArgument(`Unsupported layout Type '${actualType}'.`);
    const firstView = create && nativeListObject(context.Requirements.ViewIndex).length === 0;
    if (firstView && isDefault === false)
      nativeChildArgument("The first created view must be the default view.", "isDefault");
    const queryChanges = settings.tryGetProperty(queryChangesProperty);
    if (queryChanges !== void 0 && settings.tryGetProperty("query") !== void 0)
      return NativeToolExecutionResult.Reject("datalist_layout_query_invalid", "Use either queryChanges or query.");
    for (const property of settings.enumerateObject()) {
      if (property.name === "rowColor")
        nativeChildArgument("Configure LayoutView.rowColor with list_layout_configure_row_color after the layout has been created or updated; do not supply it in settings.");
      if (ordinalIgnoreCaseKey(property.name) === "FILTER")
        nativeChildArgument("Configure LayoutView.filter with data_filter_configure after the layout has been created or updated; do not supply it in settings.");
      if (!nativeDataListLayoutContract.GetViewProperties(actualType).has(property.name) && property.name !== "Ext1" && property.name !== queryChangesProperty)
        nativeChildArgument(`'${property.name}' is not valid for layout Type '${actualType}'.`);
    }
    configuration2.RejectInlineExternalFilters(actualType, settings);
    const view = create ? await this.LoadViewAsync(actualType, signal) : configuration2.Parse(existing.LayoutView)?.asObject() ?? configuration2.Object();
    const ext1 = create ? await this.LoadExt1Async(actualType, signal) : configuration2.Parse(existing.Ext1 ?? new NativeJsonElement("{}"))?.asObject() ?? configuration2.Object();
    if (create)
      configuration2.ClearSampleFieldReferences(actualType, view, ext1);
    if (create)
      configuration2.SanitizeTypeSpecificProperties(actualType, view, ext1);
    let hasRequestedUrl = false;
    for (const property of settings.enumerateObject()) {
      if (property.name === queryChangesProperty)
        continue;
      if (property.name === "Ext1") {
        if (property.value.valueKind !== "Object")
          nativeChildArgument("settings.Ext1 must be an object.");
        for (const item of property.value.enumerateObject()) {
          configuration2.ValidateExt1Property(actualType, item.name);
          ext1.set(item.name, configuration2.Parse(item.value));
          hasRequestedUrl ||= item.name === "Url";
        }
      } else {
        view.set(property.name, configuration2.Parse(property.value));
        configuration2.RemoveDisplayStyle(view.get(property.name));
      }
    }
    if (queryChanges !== void 0) {
      try {
        const current = view.get("query");
        const existing2 = !view.containsKey("query") ? void 0 : current instanceof NativeJsonDomArray ? [...current] : nativeChildArgument("The existing query must be an array.");
        const fields = context.Requirements.Fields;
        const result2 = applyViewQueryChanges(JSON.parse(queryChanges.getRawText()), existing2, nativeListObject(context.Requirements.ListInfo).Type, [...nativeListEnumerable(fields)].map((field) => nativeListObject(field)), (name) => resolveNativeDataListLayoutFieldName(name, fields, false), (field) => configuration2.CreateQueryField(field), (entry) => {
          const name = entry instanceof NativeJsonDomObject ? entry.get("FieldName") : null;
          const value = name instanceof NativeJsonDomValue ? name.tryGetValue(nativeJsonDomTypes.string) : null;
          return value?.success ? value.value : null;
        }, (entry) => entry?.deepClone() ?? null, nativeChildArgument);
        view.set("query", configuration2.Array(result2));
      } catch (error2) {
        if (!isArgumentException(error2) && !isJsonException(error2))
          throw error2;
        return NativeToolExecutionResult.Reject("datalist_layout_query_invalid", error2.message);
      }
    }
    if (create)
      configuration2.ApplyCreationDefaults(actualType, view, ext1);
    if (create || hasRequestedUrl) {
      const source2 = ext1.get("Url")?.getValue("System.String") ?? title ?? "";
      ext1.set("Url", configuration2.String(configuration2.CreateUniqueUrl(source2, title, actualType, context.Requirements.ViewIndex, create ? null : existing?.LayoutId ?? null)));
    }
    if (create && actualType === 0 && settings.tryGetProperty("layout") === void 0) {
      let libraryFields = [];
      if (nativeListObject(context.Requirements.ListInfo).Type === 16) {
        const sample = await services.ResourceCatalog.GetAsync(nativeLibraryDefaultFieldsSamplePath, ["datalist"], signal) ?? invalidOperation5("Document library field sample is unavailable.");
        libraryFields = deserializeNativeJson(sample.Content, { kind: "array", element: nativeDataListFieldDefinitionJsonType }, "context") ?? invalidData4("Document library field sample is invalid.");
        for (const field of libraryFields)
          normalizeNativeDataListFieldDefinition(field);
      }
      try {
        const selected2 = selectNativeDataListDefaultViewFields(nativeListObject(context.Requirements.ListInfo).Type, context.Requirements.Fields, nativeDataListBusinessFields(context.Requirements.Fields, libraryFields));
        view.set("layout", configuration2.Parse(nativeDataListDefaultViewColumns(selected2)));
      } catch (error2) {
        if (!isArgumentException(error2))
          throw error2;
        return NativeToolExecutionResult.Reject("datalist_default_view_fields_invalid", error2.message);
      }
    }
    const metadataOnly = !create && [...settings.enumerateObject()].every((property) => property.name === "Ext1" && [...property.value.enumerateObject()].every((item) => item.name === "Url"));
    if (!metadataOnly) {
      configuration2.NormalizeFieldReferences(actualType, view, ext1, context.Requirements.Fields, create ? null : existing.LayoutView, create || settings.tryGetProperty("layout") !== void 0, queryChanges === void 0 && (create || settings.tryGetProperty("query") !== void 0), create, settings);
      if (create || ["DefaultColor", "ColorClassSetting", "ExternalSetting"].some((name) => settings.tryGetProperty(name) !== void 0))
        configuration2.NormalizeCalendarColors(actualType, view);
    }
    const formulaTargets = metadataOnly ? [] : configuration2.FindFormulaTargets(view, ext1);
    let directFormulaCount = 0;
    for (const formula of formulaTargets.filter((item) => item.DirectSource !== null)) {
      try {
        const resolution = await services.DirectFormulaResolver.ResolveAsync(formula.DirectSource, signal);
        const expression = configuration2.Parse(resolution.Expression)?.asArray() ?? invalidData4("Direct Formula returned an invalid layout expression token array.");
        configuration2.ReplaceFormula(formula.Root === "LayoutView" ? view : ext1, formula.Pointer, expression);
        directFormulaCount++;
      } catch (error2) {
        if (!(error2 instanceof NativeDirectFormulaBuildError))
          throw error2;
        return NativeToolExecutionResult.Reject(error2.Code, error2.message, error2.Details);
      }
    }
    const resolvedIsItemPerm = isItemPerm ?? existing?.IsItemPerm ?? false, requestedRead = read3 ?? existing?.Read ?? null;
    const unchangedPermissions = !create && (isItemPerm === null || isItemPerm === existing.IsItemPerm) && (read3 === null || NativeJsonDomNode.deepEquals(NativeJsonDomNode.serializeToNode(read3, nativeJsonDomTypes.element, configuration2.HashContext), NativeJsonDomNode.serializeToNode(existing.Read ?? new NativeJsonElement("[]"), nativeJsonDomTypes.element, configuration2.HashContext)));
    let currentApplicationCategory = null;
    if (!unchangedPermissions && configuration2.HasCurrentApplicationGroup(requestedRead)) {
      try {
        currentApplicationCategory = services.GetApplicationCategory(services.GetRequiredApplicationScope());
      } catch (error2) {
        if (!services.IsValidationException(error2))
          throw error2;
        return NativeToolExecutionResult.Reject("datalist_application_scope_invalid", error2.message);
      }
    }
    const resolvedRead = unchangedPermissions ? existing?.Read ?? null : configuration2.ValidateRead(resolvedIsItemPerm, requestedRead, currentApplicationCategory, read3 !== null);
    configuration2.Validate(actualType, view, ext1, create);
    if (create)
      configuration2.ValidateFieldContracts(actualType, view, context.Requirements.Fields);
    if (actualType === 100 && (create || settings.tryGetProperty("ExternalSetting") !== void 0))
      configuration2.ValidateCalendarExternalSettings(view);
    const result = {
      LayoutId: create ? services.IdGenerator.NextStringId() : existing.LayoutId,
      Type: actualType,
      Title: title ?? (create ? "" : existing.Title),
      LayoutView: configuration2.Element(view),
      Ext1: configuration2.Element(ext1),
      Ext2: existing?.Ext2 ?? null,
      Ext3: existing?.Ext3 ?? null,
      IsDefault: isDefault ?? existing?.IsDefault ?? firstView,
      IsItemPerm: resolvedIsItemPerm,
      Read: resolvedRead,
      AdditionalProperties: existing?.AdditionalProperties ?? /* @__PURE__ */ new Map()
    };
    const allViews = [...nativeListEnumerable(context.Requirements.Layouts)].filter((item) => nativeListObject(item).LayoutId !== result.LayoutId).map(nativeListObject);
    allViews.push(result);
    validateAllNativeDataListLayouts(allViews, nativeListObject(context.Requirements.ListInfo).Type, false);
    await services.AgentContext.SetDefinitionAsync(new NativeJsonElement(writeNativeDataListLayoutDefinition(result), { maxDepth: 224 }), signal);
    const formulas = formulaTargets.filter((item) => item.Requirement !== null);
    if (formulas.length > 0) {
      const sequence2 = await services.CreateChildAgentSequenceAsync(formulas.map((formula) => nativeChildAgentRequest({
        AgentType: "WorkflowFormulaAgent",
        DisplayTitle: "Configure Data List layout formula",
        TargetObjectKey: `${result.LayoutId ?? ""}:${formula.Pointer}`,
        UserMessage: `Use the expression editor to generate the value for Data List layout property '${formula.Pointer}'. ${formula.Requirement ?? ""} Return one non-empty formula token array only.`
      })), signal);
      const state2 = { Formulas: formulas.map((formula) => ({ Root: formula.Root, Pointer: formula.Pointer })), DirectFormulasApplied: directFormulaCount };
      return NativeToolExecutionResult.WaitForChildAgents(sequence2, state2, services.StorageSerializer);
    }
    return NativeToolExecutionResult.Ok({ configured: true, layoutId: result.LayoutId, type: actualType, formulasApplied: directFormulaCount, directFormulasApplied: directFormulaCount });
  }
  async LoadViewAsync(type3, signal) {
    return this.LoadSamplePropertyAsync(type3, "LayoutView", signal);
  }
  async LoadExt1Async(type3, signal) {
    return this.LoadSamplePropertyAsync(type3, "Ext1", signal);
  }
  async LoadSamplePropertyAsync(type3, property, signal) {
    const document = await this.Services.ResourceCatalog.GetAsync(nativeDataListLayoutContract.GetSamplePath(type3), ["datalist/layout"], signal) ?? invalidOperation5("Layout sample is unavailable.");
    const root = nativeListObject(NativeJsonDomNode.parse(document.Content, void 0, {}, this.Services.Configuration.HashContext)).asObject();
    return nativeListObject(root.get(property)).asObject();
  }
};
var NativeDataListLayoutConfigureContinuation = class {
  Services;
  Resume;
  constructor(Services, Resume) {
    this.Services = Services;
    this.Resume = Resume;
  }
  async ResumeAsync(context, signal) {
    const state2 = deserializeNativeJson(this.Resume.GetContinuationState(context).getRawText(), nativeLayoutFormulaContinuationJsonType, "default") ?? invalidData4("Layout formula continuation state is invalid.");
    const children = nativeListObject(this.Resume.GetChildResults(context)), formulas = nativeListObject(state2.Formulas);
    if (children.length !== formulas.length)
      return NativeToolExecutionResult.Reject("datalist_layout_formula_result_count_invalid", "Formula Agent did not produce every expected layout formula.");
    const layoutContext = this.Services.AgentContext.GetRequired(this.Services.ContextType), configuration2 = this.Services.Configuration;
    const layout = layoutContext.State.Definition === null ? null : readNativeDataListLayoutDefinition(layoutContext.State.Definition.getRawText());
    if (layout === null)
      invalidData4("Current layout definition is missing.");
    const view = configuration2.Parse(layout.LayoutView)?.asObject() ?? invalidData4("Current LayoutView is invalid.");
    const ext1 = configuration2.Parse(layout.Ext1 ?? new NativeJsonElement("{}"))?.asObject() ?? invalidData4("Current Ext1 is invalid.");
    for (let index = 0; index < formulas.length; index++) {
      const target2 = formulas[index], child3 = nativeListObject(children[index]);
      const artifact = this.Resume.IsSuccessful(child3) ? this.Resume.GetArtifact(child3) : null;
      if (artifact === null || artifact.ArtifactType !== "workflow-formula-expression")
        return NativeToolExecutionResult.Reject("datalist_layout_formula_agent_failed", "Formula Agent did not produce a layout formula expression.");
      const formula = NativeJsonDomNode.parse(artifact.Content, void 0, {}, configuration2.HashContext)?.asArray() ?? invalidData4("Formula Agent returned an invalid expression token array.");
      if (formula.count === 0)
        invalidData4("Formula Agent returned an empty expression token array.");
      configuration2.ReplaceFormula(nativeListObject(target2).Root === "LayoutView" ? view : ext1, nativeListObject(target2).Pointer, formula);
    }
    const completed = { ...layout, LayoutView: configuration2.Element(view, "context"), Ext1: configuration2.Element(ext1, "context") };
    await this.Services.AgentContext.SetDefinitionAsync(new NativeJsonElement(writeNativeDataListLayoutDefinition(completed), { maxDepth: 224 }), signal);
    return NativeToolExecutionResult.Ok({ configured: true, formulasApplied: formulas.length + state2.DirectFormulasApplied, directFormulasApplied: state2.DirectFormulasApplied, layoutId: completed.LayoutId });
  }
};
var nativeLayoutConfigureParameters = [
  { Name: "operation", ClrType: "System.String", Description: null, Optional: false },
  { Name: "settings", ClrType: "System.Text.Json.JsonElement", Description: null, Optional: false },
  { Name: "type", ClrType: "System.Nullable<System.Int32>", Description: null, Optional: true, DefaultValue: null },
  ...["layoutId", "title"].map((Name) => ({ Name, ClrType: "System.String", Description: null, Optional: true, DefaultValue: null })),
  ...["isDefault", "isItemPerm"].map((Name) => ({ Name, ClrType: "System.Nullable<System.Boolean>", Description: null, Optional: true, DefaultValue: null })),
  { Name: "read", ClrType: "System.Nullable<System.Text.Json.JsonElement>", Description: null, Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDataListLayoutConfigureTool = class _NativeDataListLayoutConfigureTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_layout_configure";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeDataListLayoutConfigureTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Data List Layout";
  }
  get Description() {
    return "Create or update one Data List layout. settings are strictly limited by layout Type; never pass raw LayoutView or Ext1. A formula-valued setting may use a {formulaDirectSource:...} wrapper only when its complete value is one supported direct Formula source.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeLayoutConfigureInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["operation", "type", "title"]);
  }
  CreateHandler(context) {
    const handler = new NativeDataListLayoutConfigureHandler(this.bindings.GetExecutionServices(context));
    return this.bindings.BindHandler((...args) => handler.ExecuteAsync(...args), nativeLayoutConfigureParameters);
  }
  CreateContinuationHandler(context) {
    const continuation2 = new NativeDataListLayoutConfigureContinuation(this.bindings.GetExecutionServices(context), this.bindings.Resume);
    return this.bindings.BindContinuation((resume, cancellationToken) => continuation2.ResumeAsync(resume, cancellationToken));
  }
};
var nativeLayoutConfigureInputSchema = '{"type":"object","additionalProperties":false,"required":["operation","settings"],"properties":{"operation":{"type":"string","enum":["create","update"]},"type":{"type":"integer","enum":[0,100,102,104,105,998,999]},"layoutId":{"type":"string"},"title":{"type":"string"},"isDefault":{"type":"boolean"},"isItemPerm":{"type":"boolean"},"read":{"type":"array","description":"View-permission principals. Persisted entries use uppercase ID, Name, and numeric Type: 1=user, 2=organization, 3=user group. For a current-application Type 3 group, pass currentApplicationGroup:true; the tool fills the required category metadata from trusted application context. For a global Type 3 group, omit Attr and currentApplicationGroup."},"settings":{"type":"object"}}}';
export { NativeListAgentState, createNativeDashboardContextType, NativeDashboardAgentState, NativeDashboardAgentContext, NativeWorkflowControlAgentContext, NativeWorkflowControlAgentState, readNativeFormContextDefinition, readNativeFormDefinitionForContext, createNativeListFrame, readNativeListDesignPlanExecutionFrame, NativeDashboardAnalyticsControlAgentContext, NativeWorkflowTableControlAgentContext, NativeWorkflowKanbanControlAgentContext, NativeWorkflowGanttControlAgentContext, NativeWorkflowCollectionControlAgentContext, NativeWorkflowSublistControlAgentContext, NativeWorkflowInitializeTool, NativeListAgentContext, createCompleteNativeFormReportLoad, NativeFormReportLoadTool, NativeDashboardAgentRequirements, nativeDashboardRequirementsType, nativeDashboardStateType, nativeWorkflowCollectionSampleSelectionJsonType, NativeWorkflowTableControlAgentRequirements, NativeWorkflowTableControlAgentState, nativeWorkflowTableControlRequirementsType, nativeWorkflowTableControlStateType, NativeWorkflowKanbanControlAgentRequirements, NativeWorkflowKanbanControlAgentState, nativeWorkflowKanbanControlRequirementsType, nativeWorkflowKanbanControlStateType, NativeWorkflowGanttControlAgentRequirements, NativeWorkflowGanttControlAgentState, nativeWorkflowGanttControlRequirementsType, nativeWorkflowGanttControlStateType, NativeWorkflowCollectionControlAgentRequirements, NativeWorkflowCollectionControlAgentState, nativeWorkflowCollectionControlRequirementsType, nativeWorkflowCollectionControlStateType, NativeWorkflowSublistControlAgentRequirements, NativeWorkflowSublistControlAgentState, nativeWorkflowSublistControlRequirementsType, nativeWorkflowSublistControlStateType, NativeDashboardAnalyticsControlAgentRequirements, NativeDashboardAnalyticsControlAgentState, nativeDashboardAnalyticsControlRequirementsType, nativeDashboardAnalyticsControlStateType, createNativeSpecializedControlModelStateBindings, NativeWorkflowControlAgentRequirements, nativeWorkflowControlRequirementsType, nativeWorkflowControlStateType, createNativeWorkflowControlContextType, nativeWorkflowInitializeParameters, buildNativeWorkflowInitializeInputSchema, createNativeWorkflowInitializeHandler, createCompleteNativeFormReportPrepareUpdate, createCompleteNativeFormReportMutate, createCompleteNativeFormReportFinalize, NativeFormReportPrepareUpdateTool, NativeFormReportMutateTool, NativeFormReportFinalizeDefinitionTool, nativeListAgentRequirements, tryReadNativeListIdentityType, readNativeListIdentityType, extractNativeListIdentityFrames, createNativeListRootRequirements, inheritNativeDataListScope, createNativeListChildRequirements, createNativeListContextRegistration, nativeListLayoutAgentRequirements, NativeListLayoutAgentState, readNativeListLayoutOptionalInteger, readNativeListLayoutBoolean, isNativeListLayoutUpdate, isNativeListLayoutDefaultViewUpdate, createNativeListLayoutChildRequirements, NativeListLayoutAgentContext, createNativeListLayoutContextRegistration, nativeFormReportFieldSamplesParameters, createCompleteNativeFormReportGetFieldSamples, NativeFormReportGetFieldSamplesTool, createNativeFormGetControlsHandler, nativeFormGetControlsParameters, nativeFormGetControlsInputSchemaJson, NativeFormGetControlsTool, NativeFormReportLayoutArtifactApplicator, readNativeStandardViewBoolean, requiredNativeStandardViewValue, nativeStandardViewNameForType, nativeStandardViewNameFor, requireNativeStandardViewField, readNativeStandardViewFields, requireNativeStandardViewType, requireNativeStandardViewDisplayable, optionalNativeStandardViewInt, NativeListCreateStandardViewsHandler, nativeStandardViewsParameters, NativeListCreateStandardViewsTool, nativeStandardViewsInputSchema, NativeDataListRowColorHandler, nativeRowColorParameters, NativeDataListLayoutRowColorConfigureTool, nativeRowColorInputSchema, NativeDataListLayoutArtifactApplicator, preloadNativeSpecializedControlUpdate, createNativeWorkflowTableControlContextType, createNativeWorkflowKanbanControlContextType, createNativeWorkflowGanttControlContextType, createNativeWorkflowCollectionControlContextType, createNativeWorkflowSublistControlContextType, createNativeDashboardAnalyticsControlContextType, nativeLayoutFormulaContinuationJsonType, NativeDataListLayoutConfigureHandler, NativeDataListLayoutConfigureContinuation, nativeLayoutConfigureParameters, NativeDataListLayoutConfigureTool, nativeLayoutConfigureInputSchema };
