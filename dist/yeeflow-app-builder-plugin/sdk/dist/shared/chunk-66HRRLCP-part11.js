import "./chunk-66HRRLCP-part10.js";
import { nativeAIJsonStorageOptions, NativeJsonElement, serializeNativeJson, NativeToolExecutionStatus, NativeToolRecoveryWait, NativeToolExecutionErrorValue, NativeChildAgentSequence, NativeChildRuntimeError, NativeToolChildAgentWaitItem, NativeToolChildAgentWait, isBuilderWhitespace, trimBuilderWhitespace, nativeContextScopeChainJsonType, nativeWorkflowNodeConsumedVariableJsonType, emptyNativeContextScope, deserializeNativeJson, nativeWorkflowNodeStateJsonType, NativeJsonDictionary, initializeNativeWorkflowNodeState, buildNativeWorkflowNodeModelState, buildNativeWorkflowNodeReferences, nativeWorkflowNodeReferencesJsonType, resolveNativeWorkflowDelegatedIntent, resolveNativeWorkflowNodeRequest, resolveNativeWorkflowNodeConsumedVariables, requireNativeWorkflowNodeRequest, NativeAgentArtifactSource, NativeJsonParseError, NativeJsonSerializerError, NativeJsonDomObject, NativeJsonDomNode, NativeJsonDomValue, NativeJsonValueError, NativeJsonDomArray, requireNativeWorkflowNodeReference, parseNativeWorkflowNodeGraph, findNativeWorkflowNodeGraphElement, resolveNativeWorkflowNodeExpressionOwner, nativeJsonDomTypes, isNativeWorkflowTaskAssignmentExpressionPath, formatNativeWorkflowTaskAssignmentTitle, nativeListObject, readNativeWorkflowNodeBuildContract, materializeNativeWorkflowGuidFieldsAtPath, getNativeWorkflowDelayLimitRejection, NativeJsonDocument, filterSequence, mapNativeListSequence, readNativeWorkflowNodeStencil, findNativeWorkflowDirectTaskOutcomeRoutingErrors, NativeWorkflowNodeLayoutFlowTopology, NativeWorkflowNodeLayoutGateways, NativeWorkflowNodeLayoutWrapping, NativeWorkflowNodeLayoutRejection, NativeWorkflowNodeLayoutOverlays, NativeWorkflowNodeLayoutGatewayRouting, NativeWorkflowNodeLayoutObstacleRouting, NativeWorkflowNodeLayoutReverseRouting, anyNativeListSequence, nativeWorkflowLayoutAliasOf, nativeWorkflowDefaultNodeHeight, nativeWorkflowNodeHeight, setNativeWorkflowNodeLayoutCoordinate, concatNativeListSequence, NativeWorkflowStructuredGatewayMergeRegion, nativeWorkflowNodeCenterX, nativeWorkflowNodeCenterY, nativeWorkflowNodeWidth, nativeListEnumerable, nativeWorkflowNodeTop, materializeNativeWorkflowGuidFields, requireValue, NativeWorkflowWrappedLevelSlot, NativeWorkflowAlignedRouteOrientation, assertJson, NativeJsonDomHashContext, workflowExpressionHtmlEncode, workflowGraphElements, requireFixedResource, tryReadNativeJsonDecimal, normalizeWorkflowAgentInputs, deepFreeze, object, parseMcpBody, normalizedScopes, WORKFLOW_RESOURCE_PATHS, scopeAllows, WORKFLOW_VARIABLE_SCHEMA, initializeWorkflowDefinition, WorkflowFormulaValidator, evaluateWorkflowFormulaSubmission, isNativeHost, matchesMcpEndpoint, exact, sha256, prepareApprovalWorkflowDefinition, prepareApprovalWorkflow, prepareApprovalWorkflowUpdate, validateResourceContents, SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS, SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS, validateScheduledWorkflowResources, validateScheduledWorkflowConstructionResources, ProtocolError, prepareScheduledWorkflow, prepareScheduledWorkflowUpdate, SCHEDULED_WORKFLOW_DRAFT_REQUIREMENTS, validateScheduledWorkflowDraftResources, LIST_WORKFLOW_RESOURCE_PATHS, requireFixedResources, prepareListWorkflowBundle, prepareListWorkflowBundleUpdate, rebuildListWorkflowBundleCreate, decodePublicForm, registeredTool } from "./chunk-66HRRLCP-part0.js";
import { nativeChildConfigurationError, designerReceiptHash, nativeChildRequired, nativeChildNotNull, nativeChildArgument, NativeAgentContextRuntime, createNativeContextFrame, createNativeWorkflowAgentScopeProducer, appendNativeContextFrames, appendNativeContextFrame, NativeWorkflowAgentContext, createNativeRootWorkflowScope, NativeAgentContextRegistrationRuntime, nativeContextFrameData, nativeExecutionStateError, randomBytes, randomUUID8, normalizeApprovalDraft } from "./chunk-66HRRLCP-part10.js";
import { decodeStandaloneWorkflowHtml, native_workflow_generated_default, hasOwnedWorkflowNodeRunValidation, prepareNativeApprovalCreate, workflowNodeRunValidation, workflowPrincipalFromCurrentUser, readNativeApprovalBaseline, editApprovalVariables, finalizeStandaloneWorkflowNodes, captureWorkflowNodeContext, workflowNodeContextSnapshot, encodeApprovalDraftEdit, validateNativeApprovalDefinition, workflowNodeFinalizedContext, prepareNativeApprovalRename, workflowNativeFactsHash, workflowPrincipalFromReads, validateStandaloneWorkflowListMappings, assertWorkflowNodeContextDefinition, assertWorkflowNodeContextResourceSource, restoreWorkflowNodeContext, native_bundle_generated_default } from "./chunk-66HRRLCP-part3.js";
import { openCurrentResourceAuthority, native_scheduled_workflow_generated_default, captureCatalogLock, validateScheduledCreateReads, prepareNativeScheduledRename, scheduledNativeContractHash, prepareNativeScheduledCreate, prepareNativeScheduledCarrierRename, prepareScheduledDraftEdit, scheduledConstructionFactsHash } from "./chunk-66HRRLCP-part2.js";
import { readWorkflowFormulaResources, readCompleteWorkflowResources, readStandaloneApprovalWorkflowResources } from "./chunk-66HRRLCP-part9.js";
import { checkConnection, same23, checkIdentity, currentAttempt, requireListTarget, privateDirectory, LocalWriter, readPrivate, errorCode, asJson2, atomicReplace } from "./chunk-66HRRLCP-part7.js";
import { captureAppPluginPublication, bindListWorkflowTriggerFields, prepareNativeListWorkflowCreate, projectNativeListWorkflowBaseline, prepareNativeListWorkflowTitleUpdate, listWorkflowNativeFactsHash, validateListWorkflowCreateReads, restoreResourceSnapshot } from "./chunk-66HRRLCP-part4.js";
import { contentHash } from "./chunk-66HRRLCP-part1.js";


// dist/runtime/native-tool-execution-result.js
var storagePolicy = nativeAIJsonStorageOptions;
var emptyContinuationType = { kind: "object", name: "System.Object", members: [] };
function serializeStorage(value, host) {
  if (value === void 0)
    throw new TypeError("An actual CLR continuation value cannot be undefined.");
  if (value === null)
    return new NativeJsonElement(serializeNativeJson(null, { kind: "json-element", nullable: true }, storagePolicy), { maxDepth: 224 });
  const serializer = host ?? nativeChildConfigurationError("The original AIJsonSerializer Storage-options CLR continuation serializer is required for this runtime type.");
  return serializer.SerializeStorageToElement(value);
}
var NativeDesignerClientToolInvocation = class {
  ToolName;
  Arguments;
  ContinuationState;
  InternalCallKey;
  RequiredFollowupCalls;
  constructor(ToolName, Arguments, ContinuationState = null, InternalCallKey = null, RequiredFollowupCalls = 0) {
    this.ToolName = ToolName;
    this.Arguments = Arguments;
    this.ContinuationState = ContinuationState;
    this.InternalCallKey = InternalCallKey;
    this.RequiredFollowupCalls = RequiredFollowupCalls;
  }
  ResolveCallId(outerCallId) {
    if (this.ContinuationState === null)
      return outerCallId;
    const type3 = { kind: "object", name: "System.Object", members: [
      { name: "key", type: { kind: "string", nullable: true } },
      { name: "ToolName", type: { kind: "string" } },
      { name: "Arguments", type: { kind: "json-element" } },
      { name: "state", type: { kind: "json-element", nullable: true } }
    ] };
    const identity2 = { key: this.InternalCallKey, ToolName: this.ToolName, Arguments: this.Arguments, state: this.ContinuationState };
    const element7 = new NativeJsonElement(serializeNativeJson(identity2, type3, "default"));
    return (outerCallId ?? "") + ":designer:" + designerReceiptHash(element7);
  }
};
var NativeToolExecutionResult = class _NativeToolExecutionResult {
  Content;
  StructData;
  Status;
  Confirmation;
  Error;
  CompletesAgent;
  Summary;
  constructor(Content, StructData = null, Status = NativeToolExecutionStatus.Completed, Confirmation = null, Error2 = null, CompletesAgent = false, Summary = null) {
    this.Content = Content;
    this.StructData = StructData;
    this.Status = Status;
    this.Confirmation = Confirmation;
    this.Error = Error2;
    this.CompletesAgent = CompletesAgent;
    this.Summary = Summary;
  }
  static WaitForDesignerClient(toolName, args, continuationState, internalCallKey = null, requiredFollowupCalls = 0, host) {
    const argumentsClone = args.clone();
    const invocation = arguments.length === 2 ? new NativeDesignerClientToolInvocation(toolName, argumentsClone) : new NativeDesignerClientToolInvocation(toolName, argumentsClone, serializeStorage(continuationState, host), internalCallKey, requiredFollowupCalls);
    return new _NativeToolExecutionResult(null, invocation, NativeToolExecutionStatus.AwaitingExternalJob);
  }
  static Ok(content = null, structData = null) {
    return new _NativeToolExecutionResult(content, structData);
  }
  static WaitForUserInput(request) {
    return new _NativeToolExecutionResult(null, request, NativeToolExecutionStatus.AwaitingUserInput);
  }
  static WaitForRecovery(continuationState, host) {
    const wait2 = new NativeToolRecoveryWait(serializeStorage(continuationState, host));
    return new _NativeToolExecutionResult(null, wait2, NativeToolExecutionStatus.AwaitingRecovery);
  }
  static CompleteAgent(summary, content = null, structData = null) {
    nativeChildRequired(summary, "summary");
    return new _NativeToolExecutionResult(content, structData, NativeToolExecutionStatus.Completed, null, null, true, summary);
  }
  static Reject(code, message2, details = null) {
    nativeChildRequired(code, "code");
    nativeChildRequired(message2, "message");
    const error2 = new NativeToolExecutionErrorValue(code, message2, details);
    return new _NativeToolExecutionResult({ success: false, error: error2 }, null, NativeToolExecutionStatus.Rejected, null, error2);
  }
  static FailAgent(code, message2, details = null) {
    nativeChildRequired(code, "code");
    nativeChildRequired(message2, "message");
    const error2 = new NativeToolExecutionErrorValue(code, message2, details);
    return new _NativeToolExecutionResult({ outcome: "error", summary: message2, data: error2 }, null, NativeToolExecutionStatus.Failed, null, error2, false, message2);
  }
  /** Explicit code-side selection of the original IReadOnlyList<long> overload, including null's LINQ guard. */
  static WaitForChildRunIds(childRunIds, continuationState = null, host) {
    return _NativeToolExecutionResult.WaitForChildAgents(NativeChildAgentSequence.fromRunIds(childRunIds), continuationState, host);
  }
  static WaitForChildAgents(sequence2, continuationState = null, host) {
    nativeChildNotNull(sequence2, "sequence");
    nativeChildNotNull(sequence2.Items, "source");
    const items2 = [...sequence2.Items];
    const runIds = items2.map((item) => {
      if (item == null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      return item.RunId;
    });
    if (runIds.length === 0 || runIds.some((runId2) => runId2 <= 0n) || new Set(runIds).size !== runIds.length)
      nativeChildArgument("At least one unique positive child Run ID is required.", "sequence");
    const waitItems = items2.map((item) => new NativeToolChildAgentWaitItem(item.RunId, item.ResumeData?.clone() ?? null, item.RetryIdentity));
    const continuation2 = continuationState === null ? new NativeJsonElement(serializeNativeJson({}, emptyContinuationType, storagePolicy), { maxDepth: 224 }) : serializeStorage(continuationState, host);
    return new _NativeToolExecutionResult(null, new NativeToolChildAgentWait(waitItems, continuation2), NativeToolExecutionStatus.AwaitingChildAgents);
  }
};

// dist/runtime/native-workflow-node-projection.js
var add = "workflow_nodes_add_nodes";
var connect = "workflow_nodes_connect";
var guide = "workflow_nodes_get_build_guide";
var find = "workflow_nodes_find_types";
var samples = "workflow_nodes_get_samples";
var finalize = "workflow_nodes_finalize";
var ordinal = (a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1;
function dictionary2(pairs) {
  const result = /* @__PURE__ */ new Map();
  for (const [key, value] of pairs) {
    nativeChildNotNull(key, "key");
    if (result.has(key))
      throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: ${key}`);
    result.set(key, value);
  }
  return result;
}
function nullReference2() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function serialize(value, operations2) {
  try {
    return operations2.SerializeDefaultToElement(value);
  } catch (error2) {
    if (operations2.IsNotSupportedException(error2))
      return null;
    throw error2;
  }
}
function projectNativeWorkflowNodeMessages(messages, state2, operations2) {
  nativeChildNotNull(messages, "source");
  const calls = messages.flatMap((message2) => [...operations2.Contents(message2)].filter((content) => operations2.IsCall(content)));
  const names = dictionary2(calls.map((call) => [operations2.CallId(call), operations2.CallName(call)]));
  const guideTypes = dictionary2(calls.filter((call) => operations2.CallName(call) === guide).map((call) => {
    const argument27 = operations2.TryGetArgument(call, "types");
    let types2 = [];
    if (argument27.Found && argument27.Value != null) {
      const value = serialize(argument27.Value, operations2);
      if (value?.valueKind === "Array")
        types2 = [...new Set([...value.enumerateArray()].filter((item) => item.valueKind === "String").map((item) => item.getString()).filter((item) => item !== null && !isBuilderWhitespace(item)).map(trimBuilderWhitespace))];
    }
    return [operations2.CallId(call), types2];
  }));
  const results = messages.flatMap((message2) => [...operations2.Contents(message2)].filter((content) => operations2.IsResult(content)));
  const successful = (name) => results.some((result) => {
    if (names.get(operations2.ResultCallId(result)) !== name)
      return false;
    const value = serialize(operations2.ResultValue(result), operations2), added = value?.valueKind === "Object" ? value.tryGetProperty("added") : void 0;
    return added?.valueKind === "True" || added?.valueKind === "Array" && added.getArrayLength() > 0;
  });
  const nodesAdded = successful(add), nodesConnected = successful(connect), compact = /* @__PURE__ */ new Map();
  for (const [callId, types2] of guideTypes)
    if (state2 !== null && types2.length > 0 && (nodesAdded || nodesConnected) && types2.filter((type3) => type3 !== "SequenceFlow").every((type3) => [...(state2.Elements ?? nullReference2()).values()].some((element7) => (element7 ?? nullReference2()).StencilId === null ? nullReference2() : element7.StencilId === type3)))
      compact.set(callId, types2);
  if (!nodesAdded && compact.size === 0)
    return messages;
  const targets = [];
  if (compact.size > 0) {
    const formula = new Set(state2?.PendingFormulaTargets?.values() ?? []), flow = /* @__PURE__ */ new Set(), email = /* @__PURE__ */ new Set();
    for (const result of results) {
      if (![add, connect].includes(names.get(operations2.ResultCallId(result)) ?? ""))
        continue;
      const value = serialize(operations2.ResultValue(result), operations2), added = value?.valueKind === "Object" ? value.tryGetProperty("added") : void 0;
      if (added?.valueKind !== "Array")
        continue;
      for (const element7 of added.enumerateArray()) {
        const alias = element7.tryGetProperty("alias");
        if (alias?.valueKind !== "String" || isBuilderWhitespace(alias.getString()))
          continue;
        for (const [property, selected2] of [["formulaPathsRequiringDelegation", formula], ["flowExpressionPathsRequiringDelegation", flow], ["emailExpressionPathsRequiringDelegation", email]]) {
          const paths2 = element7.tryGetProperty(property);
          if (paths2?.valueKind !== "Array")
            continue;
          for (const path2 of paths2.enumerateArray())
            if (path2.valueKind === "String" && !isBuilderWhitespace(path2.getString()))
              selected2.add(`${alias.getString()}:${path2.getString()}`);
        }
      }
    }
    if (state2 !== null) {
      for (const key of (state2.AppliedFormulaBindings ?? nullReference2()).keys())
        formula.delete(key);
      if (state2.RequiredExpressionTargets === null)
        throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
      const required3 = new Set(state2.RequiredExpressionTargets);
      for (const key of flow)
        if (!required3.has(key))
          flow.delete(key);
      for (const key of email)
        if (!required3.has(key))
          email.delete(key);
      for (const key of required3)
        if (!email.has(key))
          flow.add(key);
    }
    for (const [kind2, selected2] of [["formula", formula], ["flowExpression", flow], ["emailExpression", email]])
      for (const target2 of [...selected2].sort(ordinal))
        targets.push({ kind: kind2, target: target2 });
  }
  return messages.map((message2) => {
    if (!operations2.IsToolMessage(message2))
      return message2;
    let changed = false;
    const projected = operations2.Contents(message2).map((content) => {
      if (!operations2.IsResult(content))
        return content;
      const callId = operations2.ResultCallId(content), name = names.get(callId);
      if (name === void 0)
        return content;
      const discovery2 = nodesAdded && [find, samples].includes(name), types2 = name === guide ? compact.get(callId) : void 0;
      if (!discovery2 && types2 === void 0)
        return content;
      changed = true;
      return operations2.CreateFunctionResult(callId, types2 !== void 0 ? { selectedTypes: types2, pendingDelegationTargets: targets } : { consumed: true, tool: name, instruction: "The discovery result has been consumed by graph construction. Use trusted compact graph State and graph read tools for current details." });
    });
    return changed ? operations2.CreateToolMessage(projected) : message2;
  });
}
var discovery = [find, guide, samples];
var creation = [add, connect, "workflow_nodes_bind_loop_body"];
var enrichment = ["data_filter_configure", "workflow_nodes_delegate_formula", "workflow_nodes_delegate_expression"];
var repair = ["workflow_nodes_find", "workflow_nodes_get_neighborhood", "workflow_nodes_update_node", "workflow_nodes_update_connection", "workflow_nodes_remove_connection", "workflow_nodes_remove_node", "workflow_nodes_recover_layout"];
function selectNativeWorkflowNodeToolNames(state2, messages, operations2) {
  nativeChildNotNull(state2, "state");
  nativeChildNotNull(messages, "messages");
  const elements = state2.Elements ?? nullReference2();
  if (elements.size === 0 && (state2.SelectedNodeTypes ?? nullReference2()).length === 0)
    return /* @__PURE__ */ new Set([...discovery, ...creation, ...enrichment, finalize]);
  if (elements.size > 0)
    return /* @__PURE__ */ new Set([...discovery, ...repair, ...creation, ...enrichment, finalize]);
  const calls = messages.flatMap((message2) => [...operations2.Contents(message2)].filter((content) => operations2.IsCall(content))), names = dictionary2(calls.map((call) => [operations2.CallId(call), operations2.CallName(call)]));
  let rejected = false;
  for (const result of messages.flatMap((message2) => [...operations2.Contents(message2)].filter((content) => operations2.IsResult(content))))
    if (names.has(operations2.ResultCallId(result))) {
      const raw2 = operations2.ResultValue(result), value = raw2 === null ? null : serialize(raw2, operations2);
      rejected = value?.valueKind === "Object" && value.tryGetProperty("success")?.valueKind === "False";
    }
  return /* @__PURE__ */ new Set([...rejected ? repair : [], ...creation, ...enrichment, finalize]);
}
function validateNativeWorkflowNodeNoToolCompletion(state2, exposed) {
  nativeChildNotNull(state2, "state");
  nativeChildNotNull(exposed, "exposedToolNames");
  return (state2.Elements ?? nullReference2()).size !== 0 || !exposed.has(add) ? null : "Workflow node types are selected, the graph is still empty, and workflow_nodes_add_nodes is available. The Agent must construct the graph with the exposed creation Tools before returning a final outcome.";
}
function validateNativeWorkflowNodeToolBatch(state2, calls, callName) {
  nativeChildNotNull(state2, "state");
  nativeChildNotNull(calls, "calls");
  const findIndex = (name) => calls.findIndex((call) => callName(call) === name);
  const finalizeIndex = findIndex(finalize);
  if (finalizeIndex < 0)
    return null;
  const elements = state2.Elements ?? nullReference2();
  const hasNodes = [...elements.values()].some((element7) => (element7 ?? nullReference2()).StencilId !== "SequenceFlow");
  const hasConnections = [...elements.values()].some((element7) => (element7 ?? nullReference2()).StencilId === "SequenceFlow");
  const addIndex = findIndex(add), nodeCount = [...elements.values()].filter((element7) => (element7 ?? nullReference2()).StencilId !== "SequenceFlow").length;
  const selected2 = state2.SelectedNodeTypes;
  if (selected2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  const addRequired = !hasNodes, connectRequired = (selected2.includes("SequenceFlow") || nodeCount > 1 || !hasNodes) && !hasConnections;
  const connectIndex = findIndex(connect);
  if ((!addRequired || addIndex >= 0 && addIndex < finalizeIndex) && (!connectRequired || connectIndex > (addRequired ? addIndex : -1) && connectIndex < finalizeIndex))
    return null;
  const requiredOrder = [addRequired ? add : null, connectRequired ? connect : null, finalize].filter((value) => value !== null).join(" -> ");
  return NativeToolExecutionResult.Reject("workflow_node_batch_order_invalid", `The workflow graph is not ready to finalize. Submit the Tool calls in this order: ${requiredOrder}.`, { graphElementCount: elements.size, hasNodes, hasConnections, requiredOrder, receivedOrder: calls.map(callName) });
}

// dist/runtime/native-workflow-node-context.js
var requirementsJsonType2 = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.WorkflowNodeAgentRequirements", constructorParameters: true, members: [
  { name: "Request", type: { kind: "string" } },
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] }, constructorParameter: false },
  { name: "IsDesignerDraft", type: { kind: "boolean" }, constructorParameter: false },
  { name: "RequiredNodeTypes", type: { kind: "array", element: { kind: "string" } }, defaultValue: [], constructorParameter: false },
  { name: "ConsumedVariables", type: { kind: "array", element: nativeWorkflowNodeConsumedVariableJsonType }, defaultValue: [], constructorParameter: false }
] };
var NativeWorkflowNodeAgentRequirements = class {
  Request;
  ContextScope;
  IsDesignerDraft;
  RequiredNodeTypes;
  ConsumedVariables;
  constructor(Request, ContextScope = emptyNativeContextScope, IsDesignerDraft = false, RequiredNodeTypes = [], ConsumedVariables = []) {
    this.Request = Request;
    this.ContextScope = ContextScope;
    this.IsDesignerDraft = IsDesignerDraft;
    this.RequiredNodeTypes = RequiredNodeTypes;
    this.ConsumedVariables = ConsumedVariables;
  }
};
var nativeWorkflowNodeAgentRequirementsType = {
  name: "WorkflowNodeAgentRequirements",
  is: (value) => value instanceof NativeWorkflowNodeAgentRequirements,
  scopedRequirements: (value) => value,
  serialize: (value) => serializeNativeJson(value, requirementsJsonType2, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, requirementsJsonType2, "context");
    return value === null ? null : new NativeWorkflowNodeAgentRequirements(value.Request, value.ContextScope, value.IsDesignerDraft, value.RequiredNodeTypes, value.ConsumedVariables);
  }
};
var NativeWorkflowNodeAgentState = class _NativeWorkflowNodeAgentState {
  constructor(values = {}) {
    const fields = values, target2 = this;
    for (const member3 of nativeWorkflowNodeStateJsonType.members) {
      const kind2 = member3.type;
      target2[member3.name] = fields[member3.name] !== void 0 ? fields[member3.name] : kind2.kind === "dictionary" ? new NativeJsonDictionary(kind2.value) : kind2.kind === "array" ? [] : kind2.kind === "boolean" ? false : null;
    }
  }
  With(patch) {
    return new _NativeWorkflowNodeAgentState({ ...this, ...patch });
  }
  WithDefinition(definition) {
    return this.With({ Definition: definition });
  }
};
var nativeWorkflowNodeAgentStateType = {
  name: "WorkflowNodeAgentState",
  is: (value) => value instanceof NativeWorkflowNodeAgentState,
  serialize: (value) => serializeNativeJson(value, nativeWorkflowNodeStateJsonType, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, nativeWorkflowNodeStateJsonType, "context");
    return value === null ? null : new NativeWorkflowNodeAgentState(value);
  }
};
var NativeWorkflowNodeAgentContext = class _NativeWorkflowNodeAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.node";
  static ReferencesFrameKind = "workflow.node.references";
  static ExpressionOwnerFrameKind = "workflow.node.expression-owner";
  AgentType = "WorkflowNodeAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, initializeNativeWorkflowNodeState(state2, Bindings.JsonDomHashContext, Bindings.InvariantTextContext, (patch) => state2.With(patch)), nativeWorkflowNodeAgentRequirementsType, nativeWorkflowNodeAgentStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  get ModelStateObject() {
    return buildNativeWorkflowNodeModelState(this.State, this.Requirements.RequiredNodeTypes, this.Version, this.Bindings.JsonDomHashContext);
  }
  BuildModelInstructions(snapshot) {
    let inherited = super.BuildModelInstructions(snapshot);
    if (this.Requirements.IsDesignerDraft)
      inherited += "\nDesigner draft: preserve unrequested configuration. Missing business configuration may remain incomplete; do not fill it merely to make the workflow executable. Draft validation success does not imply execution readiness.";
    const graph = "Workflow node graph model state (compact trusted index; use graph read tools for details):\n" + this.ModelStateObject.getRawText();
    return isBuilderWhitespace(inherited) ? graph : inherited + "\n\n" + graph;
  }
  ProjectModelMessages(messages, operations2) {
    return projectNativeWorkflowNodeMessages(messages, this.State, operations2);
  }
  ProjectModelTools(messages, tools, operations2) {
    const selected2 = selectNativeWorkflowNodeToolNames(this.State, messages, operations2);
    nativeChildNotNull(tools, "source");
    return tools.filter((tool2) => selected2.has(operations2.ToolName(tool2)));
  }
  static CreateReferencesFrame(state2, bindings) {
    return createNativeContextFrame(this.ReferencesFrameKind, null, { value: buildNativeWorkflowNodeReferences(state2, bindings.JsonDomHashContext), type: nativeWorkflowNodeReferencesJsonType });
  }
  static CreateChildRequirements(creation2, bindings) {
    const intent = resolveNativeWorkflowDelegatedIntent(creation2), request = resolveNativeWorkflowNodeRequest(intent);
    const scope2 = createNativeWorkflowAgentScopeProducer(bindings.Workflow).InheritWorkflowScope(creation2);
    const scoped = appendNativeContextFrames(scope2, creation2.AdditionalContextFrames);
    const consumed = resolveNativeWorkflowNodeConsumedVariables(intent);
    const parent = creation2.ParentContext;
    return new NativeWorkflowNodeAgentRequirements(request, appendNativeContextFrame(scoped, createNativeContextFrame(this.FrameKind, creation2.TargetObjectKey)), bindings.Workflow.DesignerContextType.is(parent) || parent instanceof NativeWorkflowAgentContext && parent.Requirements.IsDesignerDraft, [], consumed);
  }
  static CreateRootRequirements(workflow, request, bindings) {
    const text26 = request instanceof NativeJsonElement ? resolveNativeWorkflowNodeRequest(request) : requireNativeWorkflowNodeRequest(request);
    const scope2 = createNativeRootWorkflowScope(workflow, bindings.Workflow);
    const consumed = request instanceof NativeJsonElement ? resolveNativeWorkflowNodeConsumedVariables(request) : [];
    return new NativeWorkflowNodeAgentRequirements(text26, appendNativeContextFrame(scope2, createNativeContextFrame(this.FrameKind, null)), false, [], consumed);
  }
  static CreateRegistration(bindings) {
    return new NativeAgentContextRegistrationRuntime("WorkflowNodeAgent", (execution, requirements2, state2) => new _NativeWorkflowNodeAgentContext(execution, requirements2, state2, bindings), () => new NativeWorkflowNodeAgentState(), {
      requirementsType: nativeWorkflowNodeAgentRequirementsType,
      stateType: nativeWorkflowNodeAgentStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (value) => value instanceof _NativeWorkflowNodeAgentContext,
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
};
function requireNativeWorkflowNodeReferences(scope2) {
  nativeChildNotNull(scope2, "scope");
  nativeChildNotNull(scope2.Frames, "source");
  let frame2;
  for (let index = scope2.Frames.length - 1; index >= 0; index--) {
    const item = scope2.Frames[index];
    if (item === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (item.Kind === NativeWorkflowNodeAgentContext.ReferencesFrameKind) {
      frame2 = item;
      break;
    }
  }
  const value = frame2 === void 0 ? null : nativeContextFrameData(frame2, nativeWorkflowNodeReferencesJsonType);
  if (value === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Workflow node references Context Frame is required.");
  return value;
}

// dist/runtime/native-child-artifact-applicator.js
var jsonException = (error2) => error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException" || error2 instanceof NativeChildRuntimeError && error2.exceptionType === "JsonException";
var NativeChildArtifactApplicatorBase = class {
  ParentAgentType;
  ArtifactType;
  ArtifactClrType;
  constructor(ParentAgentType, ArtifactType, ArtifactClrType) {
    this.ParentAgentType = ParentAgentType;
    this.ArtifactType = ArtifactType;
    this.ArtifactClrType = ArtifactClrType;
  }
  Parse(artifact) {
    try {
      const content = this.ArtifactClrType.deserialize(artifact.Content);
      if (content === null)
        throw new NativeChildRuntimeError("JsonException", "Artifact content is empty.");
      return content;
    } catch (error2) {
      if (!jsonException(error2))
        throw error2;
      return nativeExecutionStateError(`Child Artifact '${artifact.RunId}' is not a valid ${this.ArtifactClrType.name}: ${error2.message}`);
    }
  }
  static ValidateTargetKey(artifact, expectedTargetKey, targetKey2, identityProperty) {
    if (targetKey2 === null)
      return nativeExecutionStateError(`Child Artifact '${artifact.RunId}' is missing identity property '${identityProperty}'.`);
    const normalized = trimBuilderWhitespace(targetKey2);
    if (normalized.length === 0)
      nativeExecutionStateError(`Child Artifact '${artifact.RunId}' has an empty identity property '${identityProperty}'.`);
    if (expectedTargetKey !== null && !isBuilderWhitespace(expectedTargetKey) && trimBuilderWhitespace(expectedTargetKey) !== normalized)
      nativeExecutionStateError(`Child Artifact '${artifact.RunId}' target '${normalized}' does not match expected target '${trimBuilderWhitespace(expectedTargetKey)}'.`);
    return normalized;
  }
  static IsAlreadyApplied(applied, artifact) {
    const runKey = String(artifact.RunId);
    if (applied == null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (!applied.has(runKey))
      return false;
    if (applied.get(runKey) !== artifact.ContentHash)
      nativeExecutionStateError(`Child run '${artifact.RunId}' was already applied with a different content hash.`);
    return true;
  }
  static AddApplied(applied, artifact) {
    nativeChildNotNull(applied, "dictionary");
    const updated = new Map(applied);
    updated.set(String(artifact.RunId), artifact.ContentHash);
    return updated;
  }
  static Upsert(items2, identity2, targetKey2, content) {
    nativeChildNotNull(items2, "source");
    const updated = [...items2], index = updated.findIndex((item) => {
      if (identity2 == null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      return identity2(item) === targetKey2;
    });
    if (index < 0)
      updated.push(content);
    else
      updated[index] = content;
    return updated;
  }
};
var NativeJsonChildArtifactApplicator = class _NativeJsonChildArtifactApplicator extends NativeChildArtifactApplicatorBase {
  IdentityProperty;
  HashContext;
  constructor(parentAgentType, artifactType3, IdentityProperty, HashContext) {
    super(parentAgentType, artifactType3, {
      name: "JsonObject",
      is: (value) => value instanceof NativeJsonDomObject,
      serialize: (value) => value.toJsonString("context"),
      deserialize: (json25) => NativeJsonDomNode.deserialize(json25, "context", HashContext)?.asObject() ?? null
    });
    this.IdentityProperty = IdentityProperty;
    this.HashContext = HashContext;
  }
  ParseAndValidate(artifact, expectedTargetKey) {
    const content = this.ParseObject(artifact);
    let identity2 = content;
    for (const segment of this.IdentityProperty.split(".").filter((segment2) => segment2.length !== 0))
      identity2 = identity2 instanceof NativeJsonDomObject ? identity2.get(segment) : null;
    const value = identity2 instanceof NativeJsonDomValue ? identity2.tryGetValue("System.String") : null;
    const targetKey2 = _NativeJsonChildArtifactApplicator.ValidateTargetKey(artifact, expectedTargetKey, value?.success ? value.value : null, this.IdentityProperty);
    return [content, targetKey2];
  }
  ParseObject(artifact) {
    try {
      const node = NativeJsonDomNode.parse(artifact.Content, void 0, {}, this.HashContext);
      if (node === null)
        throw new NativeChildRuntimeError("JsonException", "Artifact content is empty.");
      return node.asObject();
    } catch (error2) {
      if (!jsonException(error2) && !(error2 instanceof NativeJsonValueError && error2.exceptionType === "InvalidOperationException"))
        throw error2;
      return nativeExecutionStateError(`Child Artifact '${artifact.RunId}' does not contain a JSON object: ${error2.message}`);
    }
  }
  UpsertJson(definition, objectPath, collectionName, identityProperty, targetKey2, content) {
    const root = NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, this.HashContext)?.asObject() ?? nativeExecutionStateError("Parent Agent definition is not a JSON object.");
    let owner = root;
    for (const segment of objectPath) {
      const node2 = owner.get(segment);
      if (!(node2 instanceof NativeJsonDomObject))
        return nativeExecutionStateError(`Parent Agent definition is missing object '${objectPath.join(".")}'.`);
      owner = node2;
    }
    let collection;
    const node = owner.get(collectionName);
    if (node === null) {
      collection = new NativeJsonDomArray([], void 0, this.HashContext);
      owner.set(collectionName, collection);
    } else if (node instanceof NativeJsonDomArray)
      collection = node;
    else
      return nativeExecutionStateError(`Parent Agent definition property '${collectionName}' is not an array.`);
    let existingIndex = -1;
    for (let index = 0; index < collection.count; index++) {
      const item = collection.getAt(index);
      if (item instanceof NativeJsonDomObject && item.get(identityProperty)?.getValue("System.String") === targetKey2) {
        existingIndex = index;
        break;
      }
    }
    if (existingIndex < 0)
      collection.add(content.deepClone());
    else
      collection.setAt(existingIndex, content.deepClone());
    return new NativeJsonElement(root.toJsonString("default"));
  }
};

// dist/runtime/native-workflow-node-expression-artifact.js
function nullReference3() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function getInitializedNativeWorkflowNodeContext(accessor, type3) {
  const current = accessor.GetRequired(type3);
  if (!current.State.Initialized || current.State.Definition === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "The workflow node graph must be initialized first.");
  return current;
}
async function applyNativeWorkflowNodeValidatedExpressionArtifact(accessor, bindings, alias, path2, runKey, artifact, childArtifact, signal) {
  const current = getInitializedNativeWorkflowNodeContext(accessor, bindings.ContextType), bindingKey = `${alias}:${path2}`;
  const originalTargets = current.State.PendingExpressionTargets ?? nullReference3();
  nativeChildNotNull(runKey, "key");
  if (!originalTargets.has(runKey) || originalTargets.get(runKey) !== bindingKey)
    nativeExecutionStateError(`Expression Artifact '${runKey}' is not delegated for target '${bindingKey}'.`);
  const reference2 = requireNativeWorkflowNodeReference(current.State, alias);
  const graph = parseNativeWorkflowNodeGraph(current.State.Definition, current.Bindings.JsonDomHashContext);
  const nodes = graph.get("nodes")?.asArray() ?? nullReference3(), element7 = findNativeWorkflowNodeGraphElement(nodes, (reference2 ?? nullReference3()).Id);
  const properties3 = element7.get("properties")?.asObject();
  if (properties3 == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Workflow element '${alias}' has no properties object.`);
  const [owner, name] = resolveNativeWorkflowNodeExpressionOwner(properties3, path2), html = (artifact ?? nullReference3()).Html;
  owner.set(name, NativeJsonDomValue.create(html, nativeJsonDomTypes.string, void 0, current.Bindings.JsonDomHashContext));
  if (isNativeWorkflowTaskAssignmentExpressionPath(path2, "value") && owner.containsKey("title"))
    owner.set("title", NativeJsonDomValue.create(formatNativeWorkflowTaskAssignmentTitle(owner, html, bindings.RegexServices, bindings.RegexTimeoutMilliseconds), nativeJsonDomTypes.string, void 0, current.Bindings.JsonDomHashContext));
  const clone = (dictionary6) => {
    nativeChildNotNull(dictionary6, "dictionary");
    return new Map(dictionary6);
  };
  const pending = clone(current.State.PendingExpressionArtifacts);
  pending.delete(runKey);
  const targets = clone(current.State.PendingExpressionTargets);
  targets.delete(runKey);
  const appliedBindings = clone(current.State.AppliedExpressionBindings);
  appliedBindings.set(bindingKey, runKey);
  nativeChildNotNull(current.State.RequiredExpressionTargets, "source");
  const required3 = new Set(current.State.RequiredExpressionTargets);
  required3.delete(bindingKey);
  const failures = clone(current.State.ExpressionDelegationFailures);
  failures.delete(bindingKey);
  const cacheRequests = clone(current.State.PendingExpressionCacheRequests), cache = clone(current.State.ExpressionCache);
  if (cacheRequests.has(runKey)) {
    const removed = cacheRequests.get(runKey);
    cacheRequests.delete(runKey);
    const request = removed ?? nullReference3();
    const key = request.CacheKey;
    nativeChildNotNull(key, "key");
    const entry = { ArtifactRunId: runKey, ContentHash: artifact.ContentHash, ExpressionMode: request.ExpressionMode, Html: artifact.Html };
    cache.set(key, entry);
  }
  const definition = bindings.SerializeDefaultNodeToElement(graph);
  await accessor.UpdateStateAsync(bindings.ContextType, (context) => context.State.With({
    Definition: definition,
    PendingExpressionArtifacts: pending,
    PendingExpressionTargets: targets,
    AppliedExpressionBindings: appliedBindings,
    RequiredExpressionTargets: [...required3].sort((a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1),
    ExpressionDelegationFailures: failures,
    ExpressionCache: cache,
    PendingExpressionCacheRequests: cacheRequests,
    AppliedChildArtifacts: childArtifact === null ? context.State.AppliedChildArtifacts : NativeWorkflowNodeExpressionArtifactApplicator.WithAppliedArtifact(context.State.AppliedChildArtifacts, childArtifact)
  }), signal);
}
var htmlType = {
  name: "String",
  is: (value) => typeof value === "string",
  serialize: (value) => serializeNativeJson(value, { kind: "string" }, "context"),
  deserialize: (json25) => deserializeNativeJson(json25, { kind: "string" }, "context")
};
var NativeWorkflowNodeExpressionArtifactApplicator = class _NativeWorkflowNodeExpressionArtifactApplicator extends NativeChildArtifactApplicatorBase {
  bindings;
  constructor(bindings) {
    super("WorkflowNodeAgent", "workflow-expression-html", htmlType);
    this.bindings = bindings;
  }
  static WithAppliedArtifact(applied, artifact) {
    return this.AddApplied(applied, artifact);
  }
  async ApplyAsync(parent, artifact, expectedTargetKey, signal) {
    const html = this.Parse(artifact);
    if (isBuilderWhitespace(html))
      nativeExecutionStateError(`Expression Artifact '${artifact.RunId}' must contain non-empty HTML.`);
    const runKey = String(artifact.RunId);
    if (expectedTargetKey === null || isBuilderWhitespace(expectedTargetKey))
      nativeExecutionStateError(`Expression Artifact '${artifact.RunId}' has no delegated workflow-node target.`);
    const targetKey2 = trimBuilderWhitespace(expectedTargetKey);
    const context = parent.GetRequired(this.bindings.ContextType);
    if (_NativeWorkflowNodeExpressionArtifactApplicator.IsAlreadyApplied(context.State.AppliedChildArtifacts, artifact))
      return [targetKey2, false];
    const separator = targetKey2.indexOf(":");
    if (separator <= 0 || separator === targetKey2.length - 1)
      nativeExecutionStateError(`Expression Artifact '${artifact.RunId}' target '${targetKey2}' must use 'alias:path'.`);
    await applyNativeWorkflowNodeValidatedExpressionArtifact(parent, this.bindings, targetKey2.slice(0, separator), targetKey2.slice(separator + 1), runKey, { ContentHash: artifact.ContentHash, Html: html }, artifact, signal);
    return [targetKey2, true];
  }
};

// dist/runtime/native-workflow-node-contract.js
async function loadNativeWorkflowNodeBuildContract(catalog, type3, primitives, signal) {
  const document = await nativeListObject(catalog).GetAsync(`schemas/workflow/node/${type3 ?? ""}/schema.json`, ["workflow/node"], signal);
  if (document === null)
    throw new NativeChildRuntimeError("InvalidOperationException", `Schema for workflow node '${type3 ?? ""}' was not found.`);
  return readNativeWorkflowNodeBuildContract(document.Content, type3, primitives);
}

// dist/runtime/native-workflow-node-graph-defaults.js
var text2 = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
var validText = (node) => {
  const read3 = node instanceof NativeJsonDomValue ? node.tryGetValue(nativeJsonDomTypes.string) : null;
  return read3?.success === true && !isBuilderWhitespace(read3.value ?? "");
};
function label2(node) {
  const read3 = node instanceof NativeJsonDomValue ? node.tryGetValue(nativeJsonDomTypes.string) : null;
  return read3?.success && !isBuilderWhitespace(read3.value ?? "") ? read3.value : null;
}
var emailNotificationNodeTypes = /* @__PURE__ */ new Set(["CandidateTask", "MultiAssignmentTask", "StartNoneEvent", "EndNoneEvent", "EndRejectEvent"]);
async function applyNativeWorkflowEmailNotificationDefaults(catalog, type3, properties3, delegated, ct) {
  if (!emailNotificationNodeTypes.has(type3) || nativeListObject(properties3).get("isenabledemail")?.getValue(nativeJsonDomTypes.boolean) !== true)
    return;
  const path2 = `defaults/workflow/node/${type3}/email-notification.json`, document = await nativeListObject(catalog).GetAsync(path2, ["workflow/node"], ct);
  if (document === null)
    throw new NativeChildRuntimeError("InvalidOperationException", `Email notification defaults for workflow node '${type3}' were not found.`);
  const defaults = NativeJsonDomNode.parse(document.Content, void 0, {}, properties3.hashContext)?.asObject();
  if (defaults == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Email notification defaults for workflow node '${type3}' must be an object.`);
  for (const [name, value] of defaults) {
    if (nativeListObject(delegated).has(name) || validText(properties3.get(name)))
      continue;
    properties3.set(name, value?.deepClone() ?? null);
  }
}
async function materializeNativeWorkflowWatermarkDefaults(catalog, properties3, primitives, ct) {
  const watermarks = nativeListObject(properties3).get("watermarks");
  if (!(watermarks instanceof NativeJsonDomArray))
    return;
  materializeNativeWorkflowGuidFieldsAtPath(properties3, ["watermarks[]", "id"], 0, false, primitives);
  const entries = [];
  for (const entry of watermarks)
    if (entry instanceof NativeJsonDomObject)
      entries.push(entry);
  const textEntries = entries.filter((entry) => text2(entry.get("type")) === "text");
  if (textEntries.length > 0) {
    const path2 = "defaults/workflow/node/AddWatermark/text-watermark.json", document = await nativeListObject(catalog).GetAsync(path2, ["workflow/node"], ct);
    if (document === null)
      throw new NativeChildRuntimeError("InvalidOperationException", `Text watermark defaults were not found at '${path2}'.`);
    const defaultsNode = NativeJsonDomNode.parse(document.Content, void 0, {}, properties3.hashContext);
    if (!(defaultsNode instanceof NativeJsonDomObject))
      throw new NativeChildRuntimeError("InvalidDataException", "Text watermark defaults must be an object.");
    for (const entry of textEntries) {
      if (!entry.containsKey("style"))
        entry.set("style", defaultsNode.get("style")?.deepClone() ?? null);
      const repeat = text2(entry.get("style")) === "repeat";
      for (const [name, value] of defaultsNode) {
        if (entry.containsKey(name) || !repeat && ["repeatPattern", "horizontal", "vertical"].includes(name))
          continue;
        entry.set(name, value?.deepClone() ?? null);
      }
    }
  }
  const labels = /* @__PURE__ */ new Set();
  for (const entry of entries) {
    const name = label2(entry.get("label"));
    if (name !== null)
      labels.add(name);
  }
  let next = 0;
  for (const entry of entries) {
    if (label2(entry.get("label")) !== null)
      continue;
    let candidate3;
    do {
      candidate3 = next === 0 ? "Watermark" : "Watermark" + primitives.FormatInt32Invariant(next);
      next = primitives.AddInt32Unchecked(next, 1);
    } while (labels.has(candidate3));
    labels.add(candidate3);
    entry.set("label", NativeJsonDomValue.create(candidate3, nativeJsonDomTypes.string, void 0, properties3.hashContext));
  }
}
async function saveNativeWorkflowNodeGraphDefinition(accessor, type3, graph, serialization, ct, elements = null, aliasTargets = null, requiredExpressionTargets = null) {
  const updated = serialization.SerializeDefaultNodeToElement(graph);
  await nativeListObject(accessor).UpdateStateAsync(type3, (context) => context.State.With({
    Definition: updated,
    Elements: elements ?? context.State.Elements,
    AliasTargets: aliasTargets ?? context.State.AliasTargets,
    RequiredExpressionTargets: requiredExpressionTargets ?? context.State.RequiredExpressionTargets
  }), ct);
}
function createNativeWorkflowDelayLimitRejection(alias, type3, values, serverNow, primitives) {
  const rejection = getNativeWorkflowDelayLimitRejection(alias, type3, values, serverNow, primitives);
  return rejection === null ? null : NativeToolExecutionResult.Reject(rejection.Code, rejection.Message, rejection.Details);
}

// dist/runtime/native-builder-tool-platform.js
var NativeAIToolExecutionPolicy = class {
  RequiresUserApproval;
  IsIdempotent;
  CanRunInline;
  Timeout;
  constructor(RequiresUserApproval = false, IsIdempotent = true, CanRunInline = true, Timeout = null) {
    this.RequiresUserApproval = RequiresUserApproval;
    this.IsIdempotent = IsIdempotent;
    this.CanRunInline = CanRunInline;
    this.Timeout = Timeout;
  }
};

// dist/runtime/native-builder-tool.js
var NativeAIBuilderTool = class {
  Platform;
  defaultPolicy;
  constructor(Platform) {
    this.Platform = Platform;
    this.defaultPolicy = Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy());
  }
  get Policy() {
    return this.defaultPolicy;
  }
  get AgentContextType() {
    return null;
  }
  get SerializerOptions() {
    return null;
  }
  get InputSchemaJson() {
    return null;
  }
  get StrictFunctionCalling() {
    return false;
  }
  get ValidateTopLevelArguments() {
    return false;
  }
  GetInputSchemaJson(_context) {
    return this.InputSchemaJson;
  }
  CreateContinuationHandler(_context) {
    return null;
  }
  DescribeEvent(call, argumentPaths) {
    return describeNativeBuilderToolEvent(this.Platform, call, argumentPaths);
  }
  CreateRegistration() {
    const name = this.Name, eventDisplayName = this.EventDisplayName, description2 = this.Description, policy2 = this.Policy, serializerOptions = this.SerializerOptions, strictFunctionCalling = this.StrictFunctionCalling, validateTopLevelArguments = this.ValidateTopLevelArguments;
    nativeChildRequired(name, "name");
    nativeChildRequired(eventDisplayName, "eventDisplayName");
    nativeChildRequired(description2, "description");
    nativeChildNotNull(policy2, "policy");
    return this.Platform.MaterializeRegistration({
      OnDemand: false,
      Name: name,
      EventDisplayName: eventDisplayName,
      AgentContextType: this.AgentContextType,
      Policy: policy2,
      ContinuationFactory: (context) => this.CreateContinuationHandler(context),
      EventDescriptionFactory: (call) => this.CreateEventDescription(call),
      Factory: (context) => {
        nativeChildNotNull(context, "context");
        const handler = this.CreateHandler(context);
        if (handler == null)
          throw new NativeChildRuntimeError("InvalidOperationException", `AI Builder Tool '${name}' returned a null handler.`);
        return this.Platform.CreateFunction(handler, name, description2, serializerOptions, this.GetInputSchemaJson(context), strictFunctionCalling, validateTopLevelArguments);
      },
      ConnectionCredentialContinuation: null
    });
  }
};
function describeNativeBuilderToolEvent(platform, call, argumentPaths) {
  if (argumentPaths == null || argumentPaths.length === 0)
    return null;
  nativeChildNotNull(call, "call");
  const details = [];
  for (const path2 of argumentPaths) {
    const part = tryFormatNativeBuilderToolEventArgument(platform, call, path2);
    if (part !== null) {
      details.push(part);
      if (details.length === 3)
        break;
    }
  }
  return details.length === 0 ? null : details.join(", ");
}
function tryFormatNativeBuilderToolEventArgument(platform, call, path2) {
  if (platform.GetCallArguments(call) === null || path2 == null || isBuilderWhitespace(path2))
    return null;
  const segments = path2.split(".").filter((segment) => segment.length !== 0);
  if (segments.length === 0)
    return null;
  const arguments_ = platform.GetCallArguments(call);
  if (arguments_ === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const found = platform.TryGetCallArgument(arguments_, segments[0]);
  if (!found.Found || found.Value == null)
    return null;
  let element7;
  try {
    element7 = found.Value instanceof NativeJsonElement ? found.Value : platform.SerializeDefaultToElement(found.Value);
  } catch (error2) {
    if (platform.IsJsonException(error2) || platform.IsNotSupportedException(error2))
      return null;
    throw error2;
  }
  for (let at = 1; at < segments.length; at++) {
    if (element7.valueKind !== "Object")
      return null;
    const child3 = element7.tryGetProperty(segments[at]);
    if (child3 === void 0)
      return null;
    element7 = child3;
  }
  let text26;
  switch (element7.valueKind) {
    case "String":
      text26 = element7.getString();
      break;
    case "Number":
    case "True":
    case "False":
      text26 = element7.getRawText();
      break;
    case "Array":
      text26 = `${element7.getArrayLength()} items`;
      break;
    case "Object": {
      let count = 0;
      for (const _property of element7.enumerateObject())
        count++;
      text26 = `${count} fields`;
      break;
    }
    default:
      text26 = null;
  }
  if (text26 === null || isBuilderWhitespace(text26))
    return null;
  let normalized = trimBuilderWhitespace(text26.replace(/\r\n|[\r\n\f\u0085\u2028\u2029]/g, " "));
  if (normalized.length > 80)
    normalized = normalized.slice(0, 79) + "…";
  return `${segments.at(-1)}=${normalized}`;
}

// dist/runtime/native-builder-tool-factory.js
var NativeAIBuilderToolFactory = class {
  Platform;
  constructor(Platform) {
    this.Platform = Platform;
  }
  Create(method, name, description2, serializerOptions = null, inputSchemaJson = null, strictFunctionCalling = false, validateTopLevelArguments = false) {
    nativeChildNotNull(method, "method");
    nativeChildRequired(name, "name");
    nativeChildRequired(description2, "description");
    if (serializerOptions !== null && !this.Platform.HasTypeInfoResolver(serializerOptions)) {
      serializerOptions = this.Platform.CloneSerializerOptions(serializerOptions);
      this.Platform.MakeSerializerOptionsReadOnly(serializerOptions, true);
    }
    const function_ = this.Platform.CreateAIFunction(method, {
      Name: name,
      Description: description2,
      SerializerOptions: serializerOptions,
      JsonSchemaCreateOptions: { TransformSchemaNode: (context, node) => this.TransformSchemaNode(context, node) },
      AdditionalProperties: /* @__PURE__ */ new Map([["strict", strictFunctionCalling]]),
      // Original ValueTask.FromResult keeps the exact ToolExecutionResult/StructData object identity.
      MarshalResult: (result, _context, _cancellationToken) => this.Platform.ValueTaskFromResult(result)
    });
    if (inputSchemaJson === null || isBuilderWhitespace(inputSchemaJson))
      return function_;
    const document = new NativeJsonDocument(inputSchemaJson);
    try {
      return this.Platform.MaterializeSchemaConfiguredFunction(new NativeSchemaConfiguredAIFunction(this.Platform, function_, document.rootElement.clone(), validateTopLevelArguments));
    } finally {
      document.dispose();
    }
  }
  TransformSchemaNode(context, node) {
    const p = this.Platform, type3 = p.GetClrType(p.GetSchemaTypeInfo(context)), enumType = p.NullableGetUnderlyingType(type3) ?? type3;
    if (p.IsEnum(enumType)) {
      const converterType = p.GetConverterType(p.GetConverter(p.GetTypeInfoSerializerOptions(p.GetSchemaTypeInfo(context)), enumType));
      if (p.IsGenericType(converterType) && p.TypeEquals(p.GetGenericTypeDefinition(converterType), p.GetStrictStringEnumConverterTypeDefinition())) {
        const enumSchema = node instanceof NativeJsonDomObject ? node : new NativeJsonDomObject(void 0, void 0, p.JsonDomHashContext);
        const nullable2 = !p.TypeEquals(type3, enumType);
        enumSchema.set("type", nullable2 ? new NativeJsonDomArray([this.StringValue("string"), this.StringValue("null")]) : this.StringValue("string"));
        const values = new NativeJsonDomArray(p.EnumGetNames(enumType).map((name) => this.StringValue(name)));
        if (nullable2)
          values.add(null);
        enumSchema.set("enum", values);
        return enumSchema;
      }
    }
    if (p.TypeEquals(p.GetClrType(p.GetSchemaTypeInfo(context)), p.GetPlanRefType()) && node instanceof NativeJsonDomObject) {
      node.get("properties")?.asObject().remove("contentHash");
      node.get("properties")?.asObject().remove("ContentHash");
      const required3 = node.get("required");
      if (required3 instanceof NativeJsonDomArray) {
        const remove3 = [];
        for (const item of required3) {
          const value = item === null ? null : item.getValue(nativeJsonDomTypes.string);
          if (typeof value === "string" && p.JsonDomHashContext.keysEqual(value, "contentHash", true))
            remove3.push(item);
        }
        for (const item of remove3)
          required3.remove(item);
      }
    }
    return node;
  }
  StringValue(value) {
    return NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
  }
};
var NativeSchemaConfiguredAIFunction = class {
  platform;
  inner;
  JsonSchema;
  validateTopLevelArguments;
  constructor(platform, inner, JsonSchema, validateTopLevelArguments) {
    this.platform = platform;
    this.inner = inner;
    this.JsonSchema = JsonSchema;
    this.validateTopLevelArguments = validateTopLevelArguments;
  }
  get Name() {
    return this.platform.GetFunctionName(this.inner);
  }
  get Description() {
    return this.platform.GetFunctionDescription(this.inner);
  }
  get ReturnJsonSchema() {
    return this.platform.GetFunctionReturnJsonSchema(this.inner);
  }
  get UnderlyingMethod() {
    return this.platform.GetFunctionUnderlyingMethod(this.inner);
  }
  get JsonSerializerOptions() {
    return this.platform.GetFunctionSerializerOptions(this.inner);
  }
  get AdditionalProperties() {
    return this.platform.GetFunctionAdditionalProperties(this.inner);
  }
  InvokeCoreAsync(arguments_, cancellationToken) {
    this.platform.ThrowIfCancellationRequested(cancellationToken);
    if (this.validateTopLevelArguments) {
      const additional = this.JsonSchema.tryGetProperty("additionalProperties");
      if (additional !== void 0 && additional.valueKind === "False") {
        const properties3 = this.JsonSchema.tryGetProperty("properties");
        if (properties3 !== void 0) {
          const unknown2 = [];
          for (const key of this.platform.GetFunctionArgumentKeys(arguments_))
            if (properties3.tryGetProperty(key) === void 0)
              unknown2.push(key);
          if (unknown2.length !== 0)
            return this.platform.ValueTaskFromResult(NativeToolExecutionResult.Reject("tool_arguments_invalid", `Unknown top-level arguments: ${unknown2.join(", ")}. Follow the tool schema and place nested properties inside their declared object.`));
        }
      }
    }
    return this.platform.InvokeFunctionAsync(this.inner, arguments_, cancellationToken);
  }
};
function createNativeBuilderToolFunctionOperation(factory) {
  return (handler, name, description2, serializerOptions, inputSchemaJson, strictFunctionCalling, validateTopLevelArguments) => factory.Create(handler, name, description2, serializerOptions, inputSchemaJson, strictFunctionCalling, validateTopLevelArguments);
}
function createNativeBuilderToolPlatform(operations2, factory) {
  return {
    MaterializeExecutionPolicy: (value) => operations2.MaterializeExecutionPolicy(value),
    MaterializeRegistration: (value) => operations2.MaterializeRegistration(value),
    CreateFunction: createNativeBuilderToolFunctionOperation(factory),
    GetCallArguments: (call) => operations2.GetCallArguments(call),
    TryGetCallArgument: (values, name) => operations2.TryGetCallArgument(values, name),
    SerializeDefaultToElement: (value) => operations2.SerializeDefaultToElement(value),
    IsJsonException: (error2) => operations2.IsJsonException(error2),
    IsNotSupportedException: (error2) => operations2.IsNotSupportedException(error2)
  };
}

// dist/runtime/native-workflow-node-layout.js
var text3 = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
var id = (node) => nativeListObject(nativeListObject(node).get("id")).getValue(nativeJsonDomTypes.string);
var sourceId = (node) => nativeListObject(nativeListObject(nativeListObject(node).get("source")).get("id")).getValue(nativeJsonDomTypes.string);
var targetId = (node) => nativeListObject(nativeListObject(nativeListObject(node).get("target")).get("id")).getValue(nativeJsonDomTypes.string);
async function layoutNativeWorkflowNodes(services, catalog, accessor, ct) {
  const current = getInitializedNativeWorkflowNodeContext(accessor, services.ContextType);
  const graph = parseNativeWorkflowNodeGraph(nativeListObject(current.State.Definition), current.Bindings.JsonDomHashContext);
  const result = await arrangeNativeWorkflowGraph(graph, current, services, (required3) => ensureNativeWorkflowRejectEndCapacity(services, catalog, accessor, current, graph, required3, ct));
  if (result === null)
    return await layoutNativeWorkflowNodes(services, catalog, accessor, ct);
  if (result.Status !== NativeToolExecutionStatus.Completed)
    return result;
  const updated = services.SerializeDefaultNodeToElement(graph);
  await nativeListObject(accessor).UpdateStateAsync(services.ContextType, (context) => context.State.With({ Definition: updated }), ct);
  return result;
}
async function arrangeNativeWorkflowGraph(graph, current, services, ensureRejectCapacity) {
  const p = services.Primitives, all = nativeListObject(graph.get("nodes")).asArray();
  const nodes = [...filterSequence(mapNativeListSequence(all, (item) => nativeListObject(item).asObject()), (node) => readNativeWorkflowNodeStencil(node) !== "SequenceFlow")], flows = [...filterSequence(mapNativeListSequence(all, (item) => nativeListObject(item).asObject()), (node) => readNativeWorkflowNodeStencil(node) === "SequenceFlow")];
  if (nodes.length === 0)
    throw new NativeChildRuntimeError("InvalidOperationException", "The workflow node graph contains no nodes.");
  const aliases = p.ToOrdinalDictionary(nativeListObject(current.State).Elements, (pair) => nativeListObject(pair[1]).Id, (pair) => pair[0], p.StringType), errors = findNativeWorkflowDirectTaskOutcomeRoutingErrors(nodes, flows, p.AsOrdinalStringReadonlyMap(aliases), services.Outcomes);
  if (errors.length > 0)
    return NativeToolExecutionResult.Reject("workflow_routing_invalid", "Workflow task outcome routing must be valid before layout.", { errors });
  const topology = new NativeWorkflowNodeLayoutFlowTopology(p, services.Outcomes), gateways = new NativeWorkflowNodeLayoutGateways(p), wrapping = new NativeWorkflowNodeLayoutWrapping(p, services.Outcomes), rejection = new NativeWorkflowNodeLayoutRejection(p, services.Outcomes), overlays = new NativeWorkflowNodeLayoutOverlays(p, services.Outcomes), gatewayRouting = new NativeWorkflowNodeLayoutGatewayRouting(p), obstacles = new NativeWorkflowNodeLayoutObstacleRouting(p), reverse = new NativeWorkflowNodeLayoutReverseRouting(p);
  const roots = [...filterSequence(nodes, (node) => readNativeWorkflowNodeStencil(node) !== "LoopBody")], byId = p.ToOrdinalDictionary(roots, id, (node) => node, p.Types.Node), rejectIds = p.CreateOrdinalStringSet(mapNativeListSequence(filterSequence(flows, (flow) => topology.IsRejectEndFlow(flow, byId)), targetId)), connected = p.CreateOrdinalStringSet(mapNativeListSequence(filterSequence(mapNativeListSequence(flows, (flow) => text3(flow.get("target")?.get("id") ?? null)), (value) => value !== null), (value) => value)), deferred = p.CreateOrdinalStringSet(filterSequence(mapNativeListSequence(filterSequence(roots, (node) => readNativeWorkflowNodeStencil(node) === "EndRejectEvent"), id), (identity2) => rejectIds.Contains(identity2) || !connected.Contains(identity2))), layoutNodes = [...filterSequence(roots, (node) => !deferred.Contains(id(node)))], layoutIds = p.CreateOrdinalStringSet(mapNativeListSequence(layoutNodes, id));
  const layoutFlows = [...filterSequence(flows, (flow) => {
    const source2 = text3(flow.get("source")?.get("id") ?? null), target2 = text3(flow.get("target")?.get("id") ?? null);
    return source2 !== null && target2 !== null && layoutIds.Contains(source2) && layoutIds.Contains(target2) && !topology.IsRejectEndFlow(flow, byId);
  })], feedback = topology.FindFeedbackFlows(layoutNodes, layoutFlows, byId, current);
  const retryGroups = filterSequence(p.GroupByString(filterSequence(feedback, (flow) => !topology.IsLoopFeedbackFlow(flow, byId)), sourceId, "default"), (group) => !anyNativeListSequence(flows, (flow) => sourceId(flow) === group.Key && !p.ContainsNode(feedback, flow)));
  const retry2 = p.ToOrdinalDictionary(retryGroups, (group) => group.Key, (group) => targetId(p.First(p.OrderBy(group, (flow) => nativeWorkflowLayoutAliasOf(current, byId.Get(targetId(flow))), "ordinal-string"))), p.StringType), incoming = p.ToOrdinalDictionary(layoutNodes, id, () => 0, p.Types.Int32), outgoing = p.ToOrdinalDictionary(layoutNodes, id, () => [], p.Types.StringList);
  for (const flow of layoutFlows) {
    const source2 = sourceId(flow), target2 = targetId(flow);
    if (p.ContainsNode(feedback, flow))
      continue;
    if (byId.ContainsKey(source2) && byId.ContainsKey(target2)) {
      outgoing.Get(source2).push(target2);
      incoming.Set(target2, p.AddInt32Unchecked(incoming.Get(target2), 1));
    }
  }
  const incomingStarts = [...filterSequence(layoutNodes, (node) => readNativeWorkflowNodeStencil(node) === "StartNoneEvent" && anyNativeListSequence(layoutFlows, (flow) => text3(flow.get("target")?.get("id") ?? null) === id(node)))];
  if (incomingStarts.length > 0) {
    const labels = [...p.OrderBy(mapNativeListSequence(incomingStarts, (node) => nativeWorkflowLayoutAliasOf(current, node)), (value) => value, "ordinal-string")].join("', '");
    throw new NativeChildRuntimeError("InvalidOperationException", `StartNoneEvent node(s) '${labels}' must not have incoming SequenceFlows. Recall and resubmission are platform-native behavior and must not be modeled as a connection back to StartNoneEvent.`);
  }
  const level = p.ToOrdinalDictionary(layoutNodes, id, () => 0, p.Types.Int32), queue = p.CreateStringQueue(p.OrderBy(mapNativeListSequence(filterSequence(incoming, (pair) => pair[1] === 0), (pair) => pair[0]), (value) => value, "ordinal-string")), remaining = p.CloneInt32OrdinalDictionary(incoming), visited = p.CreateOrdinalStringSet();
  while (queue.Count > 0) {
    const identity2 = queue.Dequeue();
    if (!visited.Add(identity2))
      continue;
    for (const target2 of outgoing.Get(identity2)) {
      level.Set(target2, Math.max(level.Get(target2), p.AddInt32Unchecked(level.Get(identity2), 1)));
      const left = p.SubtractInt32Unchecked(remaining.Get(target2), 1);
      remaining.Set(target2, left);
      if (left === 0)
        queue.Enqueue(target2);
    }
  }
  if (visited.Count !== layoutNodes.length)
    throw new NativeChildRuntimeError("InvalidOperationException", "Workflow layout could not resolve cyclic dependencies.");
  let regions = gateways.GetStructuredGatewayRegions(layoutFlows, feedback, byId, level, retry2, current);
  const maxLevel = p.MaxInt32(p.DefaultIfEmptyInt32(level.Values), (value) => value), layerX = p.CreateInt32Dictionary(p.Types.Double);
  layerX.Set(0, 100);
  for (let index = 1; index <= maxLevel; index++) {
    const maxFanIn = p.MaxInt32(p.DefaultIfEmptyInt32(mapNativeListSequence(filterSequence(layoutNodes, (node) => level.Get(id(node)) === index), (node) => incoming.Get(id(node)))), (value) => value), expansion = Math.max(0, p.SubtractInt32Unchecked(maxFanIn, 2)) * 36;
    layerX.Set(index, layerX.Get(index - 1) + 280 + expansion);
  }
  const components2 = topology.GetOrderedComponents(layoutNodes, layoutFlows, current);
  let componentCenter = 400, previousSpan = 0;
  for (const component of components2) {
    const maxNodes = p.MaxInt32(p.DefaultIfEmptyInt32Value(mapNativeListSequence(p.GroupByInt32(component, (node) => level.Get(id(node))), (group) => p.CountAll(group)), 1), (value) => value), span = p.SubtractInt32Unchecked(maxNodes, 1) * 180 + nativeWorkflowDefaultNodeHeight;
    if (previousSpan > 0)
      componentCenter += previousSpan / 2 + 140 + span / 2;
    for (const layer of p.OrderBy(p.GroupByInt32(component, (node) => level.Get(id(node))), (group) => group.Key, "int32")) {
      let preferredY = function(node) {
        const identity2 = id(node), predecessors = [...mapNativeListSequence(filterSequence(layoutFlows, (flow) => !p.ContainsNode(feedback, flow) && targetId(flow) === identity2), (flow) => overlays.Geometry.PositionY(byId.Get(sourceId(flow))))];
        return predecessors.length === 0 ? componentCenter : p.AverageDouble(predecessors, (value) => value);
      };
      const ordered = [...p.ThenBy(p.OrderBy(filterSequence(layer, (node) => !retry2.ContainsKey(id(node))), preferredY, "double"), (node) => nativeWorkflowLayoutAliasOf(current, node), "ordinal-string")], preferred = [...mapNativeListSequence(ordered, preferredY)], positions = [...preferred];
      for (let index = 1; index < positions.length; index++)
        positions[index] = Math.max(p.ArrayGet(positions, index), p.ArrayGet(positions, index - 1) + Math.max(180, nativeWorkflowNodeHeight(p.ArrayGet(ordered, index - 1), p) + 60));
      if (ordered.length === 0)
        continue;
      const layerIndex = layer.Key, columnX = layerX.Get(layerIndex);
      const offset = p.AverageDouble(positions, (value) => value) - p.AverageDouble(preferred, (value) => value);
      for (let index = 0; index < ordered.length; index++) {
        const node = p.ArrayGet(ordered, index), position = new NativeJsonDomObject([], void 0, p.HashContext);
        position.set("x", NativeJsonDomValue.create(columnX, nativeJsonDomTypes.double, void 0, p.HashContext));
        position.set("y", NativeJsonDomValue.create(p.ArrayGet(positions, index) - offset, nativeJsonDomTypes.double, void 0, p.HashContext));
        node.set("position", position);
      }
    }
    previousSpan = span;
  }
  gateways.ApplyFanOutLaneAnchors(layoutFlows, feedback, byId, level, retry2, current, 180);
  const sequential = wrapping.TryApplySequentialBackbone(layoutNodes, layoutFlows, flows, feedback, byId, current);
  overlays.ApplyFeedbackLoopLanes(layoutNodes, feedback, byId, 180);
  let retryY = p.MinDouble(p.DefaultIfEmptyDouble(mapNativeListSequence(filterSequence(layoutNodes, (node) => !retry2.ContainsKey(id(node))), (node) => overlays.Geometry.PositionY(node)), 400), (value) => value) - 180;
  for (const [retryId, target2] of p.OrderBy(retry2, (pair) => nativeWorkflowLayoutAliasOf(current, byId.Get(pair[0])), "ordinal-string")) {
    const node = byId.Get(retryId), position = new NativeJsonDomObject([], void 0, p.HashContext);
    position.set("x", NativeJsonDomValue.create(nativeListObject(nativeListObject(byId.Get(target2).get("position")).get("x")).getValue(nativeJsonDomTypes.double), nativeJsonDomTypes.double, void 0, p.HashContext));
    position.set("y", NativeJsonDomValue.create(retryY, nativeJsonDomTypes.double, void 0, p.HashContext));
    node.set("position", position);
    retryY -= 180;
  }
  const corridors = sequential ? [] : p.OrderBy(filterSequence(layoutFlows, (flow) => !p.ContainsNode(feedback, flow) && !retry2.ContainsKey(targetId(flow))), corridorAlias, "ordinal-string");
  for (const flow of corridors) {
    const source2 = sourceId(flow), target2 = targetId(flow);
    if (p.SubtractInt32Unchecked(level.Get(target2), level.Get(source2)) <= 1)
      continue;
    const first2 = byId.Get(source2), second = byId.Get(target2), sourceY = overlays.Geometry.PositionY(first2);
    if (Math.abs(sourceY - overlays.Geometry.PositionY(second)) > 1)
      continue;
    const blockers = [...p.ThenBy(p.OrderBy(filterSequence(layoutNodes, (node) => {
      const identity2 = id(node);
      return level.Get(identity2) > level.Get(source2) && level.Get(identity2) < level.Get(target2) && Math.abs(overlays.Geometry.PositionY(node) - sourceY) <= 1;
    }), (node) => level.Get(id(node)), "int32"), id, "ordinal-string")];
    if (blockers.length === 0)
      continue;
    const lane = overlays.FindAvailableLaneY(layoutNodes, blockers, sourceY, 180);
    for (const blocker of blockers)
      setNativeWorkflowNodeLayoutCoordinate(blocker, "y", () => lane);
  }
  let slots = null, merges = [];
  if (!sequential) {
    slots = wrapping.BuildWrappedLevelSlots(layoutNodes, layoutFlows, level);
    const wrappedSlots = slots;
    const downgraded = [...filterSequence(regions, (region) => !gateways.IsStructuredGatewayRegionEligibleAfterWrapping(region, level, wrappedSlots))];
    regions = [...p.ExceptGatewayRegions(regions, downgraded)];
    merges = gateways.GetStructuredGatewayMergeRegions(layoutFlows, feedback, byId, level, slots, retry2, [...concatNativeListSequence(regions, downgraded)]);
    const wrappedNodes = [...filterSequence(layoutNodes, (node) => !retry2.ContainsKey(id(node)))];
    wrapping.ApplyLayeredWrapping(wrappedNodes, level, slots);
    wrapping.AlignAndSeparateWrappedLanes(wrappedNodes, layoutFlows, feedback, level, slots, retry2, 180, regions, p.CreateOrdinalStringSet(mapNativeListSequence(merges, (region) => region.GatewayId)), p.CreateOrdinalStringSet(mapNativeListSequence(downgraded, (region) => region.JoinId)));
    gateways.AlignCrossRowGatewayMainPaths(layoutFlows, feedback, byId, level, slots, retry2);
    gateways.ApplyStructuredGatewayMergeAnchors(merges, layoutFlows, feedback, byId, level, slots, retry2);
    overlays.MoveSignalBranchesToFirstRows(nodes, flows, current);
    for (let compactionRound = 0; compactionRound < 2; compactionRound++) {
      wrapping.CompactWrappedRows(wrappedNodes, level, slots, 180);
      gateways.ApplyStructuredGatewayLaneAnchors(regions, layoutFlows, feedback, byId, level, slots, retry2, 180, current);
      gateways.ApplyStructuredGatewayMergeAnchors(merges, layoutFlows, feedback, byId, level, slots, retry2);
    }
    gateways.CompactStructuredGatewayMergeContinuations(merges, wrappedNodes, layoutFlows, feedback, byId, level, slots, retry2);
  }
  overlays.PlaceTerminalRetryNodes(layoutNodes, retry2, byId, 180, current);
  const rejectionGroups = rejection.GetRejectEndGroups(flows, byId, current);
  if (await ensureRejectCapacity(rejectionGroups.length))
    return null;
  overlays.ExpandStraightHorizontalFlowSpacingForLabels(layoutNodes, layoutFlows, byId, level);
  overlays.ApplyLoopBodyLayout(nodes, flows, current);
  const ordinaryObstacles = overlays.CollectRoutingObstacles([...concatNativeListSequence(layoutNodes, filterSequence(nodes, (node) => readNativeWorkflowNodeStencil(node) === "LoopBody"))]), routingObstacles = overlays.CollectRoutingObstacles(nodes), visualRows = buildVisualRows(), channelFlows = rejection.ArrangeRejectEnds(nodes, flows, byId, current, rejectionGroups, visualRows), rejectionFlows = [...filterSequence(flows, (flow) => topology.IsRejectEndFlow(flow, byId))], channelEnds = p.CreateOrdinalStringSet(mapNativeListSequence(filterSequence(flows, (flow) => channelFlows.Contains(id(flow))), targetId)), protectedEnds = p.CreateOrdinalStringSet(channelEnds);
  protectedEnds.UnionWith(mapNativeListSequence(filterSequence(p.GroupByString(rejectionFlows, targetId, "ordinal"), (group) => p.CountAll(p.DistinctOrdinalString(mapNativeListSequence(group, sourceId))) > 1), (group) => group.Key));
  const routeRegions = [...p.DistinctByOrdinalString(concatNativeListSequence(merges, mapNativeListSequence(regions, (region) => new NativeWorkflowStructuredGatewayMergeRegion(region.GatewayId, region.JoinId, [...p.DistinctOrdinalString(mapNativeListSequence(region.Branches, (branch) => p.LastOrDefaultString(nativeListObject(branch).Path) ?? region.GatewayId))]))), (region) => region.GatewayId)];
  routeOrdinary();
  for (let clearanceAttempt = 0; clearanceAttempt < 8; clearanceAttempt++) {
    if (!overlays.ResolveTerminalConnectorClearance(nodes, layoutFlows, byId, protectedEnds))
      break;
    routeOrdinary();
  }
  const adjustments = overlays.ResolvePositionConflicts(nodes, current);
  if (adjustments.length > 0)
    routeOrdinary();
  for (const flow of filterSequence(rejectionFlows, (flow2) => channelFlows.Contains(id(flow2)))) {
    const source2 = byId.Get(sourceId(flow)), target2 = byId.Get(targetId(flow)), dx = nativeWorkflowNodeCenterX(target2, p) - nativeWorkflowNodeCenterX(source2, p), dy = nativeWorkflowNodeCenterY(target2, p) - nativeWorkflowNodeCenterY(source2, p);
    if (Math.abs(dx) <= 1 || Math.abs(dy) <= 1)
      continue;
    const direction = p.SignDouble(dx), channelX = nativeWorkflowNodeCenterX(source2, p) + direction * (nativeWorkflowNodeWidth(source2, p) / 2 + 36);
    const vertices = new NativeJsonDomArray(void 0, void 0, p.HashContext), first2 = new NativeJsonDomObject([], void 0, p.HashContext);
    first2.set("x", NativeJsonDomValue.create(channelX, nativeJsonDomTypes.double, void 0, p.HashContext));
    first2.set("y", NativeJsonDomValue.create(nativeWorkflowNodeCenterY(source2, p), nativeJsonDomTypes.double, void 0, p.HashContext));
    vertices.add(first2);
    const second = new NativeJsonDomObject([], void 0, p.HashContext);
    second.set("x", NativeJsonDomValue.create(channelX, nativeJsonDomTypes.double, void 0, p.HashContext));
    second.set("y", NativeJsonDomValue.create(nativeWorkflowNodeCenterY(target2, p), nativeJsonDomTypes.double, void 0, p.HashContext));
    vertices.add(second);
    flow.set("vertices", vertices);
  }
  obstacles.RouteBlockedAlignedFlows(routingObstacles, rejectionFlows, byId, layoutFlows);
  obstacles.RouteBlockedCrossLaneFlows(routingObstacles, rejectionFlows, byId, layoutFlows);
  return new NativeToolExecutionResult({ direction: "left-to-right", nodeCount: nodes.length, connectionCount: flows.length, resolvedPositionConflicts: adjustments });
  function corridorAlias(flow) {
    for (const [alias, reference2] of nativeListEnumerable(nativeListObject(current.State).Elements))
      if (nativeListObject(reference2).Id === id(flow))
        return alias;
    return null;
  }
  function routeOrdinary() {
    for (const flow of flows) {
      if (flow.get("pureEdge")?.getValue(nativeJsonDomTypes.boolean) === true)
        flow.remove("vertices");
      else
        flow.set("vertices", new NativeJsonDomArray(void 0, void 0, p.HashContext));
    }
    gatewayRouting.RouteStructuredGatewayMergeFlows(routeRegions, ordinaryObstacles, layoutFlows, byId);
    gatewayRouting.RouteGatewayFanOutFlows(ordinaryObstacles, [...p.ExceptNodes(layoutFlows, feedback)], byId);
    obstacles.RouteBlockedAlignedFlows(ordinaryObstacles, layoutFlows, byId);
    obstacles.RouteBlockedCrossLaneFlows(ordinaryObstacles, layoutFlows, byId);
    reverse.RouteAlignedReverseFlows(ordinaryObstacles, layoutFlows, byId, level, retry2, current);
  }
  function buildVisualRows() {
    if (slots !== null)
      return p.ToOrdinalDictionary(layoutNodes, id, (node) => nativeListObject(slots).Get(level.Get(id(node))).Row, p.Types.Int32);
    const tops = [...p.OrderBy(p.DistinctDouble(mapNativeListSequence(layoutNodes, nativeWorkflowNodeTop)), (value) => value, "double")];
    return p.ToOrdinalDictionary(layoutNodes, id, (node) => p.ArrayFindIndexDouble(tops, (value) => Math.abs(value - nativeWorkflowNodeTop(node)) <= 1), p.Types.Int32);
  }
}
async function ensureNativeWorkflowRejectEndCapacity(services, catalog, accessor, current, graph, required3, ct) {
  const indexed = await expandNativeWorkflowRejectEndCapacity(graph, current, services, required3, () => loadNativeWorkflowNodeBuildContract(catalog, "EndRejectEvent", services.ContractPrimitives, ct));
  if (indexed === null)
    return false;
  await saveNativeWorkflowNodeGraphDefinition(accessor, services.ContextType, graph, services, ct, indexed, current.State.AliasTargets);
  return true;
}
async function expandNativeWorkflowRejectEndCapacity(graph, current, services, required3, loadContract) {
  const p = services.Primitives, elements = nativeListObject(nativeListObject(graph).get("nodes")).asArray(), objects = [];
  for (const item of elements)
    if (item instanceof NativeJsonDomObject)
      objects.push(item);
  const nodes = [...filterSequence(objects, (node) => readNativeWorkflowNodeStencil(node) !== "SequenceFlow")], ends = [...p.OrderBy(filterSequence(nodes, (node) => readNativeWorkflowNodeStencil(node) === "EndRejectEvent"), (node) => nativeWorkflowLayoutAliasOf(current, node), "ordinal-string")];
  if (required3 <= ends.length || ends.length === 0)
    return null;
  const contract4 = await loadContract(), indexed = p.CloneElementReferencesOrdinal(nativeListObject(current.State).Elements), template = p.ArrayGet(ends, 0);
  let ordinal3 = p.AddInt32Unchecked(ends.length, 1);
  const needed = p.SubtractInt32Unchecked(required3, ends.length);
  for (let index = 0; index < needed; index++) {
    const clone = template.deepClone().asObject(), identity2 = services.GuidPrimitives.NewGuidString();
    clone.set("id", NativeJsonDomValue.create(identity2, nativeJsonDomTypes.string, void 0, p.HashContext));
    clone.set("resourceid", NativeJsonDomValue.create(identity2, nativeJsonDomTypes.string, void 0, p.HashContext));
    clone.set("incoming", new NativeJsonDomArray(void 0, void 0, p.HashContext));
    clone.set("outgoing", new NativeJsonDomArray(void 0, void 0, p.HashContext));
    const position = new NativeJsonDomObject([], void 0, p.HashContext);
    position.set("x", NativeJsonDomValue.create(0, nativeJsonDomTypes.int32, void 0, p.HashContext));
    position.set("y", NativeJsonDomValue.create(0, nativeJsonDomTypes.int32, void 0, p.HashContext));
    clone.set("position", position);
    const properties3 = clone.get("properties");
    if (properties3 instanceof NativeJsonDomObject)
      materializeNativeWorkflowGuidFields(properties3, contract4, true, services.GuidPrimitives);
    let alias;
    do {
      alias = "auto-reject-end-" + p.FormatInt32CurrentCulture(ordinal3);
      ordinal3 = p.AddInt32Unchecked(ordinal3, 1);
    } while (indexed.ContainsKey(alias));
    elements.add(clone);
    indexed.Add(alias, p.CreateWorkflowNodeElementReference(identity2, identity2, "EndRejectEvent", null));
  }
  return p.AsContextElementReferences(indexed);
}
var nativeWorkflowNodeLayoutHandlerParameters = [{ Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: false }];
var NativeWorkflowNodesLayoutTool = class _NativeWorkflowNodesLayoutTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_layout";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesLayoutTool.ToolName;
  }
  get EventDisplayName() {
    return "Layout Workflow Nodes";
  }
  get Description() {
    return "Apply a deterministic left-to-right layout that keeps a sequential main path on one row and separates lanes only when the business flow branches. Approval rejection routes share one Reject End per same-row group of up to three approval nodes. SequenceFlow routing is left to the frontend renderer.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["direction", "spacing"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler((ct) => {
      const catalog = this.bindings.GetResourceCatalog(context), accessor = this.bindings.GetAgentContextAccessor(context);
      return layoutNativeWorkflowNodes(this.bindings.GetExecutionBindings(context), catalog, accessor, ct);
    }, nativeWorkflowNodeLayoutHandlerParameters);
  }
};

// dist/runtime/standalone-workflow-layout-primitives.js
var items = (source2) => [...nativeListEnumerable(source2)];
var identity = (value) => value;
function compare(left, right) {
  if (left === right || Number.isNaN(left) && Number.isNaN(right))
    return 0;
  if (left === null || Number.isNaN(left))
    return -1;
  if (right === null || Number.isNaN(right))
    return 1;
  return left < right ? -1 : 1;
}
var Ordered = class {
  source;
  rules;
  NativeOrderedEnumerable = true;
  constructor(source2, rules) {
    this.source = source2;
    this.rules = rules;
  }
  *[Symbol.iterator]() {
    const keyed = items(this.source).map((value) => ({ value, keys: this.rules.map((rule2) => rule2.key(value)) }));
    keyed.sort((left, right) => {
      for (const [index, rule2] of this.rules.entries()) {
        const order = compare(left.keys[index], right.keys[index]);
        if (order)
          return rule2.descending ? -order : order;
      }
      return 0;
    });
    for (const entry of keyed)
      yield entry.value;
  }
};
function dictionary3(fallback, entries = [], keyOf = identity) {
  const values = /* @__PURE__ */ new Map();
  const result = {
    get Count() {
      return values.size;
    },
    get Keys() {
      return [...values.values()].map(([key]) => key);
    },
    get Values() {
      return [...values.values()].map(([, value]) => value);
    },
    [Symbol.iterator]: () => values.values(),
    Get(key) {
      const entry = values.get(keyOf(key));
      requireValue(entry, "WorkflowLayoutKeyMissing", "layout dictionary");
      return entry[1];
    },
    Set: (key, value) => {
      values.set(keyOf(key), [key, value]);
    },
    Add(key, value) {
      requireValue(!result.ContainsKey(key), "WorkflowLayoutDuplicateKey", "layout dictionary");
      result.Set(key, value);
    },
    ContainsKey: (key) => values.has(keyOf(key)),
    Remove: (key) => values.delete(keyOf(key)),
    TryGetValue(key) {
      const entry = values.get(keyOf(key));
      return { found: entry !== void 0, value: entry ? entry[1] : fallback };
    },
    GetValueOrDefault(key, defaultValue2 = fallback) {
      const entry = values.get(keyOf(key));
      return entry ? entry[1] : defaultValue2;
    }
  };
  for (const [key, value] of entries)
    result.Add(key, value);
  return result;
}
function set(source2, keyOf = identity) {
  const values = new Map([...source2 ?? []].map((value) => [keyOf(value), value]));
  return {
    get Count() {
      return values.size;
    },
    [Symbol.iterator]: () => values.values(),
    Contains: (value) => values.has(keyOf(value)),
    Add(value) {
      const key = keyOf(value);
      if (values.has(key))
        return false;
      values.set(key, value);
      return true;
    },
    Remove: (value) => values.delete(keyOf(value)),
    UnionWith(source3) {
      for (const value of nativeListEnumerable(source3))
        this.Add(value);
    }
  };
}
function type(name, is4) {
  return {
    name,
    is: (value) => is4(value),
    serialize: (value) => JSON.stringify(value),
    deserialize: (json25) => {
      const value = JSON.parse(json25);
      return is4(value) ? value : null;
    }
  };
}
var numberType = type("Double", (value) => typeof value === "number");
var types = {
  Int32: type("Int32", Number.isInteger),
  Double: numberType,
  Boolean: type("Boolean", (value) => typeof value === "boolean"),
  Node: type("JsonObject", (value) => value instanceof NativeJsonDomObject),
  NodeArray: type("JsonObject[]", Array.isArray),
  NodeList: type("List<JsonObject>", Array.isArray),
  StringArray: type("String[]", Array.isArray),
  StringList: type("List<String>", Array.isArray),
  WrappedLevelSlot: type("WrappedLevelSlot", (value) => value instanceof NativeWorkflowWrappedLevelSlot)
};
function defaultValue(descriptor) {
  const value = descriptor.name === "Double" || descriptor.name === "Int32" ? 0 : descriptor.name === "Boolean" ? false : null;
  return value;
}
function toDictionary(source2, key, value, descriptor) {
  return dictionary3(defaultValue(descriptor), items(source2).map((item) => [key(item), value(item)]));
}
function groupBy(source2, key) {
  const groups = /* @__PURE__ */ new Map();
  for (const value of nativeListEnumerable(source2)) {
    const groupId = key(value), group = groups.get(groupId);
    if (group)
      group.push(value);
    else
      groups.set(groupId, Object.assign([value], { Key: groupId }));
  }
  return [...groups.values()];
}
var distinct = (source2) => new Set(nativeListEnumerable(source2));
var defaultIfEmpty = (source2, fallback = 0) => {
  const values = items(source2);
  return values.length ? values : [fallback];
};
var sum = (source2, select) => items(source2).reduce((total, value) => total + select(value), 0);
var except = (source2, excluded) => {
  const seen = distinct(excluded);
  return [...distinct(source2)].filter((value) => !seen.has(value));
};
function extremum(source2, select, combine) {
  return items(source2).map(select).reduce((left, right) => combine(left, right));
}
function standaloneWorkflowLayoutPrimitives(hashContext) {
  return {
    HashContext: hashContext,
    Types: types,
    StringType: type("String", (value) => typeof value === "string"),
    ToOrdinalDictionary: toDictionary,
    ToInt32Dictionary: toDictionary,
    CreateOrdinalDictionary: (descriptor, entries) => dictionary3(defaultValue(descriptor), entries ?? []),
    CreateInt32Dictionary: (descriptor, entries) => dictionary3(defaultValue(descriptor), entries ?? []),
    CreateNodeDictionary: (descriptor) => dictionary3(defaultValue(descriptor)),
    CreateStringPairDictionary: (descriptor) => dictionary3(defaultValue(descriptor), [], JSON.stringify),
    CloneInt32OrdinalDictionary: (values) => dictionary3(0, values),
    CloneElementReferencesOrdinal: (values) => dictionary3(null, [...values ?? []].map(([key, value]) => {
      requireValue(value, "WorkflowLayoutReferenceMissing", key);
      return [key, value];
    })),
    AsContextElementReferences: (values) => new Map([...values].map(([key, value]) => [key, value])),
    AsOrdinalStringReadonlyMap: (values) => new Map([...values].map(([key, value]) => [key, value])),
    CreateWorkflowNodeElementReference: (Id, ResourceId, StencilId, ContainerId) => ({ Id, ResourceId, StencilId, ContainerId }),
    CreateOrdinalStringSet: set,
    CreateObjectSet: set,
    CreateInt32Set: set,
    CreateDoublePairSet: () => set(void 0, JSON.stringify),
    CreateStringQueue(source2) {
      const values = [...source2 ?? []];
      let head = 0;
      return {
        get Count() {
          return values.length - head;
        },
        Enqueue: (value) => {
          values.push(value);
        },
        Dequeue() {
          requireValue(head < values.length, "WorkflowLayoutQueueEmpty", "layout queue");
          return values[head++];
        },
        TryDequeue: () => head < values.length ? { found: true, value: values[head++] } : { found: false, value: null }
      };
    },
    OrderBy: (source2, key, _, descending) => new Ordered(source2, [{ key, descending }]),
    ThenBy(source2, key, _, descending) {
      requireValue(source2 instanceof Ordered, "WorkflowLayoutOrderMissing", "layout ordering");
      return new Ordered(source2.source, [...source2.rules, { key, descending }]);
    },
    GroupByInt32: groupBy,
    GroupByString: groupBy,
    First(source2, predicate = () => true) {
      for (const value of nativeListEnumerable(source2))
        if (predicate(value))
          return value;
      throw new Error("Workflow layout expected an element.");
    },
    FirstOrDefault(source2, fallback, predicate = () => true) {
      for (const value of nativeListEnumerable(source2))
        if (predicate(value))
          return value;
      return fallback;
    },
    Count: (source2, predicate) => items(source2).filter(predicate).length,
    CountAll: (source2) => items(source2).length,
    DistinctByOrdinalString: (source2, key) => groupBy(source2, key).map((group) => group[0]),
    DistinctOrdinalString: (source2) => [...distinct(source2)].map((value) => value),
    DistinctInt32: distinct,
    DistinctDouble: distinct,
    ContainsNode: (source2, value) => items(source2).includes(value),
    ContainsOrdinalString: (source2, value) => items(source2).includes(value),
    DefaultIfEmptyInt32: defaultIfEmpty,
    DefaultIfEmptyInt32Value: defaultIfEmpty,
    DefaultIfEmptyDouble: defaultIfEmpty,
    ExceptNodes: except,
    ExceptGatewayRegions: except,
    MaxInt32: (source2, select) => extremum(source2, select, Math.max),
    MaxDouble: (source2, select) => extremum(source2, select, Math.max),
    MinDouble: (source2, select) => extremum(source2, select, Math.min),
    MinInt32: (source2, select) => extremum(source2, select, Math.min),
    MinOrdinalString: (values) => items(values).filter((value) => value !== null).sort(compare)[0] ?? null,
    SumDouble: sum,
    SumInt32: sum,
    AverageDouble(source2, select) {
      const values = items(source2);
      return sum(values, select) / values.length;
    },
    AddInt32Unchecked: (left, right) => left + right | 0,
    SubtractInt32Unchecked: (left, right) => left - right | 0,
    MultiplyInt32Unchecked: Math.imul,
    DivideInt32: (left, right) => Math.trunc(left / right),
    RoundDoubleToInt32: (value) => value - Math.floor(value) === 0.5 ? Math.round(value / 2) * 2 : Math.round(value),
    CompareDouble: compare,
    SignDouble: Math.sign,
    FormatInt32CurrentCulture: String,
    GetAlignedRouteOrientations: () => [NativeWorkflowAlignedRouteOrientation.Horizontal, NativeWorkflowAlignedRouteOrientation.Vertical],
    Int64ToDouble: Number,
    DecimalToDouble: (value) => Number(value.coefficient) * 10 ** -value.scale * (value.negative ? -1 : 1),
    Skip: (values, count) => items(values).slice(Math.max(count, 0)),
    Take: (values, count) => items(values).slice(0, Math.max(count, 0)),
    SkipLast: (values, count) => count > 0 ? items(values).slice(0, -count) : items(values),
    LastOrDefaultString: (values) => items(values).at(-1) ?? null,
    ArrayFindIndexDouble: (values, predicate) => values.findIndex(predicate),
    ArrayGet: (values, index) => values[index],
    ReadOnlyListGet: (values, index) => values[index],
    ReadOnlyListCount: (values) => values.length,
    SelectIndexed: (values, select) => items(values).map(select),
    SequenceEqualInt32(left, right) {
      const first2 = items(left), second = items(right);
      return first2.length === second.length && first2.every((value, index) => value === second[index]);
    },
    SingleNode(values) {
      const nodes = items(values);
      requireValue(nodes.length === 1, "WorkflowLayoutNodeCount", "layout nodes");
      return nodes[0];
    },
    Range: (start, count) => Array.from({ length: count }, (_, index) => start + index),
    Zip(first2, second, select) {
      const right = items(second);
      return items(first2).slice(0, right.length).map((value, index) => select(value, right[index]));
    }
  };
}

// dist/runtime/standalone-workflow-layout.js
async function layoutStandaloneApprovalWorkflow(body, resources, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(body.childshapes), "WorkflowNodeResultSchemaInvalid", "childshapes");
  assertJson(body.childshapes);
  const hashContext = new NativeJsonDomHashContext(randomBytes(8).readBigUInt64LE());
  const Primitives = standaloneWorkflowLayoutPrimitives(hashContext);
  const Outcomes = {
    RegexServices: { cultureName: "", clock: { tickCount64: () => BigInt(Math.floor(performance.now())) } },
    RegexTimeoutMilliseconds: 5e3,
    NewGuidString: randomUUID8,
    Expression: {
      HashContext: hashContext,
      InvariantTextContext: null,
      HtmlEncode: (value) => value === null ? null : workflowExpressionHtmlEncode(value),
      HtmlDecode: (value) => value === null ? null : decodeStandaloneWorkflowHtml(value),
      Substring: (value, start, length) => value.slice(start, start + length),
      ConvertToInt32FromBase: (value, base2) => Number.parseInt(value, base2),
      FormatCurrentCultureInt64: String
    },
    ToDictionaryOrdinal: (source2, select) => new Map([...source2].map((node) => [select(node), node])),
    GetValueOrDefault: (source2, key, fallback) => key === null ? fallback : source2?.get(key) ?? fallback
  };
  const graph = NativeJsonDomNode.parse(JSON.stringify({ nodes: body.childshapes }), void 0, {}, hashContext).asObject();
  let elements = new Map(workflowGraphElements(body.childshapes).map((node) => [node.id, { Id: node.id, ResourceId: node.resourceid, StencilId: node.stencil.id, ContainerId: null }]));
  for (; ; ) {
    signal?.throwIfAborted();
    const current = { State: { Elements: elements } };
    const result = await arrangeNativeWorkflowGraph(graph, current, { Primitives, Outcomes }, async (required3) => {
      const expanded = await expandNativeWorkflowRejectEndCapacity(graph, current, { Primitives, GuidPrimitives: Outcomes }, required3, async () => {
        const schema = requireFixedResource(resources, "schemas/workflow/node/EndRejectEvent/schema.json", "Schema");
        return readNativeWorkflowNodeBuildContract(schema.content, "EndRejectEvent", {
          HashContext: hashContext,
          TrimStart: (value) => value.trimStart(),
          TryParseInvariantDecimalNumber: (value) => tryReadNativeJsonDecimal(trimBuilderWhitespace(value)) ?? null,
          TryParseInvariantInt32Integer: (value) => {
            const text26 = trimBuilderWhitespace(value), number = Number(text26);
            return /^[+-]?\d+$/u.test(text26) && number >= -2147483648 && number <= 2147483647 ? number : null;
          },
          TryParseBoolean: (value) => {
            const text26 = trimBuilderWhitespace(value).toLowerCase();
            return text26 === "true" ? true : text26 === "false" ? false : null;
          }
        });
      });
      if (expanded === null)
        return false;
      elements = expanded;
      return true;
    });
    if (result === null)
      continue;
    requireValue(result.Status === NativeToolExecutionStatus.Completed, "WorkflowNodeValidationFailed", JSON.stringify(result.Content));
    signal?.throwIfAborted();
    const { nodes } = JSON.parse(graph.toJsonString());
    normalizeWorkflowAgentInputs(nodes, resources);
    return { ...body, childshapes: nodes };
  }
}

// dist/runtime/native-workflow.js
deepFreeze(native_workflow_generated_default);
function graphLayoutInputs(nodes) {
  return nodes.map(({ id: id3, stencil, source: source2, target: target2, children, bodyRef, position, vertices, size }) => [
    id3,
    stencil.id,
    source2 ?? null,
    target2 ?? null,
    bodyRef ?? null,
    position ?? null,
    vertices ?? null,
    size ?? null,
    graphLayoutInputs(children ?? [])
  ]);
}
function analyzeWorkflowSaveResponse(response2) {
  const body = object(parseMcpBody(response2), "response");
  assertJson(body);
  requireValue(typeof body.Status === "number" && Number.isInteger(body.Status), "InvalidWorkflowResponseStatus", "Status");
  return deepFreeze({
    status: body.Status === 0 ? "Unknown" : "Failed",
    callAcknowledged: body.Status === 0,
    actualStatus: body.Status,
    receipt: body.Receipt ?? null,
    partialReceipts: Array.isArray(body.PartialReceipts) ? body.PartialReceipts : [],
    rawResponse: structuredClone(body),
    formalIdentity: null,
    autoReplay: false
  });
}
function permittedScopes(allowedScopes, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(allowedScopes), "WorkflowAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...allowedScopes]), normalized = normalizedScopes(fixed);
  for (const path2 of WORKFLOW_RESOURCE_PATHS)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  return fixed;
}
async function workflowResources(resourceCatalog, allowedScopes, signal) {
  return (await workflowResourceSource(resourceCatalog, allowedScopes, signal)).resources;
}
async function initializeCurrentWorkflowDefinition(catalog, allowedScopes, input2, signal) {
  requireValue(Array.isArray(allowedScopes), "WorkflowAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze(structuredClone(input2)), scopes = [...allowedScopes];
  const authority = await openCurrentResourceAuthority(catalog, signal);
  const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(WORKFLOW_VARIABLE_SCHEMA, scopes, signal);
  return initializeWorkflowDefinition(fixed, [{ relativePath, content, contentHash: contentHash2, kind: kind2 }]);
}
async function evaluateCurrentWorkflowFormula(catalog, allowedScopes, expressionJson, frames3, state2, signal) {
  const { resources } = await readWorkflowFormulaResources(catalog, allowedScopes, signal);
  const schema = (path2) => requireFixedResource(resources, path2, "Schema");
  const validator = new WorkflowFormulaValidator({
    resultSchema: schema("agents/workflow-agent/formula-agent/schemas/result.schema.json"),
    catalog: schema("schemas/workflow/formula/schema.json"),
    functionIndex: schema("schemas/workflow/function/index.json"),
    functionSchemas: resources.filter((resource) => /^schemas\/workflow\/function\/[^/]+\/schema\.json$/.test(resource.relativePath))
  });
  signal?.throwIfAborted();
  return evaluateWorkflowFormulaSubmission(expressionJson, validator, frames3, state2);
}
async function workflowResourceSource(resourceCatalog, allowedScopes, signal) {
  return readCompleteWorkflowResources(resourceCatalog, permittedScopes(allowedScopes, signal), signal);
}
var NativeWorkflowAdapter = class {
  connection;
  publication;
  dependencies;
  standaloneCreate;
  snapshotContexts = /* @__PURE__ */ new WeakMap();
  preparationContexts = /* @__PURE__ */ new WeakMap();
  constructor(connection3, pluginRelease, dependencies = {}) {
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "WorkflowAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    this.dependencies = Object.freeze({ ...dependencies });
    if (pluginRelease?.appEnvironment) {
      this.publication = captureAppPluginPublication(pluginRelease);
      requireValue(this.publication.environment === connection3.environment && this.publication.endpoint === connection3.endpoint && this.publication.host === connection3.host, "WorkflowPublicationBindingMismatch", "publication/connection");
    }
    this.standaloneCreate = Boolean(this.publication && pluginRelease?.capabilities.workflowStandaloneCreate === true);
    Object.defineProperty(this, "connection", { writable: false, configurable: false });
    Object.defineProperty(this, "publication", { value: this.publication, enumerable: true, writable: false, configurable: false });
  }
  capabilities() {
    const nodeContextHostInstalled = !!this.dependencies.nodeContexts && typeof this.dependencies.nodeContexts.capture === "function" && typeof this.dependencies.nodeContexts.restore === "function";
    const nodeArtifactValidatorInstalled = hasOwnedWorkflowNodeRunValidation(this.dependencies.nodeContexts) || typeof this.dependencies.finalizedValidation?.validateNodeArtifacts === "function";
    const completeCreate = {
      nodeContextHostInstalled,
      nodeArtifactValidatorInstalled,
      dependenciesInstalled: this.standaloneCreate || nodeContextHostInstalled && nodeArtifactValidatorInstalled,
      bundledNodeRunProducer: false,
      requiresOriginalOwnedNodeRun: !this.standaloneCreate,
      ...this.standaloneCreate ? { standaloneNodeValidation: true } : {},
      blockers: this.standaloneCreate ? [] : [
        ...nodeContextHostInstalled ? [] : ["WorkflowNodeContextHostUnavailable"],
        ...nodeArtifactValidatorInstalled ? [] : ["NodeArtifacts.FormulaExpressionAndNestedProperties"]
      ]
    };
    return deepFreeze({
      object: "workflow.approval",
      workflowType: 2,
      prepareCreate: true,
      offlineRenameUpdate: true,
      completeCreate,
      nativeSubmit: false,
      nativeBaselineRead: false,
      strictIdentityConfirmed: false,
      automaticReadback: false,
      automaticReplay: false,
      publication: false,
      runtimeProven: false,
      saveSemantics: native_workflow_generated_default.saveSemantics,
      nativeCodec: "Type2OriginalPagesSaveOnly",
      nativePreparation: this.publication !== void 0,
      capabilityScope: "PreparationOnly",
      directSubmitBlockers: ["WorkflowIdentityReceiptUnconfirmed"],
      nativeBlockers: completeCreate.blockers
    });
  }
  requirePublication() {
    requireValue(this.publication, "WorkflowPublicationRequired", "verifiedPluginRelease/appEnvironment");
    return this.publication;
  }
  async prepareNativeCreateContext(resourceCatalog, reads, input2, allowedScopes, signal) {
    const scopes = permittedScopes(allowedScopes, signal), publication2 = this.requirePublication();
    exact(input2, ["workflow", "nativeIds"], ["nodeContextRef", "nodeSource", "emailExpressions"], "input");
    const fixed = deepFreeze(structuredClone(input2));
    requireValue(fixed.nodeSource === void 0 && fixed.emailExpressions === void 0 || fixed.nodeSource === "Standalone" && fixed.nodeContextRef === void 0, "WorkflowNodeSourceInvalid", "nodeSource/nodeContextRef/emailExpressions");
    const snapshot = await this.prepareCreateSnapshot(resourceCatalog, reads, fixed.workflow, scopes, signal, fixed.nodeContextRef, fixed.nodeSource === "Standalone" ? fixed.emailExpressions === void 0 ? {} : { emailExpressions: fixed.emailExpressions } : void 0);
    const capability2 = this.snapshotContexts.get(snapshot);
    const candidate3 = prepareNativeApprovalCreate(snapshot.candidate, snapshot.principal, publication2, fixed.nativeIds, signal, workflowNodeRunValidation(capability2, this.dependencies.finalizedValidation));
    return this.nativeContext({ operation: "Create", snapshot, nativeIds: fixed.nativeIds }, candidate3, capability2);
  }
  async prepareDraftDefinitionEdit(resourceCatalog, input2, allowedScopes, signal) {
    const { candidate: candidate3, changedPaths, source: source2, snapshot, baselineReadHash } = await this.prepareDraftEditContext(resourceCatalog, input2, allowedScopes, signal);
    return deepFreeze({
      kind: "ApprovalDraftDefinitionEdit",
      operation: "Update",
      target: candidate3.target,
      changedPaths,
      definition: candidate3.definition,
      request: candidate3.request,
      requestHash: candidate3.requestHash,
      baselineReadHash,
      resourceRelease: source2.release,
      originalNodeSnapshotHash: snapshot.snapshotHash,
      nativeSubmit: false
    });
  }
  async prepareDraftEditContext(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = permittedScopes(allowedScopes, signal), publication2 = this.requirePublication();
    assertJson(input2);
    exact(input2, ["target", "baselineRead", "principalRead"], ["forms", "nodeContextRef", "nodes", "listFieldAdditions", "variables", "emailExpressions"], "input");
    const fixed = deepFreeze(structuredClone(input2)), result = object(parseMcpBody(fixed.baselineRead), "baselineRead");
    requireValue(fixed.baselineRead.isError !== true && result.Status === 0, "WorkflowNativeBaselineUnconfirmed", "baselineRead");
    const baseline = object(result.Data, "baseline");
    assertJson(baseline);
    const principal = workflowPrincipalFromCurrentUser(fixed.principalRead);
    requireValue(fixed.emailExpressions === void 0 || !fixed.nodeContextRef, "WorkflowNodeSourceInvalid", "nodeContextRef/emailExpressions");
    const reuseGraph = fixed.nodes === void 0 && fixed.nodeContextRef === void 0 && (fixed.variables !== void 0 || fixed.forms !== void 0 || fixed.listFieldAdditions !== void 0);
    requireValue(reuseGraph || fixed.nodes !== void 0 !== (fixed.nodeContextRef !== void 0), "WorkflowDraftGraphRequired", "nodes/nodeContextRef");
    if (fixed.nodes !== void 0)
      requireValue(Array.isArray(fixed.nodes), "InvalidWorkflowNodes", "nodes");
    const source2 = await (fixed.nodes || reuseGraph ? readStandaloneApprovalWorkflowResources : workflowResourceSource)(resourceCatalog, scopes, signal);
    const original = fixed.nodes || reuseGraph ? readNativeApprovalBaseline(baseline, fixed.target, publication2, signal).definition : void 0;
    let definition, emailExpressions;
    if (original) {
      const normalized = normalizeApprovalDraft(fixed.nodes ?? original.childshapes, source2.resources, fixed.emailExpressions);
      const { childshapes: childshapes2 } = normalized;
      emailExpressions = normalized.emailExpressions;
      definition = {
        ...original,
        variables: editApprovalVariables(original.variables, fixed.variables, fixed.listFieldAdditions),
        childshapes: childshapes2,
        pageurls: fixed.forms ?? original.pageurls
      };
      if (!reuseGraph && !same23(graphLayoutInputs(original.childshapes), graphLayoutInputs(childshapes2)))
        definition = await layoutStandaloneApprovalWorkflow(definition, source2.resources, signal);
    }
    const capability2 = definition ? finalizeStandaloneWorkflowNodes(this.standaloneIdentity(fixed.target, principal), definition, source2, emailExpressions, void 0, original) : await captureWorkflowNodeContext(this.dependencies.nodeContexts, this.nodeIdentity(fixed.nodeContextRef, fixed.target, principal), signal);
    const snapshot = workflowNodeContextSnapshot(capability2);
    const childshapes = snapshot.material.graph.nodes;
    this.bindNodeContext(capability2, fixed.target, childshapes, source2);
    const encoded = encodeApprovalDraftEdit(baseline, fixed.target, publication2, childshapes, fixed.forms, signal, fixed.listFieldAdditions, fixed.variables);
    validateNativeApprovalDefinition(encoded.candidate.definition, fixed.target, principal, {
      resources: source2.resources,
      finalizedContext: workflowNodeFinalizedContext(capability2)
    }, publication2, signal, workflowNodeRunValidation(capability2, this.dependencies.finalizedValidation));
    return deepFreeze({ ...encoded, principal, source: source2, snapshot, baselineReadHash: contentHash(fixed.baselineRead) });
  }
  async prepareNativeRenameContext(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = permittedScopes(allowedScopes, signal), publication2 = this.requirePublication();
    exact(input2, ["target", "baseline", "name", "principal"], [], "input");
    const fixed = deepFreeze(structuredClone(input2));
    const source2 = await workflowResourceSource(resourceCatalog, scopes, signal);
    const candidate3 = prepareNativeApprovalRename(fixed.baseline, fixed.name, fixed.target, publication2, signal);
    return this.nativeContext({ operation: "Rename", ...fixed, ...source2 }, candidate3);
  }
  nativeContext(source2, candidate3, capability2) {
    const material2 = {
      kind: "WorkflowNativePreparationContext",
      formatVersion: "1.0",
      connection: this.connection,
      publication: this.requirePublication(),
      factsHash: workflowNativeFactsHash,
      source: source2,
      candidate: candidate3
    };
    const context = deepFreeze(structuredClone({ ...material2, contextHash: contentHash(material2) }));
    if (capability2)
      this.preparationContexts.set(context, capability2);
    return context;
  }
  nodeContextForPreparation(context) {
    const capability2 = this.preparationContexts.get(context);
    requireValue(context.source.operation !== "Create" || !context.source.snapshot.nodeContextSnapshot || capability2, "WorkflowNodeContextCapabilityRequired", "preparation");
    return capability2;
  }
  async restoreNativeContext(resourceCatalog, context, allowedScopes, signal) {
    const scopes = permittedScopes(allowedScopes, signal), publication2 = this.requirePublication(), fixed = deepFreeze(structuredClone(context));
    assertJson(fixed);
    exact(fixed, ["kind", "formatVersion", "connection", "publication", "factsHash", "source", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(fixed.kind === "WorkflowNativePreparationContext" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.publication, publication2) && fixed.factsHash === workflowNativeFactsHash && sha256(contextHash) === contentHash(material2), "WorkflowNativeContextMismatch", "context");
    const source2 = fixed.source;
    let candidate3;
    let capability2;
    if (source2.operation === "Create") {
      exact(source2, ["operation", "snapshot", "nativeIds"], [], "source");
      const restored = await this.restorePreparation(resourceCatalog, source2.snapshot, scopes, signal);
      capability2 = this.snapshotContexts.get(restored);
      candidate3 = prepareNativeApprovalCreate(restored.candidate, restored.principal, publication2, source2.nativeIds, signal, workflowNodeRunValidation(capability2, this.dependencies.finalizedValidation));
    } else {
      requireValue(source2.operation === "Rename", "WorkflowNativeContextMismatch", "source/operation");
      exact(source2, ["operation", "target", "baseline", "name", "principal", "resources", "release", "builderBindings"], [], "source");
      const current = await workflowResourceSource(resourceCatalog, scopes, signal);
      requireValue(same23(source2.release, current.release) && same23(source2.resources, current.resources) && same23(source2.builderBindings, current.builderBindings), "WorkflowSnapshotMismatch", "resources/builderBindings");
      candidate3 = prepareNativeApprovalRename(source2.baseline, source2.name, source2.target, publication2, signal);
    }
    requireValue(same23(candidate3, fixed.candidate), "WorkflowNativeCandidateMismatch", "candidate");
    signal?.throwIfAborted();
    if (capability2)
      this.preparationContexts.set(fixed, capability2);
    return fixed;
  }
  /** Definition-only preparation. No artifact authorization, native envelope, or save capability. */
  async prepareCreate(resourceCatalog, reads, input2, allowedScopes, signal) {
    exact(input2, ["target", "name", "definitionJson"], ["description"], "input");
    const fixed = deepFreeze(structuredClone(input2));
    const principal = workflowPrincipalFromReads(deepFreeze(structuredClone(reads)), fixed.target);
    const { resources } = await workflowResourceSource(resourceCatalog, allowedScopes, signal);
    return prepareApprovalWorkflowDefinition({ ...fixed, principal, resources });
  }
  async prepareCreateSnapshot(resourceCatalog, reads, input2, allowedScopes, signal, nodeContextRef, standalone) {
    const scopes = permittedScopes(allowedScopes, signal), fixed = deepFreeze(structuredClone(input2));
    const fixedReads = deepFreeze(structuredClone(reads)), actor = workflowPrincipalFromReads(fixedReads, fixed.target);
    requireValue(fixed.finalizedContext === void 0, "WorkflowNodeContextCapabilityRequired", "generated.finalizedContext");
    requireValue(fixed.definitionJson, "WorkflowDefinitionRequired", "definitionJson");
    if (standalone)
      requireValue(this.standaloneCreate && !nodeContextRef, "WorkflowStandaloneCreateUnavailable", "release/nodeSource");
    else
      requireValue(nodeContextRef, "WorkflowDependencyIncomplete", "WorkflowNodeAgent.originalRun");
    const source2 = await this.preparationStage("read", async () => {
      const deadline = AbortSignal.timeout(6e4);
      const readSignal = signal ? AbortSignal.any([signal, deadline]) : deadline;
      try {
        return await (standalone ? readStandaloneApprovalWorkflowResources : workflowResourceSource)(resourceCatalog, scopes, readSignal);
      } catch (error2) {
        signal?.throwIfAborted();
        requireValue(!deadline.aborted, "WorkflowResourceReadTimedOut", "resources");
        throw error2;
      }
    });
    const definitionJson = standalone ? await this.preparationStage("build", () => layoutStandaloneApprovalWorkflow(fixed.definitionJson, source2.resources, signal)) : fixed.definitionJson;
    return this.preparationStage("validate", async () => {
      const capability2 = standalone ? finalizeStandaloneWorkflowNodes(this.standaloneIdentity(fixed.target, actor), definitionJson, source2, standalone.emailExpressions) : await captureWorkflowNodeContext(this.dependencies.nodeContexts, this.nodeIdentity(nodeContextRef, fixed.target, actor), signal);
      if (standalone)
        validateStandaloneWorkflowListMappings(definitionJson, fixedReads.listMetadata ?? []);
      this.bindNodeContext(capability2, fixed.target, definitionJson.childshapes, source2);
      const candidate3 = prepareApprovalWorkflow({
        ...fixed,
        definitionJson,
        principal: actor,
        resources: source2.resources,
        finalizedContext: workflowNodeFinalizedContext(capability2)
      }, workflowNodeRunValidation(capability2, this.dependencies.finalizedValidation));
      signal?.throwIfAborted();
      return this.snapshot(candidate3, actor, source2, capability2);
    });
  }
  async preparationStage(phase, work) {
    const observe3 = this.dependencies.observePreparation;
    await observe3?.(phase, "Started");
    const started = performance.now();
    let status = "Failed";
    try {
      const result = await work();
      status = "Finished";
      return result;
    } finally {
      await observe3?.(phase, status, performance.now() - started);
    }
  }
  async prepareOfflineUpdate(resourceCatalog, target2, baseline, actor, allowedScopes, signal) {
    return (await this.prepareOfflineUpdateSnapshot(resourceCatalog, target2, baseline, actor, allowedScopes, signal)).candidate;
  }
  async prepareOfflineUpdateSnapshot(resourceCatalog, target2, baseline, actor, allowedScopes, signal) {
    const scopes = permittedScopes(allowedScopes, signal), fixed = deepFreeze(structuredClone({ target: target2, baseline, actor }));
    const source2 = await workflowResourceSource(resourceCatalog, scopes, signal);
    const candidate3 = prepareApprovalWorkflowUpdate(fixed.target, fixed.baseline, fixed.actor, source2);
    signal?.throwIfAborted();
    return this.snapshot(candidate3, fixed.actor, source2);
  }
  snapshot(candidate3, principal, source2, capability2) {
    const material2 = {
      kind: "WorkflowPreparationSnapshot",
      formatVersion: "1.0",
      connection: this.connection,
      principal,
      release: source2.release,
      candidate: candidate3,
      builderBindings: source2.builderBindings,
      ...capability2 ? { nodeContextSnapshot: workflowNodeContextSnapshot(capability2) } : {}
    };
    const snapshot = deepFreeze(structuredClone({ ...material2, snapshotHash: contentHash(material2) }));
    if (capability2)
      this.snapshotContexts.set(snapshot, capability2);
    return snapshot;
  }
  /** Explicit restart/review: verify the original release without replacing captured content with new disk data. */
  async restorePreparation(resourceCatalog, snapshot, allowedScopes, signal) {
    const scopes = permittedScopes(allowedScopes, signal), fixed = deepFreeze(structuredClone(snapshot));
    assertJson(fixed);
    exact(fixed, ["kind", "formatVersion", "connection", "principal", "release", "candidate", "snapshotHash", "builderBindings"], ["nodeContextSnapshot"], "snapshot");
    const { snapshotHash, ...material2 } = fixed;
    requireValue(fixed.kind === "WorkflowPreparationSnapshot" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.release, resourceCatalog.lock) && sha256(snapshotHash) === contentHash(material2), "WorkflowSnapshotMismatch", "snapshot");
    const readSource = fixed.nodeContextSnapshot?.kind === "StandaloneWorkflowNodeSnapshot" ? readStandaloneApprovalWorkflowResources : workflowResourceSource;
    const current = await readSource(resourceCatalog, scopes, signal);
    requireValue(same23(fixed.candidate.resources, current.resources) && same23(fixed.builderBindings ?? null, current.builderBindings ?? null), "WorkflowSnapshotMismatch", "resources/builderBindings");
    let capability2;
    if (fixed.candidate.operation === "Create") {
      requireValue(fixed.nodeContextSnapshot, "WorkflowNodeContextCapabilityRequired", "snapshot.nodeContextSnapshot");
      capability2 = await this.restoreNodeContext(fixed.nodeContextSnapshot, fixed.principal, fixed.candidate.target, current, signal, fixed.candidate.definition.definitionJson);
    } else
      requireValue(fixed.nodeContextSnapshot === void 0, "WorkflowNodeContextOutsideCompleteCreate", "snapshot.nodeContextSnapshot");
    this.validateCandidate(fixed.candidate, fixed.principal, scopes, signal, capability2);
    if (capability2)
      this.snapshotContexts.set(fixed, capability2);
    signal?.throwIfAborted();
    return fixed;
  }
  validateCandidate(prepared2, actor, allowedScopes, signal, capability2) {
    permittedScopes(allowedScopes, signal);
    assertJson(prepared2);
    exact(prepared2, ["kind", "operation", "target", "definition", "diff", "resources"], ["baseline", "createName", "createDefinition", "createDescription", "constructionMode", "finalizedContext"], "prepared");
    requireValue(["Create", "Update"].includes(prepared2.operation) && (prepared2.operation === "Update" ? prepared2.baseline !== void 0 : prepared2.baseline === void 0), "InvalidWorkflowCandidate", "operation/baseline");
    requireValue(prepared2.kind === "WorkflowCandidate", "InvalidWorkflowCandidate", "kind");
    requireValue(prepared2.operation === "Create" || prepared2.createName === void 0, "InvalidWorkflowCandidate", "createName");
    validateResourceContents(prepared2.resources);
    const complete = prepared2.operation === "Create";
    requireValue(complete ? prepared2.constructionMode === "CompleteFinalized" : prepared2.constructionMode === void 0, "InvalidWorkflowCandidate", "constructionMode");
    if (complete) {
      requireValue(capability2, "WorkflowNodeContextCapabilityRequired", "candidate");
      const nodes = prepared2.definition.definitionJson.childshapes;
      assertJson(nodes);
      assertWorkflowNodeContextDefinition(capability2, prepared2.target, nodes);
      requireValue(same23(prepared2.finalizedContext, workflowNodeFinalizedContext(capability2)), "WorkflowNodeContextDefinitionMismatch", "finalizedContext");
    } else
      requireValue(prepared2.finalizedContext === void 0, "WorkflowNodeContextOutsideCompleteCreate", "candidate");
    const expected = prepared2.operation === "Update" ? prepareApprovalWorkflowUpdate(prepared2.target, prepared2.baseline, actor, prepared2) : prepareApprovalWorkflow({
      target: prepared2.target,
      ...prepared2.createName === void 0 ? {} : { name: prepared2.createName },
      principal: actor,
      resources: prepared2.resources,
      ...prepared2.finalizedContext === void 0 ? {} : { finalizedContext: prepared2.finalizedContext },
      ...prepared2.createDescription === void 0 ? {} : { description: prepared2.createDescription },
      ...prepared2.createDefinition ? { definitionJson: prepared2.createDefinition } : {}
    }, workflowNodeRunValidation(capability2, this.dependencies.finalizedValidation));
    requireValue(same23(prepared2.definition, expected.definition) && same23(prepared2.diff, expected.diff), "WorkflowCandidateDiffMismatch", "diff");
    signal?.throwIfAborted();
  }
  nodeIdentity(ref, target2, principal) {
    exact(ref, ["tenantId", "planId", "nodeRunId"], [], "nodeContextRef");
    requireValue(isNativeHost(this.connection.host), "WorkflowNodeContextIdentityMismatch", "host");
    return { ...this.connection, ...ref, principalId: principal.id, target: target2 };
  }
  bindNodeContext(capability2, target2, nodes, source2) {
    assertJson(nodes);
    requireValue(Array.isArray(nodes), "InvalidWorkflowNodes", "nodes");
    const binding2 = source2.builderBindings?.find((value) => value.agentType === "WorkflowNodeAgent");
    requireValue(binding2, "WorkflowBuilderSnapshotRequired", "WorkflowNodeAgent");
    assertWorkflowNodeContextDefinition(capability2, target2, nodes);
    assertWorkflowNodeContextResourceSource(capability2, source2.release, binding2);
  }
  standaloneIdentity(target2, principal) {
    const { host } = this.connection;
    requireValue(this.standaloneCreate && isNativeHost(host), "WorkflowStandaloneCreateUnavailable", "release");
    return { ...this.connection, host, principalId: principal.id, target: target2 };
  }
  async restoreNodeContext(snapshot, principal, target2, source2, signal, body, editBaseline) {
    if (snapshot.kind === "StandaloneWorkflowNodeSnapshot") {
      signal?.throwIfAborted();
      requireValue(body, "WorkflowDefinitionRequired", "definitionJson");
      return finalizeStandaloneWorkflowNodes(this.standaloneIdentity(target2, principal), body, source2, snapshot.material.emailExpressions, snapshot, editBaseline && readNativeApprovalBaseline(editBaseline, target2, this.requirePublication(), signal).definition);
    }
    const { tenantId, planId, nodeRunId } = snapshot.material.identity;
    const capability2 = await restoreWorkflowNodeContext(this.dependencies.nodeContexts, this.nodeIdentity({ tenantId, planId, nodeRunId }, target2, principal), snapshot, signal);
    this.bindNodeContext(capability2, target2, snapshot.material.graph.nodes, source2);
    return capability2;
  }
  /** Fail before exposing any action or transport arguments. No local Run is unlocked or fabricated. */
  submitHandoff() {
    requireValue(false, "WorkflowSaveContractUnconfirmed", "formalIdentityReceipt/WorkflowStoreDispatch");
  }
  /** Local native read fixtures do not satisfy the original Create identity/Store dependency. */
  prepareUpdateFromNativeBaseline() {
    requireValue(false, "WorkflowNativeBaselineUnconfirmed", "CreateIdentity/WorkflowStoreReceipt");
  }
};
var workflowContractHash = sha256(native_workflow_generated_default.contractHash);

// dist/runtime/native-scheduled-workflow.js
import { performance as performance9 } from "node:perf_hooks";
import { randomUUID as randomUUID9 } from "node:crypto";
deepFreeze(native_scheduled_workflow_generated_default);
function checkedScopes(allowedScopes, requirements2, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(allowedScopes), "ScheduledAllowedScopesRequired", "allowedScopes");
  requireValue(allowedScopes.every((scope2) => typeof scope2 === "string"), "ScheduledAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...allowedScopes]), normalized = normalizedScopes(fixed);
  for (const [path2] of requirements2)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  return fixed;
}
function scheduledWorkflowScopes(scopes, signal) {
  return checkedScopes(scopes, SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS, signal);
}
function scheduledWorkflowConstructionScopes(scopes, signal) {
  return checkedScopes(scopes, SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS, signal);
}
var validateFixedScheduledResources = validateScheduledWorkflowResources;
async function fixedResources(resourceCatalog, allowedScopes, requirements2, signal) {
  const scopes = checkedScopes(allowedScopes, requirements2, signal), authority = await openCurrentResourceAuthority(resourceCatalog, signal);
  const result = [];
  const paths2 = new Map(requirements2);
  for (const { path: path2 } of authority.manifest.files)
    if (/^schemas\/workflow\/node\/[^/]+\/schema\.json$/.test(path2))
      paths2.set(path2, "Schema");
    else if (path2.startsWith("schemas/control/") && path2.endsWith(".json") && scopeAllows(path2, scopes))
      paths2.set(path2, "Schema");
  for (const [path2, kind2] of paths2) {
    const { relativePath, content, contentHash: contentHash2, kind: actualKind } = await authority.read(path2, scopes, signal);
    requireValue(actualKind === kind2, "ScheduledResourceMetadataMismatch", path2);
    result.push({ relativePath, content, contentHash: contentHash2, kind: kind2 });
  }
  return deepFreeze(result);
}
async function scheduledWorkflowResources(catalog, scopes, signal) {
  const resources = await fixedResources(catalog, scopes, SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS, signal);
  validateFixedScheduledResources(resources);
  return resources;
}
async function scheduledWorkflowConstructionResources(catalog, scopes, signal) {
  const resources = await fixedResources(catalog, scopes, SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS, signal);
  validateScheduledWorkflowConstructionResources(resources);
  return resources;
}
var analyzeScheduledWorkflowSaveResponse = analyzeWorkflowSaveResponse;
var NativeScheduledWorkflowAdapter = class {
  logger;
  connection;
  publication;
  constructor(connection3, logger, pluginRelease) {
    this.logger = logger;
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "ScheduledAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    if (pluginRelease) {
      const publication2 = captureAppPluginPublication(pluginRelease);
      requireValue(publication2.environment === connection3.environment && publication2.host === connection3.host && publication2.endpoint === connection3.endpoint, "ScheduledPublicationMismatch", "connection/publication");
      this.publication = publication2;
    }
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "workflow.scheduled",
      workflowType: 3,
      offlineCreate: true,
      offlineRenameUpdate: true,
      settingsCodec: true,
      nativeCarrierRenameCodec: true,
      nativeCreateCodec: false,
      productDefinitionCodec: true,
      nativeRootMapping: "Unconfirmed",
      constructionSnapshots: true,
      preparationSnapshots: true,
      restoreOriginalRelease: true,
      nativeSubmit: false,
      nativeBaselineRead: false,
      formalIdentityConfirmed: false,
      publicationContract: true,
      publication: false,
      enablement: false,
      runtimeProven: false,
      automaticReadback: false,
      automaticReplay: false,
      saveSemantics: native_scheduled_workflow_generated_default.saveSemantics
    });
  }
  async observe(operation4, work) {
    const started = performance9.now(), requestId = randomUUID9(), context = { requestId, traceId: requestId, objectKind: "ScheduledWorkflow", operation: operation4 };
    this.logger?.log({ level: "INFO", event: "stage.started", component: "HostMcpAdapter", phase: "prepare", context });
    try {
      const result = await work();
      this.logger?.log({
        level: "INFO",
        event: "stage.finished",
        component: "HostMcpAdapter",
        phase: "prepare",
        context,
        status: "OfflineCandidate",
        durationMs: performance9.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 },
        details: { automaticReadback: false, automaticReplay: false }
      });
      return result;
    } catch (error2) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        phase: "prepare",
        context,
        durationMs: performance9.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 },
        errorCode: error2 instanceof ProtocolError ? error2.code : "ScheduledPreparationFailed"
      });
      throw error2;
    }
  }
  async prepareCreate(resourceCatalog, reads, input2, allowedScopes, signal) {
    return (await this.prepareCreateSnapshot(resourceCatalog, reads, input2, allowedScopes, signal)).candidate;
  }
  async prepareCreateSnapshot(resourceCatalog, reads, input2, allowedScopes, signal) {
    const scopes = scheduledWorkflowScopes(allowedScopes, signal);
    assertJson(input2);
    assertJson(reads);
    const fixed = deepFreeze(structuredClone(input2)), fixedReads = deepFreeze(structuredClone(reads));
    const binding2 = captureCatalogLock(resourceCatalog, "ScheduledReleaseNotFixed", signal);
    return this.observe("Create", async () => {
      validateScheduledCreateReads(fixedReads, fixed.target, fixed.name);
      const resources = await scheduledWorkflowResources(resourceCatalog, scopes, signal);
      const candidate3 = prepareScheduledWorkflow({ ...fixed, resources });
      binding2.check();
      signal?.throwIfAborted();
      return this.snapshot(candidate3, binding2.release);
    });
  }
  async prepareOfflineUpdate(resourceCatalog, target2, baseline, allowedScopes, signal) {
    return (await this.prepareOfflineUpdateSnapshot(resourceCatalog, target2, baseline, allowedScopes, signal)).candidate;
  }
  async prepareOfflineUpdateSnapshot(resourceCatalog, target2, baseline, allowedScopes, signal) {
    const scopes = scheduledWorkflowScopes(allowedScopes, signal);
    assertJson(target2);
    assertJson(baseline);
    const fixed = deepFreeze(structuredClone({ target: target2, baseline }));
    const binding2 = captureCatalogLock(resourceCatalog, "ScheduledReleaseNotFixed", signal);
    return this.observe("Update", async () => {
      const resources = await scheduledWorkflowResources(resourceCatalog, scopes, signal);
      const candidate3 = prepareScheduledWorkflowUpdate(fixed.target, fixed.baseline, { resources });
      binding2.check();
      signal?.throwIfAborted();
      return this.snapshot(candidate3, binding2.release);
    });
  }
  snapshot(candidate3, release) {
    const material2 = { kind: "ScheduledWorkflowPreparationSnapshot", formatVersion: "1.0", connection: this.connection, release, candidate: candidate3 };
    return deepFreeze(structuredClone({ ...material2, snapshotHash: contentHash(material2) }));
  }
  async restorePreparation(resourceCatalog, snapshot, allowedScopes, signal) {
    const scopes = scheduledWorkflowScopes(allowedScopes, signal);
    assertJson(snapshot);
    const fixed = deepFreeze(structuredClone(snapshot));
    exact(fixed, ["kind", "formatVersion", "connection", "release", "candidate", "snapshotHash"], [], "snapshot");
    const { snapshotHash, ...material2 } = fixed;
    requireValue(fixed.kind === "ScheduledWorkflowPreparationSnapshot" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.release, resourceCatalog.lock) && sha256(snapshotHash) === contentHash(material2), "ScheduledSnapshotMismatch", "snapshot");
    this.validateCandidate(fixed.candidate);
    requireValue(same23(fixed.candidate.resources, await scheduledWorkflowResources(resourceCatalog, scopes, signal)), "ScheduledSnapshotMismatch", "resources");
    signal?.throwIfAborted();
    return fixed;
  }
  async prepareNativeRenameContext(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = scheduledWorkflowScopes(allowedScopes, signal);
    assertJson(input2);
    const fixed = deepFreeze(structuredClone(input2));
    exact(fixed, ["target", "baseline", "name"], [], "input");
    const binding2 = captureCatalogLock(resourceCatalog, "ScheduledReleaseNotFixed", signal);
    requireValue(this.publication, "ScheduledPublicationRequired", "verifiedPluginRelease");
    const resources = await scheduledWorkflowResources(resourceCatalog, scopes, signal), source2 = { ...fixed, resources };
    const candidate3 = prepareNativeScheduledRename(fixed.baseline, fixed.name, fixed.target, this.publication, resources, signal);
    const material2 = {
      kind: "ScheduledWorkflowNativePreparationContext",
      formatVersion: "1.0",
      connection: this.connection,
      publication: this.publication,
      release: binding2.release,
      contractHash: scheduledNativeContractHash,
      source: source2,
      candidate: candidate3
    };
    binding2.check();
    signal?.throwIfAborted();
    return deepFreeze({ ...material2, contextHash: contentHash(material2) });
  }
  async restoreNativeContext(resourceCatalog, context, allowedScopes, signal) {
    const scopes = scheduledWorkflowScopes(allowedScopes, signal);
    assertJson(context);
    const fixed = deepFreeze(structuredClone(context));
    exact(fixed, ["kind", "formatVersion", "connection", "publication", "release", "contractHash", "source", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(this.publication && fixed.kind === "ScheduledWorkflowNativePreparationContext" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.publication, this.publication) && same23(fixed.release, resourceCatalog.lock) && fixed.contractHash === scheduledNativeContractHash && sha256(contextHash) === contentHash(material2), "ScheduledNativeContextMismatch", "context");
    exact(fixed.source, ["target", "baseline", "name", "resources"], [], "source");
    validateFixedScheduledResources(fixed.source.resources);
    const candidate3 = prepareNativeScheduledRename(fixed.source.baseline, fixed.source.name, fixed.source.target, this.publication, fixed.source.resources, signal);
    requireValue(same23(candidate3, fixed.candidate), "ScheduledNativeCandidateMismatch", "candidate");
    requireValue(same23(fixed.source.resources, await scheduledWorkflowResources(resourceCatalog, scopes, signal)), "ScheduledNativeContextMismatch", "resources");
    signal?.throwIfAborted();
    return fixed;
  }
  async prepareNativeCreateContext(resourceCatalog, input2, reads, allowedScopes, signal) {
    const scopes = scheduledWorkflowConstructionScopes(allowedScopes, signal);
    assertJson({ input: input2, reads });
    const fixed = deepFreeze(structuredClone({ input: input2, reads }));
    const binding2 = captureCatalogLock(resourceCatalog, "ScheduledReleaseNotFixed", signal);
    exact(fixed.input, ["input", "controls"], [], "input");
    exact(fixed.input.input, ["target", "settings"], ["nodeIds", "name", "description", "definitionJson"], "source");
    requireValue(this.publication, "ScheduledPublicationRequired", "verifiedPluginRelease");
    validateScheduledCreateReads(fixed.reads, fixed.input.input.target, fixed.input.input.name);
    const resources = await scheduledWorkflowConstructionResources(resourceCatalog, scopes, signal);
    const candidate3 = prepareNativeScheduledCreate(fixed.input, this.publication, resources, signal);
    binding2.check();
    return this.constructionContext({ kind: "ScheduledCreate", ...fixed, resources }, candidate3, binding2.release);
  }
  async prepareNativeCarrierRenameContext(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = scheduledWorkflowConstructionScopes(allowedScopes, signal);
    assertJson(input2);
    const fixed = deepFreeze(structuredClone(input2));
    requireValue(this.publication, "ScheduledPublicationRequired", "verifiedPluginRelease");
    const binding2 = captureCatalogLock(resourceCatalog, "ScheduledReleaseNotFixed", signal);
    const resources = await scheduledWorkflowConstructionResources(resourceCatalog, scopes, signal);
    const candidate3 = prepareNativeScheduledCarrierRename(fixed, this.publication, resources, signal);
    binding2.check();
    return this.constructionContext({ kind: "ScheduledCarrierRename", input: fixed, resources }, candidate3, binding2.release);
  }
  async prepareDraftDefinitionEdit(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = scheduledWorkflowConstructionScopes(allowedScopes, signal);
    assertJson(input2);
    const fixed = deepFreeze(structuredClone(input2));
    requireValue(this.publication, "ScheduledPublicationRequired", "verifiedPluginRelease");
    const binding2 = captureCatalogLock(resourceCatalog, "ScheduledReleaseNotFixed", signal);
    const resources = await scheduledWorkflowDraftResources(resourceCatalog, scopes, signal);
    const candidate3 = prepareScheduledDraftEdit(fixed, this.publication, resources, signal);
    binding2.check();
    return deepFreeze({ ...candidate3, resourceRelease: binding2.release });
  }
  constructionContext(source2, candidate3, release) {
    requireValue(this.publication, "ScheduledPublicationRequired", "verifiedPluginRelease");
    const material2 = {
      kind: "ScheduledWorkflowConstructionContext",
      formatVersion: "1.0",
      connection: this.connection,
      publication: this.publication,
      release,
      contractHash: scheduledConstructionFactsHash,
      source: source2,
      candidate: candidate3
    };
    return deepFreeze({ ...material2, contextHash: contentHash(material2) });
  }
  async restoreConstructionContext(resourceCatalog, context, allowedScopes, signal) {
    const scopes = scheduledWorkflowConstructionScopes(allowedScopes, signal);
    assertJson(context);
    const fixed = deepFreeze(structuredClone(context));
    exact(fixed, ["kind", "formatVersion", "connection", "publication", "release", "contractHash", "source", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(this.publication && fixed.kind === "ScheduledWorkflowConstructionContext" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.publication, this.publication) && same23(fixed.release, resourceCatalog.lock) && fixed.contractHash === scheduledConstructionFactsHash && sha256(contextHash) === contentHash(material2), "ScheduledNativeContextMismatch", "context");
    object(fixed.source, "source");
    const created = fixed.source.kind === "ScheduledCreate";
    exact(fixed.source, ["kind", "input", "resources", ...created ? ["reads"] : []], [], "source");
    requireValue(created || fixed.source.kind === "ScheduledCarrierRename", "ScheduledPreparationMismatch", "kind");
    if (fixed.source.kind === "ScheduledCreate")
      validateScheduledCreateReads(fixed.source.reads, fixed.source.input.input.target, fixed.source.input.input.name);
    const candidate3 = fixed.source.kind === "ScheduledCreate" ? prepareNativeScheduledCreate(fixed.source.input, this.publication, fixed.source.resources, signal) : prepareNativeScheduledCarrierRename(fixed.source.input, this.publication, fixed.source.resources, signal);
    requireValue(same23(candidate3, fixed.candidate), "ScheduledNativeCandidateMismatch", "candidate");
    requireValue(same23(fixed.source.resources, await scheduledWorkflowConstructionResources(resourceCatalog, scopes, signal)), "ScheduledNativeContextMismatch", "resources");
    signal?.throwIfAborted();
    return fixed;
  }
  /** Restart/review validation. No unchanged candidate is automatically revalidated by an execution loop. */
  validateCandidate(prepared2) {
    assertJson(prepared2);
    exact(prepared2, ["kind", "operation", "target", "definition", "resources", "diff"], ["baseline", "createInput"], "prepared");
    requireValue(prepared2.kind === "ScheduledWorkflowCandidate" && ["Create", "Update"].includes(prepared2.operation) && (prepared2.operation === "Create" ? prepared2.baseline === void 0 : prepared2.baseline !== void 0), "ScheduledCandidateInvalid", "prepared");
    validateFixedScheduledResources(prepared2.resources);
    const created = prepared2.definition;
    object(created, "definition");
    if (prepared2.operation === "Create") {
      const body = object(created.definitionJson, "definitionJson");
      requireValue(Array.isArray(body.childshapes), "ScheduledCandidateInvalid", "childshapes");
      for (const node of body.childshapes)
        object(node, "node");
    }
    const expected = prepared2.operation === "Create" ? prepareScheduledWorkflow({ ...prepared2.createInput ?? {
      target: prepared2.target,
      settings: created.Settings,
      nodeIds: created.definitionJson.childshapes.map((n) => n.id)
    }, resources: prepared2.resources }) : prepareScheduledWorkflowUpdate(prepared2.target, prepared2.baseline, prepared2);
    requireValue(same23(prepared2, expected), "ScheduledCandidateDiffMismatch", "prepared");
  }
  /** Fail before exposing a transport action. No second executor, fabricated Run or edit to an old Run. */
  submitHandoff() {
    requireValue(false, "ScheduledSaveContractUnconfirmed", "Type3Draft/compressedMapping/formalIdentityReceipt");
  }
  prepareUpdateFromNativeBaseline() {
    requireValue(false, "ScheduledNativeBaselineUnconfirmed", "formalCreateIdentity/completeDefinition");
  }
  enableHandoff() {
    requireValue(false, "ScheduledEnablementUnconfirmed", "businessAuthorization/confirmedIdentity/publication/scheduleEnablementContract");
  }
};
async function scheduledWorkflowDraftResources(catalog, scopes, signal) {
  const resources = await fixedResources(catalog, scopes, SCHEDULED_WORKFLOW_DRAFT_REQUIREMENTS, signal);
  validateScheduledWorkflowDraftResources(resources);
  return resources;
}

// dist/runtime/native-workflow-bundle.js
import { performance as performance10 } from "node:perf_hooks";
deepFreeze(native_bundle_generated_default);
function permittedScopes2(allowedScopes, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(allowedScopes), "BundleAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...allowedScopes]), normalized = normalizedScopes(fixed);
  for (const path2 of LIST_WORKFLOW_RESOURCE_PATHS)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  return fixed;
}
var requirements = LIST_WORKFLOW_RESOURCE_PATHS.map((path2) => [path2, path2.startsWith("schemas/") ? "Schema" : "Sample"]);
function validateResources(resources) {
  requireFixedResources(resources, requirements);
}
async function listWorkflowBundleResources(resourceCatalog, allowedScopes, signal) {
  return (await readBundleResources(resourceCatalog, allowedScopes, signal)).resources;
}
async function readBundleResources(resourceCatalog, allowedScopes, signal) {
  const scopes = permittedScopes2(allowedScopes, signal), authority = await openCurrentResourceAuthority(resourceCatalog, signal);
  const result = [];
  const normalized = normalizedScopes(scopes);
  const schemas = authority.manifest.files.map((file) => file.path).filter((path2) => (path2 === "schemas/workflow/form/schema.json" || path2.startsWith("schemas/control/") && path2.endsWith(".json")) && scopeAllows(path2, normalized) || /^schemas\/workflow\/node\/[^/]+\/schema\.json$/.test(path2));
  for (const path2 of /* @__PURE__ */ new Set([...LIST_WORKFLOW_RESOURCE_PATHS, ...schemas])) {
    const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(path2, scopes, signal);
    result.push({ relativePath, content, contentHash: contentHash2, kind: kind2 });
  }
  validateResources(result);
  signal?.throwIfAborted();
  return deepFreeze({ release: authority.release, resources: result });
}
var NativeWorkflowBundleAdapter = class {
  logger;
  connection;
  publication;
  constructor(connection3, logger, pluginRelease) {
    this.logger = logger;
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "BundleAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    if (pluginRelease?.appEnvironment) {
      this.publication = captureAppPluginPublication(pluginRelease);
      requireValue(this.publication.environment === connection3.environment && this.publication.endpoint === connection3.endpoint && this.publication.host === connection3.host, "BundlePublicationMismatch", "publication/connection");
    }
    Object.defineProperty(this, "connection", { writable: false, configurable: false });
    Object.defineProperty(this, "publication", { value: this.publication, enumerable: true, writable: false, configurable: false });
  }
  capabilities() {
    return deepFreeze({
      object: "list.workflow-bundle",
      workflowType: 1,
      offlinePrepare: true,
      offlineTriggerTitleUpdate: true,
      nativeCarrierValidation: true,
      nativeSubmit: false,
      independentTriggerSubmit: false,
      nativeBaselineRead: false,
      atomicSaveContract: true,
      completeTriggerReplacement: true,
      publication: false,
      runtimeProven: false,
      automaticReadback: false,
      automaticReplay: false,
      saveSemantics: native_bundle_generated_default.saveSemantics,
      nativeCodec: "FiniteType1SaveOnly",
      nativePreparation: this.publication !== void 0,
      nativeBlockers: ["OriginalBundleSaveUnknown", "BundleIdentityReceiptUnconfirmed", "BundleStoreDispatchNotImplemented", "NativeIndependentUpdateUnproven"]
    });
  }
  requirePublication() {
    requireValue(this.publication, "BundlePublicationRequired", "verifiedPluginRelease/appEnvironment");
    return this.publication;
  }
  async prepareNativeCreateContext(resourceCatalog, reads, input2, allowedScopes, signal) {
    const scopes = permittedScopes2(allowedScopes, signal), publication2 = this.requirePublication();
    exact(input2, ["workflow", "nativeInput"], [], "input");
    const fixed = deepFreeze(structuredClone(input2));
    const workflow = bindListWorkflowTriggerFields(fixed.workflow, fixed.nativeInput.hostReads, publication2);
    const snapshot = await this.prepareCreateSnapshot(resourceCatalog, reads, workflow, scopes, signal);
    const candidate3 = prepareNativeListWorkflowCreate(snapshot.candidate, fixed.nativeInput, publication2, signal);
    signal?.throwIfAborted();
    return this.nativeContext({ operation: "Create", snapshot, nativeInput: fixed.nativeInput }, candidate3);
  }
  async prepareNativeTitleUpdateContext(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = permittedScopes2(allowedScopes, signal), publication2 = this.requirePublication();
    exact(input2, ["target", "fields", "baseline", "hostReads", "triggerId", "title"], [], "input");
    const fixed = deepFreeze(structuredClone(input2));
    const baseline = projectNativeListWorkflowBaseline(fixed.baseline, fixed.target, fixed.fields, fixed.hostReads, publication2);
    const snapshot = await this.prepareOfflineUpdateSnapshot(resourceCatalog, { target: fixed.target, fields: fixed.fields, baseline, triggerId: fixed.triggerId, title: fixed.title }, scopes, signal);
    const nativeInput = { baseline: fixed.baseline, hostReads: fixed.hostReads };
    const candidate3 = prepareNativeListWorkflowTitleUpdate(snapshot.candidate, nativeInput, publication2, signal);
    signal?.throwIfAborted();
    return this.nativeContext({ operation: "TriggerTitleUpdate", snapshot, nativeInput }, candidate3);
  }
  nativeContext(source2, candidate3) {
    const material2 = {
      kind: "ListWorkflowNativePreparationContext",
      formatVersion: "1.0",
      connection: this.connection,
      publication: this.requirePublication(),
      factsHash: listWorkflowNativeFactsHash,
      source: source2,
      candidate: candidate3
    };
    return deepFreeze(structuredClone({ ...material2, contextHash: contentHash(material2) }));
  }
  async restoreNativeContext(resourceCatalog, context, allowedScopes, signal) {
    const scopes = permittedScopes2(allowedScopes, signal), publication2 = this.requirePublication(), fixed = deepFreeze(structuredClone(context));
    assertJson(fixed);
    exact(fixed, ["kind", "formatVersion", "connection", "publication", "factsHash", "source", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(fixed.kind === "ListWorkflowNativePreparationContext" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.publication, publication2) && fixed.factsHash === listWorkflowNativeFactsHash && sha256(contextHash) === contentHash(material2), "BundleNativeContextMismatch", "context");
    const source2 = fixed.source;
    exact(source2, ["operation", "snapshot", "nativeInput"], [], "source");
    requireValue(source2.operation === "Create" || source2.operation === "TriggerTitleUpdate", "BundleNativeContextMismatch", "source.operation");
    requireValue(source2.snapshot.candidate.operation === (source2.operation === "Create" ? "Create" : "Update"), "BundleNativeContextMismatch", "snapshot.operation");
    await this.restorePreparation(resourceCatalog, source2.snapshot, scopes, signal);
    const candidate3 = source2.operation === "Create" ? prepareNativeListWorkflowCreate(source2.snapshot.candidate, source2.nativeInput, publication2, signal) : prepareNativeListWorkflowTitleUpdate(source2.snapshot.candidate, source2.nativeInput, publication2, signal);
    requireValue(same23(candidate3, fixed.candidate), "BundleNativeCandidateMismatch", "candidate");
    signal?.throwIfAborted();
    return fixed;
  }
  async prepareCreate(resourceCatalog, reads, input2, allowedScopes, signal) {
    return (await this.prepareCreateSnapshot(resourceCatalog, reads, input2, allowedScopes, signal)).candidate;
  }
  async prepareCreateSnapshot(resourceCatalog, reads, input2, allowedScopes, signal) {
    const scopes = permittedScopes2(allowedScopes, signal), preparation = deepFreeze(structuredClone({ operation: "Create", input: input2, reads }));
    validateListWorkflowCreateReads(preparation.reads, preparation.input);
    const started = performance10.now();
    this.logger?.log({
      level: "INFO",
      event: "stage.started",
      component: "HostMcpAdapter",
      phase: "prepare",
      details: { fieldCount: preparation.input.fields.length, triggerCount: preparation.input.triggers.length }
    });
    const { resources, release } = await readBundleResources(resourceCatalog, scopes, signal);
    const candidate3 = prepareListWorkflowBundle({ ...preparation.input, resources });
    signal?.throwIfAborted();
    this.logger?.log({
      level: "INFO",
      event: "stage.finished",
      component: "HostMcpAdapter",
      phase: "prepare",
      status: "OfflineCandidate",
      durationMs: performance10.now() - started,
      details: { fieldCount: candidate3.fields.length, triggerCount: candidate3.definition.Triggers.length, automaticReadback: false, automaticReplay: false }
    });
    return this.snapshot(candidate3, preparation, release);
  }
  async prepareOfflineUpdate(resourceCatalog, input2, allowedScopes, signal) {
    return (await this.prepareOfflineUpdateSnapshot(resourceCatalog, input2, allowedScopes, signal)).candidate;
  }
  async prepareOfflineUpdateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = permittedScopes2(allowedScopes, signal), preparation = deepFreeze(structuredClone({ operation: "Update", input: input2 }));
    exact(preparation.input, ["target", "baseline", "fields", "triggerId", "title"], [], "input");
    const { resources, release } = await readBundleResources(resourceCatalog, scopes, signal), fixed = preparation.input;
    const candidate3 = prepareListWorkflowBundleUpdate(fixed.target, fixed.baseline, fixed.fields, resources, fixed.triggerId, fixed.title);
    signal?.throwIfAborted();
    return this.snapshot(candidate3, preparation, release);
  }
  snapshot(candidate3, preparation, release) {
    const material2 = {
      kind: "WorkflowBundlePreparationSnapshot",
      formatVersion: "1.0",
      connection: this.connection,
      release,
      preparation,
      candidate: candidate3
    };
    return deepFreeze(structuredClone({ ...material2, snapshotHash: contentHash(material2) }));
  }
  /** Explicit review validates the original release and captured intent; it never reads a native baseline. */
  async restorePreparation(resourceCatalog, snapshot, allowedScopes, signal) {
    const scopes = permittedScopes2(allowedScopes, signal), fixed = deepFreeze(structuredClone(snapshot));
    assertJson(fixed);
    exact(fixed, ["kind", "formatVersion", "connection", "release", "preparation", "candidate", "snapshotHash"], [], "snapshot");
    const { snapshotHash, ...material2 } = fixed;
    requireValue(fixed.kind === "WorkflowBundlePreparationSnapshot" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && sha256(snapshotHash) === contentHash(material2), "BundleSnapshotMismatch", "snapshot");
    const p = fixed.preparation;
    requireValue(p.operation === fixed.candidate.operation, "BundleSnapshotMismatch", "operation");
    exact(p, p.operation === "Create" ? ["operation", "input", "reads"] : ["operation", "input"], [], "preparation");
    requireValue(same23(fixed.release, resourceCatalog.lock), "BundleSnapshotMismatch", "resources/release");
    if (p.operation === "Create")
      validateListWorkflowCreateReads(p.reads, p.input);
    const current = await readBundleResources(resourceCatalog, scopes, signal);
    requireValue(same23(fixed.release, current.release) && same23(fixed.candidate.resources, current.resources), "BundleSnapshotMismatch", "resources/release");
    this.validateCandidate(fixed.candidate, scopes, signal);
    let expected;
    if (p.operation === "Create") {
      expected = prepareListWorkflowBundle({ ...p.input, resources: fixed.candidate.resources }, "restore");
    } else {
      exact(p.input, ["target", "baseline", "fields", "triggerId", "title"], [], "input");
      expected = prepareListWorkflowBundleUpdate(p.input.target, p.input.baseline, p.input.fields, fixed.candidate.resources, p.input.triggerId, p.input.title);
    }
    requireValue(same23(expected, fixed.candidate), "BundleSnapshotMismatch", "capturedIntent/candidate");
    signal?.throwIfAborted();
    return fixed;
  }
  /** A candidate is rebuilt independently; an arbitrary definition paired with its own diff is insufficient. */
  validateCandidate(prepared2, allowedScopes, signal) {
    permittedScopes2(allowedScopes, signal);
    assertJson(prepared2);
    exact(prepared2, ["kind", "operation", "target", "definition", "fields", "resources", "diff"], ["baseline", "creation"], "prepared");
    requireValue(prepared2.kind === "ListWorkflowBundleCandidate" && ["Create", "Update"].includes(prepared2.operation) && (prepared2.operation === "Create" ? prepared2.baseline === void 0 : prepared2.baseline !== void 0), "BundleCandidateInvalid", "prepared");
    validateResources(prepared2.resources);
    let expected;
    if (prepared2.operation === "Create")
      expected = rebuildListWorkflowBundleCreate(prepared2);
    else {
      requireValue(prepared2.diff.length === 1 && /^\/Triggers\/(?:0|[1-9]\d*)\/Title$/.test(prepared2.diff[0].path), "BundleUpdateOutsideScope", "diff");
      const i = Number(prepared2.diff[0].path.split("/")[2]), trigger = prepared2.baseline.Triggers[i];
      requireValue(Number.isSafeInteger(i) && trigger && typeof prepared2.diff[0].after === "string", "BundleUpdateOutsideScope", "Triggers/Title");
      expected = prepareListWorkflowBundleUpdate(prepared2.target, prepared2.baseline, prepared2.fields, prepared2.resources, trigger.ID, prepared2.diff[0].after);
    }
    requireValue(same23(prepared2, expected), "BundleCandidateDiffMismatch", "prepared");
    signal?.throwIfAborted();
  }
  submitHandoff() {
    requireValue(false, "WorkflowBundleSaveContractUnconfirmed", "OriginalBundleSaveUnknown/BundleIdentityReceipt/StoreDispatch/NativeIndependentUpdate");
  }
  triggerSubmitHandoff() {
    requireValue(false, "WorkflowTriggerEnablementUnconfirmed", "enabledTrigger/draftWorkflow");
  }
  prepareUpdateFromNativeBaseline() {
    requireValue(false, "WorkflowBundleNativeBaselineUnconfirmed", "formalCreateIdentity/completeNativeDefinition");
  }
};

// dist/runtime/public-form-baseline-read.js
import { join as join9 } from "node:path";
import { randomUUID as randomUUID10 } from "node:crypto";
function decodePublicFormRead(response2, target2) {
  const body = object(parseMcpBody(response2), "response");
  requireValue(body.Status === 0, "PublicFormBaselineUnavailable", "Status");
  const data3 = exact(body.Data, ["PublicForm"], ["Layout", "WorkflowBundle", "Notification"], "Data");
  requireValue(["Layout", "WorkflowBundle", "Notification"].every((key) => data3[key] === void 0 || data3[key] === null), "UnexpectedBaselineObject", "Data");
  return decodePublicForm(data3.PublicForm, target2);
}
var PublicFormBaselineReader = class {
  directory;
  identity;
  parentStore;
  writeFault;
  constructor(directory2, identity2, parentStore, writeFault) {
    this.directory = directory2;
    this.identity = identity2;
    this.parentStore = parentStore;
    this.writeFault = writeFault;
    checkIdentity(identity2);
  }
  async guard(create, acceptLate = false) {
    const run = await this.parentStore.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === create.stepKey), current = step && currentAttempt(step), r = current?.result;
    requireValue(same23(run.identity, this.identity) && step?.definition.objectKind === "PublicForm" && step.definition.operation === "Create" && current?.attempt === create.attempt && current.state === "Succeeded" && r?.status === "Succeeded" && r.actualStatus === 0 && r.receipt?.kind === "McpList" && r.receipt.Kind === "PublicForm" && r.receipt.ListId === create.listId && same23(r.receipt.ObjectIds, [create.publicFormId]) && current.fileAction?.actionRef === create.actionRef && current.prepared?.request?.requestHash === create.requestHash, "PublicFormNotReceiptConfirmed", "create");
    requireValue(acceptLate || !run.cancelled, "RunCancelled", "identity");
    return requireListTarget(step.definition.target);
  }
  async locked(work) {
    const root = await privateDirectory(this.directory), writer = new LocalWriter(root);
    return writer.withWriter(() => work(join9(root, "baseline-read.json")));
  }
  async prepare(create, target2, source2) {
    const parentTarget = await this.guard(create);
    requireValue(same23(target2, parentTarget), "PublicFormBaselineIdentityMismatch", "target");
    requireValue(create.proof === "WriteAcknowledged" && create.listId === target2.listId && create.publicFormId === target2.objectId && target2.listType === 1, "PublicFormNotReceiptConfirmed", "create");
    await restoreResourceSnapshot(source2.ref, { releaseDirectory: source2.releaseDirectory }, source2.profileRoot);
    return this.locked(async (path2) => {
      try {
        await readPrivate(path2);
        requireValue(false, "BaselineReadAlreadyExists", "read");
      } catch (e) {
        if (errorCode(e) !== "ENOENT")
          throw e;
      }
      const action = {
        kind: "Read",
        stepKey: "read-t16-public-form-baseline",
        actionRef: randomUUID10(),
        identity: this.identity,
        target: target2,
        create,
        source: source2,
        arguments: { applicationId: target2.applicationId, listId: target2.listId, kind: "PublicForm", objectId: create.publicFormId }
      };
      const state2 = { action, phase: "Prepared", dispatched: false, actionHash: contentHash(asJson2(action)) };
      await atomicReplace(path2, JSON.stringify(state2), this.writeFault);
      return state2;
    });
  }
  validate(state2, create, target2) {
    requireValue(same23(state2.action.identity, this.identity) && same23(state2.action.create, create) && state2.action.stepKey === "read-t16-public-form-baseline" && state2.action.kind === "Read" && state2.actionHash === contentHash(asJson2(state2.action)) && state2.action.arguments.kind === "PublicForm" && state2.action.arguments.objectId === create.publicFormId && requireListTarget(state2.action.target).objectId === create.publicFormId, "PublicFormBaselineActionMismatch", "action");
    requireValue(same23(requireListTarget(state2.action.target), target2) && same23(state2.action.arguments, { applicationId: target2.applicationId, listId: target2.listId, kind: "PublicForm", objectId: target2.objectId }), "PublicFormBaselineIdentityMismatch", "target");
  }
  async dispatch(create) {
    const target2 = await this.guard(create);
    return this.locked(async (path2) => {
      const state2 = JSON.parse(await readPrivate(path2));
      this.validate(state2, create, target2);
      requireValue(state2.phase === "Prepared" && !state2.dispatched, "BaselineReadReplayForbidden", "phase");
      await restoreResourceSnapshot(state2.action.source.ref, { releaseDirectory: state2.action.source.releaseDirectory }, state2.action.source.profileRoot);
      state2.phase = "Submitting";
      state2.dispatched = true;
      await atomicReplace(path2, JSON.stringify(state2), this.writeFault);
      return { action: state2.action, registeredToolName: registeredTool("appbuilder_list_object_get"), arguments: state2.action.arguments };
    });
  }
  async accept(create, action, response2) {
    const target2 = await this.guard(create, true);
    return this.locked(async (path2) => {
      const state2 = JSON.parse(await readPrivate(path2));
      this.validate(state2, create, target2);
      requireValue(same23(action, state2.action) && state2.dispatched && ["Submitting", "Unknown"].includes(state2.phase), "PublicFormBaselineActionMismatch", "action");
      try {
        state2.baseline = { ...decodePublicFormRead(response2, requireListTarget(state2.action.target)), responseHash: contentHash(asJson2(response2)) };
        state2.phase = "Succeeded";
      } catch {
        state2.phase = "Unknown";
      }
      await atomicReplace(path2, JSON.stringify(state2), this.writeFault);
      return state2;
    });
  }
  async confirmed(create) {
    const target2 = await this.guard(create, true);
    return this.locked(async (path2) => {
      const state2 = JSON.parse(await readPrivate(path2));
      this.validate(state2, create, target2);
      await restoreResourceSnapshot(state2.action.source.ref, { releaseDirectory: state2.action.source.releaseDirectory }, state2.action.source.profileRoot);
      requireValue(state2.phase === "Succeeded" && state2.dispatched && state2.baseline && same23(decodePublicForm(state2.baseline.wire, requireListTarget(state2.action.target)).definition, state2.baseline.definition), "IncompletePublicFormBaseline", "baseline");
      return { ...state2.baseline, action: state2.action, proof: "McpReadCompleteBaseline" };
    });
  }
};
export { decodePublicFormRead, PublicFormBaselineReader, NativeWorkflowAdapter, listWorkflowBundleResources, NativeScheduledWorkflowAdapter, scheduledWorkflowScopes, scheduledWorkflowDraftResources, loadNativeWorkflowNodeBuildContract, NativeWorkflowNodeAgentContext, NativeWorkflowNodeAgentRequirements, NativeToolExecutionResult, getInitializedNativeWorkflowNodeContext, NativeAIBuilderTool, createNativeBuilderToolPlatform, nativeWorkflowNodeAgentRequirementsType, nativeWorkflowNodeAgentStateType, saveNativeWorkflowNodeGraphDefinition, layoutNativeWorkflowNodes, NativeAIToolExecutionPolicy, NativeChildArtifactApplicatorBase, NativeJsonChildArtifactApplicator, applyNativeWorkflowNodeValidatedExpressionArtifact, NativeWorkflowNodeExpressionArtifactApplicator, requireNativeWorkflowNodeReferences, NativeDesignerClientToolInvocation, NativeWorkflowNodeAgentState, projectNativeWorkflowNodeMessages, selectNativeWorkflowNodeToolNames, validateNativeWorkflowNodeNoToolCompletion, validateNativeWorkflowNodeToolBatch, applyNativeWorkflowEmailNotificationDefaults, materializeNativeWorkflowWatermarkDefaults, createNativeWorkflowDelayLimitRejection, describeNativeBuilderToolEvent, NativeAIBuilderToolFactory, NativeSchemaConfiguredAIFunction, createNativeBuilderToolFunctionOperation, arrangeNativeWorkflowGraph, ensureNativeWorkflowRejectEndCapacity, expandNativeWorkflowRejectEndCapacity, nativeWorkflowNodeLayoutHandlerParameters, NativeWorkflowNodesLayoutTool, analyzeWorkflowSaveResponse, workflowResources, initializeCurrentWorkflowDefinition, evaluateCurrentWorkflowFormula, workflowContractHash, scheduledWorkflowConstructionScopes, validateFixedScheduledResources, scheduledWorkflowResources, scheduledWorkflowConstructionResources, analyzeScheduledWorkflowSaveResponse, NativeWorkflowBundleAdapter };
