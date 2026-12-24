import "./chunk-3DYTH6TW-part8.js";
import { JsonSchemaValidationError, requireValue, exact, encodeUatViewCreate, encodeUatView, object, deepFreeze, matchesMcpEndpoint, isNativeHost, UAT_VIEW_CONTRACT, UAT_VIEW_READ_EXTENSION, ProtocolError, parseMcpBody, decodeUatMetadata, decodeUatLayoutMetadataRead, decodeUatMetadataReadV2, sha256, int64, text, decodeUatView, viewCreateFields, decodeUatLayoutContext, encodeUatViewLayoutUpdate, validateFormWire, native_form_generated_default, prepareViewLayoutUpdate, assertJson, trimBuilderWhitespace, ordinalIgnoreCaseKey, defaultViewColumns, controlTreeEntries, decodeFormUpdateLayout, canonicalJson, prepareBasicList, prepareFields, encodeBasicList, WORKFLOW_BUILDER_PHASES, normalizedScopes, catalogKind, scopeAllows, validateResourceContents, contentDigest, datePickerTimeZoneResource, PUBLIC_FORM_SECTION_SAMPLE, LIST_FORM_SECTION_SAMPLE, registeredTool, nativeLayoutResources, prepareListViewColumns, encodeUatViewColumns, checkViewCreateInput, finishViewCreate, buildViewCreate, compileViewFilterSchema, checkViewPrepareInput, buildViewFilter, encodeNativeViewFilterDateRights, withNativeFilterDateSource, validateViewFilter, finishViewFilter } from "./chunk-3DYTH6TW-part0.js";
import { currentAttempt, errorCode, privateDirectory, atomicReplace, asJson2, same23, fixRequest, checkConnection, checkBinding, usesUatViewRevision20261106, UAT_VIEW_REVISION_20261106, connectionOf, requireListTarget, VIEW_CREATE_REVISION_20261106_RULES_HASH, parseEnvelope, interruptedSubmission, checkIdentity, checkedRun } from "./chunk-3DYTH6TW-part7.js";
import { contentHash, resourceDigest, validateResult, decodeNumericReceipt, validateReceipt, productionListObjectWriteHash, productionViewToolHashes } from "./chunk-3DYTH6TW-part1.js";
import { viewRawFilterOutputPath, viewCreateMetadataHash, ViewPreparer, VIEW_CREATE_RULES_HASH, ViewCreatePreparer, captureNativeDateContext, restoreViewNativeDateContext, viewRawFilterBaselinePath } from "./chunk-3DYTH6TW-part8.js";
import { restoreResourceSnapshot, isAtomicNativeConnection, native_view_generated_default, nativeViewReadTools } from "./chunk-3DYTH6TW-part4.js";
import { native_basic_list_generated_default, basic_list_execution_generated_default, LocalResourceCatalog, openCurrentResourceAuthority } from "./chunk-3DYTH6TW-part2.js";


// dist/runtime/diagnostics.js
import { constants as constants4 } from "node:fs";
import { lstat as lstat6, open as open4, readdir as readdir4, realpath as realpath3 } from "node:fs/promises";
import { join as join7, relative, resolve as resolve6 } from "node:path";
import { createHash as createHash7, randomUUID as randomUUID4 } from "node:crypto";
function schemaValidationDiagnostic(error2) {
  if (!(error2 instanceof JsonSchemaValidationError) || error2.code !== "AppSchemaConst")
    return;
  const { path: path2, schemaPath, expectedConst, actualConst } = error2.issues[0];
  if (!/^#(?:\/[A-Za-z0-9_$-]+)*\/const$/.test(schemaPath) || !/^(?:\/[A-Za-z0-9_-]+)*$/.test(path2))
    return;
  return { invalidPaths: [path2], schemaPath: schemaPath.slice(1), ...expectedConst !== void 0 ? { expectedConst, actualConst } : {} };
}
var logRef = (value) => typeof value === "string" && /^id:[a-f0-9]{24}$/.test(value) ? value : "id:" + createHash7("sha256").update(String(value)).digest("hex").slice(0, 24);
var enums = {
  level: ["TRACE", "DEBUG", "INFO", "WARN", "ERROR"],
  event: ["runtime.started", "stage.started", "stage.finished", "step.transitioned", "run.statistics", "runtime.error", "logging.degraded"],
  component: ["Runtime", "CLI", "Worker", "Bridge", "HostMcpAdapter", "Catalog", "Store"],
  environment: ["uat", "production"],
  host: ["codex", "claude", "workbuddy", "product"],
  phase: ["startup", "read", "model", "build", "compile", "validate", "diff", "prepare", "handoff", "save", "publish", "receipt", "recovery"],
  status: ["Pending", "Prepared", "Submitting", "Accepted", "Succeeded", "Failed", "WaitingManual", "Unknown", "Cancelled", "Restored", "WriterRecovered", "AtomicWrite"],
  retryDisposition: ["none", "manual"],
  observationSource: ["runtime-direct", "host-reported", "unavailable"]
};
var numberKeys = /* @__PURE__ */ new Set([
  "fields",
  "controls",
  "nodes",
  "records",
  "inputBytes",
  "artifactBytes",
  "startup",
  "read",
  "model",
  "build",
  "compile",
  "validate",
  "diff",
  "prepare",
  "handoff",
  "save",
  "publish",
  "receipt",
  "recovery",
  "userWait",
  "queueWait",
  "modelCalls",
  "mcpCalls",
  "fileReads",
  "fileWrites",
  "cacheHits",
  "cacheMisses",
  "cacheRefreshes",
  "initializations",
  "reuses",
  "retries",
  "repairs",
  "inputTokens",
  "outputTokens"
]);
var errorCodes = /* @__PURE__ */ new Set([
  "FileActionMismatch",
  "RevisionConflict",
  "AttemptConflict",
  "ReceiptConflict",
  "ReceiptTargetMismatch",
  "ReceiptKindMismatch",
  "MissingFixedRequest",
  "AdapterBindingMismatch",
  "AdapterConnectionMismatch",
  "ReadPreparationBindingMismatch",
  "StorePersistenceFailed",
  "LocalWriterConflict",
  "SharedTargetPausedOrOwned",
  "StepNotSubmittable",
  "RunBindingMismatch",
  "AttemptNotRetryable",
  "TrustedHostUnavailable",
  "RequiredHostCapabilityUnavailable",
  "UntrustedHostEvidence",
  "SubmissionReceiptMissing",
  "CliOperationFailed",
  "LoggingDegraded"
]);
function diagnosticRecord(value) {
  requireValue(value !== null && typeof value === "object" && !Array.isArray(value), "InvalidDiagnosticRecord", "log");
  const raw2 = value, record4 = {};
  for (const [key2, choices] of Object.entries(enums))
    if (choices.includes(String(raw2[key2])))
      record4[key2] = raw2[key2];
  if (typeof raw2.timestamp === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(raw2.timestamp))
    record4.timestamp = raw2.timestamp;
  for (const key2 of ["requestId", "traceId", "parentRequestId", "runId", "planRef", "stepKey", "actionRef", "targetRef", "serverRequestId", "processInstanceId", "adapterBinding", "errorCode"])
    if (raw2[key2] !== void 0)
      record4[key2] = logRef(raw2[key2]);
  if (typeof raw2.errorCode === "string" && errorCodes.has(raw2.errorCode))
    record4.errorCode = raw2.errorCode;
  for (const key2 of ["contractHash", "resourceSnapshotHash", "artifactHash", "requestHash"])
    if (typeof raw2[key2] === "string" && /^[a-f0-9]{64}$/.test(raw2[key2]))
      record4[key2] = raw2[key2];
  for (const key2 of ["eventSequence", "attempt", "droppedCount", "durationMs"])
    if (typeof raw2[key2] === "number" && Number.isFinite(raw2[key2]) && raw2[key2] >= 0)
      record4[key2] = raw2[key2];
  for (const key2 of ["complete", "loggingDegraded", "truncated"])
    if (typeof raw2[key2] === "boolean")
      record4[key2] = raw2[key2];
  for (const key2 of ["workload", "timings", "counters"])
    if (raw2[key2] && typeof raw2[key2] === "object") {
      record4[key2] = Object.fromEntries(Object.entries(raw2[key2]).filter(([name, number]) => numberKeys.has(name) && typeof number === "number" && Number.isFinite(number) && number >= 0));
    }
  return record4;
}
function diagnosticRun(run) {
  return {
    runRef: logRef(run.identity.runId),
    revision: run.revision,
    cancelled: run.cancelled,
    steps: run.steps.map((step) => {
      const attempt = currentAttempt(step);
      return {
        stepRef: logRef(step.definition.stepKey),
        attempt: attempt.attempt,
        state: attempt.state,
        evidenceLevel: attempt.evidenceLevel,
        ...attempt.result ? { resultStatus: attempt.result.status } : {},
        ...attempt.fileAction ? { actionRef: logRef(attempt.fileAction.actionRef) } : {}
      };
    })
  };
}
function diagnosticStatus(logger) {
  return {
    sdkVersion: "0.1.0",
    protocolVersion: "1.0",
    logging: logger.effectiveConfiguration(),
    hostIntermediateState: "unavailable",
    hostSession: "excluded",
    upload: false,
    performanceLimits: false
  };
}
async function diagnosticLogs(projectRoot, environment, query = {}) {
  projectRoot = resolve6(projectRoot);
  requireValue(["uat", "production"].includes(environment) && await realpath3(projectRoot) === projectRoot, "DiagnosticPathEscape", "logs");
  exact(query, [], ["limit", "cursor", "runId", "stepKey", "traceId"], "query");
  const limit = query.limit ?? 100;
  requireValue(Number.isSafeInteger(limit) && limit >= 1 && limit <= 200, "InvalidDiagnosticLimit", "limit");
  for (const key2 of ["runId", "stepKey", "traceId"])
    requireValue(query[key2] === void 0 || typeof query[key2] === "string", "InvalidDiagnosticFilter", key2);
  if (query.cursor) {
    exact(query.cursor, ["file", "offset"], [], "cursor");
    requireValue(/^\d{4}-\d\d-\d\d\/[A-Za-z0-9_-]+(?:\.\d+)?\.jsonl$/.test(query.cursor.file) && Number.isSafeInteger(query.cursor.offset) && query.cursor.offset >= 0, "InvalidDiagnosticCursor", "cursor");
  }
  const root = join7(projectRoot, ".ai-builder/logs/shared-builder", environment), files = [];
  try {
    requireValue(await realpath3(root) === root, "DiagnosticPathEscape", "logs");
    for (const day of await readdir4(root, { withFileTypes: true }))
      if (day.isDirectory() && /^\d{4}-\d\d-\d\d$/.test(day.name)) {
        for (const file of await readdir4(join7(root, day.name), { withFileTypes: true }))
          if (file.isFile() && /^[A-Za-z0-9_-]+(?:\.\d+)?\.jsonl$/.test(file.name))
            files.push(day.name + "/" + file.name);
      }
  } catch (error2) {
    if (errorCode(error2) !== "ENOENT")
      throw error2;
  }
  files.sort();
  if (query.cursor)
    requireValue(files.includes(query.cursor.file), "DiagnosticCursorUnavailable", "cursor");
  const records = [];
  let scannedBytes = 0, malformed = 0, incomplete = false;
  for (const file of files) {
    if (query.cursor && file < query.cursor.file)
      continue;
    let offset = query.cursor?.file === file ? query.cursor.offset : 0;
    requireValue(await realpath3(join7(root, file)) === join7(root, file), "DiagnosticPathEscape", "logs");
    const handle = await open4(join7(root, file), constants4.O_RDONLY | constants4.O_NOFOLLOW);
    try {
      const info = await handle.stat();
      requireValue(info.isFile() && offset <= info.size, "DiagnosticCursorUnavailable", "cursor");
      while (offset < info.size) {
        const buffer = Buffer.alloc(Math.min(16385, info.size - offset));
        const { bytesRead } = await handle.read(buffer, 0, buffer.length, offset);
        const end = buffer.subarray(0, bytesRead).indexOf(10);
        if (end < 0) {
          incomplete = true;
          break;
        }
        offset += end + 1;
        scannedBytes += end + 1;
        try {
          const record4 = diagnosticRecord(JSON.parse(buffer.subarray(0, end).toString("utf8")));
          if (Object.entries(query).filter(([key2]) => ["runId", "stepKey", "traceId"].includes(key2)).every(([key2, value]) => record4[key2] === logRef(value)))
            records.push(record4);
        } catch {
          malformed++;
        }
        if (records.length >= limit || scannedBytes >= 1024 * 1024)
          return { records, scannedBytes, malformed, incomplete, continuation: { file, offset } };
      }
    } finally {
      await handle.close();
    }
  }
  return { records, scannedBytes, malformed, incomplete, continuation: null };
}
async function exportDiagnostics(projectRoot, environment, logger, query, outputDirectory, run) {
  projectRoot = resolve6(projectRoot);
  const directory2 = resolve6(outputDirectory), parent = join7(projectRoot, ".ai-builder");
  requireValue(relative(parent, directory2) !== "" && !relative(parent, directory2).startsWith(".."), "DiagnosticOutputEscape", "directory");
  await privateDirectory(directory2);
  requireValue((await lstat6(directory2)).isDirectory(), "DiagnosticOutputEscape", "directory");
  const logs = await diagnosticLogs(projectRoot, environment, query);
  const status = diagnosticStatus(logger);
  status.logging.path = status.logging.path.startsWith(projectRoot + "/") ? relative(projectRoot, status.logging.path) : "stderr-or-custom-sink";
  const bundle = {
    formatVersion: "1.0",
    status,
    ...run ? { run: diagnosticRun(run) } : {},
    logs,
    exclusions: ["business-bodies", "credentials", "host-sessions"],
    uploaded: false
  };
  const path2 = join7(directory2, "diagnostics-" + randomUUID4() + ".json");
  await atomicReplace(path2, JSON.stringify(bundle));
  return { path: path2, bundleHash: contentHash(asJson2(bundle)), records: logs.records.length, continuation: logs.continuation, uploaded: false };
}

// dist/runtime/uat-view.js
import { randomUUID as randomUUID5 } from "node:crypto";
import { performance as performance8 } from "node:perf_hooks";

// dist/runtime/fix-view-wire.js
function fixPreparedViewCreate(view, input2, binding2, snapshots, rulesHash) {
  const { artifactHash, ...material2 } = view;
  requireValue(view.kind === "PreparedView" && view.policy === "ProductStrict" && view.validationPasses === 1 && view.rulesHash === rulesHash && view.inputHash === contentHash(asJson2(input2)) && artifactHash === contentHash(asJson2(material2)) && view.candidateHash === contentHash(asJson2(view.candidate.input.definition)) && same23(view.resourceSnapshotHashes, snapshots) && view.candidate.input.objectKind === "View" && view.candidate.input.operation === "Create" && same23(view.candidate.input.target, input2.target) && view.candidate.input.baseline === void 0 && view.candidate.baselineEvidence === void 0, "FixedArtifactMismatch", "create");
  const args = { applicationId: input2.target.applicationId, listId: input2.target.listId, kind: "View", input: {
    Mode: "Create",
    ObjectId: input2.target.objectId,
    Definition: { Layout: encodeUatViewCreate(view.candidate.input.definition, input2.target, input2.isDefault ?? (input2.layout !== void 0 && input2.layout.context.viewIndex.length === 0)) }
  } };
  return fixRequest({ candidate: view.candidate, validation: {
    candidateHash: contentHash(asJson2(view.candidate)),
    encodedArgumentsHash: contentHash(args),
    schemaHash: view.schemas[1].contentHash,
    policy: view.policy,
    checkedPaths: view.diffPaths
  }, binding: binding2, arguments: args, resourceSnapshotHash: contentHash(view.resourceSnapshotHashes) });
}
function fixPreparedViewUpdate(view, decoded, binding2) {
  const { artifactHash, ...material2 } = view;
  requireValue(view.kind === "PreparedView" && view.validationPasses === 1 && view.policy === "ProductChangeScopedCompatibility" && artifactHash === contentHash(asJson2(material2)) && view.candidateHash === contentHash(asJson2(view.candidate.input.definition)), "FixedArtifactMismatch", "view");
  const paths2 = view.candidate.input.changedPaths;
  requireValue(paths2.length === 1 && paths2[0].startsWith("/LayoutView/"), "ChangeOutsideScope", "changedPaths");
  const outputs = view.schemas.filter((resource) => resource.relativePath === viewRawFilterOutputPath);
  requireValue(outputs.length <= 1, "FixedArtifactMismatch", "filterOutput");
  const args = { applicationId: decoded.target.applicationId, listId: decoded.target.listId, kind: "View", input: {
    Mode: "Update",
    ObjectId: decoded.target.objectId,
    Definition: { Layout: encodeUatView(decoded, view.candidate.input.definition, paths2[0], outputs[0]?.content) }
  } };
  return fixRequest({ candidate: view.candidate, validation: {
    candidateHash: contentHash(asJson2(view.candidate)),
    encodedArgumentsHash: contentHash(args),
    schemaHash: view.schemas[0].contentHash,
    policy: view.policy,
    checkedPaths: paths2
  }, binding: binding2, arguments: args, resourceSnapshotHash: contentHash(view.resourceSnapshotHashes) });
}

// dist/runtime/list-operation-contract.js
var carriers = {
  List: { ToolName: "appbuilder_list_write", DefinitionMember: "Metadata" },
  Fields: { ToolName: "appbuilder_list_fields_write", DefinitionMember: "Fields" },
  Form: { ToolName: "appbuilder_list_object_write", DefinitionMember: "Layout" },
  View: { ToolName: "appbuilder_list_object_write", DefinitionMember: "Layout" },
  PublicForm: { ToolName: "appbuilder_list_object_write", DefinitionMember: "PublicForm" },
  Notification: { ToolName: "appbuilder_list_object_write", DefinitionMember: "Notification" },
  SampleRecords: { ToolName: "appbuilder_list_sample_records_create", DefinitionMember: "records" }
};
function listOperationMismatches(value, target2, mode) {
  const observed = object(value, "contract");
  const expected = { Target: target2, Mode: mode, ...carriers[target2] };
  return Object.entries(expected).filter(([field, value2]) => observed[field] !== value2).map(([field]) => field);
}
function requireListOperation(value, target2, mode) {
  const mismatches = listOperationMismatches(value, target2, mode);
  requireValue(mismatches.length === 0, "OperationContractMismatch", mismatches.join(","));
}

// dist/runtime/uat-view.js
var hostLayoutUpdateContextPath = "defaults/datalist/view/fixed-host-layout-update.json";
var UatViewRuntime = class _UatViewRuntime {
  session;
  writable;
  logger;
  revision20261106;
  completeLayout;
  binding;
  connection;
  mode;
  statusPolicy;
  readStatusPolicies;
  baselines = /* @__PURE__ */ new WeakSet();
  createContexts = /* @__PURE__ */ new WeakSet();
  constructor(session, writable, operation4, logger, revision20261106 = false, completeLayout = false) {
    this.session = session;
    this.writable = writable;
    this.logger = logger;
    this.revision20261106 = revision20261106;
    this.completeLayout = completeLayout;
    requireValue(typeof session.currentConnection === "function" && typeof session.resolveOwner === "function" && typeof session.read === "function" && (!writable || typeof session.confirm === "function"), "RequiredHostCapabilityUnavailable", "host");
    requireValue(["live", "offline-fixture"].includes(session.mode), "UntrustedHostEvidence", "host.mode");
    this.mode = session.mode;
    this.binding = deepFreeze(structuredClone(session.binding));
    this.connection = deepFreeze(structuredClone(session.currentConnection()));
    this.statusPolicy = session.statusPolicy ? deepFreeze(structuredClone(session.statusPolicy)) : void 0;
    this.readStatusPolicies = session.readStatusPolicies ? deepFreeze(structuredClone(session.readStatusPolicies)) : void 0;
    checkConnection(this.connection);
    checkBinding(this.binding);
    requireValue(usesUatViewRevision20261106(this.binding) === revision20261106, "AdapterRevisionMismatch", "binding.adapterBinding");
    requireValue(matchesMcpEndpoint(this.connection) && isNativeHost(this.connection.host) && this.binding.environment === this.connection.environment && this.binding.host === this.connection.host && this.binding.objectId === "list.view" && this.binding.operation === operation4 && this.binding.toolName === "appbuilder_list_object_write" && this.binding.contractHash === UAT_VIEW_CONTRACT.tools.appbuilder_list_object_write.safeContentHash, "AdapterBindingMismatch", "binding");
    this.assertSession();
  }
  /** Supply an actual host factory. JSON metadata alone cannot create a session or permit. */
  static async connect(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    return new _UatViewRuntime(await select(), true, "update", logger);
  }
  /** Explicit read-only factory: no confirmation callback, write handle or synthetic cancel permit is required. */
  static async connectReadOnly(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    return new _UatViewRuntime(await select(), false, "update", logger);
  }
  /** Create is an explicit separate factory; the retained Update factories still reject a Create binding. */
  static async connectCreate(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    return new _UatViewRuntime(await select(), true, "create", logger);
  }
  static async connectCreateReadOnly(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    return new _UatViewRuntime(await select(), false, "create", logger);
  }
  /** Explicit current snapshot factory; does not relax tool descriptor, status or host-permit requirements. */
  static async connectRevision20261106(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    const session = await select();
    requireValue(session.binding.operation === "create" || session.binding.operation === "update", "ViewModeUnsupported", "binding.operation");
    return new _UatViewRuntime(session, true, session.binding.operation, logger, true);
  }
  static async connectRevision20261106ReadOnly(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    const session = await select();
    requireValue(session.binding.operation === "create" || session.binding.operation === "update", "ViewModeUnsupported", "binding.operation");
    return new _UatViewRuntime(session, false, session.binding.operation, logger, true);
  }
  /** Independent complete-read mode requires its separately frozen descriptor and host status policy. */
  static async connectCompleteRevision20261106(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    const session = await select();
    requireValue(session.binding.operation === "create" || session.binding.operation === "update", "ViewModeUnsupported", "binding.operation");
    return new _UatViewRuntime(session, true, session.binding.operation, logger, true, true);
  }
  static async connectCompleteRevision20261106ReadOnly(select, logger) {
    requireValue(typeof select === "function", "TrustedHostUnavailable", "host");
    const session = await select();
    requireValue(session.binding.operation === "create" || session.binding.operation === "update", "ViewModeUnsupported", "binding.operation");
    return new _UatViewRuntime(session, false, session.binding.operation, logger, true, true);
  }
  capabilities() {
    const create = this.binding.operation === "create";
    const scopedReads = this.readStatusPolicies?.appbuilder_list_metadata_get && (create || this.readStatusPolicies?.appbuilder_list_object_get);
    return {
      mode: this.mode,
      authentication: "host-managed",
      GetView: create ? "unsupported" : "mapped",
      GetFields: "metadata-definition-projection",
      contractRevision: this.revision20261106 ? UAT_VIEW_REVISION_20261106.snapshotHash : "original",
      metadataVersion: this.completeLayout ? "layout-1.0" : this.revision20261106 ? "2.0" : "original",
      GetListInfo: this.completeLayout ? "complete-fields-and-view-context" : "necessary-metadata-only",
      WriteView: this.writable ? this.completeLayout ? create ? "Create/native/full-layout-settings" : "Update/native/full-layout-settings-row-colors" : create ? "Create/native/Type0/ListType1/non-default" : "Update/filter/Type0/ListType1" : "unsupported",
      liveVerified: false,
      numericStatus: this.writable && this.statusPolicy ? "host-provided-policy" : "unsupported",
      readNumericStatus: scopedReads ? "tool-scoped-host-policy" : this.mode === "offline-fixture" && this.statusPolicy ? "legacy-offline-policy" : "unsupported",
      confirmation: this.writable ? "host-permit-closure" : "unsupported",
      cancellation: this.writable ? "host-signal-gate" : "read-signal-delegated-unverified",
      conditionalWrite: "unsupported",
      serverDeduplication: "unsupported",
      NoWrite: this.writable ? "local-pre-dispatch-only" : "unsupported",
      Conflict: "unsupported",
      operationResultQuery: "absent",
      automaticReadback: false,
      automaticReplay: false,
      publish: "unsupported",
      run: "unverified"
    };
  }
  assertSession() {
    requireValue(this.session.mode === this.mode, "HostModeMismatch", "host.mode");
    requireValue(same23(this.connection, this.session.currentConnection()) && same23(this.binding, this.session.binding), "AdapterConnectionMismatch", "host");
    const statusCodes = (policy2) => policy2 ? { success: policy2.success, failed: policy2.failed } : null;
    const toolStatusCodes = (policies2) => Object.fromEntries(Object.entries(policies2 ?? {}).map(([name, policy2]) => [name, statusCodes(policy2)]));
    requireValue(same23(statusCodes(this.statusPolicy), statusCodes(this.session.statusPolicy)), "StatusPolicyMismatch", "statusPolicy");
    requireValue(same23(toolStatusCodes(this.readStatusPolicies), toolStatusCodes(this.session.readStatusPolicies)), "StatusPolicyMismatch", "readStatusPolicies");
    const descriptors = this.completeLayout ? { ...UAT_VIEW_CONTRACT.tools, ...UAT_VIEW_READ_EXTENSION.tools } : UAT_VIEW_CONTRACT.tools;
    for (const name of Object.keys(descriptors)) {
      if (!this.writable && name === "appbuilder_list_object_write")
        continue;
      if (!this.completeLayout && this.binding.operation === "create" && name === "appbuilder_list_object_get")
        continue;
      requireValue(this.session.tools.filter((tool2) => tool2.name === name).length === 1, "HostToolUnavailable", name);
    }
    if (this.completeLayout) {
      requireValue(this.readStatusPolicies?.appbuilder_list_objects_list && this.readStatusPolicies.appbuilder_list_metadata_get && this.readStatusPolicies.appbuilder_list_object_get, "NumericStatusUnverified", "completeLayout.readStatusPolicies");
    }
    if (this.statusPolicy)
      this.checkStatusPolicy(this.statusPolicy);
    for (const [name, policy2] of Object.entries(this.readStatusPolicies ?? {})) {
      requireValue(name === "appbuilder_list_object_get" || name === "appbuilder_list_metadata_get" || this.completeLayout && name === "appbuilder_list_objects_list", "StatusPolicyMismatch", "readStatusPolicies");
      this.checkStatusPolicy(policy2);
    }
  }
  checkStatusPolicy(policy2) {
    exact(policy2, ["contractHash", "evidenceRef", "success", "failed"], [], "statusPolicy");
    requireValue(typeof policy2.evidenceRef === "string" && policy2.evidenceRef.length > 0 && Number.isSafeInteger(policy2.success) && Array.isArray(policy2.failed) && policy2.failed.every(Number.isSafeInteger) && new Set(policy2.failed).size === policy2.failed.length && !policy2.failed.includes(policy2.success), "StatusPolicyMismatch", "statusPolicy");
  }
  readPolicy(name) {
    return this.readStatusPolicies?.[name] ?? (this.mode === "offline-fixture" ? this.statusPolicy : void 0);
  }
  context(action) {
    return {
      requestId: action.operationId,
      traceId: action.identity.runId,
      runId: action.identity.runId,
      planRef: action.identity.planRef,
      stepKey: action.stepKey,
      attempt: action.attempt,
      actionRef: action.actionRef,
      objectKind: "list.view",
      operation: action.binding.operation,
      toolName: action.binding.toolName,
      adapterBinding: action.binding.adapterBinding,
      contractHash: action.binding.contractHash,
      artifactHash: action.artifactHash,
      requestHash: action.payloadHash,
      resourceSnapshotHash: contentHash(asJson2(action.snapshots.map((s) => s.snapshotHash)))
    };
  }
  async stage(action, phase, call, toolName) {
    const context = { ...this.context(action), requestId: randomUUID5(), parentRequestId: action.operationId, ...toolName ? { toolName } : {} };
    const start = performance8.now();
    this.logger?.log({ level: "INFO", event: "stage.started", component: "HostMcpAdapter", context, phase });
    try {
      const result = await call();
      this.logger?.log({
        level: "INFO",
        event: "stage.finished",
        component: "HostMcpAdapter",
        context,
        phase,
        status: "Returned",
        durationMs: performance8.now() - start,
        observationSource: toolName ? "host-reported" : "runtime-direct",
        ...toolName ? { counters: { mcpCalls: 1 } } : {}
      });
      return result;
    } catch (error2) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        context,
        phase,
        status: "Failed",
        durationMs: performance8.now() - start,
        errorCode: error2 instanceof ProtocolError ? error2.code : "HostCallFailed",
        retryDisposition: "manual",
        details: { invalidPaths: error2 instanceof ProtocolError ? [error2.path] : [] }
      });
      throw error2;
    }
  }
  call(action, toolName, args) {
    this.assertSession();
    requireValue(same23(connectionOf(action.identity), this.connection), "AdapterConnectionMismatch", "action.identity");
    return deepFreeze({ toolName, arguments: structuredClone(args), association: asJson2(structuredClone(action)) });
  }
  async readCall(action, name, args, signal) {
    signal?.throwIfAborted();
    const call = this.call(action, name, args);
    return this.stage(action, "read", async () => {
      const response2 = await this.session.read(call, signal);
      this.assertSession();
      signal?.throwIfAborted();
      return parseMcpBody(response2);
    }, name);
  }
  readData(value, tool2) {
    const body = exact(value, ["Status", "Data"], ["Message", "TotalCount"], "response");
    const policy2 = this.readPolicy(tool2);
    requireValue(policy2, "NumericStatusUnverified", tool2);
    requireValue(body.Status === policy2.success && body.Data !== null, "ReadUnavailable", "Status/Data");
    return body.Data;
  }
  metadata(value, target2, owner) {
    if (!this.revision20261106) {
      requireValue(owner.listType === 1, "ViewOwnerMismatch", "owner");
      return decodeUatMetadata(value, target2, { ...owner, listType: 1 });
    }
    const metadata2 = this.completeLayout ? decodeUatLayoutMetadataRead(value, { ...target2, listType: owner.listType }) : decodeUatMetadataReadV2(value, target2);
    requireValue(same23(metadata2.owner, owner), "MetadataOwnerMismatch", "owner");
    return deepFreeze({ ...metadata2, fields: metadata2.updateFields, listSetId: metadata2.owner.listSetId });
  }
  async read(store, identity2, revision2, stepKey, attempt, sources, signal) {
    requireValue(this.binding.operation === "update", "ViewModeUnsupported", "read");
    this.assertSession();
    requireValue(this.readPolicy("appbuilder_list_object_get") && this.readPolicy("appbuilder_list_metadata_get"), "NumericStatusUnverified", "readStatusPolicies");
    signal?.throwIfAborted();
    const readBinding = { ...this.binding, operation: "read", toolName: "appbuilder_list_object_get", contractHash: sha256(UAT_VIEW_CONTRACT.tools.appbuilder_list_object_get.safeContentHash) };
    const read3 = this.completeLayout ? store.readCompleteViewHandoff : store.readHandoff;
    const { action, payload } = await read3.call(store, identity2, revision2, stepKey, attempt, readBinding, this.connection, sources);
    const owner = await this.session.resolveOwner(requireListTarget(action.target), asJson2(action), signal);
    this.assertSession();
    exact(owner, ["applicationId", "listId", "listSetId", "listType", "scope"], [], "owner");
    requireValue(owner.applicationId === requireListTarget(action.target).applicationId && owner.listId === requireListTarget(action.target).listId && owner.listType === (this.completeLayout ? requireListTarget(action.target).listType : 1) && owner.scope === "Application", "ViewOwnerMismatch", "owner");
    int64(owner.applicationId);
    int64(owner.listId);
    text(owner.listSetId, "listSetId");
    const contract4 = await this.readCall(action, "appbuilder_list_contract", { target: "View", mode: "Update" }, signal);
    requireListOperation(contract4, "View", "Update");
    const metadataBody = await this.readCall(action, "appbuilder_list_metadata_get", { applicationId: requireListTarget(action.target).applicationId, listId: requireListTarget(action.target).listId }, signal);
    const metadata2 = await this.stage(action, "validate", () => this.metadata(this.readData(metadataBody, "appbuilder_list_metadata_get"), requireListTarget(action.target), owner));
    const data3 = object(this.readData(await this.readCall(action, "appbuilder_list_object_get", payload, signal), "appbuilder_list_object_get"), "Data");
    for (const key2 of Object.keys(data3))
      requireValue(key2 === "Layout" || ["Notification", "WorkflowBundle", "PublicForm"].includes(key2) && data3[key2] === null, "UnexpectedObjectBody", "Data/" + key2);
    const decoded = await this.stage(action, "validate", () => decodeUatView(data3.Layout, requireListTarget(action.target)));
    const layoutContext = this.completeLayout ? await this.readLayoutContext(action, metadata2, decoded, signal) : void 0;
    const result = deepFreeze({ action, decoded, owner: structuredClone(owner), metadata: metadata2, ...layoutContext ? { layoutContext } : {} });
    this.baselines.add(result);
    return result;
  }
  async readCreate(store, identity2, revision2, stepKey, attempt, sources, expectedListSetId, signal) {
    this.assertSession();
    requireValue(this.binding.operation === "create", "ViewModeUnsupported", "readCreate");
    text(expectedListSetId, "expectedListSetId");
    requireValue(this.readPolicy("appbuilder_list_metadata_get"), "NumericStatusUnverified", "metadata_get");
    signal?.throwIfAborted();
    const readBinding = { ...this.binding, toolName: "appbuilder_list_contract", contractHash: sha256(UAT_VIEW_CONTRACT.tools.appbuilder_list_contract.safeContentHash) };
    const read3 = this.completeLayout ? store.readCompleteViewHandoff : store.readCreateHandoff;
    const { action, payload } = await read3.call(store, identity2, revision2, stepKey, attempt, readBinding, this.connection, sources);
    const owner = await this.session.resolveOwner(requireListTarget(action.target), asJson2(action), signal);
    this.assertSession();
    exact(owner, ["applicationId", "listId", "listSetId", "listType", "scope"], [], "owner");
    requireValue(owner.applicationId === requireListTarget(action.target).applicationId && owner.listId === requireListTarget(action.target).listId && owner.listType === (this.completeLayout ? requireListTarget(action.target).listType : 1) && owner.scope === "Application" && owner.listSetId === expectedListSetId, "ViewOwnerMismatch", "owner");
    int64(owner.applicationId);
    int64(owner.listId);
    text(owner.listSetId, "listSetId");
    const contract4 = await this.readCall(action, "appbuilder_list_contract", payload, signal);
    requireListOperation(contract4, "View", "Create");
    const body = await this.readCall(action, "appbuilder_list_metadata_get", { applicationId: requireListTarget(action.target).applicationId, listId: requireListTarget(action.target).listId }, signal);
    const metadata2 = await this.stage(action, "validate", () => this.metadata(this.readData(body, "appbuilder_list_metadata_get"), requireListTarget(action.target), owner));
    const fields = { listId: requireListTarget(action.target).listId, values: "version" in metadata2 ? viewCreateFields(metadata2) : metadata2.fields.map((f, i) => {
      const source2 = metadata2.definitions[i].Definition;
      return { ...f, fieldId: source2.FieldID, displayName: text(source2.DisplayName, "Fields.DisplayName") };
    }) };
    const layoutContext = this.completeLayout ? await this.readLayoutContext(action, metadata2, void 0, signal) : void 0;
    const metadataEvidence = { source: "McpRead", complete: true, contentHash: viewCreateMetadataHash({
      owner,
      fields,
      ...layoutContext ? { layout: { type: 0, settings: {}, context: layoutContext } } : {}
    }) };
    const result = deepFreeze({ action, owner: structuredClone(owner), metadata: metadata2, fields, metadataEvidence, readActionHash: contentHash(asJson2(action)), ...layoutContext ? { layoutContext } : {} });
    this.createContexts.add(result);
    return result;
  }
  async readLayoutContext(action, metadata2, primary, signal) {
    const target2 = requireListTarget(action.target), body = await this.readCall(action, "appbuilder_list_objects_list", { applicationId: target2.applicationId, listId: target2.listId }, signal);
    const index = object(this.readData(body, "appbuilder_list_objects_list"), "objects.Data");
    requireValue(Array.isArray(index.Items), "IncompleteViewIndex", "Items");
    const ids = index.Items.filter((value) => object(value, "object").Kind === "View").map((value) => int64(object(value, "View").ObjectID));
    requireValue(new Set(ids).size === ids.length && (!primary || ids.includes(target2.objectId)), "IncompleteViewIndex", "ObjectID");
    const layouts = primary ? [primary] : [];
    for (const objectId of ids.filter((id3) => id3 !== primary?.target.objectId)) {
      const data3 = object(this.readData(await this.readCall(action, "appbuilder_list_object_get", { applicationId: target2.applicationId, listId: target2.listId, kind: "View", objectId }, signal), "appbuilder_list_object_get"), "Data");
      for (const key2 of Object.keys(data3))
        requireValue(key2 === "Layout" || ["Notification", "WorkflowBundle", "PublicForm"].includes(key2) && data3[key2] === null, "UnexpectedObjectBody", "Data/" + key2);
      layouts.push(decodeUatView(data3.Layout, { ...target2, objectId }));
    }
    return deepFreeze(decodeUatLayoutContext(target2, metadata2.definitions, index, layouts));
  }
  async prepareLayoutUpdate(store, identity2, revision2, stepKey, attempt, inputValue2, baseline, sourcesValue, signal) {
    this.assertSession();
    requireValue(this.writable && this.completeLayout && this.binding.operation === "update", "ViewModeUnsupported", "prepareLayoutUpdate");
    asJson2({ inputValue: inputValue2, sourcesValue, identity: identity2 });
    const input2 = deepFreeze(structuredClone(inputValue2)), sources = deepFreeze(structuredClone(sourcesValue)), fixedIdentity = deepFreeze(structuredClone(identity2));
    requireValue(this.baselines.has(baseline) && baseline.layoutContext && !baseline.metadata.readOnly && same23(input2.target, requireListTarget(baseline.action.target)) && same23(input2.baseline, baseline.decoded.definition) && same23(input2.context, baseline.layoutContext) && same23(input2.baselineEvidence, { source: "McpRead", complete: true, contentHash: contentHash(asJson2(baseline.decoded.definition)) }) && same23(fixedIdentity, baseline.action.identity) && baseline.action.stepKey === stepKey && baseline.action.attempt === attempt && same23(sources.map((source3) => source3.ref), baseline.action.snapshots), "UntrustedViewBaseline", "baseline");
    const run = await store.loadRun(fixedIdentity.runId), step = run.steps.find((step2) => step2.definition.stepKey === stepKey);
    requireValue(same23(run.identity, fixedIdentity) && run.revision === revision2 && !run.cancelled && step && currentAttempt(step).attempt === attempt && currentAttempt(step).state === "Pending" && same23(currentAttempt(step).readAction, baseline.action), "ReadPreparationBindingMismatch", "baseline.action");
    const selected2 = sources.filter((source3) => source3.ref.agentType === "ListLayoutAgent");
    requireValue(selected2.length === 1, "SnapshotBindingMismatch", "sources");
    const source2 = selected2[0], snapshot = await restoreResourceSnapshot(source2.ref, { releaseDirectory: source2.releaseDirectory }, source2.profileRoot);
    const prepared2 = await new ViewPreparer({ viewSnapshot: snapshot, context: this.context(baseline.action), ...this.logger ? { logger: this.logger } : {} }).prepareLayoutUpdate(input2, signal);
    const content = JSON.stringify({ input: input2, decoded: baseline.decoded, action: baseline.action });
    const candidate3 = { ...prepared2.candidate, input: { ...prepared2.candidate.input, resources: [
      ...prepared2.resources,
      { relativePath: hostLayoutUpdateContextPath, content, contentHash: resourceDigest(content), kind: "Default" }
    ] } };
    const args = { applicationId: input2.target.applicationId, listId: input2.target.listId, kind: "View", input: {
      Mode: "Update",
      ObjectId: input2.target.objectId,
      Definition: { Layout: encodeUatViewLayoutUpdate(baseline.decoded, candidate3.input.definition) }
    } };
    validateFormWire(args, native_form_generated_default.formOperation.InputSchema);
    const request = fixRequest({
      candidate: candidate3,
      binding: this.binding,
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2(sources.map((source3) => source3.ref.snapshotHash))),
      validation: {
        candidateHash: contentHash(asJson2(candidate3)),
        encodedArgumentsHash: contentHash(asJson2(args)),
        schemaHash: contentHash(asJson2(native_form_generated_default.formOperation.InputSchema)),
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: candidate3.input.changedPaths
      }
    });
    this.assertSession();
    return store.prepareRequest(fixedIdentity, revision2, stepKey, attempt, request, sources, signal);
  }
  async restoreLayoutUpdate(store, identity2, revision2, stepKey, attempt, signal) {
    requireValue(this.completeLayout && this.binding.operation === "update", "ViewModeUnsupported", "restoreLayoutUpdate");
    const request = await store.restoreFixedRequest(identity2, revision2, stepKey, attempt, signal);
    const run = await store.loadRun(identity2.runId), step = run.steps.find((step2) => step2.definition.stepKey === stepKey);
    requireValue(run.revision === revision2 && step && same23(currentAttempt(step).prepared?.request, request), "MissingFixedRequest", "request");
    this.checkStoredRequest(request, requireListTarget(step.definition.target), currentAttempt(step).readAction);
    return request;
  }
  encodeCreate(view, context, input2) {
    try {
      requireValue(this.writable, "ReadOnlyHostAdapter", "encodeCreate");
      this.assertSession();
      requireValue(this.binding.operation === "create" && this.createContexts.has(context) && !context.metadata.readOnly && same23(input2.target, requireListTarget(context.action.target)) && same23(input2.owner, context.owner) && same23(input2.fields, context.fields) && same23(input2.metadataEvidence, context.metadataEvidence) && input2.readActionHash === context.readActionHash && (!this.completeLayout || same23(input2.layout?.context, context.layoutContext)), "UntrustedCreateMetadata", "context");
      const request = fixPreparedViewCreate(view, input2, this.binding, context.action.snapshots.map((s) => s.snapshotHash), this.revision20261106 ? VIEW_CREATE_REVISION_20261106_RULES_HASH : VIEW_CREATE_RULES_HASH);
      this.logger?.log({
        level: "DEBUG",
        event: "stage.finished",
        component: "HostMcpAdapter",
        context: { ...this.context(context.action), artifactHash: view.artifactHash, requestHash: request.requestHash },
        phase: "validate",
        status: "CodecValidated",
        details: { parameterKeys: ["applicationId", "listId", "kind", "input.Mode", "input.ObjectId", "input.Definition.Layout"], automaticReadback: false, automaticReplay: false }
      });
      return request;
    } catch (error2) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        ...this.createContexts.has(context) ? { context: this.context(context.action) } : {},
        phase: "validate",
        status: "Failed",
        errorCode: error2 instanceof ProtocolError ? error2.code : "ViewCreateCodecFailed",
        retryDisposition: "none",
        details: { invalidPaths: error2 instanceof ProtocolError ? [error2.path] : [] }
      });
      throw error2;
    }
  }
  encode(view, baseline) {
    try {
      return this.encodeChecked(view, baseline);
    } catch (error2) {
      this.logger?.log({
        level: "ERROR",
        event: "runtime.error",
        component: "HostMcpAdapter",
        ...this.baselines.has(baseline) ? { context: this.context(baseline.action) } : {},
        phase: "validate",
        status: "Failed",
        errorCode: error2 instanceof ProtocolError ? error2.code : "ViewCodecFailed",
        retryDisposition: "none",
        details: { invalidPaths: error2 instanceof ProtocolError ? [error2.path] : [] }
      });
      throw error2;
    }
  }
  encodeChecked(view, baseline) {
    requireValue(this.writable, "ReadOnlyHostAdapter", "encode");
    requireValue(this.binding.operation === "update", "ViewModeUnsupported", "encode");
    this.assertSession();
    requireValue(this.baselines.has(baseline) && !baseline.metadata.readOnly && same23(requireListTarget(view.candidate.input.target), requireListTarget(baseline.decoded.target)) && same23(view.candidate.input.baseline, baseline.decoded.definition) && view.candidate.baselineEvidence?.source === "McpRead" && same23(view.resourceSnapshotHashes, baseline.action.snapshots.map((s) => s.snapshotHash)), "UntrustedViewBaseline", "baseline");
    requireValue(view.candidate.input.objectKind === "View" && view.candidate.input.operation === "Update", "ViewModeUnsupported", "operation");
    const request = fixPreparedViewUpdate(view, baseline.decoded, this.binding);
    this.logger?.log({
      level: "DEBUG",
      event: "stage.finished",
      component: "HostMcpAdapter",
      context: this.context(baseline.action),
      phase: "validate",
      status: "CodecValidated",
      details: {
        parameterKeys: ["applicationId", "listId", "kind", "input.Mode", "input.ObjectId", "input.Definition.Layout"],
        preservedCount: Object.keys(object(baseline.decoded.wire, "wire")).length - 1,
        invalidPaths: view.diffPaths,
        automaticReadback: false,
        automaticReplay: false
      }
    });
    return request;
  }
  checkRequest(request, target2) {
    parseEnvelope({ protocolVersion: "1.0", sdkVersion: "0.1.0", context: { requestId: "codec", traceId: "codec" }, message: "FixedRequest", payload: request });
    requireValue(same23(request.binding, this.binding) && same23(request.candidate.input.target, target2) && request.candidate.input.objectKind === "View" && request.candidate.input.operation.toLowerCase() === this.binding.operation, "AdapterBindingMismatch", "request");
    if (this.binding.operation === "create") {
      requireValue(same23(request.arguments, { applicationId: target2.applicationId, listId: target2.listId, kind: "View", input: {
        Mode: "Create",
        ObjectId: target2.objectId,
        Definition: { Layout: encodeUatViewCreate(request.candidate.input.definition, target2, this.completeLayout ? request.candidate.input.definition.IsDefault : false) }
      } }), "CodecCandidateMismatch", "Create");
      return;
    }
    const args = object(request.arguments, "arguments"), input2 = object(args.input, "input"), definition = exact(input2.Definition, ["Layout"], [], "Definition");
    const decoded = decodeUatView(definition.Layout, target2);
    requireValue(same23(decoded.definition, request.candidate.input.definition), "CodecCandidateMismatch", "Definition.Layout");
  }
  checkStoredRequest(request, target2, action) {
    this.checkRequest(request, target2);
    const contexts = request.candidate.input.resources.filter((resource) => resource.relativePath === hostLayoutUpdateContextPath);
    if (!contexts.length)
      return;
    requireValue(this.completeLayout && this.binding.operation === "update" && contexts.length === 1, "AdapterBindingMismatch", "layoutUpdate");
    const captured = object(JSON.parse(contexts[0].content), "context"), input2 = captured.input, decoded = captured.decoded;
    requireValue(same23(captured.action, action) && same23(input2.target, target2) && same23(input2.baseline, decoded.definition), "ReadPreparationBindingMismatch", "context");
    const rebuilt = prepareViewLayoutUpdate(input2, request.candidate.input.resources);
    requireValue(same23(rebuilt.input.definition, request.candidate.input.definition) && same23(rebuilt.input.baseline, request.candidate.input.baseline) && same23(rebuilt.input.changedPaths, request.candidate.input.changedPaths) && same23(rebuilt.input.references, request.candidate.input.references), "CodecCandidateMismatch", "definition");
    const wire = object(object(object(request.arguments, "arguments").input, "input").Definition, "Definition").Layout;
    requireValue(same23(wire, encodeUatViewLayoutUpdate(decoded, rebuilt.input.definition)), "CodecCandidateMismatch", "Layout");
  }
  /** The only write entry: durable Store action first. No public raw dispatch/submit method bypasses this barrier. */
  async submitStored(store, identity2, revision2, stepKey, attempt, signal) {
    requireValue(this.writable, "ReadOnlyHostAdapter", "submit");
    this.assertSession();
    if (this.binding.operation === "create")
      requireValue(this.statusPolicy, "NumericStatusUnverified", "Create.statusPolicy");
    const run = await store.loadRun(identity2.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(step && (currentAttempt(step).prepared?.kind === "PreparedView" || this.completeLayout && currentAttempt(step).prepared?.kind === "FixedRequest") && currentAttempt(step).prepared?.request, "MissingFixedRequest", "request");
    if (currentAttempt(step).prepared?.kind === "FixedRequest")
      requireValue(currentAttempt(step).prepared.request.candidate.input.resources.some((resource) => resource.relativePath === hostLayoutUpdateContextPath), "MissingFixedRequest", "layoutUpdate");
    this.checkStoredRequest(currentAttempt(step).prepared.request, requireListTarget(step.definition.target), currentAttempt(step).readAction);
    if (signal?.aborted)
      return { run: await store.cancelRun(identity2, revision2), duplicate: false };
    const handoff2 = await store.fileHandoff(identity2, revision2, stepKey, attempt, "Submit", this.binding, this.connection);
    const request = handoff2.payload, action = handoff2.action;
    let invoked = false, outcome;
    try {
      const call = this.call(action, this.binding.toolName, request.arguments);
      signal?.throwIfAborted();
      const permit = await this.stage(action, "handoff", () => this.session.confirm(call, request, contentHash(asJson2(action)), signal));
      this.assertSession();
      signal?.throwIfAborted();
      requireValue(permit.actionHash === contentHash(asJson2(action)) && permit.requestHash === request.requestHash && same23(permit.connection, this.connection) && typeof permit.invoke === "function" && typeof permit.cancel === "function", "HostPermitMismatch", "permit");
      const gate = await store.loadRun(identity2.runId), gateStep = gate.steps.find((s) => s.definition.stepKey === stepKey);
      requireValue(!gate.cancelled && gateStep && currentAttempt(gateStep).state === "Submitting" && same23(currentAttempt(gateStep).fileAction, action), "HostDispatchGateClosed", "action");
      signal?.throwIfAborted();
      this.assertSession();
      invoked = true;
      const cancel = () => {
        void Promise.resolve().then(() => permit.cancel()).catch(() => {
          this.logger?.log({
            level: "WARN",
            event: "runtime.error",
            component: "HostMcpAdapter",
            context: this.context(action),
            phase: "handoff",
            errorCode: "HostCancellationUnconfirmed",
            retryDisposition: "manual"
          });
        });
      };
      signal?.addEventListener("abort", cancel, { once: true });
      let response2;
      try {
        response2 = await this.stage(action, "save", () => permit.invoke(signal), this.binding.toolName);
      } finally {
        signal?.removeEventListener("abort", cancel);
      }
      outcome = { result: await this.stage(action, "receipt", () => this.decodeReceipt(response2, requireListTarget(action.target))) };
      try {
        this.assertSession();
      } catch {
        const result = interruptedSubmission("Transport", "ConnectionChangedInFlight");
        outcome = { result: validateResult({
          ...result,
          ...outcome.result.actualStatus === void 0 ? {} : { actualStatus: outcome.result.actualStatus },
          partialReceipts: [...outcome.result.partialReceipts, ...outcome.result.receipt ? [outcome.result.receipt] : []]
        }) };
      }
    } catch (error2) {
      const code = signal?.aborted ? invoked ? "CancelledInFlight" : "CancelledBeforeDispatch" : error2 instanceof ProtocolError ? error2.code : "HostCallFailed";
      outcome = invoked ? { result: interruptedSubmission(signal?.aborted ? "User" : "Transport", code) } : {
        result: validateResult({ status: signal?.aborted ? "Cancelled" : "Failed", partialReceipts: [], error: { code, paths: [], source: "Host", disposition: "none" } }),
        noWrite: { source: "Adapter", operationId: action.operationId, code }
      };
    }
    const receipt = { action, outcome };
    this.logger?.log({
      level: outcome.result.status === "Unknown" ? "WARN" : "INFO",
      event: "stage.finished",
      component: "HostMcpAdapter",
      context: this.context(action),
      phase: "receipt",
      status: outcome.result.status,
      ...outcome.result.error ? { errorCode: outcome.result.error.code, retryDisposition: outcome.result.error.disposition } : {},
      ...outcome.result.serverRequestId ? { serverRequestId: outcome.result.serverRequestId } : {},
      details: { automaticReadback: false, automaticReplay: false, idSource: "receipt" }
    });
    let saved = await store.loadRun(identity2.runId), cancellation8;
    if (signal?.aborted) {
      try {
        saved = await store.cancelRun(identity2, saved.revision);
        cancellation8 = "confirmed";
      } catch {
        saved = await store.loadRun(identity2.runId);
        cancellation8 = "unconfirmed";
      }
    }
    const accepted = await store.acceptReceipt(identity2, saved.revision, receipt);
    return { ...accepted, ...cancellation8 ? { cancellation: cancellation8 } : {} };
  }
  decodeReceipt(response2, target2) {
    let body;
    try {
      body = parseMcpBody({ ...response2, isError: false });
    } catch {
      return validateResult({ ...interruptedSubmission("Transport", "InvalidMcpContent"), ...response2.serverRequestId ? { serverRequestId: response2.serverRequestId } : {} });
    }
    const policy2 = this.statusPolicy;
    const result = decodeNumericReceipt(body, "List", policy2, { ListId: target2.listId, Kind: "View", ObjectIds: [target2.objectId] }, response2.isError !== void 0 && response2.isError !== false);
    const partialReceipts = [...result.partialReceipts];
    if (result.status !== "Succeeded") {
      try {
        const raw2 = object(body, "response").Receipt;
        const observed = { ...object(raw2, "Receipt"), kind: "McpList" };
        validateReceipt(observed);
        const r = observed;
        requireValue(r.ListId === target2.listId && r.Kind === "View" && r.ObjectIds.length === 1 && r.ObjectIds[0] === target2.objectId, "ReceiptTargetMismatch", "Receipt");
        partialReceipts.push(r);
      } catch {
      }
    }
    return validateResult({ ...result, partialReceipts, ...response2.serverRequestId ? { serverRequestId: response2.serverRequestId } : {} });
  }
  /** Late delivery is host supplied and merges the original durable action. It never invokes any MCP tool. */
  async receiveStored(store, identity2, revision2, action, receive) {
    requireValue(this.writable, "ReadOnlyHostAdapter", "receive");
    this.assertSession();
    requireValue(typeof receive === "function", "TrustedHostUnavailable", "receive");
    const run = await store.loadRun(identity2.runId), step = run.steps.find((s) => s.definition.stepKey === action.stepKey);
    requireValue(same23(run.identity, identity2) && step && currentAttempt(step).fileAction && same23(currentAttempt(step).fileAction, action) && action.kind === "Submit" && same23(action.binding, this.binding) && same23(connectionOf(action.identity), this.connection) && currentAttempt(step).prepared?.request, "FileActionMismatch", "action");
    this.checkStoredRequest(currentAttempt(step).prepared.request, requireListTarget(action.target), currentAttempt(step).readAction);
    const response2 = await receive();
    this.assertSession();
    return store.acceptReceipt(identity2, revision2, { action, outcome: { result: this.decodeReceipt(response2, requireListTarget(action.target)) } });
  }
};

// dist/runtime/form-validation-metadata.js
function formValidationFields(metadata2) {
  return deepFreeze(metadata2.definitions.map(({ Definition }) => {
    const field = structuredClone(Definition);
    const rules = typeof field.Rules === "string" ? JSON.parse(field.Rules) : field.Rules;
    if (rules !== void 0) {
      assertJson(rules);
      return { ...field, Rules: rules };
    }
    return field;
  }));
}

// dist/runtime/standard-list-defaults.js
var STANDARD_LIST_DEFAULT_VIEW_URL = "default";
function validateStandardListFieldOrder(order, names) {
  if (order === void 0)
    return;
  requireValue(Array.isArray(order) && order.length === names.length && new Set(order).size === names.length && order.every((name) => typeof name === "string" && names.includes(name)), "InvalidStandardListFieldOrder", "fieldOrder");
}
var rule = (rules, key2) => rules !== null && typeof rules === "object" && !Array.isArray(rules) && rules[key2] === true;
var editableType = (type3) => type3 !== "autonumber" && type3 !== "calculated-column";
var requiredFormField = (field) => field.editable && (field.required || field.name === "Title");
function planStandardListDefaults(plan2) {
  requireValue(plan2.titleFieldId !== void 0 || plan2.systemFieldMode === "ServerDefault", "BasicListTitleFieldRequired", "Title");
  const fields = [
    {
      name: "Title",
      type: "input",
      required: plan2.titleFieldOptions?.titleFieldRequired === true,
      editable: true,
      ...plan2.titleFieldId === void 0 ? {} : { id: plan2.titleFieldId }
    },
    ...plan2.fields.map((field) => ({
      name: trimBuilderWhitespace(text(field.internalName, "internalName")),
      type: field.type,
      id: field.fieldId,
      required: rule(field.rules, "required"),
      editable: editableType(field.type) && !rule(field.rules, "readonly")
    }))
  ];
  const names = fields.map((field) => ordinalIgnoreCaseKey(text(field.name, "internalName")));
  requireValue(new Set(names).size === names.length, "DuplicateStandardListField", "fields");
  validateStandardListFieldOrder(plan2.fieldOrder, fields.map((field) => field.name));
  if (plan2.fieldOrder) {
    const positions = new Map(plan2.fieldOrder.map((name, index) => [name, index]));
    fields.sort((a, b) => positions.get(a.name) - positions.get(b.name));
  }
  const form = fields.filter((field) => field.editable).map((field) => field.name);
  const view = fields.filter((field) => field.type !== "richtext" && field.type !== "list").map((field) => field.name);
  assertStandardListDefaultCoverage(fields, {
    form: form.map((name) => ({ name, editable: true })),
    view: view.map((name) => ({ name, visible: true }))
  });
  return deepFreeze({
    applicationId: plan2.applicationId,
    listId: plan2.listId,
    fields,
    form,
    view,
    ...plan2.fieldOrder ? { enforceFormOrder: true } : {}
  });
}
function assertStandardListDefaultCoverage(fields, coverage) {
  if (coverage.form) {
    for (const field of fields.filter(requiredFormField)) {
      const matches6 = coverage.form.filter((control) => control.name === field.name);
      requireValue(matches6.length === 1 && matches6[0].editable, "StandardListDefaultFormFieldMissingOrNotEditable", field.name);
    }
  }
  if (coverage.view) {
    const title = coverage.view.filter((column) => column.name === "Title");
    requireValue(title.length === 1 && title[0].visible, "StandardListDefaultViewTitleNotVisible", "Title");
  }
}
function resolveStandardListDefaultFields(plan2, metadata2) {
  requireValue(metadata2.owner.applicationId === plan2.applicationId && metadata2.owner.listId === plan2.listId && metadata2.owner.listType === 1, "StandardListDefaultOwnerMismatch", "metadata");
  const definitions = formValidationFields(metadata2);
  const resolved = plan2.fields.map((field) => {
    const matches6 = definitions.filter((definition2) => definition2.InternalName === field.name);
    const definition = matches6[0];
    requireValue(matches6.length === 1 && definition && definition.ListID === plan2.listId && definition.Type === field.type && (field.id === void 0 || definition.FieldID === field.id) && definition.IsSystem === (field.name === "Title") && (field.name !== "Title" || definition.FieldName === "Title"), "StandardListDefaultFieldMismatch", field.name);
    int64(definition.FieldID, field.name);
    const required3 = rule(definition.Rules, "required");
    const editable = editableType(definition.Type) && !rule(definition.Rules, "readonly");
    requireValue((!field.required || required3) && (!field.editable || editable), "StandardListDefaultFieldRulesMismatch", field.name);
    return { ...field, required: field.required || required3, definition };
  });
  const byName = new Map(resolved.map((field) => [field.name, field.definition]));
  for (const definition of definitions) {
    if (!definition.IsSystem && editableType(definition.Type) && rule(definition.Rules, "required") && !rule(definition.Rules, "readonly")) {
      requireValue(byName.has(definition.InternalName), "UnplannedRequiredStandardListField", definition.InternalName);
    }
  }
  return deepFreeze({
    scope: { applicationId: plan2.applicationId, listId: plan2.listId },
    fields: resolved,
    form: plan2.form.map((name) => byName.get(name)),
    view: plan2.view.map((name) => byName.get(name)),
    ...plan2.enforceFormOrder ? { enforceFormOrder: true } : {}
  });
}
function buildStandardListDefaultViewColumns(fields) {
  return defaultViewColumns(fields.view);
}
function assertStandardListDefaultForm(fields, definition) {
  const controls = controlTreeEntries(definition.LayoutView).flatMap(({ control }) => {
    const field = fields.fields.find((value) => value.definition.FieldName === control.binding || value.definition.FieldID === control.fieldID);
    if (!field)
      return [];
    requireValue(control.binding === field.definition.FieldName && control.fieldID === field.definition.FieldID && control.type === field.type, "StandardListDefaultFormBindingMismatch", field.name);
    const attrs = control.attrs;
    return [{ name: field.name, editable: control.readonly !== true && control.disabled !== true && control.hidden !== true && !rule(attrs, "readonly") && !rule(attrs, "disabled") && !rule(attrs, "hidden") && (!field.required || rule(attrs, "required")) }];
  });
  assertStandardListDefaultCoverage(fields.fields, { form: controls });
  if (fields.enforceFormOrder) {
    const planned = new Set(fields.form.map((field) => field.InternalName));
    const actual = controls.filter((control) => planned.has(control.name));
    requireValue(actual.length === fields.form.length && actual.every((control, index) => control.name === fields.form[index].InternalName), "StandardListDefaultFormOrderMismatch", "Form");
  }
}
function assertStandardListDefaultView(fields, definition) {
  const columns = object(definition.LayoutView, "LayoutView").layout;
  requireValue(definition.Type === 0 && definition.IsDefault === true && Array.isArray(columns), "StandardListDefaultViewMismatch", "View");
  const coverage = columns.flatMap((value) => {
    const column = object(value, "column");
    const field = fields.fields.find((entry) => entry.definition.FieldName === column.FieldName || entry.definition.FieldID === column.FieldID);
    if (!field)
      return [];
    requireValue(column.FieldID === field.definition.FieldID && column.FieldName === field.definition.FieldName && column.Type === field.type, "StandardListDefaultViewBindingMismatch", field.name);
    return [{ name: field.name, visible: column.Show === true }];
  });
  assertStandardListDefaultCoverage(fields.fields, { view: coverage });
  const planned = new Set(fields.view.map((field) => field.InternalName));
  const visible = coverage.filter((column) => column.visible && planned.has(column.name));
  requireValue(visible.length === fields.view.length && visible.every((column, index) => column.name === fields.view[index].InternalName), "StandardListDefaultViewColumnsMismatch", "View");
}
function assertDisplay(value, formId) {
  const layout = object(typeof value === "string" ? JSON.parse(value) : value, "LayoutView");
  for (const mode of ["add", "edit", "view"]) {
    requireValue(layout[mode] === formId, "StandardListDefaultDisplayBindingMismatch", mode);
  }
}
function assertStandardListDefaultRequest(fields, target2, kind2, args, formId) {
  const request = object(args, "request"), input2 = object(request.input, "request.input");
  requireValue(target2.listType === 1 && fields.scope.applicationId === target2.applicationId && fields.scope.listId === target2.listId && request.applicationId === target2.applicationId && request.listId === target2.listId, "StandardListDefaultOwnerMismatch", kind2);
  if (kind2 === "FormDisplay") {
    requireValue(input2.Mode === "Update" && target2.objectId === target2.listId, "StandardListDefaultRequestMismatch", kind2);
    assertDisplay(object(input2.Metadata, "Metadata").LayoutView, int64(formId));
    return;
  }
  requireValue(request.kind === kind2 && input2.Mode === "Create" && input2.ObjectId === target2.objectId, "StandardListDefaultRequestMismatch", kind2);
  const layout = object(input2.Definition, "Definition").Layout;
  if (kind2 === "Form")
    assertStandardListDefaultForm(fields, decodeFormUpdateLayout(layout, target2).definition);
  else
    assertStandardListDefaultView(fields, decodeUatView(layout, target2).definition);
}
function readData(response2, label3) {
  const body = object(parseMcpBody(response2), label3);
  requireValue(body.Status === 0, "StandardListDefaultReadUnavailable", label3);
  return object(body.Data, label3 + ".Data");
}
function verifyStandardListDefaultsReadback(plan2, ids, reads, expectedViewUrl, expectedFields = []) {
  const formId = int64(ids.formId, "formId"), viewId = int64(ids.viewId, "viewId");
  const base2 = { applicationId: int64(plan2.applicationId), listId: int64(plan2.listId), listType: 1 };
  const metadata2 = readData(reads.metadata, "metadata");
  const fields = resolveStandardListDefaultFields(plan2, decodeUatMetadataReadV2(metadata2, base2));
  for (const expected of expectedFields.filter((field) => field.Type === "radio" && rule(field.Rules, "show_color"))) {
    const actual = fields.fields.find((field) => field.definition.FieldID === expected.FieldID)?.definition;
    const actualRules = object(actual?.Rules, "Rules");
    const expectedRules = object(expected.Rules, "Rules");
    for (const key2 of ["show_color", "choices", "color_choices"]) {
      const saved = actualRules[key2];
      requireValue(saved !== void 0 && canonicalJson(saved) === canonicalJson(expectedRules[key2]), "StandardListRadioColorsReadbackMismatch", `${expected.InternalName}.Rules.${key2}`);
    }
  }
  const index = object(metadata2.ObjectIndex, "metadata.ObjectIndex");
  requireValue(Array.isArray(index.Items), "IncompleteObjectIndex", "metadata.ObjectIndex.Items");
  const items2 = index.Items.map((item) => object(item, "metadata.ObjectIndex.Items"));
  requireValue(items2.filter((item) => item.Kind === "Form" && item.Type === 1 && item.ObjectID === formId).length === 1, "StandardListDefaultFormMissingFromIndex", "metadata.ObjectIndex.Items");
  const defaultViews = items2.filter((item) => item.Kind === "View" && item.IsDefault === true);
  requireValue(defaultViews.length === 1 && defaultViews[0].Type === 0 && defaultViews[0].ObjectID === viewId, "StandardListDefaultViewMismatchInIndex", "metadata.ObjectIndex.Items");
  assertStandardListDefaultForm(fields, decodeFormUpdateLayout(readData(reads.form, "Form").Layout, { ...base2, objectId: formId }).definition);
  const view = decodeUatView(readData(reads.view, "View").Layout, { ...base2, objectId: viewId }).definition;
  assertStandardListDefaultView(fields, view);
  if (expectedViewUrl !== void 0) {
    requireValue(object(view.Ext1, "View.Ext1").Url === expectedViewUrl, "StandardListDefaultViewUrlMismatch", "View.Ext1.Url");
  }
  assertDisplay(metadata2.LayoutView, formId);
}

// dist/runtime/list-coordinator.js
var rootKey = "create-list";
var childKeys = ["fields", "default-form", "default-view", "display"];
var kinds = ["BasicList", "Fields", "Form", "View", "FormDisplay", "Notification"];
var modes = ["Create", "Create", "Update", "Update", "Update", "Create"];
var requiredKeys = (plan2) => [rootKey, ...childKeys.filter((key2) => key2 !== "fields" || plan2.fields.length > 0), ...plan2.notificationId ? ["notification"] : []];
var guid = /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i;
function confirmedFieldAddition(intent, saved) {
  if (intent.generatedIds !== void 0 || intent.type !== "radio" || intent.rules?.show_color !== true)
    return intent;
  const rules = object(saved.Rules, "field.Rules");
  requireValue(Array.isArray(rules.color_choices), "InvalidConfirmedRadioChoices", intent.internalName);
  const generatedIds = rules.color_choices.map((choice) => text(object(choice, "color_choices").key, "color_choices.key"));
  requireValue(Array.isArray(intent.rules.choices) && generatedIds.length === intent.rules.choices.length && generatedIds.every((id3) => guid.test(id3)) && new Set(generatedIds.map((id3) => id3.toLowerCase())).size === generatedIds.length, "InvalidConfirmedRadioChoices", intent.internalName);
  return { ...intent, generatedIds };
}
function checkPlan(plan2) {
  exact(plan2, ["applicationId", "listId", "title", "description", "fields"], ["notificationId", "titleFieldId", "systemFieldMode", "titleFieldOptions", "fieldOrder"], "plan");
  int64(plan2.applicationId);
  int64(plan2.listId);
  text(plan2.title, "title");
  requireValue(plan2.title.trim().length > 0 && typeof plan2.description === "string" && Array.isArray(plan2.fields), "ListPlanOutsideScope", "plan");
  if (Object.hasOwn(plan2, "notificationId"))
    int64(plan2.notificationId, "notificationId");
  if (Object.hasOwn(plan2, "systemFieldMode"))
    requireValue(plan2.systemFieldMode === "ServerDefault" && !Object.hasOwn(plan2, "titleFieldId"), "InvalidSystemFieldMode", "plan");
  const ids = [plan2.listId, ...plan2.notificationId ? [int64(plan2.notificationId)] : []];
  if (Object.hasOwn(plan2, "titleFieldId"))
    ids.push(int64(plan2.titleFieldId, "titleFieldId"));
  if (Object.hasOwn(plan2, "titleFieldOptions")) {
    requireValue(plan2.titleFieldId, "BasicListTitleFieldRequired", "titleFieldOptions");
    const options = exact(plan2.titleFieldOptions, [], ["titleFieldDisplayName", "titleFieldPlaceholder", "titleFieldRequired"], "titleFieldOptions");
    for (const key2 of ["titleFieldDisplayName", "titleFieldPlaceholder"])
      if (Object.hasOwn(options, key2))
        requireValue(typeof options[key2] === "string", "InvalidTitleFieldOptions", key2);
    if (Object.hasOwn(options, "titleFieldRequired"))
      requireValue(typeof options.titleFieldRequired === "boolean", "InvalidTitleFieldOptions", "titleFieldRequired");
  }
  const names = /* @__PURE__ */ new Set(), internal = /* @__PURE__ */ new Set();
  for (const field of plan2.fields) {
    exact(field, ["fieldId", "displayName", "internalName", "type"], ["defaultValue", "isUnique", "rules", "generatedIds"], "field");
    ids.push(int64(field.fieldId));
    const name = ordinalIgnoreCaseKey(text(field.displayName, "displayName")), key2 = ordinalIgnoreCaseKey(text(field.internalName, "internalName"));
    if (plan2.titleFieldId || plan2.systemFieldMode)
      requireValue(name !== "TITLE" && key2 !== "TITLE", "DuplicateTitleField", "fields");
    text(field.type, "type");
    requireValue(!names.has(name) && !internal.has(key2), "InvalidListFields", "fields");
    names.add(name);
    internal.add(key2);
  }
  requireValue(new Set(ids).size === ids.length, "DuplicateListIdentity", "plan");
  validateStandardListFieldOrder(plan2.fieldOrder, ["Title", ...plan2.fields.map((field) => trimBuilderWhitespace(field.internalName))]);
}
function basicListPlanHash(plan2) {
  checkPlan(plan2);
  return contentHash(asJson2(plan2));
}
function target(plan2, objectId = plan2.listId) {
  return { applicationId: plan2.applicationId, listId: plan2.listId, objectId, listType: 1 };
}
function basicListRootStep(plan2) {
  return { stepKey: rootKey, target: target(plan2), objectKind: "BasicList", operation: "Create", dependencyStepKeys: [] };
}
function readUnboundListFormDisplay(value) {
  if (value === void 0 || value === null)
    return {};
  requireValue(typeof value === "string", "IncompleteDisplayBaseline", "LayoutView");
  const display = object(JSON.parse(value), "LayoutView");
  requireValue(["add", "edit", "view"].every((key2) => !Object.hasOwn(display, key2)), "ListChildrenAlreadyInitialized", "LayoutView");
  return display;
}
function confirmed(step) {
  const a = currentAttempt(step), result = a.result, request = a.prepared?.request, receipt = result?.receipt;
  if (a.state !== "Succeeded" || result?.status !== "Succeeded" || result.actualStatus !== 0 || !a.fileAction || !request || receipt?.kind !== "McpList")
    return [];
  const kind2 = step.definition.objectKind === "BasicList" || step.definition.objectKind === "FormDisplay" ? "List" : step.definition.objectKind;
  const ids = request.candidate.input.objectKind === "Fields" ? request.candidate.input.definition.Upserts.map((f) => f.FieldID) : [requireListTarget(step.definition.target).objectId];
  return receipt.Kind === kind2 && receipt.ListId === requireListTarget(step.definition.target).listId && receipt.Deleted === false && (!receipt.DeletedIds || receipt.DeletedIds.length === 0) && same23(receipt.ObjectIds, ids) ? receipt.ObjectIds : [];
}
var ListCoordinator = class {
  store;
  advancing = false;
  plan;
  identity;
  constructor(store, identity2, plan2) {
    this.store = store;
    checkIdentity(identity2);
    requireValue(identity2.planHash === basicListPlanHash(plan2), "ListPlanBindingMismatch", "planHash");
    requireValue(isNativeHost(identity2.host) && isAtomicNativeConnection(identity2), "ListCoordinatorOutsideScope", "identity");
    this.identity = deepFreeze(structuredClone(identity2));
    this.plan = deepFreeze(structuredClone(plan2));
  }
  start() {
    return this.store.createRun(this.identity, [basicListRootStep(this.plan)]);
  }
  confirmed(step) {
    const ids = confirmed(step), input2 = currentAttempt(step).prepared?.request?.candidate.input;
    if (!ids.length || !input2)
      return [];
    if (input2.objectKind === "BasicList" && !same23(input2.definition, prepareBasicList(target(this.plan), this.plan.title, this.plan.description, input2.resources, this.plan.titleFieldId, this.plan.titleFieldOptions).input.definition))
      return [];
    if (step.definition.stepKey === "default-view" && input2.objectKind === "View" && (input2.definition.IsDefault !== true || input2.definition.Type !== 0))
      return [];
    if (input2.objectKind === "Fields") {
      if (!same23(input2.definition.Upserts.map((f) => f.FieldID), this.plan.fields.map((f) => f.fieldId)) || !input2.definition.Upserts.every((f, i) => f.ListID === this.plan.listId && f.Type === this.plan.fields[i].type && f.DisplayName === this.plan.fields[i].displayName && f.InternalName === this.plan.fields[i].internalName))
        return [];
      const context = input2.resources.filter((resource) => resource.relativePath === "defaults/datalist/field/fixed-read.json");
      if (context.length || this.plan.fields.some((field) => ["defaultValue", "rules", "isUnique"].some((key2) => Object.hasOwn(field, key2)))) {
        if (context.length !== 1)
          return [];
        const captured = object(JSON.parse(context[0].content), "fields/context");
        if (!same23(captured.approved, this.approvedFields()))
          return [];
        const rebuilt = prepareFields({
          target: requireListTarget(step.definition.target),
          baseline: captured.baseline,
          additions: this.plan.fields.map((field, index) => confirmedFieldAddition(field, input2.definition.Upserts[index])),
          approved: this.approvedFields(),
          resources: input2.resources,
          ...typeof captured.currentTime === "string" ? { currentTime: captured.currentTime } : {},
          ...captured.timeZone === void 0 ? {} : { timeZone: asJson2(captured.timeZone) }
        }, captured.lookupSources);
        if (!same23(rebuilt.added, input2.definition.Upserts))
          return [];
      }
    }
    return ids;
  }
  async run() {
    const run = await this.store.loadRun(this.identity.runId);
    requireValue(same23(run.identity, this.identity), "ListPlanBindingMismatch", "identity");
    checkedRun(run);
    const keys = requiredKeys(this.plan);
    requireValue(run.steps.length === 1 || run.steps.length === keys.length, "IncompleteListSteps", "steps");
    requireValue(same23(run.steps[0].definition, basicListRootStep(this.plan)), "ListPlanBindingMismatch", "root");
    const form = run.steps.find((step) => step.definition.stepKey === "default-form");
    for (const [i, step] of run.steps.entries()) {
      const j = [rootKey, ...childKeys, "notification"].indexOf(step.definition.stepKey);
      requireValue(step.definition.stepKey === keys[i] && requireListTarget(step.definition.target).applicationId === this.plan.applicationId && requireListTarget(step.definition.target).listId === this.plan.listId && requireListTarget(step.definition.target).listType === 1, "ListPlanBindingMismatch", "steps");
      if (i)
        requireValue(same23(step.definition.dependencyStepKeys, [keys[i - 1]]), "ListStepOrderMismatch", "dependencies");
      const expected = j === 2 || j === 3 ? form.definition.operation : modes[j];
      const mixedDefaults = j === 3 && ["Create", "Update"].includes(step.definition.operation);
      requireValue(step.definition.objectKind === kinds[j] && (step.definition.operation === expected || mixedDefaults) && (!(j === 2 || j === 3) || ["Create", "Update"].includes(step.definition.operation)), "ListStepOrderMismatch", "operation");
      if ([1, 4].includes(j))
        requireValue(requireListTarget(step.definition.target).objectId === this.plan.listId, "ListPlanBindingMismatch", "target");
      if (j === 5)
        requireValue(requireListTarget(step.definition.target).objectId === this.plan.notificationId, "ListPlanBindingMismatch", "notification");
      if (j === 2 || j === 3)
        requireValue(step.definition.identitySource && same23(step.definition.identitySource, form.definition.identitySource), "DefaultIdentitySourceMissing", "identitySource");
    }
    return run;
  }
  /** Host supplied necessary identity read. It neither verifies a save nor attests host authentication. */
  async attachDefaults(revision2, metadata2, missingViewId, missingFormId) {
    const newViewId = missingViewId === void 0 ? void 0 : int64(missingViewId, "missingViewId");
    const newFormId = missingFormId === void 0 ? void 0 : int64(missingFormId, "missingFormId");
    requireValue(newFormId === void 0 || newViewId === void 0, "DefaultRecoveryOutsideScope", "identities");
    const captured = structuredClone(asJson2(metadata2));
    const run = await this.run();
    requireValue(!run.cancelled && this.confirmed(run.steps[0]).length === 1, "ListNotReceiptConfirmed", rootKey);
    const response2 = object(parseMcpBody(captured), "metadata");
    requireValue(response2.Status === 0, "ListIdentityReadUnavailable", "Status");
    const data3 = object(response2.Data, "metadata.Data");
    requireValue(data3.ListId === this.plan.listId && data3.ListSetId === this.plan.applicationId && data3.Type === 1 && data3.ReadOnly === false, "ListIdentityReadMismatch", "metadata");
    const index = object(data3.ObjectIndex, "ObjectIndex");
    requireValue(Array.isArray(index.Items) && (index.TotalCount === void 0 || index.TotalCount === index.Items.length), "IncompleteObjectIndex", "Items");
    const items2 = index.Items.map((v) => object(v, "item"));
    const forms = items2.filter((v) => v.Kind === "Form");
    let formId = newFormId;
    if (formId !== void 0) {
      requireValue(Object.hasOwn(data3, "LayoutView"), "IncompleteDisplayBaseline", "LayoutView");
      readUnboundListFormDisplay(data3.LayoutView);
      requireValue(forms.length === 0 && !items2.some((item) => item.ObjectID === newFormId), "DefaultIdentityUnavailable", "ObjectIndex");
    } else {
      requireValue(typeof data3.LayoutView === "string", "IncompleteDisplayBaseline", "LayoutView");
      const display = object(JSON.parse(data3.LayoutView), "LayoutView");
      formId = int64(display.add, "add");
      requireValue(display.edit === formId && display.view === formId, "AmbiguousDefaultForm", "LayoutView");
      requireValue(forms.filter((item) => item.Type === 1 && item.ObjectID === formId).length === 1, "DefaultIdentityUnavailable", "ObjectIndex");
    }
    const layouts = items2.filter((v) => v.Kind === "View"), defaults = layouts.filter((v) => v.IsDefault === true);
    requireValue(newViewId === void 0 ? defaults.length === 1 && defaults[0].Type === 0 && (newFormId === void 0 || layouts.every((item) => typeof item.IsDefault === "boolean")) : layouts.length === 0 && !items2.some((item) => item.ObjectID === newViewId), "DefaultIdentityUnavailable", "ObjectIndex");
    const viewId = newViewId ?? int64(defaults[0].ObjectID), ids = [
      this.plan.listId,
      formId,
      viewId,
      ...this.plan.fields.map((f) => f.fieldId),
      ...this.plan.titleFieldId ? [this.plan.titleFieldId] : [],
      ...this.plan.notificationId ? [this.plan.notificationId] : []
    ];
    requireValue(new Set(ids).size === ids.length, "DuplicateListIdentity", "defaults");
    return this.appendChildren(run, revision2, response2, formId, viewId, newFormId === void 0 ? "Update" : "Create", newViewId === void 0 ? "Update" : "Create");
  }
  /** Empty observed index permits planned child Create IDs; these IDs are not observed saved defaults. */
  async initializeChildren(revision2, metadata2, identities2) {
    asJson2({ metadata: metadata2, identities: identities2 });
    const captured = structuredClone({ metadata: metadata2, identities: identities2 });
    const selected2 = object(captured.identities, "identities");
    exact(selected2, ["formId", "viewId"], [], "identities");
    const formId = int64(selected2.formId, "formId"), viewId = int64(selected2.viewId, "viewId");
    const run = await this.run();
    requireValue(!run.cancelled && this.confirmed(run.steps[0]).length === 1, "ListNotReceiptConfirmed", rootKey);
    const response2 = object(parseMcpBody(captured.metadata), "metadata");
    requireValue(response2.Status === 0, "ListIdentityReadUnavailable", "Status");
    const data3 = object(response2.Data, "Data"), index = object(data3.ObjectIndex, "ObjectIndex");
    requireValue(data3.ListId === this.plan.listId && data3.ListSetId === this.plan.applicationId && data3.Type === 1 && data3.ReadOnly === false, "ListIdentityReadMismatch", "metadata");
    requireValue(Array.isArray(index.Items) && index.Items.length === 0 && (index.TotalCount === void 0 || index.TotalCount === 0), "ListChildrenAlreadyInitialized", "ObjectIndex");
    readUnboundListFormDisplay(data3.LayoutView);
    const ids = [
      this.plan.listId,
      formId,
      viewId,
      ...this.plan.fields.map((f) => f.fieldId),
      ...this.plan.titleFieldId ? [this.plan.titleFieldId] : [],
      ...this.plan.notificationId ? [this.plan.notificationId] : []
    ];
    requireValue(new Set(ids).size === ids.length, "DuplicateListIdentity", "identities");
    return this.appendChildren(run, revision2, response2, formId, viewId, "Create");
  }
  appendChildren(run, revision2, response2, formId, viewId, operation4, viewOperation = operation4) {
    const identitySource = { kind: "McpNecessaryIdentityRead", responseHash: contentHash(asJson2(response2)) };
    const definitions = [
      ...this.plan.fields.length ? [{ stepKey: "fields", target: target(this.plan), objectKind: "Fields", operation: "Create", dependencyStepKeys: [rootKey] }] : [],
      { stepKey: "default-form", target: target(this.plan, formId), objectKind: "Form", operation: operation4, dependencyStepKeys: [this.plan.fields.length ? "fields" : rootKey], identitySource },
      { stepKey: "default-view", target: target(this.plan, viewId), objectKind: "View", operation: viewOperation, dependencyStepKeys: ["default-form"], identitySource },
      { stepKey: "display", target: target(this.plan), objectKind: "FormDisplay", operation: "Update", dependencyStepKeys: ["default-view"] },
      ...this.plan.notificationId ? [{
        stepKey: "notification",
        target: target(this.plan, this.plan.notificationId),
        objectKind: "Notification",
        operation: "Create",
        dependencyStepKeys: ["display"]
      }] : []
    ];
    requireValue(run.revision === revision2, "RevisionConflict", "revision");
    if (run.steps.length > 1) {
      requireValue(same23(run.steps.slice(1).map((s) => s.definition), definitions), "DefaultIdentityChanged", "steps");
      return run;
    }
    return this.store.appendSteps(this.identity, revision2, definitions);
  }
  receipt(run) {
    const requiredStepKeys = requiredKeys(this.plan), missingStepKeys = requiredStepKeys.filter((k) => !run.steps.some((s) => s.definition.stepKey === k));
    const steps = run.steps.flatMap((s) => s.attempts.map((a2) => ({
      stepKey: s.definition.stepKey,
      attempt: a2.attempt,
      operationId: a2.operationId,
      state: a2.state,
      ...a2.fileAction ? { actionRef: a2.fileAction.actionRef } : {},
      ...a2.prepared?.request ? { requestHash: a2.prepared.request.requestHash } : {},
      ...a2.result ? { result: a2.result } : {},
      confirmedIds: a2 === currentAttempt(s) ? this.confirmed(s).map((id3) => int64(id3)) : []
    })));
    const unresolved2 = run.steps.find((s) => this.confirmed(s).length === 0), a = unresolved2 && currentAttempt(unresolved2);
    const status = run.cancelled ? "Cancelled" : !unresolved2 && missingStepKeys.length === 0 ? "Succeeded" : a?.state === "WaitingManual" || a?.state === "Submitting" || a?.state === "Succeeded" ? "Unknown" : a?.state === "Failed" ? "RepairRequired" : !unresolved2 ? "WaitingIdentity" : "Ready";
    return deepFreeze({
      runId: run.identity.runId,
      planRef: run.identity.planRef,
      planHash: run.identity.planHash,
      revision: run.revision,
      status,
      requiredStepKeys,
      missingStepKeys,
      steps,
      cancelled: run.cancelled,
      proof: status === "Succeeded" ? "WriteAcknowledged" : "Incomplete",
      ...status === "Ready" && unresolved2 ? { nextStepKey: unresolved2.definition.stepKey } : {}
    });
  }
  async summary() {
    return this.receipt(await this.run());
  }
  async resume(revision2) {
    await this.run();
    return this.receipt(await this.store.resume(this.identity, revision2));
  }
  /** At most one selected step; no automatic retry, polling, compensation or replacement storage pipeline. */
  async advance(handler) {
    requireValue(!this.advancing, "ListCoordinatorBusy", "advance");
    this.advancing = true;
    try {
      const run = await this.run(), receipt = this.receipt(run);
      requireValue(receipt.status === "Ready" && receipt.nextStepKey, "ListStepPaused", receipt.status);
      const step = run.steps.find((s) => s.definition.stepKey === receipt.nextStepKey);
      if (step.definition.objectKind === "BasicList" && isAtomicNativeConnection(this.identity))
        this.requireNativeCreate(currentAttempt(step).prepared?.request);
      const fields = ["Form", "View", "FormDisplay", "Notification"].includes(step.definition.objectKind) ? this.fieldContext(run) : void 0;
      await handler(deepFreeze(structuredClone(step.definition)), currentAttempt(step).attempt, fields);
      return await this.summary();
    } finally {
      this.advancing = false;
    }
  }
  async repair(revision2, stepKey, attempt) {
    const run = await this.run(), receipt = this.receipt(run), step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(receipt.status === "RepairRequired" && step && run.steps.find((s) => this.confirmed(s).length === 0) === step, "ListRepairOutsideScope", stepKey);
    return this.receipt(await this.store.newAttempt(this.identity, revision2, stepKey, attempt));
  }
  /** Receipt-confirmed fields from this List's retained request; never reload metadata to supplement identity. */
  fieldContext(run) {
    if (this.plan.fields.length === 0)
      return deepFreeze({ listId: this.plan.listId, definitionProof: "HardValidatedFixedRequest", fields: [] });
    const step = run.steps.find((s) => s.definition.stepKey === "fields"), a = step && currentAttempt(step), input2 = a?.prepared?.request?.candidate.input;
    requireValue(step && this.confirmed(step).length === this.plan.fields.length && input2?.objectKind === "Fields", "FieldsNotReceiptConfirmed", "fields");
    return deepFreeze({ listId: this.plan.listId, definitionProof: "HardValidatedFixedRequest", fields: input2.definition.Upserts.map((field) => ({
      field,
      proof: "WriteAcknowledged",
      definitionProof: "HardValidatedFixedRequest",
      isFilterMapping: "unavailable",
      actionRef: a.fileAction.actionRef,
      runId: run.identity.runId
    })) });
  }
  async fields() {
    return this.fieldContext(await this.run());
  }
  approvedFields() {
    return deepFreeze(this.plan.fields.map(({ fieldId, generatedIds, ...intent }) => structuredClone(intent)));
  }
  formContext(run) {
    const step = run.steps.find((s) => s.definition.stepKey === "default-form");
    requireValue(step && this.confirmed(step).length === 1, "FormNotReceiptConfirmed", "default-form");
    const a = currentAttempt(step);
    return deepFreeze({
      formId: requireListTarget(step.definition.target).objectId,
      listId: this.plan.listId,
      stepKey: "default-form",
      attempt: a.attempt,
      actionRef: a.fileAction.actionRef,
      requestHash: a.prepared.request.requestHash,
      proof: "WriteAcknowledged"
    });
  }
  async form() {
    return this.formContext(await this.run());
  }
  /** Preparation selects only the next unresolved child. Restoration may inspect its original fixed attempt. */
  async childContext(revision2, stepKey, attempt, purpose = "Prepare") {
    const run = await this.run(), step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(run.revision === revision2, "RevisionConflict", "revision");
    requireValue(step && stepKey !== rootKey && currentAttempt(step).attempt === attempt && ["Prepare", "Restore"].includes(purpose), "ListChildOutsideScope", stepKey);
    if (purpose === "Prepare")
      requireValue(!run.cancelled && this.receipt(run).nextStepKey === stepKey, "ListStepPaused", stepKey);
    requireValue(this.confirmed(run.steps[0]).length === 1 && step.definition.dependencyStepKeys.every((key2) => {
      const parent = run.steps.find((s) => s.definition.stepKey === key2);
      return parent && this.confirmed(parent).length > 0;
    }), "ListPrefixNotReceiptConfirmed", stepKey);
    return deepFreeze({
      runId: run.identity.runId,
      revision: revision2,
      stepKey,
      attempt,
      objectKind: step.definition.objectKind,
      operation: step.definition.operation,
      target: structuredClone(requireListTarget(step.definition.target)),
      ...stepKey !== "fields" ? { fields: this.fieldContext(run) } : {},
      ...stepKey === "display" ? { form: this.formContext(run) } : {},
      ...step.definition.identitySource ? { identitySource: structuredClone(step.definition.identitySource) } : {}
    });
  }
  async notificationScope() {
    requireValue(this.plan.notificationId, "NotificationOutsidePlan", "notification");
    const context = await this.fields();
    return deepFreeze({
      applicationId: this.plan.applicationId,
      listId: this.plan.listId,
      title: this.plan.title + " Notification",
      fieldIds: context.fields.map((f) => f.field.FieldID),
      fieldActionRef: context.fields[0]?.actionRef ?? currentAttempt((await this.run()).steps[0]).fileAction.actionRef,
      fieldRunId: this.identity.runId
    });
  }
  /** Never treat product initialization/local placeholders as a native safe Create contract. */
  requireNativeCreate(request) {
    requireValue(request, "BasicListSafetyUnconfirmed", native_basic_list_generated_default.safety.issueId);
    requireValue(this.plan.titleFieldId || this.plan.systemFieldMode === "ServerDefault", "BasicListTitleFieldRequired", "plan/titleFieldId");
    requireValue(request && request.binding.adapterBinding === basic_list_execution_generated_default.adapterBinding && request.binding.operation === "create" && request.candidate.input.objectKind === "BasicList" && same23(request.candidate.input.target, target(this.plan)) && same23(request.candidate.input.definition, prepareBasicList(target(this.plan), this.plan.title, this.plan.description, request.candidate.input.resources, this.plan.titleFieldId, this.plan.titleFieldOptions).input.definition) && same23(request.arguments, encodeBasicList(request.candidate.input.definition, target(this.plan))), "BasicListSafetyUnconfirmed", native_basic_list_generated_default.safety.issueId);
    validateFormWire(request.arguments, native_basic_list_generated_default.createOperation.InputSchema);
  }
  draft(resources) {
    const candidate3 = prepareBasicList(target(this.plan), this.plan.title, this.plan.description, resources, this.plan.titleFieldId, this.plan.titleFieldOptions);
    requireValue(candidate3.input.objectKind === "BasicList", "InvalidBasicList", "candidate");
    const argumentsValue = encodeBasicList(candidate3.input.definition, requireListTarget(candidate3.input.target));
    validateFormWire(argumentsValue, native_basic_list_generated_default.createOperation.InputSchema);
    return deepFreeze({
      candidate: candidate3,
      arguments: argumentsValue,
      nativeExecution: "Blocked",
      issueId: native_basic_list_generated_default.safety.issueId,
      safety: native_basic_list_generated_default.safety,
      proof: "HardValidatedLocalDraft",
      automaticReadback: false,
      automaticReplay: false
    });
  }
};

// dist/runtime/workflow-resource-source.js
async function readCompleteWorkflowResources(catalog, allowedScopes, signal) {
  return readCompleteNativePhaseResources(catalog, allowedScopes, WORKFLOW_BUILDER_PHASES, signal);
}
async function readStandaloneApprovalWorkflowResources(catalog, allowedScopes, signal) {
  const [workflow, formula, expression] = await Promise.all([
    readCompleteWorkflowResources(catalog, allowedScopes, signal),
    readWorkflowFormulaResources(catalog, allowedScopes, signal),
    readCompleteWorkflowExpressionResources(catalog, signal)
  ]);
  const resources = /* @__PURE__ */ new Map();
  for (const source2 of [workflow, formula, expression]) {
    requireValue(same23(source2.release, workflow.release), "MixedResourceRelease", "workflow");
    for (const resource of source2.resources) {
      const previous = resources.get(resource.relativePath);
      requireValue(!previous || same23(previous, resource), "MixedResourceRelease", resource.relativePath);
      resources.set(resource.relativePath, resource);
    }
  }
  return deepFreeze({ ...workflow, resources: [...resources.values()] });
}
async function readCompleteWorkflowExpressionResources(catalog, signal) {
  return readCompleteNativePhaseResources(catalog, [], [{ agentType: "WorkflowExpressionAgent", paths: [] }], signal);
}
async function readCompleteNativePhaseResources(catalog, allowedScopes, phases2, signal) {
  requireValue(catalog instanceof LocalResourceCatalog, "VerifiedResourceCatalogRequired", "catalog");
  const authority = await openCurrentResourceAuthority(catalog, signal);
  const { release, manifest } = authority, scopes = deepFreeze([...allowedScopes]);
  const unchanged = () => {
    signal?.throwIfAborted();
    requireValue(catalog.lock === release, "MixedResourceRelease", "catalog");
  };
  unchanged();
  const resolutions = [];
  for (const phase of phases2) {
    const resolution = await LocalResourceCatalog.prototype.resolveInstruction.call(catalog, phase.agentType, signal);
    unchanged();
    const declaration = manifest.agents.find((agent2) => agent2.agentType === phase.agentType);
    const file = manifest.files.find((file2) => file2.path === declaration?.path);
    requireValue(declaration && file && resolution.agentType === phase.agentType && resolution.binding?.source.relativePath === declaration.path && resolution.binding.source.contentHash === file.sha256 && same23(resolution.allowedScopes, declaration.allowedResourceScopes), "WorkflowAgentBindingMismatch", phase.agentType);
    const preloads = file.references.filter((reference2) => reference2.relation === "preload").map((reference2) => reference2.path);
    requireValue(same23(resolution.preloads.map((preload) => preload.relativePath).sort(), preloads.sort()), "WorkflowAgentBindingMismatch", phase.agentType + "/preloads");
    for (const preload of resolution.preloads)
      requireValue(manifest.files.some((file2) => file2.path === preload.relativePath && file2.sha256 === preload.contentHash), "WorkflowAgentBindingMismatch", preload.relativePath);
    resolutions.push(resolution);
  }
  for (const child3 of phases2.slice(1))
    requireValue(resolutions[0].binding.children.includes(child3.agentType), "WorkflowAgentBindingMismatch", child3.agentType);
  const pathsByPhase = phases2.map((phase, index) => {
    const agentScopes = normalizedScopes(resolutions[index].allowedScopes), callerScopes = normalizedScopes(scopes);
    return [...new Set(phase.paths.flatMap((path2) => {
      const files = manifest.files.filter((file) => (file.path === path2 || file.path.startsWith(path2 + "/")) && catalogKind(file.path) && (!file.path.startsWith("schemas/") || file.path.endsWith(".json")));
      requireValue(files.length > 0, "MissingRequiredResource", path2);
      for (const file of files) {
        requireValue(scopeAllows(file.path, agentScopes), "WorkflowAgentResourceScopeDenied", file.path);
        requireValue(scopeAllows(file.path, callerScopes), "ResourceScopeDenied", file.path);
      }
      return files.map((file) => file.path);
    }))];
  });
  const resources = /* @__PURE__ */ new Map(), builderBindings = [];
  const add2 = (resource) => {
    const previous = resources.get(resource.relativePath);
    requireValue(!previous || same23(previous, resource), "MixedResourceRelease", resource.relativePath);
    resources.set(resource.relativePath, resource);
  };
  for (const [index, phase] of phases2.entries()) {
    const resolution = resolutions[index], snapshot = await LocalResourceCatalog.prototype.resolveBuilderSnapshot.call(catalog, phase.agentType, signal);
    unchanged();
    requireValue(snapshot.agentType === phase.agentType, "WorkflowAgentBindingMismatch", phase.agentType);
    sha256(snapshot.snapshotId);
    const snapshotResources = snapshot.resources.map((document) => ({
      relativePath: document.relativePath,
      kind: document.kind,
      content: document.content,
      contentHash: document.contentHash
    }));
    validateResourceContents(snapshotResources);
    for (const document of snapshotResources) {
      const file = manifest.files.find((file2) => file2.path === document.relativePath);
      requireValue(file && (file.sha256 === document.contentHash || file.sha256 === contentDigest("\uFEFF" + document.content)), "WorkflowAgentSnapshotMismatch", document.relativePath);
    }
    requireValue(snapshot.snapshotId === contentDigest(snapshotResources.map((document) => document.relativePath + "|" + document.contentHash).join("\n")), "WorkflowAgentSnapshotMismatch", phase.agentType);
    const resultSchema = manifest.agents.find((agent2) => agent2.agentType === phase.agentType)?.modelSchemas.find((schema) => schema.role === "result");
    const paths2 = /* @__PURE__ */ new Set([...resolution.preloads.map((preload) => preload.relativePath), ...resultSchema ? [resultSchema.sourcePath] : []]);
    for (const path2 of paths2) {
      const document = snapshot.resources.find((resource) => resource.relativePath === path2);
      requireValue(document, "MissingFixedResource", path2);
      add2({ relativePath: document.relativePath, kind: document.kind, content: document.content, contentHash: document.contentHash });
    }
    builderBindings.push({
      agentType: phase.agentType,
      sourcePath: resolution.binding.source.relativePath,
      sourceHash: sha256(resolution.binding.source.contentHash),
      snapshotId: sha256(snapshot.snapshotId),
      allowedScopes: resolution.allowedScopes
    });
    for (const path2 of pathsByPhase[index]) {
      const { relativePath, kind: kind2, contentHash: contentHash2, content } = await authority.read(path2, resolution.allowedScopes, signal);
      add2({ relativePath, kind: kind2, contentHash: contentHash2, content });
    }
    unchanged();
  }
  const result = [...resources.values()].sort((a, b) => a.relativePath < b.relativePath ? -1 : a.relativePath > b.relativePath ? 1 : 0);
  validateResourceContents(result);
  unchanged();
  return deepFreeze({ release, resources: result, builderBindings });
}
function readWorkflowFormulaResources(catalog, allowedScopes, signal) {
  return readCompleteNativePhaseResources(catalog, allowedScopes, [{ agentType: "WorkflowFormulaAgent", paths: ["schemas/workflow/function"] }], signal);
}

// dist/runtime/list-current-resources.js
var FILTER_OUTPUT_SCHEMA_PATH = "schemas/data-filter/schema.json";
async function readListFieldFormulaResources(source2, signal) {
  const catalog = new LocalResourceCatalog({ releaseDirectory: source2.releaseDirectory, lock: source2.ref.release });
  const formula = await catalog.resolveInstruction("WorkflowFormulaAgent", signal);
  return (await readWorkflowFormulaResources(catalog, formula.allowedScopes, signal)).resources;
}
async function listCurrentResources(source2, snapshot, signal) {
  const [authority, instruction2] = await Promise.all([
    openCurrentResourceAuthority(new LocalResourceCatalog({ releaseDirectory: source2.releaseDirectory, lock: snapshot.ref.release }), signal),
    snapshot.resolveInstruction(signal)
  ]);
  async function read3(path2, scopes, readSignal = signal) {
    const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(path2, scopes, readSignal);
    requireValue(kind2 === "Schema" || kind2 === "Sample", "UnsupportedResourceKind", path2);
    return { relativePath, content, contentHash: contentHash2, kind: kind2 };
  }
  return {
    manifest: authority.manifest,
    get: (path2, readSignal) => read3(path2, instruction2.allowedScopes, readSignal),
    fieldTimeZones: async (readSignal = signal) => {
      const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(datePickerTimeZoneResource, ["timezone"], readSignal);
      requireValue(kind2 === "Timezone", "UnsupportedResourceKind", relativePath);
      return { relativePath, content, contentHash: contentHash2, kind: kind2 };
    },
    filterSchema: (readSignal) => {
      requireValue(snapshot.ref.agentType === "FilterPlanningAgent", "SnapshotAgentMismatch", FILTER_OUTPUT_SCHEMA_PATH);
      return read3(FILTER_OUTPUT_SCHEMA_PATH, ["data-filter"], readSignal);
    },
    sectionSample: (readSignal) => {
      const publicForm = snapshot.ref.agentType === "PublicFormFormAgent";
      requireValue(publicForm || snapshot.ref.agentType === "ListFormAgent", "SnapshotAgentMismatch", "sectionSample");
      return read3(publicForm ? PUBLIC_FORM_SECTION_SAMPLE : LIST_FORM_SECTION_SAMPLE, ["dashboard/layout"], readSignal);
    },
    publicFormGridSectionSample: (readSignal) => {
      requireValue(snapshot.ref.agentType === "PublicFormFormAgent", "SnapshotAgentMismatch", "publicFormGridSectionSample");
      return read3(LIST_FORM_SECTION_SAMPLE, ["dashboard/layout"], readSignal);
    }
  };
}

// dist/runtime/native-view.js
var NATIVE_VIEW_CONTRACT = deepFreeze(native_view_generated_default);
var CODEX_NATIVE_VIEW_CONTRACT = NATIVE_VIEW_CONTRACT;
var nativeViewTools = { ...native_view_generated_default.tools, ...nativeViewReadTools };
var listColumnsContextPath = "defaults/datalist/view/fixed-list-columns.json";
var layoutUpdateContextPath = "defaults/datalist/view/fixed-layout-update.json";
var layoutCreateContextPath = "defaults/datalist/view/fixed-layout-create.json";
var filterUpdateContextPath = "defaults/datalist/view/fixed-filter-update.json";
var isDefaultListViewCreate = (step) => step.stepKey === "default-view" && step.objectKind === "View" && step.operation === "Create" && step.identitySource?.kind === "McpNecessaryIdentityRead" && step.target.listType === 1;
async function currentViewSources(sources) {
  requireValue(sources.length > 0 && sources.every((source2) => same23(source2.ref.release, sources[0].ref.release)), "SnapshotBindingMismatch", "sources");
  const restored = await Promise.all(sources.map(async (source2) => {
    const snapshot = await restoreResourceSnapshot(source2.ref, { releaseDirectory: source2.releaseDirectory }, source2.profileRoot);
    const current = await listCurrentResources(source2, snapshot);
    return { snapshot, current };
  }));
  return { snapshots: restored.map((entry) => entry.snapshot), currentResources: new Map(restored.map((entry) => [entry.snapshot.ref.snapshotHash, entry.current])) };
}
var NativeViewAdapter = class {
  identity;
  operation;
  logger;
  trustedNativeDateHostService;
  binding;
  constructor(identity2, operation4, logger, trustedNativeDateHostService) {
    this.identity = identity2;
    this.operation = operation4;
    this.logger = logger;
    this.trustedNativeDateHostService = trustedNativeDateHostService;
    checkIdentity(identity2);
    requireValue(isNativeHost(identity2.host) && isAtomicNativeConnection(identity2) && ["create", "update"].includes(operation4), "AdapterBindingMismatch", "native");
    this.identity = deepFreeze(structuredClone(identity2));
    this.binding = deepFreeze({
      environment: identity2.environment,
      host: identity2.host,
      objectId: "list.view",
      operation: operation4,
      toolName: "appbuilder_list_object_write",
      contractHash: sha256(identity2.environment === "production" ? productionListObjectWriteHash : native_view_generated_default.tools.appbuilder_list_object_write.declarationHash),
      adapterBinding: native_view_generated_default.adapterBinding
    });
  }
  capabilities() {
    return {
      execution: "native-host-handoff",
      authentication: "host-managed",
      authorization: "human-instruction-at-host",
      statusSuccess: 0,
      unclassifiedStatus: "Unknown",
      descriptorProvenance: native_view_generated_default.descriptorProvenance,
      cancellation: "stop-current-task",
      rollback: false,
      remoteCancel: false,
      automaticReplay: false,
      automaticReadback: false,
      serverNoWrite: false,
      Conflict: false,
      liveExecution: "host-observed-only"
    };
  }
  route(action, name, args) {
    return deepFreeze({
      action,
      toolName: name,
      registeredToolName: registeredTool(name),
      declarationHash: this.toolHash(name),
      arguments: asJson2(args)
    });
  }
  toolHash(name) {
    return this.identity.environment === "production" ? productionViewToolHashes[name] : nativeViewTools[name].declarationHash;
  }
  async readHandoff(store, revision2, stepKey, attempt, sources, completeLayout = false) {
    return this.viewReadHandoff(store, revision2, stepKey, attempt, sources, completeLayout, completeLayout);
  }
  /** Complete Filter Update needs its original two snapshots and own body, without a neighboring layout read. */
  async readFilterHandoff(store, revision2, stepKey, attempt, sources) {
    requireValue(this.operation === "update", "ViewModeUnsupported", "readFilterHandoff");
    return this.viewReadHandoff(store, revision2, stepKey, attempt, sources, true, false);
  }
  async viewReadHandoff(store, revision2, stepKey, attempt, sources, complete, layoutIndex) {
    const create = this.operation === "create", name = create ? "appbuilder_list_contract" : "appbuilder_list_object_get";
    const binding2 = { ...this.binding, operation: create ? "create" : "read", toolName: name, contractHash: sha256(this.toolHash(name)) };
    const read3 = complete ? store.readCompleteViewHandoff : create ? store.readCreateHandoff : store.readHandoff;
    const handoff2 = await read3.call(store, this.identity, revision2, stepKey, attempt, binding2, connectionOf(this.identity), sources);
    const calls = [
      this.route(handoff2.action, "appbuilder_list_contract", { target: "View", mode: create ? "Create" : "Update" }),
      this.route(handoff2.action, "appbuilder_list_metadata_get", { applicationId: requireListTarget(handoff2.action.target).applicationId, listId: requireListTarget(handoff2.action.target).listId })
    ];
    if (!create)
      calls.push(this.route(handoff2.action, "appbuilder_list_object_get", handoff2.payload));
    if (layoutIndex)
      calls.push(this.route(handoff2.action, "appbuilder_list_objects_list", { applicationId: requireListTarget(handoff2.action.target).applicationId, listId: requireListTarget(handoff2.action.target).listId }));
    return { ...handoff2, calls, dispatch: "native-host-read-only" };
  }
  async decodeReads(store, revision2, reads) {
    return (await this.decodeReadsForStep(store, revision2, reads)).context;
  }
  async decodeReadsForStep(store, revision2, reads) {
    exact(reads, ["action", "contract", "metadata"], ["view", "objects", "views"], "nativeReads");
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === reads.action.stepKey);
    requireValue(same23(run.identity, this.identity) && run.revision === revision2 && !run.cancelled && step && currentAttempt(step).state === "Pending" && same23(currentAttempt(step).readAction, reads.action) && reads.action.binding.adapterBinding === native_view_generated_default.adapterBinding && reads.action.binding.operation === (this.operation === "create" ? "create" : "read"), "ReadPreparationBindingMismatch", "reads.action");
    const contract4 = parseMcpBody(reads.contract);
    requireListOperation(contract4, "View", this.operation === "create" ? "Create" : "Update");
    const metadata2 = this.metadata(reads.metadata, requireListTarget(reads.action.target));
    requireValue(!metadata2.readOnly, "ReadOnlyViewDefinition", "metadata");
    if (this.operation === "create")
      requireValue(reads.view === void 0, "UnexpectedObjectBody", "Create.view");
    const fields = { listId: requireListTarget(reads.action.target).listId, values: viewCreateFields(metadata2) }, owner = metadata2.owner;
    let layoutContext;
    let layoutUpdateBaseline;
    if (this.operation === "create" && reads.views !== void 0) {
      const target2 = requireListTarget(reads.action.target);
      layoutContext = this.observedLayoutContext(reads, target2, this.neighborViews(reads, target2));
    } else if (this.operation === "update" && reads.views !== void 0) {
      const target2 = requireListTarget(reads.action.target), full = this.completeLayoutReads(reads, target2);
      const baseline = full.decoded.definition;
      layoutContext = full.context;
      layoutUpdateBaseline = { target: target2, baseline, baselineEvidence: { source: "McpRead", complete: true, contentHash: contentHash(asJson2(baseline)) }, context: full.context };
    } else if (reads.objects) {
      const body = object(parseMcpBody(reads.objects), "objects");
      requireValue(body.Status === 0 && body.Data !== null, "ReadUnavailable", "objects");
      const index = object(body.Data, "objects.Data");
      requireValue(Array.isArray(index.Items), "IncompleteViewIndex", "objects.Items");
      layoutContext = {
        fields: this.layoutFields(metadata2),
        layouts: [],
        viewIndex: index.Items.filter((v) => object(v, "object").Kind === "View").map((v) => {
          const entry = object(v, "View");
          requireValue(typeof entry.ObjectID === "string" && (entry.Url == null || typeof entry.Url === "string"), "IncompleteViewIndex", "View");
          return { LayoutID: entry.ObjectID, ...entry.Url === void 0 ? {} : { Url: entry.Url } };
        })
      };
    }
    const context = {
      action: reads.action,
      owner,
      metadata: metadata2,
      fields,
      ...layoutContext === void 0 ? {} : { layoutContext },
      ...layoutUpdateBaseline === void 0 ? {} : { layoutUpdateBaseline },
      metadataEvidence: { source: "McpRead", complete: true, contentHash: viewCreateMetadataHash({
        owner,
        fields,
        ...layoutContext === void 0 ? {} : { layout: { type: 0, settings: {}, context: layoutContext } }
      }) },
      readActionHash: contentHash(asJson2(reads.action))
    };
    return { step: step.definition, context };
  }
  metadata(response2, target2) {
    const body = exact(parseMcpBody(response2), ["Status", "Data"], ["Message", "TotalCount"], "metadata");
    requireValue(body.Status === 0 && body.Data !== null, "ReadUnavailable", "metadata.Status/Data");
    return target2.listType === 16 ? decodeUatLayoutMetadataRead(body.Data, { ...target2, listType: 16 }) : decodeUatMetadataReadV2(body.Data, target2);
  }
  /** Also used for the independent, explicitly requested new-object read; does not alter a save result. */
  decodeView(response2, target2) {
    const body = exact(parseMcpBody(response2), ["Status", "Data"], ["Message", "TotalCount"], "view");
    requireValue(body.Status === 0 && body.Data !== null, "ReadUnavailable", "view.Status/Data");
    const data3 = object(body.Data, "Data");
    for (const key2 of Object.keys(data3))
      requireValue(key2 === "Layout" || ["Notification", "WorkflowBundle", "PublicForm"].includes(key2) && data3[key2] === null, "UnexpectedObjectBody", key2);
    return decodeUatView(data3.Layout, target2);
  }
  async prepareCreate(store, revision2, stepKey, attempt, input2, reads, sources) {
    requireValue(this.operation === "create", "ViewModeUnsupported", "prepareCreate");
    const { step, context } = await this.decodeReadsForStep(store, revision2, reads);
    requireValue(!isDefaultListViewCreate(step), "DefaultListViewRequiresCompleteCreate", "viewInput");
    requireValue(reads.action.stepKey === stepKey && reads.action.attempt === attempt && same23(input2.target, requireListTarget(context.action.target)) && same23(input2.owner, context.owner) && same23(input2.fields, context.fields) && same23(input2.metadataEvidence, context.metadataEvidence) && same23(input2.layout?.context ?? null, context.layoutContext ?? null) && input2.readActionHash === context.readActionHash, "UntrustedCreateMetadata", "input");
    const { currentResources, snapshots } = await currentViewSources(sources);
    const layout = nativeLayoutResources(input2.layout?.type ?? 0);
    await Promise.all(snapshots.map((snapshot) => {
      const current = currentResources.get(snapshot.ref.snapshotHash);
      return snapshot.ref.agentType === "FilterPlanningAgent" ? current.filterSchema() : current.get(layout.schema);
    }));
    return store.prepareCreate(this.identity, revision2, stepKey, attempt, {
      input: input2,
      binding: this.binding,
      snapshots: sources,
      encode: (view) => fixPreparedViewCreate(view, input2, this.binding, reads.action.snapshots.map((s) => s.snapshotHash), VIEW_CREATE_REVISION_20261106_RULES_HASH)
    });
  }
  /** Complete Create uses the original preparer and durable request chain with all observed neighbors retained. */
  async prepareLayoutCreate(store, revision2, stepKey, attempt, inputValue2, readsValue, sourcesValue, standardListPlan) {
    asJson2({ inputValue: inputValue2, readsValue, sourcesValue, ...standardListPlan === void 0 ? {} : { standardListPlan } });
    const input2 = deepFreeze(structuredClone(inputValue2)), reads = deepFreeze(structuredClone(readsValue)), sources = deepFreeze(structuredClone(sourcesValue));
    standardListPlan = deepFreeze(structuredClone(standardListPlan));
    requireValue(this.operation === "create" && input2.layout && Array.isArray(reads.views), "IncompleteLayoutContext", "Create.reads");
    const { step, context } = await this.decodeReadsForStep(store, revision2, reads);
    if (isDefaultListViewCreate(step))
      this.checkDefaultListCreate(input2, context.layoutContext);
    requireValue(reads.action.stepKey === stepKey && reads.action.attempt === attempt && same23(input2.target, requireListTarget(reads.action.target)) && same23(input2.owner, context.owner) && same23(input2.fields, context.fields) && same23(input2.metadataEvidence, context.metadataEvidence) && same23(input2.layout.context, context.layoutContext) && input2.readActionHash === context.readActionHash && same23(reads.action.snapshots, sources.map((source2) => source2.ref)), "UntrustedCreateMetadata", "input");
    const { snapshots, currentResources } = await currentViewSources(sources);
    const views = snapshots.filter((snapshot) => snapshot.ref.agentType === "ListLayoutAgent"), filters = snapshots.filter((snapshot) => snapshot.ref.agentType === "FilterPlanningAgent"), lists = snapshots.filter((snapshot) => snapshot.ref.agentType === "ListAgent");
    requireValue(views.length === 1 && filters.length === 1 && lists.length === (input2.target.listType === 16 ? 1 : 0) && snapshots.length === (input2.target.listType === 16 ? 3 : 2), "SnapshotBindingMismatch", "sources");
    const prepared2 = await new ViewCreatePreparer({
      viewSnapshot: views[0],
      filterSnapshot: filters[0],
      currentResources,
      ...lists[0] ? { listSnapshot: lists[0] } : {},
      ...await this.captureDateOptions(),
      context: { requestId: reads.action.operationId, traceId: this.identity.runId },
      ...this.logger ? { logger: this.logger } : {}
    }, UAT_VIEW_REVISION_20261106.snapshotHash).prepareCreate(input2);
    requireValue(standardListPlan === void 0 || isDefaultListViewCreate(step), "ListChildOutsideScope", stepKey);
    if (standardListPlan !== void 0) {
      const definition = object(prepared2.prepared.candidate.input.definition, "View");
      requireValue(object(definition.Ext1, "View.Ext1").Url === STANDARD_LIST_DEFAULT_VIEW_URL, "StandardListDefaultViewUrlUnavailable", "View.Ext1.Url");
    }
    const request = this.layoutCreateRequest(input2, reads, prepared2.prepared, standardListPlan);
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, sources);
  }
  layoutCreateRequest(input2, reads, prepared2, standardListPlan) {
    const original = fixPreparedViewCreate(prepared2, input2, this.binding, reads.action.snapshots.map((source2) => source2.snapshotHash), VIEW_CREATE_REVISION_20261106_RULES_HASH);
    validateFormWire(original.arguments, native_form_generated_default.formOperation.InputSchema);
    if (standardListPlan !== void 0) {
      requireValue(this.identity.planHash === basicListPlanHash(standardListPlan), "ListPlanBindingMismatch", "planHash");
      const metadata2 = object(parseMcpBody(reads.metadata), "metadata");
      const fields = resolveStandardListDefaultFields(planStandardListDefaults(standardListPlan), decodeUatMetadataReadV2(metadata2.Data, input2.target));
      assertStandardListDefaultRequest(fields, input2.target, "View", original.arguments);
    }
    const content = JSON.stringify({ input: input2, reads, prepared: prepared2, ...standardListPlan === void 0 ? {} : { standardListPlan } }), candidate3 = { ...original.candidate, input: {
      ...original.candidate.input,
      resources: [...original.candidate.input.resources, { relativePath: layoutCreateContextPath, content, contentHash: resourceDigest(content), kind: "Default" }]
    } };
    return fixRequest({
      candidate: candidate3,
      binding: this.binding,
      arguments: original.arguments,
      resourceSnapshotHash: original.resourceSnapshotHash,
      validation: { ...original.validation, candidateHash: contentHash(asJson2(candidate3)) }
    });
  }
  checkDefaultListCreate(input2, observed) {
    requireValue(input2.isDefault === true && input2.layout?.type === 0 && observed, "DefaultListViewRequiresCompleteCreate", "viewInput");
    requireValue(observed.layouts.every((layout) => layout.IsDefault === false), "DefaultListViewAlreadyExists", "views");
  }
  async captureDateOptions() {
    if (!this.trustedNativeDateHostService)
      return {};
    return { nativeDateContext: await captureNativeDateContext(this.trustedNativeDateHostService, this.identity), nativeDateContextIdentity: this.identity };
  }
  filterUpdateRequest(input2, reads, prepared2) {
    requireValue(reads.view, "IncompleteLayoutContext", "view");
    const decoded = this.decodeView(reads.view, input2.target), original = fixPreparedViewUpdate(prepared2, decoded, this.binding);
    const content = JSON.stringify({ input: input2, reads, prepared: prepared2 }), candidate3 = { ...original.candidate, input: {
      ...original.candidate.input,
      resources: [...original.candidate.input.resources, { relativePath: filterUpdateContextPath, content, contentHash: resourceDigest(content), kind: "Default" }]
    } };
    return fixRequest({
      candidate: candidate3,
      binding: this.binding,
      arguments: original.arguments,
      resourceSnapshotHash: original.resourceSnapshotHash,
      validation: { ...original.validation, candidateHash: contentHash(asJson2(candidate3)) }
    });
  }
  async prepareUpdate(store, revision2, stepKey, attempt, inputValue2, readsValue, sourcesValue) {
    return this.prepareNativeUpdate(store, revision2, stepKey, attempt, inputValue2, readsValue, sourcesValue, this.trustedNativeDateHostService !== void 0);
  }
  async prepareFilterUpdate(store, revision2, stepKey, attempt, inputValue2, readsValue, sourcesValue) {
    return this.prepareNativeUpdate(store, revision2, stepKey, attempt, inputValue2, readsValue, sourcesValue, true);
  }
  async prepareNativeUpdate(store, revision2, stepKey, attempt, inputValue2, readsValue, sourcesValue, complete) {
    asJson2({ inputValue: inputValue2, readsValue, sourcesValue });
    const input2 = deepFreeze(structuredClone(inputValue2)), reads = deepFreeze(structuredClone(readsValue)), sources = deepFreeze(structuredClone(sourcesValue));
    requireValue(this.operation === "update" && reads.view, "ViewModeUnsupported", "prepareUpdate");
    const context = await this.decodeReads(store, revision2, reads), decoded = this.decodeView(reads.view, requireListTarget(reads.action.target));
    requireValue(reads.action.stepKey === stepKey && reads.action.attempt === attempt && same23(input2.target, requireListTarget(reads.action.target)) && same23(input2.baseline, decoded.definition) && same23(input2.fields, { listId: input2.target.listId, values: context.metadata.updateFields }) && same23(input2.baselineEvidence, { source: "McpRead", complete: true, contentHash: contentHash(asJson2(decoded.definition)) }) && same23(reads.action.snapshots, sources.map((source2) => source2.ref)), "UntrustedViewBaseline", "input");
    const { snapshots, currentResources } = await currentViewSources(sources);
    if (complete) {
      const views = snapshots.filter((snapshot) => snapshot.ref.agentType === "ListLayoutAgent"), filters = snapshots.filter((snapshot) => snapshot.ref.agentType === "FilterPlanningAgent");
      requireValue(views.length === 1 && filters.length === 1 && snapshots.length === 2, "SnapshotBindingMismatch", "sources");
      const result = await new ViewPreparer({
        viewSnapshot: views[0],
        filterSnapshot: filters[0],
        currentResources,
        context: { requestId: reads.action.operationId, traceId: this.identity.runId },
        ...await this.captureDateOptions(),
        ...this.logger ? { logger: this.logger } : {}
      }).prepareFilterUpdate(input2, text(object(decoded.wire, "baseline").LayoutView, "LayoutView"));
      return store.prepareRequest(this.identity, revision2, stepKey, attempt, this.filterUpdateRequest(input2, reads, result.prepared), sources);
    }
    await Promise.all(snapshots.map((snapshot) => {
      const current = currentResources.get(snapshot.ref.snapshotHash);
      return snapshot.ref.agentType === "FilterPlanningAgent" ? current.filterSchema() : current.get(nativeLayoutResources(input2.baseline.Type).schema);
    }));
    return store.prepareView(this.identity, revision2, stepKey, attempt, {
      input: input2,
      binding: this.binding,
      snapshots: sources,
      encode: (view) => fixPreparedViewUpdate(view, decoded, this.binding)
    });
  }
  /** Follow the observed same-list index once to collect necessary neighboring view definitions. */
  async layoutNeighborReadHandoff(store, revision2, reads) {
    const fixed = deepFreeze(structuredClone(reads)), context = await this.decodeReads(store, revision2, fixed);
    requireValue(context.layoutContext, "IncompleteLayoutContext", "reads");
    if (this.operation === "update") {
      requireValue(fixed.view, "IncompleteLayoutContext", "view");
      this.decodeView(fixed.view, requireListTarget(fixed.action.target));
    }
    const target2 = requireListTarget(fixed.action.target), ids = context.layoutContext.viewIndex.map((view) => view.LayoutID);
    requireValue(new Set(ids).size === ids.length && ids.includes(target2.objectId) === (this.operation === "update"), "IncompleteViewIndex", "objects");
    return { action: fixed.action, calls: ids.filter((id3) => this.operation === "create" || id3 !== target2.objectId).map((objectId) => this.route(fixed.action, "appbuilder_list_object_get", { applicationId: target2.applicationId, listId: target2.listId, kind: "View", objectId })), dispatch: "native-host-read-only" };
  }
  observedLayoutContext(reads, target2, layouts) {
    requireValue(reads.objects, "IncompleteLayoutContext", "objects");
    requireListOperation(parseMcpBody(reads.contract), "View", this.operation === "create" ? "Create" : "Update");
    const metadata2 = this.metadata(reads.metadata, target2);
    requireValue(!metadata2.readOnly, "ReadOnlyViewDefinition", "metadata");
    const body = object(parseMcpBody(reads.objects), "objects");
    requireValue(body.Status === 0, "ReadUnavailable", "objects");
    const index = object(body.Data, "objects.Data");
    requireValue(Array.isArray(index.Items), "IncompleteViewIndex", "Items");
    const context = decodeUatLayoutContext(target2, metadata2.definitions, index, layouts);
    if (this.operation === "create")
      requireValue(!context.viewIndex.some((view) => view.LayoutID === target2.objectId), "IncompleteViewIndex", "Create.objectId");
    return context;
  }
  neighborViews(reads, target2) {
    requireValue(reads.views === void 0 || Array.isArray(reads.views), "IncompleteLayoutContext", "views");
    return (reads.views ?? []).map((response2) => {
      const layout = object(object(parseMcpBody(response2), "view").Data, "Data").Layout;
      const objectId = text(object(layout, "Layout").LayoutID, "LayoutID");
      return this.decodeView(response2, { ...target2, objectId });
    });
  }
  completeLayoutReads(reads, target2) {
    requireValue(reads.view && this.operation === "update", "IncompleteLayoutContext", "reads");
    const decoded = this.decodeView(reads.view, target2);
    return { decoded, context: this.observedLayoutContext(reads, target2, [decoded, ...this.neighborViews(reads, target2)]) };
  }
  layoutFields(metadata2) {
    return metadata2.definitions.map(({ Definition: field }, index) => ({
      FieldID: field.FieldID,
      FieldName: text(field.FieldName, "FieldName"),
      InternalName: text(field.InternalName, "InternalName"),
      DisplayName: text(field.DisplayName, "DisplayName"),
      Type: text(field.Type, "Type"),
      Rules: metadata2.updateFields[index].rules,
      IsSystem: field.IsSystem === true
    }));
  }
  async prepareLayoutUpdate(store, revision2, stepKey, attempt, inputValue2, readsValue, sourcesValue) {
    asJson2({ inputValue: inputValue2, readsValue, sourcesValue });
    const supplied = structuredClone(inputValue2), reads = deepFreeze(structuredClone(readsValue)), sources = deepFreeze(structuredClone(sourcesValue));
    const context = await this.decodeReads(store, revision2, reads);
    const target2 = requireListTarget(reads.action.target);
    const full = context.layoutUpdateBaseline && reads.view ? { decoded: this.decodeView(reads.view, target2), context: context.layoutUpdateBaseline.context } : this.completeLayoutReads(reads, target2);
    let input2;
    if ("title" in supplied) {
      exact(supplied, ["title"], [], "viewLayoutUpdateInput");
      requireValue(context.layoutUpdateBaseline, "IncompleteLayoutContext", "views");
      input2 = { ...context.layoutUpdateBaseline, change: { kind: "Settings", settings: {}, title: text(supplied.title, "title") } };
    } else
      input2 = deepFreeze(supplied);
    requireValue(reads.action.stepKey === stepKey && reads.action.attempt === attempt && same23(input2.target, requireListTarget(reads.action.target)) && same23(input2.baseline, full.decoded.definition) && same23(input2.context, full.context) && same23(input2.baselineEvidence, { source: "McpRead", complete: true, contentHash: contentHash(asJson2(full.decoded.definition)) }) && same23(reads.action.snapshots, sources.map((source2) => source2.ref)), "UntrustedViewBaseline", "input");
    const selected2 = sources.filter((source2) => source2.ref.agentType === "ListLayoutAgent");
    requireValue(selected2.length === 1, "SnapshotBindingMismatch", "sources");
    const { snapshots, currentResources } = await currentViewSources(selected2);
    const prepared2 = await new ViewPreparer({
      viewSnapshot: snapshots[0],
      currentResources,
      context: { requestId: reads.action.operationId, traceId: this.identity.runId },
      ...this.logger ? { logger: this.logger } : {}
    }).prepareLayoutUpdate(input2);
    const content = JSON.stringify({ input: input2, reads });
    const candidate3 = { ...prepared2.candidate, input: { ...prepared2.candidate.input, resources: [
      ...prepared2.resources,
      { relativePath: layoutUpdateContextPath, content, contentHash: resourceDigest(content), kind: "Default" }
    ] } };
    const args = { applicationId: input2.target.applicationId, listId: input2.target.listId, kind: "View", input: {
      Mode: "Update",
      ObjectId: input2.target.objectId,
      Definition: { Layout: encodeUatViewLayoutUpdate(full.decoded, candidate3.input.definition) }
    } };
    if ("title" in supplied)
      requireValue(same23(args.input.Definition.Layout, { ...object(full.decoded.wire, "Layout"), Title: supplied.title }), "UnexpectedViewRenameChange", "Layout");
    validateFormWire(args, native_form_generated_default.formOperation.InputSchema);
    const request = fixRequest({
      candidate: candidate3,
      binding: this.binding,
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2(sources.map((source2) => source2.ref.snapshotHash))),
      validation: {
        candidateHash: contentHash(asJson2(candidate3)),
        encodedArgumentsHash: contentHash(asJson2(args)),
        schemaHash: contentHash(asJson2(native_form_generated_default.formOperation.InputSchema)),
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: candidate3.input.changedPaths
      }
    });
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, sources);
  }
  listReads(reads, target2) {
    exact(reads, ["contract", "metadata", "view"], [], "reads");
    requireListOperation(parseMcpBody(reads.contract), "View", "Update");
    const metadata2 = this.metadata(reads.metadata, target2);
    requireValue(!metadata2.readOnly, "ReadOnlyViewDefinition", "metadata");
    const decoded = this.decodeView(reads.view, target2);
    requireValue(decoded.definition.IsDefault === true, "ListViewOutsideScope", "IsDefault");
    return decoded;
  }
  async bindListReads(store, revision2, stepKey, attempt, reads, sources, plan2) {
    asJson2({ reads, sources, plan: plan2 });
    const fixed = deepFreeze(structuredClone({ reads, sources, plan: plan2 }));
    const child3 = await new ListCoordinator(store, this.identity, fixed.plan).childContext(revision2, stepKey, attempt);
    requireValue(this.operation === "update" && child3.objectKind === "View", "ListChildOutsideScope", stepKey);
    this.listReads(fixed.reads, child3.target);
    return store.bindDefaultViewReads(this.identity, revision2, stepKey, attempt, this.binding, fixed.sources);
  }
  async prepareListColumns(store, revision2, stepKey, attempt, reads, sources, input2, plan2) {
    asJson2({ reads, sources, input: input2, plan: plan2 });
    const fixed = deepFreeze(structuredClone({ reads, sources, input: input2, plan: plan2 }));
    const child3 = await new ListCoordinator(store, this.identity, fixed.plan).childContext(revision2, stepKey, attempt);
    requireValue(this.operation === "update" && child3.objectKind === "View", "ListChildOutsideScope", stepKey);
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), action = step && currentAttempt(step).readAction;
    requireValue(run.revision === revision2 && action && same23(action.snapshots, fixed.sources.map((s) => s.ref)) && fixed.sources.length === 1, "ReadPreparationBindingMismatch", "reads");
    const decoded = this.listReads(fixed.reads, child3.target), built = prepareListViewColumns(child3.target, decoded.definition, child3.fields, fixed.input, []);
    const context = JSON.stringify({ plan: fixed.plan, input: fixed.input, baselineWire: decoded.wire });
    const candidate3 = {
      ...built,
      baselineEvidence: { source: "McpRead", complete: true, contentHash: contentHash(asJson2(decoded.definition)) },
      input: { ...built.input, resources: [{ relativePath: listColumnsContextPath, content: context, contentHash: resourceDigest(context), kind: "Default" }] }
    };
    const args = {
      applicationId: child3.target.applicationId,
      listId: child3.target.listId,
      kind: "View",
      input: { Mode: "Update", ObjectId: child3.target.objectId, Definition: { Layout: encodeUatViewColumns(decoded, built.input.definition) } }
    };
    validateFormWire(args, native_form_generated_default.formOperation.InputSchema);
    const request = fixRequest({
      candidate: candidate3,
      binding: this.binding,
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2(fixed.sources.map((s) => s.ref.snapshotHash))),
      validation: {
        candidateHash: contentHash(asJson2(candidate3)),
        encodedArgumentsHash: contentHash(asJson2(args)),
        schemaHash: contentHash(asJson2(native_form_generated_default.formOperation.InputSchema)),
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: ["/LayoutView/layout"]
      }
    });
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, fixed.sources);
  }
  async fixed(store, revision2, stepKey, attempt, checkRevision = true) {
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), current = step && currentAttempt(step);
    requireValue(same23(run.identity, this.identity) && (!checkRevision || run.revision === revision2) && current?.attempt === attempt && current.prepared?.request, "MissingFixedRequest", "request");
    const request = current.prepared.request;
    const createContexts = request.candidate.input.resources.filter((resource) => resource.relativePath === layoutCreateContextPath);
    const layoutContexts = request.candidate.input.resources.filter((resource) => resource.relativePath === layoutUpdateContextPath);
    const filterContexts = request.candidate.input.resources.filter((resource) => resource.relativePath === filterUpdateContextPath);
    const defaultListCreate = isDefaultListViewCreate(step.definition);
    if (defaultListCreate)
      requireValue(current.prepared.kind === "FixedRequest" && createContexts.length === 1, "DefaultListViewRequiresCompleteCreate", "request");
    if (current.prepared.kind === "FixedRequest" && createContexts.length) {
      requireValue(this.operation === "create" && createContexts.length === 1 && layoutContexts.length === 0 && filterContexts.length === 0, "AdapterBindingMismatch", "layoutCreate");
      const captured = exact(JSON.parse(createContexts[0].content), ["input", "reads", "prepared"], ["standardListPlan"], "context");
      const input2 = captured.input, reads = captured.reads, prepared2 = captured.prepared;
      requireValue(same23(reads.action, current.readAction) && same23(reads.action.snapshots, current.prepared.snapshots.map((snapshot) => snapshot.ref)) && Array.isArray(reads.views) && reads.view === void 0 && input2.layout && same23(input2.target, requireListTarget(step.definition.target)), "ReadPreparationBindingMismatch", "Create.context");
      const target2 = requireListTarget(step.definition.target), metadata2 = this.metadata(reads.metadata, target2);
      const legacyFields = { listId: target2.listId, values: metadata2.listFields };
      const fields = same23(input2.fields, legacyFields) ? legacyFields : { listId: target2.listId, values: viewCreateFields(metadata2) };
      const context = this.observedLayoutContext(reads, target2, this.neighborViews(reads, target2));
      if (defaultListCreate)
        this.checkDefaultListCreate(input2, context);
      requireValue(same23(input2.owner, metadata2.owner) && same23(input2.fields, fields) && same23(input2.layout.context, context) && same23(input2.metadataEvidence, { source: "McpRead", complete: true, contentHash: viewCreateMetadataHash({ owner: metadata2.owner, fields, layout: { type: 0, settings: {}, context } }) }) && input2.readActionHash === contentHash(asJson2(reads.action)), "UntrustedCreateMetadata", "input");
      checkViewCreateInput(input2);
      const filters = prepared2.schemas.filter((resource) => resource.relativePath === "schemas/data-filter/schema.json");
      requireValue(filters.length === 1, "ViewSourceMismatch", "filter");
      const dateEnvironment = await restoreViewNativeDateContext(this.trustedNativeDateHostService, this.identity, prepared2.schemas);
      const result = finishViewCreate(input2, buildViewCreate(input2, prepared2.schemas), prepared2.schemas, compileViewFilterSchema(JSON.parse(filters[0].content)), dateEnvironment);
      requireValue(same23(result.candidate, prepared2.candidate), "CodecCandidateMismatch", "Create.candidate");
      requireValue(captured.standardListPlan === void 0 || defaultListCreate, "ListChildOutsideScope", stepKey);
      requireValue(same23(request, this.layoutCreateRequest(input2, reads, prepared2, captured.standardListPlan)), "CodecCandidateMismatch", "Create.request");
    } else if (current.prepared.kind === "FixedRequest" && filterContexts.length) {
      requireValue(this.operation === "update" && filterContexts.length === 1 && layoutContexts.length === 0 && createContexts.length === 0, "AdapterBindingMismatch", "filterUpdate");
      const captured = exact(JSON.parse(filterContexts[0].content), ["input", "reads", "prepared"], [], "context");
      const input2 = captured.input, reads = captured.reads, prepared2 = captured.prepared;
      requireValue(same23(reads.action, current.readAction) && same23(reads.action.snapshots, current.prepared.snapshots.map((snapshot) => snapshot.ref)) && reads.view, "ReadPreparationBindingMismatch", "filterUpdate.context");
      const target2 = requireListTarget(step.definition.target), decoded = this.decodeView(reads.view, target2), metadata2 = this.metadata(reads.metadata, target2);
      requireValue(same23(input2.target, target2) && same23(input2.baseline, decoded.definition) && same23(input2.fields, { listId: target2.listId, values: metadata2.updateFields }) && same23(input2.baselineEvidence, { source: "McpRead", complete: true, contentHash: contentHash(asJson2(decoded.definition)) }), "UntrustedViewBaseline", "input");
      const filters = prepared2.schemas.filter((resource) => resource.relativePath === "schemas/data-filter/schema.json");
      requireValue(filters.length === 1, "ViewSourceMismatch", "filter");
      const rawBaselines = prepared2.schemas.filter((resource) => resource.relativePath === viewRawFilterBaselinePath), layoutText = text(object(decoded.wire, "baseline").LayoutView, "LayoutView");
      requireValue(rawBaselines.length === 1 && rawBaselines[0].kind === "Default" && rawBaselines[0].content === layoutText && rawBaselines[0].contentHash === resourceDigest(layoutText) && prepared2.inputHash === contentHash(asJson2({ input: input2, baselineLayoutView: layoutText })), "FixedArtifactMismatch", "filterBaseline");
      checkViewPrepareInput(input2);
      const rightReplacements = /* @__PURE__ */ new Set(), built = buildViewFilter(input2, rightReplacements, layoutText);
      const filterPointer = input2.approvedPaths[0].slice("/LayoutView".length), rawOutput = encodeNativeViewFilterDateRights(layoutText, built.definition.LayoutView, filterPointer, rightReplacements, built.normalizedCurrentJson), outputs = prepared2.schemas.filter((resource) => resource.relativePath === viewRawFilterOutputPath);
      requireValue(outputs.length === 1 && outputs[0].kind === "Default" && outputs[0].content === rawOutput && outputs[0].contentHash === resourceDigest(rawOutput), "FixedArtifactMismatch", "filterOutput");
      const dateEnvironment = withNativeFilterDateSource(await restoreViewNativeDateContext(this.trustedNativeDateHostService, this.identity, prepared2.schemas), rawOutput, filterPointer);
      const projection = validateViewFilter(input2, built.definition, compileViewFilterSchema(JSON.parse(filters[0].content)), dateEnvironment);
      const rebuilt = finishViewFilter(input2, built, prepared2.schemas, projection);
      requireValue(same23(rebuilt.candidate, prepared2.candidate) && same23(rebuilt.allocatedKeys, prepared2.allocatedKeys), "CodecCandidateMismatch", "filterUpdate.candidate");
      requireValue(same23(request, this.filterUpdateRequest(input2, reads, prepared2)), "CodecCandidateMismatch", "filterUpdate.request");
    } else if (current.prepared.kind === "FixedRequest" && layoutContexts.length) {
      requireValue(this.operation === "update" && layoutContexts.length === 1, "AdapterBindingMismatch", "layoutUpdate");
      const captured = object(JSON.parse(layoutContexts[0].content), "context");
      const input2 = captured.input, reads = captured.reads;
      requireValue(same23(reads.action, current.readAction), "ReadPreparationBindingMismatch", "action");
      const full = this.completeLayoutReads(reads, requireListTarget(step.definition.target));
      requireValue(same23(input2.target, requireListTarget(step.definition.target)) && same23(input2.baseline, full.decoded.definition) && same23(input2.context, full.context), "UntrustedViewBaseline", "input");
      const rebuilt = prepareViewLayoutUpdate(input2, request.candidate.input.resources);
      requireValue(same23(rebuilt.input.definition, request.candidate.input.definition) && same23(rebuilt.input.baseline, request.candidate.input.baseline) && same23(rebuilt.input.references, request.candidate.input.references) && same23(rebuilt.input.changedPaths, request.candidate.input.changedPaths), "CodecCandidateMismatch", "definition");
      const wire = object(object(object(request.arguments, "arguments").input, "input").Definition, "Definition").Layout;
      requireValue(same23(wire, encodeUatViewLayoutUpdate(full.decoded, rebuilt.input.definition)), "CodecCandidateMismatch", "Layout");
    } else if (current.prepared.kind === "FixedRequest") {
      requireValue(this.operation === "update" && step?.definition.stepKey === "default-view", "AdapterBindingMismatch", "step");
      const contexts = request.candidate.input.resources.filter((r) => r.relativePath === listColumnsContextPath);
      requireValue(contexts.length === 1, "ReadPreparationBindingMismatch", "context");
      const context = object(JSON.parse(contexts[0].content), "context"), plan2 = context.plan;
      requireValue(basicListPlanHash(plan2) === this.identity.planHash, "ListPlanBindingMismatch", "context");
      const child3 = await new ListCoordinator(store, this.identity, plan2).childContext(run.revision, stepKey, attempt, "Restore");
      const decoded = decodeUatView(context.baselineWire, child3.target), built = prepareListViewColumns(child3.target, decoded.definition, child3.fields, context.input, []);
      requireValue(same23(built.input.definition, request.candidate.input.definition) && same23(built.input.baseline, request.candidate.input.baseline) && same23(built.input.changedPaths, request.candidate.input.changedPaths), "CodecCandidateMismatch", "definition");
      const args = object(request.arguments, "arguments"), wire = object(object(object(args.input, "input").Definition, "Definition").Layout, "Layout");
      requireValue(same23(wire, encodeUatViewColumns(decoded, built.input.definition)), "CodecCandidateMismatch", "Layout");
      validateFormWire(args, native_form_generated_default.formOperation.InputSchema);
    }
    this.checkRequest(request, requireListTarget(step.definition.target));
    return { run, step, request };
  }
  checkRequest(request, target2) {
    parseEnvelope({ protocolVersion: "1.0", sdkVersion: "0.1.0", context: { requestId: "native-codec", traceId: "native-codec" }, message: "FixedRequest", payload: request });
    requireValue(same23(request.binding, this.binding) && same23(request.candidate.input.target, target2), "AdapterBindingMismatch", "request");
    const args = exact(request.arguments, ["applicationId", "listId", "kind", "input"], [], "arguments"), input2 = exact(args.input, ["Mode", "ObjectId", "Definition"], [], "input");
    const definition = exact(input2.Definition, ["Layout"], [], "Definition"), decoded = decodeUatView(definition.Layout, target2);
    const expected = structuredClone(request.candidate.input.definition);
    if (this.operation === "create")
      expected.ListID = target2.listId;
    requireValue(args.applicationId === target2.applicationId && args.listId === target2.listId && args.kind === "View" && input2.Mode === (this.operation === "create" ? "Create" : "Update") && input2.ObjectId === target2.objectId && same23(decoded.definition, expected), "CodecCandidateMismatch", "request");
  }
  async submitHandoff(store, revision2, stepKey, attempt) {
    await this.fixed(store, revision2, stepKey, attempt);
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", this.binding, connectionOf(this.identity));
  }
  async restorePrepared(store, revision2, stepKey, attempt) {
    return deepFreeze(structuredClone((await this.fixed(store, revision2, stepKey, attempt)).request));
  }
  async dispatchGate(store, revision2, action) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding), "FileActionMismatch", "action");
    await this.fixed(store, revision2, action.stepKey, action.attempt);
    const claim = await store.claimNativeDispatch(this.identity, revision2, action);
    return { ...claim, call: this.route(action, "appbuilder_list_object_write", claim.request.arguments), dispatch: "native-host-once", authorization: "required-at-host" };
  }
  receipt(response2, target2) {
    let body;
    try {
      body = parseMcpBody({ ...response2, isError: false });
    } catch {
      return interruptedSubmission("Transport", "InvalidMcpContent");
    }
    const result = decodeNumericReceipt(body, "List", native_view_generated_default.status, { ListId: target2.listId, Kind: "View", ObjectIds: [target2.objectId] }, response2.isError !== void 0 && response2.isError !== false);
    if (result.status === "Succeeded")
      return validateResult({ ...result, ...response2.serverRequestId ? { serverRequestId: response2.serverRequestId } : {} });
    const partialReceipts = [...result.partialReceipts];
    try {
      const raw2 = { ...object(object(body, "response").Receipt, "Receipt"), kind: "McpList" };
      validateReceipt(raw2);
      const r = raw2;
      requireValue(r.ListId === target2.listId && r.Kind === "View" && r.ObjectIds.length === 1 && r.ObjectIds[0] === target2.objectId, "ReceiptTargetMismatch", "Receipt");
      partialReceipts.push(r);
    } catch {
    }
    return validateResult({ ...result, partialReceipts, ...response2.serverRequestId ? { serverRequestId: response2.serverRequestId } : {} });
  }
  async acceptResponse(store, revision2, action, response2) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding) && action.kind === "Submit", "FileActionMismatch", "action");
    const { step } = await this.fixed(store, revision2, action.stepKey, action.attempt, false);
    requireValue(same23(currentAttempt(step).fileAction, action), "FileActionMismatch", "action");
    const result = this.receipt(response2, requireListTarget(action.target));
    this.logger?.log({
      level: result.status === "Unknown" ? "WARN" : "INFO",
      event: "stage.finished",
      component: "HostMcpAdapter",
      phase: "receipt",
      status: result.status,
      ...result.error ? { errorCode: result.error.code, retryDisposition: result.error.disposition } : {},
      context: {
        requestId: action.operationId,
        traceId: action.identity.runId,
        runId: action.identity.runId,
        planRef: action.identity.planRef,
        stepKey: action.stepKey,
        attempt: action.attempt,
        actionRef: action.actionRef,
        objectKind: "View",
        operation: this.operation,
        toolName: action.binding.toolName,
        adapterBinding: action.binding.adapterBinding,
        contractHash: action.binding.contractHash,
        artifactHash: action.artifactHash,
        requestHash: action.payloadHash
      },
      details: { invalidPaths: result.error?.paths ?? [], automaticReadback: false, automaticReplay: false }
    });
    return store.acceptReceipt(this.identity, revision2, { action, outcome: { result } });
  }
};
export { requireListOperation, listCurrentResources, readListFieldFormulaResources, basicListPlanHash, ListCoordinator, formValidationFields, resolveStandardListDefaultFields, planStandardListDefaults, assertStandardListDefaultForm, readUnboundListFormDisplay, readWorkflowFormulaResources, readCompleteWorkflowResources, readStandaloneApprovalWorkflowResources, listOperationMismatches, STANDARD_LIST_DEFAULT_VIEW_URL, NativeViewAdapter, buildStandardListDefaultViewColumns, verifyStandardListDefaultsReadback, readCompleteWorkflowExpressionResources, basicListRootStep, schemaValidationDiagnostic, diagnosticRecord, diagnosticRun, diagnosticStatus, diagnosticLogs, exportDiagnostics, UatViewRuntime, validateStandardListFieldOrder, assertStandardListDefaultCoverage, assertStandardListDefaultView, assertStandardListDefaultRequest, NATIVE_VIEW_CONTRACT, CODEX_NATIVE_VIEW_CONTRACT };
