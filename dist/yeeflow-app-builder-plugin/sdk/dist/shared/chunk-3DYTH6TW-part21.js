import "./chunk-3DYTH6TW-part20.js";
import { NativeJsonParseError, NativeChildRuntimeError, NativeJsonValueError, NativeJsonSerializerError, nativeListEnumerable, nativeListObject, getRequiredNativeListAgentFrame, emptyNativeContextScope, isBuilderWhitespace, trimBuilderWhitespace, resolveNativeJsonSerializerPolicy, nativeContextFramesJsonType, readNativeWorkflowInitializationRequirements, nativeWorkflowFormDefinitionType, nativeWorkflowNodeDefinitionType, deserializeNativeJson, nativeFormulaWorkflowFrameJsonType, NativeJsonElement, serializeNativeJson, createNativeDesignerWorkflowCatalog, nativeFormulaWorkflowFrameValue, NativeJsonDictionary, nativeDomainDesignerAddressJsonType, nativeWorkflowFormValidationIssueJsonType, elementEquals, createNativeDesignerControlValidationSnapshot, NativeDomainDesignerOperationState, nativeDomainDesignerOperationStateJsonType, nativeAIJsonStorageOptions, NativeAgentChildResultMode, nativeChildAgentRequest, NativeChildAgentStartMode, NativeDomainDesignerGraphImpact, NativeToolExecutionStatus, NativeJsonDomNode, NativeFormSectionSupport, legacySectionIndex, NativeJsonDomObject, NativeJsonDomValue, nativeJsonDomTypes, publishNativeFormControlNode, convertNativeDataListFieldToWorkflowFormControl, setNativeFormControlOneRow, parseNativeFormSpecialPropertyArtifact, readNativeFormRequiredString, applyNativeFormControlPresentationDefaults, nativeFormDomNode, NativeFormJsonPointer, anyNativeListSequence, NativeJsonDomArray, isNativeListFieldReplacementReady, singleNativeDataListField, findNativeListDefinitionReference, filterSequence, nativeChatAgentRequirementsType, nativeChatAgentStateType, NativeChatAgentState, NativeChatAgentRequirements, NativeAgentArtifactSource, writeNativeDashboardDesignerScopeData, readNativeDashboardDesignerScopeData, NativeDomainDesignerAddress, NativeFormPropertySchemaCore, validateNativeListDeletionTargets, validateNativeListFieldReplacementPlan, nativeDataListDeletionTargetEquals, NativeDataListDeletionKind, nativeListDeletionAliases, mapNativeListSequence, requireNativeListDeletionArray, nativeListDeletionText, nativeListInvariantId, hasNativeListDeletionForeignList, nativeListDeletionScalar, isNativeListDeletionColumn, nativeDataListLayoutContract, escapeNativeListReferencePath, validateAllNativeDataListLayouts, validateNativeDataListFormReferences, createNativeDataListDeletionPlan, validateNativeListIdentity, createNativeDataListSavedObject, NativeDataListObjectWriteMode, allNativeListSequence, nativeDataListSavedObjectEquals, NativeDataListObjectKind, readNativeDataListDefinition, getRequiredCurrentListId, nativeDataListFieldBatchContextFrameValue, NativeSharedResourceData, nativeApplicationScopeEquals, writeNativeAppAgentRequirements, readNativeAppAgentRequirements, writeNativeAppAgentState, readNativeAppAgentState, validateNativeWorkflowFormPropertyIssues, NativeDirectFormulaBuildError, prepareNativeLegacyFormControlForEdit, nativeLookupControlAttrs, resolveNativeLookupControlSourceFields, validateNativeLookupListBindings, NativeLookupControlFieldError, applyNativeControlToolOverrides, resolveNativeFormRoot, readNativeFormPropertyContinuationState, NativeJsonDocument } from "./chunk-3DYTH6TW-part0.js";
import { nativeChildValidationError, appendNativeContextFrames, withNativeWorkflowConnectionEndpoints, createNativeContextFrame, NativeAgentContextRuntime, nativeChildArgument, nativeExecutionStateError, nativeChildNotNull, NativeAgentContextRegistrationRuntime, appendNativeContextFrame } from "./chunk-3DYTH6TW-part10.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, NativeAIToolExecutionPolicy, createNativeBuilderToolPlatform } from "./chunk-3DYTH6TW-part11.js";
import { NativeWorkflowFormDefinitionValidator } from "./chunk-3DYTH6TW-part16.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { NativeFormControlBuildSupport, NativeWorkflowCollectionSceneArtifactApplicator, NativeFormControlMutationSupport, validateCompleteNativeDashboardForm, NativeFormContextSupport } from "./chunk-3DYTH6TW-part20.js";
import { NativeWorkflowFormAgentState, NativeSampleJsonIdRegenerator, NativeWorkflowFormAgentContext, parseNativeWorkflowFormulaIntent } from "./chunk-3DYTH6TW-part18.js";
import { NativeListAgentState } from "./chunk-3DYTH6TW-part19.js";


// dist/runtime/native-designer-primitives.js
function nativeDesignerExceptionMatches(error2, family, primitives) {
  if (error2 instanceof NativeJsonParseError && family === "JsonException")
    return true;
  if (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) {
    const type3 = error2.exceptionType;
    if (type3 === family || family === "JsonException" && type3 === "JsonReaderException" || family === "ArgumentException" && (type3 === "ArgumentNullException" || type3 === "ArgumentOutOfRangeException") || family === "InvalidOperationException" && type3 === "ObjectDisposedException")
      return true;
  }
  return primitives.ExceptionIs(error2, family);
}

// dist/runtime/native-designer-chat-scope.js
var nativeDesignerDefaultMaxInputBytes = 512 * 1024;
var jsonError = (message2) => {
  throw new NativeJsonSerializerError("JsonException", message2, null, null, null);
};
var NativeDesignerChatScopeSupport = class {
  static RequireList(frames3, listId) {
    let count = 0;
    for (const frame2 of nativeListEnumerable(frames3))
      if (nativeListObject(frame2).Kind === "datalist")
        count++;
    if (count !== 1)
      nativeChildValidationError("INVALID_ARGUMENT: Form Designer requires exactly one datalist frame.");
    const list = getRequiredNativeListAgentFrame(appendNativeContextFrames(emptyNativeContextScope, frames3));
    if (list.ListInfo === null || list.ListInfo.ListId !== listId)
      nativeChildValidationError("IDENTITY_MISMATCH: The datalist frame must match Scope.listID.");
  }
  static Read(context, type3, primitives, maxInputBytes = nativeDesignerDefaultMaxInputBytes) {
    primitives.ThrowIfNegativeOrZero(maxInputBytes, "maxInputBytes");
    const source2 = nativeListObject(context).get("Scope");
    if (source2 === void 0 || source2.valueKind !== "Object")
      return nativeChildValidationError("INVALID_ARGUMENT: Designer Context.Scope is required.");
    let size = new TextEncoder().encode(source2.getRawText()).length;
    const selected2 = context.get("Selected");
    if (selected2 !== void 0) {
      if (selected2.valueKind !== "Array")
        nativeChildValidationError("INVALID_ARGUMENT: Designer Selected must be an array.");
      size += new TextEncoder().encode(selected2.getRawText()).length;
    }
    if (size > maxInputBytes)
      nativeChildValidationError("LIMIT_EXCEEDED: Designer Scope and Selected exceed the input limit.");
    try {
      const scope2 = type3.deserialize(source2.getRawText()) ?? jsonError("Designer Scope cannot be null.");
      if (scope2.Frames === null || scope2.Frames.some((frame2) => frame2 === null || frame2.Kind === null || isBuilderWhitespace(frame2.Kind)))
        jsonError("Designer Scope requires valid frames.");
      if (scope2.Frames.some((frame2) => frame2.Kind === "workflow"))
        jsonError("A non-Workflow Designer cannot supply a Workflow frame.");
      scope2.Validate();
      return scope2;
    } catch (exception) {
      if (!nativeDesignerExceptionMatches(exception, "JsonException", primitives) && !nativeDesignerExceptionMatches(exception, "AIExecutionStateException", primitives) && !nativeDesignerExceptionMatches(exception, "InvalidOperationException", primitives))
        throw exception;
      return nativeChildValidationError(`INVALID_ARGUMENT: Invalid Designer Scope: ${exception.message}`);
    }
  }
  static RequireIdentity(value, property) {
    if (value === null || isBuilderWhitespace(value) || value !== trimBuilderWhitespace(value))
      nativeChildValidationError(`INVALID_ARGUMENT: Scope.${property ?? ""} must be a nonempty identity without surrounding whitespace.`);
  }
};

// dist/runtime/native-designer-workflow-scope.js
var wireJson = resolveNativeJsonSerializerPolicy({ ...resolveNativeJsonSerializerPolicy("context"), propertyNamingPolicy: "camel-case", propertyNameCaseInsensitive: true });
var scopeType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.WorkflowDesignerScope", constructorParameters: true, members: [
  { name: "WorkflowID", jsonName: "workflowID", type: { kind: "string" } },
  { name: "Frames", jsonName: "frames", type: nativeContextFramesJsonType }
] };
var jsonError2 = (message2) => {
  throw new NativeJsonSerializerError("JsonException", message2, null, null, null);
};
function createNativeDesignerWorkflowFrame(catalog) {
  const requirements2 = readNativeWorkflowInitializationRequirements(catalog), workflow = requirements2.Workflow, pages = [];
  for (const source2 of catalog.getProperty("pages").enumerateArray()) {
    const page = nativeWorkflowFormDefinitionType.deserialize(source2.getRawText()) ?? jsonError2("Designer page metadata is invalid.");
    pages.push({ Id: page.Id, Type: page.Type, Name: page.Name, Title: page.Title, PageType: page.PageType });
  }
  const nodes = [];
  for (const shape of catalog.getProperty("nodes").enumerateArray()) {
    const node = nativeWorkflowNodeDefinitionType.deserialize(shape.getRawText()) ?? jsonError2("Designer node metadata is invalid.");
    const label3 = node.Properties.valueKind === "Object" ? node.Properties.tryGetProperty("name") : void 0;
    const name = label3?.valueKind === "String" ? label3.getString() : null;
    nodes.push(withNativeWorkflowConnectionEndpoints({ Id: node.Id, Type: nativeListObject(node.Stencil).Id, Name: name, SourceNodeId: null, TargetNodeId: null }, shape));
  }
  const value = nativeListObject(workflow);
  return {
    Key: value.Key,
    Name: value.Name,
    Description: value.Description,
    WorkflowType: value.WorkflowType,
    Variables: requirements2.Variables,
    Id: value.Id,
    Pages: pages,
    Nodes: nodes
  };
}
var NativeWorkflowDesignerScope = class _NativeWorkflowDesignerScope {
  WorkflowID;
  Frames;
  static MaxInputBytes = nativeDesignerDefaultMaxInputBytes;
  constructor(WorkflowID, Frames) {
    this.WorkflowID = WorkflowID;
    this.Frames = Frames;
  }
  ToJson() {
    const frames3 = [];
    for (const frame2 of nativeListEnumerable(this.Frames)) {
      if (nativeListObject(frame2).Kind !== "workflow") {
        frames3.push(frame2);
        continue;
      }
      const data3 = frame2.Data === null ? null : deserializeNativeJson(frame2.Data.getRawText(), nativeFormulaWorkflowFrameJsonType, wireJson);
      frames3.push({ ...frame2, Data: new NativeJsonElement(serializeNativeJson(data3, nativeFormulaWorkflowFrameJsonType, wireJson), { maxDepth: 224 }) });
    }
    return new NativeJsonElement(serializeNativeJson({ WorkflowID: this.WorkflowID, Frames: frames3 }, scopeType, wireJson), { maxDepth: 224 });
  }
  ToContextScope() {
    return appendNativeContextFrames(emptyNativeContextScope, this.Frames);
  }
  static FromContext(context, primitives, maxInputBytes = _NativeWorkflowDesignerScope.MaxInputBytes) {
    const scope2 = nativeListObject(context).get("Scope");
    if (scope2 === void 0)
      return nativeChildValidationError("INVALID_ARGUMENT: Designer Context.Scope is required.");
    const parsed = this.FromJson(scope2, primitives, maxInputBytes), selected2 = context.get("Selected");
    if (selected2 !== void 0 && new TextEncoder().encode(selected2.getRawText()).length + new TextEncoder().encode(scope2.getRawText()).length > maxInputBytes)
      nativeChildValidationError("LIMIT_EXCEEDED: Designer Selected and Scope exceed the input limit.");
    return parsed;
  }
  static FromJson(source2, primitives, maxInputBytes = _NativeWorkflowDesignerScope.MaxInputBytes) {
    primitives.ThrowIfNegativeOrZero(maxInputBytes, "maxInputBytes");
    if (new TextEncoder().encode(source2.getRawText()).length > maxInputBytes)
      nativeChildValidationError("LIMIT_EXCEEDED: Designer Scope exceeds the input limit.");
    try {
      if (source2.valueKind !== "Object")
        jsonError2("Scope must be an object.");
      const id3 = source2.getProperty("workflowID");
      let workflowID = null;
      if (id3.valueKind === "String")
        workflowID = id3.getString();
      else if (id3.valueKind === "Number") {
        const number = primitives.TryGetInt64(id3);
        if (number.Success && number.Value > 0n)
          workflowID = number.Value.toString();
      }
      if (workflowID === null || isBuilderWhitespace(workflowID))
        return jsonError2("Scope.workflowID must be a nonempty string or positive integer.");
      const frames3 = deserializeNativeJson(source2.getProperty("frames").getRawText(), nativeContextFramesJsonType, wireJson);
      if (frames3 === null)
        return jsonError2("Scope.frames must be an array.");
      if (frames3.some((frame2) => frame2 === null || frame2.Kind === null || isBuilderWhitespace(frame2.Kind)))
        jsonError2("Every Scope frame must have a kind.");
      const workflowFrames = frames3.filter((frame2) => frame2.Kind === "workflow");
      if (workflowFrames.length !== 1)
        jsonError2("Scope.frames must contain exactly one workflow frame.");
      const owner = workflowFrames[0];
      const workflow = owner.Data === null ? null : deserializeNativeJson(owner.Data.getRawText(), nativeFormulaWorkflowFrameJsonType, wireJson);
      if (workflow === null)
        return jsonError2("The workflow frame requires typed data.");
      if (workflow.Key === null || isBuilderWhitespace(workflow.Key) || workflow.Name === null || workflow.Variables === null || workflow.Pages === null || workflow.Nodes === null || workflow.Pages.some((page) => page === null) || workflow.Nodes.some((node) => node === null))
        jsonError2("The workflow frame requires key, variables, pages and nodes.");
      if (owner.ObjectKey !== null && owner.ObjectKey !== workflow.Key)
        jsonError2("The workflow frame objectKey must match its data.key.");
      if (workflow.Id !== null && workflow.Id !== workflowID)
        jsonError2("The workflow frame data.id must match Scope.workflowID.");
      const normalized = createNativeDesignerWorkflowFrame(createNativeDesignerWorkflowCatalog({ ...workflow, Id: workflowID }, primitives));
      return new _NativeWorkflowDesignerScope(workflowID, frames3.map((frame2) => frame2 === owner ? createNativeContextFrame("workflow", normalized.Key, nativeFormulaWorkflowFrameValue(normalized)) : frame2));
    } catch (exception) {
      if (!["JsonException", "InvalidOperationException", "KeyNotFoundException", "ArgumentException"].some((family) => nativeDesignerExceptionMatches(exception, family, primitives)))
        throw exception;
      return nativeChildValidationError(`INVALID_ARGUMENT: Invalid Designer Scope: ${exception.message}`);
    }
  }
};

// dist/runtime/native-designer-chat-context.js
var NativeDesignerChatRequirements = class {
  Scope;
  Context;
  ChatContext;
  ContextScope;
  constructor(Scope, Context = new NativeJsonDictionary({ kind: "json-element" }), ChatContext = new NativeJsonDictionary({ kind: "json-element" }), ContextScope = emptyNativeContextScope) {
    this.Scope = Scope;
    this.Context = Context;
    this.ChatContext = ChatContext;
    this.ContextScope = ContextScope;
  }
};
var NativeDesignerChatState = class {
  CommittedSummary;
  constructor(CommittedSummary = null) {
    this.CommittedSummary = CommittedSummary;
  }
  get Definition() {
    return null;
  }
  WithDefinition(_definition) {
    throw new NativeChildRuntimeError("InvalidOperationException", "A Designer root cannot accept a business definition as a committed draft.");
  }
};
var NativeWorkflowDesignerChatRequirements = class {
  Context;
  ChatContext;
  ContextScope;
  constructor(Context = new NativeJsonDictionary({ kind: "json-element" }), ChatContext = new NativeJsonDictionary({ kind: "json-element" }), ContextScope = emptyNativeContextScope) {
    this.Context = Context;
    this.ChatContext = ChatContext;
    this.ContextScope = ContextScope;
  }
};
var NativeDomainDesignerChatContext = class extends NativeAgentContextRuntime {
  constructor(execution, requirements2, state2, bindings) {
    super(execution, requirements2, state2, bindings.RequirementsType, bindings.StateType, bindings.JsonDomHashContext, bindings.InstructionSerializer);
  }
  get RunContext() {
    return this.Requirements.Context;
  }
  get ChatContext() {
    return this.Requirements.ChatContext;
  }
};
function createNativeDesignerChatRequirements(context, chatContext, scopeType2, primitives, maxInputBytes = nativeDesignerDefaultMaxInputBytes) {
  const scope2 = NativeDesignerChatScopeSupport.Read(context, scopeType2, primitives, maxInputBytes);
  return new NativeDesignerChatRequirements(scope2, context, chatContext, appendNativeContextFrames(emptyNativeContextScope, scope2.Frames));
}
function createNativeDesignerChatRequirementsForAgent(agentType, context, chatContext, types2, primitives, maxInputBytes = nativeDesignerDefaultMaxInputBytes) {
  switch (agentType) {
    case "WorkflowDesignerChatAgent":
      return new NativeWorkflowDesignerChatRequirements(context, chatContext, NativeWorkflowDesignerScope.FromContext(context, primitives, maxInputBytes).ToContextScope());
    case "ListFormDesignerChatAgent":
      return createNativeDesignerChatRequirements(context, chatContext, types2.ListForm, primitives, maxInputBytes);
    case "PublicFormDesignerChatAgent":
      return createNativeDesignerChatRequirements(context, chatContext, types2.PublicForm, primitives, maxInputBytes);
    case "DashboardDesignerChatAgent":
      return createNativeDesignerChatRequirements(context, chatContext, types2.Dashboard, primitives, maxInputBytes);
    case "DataReportDesignerChatAgent":
      return createNativeDesignerChatRequirements(context, chatContext, types2.DataReport, primitives, maxInputBytes);
    default:
      return nativeChildArgument("Unsupported Designer Agent.", "agentType");
  }
}

// dist/runtime/native-designer-draft-domain.js
var inputType2 = { kind: "object", name: "System.Object", members: [
  { name: "operation", type: { kind: "string" } },
  { name: "isNew", type: { kind: "boolean" } },
  { name: "requirement", type: { kind: "string" } },
  { name: "designerDraft", type: { kind: "boolean" } },
  { name: "target", type: nativeDomainDesignerAddressJsonType }
] };
var validationType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowFormValidationResult", members: [
  { name: "Issues", type: { kind: "array", element: nativeWorkflowFormValidationIssueJsonType } },
  { name: "IsValid", type: { kind: "boolean" } }
] };
var emptyAffectedNodes = Object.freeze([]);
var completedTask = Promise.resolve();
var NativeDesignerDraftDomain = class {
  ForNode(nodeId) {
    return nodeId === null ? this : nativeChildArgument("This editor does not support a node target.");
  }
  PrepareChildInputAsync(context, definition, requirement, _impact, _ct) {
    return Promise.resolve(this.ChildInput(context, definition, requirement));
  }
  AssessNodeEditAsync(_context, _baseline, candidate3, _ct) {
    return Promise.resolve({ Candidate: candidate3, AffectedNodes: emptyAffectedNodes });
  }
  ValidateChildChangesAsync(_context, _child, _baseline, _candidate, _ct) {
    return completedTask;
  }
  MaterializeCandidate(_baseline, artifact) {
    return artifact;
  }
  ChildResources(_context) {
    return null;
  }
  ChildInitialDefinition(definition) {
    return definition;
  }
  ChildInput(context, _definition, requirement) {
    return serializeNativeJson({ operation: "update", isNew: false, requirement, designerDraft: true, target: this.Target(context) }, inputType2, "default");
  }
  CheckBaseline(_context, definition) {
    if (definition.valueKind !== "Object" || definition.tryGetProperty("children")?.valueKind !== "Array")
      nativeChildValidationError("INVALID_STRUCTURE: The native Form definition requires children.");
  }
  static async ValidateControlsAsync(context, baseline, candidate3, bindings, ct) {
    const id3 = baseline.tryGetProperty("id");
    if (id3 !== void 0) {
      const actual = candidate3.tryGetProperty("id");
      if (actual === void 0 || !elementEquals(id3, actual))
        return NativeToolExecutionResult.Reject("IDENTITY_MISMATCH", "The Form identity cannot change.");
    }
    const snapshot = createNativeDesignerControlValidationSnapshot(baseline, candidate3, bindings);
    for (const control of snapshot.getProperty("children").enumerateArray()) {
      const validation2 = await new NativeWorkflowFormDefinitionValidator(context.ResourceCatalog, bindings).ValidateControlSubtreeAsync(control, ct);
      if (!validation2.IsValid)
        return NativeToolExecutionResult.Reject("INVALID_STRUCTURE", serializeNativeJson(validation2, validationType, "default"));
    }
    return NativeToolExecutionResult.Ok();
  }
};
var NativeScopedDesignerDraftDomain = class extends NativeDesignerDraftDomain {
  contextType;
  constructor(contextType) {
    super();
    this.contextType = contextType;
  }
  get ContextType() {
    return this.contextType;
  }
  Scope(context) {
    return context.AgentContext.GetRequired(this.ContextType).Requirements.Scope;
  }
};

// dist/runtime/native-designer-edit-tool.js
var readType = { kind: "object", name: "System.Object", members: [
  { name: "targets", type: { kind: "array", element: nativeDomainDesignerAddressJsonType, clrArray: true } },
  { name: "detail", type: { kind: "string" } }
] };
var applyType = { kind: "object", name: "System.Object", members: [
  { name: "expectedRevision", type: { kind: "string", nullable: true } },
  { name: "changes", type: { kind: "array", clrArray: true, element: { kind: "object", name: "System.Object", members: [
    { name: "op", type: { kind: "string" } },
    { name: "target", type: nativeDomainDesignerAddressJsonType },
    { name: "value", type: { kind: "json-element" } }
  ] } } }
] };
var stateSerializer = { SerializeStorageToElement(value) {
  if (!(value instanceof NativeDomainDesignerOperationState))
    throw new NativeChildRuntimeError("AIBuilderConfigurationException", "The Designer continuation requires its declared DomainDesignerOperationState CLR metadata.", "AI_CONFIGURATION_INVALID");
  return new NativeJsonElement(serializeNativeJson(value, nativeDomainDesignerOperationStateJsonType, nativeAIJsonStorageOptions), { maxDepth: 224 });
} };
function stateBaseline(state2) {
  if (state2.Baseline === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Nullable object must have a value.");
  return state2.Baseline;
}
var NativeDomainDesignerOperation = class _NativeDomainDesignerOperation {
  context;
  domain;
  primitives;
  constructor(context, domain, primitives) {
    this.context = context;
    this.domain = domain;
    this.primitives = primitives;
  }
  static Read(state2) {
    const args = new NativeJsonElement(serializeNativeJson({ targets: [state2.Target], detail: "subtree" }, readType, nativeAIJsonStorageOptions), { maxDepth: 224 });
    return NativeToolExecutionResult.WaitForDesignerClient("readDesignerObjects", args, state2, state2.Phase, 0, stateSerializer);
  }
  async ResumeAsync(resume, cancellationToken) {
    const data3 = deserializeNativeJson(resume.ContinuationState.getRawText(), nativeDomainDesignerOperationStateJsonType, nativeAIJsonStorageOptions);
    if (data3 === null)
      return nativeExecutionStateError("Domain Designer continuation is missing.");
    const state2 = new NativeDomainDesignerOperationState(data3.Target, data3.Requirement, data3);
    if (state2.Version !== 1)
      nativeExecutionStateError("Domain Designer continuation identity/version changed.");
    const target2 = this.domain.Target(this.context);
    if (state2.Target === null || target2 === null ? state2.Target !== target2 : state2.Target.Kind !== target2.Kind || state2.Target.Id !== target2.Id)
      nativeExecutionStateError("Domain Designer continuation identity/version changed.");
    try {
      if (state2.Receipt !== null && (state2.Phase === "Refreshing" || state2.Phase === "Recovering"))
        return _NativeDomainDesignerOperation.AppliedResult(state2, state2.Receipt);
      if (state2.Phase === "Refreshing" || state2.Phase === "Recovering")
        nativeExecutionStateError("Applied Designer continuation is missing its receipt.");
      if (state2.Phase === "Generating")
        return await this.CompleteChildAsync(state2, resume, cancellationToken);
      const result = resume.ExternalResult ?? nativeExecutionStateError("Client receipt is missing.");
      let failure = !result.getProperty("ok").getBoolean() ? result : null;
      if (failure === null && state2.Phase !== "Applying") {
        const item = this.primitives.ElementAt(result.getProperty("data").getProperty("items"), 0);
        if (!item.getProperty("ok").getBoolean())
          failure = item.getProperty("error");
      }
      if (failure !== null) {
        const code = failure.getProperty("code").getString();
        if (code === "DRAFT_CHANGED" || code === "EXECUTION_BLOCKED")
          return NativeToolExecutionResult.FailAgent(code, "Draft baseline changed. Start a new message with the current draft.", { Receipt: state2.Receipt });
        return NativeToolExecutionResult.Reject(code, "The client rejected the draft operation.");
      }
      if (state2.Phase === "Applying")
        return _NativeDomainDesignerOperation.AppliedResult(state2, result);
      const itemResult = this.primitives.ElementAt(result.getProperty("data").getProperty("items"), 0), definition = itemResult.getProperty("subtree").clone();
      if (state2.Phase !== "Reading")
        nativeExecutionStateError("Invalid domain Designer phase.");
      this.domain.CheckBaseline(this.context, definition);
      return await this.StartChildAsync(state2.With({ Phase: "Generating", Baseline: definition, Revision: itemResult.getProperty("revision").getString() }), null, cancellationToken);
    } catch (error2) {
      const cancelled = nativeDesignerExceptionMatches(error2, "OperationCanceledException", this.primitives);
      if (cancelled && cancellationToken?.aborted)
        throw error2;
      if (!cancelled && this.ShouldRecover(state2, resume))
        return NativeToolExecutionResult.WaitForRecovery(state2.With({ Phase: "Recovering", Receipt: state2.Receipt ?? resume.ExternalResult }), stateSerializer);
      if (["JsonException", "InvalidDataException", "ArgumentException", "InvalidOperationException", "KeyNotFoundException", "AIBuilderValidationException"].some((family) => nativeDesignerExceptionMatches(error2, family, this.primitives)))
        return NativeToolExecutionResult.Reject("INVALID_STRUCTURE", error2.message);
      throw error2;
    }
  }
  /** CLR exception-filter failures are ignored before evaluating later catches. */
  ShouldRecover(state2, resume) {
    try {
      return state2.Receipt !== null || state2.Phase === "Applying" && resume.ExternalResult !== null && resume.ExternalResult.tryGetProperty("ok")?.valueKind === "True";
    } catch {
      return false;
    }
  }
  async StartChildAsync(state2, impact, ct) {
    const definition = stateBaseline(state2), childDomain = this.domain.ForNode(state2.NodeId), child3 = this.context.AgentRegistry.GetRequired(childDomain.ChildAgentType);
    if (!nativeListObject(this.context.AgentDefinition.ChildAgents).some((binding2) => nativeListObject(binding2).Enabled && binding2.AgentType === child3.AgentType && binding2.ResultMode === NativeAgentChildResultMode.ReturnToParent))
      nativeExecutionStateError("The domain child Agent is not authorized.");
    const agentType = child3.AgentType, targetObjectKey = state2.NodeId ?? nativeListObject(state2.Target).Id, displayTitle = "Edit " + this.domain.Kind;
    const initial = childDomain.ChildInitialDefinition(definition);
    const input2 = await childDomain.PrepareChildInputAsync(this.context, definition, state2.Requirement, impact, ct);
    const request = nativeChildAgentRequest({
      AgentType: agentType,
      TargetObjectKey: targetObjectKey,
      DisplayTitle: displayTitle,
      InitialDefinition: initial,
      UserMessage: input2,
      Resources: childDomain.ChildResources(this.context),
      StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan
    });
    const sequence2 = await createNativeChildAgentSequence(this.context, [request], ct);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, state2, stateSerializer);
  }
  static AppliedResult(state2, receipt) {
    return NativeToolExecutionResult.Ok({ status: receipt.getProperty("isDirty").getBoolean() ? "applied" : "no_change", completionSummary: state2.Summary });
  }
  async CompleteChildAsync(state2, resume, ct) {
    if (nativeListObject(resume.ChildResults).length !== 1)
      nativeExecutionStateError("Expected one domain child result.");
    const child3 = nativeListObject(resume.ChildResults[0]);
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("delegated_agent_failed", child3.ErrorMessage ?? "The domain Agent did not return an artifact.");
    const childDomain = this.domain.ForNode(state2.NodeId);
    if (nativeListObject(child3.Task).AgentType !== childDomain.ChildAgentType || child3.Artifact.ArtifactType !== this.context.AgentRegistry.GetRequired(childDomain.ChildAgentType).OutputArtifactType)
      throw new NativeChildRuntimeError("InvalidDataException", "Unexpected domain child artifact.");
    const artifact = deserializeNativeJson(child3.Artifact.Content, { kind: "json-element" }, nativeAIJsonStorageOptions);
    let candidate3 = childDomain.MaterializeCandidate(stateBaseline(state2), artifact);
    if (state2.NodeId !== null && elementEquals(stateBaseline(state2), candidate3))
      return NativeToolExecutionResult.Ok({ status: "no_change" });
    this.domain.CheckBaseline(this.context, candidate3);
    if (state2.NodeId !== null) {
      await childDomain.ValidateChildChangesAsync(this.context, child3, stateBaseline(state2), candidate3, ct);
      const assessment = await childDomain.AssessNodeEditAsync(this.context, stateBaseline(state2), candidate3, ct);
      if (nativeListObject(assessment.AffectedNodes).length !== 0)
        return await this.StartChildAsync(state2.With({ NodeId: null }), new NativeDomainDesignerGraphImpact(state2.NodeId, assessment.AffectedNodes), ct);
      candidate3 = assessment.Candidate;
      if (elementEquals(stateBaseline(state2), candidate3))
        return NativeToolExecutionResult.Ok({ status: "no_change" });
    }
    const validation2 = await this.domain.ValidateAsync(this.context, stateBaseline(state2), candidate3, ct);
    if (validation2.Status !== NativeToolExecutionStatus.Completed)
      return validation2;
    const args = new NativeJsonElement(serializeNativeJson({ expectedRevision: state2.Revision, changes: [{ op: "replace", target: state2.Target, value: candidate3 }] }, applyType, nativeAIJsonStorageOptions), { maxDepth: 224 });
    return NativeToolExecutionResult.WaitForDesignerClient("applyDesignerChanges", args, state2.With({ Phase: "Applying", Candidate: candidate3, Summary: child3.CompletionSummary }), "apply", 0, stateSerializer);
  }
};
var NativeDomainDesignerEditTool = class extends NativeAIBuilderTool {
  domain;
  bindings;
  editPolicy;
  constructor(platform, domain, bindings) {
    super(platform);
    this.domain = domain;
    this.bindings = bindings;
    this.editPolicy = platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false));
  }
  get Name() {
    return this.domain.EditToolName;
  }
  get Description() {
    return "Edit the currently open unsaved draft from the user's exact requirement. Engine reads the draft, delegates to the domain Agent, validates and waits for client application. Save/publish are not performed.";
  }
  get AgentContextType() {
    return this.bindings.MaterializeContextType(this.domain.ContextType);
  }
  get Policy() {
    return this.editPolicy;
  }
  CreateHandler(factory) {
    const context = this.bindings.GetFactoryContext(factory);
    return this.bindings.MaterializeRequirementHandler((requirement) => requirement === null || isBuilderWhitespace(requirement) ? NativeToolExecutionResult.Reject("INVALID_ARGUMENT", "A nonempty requirement is required.") : NativeDomainDesignerOperation.Read(new NativeDomainDesignerOperationState(this.domain.Target(context), requirement)));
  }
  CreateContinuationHandler(factory) {
    return this.bindings.MaterializeContinuation(new NativeDomainDesignerOperation(this.bindings.GetFactoryContext(factory), this.domain, this.bindings));
  }
};

// dist/runtime/native-form-add-section.js
function invalidData9(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation9(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function nullReference10() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function parseObject3(content, description2, bindings) {
  return NativeJsonDomNode.parse(content, void 0, {}, bindings.JsonDomHashContext)?.asObject() ?? invalidData9(description2);
}
var NativeFormAddSectionHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async AddSectionAsync(id3, contents, sectionKey = null, cancellationToken) {
    const requestedContents = NativeFormSectionSupport.ParseContents(contents);
    NativeFormSectionSupport.ValidateSectionKey(sectionKey);
    const bindings = this.Bindings, formContext = bindings.AgentContext.GetRequired(bindings.ContextType);
    const existingDefinition = formContext.State.Definition ?? invalidOperation9("Workflow form definition must be initialized before adding a section.");
    const definition = parseObject3(existingDefinition.getRawText(), "Workflow form definition must contain a JSON object.", bindings);
    const content = NativeFormSectionSupport.FindContent(definition);
    const parent = content ?? definition.get("formdef")?.asObject();
    const sectionChildren = parent?.get("children")?.asArray() ?? invalidData9("Workflow form content container must contain a children array.");
    const index = content ? sectionChildren.count - 1 : legacySectionIndex(Array.from(sectionChildren, (child3) => child3 instanceof NativeJsonDomObject && child3.get("type")?.toString()));
    if (!content && index < 0)
      invalidOperation9("Workflow form definition does not contain a content container or a recognized approval footer. Use form_upsert_control with an explicit parentControlId, beforeControlId, or afterControlId.");
    const existingSection = sectionKey === null ? null : NativeFormSectionSupport.FindSectionByKey(sectionChildren, sectionKey), reused = existingSection !== null;
    const section = existingSection ?? await this.LoadSectionAsync(id3, cancellationToken);
    if (!reused && sectionKey !== null)
      section.set("nv_label", NativeJsonDomValue.create(sectionKey, nativeJsonDomTypes.string));
    const columns = NativeFormSectionSupport.FindContentCardColumns(section);
    if (requestedContents.length !== columns.length)
      nativeChildArgument(`contents must contain exactly ${columns.length} item(s) for the selected section template.`, "contents");
    const builder = new NativeFormControlBuildSupport(bindings), listFrame = NativeFormSectionSupport.TryGetListFrame(formContext.Requirements.ContextScope);
    const hasControls = requestedContents.some((item) => item !== null && item.Controls.length > 0), keyTypes = hasControls ? await builder.LoadKeyControlTypesAsync(cancellationToken) : /* @__PURE__ */ new Set();
    const contentAreaIds = [], directPlacements = [], controlIds = [], childRequests = [];
    for (let columnIndex = 0; columnIndex < columns.length; columnIndex++) {
      const columnContent = requestedContents[columnIndex], column = columns[columnIndex];
      NativeFormSectionSupport.ConfigureHeader(column, columnContent);
      const contentArea = NativeFormSectionSupport.FindRequiredControl(column, NativeFormSectionSupport.SectionContentAreaLabel, "section content area"), contentAreaId = NativeFormSectionSupport.ReadRequiredId(contentArea, "Workflow form section content area");
      contentAreaIds.push(contentAreaId);
      let controlParent = contentArea, targetParentId = contentAreaId, gridColumns = null;
      const singleType = columnContent !== null && columnContent.Controls.length === 1 ? columnContent.Controls[0].tryGetProperty("type") : void 0;
      const hasOwnGrid = columnContent !== null && columnContent.Controls.length === 1 && singleType !== void 0 && singleType.getString() === "flex_grid";
      if (id3 === "1-column" && columnContent !== null && columnContent.Controls.length > 0 && !hasOwnGrid) {
        gridColumns = columnContent.Controls.length > 8 ? 3 : 2;
        let grid2 = reused ? NativeFormSectionSupport.FindDirectChildByType(contentArea, "flex_grid") : null;
        if (grid2 === null) {
          grid2 = await this.LoadGridAsync(gridColumns === 3 ? "3-columns" : "2-columns", cancellationToken);
          grid2.get("children")?.asArray() ?? invalidData9("Grid template must contain a children array.");
          (contentArea.get("children") ?? nullReference10()).asArray().add(grid2);
        }
        controlParent = grid2;
        targetParentId = NativeFormSectionSupport.ReadRequiredId(grid2, "Workflow form grid");
      }
      const targetChildren = controlParent.get("children")?.asArray() ?? invalidData9("Section control parent must contain a children array.");
      for (let controlIndex = 0; controlIndex < (columnContent?.Controls.length ?? 0); controlIndex++) {
        const controlDefinition = columnContent.Controls[controlIndex];
        const navigationLabel = NativeFormSectionSupport.HasFieldReference(controlDefinition) ? "field_" + (NativeFormSectionSupport.ResolveListField(controlDefinition, listFrame).FieldName ?? "") : NativeFormSectionSupport.ReadControlNavigationLabel(controlDefinition);
        if (reused && navigationLabel !== null) {
          const existingControl = NativeFormSectionSupport.FindControlByLabel(section, navigationLabel);
          if (existingControl !== null) {
            controlIds.push(NativeFormSectionSupport.ReadRequiredId(existingControl, "Existing workflow form control"));
            continue;
          }
        }
        if (reused && navigationLabel === null)
          nativeChildArgument("A resumable section requires every retried control to specify nv_label.", "contents");
        const oneRow = gridColumns !== null && (NativeFormSectionSupport.HasFieldReference(controlDefinition) || NativeFormSectionSupport.IsFullRowControlType(NativeFormSectionSupport.ReadControlType(controlDefinition)));
        const listFieldControl = this.TryBuildListFieldControl(controlDefinition, listFrame, oneRow);
        if (listFieldControl !== null) {
          targetChildren.add(listFieldControl);
          const fieldId = NativeFormSectionSupport.ReadRequiredId(listFieldControl, "Workflow form list field control");
          directPlacements.push({ ParentControlId: targetParentId, DisplayIndex: controlIndex, Id: fieldId });
          controlIds.push(fieldId);
          continue;
        }
        const parentType = controlParent.get("type")?.getValue(nativeJsonDomTypes.string);
        const build = await builder.BuildAsync(controlDefinition, keyTypes, controlIndex, { Kind: "parent", Id: targetParentId }, targetParentId, oneRow, cancellationToken, typeof parentType === "string" ? parentType : null);
        if (build.DirectControl !== null) {
          targetChildren.add(build.DirectControl);
          const directId = build.DirectControlId ?? invalidData9("Direct control build did not return an ID.");
          directPlacements.push({ ParentControlId: targetParentId, DisplayIndex: controlIndex, Id: directId });
          controlIds.push(directId);
        }
        if (build.ChildRequests === null)
          throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'collection')", null, "collection");
        childRequests.push(...build.ChildRequests);
      }
    }
    if (!reused && sectionChildren.count === 0)
      invalidData9("Workflow form content container must contain a trailing standard item.");
    if (!reused)
      sectionChildren.insert(index, section);
    const updatedDefinition = publishNativeFormControlNode(definition);
    await bindings.AgentContext.UpdateStateAsync(bindings.ContextType, (current) => new NativeWorkflowFormAgentState({ ...current.State, Definition: updatedDefinition }), cancellationToken);
    if (childRequests.length === 0)
      return new NativeToolExecutionResult({ sectionId: NativeFormSectionSupport.ReadRequiredId(section, "Workflow form section"), reused, ids: contentAreaIds, controlIds });
    const sequence2 = await createNativeChildAgentSequence(bindings.ChildFactory, childRequests, cancellationToken);
    const state2 = { SectionId: NativeFormSectionSupport.ReadRequiredId(section, "Workflow form section"), Reused: reused, ContentAreaIds: contentAreaIds, Direct: directPlacements, ExistingControlIds: controlIds, DelegatedControlCount: childRequests.length };
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, state2, bindings.ToolResultSerializer);
  }
  async LoadSectionAsync(id3, cancellationToken) {
    const bindings = this.Bindings, document = await bindings.ResourceCatalog.GetAsync(NativeFormSectionSupport.SectionTemplatePath, ["workflow/form"], cancellationToken) ?? invalidOperation9("Workflow form section template was not found.");
    const templates = NativeJsonDomNode.parse(document.Content, void 0, {}, bindings.JsonDomHashContext)?.asArray() ?? invalidData9("Workflow form section template must contain a JSON array.");
    let section = NativeFormSectionSupport.SingleOrDefault(templates, (template) => NativeFormSectionSupport.HasStringValue(template, "id", id3))?.get("content")?.asObject();
    if (section === void 0)
      nativeChildArgument(`Workflow form section template '${id3 ?? ""}' was not found.`, "id");
    section = section.deepClone().asObject();
    NativeSampleJsonIdRegenerator.RegenerateIds(section);
    return section;
  }
  async LoadGridAsync(id3, cancellationToken) {
    const fileName = id3 === "2-columns" ? "2-column.json" : id3 === "3-columns" ? "3-column.json" : nativeChildArgument(`Workflow form grid template '${id3 ?? ""}' was not found.`, "id");
    const bindings = this.Bindings, document = await bindings.ResourceCatalog.GetAsync(`${NativeFormSectionSupport.GridTemplatePath}/${fileName}`, ["control"], cancellationToken) ?? invalidOperation9("Workflow form grid template was not found.");
    let grid2 = NativeJsonDomNode.parse(document.Content, void 0, {}, bindings.JsonDomHashContext)?.asObject().get("content")?.asObject();
    if (grid2 === void 0)
      nativeChildArgument(`Workflow form grid template '${id3 ?? ""}' was not found.`, "id");
    grid2 = grid2.deepClone().asObject();
    NativeSampleJsonIdRegenerator.RegenerateIds(grid2);
    return grid2;
  }
  TryBuildListFieldControl(definition, listFrame, oneRow) {
    const fieldReference = definition.tryGetProperty("field");
    if (fieldReference?.valueKind !== "String")
      return null;
    const field = NativeFormSectionSupport.ResolveListField(definition, listFrame), control = convertNativeDataListFieldToWorkflowFormControl(field, () => NativeSampleJsonIdRegenerator.CreateId(), this.Bindings.JsonDomHashContext);
    if (oneRow)
      setNativeFormControlOneRow(control);
    NativeFormSectionSupport.ApplyListFieldOverrides(control, definition, this.Bindings.JsonDomHashContext);
    control.set("nv_label", NativeJsonDomValue.create("field_" + (field.FieldName ?? ""), nativeJsonDomTypes.string));
    return control;
  }
};
var NativeFormAddSectionContinuation = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ResumeAsync(context, cancellationToken) {
    const bindings = this.Bindings, state2 = NativeFormSectionSupport.ReadContinuationState(context.ContinuationState);
    if (context.ChildResults === null)
      nullReference10();
    if (context.ChildResults.length !== state2.DelegatedControlCount)
      invalidData9("Section continuation did not receive every delegated control result.");
    const completedControls = [], completedProperties = [];
    for (const child3 of context.ChildResults) {
      if (child3 === null)
        nullReference10();
      if (!child3.IsSuccessful || child3.Artifact === null) {
        if (child3.StructuredOutcome !== null)
          return new NativeToolExecutionResult(child3.StructuredOutcome.clone());
        return NativeToolExecutionResult.Reject("control_agent_failed", child3.ErrorMessage ?? "A delegated control Agent did not produce a result.", { childRunId: (child3.Task ?? nullReference10()).RunId, ErrorCode: child3.ErrorCode, StructuredOutcome: child3.StructuredOutcome });
      }
      if (child3.ResumeData === null)
        invalidData9("Delegated control result is missing placement data.");
      const placement = NativeFormSectionSupport.ReadPlacement(child3.ResumeData);
      if (placement.Kind === "property") {
        const value = parseNativeFormSpecialPropertyArtifact(child3.Artifact, placement, (child3.Task ?? nullReference10()).RunId, bindings.JsonDomHashContext);
        completedProperties.push({ ControlId: placement.ControlId, PropertyPath: placement.PropertyPath ?? invalidData9("Delegated property path is missing."), Value: value });
        continue;
      }
      if (placement.Kind !== "control")
        invalidData9(`Unsupported delegated control result kind '${placement.Kind ?? ""}'.`);
      const control = parseObject3(child3.Artifact.Content, "Delegated control artifact must be an object.", bindings), id3 = NativeFormSectionSupport.ReadRequiredId(control, "Delegated control artifact"), type3 = readNativeFormRequiredString(control, "type", "Delegated control artifact");
      if (type3 !== placement.Type && !(placement.Type === "collection" && NativeWorkflowCollectionSceneArtifactApplicator.IsCompatibleRoot(control)))
        return NativeToolExecutionResult.Reject("control_type_changed", "Delegated control Agent returned a control with a different type.", { expectedType: placement.Type, actualType: type3, childRunId: (child3.Task ?? nullReference10()).RunId });
      if (!(control.get("attrs") instanceof NativeJsonDomObject))
        invalidData9("Delegated control artifact must contain an attrs object.");
      applyNativeFormControlPresentationDefaults(control, placement.Placeholder, placement.NvLabel);
      if (placement.OneRow)
        setNativeFormControlOneRow(control, true);
      completedControls.push({ Placement: placement, Id: id3, Control: control, Summary: child3.CompletionSummary });
    }
    const formContext = bindings.AgentContext.GetRequired(bindings.ContextType), currentDefinition = formContext.State.Definition ?? invalidOperation9("Workflow form definition is unavailable during continuation.");
    const definition = parseObject3(currentDefinition.getRawText(), "Workflow form definition must contain a JSON object.", bindings);
    nativeChildNotNull(state2.Direct, "source");
    const placed = [...state2.Direct];
    for (const completed of [...completedControls].sort((a, b) => a.Placement.DisplayIndex - b.Placement.DisplayIndex)) {
      const target2 = completed.Placement.Target ?? nullReference10();
      if (target2.Kind !== "parent")
        invalidData9("Delegated control placement target must be a parent control.");
      const parentControlId = target2.Id, parent = nativeFormDomNode(NativeFormControlMutationSupport.Find(definition, parentControlId)?.control ?? null)?.asObject() ?? invalidData9(`Control parent '${parentControlId ?? ""}' was not found.`);
      const children = parent.get("children")?.asArray() ?? invalidData9("Delegated control parent must contain a children array.");
      if (NativeFormControlMutationSupport.Find(definition, completed.Id) !== void 0)
        return NativeToolExecutionResult.Reject("control_id_conflict", "Delegated control Agent returned an ID that already exists in the form.", { id: completed.Id });
      const placement = { ...completed.Placement, ParentControlId: parentControlId }, index = NativeFormSectionSupport.ResolveInsertionIndex(children, placed, placement);
      children.insert(index, completed.Control);
      placed.push({ ParentControlId: parentControlId, DisplayIndex: completed.Placement.DisplayIndex, Id: completed.Id });
    }
    for (const property of completedProperties) {
      const control = nativeFormDomNode(NativeFormControlMutationSupport.Find(definition, property.ControlId)?.control ?? null)?.asObject() ?? invalidData9(`Control '${property.ControlId ?? ""}' was not found.`);
      NativeFormJsonPointer.Set(control, property.PropertyPath, property.Value);
    }
    const updated = publishNativeFormControlNode(definition);
    await bindings.AgentContext.UpdateStateAsync(bindings.ContextType, (current) => new NativeWorkflowFormAgentState({ ...current.State, Definition: updated }), cancellationToken);
    nativeChildNotNull(state2.Direct, "source");
    nativeChildNotNull(state2.ExistingControlIds, "first");
    const controlIds = [...state2.ExistingControlIds, ...state2.Direct.map((item) => (item ?? nullReference10()).Id), ...completedControls.map((item) => item.Id)];
    return new NativeToolExecutionResult({
      SectionId: state2.SectionId,
      Reused: state2.Reused,
      ids: state2.ContentAreaIds,
      controlIds,
      completionSummaries: [...completedControls].sort((a, b) => a.Placement.DisplayIndex - b.Placement.DisplayIndex).map((item) => ({ controlId: item.Id, summary: item.Summary }))
    });
  }
};
var nativeFormAddSectionParameters = [
  { Name: "id", ClrType: "System.String", Description: "Section template ID: 1-column, 2-columns, 3-columns, or 6/4-columns.", Optional: false },
  { Name: "contents", ClrType: "System.Text.Json.JsonElement", Description: "Column contents in template order. Each item contains title, description, and controls; use null for an empty column without a header area.", Optional: false },
  { Name: "sectionKey", ClrType: "System.String", Description: "Optional stable key for a business section that may need to resume after delegated controls are incomplete. Reuse the same key on retry.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeFormAddSectionTool = class _NativeFormAddSectionTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_add_section";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormAddSectionTool.ToolName;
  }
  get EventDisplayName() {
    return "Add Form Section";
  }
  get Description() {
    return nativeFormAddSectionDescription;
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeFormAddSectionInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["id"]);
  }
  CreateHandler(context) {
    const handler = new NativeFormAddSectionHandler(this.bindings.GetExecutionBindings(context));
    return this.bindings.BindHandler((...args) => handler.AddSectionAsync(...args), nativeFormAddSectionParameters);
  }
  CreateContinuationHandler(context) {
    return this.bindings.MaterializeContinuation(new NativeFormAddSectionContinuation(this.bindings.GetExecutionBindings(context)));
  }
};
var nativeFormAddSectionDescription = "Add a template-based section, configure one content object per column, and create its controls in one operation. Set sectionKey for a business section that may need to be resumed after a delegated control Agent is incomplete: a later call with the same key reuses that section and controls with matching nv_label instead of adding a duplicate section. Each control may set placeholder (written to attrs.placeholder) and nv_label (written to the navigation name, using field_xxx). Unless the requirement specifies otherwise, every new control receives zero margin in attrs.common.margin. The result includes sectionId, reused, content area IDs in column order, and completionSummaries keyed by controlId for delegated controls.";
var nativeFormAddSectionInputSchemaJson = `{
  "type": "object",
  "additionalProperties": false,
  "required": ["id", "contents"],
  "properties": {
    "id": {
      "type": "string",
      "enum": ["1-column", "2-columns", "3-columns", "6/4-columns"],
      "description": "The section template layout to add."
    },
    "sectionKey": {
      "type": "string",
      "pattern": "^section_[A-Za-z0-9_]+$",
      "description": "Optional stable key for a resumable business section. Reuse this exact key when retrying after a child Agent is incomplete. When supplied, every non-field control must have a stable nv_label so the tool can avoid duplicates."
    },
    "contents": {
      "type": "array",
      "minItems": 1,
      "description": "Column contents in template order. Use null for an empty column without a header area.",
      "items": {
        "anyOf": [
          { "type": "null" },
          {
            "type": "object",
            "additionalProperties": false,
            "required": ["controls"],
            "properties": {
              "title": { "type": "string", "default": "" },
              "description": { "type": "string", "default": "" },
              "controls": {
                "type": "array",
                "description": "Controls for this column, in display order.",
                "items": { "$ref": "#/$defs/control" }
              }
            }
          }
        ]
      }
    }
  },
  "$defs": {
    "control": {
      "type": "object",
      "additionalProperties": false,
      "oneOf": [
        { "required": ["field"], "not": { "required": ["type"] } },
        { "required": ["type", "placeholder", "nv_label"], "not": { "required": ["field"] } }
      ],
      "properties": {
        "field": {
          "type": "string",
          "minLength": 1,
          "description": "Trusted Data List field reference. The field is resolved from the datalist Context Frame and converted to the List Workflow Form control shape."
        },
        "type": {
          "type": "string",
          "minLength": 1,
          "description": "Control type, such as input or textarea."
        },
        "placeholder": {
          "type": "string",
          "minLength": 1,
          "description": "Control input hint text."
        },
        "nv_label": {
          "type": "string",
          "pattern": "^field_[A-Za-z0-9]+_[A-Za-z0-9_]+$",
          "description": "Navigation name. Use the stable field_xxx format; the tool writes it directly to nv_label."
        },
        "dataSource": { "type": "object" },
        "fields": { "type": "array" },
        "properties": {
          "type": "array",
          "description": "RFC 6901 JSON Pointer overrides relative to the default control sample. Use exactly one of value, requirement, or formulaDirectSource. A requirement is supported for Schema properties marked isCode or isFormula and creates a specialist child-Agent task.",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "properties": {
              "path": { "type": "string", "minLength": 1 },
              "value": {},
              "requirement": {
                "type": "string",
                "minLength": 1,
                "maxLength": 20000
              },
              "formulaDirectSource": {
                "type": "object",
                "additionalProperties": false,
                "required": ["kind"],
                "description": "Use only for an isFormula property when the entire value is one literal, Workflow variable, Workflow list variable, temporary variable, filter variable, or List field.",
                "properties": {
                  "kind": { "type": "string", "enum": ["string","number","boolean","empty","workflowVariable","workflowListVariable","temporaryVariable","filterVariable","listField"] },
                  "value": {},
                  "id": { "type": "string", "minLength": 1 },
                  "fieldId": { "type": "string", "minLength": 1 }
                }
              }
            },
            "oneOf": [
              { "required": ["path", "value"], "not": { "anyOf": [{ "required": ["requirement"] }, { "required": ["formulaDirectSource"] }] } },
              { "required": ["path", "requirement"], "not": { "anyOf": [{ "required": ["value"] }, { "required": ["formulaDirectSource"] }] } },
              { "required": ["path", "formulaDirectSource"], "not": { "anyOf": [{ "required": ["value"] }, { "required": ["requirement"] }] } }
            ]
          }
        },
        "requirement": {
          "type": "string",
          "minLength": 1,
          "maxLength": 20000,
          "description": "Required for table-v2, collection, and list, and whenever another control is not directly creatable. Describe exactly one complete root control, including its exact requested display label, data source, fields, layout, and behavior. Preserve the technical field table's Field name verbatim as the display label; nv_label and placeholder do not replace it. Do not describe multiple sibling controls in one requirement; add one controls[] item per control."
        }
      }
    }
  }
}`;

// dist/runtime/native-list-field-replacement.js
var invalid4 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function nativeListReplacementText(node, key2) {
  return node instanceof NativeJsonDomObject ? node.get(key2)?.toString() ?? null : null;
}
function isNativeListReplacementColumn(node, name) {
  if (node instanceof NativeJsonDomValue) {
    const text26 = node.tryGetValue(nativeJsonDomTypes.string);
    return text26.success && text26.value === name;
  }
  return nativeListReplacementText(node, "FieldName") === name || nativeListReplacementText(node, "SortName") === name;
}
function containsNativeListReplacementControl(node, id3) {
  return node instanceof NativeJsonDomObject ? nativeListReplacementText(node, "id") === id3 || anyNativeListSequence(node, ([, value]) => containsNativeListReplacementControl(value, id3)) : node instanceof NativeJsonDomArray && anyNativeListSequence(node, (value) => containsNativeListReplacementControl(value, id3));
}
function singleOrDefault(values, predicate) {
  let result = null, found = false;
  for (const value of nativeListEnumerable(values)) {
    if (!predicate(value))
      continue;
    if (found)
      throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
    result = value;
    found = true;
  }
  return result;
}
var NativeListFieldReplacementSupport = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  RestoreReferences(baseline, candidate3, plan2) {
    if (!isNativeListFieldReplacementReady(baseline, candidate3, plan2))
      invalid4("Prepare every approved replacement field and required formula before deleting old fields.");
    const mappings = (nativeListObject(plan2).FieldReplacements ?? []).map((value) => {
      const mapping = nativeListObject(value);
      return {
        Old: singleNativeDataListField(nativeListObject(baseline).Fields, (field) => field.FieldId === mapping.OldFieldId, true),
        New: singleNativeDataListField(nativeListObject(candidate3).Fields, (field) => field.InternalName === mapping.NewInternalName, true)
      };
    });
    if (mappings.length === 0)
      return candidate3;
    const root = nativeListObject(this.Services.SerializeContextDefinitionToNode(candidate3)).asObject(), original = nativeListObject(this.Services.SerializeContextDefinitionToNode(baseline)).asObject();
    for (const section of ["views", "forms", "publicForms"]) {
      const idKey = section === "publicForms" ? "ID" : "LayoutID";
      for (const oldOwner of nativeListObject(original.get(section)).asArray()) {
        const owner = singleOrDefault(nativeListObject(root.get(section)).asArray(), (value) => nativeListReplacementText(value, idKey) === nativeListReplacementText(oldOwner, idKey));
        if (owner === null)
          continue;
        if (section === "views") {
          for (const settings of ["LayoutView", "Ext1"]) {
            const oldSettings = oldOwner?.get(settings);
            if (!(oldSettings instanceof NativeJsonDomObject))
              continue;
            const newSettings = owner.get(settings);
            if (!(newSettings instanceof NativeJsonDomObject))
              continue;
            for (const [property, value] of oldSettings) {
              const current = ["layout", "query", "sort", "Sort", "OtherField"].includes(property) && value instanceof NativeJsonDomArray ? newSettings.get(property) : null;
              if (value instanceof NativeJsonDomArray && current instanceof NativeJsonDomArray) {
                for (let index = 0; index < value.count; index++) {
                  const old = value.getAt(index);
                  for (const mapping of mappings) {
                    if (!isNativeListReplacementColumn(old, mapping.Old.FieldName))
                      continue;
                    if (anyNativeListSequence(current, (item) => isNativeListReplacementColumn(item, mapping.New.FieldName)))
                      break;
                    let rebound = old?.deepClone() ?? null;
                    if (rebound instanceof NativeJsonDomObject) {
                      for (const key2 of ["FieldName", "SortName"])
                        if (nativeListReplacementText(rebound, key2) === mapping.Old.FieldName)
                          rebound.set(key2, NativeJsonDomValue.create(mapping.New.FieldName, nativeJsonDomTypes.string));
                      if (nativeListReplacementText(rebound, "FieldID") === mapping.Old.FieldId)
                        rebound.set("FieldID", NativeJsonDomValue.create(mapping.New.FieldId, nativeJsonDomTypes.string));
                    } else
                      rebound = NativeJsonDomValue.create(mapping.New.FieldName, nativeJsonDomTypes.string);
                    current.insert(Math.min(index, current.count), rebound);
                  }
                }
              } else if (["TitleField", "SummaryField", "ImageField", "CoverField", "CategoryField", "ColorClass", "TaskNameField", "StartDateField", "EndDateField", "ProgressField", "ParentField"].includes(property) && value instanceof NativeJsonDomValue) {
                const name = value.tryGetValue(nativeJsonDomTypes.string);
                if (name.success) {
                  for (const mapping of mappings)
                    if (name.value === mapping.Old.FieldName && !newSettings.containsKey(property))
                      newSettings.set(property, NativeJsonDomValue.create(mapping.New.FieldName, nativeJsonDomTypes.string));
                }
              }
            }
          }
        } else
          this.RestoreControls(oldOwner?.get(section === "forms" ? "LayoutView" : "Resource") ?? null, owner.get(section === "forms" ? "LayoutView" : "Resource"), mappings);
      }
    }
    return this.Services.DeserializeContextDefinitionFromNode(root);
  }
  RestoreControls(before, after, mappings) {
    const oldChildren = before?.get("children");
    if (!(oldChildren instanceof NativeJsonDomArray))
      return;
    const children = after?.get("children");
    if (!(children instanceof NativeJsonDomArray))
      return invalid4("The replacement control's original container is unavailable.");
    for (let index = 0; index < oldChildren.count; index++) {
      const old = oldChildren.getAt(index), retained3 = singleOrDefault(children, (value) => nativeListReplacementText(value, "id") === nativeListReplacementText(old, "id"));
      const mapping = singleOrDefault(mappings, (value) => nativeListReplacementText(old, "binding") === value.Old.FieldName || nativeListReplacementText(old, "fieldID") === value.Old.FieldId);
      if (mapping !== null) {
        if (retained3 !== null) {
          if (nativeListReplacementText(retained3, "binding") !== mapping.New.FieldName || nativeListReplacementText(retained3, "fieldID") !== mapping.New.FieldId)
            invalid4("A restored control must retain the approved replacement binding.");
          continue;
        }
        const control = nativeListObject(old).deepClone().asObject(), configured = this.Services.FormSupport.ConvertFieldToControl(mapping.New);
        for (const key2 of ["binding", "fieldID", "type", "isFilter", "isUnique", "isSystem", "status"])
          control.set(key2, configured.get(key2)?.deepClone() ?? null);
        if (nativeListReplacementText(control, "nv_label") === "field_" + (mapping.Old.FieldName ?? ""))
          control.set("nv_label", configured.get("nv_label")?.deepClone() ?? null);
        if (mapping.Old.Type !== mapping.New.Type) {
          control.set("attrs", configured.get("attrs")?.deepClone() ?? null);
          control.remove("value");
        }
        if (mapping.New.Type === "autonumber") {
          control.set("readonly", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
          control.get("attrs")?.asObject().remove("required");
        }
        children.insert(Math.min(index, children.count), control);
      } else if (retained3 !== null)
        this.RestoreControls(old, retained3, mappings);
      else if (findNativeListDefinitionReference(old, new Set(mappings.flatMap((value) => [value.Old.FieldName, value.Old.FieldId])), "", this.Services.Regex) !== null)
        invalid4("The replacement control's original container was removed.");
    }
  }
  RestoredControlIds(baseline, candidate3, plan2) {
    const ids = /* @__PURE__ */ new Set(), replacements = nativeListObject(plan2).FieldReplacements;
    if (replacements === null || replacements.length === 0)
      return ids;
    const restored = this.RestoreReferences(baseline, candidate3, plan2), nodes = this.Services.SerializeContextDefinitionToNode(restored);
    for (const value of filterSequence(plan2.Changes, (change) => nativeListObject(change).Description === "form control bound to deleted field")) {
      const change = nativeListObject(value), property = change.Before.tryGetProperty("id"), id3 = property?.getString() ?? null;
      if (id3 !== null && containsNativeListReplacementControl(nodes, id3))
        ids.add(id3);
    }
    return ids;
  }
};

// dist/runtime/native-chat-agent-context.js
var NativeChatAgentContext = class _NativeChatAgentContext extends NativeAgentContextRuntime {
  Bindings;
  agentType;
  constructor(agentType, execution, requirements2, state2, Bindings) {
    const originalAgentType = agentType === null || isBuilderWhitespace(agentType) ? nativeChildArgument("Agent type is required.", "agentType") : agentType;
    super(execution, requirements2, state2, nativeChatAgentRequirementsType, nativeChatAgentStateType, Bindings.JsonDomHashContext, Bindings.InstructionSerializer);
    this.Bindings = Bindings;
    this.agentType = originalAgentType;
  }
  get AgentType() {
    return this.agentType;
  }
  static CreateRegistration(agentType, bindings) {
    return NativeAgentContextRegistrationRuntime.Create(agentType, (execution, requirements2, state2) => new _NativeChatAgentContext(agentType, execution, requirements2, state2, bindings), NativeChatAgentState, {
      requirementsType: nativeChatAgentRequirementsType,
      stateType: nativeChatAgentStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      rootRequirementsFactory: (_task) => new NativeChatAgentRequirements(),
      stateContextIs: (context) => context instanceof _NativeChatAgentContext,
      artifactSource: NativeAgentArtifactSource.ModelResponse
    });
  }
};

// dist/runtime/native-dashboard-designer-context.js
var NativeDashboardDesignerScope = class {
  DashboardID;
  Frames;
  constructor(DashboardID, Frames) {
    this.DashboardID = DashboardID;
    this.Frames = Frames;
  }
  Validate() {
    NativeDesignerChatScopeSupport.RequireIdentity(this.DashboardID, "dashboardID");
  }
};
var nativeDashboardDesignerScopeType = {
  name: "DashboardDesignerScope",
  is: (value) => value instanceof NativeDashboardDesignerScope,
  serialize: writeNativeDashboardDesignerScopeData,
  deserialize: (json25) => {
    const data3 = readNativeDashboardDesignerScopeData(json25);
    return data3 === null ? null : new NativeDashboardDesignerScope(data3.DashboardID, data3.Frames);
  }
};
var NativeDashboardDesignerChatAgentContext = class _NativeDashboardDesignerChatAgentContext extends NativeDomainDesignerChatContext {
  AgentType = "DashboardDesignerChatAgent";
  constructor(execution, requirements2, state2, bindings) {
    super(execution, requirements2, state2, bindings);
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("DashboardDesignerChatAgent", (execution, requirements2, state2) => new _NativeDashboardDesignerChatAgentContext(execution, requirements2, state2, bindings), NativeDesignerChatState, {
      requirementsType: bindings.RequirementsType,
      stateType: bindings.StateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (context) => bindings.IsDesignerChatStateContext(context)
    });
  }
};
function createNativeDashboardDesignerChatContextType(bindings) {
  return {
    name: "DashboardDesignerChatAgentContext",
    is: (value) => value instanceof NativeDashboardDesignerChatAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}

// dist/runtime/native-dashboard-designer-edit-tool.js
var NativeDashboardDesignerDomain = class extends NativeScopedDesignerDraftDomain {
  validationBindings;
  constructor(contextBindings, validationBindings) {
    super(createNativeDashboardDesignerChatContextType(contextBindings));
    this.validationBindings = validationBindings;
  }
  get RootAgentType() {
    return "DashboardDesignerChatAgent";
  }
  get ChildAgentType() {
    return "DashboardAgent";
  }
  get Kind() {
    return "form";
  }
  get EditToolName() {
    return "dashboard_designer_edit";
  }
  Target(context) {
    return new NativeDomainDesignerAddress(this.Kind, nativeListObject(this.Scope(context)).DashboardID);
  }
  async ValidateAsync(context, baseline, candidate3, ct) {
    const controls = await NativeDesignerDraftDomain.ValidateControlsAsync(context, baseline, candidate3, this.validationBindings, ct);
    if (controls.Status !== NativeToolExecutionStatus.Completed)
      return controls;
    const value = nativeListObject(NativeJsonDomNode.parse(candidate3.getRawText(), void 0, {}, this.validationBindings.JsonDomHashContext)).asObject();
    return await validateCompleteNativeDashboardForm(value, context.ResourceCatalog, ct);
  }
};
var NativeDashboardDesignerEditTool = class extends NativeDomainDesignerEditTool {
  constructor(platform, bindings, contextBindings, validationBindings) {
    super(platform, new NativeDashboardDesignerDomain(contextBindings, validationBindings), bindings);
  }
  get EventDisplayName() {
    return "Edit Dashboard Draft";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
};

// dist/runtime/native-dashboard-delegation-validation.js
async function validateNativeDashboardDelegationDefinition(definition, resourceCatalog, hashContext, cancellationToken) {
  const title = nativeListObject(definition).Title;
  if (title === null || isBuilderWhitespace(title))
    return NativeToolExecutionResult.Reject("dashboard_title_required", "Dashboard definition must contain a non-empty Title.");
  if (definition.LayoutView.valueKind !== "Object")
    return NativeToolExecutionResult.Reject("dashboard_form_validation_failed", "Dashboard LayoutView must be a JSON object.");
  const parsed = nativeListObject(NativeJsonDomNode.parse(definition.LayoutView.getRawText(), void 0, {}, hashContext)).asObject();
  const validation2 = await validateCompleteNativeDashboardForm(parsed, resourceCatalog, cancellationToken);
  return validation2.Status === NativeToolExecutionStatus.Completed ? null : validation2;
}
function getNativeDashboardDelegationSummary(outcome) {
  if (outcome === null || outcome.valueKind !== "Object")
    return null;
  const summary = outcome.tryGetProperty("summary");
  return summary?.valueKind === "String" ? summary.getString() : null;
}

// dist/runtime/native-form-property-schema.js
var NativeFormPropertySchema = class extends NativeFormPropertySchemaCore {
  static async LoadAsync(resourceCatalog, agentTypeOrAccessor, logger, hashContext, cancellationToken) {
    return await NativeFormContextSupport.LoadSchemaAsync(resourceCatalog, agentTypeOrAccessor, logger, hashContext, cancellationToken);
  }
};

// dist/runtime/native-form-property-read-tools.js
function createNativeFormGetSchemaHandler(bindings) {
  const resourceCatalog = bindings.ResourceCatalog, agentType = bindings.AgentType, logger = bindings.Logger;
  return async (paths2 = null, depth = 2, cancellationToken) => {
    if (depth < 1 || depth > 3)
      throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "depth must be between 1 and 3. (Parameter 'depth')", null, "depth");
    const schema = await NativeFormPropertySchema.LoadAsync(resourceCatalog, agentType, logger, bindings.JsonDomHashContext, cancellationToken);
    const result = paths2 === null || paths2.length === 0 ? NativeFormPropertySchema.BuildOverview(schema, depth) : NativeFormPropertySchema.BuildChildren(schema, paths2, depth);
    return new NativeToolExecutionResult(result);
  };
}
function createNativeFormGetPropertiesHandler(bindings) {
  const resourceCatalog = bindings.ResourceCatalog, AgentContext = bindings.AgentContext, agentType = bindings.AgentType, logger = bindings.Logger;
  const readBindings = { AgentContext, StateFromObject: (value) => bindings.StateFromObject(value) };
  return async (paths2, cancellationToken) => {
    if (paths2 === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'paths')", null, "paths");
    if (paths2.length < 1 || paths2.length > 20)
      throw new NativeChildRuntimeError("ArgumentException", "paths must contain between 1 and 20 items. (Parameter 'paths')", null, "paths");
    const schema = await NativeFormPropertySchema.LoadAsync(resourceCatalog, agentType, logger, bindings.JsonDomHashContext, cancellationToken);
    const definitionElement = NativeFormContextSupport.ReadDefinition(readBindings, "reading current form properties");
    const definition = NativeJsonDomNode.parse(definitionElement.getRawText(), void 0, {}, bindings.JsonDomHashContext)?.asObject();
    if (definition === void 0)
      throw new NativeChildRuntimeError("InvalidDataException", "Form definition must contain a JSON object.");
    return new NativeToolExecutionResult(NativeFormPropertySchema.ReadCurrentValues(schema, definition, paths2, bindings.CurrentCulture));
  };
}
var nativeFormGetSchemaParameters = [
  { Name: "paths", ClrType: "System.String[]", Description: "Optional form property group paths to expand.", Optional: true, DefaultValue: null },
  { Name: "depth", ClrType: "System.Int32", Description: "Nested group levels to include below each returned property; use 2 for the default overview and 3 when deeper details are needed.", Optional: true, DefaultValue: 2 },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeFormGetPropertiesParameters = [
  { Name: "paths", ClrType: "System.String[]", Description: "One or more exact leaf Form property paths returned by form_get_schema; do not pass group paths.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeFormGetSchemaTool = class _NativeFormGetSchemaTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_get_schema";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormGetSchemaTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Form Property Schema";
  }
  get Description() {
    return "Discover schema-backed Form properties. With no paths, returns every root property from the selected Form schema and expands each property to the requested depth; with paths, returns the requested property groups to the selected depth. This Tool returns schema guidance, not current values.";
  }
  get InputSchemaJson() {
    return NativeFormPropertySchema.SchemaDiscoveryInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["depth"]);
  }
  CreateHandler(context) {
    return this.bindings.BindSchemaHandler(createNativeFormGetSchemaHandler(this.bindings.GetExecutionBindings(context)), nativeFormGetSchemaParameters);
  }
};
var NativeFormGetPropertiesTool = class _NativeFormGetPropertiesTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_get_properties";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormGetPropertiesTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Current Form Property Values";
  }
  get Description() {
    return "Read current values for schema-backed Form-level properties. First call form_get_schema to discover valid paths, then pass one or more exact leaf paths in paths. Each result contains path, exists, and value; group paths are rejected, and this Tool does not return Schema guidance.";
  }
  get InputSchemaJson() {
    return nativeFormGetPropertiesInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.bindings.BindPropertiesHandler(createNativeFormGetPropertiesHandler(this.bindings.GetExecutionBindings(context)), nativeFormGetPropertiesParameters);
  }
};
var nativeFormGetPropertiesInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["paths"],\n  "properties": {\n    "paths": {\n      "type": "array",\n      "minItems": 1,\n      "maxItems": 20,\n      "items": { "type": "string", "minLength": 1 },\n      "description": "One or more exact leaf JSON Pointer paths returned by form_get_schema. Group paths are not accepted."\n    }\n  }\n}';

// dist/runtime/native-list-definition-deletion.js
var invalid5 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeListDefinitionDeletion = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  HashDefinition(value) {
    return this.Services.Integrity.Hash(this.Services.SerializeContextDefinitionToElement(value));
  }
  HashPlan(value) {
    return this.Services.Integrity.Hash(this.Services.SerializeContextDeletionPlanToElement(value));
  }
  FindReference(node, aliases, path2 = "") {
    return findNativeListDefinitionReference(node, aliases, path2, this.Services.Regex);
  }
  Build(baseline, targets, additionalChanges = null, fieldReplacements = null) {
    validateNativeListDeletionTargets(baseline, targets);
    validateNativeListFieldReplacementPlan(baseline, targets, additionalChanges ?? [], fieldReplacements ?? []);
    const root = nativeListObject(this.Services.SerializeContextDefinitionToNode(baseline)).asObject(), changes = [], removedControlIds = /* @__PURE__ */ new Set();
    const selected2 = (kind2, id3) => anyNativeListSequence(targets, (target2) => nativeDataListDeletionTargetEquals(target2, { Kind: kind2, Id: id3 }));
    const deletingDefault = anyNativeListSequence(nativeListObject(baseline).Layouts, (view) => nativeListObject(view).IsDefault && selected2(NativeDataListDeletionKind.View, view.LayoutId));
    const removedFields = [...filterSequence(baseline.Fields, (field) => selected2(NativeDataListDeletionKind.Field, nativeListObject(field).FieldId))].map(nativeListObject), aliases = nativeListDeletionAliases(removedFields);
    const removedWorkflowKeys = /* @__PURE__ */ new Set([...mapNativeListSequence(filterSequence(baseline.Workflows, (workflow) => selected2(NativeDataListDeletionKind.Workflow, nativeListObject(workflow).Id ?? "")), (workflow) => nativeListObject(workflow).Key)]);
    const mappingIds = /* @__PURE__ */ new Set([...mapNativeListSequence(filterSequence(baseline.ListFlowMappings, (mapping) => removedWorkflowKeys.has(nativeListObject(mapping).DefKey)), (mapping) => nativeListObject(mapping).ID)]);
    const record4 = (path2, before, after, reason) => {
      changes.push({ Path: path2, Before: this.Services.SerializeDefaultNodeToElement(before), After: after === null ? null : this.Services.SerializeDefaultNodeToElement(after), Description: reason });
    };
    const removeFromArray = (values, path2, remove3, reason) => {
      for (let index = values.count - 1; index >= 0; index--)
        if (remove3(values.getAt(index))) {
          record4(path2 + "/" + index, values.getAt(index), null, reason);
          values.removeAt(index);
        }
    };
    const removeProperty = (obj2, property, path2, reason) => {
      record4(path2, obj2.get(property), null, reason);
      obj2.remove(property);
    };
    const set5 = (obj2, property, value, path2, reason) => {
      record4(path2, obj2.get(property), value, reason);
      obj2.set(property, value);
    };
    removeFromArray(requireNativeListDeletionArray(root, "fields"), "/fields", (node) => selected2(NativeDataListDeletionKind.Field, nativeListDeletionText(node, "FieldID")), "field");
    removeFromArray(requireNativeListDeletionArray(root, "views"), "/views", (node) => selected2(NativeDataListDeletionKind.View, nativeListDeletionText(node, "LayoutID")), "view");
    removeFromArray(requireNativeListDeletionArray(root, "forms"), "/forms", (node) => selected2(NativeDataListDeletionKind.Form, nativeListDeletionText(node, "LayoutID")), "form");
    removeFromArray(requireNativeListDeletionArray(root, "workflows"), "/workflows", (node) => selected2(NativeDataListDeletionKind.Workflow, nativeListDeletionText(node, "id")), "workflow");
    removeFromArray(requireNativeListDeletionArray(root, "publicForms"), "/publicForms", (node) => selected2(NativeDataListDeletionKind.PublicForm, nativeListDeletionText(node, "ID")), "public form");
    removeFromArray(requireNativeListDeletionArray(root, "listFlowMappings"), "/listFlowMappings", (node) => anyNativeListSequence(mappingIds, (id3) => nativeListInvariantId(id3) === nativeListDeletionText(node, "ID")), "workflow mapping");
    removeFromArray(requireNativeListDeletionArray(root, "notifications"), "/notifications", (node) => {
      if (selected2(NativeDataListDeletionKind.Notification, nativeListDeletionText(node, "ID")) || anyNativeListSequence(mappingIds, (id3) => nativeListInvariantId(id3) === nativeListDeletionText(node, "CategoryID")))
        return true;
      if (this.FindReference(node, aliases) === null)
        return false;
      if (hasNativeListDeletionForeignList(node, nativeListObject(baseline.ListInfo).ListId))
        invalid5(`Notification '${nativeListDeletionText(node, "ID")}' contains another list scope. Resolve its field references explicitly before deletion.`);
      const category2 = this.Services.Numbers.TryParseInt64(nativeListDeletionText(node, "CategoryID"));
      if (category2 !== null && category2 > 1n)
        invalid5(`Field deletion affects workflow trigger '${nativeListDeletionText(node, "ID")}'. Explicitly update or delete that workflow first.`);
      const rules = node?.get("Rules");
      let watched, recipients;
      const direct2 = aliases.has(nativeListDeletionText(rules?.get("Rules") ?? null, "Duedate")) || aliases.has(nativeListDeletionText(rules ?? null, "RunAsUser")) || (watched = rules?.get("Rules")?.get("Fields")) instanceof NativeJsonDomArray && anyNativeListSequence(watched, (value) => aliases.has(nativeListDeletionScalar(value))) || (recipients = node?.get("Receiver")?.get("ListDefs")) instanceof NativeJsonDomArray && anyNativeListSequence(recipients, (value) => aliases.has(nativeListDeletionScalar(value)));
      if (!direct2)
        invalid5(`Notification '${nativeListDeletionText(node, "ID")}' has an expression or ambiguous field reference. Resolve it explicitly before deleting the field.`);
      return true;
    }, "notification (including field/workflow dependency)");
    const views = requireNativeListDeletionArray(root, "views");
    if (views.count === 0)
      invalid5("A Data List must retain a view; deleting its last view is not supported.");
    if (nativeListObject(baseline.ListInfo).Type !== 128 && !anyNativeListSequence(views, (view) => view?.get("IsDefault")?.getValue(nativeJsonDomTypes.boolean) === true)) {
      if (!deletingDefault)
        invalid5("The existing list has no default view; fix it before planning deletion.");
      if (views.count === 1 && views.getAt(0)?.get("IsItemPerm")?.getValue(nativeJsonDomTypes.boolean) !== true)
        set5(nativeListObject(views.getAt(0)).asObject(), "IsDefault", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean), "/views/0/IsDefault", "replacement default view");
    }
    const infoLayout = nativeListObject(nativeListObject(root.get("listInfo")).get("LayoutView")).asObject();
    for (const action of ["add", "edit", "view"]) {
      const formId = nativeListDeletionText(infoLayout, action);
      if (!selected2(NativeDataListDeletionKind.Form, formId))
        continue;
      const forms = requireNativeListDeletionArray(root, "forms");
      if (forms.count !== 1)
        invalid5(`Deleting form '${formId}' requires a unique replacement for ${action}; choose it first.`);
      set5(infoLayout, action, NativeJsonDomValue.create(nativeListDeletionText(forms.getAt(0), "LayoutID"), nativeJsonDomTypes.string), "/listInfo/LayoutView/" + action, "replacement form binding");
    }
    const viewOrder = infoLayout.get("sort");
    if (viewOrder instanceof NativeJsonDomArray)
      removeFromArray(viewOrder, "/listInfo/LayoutView/sort", (node) => selected2(NativeDataListDeletionKind.View, nativeListDeletionScalar(node)), "view order entry");
    const removeOptionalReferences = (obj2, required3, path2) => {
      for (const property of ["TitleField", "SummaryField", "ImageField", "CoverField", "CategoryField", "ColorClass", "TaskNameField", "StartDateField", "EndDateField", "ProgressField", "ParentField"]) {
        if (!aliases.has(nativeListDeletionScalar(obj2.get(property))))
          continue;
        if (required3.has(property))
          invalid5(`${path2}/${property} requires a replacement field before deletion.`);
        removeProperty(obj2, property, path2 + "/" + property, "optional view field binding");
      }
    };
    for (let index = 0; index < views.count; index++) {
      const view = nativeListObject(views.getAt(index)).asObject(), type3 = nativeListObject(view.get("Type")).getValue(nativeJsonDomTypes.int32), layout = view.get("LayoutView");
      if (layout instanceof NativeJsonDomObject) {
        for (const property of ["layout", "query", "sort", "Sort", "OtherField"]) {
          const entries = layout.get(property);
          if (entries instanceof NativeJsonDomArray)
            removeFromArray(entries, `/views/${index}/LayoutView/${property}`, (node) => isNativeListDeletionColumn(node, aliases), "field reference in view");
        }
        removeOptionalReferences(layout, nativeDataListLayoutContract.GetRequiredViewProperties(type3), `/views/${index}/LayoutView`);
        const columns = type3 === 0 ? layout.get("layout") : null;
        if (columns instanceof NativeJsonDomArray && columns.count === 0)
          invalid5(`View '${nativeListDeletionText(view, "LayoutID")}' would have no columns. Configure a remaining column before deleting the field.`);
      }
      const ext2 = view.get("Ext1");
      if (ext2 instanceof NativeJsonDomObject)
        removeOptionalReferences(ext2, nativeDataListLayoutContract.GetRequiredExt1Properties(type3), `/views/${index}/Ext1`);
    }
    const collectControlIds = (node) => {
      if (!(node instanceof NativeJsonDomObject))
        return;
      const id3 = nativeListDeletionText(node, "id");
      if (id3.length > 0)
        removedControlIds.add(id3);
      const children = node.get("children");
      if (children instanceof NativeJsonDomArray)
        for (const child3 of children)
          collectControlIds(child3);
    };
    const removeBoundControls = (node, path2) => {
      if (!(node instanceof NativeJsonDomObject))
        return;
      const children = node.get("children");
      if (!(children instanceof NativeJsonDomArray))
        return;
      for (let index = children.count - 1; index >= 0; index--) {
        const child3 = children.getAt(index), type3 = nativeListDeletionText(child3, "type");
        if (["collection", "data-list", "document-library", "list", "gallery", "news", "gantt", "timeline-h", "timeline-v"].includes(type3)) {
          const deletingBoundSublist = nativeListDeletionText(child3, "type") === "list" && aliases.has(nativeListDeletionText(child3, "binding"));
          if (!deletingBoundSublist) {
            const reference2 = this.FindReference(child3, aliases, path2 + "/children/" + index);
            if (reference2 !== null)
              invalid5(`A nested data-source reference at '${reference2}' requires explicit resolution before field deletion.`);
            continue;
          }
        }
        if (aliases.has(nativeListDeletionText(child3, "binding")) || aliases.has(nativeListDeletionText(child3, "fieldID"))) {
          collectControlIds(child3);
          record4(path2 + "/children/" + index, child3, null, "form control bound to deleted field");
          children.removeAt(index);
        } else
          removeBoundControls(child3, path2 + "/children/" + index);
      }
    };
    for (const section of ["forms", "publicForms"]) {
      const forms = requireNativeListDeletionArray(root, section);
      for (let index = 0; index < forms.count; index++) {
        const property = section === "forms" ? "LayoutView" : "Resource";
        removeBoundControls(forms.getAt(index)?.get(property) ?? null, `/${section}/${index}/${property}`);
      }
    }
    const samples2 = root.get("items");
    if (samples2 instanceof NativeJsonDomObject) {
      const rows3 = [...samples2].map((row, order) => ({ row, key: row[0], order })).sort((left, right) => left.key < right.key ? -1 : left.key > right.key ? 1 : left.order - right.order);
      for (const { row } of rows3)
        if (row[1] instanceof NativeJsonDomObject) {
          for (const field of removedFields)
            if (row[1].containsKey(field.FieldName))
              removeProperty(row[1], field.FieldName, "/items/" + escapeNativeListReferencePath(row[0]) + "/" + escapeNativeListReferencePath(field.FieldName), "creation-only sample value");
        }
    }
    const next = this.Services.DeserializeContextDefinitionFromNode(root) ?? invalid5("The deletion result is invalid.");
    this.ValidateReferences(next, removedFields);
    const controlReference = this.FindReference(this.Services.SerializeContextDefinitionToNode(next), removedControlIds);
    if (controlReference !== null)
      invalid5(`Deleted field controls are still referenced at '${controlReference}'. Update those Actions or conditions first.`);
    if (nativeListObject(next.ListInfo).Type !== 128)
      validateAllNativeDataListLayouts(next.Layouts, nativeListObject(next.ListInfo).Type, !deletingDefault);
    validateNativeDataListFormReferences(next.ListInfo, next.Forms);
    return { Definition: next, Plan: createNativeDataListDeletionPlan(nativeListObject(baseline.ListInfo).ListId, [...nativeListEnumerable(targets)], changes, this.HashDefinition(next), { AdditionalChanges: additionalChanges === null ? [] : [...additionalChanges], FieldReplacements: fieldReplacements !== null && fieldReplacements.length > 0 ? [...fieldReplacements] : null }) };
  }
  Apply(baseline, plan2) {
    const rebuilt = this.Build(baseline, nativeListObject(plan2).Targets, plan2.AdditionalChanges, plan2.FieldReplacements);
    if (this.HashPlan(rebuilt.Plan) !== this.HashPlan(plan2))
      invalid5("The deletion target or dependencies differ from the approved plan. Replan and approve the current impact.");
    return rebuilt.Definition;
  }
  ValidateReferences(definition, fields) {
    if (nativeListObject(fields).length === 0)
      return;
    const aliases = nativeListDeletionAliases(fields), node = this.Services.SerializeContextDefinitionToNode(definition), path2 = this.FindReference(node, aliases);
    if (path2 !== null)
      invalid5(`Field deletion leaves an unsupported reference at '${path2}'. Explicitly change this dependency before deleting the field.`);
  }
  ValidateResult(baseline, candidate3, plan2) {
    const businessContent = (value) => {
      const node = nativeListObject(this.Services.SerializeContextDefinitionToNode(value)).asObject();
      node.remove("objectIndex");
      return node;
    };
    let expected = this.Apply(baseline, plan2);
    if (anyNativeListSequence(nativeListObject(baseline).Layouts, (view) => nativeListObject(view).IsDefault && anyNativeListSequence(nativeListObject(plan2).Targets, (target2) => nativeDataListDeletionTargetEquals(target2, { Kind: NativeDataListDeletionKind.View, Id: view.LayoutId })))) {
      validateAllNativeDataListLayouts(nativeListObject(candidate3).Layouts, nativeListObject(candidate3.ListInfo).Type);
      const replacements = plan2.FieldReplacements;
      if (replacements !== null && replacements.length > 0 && !anyNativeListSequence(expected.Layouts, (view) => anyNativeListSequence(candidate3.Layouts, (current) => nativeListObject(current).LayoutId === nativeListObject(view).LayoutId && current.IsDefault)))
        invalid5("When replacing fields and deleting the default view together, select an existing retained view as default before deletion.");
      expected = { ...expected, Layouts: [...mapNativeListSequence(expected.Layouts, (view) => ({ ...nativeListObject(view), IsDefault: anyNativeListSequence(candidate3.Layouts, (current) => nativeListObject(current).LayoutId === nativeListObject(view).LayoutId && current.IsDefault) }))] };
    }
    if (nativeListObject(plan2.AdditionalChanges).length === 0 && !NativeJsonDomNode.deepEquals(businessContent(expected), businessContent(candidate3)))
      invalid5("The definition differs from the approved deletion-only result. Preserve every other configuration value unchanged.");
    validateNativeListIdentity(expected, candidate3, this.Services.Numbers);
    const candidateJson = nativeListObject(this.Services.SerializeContextDefinitionToNode(candidate3)).asObject(), deletedControlIds = /* @__PURE__ */ new Set();
    const collectIds = (control) => {
      if (control.valueKind !== "Object")
        return;
      const id3 = control.tryGetProperty("id");
      if (id3?.valueKind === "String") {
        const value = id3.getString();
        if (value !== null && value.length > 0)
          deletedControlIds.add(value);
      }
      const children = control.tryGetProperty("children");
      if (children?.valueKind === "Array")
        for (const child3 of children.enumerateArray())
          collectIds(child3);
    };
    for (const value of filterSequence(plan2.Changes, (change) => nativeListObject(change).After === null)) {
      const change = nativeListObject(value), parts = nativeListObject(change.Path).split("/"), currentObjects = parts.length === 3 ? candidateJson.get(parts[1]) : null;
      if (currentObjects instanceof NativeJsonDomArray && change.Before.valueKind === "Object") {
        const identity2 = parts[1] === "fields" ? "FieldID" : parts[1] === "views" || parts[1] === "forms" ? "LayoutID" : parts[1] === "workflows" ? "id" : ["notifications", "publicForms", "listFlowMappings"].includes(parts[1]) ? "ID" : "";
        const oldId = identity2.length > 0 ? change.Before.tryGetProperty(identity2) : void 0;
        if (oldId !== void 0 && anyNativeListSequence(currentObjects, (obj2) => nativeListDeletionText(obj2, identity2) === oldId.toString()))
          invalid5(`Approved cascade removal '${change.Path ?? ""}' was not applied.`);
      }
      if (change.Description === "form control bound to deleted field")
        collectIds(change.Before);
    }
    for (const id3 of this.Services.Replacement.RestoredControlIds(baseline, candidate3, plan2))
      deletedControlIds.delete(id3);
    const controlPath = this.FindReference(candidateJson, deletedControlIds);
    if (controlPath !== null)
      invalid5(`A deleted control or its reference was reintroduced at '${controlPath}'.`);
    const fields = [...filterSequence(baseline.Fields, (field) => anyNativeListSequence(plan2.Targets, (target2) => nativeDataListDeletionTargetEquals(target2, { Kind: NativeDataListDeletionKind.Field, Id: nativeListObject(field).FieldId })))].map(nativeListObject);
    for (const field of fields)
      if (anyNativeListSequence(candidate3.Fields, (value) => nativeListObject(value).FieldId === field.FieldId || value.FieldName === field.FieldName || value.InternalName === field.InternalName))
        invalid5(`Deleted field '${field.FieldId ?? ""}' was reintroduced.`);
    this.ValidateReferences(candidate3, fields);
    for (const value of nativeListObject(plan2.Targets)) {
      const target2 = nativeListObject(value), reintroduced = target2.Kind === NativeDataListDeletionKind.View ? anyNativeListSequence(candidate3.Layouts, (view) => nativeListObject(view).LayoutId === target2.Id) : target2.Kind === NativeDataListDeletionKind.Form ? anyNativeListSequence(candidate3.Forms, (form) => nativeListObject(form).LayoutId === target2.Id) : target2.Kind === NativeDataListDeletionKind.Notification ? anyNativeListSequence(candidate3.Notifications, (notification) => nativeListInvariantId(nativeListObject(notification).ID) === target2.Id) : target2.Kind === NativeDataListDeletionKind.Workflow ? anyNativeListSequence(candidate3.Workflows, (workflow) => nativeListObject(workflow).Id === target2.Id) : target2.Kind === NativeDataListDeletionKind.PublicForm && anyNativeListSequence(candidate3.PublicForms, (form) => nativeListInvariantId(nativeListObject(form).ID) === target2.Id);
      if (reintroduced)
        invalid5(`Deleted object '${target2.Id ?? ""}' was reintroduced.`);
    }
  }
};

// dist/runtime/native-list-child-merge.js
var invalid6 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var contextOptions = { maxDepth: resolveNativeJsonSerializerPolicy("context").maxDepth };
var parse = (json25) => new NativeJsonElement(json25, contextOptions);
var equal3 = (left, right) => left === void 0 || right === void 0 ? left === right : elementEquals(left, right);
function equalNativeListChild(type3, left, right) {
  return left === null || right === null ? left === right : equal3(parse(type3.serialize(left)), parse(type3.serialize(right)));
}
function mergeNode(before, desired, current, path2) {
  if (equal3(before, desired) || equal3(desired, current))
    return current?.getRawText();
  if (equal3(before, current))
    return desired?.getRawText();
  if (!(before?.valueKind === "Object" && desired?.valueKind === "Object" && current?.valueKind === "Object"))
    return invalid6(`List object changed at '${path2}'.`);
  const properties3 = (value) => new Map([...value.enumerateObject()].map(({ name, value: value2 }) => [name, value2]));
  const prior = properties3(before), proposed = properties3(desired), live = properties3(current);
  const result = new Map([...live].map(([key2, value]) => [key2, value.getRawText()]));
  for (const key2 of /* @__PURE__ */ new Set([...prior.keys(), ...proposed.keys()])) {
    const old = prior.get(key2), next = proposed.get(key2), actual = live.get(key2);
    if (equal3(old, next))
      continue;
    const child3 = path2 + "/" + key2.replaceAll("~", "~0").replaceAll("/", "~1");
    const merged = mergeNode(old, next, actual, child3);
    if (merged === void 0)
      result.delete(key2);
    else
      result.set(key2, merged);
  }
  return "{" + [...result].map(([key2, value]) => JSON.stringify(key2) + ":" + value).join(",") + "}";
}
function mergeNativeListChild(type3, before, desired, current, path2) {
  const node = (value) => parse(type3.serialize(value));
  const merged = mergeNode(node(before), node(desired), node(current), path2);
  return type3.deserialize(merged ?? "null") ?? invalid6(`List object '${path2}' could not be decoded.`);
}
function mergeNativeListWorkflowBundle(bundleType, triggerType, before, desired, current) {
  if (current.Workflow?.Id !== desired.Workflow?.Id || current.Workflow?.Key !== desired.Workflow?.Key || current.Mapping?.ID !== desired.Mapping?.ID || current.Mapping?.DefKey !== desired.Mapping?.DefKey)
    return invalid6("The List Workflow or mapping identity changed.");
  const byId = (triggers2) => new Map((triggers2 ?? []).map((trigger) => [trigger.ID, trigger]));
  const previous = byId(before?.Triggers ?? null), triggers = byId(current.Triggers);
  for (const trigger of desired.Triggers ?? []) {
    const id3 = trigger.ID, prior = previous.get(id3), actual = triggers.get(id3), path2 = `/notifications/${id3}`;
    if (prior && equalNativeListChild(triggerType, prior, trigger))
      continue;
    if (prior && actual)
      triggers.set(id3, mergeNativeListChild(triggerType, prior, trigger, actual, path2));
    else if (!prior && !actual)
      triggers.set(id3, trigger);
    else if (!actual || !equalNativeListChild(triggerType, trigger, actual))
      return invalid6(`List Workflow trigger changed at '${path2}'.`);
  }
  if (before === null)
    return { ...desired, Triggers: [...triggers.values()] };
  const withoutTriggers = (bundle) => ({ ...bundle, Triggers: [] });
  const merged = mergeNativeListChild(bundleType, withoutTriggers(before), withoutTriggers(desired), withoutTriggers(current), "");
  return { ...merged, Triggers: [...triggers.values()] };
}

// dist/runtime/native-list-object-write.js
function copyNativeListObjectWriteDictionary(values, type3 = { kind: "string" }) {
  if (values === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'dictionary')", null, "dictionary");
  return new NativeJsonDictionary(type3, values);
}
function tryGetNativeListObjectWriteValue(values, key2) {
  const dictionary6 = nativeListObject(values), found = dictionary6.has(key2);
  return { Found: found, Value: found ? dictionary6.get(key2) : null };
}
var NativeListObjectWriteSession = class {
  Services;
  CancellationToken;
  constructor(Services, CancellationToken) {
    this.Services = Services;
    this.CancellationToken = CancellationToken;
  }
  async Save(type3, key2, expected, read3, write, validate = null, writeValue = null) {
    const json25 = type3.serialize(expected), writeJson = writeValue === null ? json25 : type3.serialize(writeValue);
    const state2 = this.Services.AgentContext.GetRequired(this.Services.ContextType).State;
    if (!nativeListObject(state2.PendingObjectWrites).has(key2)) {
      const previous = tryGetNativeListObjectWriteValue(state2.ObjectWrites, key2);
      if (previous.Found && (previous.Value === json25 || previous.Value === writeJson))
        return;
    }
    const pending = tryGetNativeListObjectWriteValue(state2.PendingObjectWrites, key2);
    if (pending.Found) {
      const actual = await read3(), pendingValue = type3.deserialize(pending.Value);
      if (!this.Services.Equivalence.Equivalent(actual, pendingValue))
        throw new NativeChildRuntimeError("InvalidDataException", `The outcome of '${key2}' is unknown; no write was repeated.`);
      await this.Confirm(key2, pending.Value);
      if (!this.Services.Equivalence.Equivalent(expected, pendingValue) && (writeValue === null || !this.Services.Equivalence.Equivalent(writeValue, pendingValue)))
        await this.Save(type3, key2, expected, read3, write, validate, writeValue);
      return;
    } else {
      const acknowledged = tryGetNativeListObjectWriteValue(state2.ObjectWrites, key2), actual = acknowledged.Found ? type3.deserialize(acknowledged.Value) : await read3();
      if (this.Services.Equivalence.Equivalent(actual, expected)) {
        await this.Confirm(key2, json25);
        return;
      }
      if (writeValue !== null && this.Services.Equivalence.Equivalent(actual, writeValue)) {
        await this.Confirm(key2, writeJson);
        return;
      }
      validate?.(writeValue ?? expected, actual);
      await this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (current) => {
        const writes = copyNativeListObjectWriteDictionary(current.State.PendingObjectWrites);
        writes.set(key2, writeJson);
        return new NativeListAgentState(current.State.Codecs, { ...current.State, PendingObjectWrites: writes });
      }, this.CancellationToken);
      await write(actual);
    }
    await this.Confirm(key2, writeJson);
  }
  Confirm(key2, json25) {
    return this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (current) => {
      const pendingWrites = copyNativeListObjectWriteDictionary(current.State.PendingObjectWrites);
      pendingWrites.delete(key2);
      const objectWrites = copyNativeListObjectWriteDictionary(current.State.ObjectWrites);
      objectWrites.set(key2, json25);
      return new NativeListAgentState(current.State.Codecs, { ...current.State, ObjectWrites: objectWrites, PendingObjectWrites: pendingWrites });
    }, this.CancellationToken);
  }
  async SaveMerged(type3, key2, expected, read3, merge4, write, validate) {
    const json25 = type3.serialize(expected);
    const state2 = this.Services.AgentContext.GetRequired(this.Services.ContextType).State;
    const pending = nativeListObject(state2.PendingObjectWrites).has(key2);
    if (!pending && nativeListObject(state2.ObjectWrites).get(key2) === json25)
      return;
    const current = await read3(), payload = current === null ? expected : merge4(expected, current);
    if (!equalNativeListChild(type3, current, payload)) {
      if (pending)
        throw new NativeChildRuntimeError("InvalidDataException", `The outcome of '${key2}' is unknown; no write was repeated.`);
      validate(payload, current);
      await this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (agent2) => {
        const writes = copyNativeListObjectWriteDictionary(agent2.State.PendingObjectWrites);
        writes.set(key2, type3.serialize(payload));
        return new NativeListAgentState(agent2.State.Codecs, { ...agent2.State, PendingObjectWrites: writes });
      }, this.CancellationToken);
      await write(current, payload);
      if (current !== null) {
        const saved = await read3();
        if (saved === null || !equalNativeListChild(type3, saved, merge4(expected, saved)))
          throw new NativeChildRuntimeError("InvalidDataException", `The write for '${key2}' could not be verified.`);
      }
    }
    await this.Confirm(key2, json25);
  }
  /** Complete original local Delete/RecordDeletion; listId binds the original ApplyDeletions closure. */
  async Delete(listId, kind2, id3, write, deletedIds = null, alreadyRemoved = false) {
    const receipts = [...mapNativeListSequence(deletedIds ?? [id3], (target2) => createNativeDataListSavedObject(kind2, target2, NativeDataListObjectWriteMode.Delete))];
    if (allNativeListSequence(receipts, (receipt) => anyNativeListSequence(this.Services.AgentContext.GetRequired(this.Services.ContextType).State.DeletedObjects, (item) => nativeDataListSavedObjectEquals(item, receipt))))
      return;
    const key2 = "delete:" + (NativeDataListObjectKind[kind2] ?? String(kind2)) + ":" + (id3 ?? "");
    const recordDeletion = () => this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (current) => {
      const writes = copyNativeListObjectWriteDictionary(current.State.PendingObjectWrites);
      writes.delete(key2);
      return new NativeListAgentState(current.State.Codecs, { ...current.State, PendingObjectWrites: writes, DeletedObjects: [...nativeListObject(current.State.DeletedObjects), ...receipts] });
    }, this.CancellationToken);
    if (alreadyRemoved) {
      await recordDeletion();
      return;
    }
    const pending = nativeListObject(this.Services.AgentContext.GetRequired(this.Services.ContextType).State.PendingObjectWrites).has(key2);
    if (pending && kind2 !== NativeDataListObjectKind.Fields)
      throw new NativeChildRuntimeError("InvalidDataException", `The deletion outcome of '${id3 ?? ""}' is unknown; no write was repeated.`);
    if (pending) {
      const actual = await this.Services.Resources.GetFieldsAsync(listId, this.CancellationToken);
      if (actual === null)
        throw new NativeChildRuntimeError("InvalidDataException", "The authoritative field collection is unavailable.");
      if (anyNativeListSequence(actual, (field) => {
        const fieldId = nativeListObject(field).FieldId;
        return anyNativeListSequence(deletedIds, (target2) => target2 === fieldId);
      }))
        throw new NativeChildRuntimeError("InvalidDataException", `The deletion outcome of '${id3 ?? ""}' is unknown; no write was repeated.`);
    }
    await this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (current) => {
      const writes = copyNativeListObjectWriteDictionary(current.State.PendingObjectWrites);
      writes.set(key2, "delete");
      return new NativeListAgentState(current.State.Codecs, { ...current.State, PendingObjectWrites: writes });
    }, this.CancellationToken);
    if (!pending) {
      await write();
      if (kind2 === NativeDataListObjectKind.Fields) {
        const actual = await this.Services.Resources.GetFieldsAsync(listId, this.CancellationToken);
        if (actual === null)
          throw new NativeChildRuntimeError("InvalidDataException", "The authoritative field collection is unavailable.");
        if (anyNativeListSequence(actual, (field) => {
          const fieldId = nativeListObject(field).FieldId;
          return anyNativeListSequence(deletedIds, (target2) => target2 === fieldId);
        }))
          throw new NativeChildRuntimeError("InvalidDataException", "The field deletion could not be verified; no replacement was created.");
      }
    }
    await recordDeletion();
  }
};

// dist/runtime/native-list-deletion-baselines.js
var invalid7 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeListDeletionBaselineReader = class {
  Serialization;
  Integrity;
  constructor(Serialization, Integrity) {
    this.Serialization = Serialization;
    this.Integrity = Integrity;
  }
  IndexScopeHash(index) {
    const scope2 = { ...index, Notifications: [...mapNativeListSequence(index.Notifications, (item) => ({ ...nativeListObject(item), Type: 0, SendType: 0, Status: 0 }))] };
    return this.Integrity.Hash(this.Serialization.SerializeContextObjectIndexToElement(scope2));
  }
  async ExpandAsync(host, basis, targets, ct) {
    const indexJson = nativeListObject(nativeListObject(basis).AdditionalProperties).get("objectIndex");
    if (indexJson === void 0)
      invalid7("The fixed List object index is unavailable.");
    const index = this.Serialization.DeserializeContextObjectIndex(indexJson) ?? invalid7("The fixed List object index is invalid.");
    const fields = anyNativeListSequence(targets, (target2) => nativeListObject(target2).Kind === NativeDataListDeletionKind.Field), selected2 = (kind2, value) => anyNativeListSequence(targets, (target2) => nativeDataListDeletionTargetEquals(target2, { Kind: kind2, Id: value }));
    const triggerMappings = /* @__PURE__ */ new Set([...mapNativeListSequence(filterSequence(index.Notifications, (item) => selected2(NativeDataListDeletionKind.Notification, nativeListObject(item).NotificationId) && item.MappingId !== null), (item) => nativeListObject(item).MappingId)]);
    const required3 = {
      Views: index.Views,
      Forms: index.Forms,
      Notifications: [...filterSequence(index.Notifications, (item) => fields || selected2(NativeDataListDeletionKind.Notification, nativeListObject(item).NotificationId))],
      Workflows: [...filterSequence(index.Workflows, (item) => {
        let workflowId;
        return fields || triggerMappings.has(nativeListObject(item).MappingId) || (workflowId = item.WorkflowId) !== null && selected2(NativeDataListDeletionKind.Workflow, workflowId);
      })],
      PublicForms: [...filterSequence(index.PublicForms, (item) => fields || selected2(NativeDataListDeletionKind.PublicForm, nativeListObject(item).PublicFormId))]
    };
    return await this.ReadObjectsAsync(host, basis, required3, true, ct);
  }
  async ReadCurrentAsync(host, frozen, ct) {
    const info = await nativeListObject(host).GetListInfoAsync(nativeListObject(nativeListObject(frozen).ListInfo).ListId, ct) ?? invalid7("The target List is unavailable.");
    if (info.ListId !== nativeListObject(frozen.ListInfo).ListId)
      invalid7("The target List identity changed.");
    const fields = await host.GetFieldsAsync(info.ListId, ct) ?? invalid7("The target fields are unavailable.");
    const currentIndex = await host.ListObjectsAsync(info.ListId, ct) ?? invalid7("The current List object index is unavailable.");
    const fixedIndex = nativeListObject(frozen.AdditionalProperties).get("objectIndex");
    if (fixedIndex === void 0 || this.IndexScopeHash(currentIndex) !== this.IndexScopeHash(nativeListObject(this.Serialization.DeserializeContextObjectIndex(fixedIndex))))
      invalid7("The List object scope changed after deletion approval. Replan the current dependencies.");
    return await this.ReadCapturedObjectsAsync(host, { ...frozen, ListInfo: info, Fields: fields }, ct);
  }
  ReadCapturedObjectsAsync(host, frozen, ct) {
    const scope2 = {
      Views: [...mapNativeListSequence(nativeListObject(frozen).Layouts, (value) => {
        const view = nativeListObject(value);
        return { LayoutId: view.LayoutId, Title: view.Title, IsDefault: view.IsDefault, Url: null, Type: view.Type };
      })],
      Forms: [...mapNativeListSequence(frozen.Forms, (value) => ({ LayoutId: nativeListObject(value).LayoutId, Title: value.Title }))],
      Notifications: [...mapNativeListSequence(frozen.Notifications, (value) => {
        const notification = nativeListObject(value), category2 = notification.CategoryID;
        return {
          NotificationId: nativeListInvariantId(notification.ID),
          Title: notification.Title,
          MappingId: category2 !== null && category2 > 1n ? nativeListInvariantId(category2) : null,
          Type: 0,
          SendType: 0,
          Status: 0
        };
      })],
      Workflows: [...mapNativeListSequence(frozen.ListFlowMappings, (value) => ({ MappingId: nativeListInvariantId(nativeListObject(value).ID), WorkflowId: null, WorkflowKey: value.DefKey, Title: value.Title }))],
      PublicForms: [...mapNativeListSequence(frozen.PublicForms, (value) => ({ PublicFormId: nativeListInvariantId(nativeListObject(value).ID), Name: value.Name }))]
    };
    return this.ReadObjectsAsync(host, frozen, scope2, false, ct);
  }
  async ReadObjectsAsync(host, basis, scope2, reuseCaptured, ct) {
    const listId = nativeListObject(nativeListObject(basis).ListInfo).ListId;
    const views = reuseCaptured ? [...nativeListEnumerable(basis.Layouts)] : [], forms = reuseCaptured ? [...nativeListEnumerable(basis.Forms)] : [];
    let notifications = reuseCaptured ? [...nativeListEnumerable(basis.Notifications)] : [], workflows = reuseCaptured ? [...nativeListEnumerable(basis.Workflows)] : [];
    const mappings = reuseCaptured ? [...nativeListEnumerable(basis.ListFlowMappings)] : [], publicForms = reuseCaptured ? [...nativeListEnumerable(basis.PublicForms)] : [];
    for (const entry of filterSequence(nativeListObject(scope2).Views, (item) => allNativeListSequence(views, (view) => nativeListObject(view).LayoutId !== nativeListObject(item).LayoutId))) {
      const item = nativeListObject(entry), value = await nativeListObject(host).GetViewAsync(listId, item.LayoutId, ct);
      if ((value?.LayoutId ?? null) !== item.LayoutId)
        invalid7("List view identity changed or is unavailable.");
      views.push(value);
    }
    for (const entry of filterSequence(scope2.Forms, (item) => allNativeListSequence(forms, (form) => nativeListObject(form).LayoutId !== nativeListObject(item).LayoutId))) {
      const item = nativeListObject(entry), value = await nativeListObject(host).GetFormAsync(listId, item.LayoutId, ct);
      if ((value?.LayoutId ?? null) !== item.LayoutId)
        invalid7("List form identity changed or is unavailable.");
      forms.push(value);
    }
    for (const entry of filterSequence(scope2.Workflows, (item) => allNativeListSequence(mappings, (mapping) => nativeListInvariantId(nativeListObject(mapping).ID) !== nativeListObject(item).MappingId))) {
      const item = nativeListObject(entry), value = await nativeListObject(host).GetWorkflowBundleAsync(listId, item.MappingId, ct);
      let workflowKey, workflowId;
      if (value === null || nativeListInvariantId(nativeListObject(value.Mapping).ID) !== item.MappingId || nativeListObject(value.Workflow).Key !== nativeListObject(value.Mapping).DefKey || (workflowKey = item.WorkflowKey) !== null && nativeListObject(value.Mapping).DefKey !== workflowKey || (workflowId = item.WorkflowId) !== null && nativeListObject(value.Workflow).Id !== workflowId)
        invalid7("List Workflow identity changed or is unavailable.");
      mappings.push(value.Mapping);
      workflows.push(value.Workflow);
      for (const trigger of filterSequence(value.Triggers, (item2) => allNativeListSequence(notifications, (notification) => nativeListObject(notification).ID !== nativeListObject(item2).ID)))
        notifications.push(trigger);
    }
    for (const entry of filterSequence(scope2.Notifications, (item) => allNativeListSequence(notifications, (notification) => nativeListInvariantId(nativeListObject(notification).ID) !== nativeListObject(item).NotificationId))) {
      const item = nativeListObject(entry), value = await nativeListObject(host).GetNotificationAsync(listId, item.NotificationId, ct);
      if (value === null || nativeListInvariantId(value.ID) !== item.NotificationId)
        invalid7("List notification identity changed or is unavailable.");
      notifications.push(value);
    }
    for (const entry of filterSequence(scope2.PublicForms, (item) => allNativeListSequence(publicForms, (form) => nativeListInvariantId(nativeListObject(form).ID) !== nativeListObject(item).PublicFormId))) {
      const item = nativeListObject(entry), value = await nativeListObject(host).GetPublicFormAsync(listId, item.PublicFormId, ct);
      if (value === null || nativeListInvariantId(value.ID) !== item.PublicFormId)
        invalid7("List Public Form identity changed or is unavailable.");
      publicForms.push(value);
    }
    if (!reuseCaptured) {
      const notificationOrder = [...mapNativeListSequence(basis.Notifications, (value) => nativeListObject(value).ID)];
      const orderedNotifications = notifications.map((notification, index) => {
        const position = notificationOrder.indexOf(nativeListObject(notification).ID);
        return { notification, index, key: position >= 0 ? position : 2147483647 };
      });
      orderedNotifications.sort((left, right) => left.key - right.key || left.index - right.index);
      notifications = orderedNotifications.map((item) => item.notification);
      const workflowOrder = [...mapNativeListSequence(basis.Workflows, (value) => nativeListObject(value).Id)];
      const orderedWorkflows = workflows.map((workflow, index) => {
        const position = workflowOrder.indexOf(nativeListObject(workflow).Id);
        return { workflow, index, key: position >= 0 ? position : 2147483647 };
      });
      orderedWorkflows.sort((left, right) => left.key - right.key || left.index - right.index);
      workflows = orderedWorkflows.map((item) => item.workflow);
    }
    return { ...basis, Layouts: views, Forms: forms, Notifications: notifications, Workflows: workflows, ListFlowMappings: mappings, PublicForms: publicForms };
  }
};

// dist/runtime/native-field-batch-context.js
var NativeDataListFieldBatchAddAgentRequirements = class {
  ListId;
  ContextScope;
  constructor(ListId, ContextScope) {
    this.ListId = ListId;
    this.ContextScope = ContextScope;
  }
};
var NativeDataListFieldBatchAddAgentState = class _NativeDataListFieldBatchAddAgentState {
  DefinitionType;
  ListDefinition;
  AddedFieldIds;
  constructor(DefinitionType, values = {}) {
    this.DefinitionType = DefinitionType;
    const state2 = { ListDefinition: null, AddedFieldIds: [], ...values };
    this.ListDefinition = state2.ListDefinition;
    this.AddedFieldIds = state2.AddedFieldIds;
  }
  get Definition() {
    return this.ListDefinition === null ? null : new NativeJsonElement(this.DefinitionType.serialize(this.ListDefinition), { maxDepth: 224 });
  }
  WithDefinition(definition) {
    const value = readNativeDataListDefinition(definition.getRawText(), this.DefinitionType) ?? nativeExecutionStateError("Data List field-add definition must be a valid DataListDefinition object.");
    return new _NativeDataListFieldBatchAddAgentState(this.DefinitionType, { ListDefinition: value, AddedFieldIds: this.AddedFieldIds });
  }
};
var NativeDataListFieldBatchAddAgentContext = class _NativeDataListFieldBatchAddAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "datalist";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, Bindings.RequirementsType, Bindings.StateType, Bindings.JsonDomHashContext, Bindings.InstructionSerializer);
    this.Bindings = Bindings;
  }
  get AgentType() {
    return "DataListFieldBatchAddAgent";
  }
  static CreateRegistration(bindings) {
    return new NativeAgentContextRegistrationRuntime("DataListFieldBatchAddAgent", (execution, requirements2, state2) => new _NativeDataListFieldBatchAddAgentContext(execution, requirements2, state2, bindings), () => new NativeDataListFieldBatchAddAgentState(bindings.DefinitionType), {
      requirementsType: bindings.RequirementsType,
      stateType: bindings.StateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeDataListFieldBatchAddAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    const parent = nativeListObject(creation2).ParentContext;
    if (!(parent instanceof NativeChatAgentContext) || parent.AgentType !== "DataListFieldChatAgent")
      nativeChildArgument("DataListFieldBatchAddAgent must be delegated by its Data List field chat.", "creation");
    const listId = getRequiredCurrentListId(parent.Requirements.Context);
    const definition = this.ReadInitialDefinition(creation2.InitialDefinition, bindings.DefinitionType);
    if (nativeListObject(definition.ListInfo).ListId !== listId)
      nativeChildArgument("DataListFieldBatchAddAgent InitialDefinition does not match durable Context.currentListId.", "creation");
    const scoped = bindings.GetScopedRequirements(creation2.ParentContext.RequirementsObject), parentScope = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
    const scope2 = appendNativeContextFrames(appendNativeContextFrame(parentScope, createNativeContextFrame(this.FrameKind, listId, nativeDataListFieldBatchContextFrameValue({ ListInfo: definition.ListInfo, Fields: definition.Fields }))), creation2.AdditionalContextFrames);
    return new NativeDataListFieldBatchAddAgentRequirements(listId, scope2);
  }
  static ReadInitialDefinition(initialDefinition, definitionType) {
    if (initialDefinition === null)
      nativeChildArgument("DataListFieldBatchAddAgent requires an InitialDefinition containing listInfo and fields.", "initialDefinition");
    return readNativeDataListDefinition(initialDefinition.getRawText(), definitionType) ?? nativeChildArgument("DataListFieldBatchAddAgent InitialDefinition must be a valid DataListDefinition object.", "initialDefinition");
  }
};

// dist/runtime/native-shared-resource-context.js
var invalid8 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeSharedResourceContext = class {
  Store;
  TenantId;
  PlanId;
  Json;
  Query;
  constructor(Store, TenantId, PlanId, Json, Query) {
    this.Store = Store;
    this.TenantId = TenantId;
    this.PlanId = PlanId;
    this.Json = Json;
    this.Query = Query;
  }
  async ReadAsync(cancellationToken) {
    const plan2 = await this.Store.GetPlanAsync(this.TenantId, this.PlanId, cancellationToken) ?? invalid8("The shared resource execution Plan is unavailable.");
    return NativeSharedResourceData.Parse(plan2.SharedResourceData, this.Json);
  }
  async RegisterAsync(resources, cancellationToken) {
    new NativeSharedResourceData(this.Json, { Resources: resources }).Validate();
    if (nativeListObject(resources).length === 0)
      return;
    for (let retry2 = 0; retry2 < 4; retry2++) {
      const current = await this.ReadAsync(cancellationToken);
      const merged = this.Query.ToSharedResourceDictionaryOrdinal(current.Resources, (item) => nativeListObject(item).Ref);
      let changed = false;
      for (const resource of nativeListEnumerable(resources)) {
        const previous = merged.TryGetValue(nativeListObject(resource).Ref);
        if (previous.found) {
          if (nativeListObject(previous.value).Type !== nativeListObject(resource).Type || nativeListObject(previous.value).Id !== nativeListObject(resource).Id || !nativeApplicationScopeEquals(nativeListObject(previous.value).Scope, nativeListObject(resource).Scope))
            invalid8(`Shared resource reference '${nativeListObject(resource).Ref ?? ""}' conflicts with its persisted binding.`);
        } else {
          merged.Add(nativeListObject(resource).Ref, resource);
          changed = true;
        }
      }
      if (!changed)
        return;
      const updated = new NativeSharedResourceData(this.Json, { Version: this.Query.CheckedIncrementInt64(current.Version), Resources: [...merged.Values] });
      if (await this.Store.TryUpdateSharedResourcesAsync(this.TenantId, this.PlanId, updated.Serialize(), current.Version, cancellationToken))
        return;
    }
    invalid8("Shared resource registration conflicted repeatedly; retry without repeating the host save.");
  }
  async ResolveAsync(reference2, type3, scope2, cancellationToken) {
    const data3 = await this.ReadAsync(cancellationToken);
    const resource = this.Query.SingleOrDefault(data3.Resources, (item) => nativeListObject(item).Ref === reference2) ?? invalid8(`Shared resource '${reference2}' has not been registered.`);
    if (resource.Type !== type3 || !nativeApplicationScopeEquals(resource.Scope, scope2))
      invalid8(`Shared resource '${reference2}' has a different type or application scope.`);
    return resource;
  }
};

// dist/runtime/native-app-agent-context.js
var NativeAppAgentState = class {
  AppliedChildArtifacts;
  constructor(values = {}) {
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary({ kind: "string" }) : values.AppliedChildArtifacts;
  }
  get Definition() {
    return null;
  }
  WithDefinition(_definition) {
    throw new NativeChildRuntimeError("InvalidOperationException", "AppAgent is an orchestrator and does not own a definition.");
  }
};
var NativeAppAgentRequirements = class {
  PlanRef;
  TreeHash;
  Context;
  constructor(values = {}) {
    this.PlanRef = values.PlanRef === void 0 ? null : values.PlanRef;
    this.TreeHash = values.TreeHash === void 0 ? null : values.TreeHash;
    this.Context = values.Context === void 0 ? new NativeJsonDictionary({ kind: "json-element" }) : values.Context;
  }
};
function createNativeAppAgentRequirementsType(types2) {
  return {
    name: "AppAgentRequirements",
    is: (value) => value instanceof NativeAppAgentRequirements,
    serialize: (value) => writeNativeAppAgentRequirements(value, types2),
    deserialize: (json25) => {
      const value = readNativeAppAgentRequirements(json25, types2);
      return value === null ? null : new NativeAppAgentRequirements(value);
    }
  };
}
function createNativeAppAgentStateType(types2) {
  return {
    name: "AppAgentState",
    is: (value) => value instanceof NativeAppAgentState,
    serialize: (value) => writeNativeAppAgentState(value, types2),
    deserialize: (json25) => {
      const value = readNativeAppAgentState(json25, types2);
      return value === null ? null : new NativeAppAgentState(value);
    }
  };
}
var NativeAppAgentContext = class _NativeAppAgentContext extends NativeAgentContextRuntime {
  Bindings;
  AgentType = "AppAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, createNativeAppAgentRequirementsType(Bindings.JsonTypes), createNativeAppAgentStateType(Bindings.JsonTypes), Bindings.JsonDomHashContext, Bindings.InstructionSerializer);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("AppAgent", (execution, requirements2, state2) => new _NativeAppAgentContext(execution, requirements2, state2, bindings), NativeAppAgentState, {
      requirementsType: createNativeAppAgentRequirementsType(bindings.JsonTypes),
      stateType: createNativeAppAgentStateType(bindings.JsonTypes),
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (context) => bindings.IsAppAgentStateContext(context),
      rootRequirementsFactory: () => new NativeAppAgentRequirements(),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings.JsonTypes),
      artifactSource: NativeAgentArtifactSource.ModelResponse
    });
  }
  static CreateChildRequirements(creation2, types2) {
    const value = readNativeAppAgentRequirements(creation2.Task.TaskInput, types2);
    if (value === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Application execution input is missing.");
    return new NativeAppAgentRequirements(value);
  }
};

// dist/runtime/native-form-set-properties.js
function invalidData10(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function argument7(message2, parameter2) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter2 === void 0 ? "" : ` (Parameter '${parameter2}')`), null, parameter2 ?? null);
}
function source(values) {
  if (values === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return values;
}
function defaultElement(value, type3) {
  return new NativeJsonElement(serializeNativeJson(value, type3, "default"));
}
var codeIntentType = { kind: "object", name: "System.Object", members: [
  { name: "codeType", type: { kind: "string" } },
  { name: "requirement", type: { kind: "string" } },
  { name: "propertyPath", type: { kind: "string" } }
] };
var formulaIntentType = { kind: "object", name: "System.Object", members: [
  { name: "scope", type: { kind: "string" } },
  { name: "expectedValueType", type: { kind: "string" } },
  { name: "insertionContext", type: { kind: "object", name: "System.Object", members: [
    { name: "targetType", type: { kind: "string" } },
    { name: "targetPath", type: { kind: "string" } },
    { name: "instruction", type: { kind: "string" } }
  ] } },
  { name: "references", type: { kind: "array", clrArray: true, element: { kind: "object", name: "System.Object", members: [] } } }
] };
var codeInitialType = { kind: "object", name: "System.Object", members: [
  { name: "codeType", type: { kind: "string" } },
  { name: "language", type: { kind: "string" } },
  { name: "code", type: { kind: "string" } },
  { name: "documentVersion", type: { kind: "int32" } }
] };
var NativeFormSetPropertiesHandler = class _NativeFormSetPropertiesHandler {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async SetAsync(properties3, controlId = null, cancellationToken) {
    const changes = this.ParseChanges(properties3), normalizedControlId = controlId === null || isBuilderWhitespace(controlId) ? null : trimBuilderWhitespace(controlId);
    if (controlId !== null && normalizedControlId === null)
      argument7("controlId must be a non-empty control ID when provided.", "controlId");
    const definitionElement = NativeFormContextSupport.ReadDefinition(this.Bindings, normalizedControlId === null ? "setting Form properties" : `setting properties on Form control '${normalizedControlId}'`);
    const definition = NativeJsonDomNode.parse(definitionElement.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext)?.asObject() ?? invalidData10("Form definition must contain a JSON object.");
    if (normalizedControlId !== null)
      return await this.SetControlPropertiesAsync(definition, normalizedControlId, changes, cancellationToken);
    const schema = await NativeFormPropertySchema.LoadAsync(this.Bindings.ResourceCatalog, this.Bindings.AgentType, this.Bindings.Logger, this.Bindings.JsonDomHashContext, cancellationToken);
    const paths2 = /* @__PURE__ */ new Set(), agentChanges = [];
    for (let index = 0; index < changes.length; index++) {
      let change = changes[index];
      if (paths2.has(change.Path))
        argument7(`Duplicate form property path '${change.Path ?? ""}'.`);
      paths2.add(change.Path);
      const property = NativeFormPropertySchema.GetPropertyDefinition(schema, change.Path), padding = change.Value;
      if (this.Bindings.AgentType === "ListFormAgent" && ["/formAction/onLoad", "/formAction/onSubmit", "/formAction/onReject"].includes(change.Path ?? "") && padding != null) {
        if (padding.valueKind !== "String")
          return NativeToolExecutionResult.Reject("form_property_invalid", "Use a Form Action ID or an empty string to unbind.");
        const id3 = padding.getString(), actions3 = definition.get("actions");
        if (id3 && !(actions3 instanceof NativeJsonDomArray && [...actions3].some((action) => action instanceof NativeJsonDomObject && action.get("id")?.getValue(nativeJsonDomTypes.string) === id3)))
          return NativeToolExecutionResult.Reject("form_property_invalid", "Bind a saved Form-level Action ID from this Form.");
      }
      if (change.Path === "/formdef/attrs/container/padding" && padding?.valueKind === "Array") {
        let invalid69 = padding.getArrayLength() < 2 || padding.enumerateArray().next().value.valueKind !== "Null";
        if (!invalid69) {
          let slot2 = 0;
          for (const item of padding.enumerateArray())
            if (slot2++ > 0 && item.valueKind !== "Null" && item.valueKind !== "Object") {
              invalid69 = true;
              break;
            }
        }
        if (invalid69)
          return NativeToolExecutionResult.Reject("form_padding_invalid", 'Content padding uses device slots, for example [null,{"top":20,"right":20,"bottom":20,"left":20}]. Each slot must be null or an edge object, never a CSS shorthand array.');
      }
      if (property.get("allowDevice")?.getValue(nativeJsonDomTypes.boolean) === true && change.Value !== null && ["String", "Number", "True", "False"].includes(change.Value.valueKind)) {
        const scalar4 = change.Value, previous = NativeFormJsonPointer.Get(definition, change.Path, this.Bindings.CurrentCulture);
        let devices;
        if (previous instanceof NativeJsonDomObject) {
          const map = previous.deepClone().asObject();
          map.set("1", NativeJsonDomNode.parse(scalar4.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext));
          devices = map;
        } else {
          const array5 = previous instanceof NativeJsonDomArray ? previous.deepClone().asArray() : new NativeJsonDomArray(void 0, void 0, this.Bindings.JsonDomHashContext);
          while (array5.count < 2)
            array5.add(null);
          array5.setAt(1, NativeJsonDomNode.parse(scalar4.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext));
          devices = array5;
        }
        change = { ...change, Value: this.Bindings.SerializeDefaultNodeToElement(devices) };
        changes[index] = change;
      }
      if (change.Value !== null && !change.IsDirectFormula) {
        const issues = validateNativeWorkflowFormPropertyIssues(NativeJsonDomNode.parse(change.Value.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext), property, change.Path, this.Bindings.PropertyValidation);
        if (issues.length > 0)
          return NativeToolExecutionResult.Reject("form_property_invalid", issues.map((issue4) => `${issue4.Path}: ${issue4.Message}`).join("; "));
      }
      if (change.FormulaDirectSource !== null) {
        const agentType = NativeFormPropertySchema.GetAgentType({ ...change, Requirement: "direct formula source" }, property);
        if (agentType !== "WorkflowFormulaAgent")
          argument7(`Form property '${change.Path ?? ""}' is not a Formula property.`);
        try {
          const resolution = await this.Bindings.DirectFormulaResolver.ResolveAsync(change.FormulaDirectSource, cancellationToken);
          changes[index] = { ...change, Value: resolution.Expression, FormulaDirectSource: null, IsDirectFormula: true };
          continue;
        } catch (error2) {
          if (!(error2 instanceof NativeDirectFormulaBuildError))
            throw error2;
          return NativeToolExecutionResult.Reject(error2.Code, error2.message, error2.Details);
        }
      }
      if (change.Requirement !== null)
        agentChanges.push({ ...change, AgentType: NativeFormPropertySchema.GetAgentType(change, property) });
    }
    if (agentChanges.length === 0) {
      const updated = _NativeFormSetPropertiesHandler.ApplyStaticChanges(definition, changes, this.Bindings);
      await NativeFormContextSupport.SaveAsync(this.Bindings, updated, cancellationToken);
      return new NativeToolExecutionResult({
        paths: changes.map((change) => change.Path),
        controlId: null,
        formulasApplied: changes.filter((change) => change.IsDirectFormula).length,
        directFormulasApplied: changes.filter((change) => change.IsDirectFormula).length
      });
    }
    const requests = agentChanges.map((change) => nativeChildAgentRequest({
      AgentType: change.AgentType,
      UserMessage: (change.AgentType === "WorkflowFormulaAgent" ? this.BuildFormulaIntent(change) : this.BuildCodeIntent(change)).getRawText(),
      DisplayTitle: change.AgentType === "WorkflowFormulaAgent" ? "Configure form property formula" : "Build form property custom code",
      TargetObjectKey: change.Path,
      AdditionalContextFrames: [createNativeContextFrame(change.AgentType === "WorkflowFormulaAgent" ? "formula" : "custom-code", change.Path)],
      InitialDefinition: this.BuildInitialDefinition(change, definition)
    }));
    const sequence2 = await createNativeChildAgentSequence(this.Bindings.ChildFactory, requests, cancellationToken);
    const state2 = { Changes: changes.map((change) => agentChanges.find((agent2) => agent2.Path === change.Path) ?? change) };
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, state2, this.Bindings.ToolResultSerializer);
  }
  async SetControlPropertiesAsync(definition, controlId, changes, cancellationToken) {
    const location = NativeFormControlMutationSupport.Find(definition, controlId);
    if (location === void 0)
      return NativeToolExecutionResult.Reject("control_not_found", `Form control '${controlId}' was not found.`, { controlId });
    const requirementChanges = changes.filter((change) => change.Requirement !== null || change.FormulaDirectSource !== null);
    if (requirementChanges.length > 0)
      return NativeToolExecutionResult.Reject("control_property_requirement_unsupported", "Control properties accept only value. Use the dedicated control formula or code Tool for Agent-backed control behavior.", { controlId, paths: requirementChanges.map((change) => change.Path) });
    const control = nativeFormDomNode(location.control).asObject(), controlType = control.get("type")?.getValue(nativeJsonDomTypes.string) ?? invalidData10(`Form control '${controlId}' must contain a non-empty type.`);
    const isTogglePanel = controlType === "toggle-panel";
    if (isTogglePanel && nativeFormDomNode(location.parent)?.get("type")?.getValue(nativeJsonDomTypes.string) !== "toggle")
      return NativeToolExecutionResult.Reject("toggle_panel_parent_invalid", "A toggle-panel must belong to a toggle control.");
    const panelChanges = isTogglePanel ? changes.filter((change) => change.Path !== "/attrs/active-default") : [...changes];
    const parentChanges = isTogglePanel ? changes.filter((change) => change.Path === "/attrs/active-default") : [];
    const support = new NativeFormControlBuildSupport(this.Bindings), contract4 = isTogglePanel ? await support.LoadTogglePanelControlToolContractAsync(cancellationToken) : await support.LoadControlToolContractAsync(controlType, cancellationToken, true);
    const structuralPaths = [...new Set(changes.map((change) => change.Path).filter((path2) => ["/id", "/type", "/children"].includes(path2) || nativeListObject(path2).startsWith("/children/")))];
    if (structuralPaths.length > 0)
      return NativeToolExecutionResult.Reject("control_property_structural", "Control identity and children must be changed with the dedicated structural Tools.", { controlId, paths: structuralPaths });
    const updatedDefinition = definition.deepClone().asObject(), found = NativeFormControlMutationSupport.Find(updatedDefinition, controlId);
    const updatedControl = nativeFormDomNode(found?.control)?.asObject() ?? invalidData10(`Form control '${controlId}' was not found after cloning the Form definition.`);
    try {
      if (controlType === "table")
        updatedControl.set("attrs", prepareNativeLegacyFormControlForEdit(updatedControl, this.Bindings.Legacy).get("attrs")?.deepClone() ?? null);
      if (panelChanges.length > 0)
        this.ApplyControlChanges(updatedControl, panelChanges, contract4);
      const lookupAttrs = nativeLookupControlAttrs(updatedControl);
      if (lookupAttrs !== null) {
        const changed = /* @__PURE__ */ new Set(), lists = this.Bindings.HostServices?.DataLists ?? null;
        for (const change of panelChanges) {
          const parts = NativeFormJsonPointer.Parse(nativeListObject(change.Path));
          if (parts[0] !== "attrs")
            continue;
          if (parts.length === 1) {
            for (const [key2] of lookupAttrs)
              changed.add(key2);
            break;
          }
          changed.add(parts[1]);
        }
        await resolveNativeLookupControlSourceFields(lists, lookupAttrs, changed, cancellationToken);
        const current = this.Bindings.AgentContext.Current;
        if (controlType === "lookup-list" && ["addition-list", "addition", "listid"].some((key2) => changed.has(key2)) && current instanceof NativeWorkflowFormAgentContext) {
          const frame2 = [...current.Requirements.ContextScope?.Frames ?? []].reverse().find((item) => item?.Kind === "workflow");
          const variables = frame2 ? this.Bindings.ContextOperations.GetWorkflowFrameData(frame2)?.Variables ?? null : null;
          const issues = await validateNativeLookupListBindings([updatedControl], variables, lists, cancellationToken);
          if (issues.length > 0)
            return NativeToolExecutionResult.Reject("control_property_invalid", issues.map((issue4) => issue4.Message).join(" | "), { controlId, issues });
        }
      }
      if (parentChanges.length > 0) {
        const updatedLocation = NativeFormControlMutationSupport.Find(updatedDefinition, controlId) ?? invalidData10(`Form control '${controlId}' was not found after cloning the Form definition.`);
        const updatedParent = nativeFormDomNode(updatedLocation.parent)?.asObject() ?? invalidData10("A toggle-panel must belong to a toggle control.");
        const toggleContract = await support.LoadControlToolContractAsync("toggle", cancellationToken, true);
        this.ApplyControlChanges(updatedParent, parentChanges, toggleContract);
      }
    } catch (error2) {
      if (!(error2 instanceof NativeLookupControlFieldError) && !this.Bindings.IsArgumentException(error2) && !this.Bindings.IsInvalidDataException(error2))
        throw error2;
      return NativeToolExecutionResult.Reject("control_property_invalid", error2.message, { controlId, controlType });
    }
    await NativeFormContextSupport.SaveAsync(this.Bindings, updatedDefinition, cancellationToken);
    return new NativeToolExecutionResult({ paths: changes.map((change) => change.Path), controlId, formulasApplied: 0 });
  }
  ApplyControlChanges(control, changes, contract4) {
    const entryType = { kind: "object", name: "System.Object", members: [
      { name: "path", type: { kind: "string" } },
      { name: "value", type: { kind: "json-element" } }
    ] };
    const values = changes.map((change) => {
      if (change.Value === null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Nullable object must have a value.");
      return { path: change.Path, value: change.Value };
    });
    const overrides = new NativeJsonElement(serializeNativeJson(values, { kind: "array", element: entryType, collection: "System.Collections.Generic.IEnumerable`1" }, "default"));
    applyNativeControlToolOverrides(control, overrides, contract4, false, false, this.Bindings.CurrentCulture, this.Bindings.ControlNormalization, this.Bindings.JsonDomHashContext);
  }
  static ApplyStaticChanges(definition, changes, bindings) {
    const updated = nativeListObject(definition).deepClone().asObject();
    for (const change of source(changes))
      if (nativeListObject(change).Value !== null)
        this.ApplyStaticChange(updated, change, bindings);
    return updated;
  }
  static ApplyStaticChange(definition, change, bindings) {
    const value = change.Value;
    if (value === null)
      throw new NativeChildRuntimeError("InvalidOperationException", `Static Form property '${change.Path ?? ""}' has no value.`);
    if (change.Path === "/title") {
      const title = value.getString();
      definition.set("title", NativeJsonDomValue.create(title, nativeJsonDomTypes.string, void 0, bindings.JsonDomHashContext));
      resolveNativeFormRoot(definition).set("title", NativeJsonDomValue.create(title, nativeJsonDomTypes.string, void 0, bindings.JsonDomHashContext));
    } else
      NativeFormJsonPointer.SetElement(definition, change.Path, value, bindings.JsonDomHashContext);
  }
  BuildFormulaIntent(change) {
    const intent = defaultElement({
      scope: "form",
      expectedValueType: "inferred-from-requirement",
      insertionContext: { targetType: "workflowFormProperty", targetPath: change.Path, instruction: change.Requirement },
      references: []
    }, formulaIntentType);
    parseNativeWorkflowFormulaIntent(intent);
    return intent;
  }
  BuildCodeIntent(change) {
    return defaultElement({ codeType: "component", requirement: change.Requirement, propertyPath: change.Path }, codeIntentType);
  }
  BuildInitialDefinition(change, definition) {
    const existing = NativeFormJsonPointer.Get(definition, change.Path, this.Bindings.CurrentCulture);
    if (change.AgentType === "FrontendCustomCodeAgent") {
      const text26 = existing instanceof NativeJsonDomValue ? existing.tryGetValue(nativeJsonDomTypes.string) : null;
      return new NativeJsonElement(serializeNativeJson({ codeType: "component", language: "typescriptreact", code: text26?.success ? text26.value ?? "" : "", documentVersion: 0 }, codeInitialType, "context"), { maxDepth: 224 });
    }
    if (existing === null)
      return null;
    const formula = new NativeJsonElement(existing.toJsonString("context"), { maxDepth: 224 });
    return formula.valueKind === "Array" && formula.getArrayLength() > 0 ? formula : null;
  }
  static SaveAsync = NativeFormContextSupport.SaveAsync;
  ParseChanges(properties3) {
    if (properties3.valueKind !== "Array" || properties3.getArrayLength() === 0)
      argument7("properties must be a non-empty JSON array.", "properties");
    const changes = [];
    for (const item of properties3.enumerateArray()) {
      const path2 = item.valueKind === "Object" ? item.tryGetProperty("path") : void 0;
      const pathText = path2?.valueKind === "String" ? path2.getString() : null;
      if (pathText === null || isBuilderWhitespace(pathText))
        argument7("Each form property must specify a non-empty path and either value or requirement.", "properties");
      const value = item.tryGetProperty("value"), hasValue = value !== void 0;
      const requirement = item.tryGetProperty("requirement"), hasRequirement = requirement?.valueKind === "String" && !isBuilderWhitespace(requirement.getString());
      const direct2 = item.tryGetProperty("formulaDirectSource"), hasDirect = direct2?.valueKind === "Object";
      if (Number(hasValue) + Number(hasRequirement) + Number(hasDirect) !== 1)
        argument7("Each form property must specify exactly one of value, a non-empty requirement, or formulaDirectSource.", "properties");
      changes.push({
        Path: path2.getString(),
        Value: hasValue ? value.clone() : null,
        Requirement: hasRequirement ? trimBuilderWhitespace(requirement.getString()) : null,
        AgentType: null,
        FormulaDirectSource: hasDirect ? direct2.clone() : null,
        IsDirectFormula: false
      });
    }
    return changes;
  }
};
var NativeFormSetPropertiesContinuation = class {
  Bindings;
  AgentContext;
  constructor(Bindings) {
    this.Bindings = Bindings;
    this.AgentContext = Bindings.AgentContext;
  }
  async ResumeAsync(context, cancellationToken) {
    const state2 = readNativeFormPropertyContinuationState(context.ContinuationState) ?? invalidData10("Form property continuation state is invalid.");
    const agentChanges = source(state2.Changes).filter((change) => nativeListObject(change).AgentType !== null);
    if (nativeListObject(context.ChildResults).length !== agentChanges.length)
      return NativeToolExecutionResult.Reject("form_property_agent_result_invalid", `Form property update expected ${agentChanges.length} specialist Agent results but received ${nativeListObject(context.ChildResults).length}.`);
    const definitionElement = NativeFormContextSupport.ReadDefinition({
      AgentContext: this.AgentContext,
      StateFromObject: (value) => this.Bindings.StateFromObject(value)
    }, "applying Agent-backed properties");
    const definition = NativeJsonDomNode.parse(definitionElement.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext)?.asObject() ?? invalidData10("Form definition must contain a JSON object.");
    const updated = NativeFormSetPropertiesHandler.ApplyStaticChanges(definition, state2.Changes, this.Bindings);
    for (let index = 0; index < agentChanges.length; index++) {
      const child3 = nativeListObject(context.ChildResults[index]), change = nativeListObject(agentChanges[index]);
      if (!child3.IsSuccessful || child3.Artifact === null)
        return NativeToolExecutionResult.Reject("form_property_agent_failed", child3.ErrorMessage ?? "The specialist Agent did not produce a completed property value.", { childRunId: nativeListObject(child3.Task).RunId, ErrorCode: child3.ErrorCode });
      if (change.AgentType === "WorkflowFormulaAgent") {
        if (nativeListObject(child3.Artifact).ArtifactType !== "workflow-formula-expression")
          return NativeToolExecutionResult.Reject("form_property_formula_artifact_invalid", "Form property formula continuation expected a workflow-formula-expression Artifact.", { childRunId: nativeListObject(child3.Task).RunId, ArtifactType: nativeListObject(child3.Artifact).ArtifactType });
        const document = new NativeJsonDocument(nativeListObject(child3.Artifact).Content);
        try {
          const expression = document.rootElement.clone();
          if (expression.valueKind !== "Array" || expression.getArrayLength() === 0)
            return NativeToolExecutionResult.Reject("form_property_formula_artifact_invalid", "WorkflowFormulaAgent returned an empty or invalid expression Artifact.", { childRunId: nativeListObject(child3.Task).RunId, path: change.Path });
          NativeFormJsonPointer.SetElement(updated, change.Path, expression, this.Bindings.JsonDomHashContext);
        } finally {
          document.dispose();
        }
      } else if (change.AgentType === "FrontendCustomCodeAgent") {
        if (nativeListObject(child3.Artifact).ArtifactType !== "frontend-custom-code")
          return NativeToolExecutionResult.Reject("form_property_code_artifact_invalid", "Form property code continuation expected a frontend-custom-code Artifact.", { childRunId: nativeListObject(child3.Task).RunId, ArtifactType: nativeListObject(child3.Artifact).ArtifactType });
        const artifact = NativeJsonDomNode.parse(nativeListObject(child3.Artifact).Content, void 0, {}, this.Bindings.JsonDomHashContext)?.asObject() ?? invalidData10("FrontendCustomCodeAgent artifact must be a JSON object.");
        const value = artifact.get("code"), text26 = value instanceof NativeJsonDomValue ? value.tryGetValue(nativeJsonDomTypes.string) : null;
        const code = text26?.success && typeof text26.value === "string" && !isBuilderWhitespace(text26.value) ? text26.value : invalidData10("FrontendCustomCodeAgent artifact must contain non-empty code.");
        NativeFormJsonPointer.SetElement(updated, change.Path, new NativeJsonElement(serializeNativeJson(code, { kind: "string" }, "default")), this.Bindings.JsonDomHashContext);
      } else
        invalidData10(`Unsupported Form property Agent '${change.AgentType ?? ""}'.`);
    }
    await this.AgentContext.SetDefinitionAsync(this.Bindings.SerializeDefaultNodeToElement(updated), cancellationToken);
    return new NativeToolExecutionResult({
      paths: source(state2.Changes).map((change) => nativeListObject(change).Path),
      formulasApplied: agentChanges.filter((change) => nativeListObject(change).AgentType === "WorkflowFormulaAgent").length + source(state2.Changes).filter((change) => nativeListObject(change).IsDirectFormula).length,
      directFormulasApplied: source(state2.Changes).filter((change) => nativeListObject(change).IsDirectFormula).length,
      codeApplied: agentChanges.filter((change) => nativeListObject(change).AgentType === "FrontendCustomCodeAgent").length
    });
  }
};
var nativeFormSetPropertiesParameters = [
  { Name: "properties", ClrType: "System.Text.Json.JsonElement", Description: "Schema-backed properties. Each item contains path plus exactly one of value or requirement. Paths are Form-relative when controlId is omitted and control-relative when controlId is provided.", Optional: false },
  { Name: "controlId", ClrType: "System.String", Description: "Optional existing Form control ID. Omit to modify Form properties; provide it to modify the matched control.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeFormSetPropertiesTool = class _NativeFormSetPropertiesTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_set_properties";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormSetPropertiesTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Form or Control Properties";
  }
  get Description() {
    return nativeFormSetPropertiesDescription;
  }
  get InputSchemaJson() {
    return nativeFormSetPropertiesInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["controlId", "properties"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(new NativeFormSetPropertiesHandler(this.bindings.GetExecutionBindings(context)), nativeFormSetPropertiesParameters);
  }
  CreateContinuationHandler(context) {
    return this.bindings.MaterializeContinuation(new NativeFormSetPropertiesContinuation(this.bindings.GetExecutionBindings(context)));
  }
};
var nativeFormSetPropertiesInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["properties"],\n  "properties": {\n    "controlId": {\n      "type": "string",\n      "minLength": 1,\n      "description": "Optional existing Form control ID. Omit to modify Form-level properties; provide it to modify paths relative to the matched control."\n    },\n    "properties": {\n      "type": "array",\n      "minItems": 1,\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "properties": {\n          "path": { "type": "string", "minLength": 1 },\n          "value": {\n            "description": "Fixed value for a schema-backed property. Do not provide value for a property marked isFormula or isCode; provide requirement instead."\n          },\n          "requirement": {\n            "type": "string",\n            "minLength": 1,\n            "maxLength": 20000,\n            "description": "Natural-language requirement for a Schema property marked isFormula or isCode. The Tool delegates it to the corresponding specialist Agent."\n          },\n          "formulaDirectSource": {\n            "type": "object",\n            "additionalProperties": false,\n            "required": ["kind"],\n            "description": "Use only for a Schema property marked isFormula when the entire value is one literal, Workflow variable, Workflow list variable, temporary variable, filter variable, or List field.",\n            "properties": {\n              "kind": { "type": "string", "enum": ["string","number","boolean","empty","workflowVariable","workflowListVariable","temporaryVariable","filterVariable","listField"] },\n              "value": {},\n              "id": { "type": "string", "minLength": 1 },\n              "fieldId": { "type": "string", "minLength": 1 }\n            }\n          }\n        },\n        "oneOf": [\n          {\n            "required": ["path", "value"],\n            "not": { "required": ["requirement"] }\n          },\n          {\n            "required": ["path", "requirement"],\n            "not": { "anyOf": [{ "required": ["value"] }, { "required": ["formulaDirectSource"] }] }\n          },\n          {\n            "required": ["path", "formulaDirectSource"],\n            "not": { "anyOf": [{ "required": ["value"] }, { "required": ["requirement"] }] }\n          }\n        ]\n      }\n    }\n  },\n  "allOf": [\n    {\n      "if": { "required": ["controlId"] },\n      "then": {\n        "properties": {\n          "properties": {\n            "items": { "not": { "anyOf": [{ "required": ["requirement"] }, { "required": ["formulaDirectSource"] }] } }\n          }\n        }\n      }\n    }\n  ]\n}';
var nativeFormSetPropertiesDescription = "Set schema-backed properties on the current Form or on a specific Form control. Omit controlId to modify Form properties; provide controlId to find that control by ID and modify its control-relative property paths. Form properties may use value, formulaDirectSource for one complete supported Formula source, or a formula/custom-code requirement; control properties accept only value and must use paths supported by the control type Schema. Use form_get_schema for Form paths and the control type Schema for control paths. Structural fields such as id, type, and children cannot be changed by this Tool.";
export { NativeChatAgentContext, validateNativeDashboardDelegationDefinition, getNativeDashboardDelegationSummary, NativeListObjectWriteSession, NativeAppAgentRequirements, nativeDesignerExceptionMatches, tryGetNativeListObjectWriteValue, copyNativeListObjectWriteDictionary, mergeNativeListWorkflowBundle, mergeNativeListChild, NativeWorkflowDesignerChatRequirements, NativeDesignerChatScopeSupport, NativeWorkflowDesignerScope, NativeDomainDesignerChatContext, NativeDesignerChatState, NativeScopedDesignerDraftDomain, NativeDomainDesignerEditTool, NativeDomainDesignerOperation, nativeDesignerDefaultMaxInputBytes, createNativeDesignerWorkflowFrame, NativeDesignerChatRequirements, createNativeDesignerChatRequirements, createNativeDesignerChatRequirementsForAgent, NativeDesignerDraftDomain, NativeFormAddSectionHandler, NativeFormAddSectionContinuation, nativeFormAddSectionParameters, NativeFormAddSectionTool, nativeFormAddSectionDescription, nativeFormAddSectionInputSchemaJson, nativeListReplacementText, isNativeListReplacementColumn, containsNativeListReplacementControl, NativeListFieldReplacementSupport, NativeDashboardDesignerScope, nativeDashboardDesignerScopeType, NativeDashboardDesignerChatAgentContext, createNativeDashboardDesignerChatContextType, NativeDashboardDesignerDomain, NativeDashboardDesignerEditTool, NativeFormPropertySchema, createNativeFormGetSchemaHandler, createNativeFormGetPropertiesHandler, nativeFormGetSchemaParameters, nativeFormGetPropertiesParameters, NativeFormGetSchemaTool, NativeFormGetPropertiesTool, nativeFormGetPropertiesInputSchemaJson, NativeListDefinitionDeletion, NativeListDeletionBaselineReader, NativeDataListFieldBatchAddAgentRequirements, NativeDataListFieldBatchAddAgentState, NativeDataListFieldBatchAddAgentContext, NativeSharedResourceContext, NativeAppAgentState, createNativeAppAgentRequirementsType, createNativeAppAgentStateType, NativeAppAgentContext, NativeFormSetPropertiesHandler, NativeFormSetPropertiesContinuation, nativeFormSetPropertiesParameters, NativeFormSetPropertiesTool, nativeFormSetPropertiesInputSchemaJson, nativeFormSetPropertiesDescription };
