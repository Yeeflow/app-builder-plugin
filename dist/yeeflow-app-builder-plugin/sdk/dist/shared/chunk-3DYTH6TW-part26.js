import "./chunk-3DYTH6TW-part25.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform, NativeAIToolExecutionPolicy, requireNativeWorkflowNodeReferences, NativeWorkflowNodeAgentContext, loadNativeWorkflowNodeBuildContract, NativeChildArtifactApplicatorBase, NativeJsonChildArtifactApplicator } from "./chunk-3DYTH6TW-part11.js";
import { nativeChildNotNull, nativeChildConfigurationError, nativeChildRequired, createNativeContextFrame, NativeAgentContextRuntime, nativeChildArgument, appendNativeContextFrames, createNativeWorkflowAgentScopeProducer, appendNativeContextFrame, NativeAgentContextRegistrationRuntime, replaceOrAppendNativeContextFrame, NativeWorkflowAgentContext, nativeChildValidationError } from "./chunk-3DYTH6TW-part10.js";
import { NativeChildRuntimeError, ordinalIgnoreCaseKey, normalizeNativeWorkflowVariableCategory, isBuilderWhitespace, getNativeWorkflowDefinitionBody, serializeNativeWorkflowVariables, findNativeWorkflowVariableById, NativeJsonDomNode, getNativeWorkflowVariableValidationIssues, parseNativeWorkflowInitializationVariables, NativeWorkflowDefinitionValue, trimBuilderWhitespace, buildNativeWorkflowVariableReferenceValues, findNativeWorkflowVariableReferences, buildNativeWorkflowVariableUpsertInputSchema, findNativeWorkflowFormsByName, nativeWorkflowFormNameConflict, nativeListEnumerable, deserializeNativeJson, nativeWorkflowFormDefinitionJsonType, NativeJsonSerializerError, serializeNativeJson, nativeAIJsonStorageOptions, nativeChildAgentRequest, nativeListObject, NativeFormSectionSupport, NativeJsonDocument, NativeDesignPlanAgentTypes, isNativeDesignPlanAppChild, anyNativeListSequence, resolveNativeAppPlanRequirements, mapNativeListSequence, NativeDesignPlanValidator, getRequiredApplicationScopeFromToolContext, NativeWorkflowPermissionChanges, NativeWorkflowPlanIdentity, nativeDesignPlanJsonPolicy, createNativeDesignPlanContract, NativeDesignPlanNodeStatus, nativeWorkflowPlanCompletionInputHashJsonType, NativeDesignPlanTree, createNativePlanRef, NativeJsonDomValue, nativeJsonDomTypes, NativeControlOperationKind, NativeJsonElement, applyNativeFormControlRunContextDefaults, NativeJsonDomObject, NativeJsonDomArray, requireNativeSublistObject, validateNativeControlToolExistingRoot, nativeFormFindById, nativeFormDomView, nativeFormDomNode, projectNativeFormControlDetails, projectNativeFormControlSummaryTree, nativeFormTraverse, NativeFormTreeVisitAction, filterSequence, nativeListInvariantId, isNativeListFieldReplacementReady, NativeDesignObjectRef, NativeDataListDeletionKind, orderNativeListViewsByDefault, NativeDataListObjectWrite, NativeDataListObjectWriteMode, NativeDataListWriteDefinition, concatNativeListSequence, allNativeListSequence, NativeDataListFieldChanges, singleNativeListSequence, NativeDataListSampleRecord, NativeDataListSampleBatch, confirmedNativeListView, updateNativeListObjectIndex, createNativeDataListSavedObject, NativeDataListObjectKind, withNativeDefaultViewTitle, NativeJsonValueError, NativeAgentPlanConfirmationMode, NativePlanConfirmationStatus, NativeAppExecutionPlan, NativeAgentChildResultMode, nativeWorkflowSourceJsonTypes, writeNativeFormReportDelegationIntent, NativeDesignPlanExecutionFrame, nativeDesignPlanExecutionFrameJsonType, NativeExternalResources, NativeFormReportDelegationContinuationState, readNativeFormReportDelegationContinuationState, readCompleteNativeFormReportDefinition, validateCompleteNativeReportViewResults, validateAllNativeDataListLayouts, completeNativeFormReportViewsForDataListValidation, validateCompleteNativeFormReportViewFields, nativeApplicationScopeEquals, nativeDesignObjectRefEquals, NativeAppPublishKind, NativeAppPublishStatus, NativeFormReportPlanCompletionCore, readNativeWorkflowInitializationRequirements, NativeExternalResource, nativeWorkflowVariablesJsonType, nativeDataListMetadataJsonTypes, emptyNativeContextScope, NativeJsonDictionary, nativeWorkflowNodePropertyRequirementsJsonType, nativeWorkflowNodePropertyStateJsonType, nativeWorkflowNodePropertyTrustedInputsJsonType, readNativeWorkflowPropertyNodeId, readNativeWorkflowPropertyNodeName, nativeWorkflowNodeReferencesJsonType, nativeWorkflowNodeExpressionOwnerJsonType, resolveNativeWorkflowNodePropertyRequest, parseNativeWorkflowNodeSampleIndex, normalizeNativeWorkflowNodeSampleValues, isNativeWorkflowNodeSampleTypeSafe, NativeJsonParseError, normalizeNativeWorkflowNodeExpressionSchemaPath, getNativeWorkflowNodeExpressionKind, NativeWorkflowNodeExpressionKind, resolveNativeWorkflowNodeExpressionOwner, nativeWorkflowNodeExpressionKindMode, nativeContextScopeChainJsonType, nativeFormulaWorkflowFrameValue, nativeWorkflowFormDefinitionType, nativeWorkflowNodeGraphDefinitionType, NativeDataReportDraftField, elementEquals, nativeDataReportDefinitionJsonType } from "./chunk-3DYTH6TW-part0.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { validateNativeWorkflowFormBindingsBeforeSave, rejectNativeWorkflowFormValidation } from "./chunk-3DYTH6TW-part16.js";
import { NativeWorkflowInitializeTool, NativeWorkflowCollectionControlAgentContext, NativeWorkflowControlAgentContext, readNativeListDesignPlanExecutionFrame, NativeListAgentState } from "./chunk-3DYTH6TW-part19.js";
import { NativeScheduledWorkflowConfigureSettingsTool, NativeWorkflowUpsertNodeGraphTool } from "./chunk-3DYTH6TW-part23.js";
import { NativeWorkflowSetMetadataTool, NativeWorkflowSetTrackingNumberTool, NativeWorkflowSetRequestTitleTool, NativeWorkflowCopyFormTool, NativeWorkflowDeleteFormTool } from "./chunk-3DYTH6TW-part25.js";
import { NativeControlToolSupport } from "./chunk-3DYTH6TW-part24.js";
import { NativeSampleJsonIdRegenerator, completeNativeReportViewApplicationCategory } from "./chunk-3DYTH6TW-part18.js";
import { NativeListObjectWriteSession, tryGetNativeListObjectWriteValue, copyNativeListObjectWriteDictionary, mergeNativeListWorkflowBundle, mergeNativeListChild, NativeWorkflowDesignerChatRequirements, NativeDesignerChatScopeSupport } from "./chunk-3DYTH6TW-part21.js";
import { ensureNativeListWorkflowBundleRetainsIdentity } from "./chunk-3DYTH6TW-part20.js";
import { validateNativeWorkflowNodeDelegationText } from "./chunk-3DYTH6TW-part22.js";


// dist/runtime/native-workflow-variable-tools.js
function nativeWorkflowVariableInitializationRequired() {
  return NativeToolExecutionResult.Reject("workflow_initialization_required", "Workflow definition is not initialized. Call workflow_initialize with the complete approved variable registry before changing variables; if initialization failed, correct that failure first.", { retryable: true });
}
var variablesSchemaPath2 = "schemas/workflow/variables/schema.json";
function getNativeWorkflowVariablesSchema(services) {
  nativeChildNotNull(services.ResourceSnapshot.Resources, "source");
  let document = null;
  for (const resource of services.ResourceSnapshot.Resources) {
    if (resource === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (resource.RelativePath !== null && ordinalIgnoreCaseKey(resource.RelativePath) === ordinalIgnoreCaseKey(variablesSchemaPath2)) {
      if (document !== null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
      document = resource;
    }
  }
  return document?.Content ?? nativeChildConfigurationError(`WorkflowAgent must preload '${variablesSchemaPath2}' before variable Tools can be created.`);
}
function createNativeWorkflowUpsertVariableHandler(services) {
  const variablesSchema = getNativeWorkflowVariablesSchema(services);
  return async (category2, variable, signal) => {
    const normalizedCategory = normalizeNativeWorkflowVariableCategory(category2);
    if (normalizedCategory === null)
      return NativeToolExecutionResult.Reject("workflow_variable_category_invalid", "Variable category must be basic, listref, filter, or tempVars.");
    const idElement = variable.valueKind === "Object" ? variable.tryGetProperty("id") : void 0;
    if (idElement?.valueKind !== "String" || isBuilderWhitespace(idElement.getString()))
      return NativeToolExecutionResult.Reject("workflow_variable_invalid", "The complete variable entry must contain a non-empty immutable ID.");
    const id3 = idElement.getString(), current = services.AgentContext.GetRequired(services.ContextType), definition = current.State.WorkflowDefinition;
    if (definition === null)
      return nativeWorkflowVariableInitializationRequired();
    const body = getNativeWorkflowDefinitionBody(definition), variables = serializeNativeWorkflowVariables(body.Variables, services), entries = variables.get(normalizedCategory);
    if (entries === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    const array5 = entries.asArray(), existingIndex = findNativeWorkflowVariableById(array5, id3), replacement = NativeJsonDomNode.parse(variable.getRawText(), void 0, {}, services.JsonDomHashContext);
    if (existingIndex >= 0)
      array5.setAt(existingIndex, replacement);
    else
      array5.add(replacement);
    const issues = getNativeWorkflowVariableValidationIssues(variables, variablesSchema, services);
    if (issues !== null)
      return NativeToolExecutionResult.Reject("workflow_variable_invalid", "The updated Workflow variable registry does not match the authoritative Schema.", { issues });
    let parsed;
    try {
      parsed = parseNativeWorkflowInitializationVariables(services.SerializeDefaultNodeToElement(variables));
    } catch (error2) {
      if (!(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "AIPlanningException") && !services.ExceptionIs(error2, "AIPlanningException"))
        throw error2;
      return NativeToolExecutionResult.Reject("workflow_variable_invalid", error2.message);
    }
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.WithWorkflowDefinition(new NativeWorkflowDefinitionValue({ ...definition.Members, DefinitionJson: { ...body, Variables: parsed } })), signal);
    return new NativeToolExecutionResult({ upserted: true, category: normalizedCategory, id: id3, created: existingIndex < 0 });
  };
}
function createNativeWorkflowDeleteVariableHandler(services) {
  return async (category2, id3, signal) => {
    nativeChildRequired(id3, "id");
    const normalizedCategory = normalizeNativeWorkflowVariableCategory(category2);
    if (normalizedCategory === null)
      return NativeToolExecutionResult.Reject("workflow_variable_category_invalid", "Variable category must be basic, listref, filter, or tempVars.");
    const current = services.AgentContext.GetRequired(services.ContextType), definition = current.State.WorkflowDefinition;
    if (definition === null)
      return nativeWorkflowVariableInitializationRequired();
    const body = getNativeWorkflowDefinitionBody(definition), variables = serializeNativeWorkflowVariables(body.Variables, services), entries = variables.get(normalizedCategory);
    if (entries === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    const array5 = entries.asArray(), normalizedId = findNativeWorkflowVariableById(array5, id3) >= 0 ? id3 : trimBuilderWhitespace(id3), index = findNativeWorkflowVariableById(array5, normalizedId);
    if (index < 0)
      return NativeToolExecutionResult.Reject("workflow_variable_not_found", `Workflow variable '${normalizedId}' was not found in '${normalizedCategory}'.`, { category: normalizedCategory, id: normalizedId });
    const values = buildNativeWorkflowVariableReferenceValues(normalizedCategory, normalizedId, array5.get(index)), references = [];
    for (const path2 of findNativeWorkflowVariableReferences(definition, values, normalizedCategory === "listref" ? normalizedId : null)) {
      references.push(path2);
      if (references.length === 20)
        break;
    }
    if (references.length > 0)
      return NativeToolExecutionResult.Reject("workflow_variable_in_use", `Workflow variable '${normalizedId}' is still referenced and cannot be deleted.`, { category: normalizedCategory, id: normalizedId, references });
    array5.removeAt(index);
    const parsed = parseNativeWorkflowInitializationVariables(services.SerializeDefaultNodeToElement(variables));
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.WithWorkflowDefinition(new NativeWorkflowDefinitionValue({ ...definition.Members, DefinitionJson: { ...body, Variables: parsed } })), signal);
    return new NativeToolExecutionResult({ deleted: true, category: normalizedCategory, id: normalizedId });
  };
}
var cancellation4 = { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true };
var nativeWorkflowUpsertVariableParameters = [
  { Name: "category", ClrType: "System.String", Description: "Variable category: basic, listref, filter, or tempVars.", Optional: false },
  { Name: "variable", ClrType: "System.Text.Json.JsonElement", Description: "Complete variable entry. Its ID is immutable and selects the entry to replace.", Optional: false },
  cancellation4
];
var nativeWorkflowDeleteVariableParameters = [
  { Name: "category", ClrType: "System.String", Description: "Variable category: basic, listref, filter, or tempVars.", Optional: false },
  { Name: "id", ClrType: "System.String", Description: "Immutable ID of the variable registry entry to delete.", Optional: false },
  cancellation4
];
var NativeWorkflowUpsertVariableTool = class _NativeWorkflowUpsertVariableTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_upsert_variable";
  policy;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
    this.policy = this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false, true));
  }
  get Name() {
    return _NativeWorkflowUpsertVariableTool.ToolName;
  }
  get EventDisplayName() {
    return "Upsert Workflow Variable";
  }
  get Description() {
    return "Create or replace one Workflow variable registry entry by its immutable ID after workflow_initialize succeeds.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Policy() {
    return this.policy;
  }
  GetInputSchemaJson(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return buildNativeWorkflowVariableUpsertInputSchema(getNativeWorkflowVariablesSchema(services), services);
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["category", "variable.id", "variable.name"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowUpsertVariableHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowUpsertVariableParameters);
  }
};
var NativeWorkflowDeleteVariableTool = class _NativeWorkflowDeleteVariableTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_delete_variable";
  policy;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
    this.policy = this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false, true));
  }
  get Name() {
    return _NativeWorkflowDeleteVariableTool.ToolName;
  }
  get EventDisplayName() {
    return "Delete Workflow Variable";
  }
  get Description() {
    return "For an explicitly approved deletion, this Tool checks stored Forms and nodes before mutation. For listref it also checks field IDs and owning list/dict variables. It returns workflow_variable_in_use without deleting a referenced entry.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Policy() {
    return this.policy;
  }
  GetInputSchemaJson(_context) {
    return nativeWorkflowDeleteVariableInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["category", "id"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowDeleteVariableHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowDeleteVariableParameters);
  }
};
var nativeWorkflowDeleteVariableInputSchema = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["category", "id"],\n  "properties": {\n    "category": { "enum": ["basic", "listref", "filter", "tempVars"] },\n    "id": { "type": "string", "minLength": 1 }\n  }\n}';

// dist/runtime/native-workflow-upsert-form-tool.js
var string16 = { kind: "string" };
var continuationType7 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowUpsertFormTool+ContinuationState",
  constructorParameters: true,
  members: [{ name: "ExpectedId", type: string16 }, { name: "ExpectedArtifactType", type: string16 }]
};
var taskInputType = { kind: "object", name: "System.Object", members: [
  { name: "operation", type: string16 },
  { name: "id", type: string16 },
  { name: "pageType", type: { kind: "int32" } },
  { name: "formName", type: string16 },
  { name: "requirements", type: string16 }
] };
function createNativeWorkflowUpsertFormHandler(services) {
  return async (task, formType, id3 = null, formName = null, signal) => {
    nativeChildRequired(task, "task");
    if (![1, 2, 5].includes(formType))
      throw services.CreateArgumentOutOfRangeException("formType", formType, "Form type must be 1 (request), 2 (task), or 5 (print).");
    const definition = services.AgentContext.GetRequired(services.ContextType).State.WorkflowDefinition;
    if (definition === null)
      return NativeToolExecutionResult.Reject("workflow_initialization_required", "Workflow definition is not initialized. Call workflow_initialize successfully before workflow_upsert_form; if initialization failed, correct that failure first. Then retry this Form request.");
    if (definition.WorkflowType === 3 && formType === 1)
      return NativeToolExecutionResult.Reject("scheduled_workflow_request_form_not_supported", "Scheduled Workflows do not have request Forms. Use a task or print Form instead.");
    const child3 = services.ChildFactory.AgentRegistry.GetRequired("WorkflowFormAgent");
    let normalizedId = id3 === null || isBuilderWhitespace(id3) ? null : trimBuilderWhitespace(id3);
    const normalizedName = formName === null || isBuilderWhitespace(formName) ? null : trimBuilderWhitespace(formName);
    if (normalizedId === null) {
      if (normalizedName === null)
        return NativeToolExecutionResult.Reject("workflow_form_name_required", "Provide formName when creating or resolving a Form without an explicit id.");
      const matches6 = findNativeWorkflowFormsByName(definition, formType, normalizedName, services);
      if (matches6.length > 1)
        return NativeToolExecutionResult.Reject("duplicate_workflow_form_name", nativeWorkflowFormNameConflict(matches6));
      if (matches6.length === 1)
        normalizedId = matches6[0].getProperty("id").getString();
    }
    let initialDefinition = null;
    if (normalizedId !== null) {
      const matches6 = [];
      for (const raw2 of nativeListEnumerable(getNativeWorkflowDefinitionBody(definition).PageUrls)) {
        const form = deserializeNativeJson(raw2.getRawText(), nativeWorkflowFormDefinitionJsonType, "context");
        if (form === null)
          throw new NativeJsonSerializerError("JsonException", "Workflow Form definition is empty.", null, null, null);
        if (form.Id === normalizedId)
          matches6.push({ Raw: raw2, Form: form });
      }
      if (matches6.length === 0)
        return NativeToolExecutionResult.Reject("workflow_form_not_found", `Workflow Form '${normalizedId}' was not found.`, { id: normalizedId });
      if (matches6.length > 1)
        return NativeToolExecutionResult.Reject("duplicate_workflow_form_id", `Workflow contains multiple Forms with ID '${normalizedId}'.`, { id: normalizedId, count: matches6.length });
      const existing = matches6[0].Form;
      if (existing.Type !== formType)
        return NativeToolExecutionResult.Reject("workflow_form_type_mismatch", `Workflow Form '${normalizedId}' has type '${existing.Type}', not '${formType}'.`, { id: normalizedId, expectedType: existing.Type, requestedType: formType });
      initialDefinition = matches6[0].Raw.clone();
    }
    let typeName;
    switch (formType) {
      case 1:
        typeName = "request";
        break;
      case 2:
        typeName = "task";
        break;
      case 5:
        typeName = "print";
        break;
      default:
        throw new NativeChildRuntimeError("InvalidOperationException", "Unsupported workflow Form page type.");
    }
    const title = normalizedId === null ? `Create ${typeName} workflow form` : `Update ${typeName} workflow form`;
    const taskInput = serializeNativeJson({
      operation: normalizedId === null ? "create" : "patch",
      id: normalizedId,
      pageType: formType,
      formName: normalizedId === null ? normalizedName : null,
      requirements: trimBuilderWhitespace(task)
    }, taskInputType, nativeAIJsonStorageOptions);
    const sequence2 = await createNativeChildAgentSequence(services.ChildFactory, [nativeChildAgentRequest({
      AgentType: "WorkflowFormAgent",
      UserMessage: taskInput,
      DisplayTitle: title,
      TargetObjectKey: normalizedId,
      InitialDefinition: initialDefinition
    })], signal);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, { value: { ExpectedId: normalizedId, ExpectedArtifactType: child3.OutputArtifactType }, type: continuationType7 }, services.ResultSerializer);
  };
}
async function resumeNativeWorkflowUpsertForm(services, context, signal) {
  const state2 = deserializeNativeJson(context.ContinuationState.getRawText(), continuationType7, "context");
  if (state2 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow Form delegation continuation state is invalid.");
  const children = nativeListObject(context.ChildResults);
  if (children.length !== 1)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow Form delegation must receive exactly one child result.");
  const child3 = nativeListObject(children[0]);
  if (!child3.IsSuccessful || child3.Artifact === null)
    return NativeToolExecutionResult.Reject("workflow_form_agent_failed", child3.ErrorMessage ?? "WorkflowFormAgent did not produce a completed Form.", { childRunId: child3.Task.RunId, ErrorCode: child3.ErrorCode });
  if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
    return NativeToolExecutionResult.Reject("unexpected_workflow_form_artifact", "WorkflowFormAgent returned an unexpected Artifact type.", { childRunId: child3.Task.RunId, expected: state2.ExpectedArtifactType, actual: child3.Artifact.ArtifactType });
  const workflow = services.AgentContext.GetRequired(services.ContextType);
  const listFrame = NativeFormSectionSupport.TryGetListFrame(workflow.Requirements.ContextScope);
  const artifact = new NativeJsonDocument(child3.Artifact.Content);
  try {
    const variables = workflow.State.WorkflowDefinition === null ? null : getNativeWorkflowDefinitionBody(workflow.State.WorkflowDefinition).Variables;
    const issues = await validateNativeWorkflowFormBindingsBeforeSave(artifact.rootElement, listFrame, variables, services, services.DataLists, signal);
    if (issues.length > 0)
      return rejectNativeWorkflowFormValidation(issues, "binding");
    const applied = await services.ArtifactIntegrator.ApplyArtifactAsync(services.AgentContext, child3.Artifact, state2.ExpectedId, signal);
    return new NativeToolExecutionResult({ applied: true, id: applied.TargetKey, stateChanged: applied.StateChanged });
  } finally {
    artifact.dispose();
  }
}
var nativeWorkflowUpsertFormParameters = [
  { Name: "task", ClrType: "System.String", Description: "Complete business requirements for the workflow Form. If modifying a task or print Form copied from a request Form, do not enumerate or restate read-only controls or preserved behavior; list only the controls that must be made editable and any missing controls to add, including their required, optional, or dynamic rules. Add missing approved controls to this same Form instead of requesting another copy. All other copied controls and native behavior are preserved by default.", Optional: false },
  { Name: "formType", ClrType: "System.Int32", Description: "Form role type for both creation and modification: 1 for request, 2 for task, or 5 for print. Matches the Form's top-level type, not its storage pagetype; an existing Form's type must match.", Optional: false },
  { Name: "id", ClrType: "System.String", Description: "Authoritative existing Form ID to modify; omit it when creating a new Form.", Optional: true, DefaultValue: null },
  { Name: "formName", ClrType: "System.String", Description: "Exact display name, required when id is omitted. A unique existing Form of the same type and trimmed name is patched instead of creating a duplicate. Explicit id takes precedence.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeWorkflowUpsertFormTool = class _NativeWorkflowUpsertFormTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_upsert_form";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowUpsertFormTool.ToolName;
  }
  get EventDisplayName() {
    return "Upsert Workflow Form";
  }
  get Description() {
    return "Create or modify one request (formType = 1), task (formType = 2), or print (formType = 5) workflow form through WorkflowFormAgent and wait for its durable result. Task and print forms use the same creation and patch contract, distinguished by formType. Include every requested detail in the task, including section descriptions and control placeholders; do not omit details when splitting work across tools. Requires workflow_initialize to have succeeded first; never delegate after failed initialization.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["id", "formType", "formName"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowUpsertFormHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowUpsertFormParameters);
  }
  CreateContinuationHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindContinuation((resume, signal) => resumeNativeWorkflowUpsertForm(services, resume, signal));
  }
};

// dist/runtime/native-workflow-tool-set.js
var NativeWorkflowAgentToolSet = class {
  Name = "WorkflowAgentToolSet";
  Bindings;
  constructor(platform) {
    this.Bindings = [
      platform.CreateBinding(new NativeWorkflowInitializeTool(platform.Initialize).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeScheduledWorkflowConfigureSettingsTool(platform.Scheduled).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowSetMetadataTool(platform.Metadata).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowSetTrackingNumberTool(platform.TrackingNumber).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowSetRequestTitleTool(platform.RequestTitle).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowUpsertFormTool(platform.UpsertForm).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowUpsertNodeGraphTool(platform.UpsertNodeGraph).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowCopyFormTool(platform.CopyForm).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowDeleteFormTool(platform.DeleteForm).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowUpsertVariableTool(platform.UpsertVariable).CreateRegistration(), ["WorkflowAgent"]),
      platform.CreateBinding(new NativeWorkflowDeleteVariableTool(platform.DeleteVariable).CreateRegistration(), ["WorkflowAgent"])
    ];
  }
};

// dist/runtime/native-workflow-plan-completion.js
var NativeWorkflowPlanCompletion = class {
  Validator;
  Baselines;
  Primitives;
  PermissionRules;
  constructor(Validator, Baselines, Primitives, PermissionRules) {
    this.Validator = Validator;
    this.Baselines = Baselines;
    this.Primitives = Primitives;
    this.PermissionRules = PermissionRules;
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && (error2.exceptionType === family || family === "ArgumentException" && error2.exceptionType === "ArgumentNullException") || this.Primitives.ExceptionIs(error2, family);
  }
  async CompleteAsync(context, tree, node, requirements2, draft, ct) {
    if (nativeListObject(node).Kind !== "workflow-plan" || (nativeListObject(draft).Children?.length ?? 0) > 0 || node.ParentNodeId !== null && nativeListObject(context.Task).AgentType !== NativeDesignPlanAgentTypes.ListWorkflow && !isNativeDesignPlanAppChild(tree, node))
      return NativeToolExecutionResult.Reject("complete_workflow_node_required", "Submit one complete Workflow plan node without component planning children.");
    if (context.Task.AgentType === NativeDesignPlanAgentTypes.ListWorkflow && !anyNativeListSequence(nativeListObject(tree).Nodes, (parent) => nativeListObject(parent).NodeId === node.ParentNodeId && (parent.PlannerAgentType === NativeDesignPlanAgentTypes.DataList || parent.PlannerAgentType === NativeDesignPlanAgentTypes.DocumentLibrary)))
      return NativeToolExecutionResult.Reject("list_workflow_parent_required", "List Workflow planning must belong to a Data List plan.");
    requirements2 = resolveNativeAppPlanRequirements(tree, node, requirements2);
    const sourceIds = new Set(mapNativeListSequence(nativeListObject(nativeListObject(tree).Revision).Sources, (source2) => nativeListObject(source2).Id));
    if (nativeListObject(requirements2).length === 0 || anyNativeListSequence(requirements2, (requirement) => !NativeDesignPlanValidator.HasValidRequirementSources(nativeListObject(requirement), sourceIds)))
      return NativeToolExecutionResult.Reject("invalid_requirement_source", "Reference valid fixed source IDs. Only assumptions may have empty sourceRefs.", { allowedSourceRefs: sourceIds });
    if (draft.ResourceRefs === null)
      return NativeToolExecutionResult.Reject("invalid_plan_draft", "resourceRefs must be arrays inside draft.");
    if (draft.WorkflowPermissions !== null) {
      if (context.Task.AgentType !== NativeDesignPlanAgentTypes.ApprovalWorkflow)
        return NativeToolExecutionResult.Reject("workflow_permissions_invalid", "Only approval workflows support action permissions.");
      try {
        const scope2 = getRequiredApplicationScopeFromToolContext(context);
        const permissions = NativeWorkflowPermissionChanges.FromData(draft.WorkflowPermissions, this.PermissionRules);
        permissions.Validate(scope2);
        permissions.ValidateGroupDependencies(tree, node);
      } catch (error2) {
        if (!this.Is(error2, "ArgumentException"))
          throw error2;
        return NativeToolExecutionResult.Reject("workflow_permissions_invalid", this.Primitives.ExceptionMessage(error2));
      }
    }
    if (isBuilderWhitespace(draft.Title ?? "") || nativeListObject(draft.Title).length > 200 || isBuilderWhitespace(draft.Summary ?? "") || nativeListObject(draft.Summary).length > 1e3 || isBuilderWhitespace(draft.Markdown ?? "") || nativeListObject(draft.Markdown).length > 64e3)
      return NativeToolExecutionResult.Reject("invalid_plan_content", "Title, summary and complete Markdown must be nonempty and within limits.");
    const createsRoot = context.Task.AgentType !== NativeDesignPlanAgentTypes.ListWorkflow && (isNativeDesignPlanAppChild(tree, node) ? nativeListObject(node.Contract).TargetRef : nativeListObject(tree.Revision).TargetRef) === null;
    if (createsRoot && !NativeWorkflowPlanIdentity.IsValidKey(draft.WorkflowKey))
      return NativeToolExecutionResult.Reject("invalid_workflow_plan_key", "A new root Workflow requires draft.workflowKey: 1–100 letters, digits, underscores or hyphens, starting with a letter or digit.");
    if (!createsRoot && draft.WorkflowKey !== null)
      return NativeToolExecutionResult.Reject("unexpected_workflow_plan_key", "Only new root Workflows declare draft.workflowKey.");
    if (draft.WorkflowReportSource !== null) {
      if (context.Task.AgentType !== NativeDesignPlanAgentTypes.ApprovalWorkflow)
        return NativeToolExecutionResult.Reject("workflow_report_source_invalid", "Only an Approval Workflow can supply a Form Report.");
      let expectedKey = draft.WorkflowKey;
      if (node.Contract !== null && node.Contract.TargetRef !== null) {
        const baseline = await this.Baselines.ResolveAsync(context, tree, node, ct);
        const definition = baseline === null ? null : this.Baselines.Bindings.Serialization.Deserialize(baseline.Definition, this.Baselines.Bindings.DefinitionTypes.Workflow, nativeDesignPlanJsonPolicy);
        expectedKey = definition?.Key ?? null;
      }
      const source2 = draft.WorkflowReportSource, fields = source2.Fields;
      if (expectedKey === null || source2.WorkflowKey !== expectedKey || fields === null || fields.some((field) => field === null || isBuilderWhitespace(field.Key ?? "") || !/^(v_.+|vlist_.+)$/.test(field.Key) || field.Key.includes(":") || /\s/.test(field.Key) || isBuilderWhitespace(field.Name ?? "") || isBuilderWhitespace(field.Type ?? "")) || new Set(fields.map((field) => field?.Key)).size !== fields.length)
        return NativeToolExecutionResult.Reject("workflow_report_source_invalid", "Provide workflowReportSource with the fixed Workflow key and unique final reportable variable fields. Use [] for system fields only.");
    }
    if (new Set(mapNativeListSequence(requirements2, (requirement) => nativeListObject(requirement).Id)).size !== requirements2.length)
      return NativeToolExecutionResult.Reject("duplicate_plan_keys", "Requirement IDs and operation logical keys must be unique.");
    const contract4 = nativeListObject(node.Contract);
    node = {
      ...node,
      Title: trimBuilderWhitespace(nativeListObject(draft.Title)),
      Summary: trimBuilderWhitespace(nativeListObject(draft.Summary)),
      Markdown: trimBuilderWhitespace(nativeListObject(draft.Markdown)),
      Contract: createNativeDesignPlanContract({
        TargetRef: contract4.TargetRef,
        Baseline: contract4.Baseline,
        ContractVersion: contract4.ContractVersion,
        WorkflowMode: context.Task.AgentType === NativeDesignPlanAgentTypes.ScheduledWorkflow ? "schedule" : context.Task.AgentType === NativeDesignPlanAgentTypes.ListWorkflow ? "list" : "approval",
        ResourceRefs: draft.ResourceRefs,
        WorkflowKey: draft.WorkflowKey,
        WorkflowReportSource: draft.WorkflowReportSource,
        WorkflowPermissions: draft.WorkflowPermissions,
        SkipPublish: draft.SkipPublish
      }),
      RequirementRefs: node.ParentNodeId === null ? Array.from(mapNativeListSequence(requirements2, (requirement) => nativeListObject(requirement).Id)) : node.RequirementRefs,
      Status: NativeDesignPlanNodeStatus.Finalized,
      ProducerRunId: context.Task.RunId,
      VersionNo: this.Primitives.AddInt64Unchecked(node.VersionNo, 1n),
      InputHash: this.Validator.Hash({ Sources: nativeListObject(tree.Revision).Sources, requirements: requirements2, Language: nativeListObject(tree.Revision).Language, SnapshotId: nativeListObject(context.ResourceSnapshot).SnapshotId }, nativeWorkflowPlanCompletionInputHashJsonType)
    };
    node = { ...node, ContentHash: this.Validator.ContentHash(node) };
    tree = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Requirements: node.ParentNodeId === null ? requirements2 : nativeListObject(tree.Revision).Requirements }, Array.from(mapNativeListSequence(tree.Nodes, (current) => nativeListObject(current).NodeId === node.NodeId ? node : current)));
    try {
      if (node.ParentNodeId === null)
        tree = this.Validator.Freeze(tree);
      else
        this.Validator.Validate(tree, false);
    } catch (error2) {
      if (!this.Is(error2, "InvalidDataException"))
        throw error2;
      return NativeToolExecutionResult.Reject("invalid_complete_design_plan", this.Primitives.ExceptionMessage(error2));
    }
    await this.Baselines.SaveTreeAsync(context, tree, ct);
    const reference2 = createNativePlanRef(nativeListObject(tree.Revision).RevisionId, node.NodeId, node.ContentHash);
    await context.AgentContext.SetDefinitionAsync(this.Primitives.SerializePlanRefToElement(reference2, nativeDesignPlanJsonPolicy), ct);
    return NativeToolExecutionResult.CompleteAgent("Complete Workflow design plan finalized.", reference2);
  }
};

// dist/runtime/native-control-tree-tools.js
function invalidData12(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation12(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function nullReference16() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var string17 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var blank4 = (value) => value === null || isBuilderWhitespace(value);
function requiredArgument2(value, name) {
  if (value === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  if (value.length === 0 || isBuilderWhitespace(value))
    throw new NativeChildRuntimeError("ArgumentException", `The value cannot be an empty string or composed entirely of whitespace. (Parameter '${name}')`, null, name);
}
function capturedSupport(bindings, source2) {
  const resourceCatalog = source2 === "read" ? void 0 : bindings.ResourceCatalog, AgentContext = bindings.AgentContext;
  const runContext = source2 === "initialize" ? bindings.RunContext : void 0;
  return new NativeControlToolSupport({
    AgentContext,
    get ResourceCatalog() {
      return source2 === "read" ? bindings.ResourceCatalog : resourceCatalog;
    },
    get RunContext() {
      return source2 === "initialize" ? runContext : bindings.RunContext;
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
function createNativeControlInitializeHandler(bindings) {
  const support = capturedSupport(bindings, "initialize"), agentContext = support.Bindings.AgentContext, runContext = support.Bindings.RunContext;
  return async (cancellationToken) => {
    const operation4 = support.ReadOperation(agentContext.Current);
    if (operation4.Kind === NativeControlOperationKind.Update) {
      const state2 = bindings.StateFromObject(agentContext.Current.StateObject), existing = state2?.Definition;
      if (existing instanceof NativeJsonElement)
        return new NativeToolExecutionResult({
          initialized: true,
          alreadyInitialized: true,
          operation: "update",
          type: operation4.ControlType,
          id: existing.getProperty("id").getString()
        });
    }
    if (agentContext.Current.AgentType === "FormControlAgent" && ["table-v2", "collection", "list", "kanban", "gantt"].includes(operation4.ControlType))
      return NativeToolExecutionResult.Reject("specialized_control_agent_required", `Control type '${operation4.ControlType}' must be initialized by its dedicated control Agent.`);
    let control;
    if (operation4.Kind === NativeControlOperationKind.Create) {
      control = await support.LoadDefaultControlSampleAsync(operation4.ControlType, cancellationToken);
      NativeSampleJsonIdRegenerator.RegenerateIds(control);
      applyNativeFormControlRunContextDefaults(control, runContext);
      if (agentContext.Current.AgentType === "WorkflowTableControlAgent") {
        control = new NativeJsonDomObject(void 0, void 0, bindings.JsonDomHashContext);
        control.set("id", string17(NativeSampleJsonIdRegenerator.CreateId()));
        control.set("type", string17("table-v2"));
        control.set("label", string17("Table"));
        control.set("attrs", new NativeJsonDomObject(void 0, void 0, bindings.JsonDomHashContext));
        control.set("children", new NativeJsonDomArray());
      }
      if (agentContext.Current.AgentType === "WorkflowSublistControlAgent") {
        const attrs = requireNativeSublistObject(control, "attrs");
        attrs.set("list-fields", new NativeJsonDomArray());
        attrs.set("list-variables", new NativeJsonDomArray());
        attrs.set("actions", new NativeJsonDomArray());
        control.set("binding", string17(""));
        control.set("children", new NativeJsonDomArray());
      }
    } else {
      control = operation4.ExistingControl?.deepClone().asObject() ?? invalidOperation12("A control update requires a trusted existingControl subtree.");
      if (agentContext.Current.AgentType === "DashboardAnalyticsControlAgent" && (control.get("type")?.getValue(nativeJsonDomTypes.string) ?? null) !== operation4.ControlType) {
        control = await support.LoadDefaultControlSampleAsync(operation4.ControlType, cancellationToken);
        NativeSampleJsonIdRegenerator.RegenerateIds(control);
        control.set("id", string17(operation4.TargetControlId ?? invalidData12("A dashboard analytics replacement requires targetControlId.")));
        const extension = control.get("exts");
        if (extension instanceof NativeJsonDomObject)
          extension.set("i", string17(operation4.TargetControlId));
      } else
        validateNativeControlToolExistingRoot(control, operation4);
    }
    const definition = bindings.SerializeDefaultNodeToElement(control);
    await agentContext.SetDefinitionAsync(definition, cancellationToken);
    const id3 = control.get("id");
    if (id3 === null)
      nullReference16();
    return new NativeToolExecutionResult({
      initialized: true,
      operation: operation4.Kind === NativeControlOperationKind.Create ? "create" : "update",
      type: operation4.ControlType,
      id: id3.getValue(nativeJsonDomTypes.string)
    });
  };
}
function createNativeControlAddChildrenHandler(bindings) {
  const support = capturedSupport(bindings, "children"), agentContext = support.Bindings.AgentContext;
  return async (parentId, children, cancellationToken) => {
    requiredArgument2(parentId, "parentId");
    if (children.valueKind !== "Array" || children.getArrayLength() === 0)
      throw new NativeChildRuntimeError("ArgumentException", "children must be a non-empty JSON array. (Parameter 'children')", null, "children");
    const definition = support.GetCurrentDefinition(agentContext.Current);
    const location = nativeFormFindById(nativeFormDomView(definition), trimBuilderWhitespace(parentId));
    const parent = location === void 0 ? null : nativeFormDomNode(location.control);
    if (parent === null)
      return NativeToolExecutionResult.Reject("control_parent_outside_subtree", "parentId must identify a container in the current control subtree. The Form placement parentControlId cannot be used here; configure the initialized root with control_set_properties.");
    const target2 = parent.get("children");
    if (!(target2 instanceof NativeJsonDomArray))
      return NativeToolExecutionResult.Reject("control_parent_not_container", "This control has no children array. Configure its properties with control_set_properties instead of adding another control.");
    const ids = [];
    try {
      for (const child3 of children.enumerateArray()) {
        const built = await support.BuildFromRequestAsync(child3, 1, cancellationToken, parent.get("type")?.getValue(nativeJsonDomTypes.string) ?? null);
        target2.add(built);
        const id3 = built.get("id");
        if (id3 === null)
          nullReference16();
        ids.push(id3.getValue(nativeJsonDomTypes.string));
      }
    } catch (error2) {
      if (!bindings.IsArgumentException(error2))
        throw error2;
      return NativeToolExecutionResult.Reject("control_children_invalid", error2.message);
    }
    await agentContext.SetDefinitionAsync(bindings.SerializeDefaultNodeToElement(definition), cancellationToken);
    return new NativeToolExecutionResult({ ids });
  };
}
function createNativeControlReadHandler(bindings) {
  const support = capturedSupport(bindings, "read"), agentContext = support.Bindings.AgentContext;
  const object5 = (value) => NativeJsonDomNode.parse(value.getRawText(), void 0, {}, bindings.JsonDomHashContext)?.asObject() ?? nullReference16();
  return async (path2 = null, controlId = null, cancellationToken) => {
    bindings.ThrowIfCancellationRequested(cancellationToken);
    if (!blank4(path2) && !blank4(controlId))
      return NativeToolExecutionResult.Reject("control_read_target_conflict", "Supply path or controlId, not both.");
    const requestedPath = blank4(path2) ? "/" : trimBuilderWhitespace(path2);
    if (agentContext.Current instanceof NativeWorkflowCollectionControlAgentContext && blank4(controlId) && (requestedPath === "/" || requestedPath === "/children"))
      return NativeToolExecutionResult.Reject("collection_broad_read_not_allowed", "Do not read the complete Collection scene or its complete children array. Use the compact trusted context for source and column metadata, or read one specific local branch when a required property is unavailable.");
    const readPath = requestedPath === "/" ? "" : requestedPath;
    const definition = await support.GetOrInitializeDefinitionAsync(agentContext, cancellationToken);
    if (agentContext.Current instanceof NativeWorkflowControlAgentContext) {
      const id3 = definition.valueKind === "Object" && definition.tryGetProperty("formdef") === void 0 ? definition.tryGetProperty("id") : void 0;
      const type3 = id3?.valueKind === "String" && !blank4(id3.getString()) ? definition.tryGetProperty("type") : void 0;
      if (type3?.valueKind !== "String" || blank4(type3.getString()))
        return NativeToolExecutionResult.Reject("control_definition_invalid", "The current Context Definition must contain a single control with id and type. A complete Form definition cannot be read by control_read.");
    }
    try {
      if (!blank4(controlId)) {
        const root = object5(definition), location = nativeFormFindById(nativeFormDomView(root), trimBuilderWhitespace(controlId));
        const selected2 = location === void 0 ? null : nativeFormDomNode(location.control);
        return selected2 === null ? new NativeToolExecutionResult({ controlId, found: false, message: "Control was not found in the current definition." }) : new NativeToolExecutionResult({ controlId, found: true, controlSummary: projectNativeFormControlDetails(selected2) });
      }
      if (agentContext.Current instanceof NativeWorkflowControlAgentContext && requestedPath === "/")
        return new NativeToolExecutionResult({ path: requestedPath, found: true, controlSummary: projectNativeFormControlDetails(object5(definition)) });
      const value = bindings.ReadJsonDocument(definition, readPath);
      if (agentContext.Current instanceof NativeWorkflowControlAgentContext && value.valueKind === "Array" && allControlElements(value))
        return new NativeToolExecutionResult({ path: requestedPath, found: true, controlSummaries: [...value.enumerateArray()].map((item) => projectNativeFormControlSummaryTree(object5(item))) });
      if (agentContext.Current instanceof NativeWorkflowControlAgentContext && value.valueKind === "Object" && value.tryGetProperty("id") !== void 0 && value.tryGetProperty("type") !== void 0)
        return new NativeToolExecutionResult({ path: requestedPath, found: true, controlSummary: projectNativeFormControlDetails(object5(value)) });
      return new NativeToolExecutionResult({ path: requestedPath, found: true, value });
    } catch (error2) {
      if (!bindings.IsArgumentException(error2) && !bindings.IsInvalidOperationException(error2) && !bindings.IsKeyNotFoundException(error2))
        throw error2;
      return new NativeToolExecutionResult({ path: requestedPath, found: false, message: error2.message });
    }
  };
}
function allControlElements(value) {
  for (const item of value.enumerateArray())
    if (item.valueKind !== "Object" || item.tryGetProperty("id") === void 0 || item.tryGetProperty("type") === void 0)
      return false;
  return true;
}
var cancellation5 = { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true };
var nativeControlInitializeParameters = [cancellation5];
var nativeControlAddChildrenParameters = [
  { Name: "parentId", ClrType: "System.String", Description: "Stable ID of the parent control receiving the children.", Optional: false },
  { Name: "children", ClrType: "System.Text.Json.JsonElement", Description: "Basic child controls in display order. Each node may recursively contain children.", Optional: false },
  cancellation5
];
var nativeControlReadParameters = [
  { Name: "path", ClrType: "System.String", Description: "Use '/' for the current controlSummary, or a local RFC 6901 JSON Pointer. Omit when supplying controlId.", Optional: true, DefaultValue: null },
  { Name: "controlId", ClrType: "System.String", Description: "Optional control ID within the current definition only; cannot be combined with path.", Optional: true, DefaultValue: null },
  cancellation5
];
var NativeControlInitializeTool = class _NativeControlInitializeTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "control_initialize";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeControlInitializeTool.ToolName;
  }
  get EventDisplayName() {
    return "Initialize Control";
  }
  get Description() {
    return "Initialize the current control subtree from its approved default Sample for create, or from the trusted existing subtree for update.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.bindings.BindInitializeHandler(createNativeControlInitializeHandler(this.bindings.GetExecutionBindings(context)), nativeControlInitializeParameters);
  }
};
var NativeControlAddChildrenTool = class _NativeControlAddChildrenTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "control_add_children";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeControlAddChildrenTool.ToolName;
  }
  get EventDisplayName() {
    return "Add Control Children";
  }
  get Description() {
    return "Add explicitly requested basic descendants beneath a container in the current control subtree. parentId must be that container's current ID, never the Form placement parentControlId. Do not use this Tool to create or configure the already initialized root.";
  }
  get InputSchemaJson() {
    return nativeControlAddChildrenInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["parentId"]);
  }
  CreateHandler(context) {
    return this.bindings.BindAddChildrenHandler(createNativeControlAddChildrenHandler(this.bindings.GetExecutionBindings(context)), nativeControlAddChildrenParameters);
  }
};
var NativeControlReadTool = class _NativeControlReadTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "control_read";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeControlReadTool.ToolName;
  }
  get EventDisplayName() {
    return "Read Control";
  }
  get Description() {
    return "Read a controlSummary from the current control definition, never the parent page. Use controlId to locate a control in this subtree, or path '/' for its root. A selected control returns its configuration and one-level child summaries, like form_get_controls. A control array returns controlSummaries. Other RFC 6901 paths read a local configuration branch as value.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.bindings.BindReadHandler(createNativeControlReadHandler(this.bindings.GetExecutionBindings(context)), nativeControlReadParameters);
  }
};
var nativeControlAddChildrenInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["parentId", "children"],\n  "properties": {\n    "parentId": { "type": "string", "minLength": 1, "description": "ID of a container in the current control subtree, never the Form placement parentControlId." },\n    "children": {\n      "type": "array",\n      "minItems": 1,\n      "items": { "$ref": "#/$defs/control" }\n    }\n  },\n  "$defs": {\n    "control": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": ["type", "properties"],\n      "properties": {\n        "type": { "type": "string", "minLength": 1 },\n        "properties": {\n          "type": "array",\n          "items": {\n            "type": "object",\n            "additionalProperties": false,\n            "required": ["path", "value"],\n            "properties": {\n              "path": { "type": "string", "minLength": 1 },\n              "value": {}\n            }\n          }\n        },\n        "children": {\n          "type": "array",\n          "items": { "$ref": "#/$defs/control" }\n        }\n      }\n    }\n  }\n}';

// dist/runtime/native-public-form-save.js
var stringValue = (value) => value instanceof NativeJsonElement && value.valueKind === "String" ? value.getString() : null;
function fixedTitles(form) {
  const titles = /* @__PURE__ */ new Map();
  if (form?.Resource.valueKind !== "Object")
    return titles;
  nativeFormTraverse(form.Resource, (control) => {
    const field = control.get("fieldID");
    const fieldId = field instanceof NativeJsonElement && field.valueKind === "Number" ? field.getRawText() : stringValue(field);
    const id3 = stringValue(control.get("id")), title = stringValue(control.get("label_cus")), formula = control.get("label_var");
    const hasFormula = formula instanceof NativeJsonElement && formula.valueKind === "Array" && formula.getArrayLength() > 0;
    if (fieldId && !isBuilderWhitespace(fieldId) && fieldId !== "0" && id3 && !isBuilderWhitespace(id3) && title && !isBuilderWhitespace(title) && !hasFormula && !titles.has(id3))
      titles.set(id3, title);
    return { action: NativeFormTreeVisitAction.Continue };
  });
  return titles;
}
async function writeNativePublicForm(form, current, write, read3) {
  const previous = fixedTitles(current);
  const changed = [...fixedTitles(form)].filter(([id3, title]) => previous.get(id3) !== title);
  await write();
  if (!changed.length)
    return;
  const saved = await read3(), titles = fixedTitles(saved?.ID === form.ID ? saved : null);
  for (const [id3, title] of changed)
    if (titles.get(id3) !== title)
      throw new NativeChildRuntimeError("InvalidDataException", `Public Form '${form.ID}' field control '${id3}' did not return the requested canvas title after saving.`);
}

// dist/runtime/native-list-object-save.js
var invalid38 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var containsString = (source2, value) => anyNativeListSequence(source2, (item) => item === value);
var NativeListObjectSave = class {
  BusinessExecution;
  Deletions;
  DefinitionDeletion;
  Bindings;
  constructor(BusinessExecution, Deletions, DefinitionDeletion, Bindings) {
    this.BusinessExecution = BusinessExecution;
    this.Deletions = Deletions;
    this.DefinitionDeletion = DefinitionDeletion;
    this.Bindings = Bindings;
  }
  ExecutedWorkflowIds(tree, frame2) {
    const dictionary6 = this.BusinessExecution.Bindings.Dictionary;
    return mapNativeListSequence(filterSequence(filterSequence(nativeListObject(tree).Nodes, (item) => nativeListObject(item).ParentNodeId === nativeListObject(frame2.PlanRef).NodeId), (item) => dictionary6.ContainsKey(nativeListObject(nativeListObject(tree.Revision).Execution).NestedWorkflowResults, nativeListObject(item).NodeId)), (item) => nativeListObject(dictionary6.Get(nativeListObject(nativeListObject(tree.Revision).Execution).NestedWorkflowResults, nativeListObject(item).NodeId)).WorkflowId);
  }
  async SaveReadyAsync(context, ct, finalizing = false) {
    const self = this;
    const list = nativeListObject(nativeListObject(context).AgentContext).GetRequired(this.Bindings.ContextType);
    let definition = list.State.ListDefinition ?? invalid38("The List projection is unavailable.");
    const service2 = nativeListObject(context.HostServices).DataLists, listId = nativeListObject(definition.ListInfo).ListId;
    if (anyNativeListSequence(nativeListObject(list.State.PendingObjectWrites).keys(), (key2) => nativeListObject(key2).startsWith("delete:") && key2 !== "delete:Fields:" + (listId ?? "")))
      invalid38("A previous deletion outcome is unknown; no write was repeated.");
    const bundleWorkflowIds = /* @__PURE__ */ new Set();
    let fieldsToDelete = [];
    const executionFrame = readNativeListDesignPlanExecutionFrame(list.Requirements.ContextScope);
    let deletionPlan = null, deletionBaseline = null;
    let approvedBaseline = null;
    const deferredMappings = /* @__PURE__ */ new Set();
    const validator = this.Deletions.Validation.DefinitionValidator, validation2 = this.Deletions.Validation;
    const write = new NativeListObjectWriteSession({ AgentContext: context.AgentContext, ContextType: this.Bindings.ContextType, Equivalence: this.Bindings.Equivalence, Resources: service2 }, ct);
    if (executionFrame !== null) {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(executionFrame.PlanRef).RevisionId, ct) ?? invalid38("The approved List plan is unavailable.");
      const node = this.BusinessExecution.Baselines.Validator.Resolve(tree, executionFrame.PlanRef);
      deletionPlan = nativeListObject(node.Contract).DataListDeletion;
      approvedBaseline = await this.BusinessExecution.BaselineAsync(context, tree, node, this.BusinessExecution.Baselines.Bindings.DefinitionTypes.DataList, ct);
      if (!finalizing && approvedBaseline !== null) {
        const workflowKeys = new Set(mapNativeListSequence(filterSequence(tree.Nodes, (child3) => nativeListObject(child3).ParentNodeId === node.NodeId && nativeListObject(child3).Kind === "workflow-plan"), (child3) => nativeListObject(child3).Key));
        const notificationIds = new Set(mapNativeListSequence(filterSequence(nativeListObject(node.Contract).ResourceRefs, (reference2) => nativeListObject(reference2).Kind === "notification"), (reference2) => nativeListObject(reference2).Id));
        const editedMappings = new Set(mapNativeListSequence(filterSequence(approvedBaseline.Notifications, (item) => notificationIds.has(nativeListInvariantId(nativeListObject(item).ID))), (item) => nativeListObject(item).CategoryID));
        for (const mapping of nativeListObject(definition.ListFlowMappings))
          if (workflowKeys.has(nativeListObject(mapping).DefKey) && editedMappings.has(nativeListObject(mapping).ID))
            deferredMappings.add(nativeListObject(mapping).ID);
      }
      if (deletionPlan !== null) {
        deletionBaseline = approvedBaseline ?? invalid38("The approved deletion baseline is unavailable.");
        if (!isNativeListFieldReplacementReady(deletionBaseline, definition, deletionPlan))
          return { ListId: listId, ListType: nativeListObject(definition.ListInfo).Type, Title: nativeListObject(definition.ListInfo).Title, SavedObjects: [], WorkflowIds: [] };
        definition = this.DefinitionDeletion.Services.Replacement.RestoreReferences(deletionBaseline, definition, deletionPlan);
        this.DefinitionDeletion.ValidateResult(deletionBaseline, definition, deletionPlan);
        await validator.ValidateAsync(definition, context.ResourceCatalog, ct, deletionBaseline);
        await context.AgentContext.UpdateStateAsync(this.Bindings.ContextType, (current) => new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: definition }), ct);
      }
      await this.BusinessExecution.SharedResources.ValidateBeforeSaveAsync(context, node, new NativeDesignObjectRef("datalist", listId), ct);
      let replacements2;
      if (deletionPlan !== null && deletionBaseline !== null && !((replacements2 = deletionPlan.FieldReplacements) !== null && replacements2.length > 0))
        fieldsToDelete = [...mapNativeListSequence(filterSequence(deletionPlan.Targets, (target2) => nativeListObject(target2).Kind === NativeDataListDeletionKind.Field), (target2) => nativeListObject(target2).Id)];
      for (const workflowId of this.ExecutedWorkflowIds(tree, executionFrame))
        bundleWorkflowIds.add(workflowId);
    }
    let storedWrite;
    const storedInfo = !nativeListObject(list.State.PendingObjectWrites).has("list") && (storedWrite = tryGetNativeListObjectWriteValue(list.State.ObjectWrites, "list")).Found ? this.Bindings.InfoType.deserialize(storedWrite.Value) : await nativeListObject(service2).GetListInfoAsync(listId, ct);
    const indexJson = definition.AdditionalProperties.get("objectIndex");
    const index = indexJson !== void 0 ? this.Bindings.DeserializeContextObjectIndex(indexJson) ?? invalid38("The List object index is invalid.") : storedInfo === null ? { Views: [], Forms: [], Notifications: [], Workflows: [], PublicForms: [] } : await nativeListObject(service2).ListObjectsAsync(listId, ct) ?? invalid38("The List object index is unavailable.");
    if (!definition.AdditionalProperties.has("objectIndex"))
      await context.AgentContext.UpdateStateAsync(this.Bindings.ContextType, (current) => {
        const currentDefinition = nativeListObject(current.State.ListDefinition), properties3 = copyNativeListObjectWriteDictionary(nativeListObject(current.State.ListDefinition).AdditionalProperties, { kind: "json-element" });
        properties3.set("objectIndex", this.Bindings.SerializeContextObjectIndexToElement(index));
        return new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: { ...currentDefinition, AdditionalProperties: properties3 } });
      }, ct);
    let storedFields = !nativeListObject(list.State.PendingObjectWrites).has("fields") && (storedWrite = tryGetNativeListObjectWriteValue(list.State.ObjectWrites, "fields")).Found ? this.Bindings.FieldsType.deserialize(storedWrite.Value) ?? invalid38("The saved field collection is invalid.") : storedInfo === null ? [] : await nativeListObject(service2).GetFieldsAsync(listId, ct) ?? invalid38("The authoritative field collection is unavailable.");
    if (!nativeListObject(list.State.PendingObjectWrites).has("list") && this.Bindings.Equivalence.Equivalent(storedInfo, definition.ListInfo))
      await write.Confirm("list", this.Bindings.InfoType.serialize(definition.ListInfo));
    let replacements;
    if (deletionPlan !== null && deletionBaseline !== null && (replacements = deletionPlan.FieldReplacements) !== null && replacements.length > 0) {
      let transition = this.DefinitionDeletion.Apply(deletionBaseline, deletionPlan);
      if (!anyNativeListSequence(transition.Layouts, (view) => nativeListObject(view).IsDefault))
        transition = { ...transition, Layouts: [...mapNativeListSequence(transition.Layouts, (view) => ({ ...nativeListObject(view), IsDefault: anyNativeListSequence(definition.Layouts, (current) => nativeListObject(current).LayoutId === view.LayoutId && current.IsDefault) }))] };
      for (const view of orderNativeListViewsByDefault(filterSequence(transition.Layouts, (item) => anyNativeListSequence(deletionBaseline.Layouts, (old) => nativeListObject(old).LayoutId === nativeListObject(item).LayoutId && !this.Bindings.Equivalence.Equivalent(old, item)))))
        await SaveView(nativeListObject(view), true);
      for (const item of filterSequence(transition.Forms, (item2) => anyNativeListSequence(deletionBaseline.Forms, (old) => nativeListObject(old).LayoutId === nativeListObject(item2).LayoutId && !this.Bindings.Equivalence.Equivalent(old, item2)))) {
        const form = nativeListObject(item);
        await write.Save(this.Bindings.LayoutType, "transition:form:" + (form.LayoutId ?? ""), form, () => nativeListObject(service2).GetFormAsync(listId, form.LayoutId, ct), async () => {
          await nativeListObject(service2).WriteFormAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, form), ct);
        }, (value, saved) => validation2.Form(value, saved));
      }
      for (const item of filterSequence(transition.PublicForms, (item2) => anyNativeListSequence(deletionBaseline.PublicForms, (old) => nativeListObject(old).ID === nativeListObject(item2).ID && !this.Bindings.Equivalence.Equivalent(old, item2)))) {
        const form = nativeListObject(item);
        await write.Save(this.Bindings.PublicFormType, "transition:publicForm:" + validator.Globalization.FormatCurrentCultureInt64(form.ID), form, () => nativeListObject(service2).GetPublicFormAsync(listId, nativeListInvariantId(form.ID), ct), async () => {
          await nativeListObject(service2).WritePublicFormAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, form), ct);
        }, (value) => validation2.PublicForm(value));
      }
      if (!this.Bindings.Equivalence.Equivalent(transition.ListInfo, deletionBaseline.ListInfo))
        await write.Save(this.Bindings.InfoType, "transition:list", transition.ListInfo, () => nativeListObject(service2).GetListInfoAsync(listId, ct), async () => {
          await nativeListObject(service2).WriteListAsync(new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, new NativeDataListWriteDefinition(transition.ListInfo)), ct);
        }, (value, baseline) => validation2.ListInfo(value, baseline));
      await this.Deletions.ApplyDeletionsAsync(context, definition, ct);
      const deletedIds = new Set(mapNativeListSequence(filterSequence(deletionPlan.Targets, (target2) => nativeListObject(target2).Kind === NativeDataListDeletionKind.Field), (target2) => nativeListObject(target2).Id));
      storedFields = [...filterSequence(storedFields, (field) => !deletedIds.has(nativeListObject(field).FieldId))];
    }
    const fieldsToWrite = [...filterSequence(definition.Fields, (field) => !anyNativeListSequence(storedFields, (saved) => nativeListObject(saved).FieldId === nativeListObject(field).FieldId && this.Bindings.Equivalence.Equivalent(saved, field)))];
    const retainedFields = [...filterSequence(storedFields, (field) => !containsString(fieldsToDelete, nativeListObject(field).FieldId))];
    const expectedFields = [...concatNativeListSequence(filterSequence(retainedFields, (saved) => allNativeListSequence(fieldsToWrite, (field) => nativeListObject(field).FieldId !== saved.FieldId)), fieldsToWrite)];
    await validation2.FieldChangesAsync(fieldsToWrite, expectedFields, nativeListObject(definition.ListInfo).Type, context.ResourceCatalog, ct, retainedFields);
    const fieldChanges = deletionPlan === null && fieldsToWrite.length > 0 ? new NativeDataListFieldChanges(fieldsToWrite) : null;
    let fieldsCommittedWithList = false;
    await write.Save(this.Bindings.InfoType, "list", definition.ListInfo, () => Promise.resolve(storedInfo), async (current) => {
      await nativeListObject(service2).WriteListAsync(new NativeDataListObjectWrite(current === null ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update, new NativeDataListWriteDefinition(definition.ListInfo, fieldChanges)), ct);
      fieldsCommittedWithList = fieldChanges !== null;
    }, (value, baseline) => validation2.ListInfo(value, baseline));
    if (fieldsToDelete.length === 0)
      await SaveFields();
    const hasDefaultView = anyNativeListSequence(definition.Layouts, (view) => nativeListObject(view).IsDefault) || anyNativeListSequence(index.Views, (view) => nativeListObject(view).IsDefault && !anyNativeListSequence(definition.Layouts, (projected) => nativeListObject(projected).LayoutId === view.LayoutId));
    for (const view of orderNativeListViewsByDefault(definition.Layouts)) {
      if (!nativeListObject(view).IsDefault && !hasDefaultView)
        continue;
      await SaveView(view);
    }
    for (const item of nativeListObject(definition.Forms)) {
      const form = nativeListObject(item);
      await write.Save(this.Bindings.LayoutType, "form:" + (form.LayoutId ?? ""), form, () => nativeListObject(service2).GetFormAsync(listId, form.LayoutId, ct), async (current) => {
        await nativeListObject(service2).WriteFormAsync(listId, new NativeDataListObjectWrite(current === null ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update, form), ct);
      }, (value, saved) => validation2.Form(value, saved));
    }
    for (const value of nativeListObject(definition.ListFlowMappings)) {
      const mapping = nativeListObject(value);
      if (deferredMappings.has(mapping.ID))
        continue;
      const workflow = nativeListObject(singleNativeListSequence(definition.Workflows, (item) => nativeListObject(item).Key === mapping.DefKey));
      if (workflow.Id === null || !bundleWorkflowIds.has(workflow.Id))
        continue;
      const bundle = { Workflow: workflow, Mapping: mapping, Triggers: [...filterSequence(definition.Notifications, (item) => nativeListObject(item).CategoryID === mapping.ID)] }, mappingId = nativeListInvariantId(mapping.ID);
      if (bundle.Triggers?.some((trigger) => list.State.PendingNotificationConditions.includes(nativeListObject(trigger).ID)))
        continue;
      const key2 = "workflow:" + mappingId, acknowledged = tryGetNativeListObjectWriteValue(list.State.ObjectWrites, key2);
      const previousWorkflow = approvedBaseline?.Workflows?.find((item) => item?.Id === workflow.Id);
      const previousMapping = approvedBaseline?.ListFlowMappings?.find((item) => item?.ID === mapping.ID);
      const original = acknowledged.Found ? this.Bindings.WorkflowBundleType.deserialize(acknowledged.Value) : previousWorkflow && previousMapping ? {
        Workflow: previousWorkflow,
        Mapping: previousMapping,
        Triggers: [...filterSequence(approvedBaseline.Notifications, (item) => nativeListObject(item).CategoryID === mapping.ID)]
      } : null;
      await write.SaveMerged(this.Bindings.WorkflowBundleType, key2, bundle, () => nativeListObject(service2).GetWorkflowBundleAsync(listId, mappingId, ct), (desired, current) => mergeNativeListWorkflowBundle(this.Bindings.WorkflowBundleType, this.Bindings.NotificationType, original, desired, current), async (current, payload) => {
        await nativeListObject(service2).WriteWorkflowBundleAsync(listId, new NativeDataListObjectWrite(current === null ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update, payload), ct);
      }, (value2, saved) => {
        validation2.WorkflowBundle(value2, saved);
        if (saved !== null)
          ensureNativeListWorkflowBundleRetainsIdentity(value2, saved);
        else if (original !== null || anyNativeListSequence(index.Workflows, (item) => nativeListObject(item).MappingId === mappingId))
          invalid38(`List Workflow mapping '${mappingId}' no longer exists.`);
      });
    }
    for (const item of filterSequence(definition.Notifications, (item2) => {
      let category2;
      return ((category2 = nativeListObject(item2).CategoryID) === null || category2 === 0n || anyNativeListSequence(definition.ListFlowMappings, (mapping) => nativeListObject(mapping).ID === item2.CategoryID)) && ((category2 = item2.CategoryID) === null || category2 === 0n || !anyNativeListSequence(definition.ListFlowMappings, (mapping) => nativeListObject(mapping).ID === item2.CategoryID && anyNativeListSequence(definition.Workflows, (workflow) => nativeListObject(workflow).Key === mapping.DefKey && workflow.Id !== null && bundleWorkflowIds.has(workflow.Id))));
    })) {
      const notification = nativeListObject(item), notificationId = nativeListInvariantId(notification.ID);
      if (list.State.PendingNotificationConditions.includes(notification.ID) || notification.CategoryID !== null && deferredMappings.has(notification.CategoryID))
        continue;
      const key2 = "notification:" + notificationId, acknowledged = tryGetNativeListObjectWriteValue(list.State.ObjectWrites, key2);
      const original = acknowledged.Found ? this.Bindings.NotificationType.deserialize(acknowledged.Value) : approvedBaseline?.Notifications?.find((item2) => item2?.ID === notification.ID) ?? null;
      await write.SaveMerged(this.Bindings.NotificationType, key2, notification, () => nativeListObject(service2).GetNotificationAsync(listId, notificationId, ct), (desired, current) => original === null ? desired : mergeNativeListChild(this.Bindings.NotificationType, original, desired, current, "/notifications/" + notificationId), async (current, payload) => {
        await nativeListObject(service2).WriteNotificationAsync(listId, new NativeDataListObjectWrite(current === null ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update, payload), ct);
      }, (value, saved) => {
        validation2.Notification(value, this.BusinessExecution.Baselines.Validator.Bindings.Query.SingleOrDefault(definition.ListFlowMappings, (mapping) => nativeListObject(mapping).ID === value.CategoryID));
        if (saved === null && (original !== null || anyNativeListSequence(index.Notifications, (item2) => nativeListObject(item2).NotificationId === notificationId)))
          invalid38(`List notification '${notificationId}' no longer exists.`);
      });
    }
    for (const item of nativeListObject(definition.PublicForms)) {
      const form = nativeListObject(item), formId = nativeListInvariantId(form.ID);
      const read3 = () => nativeListObject(service2).GetPublicFormAsync(listId, formId, ct);
      await write.Save(this.Bindings.PublicFormType, "publicForm:" + formId, form, read3, (current) => writeNativePublicForm(form, current, async () => {
        await nativeListObject(service2).WritePublicFormAsync(listId, new NativeDataListObjectWrite(current === null ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update, form), ct);
      }, read3), (value) => validation2.PublicForm(value));
    }
    await this.Deletions.ApplyDeletionsAsync(context, definition, ct);
    if (fieldsToDelete.length > 0)
      await SaveFields();
    if (nativeListObject(definition.Items).size > 0) {
      const payload = this.Bindings.ItemsType.serialize(definition.Items), currentState = context.AgentContext.GetRequired(this.Bindings.ContextType).State, savedSamples = tryGetNativeListObjectWriteValue(currentState.ObjectWrites, "samples");
      if (!savedSamples.Found || savedSamples.Value !== payload) {
        if (nativeListObject(currentState.PendingObjectWrites).has("samples"))
          invalid38("The previous sample write outcome is unknown; no records were recreated.");
        await context.AgentContext.UpdateStateAsync(this.Bindings.ContextType, (current) => {
          const pending = copyNativeListObjectWriteDictionary(current.State.PendingObjectWrites);
          pending.set("samples", payload);
          return new NativeListAgentState(current.State.Codecs, { ...current.State, PendingObjectWrites: pending });
        }, ct);
        const records = [...mapNativeListSequence(definition.Items, (item) => new NativeDataListSampleRecord(item[1], item[0]))];
        const ids = await nativeListObject(service2).WriteSampleRecordsAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Create, new NativeDataListSampleBatch(records)), ct);
        if (!this.Bindings.Enumerable.SequenceEqualInt64(ids, mapNativeListSequence(records, (item) => item.Id)))
          invalid38("The host changed sample record identities.");
        await context.AgentContext.UpdateStateAsync(this.Bindings.ContextType, (current) => {
          const pending = copyNativeListObjectWriteDictionary(current.State.PendingObjectWrites);
          pending.delete("samples");
          const writes = copyNativeListObjectWriteDictionary(current.State.ObjectWrites);
          writes.set("samples", payload);
          return new NativeListAgentState(current.State.Codecs, { ...current.State, ObjectWrites: writes, PendingObjectWrites: pending });
        }, ct);
      }
    }
    await context.AgentContext.UpdateStateAsync(this.Bindings.ContextType, (current) => {
      const currentDefinition = nativeListObject(current.State.ListDefinition);
      const layouts = deletionPlan === null ? [...mapNativeListSequence(nativeListObject(current.State.ListDefinition).Layouts, (view) => confirmedNativeListView(nativeListObject(view), current.State) ?? view)] : nativeListObject(current.State.ListDefinition).Layouts;
      const properties3 = copyNativeListObjectWriteDictionary(nativeListObject(current.State.ListDefinition).AdditionalProperties, { kind: "json-element" });
      properties3.set("objectIndex", this.Bindings.SerializeContextObjectIndexToElement(updateNativeListObjectIndex(index, definition, current.State, { SerializeContextWorkflowBundle: (value) => this.Bindings.WorkflowBundleType.serialize(value) })));
      return new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: { ...currentDefinition, Layouts: layouts, AdditionalProperties: properties3 } });
    }, ct);
    let executedWorkflowIds = [];
    const frame2 = readNativeListDesignPlanExecutionFrame(list.Requirements.ContextScope);
    if (frame2 !== null) {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(frame2.PlanRef).RevisionId, ct) ?? invalid38("The approved List plan is unavailable.");
      executedWorkflowIds = [...this.ExecutedWorkflowIds(tree, frame2)];
    }
    const savedState = context.AgentContext.GetRequired(this.Bindings.ContextType).State, confirmedSamples = tryGetNativeListObjectWriteValue(savedState.ObjectWrites, "samples");
    const sampleRecords = confirmedSamples.Found && confirmedSamples.Value === this.Bindings.ItemsType.serialize(definition.Items) && !nativeListObject(savedState.PendingObjectWrites).has("samples") ? mapNativeListSequence(nativeListObject(definition.Items).keys(), (value) => createNativeDataListSavedObject(NativeDataListObjectKind.SampleRecords, nativeListInvariantId(value), NativeDataListObjectWriteMode.Create)) : [];
    const resultType = nativeListObject(definition.ListInfo).Type, resultTitle = nativeListObject(definition.ListInfo).Title;
    const receipts = this.Bindings.Enumerable.DistinctBySavedTuple(concatNativeListSequence(concatNativeListSequence(mapNativeListSequence(filterSequence(nativeListObject(savedState.ObjectWrites).keys(), (key2) => key2 !== "samples" && !nativeListObject(key2).startsWith("transition:")), (key2) => {
      const separator = key2.indexOf(":"), parts = separator < 0 ? [key2] : [key2.slice(0, separator), key2.slice(separator + 1)];
      const kind2 = parts[0] === "list" ? NativeDataListObjectKind.ListInfo : parts[0] === "fields" ? NativeDataListObjectKind.Fields : parts[0] === "view" ? NativeDataListObjectKind.View : parts[0] === "form" ? NativeDataListObjectKind.Form : parts[0] === "workflow" ? NativeDataListObjectKind.WorkflowBundle : parts[0] === "notification" ? NativeDataListObjectKind.Notification : NativeDataListObjectKind.PublicForm;
      return createNativeDataListSavedObject(kind2, parts.length === 2 ? parts[1] : listId);
    }), sampleRecords), savedState.DeletedObjects), (item) => [nativeListObject(item).Kind, item.ObjectId, item.Mode]);
    return { ListId: listId, ListType: resultType, Title: resultTitle, SavedObjects: [...receipts], WorkflowIds: executedWorkflowIds };
    async function SaveFields() {
      if (fieldsToWrite.length > 0 || fieldsToDelete.length > 0 || nativeListObject(list.State.PendingObjectWrites).has("fields")) {
        if (fieldsCommittedWithList)
          await write.Confirm("fields", self.Bindings.FieldsType.serialize(expectedFields));
        else
          await write.Save(self.Bindings.FieldsType, "fields", expectedFields, () => Promise.resolve(storedFields), () => nativeListObject(service2).WriteFieldsAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, new NativeDataListFieldChanges(fieldsToWrite, fieldsToDelete)), ct));
        if (fieldsToDelete.length > 0)
          await context.AgentContext.UpdateStateAsync(self.Bindings.ContextType, (current) => new NativeListAgentState(current.State.Codecs, {
            ...current.State,
            DeletedObjects: [...self.Bindings.Enumerable.DistinctBySavedTuple(concatNativeListSequence(current.State.DeletedObjects, mapNativeListSequence(fieldsToDelete, (value) => createNativeDataListSavedObject(NativeDataListObjectKind.Fields, value, NativeDataListObjectWriteMode.Delete))), (item) => [nativeListObject(item).Kind, item.ObjectId, item.Mode])]
          }), ct);
      } else
        await write.Confirm("fields", self.Bindings.FieldsType.serialize(expectedFields));
    }
    function SaveView(view, transition = false) {
      const writeView = withNativeDefaultViewTitle(view), prefix2 = transition ? "transition:view:" : "view:";
      return write.Save(self.Bindings.LayoutType, prefix2 + (view.LayoutId ?? ""), view, () => nativeListObject(service2).GetViewAsync(listId, view.LayoutId, ct), async (current) => {
        await nativeListObject(service2).WriteViewAsync(listId, new NativeDataListObjectWrite(current === null && !transition ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update, writeView), ct);
      }, (value, saved) => validation2.View(value, nativeListObject(definition.ListInfo).Type, saved), view === writeView ? null : writeView);
    }
  }
};

// dist/runtime/native-form-report-delegation-tool.js
var invalid39 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function requiredText3(value, name) {
  if (value === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  if (isBuilderWhitespace(value))
    throw new NativeChildRuntimeError("ArgumentException", `The value cannot be an empty string or composed entirely of whitespace. (Parameter '${name}')`, null, name);
}
function is2(b, error2, family) {
  if (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) {
    if (error2.exceptionType === family || family === "ArgumentException" && ["ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
      return true;
  }
  return b.ExceptionIs(error2, family);
}
var NativeFormReportDelegationHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async DelegateAsync(operation4, requirement, title = null, reportId = null, planRef = null, retryApprovedPlan = false, cancellationToken) {
    void retryApprovedPlan;
    if (operation4 !== "create" && operation4 !== "update")
      return NativeToolExecutionResult.Reject("invalid_formreport_operation", "operation must be create or update.");
    requiredText3(requirement, "requirement");
    const b = this.Bindings, context = b.Factory;
    const approvedPlan = await b.AppExecution.ConfirmationAsync(context, cancellationToken, planRef);
    if (nativeListObject(b.GetChildFactoryContext().AgentDefinition.Planning).ConfirmationMode === NativeAgentPlanConfirmationMode.User && approvedPlan?.Status !== NativePlanConfirmationStatus.Approved)
      return NativeToolExecutionResult.Reject("approved_plan_required", "FormReportAgent cannot be delegated until the user approves the current plan.", { planStatus: approvedPlan === null ? "missing" : b.FormatPlanConfirmationStatus(approvedPlan.Status) });
    let tree, node;
    if (context.Task.AgentType === "FormReportChatAgent")
      planRef ??= approvedPlan?.RootPlanRef ?? null;
    try {
      const resolved = await b.SingleNode.ResolveAsync(context, planRef, "formreport", cancellationToken);
      tree = resolved.Tree;
      node = resolved.Node;
    } catch (error2) {
      if (is2(b, error2, "InvalidDataException"))
        return NativeToolExecutionResult.Reject("approved_plan_ref_required", b.ExceptionMessage(error2));
      throw error2;
    }
    const workflowRefs = [...filterSequence(nativeListObject(node.Contract).ResourceRefs, (reference2) => nativeListObject(reference2).Kind === "workflow")];
    if (workflowRefs.length !== 1 || isBuilderWhitespace(nativeListObject(workflowRefs[0]).Id ?? ""))
      return NativeToolExecutionResult.Reject("approved_workflow_reference_required", "The approved Form Report plan does not contain exactly one authoritative Workflow key.");
    let approvedWorkflowKey = trimBuilderWhitespace(nativeListObject(nativeListObject(workflowRefs[0]).Id));
    if (isBuilderWhitespace(nativeListObject(node.Contract).FormReportName ?? ""))
      return NativeToolExecutionResult.Reject("approved_formreport_name_required", "The approved Form Report plan does not contain an authoritative report name. Regenerate the plan before execution.");
    const target2 = NativeAppExecutionPlan.Target(tree, node);
    if (operation4 === "create" !== (target2 === null) || target2 !== null && target2.Id !== reportId)
      return NativeToolExecutionResult.Reject("formreport_target_mismatch", "Execute the approved report target and action.");
    requirement = b.SingleNode.ExecutionInstructions(tree, node);
    title = node.Title;
    const allowed2 = anyNativeListSequence(b.GetChildFactoryContext().AgentDefinition.ChildAgents, (binding2) => nativeListObject(binding2).Enabled && binding2.ResultMode === NativeAgentChildResultMode.ReturnToParent && binding2.AgentType === "FormReportAgent");
    if (!allowed2)
      throw new NativeChildRuntimeError("AIExecutionStateException", "FormReportChatAgent cannot delegate directly to FormReportAgent.", "AI_EXECUTION_INVALID_STATE");
    const normalizedTitle = isBuilderWhitespace(title ?? "") ? "Form Report" : trimBuilderWhitespace(title);
    if (normalizedTitle.length > 200)
      throw new NativeChildRuntimeError("ArgumentException", "title cannot exceed 200 characters. (Parameter 'title')", null, "title");
    const resources = nativeListObject(b.GetFormReportResources()), replay = await b.BusinessExecution.ResumePreparedAsync(context, tree, node, b.FormReportType, (value) => new NativeDesignObjectRef("formreport", nativeListObject(value.FormReport).Id), resources.SaveFormReportAsync.bind(resources), cancellationToken);
    if (replay !== null)
      return replay;
    let sourceWorkflow = null;
    try {
      if (await b.SharedResolver.FindAsync(context, tree, node, approvedWorkflowKey, "workflow", cancellationToken) !== null) {
        sourceWorkflow = await b.SharedResolver.WorkflowVariablesAsync(context, tree, node, approvedWorkflowKey, cancellationToken);
        approvedWorkflowKey = nativeListObject(sourceWorkflow.GetData(nativeWorkflowSourceJsonTypes.WorkflowMetadata, b.SharedResolver.Bindings.Serialization)).Key;
      }
    } catch (error2) {
      if (is2(b, error2, "InvalidDataException"))
        return NativeToolExecutionResult.Reject("formreport_source_unavailable", b.ExceptionMessage(error2));
      throw error2;
    }
    const normalizedReportId = isBuilderWhitespace(reportId ?? "") ? null : trimBuilderWhitespace(reportId);
    if (operation4 === "create" && normalizedReportId !== null)
      return NativeToolExecutionResult.Reject("formreport_id_forbidden_on_create", "reportId is generated for a new Form Report. Omit it.");
    if (operation4 === "update" && normalizedReportId === null)
      return NativeToolExecutionResult.Reject("formreport_update_id_required", "Updating a Form Report requires its exact persisted reportId.");
    const titleError = await b.TitleAvailability.CheckAsync(context, "formreport", nativeListObject(node.Contract).FormReportName, target2?.Id ?? null, cancellationToken);
    if (titleError !== null)
      return titleError;
    const operationKey = b.BusinessExecution.OperationId(context.Task.TenantId, tree, nativeListObject(planRef), NativeAppExecutionPlan.Target(tree, node) === null ? "create" : "update");
    const childAgent = b.GetChildFactoryContext().AgentRegistry.GetRequired("FormReportAgent");
    const intent = writeNativeFormReportDelegationIntent({ operation: operation4, workflowKey: approvedWorkflowKey, reportId: normalizedReportId, requirement: trimBuilderWhitespace(requirement) });
    const additionalContextFrames = [createNativeContextFrame(NativeDesignPlanExecutionFrame.Kind, nativeListObject(planRef).NodeId, { value: new NativeDesignPlanExecutionFrame(planRef, nativeListObject(tree.Revision).TreeHash), type: nativeDesignPlanExecutionFrameJsonType })];
    if (sourceWorkflow !== null)
      additionalContextFrames.push(new NativeExternalResources([sourceWorkflow]).ToFrame("FormReportAgent", b.ExternalFrames));
    const sequence2 = await createNativeChildAgentSequence(b.GetChildFactoryContext(), [nativeChildAgentRequest({
      AgentType: "FormReportAgent",
      UserMessage: intent,
      DisplayTitle: normalizedTitle,
      TargetObjectKey: normalizedReportId,
      InitialDefinition: (await b.BusinessExecution.Baselines.ResolveAsync(context, tree, node, cancellationToken))?.Definition ?? null,
      OperationKey: operationKey,
      AdditionalContextFrames: additionalContextFrames
    })], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeFormReportDelegationContinuationState(childAgent.OutputArtifactType, normalizedReportId, approvedWorkflowKey, planRef), b.StorageSerializer);
  }
};
var NativeFormReportDelegationContinuation = class {
  Bindings;
  Resources;
  ResourceCatalog;
  constructor(Bindings, Resources, ResourceCatalog) {
    this.Bindings = Bindings;
    this.Resources = Resources;
    this.ResourceCatalog = ResourceCatalog;
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, state2 = readNativeFormReportDelegationContinuationState(nativeListObject(context).ContinuationState.getRawText()) ?? invalid39("FormReportAgent delegation continuation state is invalid.");
    const replay = await b.BusinessExecution.ReplayAsync(b.Factory, state2.PlanRef, cancellationToken);
    if (replay !== null)
      return replay;
    const child3 = nativeListObject(context.ChildResults).length === 1 ? nativeListObject(context.ChildResults[0]) : invalid39("FormReportAgent delegation must receive exactly one child result.");
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("delegated_agent_failed", child3.ErrorMessage ?? "FormReportAgent did not produce a completed Artifact.", { childRunId: nativeListObject(child3.Task).RunId, ErrorCode: child3.ErrorCode });
    if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
      return NativeToolExecutionResult.Reject("unexpected_delegated_agent_artifact", "FormReportAgent returned an unexpected Artifact type.", { childRunId: nativeListObject(child3.Task).RunId, expected: state2.ExpectedArtifactType, actual: child3.Artifact.ArtifactType });
    let definition;
    try {
      definition = readCompleteNativeFormReportDefinition(child3.Artifact.Content) ?? (() => {
        throw new NativeChildRuntimeError("JsonException", "The Artifact is empty.");
      })();
    } catch (error2) {
      if (is2(b, error2, "JsonException"))
        return NativeToolExecutionResult.Reject("formreport_definition_invalid", `FormReportAgent returned an invalid definition: ${b.ExceptionMessage(error2)}`);
      throw error2;
    }
    const reportId = nativeListObject(definition.FormReport).Id;
    if (isBuilderWhitespace(reportId ?? "") || reportId !== nativeListObject(definition.ListInfo).ListId)
      return NativeToolExecutionResult.Reject("formreport_definition_invalid", "Form Report ID and backing ListID must be the same non-empty value.");
    if (state2.TargetKey !== null && state2.TargetKey !== reportId)
      return NativeToolExecutionResult.Reject("formreport_target_mismatch", "The returned Form Report ID does not match the authoritative update target.", { expected: state2.TargetKey, actual: reportId });
    if (nativeListObject(definition.FormReport).DefKey !== state2.WorkflowKey)
      return NativeToolExecutionResult.Reject("formreport_workflow_mismatch", "The returned Form Report Workflow key does not match the approved plan.", { expected: state2.WorkflowKey, actual: nativeListObject(definition.FormReport).DefKey });
    try {
      await b.DefinitionValidator.ValidateDefinitionAsync(definition, this.ResourceCatalog, cancellationToken);
    } catch (error2) {
      if (is2(b, error2, "AIExecutionStateException") || is2(b, error2, "ArgumentException") || is2(b, error2, "JsonException"))
        return NativeToolExecutionResult.Reject("formreport_definition_invalid", `FormReportAgent returned an invalid definition: ${b.ExceptionMessage(error2)}`);
      throw error2;
    }
    const tree = await nativeListObject(b.Factory.DesignPlans).GetAsync(b.Factory.Task.TenantId, nativeListObject(state2.PlanRef).RevisionId, cancellationToken) ?? invalid39("Report revision is missing.");
    const node = b.BusinessExecution.Baselines.Validator.Resolve(tree, state2.PlanRef);
    try {
      await b.SharedResolver.ValidateFormReportAsync(b.Factory, tree, node, definition, cancellationToken);
    } catch (error2) {
      if (is2(b, error2, "InvalidDataException"))
        return NativeToolExecutionResult.Reject("formreport_source_mismatch", b.ExceptionMessage(error2));
      throw error2;
    }
    if (isBuilderWhitespace(nativeListObject(node.Contract).FormReportName ?? ""))
      return NativeToolExecutionResult.Reject("approved_formreport_name_required", "The approved Form Report plan does not contain an authoritative report name. Regenerate the plan before execution.");
    const approvedReportName = trimBuilderWhitespace(nativeListObject(nativeListObject(node.Contract).FormReportName));
    if (nativeListObject(definition.FormReport).Name !== approvedReportName)
      return NativeToolExecutionResult.Reject("approved_formreport_name_mismatch", "The returned Form Report name does not match the approved plan.", { expected: approvedReportName, actual: nativeListObject(definition.FormReport).Name });
    const titleError = await b.TitleAvailability.CheckAsync(b.Factory, "formreport", approvedReportName, state2.TargetKey, cancellationToken);
    if (titleError !== null)
      return titleError;
    try {
      validateCompleteNativeReportViewResults(nativeListObject(node.Contract).ReportViews, definition.Views, definition.Fields, b.ViewOperations, completeNativeReportViewApplicationCategory(nativeListObject(node.Contract).ReportViews, () => getRequiredApplicationScopeFromToolContext(b.Factory)));
    } catch (error2) {
      if (is2(b, error2, "ArgumentException"))
        return NativeToolExecutionResult.Reject("report_view_configuration_mismatch", b.ExceptionMessage(error2));
      throw error2;
    }
    const saved = await b.BusinessExecution.SaveAsync(b.Factory, state2.PlanRef, definition, b.FormReportType, (value) => new NativeDesignObjectRef("formreport", nativeListObject(value.FormReport).Id), this.Resources.SaveFormReportAsync.bind(this.Resources), cancellationToken);
    if (isBuilderWhitespace(nativeListObject(saved.FormReport).Id ?? "") || nativeListObject(saved.FormReport).Id !== nativeListObject(saved.ListInfo).ListId || nativeListObject(saved.FormReport).Id !== reportId)
      invalid39("The host returned an incomplete or inconsistent Form Report definition.");
    if (nativeListObject(saved.FormReport).Name !== approvedReportName || nativeListObject(saved.FormReport).DefKey !== state2.WorkflowKey)
      invalid39("The host changed the approved report identity or title.");
    await b.DefinitionValidator.ValidateDefinitionAsync(saved, this.ResourceCatalog, cancellationToken);
    validateCompleteNativeReportViewResults(nativeListObject(node.Contract).ReportViews, saved.Views, saved.Fields, b.ViewOperations, completeNativeReportViewApplicationCategory(nativeListObject(node.Contract).ReportViews, () => getRequiredApplicationScopeFromToolContext(b.Factory)));
    const permissions = await b.Permissions.EnsureAsync(b.Factory, state2.PlanRef, cancellationToken);
    await b.Progress.RecordSavedAsync(b.Factory, state2.PlanRef, new NativeDesignObjectRef("formreport", nativeListObject(saved.FormReport).Id), nativeListObject(child3.Task).RunId, cancellationToken);
    return new NativeToolExecutionResult({
      saved: true,
      status: "completed",
      permissions,
      targetKey: nativeListObject(saved.FormReport).Id,
      reportName: nativeListObject(saved.FormReport).Name,
      savedViews: [...mapNativeListSequence(saved.Views, (view) => nativeListObject(view).Title)],
      viewConfigurationVerified: ((views) => views !== null && views.length > 0)(nativeListObject(node.Contract).ReportViews)
    }, {
      delegated: true,
      agentType: "FormReportAgent",
      runId: b.FormatInt64Invariant(nativeListObject(child3.Task).RunId),
      resourceRef: new NativeDesignObjectRef("formreport", nativeListObject(saved.FormReport).Id),
      operationId: await b.BusinessExecution.SavedOperationIdAsync(b.Factory, state2.PlanRef, cancellationToken),
      artifact: { type: child3.Artifact.ArtifactType, schemaVersion: child3.Artifact.SchemaVersion, contentHash: child3.Artifact.ContentHash }
    });
  }
};
var nativeFormReportDelegationParameters = [
  { Name: "operation", ClrType: "System.String", Description: "create for a new Form Report; update for an existing report.", Optional: false },
  { Name: "requirement", ClrType: "System.String", Description: "Complete task instructions for FormReportAgent.", Optional: false },
  { Name: "title", ClrType: "System.String", Description: "Short report title shown in task progress.", Optional: true, DefaultValue: null },
  { Name: "reportId", ClrType: "System.String", Description: "Required authoritative Form Report ID for update; forbidden for create.", Optional: true, DefaultValue: null },
  { Name: "planRef", ClrType: "Akmii.AIBuilder.Engine.DesignPlans.PlanRef", Optional: true, DefaultValue: null },
  { Name: "retryApprovedPlan", ClrType: "System.Boolean", Optional: true, DefaultValue: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Optional: true }
];
var NativeFormReportAgentDelegationTool = class _NativeFormReportAgentDelegationTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "delegate_to_formreport_agent";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeFormReportAgentDelegationTool.ToolName;
  }
  get EventDisplayName() {
    return "Form Report Agent";
  }
  get Description() {
    return "Delegate a Form Report task and wait for its validated, persisted result.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextInterfaceType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["operation", "title", "reportId"]);
  }
  get InputSchemaJson() {
    return nativeFormReportDelegationInputSchema;
  }
  GetInputSchemaJson(context) {
    const b = this.Operations.GetExecutionBindings(context);
    if (b.Factory.Task.AgentType !== "FormReportChatAgent")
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
    return this.Operations.MaterializeHandler(new NativeFormReportDelegationHandler(this.Operations.GetExecutionBindings(context)), nativeFormReportDelegationParameters);
  }
  CreateContinuationHandler(context) {
    const b = this.Operations.GetExecutionBindings(context), resources = b.GetFormReportResources() ?? (() => {
      throw new NativeChildRuntimeError("InvalidOperationException", "The host must provide IFormReportResourceService before enabling the Form Report Agent Tool.");
    })();
    return this.Operations.MaterializeContinuationHandler(new NativeFormReportDelegationContinuation(b, resources, b.ResourceCatalog));
  }
};
var nativeFormReportDelegationInputSchema = '{"type":"object","additionalProperties":false,"required":["operation","requirement","planRef"],"properties":{"planRef":{"type":"object","additionalProperties":false,"required":["revisionId","nodeId"],"properties":{"revisionId":{"type":"string"},"nodeId":{"type":"string"}}},"operation":{"type":"string","enum":["create","update"]},"requirement":{"type":"string","minLength":1},"title":{"type":"string","minLength":1,"maxLength":200},"reportId":{"type":"string","minLength":1}}}';

// dist/runtime/native-form-report-delegation-validation.js
var invalid40 = (message2) => {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
};
var NativeFormReportDelegationDefinitionValidator = class {
  Fields;
  Primitives;
  HashContext;
  constructor(Fields, Primitives, HashContext) {
    this.Fields = Fields;
    this.Primitives = Primitives;
    this.HashContext = HashContext;
  }
  async ValidateDefinitionAsync(definition, catalog, cancellationToken) {
    if (nativeListObject(nativeListObject(definition).ListInfo).Type !== 32)
      invalid40("Form Report backing List Type must be 32.");
    if (nativeListObject(definition.ListInfo).Status !== 1 || ![1, 5].includes(nativeListObject(definition.ListInfo).Flags) || !nativeListObject(definition.ListInfo).IsItemPerm || nativeListObject(definition.ListInfo).IsVerRecord || nativeListObject(definition.ListInfo).HasComment)
      invalid40("Form Report backing List metadata is invalid.");
    const layoutView = nativeListObject(definition.ListInfo).LayoutView;
    let isViewDetail, isExport;
    if (layoutView.valueKind !== "Object" || [...layoutView.enumerateObject()].length !== 2 || (isViewDetail = layoutView.tryGetProperty("isViewDetail")) === void 0 || !["True", "False"].includes(isViewDetail.valueKind) || (isExport = layoutView.tryGetProperty("isExport")) === void 0 || !["True", "False"].includes(isExport.valueKind))
      invalid40("Form Report backing List LayoutView is invalid.");
    if (!allNativeListSequence(nativeListObject(definition.FormReport).Id, (character) => character >= "0" && character <= "9"))
      invalid40("Form Report ID must contain digits only.");
    if (isBuilderWhitespace(nativeListObject(definition.FormReport).DefKey ?? "") || isBuilderWhitespace(nativeListObject(definition.FormReport).Name ?? ""))
      invalid40("Form Report DefKey and Name are required.");
    if (nativeListObject(definition.ListInfo).Title !== nativeListObject(definition.FormReport).Name || nativeListObject(definition.ListInfo).Description !== nativeListObject(definition.FormReport).Description)
      invalid40("Form Report and backing List metadata must match.");
    const attr = this.TryReadReportAttr(nativeListObject(definition.FormReport).Attr);
    if (!attr.Valid || attr.IsViewDetail !== isViewDetail.getBoolean() || attr.IsExport !== isExport.getBoolean())
      invalid40("Form Report Attr is invalid.");
    await this.Fields.ValidateFieldsAsync(definition.Fields, 32, catalog, cancellationToken);
    validateAllNativeDataListLayouts(completeNativeFormReportViewsForDataListValidation(definition.Views, this.HashContext), 32);
    const defaultView = nativeListObject(singleNativeListSequence(definition.Views, (view) => nativeListObject(view).IsDefault)), defaultViewDetail = defaultView.LayoutView.tryGetProperty("Attr_IsViewDetail");
    if (defaultViewDetail === void 0 || !["True", "False"].includes(defaultViewDetail.valueKind) || defaultViewDetail.getBoolean() !== isViewDetail.getBoolean())
      invalid40("The default Form Report view detail setting must match the report setting.");
    for (const view of nativeListEnumerable(definition.Views))
      validateCompleteNativeFormReportViewFields(nativeListObject(view), definition.Fields);
    const settings = new NativeJsonDocument(nativeListObject(definition.FormReport).Settings);
    try {
      const root = settings.rootElement;
      let reportFields, subListId;
      if (root.valueKind !== "Object" || (reportFields = root.tryGetProperty("Fields")) === void 0 || reportFields.valueKind !== "Array" || (subListId = root.tryGetProperty("SubListID")) === void 0 || subListId.valueKind !== "String")
        invalid40("Form Report Settings must contain Fields and SubListID.");
      const p = this.Primitives, keys = mapNativeListSequence(mapNativeListSequence(reportFields.enumerateArray(), (field) => field.getProperty("Key").getString()), (key2) => key2 === "RequestTitle" ? "RequestTitle" : key2);
      function* appended() {
        yield* keys;
        yield "RequestTitle";
      }
      const expectedInternalNames = [...p.OrderOrdinal(p.DistinctOrdinal(appended()))];
      const actualInternalNames = [...p.OrderOrdinal(p.DistinctOrdinal(mapNativeListSequence(definition.Fields, (field) => nativeListObject(field).InternalName)))];
      if (!p.SequenceEqualOrdinal(expectedInternalNames, actualInternalNames))
        invalid40("Form Report Settings.Fields do not match the backing List fields.");
    } finally {
      settings.dispose();
    }
  }
  TryReadReportAttr(value) {
    const failed = { Valid: false, IsViewDetail: false, IsExport: false };
    if (isBuilderWhitespace(value ?? ""))
      return failed;
    try {
      const document = new NativeJsonDocument(value);
      try {
        const root = document.rootElement;
        let detail2, export_;
        if (root.valueKind !== "Object" || [...root.enumerateObject()].length !== 2 || (detail2 = root.tryGetProperty("isViewDetail")) === void 0 || !["True", "False"].includes(detail2.valueKind) || (export_ = root.tryGetProperty("isExport")) === void 0 || !["True", "False"].includes(export_.valueKind))
          return failed;
        return { Valid: true, IsViewDetail: detail2.getBoolean(), IsExport: export_.getBoolean() };
      } finally {
        document.dispose();
      }
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "JsonException" || this.Primitives.ExceptionIs(error2, "JsonException"))
        return failed;
      throw error2;
    }
  }
};

// dist/runtime/native-report-shared-resource-resolver.js
var invalid41 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeReportSharedResourceResolver = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  WorkflowProducer(tree, consumer, reference2) {
    const candidates = [...filterSequence(nativeListObject(tree).Nodes, (node) => node.Kind === "workflow-plan" && (nativeListObject(node.Contract).WorkflowReportSource?.WorkflowKey === reference2 || nativeListObject(node.Contract).WorkflowKey === reference2))];
    if (candidates.length > 1)
      invalid41("The approved resource reference is ambiguous.");
    const producer = candidates[0];
    if (producer === void 0 || producer === null)
      return null;
    if (producer.PlannerAgentType !== NativeDesignPlanAgentTypes.ApprovalWorkflow)
      invalid41("Only an Approval Workflow can supply a Form Report.");
    if (nativeListObject(producer.Contract).SkipPublish)
      invalid41("The referenced Approval Workflow will not be published by this plan.");
    if (!anyNativeListSequence(consumer.PlanningDependsOn, (id3) => id3 === producer.NodeId) || !anyNativeListSequence(consumer.ExecutionDependsOn, (id3) => id3 === producer.NodeId))
      invalid41("Declare the same-batch Workflow as a direct planning and execution dependency of the Form Report.");
    return producer;
  }
  async FindAsync(context, tree, consumer, reference2, sourceType, cancellationToken) {
    const data3 = await nativeListObject(this.Bindings.SharedResources(context)).ReadAsync(cancellationToken);
    if (sourceType === "workflow") {
      const producer = this.WorkflowProducer(tree, consumer, reference2 ?? "");
      if (producer === null)
        return this.Bindings.Query.SingleOrDefault(data3.Resources, (resource) => nativeListObject(resource).Ref === reference2 && resource.Type === "workflow");
      return this.Bindings.Query.SingleOrDefault(data3.Resources, (resource) => nativeListObject(resource).Ref === nativeListObject(producer).Key) ?? invalid41(`Planned report source '${reference2 ?? ""}' has no saved shared binding.`);
    }
    const producers2 = [...filterSequence(nativeListObject(tree).Nodes, (node) => nativeListObject(node).NodeId !== nativeListObject(consumer).NodeId && anyNativeListSequence(consumer.ExecutionDependsOn, (id3) => id3 === node.NodeId) && ["datalist-plan", "formreport-plan", "datareport-plan"].includes(node.Kind) && node.Key === reference2)];
    if (producers2.length > 1)
      invalid41("The approved resource reference is ambiguous.");
    if (producers2.length === 0)
      return this.Bindings.Query.SingleOrDefault(data3.Resources, (resource) => nativeListObject(resource).Ref === reference2 && ["data-list", "document-library", "form-report", "data-report"].includes(resource.Type));
    return this.Bindings.Query.SingleOrDefault(data3.Resources, (resource) => nativeListObject(resource).Ref === nativeListObject(producers2[0]).Key) ?? invalid41(`Planned report source '${reference2 ?? ""}' has no saved shared binding.`);
  }
  async WorkflowVariablesAsync(context, tree, consumer, reference2, cancellationToken) {
    const b = this.Bindings, scope2 = getRequiredApplicationScopeFromToolContext(context), producer = this.WorkflowProducer(tree, consumer, reference2), binding2 = await this.FindAsync(context, tree, consumer, reference2, "workflow", cancellationToken);
    const service2 = b.Workflows(context) ?? invalid41("Workflow reads are unavailable.");
    let key2 = reference2, id3 = null;
    if (binding2 !== null) {
      if (binding2.Type !== "workflow" || !nativeApplicationScopeEquals(binding2.Scope, scope2))
        invalid41("Form Report source must be a Workflow in the current application.");
      const workflow = await service2.GetWorkflowAsync(binding2.Id, 2, cancellationToken) ?? invalid41("The saved Approval Workflow source could not be read.");
      if (workflow.Id !== binding2.Id || workflow.WorkflowType !== 2)
        invalid41("Form Report source is not the bound Approval Workflow.");
      key2 = workflow.Key;
      id3 = workflow.Id;
      if (producer !== null) {
        const contract4 = nativeListObject(producer.Contract), declared = contract4.WorkflowReportSource;
        const operation4 = nativeListObject(nativeListObject(tree.Revision).Execution).Operations?.get(producer.NodeId ?? "");
        const savedObject = nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects?.get(producer.NodeId ?? "");
        const receipts = operation4?.Publications ?? [];
        const receipt = receipts.length === 1 ? receipts[0] : null, identity2 = operation4?.ResourceRef;
        if (declared === null || declared.WorkflowKey !== reference2 || contract4.SkipPublish || operation4?.Phase !== "Saved" || operation4.PlanRef?.RevisionId !== nativeListObject(tree.Revision).RevisionId || operation4.PlanRef?.NodeId !== producer.NodeId || operation4.SavedDefinition === null || identity2 === null || identity2?.Kind !== "workflow" || identity2.Id !== workflow.Id || !nativeDesignObjectRefEquals(savedObject?.ObjectRef ?? null, identity2) || contract4.TargetRef !== null && !nativeDesignObjectRefEquals(contract4.TargetRef, identity2) || receipt?.Request?.ResourceType !== NativeAppPublishKind.Workflow || receipt.Result?.Status !== NativeAppPublishStatus.Published || receipt.Request.ResourceId !== identity2.Id || binding2.OperationId !== operation4.OperationId)
          invalid41("The report requires a successful publication of this plan's saved Workflow.");
      }
    }
    const metadata2 = await service2.GetWorkflowMetadataAsync(key2, cancellationToken) ?? invalid41("Approval Workflow variables could not be read.");
    if (metadata2.WorkflowType !== 2 || metadata2.Key !== key2 || !metadata2.Published || producer !== null && (metadata2.AppId !== scope2.AppId || metadata2.ListSetId !== scope2.ListSetId))
      invalid41("Approval Workflow source identity, publication state or application scope mismatch.");
    if (producer !== null) {
      const declared = nativeListObject(producer.Contract).WorkflowReportSource;
      const declaredKeys = NativeFormReportPlanCompletionCore.RequireDeclaredWorkflowFields(metadata2.Variables, declared?.Fields ?? []);
      const system = /* @__PURE__ */ new Set([...NativeFormReportPlanCompletionCore.SystemFieldKeys]);
      for (const selectedKey of nativeListObject(consumer.Contract).FormReportFieldKeys ?? [])
        if (selectedKey !== null && (selectedKey.startsWith("v_") || selectedKey.startsWith("vlist_")) && !system.has(selectedKey) && !declaredKeys.has(selectedKey))
          invalid41(`Report field '${selectedKey}' is not declared by the approved Workflow source.`);
    }
    const parsed = NativeJsonDomNode.parse(metadata2.Variables.getRawText(), void 0, {}, b.HashContext), variables = parsed instanceof NativeJsonDomObject ? parsed : invalid41("Approval Workflow variables must be an object.");
    for (const category2 of ["basic", "listref", "filter", "tempVars"])
      if (!variables.containsKey(category2))
        variables.set(category2, new NativeJsonDomArray([], void 0, b.HashContext));
    const requirements2 = readNativeWorkflowInitializationRequirements(b.SerializeDefaultWorkflowInput({ workflow: { key: key2, name: metadata2.Name, description: "", workflowType: 2 }, variables }));
    return NativeExternalResource.Create("workflow", reference2, id3, metadata2.Name, b.WithRecord(metadata2, () => ({
      Variables: new NativeJsonElement(serializeNativeJson(requirements2.Variables, nativeWorkflowVariablesJsonType, "context")),
      Forms: []
    })), nativeWorkflowSourceJsonTypes.WorkflowMetadata, b.Serialization);
  }
  async ValidateFormReportAsync(context, tree, consumer, definition, cancellationToken) {
    const contract4 = nativeListObject(consumer.Contract), reference2 = contract4.ResourceRefs?.find((item) => item?.Kind === "workflow")?.Id;
    if (reference2 === void 0 || reference2 === null || nativeListObject(definition.FormReport).DefKey !== reference2)
      invalid41("Report source differs from the approved Workflow key.");
    const workflowKey = reference2 ?? invalid41("The approved Workflow key is missing.");
    const external = await this.WorkflowVariablesAsync(context, tree, consumer, workflowKey, cancellationToken);
    const metadata2 = external.GetData(nativeWorkflowSourceJsonTypes.WorkflowMetadata, this.Bindings.Serialization) ?? invalid41("The Workflow metadata is unavailable.");
    const sourceFields = NativeFormReportPlanCompletionCore.WorkflowFields(metadata2.Variables);
    const reportSettings = (() => {
      try {
        return JSON.parse(nativeListObject(definition.FormReport).Settings ?? "");
      } catch {
        return invalid41("The Form Report settings are invalid.");
      }
    })();
    if (!Array.isArray(reportSettings.Fields))
      invalid41("The Form Report field selection is missing.");
    const selected2 = reportSettings.Fields;
    const approved = contract4.FormReportFieldKeys ?? [];
    if (selected2.length !== approved.length || selected2.some((field, index) => field.Key !== approved[index]))
      invalid41("Report source or selected fields differ from the approved report.");
    const variable = (key2) => {
      if (!key2.startsWith("v_") && !key2.startsWith("vlist_"))
        return null;
      const field = sourceFields.get(key2);
      return field === void 0 || field === null ? null : field;
    };
    if (typeof reportSettings.SubListID === "string" && reportSettings.SubListID.length > 0 && (variable(reportSettings.SubListID) === null || variable(reportSettings.SubListID).Type !== "list" || variable(reportSettings.SubListID).PropertyId.length !== 0))
      invalid41(`Report list '${reportSettings.SubListID}' does not identify a Workflow list variable.`);
    const validateFilters = (conditions) => {
      if (!Array.isArray(conditions))
        return;
      for (const item of conditions)
        if (item !== null && typeof item === "object") {
          const condition = item, left = condition.left;
          if (typeof left === "string" && (left.startsWith("v_") || left.startsWith("vlist_")) && variable(left) === null)
            invalid41(`Report filter field '${left}' does not identify a Workflow variable.`);
          validateFilters(condition.conditions);
        }
    };
    validateFilters(reportSettings.Filters);
    for (const field of selected2) {
      if (typeof field.Key !== "string" || !field.Key.startsWith("v_") && !field.Key.startsWith("vlist_"))
        continue;
      const actual = variable(field.Key);
      const property = typeof field.PropName === "string" ? field.PropName : "";
      if (actual === null || field.ID !== actual.Id || property !== actual.PropertyId || field.Type !== actual.Type)
        invalid41(`Report field '${field.Key}' does not identify the approved Workflow variable.`);
    }
  }
  async ListsAsync(context, tree, consumer, references, cancellationToken) {
    const b = this.Bindings, scope2 = getRequiredApplicationScopeFromToolContext(context), service2 = b.DataLists(context) ?? invalid41("Report source field reads are unavailable.");
    const result = [];
    for (const reference2 of nativeListEnumerable(references)) {
      const binding2 = await this.FindAsync(context, tree, consumer, reference2, "list", cancellationToken);
      if (binding2 !== null && (!["data-list", "document-library", "form-report", "data-report"].includes(binding2.Type) || !nativeApplicationScopeEquals(binding2.Scope, scope2)))
        invalid41("Data Report source must be a saved list-compatible object in the current application.");
      const id3 = binding2?.Id ?? reference2, metadata2 = await service2.GetDataListMetadataAsync(id3, cancellationToken) ?? invalid41(`Report source '${reference2 ?? ""}' could not be read. Save its binding first.`);
      if (metadata2.ListId !== id3 || metadata2.AppId !== scope2.AppId || metadata2.ListSetId !== scope2.ListSetId)
        invalid41("Data Report source identity or application scope mismatch.");
      result.push(NativeExternalResource.Create(binding2?.Type ?? "data-list", reference2, id3, metadata2.Title, metadata2, nativeDataListMetadataJsonTypes.DataListMetadata, b.Serialization));
    }
    return result;
  }
};

// dist/runtime/native-workflow-node-property-context.js
var NativeWorkflowNodePropertyAgentRequirements = class {
  Request;
  TargetNodeId;
  ContextScope;
  constructor(Request, TargetNodeId, ContextScope = emptyNativeContextScope) {
    this.Request = Request;
    this.TargetNodeId = TargetNodeId;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowNodePropertyAgentState = class _NativeWorkflowNodePropertyAgentState {
  Definition;
  PendingExpressions;
  AppliedExpressions;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.PendingExpressions = values.PendingExpressions === void 0 ? new NativeJsonDictionary({ kind: "string" }) : values.PendingExpressions;
    this.AppliedExpressions = values.AppliedExpressions === void 0 ? new NativeJsonDictionary({ kind: "string" }) : values.AppliedExpressions;
  }
  With(patch) {
    return new _NativeWorkflowNodePropertyAgentState({ ...this, ...patch });
  }
  WithDefinition(definition) {
    return this.With({ Definition: definition.clone() });
  }
};
var nativeWorkflowNodePropertyRequirementsType = {
  name: "WorkflowNodePropertyAgentRequirements",
  is: (value) => value instanceof NativeWorkflowNodePropertyAgentRequirements,
  scopedRequirements: (value) => value,
  serialize: (value) => serializeNativeJson(value, nativeWorkflowNodePropertyRequirementsJsonType, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, nativeWorkflowNodePropertyRequirementsJsonType, "context");
    return value === null ? null : new NativeWorkflowNodePropertyAgentRequirements(value.Request, value.TargetNodeId, value.ContextScope);
  }
};
var nativeWorkflowNodePropertyStateType = {
  name: "WorkflowNodePropertyAgentState",
  is: (value) => value instanceof NativeWorkflowNodePropertyAgentState,
  serialize: (value) => serializeNativeJson(value, nativeWorkflowNodePropertyStateJsonType, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, nativeWorkflowNodePropertyStateJsonType, "context");
    return value === null ? null : new NativeWorkflowNodePropertyAgentState(value);
  }
};
var NativeWorkflowNodePropertyAgentContext = class _NativeWorkflowNodePropertyAgentContext extends NativeAgentContextRuntime {
  Bindings;
  AgentType = "WorkflowNodePropertyAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowNodePropertyRequirementsType, nativeWorkflowNodePropertyStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  BuildModelInstructions(snapshot) {
    nativeChildNotNull(snapshot, "resourceSnapshot");
    const node = this.State.Definition;
    if (node === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "WorkflowNodePropertyAgent requires its initial node definition.");
    const workflow = this.Bindings.Frames.GetRequiredWorkflowFrame(this.Requirements.ContextScope), references = requireNativeWorkflowNodeReferences(this.Requirements.ContextScope);
    const input2 = {
      TargetNodeId: this.Requirements.TargetNodeId,
      InitialNode: node,
      WorkflowVariables: workflow.Variables,
      ContextNodes: references.Nodes,
      AppliedExpressionPaths: this.Bindings.GetStringDictionaryKeys(nativeListObject(this.State.AppliedExpressions))
    };
    return "Workflow node property edit trusted inputs (the user message is the edit request):\n" + this.Bindings.SerializeContextInputs(input2, nativeWorkflowNodePropertyTrustedInputsJsonType);
  }
  static CreateChildRequirements(creation2, bindings) {
    const node = creation2.InitialDefinition;
    if (!(node instanceof NativeJsonElement) || node.valueKind !== "Object")
      nativeChildArgument("WorkflowNodePropertyAgent requires one complete initial node definition.", "creation");
    const targetId2 = creation2.TargetObjectKey;
    if (targetId2 === null)
      nativeChildArgument("WorkflowNodePropertyAgent requires a target node ID.", "creation");
    const actualId = readNativeWorkflowPropertyNodeId(node);
    if (actualId === null)
      nativeChildArgument("The initial workflow node has no identity.", "creation");
    if (actualId !== targetId2)
      nativeChildArgument("The initial workflow node identity does not match the target node ID.", "creation");
    let scope2 = appendNativeContextFrames(createNativeWorkflowAgentScopeProducer(bindings.Workflow).InheritWorkflowScope(creation2), creation2.AdditionalContextFrames);
    const workflow = bindings.Frames.GetRequiredWorkflowFrame(scope2);
    let target2;
    for (const item of nativeListEnumerable(workflow.Nodes))
      if (nativeListObject(item).Id === targetId2) {
        target2 = nativeListObject(item);
        break;
      }
    const nodeType = node.getProperty("stencil").getProperty("id").getString();
    if (nodeType === null)
      nativeChildArgument("The initial workflow node has no stencil type.", "creation");
    const nodeName2 = readNativeWorkflowPropertyNodeName(node) ?? target2?.Name ?? targetId2;
    const references = { Nodes: Array.from((function* () {
      for (const item of nativeListEnumerable(workflow.Nodes))
        if (nativeListObject(item).Id !== targetId2)
          yield { Id: item.Id, Name: item.Name ?? item.Id, Type: item.Type };
    })()) };
    scope2 = appendNativeContextFrame(scope2, createNativeContextFrame(NativeWorkflowNodeAgentContext.ReferencesFrameKind, targetId2, { value: references, type: nativeWorkflowNodeReferencesJsonType }));
    scope2 = appendNativeContextFrame(scope2, createNativeContextFrame(NativeWorkflowNodeAgentContext.ExpressionOwnerFrameKind, targetId2, { value: { Alias: nodeName2, Id: targetId2, Type: nodeType, Path: "properties" }, type: nativeWorkflowNodeExpressionOwnerJsonType }));
    return new NativeWorkflowNodePropertyAgentRequirements(resolveNativeWorkflowNodePropertyRequest(nativeListObject(creation2.Task).TaskInput), targetId2, scope2);
  }
  static CreateRegistration(bindings) {
    return new NativeAgentContextRegistrationRuntime("WorkflowNodePropertyAgent", (execution, requirements2, state2) => new _NativeWorkflowNodePropertyAgentContext(execution, requirements2, state2, bindings), () => new NativeWorkflowNodePropertyAgentState(), {
      requirementsType: nativeWorkflowNodePropertyRequirementsType,
      stateType: nativeWorkflowNodePropertyStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (value) => value instanceof _NativeWorkflowNodePropertyAgentContext,
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings)
    });
  }
};

// dist/runtime/native-workflow-node-samples.js
async function getNativeWorkflowNodeSampleEntries(services, type3, ct) {
  const document = await nativeListObject(services.ResourceCatalog).GetAsync(`samples/workflow/node/${type3}/index.json`, ["workflow/node"], ct);
  return document === null ? [] : parseNativeWorkflowNodeSampleIndex(document.Content, type3, services, services.JsonDomHashContext);
}
async function getNativeWorkflowNodeSampleIndex(services, type3, ct) {
  return (await getNativeWorkflowNodeSampleEntries(services, type3, ct)).map((entry) => ({ id: entry.Id, name: entry.Name, description: entry.Description, tags: entry.Tags }));
}
async function getNativeWorkflowNodeSamples(services, types2, sampleIds, ct) {
  const requestedTypes = normalizeNativeWorkflowNodeSampleValues(types2, "types"), requestedIds = normalizeNativeWorkflowNodeSampleValues(sampleIds, "sampleIds");
  if (requestedTypes.length > 3)
    nativeChildArgument("Select at most three unique node types.", "types");
  if (requestedIds.length > 3)
    nativeChildArgument("Select at most three unique sample ids.", "sampleIds");
  if (requestedTypes.some((type3) => !isNativeWorkflowNodeSampleTypeSafe(type3)))
    nativeChildArgument("Node types must be exact stencil names.", "types");
  const indexed = /* @__PURE__ */ new Map();
  for (const type3 of requestedTypes)
    for (const entry of await getNativeWorkflowNodeSampleEntries(services, type3, ct)) {
      if (indexed.has(entry.Id))
        throw new NativeChildRuntimeError("InvalidDataException", `Teaching sample id '${entry.Id}' is duplicated across the requested node types.`);
      indexed.set(entry.Id, { Type: type3, File: entry.File });
    }
  const loaded = [];
  for (const id3 of requestedIds) {
    const entry = indexed.get(id3);
    if (entry === void 0)
      nativeChildArgument(`Workflow node sample id '${id3}' is not indexed for the requested types.`, "sampleIds");
    const document = await services.ResourceCatalog.GetAsync(`samples/workflow/node/${entry.Type}/${entry.File}`, ["workflow/node"], ct);
    if (document === null)
      throw new NativeChildRuntimeError("InvalidDataException", `Indexed workflow node sample '${id3}' was not found.`);
    const sample = NativeJsonDomNode.parse(document.Content, void 0, {}, services.JsonDomHashContext);
    if (sample === null)
      throw new NativeChildRuntimeError("InvalidDataException", `Workflow node sample '${id3}' is not valid JSON.`);
    loaded.push({ id: id3, type: entry.Type, sample });
  }
  return new NativeToolExecutionResult({ samples: loaded, instruction: "Use these as teaching references only. Keep only relevant structure and replace all example-specific values with current-workflow values." });
}
var NativeWorkflowNodesGetSamplesTool = class _NativeWorkflowNodesGetSamplesTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_get_samples";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesGetSamplesTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Workflow Node Samples";
  }
  get Description() {
    return "Load up to three approved teaching samples by exact id for selected workflow node types. Use only when the build guide is insufficient for a specialized configuration.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["types","sampleIds"],"properties":{"types":{"type":"array","minItems":1,"maxItems":3,"uniqueItems":true,"items":{"type":"string","minLength":1}},"sampleIds":{"type":"array","minItems":1,"maxItems":3,"uniqueItems":true,"items":{"type":"string","minLength":1}}}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((...args) => getNativeWorkflowNodeSamples(services, ...args), [
      { Name: "types", ClrType: "System.String[]", Description: "One to three exact node types from the completed build guide.", Optional: false },
      { Name: "sampleIds", ClrType: "System.String[]", Description: "One to three exact ids from those types' teachingSamples metadata.", Optional: false },
      { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: false }
    ]);
  }
};

// dist/runtime/native-workflow-node-property-tools.js
var text9 = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
function definitionNode(current) {
  const definition = current.State.Definition;
  if (definition === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Nullable object must have a value.");
  return nativeListObject(NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, current.Bindings.JsonDomHashContext)).asObject();
}
function copy4(dictionary6) {
  nativeChildNotNull(dictionary6, "dictionary");
  return new NativeJsonDictionary({ kind: "string" }, dictionary6);
}
function sourceJsonException(error2, services) {
  return error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError && ["JsonException", "JsonReaderException"].includes(error2.exceptionType) || services.ExceptionIs(error2, "JsonException");
}
async function getNativeWorkflowNodePropertySchema(services, ct) {
  const node = services.AgentContext.GetRequired(services.ContextType).State.Definition;
  if (node === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "The target node definition is missing.");
  const type3 = node.getProperty("stencil").getProperty("id").getString();
  if (type3 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "The target node type is missing.");
  await loadNativeWorkflowNodeBuildContract(services.ResourceCatalog, type3, services.ContractPrimitives, ct);
  const document = await services.ResourceCatalog.GetAsync(`schemas/workflow/node/${type3}/schema.json`, ["workflow/node"], ct);
  if (document === null)
    throw new NativeChildRuntimeError("InvalidDataException", `Schema for workflow node '${type3}' was not found.`);
  const schema = NativeJsonDomNode.parse(document.Content, void 0, {}, services.JsonDomHashContext);
  if (schema === null)
    throw new NativeChildRuntimeError("InvalidDataException", `Schema for workflow node '${type3}' is invalid.`);
  const properties3 = schema.get("configurations")?.get("properties") ?? null, teachingSamples = await getNativeWorkflowNodeSampleIndex(services, type3, ct);
  return new NativeToolExecutionResult({ type: type3, properties: properties3, teachingSamples });
}
async function getNativeWorkflowNodePropertySample(services, sampleId, ct) {
  const node = services.AgentContext.GetRequired(services.ContextType).State.Definition;
  if (node === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "The target node definition is missing.");
  const type3 = node.getProperty("stencil").getProperty("id").getString();
  if (type3 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "The target node type is missing.");
  const entries = await getNativeWorkflowNodeSampleEntries(services, type3, ct);
  let selected2;
  for (const entry of entries)
    if (entry.Id === sampleId) {
      if (selected2 !== void 0)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
      selected2 = entry;
    }
  if (selected2 === void 0)
    nativeChildArgument("Sample ID is not indexed for the target node.", "sampleId");
  const document = await services.ResourceCatalog.GetAsync(`samples/workflow/node/${type3}/${selected2.File}`, ["workflow/node"], ct);
  if (document === null)
    throw new NativeChildRuntimeError("InvalidDataException", "The indexed sample was not found.");
  return new NativeToolExecutionResult({ sampleId, type: type3, sample: new NativeJsonDocument(document.Content).rootElement });
}
async function appendNativeWorkflowNodePropertyAssignee(services, ct) {
  let path2 = null;
  await services.AgentContext.UpdateStateAsync(services.ContextType, (agent2) => {
    const node = definitionNode(agent2), type3 = text9(node.get("stencil")?.get("id") ?? null);
    if (type3 !== "CandidateTask" && type3 !== "MultiAssignmentTask")
      throw new NativeChildRuntimeError("InvalidOperationException", "The target is not an assignable workflow task.");
    const assignments = node.get("properties")?.get("usertaskassignment")?.asArray();
    if (assignments == null)
      throw new NativeChildRuntimeError("InvalidDataException", "The target has no assignment array.");
    if (nativeListObject(agent2.State.PendingExpressions).size > 0)
      throw new NativeChildRuntimeError("InvalidOperationException", "Finish the pending expression before adding another assignee.");
    const index = assignments.count;
    assignments.add(new NativeJsonDomObject(["type", "method", "title", "value"].map((name, i) => [name, NativeJsonDomValue.create(["user", "expression", "", ""][i], nativeJsonDomTypes.string, void 0, node.hashContext)]), void 0, node.hashContext));
    path2 = `usertaskassignment[${services.FormatInt32CurrentCulture(index)}].value`;
    return agent2.State.With({ Definition: services.SerializeDefaultNodeToElement(node) });
  }, ct);
  return new NativeToolExecutionResult({ path: path2, instruction: "Delegate the new assignee expression to this exact path before completing the edit." });
}
var string18 = { kind: "string" };
var continuationType8 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowNodePropertyDelegateExpressionTool+ContinuationState",
  constructorParameters: true,
  members: ["RunId", "Path", "Target", "ArtifactType"].map((name) => ({ name, type: string18 }))
};
async function delegateNativeWorkflowNodePropertyExpression(services, path2, task, title = null, ct) {
  path2 = trimBuilderWhitespace(nativeListObject(path2));
  task = trimBuilderWhitespace(nativeListObject(task));
  if (path2.length === 0 || task.length === 0 || path2.startsWith("properties."))
    return NativeToolExecutionResult.Reject("invalid_expression_path", "Supply a nonempty path relative to properties and one expression requirement.");
  const invalid69 = validateNativeWorkflowNodeDelegationText(task, title, services);
  if (invalid69 !== null)
    return invalid69;
  const current = services.AgentContext.GetRequired(services.ContextType), node = definitionNode(current), stencil = text9(node.get("stencil")?.get("id") ?? null);
  if (stencil === null)
    throw new NativeChildRuntimeError("InvalidDataException", "The target node has no stencil ID.");
  const contract4 = await loadNativeWorkflowNodeBuildContract(services.ResourceCatalog, stencil, services.ContractPrimitives, ct), schemaPath = normalizeNativeWorkflowNodeExpressionSchemaPath(path2), kind2 = getNativeWorkflowNodeExpressionKind(contract4, schemaPath);
  if (kind2 === NativeWorkflowNodeExpressionKind.None)
    return NativeToolExecutionResult.Reject("expression_path_not_allowed", `Path '${path2}' is not an expression property of '${stencil}'.`);
  const properties3 = node.get("properties")?.asObject();
  if (properties3 == null)
    throw new NativeChildRuntimeError("InvalidDataException", "The target node has no properties object.");
  let owner, propertyName;
  try {
    [owner, propertyName] = resolveNativeWorkflowNodeExpressionOwner(properties3, path2);
  } catch (error2) {
    if (!(error2 instanceof NativeChildRuntimeError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType)) && !(error2 instanceof NativeJsonValueError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType)) && !services.ExceptionIs(error2, "ArgumentException"))
      throw error2;
    return NativeToolExecutionResult.Reject("expression_target_unresolved", error2.message);
  }
  const value = owner.get(propertyName), read3 = value instanceof NativeJsonDomValue ? value.tryGetValue(nativeJsonDomTypes.string) : null, existing = read3?.success && !isBuilderWhitespace(read3.value ?? "") ? read3.value : null, target2 = (current.Requirements.TargetNodeId ?? "") + ":" + path2;
  for (const value2 of nativeListObject(current.State.PendingExpressions).values())
    if (value2 === path2)
      return NativeToolExecutionResult.Reject("expression_target_pending", `Path '${path2}' already has a pending expression.`);
  const mode = nativeWorkflowNodeExpressionKindMode(kind2), child3 = services.ChildFactory.AgentRegistry.GetRequired("WorkflowExpressionAgent"), nodeName2 = text9(node.get("properties")?.get("name") ?? null) ?? current.Requirements.TargetNodeId;
  const inputType3 = { kind: "object", name: "System.Object", members: ["expressionMode", "requirement"].map((name) => ({ name, type: string18 })) };
  const sequence2 = await createNativeChildAgentSequence(services.ChildFactory, [nativeChildAgentRequest({
    AgentType: child3.AgentType,
    UserMessage: serializeNativeJson({ expressionMode: mode, requirement: task }, inputType3, "default"),
    DisplayTitle: isBuilderWhitespace(title ?? "") ? child3.Name : trimBuilderWhitespace(title),
    TargetObjectKey: target2,
    InitialDefinition: existing === null ? null : new NativeJsonElement(serializeNativeJson(existing, string18, "default")),
    AdditionalContextFrames: [createNativeContextFrame("workflow.node.expression-owner", current.Requirements.TargetNodeId, { value: { Alias: nodeName2, Id: current.Requirements.TargetNodeId, Type: stencil, Path: path2 }, type: nativeWorkflowNodeExpressionOwnerJsonType })]
  })], ct);
  const ids = nativeListObject(sequence2.ChildRunIds);
  if (ids.length !== 1)
    throw new NativeChildRuntimeError("InvalidOperationException", ids.length === 0 ? "Sequence contains no elements" : "Sequence contains more than one element");
  const runId2 = services.FormatInt64Invariant(ids[0]);
  await services.AgentContext.UpdateStateAsync(services.ContextType, (agent2) => {
    const pending = copy4(agent2.State.PendingExpressions);
    pending.set(runId2, path2);
    return agent2.State.With({ PendingExpressions: pending });
  }, ct);
  const state2 = { RunId: runId2, Path: path2, Target: target2, ArtifactType: child3.OutputArtifactType };
  return NativeToolExecutionResult.WaitForChildAgents(sequence2, { value: state2, type: continuationType8 }, services.ResultSerializer);
}
async function rejectAndClear(services, state2, code, message2, ct) {
  await services.AgentContext.UpdateStateAsync(services.ContextType, (agent2) => {
    const pending = copy4(agent2.State.PendingExpressions);
    pending.delete(state2.RunId);
    return agent2.State.With({ PendingExpressions: pending });
  }, ct);
  return NativeToolExecutionResult.Reject(code, message2);
}
async function resumeNativeWorkflowNodePropertyExpression(services, context, ct) {
  const state2 = deserializeNativeJson(context.ContinuationState.getRawText(), continuationType8, "default");
  if (state2 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Node expression continuation state is invalid.");
  const children = nativeListObject(context.ChildResults);
  if (children.length !== 1)
    throw new NativeChildRuntimeError("InvalidDataException", "Exactly one expression result is required.");
  const child3 = nativeListObject(children[0]);
  if (!child3.IsSuccessful || child3.Artifact === null)
    return rejectAndClear(services, state2, "delegated_agent_failed", child3.ErrorMessage ?? "Expression generation failed.", ct);
  if (services.FormatInt64Invariant(nativeListObject(child3.Task).RunId) !== state2.RunId || child3.Artifact.ArtifactType !== state2.ArtifactType)
    return rejectAndClear(services, state2, "expression_artifact_mismatch", "The expression Artifact does not match its delegated task.", ct);
  let html;
  try {
    html = deserializeNativeJson(child3.Artifact.Content, string18, "default");
  } catch (error2) {
    if (!sourceJsonException(error2, services))
      throw error2;
    return rejectAndClear(services, state2, "expression_artifact_invalid", "Expression Artifact is not an HTML string.", ct);
  }
  if (isBuilderWhitespace(html ?? ""))
    return rejectAndClear(services, state2, "expression_artifact_invalid", "Expression Artifact contains no HTML.", ct);
  const current = services.AgentContext.GetRequired(services.ContextType);
  if ((current.Requirements.TargetNodeId ?? "") + ":" + (state2.Path ?? "") !== state2.Target)
    return NativeToolExecutionResult.Reject("expression_target_mismatch", "The pending expression target has changed.");
  const pending = nativeListObject(current.State.PendingExpressions);
  if (!pending.has(state2.RunId)) {
    const applied = nativeListObject(current.State.AppliedExpressions);
    if (applied.has(state2.Path) && applied.get(state2.Path) === child3.Artifact.ContentHash)
      return new NativeToolExecutionResult({ delegated: true, applied: false, alreadyApplied: true, path: state2.Path, artifactRunId: state2.RunId });
    return NativeToolExecutionResult.Reject("expression_target_mismatch", "The pending expression target has changed.");
  }
  if (pending.get(state2.RunId) !== state2.Path)
    return NativeToolExecutionResult.Reject("expression_target_mismatch", "The pending expression target has changed.");
  await services.AgentContext.UpdateStateAsync(services.ContextType, (agent2) => {
    const node = definitionNode(agent2), [owner, propertyName] = resolveNativeWorkflowNodeExpressionOwner(nativeListObject(node.get("properties")).asObject(), state2.Path);
    owner.set(propertyName, NativeJsonDomValue.create(html, nativeJsonDomTypes.string, void 0, node.hashContext));
    if (nativeListObject(state2.Path).startsWith("usertaskassignment[") && propertyName === "value" && text9(owner.get("title")) === "")
      owner.set("title", NativeJsonDomValue.create("User: " + html, nativeJsonDomTypes.string, void 0, node.hashContext));
    const pending2 = copy4(agent2.State.PendingExpressions);
    pending2.delete(state2.RunId);
    const definition = services.SerializeDefaultNodeToElement(node), applied = copy4(agent2.State.AppliedExpressions);
    applied.set(state2.Path, child3.Artifact.ContentHash);
    return agent2.State.With({ Definition: definition, PendingExpressions: pending2, AppliedExpressions: applied });
  }, ct);
  return new NativeToolExecutionResult({ delegated: true, applied: true, path: state2.Path, artifactRunId: state2.RunId, contentHash: child3.Artifact.ContentHash });
}
var cancellation6 = { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: false };
var NativeWorkflowNodePropertyGetSchemaTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "workflow_node_property_get_schema";
  }
  get EventDisplayName() {
    return "Get Workflow Node Property Schema";
  }
  get Description() {
    return "Read the authoritative property Schema and teaching sample index for the current target node.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"properties":{}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((ct) => getNativeWorkflowNodePropertySchema(services, ct), [cancellation6]);
  }
};
var NativeWorkflowNodePropertyGetSampleTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "workflow_node_property_get_sample";
  }
  get EventDisplayName() {
    return "Get Workflow Node Property Sample";
  }
  get Description() {
    return "Read one indexed teaching sample for the current target node.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["sampleId"],"properties":{"sampleId":{"type":"string","minLength":1}}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((...args) => getNativeWorkflowNodePropertySample(services, ...args), [{ Name: "sampleId", ClrType: "System.String", Description: null, Optional: false }, cancellation6]);
  }
};
var NativeWorkflowNodePropertyAppendAssigneeTool = class _NativeWorkflowNodePropertyAppendAssigneeTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_node_property_append_assignee";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodePropertyAppendAssigneeTool.ToolName;
  }
  get EventDisplayName() {
    return "Append Workflow Task Assignee";
  }
  get Description() {
    return "Append one independent expression assignee to the current CandidateTask or MultiAssignmentTask and return its exact value path.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"properties":{}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((ct) => appendNativeWorkflowNodePropertyAssignee(services, ct), [cancellation6]);
  }
};
var NativeWorkflowNodePropertyDelegateExpressionTool = class _NativeWorkflowNodePropertyDelegateExpressionTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_node_property_delegate_expression";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodePropertyDelegateExpressionTool.ToolName;
  }
  get EventDisplayName() {
    return "Delegate Node Property Expression";
  }
  get Description() {
    return "Generate and apply one workflow expression to an exact path within the target node's properties. The path must be an isFlowExpr or isEmailExpr property in the node build contract. The validated child Artifact is applied by the Engine, not copied from the child summary.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["path","task"],"properties":{"path":{"type":"string","minLength":1},"task":{"type":"string","minLength":1},"title":{"type":"string","minLength":1,"maxLength":200}}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((...args) => delegateNativeWorkflowNodePropertyExpression(services, ...args), [
      { Name: "path", ClrType: "System.String", Description: "Exact path below properties, such as usertaskassignment[0].value.", Optional: false },
      { Name: "task", ClrType: "System.String", Description: "One precise expression requirement.", Optional: false },
      { Name: "title", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
      { ...cancellation6, Optional: true }
    ]);
  }
  CreateContinuationHandler(context) {
    const services = this.bindings.GetContinuationBindings(context);
    return this.bindings.BindContinuation((resume, ct) => resumeNativeWorkflowNodePropertyExpression(services, resume, ct));
  }
};

// dist/runtime/native-workflow-designer-context.js
var NativeDesignerWorkflowProposal = class _NativeDesignerWorkflowProposal {
  State;
  OriginalFlow;
  DraftVersion;
  constructor(State, OriginalFlow, DraftVersion) {
    this.State = State;
    this.OriginalFlow = OriginalFlow;
    this.DraftVersion = DraftVersion;
  }
  With(patch) {
    return new _NativeDesignerWorkflowProposal(patch.State === void 0 ? this.State : patch.State, patch.OriginalFlow === void 0 ? this.OriginalFlow : patch.OriginalFlow, patch.DraftVersion === void 0 ? this.DraftVersion : patch.DraftVersion);
  }
};
var NativeWorkflowDesignerChatState = class _NativeWorkflowDesignerChatState {
  ProposalWorkflow;
  Definition;
  Workflow;
  AppliedChildArtifacts;
  constructor(values = {}) {
    this.ProposalWorkflow = values.ProposalWorkflow === void 0 ? null : values.ProposalWorkflow;
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.Workflow = values.Workflow === void 0 ? null : values.Workflow;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary({ kind: "string" }) : values.AppliedChildArtifacts;
  }
  With(patch) {
    return new _NativeWorkflowDesignerChatState({ ...this, ...patch });
  }
  WithDefinition(definition) {
    return this.With({ Definition: definition.clone() });
  }
};
var requirementsType5 = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.WorkflowDesignerChatRequirements", members: [
  ...["Context", "ChatContext"].map((name) => ({ name, type: { kind: "dictionary", value: { kind: "json-element" }, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" }, defaultValue: new NativeJsonDictionary({ kind: "json-element" }) })),
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] } }
] };
var nativeWorkflowDesignerChatRequirementsType = {
  name: "WorkflowDesignerChatRequirements",
  is: (value) => value instanceof NativeWorkflowDesignerChatRequirements,
  scopedRequirements: (value) => value,
  serialize: (value) => serializeNativeJson(value, requirementsType5, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, requirementsType5, "context");
    return value === null ? null : new NativeWorkflowDesignerChatRequirements(value.Context, value.ChatContext, value.ContextScope);
  }
};
function createNativeWorkflowDesignerChatStateType(bindings) {
  return {
    name: "WorkflowDesignerChatState",
    is: (value) => value instanceof NativeWorkflowDesignerChatState,
    serialize: (value) => bindings.SerializeContextState(value),
    deserialize: (json25) => bindings.DeserializeContextState(json25)
  };
}
var NativeWorkflowDesignerChatAgentContext = class _NativeWorkflowDesignerChatAgentContext extends NativeAgentContextRuntime {
  Bindings;
  AgentType = "WorkflowDesignerChatAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowDesignerChatRequirementsType, createNativeWorkflowDesignerChatStateType(Bindings), Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  get RunContext() {
    return this.Requirements.Context;
  }
  get ChatContext() {
    return this.Requirements.ChatContext;
  }
  get CurrentScope() {
    const workflow = this.State.Workflow;
    return workflow === null ? this.Requirements.ContextScope : replaceOrAppendNativeContextFrame(this.Requirements.ContextScope, createNativeContextFrame(NativeWorkflowAgentContext.FrameKind, workflow.Key, nativeFormulaWorkflowFrameValue(workflow)));
  }
  BuildModelInstructions(snapshot) {
    return this.BuildModelInstructionsFor(snapshot, new NativeWorkflowDesignerChatRequirements(this.Requirements.Context, this.Requirements.ChatContext, this.CurrentScope));
  }
  static CreateRegistration(bindings) {
    return new NativeAgentContextRegistrationRuntime("WorkflowDesignerChatAgent", (execution, requirements2, state2) => new _NativeWorkflowDesignerChatAgentContext(execution, requirements2, state2, bindings), () => new NativeWorkflowDesignerChatState(), {
      requirementsType: nativeWorkflowDesignerChatRequirementsType,
      stateType: createNativeWorkflowDesignerChatStateType(bindings),
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (value) => value instanceof _NativeWorkflowDesignerChatAgentContext,
      rootRequirementsFactory: () => new NativeWorkflowDesignerChatRequirements()
    });
  }
};

// dist/runtime/native-workflow-designer-artifact-applicators.js
var NativeDesignerFormArtifactApplicator = class _NativeDesignerFormArtifactApplicator extends NativeChildArtifactApplicatorBase {
  bindings;
  constructor(bindings) {
    super("WorkflowDesignerChatAgent", "workflow-form-definition", nativeWorkflowFormDefinitionType);
    this.bindings = bindings;
  }
  async ApplyAsync(accessor, artifact, expectedTargetKey, ct) {
    const form = this.Parse(artifact), key2 = _NativeDesignerFormArtifactApplicator.ValidateTargetKey(artifact, expectedTargetKey, form.Id, "id"), parent = accessor.GetRequired(this.bindings.ContextType);
    if (_NativeDesignerFormArtifactApplicator.IsAlreadyApplied(parent.State.AppliedChildArtifacts, artifact))
      return [key2, false];
    const definition = deserializeNativeJson(artifact.Content, { kind: "json-element" }, "default"), formdef = definition.tryGetProperty("formdef");
    if (formdef?.valueKind !== "Object")
      throw new NativeChildRuntimeError("InvalidDataException", "Designer Form proposal must contain a complete formdef object.");
    await accessor.UpdateStateAsync(this.bindings.ContextType, (current) => current.State.With({
      Definition: definition.clone(),
      AppliedChildArtifacts: _NativeDesignerFormArtifactApplicator.AddApplied(current.State.AppliedChildArtifacts, artifact)
    }), ct);
    return [key2, true];
  }
};
var NativeDesignerNodeArtifactApplicator = class _NativeDesignerNodeArtifactApplicator extends NativeChildArtifactApplicatorBase {
  bindings;
  constructor(bindings) {
    super("WorkflowDesignerChatAgent", "workflow-node-graph-definition", nativeWorkflowNodeGraphDefinitionType);
    this.bindings = bindings;
  }
  async ApplyAsync(accessor, artifact, expectedTargetKey, ct) {
    this.Parse(artifact);
    const key2 = _NativeDesignerNodeArtifactApplicator.ValidateTargetKey(artifact, expectedTargetKey, "workflow-node-graph", "graph target"), parent = accessor.GetRequired(this.bindings.ContextType);
    if (_NativeDesignerNodeArtifactApplicator.IsAlreadyApplied(parent.State.AppliedChildArtifacts, artifact))
      return [key2, false];
    const graph = deserializeNativeJson(artifact.Content, { kind: "json-element" }, "default");
    if (graph.tryGetProperty("nodes")?.valueKind !== "Array")
      throw new NativeChildRuntimeError("InvalidDataException", "Designer graph proposal must contain nodes.");
    await accessor.UpdateStateAsync(this.bindings.ContextType, (current) => current.State.With({
      Definition: graph.clone(),
      AppliedChildArtifacts: _NativeDesignerNodeArtifactApplicator.AddApplied(current.State.AppliedChildArtifacts, artifact)
    }), ct);
    return [key2, true];
  }
};
var NativeDesignerNodePropertyArtifactApplicator = class _NativeDesignerNodePropertyArtifactApplicator extends NativeJsonChildArtifactApplicator {
  bindings;
  constructor(bindings) {
    super("WorkflowDesignerChatAgent", "workflow-node-properties-definition", "targetNodeId", bindings.JsonDomHashContext);
    this.bindings = bindings;
  }
  async ApplyAsync(accessor, artifact, expectedTargetKey, ct) {
    const [content, key2] = this.ParseAndValidate(artifact, expectedTargetKey);
    if (!(content.get("properties") instanceof NativeJsonDomObject))
      throw new NativeChildRuntimeError("InvalidDataException", "Designer node property proposal must contain a properties object.");
    const parent = accessor.GetRequired(this.bindings.ContextType);
    if (_NativeDesignerNodePropertyArtifactApplicator.IsAlreadyApplied(parent.State.AppliedChildArtifacts, artifact))
      return [key2, false];
    await accessor.UpdateStateAsync(this.bindings.ContextType, (current) => current.State.With({
      Definition: this.bindings.SerializeDefaultNodeToElement(content),
      AppliedChildArtifacts: _NativeDesignerNodePropertyArtifactApplicator.AddApplied(current.State.AppliedChildArtifacts, artifact)
    }), ct);
    return [key2, true];
  }
};
var NativeDesignerControlArtifactApplicator = class _NativeDesignerControlArtifactApplicator extends NativeJsonChildArtifactApplicator {
  bindings;
  constructor(bindings) {
    super("WorkflowDesignerChatAgent", "workflow-control-definition", "id", bindings.JsonDomHashContext);
    this.bindings = bindings;
  }
  async ApplyAsync(accessor, artifact, expectedTargetKey, ct) {
    const [content, key2] = this.ParseAndValidate(artifact, expectedTargetKey);
    if (isBuilderWhitespace(content.get("type")?.getValue(nativeJsonDomTypes.string) ?? ""))
      throw new NativeChildRuntimeError("InvalidDataException", "Designer control proposal must include its control type.");
    const parent = accessor.GetRequired(this.bindings.ContextType);
    if (_NativeDesignerControlArtifactApplicator.IsAlreadyApplied(parent.State.AppliedChildArtifacts, artifact))
      return [key2, false];
    await accessor.UpdateStateAsync(this.bindings.ContextType, (current) => current.State.With({
      Definition: this.bindings.SerializeDefaultNodeToElement(content),
      AppliedChildArtifacts: _NativeDesignerControlArtifactApplicator.AddApplied(current.State.AppliedChildArtifacts, artifact)
    }), ct);
    return [key2, true];
  }
};

// dist/runtime/native-data-report-designer-baseline.js
var NativeDataReportDesignerBaseline = class {
  Primitives;
  HashContext;
  static ResultSchemaPath = "schemas/datareport/designer-update.schema.json";
  constructor(Primitives, HashContext) {
    this.Primitives = Primitives;
    this.HashContext = HashContext;
  }
  OutputFields(graph) {
    return [...mapNativeListSequence(nativeListObject(graph).OutputFields, (field) => new NativeDataReportDraftField(nativeListObject(field).Id, field.Name, field.ControlType, field.Rules))];
  }
  SameOutput(before, after) {
    if (nativeListObject(before).length !== nativeListObject(after).length)
      return false;
    for (let index = 0; index < before.length; index++) {
      const first2 = before[index], second = after[index];
      if (nativeListObject(first2).Id !== nativeListObject(second).Id || first2.Name !== second.Name || first2.Type !== second.Type || !elementEquals(first2.Rules, second.Rules))
        return false;
    }
    return true;
  }
  IsResource(source2) {
    return source2.valueKind === "Object" && source2.tryGetProperty("childshapes") !== void 0;
  }
  ReadResource(source2, reportId) {
    NativeDesignerChatScopeSupport.RequireIdentity(reportId, "reportID");
    if (!this.IsResource(source2)) {
      const document = new NativeJsonDocument(nativeListObject(this.Read(source2, reportId).DataReport).Resource);
      try {
        return document.rootElement.clone();
      } finally {
        document.dispose();
      }
    }
    let lineType;
    if (source2.getProperty("childshapes").valueKind !== "Array" || (lineType = source2.tryGetProperty("lineType")) === void 0 || lineType.valueKind !== "String" || !["normal", "rounded", "smooth"].includes(lineType.getString()) || anyNativeListSequence(source2.enumerateObject(), (property) => !["childshapes", "lineType"].includes(property.name)))
      nativeChildValidationError("INVALID_ARGUMENT: Data Report Resource requires only childshapes and a supported lineType.");
    return source2.clone();
  }
  Read(source2, reportId) {
    NativeDesignerChatScopeSupport.RequireIdentity(reportId, "reportID");
    try {
      let list, fields, views, report;
      if (source2.valueKind !== "Object" || (list = source2.tryGetProperty("listInfo")) === void 0 || list.valueKind !== "Object" || (fields = source2.tryGetProperty("fields")) === void 0 || fields.valueKind !== "Array" || (views = source2.tryGetProperty("views")) === void 0 || views.valueKind !== "Array" || (report = source2.tryGetProperty("datareport")) === void 0 || report.valueKind !== "Object")
        this.Json("Provide the complete listInfo, fields, views and datareport baseline.");
      const definition = deserializeNativeJson(source2.getRawText(), nativeDataReportDefinitionJsonType, "context");
      if (definition === null)
        this.Json("Data Report baseline is missing.");
      if (definition.DataReport === null || definition.ListInfo === null || definition.DataReport.Id !== reportId || definition.ListInfo.ListId !== reportId)
        this.Json("Report and backing List identities must match the trusted reportID.");
      const graph = new NativeJsonDocument(nativeListObject(definition.DataReport).Resource);
      try {
        const root = graph.rootElement;
        let shapes, lineType;
        if (root.valueKind !== "Object" || (shapes = root.tryGetProperty("childshapes")) === void 0 || shapes.valueKind !== "Array" || (lineType = root.tryGetProperty("lineType")) === void 0 || lineType.valueKind !== "String" || !["normal", "rounded", "smooth"].includes(lineType.getString()) || anyNativeListSequence(root.enumerateObject(), (property) => !["childshapes", "lineType"].includes(property.name)))
          this.Json("Data Report Resource requires native childshapes and a supported lineType.");
        return definition;
      } finally {
        graph.dispose();
      }
    } catch (error2) {
      if (this.Is(error2, "JsonException") || this.Is(error2, "InvalidOperationException") || this.Is(error2, "ArgumentException"))
        nativeChildValidationError(`INVALID_ARGUMENT: Invalid Data Report Designer baseline: ${this.Primitives.ExceptionMessage(error2)}`);
      throw error2;
    }
  }
  ValidatePreservedMetadata(baseline, candidate3, reportId) {
    if (this.IsResource(baseline)) {
      this.ReadResource(baseline, reportId);
      if (!this.IsResource(candidate3))
        nativeChildValidationError("INVALID_ARGUMENT: A Resource edit must return a Resource graph.");
      this.ReadResource(candidate3, reportId);
      if (!elementEquals(baseline.getProperty("lineType"), candidate3.getProperty("lineType")))
        nativeChildValidationError("INVALID_ARGUMENT: The graph editor retains the current lineType.");
      return;
    }
    this.Read(baseline, reportId);
    this.Read(candidate3, reportId);
    const before = nativeListObject(NativeJsonDomNode.parse(baseline.getRawText(), void 0, {}, this.HashContext)).asObject(), after = nativeListObject(NativeJsonDomNode.parse(candidate3.getRawText(), void 0, {}, this.HashContext)).asObject();
    for (const value of [before, after])
      nativeListObject(value.get("datareport")).asObject().remove("Resource");
    if (!NativeJsonDomNode.deepEquals(before, after))
      nativeChildValidationError("IDENTITY_MISMATCH: A Data Report graph edit cannot change metadata or retained views.");
  }
  Json(message2) {
    throw new NativeChildRuntimeError("JsonException", message2);
  }
  Is(error2, family) {
    if (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) {
      if (error2.exceptionType === family || family === "ArgumentException" && ["ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
        return true;
    }
    return this.Primitives.ExceptionIs(error2, family);
  }
};
export { NativeDataReportDesignerBaseline, getNativeWorkflowNodeSampleIndex, nativeWorkflowVariableInitializationRequired, getNativeWorkflowVariablesSchema, createNativeWorkflowUpsertVariableHandler, createNativeWorkflowDeleteVariableHandler, nativeWorkflowUpsertVariableParameters, nativeWorkflowDeleteVariableParameters, NativeWorkflowUpsertVariableTool, NativeWorkflowDeleteVariableTool, nativeWorkflowDeleteVariableInputSchema, createNativeWorkflowUpsertFormHandler, resumeNativeWorkflowUpsertForm, nativeWorkflowUpsertFormParameters, NativeWorkflowUpsertFormTool, NativeWorkflowAgentToolSet, NativeWorkflowPlanCompletion, createNativeControlInitializeHandler, createNativeControlAddChildrenHandler, createNativeControlReadHandler, nativeControlInitializeParameters, nativeControlAddChildrenParameters, nativeControlReadParameters, NativeControlInitializeTool, NativeControlAddChildrenTool, NativeControlReadTool, nativeControlAddChildrenInputSchemaJson, NativeListObjectSave, NativeFormReportDelegationHandler, NativeFormReportDelegationContinuation, nativeFormReportDelegationParameters, NativeFormReportAgentDelegationTool, nativeFormReportDelegationInputSchema, NativeFormReportDelegationDefinitionValidator, NativeReportSharedResourceResolver, NativeWorkflowNodePropertyAgentRequirements, NativeWorkflowNodePropertyAgentState, nativeWorkflowNodePropertyRequirementsType, nativeWorkflowNodePropertyStateType, NativeWorkflowNodePropertyAgentContext, getNativeWorkflowNodeSampleEntries, getNativeWorkflowNodeSamples, NativeWorkflowNodesGetSamplesTool, getNativeWorkflowNodePropertySchema, getNativeWorkflowNodePropertySample, appendNativeWorkflowNodePropertyAssignee, delegateNativeWorkflowNodePropertyExpression, resumeNativeWorkflowNodePropertyExpression, NativeWorkflowNodePropertyGetSchemaTool, NativeWorkflowNodePropertyGetSampleTool, NativeWorkflowNodePropertyAppendAssigneeTool, NativeWorkflowNodePropertyDelegateExpressionTool, NativeDesignerWorkflowProposal, NativeWorkflowDesignerChatState, nativeWorkflowDesignerChatRequirementsType, createNativeWorkflowDesignerChatStateType, NativeWorkflowDesignerChatAgentContext, NativeDesignerFormArtifactApplicator, NativeDesignerNodeArtifactApplicator, NativeDesignerNodePropertyArtifactApplicator, NativeDesignerControlArtifactApplicator };
