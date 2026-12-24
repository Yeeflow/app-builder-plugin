import "./chunk-3DYTH6TW-part17.js";
import { NativeJsonValueError, isBuilderWhitespace, NativeJsonElement, nativeNodeObject, serializeProviderJsonNode, NativeAkAgentArtifactSchemaError, nativeAkAgentNullReference, nativeJsonNodeToString, nativeWorkflowNoRuleInfoJsonType, NativeChildRuntimeError, trimBuilderWhitespace, ordinalIgnoreCaseKey, materializeProviderJson, parseNativeJson, serializeNativeJson, nativeChildAgentRequest, deserializeNativeJson, NativeTaskStatus, NativeJsonSerializerError, NativeJsonParseError, nativeDataListMetadataJsonTypes, nativeFilterJsonOptions, normalizeNativeDataListFieldRules, NativeFilterNullReferenceError, nativeFilterLiteralOperandsErrorMessage, nativeFilterOperator, nativeFilterMetadataExpression, NativeFilterClarificationError, nativeFilterExceptionMessage, NativeDirectFormulaBuildError, nativeFilterPlanJsonType, validateNativeFilterLiteralPlan, applyNativeFilterRawSchema, validateNativeFilterLiteralConditions, nativeFilterPlanArtifactJsonType, nativeFilterExceptionType, NativeAgentArtifactSource, NativeJsonDomNode, NativeFilterHostException, NativeJsonDomObject, NativeJsonDomArray, parseNativeDataFilterConfiguration, getNativeDataFilterTargetPath, normalizeNativeFilterCurrentElement, resolveNativeLookupFieldName, normalizeNativeLookupFilterFields, buildNativeDataFilterConfiguration, resolveNativeFilterMetadata, validateNativeFilterOutputRawSchema, nativeDataFilterPlanningInput, nativeFilterFieldContractJsonType, getNativeDataFilterRequestedFields, nativeFilterSourceFields, findNativeDataFilterLeafByKey, NativeJsonDomValue, nativeJsonDomTypes, readNativeDataFilterControlString, ensureNativeDataFilterDataSource, applyNativeDataFilterControl, nativeControlFormulaArtifactJsonType, nativeContextScopeChainJsonType, emptyNativeContextScope, NativeJsonDictionary, resolveNativeWorkflowDelegatedIntent, tryCreateNativeWorkflowFormContextFrame, writeNativeWorkflowFormContextFrame, readNativeWorkflowFormContextFrame, readNativeContextFrame, readNativeFormDefinition, findNativeFormControlLocation, nativeFormDomNode, readNativeDataListFormOptionalString, summarizeNativeDataListForm, resolveNativeDataListFormField, parseNativeDataListFormRules, applyNativeFormControlPresentationDefaults, setNativeFormControlOneRow, convertNativeDataListFieldToWorkflowFormControl, listFormPlacementHint, resolveNativeFormRoot, nativeFormTraverse, nativeFormDomView, NativeFormTreeVisitAction, projectNativeFormRoots, updateNativeWorkflowFormHeadingTitles, setNativePublicFormHeadingValue, nativeFormulaExpectedResultTypeFromFrames, nativeContextFramesJsonType, getNativeFormulaSnapshotJson, filterNativeFormulaFunctionIndex, validateNativeFormulaUniqueProperties, validateNativeFormulaResultSchema, validateNativeFormulaTokenOrder, validateNativeFormulaTokens, createNativeFormulaReferenceFrames, validateNativeFormulaFunctionSemantics, enumerateNativeFormulaFunctionTokens, validateNativeFormulaFunctionSignature, normalizeNativeFormulaSubmission, NativeDirectFormulaBuilder, nativeDirectFormulaSourceSchemaPath, nativeDirectFormulaResourceScopes, compileNativeJsonSchemaRaw, nativeDirectFormulaCatalogPath, nativeListObject, readCompleteNativeFormReportRequirementString, normalizeCompleteNativeFormReportRequirement, createCompleteNativeFormReportRootRequirements, createNativeDataListDefinition, completeNativeReportViewsForLayoutEditing, completeNativeFormReportViewsForDataListValidation, writeCompleteNativeFormReportState, readCompleteNativeFormReportState, writeCompleteNativeFormReportRequirements, readCompleteNativeFormReportRequirements, withCompleteNativeFormReportStateDefinition, getCompleteNativeFormReportStateDefinition, nativeListEnumerable, validateCompleteNativeReportViewSetting, nativeExternalResourcesJsonType, NativeReportNullReferenceError, buildCompleteNativeFormReportInputSchema, normalizeCompleteNativeFormReportSystemFields, normalizeCompleteNativeFormReportFilterKeys, normalizeCompleteNativeFormReportSourceFields, normalizeCompleteNativeFormReportNumericRules, validateCompleteNativeFormReportDefinitionSchema, createCompleteNativeFormReportFields, createCompleteNativeReportListInfo, createCompleteNativeReportAttr, writeCompleteNativeFormReportDefinition, createNativeDirectFormulaContextOperations } from "./chunk-3DYTH6TW-part0.js";
import { nativeChildNotNull, NativeAgentContextRuntime, NativeAgentContextRegistrationRuntime, appendNativeContextFrames, nativeExecutionStateError, createNativeContextFrame, replaceOrAppendNativeContextFrame, appendNativeContextFrame, nativeChildArgument, nativeChildRequired, nativeChildConfigurationError } from "./chunk-3DYTH6TW-part10.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { NativeFilterConfigureExecution, resolveDefaultNativeFilterTarget, resolveNativeFilterTarget, loadNativeFilterMetadata, loadNativeFilterMetadataForList } from "./chunk-3DYTH6TW-part8.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform } from "./chunk-3DYTH6TW-part11.js";


// dist/runtime/ak-agent-native-application-sources.js
var invalidOperation = (message2) => {
  throw new NativeJsonValueError("InvalidOperationException", message2);
};
function validateCompleteNativeAkAgentApplicationSource(source2) {
  if (source2.WorkspaceId === null || isBuilderWhitespace(source2.WorkspaceId) || source2.AppId < 0 || source2.ListSetId === null || isBuilderWhitespace(source2.ListSetId) || source2.Resources === null)
    invalidOperation("Access App Resources query results require WorkspaceId, non-negative AppId, ListSetId and Resources.");
  const ids = /* @__PURE__ */ new Set();
  for (const resource of source2.Resources) {
    if (resource === null || !["approvalForms", "dataLists", "documentLibraries", "formReports", "dataReports", "aiAgents"].includes(resource.Category ?? "") || resource.Id === null || isBuilderWhitespace(resource.Id) || resource.Name === null || isBuilderWhitespace(resource.Name) || resource.Category === "approvalForms" && (resource.Key === null || isBuilderWhitespace(resource.Key)) || ids.has(`${resource.Category}:${resource.Id}`))
      invalidOperation("Access App Resources requires unique, named resource query results; approvalForms also requires the workflow Key.");
    ids.add(`${resource.Category}:${resource.Id}`);
  }
}
var nil = (value) => value == null || value instanceof NativeJsonElement && value.valueKind === "Null";
var object2 = (value) => nativeNodeObject(value ?? null);
var array3 = (value) => Array.isArray(value) ? value : value instanceof NativeJsonElement && value.valueKind === "Array" ? [...value.enumerateArray()] : null;
var text6 = (value) => value === null ? null : new NativeJsonElement(serializeProviderJsonNode(value));
async function bindCompleteNativeAkAgentApplicationSources(component, checkCancellation, frame2, hasDesignPlans, tenantId, chatId, readTree, resolveNode) {
  checkCancellation();
  if (frame2 === null)
    return;
  if (!hasDesignPlans)
    invalidOperation("Access App Resources requires the approved design plan store.");
  const tree = await readTree(tenantId, frame2);
  if (tree === null)
    throw new NativeAkAgentArtifactSchemaError("The approved application resource query results are unavailable.");
  const node = resolveNode(tree, frame2);
  if (tree.Revision.Status !== 3 || tree.Revision.TenantId !== tenantId || tree.Revision.ChatId !== chatId || node.Kind !== "akagent-plan")
    throw new NativeAkAgentArtifactSchemaError("Application resource query results must belong to the current approved Agent plan.");
  const sources = node.Contract.AccessAppResourceSources;
  if (sources === null)
    invalidOperation("The approved plan lacks Access App Resources query results. Resolve application scope with search_apps and selected resources with get_app_components, then revise the plan before executing; repeating delegation cannot add facts to a frozen plan.");
  const settings = object2(component.get("Settings"));
  if (!settings)
    invalidOperation("Access App Resources requires Settings.");
  const configuredData = settings.get("Data");
  if (!nil(configuredData) && !object2(configuredData))
    invalidOperation("Access App Resources Settings.Data must be an object.");
  const data3 = object2(configuredData) ?? /* @__PURE__ */ new Map();
  const matches6 = sources.filter((source2) => {
    if (source2 === null)
      nativeAkAgentNullReference();
    return (nil(data3.get("AppID")) || nativeJsonNodeToString(data3.get("AppID")) === String(source2.AppId)) && (nil(data3.get("ListSetID")) || nativeJsonNodeToString(data3.get("ListSetID")) === source2.ListSetId);
  });
  if (matches6.length !== 1)
    invalidOperation("Access App Resources must select exactly one application from the approved query results.");
  const selected2 = matches6[0];
  if (selected2 === null)
    nativeAkAgentNullReference();
  validateCompleteNativeAkAgentApplicationSource(selected2);
  if (!nil(data3.get("WorkspaceID")) && nativeJsonNodeToString(data3.get("WorkspaceID")) !== selected2.WorkspaceId)
    invalidOperation("Access App Resources WorkspaceID differs from the queried application.");
  data3.set("WorkspaceID", text6(selected2.WorkspaceId));
  data3.set("AppID", new NativeJsonElement(String(selected2.AppId)));
  data3.set("ListSetID", text6(selected2.ListSetId));
  if (nil(data3.get("Value")))
    data3.set("Value", text6(selected2.ListSetId));
  settings.set("Data", data3);
  component.set("Settings", settings);
  const resourceIds = new Set(selected2.Resources.map((resource) => {
    if (resource === null)
      nativeAkAgentNullReference();
    return `${resource.Category}:${resource.Category === "approvalForms" ? resource.Key : resource.Id}`;
  }));
  const resources = object2(settings.get("resources"));
  if (!resources)
    return;
  for (const [category2, config] of resources) {
    const categoryConfig = object2(config), items2 = categoryConfig ? array3(categoryConfig.get("items")) : null;
    if (items2 === null)
      continue;
    for (const item of items2) {
      const entry = object2(item), id3 = entry?.get("id");
      if (!entry || nil(id3) || !resourceIds.has(`${category2}:${nativeJsonNodeToString(id3)}`))
        invalidOperation(`Access App Resources ${category2} contains a resource absent from the selected application's approved query results.`);
    }
  }
}

// dist/runtime/native-filter-execution.js
function createNativeFilterExecutionHost(context, hostFactory) {
  nativeChildNotNull(context, "context");
  nativeChildNotNull(hostFactory, "hostFactory");
  const dependencies = hostFactory(context);
  nativeChildNotNull(dependencies, "filterHost");
  const dispatch = (requests, signal) => createNativeChildAgentSequence(context, requests, signal);
  const setDefinition = (definition, signal) => context.AgentContext.SetDefinitionAsync(definition, signal);
  return new Proxy(dependencies, {
    get(target2, key2) {
      switch (key2) {
        case "task":
          return context.Task;
        case "currentContext":
          return context.AgentContext.Current;
        case "createChildAgentSequenceAsync":
          return dispatch;
        case "setDefinitionAsync":
          return setDefinition;
        default: {
          const value = Reflect.get(target2, key2, target2);
          return typeof value === "function" ? value.bind(target2) : value;
        }
      }
    }
  });
}
var NativeFilterExecutionRuntime = class {
  context;
  hostFactory;
  constructor(context, hostFactory) {
    this.context = context;
    this.hostFactory = hostFactory;
  }
  ExecuteAsync(path2, mode, requirement, signal, source2 = null) {
    if (requirement !== null && !(requirement instanceof NativeJsonElement))
      throw new TypeError("The retained original NativeJsonElement filter requirement is required.");
    return new NativeFilterConfigureExecution(createNativeFilterExecutionHost(this.context, this.hostFactory)).execute(path2, mode, requirement, signal, source2);
  }
  ResumeAsync(resume, signal) {
    if (!(resume.ContinuationState instanceof NativeJsonElement))
      throw new TypeError("The retained original NativeJsonElement filter continuation is required.");
    return new NativeFilterConfigureExecution(createNativeFilterExecutionHost(this.context, this.hostFactory)).resume(resume.ContinuationState, resume.ChildResults, signal);
  }
};
function nativeFilterToolExecutionResult(result, serializerHost) {
  switch (result.Kind) {
    case "WaitForChildAgents":
      return NativeToolExecutionResult.WaitForChildAgents(result.Sequence, result.ContinuationState, serializerHost);
    case "Success":
      return NativeToolExecutionResult.Ok({ status: "success", path: result.Path, value: result.Value, operation: result.Operation, validation: { valid: true, errors: [] } });
    case "NeedsClarification":
      return NativeToolExecutionResult.Ok({ status: "needs_clarification", path: result.Path, question: result.Question, candidates: result.Candidates });
    case "ValidationFailed":
      return NativeToolExecutionResult.Ok({ status: "validation_failed", path: result.Path, validation: { valid: false, errors: result.Errors } });
    case "Rejected":
      return NativeToolExecutionResult.Reject(result.Code, result.Message);
  }
}

// dist/runtime/workflow-metadata-tools.js
var string3 = { kind: "string" };
var boolean2 = { kind: "boolean" };
var int = { kind: "int32" };
var dto2 = (name, members, constructorParameters = false) => ({ kind: "object", name, members, constructorParameters });
var noRuleType = nativeWorkflowNoRuleInfoJsonType;
var continuationType = dto2("WorkflowSetRequestTitleTool.ContinuationState", [{ name: "ExpectedArtifactType", type: string3 }], true);
var typed = (value, type3) => ({ value, type: type3 });
function fail(exceptionType, message2, cause) {
  const error2 = new NativeChildRuntimeError(exceptionType, message2);
  if (cause !== void 0)
    Object.defineProperty(error2, "cause", { value: cause });
  throw error2;
}
var requireDefinition = (definition) => definition ?? fail("NullReferenceException", "Object reference not set to an instance of an object.");
var metadataSchema = JSON.stringify({
  type: "object",
  additionalProperties: false,
  anyOf: [{ required: ["name"] }, { required: ["description"] }],
  properties: {
    name: { type: "string", minLength: 1, maxLength: 200 },
    description: { type: "string", maxLength: 2e3 }
  }
});
var taskDescription = "Request-title generation rule from the approved plan, including the text and data references to combine.";
var requestTitleSchema = JSON.stringify({
  type: "object",
  additionalProperties: false,
  required: ["task"],
  properties: { task: { type: "string", description: taskDescription, minLength: 1, maxLength: 2e3 } }
});
var trackingPath = "schemas/workflow/tracking-number/schema.json";
function createWorkflowSetMetadataTool(context) {
  return {
    Name: "workflow_set_metadata",
    EventDisplayName: "Set Workflow Metadata",
    AgentContextType: "WorkflowAgentContext",
    EventDescriptionArgument: "name",
    InputSchemaJson: metadataSchema,
    Description: "Update the initialized Workflow display name and/or description without changing its key or workflow type.",
    async ExecuteAsync(name = null, description2 = null, signal) {
      const workflow = context.GetWorkflowDefinition(context.AgentContext.GetRequired(context.WorkflowContextType).State);
      if (workflow === null)
        return context.ToolResults.Reject("workflow_not_initialized", "Initialize the Workflow before updating its metadata.");
      const normalizedName = name === null ? null : trimBuilderWhitespace(name);
      if (name !== null && normalizedName === "")
        return context.ToolResults.Reject("workflow_name_invalid", "Workflow name cannot be empty or whitespace.");
      const updatedName = normalizedName ?? workflow.Name, updatedDescription = description2 === null ? workflow.Description : trimBuilderWhitespace(description2);
      const stateChanged = workflow.Name !== updatedName || workflow.Description !== updatedDescription;
      await context.AgentContext.UpdateStateAsync(context.WorkflowContextType, (current) => context.WithWorkflowDefinition(current.State, context.WithWorkflowMetadata(requireDefinition(context.GetWorkflowDefinition(current.State)), { Name: updatedName, Description: updatedDescription })), signal);
      return context.ToolResults.Ok(typed({ updated: true, stateChanged, name: updatedName, description: updatedDescription }, dto2("WorkflowMetadataResult", [
        { name: "updated", type: boolean2 },
        { name: "stateChanged", type: boolean2 },
        { name: "name", type: string3 },
        { name: "description", type: string3 }
      ])));
    }
  };
}
function buildWorkflowTrackingNumberInputSchema(context) {
  const documents = context.ResourceSnapshot.Resources.filter((resource) => ordinalIgnoreCaseKey(resource.RelativePath) === ordinalIgnoreCaseKey(trackingPath));
  if (documents.length > 1)
    fail("InvalidOperationException", "Sequence contains more than one matching element");
  const schema = documents[0]?.Content ?? fail("AIBuilderConfigurationException", `WorkflowAgent must preload '${trackingPath}' before workflow_set_tracking_number can be created.`);
  const rule2 = materializeProviderJson(parseNativeJson(schema));
  if (rule2 === null)
    fail("AIBuilderConfigurationException", `Workflow tracking-number Schema '${trackingPath}' must be a JSON object.`);
  if (!(rule2 instanceof Map))
    fail("InvalidOperationException", "The node must be of type 'JsonObject'.");
  rule2.delete("$schema");
  rule2.delete("$id");
  return serializeProviderJsonNode(/* @__PURE__ */ new Map([
    ["type", "object"],
    ["additionalProperties", false],
    ["required", ["rule"]],
    ["properties", /* @__PURE__ */ new Map([["rule", rule2]])]
  ]));
}
function createWorkflowSetTrackingNumberTool(context) {
  const inputSchema = buildWorkflowTrackingNumberInputSchema(context);
  return {
    Name: "workflow_set_tracking_number",
    EventDisplayName: "Set Workflow Tracking Number",
    AgentContextType: "WorkflowAgentContext",
    InputSchemaJson: inputSchema,
    Description: "Configure the optional workflow tracking-number rule from the authoritative tracking-number Schema.",
    async ExecuteAsync(rule2, signal) {
      const current = context.AgentContext.GetRequired(context.WorkflowContextType), workflow = context.GetWorkflowDefinition(current.State);
      if (workflow === null)
        return context.ToolResults.Reject("workflow_not_initialized", "Initialize the Workflow before configuring its tracking number.");
      const input2 = new NativeJsonElement(serializeNativeJson({ rule: rule2 }, dto2("WorkflowTrackingNumberInput", [{ name: "rule", type: { kind: "json-element" } }])));
      const validation2 = context.Schema.EvaluateList(inputSchema, input2);
      if (!validation2.IsValid) {
        const issues = [...new Set((validation2.Details ?? []).filter((detail2) => !detail2.IsValid).map((detail2) => `${detail2.InstanceLocation} [${detail2.EvaluationPath}]`))].slice(0, 20);
        return context.ToolResults.Reject("tracking_number_rule_invalid", "Tracking-number rule does not match the authoritative Schema.", typed({ issues }, dto2("WorkflowTrackingNumberIssues", [{ name: "issues", type: { kind: "array", element: string3 } }])));
      }
      const segments = [...rule2.enumerateArray()], autoNumbers = segments.filter((segment) => segment.getProperty("type").getString() === "AutoNumber");
      if (autoNumbers.length !== 1)
        return context.ToolResults.Reject("tracking_number_auto_number_invalid", "Tracking-number rule must contain exactly one AutoNumber segment.", typed({ count: autoNumbers.length }, dto2("WorkflowTrackingNumberCount", [{ name: "count", type: int }])));
      let prefix2 = "";
      for (const segment of segments)
        switch (segment.getProperty("type").getString()) {
          case "Character":
            prefix2 += segment.getProperty("value").getString() ?? "";
            break;
          case "Connector":
            prefix2 += "-";
            break;
          case "Date":
            prefix2 += "{date}";
            break;
          case "Time":
            prefix2 += "{time}";
            break;
          case "AutoNumber":
            prefix2 += "{index}";
            break;
        }
      const noRule = {
        Prefix: prefix2,
        StartIndex: context.Json.GetInt32(autoNumbers[0].getProperty("beginWith")),
        CustomLength: context.Json.GetInt32(autoNumbers[0].getProperty("digit")),
        AutoIncrement: 1
      };
      const previous = workflow.NoRule;
      const stateChanged = previous === null || previous.Prefix !== noRule.Prefix || previous.StartIndex !== noRule.StartIndex || previous.CustomLength !== noRule.CustomLength || previous.AutoIncrement !== noRule.AutoIncrement;
      await context.AgentContext.UpdateStateAsync(context.WorkflowContextType, (current2) => context.WithWorkflowDefinition(current2.State, context.WithWorkflowMetadata(requireDefinition(context.GetWorkflowDefinition(current2.State)), { NoRule: noRule })), signal);
      return context.ToolResults.Ok(typed({ configured: true, stateChanged, noRule: { ...noRule } }, dto2("WorkflowTrackingNumberResult", [
        { name: "configured", type: boolean2 },
        { name: "stateChanged", type: boolean2 },
        { name: "noRule", type: noRuleType }
      ])));
    }
  };
}
function createWorkflowSetRequestTitleTool(context) {
  return {
    Name: "workflow_set_request_title",
    EventDisplayName: "Set Workflow Request Title",
    AgentContextType: "WorkflowAgentContext",
    InputSchemaJson: requestTitleSchema,
    Description: "Configure the workflow request-title expression from its generation rule.",
    async ExecuteAsync(task, signal) {
      if (task === null || task === void 0)
        fail("ArgumentNullException", "Value cannot be null. (Parameter 'task')");
      if (isBuilderWhitespace(task))
        fail("ArgumentException", "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'task')");
      const current = context.AgentContext.GetRequired(context.WorkflowContextType), workflow = context.GetWorkflowDefinition(current.State);
      if (workflow === null)
        return context.ToolResults.Reject("workflow_not_initialized", "Initialize the Workflow before configuring its request title.");
      const childDefinition = context.ChildFactory.AgentRegistry.GetRequired("WorkflowExpressionAgent");
      const intent = serializeNativeJson({ usage: trimBuilderWhitespace(task), insertionContext: { targetType: "requestTitleRule" }, references: [] }, dto2("WorkflowRequestTitleIntent", [
        { name: "usage", type: string3 },
        { name: "insertionContext", type: dto2("WorkflowRequestTitleInsertionContext", [{ name: "targetType", type: string3 }]) },
        { name: "references", type: { kind: "array", element: dto2("WorkflowRequestTitleReference", []) } }
      ]));
      const requestTitle = workflow.RequestTitle;
      const initialDefinition = requestTitle === null || isBuilderWhitespace(requestTitle) ? null : new NativeJsonElement(serializeNativeJson(requestTitle, string3, "context"));
      const sequence2 = await createNativeChildAgentSequence(context.ChildFactory, [nativeChildAgentRequest({
        AgentType: "WorkflowExpressionAgent",
        UserMessage: intent,
        DisplayTitle: "Configure workflow request title",
        InitialDefinition: initialDefinition
      })], signal);
      return context.ToolResults.WaitForChildAgents(sequence2, typed({ ExpectedArtifactType: childDefinition.OutputArtifactType }, continuationType));
    },
    async ResumeAsync(resume, signal) {
      const state2 = deserializeNativeJson(resume.ContinuationState.getRawText(), continuationType, "context");
      if (state2 === null)
        fail("InvalidDataException", "Workflow request-title continuation state is invalid.");
      if (resume.ChildResults.length !== 1)
        fail("InvalidDataException", "Workflow request-title delegation must receive exactly one child result.");
      const child3 = resume.ChildResults[0];
      if (child3.Status !== NativeTaskStatus.Completed || child3.Artifact === null)
        return context.ToolResults.Reject("workflow_expression_agent_failed", child3.ErrorMessage ?? "WorkflowExpressionAgent did not produce a request title.", typed({ childRunId: child3.Task.RunId, ErrorCode: child3.ErrorCode }, dto2("WorkflowRequestTitleChildFailure", [{ name: "childRunId", type: { kind: "int64" } }, { name: "ErrorCode", type: string3 }])));
      if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
        return context.ToolResults.Reject("unexpected_workflow_expression_artifact", "WorkflowExpressionAgent returned an unexpected Artifact type.", typed({ childRunId: child3.Task.RunId, expected: state2.ExpectedArtifactType, actual: child3.Artifact.ArtifactType }, dto2("WorkflowRequestTitleArtifactMismatch", [{ name: "childRunId", type: { kind: "int64" } }, { name: "expected", type: string3 }, { name: "actual", type: string3 }])));
      let requestTitle;
      try {
        requestTitle = deserializeNativeJson(child3.Artifact.Content, string3);
      } catch (error2) {
        if (!(error2 instanceof NativeJsonSerializerError) && !(error2 instanceof NativeJsonParseError))
          throw error2;
        fail("InvalidDataException", "WorkflowExpressionAgent Artifact must contain a serialized HTML string.", error2);
      }
      if (requestTitle === null || isBuilderWhitespace(requestTitle))
        return context.ToolResults.Reject("workflow_request_title_empty", "WorkflowExpressionAgent returned an empty request title.");
      const current = context.AgentContext.GetRequired(context.WorkflowContextType), workflow = context.GetWorkflowDefinition(current.State) ?? fail("InvalidDataException", "Workflow definition was removed while request-title generation was running.");
      const stateChanged = workflow.RequestTitle !== requestTitle;
      await context.AgentContext.UpdateStateAsync(context.WorkflowContextType, (current2) => context.WithWorkflowDefinition(current2.State, context.WithWorkflowMetadata(requireDefinition(context.GetWorkflowDefinition(current2.State)), { RequestTitle: requestTitle })), signal);
      return context.ToolResults.Ok(typed({ applied: true, stateChanged, requestTitle }, dto2("WorkflowRequestTitleResult", [
        { name: "applied", type: boolean2 },
        { name: "stateChanged", type: boolean2 },
        { name: "requestTitle", type: string3 }
      ])));
    }
  };
}

// dist/runtime/native-filter-planning-tools.js
function createNativeFilterToolResultFactory(serializerHost) {
  return {
    Ok: (content, structData) => NativeToolExecutionResult.Ok(content, structData),
    Reject: (code, message2, details) => NativeToolExecutionResult.Reject(code, message2, details),
    CompleteAgent: (summary, content, structData) => NativeToolExecutionResult.CompleteAgent(summary, content, structData),
    WaitForChildAgents: (sequence2, state2) => NativeToolExecutionResult.WaitForChildAgents(sequence2, state2 ?? null, serializerHost)
  };
}
var NativeFilterPlanningState = class _NativeFilterPlanningState {
  Definition;
  Formulas;
  constructor(Definition = null, Formulas = /* @__PURE__ */ new Map()) {
    this.Definition = Definition;
    this.Formulas = Formulas;
  }
  WithDefinition(definition) {
    return new _NativeFilterPlanningState(definition.clone(), this.Formulas);
  }
};
var fieldListType = { kind: "array", element: nativeDataListMetadataJsonTypes.DataListFieldMetadata, collection: "System.Collections.Generic.List`1" };
function readNativeFilterPlanningFields(input2) {
  const metadata2 = input2.tryGetProperty("fieldMetadata");
  if (metadata2?.valueKind !== "Array")
    return null;
  const fields = deserializeNativeJson(metadata2.getRawText(), fieldListType, nativeFilterJsonOptions);
  for (const field of fields ?? [])
    if (field !== null)
      field.Rules = normalizeNativeDataListFieldRules(field.Rules);
  return fields;
}
var argument2 = (message2) => {
  throw new NativeJsonValueError("ArgumentException", message2);
};
var nonnull2 = (value) => {
  if (value === null)
    throw new NativeFilterNullReferenceError();
  return value;
};
function addFormula(state2, reference2, expression) {
  if (state2.Formulas === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'collection')", void 0, "collection");
  const formulas = new Map(state2.Formulas);
  if (reference2 === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", void 0, "key");
  formulas.set(reference2, expression);
  return new NativeFilterPlanningState(null, formulas);
}
var NativeFilterPlanFormulaTool = class {
  host;
  constructor(host) {
    this.host = host;
  }
  async execute(comparison, requirement = null, directSource = null, fieldName = null, signal) {
    const host = this.host, results = host.ToolResults;
    if (!host.AgentContext.GetRequired().RequirementsObject.AllowFormulaOperands)
      return results.Reject("filter_formula_disabled", nativeFilterLiteralOperandsErrorMessage);
    const hasTask = requirement !== null && !isBuilderWhitespace(requirement), hasDirectSource = directSource?.valueKind === "Object";
    if (hasTask === hasDirectSource)
      return results.Reject("formula_source_mode_invalid", "Supply exactly one of requirement or formulaDirectSource.");
    if (["6", "7", "11", "12", "16"].includes(nativeFilterOperator(comparison)))
      return results.Reject("filter_formula_not_supported", "This operator does not support a formula right operand.");
    const input2 = host.AgentContext.GetRequired().RequirementsObject.Input;
    if (input2.tryGetProperty("legacy")?.valueKind !== "True") {
      const fields = readNativeFilterPlanningFields(input2);
      let found = null;
      if (fields !== null)
        for (const value of fields) {
          const field = nonnull2(value);
          if (field.FieldName === fieldName) {
            if (found !== null)
              throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
            found = field;
          }
        }
      if (found === null)
        return results.Reject("filter_field_metadata_required", "Specify a fieldName present in the trusted bound data source metadata.");
    }
    if (hasDirectSource) {
      try {
        const source2 = nonnull2(directSource), expression = source2.tryGetProperty("kind")?.getString() === "metadata" ? nativeFilterMetadataExpression(input2, fieldName, source2) : (await host.ResolveDirectFormulaAsync(source2, signal)).Expression, reference2 = host.NewGuid();
        await host.AgentContext.UpdateStateAsync((current) => addFormula(current.StateObject, reference2, expression), signal);
        return results.Ok({ formulaRef: reference2, direct: true });
      } catch (error2) {
        if (error2 instanceof NativeFilterClarificationError)
          return results.Reject("filter_metadata_expression_invalid", nativeFilterExceptionMessage(error2));
        if (error2 instanceof NativeDirectFormulaBuildError)
          return results.Reject(error2.Code, error2.message, error2.Details);
        throw error2;
      }
    }
    const contracts = input2.tryGetProperty("fieldContracts"), sequence2 = await host.CreateChildAgentSequenceAsync([nativeChildAgentRequest({
      AgentType: "WorkflowFormulaAgent",
      UserMessage: "Build only the filter right operand; use inherited trusted scope. Comparison: " + comparison + ". " + trimBuilderWhitespace(requirement) + (contracts === void 0 ? "" : "\nTrusted source-scoped field capabilities and metadata options:\n" + contracts.getRawText()),
      DisplayTitle: "Build filter formula"
    })], signal);
    return results.WaitForChildAgents(sequence2, { formulaRef: host.NewGuid() });
  }
  async resume(state2, children, signal) {
    const host = this.host, results = host.ToolResults;
    if (children.length !== 1 || !children[0].IsSuccessful || children[0].Artifact?.ArtifactType !== "workflow-formula-expression")
      return results.Reject("filter_formula_failed", "FormulaAgent did not return a validated expression.");
    if (!host.AgentContext.GetRequired().RequirementsObject.AllowFormulaOperands)
      return results.Reject("filter_formula_disabled", nativeFilterLiteralOperandsErrorMessage);
    const expression = new NativeJsonElement(children[0].Artifact.Content).clone();
    if (expression.valueKind !== "Array" || expression.getArrayLength() === 0)
      return results.Reject("filter_formula_invalid", "Formula artifact must be a non-empty token array.");
    const reference2 = state2.getProperty("formulaRef").getString();
    await host.AgentContext.UpdateStateAsync((current) => addFormula(current.StateObject, reference2, expression), signal);
    return results.Ok({ formulaRef: reference2 });
  }
};
var NativeFilterPlanSubmitTool = class {
  host;
  constructor(host) {
    this.host = host;
  }
  async execute(plan2, signal) {
    const host = this.host;
    await host.AgentContext.UpdateStateAsync((current) => new NativeFilterPlanningState(null, current.StateObject.Formulas), signal);
    try {
      if (plan2.valueKind === "String")
        plan2 = new NativeJsonElement(plan2.getString()).clone();
      if (plan2.valueKind !== "Object")
        argument2("plan must be a JSON object with operation, conditions, changes and unresolved; do not pass an array, scalar or JSON-encoded string.");
      const parsed = deserializeNativeJson(plan2.getRawText(), nativeFilterPlanJsonType, nativeFilterJsonOptions);
      if (parsed === null)
        argument2("Plan is required.");
      const current = host.AgentContext.GetRequired(), input2 = current.RequirementsObject.Input, planned = { Plan: parsed, Formulas: current.StateObject.Formulas };
      if (!current.RequirementsObject.AllowFormulaOperands)
        validateNativeFilterLiteralPlan(planned);
      if (parsed.Unresolved === null)
        throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'parsed.Unresolved')", void 0, "parsed.Unresolved");
      if (parsed.Unresolved.length === 0) {
        const fields = readNativeFilterPlanningFields(input2), conditions = applyNativeFilterRawSchema(input2.getProperty("currentFilter"), parsed, {
          mode: input2.getProperty("mode").getString(),
          controlType: input2.getProperty("controlType").getString(),
          formulas: current.StateObject.Formulas,
          fields: fields?.map((field) => field === null ? null : { fieldName: field.FieldName, type: field.Type, rules: field.Rules }) ?? null,
          fixedKeys: host.allocateFilterKeys(),
          outputSchema: host.outputSchema,
          ...host.dateEnvironment === void 0 ? {} : { dateEnvironment: host.dateEnvironment }
        });
        if (!current.RequirementsObject.AllowFormulaOperands)
          validateNativeFilterLiteralConditions(new NativeJsonElement(conditions.json));
      }
      const artifact = new NativeJsonElement(serializeNativeJson(planned, nativeFilterPlanArtifactJsonType, nativeFilterJsonOptions));
      await host.AgentContext.UpdateStateAsync((context) => new NativeFilterPlanningState(artifact, context.StateObject.Formulas), signal);
      return host.ToolResults.CompleteAgent("Filter plan validated and submitted.", artifact);
    } catch (error2) {
      if (error2 instanceof NativeFilterClarificationError || ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException", "JsonException", "JsonReaderException", "Text.Json.JsonException", "Text.Json.JsonReaderException", "InvalidOperationException"].includes(nativeFilterExceptionType(error2) ?? ""))
        return host.ToolResults.Ok({ accepted: false, error: nativeFilterExceptionMessage(error2) });
      throw error2;
    }
  }
};
function createNativeFilterPlanningRequirements(creation2, host) {
  const input2 = new NativeJsonElement(creation2.Task.TaskInput).clone(), parent = creation2.ParentContext, inherited = host.ScopedRequirements(parent)?.ContextScope ?? host.EmptyScope();
  let scope2;
  switch (host.ParentContextKind(parent)) {
    case "Workflow":
      scope2 = host.InheritWorkflowScope(creation2);
      break;
    case "List":
      scope2 = host.InheritDataListScope(creation2);
      break;
    case "Action":
    case "Dashboard":
    case "ListForm":
      scope2 = host.CreateCurrentFrame(parent, inherited);
      break;
    default:
      scope2 = inherited;
  }
  return { Input: input2, ContextScope: host.AppendRange(scope2, creation2.AdditionalContextFrames), AllowFormulaOperands: input2.tryGetProperty("allowFormulaOperands")?.valueKind !== "False" };
}
function buildNativeFilterPlanningModelInstructions(context, snapshot, buildBase) {
  let inherited = buildBase(context, snapshot);
  if (!context.RequirementsObject.AllowFormulaOperands)
    inherited += "\nThis filter accepts fixed literal right operands only when an operand is needed. Operand-free IsNull (empty) and IsNotNull (not empty/non-null/filled) remain supported without a fixed value. Do not call filter_plan_formula, use formulaRef, generate expression tokens, or replace a requested dynamic operand with a guessed constant. A merged/upstream left field compared with an explicit constant is a supported fixed-value condition. Only if the right operand itself needs an expression, report it in unresolved and ask for a fixed-value requirement.";
  const formulas = nonnull2(context.StateObject.Formulas);
  return formulas.size === 0 ? inherited : inherited + "\nValidated formula references:\n" + serializeNativeJson([...formulas.keys()], { kind: "array", element: { kind: "string" } }, "default");
}

// dist/runtime/native-filter-planning-context.js
var NativeFilterPlanningAgentContext = class _NativeFilterPlanningAgentContext extends NativeAgentContextRuntime {
  static TypeName = "FilterPlanningAgent";
  AgentType = _NativeFilterPlanningAgentContext.TypeName;
  constructor(execution, requirements2, state2, requirementsType6, stateType6, hashContext, instructionSerializer) {
    super(execution, requirements2, state2, requirementsType6, stateType6, hashContext, instructionSerializer);
  }
  BuildModelInstructions(snapshot) {
    return buildNativeFilterPlanningModelInstructions(this, snapshot, () => super.BuildModelInstructions(snapshot));
  }
};
function createNativeFilterPlanningContextRegistration(host) {
  return NativeAgentContextRegistrationRuntime.Create(NativeFilterPlanningAgentContext.TypeName, (execution, requirements2, state2) => new NativeFilterPlanningAgentContext(execution, requirements2, state2, host.requirementsType, host.stateType, host.hashContext, host.instructionSerializer), NativeFilterPlanningState, {
    requirementsType: host.requirementsType,
    stateType: host.stateType,
    getRuntimeTypeName: (value) => host.GetRuntimeTypeName(value),
    childRequirementsFactory: (creation2) => createNativeFilterPlanningRequirements(creation2, host),
    stateContextIs: (context) => context instanceof NativeFilterPlanningAgentContext,
    artifactSource: NativeAgentArtifactSource.ContextStateDefinition
  });
}

// dist/runtime/native-data-filter-schema.js
var knowledgeSchema = String.raw`{"type":"object","additionalProperties":false,"required":["path","requirement"],"properties":{
  "path":{"type":"string","description":"Exact filterTargets.path returned by app_knowledge_prepare."},
  "mode":{"type":"string","enum":["auto","create","modify","replace","append","delete"]},
  "requirement":{"description":"Pass the complete approved filter intent in natural language, including OR/AND and expression requirements unchanged. Use [] only to clear.","anyOf":[{"type":"string","minLength":1},{"type":"array","maxItems":0}]}
}}`;
var baseSchema = String.raw`{
  "type": "object",
  "additionalProperties": false,
  "required": ["configuration"],
  "properties": {
    "configuration": {
      "type": "object",
      "additionalProperties": false,
      "required": ["logic", "filters"],
      "properties": {
        "logic": { "type": "string", "enum": ["and", "or"], "description": "Logical operator between root filters. The first persisted filter is always and." },
        "filters": { "type": "array", "maxItems": 50, "items": { "$ref": "#/$defs/filter" } }
      }
    }
  },
  "$defs": {
    "filter": {
      "oneOf": [
        { "$ref": "#/$defs/leaf" },
        { "$ref": "#/$defs/group" }
      ]
    },
    "leaf": {
      "type": "object",
      "additionalProperties": false,
      "required": ["field", "operator"],
      "properties": {
        "field": { "type": "string", "minLength": 1, "maxLength": 128, "description": "Trusted data-source FieldName." },
        "operator": { "type": "string", "enum": ["equals", "lessThanOrEqual", "greaterThanOrEqual", "greaterThan", "lessThan", "notEqual", "empty", "notEmpty", "startsWith", "in", "contains", "isCurrentUser", "containsCurrentUser", "endsWith", "between", "notIn", "notContains"], "description": "Semantic comparison operator. Use these names, never persisted numeric op codes. Examples: greaterThanOrEqual means >=, greaterThan means >, in means IN." },
        "staticValue": { "description": "Semantic fixed right operand. IN and NOT IN require an array; BETWEEN requires { start, end }." },
        "formulaRequirement": { "type": "string", "minLength": 1, "maxLength": 20000, "description": "Business requirement for a Formula right operand." },
        "aiLabel": { "type": "string", "minLength": 1, "description": "AIAgent Query Items only: label for an AI-generated right operand; pair with aiDescription." },
        "aiDescription": { "type": "string", "minLength": 1, "description": "AIAgent Query Items only: description for an AI-generated right operand; pair with aiLabel." }
      },
      "allOf": [
        {
          "not": { "required": ["staticValue", "formulaRequirement"] }
        }
      ]
    },
    "group": {
      "type": "object",
      "additionalProperties": false,
      "required": ["logic", "conditions"],
      "properties": {
        "logic": { "type": "string", "enum": ["and", "or"], "description": "Logical operator between this group's direct leaf conditions." },
        "conditions": { "type": "array", "minItems": 1, "maxItems": 50, "items": { "$ref": "#/$defs/leaf" } }
      }
    }
  }
}`;
var sourceSchema = String.raw`{"type":"object","additionalProperties":false,"required":["listId","fields"],"description":"Trusted source identity and fields supplied by the user or task. Takes precedence over target bindings and is used without source verification or a host metadata lookup. Preserve exact FieldName and rules. Type is optional: standard TextN, DatetimeN, DecimalN, BigintN, BitN and system FieldNames determine the storage type. Preserve an explicitly supplied control type; do not ask for type when FieldName determines storage type.","properties":{"listId":{"type":"string","minLength":1},"fields":{"type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["fieldName","rules"],"properties":{"fieldName":{"type":"string","minLength":1},"internalName":{"type":"string"},"displayName":{"type":"string"},"type":{"type":"string","minLength":1},"rules":{"type":"object"}}}}}}`;
var anyOfSchema = String.raw`[{"required":["configuration"]},{"required":["path","requirement"]},{"required":["alias","requirement"]}]`;
var properties2 = [["path", '{"type":"string","description":"Caller-confirmed JSON Pointer to the property to configure in the current definition."}'], ["alias", '{"type":"string","minLength":1,"description":"WorkflowNode only: stable node alias. ContentList resolves to properties.wheres and QueryData resolves to properties.filters."}'], ["mode", '{"type":"string","enum":["auto","create","modify","replace","append","delete"],"description":"Use auto or replace with an empty requirement to clear filters; clear is not a mode."}'], ["requirement", '{"type":["string","object","array"],"description":"Natural language or semantic FilterPlan: operation, conditions, changes, unresolved. Conditions use fieldName/operator/value/formulaRef/pre. A mutation uses operation:update with changes:[{match:{key or left/op/right},set:{value or formulaRef/...}}]; do not put match/set at the plan root. mode=modify pairs with operation=update. Use [] with mode=auto or replace to clear. Omitted or null requirement is invalid; never use mode=clear."}']];
var nonnull3 = (value) => {
  if (value === null)
    throw new NativeFilterNullReferenceError();
  return value;
};
function getNativeDataFilterInputSchema(hashContext, contextKind) {
  if (contextKind === "AppKnowledge")
    return knowledgeSchema;
  const root = nonnull3(NativeJsonDomNode.parse(baseSchema, void 0, {}, hashContext)).asObject();
  root.remove("required");
  root.set("anyOf", NativeJsonDomNode.parse(anyOfSchema, void 0, {}, hashContext));
  const target2 = nonnull3(root.get("properties")).asObject();
  for (const [name, schema] of properties2)
    target2.set(name, NativeJsonDomNode.parse(schema, void 0, {}, hashContext));
  target2.set("source", NativeJsonDomNode.parse(sourceSchema, void 0, {}, hashContext));
  if (contextKind !== "AkAgent") {
    const leafProperties = nonnull3(nonnull3(nonnull3(root.get("$defs")).get("leaf")).get("properties")).asObject();
    leafProperties.remove("aiLabel");
    leafProperties.remove("aiDescription");
  }
  return root.toJsonString();
}

// dist/runtime/native-data-filter-tools.js
var invalidData = (message2) => {
  throw new NativeFilterHostException("System.IO.InvalidDataException", message2);
};
var argument3 = (message2) => {
  throw new NativeJsonValueError("ArgumentException", message2);
};
var nonnull4 = (value) => {
  if (value === null)
    throw new NativeFilterNullReferenceError();
  return value;
};
var matches2 = (error2, types2) => types2.includes(nativeFilterExceptionType(error2) ?? "");
var jsonExceptions = ["JsonException", "JsonReaderException", "Text.Json.JsonException", "Text.Json.JsonReaderException"];
function sourceFieldNames(source2) {
  if (source2.Fields == null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", void 0, "source");
  return new Set(source2.Fields.map((field) => nonnull4(field).FieldName));
}
function resolveNativeWorkflowNodeFilterPath(host, alias) {
  if (host.toolContextKind !== "WorkflowNode")
    argument3("alias is supported only for WorkflowNode filters.");
  alias = trimBuilderWhitespace(alias);
  if (alias.length === 0)
    argument3("Workflow node alias cannot be empty.");
  const reference2 = host.RequiredWorkflowNodeReference(alias), property = reference2.StencilId === "ContentList" ? "wheres" : reference2.StencilId === "QueryData" ? "filters" : argument3(`Workflow node alias '${alias}' has type '${reference2.StencilId}', which has no supported Data Filter target.`), definition = host.GetWorkflowNodeDefinition();
  if (definition === null)
    throw new NativeJsonValueError("InvalidOperationException", "Workflow node graph is not initialized.");
  const root = NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, host.hashContext) ?? invalidData("Workflow node graph definition is invalid."), nodes = root instanceof NativeJsonDomObject && root.get("nodes") instanceof NativeJsonDomArray ? root.get("nodes") : root instanceof NativeJsonDomArray ? root : null, prefix2 = root instanceof NativeJsonDomArray ? "" : "/nodes";
  if (nodes === null)
    invalidData("Workflow node graph must be an object with nodes or an array.");
  const path2 = findNodePath(nodes, prefix2, reference2.Id);
  if (path2 === null)
    throw new NativeJsonValueError("InvalidOperationException", `Workflow node alias '${alias}' does not resolve to an element in the current graph.`);
  return path2 + "/properties/" + property;
}
function findNodePath(nodes, prefix2, id3) {
  for (let index = 0; index < nodes.count; index++) {
    const node = nodes.getAt(index);
    if (!(node instanceof NativeJsonDomObject))
      continue;
    const path2 = prefix2 + "/" + index;
    if (node.get("id")?.getValue("System.String") === id3)
      return path2;
    const children = node.get("children");
    if (children instanceof NativeJsonDomArray) {
      const nested = findNodePath(children, path2 + "/children", id3);
      if (nested !== null)
        return nested;
    }
  }
  return null;
}
var NativeDataFilterConfigureTool = class {
  host;
  constructor(host) {
    this.host = host;
  }
  async execute(configuration2 = null, path2 = null, alias = null, mode = null, requirement = null, source2 = null, signal) {
    const host = this.host, results = host.ToolResults, hasTargetArguments = path2 !== null || alias !== null || requirement !== null || mode !== null;
    if (configuration2 !== null && (alias !== null || requirement !== null))
      return results.Reject("filter_input_conflict", "Use configuration with optional path and mode, or path-or-alias/requirement; never combine configuration with alias or requirement.");
    if (path2 !== null && alias !== null)
      return results.Reject("filter_input_conflict", "Use path or alias, never both.");
    if (alias !== null) {
      try {
        path2 = resolveNativeWorkflowNodeFilterPath(host, alias);
      } catch (error2) {
        if (matches2(error2, ["ArgumentException", "IO.InvalidDataException", "InvalidDataException", "InvalidOperationException"]))
          return results.Reject("filter_target_invalid", nativeFilterExceptionMessage(error2));
        throw error2;
      }
    }
    if (configuration2 === null && (hasTargetArguments || source2 !== null))
      return host.ExecuteFilterRequirementAsync(path2, mode, requirement, source2, signal);
    if (host.toolContextKind === "AppKnowledge")
      return results.Reject("knowledge_filter_path_required", "Use path/requirement from app_knowledge_prepare; legacy control configuration is not a knowledge filter.");
    if (source2 !== null && host.toolContextKind !== "AkAgent")
      return results.Reject("filter_input_conflict", "Use configuration with optional path and mode, or path-or-alias/mode/requirement/source; never combine configuration with requirement or source.");
    mode ??= "replace";
    if (!["auto", "create", "replace", "append"].includes(mode))
      return results.Reject("filter_configuration_mode_invalid", "configuration supports auto, create, replace and append; use requirement with changes for modify or delete.");
    let request = parseNativeDataFilterConfiguration(configuration2);
    if (host.toolContextKind === "AkAgent")
      return this.executeComponent(request, source2, signal);
    let target2;
    try {
      target2 = path2 === null ? await resolveDefaultNativeFilterTarget(host, signal) : await resolveNativeFilterTarget(host, path2, signal);
    } catch (error2) {
      if (matches2(error2, ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"]))
        return results.Reject("filter_target_invalid", nativeFilterExceptionMessage(error2));
      throw error2;
    }
    if (path2 === null && (target2.ListId === null || isBuilderWhitespace(target2.ListId)) && target2.Owner.get("attrs")?.get("listtype")?.getValue("System.String") !== "current" && target2.Type !== "list-layout")
      return results.Reject("filter_source_missing", "Bind a data-source ListID before configuring Data Filters.");
    const controlType = target2.Type, filterPath = path2 ?? getNativeDataFilterTargetPath(target2);
    let current;
    try {
      current = mode === "replace" ? new NativeJsonElement("[]") : new NativeJsonElement(normalizeNativeFilterCurrentElement(target2.Current, host.allocateFilterKeys()).json);
    } catch (error2) {
      if (matches2(error2, ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException", ...jsonExceptions, "InvalidOperationException"]))
        return results.Reject("filter_current_invalid", nativeFilterExceptionMessage(error2));
      throw error2;
    }
    if (mode === "auto")
      mode = current.getArrayLength() === 0 ? "create" : "replace";
    if (mode === "create" && current.getArrayLength() > 0)
      return results.Reject("filter_already_exists", "Filter already exists; specify replace to overwrite it.");
    let fields = null, fieldContracts = null;
    if (target2.IsLookupControlFilter && (request.Filters.length > 0 || current.getArrayLength() > 0)) {
      let metadata2 = null;
      if (target2.ListId !== null && host.dataLists !== void 0) {
        try {
          metadata2 = await host.dataLists.getDataListMetadataAsync(target2.ListId, signal);
        } catch (error2) {
          if (nativeFilterExceptionType(error2) !== "NotSupportedException")
            throw error2;
        }
      }
      if (metadata2 === null || metadata2.ListId !== target2.ListId)
        return results.Reject("filter_field_metadata_required", `Cannot verify fields for the bound list '${target2.ListId ?? ""}'.`);
      fields = metadata2.Fields;
      try {
        const resolve9 = (leaf) => {
          const name = resolveNativeLookupFieldName(fields, leaf.Field);
          if (name === null)
            throw new NativeFilterClarificationError(`Field '${leaf.Field}' is missing or ambiguous in the bound list '${metadata2.ListId ?? ""}'.`);
          return { ...leaf, Field: name };
        };
        request = { ...request, Filters: request.Filters.map((node) => node.Kind === "Group" ? { ...node, Conditions: node.Conditions.map(resolve9) } : resolve9(node)) };
        if (mode === "append" && current.getArrayLength() > 0)
          current = normalizeNativeLookupFilterFields(current, fields, host.hashContext, true, metadata2.ListId);
      } catch (error2) {
        if (error2 instanceof NativeFilterClarificationError)
          return results.Reject("filter_metadata_needs_clarification", nativeFilterExceptionMessage(error2));
        throw error2;
      }
      fieldContracts = await loadNativeFilterMetadata(host, metadata2.ListId, fields, { AppId: metadata2.AppId, ListSetId: metadata2.ListSetId }, signal);
    } else if (!target2.IsLookupControlFilter)
      fieldContracts = await loadNativeFilterMetadataForList(host, target2.ListId, signal);
    const formulas = [];
    let filters = buildNativeDataFilterConfiguration(request.Filters, request.Logic, controlType, 0, formulas, host.hashContext, () => host.NewGuid());
    if (formulas.length === 0) {
      if (mode === "append") {
        const combined = nonnull4(NativeJsonDomNode.parse(current.getRawText(), void 0, {}, host.hashContext)).asArray();
        for (const filter of filters)
          combined.add(nonnull4(filter).deepClone());
        filters = combined;
      }
      let resolved;
      try {
        resolved = new NativeJsonElement(resolveNativeFilterMetadata(new NativeJsonElement(filters.toJsonString()), fieldContracts, current, host.hashContext));
        validateNativeFilterOutputRawSchema(resolved, host.outputSchema, fields, host.dateEnvironment);
      } catch (error2) {
        if (error2 instanceof NativeFilterClarificationError)
          return results.Reject("filter_metadata_needs_clarification", nativeFilterExceptionMessage(error2));
        if (matches2(error2, ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"]))
          return results.Reject("filter_configuration_invalid", nativeFilterExceptionMessage(error2));
        throw error2;
      }
      target2.set(resolved);
      await host.setDefinitionAsync(new NativeJsonElement(target2.Root.toJsonString("context")), signal);
      return results.Ok({ configured: true, controlType, filterCount: filters.count, formulasApplied: 0 });
    }
    const conditions = new NativeJsonDomArray(request.Filters.map((node, index) => nativeDataFilterPlanningInput(node, index === 0 ? "and" : request.Logic, host.hashContext)), void 0, host.hashContext), payloadType = { kind: "object", name: "FilterConfigurationPlanningInput", members: [
      { name: "mode", type: { kind: "string" } },
      { name: "currentFilter", type: { kind: "json-element" } },
      { name: "controlType", type: { kind: "string" } },
      { name: "requirement", type: { kind: "object", name: "FilterConfigurationPlanningRequirement", members: [{ name: "operation", type: { kind: "string" } }, { name: "conditions", type: { kind: "json-element" } }] } },
      { name: "legacy", type: { kind: "boolean" } },
      { name: "fieldMetadata", type: { kind: "array", element: nativeDataListMetadataJsonTypes.DataListFieldMetadata } },
      { name: "fieldContracts", type: { kind: "array", element: nativeFilterFieldContractJsonType } }
    ] }, payload = { mode, currentFilter: current, controlType, requirement: { operation: mode, conditions: new NativeJsonElement(conditions.toJsonString(nativeFilterJsonOptions)) }, legacy: !target2.IsLookupControlFilter, fieldMetadata: fields, fieldContracts }, sequence2 = await host.createChildAgentSequenceAsync([nativeChildAgentRequest({ AgentType: "FilterPlanningAgent", UserMessage: serializeNativeJson(payload, payloadType, nativeFilterJsonOptions), DisplayTitle: "Plan data filter formulas" })], signal), state2 = { Kind: "filter-plan", Path: filterPath, Mode: mode, ControlType: controlType, CurrentFilter: current, Fields: fields === null ? null : [...fields], Legacy: !target2.IsLookupControlFilter, FieldContracts: fieldContracts, BoundListId: target2.IsLookupControlFilter ? target2.ListId : null };
    return results.WaitForChildAgents(sequence2, state2);
  }
  async executeComponent(request, source2, signal) {
    const host = this.host, results = host.ToolResults;
    if (source2 === null)
      return results.Reject("agent_component_filter_source_required", "Query Items filter generation requires source metadata for the exact selected list.");
    const fields = sourceFieldNames(source2), unknownFields = [...new Set([...getNativeDataFilterRequestedFields(request.Filters)].filter((field) => !fields.has(field)))];
    if (unknownFields.length > 0)
      return results.Reject("agent_component_filter_field_unknown", "Query Items filters must use FieldName values from the selected list metadata.", { ListId: source2.ListId, unknownFields });
    const formulas = [];
    let filters = buildNativeDataFilterConfiguration(request.Filters, request.Logic, "data-list", 0, formulas, host.hashContext, () => host.NewGuid(), true);
    const contracts = await loadNativeFilterMetadata(host, source2.ListId, nativeFilterSourceFields(source2), null, signal);
    if (formulas.length > 0) {
      const inputs = host.GetAgentInputVariables(), children = await host.createChildAgentSequenceAsync(formulas.map((formula) => nativeChildAgentRequest({
        AgentType: "WorkflowFormulaAgent",
        UserMessage: formula.Requirement,
        DisplayTitle: "Build Query Items filter value",
        TargetObjectKey: formula.Key,
        AdditionalContextFrames: [host.CreateAgentFilterFormulaFrame(source2, inputs, formula.Field, formula.Operator)]
      })), signal), state2 = { ControlType: "data-list", Filters: filters, Formulas: formulas, ComponentSource: source2, ComponentRunIds: children.ChildRunIds, FieldContracts: contracts };
      return results.WaitForChildAgents(children, state2);
    }
    try {
      filters = nonnull4(NativeJsonDomNode.parse(resolveNativeFilterMetadata(new NativeJsonElement(filters.toJsonString()), contracts, void 0, host.hashContext), void 0, {}, host.hashContext)).asArray();
    } catch (error2) {
      if (error2 instanceof NativeFilterClarificationError)
        return results.Reject("filter_metadata_needs_clarification", nativeFilterExceptionMessage(error2));
      throw error2;
    }
    host.ValidateAgentQueryItemsFilter(filters, fields);
    return results.Ok({ listId: source2.ListId, filters });
  }
  async resume(continuationState, children, signal) {
    const host = this.host, results = host.ToolResults;
    if (continuationState.tryGetProperty("kind") !== void 0 || continuationState.tryGetProperty("Kind") !== void 0)
      return host.ResumeFilterRequirementAsync(continuationState, children, signal);
    const state2 = host.ReadLegacyContinuation(continuationState) ?? invalidData("Data filter continuation state is invalid.");
    const formulas = nonnull4(state2.Formulas);
    if (children.length !== formulas.length)
      return results.Reject("data_filter_formula_result_count_invalid", "Data filter formula configuration did not return every expected Formula result.");
    let filters = nonnull4(state2.Filters).deepClone().asArray();
    for (let index = 0; index < formulas.length; index++) {
      const formula = formulas[index], child3 = children[index];
      if (!child3.IsSuccessful || child3.Artifact === null)
        return results.Reject("data_filter_formula_agent_failed", child3.ErrorMessage ?? "WorkflowFormulaAgent did not produce a Data Filter formula.", { key: nonnull4(formula).Key, childRunId: child3.Task.RunId, ErrorCode: child3.ErrorCode });
      const artifact = child3.Artifact;
      if (artifact.ArtifactType !== "workflow-formula-expression")
        return results.Reject("data_filter_formula_artifact_invalid", "Data Filter formula must be a workflow-formula-expression Artifact.", { key: nonnull4(formula).Key });
      if (state2.ComponentSource !== null && (state2.ComponentRunIds === null || state2.ComponentRunIds.length !== formulas.length || child3.Task.RunId !== state2.ComponentRunIds[index] || artifact.RunId !== child3.Task.RunId || artifact.SchemaVersion !== "1.0"))
        return results.Reject("data_filter_formula_artifact_invalid", "Formula result does not match its filter target or execution identity.");
      let expression;
      try {
        expression = NativeJsonDomNode.parse(artifact.Content, void 0, {}, host.hashContext);
      } catch (error2) {
        if (matches2(error2, jsonExceptions))
          return results.Reject("data_filter_formula_artifact_invalid", "Formula Artifact must contain a token array.");
        throw error2;
      }
      if (!(expression instanceof NativeJsonDomArray) || expression.count === 0)
        return results.Reject("data_filter_formula_artifact_invalid", "Formula Artifact must contain a non-empty token array.");
      const key2 = nonnull4(formula).Key, leaf = findNativeDataFilterLeafByKey(filters, key2) ?? invalidData(`Data Filter leaf '${key2}' no longer exists.`);
      leaf.set("right", expression);
      leaf.set("showCus", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean, void 0, host.hashContext));
    }
    if (state2.ComponentSource !== null) {
      try {
        filters = nonnull4(NativeJsonDomNode.parse(resolveNativeFilterMetadata(new NativeJsonElement(filters.toJsonString()), state2.FieldContracts, void 0, host.hashContext), void 0, {}, host.hashContext)).asArray();
        host.ValidateAgentQueryItemsFilter(filters, new Set(nativeFilterSourceFields(state2.ComponentSource).map((field) => field.FieldName)));
      } catch (error2) {
        if (error2 instanceof NativeFilterClarificationError || matches2(error2, ["InvalidOperationException"]))
          return results.Reject("agent_component_filter_invalid", nativeFilterExceptionMessage(error2));
        throw error2;
      }
      return results.Ok({ listId: state2.ComponentSource.ListId, filters });
    }
    const control = host.GetCurrentControlDefinition(), actualControlType = readNativeDataFilterControlString(control, "type");
    if (actualControlType !== state2.ControlType)
      invalidData("The Data Filter control type changed before Formula results were applied.");
    ensureNativeDataFilterDataSource(control, actualControlType);
    validateNativeFilterOutputRawSchema(new NativeJsonElement(filters.toJsonString()), host.outputSchema, null, host.dateEnvironment);
    applyNativeDataFilterControl(control, actualControlType, filters);
    await host.setDefinitionAsync(new NativeJsonElement(control.toJsonString("context")), signal);
    return results.Ok({ configured: true, controlType: actualControlType, filterCount: filters.count, formulasApplied: formulas.length });
  }
};

// dist/runtime/native-formula-catalog.js
async function tryGetNativeFormulaCatalogJson(context, path2, signal) {
  const document = await context.ResourceCatalog.GetAsync(path2, context.AllowedResourceScopes, signal);
  return document === null ? null : new NativeJsonElement(document.Content).clone();
}
async function getNativeFormulaCatalogJson(context, path2, signal) {
  const result = await tryGetNativeFormulaCatalogJson(context, path2, signal);
  if (result === null)
    throw new NativeChildRuntimeError("InvalidOperationException", `Formula resource '${path2}' is unavailable.`);
  return result;
}

// dist/runtime/native-form-context.js
var ns2 = "Akmii.AIBuilder.Engine.Context.";
var element2 = { kind: "json-element" };
var optionalElement = { kind: "json-element", nullable: true };
var string4 = { kind: "string" };
var hashDictionary = { kind: "dictionary", value: string4, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" };
var formulaDictionary = { kind: "dictionary", value: nativeControlFormulaArtifactJsonType, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" };
var requirementsType = (name, reserved) => ({ kind: "object", name: ns2 + name, constructorParameters: true, members: [
  { name: "FormIntent", type: element2 },
  // Preserve nested Scope/Frame deserialization through the unique SDK metadata.
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] }, constructorParameter: false },
  ...reserved ? [{ name: "ReservedFormId", type: string4, constructorParameter: false }] : []
] });
var stateType = (name, formulas) => ({ kind: "object", name: ns2 + name, members: [
  { name: "Definition", type: optionalElement },
  { name: "AppliedChildArtifacts", type: hashDictionary, defaultValue: /* @__PURE__ */ new Map() },
  ...formulas ? [{ name: "PendingFormulaArtifacts", type: formulaDictionary, defaultValue: /* @__PURE__ */ new Map() }] : []
] });
var workflowStateType = stateType("WorkflowFormAgentState", false);
var listStateType = stateType("ListFormAgentState", true);
var NativeWorkflowFormAgentRequirements = class {
  FormIntent;
  ContextScope;
  ReservedFormId;
  constructor(FormIntent, ContextScope = emptyNativeContextScope, ReservedFormId = null) {
    this.FormIntent = FormIntent;
    this.ContextScope = ContextScope;
    this.ReservedFormId = ReservedFormId;
  }
};
var NativeListFormAgentRequirements = class {
  FormIntent;
  ContextScope;
  constructor(FormIntent, ContextScope = emptyNativeContextScope) {
    this.FormIntent = FormIntent;
    this.ContextScope = ContextScope;
  }
};
var NativeWorkflowFormAgentState = class _NativeWorkflowFormAgentState {
  Definition;
  AppliedChildArtifacts;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary(string4) : values.AppliedChildArtifacts;
  }
  WithDefinition(definition) {
    return new _NativeWorkflowFormAgentState({ ...this, Definition: definition });
  }
};
var NativeListFormAgentState = class _NativeListFormAgentState {
  Definition;
  AppliedChildArtifacts;
  PendingFormulaArtifacts;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary(string4) : values.AppliedChildArtifacts;
    this.PendingFormulaArtifacts = values.PendingFormulaArtifacts === void 0 ? new NativeJsonDictionary(nativeControlFormulaArtifactJsonType) : values.PendingFormulaArtifacts;
  }
  WithDefinition(definition) {
    return new _NativeListFormAgentState({ ...this, Definition: definition.clone() });
  }
};
function createNativeWorkflowFormRequirementsType() {
  const type3 = requirementsType("WorkflowFormAgentRequirements", true);
  return {
    name: "WorkflowFormAgentRequirements",
    is: (value) => value instanceof NativeWorkflowFormAgentRequirements,
    scopedRequirements: (value) => value,
    serialize: (value) => serializeNativeJson({ FormIntent: value.FormIntent, ContextScope: value.ContextScope, ReservedFormId: value.ReservedFormId }, type3, "context"),
    deserialize(json25) {
      const value = deserializeNativeJson(json25, type3, "context");
      return value === null ? null : new NativeWorkflowFormAgentRequirements(value.FormIntent, value.ContextScope, value.ReservedFormId);
    }
  };
}
function createNativeListFormRequirementsType() {
  const type3 = requirementsType("ListFormAgentRequirements", false);
  return {
    name: "ListFormAgentRequirements",
    is: (value) => value instanceof NativeListFormAgentRequirements,
    scopedRequirements: (value) => value,
    serialize: (value) => serializeNativeJson({ FormIntent: value.FormIntent, ContextScope: value.ContextScope }, type3, "context"),
    deserialize(json25) {
      const value = deserializeNativeJson(json25, type3, "context");
      return value === null ? null : new NativeListFormAgentRequirements(value.FormIntent, value.ContextScope);
    }
  };
}
var nativeWorkflowFormStateType = {
  name: "WorkflowFormAgentState",
  is: (value) => value instanceof NativeWorkflowFormAgentState,
  serialize: (value) => serializeNativeJson({ Definition: value.Definition, AppliedChildArtifacts: value.AppliedChildArtifacts }, workflowStateType, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, workflowStateType, "context");
    return value === null ? null : new NativeWorkflowFormAgentState(value);
  }
};
var nativeListFormStateType = {
  name: "ListFormAgentState",
  is: (value) => value instanceof NativeListFormAgentState,
  serialize: (value) => serializeNativeJson({
    Definition: value.Definition,
    AppliedChildArtifacts: value.AppliedChildArtifacts,
    PendingFormulaArtifacts: value.PendingFormulaArtifacts
  }, listStateType, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, listStateType, "context");
    return value === null ? null : new NativeListFormAgentState(value);
  }
};
function createNativeWorkflowFormContextType(bindings) {
  return {
    name: "WorkflowFormAgentContext",
    is: (value) => value instanceof NativeWorkflowFormAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}
function createNativeListFormContextType(bindings) {
  return {
    name: "ListFormAgentContext",
    is: (value) => value instanceof NativeListFormAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}
var NativeWorkflowFormAgentContext = class _NativeWorkflowFormAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.form";
  AgentType = "WorkflowFormAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, createNativeWorkflowFormRequirementsType(), nativeWorkflowFormStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  static CreateRegistration(bindings) {
    return NativeAgentContextRegistrationRuntime.Create("WorkflowFormAgent", (execution, requirements2, state2) => new _NativeWorkflowFormAgentContext(execution, requirements2, state2, bindings), NativeWorkflowFormAgentState, {
      requirementsType: createNativeWorkflowFormRequirementsType(),
      stateType: nativeWorkflowFormStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeWorkflowFormAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    const designer = bindings.DesignerContextType.is(creation2.ParentContext);
    const intent = designer ? new NativeJsonElement(creation2.Task.TaskInput) : resolveNativeWorkflowDelegatedIntent(creation2);
    let requirements2 = this.CreateRequirements(intent, appendNativeContextFrames(bindings.Workflow.InheritScope(creation2), creation2.AdditionalContextFrames), creation2.TargetObjectKey);
    if (designer && intent.tryGetProperty("operation")?.getString() === "create") {
      const reservedId = creation2.TargetObjectKey ?? nativeExecutionStateError("Designer Form creation requires a reserved target identity.");
      if (isBuilderWhitespace(reservedId) || intent.tryGetProperty("id")?.getString() !== reservedId)
        nativeExecutionStateError("Designer Form creation intent must match the reserved target identity.");
      requirements2 = new NativeWorkflowFormAgentRequirements(requirements2.FormIntent, requirements2.ContextScope, reservedId);
    }
    return requirements2;
  }
  static CreateRootRequirements(workflow, intent, bindings) {
    return this.CreateRequirements(intent, bindings.CreateRootWorkflowScope(workflow));
  }
  static CreateRequirements(intent, parentScope, targetObjectKey = null) {
    const value = tryCreateNativeWorkflowFormContextFrame(intent), frame2 = createNativeContextFrame(this.FrameKind, value === null ? targetObjectKey : value.Id);
    return new NativeWorkflowFormAgentRequirements(intent, replaceOrAppendNativeContextFrame(parentScope, value === null ? frame2 : { ...frame2, Data: new NativeJsonElement(writeNativeWorkflowFormContextFrame(value), { maxDepth: 224 }) }));
  }
  static GetRequiredFrame(scope2) {
    nativeChildNotNull(scope2, "scope");
    const frame2 = lastFrame(scope2, this.FrameKind);
    return (frame2?.Data === null || frame2 === void 0 ? null : readNativeWorkflowFormContextFrame(frame2.Data.getRawText())) ?? nativeExecutionStateError("Workflow Form Context Scope must contain a typed form Frame.");
  }
};
function lastFrame(scope2, kind2) {
  const frames3 = scopeFrames(scope2);
  for (let index = frames3.length - 1; index >= 0; index--) {
    const frame2 = frames3[index];
    if (frameKind2(frame2) === kind2)
      return frame2;
  }
  return void 0;
}
function scopeFrames(scope2) {
  if (scope2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  nativeChildNotNull(scope2.Frames, "source");
  return scope2.Frames;
}
function frameKind2(frame2) {
  if (frame2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return frame2.Kind;
}
function listInput(input2) {
  if (isBuilderWhitespace(input2))
    return new NativeJsonElement("{}");
  try {
    return new NativeJsonElement(input2).clone();
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    const wrapped = new NativeChildRuntimeError("ArgumentException", "ListFormAgent task input must be valid JSON.");
    Object.defineProperty(wrapped, "cause", { value: error2 });
    throw wrapped;
  }
}
function optionalString(source2, name) {
  const property = source2.valueKind === "Object" ? source2.tryGetProperty(name) : void 0;
  const text26 = property?.valueKind === "String" ? property.getString() : null;
  return text26 === null || isBuilderWhitespace(text26) ? null : trimBuilderWhitespace(text26);
}
function idReferences(definition, name) {
  const values = definition?.valueKind === "Object" ? definition.tryGetProperty(name) : void 0;
  if (values?.valueKind !== "Array")
    return [];
  const references = [];
  for (const value of values.enumerateArray()) {
    const id3 = value.valueKind === "Object" ? value.tryGetProperty("id") : void 0;
    if (id3?.valueKind === "String" && !isBuilderWhitespace(id3.getString()))
      references.push({ Id: id3.getString() });
  }
  return references;
}
function actions2(definition) {
  const values = definition?.valueKind === "Object" ? definition.tryGetProperty("actions") : void 0;
  if (values?.valueKind !== "Array")
    return [];
  const result = [];
  for (const value of values.enumerateArray()) {
    const id3 = optionalString(value, "id");
    if (id3 === null)
      continue;
    const name = optionalString(value, "name");
    if (name !== null)
      result.push({ Id: id3, Name: name });
  }
  return result;
}
function isNativeListFormUpdate(agentType, intent) {
  const operation4 = intent.valueKind === "Object" ? intent.tryGetProperty("operation") : void 0;
  return agentType === "ListFormAgent" && operation4?.valueKind === "String" && trimBuilderWhitespace(operation4.getString() ?? "") === "update";
}
var NativeListFormAgentContext = class _NativeListFormAgentContext extends NativeAgentContextRuntime {
  Bindings;
  AgentType;
  static FrameKind = "datalist.form";
  constructor(execution, requirements2, state2, Bindings, AgentType = "ListFormAgent") {
    super(execution, requirements2, state2, createNativeListFormRequirementsType(), nativeListFormStateType, Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
    this.AgentType = AgentType;
  }
  get Variables() {
    return { TempVars: idReferences(this.State.Definition, "tempVars"), Filter: idReferences(this.State.Definition, "filterVars") };
  }
  get Actions() {
    return actions2(this.State.Definition);
  }
  BuildModelInstructions(snapshot) {
    const instructions = super.BuildModelInstructions(snapshot);
    if (!isNativeListFormUpdate(this.AgentType, this.Requirements.FormIntent))
      return instructions;
    let root = this.State.Definition;
    if (root?.valueKind === "Object") {
      const wrapped = root.tryGetProperty("formDef");
      const lower = root.tryGetProperty("formdef");
      if (wrapped?.valueKind === "Object")
        root = wrapped;
      else if (lower?.valueKind === "Object")
        root = lower;
    }
    const children = root?.valueKind === "Object" ? root.tryGetProperty("children") : void 0;
    const suffix = children?.valueKind !== "Array" ? "unavailable (no loaded children array). Do not initialize or overwrite the target Form." : [...children.enumerateArray()].length === 0 ? "loaded and empty. The target Form exists and has no controls to move." : "loaded with existing controls.";
    return instructions + "\n\nCurrent Form layout: " + suffix;
  }
  static CreateRegistration(bindings, agentType = "ListFormAgent") {
    return NativeAgentContextRegistrationRuntime.Create(agentType, (execution, requirements2, state2) => new _NativeListFormAgentContext(execution, requirements2, state2, bindings, agentType), NativeListFormAgentState, {
      requirementsType: createNativeListFormRequirementsType(),
      stateType: nativeListFormStateType,
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      rootRequirementsFactory: (task) => this.CreateRootRequirements(task),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      stateContextIs: (context) => context instanceof _NativeListFormAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreatePublicFormRegistration(bindings) {
    return this.CreateRegistration(bindings, "PublicFormFormAgent");
  }
  static CreateRootRequirements(task) {
    const source2 = listInput(task.TaskInput), supplied = source2.tryGetProperty("intent");
    const intent = supplied?.valueKind === "Object" ? supplied.clone() : source2.clone();
    const frames3 = source2.tryGetProperty("Frames") ?? source2.tryGetProperty("contextFrames");
    if (frames3 === void 0)
      return new NativeListFormAgentRequirements(intent);
    if (frames3.valueKind !== "Array")
      throw new NativeChildRuntimeError("ArgumentException", "ListFormAgent contextFrames must be an array.");
    const values = [...frames3.enumerateArray()].map((frame2) => readNativeContextFrame(frame2.getRawText()) ?? (() => {
      throw new NativeChildRuntimeError("ArgumentException", "ListFormAgent context frame is invalid.");
    })());
    return new NativeListFormAgentRequirements(intent, { Frames: values });
  }
  static CreateChildRequirements(creation2, bindings) {
    const taskIntent = listInput(creation2.Task.TaskInput), operation4 = taskIntent.valueKind === "Object" ? taskIntent.tryGetProperty("operation") : void 0;
    const intent = operation4?.valueKind === "String" ? taskIntent : creation2.PlanDetails !== null && creation2.TaskKey !== null && !isBuilderWhitespace(creation2.TaskKey) ? creation2.PlanDetails.clone() : taskIntent;
    const scoped = bindings.ScopedRequirements(creation2.ParentContext.RequirementsObject);
    let scope2 = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
    if (bindings.List.ContextType.is(creation2.ParentContext))
      scope2 = bindings.List.InheritScope(creation2);
    else if (bindings.PortalContextType.is(creation2.ParentContext)) {
      const user = bindings.GetPortalUser(creation2.ParentContext);
      if (user?.List == null)
        nativeExecutionStateError("PortalUser must be initialized before form delegation.");
      scope2 = replaceOrAppendNativeContextFrame(scope2, bindings.CreatePortalUserListFrame({ ListInfo: user.List, Fields: user.Fields, Layouts: user.Layouts, Forms: user.Forms }));
    } else if (creation2.ParentContext instanceof _NativeListFormAgentContext)
      scope2 = creation2.ParentContext.CreateCurrentFrame(scope2);
    if (scopeFrames(scope2).every((frame2) => frameKind2(frame2) !== "datalist"))
      nativeExecutionStateError("ListFormAgent must inherit a datalist Context Frame.");
    return new NativeListFormAgentRequirements(intent, appendNativeContextFrames(scope2, creation2.AdditionalContextFrames));
  }
  CreateCurrentFrame(scope2) {
    const formId = lastFrame(this.Requirements.ContextScope, _NativeListFormAgentContext.FrameKind)?.ObjectKey ?? optionalString(this.Requirements.FormIntent, "formId");
    const frame2 = createNativeContextFrame(_NativeListFormAgentContext.FrameKind, formId);
    return this.AddOrReplaceCurrentFrame(scope2, { ...frame2, Data: new NativeJsonElement(this.Bindings.ListFormFrameType.serialize({ Variables: this.Variables, Actions: this.Actions }), { maxDepth: 224 }) });
  }
  static CreateFrameForDefinition(formId, definition, bindings) {
    const frame2 = createNativeContextFrame(this.FrameKind, formId);
    return { ...frame2, Data: new NativeJsonElement(bindings.ListFormFrameType.serialize({ Variables: { TempVars: idReferences(definition, "tempVars"), Filter: idReferences(definition, "filterVars") }, Actions: actions2(definition) }), { maxDepth: 224 }) };
  }
  AddOrReplaceCurrentFrame(scope2, frame2) {
    const frames3 = [...scopeFrames(scope2)];
    const index = frames3.findIndex((value) => frameKind2(value) === _NativeListFormAgentContext.FrameKind);
    if (index < 0)
      return appendNativeContextFrame(scope2, frame2);
    frames3[index] = frame2;
    return { ...scope2, Frames: frames3 };
  }
  static GetRequiredFrame(scope2, bindings) {
    nativeChildNotNull(scope2, "scope");
    const frame2 = lastFrame(scope2, this.FrameKind);
    return (frame2?.Data === null || frame2 === void 0 ? null : bindings.ListFormFrameType.deserialize(frame2.Data.getRawText())) ?? nativeExecutionStateError("Data List Form Context Scope must contain a typed datalist.form Frame.");
  }
  static GetRequiredDataList(scope2, bindings) {
    return bindings.GetRequiredDataList(scope2);
  }
};

// dist/runtime/native-sample-json-id-regenerator.js
import { randomUUID as randomUUID21 } from "node:crypto";
var NativeSampleJsonIdRegenerator = class {
  static CreateId() {
    return randomUUID21();
  }
  static RegenerateIds(sample) {
    if (sample instanceof NativeJsonDomObject) {
      if (sample.containsKey("id") && !sample.containsKey("exprType"))
        sample.set("id", NativeJsonDomValue.create(this.CreateId(), nativeJsonDomTypes.string));
      for (const [, value] of [...sample])
        this.RegenerateIds(value);
    } else if (sample instanceof NativeJsonDomArray) {
      for (const child3 of sample)
        this.RegenerateIds(child3);
    }
  }
  static RegenerateControlIds(control) {
    if (control instanceof NativeJsonDomArray) {
      for (const child3 of control)
        this.RegenerateControlIds(child3);
      return;
    }
    if (!(control instanceof NativeJsonDomObject))
      return;
    control.set("id", NativeJsonDomValue.create(this.CreateId(), nativeJsonDomTypes.string));
    const children = control.get("children");
    if (children instanceof NativeJsonDomArray)
      for (const child3 of children)
        this.RegenerateControlIds(child3);
  }
};
function regenerateNativeReservedFormIds(form, reservedId) {
  const ids = new NativeJsonDictionary({ kind: "string" });
  const stringValue2 = (node) => node instanceof NativeJsonDomValue ? node.tryGetValue(nativeJsonDomTypes.string) : null;
  function collect(node) {
    if (node instanceof NativeJsonDomObject) {
      const value = stringValue2(node.get("id"));
      if (value?.success)
        ids.tryAdd(value.value, NativeSampleJsonIdRegenerator.CreateId());
      for (const [, child3] of node)
        collect(child3);
    } else if (node instanceof NativeJsonDomArray)
      for (const child3 of node)
        collect(child3);
  }
  function rewrite(node) {
    if (node instanceof NativeJsonDomObject) {
      for (const [key2, child3] of [...node]) {
        const value = stringValue2(child3), replacement = value?.success ? ids.tryGetValue(value.value) : null;
        if (replacement?.found)
          node.set(key2, NativeJsonDomValue.create(replacement.value, nativeJsonDomTypes.string));
        else
          rewrite(child3);
      }
    } else if (node instanceof NativeJsonDomArray) {
      for (let index = 0; index < node.count; index++) {
        const child3 = node.getAt(index), value = stringValue2(child3), replacement = value?.success ? ids.tryGetValue(value.value) : null;
        if (replacement?.found)
          node.setAt(index, NativeJsonDomValue.create(replacement.value, nativeJsonDomTypes.string));
        else
          rewrite(child3);
      }
    }
  }
  collect(form);
  const original = stringValue2(form.get("id"));
  if (original?.success)
    ids.set(original.value, reservedId);
  rewrite(form);
  form.set("id", NativeJsonDomValue.create(reservedId, nativeJsonDomTypes.string));
}

// dist/runtime/native-datalist-form-support.js
function invalidData2(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var PlacementError = class extends NativeChildRuntimeError {
  hint;
  retryable = true;
  constructor(message2, hint) {
    super("InvalidOperationException", message2, "tool_operation_invalid");
    this.hint = hint;
  }
};
function invalidOperation2(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function nullReference4() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var string5 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var boolean3 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.boolean);
var int323 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.int32);
var NativeDataListFormSupport = class _NativeDataListFormSupport {
  Bindings;
  static FormSchemaPath = "schemas/datalist/form/schema.json";
  static FormSamplePath = "samples/datalist/form/default.json";
  static PublicFormSamplePath = "samples/datalist/publicform/form/default.json";
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Read() {
    const context = this.Bindings.AgentContext.GetRequired(this.Bindings.ContextType);
    const state2 = context.State.Definition ?? invalidOperation2("Data List Form must be initialized before this operation.");
    const value = readNativeFormDefinition(state2, "Data List Form", this.Bindings.JsonDomHashContext);
    return { Definition: value.Definition, Roots: value.Controls };
  }
  SaveAsync(definition, cancellationToken) {
    return this.Bindings.AgentContext.UpdateStateAsync(this.Bindings.ContextType, (current) => new NativeListFormAgentState({ ...current.State, Definition: this.Bindings.SerializeDefaultNodeToElement(definition) }), cancellationToken);
  }
  static Find(definition, controlId) {
    const location = findNativeFormControlLocation(definition, controlId);
    return location === void 0 ? null : nativeFormDomNode(location.control).asObject();
  }
  static ReadId(control) {
    if (control === null)
      nullReference4();
    const id3 = readNativeDataListFormOptionalString(control, "id");
    return id3 !== null && !isBuilderWhitespace(id3) ? id3 : invalidData2("Data List Form controls must contain a non-empty id.");
  }
  static Summarize = summarizeNativeDataListForm;
  static ResolveField = resolveNativeDataListFormField;
  ConvertFieldToControl(field) {
    if (field === null)
      nullReference4();
    const rules = parseNativeDataListFormRules(field.Rules, this.Bindings.JsonDomHashContext);
    if (field.Type === "autonumber")
      rules.remove("required");
    const control = new NativeJsonDomObject(void 0, void 0, this.Bindings.JsonDomHashContext);
    control.set("id", string5(NativeSampleJsonIdRegenerator.CreateId()));
    control.set("binding", string5(field.FieldName));
    control.set("type", string5(field.Type));
    control.set("label", string5(field.DisplayName));
    control.set("readonly", boolean3(rules.get("readonly")?.getValue(nativeJsonDomTypes.boolean) ?? false));
    control.set("attrs", rules.deepClone());
    control.set("fieldID", string5(field.FieldId));
    control.set("isFilter", boolean3(field.IsFilter));
    control.set("isUnique", boolean3(field.IsUnique));
    control.set("isSystem", boolean3(field.IsSystem));
    control.set("status", int323(field.Status));
    applyNativeFormControlPresentationDefaults(control, readNativeDataListFormOptionalString(rules, "placeholder"), "field_" + (field.FieldName ?? ""));
    if (["textarea", "richtext", "list", "collection", "comments", "kanban", "gantt", "table-v2"].includes(field.Type ?? ""))
      setNativeFormControlOneRow(control);
    if (field.DefaultValue !== null && field.DefaultValue.valueKind !== "Null" && field.DefaultValue.valueKind !== "Undefined")
      control.set("value", NativeJsonDomNode.parse(field.DefaultValue.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext));
    if (field.Type === "list")
      this.AddSublistDefaults(control, rules);
    return control;
  }
  ConvertFieldToWorkflowFormControl(field) {
    return convertNativeDataListFieldToWorkflowFormControl(field, () => NativeSampleJsonIdRegenerator.CreateId(), this.Bindings.JsonDomHashContext);
  }
  static InsertControls(definition, roots, sourceControls, parentControlId, beforeControlId, afterControlId) {
    if (beforeControlId !== null && afterControlId !== null)
      throw new NativeChildRuntimeError("ArgumentException", "Provide at most one insertion anchor.");
    let target2 = roots;
    if (parentControlId !== null && !isBuilderWhitespace(parentControlId)) {
      const parent = this.Find(definition, trimBuilderWhitespace(parentControlId));
      if (!parent)
        throw new PlacementError(`Data List Form parent control '${parentControlId}' was not found.`, listFormPlacementHint(true));
      const children = parent.get("children");
      target2 = children instanceof NativeJsonDomArray ? children : new NativeJsonDomArray();
      parent.set("children", target2);
    }
    let insertionIndex = target2.count;
    const anchorId = beforeControlId ?? afterControlId;
    if (anchorId !== null && !isBuilderWhitespace(anchorId)) {
      let anchorIndex = -1;
      for (let index = 0; index < target2.count; index++) {
        const item = target2.getAt(index);
        if (item instanceof NativeJsonDomObject && readNativeDataListFormOptionalString(item, "id") === trimBuilderWhitespace(anchorId)) {
          anchorIndex = index;
          break;
        }
      }
      if (anchorIndex < 0) {
        const location = findNativeFormControlLocation(definition, trimBuilderWhitespace(anchorId));
        const owner = location?.parent && nativeFormDomNode(location.parent);
        const ownerId = owner instanceof NativeJsonDomObject && owner !== resolveNativeFormRoot(definition) ? readNativeDataListFormOptionalString(owner, "id") : null;
        throw new PlacementError(`Data List Form insertion anchor '${anchorId}' was not found under the target parent.`, listFormPlacementHint(false, ownerId));
      }
      insertionIndex = beforeControlId !== null ? anchorIndex : anchorIndex + 1;
    }
    const added = [];
    if (sourceControls === null)
      nullReference4();
    for (const control of sourceControls) {
      const owners = [];
      nativeFormTraverse(nativeFormDomView(control), (item) => {
        const owner = nativeFormDomNode(item).asObject(), oldId = readNativeDataListFormOptionalString(owner, "id");
        if (oldId !== null && owner.get("attrs")?.get("list-fields") instanceof NativeJsonDomArray)
          owners.push({ Control: owner, Id: oldId });
        return { action: NativeFormTreeVisitAction.Continue };
      });
      NativeSampleJsonIdRegenerator.RegenerateControlIds(control);
      const id3 = this.ReadId(control);
      for (const owner of owners) {
        const fields = owner.Control.get("attrs").get("list-fields").asArray();
        for (const field of fields) {
          if (!(field instanceof NativeJsonDomObject))
            continue;
          const attrs = field.get("control")?.get("attrs");
          if (attrs instanceof NativeJsonDomObject && readNativeDataListFormOptionalString(attrs, "list_control_id") === owner.Id)
            attrs.set("list_control_id", string5(this.ReadId(owner.Control)));
        }
      }
      target2.insert(insertionIndex++, control);
      added.push(id3);
    }
    return added;
  }
  AddSublistDefaults(control, rules) {
    if (rules.get("list-fields") instanceof NativeJsonDomArray)
      return;
    const variables = rules.get("list-variables");
    if (!(variables instanceof NativeJsonDomArray))
      return;
    const sublistId = _NativeDataListFormSupport.ReadId(control);
    const listBinding = readNativeDataListFormOptionalString(control, "binding") ?? invalidData2("Data List Form Sublist controls must contain a binding.");
    const fields = new NativeJsonDomArray();
    for (const variable of variables) {
      if (!(variable instanceof NativeJsonDomObject))
        continue;
      const sourceType = readNativeDataListFormOptionalString(variable, "type");
      const binding2 = readNativeDataListFormOptionalString(variable, "field") ?? readNativeDataListFormOptionalString(variable, "id");
      if (sourceType === null || binding2 === null || isBuilderWhitespace(sourceType) || isBuilderWhitespace(binding2))
        continue;
      const type3 = mapSublistControlType(sourceType);
      const attrs = new NativeJsonDomObject([["list_field", boolean3(true)], ["list_field_binding", string5(listBinding)], ["list_control_id", string5(sublistId)]], void 0, this.Bindings.JsonDomHashContext);
      this.ApplySublistEditorSourceAttributes(sourceType, variable, attrs);
      const field = new NativeJsonDomObject(void 0, void 0, this.Bindings.JsonDomHashContext);
      field.set("idx", string5(readNativeDataListFormOptionalString(variable, "idx") ?? NativeSampleJsonIdRegenerator.CreateId()));
      field.set("id", string5(binding2));
      field.set("name", string5(readNativeDataListFormOptionalString(variable, "name") ?? binding2));
      field.set("type", string5(sourceType));
      field.set("editable", boolean3(variable.get("editable")?.getValue(nativeJsonDomTypes.boolean) ?? true));
      const editor = new NativeJsonDomObject(void 0, void 0, this.Bindings.JsonDomHashContext);
      editor.set("id", string5(NativeSampleJsonIdRegenerator.CreateId()));
      editor.set("type", string5(type3));
      editor.set("binding", string5(binding2));
      editor.set("label", string5(readNativeDataListFormOptionalString(variable, "name") ?? binding2));
      editor.set("attrs", attrs);
      field.set("control", editor);
      fields.add(field);
    }
    if (fields.count > 0)
      control.get("attrs").set("list-fields", fields);
  }
  ApplySublistEditorSourceAttributes(sourceType, variable, attributes) {
    const value = this.ReadListVariableValue(variable);
    if (sourceType === "metadata" || sourceType === "mutiple-metadata") {
      copyAttribute(value, "source", attributes, "source");
      copyAttribute(value, "categoryId", attributes, "categoryId");
      return;
    }
    if (sourceType !== "lookup")
      return;
    copyAttribute(value, "AppID", attributes, "appid");
    copyAttribute(value, "ListID", attributes, "listid");
    attributes.set("listfield", string5(readFieldName(variable.get("displayFieldName")) ?? readFieldName(value?.get("displayFieldName") ?? null) ?? readFieldName(value?.get("listfield") ?? null) ?? readFieldName(value?.get("listField") ?? null) ?? readFieldName(value?.get("displayField") ?? null) ?? "Title"));
  }
  ReadListVariableValue(variable) {
    const value = variable.get("value");
    if (value instanceof NativeJsonDomObject)
      return value;
    const text26 = readNativeDataListFormOptionalString(variable, "value");
    if (text26 === null || isBuilderWhitespace(text26))
      return null;
    try {
      return NativeJsonDomNode.parse(text26, void 0, {}, this.Bindings.JsonDomHashContext)?.asObject() ?? null;
    } catch (error2) {
      if (error2 instanceof NativeJsonParseError)
        return null;
      throw error2;
    }
  }
};
function copyAttribute(source2, sourceProperty, target2, targetProperty) {
  const value = source2?.get(sourceProperty);
  if (value != null)
    target2.set(targetProperty, value.deepClone());
}
function readFieldName(node) {
  if (node instanceof NativeJsonDomValue) {
    const name = node.tryGetValue(nativeJsonDomTypes.string);
    if (name.success && name.value !== null && !isBuilderWhitespace(name.value))
      return trimBuilderWhitespace(name.value);
  }
  return node instanceof NativeJsonDomObject ? readNativeDataListFormOptionalString(node, "FieldName") ?? readNativeDataListFormOptionalString(node, "fieldName") : null;
}
function mapSublistControlType(sourceType) {
  switch (sourceType) {
    case "text":
      return "input";
    case "number":
      return "input_number";
    case "boolean":
      return "switch";
    case "date":
      return "datepicker";
    case "file":
      return "file-upload";
    case "metadata":
      return "metadata";
    case "user":
      return "identity-picker";
    case "costcenter":
      return "cost-center-picker";
    case "groupselect":
      return "organization-picker";
    case "location":
      return "location-picker";
    case "lookup":
      return "lookup";
    case "img":
      return "icon-upload";
    case "mutiple-metadata":
      return "mutiple-metadata";
    default:
      return "input";
  }
}

// dist/runtime/native-form-init.js
var invalidData3 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function parseObject(content, message2, bindings) {
  return NativeJsonDomNode.parse(content, void 0, {}, bindings.JsonDomHashContext)?.asObject() ?? invalidData3(message2);
}
function normalizeSampleFile(sampleFile) {
  const selected2 = sampleFile === null || isBuilderWhitespace(sampleFile) ? "default.json" : trimBuilderWhitespace(sampleFile);
  if (selected2.includes("/") || selected2.includes("\\") || selected2 === "." || selected2 === "..")
    nativeChildArgument("sampleFile must be a file name in samples/workflow/form.", "sampleFile");
  return selected2;
}
function workflowResult(form) {
  const roots = form.get("formdef")?.get("children")?.asArray() ?? invalidData3("Workflow Form must contain a children array.");
  const controls = projectNativeFormRoots(roots);
  const title = form.get("title");
  if (title === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const titleText = title.getValue(nativeJsonDomTypes.string);
  const type3 = form.get("type");
  if (type3 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return new NativeToolExecutionResult({ initialized: true, title: titleText, formType: type3.getValue(nativeJsonDomTypes.int32), controls });
}
function createNativeWorkflowFormInitHandler(bindings) {
  return async (formName, formType, formDescription = null, sampleFile = null, cancellationToken) => {
    nativeChildRequired(formName, "formName");
    if (formType !== 1 && formType !== 2 && formType !== 5) {
      const error2 = new NativeChildRuntimeError("ArgumentOutOfRangeException", `Form type must be 1 (request), 2 (task), or 5 (print). (Parameter 'formType')
Actual value was ${formType}.`, null, "formType");
      Object.defineProperty(error2, "actualValue", { value: formType, enumerable: true });
      throw error2;
    }
    const current = bindings.AgentContext.GetRequired(bindings.ContextType), reservedId = current.Requirements.ReservedFormId;
    const existing = reservedId === null ? null : current.State.Definition;
    if (existing !== null) {
      const id3 = existing.tryGetProperty("id");
      if (id3 === void 0 || id3.getString() !== reservedId)
        invalidData3("Reserved Form state has an invalid identity or structure.");
      const formdef = existing.tryGetProperty("formdef");
      if (formdef?.valueKind !== "Object" || formdef.tryGetProperty("children")?.valueKind !== "Array")
        invalidData3("Reserved Form state has an invalid identity or structure.");
      return workflowResult(parseObject(existing.getRawText(), "Reserved Form state has an invalid identity or structure.", bindings));
    }
    const selected2 = normalizeSampleFile(sampleFile);
    const sample = await bindings.ResourceCatalog.GetAsync(`samples/workflow/form/${selected2}`, ["workflow/form"], cancellationToken);
    if (sample === null)
      throw new NativeChildRuntimeError("InvalidOperationException", `Workflow form sample '${selected2}' was not found.`);
    const form = parseObject(sample.Content, `Workflow form sample '${selected2}' must contain a JSON object.`, bindings);
    const definition = form.get("formdef")?.asObject() ?? invalidData3(`Workflow form sample '${selected2}' must contain a formdef object.`);
    if (reservedId === null)
      NativeSampleJsonIdRegenerator.RegenerateIds(form);
    else
      regenerateNativeReservedFormIds(form, reservedId);
    updateNativeWorkflowFormHeadingTitles(definition, trimBuilderWhitespace(formName), formDescription === null ? "" : trimBuilderWhitespace(formDescription));
    form.set("type", NativeJsonDomValue.create(formType, nativeJsonDomTypes.int32));
    definition.set("pagetype", NativeJsonDomValue.create(formType, nativeJsonDomTypes.int32));
    form.set("title", NativeJsonDomValue.create(trimBuilderWhitespace(formName), nativeJsonDomTypes.string));
    definition.set("title", NativeJsonDomValue.create(trimBuilderWhitespace(formName), nativeJsonDomTypes.string));
    const published = bindings.SerializeDefaultNodeToElement(form);
    await bindings.AgentContext.UpdateStateAsync(bindings.ContextType, (value) => new NativeWorkflowFormAgentState({ ...value.State, Definition: published }), cancellationToken);
    return workflowResult(form);
  };
}
function createNativeDataListFormInitHandler(bindings) {
  return async (title, description2 = "", cancellationToken) => {
    const current = bindings.AgentContext.GetRequired(bindings.ContextType);
    if (isNativeListFormUpdate(bindings.AgentContext.Current.AgentType, current.Requirements.FormIntent))
      return NativeToolExecutionResult.Reject("datalist_form_update_cannot_initialize", "Use the existing Form definition when updating a Form.");
    nativeChildRequired(title, "title");
    const samplePath = bindings.AgentContext.Current.AgentType === "PublicFormFormAgent" ? "samples/datalist/publicform/form/default.json" : "samples/datalist/form/default.json";
    const scopes = bindings.AgentContext.Current.AgentType === "PublicFormFormAgent" ? ["datalist/publicform/form", "datalist/form"] : ["datalist/form"];
    const sample = await bindings.ResourceCatalog.GetAsync(samplePath, scopes, cancellationToken);
    if (sample === null)
      return NativeToolExecutionResult.Reject("datalist_form_sample_not_found", "Data List Form default sample was not found.");
    const definition = parseObject(sample.Content, `Data List Form sample '${sample.RelativePath}' must contain a JSON object.`, bindings);
    NativeSampleJsonIdRegenerator.RegenerateIds(definition);
    definition.set("title", NativeJsonDomValue.create(trimBuilderWhitespace(title), nativeJsonDomTypes.string));
    if (bindings.AgentContext.Current.AgentType === "PublicFormFormAgent") {
      setNativePublicFormHeadingValue(definition, "public_form_title_text", trimBuilderWhitespace(title));
      setNativePublicFormHeadingValue(definition, "public_form_description", description2 === null ? "" : trimBuilderWhitespace(description2));
    }
    await new NativeDataListFormSupport(bindings).SaveAsync(definition, cancellationToken);
    return new NativeToolExecutionResult({ initialized: true, title: trimBuilderWhitespace(title), controls: summarizeNativeDataListForm(definition.get("children")) });
  };
}

// dist/runtime/native-form-init-tools.js
var nativeWorkflowFormInitParameters = [
  { Name: "formName", ClrType: "System.String", Description: "The form display name shown to users.", Optional: false },
  { Name: "formType", ClrType: "System.Int32", Description: "Form page type: 1 for request, 2 for task, or 5 for print.", Optional: false },
  { Name: "formDescription", ClrType: "System.String", Description: "Optional form description shown to users. Defaults to empty.", Optional: true, DefaultValue: null },
  { Name: "sampleFile", ClrType: "System.String", Description: "Optional file name from samples/workflow/form. Defaults to default.json.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeDataListFormInitParameters = [
  { Name: "title", ClrType: "System.String", Description: "Display title for the record Form.", Optional: false },
  { Name: "description", ClrType: "System.String", Description: "Description shown below the title on a Public Form. Ignored for ordinary Data List Forms.", Optional: true, DefaultValue: "" },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeWorkflowFormInitTool = class _NativeWorkflowFormInitTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_init";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowFormInitTool.ToolName;
  }
  get EventDisplayName() {
    return "Initialize Form";
  }
  get Description() {
    return "Initialize a workflow form from a local form sample, assigning fresh IDs and the requested display name, description, and page type. Returns the initialized control structure summary.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Parameters() {
    return nativeWorkflowFormInitParameters;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["formName", "formType"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowFormInitHandler(this.bindings.GetExecutionBindings(context)), this.Parameters);
  }
};
var NativeDataListFormInitTool = class _NativeDataListFormInitTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "datalist_form_init";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeDataListFormInitTool.ToolName;
  }
  get EventDisplayName() {
    return "Initialize Data List Form";
  }
  get Description() {
    return "Initialize a Data List Form from the approved default template. For a Public Form, also applies the supplied title and description to the public-form header controls.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Parameters() {
    return nativeDataListFormInitParameters;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["title"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeDataListFormInitHandler(this.bindings.GetExecutionBindings(context)), this.Parameters);
  }
};

// dist/runtime/native-formula-context.js
var ns3 = "Akmii.AIBuilder.Engine.Context.";
var string6 = { kind: "string" };
var element3 = { kind: "json-element", nullable: true };
var requirementsReadType = { kind: "object", name: ns3 + "WorkflowFormulaAgentRequirements", constructorParameters: true, members: [
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] }, constructorParameter: false },
  { name: "ExistingFormula", type: element3, constructorParameter: false }
] };
var requirementsWriteType = { ...requirementsReadType, members: [...requirementsReadType.members, { name: "Operation", type: string6 }] };
var stateType2 = { kind: "object", name: ns3 + "WorkflowFormulaAgentState", members: [
  { name: "Definition", type: element3 },
  { name: "IsSubmitted", type: { kind: "boolean" } },
  { name: "LoadedFunctions", type: { kind: "array", element: string6 }, defaultValue: [] },
  { name: "LoadedSamples", type: { kind: "array", element: string6 }, defaultValue: [] }
] };
var invocationType = {
  kind: "object",
  name: ns3 + "AIWorkflowFormulaInvocationContextFrame",
  constructorParameters: true,
  members: ["NodeType", "Path", "FormulaSurface"].map((name) => ({ name, jsonName: name[0].toLowerCase() + name.slice(1), type: string6 }))
};
var NativeWorkflowFormulaRequirements = class {
  DelegationInput;
  ContextScope;
  ExistingFormula;
  constructor(DelegationInput, ContextScope = emptyNativeContextScope, ExistingFormula = null) {
    this.DelegationInput = DelegationInput;
    this.ContextScope = ContextScope;
    this.ExistingFormula = ExistingFormula;
  }
  get Operation() {
    return this.ExistingFormula === null ? "create" : "update";
  }
  get Scope() {
    return resolveNativeWorkflowFormulaScope(this.ContextScope);
  }
  get ContextKind() {
    return resolveNativeWorkflowFormulaContextKind(this.ContextScope);
  }
  get Intent() {
    return parseNativeWorkflowFormulaIntent(this.DelegationInput);
  }
};
var NativeWorkflowFormulaState = class _NativeWorkflowFormulaState {
  Definition;
  InitialDefinition;
  IsSubmitted;
  LoadedFunctions;
  LoadedSamples;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.InitialDefinition = values.InitialDefinition === void 0 ? null : values.InitialDefinition;
    this.IsSubmitted = values.IsSubmitted ?? false;
    this.LoadedFunctions = values.LoadedFunctions === void 0 ? [] : values.LoadedFunctions;
    this.LoadedSamples = values.LoadedSamples === void 0 ? [] : values.LoadedSamples;
  }
  WithDefinition(definition) {
    return new _NativeWorkflowFormulaState({ ...this, ...!this.IsSubmitted && this.Definition === null ? { InitialDefinition: definition.clone() } : { Definition: definition.clone() } });
  }
};
function createNativeFormulaRequirementsType(_bindings) {
  return {
    name: "WorkflowFormulaAgentRequirements",
    is: (value) => value instanceof NativeWorkflowFormulaRequirements,
    scopedRequirements: (value) => value,
    serialize(value) {
      return serializeNativeJson({
        ContextScope: value.ContextScope,
        ExistingFormula: value.ExistingFormula,
        Operation: value.Operation
      }, requirementsWriteType, "context");
    },
    deserialize(json25) {
      const value = deserializeNativeJson(json25, requirementsReadType, "context");
      if (value === null)
        return null;
      return new NativeWorkflowFormulaRequirements(new NativeJsonElement(), value.ContextScope, value.ExistingFormula);
    }
  };
}
var nativeFormulaStateType = {
  name: "WorkflowFormulaAgentState",
  is: (value) => value instanceof NativeWorkflowFormulaState,
  serialize: (value) => serializeNativeJson({
    Definition: value.Definition,
    IsSubmitted: value.IsSubmitted,
    LoadedFunctions: value.LoadedFunctions,
    LoadedSamples: value.LoadedSamples
  }, stateType2, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, stateType2, "context");
    return value === null ? null : new NativeWorkflowFormulaState(value);
  }
};
function createNativeFormulaContextType(bindings) {
  return {
    name: "WorkflowFormulaAgentContext",
    is: (value) => value instanceof NativeWorkflowFormulaAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}
var NativeWorkflowFormulaAgentContext = class extends NativeAgentContextRuntime {
  bindings;
  static FrameKind = "workflow.formula";
  AgentType = "WorkflowFormulaAgent";
  constructor(execution, requirements2, state2, bindings) {
    super(execution, requirements2, state2, createNativeFormulaRequirementsType(bindings), nativeFormulaStateType);
    this.bindings = bindings;
  }
  BuildModelInstructions(resourceSnapshot) {
    nativeChildNotNull(resourceSnapshot, "resourceSnapshot");
    const index = buildNativeFormulaFilteredFunctionIndex(getNativeFormulaSnapshotFunctionIndex(resourceSnapshot), this.Requirements.Scope);
    const inputType3 = { kind: "object", name: "System.Object", members: [
      { name: "Context", type: element3 },
      { name: "ExistingFormula", type: element3 },
      { name: "ExpectedResultType", type: string6 },
      { name: "FormulaContextKind", type: string6 },
      { name: "FormulaScope", type: string6 },
      { name: "FormulaFunctionIndex", type: element3 }
    ] };
    const context = this.Requirements.ContextScope.Frames, existing = this.Requirements.ExistingFormula?.clone() ?? null;
    const expected = nativeFormulaExpectedResultTypeFromFrames(context, this.bindings.TargetFieldCodec);
    const contextKind = this.Requirements.ContextKind, formulaScope = this.Requirements.Scope;
    const serializedFrames = new NativeJsonElement(serializeNativeJson(context, nativeContextFramesJsonType, "context"), { maxDepth: 224 });
    const input2 = {
      Context: serializedFrames,
      ExistingFormula: existing,
      ExpectedResultType: expected,
      FormulaContextKind: contextKind,
      FormulaScope: formulaScope,
      FormulaFunctionIndex: index
    };
    return "Formula Agent trusted inputs (the Intent is the current user message):\n" + serializeNativeJson(input2, inputType3, "context");
  }
};
function createNativeWorkflowFormulaRegistration(bindings) {
  return NativeAgentContextRegistrationRuntime.Create("WorkflowFormulaAgent", (execution, requirements2, state2) => new NativeWorkflowFormulaAgentContext(execution, requirements2, state2, bindings), NativeWorkflowFormulaState, {
    requirementsType: createNativeFormulaRequirementsType(bindings),
    stateType: nativeFormulaStateType,
    getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
    childRequirementsFactory: (creation2) => createNativeWorkflowFormulaChildRequirements(creation2, bindings.Parents),
    stateContextIs: (context) => context instanceof NativeWorkflowFormulaAgentContext,
    artifactSource: NativeAgentArtifactSource.ContextStateDefinition
  });
}
function createNativeWorkflowFormulaChildRequirements(creation2, parents) {
  const parent = creation2.ParentContext;
  const scoped = parents.ScopedRequirements(parent.RequirementsObject);
  const inherited = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
  let scope2 = inherited;
  if (parents.Workflow.ContextType.is(parent))
    scope2 = parents.Workflow.InheritScope(creation2);
  else if (parents.List.ContextType.is(parent))
    scope2 = parents.List.InheritScope(creation2);
  else if (parents.Copilot.ContextType.is(parent))
    scope2 = appendNativeContextFrame(inherited, createNativeContextFrame("copilot", parents.Copilot.GetAgentIdText(parent)));
  else if (parents.AkAgent.ContextType.is(parent)) {
    const id3 = parents.AkAgent.GetAgentIdText(parent), variables = parents.AkAgent.GetDraftInputVariables(parent);
    const type3 = { kind: "object", name: "System.Object", members: [{ name: "InputVariables", type: variables.type }] };
    scope2 = appendNativeContextFrame(inherited, createNativeContextFrame("akagent", id3, { value: { InputVariables: variables.value }, type: type3 }));
  } else if (parents.Action.ContextType.is(parent))
    scope2 = parents.Action.CreateCurrentFrame(parent, inherited);
  else if (parents.Dashboard.ContextType.is(parent))
    scope2 = parents.Dashboard.CreateCurrentFrame(parent, inherited);
  else if (parents.ListForm.ContextType.is(parent))
    scope2 = parents.ListForm.CreateCurrentFrame(parent, inherited);
  const intent = new NativeJsonElement(serializeNativeJson(creation2.Task.TaskInput ?? "", string6, "default"));
  const parentScope = appendNativeContextFrames(scope2, creation2.AdditionalContextFrames);
  const existing = normalizeNativeWorkflowFormulaInitialDefinition(creation2.InitialDefinition);
  return createNativeWorkflowFormulaRequirements(intent, parentScope, creation2.TargetObjectKey, existing);
}
function createNativeWorkflowFormulaRequirements(intent, parentScope, targetObjectKey, initialDefinition) {
  return new NativeWorkflowFormulaRequirements(intent, appendNativeContextFrame(parentScope, createNativeContextFrame("workflow.formula", targetObjectKey)), initialDefinition?.clone() ?? null);
}
function createNativeWorkflowFormulaRootRequirements(workflow, intent, parents) {
  return createNativeWorkflowFormulaRequirements(intent, parents.CreateRootWorkflowScope(workflow), null, null);
}
function normalizeNativeWorkflowFormulaInitialDefinition(source2) {
  if (source2 === null)
    return null;
  let value = source2;
  if (value.valueKind === "String") {
    const text26 = value.getString();
    if (text26 === null)
      nativeChildArgument("Formula InitialDefinition cannot be null.");
    value = new NativeJsonElement(text26, { maxDepth: 64 }).clone();
  }
  if (value.valueKind !== "Array" || value.getArrayLength() === 0)
    nativeChildArgument("Formula InitialDefinition must be a non-empty expression array or its serialized JSON string.");
  return value.clone();
}
function frames2(scope2) {
  nativeChildNotNull(scope2, "contextScope");
  if (scope2.Frames === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return scope2.Frames;
}
function kind(frame2) {
  if (frame2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return frame2.Kind;
}
function resolveNativeWorkflowFormulaScope(scope2) {
  const source2 = frames2(scope2);
  const workflow = [...source2].reverse().find((frame2) => kind(frame2) === "workflow");
  let workflowType = null;
  const data3 = workflow?.Data;
  if (data3?.valueKind === "Object") {
    const type3 = data3.tryGetProperty("WorkflowType") ?? data3.tryGetProperty("workflowType");
    if (type3?.valueKind === "Number") {
      try {
        workflowType = deserializeNativeJson(type3.getRawText(), { kind: "int32" }, "context");
      } catch (error2) {
        if (!(error2 instanceof NativeJsonSerializerError) || error2.exceptionType !== "JsonException")
          throw error2;
      }
    }
  }
  const nonWorkflowForm = source2.some((frame2) => ["dashboard", "datalist.form"].includes(kind(frame2)));
  for (let index = source2.length - 1; index >= 0; index--) {
    const value = kind(source2[index]);
    if (value === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (nonWorkflowForm && (value === "workflow.form.action" || value === "workflow.form.action.step" || value === "workflow.form.control" || value.startsWith("workflow.form.control.")))
      continue;
    if (["workflow.formula", "workflow.control.schema", "workflow.control.style-parent", "workflow.node.references"].includes(value))
      continue;
    const segments = value.split(".").filter(Boolean), first2 = segments[0];
    if (first2 === void 0)
      continue;
    if (first2 === "datareport")
      return "datareport";
    if (first2 === "akagent" || first2 === "copilot")
      return "akagent";
    if (first2 === "datalist")
      return segments[1] === "form" ? "list.form" : "list.field";
    if (first2 === "list")
      return segments[1] === "form" ? "list.form" : segments[1] === "workflow" ? "list.workflow" : "list.field";
    if (first2 === "dashboard")
      return "dashboard";
    if (first2 === "workflow")
      return workflowType === 1 ? segments[1] === "form" ? "list.workflow.form" : "list.workflow" : segments[1] === "form" ? "workflow.form" : "workflow";
  }
  return workflowType === 1 ? "list.workflow" : "workflow";
}
function resolveNativeWorkflowFormulaContextKind(scope2) {
  const source2 = frames2(scope2);
  const invocation = [...source2].reverse().find((frame2) => kind(frame2) === "workflow.formula.invocation");
  const value = invocation?.Data == null ? null : deserializeNativeJson(invocation.Data.getRawText(), invocationType, "context");
  if (value?.FormulaSurface === "approval-log-row")
    return value.FormulaSurface;
  const action = [...source2].reverse().find((frame2) => ["workflow.form.action", "datalist.form.action"].includes(kind(frame2)));
  if (action !== void 0) {
    const type3 = action.Data?.valueKind === "Object" ? action.Data.tryGetProperty("type") : void 0;
    if (type3?.valueKind !== "String")
      return "general";
    return type3.getString() === "coll" ? "collection" : type3.getString() === "list" ? "sublist" : "general";
  }
  const control = [...source2].reverse().find((frame2) => [
    "workflow.form.control.kanban",
    "workflow.form.control.gantt",
    "workflow.form.control.collection",
    "workflow.form.control.list"
  ].includes(kind(frame2)));
  return control === void 0 ? "general" : control.Kind === "workflow.form.control.kanban" ? "kanban" : control.Kind === "workflow.form.control.gantt" ? "gantt" : control.Kind === "workflow.form.control.collection" ? "collection" : "sublist";
}
function normalizeNativeWorkflowFormulaScope(scope2) {
  if (scope2 === "form")
    return "workflow.form";
  if (scope2 === "list")
    return "list.field";
  if (["workflow", "workflow.form", "list.field", "list.form", "list.workflow", "akagent", "datareport", "dashboard", "list.workflow.form"].includes(scope2))
    return scope2;
  return nativeChildArgument("Formula scope must be 'workflow', 'workflow.form', 'list.field', 'list.form', 'list.workflow', 'list.workflow.form', 'akagent', 'datareport', or 'dashboard'.", "scope");
}
function parseNativeWorkflowFormulaIntent(source2) {
  const invalid69 = (message2) => nativeChildArgument(message2, "source");
  const optional = (value, name) => {
    const property = value.tryGetProperty(name);
    if (property === void 0)
      return null;
    if (property.valueKind !== "String" || isBuilderWhitespace(property.getString() ?? ""))
      invalid69("Formula intent property '" + name + "' must be a non-empty string.");
    return property.getString();
  };
  const required3 = (value, name) => optional(value, name) ?? invalid69("Formula intent property '" + name + "' must be a non-empty string.");
  if (source2.valueKind !== "Object")
    invalid69("Formula intent must be a JSON object.");
  const scope2 = normalizeNativeWorkflowFormulaScope(required3(source2, "scope")), expected = required3(source2, "expectedValueType");
  const insertion = source2.tryGetProperty("insertionContext");
  if (insertion !== void 0 && insertion.valueKind !== "Object")
    invalid69("Formula intent insertionContext must be an object.");
  const insertionContext = insertion?.clone() ?? null;
  const references = source2.tryGetProperty("references");
  if (references?.valueKind !== "Array")
    invalid69("Formula intent references must be an array.");
  const items2 = [];
  for (const reference2 of references.enumerateArray()) {
    if (reference2.valueKind !== "Object")
      invalid69("Each Formula intent reference must be an object.");
    if (required3(reference2, "type") !== "expr")
      invalid69("Each Formula intent reference type must be 'expr'.");
    const key2 = optional(reference2, "key"), ctx = optional(reference2, "ctx");
    const unexpected = [...reference2.enumerateObject()].find((property) => !["type", "exprType", "valueType", "id", "name", "key", "ctx"].includes(property.name));
    if (unexpected !== void 0)
      invalid69("Formula intent reference property '" + unexpected.name + "' is not supported.");
    items2.push({
      ExprType: required3(reference2, "exprType"),
      ValueType: required3(reference2, "valueType"),
      Id: required3(reference2, "id"),
      Name: required3(reference2, "name"),
      Key: key2,
      Ctx: ctx
    });
  }
  return { Scope: scope2, ExpectedValueType: expected, InsertionContext: insertionContext, References: items2 };
}
function getNativeFormulaSnapshotFunctionIndex(snapshot) {
  return getNativeFormulaSnapshotJson(snapshot, "schemas/workflow/function/index.json");
}
function buildNativeFormulaFilteredFunctionIndex(index, scope2) {
  return filterNativeFormulaFunctionIndex(index, scope2);
}
async function validateNativeFormulaArtifactAsync(context, expression, formula, signal) {
  let issues = validateNativeFormulaUniqueProperties(expression);
  if (issues.length > 0)
    return issues;
  issues = validateNativeFormulaResultSchema(expression, context.ResourceSnapshot.ResultSchemaJson);
  if (issues.length > 0)
    return issues;
  if (expression.valueKind !== "Array")
    return issues;
  issues = validateNativeFormulaTokenOrder(expression);
  if (issues.length > 0)
    return issues;
  const index = await getNativeFormulaCatalogJson(context, "schemas/workflow/function/index.json", signal);
  const scope2 = formula.Requirements.Scope, contextKind = formula.Requirements.ContextKind;
  issues = validateNativeFormulaTokens(expression, index, context.ResourceSnapshot, () => createNativeFormulaReferenceFrames(formula.Requirements.ContextScope.Frames), scope2, contextKind, {
    get LoadedFunctions() {
      return formula.State.LoadedFunctions;
    },
    get TaskInput() {
      return context.Task.TaskInput;
    },
    get DelegationInput() {
      return formula.Requirements.DelegationInput;
    },
    get ExistingFormula() {
      return formula.Requirements.ExistingFormula;
    }
  }, context.TargetFieldCodec);
  if (issues.length > 0)
    return issues;
  issues = validateNativeFormulaFunctionSemantics(expression);
  if (issues.length > 0)
    return issues;
  const schemas = /* @__PURE__ */ new Map();
  for (const token of enumerateNativeFormulaFunctionTokens(expression)) {
    const name = token.getProperty("func").getString();
    let schema = schemas.get(name);
    if (schema === void 0) {
      const loaded = await tryGetNativeFormulaCatalogJson(context, `schemas/workflow/function/${name ?? ""}/schema.json`, signal);
      if (loaded === null)
        continue;
      schema = loaded;
      schemas.set(name, schema);
    }
    issues.push(...validateNativeFormulaFunctionSignature(token, schema));
  }
  return issues;
}
var nativeFormulaSubmitExpressionParameters = [
  { Name: "expression", ClrType: "System.Text.Json.JsonElement", Description: "The complete non-empty Yeeflow formula expression token array.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeFormulaSubmitExpressionTool = class _NativeFormulaSubmitExpressionTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "formula_submit_expression";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormulaSubmitExpressionTool.ToolName;
  }
  get EventDisplayName() {
    return "Submit Formula Expression";
  }
  get Description() {
    return "Validate and persist the completed Yeeflow formula expression token array.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["valueType"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeFormulaSubmitExpressionHandler(this.bindings.GetExecutionBindings(context)), nativeFormulaSubmitExpressionParameters);
  }
};
function createNativeFormulaSubmitExpressionTool(platform) {
  return new NativeFormulaSubmitExpressionTool(platform);
}
function createNativeFormulaSubmitExpressionHandler(context) {
  return async (expression, signal) => {
    const formula = context.AgentContext.GetRequired(context.FormulaContextType);
    const duplicates = validateNativeFormulaUniqueProperties(expression);
    if (duplicates.length > 0)
      return NativeToolExecutionResult.Ok({ accepted: false, issues: duplicates });
    const normalized = normalizeNativeFormulaSubmission(expression, formula.Requirements.ContextScope.Frames);
    if (!normalized.accepted)
      return NativeToolExecutionResult.Ok({ accepted: false, issues: normalized.issues });
    const issues = await validateNativeFormulaArtifactAsync(context, normalized.definition, formula, signal);
    if (issues.length > 0)
      return NativeToolExecutionResult.Ok({ accepted: false, issues });
    await context.AgentContext.UpdateStateAsync(context.FormulaContextType, (current) => new NativeWorkflowFormulaState({
      ...current.State,
      Definition: normalized.definition,
      IsSubmitted: true
    }), signal);
    return NativeToolExecutionResult.Ok({ accepted: true, version: context.AgentContext.Current.Version });
  };
}

// dist/runtime/native-direct-formula.js
var NativeDirectFormulaResolver = class {
  host;
  #builder;
  constructor(host) {
    this.host = host;
    this.#builder = new NativeDirectFormulaBuilder(host.ContextOperations);
  }
  async ResolveAsync(source2, signal) {
    const document = await this.host.ResourceCatalog.GetAsync(nativeDirectFormulaSourceSchemaPath, nativeDirectFormulaResourceScopes, signal);
    if (document === null)
      throw new NativeDirectFormulaBuildError("direct_formula_schema_unavailable", `Direct Formula source Schema '${nativeDirectFormulaSourceSchemaPath}' is unavailable.`);
    const schema = compileNativeJsonSchemaRaw(document.Content), validation2 = schema.evaluateListText(source2.getRawText());
    if (!validation2.valid) {
      const message2 = [...new Set(validation2.diagnostics.flatMap((detail2) => Object.values(detail2.errors)))].join("; ");
      throw new NativeDirectFormulaBuildError("direct_formula_source_invalid", isBuilderWhitespace(message2) ? "Direct Formula source does not match its Schema." : message2);
    }
    const kind2 = source2.getProperty("kind").getString();
    if (kind2 === "string" || kind2 === "number" || kind2 === "boolean" || kind2 === "empty") {
      const optionalScope = this.host.ScopedRequirements(this.host.AgentContext.Current.RequirementsObject)?.ContextScope ?? null, hasContext = optionalScope !== null && optionalScope.Frames.length > 0;
      const scope3 = hasContext ? this.host.ResolveScope(optionalScope) : "none", contextKind2 = hasContext ? this.host.ResolveContextKind(optionalScope) : "none";
      const emptyCatalog = new NativeJsonElement(serializeNativeJson({}, { kind: "object", name: "System.Object", members: [] }, "default"));
      return { Expression: this.#builder.Build(source2, optionalScope ?? emptyNativeContextScope, emptyCatalog, scope3, contextKind2), Scope: scope3, ContextKind: contextKind2 };
    }
    const scoped = this.host.ScopedRequirements(this.host.AgentContext.Current.RequirementsObject);
    if (scoped === null || scoped.ContextScope.Frames.length === 0)
      throw new NativeDirectFormulaBuildError("direct_formula_context_unavailable", "Direct Formula requires a non-empty inherited Agent Context Scope.");
    const catalogDocument = await this.host.ResourceCatalog.GetAsync(nativeDirectFormulaCatalogPath, nativeDirectFormulaResourceScopes, signal);
    if (catalogDocument === null)
      throw new NativeDirectFormulaBuildError("direct_formula_catalog_unavailable", `Formula Catalog '${nativeDirectFormulaCatalogPath}' is unavailable.`);
    const catalog = new NativeJsonElement(catalogDocument.Content).clone(), scope2 = this.host.ResolveScope(scoped.ContextScope), contextKind = this.host.ResolveContextKind(scoped.ContextScope);
    return { Expression: this.#builder.Build(source2, scoped.ContextScope, catalog, scope2, contextKind), Scope: scope2, ContextKind: contextKind };
  }
};
var nativeDirectFormulaToolName = "formula_build_direct";
var nativeDirectFormulaEventPaths = Object.freeze(["source.kind", "source.id", "source.fieldId"]);
var NativeDirectFormulaTool = class {
  host;
  eventHost;
  static ToolName = nativeDirectFormulaToolName;
  #resolver;
  constructor(host, eventHost) {
    this.host = host;
    this.eventHost = eventHost;
    this.#resolver = new NativeDirectFormulaResolver(host);
  }
  get Name() {
    return nativeDirectFormulaToolName;
  }
  get EventDisplayName() {
    return "Build Direct Formula";
  }
  get Description() {
    return "Build a complete one-token Formula without calling Formula Agent. Supports only string, number, boolean, empty, complete Workflow or Workflow-list variables, Temporary Variables, Filter Variables, and complete List Field references. Do not use it for platform elements, properties, functions, operators, or multi-token expressions.";
  }
  CreateEventDescription(call) {
    const host = this.eventHost ?? nativeChildConfigurationError("The original AIBuilderTool.DescribeEvent implementation is required.");
    return host.DescribeEvent(call, nativeDirectFormulaEventPaths);
  }
  CreateHandler() {
    return (source2, signal) => this.ExecuteAsync(source2, signal);
  }
  async ExecuteAsync(source2, signal) {
    try {
      const resolution = await this.#resolver.ResolveAsync(source2, signal);
      return NativeToolExecutionResult.Ok({ success: true, scope: resolution.Scope, contextKind: resolution.ContextKind, expression: resolution.Expression });
    } catch (error2) {
      if (error2 instanceof NativeDirectFormulaBuildError)
        return NativeToolExecutionResult.Reject(error2.Code, error2.message, error2.Details);
      throw error2;
    }
  }
};

// dist/runtime/form-report-native-approved-fields.js
var readString = (field, key2) => {
  const value = field.get(key2);
  if (!(value instanceof NativeJsonDomValue))
    return null;
  const result = value.tryGetValue("System.String");
  return result.success ? result.value : null;
};
var same28 = (expected, actual) => expected.length === actual.length && expected.every((item, index) => item === actual[index]);
async function validateCompleteNativeFormReportApprovedFields(scope2, settings, tenantId, chatId, bindings, signal) {
  const item = [...scope2.Frames].reverse().find((frame3) => frame3.Kind === "approved-design-plan");
  const frame2 = item ? bindings.readFrameData(item) : null;
  if (frame2 === null)
    return null;
  if (bindings.store === null)
    return { code: "approved_formreport_plan_unavailable", message: "The approved Form Report plan store is unavailable." };
  const tree = await bindings.store.GetAsync(tenantId, frame2.PlanRef.RevisionId, signal);
  if (tree === null)
    return { code: "approved_formreport_plan_unavailable", message: "The approved Form Report plan is unavailable." };
  if (chatId === null || tree.Revision.ChatId !== chatId)
    return { code: "approved_formreport_plan_invalid", message: "The approved Form Report plan scope differs from the execution context." };
  let node;
  try {
    node = bindings.resolve(tree, frame2.PlanRef);
  } catch (error2) {
    if (bindings.exceptionIs(error2, "InvalidDataException"))
      return { code: "approved_formreport_plan_invalid", message: error2.message };
    throw error2;
  }
  if (node.Kind !== "formreport-plan")
    return { code: "approved_formreport_plan_invalid", message: "The approved execution reference is not a Form Report plan." };
  const expected = node.Contract.FormReportFieldKeys;
  if (expected === null || expected.length === 0)
    return { code: "approved_formreport_fields_required", message: "The approved Form Report plan does not contain its ordered field keys. Regenerate and approve the plan before execution." };
  const fields = settings.get("Fields");
  if (!(fields instanceof NativeJsonDomArray))
    return null;
  const objects = [...fields].filter((field) => field instanceof NativeJsonDomObject);
  const actual = objects.map((field) => readString(field, "Key") ?? "");
  if (same28(expected, actual)) {
    const expectedNames = node.Contract.FormReportFieldNames;
    if (expectedNames === null)
      return null;
    const actualNames = objects.map((field) => readString(field, "Label") ?? "");
    if (same28(expectedNames, actualNames))
      return null;
    return { code: "approved_formreport_field_names_mismatch", message: "Settings.Fields labels must exactly preserve the approved ordered report field names. Repair only the reported mismatch and retry the complete definition.", details: { expected: expectedNames, actual: actualNames } };
  }
  return {
    code: "approved_formreport_fields_mismatch",
    message: "Settings.Fields must exactly preserve the approved ordered field keys. Repair only the reported mismatch and retry the complete definition.",
    details: { expected, actual, missing: expected.filter((key2) => !actual.some((item2) => item2 === key2)), unexpected: actual.filter((key2) => !expected.includes(key2)) }
  };
}

// dist/runtime/form-report-native-context.js
var NativeFormReportAgentContextRuntime = class extends NativeAgentContextRuntime {
  Bindings;
  AgentType = "FormReportAgent";
  constructor(execution, requirements2, state2, Bindings) {
    const runtime = formReportStateRuntime(Bindings);
    super(execution, requirements2, state2, Bindings.RequirementsType, runtime.Type, Bindings.JsonDomHashContext, Bindings.InstructionSerializer);
    this.Bindings = Bindings;
    runtime.Bind(state2);
  }
  /** Public FormReportAgentState.Definition is composite DTO data; the same State/StateObject has a distinct explicit IState projection. */
  get FormReportState() {
    return this.Bindings.StateOperations.GetStateData(this.State);
  }
};
function getCompleteNativeFormReportContextStateData(context) {
  context = nativeListObject(context);
  if (context instanceof NativeFormReportAgentContextRuntime)
    return nativeListObject(context.FormReportState);
  return nativeListObject(context.StateObject);
}
function createCompleteNativeFormReportChildRequirements(creation2, getScopedRequirements) {
  const WorkflowKey = readCompleteNativeFormReportRequirementString(creation2.Task.TaskInput, "workflowKey", "key"), ReportId = normalizeCompleteNativeFormReportRequirement(creation2.TargetObjectKey) ?? readCompleteNativeFormReportRequirementString(creation2.Task.TaskInput, "reportId", "formReportId"), Operation = readCompleteNativeFormReportRequirementString(creation2.Task.TaskInput, "operation", "action");
  const scoped = getScopedRequirements(creation2.ParentContext.RequirementsObject), scope2 = scoped === null ? emptyNativeContextScope : nativeListObject(scoped.ContextScope);
  return { WorkflowKey, ReportId, Operation, ContextScope: appendNativeContextFrames(scope2, creation2.AdditionalContextFrames) };
}
function createCompleteNativeFormReportContextRegistration(bindings) {
  const runtime = formReportStateRuntime(bindings);
  return NativeAgentContextRegistrationRuntime.Create("FormReportAgent", (execution, requirements2, state2) => new NativeFormReportAgentContextRuntime(execution, requirements2, state2, bindings), runtime.Constructor, {
    requirementsType: bindings.RequirementsType,
    stateType: runtime.Type,
    getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
    stateContextIs: (context) => context instanceof NativeFormReportAgentContextRuntime,
    rootRequirementsFactory: (task) => bindings.MaterializeRequirements(createCompleteNativeFormReportRootRequirements(task.TaskInput, emptyNativeContextScope)),
    childRequirementsFactory: (creation2) => bindings.MaterializeRequirements(createCompleteNativeFormReportChildRequirements(creation2, (value) => bindings.GetScopedRequirements(value))),
    artifactSource: NativeAgentArtifactSource.ContextStateDefinition
  });
}
function getCompleteNativeFormReportDataListDefinition(context, serialization, hashContext) {
  const definition = getCompleteNativeFormReportContextStateData(context).Definition;
  if (definition === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Form Report backing Data List must be initialized before a layout Agent is delegated.");
  return createNativeDataListDefinition(definition.ListInfo, {
    Fields: definition.Fields,
    Layouts: completeNativeReportViewsForLayoutEditing(completeNativeFormReportViewsForDataListValidation(definition.Views, hashContext), definition.Fields, serialization, hashContext)
  });
}
function createCompleteNativeFormReportStateClrType(operations2) {
  return {
    name: "FormReportAgentState",
    is: (value) => operations2.IsState(value),
    serialize: (state2) => writeCompleteNativeFormReportState(operations2.GetStateData(state2)),
    deserialize: (json25) => {
      const state2 = readCompleteNativeFormReportState(json25);
      return state2 === null ? null : operations2.MaterializeState(state2);
    }
  };
}
function createCompleteNativeFormReportRequirementsClrType(operations2) {
  return {
    name: "FormReportAgentRequirements",
    is: (value) => operations2.IsRequirements(value),
    serialize: (value) => writeCompleteNativeFormReportRequirements(value),
    deserialize: (json25) => {
      const value = readCompleteNativeFormReportRequirements(json25);
      return value === null ? null : operations2.MaterializeRequirements(value);
    },
    scopedRequirements: (value) => value
  };
}
function createCompleteNativeFormReportStateInterface(state2, operations2, serializeContextToElement) {
  const WithDefinition = (definition) => operations2.MaterializeState(withCompleteNativeFormReportStateDefinition(operations2.GetStateData(state2), definition));
  return {
    GetDefinition: () => getCompleteNativeFormReportStateDefinition(operations2.GetStateData(state2), serializeContextToElement),
    WithDefinition,
    WithInitialDefinition: WithDefinition
  };
}
var formReportStateRuntimes = /* @__PURE__ */ new WeakMap();
function formReportStateRuntime(bindings) {
  const existing = formReportStateRuntimes.get(bindings);
  if (existing !== void 0)
    return existing;
  const installed = /* @__PURE__ */ new WeakSet();
  const operations2 = {
    IsState: (value) => bindings.StateOperations.IsState(value),
    GetStateData: (state2) => bindings.StateOperations.GetStateData(state2),
    MaterializeState: (value) => Bind(bindings.StateOperations.MaterializeState(value))
  };
  function Bind(state2) {
    if (state2 === null || typeof state2 !== "object")
      return nativeChildConfigurationError("The actual FormReportAgentState CLR materializer must return its original record.");
    if (!installed.has(state2)) {
      if (typeof bindings.BindStateInterface !== "function")
        return nativeChildConfigurationError("The actual FormReportAgentState explicit interface dispatcher is required.");
      bindings.BindStateInterface(state2, createCompleteNativeFormReportStateInterface(state2, operations2, bindings.SerializeContextToElement));
      installed.add(state2);
    }
    return state2;
  }
  const Constructor = function() {
    return Bind(new bindings.StateConstructor());
  };
  const runtime = { Type: createCompleteNativeFormReportStateClrType(operations2), Constructor, Bind };
  formReportStateRuntimes.set(bindings, runtime);
  return runtime;
}

// dist/runtime/report-native-view-plan-load.js
function matches3(error2, family, actual) {
  if (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) {
    if (error2.exceptionType === family || family === "ArgumentException" && ["ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
      return true;
  }
  return actual(error2, family);
}
function argument4(message2, inner) {
  const error2 = new NativeChildRuntimeError("ArgumentException", message2);
  if (inner !== void 0)
    error2.cause = inner;
  throw error2;
}
async function loadCompleteNativeReportViewPlans(bindings, cancellationToken) {
  const requirements2 = bindings.GetScopedRequirements(bindings.AgentContext.Current.RequirementsObject);
  if (requirements2 === null)
    return null;
  const frames3 = [...nativeListEnumerable(nativeListObject(requirements2.ContextScope).Frames)];
  let item = null;
  for (let index = frames3.length - 1; index >= 0; index--)
    if (nativeListObject(frames3[index]).Kind === "approved-design-plan") {
      item = frames3[index];
      break;
    }
  const frame2 = item === null ? null : bindings.ReadPlanFrameData(item);
  if (frame2 === null)
    return null;
  const tree = bindings.DesignPlans === null ? null : await bindings.DesignPlans.GetAsync(bindings.Task.TenantId, frame2.PlanRef.RevisionId, cancellationToken);
  if (tree === null || tree.Revision.ChatId !== bindings.Task.ChatId)
    argument4("The approved report view plan is unavailable or belongs to another execution scope.");
  try {
    const contract4 = nativeListObject(bindings.Resolve(tree, frame2.PlanRef)).Contract;
    try {
      for (const view of nativeListObject(contract4).ReportViews ?? [])
        for (const setting of nativeListObject(view).Settings ?? [])
          validateCompleteNativeReportViewSetting(nativeListObject(view), nativeListObject(setting), bindings.SettingOperations, contract4.FormReportFieldKeys !== null);
    } catch (error2) {
      if (matches3(error2, "ArgumentException", (error3, family) => bindings.ExceptionIs(error3, family)))
        argument4("The approved report view plan must be revised before execution; retrying layout creation cannot repair its frozen settings. " + error2.message, error2);
      throw error2;
    }
    return contract4.ReportViews;
  } catch (error2) {
    if (matches3(error2, "InvalidDataException", (error3, family) => bindings.ExceptionIs(error3, family)))
      argument4(error2.message, error2);
    throw error2;
  }
}
function completeNativeReportViewApplicationCategory(plans, getRequiredApplicationScope2) {
  if (plans?.some((view) => nativeListObject(view).Read?.some((reader) => nativeListObject(reader).CurrentApplicationGroup) === true) === true)
    return nativeListObject(getRequiredApplicationScope2()).AppCategory;
  return null;
}

// dist/runtime/form-report-native-definition.js
var inputType = { kind: "object", name: "FormReportSetDefinitionTool.Input", members: [
  { name: "name", type: { kind: "string" } },
  { name: "description", type: { kind: "string" } },
  { name: "settings", type: { kind: "json-element" } },
  { name: "allowViewDetails", type: { kind: "boolean" } },
  { name: "hasCustomViews", type: { kind: "boolean" } }
] };
var viewType = { kind: "object", name: "FormReportSetDefinitionTool.LayoutView", members: [{ name: "Attr_IsViewDetail", type: { kind: "boolean" } }] };
var extType = { kind: "object", name: "FormReportSetDefinitionTool.Ext1", members: [{ name: "Url", type: { kind: "string" } }] };
var reject = (code, message2) => ({ accepted: false, rejection: { code, message: message2 } });
async function resolveFormReportApprovalSource(bindings, scope2, requirementKey, key2, signal) {
  let workflow;
  try {
    const frame2 = [...scope2.Frames].reverse().find((value) => value.Kind === "external-resources" && value.ObjectKey === "FormReportAgent");
    if (frame2) {
      const data3 = frame2.Data === null ? null : deserializeNativeJson(frame2.Data.getRawText(), nativeExternalResourcesJsonType, "context");
      const sources = (data3?.Resources ?? []).filter((value) => value?.Kind === "workflow");
      if (sources.length > 1)
        throw new NativeJsonValueError("InvalidOperationException", "Duplicate Workflow source");
      workflow = sources[0]?.Ref === key2 ? bindings.readExternalWorkflow(scope2) : null;
    } else
      workflow = bindings.workflowService === null ? null : await bindings.workflowService.GetWorkflowMetadataAsync(key2, signal);
  } catch (error2) {
    if (error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException" || error2 instanceof NativeJsonValueError && ["InvalidOperationException", "JsonException"].includes(error2.exceptionType) || ["NotSupportedException", "JsonException", "InvalidOperationException", "AIBuilderValidationException"].some((family) => bindings.exceptionIs(error2, family)))
      throw new NativeJsonValueError("ArgumentException", "The Approval Workflow source could not be verified.");
    throw error2;
  }
  if (requirementKey === null || trimBuilderWhitespace(requirementKey) !== key2 || workflow === null || workflow.Key !== key2 || workflow.WorkflowType !== 2)
    throw new NativeJsonValueError("ArgumentException", "The report source must be the referenced Approval Workflow.");
  if (!workflow.Published)
    throw new NativeJsonValueError("ArgumentException", "The Approval Workflow source has no confirmed published definition.");
  return workflow;
}
function argument5(error2, exceptionIs2) {
  return error2 instanceof NativeJsonValueError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType) || exceptionIs2(error2, "ArgumentException");
}
function single(items2, predicate) {
  let found = null;
  for (const item of items2 ?? []) {
    if (item === null)
      throw new NativeReportNullReferenceError();
    if (!predicate(item))
      continue;
    if (found !== null)
      throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
    found = item;
  }
  return found;
}
function createCompleteNativeFormReportSetDefinition(bindings) {
  const inputSchemaJson = buildCompleteNativeFormReportInputSchema(bindings.schemas.resultSchemaJson, bindings.schemas.snapshot.jsonDomHashContext);
  const schemas = { ...bindings.schemas, inputSchemaJson, resultSchemaJson: bindings.schemas.resultSchemaJson };
  const isArgument2 = (error2) => argument5(error2, (value, family) => bindings.exceptionIs(value, family));
  return async function execute2(name, description2, settings, allowViewDetails = null, hasCustomViews = false, signal) {
    if (settings.valueKind !== "Object")
      return reject("formreport_definition_invalid", "Form Report settings must be an object.");
    const current = bindings.accessor.GetRequired(bindings.contextType), requirements2 = current.RequirementsObject, state2 = getCompleteNativeFormReportContextStateData(current);
    if (state2.IsEditingExisting || requirements2.Operation !== null && ordinalIgnoreCaseKey(requirements2.Operation) === ordinalIgnoreCaseKey("update"))
      return reject("formreport_update_requires_mutation", "Load and prepare the existing report, then use formreport_mutate; do not resubmit the complete settings.");
    let approvedViews;
    try {
      approvedViews = await loadCompleteNativeReportViewPlans(bindings.ApprovedViewPlanOperations, signal);
    } catch (error2) {
      if (isArgument2(error2))
        return reject("report_view_plan_invalid", error2.message);
      throw error2;
    }
    if (approvedViews !== null && approvedViews.length > 0)
      hasCustomViews = true;
    const definitionKey = requirements2.WorkflowKey === null ? null : trimBuilderWhitespace(requirements2.WorkflowKey);
    if (definitionKey === null || isBuilderWhitespace(definitionKey))
      return reject("workflow_key_required", "The authoritative Workflow key is required to build a Form Report definition.");
    if (state2.Definition !== null)
      return reject("formreport_definition_already_set", "The Form Report definition has already been set for this task.");
    let resolvedAllowViewDetails = allowViewDetails ?? true;
    const detail2 = single(single(approvedViews, (view) => view.IsDefault)?.Settings ?? null, (setting) => setting.Path === "LayoutView/Attr_IsViewDetail")?.Value;
    if (detail2?.valueKind === "True" || detail2?.valueKind === "False")
      resolvedAllowViewDetails = detail2.getBoolean();
    try {
      const normalized = NativeJsonDomNode.parse(settings.getRawText(), void 0, {}, schemas.snapshot.jsonDomHashContext).asObject();
      normalizeCompleteNativeFormReportSystemFields(normalized);
      const keys = normalizeCompleteNativeFormReportFilterKeys(normalized);
      let step = keys.next();
      while (!step.done)
        step = keys.next(step.value.kind === "ParseGuid" ? bindings.parseGuid(step.value.value) : bindings.newGuid());
      const workflow = await resolveFormReportApprovalSource(bindings, requirements2.ContextScope, requirements2.WorkflowKey, definitionKey, signal);
      normalizeCompleteNativeFormReportSourceFields(normalized, workflow.Variables);
      normalizeCompleteNativeFormReportNumericRules(normalized, (rules) => bindings.normalizeRoundedTo(rules));
      settings = new NativeJsonElement(normalized.toJsonString("context"), { maxDepth: 224 });
      const invalid69 = await validateCompleteNativeFormReportApprovedFields(requirements2.ContextScope, normalized, bindings.tenantId, bindings.chatId, bindings.approvedFields, signal);
      if (invalid69 !== null)
        return { accepted: false, rejection: invalid69 };
    } catch (error2) {
      if (isArgument2(error2) || error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException" || error2 instanceof NativeChildRuntimeError && error2.exceptionType === "InvalidDataException" || bindings.exceptionIs(error2, "InvalidDataException") || bindings.exceptionIs(error2, "JsonException"))
        return reject("formreport_definition_invalid", error2.message);
      throw error2;
    }
    const input2 = new NativeJsonElement(serializeNativeJson({ name, description: description2, settings, allowViewDetails: resolvedAllowViewDetails, hasCustomViews }, inputType, "default"));
    const validation2 = validateCompleteNativeFormReportDefinitionSchema(input2, "settings", schemas);
    if (!validation2.valid)
      return { accepted: false, rejection: { code: validation2.code, message: validation2.message, details: { issues: validation2.issues } } };
    const definitionId = bindings.nextId();
    let fields;
    try {
      fields = createCompleteNativeFormReportFields(settings, null, () => bindings.nextId(), schemas.snapshot.jsonDomHashContext, (rules) => bindings.normalizeRoundedTo(rules), bindings.getNextFieldIndex?.bind(bindings), bindings.createFieldName?.bind(bindings));
      await bindings.validateFields(fields, 32, signal);
    } catch (error2) {
      if (isArgument2(error2) || bindings.exceptionIs(error2, "AIExecutionStateException") || bindings.exceptionIs(error2, "JsonException") || error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError && ["JsonException", "JsonReaderException"].includes(error2.exceptionType))
        return reject("formreport_definition_invalid", `The generated backing fields are invalid: ${error2.message}`);
      throw error2;
    }
    const listInfo = createCompleteNativeReportListInfo(definitionId, name, description2, 32, resolvedAllowViewDetails);
    const views = hasCustomViews ? [] : [{
      AdditionalProperties: /* @__PURE__ */ new Map(),
      LayoutId: bindings.nextId(),
      Type: 0,
      Title: "All Items",
      LayoutView: new NativeJsonElement(serializeNativeJson({ Attr_IsViewDetail: resolvedAllowViewDetails }, viewType, "default")),
      Ext1: new NativeJsonElement(serializeNativeJson({ Url: "all-items" }, extType, "default")),
      IsDefault: true,
      IsItemPerm: false,
      Read: new NativeJsonElement(serializeNativeJson([], { kind: "array", element: { kind: "object", name: "System.Object", members: [] } }, "default")),
      Ext2: null,
      Ext3: null
    }];
    const definition = {
      ListInfo: listInfo,
      Fields: fields,
      Views: views,
      FormReport: {
        Id: definitionId,
        DefKey: definitionKey,
        Name: trimBuilderWhitespace(name),
        Description: trimBuilderWhitespace(description2),
        Attr: createCompleteNativeReportAttr(resolvedAllowViewDetails, true),
        Settings: settings.getRawText()
      }
    };
    const serialized = new NativeJsonElement(writeCompleteNativeFormReportDefinition(definition), { maxDepth: 224 });
    const resultValidation = validateCompleteNativeFormReportDefinitionSchema(serialized, "definition", schemas, hasCustomViews);
    if (!resultValidation.valid)
      return { accepted: false, rejection: { code: resultValidation.code, message: resultValidation.message, details: { issues: resultValidation.issues } } };
    await bindings.accessor.UpdateStateAsync(bindings.contextType, (actual) => bindings.asAgentState({
      ...getCompleteNativeFormReportContextStateData(actual),
      Definition: definition,
      CustomViewsPending: hasCustomViews,
      AppliedCustomViewIds: [],
      ApprovedViews: approvedViews,
      ApprovedViewApplicationCategory: completeNativeReportViewApplicationCategory(approvedViews, () => bindings.ApprovedViewPlanOperations.GetRequiredApplicationScope())
    }), signal);
    return { accepted: true, content: { configured: true, customViewsPending: hasCustomViews } };
  };
}

// dist/runtime/native-data-filter-tool-wrapper.js
var NativeDataFilterRoutedContinuation = class {
  context;
  platform;
  constructor(context, platform) {
    this.context = context;
    this.platform = platform;
  }
  ResumeAsync(context, cancellationToken) {
    const execution = new NativeDataFilterConfigureTool(this.platform.GetExecutionHost(this.context));
    return execution.resume(this.platform.GetContinuationState(context), this.platform.GetChildResults(context), cancellationToken);
  }
};
var NativeDataFilterConfigureBuilderTool = class _NativeDataFilterConfigureBuilderTool {
  platform;
  static ToolName = "data_filter_configure";
  policy;
  constructor(platform) {
    this.platform = platform;
    this.policy = platform.CreateDefaultExecutionPolicy();
  }
  get Name() {
    return _NativeDataFilterConfigureBuilderTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Data Filter";
  }
  get Description() {
    return "Configure Data Filters at the caller-supplied JSON Pointer, including controls, action steps and nested tool definitions. For WorkflowNode, supply alias instead of path to target that node's ContentList.wheres or QueryData.filters property. The caller owns path suitability; explicit paths do not require Schema lookup or an isDataFilter marker. Use path-or-alias/mode/requirement to create, append, modify, delete, clear or replace; natural language delegates to FilterPlanningAgent. Supply source with trusted listId and fields (fieldName, rules, optional type) when available; omit type for standard Data List FieldNames because the tool infers their storage types; the supplied source takes precedence over target bindings and is used directly without source verification or a host metadata query. configuration supports optional path and mode (create, replace, append, auto), defaults to replace, and uses auto to create an empty target or replace existing conditions; omit path only when the definition has exactly one Schema-declared filter target. Use staticValue for a fixed right operand, formulaRequirement for a calculated right operand; supply Boolean staticValue as JSON true/false and the persisted right operand is the string true/false. and omit both for empty, not-empty, current-user, or contains-current-user operators. For AIAgent Query Items, use aiLabel and aiDescription to build an AI-generated right operand; the tool returns a Filters value without modifying a control. The tool creates stable rule IDs, enforces the two-level UI nesting limit, and delegates formula right operands to WorkflowFormulaAgent.";
  }
  CreateEventDescription(call) {
    return this.platform.DescribeEvent(call, []);
  }
  GetInputSchemaJson(context) {
    const host = this.platform.GetExecutionHost(context);
    return getNativeDataFilterInputSchema(host.hashContext, host.toolContextKind);
  }
  CreateHandler(context) {
    const handler = new NativeDataFilterConfigureTool(this.platform.GetExecutionHost(context));
    return (configuration2 = null, path2 = null, alias = null, mode = null, requirement = null, source2 = null, cancellationToken) => handler.execute(configuration2, path2, alias, mode, requirement, source2, cancellationToken);
  }
  CreateContinuationHandler(context) {
    return new NativeDataFilterRoutedContinuation(context, this.platform);
  }
  /** Registers actual per-context AIFunction/continuation/event factories; no second tool registry or result protocol. */
  CreateRegistration() {
    const name = this.Name, eventDisplayName = this.EventDisplayName, description2 = this.Description, policy2 = this.policy;
    nativeChildNotNull(policy2, "policy");
    return this.platform.CreateRegistration({
      OnDemand: false,
      Name: name,
      EventDisplayName: eventDisplayName,
      AgentContextType: null,
      Policy: policy2,
      ConnectionCredentialContinuation: null,
      ContinuationFactory: (context) => this.CreateContinuationHandler(context),
      EventDescriptionFactory: (call) => this.CreateEventDescription(call),
      Factory: (context) => {
        nativeChildNotNull(context, "context");
        const handler = this.CreateHandler(context);
        return this.platform.CreateFunction(handler, name, description2, null, this.GetInputSchemaJson(context), false, false);
      }
    });
  }
};

// dist/runtime/form-report-native-tool.js
var NativeFormReportSetDefinitionTool = class _NativeFormReportSetDefinitionTool {
  platform;
  static ToolName = "formreport_set_definition";
  policy;
  constructor(platform) {
    this.platform = platform;
    this.policy = platform.CreateDefaultExecutionPolicy();
  }
  get Name() {
    return _NativeFormReportSetDefinitionTool.ToolName;
  }
  get EventDisplayName() {
    return "Build Form Report";
  }
  get Description() {
    return "Create a Form Report and its backing Data List. Creation only: load and prepare existing reports, then apply incremental changes through formreport_mutate.";
  }
  get Policy() {
    return this.policy;
  }
  get AgentContextType() {
    return this.platform.GetFormReportAgentContextType();
  }
  CreateEventDescription(_call) {
    return null;
  }
  BuildInputSchema(context) {
    const bindings = this.platform.GetExecutionBindings(context);
    return buildCompleteNativeFormReportInputSchema(bindings.schemas.resultSchemaJson, bindings.schemas.snapshot.jsonDomHashContext);
  }
  GetInputSchemaJson(context) {
    return this.BuildInputSchema(context);
  }
  CreateBuilder(context) {
    const execute2 = createCompleteNativeFormReportSetDefinition(this.platform.GetExecutionBindings(context));
    return { ExecuteAsync: async (name, description2, settings, allowViewDetails = null, hasCustomViews = false, cancellationToken) => {
      const result = await execute2(name, description2, settings, allowViewDetails, hasCustomViews, cancellationToken);
      if (!result.accepted)
        return NativeToolExecutionResult.Reject(result.rejection.code, result.rejection.message, result.rejection.details ?? null);
      return new NativeToolExecutionResult(result.content);
    } };
  }
  CreateHandler(context) {
    const builder = this.CreateBuilder(context);
    return (name, description2, settings, allowViewDetails = null, hasCustomViews = false, cancellationToken) => builder.ExecuteAsync(name, description2, settings, allowViewDetails, hasCustomViews, cancellationToken);
  }
  /** Original CreateRegistration calls CreateHandler before GetInputSchemaJson for each execution's complete factory context. */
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

// dist/runtime/native-formula-direct-context.js
function createNativeFormulaScopedRequirementsResolver(registeredTypes) {
  return (value) => {
    for (const type3 of registeredTypes)
      if (type3.is(value))
        return type3.scopedRequirements?.(value) ?? null;
    return null;
  };
}
function createNativeFormulaDirectResolverHost(context) {
  return {
    AgentContext: context.AgentContext,
    ResourceCatalog: context.ResourceCatalog,
    ContextOperations: createNativeDirectFormulaContextOperations(context.TargetFieldCodec),
    ScopedRequirements: createNativeFormulaScopedRequirementsResolver(context.RegisteredRequirementsTypes),
    ResolveScope: resolveNativeWorkflowFormulaScope,
    ResolveContextKind: resolveNativeWorkflowFormulaContextKind
  };
}
var createNativeFormulaDirectResolver = (context) => new NativeDirectFormulaResolver(createNativeFormulaDirectResolverHost(context));
function createNativeFormulaDirectTool(context, eventHost) {
  return new NativeDirectFormulaTool(createNativeFormulaDirectResolverHost(context), eventHost);
}
export { getCompleteNativeFormReportContextStateData, NativeListFormAgentContext, loadCompleteNativeReportViewPlans, completeNativeReportViewApplicationCategory, validateCompleteNativeFormReportApprovedFields, resolveFormReportApprovalSource, tryGetNativeFormulaCatalogJson, NativeWorkflowFormulaState, getCompleteNativeFormReportDataListDefinition, NativeSampleJsonIdRegenerator, NativeWorkflowFormAgentContext, parseNativeWorkflowFormulaIntent, NativeDataListFormSupport, NativeWorkflowFormAgentState, validateCompleteNativeAkAgentApplicationSource, NativeFormulaSubmitExpressionTool, createNativeFormulaDirectResolver, bindCompleteNativeAkAgentApplicationSources, createNativeFilterExecutionHost, NativeFilterExecutionRuntime, nativeFilterToolExecutionResult, createWorkflowSetMetadataTool, buildWorkflowTrackingNumberInputSchema, createWorkflowSetTrackingNumberTool, createWorkflowSetRequestTitleTool, createNativeFilterToolResultFactory, NativeFilterPlanningState, readNativeFilterPlanningFields, NativeFilterPlanFormulaTool, NativeFilterPlanSubmitTool, createNativeFilterPlanningRequirements, buildNativeFilterPlanningModelInstructions, NativeFilterPlanningAgentContext, createNativeFilterPlanningContextRegistration, getNativeDataFilterInputSchema, resolveNativeWorkflowNodeFilterPath, NativeDataFilterConfigureTool, getNativeFormulaCatalogJson, NativeWorkflowFormAgentRequirements, NativeListFormAgentRequirements, NativeListFormAgentState, createNativeWorkflowFormRequirementsType, createNativeListFormRequirementsType, nativeWorkflowFormStateType, nativeListFormStateType, createNativeWorkflowFormContextType, createNativeListFormContextType, isNativeListFormUpdate, regenerateNativeReservedFormIds, createNativeWorkflowFormInitHandler, createNativeDataListFormInitHandler, nativeWorkflowFormInitParameters, nativeDataListFormInitParameters, NativeWorkflowFormInitTool, NativeDataListFormInitTool, NativeWorkflowFormulaRequirements, createNativeFormulaRequirementsType, nativeFormulaStateType, createNativeFormulaContextType, NativeWorkflowFormulaAgentContext, createNativeWorkflowFormulaRegistration, createNativeWorkflowFormulaChildRequirements, createNativeWorkflowFormulaRootRequirements, normalizeNativeWorkflowFormulaInitialDefinition, resolveNativeWorkflowFormulaScope, resolveNativeWorkflowFormulaContextKind, normalizeNativeWorkflowFormulaScope, getNativeFormulaSnapshotFunctionIndex, buildNativeFormulaFilteredFunctionIndex, validateNativeFormulaArtifactAsync, nativeFormulaSubmitExpressionParameters, createNativeFormulaSubmitExpressionTool, createNativeFormulaSubmitExpressionHandler, NativeDirectFormulaResolver, nativeDirectFormulaToolName, nativeDirectFormulaEventPaths, NativeDirectFormulaTool, NativeFormReportAgentContextRuntime, createCompleteNativeFormReportChildRequirements, createCompleteNativeFormReportContextRegistration, createCompleteNativeFormReportStateClrType, createCompleteNativeFormReportRequirementsClrType, createCompleteNativeFormReportStateInterface, createCompleteNativeFormReportSetDefinition, NativeDataFilterConfigureBuilderTool, NativeFormReportSetDefinitionTool, createNativeFormulaScopedRequirementsResolver, createNativeFormulaDirectResolverHost, createNativeFormulaDirectTool };
