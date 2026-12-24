#!/usr/bin/env node
import {
  AppCoordinator,
  ComponentPermissionStoreAdapter,
  DATA_REPORT_PUBLICATION_CONTRACTS,
  DashboardResourceScopeDenied,
  DataReportPublicationStore,
  ExecutionObservation,
  FileScopedReportSaveStore,
  FormReportParentStatusError,
  ListCoordinator,
  LocalResourceCatalog,
  LocalStepStore,
  NativeAgentAdapter,
  NativeAgentRunStore,
  NativeAgentStoreAdapter,
  NativeAppAdapter,
  NativeAppStoreAdapter,
  NativeBasicListAdapter,
  NativeBusinessComponentExecutor,
  NativeBusinessComponentStore,
  NativeCopilotAdapter,
  NativeCopilotStoreAdapter,
  NativeDashboardAdapter,
  NativeDashboardStoreAdapter,
  NativeDataReportAdapter,
  NativeDataReportStoreAdapter,
  NativeDocumentLibraryAdapter,
  NativeFieldsAdapter,
  NativeFormAdapter,
  NativeFormReportAdapter,
  NativeFormReportStoreAdapter,
  NativeListWorkflowStoreAdapter,
  NativeListWriteJournal,
  NativeNotificationAdapter,
  NativePublicFormAdapter,
  NativeScheduledWorkflowAdapter,
  NativeScheduledWorkflowStoreAdapter,
  NativeViewAdapter,
  NativeWorkflowAdapter,
  NativeWorkflowBundleAdapter,
  NativeWorkflowDraftEditStoreAdapter,
  NativeWorkflowStoreAdapter,
  NotificationBaselineReader,
  OBJECT_PLAN_COMMAND_INPUTS,
  PublicFormBaselineReader,
  RealSourceFormReportAdapter,
  SCHEDULED_PUBLICATION_COMMANDS,
  SCOPED_REPORT_READ_CONTRACTS,
  SERVICE_PORTAL_COMMANDS,
  SERVICE_PORTAL_COMMAND_INPUTS,
  ScheduledWorkflowPublicationStore,
  ScopedReportPreparation,
  ScopedReportSaveCoordinator,
  ServicePortalCliAdapter,
  WORKFLOW_LIFECYCLE_HOST_COMMAND,
  WORKFLOW_PUBLICATION_STATUS_COMMAND,
  WORKFLOW_PUBLISH_COMMAND,
  WORKFLOW_SAVE_HOST_COMMAND,
  WorkflowHostExecutor,
  WorkflowPublicationStore,
  acceptNextListWrite,
  asJson,
  assertCliRelease,
  bindCopilotDeploymentAccess,
  buildBuilderInstructionProfile,
  canonicalLocalPath,
  captureAppPluginPublication,
  checkCopilotDeploymentBinding,
  checkIdentity,
  checkPlannedUpdate,
  checkScopedBusinessAction,
  claimNextListWrite,
  cliObjectPlanPublication,
  cliReleaseRoot,
  cliReleaseStatus,
  cliRunDirectory,
  compareNativeComponentPermissionReadback,
  composeDashboardLayout,
  composeForm,
  connectionOf,
  contentHash,
  createResourceSnapshot,
  createRuntimeLogger,
  createSnapshotCustomCodeCompiler,
  creationExecution,
  currentAttempt,
  currentCliResourceCatalog,
  currentCliResourceSnapshot,
  currentCliResourceSource,
  currentCopilotDeploymentTool,
  currentDocumentSnapshotSource,
  decodeListChildDraftReceipt,
  decodeListWorkflowDefinition,
  decodeNativeListMaintenanceReceipt,
  decodeNotificationDelete,
  decodeSampleRecordsReceipt,
  diagnosticLogs,
  diagnosticRun,
  diagnosticStatus,
  dispatchAppChatDirectRoute,
  editPublicForm,
  evaluateCurrentWorkflowFormula,
  evaluateStandaloneWorkflowExpression,
  executeObjectPlanCommand,
  exportDiagnostics,
  fixedAppEngineScope,
  initializeCurrentWorkflowDefinition,
  inspectDataReportGraphSource,
  isAtomicNativeConnection,
  isDashboardFieldPath,
  isNewResourcePreparation,
  listCreateContinuation,
  listRunPreparationUpgrade,
  loadCliRelease,
  managedUpdate,
  managedUpdateInputs,
  native_agent_copilot_generated_default,
  notificationAuthorityFromPublication,
  observeScopedBusinessComponentResponse,
  observeScopedReportSaveResponse,
  openCurrentResourceAuthority,
  portalConnectionHash,
  portalExecutionScopeHash,
  portalInfoRead,
  portalRequestHash,
  portalSectionRead,
  portalSummaryRead,
  preflightListFields,
  prepareBusinessComponentPublishAfterSave,
  prepareCurrentDataReportGraph,
  prepareCurrentDataReportGraphSave,
  prepareExistingListChildDraft,
  prepareListSampleRecords,
  prepareNativeComponentPermissions,
  prepareNativeListMaintenance,
  prepareNotificationDelete,
  prepareScopedAkAgentSave,
  prepareScopedBusinessComponentPublish,
  prepareScopedCopilotDeployment,
  prepareScopedCustomServiceSave,
  prepareScopedKnowledgeSave,
  prepareStandardListChild,
  previewPortalMenuAccess,
  publishedListCreatePreflight,
  readBuilderControlSchemaBehavior,
  readCompleteWorkflowExpressionResources,
  readCompleteWorkflowResources,
  readWorkflowResource,
  reconcileListDefault,
  reconcileListFields,
  requireListTarget,
  resolveCopilotDeploymentBinding,
  runControlStyles,
  runCreationPlan,
  same,
  schemaValidationDiagnostic,
  validatePublishedCustomCode,
  verifyCliPreparationResources,
  verifyListCreate,
  workflowDraftMcpAccess,
  workflowLifecycleSummary
} from "../shared/chunk-3DYTH6TW.js";
import "../shared/chunk-ON72RV53.js";
import {
  ClaudeCodeHostAdapter,
  CodexHostAdapter,
  NativeFileHostAdapter,
  akAgentDefinitionFromCarrier,
  decodeAkAgentCarrier,
  decodeBusinessIdAllocation,
  parseMcpBody,
  readBusinessComponentContract,
  readBusinessComponentDetail
} from "../shared/chunk-G5ZCGIWK.js";
import {
  FormMutationError,
  WorkflowGraphValidationError,
  prepareLocalApprovalWorkflow,
  validateHostModelOptions
} from "../shared/chunk-5XPLCNUS.js";
import "../shared/chunk-WLF32XHV.js";
import "../shared/chunk-DNVN4P64.js";
import {
  ListFieldFormulaError
} from "../shared/chunk-VKHKTO7P.js";
import {
  NativeJsonElement
} from "../shared/chunk-U33APPC5.js";
import {
  assertAkAgentSecretFree,
  isNativeHost,
  logicalTool,
  matchesMcpEndpoint,
  product,
  registeredTool
} from "../shared/chunk-WUI4AJ6C.js";
import "../shared/chunk-UOAHM7F3.js";
import "../shared/chunk-DPIXWNGD.js";
import "../shared/chunk-2D4OKYKS.js";
import "../shared/chunk-LRE6GGZ5.js";
import {
  ProtocolError,
  assertJson,
  canonicalJson,
  deepFreeze,
  exact,
  int64,
  object,
  requireValue,
  sha256,
  text
} from "../shared/chunk-XFH4Z5FT.js";

// dist/cli/main.js
import { readFile } from "node:fs/promises";
import { join as join4, relative, resolve as resolve2 } from "node:path";
import { randomUUID as randomUUID3 } from "node:crypto";
import { pathToFileURL, fileURLToPath } from "node:url";

// dist/cli/workflow-diagnostic.js
function workflowFormDiagnostic(command, error) {
  if (command === "plan prepare" && error instanceof ProtocolError) {
    if (error.code === "UnknownField" && /^definition\.[a-zA-Z]\w{0,48}$/.test(error.path))
      return { field: error.path, reason: "Unsupported workflow definition field." };
    if (error.code === "workflow_variable_invalid") {
      const issue = /^(\/(?:basic|listref|filter|tempVars)(?:\/(?:\d+|value|type|id|name|fields))*) \[[^\]]*\] (\w+):/.exec(error.path);
      return { field: "variables" + (issue?.[1] ?? ""), reason: "Variable schema validation failed" + (issue ? " (" + issue[2] + ")" : "") + "." };
    }
    if (error instanceof WorkflowGraphValidationError) {
      const first = error.details[0];
      return {
        field: first && /^\/childshapes(?:\/[\w-]+)*$/.test(first.path) ? first.path : "/childshapes",
        reason: first?.hint.includes("taskOutcome") ? "Invalid task outcome expression or route." : error.summary
      };
    }
  }
  if (command === "workflow initialize-definition" && error instanceof ProtocolError && error.code === "workflow_initialization_invalid" && ["workflow.key", "workflow.name", "workflow.description", "workflow.workflowType"].includes(error.path))
    return { reason: `Invalid ${error.path}` };
  if (command !== "workflow prepare" || !(error instanceof ProtocolError) || !["workflow_form_build_failed", "WorkflowFormConstructionFailed"].includes(error.code))
    return void 0;
  if (error.path === "Control type 'datepicker' must include requirement when it uses a dedicated control Agent or requests properties outside its control Schema.")
    return { reason: error.path };
  return void 0;
}

// dist/cli/business-components.js
var BUSINESS_COMPONENT_COMMANDS = Object.freeze({
  prepareDefinition: "business-component prepare-definition",
  hostSaveArtifact: "business-component host-save-agent-artifact",
  preparePublish: "business-component prepare-publish",
  reconcileSave: "business-component reconcile-save",
  prepareDeploymentDisabled: "business-component prepare-deployment-disabled",
  prepareDeploymentAccess: "business-component prepare-deployment-access",
  prepareDeploymentEnable: "business-component prepare-deployment-enable",
  claim: "business-component claim",
  accept: "business-component accept",
  status: "business-component status"
});
var BUSINESS_COMPONENT_COMMAND_INPUTS = Object.freeze({
  [BUSINESS_COMPONENT_COMMANDS.hostSaveArtifact]: ["identity", "scope", "stepKey", "attempt", "revision", "agentArtifactIntent", "agentArtifactTemplate"],
  [BUSINESS_COMPONENT_COMMANDS.prepareDefinition]: [
    "identity",
    "scope",
    "stepKey",
    "attempt",
    "revision",
    "componentType",
    "operation",
    "resourceId",
    "contractResponse",
    "allocationResponse",
    "baselineResponse",
    "allowedScopes",
    "definitionInput"
  ],
  [BUSINESS_COMPONENT_COMMANDS.preparePublish]: ["identity", "scope", "stepKey", "attempt", "componentType", "resourceId", "baselineResponse", "afterSave"],
  [BUSINESS_COMPONENT_COMMANDS.reconcileSave]: ["identity", "stepKey", "requestHash", "freshBaselineResponse"],
  [BUSINESS_COMPONENT_COMMANDS.prepareDeploymentDisabled]: ["identity", "scope", "stepKey", "attempt", "resourceId", "target", "sourceRead", "availableHostTools"],
  [BUSINESS_COMPONENT_COMMANDS.prepareDeploymentAccess]: [
    "identity",
    "scope",
    "stepKey",
    "attempt",
    "resourceId",
    "target",
    "disabledAction",
    "disabledResponse",
    "permissionInput",
    "sourceRead"
  ],
  [BUSINESS_COMPONENT_COMMANDS.prepareDeploymentEnable]: [
    "identity",
    "scope",
    "stepKey",
    "attempt",
    "resourceId",
    "target",
    "disabledAction",
    "disabledResponse",
    "accessAction",
    "accessReadback",
    "preserveAccess",
    "permissionPreparation",
    "sourceRead",
    "availableHostTools"
  ],
  [BUSINESS_COMPONENT_COMMANDS.claim]: ["identity", "stepKey", "requestHash", "freshBaselineResponse", "freshModelContractResponse", "availableHostTools"],
  [BUSINESS_COMPONENT_COMMANDS.accept]: ["identity", "stepKey", "requestHash", "response"],
  [BUSINESS_COMPONENT_COMMANDS.status]: ["identity", "stepKey", "requestHash"]
});
var copilotDeploymentWireHash = contentHash({
  toolName: currentCopilotDeploymentTool,
  required: {
    sourceApplicationId: "int64-string",
    sourceCopilotId: "int64-string",
    targetApplicationId: "int64-string",
    status: ["Disabled", "Enabled"]
  },
  optional: { deploymentId: "int64-string" }
});
function deploymentToolInventory(value) {
  if (value === void 0)
    return void 0;
  requireValue(Array.isArray(value) && value.every((name) => typeof name === "string" && name.length > 0), "InvalidHostToolInventory", "availableHostTools");
  return new Set(value.map(logicalTool));
}
function need(value, key) {
  requireValue(value !== void 0 && value !== null, "MissingInput", key);
  return value;
}
function response(value, key) {
  return object(value, key);
}
function context(input, catalog) {
  const run = object(input.identity, "identity");
  const scope = object(input.scope, "scope");
  return {
    run,
    scope,
    actionKey: String(input.stepKey),
    attempt: Number(input.attempt),
    catalog,
    allowedScopes: Array.isArray(input.allowedScopes) ? input.allowedScopes : []
  };
}
function scopedRead(ctx, kind, id, raw) {
  return deepFreeze({ run: ctx.run, arguments: { applicationId: ctx.scope.applicationId, componentType: kind, componentId: int64(id) }, response: response(raw, "baselineResponse") });
}
function contractResponse(ctx, kind, raw) {
  return { run: ctx.run, componentType: kind, response: response(raw, "contractResponse") };
}
function allocatedIds(raw, expected) {
  if (expected === 0 && raw === void 0)
    return [];
  requireValue(raw !== void 0, "MissingInput", "allocationResponse");
  return decodeBusinessIdAllocation(response(raw, "allocationResponse"), expected);
}
function deploymentContext(raw, catalog) {
  return context(raw, catalog);
}
function deploymentSource(raw, ctx) {
  const source2 = object(raw.sourceRead, "sourceRead");
  requireValue(same(source2.run, ctx.run), "BusinessComponentBaselineRunMismatch", "sourceRead");
  return source2;
}
function knowledgeInput(raw) {
  const selectable = raw.knowledge.selectable.map((source2) => ({ ...source2, fields: source2.fields.map((field) => {
    const value = field;
    const rules = value.rules ?? value.Rules ?? "{}";
    const rulesText = typeof rules === "string" ? rules : JSON.stringify(rules);
    return { ...value, rules: new NativeJsonElement(rulesText) };
  }) }));
  return { ...raw.knowledge, selectable, configuredFilters: new Map(Object.entries(raw.knowledge.configuredFilters ?? {})) };
}
function requireCliSourceFree(call) {
  if (call.action.operation !== "Create" && call.action.operation !== "Update" || !["AIAgent", "Copilot"].includes(call.action.arguments.componentType))
    return;
  const components = call.action.arguments.detail.Components;
  requireValue(Array.isArray(components) && components.length === 0, "BusinessAgentTrustedHostRequired", "Components");
}
function containsSubmitted(actual, expected) {
  if (Array.isArray(expected))
    return Array.isArray(actual) && actual.length === expected.length && expected.every((value, index) => containsSubmitted(actual[index], value));
  if (expected !== null && typeof expected === "object") {
    if (actual === null || typeof actual !== "object" || Array.isArray(actual))
      return false;
    return Object.entries(expected).every(([key, value]) => Object.hasOwn(actual, key) && containsSubmitted(actual[key], value));
  }
  return actual === expected;
}
var BusinessComponentCliAdapter = class {
  store;
  catalog;
  deploymentRegistry;
  constructor(store, catalog, deploymentRegistry) {
    this.store = store;
    this.catalog = catalog;
    this.deploymentRegistry = deploymentRegistry;
  }
  deploymentBinding(run, tools) {
    if (this.deploymentRegistry)
      return resolveCopilotDeploymentBinding(this.deploymentRegistry, run);
    const inventory = deploymentToolInventory(tools);
    requireValue(inventory?.has(currentCopilotDeploymentTool), "BusinessComponentRegisteredContractMismatch", currentCopilotDeploymentTool);
    return { toolName: currentCopilotDeploymentTool, contractHash: copilotDeploymentWireHash, evidence: "WireContract" };
  }
  async prepareDefinition(raw, signal, plan) {
    const ctx = context(raw, this.catalog), kind = raw.componentType, operation = raw.operation;
    requireValue(["AIAgent", "Copilot", "Knowledge", "CustomService"].includes(kind) && ["Create", "Update"].includes(operation), "BusinessComponentKindUnsupported", "componentType");
    const id = int64(raw.resourceId, "resourceId"), spec = object(raw.definitionInput, "definitionInput");
    requireValue(spec.componentType === kind && spec.operation === operation, "BusinessComponentSaveIntentMismatch", "definitionInput");
    const contract = contractResponse(ctx, kind, need(raw.contractResponse, "contractResponse"));
    const baseline = operation === "Update" ? scopedRead(ctx, kind, id, need(raw.baselineResponse, "baselineResponse")) : void 0;
    const createChildCount = kind === "Knowledge" && spec.componentType === "Knowledge" ? spec.knowledge.edit.Sources?.filter((source2) => source2.ID === void 0).length ?? 0 : (spec.componentType === "AIAgent" || spec.componentType === "Copilot") && spec.operation === "Create" ? (() => {
      const bindings = object(spec.definition, "definition").bindings;
      requireValue(Array.isArray(bindings), "BusinessComponentSaveIntentMismatch", "bindings");
      return bindings.length;
    })() : (spec.componentType === "AIAgent" || spec.componentType === "Copilot") && spec.operation === "Update" ? spec.edits.filter((edit) => edit.kind === "AddQueryItems").length : 0;
    const ids = allocatedIds(raw.allocationResponse, (operation === "Create" ? 1 : 0) + createChildCount);
    const resourceId = operation === "Create" ? ids.shift() : id;
    requireValue(resourceId === id, "BusinessComponentAllocationMismatch", "resourceId");
    let call;
    if (kind === "AIAgent" || kind === "Copilot") {
      if (operation === "Create") {
        requireValue(spec.componentType === kind && "definition" in spec, "BusinessComponentSaveIntentMismatch", "definitionInput");
        let definition = object(spec.definition, "definition");
        const { bindings, modelSelection: selection } = definition;
        if (selection !== void 0) {
          requireValue(kind === "Copilot" && Array.isArray(bindings) && bindings.length === 0, "AkAgentNativeBindingOutsideScope", "bindings");
          const supplied = object(selection, "modelSelection");
          const contractBody = parseMcpBody(contract.response);
          requireValue(object(contractBody, "contract").Type === "Copilot" && object(supplied.contract, "modelSelection.contract").Type === "Copilot", "AkAgentSaveContractMismatch", "contract");
          definition = { ...definition, modelSelection: { ...supplied, contract: contractBody } };
        }
        requireValue(Array.isArray(bindings) && same(bindings.map((binding) => object(binding, "binding").componentId), ids) && !ids.includes(resourceId) && !ids.includes(ctx.scope.applicationId), "BusinessComponentAllocationMismatch", "Components");
        call = await prepareScopedAkAgentSave(ctx, {
          operation,
          resourceId,
          definition,
          ...spec.listMetadataReads === void 0 ? {} : { listMetadataReads: spec.listMetadataReads },
          ...spec.knowledgeReads === void 0 ? {} : { knowledgeReads: spec.knowledgeReads }
        }, contract, signal);
      } else {
        requireValue(spec.componentType === kind && "edits" in spec && baseline, "BusinessComponentSaveIntentMismatch", "definitionInput");
        const added = spec.edits.flatMap((edit) => edit.kind === "AddQueryItems" ? [edit.binding.componentId] : []);
        requireValue(same(added, ids) && !ids.includes(resourceId) && !ids.includes(ctx.scope.applicationId), "BusinessComponentAllocationMismatch", "Components");
        call = await prepareScopedAkAgentSave(ctx, {
          operation,
          kind,
          resourceId,
          baseline,
          edits: spec.edits,
          ...spec.listMetadataReads === void 0 ? {} : { listMetadataReads: spec.listMetadataReads }
        }, contract, signal);
      }
    } else if (kind === "Knowledge") {
      requireValue(spec.componentType === kind && "knowledge" in spec, "BusinessComponentSaveIntentMismatch", "definitionInput");
      const sourceIds = ids;
      call = await prepareScopedKnowledgeSave(ctx, {
        ...knowledgeInput(spec),
        operation,
        resourceId,
        ...baseline ? { baseline } : {},
        allocatedSourceIds: sourceIds,
        contract
      }, signal);
    } else {
      requireValue(spec.componentType === kind, "BusinessComponentSaveIntentMismatch", "definitionInput");
      const direct = "definition" in spec;
      if (direct)
        exact(spec, ["componentType", "operation", "definition"], [], "definitionInput");
      else
        requireValue("artifact" in spec && "editor" in spec, "BusinessComponentSaveIntentMismatch", "definitionInput");
      const authority = await openCurrentResourceAuthority(this.catalog, signal);
      const compilerFiles = await Promise.all(["custom-code-compiler/babel.min.js", "custom-code-compiler/babel-manifest.json"].map((path) => authority.read(path, ["custom-code-compiler"], signal)));
      const compiler = createSnapshotCustomCodeCompiler(compilerFiles.map((item) => ({
        relativePath: item.relativePath,
        kind: item.kind,
        content: item.content,
        contentHash: item.contentHash
      })));
      const input = direct ? { definition: spec.definition } : {
        artifact: spec.artifact,
        expectedArtifactRunId: spec.expectedArtifactRunId,
        editor: spec.editor
      };
      call = await prepareScopedCustomServiceSave(ctx, {
        ...input,
        resourceId,
        contract,
        compiler,
        ...operation === "Update" ? { operation, baseline: need(baseline, "baselineResponse") } : { operation }
      }, signal);
    }
    checkPlannedUpdate(plan, asJson(object(call.action.arguments, "arguments").detail));
    return this.store.prepare(call);
  }
  async preparePublish(raw) {
    const ctx = deploymentContext(raw, this.catalog), kind = raw.componentType;
    const id = int64(raw.resourceId, "resourceId");
    if (raw.afterSave !== void 0) {
      const source2 = exact(raw.afterSave, ["actionKey", "requestHash"], [], "afterSave");
      requireValue(typeof source2.actionKey === "string", "BusinessComponentSaveDependencyMismatch", "afterSave");
      const save = await this.confirmedSave(ctx.run, source2.actionKey, sha256(source2.requestHash));
      return this.store.prepare(prepareBusinessComponentPublishAfterSave(ctx, kind, id, save));
    }
    const read = scopedRead(ctx, kind, id, need(raw.baselineResponse, "baselineResponse"));
    return this.store.prepare(prepareScopedBusinessComponentPublish(ctx, kind, id, read));
  }
  async confirmedSave(run, actionKey, requestHash) {
    const save = await this.store.restoreClaimed(run, actionKey, requestHash);
    const receipt = save && await this.store.lookup(save);
    requireValue(save && (receipt?.status === "Acknowledged" || receipt?.status === "ReadVerified"), "BusinessComponentSaveDependencyUnverified", "afterSave");
    return save;
  }
  async prepareDeploymentDisabled(raw) {
    const ctx = deploymentContext(raw, this.catalog), id = int64(raw.resourceId, "resourceId");
    const source2 = deploymentSource(raw, ctx);
    const target = object(raw.target, "target");
    const binding = this.deploymentBinding(ctx.run, raw.availableHostTools);
    return this.store.prepare(prepareScopedCopilotDeployment(ctx, id, source2, target, { status: "Disabled" }, binding));
  }
  async confirmedDisabled(disabled, value) {
    const raw = need(value, "disabledResponse");
    const disabledOutcome = await this.store.lookup(disabled);
    requireValue(disabledOutcome?.status === "Deployed" && disabledOutcome.deploymentStatus === "Disabled", "CopilotDeploymentDisabledReceiptMismatch", "disabledResponse");
    const disabledResponse = Object.hasOwn(object(raw, "disabledResponse"), "originalResponse") ? this.store.deploymentReceipt(disabled, raw, disabledOutcome) : response(raw, "disabledResponse");
    requireValue(disabledOutcome.responseHash === contentHash(parseMcpBody(disabledResponse)), "CopilotDeploymentDisabledReceiptMismatch", "disabledResponse");
    return { disabledResponse, disabledOutcome };
  }
  async prepareDeploymentAccess(raw) {
    const ctx = deploymentContext(raw, this.catalog), id = int64(raw.resourceId, "resourceId");
    const disabled = object(raw.disabledAction, "disabledAction");
    requireValue(disabled.action.operation === "Deploy" && disabled.action.arguments.status === "Disabled", "CopilotDeploymentStageMismatch", "disabledAction");
    const { disabledResponse } = await this.confirmedDisabled(disabled, raw.disabledResponse);
    const receipt = observeScopedBusinessComponentResponse(disabled, ctx.run, disabled.requestHash, disabledResponse);
    requireValue(receipt.status === "Deployed" && receipt.deploymentStatus === "Disabled", "CopilotDeploymentNotConfirmed", "disabledResponse");
    const prepared = prepareNativeComponentPermissions(object(raw.permissionInput, "permissionInput"));
    requireValue(prepared.target.Component === "CopilotDeployment" && prepared.target.ID === receipt.deploymentId, "CopilotDeploymentAccessUnconfirmed", "permissionInput.target");
    const target = object(raw.target, "target");
    requireValue(prepared.target.AppID === target.appId && prepared.target.ListSetID === target.listSetId, "CopilotDeploymentTargetMismatch", "permissionInput");
    const source2 = deploymentSource(raw, ctx);
    const detail = readBusinessComponentDetail(ctx.scope, "Copilot", id, source2);
    assertJson(prepared.baseline);
    const configuration = prepared.configuration;
    requireValue(configuration.Type === "DeploymentAccess", "CopilotDeploymentAccessUnconfirmed", "permissionInput.configuration");
    const call = await this.store.prepare(bindCopilotDeploymentAccess(ctx, {
      resourceId: id,
      targetAppId: target.appId,
      baselineHash: contentHash(detail),
      disabledRequestHash: disabled.requestHash,
      permissionBaselineHash: contentHash(prepared.baseline),
      arguments: {
        applicationId: target.applicationId,
        component: "CopilotDeployment",
        componentId: receipt.deploymentId,
        configuration
      }
    }));
    return deepFreeze({ action: call, permissionPreparation: prepared });
  }
  async prepareDeploymentEnable(raw) {
    const ctx = deploymentContext(raw, this.catalog), id = int64(raw.resourceId, "resourceId"), target = object(raw.target, "target");
    const disabled = object(raw.disabledAction, "disabledAction");
    const accessReadback = response(need(raw.accessReadback, "accessReadback"), "accessReadback");
    const { disabledResponse, disabledOutcome } = await this.confirmedDisabled(disabled, raw.disabledResponse);
    const source2 = deploymentSource(raw, ctx);
    if (raw.preserveAccess !== void 0) {
      requireValue(raw.accessAction === void 0 && raw.permissionPreparation === void 0, "CopilotDeploymentStageMismatch", "preserveAccess");
      const preserveAccess = exact(raw.preserveAccess, ["Type", "Mode", "Read"], [], "preserveAccess");
      return this.store.prepare(prepareScopedCopilotDeployment(ctx, id, source2, target, {
        status: "Enabled",
        disabled: { call: disabled, claimedRequestHash: disabled.requestHash, response: disabledResponse },
        access: { run: ctx.run, preserveAccess, readback: accessReadback }
      }, this.deploymentBinding(ctx.run, raw.availableHostTools)));
    }
    const accessAction = object(raw.accessAction, "accessAction");
    const prepared = object(raw.permissionPreparation, "permissionPreparation");
    const detail = readBusinessComponentDetail(ctx.scope, "Copilot", id, source2);
    const appliedAccess = accessAction.action;
    const accessArguments = appliedAccess.arguments;
    requireValue(accessAction.toolName === "appbuilder_component_permissions_apply" && appliedAccess.operation === "ConfigureDeploymentAccess" && appliedAccess.resourceId === id && appliedAccess.targetAppId === target.appId && appliedAccess.disabledRequestHash === disabled.requestHash && accessArguments.applicationId === target.applicationId && accessArguments.component === "CopilotDeployment" && accessArguments.componentId === disabledOutcome.deploymentId && appliedAccess.baselineHash === contentHash(detail) && appliedAccess.permissionBaselineHash === contentHash(prepared.baseline) && prepared.target.Component === "CopilotDeployment" && prepared.target.ID === disabledOutcome.deploymentId && prepared.target.AppID === target.appId && prepared.target.ListSetID === target.listSetId && contentHash(accessArguments) === contentHash(prepared.arguments), "BusinessComponentAccessDependencyMismatch", "accessAction");
    const accessOutcome = await this.store.lookup(accessAction);
    requireValue(accessOutcome?.status === "Applied" || accessOutcome?.status === "AccessReadVerified", "BusinessComponentAccessDependencyUnverified", "accessAction");
    const compare = compareNativeComponentPermissionReadback(prepared, accessReadback);
    requireValue(compare.matched, "CopilotDeploymentAccessUnconfirmed", "accessReadback");
    const binding = this.deploymentBinding(ctx.run, raw.availableHostTools);
    const call = prepareScopedCopilotDeployment(ctx, id, source2, target, {
      status: "Enabled",
      disabled: {
        call: disabled,
        claimedRequestHash: disabled.requestHash,
        response: disabledResponse
      },
      access: { run: ctx.run, prepared, readback: accessReadback }
    }, binding);
    return this.store.prepare(call);
  }
  claim(run, actionKey, requestHash, _freshBaselineResponse, freshModelContractResponse, availableHostTools) {
    return this.store.claim(run, actionKey, requestHash, async (call) => {
      requireCliSourceFree(call);
      if (call.action.operation === "Create" && call.action.arguments.componentType === "Copilot") {
        const draft = object(JSON.parse(String(call.action.arguments.detail.Draft)), "Draft");
        const model = object(draft.Model, "Model");
        if (model.Id !== "default" || model.Type !== "" || model.ConnectionId !== "" || model.Temperature != null) {
          requireValue(freshModelContractResponse !== void 0, "AkAgentModelOptionsUnavailable", "freshModelContractResponse");
          const fresh = response(freshModelContractResponse, "freshModelContractResponse");
          requireValue(fresh.isError !== true, "AkAgentModelOptionsUnavailable", "freshModelContractResponse");
          readBusinessComponentContract(fresh, "Copilot");
          const body = parseMcpBody(fresh);
          requireValue(object(body, "contract").Type === "Copilot", "AkAgentSaveContractMismatch", "contract");
          validateHostModelOptions(model, body);
        }
      }
      if (call.action.operation === "Deploy") {
        const { toolName } = call;
        requireValue(toolName === currentCopilotDeploymentTool, "BusinessComponentRegisteredContractMismatch", toolName);
        const inventory = this.deploymentRegistry ? void 0 : deploymentToolInventory(availableHostTools);
        if (call.action.bindingEvidence === "WireContract") {
          requireValue(!this.deploymentRegistry && toolName === currentCopilotDeploymentTool && inventory?.has(toolName) && call.action.contractHash === copilotDeploymentWireHash, "BusinessComponentRegisteredContractMismatch", toolName);
          return;
        }
        requireValue(inventory === void 0 || inventory.has(toolName), "BusinessComponentRegisteredContractMismatch", toolName);
        checkCopilotDeploymentBinding(this.deploymentRegistry, run, { toolName, contractHash: call.action.contractHash });
        return;
      }
      if (call.action.operation !== "Publish" && call.action.operation !== "Update")
        return;
      if (call.action.operation === "Publish" && call.action.saveSource) {
        const { action, scope, attempt } = call;
        const save = await this.confirmedSave(run, action.saveSource.actionKey, action.saveSource.requestHash);
        const expected = prepareBusinessComponentPublishAfterSave({ run, scope, actionKey, attempt }, action.arguments.kind, action.resourceId, save);
        requireValue(same(call, expected), "BusinessComponentSaveDependencyMismatch", "afterSave");
        return;
      }
    });
  }
  async reconcileSave(run, actionKey, requestHash, freshBaselineResponse) {
    const call = await this.store.restoreClaimed(run, actionKey, requestHash);
    if (!call)
      return null;
    if (call.action.operation === "Deploy")
      return this.store.reconcileDeployment(call, freshBaselineResponse);
    if (call.action.operation !== "Create" && call.action.operation !== "Update")
      requireValue(false, "BusinessComponentReadbackUnsupported", "action");
    const current = await this.store.lookup(call);
    requireValue(current, "BusinessComponentClaimMissing", "action");
    if (current.status !== "Unknown")
      return current;
    const kind = call.action.arguments.componentType, resourceId = call.action.resourceId;
    const read = scopedRead({ run, scope: call.scope, actionKey, attempt: call.attempt, catalog: this.catalog, allowedScopes: [] }, kind, resourceId, freshBaselineResponse);
    const detail = readBusinessComponentDetail(call.scope, kind, resourceId, read);
    const submitted = call.action.arguments.detail;
    const definitionHash = contentHash(submitted);
    if (kind === "AIAgent" || kind === "Copilot") {
      const schema = native_agent_copilot_generated_default.nativeSchemas[kind];
      const expected = akAgentDefinitionFromCarrier(decodeAkAgentCarrier(submitted, kind, schema), kind, schema);
      const actual = akAgentDefinitionFromCarrier(decodeAkAgentCarrier(detail, kind, schema), kind, schema);
      if (!containsSubmitted(actual, expected))
        return current;
    } else if (contentHash(detail) !== definitionHash)
      return current;
    return this.store.recordReadback(call, {
      status: "ReadVerified",
      requestHash: call.requestHash,
      responseHash: contentHash(parseMcpBody(read.response)),
      resourceId,
      definitionHash
    });
  }
  accept(run, actionKey, requestHash, response2) {
    return this.store.acceptResponse(run, actionKey, requestHash, response2);
  }
  status(call) {
    return this.store.lookup(call);
  }
};
function businessComponentMcpCall(call) {
  checkScopedBusinessAction(call, call.run, call.requestHash);
  requireCliSourceFree(call);
  assertAkAgentSecretFree(call);
  return deepFreeze({
    actionKey: call.actionKey,
    attempt: call.attempt,
    requestHash: call.requestHash,
    toolName: call.toolName,
    arguments: structuredClone(call.action.arguments)
  });
}

// dist/cli/agent-runtime.js
var AGENT_RUNTIME_COMMANDS = Object.freeze({
  prepare: "agent runtime-prepare",
  claim: "agent runtime-claim",
  accept: "agent runtime-accept",
  status: "agent runtime-status"
});
var AGENT_RUNTIME_COMMAND_INPUTS = Object.freeze({
  [AGENT_RUNTIME_COMMANDS.prepare]: ["identity", "scope", "stepKey", "attempt", "agentID", "request", "publishedListRead", "agentRead"],
  [AGENT_RUNTIME_COMMANDS.claim]: ["identity", "stepKey", "requestHash"],
  [AGENT_RUNTIME_COMMANDS.accept]: ["identity", "stepKey", "requestHash", "response"],
  [AGENT_RUNTIME_COMMANDS.status]: ["identity", "stepKey", "requestHash"]
});
function assertAgentRunPublication(release) {
  requireValue(release && matchesMcpEndpoint(release) && isNativeHost(release.host) && release.capabilities?.agentRuntime?.available === true && release.hostActions?.some((action) => action.id === "AIAgent/Run" && action.toolName === "agents_run" && action.path.prepare.includes(AGENT_RUNTIME_COMMANDS.prepare) && action.path.claim === AGENT_RUNTIME_COMMANDS.claim && action.path.accept === AGENT_RUNTIME_COMMANDS.accept), "AgentRunPublicationRequired", "release");
  cliReleaseRoot(release);
}
function mcp(value, path) {
  return object(value, path);
}
function checkPublishedMember(scope, agentID, raw) {
  const evidence = object(raw, "publishedListRead");
  exact(evidence, ["toolName", "arguments", "response"], [], "publishedListRead");
  requireValue(evidence.toolName === "agents_list", "AgentRunPublishedListToolMismatch", "publishedListRead.toolName");
  const args = object(evidence.arguments, "publishedListRead.arguments");
  exact(args, ["listID", "listScope"], ["pageIndex", "pageSize"], "publishedListRead.arguments");
  requireValue(args.listID === scope.applicationId && args.listScope === (scope.appId === 30 ? "Settings" : "Flowcraft"), "AgentRunApplicationMembershipScopeMismatch", "publishedListRead.arguments");
  requireValue(args.pageIndex === void 0 || Number.isSafeInteger(args.pageIndex) && args.pageIndex > 0, "AgentRunPublishedListArgumentsInvalid", "publishedListRead.arguments.pageIndex");
  requireValue(args.pageSize === void 0 || Number.isSafeInteger(args.pageSize) && args.pageSize > 0 && args.pageSize <= 1e3, "AgentRunPublishedListArgumentsInvalid", "publishedListRead.arguments.pageSize");
  const response2 = mcp(evidence.response, "publishedListRead.response");
  const body = object(parseMcpBody(response2), "agents_list");
  requireValue(body.Status === 0 && Array.isArray(body.Data), "AgentRunApplicationMembershipUnconfirmed", "publishedListResponse");
  const members = body.Data.map((value, index) => object(value, `agents_list.Data[${index}]`));
  requireValue(members.some((member) => String(member.Id) === agentID), "AgentRunApplicationMembershipUnconfirmed", "agentID");
  assertJson({ arguments: args, body });
  requireValue(scope.appId === 30 || scope.appId === 41, "AgentRunScopeMismatch", "scope.appId");
  return { arguments: args, body };
}
function checkAgentRead(agentID, raw) {
  const evidence = object(raw, "agentRead");
  exact(evidence, ["toolName", "arguments", "response"], [], "agentRead");
  requireValue(evidence.toolName === "agents_get", "AgentRunGetToolMismatch", "agentRead.toolName");
  const args = object(evidence.arguments, "agentRead.arguments");
  exact(args, ["agentID"], [], "agentRead.arguments");
  requireValue(args.agentID === agentID, "AgentRunGetArgumentMismatch", "agentRead.arguments.agentID");
  const body = object(parseMcpBody(mcp(evidence.response, "agentRead.response")), "agents_get");
  requireValue(body.Status === 0, "AgentRunPublishedContractReadFailed", "agentRead.response");
  const detail = object(body.Data, "agents_get.Data");
  requireValue(String(detail.Id) === agentID && detail.InputVariables !== void 0 && detail.InputVariables !== null, "AgentRunPublishedContractMismatch", "agentRead.response.Data");
  assertJson({ arguments: args, detail });
  return { detail, material: { arguments: args, detail } };
}
function variableType(value, path) {
  requireValue(["text", "number", "boolean", "date", "img", "file", "richtext"].includes(value), "AgentRunInputContractUnsupported", path);
  return value;
}
function validateRequest(request, variables) {
  const input = object(request, "request");
  requireValue(Array.isArray(variables), "AgentRunInputContractUnavailable", "agentResponse.Data.InputVariables");
  const contract = variables.map((item, index) => {
    const record = object(item, `InputVariables[${index}]`);
    const id = text(record.Id, `InputVariables[${index}].Id`), type = variableType(record.Type, `InputVariables[${index}].Type`);
    return { id, type };
  });
  requireValue(new Set(contract.map((item) => item.id)).size === contract.length, "AgentRunInputContractInvalid", "InputVariables");
  const byId = new Map(contract.map((item) => [item.id, item.type]));
  for (const [key, value] of Object.entries(input)) {
    const type = byId.get(key);
    requireValue(type !== void 0, "AgentRunInputVariableUnknown", `request.${key}`);
    const valid = type === "number" ? typeof value === "number" : type === "boolean" ? typeof value === "boolean" : ["text", "richtext", "date"].includes(type) ? typeof value === "string" : false;
    requireValue(valid, "AgentRunInputValueTypeMismatch", `request.${key}`);
  }
}
var AgentRuntimeCliAdapter = class {
  store;
  constructor(store) {
    this.store = store;
  }
  async prepare(raw) {
    const run = object(raw.identity, "identity");
    const scope = object(raw.scope, "scope");
    const actionKey = text(raw.stepKey, "stepKey"), attempt = Number(raw.attempt), agentID = int64(raw.agentID, "agentID");
    requireValue(isNativeHost(run.host) && matchesMcpEndpoint(run), "AgentRunHostUnsupported", "identity");
    requireValue(scope.applicationId === scope.listSetId && (scope.appId === 30 || scope.appId === 41), "AgentRunScopeMismatch", "scope");
    const membership = checkPublishedMember(scope, agentID, need2(raw.publishedListRead, "publishedListRead"));
    const { detail, material: agentMaterial } = checkAgentRead(agentID, need2(raw.agentRead, "agentRead"));
    const request = need2(raw.request, "request");
    assertJson(request);
    assertAkAgentSecretFree(request);
    validateRequest(request, detail.InputVariables);
    const call = {
      run,
      scope,
      actionKey,
      attempt,
      agentID,
      request: structuredClone(request),
      membershipHash: contentHash(membership),
      inputContractHash: contentHash(agentMaterial)
    };
    return this.store.prepare(deepFreeze({ ...call, requestHash: contentHash(call) }));
  }
  claim(run, actionKey, requestHash) {
    return this.store.claim(run, actionKey, requestHash);
  }
  accept(run, actionKey, requestHash, response2) {
    return this.store.acceptResponse(run, actionKey, requestHash, response2);
  }
  status(call) {
    return this.store.lookup(call);
  }
};
function need2(value, path) {
  requireValue(value !== void 0 && value !== null, "MissingInput", path);
  return value;
}
function agentRunMcpCall(call) {
  return deepFreeze({
    actionKey: call.actionKey,
    attempt: call.attempt,
    requestHash: call.requestHash,
    toolName: "agents_run",
    arguments: { agentID: call.agentID, request: structuredClone(call.request) }
  });
}

// dist/cli/scoped-report-lifecycle.js
import { join } from "node:path";
var commands = {
  dashboard: "report-designer prepare-dashboard",
  formReport: "report-designer prepare-form-report",
  dataReport: "report-designer prepare-data-report",
  dataReportCreate: "report-designer prepare-data-report-create",
  claim: "report-designer claim",
  accept: "report-designer accept",
  verifyDataReport: "report-designer verify-data-report"
};
var preparationKeys = ["identity", "revision", "reportInput", "reportReads"];
var SCOPED_REPORT_LIFECYCLE_INPUTS = {
  [commands.dashboard]: [...preparationKeys, "stepKey"],
  [commands.formReport]: [...preparationKeys, "stepKey"],
  [commands.dataReport]: [...preparationKeys, "stepKey"],
  [commands.dataReportCreate]: [...preparationKeys, "stepKey"],
  [commands.claim]: [...preparationKeys, "binding", "objectKind", "requestHash", "stepKey", "operation"],
  [commands.accept]: ["identity", "revision", "reportRequest", "action", "response"],
  [commands.verifyDataReport]: ["identity", "revision", "binding", "requestHash", "reportRead"]
};
async function executeScopedReportLifecycle(command, raw, openStore, release, signal, plan) {
  requireValue(Object.hasOwn(SCOPED_REPORT_LIFECYCLE_INPUTS, command) && release && matchesMcpEndpoint(release), "ScopedReportPublicationRequired", "release");
  assertJson(raw);
  const keys2 = SCOPED_REPORT_LIFECYCLE_INPUTS[command];
  const optional = ["stepKey", "operation"];
  if (command === commands.claim) {
    optional.push("binding");
    if (Object.hasOwn(object(raw, "input"), "binding"))
      optional.push("reportInput", "reportReads");
  }
  const input = deepFreeze(structuredClone(exact(raw, keys2.filter((key) => !optional.includes(key)), ["directory", ...keys2.filter((key) => optional.includes(key))], "input")));
  const identity = input.identity, revision = input.revision;
  checkIdentity(identity);
  requireValue(Number.isSafeInteger(revision) && revision > 0, "ScopedReportRunMismatch", "revision");
  const runStore = await openStore(input.directory), run = await runStore.loadRun(identity.runId);
  requireValue(same(run.identity, identity), "ScopedReportRunMismatch", "identity");
  const store = new FileScopedReportSaveStore(join(runStore.directory, "scoped-report-saves"));
  if (command === commands.verifyDataReport)
    return store.verifyDataReport(asJson(identity), revision, input.binding, sha256(input.requestHash), input.reportRead);
  if (command === commands.accept) {
    const request = object(input.reportRequest, "reportRequest");
    const action = asJson(input.action), response2 = object(input.response, "response");
    const outcome = observeScopedReportSaveResponse(request, action, response2);
    return { ...await store.accept(asJson(identity), revision, request.binding, request.requestHash, action, outcome) };
  }
  signal?.throwIfAborted();
  requireValue(!run.cancelled && run.revision === revision, "ScopedReportRunMismatch", "revision");
  if (command === commands.claim && input.binding !== void 0) {
    const binding = exact(input.binding, ["runId", "revision", "stepKey", "attempt"], [], "binding");
    const step = run.steps.find((item) => item.definition.stepKey === binding.stepKey);
    requireValue(step && step.definition.objectKind === input.objectKind && step.definition.operation === (input.operation ?? "Update") && (input.stepKey === void 0 || binding.stepKey === input.stepKey), "ScopedReportRunTargetMismatch", "stepKey");
    const attempt = currentAttempt(step);
    requireValue(attempt.state === "Pending" && attempt.attempt === binding.attempt, "ScopedReportStepNotPending", binding.stepKey);
    if (step.definition.operation === "Create")
      requireValue(input.objectKind === "DataReport" && release.hostActions?.some((action) => action.id === "DataReport/CreateGraph" && action.path.prepare.includes(commands.dataReportCreate)), "ScopedReportCreateActionUnavailable", "release");
    const claim2 = await store.claimOnce(asJson(identity), revision, binding, sha256(input.requestHash));
    return { status: "Ready", ...claim2, nativeInvocation: claim2.call };
  }
  requireValue(Array.isArray(input.reportReads), "ScopedReportOriginalReadsRequired", "reportReads");
  const evidence = input.reportReads.map((entry, index) => exact(entry, ["call", "response"], [], "reportReads/" + index));
  const scoped2 = new ScopedReportPreparation(runStore, {
    connection: connectionOf(identity),
    declarations: SCOPED_REPORT_READ_CONTRACTS,
    async read(call) {
      const results = evidence.filter((entry) => same(entry.call, call));
      requireValue(results.length === 1, "ScopedReportOriginalReadMissingOrAmbiguous", call.tool);
      return object(results[0].response, "response");
    }
  });
  const approvedHash = command === commands.claim ? sha256(input.requestHash, "requestHash") : void 0;
  const coordinator = new ScopedReportSaveCoordinator(scoped2, {
    async prepare(identityValue, preparedRevision, request) {
      requireValue(input.stepKey === void 0 || request.binding.stepKey === input.stepKey, "ScopedReportRunTargetMismatch", "stepKey");
      if (plan) {
        checkPlannedUpdate(plan, asJson(object(request.request, "request").detail));
        const operation2 = request.actionId === "DataReport/CreateGraph" ? "Create" : "Update";
        requireValue(same(plan.identity, identity) && plan.step.stepKey === request.binding.stepKey && plan.step.objectKind === request.object && plan.step.operation === operation2 && same(plan.step.target, request.target) && request.registeredToolName === registeredTool(plan.toolName), "ObjectPlanPreparationMismatch", "step");
      }
      if (approvedHash) {
        requireValue(request.requestHash === approvedHash, "ScopedReportApprovedRequestChanged", "requestHash");
        return store.assertPrepared(identityValue, preparedRevision, request);
      }
      return store.prepare(identityValue, preparedRevision, request);
    },
    claimOnce: store.claimOnce.bind(store),
    accept: store.accept.bind(store)
  });
  const kind = command === commands.claim ? input.objectKind : command === commands.dashboard ? "Dashboard" : command === commands.formReport ? "FormReport" : "DataReport";
  const profiles = { Dashboard: "DashboardDesignerChatAgent", FormReport: "FormReportAgent", DataReport: "DataReportDesignerChatAgent" };
  requireValue(typeof kind === "string" && Object.hasOwn(profiles, kind), "ScopedReportPreparationKindMismatch", "objectKind");
  const operation = command === commands.dataReportCreate ? "Create" : input.operation ?? "Update";
  requireValue(operation === "Update" || operation === "Create" && kind === "DataReport", "ScopedReportPreparationKindMismatch", "operation");
  if (operation === "Create")
    requireValue(release.hostActions?.some((action) => action.id === "DataReport/CreateGraph" && action.path.prepare.includes(commands.dataReportCreate)), "ScopedReportCreateActionUnavailable", "release");
  const catalog = currentCliResourceCatalog(release);
  const { allowedScopes } = await catalog.resolveInstruction(profiles[kind], signal);
  const prepared = kind === "Dashboard" ? await coordinator.prepareDashboard(identity, revision, catalog, input.reportInput, allowedScopes, signal) : kind === "FormReport" ? await coordinator.prepareFormReport(identity, revision, catalog, input.reportInput, allowedScopes, signal) : operation === "Create" ? await coordinator.prepareDataReportCreate(identity, revision, catalog, input.reportInput, allowedScopes, signal) : await coordinator.prepareDataReport(identity, revision, catalog, input.reportInput, allowedScopes, signal);
  if (!approvedHash)
    return { status: "Prepared", request: prepared.request, requestHash: prepared.requestHash };
  const claim = await coordinator.claim(asJson(identity), revision, prepared, signal);
  return { status: "Ready", ...claim, nativeInvocation: claim.call };
}

// dist/cli/list-write-lifecycle.js
import { join as join2, resolve } from "node:path";
var LIST_WRITE_CLI_COMMANDS = Object.freeze({
  prepare: "list write prepare",
  claim: "list write claim",
  accept: "list write accept"
});
var LIST_WRITE_CLI_COMMAND_INPUTS = Object.freeze({
  [LIST_WRITE_CLI_COMMANDS.prepare]: ["identity", "revision", "stepKey", "attempt", "preparation"],
  [LIST_WRITE_CLI_COMMANDS.claim]: ["identity", "revision", "stepKey", "attempt", "preparation", "artifact"],
  [LIST_WRITE_CLI_COMMANDS.accept]: ["identity", "revision", "stepKey", "attempt", "artifact", "claim", "response"]
});
function targetOf(preparation) {
  return preparation.kind === "SampleRecords" || preparation.kind === "NotificationDelete" ? preparation.target : preparation.input.target;
}
function listAgent(preparation) {
  if (preparation.kind === "SampleRecords" || preparation.kind === "NotificationDelete")
    return "ListAgent";
  if (preparation.kind === "Maintenance")
    return preparation.input.target.listType === 16 ? "DocmentLibraryPlanAgent" : "ListAgent";
  return preparation.input.kind === "PublicForm" ? "PublicFormFormAgent" : "ListAgent";
}
async function currentSnapshotSource(release, agentType, signal) {
  const bundle = release.components.resources.bundles.find((value) => value.agentType === agentType);
  requireValue(bundle, "ListWriteAgentProfileUnavailable", "release");
  const profileRoot = cliReleaseRoot(release), catalog = currentCliResourceCatalog(release);
  const snapshot = await createResourceSnapshot(catalog, agentType, { root: profileRoot, relativePath: bundle.profile.relativePath }, signal);
  requireValue(same(snapshot.ref.profile, bundle.profile) && same(snapshot.ref.release, catalog.lock), "ListWriteSnapshotMismatch", "profile/release");
  return deepFreeze({ ref: snapshot.ref, releaseDirectory: catalog.releaseDirectory, profileRoot });
}
async function sourceFor(preparation, release, services, signal) {
  if (preparation.kind === "SampleRecords" || preparation.kind === "NotificationDelete")
    return void 0;
  return (services.resolveSnapshotSource ?? currentSnapshotSource)(release, listAgent(preparation), signal);
}
async function prepareArtifact(preparation, source2, services, signal) {
  signal?.throwIfAborted();
  assertJson(preparation);
  if (preparation.kind === "NotificationDelete")
    return prepareNotificationDelete(preparation);
  if (preparation.kind === "SampleRecords") {
    exact(preparation, ["kind", "target", "records", "reads"], [], "preparation");
    exact(preparation.reads, ["contract", "metadata"], ["lookupEvidence"], "reads");
    const codec = services.lookupCodec;
    return prepareListSampleRecords(preparation.target, preparation.records, preparation.reads.contract, preparation.reads.metadata, preparation.reads.lookupEvidence ?? [], codec);
  }
  if (preparation.kind === "Maintenance") {
    exact(preparation, ["kind", "input", "reads"], [], "preparation");
    requireValue(source2, "ListWriteSnapshotUnavailable", "source");
    return prepareNativeListMaintenance(preparation.input, preparation.reads, source2, signal);
  }
  requireValue(preparation.kind === "ChildDraft", "ListWritePreparationKindUnsupported", "kind");
  exact(preparation, ["kind", "input", "reads"], [], "preparation");
  requireValue(source2, "ListWriteSnapshotUnavailable", "source");
  return prepareExistingListChildDraft(preparation.input, preparation.reads, source2, signal);
}
function operationBinding(step, revision, artifact) {
  checkIdentity(step.identity);
  requireValue(isNativeHost(step.identity.host) && isAtomicNativeConnection(step.identity), "NativeListWriteHostUnsupported", "identity");
  requireValue(Number.isSafeInteger(step.attempt) && step.attempt > 0 && Number.isSafeInteger(revision) && revision > 0, "InvalidListWriteStep", "attempt/revision");
  const { requestHash, ...prepared } = artifact;
  requireValue(sha256(requestHash) === contentHash(asJson(prepared)), "ListWriteArtifactMismatch", "requestHash");
  const actions = { List: "UpdateList", Fields: "UpdateFields", Notification: "UpdateDisabledNotification", PublicForm: "UpdateUnpublishedPublicForm" };
  const action = artifact.kind === "NotificationDelete" ? "DeleteNotification" : artifact.kind === "ListSampleRecords" ? "CreateSampleRecords" : artifact.kind === "ListChildDraft" && artifact.notificationStatus !== void 0 ? "SetNotificationStatus" : artifact.kind === "ListChildDraft" && (artifact.preserveStatus || artifact.publicFormStatus !== void 0) ? artifact.expectedReceipt.Kind === "PublicForm" ? "UpdateExistingPublicForm" : "UpdateExistingNotification" : actions[artifact.expectedReceipt.Kind];
  requireValue(action, "ListWriteActionUnsupported", "artifact");
  const approvalHash = contentHash(asJson({ requestHash, revision, identity: step.identity, stepKey: step.stepKey, attempt: step.attempt, target: artifact.target }));
  return deepFreeze({
    identity: step.identity,
    stepKey: text(step.stepKey, "stepKey"),
    attempt: step.attempt,
    target: artifact.target,
    action,
    requestHash,
    approvalHash,
    tool: artifact.contract.tool,
    declarationHash: sha256(artifact.contract.toolHash)
  });
}
function expectedRunStep(artifact) {
  if (artifact.kind === "NotificationDelete")
    return { objectKind: "Notification", operations: ["Delete"] };
  if (artifact.kind === "ListSampleRecords")
    return { objectKind: "BasicList", operations: ["Create", "Update"] };
  if (artifact.kind === "NativeListMaintenance") {
    if (artifact.expectedReceipt.Kind === "List")
      return { objectKind: artifact.target.listType === 16 ? "DocumentLibrary" : "BasicList", operations: ["Update"] };
    return { objectKind: "Fields", operations: ["Update"] };
  }
  return { objectKind: artifact.expectedReceipt.Kind, operations: ["Update"] };
}
function bindRunStep(run, stepKey, attempt, target, artifact, revision, phase) {
  requireValue(matchesMcpEndpoint(run.identity) && (phase === "Accept" ? run.revision >= revision : run.revision === revision), "ListWriteRunUnavailable", "run");
  const step = run.steps.find((value) => value.definition.stepKey === stepKey);
  requireValue(step, "ListWriteRunStepMissing", "stepKey");
  const expected = expectedRunStep(artifact);
  requireValue(same(step.definition.target, target) && same(target, artifact.target) && step.definition.objectKind === expected.objectKind && expected.operations.includes(step.definition.operation), "ListWriteRunStepMismatch", "target/objectKind/operation");
  const attemptRecord = step.attempts.find((value) => value.attempt === attempt);
  requireValue(attemptRecord, "ListWriteRunAttemptMissing", "attempt");
  if (phase !== "Accept")
    requireValue(currentAttempt(step).attempt === attempt && !run.cancelled, "ListWriteRunStepNotCurrent", "attempt");
  return step;
}
function requirePublishedNotificationAction(release, artifact) {
  const id = artifact.kind === "NotificationDelete" ? "Notification/Delete" : artifact.kind === "ListChildDraft" && artifact.notificationStatus !== void 0 ? "Notification/SetStatus" : void 0;
  if (id !== void 0) {
    requireValue(release.hostActions?.some((action) => action.id === id && action.toolName === artifact.contract.tool), id === "Notification/Delete" ? "NotificationDeleteActionUnavailable" : "NotificationStatusActionUnavailable", "release");
  }
}
function explicitApproval(value, binding, revision) {
  requireValue(value !== null && typeof value === "object" && !Array.isArray(value), "ListWriteExplicitApprovalRequired", "approval");
  const approved = exact(value, ["decision", "actionRef", "requestHash", "identity", "revision", "stepKey", "attempt", "target"], [], "approval");
  requireValue(approved.decision === "Approved" && typeof approved.actionRef === "string" && approved.actionRef.trim().length > 0 && approved.requestHash === binding.requestHash && same(approved.identity, binding.identity) && approved.revision === revision && approved.stepKey === binding.stepKey && approved.attempt === binding.attempt && same(approved.target, binding.target), "ListWriteExplicitApprovalMismatch", "approval");
  return approved;
}
async function openContext(input, projectRoot, logger, release, signal) {
  signal?.throwIfAborted();
  const identity = input.identity, revision = input.revision, stepKey = text(input.stepKey, "stepKey"), attempt = input.attempt;
  requireValue(Number.isSafeInteger(revision) && revision > 0 && Number.isSafeInteger(attempt) && attempt > 0, "InvalidListWriteStep", "revision/attempt");
  const directory = input.directory === void 0 ? join2(projectRoot, ".ai-builder", "shared-builder", "local") : resolve(text(input.directory, "directory"));
  const store = await LocalStepStore.open({ directory, logger, publication: release });
  const run = await store.loadRun(identity.runId);
  requireValue(same(run.identity, identity), "RunIdentityMismatch", "identity");
  return { store, run, identity, revision, stepKey, attempt };
}
function acceptedResult(artifact, response2) {
  if (artifact.kind === "NotificationDelete")
    return decodeNotificationDelete(artifact, response2);
  const received = response2 ?? { isError: true };
  if (artifact.kind === "ListSampleRecords") {
    const decoded2 = decodeSampleRecordsReceipt(artifact, artifact.requestHash, received);
    return decoded2.status === "IdentitiesConfirmed" ? { kind: "SampleRecords", status: "Succeeded", recordIds: decoded2.recordIds, valuesVerified: false, automaticReplay: false } : { kind: "SampleRecords", status: "Unknown", valuesVerified: false, possiblePartialWrite: true, automaticReplay: false };
  }
  if (artifact.kind === "NativeListMaintenance") {
    const decoded2 = decodeNativeListMaintenanceReceipt(artifact, artifact.requestHash, received);
    return { kind: "Maintenance", status: decoded2.status, result: asJson(decoded2), automaticReplay: false };
  }
  const decoded = decodeListChildDraftReceipt(artifact, received);
  return { kind: "ChildDraft", status: decoded.status, result: asJson(decoded), automaticReplay: false };
}
async function executeListWriteCliCommand(command, rawInput, projectRoot, logger, release, approval, signal, services = {}) {
  requireValue(Object.hasOwn(LIST_WRITE_CLI_COMMAND_INPUTS, command), "UnknownListWriteCommand", "command");
  assertJson(rawInput);
  const input = deepFreeze(structuredClone(rawInput));
  exact(input, [...LIST_WRITE_CLI_COMMAND_INPUTS[command]], command === LIST_WRITE_CLI_COMMANDS.accept ? ["directory", "readback"] : ["directory"], "input");
  signal?.throwIfAborted();
  requireValue(release, "VerifiedPluginPublicationRequired", "release");
  assertCliRelease(release, command, input);
  if (command === LIST_WRITE_CLI_COMMANDS.prepare) {
    const context2 = await openContext(input, projectRoot, logger, release, signal), preparation = input.preparation;
    const target = targetOf(preparation);
    const source2 = await sourceFor(preparation, release, services, signal);
    const artifact = await prepareArtifact(preparation, source2, services, signal);
    requirePublishedNotificationAction(release, artifact);
    bindRunStep(context2.run, context2.stepKey, context2.attempt, target, artifact, context2.revision, "Prepare");
    return deepFreeze({
      status: "Prepared",
      requestHash: artifact.requestHash,
      target: artifact.target,
      artifact,
      run: { revision: context2.revision, stepKey: context2.stepKey, attempt: context2.attempt },
      retry: false
    });
  }
  if (command === LIST_WRITE_CLI_COMMANDS.claim) {
    const context2 = await openContext(input, projectRoot, logger, release, signal), preparation = input.preparation;
    const artifact = input.artifact, target = targetOf(preparation);
    bindRunStep(context2.run, context2.stepKey, context2.attempt, target, artifact, context2.revision, "Claim");
    const source2 = await sourceFor(preparation, release, services, signal);
    const rebuilt = await prepareArtifact(preparation, source2, services, signal);
    requireValue(same(rebuilt, artifact), "ListWriteArtifactMismatch", "requestHash");
    requirePublishedNotificationAction(release, rebuilt);
    const proposedBinding = operationBinding(context2, context2.revision, artifact);
    const approved = explicitApproval(approval ?? await services.confirm?.(proposedBinding, signal), proposedBinding, context2.revision);
    signal?.throwIfAborted();
    const journal = await NativeListWriteJournal.open(join2(context2.store.directory, "list-write-journal"));
    const claim = await journal.claim(proposedBinding);
    requireValue(claim, "ListWriteAlreadyClaimed", "attempt");
    requireValue(same(claim.binding, proposedBinding), "ListWriteClaimMismatch", "claim");
    return deepFreeze({ status: "Claimed", claim, approvalRef: approved.actionRef, call: {
      registeredToolName: registeredTool(proposedBinding.tool),
      arguments: asJson(artifact.arguments)
    }, retry: false });
  }
  if (command === LIST_WRITE_CLI_COMMANDS.accept) {
    const context2 = await openContext(input, projectRoot, logger, release, signal), artifact = input.artifact;
    const claim = input.claim, response2 = input.response;
    bindRunStep(context2.run, context2.stepKey, context2.attempt, artifact.target, artifact, context2.revision, "Accept");
    const binding = operationBinding({ identity: context2.identity, stepKey: context2.stepKey, attempt: context2.attempt }, context2.revision, artifact);
    requireValue(same(claim.binding, binding) && typeof claim.actionRef === "string" && claim.actionRef.trim().length > 0, "ListWriteClaimMismatch", "claim");
    const journal = await NativeListWriteJournal.open(join2(context2.store.directory, "list-write-journal"));
    const prior = await journal.inspect(claim);
    requirePublishedNotificationAction(release, artifact);
    requireValue(artifact.kind === "NotificationDelete" || input.readback === void 0, "ListWriteUnexpectedReadback", "readback");
    if (prior.outcome && artifact.kind === "NotificationDelete") {
      requireValue(same(prior.outcome.response, response2), "ListWriteJournalOutcomeMismatch", "response");
      const result2 = object(prior.outcome.result, "result");
      return deepFreeze({ status: result2.status, claim, result: result2, rawResponse: response2, automaticReplay: false });
    }
    const result = acceptedResult(artifact, response2);
    await journal.finish(claim, response2, asJson(result));
    requireValue(!prior.outcome || same(prior.outcome, { response: response2, result: asJson(result) }), "ListWriteJournalOutcomeMismatch", "response");
    return deepFreeze({ status: result.status, claim, result, rawResponse: response2, automaticReplay: false });
  }
  requireValue(false, "UnknownListWriteCommand", "command");
}

// dist/cli/service-portal-lifecycle.js
import { randomUUID } from "node:crypto";
import { join as join3 } from "node:path";
var portalDeclarationDigests = Object.freeze({
  appbuilder_component_get: "sha256:cfa5fb3a3c5e6239ca8188d6f7b050082e9a4ff7d6c02c8e84dc9f99fd2e61e6",
  appbuilder_list_metadata_get: "sha256:64ba24483ea1bdf63998bc36218d319ec7f1c6db5d4e4b4c3543ccab847ffcbe",
  // UAT MCP declaration with the required string type parameter (Bug 26271).
  appbuilder_portal_create: "sha256:5ebe10cd562ef709aa9f2c484cb432c7776a474174eda1ab920cada3ac8e6d9e",
  appbuilder_portal_domain_check: "sha256:bb1109f3115cc1e9f3ac68f8e087ae7e41fe9a2b268bcf3dd753ded799e15f25",
  appbuilder_portal_section_get: "sha256:e1236c8b09a45f8872d82ffd202a64e118bbc1c6f4506e35339f8b76f6fa3a75",
  appbuilder_portal_section_write: "sha256:56858efbd452892a0d7861637dff6a6308dacb0ce37586f70eb15fc95a8c0956",
  appbuilder_portal_summary_get: "sha256:6d9383efc717722cd81c978268a8223d6a94eae054a6976eff47659dbd25c3ac"
});
var portalToolDeclarations = Object.freeze(Object.fromEntries(Object.entries(portalDeclarationDigests).map(([tool, digest]) => [tool, sha256(digest.slice("sha256:".length), tool)])));
var contracts = "service-portal host-contracts";
var commands2 = SERVICE_PORTAL_COMMANDS;
var inputs = SERVICE_PORTAL_COMMAND_INPUTS;
var SERVICE_PORTAL_LIFECYCLE_INPUTS = {
  ...inputs,
  [contracts]: [],
  [commands2.prepare]: [...inputs[commands2.prepare], "portalReads"],
  [commands2.claim]: [...inputs[commands2.claim], "portalReads", "approvedRequestHash"],
  [commands2.accept]: [...inputs[commands2.accept], "requestHash", "actionRef"],
  [commands2.readback]: [...inputs[commands2.readback], "portalReads"]
};
async function executeServicePortalLifecycle(command, raw, openStore, release, signal) {
  requireValue(Object.hasOwn(SERVICE_PORTAL_LIFECYCLE_INPUTS, command) && release && matchesMcpEndpoint(release), "ServicePortalPublicationRequired", "release");
  assertJson(raw);
  const keys2 = SERVICE_PORTAL_LIFECYCLE_INPUTS[command];
  const required2 = command === commands2.claim ? [...inputs[commands2.claim], "approvedRequestHash"] : keys2;
  const optional = command === commands2.claim ? ["directory", "portalReads"] : ["directory"];
  const input = deepFreeze(structuredClone(exact(raw, required2, optional, "input")));
  if (command === contracts)
    return { status: "Ready", declarations: portalToolDeclarations };
  const identity = input.identity;
  checkIdentity(identity);
  const runStore = await openStore(input.directory), run = await runStore.loadRun(identity.runId);
  requireValue(same(run.identity, identity), "PortalRunScopeMismatch", "identity");
  const evidence = input.portalReads ?? [];
  requireValue(Array.isArray(evidence), "PortalOriginalReadsRequired", "portalReads");
  const reads = evidence.map((entry, index) => exact(entry, ["request", "response"], [], "portalReads/" + index));
  const catalog = currentCliResourceCatalog(release);
  const { allowedScopes } = await catalog.resolveInstruction("ServicePortalAgent", command === commands2.accept ? void 0 : signal);
  const observation = (request) => {
    const matches = reads.filter((read) => same(read.request, request));
    requireValue(matches.length === 1, "PortalOriginalReadMissingOrAmbiguous", request.tool);
    return {
      requestHash: portalRequestHash(request),
      connectionHash: portalConnectionHash(connectionOf(identity)),
      response: object(matches[0].response, "response")
    };
  };
  const host = {
    verifiedDeclarationHash: contentHash(portalToolDeclarations),
    async authorizePreparation(scope) {
      const current = await runStore.loadRun(identity.runId);
      requireValue(!current.cancelled && same(current.identity, scope.identity) && current.steps.some((step) => "applicationId" in step.definition.target && step.definition.target.applicationId === scope.applicationId), "PortalRunScopeMismatch", "applicationId");
    },
    async readAuthorized(scope, request) {
      requireValue(scope.applicationId === request.arguments.applicationId, "PortalRunScopeMismatch", "applicationId");
      return observation(request);
    },
    async claimAuthorizedWrite(scope, preparation) {
      requireValue(command === commands2.claim && preparation.requestHash === sha256(input.approvedRequestHash, "approvedRequestHash"), "PortalExplicitApprovalMismatch", "approvedRequestHash");
      return {
        actionRef: randomUUID(),
        requestHash: preparation.requestHash,
        connectionHash: preparation.connectionHash,
        scopeHash: portalExecutionScopeHash(scope)
      };
    },
    async authorizeUnknownReadback(scope) {
      requireValue(command === commands2.readback && same(scope.identity, identity), "PortalReadbackScopeMismatch", "identity");
    }
  };
  const adapter = new ServicePortalCliAdapter(join3(runStore.directory, "service-portal"), host, catalog, allowedScopes);
  const base2 = { identity, approvalRef: input.approvalRef };
  if (command === commands2.claim) {
    const result2 = await adapter.execute(command, base2, signal);
    requireValue(result2 && "request" in result2, "PortalIntentNotClaimable", "approvalRef");
    return { ...result2, status: "Ready", nativeInvocation: { toolName: result2.request.tool, arguments: result2.request.arguments } };
  }
  if (command === commands2.accept) {
    const stored = await adapter.execute(commands2.status, base2);
    requireValue(stored && "claim" in stored && stored.claim?.actionRef === input.actionRef && stored.claim?.requestHash === sha256(input.requestHash, "requestHash"), "PortalHostReceiptScopeMismatch", "actionRef");
    const accepted = await adapter.execute(command, { ...base2, response: input.response });
    requireValue(accepted && "outcome" in accepted && accepted.outcome, "PortalIntentReceiptNotExpected", "response");
    return { status: accepted.outcome.status, record: accepted };
  }
  let intent = input.intent;
  if (command === commands2.prepare) {
    const rawIntent = object(intent, "intent");
    if (rawIntent.kind !== "Initialize" && !Object.hasOwn(rawIntent, "approved")) {
      const app = rawIntent.applicationId;
      const summary2 = observation(portalSummaryRead(app));
      if (rawIntent.kind === "Info") {
        intent = { ...rawIntent, approved: { summary: summary2, info: observation(portalInfoRead(app)) } };
      } else if (rawIntent.kind === "Section" || rawIntent.kind === "NativeGrant") {
        const section = rawIntent.kind === "NativeGrant" ? "Permissions" : object(rawIntent.patch, "patch").section;
        intent = { ...rawIntent, approved: { summary: summary2, section: observation(portalSectionRead(app, section)) } };
      }
    }
  }
  const result = await adapter.execute(command, command === commands2.prepare ? { ...base2, intent } : base2, signal);
  if (command === commands2.prepare && result && "execution" in result) {
    const warnings = previewPortalMenuAccess(connectionOf(identity), result.execution.preparation, observation);
    if (warnings?.length)
      return { ...result, warnings };
  }
  return result ? { ...result } : { status: "NotPrepared" };
}

// dist/cli/workflow-host.js
function approvalStoreRoutes(release) {
  function route(id, enabled) {
    const action = release?.hostActions?.find((item) => item.id === id);
    if (!enabled || !action || !release?.appEnvironment)
      return null;
    const { prepare: prepare2, handoff, claim, accept } = action.path;
    if (![...prepare2, ...handoff ? [handoff] : [], claim, accept].every((command) => release.commands.includes(command)))
      return null;
    return action;
  }
  return {
    create: route("ApprovalWorkflow/Create", release?.capabilities.workflowStandaloneCreate === true),
    publish: route("ApprovalWorkflow/Publish", release?.capabilities.workflowMinimalLifecycle?.available === true)
  };
}
var prepare = "workflow store-prepare-host-draft-edit";
var restore = "workflow host-restore-draft-edit";
var submit = "workflow host-submit-draft-edit";
var reconcile = "workflow host-reconcile-draft-edit";
var WORKFLOW_MCP_DRAFT_PREPARE = "workflow mcp-prepare-draft-edit";
var mcpClaim = "workflow mcp-claim-draft-edit";
var mcpAccept = "workflow mcp-accept-draft-edit";
var base = ["identity", "revision"];
var source = [...base, "stepKey", "attempt"];
var scoped = [...source, "workflowAllowedScopes"];
var mcpAcceptRequired = [...scoped, "actionRef", "response"];
var scheduledTarget = ["identity", "scheduledPublicationTarget"];
var scheduled = SCHEDULED_PUBLICATION_COMMANDS;
var listPublication = {
  prepare: "bundle publication-prepare",
  claim: "bundle publication-claim",
  accept: "bundle publication-accept",
  status: "bundle publication-status"
};
var listTarget = ["identity", "listPublicationTarget"];
var listPublicationInputs = {
  [listPublication.prepare]: [...listTarget, "listPublicationRead"],
  [listPublication.claim]: [...listTarget, "approvedRequestHash"],
  [listPublication.accept]: [...listTarget, "actionRef", "requestHash", "response"],
  [listPublication.status]: listTarget
};
var scheduledInputs = {
  [scheduled.prepare]: [...scheduledTarget, "scheduledPublicationRead"],
  [scheduled.claim]: [...scheduledTarget, "approvedRequestHash"],
  [scheduled.accept]: [...scheduledTarget, "actionRef", "requestHash", "response"],
  [scheduled.status]: scheduledTarget
};
var WORKFLOW_HOST_COMMAND_INPUTS = deepFreeze({
  ...scheduledInputs,
  ...listPublicationInputs,
  [WORKFLOW_SAVE_HOST_COMMAND]: [...base, "action", "workflowAllowedScopes"],
  [WORKFLOW_LIFECYCLE_HOST_COMMAND]: [...base, "workflowAllowedScopes"],
  [WORKFLOW_PUBLISH_COMMAND]: source,
  [WORKFLOW_PUBLICATION_STATUS_COMMAND]: source,
  [prepare]: [...scoped, "workflowParentApp", "workflowDraftEdit"],
  [restore]: scoped,
  [submit]: scoped,
  [reconcile]: scoped,
  [WORKFLOW_MCP_DRAFT_PREPARE]: [...scoped, "workflowParentApp", "workflowDraftEdit", "workflowDraftReads"],
  [mcpClaim]: [...scoped, "workflowDraftReads", "approvedRequestHash"],
  [mcpAccept]: [...mcpAcceptRequired, "readbackResponse"]
});
function isWorkflowHostCommand(command) {
  return Object.hasOwn(WORKFLOW_HOST_COMMAND_INPUTS, command);
}
function need3(value, field) {
  requireValue(value !== void 0 && value !== null, "MissingInput", field);
  return value;
}
function observedSave(run, stepKey) {
  const step = run.steps.find((item) => item.definition.stepKey === stepKey);
  requireValue(step, "WorkflowHostClaimMismatch", "step");
  const attempt = currentAttempt(step);
  return { status: attempt.result?.status ?? attempt.state, result: attempt.result ?? null, revision: run.revision };
}
async function executeWorkflowHostCommand(command, raw, openStore, release, hosts, signal) {
  assertJson(raw);
  const optional = ["directory"];
  if (command === prepare)
    optional.push("workflowDraftConfirmedCreate");
  if (command === mcpAccept)
    optional.push("readbackResponse");
  if (command === mcpClaim)
    optional.push("workflowDraftReads");
  const required2 = command === mcpAccept ? mcpAcceptRequired : WORKFLOW_HOST_COMMAND_INPUTS[command].filter((key) => !optional.includes(key));
  const input = deepFreeze(structuredClone(exact(raw, required2, optional, "input")));
  requireValue(release, "WorkflowPublicationRequired", "verifiedPluginRelease");
  assertCliRelease(release, command, { identity: input.identity });
  const listWorkflow = Object.hasOwn(listPublicationInputs, command);
  if (listWorkflow || Object.hasOwn(scheduledInputs, command)) {
    const commands3 = listWorkflow ? listPublication : scheduled;
    const { directory, identity: identity2, [listWorkflow ? "listPublicationTarget" : "scheduledPublicationTarget"]: target, [listWorkflow ? "listPublicationRead" : "scheduledPublicationRead"]: read, approvedRequestHash, actionRef, requestHash, response: response2 } = input;
    requireValue(matchesMcpEndpoint(release), "ScheduledPublicationHostMismatch", "release");
    exact(target, listWorkflow ? ["applicationId", "workflowId", "key", "listId"] : ["applicationId", "workflowId", "key"], [], "target");
    const store2 = new ScheduledWorkflowPublicationStore(await openStore(directory));
    if (command === commands3.prepare)
      return { status: "Prepared", preparation: await store2.prepare(identity2, target, read, signal) };
    if (command === commands3.accept)
      return store2.accept(identity2, target, actionRef, requestHash, response2);
    if (command === commands3.status)
      return store2.status(identity2, target);
    const claim = await store2.claim(identity2, target, approvedRequestHash, signal);
    return {
      status: "Ready",
      ...claim,
      call: { registeredToolName: claim.request.registeredToolName, arguments: claim.request.arguments },
      nativeInvocation: { toolName: "appbuilder_component_publish", arguments: claim.request.arguments }
    };
  }
  signal?.throwIfAborted();
  const { identity, revision, workflowAllowedScopes } = input;
  requireValue(Number.isSafeInteger(revision) && revision > 0, "InvalidInput", "revision");
  const actions = hosts.workflowActions;
  if (command === WORKFLOW_SAVE_HOST_COMMAND || command === WORKFLOW_LIFECYCLE_HOST_COMMAND) {
    requireValue(actions, "WorkflowActionHostRequired", "host");
    const scopes2 = need3(workflowAllowedScopes, "workflowAllowedScopes");
    const executor = new WorkflowHostExecutor(identity, release, actions, hosts.workflow);
    const store2 = await openStore(input.directory);
    if (command === WORKFLOW_SAVE_HOST_COMMAND) {
      const action = need3(input.action, "action");
      const result3 = await executor.submitDraft(store2, revision, action, scopes2, signal);
      return observedSave(result3.run, action.stepKey);
    }
    const result2 = await executor.lifecycleNext(store2, revision, scopes2, signal);
    const summary2 = "calls" in result2.summary ? { ...result2.summary, calls: result2.summary.calls.map(({ phase, result: result3 }) => ({ phase, status: result3?.status ?? "Unknown" })) } : result2.summary;
    return { ...summary2, revision: result2.run.revision };
  }
  const stepKey = need3(input.stepKey, "stepKey"), attempt = need3(input.attempt, "attempt");
  requireValue(typeof stepKey === "string" && stepKey.length > 0 && Number.isSafeInteger(attempt) && attempt > 0, "InvalidInput", "source");
  if (command === WORKFLOW_PUBLISH_COMMAND || command === WORKFLOW_PUBLICATION_STATUS_COMMAND) {
    const host = actions && ("withCurrentWorkflowDraft" in actions || "readWorkflowDraft" in actions) ? actions : void 0;
    requireValue(command !== WORKFLOW_PUBLISH_COMMAND || host, "WorkflowPublicationHostRequired", "host");
    const adapter2 = new WorkflowPublicationStore(identity, release, host), store2 = await openStore(input.directory);
    const record = command === WORKFLOW_PUBLISH_COMMAND ? await adapter2.publish(store2, revision, stepKey, attempt, signal) : await adapter2.status(store2, revision, stepKey, attempt, signal);
    return record ? {
      status: record.observation.status,
      actionRef: record.action.actionRef,
      requestHash: record.action.requestHash,
      baselineHash: record.baselineHash,
      observation: record.observation
    } : { status: "NotClaimed" };
  }
  if (command === WORKFLOW_MCP_DRAFT_PREPARE || command === mcpClaim || command === mcpAccept) {
    const scopes2 = need3(workflowAllowedScopes, "workflowAllowedScopes"), store2 = await openStore(input.directory);
    if (command === WORKFLOW_MCP_DRAFT_PREPARE) {
      const edit = need3(input.workflowDraftEdit, "workflowDraftEdit");
      requireValue(edit.kind === "ScheduledDefinition" || edit.kind === "Approval" && edit.nodeContextRef === void 0 && (Array.isArray(edit.nodes) || edit.nodes === void 0 && (edit.variables !== void 0 || edit.forms !== void 0 || edit.listFieldAdditions !== void 0)) && (edit.forms === void 0 || Array.isArray(edit.forms)), "WorkflowDraftGraphRequired", "workflowDraftEdit");
      const reads = need3(input.workflowDraftReads, "workflowDraftReads");
      const access = edit.kind === "ScheduledDefinition" ? { baselineRead: reads.baselineRead } : workflowDraftMcpAccess(reads);
      const adapter3 = new NativeWorkflowDraftEditStoreAdapter(identity, release, {
        withAuthorizedDraft: (request2, use) => {
          requireValue(request2.intent === "Prepare", "WorkflowDraftEditBindingRequired", "intent");
          return use(access);
        }
      });
      const run = await adapter3.prepare(store2, revision, stepKey, attempt, currentCliResourceCatalog(release), need3(input.workflowParentApp, "workflowParentApp"), edit, void 0, scopes2, signal);
      const request = await store2.restoreFixedRequest(identity, run.revision, stepKey, attempt, signal);
      return { status: "Prepared", revision: run.revision, requestHash: request.requestHash };
    }
    const adapter2 = new NativeWorkflowDraftEditStoreAdapter(identity, release);
    if (command === mcpClaim)
      return { status: "Ready", ...await adapter2.claimMcpEdit(store2, revision, stepKey, attempt, scopes2, need3(input.approvedRequestHash, "approvedRequestHash"), input.workflowDraftReads, signal) };
    const result2 = await adapter2.acceptMcpEdit(store2, revision, stepKey, attempt, scopes2, need3(input.actionRef, "actionRef"), need3(input.response, "response"), void 0, signal);
    return observedSave(result2.run, stepKey);
  }
  requireValue(hosts.workflowDraftEdits, "WorkflowDraftEditHostRequired", "host");
  const adapter = new NativeWorkflowDraftEditStoreAdapter(identity, release, hosts.workflowDraftEdits, hosts.workflow);
  const scopes = need3(workflowAllowedScopes, "workflowAllowedScopes"), store = await openStore(input.directory);
  if (command === prepare) {
    const run = await adapter.prepare(store, revision, stepKey, attempt, currentCliResourceCatalog(release), need3(input.workflowParentApp, "workflowParentApp"), need3(input.workflowDraftEdit, "workflowDraftEdit"), input.workflowDraftConfirmedCreate, scopes, signal);
    return { status: "Prepared", revision: run.revision };
  }
  if (command === restore) {
    const restored = await adapter.restore(store, revision, stepKey, attempt, scopes, signal);
    return { status: restored.state.state, requestHash: restored.request.requestHash, revision: restored.run.revision };
  }
  if (command === reconcile)
    return adapter.reconcileUnknown(store, revision, stepKey, attempt, scopes, signal);
  const result = await adapter.submitOnce(store, revision, stepKey, attempt, scopes, signal);
  return observedSave(result.run, stepKey);
}

// dist/cli/app-chat-host.js
var APP_CHAT_HOST_COMMAND = "app host-direct";
var APP_CHAT_HOST_COMMAND_INPUTS = ["identity", "applicationId", "stepKey", "attempt", "appChatRoute"];
async function executeAppChatHostCommand(raw, release, services, signal) {
  assertJson(raw);
  const input = deepFreeze(structuredClone(exact(raw, [...APP_CHAT_HOST_COMMAND_INPUTS], [], "input")));
  requireValue(release, "AppPublicationRequired", "release");
  assertCliRelease(release, APP_CHAT_HOST_COMMAND, input);
  const publication = captureAppPluginPublication(release);
  const applicationId = int64(input.applicationId, "applicationId"), actionKey = text(input.stepKey, "stepKey"), attempt = input.attempt;
  const requestedScope = fixedAppEngineScope({ identity: input.identity, applicationId, appId: publication.parameters.appId });
  requireValue(typeof attempt === "number" && Number.isSafeInteger(attempt) && attempt > 0, "InvalidInput", "attempt");
  const route = object(input.appChatRoute, "appChatRoute");
  const host = services.appChat;
  requireValue(host, "TrustedHostUnavailable", APP_CHAT_HOST_COMMAND);
  signal?.throwIfAborted();
  const scope = fixedAppEngineScope(await host.currentScope(signal));
  assertJson(scope);
  assertJson(requestedScope);
  requireValue(canonicalJson(scope) === canonicalJson(requestedScope), "AppChatHostScopeMismatch", "scope");
  signal?.throwIfAborted();
  const result = await dispatchAppChatDirectRoute(host, { scope, actionKey, attempt }, route, signal);
  return { status: "Ready", ...result };
}

// dist/cli/standalone-workflow-artifacts.js
async function executeStandaloneWorkflowExpression(raw, release, signal) {
  requireValue(release, "WorkflowPublicationRequired", "release");
  const input = exact(raw, ["workflowExpression"], [], "input");
  assertCliRelease(release, "workflow compile-expression", input);
  const { expressionMode, frames = [], segments } = exact(input.workflowExpression, ["expressionMode", "segments"], ["frames"], "workflowExpression");
  requireValue(expressionMode === "flow" || expressionMode === "email", "ExpressionModeInvalid", "workflowExpression.expressionMode");
  assertJson(segments);
  const submission = { expressionMode, segments: structuredClone(segments) };
  requireValue(Array.isArray(frames), "ExpressionContextMismatch", "workflowExpression.frames");
  const context2 = frames.map((value, index) => {
    const frame = exact(value, ["kind"], ["data", "objectKey"], `workflowExpression.frames[${index}]`);
    const { kind, data, objectKey } = frame;
    requireValue(typeof kind === "string" && kind.length > 0 && (objectKey === void 0 || objectKey === null || typeof objectKey === "string"), "ExpressionContextMismatch", `workflowExpression.frames[${index}]`);
    if (data !== void 0)
      assertJson(data);
    return { kind, ...objectKey !== void 0 ? { objectKey } : {}, ...data !== void 0 ? { data: structuredClone(data) } : {} };
  });
  const { resources } = await readCompleteWorkflowExpressionResources(currentCliResourceCatalog(release), signal);
  const validation = evaluateStandaloneWorkflowExpression(resources, submission, context2);
  return { status: validation.accepted ? "Ready" : "Failed", validation, nativeSubmit: false };
}

// dist/runtime/workbuddy-local/workflow.js
import { randomUUID as randomUUID2 } from "node:crypto";
async function preparePublishedApprovalWorkflow(resourceCatalog, input, signal) {
  const { resources } = await readCompleteWorkflowResources(resourceCatalog, ["workflow", "control"], signal);
  try {
    return await prepareLocalApprovalWorkflow(input, resources, randomUUID2, async (source2) => {
      const result = await validatePublishedCustomCode(resourceCatalog, "component", source2, signal);
      requireValue(result.valid && result.compiledCode, "WorkflowComponentCompilationFailed", result.diagnostics.map((item) => item.code + ": " + item.message).join(", "));
      return result.compiledCode;
    });
  } catch (error) {
    if (error instanceof FormMutationError)
      throw new ProtocolError(error.code ?? "workflow_form_build_failed", error.message);
    throw error;
  }
}

// dist/cli/main.js
function summary(run) {
  const attempts = run.steps.map(currentAttempt);
  const status = attempts.some((a) => a.state === "WaitingManual") ? "Unknown" : run.cancelled ? "Cancelled" : attempts.some((a) => a.state === "Submitting") ? "Accepted" : attempts.some((a) => a.state === "Failed") ? "Failed" : attempts.every((a) => a.state === "Succeeded") ? "Succeeded" : "Ready";
  return {
    status,
    retryDisposition: ["Unknown", "Accepted"].includes(status) ? "manual" : "none",
    runId: run.identity.runId,
    planRef: run.identity.planRef,
    planHash: run.identity.planHash,
    revision: run.revision,
    cancelled: run.cancelled,
    steps: run.steps.map((step) => {
      const a = currentAttempt(step);
      return {
        stepKey: step.definition.stepKey,
        attempt: a.attempt,
        operationId: a.operationId,
        state: a.state,
        evidenceLevel: a.evidenceLevel,
        ...a.prepared?.objectPlanHash ? { objectPlanHash: a.prepared.objectPlanHash } : {},
        ...a.prepared ? {
          artifactHash: a.prepared.kind === "PreparedView" ? a.prepared.view.artifactHash : a.prepared.request.requestHash,
          payloadHash: a.prepared.payloadHash,
          snapshotRefs: a.prepared.snapshots.map((s) => s.ref)
        } : {},
        ...a.fileAction ? { actionRef: a.fileAction.actionRef } : {},
        ...a.result ? { result: a.result } : {},
        ...a.pausedBy ? { pausedBy: a.pausedBy } : {}
      };
    })
  };
}
function exitCode(status) {
  return status === "Accepted" ? 2 : ["Unknown", "WaitingIdentity"].includes(String(status)) ? 3 : status === "Unsupported" ? 4 : ["Failed", "Cancelled", "RepairRequired"].includes(String(status)) ? 1 : 0;
}
function required(value, path) {
  requireValue(value !== void 0, "MissingInput", path);
  return value;
}
var keys = {
  ...SERVICE_PORTAL_LIFECYCLE_INPUTS,
  ...SCOPED_REPORT_LIFECYCLE_INPUTS,
  ...LIST_WRITE_CLI_COMMAND_INPUTS,
  [LIST_WRITE_CLI_COMMANDS.claim]: [...LIST_WRITE_CLI_COMMAND_INPUTS[LIST_WRITE_CLI_COMMANDS.claim], "approvedRequestHash"],
  [LIST_WRITE_CLI_COMMANDS.accept]: [...LIST_WRITE_CLI_COMMAND_INPUTS[LIST_WRITE_CLI_COMMANDS.accept], "readback"],
  ...AGENT_RUNTIME_COMMAND_INPUTS,
  ...BUSINESS_COMPONENT_COMMAND_INPUTS,
  ...OBJECT_PLAN_COMMAND_INPUTS,
  ...managedUpdateInputs,
  ...WORKFLOW_HOST_COMMAND_INPUTS,
  [APP_CHAT_HOST_COMMAND]: APP_CHAT_HOST_COMMAND_INPUTS,
  "permissions store-capabilities": ["identity"],
  "permissions store-prepare": ["identity", "revision", "stepKey", "attempt", "permissionInput", "permissionTools"],
  "permissions store-verify": ["identity", "revision", "stepKey", "attempt", "response"],
  "permissions store-restore": ["identity", "revision", "stepKey", "attempt"],
  "permissions store-handoff": ["identity", "revision", "stepKey", "attempt"],
  "permissions store-dispatch-gate": ["identity", "revision", "action"],
  "permissions store-accept-response": ["identity", "revision", "action", "response"],
  "permissions store-readback": ["identity", "revision", "stepKey", "attempt"],
  "permissions store-accept-readback": ["identity", "revision", "action", "response"],
  "permissions store-new-attempt": ["identity", "revision", "stepKey", "attempt"],
  "release status": ["availableHostTools"],
  "agent store-prepare-save-create": ["identity", "revision", "stepKey", "attempt", "akAgentSource", "akAgentAllowedScopes", "akAgentParentApp", "akAgentSaveInput"],
  "agent store-prepare-save-update": ["identity", "revision", "stepKey", "attempt", "akAgentSource", "akAgentAllowedScopes", "akAgentParentApp", "akAgentSaveInput"],
  "agent store-save-handoff": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "agent store-save-dispatch-gate": ["identity", "revision", "action", "akAgentAllowedScopes"],
  "agent store-accept-save-response": ["identity", "revision", "action", "response", "akAgentAllowedScopes"],
  "agent store-confirmed-save": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "copilot store-prepare-save-create": ["identity", "revision", "stepKey", "attempt", "akAgentSource", "akAgentAllowedScopes", "akAgentParentApp", "akAgentSaveInput"],
  "copilot store-prepare-save-update": ["identity", "revision", "stepKey", "attempt", "akAgentSource", "akAgentAllowedScopes", "akAgentParentApp", "akAgentSaveInput"],
  "copilot store-save-handoff": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "copilot store-save-dispatch-gate": ["identity", "revision", "action", "akAgentAllowedScopes"],
  "copilot store-accept-save-response": ["identity", "revision", "action", "response", "akAgentAllowedScopes"],
  "copilot store-confirmed-save": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "agent store-capabilities": ["identity"],
  "agent store-restore": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "agent store-simulation-handoff": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "agent store-claim-simulation": ["identity", "revision", "action", "akAgentAllowedScopes"],
  "agent store-dispatch-gate": ["identity", "revision", "action", "akAgentAllowedScopes"],
  "agent store-accept-simulated-response": ["identity", "revision", "action", "response", "akAgentAllowedScopes"],
  "agent store-prepare-update": ["identity", "revision", "stepKey", "attempt", "akAgentSource", "akAgentAllowedScopes", "akAgentParentApp", "agentUpdateInput"],
  "agent capabilities": ["akAgentConnection"],
  "agent submit-handoff": ["akAgentConnection"],
  "agent prepare-create": ["akAgentConnection", "agentCreateInput", "akAgentSource", "akAgentAllowedScopes"],
  "agent prepare-update": ["akAgentConnection", "agentUpdateInput", "akAgentSource", "akAgentAllowedScopes"],
  "agent prepare-create-snapshot": ["akAgentConnection", "agentCreateInput", "akAgentSource", "akAgentAllowedScopes"],
  "agent prepare-update-snapshot": ["akAgentConnection", "agentUpdateInput", "akAgentSource", "akAgentAllowedScopes"],
  "agent restore-preparation": ["akAgentConnection", "akAgentSnapshot", "akAgentSource", "akAgentAllowedScopes"],
  "copilot store-capabilities": ["identity"],
  "copilot store-restore": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "copilot store-simulation-handoff": ["identity", "revision", "stepKey", "attempt", "akAgentAllowedScopes"],
  "copilot store-claim-simulation": ["identity", "revision", "action", "akAgentAllowedScopes"],
  "copilot store-dispatch-gate": ["identity", "revision", "action", "akAgentAllowedScopes"],
  "copilot store-accept-simulated-response": ["identity", "revision", "action", "response", "akAgentAllowedScopes"],
  "copilot store-prepare-update": ["identity", "revision", "stepKey", "attempt", "akAgentSource", "akAgentAllowedScopes", "akAgentParentApp", "copilotUpdateInput"],
  "copilot capabilities": ["akAgentConnection"],
  "copilot submit-handoff": ["akAgentConnection"],
  "copilot prepare-create": ["akAgentConnection", "copilotCreateInput", "akAgentSource", "akAgentAllowedScopes"],
  "copilot prepare-update": ["akAgentConnection", "copilotUpdateInput", "akAgentSource", "akAgentAllowedScopes"],
  "copilot prepare-create-snapshot": ["akAgentConnection", "copilotCreateInput", "akAgentSource", "akAgentAllowedScopes"],
  "copilot prepare-update-snapshot": ["akAgentConnection", "copilotUpdateInput", "akAgentSource", "akAgentAllowedScopes"],
  "copilot restore-preparation": ["akAgentConnection", "akAgentSnapshot", "akAgentSource", "akAgentAllowedScopes"],
  "dashboard capabilities": ["dashboardConnection"],
  "dashboard prepare-create": ["dashboardConnection", "dashboardCreateInput", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard prepare-update": ["dashboardConnection", "dashboardUpdateInput", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard submit-handoff": ["dashboardConnection"],
  "dashboard prepare-create-snapshot": ["dashboardConnection", "dashboardCreateInput", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard prepare-update-snapshot": ["dashboardConnection", "dashboardUpdateInput", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard restore-preparation": ["dashboardConnection", "dashboardSnapshot", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard prepare-native-update": ["dashboardConnection", "dashboardNativeInput", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard restore-native-context": ["dashboardConnection", "dashboardPreparation", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard store-prepare-save-create": ["identity", "revision", "stepKey", "attempt", "dashboardSaveInput", "dashboardParentApp", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard store-prepare-save-update": ["identity", "revision", "stepKey", "attempt", "dashboardSaveInput", "dashboardParentApp", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard store-save-handoff": ["identity", "revision", "stepKey", "attempt", "dashboardAllowedScopes"],
  "dashboard store-save-dispatch-gate": ["identity", "revision", "action", "dashboardAllowedScopes"],
  "dashboard store-accept-save-response": ["identity", "revision", "action", "response", "dashboardAllowedScopes"],
  "dashboard store-confirmed-save": ["identity", "revision", "stepKey", "attempt", "dashboardAllowedScopes"],
  "dashboard store-capabilities": ["identity"],
  "dashboard store-prepare-update": ["identity", "revision", "stepKey", "attempt", "dashboardNativeInput", "dashboardParentApp", "dashboardSource", "dashboardAllowedScopes"],
  "dashboard store-restore": ["identity", "revision", "stepKey", "attempt", "dashboardAllowedScopes"],
  "dashboard store-simulation-handoff": ["identity", "revision", "stepKey", "attempt", "dashboardAllowedScopes"],
  "dashboard store-claim-simulation": ["identity", "revision", "action", "dashboardAllowedScopes"],
  "dashboard store-accept-simulated-response": ["identity", "revision", "action", "response", "dashboardAllowedScopes"],
  "dashboard store-dispatch-gate": ["identity", "revision", "action", "dashboardAllowedScopes"],
  "data-report prepare-parent-create": ["dataReportConnection", "dataReportParentInput", "dataReportSource", "dataReportAllowedScopes"],
  "data-report prepare-parent-rename": ["dataReportConnection", "dataReportParentInput", "dataReportSource", "dataReportAllowedScopes"],
  "data-report restore-parent-context": ["dataReportConnection", "dataReportParentContext", "dataReportSource", "dataReportAllowedScopes"],
  "data-report store-prepare-parent-create": ["identity", "revision", "stepKey", "attempt", "dataReportParentInput", "dataReportParentApp", "dataReportSource", "dataReportAllowedScopes"],
  "data-report store-prepare-parent-rename": ["identity", "revision", "stepKey", "attempt", "dataReportParentInput", "dataReportParentApp", "dataReportSource", "dataReportAllowedScopes"],
  "data-report capabilities": ["dataReportConnection"],
  "data-report prepare-graph": ["dataReportSource", "dataReportAllowedScopes", "dataReportGraphInput"],
  "data-report graph-source-preflight": ["response"],
  "data-report prepare-graph-save": ["dataReportSource", "dataReportAllowedScopes", "dataReportGraphSaveInput"],
  "data-report prepare-create": ["dataReportConnection", "dataReportCreateInput", "dataReportSource", "dataReportAllowedScopes"],
  "data-report prepare-update": ["dataReportConnection", "dataReportUpdateInput", "dataReportSource", "dataReportAllowedScopes"],
  "data-report prepare-create-snapshot": ["dataReportConnection", "dataReportCreateInput", "dataReportSource", "dataReportAllowedScopes"],
  "data-report prepare-update-snapshot": ["dataReportConnection", "dataReportUpdateInput", "dataReportSource", "dataReportAllowedScopes"],
  "data-report restore-preparation": ["dataReportConnection", "dataReportSnapshot", "dataReportSource", "dataReportAllowedScopes"],
  "data-report prepare-native-update": ["dataReportConnection", "dataReportNativeInput", "dataReportSource", "dataReportAllowedScopes"],
  "data-report restore-native-context": ["dataReportConnection", "dataReportPreparation", "dataReportSource", "dataReportAllowedScopes"],
  "data-report store-prepare-draft-create": ["identity", "revision", "stepKey", "attempt", "dataReportDraftInput", "dataReportParentApp", "dataReportSource", "dataReportAllowedScopes"],
  "data-report store-prepare-draft-rename": ["identity", "revision", "stepKey", "attempt", "dataReportDraftInput", "dataReportParentApp", "dataReportSource", "dataReportAllowedScopes"],
  "data-report store-draft-handoff": ["identity", "revision", "stepKey", "attempt", "dataReportAllowedScopes"],
  "data-report store-draft-dispatch-gate": ["identity", "revision", "action", "dataReportAllowedScopes"],
  "data-report store-accept-draft-response": ["identity", "revision", "action", "response", "dataReportAllowedScopes"],
  "data-report store-confirmed-draft": ["identity", "revision", "stepKey", "attempt", "dataReportAllowedScopes"],
  "data-report store-capabilities": ["identity"],
  "data-report store-prepare-update": ["identity", "revision", "stepKey", "attempt", "dataReportNativeInput", "dataReportParentApp", "dataReportSource", "dataReportAllowedScopes"],
  "data-report store-restore": ["identity", "revision", "stepKey", "attempt", "dataReportAllowedScopes"],
  "data-report store-simulation-handoff": ["identity", "revision", "stepKey", "attempt", "dataReportAllowedScopes"],
  "data-report store-claim-simulation": ["identity", "revision", "action", "dataReportAllowedScopes"],
  "data-report store-accept-simulated-response": ["identity", "revision", "action", "response", "dataReportAllowedScopes"],
  "data-report store-dispatch-gate": ["identity", "revision", "action", "dataReportAllowedScopes"],
  "data-report submit-handoff": ["dataReportConnection"],
  "form-report capabilities": ["formReportConnection"],
  "form-report prepare-create": ["formReportConnection", "formReportCreateInput", "formReportSource", "formReportAllowedScopes"],
  "form-report prepare-update": ["formReportConnection", "formReportUpdateInput", "formReportSource", "formReportAllowedScopes"],
  "form-report prepare-create-snapshot": ["formReportConnection", "formReportCreateInput", "formReportSource", "formReportAllowedScopes"],
  "form-report prepare-update-snapshot": ["formReportConnection", "formReportUpdateInput", "formReportSource", "formReportAllowedScopes"],
  "form-report restore-preparation": ["formReportConnection", "formReportSnapshot", "formReportSource", "formReportAllowedScopes"],
  "form-report prepare-native-update": ["formReportConnection", "formReportNativeInput", "formReportSource", "formReportAllowedScopes"],
  "form-report restore-native-context": ["formReportConnection", "formReportPreparation", "formReportSource", "formReportAllowedScopes"],
  "form-report prepare-real-create": ["formReportConnection", "formReportRealCreateInput", "formReportSource", "formReportAllowedScopes"],
  "form-report prepare-real-update": ["formReportConnection", "formReportRealUpdateInput", "formReportSource", "formReportAllowedScopes"],
  "form-report restore-real-context": ["formReportConnection", "formReportRealContext", "formReportSource", "formReportAllowedScopes"],
  "form-report store-prepare-real-create": ["identity", "revision", "stepKey", "attempt", "formReportRealCreateInput", "formReportParentApp", "formReportSource", "formReportAllowedScopes"],
  "form-report store-prepare-real-update": ["identity", "revision", "stepKey", "attempt", "formReportRealUpdateInput", "formReportParentApp", "formReportSource", "formReportAllowedScopes"],
  "form-report store-prepare-status-repair": ["identity", "revision", "stepKey", "attempt", "formReportAllowedScopes", "formReportSource", "formReportParentApp", "formReportStatusRepairInput"],
  "form-report store-prepare-draft-create": ["identity", "revision", "stepKey", "attempt", "formReportAllowedScopes", "formReportDraftCreateInput", "formReportDraftComponents", "formReportDraftAllocation", "formReportSource", "formReportParentApp"],
  "form-report store-prepare-draft-rename": ["identity", "revision", "stepKey", "attempt", "formReportAllowedScopes", "formReportDraftRenameInput", "formReportSource", "formReportParentApp"],
  "form-report store-draft-handoff": ["identity", "revision", "stepKey", "attempt", "formReportAllowedScopes"],
  "form-report store-confirmed-draft": ["identity", "revision", "stepKey", "attempt", "formReportAllowedScopes"],
  "form-report store-draft-dispatch-gate": ["identity", "revision", "action", "formReportAllowedScopes"],
  "form-report store-accept-draft-response": ["identity", "revision", "action", "formReportAllowedScopes", "response"],
  "form-report store-capabilities": ["identity"],
  "form-report store-prepare-update": ["identity", "revision", "stepKey", "attempt", "formReportNativeInput", "formReportParentApp", "formReportSource", "formReportAllowedScopes"],
  "form-report store-restore": ["identity", "revision", "stepKey", "attempt", "formReportAllowedScopes"],
  "form-report store-simulation-handoff": ["identity", "revision", "stepKey", "attempt", "formReportAllowedScopes"],
  "form-report store-claim-simulation": ["identity", "revision", "action", "formReportAllowedScopes"],
  "form-report store-accept-simulated-response": ["identity", "revision", "action", "response", "formReportAllowedScopes"],
  "form-report store-dispatch-gate": ["identity", "revision", "action", "formReportAllowedScopes"],
  "form-report submit-handoff": ["formReportConnection"],
  "document capabilities": ["identity"],
  "document prepare": ["identity", "revision", "stepKey", "attempt", "documentInput", "documentReads", "snapshots"],
  "document restore-prepared": ["identity", "revision", "stepKey", "attempt"],
  "document verify-create": ["identity", "revision", "stepKey", "attempt", "documentReadback"],
  "document submit-handoff": ["identity", "revision", "stepKey", "attempt"],
  "document dispatch-gate": ["identity", "revision", "action"],
  "document accept-response": ["identity", "revision", "action", "response"],
  "app store-prepare-create": ["identity", "revision", "stepKey", "appSource", "appAllowedScopes", "appReads", "appCreateInput"],
  "app store-prepare-settings": ["identity", "revision", "stepKey", "appSource", "appAllowedScopes", "appSettingsInput", "response"],
  "app store-prepare-resources": ["identity", "revision", "stepKey", "appSource", "appAllowedScopes", "appResourceInput", "appResourceBaseline"],
  "app store-submit-handoff": ["identity", "revision", "stepKey", "attempt", "appAllowedScopes", "response", "compactAppResult"],
  "app store-dispatch-gate": ["identity", "revision", "action", "appAllowedScopes", "compactAppResult", "availableHostTools"],
  "app store-accept-response": ["identity", "revision", "action", "response", "appAllowedScopes"],
  "app store-resolve-identity": ["identity", "revision", "stepKey", "response"],
  "app store-confirmed-identity": ["identity", "stepKey"],
  "app capabilities": ["appConnection"],
  "scheduled decode": ["scheduledResource"],
  "bundle decode": ["bundleResource"],
  "bundle store-capabilities": ["identity"],
  "bundle store-prepare-update": ["identity", "revision", "stepKey", "attempt", "bundleStoreSource", "bundleStoreScopes", "bundleStoreParentApp", "bundleStoreTarget", "bundleStorePreparation"],
  "bundle store-prepare-create": ["identity", "revision", "stepKey", "attempt", "bundleStoreSource", "bundleStoreScopes", "bundleStoreParentApp", "bundleStoreTarget", "bundleStorePreparation"],
  "bundle store-restore": ["identity", "revision", "stepKey", "attempt", "bundleStoreScopes"],
  "bundle store-submit-handoff": ["identity", "revision", "stepKey", "attempt", "bundleStoreScopes"],
  "bundle store-dispatch-gate": ["identity", "revision", "action", "bundleStoreScopes", "freshBundle"],
  "bundle store-accept-response": ["identity", "revision", "action", "response", "bundleStoreScopes"],
  "bundle store-confirmed-source": ["identity", "revision", "stepKey", "attempt", "bundleStoreScopes"],
  "workflow store-capabilities": ["identity"],
  "workflow store-prepare-create": ["identity", "revision", "stepKey", "attempt", "workflowSource", "workflowAllowedScopes", "workflowParentApp", "workflowReads", "workflowCreateInput"],
  "workflow store-prepare-rename": ["identity", "revision", "stepKey", "attempt", "workflowSource", "workflowAllowedScopes", "workflowParentApp", "workflowRenameInput"],
  "workflow store-prepare-native-create": ["identity", "revision", "stepKey", "attempt", "workflowSource", "workflowAllowedScopes", "workflowParentApp", "workflowReads", "workflowCreateInput"],
  "workflow store-prepare-native-rename": ["identity", "revision", "stepKey", "attempt", "workflowSource", "workflowAllowedScopes", "workflowParentApp", "workflowRenameInput"],
  "workflow store-submit-handoff": ["identity", "revision", "stepKey", "attempt", "workflowAllowedScopes"],
  "workflow store-accept-response": ["identity", "revision", "action", "response", "workflowAllowedScopes"],
  "workflow store-confirmed-source": ["identity", "revision", "stepKey", "attempt", "workflowAllowedScopes"],
  "workflow store-lifecycle-initialize": ["identity", "revision", "stepKey", "attempt", "workflowAllowedScopes", "workflowLifecycleInput"],
  "workflow store-lifecycle-next": ["identity", "revision", "workflowAllowedScopes"],
  "workflow store-lifecycle-accept": ["identity", "revision", "workflowAllowedScopes", "lifecycleActionRef", "response"],
  "workflow store-restore": ["identity", "revision", "stepKey", "attempt", "workflowAllowedScopes"],
  "workflow store-simulation-handoff": ["identity", "revision", "stepKey", "attempt", "workflowAllowedScopes"],
  "workflow store-claim-simulation": ["identity", "revision", "action", "workflowAllowedScopes"],
  "workflow store-accept-simulated-response": ["identity", "revision", "action", "response", "workflowAllowedScopes"],
  "workflow store-dispatch-gate": ["identity", "revision", "action", "workflowAllowedScopes"],
  "workflow capabilities": ["workflowConnection"],
  "workflow initialize-definition": ["workflowSource", "workflowAllowedScopes", "workflowInitialization"],
  "workflow prepare": ["workflowInput"],
  "workflow prepare-definition": ["workflowConnection", "workflowSource", "workflowAllowedScopes", "workflowReads", "workflowDefinitionInput"],
  "workflow validate-formula": ["workflowSource", "workflowAllowedScopes", "workflowFormula"],
  "workflow compile-expression": ["workflowExpression"],
  "workflow prepare-native-create": ["workflowConnection", "workflowSource", "workflowAllowedScopes", "workflowReads", "workflowCreateInput"],
  "workflow prepare-native-rename": ["workflowConnection", "workflowSource", "workflowAllowedScopes", "workflowRenameInput"],
  "workflow restore-native-context": ["workflowConnection", "workflowSource", "workflowAllowedScopes", "workflowPreparation"],
  "workflow submit-handoff": ["workflowConnection"],
  "data-report publication-contracts": [],
  "data-report publication-prepare": ["identity", "revision", "dataReportPublicationTarget", "dataReportPublicationRead"],
  "data-report publication-claim": ["identity", "revision", "dataReportPublicationTarget", "dataReportPublicationRead", "dataReportPublicationRequestHash"],
  "data-report publication-accept": ["identity", "dataReportPublicationTarget", "dataReportPublicationActionRef", "dataReportPublicationRequestHash", "response"],
  "data-report publication-status": ["identity", "dataReportPublicationTarget"],
  "app prepare-create": ["appConnection", "appReads", "appCreateInput", "appSource", "appAllowedScopes"],
  "app prepare-settings": ["appConnection", "appSettingsInput", "appSource", "appAllowedScopes"],
  "app prepare-portal-settings": ["appConnection", "portalSettingsInput", "appSource", "appAllowedScopes"],
  "app prepare-resources": ["appConnection", "appResourceInput", "appResourceBaseline", "appSource", "appAllowedScopes"],
  "app prepare-create-context": ["appConnection", "appReads", "appCreateInput", "appSource", "appAllowedScopes"],
  "app restore-create-context": ["appConnection", "appPreparation", "appSource", "appAllowedScopes"],
  "app bind-create-response": ["appConnection", "appPreparation", "appAction", "appAllowedScopes"],
  "app analyze-create-response": ["appConnection", "appResponseContext", "appAction", "response", "appAllowedScopes"],
  "app submit-handoff": ["appConnection"],
  "app summary": ["appConnection", "appPlan"],
  "app component-result": ["appConnection", "appPlan", "stepKey", "runId", "childStepKey", "attempt"],
  "list init": ["identity", "listPlan"],
  "list create-preflight": ["listPlan", "listDefaultOperations", "listPreflightContracts", "additions"],
  "list continuation": ["identity", "listPlan"],
  "list claim-next": ["identity", "listPlan", "revision"],
  "list accept-next": ["identity", "listPlan", "revision", "action", "response", "hostDurationMs"],
  "list reconcile-create": ["identity", "listPlan", "revision", "listCreateReadback"],
  "list reconcile-default": ["identity", "listPlan", "revision", "stepKey", "listDefaultReadback"],
  "list reconcile-fields": ["identity", "listPlan", "revision", "listFieldsReadback"],
  "list verify-create": ["identity", "listPlan", "listReadback"],
  "list prepare-create": ["identity", "listPlan", "revision", "listCreateReads", "snapshots", "listDefaultTitles"],
  "list prepare-standard-child": ["identity", "listPlan", "revision", "listChildReads", "listDefaultTitles"],
  "list restore-create": ["identity", "listPlan", "revision"],
  "list submit-handoff": ["identity", "listPlan", "revision"],
  "list dispatch-gate": ["identity", "listPlan", "revision", "action"],
  "list accept-response": ["identity", "listPlan", "revision", "action", "response"],
  "list draft": ["identity", "listPlan"],
  "list next": ["identity", "listPlan"],
  "list summary": ["identity", "listPlan"],
  "list attach-defaults": ["identity", "listPlan", "revision", "listMetadata", "listMissingViewId"],
  "list initialize-children": ["identity", "listPlan", "revision", "listMetadata", "listChildIdentities"],
  "list resume": ["identity", "listPlan", "revision"],
  "list repair": ["identity", "listPlan", "revision", "stepKey", "attempt"],
  "list fields": ["identity", "listPlan"],
  "list form": ["identity", "listPlan"],
  "list notification-scope": ["identity", "listPlan"],
  "list child-context": ["identity", "listPlan", "revision", "stepKey", "attempt"],
  "list bind-child-reads": ["identity", "listPlan", "revision", "stepKey", "attempt", "listChildReads", "snapshots"],
  "list prepare-child": ["identity", "listPlan", "revision", "stepKey", "attempt", "listChildReads", "listChildInput", "snapshots"],
  "list restore-child": ["identity", "listPlan", "revision", "stepKey", "attempt"],
  "bundle capabilities": ["bundleConnection"],
  "bundle prepare": ["bundleConnection", "bundleReads", "bundleInput", "bundleSource", "bundleAllowedScopes"],
  "bundle prepare-native-create": ["bundleConnection", "bundleReads", "bundleNativeCreateInput", "bundleSource", "bundleAllowedScopes"],
  "bundle prepare-native-title-update": ["bundleConnection", "bundleNativeTitleInput", "bundleSource", "bundleAllowedScopes"],
  "bundle restore-native-context": ["bundleConnection", "bundlePreparation", "bundleSource", "bundleAllowedScopes"],
  "bundle submit-handoff": ["bundleConnection"],
  "scheduled capabilities": ["scheduledConnection"],
  "scheduled prepare-create": ["scheduledConnection", "scheduledReads", "scheduledInput", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled prepare-update": ["scheduledConnection", "scheduledTarget", "scheduledBaseline", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled prepare-create-snapshot": ["scheduledConnection", "scheduledReads", "scheduledInput", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled prepare-update-snapshot": ["scheduledConnection", "scheduledTarget", "scheduledBaseline", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled restore-preparation": ["scheduledConnection", "scheduledSnapshot", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled prepare-native-rename": ["scheduledConnection", "scheduledRenameInput", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled restore-native-context": ["scheduledConnection", "scheduledPreparation", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled prepare-native-create": ["scheduledConnection", "scheduledCreateCarrierInput", "scheduledReads", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled prepare-native-carrier-rename": ["scheduledConnection", "scheduledRenameInput", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled restore-construction": ["scheduledConnection", "scheduledConstruction", "scheduledSource", "scheduledAllowedScopes"],
  "scheduled store-prepare-create": ["identity", "revision", "stepKey", "attempt", "scheduledSource", "scheduledAllowedScopes", "scheduledParentApp", "scheduledCreateCarrierInput", "scheduledReads"],
  "scheduled store-prepare-carrier-rename": ["identity", "revision", "stepKey", "attempt", "scheduledSource", "scheduledAllowedScopes", "scheduledParentApp", "scheduledRenameInput"],
  "scheduled store-capabilities": ["identity"],
  "scheduled store-prepare-draft-create": ["identity", "revision", "stepKey", "attempt", "scheduledSource", "scheduledAllowedScopes", "scheduledParentApp", "scheduledCreateCarrierInput", "scheduledReads", "scheduledAllocation"],
  "scheduled store-prepare-draft-rename": ["identity", "revision", "stepKey", "attempt", "scheduledSource", "scheduledAllowedScopes", "scheduledParentApp", "scheduledRenameInput", "scheduledConfirmedCreate", "scheduledBaselineRead"],
  "scheduled store-draft-handoff": ["identity", "revision", "stepKey", "attempt", "scheduledAllowedScopes"],
  "scheduled store-draft-dispatch-gate": ["identity", "revision", "action", "scheduledAllowedScopes"],
  "scheduled store-accept-draft-response": ["identity", "revision", "action", "response", "scheduledAllowedScopes"],
  "scheduled store-confirmed-draft": ["identity", "revision", "stepKey", "attempt", "scheduledAllowedScopes"],
  "scheduled store-prepare-rename": ["identity", "revision", "stepKey", "attempt", "scheduledSource", "scheduledAllowedScopes", "scheduledParentApp", "scheduledRenameInput"],
  "scheduled store-restore": ["identity", "revision", "stepKey", "attempt", "scheduledAllowedScopes"],
  "scheduled store-simulation-handoff": ["identity", "revision", "stepKey", "attempt", "scheduledAllowedScopes"],
  "scheduled store-claim-simulation": ["identity", "revision", "action", "scheduledAllowedScopes"],
  "scheduled store-accept-simulated-response": ["identity", "revision", "action", "response", "scheduledAllowedScopes"],
  "scheduled store-dispatch-gate": ["identity", "revision", "action", "scheduledAllowedScopes"],
  "scheduled submit-handoff": ["scheduledConnection"],
  "notification bind-reads": ["identity", "revision", "stepKey", "attempt", "notificationOperation", "notificationReads", "snapshots"],
  "notification prepare": ["identity", "revision", "stepKey", "attempt", "notificationOperation", "notificationReads", "snapshots", "notificationInput"],
  "notification prepare-update": ["identity", "revision", "stepKey", "attempt", "notificationOperation", "notificationReads", "snapshots", "createStepKey", "createAttempt", "baselineDirectory"],
  "notification submit-handoff": ["identity", "revision", "stepKey", "attempt", "notificationOperation"],
  "notification dispatch-gate": ["identity", "revision", "action", "notificationOperation"],
  "notification accept-response": ["identity", "revision", "action", "response", "notificationOperation"],
  "notification baseline-prepare": ["identity", "revision", "createStepKey", "createAttempt", "baselineDirectory", "snapshot"],
  "notification baseline-dispatch": ["identity", "revision", "createStepKey", "createAttempt", "baselineDirectory"],
  "notification baseline-accept": ["identity", "revision", "createStepKey", "createAttempt", "baselineDirectory", "baselineAction", "response"],
  "public-form edit": ["identity", "publicFormTarget", "publicFormReads", "publicFormUpdateInput", "snapshots", "editSummary", "review"],
  "public-form capabilities": ["identity", "publicFormOperation"],
  "public-form bind-reads": ["identity", "revision", "stepKey", "attempt", "publicFormOperation", "publicFormReads", "snapshots"],
  "public-form prepare": ["identity", "revision", "stepKey", "attempt", "publicFormOperation", "publicFormReads", "snapshots", "publicFormInput"],
  "public-form prepare-update": ["identity", "revision", "stepKey", "attempt", "publicFormOperation", "publicFormReads", "snapshots", "createStepKey", "createAttempt", "baselineDirectory", "publicFormUpdateInput"],
  "public-form restore-prepared": ["identity", "revision", "stepKey", "attempt", "publicFormOperation"],
  "public-form submit-handoff": ["identity", "revision", "stepKey", "attempt", "publicFormOperation"],
  "public-form dispatch-gate": ["identity", "revision", "action", "publicFormOperation"],
  "public-form accept-response": ["identity", "revision", "action", "response", "publicFormOperation"],
  "public-form baseline-prepare": ["identity", "revision", "createStepKey", "createAttempt", "baselineDirectory", "snapshot"],
  "public-form baseline-dispatch": ["identity", "revision", "createStepKey", "createAttempt", "baselineDirectory"],
  "public-form baseline-accept": ["identity", "revision", "createStepKey", "createAttempt", "baselineDirectory", "publicFormBaselineAction", "response"],
  "form bind-reads": ["identity", "revision", "stepKey", "attempt", "formOperation", "formReads", "snapshots", "listPlan"],
  "form prepare": ["identity", "revision", "stepKey", "attempt", "formOperation", "formReads", "snapshots", "formInput", "listPlan"],
  "form prepare-existing-fields": ["identity", "revision", "stepKey", "attempt", "formOperation", "formReads", "snapshots", "existingFieldsFormInput"],
  "form prepare-update": ["identity", "revision", "stepKey", "attempt", "formOperation", "formReads", "snapshots", "formUpdateInput", "listPlan"],
  "form restore-prepared": ["identity", "revision", "stepKey", "attempt", "formOperation", "listPlan"],
  "form verify-readback": ["identity", "revision", "stepKey", "attempt", "formOperation", "listPlan", "response"],
  "form prepare-display": ["identity", "revision", "stepKey", "attempt", "formOperation", "formReads", "snapshots", "formStepKey", "formAttempt", "listPlan"],
  "form submit-handoff": ["identity", "revision", "stepKey", "attempt", "formOperation", "listPlan"],
  "form dispatch-gate": ["identity", "revision", "action", "formOperation", "listPlan"],
  "form accept-response": ["identity", "revision", "action", "response", "formOperation", "listPlan"],
  "fields bind-reads": ["identity", "revision", "stepKey", "attempt", "fieldsReads", "snapshots"],
  "fields prepare": ["identity", "revision", "stepKey", "attempt", "fieldsReads", "snapshots", "additions", "approved"],
  "fields submit-handoff": ["identity", "revision", "stepKey", "attempt"],
  "fields dispatch-gate": ["identity", "revision", "action"],
  "fields reconcile": ["identity", "revision", "stepKey", "attempt", "listFieldsReadback"],
  "fields accept-response": ["identity", "revision", "action", "response"],
  "native read-handoff": ["identity", "revision", "stepKey", "attempt", "nativeOperation", "snapshots"],
  "native read-layout-handoff": ["identity", "revision", "stepKey", "attempt", "nativeOperation", "snapshots"],
  "native layout-neighbor-read-handoff": ["identity", "revision", "reads"],
  "native decode-read": ["identity", "revision", "nativeOperation", "reads"],
  "native prepare-create": ["identity", "revision", "stepKey", "attempt", "viewInput", "reads", "snapshots"],
  "native prepare-layout-create": ["identity", "revision", "stepKey", "attempt", "viewInput", "reads", "snapshots"],
  "native prepare-update": ["identity", "revision", "stepKey", "attempt", "viewInput", "reads", "snapshots"],
  "native prepare-layout-update": ["identity", "revision", "stepKey", "attempt", "viewLayoutUpdateInput", "reads", "snapshots"],
  "native submit-handoff": ["identity", "revision", "stepKey", "attempt", "nativeOperation"],
  "native dispatch-gate": ["identity", "revision", "nativeOperation", "action"],
  "native accept-response": ["identity", "revision", "nativeOperation", "action", "response"],
  capabilities: ["host"],
  resources: ["builderAgentType", "operation", "path", "query", "page", "offset", "length"],
  "resources snapshot-create": ["builderAgentType"],
  "run init": ["identity", "steps"],
  "run status": ["runId", "environment"],
  "run resume": ["identity", "revision", "writerOwnerId", "recoveryToken"],
  "run cancel": ["identity", "revision"],
  "run new-attempt": ["identity", "revision", "stepKey", "attempt"],
  "view prepare": ["identity", "revision", "stepKey", "attempt", "value", "fixedRequest", "host"],
  "read handoff": ["identity", "revision", "stepKey", "attempt", "host", "snapshots"],
  "submit handoff": ["identity", "revision", "stepKey", "attempt", "host"],
  "prepared handoff": ["identity", "revision", "stepKey", "attempt", "host"],
  "accept-receipt": ["identity", "revision", "receipt"],
  "diagnostics status": ["runId", "environment"],
  "diagnostics logs": ["diagnostics", "environment"],
  "diagnostics export": ["diagnostics", "outputDirectory", "runId", "environment"],
  "builder profile": ["builderAgentType"],
  "builder form-compose": ["formDesign"],
  "builder dashboard-layout": ["dashboardLayout"],
  "builder control-styles": ["controlStyle"],
  "builder validate-custom-code": ["customCode"]
};
var publicationSourceInputs = [
  "akAgentSource",
  "appSource",
  "bundleSource",
  "bundleStoreSource",
  "dashboardSource",
  "dataReportSource",
  "formReportSource",
  "scheduledSource",
  "workflowSource"
];
var cliCommandNames = Object.freeze(Object.keys(keys).sort());
async function executeCreationPlans(plans, projectRoot, logger, release, host, signal) {
  const completed = [];
  for await (const planId of plans) {
    const result = await runCreationPlan(planId, release, host, (command, input) => executeCli(command, input, projectRoot, logger, release, signal), signal);
    if (result.status !== "ReceiptsConfirmed")
      return { ...result, planId, completed };
    completed.push({ ...result, planId });
  }
  return { status: completed.length ? "ReceiptsConfirmed" : "Empty", completed };
}
async function executeCli(command, input, projectRoot, logger, release, signal, hostServices = {}) {
  return executeCommand(command, input, projectRoot, logger, release, signal, hostServices);
}
async function executeCommand(command, input, projectRoot, logger, release, signal, hostServices, approvedPlan) {
  requireValue(Object.hasOwn(keys, command), "UnknownCommand", "command");
  const notificationContext = command.startsWith("notification ") || ["list bind-child-reads", "list prepare-child", "list restore-child"].includes(command);
  exact(input, [], [...keys[command], "directory", ...notificationContext ? ["notificationAuthoritySource"] : []], "input");
  if (release)
    assertCliRelease(release, command, input);
  if (Object.hasOwn(OBJECT_PLAN_COMMAND_INPUTS, command))
    return executeObjectPlanCommand(command, input, projectRoot, release, keys, (prepareCommand, prepareInput, plan) => executeCommand(prepareCommand, prepareInput, projectRoot, logger, release, signal, hostServices, plan), signal, {
      ...hostServices.creationHost ? { host: hostServices.creationHost } : {},
      execute: (next, args) => executeCommand(next, args, projectRoot, logger, release, signal, hostServices)
    });
  if (command === "public-form edit") {
    return editPublicForm(input, (next, args) => executeCommand(next, args, projectRoot, logger, release, signal, hostServices));
  }
  const planning = cliObjectPlanPublication(release);
  const saveActions = planning ? release?.hostActions?.filter((action) => action.path.handoff) : void 0;
  requireValue(approvedPlan || !saveActions?.some((action) => action.path.prepare.includes(command)) && !(planning && (command === "report-designer prepare-data-report-create" || command === BUSINESS_COMPONENT_COMMANDS.prepareDefinition || command === WORKFLOW_MCP_DRAFT_PREPARE)), "ObjectPlanApprovalRequired", "command");
  if (command === APP_CHAT_HOST_COMMAND)
    return executeAppChatHostCommand(input, release, hostServices, signal);
  if (command === "resources" || command.startsWith("builder ") || command.startsWith("permissions ") || command.startsWith("agent ") || command.startsWith("copilot ") || command.startsWith("list ") || command.startsWith("document ") || command.startsWith("scheduled ") || command.startsWith("form-report ") || command.startsWith("data-report ") || command.startsWith("dashboard ")) {
    assertJson(input);
    input = deepFreeze(structuredClone(input));
  }
  if (command.startsWith("form-report ") && !["form-report store-accept-simulated-response", "form-report store-accept-draft-response"].includes(command) || command.startsWith("data-report ") && !["data-report store-accept-simulated-response", "data-report store-accept-draft-response", "data-report publication-accept"].includes(command))
    signal?.throwIfAborted();
  if ((command.startsWith("agent ") || command.startsWith("copilot ")) && command !== AGENT_RUNTIME_COMMANDS.accept && !command.endsWith("store-accept-simulated-response") && !command.endsWith("store-accept-save-response"))
    signal?.throwIfAborted();
  if (command.startsWith("dashboard ") && !["dashboard store-accept-simulated-response", "dashboard store-accept-save-response"].includes(command))
    signal?.throwIfAborted();
  if (command.startsWith("scheduled ") && !["scheduled store-accept-simulated-response", "scheduled store-accept-draft-response", "scheduled publication-accept"].includes(command))
    signal?.throwIfAborted();
  if (command.startsWith("document ") && command !== "document accept-response")
    signal?.throwIfAborted();
  if (command === "release status" || command === "app store-dispatch-gate") {
    const tools = input.availableHostTools;
    requireValue(tools === void 0 || Array.isArray(tools) && tools.every((name) => typeof name === "string" && name.length > 0), "InvalidHostToolInventory", "availableHostTools");
  }
  if (command === "release status") {
    exact(input, [], ["availableHostTools"], "input");
    return {
      ...cliReleaseStatus(release, hostServices.builderDesignPlan, input.availableHostTools),
      ...release?.commands.includes("plan execute") ? { creationExecution: creationExecution(release, hostServices.creationHost) } : {}
    };
  }
  if (release && isNewResourcePreparation(command)) {
    const sources = publicationSourceInputs.filter((key) => keys[command].includes(key) && input[key] === void 0);
    if (sources.length) {
      const current = currentCliResourceSource(release);
      input = { ...input, ...Object.fromEntries(sources.map((key) => [key, current])) };
    }
  }
  await verifyCliPreparationResources(release, command, input, projectRoot, signal);
  const openStore = (directory2) => LocalStepStore.open({
    directory: cliRunDirectory(projectRoot, directory2),
    logger,
    ...release ? { publication: release } : {},
    ...approvedPlan ? { objectPlan: approvedPlan } : {},
    requirePlanForHandoff: saveActions?.some((action) => action.path.handoff === command) ?? false,
    requirePlanForNativeClaim: Boolean(planning)
  });
  if (Object.hasOwn(managedUpdateInputs, command)) {
    const id = command.startsWith("scheduled ") ? "ScheduledWorkflow/Manage" : "Connection/Update";
    requireValue(release && matchesMcpEndpoint(release) && release.hostActions?.some((action) => action.id === id), "ManagedActionUnavailable", "release");
    return managedUpdate(command, input, await openStore(input.directory), command.startsWith("connection ") ? currentCliResourceCatalog(release) : void 0);
  }
  if (Object.hasOwn(BUSINESS_COMPONENT_COMMAND_INPUTS, command)) {
    requireValue(release && matchesMcpEndpoint(release), "BusinessComponentPublicationRequired", "release");
    const fixed = deepFreeze(structuredClone(input));
    assertJson(fixed);
    const raw = fixed;
    const identity2 = required(fixed.identity, "identity"), stepKey2 = text(fixed.stepKey, "stepKey");
    const runStore = await openStore(fixed.directory), run = await runStore.loadRun(identity2.runId);
    requireValue(same(run.identity, identity2), "BusinessComponentRunMismatch", "identity");
    const store2 = new NativeBusinessComponentStore(join4(runStore.directory, "business-components"));
    const catalog = currentCliResourceCatalog(release);
    const adapter2 = new BusinessComponentCliAdapter(store2, catalog, hostServices.businessComponents);
    if (command === BUSINESS_COMPONENT_COMMANDS.accept) {
      return { ...await adapter2.accept(identity2, stepKey2, sha256(raw.requestHash, "requestHash"), required(fixed.response, "response")) };
    }
    if (command === BUSINESS_COMPONENT_COMMANDS.status) {
      const call = await store2.restoreClaimed(identity2, stepKey2, sha256(raw.requestHash, "requestHash"));
      return call ? await adapter2.status(call) ?? { status: "Unknown" } : { status: "NotClaimed" };
    }
    if (command === BUSINESS_COMPONENT_COMMANDS.reconcileSave)
      return { ...await adapter2.reconcileSave(identity2, stepKey2, sha256(raw.requestHash, "requestHash"), required(raw.freshBaselineResponse, "freshBaselineResponse")) };
    signal?.throwIfAborted();
    requireValue(!run.cancelled, "BusinessComponentRunCancelled", "run");
    if (command === BUSINESS_COMPONENT_COMMANDS.claim) {
      const claim = await adapter2.claim(identity2, stepKey2, sha256(raw.requestHash, "requestHash"), raw.freshBaselineResponse, raw.freshModelContractResponse, raw.availableHostTools);
      const call = businessComponentMcpCall(claim);
      return { status: "Ready", claim, call, nativeInvocation: call };
    }
    const scope = object(raw.scope, "scope");
    requireValue(run.steps.some((step) => "applicationId" in step.definition.target && step.definition.target.applicationId === scope.applicationId), "BusinessComponentRunMismatch", "scope/applicationId");
    switch (command) {
      case BUSINESS_COMPONENT_COMMANDS.hostSaveArtifact: {
        requireValue(raw.revision === run.revision, "RevisionConflict", "revision");
        const host2 = hostServices.businessComponents;
        requireValue(host2, "BusinessAgentTrustedHostRequired", "host");
        const intent = object(raw.agentArtifactIntent, "agentArtifactIntent");
        const profile = intent.componentType === "AIAgent" ? "AkAgent" : intent.componentType === "Copilot" ? "Copilot" : "";
        requireValue(profile, "BusinessComponentKindUnsupported", "agentArtifactIntent.componentType");
        const { allowedScopes } = await catalog.resolveInstruction(profile, signal);
        const context2 = { run: identity2, scope, actionKey: stepKey2, attempt: raw.attempt, catalog, allowedScopes };
        const executor = new NativeBusinessComponentExecutor(host2, store2);
        const call = await executor.prepareAgentArtifactTemplate(context2, intent, required(raw.agentArtifactTemplate, "agentArtifactTemplate"), signal);
        return { ...await executor.submit(call, signal) };
      }
      case BUSINESS_COMPONENT_COMMANDS.prepareDefinition: {
        if (approvedPlan || raw.revision !== void 0)
          requireValue(raw.revision === run.revision, "RevisionConflict", "revision");
        const profiles = { AIAgent: "AkAgent", Copilot: "Copilot", Knowledge: "AppKnowledgeAgent", CustomService: "AppCustomServiceAgent" };
        const kind = text(raw.componentType, "componentType");
        requireValue(Object.hasOwn(profiles, kind), "BusinessComponentKindUnsupported", "componentType");
        const { allowedScopes } = await catalog.resolveInstruction(profiles[kind], signal);
        return { status: "Prepared", preparation: await adapter2.prepareDefinition({ ...raw, allowedScopes: [...allowedScopes] }, signal, approvedPlan) };
      }
      case BUSINESS_COMPONENT_COMMANDS.preparePublish:
        return { status: "Prepared", preparation: await adapter2.preparePublish(raw) };
      case BUSINESS_COMPONENT_COMMANDS.prepareDeploymentDisabled:
        return { status: "Prepared", preparation: await adapter2.prepareDeploymentDisabled(raw) };
      case BUSINESS_COMPONENT_COMMANDS.prepareDeploymentAccess: {
        const prepared = await adapter2.prepareDeploymentAccess(raw);
        return { status: "Prepared", ...prepared };
      }
      case BUSINESS_COMPONENT_COMMANDS.prepareDeploymentEnable:
        return { status: "Prepared", preparation: await adapter2.prepareDeploymentEnable(raw) };
    }
  }
  if (Object.hasOwn(AGENT_RUNTIME_COMMAND_INPUTS, command)) {
    assertAgentRunPublication(release);
    const raw = input;
    const identity2 = required(input.identity, "identity"), stepKey2 = text(raw.stepKey, "stepKey");
    const runStore = await openStore(input.directory), run = await runStore.loadRun(identity2.runId);
    requireValue(same(run.identity, identity2), "AgentRunIdentityMismatch", "identity");
    const store2 = new NativeAgentRunStore(join4(runStore.directory, "agent-runtime"));
    const adapter2 = new AgentRuntimeCliAdapter(store2);
    if (command === AGENT_RUNTIME_COMMANDS.status) {
      const call = await store2.restoreClaimed(identity2, stepKey2, sha256(raw.requestHash, "requestHash"));
      return call ? await adapter2.status(call) ?? { status: "Unknown" } : { status: "NotClaimed" };
    }
    if (command === AGENT_RUNTIME_COMMANDS.accept)
      return { ...await adapter2.accept(identity2, stepKey2, sha256(raw.requestHash, "requestHash"), required(input.response, "response")) };
    requireValue(!run.cancelled, "AgentRunCancelled", "run");
    if (command === AGENT_RUNTIME_COMMANDS.claim) {
      const call = await adapter2.claim(identity2, stepKey2, sha256(raw.requestHash, "requestHash"));
      return { status: "Ready", call, nativeInvocation: agentRunMcpCall(call) };
    }
    const scope = object(raw.scope, "scope");
    requireValue(run.steps.some((step) => step.definition.target.applicationId === scope.applicationId), "AgentRunIdentityMismatch", "scope");
    return { status: "Prepared", call: await adapter2.prepare(raw) };
  }
  if (Object.hasOwn(SCOPED_REPORT_LIFECYCLE_INPUTS, command))
    return executeScopedReportLifecycle(command, input, openStore, release, signal, approvedPlan);
  if (Object.hasOwn(SERVICE_PORTAL_LIFECYCLE_INPUTS, command))
    return executeServicePortalLifecycle(command, input, openStore, release, signal);
  if (Object.hasOwn(LIST_WRITE_CLI_COMMAND_INPUTS, command)) {
    const { approvedRequestHash, ...raw } = input;
    const result = await executeListWriteCliCommand(command, raw, projectRoot, logger, release, void 0, signal, {
      async confirm(binding) {
        requireValue(binding.requestHash === sha256(approvedRequestHash, "approvedRequestHash"), "ListWriteExplicitApprovalMismatch", "approvedRequestHash");
        return {
          decision: "Approved",
          requestHash: binding.requestHash,
          actionRef: binding.approvalHash,
          identity: binding.identity,
          revision: required(input.revision, "revision"),
          stepKey: binding.stepKey,
          attempt: binding.attempt,
          target: binding.target
        };
      }
    });
    if (approvedPlan && command === LIST_WRITE_CLI_COMMANDS.prepare && "artifact" in result) {
      const args = object(object(result.artifact, "artifact").arguments, "arguments");
      checkPlannedUpdate(approvedPlan, asJson(args.input));
    }
    return command === LIST_WRITE_CLI_COMMANDS.claim ? { ...result, nativeInvocation: result.call } : result;
  }
  if (isWorkflowHostCommand(command))
    return executeWorkflowHostCommand(command, input, openStore, release, hostServices, signal);
  const notificationAuthority = () => input.notificationAuthoritySource ?? (release ? notificationAuthorityFromPublication(release) : void 0);
  if (command.startsWith("permissions store-")) {
    requireValue(release, "PermissionPublicationRequired", "verifiedPluginRelease");
    assertCliRelease(release, command, input);
    const adapter2 = new ComponentPermissionStoreAdapter(required(input.identity, "identity"), release);
    if (command === "permissions store-capabilities")
      return { status: "Ready", ...adapter2.capabilities() };
    const store2 = await openStore(input.directory);
    const revision2 = required(input.revision, "revision");
    if (command === "permissions store-dispatch-gate")
      return { status: "Ready", ...await adapter2.dispatchGate(store2, revision2, required(input.action, "action"), signal) };
    if (command === "permissions store-accept-response")
      return { status: "Observed", ...await adapter2.acceptResponse(store2, revision2, required(input.action, "action"), required(input.response, "response")) };
    if (command === "permissions store-accept-readback")
      return { status: "Observed", ...await adapter2.acceptReadback(store2, revision2, required(input.action, "action"), required(input.response, "response")) };
    const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
    if (command === "permissions store-prepare") {
      const intent = required(input.permissionInput, "permissionInput");
      const context2 = approvedPlan ? { source: "ApprovedObjectPlan", planHash: approvedPlan.planHash } : required(intent.context, "permissionInput/context");
      if (approvedPlan)
        requireValue(!Object.hasOwn(intent, "context"), "PermissionPlanContextMustBeOmitted", "permissionInput/context");
      else
        requireValue(!Object.hasOwn(context2, "source"), "PermissionObjectPlanBindingRequired", "permissionInput/context");
      return { status: "Prepared", run: await adapter2.prepare(store2, revision2, stepKey2, attempt2, { ...intent, context: context2 }, required(input.permissionTools, "permissionTools"), signal) };
    }
    if (command === "permissions store-verify")
      return adapter2.verifyApplied(store2, revision2, stepKey2, attempt2, input.response, signal);
    if (command === "permissions store-restore")
      return { status: "Ready", request: await adapter2.restore(store2, revision2, stepKey2, attempt2, signal) };
    if (command === "permissions store-handoff")
      return { status: "Accepted", ...await adapter2.handoff(store2, revision2, stepKey2, attempt2, signal) };
    if (command === "permissions store-readback")
      return { status: "Ready", ...await adapter2.readback(store2, revision2, stepKey2, attempt2, signal) };
    if (command === "permissions store-new-attempt")
      return { status: "Pending", run: await adapter2.newAttempt(store2, revision2, stepKey2, attempt2) };
  }
  if (command === "scheduled decode") {
    const { encoding, text: text2 } = readWorkflowResource(required(input.scheduledResource, "scheduledResource"), signal);
    const definition = object(JSON.parse(text2), "definition");
    requireValue(definition.workflowType === 3 && definition.graphver === 2 && Array.isArray(definition.childshapes), "ScheduledDefinitionRootMismatch", "scheduledResource");
    return { status: "Ready", encoding, definition };
  }
  if (command === "bundle decode")
    return { status: "Ready", ...decodeListWorkflowDefinition(required(input.bundleResource, "bundleResource"), signal) };
  if (command.startsWith("bundle store-")) {
    const fixed = deepFreeze(structuredClone(input));
    requireValue(release, "BundleStorePublicationRequired", "verifiedPluginRelease");
    assertCliRelease(release, command, fixed);
    const adapter2 = new NativeListWorkflowStoreAdapter(required(fixed.identity, "identity"), release);
    if (command === "bundle store-capabilities")
      return { status: "Ready", ...adapter2.capabilities() };
    const store2 = await openStore(fixed.directory);
    const revision2 = required(fixed.revision, "revision"), scopes = required(fixed.bundleStoreScopes, "bundleStoreScopes");
    if (command === "bundle store-dispatch-gate")
      return { status: "Ready", ...await adapter2.dispatchGate(store2, revision2, required(fixed.action, "action"), scopes, signal, fixed.freshBundle) };
    if (command === "bundle store-accept-response") {
      const action = required(fixed.action, "action");
      const { run } = await adapter2.acceptResponse(store2, revision2, action, required(fixed.response, "response"), scopes);
      const step = run.steps.find((item) => item.definition.stepKey === action.stepKey);
      const attempt3 = step && currentAttempt(step);
      const planId = attempt3?.prepared?.objectPlanHash;
      const saved = summary(run);
      if (attempt3?.state === "Succeeded" && planId)
        return { ...saved, status: "SaveConfirmed", next: { command: "plan next", input: { planId } } };
      return saved;
    }
    const stepKey2 = required(fixed.stepKey, "stepKey"), attempt2 = required(fixed.attempt, "attempt");
    if (command === "bundle store-submit-handoff")
      return { status: "Accepted", ...await adapter2.submitHandoff(store2, revision2, stepKey2, attempt2, scopes, signal) };
    if (command === "bundle store-restore")
      return { status: "Ready", request: (await adapter2.restorePrepared(store2, revision2, stepKey2, attempt2, scopes, signal)).request };
    if (command === "bundle store-confirmed-source")
      return { status: "Ready", parent: await adapter2.confirmedSource(store2, revision2, stepKey2, attempt2, scopes, signal) };
    const source2 = required(fixed.bundleStoreSource, "bundleStoreSource");
    exact(source2, ["releaseDirectory", "lock"], [], "bundleStoreSource");
    const preparation = required(fixed.bundleStorePreparation, "bundleStorePreparation");
    if (command === "bundle store-prepare-create") {
      requireValue(preparation.kind === "Create", "BundleStorePreparationModeMismatch", "preparation");
      return summary(await adapter2.prepareCreate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source2), required(fixed.bundleStoreParentApp, "bundleStoreParentApp"), required(fixed.bundleStoreTarget, "bundleStoreTarget"), preparation, scopes, signal));
    }
    requireValue(command === "bundle store-prepare-update" && preparation.kind !== "Create", "BundleStorePreparationModeMismatch", "preparation");
    return summary(await adapter2.prepareUpdate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source2), required(fixed.bundleStoreParentApp, "bundleStoreParentApp"), required(fixed.bundleStoreTarget, "bundleStoreTarget"), preparation, scopes, signal));
  }
  if (command.startsWith("workflow store-")) {
    const fixed = deepFreeze(structuredClone(input));
    requireValue(release, "WorkflowPublicationRequired", "verifiedPluginRelease");
    assertCliRelease(release, command, fixed);
    const identity2 = required(fixed.identity, "identity");
    const workflow = new NativeWorkflowStoreAdapter(identity2, release, {
      ...hostServices.workflow,
      async observePreparation(phase, status, durationMs) {
        logger.log({
          level: "INFO",
          event: status === "Started" ? "stage.started" : "stage.finished",
          component: "Runtime",
          phase,
          status,
          context: {
            requestId: identity2.planRef,
            traceId: identity2.runId,
            runId: identity2.runId,
            planRef: identity2.planRef,
            objectKind: "Workflow",
            ...fixed.stepKey ? { stepKey: fixed.stepKey } : {},
            ...fixed.attempt ? { attempt: fixed.attempt } : {}
          },
          ...durationMs === void 0 ? {} : { durationMs }
        });
        await logger.flush?.();
      }
    });
    if (command === "workflow store-capabilities")
      return { status: "Ready", ...workflow.capabilities(), storeRoutes: approvalStoreRoutes(release) };
    const store2 = await openStore(fixed.directory);
    const revision2 = required(fixed.revision, "revision"), scopes = required(fixed.workflowAllowedScopes, "workflowAllowedScopes");
    if (command === "workflow store-lifecycle-next") {
      const next = await workflow.lifecycleNext(store2, revision2, scopes, signal);
      return { status: next.call ? "Accepted" : next.summary.status, ...next };
    }
    if (command === "workflow store-lifecycle-accept") {
      const result = await workflow.acceptLifecycleResponse(store2, revision2, required(fixed.lifecycleActionRef, "lifecycleActionRef"), required(fixed.response, "response"), scopes);
      const lifecycle = workflowLifecycleSummary(result.run);
      return { status: lifecycle.status, run: result.run, summary: lifecycle, duplicate: result.duplicate };
    }
    if (command === "workflow store-dispatch-gate")
      return workflow.dispatchGate(store2, revision2, required(fixed.action, "action"), scopes, signal);
    if (command === "workflow store-claim-simulation")
      return { status: "Ready", ...await workflow.claimSimulation(store2, revision2, required(fixed.action, "action"), scopes, signal) };
    if (command === "workflow store-accept-response") {
      const result = await workflow.acceptResponse(store2, revision2, required(fixed.action, "action"), required(fixed.response, "response"), scopes);
      return { ...summary(result.run), duplicate: result.duplicate, identitySource: "CompletedSaveAndPreservedRequest" };
    }
    if (command === "workflow store-accept-simulated-response") {
      const result = await workflow.acceptSimulatedResponse(store2, revision2, required(fixed.action, "action"), required(fixed.response, "response"), scopes);
      return { ...summary(result.run), nativeSubmit: false, formalIdentity: null, mode: result.mode, responseHash: result.responseHash };
    }
    const stepKey2 = required(fixed.stepKey, "stepKey"), attempt2 = required(fixed.attempt, "attempt");
    if (command === "workflow store-lifecycle-initialize") {
      const run2 = await workflow.initializeLifecycle(store2, revision2, stepKey2, attempt2, required(fixed.workflowLifecycleInput, "workflowLifecycleInput"), scopes, signal);
      const lifecycle = workflowLifecycleSummary(run2);
      return { status: lifecycle.status, run: run2, summary: lifecycle };
    }
    if (command === "workflow store-submit-handoff")
      return { status: "Accepted", ...await workflow.submitHandoff(store2, revision2, stepKey2, attempt2, scopes, signal) };
    if (command === "workflow store-confirmed-source")
      return { status: "Ready", source: await workflow.confirmedSource(store2, revision2, stepKey2, attempt2, scopes, signal) };
    if (command === "workflow store-simulation-handoff")
      return { status: "Accepted", ...await workflow.simulationHandoff(store2, revision2, stepKey2, attempt2, scopes, signal) };
    if (command === "workflow store-restore") {
      const restored = await workflow.restorePrepared(store2, revision2, stepKey2, attempt2, scopes, signal);
      return { ...summary(restored.run), request: restored.request, nativeSubmit: restored.input.nativeSaveContractHash !== void 0, formalIdentity: null };
    }
    const source2 = required(fixed.workflowSource, "workflowSource");
    exact(source2, ["releaseDirectory", "lock"], [], "workflowSource");
    const catalog = new LocalResourceCatalog(source2), parent = required(fixed.workflowParentApp, "workflowParentApp");
    const native = command === "workflow store-prepare-native-create" || command === "workflow store-prepare-native-rename";
    const mode = native ? "Native" : "Simulation";
    const run = command.endsWith("create") ? await workflow.prepareCreate(store2, revision2, stepKey2, attempt2, catalog, parent, required(fixed.workflowReads, "workflowReads"), required(fixed.workflowCreateInput, "workflowCreateInput"), scopes, signal, mode) : await workflow.prepareRename(store2, revision2, stepKey2, attempt2, catalog, parent, required(fixed.workflowRenameInput, "workflowRenameInput"), scopes, signal, mode);
    return { ...summary(run), nativeSubmit: native, formalIdentity: null };
  }
  if (command.startsWith("workflow ")) {
    if (command === "workflow compile-expression")
      return executeStandaloneWorkflowExpression(input, release, signal);
    if (command === "workflow prepare") {
      requireValue(release, "WorkflowPublicationRequired", "release");
      return {
        status: "Ready",
        saved: false,
        storeRoutes: approvalStoreRoutes(release),
        workflow: await preparePublishedApprovalWorkflow(currentCliResourceCatalog(release), input.workflowInput, signal)
      };
    }
    if (release)
      assertCliRelease(release, command, input);
    if (command === "workflow initialize-definition" || command === "workflow validate-formula") {
      const source3 = required(input.workflowSource, "workflowSource"), scopes2 = required(input.workflowAllowedScopes, "workflowAllowedScopes");
      const catalog = new LocalResourceCatalog(source3);
      if (command === "workflow initialize-definition")
        return {
          status: "Ready",
          definition: await initializeCurrentWorkflowDefinition(catalog, scopes2, required(input.workflowInitialization, "workflowInitialization"), signal),
          nativeSubmit: false
        };
      const formula = required(input.workflowFormula, "workflowFormula");
      exact(formula, ["expressionJson", "frames", "state"], [], "workflowFormula");
      const validation = await evaluateCurrentWorkflowFormula(catalog, scopes2, formula.expressionJson, formula.frames, formula.state, signal);
      return { status: validation.accepted ? "Ready" : "Failed", validation, nativeSubmit: false };
    }
    const workflow = new NativeWorkflowAdapter(required(input.workflowConnection, "workflowConnection"), release, hostServices.workflow);
    if (command === "workflow capabilities")
      return { status: "Ready", ...workflow.capabilities(), storeRoutes: approvalStoreRoutes(release) };
    if (command === "workflow submit-handoff")
      return workflow.submitHandoff();
    const source2 = required(input.workflowSource, "workflowSource"), scopes = required(input.workflowAllowedScopes, "workflowAllowedScopes");
    const resourceCatalog = new LocalResourceCatalog({ lock: source2.lock, releaseDirectory: source2.releaseDirectory });
    if (command === "workflow prepare-definition")
      return {
        status: "Ready",
        nativeSubmit: false,
        formalIdentity: null,
        definition: await workflow.prepareCreate(resourceCatalog, required(input.workflowReads, "workflowReads"), required(input.workflowDefinitionInput, "workflowDefinitionInput"), scopes, signal)
      };
    const preparation = command === "workflow prepare-native-create" ? await workflow.prepareNativeCreateContext(resourceCatalog, required(input.workflowReads, "workflowReads"), required(input.workflowCreateInput, "workflowCreateInput"), scopes, signal) : command === "workflow prepare-native-rename" ? await workflow.prepareNativeRenameContext(resourceCatalog, required(input.workflowRenameInput, "workflowRenameInput"), scopes, signal) : await workflow.restoreNativeContext(resourceCatalog, required(input.workflowPreparation, "workflowPreparation"), scopes, signal);
    return { status: "Ready", nativeSubmit: false, formalIdentity: null, preparation };
  }
  if (command.startsWith("agent ") || command.startsWith("copilot ")) {
    if (command.includes(" store-")) {
      requireValue(release, "AkAgentPublicationRequired", "verifiedPluginRelease");
      assertCliRelease(release, command, input);
      const isAgent2 = command.startsWith("agent "), identity2 = required(input.identity, "identity");
      const agent = isAgent2 ? new NativeAgentStoreAdapter(identity2, release) : new NativeCopilotStoreAdapter(identity2, release);
      if (command.endsWith("store-capabilities"))
        return { status: "Ready", ...agent.capabilities() };
      const store2 = await openStore(input.directory);
      const revision2 = required(input.revision, "revision"), scopes2 = required(input.akAgentAllowedScopes, "akAgentAllowedScopes");
      if (command.endsWith("store-save-dispatch-gate"))
        return { status: "Ready", ...await agent.saveDispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command.endsWith("store-accept-save-response"))
        return { status: "Observed", ...await agent.acceptSaveResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      if (command.endsWith("store-claim-simulation"))
        return { status: "Ready", ...await agent.claimSimulation(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command.endsWith("store-dispatch-gate"))
        return agent.dispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal);
      if (command.endsWith("store-accept-simulated-response"))
        return { status: "Observed", ...await agent.acceptSimulatedResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
      if (command.endsWith("store-save-handoff"))
        return { status: "Accepted", ...await agent.saveHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command.endsWith("store-confirmed-save"))
        return { status: "Ready", submission: await agent.confirmedSave(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command.endsWith("store-simulation-handoff"))
        return { status: "Accepted", ...await agent.simulationHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command.endsWith("store-restore"))
        return { status: "Ready", nativeSubmit: false, formalIdentity: null, request: await agent.restorePrepared(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      const source3 = required(input.akAgentSource, "akAgentSource");
      exact(source3, ["releaseDirectory", "lock"], [], "akAgentSource");
      const resourceCatalog2 = new LocalResourceCatalog(source3), parent = required(input.akAgentParentApp, "akAgentParentApp");
      if (command.endsWith("store-prepare-save-create") || command.endsWith("store-prepare-save-update")) {
        const p = required(input.akAgentSaveInput, "akAgentSaveInput");
        requireValue(p.kind === (command.endsWith("-create") ? "AkAgentSaveCreate" : "AkAgentSaveUpdate"), "AkAgentSaveCommandMismatch", "kind");
        return { status: "Prepared", nativeSubmit: true, run: await agent.prepareSave(store2, revision2, stepKey2, attempt2, resourceCatalog2, parent, p, scopes2, signal) };
      }
      const run = agent instanceof NativeAgentStoreAdapter ? await agent.prepareUpdate(store2, revision2, stepKey2, attempt2, resourceCatalog2, parent, required(input.agentUpdateInput, "agentUpdateInput"), scopes2, signal) : await agent.prepareUpdate(store2, revision2, stepKey2, attempt2, resourceCatalog2, parent, required(input.copilotUpdateInput, "copilotUpdateInput"), scopes2, signal);
      signal?.throwIfAborted();
      return { status: "Prepared", nativeSubmit: false, formalIdentity: null, run };
    }
    const isAgent = command.startsWith("agent "), connection = required(input.akAgentConnection, "akAgentConnection");
    const adapter2 = isAgent ? new NativeAgentAdapter(connection, logger) : new NativeCopilotAdapter(connection, logger);
    if (command.endsWith("capabilities"))
      return { status: "Ready", ...adapter2.capabilities() };
    if (command.endsWith("submit-handoff"))
      return adapter2.submitHandoff();
    const source2 = required(input.akAgentSource, "akAgentSource");
    exact(source2, ["releaseDirectory", "lock"], [], "akAgentSource");
    const resourceCatalog = new LocalResourceCatalog(source2), scopes = required(input.akAgentAllowedScopes, "akAgentAllowedScopes");
    if (command.endsWith("restore-preparation"))
      return {
        status: "Ready",
        nativeSubmit: false,
        formalIdentity: null,
        snapshot: await adapter2.restorePreparation(resourceCatalog, required(input.akAgentSnapshot, "akAgentSnapshot"), scopes, signal)
      };
    if (command.endsWith("-snapshot")) {
      const snapshot = adapter2 instanceof NativeAgentAdapter ? command.includes("prepare-create") ? await adapter2.prepareCreateSnapshot(resourceCatalog, required(input.agentCreateInput, "agentCreateInput"), scopes, signal) : await adapter2.prepareUpdateSnapshot(resourceCatalog, required(input.agentUpdateInput, "agentUpdateInput"), scopes, signal) : command.includes("prepare-create") ? await adapter2.prepareCreateSnapshot(resourceCatalog, required(input.copilotCreateInput, "copilotCreateInput"), scopes, signal) : await adapter2.prepareUpdateSnapshot(resourceCatalog, required(input.copilotUpdateInput, "copilotUpdateInput"), scopes, signal);
      signal?.throwIfAborted();
      return { status: "Ready", nativeSubmit: false, formalIdentity: null, snapshot };
    }
    const result = adapter2 instanceof NativeAgentAdapter ? command.endsWith("prepare-create") ? await adapter2.prepareOfflineCreate(resourceCatalog, required(input.agentCreateInput, "agentCreateInput"), scopes, signal) : await adapter2.prepareOfflineUpdate(resourceCatalog, required(input.agentUpdateInput, "agentUpdateInput"), scopes, signal) : command.endsWith("prepare-create") ? await adapter2.prepareOfflineCreate(resourceCatalog, required(input.copilotCreateInput, "copilotCreateInput"), scopes, signal) : await adapter2.prepareOfflineUpdate(resourceCatalog, required(input.copilotUpdateInput, "copilotUpdateInput"), scopes, signal);
    signal?.throwIfAborted();
    return result;
  }
  if (command.startsWith("dashboard ")) {
    if (command.startsWith("dashboard store-")) {
      requireValue(release, "DashboardPublicationRequired", "verifiedPluginRelease");
      assertCliRelease(release, command, input);
      const report2 = new NativeDashboardStoreAdapter(required(input.identity, "identity"), release);
      if (command === "dashboard store-capabilities")
        return { status: "Ready", ...report2.capabilities() };
      const store2 = await openStore(input.directory);
      const revision2 = required(input.revision, "revision"), scopes2 = required(input.dashboardAllowedScopes, "dashboardAllowedScopes");
      if (command === "dashboard store-save-dispatch-gate")
        return { status: "Ready", ...await report2.saveDispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command === "dashboard store-accept-save-response")
        return { status: "Observed", ...await report2.acceptSaveResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      if (command === "dashboard store-claim-simulation")
        return { status: "Ready", ...await report2.claimSimulation(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command === "dashboard store-dispatch-gate")
        return report2.dispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal);
      if (command === "dashboard store-accept-simulated-response")
        return { status: "Observed", ...await report2.acceptSimulatedResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
      if (command === "dashboard store-save-handoff")
        return { status: "Accepted", ...await report2.saveHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "dashboard store-confirmed-save")
        return { status: "Ready", confirmed: await report2.confirmedSave(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "dashboard store-simulation-handoff")
        return { status: "Accepted", ...await report2.simulationHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "dashboard store-restore")
        return { status: "Ready", nativeSubmit: false, formalIdentity: null, request: await report2.restorePrepared(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      const source3 = required(input.dashboardSource, "dashboardSource");
      exact(source3, ["releaseDirectory", "lock"], [], "dashboardSource");
      if (command === "dashboard store-prepare-save-create" || command === "dashboard store-prepare-save-update") {
        const p = required(input.dashboardSaveInput, "dashboardSaveInput");
        requireValue(p.kind === (command.endsWith("-create") ? "DashboardSaveCreate" : "DashboardSaveUpdate"), "DashboardSaveCommandMismatch", "kind");
        return { status: "Prepared", nativeSubmit: true, run: await report2.prepareSave(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.dashboardParentApp, "dashboardParentApp"), p, scopes2, signal) };
      }
      return { status: "Prepared", nativeSubmit: false, formalIdentity: null, run: await report2.prepareUpdate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.dashboardParentApp, "dashboardParentApp"), required(input.dashboardNativeInput, "dashboardNativeInput"), scopes2, signal) };
    }
    const report = new NativeDashboardAdapter(required(input.dashboardConnection, "dashboardConnection"), logger);
    if (command === "dashboard capabilities")
      return { status: "Ready", ...report.capabilities() };
    if (command === "dashboard submit-handoff")
      return report.submitHandoff();
    const source2 = required(input.dashboardSource, "dashboardSource");
    exact(source2, ["releaseDirectory", "lock"], [], "dashboardSource");
    const resourceCatalog = new LocalResourceCatalog(source2), scopes = required(input.dashboardAllowedScopes, "dashboardAllowedScopes");
    if (command === "dashboard restore-preparation")
      return {
        status: "PreparedSnapshot",
        nativeSubmit: false,
        snapshot: await report.restorePreparation(resourceCatalog, required(input.dashboardSnapshot, "dashboardSnapshot"), scopes, signal)
      };
    if (command === "dashboard prepare-native-update")
      return {
        status: "OfflineNativeCandidate",
        nativeSubmit: false,
        context: await report.prepareNativeUpdateContext(resourceCatalog, required(input.dashboardNativeInput, "dashboardNativeInput"), scopes, signal)
      };
    if (command === "dashboard restore-native-context")
      return {
        status: "OfflineNativeCandidate",
        nativeSubmit: false,
        context: await report.restoreNativeContext(resourceCatalog, required(input.dashboardPreparation, "dashboardPreparation"), scopes, signal)
      };
    if (command === "dashboard prepare-create-snapshot" || command === "dashboard prepare-update-snapshot") {
      const snapshot = command === "dashboard prepare-create-snapshot" ? await report.prepareCreateSnapshot(resourceCatalog, required(input.dashboardCreateInput, "dashboardCreateInput"), scopes, signal) : await report.prepareOfflineUpdateSnapshot(resourceCatalog, required(input.dashboardUpdateInput, "dashboardUpdateInput"), scopes, signal);
      signal?.throwIfAborted();
      return { status: "PreparedSnapshot", nativeSubmit: false, snapshot };
    }
    const prepared = command === "dashboard prepare-create" ? await report.prepareOfflineCreate(resourceCatalog, required(input.dashboardCreateInput, "dashboardCreateInput"), scopes, signal) : await report.prepareOfflineUpdate(resourceCatalog, required(input.dashboardUpdateInput, "dashboardUpdateInput"), scopes, signal);
    signal?.throwIfAborted();
    return { status: "OfflineCandidate", prepared };
  }
  if (command === "data-report graph-source-preflight") {
    return { status: "Ready", ...inspectDataReportGraphSource(required(input.response, "response")), remoteWrite: false };
  }
  if (command.startsWith("data-report ")) {
    if (command.startsWith("data-report publication-")) {
      requireValue(release, "DataReportPublicationRequired", "verifiedPluginRelease");
      if (command === "data-report publication-contracts")
        return { status: "Ready", contracts: DATA_REPORT_PUBLICATION_CONTRACTS };
      const identity2 = required(input.identity, "identity"), target = required(input.dataReportPublicationTarget, "dataReportPublicationTarget");
      const publication = new DataReportPublicationStore(await openStore(input.directory));
      if (command === "data-report publication-status") {
        const record2 = await publication.status(identity2, target);
        return record2 ? { ...record2, status: record2.result.status } : { status: "NotClaimed" };
      }
      if (command === "data-report publication-accept") {
        const record2 = await publication.accept(identity2, target, required(input.dataReportPublicationActionRef, "dataReportPublicationActionRef"), required(input.dataReportPublicationRequestHash, "dataReportPublicationRequestHash"), required(input.response, "response"));
        return { ...record2, status: record2.result.status };
      }
      const revision2 = required(input.revision, "revision"), read = required(input.dataReportPublicationRead, "dataReportPublicationRead");
      if (command === "data-report publication-prepare")
        return { status: "Prepared", preparation: await publication.prepare(identity2, revision2, target, read) };
      const record = await publication.claim(identity2, revision2, target, read, required(input.dataReportPublicationRequestHash, "dataReportPublicationRequestHash"), signal);
      return { status: "Ready", ...record, nativeInvocation: { toolName: "appbuilder_component_publish", arguments: record.call.arguments } };
    }
    if (command === "data-report prepare-graph-save") {
      const source3 = required(input.dataReportSource, "dataReportSource");
      const prepared2 = await prepareCurrentDataReportGraphSave(new LocalResourceCatalog(source3), required(input.dataReportGraphSaveInput, "dataReportGraphSaveInput"), required(input.dataReportAllowedScopes, "dataReportAllowedScopes"), signal);
      return { status: "OfflineNativeCandidate", nativeSubmit: false, prepared: prepared2 };
    }
    if (command === "data-report prepare-graph") {
      const source3 = required(input.dataReportSource, "dataReportSource");
      const result = await prepareCurrentDataReportGraph(new LocalResourceCatalog(source3), required(input.dataReportGraphInput, "dataReportGraphInput"), required(input.dataReportAllowedScopes, "dataReportAllowedScopes"), signal);
      return { status: result.valid ? "Ready" : "Failed", nativeSubmit: false, result };
    }
    if (command.startsWith("data-report store-")) {
      requireValue(release, "DataReportPublicationRequired", "verifiedPluginRelease");
      assertCliRelease(release, command, input);
      const report2 = new NativeDataReportStoreAdapter(required(input.identity, "identity"), release);
      if (command === "data-report store-capabilities")
        return { status: "Ready", ...report2.capabilities() };
      const store2 = await openStore(input.directory);
      const revision2 = required(input.revision, "revision"), scopes2 = required(input.dataReportAllowedScopes, "dataReportAllowedScopes");
      if (command === "data-report store-draft-dispatch-gate")
        return { status: "Ready", ...await report2.draftDispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command === "data-report store-accept-draft-response")
        return { status: "Observed", ...await report2.acceptDraftResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      if (command === "data-report store-claim-simulation")
        return { status: "Ready", ...await report2.claimSimulation(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command === "data-report store-dispatch-gate")
        return report2.dispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal);
      if (command === "data-report store-accept-simulated-response")
        return { status: "Observed", ...await report2.acceptSimulatedResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
      if (command === "data-report store-draft-handoff")
        return { status: "Accepted", ...await report2.draftHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "data-report store-confirmed-draft")
        return { status: "Ready", confirmed: await report2.confirmedDraft(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "data-report store-simulation-handoff")
        return { status: "Accepted", ...await report2.simulationHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "data-report store-restore")
        return { status: "Ready", nativeSubmit: false, formalIdentity: null, request: await report2.restorePrepared(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      const source3 = required(input.dataReportSource, "dataReportSource");
      exact(source3, ["releaseDirectory", "lock"], [], "dataReportSource");
      if (command === "data-report store-prepare-draft-create" || command === "data-report store-prepare-draft-rename") {
        const p = required(input.dataReportDraftInput, "dataReportDraftInput");
        requireValue(p.kind === (command.endsWith("-create") ? "DataReportDraftCreate" : "DataReportDraftRename"), "DataReportDraftCommandMismatch", "kind");
        return { status: "Prepared", nativeSubmit: true, run: await report2.prepareDraft(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.dataReportParentApp, "dataReportParentApp"), p, scopes2, signal) };
      }
      if (command === "data-report store-prepare-parent-create" || command === "data-report store-prepare-parent-rename") {
        const preparation = required(input.dataReportParentInput, "dataReportParentInput");
        requireValue(preparation.kind === (command.endsWith("-create") ? "DataReportParentCreate" : "DataReportParentRename"), "DataReportParentCommandMismatch", "kind");
        return { status: "Prepared", nativeSubmit: false, formalIdentity: null, run: await report2.prepareParent(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.dataReportParentApp, "dataReportParentApp"), preparation, scopes2, signal) };
      }
      return { status: "Prepared", nativeSubmit: false, formalIdentity: null, run: await report2.prepareUpdate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.dataReportParentApp, "dataReportParentApp"), required(input.dataReportNativeInput, "dataReportNativeInput"), scopes2, signal) };
    }
    const report = new NativeDataReportAdapter(required(input.dataReportConnection, "dataReportConnection"), logger);
    if (command === "data-report capabilities")
      return { status: "Ready", ...report.capabilities() };
    if (command === "data-report submit-handoff")
      return report.submitHandoff();
    const source2 = required(input.dataReportSource, "dataReportSource");
    exact(source2, ["releaseDirectory", "lock"], [], "dataReportSource");
    const resourceCatalog = new LocalResourceCatalog(source2), scopes = required(input.dataReportAllowedScopes, "dataReportAllowedScopes");
    if (command === "data-report prepare-parent-create" || command === "data-report prepare-parent-rename") {
      const preparation = required(input.dataReportParentInput, "dataReportParentInput");
      requireValue(preparation.kind === (command.endsWith("-create") ? "DataReportParentCreate" : "DataReportParentRename"), "DataReportParentCommandMismatch", "kind");
      return { status: "PreparedParentContext", nativeSubmit: false, context: await report.prepareParentContext(resourceCatalog, preparation, scopes, signal) };
    }
    if (command === "data-report restore-parent-context")
      return {
        status: "PreparedParentContext",
        nativeSubmit: false,
        context: await report.restoreParentContext(resourceCatalog, required(input.dataReportParentContext, "dataReportParentContext"), scopes, signal)
      };
    if (command === "data-report restore-preparation")
      return {
        status: "PreparedSnapshot",
        nativeSubmit: false,
        snapshot: await report.restorePreparation(resourceCatalog, required(input.dataReportSnapshot, "dataReportSnapshot"), scopes, signal)
      };
    if (command === "data-report prepare-native-update")
      return {
        status: "OfflineNativeCandidate",
        nativeSubmit: false,
        context: await report.prepareNativeUpdateContext(resourceCatalog, required(input.dataReportNativeInput, "dataReportNativeInput"), scopes, signal)
      };
    if (command === "data-report restore-native-context")
      return {
        status: "OfflineNativeCandidate",
        nativeSubmit: false,
        context: await report.restoreNativeContext(resourceCatalog, required(input.dataReportPreparation, "dataReportPreparation"), scopes, signal)
      };
    if (command === "data-report prepare-create-snapshot" || command === "data-report prepare-update-snapshot") {
      const snapshot = command === "data-report prepare-create-snapshot" ? await report.prepareCreateSnapshot(resourceCatalog, required(input.dataReportCreateInput, "dataReportCreateInput"), scopes, signal) : await report.prepareOfflineUpdateSnapshot(resourceCatalog, required(input.dataReportUpdateInput, "dataReportUpdateInput"), scopes, signal);
      signal?.throwIfAborted();
      return { status: "PreparedSnapshot", nativeSubmit: false, snapshot };
    }
    const prepared = command === "data-report prepare-create" ? await report.prepareOfflineCreate(resourceCatalog, required(input.dataReportCreateInput, "dataReportCreateInput"), scopes, signal) : await report.prepareOfflineUpdate(resourceCatalog, required(input.dataReportUpdateInput, "dataReportUpdateInput"), scopes, signal);
    signal?.throwIfAborted();
    return { status: "OfflineCandidate", prepared };
  }
  if (command.startsWith("form-report ")) {
    if (command.startsWith("form-report store-")) {
      requireValue(release, "ReportPublicationRequired", "verifiedPluginRelease");
      assertCliRelease(release, command, input);
      const report2 = new NativeFormReportStoreAdapter(required(input.identity, "identity"), release);
      if (command === "form-report store-capabilities")
        return { status: "Ready", ...report2.capabilities() };
      const store2 = await openStore(input.directory);
      const revision2 = required(input.revision, "revision"), scopes2 = required(input.formReportAllowedScopes, "formReportAllowedScopes");
      if (command === "form-report store-draft-dispatch-gate")
        return report2.draftDispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal);
      if (command === "form-report store-accept-draft-response")
        return { status: "Observed", ...await report2.acceptDraftResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      if (command === "form-report store-claim-simulation")
        return { status: "Ready", ...await report2.claimSimulation(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command === "form-report store-dispatch-gate")
        return report2.dispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal);
      if (command === "form-report store-accept-simulated-response")
        return { status: "Observed", ...await report2.acceptSimulatedResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
      if (command === "form-report store-draft-handoff")
        return { status: "Accepted", ...await report2.draftHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "form-report store-confirmed-draft")
        return { status: "Ready", source: await report2.confirmedDraft(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "form-report store-simulation-handoff")
        return { status: "Accepted", ...await report2.simulationHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "form-report store-restore")
        return { status: "Ready", nativeSubmit: false, formalIdentity: null, request: await report2.restorePrepared(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      const source3 = required(input.formReportSource, "formReportSource");
      exact(source3, ["releaseDirectory", "lock"], [], "formReportSource");
      if (command === "form-report store-prepare-status-repair")
        return { status: "Prepared", nativeSubmit: true, run: await report2.prepareStatusRepair(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.formReportParentApp, "formReportParentApp"), required(input.formReportStatusRepairInput, "formReportStatusRepairInput"), scopes2, signal) };
      if (command === "form-report store-prepare-draft-create")
        return { status: "Prepared", nativeSubmit: true, formalIdentity: null, run: await report2.prepareDraftCreate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.formReportParentApp, "formReportParentApp"), required(input.formReportDraftCreateInput, "formReportDraftCreateInput"), required(input.formReportDraftComponents, "formReportDraftComponents"), required(input.formReportDraftAllocation, "formReportDraftAllocation"), scopes2, signal) };
      if (command === "form-report store-prepare-draft-rename") {
        const rename = required(input.formReportDraftRenameInput, "formReportDraftRenameInput");
        return { status: "Prepared", nativeSubmit: true, formalIdentity: null, run: await report2.prepareDraftRename(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.formReportParentApp, "formReportParentApp"), rename.target, rename.baseline, rename.name, rename.confirmedCreate, rename.baselineRead, scopes2, signal) };
      }
      if (command === "form-report store-prepare-real-create" || command === "form-report store-prepare-real-update") {
        const catalog = new LocalResourceCatalog(source3), parent = required(input.formReportParentApp, "formReportParentApp");
        const run = command === "form-report store-prepare-real-create" ? await report2.prepareRealCreate(store2, revision2, stepKey2, attempt2, catalog, parent, required(input.formReportRealCreateInput, "formReportRealCreateInput"), scopes2, signal) : await report2.prepareRealUpdate(store2, revision2, stepKey2, attempt2, catalog, parent, required(input.formReportRealUpdateInput, "formReportRealUpdateInput"), scopes2, signal);
        signal?.throwIfAborted();
        return { status: "Prepared", nativeSubmit: false, formalIdentity: null, run };
      }
      return { status: "Prepared", nativeSubmit: false, formalIdentity: null, run: await report2.prepareUpdate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.formReportParentApp, "formReportParentApp"), required(input.formReportNativeInput, "formReportNativeInput"), scopes2, signal) };
    }
    const report = new NativeFormReportAdapter(required(input.formReportConnection, "formReportConnection"), logger);
    if (command === "form-report capabilities")
      return { status: "Ready", ...report.capabilities() };
    if (command === "form-report submit-handoff")
      return report.submitHandoff();
    const source2 = required(input.formReportSource, "formReportSource");
    exact(source2, ["releaseDirectory", "lock"], [], "formReportSource");
    const resourceCatalog = new LocalResourceCatalog(source2), scopes = required(input.formReportAllowedScopes, "formReportAllowedScopes");
    if (["form-report prepare-real-create", "form-report prepare-real-update", "form-report restore-real-context"].includes(command)) {
      const actual = new RealSourceFormReportAdapter(required(input.formReportConnection, "formReportConnection"));
      const context2 = command === "form-report restore-real-context" ? await actual.restoreContext(resourceCatalog, required(input.formReportRealContext, "formReportRealContext"), scopes, signal) : command === "form-report prepare-real-create" ? await actual.prepareCreateContext(resourceCatalog, required(input.formReportRealCreateInput, "formReportRealCreateInput"), scopes, signal) : await actual.prepareUpdateContext(resourceCatalog, required(input.formReportRealUpdateInput, "formReportRealUpdateInput"), scopes, signal);
      signal?.throwIfAborted();
      return { status: "RealSourceCandidate", nativeSubmit: false, formalIdentity: null, context: context2 };
    }
    if (command === "form-report restore-preparation")
      return {
        status: "PreparedSnapshot",
        nativeSubmit: false,
        snapshot: await report.restorePreparation(resourceCatalog, required(input.formReportSnapshot, "formReportSnapshot"), scopes, signal)
      };
    if (command === "form-report prepare-native-update")
      return {
        status: "OfflineNativeCandidate",
        nativeSubmit: false,
        context: await report.prepareNativeUpdateContext(resourceCatalog, required(input.formReportNativeInput, "formReportNativeInput"), scopes, signal)
      };
    if (command === "form-report restore-native-context")
      return {
        status: "OfflineNativeCandidate",
        nativeSubmit: false,
        context: await report.restoreNativeContext(resourceCatalog, required(input.formReportPreparation, "formReportPreparation"), scopes, signal)
      };
    if (command === "form-report prepare-create-snapshot" || command === "form-report prepare-update-snapshot") {
      const snapshot = command === "form-report prepare-create-snapshot" ? await report.prepareCreateSnapshot(resourceCatalog, required(input.formReportCreateInput, "formReportCreateInput"), scopes, signal) : await report.prepareOfflineUpdateSnapshot(resourceCatalog, required(input.formReportUpdateInput, "formReportUpdateInput"), scopes, signal);
      signal?.throwIfAborted();
      return { status: "PreparedSnapshot", nativeSubmit: false, snapshot };
    }
    const prepared = command === "form-report prepare-create" ? await report.prepareOfflineCreate(resourceCatalog, required(input.formReportCreateInput, "formReportCreateInput"), scopes, signal) : await report.prepareOfflineUpdate(resourceCatalog, required(input.formReportUpdateInput, "formReportUpdateInput"), scopes, signal);
    signal?.throwIfAborted();
    return { status: "OfflineCandidate", prepared };
  }
  if (command.startsWith("scheduled ")) {
    if (command.startsWith("scheduled store-")) {
      requireValue(release, "ScheduledPublicationRequired", "verifiedPluginRelease");
      assertCliRelease(release, command, input);
      const scheduled3 = new NativeScheduledWorkflowStoreAdapter(required(input.identity, "identity"), release);
      if (command === "scheduled store-capabilities")
        return { status: "Ready", ...scheduled3.capabilities() };
      const store2 = await openStore(input.directory);
      const revision2 = required(input.revision, "revision"), scopes2 = required(input.scheduledAllowedScopes, "scheduledAllowedScopes");
      if (command === "scheduled store-draft-dispatch-gate")
        return { status: "Ready", ...await scheduled3.draftDispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command === "scheduled store-accept-draft-response")
        return { status: "Ready", ...await scheduled3.acceptDraftResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      if (command === "scheduled store-dispatch-gate")
        return scheduled3.dispatchGate(store2, revision2, required(input.action, "action"), scopes2, signal);
      if (command === "scheduled store-claim-simulation")
        return { status: "Ready", ...await scheduled3.claimSimulation(store2, revision2, required(input.action, "action"), scopes2, signal) };
      if (command === "scheduled store-accept-simulated-response")
        return { status: "Ready", ...await scheduled3.acceptSimulatedResponse(store2, revision2, required(input.action, "action"), required(input.response, "response"), scopes2) };
      const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
      if (command === "scheduled store-draft-handoff")
        return { status: "Accepted", ...await scheduled3.draftHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "scheduled store-confirmed-draft")
        return { status: "Ready", source: await scheduled3.confirmedDraft(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "scheduled store-simulation-handoff")
        return { status: "Accepted", ...await scheduled3.simulationHandoff(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      if (command === "scheduled store-restore")
        return { status: "Ready", nativeSubmit: false, formalIdentity: null, request: await scheduled3.restorePrepared(store2, revision2, stepKey2, attempt2, scopes2, signal) };
      const source3 = required(input.scheduledSource, "scheduledSource");
      exact(source3, ["releaseDirectory", "lock"], [], "scheduledSource");
      if (command === "scheduled store-prepare-draft-create")
        return {
          status: "Ready",
          nativeSubmit: true,
          formalIdentity: null,
          run: await scheduled3.prepareDraftCreate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.scheduledParentApp, "scheduledParentApp"), required(input.scheduledCreateCarrierInput, "scheduledCreateCarrierInput"), required(input.scheduledReads, "scheduledReads"), required(input.scheduledAllocation, "scheduledAllocation"), scopes2, signal)
        };
      if (command === "scheduled store-prepare-draft-rename")
        return {
          status: "Ready",
          nativeSubmit: true,
          formalIdentity: null,
          run: await scheduled3.prepareDraftRename(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.scheduledParentApp, "scheduledParentApp"), required(input.scheduledRenameInput, "scheduledRenameInput"), required(input.scheduledConfirmedCreate, "scheduledConfirmedCreate"), required(input.scheduledBaselineRead, "scheduledBaselineRead"), scopes2, signal)
        };
      if (command === "scheduled store-prepare-create")
        return {
          status: "Ready",
          nativeSubmit: false,
          formalIdentity: null,
          run: await scheduled3.prepareCreate(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.scheduledParentApp, "scheduledParentApp"), required(input.scheduledCreateCarrierInput, "scheduledCreateCarrierInput"), required(input.scheduledReads, "scheduledReads"), scopes2, signal)
        };
      if (command === "scheduled store-prepare-carrier-rename")
        return {
          status: "Ready",
          nativeSubmit: false,
          formalIdentity: null,
          run: await scheduled3.prepareCarrierRename(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.scheduledParentApp, "scheduledParentApp"), required(input.scheduledRenameInput, "scheduledRenameInput"), scopes2, signal)
        };
      return { status: "Ready", nativeSubmit: false, formalIdentity: null, run: await scheduled3.prepareRename(store2, revision2, stepKey2, attempt2, new LocalResourceCatalog(source3), required(input.scheduledParentApp, "scheduledParentApp"), required(input.scheduledRenameInput, "scheduledRenameInput"), scopes2, signal) };
    }
    if (["scheduled prepare-native-create", "scheduled prepare-native-carrier-rename", "scheduled restore-construction"].includes(command)) {
      requireValue(release, "ScheduledPublicationRequired", "verifiedPluginRelease");
      assertCliRelease(release, command, input);
    }
    const scheduled2 = new NativeScheduledWorkflowAdapter(required(input.scheduledConnection, "scheduledConnection"), logger, release);
    if (command === "scheduled capabilities")
      return { status: "Ready", ...scheduled2.capabilities() };
    if (command === "scheduled submit-handoff")
      return scheduled2.submitHandoff();
    const source2 = required(input.scheduledSource, "scheduledSource");
    exact(source2, ["releaseDirectory", "lock"], [], "scheduledSource");
    const resourceCatalog = new LocalResourceCatalog(source2), scopes = required(input.scheduledAllowedScopes, "scheduledAllowedScopes");
    if (command === "scheduled prepare-native-create")
      return {
        status: "Ready",
        nativeSubmit: false,
        context: await scheduled2.prepareNativeCreateContext(resourceCatalog, required(input.scheduledCreateCarrierInput, "scheduledCreateCarrierInput"), required(input.scheduledReads, "scheduledReads"), scopes, signal)
      };
    if (command === "scheduled prepare-native-carrier-rename")
      return {
        status: "Ready",
        nativeSubmit: false,
        context: await scheduled2.prepareNativeCarrierRenameContext(resourceCatalog, required(input.scheduledRenameInput, "scheduledRenameInput"), scopes, signal)
      };
    if (command === "scheduled restore-construction")
      return {
        status: "Ready",
        nativeSubmit: false,
        context: await scheduled2.restoreConstructionContext(resourceCatalog, required(input.scheduledConstruction, "scheduledConstruction"), scopes, signal)
      };
    if (command === "scheduled prepare-native-rename")
      return {
        status: "Ready",
        nativeSubmit: false,
        context: await scheduled2.prepareNativeRenameContext(resourceCatalog, required(input.scheduledRenameInput, "scheduledRenameInput"), scopes, signal)
      };
    if (command === "scheduled restore-native-context")
      return {
        status: "Ready",
        nativeSubmit: false,
        context: await scheduled2.restoreNativeContext(resourceCatalog, required(input.scheduledPreparation, "scheduledPreparation"), scopes, signal)
      };
    if (command === "scheduled restore-preparation")
      return {
        status: "Ready",
        nativeSubmit: false,
        snapshot: await scheduled2.restorePreparation(resourceCatalog, required(input.scheduledSnapshot, "scheduledSnapshot"), scopes, signal)
      };
    if (command.endsWith("-snapshot"))
      return { status: "Ready", nativeSubmit: false, snapshot: command === "scheduled prepare-create-snapshot" ? await scheduled2.prepareCreateSnapshot(resourceCatalog, required(input.scheduledReads, "scheduledReads"), required(input.scheduledInput, "scheduledInput"), scopes, signal) : await scheduled2.prepareOfflineUpdateSnapshot(resourceCatalog, required(input.scheduledTarget, "scheduledTarget"), required(input.scheduledBaseline, "scheduledBaseline"), scopes, signal) };
    const prepared = command === "scheduled prepare-create" ? await scheduled2.prepareCreate(resourceCatalog, required(input.scheduledReads, "scheduledReads"), required(input.scheduledInput, "scheduledInput"), scopes, signal) : await scheduled2.prepareOfflineUpdate(resourceCatalog, required(input.scheduledTarget, "scheduledTarget"), required(input.scheduledBaseline, "scheduledBaseline"), scopes, signal);
    return { status: "Ready", proof: "OfflineHardValidatedCandidate", preparedScheduledWorkflow: prepared, nativeSubmit: false, issueIds: ["AUTO-011", "AUTO-012"] };
  }
  if (command === "document capabilities")
    return { status: "Ready", ...new NativeDocumentLibraryAdapter(required(input.identity, "identity"), logger, void 0, release).capabilities() };
  if (command.startsWith("app store-")) {
    const fixed = deepFreeze(structuredClone(input));
    requireValue(release, "AppPublicationRequired", "pluginRelease");
    assertCliRelease(release, command, fixed);
    const identity2 = required(fixed.identity, "identity"), app = new NativeAppStoreAdapter(identity2, release, logger);
    const store2 = await openStore(fixed.directory);
    if (command === "app store-resolve-identity")
      return {
        status: "Ready",
        nativeSubmit: false,
        ...await app.resolveIdentity(store2, required(fixed.revision, "revision"), required(fixed.stepKey, "stepKey"), required(fixed.response, "response"))
      };
    if (command === "app store-confirmed-identity")
      return { status: "Ready", formalIdentity: await app.confirmedApp(store2, required(fixed.stepKey, "stepKey")) };
    const revision2 = required(fixed.revision, "revision"), scopes = required(fixed.appAllowedScopes, "appAllowedScopes");
    if (command === "app store-submit-handoff") {
      const handoff2 = await app.submitHandoff(store2, revision2, required(fixed.stepKey, "stepKey"), required(fixed.attempt, "attempt"), scopes, signal, fixed.response);
      return fixed.compactAppResult === true ? { status: "Accepted", revision: handoff2.run.revision, action: handoff2.action } : { status: "Accepted", ...handoff2 };
    }
    if (command === "app store-dispatch-gate") {
      const claim = await app.dispatchGate(store2, revision2, required(fixed.action, "action"), scopes, signal, fixed.availableHostTools);
      return fixed.compactAppResult === true ? { status: "Ready", revision: claim.run.revision, action: claim.action, call: claim.call } : { status: "Ready", ...claim };
    }
    if (command === "app store-accept-response")
      return { ...summary((await app.acceptResponse(store2, revision2, required(fixed.action, "action"), required(fixed.response, "response"), scopes)).run) };
    const source2 = required(fixed.appSource, "appSource"), catalog = new LocalResourceCatalog(source2), stepKey2 = required(fixed.stepKey, "stepKey");
    let settings = fixed.appSettingsInput;
    if (command === "app store-prepare-settings" && fixed.response !== void 0) {
      requireValue(settings && !Object.hasOwn(settings, "baseline"), "AppBaselineAmbiguous", "appSettingsInput.baseline");
      const { baseline } = await app.resolveIdentity(store2, revision2, stepKey2, fixed.response);
      settings = { ...settings, baseline };
    }
    const run = command === "app store-prepare-create" ? await app.prepareCreate(store2, revision2, stepKey2, catalog, required(fixed.appReads, "appReads"), required(fixed.appCreateInput, "appCreateInput"), scopes, signal) : command === "app store-prepare-settings" ? await app.prepareSettings(store2, revision2, stepKey2, catalog, required(settings, "appSettingsInput"), scopes, signal) : await app.prepareResources(store2, revision2, stepKey2, catalog, required(fixed.appResourceInput, "appResourceInput"), required(fixed.appResourceBaseline, "appResourceBaseline"), scopes, signal);
    return summary(run);
  }
  if (command.startsWith("app ") && !["app summary", "app component-result"].includes(command)) {
    if (release)
      assertCliRelease(release, command, input);
    const app = new NativeAppAdapter(required(input.appConnection, "appConnection"), logger, release);
    if (command === "app capabilities")
      return { status: "Ready", ...app.capabilities() };
    if (command === "app submit-handoff")
      return app.submitHandoff();
    if (command === "app bind-create-response")
      return {
        status: "Ready",
        nativeSubmit: false,
        responseContext: app.bindCreateResponseContext(required(input.appPreparation, "appPreparation"), required(input.appAction, "appAction"), required(input.appAllowedScopes, "appAllowedScopes"), signal)
      };
    if (command === "app analyze-create-response")
      return { ...app.analyzeCreateResponse(required(input.appResponseContext, "appResponseContext"), required(input.appAction, "appAction"), required(input.response, "response"), required(input.appAllowedScopes, "appAllowedScopes"), signal) };
    const source2 = required(input.appSource, "appSource");
    exact(source2, ["releaseDirectory", "lock"], [], "appSource");
    const resourceCatalog = new LocalResourceCatalog(source2), scopes = required(input.appAllowedScopes, "appAllowedScopes");
    if (command === "app prepare-create-context" || command === "app restore-create-context")
      return {
        status: "Ready",
        nativeSubmit: false,
        preparationContext: command === "app prepare-create-context" ? await app.prepareCreateContext(resourceCatalog, required(input.appReads, "appReads"), required(input.appCreateInput, "appCreateInput"), scopes, signal) : await app.restoreCreateContext(resourceCatalog, required(input.appPreparation, "appPreparation"), scopes, signal)
      };
    if (command === "app prepare-portal-settings")
      return {
        status: "Ready",
        nativeSubmit: false,
        preparedPortal: await app.preparePortalSettings(resourceCatalog, required(input.portalSettingsInput, "portalSettingsInput"), scopes, signal)
      };
    const prepared = command === "app prepare-create" ? await app.prepareCreate(resourceCatalog, required(input.appReads, "appReads"), required(input.appCreateInput, "appCreateInput"), scopes, signal) : command === "app prepare-settings" ? await app.prepareSettings(resourceCatalog, required(input.appSettingsInput, "appSettingsInput"), scopes, signal) : await app.prepareResources(resourceCatalog, required(input.appResourceInput, "appResourceInput"), required(input.appResourceBaseline, "appResourceBaseline"), scopes, signal);
    return { status: "Ready", proof: "OfflineHardValidatedCandidateAndCodec", preparedApp: prepared, nativeSubmit: false, issueId: "AUTO-008" };
  }
  if (command === "builder form-compose") {
    return composeForm(required(input.formDesign, "formDesign"), release ? currentCliResourceCatalog(release) : void 0, signal);
  }
  if (command === "builder dashboard-layout") {
    requireValue(release, "VerifiedPluginPublicationRequired", "release");
    return composeDashboardLayout(currentCliResourceCatalog(release), required(input.dashboardLayout, "dashboardLayout"), signal);
  }
  if (command === "builder control-styles") {
    requireValue(release, "VerifiedPluginPublicationRequired", "release");
    return runControlStyles(currentCliResourceCatalog(release), input.controlStyle, signal);
  }
  if (command === "builder validate-custom-code") {
    requireValue(release, "VerifiedPluginPublicationRequired", "release");
    const request = exact(input.customCode, ["codeType", "code"], [], "customCode");
    requireValue(typeof request.codeType === "string" && typeof request.code === "string", "InvalidCustomCodeInput", "customCode");
    const validation = await validatePublishedCustomCode(currentCliResourceCatalog(release), request.codeType, request.code, signal);
    return { status: validation.valid ? "Ready" : "Failed", validation };
  }
  if (command === "resources snapshot-create") {
    requireValue(release, "VerifiedPluginPublicationRequired", "release");
    return { status: "Ready", snapshot: await currentCliResourceSnapshot(release, required(input.builderAgentType, "builderAgentType"), signal) };
  }
  if (command === "builder profile" || command === "resources") {
    requireValue(release, "VerifiedPluginPublicationRequired", "release");
    const resourceCatalog = currentCliResourceCatalog(release);
    const agentType = required(input.builderAgentType, "builderAgentType");
    if (command === "builder profile") {
      const profile = await buildBuilderInstructionProfile(resourceCatalog, agentType, signal);
      const applicationHost = ["AppAgent", "AppChatAgent", "AppPlanAgent"].includes(agentType) ? {
        profileTools: "EmbeddedBuilderOnly",
        settingsRead: "appbuilder_application_get",
        resourcesRead: "appbuilder_resource_list",
        ...release.commands.includes("resources") ? { catalogCommand: "resources" } : {},
        settingsActions: (release.hostActions ?? []).filter((action) => ["AppRoot/Update", "AppResource/Save"].includes(action.id))
      } : void 0;
      return { status: "Ready", ...applicationHost ? { applicationHost } : {}, content: profile.content, stateBackedContent: profile.stateBackedContent, manifest: profile.manifest };
    }
    const { allowedScopes } = await resourceCatalog.resolveInstruction(agentType, signal);
    const result = { status: "Ready", release: resourceCatalog.lock };
    if (input.operation === "list")
      return { ...result, page: await resourceCatalog.list(input.path ?? "", allowedScopes, signal, input.page) };
    if (input.operation === "search")
      return { ...result, page: await resourceCatalog.search(required(input.query, "query"), allowedScopes, signal, input.page) };
    if (input.operation === "get") {
      const document = await resourceCatalog.get(required(input.path, "path"), allowedScopes, signal);
      return { ...result, document, ...readBuilderControlSchemaBehavior(document) };
    }
    requireValue(input.operation === "segment", "UnknownResourceOperation", "operation");
    return { ...result, segment: await resourceCatalog.getSegment(required(input.path, "path"), allowedScopes, input.offset ?? 0, input.length ?? 4096, signal) };
  }
  const selectedHost = release?.host ?? input.host?.connection.host;
  const adapter = selectedHost === "workbuddy" ? new NativeFileHostAdapter("workbuddy", input.host) : selectedHost === "claude" ? new ClaudeCodeHostAdapter(input.host) : new CodexHostAdapter(input.host);
  if (command === "capabilities")
    return {
      status: "Ready",
      local: ["capabilities", "resources", "run init/status/resume/cancel/new-attempt", "view prepare", "prepared/read/submit handoff", "accept-receipt", "diagnostics status/logs/export"],
      host: adapter.capabilities(),
      realCodec: "unsupported",
      subAgents: "unavailable",
      unknownManualUnlock: "unsupported",
      postSuccessReadback: false,
      performanceLimits: false
    };
  if (command.startsWith("bundle ")) {
    if (release)
      assertCliRelease(release, command, input);
    const bundle = new NativeWorkflowBundleAdapter(required(input.bundleConnection, "bundleConnection"), logger, release);
    if (command === "bundle capabilities")
      return { status: "Ready", ...bundle.capabilities() };
    if (command === "bundle submit-handoff")
      return bundle.submitHandoff();
    const source2 = required(input.bundleSource, "bundleSource");
    exact(source2, ["releaseDirectory", "lock"], [], "bundleSource");
    const resourceCatalog = new LocalResourceCatalog(source2);
    if (command !== "bundle prepare") {
      const scopes = required(input.bundleAllowedScopes, "bundleAllowedScopes");
      const preparation = command === "bundle prepare-native-create" ? await bundle.prepareNativeCreateContext(resourceCatalog, required(input.bundleReads, "bundleReads"), required(input.bundleNativeCreateInput, "bundleNativeCreateInput"), scopes, signal) : command === "bundle prepare-native-title-update" ? await bundle.prepareNativeTitleUpdateContext(resourceCatalog, required(input.bundleNativeTitleInput, "bundleNativeTitleInput"), scopes, signal) : await bundle.restoreNativeContext(resourceCatalog, required(input.bundlePreparation, "bundlePreparation"), scopes, signal);
      return { status: "Ready", nativeSubmit: false, formalIdentity: null, preparation };
    }
    const prepared = await bundle.prepareCreate(resourceCatalog, required(input.bundleReads, "bundleReads"), required(input.bundleInput, "bundleInput"), required(input.bundleAllowedScopes, "bundleAllowedScopes"), signal);
    return { status: "Ready", proof: "OfflineHardValidatedCandidate", preparedBundle: prepared, nativeSubmit: false };
  }
  const environment = release?.environment ?? input.environment ?? input.identity?.environment ?? input.host?.connection.environment ?? "uat";
  if (command === "list create-preflight") {
    if (input.additions !== void 0) {
      exact(input, ["additions"], [], "input");
      requireValue(release && Array.isArray(input.additions), "ListFieldDesignRequired", "additions");
      const error = await preflightListFields(release, input.additions, signal);
      return error ? { status: "Failed", error, remoteWrite: false } : { status: "FieldsChecked", remoteWrite: false };
    }
    return publishedListCreatePreflight(release, required(input.listPlan, "listPlan"), required(input.listDefaultOperations, "listDefaultOperations"), input.listPreflightContracts, signal);
  }
  if (command === "diagnostics logs") {
    await logger.flush();
    return { status: "Ready", ...await diagnosticLogs(projectRoot, environment, input.diagnostics) };
  }
  const directory = resolve2(input.directory ?? join4(projectRoot, ".ai-builder/shared-builder/local"));
  const inside = relative(join4(projectRoot, ".ai-builder"), directory);
  requireValue(inside !== "" && !inside.startsWith(".."), "StorePathEscape", "directory");
  const store = await openStore(directory);
  if (release && input.runId)
    assertCliRelease(release, command, { identity: (await store.loadRun(input.runId)).identity });
  if (command === "app summary" || command === "app component-result") {
    const coordinator = new AppCoordinator(store, required(input.appConnection, "appConnection"), required(input.appPlan, "appPlan"));
    if (command === "app summary")
      return coordinator.summary();
    return { status: "Ready", component: await coordinator.componentResult(required(input.stepKey, "stepKey"), required(input.runId, "runId"), required(input.childStepKey, "childStepKey"), required(input.attempt, "attempt")) };
  }
  if (command === "diagnostics status")
    return {
      status: "Ready",
      ...diagnosticStatus(logger),
      storeDirectory: directory,
      writer: await store.writerOwner() ?? null,
      ...input.runId ? { run: diagnosticRun(await store.loadRun(input.runId)) } : {}
    };
  if (command === "diagnostics export") {
    await logger.flush();
    return { status: "Ready", ...await exportDiagnostics(projectRoot, environment, logger, input.diagnostics ?? {}, required(input.outputDirectory, "outputDirectory"), input.runId ? await store.loadRun(input.runId) : void 0) };
  }
  if (command === "run status")
    return summary(await store.loadRun(required(input.runId, "runId")));
  const identity = required(input.identity, "identity");
  if (command.startsWith("list ")) {
    const coordinator = new ListCoordinator(store, identity, required(input.listPlan, "listPlan"));
    if (command === "list continuation") {
      requireValue(release, "VerifiedPluginPublicationRequired", "release");
      return { ...await listCreateContinuation(coordinator, release, signal) };
    }
    if (command === "list verify-create") {
      return verifyListCreate(coordinator, input.listReadback);
    }
    if (command === "list init") {
      await coordinator.start();
      return { ...await coordinator.summary() };
    }
    if (command === "list draft")
      return { status: "Unsupported", ...coordinator.draft([]) };
    if (command === "list next" || command === "list summary")
      return { ...await coordinator.summary() };
    if (command === "list fields")
      return { status: "Ready", ...await coordinator.fields() };
    if (command === "list form")
      return { status: "Ready", ...await coordinator.form() };
    if (command === "list notification-scope")
      return { status: "Ready", ...await coordinator.notificationScope() };
    const selectedRevision = required(input.revision, "revision");
    if (command === "list prepare-standard-child") {
      requireValue(release && approvedPlan, "ObjectPlanApprovalRequired", "command");
      return prepareStandardListChild(coordinator, release, selectedRevision, input.listDefaultTitles, input.listChildReads, logger, signal);
    }
    if (command === "list reconcile-create") {
      return new NativeBasicListAdapter(identity, coordinator.plan).reconcileCreate(store, selectedRevision, input.listCreateReadback);
    }
    if (command === "list reconcile-default")
      return reconcileListDefault(coordinator, selectedRevision, required(input.stepKey, "stepKey"), input.listDefaultReadback);
    if (command === "list reconcile-fields")
      return reconcileListFields(coordinator, selectedRevision, input.listFieldsReadback);
    if (command === "list claim-next")
      return claimNextListWrite(coordinator, selectedRevision, logger);
    if (command === "list accept-next") {
      return acceptNextListWrite(coordinator, selectedRevision, required(input.action, "action"), required(input.response, "response"), logger, input.hostDurationMs);
    }
    if (command === "list initialize-children") {
      if (release) {
        const upgrade = await listRunPreparationUpgrade(coordinator, release, selectedRevision);
        if (upgrade)
          return { ...await coordinator.summary(), status: "Unsupported", error: upgrade };
      }
      await coordinator.initializeChildren(selectedRevision, required(input.listMetadata, "listMetadata"), required(input.listChildIdentities, "listChildIdentities"));
      return { ...await coordinator.summary() };
    }
    if (["list prepare-create", "list restore-create", "list submit-handoff", "list dispatch-gate", "list accept-response"].includes(command)) {
      const root = new NativeBasicListAdapter(identity, coordinator.plan);
      if (command === "list prepare-create") {
        const run = await root.prepare(store, selectedRevision, required(input.listCreateReads, "listCreateReads"), required(input.snapshots, "snapshots"));
        return { status: "Ready", revision: run.revision, proof: "HardValidatedFixedRequest", remoteWrite: false };
      }
      if (command === "list restore-create")
        return { status: "Ready", fixedRequest: await root.restorePrepared(store, selectedRevision), remoteWrite: false };
      if (command === "list submit-handoff")
        return { status: "Accepted", ...await root.submitHandoff(store, selectedRevision) };
      if (command === "list dispatch-gate")
        return { status: "Accepted", ...await root.dispatchGate(store, selectedRevision, required(input.action, "action")) };
      return { status: "Ready", ...await root.acceptResponse(store, selectedRevision, required(input.action, "action"), required(input.response, "response")) };
    }
    if (command === "list child-context")
      return { status: "Ready", context: await coordinator.childContext(selectedRevision, required(input.stepKey, "stepKey"), required(input.attempt, "attempt")) };
    if (["list bind-child-reads", "list prepare-child", "list restore-child"].includes(command)) {
      const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt"), restore2 = command === "list restore-child";
      const child = await coordinator.childContext(selectedRevision, stepKey2, attempt2, restore2 ? "Restore" : "Prepare");
      const createsView = child.objectKind === "View" && child.operation === "Create";
      requireValue(!createsView || restore2, "ListViewCreateRequiresNativePrepare", stepKey2);
      const plan = coordinator.plan, fieldAdapter = new NativeFieldsAdapter(identity, logger), viewAdapter = new NativeViewAdapter(identity, createsView ? "create" : "update", logger);
      const formAdapter = child.objectKind === "Form" || child.objectKind === "FormDisplay" ? new NativeFormAdapter(identity, child.objectKind === "Form" ? child.operation === "Create" ? "form" : "form-update" : "display", logger, plan) : void 0;
      const notification = child.objectKind === "Notification" ? new NativeNotificationAdapter(identity, "create", plan, notificationAuthority()) : void 0;
      if (restore2) {
        const request = await (child.objectKind === "Fields" ? fieldAdapter : child.objectKind === "View" ? viewAdapter : formAdapter ?? notification).restorePrepared(store, selectedRevision, stepKey2, attempt2);
        return { status: "Ready", request, proof: "HardValidatedFixedRequest", automaticReplay: false, automaticReadback: false };
      }
      const sources = required(input.snapshots, "snapshots");
      const reads = required(input.listChildReads, "listChildReads"), key = child.objectKind === "FormDisplay" ? "display" : child.objectKind.toLowerCase();
      exact(reads, [key], [], "listChildReads");
      if (command === "list bind-child-reads") {
        const bound = child.objectKind === "Fields" ? await fieldAdapter.bindReads(store, selectedRevision, stepKey2, attempt2, required(reads.fields, "fields"), sources) : child.objectKind === "View" ? await viewAdapter.bindListReads(store, selectedRevision, stepKey2, attempt2, required(reads.view, "view"), sources, plan) : formAdapter ? await formAdapter.bindReads(store, selectedRevision, stepKey2, attempt2, required(child.objectKind === "Form" ? reads.form : reads.display, key), sources) : await notification.bindReads(store, selectedRevision, stepKey2, attempt2, required(reads.notification, "notification"), sources);
        return { status: "Ready", ...bound, proof: "NecessaryReadBinding", remoteRead: false };
      }
      const childInput = input.listChildInput ?? {};
      const inputKey = child.objectKind === "Form" && child.operation === "Create" ? "formCreate" : key;
      exact(childInput, ["Form", "View", "Notification"].includes(child.objectKind) ? [inputKey] : [], [], "listChildInput");
      const prepared = child.objectKind === "Fields" ? await fieldAdapter.prepare(store, selectedRevision, stepKey2, attempt2, required(reads.fields, "fields"), sources, plan.fields, plan.fields.map(({ fieldId, generatedIds, ...intent }) => intent)) : child.objectKind === "Form" ? child.operation === "Create" ? await formAdapter.prepareListCreate(store, selectedRevision, stepKey2, attempt2, required(reads.form, "form"), sources, required(childInput.formCreate, "formCreate")) : await formAdapter.prepareUpdate(store, selectedRevision, stepKey2, attempt2, required(reads.form, "form"), sources, required(childInput.form, "form")) : child.objectKind === "FormDisplay" ? await formAdapter.prepareDisplay(store, selectedRevision, stepKey2, attempt2, required(reads.display, "display"), sources, child.form.stepKey, child.form.attempt) : child.objectKind === "View" ? await viewAdapter.prepareListColumns(store, selectedRevision, stepKey2, attempt2, required(reads.view, "view"), sources, required(childInput.view, "view"), plan) : await notification.prepareList(store, selectedRevision, stepKey2, attempt2, required(reads.notification, "notification"), sources, required(childInput.notification, "notification"));
      const saved = "run" in prepared ? prepared.run : prepared;
      return { status: "Ready", revision: saved.revision, stepKey: stepKey2, attempt: attempt2, proof: "HardValidatedFixedRequest", remoteWrite: false };
    }
    if (command === "list resume")
      return { ...await coordinator.resume(selectedRevision) };
    if (command === "list repair")
      return { ...await coordinator.repair(selectedRevision, required(input.stepKey, "stepKey"), required(input.attempt, "attempt")) };
    await coordinator.attachDefaults(selectedRevision, required(input.listMetadata, "listMetadata"), input.listMissingViewId);
    return { ...await coordinator.summary() };
  }
  if (command === "run init")
    return summary(await store.createRun(identity, required(input.steps, "steps")));
  const revision = required(input.revision, "revision");
  requireValue(Number.isSafeInteger(revision) && revision > 0, "InvalidRevision", "revision");
  if (command.startsWith("document ")) {
    const document = new NativeDocumentLibraryAdapter(identity, logger, void 0, release);
    if (command !== "document accept-response")
      signal?.throwIfAborted();
    if (command === "document dispatch-gate")
      return { status: "Accepted", ...await document.dispatchGate(store, revision, required(input.action, "action"), signal) };
    if (command === "document accept-response") {
      const accepted = await document.acceptResponse(store, revision, required(input.action, "action"), required(input.response, "response"));
      return { ...summary(accepted.run), ...accepted };
    }
    const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
    if (command === "document verify-create")
      return document.verifyCreate(store, revision, stepKey2, attempt2, input.documentReadback, signal);
    if (command === "document restore-prepared")
      return { status: "Ready", fixedRequest: await document.restorePrepared(store, revision, stepKey2, attempt2, signal), remoteWrite: false };
    if (command === "document submit-handoff")
      return { status: "Accepted", ...await document.submitHandoff(store, revision, stepKey2, attempt2, signal) };
    const snapshots = input.snapshots ?? (release ? [await currentDocumentSnapshotSource(release, signal)] : void 0);
    const prepared = await document.prepare(store, revision, stepKey2, attempt2, required(input.documentInput, "documentInput"), required(input.documentReads, "documentReads"), required(snapshots, "snapshots"), signal);
    return { status: "Ready", ...prepared, proof: "HardValidatedFixedRequest", remoteWrite: false };
  }
  if (command.startsWith("notification ")) {
    if (command.startsWith("notification baseline-")) {
      const create = new NativeNotificationAdapter(identity, "create", void 0, notificationAuthority()), key = required(input.createStepKey, "createStepKey"), attempt3 = required(input.createAttempt, "createAttempt");
      const confirmed = await create.confirmedNotification(store, key, attempt3), run = await store.loadRun(identity.runId);
      requireValue(run.revision === revision, "RevisionConflict", "revision");
      requireValue(!run.cancelled || command === "notification baseline-accept", "RunCancelled", "identity");
      const target = requireListTarget(run.steps.find((s) => s.definition.stepKey === key).definition.target);
      const reader = new NotificationBaselineReader(required(input.baselineDirectory, "baselineDirectory"), identity, store);
      if (command === "notification baseline-prepare")
        return { status: "Ready", readStep: await reader.prepare(confirmed, target, required(input.snapshot, "snapshot")) };
      if (command === "notification baseline-dispatch")
        return { status: "Accepted", call: await reader.dispatch(confirmed) };
      const baseline = await reader.confirmed(confirmed).catch(() => void 0);
      requireValue(!baseline, "BaselineReadAlreadySucceeded", "read");
      const result2 = await reader.accept(confirmed, required(input.baselineAction, "baselineAction"), required(input.response, "response"));
      return { status: result2.phase === "Succeeded" ? "Succeeded" : "Unknown", readStep: result2 };
    }
    const notification = new NativeNotificationAdapter(identity, required(input.notificationOperation, "notificationOperation"), void 0, notificationAuthority());
    if (command === "notification accept-response") {
      const result2 = await notification.acceptResponse(store, required(input.revision, "revision"), required(input.action, "action"), required(input.response, "response"));
      return { ...summary(result2.run), duplicate: result2.duplicate, callSucceeded: result2.callSucceeded };
    }
    if (command === "notification dispatch-gate") {
      const result2 = await notification.dispatchGate(store, required(input.revision, "revision"), required(input.action, "action"));
      return { ...summary(result2.run), call: result2.call, action: result2.action };
    }
    const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
    if (command === "notification submit-handoff") {
      const result2 = await notification.submitHandoff(store, revision, stepKey2, attempt2);
      return { ...summary(result2.run), action: result2.action, payload: result2.payload };
    }
    const reads = required(input.notificationReads, "notificationReads"), sources = required(input.snapshots, "snapshots");
    if (command === "notification bind-reads") {
      const result2 = await notification.bindReads(store, revision, stepKey2, attempt2, reads, sources);
      return { ...summary(result2.run), action: result2.action };
    }
    const result = command === "notification prepare" ? await notification.prepare(store, revision, stepKey2, attempt2, reads, sources, required(input.notificationInput, "notificationInput")) : await notification.prepareUpdate(store, revision, stepKey2, attempt2, reads, sources, required(input.createStepKey, "createStepKey"), required(input.createAttempt, "createAttempt"), required(input.baselineDirectory, "baselineDirectory"));
    return { ...summary(result.run), preparedNotification: result.prepared, fixedRequest: result.fixedRequest, proof: result.proof };
  }
  if (command.startsWith("public-form ")) {
    const form = new NativePublicFormAdapter(identity, command.includes("baseline-") ? "create" : required(input.publicFormOperation, "publicFormOperation"), logger);
    if (command === "public-form capabilities")
      return { status: "Ready", ...form.capabilities() };
    if (command.includes("baseline-")) {
      const create = await form.confirmedPublicForm(store, required(input.createStepKey, "createStepKey"), required(input.createAttempt, "createAttempt"));
      const reader = new PublicFormBaselineReader(required(input.baselineDirectory, "baselineDirectory"), identity, store);
      if (command === "public-form baseline-prepare")
        return { status: "Ready", readStep: await reader.prepare(create, requireListTarget((await store.loadRun(identity.runId)).steps.find((s) => s.definition.stepKey === create.stepKey).definition.target), required(input.snapshot, "snapshot")) };
      if (command === "public-form baseline-dispatch")
        return { status: "Ready", call: await reader.dispatch(create) };
      const readStep = await reader.accept(create, required(input.publicFormBaselineAction, "publicFormBaselineAction"), required(input.response, "response"));
      return { status: readStep.phase === "Succeeded" ? "Ready" : "Unknown", readStep };
    }
    if (command === "public-form accept-response") {
      const result2 = await form.acceptResponse(store, required(input.revision, "revision"), required(input.action, "action"), required(input.response, "response"));
      return { ...summary(result2.run), duplicate: result2.duplicate };
    }
    if (command === "public-form dispatch-gate") {
      const result2 = await form.dispatchGate(store, required(input.revision, "revision"), required(input.action, "action"));
      return { ...summary(result2.run), call: result2.call, dispatch: result2.dispatch };
    }
    const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
    if (command === "public-form submit-handoff") {
      const result2 = await form.submitHandoff(store, required(input.revision, "revision"), stepKey2, attempt2);
      return { ...summary(result2.run), action: result2.action, payload: result2.payload };
    }
    if (command === "public-form restore-prepared")
      return { status: "Ready", fixedRequest: await form.restorePrepared(store, required(input.revision, "revision"), stepKey2, attempt2), remoteWrite: false };
    const reads = required(input.publicFormReads, "publicFormReads"), sources = required(input.snapshots, "snapshots");
    if (command === "public-form bind-reads") {
      const result2 = await form.bindReads(store, required(input.revision, "revision"), stepKey2, attempt2, reads, sources);
      return { ...summary(result2.run), action: result2.action };
    }
    let publicFormRevision = required(input.revision, "revision");
    if (command === "public-form prepare-update" && reads.existing !== void 0) {
      required(input.publicFormUpdateInput, "publicFormUpdateInput");
      requireValue(input.createStepKey === void 0 && input.createAttempt === void 0 && input.baselineDirectory === void 0, "UnexpectedPublicFormCreateDependency", "publicFormReads.existing");
      const step = (await store.loadRun(identity.runId)).steps.find((item) => item.definition.stepKey === stepKey2);
      if (step && !currentAttempt(step).readAction) {
        const bound = await form.bindReads(store, publicFormRevision, stepKey2, attempt2, reads, sources);
        publicFormRevision = bound.run.revision;
      }
    }
    const result = command === "public-form prepare" ? await form.prepare(store, publicFormRevision, stepKey2, attempt2, reads, sources, required(input.publicFormInput, "publicFormInput")) : await form.prepareUpdate(store, publicFormRevision, stepKey2, attempt2, reads, sources, input.createStepKey, input.createAttempt, input.baselineDirectory, required(input.publicFormUpdateInput, "publicFormUpdateInput"));
    return { ...summary(result.run), fixedRequest: result.fixedRequest };
  }
  if (command.startsWith("form ")) {
    if (release)
      assertCliRelease(release, command, input);
    const form = new NativeFormAdapter(identity, required(input.formOperation, "formOperation"), logger, input.listPlan);
    if (command === "form accept-response") {
      const result2 = await form.acceptResponse(store, revision, required(input.action, "action"), required(input.response, "response"));
      return { ...summary(result2.run), duplicate: result2.duplicate, receiptSource: "host-reported" };
    }
    if (command === "form dispatch-gate") {
      const result2 = await form.dispatchGate(store, revision, required(input.action, "action"));
      return { ...summary(result2.run), action: result2.action, call: result2.call, dispatch: result2.dispatch, authorization: result2.authorization };
    }
    const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
    if (command === "form verify-readback")
      return form.verifyReadback(store, revision, stepKey2, attempt2, input.response);
    if (command === "form restore-prepared")
      return { status: "Ready", fixedRequest: await form.restorePrepared(store, revision, stepKey2, attempt2), remoteWrite: false };
    if (command === "form submit-handoff") {
      const result2 = await form.submitHandoff(store, revision, stepKey2, attempt2);
      return { ...summary(result2.run), action: result2.action, payload: result2.payload, dispatch: "requires-one-time-native-gate" };
    }
    const reads = required(input.formReads, "formReads"), sources = required(input.snapshots, "snapshots");
    if (command === "form bind-reads") {
      const result2 = await form.bindReads(store, revision, stepKey2, attempt2, reads, sources);
      return { ...summary(result2.run), action: result2.action, dispatch: "none-already-host-observed" };
    }
    if (command === "form prepare-existing-fields") {
      const result2 = await form.prepareExistingFields(store, revision, stepKey2, attempt2, reads, sources, required(input.existingFieldsFormInput, "existingFieldsFormInput"));
      return { ...summary(result2.run), preparedForm: result2.prepared, fixedRequest: result2.fixedRequest };
    }
    const result = command === "form prepare-update" ? await form.prepareUpdate(store, revision, stepKey2, attempt2, reads, sources, required(input.formUpdateInput, "formUpdateInput")) : command === "form prepare" ? await form.prepare(store, revision, stepKey2, attempt2, reads, sources, required(input.formInput, "formInput")) : await form.prepareDisplay(store, revision, stepKey2, attempt2, reads, sources, required(input.formStepKey, "formStepKey"), required(input.formAttempt, "formAttempt"));
    return { ...summary(result.run), preparedForm: result.prepared, fixedRequest: result.fixedRequest };
  }
  if (command.startsWith("fields ")) {
    const fields = new NativeFieldsAdapter(identity, logger);
    if (command === "fields accept-response") {
      const result2 = await fields.acceptResponse(store, revision, required(input.action, "action"), required(input.response, "response"));
      return { ...summary(result2.run), duplicate: result2.duplicate, confirmedFields: result2.confirmedFields, receiptSource: "host-reported" };
    }
    if (command === "fields dispatch-gate") {
      const result2 = await fields.dispatchGate(store, revision, required(input.action, "action"));
      return { ...summary(result2.run), action: result2.action, call: result2.call, dispatch: result2.dispatch, authorization: result2.authorization };
    }
    const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
    if (command === "fields reconcile") {
      const recovered = await fields.reconcileUnknown(store, revision, stepKey2, attempt2, input.listFieldsReadback);
      return "calls" in recovered ? recovered : { ...summary(recovered.run), duplicate: recovered.duplicate };
    }
    if (command === "fields submit-handoff") {
      const result2 = await fields.submitHandoff(store, revision, stepKey2, attempt2);
      return { ...summary(result2.run), action: result2.action, payload: result2.payload, dispatch: "requires-one-time-native-gate" };
    }
    const reads = required(input.fieldsReads, "fieldsReads"), sources = required(input.snapshots, "snapshots");
    if (command === "fields bind-reads") {
      const result2 = await fields.bindReads(store, revision, stepKey2, attempt2, reads, sources);
      return { ...summary(result2.run), action: result2.action, dispatch: "none-already-host-observed" };
    }
    const result = await fields.prepare(store, revision, stepKey2, attempt2, reads, sources, required(input.additions, "additions"), required(input.approved, "approved"));
    return { ...summary(result.run), preparedFields: result.preparedFields, fixedRequest: result.fixedRequest, skippedFields: result.skippedFields };
  }
  if (command.startsWith("native ")) {
    const operation = ["native prepare-create", "native prepare-layout-create"].includes(command) ? "create" : ["native prepare-update", "native prepare-layout-update"].includes(command) ? "update" : command === "native layout-neighbor-read-handoff" ? required(input.reads, "reads").action.binding.operation === "create" ? "create" : "update" : required(input.nativeOperation, "nativeOperation");
    const native = new NativeViewAdapter(identity, operation, logger);
    if (command === "native layout-neighbor-read-handoff")
      return { status: "Ready", ...await native.layoutNeighborReadHandoff(store, revision, required(input.reads, "reads")) };
    if (command === "native decode-read")
      return { status: "Ready", context: await native.decodeReads(store, revision, required(input.reads, "reads")), source: "host-reported-response", authorization: "none-from-file" };
    if (command === "native accept-response") {
      const result = await native.acceptResponse(store, revision, required(input.action, "action"), required(input.response, "response"));
      return { ...summary(result.run), duplicate: result.duplicate, receiptSource: "host-reported", execution: "native-host-handoff" };
    }
    if (command === "native dispatch-gate") {
      const result = await native.dispatchGate(store, revision, required(input.action, "action"));
      return { ...summary(result.run), action: result.action, call: result.call, dispatch: result.dispatch, authorization: result.authorization };
    }
    const stepKey2 = required(input.stepKey, "stepKey"), attempt2 = required(input.attempt, "attempt");
    if (command === "native read-handoff" || command === "native read-layout-handoff") {
      const result = await native.readHandoff(store, revision, stepKey2, attempt2, required(input.snapshots, "snapshots"), command === "native read-layout-handoff");
      return { ...summary(result.run), action: result.action, calls: result.calls, dispatch: result.dispatch };
    }
    if (command === "native submit-handoff") {
      const result = await native.submitHandoff(store, revision, stepKey2, attempt2);
      return { ...summary(result.run), action: result.action, payload: result.payload, dispatch: "requires-one-time-native-gate" };
    }
    const reads = required(input.reads, "reads"), sources = required(input.snapshots, "snapshots");
    const run = command === "native prepare-create" ? await native.prepareCreate(store, revision, stepKey2, attempt2, required(input.viewInput, "viewInput"), reads, sources) : command === "native prepare-layout-create" ? await native.prepareLayoutCreate(store, revision, stepKey2, attempt2, required(input.viewInput, "viewInput"), reads, sources) : command === "native prepare-layout-update" ? await native.prepareLayoutUpdate(store, revision, stepKey2, attempt2, required(input.viewLayoutUpdateInput, "viewLayoutUpdateInput"), reads, sources) : await native.prepareUpdate(store, revision, stepKey2, attempt2, required(input.viewInput, "viewInput"), reads, sources);
    const prepared = currentAttempt(run.steps.find((s) => s.definition.stepKey === stepKey2)).prepared;
    return { ...summary(run), preparedView: prepared.kind === "PreparedView" ? prepared.view : null, fixedRequest: prepared.request };
  }
  if (command === "run resume") {
    const { writerOwnerId } = input;
    const legacyOwnerId = input.recoveryToken;
    requireValue(writerOwnerId === void 0 || legacyOwnerId === void 0 || writerOwnerId === legacyOwnerId, "WriterRecoveryIdentityMismatch", "writerOwnerId");
    const ownerId = writerOwnerId ?? legacyOwnerId;
    if (ownerId !== void 0)
      await store.recoverWriter(text(ownerId, "writerOwnerId"));
    return summary(await store.resume(identity, revision));
  }
  if (command === "run cancel")
    return summary(await store.cancelRun(identity, revision));
  if (command === "accept-receipt") {
    const result = await store.acceptReceipt(identity, revision, required(input.receipt, "receipt"));
    return { ...summary(result.run), duplicate: result.duplicate, receiptSource: "host-reported", validation: "local-correlation-only", liveAdapter: "unsupported", businessRuntime: "unproven" };
  }
  const stepKey = required(input.stepKey, "stepKey"), attempt = required(input.attempt, "attempt");
  if (command === "run new-attempt")
    return summary(await store.newAttempt(identity, revision, stepKey, attempt));
  if (command === "view prepare") {
    const value = required(input.value, "value");
    exact(value, ["input", "snapshots", "binding"], ["fixed"], "value");
    if (input.fixedRequest)
      adapter.requireHandoff(true);
    const run = await store.prepareView(identity, revision, stepKey, attempt, { ...value, ...input.fixedRequest ? { encode: () => input.fixedRequest } : {} });
    const prepared = currentAttempt(run.steps.find((s) => s.definition.stepKey === stepKey)).prepared;
    return {
      ...summary(run),
      artifactRef: { directory, runId: identity.runId, stepKey, attempt },
      preview: prepared.kind === "PreparedView" ? { diffPaths: prepared.view.diffPaths, allocatedKeys: prepared.view.allocatedKeys, projectionIgnored: prepared.view.projectionIgnored, payloadRemoved: prepared.view.payloadRemoved } : {}
    };
  }
  const host = adapter.requireHandoff(command !== "read handoff");
  const handoff = command === "read handoff" ? await store.readHandoff(identity, revision, stepKey, attempt, host.binding, host.connection, required(input.snapshots, "snapshots")) : await store.fileHandoff(identity, revision, stepKey, attempt, command === "submit handoff" ? "Submit" : "PreparedView", host.binding, host.connection);
  return {
    ...summary(handoff.run),
    action: handoff.action,
    payload: handoff.payload,
    execution: host.mode,
    dispatch: command === "prepared handoff" ? "host-review-only-requires-independent-codec" : "offline-host-request",
    retryDisposition: "manual"
  };
}
var localSystemErrorCodes = /* @__PURE__ */ new Set(["EACCES", "EPERM", "ENOENT", "EEXIST", "ENOTDIR", "EISDIR", "ELOOP", "ENOSPC", "EROFS", "EIO", "EMFILE", "EBUSY", "EXDEV"]);
var localSystemOperations = /* @__PURE__ */ new Set(["realpath", "lstat", "stat", "access", "mkdir", "open", "read", "write", "fsync", "rename", "unlink", "link", "chmod", "scandir"]);
function dashboardFieldDiagnostic(error) {
  if (!(error instanceof ProtocolError) || !/^(?:UnknownField|MissingField|Dashboard\w+|Invalid(?:String|Object|Int64))$/.test(error.code))
    return void 0;
  const path = error.path;
  if (!isDashboardFieldPath(path))
    return void 0;
  return { field: path, invalidPaths: [path] };
}
var formReportStringPaths = /* @__PURE__ */ new Set([
  "DefKey",
  "Name",
  "Model/Attr",
  "Model/Settings",
  "List/LayoutView",
  "Layouts/LayoutView",
  "Layouts/Title",
  "Layouts/Ext1",
  "Fields/FieldName",
  "Fields/InternalName",
  "Fields/DisplayName",
  "Fields/Type",
  "Fields/Rules",
  "source/form/name",
  "title",
  "Label"
]);
function formReportFieldDiagnostic(command, error) {
  if (command === "report-designer prepare-form-report" && error instanceof ProtocolError && error.code === "InvalidString" && formReportStringPaths.has(error.path))
    return { field: error.path };
}
function localSystemDiagnostic(error) {
  const { code, syscall } = error ?? {};
  return typeof code === "string" && localSystemErrorCodes.has(code) ? { systemErrorCode: code, ...typeof syscall === "string" && localSystemOperations.has(syscall) ? { systemOperation: syscall } : {} } : void 0;
}
var InvalidCommandInputJson = class extends ProtocolError {
  location;
  constructor(error) {
    super("InvalidInputJson", "command input");
    const match = / at position \d+ \(line (\d+) column (\d+)\)$/.exec(error.message);
    if (match)
      this.location = { line: Number(match[1]), column: Number(match[2]) };
  }
};
async function main(argv = process.argv.slice(2), hostServices = {}) {
  let logger, command = "unavailable";
  const observation = new ExecutionObservation();
  let finish = observation.stage("startup"), phase = "startup";
  let context2 = { requestId: "cli-" + randomUUID3(), traceId: "cli" };
  try {
    const words = [], options = {};
    for (let i = 0; i < argv.length; i++) {
      const arg = argv[i];
      if (!arg.startsWith("--")) {
        requireValue(Object.keys(options).length === 0, "InvalidArguments", "arguments");
        words.push(arg);
        continue;
      }
      requireValue(["--input", "--project-root", "--log-level", "--diagnostic-seconds"].includes(arg) && !Object.hasOwn(options, arg) && argv[i + 1] && !argv[i + 1].startsWith("--"), "InvalidArguments", "arguments");
      options[arg] = argv[++i];
    }
    command = words.join(" ");
    requireValue(Object.hasOwn(keys, command), "UnknownCommand", "command");
    const projectRoot = resolve2(required(options["--project-root"], "project-root"));
    const loggingOptions = { logLevel: options["--log-level"], diagnosticSeconds: options["--diagnostic-seconds"] };
    requireValue(await canonicalLocalPath(projectRoot) === projectRoot, "InvalidProjectRoot", "project-root");
    const release = await loadCliRelease(fileURLToPath(new URL("../../", import.meta.url)));
    let input = {};
    if (options["--input"]) {
      const bytes = await readFile(resolve2(options["--input"]), "utf8");
      let parsed;
      try {
        parsed = JSON.parse(bytes);
      } catch (error) {
        if (!(error instanceof SyntaxError))
          throw error;
        logger = await createRuntimeLogger({
          ...loggingOptions,
          projectRoot,
          environment: release?.environment ?? "uat",
          host: release?.host ?? "codex",
          pluginVersion: release?.pluginVersion ?? "0.1.0",
          sdkVersion: "0.1.0",
          processInstanceId: "cli-" + randomUUID3()
        });
        throw new InvalidCommandInputJson(error);
      }
      input = object(parsed, "input");
    }
    if (release)
      assertCliRelease(release, command, input);
    if (release && keys[command].includes("environment") && input.environment === void 0)
      input.environment = release.environment;
    context2 = {
      ...context2,
      traceId: input.identity?.runId ?? input.runId ?? "cli",
      ...input.identity ? { runId: input.identity.runId, planRef: input.identity.planRef } : input.runId ? { runId: input.runId } : {},
      ...input.stepKey ? { stepKey: input.stepKey, attempt: input.attempt } : {},
      ...input.receipt?.action ? { actionRef: input.receipt.action.actionRef } : {}
    };
    logger = await createRuntimeLogger({ ...loggingOptions, projectRoot, environment: release?.environment ?? input.environment ?? input.identity?.environment ?? input.host?.connection.environment ?? "uat", host: release?.host ?? input.identity?.host ?? input.host?.connection.host ?? "codex", pluginVersion: release?.pluginVersion ?? "0.1.0", sdkVersion: "0.1.0", processInstanceId: "cli-" + randomUUID3() });
    finish("Succeeded");
    finish = void 0;
    logger.log({ level: "INFO", event: "runtime.started", component: "CLI", context: context2 });
    phase = command.includes("handoff") || command.endsWith("dispatch-gate") || /[ -]claim$/.test(command) ? "handoff" : command === "accept-receipt" || /[ -]accept(?:-response)?$/.test(command) ? "receipt" : command.includes("resume") ? "recovery" : command.includes("prepare") ? "prepare" : "read";
    finish = observation.stage(phase);
    logger.log({ level: "INFO", event: "stage.started", component: "CLI", phase, context: context2 });
    const original = await executeCli(command, input, projectRoot, logger, release, void 0, hostServices);
    const result = release?.host === "claude" || release?.host === "workbuddy" ? new ClaudeCodeHostAdapter().projectHandoff(original, command, product.plugins[release.host], release.host) : original;
    if (result.action && typeof result.action === "object" && "actionRef" in result.action && typeof result.action.actionRef === "string")
      context2 = { ...context2, actionRef: result.action.actionRef };
    const completed = finish(String(result.status), { modelCalls: 0, mcpCalls: 0 });
    finish = void 0;
    logger.log({ level: "INFO", event: "stage.finished", component: "CLI", phase, context: context2, durationMs: completed.durationMs, status: String(result.status) });
    logger.log({
      level: "INFO",
      event: "run.statistics",
      component: "CLI",
      ...observation.summary(["Failed", "Cancelled", "Unknown"].includes(String(result.status)) ? result.status : "Succeeded"),
      context: context2
    });
    await logger.close();
    process.stdout.write(JSON.stringify({
      protocolVersion: "1.0",
      sdkVersion: "0.1.0",
      command,
      ...result,
      ...release ? { logging: logger.effectiveConfiguration() } : {}
    }) + "\n");
    return exitCode(result.status);
  } catch (error) {
    const code = error instanceof ProtocolError ? error.code : error instanceof Error && error.message === "LocalWriterConflict" ? "LocalWriterConflict" : "CliOperationFailed";
    const status = ["TrustedHostUnavailable", "RequiredHostCapabilityUnavailable", "UntrustedHostEvidence"].includes(code) ? "Unsupported" : "Failed";
    const details = error instanceof InvalidCommandInputJson ? { inputStage: "CommandInput", ...error.location } : error instanceof FormReportParentStatusError ? { field: error.path, expectedStatus: error.expectedStatus, actualStatus: error.actualStatus } : error instanceof ListFieldFormulaError ? { field: error.field, reason: error.reason, formulaPath: error.formulaPath } : code === "SampleFieldNotWritableUseFieldName" && error instanceof ProtocolError ? { field: error.path, expectedKey: "FieldName", fieldSource: "data_fields_get" } : (code === "ReportDraftParentMismatch" || code === "ReportSettingsInvalid") && error instanceof ProtocolError ? { field: error.path } : error instanceof DashboardResourceScopeDenied ? { resourcePath: error.path, requiredScope: error.requiredScope } : code === "AppMetadataParentRequired" || code === "AppMetadataParentMissing" ? { field: "Metadatas[].ParentID", root: "CategoryID", child: "Parent metadata ID in the same category" } : code === "DataReportResourceDraftRequired" ? { field: "detail.Model.ResourceDraft", expected: "Serialized report graph object" } : code === "RequiredFormIdMissing" ? { field: "Model.Settings.Fields", requiredSystemKey: "FormID", count: 1 } : code === "AppSchemaConst" ? schemaValidationDiagnostic(error) : code === "InvalidMcpEvidenceJson" ? { inputStage: "McpEvidence" } : workflowFormDiagnostic(command, error) ?? formReportFieldDiagnostic(command, error) ?? dashboardFieldDiagnostic(error) ?? (code === "ObjectPlanPublicationMismatch" || code === "RunSnapshotBindingMismatch" ? { recoveryDiscovery: "OriginalPublicationOrCompatibleMigrationRequired" } : code === "CliOperationFailed" ? localSystemDiagnostic(error) : void 0);
    const diagnostic = {
      level: "ERROR",
      event: "runtime.error",
      component: "CLI",
      phase,
      status,
      errorCode: code,
      retryDisposition: "none",
      ...details ? { details } : {}
    };
    const completed = finish?.("Failed");
    logger?.log({ ...diagnostic, context: context2 });
    logger?.log({ level: "INFO", event: "stage.finished", component: "CLI", phase, context: context2, status: "Failed", ...completed ? { durationMs: completed.durationMs } : {} });
    logger?.log({ level: "INFO", event: "run.statistics", component: "CLI", context: context2, ...observation.summary("Failed") });
    await logger?.close();
    process.stderr.write(JSON.stringify(diagnostic) + "\n");
    process.stdout.write(JSON.stringify({
      protocolVersion: "1.0",
      sdkVersion: "0.1.0",
      command,
      status,
      error: { code, ...details ? { details } : {} },
      retryDisposition: "none",
      ...command === "run cancel" ? { cancellationDurability: "unconfirmed", restartAction: "explicitly-cancel-again" } : {}
    }) + "\n");
    return exitCode(status);
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve2(process.argv[1])).href)
  process.exitCode = await main();
export {
  cliCommandNames,
  dashboardFieldDiagnostic,
  executeCli,
  executeCreationPlans,
  formReportFieldDiagnostic,
  main
};
