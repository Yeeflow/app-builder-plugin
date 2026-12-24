import "./chunk-3DYTH6TW-part12.js";
import { deepFreeze, prepareCompleteAkAgentInitializationPatch, AkAgentInitializationError, validateCompleteAkAgentCreationShape, validateCompleteAkAgentTemperatureApproval, applyCompleteAkAgentCreationEntry, completeAkAgentCreatedComponent, validateCompleteAkAgentArtifact, AkAgentDefinitionError, NativeJsonParseError, NativeJsonValueError, requiredCompleteAkAgentSourceId, isBuilderWhitespace, validateCompleteAkAgentSourceIdentity, readCompleteWorkflowBasicVariables, validateCompleteAkAgentSourceVariables, readCompleteSelectedAkAgentVariables, buildCompleteRunAgentInputs, initializeCompleteAkAgentListBindings, assertJson, sha256, DOCUMENT_MCP_CONTRACT_HASHES, native_document_library_generated_default, requireValue, isNativeHost, matchesMcpEndpoint, DOCUMENT_SAMPLE_PATH, datePickerTimeZoneResource, notificationSamplePath, LIST_FORM_SECTION_SAMPLE, object, documentReadBody, nativeLayoutResources, exact, parseMcpBody, validateDocumentMetadata, DocumentLibraryFacade, int64, decodeDocumentList, decodeFieldLookupSources, decodeDocumentLayout, canonicalJson, DOCUMENT_LAYOUT_CARRIER_PATH, decodeUatView, decodeUatLayoutMetadataRead, decodeUatLayoutContext, contentDigest, prepareViewLayoutUpdate, decodeFormUpdateLayout, encodeDocument, ProtocolError, validateResourceContents, registeredTool, native_form_report_generated_default, normalizedScopes, FORM_REPORT_RESOURCE_REQUIREMENTS, scopeAllows, validateFormReportResources, projectReportVariables, validateFormReportSource, prepareFormReport, prepareFormReportUpdate, text, validateOfflineFormReportCandidate, REAL_SOURCE_FORM_REPORT_REQUIREMENTS, validateRealSourceFormReportResources, FORM_REPORT_DRAFT_REQUIREMENTS, validateFormReportDraftResources, FORM_REPORT_STATUS_REPAIR_REQUIREMENTS, validateFormReportStatusRepairResources, candidate, validateDataReportResources, validateDataReportSource, isDashboardSystemField, isActiveDataReportSourceField, dashboardStorageType, validateDashboardTableSource, validateDataReportGraphSource, dataReportGraphStorageType, dataReportCalculatedSourceType, prepareDataReport, prepareDataReportUpdate, validateOfflineDataReportCandidate, DASHBOARD_RESOURCE_REQUIREMENTS, validateDashboardResources, controlTreeEntries, dashboardResourceRequirements, dashboardControlTypes, dashboardStepTypes, dashboardCollectionStepTypes, prepareDashboardPage, prepareDashboardPageUpdate, DASHBOARD_BAR_CHART_SCHEMA, DASHBOARD_DATA_LIST_SCHEMA, DASHBOARD_PIE_CHART_SCHEMA, dashboardActionSteps, dashboardOptionalControls, validateOfflineDashboardCandidate, AKAGENT_RESOURCE_REQUIREMENTS, assertAkAgentSecretFree, prepareAkAgentCreate, prepareAkAgentUpdate, logicalTool, decodeBusinessIdAllocation, WORKFLOW_LIFECYCLE_TOOLS, pinnedTool } from "./chunk-3DYTH6TW-part0.js";
import { document_library_create_generated_default, DOCUMENT_CREATE_CONFIRMATION_HASH, validateDocumentCreateSubmission, LocalStepStore } from "./chunk-3DYTH6TW-part8.js";
import { cliReleaseRoot, currentCliResourceCatalog, createResourceSnapshot, restoreResourceSnapshot, captureAppPluginPublication, createCatalogSnapshot, decodeListWorkflowDefinition, assertCliRelease } from "./chunk-3DYTH6TW-part4.js";
import { same23, checkIdentity, asJson2, requireListTarget, currentAttempt, fixRequest, connectionOf, interruptedSubmission, checkConnection, readPrivate, errorCode, LocalWriter, atomicReplace } from "./chunk-3DYTH6TW-part7.js";
import { LocalResourceCatalog, openCurrentResourceAuthority, captureCatalogLock, prepareNativeFormReportUpdate, prepareNativeRealSourceFormReport, FORM_REPORT_DRAFT_BINDING, FORM_REPORT_STATUS_REPAIR_BINDING, formReportStatusRepairContractHash, formReportSaveToolHash, REAL_SOURCE_FORM_REPORT_BINDING, FORM_REPORT_EXECUTION_BINDING, formReportNativeFactsHash, formReportExecutionArguments, realSourceFormReportFactsHash, anyFormReportExecutionArguments, isNativeFormReportDraftInput, formReportDraftExecutionArguments, prepareFormReportDraft, formReportDraftContractHash, validateFormReportDraftParent, formReportDraftSaveResponse, formReportSimulationResponse, dataReportScopes, dataReportResources, prepareDataReportParent, validateDataReportParent, readWorkflowResource } from "./chunk-3DYTH6TW-part2.js";
import { contentHash, bytesHash, decodeNumericReceipt, decodeStatusReceipt, validateReceipt, validateResult, native_data_report_generated_default, native_dashboard_generated_default, native_agent_copilot_generated_default, validateFixedAkAgentResources, validateFixedAkAgentInput, encodeValidatedAkAgentCandidate } from "./chunk-3DYTH6TW-part1.js";
import { captureListFieldDatePreparation } from "./chunk-3DYTH6TW-part10.js";
import { prepareNativeDataReportUpdate, prepareNativeDashboardUpdate, native_workflow_generated_default, native_bundle_generated_default, readNativeApprovalBaseline } from "./chunk-3DYTH6TW-part3.js";


// dist/runtime/ak-agent-initialization.js
async function createCompleteAkAgentDraft(definition, context) {
  const entry = deepFreeze(structuredClone(context.entry));
  const resources = deepFreeze(structuredClone([...context.resources])), currentConnections = deepFreeze(structuredClone(context.currentConnections));
  const codec = context.codec, deserialize = codec.deserializeDefinition, services = context.services;
  const { nextId, resolveTemperatureApproval, resolveConnections, initializeComponentSettings, resolveValidationBaseline, commitDraft } = services;
  const signal = context.signal;
  const unchanged = () => {
    signal?.throwIfAborted();
    if (context.codec !== codec || codec.deserializeDefinition !== deserialize || context.services !== services || services.nextId !== nextId || services.resolveTemperatureApproval !== resolveTemperatureApproval || services.resolveConnections !== resolveConnections || services.initializeComponentSettings !== initializeComponentSettings || services.resolveValidationBaseline !== resolveValidationBaseline || services.commitDraft !== commitDraft)
      throw new Error("Agent initialization service changed during invocation.");
  };
  unchanged();
  try {
    const patch = prepareCompleteAkAgentInitializationPatch(definition);
    if (entry.copilot && patch.Draft != null && typeof patch.Draft === "object" && !Array.isArray(patch.Draft) && !Object.hasOwn(patch.Draft, "Prompt"))
      patch.Draft.Prompt = null;
    const input2 = structuredClone(deserialize.call(codec, patch));
    unchanged();
    if (!input2)
      throw new AkAgentInitializationError("agent_definition_invalid", "definition must contain an AgentInfo object.");
    validateCompleteAkAgentCreationShape(input2);
    if (input2.Draft.Model?.Temperature != null) {
      const approval = structuredClone(await resolveTemperatureApproval.call(services, structuredClone(input2.Draft.Model), signal));
      unchanged();
      validateCompleteAkAgentTemperatureApproval(input2.Draft.Model, void 0, approval);
    }
    const selected2 = applyCompleteAkAgentCreationEntry(input2, patch, entry);
    const connections = selected2.Components.some((component) => component.Type === 2 && [7, 9].includes(component.SubType)) ? deepFreeze(structuredClone(await resolveConnections.call(services, signal))) : currentConnections;
    unchanged();
    const agentId = nextId.call(services), components2 = [];
    for (const component of selected2.Components) {
      const settings = await initializeComponentSettings.call(services, structuredClone(component), selected2.Type, connections, signal);
      unchanged();
      components2.push(completeAkAgentCreatedComponent(component, settings, () => nextId.call(services)));
    }
    const result = { ...selected2, ID: agentId, Components: components2 };
    const baseline = await resolveValidationBaseline.call(services, signal);
    unchanged();
    const rejection = validateCompleteAkAgentArtifact(result, entry.copilot, resources, baseline);
    if (rejection)
      return { accepted: false, rejection };
    await commitDraft.call(services, structuredClone(result), connections, signal);
    unchanged();
    return { accepted: true, definition: deepFreeze(structuredClone(result)), message: "AgentInfo definition was generated and validated." };
  } catch (error2) {
    if (error2 instanceof AkAgentInitializationError)
      return { accepted: false, rejection: { code: error2.code, message: error2.message, ...error2.component } };
    if (error2 instanceof AkAgentDefinitionError || error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonValueError)
      return { accepted: false, rejection: { code: "agent_definition_invalid", message: error2.message } };
    throw error2;
  }
}

// dist/runtime/ak-agent-workflow-source.js
var AkAgentSourceServiceError = class extends Error {
  exceptionType;
  constructor(exceptionType, message2, options) {
    super(message2, options);
    this.exceptionType = exceptionType;
  }
};
var sourceExceptionFamilies = {
  NotSupportedException: ["NotSupportedException", "PlatformNotSupportedException"],
  OperationCanceledException: ["OperationCanceledException", "TaskCanceledException"],
  OutOfMemoryException: ["OutOfMemoryException", "InsufficientMemoryException"],
  ArgumentException: [
    "ArgumentException",
    "ArgumentNullException",
    "ArgumentOutOfRangeException",
    "DuplicateWaitObjectException",
    "CultureNotFoundException",
    "DecoderFallbackException",
    "EncoderFallbackException",
    "InvalidEnumArgumentException",
    "InvalidAsynchronousStateException"
  ]
};
function isAkAgentSourceException(error2, family) {
  return error2 instanceof AkAgentSourceServiceError && sourceExceptionFamilies[family].includes(error2.exceptionType);
}
function isExpectedAkAgentSourceServiceFailure(error2) {
  return isAkAgentSourceException(error2, "NotSupportedException") || isAkAgentSourceException(error2, "ArgumentException") || error2 instanceof AkAgentSourceServiceError && ["UnauthorizedAccessException", "SecurityException", "AIBuilderValidationException"].includes(error2.exceptionType);
}
async function initializeCompleteAkAgentWorkflowSource(input2, context) {
  const settings = structuredClone(input2), data3 = settings.get("Data");
  if (!(data3 instanceof Map))
    throw new AkAgentInitializationError("agent_definition_invalid", "Start Workflow requires Settings.Data from the selected Workflow.");
  const key2 = requiredCompleteAkAgentSourceId(data3, "Start Workflow");
  const inputs = Array.isArray(settings.get("Inputs")) ? settings.get("Inputs") : [];
  const outputs = Array.isArray(settings.get("Outputs")) ? settings.get("Outputs") : [];
  const service2 = context.service, read3 = service2?.getWorkflowMetadata, log = context.onUnexpectedFailure, signal = context.signal;
  if (!service2)
    throw new AkAgentInitializationError("agent_definition_invalid", "The host must provide selected Workflow variables before validating Start Workflow bindings.");
  const unchanged = () => {
    signal?.throwIfAborted();
    if (context.service !== service2 || service2.getWorkflowMetadata !== read3 || context.onUnexpectedFailure !== log)
      throw new Error("Workflow source service changed during invocation.");
  };
  unchanged();
  let workflow;
  try {
    workflow = await read3.call(service2, key2, signal);
  } catch (error2) {
    signal?.throwIfAborted();
    if (isAkAgentSourceException(error2, "NotSupportedException"))
      throw new AkAgentInitializationError("agent_definition_invalid", "The host does not expose selected Workflow variables required to validate Start Workflow bindings.");
    if (!isExpectedAkAgentSourceServiceFailure(error2))
      log(error2, "ReadSelectedWorkflowVariables", key2);
    throw new AkAgentInitializationError("agent_definition_invalid", "Selected Workflow variables could not be loaded.");
  }
  unchanged();
  workflow = structuredClone(workflow);
  if (!workflow || workflow.key !== key2)
    throw new AkAgentInitializationError("agent_definition_invalid", `Selected Workflow '${key2}' was not found or is not accessible.`);
  if (workflow.workflowType !== 2)
    throw new AkAgentInitializationError("agent_definition_invalid", "Start Workflow only supports Approval Workflow type 2.");
  if (workflow.appId <= 0 || workflow.listSetId == null || isBuilderWhitespace(workflow.listSetId))
    throw new AkAgentInitializationError("agent_definition_invalid", "Selected Workflow metadata does not contain a valid AppID and ListSetID.");
  validateCompleteAkAgentSourceIdentity(data3, { appId: workflow.appId, listSetId: workflow.listSetId }, "Start Workflow");
  data3.set("AppID", { number: String(workflow.appId) });
  data3.set("ListSetID", workflow.listSetId);
  const variables = readCompleteWorkflowBasicVariables(workflow.variables);
  const preparedInputs = validateCompleteAkAgentSourceVariables(inputs, variables, "Start Workflow Inputs");
  const preparedOutputs = validateCompleteAkAgentSourceVariables(outputs, variables, "Start Workflow Outputs");
  if (Array.isArray(settings.get("Inputs")))
    settings.set("Inputs", preparedInputs);
  if (Array.isArray(settings.get("Outputs")))
    settings.set("Outputs", preparedOutputs);
  return settings;
}

// dist/runtime/ak-agent-selected-source.js
async function initializeCompleteAkAgentSelectedSource(input2, context) {
  const settings = structuredClone(input2), data3 = settings.get("Data");
  if (!(data3 instanceof Map))
    throw new AkAgentInitializationError("agent_definition_invalid", "Run Agent requires Settings.Data from the selected Agent.");
  const id3 = requiredCompleteAkAgentSourceId(data3, "Run Agent");
  const service2 = context.service, read3 = service2?.getAgent, log = context.onUnexpectedFailure, signal = context.signal;
  if (!service2)
    throw new AkAgentInitializationError("agent_definition_invalid", "The host must provide selected Agent variables before creating a Run Agent component.");
  const codec = context.codec, requestedScope = codec.readRequestedScope, currentScope = codec.tryReadCurrentApplicationScope;
  const sourceRunContext = context.runContext, runContext = structuredClone(sourceRunContext);
  const unchanged = () => {
    signal?.throwIfAborted();
    if (context.service !== service2 || service2.getAgent !== read3 || context.onUnexpectedFailure !== log || context.codec !== codec || codec.readRequestedScope !== requestedScope || codec.tryReadCurrentApplicationScope !== currentScope || context.runContext !== sourceRunContext)
      throw new Error("Selected Agent source service changed during invocation.");
  };
  unchanged();
  const requested = structuredClone(requestedScope.call(codec, data3));
  unchanged();
  let source2;
  try {
    source2 = await read3.call(service2, id3, signal);
  } catch (error2) {
    signal?.throwIfAborted();
    if (isAkAgentSourceException(error2, "NotSupportedException"))
      throw new AkAgentInitializationError("agent_definition_invalid", "The host does not expose selected Agent variables required to create a Run Agent component.");
    if (!isExpectedAkAgentSourceServiceFailure(error2))
      log(error2, "ReadSelectedAgentVariables", id3);
    throw new AkAgentInitializationError("agent_definition_invalid", "Selected Agent variables could not be loaded.");
  }
  unchanged();
  source2 = structuredClone(source2);
  if (!source2 || source2.id !== id3)
    throw new AkAgentInitializationError("agent_definition_invalid", `Selected Agent '${id3}' was not found or is not accessible.`);
  const current = currentScope.call(codec, runContext);
  const appId2 = source2.appId ?? requested.appId ?? current?.appId, listSetId = source2.listSetId ?? requested.listSetId ?? current?.listSetId;
  if (appId2 != null)
    data3.set("AppID", { number: String(appId2) });
  if (listSetId != null)
    data3.set("ListSetID", listSetId);
  validateCompleteAkAgentSourceIdentity(data3, source2, "Run Agent");
  let inputs = readCompleteSelectedAkAgentVariables(source2, "InputVariables");
  const outputs = readCompleteSelectedAkAgentVariables(source2, "OutputVariables");
  const requestedInputs = Array.isArray(settings.get("Inputs")) ? settings.get("Inputs") : [];
  if (!inputs.length) {
    inputs = [{ id: "usermessage", type: "text", description: "User message" }];
    if (!requestedInputs.length)
      requestedInputs.push(/* @__PURE__ */ new Map([["Id", "usermessage"], ["Name", "User message"]]));
  }
  settings.set("Inputs", buildCompleteRunAgentInputs(requestedInputs, inputs));
  settings.set("Outputs", validateCompleteAkAgentSourceVariables(Array.isArray(settings.get("Outputs")) ? settings.get("Outputs") : [], outputs, "Run Agent Outputs"));
  unchanged();
  return settings;
}

// dist/runtime/ak-agent-list-source.js
async function initializeCompleteAkAgentListSource(input2, subType, context) {
  function invalid69(message2) {
    throw new AkAgentInitializationError("agent_component_source_binding_invalid", message2);
  }
  try {
    const settings = structuredClone(input2), data3 = settings.get("Data");
    if (!(data3 instanceof Map))
      invalid69("List tools require Settings.Data from the selected list.");
    const id3 = requiredCompleteAkAgentSourceId(data3, "List tool");
    const service2 = context.service, read3 = service2?.getDataListMetadata, log = context.onUnexpectedFailure, signal = context.signal;
    if (!service2)
      invalid69("The host must provide selected-list metadata before configuring list tools.");
    const unchanged = () => {
      signal?.throwIfAborted();
      if (context.service !== service2 || service2.getDataListMetadata !== read3 || context.onUnexpectedFailure !== log)
        throw new Error("Selected-list metadata service changed during invocation.");
    };
    unchanged();
    let metadata2;
    try {
      metadata2 = await read3.call(service2, id3, signal);
    } catch (error2) {
      signal?.throwIfAborted();
      if (isAkAgentSourceException(error2, "OutOfMemoryException"))
        throw error2;
      if (!isExpectedAkAgentSourceServiceFailure(error2))
        log(error2, "ReadSelectedListMetadata", id3);
      invalid69("Selected-list metadata could not be loaded.");
    }
    unchanged();
    if (!metadata2 || metadata2.ListId !== id3)
      invalid69(`Selected list '${id3}' was not found or is not accessible.`);
    if (metadata2.AppId < 0 || metadata2.ListSetId == null || isBuilderWhitespace(metadata2.ListSetId))
      invalid69("Selected-list metadata does not contain a valid application scope.");
    validateCompleteAkAgentSourceIdentity(data3, { appId: metadata2.AppId, listSetId: metadata2.ListSetId }, "List tool");
    data3.set("AppID", { number: String(metadata2.AppId) });
    data3.set("ListSetID", metadata2.ListSetId);
    if (subType !== 3 && metadata2.ReadOnly)
      invalid69("Add, Edit and Delete Item require a writable selected list.");
    const result = initializeCompleteAkAgentListBindings(settings, metadata2, subType);
    unchanged();
    return result;
  } catch (error2) {
    if (error2 instanceof AkAgentInitializationError && error2.code === "agent_definition_invalid")
      throw new AkAgentInitializationError("agent_component_source_binding_invalid", error2.message);
    throw error2;
  }
}

// dist/runtime/notification-sender-context.js
var record3 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
function normalizeNotificationSenderCheckpoint(checkpoint) {
  assertJson(checkpoint);
  const calls = checkpoint.calls.map((call) => {
    let selected2;
    if (record3(call.arguments)) {
      if (call.name === "get_mail_settings")
        selected2 = call.arguments;
      else if (call.name === "execute_tool" && call.arguments.toolName === "get_mail_settings" && record3(call.arguments.arguments))
        selected2 = call.arguments.arguments;
    }
    return { callId: call.callId, ...selected2 === void 0 ? {} : { query: structuredClone(selected2) } };
  });
  return { calls, results: structuredClone(checkpoint.results) };
}
function normalizeNotificationSenderTask(task) {
  assertJson(task);
  const { checkpoint, ...identity2 } = task;
  return { ...structuredClone(identity2), ...checkpoint === void 0 ? {} : { checkpoint: normalizeNotificationSenderCheckpoint(checkpoint) } };
}

// dist/runtime/native-document-library.js
var childOperations = { Fields: "Create", View: "Update", Form: "Update", Notification: "Create" };
function bindingFor(kind2, operation4, { host, environment }, published) {
  const unit = { DocumentLibrary: "info", Fields: "fields", View: "view", Form: "form", Notification: "notification" }[kind2];
  const toolName = kind2 === "DocumentLibrary" ? "appbuilder_list_write" : kind2 === "Fields" ? "appbuilder_list_fields_write" : "appbuilder_list_object_write";
  return deepFreeze({
    host,
    environment,
    objectId: "document." + unit,
    operation: operation4.toLowerCase(),
    toolName,
    contractHash: sha256(published ? DOCUMENT_MCP_CONTRACT_HASHES[toolName] : native_document_library_generated_default.tools[toolName].declarationHash),
    adapterBinding: native_document_library_generated_default.adapterBinding
  });
}
function operationFor(input2) {
  if (input2.kind !== "DocumentLibrary")
    return native_document_library_generated_default.operations[input2.kind];
  if (input2.operation === "Update")
    return native_document_library_generated_default.updateOperation;
  return input2.initializeSystemFields === true ? document_library_create_generated_default.createOperation : native_document_library_generated_default.createOperation;
}
async function currentDocumentSnapshotSource(publication2, signal) {
  const agentType = "DocmentLibraryPlanAgent";
  const bundle = publication2.components.resources.bundles.find((item) => item.agentType === agentType);
  requireValue(bundle, "DocumentAgentProfileUnavailable", "release");
  const profileRoot = cliReleaseRoot(publication2), catalog = currentCliResourceCatalog(publication2);
  const snapshot = await createResourceSnapshot(catalog, agentType, { root: profileRoot, relativePath: bundle.profile.relativePath }, signal);
  requireValue(same23(snapshot.ref.profile, bundle.profile), "ReleaseSnapshotMismatch", "profile");
  return { ref: snapshot.ref, releaseDirectory: catalog.releaseDirectory, profileRoot };
}
var NativeDocumentLibraryAdapter = class {
  logger;
  dateContext;
  publication;
  identity;
  constructor(identity2, logger, dateContext, publication2) {
    this.logger = logger;
    this.dateContext = dateContext;
    this.publication = publication2;
    checkIdentity(identity2);
    requireValue(isNativeHost(identity2.host) && matchesMcpEndpoint(identity2), "DocumentAdapterBindingMismatch", "identity");
    if (publication2)
      cliReleaseRoot(publication2);
    this.identity = deepFreeze(structuredClone(identity2));
  }
  publishedOperation(kind2, operation4) {
    if (operation4 !== "Create" && operation4 !== "Update" || kind2 !== "DocumentLibrary" && childOperations[kind2] !== operation4)
      return false;
    const binding2 = bindingFor(kind2, operation4, this.identity, true);
    const actionId = kind2 === "DocumentLibrary" ? `DocumentLibrary/${operation4}` : `DocumentLibrary/${kind2}/${operation4}`;
    return this.publication?.environment === this.identity.environment && this.publication.host === this.identity.host && this.publication.endpoint === this.identity.endpoint && this.publication.contractHashes.includes(binding2.contractHash) && this.publication.hostActions?.some((action) => action.id === actionId && action.toolName === binding2.toolName) === true;
  }
  capabilities() {
    return deepFreeze({
      object: "Type16 Document Library",
      nativeCreate: true,
      createOptIn: "initializeSystemFields=true",
      nativeDefaults: "server creates system fields when Fields omitted",
      definitionUpdate: "Title/Description/IsVerRecord/HasComment/LayoutView",
      fields: "own-context complete shared FieldIntent additions",
      layoutUpdate: "complete-native-carrier Title; compatible non-default Form content; default View columns/static Filter/settings/row colors",
      notification: "disabled ordinary Create, own confirmed fields",
      formTemplateCreate: false,
      displayBindingNative: false,
      workflow: false,
      fileTools: ["lists_library_file_add", "lists_library_file_content_get"],
      fileBusinessImplemented: false,
      publicForm: false,
      permissions: false,
      publication: false,
      automaticReadback: false,
      automaticReplay: false,
      rollback: false,
      ...this.publication ? {
        nativeCreate: this.publishedOperation("DocumentLibrary", "Create"),
        nativeUpdate: this.publishedOperation("DocumentLibrary", "Update"),
        fields: this.publishedOperation("Fields", "Create"),
        layoutUpdate: this.publishedOperation("View", "Update") || this.publishedOperation("Form", "Update"),
        viewUpdate: this.publishedOperation("View", "Update"),
        formUpdate: this.publishedOperation("Form", "Update"),
        notification: this.publishedOperation("Notification", "Create"),
        workflow: false
      } : {}
    });
  }
  async resources(sources, input2, reads, dateDefaults, signal) {
    signal?.throwIfAborted();
    requireValue(sources.length === 1 && sources[0].ref.agentType === "DocmentLibraryPlanAgent", "SnapshotBindingMismatch", "sources");
    const source2 = sources[0], snapshot = await restoreResourceSnapshot(source2.ref, { releaseDirectory: source2.releaseDirectory }, source2.profileRoot, signal);
    const catalog = new LocalResourceCatalog({ releaseDirectory: source2.releaseDirectory, lock: snapshot.ref.release });
    const authority = await openCurrentResourceAuthority(catalog, signal);
    const { allowedScopes } = await snapshot.resolveInstruction(signal);
    signal?.throwIfAborted();
    const paths2 = [DOCUMENT_SAMPLE_PATH];
    if (dateDefaults.timeZone !== void 0)
      paths2.push(datePickerTimeZoneResource);
    if (input2.kind === "Fields")
      for (const type3 of new Set(input2.additions.map((field) => field.type))) {
        requireValue(typeof type3 === "string" && /^[a-z][a-z0-9_-]*$/.test(type3), "DocumentFieldTypeInvalid", "additions.type");
        paths2.push("samples/datalist/field/" + type3 + "/default.json", "schemas/datalist/field/" + type3 + "/schema.json");
      }
    if (input2.kind === "Notification")
      paths2.push(notificationSamplePath(input2.input.triggerType ?? 1), "schemas/datalist/notification/schema.json");
    if ("content" in input2 && "contentControlId" in input2.content)
      paths2.push(LIST_FORM_SECTION_SAMPLE);
    if ("content" in input2)
      paths2.push("schemas/datalist/form/schema.json");
    if ("layoutChange" in input2) {
      const layout = object(documentReadBody(reads.child).Layout, "Layout");
      requireValue(Number.isInteger(layout.Type), "DocumentLayoutIncomplete", "Type");
      paths2.push(nativeLayoutResources(Number(layout.Type)).schema);
    }
    if ("filter" in input2) {
      const layout = object(documentReadBody(reads.child).Layout, "Layout");
      requireValue(Number.isInteger(layout.Type), "DocumentFilterLayoutIncomplete", "Type");
      paths2.push("schemas/data-filter/schema.json", nativeLayoutResources(Number(layout.Type)).schema);
    }
    const resources = [];
    for (const path2 of new Set(paths2)) {
      const scopes = path2 === LIST_FORM_SECTION_SAMPLE ? ["dashboard/layout"] : path2 === datePickerTimeZoneResource ? ["timezone"] : allowedScopes;
      const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(path2, scopes, signal);
      resources.push({ relativePath, content, contentHash: contentHash2, kind: kind2 });
    }
    return resources;
  }
  verifyReads(input2, reads, resources) {
    const create = input2.kind === "DocumentLibrary" && input2.operation === "Create";
    const layoutChange = input2.kind === "View" && "layoutChange" in input2;
    exact(reads, create ? ["contract", "discovery"] : input2.kind === "DocumentLibrary" ? ["contract", "metadata", "list"] : ["contract", "metadata", ...["View", "Form"].includes(input2.kind) ? ["child"] : []], input2.kind === "DocumentLibrary" && input2.operation === "Update" ? ["objects"] : input2.kind === "Fields" ? ["lookupSources"] : layoutChange ? ["objects", "views"] : [], "reads");
    const contract4 = object(parseMcpBody(reads.contract), "contract");
    const expectedOperation = operationFor(input2);
    requireValue(contract4.Target === expectedOperation.Target && contract4.Mode === expectedOperation.Mode, "DocumentOperationContractMismatch", "contract");
    if (create) {
      const b = object(parseMcpBody(reads.discovery), "discovery");
      requireValue(b.Status === 0 && Array.isArray(b.Data) && !b.Data.some((v) => String(object(v, "component").Name).trim().toLowerCase() === input2.title.trim().toLowerCase()), "DedicatedDocumentAlreadyExists", "discovery");
      return null;
    }
    const m = validateDocumentMetadata(documentReadBody(reads.metadata), input2.target, resources);
    requireValue(!m.ReadOnly, "DocumentReadOnly", "metadata");
    if (input2.kind === "DocumentLibrary")
      requireValue(documentReadBody(reads.list).AppID === m.AppId, "DocumentNativeScopeMismatch", "AppID");
    return m;
  }
  async build(store, input2, reads, resources, dependencies, dateDefaults, signal) {
    signal?.throwIfAborted();
    const metadata2 = this.verifyReads(input2, reads, resources), facade = new DocumentLibraryFacade();
    if (input2.kind === "DocumentLibrary") {
      if (input2.operation === "Create")
        return facade.create({ target: input2.target, title: input2.title, description: input2.description, resources });
      let formIds;
      if (input2.patch.LayoutView !== void 0) {
        requireValue(reads.objects !== void 0, "DocumentFormIndexMissing", "reads.objects");
        const index = object(documentReadBody(reads.objects), "objects");
        requireValue(Array.isArray(index.Items), "DocumentFormIndexMissing", "Items");
        formIds = index.Items.filter((v) => object(v, "object").Kind === "Form").map((v) => int64(object(v, "form").ObjectID));
      }
      return facade.update({
        target: input2.target,
        baseline: decodeDocumentList(reads.list, input2.target),
        patch: input2.patch,
        resources,
        ...formIds === void 0 ? {} : { formIds }
      });
    }
    if (input2.kind === "Fields") {
      const definitions = metadata2.Fields.map((c) => c.Definition);
      return facade.fields({
        target: input2.target,
        baseline: { definitions, contentHash: contentHash(definitions) },
        additions: input2.additions,
        approved: input2.approved,
        resources,
        ...dateDefaults
      }, metadata2, decodeFieldLookupSources(reads.lookupSources ?? [])).candidate;
    }
    if ("filter" in input2 && !input2.fieldSource) {
      const wire = decodeDocumentLayout(reads.child, input2.target, "View"), content = canonicalJson(asJson2(wire));
      resources = [...resources, { relativePath: DOCUMENT_LAYOUT_CARRIER_PATH, content, contentHash: bytesHash(content), kind: "Default" }];
      return facade.viewFilter(input2.target, decodeUatView(wire, input2.target).definition, { listId: input2.target.listId, fields: [], definitionProof: "HardValidatedFixedRequest" }, input2.filter, metadata2, resources).candidate;
    }
    if (input2.kind === "View" && "layoutChange" in input2) {
      requireValue(reads.objects !== void 0 && Array.isArray(reads.views), "DocumentLayoutContextMissing", "objects/views");
      const wire = decodeDocumentLayout(reads.child, input2.target, "View");
      const decoded = decodeUatView(wire, input2.target);
      const layouts = [decoded, ...reads.views.map((response2) => {
        const body = documentReadBody(response2), raw2 = object(body.Layout, "Layout");
        requireValue(typeof raw2.LayoutID === "string" && raw2.LayoutID !== input2.target.objectId, "DocumentLayoutContextIncomplete", "views");
        const neighborTarget = { ...input2.target, objectId: int64(raw2.LayoutID) };
        return decodeUatView(decodeDocumentLayout(response2, neighborTarget, "View"), neighborTarget);
      })];
      const index = documentReadBody(reads.objects);
      const decodedMetadata = decodeUatLayoutMetadataRead(documentReadBody(reads.metadata), { applicationId: input2.target.applicationId, listId: input2.target.listId, listType: 16 });
      const context = decodeUatLayoutContext(input2.target, decodedMetadata.definitions, index, layouts);
      const change = {
        target: input2.target,
        baseline: decoded.definition,
        baselineEvidence: { source: "McpRead", complete: true, contentHash: sha256(contentDigest(canonicalJson(decoded.definition))) },
        context,
        change: input2.layoutChange
      };
      const prepared2 = prepareViewLayoutUpdate(change, resources);
      const content = canonicalJson(asJson2(wire));
      const withCarrier = { ...prepared2, input: { ...prepared2.input, resources: [
        ...prepared2.input.resources,
        { relativePath: DOCUMENT_LAYOUT_CARRIER_PATH, content, contentHash: bytesHash(content), kind: "Default" }
      ] } };
      return withCarrier;
    }
    if ("fieldSource" in input2 && input2.fieldSource) {
      exact(input2.fieldSource, ["stepKey", "attempt"], [], "fieldSource");
      requireValue(dependencies.includes(input2.fieldSource.stepKey), "DocumentFieldDependencyMissing", "fieldSource");
      const ids = input2.kind === "Notification" ? input2.input.scope?.fieldIds : input2.fieldIds;
      requireValue(Array.isArray(ids) && new Set(ids).size === ids.length, "DocumentFieldContextMissing", "fieldIds");
      const fields = [];
      for (const id3 of ids) {
        signal?.throwIfAborted();
        fields.push(await this.confirmedField(store, input2.fieldSource.stepKey, input2.fieldSource.attempt, id3, signal));
        signal?.throwIfAborted();
      }
      if (input2.kind === "Notification")
        return facade.notification({ ...input2.input, target: input2.target, fields, resources }, metadata2).candidate;
      const wire = decodeDocumentLayout(reads.child, input2.target, input2.kind);
      const content = canonicalJson(asJson2(wire));
      resources = [...resources, { relativePath: DOCUMENT_LAYOUT_CARRIER_PATH, content, contentHash: bytesHash(content), kind: "Default" }];
      if (input2.kind === "View") {
        const baseline = decodeUatView(wire, input2.target).definition;
        const context = { listId: input2.target.listId, fields, definitionProof: "HardValidatedFixedRequest" };
        return "filter" in input2 ? facade.viewFilter(input2.target, baseline, context, input2.filter, metadata2, resources).candidate : facade.viewColumns(input2.target, baseline, context, input2.columns, metadata2, resources);
      }
      const decoded = decodeFormUpdateLayout(wire, input2.target);
      exact(input2.content, "definition" in input2.content ? ["definition", "changedPaths"] : ["contentControlId", "controlIds"], [], "content");
      return "definition" in input2.content ? facade.formUpdate(input2.target, decoded.definition, input2.content.definition, fields, input2.content.changedPaths, metadata2, resources) : facade.formInsertion({ target: input2.target, baseline: decoded.definition, fields, resources, ...input2.content }, metadata2).candidate;
    }
    requireValue("title" in input2 && (input2.kind === "View" || input2.kind === "Form"), "DocumentPreparationIncomplete", "input");
    return facade.layoutTitle(input2.target, input2.kind, decodeDocumentLayout(reads.child, input2.target, input2.kind), input2.title, metadata2, resources);
  }
  async prepare(store, revision2, stepKey, attempt, input2, reads, sources, signal) {
    signal?.throwIfAborted();
    input2 = deepFreeze(structuredClone(input2));
    reads = deepFreeze(structuredClone(reads));
    sources = deepFreeze(structuredClone(sources));
    if (this.publication) {
      requireValue(this.publishedOperation(input2.kind, input2.operation), "DocumentReleaseScopeUnavailable", "documentInput");
      if (input2.kind === "DocumentLibrary" && input2.operation === "Create")
        requireValue(input2.initializeSystemFields === true, "DocumentSafeCreateUnconfirmed", "initializeSystemFields");
    }
    exact(input2, ["kind", "operation", "target", ...input2.kind === "DocumentLibrary" ? input2.operation === "Create" ? ["title", "description"] : ["patch"] : input2.kind === "Fields" ? ["additions", "approved"] : input2.kind === "Notification" ? ["input", "fieldSource"] : "layoutChange" in input2 ? ["layoutChange"] : "filter" in input2 ? input2.fieldSource ? ["fieldSource", "fieldIds", "filter"] : ["filter"] : "fieldSource" in input2 ? ["fieldSource", "fieldIds", input2.kind === "Form" ? "content" : "columns"] : ["title"]], input2.kind === "DocumentLibrary" && input2.operation === "Create" ? ["initializeSystemFields"] : [], "documentInput");
    if ("initializeSystemFields" in input2)
      requireValue(input2.initializeSystemFields === true, "DocumentSafeCreateUnconfirmed", "initializeSystemFields");
    const started = performance.now();
    this.logger?.log({ level: "INFO", event: "stage.started", component: "Runtime", phase: "prepare", details: { objectKind: input2.kind } });
    try {
      const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey);
      signal?.throwIfAborted();
      requireValue(same23(run.identity, this.identity) && run.revision === revision2 && step && same23(requireListTarget(step.definition.target), input2.target) && step.definition.objectKind === input2.kind && step.definition.operation === input2.operation, "DocumentStepBindingMismatch", "step");
      const dateDefaults = input2.kind === "Fields" ? captureListFieldDatePreparation(input2.additions, this.dateContext) : {};
      const resources = await this.resources(sources, input2, reads, dateDefaults, signal);
      signal?.throwIfAborted();
      let built = await this.build(store, input2, reads, resources, step.definition.dependencyStepKeys, dateDefaults, signal);
      signal?.throwIfAborted();
      if (built.input.baseline)
        built = { ...built, baselineEvidence: { source: "McpRead", complete: true, contentHash: contentHash(asJson2(built.input.baseline)) } };
      const args = encodeDocument(built), binding2 = bindingFor(input2.kind, input2.operation, this.identity, this.publication !== void 0);
      const boundRun = currentAttempt(step).readAction ? run : (await store.bindDocumentReads(this.identity, revision2, stepKey, attempt, binding2, sources, signal)).run;
      signal?.throwIfAborted();
      const context = canonicalJson(asJson2({
        input: input2,
        reads,
        ...dateDefaults.currentTime === void 0 ? {} : { dateDefaults },
        ...input2.kind === "DocumentLibrary" && input2.operation === "Create" && input2.initializeSystemFields === true ? { createConfirmationHash: DOCUMENT_CREATE_CONFIRMATION_HASH } : {}
      }));
      built = { ...built, input: { ...built.input, resources: [
        ...built.input.resources,
        { relativePath: "defaults/datalist/document/fixed-read.json", content: context, contentHash: bytesHash(context), kind: "Default" }
      ] } };
      const request = fixRequest({
        candidate: built,
        binding: binding2,
        arguments: args,
        resourceSnapshotHash: contentHash(asJson2(sources.map((s) => s.ref.snapshotHash))),
        validation: {
          candidateHash: contentHash(asJson2(built)),
          encodedArgumentsHash: contentHash(args),
          schemaHash: contentHash(asJson2(operationFor(input2).InputSchema)),
          policy: "ProductChangeScopedCompatibility",
          checkedPaths: built.input.changedPaths
        }
      });
      const saved = await store.prepareRequest(this.identity, boundRun.revision, stepKey, attempt, request, sources, signal);
      signal?.throwIfAborted();
      this.logger?.log({ level: "INFO", event: "stage.finished", component: "Runtime", phase: "prepare", status: "HardValidated", details: {
        durationMs: performance.now() - started,
        objectKind: input2.kind,
        modelCalls: 0,
        toolCalls: 0,
        payloadRemoved: 0
      } });
      return { run: saved, fixedRequest: request, nativeCreate: input2.kind === "DocumentLibrary" && input2.operation === "Create" && input2.initializeSystemFields === true };
    } catch (error2) {
      this.logger?.log({ level: signal?.aborted ? "INFO" : "ERROR", event: "stage.finished", component: "Runtime", phase: "prepare", status: signal?.aborted ? "Cancelled" : "Failed", details: {
        durationMs: performance.now() - started,
        errorCode: signal?.aborted ? "DocumentPreparationCancelled" : error2 instanceof ProtocolError ? error2.code : "DocumentPreparationFailed"
      } });
      throw error2;
    }
  }
  async fixed(store, stepKey, attempt, signal) {
    signal?.throwIfAborted();
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), current = step && currentAttempt(step), request = current?.prepared?.request;
    signal?.throwIfAborted();
    requireValue(same23(run.identity, this.identity) && current?.attempt === attempt && step && request && request.binding.adapterBinding === native_document_library_generated_default.adapterBinding && same23(request.candidate.input.target, requireListTarget(step.definition.target)) && same23(request.arguments, encodeDocument(request.candidate)), "DocumentMissingFixedRequest", "request");
    if (this.publication) {
      const input2 = request.candidate.input;
      requireValue((input2.objectKind === "DocumentLibrary" || input2.objectKind === "Fields" || input2.objectKind === "View" || input2.objectKind === "Form" || input2.objectKind === "Notification") && (input2.operation === "Create" || input2.operation === "Update") && this.publishedOperation(input2.objectKind, input2.operation) && same23(request.binding, bindingFor(input2.objectKind, input2.operation, this.identity, true)), "DocumentReleaseScopeUnavailable", "request.binding");
    }
    const context = request.candidate.input.resources.filter((r) => r.relativePath === "defaults/datalist/document/fixed-read.json");
    validateResourceContents(request.candidate.input.resources);
    requireValue(context.length === 1 && current.readAction, "DocumentReadPreparationBindingMismatch", "context");
    const retained3 = object(JSON.parse(context[0].content), "context");
    if (this.publication)
      requireValue(retained3.input !== void 0 && retained3.reads !== void 0, "DocumentReadPreparationBindingMismatch", "input/reads");
    if (retained3.input !== void 0) {
      const input2 = retained3.input;
      requireValue(same23(input2.target, step.definition.target) && input2.kind === step.definition.objectKind && input2.operation === step.definition.operation && retained3.reads !== void 0, "DocumentReadPreparationBindingMismatch", "input/reads");
      const resources = request.candidate.input.resources.filter((r) => !["defaults/datalist/document/fixed-read.json", DOCUMENT_LAYOUT_CARRIER_PATH].includes(r.relativePath));
      const expected = await this.build(store, input2, retained3.reads, resources, step.definition.dependencyStepKeys, retained3.dateDefaults ?? {}, signal);
      signal?.throwIfAborted();
      requireValue(same23(expected.input.definition, request.candidate.input.definition) && same23(expected.input.baseline ?? null, request.candidate.input.baseline ?? null) && same23(expected.input.changedPaths, request.candidate.input.changedPaths) && same23(expected.input.references, request.candidate.input.references), "DocumentReconstructionMismatch", "candidate");
    }
    return { run, step, current, request };
  }
  async restorePrepared(store, revision2, stepKey, attempt, signal) {
    signal?.throwIfAborted();
    await store.restoreFixedRequest(this.identity, revision2, stepKey, attempt, signal);
    signal?.throwIfAborted();
    const fixed = await this.fixed(store, stepKey, attempt, signal);
    signal?.throwIfAborted();
    requireValue(fixed.run.revision === revision2, "RevisionConflict", "revision");
    return deepFreeze(structuredClone(fixed.request));
  }
  async verifyCreate(store, revision2, stepKey, attempt, reads, signal) {
    const fixed = await this.fixed(store, stepKey, attempt, signal), input2 = fixed.request.candidate.input;
    const receipt = fixed.current.result?.receipt;
    requireValue(fixed.run.revision === revision2 && input2.objectKind === "DocumentLibrary" && input2.operation === "Create" && fixed.current.state === "Succeeded" && receipt?.kind === "McpList" && receipt.Kind === "List" && receipt.ListId === input2.target.listId && same23(receipt.ObjectIds, [input2.target.listId]), "DocumentCreateNotReceiptConfirmed", "run");
    const { applicationId, listId } = input2.target;
    const args = { applicationId, listId };
    const library = { receipt, readVerified: reads !== void 0 };
    if (!reads)
      return { status: "NeedsReads", library, calls: [
        { toolName: "appbuilder_list_metadata_get", arguments: args },
        { toolName: "appbuilder_list_objects_list", arguments: args }
      ], remoteWrite: false };
    exact(reads, ["metadata", "objects"], ["view"], "documentReadback");
    const metadata2 = documentReadBody(reads.metadata);
    decodeUatLayoutMetadataRead(metadata2, { ...args, listType: 16 });
    requireValue(metadata2.Title === input2.definition.Title, "DocumentReadbackTitleMismatch", "metadata/Title");
    const index = documentReadBody(reads.objects);
    requireValue(Array.isArray(index.Items) && (index.TotalCount === void 0 || index.TotalCount === index.Items.length), "DocumentReadbackIndexIncomplete", "objects/Items");
    const defaults = index.Items.map((item) => object(item, "objects/Items")).filter((item) => item.Kind === "View" && item.IsDefault === true);
    if (!defaults.length)
      return { status: "Partial", library, missing: ["DefaultView"], remoteWrite: false };
    requireValue(defaults.length === 1, "DocumentReadbackDefaultViewAmbiguous", "objects/Items");
    const objectId = int64(defaults[0].ObjectID);
    const view = { ...args, objectId, kind: "View" };
    if (!reads.view)
      return {
        status: "NeedsReads",
        library,
        calls: [{ toolName: "appbuilder_list_object_get", arguments: view }],
        remoteWrite: false
      };
    const saved = decodeUatView(documentReadBody(reads.view).Layout, { ...input2.target, objectId }).definition;
    requireValue(saved.IsDefault === true, "DocumentReadbackDefaultViewMismatch", "view/IsDefault");
    const actualUrl = saved.Ext1 == null ? null : object(saved.Ext1, "view/Ext1").Url ?? null;
    if (actualUrl !== "default")
      return {
        status: "Partial",
        library,
        missing: ["DefaultViewUrl"],
        defaultView: { objectId, actualUrl, expectedUrl: "default" },
        remoteWrite: false
      };
    const viewStep = fixed.run.steps.find((step) => step.definition.objectKind === "View" && same23(step.definition.target, { ...input2.target, objectId }));
    const viewResult = viewStep && currentAttempt(viewStep).result;
    const viewReceipt = viewResult?.status === "Succeeded" && viewResult.receipt?.kind === "McpList" && viewResult.receipt.Kind === "View" && viewResult.receipt.ListId === listId && same23(viewResult.receipt.ObjectIds, [objectId]) ? viewResult.receipt : null;
    return { status: "ReadVerified", library, defaultView: { objectId, title: saved.Title, receipt: viewReceipt, readVerified: true }, remoteWrite: false };
  }
  async submitHandoff(store, revision2, stepKey, attempt, signal) {
    signal?.throwIfAborted();
    const fixed = await this.fixed(store, stepKey, attempt, signal);
    signal?.throwIfAborted();
    if (fixed.step.definition.objectKind === "DocumentLibrary" && fixed.step.definition.operation === "Create")
      validateDocumentCreateSubmission(fixed.request);
    const result = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", fixed.request.binding, connectionOf(this.identity), signal);
    signal?.throwIfAborted();
    return result;
  }
  async dispatchGate(store, revision2, action, signal) {
    signal?.throwIfAborted();
    const fixed = await this.fixed(store, action.stepKey, action.attempt, signal);
    signal?.throwIfAborted();
    requireValue(action.kind === "Submit" && same23(action.identity, this.identity) && same23(action.binding, fixed.request.binding), "DocumentActionBindingMismatch", "action");
    if (fixed.step.definition.objectKind === "DocumentLibrary" && fixed.step.definition.operation === "Create")
      validateDocumentCreateSubmission(fixed.request);
    const claim = await store.claimNativeDispatch(this.identity, revision2, action, signal);
    signal?.throwIfAborted();
    return { ...claim, call: {
      action,
      toolName: action.binding.toolName,
      registeredToolName: registeredTool(action.binding.toolName),
      declarationHash: action.binding.contractHash,
      arguments: claim.request.arguments
    }, dispatch: "native-host-once", authorization: "required-at-host" };
  }
  async submitApprovedCreate(store, revision2, stepKey, attempt, host, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, signal);
    const input2 = request.candidate.input;
    requireValue(input2.objectKind === "DocumentLibrary" && input2.operation === "Create", "DocumentCreateAuthorizationOutsideScope", "operation");
    validateDocumentCreateSubmission(request);
    const authorization = deepFreeze({
      identity: this.identity,
      stepKey,
      attempt,
      target: input2.target,
      requestHash: request.requestHash,
      declarationHash: request.binding.contractHash
    });
    let entered = false;
    const result = await host.withAuthorizedDocumentCreate(authorization, async (access2) => {
      requireValue(!entered, "DocumentCreateAuthorizationReentered", "authorization");
      entered = true;
      requireValue(same23(access2.authorization, authorization), "DocumentCreateAuthorizationMismatch", "authorization");
      requireValue(access2.permissionPreflight !== "Denied", "DocumentCreatePermissionDenied", "authorization");
      requireValue(access2.permissionPreflight === "Allowed" || access2.permissionPreflight === "Unavailable", "InvalidDocumentCreatePreflight", "authorization");
      const handoff2 = await this.submitHandoff(store, revision2, stepKey, attempt, signal);
      const claim = await this.dispatchGate(store, handoff2.run.revision, handoff2.action, signal);
      requireValue(claim.request.requestHash === authorization.requestHash && claim.call.registeredToolName === registeredTool("appbuilder_list_write"), "DocumentCreateAuthorizationMismatch", "claim");
      let response2;
      try {
        signal?.throwIfAborted();
        response2 = structuredClone(await access2.create(deepFreeze({ registeredToolName: claim.call.registeredToolName, arguments: claim.request.arguments }), signal));
        asJson2(response2);
      } catch {
        response2 = { isError: true };
      }
      const accepted = await this.acceptResponse(store, claim.run.revision, handoff2.action, response2);
      return { ...accepted, action: handoff2.action, automaticReplay: false };
    }, signal);
    requireValue(entered, "DocumentCreateAuthorizationUnavailable", "host");
    return result;
  }
  async acceptResponse(store, revision2, action, response2) {
    const fixed = await this.fixed(store, action.stepKey, action.attempt);
    requireValue(action.kind === "Submit" && same23(action.identity, this.identity) && same23(action.binding, fixed.request.binding), "DocumentActionBindingMismatch", "action");
    const input2 = fixed.request.candidate.input, target2 = requireListTarget(input2.target), kind2 = input2.objectKind === "DocumentLibrary" ? "List" : input2.objectKind;
    const ids = input2.objectKind === "Fields" ? input2.definition.Upserts.map((f) => f.FieldID) : [target2.objectId];
    let result, body;
    try {
      body = parseMcpBody({ ...response2, isError: false });
      const expected = { Kind: kind2, ListId: target2.listId, ObjectIds: ids };
      result = fixed.request.binding.contractHash === DOCUMENT_MCP_CONTRACT_HASHES[fixed.request.binding.toolName] ? decodeNumericReceipt(body, "List", { success: 0, failed: [] }, expected, response2.isError === true) : decodeStatusReceipt(body, expected, response2.isError === true);
    } catch {
      result = interruptedSubmission("Transport", "InvalidDocumentMcpContent");
    }
    if (result.status !== "Succeeded") {
      try {
        const receipt = { ...object(object(body, "response").Receipt, "Receipt"), kind: "McpList" };
        validateReceipt(receipt);
        const observed = receipt;
        if (observed.Kind === kind2 && observed.ListId === input2.target.listId && observed.ObjectIds.every((id3) => ids.includes(id3)))
          result = validateResult({ ...result, partialReceipts: [observed] });
      } catch {
      }
    }
    if (response2.serverRequestId)
      result = validateResult({ ...result, serverRequestId: response2.serverRequestId });
    this.logger?.log({
      level: "INFO",
      event: "stage.finished",
      component: "Runtime",
      phase: "receipt",
      status: result.status,
      context: { requestId: action.operationId, traceId: this.identity.runId, runId: this.identity.runId, planRef: this.identity.planRef, stepKey: action.stepKey, attempt: action.attempt, actionRef: action.actionRef },
      details: { toolName: action.binding.toolName, actualStatus: result.actualStatus ?? null, automaticReadback: false, automaticReplay: false }
    });
    return store.acceptReceipt(this.identity, revision2, { action, outcome: { result } });
  }
  async confirmedField(store, stepKey, attempt, id3, signal) {
    const fixed = await this.fixed(store, stepKey, attempt, signal), input2 = fixed.request.candidate.input, result = fixed.current.result;
    signal?.throwIfAborted();
    requireValue(input2.objectKind === "Fields" && fixed.current.state === "Succeeded" && result?.status === "Succeeded" && result.actualStatus === 0 && result.receipt?.kind === "McpList" && result.receipt.Kind === "Fields" && result.receipt.ListId === input2.target.listId && same23(result.receipt.ObjectIds, input2.definition.Upserts.map((f) => f.FieldID)), "DocumentFieldNotReceiptConfirmed", "result");
    const fields = input2.definition.Upserts.filter((f) => f.FieldID === id3);
    requireValue(fields.length === 1, "DocumentFieldReferenceMissing", "fieldId");
    return deepFreeze({
      field: structuredClone(fields[0]),
      proof: "WriteAcknowledged",
      definitionProof: "HardValidatedFixedRequest",
      isFilterMapping: "unavailable",
      actionRef: fixed.current.fileAction.actionRef,
      runId: fixed.run.identity.runId
    });
  }
};

// dist/runtime/native-form-report.js
import { performance as performance11 } from "node:perf_hooks";
import { randomUUID as randomUUID12 } from "node:crypto";
deepFreeze(native_form_report_generated_default);
function formReportScopes(allowedScopes, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(allowedScopes) && allowedScopes.every((s) => typeof s === "string"), "ReportAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...allowedScopes]), normalized = normalizedScopes(fixed);
  for (const [path2] of FORM_REPORT_RESOURCE_REQUIREMENTS)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  return fixed;
}
function validateFixedFormReportResources(resources) {
  validateFormReportResources(resources);
}
async function formReportResources(resourceCatalog, allowedScopes, signal) {
  const scopes = formReportScopes(allowedScopes, signal), source2 = await openCurrentResourceAuthority(resourceCatalog, signal);
  const resources = [];
  for (const [path2, kind2] of FORM_REPORT_RESOURCE_REQUIREMENTS) {
    const document = await source2.read(path2, scopes, signal);
    requireValue(document.kind === kind2, "ReportResourceMetadataMismatch", path2);
    resources.push({ relativePath: path2, content: document.content, contentHash: document.contentHash, kind: kind2 });
  }
  validateFixedFormReportResources(resources);
  return deepFreeze(resources);
}
function schemaHash(variables, forms) {
  assertJson(variables);
  assertJson(forms);
  return contentHash({ variables, forms });
}
function offlineFormReportSource(identity2, variables, forms) {
  return deepFreeze({
    kind: "ApprovalReportSource",
    identity: structuredClone(identity2),
    variables: structuredClone(variables),
    forms: structuredClone(forms),
    proof: "OfflineFixture",
    schemaHash: schemaHash(variables, forms)
  });
}
function projectFormReportSource(response2, approved, resources) {
  const b = object(parseMcpBody(response2), "metadata");
  requireValue(b.WorkflowType === 2 && typeof b.Published === "boolean" && b.ProcessModelId === approved.workflowId && b.Key === approved.key && b.ListSetId === approved.listSetId && Array.isArray(b.Forms), "ApprovalReportMetadataMismatch", "metadata");
  requireValue(b.Published, "FormReportSourceUnpublished", "metadata.Published");
  const forms = b.Forms.map((raw2) => {
    const f = object(raw2, "metadata/Forms");
    return { id: f.Id, name: f.Name, type: f.Type };
  });
  const variables = projectReportVariables(b.Variables);
  const source2 = {
    kind: "ApprovalReportSource",
    identity: structuredClone(approved),
    variables: structuredClone(variables),
    forms,
    proof: "McpSavedApprovalMetadata",
    schemaHash: schemaHash(variables, forms)
  };
  validateFormReportSource(source2, { applicationId: approved.applicationId, listSetId: approved.listSetId }, resources);
  return deepFreeze(source2);
}
function analyzeFormReportSaveResponse(response2) {
  const rawResponse = parseMcpBody(response2), b = object(rawResponse, "response");
  assertJson(rawResponse);
  return deepFreeze({
    actualStatus: typeof b.Status === "number" ? b.Status : null,
    acknowledged: b.Status === 0 && b.Data === true,
    formalIdentityConfirmed: false,
    evidenceLevel: "IdentityUnconfirmed",
    receipt: b.Receipt ?? null,
    partialReceipts: b.PartialReceipts ?? [],
    rawResponse
  });
}
var NativeFormReportAdapter = class {
  logger;
  connection;
  constructor(connection3, logger) {
    this.logger = logger;
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "ReportAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "report.form",
      offlineCreate: true,
      offlineNarrowUpdate: true,
      sourceProjection: true,
      carrierCodec: true,
      preparationSnapshots: true,
      restoreOriginalRelease: true,
      nativeNarrowUpdateCodec: true,
      nativeCreateCodec: false,
      nativeSubmit: false,
      nativeBaselineRead: false,
      formalIdentityConfirmed: false,
      ordinaryListChildWrites: false,
      publication: false,
      runtimeProven: false,
      automaticReadback: false,
      automaticReplay: false,
      saveSemantics: native_form_report_generated_default.saveSemantics
    });
  }
  async observe(operation4, work) {
    const started = performance11.now(), requestId = randomUUID12(), context = { requestId, traceId: requestId, objectKind: "FormReport", operation: operation4 };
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
        durationMs: performance11.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 }
      });
      return result;
    } catch (error2) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        phase: "prepare",
        context,
        durationMs: performance11.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 },
        errorCode: error2 instanceof ProtocolError ? error2.code : "ReportPreparationFailed"
      });
      throw error2;
    }
  }
  async prepareOfflineCreate(resourceCatalog, input2, scopes, signal) {
    const snapshot = await this.prepareCreateSnapshot(resourceCatalog, input2, scopes, signal);
    signal?.throwIfAborted();
    return snapshot.candidate;
  }
  async prepareCreateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = formReportScopes(allowedScopes, signal);
    assertJson(input2);
    object(input2, "input");
    const fixed = deepFreeze(structuredClone(input2));
    object(fixed.source, "source");
    object(fixed.target, "target");
    const binding2 = captureCatalogLock(resourceCatalog, "ReportCatalogEntryChanged", signal), directory2 = this.directory(resourceCatalog);
    const snapshot = await this.observe("Create", async () => {
      requireValue(fixed.source.proof === "OfflineFixture" && fixed.target.applicationId === fixed.target.listSetId, "ReportOfflineBindingMismatch", "input");
      requireValue(fixed.source.schemaHash === schemaHash(fixed.source.variables, fixed.source.forms), "ReportSourceHashMismatch", "source");
      const resources = await formReportResources(resourceCatalog, scopes, signal);
      const candidate3 = prepareFormReport({ ...fixed, resources });
      signal?.throwIfAborted();
      requireValue(this.directory(resourceCatalog) === directory2, "ReportCatalogEntryChanged", "releaseDirectory");
      binding2.check();
      return this.snapshot(candidate3, binding2.release, directory2, scopes);
    });
    signal?.throwIfAborted();
    return snapshot;
  }
  async prepareOfflineUpdate(resourceCatalog, input2, scopes, signal) {
    const snapshot = await this.prepareOfflineUpdateSnapshot(resourceCatalog, input2, scopes, signal);
    signal?.throwIfAborted();
    return snapshot.candidate;
  }
  async prepareOfflineUpdateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = formReportScopes(allowedScopes, signal);
    assertJson(input2);
    object(input2, "input");
    const fixed = deepFreeze(structuredClone(input2));
    object(fixed.source, "source");
    object(fixed.target, "target");
    object(fixed.baseline, "baseline");
    const binding2 = captureCatalogLock(resourceCatalog, "ReportCatalogEntryChanged", signal), directory2 = this.directory(resourceCatalog);
    const snapshot = await this.observe("Update", async () => {
      requireValue(fixed.baseline.proof === "OfflineFixture" && fixed.source.proof === "OfflineFixture" && fixed.target.applicationId === fixed.target.listSetId, "ReportOfflineBindingMismatch", "input");
      requireValue(fixed.source.schemaHash === schemaHash(fixed.source.variables, fixed.source.forms), "ReportSourceHashMismatch", "source");
      const resources = await formReportResources(resourceCatalog, scopes, signal);
      const candidate3 = prepareFormReportUpdate({ ...fixed, resources });
      signal?.throwIfAborted();
      requireValue(this.directory(resourceCatalog) === directory2, "ReportCatalogEntryChanged", "releaseDirectory");
      binding2.check();
      return this.snapshot(candidate3, binding2.release, directory2, scopes);
    });
    signal?.throwIfAborted();
    return snapshot;
  }
  directory(catalog) {
    requireValue(catalog !== null && typeof catalog === "object", "InvalidCatalog", "catalog");
    return text(catalog.releaseDirectory, "catalog.releaseDirectory");
  }
  snapshot(candidate3, release, releaseDirectory, allowedScopes) {
    const material2 = {
      kind: "FormReportPreparationSnapshot",
      formatVersion: "1.0",
      connection: this.connection,
      release,
      releaseDirectory,
      allowedScopes,
      candidate: candidate3
    };
    assertJson(material2);
    return deepFreeze(structuredClone({ ...material2, snapshotHash: contentHash(material2) }));
  }
  async restorePreparation(resourceCatalog, snapshot, allowedScopes, signal) {
    const scopes = formReportScopes(allowedScopes, signal), binding2 = captureCatalogLock(resourceCatalog, "ReportCatalogEntryChanged", signal);
    assertJson(snapshot);
    const fixed = deepFreeze(structuredClone(snapshot));
    exact(fixed, ["kind", "formatVersion", "connection", "release", "releaseDirectory", "allowedScopes", "candidate", "snapshotHash"], [], "snapshot");
    const { snapshotHash, ...material2 } = fixed;
    assertJson(material2);
    requireValue(fixed.kind === "FormReportPreparationSnapshot" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.release, binding2.release) && fixed.releaseDirectory === this.directory(resourceCatalog) && same23(fixed.allowedScopes, scopes) && sha256(snapshotHash) === contentHash(material2), "ReportSnapshotMismatch", "snapshot");
    this.validateCandidate(fixed.candidate);
    const reread = await formReportResources(resourceCatalog, scopes, signal);
    requireValue(same23(reread, fixed.candidate.resources), "ReportSnapshotResourcesMismatch", "resources");
    binding2.check();
    return fixed;
  }
  async prepareNativeUpdateContext(resourceCatalog, input2, allowedScopes, signal) {
    signal?.throwIfAborted();
    assertJson(input2);
    exact(input2, ["preparation", "baseline"], [], "input");
    const fixed = deepFreeze(structuredClone(input2));
    const preparation = await this.restorePreparation(resourceCatalog, fixed.preparation, allowedScopes, signal);
    const material2 = {
      kind: "FormReportNativePreparationContext",
      formatVersion: "1.0",
      preparation,
      candidate: prepareNativeFormReportUpdate(preparation.candidate, fixed.baseline)
    };
    signal?.throwIfAborted();
    return deepFreeze({ ...material2, contextHash: contentHash(material2) });
  }
  async restoreNativeContext(resourceCatalog, context, allowedScopes, signal) {
    signal?.throwIfAborted();
    assertJson(context);
    const fixed = deepFreeze(structuredClone(context));
    exact(fixed, ["kind", "formatVersion", "preparation", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(fixed.kind === "FormReportNativePreparationContext" && fixed.formatVersion === "1.0" && sha256(contextHash) === contentHash(material2), "ReportNativeContextMismatch", "context");
    const preparation = await this.restorePreparation(resourceCatalog, fixed.preparation, allowedScopes, signal);
    object(fixed.candidate, "candidate");
    requireValue(same23(fixed.candidate, prepareNativeFormReportUpdate(preparation.candidate, fixed.candidate.baseline)), "ReportNativeCandidateMismatch", "candidate");
    signal?.throwIfAborted();
    return fixed;
  }
  validateCandidate(p) {
    validateOfflineFormReportCandidate(p);
  }
  submitHandoff() {
    requireValue(false, "FormReportSaveUnconfirmed", "authorizedApprovalSource/safeParentCarrier/formalFormReportReceipt");
  }
  prepareUpdateFromNativeBaseline() {
    requireValue(false, "FormReportNativeBaselineUnconfirmed", "formalParentIdentity/independentCompleteRead");
  }
};

// dist/runtime/real-source-form-report.js
deepFreeze(native_form_report_generated_default);
function sourceDirectory(catalog) {
  return catalog.releaseDirectory;
}
function realSourceFormReportScopes(scopes, signal) {
  return reportScopes(scopes, REAL_SOURCE_FORM_REPORT_REQUIREMENTS, signal);
}
function reportScopes(scopes, requirements2, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(scopes) && scopes.every((s) => typeof s === "string"), "ReportAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...scopes]), normalized = normalizedScopes(fixed);
  for (const [path2] of requirements2)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  return fixed;
}
async function realSourceFormReportResources(resourceCatalog, scopes, signal) {
  return readFixedResources(resourceCatalog, scopes, REAL_SOURCE_FORM_REPORT_REQUIREMENTS, validateRealSourceFormReportResources, signal);
}
function formReportDraftResources(catalog, scopes, signal) {
  return readFixedResources(catalog, scopes, FORM_REPORT_DRAFT_REQUIREMENTS, validateFormReportDraftResources, signal);
}
function formReportStatusRepairResources(catalog, scopes, signal) {
  return readFixedResources(catalog, scopes, FORM_REPORT_STATUS_REPAIR_REQUIREMENTS, validateFormReportStatusRepairResources, signal);
}
async function readFixedResources(resourceCatalog, scopes, requirements2, validate, signal) {
  const fixedScopes = reportScopes(scopes, requirements2, signal);
  const source2 = await openCurrentResourceAuthority(resourceCatalog, signal), resources = [];
  for (const [path2, kind2] of requirements2) {
    const document = await source2.read(path2, fixedScopes, signal);
    requireValue(document.kind === kind2, "ReportResourceMetadataMismatch", path2);
    resources.push({ relativePath: path2, content: document.content, contentHash: document.contentHash, kind: kind2 });
  }
  validate(resources);
  return deepFreeze(resources);
}
var RealSourceFormReportAdapter = class {
  connection;
  constructor(connection3) {
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "ReportAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "report.form",
      actualSourceProjection: true,
      completeParentCreatePreparation: true,
      independentLocalUpdatePreparation: true,
      restoreOriginalRelease: true,
      nativeSubmit: false,
      formalIdentity: null,
      nativeBaselineRead: false
    });
  }
  prepareCreateContext(catalog, input2, scopes, signal) {
    return this.prepare(catalog, { kind: "RealSourceCreate", input: input2 }, scopes, signal);
  }
  prepareUpdateContext(catalog, input2, scopes, signal) {
    return this.prepare(catalog, { kind: "RealSourceUpdate", input: input2 }, scopes, signal);
  }
  async prepare(resourceCatalog, input2, scopes, signal) {
    const fixedScopes = realSourceFormReportScopes(scopes, signal);
    assertJson(input2);
    const preparation = deepFreeze(structuredClone(input2)), directory2 = sourceDirectory(resourceCatalog), get = resourceCatalog.get;
    const binding2 = captureCatalogLock(resourceCatalog, "ReportRealReleaseNotFixed", signal);
    requireValue(typeof directory2 === "string" && directory2.length > 0, "ReportCatalogDirectoryRequired", "catalog");
    const resources = await realSourceFormReportResources(resourceCatalog, fixedScopes, signal);
    const candidate3 = prepareNativeRealSourceFormReport(preparation, resources);
    binding2.check();
    requireValue(sourceDirectory(resourceCatalog) === directory2 && resourceCatalog.get === get, "ReportCatalogEntryChanged", "catalog");
    signal?.throwIfAborted();
    const material2 = {
      kind: "RealSourceFormReportContext",
      formatVersion: "1.0",
      connection: this.connection,
      release: binding2.release,
      releaseDirectory: directory2,
      allowedScopes: fixedScopes,
      preparation,
      resources,
      candidate: candidate3
    };
    return deepFreeze({ ...material2, contextHash: contentHash(asJson2(material2)) });
  }
  async restoreContext(resourceCatalog, context, scopes, signal) {
    const fixedScopes = realSourceFormReportScopes(scopes, signal);
    assertJson(context);
    const fixed = deepFreeze(structuredClone(context));
    exact(fixed, ["kind", "formatVersion", "connection", "release", "releaseDirectory", "allowedScopes", "preparation", "resources", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(fixed.kind === "RealSourceFormReportContext" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.release, resourceCatalog.lock) && same23(fixed.allowedScopes, fixedScopes) && fixed.releaseDirectory === sourceDirectory(resourceCatalog) && sha256(contextHash) === contentHash(asJson2(material2)), "ReportRealContextMismatch", "context");
    validateRealSourceFormReportResources(fixed.resources);
    const rebuilt = await this.prepare(resourceCatalog, fixed.preparation, fixedScopes, signal);
    requireValue(same23(rebuilt, fixed), "ReportRealContextReconstructionMismatch", "context");
    signal?.throwIfAborted();
    return fixed;
  }
};

// dist/runtime/native-form-report-store.js
var NativeFormReportStoreAdapter = class {
  identity;
  publication;
  report;
  realReport;
  constructor(identity2, release) {
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    this.publication = captureAppPluginPublication(release);
    this.report = new NativeFormReportAdapter(connectionOf(identity2));
    this.realReport = new RealSourceFormReportAdapter(connectionOf(identity2));
    requireValue(this.publication.host === identity2.host && this.publication.environment === identity2.environment && this.publication.endpoint === identity2.endpoint, "ReportStorePublicationMismatch", "identity/publication");
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "report.form",
      storeIntegration: "OriginalLocalStepStore",
      preparation: ["FiniteUpdate", "RealSourceParentCreate", "IndependentLocalParentUpdate"],
      restoreOriginals: true,
      localSimulationOnce: true,
      nativeCreate: false,
      nativeSubmit: false,
      formalIdentity: null,
      nativeDraft: { binding: FORM_REPORT_DRAFT_BINDING, FORM_REPORT_STATUS_REPAIR_BINDING, formReportStatusRepairContractHash, nativeCreate: true, nativeSubmit: true, formalIdentity: "OwnCompletedFormReportSave", status: 0, statusStability: "TemporaryUserApproved", listItemPermissions: true, refresh: false, pageProof: false, dataProof: false },
      nativeStatusRepair: { binding: FORM_REPORT_STATUS_REPAIR_BINDING, nativeSubmit: true, changedPaths: ["/List/Status"], fromStatus: 0, toStatus: 1, requiresOwnConfirmedSavedParent: true, refresh: false, publication: false },
      automaticReadback: false,
      automaticReplay: false,
      nativeBlockers: ["AUTO-013", "AUTO-014"]
    });
  }
  binding(operation4 = "update", real = false, draft = false, repair2 = false) {
    return deepFreeze({
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: "report.form",
      operation: operation4,
      toolName: "appbuilder_component_save",
      contractHash: formReportSaveToolHash,
      adapterBinding: repair2 ? FORM_REPORT_STATUS_REPAIR_BINDING : draft ? FORM_REPORT_DRAFT_BINDING : real ? REAL_SOURCE_FORM_REPORT_BINDING : FORM_REPORT_EXECUTION_BINDING
    });
  }
  async prepareUpdate(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory;
    const context = await this.report.prepareNativeUpdateContext(catalog, fixed.input, fixed.scopes, signal);
    const target2 = { kind: "FormReport", workspaceId: fixed.parentApp.workspaceId, appId: fixed.parentApp.appId, ...context.candidate.target };
    const execution = {
      objectKind: "FormReport",
      operation: "Update",
      target: target2,
      parentApp: fixed.parentApp,
      definition: context.candidate,
      preparation: context.preparation.candidate,
      publication: this.publication,
      resourceRelease: context.preparation.release,
      nativeFactsHash: formReportNativeFactsHash,
      allowedScopes: [...fixed.scopes],
      resources: context.preparation.candidate.resources,
      references: [],
      changedPaths: context.preparation.candidate.diff.map((d) => d.path)
    };
    const built = candidate(execution), args = formReportExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, execution.resources.map((r) => r.relativePath), fixed.scopes, signal);
    requireValue(same23(snapshot.release, execution.resourceRelease) && catalog.releaseDirectory === releaseDirectory, "ReportCatalogEntryChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: formReportSaveToolHash,
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async prepareRealCreate(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const context = await this.realReport.prepareCreateContext(catalog, fixed.input, fixed.scopes, signal);
    return this.prepareReal(store, revision2, stepKey, attempt, catalog, fixed.parentApp, context, releaseDirectory, get, signal);
  }
  async prepareRealUpdate(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const context = await this.realReport.prepareUpdateContext(catalog, fixed.input, fixed.scopes, signal);
    return this.prepareReal(store, revision2, stepKey, attempt, catalog, fixed.parentApp, context, releaseDirectory, get, signal);
  }
  async prepareReal(store, revision2, stepKey, attempt, catalog, parentApp, context, releaseDirectory, get, signal) {
    const target2 = { kind: "FormReport", workspaceId: parentApp.workspaceId, appId: parentApp.appId, ...context.candidate.target };
    const execution = {
      objectKind: "FormReport",
      operation: context.candidate.operation,
      target: target2,
      parentApp,
      definition: context.candidate,
      preparation: context.preparation,
      publication: this.publication,
      resourceRelease: context.release,
      nativeFactsHash: realSourceFormReportFactsHash,
      allowedScopes: [...context.allowedScopes],
      resources: context.resources,
      references: [],
      changedPaths: context.candidate.domain.diff.map((d) => d.path)
    };
    const built = candidate(execution), args = anyFormReportExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, execution.resources.map((r) => r.relativePath), context.allowedScopes, signal);
    requireValue(same23(snapshot.release, context.release) && catalog.releaseDirectory === releaseDirectory && catalog.get === get, "ReportCatalogEntryChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(execution.operation === "Create" ? "create" : "update", true),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: formReportSaveToolHash,
        policy: execution.operation === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async restorePrepared(store, revision2, stepKey, attempt, scopes, signal) {
    const capturedScopes = formReportScopes(scopes, signal);
    const request = await store.restoreFixedRequest(this.identity, revision2, stepKey, attempt, signal), input2 = request.candidate.input;
    requireValue(input2.objectKind === "FormReport", "ReportStoreRequestMismatch", "kind");
    const draft = isNativeFormReportDraftInput(input2), real = input2.definition.kind === "NativeRealSourceFormReportCandidate", fixedScopes = real ? realSourceFormReportScopes(capturedScopes, signal) : formReportScopes(capturedScopes, signal);
    requireValue(input2.objectKind === "FormReport" && same23(request.binding, this.binding(input2.operation === "Create" ? "create" : "update", real, draft, draft && input2.preparation.kind === "FormReportStatusRepair")) && same23(input2.publication, this.publication) && same23(input2.allowedScopes, fixedScopes) && same23(request.arguments, isNativeFormReportDraftInput(input2) ? formReportDraftExecutionArguments(input2) : anyFormReportExecutionArguments(input2)), "ReportStoreRequestMismatch", "request");
    signal?.throwIfAborted();
    return request;
  }
  async prepareDraftCreate(store, revision2, stepKey, attempt, catalog, parentApp, input2, components2, allocation, scopes, signal) {
    return this.prepareDraft(store, revision2, stepKey, attempt, catalog, parentApp, { kind: "FormReportDraftCreate", input: input2, components: components2, allocation }, scopes, signal);
  }
  async prepareDraftRename(store, revision2, stepKey, attempt, catalog, parentApp, target2, baseline, name, confirmedCreate, baselineRead, scopes, signal) {
    return this.prepareDraft(store, revision2, stepKey, attempt, catalog, parentApp, { kind: "FormReportDraftRename", target: target2, baseline, name, confirmedCreate, baselineRead: asJson2(baselineRead) }, scopes, signal);
  }
  async prepareStatusRepair(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    return this.prepareDraft(store, revision2, stepKey, attempt, catalog, parentApp, { kind: "FormReportStatusRepair", ...input2 }, scopes, signal);
  }
  async prepareDraft(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const captured = structuredClone({ parentApp, input: input2, scopes });
    let parentSubmission = null;
    if (captured.input.kind !== "FormReportDraftCreate") {
      const parent = captured.input.kind === "FormReportStatusRepair" ? captured.input.confirmedSaved : captured.input.confirmedCreate;
      const own = parentSubmission = await store.confirmedSubmission(this.identity.runId, parent.stepKey, parent.attempt);
      requireValue(own && same23(own.identity, this.identity) && own.requestHash === parent.requestHash, "ReportDraftOwnCreateRequired", "identity");
      const prior = await this.restorePrepared(store, revision2, parent.stepKey, parent.attempt, scopes, signal);
      requireValue(isNativeFormReportDraftInput(prior.candidate.input), "ReportDraftContractRequired", "parent");
      const preparation = prior.candidate.input.preparation;
      const sourceMetadata = preparation.kind === "FormReportDraftCreate" ? preparation.input.sourceMetadata : preparation.sourceMetadata;
      requireValue(captured.input.sourceMetadata === void 0 || sourceMetadata !== void 0 && same23(captured.input.sourceMetadata, sourceMetadata), "ReportDraftSourceMismatch", "sourceMetadata");
      if (sourceMetadata !== void 0)
        captured.input.sourceMetadata = structuredClone(sourceMetadata);
    }
    const fixed = deepFreeze(captured), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const binding2 = captureCatalogLock(catalog, "ReportCatalogEntryChanged", signal);
    const repair2 = fixed.input.kind === "FormReportStatusRepair";
    const resources = await (repair2 ? formReportStatusRepairResources : formReportDraftResources)(catalog, fixed.scopes, signal), definition = prepareFormReportDraft(fixed.input, this.publication, resources);
    const execution = {
      objectKind: "FormReport",
      operation: definition.operation,
      target: { kind: "FormReport", workspaceId: fixed.parentApp.workspaceId, appId: fixed.parentApp.appId, ...definition.target },
      parentApp: fixed.parentApp,
      definition,
      preparation: fixed.input,
      publication: this.publication,
      resourceRelease: binding2.release,
      nativeFactsHash: realSourceFormReportFactsHash,
      formReportDraftContractHash: repair2 ? formReportStatusRepairContractHash : formReportDraftContractHash,
      allowedScopes: [...fixed.scopes],
      resources,
      references: [],
      changedPaths: definition.operation === "Create" ? ["/FormReport"] : repair2 ? ["/List/Status"] : ["/Model/Name", "/List/Title"]
    };
    if (execution.preparation.kind !== "FormReportDraftCreate") {
      validateFormReportDraftParent(execution, parentSubmission);
    }
    signal?.throwIfAborted();
    const built = candidate(execution), args = formReportDraftExecutionArguments(execution), snapshot = await createCatalogSnapshot(catalog, resources.map((r) => r.relativePath), fixed.scopes, signal);
    binding2.check();
    requireValue(same23(snapshot.release, binding2.release) && catalog.releaseDirectory === releaseDirectory && catalog.get === get, "ReportCatalogEntryChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(definition.operation === "Create" ? "create" : "update", false, true, repair2),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: formReportSaveToolHash,
        policy: definition.operation === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async draftHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeFormReportDraftInput(request.candidate.input), "ReportDraftContractRequired", "input");
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
  }
  async draftDispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes })), request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes, signal);
    requireValue(isNativeFormReportDraftInput(request.candidate.input), "ReportDraftContractRequired", "input");
    const claim = await store.claimNativeDispatch(this.identity, revision2, fixed.action, signal);
    signal?.throwIfAborted();
    return { ...claim, call: { registeredToolName: registeredTool("appbuilder_component_save"), arguments: claim.request.arguments } };
  }
  async acceptDraftResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes })), request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(isNativeFormReportDraftInput(request.candidate.input), "ReportDraftContractRequired", "input");
    return store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: formReportDraftSaveResponse(request.candidate.input, request.requestHash, asJson2(fixed.response)) });
  }
  async submitDraftOnce(store, revision2, action, call, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes })), callback = call, claim = await this.draftDispatchGate(store, revision2, fixed.action, fixed.scopes, signal);
    let response2;
    try {
      signal?.throwIfAborted();
      response2 = await callback(claim.request, signal);
    } catch {
      response2 = { isError: true };
    }
    let run = await store.loadRun(this.identity.runId);
    if (signal?.aborted && !run.cancelled)
      run = await store.cancelRun(this.identity, run.revision);
    return this.acceptDraftResponse(store, run.revision, fixed.action, response2, fixed.scopes);
  }
  async confirmedDraft(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    if (!isNativeFormReportDraftInput(request.candidate.input))
      return null;
    return store.confirmedSubmission(this.identity.runId, stepKey, attempt);
  }
  async simulationHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
    signal?.throwIfAborted();
    return { ...handoff2, mode: "FormReportSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async claimSimulation(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    const claimed = await store.claimFormReportSimulation(this.identity, revision2, fixed, signal);
    signal?.throwIfAborted();
    return { ...claimed, mode: "FormReportSimulation", nativeSubmit: false, formalIdentity: null };
  }
  /** Explicit local fixture observation; a late response does not become native acceptance. */
  async acceptSimulatedResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    const result = await store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: formReportSimulationResponse(asJson2(parseMcpBody(fixed.response))) });
    return { ...result, mode: "FormReportSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async dispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    requireValue(false, "FormReportSaveUnconfirmed", "authorizedApprovalSource/safeParentCarrier/formalFormReportReceipt");
  }
};

// dist/runtime/native-data-report.js
import { performance as performance12 } from "node:perf_hooks";
import { randomUUID as randomUUID13 } from "node:crypto";
deepFreeze(native_data_report_generated_default);
function validateFixedDataReportResources(resources) {
  validateDataReportResources(resources);
}
function captureCatalog(resourceCatalog, signal) {
  const binding2 = captureCatalogLock(resourceCatalog, "DataReportCatalogEntryChanged", signal);
  const catalog = resourceCatalog;
  const releaseDirectory = catalog.releaseDirectory;
  const check2 = () => {
    binding2.check();
    requireValue(catalog.releaseDirectory === releaseDirectory, "DataReportCatalogEntryChanged", "catalog.releaseDirectory");
  };
  return { release: binding2.release, releaseDirectory, check: check2 };
}
var sourceHash = (source2) => contentHash(source2);
var material = (source2) => {
  const { kind: kind2, proof, schemaHash: schemaHash2, ...values } = source2;
  return values;
};
function projectDataReportSource(response2, fieldIds) {
  const source2 = projectSource(response2, (definitions) => fieldIds ?? definitions.filter((f) => f.IsSystem !== true).map((f) => String(f.FieldID)));
  validateDataReportSource(source2, { applicationId: source2.applicationId, listSetId: source2.listSetId });
  return deepFreeze(source2);
}
function projectDashboardTableSource(response2, fieldIds) {
  const source2 = projectSource(response2, (definitions) => fieldIds ?? definitions.flatMap((field) => {
    if (isDashboardSystemField(field))
      return [String(field.FieldID)];
    if (field.IsSystem === true && field.FieldName !== "Title")
      return [];
    if (!isActiveDataReportSourceField(field))
      return [];
    const type3 = dashboardStorageType(field);
    return type3 && field.FieldType === type3 ? [String(field.FieldID)] : [];
  }));
  validateDashboardTableSource(source2, { applicationId: source2.applicationId, listSetId: source2.listSetId });
  return deepFreeze(source2);
}
function projectDataReportGraphSource(response2, includeConditionFields = false) {
  const source2 = projectSource(response2, (definitions) => definitions.filter((field) => graphSourceRejection(field) === void 0).map((f) => String(f.FieldID)), includeConditionFields);
  validateDataReportGraphSource(source2, { applicationId: source2.applicationId, listSetId: source2.listSetId });
  return deepFreeze(source2);
}
function graphSourceRejection(field) {
  if (field.IsSystem === true && field.FieldName === "ListDataID")
    return;
  if (!isActiveDataReportSourceField(field))
    return "Inactive";
  if (field.IsSystem === true && field.FieldName !== "Title")
    return "SystemField";
  const storageType = dataReportGraphStorageType(field.Type) ?? dataReportCalculatedSourceType(field)?.storageType;
  if (!storageType)
    return "UnsupportedControlType";
  if (field.FieldType !== storageType)
    return "StorageTypeMismatch";
}
function inspectDataReportGraphSource(response2) {
  const data3 = graphSourceMetadata(response2);
  return { listId: data3.listId, applicationId: data3.applicationId, fields: data3.definitions.map((field) => ({
    fieldId: field.FieldID,
    fieldName: field.FieldName,
    displayName: field.DisplayName,
    controlType: dataReportCalculatedSourceType(field)?.controlType ?? field.Type,
    storageType: field.FieldType,
    unsupportedReason: graphSourceRejection(field) ?? null
  })) };
}
function graphSourceMetadata(response2) {
  const b = object(parseMcpBody(response2), "metadata");
  requireValue(b.Status === 0, "DataReportMetadataFailed", "metadata/Status");
  const d = object(b.Data, "metadata/Data");
  requireValue(typeof d.ListSetId === "string" && typeof d.ListId === "string" && Number.isInteger(d.Type) && Number(d.Type) >= -2147483648 && Number(d.Type) <= 2147483647 && Number.isSafeInteger(d.AppId) && Array.isArray(d.Fields), "DataReportMetadataMismatch", "metadata/Data");
  return {
    applicationId: d.ListSetId,
    listId: d.ListId,
    appId: Number(d.AppId),
    listType: Number(d.Type),
    definitions: d.Fields.map((f) => object(object(f, "Fields").Definition, "Definition"))
  };
}
function projectSource(response2, select, includeConditionFields = false) {
  const { applicationId, listId, appId: appId2, listType, definitions } = graphSourceMetadata(response2);
  const selectedIds = select(definitions);
  requireValue(new Set(selectedIds).size === selectedIds.length, "DataReportMetadataFieldDuplicate", "Fields");
  const fields = selectedIds.map((id3) => {
    const found = definitions.filter((f2) => f2.FieldID === id3);
    requireValue(found.length === 1, "DataReportMetadataFieldMissing", "Fields");
    const f = object(found[0], "Definition");
    const selected2 = Object.fromEntries(["FieldID", "ListID", "FieldName", "FieldType", "FieldIndex", "InternalName", "DisplayName", "Type", "Rules", "Status"].map((k) => [k, f[k]]));
    if (selected2.Rules === null)
      selected2.Rules = "{}";
    assertJson(selected2);
    return selected2;
  });
  const names = includeConditionFields ? [...new Set(definitions.map((field) => field.FieldName).filter((name) => typeof name === "string" && name.length > 0))] : [];
  const extraNames = names.some((name) => !fields.some((field) => field.FieldName === name));
  const values = { applicationId, listSetId: applicationId, appId: appId2, listId, listType, fields, ...extraNames ? { conditionFieldNames: names } : {} };
  return { kind: "DataReportSource", proof: "McpListMetadata", ...values, schemaHash: sourceHash(values) };
}
function offlineDataReportSource(values) {
  assertJson(values);
  return deepFreeze({ ...structuredClone(values), kind: "DataReportSource", proof: "OfflineFixture", schemaHash: sourceHash(values) });
}
function analyzeDataReportSaveResponse(response2) {
  const rawResponse = parseMcpBody(response2), b = object(rawResponse, "response");
  assertJson(rawResponse);
  return deepFreeze({
    actualStatus: typeof b.Status === "number" ? b.Status : null,
    acknowledged: b.Status === 0 && b.Data === true,
    formalIdentityConfirmed: false,
    disposition: b.Status === 0 && b.Data === true ? "IdentityUnconfirmed" : typeof b.Status === "number" && b.Status !== 0 ? "Failed" : "Unknown",
    receipt: b.Receipt ?? null,
    rawResponse
  });
}
var NativeDataReportAdapter = class {
  logger;
  connection;
  constructor(connection3, logger) {
    this.logger = logger;
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "DataReportAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "report.data",
      offlineCreate: true,
      offlineNarrowUpdate: true,
      sourceProjection: true,
      carrierCodec: true,
      parentConstruction: { create: true, independentNameOnlyUpdate: true, display: "Type0OutputColumns", wireMapping: "SupportedPropertiesWithDomainSidecar" },
      refresh: false,
      pipelineProven: false,
      layoutContent: false,
      preparationSnapshots: true,
      restoreOriginalRelease: true,
      nativeNarrowUpdateCodec: true,
      nativeCreateCodec: false,
      nativeSubmit: false,
      nativeBaselineRead: false,
      formalIdentityConfirmed: false,
      ordinaryListChildWrites: false,
      publication: false,
      runtimeProven: false,
      automaticReadback: false,
      automaticReplay: false,
      saveSemantics: native_data_report_generated_default.saveSemantics
    });
  }
  async prepareParentContext(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = dataReportScopes(allowedScopes, signal);
    assertJson(input2);
    const fixed = deepFreeze(structuredClone(input2));
    const entry = captureCatalog(resourceCatalog, signal), releaseDirectory = text(entry.releaseDirectory, "catalog.releaseDirectory");
    const context = await this.observe(fixed.kind === "DataReportParentCreate" ? "Create" : "Update", async () => {
      const resources = await dataReportResources(resourceCatalog, scopes, signal), candidate3 = prepareDataReportParent(fixed, resources);
      const material2 = {
        kind: "DataReportParentContext",
        formatVersion: "1.0",
        connection: this.connection,
        release: entry.release,
        releaseDirectory,
        allowedScopes: scopes,
        candidate: candidate3
      };
      entry.check();
      return deepFreeze({ ...material2, contextHash: contentHash(material2) });
    });
    entry.check();
    return context;
  }
  async restoreParentContext(resourceCatalog, context, allowedScopes, signal) {
    const scopes = dataReportScopes(allowedScopes, signal);
    assertJson(context);
    const fixed = deepFreeze(structuredClone(context));
    const entry = captureCatalog(resourceCatalog, signal);
    exact(fixed, ["kind", "formatVersion", "connection", "release", "releaseDirectory", "allowedScopes", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(fixed.kind === "DataReportParentContext" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.release, entry.release) && fixed.releaseDirectory === entry.releaseDirectory && same23(fixed.allowedScopes, scopes) && sha256(contextHash) === contentHash(material2), "DataReportParentContextMismatch", "context");
    validateDataReportParent(fixed.candidate);
    requireValue(same23(await dataReportResources(resourceCatalog, scopes, signal), fixed.candidate.domain.resources), "DataReportSnapshotResourcesMismatch", "resources");
    entry.check();
    return fixed;
  }
  async observe(operation4, work) {
    const started = performance12.now(), requestId = randomUUID13(), context = { requestId, traceId: requestId, objectKind: "DataReport", operation: operation4 };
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
        durationMs: performance12.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 }
      });
      return result;
    } catch (error2) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        phase: "prepare",
        context,
        durationMs: performance12.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 },
        errorCode: error2 instanceof ProtocolError ? error2.code : "DataReportPreparationFailed"
      });
      throw error2;
    }
  }
  async prepareOfflineCreate(resourceCatalog, input2, scopes, signal) {
    const snapshot = await this.prepareCreateSnapshot(resourceCatalog, input2, scopes, signal);
    signal?.throwIfAborted();
    return snapshot.candidate;
  }
  async prepareCreateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = dataReportScopes(allowedScopes, signal);
    assertJson(input2);
    object(input2, "input");
    const fixed = deepFreeze(structuredClone(input2));
    object(fixed.source, "source");
    object(fixed.target, "target");
    const entry = captureCatalog(resourceCatalog, signal), directory2 = text(entry.releaseDirectory, "catalog.releaseDirectory");
    const snapshot = await this.observe("Create", async () => {
      requireValue(fixed.target.applicationId === fixed.target.listSetId, "DataReportOfflineBindingMismatch", "input");
      requireValue(fixed.source.schemaHash === sourceHash(material(fixed.source)), "DataReportSourceHashMismatch", "source");
      const resources = await dataReportResources(resourceCatalog, scopes, signal);
      const candidate3 = prepareDataReport({ ...fixed, resources });
      entry.check();
      return this.snapshot(candidate3, entry.release, directory2, scopes);
    });
    entry.check();
    return snapshot;
  }
  async prepareOfflineUpdate(resourceCatalog, input2, scopes, signal) {
    const snapshot = await this.prepareOfflineUpdateSnapshot(resourceCatalog, input2, scopes, signal);
    signal?.throwIfAborted();
    return snapshot.candidate;
  }
  async prepareOfflineUpdateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = dataReportScopes(allowedScopes, signal);
    assertJson(input2);
    object(input2, "input");
    const fixed = deepFreeze(structuredClone(input2));
    object(fixed.source, "source");
    object(fixed.target, "target");
    object(fixed.baseline, "baseline");
    const entry = captureCatalog(resourceCatalog, signal), directory2 = text(entry.releaseDirectory, "catalog.releaseDirectory");
    const snapshot = await this.observe("Update", async () => {
      requireValue(fixed.baseline.proof === "OfflineFixture" && fixed.target.applicationId === fixed.target.listSetId, "DataReportOfflineBindingMismatch", "input");
      requireValue(fixed.source.schemaHash === sourceHash(material(fixed.source)), "DataReportSourceHashMismatch", "source");
      const resources = await dataReportResources(resourceCatalog, scopes, signal);
      const candidate3 = prepareDataReportUpdate({ ...fixed, resources });
      entry.check();
      return this.snapshot(candidate3, entry.release, directory2, scopes);
    });
    entry.check();
    return snapshot;
  }
  snapshot(candidate3, release, releaseDirectory, allowedScopes) {
    this.validateCandidate(candidate3);
    const material2 = {
      kind: "DataReportPreparationSnapshot",
      formatVersion: "1.0",
      connection: this.connection,
      release,
      releaseDirectory,
      allowedScopes,
      candidate: candidate3
    };
    assertJson(material2);
    return deepFreeze(structuredClone({ ...material2, snapshotHash: contentHash(material2) }));
  }
  async restorePreparation(resourceCatalog, snapshot, allowedScopes, signal) {
    const scopes = dataReportScopes(allowedScopes, signal), entry = captureCatalog(resourceCatalog, signal);
    assertJson(snapshot);
    const fixed = deepFreeze(structuredClone(snapshot));
    exact(fixed, ["kind", "formatVersion", "connection", "release", "releaseDirectory", "allowedScopes", "candidate", "snapshotHash"], [], "snapshot");
    const { snapshotHash, ...material2 } = fixed;
    assertJson(material2);
    requireValue(fixed.kind === "DataReportPreparationSnapshot" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.release, entry.release) && fixed.releaseDirectory === text(entry.releaseDirectory, "catalog.releaseDirectory") && same23(fixed.allowedScopes, scopes) && sha256(snapshotHash) === contentHash(material2), "DataReportSnapshotMismatch", "snapshot");
    this.validateCandidate(fixed.candidate);
    const reread = await dataReportResources(resourceCatalog, scopes, signal);
    requireValue(same23(reread, fixed.candidate.resources), "DataReportSnapshotResourcesMismatch", "resources");
    entry.check();
    return fixed;
  }
  async prepareNativeUpdateContext(resourceCatalog, input2, allowedScopes, signal) {
    const entry = captureCatalog(resourceCatalog, signal);
    assertJson(input2);
    exact(input2, ["preparation", "baseline"], [], "input");
    const fixed = deepFreeze(structuredClone(input2));
    const preparation = await this.restorePreparation(resourceCatalog, fixed.preparation, allowedScopes, signal);
    const material2 = {
      kind: "DataReportNativePreparationContext",
      formatVersion: "1.0",
      preparation,
      candidate: prepareNativeDataReportUpdate(preparation.candidate, fixed.baseline)
    };
    entry.check();
    return deepFreeze({ ...material2, contextHash: contentHash(material2) });
  }
  async restoreNativeContext(resourceCatalog, context, allowedScopes, signal) {
    const entry = captureCatalog(resourceCatalog, signal);
    assertJson(context);
    const fixed = deepFreeze(structuredClone(context));
    exact(fixed, ["kind", "formatVersion", "preparation", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(fixed.kind === "DataReportNativePreparationContext" && fixed.formatVersion === "1.0" && sha256(contextHash) === contentHash(material2), "DataReportNativeContextMismatch", "context");
    const preparation = await this.restorePreparation(resourceCatalog, fixed.preparation, allowedScopes, signal);
    object(fixed.candidate, "candidate");
    requireValue(same23(fixed.candidate, prepareNativeDataReportUpdate(preparation.candidate, fixed.candidate.baseline)), "DataReportNativeCandidateMismatch", "candidate");
    entry.check();
    return fixed;
  }
  validateCandidate(p) {
    validateOfflineDataReportCandidate(p);
  }
  submitHandoff() {
    requireValue(false, "DataReportSaveUnconfirmed", "safeParentCarrier/formalDataReportReceipt");
  }
  prepareUpdateFromNativeBaseline() {
    requireValue(false, "DataReportNativeBaselineUnconfirmed", "formalDataReportIdentity/independentCompleteRead");
  }
};

// dist/runtime/native-dashboard-page.js
import { performance as performance13 } from "node:perf_hooks";
import { randomUUID as randomUUID14 } from "node:crypto";
deepFreeze(native_dashboard_generated_default);
var DashboardResourceScopeDenied = class extends ProtocolError {
  requiredScope;
  constructor(path2) {
    super("ResourceScopeDenied", path2);
    this.requiredScope = path2.split("/").slice(1, -1).join("/");
  }
};
function dashboardScopes(allowedScopes, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(allowedScopes) && allowedScopes.every((s) => typeof s === "string"), "DashboardAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...allowedScopes]), normalized = normalizedScopes(fixed);
  for (const [path2] of DASHBOARD_RESOURCE_REQUIREMENTS) {
    if (!scopeAllows(path2, normalized))
      throw new DashboardResourceScopeDenied(path2);
  }
  return fixed;
}
function validateFixedDashboardResources(resources) {
  validateDashboardResources(resources);
}
function captureDashboardCatalogEntry(resourceCatalog, signal) {
  const binding2 = captureCatalogLock(resourceCatalog, "DashboardCatalogEntryChanged", signal);
  const catalog = resourceCatalog;
  const releaseDirectory = catalog.releaseDirectory;
  const check2 = () => {
    binding2.check();
    requireValue(catalog.releaseDirectory === releaseDirectory, "DashboardCatalogEntryChanged", "catalog.releaseDirectory");
  };
  return { release: binding2.release, releaseDirectory, check: check2 };
}
function dashboardPageResources(catalog, scopes, signal, page, edits) {
  requireValue(edits === void 0 || Array.isArray(edits), "InvalidArray", "edits");
  const trees = page === void 0 ? [] : [page];
  const authored = edits === void 0 && page ? object(page, "page").actions : [];
  requireValue(authored == null || Array.isArray(authored), "DashboardActionInvalid", "actions");
  const actions3 = [...authored ?? []];
  for (const edit of edits ?? []) {
    if (edit?.kind === "UpsertAction")
      actions3.push(edit.action);
    object(edit, "edit");
    if (edit.kind === "AppendControl" || edit.kind === "ReplaceControl")
      trees.push(edit.control);
  }
  const controls = controlTreeEntries(trees);
  const types2 = new Set(controls.map(({ control }) => String(control.type)));
  const authoredTrees = edits === void 0 ? trees : trees.slice(page === void 0 ? 0 : 1);
  for (const { control } of controlTreeEntries(authoredTrees)) {
    if (control.type !== "collection" && control.type !== "kanban")
      continue;
    const local = object(control.attrs, "attrs").actions;
    if (Array.isArray(local))
      actions3.push(...local);
  }
  return dashboardResources(catalog, scopes, signal, types2.has("bar-chart"), types2.has("data-list"), types2.has("pie-chart"), actions3.flatMap((a) => Array.isArray(a?.steps) ? a.steps.map((step) => step?.type) : []), [...types2]);
}
async function dashboardResources(resourceCatalog, allowedScopes, signal, includeBarChart = false, includeDataList = false, includePieChart = false, stepTypes = [], controls = []) {
  const scopes = dashboardScopes(allowedScopes, signal), source2 = await openCurrentResourceAuthority(resourceCatalog, signal);
  const resources = [];
  const requirements2 = dashboardResourceRequirements(includeBarChart, includeDataList, includePieChart, stepTypes, controls), normalized = normalizedScopes(scopes);
  for (const [path2, kind2] of requirements2) {
    if (!scopeAllows(path2, normalized))
      throw new DashboardResourceScopeDenied(path2);
    const document = await source2.read(path2, scopes, signal);
    requireValue(document.kind === kind2, "DashboardResourceMetadataMismatch", path2);
    resources.push({ relativePath: path2, content: document.content, contentHash: document.contentHash, kind: kind2 });
  }
  validateFixedDashboardResources(resources);
  return deepFreeze(resources);
}
function analyzeDashboardSaveResponse(response2) {
  const rawResponse = parseMcpBody(response2), b = object(rawResponse, "response");
  assertJson(rawResponse);
  return deepFreeze({
    actualStatus: typeof b.Status === "number" ? b.Status : null,
    acknowledged: b.Status === 0 && b.Data === true,
    formalIdentityConfirmed: false,
    disposition: b.Status === 0 && b.Data === true ? "IdentityUnconfirmed" : typeof b.Status === "number" && b.Status !== 0 ? "Failed" : "Unknown",
    rawResponse
  });
}
var NativeDashboardAdapter = class {
  logger;
  connection;
  constructor(connection3, logger) {
    this.logger = logger;
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "DashboardAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "dashboard.page",
      offlineCreate: true,
      offlineNarrowUpdate: true,
      carrierCodec: true,
      controlTypes: dashboardControlTypes,
      pageStepTypes: dashboardStepTypes,
      collectionOnlyStepTypes: dashboardCollectionStepTypes,
      controlsPersistedIndependently: false,
      preparationSnapshots: true,
      restoreOriginalRelease: true,
      nativeNarrowUpdateCodec: true,
      offlineCreateCodec: true,
      nativeSubmit: false,
      nativeBaselineRead: false,
      formalIdentityConfirmed: false,
      publication: false,
      nativeLayoutProven: false,
      nativeDataFilterProven: false,
      nativeSummaryProven: false,
      nativeActionsProven: false,
      restoreRunProven: false,
      automaticReadback: false,
      automaticReplay: false,
      saveSemantics: native_dashboard_generated_default.saveSemantics
    });
  }
  async observe(operation4, work) {
    const started = performance13.now(), requestId = randomUUID14(), context = { requestId, traceId: requestId, objectKind: "Dashboard", operation: operation4 };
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
        durationMs: performance13.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 }
      });
      return result;
    } catch (error2) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        phase: "prepare",
        context,
        durationMs: performance13.now() - started,
        counters: { mcpCalls: 0, modelCalls: 0 },
        errorCode: error2 instanceof ProtocolError ? error2.code : "DashboardPreparationFailed"
      });
      throw error2;
    }
  }
  async prepareOfflineCreate(resourceCatalog, input2, scopes, signal) {
    const snapshot = await this.prepareCreateSnapshot(resourceCatalog, input2, scopes, signal);
    signal?.throwIfAborted();
    return snapshot.candidate;
  }
  async prepareCreateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = dashboardScopes(allowedScopes, signal);
    assertJson(input2);
    object(input2, "input");
    const fixed = deepFreeze(structuredClone(input2));
    if (fixed.source !== null)
      object(fixed.source, "source");
    object(fixed.target, "target");
    const entry = captureDashboardCatalogEntry(resourceCatalog, signal), directory2 = text(entry.releaseDirectory, "catalog.releaseDirectory");
    const snapshot = await this.observe("Create", async () => {
      requireValue(fixed.target.applicationId === fixed.target.listSetId, "DashboardOfflineBindingMismatch", "input");
      const resources = await dashboardPageResources(resourceCatalog, scopes, signal, fixed.page);
      const candidate3 = prepareDashboardPage({ ...fixed, resources });
      entry.check();
      return this.snapshot(candidate3, entry.release, directory2, scopes);
    });
    entry.check();
    return snapshot;
  }
  async prepareOfflineUpdate(resourceCatalog, input2, scopes, signal) {
    const snapshot = await this.prepareOfflineUpdateSnapshot(resourceCatalog, input2, scopes, signal);
    signal?.throwIfAborted();
    return snapshot.candidate;
  }
  async prepareOfflineUpdateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = dashboardScopes(allowedScopes, signal);
    assertJson(input2);
    object(input2, "input");
    const fixed = deepFreeze(structuredClone(input2));
    if (fixed.source !== null)
      object(fixed.source, "source");
    object(fixed.target, "target");
    object(fixed.baseline, "baseline");
    const entry = captureDashboardCatalogEntry(resourceCatalog, signal), directory2 = text(entry.releaseDirectory, "catalog.releaseDirectory");
    const snapshot = await this.observe("Update", async () => {
      requireValue(fixed.baseline.proof === "OfflineFixture" && fixed.target.applicationId === fixed.target.listSetId, "DashboardOfflineBindingMismatch", "input");
      const resources = await dashboardPageResources(resourceCatalog, scopes, signal, fixed.baseline.definition.LayoutView, fixed.edits);
      const candidate3 = prepareDashboardPageUpdate({ ...fixed, resources });
      entry.check();
      return this.snapshot(candidate3, entry.release, directory2, scopes);
    });
    entry.check();
    return snapshot;
  }
  snapshot(candidate3, release, releaseDirectory, allowedScopes) {
    this.validateCandidate(candidate3);
    const material2 = {
      kind: "DashboardPreparationSnapshot",
      formatVersion: "1.0",
      connection: this.connection,
      release,
      releaseDirectory,
      allowedScopes,
      candidate: candidate3
    };
    assertJson(material2);
    return deepFreeze(structuredClone({ ...material2, snapshotHash: contentHash(material2) }));
  }
  async restorePreparation(resourceCatalog, snapshot, allowedScopes, signal) {
    const scopes = dashboardScopes(allowedScopes, signal), entry = captureDashboardCatalogEntry(resourceCatalog, signal);
    assertJson(snapshot);
    const fixed = deepFreeze(structuredClone(snapshot));
    exact(fixed, ["kind", "formatVersion", "connection", "release", "releaseDirectory", "allowedScopes", "candidate", "snapshotHash"], [], "snapshot");
    const { snapshotHash, ...material2 } = fixed;
    assertJson(material2);
    requireValue(fixed.kind === "DashboardPreparationSnapshot" && fixed.formatVersion === "1.0" && same23(fixed.connection, this.connection) && same23(fixed.release, entry.release) && fixed.releaseDirectory === text(entry.releaseDirectory, "catalog.releaseDirectory") && same23(fixed.allowedScopes, scopes) && sha256(snapshotHash) === contentHash(material2), "DashboardSnapshotMismatch", "snapshot");
    this.validateCandidate(fixed.candidate);
    const reread = await dashboardResources(resourceCatalog, scopes, signal, fixed.candidate.resources.some((r) => r.relativePath === DASHBOARD_BAR_CHART_SCHEMA), fixed.candidate.resources.some((r) => r.relativePath === DASHBOARD_DATA_LIST_SCHEMA), fixed.candidate.resources.some((r) => r.relativePath === DASHBOARD_PIE_CHART_SCHEMA), dashboardActionSteps.filter((t) => fixed.candidate.resources.some((r) => r.relativePath === "schemas/action/step/" + t + "/schema.json")), dashboardOptionalControls(fixed.candidate.resources));
    requireValue(same23(reread, fixed.candidate.resources), "DashboardSnapshotResourcesMismatch", "resources");
    entry.check();
    return fixed;
  }
  async prepareNativeUpdateContext(resourceCatalog, input2, allowedScopes, signal) {
    const entry = captureDashboardCatalogEntry(resourceCatalog, signal);
    assertJson(input2);
    exact(input2, ["preparation", "baseline"], [], "input");
    const fixed = deepFreeze(structuredClone(input2));
    const preparation = await this.restorePreparation(resourceCatalog, fixed.preparation, allowedScopes, signal);
    const material2 = {
      kind: "DashboardNativePreparationContext",
      formatVersion: "1.0",
      preparation,
      candidate: prepareNativeDashboardUpdate(preparation.candidate, fixed.baseline)
    };
    entry.check();
    return deepFreeze({ ...material2, contextHash: contentHash(material2) });
  }
  async restoreNativeContext(resourceCatalog, context, allowedScopes, signal) {
    const entry = captureDashboardCatalogEntry(resourceCatalog, signal);
    assertJson(context);
    const fixed = deepFreeze(structuredClone(context));
    exact(fixed, ["kind", "formatVersion", "preparation", "candidate", "contextHash"], [], "context");
    const { contextHash, ...material2 } = fixed;
    requireValue(fixed.kind === "DashboardNativePreparationContext" && fixed.formatVersion === "1.0" && sha256(contextHash) === contentHash(material2), "DashboardNativeContextMismatch", "context");
    const preparation = await this.restorePreparation(resourceCatalog, fixed.preparation, allowedScopes, signal);
    object(fixed.candidate, "candidate");
    requireValue(same23(fixed.candidate, prepareNativeDashboardUpdate(preparation.candidate, fixed.candidate.baseline)), "DashboardNativeCandidateMismatch", "candidate");
    entry.check();
    return fixed;
  }
  validateCandidate(p) {
    validateOfflineDashboardCandidate(p);
  }
  submitHandoff() {
    requireValue(false, "DashboardSaveUnconfirmed", "safePageCarrier/formalDashboardReceipt");
  }
  prepareUpdateFromNativeBaseline() {
    requireValue(false, "DashboardNativeBaselineUnconfirmed", "formalDashboardIdentity/independentCompleteRead");
  }
};

// dist/runtime/native-agent-copilot.js
import { performance as performance14 } from "node:perf_hooks";
import { randomUUID as randomUUID15 } from "node:crypto";
deepFreeze(native_agent_copilot_generated_default);
function akAgentScopes(allowedScopes, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(allowedScopes) && allowedScopes.every((s) => typeof s === "string"), "AkAgentAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...allowedScopes]), normalized = normalizedScopes(fixed);
  for (const [path2] of AKAGENT_RESOURCE_REQUIREMENTS)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  return fixed;
}
function captureAkAgentCatalogEntry(resourceCatalog, signal) {
  const binding2 = captureCatalogLock(resourceCatalog, "AkAgentCatalogEntryChanged", signal);
  const catalog = resourceCatalog;
  const releaseDirectory = catalog.releaseDirectory;
  const check2 = () => {
    binding2.check();
    requireValue(catalog.releaseDirectory === releaseDirectory, "AkAgentCatalogEntryChanged", "catalog.releaseDirectory");
  };
  return { release: binding2.release, releaseDirectory, check: check2 };
}
async function akAgentResources(resourceCatalog, allowedScopes, signal) {
  const scopes = akAgentScopes(allowedScopes, signal), source2 = await openCurrentResourceAuthority(resourceCatalog, signal);
  const resources = [];
  for (const [path2, kind2] of AKAGENT_RESOURCE_REQUIREMENTS) {
    const document = await source2.read(path2, scopes, signal);
    requireValue(document.kind === kind2, "AkAgentResourceMetadataMismatch", path2);
    resources.push({ relativePath: path2, content: document.content, contentHash: document.contentHash, kind: kind2 });
  }
  validateFixedAkAgentResources(resources);
  return deepFreeze(resources);
}
function analyzeAkAgentSaveResponse(response2, kind2) {
  requireValue(["AIAgent", "Copilot"].includes(kind2), "AkAgentKindInvalid", "kind");
  const rawResponse = parseMcpBody(response2);
  assertAkAgentSecretFree(rawResponse);
  const b = object(rawResponse, "response");
  return deepFreeze({
    agentKind: kind2,
    actualStatus: typeof b.Status === "number" ? b.Status : null,
    acknowledged: b.Status === 0 && b.Data === true,
    formalIdentityConfirmed: false,
    formalIdentity: null,
    disposition: b.Status === 0 && b.Data === true ? "IdentityUnconfirmed" : typeof b.Status === "number" && b.Status !== 0 ? "Failed" : "Unknown",
    rawResponse
  });
}
var AkAgentAdapter = class {
  agentKind;
  logger;
  connection;
  constructor(agentKind, connection3, logger) {
    this.agentKind = agentKind;
    this.logger = logger;
    checkConnection(connection3);
    requireValue(isNativeHost(connection3.host) && matchesMcpEndpoint(connection3), "AkAgentAdapterBindingMismatch", "connection");
    this.connection = deepFreeze(structuredClone(connection3));
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: this.agentKind === "AIAgent" ? "agent.definition" : "copilot.definition",
      type: this.agentKind === "AIAgent" ? 0 : 1,
      offlineCreate: true,
      offlineNarrowUpdate: true,
      carrierCodec: true,
      queryItemsBinding: "OfflineCandidate",
      knowledgeBinding: "OfflineFixtureOnly",
      preparationSnapshots: true,
      restoreOriginalRelease: true,
      nativeSubmit: false,
      nativeBaselineRead: false,
      formalIdentityConfirmed: false,
      connectionConfiguration: "HostOnly",
      publication: false,
      deployment: false,
      nativeToolsRunProven: false,
      nativeKnowledgeRunProven: false,
      restoreRunProven: false,
      automaticReadback: false,
      automaticReplay: false,
      saveSemantics: native_agent_copilot_generated_default.saveSemantics
    });
  }
  async observe(operation4, work) {
    const start = performance14.now(), id3 = randomUUID15(), context = { requestId: id3, traceId: id3, objectKind: this.agentKind, operation: operation4 };
    this.logger?.log({ level: "INFO", event: "stage.started", component: "HostMcpAdapter", phase: "prepare", context });
    try {
      const result = await work();
      this.logger?.log({
        level: "INFO",
        event: "stage.finished",
        component: "HostMcpAdapter",
        phase: "prepare",
        context,
        durationMs: performance14.now() - start,
        status: "OfflineCandidate",
        counters: { mcpCalls: 0, modelCalls: 0 }
      });
      return result;
    } catch (e) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        phase: "prepare",
        context,
        durationMs: performance14.now() - start,
        counters: { mcpCalls: 0, modelCalls: 0 },
        errorCode: e instanceof ProtocolError ? e.code : "AkAgentPreparationFailed"
      });
      throw e;
    }
  }
  async prepare(resourceCatalog, input2, allowedScopes, operation4, signal) {
    const scopes = akAgentScopes(allowedScopes, signal);
    assertJson(input2);
    object(input2, "input");
    const fixed = deepFreeze(structuredClone(input2)), entry = captureAkAgentCatalogEntry(resourceCatalog, signal);
    const result = await this.observe(operation4, async () => {
      validateFixedAkAgentInput(fixed, this.agentKind);
      const complete = { ...fixed, resources: await akAgentResources(resourceCatalog, scopes, signal) };
      const candidate3 = operation4 === "Create" ? prepareAkAgentCreate(complete) : prepareAkAgentUpdate(complete);
      entry.check();
      return this.validateCandidate(candidate3);
    });
    entry.check();
    return result;
  }
  async prepareOfflineCreate(resourceCatalog, input2, scopes, signal) {
    return this.prepare(resourceCatalog, input2, scopes, "Create", signal);
  }
  async prepareOfflineUpdate(resourceCatalog, input2, scopes, signal) {
    return this.prepare(resourceCatalog, input2, scopes, "Update", signal);
  }
  snapshot(candidate3, release, directory2, scopes) {
    const material2 = {
      kind: "AkAgentPreparationSnapshot",
      formatVersion: "1.0",
      agentKind: this.agentKind,
      connection: this.connection,
      release,
      releaseDirectory: directory2,
      allowedScopes: scopes,
      candidate: candidate3
    };
    return deepFreeze({ ...material2, snapshotHash: contentHash(material2) });
  }
  async prepareCreateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = akAgentScopes(allowedScopes, signal), entry = captureAkAgentCatalogEntry(resourceCatalog, signal);
    const directory2 = text(entry.releaseDirectory, "catalog.releaseDirectory");
    const result = await this.prepareOfflineCreate(resourceCatalog, input2, scopes, signal);
    entry.check();
    return this.snapshot(result.prepared, entry.release, directory2, scopes);
  }
  async prepareUpdateSnapshot(resourceCatalog, input2, allowedScopes, signal) {
    const scopes = akAgentScopes(allowedScopes, signal), entry = captureAkAgentCatalogEntry(resourceCatalog, signal);
    const directory2 = text(entry.releaseDirectory, "catalog.releaseDirectory");
    const result = await this.prepareOfflineUpdate(resourceCatalog, input2, scopes, signal);
    entry.check();
    return this.snapshot(result.prepared, entry.release, directory2, scopes);
  }
  async restorePreparation(resourceCatalog, snapshot, allowedScopes, signal) {
    const scopes = akAgentScopes(allowedScopes, signal), entry = captureAkAgentCatalogEntry(resourceCatalog, signal);
    assertJson(snapshot);
    const fixed = deepFreeze(structuredClone(snapshot));
    exact(fixed, ["kind", "formatVersion", "agentKind", "connection", "release", "releaseDirectory", "allowedScopes", "candidate", "snapshotHash"], [], "snapshot");
    const { snapshotHash, ...material2 } = fixed;
    requireValue(fixed.kind === "AkAgentPreparationSnapshot" && fixed.formatVersion === "1.0" && fixed.agentKind === this.agentKind && same23(fixed.connection, this.connection) && same23(fixed.release, entry.release) && fixed.releaseDirectory === text(entry.releaseDirectory, "catalog.releaseDirectory") && same23(fixed.allowedScopes, scopes) && sha256(snapshotHash) === contentHash(material2), "AkAgentSnapshotMismatch", "snapshot");
    this.validateCandidate(fixed.candidate);
    const reread = await akAgentResources(resourceCatalog, scopes, signal);
    requireValue(same23(reread, fixed.candidate.input.resources), "AkAgentSnapshotResourcesMismatch", "resources");
    entry.check();
    return fixed;
  }
  validateCandidate(candidate3) {
    return encodeValidatedAkAgentCandidate(candidate3, this.agentKind);
  }
  submitHandoff() {
    requireValue(false, "AkAgentSaveUnconfirmed", "safeDraftPayload/formalOwnIdentity");
  }
  prepareUpdateFromNativeBaseline() {
    requireValue(false, "AkAgentNativeBaselineUnconfirmed", "ownIdentity/independentCompleteRead");
  }
};
var NativeAgentAdapter = class extends AkAgentAdapter {
  constructor(connection3, logger) {
    super("AIAgent", connection3, logger);
  }
};
var NativeCopilotAdapter = class extends AkAgentAdapter {
  constructor(connection3, logger) {
    super("Copilot", connection3, logger);
  }
};

// dist/runtime/creation-host.js
function revision(result) {
  const value = result.revision ?? object(result.run, "run").revision;
  requireValue(typeof value === "number" && Number.isSafeInteger(value), "InvalidRevision", "revision");
  return value;
}
async function runCreationPlan(planId, release, host, execute2, signal) {
  const { connectionIdentity } = host.connection;
  const show = await execute2("plan show", { planId, connectionIdentity });
  requireValue(host.connection.connectionIdentity === connectionIdentity, "ReleaseConnectionMismatch", "connection");
  if (show.status !== "Approved")
    return show;
  return driveCreationPlan(planId, release, object(object(show.plan, "plan").execution, "execution"), execute2, host, {}, signal);
}
function creationExecution(release, host) {
  const plugin = release.host === "claude" ? release.capabilities.host === "claude-chat" ? "claude-chat" : "claude-code" : release.host;
  const direct2 = plugin === "codex" && typeof host?.read === "function" && typeof host.write === "function";
  return { plugin, mode: direct2 ? "direct" : "handoff", command: "plan execute", automaticReplay: false };
}
async function driveCreationPlan(planId, release, execution, execute2, host, options, signal) {
  const connectionIdentity = text(host?.connection.connectionIdentity ?? options.connectionIdentity, "connectionIdentity");
  const inventory = host?.availableHostTools ?? options.availableHostTools;
  requireValue(inventory === void 0 || Array.isArray(inventory) && inventory.every((name) => typeof name === "string"), "InvalidHostToolInventory", "availableHostTools");
  const tools = inventory ? new Set(inventory.map(logicalTool)) : void 0;
  const check2 = (tool2) => {
    signal?.throwIfAborted();
    const connection3 = host?.connection;
    if (connection3)
      requireValue(connection3.connectionIdentity === connectionIdentity && connection3.endpoint === release.endpoint && connection3.host === release.host && connection3.environment === release.environment, "ReleaseConnectionMismatch", "connection");
    if (tool2 && tools)
      requireValue(tools.has(tool2), "HostToolUnavailable", tool2);
  };
  async function timed(phase, name, run) {
    const start = performance.now();
    try {
      return await run();
    } finally {
      try {
        host?.timing?.({ planId, phase, name, durationMs: performance.now() - start });
      } catch {
      }
    }
  }
  const cli = (name, input2) => timed("local", name, () => execute2(name, input2));
  check2();
  const handoff2 = (kind2, calls, ref2) => ({
    status: "NeedsMcpCall",
    kind: kind2,
    calls,
    connector: release.connector,
    environment: release.environment,
    automaticReplay: false,
    next: { command: "plan execute", input: { planId, connectionIdentity, ref: ref2 }, requiredInput: "responses" }
  });
  let ref = options.ref;
  requireValue(ref === void 0 === (options.responses === void 0) && (!host || ref === void 0), "InvalidMcpContinuation", "ref/responses");
  const consume = (expected, ids) => {
    requireValue(ref === expected, "McpContinuationMismatch", "ref");
    const responses = exact(options.responses, ids, [], "responses");
    for (const id3 of ids)
      object(responses[id3], id3);
    ref = void 0;
    return responses;
  };
  const standard = execution.actionId === "BasicList/Create" && execution.standardList;
  const action = release.hostActions?.find((item) => item.id === execution.actionId);
  requireValue(action && (standard || action.path.handoff === "app store-submit-handoff"), "ObjectPlanExecutionUnavailable", "execution");
  const steps = standard ? object(standard, "standardList").steps : [];
  const accept = async (base2, revision2, dispatch, response2, durationMs) => {
    const accepted = await cli(standard ? "list accept-next" : action.path.accept, {
      ...base2,
      revision: revision2,
      action: dispatch,
      response: response2,
      ...standard && durationMs !== void 0 ? { hostDurationMs: durationMs } : {}
    });
    const stepKey = text(dispatch.stepKey, "stepKey");
    const saved = accepted.steps.find((step) => step.stepKey === stepKey && step.attempt === dispatch.attempt);
    if (saved?.state !== "Succeeded")
      return accepted;
    const formal = action.id === "AppRoot/Create" ? await cli("app store-confirmed-identity", { directory: base2.directory, identity: base2.identity, stepKey }) : void 0;
    const progress = {
      planId,
      stepKey,
      status: "Succeeded",
      target: structuredClone(object(dispatch.target, "target")),
      ...formal ? { applicationId: text(object(formal.formalIdentity, "identity").applicationId, "applicationId") } : {}
    };
    host?.progress?.(progress);
    return { ...await cli("plan next", { planId }), progress };
  };
  let state2;
  if (typeof ref === "string" && ref.startsWith("write/")) {
    const input2 = object(execution.input, "execution.input");
    const { directory: directory2, listPlan, appAllowedScopes } = input2;
    const identity2 = execution.identity;
    const store = await LocalStepStore.open({ directory: text(directory2, "directory"), publication: release });
    const run = await store.loadRun(identity2.runId);
    const pending = run.steps.map(currentAttempt).find((attempt) => attempt.state === "Submitting" && attempt.prepared?.objectPlanHash === planId && attempt.fileAction && ref === "write/" + attempt.fileAction.actionRef);
    requireValue(same23(run.identity, identity2) && pending?.fileAction, "McpContinuationMismatch", "ref");
    const response2 = consume("write/" + pending.fileAction.actionRef, ["write"]).write;
    state2 = await accept({ directory: directory2, identity: identity2, ...standard ? { listPlan } : { appAllowedScopes } }, run.revision, pending.fileAction, response2);
  } else {
    state2 = await cli("plan next", { planId });
    if (ref !== void 0)
      requireValue(standard && state2.next && object(state2.next, "next").calls, "McpContinuationMismatch", "ref");
  }
  while (state2.next) {
    check2();
    const next = object(state2.next, "next");
    const input2 = object(next.input, "next.input");
    if (next.command === "plan start") {
      state2 = await cli("plan start", input2);
      continue;
    }
    if (next.command === "plan prepare") {
      await cli("plan prepare", input2);
    } else if (standard && (next.command === "list initialize-children" || next.command === "plan prepare-list-next")) {
      const entries = Object.entries(object(next.calls, "calls"));
      const calls = entries.flatMap(([name, value]) => Array.isArray(value) ? value.map((call, i) => ({ ...call, id: name + "." + i })) : [{ ...object(value, name), id: name }]);
      for (const call of calls)
        check2(call.toolName);
      const readRef = "read/" + contentHash(asJson2({ planId, revision: state2.revision, command: next.command, calls }));
      if (!host && ref === void 0)
        return { ...handoff2("read", calls, readRef), ...state2.progress ? { progress: state2.progress } : {} };
      const results = host ? Object.fromEntries(await Promise.all(calls.map(async ({ id: id3, ...call }) => [id3, await timed("read", call.toolName, () => host.read(call))]))) : consume(readRef, calls.map((call) => call.id));
      if (next.command === "list initialize-children") {
        const [formId, viewId] = decodeBusinessIdAllocation(results.ids, 2);
        const result = await cli(next.command, { ...input2, listMetadata: results.metadata, listChildIdentities: { formId, viewId } });
        if (result.status !== "Ready")
          return result;
      } else {
        const key2 = next.stepKey === "default-form" ? "form" : next.stepKey === "default-view" ? "view" : String(next.stepKey);
        const reads = Object.fromEntries(entries.map(([name, value]) => [name, Array.isArray(value) ? value.map((_, i) => results[name + "." + i]) : results[name]]));
        if (key2 === "view")
          reads.views = [];
        await cli(next.command, { ...input2, listChildReads: { [key2]: reads } });
      }
    } else if (standard ? next.command === "list claim-next" : next.command === action.path.handoff) {
      const binding2 = standard ? release.hostActions?.find((item) => item.id === steps.find((step) => step.stepKey === state2.nextStepKey)?.actionId) : action;
      requireValue(binding2, "ObjectPlanExecutionUnavailable", "step");
      check2(binding2.toolName);
      const { directory: directory2, identity: identity2, appAllowedScopes } = input2;
      const base2 = standard ? input2 : { directory: directory2, identity: identity2, appAllowedScopes };
      const claim = await (async () => {
        if (standard)
          return cli("list claim-next", input2);
        const handoff3 = await cli("app store-submit-handoff", { ...input2, compactAppResult: true });
        return cli(action.path.claim, {
          ...base2,
          revision: revision(handoff3),
          action: handoff3.action,
          compactAppResult: true,
          ...inventory ? { availableHostTools: inventory } : {}
        });
      })();
      const call = object(claim.call, "call");
      const dispatch = object(claim.action, "action");
      check2(call.toolName);
      requireValue(binding2.toolName === call.toolName, "ObjectPlanOperationMismatch", "toolName");
      if (!host)
        return handoff2("write", [{ id: "write", toolName: call.toolName, arguments: call.arguments }], "write/" + text(dispatch.actionRef, "actionRef"));
      const start = performance.now();
      const response2 = await timed("write", call.toolName, () => host.write(structuredClone(call), structuredClone(dispatch)));
      state2 = await accept(base2, revision(claim), dispatch, response2, performance.now() - start);
      continue;
    } else
      return state2;
    state2 = await cli("plan next", { planId });
  }
  return state2;
}

// dist/runtime/cli-object-plan.js
import { isAbsolute as isAbsolute3, join as join11, relative as relative2, resolve as resolve7, sep as sep2 } from "node:path";

// dist/runtime/workflow-publication-store.js
import { randomUUID as randomUUID16 } from "node:crypto";
import { join as join10 } from "node:path";

// dist/runtime/workflow-host-authority.js
function checkWorkflowHostContract(host, release, identity2, toolName, contractHash, signal) {
  signal?.throwIfAborted();
  requireValue(same23(host.connection, connectionOf(identity2)), "WorkflowHostConnectionMismatch", "connection");
  requireValue(host.registeredContractHashes[toolName] && release.contractHashes.includes(contractHash), "WorkflowHostToolContractMismatch", "tool");
}
async function withWorkflowHostAction(host, release, action, execute2, signal) {
  const fixed = deepFreeze(structuredClone(action));
  const check2 = () => checkWorkflowHostContract(host, release, fixed.identity, fixed.registeredToolName, fixed.contractHash, signal);
  check2();
  let operation4;
  await host.withAuthorizedCall(fixed, (dispatch) => {
    check2();
    requireValue(!operation4 && typeof dispatch === "function", "WorkflowHostAuthorityRequired", "host");
    let dispatched = false;
    operation4 = execute2(async (transportSignal) => {
      check2();
      transportSignal?.throwIfAborted();
      requireValue(!dispatched, "WorkflowHostCallAlreadyDispatched", "host");
      dispatched = true;
      const raw2 = await dispatch(transportSignal);
      asJson2(raw2);
      return deepFreeze(structuredClone(raw2));
    });
    return operation4;
  }, signal);
  requireValue(operation4, "WorkflowHostAuthorityRequired", "host");
  return operation4;
}

// dist/runtime/workflow-publication-store.js
var WORKFLOW_PUBLISH_COMMAND = "workflow host-publish-definition";
var WORKFLOW_PUBLICATION_STATUS_COMMAND = "workflow host-publication-status";
var SCHEDULED_PUBLICATION_COMMANDS = {
  prepare: "scheduled publication-prepare",
  claim: "scheduled publication-claim",
  accept: "scheduled publication-accept",
  status: "scheduled publication-status"
};
var publishTool = registeredTool("appbuilder_component_publish");
var componentRead = registeredTool("appbuilder_component_get");
var bundleRead = registeredTool("appbuilder_list_object_get");
var WORKFLOW_PUBLICATION_CONTRACTS = deepFreeze({
  [publishTool]: WORKFLOW_LIFECYCLE_TOOLS[pinnedTool("appbuilder_component_publish")].declarationHash,
  [componentRead]: native_workflow_generated_default.tools[pinnedTool("appbuilder_component_get")].declarationHash,
  [bundleRead]: native_bundle_generated_default.tools[pinnedTool("appbuilder_list_object_get")].declarationHash
});
function workflowPublicationSource(request) {
  const input2 = request.candidate.input;
  requireValue(input2.objectKind === "Workflow" || input2.objectKind === "ListWorkflowBundle", "WorkflowPublicationSourceRequired", "request");
  return input2;
}
function nonNullFields(value) {
  return Object.fromEntries(Object.entries(object(value, "carrier")).filter(([, entry]) => entry !== null));
}
function matchesBaseline(request, response2, signal) {
  const input2 = workflowPublicationSource(request), target2 = input2.target, args = object(request.arguments, "save");
  const body = object(parseMcpBody(response2), "draft response"), data3 = object(body.Data, "draft");
  requireValue(body.Status === 0, "WorkflowPublicationBaselineUnconfirmed", "draft");
  const bundle = input2.objectKind === "ListWorkflowBundle";
  const native = bundle ? object(data3.WorkflowBundle, "WorkflowBundle") : data3;
  const submitted = bundle ? object(object(object(args.input, "input").Definition, "definition").WorkflowBundle, "WorkflowBundle") : object(args.detail, "detail");
  if (bundle) {
    exact(native, ["Workflow", "Mapping", "Triggers"], [], "WorkflowBundle");
    requireValue(same23(nonNullFields(native.Mapping), nonNullFields(submitted.Mapping)) && Array.isArray(native.Triggers) && Array.isArray(submitted.Triggers) && same23(native.Triggers.map(nonNullFields), submitted.Triggers.map(nonNullFields)), "WorkflowPublicationBundleChanged", "mapping/triggers");
  }
  const carrier = bundle ? object(native.Workflow, "Workflow") : native;
  const saved = bundle ? object(submitted.Workflow, "saved workflow") : submitted;
  const raw2 = Object.fromEntries(Object.entries(carrier).map(([name, value]) => [name, asJson2(value)]));
  const current = input2.objectKind === "Workflow" && input2.target.workflowType === 2 ? nonNullFields(readNativeApprovalBaseline(raw2, input2.target, input2.publication, signal).normalized) : nonNullFields(raw2);
  const workflowType = input2.objectKind === "ListWorkflowBundle" ? 1 : input2.target.workflowType;
  const listId = input2.objectKind === "ListWorkflowBundle" ? input2.target.listId : "0";
  const draftEdit = input2.objectKind === "Workflow" ? input2.preparation.kind === "ApprovalDraftEdit" || input2.preparation.kind === "ScheduledDraftEdit" : input2.preparation.kind === "DefinitionEdit";
  requireValue(String(current.AppID) === String(target2.appId) && String(current.WorkflowType) === String(workflowType) && current.ProcModelID === target2.workflowId && current.Key === target2.key && current.ListID === listId && (draftEdit || current.Deployed === false && String(current.Status) === "0" && current.DeployedDefID === "0"), "WorkflowPublicationBaselineTargetMismatch", "carrier");
  const expected = { ...nonNullFields(saved), ListID: listId };
  if (workflowType === 3 && draftEdit) {
    requireValue(response2.isError !== true && current.Deployed === false && saved.Deployed === false && same23(JSON.parse(readWorkflowResource(text(current.DefResource, "DefResource"), signal).text), JSON.parse(readWorkflowResource(text(saved.DefResource, "DefResource"), signal).text)) && same23(JSON.parse(text(current.Settings, "Settings")), JSON.parse(text(saved.Settings, "Settings"))), "WorkflowPublicationDraftChanged", "definition");
    current.DefResource = saved.DefResource;
    current.Settings = saved.Settings;
    expected.AppID = target2.appId;
    expected.WorkflowType = 3;
  }
  if (bundle && draftEdit && current.DefResource !== saved.DefResource) {
    const decoded = structuredClone(decodeListWorkflowDefinition(text(current.DefResource, "DefResource"), signal).definition);
    if (decoded.listInfo != null)
      requireValue(object(decoded.listInfo, "listInfo").ListID === listId, "WorkflowPublicationDraftChanged", "listInfo");
    delete decoded.listInfo;
    delete decoded.listFields;
    requireValue(same23(decoded, decodeListWorkflowDefinition(text(saved.DefResource, "DefResource"), signal).definition), "WorkflowPublicationDraftChanged", "definition");
    current.DefResource = saved.DefResource;
  }
  const normalized = { ...current, AppID: target2.appId, WorkflowType: workflowType, Status: draftEdit ? current.Status : 0, Deployed: false };
  requireValue(same23(normalized, expected), "WorkflowPublicationDraftChanged", "carrier");
  return contentHash(asJson2(data3));
}
async function verifyWorkflowPublicationBaseline(host, release, identity2, request, use, signal) {
  const scopedHost = host;
  requireValue(typeof scopedHost.withCurrentWorkflowDraft === "function" || typeof scopedHost.readWorkflowDraft === "function", "WorkflowPublicationDraftReadRequired", "host");
  const input2 = workflowPublicationSource(request), target2 = input2.target;
  const key2 = { applicationId: target2.applicationId, workflowId: target2.workflowId, key: target2.key };
  const registeredToolName = input2.objectKind === "ListWorkflowBundle" ? bundleRead : componentRead;
  const args = input2.objectKind === "ListWorkflowBundle" ? { applicationId: key2.applicationId, listId: input2.target.listId, objectId: input2.target.objectId, kind: "WorkflowBundle" } : { applicationId: key2.applicationId, componentId: key2.workflowId, componentType: input2.target.workflowType === 2 ? "ApprovalForm" : "ScheduleForm" };
  const read3 = deepFreeze({
    identity: identity2,
    target: key2,
    savedRequestHash: request.requestHash,
    registeredToolName,
    contractHash: WORKFLOW_PUBLICATION_CONTRACTS[registeredToolName],
    arguments: asJson2(args)
  });
  const check2 = () => checkWorkflowHostContract(host, release, identity2, registeredToolName, read3.contractHash, signal);
  check2();
  let consumed = false;
  let operation4;
  const useRead = (response2) => {
    requireValue(!consumed, "WorkflowPublicationReadAlreadyUsed", "draft");
    consumed = true;
    check2();
    operation4 = use(matchesBaseline(request, response2, signal));
    return operation4;
  };
  if (scopedHost.withCurrentWorkflowDraft)
    await scopedHost.withCurrentWorkflowDraft(read3, useRead, signal);
  else
    await useRead(await scopedHost.readWorkflowDraft(read3, signal));
  requireValue(operation4, "WorkflowPublicationBaselineUnconfirmed", "host");
  return operation4;
}
function claimPath(store, identity2, target2, prefix2 = "workflow-publication") {
  return join10(store.directory, `${prefix2}-${contentHash(asJson2({
    environment: identity2.environment,
    endpoint: identity2.endpoint,
    applicationId: target2.applicationId,
    workflowId: target2.workflowId
  }))}.json`);
}
async function loadClaim(path2) {
  try {
    const envelope = exact(JSON.parse(await readPrivate(path2)), ["record", "recordHash"], [], "workflow publication");
    requireValue(envelope.recordHash === contentHash(asJson2(envelope.record)), "WorkflowPublicationRecordMismatch", "record");
    return envelope.record;
  } catch (error2) {
    if (errorCode(error2) === "ENOENT")
      return null;
    throw error2;
  }
}
async function ensureNoWorkflowPublicationClaim(store, identity2, target2) {
  requireValue(!await loadClaim(claimPath(store, identity2, target2)), "WorkflowPublicationAlreadyClaimed", "target");
  requireValue(!(await scheduledPublicationHistory(store, identity2, target2)).some(scheduledPublicationUnresolved), "WorkflowPublicationAlreadyClaimed", "target");
}
function observe(response2, resourceId) {
  try {
    requireValue(response2.isError !== true, "WorkflowPublicationResponseError", "response");
    const body = exact(parseMcpBody(response2), ["Status", "ResourceId"], ["Code", "Message"], "receipt");
    if (body.ResourceId === resourceId && (body.Status === "Published" || body.Status === "Failed") && [body.Code, body.Message].every((value) => value === void 0 || value === null || typeof value === "string"))
      return { status: body.Status, resourceId, responseHash: contentHash(asJson2(response2)) };
  } catch {
    return { status: "Unknown", reason: "UnconfirmedResponse" };
  }
  return { status: "Unknown", reason: "UnconfirmedResponse" };
}
function scheduledPublicationRequest(identity2, target2) {
  checkIdentity(identity2);
  requireValue(matchesMcpEndpoint(identity2) && isNativeHost(identity2.host), "ScheduledPublicationHostMismatch", "identity");
  exact(target2, ["applicationId", "workflowId", "key"], ["listId"], "target");
  if (target2.listId !== void 0)
    int64(target2.listId, "target.listId");
  const args = { applicationId: int64(target2.applicationId), kind: "Workflow", resourceId: int64(target2.workflowId) };
  text(target2.key, "target.key");
  const descriptor = deepFreeze({
    identity: identity2,
    target: target2,
    registeredToolName: publishTool,
    contractHash: WORKFLOW_PUBLICATION_CONTRACTS[publishTool],
    arguments: args,
    policy: target2.listId === void 0 ? "PublishCurrentSavedSchedule" : "PublishCurrentSavedListWorkflow"
  });
  return deepFreeze({ ...descriptor, requestHash: contentHash(asJson2(descriptor)) });
}
var scheduledClaimPath = (store, identity2, target2) => claimPath(store, identity2, target2, "scheduled-publication");
function scheduledPublicationUnresolved(record4) {
  return !!record4.actionRef && (!record4.observation || record4.observation.status === "Unknown");
}
async function scheduledPublicationHistory(store, identity2, target2) {
  const path2 = scheduledClaimPath(store, identity2, target2);
  try {
    const envelope = exact(JSON.parse(await readPrivate(path2)), ["history", "historyHash"], [], "publication history");
    requireValue(Array.isArray(envelope.history) && envelope.historyHash === contentHash(asJson2(envelope.history)), "ScheduledPublicationRecordMismatch", "history");
    const history = envelope.history;
    for (const { request } of history) {
      requireValue(scheduledClaimPath(store, request.identity, request.target) === path2 && same23(request, scheduledPublicationRequest(request.identity, request.target)), "ScheduledPublicationRecordMismatch", "request");
    }
    return history;
  } catch (error2) {
    if (errorCode(error2) === "ENOENT")
      return [];
    throw error2;
  }
}
var ScheduledWorkflowPublicationStore = class {
  store;
  writer;
  constructor(store) {
    this.store = store;
    this.writer = new LocalWriter(store.directory);
  }
  find(history, request) {
    const record4 = history.find((item) => item.request.identity.runId === request.identity.runId);
    requireValue(!record4 || same23(record4.request, request), "ScheduledPublicationRecordMismatch", "record");
    return record4;
  }
  async put(request, history) {
    await atomicReplace(scheduledClaimPath(this.store, request.identity, request.target), JSON.stringify({ history, historyHash: contentHash(asJson2(history)) }));
  }
  async checkRun(request, forDispatch) {
    const run = await this.store.loadRun(request.identity.runId);
    requireValue(same23(run.identity, request.identity) && (!forDispatch || !run.cancelled) && run.steps.some(({ definition }) => "applicationId" in definition.target && definition.target.applicationId === request.target.applicationId), "ScheduledPublicationRunMismatch", "run");
  }
  async prepare(identity2, target2, read3, signal) {
    const request = scheduledPublicationRequest(identity2, target2);
    exact(read3, ["toolName", "arguments", "response"], target2.listId ? ["bundleReadback"] : ["componentReadback"], "read");
    requireValue(read3.toolName === "appbuilder_workflow_metadata_get" && same23(read3.arguments, { applicationId: target2.applicationId, key: target2.key }), "ScheduledPublicationReadMismatch", "read");
    const data3 = object(parseMcpBody(read3.response), "workflow metadata");
    if (!target2.listId) {
      const run = await this.store.loadRun(identity2.runId);
      for (const step of run.steps) {
        const attempt = currentAttempt(step), source2 = attempt.prepared?.request;
        const input2 = source2?.candidate.input;
        if (!source2 || input2?.objectKind !== "Workflow" || input2.preparation.kind !== "ScheduledDraftEdit" || input2.target.workflowId !== target2.workflowId)
          continue;
        const saved = await this.store.confirmedSubmission(identity2.runId, step.definition.stepKey, attempt.attempt);
        requireValue(saved?.requestHash === source2.requestHash && input2.target.applicationId === target2.applicationId && input2.target.key === target2.key, "WorkflowPublicationSaveUnconfirmed", "source");
        requireValue(read3.componentReadback, "WorkflowPublicationDraftReadRequired", "componentReadback");
        matchesBaseline(source2, read3.componentReadback, signal);
      }
    }
    if (target2.listId) {
      const run = await this.store.loadRun(identity2.runId);
      for (const step of run.steps) {
        const source2 = currentAttempt(step).prepared?.request;
        const input2 = source2?.candidate.input;
        if (!source2 || input2?.objectKind !== "ListWorkflowBundle" || input2.preparation.kind !== "DefinitionEdit" || input2.target.workflowId !== target2.workflowId)
          continue;
        const submission = await this.store.confirmedSubmission(identity2.runId, step.definition.stepKey, currentAttempt(step).attempt);
        requireValue(submission?.requestHash === source2.requestHash && input2.target.listId === target2.listId && input2.target.applicationId === target2.applicationId && input2.target.key === target2.key, "WorkflowPublicationSaveUnconfirmed", "source");
        requireValue(read3.bundleReadback, "WorkflowPublicationDraftReadRequired", "bundleReadback");
        matchesBaseline(source2, read3.bundleReadback, signal);
      }
    }
    requireValue(data3.ListSetId === target2.applicationId && data3.Key === target2.key && read3.response.isError !== true && data3.ProcessModelId === target2.workflowId && (target2.listId === void 0 ? data3.WorkflowType === 3 : data3.WorkflowType === 1 && data3.ListId === target2.listId), "ScheduledPublicationTargetMismatch", "target");
    await this.writer.withWriter(async () => {
      await this.checkRun(request, true);
      const history = await scheduledPublicationHistory(this.store, identity2, target2), existing = this.find(history, request);
      requireValue(!existing?.actionRef, "ScheduledPublicationAlreadyClaimed", "run");
      signal?.throwIfAborted();
      if (!existing)
        await this.put(request, [...history, { request }]);
    });
    return request;
  }
  async claim(identity2, target2, approvedRequestHash, signal) {
    const request = scheduledPublicationRequest(identity2, target2);
    requireValue(sha256(approvedRequestHash) === request.requestHash, "ScheduledPublicationApprovalRequired", "approval");
    return this.writer.withWriter(async () => {
      await this.checkRun(request, true);
      const history = await scheduledPublicationHistory(this.store, identity2, target2), record4 = this.find(history, request);
      requireValue(record4 && !record4.actionRef, "ScheduledPublicationNotClaimable", "run");
      const legacy = await loadClaim(claimPath(this.store, identity2, target2));
      requireValue(!history.some(scheduledPublicationUnresolved) && legacy?.observation.status !== "Unknown", "ScheduledPublicationUnresolved", "target");
      signal?.throwIfAborted();
      const claim = { request, actionRef: randomUUID16() };
      await this.put(request, history.map((item) => item === record4 ? claim : item));
      return deepFreeze(claim);
    });
  }
  async accept(identity2, target2, actionRef, requestHash, response2) {
    const request = scheduledPublicationRequest(identity2, target2);
    return this.writer.withWriter(async () => {
      await this.checkRun(request, false);
      const history = await scheduledPublicationHistory(this.store, identity2, target2), record4 = this.find(history, request);
      requireValue(record4 && record4.actionRef === text(actionRef, "actionRef") && request.requestHash === sha256(requestHash) && !record4.observation, "ScheduledPublicationClaimMismatch", "claim");
      const observation = observe(response2, target2.workflowId);
      await this.put(request, history.map((item) => item === record4 ? { ...record4, observation } : item));
      return observation;
    });
  }
  async nextForCreatedListWorkflow(identity2, target2, mappingId) {
    return this.nextForWorkflow(identity2, target2, mappingId);
  }
  async nextForWorkflow(identity2, target2, mappingId) {
    const publication2 = await this.status(identity2, target2);
    const schedule2 = target2.listId === void 0;
    const input2 = { identity: identity2, directory: this.store.directory, [schedule2 ? "scheduledPublicationTarget" : "listPublicationTarget"]: target2 };
    if (publication2.status === "NotPrepared")
      return { publication: publication2, status: "AwaitingPublicationRead", next: {
        command: schedule2 ? "scheduled publication-prepare" : "bundle publication-prepare",
        input: input2,
        requiredInput: schedule2 ? "scheduledPublicationRead" : "listPublicationRead",
        calls: [
          { toolName: "appbuilder_workflow_metadata_get", arguments: { applicationId: target2.applicationId, key: target2.key } },
          ...schedule2 ? [{ toolName: "appbuilder_component_get", arguments: {
            applicationId: target2.applicationId,
            componentId: target2.workflowId,
            componentType: "ScheduleForm"
          } }] : [],
          ...mappingId ? [{ toolName: "appbuilder_list_object_get", arguments: {
            applicationId: target2.applicationId,
            listId: target2.listId,
            kind: "WorkflowBundle",
            objectId: mappingId
          } }] : []
        ]
      } };
    if (publication2.status === "Prepared")
      return { publication: publication2, status: "AwaitingPublication", next: {
        command: schedule2 ? "scheduled publication-claim" : "bundle publication-claim",
        input: { ...input2, approvedRequestHash: scheduledPublicationRequest(identity2, target2).requestHash }
      } };
    return { publication: publication2, status: publication2.status === "Published" ? "ReceiptsConfirmed" : publication2.status, next: null };
  }
  async status(identity2, target2) {
    const request = scheduledPublicationRequest(identity2, target2);
    await this.checkRun(request, false);
    const record4 = this.find(await scheduledPublicationHistory(this.store, identity2, target2), request);
    return record4?.observation ?? { status: record4?.actionRef ? "Unknown" : record4 ? "Prepared" : "NotPrepared" };
  }
};
async function recordWorkflowPublication(store, target2, action, dispatch, requireCurrent, signal) {
  const { identity: identity2, baselineHash } = action;
  requireValue(baselineHash && action.actionRef, "WorkflowPublicationClaimMismatch", "action");
  const path2 = claimPath(store, identity2, target2), writer = new LocalWriter(store.directory);
  const put = (record5) => atomicReplace(path2, JSON.stringify({ record: record5, recordHash: contentHash(asJson2(record5)) }));
  const claimed = { action, baselineHash, observation: { status: "Unknown", reason: "ClaimedWithoutReceipt" } };
  await writer.withWriter(async () => {
    await requireCurrent();
    await ensureNoWorkflowPublicationClaim(store, identity2, target2);
    signal?.throwIfAborted();
    await put(claimed);
  });
  let response2;
  let observation;
  try {
    await requireCurrent();
    response2 = await dispatch();
    observation = observe(response2, target2.workflowId);
  } catch {
    response2 = { isError: true };
    observation = { status: "Unknown", reason: "TransportInterrupted" };
  }
  const record4 = { action, baselineHash, observation };
  await writer.withWriter(async () => {
    requireValue(same23(await loadClaim(path2), claimed), "WorkflowPublicationRecordMismatch", "record");
    await put(record4);
  });
  return { record: deepFreeze(record4), response: response2 };
}
var WorkflowPublicationStore = class {
  release;
  host;
  #identity;
  constructor(identity2, release, host) {
    this.release = release;
    this.host = host;
    checkIdentity(identity2);
    this.#identity = deepFreeze(structuredClone(identity2));
  }
  async status(store, revision2, stepKey, attempt, signal) {
    assertCliRelease(this.release, WORKFLOW_PUBLICATION_STATUS_COMMAND, { identity: this.#identity });
    const request = await store.restoreFixedRequest(this.#identity, revision2, stepKey, attempt, signal);
    const record4 = await loadClaim(claimPath(store, this.#identity, workflowPublicationSource(request).target));
    if (!record4 || !same23(record4.action.identity, this.#identity) || !same23(record4.action.source, { stepKey, attempt, requestHash: request.requestHash }))
      return null;
    return deepFreeze(record4);
  }
  async publish(store, revision2, stepKey, attempt, signal) {
    assertCliRelease(this.release, WORKFLOW_PUBLISH_COMMAND, { identity: this.#identity });
    const host = this.host;
    requireValue(host && matchesMcpEndpoint(this.#identity), "WorkflowPublicationHostRequired", "host");
    const requireRun = async () => {
      const run = await store.loadRun(this.#identity.runId);
      requireValue(same23(run.identity, this.#identity) && run.revision === revision2 && !run.cancelled && !run.workflowLifecycle, "WorkflowPublicationRunMismatch", "run");
    };
    await requireRun();
    const request = await store.restoreFixedRequest(this.#identity, revision2, stepKey, attempt, signal);
    const input2 = workflowPublicationSource(request);
    requireValue(same23(input2.publication, captureAppPluginPublication(this.release)), "WorkflowPublicationReleaseMismatch", "release");
    const submission = await store.confirmedSubmission(this.#identity.runId, stepKey, attempt);
    const objectId = input2.objectKind === "ListWorkflowBundle" ? input2.target.objectId : input2.target.workflowId;
    requireValue(submission?.requestHash === request.requestHash && same23(submission.identity, this.#identity) && same23(submission.confirmedIds, [objectId]), "WorkflowPublicationSaveUnconfirmed", "source");
    const target2 = input2.target, identity2 = this.#identity;
    const resourceId = int64(target2.workflowId);
    await ensureNoWorkflowPublicationClaim(store, identity2, target2);
    return verifyWorkflowPublicationBaseline(host, this.release, identity2, request, async (baselineHash) => {
      const descriptor = {
        identity: identity2,
        operation: "PublishDefinition",
        registeredToolName: publishTool,
        contractHash: WORKFLOW_PUBLICATION_CONTRACTS[publishTool],
        arguments: { applicationId: target2.applicationId, kind: "Workflow", resourceId },
        source: { stepKey, attempt, requestHash: request.requestHash },
        actionRef: randomUUID16(),
        baselineHash
      };
      const action = deepFreeze({ ...descriptor, requestHash: contentHash(asJson2(descriptor)) });
      return withWorkflowHostAction(host, this.release, action, async (dispatch) => {
        const result = await recordWorkflowPublication(store, target2, action, () => dispatch(signal), requireRun, signal);
        return result.record;
      }, signal);
    }, signal);
  }
};
export { resolve7, join11, relative2, sep2, isAbsolute3, creationExecution, driveCreationPlan, ScheduledWorkflowPublicationStore, NativeDataReportAdapter, NativeDashboardAdapter, captureDashboardCatalogEntry, dashboardPageResources, dashboardScopes, NativeAgentAdapter, NativeCopilotAdapter, captureAkAgentCatalogEntry, akAgentResources, akAgentScopes, withWorkflowHostAction, recordWorkflowPublication, verifyWorkflowPublicationBaseline, ensureNoWorkflowPublicationClaim, projectDashboardTableSource, projectDataReportGraphSource, formReportResources, projectFormReportSource, isAkAgentSourceException, isExpectedAkAgentSourceServiceFailure, createCompleteAkAgentDraft, AkAgentSourceServiceError, initializeCompleteAkAgentWorkflowSource, initializeCompleteAkAgentSelectedSource, initializeCompleteAkAgentListSource, normalizeNotificationSenderCheckpoint, normalizeNotificationSenderTask, currentDocumentSnapshotSource, NativeDocumentLibraryAdapter, formReportScopes, validateFixedFormReportResources, offlineFormReportSource, analyzeFormReportSaveResponse, NativeFormReportAdapter, realSourceFormReportScopes, realSourceFormReportResources, formReportDraftResources, formReportStatusRepairResources, RealSourceFormReportAdapter, NativeFormReportStoreAdapter, validateFixedDataReportResources, projectDataReportSource, inspectDataReportGraphSource, offlineDataReportSource, analyzeDataReportSaveResponse, DashboardResourceScopeDenied, validateFixedDashboardResources, dashboardResources, analyzeDashboardSaveResponse, analyzeAkAgentSaveResponse, runCreationPlan, WORKFLOW_PUBLISH_COMMAND, WORKFLOW_PUBLICATION_STATUS_COMMAND, SCHEDULED_PUBLICATION_COMMANDS, WorkflowPublicationStore };
