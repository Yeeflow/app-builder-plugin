import "./chunk-MILB6EIB-part7.js";
import { assertJson, canonicalJson, exact, int64, requireValue, text, sha256, validateResourceContents, deepFreeze, object, assertResourceReleaseIdentity, contentDigest, WORKFLOW_BUILDER_PHASES, normalizedScopes, scopeAllows, isFieldWriteAcknowledgement, ProtocolError, ordinalIgnoreCaseKey, parseNativeJson, NativeJsonParseError, serializeNativeJsonString, trimBuilderWhitespace, isBuilderWhitespace, requireFixedResources, parseNativeGuidExact, listWorkflowCaseLabel, DOCUMENT_SAMPLE_PATH, requireFixedResource, NativeJsonElement, NativeJsonDocument, parseNativeGuid, NATIVE_LAYOUT_SOURCES, nativeLayoutTypes, nativeLayoutResources, resolveJsonProperty } from "./chunk-MILB6EIB-part0.js";
import { getAlreadyFinalizedWorkflowMetadataError, validateFinalizedApprovalDefinition, validateFinalizedApprovalDefinitionStages, createWorkflowDefinitionValidationContext, withSequentialApprovalLayoutIfMissing, checkScheduledWorkflowTarget, scheduledDraftContractHash, validateScheduledWorkflowDraftResources, validateScheduledWorkflowConstructionResources, validateScheduledWorkflowResources, validateWorkflowForms, WorkflowGraphValidationError } from "./chunk-MILB6EIB-part7.js";
import { checkAppExecutionTarget, checkedAkAgentNativeSaveInput, checkedAkAgentExecutionInput, checkedAppExecutionInput, FilterSourceError, nativeJsonNodeDeepEquals, nativeNodeObject, cloneNativeJsonNode, writeNativeJsonNode, diffViewPaths } from "./chunk-MILB6EIB-part4.js";
import { validateWorkflowVariables, workflowIdentifier, checkedDashboardExecutionInput, checkedDataReportExecutionInput, filterKey, mutateFilter, resolveFilterMetadata, validateFilterDomain } from "./chunk-MILB6EIB-part5.js";
import { evaluateWorkflowNodeFinalStages, deserializeNativeJson, serializeNativeJson } from "./chunk-MILB6EIB-part6.js";
import { checkedComponentPermissionExecutionInput } from "./chunk-MILB6EIB-part2.js";


// dist/core/domains/workflow/workflow.js
var WORKFLOW_CREATE_NAME = "T20 UAT Approval Workflow";
var WORKFLOW_UPDATE_NAME = "T20 UAT Approval Workflow Updated";
var json3 = (value3) => {
  assertJson(value3);
  return value3;
};
var equal4 = (a, b) => canonicalJson(json3(a)) === canonicalJson(json3(b));
var samplePaths2 = {
  StartNoneEvent: "samples/workflow/node/StartNoneEvent/default.json",
  MultiAssignmentTask: "samples/workflow/node/MultiAssignmentTask/default.json",
  EndNoneEvent: "samples/workflow/node/EndNoneEvent/without-email.json",
  SequenceFlow: "samples/workflow/node/SequenceFlow/default.json"
};
var WORKFLOW_RESOURCE_PATHS = [
  ...Object.values(samplePaths2),
  "samples/workflow/node/MultiAssignmentTask/direct-assignment-approval.json",
  "samples/workflow/node/SequenceFlow/conditional.json",
  "samples/workflow/form/default.json",
  "samples/control/input/default.json",
  "schemas/workflow/variables/schema.json",
  "schemas/workflow/form/schema.json",
  "schemas/control/input/schema.json",
  ...Object.keys(samplePaths2).map((type3) => `schemas/workflow/node/${type3}/schema.json`)
];
function checkApprovalWorkflowTarget(value3) {
  exact(value3, ["applicationId", "workflowId", "key", "workflowType"], [], "target");
  int64(value3.applicationId);
  int64(value3.workflowId);
  requireValue(value3.workflowId !== value3.applicationId && value3.workflowType === 2 && /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(value3.key), "WorkflowOutsideScope", "target");
}
function principal(value3) {
  exact(value3, ["id", "name", "source", "sourceHash"], [], "principal");
  int64(value3.id);
  text(value3.name, "principal/name");
  sha256(value3.sourceHash);
  requireValue(value3.source === "McpCurrentUser", "UntrustedWorkflowPrincipal", "principal");
}
function validateApprovalWorkflow(definition2, binding3, actor, sources2, _preserveExtensions = false, expectedName, services) {
  assertJson(definition2);
  checkApprovalWorkflowTarget(binding3);
  principal(actor);
  validateResourceContents(sources2.resources);
  requireValue(definition2.id === binding3.workflowId && definition2.key === binding3.key && definition2.workflowType === 2 && (expectedName === void 0 || definition2.Name === expectedName) && (typeof definition2.Description === "string" || definition2.Description === null), "WorkflowIdentityMismatch", "workflow");
  const body2 = definition2.definitionJson;
  const error2 = getAlreadyFinalizedWorkflowMetadataError({ key: definition2.key, name: typeof definition2.Name === "string" ? definition2.Name : null });
  requireValue(!error2, error2?.code ?? "workflow_definition_invalid", error2?.message ?? "Name");
  requireValue(body2.workflowType === 2 && body2.graphver === 2 && !Object.hasOwn(definition2, "Settings"), "InvalidWorkflowType", "definitionJson");
  if (sources2.finalizedContext)
    validateFinalizedApprovalDefinition(body2, sources2, sources2.finalizedContext, services);
  else
    validateFinalizedApprovalDefinitionStages(body2, sources2, createWorkflowDefinitionValidationContext(body2, sources2));
}
function prepareApprovalWorkflowDefinition(input2) {
  const prepared = constructApprovalWorkflow(input2);
  validateApprovalWorkflow(prepared.definition, input2.target, input2.principal, prepared);
  return prepared;
}
function prepareApprovalWorkflow(input2, services) {
  requireValue(input2.finalizedContext, "WorkflowFinalizedContextRequired", "finalizedContext");
  const prepared = constructApprovalWorkflow(input2, true);
  validateApprovalWorkflow(prepared.definition, input2.target, input2.principal, input2, false, prepared.definition.Name, services);
  return prepared;
}
function rebuildPreservedFinalizedWorkflow(input2) {
  requireValue(input2.finalizedContext, "WorkflowFinalizedContextRequired", "finalizedContext");
  const prepared = constructApprovalWorkflow(input2, true);
  validateFinalizedApprovalDefinitionStages(prepared.definition.definitionJson, prepared, input2.finalizedContext);
  return prepared;
}
function constructApprovalWorkflow(input2, finalized = false) {
  exact(input2, ["target", "principal", "resources", "definitionJson", "name", ...finalized ? ["finalizedContext"] : []], ["description"], "input");
  requireValue(input2.definitionJson, "WorkflowDefinitionRequired", "definitionJson");
  checkApprovalWorkflowTarget(input2.target);
  principal(input2.principal);
  requireValue(typeof input2.name === "string" && (input2.description === void 0 || input2.description === null || typeof input2.description === "string"), "workflow_definition_invalid", "name/description");
  const error2 = getAlreadyFinalizedWorkflowMetadataError({ key: input2.target.key, name: input2.name });
  requireValue(!error2, error2?.code ?? "workflow_definition_invalid", error2?.message ?? "name");
  const name = input2.name, description = input2.description === void 0 ? "" : input2.description;
  const source3 = structuredClone(input2.definitionJson);
  const body2 = finalized ? source3 : withSequentialApprovalLayoutIfMissing(source3);
  const definition2 = {
    id: input2.target.workflowId,
    key: input2.target.key,
    Name: name,
    Description: description,
    workflowType: 2,
    definitionJson: body2
  };
  return deepFreeze({
    kind: "WorkflowCandidate",
    operation: "Create",
    target: structuredClone(input2.target),
    definition: definition2,
    createName: name,
    createDefinition: finalized ? structuredClone(source3) : source3,
    createDescription: description,
    ...finalized ? { constructionMode: "CompleteFinalized", finalizedContext: structuredClone(input2.finalizedContext) } : {},
    diff: [{ path: "/Workflow", after: json3(definition2) }],
    resources: structuredClone(input2.resources)
  });
}
function prepareApprovalWorkflowUpdate(binding3, baseline, actor, sources2, name = WORKFLOW_UPDATE_NAME) {
  requireValue(name === WORKFLOW_UPDATE_NAME && baseline.Name === WORKFLOW_CREATE_NAME, "WorkflowUpdateOutsideScope", "/Name");
  validateApprovalWorkflow(baseline, binding3, actor, sources2);
  const definition2 = { ...structuredClone(baseline), Name: name };
  const { Name: priorName, ...prior } = baseline, { Name: nextName, ...next } = definition2;
  requireValue(equal4(prior, next), "WorkflowUpdateOutsideScope", "baseline");
  return deepFreeze({
    kind: "WorkflowCandidate",
    operation: "Update",
    target: structuredClone(binding3),
    definition: definition2,
    baseline: structuredClone(baseline),
    diff: [{ path: "/Name", before: priorName, after: nextName }],
    resources: structuredClone(sources2.resources)
  });
}

// dist/core/domains/workflow/execution.js
var same11 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function checkWorkflowExecutionTarget(target6, operation) {
  object(target6, "target");
  if (target6.workflowType === 3) {
    exact(target6, ["kind", "workspaceId", "appId", "applicationId", "workflowId", "key", "workflowType"], [], "target");
    const { kind: kind3, workspaceId, appId, ...logical2 } = target6;
    checkScheduledWorkflowTarget(logical2);
    text(workspaceId, "workspaceId");
    requireValue(kind3 === "Workflow" && ["Create", "Update"].includes(operation) && Number.isInteger(appId) && appId >= 1 && appId <= 999, "ScheduledTargetMismatch", "target");
    return;
  }
  exact(target6, ["kind", "workspaceId", "appId", "applicationId", "workflowId", "key", "workflowType"], [], "target");
  requireValue(["Create", "Update"].includes(operation) && target6.kind === "Workflow" && target6.workflowType === 2, "WorkflowOperationOutsideScope", "target");
  text(target6.workspaceId, "workspaceId");
  const { kind: _kind, workspaceId: _workspaceId, appId: _appId, ...logical } = target6;
  checkApprovalWorkflowTarget(logical);
  requireValue(Number.isInteger(target6.appId) && target6.appId > 0 && target6.appId <= 999, "WorkflowTargetMismatch", "target");
}
function checkedApprovalExecutionInput(input2) {
  assertJson(input2);
  exact(input2, [
    "objectKind",
    "operation",
    "target",
    "parentApp",
    "definition",
    "preparation",
    "publication",
    "resourceRelease",
    "nativeFactsHash",
    "allowedScopes",
    "resources",
    "changedPaths",
    "references"
  ], ["nativeSaveContractHash", "builderBindings", "nodeContextSnapshot"], "workflowInput");
  if (input2.nativeSaveContractHash !== void 0)
    sha256(input2.nativeSaveContractHash);
  requireValue(input2.objectKind === "Workflow", "WorkflowOperationOutsideScope", "objectKind");
  checkWorkflowExecutionTarget(input2.target, input2.operation);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  requireValue(input2.parentApp.category === "Info" && input2.parentApp.applicationId === input2.target.applicationId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.parentApp.appId === input2.target.appId && input2.publication.parameters.appId === input2.target.appId, "WorkflowParentMismatch", "parentApp");
  assertResourceReleaseIdentity(input2.resourceRelease);
  validateCompleteApprovalExecutionResources(input2);
  const editing = input2.preparation.kind === "ApprovalDraftEdit";
  if (editing)
    requireValue(input2.operation === "Update" && input2.nativeSaveContractHash !== void 0 && input2.definition.operation === "DraftEdit", "WorkflowDraftEditBindingRequired", "preparation");
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && (editing ? input2.changedPaths.length > 0 && same11(input2.changedPaths, ["/childshapes", "/pageurls", "/variables/basic", "/variables/listref", "/variables/filter", "/variables/tempVars"].filter((path) => input2.changedPaths.includes(path))) : same11(input2.changedPaths, input2.operation === "Create" ? ["/definition"] : ["/Name"])), "WorkflowCandidateMismatch", "paths/references");
  requireValue(Array.isArray(input2.allowedScopes) && new Set(input2.allowedScopes).size === input2.allowedScopes.length && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "WorkflowScopeMismatch", "allowedScopes");
  return deepFreeze(structuredClone(input2));
}
function validateCompleteApprovalExecutionResources(input2) {
  validateResourceContents(input2.resources);
  const bindings = input2.builderBindings;
  requireValue(Array.isArray(bindings) && bindings.length === 3, "WorkflowBuilderSnapshotRequired", "builderBindings");
  if (input2.operation === "Create" || input2.preparation.kind === "ApprovalDraftEdit") {
    const snapshot = input2.nodeContextSnapshot;
    requireValue(snapshot, "WorkflowNodeContextCapabilityRequired", "nodeContextSnapshot");
    exact(snapshot, ["kind", "formatVersion", "material", "snapshotHash"], [], "nodeContextSnapshot");
    requireValue((snapshot.kind === "WorkflowNodeContextSnapshot" || snapshot.kind === "StandaloneWorkflowNodeSnapshot") && snapshot.formatVersion === "1.0" && same11(snapshot.material.resourceRelease, input2.resourceRelease) && same11(snapshot.material.nodeAgentBinding, bindings.find((binding3) => binding3.agentType === "WorkflowNodeAgent")), "WorkflowNodeContextResourceMismatch", "nodeContextSnapshot");
    const { snapshotHash, ...body2 } = snapshot;
    assertJson(body2);
    requireValue(sha256(snapshotHash) === contentDigest(canonicalJson(body2)), "WorkflowNodeContextInvalid", "snapshotHash");
  } else
    requireValue(input2.nodeContextSnapshot === void 0, "WorkflowNodeContextOutsideCompleteCreate", "nodeContextSnapshot");
  for (const { agentType, sourcePath } of WORKFLOW_BUILDER_PHASES) {
    const matches7 = bindings.filter((binding4) => binding4.agentType === agentType);
    requireValue(matches7.length === 1, "WorkflowAgentBindingMismatch", agentType);
    const binding3 = matches7[0];
    exact(binding3, ["agentType", "sourcePath", "sourceHash", "snapshotId", "allowedScopes"], [], "builderBinding");
    requireValue(binding3.sourcePath === sourcePath, "WorkflowAgentBindingMismatch", agentType);
    sha256(binding3.sourceHash);
    sha256(binding3.snapshotId);
    normalizedScopes(binding3.allowedScopes);
  }
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const phase of WORKFLOW_BUILDER_PHASES)
    for (const path of phase.paths) {
      const resources3 = input2.resources.filter((resource8) => resource8.relativePath === path || resource8.relativePath.startsWith(path + "/"));
      requireValue(resources3.length > 0, "MissingRequiredResource", path);
      const binding3 = bindings.find((binding4) => binding4.agentType === phase.agentType);
      const agentScopes = normalizedScopes(binding3.allowedScopes);
      for (const resource8 of resources3) {
        requireValue(scopeAllows(resource8.relativePath, scopes), "ResourceScopeDenied", resource8.relativePath);
        requireValue(scopeAllows(resource8.relativePath, agentScopes), "WorkflowAgentResourceScopeDenied", resource8.relativePath);
      }
    }
}
function isScheduledWorkflowExecutionInput(input2) {
  object(input2, "input");
  object(input2.target, "target");
  return input2.target.workflowType === 3;
}
function checkedScheduledExecutionInput(input2) {
  assertResourceReleaseIdentity(input2.resourceRelease);
  assertJson(input2);
  exact(input2, ["objectKind", "operation", "target", "parentApp", "definition", "preparation", "publication", "resourceRelease", "nativeFactsHash", "allowedScopes", "resources", "changedPaths", "references"], ["scheduledDraftContractHash", "allocation", "confirmedCreate", "baselineRead"], "scheduledInput");
  checkWorkflowExecutionTarget(input2.target, input2.operation);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  object(input2.publication, "publication");
  object(input2.publication.parameters, "parameters");
  object(input2.definition, "definition");
  object(input2.preparation, "preparation");
  requireValue(input2.objectKind === "Workflow" && input2.parentApp.category === "Info" && input2.parentApp.applicationId === input2.target.applicationId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.parentApp.appId === input2.target.appId && input2.publication.parameters.appId === input2.target.appId, "ScheduledParentMismatch", "parentApp");
  if ("scheduledDraftContractHash" in input2) {
    requireValue(input2.scheduledDraftContractHash === scheduledDraftContractHash, "ScheduledDraftContractMismatch", "draftContract");
    validateScheduledWorkflowDraftResources(input2.resources);
    const created = input2.preparation.kind === "ScheduledCreate";
    const editing = input2.preparation.kind === "ScheduledDraftEdit";
    const existing = editing && "changes" in input2.preparation;
    exact(input2.preparation, editing ? ["kind", existing ? "changes" : "settings"] : ["kind", "source", ...created ? ["reads"] : []], [], "preparation");
    requireValue((created || editing || input2.preparation.kind === "ScheduledCarrierRename") && input2.operation === (created ? "Create" : "Update") && input2.definition.kind === "NativeScheduledDraftCandidate" && input2.definition.operation === (created ? "Create" : editing ? "DraftEdit" : "Rename") && input2.definition.nativeSubmit === true && input2.definition.saveSemantics === "CompletedScheduledDraftSaveAndPreservedRequest" && input2.definition.draftContractHash === input2.scheduledDraftContractHash, "ScheduledDraftPreparationMismatch", "definition");
    requireValue(created ? !!input2.allocation && !input2.confirmedCreate && input2.baselineRead === void 0 : !input2.allocation && (existing ? !input2.confirmedCreate : !!input2.confirmedCreate) && input2.baselineRead !== void 0, "ScheduledDraftIdentitySourceRequired", "identity");
    requireValue(input2.references.length === 0 && (existing ? input2.changedPaths.length > 0 : same11(input2.changedPaths, created ? ["/definition"] : editing ? ["/Settings"] : ["/Name"])) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0) && new Set(input2.allowedScopes).size === input2.allowedScopes.length, "ScheduledCandidateMismatch", "paths/scopes");
    return deepFreeze(structuredClone(input2));
  }
  requireValue(!("allocation" in input2) && !("confirmedCreate" in input2) && !("baselineRead" in input2), "ScheduledDraftIdentityOutsideContract", "identity");
  if (input2.preparation.kind !== "ScheduledRename") {
    const created = input2.preparation.kind === "ScheduledCreate";
    exact(input2.preparation, ["kind", "source", ...created ? ["reads"] : []], [], "preparation");
    requireValue((created || input2.preparation.kind === "ScheduledCarrierRename") && input2.operation === (created ? "Create" : "Update") && input2.definition.kind === "NativeScheduledConstructionCandidate" && input2.definition.operation === (created ? "Create" : "Rename"), "ScheduledPreparationMismatch", "kind/operation");
    validateScheduledWorkflowConstructionResources(input2.resources);
    requireValue(Array.isArray(input2.references) && input2.references.length === 0 && same11(input2.changedPaths, created ? ["/definition"] : ["/Name"]) && Array.isArray(input2.allowedScopes) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "ScheduledCandidateMismatch", "references/paths/scopes");
    return deepFreeze(structuredClone(input2));
  }
  requireValue(input2.operation === "Update", "ScheduledPreparationMismatch", "operation");
  validateScheduledWorkflowResources(input2.resources);
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && same11(input2.changedPaths, ["/Name"]) && Array.isArray(input2.allowedScopes) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "ScheduledCandidateMismatch", "references/paths/scopes");
  exact(input2.preparation, ["kind", "baseline", "name"], [], "preparation");
  requireValue(input2.preparation.kind === "ScheduledRename" && input2.definition.kind === "NativeScheduledRenameCandidate", "ScheduledPreparationMismatch", "kind");
  return deepFreeze(structuredClone(input2));
}
function checkedWorkflowExecutionInput(input2) {
  return isScheduledWorkflowExecutionInput(input2) ? checkedScheduledExecutionInput(input2) : checkedApprovalExecutionInput(input2);
}

// dist/core/domains/form-report/execution.js
var same12 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function checkFormReportExecutionTarget(target6, operation) {
  requireValue(operation === "Update", "ReportExecutionTargetMismatch", "operation");
  checkRealSourceFormReportExecutionTarget(target6, operation);
}
function checkRealSourceFormReportExecutionTarget(target6, operation) {
  exact(target6, ["kind", "workspaceId", "appId", "applicationId", "listSetId", "reportId"], [], "target");
  text(target6.workspaceId, "workspaceId");
  for (const id11 of [target6.applicationId, target6.listSetId, target6.reportId])
    int64(id11);
  requireValue(target6.kind === "FormReport" && ["Create", "Update"].includes(operation) && Number.isInteger(target6.appId) && target6.appId >= 1 && target6.appId <= 999, "ReportExecutionTargetMismatch", "target");
}
function checkedFormReportExecutionInput(input2) {
  assertJson(input2);
  exact(input2, [
    "objectKind",
    "operation",
    "target",
    "parentApp",
    "definition",
    "preparation",
    "publication",
    "resourceRelease",
    "nativeFactsHash",
    "allowedScopes",
    "resources",
    "changedPaths",
    "references"
  ], input2.definition?.kind === "NativeFormReportDraftCandidate" ? ["formReportDraftContractHash"] : [], "input");
  if (["NativeRealSourceFormReportCandidate", "NativeFormReportDraftCandidate"].includes(input2.definition.kind))
    checkRealSourceFormReportExecutionTarget(input2.target, input2.operation);
  else
    checkFormReportExecutionTarget(input2.target, input2.operation);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  object(input2.publication, "publication");
  object(input2.publication.parameters, "parameters");
  object(input2.definition, "definition");
  object(input2.preparation, "preparation");
  const { kind: _kind, workspaceId: _workspace, appId: _appId, ...target6 } = input2.target;
  const draft2 = input2.definition.kind === "NativeFormReportDraftCandidate", real = input2.definition.kind === "NativeRealSourceFormReportCandidate";
  const paths3 = draft2 ? input2.operation === "Create" ? ["/FormReport"] : input2.preparation.kind === "FormReportStatusRepair" ? ["/List/Status"] : ["/Model/Name", "/List/Title"] : input2.definition.kind === "NativeRealSourceFormReportCandidate" ? input2.definition.domain.diff.map((d) => d.path) : input2.preparation.diff.map((d) => d.path);
  if (draft2) {
    const d = input2;
    requireValue(d.operation === d.definition.operation && (d.operation === "Create" ? d.preparation.kind === "FormReportDraftCreate" : ["FormReportDraftRename", "FormReportStatusRepair"].includes(d.preparation.kind)), "ReportDraftExecutionMismatch", "preparation");
  } else if (real) {
    const r = input2;
    requireValue(r.operation === r.definition.operation && r.preparation.kind === (r.operation === "Create" ? "RealSourceCreate" : "RealSourceUpdate"), "ReportRealExecutionMismatch", "operation/preparation");
  } else {
    const offline = input2;
    requireValue(offline.operation === "Update" && offline.preparation.operation === "Update" && offline.definition.kind === "NativeFormReportUpdateCandidate" && same12(offline.preparation.target, target6) && same12(offline.resources, offline.preparation.resources), "ReportExecutionBindingMismatch", "offline");
  }
  requireValue(input2.objectKind === "FormReport" && same12(input2.definition.target, target6) && input2.parentApp.category === "Info" && input2.parentApp.applicationId === target6.applicationId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.parentApp.appId === input2.target.appId && input2.publication.parameters.appId === input2.target.appId, "ReportExecutionBindingMismatch", "input");
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && same12(input2.changedPaths, paths3) && Array.isArray(input2.allowedScopes) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "ReportExecutionScopeMismatch", "references/paths/scopes");
  return deepFreeze(structuredClone(input2));
}

// dist/contracts/list-workflow-layout.js
var listWorkflowInitialLayout = deepFreeze({
  StartNoneEvent: { x: 200, y: 200 },
  EndNoneEvent: { x: 465, y: 200 },
  graphposition: { x: 200, y: 200, width: 475, height: 60 },
  eventDiameter: 60
});

// dist/core/domains/list/confirmed-fields.js
function validateConfirmedFields(values3, listId) {
  int64(listId);
  requireValue(Array.isArray(values3), "ConfirmedFieldsUnavailable", "fields");
  const ids = /* @__PURE__ */ new Set(), names3 = /* @__PURE__ */ new Set(), internal = /* @__PURE__ */ new Set();
  for (const value3 of values3) {
    const f = value3.field;
    int64(f.FieldID);
    text(value3.actionRef, "actionRef");
    text(value3.runId, "runId");
    requireValue(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value3.actionRef), "UnconfirmedField", "actionRef");
    text(f.InternalName, "InternalName");
    text(f.DisplayName, "DisplayName");
    requireValue(isFieldWriteAcknowledgement(value3.proof) && value3.definitionProof === "HardValidatedFixedRequest" && value3.isFilterMapping === "unavailable" && f.ListID === listId && f.IsSystem === false && typeof f.Type === "string" && f.Type.trim().length > 0 && typeof f.FieldType === "string" && f.FieldType.trim().length > 0 && Number.isInteger(f.FieldIndex) && f.FieldIndex > 0 && f.FieldName === f.FieldType + f.FieldIndex && !ids.has(f.FieldID) && !names3.has(f.FieldName) && !internal.has(f.InternalName), "UnconfirmedField", "fields");
    ids.add(f.FieldID);
    names3.add(f.FieldName);
    internal.add(f.InternalName);
  }
  return [...values3];
}

// dist/core/domains/list/workflow-associations.js
var fail2 = (message2) => {
  throw new ProtocolError("ListAssociationRejected", message2);
};
var present2 = (value3) => typeof value3 === "string" && value3.trim().length > 0;
var required = (value3, path) => {
  if (!present2(value3))
    fail2(`${path} is required.`);
};
function numericId(id11) {
  if (typeof id11 !== "string" || !/^-?\d+$/.test(id11))
    return;
  const value3 = BigInt(id11);
  return value3 >= -9223372036854775808n && value3 <= 9223372036854775807n ? value3 : void 0;
}
function validateListFlowMappings(mappings, workflows) {
  const byKey = /* @__PURE__ */ new Map(), workflowIds = /* @__PURE__ */ new Set();
  for (const workflow4 of workflows) {
    required(workflow4.key, "workflows[].Key");
    const key2 = ordinalIgnoreCaseKey(workflow4.key);
    if (byKey.has(key2))
      fail2(`workflows contains duplicate Key '${workflow4.key}'.`);
    byKey.set(key2, workflow4);
    if (present2(workflow4.id)) {
      if (workflowIds.has(workflow4.id))
        fail2("workflows must contain unique id values.");
      workflowIds.add(workflow4.id);
    }
  }
  const ids = /* @__PURE__ */ new Set(), keys = /* @__PURE__ */ new Set();
  mappings.forEach((mapping2, index3) => {
    const path = `listFlowMappings[${index3}]`;
    if (!mapping2)
      fail2(`${path} is required.`);
    const value3 = mapping2, id11 = numericId(value3.ID);
    if (id11 === void 0 || id11 <= 0n || ids.has(id11))
      fail2(`${path}.ID must be a unique positive value.`);
    ids.add(id11);
    required(value3.Title, `${path}.Title`);
    required(value3.DefKey, `${path}.DefKey`);
    const key2 = ordinalIgnoreCaseKey(value3.DefKey);
    if (keys.has(key2))
      fail2(`${path}.DefKey must be unique.`);
    keys.add(key2);
    const workflow4 = byKey.get(key2);
    if (!workflow4)
      fail2(`${path}.DefKey must reference a workflow Key in workflows.`);
    required(workflow4.Name, `workflows[${value3.DefKey}].Name`);
    if (workflow4.definitionJson == null)
      fail2(`workflows[${value3.DefKey}].definitionJson is required.`);
    if (workflow4.definitionJson.workflowType !== 1)
      fail2(`workflows[${value3.DefKey}].workflowType must be 1 for a Data List workflow.`);
    let setting3;
    if (value3.Setting === null)
      fail2("Value cannot be null. (Parameter 'json')");
    try {
      setting3 = parseNativeJson(value3.Setting === void 0 ? "" : value3.Setting);
    } catch (error2) {
      if (error2 instanceof NativeJsonParseError)
        fail2(`${path}.Setting must be valid JSON: ${error2.message}`);
      throw error2;
    }
    if (setting3 === null || typeof setting3 !== "object" || Array.isArray(setting3) || !Object.hasOwn(setting3, "properties"))
      fail2(`${path}.Setting must be a JSON object string.`);
  });
}
function validateListNotifications(notifications, mappings = []) {
  const mappingIds = /* @__PURE__ */ new Set(), ids = /* @__PURE__ */ new Set();
  for (const mapping2 of mappings) {
    const id11 = numericId(mapping2.ID);
    if (mappingIds.has(id11))
      fail2(`An item with the same key has already been added. Key: ${id11}`);
    mappingIds.add(id11);
  }
  notifications.forEach((notification3, index3) => {
    const path = `notifications[${index3}]`;
    if (!notification3)
      fail2(`${path} is required.`);
    const value3 = notification3, id11 = numericId(value3.ID), category3 = numericId(value3.CategoryID);
    if (id11 === void 0 || id11 <= 0n || ids.has(id11))
      fail2(`${path}.ID must be unique and positive.`);
    ids.add(id11);
    required(value3.Title, `${path}.Title`);
    const hasCategory = value3.CategoryID != null && category3 !== 0n, workflow4 = category3 !== void 0 && category3 > 1n;
    if (hasCategory && !workflow4)
      fail2(`${path}.CategoryID must be omitted (or legacy 0) for a normal reminder or greater than 1 for a workflow trigger notification. ID=${id11}, Title='${value3.Title}', CategoryID=${value3.CategoryID}.`);
    if (value3.SendType === 16 && !workflow4)
      fail2(`${path}.CategoryID must reference a ListFlowMapping for SendType 16. ID=${id11}, Title='${value3.Title}', CategoryID=${value3.CategoryID ?? "null"}.`);
    if (workflow4) {
      if (!mappingIds.has(category3))
        fail2(`${path}.CategoryID must reference an existing ListFlowMapping ID.`);
      if (value3.SendType !== 16)
        fail2(`${path}.SendType must be 16 for a workflow trigger notification.`);
      if (![1, 3, 4].includes(value3.Type))
        fail2(`${path}.Type must be 1, 3, or 4 for a workflow trigger notification.`);
    } else if (![1, 2, 4, 8].includes(value3.SendType))
      fail2(`${path}.SendType must be 1, 2, 4, or 8.`);
    if (value3.Type < 1 || value3.Type > 5)
      fail2(`${path}.Type must be from 1 to 5.`);
    const sender = /^\d+$/.test(value3.From) ? numericId(value3.From) : void 0;
    if (!workflow4 && !["", "0"].includes(value3.From) && (sender === void 0 || sender <= 0n))
      fail2(`${path}.From must be empty, '0', or a positive mail-setting ID.`);
    if (![0, 1].includes(value3.Status))
      fail2(`${path}.Status must be 0 or 1.`);
  });
}
function validateCompletedListWorkflowAssociations(mappings, workflows, notifications) {
  const byKey = /* @__PURE__ */ new Set();
  for (const mapping2 of mappings) {
    const key2 = ordinalIgnoreCaseKey(mapping2.DefKey);
    if (byKey.has(key2))
      fail2(`Workflow key '${mapping2.DefKey}' must be referenced by only one ListFlowMapping.`);
    byKey.add(key2);
  }
  for (const workflow4 of workflows)
    if (!byKey.has(ordinalIgnoreCaseKey(workflow4.key)))
      fail2(`Workflow '${workflow4.key}' must be referenced by exactly one ListFlowMapping.`);
  for (const mapping2 of mappings)
    if (notifications.some((notification3) => numericId(notification3.CategoryID) === numericId(mapping2.ID) && ![0, 1].includes(notification3.Status)))
      fail2(`Workflow-trigger notifications for '${mapping2.DefKey}' must have Status 0 or 1.`);
  for (const workflow4 of workflows)
    if (!present2(workflow4.id))
      fail2(`Workflow '${workflow4.key}' must have a persisted ID.`);
}

// dist/core/domains/list/notification-trigger.js
var samples = ["item-added", "scheduled", "date-field", "item-changed", "comment-added"];
function notificationSamplePath(type3) {
  requireValue(Number.isInteger(type3) && type3 >= 1 && type3 <= samples.length, "UnsupportedNotificationTrigger", "triggerType");
  return "samples/datalist/notification/" + samples[type3 - 1] + ".json";
}
function notificationDateFields(fields2) {
  return fields2.flatMap((field3) => typeof field3.InternalName === "string" && field3.InternalName.trim() && (field3.Type === "datepicker" || field3.Type === "calculated-column") ? [field3.InternalName] : []);
}
var validTime = (time2) => typeof time2 === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time2);
var inRange = (value3, min, max) => typeof value3 === "number" && Number.isInteger(value3) && value3 >= min && value3 <= max;
function validBoundary(value3, period, end) {
  if (typeof value3 !== "string")
    return false;
  if (period === "Monthly")
    return /^\d{4}-(?:0[1-9]|1[012])$/.test(value3);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value3))
    return false;
  const year = Number(value3.slice(0, 4)), month = Number(value3.slice(5, 7)), day = Number(value3.slice(8));
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const monthLengths = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return month >= 1 && month <= 12 && day >= 1 && day <= monthLengths[month - 1] && (period !== "Yearly" || value3.endsWith(end ? "-12-31" : "-01-01"));
}
function validateScheduledSettings(settings3) {
  const { Period, StartTime, EndTime, Time } = settings3;
  requireValue(typeof Period === "string" && ["Daily", "Weekly", "Monthly", "Yearly"].includes(Period), "InvalidNotificationPeriod", "Rules.Rules.Period");
  const dayKeys = Period === "Weekly" ? ["WeekDay"] : Period === "Monthly" ? ["MonthDay"] : Period === "Yearly" ? ["YearMonth", "MonthDay"] : [];
  exact(settings3, ["Period", "StartTime", "EndTime", ...dayKeys], ["Time"], "Rules.Rules");
  requireValue(validBoundary(StartTime, Period, false) && validBoundary(EndTime, Period, true) && String(StartTime) <= String(EndTime) && (Time === void 0 || Time === "" || validTime(Time)) && (Period !== "Weekly" || inRange(settings3.WeekDay, 0, 6)) && (!dayKeys.includes("MonthDay") || inRange(settings3.MonthDay, 0, 31)) && (Period !== "Yearly" || inRange(settings3.YearMonth, 1, 12)), "InvalidNotificationSchedule", "Rules.Rules");
}
function validateDateSettings(settings3, dateFields) {
  exact(settings3, ["Type", "Duedate", "Day"], ["IsCheck", "Time", "Period"], "Rules.Rules");
  requireValue(dateFields.filter((name) => name === settings3.Duedate).length === 1 && (settings3.Type === "before" || settings3.Type === "after") && inRange(settings3.Day, 0, Number.MAX_SAFE_INTEGER) && (settings3.Period === void 0 || settings3.Period === "Daily") && (settings3.IsCheck === void 0 || typeof settings3.IsCheck === "boolean") && (settings3.Time === void 0 || settings3.Time === "" || settings3.IsCheck === true && validTime(settings3.Time)), "InvalidNotificationDateRule", "Rules.Rules");
}

// dist/core/domains/workflow/expression-html.js
function workflowExpressionHtmlEncode(value3) {
  let encoded = "";
  for (const character of value3) {
    const code = character.codePointAt(0);
    encoded += character === '"' ? "&quot;" : character === "&" ? "&amp;" : character === "<" ? "&lt;" : character === ">" ? "&gt;" : character === "'" ? "&#39;" : code >= 160 && code <= 255 || code > 65535 ? `&#${code};` : character;
  }
  return encoded;
}
function string(value3, path) {
  requireValue(value3 === null || typeof value3 === "string", "ExpressionReferenceStringRequired", path);
  return value3;
}
var jsonString = (value3) => serializeNativeJsonString(value3, "unsafe-relaxed");
function workflowStorageJsonString(value3) {
  return serializeNativeJsonString(value3, "storage");
}
function encodedJson(value3) {
  if (typeof value3 === "string")
    return jsonString(value3);
  if (value3 === null)
    return "null";
  const fields2 = object(value3, "referenceJson");
  return "{" + Object.entries(fields2).map(([name, field3]) => jsonString(name) + ":" + encodedJson(field3)).join(",") + "}";
}
function referenceJson(value3) {
  const reference = object(value3, "reference"), node3 = { type: string(reference.type, "reference/type") };
  if (Object.hasOwn(reference, "param")) {
    const param = object(reference.param, "reference/param"), result3 = {};
    if (Object.hasOwn(param, "id"))
      result3.id = param.id !== null && typeof param.id === "object" && !Array.isArray(param.id) ? "$" + referenceJson(param.id) : string(param.id, "reference/param/id");
    for (const name of ["categoryId", "defid"])
      if (Object.hasOwn(param, name))
        result3[name] = string(param[name], "reference/param/" + name);
    node3.param = result3;
  }
  if (Object.hasOwn(reference, "prop"))
    node3.prop = string(reference.prop, "reference/prop");
  return encodedJson(node3);
}
function serializeWorkflowExpressionReference(value3) {
  assertJson(value3);
  const reference = object(value3, "reference"), label = string(reference.label, "reference/label");
  const data2 = Object.hasOwn(reference, "type") ? "$" + referenceJson(value3) : string(reference.value, "reference/value");
  return `<input type="button" data="${workflowExpressionHtmlEncode(data2 ?? "")}" expr="__" tabindex="-1" value="${workflowExpressionHtmlEncode(label ?? "")}">`;
}
function workflowExpressionReferenceKey(value3) {
  assertJson(value3);
  const reference = object(value3, "reference");
  return referenceJson(value3) + "" + (string(reference.label, "reference/label") ?? "");
}

// dist/core/domains/list/notification-conditions.js
var record14 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var optional = (value3, name) => typeof value3[name] === "string" ? trimBuilderWhitespace(value3[name]) : void 0;
var operators3 = {
  general: ["isNull", "isNotNull"],
  string: ["s.=", "s.!=", "startWith", "endWith", "contains", "notContains"],
  number: ["n.=", "n.!=", "n.>", "n.>=", "n.<", "n.<="],
  boolean: ["b.=", "b.!=", "b.isTrue", "b.isFalse"],
  datetime: ["dt.=", "dt.!=", "dt.>", "dt.>=", "dt.<", "dt.<="]
};
function inferNotificationConditionGroup(op) {
  return ["isNull", "isNotNull"].includes(op) ? "general" : op.startsWith("s.") || operators3.string.includes(op) ? "string" : op.startsWith("n.") ? "number" : op.startsWith("b.") ? "boolean" : op.startsWith("dt.") ? "datetime" : "";
}
function normalizeOperator(group4, op) {
  const prefix4 = { string: "s.", number: "n.", boolean: "b.", datetime: "dt." }[group4];
  if (!prefix4)
    return op;
  if (["=", "==", "equal", "equals"].includes(op))
    return prefix4 + "=";
  if (["!=", "<>", "notEqual", "NotEqual", "not_equal", "ne"].includes(op))
    return prefix4 + "!=";
  return ["number", "datetime"].includes(group4) && [">", ">=", "<", "<="].includes(op) ? prefix4 + op : op;
}
var ConditionError = class extends Error {
  code;
  constructor(message2, code = "invalid_condition") {
    super(message2);
    this.code = code;
  }
};
function operand(condition, name, context3, path) {
  const fieldName4 = name + "Field";
  if (Object.hasOwn(condition, name) && Object.hasOwn(condition, fieldName4))
    throw new ConditionError(`${path}.${name} and ${path}.${fieldName4} cannot both be set.`);
  if (Object.hasOwn(condition, fieldName4)) {
    const reference = condition[fieldName4];
    if (typeof reference !== "string" || !trimBuilderWhitespace(reference))
      throw new ConditionError(`${path}.${fieldName4} must be a non-empty field reference.`);
    const fieldReference = trimBuilderWhitespace(reference);
    const fields2 = context3.fields.filter(record14).filter((field4) => ["DisplayName", "InternalName", "FieldName", "FieldID"].some((key2) => field4[key2] === fieldReference));
    if (fields2.length !== 1)
      throw new ConditionError(fields2.length ? `Data List field reference '${reference}' is ambiguous; use InternalName or FieldName.` : `Data List field '${reference}' was not found in the trusted datalist Context Frame.`, "field_reference_invalid");
    const field3 = fields2[0];
    if (context3.frames.some((frame3) => frame3.kind === "datalist.form"))
      return String(field3.FieldName);
    let workflow4;
    for (const frame3 of context3.frames)
      if (frame3.kind === "workflow")
        workflow4 = frame3;
    if (record14(workflow4?.data) && workflow4.data.WorkflowType === 1 && context3.frames.some((frame3) => frame3.kind === "workflow.form"))
      return "____customListFields_" + field3.InternalName;
    return serializeWorkflowExpressionReference({ type: "listitem", prop: field3.InternalName, label: "List field:" + field3.DisplayName });
  }
  if (!Object.hasOwn(condition, name))
    return void 0;
  const literal4 = condition[name];
  if (typeof literal4 !== "string" || literal4.length === 0)
    throw new ConditionError(`${path}.${name} must be a non-empty static text value.`);
  if (/<input/i.test(literal4))
    throw new ConditionError(`${path}.${name} accepts static text only; delegate expression HTML instead.`);
  return literal4;
}
function createListNotificationConditions(input2, context3, generatedKeys) {
  assertJson(input2);
  assertJson(context3);
  assertJson(generatedKeys);
  requireValue(Array.isArray(input2), "NotificationConditionsRequired", "conditions");
  let keyIndex = 0;
  function create(conditions, path) {
    return conditions.map((condition, index3) => {
      const current = `${path}[${index3}]`;
      if (!record14(condition))
        throw new ConditionError(`${current} must be an object.`);
      const pre = optional(condition, "pre") ?? "and";
      if (!["and", "or"].includes(pre))
        throw new ConditionError(`${current}.pre must be 'and' or 'or'.`);
      const requestedOp = optional(condition, "op");
      if (!requestedOp)
        throw new ConditionError(`${current}.op is required.`);
      const left = operand(condition, "left", context3, current), right = operand(condition, "right", context3, current);
      const configuredGroup = optional(condition, "group") ?? optional(condition, "type");
      const group4 = configuredGroup ? configuredGroup : inferNotificationConditionGroup(requestedOp), op = normalizeOperator(group4, requestedOp);
      if (!(["isNull", "isNotNull"].includes(op) && Object.hasOwn(operators3, group4) || operators3[group4]?.includes(op)))
        throw new ConditionError(`${current}.op '${op}' is not valid for type '${group4}'.`);
      let children3;
      if (Object.hasOwn(condition, "conditions")) {
        if (!Array.isArray(condition.conditions))
          throw new ConditionError(`${current}.conditions must be an array.`);
        if (condition.conditions.length > 0)
          children3 = create(condition.conditions, current + ".conditions");
      }
      const unary = ["isNull", "isNotNull", "b.isTrue", "b.isFalse"].includes(op);
      if (children3 && left !== void 0)
        throw new ConditionError(`${current}.left cannot be set when conditions contains child conditions.`);
      if (unary && right !== void 0)
        throw new ConditionError(`${current}.right must be omitted for unary operator '${op}'.`);
      const key2 = generatedKeys[keyIndex++];
      requireValue(typeof key2 === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(key2), "NotificationConditionKeyMissing", current + ".key");
      return { key: key2, pre, left: children3 ? null : left ?? "", op, right: unary ? null : right ?? "", ...children3 ? { conditions: children3 } : {} };
    });
  }
  try {
    return { accepted: true, rows: create(input2, "conditions") };
  } catch (error2) {
    if (error2 instanceof ConditionError)
      return { accepted: false, code: error2.code, message: error2.message };
    throw error2;
  }
}
function withoutKeys(input2) {
  if (!Array.isArray(input2))
    return input2;
  return input2.map((value3) => {
    if (!record14(value3))
      return value3;
    const { key: _key, ...row } = value3;
    if (Array.isArray(row.conditions))
      row.conditions = withoutKeys(row.conditions);
    return row;
  });
}
function jsonEqual(left, right) {
  if (Array.isArray(left) && Array.isArray(right))
    return left.length === right.length && left.every((value3, index3) => jsonEqual(value3, right[index3]));
  if (record14(left) && record14(right))
    return Object.keys(left).length === Object.keys(right).length && Object.keys(left).every((key2) => Object.hasOwn(right, key2) && jsonEqual(left[key2], right[key2]));
  return left === right;
}
function replaceListNotificationConditions(value3, rows5) {
  const rules3 = structuredClone(object(value3, "rules"));
  object(rules3.Rules, "rules/Rules");
  const conditions = record14(rules3.Conditions) ? structuredClone(rules3.Conditions) : {};
  conditions.Type = rows5.length === 0 ? 1 : 2;
  conditions.Data = rows5.length === 0 ? "" : Array.isArray(conditions.Data) && jsonEqual(withoutKeys(conditions.Data), withoutKeys(rows5)) ? conditions.Data : structuredClone(rows5);
  rules3.Conditions = conditions;
  return rules3;
}
function conditionFieldGroup(field3) {
  if (field3.Type === "datepicker" || field3.FieldType === "Datetime")
    return "datetime";
  if (field3.Type === "switch" || field3.FieldType === "Bit")
    return "boolean";
  if (field3.Type === "input_number" || ["Decimal", "Int", "Float"].includes(field3.FieldType))
    return "number";
  return "string";
}
function compileNotificationConditions(conditions, fields2) {
  const keys = [], seen = /* @__PURE__ */ new Set();
  const resolve3 = (id11, group4) => {
    const matches7 = fields2.filter((field4) => field4.FieldID === id11);
    requireValue(matches7.length === 1, "BundleConditionFieldUnresolved", "fieldId");
    const field3 = matches7[0];
    requireValue(group4 === "general" || conditionFieldGroup(field3) === group4, "BundleConditionTypeMismatch", "operator");
    return field3.FieldID;
  };
  function convert(items) {
    requireValue(Array.isArray(items), "InvalidNotificationConditions", "conditions");
    return items.map((item3) => {
      exact(item3, ["key", "operator"], ["pre", "fieldId", "rightFieldId", "value", "conditions"], "condition");
      const key2 = text(item3.key, "condition.key").toLowerCase(), op = text(item3.operator, "condition.operator");
      requireValue(!seen.has(key2) && key2 !== "00000000-0000-0000-0000-000000000000", "InvalidConditionIdentity", "key");
      seen.add(key2);
      const group4 = inferNotificationConditionGroup(op);
      const input3 = { op, pre: item3.pre === void 0 ? "and" : item3.pre };
      requireValue(input3.pre === "and" || input3.pre === "or", "InvalidNotificationConditions", "pre");
      if (item3.conditions !== void 0) {
        requireValue(Array.isArray(item3.conditions) && item3.conditions.length > 0 && item3.fieldId === void 0, "InvalidNotificationConditions", "conditions");
        input3.conditions = convert(item3.conditions);
      } else
        input3.leftField = resolve3(item3.fieldId, group4);
      if (item3.rightFieldId !== void 0)
        input3.rightField = resolve3(item3.rightFieldId, group4);
      if (item3.value !== void 0) {
        input3.right = text(item3.value, "condition.value");
        if (group4 === "number")
          requireValue(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(item3.value) && Number.isFinite(Number(item3.value)), "BundleConditionTypeMismatch", "value");
      }
      requireValue(item3.conditions !== void 0 || input3.right !== void 0 || input3.rightField !== void 0 || ["isNull", "isNotNull", "b.isTrue", "b.isFalse"].includes(op), "InvalidNotificationConditions", "right");
      keys.push(item3.key);
      return input3;
    });
  }
  const input2 = convert(conditions);
  const result3 = createListNotificationConditions(input2, { fields: fields2, frames: [] }, keys);
  requireValue(result3.accepted, "InvalidNotificationConditions", result3.accepted ? "" : result3.message);
  return result3.rows;
}
function decodeNotificationConditions(rows5, fields2) {
  const tokens2 = new Map(fields2.map((field3) => [serializeWorkflowExpressionReference({
    type: "listitem",
    prop: field3.InternalName,
    label: "List field:" + field3.DisplayName
  }), field3.FieldID]));
  function read7(values3) {
    requireValue(Array.isArray(values3), "InvalidNotificationConditions", "conditions");
    return values3.map((value3) => {
      const row = exact(value3, ["key", "pre", "left", "op", "right"], ["conditions"], "condition");
      const result3 = { key: text(row.key, "key"), operator: text(row.op, "op"), pre: row.pre };
      if (row.conditions !== void 0)
        result3.conditions = read7(row.conditions);
      else {
        const id11 = tokens2.get(text(row.left, "left"));
        requireValue(id11, "BundleConditionFieldUnresolved", "left");
        result3.fieldId = id11;
      }
      if (row.right !== null && row.right !== "") {
        const right = text(row.right, "right"), id11 = tokens2.get(right);
        if (id11)
          result3.rightFieldId = id11;
        else
          result3.value = right;
      }
      return result3;
    });
  }
  return read7(rows5);
}

// dist/core/domains/list/notification-definition.js
var escape3 = (value3) => value3.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#39;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function notificationFieldExpression(field3) {
  return '<input type="button" data="' + escape3("$" + JSON.stringify({ type: "listitem", prop: field3.InternalName })) + '" expr="__" tabindex="-1" value="' + escape3("List field:" + field3.DisplayName) + '">';
}
var integer3 = (value3) => {
  if (typeof value3 !== "string" || !/^-?\d+$/.test(value3))
    return void 0;
  const id11 = BigInt(value3);
  return id11 >= -9223372036854775808n && id11 <= 9223372036854775807n ? id11 : void 0;
};
function evaluateListNotificationMetadata(notifications, mappings = []) {
  assertJson(notifications);
  assertJson(mappings);
  const mappingIds = new Set(mappings.map((mapping2) => integer3(mapping2.ID))), ids = /* @__PURE__ */ new Set();
  const reject9 = (message2) => ({ valid: false, errors: [message2] });
  for (let i = 0; i < notifications.length; i++) {
    const item3 = notifications[i], path = `notifications[${i}]`;
    if (!item3)
      return reject9(`${path} is required.`);
    const id11 = integer3(item3.ID);
    if (id11 === void 0 || id11 <= 0n || ids.has(id11))
      return reject9(`${path}.ID must be unique and positive.`);
    ids.add(id11);
    if (typeof item3.Title !== "string" || isBuilderWhitespace(item3.Title))
      return reject9(`${path}.Title is required.`);
    const category3 = item3.CategoryID == null ? void 0 : integer3(item3.CategoryID), bound = category3 !== void 0 && category3 !== 0n, workflow4 = category3 !== void 0 && category3 > 1n;
    if (item3.CategoryID != null && category3 === void 0)
      return reject9(`${path}.CategoryID must be an Int64 value.`);
    if (bound && !workflow4)
      return reject9(`${path}.CategoryID must be omitted (or legacy 0) for a normal reminder or greater than 1 for a workflow trigger notification. ID=${item3.ID}, Title='${item3.Title}', CategoryID=${item3.CategoryID}.`);
    if (item3.SendType === 16 && !workflow4)
      return reject9(`${path}.CategoryID must reference a ListFlowMapping for SendType 16. ID=${item3.ID}, Title='${item3.Title}', CategoryID=${item3.CategoryID ?? "null"}.`);
    if (workflow4) {
      if (!mappingIds.has(category3))
        return reject9(`${path}.CategoryID must reference an existing ListFlowMapping ID.`);
      if (item3.SendType !== 16)
        return reject9(`${path}.SendType must be 16 for a workflow trigger notification.`);
      if (![1, 3, 4].includes(item3.Type))
        return reject9(`${path}.Type must be 1, 3, or 4 for a workflow trigger notification.`);
    } else if (![1, 2, 4, 8].includes(item3.SendType))
      return reject9(`${path}.SendType must be 1, 2, 4, or 8.`);
    if (item3.Type < 1 || item3.Type > 5)
      return reject9(`${path}.Type must be from 1 to 5.`);
    const sender = integer3(item3.From);
    if (!workflow4 && !["", "0"].includes(item3.From) && (!/^[0-9]+$/.test(item3.From) || sender === void 0 || sender <= 0n))
      return reject9(`${path}.From must be empty, '0', or a positive mail-setting ID.`);
    if (![0, 1].includes(item3.Status))
      return reject9(`${path}.Status must be 0 or 1.`);
  }
  return { valid: true, errors: [] };
}
var record15 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
function normalizeListNotificationCreationRules(value3, workflowTrigger, type3) {
  assertJson(value3);
  const reject9 = (message2, code = "notification_rules_invalid") => ({ normalized: false, code, message: message2 });
  if (!record15(value3))
    return reject9("rules must be a JSON object.");
  const root2 = structuredClone(value3), settings3 = root2.Rules;
  if (!record15(settings3))
    return reject9("rules.Rules must be a JSON object.");
  for (const name of ["Conditions", "RunAsUser"])
    if (Object.hasOwn(settings3, name)) {
      if (root2[name] === void 0 || root2[name] === null)
        root2[name] = settings3[name];
      delete settings3[name];
    }
  if (workflowTrigger && (root2.RunAsUser === void 0 || root2.RunAsUser === null))
    root2.RunAsUser = type3 === 4 ? "ModifiedBy" : "CreatedBy";
  const conditions = root2.Conditions === void 0 || root2.Conditions === null ? {} : root2.Conditions;
  if (!record15(conditions))
    return reject9("rules.Conditions must be a JSON object.");
  if (conditions.Type === 2 || Array.isArray(conditions.Data) && conditions.Data.length > 0)
    return reject9("Rules.Conditions.Data must be created with add_condition after list_add_notification; start with Conditions.Type 1 and empty Data.", "notification_conditions_must_use_add_condition");
  conditions.Type = 1;
  conditions.Data = "";
  root2.Conditions = conditions;
  return { normalized: true, rules: root2 };
}
function normalizeListNotificationReceiver(value3, identities) {
  assertJson(value3);
  assertJson(identities);
  if (identities.length === 0)
    return structuredClone(value3);
  const root2 = structuredClone(object(value3, "receiver"));
  if (!Array.isArray(root2.Identities))
    return root2;
  for (const recipient of root2.Identities) {
    if (!record15(recipient) || recipient.Id == null)
      continue;
    requireValue(typeof recipient.Id === "string", "NotificationReceiverIdentityInvalid", "receiver/Identities/Id");
    if (recipient.Id.length === 0)
      continue;
    const identity2 = identities.find((candidate2) => candidate2.Id === recipient.Id);
    if (!identity2)
      continue;
    const type3 = trimBuilderWhitespace(identity2.Type).toLowerCase();
    recipient.Name = identity2.Name;
    recipient.Type = ["department", "2"].includes(type3) ? 2 : ["group", "usergroup", "user group", "3"].includes(type3) ? 3 : 1;
  }
  return root2;
}

// dist/core/domains/list/workflow-bundle.js
var LIST_WORKFLOW_NAME = "T15 UAT List Workflow";
var LIST_WORKFLOW_DESCRIPTION = "UAT offline candidate only. Do not save, publish or start.";
var LIST_WORKFLOW_RESOURCE_PATHS = [
  "schemas/datalist/listflowmapping/schema.json",
  "samples/datalist/listflowmapping/new-item.json",
  "schemas/datalist/notification/schema.json",
  "samples/datalist/notification/workflow-item-added.json",
  "samples/datalist/notification/workflow-item-changed.json",
  "samples/datalist/notification/workflow-date-field.json",
  "schemas/workflow/variables/schema.json",
  ...["StartNoneEvent", "EndNoneEvent", "SequenceFlow"].flatMap((type3) => [
    `schemas/workflow/node/${type3}/schema.json`,
    `samples/workflow/node/${type3}/${type3 === "EndNoneEvent" ? "without-email" : "default"}.json`
  ])
];
var json4 = (v) => {
  assertJson(v);
  return v;
};
var same13 = (a, b) => canonicalJson(json4(a)) === canonicalJson(json4(b));
var nodeSample = (type3) => `samples/workflow/node/${type3}/${type3 === "EndNoneEvent" ? "without-email" : "default"}.json`;
function resource3(resources3, path) {
  const matches7 = resources3.filter((r) => r.relativePath === path);
  requireValue(matches7.length === 1, "MissingBundleResource", path);
  const value3 = matches7[0];
  requireValue(contentDigest(value3.content) === value3.contentHash, "BundleResourceHashMismatch", path);
  return object(JSON.parse(value3.content), path);
}
function sources(resources3) {
  requireFixedResources(resources3, LIST_WORKFLOW_RESOURCE_PATHS.map((path) => [path, path.startsWith("schemas/") ? "Schema" : "Sample"]));
}
function target(t) {
  exact(t, ["applicationId", "listId", "objectId", "listType", "workflowId", "key"], [], "target");
  for (const id11 of [t.applicationId, t.listId, t.objectId, t.workflowId])
    int64(id11);
  requireValue([1, 16].includes(t.listType) && t.applicationId !== t.listId && /^[A-Za-z0-9_-]{1,100}$/.test(t.key), "BundleOutsideScope", "target");
  const identities = [t.objectId, t.workflowId];
  requireValue(new Set(identities).size === identities.length && identities.every((id11) => ![String(t.applicationId), String(t.listId)].includes(id11)), "BundleIdentityCollision", "target");
}
function fields(values3, listId) {
  validateConfirmedFields(values3.filter((v) => v.proof !== "ListMetadata"), listId);
  const ids = /* @__PURE__ */ new Set(), names3 = /* @__PURE__ */ new Set();
  for (const { field: field3, proof } of values3) {
    if (proof === "ListMetadata") {
      requireValue((field3.ListID === listId || field3.IsSystem === true && field3.ListID === "0") && typeof field3.FieldID === "string" && field3.FieldID.length > 0, "BundleHostFieldMismatch", "FieldID/ListID");
      text(field3.Type, "Type");
      text(field3.InternalName, "InternalName");
    }
    requireValue(!ids.has(field3.FieldID) && !names3.has(field3.InternalName), "BundleHostFieldMismatch", "duplicate field");
    ids.add(field3.FieldID);
    names3.add(field3.InternalName);
  }
  return [...values3];
}
function triggerSettings(spec, bound, replay = false) {
  requireValue([1, 3, 4].includes(spec.type), "BundleTriggerTypeInvalid", "Type");
  requireValue(spec.type === 3 === (spec.date !== void 0), "BundleTriggerSettingsMismatch", "date");
  const resolve3 = (id11) => {
    const found = bound.filter((f) => f.field.FieldID === id11);
    requireValue(found.length === 1, "BundleTriggerFieldUnresolved", id11);
    return found[0].field;
  };
  let settings3 = {};
  if (spec.type === 1)
    requireValue(spec.fieldIds === void 0, "BundleTriggerSettingsMismatch", "fieldIds");
  else if (spec.type === 3) {
    const date3 = spec.date;
    exact(date3, ["fieldId", "direction", "days"], ["time", "check"], "date");
    requireValue(spec.fieldIds === void 0, "BundleTriggerSettingsMismatch", "fieldIds");
    const field3 = resolve3(date3.fieldId);
    const eligible = (replay || field3.Type === "date") && field3.FieldType === "Datetime" ? [field3.InternalName] : notificationDateFields([field3]);
    requireValue(eligible.length === 1, "BundleTriggerSettingsMismatch", "date.fieldId");
    settings3 = {
      Duedate: field3.InternalName,
      Type: date3.direction,
      Day: date3.days,
      ...date3.check !== void 0 && { IsCheck: date3.check },
      ...date3.time !== void 0 && { Time: date3.time }
    };
    const legacyClock = replay && field3.FieldType === "Datetime" && date3.check === false && !!date3.time;
    validateDateSettings(legacyClock ? { ...settings3, IsCheck: true } : settings3, eligible);
  } else if (spec.fieldIds === null) {
    settings3 = { Type: 1, Fields: null };
  } else {
    requireValue(Array.isArray(spec.fieldIds) && spec.fieldIds.length > 0 && new Set(spec.fieldIds).size === spec.fieldIds.length, "BundleTriggerFieldsRequired", "fieldIds");
    settings3 = { Type: 2, Fields: spec.fieldIds.map((id11) => {
      const field3 = resolve3(id11);
      requireValue(replay || field3.Type !== "flowstatus", "BundleTriggerSettingsMismatch", "fieldIds");
      return field3.InternalName;
    }) };
  }
  return settings3;
}
function validateInitiator(name, bound) {
  requireValue(name === "CreatedBy" || name === "ModifiedBy" || bound.some(({ field: field3 }) => field3.Type === "identity-picker" && field3.InternalName === name), "BundleTriggerInitiatorInvalid", "RunAsUser");
}
function compileConditions(conditions, bound) {
  const rows5 = compileNotificationConditions(conditions, bound.map((b) => b.field));
  return rows5.length ? { Type: 2, Data: rows5 } : { Type: 1, Data: "" };
}
function prepareListWorkflowTrigger(spec, t, bound, replay = false) {
  exact(spec, ["id", "title", "type", "conditions"], ["fieldIds", "date", "runAsUser", "status"], "trigger");
  int64(spec.id);
  text(spec.title, "title");
  const settings3 = triggerSettings(spec, bound, replay);
  if (spec.runAsUser !== void 0)
    validateInitiator(spec.runAsUser, bound);
  requireValue(spec.status === void 0 || spec.status === 0 || spec.status === 1, "InvalidNotificationStatus", "status");
  const normalized = normalizeListNotificationCreationRules({ Rules: settings3, ...spec.runAsUser !== void 0 && { RunAsUser: spec.runAsUser } }, true, spec.type);
  requireValue(normalized.normalized, "BundleTriggerSettingsMismatch", "Rules");
  return {
    ID: spec.id,
    CategoryID: t.objectId,
    ListID: t.listId,
    Title: spec.title,
    SendType: 16,
    Type: spec.type,
    From: "",
    Subject: "",
    Content: "",
    Status: spec.status ?? 1,
    Rules: {
      Rules: normalized.rules.Rules,
      Conditions: compileConditions(spec.conditions, bound),
      RunAsUser: normalized.rules.RunAsUser
    }
  };
}
function readConditions(value3, bound) {
  const conditions = exact(value3.Rules.Conditions, ["Type", "Data"], [], "Conditions");
  if (conditions.Type === 1 && conditions.Data === "")
    return [];
  requireValue(conditions.Type === 2 && Array.isArray(conditions.Data) && conditions.Data.length > 0, "BundleConditionsUnavailable", "Conditions");
  return decodeNotificationConditions(conditions.Data, bound.map((b) => b.field));
}
function readSettings(value3, bound) {
  const settings3 = object(value3.Rules.Rules, "Rules.Rules");
  const fieldIds = value3.Type === 4 ? (() => {
    if (settings3.Type === 1 && settings3.Fields === null)
      return null;
    requireValue(settings3.Type === 2 && Array.isArray(settings3.Fields), "BundleTriggerSettingsMismatch", "Fields");
    return settings3.Fields.map((name) => {
      const f = bound.filter((b) => b.field.InternalName === name);
      requireValue(f.length === 1, "BundleTriggerFieldUnresolved", "Fields");
      return f[0].field.FieldID;
    });
  })() : void 0;
  const date3 = value3.Type === 3 ? (() => {
    const matching = bound.filter((entry) => entry.field.InternalName === settings3.Duedate);
    requireValue(matching.length === 1, "BundleTriggerFieldUnresolved", "Rules.Duedate");
    return {
      fieldId: matching[0].field.FieldID,
      direction: settings3.Type,
      days: settings3.Day,
      ...settings3.Time !== void 0 && { time: settings3.Time },
      ...settings3.IsCheck !== void 0 && { check: settings3.IsCheck }
    };
  })() : void 0;
  return { type: value3.Type, ...fieldIds !== void 0 && { fieldIds }, ...date3 ? { date: date3 } : {} };
}
function triggerSpec(value3, bound) {
  return {
    id: value3.ID,
    title: value3.Title,
    status: value3.Status,
    runAsUser: value3.Rules.RunAsUser,
    conditions: readConditions(value3, bound),
    ...readSettings(value3, bound)
  };
}
function replaceListWorkflowConditions(value3, target6, bound, conditions) {
  requireValue(value3.CategoryID === target6.objectId && value3.ListID === target6.listId, "DanglingBundleTrigger", "CategoryID/ListID");
  return compileConditions(conditions, bound);
}
function editListWorkflowTrigger(value3, bound, patch) {
  exact(patch, [], ["title", "status", "fieldIds", "date", "runAsUser", "conditions"], "triggerEdit");
  const next = structuredClone(value3);
  if (patch.title !== void 0)
    next.Title = text(patch.title, "title");
  if (patch.status !== void 0)
    next.Status = patch.status;
  if (patch.runAsUser !== void 0)
    next.Rules.RunAsUser = patch.runAsUser;
  if (patch.conditions !== void 0)
    next.Rules.Conditions = compileConditions(patch.conditions, bound);
  if (patch.fieldIds !== void 0 || patch.date !== void 0) {
    const settings3 = triggerSettings({ ...patch, type: value3.Type }, bound);
    const retained = { ...next.Rules.Rules };
    for (const key2 of value3.Type === 3 ? ["Duedate", "Day", "Type", "IsCheck", "Time"] : ["Type", "Fields"])
      delete retained[key2];
    next.Rules.Rules = { ...retained, ...settings3 };
  }
  return next;
}
function validateTrigger(value3, t, bound, prior) {
  int64(value3.ID);
  requireValue(value3.CategoryID === t.objectId && value3.ListID === t.listId, "DanglingBundleTrigger", "CategoryID/ListID");
  requireValue(value3.SendType === 16 && value3.From === "" && value3.Subject === "" && value3.Content === "" && !Object.hasOwn(value3, "Receiver"), "BundleTriggerMismatch", "trigger");
  if (!prior) {
    const expected3 = prepareListWorkflowTrigger(triggerSpec(value3, bound), t, bound, true);
    requireValue(same13(value3.Rules, expected3.Rules), "BundleTriggerMismatch", "Rules");
    return;
  }
  requireValue(prior.Type === value3.Type, "BundleTriggerTypeInvalid", "Type");
  const expected2 = structuredClone(prior.Rules);
  if (value3.Rules.RunAsUser !== prior.Rules.RunAsUser) {
    validateInitiator(value3.Rules.RunAsUser, bound);
    expected2.RunAsUser = value3.Rules.RunAsUser;
  }
  if (!same13(value3.Rules.Conditions ?? null, prior.Rules.Conditions ?? null))
    expected2.Conditions = compileConditions(readConditions(value3, bound), bound);
  if (!same13(value3.Rules.Rules, prior.Rules.Rules)) {
    const { type: _type, ...patch } = readSettings(value3, bound);
    expected2.Rules = editListWorkflowTrigger(prior, bound, patch).Rules.Rules;
  }
  requireValue(same13(value3.Rules, expected2), "BundleTriggerMismatch", "Rules");
}
function designerValidationNodes(nodes2, baseline) {
  const prior = new Map(baseline.map((node3) => [node3.id, node3]));
  return nodes2.map((node3) => {
    const old = prior.get(node3.id);
    if (!["SetVariableTask", "QueryData"].includes(node3.stencil.id) || !old || old.stencil.id !== node3.stencil.id || !same13(old.properties, node3.properties))
      return node3;
    const properties3 = structuredClone(node3.properties);
    if (node3.stencil.id === "SetVariableTask" && properties3.data === null)
      delete properties3.data;
    if (node3.stencil.id === "QueryData") {
      if (Array.isArray(properties3.sorts) && !properties3.sorts.length)
        delete properties3.sorts;
      const result3 = properties3.result;
      if (result3 && typeof result3 === "object" && !Array.isArray(result3)) {
        for (const key2 of ["pageIndex", "pageSize"]) {
          const value3 = result3[key2];
          if (typeof value3 === "number" && Number.isSafeInteger(value3))
            result3[key2] = { type: 0, value: value3 };
        }
      }
    }
    return { ...node3, properties: properties3 };
  });
}
function validateListWorkflowBundle(bundle, t, values3, resources3, preserved) {
  assertJson(bundle);
  target(t);
  sources(resources3);
  const bound = fields(values3, t.listId);
  exact(bundle, ["Workflow", "Mapping", "Triggers"], [], "bundle");
  const w = bundle.Workflow, m = bundle.Mapping, body2 = w.definitionJson;
  requireValue(w.id === t.workflowId && w.key === t.key && w.workflowType === 1 && body2.workflowType === 1 && body2.graphver === 2, "BundleWorkflowIdentityMismatch", "Workflow");
  requireValue(typeof w.Name === "string" && w.Name.trim().length > 0 && typeof w.Description === "string", "BundleWorkflowOutsideScope", "Name/Description");
  requireValue(m.ID === t.objectId && m.ListID === t.listId, "DanglingBundleMapping", "Mapping");
  requireValue(Array.isArray(bundle.Triggers), "BundleCompleteTriggersRequired", "Triggers");
  validateListFlowMappings([m], [w]);
  validateListNotifications(bundle.Triggers, [m]);
  validateCompletedListWorkflowAssociations([m], [w], bundle.Triggers);
  const variables6 = preserved ? structuredClone(body2.variables) : body2.variables;
  if (preserved && Array.isArray(variables6?.basic) && Array.isArray(preserved.Workflow.definitionJson.variables.basic)) {
    const prior = new Map(preserved.Workflow.definitionJson.variables.basic.map((v) => [v?.id, v]));
    for (const v of variables6.basic) {
      const old = prior.get(v?.id);
      if (v?.type === "number" && v.value === 0 && old?.type === "number" && old.value === 0)
        v.value = null;
    }
  }
  validateWorkflowVariables(variables6, false, resources3);
  requireValue(Array.isArray(body2.pageurls) && Array.isArray(body2.childshapes), "BundleDefinitionInvalid", "pageurls/childshapes");
  const existing = new Map(preserved?.Workflow.definitionJson.pageurls.map((form4) => [form4.id, form4]));
  const seen = /* @__PURE__ */ new Set();
  const changed3 = body2.pageurls.filter((form4) => {
    object(form4, "pageurls");
    const id11 = parseNativeGuidExact(text(form4.id, "pageurls.id"), "D");
    requireValue(id11 && id11 !== "00000000-0000-0000-0000-000000000000", "InvalidWorkflowFormId", form4.id);
    requireValue(!seen.has(id11), "DuplicateWorkflowForm", form4.id);
    seen.add(id11);
    requireValue(form4.type === 2 || form4.type === 5, "InvalidWorkflowFormType", form4.id);
    const prior = existing.get(form4.id);
    existing.delete(form4.id);
    if (prior && same13(form4, prior))
      return false;
    requireValue(!prior || prior.type === form4.type, "InvalidWorkflowFormType", form4.id);
    requireValue(object(form4.formdef, "formdef").pagetype === form4.type, "InvalidWorkflowFormType", form4.id);
    return true;
  });
  requireValue(!existing.size, "BundleFormRemovalUnsupported", "pageurls");
  const owningListFields = bound.map((item3) => item3.field);
  if (changed3.length)
    validateWorkflowForms(changed3, variables6, true, { resources: resources3 }, 1, owningListFields);
  const pages = body2.pageurls.map(({ id: id11, type: type3 }) => ({ id: id11, type: type3 }));
  const nodes2 = preserved ? designerValidationNodes(body2.childshapes, preserved.Workflow.definitionJson.childshapes) : body2.childshapes;
  const issues = /* @__PURE__ */ new Map();
  const graph = evaluateWorkflowNodeFinalStages(nodes2, resources3, { workflowType: 1, variables: variables6, pages, owningListFields }, {}, (issue4, index3) => issues.set(index3, issue4));
  if (!preserved)
    requireValue(graph.valid, "WorkflowNodeValidationFailed", graph.errors.join("; "));
  if (!graph.valid)
    throw new WorkflowGraphValidationError("WorkflowNodeValidationFailed", graph.errors.map((hint, index3) => issues.get(index3) ?? { path: "/childshapes", hint }), "The graph failed Builder node validation.");
  for (const node3 of body2.childshapes) {
    if (node3.position || node3.stencil.id !== "SequenceFlow")
      requireValue(node3.position && Number.isFinite(node3.position.x) && Number.isFinite(node3.position.y), "BundlePositionInvalid", node3.id);
  }
  const events = body2.childshapes.filter((node3) => node3.stencil.id !== "SequenceFlow");
  for (let i = 0; i < events.length; i++)
    for (let j = i + 1; j < events.length; j++)
      requireValue(Math.hypot(events[i].position.x - events[j].position.x, events[i].position.y - events[j].position.y) >= listWorkflowInitialLayout.eventDiameter, "BundleEventsOverlap", "childshapes.position");
  const ids = [t.objectId, t.workflowId, ...bound.map((f) => f.field.FieldID)], titles = /* @__PURE__ */ new Set();
  for (const value3 of bundle.Triggers) {
    requireValue(!ids.includes(value3.ID) && ![String(t.applicationId), String(t.listId)].includes(value3.ID), "BundleTriggerIdentityCollision", "ID");
    ids.push(value3.ID);
    const name = text(value3.Title, "Title").trim().toLowerCase();
    requireValue(name.length > 0 && !titles.has(name), "BundleTriggerTitleCollision", "Title");
    titles.add(name);
    const prior = preserved?.Triggers.find((item3) => item3.ID === value3.ID);
    validateTrigger(value3, t, bound, prior);
  }
}
function prepareListWorkflowBundle(input2, mode = "create") {
  exact(input2, ["target", "fields", "triggers", "resources"], ["nodeIds", "name", "description", "definitionJson", "mapping"], "input");
  target(input2.target);
  sources(input2.resources);
  if (input2.mapping)
    exact(input2.mapping, ["title", "setting"], ["description"], "mapping");
  const bound = fields(input2.fields, input2.target.listId);
  requireValue(input2.definitionJson === void 0 ? input2.nodeIds !== void 0 : input2.nodeIds === void 0, "AmbiguousBundleConstruction", "input");
  if (input2.nodeIds)
    requireValue(input2.nodeIds.length === 3 && new Set(input2.nodeIds).size === 3, "BundleNodeIdentityCollision", "nodeIds");
  const nodes2 = input2.definitionJson ? structuredClone(input2.definitionJson.childshapes) : ["StartNoneEvent", "EndNoneEvent", "SequenceFlow"].map((type3, i) => {
    workflowIdentifier(input2.nodeIds[i], "nodeIds");
    const node3 = structuredClone(resource3(input2.resources, nodeSample(type3)));
    node3.id = input2.nodeIds[i];
    node3.resourceid = node3.id;
    if (type3 === "StartNoneEvent" || type3 === "EndNoneEvent")
      node3.position = { ...listWorkflowInitialLayout[type3] };
    for (const key2 of ["incoming", "outgoing", "source", "target"])
      delete node3[key2];
    return node3;
  });
  const ref = (n3) => ({ id: n3.id, resourceid: n3.resourceid });
  if (!input2.definitionJson) {
    nodes2[0].outgoing = [ref(nodes2[2])];
    nodes2[1].incoming = [ref(nodes2[2])];
    nodes2[2].source = ref(nodes2[0]);
    nodes2[2].target = ref(nodes2[1]);
  }
  const label = listWorkflowCaseLabel(input2.target.key);
  const mapping2 = resource3(input2.resources, "samples/datalist/listflowmapping/new-item.json");
  const definition2 = {
    Workflow: {
      id: input2.target.workflowId,
      key: input2.target.key,
      Name: input2.name ?? label?.name ?? LIST_WORKFLOW_NAME,
      Description: input2.description ?? label?.description ?? LIST_WORKFLOW_DESCRIPTION,
      workflowType: 1,
      definitionJson: input2.definitionJson ? structuredClone(input2.definitionJson) : { variables: { basic: [], listref: [], filter: [], tempVars: [] }, pageurls: [], childshapes: nodes2, workflowType: 1, graphver: 2 }
    },
    Mapping: {
      ID: input2.target.objectId,
      ListID: input2.target.listId,
      Title: input2.mapping?.title ?? input2.name ?? label?.name ?? LIST_WORKFLOW_NAME,
      Description: input2.mapping?.description ?? input2.description ?? label?.description ?? LIST_WORKFLOW_DESCRIPTION,
      DefKey: input2.target.key,
      Setting: input2.mapping?.setting ?? text(mapping2.Setting, "Mapping.Setting")
    },
    Triggers: input2.triggers.map((spec) => prepareListWorkflowTrigger(spec, input2.target, bound, mode === "restore"))
  };
  validateListWorkflowBundle(definition2, input2.target, input2.fields, input2.resources);
  return deepFreeze({
    kind: "ListWorkflowBundleCandidate",
    operation: "Create",
    target: structuredClone(input2.target),
    definition: definition2,
    fields: structuredClone(input2.fields),
    resources: structuredClone(input2.resources),
    ...input2.name === void 0 && input2.description === void 0 && input2.definitionJson === void 0 && input2.mapping === void 0 ? {} : { creation: {
      ...input2.name === void 0 ? {} : { name: input2.name },
      ...input2.description === void 0 ? {} : { description: input2.description },
      ...input2.definitionJson === void 0 ? {} : { definitionJson: structuredClone(input2.definitionJson) },
      ...input2.mapping === void 0 ? {} : { mapping: structuredClone(input2.mapping) }
    } },
    diff: [{ path: "/WorkflowBundle", after: json4(definition2) }]
  });
}
function rebuildListWorkflowBundleCreate(prepared) {
  validateListWorkflowBundle(prepared.definition, prepared.target, prepared.fields, prepared.resources);
  const bound = fields(prepared.fields, prepared.target.listId);
  return prepareListWorkflowBundle({
    target: prepared.target,
    fields: prepared.fields,
    resources: prepared.resources,
    ...prepared.creation,
    ...prepared.creation?.definitionJson ? {} : { nodeIds: prepared.definition.Workflow.definitionJson.childshapes.map((node3) => node3.id) },
    triggers: prepared.definition.Triggers.map((value3) => triggerSpec(value3, bound))
  }, "restore");
}
function prepareListWorkflowBundleUpdate(t, baseline, values3, resources3, triggerId, title) {
  validateListWorkflowBundle(baseline, t, values3, resources3);
  const definition2 = structuredClone(baseline), index3 = definition2.Triggers.findIndex((v) => v.ID === triggerId);
  requireValue(index3 >= 0 && baseline.Triggers[index3].Title !== title, "BundleTriggerUpdateUnresolved", "triggerId/title");
  text(title, "title");
  definition2.Triggers[index3].Title = title;
  validateListWorkflowBundle(definition2, t, values3, resources3);
  return deepFreeze({
    kind: "ListWorkflowBundleCandidate",
    operation: "Update",
    target: structuredClone(t),
    definition: definition2,
    baseline: structuredClone(baseline),
    fields: structuredClone(values3),
    resources: structuredClone(resources3),
    diff: [{ path: "/Triggers/" + index3 + "/Title", before: baseline.Triggers[index3].Title, after: title }]
  });
}
function prepareWorkflowTriggerUpdate(t, baseline, values3, resources3, triggerId, title) {
  const prepared = prepareListWorkflowBundleUpdate(t, baseline, values3, resources3, triggerId, title);
  return deepFreeze({
    kind: "WorkflowTriggerCandidate",
    definition: prepared.definition.Triggers.find((v) => v.ID === triggerId),
    diff: [{ path: "/Title", before: baseline.Triggers.find((v) => v.ID === triggerId).Title, after: title }]
  });
}

// dist/core/domains/list/workflow-execution.js
var LIST_WORKFLOW_STORE_PATHS = LIST_WORKFLOW_RESOURCE_PATHS;
function listWorkflowLogicalTarget(target6) {
  const { kind: _kind, workspaceId: _workspaceId, appId: _appId, ...logical } = target6;
  return logical;
}
function checkListWorkflowExecutionTarget(target6, operation) {
  exact(target6, ["kind", "workspaceId", "appId", "applicationId", "listId", "objectId", "listType", "workflowId", "key"], [], "target");
  requireValue(target6.kind === "ListWorkflow" && ["Create", "Update"].includes(operation) && [1, 16].includes(target6.listType), "BundleStoreOperationOutsideScope", "target");
  text(target6.workspaceId, "workspaceId");
  text(target6.key, "key");
  for (const id11 of [target6.applicationId, target6.listId, target6.objectId, target6.workflowId])
    int64(id11);
  requireValue(Number.isInteger(target6.appId) && target6.appId > 0 && target6.appId <= 999, "BundleStoreTargetMismatch", "appId");
}
function checkedListWorkflowExecutionInput(input2) {
  assertJson(input2);
  exact(input2, [
    "objectKind",
    "operation",
    "target",
    "parentApp",
    "definition",
    "preparation",
    "publication",
    "resourceRelease",
    "nativeFactsHash",
    "allowedScopes",
    "resources",
    "changedPaths",
    "references"
  ], [], "bundleInput");
  requireValue(input2.objectKind === "ListWorkflowBundle", "BundleStoreOperationOutsideScope", "objectKind");
  checkListWorkflowExecutionTarget(input2.target, input2.operation);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  requireValue(input2.operation === "Create" ? input2.preparation.kind === "Create" : ["LayoutRepair", "TriggerTitleUpdate", "DefinitionEdit"].includes(input2.preparation.kind), "BundleStorePreparationModeMismatch", "preparation");
  requireValue(input2.parentApp.category === "Info" && input2.parentApp.applicationId === input2.target.applicationId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.parentApp.appId === input2.target.appId && input2.publication.parameters.appId === input2.target.appId, "BundleStoreParentMismatch", "parentApp");
  assertResourceReleaseIdentity(input2.resourceRelease);
  requireFixedResources(input2.resources, LIST_WORKFLOW_STORE_PATHS.map((path) => [path, path.startsWith("schemas/") ? "Schema" : "Sample"]));
  requireValue(input2.references.length === 0, "BundleStoreResourceSetMismatch", "references");
  requireValue(Array.isArray(input2.allowedScopes) && new Set(input2.allowedScopes).size === input2.allowedScopes.length && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "BundleStoreScopeMismatch", "allowedScopes");
  return deepFreeze(structuredClone(input2));
}

// dist/core/candidate.js
function checkUnchanged(prior, next, paths3, path = "") {
  if (prior === next || prior !== void 0 && next !== void 0 && canonicalJson(prior) === canonicalJson(next))
    return;
  if (paths3.some((allowed2) => path === allowed2 || path.startsWith(allowed2 + "/")))
    return;
  requireValue(prior && next && typeof prior === "object" && typeof next === "object" && Array.isArray(prior) === Array.isArray(next), "ChangeOutsideScope", path);
  for (const key2 of /* @__PURE__ */ new Set([...Object.keys(prior), ...Object.keys(next)])) {
    const escaped = key2.replace(/~/g, "~0").replace(/\//g, "~1");
    checkUnchanged(prior[key2], next[key2], paths3, `${path}/${escaped}`);
  }
}
function candidate(input2) {
  object(input2, "input");
  if (input2.objectKind === "ComponentPermissions")
    return deepFreeze({ kind: "Candidate", input: checkedComponentPermissionExecutionInput(input2) });
  if (input2.objectKind === "AIAgent" || input2.objectKind === "Copilot")
    return deepFreeze({ kind: "Candidate", input: input2.definition.kind === "NativeAkAgentSaveCandidate" ? checkedAkAgentNativeSaveInput(input2) : checkedAkAgentExecutionInput(input2) });
  if (input2.objectKind === "Dashboard")
    return deepFreeze({ kind: "Candidate", input: checkedDashboardExecutionInput(input2) });
  if (input2.objectKind === "DataReport")
    return deepFreeze({ kind: "Candidate", input: checkedDataReportExecutionInput(input2) });
  if (input2.objectKind === "FormReport")
    return deepFreeze({ kind: "Candidate", input: checkedFormReportExecutionInput(input2) });
  if (input2.objectKind === "ListWorkflowBundle")
    return deepFreeze({ kind: "Candidate", input: checkedListWorkflowExecutionInput(input2) });
  if (input2.objectKind === "Workflow")
    return deepFreeze({ kind: "Candidate", input: checkedWorkflowExecutionInput(input2) });
  if (input2.objectKind === "AppRoot" || input2.objectKind === "AppResource")
    return deepFreeze({ kind: "Candidate", input: checkedAppExecutionInput(input2) });
  exact(input2, ["objectKind", "operation", "target", "definition", "changedPaths", "references", "resources"], ["baseline"], "input");
  requireValue(["DocumentLibrary", "BasicList", "View", "Form", "ListInfo", "Fields", "FormDisplay", "Notification", "PublicForm"].includes(input2.objectKind), "UnsupportedObjectKind", "objectKind");
  requireValue(["Create", "Update"].includes(input2.operation), "OperationOutsideScope", "operation");
  exact(input2.target, ["applicationId", "listId", "objectId", "listType"], [], "target");
  for (const key2 of ["applicationId", "listId", "objectId"])
    int64(input2.target[key2], `target.${key2}`);
  requireValue(input2.target.listType === 1 || input2.target.listType === 16, "UnsupportedListType", "target.listType");
  assertJson(input2.definition, "definition");
  const definition2 = object(input2.definition, "definition");
  if (input2.objectKind === "BasicList") {
    exact(definition2, ["ListID", "Type", "Title", "Description"], ["Fields"], "BasicList");
    requireValue(input2.operation === "Create" && input2.target.listType === 1 && definition2.Type === 1 && definition2.ListID === input2.target.listId && input2.target.objectId === input2.target.listId && typeof definition2.Title === "string" && definition2.Title.trim().length > 0 && typeof definition2.Description === "string", "InvalidBasicList", "definition");
    if (definition2.Fields !== void 0) {
      requireValue(Array.isArray(definition2.Fields) && definition2.Fields.length === 1, "BasicListTitleFieldRequired", "Fields");
      const field3 = object(definition2.Fields[0], "Title");
      int64(field3.FieldID, "Title/FieldID");
      requireValue(field3.ListID === input2.target.listId && field3.FieldID !== input2.target.listId && field3.FieldName === "Title" && field3.InternalName === "Title" && typeof field3.DisplayName === "string" && field3.DisplayName.trim().length > 0 && field3.Type === "input" && field3.FieldType === "Text" && field3.FieldIndex === 1 && field3.IsSystem === true && field3.Status === 1 && field3.IsUnique === false && field3.IsFilter === true && field3.Rules !== null && typeof field3.Rules === "object" && !Array.isArray(field3.Rules) && field3.DefaultValue === "", "InvalidBasicListTitleField", "Fields/0");
    }
  }
  if (input2.objectKind === "DocumentLibrary") {
    requireValue(input2.target.listType === 16 && definition2.Type === 16 && definition2.ListID === input2.target.listId && input2.target.objectId === input2.target.listId && typeof definition2.Title === "string" && definition2.Title.trim().length > 0 && (typeof definition2.Description === "string" || input2.operation === "Update" && definition2.Description === null), "InvalidDocumentLibrary", "definition");
    if (input2.operation === "Create")
      exact(definition2, ["ListID", "Type", "Title", "Description"], [], "DocumentLibrary");
    else
      requireValue(Array.isArray(input2.changedPaths) && input2.changedPaths.every((p) => ["/Title", "/Description", "/IsVerRecord", "/HasComment", "/IsItemPerm", "/LayoutView"].includes(p)), "DocumentMetadataOutsideScope", "changedPaths");
  }
  if (input2.objectKind === "Notification" || input2.objectKind === "PublicForm")
    requireValue((input2.objectKind === "Notification" || input2.target.listType === 1) && int64(definition2.ID) === input2.target.objectId && int64(definition2.ListID) === input2.target.listId, "IdentityMismatch", input2.objectKind);
  if (input2.objectKind === "Notification" && input2.target.listType === 16)
    requireValue(Array.isArray(input2.resources) && input2.resources.some((r) => r.relativePath === DOCUMENT_SAMPLE_PATH), "DocumentNativeFieldContextRequired", "resources");
  if (input2.objectKind === "View" || input2.objectKind === "Form") {
    requireValue(int64(definition2.LayoutID) === input2.target.objectId, "IdentityMismatch", "LayoutID");
    requireValue(Number.isInteger(definition2.Type) && typeof definition2.Title === "string" && Object.hasOwn(definition2, "LayoutView") && typeof definition2.IsDefault === "boolean" && typeof definition2.IsItemPerm === "boolean", "InvalidDefinitionShape", "View");
  }
  if (input2.objectKind === "ListInfo" || input2.objectKind === "FormDisplay") {
    requireValue(int64(definition2.ListID) === input2.target.listId && input2.target.objectId === input2.target.listId, "IdentityMismatch", "ListID");
    requireValue(definition2.Type === input2.target.listType, "IdentityMismatch", "Type");
    if (input2.objectKind === "FormDisplay" && !Object.hasOwn(definition2, "Title"))
      exact(definition2, ["ListID", "Type", "LayoutView"], [], "FormDisplay");
    else
      requireValue(typeof definition2.Title === "string" && typeof definition2.Description === "string" && Number.isInteger(definition2.Status) && Number.isInteger(definition2.Flags), "InvalidDefinitionShape", "ListInfo");
  }
  requireValue(Array.isArray(input2.changedPaths), "InvalidPaths", "changedPaths");
  for (const path of input2.changedPaths)
    requireValue(typeof path === "string" && /^\/(?:[^~/]|~[01])+(?:\/(?:[^~/]|~[01])+)*$/.test(path), "InvalidPath", "changedPaths");
  if (input2.operation === "Update") {
    assertJson(input2.baseline, "baseline");
    const prior = object(input2.baseline, "baseline");
    const idKey = input2.objectKind === "Notification" || input2.objectKind === "PublicForm" ? "ID" : input2.objectKind === "View" || input2.objectKind === "Form" ? "LayoutID" : "ListID";
    requireValue(prior[idKey] === definition2[idKey], "IdentityMismatch", `baseline.${idKey}`);
    checkUnchanged(input2.baseline, input2.definition, input2.changedPaths);
  } else
    requireValue(input2.baseline === void 0, "UnexpectedBaseline", "baseline");
  if (input2.objectKind === "FormDisplay") {
    requireValue(input2.operation === "Update" && input2.changedPaths.every((p) => p === "/LayoutView" || p.startsWith("/LayoutView/")), "OperationOutsideScope", "FormDisplay");
  }
  if (input2.objectKind === "Fields") {
    requireValue(input2.operation === "Create", "FieldsAddOnly", "operation");
    exact(definition2, ["Upserts"], [], "definition");
    requireValue(Array.isArray(definition2.Upserts) && definition2.Upserts.length > 0, "InvalidFields", "Upserts");
    const ids = /* @__PURE__ */ new Set();
    const names3 = /* @__PURE__ */ new Set();
    for (const value3 of definition2.Upserts) {
      const field3 = object(value3, "Upserts");
      const id11 = int64(field3.FieldID);
      const name = text(field3.FieldName, "FieldName");
      requireValue(!ids.has(id11) && !names3.has(name) && field3.IsSystem === false, "InvalidFieldIdentity", "Upserts");
      for (const key2 of ["Type", "DisplayName", "FieldType", "InternalName"])
        text(field3[key2], key2);
      requireValue(Number.isInteger(field3.FieldIndex) && Number.isInteger(field3.Status) && typeof field3.IsFilter === "boolean" && typeof field3.IsUnique === "boolean" && Object.hasOwn(field3, "Rules"), "InvalidDefinitionShape", "Field");
      ids.add(id11);
      names3.add(name);
    }
  }
  requireValue(Array.isArray(input2.references) && Array.isArray(input2.resources), "InvalidArray", "input");
  for (const ref of input2.references) {
    exact(ref, ["id", "kind", "ownerId"], [], "references");
    int64(ref.id);
    int64(ref.ownerId);
    requireValue(["Field", "Form", "View", "Principal"].includes(ref.kind), "InvalidReference", "kind");
    requireValue(ref.kind === "Principal" || ref.ownerId === input2.target.listId, "ReferenceOwnerMismatch", "ownerId");
  }
  validateResourceContents(input2.resources);
  return deepFreeze({ kind: "Candidate", input: structuredClone(input2) });
}

// dist/core/domains/list/list-defaults.js
function validateListDefaultOptions(type3, _options) {
  if (type3 !== 1 && type3 !== 16)
    throw new ProtocolError("ListTypeUnsupported", `Unsupported Data List Type '${type3}'. (Parameter 'type')`);
}
function positiveNativeLong(value3) {
  const match2 = /^[\u0009-\u000d ]*([+-]?[0-9]+)[\u0009-\u000d ]*\0*$/.exec(value3);
  if (!match2)
    return false;
  const parsed = BigInt(match2[1]);
  return parsed > 0n && parsed <= 9223372036854775807n;
}
function prepareListDefaultFields(type3, options, libraryFields) {
  validateListDefaultOptions(type3);
  const label = typeof options.titleFieldDisplayName === "string" && options.titleFieldDisplayName.trim() ? options.titleFieldDisplayName.trim() : "Title";
  let placeholder = typeof options.titleFieldPlaceholder === "string" && options.titleFieldPlaceholder.trim() ? options.titleFieldPlaceholder.trim() : void 0;
  if (placeholder === void 0 && label !== "Title")
    placeholder = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(label) ? `请输入${label}` : `Please input ${label}`;
  if (type3 === 16) {
    if (!Array.isArray(libraryFields) || !libraryFields.length)
      throw new ProtocolError("ListDefaultFieldsInvalid", "Document library default fields sample cannot be empty.");
    const fields3 = structuredClone(libraryFields), allocationIndexes = [], titleUpdates = [];
    fields3.forEach((field4, index3) => {
      field4.Rules ??= {};
      field4.FieldIndex ??= 0;
      field4.IsFilter ??= false;
      field4.IsSystem ??= false;
      field4.IsUnique ??= false;
      field4.Status ??= 0;
      if (field4.DefaultValue == null)
        delete field4.DefaultValue;
      if (positiveNativeLong(field4.FieldID))
        allocationIndexes.push(index3);
      if (field4.InternalName === "Title")
        titleUpdates.push({
          index: index3,
          ...options.titleFieldDisplayName?.trim() ? { displayName: label } : {},
          ...placeholder === void 0 ? {} : { placeholder },
          ...options.titleFieldRequired === void 0 ? {} : { required: options.titleFieldRequired }
        });
    });
    return { fields: fields3, allocationIndexes, titleUpdates };
  }
  const field3 = (Type, DisplayName, FieldID, FieldName, FieldType, Status, Rules, DefaultValue) => ({ Type, DisplayName, FieldID, FieldName, FieldType, FieldIndex: FieldName === "Title" ? 1 : 0, InternalName: FieldName, IsFilter: true, IsSystem: true, IsUnique: false, Status, Rules, ...DefaultValue === void 0 ? {} : { DefaultValue } });
  const readonly = { displayLabel: true, readonly: true }, date3 = { ...readonly, showtime: true, dateformat: "0" };
  const fields2 = [
    field3("input", "Id", "-1", "ListDataID", "Bigint", 2, { ...readonly }),
    field3("input", label, "", "Title", "Text", 1, { ...placeholder === void 0 ? {} : { placeholder }, ...options.titleFieldRequired === void 0 ? {} : { required: options.titleFieldRequired } }, ""),
    field3("identity-picker", "Created By", "-2", "CreatedBy", "Bigint", 2, { ...readonly }),
    field3("identity-picker", "Modified By", "-3", "ModifiedBy", "Bigint", 2, { ...readonly }),
    field3("datepicker", "Created Time", "-4", "Created", "Datetime", 2, { ...date3 }),
    field3("datepicker", "Modified Time", "-5", "Modified", "Datetime", 2, { ...date3 })
  ];
  return { fields: fields2, allocationIndexes: [1], titleUpdates: [] };
}
function finalizeListDefaultField(plan, index3, generatedId) {
  const field3 = structuredClone(plan.fields[index3]);
  if (plan.allocationIndexes.includes(index3)) {
    if (!generatedId)
      throw new ProtocolError("ListDefaultIdentityMissing", "FieldID");
    field3.FieldID = generatedId;
  }
  const update2 = plan.titleUpdates.find((update3) => update3.index === index3);
  if (update2) {
    field3.Rules ??= {};
    if (typeof field3.Rules !== "object" || Array.isArray(field3.Rules))
      throw new ProtocolError("InvalidOperationException", "The node must be of type 'JsonObject'.");
    if (update2.displayName !== void 0)
      field3.DisplayName = update2.displayName;
    if (update2.required !== void 0)
      field3.Rules.required = update2.required;
    if (update2.placeholder !== void 0)
      field3.Rules.placeholder = update2.placeholder;
  }
  return field3;
}
function createListDefaultFields(type3, options, generatedIds, resources3) {
  const sample2 = type3 === 16 ? JSON.parse(requireFixedResource(resources3, "samples/datalist/listinfo/library-list-system-fields.json", "Sample").content) : void 0;
  const plan = prepareListDefaultFields(type3, options, sample2);
  if (type3 !== 16 && !generatedIds[0])
    throw new ProtocolError("ListDefaultIdentityMissing", "Title.FieldID");
  let allocated = 0;
  return plan.fields.map((_, index3) => finalizeListDefaultField(plan, index3, plan.allocationIndexes.includes(index3) ? generatedIds[allocated++] : void 0));
}
function createListDefaultInfo(listId, formId, title, description, type3) {
  validateListDefaultOptions(type3);
  return { ListID: listId, Title: title, Description: description, Status: 1, Flags: 1, Type: type3, LayoutView: { add: formId, edit: formId, view: formId, opentype: { view: "slide" }, modalsize: { view: 2, add: 2, edit: 2 } }, IsVerRecord: false, HasComment: false, IsItemPerm: true };
}

// dist/core/domains/list/basic-list.js
function prepareBasicList(target6, title, description, resources3, titleFieldId, titleOptions = {}) {
  const definition2 = { ListID: target6.listId, Type: 1, Title: title, Description: description };
  if (titleFieldId !== void 0) {
    int64(titleFieldId, "titleFieldId");
    requireValue(titleFieldId !== target6.listId, "DuplicateListIdentity", "titleFieldId");
    definition2.Fields = createListDefaultFields(1, titleOptions, [titleFieldId], []).filter((field3) => field3.FieldName === "Title").map((field3) => ({ ...field3, FieldID: int64(field3.FieldID), ListID: target6.listId }));
  }
  return candidate({
    objectKind: "BasicList",
    operation: "Create",
    target: target6,
    definition: definition2,
    resources: resources3,
    changedPaths: ["/Title", "/Description", ...definition2.Fields ? ["/Fields"] : []],
    references: []
  });
}

// dist/core/domains/list/view-column.js
function buildViewColumn(field3, show, order, mobile) {
  return {
    DisplayName: field3.displayName,
    FieldName: field3.fieldName,
    FieldID: field3.fieldId,
    Type: field3.type,
    Show: show,
    Order: order,
    Mobile: mobile,
    Rules: structuredClone(field3.rules ?? {})
  };
}

// dist/core/domains/list/native-filter-json.js
var nativeFilterJsonOptions = Object.freeze({
  propertyNamingPolicy: "camel-case",
  propertyNameCaseInsensitive: true,
  numberHandling: 1,
  defaultIgnoreCondition: "when-writing-null",
  encoder: "unsafe-relaxed",
  maxDepth: 0,
  unmappedMemberHandling: "disallow"
});
var namespace = "Akmii.AIBuilder.Engine.Tools.BuiltIn.Filter.";
var text3 = { kind: "string", nullable: true };
var nullableJson = { kind: "json-element", nullable: true };
var list = (element18) => ({ kind: "array", element: element18, collection: "System.Collections.Generic.List`1" });
var inputMembers = [];
var nativeFilterInputJsonType = { kind: "object", name: namespace + "FilterInput", members: inputMembers };
inputMembers.push({ name: "FieldName", type: text3 }, { name: "Operator", type: text3 }, { name: "Value", type: nullableJson }, { name: "FormulaRef", type: text3 }, { name: "Pre", type: text3, defaultValue: "and" }, { name: "Conditions", type: list(nativeFilterInputJsonType) });
Object.freeze(inputMembers);
Object.freeze(nativeFilterInputJsonType);
var nativeFilterMatchJsonType = { kind: "object", name: namespace + "FilterMatch", members: [
  { name: "Key", type: text3 },
  { name: "Left", type: text3 },
  { name: "Op", type: text3 },
  { name: "Right", type: { kind: "json-element" }, defaultValue: new NativeJsonElement(), ignore: "default" },
  { name: "GroupKey", type: text3 },
  { name: "Index", type: { kind: "int32", nullable: true } },
  { name: "Pre", type: text3 }
] };
var nativeFilterChangeJsonType = { kind: "object", name: namespace + "FilterChange", members: [
  { name: "Match", type: nativeFilterMatchJsonType, defaultValue: { Key: null, Left: null, Op: null, Right: new NativeJsonElement(), GroupKey: null, Index: null, Pre: null } },
  { name: "Set", type: nullableJson },
  { name: "All", type: { kind: "boolean" } },
  { name: "Index", type: { kind: "int32", nullable: true } },
  { name: "GroupKey", type: text3 }
] };
var nativeFilterPlanJsonType = { kind: "object", name: namespace + "FilterPlan", members: [
  { name: "Operation", type: text3, defaultValue: "replace" },
  { name: "Conditions", type: list(nativeFilterInputJsonType), defaultValue: [] },
  { name: "Changes", type: list(nativeFilterChangeJsonType), defaultValue: [] },
  { name: "Unresolved", type: list(text3), defaultValue: [] }
] };
var nodeMembers = [];
var nativeFilterNodeJsonType = { kind: "object", name: namespace + "FilterNode", members: nodeMembers, extensionData: "Extra" };
nodeMembers.push({ name: "Key", type: text3 }, { name: "Pre", type: text3 }, { name: "Left", type: text3 }, { name: "Op", type: text3 }, { name: "Right", type: nullableJson, ignore: "never" }, { name: "ShowCus", type: { kind: "boolean", nullable: true } }, { name: "Conditions", type: list(nativeFilterNodeJsonType) });
Object.freeze(nodeMembers);
Object.freeze(nativeFilterNodeJsonType);
var nativeFilterDtoTypes = Object.freeze({
  FilterPlan: nativeFilterPlanJsonType,
  FilterInput: nativeFilterInputJsonType,
  FilterMatch: nativeFilterMatchJsonType,
  FilterChange: nativeFilterChangeJsonType,
  FilterNode: nativeFilterNodeJsonType
});
var nativeFilterNodeListJsonType = list(nativeFilterNodeJsonType);
function readNativeFilterJson(text58, type3) {
  return deserializeNativeJson(text58, nativeFilterDtoTypes[type3], nativeFilterJsonOptions);
}
function writeNativeFilterJson(value3, type3) {
  return serializeNativeJson(value3, nativeFilterDtoTypes[type3], nativeFilterJsonOptions);
}
function readNativeFilterNodesJson(text58) {
  return deserializeNativeJson(text58, nativeFilterNodeListJsonType, nativeFilterJsonOptions);
}
function writeNativeFilterNodesJson(nodes2) {
  return serializeNativeJson([...nodes2], nativeFilterNodeListJsonType, nativeFilterJsonOptions);
}
function normalizeNativeFilterCurrent(text58, fixedKeys = []) {
  const document = new NativeJsonDocument(text58);
  try {
    return normalizeNativeFilterCurrentElement(document.rootElement, fixedKeys);
  } finally {
    document.dispose();
  }
}
function normalizeNativeFilterCurrentElement(source3, fixedKeys = [], newGuidString, codec, tryParseGuid) {
  const nodes2 = source3.valueKind === "Null" ? [] : codec === void 0 ? readNativeFilterNodesJson(source3.getRawText()) : codec.ReadNodes(source3.getRawText());
  if (nodes2 === null)
    throw new FilterSourceError("NativeFilterArgument", "filter", "Existing filter must be an array or null.");
  const keys = /* @__PURE__ */ new Set(), allocatedKeys = [];
  function check(node3) {
    if (node3 === null)
      throw new FilterSourceError("NullFilterNode", "filter", "A filter node cannot be null.");
    if (node3.Key === null || node3.Key === "") {
      const key3 = newGuidString?.() ?? fixedKeys[allocatedKeys.length];
      requireValue(typeof key3 === "string", "FixedKeysExhausted", "fixedKeys");
      node3.Key = key3;
      allocatedKeys.push(key3);
    }
    const key2 = tryParseGuid === void 0 ? parseNativeGuid(node3.Key) : tryParseGuid(node3.Key);
    if (key2 === null)
      throw new FilterSourceError("InvalidFilterKey", "filter.key", "Existing Filter keys must be unique UUIDs.");
    if (keys.has(key2))
      throw new FilterSourceError("DuplicateFilterKey", "filter.key", "Existing Filter keys must be unique UUIDs.");
    keys.add(key2);
  }
  for (const node3 of nodes2) {
    check(node3);
    for (const child2 of node3.Conditions ?? [])
      check(child2);
  }
  return { nodes: nodes2, json: codec?.WriteNodes(nodes2) ?? writeNativeFilterNodesJson(nodes2), allocatedKeys };
}

// dist/core/domains/list/native-filter-date.js
var pointerParts = (pointer2) => pointer2.slice(1).split("/").map((part3) => part3.replaceAll("~1", "/").replaceAll("~0", "~"));
function resolveElement(root2, parts2) {
  let value3 = root2;
  for (const part3 of parts2)
    value3 = value3?.valueKind === "Array" ? [...value3.enumerateArray()][Number(part3)] : value3?.valueKind === "Object" ? value3.tryGetProperty(part3) : void 0;
  return value3;
}
function rawFilterRights(layout2, parts2) {
  const rights = /* @__PURE__ */ new Map();
  const visit3 = (nodes2) => {
    for (const node3 of nodes2.enumerateArray()) {
      const conditions = node3.tryGetProperty("conditions");
      if (conditions?.valueKind === "Array")
        visit3(conditions);
      const key2 = node3.tryGetProperty("key"), right = node3.tryGetProperty("right");
      if (key2?.valueKind === "String" && (right?.valueKind === "Number" || right?.valueKind === "String"))
        rights.set(key2.getString(), right.clone());
    }
  };
  const filter2 = resolveElement(layout2, parts2);
  if (filter2?.valueKind === "Array")
    visit3(filter2);
  return rights;
}
function normalizeNativeViewFilterCurrent(layoutText, pointer2 = "/filter", fixedKeys = []) {
  const document = new NativeJsonDocument(layoutText);
  try {
    return normalizeNativeFilterCurrentElement(resolveElement(document.rootElement, pointerParts(pointer2)) ?? new NativeJsonElement("null"), fixedKeys);
  } finally {
    document.dispose();
  }
}
function retainedRight(rights, node3) {
  const prior = typeof node3.key === "string" ? rights.get(node3.key) : void 0;
  if (!prior || typeof node3.right !== "number" && typeof node3.right !== "string")
    return void 0;
  const current = new NativeJsonDocument(canonicalJson(node3.right));
  try {
    return nativeJsonNodeDeepEquals(prior, current.rootElement) ? prior : void 0;
  } finally {
    current.dispose();
  }
}
function validateNativeFilterCurrentSerialization(layoutText, pointer2 = "/filter") {
  const document = new NativeJsonDocument(layoutText);
  try {
    const filter2 = resolveElement(document.rootElement, pointerParts(pointer2));
    if (filter2 && filter2.valueKind !== "Null")
      writeNativeFilterNodesJson(readNativeFilterNodesJson(filter2.getRawText()) ?? []);
  } finally {
    document.dispose();
  }
}
function withNativeFilterDateSource(environment, layoutText, pointer2 = "/filter") {
  if (!environment)
    return void 0;
  const document = new NativeJsonDocument(layoutText);
  try {
    const rights = rawFilterRights(document.rootElement, pointerParts(pointer2));
    return { ...environment, resolveRawRight: (node3) => {
      const retained = retainedRight(rights, node3);
      return retained?.valueKind === "String" ? retained.getString() : retained?.getRawText();
    } };
  } finally {
    document.dispose();
  }
}
function encodeNativeViewFilterDateRights(layoutText, nextLayout, pointer2 = "/filter", rightReplacements = /* @__PURE__ */ new Set(), normalizedCurrentJson) {
  const document = new NativeJsonDocument(layoutText), nextDocument = new NativeJsonDocument(canonicalJson(nextLayout)), normalizedDocument = normalizedCurrentJson === void 0 ? void 0 : new NativeJsonDocument(normalizedCurrentJson);
  try {
    const parts2 = pointerParts(pointer2), rights = rawFilterRights(document.rootElement, parts2);
    const priorNodes = /* @__PURE__ */ new Map();
    const retainNodes = (nodes2) => {
      for (const node3 of nodes2.enumerateArray()) {
        const key2 = node3.tryGetProperty("key");
        if (key2?.valueKind === "String")
          priorNodes.set(key2.getString(), node3);
        const children3 = node3.tryGetProperty("conditions");
        if (children3?.valueKind === "Array")
          retainNodes(children3);
      }
    };
    if (normalizedDocument)
      retainNodes(normalizedDocument.rootElement);
    const nextFilter = resolveElement(nextDocument.rootElement, parts2);
    const encodeNode = (element18) => {
      const result3 = nativeNodeObject(cloneNativeJsonNode(element18));
      const key2 = element18.tryGetProperty("key"), right = element18.tryGetProperty("right");
      const priorNode = key2?.valueKind === "String" ? priorNodes.get(key2.getString()) : void 0;
      if (priorNode)
        for (const property7 of priorNode.enumerateObject()) {
          if (["key", "pre", "left", "op", "right", "showCus", "conditions"].includes(property7.name))
            continue;
          result3.set(property7.name, property7.value.clone());
        }
      const prior = key2?.valueKind === "String" && !rightReplacements.has(key2.getString()) ? priorNode?.tryGetProperty("right") ?? rights.get(key2.getString()) : void 0;
      if (prior && right?.valueKind === "Number" && nativeJsonNodeDeepEquals(prior, right))
        result3.set("right", prior.clone());
      else if (prior && right && priorNode && prior.valueKind === right.valueKind && prior.valueKind !== "Number" && (prior.valueKind !== "String" || prior.getString() === right.getString()))
        result3.set("right", prior.clone());
      const children3 = element18.tryGetProperty("conditions");
      if (children3?.valueKind === "Array")
        result3.set("conditions", [...children3.enumerateArray()].map(encodeNode));
      return result3;
    };
    const replacement = [...nextFilter.enumerateArray()].map(encodeNode);
    const replace = (node3, depth) => {
      if (depth === parts2.length)
        return replacement;
      const key2 = parts2[depth];
      if (Array.isArray(node3) || node3 instanceof NativeJsonElement && node3.valueKind === "Array") {
        const values4 = Array.isArray(node3) ? node3.map(cloneNativeJsonNode) : [...node3.enumerateArray()].map(cloneNativeJsonNode);
        values4[Number(key2)] = replace(values4[Number(key2)] ?? null, depth + 1);
        return values4;
      }
      const values3 = nativeNodeObject(cloneNativeJsonNode(node3)) ?? /* @__PURE__ */ new Map();
      values3.set(key2, replace(values3.get(key2) ?? null, depth + 1));
      return values3;
    };
    return writeNativeJsonNode(replace(document.rootElement, 0));
  } finally {
    document.dispose();
    nextDocument.dispose();
    normalizedDocument?.dispose();
  }
}

// dist/core/domains/list/layout-contract.js
var obj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var str3 = (v) => typeof v === "string" && v.trim().length > 0;
var integer4 = (v) => Number.isInteger(v) && Number(v) >= -2147483648 && Number(v) <= 2147483647;
var LAYOUT_CONTRACTS = {
  0: { ...NATIVE_LAYOUT_SOURCES[0], view: ["layout", "sort", "query", "filter", "rowColor"], ext: ["Url"], requiredView: ["layout"], requiredExt: ["Url"] },
  999: { ...NATIVE_LAYOUT_SOURCES[999], view: ["layout", "sort", "query", "filter", "rowColor"], ext: ["Url", "TitleField", "CoverField"], requiredView: [], requiredExt: ["Url"] },
  104: { ...NATIVE_LAYOUT_SOURCES[104], view: ["layout", "sort", "query", "filter", "rowColor"], ext: ["Url", "TitleField", "CoverField", "CategoryField", "IncludeUncategorized"], requiredView: [], requiredExt: ["Url", "TitleField", "CategoryField"] },
  100: { ...NATIVE_LAYOUT_SOURCES[100], view: ["Scope", "Columns", "DefaultColor", "ColorClass", "Hidden", "ColorClassSetting", "ExternalSetting", "query", "Filter", "Workcalendar", "Attr_IsViewDetail"], ext: ["Url"], requiredView: ["Scope", "Columns"], requiredExt: ["Url"] },
  102: { ...NATIVE_LAYOUT_SOURCES[102], view: ["Scope", "Columns", "DefaultColor", "ColorClass", "ColorClassSetting", "query", "Filter"], ext: ["Url"], requiredView: ["Scope", "Columns"], requiredExt: ["Url"] },
  998: { ...NATIVE_LAYOUT_SOURCES[998], view: ["Columns", "Records", "TitleField", "ImageField", "ImageSetting", "SummaryField", "SummaryLength", "OtherField", "OtherFieldSplit", "Sort", "query", "Filter", "rowColor"], ext: ["Url"], requiredView: ["Columns", "Records", "TitleField"], requiredExt: ["Url"] },
  105: { ...NATIVE_LAYOUT_SOURCES[105], view: ["TaskNameField", "StartDateField", "EndDateField", "GroupByField", "Scope", "Sort", "query", "Filter", "rowColor"], ext: ["Url"], requiredView: ["Scope", "TaskNameField", "StartDateField", "EndDateField"], requiredExt: ["Url"] }
};
function supportedLayoutTypes(listType) {
  return nativeLayoutTypes(listType);
}
function layoutResources(type3) {
  return nativeLayoutResources(type3);
}
function validateLayoutDefinition(layout2, listType) {
  const fail12 = (message2) => {
    throw new ProtocolError("InvalidLayoutDefinition", message2);
  };
  if (!str3(layout2.LayoutID))
    fail12("layouts[].LayoutID is required.");
  if (!obj(layout2.LayoutView))
    fail12("layouts[].LayoutView must be a JSON object.");
  const view3 = layout2.LayoutView;
  if (listType === 128) {
    if (layout2.Type !== 0)
      fail12("PortalUser requires a native Type 0 view.");
    return;
  }
  if (!obj(layout2.Ext1) || !str3(layout2.Ext1.Url))
    fail12("layouts[].Ext1.Url is required.");
  if (layout2.IsDefault && layout2.IsItemPerm)
    fail12("The default layout must be available to all users: IsDefault=true requires IsItemPerm=false.");
  const read7 = layout2.Read ?? [];
  if (!Array.isArray(read7))
    fail12("layouts[].Read must be an array.");
  if (!layout2.IsItemPerm && read7.length)
    fail12("layouts[].Read must be empty when IsItemPerm is false.");
  for (const p of read7)
    if (!obj(p) || !str3(p.ID) || !integer4(p.Type) || p.Type < 1 || p.Type > 3)
      fail12("layouts[].Read entries require ID and numeric Type 1 (user), 2 (organization), or 3 (user group).");
  if (!supportedLayoutTypes(listType).includes(layout2.Type))
    fail12(`Layout Type '${layout2.Type}' is not supported by Data List Type '${listType}'.`);
  const required12 = layout2.Type === 100 || layout2.Type === 102 ? ["Columns", "Scope"] : layout2.Type === 998 ? ["Columns"] : layout2.Type === 105 ? ["Scope"] : [];
  for (const p of required12)
    if (view3[p] === void 0 || view3[p] === null)
      fail12(`layouts[].LayoutView.${p} is required for Type '${layout2.Type}'.`);
}
function validateAllLayouts(layouts, listType, requireExactlyOneDefault = true) {
  if (!layouts.length)
    throw new ProtocolError("InvalidLayoutDefinition", "A Data List must contain at least one layout.");
  layouts.forEach((v) => validateLayoutDefinition(v, listType));
  if (listType === 128) {
    if (layouts.length !== 1)
      throw new ProtocolError("InvalidLayoutDefinition", "PortalUser requires exactly one native view.");
    return;
  }
  const urls = layouts.map((v) => v.Ext1.Url).map((v) => v.trim().toLowerCase());
  if (new Set(urls).size !== urls.length)
    throw new ProtocolError("InvalidLayoutDefinition", "views[].Ext1.Url must be unique across the current Data List views.");
  const count5 = layouts.filter((v) => v.IsDefault).length;
  if (requireExactlyOneDefault && count5 !== 1)
    throw new ProtocolError("InvalidLayoutDefinition", `A Data List must have exactly one default layout, but found ${count5}.`);
}
var hex = (v) => typeof v === "string" && /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v);
function calendarColor(value3, path) {
  if (!obj(value3))
    return `${path} must be an object containing background and color hex values for Calendar Type 100.`;
  if (!hex(value3.background) || !hex(value3.color))
    return `${path} must contain background and color hexadecimal CSS values for Calendar Type 100.`;
  if (String(value3.background).toLowerCase() === String(value3.color).toLowerCase())
    return `${path}.background and ${path}.color must not be the same for Calendar Type 100.`;
}
function layoutSettingError(type3, view3) {
  if (type3 === 998 && Object.hasOwn(view3, "OtherField") && (!Array.isArray(view3.OtherField) || view3.OtherField.some((v) => !["CreatedBy", "Created", "Modified", "ModifiedBy"].includes(String(v)))))
    return "LayoutView.OtherField must contain only CreatedBy, Created, Modified, or ModifiedBy for News Type 998.";
  const props = type3 === 100 ? ["StartTime", "EndTime", "Title", "Description"] : ["DateTime", "SubTitle", "Title", "Description"];
  const required12 = type3 === 100 ? ["StartTime", "EndTime", "Title"] : ["DateTime", "Title"];
  if ((type3 === 100 || type3 === 102) && Object.hasOwn(view3, "Columns")) {
    if (!obj(view3.Columns))
      return `LayoutView.Columns must be an object for Type ${type3}.`;
    for (const [key2, value3] of Object.entries(view3.Columns)) {
      if (!props.includes(key2))
        return `LayoutView.Columns.${key2} is not valid for Type ${type3}.`;
      if (!str3(value3))
        return `LayoutView.Columns.${key2} must be a non-empty string for Type ${type3}.`;
    }
    for (const key2 of required12)
      if (!Object.hasOwn(view3.Columns, key2))
        return `LayoutView.Columns.${key2} is required for Type ${type3}.`;
  }
  if ((type3 === 100 || type3 === 102) && Object.hasOwn(view3, "Scope")) {
    if (!integer4(view3.Scope))
      return `LayoutView.Scope must be an integer for Type ${type3}.`;
    const values3 = type3 === 100 ? [2, 4, 8] : [1, 2];
    if (!values3.includes(view3.Scope))
      return `LayoutView.Scope must be one of ${values3.join(", ")} for Type ${type3}.`;
  }
  if (type3 === 998 && Object.hasOwn(view3, "Columns") && !integer4(view3.Columns))
    return "LayoutView.Columns must be an integer for Type 998.";
  if (type3 === 105 && Object.hasOwn(view3, "Scope")) {
    if (!str3(view3.Scope))
      return "LayoutView.Scope must be a non-empty string for Type 105.";
    if (!["month", "quarter", "weeks", "year"].includes(view3.Scope))
      return "LayoutView.Scope must be one of month, quarter, weeks, year for Type 105.";
  }
  if (Array.isArray(view3.layout)) {
    const used = /* @__PURE__ */ new Map();
    for (const c of view3.layout) {
      if (!obj(c) || !Object.hasOwn(c, "Mobile"))
        continue;
      if (!integer4(c.Mobile) || c.Mobile < 0 || c.Mobile > 5)
        return "LayoutView.layout[].Mobile must be an integer from 0 through 5.";
      if (type3 !== 0 && c.Mobile !== 0)
        return "LayoutView.layout[].Mobile is supported only for List Type 0 and must be 0 for other layout Types.";
      if (c.Mobile === 0)
        continue;
      const name = typeof c.FieldName === "string" ? c.FieldName : "<unknown>";
      if (used.has(c.Mobile))
        return `LayoutView.layout[].Mobile position ${c.Mobile} is assigned to both '${used.get(c.Mobile)}' and '${name}'.`;
      used.set(c.Mobile, name);
    }
  }
  if (Object.hasOwn(view3, "rowColor")) {
    if (!Array.isArray(view3.rowColor))
      return "LayoutView.rowColor must be an array.";
    const ids = /* @__PURE__ */ new Set();
    for (const c of view3.rowColor) {
      if (!obj(c))
        return "LayoutView.rowColor entries must be objects.";
      if (typeof c.c !== "string" || !/^#[0-9a-f]{6}$/i.test(c.c))
        return "LayoutView.rowColor[].c must use #RRGGBB format.";
      let id11;
      try {
        id11 = filterKey(c.id);
      } catch {
        return "LayoutView.rowColor[].id must be a unique UUID.";
      }
      if (ids.has(id11))
        return "LayoutView.rowColor[].id must be a unique UUID.";
      ids.add(id11);
      if (!Array.isArray(c.r) || !c.r.length)
        return "LayoutView.rowColor[].r must be a non-empty array.";
      for (const r of c.r)
        if (!obj(r) || !str3(r.FieldName) || !integer4(r.Compare))
          return "LayoutView.rowColor[].r[] requires FieldName and integer Compare.";
    }
  }
  if (type3 !== 100)
    return;
  if (Object.hasOwn(view3, "DefaultColor")) {
    const error2 = calendarColor(view3.DefaultColor, "LayoutView.DefaultColor");
    if (error2)
      return error2;
  }
  if (Object.hasOwn(view3, "ColorClassSetting")) {
    if (!Array.isArray(view3.ColorClassSetting))
      return "LayoutView.ColorClassSetting must be an array for Calendar Type 100.";
    for (const mapping2 of view3.ColorClassSetting) {
      if (!obj(mapping2))
        return "LayoutView.ColorClassSetting entries must be objects for Calendar Type 100.";
      if (!Object.hasOwn(mapping2, "Color"))
        return "LayoutView.ColorClassSetting.Color is required for Calendar Type 100.";
      const error2 = calendarColor(mapping2.Color, "LayoutView.ColorClassSetting.Color");
      if (error2)
        return error2;
    }
  }
  if (!Object.hasOwn(view3, "ExternalSetting"))
    return;
  if (!Array.isArray(view3.ExternalSetting))
    return "LayoutView.ExternalSetting must be an array for Calendar Type 100.";
  for (const source3 of view3.ExternalSetting) {
    if (!obj(source3))
      return "LayoutView.ExternalSetting entries must be objects for Calendar Type 100.";
    if (["Begin", "End", "Title"].some((k) => Object.hasOwn(source3, k)))
      return "External Calendar field mappings must be in ExternalSetting.Columns using StartTime, EndTime, and Title; Begin, End, and Title are not valid source properties.";
    if (!obj(source3.Columns))
      return "LayoutView.ExternalSetting.Columns must be an object for Calendar Type 100.";
    if (typeof source3.AppID !== "number")
      return "LayoutView.ExternalSetting.AppID is required for Calendar Type 100.";
    if (!str3(source3.ListID))
      return "LayoutView.ExternalSetting.ListID is required for Calendar Type 100.";
    for (const key2 of ["StartTime", "EndTime", "Title"])
      if (!str3(source3.Columns[key2]))
        return `LayoutView.ExternalSetting.Columns.${key2} is required for Calendar Type 100.`;
    if (Object.hasOwn(source3, "View") && (!integer4(source3.View) || ![1, 2].includes(source3.View)))
      return "LayoutView.ExternalSetting.View must be 1 or 2 for Calendar Type 100.";
    if (Object.hasOwn(source3, "DefaultColor")) {
      const error2 = calendarColor(source3.DefaultColor, "LayoutView.ExternalSetting.DefaultColor");
      if (error2)
        return error2;
    }
  }
}

// dist/core/domains/list/filter-target.js
var isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var own = (v, key2) => Object.hasOwn(v, key2) ? v[key2] : void 0;
var at3 = (v, keys) => {
  for (const k of keys) {
    if (!isObj(v))
      return;
    v = own(v, k);
  }
  return v;
};
function resolveDataFilterTarget(definition2, pointer2) {
  const { root: root2, parent: current, property: property7, ancestors: candidates2, current: value3 } = resolveJsonProperty(definition2, pointer2, "Filter", "InvalidFilterPointer");
  const reversed = [...candidates2].reverse(), owner = reversed.find((o) => ["attrs", "properties", "exts", "Rules"].some((k) => isObj(o[k])) || Object.hasOwn(o, "LayoutView")) ?? reversed.find((o) => ["type", "Type"].some((k) => own(o, k) != null && !isObj(own(o, k)) && !Array.isArray(own(o, k))) || isObj(o.stencil) || Object.hasOwn(o, "LayoutView")) ?? (isObj(root2) ? root2 : current);
  const type3 = String(at3(owner, ["stencil", "id"]) ?? (typeof owner.type === "string" ? owner.type : void 0) ?? (owner.Type === "lookup" && owner.Rules === current ? "lookup" : void 0) ?? (Object.hasOwn(owner, "LayoutView") ? "list-layout" : "filter"));
  const list8 = at3(current, ["ListID"]) ?? at3(owner, ["attrs", "data", "list", "ListID"]) ?? at3(owner, ["attrs", "listid"]) ?? at3(owner, ["attrs", "querydata_list", "ListID"]) ?? at3(owner, ["attrs", "list", "ListID"]) ?? at3(owner, ["properties", "listid"]) ?? at3(owner, ["exts", "attr", "ListID"]) ?? at3(owner, ["exts", "ListID"]) ?? at3(owner, ["Rules", "listid"]);
  return { root: root2, parent: current, property: property7, owner, type: type3, ...typeof list8 === "string" ? { listId: list8 } : {}, current: value3 };
}
function discoverDataFilterPaths(definition2, readSchema) {
  const paths3 = /* @__PURE__ */ new Set(), escape6 = (s) => s.replace(/~/g, "~0").replace(/\//g, "~1");
  const discover = (value3, properties3, path) => {
    for (const [key2, raw3] of Object.entries(properties3)) {
      if (!isObj(raw3))
        continue;
      const p = path + "/" + escape6(key2);
      let d = raw3;
      if (d.isDataFilter === true) {
        paths3.add(p);
        continue;
      }
      if (typeof d.description === "string" && d.description.trimStart().startsWith("{"))
        d = object(JSON.parse(d.description), "declaration");
      if (isObj(value3[key2]) && isObj(d.properties))
        discover(value3[key2], d.properties, p);
      else if (Array.isArray(value3[key2]) && isObj(d.items) && isObj(d.items.properties))
        value3[key2].forEach((v, i) => {
          if (isObj(v))
            discover(v, d.items.properties, p + "/" + i);
        });
    }
  };
  const walk3 = (v, path) => {
    if (isObj(v)) {
      const stencil3 = at3(v, ["stencil", "id"]), type3 = typeof v.type === "string" ? v.type : void 0, fieldType2 = typeof v.Type === "string" ? v.Type : void 0;
      const layoutOwner = stencil3 !== "QueryData" && stencil3 !== "ContentList" && type3 !== "querydata" && type3 !== "setdatalist" && fieldType2 !== "lookup" && Object.hasOwn(v, "LayoutView");
      if (layoutOwner && (!Number.isInteger(v.Type) || !Object.hasOwn(LAYOUT_CONTRACTS, String(v.Type))))
        throw new ProtocolError("InvalidLayoutType", "Layout Type must be a supported integer before resolving a layout Schema path.");
      const schemaPath2 = stencil3 === "QueryData" || stencil3 === "ContentList" ? `schemas/workflow/node/${stencil3}/schema.json` : type3 === "querydata" || type3 === "setdatalist" ? `schemas/action/step/${type3}/schema.json` : fieldType2 === "lookup" ? "schemas/datalist/field/lookup/schema.json" : Object.hasOwn(v, "LayoutView") ? layoutResources(Number(v.Type)).schema : type3 !== void 0 && /^[A-Za-z0-9-]*$/.test(type3) ? `schemas/control/${type3}/schema.json` : void 0;
      if (schemaPath2) {
        const schema4 = readSchema(schemaPath2);
        if (isObj(schema4) && isObj(schema4.configurations))
          discover(v, schema4.configurations, path);
      }
      for (const [key2, child2] of Object.entries(v))
        walk3(child2, path + "/" + escape6(key2));
    } else if (Array.isArray(v))
      v.forEach((child2, i) => walk3(child2, path + "/" + i));
  };
  walk3(definition2, "");
  return [...paths3];
}
function resolveDefaultDataFilterTarget(definition2, readSchema) {
  const paths3 = discoverDataFilterPaths(definition2, readSchema);
  if (paths3.length !== 1)
    throw new ProtocolError("AmbiguousFilterTarget", paths3.length === 0 ? "No Schema property marked isDataFilter=true is available; supply an explicit path." : "Multiple Data Filter properties are available; supply an explicit path: " + paths3.sort().join(", "));
  return resolveDataFilterTarget(definition2, paths3[0]);
}

// dist/core/domains/list/view.js
function prepareListViewColumns(target6, baseline, fields2, input2, resources3) {
  assertJson(input2);
  exact(input2, ["columns"], [], "columns");
  if (target6.listType === 16)
    requireFixedResource(resources3, DOCUMENT_SAMPLE_PATH, "Sample");
  requireValue((target6.listType === 1 || target6.listType === 16) && baseline.LayoutID === target6.objectId && baseline.Type === 0 && baseline.IsDefault === true && fields2.listId === target6.listId && fields2.definitionProof === "HardValidatedFixedRequest" && Array.isArray(fields2.fields), "ListViewOutsideScope", "baseline/fields");
  requireValue(Array.isArray(input2.columns) && input2.columns.length > 0, "NoViewColumnsRequested", "columns");
  const definition2 = structuredClone(baseline), layout2 = object(definition2.LayoutView, "LayoutView");
  requireValue(Array.isArray(layout2.layout), "IncompleteViewColumns", "LayoutView/layout");
  const existing = layout2.layout.map((v) => object(v, "column")), names3 = new Set(existing.map((v) => text(v.FieldName, "FieldName")));
  const orders = existing.map((v) => {
    requireValue(Number.isSafeInteger(v.Order) && Number(v.Order) >= 0, "UnknownColumnOrder", "Order");
    return Number(v.Order);
  });
  const ids = new Set(existing.map((v) => String(v.FieldID))), selected = /* @__PURE__ */ new Set();
  const mobile = new Set(existing.map((v) => v.Mobile).filter((v) => typeof v === "number" && v > 0));
  let order = Math.max(0, ...orders);
  const columns = input2.columns.map((choice) => {
    exact(choice, ["fieldId", "show", "mobile"], [], "column");
    int64(choice.fieldId);
    const matches7 = fields2.fields.filter((f2) => f2.field.FieldID === choice.fieldId);
    requireValue(matches7.length === 1 && !selected.has(choice.fieldId), "MissingOrAmbiguousConfirmedField", "column");
    selected.add(choice.fieldId);
    const confirmed = matches7[0], f = confirmed.field;
    requireValue(isFieldWriteAcknowledgement(confirmed.proof) && confirmed.definitionProof === "HardValidatedFixedRequest" && confirmed.runId.length > 0 && confirmed.actionRef.length > 0 && f.ListID === target6.listId, "UnconfirmedViewField", "field");
    requireValue(!ids.has(f.FieldID) && !names3.has(f.FieldName), "ViewColumnAlreadyExists", "column");
    requireValue(typeof choice.show === "boolean" && Number.isInteger(choice.mobile) && choice.mobile >= 0 && choice.mobile <= 5 && (choice.mobile === 0 || !mobile.has(choice.mobile)), "InvalidColumnSetting", "column");
    if (choice.mobile)
      mobile.add(choice.mobile);
    requireValue(Number.isSafeInteger(++order), "UnknownColumnOrder", "Order");
    return buildViewColumn({ fieldId: f.FieldID, displayName: f.DisplayName, fieldName: f.FieldName, type: f.Type, rules: f.Rules }, choice.show, order, choice.mobile);
  });
  layout2.layout = [...layout2.layout, ...columns];
  return deepFreeze(candidate({
    objectKind: "View",
    operation: "Update",
    target: target6,
    baseline,
    definition: definition2,
    changedPaths: ["/LayoutView/layout"],
    references: input2.columns.map((c) => ({ id: c.fieldId, kind: "Field", ownerId: target6.listId })),
    resources: resources3
  }));
}
function checkViewPrepareInput(input2) {
  assertJson(input2);
  exact(input2, ["target", "baseline", "baselineEvidence", "fields", "plan", "mode", "approvedPaths", "fixedKeys"], [], "input");
  exact(input2.target, ["applicationId", "listId", "objectId", "listType"], [], "target");
  int64(input2.target.applicationId);
  int64(input2.target.listId);
  int64(input2.target.objectId);
  requireValue(supportedLayoutTypes(input2.target.listType).includes(input2.baseline.Type), "UnsupportedViewType", "Type");
  requireValue(Array.isArray(input2.approvedPaths) && input2.approvedPaths.length === 1 && input2.approvedPaths[0].startsWith("/LayoutView/"), "ChangeOutsideScope", "approvedPaths");
  const filterTarget = resolveDataFilterTarget(input2.baseline, input2.approvedPaths[0]);
  requireValue(["auto", "create", "modify", "replace", "append", "delete"].includes(input2.mode), "InvalidFilterMode", "mode");
  requireValue(Array.isArray(input2.fixedKeys), "InvalidFixedKeys", "fixedKeys");
  const fixedIds = input2.fixedKeys.map(filterKey);
  requireValue(new Set(fixedIds).size === fixedIds.length, "DuplicateFilterKey", "fixedKeys");
  exact(input2.baselineEvidence, ["source", "contentHash", "complete"], [], "baselineEvidence");
  requireValue(["HostRead", "McpRead"].includes(input2.baselineEvidence.source) && input2.baselineEvidence.complete === true, "UntrustedBaseline", "baselineEvidence");
  exact(input2.fields, ["listId", "values"], [], "fields");
  requireValue(input2.fields.listId === (filterTarget.listId ?? input2.target.listId) && Array.isArray(input2.fields.values), "FieldSourceMismatch", "fields");
  const names3 = /* @__PURE__ */ new Set();
  for (const field3 of input2.fields.values) {
    exact(field3, ["fieldName", "type", "rules"], ["metadata"], "field");
    text(field3.fieldName, "fieldName");
    text(field3.type, "type");
    requireValue(!names3.has(field3.fieldName), "AmbiguousField", "fields");
    names3.add(field3.fieldName);
    if (field3.metadata) {
      exact(field3.metadata, ["listId", "source", "categoryId", "items"], [], "metadata");
      requireValue(field3.metadata.listId === input2.fields.listId && Array.isArray(field3.metadata.items), "MetadataSourceMismatch", "metadata");
      text(field3.metadata.source, "source");
      text(field3.metadata.categoryId, "categoryId");
      const ids = /* @__PURE__ */ new Set();
      for (const item3 of field3.metadata.items) {
        exact(item3, ["id", "name"], ["code"], "metadata.item");
        text(item3.id, "id");
        text(item3.name, "name");
        requireValue(!ids.has(item3.id) && (item3.code === void 0 || item3.code === null || typeof item3.code === "string"), "InvalidMetadataOptions", "metadata.items");
        ids.add(item3.id);
      }
    }
  }
}
function buildViewFilter(input2, rightReplacements, baselineLayoutView) {
  const target6 = resolveDataFilterTarget(input2.baseline, input2.approvedPaths[0]);
  let normalized, current = target6.current;
  const changed3 = mutateFilter(current, input2.plan, input2.mode, input2.fields.values, input2.fixedKeys, rightReplacements, void 0, baselineLayoutView === void 0 ? void 0 : () => {
    normalized = normalizeNativeViewFilterCurrent(baselineLayoutView, input2.approvedPaths[0].slice("/LayoutView".length), input2.fixedKeys);
    current = JSON.parse(normalized.json);
    return { nodes: current, allocatedKeys: normalized.allocatedKeys };
  });
  resolveFilterMetadata(changed3.nodes, current, input2.fields.values);
  Object.defineProperty(target6.parent, target6.property, { value: changed3.nodes, writable: true, enumerable: true, configurable: true });
  return {
    definition: target6.root,
    allocatedKeys: changed3.allocatedKeys,
    ...normalized === void 0 ? {} : { normalizedCurrentJson: normalized.json }
  };
}
function validateViewFilter(input2, definition2, validator3, dateEnvironment) {
  return validateViewDefinitionFilter(input2.target, input2.fields.values, definition2, validator3, input2.approvedPaths[0], dateEnvironment);
}
function validateViewDefinitionFilter(target6, fields2, definition2, validator3, path = "/LayoutView/filter", dateEnvironment) {
  requireValue(int64(definition2.LayoutID) === target6.objectId, "IdentityMismatch", "LayoutID");
  object(definition2.LayoutView, "LayoutView");
  const ext = object(definition2.Ext1, "Ext1");
  requireValue(typeof ext.Url === "string" && ext.Url.trim(), "MissingViewUrl", "Ext1/Url");
  requireValue(typeof definition2.Title === "string" && typeof definition2.IsDefault === "boolean" && typeof definition2.IsItemPerm === "boolean", "InvalidViewShape", "View");
  requireValue(!definition2.IsDefault || !definition2.IsItemPerm, "DefaultViewPermission", "IsItemPerm");
  const read7 = definition2.Read ?? [];
  requireValue(Array.isArray(read7) && (definition2.IsItemPerm || read7.length === 0), "InvalidViewRead", "Read");
  for (const item3 of read7) {
    const principal3 = object(item3, "Read");
    requireValue(typeof principal3.ID === "string" && principal3.ID.trim() && Number.isInteger(principal3.Type) && Number(principal3.Type) >= 1 && Number(principal3.Type) <= 3, "InvalidViewPrincipal", "Read");
  }
  validateLayoutDefinition(definition2, target6.listType);
  const filter2 = resolveDataFilterTarget(definition2, path).current;
  const schemaProjection = structuredClone(filter2);
  const projectionIgnored = [];
  if (Array.isArray(schemaProjection))
    schemaProjection.forEach((node3, i) => {
      const project3 = (value3, path2, isGroup3) => {
        object(value3, path2);
        for (const key2 of isGroup3 ? ["left", "op", "showCus"] : ["showCus"])
          if (value3[key2] === null) {
            delete value3[key2];
            projectionIgnored.push(path2 + "/" + key2);
          }
      };
      object(node3, "filter");
      const isGroup2 = Array.isArray(node3.conditions) && node3.conditions.length > 0;
      project3(node3, path + "/" + i, isGroup2);
      if (isGroup2)
        node3.conditions.forEach((child2, j) => project3(child2, `${path}/${i}/conditions/${j}`, false));
    });
  try {
    validator3.validate(schemaProjection);
  } catch (error2) {
    if (error2 instanceof ProtocolError)
      throw new FilterSourceError(error2.code, error2.path, "Data Filter output failed structural Schema validation.");
    throw error2;
  }
  validateFilterDomain(filter2, fields2, dateEnvironment, true);
  return projectionIgnored;
}
function finishViewFilter(input2, built, resources3, projectionIgnored = []) {
  const diffPaths = diffViewPaths(input2.baseline, built.definition);
  const path = input2.approvedPaths[0];
  requireValue(diffPaths.every((p) => p === path || p.startsWith(path + "/") || path.startsWith(p + "/")), "ChangeOutsideScope", "diff");
  const result3 = candidate({
    objectKind: "View",
    operation: "Update",
    target: input2.target,
    definition: built.definition,
    baseline: input2.baseline,
    changedPaths: [path],
    references: [],
    resources: resources3
  });
  return {
    candidate: { ...result3, baselineEvidence: structuredClone(input2.baselineEvidence) },
    diffPaths,
    allocatedKeys: built.allocatedKeys,
    projectionIgnored: [...projectionIgnored, ...Object.keys(object(input2.baseline.LayoutView, "LayoutView")).map((k) => "/LayoutView/" + k.replace(/~/g, "~0").replace(/\//g, "~1")).filter((p) => p !== path && !path.startsWith(p + "/"))],
    payloadRemoved: diffPaths.filter((path2) => {
      const at6 = (root2) => path2.slice(1).split("/").reduce((v, key2) => v !== null && typeof v === "object" ? v[key2.replace(/~1/g, "/").replace(/~0/g, "~")] : void 0, root2);
      return at6(input2.baseline) !== void 0 && at6(built.definition) === void 0;
    })
  };
}

// dist/core/domains/list/view-query-changes.js
var queryChangesProperty = "queryChanges";
function applyViewQueryChanges(changes, existing, listType, fields2, resolve3, create, readName, copy, invalid50) {
  if (changes !== null && (typeof changes !== "object" || Array.isArray(changes)))
    return invalid50("queryChanges must be an object.");
  const request = changes ?? {};
  if (Object.keys(request).some((key2) => key2 !== "add" && key2 !== "remove"))
    return invalid50("queryChanges permits only add and remove.");
  const names3 = (value3) => {
    if (value3 == null)
      return [];
    if (!Array.isArray(value3))
      return invalid50("queryChanges add and remove must be arrays.");
    return value3.map((name) => typeof name === "string" && !isBuilderWhitespace(name) ? name : invalid50("queryChanges requires nonempty field names."));
  };
  const add = names3(request.add), remove2 = names3(request.remove);
  if (add.length + remove2.length === 0)
    return invalid50("queryChanges requires at least one field in add or remove.");
  const additions = add.map(resolve3), removals = new Set(remove2.map((name) => resolve3(name).FieldName));
  if (additions.some((field3) => removals.has(field3.FieldName)))
    return invalid50("A query field cannot be added and removed in the same change.");
  const common = ["ListDataID", "CreatedBy", "ModifiedBy", "Created", "Modified"];
  const defaults2 = listType === 1 || listType === 16 ? ["Title", ...common] : listType === 128 ? ["Name_CN", "SPAccount", "Email", "LastLoginTime", ...common] : [];
  const query = existing ?? defaults2.flatMap((name) => {
    const field3 = fields2.find((candidate2) => candidate2.FieldName === name);
    return field3 ? [create(field3)] : [];
  });
  const result3 = [], retained = /* @__PURE__ */ new Set();
  for (const entry of query) {
    const name = readName(entry);
    if (typeof name !== "string" || isBuilderWhitespace(name))
      return invalid50("Existing query entries must have a FieldName.");
    if (removals.has(name) || retained.has(name))
      continue;
    retained.add(name);
    result3.push(copy(entry));
  }
  for (const field3 of additions) {
    if (retained.has(field3.FieldName))
      continue;
    retained.add(field3.FieldName);
    result3.push(create(field3));
  }
  return result3;
}

// dist/core/domains/list/layout-configure.js
var object10 = (value3, path) => object(value3, path);
var isObj2 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var present3 = (v) => typeof v === "string" && v.trim().length > 0;
var fail3 = (message2) => {
  throw new ProtocolError("LayoutConfigureRejected", message2);
};
function single(values3, message2) {
  if (values3.length > 1)
    throw new ProtocolError("InvalidOperationException", "Sequence contains more than one matching element");
  if (!values3.length)
    fail3(message2);
  return values3[0];
}
function requiredSingle(values3) {
  if (!values3.length)
    throw new ProtocolError("InvalidOperationException", "Sequence contains no matching element");
  return single(values3, "Sequence contains no matching element");
}
function resolveLayoutFieldName(name, fields2) {
  const native2 = fields2.filter((f) => f.FieldName === name);
  if (native2.length)
    return single(native2, "Sequence contains more than one matching element");
  return single(fields2.filter((f) => f.InternalName === name), `Field reference '${name}' does not match a FieldName or InternalName in the current Data List.`);
}
function resolveLayoutField(value3, fields2) {
  if (typeof value3 === "string")
    return resolveLayoutFieldName(value3, fields2);
  if (!isObj2(value3))
    fail3("A layout field reference must be a FieldName string or field descriptor object.");
  const d = value3, name = d.FieldName, id11 = d.FieldID, label = d.DisplayName;
  const f = single(fields2.filter((f2) => present3(name) ? f2.FieldName === name : present3(id11) ? f2.FieldID === id11 : present3(label) ? f2.DisplayName === label : false), "Field descriptor must identify an existing field by FieldName, FieldID, or DisplayName.");
  if (present3(name) && name !== f.FieldName || present3(id11) && id11 !== f.FieldID || present3(label) && label !== f.DisplayName)
    fail3("Field descriptor properties must refer to the same existing field.");
  return f;
}
function selectDefaultViewFields(listType, fields2, library = [], requested) {
  return selectDefaultViewFieldsFromBusiness(listType, fields2, selectDefaultViewBusinessFields(fields2, library), requested);
}
function selectDefaultViewBusinessFields(fields2, library) {
  return fields2.filter((f) => !f.IsSystem && !library.some((b) => b.FieldName === f.FieldName && b.InternalName === f.InternalName));
}
function selectDefaultViewFieldsFromBusiness(listType, fields2, businessFields, requested) {
  if (requested !== void 0) {
    if (!requested.length || requested.some((n3) => !present3(n3)) || new Set(requested).size !== requested.length)
      fail3("defaultViewFields must contain non-empty, unique InternalName values.");
    return requested.map((n3) => single(fields2.filter((f) => f.InternalName === n3), `defaultViewFields references unknown InternalName '${n3}'.`));
  }
  const candidates2 = businessFields.filter((f) => !f.IsSystem && !["richtext", "list"].includes(f.Type));
  if (!candidates2.length)
    return (listType === 16 ? ["Title", "Text4", "Bigint2", "ModifiedBy", "Modified"] : ["Title"]).map((n3) => single(fields2.filter((f) => f.FieldName === n3), `Default view requires field '${n3}'.`));
  if (candidates2.length > (listType === 16 ? 8 : 10))
    fail3("Too many default view candidates. Supply the exact ordered columns from the approved plan; do not silently truncate or choose again.");
  return listType === 16 ? [requiredSingle(fields2.filter((f) => f.InternalName === "Title")), requiredSingle(fields2.filter((f) => f.InternalName === "FileInfo")), ...candidates2] : candidates2;
}
function defaultViewColumns(fields2) {
  const hasTitle = fields2.some((f) => f.FieldName === "Title");
  return fields2.map((f, i) => ({
    DisplayName: f.DisplayName,
    FieldName: f.FieldName,
    FieldID: f.FieldID,
    Show: true,
    Order: i + 1,
    Type: f.Type,
    Mobile: f.Type === "icon-upload" && !fields2.slice(0, i).some((f2) => f2.Type === "icon-upload") ? 1 : f.FieldName === "Title" ? 2 : !hasTitle && f.Type !== "icon-upload" && !fields2.slice(0, i).some((f2) => f2.Type !== "icon-upload") ? 2 : 0
  }));
}
function removeDisplayStyle(value3) {
  if (isObj2(value3)) {
    delete value3.displayStyle;
    Object.values(value3).forEach(removeDisplayStyle);
  } else if (Array.isArray(value3))
    value3.forEach(removeDisplayStyle);
}
var slug = (source3) => source3.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function uniqueLayoutUrl(source3, title, type3, views2, current) {
  const base = slug(source3) || slug(title ?? "") || `view-${LAYOUT_CONTRACTS[type3].sample}`;
  const used = new Set(views2.filter((v) => v.LayoutID !== current && typeof v.Url === "string").map((v) => v.Url.trim().toLowerCase()));
  if (!used.has(base))
    return base;
  for (let suffix = 2; ; suffix++)
    if (!used.has(`${base}-${suffix}`))
      return `${base}-${suffix}`;
}
function normalizeRead(permission, value3, category3, explicit) {
  const read7 = value3 ?? [];
  if (!Array.isArray(read7))
    fail3("read must be an array of view-permission principals.");
  if (!permission && read7.length)
    fail3("read must be empty when isItemPerm is false.");
  return read7.map((raw3) => {
    if (!isObj2(raw3))
      fail3("read entries must be objects.");
    const p = raw3;
    if (Object.hasOwn(p, "ID") && Object.hasOwn(p, "Id"))
      fail3("read entries cannot contain both ID and Id.");
    const id11 = p.ID ?? p.Id;
    if (!present3(id11))
      fail3("read entries must contain a non-empty ID.");
    if (!Object.hasOwn(p, "Type"))
      fail3("read entries must contain Type 1 (user), 2 (organization), or 3 (user group).");
    const types3 = { user: 1, organization: 2, organisation: 2, group: 3, usergroup: 3, "user-group": 3 };
    const type3 = typeof p.Type === "string" ? types3[p.Type.trim().toLowerCase()] : p.Type;
    if (typeof type3 !== "number" || ![1, 2, 3].includes(type3))
      fail3("read.Type must be 1 (user), 2 (organization), or 3 (user group).");
    if (Object.hasOwn(p, "currentApplicationGroup") && typeof p.currentApplicationGroup !== "boolean")
      fail3("read.currentApplicationGroup must be a boolean when supplied.");
    const out = { ID: id11, Type: type3 };
    if (Object.hasOwn(p, "Name"))
      out.Name = structuredClone(p.Name);
    if (p.currentApplicationGroup === true) {
      if (type3 !== 3)
        fail3("read.currentApplicationGroup is valid only for a Type 3 user group.");
      if (Object.hasOwn(p, "Attr"))
        fail3("Do not provide read.Attr when currentApplicationGroup is true; Attr.Category is derived from trusted context.");
      if (!present3(category3))
        fail3("A current-application user group requires trusted AppCategory in Run Context.");
      out.Attr = { Category: category3 };
    } else if (Object.hasOwn(p, "Attr")) {
      if (explicit)
        fail3("Do not provide read.Attr directly; use currentApplicationGroup:true for a current-application Type 3 user group.");
      if (type3 !== 3)
        fail3("read.Attr is valid only for a Type 3 user group.");
      if (!isObj2(p.Attr) || !present3(p.Attr.Category))
        fail3("read.Attr.Category must be a non-empty string for a current-application user group.");
      out.Attr = { Category: p.Attr.Category };
    }
    return out;
  });
}
var cleared = {
  0: ["layout", "sort", "query", "filter"],
  999: ["layout", "sort", "query", "filter"],
  104: ["layout", "sort", "query", "filter"],
  100: ["Columns", "ColorClass", "ColorClassSetting", "ExternalSetting", "query", "Filter"],
  102: ["Columns", "ColorClass", "ColorClassSetting", "query", "Filter"],
  998: ["TitleField", "ImageField", "SummaryField", "OtherField", "Sort", "query", "Filter"],
  105: ["TaskNameField", "StartDateField", "EndDateField", "GroupByField", "Sort", "query", "Filter"]
};
function creationDefaults(type3, view3, ext) {
  const title = () => {
    const c = isObj2(view3.Columns) ? view3.Columns : {};
    c.Title ??= "Title";
    view3.Columns = c;
  };
  if (type3 === 100) {
    view3.Scope ??= 8;
    title();
    view3.DefaultColor ??= { background: "#1536F6", color: "#ffffff" };
    view3.Hidden ??= false;
    view3.ExternalSetting ??= [];
  }
  if (type3 === 102) {
    view3.Scope ??= 1;
    title();
    view3.DefaultColor ??= "#2197f5";
  }
  if (type3 === 104)
    ext.IncludeUncategorized ??= true;
  if (type3 === 105)
    view3.Scope ??= "month";
  if (type3 === 998) {
    view3.Columns ??= 2;
    view3.Records ??= 10;
    view3.ImageSetting ??= { Position: "top", Ratio: 0.5, width: 50 };
    view3.SummaryLength ??= 50;
    view3.OtherFieldSplit ??= "~~";
  }
  if (type3 === 105 || type3 === 998) {
    view3.Sort ??= [];
    view3.Filter ??= [];
    view3.query ??= [];
  }
}
function normalizeColors(type3, view3) {
  if (type3 !== 100)
    return;
  const color2 = (v) => {
    if (isObj2(v) && v.background != null)
      v.color ??= "#ffffff";
  };
  color2(view3.DefaultColor);
  if (Array.isArray(view3.ExternalSetting)) {
    for (const s of view3.ExternalSetting)
      if (isObj2(s)) {
        s.View ??= 1;
        s.DefaultColor ??= { background: "#1536F6", color: "#ffffff" };
        color2(s.DefaultColor);
      }
  }
  if (Array.isArray(view3.ColorClassSetting)) {
    for (const m of view3.ColorClassSetting)
      if (isObj2(m))
        color2(m.Color);
  }
}
function normalizeReferences(type3, view3, ext, fields2, previous, create, settings3) {
  const name = (parent, key2) => {
    if (parent[key2] != null)
      parent[key2] = resolveLayoutField(parent[key2], fields2).FieldName;
  };
  for (const key2 of ["sort", "Sort"])
    if ((create || Object.hasOwn(settings3, key2)) && Array.isArray(view3[key2])) {
      const sorts = view3[key2];
      for (const r of sorts)
        if (isObj2(r))
          name(r, "SortName");
      if (sorts.length > 2)
        fail3(`LayoutView.${key2} supports at most two entries: primary sort first and secondary sort second.`);
      sorts.forEach((r, i) => {
        if (!isObj2(r) || !present3(r.SortName))
          fail3(`LayoutView.${key2} entries require SortName.`);
        if (typeof r.SortByDesc !== "boolean")
          fail3(`LayoutView.${key2}[${i}].SortByDesc must be a boolean (true or false), not a string.`);
      });
    }
  if ((create || Object.hasOwn(settings3, "layout")) && Array.isArray(view3.layout)) {
    const before = Array.isArray(previous?.layout) ? previous.layout.filter(isObj2) : [];
    view3.layout = view3.layout.map((item3, i) => {
      const audit = before.find((c) => (typeof item3 === "string" ? item3 === c.FieldName : isObj2(item3) && (item3.FieldName === c.FieldName || item3.FieldID !== void 0 && item3.FieldID === c.FieldID)) && !fields2.some((f2) => f2.FieldName === c.FieldName) && (!isObj2(item3) || Object.entries(item3).every(([k, v]) => c[k] !== void 0 && canonicalJson(c[k]) === canonicalJson(v))));
      if (audit) {
        const copy2 = structuredClone(audit);
        if (before.indexOf(audit) !== i)
          copy2.Order = i + 1;
        return copy2;
      }
      const f = resolveLayoutField(item3, fields2), oldIndex = before.findIndex((c) => c.FieldName === f.FieldName);
      if (oldIndex >= 0) {
        const copy2 = structuredClone(before[oldIndex]);
        if (oldIndex !== i)
          copy2.Order = i + 1;
        if (isObj2(item3)) {
          for (const [k, v] of Object.entries(item3))
            if (k !== "Type")
              copy2[k] = structuredClone(v);
        }
        copy2.Type = f.Type;
        return copy2;
      }
      const s = isObj2(item3) ? item3 : {};
      const copy = { FieldName: f.FieldName, FieldID: f.FieldID, Type: f.Type, DisplayName: f.DisplayName, Show: s.Show ?? true, Order: s.Order ?? i + 1, Mobile: s.Mobile ?? 0, Rules: structuredClone(f.Rules ?? {}) };
      if (s.News != null)
        copy.News = structuredClone(s.News);
      return copy;
    });
  }
  if (!Object.hasOwn(settings3, queryChangesProperty) && (create || Object.hasOwn(settings3, "query")) && Array.isArray(view3.query))
    view3.query = view3.query.map((item3) => queryDescriptor(resolveLayoutField(item3, fields2)));
  const keys = type3 === 998 ? ["TitleField", "ImageField", "SummaryField"] : type3 === 105 ? ["TaskNameField", "StartDateField", "EndDateField", "GroupByField"] : type3 === 100 || type3 === 102 ? ["ColorClass"] : [];
  for (const key2 of keys)
    if (create || Object.hasOwn(settings3, key2))
      name(view3, key2);
  if ((type3 === 100 || type3 === 102) && (create || Object.hasOwn(settings3, "Columns")) && isObj2(view3.Columns))
    for (const key2 of type3 === 100 ? ["StartTime", "EndTime", "Title", "Description"] : ["DateTime", "SubTitle", "Title", "Description"])
      name(view3.Columns, key2);
  if (create && type3 === 999 && ext.TitleField == null) {
    if (!fields2.some((field3) => field3.FieldName === "Title"))
      fail3("Gallery Ext1.TitleField is required when the current list has no Title field.");
    ext.TitleField = "Title";
  }
  for (const key2 of ["TitleField", "CoverField", "CategoryField"])
    if ((create || isObj2(settings3.Ext1) && Object.hasOwn(settings3.Ext1, key2)) && ext[key2] != null) {
      const f = resolveLayoutField(ext[key2], fields2);
      ext[key2] = { DisplayName: f.DisplayName, FieldName: f.FieldName, FieldID: f.FieldID };
    }
}
function validateFieldContracts(type3, view3, fields2) {
  const resolve3 = (value3) => resolveLayoutFieldName(String(value3), fields2);
  const typed3 = (v, expected2, path) => {
    const f = resolve3(v);
    if (f.Type !== expected2)
      fail3(`${path} must reference a ${expected2} field.`);
    return f;
  };
  const display2 = (v, path) => {
    const f = resolve3(v);
    if (["richtext", "file-upload", "icon-upload", "signer"].includes(f.Type))
      fail3(`${path} cannot reference a ${f.Type} field.`);
  };
  if (type3 === 100 || type3 === 102) {
    if (present3(view3.ColorClass))
      display2(view3.ColorClass, "ColorClass");
    if (Array.isArray(view3.ColorClassSetting)) {
      if (!present3(view3.ColorClass))
        fail3("LayoutView.ColorClass is required when ColorClassSetting is provided.");
      for (const raw3 of view3.ColorClassSetting) {
        if (!isObj2(raw3))
          fail3("LayoutView.ColorClassSetting entries must be objects.");
        const m = raw3;
        for (const k of ["ID", "Name", "Code"])
          if (!present3(m[k]))
            fail3(`LayoutView.ColorClassSetting.${k} must be a non-empty string.`);
        if (m.ID !== m.Name || m.ID !== m.Code)
          fail3("LayoutView.ColorClassSetting ID, Name, and Code must be identical.");
        if (type3 === 102 && !present3(m.Color))
          fail3("LayoutView.ColorClassSetting.Color must be a non-empty string.");
        if (type3 === 100 && (!isObj2(m.Color) || !present3(m.Color.background) || !present3(m.Color.color)))
          fail3("LayoutView.ColorClassSetting.Color must contain non-empty background and color strings for Calendar Type 100.");
      }
    }
    const c = object10(view3.Columns, "Columns");
    if (type3 === 100) {
      typed3(c.StartTime, "datepicker", "Calendar Columns.StartTime");
      typed3(c.EndTime, "datepicker", "Calendar Columns.EndTime");
    } else
      typed3(c.DateTime, "datepicker", "Timeline Columns.DateTime");
    for (const k of type3 === 100 ? ["Title", "Description"] : ["Title", "SubTitle", "Description"])
      if (typeof c[k] === "string")
        display2(c[k], `${type3 === 100 ? "Calendar" : "Timeline"} Columns.${k}`);
  }
  if (type3 === 998) {
    typed3(view3.TitleField, "input", "News TitleField");
    if (typeof view3.ImageField === "string")
      typed3(view3.ImageField, "icon-upload", "News ImageField");
    if (typeof view3.SummaryField === "string")
      typed3(view3.SummaryField, "input", "News SummaryField");
  }
  if (type3 === 105) {
    typed3(view3.TaskNameField, "input", "Gantt TaskNameField");
    for (const k of ["StartDateField", "EndDateField"])
      if (typed3(view3[k], "datepicker", `Gantt ${k}`).IsSystem)
        fail3(`Gantt ${k} cannot reference a system field.`);
    if (typeof view3.GroupByField === "string" && !["radio", "select"].includes(resolve3(view3.GroupByField).Type))
      fail3("Gantt GroupByField must reference a radio or select field.");
  }
}
function findLayoutFormulaTargets(view3, ext) {
  const results = [];
  const walk3 = (v, root2, pointer2) => {
    if (pointer2.endsWith("/ViewFormulas") && present3(v))
      results.push({ root: root2, pointer: pointer2, requirement: v.trim() });
    else if (pointer2.endsWith("/ViewFormulas") && isObj2(v) && isObj2(v.formulaDirectSource))
      results.push({ root: root2, pointer: pointer2, directSource: structuredClone(v.formulaDirectSource) });
    else if (isObj2(v) || Array.isArray(v))
      for (const [k, child2] of Object.entries(v))
        walk3(child2, root2, `${pointer2}/${k}`);
  };
  walk3(view3, "LayoutView", "");
  walk3(ext, "Ext1", "");
  return results;
}
function replaceLayoutFormula(definition2, target6, formula) {
  if (!formula.length)
    fail3("Formula Agent returned an empty expression token array.");
  const result3 = structuredClone(definition2), parts2 = target6.pointer.split("/").filter(Boolean);
  if (!parts2.length)
    fail3("Layout formula pointer is invalid.");
  let node3 = result3[target6.root];
  for (const key3 of parts2.slice(0, -1)) {
    const child2 = Array.isArray(node3) ? node3[Number(key3)] : node3[key3];
    if (!isObj2(child2) && !Array.isArray(child2))
      fail3("Layout formula target no longer exists.");
    node3 = child2;
  }
  const key2 = parts2.at(-1);
  if (Array.isArray(node3))
    node3[Number(key2)] = structuredClone(formula);
  else {
    node3[key2] = structuredClone(formula);
    if (key2 === "right")
      node3.showCus = false;
  }
  return result3;
}
function queryDescriptor(field3) {
  return { FieldName: field3.FieldName, ID: field3.FieldID, Type: field3.Type, Name: field3.DisplayName };
}
function configureLayout(request, context3) {
  assertJson(request);
  assertJson(context3);
  if (!isObj2(request.settings))
    fail3("settings must be an object.");
  const create = request.operation === "create", old = context3.existing;
  if (!create && (!old || !present3(old.LayoutID)))
    fail3("update requires an existing target layout.");
  if (!create && present3(request.layoutId) && request.layoutId.trim() !== old.LayoutID)
    fail3("layoutId must match the trusted target layout when supplied. (Parameter 'layoutId')");
  if (create && present3(request.layoutId))
    fail3("layoutId is system-generated when creating a layout.");
  const type3 = create ? request.type : old.Type;
  if (type3 === void 0)
    fail3("type is required when creating a layout.");
  const actual = type3, contract3 = LAYOUT_CONTRACTS[actual];
  if (!create && request.type !== void 0 && request.type !== actual)
    fail3("Layout Type is immutable; create a new layout to change view type.");
  if (!contract3)
    fail3(`Unsupported layout Type '${actual}'.`);
  const c = contract3;
  const first2 = create && context3.viewIndex.length === 0;
  if (first2 && request.isDefault === false)
    fail3("The first created view must be the default view.");
  const changesQuery = Object.hasOwn(request.settings, queryChangesProperty);
  if (changesQuery && Object.hasOwn(request.settings, "query"))
    fail3("Use either queryChanges or query.");
  for (const k of Object.keys(request.settings)) {
    if (k === "rowColor")
      fail3("Configure LayoutView.rowColor with list_layout_configure_row_color after the layout has been created or updated; do not supply it in settings.");
    if (k.toLowerCase() === "filter")
      fail3("Configure LayoutView.filter with data_filter_configure after the layout has been created or updated; do not supply it in settings.");
    if (k !== "Ext1" && k !== queryChangesProperty && !c.view.includes(k))
      fail3(`'${k}' is not valid for layout Type '${actual}'.`);
  }
  if (actual === 100 && Array.isArray(request.settings.ExternalSetting)) {
    for (const v of request.settings.ExternalSetting)
      if (isObj2(v) && Object.keys(v).some((k) => k.toLowerCase() === "filter"))
        fail3("Configure LayoutView.ExternalSetting[].Filter with data_filter_configure after the layout has been created or updated; do not supply it in settings.");
  }
  const paths3 = layoutResources(actual), sample2 = create ? object10(JSON.parse(requireFixedResource(context3.resources, paths3.sample, "Sample").content), "sample") : void 0;
  const view3 = structuredClone(object10(create ? sample2.LayoutView : old.LayoutView, "LayoutView")), ext = structuredClone(object10(create ? sample2.Ext1 : old.Ext1 ?? {}, "Ext1"));
  if (create) {
    cleared[actual].forEach((k) => delete view3[k]);
    ["Url", "TitleField", "CoverField", "CategoryField"].forEach((k) => delete ext[k]);
    Object.keys(ext).filter((k) => !c.ext.includes(k)).forEach((k) => delete ext[k]);
    removeDisplayStyle(view3);
  }
  let requestedUrl = false;
  for (const [k, v] of Object.entries(request.settings)) {
    if (k === queryChangesProperty)
      continue;
    if (k === "Ext1") {
      if (!isObj2(v))
        fail3("settings.Ext1 must be an object.");
      for (const [key2, val] of Object.entries(v)) {
        if (!c.ext.includes(key2))
          fail3(`Ext1.${key2} is not valid for layout Type '${actual}'.`);
        ext[key2] = structuredClone(val);
        requestedUrl ||= key2 === "Url";
      }
    } else {
      view3[k] = structuredClone(v);
      removeDisplayStyle(view3[k]);
    }
  }
  if (changesQuery) {
    const existing = Object.hasOwn(view3, "query") ? Array.isArray(view3.query) ? view3.query : fail3("The existing query must be an array.") : void 0;
    view3.query = applyViewQueryChanges(request.settings[queryChangesProperty], existing, context3.listType, context3.fields, (name) => single(context3.fields.filter((field3) => field3.FieldName === name), `Field reference '${name}' does not match a FieldName or InternalName in the current Data List.`), queryDescriptor, (entry) => isObj2(entry) ? entry.FieldName : void 0, (entry) => structuredClone(entry), fail3);
  }
  if (create)
    creationDefaults(actual, view3, ext);
  if (create || requestedUrl)
    ext.Url = uniqueLayoutUrl(typeof ext.Url === "string" ? ext.Url : request.title ?? "", request.title, actual, context3.viewIndex, create ? void 0 : old.LayoutID);
  if (create && actual === 0 && !Object.hasOwn(request.settings, "layout")) {
    const library = context3.listType === 16 ? JSON.parse(requireFixedResource(context3.resources, "samples/datalist/listinfo/library-list-system-fields.json", "Sample").content) : [];
    view3.layout = defaultViewColumns(selectDefaultViewFields(context3.listType, context3.fields, library));
  }
  const metadataOnly = !create && Object.entries(request.settings).every(([k, v]) => k === "Ext1" && isObj2(v) && Object.keys(v).every((k2) => k2 === "Url"));
  if (!metadataOnly) {
    normalizeReferences(actual, view3, ext, context3.fields, create ? void 0 : object10(old.LayoutView, "LayoutView"), create, request.settings);
    if (create || ["DefaultColor", "ColorClassSetting", "ExternalSetting"].some((k) => Object.hasOwn(request.settings, k)))
      normalizeColors(actual, view3);
  }
  const permission = request.isItemPerm ?? old?.IsItemPerm ?? false;
  const unchanged = !create && (request.isItemPerm === void 0 || request.isItemPerm === old.IsItemPerm) && (request.read === void 0 || canonicalJson(request.read) === canonicalJson(old.Read ?? []));
  const read7 = unchanged ? old.Read : normalizeRead(permission, request.read ?? old?.Read, context3.appCategory, request.read !== void 0);
  for (const k of c.requiredView)
    if (view3[k] == null)
      fail3(`LayoutView.${k} is required for Type ${actual}.`);
  for (const k of c.requiredExt)
    if (ext[k] == null)
      fail3(`Ext1.${k} is required for Type ${actual}.`);
  if (create) {
    const error2 = layoutSettingError(actual, view3);
    if (error2)
      fail3(error2);
    if (actual === 0 && Array.isArray(view3.layout) && !view3.layout.length)
      fail3("LayoutView.layout must contain at least one field for Type 0.");
    validateFieldContracts(actual, view3, context3.fields);
  }
  if (actual === 100 && (create || Object.hasOwn(request.settings, "ExternalSetting")) && view3.ExternalSetting != null) {
    if (!Array.isArray(view3.ExternalSetting))
      fail3("LayoutView.ExternalSetting must be an array for Calendar Type 100.");
    for (const source3 of view3.ExternalSetting) {
      if (!isObj2(source3))
        fail3("LayoutView.ExternalSetting entries must be objects.");
      const s = source3, mode = s.View ?? 1, has = s.ViewFormulas != null;
      if (mode === 2 && !has)
        fail3("Calendar ExternalSetting.View=2 requires ViewFormulas.");
      if (mode !== 2 && has)
        fail3("Calendar ExternalSetting.ViewFormulas is allowed only when View=2.");
    }
  }
  if (create && !present3(context3.generatedId))
    fail3("A fixed generated layout identity is required.");
  const definition2 = {
    ...create ? {} : structuredClone(old),
    LayoutID: create ? context3.generatedId : old.LayoutID,
    Type: actual,
    Title: request.title ?? (create ? "" : old.Title),
    LayoutView: view3,
    Ext1: ext,
    IsDefault: request.isDefault ?? old?.IsDefault ?? first2,
    IsItemPerm: permission,
    ...read7 === void 0 ? {} : { Read: read7 }
  };
  for (const key2 of ["Read", "Ext2", "Ext3"])
    if (definition2[key2] == null)
      delete definition2[key2];
  validateAllLayouts([...context3.layouts.filter((v) => v.LayoutID !== definition2.LayoutID), definition2], context3.listType, false);
  return { definition: definition2, formulas: metadataOnly ? [] : findLayoutFormulaTargets(view3, ext) };
}
export { supportedLayoutTypes, selectDefaultViewFields, defaultViewColumns, configureLayout, resolveDataFilterTarget, buildViewColumn, validateViewDefinitionFilter, candidate, workflowStorageJsonString, validateConfirmedFields, notificationDateFields, evaluateListNotificationMetadata, validateScheduledSettings, validateDateSettings, decodeNotificationConditions, compileNotificationConditions, notificationSamplePath, normalizeListNotificationCreationRules, prepareListViewColumns, layoutResources, checkViewPrepareInput, buildViewFilter, validateViewFilter, finishViewFilter, LAYOUT_CONTRACTS, layoutSettingError, validateAllLayouts, nativeFilterPlanJsonType, nativeFilterJsonOptions, workflowExpressionReferenceKey, workflowExpressionHtmlEncode, serializeWorkflowExpressionReference, normalizeNativeFilterCurrentElement, readNativeFilterNodesJson, writeNativeFilterNodesJson, applyViewQueryChanges, WORKFLOW_CREATE_NAME, WORKFLOW_UPDATE_NAME, WORKFLOW_RESOURCE_PATHS, checkApprovalWorkflowTarget, validateApprovalWorkflow, prepareApprovalWorkflowDefinition, prepareApprovalWorkflow, rebuildPreservedFinalizedWorkflow, prepareApprovalWorkflowUpdate, checkWorkflowExecutionTarget, isScheduledWorkflowExecutionInput, checkedWorkflowExecutionInput, checkFormReportExecutionTarget, checkRealSourceFormReportExecutionTarget, checkedFormReportExecutionInput, listWorkflowInitialLayout, validateListFlowMappings, validateListNotifications, validateCompletedListWorkflowAssociations, inferNotificationConditionGroup, createListNotificationConditions, replaceListNotificationConditions, notificationFieldExpression, normalizeListNotificationReceiver, LIST_WORKFLOW_NAME, LIST_WORKFLOW_DESCRIPTION, LIST_WORKFLOW_RESOURCE_PATHS, prepareListWorkflowTrigger, replaceListWorkflowConditions, editListWorkflowTrigger, validateListWorkflowBundle, prepareListWorkflowBundle, rebuildListWorkflowBundleCreate, prepareListWorkflowBundleUpdate, prepareWorkflowTriggerUpdate, LIST_WORKFLOW_STORE_PATHS, listWorkflowLogicalTarget, checkListWorkflowExecutionTarget, checkedListWorkflowExecutionInput, validateListDefaultOptions, prepareListDefaultFields, finalizeListDefaultField, createListDefaultFields, createListDefaultInfo, prepareBasicList, nativeFilterInputJsonType, nativeFilterMatchJsonType, nativeFilterChangeJsonType, nativeFilterNodeJsonType, nativeFilterDtoTypes, nativeFilterNodeListJsonType, readNativeFilterJson, writeNativeFilterJson, normalizeNativeFilterCurrent, normalizeNativeViewFilterCurrent, validateNativeFilterCurrentSerialization, withNativeFilterDateSource, encodeNativeViewFilterDateRights, validateLayoutDefinition, discoverDataFilterPaths, resolveDefaultDataFilterTarget, queryChangesProperty, selectDefaultViewBusinessFields, selectDefaultViewFieldsFromBusiness, replaceLayoutFormula };
