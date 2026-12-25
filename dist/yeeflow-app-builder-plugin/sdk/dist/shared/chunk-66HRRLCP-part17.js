import "./chunk-66HRRLCP-part16.js";
import { native_agent_copilot_generated_default, native_data_report_generated_default, contentHash, decodeNumericReceipt, validateResult } from "./chunk-66HRRLCP-part1.js";
import { pinnedTool, assertJson, requireValue, permissionPrincipalKey, isNativeHost, matchesMcpEndpoint, registeredTool, sha256, ProtocolError, isMcpPermissionDenied, text, deepFreeze, assertAkAgentSecretFree, checkBusinessComponentScope, int64, readBusinessComponentDetail, readBusinessComponentSummaries, readBusinessCopilotDeployments, decodeBusinessIdAllocation, readBusinessComponentContract, object, nativeNodeObject, decodeAkAgentCarrier, completeNativeAkAgentSelectedSourceBindings, prepareCompleteNativeAkAgentSelectedSource, nativeJsonNodeDeepEquals, parseMcpBody, NativeJsonElement, initializeCompleteNativeAkAgentListBindings, initializeCompleteNativeAkAgentDocumentSettings, validateHostModelOptions, prepareComponentPermissionChanges, exact, validatePermissionConfiguration, validateComponentPermissionSnapshot, canonicalJson, decodeUatLayoutMetadataRead, updateListMetadata, normalizeDataListFieldDefault, isNativeGuid, requireFixedResource, datePickerMode, configureDataListFields, validateSpecifiedDatePickerDefault, hasCalculatedFieldFormula, ListFieldFormulaError, validateDataListFieldRules, ordinalIgnoreCaseKey, validateCalculatedFieldFormulas, validateFormWire, compileJsonSchema, decodeNotification, evaluateListNotificationMetadata, validateNotificationDelivery, validateNotificationRules, encodeNotification, decodePublicForm, decodeUatMetadataReadV2, prepareCompletePublicFormUpdate, encodePublicForm, prepareCompleteNativeAkAgentCallApiSettings, initializeCompleteNativeAkAgentCallApiBindings, cloneCompleteNativeAkAgentServiceSettings, requiredCompleteNativeAkAgentServiceId, AkAgentInitializationError, readNativeCustomServiceDraftConfig, validateCompleteNativeAkAgentServiceBindings, initializeCompleteNativeAkAgentServiceBindings, readCompleteNativeRequestedAgentScope, prepareCompleteNativeAkAgentWorkflowSource, completeNativeAkAgentWorkflowSourceBindings, cloneNativeJsonNode, requiredCompleteNativeAkAgentSourceId, isBuilderWhitespace, validateCompleteNativeAkAgentSourceIdentity, serializeProviderJsonNode, NativeChildRuntimeError, nativeAgentResourceSnapshot, NativeChildAgentStartMode, trimBuilderWhitespace, nativeTaskStep, NativeTaskStatus, NativeSuspendReason, NativeChildAgentSequence, validateCompleteNativeAkAgentArtifact, nativeAkAgentNullReference, NativeJsonValueError, NativeAkAgentArtifactSchemaError, writeNativeAkAgentDefinition, validateNativeCallApiConnectionDetails, nativeFormControlBuildRequest, nativePreparedFormElement, FormMutationError, serializeNativeFormPlacement, serializeNativeFormSectionState, resumeNativeFormSectionFromState, nativeJsonNodeToString } from "./chunk-66HRRLCP-part0.js";
import { native_fields_generated_default, restoreResourceSnapshot, isAtomicNativeConnection } from "./chunk-66HRRLCP-part4.js";
import { same23, checkIdentity, privateDirectory, readPrivate, errorCode, LocalWriter, atomicReplace, asJson2, interruptedSubmission } from "./chunk-66HRRLCP-part7.js";
import { currentCopilotDeploymentTool, legacyCopilotDeploymentTool, nativeDefinition, prepareScopedNativeAgentArtifact, prepareScopedKnowledgeSave, prepareScopedCustomServiceSave, prepareScopedAkAgentSave, prepareBusinessComponentPublishAfterSave, prepareScopedBusinessComponentPublish, bindCopilotDeploymentAccess, bindCopilotDeployment, isPreparedScopedBusinessAction, checkScopedBusinessAction, observeScopedBusinessComponentResponse } from "./chunk-66HRRLCP-part16.js";
import { requireListOperation, listCurrentResources, readListFieldFormulaResources, formValidationFields } from "./chunk-66HRRLCP-part9.js";
import { native_notification_generated_default, native_public_form_generated_default } from "./chunk-66HRRLCP-part6.js";
import { notificationDelivery, completeFormResources, nativeChildNotNull, nativeChildConfigurationError, nativeChildArgument, nativeChildRequired, nativeExecutionStateError, createNativeContextFrame } from "./chunk-66HRRLCP-part10.js";
import { isAkAgentSourceException, isExpectedAkAgentSourceServiceFailure } from "./chunk-66HRRLCP-part13.js";
import { NativeToolExecutionResult } from "./chunk-66HRRLCP-part11.js";


// dist/runtime/native-business-components.js
var hashes = {
  appbuilder_component_contract: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_contract")].declarationHash,
  appbuilder_component_get: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_get")].declarationHash,
  appbuilder_component_list: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_list")].declarationHash,
  appbuilder_component_permissions_get: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_permissions_get")].declarationHash,
  appbuilder_list_metadata_get: native_data_report_generated_default.tools.appbuilder_list_metadata_get.declarationHash,
  appbuilder_component_permissions_apply: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_permissions_apply")].declarationHash,
  appbuilder_component_save: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_save")].declarationHash,
  appbuilder_component_publish: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_publish")].declarationHash,
  appbuilder_copilot_deploy: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_copilot_deploy")].declarationHash,
  appbuilder_copilot_deployments_list: native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_copilot_deployments_list")].declarationHash,
  utils_generate_ids: native_fields_generated_default.tools.utils_generate_ids.declarationHash
};
var connection2 = ({ host, environment, endpoint: endpoint2, connectionIdentity }) => ({ host, environment, endpoint: endpoint2, connectionIdentity });
var digest2 = (value) => {
  assertJson(value);
  return contentHash(value);
};
var targetOf = (intent) => "target" in intent ? intent.target : void 0;
var readScope = (scope2) => ({ AppID: scope2.appId, ListSetID: scope2.listSetId });
var accessTarget = (intent) => ({ Component: "CopilotDeployment", ID: intent.deploymentId, ...readScope(intent.target) });
var requireKind = (kind2) => requireValue(["AIAgent", "Copilot", "Knowledge", "CustomService"].includes(kind2), "BusinessComponentKindUnsupported", "componentType");
var accessMatches = (current, expected) => expected.Type === "DeploymentAccess" && Array.isArray(expected.Read) && current.Mode === expected.Mode && same23(current.Read.map(permissionPrincipalKey).sort(), expected.Read.map(permissionPrincipalKey).sort());
function checkBusinessComponentConnection(host, run, signal) {
  signal?.throwIfAborted();
  checkIdentity(run);
  requireValue(isNativeHost(run.host) && matchesMcpEndpoint(run) && same23(host.currentConnection(), connection2(run)), "BusinessComponentConnectionMismatch", "run");
}
function resolveCopilotDeploymentBinding(host, run, signal) {
  checkBusinessComponentConnection(host, run, signal);
  const currentHash = host.declarationHash(registeredTool(currentCopilotDeploymentTool));
  requireValue(currentHash !== void 0, "BusinessComponentRegisteredContractMismatch", currentCopilotDeploymentTool);
  return { toolName: currentCopilotDeploymentTool, contractHash: sha256(currentHash, currentCopilotDeploymentTool) };
}
function checkCopilotDeploymentBinding(host, run, binding2, signal) {
  const { toolName, contractHash } = binding2;
  const registered = registeredTool(toolName);
  requireValue(toolName === currentCopilotDeploymentTool && host !== void 0 || toolName === legacyCopilotDeploymentTool && contractHash === hashes[legacyCopilotDeploymentTool], "BusinessComponentRegisteredContractMismatch", toolName);
  if (host) {
    checkBusinessComponentConnection(host, run, signal);
    requireValue(host.declarationHash(registered), "BusinessComponentRegisteredContractMismatch", toolName);
  }
  return registered;
}
var NativeBusinessComponentExecutor = class {
  host;
  store;
  prepared = /* @__PURE__ */ new WeakMap();
  sourceRevalidation = /* @__PURE__ */ new WeakMap();
  constructor(host, store) {
    this.host = host;
    this.store = store;
  }
  checkConnection(run, signal) {
    checkBusinessComponentConnection(this.host, run, signal);
  }
  tool(name, run, signal, frozenHash) {
    if (name === currentCopilotDeploymentTool || name === legacyCopilotDeploymentTool) {
      requireValue(frozenHash !== void 0, "BusinessComponentRegisteredContractMismatch", name);
      return checkCopilotDeploymentBinding(this.host, run, { toolName: name, contractHash: frozenHash }, signal);
    }
    this.checkConnection(run, signal);
    const registered = registeredTool(name);
    requireValue(this.host.declarationHash(registered), "BusinessComponentToolUnavailable", name);
    requireValue(frozenHash === void 0 || frozenHash === hashes[name], "BusinessComponentRegisteredContractMismatch", name);
    return registered;
  }
  async read(name, args, run, signal) {
    const tool2 = this.tool(name, run, signal);
    let response2;
    try {
      response2 = await this.host.read(tool2, args, run, signal);
    } catch (error2) {
      signal?.throwIfAborted();
      if (error2 instanceof ProtocolError && error2.code === "PermissionDenied")
        throw error2;
      requireValue(false, "BusinessComponentHostReadFailed", name);
    }
    this.tool(name, run, signal);
    requireValue(!isMcpPermissionDenied(response2), "PermissionDenied", name);
    return response2;
  }
  async authorize(context, intent, signal) {
    const { run, scope: scope2, actionKey, attempt } = context;
    this.checkConnection(run, signal);
    text(actionKey, "actionKey");
    requireValue(Number.isSafeInteger(attempt) && attempt > 0, "BusinessComponentInvalidAttempt", "attempt");
    const request = deepFreeze(structuredClone({ run, scope: scope2, actionKey, attempt, intent }));
    assertAkAgentSecretFree(request);
    const target2 = targetOf(request.intent);
    checkBusinessComponentScope(request.scope);
    if (target2)
      checkBusinessComponentScope(target2);
    const approval = await this.host.approveAction(request, signal);
    requireValue(approval && same23(approval.run, run) && approval.approvalHash === digest2(request), "BusinessComponentActionNotApproved", "intent");
    const sourceQuery = request.intent.operation === "QueryAppChatDeployments" && request.intent.sourceCopilotId !== void 0;
    if (this.host.manageApplication && (sourceQuery || !["List", "Read", "ListDeployments", "QueryAppChatDeployments", "ReconcileSave", "ReconcileDeploymentAccess"].includes(intent.operation))) {
      let subjectId;
      for (const app of target2 && !sourceQuery && !same23(request.scope, target2) ? [request.scope, target2] : [request.scope]) {
        this.checkConnection(run, signal);
        const manage = await this.host.manageApplication(run, app, signal);
        if (manage === void 0)
          continue;
        requireValue(manage && manage.role === "Manage" && same23(manage.run, run) && same23(manage.scope, app), "BusinessComponentManageUnconfirmed", "scope");
        const subject = int64(manage.subjectId, "subjectId");
        requireValue(subjectId === void 0 || subjectId === subject, "BusinessComponentManageSubjectMismatch", "scope");
        subjectId = subject;
      }
    }
    this.checkConnection(run, signal);
    return request;
  }
  async baseline(context, componentType, componentId, signal) {
    const args = { applicationId: context.scope.applicationId, componentType, componentId: int64(componentId) };
    const read3 = { run: context.run, arguments: args, response: await this.read("appbuilder_component_get", args, context.run, signal) };
    readBusinessComponentDetail(context.scope, componentType, componentId, read3);
    return deepFreeze(structuredClone(read3));
  }
  async listComponents(context, componentType, signal) {
    requireKind(componentType);
    const { run, scope: scope2 } = await this.authorize(context, { operation: "List", componentType }, signal);
    const response2 = await this.read("appbuilder_component_list", { applicationId: scope2.applicationId, componentType }, run, signal);
    return deepFreeze(readBusinessComponentSummaries(scope2, response2));
  }
  async readComponent(context, componentType, resourceId, signal) {
    requireKind(componentType);
    int64(resourceId);
    const request = await this.authorize(context, { operation: "Read", componentType, resourceId }, signal);
    const read3 = await this.baseline(request, componentType, resourceId, signal);
    return deepFreeze(readBusinessComponentDetail(request.scope, componentType, resourceId, read3));
  }
  async listDeployments(context, sourceCopilotId, signal) {
    const filter = sourceCopilotId === void 0 ? {} : { sourceCopilotId: int64(sourceCopilotId) };
    const { run, scope: scope2 } = await this.authorize(context, { operation: "ListDeployments", ...filter }, signal);
    const response2 = await this.read("appbuilder_copilot_deployments_list", { applicationId: scope2.applicationId, ...filter }, run, signal);
    return deepFreeze(readBusinessCopilotDeployments(scope2, response2, filter.sourceCopilotId));
  }
  async queryAppChatDeployments(context, target2, sourceCopilotId, signal) {
    const filter = sourceCopilotId === void 0 ? {} : { sourceCopilotId: int64(sourceCopilotId) };
    const request = await this.authorize(context, { operation: "QueryAppChatDeployments", target: target2, ...filter }, signal);
    requireValue(request.intent.operation === "QueryAppChatDeployments", "BusinessComponentDeploymentIntentMismatch", "intent");
    const destination = request.intent.target;
    if (filter.sourceCopilotId)
      await this.baseline(request, "Copilot", filter.sourceCopilotId, signal);
    const response2 = await this.read("appbuilder_copilot_deployments_list", { applicationId: destination.applicationId, ...filter }, request.run, signal);
    return deepFreeze(readBusinessCopilotDeployments(destination, response2, filter.sourceCopilotId));
  }
  async authorizeStandaloneDeployment(context, intent, signal) {
    const request = await this.authorize(context, { ...intent, operation: "StandaloneDeployment" }, signal);
    resolveCopilotDeploymentBinding(this.host, request.run, signal);
    for (const name of ["appbuilder_component_get", "appbuilder_component_permissions_get", "appbuilder_component_permissions_apply"])
      this.tool(name, request.run, signal);
    requireValue(request.intent.operation === "StandaloneDeployment", "BusinessComponentDeploymentIntentMismatch", "intent");
    const { target: target2, deploymentId, resourceId } = request.intent;
    if (!deploymentId) {
      const response2 = await this.read("appbuilder_copilot_deployments_list", { applicationId: target2.applicationId, sourceCopilotId: resourceId }, request.run, signal);
      const deployments = readBusinessCopilotDeployments(target2, response2, resourceId);
      requireValue(deployments.items.length === 0, "AppChatExistingDeploymentIdRequired", "deploymentId");
      requireValue(deployments.isComplete, "AppChatDeploymentInventoryIncomplete", "deploymentId");
    }
  }
  async restoreClaimedAction(run, actionKey, requestHash) {
    this.checkConnection(run);
    return this.store.restoreClaimed(run, actionKey, requestHash);
  }
  async ids(run, count, signal) {
    if (!count)
      return [];
    const response2 = await this.read("utils_generate_ids", { count }, run, signal);
    try {
      return decodeBusinessIdAllocation(response2, count);
    } catch {
      requireValue(false, "BusinessComponentAllocationMismatch", "allocation");
    }
  }
  async prepareSave(context, intent, build, signal) {
    requireKind(intent.componentType);
    const request = await this.authorize(context, intent, signal);
    const approved = request.intent;
    requireValue(approved.operation === "Create" || approved.operation === "Update", "BusinessComponentSaveIntentMismatch", "operation");
    const { componentType, childCount, operation: operation4, knowledgeSourceIds } = approved;
    const knowledgeCreate = componentType === "Knowledge" && operation4 === "Create";
    const childrenKey = componentType === "Knowledge" ? "Datas" : componentType === "CustomService" ? null : "Components";
    const plan2 = operation4 === "Update" ? approved.agentUpdatePlan : void 0;
    const maxChildren = componentType === "Knowledge" ? 50 : childrenKey && (operation4 === "Create" || plan2) ? 999 : 0;
    requireValue((knowledgeCreate ? approved.enabledKnowledge === true : !Object.hasOwn(approved, "enabledKnowledge")) && (!plan2 || childrenKey === "Components" && plan2.AddedComponents?.length === childCount) && (knowledgeSourceIds === void 0 || componentType === "Knowledge" && Array.isArray(knowledgeSourceIds) && new Set(knowledgeSourceIds).size === knowledgeSourceIds.length && knowledgeSourceIds.every((id3) => int64(id3))) && Number.isInteger(childCount) && childCount >= 0 && childCount <= maxChildren, "BusinessComponentSaveIntentMismatch", "intent");
    const { run, scope: scope2 } = request;
    const resourceManifestHash = context.catalog.lock?.manifestSha256;
    const contract4 = { run, componentType, response: await this.read("appbuilder_component_contract", { componentType }, run, signal) };
    const schemaHash2 = contentHash(readBusinessComponentContract(contract4.response, componentType));
    const allocated = await this.ids(run, childCount + (operation4 === "Create" ? 1 : 0), signal);
    const resourceId = operation4 === "Create" ? int64(allocated.shift()) : int64(approved.resourceId);
    requireValue(resourceId !== scope2.applicationId && !allocated.includes(resourceId) && !allocated.includes(scope2.applicationId), "BusinessComponentAllocationMismatch", "allocation");
    const baseline = operation4 === "Update" ? await this.baseline(request, componentType, resourceId, signal) : void 0;
    const prior = baseline && readBusinessComponentDetail(scope2, componentType, resourceId, baseline);
    const call = await build(deepFreeze({ resourceId, childIds: allocated, contract: contract4, ...baseline ? { baseline } : {} }));
    const action = call.action;
    requireValue(action.operation === operation4 && action.resourceId === resourceId && action.arguments.componentType === componentType && action.schemaHash === schemaHash2 && action.baselineHash === (prior && contentHash(prior)) && action.agentUpdatePlanHash === (plan2 && digest2(plan2)) && action.resourceManifestHash === resourceManifestHash, "BusinessComponentSaveIntentMismatch", "prepared");
    if (childrenKey) {
      const records = (value) => (value?.[childrenKey] ?? []).map((item) => object(item, childrenKey));
      const sources = records(action.arguments.detail), existing = records(prior);
      const oldIds = new Set(existing.map((item) => item.ID));
      requireValue(same23(sources.map((item) => item.ID).filter((id3) => !oldIds.has(id3)).sort(), [...allocated].sort()), "BusinessComponentAllocationMismatch", childrenKey);
      if (componentType === "Knowledge") {
        const effective = new Set(sources.map((source2) => int64(source2.Source, "source.Source")));
        requireValue(existing.every((source2) => effective.has(int64(source2.Source, "baseline.Source"))), "BusinessKnowledgeSourceRemoved", childrenKey);
        if (knowledgeSourceIds !== void 0) {
          const expected = /* @__PURE__ */ new Set([...knowledgeSourceIds.map((id3) => int64(id3)), ...existing.map((source2) => int64(source2.Source))]);
          requireValue(same23([...effective].sort(), [...expected].sort()), "BusinessKnowledgeSourceScopeMismatch", childrenKey);
        }
      }
    }
    return this.register(call, request);
  }
  async prepareAgentArtifact(context, intent, resolveArtifact, signal) {
    const approved = deepFreeze(structuredClone(intent));
    requireValue(approved.componentType === "AIAgent" || approved.componentType === "Copilot", "BusinessComponentSaveIntentMismatch", "intent");
    const validation2 = this.host.agentValidation;
    requireValue(validation2, "BusinessAgentHostValidationUnavailable", "agentValidation");
    const validateBindings2 = validation2.validateBindings, updatePlanPrimitives = validation2.updatePlanPrimitives;
    const checkValidation = () => {
      this.checkConnection(context.run, signal);
      requireValue(this.host.agentValidation === validation2 && validation2.validateBindings === validateBindings2 && validation2.updatePlanPrimitives === updatePlanPrimitives, "BusinessAgentHostValidationChanged", "agentValidation");
    };
    const trustedValidation = { updatePlanPrimitives, validateBindings: async (...args) => {
      checkValidation();
      const [, definition, baseline, bindingSignal] = args;
      const variableTypes = (draft) => ["InputVariables", "OutputVariables"].map((direction) => (draft?.[direction] ?? []).filter((item) => item?.Id).map((item) => [item.Id, item.Type]));
      const variablesChanged = baseline !== null && !same23(variableTypes(definition.Draft), variableTypes(baseline.Draft));
      for (const component of definition.Components ?? []) {
        if (!component)
          continue;
        const original = baseline?.Components?.find((item) => item?.ID === component.ID);
        if (original && original.Source === component.Source && original.Settings.getRawText() === component.Settings.getRawText() && (component.Type !== 2 || !variablesChanged))
          continue;
        if (component.Type === 2 && component.SubType === 1) {
          const settings2 = nativeNodeObject(component.Settings);
          requireValue(settings2, "BusinessAgentToolSourceValidationUnavailable", "Components.Settings");
          const sourceData = object(JSON.parse(component.Settings.getProperty("Data").getRawText()), "Components.Settings.Data");
          const componentId2 = int64(sourceData.Value, "Components.Settings.Data.Value");
          requireValue(typeof sourceData.AppID === "number" && Number.isSafeInteger(sourceData.AppID) && sourceData.AppID > 0, "BusinessAgentSourceScopeInvalid", "Components.Settings.Data.AppID");
          const scope3 = { applicationId: int64(sourceData.ListSetID), listSetId: int64(sourceData.ListSetID), appId: sourceData.AppID };
          const readArgs2 = { applicationId: scope3.applicationId, componentType: "AIAgent", componentId: componentId2 };
          const response3 = await this.read("appbuilder_component_get", readArgs2, context.run, bindingSignal);
          const detail2 = readBusinessComponentDetail(scope3, "AIAgent", componentId2, { arguments: readArgs2, response: response3 });
          const sourceSchema2 = native_agent_copilot_generated_default.nativeSchemas.AIAgent;
          const source2 = nativeDefinition(decodeAkAgentCarrier(detail2, "AIAgent", sourceSchema2), "AIAgent", sourceSchema2);
          const initialized = completeNativeAkAgentSelectedSourceBindings(prepareCompleteNativeAkAgentSelectedSource(settings2), source2, { appId: scope3.appId, listSetId: scope3.listSetId }, /* @__PURE__ */ new Map());
          const runType = component.Settings.tryGetProperty("runType");
          if (runType?.valueKind === "String" && runType.getString() === "2")
            initialized.delete("Outputs");
          requireValue(nativeJsonNodeDeepEquals(component.Settings, initialized), "BusinessAgentSourceBindingsInvalid", "Components.Settings");
          continue;
        }
        if (component.Type === 2 && [3, 4, 5, 6].includes(component.SubType)) {
          const settings2 = nativeNodeObject(component.Settings);
          requireValue(settings2, "BusinessAgentToolSourceValidationUnavailable", "Components.Settings");
          const source2 = object(JSON.parse(component.Settings.getProperty("Data").getRawText()), "Components.Settings.Data");
          const listId = int64(source2.Value, "Components.Settings.Data.Value");
          requireValue(source2.AppID === context.scope.appId && source2.ListSetID === context.scope.listSetId, "BusinessAgentListSourceInvalid", "Components.Settings.Data");
          const response3 = await this.read("appbuilder_list_metadata_get", { applicationId: context.scope.applicationId, listId }, context.run, bindingSignal);
          const body = object(parseMcpBody(response3), "metadata"), data3 = object(body.Data, "metadata.Data");
          requireValue(body.Status === 0 && data3.ListId === listId && data3.ListSetId === context.scope.listSetId && data3.AppId === context.scope.appId && data3.Type === 1 && Array.isArray(data3.Fields), "BusinessAgentListSourceInvalid", "metadata");
          const write = component.SubType !== 3;
          requireValue(!write || data3.ReadOnly === false, "BusinessAgentListReadOnlyOrUnknown", "metadata.ReadOnly");
          const fields = data3.Fields.map((item) => {
            const entry = object(item, "field"), field = object(entry.Definition, "field.Definition");
            if (field.ListID !== listId || field.Status !== 1)
              return null;
            requireValue(!write || typeof entry.ReadOnly === "boolean", "BusinessAgentFieldReadOnlyUnknown", "field.ReadOnly");
            return {
              FieldID: null,
              FieldName: text(field.FieldName, "FieldName"),
              InternalName: null,
              Type: text(field.Type, "Type"),
              DisplayName: text(field.DisplayName, "DisplayName"),
              IsUnique: false,
              IsSystem: false,
              ReadOnly: entry.ReadOnly === true,
              Rules: new NativeJsonElement("{}"),
              DefaultValue: null
            };
          }).filter((field) => field !== null);
          const metadata2 = {
            AppId: context.scope.appId,
            ListSetId: context.scope.listSetId,
            ListId: listId,
            Title: null,
            Type: 1,
            TypeName: null,
            ReadOnly: false,
            Fields: fields,
            ObjectIndex: null,
            LayoutView: null,
            IsVerRecord: false
          };
          const initialized = initializeCompleteNativeAkAgentListBindings(settings2, metadata2, component.SubType);
          requireValue(nativeJsonNodeDeepEquals(component.Settings, initialized), "BusinessAgentListNotInitialized", "Components.Settings");
          continue;
        }
        if (component.Type === 2 && component.SubType === 11) {
          const settings2 = nativeNodeObject(component.Settings);
          const mode = component.Settings.tryGetProperty("generateMode");
          const templates = component.Settings.tryGetProperty("templateFiles");
          requireValue(settings2 && mode?.valueKind === "String" && mode.getString() === "generate" && (templates === void 0 || templates.valueKind === "Null" || templates.valueKind === "Array" && templates.getArrayLength() === 0), "BusinessAgentToolSourceValidationUnavailable", "Components");
          const initialized = initializeCompleteNativeAkAgentDocumentSettings(settings2, () => {
            throw new ProtocolError("BusinessAgentToolSourceValidationUnavailable", "Components");
          });
          requireValue(nativeJsonNodeDeepEquals(component.Settings, initialized), "BusinessAgentDocumentNotInitialized", "Components.Settings");
          continue;
        }
        requireValue(component.Type === 1, "BusinessAgentToolSourceValidationUnavailable", "Components");
        const settings = object(JSON.parse(component.Settings.getRawText()), "Components.Settings");
        const match = typeof settings.Category === "string" ? settings.Category.match(/^(\d+)_(\d+)$/) : null;
        requireValue(match && Number.isSafeInteger(Number(match[1])) && Number(match[1]) > 0, "BusinessAgentKnowledgeScopeInvalid", "Components.Settings.Category");
        const scope2 = { applicationId: int64(match[2]), listSetId: int64(match[2]), appId: Number(match[1]) };
        const componentId = int64(component.Source, "Components.Source");
        const readArgs = { applicationId: scope2.applicationId, componentType: "Knowledge", componentId };
        const response2 = await this.read("appbuilder_component_get", readArgs, context.run, bindingSignal);
        readBusinessComponentDetail(scope2, "Knowledge", componentId, { arguments: readArgs, response: response2 });
      }
      await validateBindings2.apply(validation2, args);
      checkValidation();
    } };
    let revalidate;
    const call = await this.prepareSave(context, approved, async (inputs) => {
      const { resourceId, contract: contract4, baseline } = inputs;
      requireValue(approved.operation === "Create" || baseline, "BusinessComponentBaselineRequiredForUpdate", "baseline");
      const original = approved.operation === "Update" ? { operation: "Update", baseline, plan: approved.agentUpdatePlan } : { operation: "Create" };
      const artifact = deepFreeze(structuredClone(await resolveArtifact(inputs, signal)));
      checkValidation();
      const validateModel = async (modelSignal) => {
        if (approved.operation !== "Create")
          return;
        const carrier = object(artifact, "artifact");
        requireValue(typeof carrier.Draft === "string", "BusinessAgentArtifactInvalid", "Draft");
        const draft = object(JSON.parse(carrier.Draft), "Draft");
        const model = object(draft.Model, "Draft.Model");
        const response2 = await this.read("appbuilder_component_contract", { componentType: approved.componentType, includeModelOptions: true }, context.run, modelSignal);
        requireValue(response2.isError !== true, "AkAgentModelOptionsUnavailable", "contract");
        const body = parseMcpBody(response2);
        requireValue(object(body, "contract").Type === approved.componentType, "AkAgentModelOptionsUnavailable", "contract.Type");
        validateHostModelOptions(model, body);
      };
      await validateModel(signal);
      const input2 = { ...original, kind: approved.componentType, resourceId, contract: contract4, artifact };
      const prepared2 = await prepareScopedNativeAgentArtifact(context, input2, trustedValidation, signal);
      revalidate = async (submitSignal) => {
        await validateModel(submitSignal);
        const fresh = await prepareScopedNativeAgentArtifact(context, input2, trustedValidation, submitSignal);
        requireValue(fresh.requestHash === prepared2.requestHash, "BusinessAgentSourceChanged", "artifact");
      };
      return prepared2;
    }, signal);
    requireValue(revalidate, "BusinessAgentHostValidationUnavailable", "agentValidation");
    this.sourceRevalidation.set(call, revalidate);
    return call;
  }
  /** The host approves the exact template hash; allocated IDs are substituted only after approval. */
  async prepareAgentArtifactTemplate(context, intent, template, signal) {
    const fixed = deepFreeze(structuredClone(template));
    assertJson(fixed);
    const approved = { ...intent, artifactTemplateHash: digest2(fixed) };
    return this.prepareAgentArtifact(context, approved, async ({ resourceId, childIds }) => {
      const artifact = structuredClone(object(fixed, "artifactTemplate"));
      requireValue(artifact.ID === (intent.operation === "Create" ? "@allocated:root" : resourceId), "BusinessAgentTemplateIdentityMismatch", "artifactTemplate.ID");
      artifact.ID = resourceId;
      requireValue(Array.isArray(artifact.Components), "BusinessAgentTemplateInvalid", "artifactTemplate.Components");
      const used = /* @__PURE__ */ new Set();
      for (const value of artifact.Components) {
        const component = object(value, "artifactTemplate.Components");
        if (typeof component.ID !== "string" || !component.ID.startsWith("@allocated:"))
          continue;
        const indexText = component.ID.slice("@allocated:".length);
        requireValue(/^(0|[1-9]\d*)$/.test(indexText), "BusinessAgentTemplateAllocationMismatch", "Components.ID");
        const index = Number(indexText);
        requireValue(Number.isSafeInteger(index) && index < childIds.length && !used.has(index), "BusinessAgentTemplateAllocationMismatch", "Components.ID");
        component.ID = childIds[index];
        used.add(index);
      }
      requireValue(used.size === childIds.length, "BusinessAgentTemplateAllocationMismatch", "Components.ID");
      assertJson(artifact);
      return artifact;
    }, signal);
  }
  async prepareDefinition(context, intent, resolveEditorResult, signal) {
    return this.prepareSave(context, intent, async (inputs) => {
      const { resourceId, childIds, contract: contract4, baseline } = inputs;
      const { kind: kind2, ...result } = await resolveEditorResult(inputs, signal);
      requireValue(kind2 === contract4.componentType, "BusinessComponentSaveIntentMismatch", "editor");
      const original = baseline ? { operation: "Update", baseline } : { operation: "Create" };
      if (kind2 === "Knowledge" && "edit" in result)
        return prepareScopedKnowledgeSave(context, {
          ...result,
          ...original,
          resourceId,
          allocatedSourceIds: childIds,
          contract: contract4
        }, signal);
      if (kind2 === "CustomService" && "artifact" in result)
        return prepareScopedCustomServiceSave(context, {
          ...result,
          ...original,
          resourceId,
          contract: contract4
        }, signal);
      if ((kind2 === "AIAgent" || kind2 === "Copilot") && baseline && "edits" in result)
        return prepareScopedAkAgentSave(context, { operation: "Update", kind: kind2, baseline, resourceId, edits: result.edits }, contract4, signal);
      if ((kind2 === "AIAgent" || kind2 === "Copilot") && !baseline && "definition" in result && result.definition.kind === kind2) {
        requireValue(result.definition.kind !== "Copilot" || !result.definition.modelSelection, "BusinessAgentHostArtifactRequired", "modelSelection");
        return prepareScopedAkAgentSave(context, { operation: "Create", resourceId, definition: result.definition }, contract4, signal);
      }
      requireValue(false, "BusinessComponentSaveIntentMismatch", "editor");
    }, signal);
  }
  async preparePublish(context, componentType, resourceId, afterSave, signal) {
    requireValue(["AIAgent", "Copilot", "CustomService"].includes(componentType), "BusinessComponentNotPublishable", "componentType");
    int64(resourceId);
    const request = await this.authorize(context, {
      operation: "Publish",
      componentType,
      resourceId,
      ...afterSave ? { afterSave: afterSave.requestHash } : {}
    }, signal);
    if (afterSave) {
      const call2 = prepareBusinessComponentPublishAfterSave(context, componentType, resourceId, afterSave);
      const receipt = await this.store.lookup(afterSave);
      requireValue(receipt?.status === "ReadVerified" || receipt?.status === "Acknowledged", "BusinessComponentSaveDependencyUnverified", "afterSave");
      return this.register(call2, request);
    }
    const call = prepareScopedBusinessComponentPublish(context, componentType, resourceId, await this.baseline(context, componentType, resourceId, signal));
    return this.register(call, request);
  }
  async confirmedDisabled(context, resourceId, target2, disabled) {
    const action = disabled.action;
    requireValue(same23(disabled.run, context.run) && same23(disabled.scope, context.scope) && disabled.actionKey !== context.actionKey && action.operation === "Deploy" && action.resourceId === resourceId && action.arguments.status === "Disabled" && action.arguments.sourceApplicationId === context.scope.applicationId && action.arguments.sourceCopilotId === resourceId && action.arguments.targetApplicationId === target2.applicationId && action.targetAppId === target2.appId, "BusinessComponentDeploymentDependencyMismatch", "disabled");
    const receipt = await this.store.lookup(disabled);
    requireValue(receipt?.status === "Deployed" && receipt.deploymentStatus === "Disabled", "BusinessComponentDisabledUnverified", "disabled");
    return { deploymentId: receipt.deploymentId, sourceHash: action.baselineHash };
  }
  async prepareDeploymentAccess(context, resourceId, target2, disabled, access2, signal) {
    const { deploymentId, sourceHash: sourceHash2 } = await this.confirmedDisabled(context, resourceId, target2, disabled);
    const request = await this.authorize(context, {
      operation: "ConfigureDeploymentAccess",
      resourceId,
      deploymentId,
      target: target2,
      disabledRequestHash: disabled.requestHash,
      access: access2
    }, signal);
    const intent = request.intent;
    requireValue(intent.operation === "ConfigureDeploymentAccess", "BusinessComponentDeploymentIntentMismatch", "intent");
    const snapshot = await this.readDeploymentAccess(request.run, intent, signal);
    const configuration2 = prepareComponentPermissionChanges(snapshot, { Mode: intent.access.Mode, Read: intent.access.Read });
    requireValue(configuration2.Type === "DeploymentAccess" && accessMatches(configuration2, intent.access), "CopilotDeploymentAccessUnconfirmed", "access");
    return this.register(bindCopilotDeploymentAccess(request, {
      resourceId,
      targetAppId: target2.appId,
      baselineHash: sourceHash2,
      disabledRequestHash: disabled.requestHash,
      permissionBaselineHash: digest2(snapshot),
      arguments: {
        applicationId: intent.target.applicationId,
        component: "CopilotDeployment",
        componentId: deploymentId,
        configuration: configuration2
      }
    }), request);
  }
  async prepareEnableDeployment(context, resourceId, target2, disabled, accessAction, signal) {
    requireValue(accessAction.action.operation === "ConfigureDeploymentAccess", "BusinessComponentAccessDependencyMismatch", "access");
    return this.prepareDeployment(context, resourceId, target2, { disabled, accessAction }, signal);
  }
  async prepareDeployment(context, resourceId, target2, option, signal) {
    let intent;
    let stage;
    let disabledSourceHash;
    if (option && "disabled" in option) {
      const { disabled, accessAction } = option;
      const { deploymentId, sourceHash: sourceHash2 } = await this.confirmedDisabled(context, resourceId, target2, disabled);
      disabledSourceHash = sourceHash2;
      const action = accessAction?.action;
      requireValue(action?.operation === "ConfigureDeploymentAccess" && same23(accessAction.run, context.run) && same23(accessAction.scope, context.scope) && accessAction.actionKey !== context.actionKey && action.resourceId === resourceId && action.disabledRequestHash === disabled.requestHash && action.baselineHash === sourceHash2 && action.arguments.componentId === deploymentId && action.arguments.applicationId === target2.applicationId && action.targetAppId === target2.appId, "BusinessComponentAccessDependencyMismatch", "access");
      const access2 = action.arguments.configuration;
      const result = await this.store.lookup(accessAction);
      requireValue(result?.status === "Applied" || result?.status === "AccessReadVerified", "BusinessComponentAccessDependencyUnverified", "access");
      intent = {
        operation: "EnableDeployment",
        resourceId,
        deploymentId,
        target: target2,
        disabledRequestHash: disabled.requestHash,
        access: access2,
        accessRequestHash: accessAction.requestHash
      };
    } else {
      const published = option && "afterPublish" in option ? option.afterPublish : void 0;
      const deploymentId = option && "existingDeploymentId" in option ? int64(option.existingDeploymentId, "deploymentId") : void 0;
      if (published) {
        const action = published.action;
        requireValue(same23(published.run, context.run) && same23(published.scope, context.scope) && published.actionKey !== context.actionKey && action.operation === "Publish" && action.arguments.kind === "Copilot" && action.resourceId === resourceId, "BusinessComponentPublicationDependencyMismatch", "afterPublish");
        const receipt = await this.store.lookup(published);
        requireValue(receipt?.status === "Published", "BusinessComponentPublicationDependencyUnverified", "afterPublish");
      }
      intent = {
        operation: "DeployDisabled",
        resourceId,
        target: target2,
        ...published ? { afterPublish: published.requestHash } : {},
        ...deploymentId ? { deploymentId } : {}
      };
    }
    const request = await this.authorize(context, intent, signal);
    if (request.intent.operation === "EnableDeployment") {
      await this.verifyAccess(request.run, request.intent, signal);
      stage = { deploymentId: request.intent.deploymentId, access: request.intent.access };
    }
    requireValue(request.intent.operation === "DeployDisabled" || request.intent.operation === "EnableDeployment", "BusinessComponentDeploymentIntentMismatch", "action");
    if (request.intent.operation === "DeployDisabled" && request.intent.deploymentId)
      stage = { deploymentId: request.intent.deploymentId };
    const binding2 = resolveCopilotDeploymentBinding(this.host, request.run, signal);
    const call = bindCopilotDeployment(request, resourceId, await this.baseline(request, "Copilot", resourceId, signal), request.intent.target, stage, binding2);
    this.tool(call.toolName, request.run, signal, call.action.contractHash);
    requireValue(!disabledSourceHash || call.action.baselineHash === disabledSourceHash, "BusinessComponentBaselineChanged", "source");
    return this.register(call, request);
  }
  async readDeploymentAccess(run, intent, signal) {
    const target2 = accessTarget(intent);
    exact(intent.access, ["Type", "Mode", "Read"], [], "access");
    requireValue(intent.access.Type === "DeploymentAccess" && Array.isArray(intent.access.Read), "CopilotDeploymentAccessUnconfirmed", "access");
    for (const principal of intent.access.Read)
      exact(principal, ["Kind"], ["ID", "Ref", "GroupScope", "GroupApplication", "Name"], "access.Read");
    validatePermissionConfiguration(target2, intent.access);
    const response2 = await this.read("appbuilder_component_permissions_get", {
      applicationId: intent.target.applicationId,
      component: target2.Component,
      componentId: target2.ID
    }, run, signal);
    let snapshot;
    try {
      snapshot = object(parseMcpBody(response2), "permissions");
    } catch {
      requireValue(false, "CopilotDeploymentAccessUnconfirmed", "access");
    }
    assertAkAgentSecretFree(snapshot);
    validateComponentPermissionSnapshot(target2, snapshot, false);
    exact(snapshot.Configuration, ["Type", "Mode", "Read"], [], "permissions.Configuration");
    return snapshot;
  }
  async verifyAccess(run, intent, signal) {
    const { Configuration: current } = await this.readDeploymentAccess(run, intent, signal);
    requireValue(current.Type === "DeploymentAccess" && accessMatches(current, intent.access), "CopilotDeploymentAccessUnconfirmed", "access");
  }
  register(call, request) {
    requireValue(isPreparedScopedBusinessAction(call) && same23(call.scope, request.scope) && call.actionKey === request.actionKey && call.attempt === request.attempt, "BusinessComponentNotPrepared", "action");
    checkScopedBusinessAction(call, request.run, call.requestHash);
    this.prepared.set(call, request);
    return call;
  }
  async submit(call, signal) {
    const request = this.prepared.get(call);
    requireValue(request, "BusinessComponentNotPrepared", "action");
    const { run, intent } = request, { action } = call;
    requireValue(action.operation !== "Deploy" || action.bindingEvidence === void 0, "BusinessComponentRegisteredContractMismatch", call.toolName);
    requireValue(!await this.store.lookup(call), "BusinessComponentAlreadyClaimed", "action");
    await this.authorize(request, intent, signal);
    const toolName = this.tool(call.toolName, run, signal, action.contractHash);
    const permit = await this.host.confirmWrite(toolName, call, signal);
    requireValue(permit && same23(permit.run, run) && permit.requestHash === call.requestHash, "BusinessComponentPermitMismatch", "action");
    if (intent.operation === "EnableDeployment")
      await this.verifyAccess(run, intent, signal);
    await this.sourceRevalidation.get(call)?.(signal);
    this.tool(call.toolName, run, signal, action.contractHash);
    return this.store.dispatch(call, async () => {
      this.tool(call.toolName, run, signal, action.contractHash);
      const response2 = await permit.invoke(signal);
      this.checkConnection(run, signal);
      return observeScopedBusinessComponentResponse(call, run, call.requestHash, response2);
    });
  }
  async reconcileSave(context, call, signal) {
    const { action } = call;
    if (action.operation === "Deploy") {
      checkScopedBusinessAction(call, context.run, call.requestHash);
      requireValue(same23(context.scope, call.scope) && context.actionKey !== call.actionKey, "BusinessComponentReadbackUnsupported", "action");
      const { targetApplicationId: applicationId, sourceCopilotId } = action.arguments;
      const target2 = { applicationId, listSetId: applicationId, appId: action.targetAppId };
      const { run } = await this.authorize(context, {
        operation: "ReconcileDeployment",
        resourceId: action.resourceId,
        target: target2,
        requestHash: call.requestHash
      }, signal);
      const current2 = await this.store.lookup(call);
      requireValue(current2, "BusinessComponentClaimMissing", "action");
      if (current2.status !== "Unknown" || !("pendingDeploymentId" in current2))
        return current2;
      const deploymentsResponse = await this.read("appbuilder_copilot_deployments_list", { applicationId, sourceCopilotId }, run, signal);
      const permissionsResponse = await this.read("appbuilder_component_permissions_get", { applicationId, component: "CopilotDeployment", componentId: int64(current2.pendingDeploymentId) }, run, signal);
      const evidence = { deploymentsResponse, permissionsResponse };
      assertJson(evidence);
      return this.store.reconcileDeployment(call, evidence);
    }
    requireValue((action.operation === "Create" || action.operation === "Update") && same23(context.scope, call.scope) && context.actionKey !== call.actionKey, "BusinessComponentReadbackUnsupported", "action");
    const { componentType } = action.arguments;
    checkScopedBusinessAction(call, context.run, call.requestHash);
    await this.authorize(context, { operation: "ReconcileSave", componentType, resourceId: action.resourceId, requestHash: call.requestHash }, signal);
    const current = await this.store.lookup(call);
    requireValue(current, "BusinessComponentClaimMissing", "action");
    if (current.status !== "Unknown")
      return current;
    let observed;
    try {
      observed = await this.baseline(context, componentType, action.resourceId, signal);
    } catch (error2) {
      signal?.throwIfAborted();
      if (error2 instanceof ProtocolError && error2.code === "PermissionDenied")
        throw error2;
      return current;
    }
    const detail2 = readBusinessComponentDetail(context.scope, componentType, action.resourceId, observed);
    const definitionHash = contentHash(detail2);
    if (definitionHash !== contentHash(action.arguments.detail))
      return current;
    return this.store.recordReadback(call, {
      status: "ReadVerified",
      resourceId: action.resourceId,
      definitionHash,
      responseHash: contentHash(parseMcpBody(observed.response)),
      requestHash: call.requestHash
    });
  }
  async reconcileDeploymentAccess(context, call, signal) {
    const { action } = call;
    requireValue(action.operation === "ConfigureDeploymentAccess" && same23(context.scope, call.scope) && context.actionKey !== call.actionKey, "BusinessComponentReadbackUnsupported", "action");
    checkScopedBusinessAction(call, context.run, call.requestHash);
    const { applicationId, componentId, configuration: configuration2 } = action.arguments;
    const intent = {
      operation: "ReconcileDeploymentAccess",
      resourceId: action.resourceId,
      deploymentId: componentId,
      target: { applicationId, listSetId: applicationId, appId: action.targetAppId },
      disabledRequestHash: action.disabledRequestHash,
      access: configuration2,
      requestHash: call.requestHash
    };
    const request = await this.authorize(context, intent, signal);
    const current = await this.store.lookup(call);
    requireValue(current, "BusinessComponentClaimMissing", "action");
    if (current.status !== "Unknown" && current.status !== "Applied")
      return current;
    const snapshot = await this.readDeploymentAccess(request.run, intent, signal);
    if (snapshot.Configuration.Type !== "DeploymentAccess" || !accessMatches(snapshot.Configuration, configuration2))
      return current;
    return this.store.recordReadback(call, {
      status: "AccessReadVerified",
      requestHash: call.requestHash,
      responseHash: digest2(snapshot),
      deploymentId: componentId
    });
  }
};

// dist/runtime/native-business-component-store.js
import { join as join15 } from "node:path";
function decodeOutcome(value, call) {
  const result = exact(value, ["status", "requestHash"], [
    "responseHash",
    "resourceId",
    "definitionHash",
    "identityConfirmed",
    "deploymentId",
    "deploymentStatus",
    "pendingDeploymentId",
    "originalResponseHash"
  ], "outcome");
  checkScopedBusinessAction(call, call.run, sha256(result.requestHash));
  const { action } = call;
  const save = action.operation === "Create" || action.operation === "Update";
  switch (result.status) {
    case "Unknown":
      exact(result, ["status", "requestHash"], ["originalResponseHash", "pendingDeploymentId"], "outcome");
      if (result.pendingDeploymentId !== void 0) {
        const id3 = int64(result.pendingDeploymentId);
        requireValue(action.operation === "Deploy" && (!action.arguments.deploymentId || action.arguments.deploymentId === id3), "BusinessComponentOutcomeMismatch", "outcome");
      }
      break;
    case "PermissionDenied":
      exact(result, ["status", "requestHash", "responseHash"], ["originalResponseHash"], "outcome");
      break;
    case "Acknowledged":
      exact(result, ["status", "requestHash", "responseHash", "identityConfirmed"], ["originalResponseHash"], "outcome");
      requireValue(save && typeof result.identityConfirmed === "boolean", "BusinessComponentOutcomeMismatch", "outcome");
      break;
    case "ReadVerified": {
      exact(result, ["status", "requestHash", "responseHash", "resourceId", "definitionHash"], ["originalResponseHash"], "outcome");
      requireValue(save && result.resourceId === action.resourceId && result.definitionHash === contentHash(action.arguments.detail), "BusinessComponentOutcomeMismatch", "outcome");
      break;
    }
    case "Published":
    case "Applied":
    case "Failed":
      exact(result, ["status", "requestHash", "responseHash"], ["originalResponseHash"], "outcome");
      requireValue(action.operation === "Publish" && result.status !== "Applied" || action.operation === "ConfigureDeploymentAccess" && result.status !== "Published", "BusinessComponentOutcomeMismatch", "outcome");
      break;
    case "Deployed":
      exact(result, ["status", "requestHash", "responseHash", "deploymentId", "deploymentStatus"], ["originalResponseHash"], "outcome");
      int64(result.deploymentId);
      requireValue(action.operation === "Deploy" && result.deploymentStatus === action.arguments.status && (action.arguments.deploymentId === void 0 || action.arguments.deploymentId === result.deploymentId), "BusinessComponentOutcomeMismatch", "outcome");
      break;
    case "AccessReadVerified":
      exact(result, ["status", "requestHash", "responseHash", "deploymentId"], ["originalResponseHash"], "outcome");
      requireValue(action.operation === "ConfigureDeploymentAccess" && result.deploymentId === action.arguments.componentId, "BusinessComponentOutcomeMismatch", "outcome");
      break;
    default:
      requireValue(false, "BusinessComponentOutcomeMismatch", "outcome");
  }
  if (result.status !== "Unknown")
    sha256(result.responseHash);
  if (result.originalResponseHash !== void 0)
    sha256(result.originalResponseHash);
  return result;
}
var NativeBusinessComponentStore = class {
  directory;
  constructor(directory2) {
    this.directory = directory2;
  }
  actionDirectory(call) {
    return join15(this.directory, contentHash([call.run.runId, call.actionKey]));
  }
  async restoreClaimed(run, actionKey, requestHash) {
    const directory2 = await privateDirectory(this.actionDirectory({ run, actionKey: text(actionKey, "actionKey") }));
    let stored;
    try {
      stored = JSON.parse(await readPrivate(join15(directory2, "request.json")));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return null;
      throw error2;
    }
    assertAkAgentSecretFree(stored);
    const call = exact(stored, ["run", "actionKey", "attempt", "scope", "action", "toolName", "requestHash"], [], "request");
    checkScopedBusinessAction(call, run, requestHash);
    requireValue(call.actionKey === actionKey, "BusinessComponentClaimMismatch", "actionKey");
    return await this.lookup(call) ? deepFreeze(call) : null;
  }
  async lookup(call) {
    const directory2 = await privateDirectory(this.actionDirectory(call));
    try {
      const stored = JSON.parse(await readPrivate(join15(directory2, "outcome.json")));
      return decodeOutcome(stored, call);
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return null;
      throw error2;
    }
  }
  /** Persist a prepared, fully bound action before the host dispatches its MCP call. */
  async prepare(call) {
    const directory2 = await privateDirectory(this.actionDirectory(call));
    checkScopedBusinessAction(call, call.run, call.requestHash);
    assertAkAgentSecretFree(call);
    assertJson(call);
    return new LocalWriter(directory2).withWriter(async () => {
      let existing;
      try {
        existing = JSON.parse(await readPrivate(join15(directory2, "prepared.json")));
      } catch (error2) {
        if (errorCode(error2) !== "ENOENT")
          throw error2;
      }
      requireValue(existing === void 0, "BusinessComponentAlreadyPrepared", "action");
      await atomicReplace(join15(directory2, "prepared.json"), canonicalJson(call));
      return deepFreeze(structuredClone(call));
    });
  }
  /** Claim exactly once and return the MCP request. Unknown claims are never made available for replay. */
  async claim(run, actionKey, requestHash, validatePrepared) {
    const directory2 = await privateDirectory(this.actionDirectory({ run, actionKey: text(actionKey, "actionKey") }));
    let raw2;
    try {
      raw2 = JSON.parse(await readPrivate(join15(directory2, "prepared.json")));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        requireValue(false, "BusinessComponentPreparationMissing", "action");
      throw error2;
    }
    assertAkAgentSecretFree(raw2);
    const call = exact(raw2, ["run", "actionKey", "attempt", "scope", "action", "toolName", "requestHash"], [], "prepared");
    checkScopedBusinessAction(call, run, requestHash);
    requireValue(call.actionKey === actionKey, "BusinessComponentClaimMismatch", "actionKey");
    const unknown2 = decodeOutcome({ status: "Unknown", requestHash: call.requestHash }, call);
    return new LocalWriter(directory2).withWriter(async () => {
      requireValue(!await this.lookup(call), "BusinessComponentAlreadyClaimed", "action");
      requireValue(call.action.operation !== "Deploy" || call.toolName === currentCopilotDeploymentTool, "BusinessComponentToolRevisionChanged", "toolName");
      await validatePrepared?.(call);
      assertJson(call);
      await atomicReplace(join15(directory2, "request.json"), canonicalJson(call));
      await atomicReplace(join15(directory2, "outcome.json"), canonicalJson(unknown2));
      return deepFreeze(structuredClone(call));
    });
  }
  /** Accepts only the original response for an existing claim, with no implicit retry or verification read. */
  async acceptResponse(run, actionKey, requestHash, response2) {
    const directory2 = await privateDirectory(this.actionDirectory({ run, actionKey: text(actionKey, "actionKey") }));
    let raw2;
    try {
      raw2 = JSON.parse(await readPrivate(join15(directory2, "request.json")));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        requireValue(false, "BusinessComponentClaimMissing", "action");
      throw error2;
    }
    assertAkAgentSecretFree(raw2);
    const call = exact(raw2, ["run", "actionKey", "attempt", "scope", "action", "toolName", "requestHash"], [], "request");
    checkScopedBusinessAction(call, run, requestHash);
    requireValue(call.actionKey === actionKey, "BusinessComponentClaimMismatch", "actionKey");
    const originalResponse = structuredClone(response2);
    assertJson(originalResponse);
    const originalResponseHash = contentHash(originalResponse);
    const observed = decodeOutcome(observeScopedBusinessComponentResponse(call, run, requestHash, response2), call);
    return new LocalWriter(directory2).withWriter(async () => {
      const current = await this.lookup(call);
      requireValue(current, "BusinessComponentClaimMissing", "action");
      if (current.status !== "Unknown") {
        requireValue(current.requestHash === observed.requestHash && ("originalResponseHash" in current ? current.originalResponseHash : void 0) === originalResponseHash, "BusinessComponentOriginalResponseMismatch", "response");
        return current;
      }
      if ("originalResponseHash" in current) {
        requireValue(current.originalResponseHash === originalResponseHash, "BusinessComponentOriginalResponseMismatch", "response");
        return current;
      }
      const accepted = observed.status === "Unknown" ? { status: "Unknown", requestHash: observed.requestHash, originalResponseHash } : { ...observed, originalResponseHash };
      await atomicReplace(join15(directory2, "outcome.json"), canonicalJson(accepted));
      return accepted;
    });
  }
  async dispatch(call, invoke) {
    const directory2 = await privateDirectory(this.actionDirectory(call));
    const unknown2 = decodeOutcome({ status: "Unknown", requestHash: call.requestHash }, call);
    return new LocalWriter(directory2).withWriter(async () => {
      requireValue(!await this.lookup(call), "BusinessComponentAlreadyClaimed", "action");
      assertAkAgentSecretFree(call);
      assertJson(call);
      await atomicReplace(join15(directory2, "request.json"), canonicalJson(call));
      assertJson(unknown2);
      await atomicReplace(join15(directory2, "outcome.json"), canonicalJson(unknown2));
      try {
        const observed = decodeOutcome(await invoke(), call);
        if (observed.status !== "Unknown" || "pendingDeploymentId" in observed) {
          assertJson(observed);
          await atomicReplace(join15(directory2, "outcome.json"), canonicalJson(observed));
        }
        return observed;
      } catch {
        return await this.lookup(call) ?? unknown2;
      }
    });
  }
  async recoverClaimWriter(call, expectedToken) {
    requireValue(await this.lookup(call), "BusinessComponentClaimMissing", "action");
    await new LocalWriter(await privateDirectory(this.actionDirectory(call))).recover(expectedToken);
  }
  /** Rebuild the verified receipt in memory. Never persist permission principals or return them to the CLI. */
  deploymentReceipt(call, evidence, outcome) {
    const { action } = call;
    requireValue(action.operation === "Deploy", "BusinessComponentReadbackUnsupported", "action");
    const reads = exact(evidence, ["deploymentsResponse", "permissionsResponse"], ["originalResponse"], "deploymentReadback");
    const expected = action.arguments;
    let id3;
    if ("originalResponseHash" in outcome) {
      requireValue(reads.originalResponse && outcome.originalResponseHash === contentHash(reads.originalResponse), "BusinessComponentOriginalResponseMismatch", "originalResponse");
      const original = object(parseMcpBody(reads.originalResponse), "originalResponse");
      id3 = int64(original.DeploymentId);
      requireValue(original.Status === "Unknown" && (!expected.deploymentId || expected.deploymentId === id3), "CopilotDeploymentReceiptMismatch", "DeploymentId");
    } else {
      requireValue("pendingDeploymentId" in outcome, "BusinessComponentOriginalResponseMismatch", "originalResponse");
      id3 = int64(outcome.pendingDeploymentId);
    }
    const list = reads.deploymentsResponse;
    const scope2 = { applicationId: expected.targetApplicationId, listSetId: expected.targetApplicationId, appId: action.targetAppId };
    const deployments = readBusinessCopilotDeployments(scope2, list, expected.sourceCopilotId);
    const index = deployments.items.findIndex((item) => item.id === id3 && item.status === expected.status);
    requireValue(index >= 0, "CopilotDeploymentReceiptMismatch", "deployments");
    const items2 = object(parseMcpBody(list), "deployments").Items;
    return { structuredContent: {
      Status: "Deployed",
      DeploymentId: id3,
      Deployment: items2[index],
      Permissions: parseMcpBody(reads.permissionsResponse)
    } };
  }
  async reconcileDeployment(call, evidence) {
    const directory2 = await privateDirectory(this.actionDirectory(call));
    return new LocalWriter(directory2).withWriter(async () => {
      const current = await this.lookup(call);
      requireValue(current, "BusinessComponentClaimMissing", "action");
      if (current.status !== "Unknown")
        return current;
      const receipt = this.deploymentReceipt(call, evidence, current);
      const verified = observeScopedBusinessComponentResponse(call, call.run, call.requestHash, receipt);
      requireValue(verified.status === "Deployed", "CopilotDeploymentReceiptMismatch", "deploymentReadback");
      const accepted = "originalResponseHash" in current ? { ...verified, originalResponseHash: current.originalResponseHash } : verified;
      await atomicReplace(join15(directory2, "outcome.json"), canonicalJson(accepted));
      return accepted;
    });
  }
  async recordReadback(call, next) {
    const directory2 = await privateDirectory(this.actionDirectory(call));
    const outcome = decodeOutcome(next, call);
    return new LocalWriter(directory2).withWriter(async () => {
      const current = await this.lookup(call);
      requireValue(current, "BusinessComponentClaimMissing", "action");
      if (current.status !== "Unknown" && !(current.status === "Applied" && outcome.status === "AccessReadVerified"))
        return current;
      const accepted = "originalResponseHash" in current ? { ...outcome, originalResponseHash: current.originalResponseHash } : outcome;
      assertJson(accepted);
      await atomicReplace(join15(directory2, "outcome.json"), canonicalJson(accepted));
      return accepted;
    });
  }
};

// dist/runtime/native-agent-run-store.js
import { join as join16 } from "node:path";
function check(call, run, requestHash) {
  const { requestHash: storedHash, ...request } = call;
  requireValue(call.run.runId === run.runId && call.run.planRef === run.planRef && call.run.planHash === run.planHash && call.run.host === run.host && call.run.environment === run.environment && call.run.endpoint === run.endpoint && call.run.connectionIdentity === run.connectionIdentity && storedHash === sha256(requestHash) && storedHash === contentHash(request), "AgentRunClaimMismatch", "request");
  int64(call.agentID, "agentID");
  int64(call.scope.applicationId, "scope.applicationId");
  int64(call.scope.listSetId, "scope.listSetId");
  requireValue(call.scope.applicationId === call.scope.listSetId && Number.isSafeInteger(call.scope.appId) && (call.scope.appId === 30 || call.scope.appId === 41), "AgentRunScopeMismatch", "scope");
  requireValue(call.actionKey.length > 0 && Number.isSafeInteger(call.attempt) && call.attempt > 0, "AgentRunAttemptInvalid", "actionKey/attempt");
  sha256(call.membershipHash);
  sha256(call.inputContractHash);
  assertJson(call.request);
  assertAkAgentSecretFree(call.request);
}
function decodeOutcome2(value, call) {
  const record4 = exact(value, ["status", "requestHash"], ["responseHash", "productStatus"], "outcome");
  requireValue(record4.requestHash === call.requestHash, "AgentRunOutcomeMismatch", "outcome.requestHash");
  if (record4.status === "Unknown") {
    exact(record4, ["status", "requestHash"], [], "outcome");
    return record4;
  }
  requireValue(record4.status === "Accepted", "AgentRunOutcomeMismatch", "outcome.status");
  exact(record4, ["status", "requestHash", "responseHash"], ["productStatus"], "outcome");
  sha256(record4.responseHash);
  requireValue(record4.productStatus === void 0 || Number.isSafeInteger(record4.productStatus), "AgentRunOutcomeMismatch", "outcome.productStatus");
  return record4;
}
var NativeAgentRunStore = class {
  directory;
  constructor(directory2) {
    this.directory = directory2;
  }
  actionDirectory(call) {
    return join16(this.directory, contentHash([call.run.runId, call.actionKey]));
  }
  async prepare(call) {
    const directory2 = await privateDirectory(this.actionDirectory(call));
    check(call, call.run, call.requestHash);
    assertJson(call);
    return new LocalWriter(directory2).withWriter(async () => {
      let existing;
      try {
        existing = JSON.parse(await readPrivate(join16(directory2, "prepared.json")));
      } catch (error2) {
        if (errorCode(error2) !== "ENOENT")
          throw error2;
      }
      requireValue(existing === void 0, "AgentRunAlreadyPrepared", "action");
      await atomicReplace(join16(directory2, "prepared.json"), canonicalJson(call));
      return deepFreeze(structuredClone(call));
    });
  }
  async claim(run, actionKey, requestHash) {
    const directory2 = await privateDirectory(this.actionDirectory({ run, actionKey: text(actionKey, "actionKey") }));
    let raw2;
    try {
      raw2 = JSON.parse(await readPrivate(join16(directory2, "prepared.json")));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        requireValue(false, "AgentRunPreparationMissing", "action");
      throw error2;
    }
    const call = exact(raw2, ["run", "scope", "actionKey", "attempt", "agentID", "request", "membershipHash", "inputContractHash", "requestHash"], [], "prepared");
    check(call, run, requestHash);
    requireValue(call.actionKey === actionKey, "AgentRunClaimMismatch", "actionKey");
    const unknown2 = { status: "Unknown", requestHash: call.requestHash };
    return new LocalWriter(directory2).withWriter(async () => {
      requireValue(!await this.lookup(call), "AgentRunAlreadyClaimed", "action");
      await atomicReplace(join16(directory2, "request.json"), canonicalJson(call));
      await atomicReplace(join16(directory2, "outcome.json"), canonicalJson(unknown2));
      return deepFreeze(structuredClone(call));
    });
  }
  async acceptResponse(run, actionKey, requestHash, response2) {
    const directory2 = await privateDirectory(this.actionDirectory({ run, actionKey: text(actionKey, "actionKey") }));
    let raw2;
    try {
      raw2 = JSON.parse(await readPrivate(join16(directory2, "request.json")));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        requireValue(false, "AgentRunClaimMissing", "action");
      throw error2;
    }
    const call = exact(raw2, ["run", "scope", "actionKey", "attempt", "agentID", "request", "membershipHash", "inputContractHash", "requestHash"], [], "request");
    check(call, run, requestHash);
    requireValue(call.actionKey === actionKey, "AgentRunClaimMismatch", "actionKey");
    const original = structuredClone(response2);
    assertJson(original);
    const responseHash = contentHash(original);
    let productStatus;
    const body = original.structuredContent;
    if (body && typeof body === "object" && !Array.isArray(body) && Number.isSafeInteger(body.Status))
      productStatus = body.Status;
    const accepted = {
      status: "Accepted",
      requestHash: call.requestHash,
      responseHash,
      ...productStatus === void 0 ? {} : { productStatus }
    };
    return new LocalWriter(directory2).withWriter(async () => {
      const current = await this.lookup(call);
      requireValue(current, "AgentRunClaimMissing", "action");
      if (current.status === "Accepted") {
        requireValue(current.responseHash === responseHash, "AgentRunOriginalResponseMismatch", "response");
        return current;
      }
      await atomicReplace(join16(directory2, "outcome.json"), canonicalJson(accepted));
      return accepted;
    });
  }
  async lookup(call) {
    const directory2 = await privateDirectory(this.actionDirectory(call));
    try {
      return decodeOutcome2(JSON.parse(await readPrivate(join16(directory2, "outcome.json"))), call);
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return null;
      throw error2;
    }
  }
  async restoreClaimed(run, actionKey, requestHash) {
    const directory2 = await privateDirectory(this.actionDirectory({ run, actionKey: text(actionKey, "actionKey") }));
    let raw2;
    try {
      raw2 = JSON.parse(await readPrivate(join16(directory2, "request.json")));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return null;
      throw error2;
    }
    const call = exact(raw2, ["run", "scope", "actionKey", "attempt", "agentID", "request", "membershipHash", "inputContractHash", "requestHash"], [], "request");
    check(call, run, requestHash);
    return await this.lookup(call) ? deepFreeze(call) : null;
  }
};

// dist/adapters/list-maintenance/index.js
function decodeSuccessfulListRead(response2, path2) {
  const body = exact(parseMcpBody(response2), ["Status", "Data"], ["Message", "TotalCount"], path2);
  requireValue(body.Status === 0, "ListReadUnavailable", path2);
  return body.Data;
}
function decodeMaintenanceOwner(response2, target2) {
  const listType = target2.listType;
  requireValue(listType === 1 || listType === 16, "UnsupportedListType", "target");
  return decodeUatLayoutMetadataRead(decodeSuccessfulListRead(response2, "metadata"), { ...target2, listType });
}
function decodeListMaintenanceRoot(response2, owner) {
  const root = object(decodeSuccessfulListRead(response2, "list"), "list.Data");
  assertJson(root);
  requireValue(root.ListID === owner.owner.listId && root.AppID === owner.metadataAppId && root.Type === owner.owner.listType && typeof root.Title === "string" && Number.isInteger(root.Status), "ListMaintenanceOwnerMismatch", "list.Data");
  const metadata2 = object(owner.wire, "metadata.Data");
  for (const key of ["Title", "LayoutView", "IsVerRecord", "HasComment"]) {
    if (Object.hasOwn(metadata2, key))
      requireValue(Object.hasOwn(root, key) && canonicalJson(metadata2[key]) === canonicalJson(root[key]), "ListMaintenanceBaselineMismatch", key);
  }
  return root;
}
function decodeListMaintenanceFields(response2, owner) {
  const fields = decodeSuccessfulListRead(response2, "fields");
  const native = owner.definitions.map((field) => ({ definition: field.Definition, readOnly: field.ReadOnly }));
  assertJson(fields);
  requireValue(Array.isArray(fields) && canonicalJson(fields) === canonicalJson(native.map((field) => field.definition)), "ListMaintenanceBaselineMismatch", "Fields");
  return native;
}
function decodeMaintenanceFormIds(owner) {
  const index = object(object(owner.wire, "metadata.Data").ObjectIndex, "ObjectIndex");
  requireValue(Array.isArray(index.Items) && (index.TotalCount === void 0 || index.TotalCount === index.Items.length), "CompleteFormIndexRequired", "ObjectIndex");
  const ids = /* @__PURE__ */ new Set();
  for (const raw2 of index.Items) {
    const item = object(raw2, "ObjectIndex.Item");
    if (item.Kind !== "Form")
      continue;
    const id3 = int64(item.ObjectID, "ObjectID");
    requireValue(item.Type === 1 && !ids.has(id3), "InvalidFormIndex", id3);
    ids.add(id3);
  }
  return [...ids];
}

// dist/core/domains/list/maintenance.js
var actions = ["add", "edit", "view"];
var presentation = ["placeholder", "displayLabel", "showtime", "dateformat", "displayThousandths", "rounded-to"];
var fieldKeys = ["ListID", "FieldID", "FieldName", "FieldType", "FieldIndex", "DisplayName", "InternalName", "Type", "Status", "Category", "IsSort", "IsSystem", "IsUnique"];
var nullableFieldKeys = ["DefaultValue", "Rules", "Ext1", "Ext2", "Ext3"];
function sameListValue(left, right) {
  return left === void 0 || right === void 0 ? left === right : canonicalJson(left) === canonicalJson(right);
}
function patchListMetadata(before, patch, formIds) {
  assertJson(before);
  assertJson(patch);
  exact(patch, [], ["Title", "Description", "IsVerRecord", "HasComment", "LayoutView"], "patch");
  const { Title, Description, IsVerRecord, HasComment, LayoutView } = patch;
  requireValue((Title === void 0 || typeof Title === "string") && (Description === void 0 || typeof Description === "string") && (IsVerRecord === void 0 || typeof IsVerRecord === "boolean") && (HasComment === void 0 || typeof HasComment === "boolean"), "InvalidMetadataPatch", "patch");
  if (LayoutView !== void 0) {
    exact(LayoutView, [], [...actions, "opentype", "modalsize"], "LayoutView");
    if (LayoutView.opentype !== void 0)
      for (const value of Object.values(exact(LayoutView.opentype, [], actions, "opentype")))
        requireValue(typeof value === "string" && ["current", "modal", "slide", "new"].includes(value), "InvalidFormOpenType", "opentype");
    if (LayoutView.modalsize !== void 0)
      for (const value of Object.values(exact(LayoutView.modalsize, [], actions, "modalsize")))
        requireValue(typeof value === "number" && [-1, 0, 1, 2, 3].includes(value), "InvalidFormModalSize", "modalsize");
  }
  const prior = before.LayoutView;
  requireValue((prior === void 0 || prior === null || typeof prior === "string") && (before.Type === 1 || before.Type === 16) && typeof before.Status === "number" && typeof before.Title === "string", "InvalidMetadataBaseline", "ListInfo");
  const current = { ...before, ListID: int64(before.ListID), Type: before.Type, Status: before.Status, Title: before.Title };
  if (typeof prior === "string" && prior !== "")
    current.LayoutView = JSON.parse(prior);
  else
    delete current.LayoutView;
  const updated = updateListMetadata(current, {
    ...Title === void 0 ? {} : { title: Title },
    ...Description === void 0 ? {} : { description: Description },
    ...IsVerRecord === void 0 ? {} : { isVerRecord: IsVerRecord },
    ...HasComment === void 0 ? {} : { hasComment: HasComment },
    ...LayoutView === void 0 ? {} : { layoutView: LayoutView }
  });
  const changes = {};
  for (const key of ["Title", "Description", "IsVerRecord", "HasComment"]) {
    if (patch[key] !== void 0 && updated[key] !== before[key])
      changes[key] = updated[key];
  }
  if (LayoutView !== void 0 && !sameListValue(updated.LayoutView, current.LayoutView)) {
    const next = object(updated.LayoutView, "LayoutView");
    const original = current.LayoutView === void 0 ? {} : object(current.LayoutView, "baseline.LayoutView");
    if (actions.some((action) => original[action] !== next[action])) {
      requireValue(formIds !== void 0, "CompleteFormIndexRequired", "LayoutView");
      for (const action of actions)
        requireValue(next[action] === "default" && original[action] === "default" || formIds.includes(int64(next[action], action)), "UnknownFormBinding", action);
    }
    changes.LayoutView = canonicalJson(updated.LayoutView);
  }
  requireValue(Object.keys(changes).length > 0, "EmptyListMaintenanceChange", "patch");
  return changes;
}
function patchExistingListFields(fields, patches, resources) {
  assertJson(patches);
  requireValue(Array.isArray(patches) && patches.length > 0, "EmptyListMaintenanceChange", "fields");
  const writes = /* @__PURE__ */ new Map();
  const formulas = [];
  for (const patch of patches) {
    exact(patch, ["fieldId"], ["displayName", "presentation", "formula", "dateDefault", "rules", "defaultValue", "isUnique", "generatedIds"], "fieldPatch");
    const id3 = int64(patch.fieldId);
    const source2 = fields.find((field) => field.definition.FieldID === id3);
    requireValue(!writes.has(id3) && source2 && !source2.readOnly && (source2.definition.IsSystem === false || source2.definition.IsSystem === true && source2.definition.FieldName === "Title"), "ExistingFieldNotWritable", id3);
    const original = exact(source2.definition, fieldKeys, [...nullableFieldKeys, "IsIndex", "Created", "Modified", "CreatedBy", "ModifiedBy"], "field");
    for (const key of ["FieldName", "FieldType", "DisplayName", "InternalName", "Type"])
      requireValue(typeof original[key] === "string" && original[key].trim().length > 0, "IncompleteFieldCarrier", key);
    for (const key of ["Category", "FieldIndex", "Status"])
      requireValue(Number.isSafeInteger(original[key]), "IncompleteFieldCarrier", key);
    const renameOnly = patch.displayName !== void 0 && Object.keys(patch).every((key) => key === "fieldId" || key === "displayName");
    requireValue((original.IsIndex === void 0 || original.IsIndex === false || original.IsIndex === true && renameOnly) && typeof original.IsSort === "boolean" && typeof original.IsUnique === "boolean", "UnmappedFieldCarrier", "field");
    for (const key of nullableFieldKeys)
      requireValue(original[key] == null || typeof original[key] === "string", "IncompleteFieldCarrier", key);
    const definition = Object.fromEntries([...fieldKeys, ...nullableFieldKeys].filter((key) => Object.hasOwn(original, key)).map((key) => [key, source2.definition[key]]));
    if (patch.displayName !== void 0) {
      requireValue(typeof patch.displayName === "string" && patch.displayName.trim().length > 0, "InvalidFieldDisplayName", id3);
      definition.DisplayName = patch.displayName.trim();
    }
    if (patch.isUnique !== void 0) {
      requireValue(!original.IsSystem && typeof patch.isUnique === "boolean", "InvalidFieldUniqueness", id3);
      definition.IsUnique = patch.isUnique;
    }
    if (patch.defaultValue !== void 0) {
      requireValue(original.Type !== "datepicker", "UseDateDefault", id3);
      const value = patch.defaultValue === null ? null : normalizeDataListFieldDefault(String(original.Type), patch.defaultValue);
      definition.DefaultValue = value == null || typeof value === "string" ? value : canonicalJson(value);
    }
    const ids = patch.generatedIds ?? [];
    requireValue(Array.isArray(ids) && ids.every((id4) => typeof id4 === "string" && isNativeGuid(id4)) && new Set(ids.map((id4) => id4.toLowerCase())).size === ids.length, "InvalidFieldAllocation", "generatedIds");
    if (patch.rules !== void 0 || patch.presentation !== void 0 || patch.formula !== void 0 || patch.dateDefault !== void 0) {
      const requested = patch.presentation === void 0 ? {} : exact(patch.presentation, [], presentation, "presentation");
      const control = String(original.Type);
      requireValue(/^[a-z][a-z0-9_-]*$/.test(control), "InvalidFieldType", control);
      requireValue(patch.formula === void 0 || control === "calculated-column", "ExistingFieldFormulaUnsupported", id3);
      const schema = object(JSON.parse(requireFixedResource(resources, `schemas/datalist/field/${control}/schema.json`, "Schema").content), "schema");
      const properties3 = object(object(object(schema.configurations, "configurations").Rules, "Rules").properties, "properties");
      for (const key of Object.keys(requested))
        requireValue(Object.hasOwn(properties3, key), "UnsupportedFieldPresentation", key);
      const rules = typeof original.Rules === "string" ? object(JSON.parse(original.Rules), "Rules") : {};
      const updates = patch.rules === void 0 ? {} : object(patch.rules, "rules");
      for (const key of Object.keys(updates)) {
        requireValue(Object.hasOwn(properties3, key) && !Object.hasOwn(requested, key) && key !== "calculated" && !(control === "datepicker" && key === datePickerMode), "InvalidFieldRulePatch", key);
      }
      const configured = patch.rules === void 0 ? rules : configureDataListFields({
        fields: [{ ...source2.definition, Rules: rules }],
        changes: [{ fieldName: String(original.FieldName), type: control, rules: patch.rules }],
        allocations: [{ uuids: ids }],
        resources
      }).configured[0].Rules;
      const merged = { ...object(configured, "Rules"), ...requested, ...patch.formula === void 0 ? {} : { calculated: patch.formula } };
      if (patch.dateDefault !== void 0) {
        requireValue(control === "datepicker", "ExistingFieldDateDefaultUnsupported", id3);
        const { mode, value } = exact(patch.dateDefault, ["mode"], ["value"], "dateDefault");
        requireValue(mode === "0" || mode === "1", "InvalidDateDefaultMode", "dateDefault.mode");
        merged[datePickerMode] = mode;
        if (mode === "1") {
          definition.DefaultValue = validateSpecifiedDatePickerDefault(value, (path2) => {
            throw new ProtocolError("InvalidDateDefaultValue", path2);
          });
        } else {
          requireValue(!Object.hasOwn(patch.dateDefault, "value"), "UnexpectedDateDefaultValue", "dateDefault.value");
          if (original.DefaultValue != null)
            definition.DefaultValue = null;
        }
      }
      if (patch.formula !== void 0) {
        const internalName = text(original.InternalName, "InternalName");
        if (!hasCalculatedFieldFormula({ rules: merged }))
          throw new ListFieldFormulaError("ListFieldFormulaDefinitionRequired", internalName, "FORMULA_OR_RESULT_TYPE_MISSING");
        if (!sameListValue(rules.calculated, patch.formula))
          formulas.push({ fieldId: id3, internalName, expression: patch.formula });
      }
      validateDataListFieldRules(control, merged, resources, { baselineRules: rules, allowFormulaValues: patch.formula !== void 0 });
      if (!sameListValue(merged, rules))
        definition.Rules = canonicalJson(merged);
    }
    requireValue(Object.entries(definition).some(([key, value]) => !sameListValue(value, source2.definition[key])), "EmptyListMaintenanceChange", id3);
    writes.set(id3, definition);
  }
  for (const key of ["FieldID", "FieldName", "InternalName"]) {
    const values = fields.map((field) => ordinalIgnoreCaseKey(text(field.definition[key], key)));
    requireValue(new Set(values).size === values.length, "DuplicateFieldStorageIdentity", key);
  }
  const names = /* @__PURE__ */ new Map();
  for (const field of fields) {
    const name = writes.get(String(field.definition.FieldID))?.DisplayName ?? field.definition.DisplayName;
    if (typeof name === "string") {
      const key = ordinalIgnoreCaseKey(name);
      names.set(key, (names.get(key) ?? 0) + 1);
    }
  }
  for (const field of writes.values())
    requireValue(names.get(ordinalIgnoreCaseKey(String(field.DisplayName))) === 1, "DuplicateFieldDisplayName", String(field.FieldID));
  if (formulas.length)
    validateCalculatedFieldFormulas(formulas, fields.map((field) => writes.get(String(field.definition.FieldID)) ?? field.definition), resources);
  return [...writes.values()];
}

// dist/runtime/native-list-maintenance.js
var listMaintenanceContracts = deepFreeze({
  List: { tool: "appbuilder_list_write", toolHash: "e8c4a89d54246e1a33d39105423445bed3357dab221a165664a5dccd9915bb39", operationHash: "a79e6308b05e828dbe7eea355689da96556546d467da69e47ca3fa037e613a1e" },
  Fields: { tool: "appbuilder_list_fields_write", toolHash: "06cf00fb4e11ceb9139c92e93edd1186acc1bfb94f5ab9f16a7eef3d1c866a3f", operationHash: "523f77956ce74ef30078d09b9b1a93e1ab5f8b54ea289755bb8779bc0bc10286" }
});
async function prepareNativeListMaintenance(input2, reads, source2, signal) {
  return buildNativeListMaintenance(input2, reads, source2, true, signal);
}
async function buildNativeListMaintenance(input2, reads, source2, current, signal) {
  asJson2({ input: input2, reads, source: source2 });
  const fixed = structuredClone({ input: input2, reads, source: source2 });
  const target2 = fixed.input.target, kind2 = fixed.input.kind;
  requireValue(kind2 === "List" || kind2 === "Fields", "UnsupportedListMaintenanceKind", "kind");
  exact(fixed.input, ["kind", "target", kind2 === "List" ? "patch" : "patches"], [], "input");
  exact(target2, ["applicationId", "listId", "objectId", "listType"], [], "target");
  requireValue(int64(target2.objectId) === int64(target2.listId), "ListMaintenanceOwnerMismatch", "objectId");
  exact(fixed.reads, ["contract", "metadata", kind2 === "List" ? "list" : "fields"], [], "reads");
  const operation4 = object(parseMcpBody(fixed.reads.contract), "contract");
  requireListOperation(asJson2(operation4), kind2, "Update");
  const operationHash = contentHash(asJson2(operation4));
  const contract4 = { ...listMaintenanceContracts[kind2], operationHash };
  const owner = decodeMaintenanceOwner(fixed.reads.metadata, target2);
  requireValue(!owner.readOnly, "ReadOnlyListMaintenance", "metadata");
  requireValue(fixed.source.ref.agentType === (target2.listType === 1 ? "ListAgent" : "DocmentLibraryPlanAgent"), "ListMaintenanceSnapshotAgentMismatch", "source");
  const snapshot = await restoreResourceSnapshot(fixed.source.ref, { releaseDirectory: fixed.source.releaseDirectory }, fixed.source.profileRoot, signal);
  const catalog = current ? await listCurrentResources(fixed.source, snapshot, signal) : snapshot;
  const resources = [];
  let before, change, ids;
  if (fixed.input.kind === "List") {
    const root = decodeListMaintenanceRoot(fixed.reads.list, owner);
    const patch = fixed.input.patch;
    const actionChange = patch.LayoutView && ["add", "edit", "view"].some((key) => Object.hasOwn(patch.LayoutView, key));
    const formIds = actionChange ? decodeMaintenanceFormIds(owner) : void 0;
    change = { Metadata: patchListMetadata(root, patch, formIds) };
    before = root;
    ids = [target2.listId];
  } else {
    const fields = decodeListMaintenanceFields(fixed.reads.fields, owner);
    requireValue(Array.isArray(fixed.input.patches), "InvalidFieldPatches", "patches");
    const fieldTypes2 = /* @__PURE__ */ new Set();
    let needsFormula = false;
    for (const patch of fixed.input.patches) {
      if (patch.rules === void 0 && patch.presentation === void 0 && patch.formula === void 0 && patch.dateDefault === void 0)
        continue;
      const fieldType = fields.find((field) => field.definition.FieldID === patch.fieldId && !field.readOnly)?.definition.Type;
      fieldTypes2.add(fieldType);
      if (patch.formula !== void 0 && fieldType === "calculated-column")
        needsFormula = true;
    }
    for (const fieldType of fieldTypes2) {
      requireValue(typeof fieldType === "string" && /^[a-z][a-z0-9_-]*$/.test(fieldType), "ExistingFieldNotWritable", "fieldPatch");
      const path2 = `schemas/datalist/field/${fieldType}/schema.json`;
      const resource = await catalog.get(path2, signal);
      requireValue(resource?.kind === "Schema", "MissingFieldSchema", path2);
      resources.push({ relativePath: resource.relativePath, content: resource.content, contentHash: resource.contentHash, kind: resource.kind });
    }
    if (needsFormula)
      resources.push(...await readListFieldFormulaResources(fixed.source, signal));
    const upserts = patchExistingListFields(fields, fixed.input.patches, resources);
    change = { Fields: { Upserts: upserts } };
    before = fields.map((field) => field.definition);
    ids = upserts.map((field) => int64(field.FieldID));
  }
  signal?.throwIfAborted();
  const argumentsValue = { applicationId: target2.applicationId, listId: target2.listId, input: { Mode: "Update", ...change } };
  validateFormWire(argumentsValue, operation4.InputSchema);
  const artifact = {
    kind: "NativeListMaintenance",
    contract: contract4,
    target: target2,
    operation: "Update",
    arguments: argumentsValue,
    baselineHash: contentHash(before),
    readsHash: contentHash(asJson2(fixed.reads)),
    approvalHash: contentHash(asJson2(fixed.input)),
    snapshotHash: fixed.source.ref.snapshotHash,
    resources,
    expectedReceipt: { Kind: kind2, ListId: target2.listId, ObjectIds: ids.map((id3) => int64(id3)) }
  };
  return deepFreeze({ ...artifact, requestHash: contentHash(asJson2(artifact)) });
}
async function revalidateNativeListMaintenance(artifact, input2, reads, source2, signal) {
  const rebuilt = await buildNativeListMaintenance(input2, reads, source2, false, signal);
  const { requestHash, ...prepared2 } = artifact;
  requireValue(contentHash(asJson2(prepared2)) === requestHash && same23(artifact, {
    ...rebuilt,
    readsHash: artifact.readsHash,
    requestHash,
    contract: { ...rebuilt.contract, operationHash: artifact.contract.operationHash }
  }), "ListMaintenanceArtifactMismatch", "request");
  return deepFreeze(structuredClone(artifact));
}
function decodeNativeListMaintenanceReceipt(artifact, requestHash, response2) {
  const { requestHash: expected, ...prepared2 } = artifact;
  requireValue(sha256(requestHash) === expected && contentHash(asJson2(prepared2)) === expected, "ListMaintenanceArtifactMismatch", "requestHash");
  try {
    const body = object(parseMcpBody(response2), "response");
    if (body.Receipt !== void 0) {
      const receipt = object(body.Receipt, "Receipt");
      requireValue(receipt.Deleted === false && (receipt.DeletedIds == null || same23(receipt.DeletedIds, [])), "UnexpectedListMaintenanceDeletion", "Receipt");
    }
    return decodeNumericReceipt(body, "List", { success: 0, failed: [] }, artifact.expectedReceipt);
  } catch {
    return validateResult({ status: "Unknown", partialReceipts: [], error: { code: "ListMaintenanceUncertain", paths: [], source: "Protocol", disposition: "manual" } });
  }
}

// dist/runtime/list-sample-records.js
var listSampleContract = deepFreeze({
  tool: "appbuilder_list_sample_records_create",
  toolHash: "a30d90b862aeb2c4f651eabb7094feafa15dd58fda4b3b997f0ea75e0ff6e4ce",
  operationHash: "b865cb6be9b4b7171430ad9631a2851d73d0706f3add9267d2b34d69f3e98092",
  readTool: "lists_item_get",
  readToolHash: "a42a1e5ac24dac716c574caabb6a66734f4fc9fd5358d30ea0dc2a9b3360b2d8"
});
function recordCall(listId, recordId, fields) {
  return { tool: "lists_item_get", arguments: {
    listScope: "Flowcraft",
    columnType: "FieldName",
    listID: int64(listId),
    id: int64(recordId),
    fields: ["ListDataID", ...[...new Set(fields)].filter((field) => field !== "ListDataID").sort()].join(",")
  } };
}
function readExactRecord(observation, call) {
  requireValue(same23(observation.call, call), "ListRecordReadCallMismatch", "call");
  const record4 = object(decodeSuccessfulListRead(observation.response, "record"), "record.Data");
  requireValue(record4.ListDataID === call.arguments.id && Object.values(record4).every((value) => typeof value === "string"), "ListRecordReadIdentityMismatch", "ListDataID");
  return record4;
}
function scalar2(type3, value, rules) {
  if (typeof value !== "string" || rules.required === true && !value.trim())
    return false;
  if (type3 === "input" || type3 === "textarea")
    return rules.encrypt !== true;
  if (["input_number", "currency", "percent"].includes(type3))
    return /^[+-]?\d+(?:\.\d+)?$/.test(value);
  if (type3 === "switch")
    return value === "true" || value === "false";
  if (type3 === "radio")
    return Array.isArray(rules.choices) && rules.choices.includes(value);
  if (type3 === "time")
    return /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(value);
  if (type3 === "datepicker") {
    const date = value.slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(date).toISOString().slice(0, 10) === date && (rules.showtime !== true || value.length > 10);
  }
  return false;
}
function sampleOwner(metadata2, target2) {
  exact(target2, ["applicationId", "listId", "objectId", "listType"], [], "target");
  const owner = decodeMaintenanceOwner(metadata2, target2);
  requireValue(target2.objectId === target2.listId && target2.listType === 1 && (owner.metadataAppId === 30 || owner.metadataAppId === 41), "SampleListScopeUnsupported", "target");
  return owner;
}
function sampleLookupReadCall(target2, metadata2, fieldName, reference2) {
  exact(reference2, ["listId", "recordId"], [], "lookup");
  const destination = sampleOwner(metadata2, target2);
  const field = destination.definitions.find((field2) => !field2.ReadOnly && field2.Definition.IsSystem === false && field2.Definition.FieldName === fieldName);
  requireValue(field?.Definition.Type === "lookup" && typeof field.Definition.Rules === "string", "SampleLookupFieldUnsupported", fieldName);
  const rule2 = object(JSON.parse(field.Definition.Rules), "lookup.Rules");
  requireValue(rule2.appid === destination.metadataAppId && rule2.listsetid === target2.applicationId && rule2.listid === int64(reference2.listId) && rule2["max-selection"] === 1 && rule2.readonly !== true && typeof rule2.listfield === "string" && /^[A-Za-z][A-Za-z0-9_]*$/.test(rule2.listfield), "SampleLookupSourceMismatch", fieldName);
  return deepFreeze(recordCall(reference2.listId, reference2.recordId, [rule2.listfield]));
}
function prepareListSampleRecords(target2, records, contract4, metadata2, lookupEvidence = [], codec) {
  assertJson({ target: target2, records, contract: contract4, metadata: metadata2, lookupEvidence });
  const operation4 = object(parseMcpBody(contract4), "contract");
  requireListOperation(asJson2(operation4), "SampleRecords", "Create");
  const owner = sampleOwner(metadata2, target2);
  requireValue(!owner.readOnly && Array.isArray(records) && records.length > 0 && records.length <= 1e3, "InvalidSampleRecords", "records");
  const fields = new Map(owner.definitions.map((field) => [field.Definition.FieldName, field]));
  const requiredLookups = owner.definitions.filter((field) => !field.ReadOnly && !field.Definition.IsSystem && field.Definition.Type === "lookup" && typeof field.Definition.Rules === "string" && object(JSON.parse(field.Definition.Rules), "lookup.Rules").required === true).map((field) => text(field.Definition.FieldName, "FieldName"));
  const ids = /* @__PURE__ */ new Set();
  const lookups = [];
  const evidenceByCall = /* @__PURE__ */ new Map();
  const usedEvidence = /* @__PURE__ */ new Set();
  for (const evidence of lookupEvidence) {
    const key = contentHash(asJson2(evidence.read.call));
    requireValue(!evidenceByCall.has(key), "AmbiguousSampleLookupEvidence", "lookupEvidence");
    evidenceByCall.set(key, evidence);
  }
  const ordered = records.map((record4) => {
    exact(record4, ["id", "values"], [], "record");
    const Id = int64(record4.id);
    requireValue(!ids.has(Id), "DuplicateSampleRecord", Id);
    ids.add(Id);
    const values = object(record4.values, "values"), supplied = Object.entries(values);
    requireValue(supplied.length > 0, "InvalidSampleRecords", Id);
    for (const fieldName of requiredLookups)
      requireValue(Object.hasOwn(values, fieldName), "RequiredSampleLookupMissing", fieldName);
    const Values = Object.fromEntries(supplied.map(([fieldName, value]) => {
      const field = fields.get(fieldName);
      requireValue(field, "SampleFieldNotWritableUseFieldName", fieldName);
      requireValue(field.Definition.ListID === target2.listId && (fieldName === "Title" && field.Definition.Type === "input" || !field.ReadOnly && field.Definition.IsSystem === false), "SampleFieldNotWritable", fieldName);
      const definition = field.Definition;
      requireValue(definition.Rules == null || typeof definition.Rules === "string", "InvalidSampleFieldRules", fieldName);
      const rules = definition.Rules == null ? {} : object(JSON.parse(definition.Rules), "Rules");
      requireValue(rules.readonly !== true, "SampleFieldNotWritable", fieldName);
      if (definition.Type !== "lookup") {
        requireValue(typeof definition.Type === "string" && scalar2(definition.Type, value, rules), "UnsupportedSampleValue", fieldName);
        return [fieldName, value];
      }
      requireValue(codec && typeof codec.id === "string" && codec.id.trim().length > 0, "SampleLookupCodecUnavailable", fieldName);
      const reference2 = value;
      const call = sampleLookupReadCall(target2, metadata2, fieldName, reference2);
      const key = contentHash(asJson2(call)), matched = evidenceByCall.get(key);
      requireValue(matched && matched.target.applicationId === target2.applicationId && matched.target.listId === reference2.listId, "SampleLookupSourceMismatch", fieldName);
      const source2 = sampleOwner(matched.metadata, matched.target);
      requireValue(source2.metadataAppId === owner.metadataAppId, "SampleLookupSourceMismatch", fieldName);
      requireValue(source2.updateFields.some((field2) => field2.fieldName === rules.listfield), "SampleLookupSourceFieldMissing", fieldName);
      const row = readExactRecord(matched.read, call);
      requireValue(typeof row[String(rules.listfield)] === "string", "SampleLookupSourceFieldMissing", fieldName);
      const wire = codec.encodeSingleRecord(reference2.recordId);
      requireValue(typeof wire === "string" && wire.length > 0 && codec.decodeSingleRecord(wire) === reference2.recordId, "SampleLookupCodecMismatch", fieldName);
      lookups.push({ recordId: Id, fieldName, sourceId: reference2.recordId, sourceListId: reference2.listId, evidenceHash: contentHash(asJson2(matched)) });
      usedEvidence.add(key);
      return [fieldName, wire];
    }));
    return { Id, Values };
  });
  requireValue(usedEvidence.size === lookupEvidence.length, "UnboundSampleLookupEvidence", "lookupEvidence");
  const argumentsValue = { applicationId: target2.applicationId, listId: target2.listId, records: ordered };
  compileJsonSchema(asJson2(operation4.InputSchema)).validate(asJson2(argumentsValue));
  const artifact = {
    kind: "ListSampleRecords",
    target: structuredClone(target2),
    contract: listSampleContract,
    atomic: false,
    automaticReplay: false,
    arguments: argumentsValue,
    readsHash: contentHash(asJson2({ contract: contract4, metadata: metadata2, lookupEvidence })),
    approvalHash: contentHash(asJson2({ target: target2, records })),
    lookupCodecId: lookups.length ? codec.id : null,
    lookups
  };
  return deepFreeze({ ...artifact, requestHash: contentHash(asJson2(artifact)) });
}
function revalidateListSampleRecords(artifact, target2, records, contract4, metadata2, lookupEvidence = [], codec) {
  const rebuilt = prepareListSampleRecords(target2, records, contract4, metadata2, lookupEvidence, codec);
  verifyArtifact(artifact, artifact.requestHash);
  requireValue(same23(artifact, { ...rebuilt, readsHash: artifact.readsHash, requestHash: artifact.requestHash }), "SampleRecordsArtifactMismatch", "request");
  return deepFreeze(structuredClone(artifact));
}
function verifyArtifact(artifact, requestHash) {
  const { requestHash: expected, ...prepared2 } = artifact;
  requireValue(expected === requestHash && expected === contentHash(asJson2(prepared2)), "SampleRecordsArtifactMismatch", "requestHash");
}
function decodeSampleRecordsReceipt(artifact, requestHash, response2) {
  verifyArtifact(artifact, requestHash);
  try {
    const body = exact(parseMcpBody(response2), ["Status", "Data"], ["Message", "TotalCount"], "sampleReceipt");
    const data3 = exact(body.Data, ["ListId", "RecordIds", "Atomic"], [], "sampleReceipt.Data");
    if (body.Status === 0 && data3.ListId === artifact.target.listId && data3.Atomic === false && same23(data3.RecordIds, artifact.arguments.records.map((record4) => record4.Id))) {
      return deepFreeze({ status: "IdentitiesConfirmed", recordIds: artifact.arguments.records.map((record4) => record4.Id), valuesVerified: false, automaticReplay: false });
    }
  } catch {
    return { status: "Uncertain", possiblePartialWrite: true, automaticReplay: false };
  }
  return { status: "Uncertain", possiblePartialWrite: true, automaticReplay: false };
}
function sampleRecordReadbackCalls(artifact, requestHash) {
  verifyArtifact(artifact, requestHash);
  return deepFreeze(artifact.arguments.records.map((record4) => recordCall(artifact.target.listId, record4.Id, Object.keys(record4.Values))));
}
function reconcileSampleRecordReadbacks(artifact, requestHash, observations, codec) {
  const calls = sampleRecordReadbackCalls(artifact, requestHash);
  const callById = new Map(calls.map((call) => [call.arguments.id, call]));
  const observedById = /* @__PURE__ */ new Map();
  for (const observation of observations) {
    const id3 = observation.call.arguments.id;
    requireValue(callById.has(id3) && same23(callById.get(id3), observation.call), "UnboundSampleRecordReadback", "observations");
    observedById.set(id3, observedById.has(id3) ? null : observation);
  }
  const linksById = /* @__PURE__ */ new Map();
  for (const lookup of artifact.lookups) {
    const byField = linksById.get(lookup.recordId) ?? /* @__PURE__ */ new Map();
    byField.set(lookup.fieldName, lookup.sourceId);
    linksById.set(lookup.recordId, byField);
  }
  const records = artifact.arguments.records.map((record4, index) => {
    const matched = observedById.get(record4.Id);
    if (!matched)
      return { recordId: record4.Id, status: "Unverified" };
    let actual;
    try {
      actual = readExactRecord(matched, calls[index]);
    } catch {
      return { recordId: record4.Id, status: "Unverified" };
    }
    const expectedLinks = linksById.get(record4.Id);
    if (expectedLinks && (!codec || codec.id !== artifact.lookupCodecId))
      return { recordId: record4.Id, status: "Unverified" };
    const different = Object.entries(record4.Values).filter(([fieldName, value]) => {
      const linked = expectedLinks?.get(fieldName);
      if (!linked)
        return actual[fieldName] !== value;
      try {
        return typeof actual[fieldName] !== "string" || codec.decodeSingleRecord(actual[fieldName]) !== linked;
      } catch {
        return true;
      }
    }).map(([fieldName]) => fieldName);
    return different.length ? { recordId: record4.Id, status: "Mismatch", fields: different } : { recordId: record4.Id, status: "Verified" };
  });
  return deepFreeze({ status: records.every((record4) => record4.status === "Verified") ? "Verified" : "Uncertain", records, automaticReplay: false });
}

// dist/runtime/native-list-child-draft.js
async function prepareExistingListChildDraft(input2, reads, source2, signal) {
  asJson2({ input: input2, reads, source: source2 });
  const fixed = structuredClone({ input: input2, reads, source: source2 });
  const { kind: kind2, target: target2 } = fixed.input;
  requireValue(kind2 === "Notification" || kind2 === "PublicForm", "ListChildDraftKindUnsupported", "kind");
  exact(fixed.input, ["kind", "target", "patch"], [], "input");
  exact(target2, ["applicationId", "listId", "objectId", "listType"], [], "target");
  exact(fixed.reads, ["contract", "metadata", "child"], kind2 === "Notification" ? ["recipients", "mailSetting"] : [], "reads");
  const childId = int64(target2.objectId, "objectId");
  requireValue(childId !== int64(target2.listId), "ListChildDraftTargetMismatch", "objectId");
  const patch = object(fixed.input.patch, "patch");
  let notificationStatus;
  if (kind2 === "Notification" && Object.hasOwn(patch, "Status")) {
    const { Status } = exact(patch, ["Status"], [], "patch");
    requireValue(Status === 0 || Status === 1, "InvalidNotificationStatus", "patch.Status");
    notificationStatus = Status;
  } else {
    exact(patch, [], kind2 === "Notification" ? ["Title", "Subject", "Content", "Receiver", "SendType", "From", "Rules"] : ["Name", "Desc", "Resource", "Status"], "patch");
    requireValue(Object.keys(patch).length > 0 && Object.entries(patch).every(([key, value]) => {
      if (["Resource", "Rules", "Receiver"].includes(key))
        return !!object(value, key);
      if (key === "Status")
        return value === 0 || value === 1 || value === 2;
      if (key === "SendType")
        return typeof value === "number" && [1, 2, 4, 8].includes(value);
      return typeof value === "string" && (key === "Desc" || key === "From" || value.trim().length > 0);
    }), "InvalidListChildDraftPatch", "patch");
  }
  const pins8 = kind2 === "Notification" ? native_notification_generated_default : native_public_form_generated_default;
  const operation4 = pins8.updateOperation;
  const owner = decodeMaintenanceOwner(fixed.reads.metadata, target2);
  requireValue(!owner.readOnly, "ReadOnlyListChildDraft", "metadata");
  const index = object(object(owner.wire, "metadata").ObjectIndex, "ObjectIndex");
  requireValue(Array.isArray(index.Items) && (index.TotalCount === void 0 || index.TotalCount === index.Items.length), "IncompleteObjectIndex", "ObjectIndex");
  const matches6 = index.Items.map((item) => object(item, "item")).filter((item) => item.ObjectID === childId);
  requireValue(matches6.length === 1 && matches6[0].Kind === kind2, "ListChildDraftTargetMismatch", "ObjectIndex");
  const otherMembers = ["Layout", "Notification", "WorkflowBundle", "PublicForm"].filter((member3) => member3 !== kind2);
  const child3 = exact(decodeSuccessfulListRead(fixed.reads.child, "child"), [kind2], otherMembers, "child.Data");
  requireValue(otherMembers.every((member3) => child3[member3] === void 0 || child3[member3] === null), "ListChildDraftTargetMismatch", "child.Data");
  const native = object(child3[kind2], kind2);
  requireValue(target2.listType === 1 || target2.listType === 16 && kind2 === "Notification", "ListChildDraftListTypeUnsupported", "target");
  const expectedAgent = kind2 === "PublicForm" ? "PublicFormFormAgent" : "ListAgent";
  requireValue(fixed.source.ref.agentType === expectedAgent, "ListChildDraftSnapshotAgentMismatch", "source");
  const snapshot = await restoreResourceSnapshot(fixed.source.ref, { releaseDirectory: fixed.source.releaseDirectory }, fixed.source.profileRoot, signal);
  const keys = Object.keys(patch).filter((key) => patch[key] !== native[key]);
  requireValue(keys.length > 0, "EmptyListChildDraftChange", "patch");
  let args;
  if (fixed.input.kind === "Notification") {
    const current = await listCurrentResources(fixed.source, snapshot, signal);
    await current.get("schemas/datalist/notification/schema.json", signal);
    const baseline = decodeNotification(native, target2);
    requireValue(baseline.Status === 0 || baseline.Status === 1, "InvalidNotificationStatus", "Notification.Status");
    object(baseline.Rules, "Rules");
    object(baseline.Receiver, "Receiver");
    const definition = notificationStatus === void 0 ? { ...baseline, ...fixed.input.patch } : { ...baseline, Status: notificationStatus };
    const metadata2 = evaluateListNotificationMetadata([definition]);
    requireValue(metadata2.valid && (notificationStatus !== void 0 || typeof definition.Subject === "string" && typeof definition.Content === "string"), "NotificationMetadataInvalid", "definition");
    const fields = formValidationFields(owner);
    const delivery = notificationDelivery(fixed.reads, definition.From === baseline.From ? void 0 : definition.From);
    validateNotificationDelivery(definition, { ...delivery, fields }, baseline);
    if (Object.hasOwn(patch, "Rules"))
      validateNotificationRules(definition, fields);
    args = encodeNotification(definition, target2, "Update", native);
  } else {
    const baseline = decodePublicForm(native, target2);
    const resources = await completeFormResources(fixed.source, snapshot, true);
    const fields = formValidationFields(decodeUatMetadataReadV2(owner.wire, target2));
    const definition = { ...baseline.definition, ...fixed.input.patch };
    if (fixed.input.patch.Resource !== void 0) {
      definition.Ext = object(definition.Resource, "Resource").ext;
      keys.push("Ext");
    }
    const candidate3 = prepareCompletePublicFormUpdate(target2, baseline.definition, definition, [], keys.map((key) => "/" + key), resources, fields);
    args = encodePublicForm(candidate3.input.definition, target2, "Update", baseline);
  }
  validateFormWire(args, operation4.InputSchema);
  signal?.throwIfAborted();
  const artifact = {
    kind: "ListChildDraft",
    target: target2,
    arguments: args,
    contract: {
      tool: "appbuilder_list_object_write",
      toolHash: pins8.tools.appbuilder_list_object_write.declarationHash
    },
    expectedReceipt: { Kind: kind2, ListId: int64(target2.listId), ObjectIds: [childId] },
    readsHash: contentHash(asJson2(fixed.reads)),
    approvalHash: contentHash(asJson2(fixed.input)),
    snapshotHash: fixed.source.ref.snapshotHash,
    ...native.Status !== 0 && !Object.hasOwn(patch, "Status") ? { preserveStatus: true } : {},
    ...kind2 === "PublicForm" && Object.hasOwn(patch, "Status") ? { publicFormStatus: patch.Status } : {},
    ...notificationStatus === void 0 ? {} : { notificationStatus }
  };
  return deepFreeze({ ...artifact, requestHash: contentHash(asJson2(artifact)) });
}
function decodeListChildDraftReceipt(artifact, response2) {
  try {
    return decodeNumericReceipt(parseMcpBody(response2), "List", { success: 0, failed: [] }, artifact.expectedReceipt);
  } catch {
    return interruptedSubmission("Transport", "ListChildDraftUncertain");
  }
}

// dist/runtime/native-notification-delete.js
function notificationIndex(metadata2, target2) {
  const owner = decodeMaintenanceOwner(metadata2, target2);
  const index = object(object(owner.wire, "metadata.Data").ObjectIndex, "ObjectIndex");
  requireValue(Array.isArray(index.Items) && (index.TotalCount === void 0 || index.TotalCount === index.Items.length), "IncompleteNotificationObjectIndex", "ObjectIndex");
  return { owner, items: index.Items.map((item) => object(item, "ObjectIndex.Items")) };
}
function prepareNotificationDelete(preparation) {
  const fixed = structuredClone(preparation);
  exact(fixed, ["kind", "target", "reads"], [], "preparation");
  exact(fixed.target, ["applicationId", "listId", "objectId", "listType"], [], "target");
  exact(fixed.reads, ["contract", "metadata"], [], "reads");
  const { target: target2, reads } = fixed;
  const applicationId = int64(target2.applicationId), listId = int64(target2.listId), id3 = int64(target2.objectId);
  requireValue(fixed.kind === "NotificationDelete" && target2.listType === 1 && id3 !== listId, "NotificationDeleteTargetMismatch", "target");
  const { owner, items: items2 } = notificationIndex(reads.metadata, target2);
  const matches6 = items2.filter((item) => item.ObjectID === id3);
  requireValue(!owner.readOnly && matches6.length === 1 && matches6[0].Kind === "Notification", "NotificationDeleteTargetMismatch", "ObjectIndex");
  const contract4 = object(parseMcpBody(reads.contract), "contract");
  const tool2 = "appbuilder_list_object_write";
  requireValue(contract4.ToolName === tool2 && contract4.Mode === "Delete" && contract4.Target === "Notification" && contract4.DefinitionMember === "Notification", "NotificationDeleteContractMismatch", "contract");
  const args = { applicationId, listId, kind: "Notification", input: { Mode: "Delete", DeleteIds: [id3] } };
  assertJson(contract4.InputSchema);
  validateFormWire(args, contract4.InputSchema);
  assertJson(reads);
  const artifact = {
    kind: "NotificationDelete",
    target: target2,
    arguments: args,
    readsHash: contentHash(reads),
    contract: { tool: tool2, toolHash: native_notification_generated_default.tools.appbuilder_list_object_write.declarationHash }
  };
  const material2 = artifact;
  assertJson(material2);
  return deepFreeze({ ...artifact, requestHash: contentHash(material2) });
}
function decodeNotificationDelete(artifact, response2, _legacyReadback) {
  const pending = { kind: "NotificationDelete", status: "Unknown", automaticReplay: false };
  try {
    const body = object(parseMcpBody(response2 ?? { isError: true }), "response");
    const receipt = object(body.Receipt, "Receipt");
    const { target: target2 } = artifact;
    requireValue(body.Status === 0 && body.Data === true && receipt.Kind === "Notification" && receipt.ListId === target2.listId && (body.PartialReceipts === void 0 || Array.isArray(body.PartialReceipts) && body.PartialReceipts.length === 0) && receipt.Deleted === true && Array.isArray(receipt.DeletedIds) && receipt.DeletedIds.length === 1 && receipt.DeletedIds[0] === target2.objectId, "NotificationDeleteReceiptMismatch", "Receipt");
    requireValue(response2?.isError !== true, "NotificationDeleteReceiptMismatch", "response");
    return { ...pending, status: "Succeeded", deletedId: target2.objectId };
  } catch {
    return pending;
  }
}

// dist/runtime/native-list-write-host.js
function bind(step, artifact) {
  checkIdentity(step.identity);
  requireValue(isNativeHost(step.identity.host) && isAtomicNativeConnection(step.identity), "NativeListWriteHostUnsupported", "identity");
  requireValue(Number.isSafeInteger(step.attempt) && step.attempt > 0, "InvalidListWriteAttempt", "attempt");
  const { requestHash, ...prepared2 } = artifact;
  requireValue(sha256(requestHash) === contentHash(asJson2(prepared2)), "ListWriteArtifactMismatch", "requestHash");
  const actions3 = { List: "UpdateList", Fields: "UpdateFields", Notification: "UpdateDisabledNotification", PublicForm: "UpdateUnpublishedPublicForm" };
  const action = artifact.kind === "ListSampleRecords" ? "CreateSampleRecords" : artifact.kind === "ListChildDraft" && artifact.notificationStatus !== void 0 ? "SetNotificationStatus" : artifact.kind === "ListChildDraft" && (artifact.preserveStatus || artifact.publicFormStatus !== void 0) ? artifact.expectedReceipt.Kind === "PublicForm" ? "UpdateExistingPublicForm" : "UpdateExistingNotification" : actions3[artifact.expectedReceipt.Kind];
  return deepFreeze(structuredClone({
    identity: step.identity,
    stepKey: text(step.stepKey, "stepKey"),
    attempt: step.attempt,
    target: artifact.target,
    action,
    requestHash,
    approvalHash: sha256(artifact.approvalHash),
    tool: artifact.contract.tool,
    declarationHash: sha256(artifact.contract.toolHash)
  }));
}
function uncertain(binding2) {
  return { status: "Unknown", possiblePartialWrite: binding2.action === "CreateSampleRecords", automaticReplay: false };
}
async function execute(host, binding2, authorize, rebuild, decode2, signal) {
  let entered = false;
  let claim;
  let result;
  signal?.throwIfAborted();
  try {
    await authorize(async (access2) => {
      requireValue(!entered, "ListWriteAuthorizationReentered", "binding");
      entered = true;
      requireValue(same23(access2.binding, binding2), "ListWriteAuthorizationMismatch", "binding");
      requireValue(access2.permissionPreflight !== "Denied", "ListWritePermissionDenied", "target");
      requireValue(access2.permissionPreflight === "Allowed" || access2.permissionPreflight === "Unavailable", "InvalidListWritePreflight", "target");
      const fixed = await rebuild(access2);
      signal?.throwIfAborted();
      const received = await host.claim(binding2);
      requireValue(received, "ListWriteAlreadyClaimed", "attempt");
      requireValue(same23(received.binding, binding2) && text(received.actionRef, "actionRef"), "ListWriteClaimMismatch", "claim");
      claim = deepFreeze(structuredClone(received));
      let response2 = null;
      try {
        signal?.throwIfAborted();
        const call = deepFreeze({ registeredToolName: registeredTool(binding2.tool), arguments: asJson2(fixed.arguments) });
        const observed = structuredClone(await access2.dispatch(call, signal));
        asJson2(observed);
        response2 = deepFreeze(observed);
        result = decode2(response2);
      } catch {
        result = uncertain(binding2);
      }
      await host.finish(claim, response2, asJson2(result));
    });
  } catch (error2) {
    if (!claim)
      throw error2;
    return deepFreeze({ claim, result: uncertain(binding2), automaticReplay: false });
  }
  requireValue(claim && result, "ListWriteAuthorizationUnavailable", "binding");
  return deepFreeze({ claim, result, automaticReplay: false });
}
async function dispatchApprovedListMaintenance(host, step, artifact, input2, source2, signal) {
  const fixed = deepFreeze(structuredClone({ artifact, input: input2, source: source2 }));
  const binding2 = bind(step, fixed.artifact);
  return execute(host, binding2, (use) => host.withAuthorizedMaintenance(binding2, use, signal), (access2) => revalidateNativeListMaintenance(fixed.artifact, fixed.input, access2.reads, fixed.source, signal), (response2) => decodeNativeListMaintenanceReceipt(fixed.artifact, binding2.requestHash, response2), signal);
}
async function dispatchApprovedListSampleRecords(host, step, artifact, records, signal) {
  const fixed = deepFreeze(structuredClone({ artifact, records }));
  const binding2 = bind(step, fixed.artifact);
  return execute(host, binding2, (use) => host.withAuthorizedSampleCreate(binding2, use, signal), async (access2) => {
    return revalidateListSampleRecords(fixed.artifact, binding2.target, fixed.records, access2.contract, access2.metadata, access2.lookupEvidence, access2.codec);
  }, (response2) => {
    const result = decodeSampleRecordsReceipt(fixed.artifact, binding2.requestHash, response2);
    return result.status === "IdentitiesConfirmed" ? result : uncertain(binding2);
  }, signal);
}
async function dispatchApprovedListChildDraft(host, step, artifact, input2, source2, signal) {
  const fixed = deepFreeze(structuredClone({ artifact, input: input2, source: source2 }));
  const binding2 = bind(step, fixed.artifact), authorize = host.withAuthorizedChildDraft?.bind(host);
  requireValue(authorize, "ListChildDraftAuthorizationUnavailable", "host");
  return execute(host, binding2, (use) => authorize(binding2, use, signal), async (access2) => {
    const rebuilt = await prepareExistingListChildDraft(fixed.input, access2.reads, fixed.source, signal);
    requireValue(same23(rebuilt, fixed.artifact), "ListWriteArtifactMismatch", "requestHash");
    return rebuilt;
  }, (response2) => decodeListChildDraftReceipt(fixed.artifact, response2), signal);
}
async function readbackApprovedListSampleRecords(host, claim, artifact, signal) {
  const fixed = deepFreeze(structuredClone({ claim, artifact }));
  const binding2 = bind(fixed.claim.binding, fixed.artifact);
  requireValue(same23(binding2, fixed.claim.binding) && text(fixed.claim.actionRef, "actionRef"), "ListWriteClaimMismatch", "claim");
  const calls = sampleRecordReadbackCalls(fixed.artifact, binding2.requestHash);
  let entered = false;
  const result = await host.withAuthorizedSampleReadback(fixed.claim, async (access2) => {
    requireValue(!entered, "ListWriteAuthorizationReentered", "claim");
    entered = true;
    requireValue(same23(access2.claim, fixed.claim), "ListReadbackBindingMismatch", "claim");
    const observations = [];
    for (const call of calls) {
      signal?.throwIfAborted();
      try {
        observations.push({ call, response: structuredClone(await access2.read(call, signal)) });
      } catch {
        signal?.throwIfAborted();
      }
    }
    signal?.throwIfAborted();
    return reconcileSampleRecordReadbacks(fixed.artifact, binding2.requestHash, observations, access2.codec);
  }, signal);
  requireValue(entered, "ListReadbackAuthorizationUnavailable", "claim");
  return result;
}

// dist/runtime/native-list-write-journal.js
import { randomUUID as randomUUID20 } from "node:crypto";
import { join as join17 } from "node:path";
var NativeListWriteJournal = class _NativeListWriteJournal {
  directory;
  writer;
  constructor(directory2) {
    this.directory = directory2;
    this.writer = new LocalWriter(directory2);
  }
  static async open(directory2) {
    return new _NativeListWriteJournal(await privateDirectory(directory2));
  }
  path(identity2, stepKey) {
    checkIdentity(identity2);
    return join17(this.directory, `${contentHash(asJson2({ runId: identity2.runId, stepKey: text(stepKey, "stepKey") }))}.json`);
  }
  async read(path2) {
    try {
      const entry = JSON.parse(await readPrivate(path2));
      requireValue(entry.claim && Object.hasOwn(entry, "outcome") && this.path(entry.claim.binding.identity, entry.claim.binding.stepKey) === path2, "InvalidListWriteJournalEntry", "journal");
      return deepFreeze(entry);
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return null;
      throw error2;
    }
  }
  async claim(binding2) {
    const fixed = deepFreeze(structuredClone(binding2));
    const path2 = this.path(fixed.identity, fixed.stepKey);
    return this.writer.withWriter(async () => {
      if (await this.read(path2))
        return null;
      const claim = deepFreeze({ binding: fixed, actionRef: randomUUID20() });
      await atomicReplace(path2, canonicalJson(asJson2({ claim, outcome: null })));
      return claim;
    });
  }
  async finish(claim, response2, result) {
    const fixed = deepFreeze(structuredClone({ claim, outcome: { response: response2, result } }));
    const path2 = this.path(fixed.claim.binding.identity, fixed.claim.binding.stepKey);
    await this.writer.withWriter(async () => {
      const prior = await this.read(path2);
      requireValue(prior && same23(prior.claim, fixed.claim), "ListWriteClaimMismatch", "journal");
      if (prior.outcome) {
        requireValue(same23(prior.outcome, fixed.outcome), "ListWriteJournalOutcomeMismatch", "journal");
        return;
      }
      await atomicReplace(path2, canonicalJson(asJson2(fixed)));
    });
  }
  async inspect(claim) {
    const fixed = deepFreeze(structuredClone(claim));
    const entry = await this.inspectStep(fixed.binding.identity, fixed.binding.stepKey);
    requireValue(entry && same23(entry.claim, fixed), "ListWriteClaimMismatch", "journal");
    return entry;
  }
  async inspectStep(identity2, stepKey) {
    const fixed = deepFreeze(structuredClone(identity2));
    const entry = await this.read(this.path(fixed, stepKey));
    requireValue(!entry || same23(entry.claim.binding.identity, fixed), "ListWriteClaimMismatch", "journal");
    return entry;
  }
};

// dist/runtime/ak-agent-call-api.js
function initializeCompleteNativeAkAgentCallApiSettings(input2, context) {
  const prepared2 = prepareCompleteNativeAkAgentCallApiSettings(input2);
  context.signal?.throwIfAborted();
  return initializeCompleteNativeAkAgentCallApiBindings(prepared2, context.connections, context.baseline, context.refreshConnection);
}

// dist/runtime/ak-agent-native-service.js
async function serviceSettings(input2, context, validate) {
  const settings = cloneCompleteNativeAkAgentServiceSettings(input2), service2 = context.service;
  if (service2 === null)
    return settings;
  const id3 = requiredCompleteNativeAkAgentServiceId(settings), selected2 = await service2.getCustomService(id3, context.signal);
  if (selected2 === null)
    throw new AkAgentInitializationError("agent_definition_invalid", "Selected Custom Service is unavailable in the current application.");
  if (selected2.ID.toString() !== id3)
    throw new AkAgentInitializationError("agent_definition_invalid", "Custom Service identity does not match the selected source.");
  const config = readNativeCustomServiceDraftConfig(selected2.DraftConfig.getRawText());
  if (config === null)
    throw new AkAgentInitializationError("agent_definition_invalid", "Custom Service variable configuration is unavailable.");
  const steps = validate ? validateCompleteNativeAkAgentServiceBindings(settings, config, context.connections, context.baseline, context.refreshConnections) : initializeCompleteNativeAkAgentServiceBindings(settings, config, context.connections);
  for (; ; ) {
    const step = steps.next();
    if (step.done)
      return step.value;
    context.signal?.throwIfAborted();
  }
}
function initializeCompleteNativeAkAgentServiceSource(input2, context) {
  return serviceSettings(input2, context, false);
}
function validateCompleteNativeAkAgentServiceSource(input2, context) {
  return serviceSettings(input2, context, true);
}

// dist/runtime/ak-agent-native-selected-source.js
async function initializeCompleteNativeAkAgentSelectedSource(input2, context) {
  const prepared2 = prepareCompleteNativeAkAgentSelectedSource(input2), { service: service2, signal, runContext, culture, onUnexpectedFailure: log } = context;
  if (service2 === null)
    throw new AkAgentInitializationError("agent_definition_invalid", "The host must provide selected Agent variables before creating a Run Agent component.");
  const requested = readCompleteNativeRequestedAgentScope(prepared2.data, culture);
  let source2;
  try {
    source2 = await service2.getAgent(prepared2.id, signal);
  } catch (error2) {
    const cancelled = isAkAgentSourceException(error2, "OperationCanceledException") || error2 instanceof DOMException && error2.name === "AbortError";
    if (cancelled && signal?.aborted)
      throw error2;
    if (isAkAgentSourceException(error2, "NotSupportedException"))
      throw new AkAgentInitializationError("agent_definition_invalid", "The host does not expose selected Agent variables required to create a Run Agent component.");
    if (!isExpectedAkAgentSourceServiceFailure(error2))
      log(error2, "ReadSelectedAgentVariables", prepared2.id);
    throw new AkAgentInitializationError("agent_definition_invalid", "Selected Agent variables could not be loaded.");
  }
  return completeNativeAkAgentSelectedSourceBindings(prepared2, source2, requested, runContext);
}

// dist/runtime/ak-agent-native-workflow-source.js
async function initializeCompleteNativeAkAgentWorkflowSource(input2, context) {
  const prepared2 = prepareCompleteNativeAkAgentWorkflowSource(input2), { service: service2, signal, onUnexpectedFailure: log } = context;
  if (service2 === null)
    throw new AkAgentInitializationError("agent_definition_invalid", "The host must provide selected Workflow variables before validating Start Workflow bindings.");
  let workflow;
  try {
    workflow = await service2.getWorkflowMetadata(prepared2.key, signal);
  } catch (error2) {
    const cancelled = isAkAgentSourceException(error2, "OperationCanceledException") || error2 instanceof DOMException && error2.name === "AbortError";
    if (cancelled && signal?.aborted)
      throw error2;
    if (isAkAgentSourceException(error2, "NotSupportedException"))
      throw new AkAgentInitializationError("agent_definition_invalid", "The host does not expose selected Workflow variables required to validate Start Workflow bindings.");
    if (!isExpectedAkAgentSourceServiceFailure(error2))
      log(error2, "ReadSelectedWorkflowVariables", prepared2.key);
    throw new AkAgentInitializationError("agent_definition_invalid", "Selected Workflow variables could not be loaded.");
  }
  return completeNativeAkAgentWorkflowSourceBindings(prepared2, workflow);
}

// dist/runtime/ak-agent-native-list-source.js
async function initializeCompleteNativeAkAgentListSource(input2, subType, context) {
  function invalid69(message2) {
    throw new AkAgentInitializationError("agent_component_source_binding_invalid", message2);
  }
  const settings = new Map([...input2].map(([key, value]) => [key, cloneNativeJsonNode(value)])), data3 = nativeNodeObject(settings.get("Data") ?? null);
  if (!data3)
    invalid69("List tools require Settings.Data from the selected list.");
  settings.set("Data", data3);
  let id3;
  try {
    id3 = requiredCompleteNativeAkAgentSourceId(data3, "List tool");
  } catch (error2) {
    if (error2 instanceof AkAgentInitializationError)
      invalid69(error2.message);
    throw error2;
  }
  const { service: service2, signal, onUnexpectedFailure: log } = context;
  if (service2 === null)
    invalid69("The host must provide selected-list metadata before configuring list tools.");
  let metadata2;
  try {
    metadata2 = await service2.getDataListMetadata(id3, signal);
  } catch (error2) {
    if (isAkAgentSourceException(error2, "OperationCanceledException") && signal?.aborted || isAkAgentSourceException(error2, "OutOfMemoryException") || error2 instanceof DOMException && error2.name === "AbortError" && signal?.aborted)
      throw error2;
    if (!isExpectedAkAgentSourceServiceFailure(error2))
      log(error2, "ReadSelectedListMetadata", id3);
    invalid69("Selected-list metadata could not be loaded.");
  }
  if (metadata2 === null || metadata2.ListId !== id3)
    invalid69(`Selected list '${id3}' was not found or is not accessible.`);
  if (metadata2.AppId < 0 || metadata2.ListSetId === null || isBuilderWhitespace(metadata2.ListSetId))
    invalid69("Selected-list metadata does not contain a valid application scope.");
  try {
    validateCompleteNativeAkAgentSourceIdentity(data3, { appId: metadata2.AppId, listSetId: metadata2.ListSetId }, "List tool");
  } catch (error2) {
    if (error2 instanceof AkAgentInitializationError)
      invalid69(error2.message);
    throw error2;
  }
  data3.set("AppID", new NativeJsonElement(String(metadata2.AppId)));
  data3.set("ListSetID", new NativeJsonElement(serializeProviderJsonNode(metadata2.ListSetId)));
  if (subType !== 3 && metadata2.ReadOnly)
    invalid69("Add, Edit and Delete Item require a writable selected list.");
  return initializeCompleteNativeAkAgentListBindings(settings, metadata2, subType);
}

// dist/runtime/native-agent-resources.js
var NativeEmptyBuilderResourceCatalog = class {
  SearchAsync(_query, _allowedScopes, _maxResults = 5, _signal) {
    return Promise.resolve([]);
  }
  GetAsync(_relativePath, _allowedScopes, _signal) {
    return Promise.resolve(null);
  }
  ListAsync(_relativePrefix, _allowedScopes, _signal) {
    return Promise.resolve([]);
  }
};
var NativeInlineAgentResourceProvider = class {
  ResolveAsync(definition, signal) {
    nativeChildNotNull(definition, "definition");
    if (signal?.aborted)
      throw new NativeChildRuntimeError("OperationCanceledException", "The operation was canceled.");
    return Promise.resolve(nativeAgentResourceSnapshot({ SnapshotId: `inline:${definition.AgentType}`, AgentType: definition.AgentType, Instructions: definition.Instructions }));
  }
};

// dist/runtime/native-child-agent-dispatcher.js
function checkedSequence(parent, index) {
  const first2 = parent + index;
  if (!Number.isInteger(parent) || parent < -2147483648 || parent > 2147483647 || first2 < -2147483648 || first2 > 2147483647 || first2 + 1 > 2147483647)
    throw new NativeChildRuntimeError("OverflowException", "Arithmetic operation resulted in an overflow.");
  return first2 + 1;
}
function initialDraft(context, mode, identity2) {
  switch (mode) {
    case NativeChildAgentStartMode.ResumeFromDraft:
      return context.RuntimeState.TakeChildAgentRetryDraft(identity2);
    case NativeChildAgentStartMode.ExecuteApprovedPlan:
      return null;
    default:
      throw new NativeChildRuntimeError("ArgumentOutOfRangeException", `Unknown child Agent start mode. (Parameter 'startMode')
Actual value was ${mode}.`, null, "startMode");
  }
}
function serializeResume(context, value) {
  if (context.SerializeResumeDataToElement)
    return context.SerializeResumeDataToElement(value);
  return nativeChildConfigurationError("The original default CLR ResumeData serializer is required for this runtime type.");
}
async function createNativeChildAgentSequence(context, requests, signal) {
  nativeChildNotNull(context, "context");
  nativeChildNotNull(requests, "requests");
  if (requests.length === 0)
    nativeChildArgument("At least one child Agent request is required.", "requests");
  const items2 = [];
  let previousRunId = null;
  for (let index = 0; index < requests.length; index++) {
    const request = requests[index];
    if (request == null)
      nativeChildArgument(`Child Agent request at index '${index}' is null.`, "requests");
    nativeChildRequired(request.AgentType, "AgentType");
    const agentType = trimBuilderWhitespace(request.AgentType);
    nativeChildRequired(request.UserMessage, "UserMessage");
    const taskInput = trimBuilderWhitespace(request.UserMessage);
    const childDefinition = context.AgentRegistry.GetRequired(agentType);
    const title = request.DisplayTitle === null || isBuilderWhitespace(request.DisplayTitle) ? childDefinition.Name : trimBuilderWhitespace(request.DisplayTitle);
    const operationKey = request.OperationKey === null ? null : trimBuilderWhitespace(request.OperationKey);
    const retryIdentity = { ParentAgentType: context.AgentDefinition.AgentType, ChildAgentType: agentType, Title: operationKey ?? title, TargetObjectKey: operationKey ?? (request.TargetObjectKey === null ? null : trimBuilderWhitespace(request.TargetObjectKey)) };
    const initialDefinition = request.InitialDefinition ?? initialDraft(context, request.StartMode, retryIdentity);
    const childRunId = request.ReservedRunId ?? context.IdGenerator.NextId();
    if (childRunId <= 0n)
      nativeChildArgument("Child run identity must be positive.");
    const childTask = nativeTaskStep({
      TenantId: context.Task.TenantId,
      PlanId: context.Task.PlanId,
      ChatId: context.Task.ChatId,
      RootMessageId: context.Task.RootMessageId,
      RunId: childRunId,
      ParentRunId: context.Task.RunId,
      AgentType: agentType,
      Title: title,
      TaskInput: taskInput,
      Status: previousRunId === null ? NativeTaskStatus.Pending : NativeTaskStatus.AwaitingDependency,
      SuspendReason: previousRunId === null ? NativeSuspendReason.None : NativeSuspendReason.DependencyRequired,
      RunAsUserId: context.Task.RunAsUserId,
      Sequence: checkedSequence(context.Task.Sequence, index)
    });
    const childContext = context.ContextRegistry.CreateChild(childTask, context.AgentContext.Current, null, null, request.TargetObjectKey, request.AdditionalContextFrames, initialDefinition);
    if (request.Resources !== null) {
      const prepare = context.PrepareChildResourceSnapshotAsync ?? nativeChildConfigurationError("Child resource bindings require snapshot preparation.");
      await prepare(childTask, { ...childDefinition, Resources: request.Resources }, signal);
    }
    await context.Scheduler.CreateChildTaskAsync(childTask, context.AgentContext.Current, previousRunId === null ? [] : [previousRunId], context.Task.RunId, childContext.RequirementsObject, childContext, signal);
    context.RuntimeState.TrackChildRuns([childRunId]);
    items2.push({ RunId: childRunId, ResumeData: request.ResumeData === null ? null : serializeResume(context, request.ResumeData), RetryIdentity: retryIdentity });
    previousRunId = childRunId;
  }
  return new NativeChildAgentSequence(items2);
}

// dist/runtime/native-child-artifact-integrator.js
var NativeChildArtifactIntegrator = class {
  #applicators = /* @__PURE__ */ new Map();
  constructor(applicators) {
    nativeChildNotNull(applicators, "applicators");
    for (const item of applicators) {
      if (item == null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      const parentType = item.ParentAgentType, artifactType3 = item.ArtifactType;
      let artifacts = this.#applicators.get(parentType);
      if (artifacts === void 0) {
        artifacts = /* @__PURE__ */ new Map();
        this.#applicators.set(parentType, artifacts);
      }
      if (artifacts.has(artifactType3))
        throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: (${parentType ?? ""}, ${artifactType3 ?? ""})`);
      artifacts.set(artifactType3, item);
    }
  }
  async ApplyChildDependenciesAsync(parentContext, dependencyOutputs, runtimeState, executionStore, signal) {
    const parent = parentContext.Current.Execution, childOutputs = [];
    for (const output of dependencyOutputs) {
      const parentType = parentContext.Current.AgentType, artifactType3 = output.Artifact.ArtifactType;
      if (!this.#applicators.get(parentType)?.has(artifactType3))
        continue;
      const source2 = await executionStore.GetTaskAsync(parent.TenantId, output.RunId, signal) ?? nativeExecutionStateError(`Dependency task '${output.RunId}' is missing.`);
      if (source2.PlanId === parent.PlanId && source2.ParentRunId === parent.RunId)
        childOutputs.push(output);
    }
    return await this.ApplyAsync(parentContext, childOutputs, runtimeState, signal);
  }
  async ApplyAsync(parentContext, dependencyOutputs, runtimeState, signal) {
    nativeChildNotNull(parentContext, "parentContext");
    nativeChildNotNull(dependencyOutputs, "dependencyOutputs");
    nativeChildNotNull(runtimeState, "runtimeState");
    const results = [];
    for (const output of dependencyOutputs) {
      const artifact = output.Artifact, applicator = this.#applicators.get(parentContext.Current.AgentType)?.get(artifact.ArtifactType);
      if (applicator === void 0)
        continue;
      const todo2 = runtimeState.GetTodoByChildRunId(artifact.RunId);
      if (todo2?.ExpectedArtifactType != null && todo2.ExpectedArtifactType !== artifact.ArtifactType)
        nativeExecutionStateError(`Child run '${artifact.RunId}' returned Artifact type '${artifact.ArtifactType}', but todo '${todo2.Key}' expects '${todo2.ExpectedArtifactType}'.`);
      const [targetKey2, stateChanged] = await applicator.ApplyAsync(parentContext, artifact, todo2?.TargetKey ?? null, signal);
      const todoResult = runtimeState.CompleteChild(artifact.RunId, `Child Artifact '${artifact.ArtifactType}' target '${targetKey2}' was validated and applied.`);
      results.push({ ChildRunId: artifact.RunId, ArtifactType: artifact.ArtifactType, TargetKey: targetKey2, StateChanged: stateChanged, AffectedTodoKeys: todoResult.AffectedKeys });
    }
    return results;
  }
  async ApplyArtifactAsync(parentContext, artifact, expectedTargetKey, signal) {
    nativeChildNotNull(parentContext, "parentContext");
    nativeChildNotNull(artifact, "artifact");
    const applicator = this.#applicators.get(parentContext.Current.AgentType)?.get(artifact.ArtifactType) ?? nativeExecutionStateError(`Agent '${parentContext.Current.AgentType}' cannot apply child Artifact type '${artifact.ArtifactType}'.`);
    const [targetKey2, stateChanged] = await applicator.ApplyAsync(parentContext, artifact, expectedTargetKey, signal);
    return { ChildRunId: artifact.RunId, ArtifactType: artifact.ArtifactType, TargetKey: targetKey2, StateChanged: stateChanged, AffectedTodoKeys: [] };
  }
};

// dist/runtime/ak-agent-native-artifact.js
async function validateCompleteNativeAkAgentArtifactInContext(value, copilot, baseline, run, services, exceptionIs2) {
  const invalid69 = await run(validateCompleteNativeAkAgentArtifact(value, copilot, baseline));
  if (invalid69 !== null)
    return invalid69;
  for (const component of value.Components ?? []) {
    if (component === null)
      nativeAkAgentNullReference();
    if (component.Type !== 2 || component.SubType !== 9 || baseline !== null && (baseline.Components ?? []).some((original) => {
      if (original === null)
        nativeAkAgentNullReference();
      return original.ID === component.ID;
    }))
      continue;
    try {
      const parsed = new NativeJsonElement(component.Settings.getRawText());
      if (parsed.valueKind === "Null")
        nativeAkAgentNullReference();
      if (parsed.valueKind !== "Object")
        throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
      await validateCompleteNativeAkAgentServiceSource(nativeNodeObject(parsed), { ...services, baseline: null, refreshConnections: false });
    } catch (error2) {
      if (exceptionIs2(error2, "OperationCanceledException") && services.signal?.aborted)
        throw error2;
      if (exceptionIs2(error2, "InvalidOperationException") || exceptionIs2(error2, "InvalidDataException") || exceptionIs2(error2, "JsonException"))
        return { code: "agent_component_source_binding_invalid", message: error2.message };
      throw error2;
    }
  }
  return null;
}
async function resolveCompleteNativeAkAgentValidationBaseline(frame2, hasDesignPlans, stateBaseline2, tenantId, chatId, readTree, resolveNode, readBaseline) {
  if (frame2 === null || !hasDesignPlans)
    return stateBaseline2;
  const tree = await readTree(tenantId, frame2);
  if (tree === null || tree.Revision.Status !== 3 || tree.Revision.ChatId !== chatId)
    throw new NativeAkAgentArtifactSchemaError("The approved Agent validation baseline is unavailable.");
  const node = resolveNode(tree, frame2);
  if (node.Kind !== "akagent-plan")
    throw new NativeAkAgentArtifactSchemaError("Agent validation requires its approved resource plan.");
  return readBaseline(tree, node);
}
async function commitCompleteNativeAkAgentDraft(value, copilot, current, connections, resolveBaseline, run, updateState, exceptionIs2) {
  let rejection;
  try {
    rejection = await run(validateCompleteNativeAkAgentArtifact(value, copilot, await resolveBaseline()));
  } catch (error2) {
    if (exceptionIs2(error2, "InvalidDataException") || exceptionIs2(error2, "JsonException"))
      return { accepted: false, rejection: { code: "agent_definition_invalid", message: error2.message } };
    throw error2;
  }
  if (rejection !== null)
    return { accepted: false, rejection };
  const result = new NativeJsonElement(writeNativeAkAgentDefinition(value), { maxDepth: 224 });
  await updateState(value, connections);
  return { accepted: true, message: current === null ? "AgentInfo definition was generated and validated." : "AgentInfo definition was modified and validated.", definition: result };
}

// dist/runtime/ak-agent-native-authorization.js
function invalid(message2) {
  throw new NativeAkAgentArtifactSchemaError(message2);
}
function validateCompleteNativeAkAgentTemperatureValue(temperature, allowTemperature) {
  if (!Number.isFinite(temperature) || temperature < 0 || temperature > 2)
    invalid("/Draft/Model/Temperature: must be a number between 0 and 2.");
  if (allowTemperature !== true)
    invalid("Temperature changes require the selected model's authoritative AllowTemperature=true.");
}
function validateCompleteNativeAkAgentTemperature(contract4, model, baseline) {
  if (model.Temperature === (baseline?.Temperature ?? null))
    return;
  if (model.Temperature === null)
    invalid("Temperature changes must specify an approved numeric value.");
  validateCompleteNativeAkAgentTemperatureValue(model.Temperature, contract4.AkAgentModelAllowTemperature);
  const approved = contract4.AkAgentModel;
  if (approved === null || approved.Id !== model.Id || approved.Type !== model.Type || approved.ConnectionId !== model.ConnectionId || approved.Temperature !== model.Temperature)
    invalid("Temperature and model identity must match the approved model selection.");
}
async function validateCompleteNativeAkAgentTemperatureDraft(model, baseline, frame2, hasDesignPlans, tenantId, chatId, readTree, resolveNode) {
  if (model === null || model.Temperature === (baseline?.Temperature ?? null))
    return;
  if (frame2 === null)
    invalid("Temperature changes require approved model metadata; resolve AllowTemperature during planning.");
  const tree = hasDesignPlans ? await readTree(tenantId, frame2) : null;
  if (tree === null || tree.Revision.Status !== 3 || tree.Revision.TenantId !== tenantId || tree.Revision.ChatId !== chatId)
    invalid("The approved model metadata is unavailable for this Agent execution.");
  const node = resolveNode(tree, frame2);
  if (node.Kind !== "akagent-plan")
    invalid("Temperature metadata must belong to the approved Agent plan.");
  validateCompleteNativeAkAgentTemperature(node.Contract, model, baseline);
}
async function resolveCompleteNativeAkAgentConnections(frame2, hasDesignPlans, tenantId, chatId, current, readTree, resolveNode) {
  const connections = /* @__PURE__ */ new Map();
  if (frame2 !== null) {
    if (!hasDesignPlans)
      throw new NativeJsonValueError("InvalidOperationException", "Approved connection query results require the design plan store.");
    const tree = await readTree(tenantId, frame2);
    if (tree === null)
      invalid("The approved connection query results are unavailable.");
    const node = resolveNode(tree, frame2), approved = node.Contract.CallApiConnections;
    if (approved !== null && approved.length > 0) {
      if (tree.Revision.TenantId !== tenantId || tree.Revision.ChatId !== chatId || node.Kind !== "akagent-plan")
        invalid("Connection query results must belong to the current approved Agent plan.");
      for (const details of approved) {
        if (details === null)
          nativeAkAgentNullReference();
        validateNativeCallApiConnectionDetails(details);
        if (connections.has(details.Id))
          invalid("The approved plan contains duplicate connection IDs.");
        connections.set(details.Id, details);
      }
    }
  }
  for (const [key, value] of current)
    connections.set(key, value);
  return connections;
}

// dist/runtime/native-form-section.js
async function executeNativePreparedFormSection(context, prepared2, signal) {
  const requests = prepared2.requests.map((value) => {
    const request = nativeFormControlBuildRequest(value);
    return { ...request, AdditionalContextFrames: request.AdditionalContextFrames.map((frame2) => ({
      ...createNativeContextFrame(frame2.Kind, frame2.ObjectKey),
      Data: frame2.Data
    })) };
  });
  const updated = nativePreparedFormElement(prepared2.definition);
  await context.AgentContext.UpdateStateAsync(context.FormContextType, (current) => current.State.WithDefinition(updated), signal);
  if (requests.length === 0) {
    if (prepared2.error)
      throw new FormMutationError(prepared2.error.message);
    return NativeToolExecutionResult.Ok(prepared2.content);
  }
  const sequence2 = await createNativeChildAgentSequence({
    Task: context.Task,
    AgentDefinition: context.AgentDefinition,
    AgentRegistry: context.AgentRegistry,
    ContextRegistry: context.ContextRegistry,
    IdGenerator: context.IdGenerator,
    AgentContext: context.AgentContext,
    Scheduler: context.Scheduler,
    RuntimeState: context.RuntimeState,
    PrepareChildResourceSnapshotAsync: context.PrepareChildResourceSnapshotAsync?.bind(context) ?? null,
    SerializeResumeDataToElement: serializeNativeFormPlacement
  }, requests, signal);
  if (prepared2.error)
    throw new FormMutationError(prepared2.error.message);
  const state2 = prepared2.state;
  if (!state2)
    throw new FormMutationError("Section continuation state is invalid.");
  return NativeToolExecutionResult.WaitForChildAgents(sequence2, state2, {
    SerializeStorageToElement(value) {
      if (value !== state2)
        throw new TypeError("The original Section continuation record is required.");
      return serializeNativeFormSectionState(state2);
    }
  });
}
async function resumeNativeFormSectionTool(context, continuation2, children, signal) {
  let result;
  try {
    result = resumeNativeFormSectionFromState(() => {
      const definition = context.AgentContext.GetRequired(context.FormContextType).State.Definition;
      if (definition === null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Workflow form definition is unavailable during continuation.");
      if (definition.valueKind === "Null")
        throw new NativeChildRuntimeError("InvalidDataException", "Workflow form definition must contain a JSON object.");
      return definition;
    }, continuation2, children, context.JsonDomHashContext);
  } catch (error2) {
    if (error2 instanceof FormMutationError && error2.code)
      return NativeToolExecutionResult.Reject(error2.code, error2.message, error2.detailsRaw ?? error2.details);
    throw error2;
  }
  if (result.definitionRaw !== void 0) {
    const updated = new NativeJsonElement(result.definitionRaw, { maxDepth: 224 });
    await context.AgentContext.UpdateStateAsync(context.FormContextType, (current) => current.State.WithDefinition(updated), signal);
  }
  if (result.error)
    throw result.error;
  return NativeToolExecutionResult.Ok(result.content);
}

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
export { createNativeChildAgentSequence, validateCompleteNativeAkAgentApplicationSource, resolveCopilotDeploymentBinding, checkCopilotDeploymentBinding, NativeBusinessComponentExecutor, NativeBusinessComponentStore, NativeAgentRunStore, listMaintenanceContracts, prepareNativeListMaintenance, revalidateNativeListMaintenance, decodeNativeListMaintenanceReceipt, listSampleContract, sampleLookupReadCall, prepareListSampleRecords, revalidateListSampleRecords, decodeSampleRecordsReceipt, sampleRecordReadbackCalls, reconcileSampleRecordReadbacks, prepareExistingListChildDraft, decodeListChildDraftReceipt, prepareNotificationDelete, decodeNotificationDelete, dispatchApprovedListMaintenance, dispatchApprovedListSampleRecords, dispatchApprovedListChildDraft, readbackApprovedListSampleRecords, NativeListWriteJournal, initializeCompleteNativeAkAgentCallApiSettings, initializeCompleteNativeAkAgentServiceSource, validateCompleteNativeAkAgentServiceSource, initializeCompleteNativeAkAgentSelectedSource, initializeCompleteNativeAkAgentWorkflowSource, initializeCompleteNativeAkAgentListSource, NativeEmptyBuilderResourceCatalog, NativeInlineAgentResourceProvider, NativeChildArtifactIntegrator, validateCompleteNativeAkAgentArtifactInContext, resolveCompleteNativeAkAgentValidationBaseline, commitCompleteNativeAkAgentDraft, validateCompleteNativeAkAgentTemperatureValue, validateCompleteNativeAkAgentTemperature, validateCompleteNativeAkAgentTemperatureDraft, resolveCompleteNativeAkAgentConnections, executeNativePreparedFormSection, resumeNativeFormSectionTool, bindCompleteNativeAkAgentApplicationSources };
