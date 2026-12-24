import "./chunk-3DYTH6TW-part0.js";
import { registeredTool, sha256, canonicalJson, exact, requireValue, assertJson, text, deepFreeze, object, int64, checkComponentPermissionExecutionTarget, parseMcpBody, scanNativeJson, deserializePermissionJson, serializePermissionJson, validatePermissionPreparationContext, resolveComponentPermissionToolTarget, validateComponentPermissionSnapshot, prepareComponentPermissionChanges, isMcpPermissionDenied, normalizePermissionConfiguration, permissionPrincipalKey, checkedComponentPermissionExecutionInput, matchesMcpEndpoint, validateAkAgentResources, validateAkAgentReferences, validateOfflineAkAgentCandidate, encodeAkAgentCandidate, validateAkAgentCarrier, pinnedTool, checkedAkAgentExecutionInput, assertResourceReleaseIdentity, isNativeHost, normalizedScopes, AKAGENT_RESOURCE_REQUIREMENTS, scopeAllows, isAkAgentKind, assertAkAgentSecretFree, prepareAkAgentNativeDomain, decodeAkAgentCarrier, akAgentDefinitionFromCarrier, checkedAkAgentNativeSaveInput, prepareDashboardNativeDomain, decodeBusinessIdAllocation, encodeDashboardCandidate, decodeDashboardCarrier, requireDashboardCarrierSourceExtension, controlTreeEntries, validateDashboardWriteCarrier, encodeDashboardCarrier, dashboardSaveContractHash, checkedDashboardNativeSaveInput, inactiveReportSchedule, decodeDataReportCarrier, inspectDataReportDraftBaseline, resourcePath } from "./chunk-3DYTH6TW-part0.js";


// dist/contracts/native-permission-tools.generated.js
var native_permission_tools_generated_default = { "formatVersion": "native-permission-tools-1.0", "get": { "name": "mcp__yeeflow_mcp__appbuilder_component_permissions_get", "description": 'Reads complete direct and inherited permissions for a target in the application. Component selects Application, DataList, DocumentLibrary, DataReport, FormReport, Dashboard, View, ApprovalForm (approval Workflow only), or CopilotDeployment. CopilotDeployment resolves the actual authorized application by deployment ID; use the returned Target for application-scoped groups. View requires parentListId; other types forbid it. Application componentId must equal applicationId. AppID and user identity come from the server. Scheduled Workflows have no Submit/ViewApplication action-permission configuration.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_permissions_get(args: { applicationId: string; component: "ApprovalForm" | "DataList" | "DocumentLibrary" | "DataReport" | "FormReport" | "Dashboard" | "View" | "CopilotDeployment" | "Application"; componentId: string; parentListId?: string; }): Promise<CallToolResult<{ Configuration: { DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Type: "ApplicationRoles"; } | { BreakInherit: boolean; DirectGrants?: unknown; Type: "ListRoles"; } | { BreakInherit: boolean; DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Export: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Disabled" | "AllViewers" | "Selected"; }; Type: "ReportRoles"; } | { DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; IsRestricted: boolean; Type: "LayoutRoles"; } | { Submit: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Unrestricted" | "Selected"; }; Type: "WorkflowActions"; ViewApplication: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Unrestricted" | "Selected"; }; } | { Mode: "Application" | "Custom"; Read: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Type: "DeploymentAccess"; }; InheritedFrom?: { AppID: number; ListSetID: string; } | null; InheritedGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Target: { AppID: number; Component: "ApprovalForm" | "DataList" | "DocumentLibrary" | "DataReport" | "FormReport" | "Dashboard" | "View" | "CopilotDeployment" | "Application"; ID: string; ListSetID: string; ParentListID?: string | null; }; }>>; };\n```' }, "apply": { "name": "mcp__yeeflow_mcp__appbuilder_component_permissions_apply", "description": 'Replaces the complete permission configuration after application-administration and identity checks. Read permissions_get first and preserve unedited settings. configuration.Type selects ApplicationRoles, ListRoles, ReportRoles, LayoutRoles, WorkflowActions or DeploymentAccess, matching component. Supply complete memberships for the selected mode. ListRoles BreakInherit=false discards supplied DirectGrants. Null does not mean preserve; empty memberships can revoke access. Application groups must include GroupScope=Application and matching GroupApplication; global groups use Global. Inspect returned Status Applied/Rejected/Failed/Unknown; Unknown must be reconciled by reading permissions before any retry. ApprovalForm supports approval Workflow only; View requires parentListId.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_permissions_apply(args: { applicationId: string; component: "ApprovalForm" | "DataList" | "DocumentLibrary" | "DataReport" | "FormReport" | "Dashboard" | "View" | "CopilotDeployment" | "Application"; componentId: string; configuration: { DirectGrants: unknown; Type: "ApplicationRoles"; } | { BreakInherit: boolean; DirectGrants?: unknown; Type: "ListRoles"; } | { BreakInherit: boolean; DirectGrants: unknown; Export: unknown; Type: "ReportRoles"; } | { DirectGrants: unknown; IsRestricted: boolean; Type: "LayoutRoles"; } | { Submit: unknown; Type: "WorkflowActions"; ViewApplication: unknown; } | { Mode: "Application" | "Custom"; Read: unknown; Type: "DeploymentAccess"; }; parentListId?: string; }): Promise<CallToolResult<{ Error?: { Code: string; Message: string; } | null; Status: "Applied" | "Rejected" | "Failed" | "Unknown"; }>>; };\n```' } };

// dist/contracts/permission-tool-names.js
var permissionToolNames = Object.freeze({
  get: registeredTool("appbuilder_component_permissions_get"),
  apply: registeredTool("appbuilder_component_permissions_apply")
});

// dist/runtime/content-hash.js
import { createHash } from "node:crypto";
function contentHash(value) {
  return sha256(createHash("sha256").update(canonicalJson(value)).digest("hex"));
}
function bytesHash(value) {
  return sha256(createHash("sha256").update(value).digest("hex"));
}

// dist/runtime/operation-result.js
function validateResult(value) {
  const result = exact(value, ["status", "partialReceipts"], ["receipt", "actualStatus", "error", "serverRequestId"], "result");
  requireValue(["Succeeded", "Failed", "Unknown", "Cancelled"].includes(String(result.status)), "InvalidResultStatus", "result.status");
  requireValue(Array.isArray(result.partialReceipts), "InvalidReceipts", "partialReceipts");
  assertJson(result);
  if (result.actualStatus !== void 0)
    requireValue(typeof result.actualStatus === "string" || typeof result.actualStatus === "number", "InvalidActualStatus", "actualStatus");
  if (result.serverRequestId !== void 0)
    text(result.serverRequestId, "serverRequestId");
  if (result.error !== void 0) {
    const error2 = exact(result.error, ["code", "paths", "source", "disposition"], [], "error");
    text(error2.code, "error.code");
    requireValue(typeof error2.code === "string" && /^[A-Za-z][A-Za-z0-9_.-]{0,127}$/.test(error2.code), "InvalidErrorCode", "error.code");
    requireValue(Array.isArray(error2.paths) && error2.paths.every((p) => typeof p === "string"), "InvalidPaths", "error.paths");
    requireValue(["Protocol", "Host", "User", "Transport"].includes(String(error2.source)) && ["manual", "none"].includes(String(error2.disposition)), "InvalidError", "error");
  }
  requireValue(result.status !== "Succeeded" || result.receipt !== void 0, "MissingReceipt", "receipt");
  requireValue(result.status === "Succeeded" || result.receipt === void 0, "UnexpectedSuccessReceipt", "receipt");
  requireValue(result.status !== "Unknown" || result.error?.disposition === "manual", "UnknownRequiresManual", "error");
  for (const receipt of [...result.partialReceipts, ...result.receipt ? [result.receipt] : []])
    validateReceipt(receipt);
  return deepFreeze(structuredClone(result));
}
function validateReceipt(value) {
  const record4 = object(value, "receipt");
  const keys = {
    ComponentPermissionAcknowledgement: ["kind", "source", "target", "requestHash", "responseHash", "toolHash"],
    AkAgentSaveAcknowledgement: ["kind", "source", "agentKind", "applicationId", "listSetId", "appId", "workspaceId", "agentId", "componentIds", "requestHash", "responseHash", "saveContractHash"],
    DashboardSaveAcknowledgement: ["kind", "source", "applicationId", "listSetId", "appId", "workspaceId", "pageId", "layoutType", "requestHash", "responseHash", "saveContractHash"],
    DataReportSaveAcknowledgement: ["kind", "source", "applicationId", "listSetId", "appId", "workspaceId", "reportId", "listType", "requestHash", "responseHash", "saveContractHash"],
    FormReportSaveAcknowledgement: ["kind", "source", "applicationId", "listSetId", "appId", "workspaceId", "reportId", "listType", "requestHash", "responseHash", "saveContractHash"],
    ScheduledWorkflowSaveAcknowledgement: ["kind", "source", "applicationId", "appId", "workspaceId", "workflowId", "key", "workflowType", "definitionResourceId", "requestHash", "responseHash", "saveContractHash"],
    WorkflowSaveAcknowledgement: ["kind", "source", "applicationId", "appId", "workspaceId", "workflowId", "key", "workflowType", "definitionResourceId", "requestHash", "responseHash", "saveContractHash"],
    AppAcknowledgement: ["kind", "applicationId", "workspaceId", "appId", "category", "requestHash", "responseHash", "submittedIds", "data"],
    HostAcknowledged: ["kind"],
    HostObject: ["kind", "ListId", "ObjectId"],
    HostDefinition: ["kind", "definition"],
    McpList: ["kind", "ListId", "Kind", "ObjectIds", "Deleted"],
    McpBoolean: ["kind", "acknowledged"],
    Published: ["kind", "ResourceId"],
    Applied: ["kind"],
    Deployed: ["kind", "DeploymentId", "deployment", "permissions"],
    Created: ["kind", "PortalId", "value"]
  };
  const required3 = keys[String(record4.kind)];
  requireValue(Array.isArray(required3), "UnknownReceiptKind", "receipt.kind");
  exact(record4, required3, record4.kind === "McpList" ? ["DeletedIds", "source"] : record4.kind === "WorkflowSaveAcknowledgement" ? ["readbackHash"] : [], "receipt");
  for (const key2 of ["ListId", "ObjectId", "ResourceId", "DeploymentId"])
    if (record4[key2] !== void 0) {
      int64(record4[key2], key2);
    }
  if (record4.kind === "ComponentPermissionAcknowledgement") {
    checkComponentPermissionExecutionTarget(record4.target, "Update");
    sha256(record4.requestHash);
    sha256(record4.responseHash);
    sha256(record4.toolHash);
    requireValue(["AppliedResponse", "VerifiedReadback"].includes(String(record4.source)), "InvalidPermissionReceipt", "receipt");
  }
  if (record4.kind === "AppAcknowledgement") {
    int64(record4.applicationId);
    text(record4.workspaceId, "workspaceId");
    sha256(record4.requestHash);
    sha256(record4.responseHash);
    requireValue(Number.isInteger(record4.appId) && Number(record4.appId) > 0 && Number(record4.appId) <= 999 && ["Info", "Appearance", "Menus", "Css", "Group", "Metadata", "Tag", "Theme"].includes(String(record4.category)) && (record4.data === true || record4.data === record4.applicationId) && Array.isArray(record4.submittedIds) && record4.submittedIds.every((id3) => typeof id3 === "string" && id3.length > 0) && new Set(record4.submittedIds).size === record4.submittedIds.length, "InvalidAppReceipt", "receipt");
  }
  if (record4.kind === "WorkflowSaveAcknowledgement" || record4.kind === "ScheduledWorkflowSaveAcknowledgement") {
    int64(record4.applicationId);
    int64(record4.workflowId);
    int64(record4.definitionResourceId);
    text(record4.workspaceId, "workspaceId");
    text(record4.key, "key");
    sha256(record4.requestHash);
    sha256(record4.responseHash);
    sha256(record4.saveContractHash);
    if (record4.readbackHash !== void 0)
      sha256(record4.readbackHash);
    requireValue((record4.kind === "WorkflowSaveAcknowledgement" ? record4.source === "CompletedSaveAndPreservedRequest" && record4.workflowType === 2 : record4.source === "CompletedScheduledDraftSaveAndPreservedRequest" && record4.workflowType === 3) && Number.isInteger(record4.appId) && Number(record4.appId) > 0 && Number(record4.appId) <= 999, "InvalidWorkflowReceipt", "receipt");
  }
  if (record4.kind === "AkAgentSaveAcknowledgement") {
    int64(record4.applicationId);
    int64(record4.listSetId);
    int64(record4.agentId);
    text(record4.workspaceId, "workspaceId");
    sha256(record4.requestHash);
    sha256(record4.responseHash);
    sha256(record4.saveContractHash);
    requireValue(record4.source === "CompletedAkAgentSaveAndPreservedRequest" && ["AIAgent", "Copilot"].includes(String(record4.agentKind)) && Number.isInteger(record4.appId) && Number(record4.appId) > 0 && Number(record4.appId) <= 999 && Array.isArray(record4.componentIds), "InvalidAkAgentReceipt", "receipt");
    for (const id3 of record4.componentIds)
      int64(id3);
    requireValue(new Set(record4.componentIds).size === record4.componentIds.length && !record4.componentIds.includes(record4.agentId), "InvalidAkAgentReceipt", "componentIds");
  }
  if (record4.kind === "DashboardSaveAcknowledgement") {
    int64(record4.applicationId);
    int64(record4.listSetId);
    int64(record4.pageId);
    text(record4.workspaceId, "workspaceId");
    sha256(record4.requestHash);
    sha256(record4.responseHash);
    sha256(record4.saveContractHash);
    requireValue(record4.source === "CompletedDashboardSaveAndPreservedRequest" && record4.layoutType === 103 && Number.isInteger(record4.appId) && Number(record4.appId) > 0 && Number(record4.appId) <= 999, "InvalidDashboardReceipt", "receipt");
  }
  if (record4.kind === "FormReportSaveAcknowledgement" || record4.kind === "DataReportSaveAcknowledgement") {
    int64(record4.applicationId);
    int64(record4.listSetId);
    int64(record4.reportId);
    text(record4.workspaceId, "workspaceId");
    sha256(record4.requestHash);
    sha256(record4.responseHash);
    sha256(record4.saveContractHash);
    requireValue((record4.kind === "FormReportSaveAcknowledgement" ? record4.source === "CompletedFormReportSaveAndPreservedRequest" && record4.listType === 32 : record4.source === "CompletedDataReportSaveAndPreservedRequest" && record4.listType === 64) && Number.isInteger(record4.appId) && Number(record4.appId) > 0 && Number(record4.appId) <= 999, "InvalidReportReceipt", "receipt");
  }
  if (record4.kind === "McpList") {
    requireValue(record4.source === void 0 || record4.source === "VerifiedReadback" && ["List", "Fields", "Form", "View"].includes(String(record4.Kind)), "InvalidReceiptSource", "source");
    text(record4.Kind, "Kind");
    requireValue(record4.Deleted === false && Array.isArray(record4.ObjectIds) && record4.ObjectIds.length > 0, "InvalidReceipt", "McpList");
    for (const id3 of record4.ObjectIds)
      int64(id3, "ObjectIds");
    requireValue(new Set(record4.ObjectIds).size === record4.ObjectIds.length, "DuplicateReceiptId", "ObjectIds");
    requireValue(record4.DeletedIds === void 0 || record4.DeletedIds === null || Array.isArray(record4.DeletedIds) && record4.DeletedIds.length === 0, "UnexpectedDeletion", "DeletedIds");
  }
  if (record4.kind === "McpBoolean")
    requireValue(record4.acknowledged === true, "InvalidReceipt", "acknowledged");
  if (record4.kind === "HostDefinition")
    object(record4.definition, "receipt.definition");
  if (record4.kind === "Deployed") {
    const deployment = object(record4.deployment, "receipt.deployment");
    requireValue(deployment.Id === record4.DeploymentId, "IdentityMismatch", "receipt.deployment.Id");
  }
  if (record4.kind === "Created") {
    object(record4.value, "receipt.value");
    requireValue(Number.isInteger(record4.PortalId) && Number(record4.PortalId) > 0 && Number(record4.PortalId) <= 2147483647, "InvalidPortalId", "PortalId");
  }
}

// dist/runtime/receipts.js
function unknown(code, status) {
  return validateResult({
    status: "Unknown",
    partialReceipts: [],
    ...status === void 0 ? {} : { actualStatus: status },
    error: { code, paths: [], source: "Protocol", disposition: "manual" }
  });
}
function success(receipt, status) {
  return validateResult({ status: "Succeeded", receipt, partialReceipts: [], ...status === void 0 ? {} : { actualStatus: status } });
}
function decode(value, parser) {
  let status;
  try {
    const record4 = object(value, "response");
    if (typeof record4.Status === "string" || typeof record4.Status === "number" && Number.isSafeInteger(record4.Status))
      status = record4.Status;
    assertJson(record4);
    for (const key2 of ["Message", "Code"])
      if (record4[key2] !== void 0)
        requireValue(record4[key2] === null || typeof record4[key2] === "string", "InvalidResponseField", key2);
    if (record4.TotalCount !== void 0)
      requireValue(record4.TotalCount === null || Number.isSafeInteger(record4.TotalCount), "InvalidResponseField", "TotalCount");
    return parser(record4);
  } catch {
    return unknown("InvalidReceiptEnvelope", status);
  }
}
function confirmListReceipt(value, expected, status) {
  const receipt = exact(value, ["ListId", "Kind", "ObjectIds", "Deleted"], ["DeletedIds"], "Receipt");
  requireValue(expected && receipt.ListId === expected.ListId && receipt.Kind === expected.Kind, "IdentityMismatch", "Receipt");
  requireValue(Array.isArray(receipt.ObjectIds) && receipt.ObjectIds.length === expected.ObjectIds.length && receipt.ObjectIds.every((id3, i) => id3 === expected.ObjectIds[i]), "IdentityMismatch", "ObjectIds");
  return success({
    kind: "McpList",
    ListId: int64(receipt.ListId),
    Kind: expected.Kind,
    ObjectIds: receipt.ObjectIds.map((id3) => int64(id3)),
    Deleted: receipt.Deleted,
    ...receipt.DeletedIds === void 0 ? {} : { DeletedIds: receipt.DeletedIds }
  }, status);
}
function decodeStatusReceipt(value, expected, isError = false) {
  return decode(value, (record4) => {
    exact(record4, ["Status"], ["Data", "Message", "TotalCount", "Receipt"], "response");
    requireValue(Number.isSafeInteger(record4.Status), "InvalidNumericEnvelope", "Status");
    const status = record4.Status;
    if (isError || status !== 0)
      return unknown(isError ? "McpIsError" : "UncertainNumericResult", status);
    return confirmListReceipt(record4.Receipt, expected, status);
  });
}
function decodeNumericReceipt(value, kind2, policy2, expected, isError = false) {
  return decode(value, (record4) => {
    exact(record4, ["Status", "Data"], ["Message", "TotalCount", "Receipt"], "response");
    requireValue(Number.isSafeInteger(record4.Status) && typeof record4.Data === "boolean", "InvalidNumericEnvelope", "Status/Data");
    const status = record4.Status;
    if (isError || !policy2)
      return unknown(isError ? "McpIsError" : "NumericStatusUnverified", status);
    if (policy2.failed.includes(status))
      return validateResult({ status: "Failed", actualStatus: status, partialReceipts: [], error: { code: "RemoteFailed", paths: [], source: "Host", disposition: "none" } });
    if (status !== policy2.success || record4.Data !== true)
      return unknown("UncertainNumericResult", status);
    if (kind2 === "Boolean")
      return success({ kind: "McpBoolean", acknowledged: true }, status);
    return confirmListReceipt(record4.Receipt, expected, status);
  });
}
function decodePublication(value, expectedId, isError = false) {
  return decode(value, (record4) => {
    exact(record4, ["Status", "ResourceId"], ["Code", "Message"], "publish");
    if (isError)
      return unknown("McpIsError", String(record4.Status));
    if (record4.Status === "Failed")
      return validateResult({ status: "Failed", actualStatus: "Failed", partialReceipts: [], error: { code: "PublicationFailed", paths: [], source: "Host", disposition: "none" } });
    if (record4.Status !== "Published" || record4.ResourceId !== expectedId)
      return unknown("PublicationUncertain", typeof record4.Status === "string" ? record4.Status : void 0);
    return success({ kind: "Published", ResourceId: int64(record4.ResourceId) }, "Published");
  });
}
function decodePermissionApply(value, isError = false) {
  return decode(value, (record4) => {
    exact(record4, ["Status"], ["Error"], "permissions");
    if (isError)
      return unknown("McpIsError", String(record4.Status));
    if (record4.Status === "Applied")
      return success({ kind: "Applied" }, "Applied");
    if (record4.Status === "Rejected" || record4.Status === "Failed")
      return validateResult({ status: "Failed", actualStatus: record4.Status, partialReceipts: [], error: { code: "PermissionsFailed", paths: [], source: "Host", disposition: "none" } });
    return unknown("PermissionsUncertain", typeof record4.Status === "string" ? record4.Status : void 0);
  });
}
function decodeDeployment(value, expected, isError = false) {
  return decode(value, (record4) => {
    exact(record4, ["Status", "DeploymentId"], ["Deployment", "Permissions", "Message"], "deploy");
    if (isError || record4.Status !== "Deployed")
      return unknown("DeploymentUncertain", typeof record4.Status === "string" ? record4.Status : void 0);
    const id3 = int64(record4.DeploymentId);
    const deployment = exact(record4.Deployment, ["Id", "SourceCopilotId", "TargetApplicationId", "Name", "Status"], [], "Deployment");
    requireValue(deployment.Name === null || typeof deployment.Name === "string", "InvalidResponseField", "Deployment.Name");
    requireValue((!expected.deploymentId || id3 === expected.deploymentId) && deployment.Id === id3 && deployment.SourceCopilotId === expected.sourceCopilotId && deployment.TargetApplicationId === expected.applicationId && deployment.Status === expected.status, "IdentityMismatch", "Deployment");
    return success({ kind: "Deployed", DeploymentId: id3, deployment, permissions: record4.Permissions ?? null }, "Deployed");
  });
}
function decodePortalCreate(value, isError = false) {
  return decode(value, (record4) => {
    exact(record4, ["Status"], ["Portal", "Message"], "portal");
    if (isError || record4.Status !== "Created")
      return unknown("PortalCreationUncertain", typeof record4.Status === "string" ? record4.Status : void 0);
    const portal = object(record4.Portal, "Portal");
    requireValue(Number.isInteger(portal.ID) && Number(portal.ID) > 0 && Number(portal.ID) <= 2147483647, "InvalidPortalId", "Portal.ID");
    return success({ kind: "Created", PortalId: portal.ID, value: portal }, "Created");
  });
}
function hostAcknowledged() {
  return success({ kind: "HostAcknowledged" });
}
function decodeHostObject(value, expected) {
  return decode(value, (record4) => {
    exact(record4, ["ListId", "ObjectId"], [], "host");
    requireValue(record4.ListId === expected.ListId && record4.ObjectId === expected.ObjectId, "IdentityMismatch", "host");
    return success({ kind: "HostObject", ListId: int64(record4.ListId), ObjectId: int64(record4.ObjectId) });
  });
}

// dist/runtime/native-component-permissions.js
var nativeComponentPermissionTools = deepFreeze({
  ...native_permission_tools_generated_default,
  get: { ...native_permission_tools_generated_default.get, name: permissionToolNames.get },
  apply: { ...native_permission_tools_generated_default.apply, name: permissionToolNames.apply }
});
var same = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var json = (value) => {
  assertJson(value);
  return value;
};
var toolHash = contentHash(native_permission_tools_generated_default);
function validateNativeComponentPermissionTools(observed) {
  requireValue(observed.get?.name === permissionToolNames.get && observed.apply?.name === permissionToolNames.apply, "PermissionToolDeclarationChanged", "tools");
}
function argumentsFor(target2) {
  return {
    applicationId: target2.ListSetID,
    component: target2.Component,
    componentId: target2.ID,
    ...target2.ParentListID == null ? {} : { parentListId: target2.ParentListID }
  };
}
function permissionResponseJson(response2) {
  requireValue(response2.isError === void 0 || response2.isError === false, "McpIsError", "isError");
  const texts = response2.content?.filter((part) => part.type === "text") ?? [];
  if (response2.structuredContent === void 0) {
    requireValue(texts.length === 1 && typeof texts[0]?.text === "string", "InvalidMcpContent", "content");
    return texts[0].text;
  }
  const body = parseMcpBody(response2);
  return texts[0]?.text ?? JSON.stringify(body);
}
function permissionSnapshotJson(text26) {
  let inConfiguration = false, configurations = 0;
  const members = [];
  scanNativeJson(text26, (token) => {
    if (token.depth === 1 && token.type === "PropertyName") {
      inConfiguration = String(token.value).toLowerCase() === "configuration";
      if (inConfiguration)
        configurations++;
    }
    if (inConfiguration && token.depth === 2)
      members.push(token);
  });
  const tags = members.filter((token) => token.type === "PropertyName" && token.value === "Type");
  if (configurations !== 1 || tags.length !== 1)
    return text26;
  const tag = tags[0], index = members.indexOf(tag), first2 = members[0];
  const tagValue = members[index + 1];
  if (index === 0 || first2.type !== "PropertyName" || tagValue?.type !== "String")
    return text26;
  return text26.slice(0, first2.start) + text26.slice(tag.start, tagValue.end) + "," + text26.slice(first2.start, members[index - 1].end) + text26.slice(tagValue.end);
}
function permissionDto(value, type3, options) {
  assertJson(value);
  return deserializePermissionJson(JSON.stringify(value), type3, options);
}
function permissionWire(value, type3) {
  return JSON.parse(serializePermissionJson(value, type3, "wire"));
}
function permissionSnapshot(response2) {
  const dto3 = deserializePermissionJson(permissionSnapshotJson(permissionResponseJson(response2)), "ComponentPermissionSnapshot", "web");
  return permissionWire(dto3, "ComponentPermissionSnapshot");
}
function normalizedPermissionInput(value) {
  return {
    ...value,
    scope: permissionWire(permissionDto(value.scope, "ApplicationRef", "default"), "ApplicationRef"),
    target: permissionWire(permissionDto(value.target, "ComponentPermissionToolTarget", "tool"), "ComponentPermissionToolTarget"),
    changes: permissionWire(permissionDto(value.changes, "ComponentPermissionChanges", "tool"), "ComponentPermissionChanges")
  };
}
function nativeComponentPermissionRead(scope2, target2, task, metadata2) {
  assertJson({ scope: scope2, target: target2, task, ...metadata2 ? { metadata: metadata2 } : {} });
  validatePermissionPreparationContext(task, false);
  const resolved = resolveComponentPermissionToolTarget(scope2, target2, metadata2);
  return deepFreeze({ toolName: permissionToolNames.get, arguments: argumentsFor(resolved), target: resolved, toolHash });
}
function prepareNativeComponentPermissions(value, allowApprovedPlan = false) {
  assertJson(value);
  exact(value, ["scope", "target", "changes", "baseline", "context"], ["metadata"], "input");
  const input2 = deepFreeze(normalizedPermissionInput(deepFreeze(structuredClone(value))));
  validatePermissionPreparationContext(input2.context, true);
  requireValue(!("source" in input2.context) || allowApprovedPlan, "PermissionObjectPlanBindingRequired", "context");
  const requested = resolveComponentPermissionToolTarget(input2.scope, input2.target, input2.metadata);
  const baseline = permissionSnapshot(input2.baseline);
  validateComponentPermissionSnapshot(requested, baseline);
  const target2 = structuredClone(baseline.Target), configuration2 = prepareComponentPermissionChanges(baseline, input2.changes);
  const material2 = {
    formatVersion: "native-component-permissions-2.0",
    input: input2,
    target: target2,
    baseline,
    configuration: configuration2,
    arguments: { ...argumentsFor(target2), configuration: configuration2 },
    toolHash
  };
  return deepFreeze({ ...material2, contentHash: contentHash(json(material2)) });
}
function restoreNativeComponentPermissions(value, allowApprovedPlan = false) {
  assertJson(value);
  exact(value, ["formatVersion", "input", "target", "baseline", "configuration", "arguments", "toolHash", "contentHash"], [], "prepared");
  requireValue(value.formatVersion === "native-component-permissions-2.0", "PermissionPreparedRequestChanged", "formatVersion");
  const expected = prepareNativeComponentPermissions(value.input, allowApprovedPlan);
  requireValue(same(expected, value), "PermissionPreparedRequestChanged", "prepared");
  return expected;
}
function observeNativeComponentPermissions(prepared2, response2, allowApprovedPlan = false) {
  restoreNativeComponentPermissions(prepared2, allowApprovedPlan);
  json(response2);
  const rawResponse = deepFreeze(structuredClone(response2));
  let body;
  try {
    const readable = { ...rawResponse, isError: false };
    deserializePermissionJson(permissionResponseJson(readable), "ApplyComponentPermissionsResult", "default");
    body = parseMcpBody(readable);
  } catch {
    body = null;
  }
  const result = isMcpPermissionDenied(rawResponse) ? {
    status: "Failed",
    partialReceipts: [],
    error: { code: "PermissionDenied", paths: [], source: "Host", disposition: "none" }
  } : decodePermissionApply(body, rawResponse.isError === true);
  return deepFreeze({ result, rawResponse, readbackRequired: result.status === "Unknown", automaticReplay: false });
}
function comparablePermissionConfiguration(configuration2) {
  const normalized = normalizePermissionConfiguration(configuration2);
  if (normalized.Type !== "ListRoles" || !normalized.DirectGrants)
    return normalized;
  return { ...normalized, DirectGrants: [...normalized.DirectGrants].sort((a, b) => permissionPrincipalKey(a.Principal).localeCompare(permissionPrincipalKey(b.Principal))) };
}
function compareNativeComponentPermissionReadback(prepared2, response2, allowApprovedPlan = false) {
  const expected = restoreNativeComponentPermissions(prepared2, allowApprovedPlan);
  return comparePermissionSnapshot(expected.target, expected.configuration, response2);
}
function comparePermissionSnapshot(target2, configuration2, response2) {
  const rawResponse = deepFreeze(structuredClone(response2));
  const observed = permissionSnapshot(rawResponse);
  validateComponentPermissionSnapshot(target2, observed, false);
  return deepFreeze({
    matched: same(comparablePermissionConfiguration(observed.Configuration), comparablePermissionConfiguration(configuration2)),
    target: target2,
    expected: configuration2,
    observed,
    rawResponse,
    automaticReplay: false
  });
}

// dist/runtime/component-permission-execution.js
var COMPONENT_PERMISSION_BINDING = "native-component-permissions-v1";
var componentPermissionToolHash = contentHash(native_permission_tools_generated_default);
var json2 = (v) => {
  assertJson(v);
  return v;
};
var same2 = (a, b) => canonicalJson(json2(a)) === canonicalJson(json2(b));
function isComponentPermissionInput(input2) {
  return input2?.objectKind === "ComponentPermissions";
}
function componentPermissionExecutionArguments(value) {
  const input2 = checkedComponentPermissionExecutionInput(value);
  validateNativeComponentPermissionTools(input2.declarations);
  const p = restoreNativeComponentPermissions(input2.definition, true), pub = input2.publication;
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  text(pub.pluginVersion, "pluginVersion");
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && matchesMcpEndpoint(pub) && ["codex", "claude", "workbuddy", "product"].includes(pub.host) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && pub.parameters.appId === p.input.scope.AppID && p.toolHash === componentPermissionToolHash, "PermissionPublicationMismatch", "publication");
  return json2(p.arguments);
}
function componentPermissionResponse(input2, requestHash, rawResponse, source2 = "Apply", readActionHash) {
  componentPermissionExecutionArguments(input2);
  sha256(requestHash);
  assertJson(rawResponse);
  let result;
  if (source2 === "Apply")
    result = structuredClone(observeNativeComponentPermissions(input2.definition, rawResponse, true).result);
  else {
    sha256(readActionHash, "readActionHash");
    result = { status: "Unknown", partialReceipts: [], error: { code: "PermissionReadbackUnconfirmed", paths: [], source: "Host", disposition: "manual" } };
    try {
      if (compareNativeComponentPermissionReadback(input2.definition, rawResponse, true).matched)
        result = { status: "Succeeded", partialReceipts: [], actualStatus: "Applied", receipt: { kind: "Applied" } };
    } catch {
    }
  }
  const responseHash = contentHash(rawResponse);
  if (result.status === "Succeeded")
    result.receipt = { kind: "ComponentPermissionAcknowledgement", source: source2 === "Apply" ? "AppliedResponse" : "VerifiedReadback", target: structuredClone(input2.target), requestHash, responseHash, toolHash: componentPermissionToolHash };
  const permissionResponse = { kind: "ComponentPermissionResponse", source: source2, rawResponse: structuredClone(rawResponse), responseHash, ...source2 === "Readback" ? { readActionHash } : {} };
  return deepFreeze({ result, permissionResponse });
}
function validateComponentPermissionResult(input2, requestHash, result) {
  componentPermissionExecutionArguments(input2);
  requireValue(result.partialReceipts.length === 0 && (!result.receipt || result.receipt.kind === "ComponentPermissionAcknowledgement"), "PermissionReceiptMismatch", "receipt");
  if (result.receipt?.kind === "ComponentPermissionAcknowledgement") {
    const r = result.receipt;
    requireValue(same2(r.target, input2.target) && r.requestHash === requestHash && r.toolHash === componentPermissionToolHash && ["AppliedResponse", "VerifiedReadback"].includes(r.source), "PermissionReceiptMismatch", "receipt");
  }
  requireValue(result.status !== "Succeeded" || result.actualStatus === "Applied" && result.receipt?.kind === "ComponentPermissionAcknowledgement", "PermissionReceiptRequired", "result");
}
function validateComponentPermissionResponse(input2, requestHash, result, response2, readActionHash) {
  requireValue(response2, "PermissionResponseRequired", "response");
  exact(response2, ["kind", "source", "rawResponse", "responseHash"], ["readActionHash"], "response");
  requireValue(response2.kind === "ComponentPermissionResponse" && ["Apply", "Readback"].includes(response2.source), "PermissionResponseMismatch", "response");
  requireValue(response2.source === "Readback" ? response2.readActionHash === readActionHash && readActionHash !== void 0 : response2.readActionHash === void 0, "PermissionReadbackActionMismatch", "response");
  const rebuilt = componentPermissionResponse(input2, requestHash, response2.rawResponse, response2.source, response2.readActionHash);
  requireValue(same2(result, rebuilt.result) && same2(response2, rebuilt.permissionResponse), "PermissionResponseMismatch", "response");
  validateComponentPermissionResult(input2, requestHash, result);
}
function componentPermissionReadbackCall(input2) {
  componentPermissionExecutionArguments(input2);
  const target2 = input2.definition.target;
  return nativeComponentPermissionRead({ AppID: target2.AppID, ListSetID: target2.ListSetID }, { Component: target2.Component, ID: target2.ID, ...target2.ParentListID == null ? {} : { ParentListID: target2.ParentListID } }, input2.definition.input.context);
}
function validatePermissionReadbackAction(input2, requestHash, action) {
  const call = componentPermissionReadbackCall(input2), pub = input2.publication;
  requireValue(action.kind === "Read" && same2(action.target, input2.target) && same2(action.binding, { environment: pub.environment, host: pub.host, objectId: "component.permissions", operation: "read", toolName: call.toolName, contractHash: componentPermissionToolHash, adapterBinding: COMPONENT_PERMISSION_BINDING }) && action.artifactHash === requestHash && action.payloadHash === contentHash(json2(call.arguments)) && action.snapshots.length === 0, "PermissionReadbackActionMismatch", "action");
}

// dist/contracts/production-atomic-create.generated.js
var productionAppCreateHash = sha256("sha256:799f208303f57761048df96245019d31d748bac9e8b5978b480df989ce63a123".slice("sha256:".length));
var productionListObjectWriteHash = sha256("sha256:45bc5969754df0a3d9c4fedac111d3a69e0d8db0ff8878757c7c3d622ec2bbf5".slice("sha256:".length));
var productionViewToolHashes = {
  "appbuilder_list_contract": sha256("sha256:8c7f56f19919d8d68b1bb26c1dbb07e4e5ef2e6395ab9a8eb098f593337a81f8".slice("sha256:".length)),
  "appbuilder_list_metadata_get": sha256("sha256:64ba24483ea1bdf63998bc36218d319ec7f1c6db5d4e4b4c3543ccab847ffcbe".slice("sha256:".length)),
  "appbuilder_list_object_get": sha256("sha256:0ae590a69d012f881cddbfca52c9b70974f9015c09256d5471f6cec891779ef0".slice("sha256:".length)),
  "appbuilder_list_object_write": sha256("sha256:45bc5969754df0a3d9c4fedac111d3a69e0d8db0ff8878757c7c3d622ec2bbf5".slice("sha256:".length)),
  "appbuilder_list_objects_list": sha256("sha256:9e8516d22473d879a40c936c9033c53c20ac13f86ab0c44aa2b0a46a2875920f".slice("sha256:".length))
};

// dist/contracts/akagent-save.generated.js
var akAgentSaveContractHash = sha256("f06abc54b9f9c31d51408d767b029c07f54cf88c1ad792edba35c62ffd88d98c");

// dist/contracts/native-agent-copilot.generated.js
var pins = {
  "task": "T25",
  "endpoint": "disabled:test-endpoint",
  "applicationId": "2115949048789471233",
  "appId": 41,
  "sourceListId": "2115956900214738944",
  "sourceSchemaHash": "b7d78f260a4fccbe23c3e192ee4a33038337ba49f45ff25104cdc23768520c79",
  "metadataEvidence": {
    "path": ".ai-builder/test-runs/shared-builder/t23/20261107-data-report/reads.safe.json",
    "contentHash": "2adc92d0933fb4aa66e1c37a4e43c4a17123363fef506be1af7c93e2b38411fc"
  },
  "release": {
    "formatVersion": "1.0",
    "resourceVersion": "historical-752fc8469785f581f9b73ac13dbc9112a0f1fc6c8aa80a23ed5e0d6f92c84458",
    "packageSha256": "31b3dd3870eed6ea6518e8c2927631de2fe850a658ebabd9d7b2362a00b0b58a",
    "manifestSha256": "ca42f28fca2e82907a3c89d4f718983e86fd4b8f25dc902f468f391fbc8dc0b6",
    "sourceRevision": "7baf5e2006455c2d3e3e568ba9cad6d383d00140",
    "sdkVersion": "0.1.0",
    "protocolVersion": "1.0"
  },
  "resourceHashes": {
    "samples/akagent/components/subtype-3.json": "a137b004002ff0406da65a2897d5f66492e2082078c3d64dcb87921ddf77c2e9",
    "schemas/akagent/components/subtype-3.schema.json": "7e326ae15db9b20f2f24180693933d21ac4e76c2e4754c47e86bd289e27ab862",
    "schemas/akagent/components/variable-value.schema.json": "dee63650e144881c467b15ce07008aa8e4fc05b7544f2c0b9b1da72a2dea2882",
    "schemas/akagent/schema.json": "87957d279bd4c232d1ad308b2be002282afa85674fc913113d619d300c991df5"
  },
  "evidenceHashes": {
    "reads.json": "36767e94d649fac37b931e9b7e2d0e0931cc573c113e3e49634867eff613bb89",
    "tool-declarations.json": "aa5a6b10bed6ea8baca986f1442560eff719295929bdc42be249c16707889d19",
    "selected-list.json": "def6aa6c1f133c5b2906b9e50f16747259576d1fcc9a5765dfefa0140d500063",
    "policy.json": "8538f43f97cc4387a7698efe88be1357ec1ca443ad32caf83602cd2489d6eea9"
  },
  "tools": {
    "mcp__yeeflow_mcp__appbuilder_component_contract": {
      "declaration": 'Returns the static JSON payload contract required by appbuilder_component_save for a component type. It does not depend on application data, so it is available when the application has no components.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_contract(args: { componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ PayloadProperty: string | null; PayloadType: string | null; Schema: unknown; Type: string | null; }>>; };\n```',
      "declarationHash": "5bf64011cb8f07e4979317824ca22098baa3fe00f085aee99e3a0d22be2aae15"
    },
    "mcp__yeeflow_mcp__appbuilder_component_get": {
      "declaration": 'Gets the complete definition of one App Builder component. The response data is a JSON object.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_get(args: { applicationId: string; componentId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: unknown; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "cfa5fb3a3c5e6239ca8188d6f7b050082e9a4ff7d6c02c8e84dc9f99fd2e61e6"
    },
    "mcp__yeeflow_mcp__appbuilder_component_list": {
      "declaration": 'Lists components in an application for one component type.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_list(args: { applicationId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: Array<{\n  // Component ID.\n  ID?: string;\n  // Component name.\n  Name?: string | null;\n}> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "2404f23a112f14d7fa91acc73d487d9fb1b39feeaede65943c2d5534d1ff657d"
    },
    "mcp__yeeflow_mcp__appbuilder_component_permissions_apply": {
      "declaration": 'Replaces the complete permission configuration after application-administration and identity checks. Read permissions_get first and preserve unedited settings. configuration.Type selects ApplicationRoles, ListRoles, ReportRoles, LayoutRoles, WorkflowActions or DeploymentAccess, matching component. Supply complete memberships for the selected mode. ListRoles BreakInherit=false discards supplied DirectGrants. Null does not mean preserve; empty memberships can revoke access. Application groups must include GroupScope=Application and matching GroupApplication; global groups use Global. Inspect returned Status Applied/Rejected/Failed/Unknown; Unknown must be reconciled by reading permissions before any retry. ApprovalForm supports approval Workflow only; View requires parentListId.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_permissions_apply(args: { applicationId: string; component: "ApprovalForm" | "DataList" | "DocumentLibrary" | "DataReport" | "FormReport" | "Dashboard" | "View" | "CopilotDeployment" | "Application"; componentId: string; configuration: { DirectGrants: unknown; Type: "ApplicationRoles"; } | { BreakInherit: boolean; DirectGrants?: unknown; Type: "ListRoles"; } | { BreakInherit: boolean; DirectGrants: unknown; Export: unknown; Type: "ReportRoles"; } | { DirectGrants: unknown; IsRestricted: boolean; Type: "LayoutRoles"; } | { Submit: unknown; Type: "WorkflowActions"; ViewApplication: unknown; } | { Mode: "Application" | "Custom"; Read: unknown; Type: "DeploymentAccess"; }; parentListId?: string; }): Promise<CallToolResult<{ Error?: { Code: string; Message: string; } | null; Status: "Applied" | "Rejected" | "Failed" | "Unknown"; }>>; };\n```',
      "declarationHash": "36129d11506a49a10d853ead39198e82d7668a39e5b44b42d13bc32c587e88dd"
    },
    "mcp__yeeflow_mcp__appbuilder_component_permissions_get": {
      "declaration": 'Reads complete direct and inherited permissions for a target in the application. Component selects Application, DataList, DocumentLibrary, DataReport, FormReport, Dashboard, View, ApprovalForm (approval Workflow only), or CopilotDeployment. CopilotDeployment resolves the actual authorized application by deployment ID; use the returned Target for application-scoped groups. View requires parentListId; other types forbid it. Application componentId must equal applicationId. AppID and user identity come from the server. Scheduled Workflows have no Submit/ViewApplication action-permission configuration.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_permissions_get(args: { applicationId: string; component: "ApprovalForm" | "DataList" | "DocumentLibrary" | "DataReport" | "FormReport" | "Dashboard" | "View" | "CopilotDeployment" | "Application"; componentId: string; parentListId?: string; }): Promise<CallToolResult<{ Configuration: { DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Type: "ApplicationRoles"; } | { BreakInherit: boolean; DirectGrants?: unknown; Type: "ListRoles"; } | { BreakInherit: boolean; DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Export: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Disabled" | "AllViewers" | "Selected"; }; Type: "ReportRoles"; } | { DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; IsRestricted: boolean; Type: "LayoutRoles"; } | { Submit: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Unrestricted" | "Selected"; }; Type: "WorkflowActions"; ViewApplication: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Unrestricted" | "Selected"; }; } | { Mode: "Application" | "Custom"; Read: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Type: "DeploymentAccess"; }; InheritedFrom?: { AppID: number; ListSetID: string; } | null; InheritedGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Target: { AppID: number; Component: "ApprovalForm" | "DataList" | "DocumentLibrary" | "DataReport" | "FormReport" | "Dashboard" | "View" | "CopilotDeployment" | "Application"; ID: string; ListSetID: string; ParentListID?: string | null; }; }>>; };\n```',
      "declarationHash": "2e3dd51c94b6830e0695ee5ac6e7c08b21831c29eab4e9b0e7379b1690801385"
    },
    "mcp__yeeflow_mcp__appbuilder_component_publish": {
      "declaration": 'Publishes the current saved Workflow, DataReport, AIAgent, Copilot or CustomService in an application after administration/ownership checks. Workflow subtype is read from storage; types 1/2/3 are supported. Inspect Status: Published confirms definition publication; Failed is a known failure; Unknown requires state reconciliation before retrying. Publishing does not run workflows, refresh report data or deploy a Copilot to another app. CopilotDeployment publishing is not supported here.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_publish(args: { applicationId: string; kind: "Workflow" | "DataReport" | "AIAgent" | "Copilot" | "CustomService"; resourceId: string; }): Promise<CallToolResult<{ Code?: string | null; Message?: string | null; ResourceId: string | null; Status: "Published" | "Failed" | "Unknown"; }>>; };\n```',
      "declarationHash": "e552953cf80a49010231a628bdf984800240d56da0d1705ba8d5fe4f845dcd26"
    },
    "mcp__yeeflow_mcp__appbuilder_component_save": {
      "declaration": 'Creates or saves an App Builder component. detail must be a JSON object. For creation, first call appbuilder_component_contract to obtain the type contract; it is available even when no component exists. For updates, first call appbuilder_component_get and preserve fields not being changed. When deleteMissing is true, existing data missing from the submitted component is deleted; the default is false.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_save(args: {\n  applicationId: string;\n  componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService";\n  deleteMissing?: boolean;\n  // Component definition. Fields must be a non-empty array for DataList, Document, FormNewReport, and DataReport.\n  detail: { [key: string]: unknown; };\n}): Promise<CallToolResult<{ Data?: boolean; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "59c84c2f73195266bc71b9a458ec762050b3d7a85571ebd980c217fe04f3dc1a"
    },
    "mcp__yeeflow_mcp__appbuilder_component_types": {
      "declaration": "Lists the supported App Builder component types. Call this before managing an unfamiliar component.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_types(args: { [key: string]: unknown; }): Promise<CallToolResult<{ result: Array<string>; }>>; };\n```",
      "declarationHash": "5958ad0e1f4c156d071d35bbf79d34f46ad63ed6e44a5f7c69e39c5b16216e8c"
    },
    "mcp__yeeflow_mcp__appbuilder_copilot_deploy": {
      "declaration": 'Requires management of source and target applications and a published source Copilot. Omit deploymentId only for creation, which requires Disabled and never updates an existing deployment. Configure access with component_permissions_get/apply (CopilotDeployment), then enable using the returned deploymentId. Every update requires deploymentId, read exactly and checked against source/target before writing; capped lists are never used to decide existence. Updates retain complete permissions and settings; only status changes. Deployment uses the source published definition, not a pinned release version. Deployed confirms ID/source/target/status and permission read-back; Unknown requires reconciliation before retry. Creation and enabling are separate operations; this is not atomic or idempotent.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_copilot_deploy(args: { deploymentId?: string; sourceApplicationId: string; sourceCopilotId: string; status: "Disabled" | "Enabled"; targetApplicationId: string; }): Promise<CallToolResult<{ Deployment?: { Id: string | null; Name: string | null; SourceCopilotId: string | null; Status: "Disabled" | "Enabled"; TargetApplicationId: string | null; } | null; DeploymentId: string | null; Message?: string | null; Permissions?: { Configuration: { DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Type: "ApplicationRoles"; } | { BreakInherit: boolean; DirectGrants?: unknown; Type: "ListRoles"; } | { BreakInherit: boolean; DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Export: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Disabled" | "AllViewers" | "Selected"; }; Type: "ReportRoles"; } | { DirectGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; IsRestricted: boolean; Type: "LayoutRoles"; } | { Submit: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Unrestricted" | "Selected"; }; Type: "WorkflowActions"; ViewApplication: { Members: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Mode: "Unrestricted" | "Selected"; }; } | { Mode: "Application" | "Custom"; Read: Array<{ GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }>; Type: "DeploymentAccess"; }; InheritedFrom?: { AppID: number; ListSetID: string; } | null; InheritedGrants: Array<{ Principal: { GroupApplication?: { AppID: number; ListSetID: string; } | null; GroupScope?: "Application" | "Global" | null; ID?: string | null; Kind: "User" | "Organization" | "Group" | "Everyone"; Name?: string | null; }; Role: "Read" | "Write" | "Manage"; }>; Target: { AppID: number; Component: "ApprovalForm" | "DataList" | "DocumentLibrary" | "DataReport" | "FormReport" | "Dashboard" | "View" | "CopilotDeployment" | "Application"; ID: string; ListSetID: string; ParentListID?: string | null; }; } | null; Status: "Deployed" | "Unknown"; }>>; };\n```',
      "declarationHash": "914aad48ccfa5959fb68dfdc8a73e9e4ef41cd59a0e6a7e97935421d85d56181"
    },
    "mcp__yeeflow_mcp__appbuilder_copilot_deployments_list": {
      "declaration": 'Lists deployments in the authorized target application, optionally filtering sourceCopilotId. Native results are limited without pagination/count; IsComplete=false means absence does not prove no deployment exists. IDs are strings. No Copilot prompt/settings are returned.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_copilot_deployments_list(args: { applicationId: string; sourceCopilotId?: string; }): Promise<CallToolResult<{ IsComplete?: boolean; Items: Array<{ Id: string | null; Name: string | null; SourceCopilotId: string | null; Status: "Disabled" | "Enabled"; TargetApplicationId: string | null; }> | null; }>>; };\n```',
      "declarationHash": "922b8e724946bc71efc6de0d0408f5bd88d8f75cc62a3b1c8376df6031bf4c3c"
    },
    "mcp__yeeflow_mcp__appbuilder_resource_contract": {
      "declaration": 'Returns the static JSON array item contract required by appbuilder_resource_save for a resource type. It does not depend on application data, so it is available when the application has no resources.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_resource_contract(args: { resourceType: "Theme" | "Component" | "Group" | "Credential" | "Tag" | "Metadata" | "Connection"; }): Promise<CallToolResult<{ PayloadProperty: string | null; PayloadType: string | null; Schema: unknown; Type: string | null; }>>; };\n```',
      "declarationHash": "2d09ee2934123cab6a05e955a0f1c73ba7c58a06d50c8110ce9ef84fa10424f9"
    }
  },
  "nativeSchemas": {
    "AIAgent": {
      "Type": "object",
      "Properties": {
        "ID": {
          "Type": "string",
          "Format": "Int64",
          "Description": "ID generated using the Snowflake algorithm."
        },
        "Name": {
          "Type": "string",
          "Format": "String"
        },
        "Description": {
          "Type": "string",
          "Format": "String"
        },
        "Type": {
          "Type": "string",
          "Enum": [
            "Agent",
            "Copilot"
          ]
        },
        "IconUrl": {
          "Type": "string",
          "Format": "String"
        },
        "Settings": {
          "Type": "string",
          "Format": "String"
        },
        "Draft": {
          "Type": "string",
          "Format": "String"
        },
        "Attr": {
          "Type": "string",
          "Format": "String"
        },
        "Status": {
          "Type": "string",
          "Enum": [
            "Disabled",
            "Enabled"
          ]
        },
        "IsPublished": {
          "Type": "boolean"
        },
        "Publisher": {
          "Type": "string",
          "Format": "Int64"
        },
        "PublishDate": {
          "Type": "string",
          "Format": "DateTime"
        },
        "Components": {
          "Type": "array",
          "Items": {
            "Type": "object",
            "Properties": {
              "ID": {
                "Type": "string",
                "Format": "Int64",
                "Description": "ID generated using the Snowflake algorithm."
              },
              "Type": {
                "Type": "string",
                "Enum": [
                  "Knowledge",
                  "Tool"
                ]
              },
              "SubType": {
                "Type": "string",
                "Enum": [
                  "Default",
                  "RunAgent",
                  "StartWorkflow",
                  "QueryItems",
                  "AddItem",
                  "EditItem",
                  "DeleteItem",
                  "CallAPI",
                  "CallRestAPI",
                  "InvokeService",
                  "AccessAppResources",
                  "GenerateDocument"
                ]
              },
              "NameDescType": {
                "Type": "string",
                "Enum": [
                  "Custom",
                  "UseSourceSync"
                ]
              },
              "IconUrl": {
                "Type": "string",
                "Format": "String"
              },
              "Name": {
                "Type": "string",
                "Format": "String"
              },
              "Description": {
                "Type": "string",
                "Format": "String"
              },
              "Status": {
                "Type": "string",
                "Enum": [
                  "Disabled",
                  "Enabled"
                ]
              },
              "Settings": {
                "Type": "string",
                "Format": "String"
              },
              "Source": {
                "Type": "string",
                "Format": "String"
              },
              "Attr": {
                "Type": "string",
                "Format": "String"
              },
              "Errors": {
                "Type": "string",
                "Format": "String"
              }
            }
          }
        }
      }
    },
    "Copilot": {
      "Type": "object",
      "Properties": {
        "ID": {
          "Type": "string",
          "Format": "Int64",
          "Description": "ID generated using the Snowflake algorithm."
        },
        "Name": {
          "Type": "string",
          "Format": "String"
        },
        "Description": {
          "Type": "string",
          "Format": "String"
        },
        "Type": {
          "Type": "string",
          "Enum": [
            "Agent",
            "Copilot"
          ]
        },
        "IconUrl": {
          "Type": "string",
          "Format": "String"
        },
        "Settings": {
          "Type": "string",
          "Format": "String"
        },
        "Draft": {
          "Type": "string",
          "Format": "String"
        },
        "Attr": {
          "Type": "string",
          "Format": "String"
        },
        "Status": {
          "Type": "string",
          "Enum": [
            "Disabled",
            "Enabled"
          ]
        },
        "IsPublished": {
          "Type": "boolean"
        },
        "Publisher": {
          "Type": "string",
          "Format": "Int64"
        },
        "PublishDate": {
          "Type": "string",
          "Format": "DateTime"
        },
        "Components": {
          "Type": "array",
          "Items": {
            "Type": "object",
            "Properties": {
              "ID": {
                "Type": "string",
                "Format": "Int64",
                "Description": "ID generated using the Snowflake algorithm."
              },
              "Type": {
                "Type": "string",
                "Enum": [
                  "Knowledge",
                  "Tool"
                ]
              },
              "SubType": {
                "Type": "string",
                "Enum": [
                  "Default",
                  "RunAgent",
                  "StartWorkflow",
                  "QueryItems",
                  "AddItem",
                  "EditItem",
                  "DeleteItem",
                  "CallAPI",
                  "CallRestAPI",
                  "InvokeService",
                  "AccessAppResources",
                  "GenerateDocument"
                ]
              },
              "NameDescType": {
                "Type": "string",
                "Enum": [
                  "Custom",
                  "UseSourceSync"
                ]
              },
              "IconUrl": {
                "Type": "string",
                "Format": "String"
              },
              "Name": {
                "Type": "string",
                "Format": "String"
              },
              "Description": {
                "Type": "string",
                "Format": "String"
              },
              "Status": {
                "Type": "string",
                "Enum": [
                  "Disabled",
                  "Enabled"
                ]
              },
              "Settings": {
                "Type": "string",
                "Format": "String"
              },
              "Source": {
                "Type": "string",
                "Format": "String"
              },
              "Attr": {
                "Type": "string",
                "Format": "String"
              },
              "Errors": {
                "Type": "string",
                "Format": "String"
              }
            }
          }
        }
      }
    }
  },
  "saveSemantics": {
    "nativeSubmit": false,
    "safeDraftProven": false,
    "formalIdentityConfirmed": false,
    "actualReceipt": "Boolean",
    "noReadback": true
  },
  "knowledgeIds": []
};
var native_agent_copilot_generated_default = pins;

// dist/runtime/akagent-execution.js
deepFreeze(native_agent_copilot_generated_default);
var same3 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var json3 = (v) => {
  assertJson(v);
  return v;
};
function validateFixedAkAgentResources(resources) {
  validateAkAgentResources(resources);
}
function validateFixedAkAgentInput(input2, kind2) {
  object(input2, "input");
  object(input2.target, "target");
  validateAkAgentReferences(input2.references, input2.target);
  requireValue(input2.references.knowledge.every((k) => k.proof === "OfflineFixture"), "AkAgentKnowledgeProofUnconfirmed", "references/knowledge");
  requireValue(input2.kind === kind2 && input2.target.applicationId === input2.target.listSetId, "AkAgentAdapterTargetMismatch", "input");
}
function encodeValidatedAkAgentCandidate(candidate3, agentKind) {
  validateOfflineAkAgentCandidate(candidate3);
  const kind2 = agentKind ?? candidate3.agentKind;
  validateFixedAkAgentInput(candidate3.input, kind2);
  validateFixedAkAgentResources(candidate3.input.resources);
  const schema = native_agent_copilot_generated_default.nativeSchemas[kind2], carrier = encodeAkAgentCandidate(candidate3, schema);
  return deepFreeze({ prepared: candidate3, carrier, projectionIgnored: validateAkAgentCarrier(carrier, kind2, schema), status: "OfflineHardValidatedCandidateAndCodec" });
}
var AKAGENT_EXECUTION_BINDINGS = deepFreeze({ AIAgent: "codex-local-agent-t25-v1", Copilot: "codex-local-copilot-t25-v1" });
function isAkAgentBinding(binding2) {
  return Object.values(AKAGENT_EXECUTION_BINDINGS).some((b) => b === binding2);
}
var akAgentObjectId = (kind2) => kind2 === "AIAgent" ? "agent.definition" : "copilot.definition";
var akAgentSaveToolHash = sha256(native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_save")].declarationHash);
var akAgentNativeFactsHash = contentHash(json3(native_agent_copilot_generated_default.nativeSchemas));
function prepareNativeAkAgentUpdate(prepared2) {
  const encoded = encodeValidatedAkAgentCandidate(prepared2);
  requireValue(prepared2.operation === "Update" && "baseline" in prepared2.input, "AkAgentUpdateBaselineRequired", "prepared");
  const request = { applicationId: prepared2.input.target.applicationId, componentType: prepared2.agentKind, deleteMissing: false, detail: encoded.carrier };
  return deepFreeze({
    kind: "NativeAkAgentUpdateCandidate",
    agentKind: prepared2.agentKind,
    operation: "Update",
    target: structuredClone(prepared2.input.target),
    baseline: structuredClone(prepared2.input.baseline.carrier),
    request,
    requestHash: contentHash(json3(request)),
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false
  });
}
function akAgentExecutionArguments(value) {
  const input2 = checkedAkAgentExecutionInput(value), pub = input2.publication;
  assertResourceReleaseIdentity(input2.resourceRelease);
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && input2.nativeFactsHash === akAgentNativeFactsHash, "AkAgentExecutionPublicationMismatch", "publication/release/facts");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const [path2] of AKAGENT_RESOURCE_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  const rebuilt = prepareNativeAkAgentUpdate(input2.preparation);
  requireValue(same3(rebuilt, input2.definition), "AkAgentNativeCandidateMismatch", "definition");
  return json3(rebuilt.request);
}
function akAgentSimulationResponse(rawResponse, kind2) {
  requireValue(isAkAgentKind(kind2), "AkAgentKindInvalid", "kind");
  assertAkAgentSecretFree(rawResponse);
  const b = object(rawResponse, "response");
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: { code: "AkAgentIdentityReceiptUnconfirmed", paths: [], source: "Transport", disposition: "manual" },
    ...typeof b.Status === "number" || typeof b.Status === "string" ? { actualStatus: b.Status } : {}
  };
  return deepFreeze({ result, akAgentResponse: { kind: "AkAgentSimulationResponse", agentKind: kind2, rawResponse: structuredClone(rawResponse), responseHash: contentHash(rawResponse) } });
}
function validateAkAgentResult(result) {
  requireValue(result.status !== "Succeeded" && result.receipt === void 0 && result.partialReceipts.length === 0, "AkAgentIdentityReceiptUnconfirmed", "result");
}
function validateAkAgentSimulationResponse(result, response2, kind2) {
  requireValue(response2, "AkAgentSimulationResponseRequired", "response");
  exact(response2, ["kind", "agentKind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = akAgentSimulationResponse(response2.rawResponse, kind2);
  requireValue(same3(rebuilt.result, result) && same3(rebuilt.akAgentResponse, response2), "AkAgentSimulationResponseMismatch", "response");
}

// dist/runtime/akagent-save.js
deepFreeze(native_agent_copilot_generated_default);
var json4 = (v) => {
  assertJson(v);
  return v;
};
var same4 = (a, b) => canonicalJson(json4(a)) === canonicalJson(json4(b));
var AKAGENT_SAVE_BINDINGS = deepFreeze({ AIAgent: "codex-native-agent-t25-save-v1", Copilot: "codex-native-copilot-t25-save-v1" });
var isAkAgentSaveBinding = (binding2) => Object.values(AKAGENT_SAVE_BINDINGS).some((b) => b === binding2);
var akAgentExecutionBinding = (input2) => isNativeAkAgentSaveInput(input2) ? AKAGENT_SAVE_BINDINGS[input2.objectKind] : AKAGENT_EXECUTION_BINDINGS[input2.objectKind];
var anyAkAgentExecutionArguments = (input2) => isNativeAkAgentSaveInput(input2) ? akAgentSaveExecutionArguments(input2) : akAgentExecutionArguments(input2);
function isNativeAkAgentSaveInput(v) {
  return !!v && ["AIAgent", "Copilot"].includes(v.objectKind) && "definition" in v && v.definition?.kind === "NativeAkAgentSaveCandidate";
}
function prepareAkAgentSave(p, resources) {
  requireValue(!(p.kind === "AkAgentSaveCreate" && p.create.kind === "Copilot" && p.create.modelSelection), "AkAgentModelUseScopedDefinition", "modelSelection");
  const domain = prepareAkAgentNativeDomain(p, resources), base2 = domain.base, t = base2.input.target, kind2 = base2.agentKind;
  validateFixedAkAgentInput(base2.input, kind2);
  validateFixedAkAgentResources(resources);
  requireValue(base2.input.references.knowledge.length === 0 && base2.input.references.lists.every((list) => list.proof === "McpListMetadata"), "AkAgentNativeBindingOutsideScope", "references");
  if (p.kind === "AkAgentSaveCreate")
    requireValue(p.create.bindings.every((binding2) => binding2.kind === "QueryItems") && domain.definition.Components.every((component) => component.Type === 2 && component.SubType === 3), "AkAgentNativeBindingOutsideScope", "bindings");
  else {
    requireValue(p.update.edits.every((edit) => !["AddVariable", "Suggestions", "Capabilities", "AddQueryItems", "ConfigureQueryItems"].includes(edit.kind)), "AkAgentNativeBindingOutsideScope", "edits");
    requireValue(same4(base2.definition.Components, p.update.baseline.definition.Components), "AkAgentNativeComponentInitializationRequired", "components");
  }
  const schema = native_agent_copilot_generated_default.nativeSchemas[kind2];
  let detail2 = structuredClone(encodeAkAgentCandidate(base2, schema));
  if (p.kind === "AkAgentSaveCreate") {
    const alloc = p.allocation, list = p.components, contract4 = p.contract;
    const ids = [t.agentId, ...domain.definition.Components.map((c) => c.ID)], returned = parseMcpBody({ content: alloc.content ?? [] });
    requireValue(ids.every((id3) => id3.length >= 16) && new Set(ids).size === ids.length && alloc.isError !== true && same4(returned, ids) && same4(alloc.structuredContent, { result: ids }), "AkAgentSaveAllocationMismatch", "allocation");
    const b = object(parseMcpBody(list), "components"), shape = object(parseMcpBody(contract4), "contract");
    requireValue(list.isError !== true && b.Status === 0 && Array.isArray(b.Data) && typeof b.TotalCount === "number" && b.TotalCount === b.Data.length && !b.Data.some((e) => object(e, "entry").ID === t.agentId || String(object(e, "entry").Name).trim().toLowerCase() === base2.definition.Name.trim().toLowerCase()), "AkAgentSaveAlreadyExists", "components");
    requireValue(contract4.isError !== true && shape.Type === kind2 && shape.PayloadProperty === "detail" && shape.PayloadType === "AppAgentInfo", "AkAgentSaveContractMismatch", "contract");
  } else {
    requireValue(p.update.baseline.proof === "McpOwnBaseline", "AkAgentSaveNativeBaselineRequired", "baseline");
    const raw2 = p.baselineRead, b = object(parseMcpBody(raw2), "baselineRead");
    requireValue(raw2.isError !== true && b.Status === 0 && same4(decodeAkAgentCarrier(b.Data, kind2, schema), p.update.baseline.carrier), "AkAgentSaveBaselineReadMismatch", "baselineRead");
    requireValue(base2.diff.length > 0, "AkAgentSaveUpdateUnchanged", "edits");
    if (p.activateQueryItems) {
      detail2.Status = "Enabled";
      detail2.Components[0].Status = "Enabled";
    }
  }
  validateAkAgentCarrier(detail2, kind2, schema);
  requireValue(same4(akAgentDefinitionFromCarrier(detail2, kind2, schema), domain.definition), "AkAgentSaveMappingLoss", "carrier");
  const request = { applicationId: t.applicationId, componentType: kind2, deleteMissing: false, detail: detail2 };
  return deepFreeze({
    kind: "NativeAkAgentSaveCandidate",
    agentKind: kind2,
    operation: base2.operation,
    target: structuredClone(t),
    construction: structuredClone(p),
    domain,
    request,
    requestHash: contentHash(json4(request)),
    saveContractHash: akAgentSaveContractHash,
    nativeSubmit: true
  });
}
function akAgentSaveExecutionArguments(value) {
  const input2 = checkedAkAgentNativeSaveInput(value), pub = input2.publication;
  assertResourceReleaseIdentity(input2.resourceRelease);
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && Number.isInteger(pub.parameters.appId) && pub.parameters.appId > 0 && pub.parameters.appId <= 999 && input2.nativeFactsHash === akAgentNativeFactsHash, "AkAgentSavePublicationMismatch", "publication/release");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const r of input2.resources)
    requireValue(scopeAllows(r.relativePath, scopes), "ResourceScopeDenied", r.relativePath);
  const rebuilt = prepareAkAgentSave(input2.definition.construction, input2.resources);
  requireValue(same4(rebuilt, input2.definition), "AkAgentSaveCandidateMismatch", "candidate");
  return json4(rebuilt.request);
}
function akAgentSaveResponse(input2, requestHash, rawResponse) {
  akAgentSaveExecutionArguments(input2);
  const result = { status: "Unknown", partialReceipts: [], error: { code: "AkAgentSaveNotConfirmed", paths: [], source: "Transport", disposition: "manual" } };
  try {
    const raw2 = rawResponse, b = object(parseMcpBody(raw2), "response");
    if (typeof b.Status === "number" || typeof b.Status === "string")
      result.actualStatus = b.Status;
    exact(b, ["Status", "Data"], ["Message", "TotalCount"], "response");
    if (raw2.isError !== true && b.Status === 0 && b.Data === true) {
      result.status = "Succeeded";
      delete result.error;
      const t = input2.target;
      result.receipt = {
        kind: "AkAgentSaveAcknowledgement",
        source: "CompletedAkAgentSaveAndPreservedRequest",
        agentKind: t.kind,
        applicationId: int64(t.applicationId),
        listSetId: int64(t.listSetId),
        appId: t.appId,
        workspaceId: t.workspaceId,
        agentId: int64(t.agentId),
        componentIds: input2.definition.request.detail.Components.map((c) => int64(c.ID)),
        requestHash: sha256(requestHash),
        responseHash: contentHash(rawResponse),
        saveContractHash: akAgentSaveContractHash
      };
    }
  } catch {
  }
  return deepFreeze({ result, akAgentSaveResponse: {
    kind: "AkAgentSaveResponse",
    agentKind: input2.objectKind,
    rawResponse: structuredClone(rawResponse),
    responseHash: contentHash(rawResponse)
  } });
}
function validateAkAgentSaveResult(input2, requestHash, result) {
  akAgentSaveExecutionArguments(input2);
  const r = result.receipt, t = input2.target;
  requireValue(result.partialReceipts.length === 0 && (!r || r.kind === "AkAgentSaveAcknowledgement"), "AkAgentSaveReceiptMismatch", "receipt");
  if (r?.kind === "AkAgentSaveAcknowledgement")
    requireValue(r.source === "CompletedAkAgentSaveAndPreservedRequest" && r.agentKind === input2.objectKind && r.applicationId === t.applicationId && r.listSetId === t.listSetId && r.appId === t.appId && r.workspaceId === t.workspaceId && r.agentId === t.agentId && same4(r.componentIds, input2.definition.request.detail.Components.map((c) => c.ID)) && r.requestHash === requestHash && r.saveContractHash === akAgentSaveContractHash, "AkAgentSaveReceiptMismatch", "receipt");
  requireValue(result.status !== "Succeeded" || result.actualStatus === 0 && r?.kind === "AkAgentSaveAcknowledgement", "AkAgentSaveReceiptRequired", "result");
}
function validateAkAgentSaveResponse(input2, requestHash, result, response2) {
  requireValue(response2, "AkAgentSaveResponseRequired", "response");
  exact(response2, ["kind", "agentKind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = akAgentSaveResponse(input2, requestHash, response2.rawResponse);
  requireValue(same4(rebuilt.result, result) && same4(rebuilt.akAgentSaveResponse, response2), "AkAgentSaveResponseMismatch", "response");
  validateAkAgentSaveResult(input2, requestHash, result);
}
function preserved(actual, expected, path2 = "") {
  if (same4(actual, expected))
    return;
  requireValue(actual !== null && expected !== null && typeof actual === "object" && typeof expected === "object" && Array.isArray(actual) === Array.isArray(expected), "AkAgentSavedBaselineChanged", path2);
  if (Array.isArray(expected))
    requireValue(actual.length === expected.length, "AkAgentSavedBaselineChanged", path2);
  for (const [key2, v] of Object.entries(expected)) {
    requireValue(Object.hasOwn(actual, key2), "AkAgentSavedBaselineChanged", path2 + "/" + key2);
    preserved(actual[key2], v, path2 + "/" + key2);
  }
}
function validateAkAgentSaveParent(input2, own, baseline) {
  if (input2.operation === "Create")
    return;
  const p = input2.definition.construction;
  requireValue(p.kind === "AkAgentSaveUpdate", "AkAgentSaveOwnCreateRequired", "construction");
  const check2 = (saved, ref, operation4) => {
    exact(ref, ["stepKey", "attempt", "requestHash"], [], "savedStep");
    requireValue(saved && saved.definition.operation === operation4 && saved.definition.objectKind === input2.objectKind && saved.definition.stepKey === ref.stepKey && saved.attempt === ref.attempt && saved.requestHash === ref.requestHash && same4(saved.definition.target, input2.target) && same4(saved.confirmedIds, [input2.target.agentId, ...input2.definition.request.detail.Components.map((c) => c.ID)]), "AkAgentSaveOwnParentMismatch", "parent");
  };
  check2(own, p.confirmedCreate, "Create");
  if (p.baselineParent)
    check2(baseline, p.baselineParent, "Update");
  const prior = (p.baselineParent ? baseline : own).sourceSchema;
  requireValue(prior.kind === "NativeAkAgentSaveCandidate" && prior.saveContractHash === akAgentSaveContractHash, "AkAgentSaveOwnParentMismatch", "prior");
  const expected = akAgentDefinitionFromCarrier(prior.request.detail, input2.objectKind, native_agent_copilot_generated_default.nativeSchemas[input2.objectKind]);
  preserved(p.update.baseline.definition, expected);
}

// dist/contracts/native-dashboard.generated.js
var pins2 = {
  "task": "T24",
  "endpoint": "disabled:test-endpoint",
  "applicationId": "2115949048789471233",
  "sourceListId": "2115956900214738944",
  "sourceFieldIds": [
    "2118594465856741376",
    "2118594465856741377"
  ],
  "sourceSchemaHash": "b7d78f260a4fccbe23c3e192ee4a33038337ba49f45ff25104cdc23768520c79",
  "metadataEvidence": {
    "path": ".ai-builder/test-runs/shared-builder/t23/20261107-data-report/reads.safe.json",
    "contentHash": "2adc92d0933fb4aa66e1c37a4e43c4a17123363fef506be1af7c93e2b38411fc"
  },
  "release": {
    "formatVersion": "1.0",
    "sdkVersion": "0.1.0",
    "protocolVersion": "1.0",
    "resourceVersion": "historical-a1bdd2e886cf3b2fd64ec7e3920e966fd1d92b5468ce6f0358ef77ba70f8c2bc",
    "sourceRevision": "ee7fa56e6fd6268abc13cd59dee96c00c80a63a2",
    "packageSha256": "b98dca340072457d9f3b63c98a0cad802ce389e3f84d59594457dab2362733ff",
    "manifestSha256": "90e8818c702bbdb4eb9db7c29afee6e9965caac11e0c45721f499bb0b5c596f8"
  },
  "resourceHashes": {
    "schemas/dashboard/form/schema.json": "f0dbc32826d1870b9d59f992b89b458b26d25fcf98d316847f3de97ed3f4345e",
    "schemas/data-filter/schema.json": "9129392d238b0e87fe47b2cafdb409e927b694ec4584d07584dfca7538517d50",
    "schemas/control/collection/schema.json": "857f57a2fc238e25ff7ad36e536fc544308978d9cb2c69d04805c57cbe82f79b",
    "schemas/control/dynamic-field/schema.json": "a826bd736063bcefadfae5bc98d2c6b449a14fd09ca008a8c79e9bdd15a4d331",
    "schemas/control/summary/schema.json": "4841e1db73d7abba11dceee6e11385abac72b318d9222cf363a9b7f819a6cf54",
    "schemas/control/dashboard-chart/schema.json": "6a47a4cc748ab90c834daf329abe905ca8ad6c93dd7a4aae7e1e302e494e0791",
    "schemas/control/container/schema.json": "e86e6de030308a5a449f6c91884a11a23974c0e07e8867bc3ee429d5846fb3d3",
    "schemas/control/heading/schema.json": "83c848efdc23f96aea7c0318f7297f35aa95642085556d21ffe14ff6b2dc51e5",
    "schemas/action/step/setvar/schema.json": "80acbfa3fae470fb972982b9e591d16ed8d7ad0a4e7156f7d8d669e311668394",
    "samples/dashboard/layout/section-template-1-column.json": "6129f5645d5d3657690483f508010c2dd6a291dbc263af98f1b193b08cd53589",
    "samples/control/collection/default.json": "2f7ced2edb0de6b03adc6db604de1f35ed149b1a1bbee3590013677fa8af98a5",
    "samples/control/summary/default.json": "19ae503587f224cb3291be53415d0d1edc46d2b93b79d71f85df06103b6dffd9",
    "samples/control/dashboard-chart/default.json": "e5755b36cb17bbfe638ce948d6b584cb9da111ebfda790721cbf4e4ff3dd6ec4",
    "schemas/control/shared/preconditions-4ae9c342.json": "d69bb1e4bb0559abf1e7cda1ef45f6fe33566de5c11d75480ccad1a8b6cbbbed"
  },
  "schema": {
    "Type": "object",
    "Properties": {
      "ListID": {
        "Type": "string",
        "Format": "Int64"
      },
      "LayoutID": {
        "Type": "string",
        "Format": "Int64",
        "Description": "ID generated using the Snowflake algorithm."
      },
      "Type": {
        "Type": "number",
        "Format": "Int32"
      },
      "Title": {
        "Type": "string",
        "Format": "String"
      },
      "LayoutView": {
        "Type": "string",
        "Format": "String"
      },
      "Ext1": {
        "Type": "string",
        "Format": "String"
      },
      "Ext2": {
        "Type": "string",
        "Format": "String"
      },
      "Ext3": {
        "Type": "string",
        "Format": "String"
      },
      "IsDefault": {
        "Type": "boolean"
      },
      "IsItemPerm": {
        "Type": "boolean"
      },
      "Perms": {
        "Type": "array",
        "Items": {
          "Type": "object",
          "Properties": {
            "Perm": {
              "Type": "number",
              "Format": "Int32",
              "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage."
            },
            "PermType": {
              "Type": "number",
              "Format": "Int32",
              "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group."
            },
            "PermObjID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID of the permission subject identified by PermType."
            }
          }
        }
      },
      "LayoutInResources": {
        "Type": "array",
        "Items": {
          "Type": "object",
          "Properties": {
            "ID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID generated using the Snowflake algorithm."
            },
            "RefId": {
              "Type": "string",
              "Format": "Int64"
            },
            "Resource": {
              "Type": "string",
              "Format": "String"
            }
          }
        }
      }
    }
  },
  "contract": {
    "Type": "Dashboard",
    "PayloadProperty": "detail",
    "PayloadType": "ListLayoutInfo",
    "Schema": {
      "Type": "object",
      "Properties": {
        "ListID": {
          "Type": "string",
          "Format": "Int64"
        },
        "LayoutID": {
          "Type": "string",
          "Format": "Int64",
          "Description": "ID generated using the Snowflake algorithm."
        },
        "Type": {
          "Type": "number",
          "Format": "Int32"
        },
        "Title": {
          "Type": "string",
          "Format": "String"
        },
        "LayoutView": {
          "Type": "string",
          "Format": "String"
        },
        "Ext1": {
          "Type": "string",
          "Format": "String"
        },
        "Ext2": {
          "Type": "string",
          "Format": "String"
        },
        "Ext3": {
          "Type": "string",
          "Format": "String"
        },
        "IsDefault": {
          "Type": "boolean"
        },
        "IsItemPerm": {
          "Type": "boolean"
        },
        "Perms": {
          "Type": "array",
          "Items": {
            "Type": "object",
            "Properties": {
              "Perm": {
                "Type": "number",
                "Format": "Int32",
                "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage."
              },
              "PermType": {
                "Type": "number",
                "Format": "Int32",
                "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group."
              },
              "PermObjID": {
                "Type": "string",
                "Format": "Int64",
                "Description": "ID of the permission subject identified by PermType."
              }
            }
          }
        },
        "LayoutInResources": {
          "Type": "array",
          "Items": {
            "Type": "object",
            "Properties": {
              "ID": {
                "Type": "string",
                "Format": "Int64",
                "Description": "ID generated using the Snowflake algorithm."
              },
              "RefId": {
                "Type": "string",
                "Format": "Int64"
              },
              "Resource": {
                "Type": "string",
                "Format": "String"
              }
            }
          }
        }
      }
    }
  },
  "tools": {
    "mcp__yeeflow_mcp__appbuilder_component_contract": {
      "declaration": 'Returns the static JSON payload contract required by appbuilder_component_save for a component type. It does not depend on application data, so it is available when the application has no components.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_contract(args: { componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ PayloadProperty: string | null; PayloadType: string | null; Schema: unknown; Type: string | null; }>>; };\n```',
      "declarationHash": "5bf64011cb8f07e4979317824ca22098baa3fe00f085aee99e3a0d22be2aae15"
    },
    "mcp__yeeflow_mcp__appbuilder_component_get": {
      "declaration": 'Gets the complete definition of one App Builder component. The response data is a JSON object.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_get(args: { applicationId: string; componentId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: unknown; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "cfa5fb3a3c5e6239ca8188d6f7b050082e9a4ff7d6c02c8e84dc9f99fd2e61e6"
    },
    "mcp__yeeflow_mcp__appbuilder_component_list": {
      "declaration": 'Lists components in an application for one component type.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_list(args: { applicationId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: Array<{\n  // Component ID.\n  ID?: string;\n  // Component name.\n  Name?: string | null;\n}> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "2404f23a112f14d7fa91acc73d487d9fb1b39feeaede65943c2d5534d1ff657d"
    },
    "mcp__yeeflow_mcp__appbuilder_component_save": {
      "declaration": 'Creates or saves an App Builder component. detail must be a JSON object. For creation, first call appbuilder_component_contract to obtain the type contract; it is available even when no component exists. For updates, first call appbuilder_component_get and preserve fields not being changed. When deleteMissing is true, existing data missing from the submitted component is deleted; the default is false.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_save(args: {\n  applicationId: string;\n  componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService";\n  deleteMissing?: boolean;\n  // Component definition. Fields must be a non-empty array for DataList, Document, FormNewReport, and DataReport.\n  detail: { [key: string]: unknown; };\n}): Promise<CallToolResult<{ Data?: boolean; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "59c84c2f73195266bc71b9a458ec762050b3d7a85571ebd980c217fe04f3dc1a"
    },
    "mcp__yeeflow_mcp__appbuilder_component_types": {
      "declaration": "Lists the supported App Builder component types. Call this before managing an unfamiliar component.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_types(args: { [key: string]: unknown; }): Promise<CallToolResult<{ result: Array<string>; }>>; };\n```",
      "declarationHash": "5958ad0e1f4c156d071d35bbf79d34f46ad63ed6e44a5f7c69e39c5b16216e8c"
    }
  },
  "saveSemantics": {
    "payload": "ListLayoutInfo",
    "granularity": "complete Dashboard page",
    "deleteMissing": false,
    "identity": "unconfirmed Boolean response",
    "draft": "unconfirmed",
    "version": "not declared",
    "publish": "no Dashboard selector",
    "automaticReadback": false
  },
  "evidenceHashes": {
    "contracts.json": "a39e99e82b9639764b3d6d3a6ea6ee3e5a00a28601363ff3cd896202780f6a67",
    "reads.json": "7f3a42814ebf66df3af643db2c67f18fd043bd7331c6ed2b1176d574731a7ec0",
    "selected-source.json": "def6aa6c1f133c5b2906b9e50f16747259576d1fcc9a5765dfefa0140d500063",
    "source.json": "40ff623bc7a5d7fbdadef9c0466dc7fd7a297e23da70d5d7ce87b627f349a7d5",
    "policy.json": "3047a591d1aeed957d69fa1f2a295f3f6fc5b4127ef90c23867afc5370635765"
  }
};
var native_dashboard_generated_default = pins2;

// dist/contracts/dashboard-native-schema.generated.js
var contract = {
  "Schema": {
    "Type": "object",
    "Properties": {
      "ListID": {
        "Type": "string",
        "Format": "Int64"
      },
      "LayoutID": {
        "Type": "string",
        "Format": "Int64",
        "Description": "ID generated using the Snowflake algorithm."
      },
      "Type": {
        "Type": "number",
        "Format": "Int32"
      },
      "Title": {
        "Type": "string",
        "Format": "String"
      },
      "LayoutView": {
        "Type": "string",
        "Format": "String"
      },
      "Ext1": {
        "Type": "string",
        "Format": "String"
      },
      "Ext2": {
        "Type": "string",
        "Format": "String"
      },
      "Ext3": {
        "Type": "string",
        "Format": "String"
      },
      "IsDefault": {
        "Type": "boolean"
      },
      "IsItemPerm": {
        "Type": "boolean"
      },
      "Perms": {
        "Type": "array",
        "Items": {
          "Type": "object",
          "Properties": {
            "Perm": {
              "Type": "number",
              "Format": "Int32",
              "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage."
            },
            "PermType": {
              "Type": "number",
              "Format": "Int32",
              "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group."
            },
            "PermObjID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID of the permission subject identified by PermType."
            }
          }
        }
      },
      "LayoutInResources": {
        "Type": "array",
        "Items": {
          "Type": "object",
          "Properties": {
            "ID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID generated using the Snowflake algorithm."
            },
            "RefId": {
              "Type": "string",
              "Format": "Int64"
            },
            "Resource": {
              "Type": "string",
              "Format": "String"
            }
          }
        }
      }
    }
  }
};
var dashboard_native_schema_generated_default = contract;

// dist/runtime/dashboard-save.js
deepFreeze(native_dashboard_generated_default);
deepFreeze(dashboard_native_schema_generated_default);
var asJson = (value) => {
  assertJson(value);
  return value;
};
var same5 = (a, b) => canonicalJson(asJson(a)) === canonicalJson(asJson(b));
var dashboardNativeFactsHash = contentHash(native_dashboard_generated_default.contract);
var DASHBOARD_SAVE_BINDING = "codex-native-dashboard-t24-save-v1";
function isNativeDashboardSaveInput(v) {
  return v?.objectKind === "Dashboard" && "definition" in v && v.definition?.kind === "NativeDashboardSaveCandidate";
}
function prepareDashboardSave(p, resources) {
  const domain = prepareDashboardNativeDomain(p, resources), t = domain.base.target;
  requireValue(t.applicationId === t.listSetId, "DashboardSaveSourceMismatch", "source");
  int64(t.pageId);
  requireValue(t.pageId.length >= 16 && t.pageId !== t.applicationId && t.pageId !== domain.base.source?.listId, "DashboardSaveIdentityInvalid", "pageId");
  let detail2;
  if (p.kind === "DashboardSaveCreate") {
    const alloc = p.allocation, listed = p.components, c = p.contract;
    let ids;
    try {
      ids = decodeBusinessIdAllocation(alloc, 1);
    } catch {
      requireValue(false, "DashboardSaveAllocationMismatch", "allocation");
    }
    requireValue(ids[0] === t.pageId, "DashboardSaveAllocationMismatch", "allocation");
    const b = object(parseMcpBody(listed), "components");
    requireValue(listed.isError !== true && b.Status === 0 && Array.isArray(b.Data) && !b.Data.some((e) => object(e, "entry").ID === t.pageId || String(object(e, "entry").Name).trim().toLowerCase() === p.intent.create.title.trim().toLowerCase()), "DashboardSaveAlreadyExists", "components");
    const shape = object(parseMcpBody(c), "contract");
    requireValue(c.isError !== true && shape.Type === "Dashboard" && shape.PayloadProperty === "detail" && shape.PayloadType === "ListLayoutInfo", "DashboardSaveContractMismatch", "contract");
    detail2 = structuredClone(encodeDashboardCandidate(domain.base, dashboard_native_schema_generated_default.Schema));
    detail2.LayoutInResources.find((item) => item.ID === t.pageId).Resource = JSON.stringify(domain.page);
  } else {
    const raw2 = p.baselineRead, b = object(parseMcpBody(raw2), "baselineRead");
    requireValue(raw2.isError !== true && b.Status === 0, "DashboardSaveBaselineReadInvalid", "read");
    detail2 = structuredClone(decodeDashboardCarrier(b.Data, dashboard_native_schema_generated_default.Schema));
    requireValue(detail2.ListID === t.listSetId && detail2.LayoutID === t.pageId, "DashboardSaveBaselineOwnerMismatch", "baseline");
    requireDashboardCarrierSourceExtension(detail2);
    text(p.title, "title");
    requireValue(p.edits !== void 0 || p.title !== detail2.Title, "DashboardSaveUpdateUnchanged", "title");
    if (p.edits !== void 0) {
      const primary = detail2.LayoutInResources.find((item) => item.ID === t.pageId);
      const before = domain.base.definition;
      requireValue(primary && detail2.Title === before.Title && same5(JSON.parse(primary.Resource), before.LayoutView), "DashboardSaveEditBaselineMismatch", "baseline");
      primary.Resource = JSON.stringify(domain.page);
    }
    detail2.Title = p.title;
    if (p.intent.filterPositive || p.intent.nativeActionStep || p.intent.stateExpression) {
      const primary = detail2.LayoutInResources.find((e) => e.ID === t.pageId);
      requireValue(primary, "DashboardSavePrimaryMissing", "baseline");
      const page = JSON.parse(primary.Resource), coll = controlTreeEntries(page).find((e) => e.control.type === "collection")?.control;
      requireValue(coll, "DashboardSaveCollectionMissing", "baseline");
      if (p.intent.filterPositive) {
        const wanted = controlTreeEntries(domain.page).find((e) => e.control.type === "collection").control;
        object(object(coll.attrs, "attrs").data, "data").filter = structuredClone(object(object(wanted.attrs, "attrs").data, "data").filter);
      }
      if (p.intent.nativeActionStep)
        page.actions = structuredClone(domain.page.actions);
      if (p.intent.stateExpression) {
        const wanted = controlTreeEntries(domain.page).find((e) => e.control.nv_label === "section_title_text").control;
        const current = controlTreeEntries(page).find((e) => e.control.id === wanted.id).control;
        object(object(object(current.attrs, "attrs").headc, "headc").title, "title").variable = structuredClone(object(object(object(wanted.attrs, "attrs").headc, "headc").title, "title").variable);
      }
      primary.Resource = JSON.stringify(page);
    }
    detail2.LayoutView = null;
  }
  validateDashboardWriteCarrier(detail2, dashboard_native_schema_generated_default.Schema);
  detail2 = encodeDashboardCarrier(detail2, dashboard_native_schema_generated_default.Schema);
  const request = { applicationId: t.applicationId, componentType: "Dashboard", deleteMissing: false, detail: detail2 };
  return deepFreeze({
    kind: "NativeDashboardSaveCandidate",
    operation: p.kind === "DashboardSaveCreate" ? "Create" : "Update",
    target: structuredClone(t),
    construction: structuredClone(p),
    domain,
    request,
    requestHash: contentHash(asJson(request)),
    saveContractHash: dashboardSaveContractHash,
    nativeSubmit: p.kind === "DashboardSaveCreate" || p.edits === void 0
  });
}
function dashboardSaveExecutionArguments(value) {
  const input2 = checkedDashboardNativeSaveInput(value), pub = input2.publication;
  assertResourceReleaseIdentity(input2.resourceRelease);
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && Number.isInteger(pub.parameters.appId) && pub.parameters.appId > 0 && pub.parameters.appId <= 999 && input2.nativeFactsHash === dashboardNativeFactsHash, "DashboardSavePublicationMismatch", "publication");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const r of input2.resources)
    requireValue(scopeAllows(r.relativePath, scopes), "ResourceScopeDenied", r.relativePath);
  const rebuilt = prepareDashboardSave(input2.definition.construction, input2.resources);
  requireValue(same5(rebuilt, input2.definition), "DashboardSaveCandidateMismatch", "candidate");
  return asJson(rebuilt.request);
}
function dashboardSaveResponse(input2, requestHash, rawResponse) {
  dashboardSaveExecutionArguments(input2);
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: {
      code: "DashboardSaveSaveNotConfirmed",
      paths: [],
      source: "Transport",
      disposition: "manual"
    }
  };
  try {
    const raw2 = rawResponse, b = object(parseMcpBody(raw2), "response");
    if (typeof b.Status === "number" || typeof b.Status === "string")
      result.actualStatus = b.Status;
    exact(b, ["Status", "Data"], ["Message", "TotalCount"], "response");
    if (input2.definition.nativeSubmit && raw2.isError !== true && b.Status === 0 && b.Data === true) {
      const t = input2.target;
      result.status = "Succeeded";
      delete result.error;
      result.receipt = {
        kind: "DashboardSaveAcknowledgement",
        source: "CompletedDashboardSaveAndPreservedRequest",
        applicationId: int64(t.applicationId),
        listSetId: int64(t.listSetId),
        appId: t.appId,
        workspaceId: t.workspaceId,
        pageId: int64(t.pageId),
        layoutType: 103,
        requestHash: sha256(requestHash),
        responseHash: contentHash(rawResponse),
        saveContractHash: dashboardSaveContractHash
      };
    }
  } catch {
  }
  return deepFreeze({
    result,
    dashboardSaveResponse: {
      kind: "DashboardSaveResponse",
      rawResponse: structuredClone(rawResponse),
      responseHash: contentHash(rawResponse)
    }
  });
}
function validateDashboardSaveResult(input2, requestHash, result) {
  dashboardSaveExecutionArguments(input2);
  const r = result.receipt, t = input2.target;
  requireValue(result.partialReceipts.length === 0 && (!r || r.kind === "DashboardSaveAcknowledgement"), "DashboardSaveReceiptMismatch", "receipt");
  if (r?.kind === "DashboardSaveAcknowledgement")
    requireValue(r.source === "CompletedDashboardSaveAndPreservedRequest" && r.layoutType === 103 && r.applicationId === t.applicationId && r.listSetId === t.listSetId && r.appId === t.appId && r.workspaceId === t.workspaceId && r.pageId === t.pageId && r.requestHash === requestHash && r.saveContractHash === dashboardSaveContractHash, "DashboardSaveReceiptMismatch", "receipt");
  requireValue(result.status !== "Succeeded" || result.actualStatus === 0 && r?.kind === "DashboardSaveAcknowledgement", "DashboardSaveReceiptRequired", "result");
}
function validateDashboardSaveResponse(input2, requestHash, result, response2) {
  requireValue(response2, "DashboardSaveResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = dashboardSaveResponse(input2, requestHash, response2.rawResponse);
  requireValue(same5(result, rebuilt.result) && same5(response2, rebuilt.dashboardSaveResponse), "DashboardSaveResponseMismatch", "response");
  validateDashboardSaveResult(input2, requestHash, result);
}
function validateDashboardSaveParent(input2, own, baseline) {
  if (input2.operation === "Create")
    return;
  const p = input2.definition.construction;
  requireValue(p.kind === "DashboardSaveUpdate", "DashboardSaveOwnCreateRequired", "construction");
  exact(p.confirmedCreate, ["stepKey", "attempt", "requestHash"], [], "confirmedCreate");
  const c = p.confirmedCreate;
  requireValue(own && own.definition.operation === "Create" && own.definition.objectKind === "Dashboard" && own.definition.stepKey === c.stepKey && own.attempt === c.attempt && own.requestHash === c.requestHash && same5(own.definition.target, input2.target) && same5(own.confirmedIds, [input2.target.pageId]), "DashboardSaveOwnCreateRequired", "parent");
  if (p.baselineParent) {
    const b2 = p.baselineParent;
    exact(b2, ["stepKey", "attempt", "requestHash"], [], "baselineParent");
    requireValue(baseline && baseline.definition.operation === "Update" && baseline.definition.objectKind === "Dashboard" && baseline.definition.stepKey === b2.stepKey && baseline.attempt === b2.attempt && baseline.requestHash === b2.requestHash && same5(baseline.definition.target, input2.target) && same5(baseline.confirmedIds, [input2.target.pageId]), "DashboardSaveOwnBaselineMismatch", "saved baseline");
  }
  const prior = (p.baselineParent ? baseline : own).sourceSchema;
  requireValue(prior.kind === "NativeDashboardSaveCandidate" && prior.saveContractHash === dashboardSaveContractHash, "DashboardSaveOwnBaselineMismatch", "prior");
  const b = object(parseMcpBody(p.baselineRead), "baseline"), carrier = decodeDashboardCarrier(b.Data, dashboard_native_schema_generated_default.Schema);
  const projected = structuredClone(carrier), expected = structuredClone(prior.request.detail);
  projected.Type = 103;
  expected.Type = 103;
  projected.LayoutView ??= null;
  for (const k of ["Ext1", "Ext3", "Perms"])
    if (projected[k] === null && expected[k] === void 0)
      delete projected[k];
  requireValue(same5(projected, expected), "DashboardSaveOwnBaselineMismatch", "complete baseline");
}
function validateDashboardSaveDispatch(input2) {
  dashboardSaveExecutionArguments(input2);
  requireValue(input2.definition.nativeSubmit, "DashboardStructuralSaveReceiptUnsupported", "native receipt");
  const intent = input2.definition.construction.intent;
  if (intent.create.source !== null && intent.create.page === void 0)
    requireValue(intent.nativeActionStep === true && intent.stateExpression === "SingleVariable", "DashboardSaveRuntimeShapeUnproven", "intent");
}

// dist/runtime/data-report-codec.js
var same6 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function scheduleProjection(model) {
  const projected = inactiveReportSchedule();
  for (const key2 of ["Schedules", "ScheduleTimes"])
    if (model[key2] !== void 0)
      projected[key2] = JSON.parse(model[key2]);
  return projected;
}
function projectDataReportBaselineDefinition(carrier) {
  const { Model: m, List: l } = carrier;
  const parse2 = (value, path2) => JSON.parse(text(value, path2));
  return {
    datareport: {
      ID: m.ID,
      Name: m.Name,
      Description: m.Description,
      Status: m.Status,
      Resource: m.ResourceDraft,
      Attr: parse2(m.Attr, "Model/Attr"),
      ...scheduleProjection(m)
    },
    listInfo: {
      ListID: l.ListID,
      Title: l.Title,
      Description: l.Description,
      Status: l.Status,
      Flags: l.Flags,
      Type: l.Type,
      IsVerRecord: l.IsVerRecord,
      HasComment: l.HasComment,
      IsItemPerm: l.IsItemPerm,
      LayoutView: parse2(l.LayoutView, "List/LayoutView")
    },
    fields: carrier.Fields.map((f) => ({
      Type: f.Type,
      DisplayName: f.DisplayName,
      FieldID: f.FieldID,
      FieldName: f.FieldName,
      FieldType: f.FieldType,
      FieldIndex: f.FieldIndex,
      InternalName: f.InternalName,
      IsFilter: f.IsFilter ?? false,
      IsSystem: f.IsSystem,
      IsUnique: f.IsUnique,
      Status: f.Status,
      Rules: parse2(f.Rules, "Fields/Rules")
    })),
    views: carrier.Layouts.map((v) => ({
      LayoutID: v.LayoutID,
      Type: v.Type,
      Title: v.Title,
      LayoutView: parse2(v.LayoutView, "Layouts/LayoutView"),
      Ext1: parse2(v.Ext1, "Layouts/Ext1"),
      IsDefault: v.IsDefault,
      IsItemPerm: v.IsItemPerm
    }))
  };
}
function bindDataReportNativeBaseline(prior, baseline, schema, checkLayoutExtensions = false, optionalSchedule = false) {
  const d = decodeDataReportCarrier(baseline, schema);
  const model = { ...d.Model, Resource: d.Model.ResourceDraft };
  for (const key2 of ["Attr", "Schedules", "ScheduleTimes"])
    if (d.Model[key2] !== void 0)
      model[key2] = JSON.parse(text(d.Model[key2], "Model/" + key2));
  if (optionalSchedule)
    Object.assign(model, scheduleProjection(d.Model));
  for (const [key2, value] of Object.entries(prior.datareport))
    requireValue(Object.hasOwn(model, key2) && same6(model[key2], value), "DataReportNativeBaselineMismatch", "Model/" + key2);
  for (const [key2, value] of Object.entries(prior.listInfo)) {
    const nativeValue = key2 === "LayoutView" && typeof d.List[key2] === "string" ? JSON.parse(d.List[key2]) : d.List[key2];
    requireValue(nativeValue !== void 0 && same6(nativeValue, value), "DataReportNativeBaselineMismatch", "List/" + key2);
  }
  requireValue(d.Fields.length === prior.fields.length, "DataReportNativeChildMismatch", "Fields");
  for (const original of prior.fields) {
    const matches6 = d.Fields.filter((f) => f.FieldID === original.FieldID);
    requireValue(matches6.length === 1, "DataReportNativeChildMismatch", "Fields/FieldID");
    const field = matches6[0];
    for (const key2 of ["FieldName", "FieldType", "FieldIndex", "InternalName", "Type", "DisplayName", "Status", "IsSystem", "IsUnique"])
      requireValue(field[key2] === original[key2], "DataReportNativeBaselineMismatch", "Fields/" + original.FieldID + "/" + key2);
    requireValue(same6(JSON.parse(text(field.Rules, "Fields/Rules")), original.Rules), "DataReportNativeBaselineMismatch", "Fields/Rules");
  }
  for (const original of prior.views) {
    const matches6 = d.Layouts.filter((v) => v.LayoutID === original.LayoutID);
    requireValue(matches6.length === 1, "DataReportNativeChildMismatch", "Layouts/ID");
    const layout = matches6[0];
    for (const key2 of ["Type", "Title", "IsDefault", "IsItemPerm"])
      requireValue(layout[key2] === original[key2], "DataReportNativeBaselineMismatch", "Layouts/" + original.LayoutID + "/" + key2);
    requireValue(same6(JSON.parse(text(layout.LayoutView, "Layouts/LayoutView")), original.LayoutView), "DataReportNativeBaselineMismatch", "Layouts/LayoutView");
    if (checkLayoutExtensions) {
      for (const key2 of ["Ext1", "Ext2", "Ext3"])
        if (original[key2] !== void 0)
          requireValue(same6(JSON.parse(text(layout[key2], key2)), original[key2]), "DataReportNativeBaselineMismatch", "Layouts/" + key2);
    }
  }
  return d;
}
function projectDataReportParent(domain) {
  const { datareport: model, listInfo: list, fields, views } = domain.definition;
  return {
    Model: {
      ID: model.ID,
      Name: model.Name,
      Description: model.Description,
      Status: model.Status,
      ResourceDraft: model.Resource,
      Attr: canonicalJson(model.Attr),
      Schedules: canonicalJson(model.Schedules),
      ScheduleTimes: canonicalJson(model.ScheduleTimes),
      Settings: "{}",
      Ver: 1
    },
    List: { ...list, LayoutView: canonicalJson(list.LayoutView) },
    Fields: fields.map((f) => ({
      ListID: list.ListID,
      FieldID: f.FieldID,
      FieldName: f.FieldName,
      FieldType: f.FieldType,
      FieldIndex: f.FieldIndex,
      InternalName: f.InternalName,
      DisplayName: f.DisplayName,
      Type: f.Type,
      Status: f.Status,
      IsSystem: f.IsSystem,
      IsUnique: f.IsUnique,
      Rules: canonicalJson(f.Rules)
    })),
    Layouts: views.map((v) => ({
      ListID: list.ListID,
      LayoutID: v.LayoutID,
      Type: v.Type,
      Title: v.Title,
      IsDefault: v.IsDefault,
      IsItemPerm: v.IsItemPerm,
      LayoutView: canonicalJson(v.LayoutView),
      Ext1: canonicalJson(v.Ext1)
    }))
  };
}
function projectDataReportGraphUpdate(definition, prior, baseline, schema, scheduleEdited = false) {
  const detail2 = bindDataReportNativeBaseline(prior, baseline, schema, true, true);
  requireValue(detail2.Layouts.length === prior.views.length, "DataReportNativeChildMismatch", "Layouts");
  const next = projectDataReportParent({ definition });
  for (const key2 of ["Name", "Description"])
    detail2.Model[key2] = next.Model[key2];
  detail2.List.Title = next.List.Title;
  detail2.List.Description = definition.listInfo.Description;
  detail2.List.IsItemPerm = definition.listInfo.IsItemPerm;
  if (!same6(JSON.parse(prior.datareport.Resource), JSON.parse(definition.datareport.Resource)))
    detail2.Model.ResourceDraft = next.Model.ResourceDraft;
  for (const key2 of ["Schedules", "ScheduleTimes"]) {
    if (scheduleEdited && (baseline.Model[key2] === void 0 || !same6(prior.datareport[key2], definition.datareport[key2])))
      detail2.Model[key2] = next.Model[key2];
  }
  for (const view of next.Layouts) {
    const retained3 = detail2.Layouts.find((layout) => layout.LayoutID === view.LayoutID);
    if (!retained3)
      detail2.Layouts.push(view);
    else {
      retained3.Title = view.Title;
      if (!same6(JSON.parse(text(retained3.LayoutView, "LayoutView")), JSON.parse(text(view.LayoutView, "LayoutView"))))
        retained3.LayoutView = view.LayoutView;
    }
  }
  const remaining = new Map(next.Fields.map((field) => [field.FieldID, field]));
  for (const field of detail2.Fields) {
    const replacement = remaining.get(field.FieldID);
    requireValue(replacement, "DataReportGraphBackingFieldChangeUnsupported", field.FieldID);
    field.DisplayName = replacement.DisplayName;
    if (!same6(JSON.parse(field.Rules), JSON.parse(replacement.Rules)))
      field.Rules = replacement.Rules;
    remaining.delete(field.FieldID);
  }
  detail2.Fields.push(...remaining.values());
  return detail2;
}
function dataReportDraftBaselineDefinition(priorCandidate, baseline, schema) {
  const prior = priorCandidate.definition;
  const normalized = inspectDataReportDraftBaseline(baseline, schema), original = object(prior.listInfo.LayoutView, "prior/List/LayoutView"), current = object(JSON.parse(text(normalized.List.LayoutView, "List/LayoutView")), "List/LayoutView");
  for (const [key2, value] of Object.entries(original))
    requireValue(Object.hasOwn(current, key2) && same6(value, current[key2]), "DataReportNativeBaselineMismatch", "List/LayoutView/" + key2);
  for (const [key2, value] of Object.entries(current))
    if (!Object.hasOwn(original, key2))
      requireValue(key2 === "IsPublish" && value === true, "DataReportNativeBaselineExtensionUnconfirmed", "List/LayoutView/" + key2);
  const definition = structuredClone(prior);
  assertJson(current);
  definition.listInfo.LayoutView = current;
  for (const field of definition.fields) {
    const native = normalized.Fields.find((f) => f.FieldID === field.FieldID);
    requireValue(native, "DataReportNativeChildMismatch", "Fields");
    const rules = JSON.parse(text(native.Rules, "Fields/Rules"));
    if (!same6(rules, field.Rules)) {
      const row = priorCandidate.matrix.find((m) => m.targetFieldId === field.FieldID), source2 = priorCandidate.source.fields.find((f) => f.FieldID === row?.sourceFieldId);
      requireValue(field.FieldType === "Decimal" && same6(field.Rules, {}) && source2?.FieldType === "Decimal" && same6(rules, JSON.parse(source2.Rules)) && same6(rules, { displayThousandths: "0", "rounded-to": "0" }), "DataReportNativeBaselineExtensionUnconfirmed", "Fields/Rules");
      field.Rules = rules;
    }
  }
  bindDataReportNativeBaseline(definition, normalized, schema, true);
  return definition;
}

// dist/contracts/native-data-report.generated.js
var pins3 = {
  "applicationId": "2115949048789471233",
  "sourceListId": "2115956900214738944",
  "sourceFieldIds": [
    "2118594465856741376",
    "2118594465856741377"
  ],
  "endpoint": "disabled:test-endpoint",
  "release": {
    "formatVersion": "1.0",
    "resourceVersion": "historical-905a892d1a71634a87a69e68bb715c5aca8d165346134973932dcc6597e55f93",
    "packageSha256": "59c290593dc7aec795b57fe7815aaacacf931c470f4b9bcfd5e4b0fc48e496ea",
    "manifestSha256": "ab979e1afd6160dc1148098bab61e411daefde3854497ab7f20be60a718d61ea",
    "sourceRevision": "fe19c4071f1b1bd3623106b7cc61370fb746c2f3",
    "sdkVersion": "0.1.0",
    "protocolVersion": "1.0"
  },
  "resourceHashes": {
    "schemas/datareport/schema.json": "b25f5dffcfed5b1cedad516cd6c44516d2b1c245008fe4a03620389db85c1e6f",
    "schemas/datareport/resource.schema.json": "60cf5979bbe1e70f75d931bb7ca54653148aa95855f5cfae9e46e2f7b0ad8bab",
    "schemas/datareport/components/datasource.schema.json": "eca56982997a95080bded522ce24c7326538318d04b2822d10c0042a25d8aa6a",
    "schemas/datareport/components/field-settings.schema.json": "18d68efffd3eef61b79a2ee9e959118c7585adb4714f98a9341e241dff56fe4f",
    "schemas/datareport/components/data-output.schema.json": "88eceff9ecd79add94d0804aab25fc93bb25ceadb2959c043d763ff1dbc257c2",
    "schemas/datareport/components/sequence-flow.schema.json": "da2ba52bab4d523da8ff6f66780ffd5f78b7bead476502a8d6f407a424550a12",
    "schemas/data-filter/schema.json": "9129392d238b0e87fe47b2cafdb409e927b694ec4584d07584dfca7538517d50",
    "samples/datareport/components/field-settings/select-and-calculate.json": "20a95922130cd8da30cd4f8abe29dee92c9468f4cbbb632a1bbd25f23471507e"
  },
  "tools": {
    "appbuilder_component_contract": {
      "name": "mcp__yeeflow_mcp__appbuilder_component_contract",
      "declaration": 'Returns the static JSON payload contract required by appbuilder_component_save for a component type. It does not depend on application data, so it is available when the application has no components.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_contract(args: { componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ PayloadProperty: string | null; PayloadType: string | null; Schema: unknown; Type: string | null; }>>; };\n```',
      "declarationHash": "5bf64011cb8f07e4979317824ca22098baa3fe00f085aee99e3a0d22be2aae15"
    },
    "appbuilder_component_list": {
      "name": "mcp__yeeflow_mcp__appbuilder_component_list",
      "declaration": 'Lists components in an application for one component type.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_list(args: { applicationId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: Array<{\n  // Component ID.\n  ID?: string;\n  // Component name.\n  Name?: string | null;\n}> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "2404f23a112f14d7fa91acc73d487d9fb1b39feeaede65943c2d5534d1ff657d"
    },
    "appbuilder_list_metadata_get": {
      "name": "mcp__yeeflow_mcp__appbuilder_list_metadata_get",
      "declaration": 'Reads Builder metadata, complete field definitions and child object summaries; verifies the list belongs to applicationId. ReadOnly describes definition mutability, not the user\'s effective permission. Does not load child definition bodies.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_metadata_get(args: { applicationId: string; listId: string; }): Promise<CallToolResult<{ Data?: {\n  AppId?: number;\n  Fields?: Array<{ Definition?: { Category?: number; Created?: string; CreatedBy?: string | null; DefaultValue?: string | null; DisplayName?: string | null; Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; FieldID?: string; FieldIndex?: number; FieldName?: string | null; FieldType?: string | null; InternalName?: string | null; IsIndex?: boolean; IsSort?: boolean; IsSystem?: boolean; IsUnique?: boolean; ListID?: string; Modified?: string; ModifiedBy?: string | null; Rules?: string | null; Status?: number; Type?: string | null; } | null; ReadOnly?: boolean; }> | null;\n  IsVerRecord?: boolean;\n  LayoutView?: string | null;\n  ListId?: string | null;\n  ListSetId?: string | null;\n  ObjectIndex?: { Items?: Array<{ IsDefault?: boolean; Kind?: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; MappingID?: string | null; ObjectID?: string; Title?: string | null; Type?: number; Url?: string | null; WorkflowID?: string | null; WorkflowKey?: string | null; }> | null; } | null;\n  // Definition mutability, matching Builder HostService; not a substitute for user permission checks.\n  ReadOnly?: boolean;\n  Title?: string | null;\n  Type?: number;\n  TypeName?: string | null;\n} | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "64ba24483ea1bdf63998bc36218d319ec7f1c6db5d4e4b4c3543ccab847ffcbe"
    },
    "appbuilder_component_get": {
      "name": "mcp__yeeflow_mcp__appbuilder_component_get",
      "declaration": 'Gets the complete definition of one App Builder component. The response data is a JSON object.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_get(args: { applicationId: string; componentId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: unknown; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "cfa5fb3a3c5e6239ca8188d6f7b050082e9a4ff7d6c02c8e84dc9f99fd2e61e6"
    },
    "appbuilder_component_save": {
      "name": "mcp__yeeflow_mcp__appbuilder_component_save",
      "declaration": 'Creates or saves an App Builder component. detail must be a JSON object. For creation, first call appbuilder_component_contract to obtain the type contract; it is available even when no component exists. For updates, first call appbuilder_component_get and preserve fields not being changed. When deleteMissing is true, existing data missing from the submitted component is deleted; the default is false.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_save(args: {\n  applicationId: string;\n  componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService";\n  deleteMissing?: boolean;\n  // Component definition. Fields must be a non-empty array for DataList, Document, FormNewReport, and DataReport.\n  detail: { [key: string]: unknown; };\n}): Promise<CallToolResult<{ Data?: boolean; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "59c84c2f73195266bc71b9a458ec762050b3d7a85571ebd980c217fe04f3dc1a"
    }
  },
  "nativeContractHash": "18be143cf252de2dc70190fb67881349f4ebb835755c5c28fd0d02d36e0853b8",
  "saveSemantics": {
    "safeUnpublishedParent": false,
    "formalIdentityReceipt": false,
    "refreshObserved": false,
    "domainToNativeMapping": false,
    "layoutContent": false
  }
};
var native_data_report_generated_default = pins3;

// dist/contracts/data-report-native-schema.generated.js
var contract2 = {
  "Type": "DataReport",
  "PayloadProperty": "detail",
  "PayloadType": "DataReportPackageInfo",
  "Schema": {
    "Type": "object",
    "Properties": {
      "Model": {
        "Type": "object",
        "Properties": {
          "ID": {
            "Type": "string",
            "Format": "Int64",
            "Description": "ID generated using the Snowflake algorithm."
          },
          "Name": {
            "Type": "string",
            "Format": "String"
          },
          "Description": {
            "Type": "string",
            "Format": "String"
          },
          "Status": {
            "Type": "number",
            "Format": "Int32"
          },
          "Attr": {
            "Type": "string",
            "Format": "String"
          },
          "Ver": {
            "Type": "number",
            "Format": "Int32"
          },
          "Settings": {
            "Type": "string",
            "Format": "String"
          },
          "Schedules": {
            "Type": "string",
            "Format": "String"
          },
          "ScheduleTimes": {
            "Type": "string",
            "Format": "String"
          },
          "ResourceDraft": {
            "Type": "string",
            "Format": "String"
          }
        },
        "Description": "Data report definition and settings."
      },
      "List": {
        "Type": "object",
        "Properties": {
          "ListID": {
            "Type": "string",
            "Format": "Int64",
            "Description": "ID generated using the Snowflake algorithm."
          },
          "Title": {
            "Type": "string",
            "Format": "String"
          },
          "Description": {
            "Type": "string",
            "Format": "String"
          },
          "Status": {
            "Type": "number",
            "Format": "Int32"
          },
          "IsItemPerm": {
            "Type": "boolean"
          },
          "IsVerRecord": {
            "Type": "boolean"
          },
          "HasComment": {
            "Type": "boolean"
          },
          "IconUrl": {
            "Type": "string",
            "Format": "String"
          },
          "TableCode": {
            "Type": "string",
            "Format": "String"
          },
          "Ext1": {
            "Type": "string",
            "Format": "String"
          },
          "Ext2": {
            "Type": "string",
            "Format": "String"
          },
          "Ext3": {
            "Type": "string",
            "Format": "String"
          },
          "Type": {
            "Type": "number",
            "Format": "Int32"
          },
          "Flags": {
            "Type": "number",
            "Format": "Int32"
          },
          "LayoutView": {
            "Type": "string",
            "Format": "String"
          },
          "Perms": {
            "Type": "array",
            "Items": {
              "Type": "object",
              "Properties": {
                "Perm": {
                  "Type": "number",
                  "Format": "Int32",
                  "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage."
                },
                "PermType": {
                  "Type": "number",
                  "Format": "Int32",
                  "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group."
                },
                "PermObjID": {
                  "Type": "string",
                  "Format": "Int64",
                  "Description": "ID of the permission subject identified by PermType."
                }
              }
            }
          },
          "AdvancePerms": {
            "Type": "array",
            "Items": {
              "Type": "object",
              "Properties": {
                "Perm": {
                  "Type": "number",
                  "Format": "Int32",
                  "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage, 8 = Create, 16 = Edit, 32 = Delete, 64 = Export, 128 = Import."
                },
                "PermType": {
                  "Type": "number",
                  "Format": "Int32",
                  "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group, 999 = Custom field."
                },
                "PermObjID": {
                  "Type": "string",
                  "Format": "String",
                  "Description": "ID of the permission subject; use the custom field identifier when PermType is 999."
                }
              }
            }
          },
          "Items": {
            "Type": "object",
            "AdditionalProperties": {
              "Type": "object",
              "AdditionalProperties": {
                "Type": "string",
                "Format": "String"
              }
            },
            "Description": 'Initial list data in the format { "itemId": { "fieldName": "fieldValue" } }; complex field values may be JSON strings.'
          }
        },
        "Description": "List definition and settings."
      },
      "Fields": {
        "Type": "array",
        "Items": {
          "Type": "object",
          "Properties": {
            "ListID": {
              "Type": "string",
              "Format": "Int64"
            },
            "FieldID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID generated using the Snowflake algorithm."
            },
            "FieldName": {
              "Type": "string",
              "Format": "String",
              "Description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1."
            },
            "FieldType": {
              "Type": "string",
              "Format": "String",
              "Description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime."
            },
            "FieldIndex": {
              "Type": "number",
              "Format": "Int32",
              "Description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1."
            },
            "DisplayName": {
              "Type": "string",
              "Format": "String",
              "Description": "Unique user-facing field name within the list."
            },
            "InternalName": {
              "Type": "string",
              "Format": "String",
              "Description": "Unique field identifier within the list, used by APIs, queries, and mappings."
            },
            "Type": {
              "Type": "string",
              "Format": "String",
              "Description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number."
            },
            "Status": {
              "Type": "number",
              "Format": "Int32"
            },
            "Category": {
              "Type": "number",
              "Format": "Int32"
            },
            "DefaultValue": {
              "Type": "string",
              "Format": "String"
            },
            "Rules": {
              "Type": "string",
              "Format": "String"
            },
            "IsSort": {
              "Type": "boolean"
            },
            "IsSystem": {
              "Type": "boolean"
            },
            "IsUnique": {
              "Type": "boolean"
            },
            "Ext1": {
              "Type": "string",
              "Format": "String"
            },
            "Ext2": {
              "Type": "string",
              "Format": "String"
            },
            "Ext3": {
              "Type": "string",
              "Format": "String"
            }
          }
        },
        "Description": "Field definitions belonging to the list."
      },
      "Layouts": {
        "Type": "array",
        "Items": {
          "Type": "object",
          "Properties": {
            "ListID": {
              "Type": "string",
              "Format": "Int64"
            },
            "LayoutID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID generated using the Snowflake algorithm."
            },
            "Type": {
              "Type": "number",
              "Format": "Int32"
            },
            "Title": {
              "Type": "string",
              "Format": "String"
            },
            "LayoutView": {
              "Type": "string",
              "Format": "String"
            },
            "Ext1": {
              "Type": "string",
              "Format": "String"
            },
            "Ext2": {
              "Type": "string",
              "Format": "String"
            },
            "Ext3": {
              "Type": "string",
              "Format": "String"
            },
            "IsDefault": {
              "Type": "boolean"
            },
            "IsItemPerm": {
              "Type": "boolean"
            },
            "Perms": {
              "Type": "array",
              "Items": {
                "Type": "object",
                "Properties": {
                  "Perm": {
                    "Type": "number",
                    "Format": "Int32",
                    "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage."
                  },
                  "PermType": {
                    "Type": "number",
                    "Format": "Int32",
                    "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group."
                  },
                  "PermObjID": {
                    "Type": "string",
                    "Format": "Int64",
                    "Description": "ID of the permission subject identified by PermType."
                  }
                }
              }
            },
            "LayoutInResources": {
              "Type": "array",
              "Items": {
                "Type": "object",
                "Properties": {
                  "ID": {
                    "Type": "string",
                    "Format": "Int64",
                    "Description": "ID generated using the Snowflake algorithm."
                  },
                  "RefId": {
                    "Type": "string",
                    "Format": "Int64"
                  },
                  "Resource": {
                    "Type": "string",
                    "Format": "String"
                  }
                }
              }
            }
          }
        },
        "Description": "Layout definitions belonging to the list."
      }
    },
    "Required": [
      "Fields"
    ]
  }
};
var data_report_native_schema_generated_default = contract2;

// dist/runtime/resource-release.js
import { gunzipSync } from "node:zlib";
import { createHash as createHash2 } from "node:crypto";
var resourceDigest = (bytes) => sha256(createHash2("sha256").update(bytes).digest("hex"));
var canonicalReleaseJson = (value) => canonicalJson(value) + "\n";
function parseReleaseBytes(packageText, manifestText, lockText) {
  const pkg = JSON.parse(packageText), manifest = JSON.parse(manifestText), lock = JSON.parse(lockText);
  requireValue((pkg.formatVersion === "1.0" || pkg.formatVersion === "2.0") && lock.formatVersion === "1.0" && manifest.formatVersion === "1.0", "ReleaseFormatMismatch", "release");
  requireValue(resourceDigest(packageText) === sha256(lock.packageSha256), "PackageHashMismatch", "release");
  requireValue(resourceDigest(manifestText) === sha256(lock.manifestSha256), "ManifestHashMismatch", "release");
  if (pkg.formatVersion === "1.0") {
    requireValue(canonicalReleaseJson(pkg.manifest) === manifestText, "MixedManifest", "release");
  } else {
    requireValue(pkg.manifestSha256 === lock.manifestSha256 && Array.isArray(pkg.blocks) && pkg.blocks.length > 0 && pkg.blocks.length <= 16, "MixedManifest", "release");
    const files = [];
    for (const block of pkg.blocks) {
      requireValue(typeof block === "string", "InvalidResourceBlock", "release");
      const bytes = Buffer.from(block, "base64");
      requireValue(bytes.toString("base64") === block, "NonCanonicalBase64", "release");
      const content = JSON.parse(gunzipSync(bytes, { maxOutputLength: 4 * 1024 * 1024 }).toString("utf8"));
      requireValue(Array.isArray(content) && content.length > 0, "InvalidResourceBlock", "release");
      for (const text26 of content) {
        const file = manifest.files[files.length];
        requireValue(file && typeof text26 === "string", "PackageFileSetMismatch", "release");
        files.push({ path: file.path, base64: Buffer.from(text26).toString("base64") });
      }
    }
    pkg.files = files;
  }
  requireValue((manifest.environment === "uat" || manifest.environment === "production") && manifest.sdkVersion === "0.1.0" && manifest.protocolVersion === "1.0" && lock.sdkVersion === manifest.sdkVersion && lock.protocolVersion === manifest.protocolVersion, "ReleaseVersionMismatch", "release");
  requireValue(pkg.formatVersion === (manifest.environment === "production" ? "2.0" : "1.0"), "ReleaseEnvironmentMismatch", "package");
  requireValue(lock.sourceRevision === manifest.source.revision && /^[a-f0-9]{40}$/.test(lock.sourceRevision), "MixedSourceRevision", "release");
  requireValue(lock.resourceVersion === manifest.resourceVersion, "MixedResourceVersion", "release");
  const { resourceVersion, ...material2 } = manifest;
  requireValue(resourceVersion === manifest.environment + "-" + resourceDigest(canonicalReleaseJson(material2)), "ResourceVersionMismatch", "release");
  const paths2 = manifest.files.map((file) => resourcePath(file.path));
  requireValue(canonicalReleaseJson(paths2) === canonicalReleaseJson([...new Set(paths2)].sort()), "UnsortedOrDuplicateFiles", "release");
  requireValue(new Set(paths2.map((path2) => path2.toLowerCase())).size === paths2.length, "CaseAlias", "release");
  requireValue(canonicalReleaseJson(pkg.files.map((file) => file.path)) === canonicalReleaseJson(paths2), "PackageFileSetMismatch", "release");
  const included = new Set(paths2);
  const generatedPaths = /* @__PURE__ */ new Set();
  const agentDeclarations = /* @__PURE__ */ new Map();
  for (let i = 0; i < paths2.length; i++) {
    const file = manifest.files[i], encoded = pkg.files[i].base64;
    requireValue(typeof encoded === "string", "InvalidBase64", file.path);
    const bytes = Buffer.from(encoded, "base64");
    requireValue(bytes.toString("base64") === encoded, "NonCanonicalBase64", file.path);
    requireValue(Number.isSafeInteger(file.length) && bytes.length === file.length, "FileLengthMismatch", file.path);
    requireValue(resourceDigest(bytes) === sha256(file.sha256), "FileHashMismatch", file.path);
    for (const ref of file.references)
      requireValue(included.has(resourcePath(ref.path)), "MissingDependency", ref.path);
    if (manifest.sourceInventory && file.path.startsWith("agents/") && file.path.endsWith("/definition.json")) {
      const text26 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      agentDeclarations.set(file.path, object(JSON.parse(text26), file.path));
    }
  }
  requireValue(manifest.license?.mode === "local-uat-only" && manifest.license.distributionApproved === false, "UnsupportedLicenseMode", "release");
  for (const agent2 of manifest.agents) {
    requireValue(included.has(resourcePath(agent2.path)), "MissingAgent", agent2.path);
    for (const schema of agent2.modelSchemas) {
      requireValue(included.has(resourcePath(schema.sourcePath)) && included.has(resourcePath(schema.projectionPath)), "MissingModelSchema", agent2.path);
      generatedPaths.add(schema.projectionPath);
    }
  }
  if (manifest.sourceInventory) {
    const inventory = manifest.sourceInventory;
    const resources = inventory.resources;
    requireValue(Array.isArray(resources) && inventory.files > 0 && resources.length === inventory.files && inventory.agents === manifest.agents.length, "IncompleteSourceInventory", "release");
    const sourcePaths = resources.map((file) => resourcePath(file.path)), sourceSet = new Set(sourcePaths);
    requireValue(canonicalReleaseJson(sourcePaths) === canonicalReleaseJson([...sourceSet].sort()), "IncompleteSourceInventory", "release");
    const filesByPath = new Map(manifest.files.map((file) => [file.path, file]));
    for (const file of resources) {
      const packed = filesByPath.get(file.path);
      requireValue(packed && packed.length === file.length && packed.sha256 === file.sha256, "SourceInventoryMismatch", file.path);
    }
    requireValue(resourceDigest(canonicalReleaseJson(resources)) === manifest.source.selectedContentSha256, "SourceInventoryHashMismatch", "release");
    requireValue(canonicalReleaseJson(sourcePaths.filter((path2) => path2.startsWith("agents/") && path2.endsWith("/definition.json"))) === canonicalReleaseJson(manifest.agents.map((agent2) => agent2.path).sort()) && new Set(manifest.agents.map((agent2) => agent2.agentType)).size === manifest.agents.length, "IncompleteAgentInventory", "release");
    for (const agent2 of manifest.agents) {
      const declaration = agentDeclarations.get(agent2.path);
      const resources2 = object(declaration?.resources, agent2.path);
      const scopes = Object.hasOwn(resources2, "allowedResourceScopes") ? resources2.allowedResourceScopes : [];
      requireValue(declaration?.agentType === agent2.agentType && canonicalReleaseJson(scopes) === canonicalReleaseJson(agent2.allowedResourceScopes), "AgentSourceMismatch", agent2.path);
    }
    const summary = "prompts/capabilities/control-behavior.generated.md";
    if (manifest.agents.some((agent2) => filesByPath.get(agent2.path)?.references.some((ref) => ref.path === summary && ref.relation === "provider-control-behavior-summary")))
      generatedPaths.add(summary);
    requireValue(paths2.every((path2) => sourceSet.has(path2) !== generatedPaths.has(path2)), "SourceInventoryMismatch", "release files");
  }
  return deepFreeze({ manifest, lock, files: pkg.files });
}
function verifyReleaseBytes(packageText, manifestText, lockText) {
  const release = parseReleaseBytes(packageText, manifestText, lockText);
  return {
    resourceVersion: release.lock.resourceVersion,
    files: release.files.length,
    bytes: Buffer.byteLength(packageText),
    packageSha256: release.lock.packageSha256
  };
}
export { resourceDigest, canonicalReleaseJson, parseReleaseBytes, data_report_native_schema_generated_default, projectDataReportGraphUpdate, projectDataReportParent, contentHash, native_data_report_generated_default, bindDataReportNativeBaseline, dataReportDraftBaselineDefinition, bytesHash, dashboard_native_schema_generated_default, native_dashboard_generated_default, isNativeDashboardSaveInput, dashboardSaveExecutionArguments, DASHBOARD_SAVE_BINDING, native_agent_copilot_generated_default, productionListObjectWriteHash, productionViewToolHashes, COMPONENT_PERMISSION_BINDING, componentPermissionToolHash, permissionToolNames, isAkAgentSaveBinding, AKAGENT_SAVE_BINDINGS, akAgentObjectId, akAgentSaveToolHash, isAkAgentBinding, AKAGENT_EXECUTION_BINDINGS, componentPermissionExecutionArguments, akAgentExecutionBinding, anyAkAgentExecutionArguments, isNativeAkAgentSaveInput, validateResult, validateAkAgentSaveResponse, validateDashboardSaveResponse, isComponentPermissionInput, validateComponentPermissionResult, validateAkAgentSaveResult, validateAkAgentResult, validateDashboardSaveResult, validatePermissionReadbackAction, validateComponentPermissionResponse, validateAkAgentSimulationResponse, validateAkAgentSaveParent, validateDashboardSaveDispatch, validateDashboardSaveParent, componentPermissionReadbackCall, validateReceipt, decodeNumericReceipt, decodeStatusReceipt, nativeComponentPermissionTools, validateNativeComponentPermissionTools, prepareNativeComponentPermissions, componentPermissionResponse, compareNativeComponentPermissionReadback, validateFixedAkAgentResources, validateFixedAkAgentInput, encodeValidatedAkAgentCandidate, prepareDashboardSave, dashboardSaveResponse, prepareAkAgentSave, akAgentNativeFactsHash, akAgentSaveResponse, prepareNativeAkAgentUpdate, akAgentExecutionArguments, akAgentSimulationResponse, projectDataReportBaselineDefinition, nativeComponentPermissionRead, comparePermissionSnapshot, decodePermissionApply, decodePublication, decodeDeployment, decodePortalCreate, hostAcknowledged, decodeHostObject, restoreNativeComponentPermissions, observeNativeComponentPermissions, akAgentSaveContractHash, akAgentSaveExecutionArguments, verifyReleaseBytes };
