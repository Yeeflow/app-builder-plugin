import "./chunk-3DYTH6TW-part9.js";
import { requireValue, hasCalculatedFieldFormula, DATA_LIST_FIELD_METADATA, validateListFieldCreateRules, ProtocolError, object, exact, isNativeHost, deepFreeze, sha256, parseMcpBody, decodeFieldsReads, decodeFieldLookupSources, selectFieldAdditions, DOCUMENT_SAMPLE_PATH, canonicalJson, prepareFields, encodeFields, registeredTool, text, getFormActions, applyFormActionArtifact, native_form_generated_default, decodeUatLayoutMetadataRead, decodeFormUpdateLayout, isFieldWriteAcknowledgement, encodeFormUpdate, encodeForm, encodeFormDisplay, validateFormWire, prepareCompleteForm, prepareForm, matchesMcpEndpoint, decodeUatMetadataReadV2, prepareStandardListDefaultForm, prepareCompleteFormUpdate, prepareFormFieldInsertion, prepareFormDisplay, int64, decodeNotification, matchesNotificationSender, notificationSamplePath, notificationDateFields, encodeNotification, prepareNotification, prepareNotificationUpdate, WorkflowNodeContracts, normalizeWorkflowAgentInputs, workflowGraphElements, serializeWorkflowExpression, NativeChildRuntimeError, isBuilderWhitespace, trimBuilderWhitespace, NativeJsonElement, serializeNativeJson, deserializeNativeJson, NativeAgentArtifactSource, resolveNativeJsonSerializerPolicy, NativeJsonDomNode, NativeJsonDomObject, nativeContextFramesJsonType, nativeFormulaWorkflowFrameValue, emptyNativeContextScope, readNativeFormulaWorkflowFrame, readNativeWorkflowDefinitionJson, writeNativeWorkflowDefinitionJson, createNativeWorkflowDefinitionCodec, nativeContextScopeChainJsonType, NativeJsonDictionary, NativeWorkflowDefinitionValue, nativeWorkflowContextRequirementsType, nativeWorkflowFormDefinitionType, nativeWorkflowNodeDefinitionType, resolveNativeWorkflowDelegatedIntent, resolveNativeWorkflowObjectKey, nativePlanRefJsonType, ordinalIgnoreCaseKey, NativeTodoStatus, serializeNativeJsonString, nativeTaskRuntimeState, NativePlanConfirmationStatus, nativePlanRefEquals } from "./chunk-3DYTH6TW-part0.js";
import { asJson2, checkIdentity, requireListTarget, currentAttempt, same23, fixRequest, parseEnvelope, connectionOf, interruptedSubmission, listFieldsReadbackCalls, listFieldsReadbackResult, LIST_FIELDS_ABSENT, privateDirectory, LocalWriter, readPrivate, errorCode, atomicReplace } from "./chunk-3DYTH6TW-part7.js";
import { isAtomicNativeConnection, native_fields_generated_default, restoreResourceSnapshot, currentCliResourceSource } from "./chunk-3DYTH6TW-part4.js";
import { requireListOperation, listCurrentResources, readListFieldFormulaResources, basicListPlanHash, ListCoordinator, formValidationFields, resolveStandardListDefaultFields, planStandardListDefaults, assertStandardListDefaultForm, readUnboundListFormDisplay } from "./chunk-3DYTH6TW-part9.js";
import { contentHash, resourceDigest, decodeNumericReceipt, validateReceipt, validateResult, decodeStatusReceipt } from "./chunk-3DYTH6TW-part1.js";
import { LocalStepStore } from "./chunk-3DYTH6TW-part8.js";
import { native_notification_generated_default } from "./chunk-3DYTH6TW-part6.js";
import { LocalResourceCatalog, openCurrentResourceAuthority } from "./chunk-3DYTH6TW-part2.js";
import { parseStandaloneWorkflowFlowHtml } from "./chunk-3DYTH6TW-part3.js";


// dist/runtime/list-field-resources.js
import { randomUUID as randomUUID6 } from "node:crypto";
function fieldResourcePaths(type3) {
  return [`samples/datalist/field/${type3}/default.json`, `schemas/datalist/field/${type3}/schema.json`];
}
function checkListFieldDesign(fields) {
  const incomplete = [];
  for (const [index, field] of fields.entries()) {
    const path2 = `fields[${index}]`;
    requireValue(field && typeof field.type === "string", "InvalidListFieldType", path2 + ".type");
    if (field.type === "calculated-column" && !hasCalculatedFieldFormula(field))
      incomplete.push({ id: "Fields/Create", ...field.displayName ? { fieldName: field.displayName } : {}, path: path2 + ".rules", compatible: false });
    if (field.type !== "calculated-column" && !Object.hasOwn(DATA_LIST_FIELD_METADATA, field.type)) {
      return { code: "InvalidListFieldType", operations: [{
        id: "Fields/Create",
        ...field.displayName ? { fieldName: field.displayName } : {},
        path: `fields[${index}].type`,
        type: field.type,
        candidates: field.type === "date" ? ["datepicker"] : [],
        compatible: false
      }] };
    }
  }
  if (incomplete.length)
    return { code: "ListFieldFormulaDefinitionRequired", operations: incomplete };
}
async function checkListFieldResources(fields, current) {
  const invalid69 = checkListFieldDesign(fields);
  if (invalid69)
    return invalid69;
  const inventory = new Set(current.manifest.sourceInventory.resources.map((file) => file.path));
  const paths2 = /* @__PURE__ */ new Set();
  for (const [index, field] of fields.entries()) {
    const required3 = fieldResourcePaths(field.type);
    const missing2 = required3.filter((path2) => !inventory.has(path2));
    if (missing2.length)
      return { code: "MissingRequiredResource", operations: [{
        id: "Fields/Create",
        ...field.displayName ? { fieldName: field.displayName } : {},
        path: `fields[${index}].type`,
        type: field.type,
        missing: missing2,
        compatible: false
      }] };
    for (const path2 of required3)
      paths2.add(path2);
  }
  const resources = await Promise.all([...paths2].map(async (path2) => {
    const { relativePath, contentHash: contentHash2, content, kind: kind2 } = await current.get(path2);
    requireValue(kind2 === "Schema" || kind2 === "Sample", "UnsupportedResourceKind", path2);
    return { relativePath, contentHash: contentHash2, content, kind: kind2 };
  }));
  for (const [index, field] of fields.entries()) {
    try {
      validateListFieldCreateRules(field, resources, randomUUID6);
    } catch (error2) {
      if (!(error2 instanceof ProtocolError))
        throw error2;
      return { code: error2.code, operations: [{
        id: "Fields/Create",
        ...field.displayName ? { fieldName: field.displayName } : {},
        path: `fields[${index}]`,
        reason: error2.path,
        compatible: false
      }] };
    }
  }
}

// dist/runtime/field-date-preparation.js
function captureListFieldDatePreparation(fields, context) {
  if (!fields.some((field) => field.type === "datepicker" && field.rules?.date_type === "0"))
    return {};
  const timestamp = context && Object.hasOwn(context, "currentTime") ? context.currentTime : (/* @__PURE__ */ new Date()).toISOString();
  requireValue(typeof timestamp === "string", "InvalidTenantDateContext", "currentTime");
  return { currentTime: timestamp, ...context?.timeZone === void 0 ? {} : { timeZone: structuredClone(asJson2(context.timeZone)) } };
}

// dist/runtime/native-fields.js
function checkSchema(value, schemaValue, path2 = "arguments") {
  const schema = object(schemaValue, "schema");
  if (schema.enum)
    requireValue(Array.isArray(schema.enum) && schema.enum.includes(value), "FieldsCodecSchemaMismatch", path2);
  if (schema.type === "object") {
    const record4 = object(value, path2), properties3 = object(schema.properties, "properties");
    const required3 = Array.isArray(schema.required) ? schema.required : [];
    exact(record4, required3, Object.keys(properties3).filter((k) => !required3.includes(k)), path2);
    for (const [key2, v] of Object.entries(record4))
      checkSchema(v, properties3[key2], path2 + "." + key2);
  } else if (schema.type === "array") {
    requireValue(Array.isArray(value), "FieldsCodecSchemaMismatch", path2);
    for (const v of value)
      checkSchema(v, schema.items, path2);
  } else if (schema.type === "integer")
    requireValue(Number.isSafeInteger(value), "FieldsCodecSchemaMismatch", path2);
  else if (Array.isArray(schema.type))
    requireValue(schema.type.includes(value === null ? "null" : typeof value), "FieldsCodecSchemaMismatch", path2);
  else if (schema.type)
    requireValue(typeof value === schema.type || value === null && schema.nullable === true, "FieldsCodecSchemaMismatch", path2);
}
var NativeFieldsAdapter = class {
  logger;
  dateContext;
  identity;
  binding;
  constructor(identity2, logger, dateContext) {
    this.logger = logger;
    this.dateContext = dateContext;
    checkIdentity(identity2);
    requireValue(isNativeHost(identity2.host) && isAtomicNativeConnection(identity2), "AdapterBindingMismatch", "identity");
    this.binding = deepFreeze({
      host: identity2.host,
      environment: identity2.environment,
      objectId: "list.fields",
      operation: "create",
      toolName: "appbuilder_list_fields_write",
      contractHash: sha256(native_fields_generated_default.tools.appbuilder_list_fields_write.declarationHash),
      adapterBinding: native_fields_generated_default.adapterBinding
    });
    this.identity = deepFreeze(structuredClone(identity2));
  }
  capabilities() {
    return {
      execution: "native-host-handoff",
      authentication: "host-managed",
      authorization: "human-instruction-at-host",
      object: "ordinary List Fields",
      operation: "Create Upserts only",
      automaticReadback: false,
      automaticReplay: false,
      rollback: false,
      isFilterMapping: "unavailable",
      fullDefinitionEquivalence: false,
      serverConflict: false,
      serverNoWrite: false
    };
  }
  verifyReads(reads, target2) {
    exact(reads, ["contract", "metadata", "fields"], ["lookupSources"], "reads");
    requireListOperation(parseMcpBody(reads.contract), "Fields", "Create");
    const baseline = decodeFieldsReads(reads.metadata, reads.fields, target2);
    const lookupSources = decodeFieldLookupSources(reads.lookupSources ?? []);
    return { baseline, lookupSources };
  }
  async bindReads(store, revision2, stepKey, attempt, reads, sources) {
    asJson2({ reads, sources });
    const fixed = deepFreeze(structuredClone({ reads, sources }));
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(step, "UnknownStep", stepKey);
    this.verifyReads(fixed.reads, requireListTarget(step.definition.target));
    return store.bindFieldsReads(this.identity, revision2, stepKey, attempt, this.binding, fixed.sources);
  }
  async prepare(store, revision2, stepKey, attempt, reads, sources, additions, approved) {
    asJson2({ reads, sources, additions, approved });
    const fixed = deepFreeze(structuredClone({ reads, sources, additions, approved }));
    ({ reads, sources, additions, approved } = fixed);
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), fieldAttempt = step && currentAttempt(step);
    requireValue(run.revision === revision2, "RevisionConflict", "revision");
    requireValue(same23(run.identity, this.identity) && step?.definition.objectKind === "Fields" && step.definition.operation === "Create" && fieldAttempt?.attempt === attempt && fieldAttempt.state === "Pending", "StepNotPreparable", stepKey);
    const { baseline: decoded, lookupSources } = this.verifyReads(reads, requireListTarget(step.definition.target)), resources = [];
    requireValue(sources.length === 1 && sources[0]?.ref.agentType === "ListAgent", "SnapshotBindingMismatch", "sources");
    const source2 = sources[0], snapshot = await restoreResourceSnapshot(source2.ref, { releaseDirectory: source2.releaseDirectory }, source2.profileRoot);
    const baseline = { ...decoded, contentHash: contentHash(asJson2(decoded.definitions)) };
    const selected2 = selectFieldAdditions(decoded.definitions, additions);
    requireValue(selected2.additions.length > 0, "NoNewFieldsRequired", "additions");
    const current = await listCurrentResources(source2, snapshot);
    const paths2 = [...new Set(selected2.additions.map((field) => field.type))].flatMap(fieldResourcePaths);
    if (requireListTarget(step.definition.target).listType === 16)
      paths2.push(DOCUMENT_SAMPLE_PATH);
    resources.push(...await Promise.all(paths2.map((path2) => current.get(path2))));
    if (selected2.additions.some((field) => field.type === "calculated-column"))
      resources.push(...await readListFieldFormulaResources(source2));
    const dateDefaults = captureListFieldDatePreparation(selected2.additions, this.dateContext);
    if (dateDefaults.timeZone !== void 0)
      resources.push(await current.fieldTimeZones());
    const context = canonicalJson(asJson2({ baseline, approved, ...dateDefaults, ...lookupSources.length ? { lookupSources } : {} }));
    resources.push({ relativePath: "defaults/datalist/field/fixed-read.json", content: context, contentHash: resourceDigest(context), kind: "Default" });
    const prepared2 = prepareFields({ target: requireListTarget(step.definition.target), baseline, resources, additions: selected2.additions, approved, ...dateDefaults }, lookupSources);
    const args = encodeFields(prepared2.added, requireListTarget(step.definition.target));
    checkSchema(args, native_fields_generated_default.operation.InputSchema);
    const request = fixRequest({
      candidate: prepared2.candidate,
      binding: this.binding,
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2(sources.map((s) => s.ref.snapshotHash))),
      validation: {
        candidateHash: contentHash(asJson2(prepared2.candidate)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: contentHash(asJson2(native_fields_generated_default.operation.InputSchema)),
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: ["/Upserts"]
      }
    });
    const saved = await store.prepareRequest(this.identity, revision2, stepKey, attempt, request, sources);
    this.logger?.log({
      level: "INFO",
      event: "stage.finished",
      component: "Runtime",
      phase: "prepare",
      status: "HardValidated",
      context: { requestId: fieldAttempt.operationId, traceId: this.identity.runId, runId: this.identity.runId, planRef: this.identity.planRef, stepKey, attempt, objectKind: "Fields", operation: "Create" },
      details: { existingFieldCount: prepared2.existing.length, addedFieldCount: prepared2.added.length, isFilterMapping: "unavailable" }
    });
    return { run: saved, preparedFields: prepared2, fixedRequest: request, skippedFields: selected2.skipped };
  }
  async fixed(store, stepKey, attempt) {
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), current = step && currentAttempt(step), request = current?.prepared?.request;
    requireValue(same23(run.identity, this.identity) && current?.attempt === attempt && request && request.candidate.input.objectKind === "Fields", "MissingFixedRequest", "request");
    parseEnvelope({ protocolVersion: "1.0", sdkVersion: "0.1.0", context: { requestId: "fields", traceId: "fields" }, message: "FixedRequest", payload: request });
    requireValue(same23(request.binding, this.binding) && same23(request.candidate.input.target, requireListTarget(step.definition.target)), "AdapterBindingMismatch", "request");
    requireValue(same23(request.arguments, encodeFields(request.candidate.input.definition.Upserts, requireListTarget(step.definition.target))), "CodecCandidateMismatch", "request");
    const contexts = request.candidate.input.resources.filter((r) => r.relativePath === "defaults/datalist/field/fixed-read.json");
    requireValue(contexts.length === 1, "MissingFieldsPreparationContext", "context");
    return { run, step, request, ids: request.candidate.input.definition.Upserts.map((f) => f.FieldID) };
  }
  async restorePrepared(store, revision2, stepKey, attempt) {
    const fixed = await this.fixed(store, stepKey, attempt);
    requireValue(fixed.run.revision === revision2, "RevisionConflict", "revision");
    return deepFreeze(structuredClone(fixed.request));
  }
  async submitHandoff(store, revision2, stepKey, attempt) {
    await this.fixed(store, stepKey, attempt);
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", this.binding, connectionOf(this.identity));
  }
  async dispatchGate(store, revision2, action) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding) && action.kind === "Submit", "FileActionMismatch", "action");
    await this.fixed(store, action.stepKey, action.attempt);
    const claim = await store.claimNativeDispatch(this.identity, revision2, action);
    return { ...claim, call: {
      action,
      toolName: this.binding.toolName,
      registeredToolName: registeredTool("appbuilder_list_fields_write"),
      declarationHash: this.binding.contractHash,
      arguments: claim.request.arguments
    }, dispatch: "native-host-once", authorization: "required-at-host" };
  }
  async acceptResponse(store, revision2, action, response2) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding) && action.kind === "Submit", "FileActionMismatch", "action");
    const { request, ids } = await this.fixed(store, action.stepKey, action.attempt);
    let result;
    let body;
    try {
      body = parseMcpBody({ ...response2, isError: false });
      result = decodeNumericReceipt(body, "List", { success: 0, failed: [] }, { ListId: requireListTarget(action.target).listId, Kind: "Fields", ObjectIds: ids }, response2.isError === true);
    } catch {
      result = interruptedSubmission("Transport", "InvalidMcpContent");
    }
    if (result.status !== "Succeeded") {
      try {
        const raw2 = { ...object(object(body, "response").Receipt, "Receipt"), kind: "McpList" };
        validateReceipt(raw2);
        const r = raw2;
        if (r.ListId === requireListTarget(action.target).listId && r.Kind === "Fields" && r.ObjectIds.every((id3) => ids.includes(id3)))
          result = validateResult({ ...result, partialReceipts: [...result.partialReceipts, r] });
      } catch {
      }
    }
    if (response2.serverRequestId)
      result = validateResult({ ...result, serverRequestId: response2.serverRequestId });
    const accepted = await store.acceptReceipt(this.identity, revision2, { action, outcome: { result } });
    const fields = result.status === "Succeeded" ? request.candidate.input.objectKind === "Fields" ? request.candidate.input.definition.Upserts : [] : [];
    return { ...accepted, confirmedFields: fields.map((f) => ({ ...f, proof: "WriteAcknowledged", isFilterProof: "BuilderOnlyNoMcpMapping" })) };
  }
  async reconcileUnknown(store, revision2, stepKey, attempt, reads) {
    const { run, step, request } = await this.fixed(store, stepKey, attempt);
    const current = currentAttempt(step), action = current.fileAction;
    requireValue(action?.kind === "Submit", "ListFieldsReadbackUnavailable", stepKey);
    if (reads === void 0) {
      requireValue(run.revision === revision2, "RevisionConflict", "revision");
      requireValue(current.state === "WaitingManual" && current.result?.status === "Unknown" && !current.result.partialReceipts.length, "ListFieldsReadbackUnavailable", stepKey);
      const { applicationId, listId } = requireListTarget(step.definition.target);
      return {
        status: "NeedsReads",
        revision: revision2,
        actionRef: action.actionRef,
        calls: listFieldsReadbackCalls(applicationId, listId),
        automaticReplay: false
      };
    }
    const captured = structuredClone(reads), result = listFieldsReadbackResult(request, captured);
    const noWrite = result.error?.code === LIST_FIELDS_ABSENT ? { source: "VerifiedReadback", operationId: current.operationId, code: LIST_FIELDS_ABSENT } : void 0;
    return store.acceptReceipt(this.identity, revision2, { action, outcome: {
      result,
      listFieldsReadback: captured,
      ...noWrite ? { noWrite } : {}
    } });
  }
  /** Downstream consumes the fixed request only after this action's exact stored server receipt. */
  async confirmedField(store, stepKey, attempt, reference2) {
    exact(reference2, [], ["fieldId", "fieldName", "internalName"], "reference");
    requireValue(Object.values(reference2).some((v) => typeof v === "string" && v.length > 0), "MissingFieldReference", "reference");
    const { run, step, request, ids } = await this.fixed(store, stepKey, attempt), current = currentAttempt(step), result = current.result;
    requireValue(current.state === "Succeeded" && result?.status === "Succeeded" && result.actualStatus === 0 && result.receipt?.kind === "McpList" && result.receipt.Kind === "Fields" && result.receipt.ListId === requireListTarget(step.definition.target).listId && same23(result.receipt.ObjectIds, ids), "FieldsNotReceiptConfirmed", "result");
    requireValue(request.candidate.input.objectKind === "Fields", "MissingFixedRequest", "request");
    const matches6 = request.candidate.input.definition.Upserts.filter((f) => (reference2.fieldId === void 0 || reference2.fieldId === f.FieldID) && (reference2.fieldName === void 0 || reference2.fieldName === f.FieldName) && (reference2.internalName === void 0 || reference2.internalName === f.InternalName));
    requireValue(matches6.length === 1, "MissingOrAmbiguousConfirmedField", "reference");
    return deepFreeze({
      field: structuredClone(matches6[0]),
      proof: "WriteAcknowledged",
      definitionProof: "HardValidatedFixedRequest",
      isFilterMapping: "unavailable",
      actionRef: current.fileAction.actionRef,
      runId: run.identity.runId
    });
  }
};

// dist/runtime/form-submit-confirmation.js
function addSubmitConfirmation(baseline, input2) {
  exact(input2, ["actionId", "question"], [], "submitConfirmation");
  const actionId = text(input2.actionId, "actionId"), question2 = text(input2.question, "question");
  requireValue(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(actionId) && question2.trim().length > 0, "InvalidSubmitConfirmation", "submitConfirmation");
  const form = baseline.LayoutView;
  requireValue(form && typeof form === "object" && !Array.isArray(form) && Array.isArray(form.children) && form.formDef === void 0 && form.formdef === void 0, "UnsupportedSubmitConfirmation", "LayoutView");
  const events = object(form.formAction ?? {}, "formAction");
  requireValue(events.onSubmit == null || events.onSubmit === "", "SubmitActionAlreadyBound", "formAction.onSubmit");
  requireValue(form.actions == null || Array.isArray(form.actions), "InvalidFormActions", "actions");
  const actions3 = getFormActions(form);
  requireValue(!actions3.some((action2) => text(object(action2, "action").id, "id").toLowerCase() === actionId.toLowerCase()), "FormActionIdConflict", "actionId");
  const variables = form.tempVars ?? [];
  requireValue(Array.isArray(variables), "InvalidTemporaryVariables", "tempVars");
  const names = new Set(variables.map((variable) => text(object(variable, "tempVar").id, "id").toLowerCase()));
  let name = "confirmSubmit";
  for (let i = 2; names.has(name.toLowerCase()); i++)
    name = "confirmSubmit" + i;
  const result = { type: "expr", exprType: "variable", valueType: "string", id: "__temp_" + name, name };
  const action = { id: actionId, name: "确认提交", steps: [
    { type: "confirm", condition: [], continue: false, attrs: { confirm_qs: [{ type: "str", value: question2 }], confirm_rs: result } },
    {
      type: "submit",
      condition: [result, { type: "op", op: "==" }, { type: "bool", value: true }],
      continue: false,
      attrs: { submitType: "1" }
    }
  ] };
  const applied = applyFormActionArtifact({ ...form, formAction: form.formAction ?? {}, tempVars: [...variables, { id: name }] }, action, [{ type: "form", attrPath: "/formAction/onSubmit" }]);
  return {
    definition: { ...baseline, LayoutView: applied.definition },
    changedPaths: ["/LayoutView/tempVars", "/LayoutView/actions", "/LayoutView/formAction"]
  };
}

// dist/runtime/form-resources.js
async function completeFormResources(source2, snapshot, publicForm, listType = 1, includePublicFormGrid = false) {
  requireValue(snapshot.ref.agentType === (publicForm ? "PublicFormFormAgent" : "ListFormAgent"), "SnapshotAgentMismatch", "form");
  const current = await listCurrentResources(source2, snapshot);
  const domain = publicForm ? "datalist/publicform" : "datalist/form";
  const prefixes = ["schemas/control/", "samples/control/", `schemas/${domain}/`, `samples/${domain}/`];
  const paths2 = current.manifest.files.filter((file) => file.path.endsWith(".json") && prefixes.some((prefix2) => file.path.startsWith(prefix2))).map((file) => file.path);
  if (!publicForm && listType === 16)
    paths2.push(DOCUMENT_SAMPLE_PATH);
  return Promise.all([
    ...paths2.map((path2) => current.get(path2)),
    current.sectionSample(),
    ...includePublicFormGrid ? [current.publicFormGridSectionSample()] : []
  ]);
}

// dist/runtime/native-form.js
var contextPath = "defaults/datalist/form/fixed-read.json";
var NativeFormAdapter = class _NativeFormAdapter {
  operation;
  logger;
  identity;
  binding;
  listPlan;
  constructor(identity2, operation4, logger, listPlan) {
    this.operation = operation4;
    this.logger = logger;
    checkIdentity(identity2);
    requireValue(isNativeHost(identity2.host) && isAtomicNativeConnection(identity2) && ["form", "display", "form-update"].includes(operation4), "AdapterBindingMismatch", "identity");
    this.identity = deepFreeze(structuredClone(identity2));
    if (listPlan) {
      requireValue(identity2.planHash === basicListPlanHash(listPlan), "ListPlanBindingMismatch", "listPlan");
      this.listPlan = deepFreeze(structuredClone(listPlan));
    }
    const toolName = operation4 === "display" ? "appbuilder_list_write" : "appbuilder_list_object_write";
    this.binding = deepFreeze({
      host: identity2.host,
      environment: identity2.environment,
      objectId: operation4 === "display" ? "list.form-display" : "list.form",
      operation: operation4 === "form" ? "create" : "update",
      toolName,
      contractHash: sha256(native_form_generated_default.tools[toolName].declarationHash),
      adapterBinding: native_form_generated_default.adapterBinding
    });
  }
  capabilities() {
    return {
      nativeHostHandoff: true,
      automaticReadback: false,
      automaticReplay: false,
      rollback: false,
      fullDefinitionEquivalence: false,
      recordSubmissionProven: false
    };
  }
  verifyReads(reads, target2) {
    exact(reads, ["contract", "metadata", ...this.operation === "form-update" ? ["layout"] : []], [], "reads");
    requireListOperation(parseMcpBody(reads.contract), this.operation === "display" ? "List" : "Form", this.operation === "form" ? "Create" : "Update");
    const response2 = object(parseMcpBody(reads.metadata), "metadata");
    requireValue(response2.Status === 0, "MetadataUnavailable", "Status");
    requireValue(target2.listType === 1 || target2.listType === 16, "FormOutsideScope", "target/listType");
    const decoded = decodeUatLayoutMetadataRead(response2.Data, { ...target2, listType: target2.listType }), raw2 = object(decoded.wire, "metadata");
    requireValue(!decoded.readOnly, "ReadOnlyDefinition", "metadata");
    const index = object(raw2.ObjectIndex, "ObjectIndex");
    requireValue(Array.isArray(index.Items), "IncompleteObjectIndex", "Items");
    if (this.operation === "form")
      requireValue(!index.Items.some((v) => {
        const item = object(v, "item");
        return item.ObjectID === target2.objectId;
      }), "DedicatedFormAlreadyExists", "ObjectIndex");
    let layout;
    if (this.operation === "form-update") {
      requireValue(index.Items.filter((v) => {
        const item = object(v, "item");
        return item.Kind === "Form" && item.Type === 1 && item.ObjectID === target2.objectId;
      }).length === 1, "DefaultIdentityUnavailable", "ObjectIndex");
      const body = object(parseMcpBody(reads.layout), "layout");
      requireValue(body.Status === 0, "FormReadUnavailable", "Status");
      layout = decodeFormUpdateLayout(object(body.Data, "layout.Data").Layout, target2);
    }
    return { decoded, raw: raw2, layout };
  }
  async bindReads(store, revision2, stepKey, attempt, reads, sources) {
    asJson2({ reads, sources });
    const fixed = deepFreeze(structuredClone({ reads, sources }));
    if (this.listPlan)
      await new ListCoordinator(store, this.identity, this.listPlan).childContext(revision2, stepKey, attempt);
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(step, "UnknownStep", stepKey);
    if (this.operation === "form-update")
      requireValue(this.listPlan || !step.definition.identitySource, "ListPlanRequired", stepKey);
    this.verifyReads(fixed.reads, requireListTarget(step.definition.target));
    return store.bindFormReads(this.identity, revision2, stepKey, attempt, this.binding, fixed.sources);
  }
  async fields(source2) {
    exact(source2, ["directory", "identity", "stepKey", "attempt", "references"], [], "fieldSource");
    requireValue(source2.identity.environment === this.identity.environment && source2.identity.endpoint === this.identity.endpoint && source2.identity.connectionIdentity === this.identity.connectionIdentity && Array.isArray(source2.references), "FieldSourceMismatch", "fieldSource");
    const store = await LocalStepStore.open({ directory: source2.directory }), adapter = new NativeFieldsAdapter(source2.identity);
    const fields = [];
    for (const reference2 of source2.references) {
      const confirmed2 = await adapter.confirmedField(store, source2.stepKey, source2.attempt, reference2);
      requireValue(isFieldWriteAcknowledgement(confirmed2.proof) && confirmed2.definitionProof === "HardValidatedFixedRequest" && confirmed2.isFilterMapping === "unavailable" && confirmed2.runId === source2.identity.runId && confirmed2.actionRef.length > 0, "FieldSourceMismatch", "proof");
      fields.push({ ...confirmed2, proof: "WriteAcknowledged", definitionProof: "HardValidatedFixedRequest", isFilterMapping: "unavailable" });
    }
    requireValue(new Set(fields.map((f) => f.field.FieldID)).size === fields.length, "AmbiguousConfirmedFields", "fields");
    return fields;
  }
  verifyFields(fields, decoded) {
    for (const confirmed2 of fields) {
      const matches6 = decoded.definitions.filter((value) => value.Definition.FieldID === confirmed2.field.FieldID);
      requireValue(matches6.length === 1, "ConfirmedFieldMetadataMismatch", "Fields");
      const observed = object(matches6[0].Definition, "field"), expected = confirmed2.field;
      for (const key2 of ["FieldName", "InternalName", "Type", "FieldType", "DisplayName", "ListID", "IsSystem", "IsUnique", "Status"])
        requireValue(observed[key2] === expected[key2], "ConfirmedFieldMetadataMismatch", key2);
      requireValue(typeof observed.Rules === "string" && same23(JSON.parse(observed.Rules), expected.Rules), "ConfirmedFieldMetadataMismatch", "Rules");
    }
  }
  async prepareContext(store, revision2, stepKey, attempt, reads, sources) {
    reads = deepFreeze(structuredClone(reads));
    sources = deepFreeze(structuredClone(sources));
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), action = step && currentAttempt(step).readAction;
    requireValue(same23(run.identity, this.identity) && run.revision === revision2 && step && action && currentAttempt(step).attempt === attempt && same23(action.snapshots, sources.map((s) => s.ref)) && sources.length === 1, "ReadPreparationBindingMismatch", "reads");
    const verified = this.verifyReads(reads, requireListTarget(step.definition.target)), source2 = sources[0], resources = [];
    const snapshot = await restoreResourceSnapshot(source2.ref, { releaseDirectory: source2.releaseDirectory }, source2.profileRoot);
    const complete = this.operation !== "display";
    if (complete)
      resources.push(...await completeFormResources(source2, snapshot, false, requireListTarget(step.definition.target).listType));
    return { run, step, reads, sources, resources, ...verified };
  }
  async savePrepared(store, revision2, stepKey, attempt, sources, prepared2, context, baselineWire) {
    const content = JSON.stringify(context), resources = [
      ...prepared2.candidate.input.resources,
      { relativePath: contextPath, content, contentHash: resourceDigest(content), kind: "Default" }
    ];
    let domain = { ...prepared2.candidate, input: { ...prepared2.candidate.input, resources } };
    if (domain.input.baseline)
      domain = { ...domain, baselineEvidence: { source: "McpRead", contentHash: contentHash(asJson2(domain.input.baseline)), complete: true } };
    const args = domain.input.objectKind === "Form" ? this.operation === "form-update" ? encodeFormUpdate(decodeFormUpdateLayout(baselineWire, requireListTarget(domain.input.target)), domain.input.definition) : encodeForm(domain.input.definition, requireListTarget(domain.input.target)) : encodeFormDisplay(domain.input.definition, requireListTarget(domain.input.target));
    const schema = this.operation === "display" ? native_form_generated_default.listOperation.InputSchema : native_form_generated_default.formOperation.InputSchema;
    validateFormWire(args, schema);
    const request = fixRequest({
      candidate: domain,
      binding: this.binding,
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2(sources.map((s) => s.ref.snapshotHash))),
      validation: {
        candidateHash: contentHash(asJson2(domain)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: contentHash(asJson2(schema)),
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: domain.input.changedPaths
      }
    });
    const run = await store.prepareRequest(this.identity, revision2, stepKey, attempt, request, sources);
    this.logger?.log({
      level: "INFO",
      event: "stage.finished",
      component: "Runtime",
      phase: "prepare",
      status: "HardValidated",
      context: { requestId: stepKey, traceId: this.identity.runId, runId: this.identity.runId, planRef: this.identity.planRef, stepKey, attempt, objectKind: domain.input.objectKind },
      details: { changedPathCount: domain.input.changedPaths.length, automaticReadback: false }
    });
    return { run, prepared: prepared2, fixedRequest: request };
  }
  async prepare(store, revision2, stepKey, attempt, reads, sources, input2) {
    input2 = deepFreeze(structuredClone(input2));
    requireValue(this.operation === "form", "AdapterBindingMismatch", "operation");
    exact(input2, "definition" in input2 ? ["definition", "fieldSource"] : ["title", "controlIds", "fieldSource"], "definition" in input2 ? [] : ["fieldControlIds"], "input");
    const title = "definition" in input2 ? input2.definition.Title : input2.title;
    text(title, "title");
    const ctx = await this.prepareContext(store, revision2, stepKey, attempt, reads, sources), fields = await this.fields(input2.fieldSource);
    if (ctx.step.definition.operation === "Create") {
      const index = object(object(ctx.decoded.wire, "metadata").ObjectIndex, "ObjectIndex");
      requireValue(!index.Items.some((raw2) => {
        const item = object(raw2, "item");
        return item.Kind === "Form" && String(item.Title).trim().toLowerCase() === title.trim().toLowerCase();
      }), "DedicatedFormAlreadyExists", "title");
    }
    this.verifyFields(fields, ctx.decoded);
    const prepared2 = "definition" in input2 ? prepareCompleteForm(requireListTarget(ctx.step.definition.target), input2.definition, fields, ctx.resources, formValidationFields(ctx.decoded)) : prepareForm({ target: requireListTarget(ctx.step.definition.target), title: input2.title, controlIds: input2.controlIds, ...input2.fieldControlIds ? { fieldControlIds: input2.fieldControlIds } : {}, fields, resources: ctx.resources, trustedValidationFields: formValidationFields(ctx.decoded) });
    return this.savePrepared(store, revision2, stepKey, attempt, ctx.sources, prepared2, { input: input2, fields, reads: ctx.reads });
  }
  async prepareExistingFields(store, revision2, stepKey, attempt, reads, sources, input2) {
    requireValue(this.operation === "form" && matchesMcpEndpoint(this.identity) && !this.listPlan, "StandaloneFormCreateOutsideScope", stepKey);
    const fixed = deepFreeze(structuredClone(asJson2(input2)));
    const ctx = await this.prepareContext(store, revision2, stepKey, attempt, reads, sources);
    requireValue(!ctx.step.definition.identitySource && ctx.step.definition.operation === "Create", "StandaloneFormCreateOutsideScope", stepKey);
    const prepared2 = this.buildExistingFieldsForm(requireListTarget(ctx.step.definition.target), fixed, ctx.decoded, ctx.resources);
    return this.savePrepared(store, revision2, stepKey, attempt, ctx.sources, prepared2, {
      input: fixed,
      existingFields: true,
      fields: [],
      reads: ctx.reads
    });
  }
  buildExistingFieldsForm(target2, input2, decoded, resources) {
    exact(input2, ["definition"], [], "input");
    const title = text(input2.definition.Title, "title").trim(), index = object(object(decoded.wire, "metadata").ObjectIndex, "ObjectIndex");
    requireValue(title.length > 0 && Array.isArray(index.Items) && (index.TotalCount === void 0 || index.TotalCount === index.Items.length), "StandaloneFormCreateOutsideScope", "title/ObjectIndex");
    requireValue(!index.Items.some((raw2) => {
      const item = object(raw2, "item");
      return item.Kind === "Form" && String(item.Title).trim().toLowerCase() === title.toLowerCase();
    }), "DedicatedFormAlreadyExists", "title");
    const byId = new Map(formValidationFields(decoded).map((field) => [String(field.FieldID), field]));
    const walk = (raw2) => {
      const control = object(raw2, "control");
      if (control.fieldID !== void 0 && control.binding !== void 0) {
        const field = typeof control.fieldID === "string" ? byId.get(control.fieldID) : void 0;
        requireValue(field?.FieldName === control.binding, "StandaloneFormFieldBindingMismatch", "fieldID/binding");
      }
      if (Array.isArray(control.children))
        control.children.forEach(walk);
    };
    walk(input2.definition.LayoutView);
    return prepareCompleteForm(target2, input2.definition, [], resources, [...byId.values()]);
  }
  /** Create only a planned absent Form, using this List's own receipt-confirmed fields. */
  async prepareListCreate(store, revision2, stepKey, attempt, reads, sources, input2) {
    requireValue(this.operation === "form" && this.listPlan, "AdapterBindingMismatch", "operation");
    asJson2({ reads, sources, input: input2 });
    const fixed = deepFreeze(structuredClone({ reads, sources, input: input2 }));
    exact(fixed.input, "definition" in fixed.input ? ["definition"] : ["title", "controlIds"], "definition" in fixed.input ? [] : ["fieldControlIds", "standardDefaults"], "input");
    const child3 = await new ListCoordinator(store, this.identity, this.listPlan).childContext(revision2, stepKey, attempt);
    requireValue(child3.objectKind === "Form" && child3.operation === "Create", "ListChildOutsideScope", stepKey);
    const ctx = await this.prepareContext(store, revision2, stepKey, attempt, fixed.reads, fixed.sources), fields = child3.fields.fields;
    this.verifyFields(fields, ctx.decoded);
    const prepared2 = this.buildListCreate(child3.target, fixed.input, fields, ctx.resources, ctx.decoded);
    return this.savePrepared(store, revision2, stepKey, attempt, fixed.sources, prepared2, { input: fixed.input, fields, reads: fixed.reads, listPlanHash: basicListPlanHash(this.listPlan) });
  }
  buildListCreate(target2, input2, fields, resources, decoded) {
    const trustedValidationFields = formValidationFields(decoded);
    if ("definition" in input2)
      return prepareCompleteForm(target2, input2.definition, fields, resources, trustedValidationFields);
    const { standardDefaults, ...formInput } = input2;
    if (standardDefaults === void 0)
      return prepareForm({ target: target2, ...formInput, fields: [...fields], resources, trustedValidationFields });
    requireValue(standardDefaults === true && this.listPlan, "ListChildOutsideScope", "standardDefaults");
    const resolved = resolveStandardListDefaultFields(planStandardListDefaults(this.listPlan), decodeUatMetadataReadV2(decoded.wire, target2));
    const prepared2 = prepareStandardListDefaultForm({ target: target2, ...formInput, fields: resolved.form, resources, trustedValidationFields });
    assertStandardListDefaultForm(resolved, prepared2.definition);
    return prepared2;
  }
  async prepareUpdate(store, revision2, stepKey, attempt, reads, sources, input2) {
    requireValue(this.operation === "form-update", "AdapterBindingMismatch", "operation");
    asJson2({ reads, sources, input: input2 });
    const fixed = deepFreeze(structuredClone({ reads, sources, input: input2 }));
    const child3 = this.listPlan ? await new ListCoordinator(store, this.identity, this.listPlan).childContext(revision2, stepKey, attempt) : void 0;
    const ctx = await this.prepareContext(store, revision2, stepKey, attempt, fixed.reads, fixed.sources);
    requireValue(ctx.step.definition.objectKind === "Form" && ctx.step.definition.operation === "Update" && ctx.layout, "FormUpdateOutsideScope", stepKey);
    requireValue(child3 ? child3.objectKind === "Form" && child3.operation === "Update" : !ctx.step.definition.identitySource, "ListChildOutsideScope", stepKey);
    const fields = child3?.fields?.fields ?? [];
    const prepared2 = this.buildUpdate(ctx.layout, fixed.input, fields, ctx.resources, formValidationFields(ctx.decoded));
    return this.savePrepared(store, revision2, stepKey, attempt, fixed.sources, prepared2, {
      input: fixed.input,
      fields,
      reads: fixed.reads,
      baselineWire: ctx.layout.wire,
      ...this.listPlan ? { listPlanHash: basicListPlanHash(this.listPlan) } : {}
    }, ctx.layout.wire);
  }
  buildUpdate(layout, input2, fields, resources, trustedValidationFields) {
    if ("submitConfirmation" in input2) {
      exact(input2, ["submitConfirmation"], [], "input");
      requireValue(layout.target.listType === 1, "UnsupportedSubmitConfirmation", "listType");
      input2 = addSubmitConfirmation(layout.definition, input2.submitConfirmation);
    }
    if ("definition" in input2) {
      exact(input2, ["definition", "changedPaths"], [], "input");
      const { definition, changedPaths } = input2;
      return { candidate: prepareCompleteFormUpdate(layout.target, layout.definition, definition, fields, changedPaths, resources, trustedValidationFields), definition };
    }
    requireValue(this.listPlan, "ListPlanRequired", "fieldInsertion");
    exact(input2, ["contentControlId", "controlIds"], ["fieldControlIds"], "input");
    return prepareFormFieldInsertion({ target: layout.target, baseline: layout.definition, fields, resources, trustedValidationFields, ...input2 });
  }
  async prepareDisplay(store, revision2, stepKey, attempt, reads, sources, formStepKey, formAttempt) {
    requireValue(this.operation === "display", "AdapterBindingMismatch", "operation");
    asJson2({ reads, sources });
    const fixed = deepFreeze(structuredClone({ reads, sources }));
    const child3 = this.listPlan ? await new ListCoordinator(store, this.identity, this.listPlan).childContext(revision2, stepKey, attempt) : void 0;
    const ctx = await this.prepareContext(store, revision2, stepKey, attempt, fixed.reads, fixed.sources);
    requireValue(child3 ? child3.form?.stepKey === formStepKey : ctx.step.definition.dependencyStepKeys.includes(formStepKey), "MissingFormDependency", "step");
    const form = child3?.form ?? await new _NativeFormAdapter(this.identity, "form").confirmedForm(store, formStepKey, formAttempt);
    requireValue(form.stepKey === formStepKey && form.attempt === formAttempt, "FormNotReceiptConfirmed", "form");
    const initializing = child3 && ctx.run.steps.find((s) => s.definition.stepKey === "default-form")?.definition.operation === "Create";
    const target2 = requireListTarget(ctx.step.definition.target);
    requireValue(target2.listType === 1 || target2.listType === 16, "FormOutsideScope", "target/listType");
    const unboundDocument = target2.listType === 16 && ctx.raw.LayoutView === null;
    requireValue(initializing || unboundDocument || typeof ctx.raw.LayoutView === "string", "IncompleteDisplayBaseline", "LayoutView");
    const layoutView = initializing || unboundDocument ? readUnboundListFormDisplay(ctx.raw.LayoutView) : JSON.parse(ctx.raw.LayoutView);
    const baseline = { ListID: target2.listId, Type: target2.listType, LayoutView: layoutView };
    const prepared2 = prepareFormDisplay({ target: requireListTarget(ctx.step.definition.target), baseline, form, resources: ctx.resources });
    return this.savePrepared(store, revision2, stepKey, attempt, fixed.sources, prepared2, {
      formStepKey,
      formAttempt,
      baseline,
      form,
      ...this.listPlan ? { listPlanHash: basicListPlanHash(this.listPlan) } : {}
    });
  }
  async fixed(store, stepKey, attempt) {
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), current = step && currentAttempt(step), request = current?.prepared?.request;
    requireValue(same23(run.identity, this.identity) && step && current?.attempt === attempt && request && same23(request.binding, this.binding), "MissingFixedRequest", "request");
    const contexts = request.candidate.input.resources.filter((r) => r.relativePath === contextPath);
    requireValue(contexts.length === 1, "ReadPreparationBindingMismatch", "context");
    const context = object(JSON.parse(contexts[0].content), "context");
    const resources = request.candidate.input.resources.filter((r) => r.relativePath !== contextPath);
    const verified = this.operation === "display" || context.reads === void 0 ? void 0 : this.verifyReads(context.reads, requireListTarget(step.definition.target));
    const trustedValidationFields = verified && formValidationFields(verified.decoded);
    let expected;
    if (this.listPlan)
      requireValue(context.listPlanHash === basicListPlanHash(this.listPlan), "ListPlanBindingMismatch", "context");
    if (this.operation === "form-update") {
      requireValue(verified?.layout && trustedValidationFields && request.candidate.input.objectKind === "Form", "AdapterBindingMismatch", "objectKind");
      const child3 = this.listPlan ? await new ListCoordinator(store, this.identity, this.listPlan).childContext(run.revision, stepKey, attempt, "Restore") : void 0;
      const fields = child3?.fields?.fields ?? [];
      requireValue(same23(fields, context.fields) && (this.listPlan !== void 0 || context.listPlanHash === void 0 && !step.definition.identitySource), "FieldSourceMismatch", "fields");
      requireValue(same23(verified.layout.wire, context.baselineWire), "BaselineCodecMismatch", "baseline");
      expected = this.buildUpdate(verified.layout, context.input, fields, resources, trustedValidationFields);
      requireValue(same23(expected.candidate.input.baseline, request.candidate.input.baseline) && same23(expected.candidate.input.changedPaths, request.candidate.input.changedPaths), "BaselineCodecMismatch", "baseline");
    } else if (this.operation === "form") {
      requireValue(trustedValidationFields && request.candidate.input.objectKind === "Form", "AdapterBindingMismatch", "objectKind");
      const input2 = context.input;
      const target2 = requireListTarget(step.definition.target);
      if (context.existingFields === true) {
        requireValue(verified && "definition" in input2 && matchesMcpEndpoint(this.identity) && !this.listPlan && !step.definition.identitySource && same23(context.fields, []), "StandaloneFormCreateOutsideScope", stepKey);
        expected = this.buildExistingFieldsForm(target2, input2, verified.decoded, resources);
      } else {
        const fields = this.listPlan ? (await new ListCoordinator(store, this.identity, this.listPlan).childContext(run.revision, stepKey, attempt, "Restore")).fields.fields : await this.fields(input2.fieldSource);
        requireValue(same23(fields, context.fields), "FieldSourceMismatch", "fields");
        expected = this.listPlan && verified ? this.buildListCreate(target2, input2, fields, resources, verified.decoded) : "definition" in input2 ? prepareCompleteForm(target2, input2.definition, fields, resources, trustedValidationFields) : prepareForm({ target: target2, title: input2.title, controlIds: input2.controlIds, ...input2.fieldControlIds ? { fieldControlIds: input2.fieldControlIds } : {}, fields, resources, trustedValidationFields });
      }
    } else {
      requireValue(request.candidate.input.objectKind === "FormDisplay" && (this.listPlan || step.definition.dependencyStepKeys.includes(String(context.formStepKey))), "MissingFormDependency", "step");
      const form = this.listPlan ? (await new ListCoordinator(store, this.identity, this.listPlan).childContext(run.revision, stepKey, attempt, "Restore")).form : await new _NativeFormAdapter(this.identity, "form").confirmedForm(store, String(context.formStepKey), Number(context.formAttempt));
      requireValue(same23(form, context.form), "FormNotReceiptConfirmed", "form");
      expected = prepareFormDisplay({ target: requireListTarget(step.definition.target), baseline: context.baseline, form, resources });
    }
    requireValue(same23(request.candidate.input.definition, expected.definition), "CodecCandidateMismatch", "definition");
    const args = this.operation === "form-update" ? encodeFormUpdate(decodeFormUpdateLayout(context.baselineWire, requireListTarget(step.definition.target)), expected.definition) : this.operation === "form" ? encodeForm(expected.definition, requireListTarget(step.definition.target)) : encodeFormDisplay(expected.definition, requireListTarget(step.definition.target));
    requireValue(same23(request.arguments, args), "CodecCandidateMismatch", "arguments");
    validateFormWire(args, this.operation === "display" ? native_form_generated_default.listOperation.InputSchema : native_form_generated_default.formOperation.InputSchema);
    return { run, step, current, request };
  }
  async restorePrepared(store, revision2, stepKey, attempt) {
    const fixed = await this.fixed(store, stepKey, attempt);
    requireValue(fixed.run.revision === revision2, "RevisionConflict", "revision");
    return deepFreeze(structuredClone(fixed.request));
  }
  async submitHandoff(store, revision2, stepKey, attempt) {
    await this.fixed(store, stepKey, attempt);
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", this.binding, connectionOf(this.identity));
  }
  async dispatchGate(store, revision2, action) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding) && action.kind === "Submit", "FileActionMismatch", "action");
    await this.fixed(store, action.stepKey, action.attempt);
    const claim = await store.claimNativeDispatch(this.identity, revision2, action);
    return { ...claim, call: {
      action,
      toolName: this.binding.toolName,
      registeredToolName: registeredTool(this.binding.toolName),
      arguments: claim.request.arguments
    }, dispatch: "native-host-once", authorization: "required-at-host" };
  }
  async acceptResponse(store, revision2, action, response2) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding) && action.kind === "Submit", "FileActionMismatch", "action");
    await this.fixed(store, action.stepKey, action.attempt);
    const kind2 = this.operation === "display" ? "List" : "Form", ids = [requireListTarget(action.target).objectId];
    let result, body;
    try {
      body = parseMcpBody({ ...response2, isError: false });
      result = decodeNumericReceipt(body, "List", { success: 0, failed: [] }, { ListId: requireListTarget(action.target).listId, Kind: kind2, ObjectIds: ids }, response2.isError === true);
    } catch {
      result = interruptedSubmission("Transport", "InvalidMcpContent");
    }
    if (result.status !== "Succeeded")
      try {
        const raw2 = { ...object(object(body, "response").Receipt, "Receipt"), kind: "McpList" };
        validateReceipt(raw2);
        const receipt = raw2;
        if (receipt.ListId === requireListTarget(action.target).listId && receipt.Kind === kind2 && receipt.ObjectIds.every((id3) => ids.includes(id3)))
          result = validateResult({ ...result, partialReceipts: [...result.partialReceipts, receipt] });
      } catch {
      }
    if (response2.serverRequestId)
      result = validateResult({ ...result, serverRequestId: response2.serverRequestId });
    return store.acceptReceipt(this.identity, revision2, { action, outcome: { result } });
  }
  async confirmedForm(store, stepKey, attempt) {
    requireValue(this.operation !== "display", "AdapterBindingMismatch", "operation");
    const { step, current, request } = await this.fixed(store, stepKey, attempt), result = current.result;
    requireValue(current.state === "Succeeded" && result?.status === "Succeeded" && result.actualStatus === 0 && result.receipt?.kind === "McpList" && result.receipt.Kind === "Form" && result.receipt.ListId === requireListTarget(step.definition.target).listId && same23(result.receipt.ObjectIds, [requireListTarget(step.definition.target).objectId]), "FormNotReceiptConfirmed", "result");
    return deepFreeze({
      formId: int64(result.receipt.ObjectIds[0]),
      listId: result.receipt.ListId,
      actionRef: current.fileAction.actionRef,
      stepKey,
      attempt,
      requestHash: request.requestHash,
      proof: "WriteAcknowledged"
    });
  }
  async verifyReadback(store, revision2, stepKey, attempt, response2) {
    if (this.operation === "display") {
      const fixed = await this.fixed(store, stepKey, attempt), target3 = requireListTarget(fixed.step.definition.target);
      const result = fixed.current.result;
      requireValue(fixed.run.revision === revision2 && fixed.current.state === "Succeeded" && result?.status === "Succeeded" && result.actualStatus === 0 && result.receipt?.kind === "McpList" && result.receipt.Kind === "List" && result.receipt.ListId === target3.listId && same23(result.receipt.ObjectIds, [target3.listId]), "FormDisplayNotReceiptConfirmed", "result");
      const call2 = { toolName: "appbuilder_list_metadata_get", arguments: { applicationId: target3.applicationId, listId: target3.listId } };
      if (response2 === void 0)
        return { status: "NeedsReads", call: call2, remoteWrite: false };
      const body2 = object(parseMcpBody(response2), "formDisplayReadback");
      requireValue(body2.Status === 0 && (target3.listType === 1 || target3.listType === 16), "FormDisplayReadbackUnavailable", "formDisplayReadback");
      const decoded = decodeUatLayoutMetadataRead(body2.Data, { ...target3, listType: target3.listType });
      const raw2 = object(decoded.wire, "metadata");
      requireValue(typeof raw2.LayoutView === "string", "FormDisplayReadbackUnavailable", "LayoutView");
      const observed2 = object(JSON.parse(raw2.LayoutView), "LayoutView");
      const expected2 = object(fixed.request.candidate.input.definition.LayoutView, "LayoutView");
      requireValue(["add", "edit", "view"].every((key2) => observed2[key2] === expected2[key2]), "FormDisplayReadbackMismatch", "LayoutView");
      return { status: "ReadVerified", verification: "FormDisplayBindingsReadback", remoteWrite: false };
    }
    const proof = await this.confirmedForm(store, stepKey, attempt);
    const request = await store.restoreFixedRequest(this.identity, revision2, stepKey, attempt);
    requireValue(request.requestHash === proof.requestHash, "FormReadbackRequestMismatch", "request");
    const target2 = requireListTarget(request.candidate.input.target);
    const call = { toolName: "appbuilder_list_object_get", arguments: {
      applicationId: target2.applicationId,
      listId: target2.listId,
      kind: "Form",
      objectId: target2.objectId
    } };
    if (response2 === void 0)
      return { status: "NeedsReads", call, proof, remoteWrite: false };
    const body = object(parseMcpBody(response2), "formReadback");
    requireValue(body.Status === 0, "FormReadbackUnavailable", "formReadback");
    const observed = decodeFormUpdateLayout(object(body.Data, "formReadback.Data").Layout, target2).definition;
    const expected = request.candidate.input.definition;
    requireValue(observed.Title === expected.Title && same23(observed.LayoutView, expected.LayoutView), "FormReadbackContentMismatch", "Title/Resource");
    return { status: "ReadVerified", verification: "FormTitleAndResourceReadback", proof, remoteWrite: false };
  }
};

// dist/runtime/notification-baseline-read.js
import { join as join8 } from "node:path";
import { randomUUID as randomUUID7 } from "node:crypto";
var NotificationBaselineReader = class {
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
    requireValue(same23(run.identity, this.identity) && step?.definition.objectKind === "Notification" && step.definition.operation === "Create" && current?.attempt === create.attempt && current.state === "Succeeded" && r?.status === "Succeeded" && r.actualStatus === 0 && r.receipt?.kind === "McpList" && r.receipt.Kind === "Notification" && r.receipt.ListId === create.listId && same23(r.receipt.ObjectIds, [create.notificationId]) && current.fileAction?.actionRef === create.actionRef && current.prepared?.request?.requestHash === create.requestHash, "NotificationNotReceiptConfirmed", "create");
    requireValue(acceptLate || !run.cancelled, "RunCancelled", "identity");
    return requireListTarget(step.definition.target);
  }
  async locked(work) {
    const root = await privateDirectory(this.directory), writer = new LocalWriter(root);
    return writer.withWriter(() => work(join8(root, "baseline-read.json")));
  }
  async prepare(create, target2, source2) {
    const parentTarget = await this.guard(create);
    requireValue(same23(target2, parentTarget), "NotificationBaselineIdentityMismatch", "target");
    requireValue(create.proof === "WriteAcknowledged" && create.listId === target2.listId && create.notificationId === target2.objectId && target2.listType === 1, "NotificationNotReceiptConfirmed", "create");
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
        stepKey: "read-t14-notification-baseline",
        actionRef: randomUUID7(),
        identity: this.identity,
        target: target2,
        create,
        source: source2,
        arguments: { applicationId: target2.applicationId, listId: target2.listId, kind: "Notification", objectId: create.notificationId }
      };
      const state2 = { action, phase: "Prepared", dispatched: false, actionHash: contentHash(asJson2(action)) };
      await atomicReplace(path2, JSON.stringify(state2), this.writeFault);
      return state2;
    });
  }
  validate(state2, create, target2) {
    requireValue(same23(state2.action.identity, this.identity) && same23(state2.action.create, create) && state2.action.stepKey === "read-t14-notification-baseline" && state2.action.kind === "Read" && state2.actionHash === contentHash(asJson2(state2.action)) && state2.action.arguments.kind === "Notification" && state2.action.arguments.objectId === create.notificationId && requireListTarget(state2.action.target).objectId === create.notificationId, "NotificationBaselineActionMismatch", "action");
    requireValue(same23(requireListTarget(state2.action.target), target2) && same23(state2.action.arguments, { applicationId: target2.applicationId, listId: target2.listId, kind: "Notification", objectId: target2.objectId }), "NotificationBaselineIdentityMismatch", "target");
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
      requireValue(same23(action, state2.action) && state2.dispatched && ["Submitting", "Unknown"].includes(state2.phase), "NotificationBaselineActionMismatch", "action");
      try {
        const body = object(parseMcpBody(response2), "response");
        requireValue(body.Status === 0, "NotificationBaselineUnavailable", "Status");
        const data3 = exact(body.Data, ["Notification"], ["Layout", "WorkflowBundle", "PublicForm"], "Data");
        requireValue(["Layout", "WorkflowBundle", "PublicForm"].every((k) => data3[k] === void 0 || data3[k] === null), "UnexpectedBaselineObject", "Data");
        const wire = object(data3.Notification, "Notification"), definition = decodeNotification(wire, requireListTarget(state2.action.target));
        state2.baseline = { wire, definition, responseHash: contentHash(asJson2(response2)) };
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
      requireValue(state2.phase === "Succeeded" && state2.dispatched && state2.baseline && same23(decodeNotification(state2.baseline.wire, requireListTarget(state2.action.target)), state2.baseline.definition), "IncompleteNotificationBaseline", "baseline");
      return { ...state2.baseline, action: state2.action, proof: "McpReadCompleteBaseline" };
    });
  }
};

// dist/runtime/notification-delivery.js
function notificationDelivery(reads, from) {
  const identities2 = [];
  for (const response3 of reads.recipients ?? []) {
    const body = object(parseMcpBody(response3), "recipient");
    requireValue(!response3.isError && body.Status === 0, "NotificationRecipientUnavailable", "recipient");
    for (const item of Array.isArray(body.Data) ? body.Data : [body.Data]) {
      const row = object(item, "recipient.Data");
      const type3 = row.Type ?? (row.AccountID ? 1 : void 0);
      requireValue((type3 === 1 || type3 === 2 || type3 === 3) && row.Deleted !== true && row.Status !== "Disabled", "NotificationRecipientUnavailable", "recipient.Data");
      identities2.push({ Id: int64(row.Id ?? row.AccountID), Name: text(row.Name, "Name"), Type: type3 });
    }
  }
  if (!from || from === "0")
    return { identities: identities2 };
  const response2 = reads.mailSetting;
  requireValue(response2 && !response2.isError, "notification_sender_unverified", "From");
  const result = parseMcpBody(response2);
  requireValue(matchesNotificationSender(result, from), "notification_sender_unverified", "From");
  return { identities: identities2, sender: int64(from) };
}

// dist/runtime/native-notification.js
var creationOptions = ["title", "subject", "content", "conditions", "triggerType", "changedFields", "ruleSettings", "receiver", "sendType", "from", "status"];
function notificationAuthorityFromPublication(release) {
  return currentCliResourceSource(release);
}
var contextPath2 = "defaults/datalist/notification/fixed-read.json";
function requireNotificationSaveSafety(_safety) {
}
var NativeNotificationAdapter = class _NativeNotificationAdapter {
  operation;
  identity;
  binding;
  listPlan;
  authoritySource;
  constructor(identity2, operation4, listPlan, authoritySource) {
    this.operation = operation4;
    checkIdentity(identity2);
    requireValue(isNativeHost(identity2.host) && matchesMcpEndpoint(identity2) && ["create", "update"].includes(operation4), "AdapterBindingMismatch", "identity");
    this.identity = deepFreeze(structuredClone(identity2));
    if (authoritySource) {
      exact(authoritySource, "ref" in authoritySource ? ["ref", "releaseDirectory", "profileRoot"] : ["lock", "releaseDirectory"], [], "notificationAuthority");
      text(authoritySource.releaseDirectory, "releaseDirectory");
      if ("ref" in authoritySource)
        requireValue(authoritySource.ref.agentType === "ListAgent", "NotificationSaveAuthorityMismatch", "agentType");
      this.authoritySource = deepFreeze(structuredClone(authoritySource));
    }
    if (listPlan) {
      requireValue(operation4 === "create" && identity2.planHash === basicListPlanHash(listPlan), "ListPlanBindingMismatch", "listPlan");
      this.listPlan = deepFreeze(structuredClone(listPlan));
    }
    this.binding = deepFreeze({
      host: identity2.host,
      environment: identity2.environment,
      objectId: "list.notification",
      operation: operation4,
      toolName: "appbuilder_list_object_write",
      contractHash: sha256(native_notification_generated_default.tools.appbuilder_list_object_write.declarationHash),
      adapterBinding: native_notification_generated_default.adapterBinding
    });
  }
  capabilities() {
    return {
      nativeHostHandoff: true,
      automaticReadback: false,
      automaticReplay: false,
      rollback: false,
      statusDomain: "Notification.Status",
      strictSaveReceipt: true,
      enabledProven: false,
      sentProven: false,
      deliveryProven: false,
      actualSaveSemantics: native_notification_generated_default.saveSemantics
    };
  }
  verifyReads(reads, target2) {
    exact(reads, ["contract", "metadata", "principal"], ["recipients", "mailSetting"], "reads");
    requireListOperation(parseMcpBody(reads.contract), "Notification", this.operation === "create" ? "Create" : "Update");
    const metadata2 = object(parseMcpBody(reads.metadata), "metadata");
    requireValue(metadata2.Status === 0, "MetadataUnavailable", "Status");
    const decoded = decodeUatMetadataReadV2(metadata2.Data, target2), raw2 = object(decoded.wire, "metadata");
    requireValue(!decoded.readOnly && target2.listType === 1, "ReadOnlyDefinition", "metadata");
    const index = object(raw2.ObjectIndex, "ObjectIndex");
    requireValue(Array.isArray(index.Items), "IncompleteObjectIndex", "Items");
    if (this.operation === "create")
      requireValue(!index.Items.some((v) => {
        const i = object(v, "item");
        return i.ObjectID === target2.objectId;
      }), "DedicatedNotificationAlreadyExists", "ObjectIndex");
    const response2 = object(parseMcpBody(reads.principal), "currentUser"), user = object(response2.Data, "user");
    requireValue(response2.Status === 0 && user.Status === "Enabled" && user.Deleted !== true, "UntrustedNotificationPrincipal", "principal");
    const principal = { Name: text(user.Name, "Name"), Type: 1, Id: int64(user.AccountID, "AccountID") };
    return { decoded, principal };
  }
  async bindReads(store, revision2, stepKey, attempt, reads, sources) {
    asJson2({ reads, sources });
    const fixed = deepFreeze(structuredClone({ reads, sources }));
    if (this.listPlan)
      await new ListCoordinator(store, this.identity, this.listPlan).childContext(revision2, stepKey, attempt);
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(step && step.definition.operation.toLowerCase() === this.operation, "UnknownStep", stepKey);
    this.verifyReads(fixed.reads, requireListTarget(step.definition.target));
    return store.bindNotificationReads(this.identity, revision2, stepKey, attempt, this.binding, fixed.sources);
  }
  async fields(source2) {
    if (source2 === void 0)
      return [];
    exact(source2, ["directory", "identity", "stepKey", "attempt", "references"], [], "fieldSource");
    requireValue(source2.identity.environment === this.identity.environment && source2.identity.endpoint === this.identity.endpoint && source2.identity.connectionIdentity === this.identity.connectionIdentity && Array.isArray(source2.references), "FieldSourceMismatch", "fieldSource");
    const store = await LocalStepStore.open({ directory: source2.directory }), adapter = new NativeFieldsAdapter(source2.identity), fields = [];
    for (const reference2 of source2.references) {
      const f = await adapter.confirmedField(store, source2.stepKey, source2.attempt, reference2);
      requireValue(f.runId === source2.identity.runId && f.actionRef.length > 0, "FieldSourceMismatch", "actionRef");
      fields.push(f);
    }
    return fields;
  }
  async context(store, revision2, stepKey, attempt, reads, sources, triggerType = 1) {
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), action = step && currentAttempt(step).readAction;
    requireValue(same23(run.identity, this.identity) && run.revision === revision2 && step && action && currentAttempt(step).attempt === attempt && sources.length === 1 && same23(action.snapshots, sources.map((s) => s.ref)), "ReadPreparationBindingMismatch", "reads");
    const verified = this.verifyReads(reads, requireListTarget(step.definition.target)), resources = [];
    const source2 = sources[0], snapshot = await restoreResourceSnapshot(source2.ref, { releaseDirectory: source2.releaseDirectory }, source2.profileRoot);
    const catalog = new LocalResourceCatalog({ releaseDirectory: source2.releaseDirectory, lock: snapshot.ref.release });
    const authority = await openCurrentResourceAuthority(catalog), { allowedScopes } = await snapshot.resolveInstruction();
    for (const path2 of ["schemas/datalist/notification/schema.json", notificationSamplePath(triggerType)]) {
      const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(path2, allowedScopes);
      resources.push({ relativePath, content, contentHash: contentHash2, kind: kind2 });
    }
    return { step, resources, ...verified, dateFields: notificationDateFields(verified.decoded.definitions.map(({ Definition }) => ({ InternalName: Definition.InternalName, Type: Definition.Type }))) };
  }
  async savePrepared(store, revision2, stepKey, attempt, sources, prepared2, context, baselineWire) {
    const content = JSON.stringify(context), resources = [
      ...prepared2.candidate.input.resources,
      { relativePath: contextPath2, content, contentHash: resourceDigest(content), kind: "Default" }
    ];
    let domain = { ...prepared2.candidate, input: { ...prepared2.candidate.input, resources } };
    if (domain.input.baseline)
      domain = { ...domain, baselineEvidence: { source: "McpRead", contentHash: contentHash(asJson2(domain.input.baseline)), complete: true } };
    const schema = this.operation === "create" ? native_notification_generated_default.createOperation.InputSchema : native_notification_generated_default.updateOperation.InputSchema;
    const args = encodeNotification(prepared2.definition, requireListTarget(domain.input.target), domain.input.operation, baselineWire);
    validateFormWire(args, schema);
    const request = fixRequest({
      candidate: domain,
      binding: this.binding,
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2(sources.map((s) => s.ref.snapshotHash))),
      validation: {
        candidateHash: contentHash(asJson2(domain)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: contentHash(asJson2(schema)),
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: domain.input.changedPaths
      }
    });
    const run = await store.prepareRequest(this.identity, revision2, stepKey, attempt, request, sources);
    return { run, prepared: prepared2, fixedRequest: request, proof: "HardValidatedFixedRequest" };
  }
  async prepare(store, revision2, stepKey, attempt, reads, sources, input2) {
    requireValue(this.operation === "create" && !this.listPlan, "AdapterBindingMismatch", "operation");
    exact(input2, ["conditionIds"], ["fieldSource", ...creationOptions], "input");
    const ctx = await this.context(store, revision2, stepKey, attempt, reads, sources, input2.triggerType), fields = await this.fields(input2.fieldSource);
    for (const f of fields) {
      const matches6 = ctx.decoded.definitions.filter((w) => w.Definition.FieldID === f.field.FieldID);
      requireValue(matches6.length === 1, "ConfirmedFieldMetadataMismatch", "Fields");
      const raw2 = object(matches6[0].Definition, "field");
      for (const k of ["FieldName", "InternalName", "Type", "FieldType", "DisplayName", "ListID", "IsSystem", "IsUnique", "Status"])
        requireValue(raw2[k] === f.field[k], "ConfirmedFieldMetadataMismatch", k);
      requireValue(typeof raw2.Rules === "string" && same23(JSON.parse(raw2.Rules), f.field.Rules), "ConfirmedFieldMetadataMismatch", "Rules");
    }
    const { fieldSource: _source, ...creation2 } = input2;
    const domainInput = { ...creation2, target: requireListTarget(ctx.step.definition.target), fields, principal: ctx.principal, resources: ctx.resources };
    const delivery = { ...notificationDelivery(reads, input2.from), fields: formValidationFields(ctx.decoded) };
    const prepared2 = prepareNotification(domainInput, ctx.dateFields, delivery);
    this.checkCreateTitle(ctx.decoded.wire, prepared2.definition.Title);
    return this.savePrepared(store, revision2, stepKey, attempt, sources, prepared2, { input: input2, fields, principal: ctx.principal, delivery, dateFields: ctx.dateFields });
  }
  /** Same validated domain, using this List's retained field receipts instead of historical T14 IDs. */
  async prepareList(store, revision2, stepKey, attempt, reads, sources, input2) {
    requireValue(this.listPlan, "ListPlanRequired", "notification");
    asJson2({ reads, sources, input: input2 });
    const fixed = deepFreeze(structuredClone({ reads, sources, input: input2 }));
    exact(fixed.input, ["conditionIds"], creationOptions, "input");
    const coordinator = new ListCoordinator(store, this.identity, this.listPlan), child3 = await coordinator.childContext(revision2, stepKey, attempt);
    requireValue(child3.objectKind === "Notification" && child3.operation === "Create", "ListChildOutsideScope", stepKey);
    const ctx = await this.context(store, revision2, stepKey, attempt, fixed.reads, fixed.sources, fixed.input.triggerType), scope2 = await coordinator.notificationScope();
    const delivery = { ...notificationDelivery(fixed.reads, fixed.input.from), fields: formValidationFields(ctx.decoded) };
    const prepared2 = prepareNotification({
      ...fixed.input,
      target: child3.target,
      fields: child3.fields.fields,
      principal: ctx.principal,
      resources: ctx.resources,
      scope: { ...scope2, title: fixed.input.title ?? scope2.title }
    }, ctx.dateFields, delivery);
    this.checkCreateTitle(ctx.decoded.wire, prepared2.definition.Title);
    return this.savePrepared(store, revision2, stepKey, attempt, fixed.sources, prepared2, { input: fixed.input, delivery, fields: child3.fields.fields, scope: { ...scope2, title: prepared2.definition.Title }, principal: ctx.principal, dateFields: ctx.dateFields, listPlanHash: basicListPlanHash(this.listPlan) });
  }
  checkCreateTitle(wire, title) {
    const index = object(object(wire, "metadata").ObjectIndex, "ObjectIndex");
    requireValue(!index.Items.some((raw2) => {
      const item = object(raw2, "item");
      return item.Kind === "Notification" && String(item.Title).trim().toLowerCase() === title.trim().toLowerCase();
    }), "DedicatedNotificationAlreadyExists", "title");
  }
  async prepareUpdate(store, revision2, stepKey, attempt, reads, sources, createStepKey, createAttempt, baselineDirectory) {
    requireValue(this.operation === "update", "AdapterBindingMismatch", "operation");
    const ctx = await this.context(store, revision2, stepKey, attempt, reads, sources);
    requireValue(ctx.step.definition.dependencyStepKeys.includes(createStepKey), "MissingNotificationDependency", "step");
    const create = new _NativeNotificationAdapter(this.identity, "create"), confirmed2 = await create.confirmedNotification(store, createStepKey, createAttempt);
    const prior = await create.fixed(store, createStepKey, createAttempt), fields = prior.context.fields;
    requireValue(same23(ctx.principal, prior.context.principal) && confirmed2.notificationId === requireListTarget(ctx.step.definition.target).objectId, "NotificationBaselineIdentityMismatch", "principal/ID");
    const baseline = await new NotificationBaselineReader(baselineDirectory, this.identity, store).confirmed(confirmed2);
    requireValue(same23(baseline.action.source.ref, sources[0].ref), "SnapshotBindingMismatch", "baseline");
    const prepared2 = prepareNotificationUpdate(requireListTarget(ctx.step.definition.target), baseline.definition, fields, ctx.principal, ctx.resources, void 0, ctx.dateFields);
    return this.savePrepared(store, revision2, stepKey, attempt, sources, prepared2, {
      createStepKey,
      createAttempt,
      baselineDirectory,
      baselineWire: baseline.wire,
      fields,
      principal: ctx.principal
    }, baseline.wire);
  }
  async fixed(store, stepKey, attempt) {
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey), current = step && currentAttempt(step), request = current?.prepared?.request;
    requireValue(same23(run.identity, this.identity) && step && current?.attempt === attempt && request && same23(request.binding, this.binding) && request.candidate.input.objectKind === "Notification", "MissingFixedRequest", "request");
    const contexts = request.candidate.input.resources.filter((r) => r.relativePath === contextPath2);
    requireValue(contexts.length === 1, "ReadPreparationBindingMismatch", "context");
    const context = object(JSON.parse(contexts[0].content), "context");
    if (this.listPlan) {
      requireValue(context.listPlanHash === basicListPlanHash(this.listPlan), "ListPlanBindingMismatch", "context");
      const coordinator = new ListCoordinator(store, this.identity, this.listPlan), child3 = await coordinator.childContext(run.revision, stepKey, attempt, "Restore");
      const input2 = context.input, originalScope = await coordinator.notificationScope(), scope2 = { ...originalScope, title: input2.title ?? originalScope.title };
      requireValue(same23(child3.fields.fields, context.fields) && same23(scope2, context.scope), "FieldSourceMismatch", "fields");
      const resources = request.candidate.input.resources.filter((r) => r.relativePath !== contextPath2);
      const expected2 = prepareNotification({
        ...input2,
        target: child3.target,
        fields: child3.fields.fields,
        principal: context.principal,
        resources,
        scope: scope2
      }, context.dateFields, context.delivery);
      requireValue(same23(expected2.definition, request.candidate.input.definition), "CodecCandidateMismatch", "definition");
    } else if (this.operation === "create")
      requireValue(same23(await this.fields(context.input.fieldSource), context.fields), "FieldSourceMismatch", "fields");
    else {
      requireValue(step.definition.dependencyStepKeys.includes(String(context.createStepKey)), "MissingNotificationDependency", "step");
      const confirmed2 = await new _NativeNotificationAdapter(this.identity, "create").confirmedNotification(store, String(context.createStepKey), Number(context.createAttempt));
      const baseline = await new NotificationBaselineReader(String(context.baselineDirectory), this.identity, store).confirmed(confirmed2);
      requireValue(same23(baseline.wire, context.baselineWire) && same23(baseline.definition, request.candidate.input.baseline) && same23(baseline.action.source.ref, current.readAction.snapshots[0]), "UntrustedNotificationBaseline", "baseline");
    }
    const expected = encodeNotification(request.candidate.input.definition, requireListTarget(step.definition.target), request.candidate.input.operation, context.baselineWire);
    requireValue(same23(expected, request.arguments), "CodecCandidateMismatch", "arguments");
    return { run, step, current, request, context };
  }
  async restorePrepared(store, revision2, stepKey, attempt) {
    const fixed = await this.fixed(store, stepKey, attempt);
    requireValue(fixed.run.revision === revision2, "RevisionConflict", "revision");
    return deepFreeze(structuredClone(fixed.request));
  }
  async verifyAuthority() {
    const source2 = this.authoritySource;
    if (!source2)
      return;
    const lock = "ref" in source2 ? source2.ref.release : source2.lock;
    await new LocalResourceCatalog({ releaseDirectory: source2.releaseDirectory, lock }).verifyRelease();
  }
  async submitHandoff(store, revision2, stepKey, attempt) {
    await this.verifyAuthority();
    await this.fixed(store, stepKey, attempt);
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", this.binding, connectionOf(this.identity));
  }
  async dispatchGate(store, revision2, action) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding) && action.kind === "Submit", "FileActionMismatch", "action");
    await this.verifyAuthority();
    await this.fixed(store, action.stepKey, action.attempt);
    const claim = await store.claimNativeDispatch(this.identity, revision2, action);
    return { ...claim, call: { action, toolName: this.binding.toolName, registeredToolName: registeredTool("appbuilder_list_object_write"), arguments: claim.request.arguments } };
  }
  async acceptResponse(store, revision2, action, response2) {
    requireValue(same23(action.identity, this.identity) && same23(action.binding, this.binding) && action.kind === "Submit", "FileActionMismatch", "action");
    await this.fixed(store, action.stepKey, action.attempt);
    let result, body;
    try {
      body = parseMcpBody({ ...response2, isError: false });
      result = decodeStatusReceipt(body, { ListId: requireListTarget(action.target).listId, Kind: "Notification", ObjectIds: [requireListTarget(action.target).objectId] }, response2.isError === true);
    } catch {
      result = interruptedSubmission("Transport", "InvalidMcpContent");
    }
    if (result.status !== "Succeeded")
      try {
        const raw2 = { ...object(object(body, "response").Receipt, "Receipt"), kind: "McpList" };
        validateReceipt(raw2);
        const receipt = raw2;
        if (receipt.ListId === requireListTarget(action.target).listId && receipt.Kind === "Notification" && same23(receipt.ObjectIds, [requireListTarget(action.target).objectId]))
          result = validateResult({ ...result, partialReceipts: [...result.partialReceipts, receipt] });
      } catch {
      }
    if (response2.serverRequestId)
      result = validateResult({ ...result, serverRequestId: response2.serverRequestId });
    const accepted = await store.acceptReceipt(this.identity, revision2, { action, outcome: { result } });
    return { ...accepted, callSucceeded: result.actualStatus === 0 && response2.isError !== true };
  }
  async confirmedNotification(store, stepKey, attempt) {
    const { step, current, request } = await this.fixed(store, stepKey, attempt), r = current.result;
    requireValue(current.state === "Succeeded" && r?.status === "Succeeded" && r.actualStatus === 0 && r.receipt?.kind === "McpList" && r.receipt.Kind === "Notification" && r.receipt.ListId === requireListTarget(step.definition.target).listId && same23(r.receipt.ObjectIds, [requireListTarget(step.definition.target).objectId]), "NotificationNotReceiptConfirmed", "result");
    return deepFreeze({
      notificationId: int64(r.receipt.ObjectIds[0]),
      listId: r.receipt.ListId,
      actionRef: current.fileAction.actionRef,
      stepKey,
      attempt,
      requestHash: request.requestHash,
      proof: "WriteAcknowledged"
    });
  }
};

// dist/runtime/workflow-draft-normalization.js
function paragraphDocument(html) {
  const wrapped = html.startsWith("<p>") && html.endsWith("</p>");
  const paragraphs = wrapped ? html.slice(3, -4).split("</p><p>") : [html];
  const content = [];
  for (const paragraph of paragraphs) {
    const children = [];
    for (const [index, line] of paragraph.split(/<br\s*\/?>/iu).entries()) {
      if (index)
        children.push({ type: "lineBreak" });
      const segments = parseStandaloneWorkflowFlowHtml(line);
      if (!segments)
        return void 0;
      for (const segment of segments) {
        if (!segment || typeof segment !== "object" || Array.isArray(segment))
          return void 0;
        if (segment.type === "text")
          children.push(segment);
        else
          children.push({ type: segment.type ? "reference" : "constant", value: segment });
      }
    }
    content.push({ type: "paragraph", children });
  }
  return { type: "document", content };
}
function normalizeApprovalDraft(nodes, resources, submitted = []) {
  requireValue(Array.isArray(submitted), "WorkflowExpressionArtifactInvalid", "emailExpressions");
  const childshapes = structuredClone(nodes), emailExpressions = [...submitted];
  const contracts = new WorkflowNodeContracts(resources);
  normalizeWorkflowAgentInputs(childshapes, resources);
  for (const node of workflowGraphElements(childshapes)) {
    let normalizeBody = function(owner, key2, path2) {
      const html = owner[key2];
      if (typeof html !== "string" || !html.trim() || submitted.some((item) => item?.nodeId === node.id && item.path === path2))
        return;
      const segments = paragraphDocument(html);
      if (!segments)
        return;
      owner[key2] = serializeWorkflowExpression(segments, "email");
      emailExpressions.push({ nodeId: node.id, path: path2, segments });
    };
    const properties3 = node.properties, contract4 = contracts.get(node.stencil.id).properties;
    if (contract4.from && contract4.html?.emailExpressionPaths.length) {
      const sender = properties3.from;
      if (sender === 0 || sender === "0")
        properties3.from = "";
      else if (typeof sender === "number" && Number.isSafeInteger(sender) && sender > 0)
        properties3.from = String(sender);
    }
    if (contract4.html?.emailExpressionPaths.includes("html"))
      normalizeBody(properties3, "html", "html");
    if (contract4.notifyrules?.emailExpressionPaths.includes("notifyrules[].content") && Array.isArray(properties3.notifyrules)) {
      for (const [index, rule2] of properties3.notifyrules.entries()) {
        if (rule2 && typeof rule2 === "object" && !Array.isArray(rule2) && rule2.actiontype === "1")
          normalizeBody(rule2, "content", `notifyrules[${index}].content`);
      }
    }
  }
  return { childshapes, emailExpressions };
}

// dist/runtime/standalone-workflow-layout.js
import { randomBytes, randomUUID as randomUUID8 } from "node:crypto";

// dist/runtime/native-child-errors.js
var nativeExecutionStateError = (message2) => {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
};
var nativeChildConfigurationError = (message2) => {
  throw new NativeChildRuntimeError("AIBuilderConfigurationException", message2, "AI_CONFIGURATION_INVALID");
};
var nativeChildValidationError = (message2) => {
  throw new NativeChildRuntimeError("AIBuilderValidationException", message2, "AI_INVALID_REQUEST");
};
function nativeChildNotNull(value, name) {
  if (value == null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
}
function nativeChildRequired(value, name) {
  if (value == null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  if (isBuilderWhitespace(value))
    throw new NativeChildRuntimeError("ArgumentException", `The value cannot be an empty string or composed entirely of whitespace. (Parameter '${name}')`, null, name);
}
function nativeChildArgument(message2, name) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (name === void 0 ? "" : ` (Parameter '${name}')`), null, name ?? null);
}

// dist/runtime/native-context-scope.js
function createNativeContextFrame(kind2, objectKey, data3) {
  if (kind2 == null || isBuilderWhitespace(kind2))
    nativeChildArgument("Context Frame kind is required.", "kind");
  return { Kind: trimBuilderWhitespace(kind2), ObjectKey: objectKey == null || isBuilderWhitespace(objectKey) ? null : trimBuilderWhitespace(objectKey), Data: data3 === void 0 ? null : new NativeJsonElement(serializeNativeJson(data3.value, data3.type, "context"), { maxDepth: 224 }) };
}
var nativeContextFrameData = (frame2, type3) => frame2.Data === null ? null : deserializeNativeJson(frame2.Data.getRawText(), type3, "context");
function appendNativeContextFrame(scope2, frame2) {
  nativeChildNotNull(frame2, "frame");
  return { ...scope2, Frames: [...scope2.Frames, frame2] };
}
function appendNativeContextFrames(scope2, frames3) {
  nativeChildNotNull(frames3, "frames");
  for (const frame2 of frames3) {
    nativeChildNotNull(frame2, "frame");
    scope2 = appendNativeContextFrame(scope2, { ...frame2, Data: frame2.Data?.clone() ?? null });
  }
  return scope2;
}
function replaceOrAppendNativeContextFrame(scope2, frame2) {
  nativeChildNotNull(frame2, "frame");
  const clone = { ...frame2, Data: frame2.Data?.clone() ?? null };
  return { ...scope2, Frames: [...scope2.Frames.filter((existing) => existing.Kind !== clone.Kind), clone] };
}
var nativeContextExecution = (task) => ({ TenantId: task.TenantId, PlanId: task.PlanId, RunId: task.RunId, ParentRunId: task.ParentRunId, RunAsUserId: task.RunAsUserId });
var NativeChildContextRegistryRuntime = class {
  #registrations = /* @__PURE__ */ new Map();
  constructor(registrations) {
    nativeChildNotNull(registrations, "registrations");
    for (const registration2 of registrations) {
      nativeChildNotNull(registration2, "registration");
      if (this.#registrations.has(registration2.AgentType))
        nativeChildConfigurationError(`Agent Context registration '${registration2.AgentType}' is duplicated.`);
      this.#registrations.set(registration2.AgentType, registration2);
    }
  }
  CreateChild(task, parentContext, planDetails = null, taskKey = null, targetKey2 = null, additionalContextFrames = null, initialDefinition = null) {
    nativeChildNotNull(task, "task");
    nativeChildNotNull(parentContext, "parentContext");
    if (task.ParentRunId !== parentContext.Execution.RunId)
      nativeExecutionStateError(`Child task '${task.RunId}' does not reference parent Context run '${parentContext.Execution.RunId}'.`);
    const registration2 = this.GetRegistration(task.AgentType);
    return registration2.CreateChild({ Task: task, ParentContext: parentContext, PlanDetails: planDetails, TaskKey: taskKey, TargetObjectKey: targetKey2, InitialDefinition: initialDefinition?.clone() ?? null, AdditionalContextFrames: additionalContextFrames === null ? [] : [...additionalContextFrames] }, nativeContextExecution(task));
  }
  GetRegistration(agentType) {
    nativeChildNotNull(agentType, "key");
    return this.#registrations.get(agentType) ?? nativeChildConfigurationError(`AI Agent '${agentType}' does not have a registered Context type.`);
  }
};
var NativeChildContextRegistrationRuntime = class {
  contextFactory;
  stateFactory;
  stateType;
  childRequirementsFactory;
  restoredChildRequirementsFactory;
  AgentType;
  constructor(agentType, contextFactory, stateFactory, stateType6, childRequirementsFactory = null, restoredChildRequirementsFactory = null) {
    this.contextFactory = contextFactory;
    this.stateFactory = stateFactory;
    this.stateType = stateType6;
    this.childRequirementsFactory = childRequirementsFactory;
    this.restoredChildRequirementsFactory = restoredChildRequirementsFactory;
    if (agentType == null || isBuilderWhitespace(agentType))
      nativeChildArgument("AgentType is required.", "agentType");
    this.AgentType = agentType;
  }
  CreateChild(creation2, execution) {
    if (this.childRequirementsFactory === null)
      nativeExecutionStateError(`Agent '${this.AgentType}' cannot be created as a child Agent.`);
    let state2 = this.stateFactory();
    if (creation2.InitialDefinition !== null) {
      const definition = creation2.InitialDefinition.clone(), updated = state2.WithInitialDefinition ? state2.WithInitialDefinition(definition) : state2.WithDefinition(definition);
      if (!this.stateType.is(updated))
        nativeChildConfigurationError(`Agent State '${this.stateType.name}' returned an incompatible State type from WithDefinition.`);
      state2 = updated;
    }
    const requirements2 = this.restoredChildRequirementsFactory === null ? this.childRequirementsFactory(creation2) : this.restoredChildRequirementsFactory(creation2, state2);
    return this.contextFactory(execution, requirements2, state2);
  }
};
var NativeAgentContextRegistryRuntime = class _NativeAgentContextRegistryRuntime extends NativeChildContextRegistryRuntime {
  static CreateWithBuiltIns(additionalRegistrations, createBuiltIns) {
    nativeChildNotNull(additionalRegistrations, "additionalRegistrations");
    const builtIns = createBuiltIns();
    return new _NativeAgentContextRegistryRuntime((function* () {
      yield* builtIns;
      yield* additionalRegistrations;
    })());
  }
  GetArtifactSource(agentType) {
    return this.GetRegistration(agentType).ArtifactSource;
  }
  Create(task, requirements2, initialDefinition = null) {
    nativeChildNotNull(task, "task");
    if (arguments.length === 1) {
      if (task.ParentRunId !== null)
        nativeExecutionStateError(`Child Agent Context for run '${task.RunId}' must be created with CreateChild and explicit requirements.`);
      return this.GetRegistration(task.AgentType).CreateRoot(task, nativeContextExecution(task));
    }
    nativeChildNotNull(requirements2, "requirements");
    return this.GetRegistration(task.AgentType).Create(task, nativeContextExecution(task), requirements2, initialDefinition?.clone() ?? null);
  }
  Deserialize(task, record4) {
    nativeChildNotNull(task, "task");
    nativeChildNotNull(record4, "record");
    if (task.TenantId !== record4.TenantId || task.RunId !== record4.RunId || task.AgentType !== record4.AgentType)
      nativeExecutionStateError(`Agent Context for run '${task.RunId}' does not match its task identity.`);
    const context = this.GetRegistration(task.AgentType).Deserialize(task, nativeContextExecution(task), record4.RequirementsData, record4.StateData);
    if (record4.SchemaVersion !== context.SchemaVersion)
      nativeExecutionStateError(`Agent Context schema version '${record4.SchemaVersion}' for run '${task.RunId}' is not supported.`);
    if (!(context instanceof NativeAgentContextBaseRuntime))
      nativeChildConfigurationError(`Agent Context registration '${task.AgentType}' returned an unsupported Context implementation.`);
    const mutable = context;
    mutable.Plan = record4.PlanData === null || isBuilderWhitespace(record4.PlanData) ? null : new NativeJsonElement(record4.PlanData, { maxDepth: 64 }).clone();
    mutable.Version = record4.Version;
    return mutable;
  }
  ProjectPlanState(context, plan2) {
    nativeChildNotNull(context, "context");
    return this.GetRegistration(context.AgentType).ProjectPlanState(context, plan2);
  }
  static Serialize(context, serializer) {
    nativeChildNotNull(context, "context");
    return {
      TenantId: context.Execution.TenantId,
      PlanId: context.Execution.PlanId,
      RunId: context.Execution.RunId,
      AgentType: context.AgentType,
      SchemaVersion: context.SchemaVersion,
      RequirementsData: serializer.serializeRequirements(context),
      PlanData: context.Plan === null ? null : context.Plan.write("storage", { maxDepth: 224 }),
      StateData: serializer.serializeState(context),
      Version: context.Version
    };
  }
};
var NativeAgentContextRegistrationRuntime = class _NativeAgentContextRegistrationRuntime extends NativeChildContextRegistrationRuntime {
  options;
  /** Original nongeneric Create<TRequirements,TState>, with the actual new() constructor supplied in code. */
  static Create(agentType, contextFactory, stateConstructor, options) {
    return new _NativeAgentContextRegistrationRuntime(agentType, contextFactory, () => new stateConstructor(), options);
  }
  ArtifactSource;
  constructor(agentType, contextFactory, stateFactory, options) {
    super(agentType, contextFactory, stateFactory, options.stateType, options.childRequirementsFactory ?? null, options.restoredChildRequirementsFactory ?? null);
    this.options = options;
    this.ArtifactSource = options.artifactSource ?? NativeAgentArtifactSource.ModelResponse;
  }
  CreateRoot(task, execution) {
    const factory = this.options.rootRequirementsFactory ?? nativeExecutionStateError(`Agent '${this.AgentType}' requires explicit Context requirements.`);
    const requirements2 = factory(task);
    return this.contextFactory(execution, requirements2, this.stateFactory());
  }
  Create(_task, execution, requirements2, initialDefinition = null) {
    if (!this.options.requirementsType.is(requirements2)) {
      if (requirements2 == null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      nativeExecutionStateError(`Agent '${this.AgentType}' requires Context requirements '${this.options.requirementsType.name}', but received '${this.options.getRuntimeTypeName(requirements2)}'.`);
    }
    let state2 = this.stateFactory();
    if (initialDefinition !== null) {
      const definition = initialDefinition.clone(), updated = state2.WithInitialDefinition ? state2.WithInitialDefinition(definition) : state2.WithDefinition(definition);
      if (!this.stateType.is(updated))
        nativeChildConfigurationError(`Agent State '${this.stateType.name}' returned an incompatible State type from WithDefinition.`);
      state2 = updated;
    }
    return this.contextFactory(execution, requirements2, state2);
  }
  Deserialize(_task, execution, requirementsData, stateData) {
    const requirements2 = this.options.requirementsType.deserialize(requirementsData) ?? nativeExecutionStateError(`Agent Context data for '${this.options.requirementsType.name}' is invalid.`);
    const state2 = this.options.stateType.deserialize(stateData) ?? nativeExecutionStateError(`Agent Context data for '${this.options.stateType.name}' is invalid.`);
    return this.contextFactory(execution, requirements2, state2);
  }
  ProjectPlanState(context, plan2) {
    if (!this.options.stateContextIs(context))
      nativeExecutionStateError(`Agent Context '${this.AgentType}' does not expose StateModel '${this.options.stateType.name}'.`);
    const state2 = context.StateObject;
    return this.options.planStateProjector == null ? state2 : this.options.planStateProjector(state2, plan2);
  }
};
var NativeAgentContextBaseRuntime = class {
  InstructionSerializer;
  SerializerHashContext;
  get SchemaVersion() {
    return "1.0";
  }
  Plan = null;
  Version = 0n;
  Execution;
  get ModelStateObject() {
    return this.StateObject;
  }
  constructor(execution, InstructionSerializer, SerializerHashContext) {
    this.InstructionSerializer = InstructionSerializer;
    this.SerializerHashContext = SerializerHashContext;
    nativeChildNotNull(execution, "execution");
    this.Execution = execution;
  }
  BuildModelInstructions(resourceSnapshot) {
    return this.BuildModelInstructionsFor(resourceSnapshot, this.RequirementsObject);
  }
  /** Original protected object-requirements overload, separated because TypeScript overload visibility must be uniform. */
  BuildModelInstructionsFor(resourceSnapshot, requirementsObject) {
    nativeChildNotNull(resourceSnapshot, "resourceSnapshot");
    nativeChildNotNull(requirementsObject, "requirementsObject");
    const serializer = this.InstructionSerializer ?? nativeChildConfigurationError("The original CLR runtime-type Context serializer is required for these requirements.");
    const options = resolveNativeJsonSerializerPolicy("context");
    const requirementsNode = NativeJsonDomNode.fromElement(serializer.serializeRuntimeObject(requirementsObject), { propertyNameCaseInsensitive: options.propertyNameCaseInsensitive }, this.SerializerHashContext);
    if (requirementsNode instanceof NativeJsonDomObject) {
      const scoped = serializer.scopedRequirements(requirementsObject);
      if (scoped !== null) {
        requirementsNode.remove("ContextScope");
        if (scoped.ContextScope.Frames.length > 0)
          return "Inherited Agent context scope (immutable trusted data):\n" + serializeNativeJson(scoped.ContextScope.Frames, nativeContextFramesJsonType, "context");
      }
    }
    return "";
  }
};
var NativeAgentContextRuntime = class extends NativeAgentContextBaseRuntime {
  RequirementsType;
  StateType;
  Requirements;
  State;
  constructor(execution, requirements2, state2, RequirementsType, StateType, hashContext, instructionSerializer) {
    super(execution, instructionSerializer ?? {
      serializeRuntimeObject(value) {
        if (!RequirementsType.is(value))
          return nativeChildConfigurationError("The original CLR runtime-type Context serializer is required for these requirements.");
        return new NativeJsonElement(RequirementsType.serialize(value), { maxDepth: 224 });
      },
      scopedRequirements(value) {
        if (!RequirementsType.is(value))
          return nativeChildConfigurationError("The original CLR Context requirements interface metadata is required for this value.");
        return RequirementsType.scopedRequirements?.(value) ?? null;
      }
    }, hashContext);
    this.RequirementsType = RequirementsType;
    this.StateType = StateType;
    nativeChildNotNull(requirements2, "requirements");
    this.Requirements = requirements2;
    nativeChildNotNull(state2, "state");
    this.State = state2;
  }
  get RequirementsObject() {
    return this.Requirements;
  }
  get StateObject() {
    return this.State;
  }
};

// dist/runtime/native-workflow-scope.js
function nullReference() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function sequence(values) {
  if (values === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return values;
}
function nodeName(properties3) {
  if (properties3.valueKind !== "Object")
    return null;
  for (const name of ["displayname", "name"]) {
    const value = properties3.tryGetProperty(name);
    if (value?.valueKind === "String") {
      const content = value.getString();
      if (content !== null && !isBuilderWhitespace(content))
        return content;
    }
  }
  return null;
}
function endpoint(shape, name) {
  const value = shape.tryGetProperty(name);
  if (value?.valueKind !== "Object")
    return null;
  for (const key2 of ["id", "resourceid", "resourceId"]) {
    const field = value.tryGetProperty(key2);
    if (field?.valueKind === "String" && !isBuilderWhitespace(field.getString() ?? ""))
      return field.getString();
  }
  return null;
}
function withNativeWorkflowConnectionEndpoints(node, shape) {
  if (node === null)
    nullReference();
  return node.Type === "SequenceFlow" ? { ...node, SourceNodeId: endpoint(shape, "source"), TargetNodeId: endpoint(shape, "target") } : node;
}
function createNativeWorkflowScopeProducer(ports) {
  const fromDefinition = (definition) => {
    if (definition === null || definition.DefinitionJson === null)
      nullReference();
    const body = definition.DefinitionJson, variables = body.Variables;
    const pages = sequence(body.PageUrls).map((value2) => {
      const page = ports.FormDefinitionType.deserialize(value2.getRawText());
      if (page === null)
        throw new NativeChildRuntimeError("JsonException", "Workflow Form definition is empty.");
      return { Id: page.Id, Type: page.Type, Name: page.Name, Title: page.Title, PageType: page.PageType };
    });
    const nodes = sequence(body.Nodes).map((shape) => {
      const node = ports.NodeDefinitionType.deserialize(shape.getRawText());
      if (node === null)
        throw new NativeChildRuntimeError("JsonException", "Workflow node definition is empty.");
      if (node.Stencil === null)
        nullReference();
      const id3 = node.Id, type3 = node.Stencil.Id, name = nodeName(node.Properties);
      return withNativeWorkflowConnectionEndpoints({ Id: id3, Type: type3, Name: name, SourceNodeId: null, TargetNodeId: null }, shape);
    });
    const value = {
      Key: definition.Key,
      Name: definition.Name,
      Description: definition.Description,
      WorkflowType: definition.WorkflowType,
      Variables: variables,
      Id: definition.Id,
      Pages: pages,
      Nodes: nodes
    };
    return createNativeContextFrame("workflow", definition.Key, nativeFormulaWorkflowFrameValue(value));
  };
  const root = (requirements2) => {
    if (requirements2 === null || requirements2.Workflow === null)
      nullReference();
    const workflow = requirements2.Workflow;
    const value = {
      Key: workflow.Key,
      Name: workflow.Name,
      Description: workflow.Description,
      WorkflowType: workflow.WorkflowType,
      Variables: requirements2.Variables,
      Id: workflow.Id,
      Pages: [],
      Nodes: []
    };
    return appendNativeContextFrame(emptyNativeContextScope, createNativeContextFrame("workflow", workflow.Key, nativeFormulaWorkflowFrameValue(value)));
  };
  return {
    CreateWorkflowFrame: fromDefinition,
    CreateRootWorkflowScope: root,
    InheritWorkflowScope(creation2) {
      const parent = creation2.ParentContext;
      if (ports.DesignerContextType.is(parent))
        return ports.GetDesignerCurrentScope(parent);
      const requirements2 = ports.ScopedRequirements(parent.RequirementsObject);
      let scope2 = requirements2 === null ? emptyNativeContextScope : requirements2.ContextScope;
      if (ports.WorkflowContextType.is(parent)) {
        const definition = ports.GetWorkflowDefinition(parent) ?? nativeExecutionStateError("Workflow definition must be initialized by workflow_initialize before a child Agent is delegated.");
        const frame2 = fromDefinition(definition);
        if (scope2 === null)
          nullReference();
        const current = sequence(scope2.Frames), index = current.findIndex((item) => item === null ? nullReference() : item.Kind === "workflow");
        if (index < 0)
          scope2 = appendNativeContextFrame(scope2, frame2);
        else {
          const frames3 = [...current];
          frames3[index] = frame2;
          scope2 = { ...scope2, Frames: frames3 };
        }
      } else {
        if (scope2 === null)
          throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'scope')", null, "scope");
        const frame2 = sequence(scope2.Frames).find((item) => item === null ? nullReference() : item.Kind === "workflow");
        if (frame2 === void 0 || readNativeFormulaWorkflowFrame(frame2) === null)
          nativeExecutionStateError("Workflow Context Scope must contain a typed workflow Frame.");
      }
      return scope2;
    }
  };
}

// dist/runtime/native-workflow-definition-converter.js
function createNativeWorkflowDefinitionJsonConverterType(hashContext) {
  return {
    kind: "parse-value-converter",
    name: "Akmii.AIBuilder.Engine.Context.WorkflowDefinitionJson",
    valueType: "reference",
    handleNull: false,
    writerOperations: { serializeMembers: ["Variables", "PageUrls", "Nodes"], directMembers: ["WorkflowType", "Graphver"] },
    converter: {
      Read: (root, options) => readNativeWorkflowDefinitionJson(root, options, hashContext),
      Write: (value, options) => writeNativeWorkflowDefinitionJson(value, options)
    }
  };
}
function createNativeWorkflowDefinitionCodecWithConverter(hashContext) {
  return createNativeWorkflowDefinitionCodec(createNativeWorkflowDefinitionJsonConverterType(hashContext));
}

// dist/runtime/native-workflow-context.js
var ns = "Akmii.AIBuilder.Engine.Context.";
var string = { kind: "string" };
var requirementsJsonType = { kind: "object", name: ns + "WorkflowAgentRequirements", members: [
  { name: "IsDesignerDraft", type: { kind: "boolean" } },
  { name: "WorkflowIntent", type: { kind: "json-element", nullable: true } },
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] } }
] };
var NativeWorkflowAgentRequirements = class {
  IsDesignerDraft;
  WorkflowIntent;
  ContextScope;
  constructor(IsDesignerDraft = false, WorkflowIntent = null, ContextScope = emptyNativeContextScope) {
    this.IsDesignerDraft = IsDesignerDraft;
    this.WorkflowIntent = WorkflowIntent;
    this.ContextScope = ContextScope;
  }
};
var nativeWorkflowAgentRequirementsType = {
  name: "WorkflowAgentRequirements",
  is: (value) => value instanceof NativeWorkflowAgentRequirements,
  scopedRequirements: (value) => value,
  serialize: (value) => serializeNativeJson(value, requirementsJsonType, "context"),
  deserialize(json25) {
    const value = deserializeNativeJson(json25, requirementsJsonType, "context");
    return value === null ? null : new NativeWorkflowAgentRequirements(value.IsDesignerDraft, value.WorkflowIntent, value.ContextScope);
  }
};
var NativeWorkflowAgentState = class _NativeWorkflowAgentState {
  DefinitionCodec;
  WorkflowDefinition;
  AppliedChildArtifacts;
  FailedNodeGraphRequestHash;
  constructor(DefinitionCodec, values = {}) {
    this.DefinitionCodec = DefinitionCodec;
    this.WorkflowDefinition = values.WorkflowDefinition === void 0 ? null : values.WorkflowDefinition;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary(string) : values.AppliedChildArtifacts;
    this.FailedNodeGraphRequestHash = values.FailedNodeGraphRequestHash === void 0 ? null : values.FailedNodeGraphRequestHash;
  }
  /** Original explicit IAIAgentState.Definition. WorkflowDefinition retains the public typed State.Definition member. */
  get Definition() {
    return this.WorkflowDefinition === null ? null : new NativeJsonElement(this.DefinitionCodec.serialize(this.WorkflowDefinition), { maxDepth: 224 });
  }
  WithWorkflowDefinition(definition) {
    return new _NativeWorkflowAgentState(this.DefinitionCodec, { ...this, WorkflowDefinition: definition });
  }
  WithDefinition(definition) {
    const value = this.DefinitionCodec.deserialize(definition.getRawText()) ?? nativeExecutionStateError("Workflow definition must be a valid WorkflowDefinition object.");
    return this.WithWorkflowDefinition(value);
  }
  Initialize(requirements2) {
    if (requirements2 === null || requirements2.Workflow === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    const workflow = requirements2.Workflow;
    return this.WithWorkflowDefinition(new NativeWorkflowDefinitionValue({
      ExtensionData: null,
      Id: workflow.Id,
      Key: workflow.Key,
      Name: workflow.Name,
      Description: workflow.Description,
      Settings: null,
      NoRule: null,
      RequestTitle: null,
      DefinitionJson: { ExtensionData: null, Variables: requirements2.Variables, PageUrls: [], Nodes: [], WorkflowType: workflow.WorkflowType, Graphver: 2 }
    }));
  }
};
function createNativeWorkflowAgentStateType(codec) {
  const metadata2 = (definitionType) => ({ kind: "object", name: ns + "WorkflowAgentState", members: [
    { name: "Definition", type: definitionType },
    { name: "AppliedChildArtifacts", type: { kind: "dictionary", value: string, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" }, defaultValue: /* @__PURE__ */ new Map() },
    { name: "FailedNodeGraphRequestHash", type: string, ignore: "null" }
  ] });
  const read3 = metadata2(codec.ReadJsonType), write = metadata2(codec.WriteJsonType);
  return {
    name: "WorkflowAgentState",
    is: (value) => value instanceof NativeWorkflowAgentState,
    serialize: (value) => serializeNativeJson({
      Definition: value.WorkflowDefinition,
      AppliedChildArtifacts: value.AppliedChildArtifacts,
      FailedNodeGraphRequestHash: value.FailedNodeGraphRequestHash
    }, write, "context"),
    deserialize(json25) {
      const value = deserializeNativeJson(json25, read3, "context");
      return value === null ? null : new NativeWorkflowAgentState(codec, {
        WorkflowDefinition: value.Definition === null ? null : codec.Materialize(value.Definition),
        AppliedChildArtifacts: value.AppliedChildArtifacts,
        FailedNodeGraphRequestHash: value.FailedNodeGraphRequestHash
      });
    }
  };
}
function createNativeWorkflowAgentContextBindings(operations2) {
  return {
    DefinitionCodec: createNativeWorkflowDefinitionCodecWithConverter(operations2.JsonDomHashContext),
    JsonDomHashContext: operations2.JsonDomHashContext,
    DesignerContextType: operations2.DesignerContextType,
    ScopedRequirements: (value) => operations2.ScopedRequirements(value),
    GetDesignerCurrentScope: (context) => operations2.GetDesignerCurrentScope(context),
    GetRuntimeTypeName: (value) => operations2.GetRuntimeTypeName(value),
    SerializeContext: (value) => operations2.SerializeContext(value),
    DeserializeContext: (json25) => operations2.DeserializeContext(json25)
  };
}
function createNativeWorkflowAgentContextType(bindings) {
  return {
    name: "WorkflowAgentContext",
    is: (value) => value instanceof NativeWorkflowAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}
function createNativeWorkflowAgentScopeProducer(bindings) {
  return createNativeWorkflowScopeProducer({
    WorkflowContextType: createNativeWorkflowAgentContextType(bindings),
    DesignerContextType: bindings.DesignerContextType,
    DefinitionType: bindings.DefinitionCodec,
    RootRequirementsType: nativeWorkflowContextRequirementsType,
    FormDefinitionType: nativeWorkflowFormDefinitionType,
    NodeDefinitionType: nativeWorkflowNodeDefinitionType,
    ScopedRequirements: (value) => bindings.ScopedRequirements(value),
    GetWorkflowDefinition: (context) => context.State.WorkflowDefinition,
    GetDesignerCurrentScope: (context) => bindings.GetDesignerCurrentScope(context)
  });
}
function frameKind(frame2) {
  if (frame2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return frame2.Kind;
}
function frames(scope2) {
  if (scope2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  nativeChildNotNull(scope2.Frames, "source");
  return scope2.Frames;
}
var NativeWorkflowAgentContext = class _NativeWorkflowAgentContext extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow";
  AgentType = "WorkflowAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, nativeWorkflowAgentRequirementsType, createNativeWorkflowAgentStateType(Bindings.DefinitionCodec), Bindings.JsonDomHashContext);
    this.Bindings = Bindings;
  }
  BuildModelInstructions(snapshot) {
    const source2 = this.Requirements.ContextScope, definition = this.State.WorkflowDefinition;
    const scope2 = definition !== null ? replaceOrAppendNativeContextFrame(source2, createNativeWorkflowAgentScopeProducer(this.Bindings).CreateWorkflowFrame(definition)) : { ...source2, Frames: frames(source2).filter((frame2) => frameKind(frame2) !== _NativeWorkflowAgentContext.FrameKind) };
    return this.BuildModelInstructionsFor(snapshot, new NativeWorkflowAgentRequirements(this.Requirements.IsDesignerDraft, this.Requirements.WorkflowIntent, scope2));
  }
  static CreateRegistration(bindings) {
    return new NativeAgentContextRegistrationRuntime("WorkflowAgent", (execution, requirements2, state2) => new _NativeWorkflowAgentContext(execution, requirements2, state2, bindings), () => new NativeWorkflowAgentState(bindings.DefinitionCodec), {
      requirementsType: nativeWorkflowAgentRequirementsType,
      stateType: createNativeWorkflowAgentStateType(bindings.DefinitionCodec),
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      rootRequirementsFactory: () => new NativeWorkflowAgentRequirements(),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      restoredChildRequirementsFactory: (creation2, state2) => this.CreateChildRequirements(creation2, bindings, state2),
      stateContextIs: (context) => context instanceof _NativeWorkflowAgentContext,
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings, state2 = null) {
    const intent = resolveNativeWorkflowDelegatedIntent(creation2), parent = creation2.ParentContext;
    const scoped = bindings.ScopedRequirements(parent.RequirementsObject);
    let scope2 = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
    nativeChildNotNull(creation2.AdditionalContextFrames, "source");
    for (const frame2 of creation2.AdditionalContextFrames)
      scope2 = frameKind(frame2) === this.FrameKind ? replaceOrAppendNativeContextFrame(scope2, frame2) : appendNativeContextFrame(scope2, frame2);
    const definition = state2?.WorkflowDefinition ?? null;
    if (definition !== null)
      scope2 = replaceOrAppendNativeContextFrame(scope2, createNativeWorkflowAgentScopeProducer(bindings).CreateWorkflowFrame(definition));
    else if (!frames(scope2).some((frame2) => frameKind(frame2) === this.FrameKind))
      scope2 = appendNativeContextFrame(scope2, createNativeContextFrame(this.FrameKind, creation2.TargetObjectKey ?? resolveNativeWorkflowObjectKey(intent, "workflowId", "workflowKey", "id", "key")));
    return new NativeWorkflowAgentRequirements(bindings.DesignerContextType.is(parent) || parent instanceof _NativeWorkflowAgentContext && parent.Requirements.IsDesignerDraft, intent, scope2);
  }
};
function createNativeWorkflowFormulaScopeParent(bindings) {
  const producer = createNativeWorkflowAgentScopeProducer(bindings);
  return { ContextType: createNativeWorkflowAgentContextType(bindings), InheritScope: (creation2) => producer.InheritWorkflowScope(creation2) };
}
var createNativeRootWorkflowScope = (requirements2, bindings) => createNativeWorkflowAgentScopeProducer(bindings).CreateRootWorkflowScope(requirements2);
function createNativeWorkflowMetadataOwnerBindings(bindings) {
  return {
    WorkflowContextType: createNativeWorkflowAgentContextType(bindings),
    GetWorkflowDefinition: (state2) => state2.WorkflowDefinition,
    WithWorkflowDefinition: (state2, definition) => state2.WithWorkflowDefinition(definition),
    WithWorkflowMetadata: (definition, patch) => new NativeWorkflowDefinitionValue({ ...definition.Members, ...patch })
  };
}

// dist/runtime/native-task-runtime-codec.js
var string2 = { kind: "string" };
var integer = { kind: "int32" };
var long = { kind: "int64" };
var boolean = { kind: "boolean" };
var element = { kind: "json-element" };
var nullable = (type3) => ({ ...type3, nullable: true });
var array2 = (type3) => ({ kind: "array", element: type3 });
var dictionary = (value) => ({ kind: "dictionary", value, comparer: "ordinal" });
var member = (name, type3, defaultValue2, extra = {}) => ({ name, type: type3, ...defaultValue2 === void 0 ? {} : { defaultValue: defaultValue2 }, ...extra });
var dto = (name, members, constructorParameters = false) => ({ kind: "object", name, members, ...constructorParameters ? { constructorParameters: true } : {} });
var enumeration = (name, values) => ({ kind: "clr-enum", name: "Akmii.AIBuilder.Engine." + (name === "PermissionApplyStatus" ? "HostServices." : "Execution.State.") + name, enumName: name, underlying: "int32", flags: false, fields: values.map((name2, index) => ({ name: name2, value: BigInt(index) })), converter: { allowStrings: true, allowNumbers: false, namingPolicy: "camel-case" } });
var retry = dto("AIChildAgentRetryIdentity", [member("ParentAgentType", string2), member("ChildAgentType", string2), member("Title", string2), member("TargetObjectKey", nullable(string2))], true);
var child2 = dto("AIToolChildAgentContinuationItem", [member("RunId", long), member("ResumeData", nullable(element)), member("RetryIdentity", nullable(retry))], true);
var continuation = dto("AIToolContinuationState", [member("CallId", string2, void 0, { required: true }), member("ToolName", string2, void 0, { required: true }), member("ChildRunIds", array2(long), []), member("ChildAgents", array2(child2), []), member("State", element), member("ExternalToolCallId", nullable(string2)), member("ExternalResult", nullable(element)), member("RecoveryState", nullable(string2))]);
var todoItem = dto("AITodoItem", [member("Key", string2, void 0, { required: true }), member("Title", string2, void 0, { required: true }), member("Description", nullable(string2)), member("Status", enumeration("AITodoStatus", ["Pending", "InProgress", "Completed", "Cancelled"]), 0n), member("ResolutionReason", nullable(string2)), member("ChildRunId", nullable(long)), member("ExpectedArtifactType", nullable(string2)), member("TargetKey", nullable(string2)), member("CreatedRevision", long), member("UpdatedRevision", long)]);
var todo = dto("AITodoState", [member("Revision", long), member("Items", array2(todoItem), [])]);
var question = dto("AIAgentQuestionReference", [member("QuestionId", string2), member("OwnerRootRunId", long), member("SourceRunId", long), member("MessageId", long), member("SourceCheckpointSequence", long)], true);
var answer = dto("AIAgentAnswerReceipt", [member("Question", question), member("MessageId", long), member("Input", string2), member("UserId", long)], true);
var handoff = dto("AIPlannerInputHandoff", [member("SourceRunId", long), member("Question", element), member("AnswerId", nullable(string2)), member("Answer", nullable(string2)), member("Reference", nullable(question)), member("AnswerMessageId", nullable(long)), member("AnswerUserId", nullable(long)), member("SavedConnectionId", nullable(long))], true);
var plan = dto("AIPlanConfirmationState", [member("DesignRevisionId", nullable(string2)), member("DesignTreeHash", nullable(string2)), member("RootPlanRef", nullable(nativePlanRefJsonType)), member("CardMessageId", long, void 0, { required: true }), member("Title", string2, void 0, { required: true }), member("Markdown", string2, void 0, { required: true }), member("Language", string2, "en"), member("PlanHash", string2, void 0, { required: true }), member("Revision", integer, void 0, { required: true }), member("Status", enumeration("AIPlanConfirmationStatus", ["AwaitingConfirmation", "Approved", "Superseded", "Cancelled"]), 0n), member("ExecutionStatus", enumeration("AIPlanExecutionStatus", ["NotStarted", "Running", "Completed", "Failed", "Cancelled"]), 0n)]);
var decision = dto("AIUserInputDecision", [member("Id", string2, void 0, { required: true }), member("Question", string2, void 0, { required: true }), member("Options", array2(string2), []), member("AllowSkip", boolean)]);
var configuration = dto("ConnectionConfiguration", [member("Type", nullable(integer), void 0, { jsonName: "Type" }), member("Name", nullable(string2), void 0, { jsonName: "Name" }), member("Description", nullable(string2), void 0, { jsonName: "Description" }), member("Config", nullable(element), void 0, { jsonName: "Config" }), member("ReplaceCredentials", boolean, void 0, { jsonName: "ReplaceCredentials", ignore: "default" }), member("CredentialQuestions", nullable(dictionary(nullable(string2))), void 0, { jsonName: "CredentialQuestions", ignore: "null" })]);
var direct = dto("DirectConnectionRequest", [member("Configuration", configuration), member("TargetId", nullable(long)), member("BaselineHash", nullable(string2))], true);
var operation = dto("AIConnectionCredentialOperation", [member("PlanRef", nullable(nativePlanRefJsonType)), member("ExpiresAt", { kind: "date-time-offset" }), member("Paths", dictionary(string2)), member("Direct", nullable(direct))], true);
var credential = dto("AIConnectionCredentialForm", [member("Name", string2, void 0, { jsonName: "name" }), member("AuthType", string2, void 0, { jsonName: "authType" }), member("Endpoint", nullable(string2), void 0, { jsonName: "endpoint" }), member("Fields", dictionary(string2), void 0, { jsonName: "fields" }), member("Operation", nullable(operation), void 0, { constructorParameter: false, ignore: "null" })], true);
var input = dto("AIUserInputRequest", [member("Reason", string2, void 0, { required: true }), member("Decisions", array2(decision), void 0, { required: true }), member("CredentialForm", nullable(credential), void 0, { jsonName: "credentialForm", ignore: "null" })]);
var error = dto("ToolExecutionError", [member("Code", string2, void 0, { jsonName: "code" }), member("Message", string2, void 0, { jsonName: "message" }), member("Details", nullable(element), void 0, { jsonName: "details" })], true);
var completion = dto("AIToolAgentCompletion", [member("Content", element), member("Summary", nullable(string2)), member("Error", nullable(error), void 0, { ignore: "null" })], true);
var nativeTaskRuntimeStateType = dto("AITaskRuntimeState", [
  member("SchemaVersion", integer, 1),
  member("Todo", todo, { Revision: 0n, Items: [] }),
  member("ChildTodoBindings", array2(dto("AIChildTodoBinding", [member("RunId", long), member("TodoKey", nullable(string2))], true)), []),
  member("PendingToolContinuation", nullable(continuation)),
  member("DesignerReceiptHashes", dictionary(string2), /* @__PURE__ */ new Map()),
  member("ToolOwnedChildRunIds", array2(long), []),
  member("UserInputRequest", nullable(input)),
  member("PlannerInputHandoff", nullable(handoff)),
  member("DeliveredPlannerAnswerId", nullable(string2)),
  member("AgentAnswers", array2(answer), []),
  member("PlanConfirmation", nullable(plan)),
  member("ToolAgentCompletion", nullable(completion)),
  member("ConfirmedPermissionOutcomes", nullable(array2(dto("AIConfirmedPermissionOutcome", [member("PlanRef", nativePlanRefJsonType), member("Status", enumeration("PermissionApplyStatus", ["Applied", "Rejected", "Failed", "Unknown"]))], true))), void 0, { ignore: "null" }),
  member("ChildAgentRetryDrafts", array2(dto("AIChildAgentRetryDraft", [member("Identity", retry), member("Definition", element)], true)), [])
]);
var runtimePolicy = { propertyNamingPolicy: "camel-case", propertyNameCaseInsensitive: true, numberHandling: 1, defaultIgnoreCondition: "never", encoder: "storage", maxDepth: 224, unmappedMemberHandling: "skip" };
function needsOriginalConverter(value, type3) {
  if (value.valueKind === "Null")
    return false;
  if (type3.kind === "object" && type3.name === operation.name)
    return true;
  if (type3.kind === "array" && value.valueKind === "Array")
    return [...value.enumerateArray()].some((item) => needsOriginalConverter(item, type3.element));
  if (type3.kind === "object" && value.valueKind === "Object") {
    for (const property of value.enumerateObject()) {
      const selected2 = type3.members.find((m) => ordinalIgnoreCaseKey(m.jsonName ?? m.name) === ordinalIgnoreCaseKey(property.name));
      if (selected2 && needsOriginalConverter(property.value, selected2.type))
        return true;
    }
  }
  return false;
}
function deserializeNativeTaskRuntimeState(text26, host) {
  const raw2 = new NativeJsonElement(text26, { maxDepth: 224 });
  if (needsOriginalConverter(raw2, nativeTaskRuntimeStateType))
    return (host ?? nativeChildConfigurationError("The original DateTimeOffset runtime-state serializer is required for this value.")).deserialize(text26);
  return deserializeNativeJson(text26, nativeTaskRuntimeStateType, runtimePolicy);
}
function serializeNativeTaskRuntimeState(state2, host) {
  if (state2.UserInputRequest?.CredentialForm?.Operation != null || state2.ToolAgentCompletion?.Error?.Details != null && !(state2.ToolAgentCompletion.Error.Details instanceof NativeJsonElement))
    return (host ?? nativeChildConfigurationError("The original DateTimeOffset/object runtime-state serializer is required for this value.")).serialize(state2);
  return serializeNativeJson(state2, nativeTaskRuntimeStateType, runtimePolicy);
}

// dist/runtime/native-task-runtime-state.js
import { createHash as createHash8 } from "node:crypto";
var blank = (value) => value == null || isBuilderWhitespace(value);
var unresolved = (status) => status === NativeTodoStatus.Pending || status === NativeTodoStatus.InProgress;
var sameIdentity = (a, b) => a.ParentAgentType === b.ParentAgentType && a.ChildAgentType === b.ChildAgentType && a.Title === b.Title && a.TargetObjectKey === b.TargetObjectKey;
function nextRevision(revision2) {
  if (revision2 === 9223372036854775807n)
    throw new NativeChildRuntimeError("OverflowException", "Arithmetic operation resulted in an overflow.");
  return revision2 + 1n;
}
var mutation = (affectedKeys, todo2) => ({ Success: true, Revision: todo2.Revision, AffectedKeys: [...affectedKeys], RemainingCount: todo2.Items.filter((i) => unresolved(i.Status)).length });
function nativeTodoProgressFrom(todo2) {
  nativeChildNotNull(todo2, "todo");
  const TotalCount = todo2.Items.length, PendingCount = todo2.Items.filter((i) => i.Status === NativeTodoStatus.Pending).length, InProgressCount = todo2.Items.filter((i) => i.Status === NativeTodoStatus.InProgress).length, CompletedCount = todo2.Items.filter((i) => i.Status === NativeTodoStatus.Completed).length, CancelledCount = todo2.Items.filter((i) => i.Status === NativeTodoStatus.Cancelled).length, ResolvedCount = CompletedCount + CancelledCount;
  return { TotalCount, PendingCount, InProgressCount, CompletedCount, CancelledCount, ResolvedCount, ResolvedPercent: TotalCount === 0 ? 0 : Math.floor(ResolvedCount * 100 / TotalCount + 0.5) };
}
var todoStatusText = (status) => ["Pending", "InProgress", "Completed", "Cancelled"][Number(status)] ?? String(status);
var confirmationStatusText = (status) => ["AwaitingConfirmation", "Approved", "Superseded", "Cancelled"][Number(status)] ?? String(status);
var sameQuestion = (a, b) => a === b || a !== null && b !== null && a.QuestionId === b.QuestionId && a.OwnerRootRunId === b.OwnerRootRunId && a.SourceRunId === b.SourceRunId && a.MessageId === b.MessageId && a.SourceCheckpointSequence === b.SourceCheckpointSequence;
function requiredText(value, name, max) {
  if (blank(value))
    nativeChildValidationError(`${name} is required.`);
  const normalized = trimBuilderWhitespace(value);
  if (normalized.length > max)
    nativeChildValidationError(`${name} cannot exceed ${max} characters.`);
  return normalized;
}
function optionalText(value, name, max) {
  if (value === null)
    return null;
  const normalized = trimBuilderWhitespace(value);
  if (!normalized.length)
    return null;
  if (normalized.length > max)
    nativeChildValidationError(`${name} cannot exceed ${max} characters.`);
  return normalized;
}
function key(value) {
  if (blank(value))
    nativeChildValidationError("Todo key is required.");
  const normalized = trimBuilderWhitespace(value);
  if (!/^[a-z][a-z0-9_-]{0,63}$/.test(normalized))
    nativeChildValidationError(`Todo key '${normalized}' must match ^[a-z][a-z0-9_-]{0,63}$.`);
  return normalized;
}
function uniqueKeys(values) {
  const seen = /* @__PURE__ */ new Set();
  for (const value of values) {
    const normalized = key(value);
    if (seen.has(normalized))
      nativeChildValidationError(`Todo key '${normalized}' appears more than once in the same operation.`);
    seen.add(normalized);
  }
}
function validQuestion(reference2) {
  return reference2 !== null && !blank(reference2.QuestionId) && reference2.QuestionId.length <= 128 && reference2.OwnerRootRunId > 0n && reference2.SourceRunId > 0n && reference2.MessageId > 0n && reference2.SourceCheckpointSequence > 0n;
}
function validateNativeChildRetryDraft(draft) {
  if (draft == null || draft.Identity == null || blank(draft.Identity.ParentAgentType) || blank(draft.Identity.ChildAgentType) || blank(draft.Identity.Title) || ["Undefined", "Null"].includes(draft.Definition.valueKind))
    nativeExecutionStateError("The task runtime state contains an invalid child Agent retry draft.");
}
function validatePlan(confirmation) {
  if (confirmation.CardMessageId <= 0n)
    nativeExecutionStateError("The plan Card Message ID must be positive.");
  if (confirmation.Revision <= 0)
    nativeExecutionStateError("The plan revision must be positive.");
  if (blank(confirmation.Title) || blank(confirmation.Markdown))
    nativeExecutionStateError("The persisted plan confirmation is incomplete.");
}
function validateNativeToolContinuation(continuation2) {
  if (blank(continuation2.CallId) || continuation2.CallId !== trimBuilderWhitespace(continuation2.CallId))
    nativeExecutionStateError("The pending Tool continuation contains an invalid call ID.");
  if (blank(continuation2.ToolName) || continuation2.ToolName !== trimBuilderWhitespace(continuation2.ToolName))
    nativeExecutionStateError("The pending Tool continuation contains an invalid Tool name.");
  const ids = continuation2.ChildRunIds;
  if (ids == null || ids.length === 0 && blank(continuation2.ExternalToolCallId) && continuation2.RecoveryState === null || ids.some((id3) => id3 <= 0n) || new Set(ids).size !== ids.length)
    nativeExecutionStateError("The pending Tool continuation contains invalid child Run IDs.");
  const children = continuation2.ChildAgents;
  if (children == null || children.length > 0 && (children.length !== ids.length || children.some((item, index) => item.RunId !== ids[index])) || children.some((item) => item.ResumeData?.valueKind === "Undefined"))
    nativeExecutionStateError("The pending Tool continuation contains invalid child Agent resume data.");
  if (continuation2.ExternalToolCallId !== null && (blank(continuation2.ExternalToolCallId) || continuation2.ExternalToolCallId !== trimBuilderWhitespace(continuation2.ExternalToolCallId) || ids.length > 0) || continuation2.ExternalResult !== null && (continuation2.ExternalToolCallId === null || continuation2.ExternalResult.valueKind === "Undefined"))
    nativeExecutionStateError("The pending Tool continuation contains invalid external receipt data.");
  if (continuation2.RecoveryState !== null && (!["blocked", "requested"].includes(continuation2.RecoveryState) || continuation2.ExternalToolCallId !== null || ids.length > 0))
    nativeExecutionStateError("The pending Tool continuation contains invalid recovery data.");
  if (children.some((item) => item.RetryIdentity !== null && (blank(item.RetryIdentity.ParentAgentType) || blank(item.RetryIdentity.ChildAgentType) || blank(item.RetryIdentity.Title))))
    nativeExecutionStateError("The pending Tool continuation contains an invalid child Agent retry identity.");
  if (continuation2.State.valueKind === "Undefined")
    nativeExecutionStateError("The pending Tool continuation contains undefined state.");
}
function designerReceiptHash(value) {
  const encode = (value2, depth) => {
    if (value2.valueKind === "Object" || value2.valueKind === "Array") {
      if (depth >= 1e3)
        throw new NativeChildRuntimeError("InvalidOperationException", `CurrentDepth (${depth}) is equal to or larger than the maximum allowed depth of 1000. Cannot write the next JSON object or array.`);
      if (value2.valueKind === "Array")
        return "[" + [...value2.enumerateArray()].map((item) => encode(item, depth + 1)).join(",") + "]";
      return "{" + [...value2.enumerateObject()].sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0).map((property) => serializeNativeJsonString(property.name, "basic-latin") + ":" + encode(property.value, depth + 1)).join(",") + "}";
    }
    return value2.write("basic-latin", { maxDepth: 1e3, initialDepth: depth });
  };
  return createHash8("sha256").update(encode(value, 0)).digest("hex").toUpperCase();
}
function validateInput(input2) {
  requiredText(input2.Reason, "Reason", 2e3);
  if (input2.Decisions == null || input2.Decisions.length === 0)
    nativeChildValidationError("At least one user decision is required.");
  for (const decision2 of input2.Decisions) {
    if (decision2 == null)
      nativeChildValidationError("A user decision cannot be null.");
    requiredText(decision2.Question, "Question", 2e3);
    for (const option of decision2.Options ?? [])
      requiredText(option, "Options", 2e3);
  }
  if (input2.CredentialForm === null)
    uniqueKeys(input2.Decisions.map((d) => d.Id));
  else {
    const decisions = input2.Decisions.map((d) => ({ Id: requiredText(d.Id, "Id", 64), Question: requiredText(d.Question, "Question", 2e3), Options: (d.Options ?? []).map((o) => requiredText(o, "Options", 2e3)) }));
    const form = input2.CredentialForm;
    if (blank(form.Name) || blank(form.AuthType) || form.Fields.size !== decisions.length || new Set(decisions.map((d) => d.Id)).size !== decisions.length || decisions.some((d) => d.Options.length !== 0 || !["text", "password"].includes(form.Fields.get(d.Id))))
      nativeChildValidationError("The connection credential fields do not match the question.");
  }
}
function validateNativeTaskRuntimeState(state2) {
  if (state2.SchemaVersion !== 1)
    nativeExecutionStateError(`Unsupported task runtime state schema version '${state2.SchemaVersion}'.`);
  if (state2.AgentAnswers == null || new Set(state2.AgentAnswers.map((a) => a?.MessageId)).size !== state2.AgentAnswers.length)
    nativeExecutionStateError("The persisted Agent answers contain null or duplicate message identities.");
  for (const answer2 of state2.AgentAnswers)
    if (answer2 == null || answer2.MessageId <= 0n || answer2.UserId <= 0n || blank(answer2.Input) || !validQuestion(answer2.Question) || answer2.MessageId === answer2.Question.MessageId)
      nativeExecutionStateError("The persisted Agent answer binding is invalid.");
  if (state2.PlannerInputHandoff?.Reference != null && (!validQuestion(state2.PlannerInputHandoff.Reference) || state2.PlannerInputHandoff.Reference.SourceRunId !== state2.PlannerInputHandoff.SourceRunId))
    nativeExecutionStateError("The persisted Agent question binding is invalid.");
  if (state2.Todo == null || state2.Todo.Items == null || state2.Todo.Revision < 0n)
    nativeExecutionStateError("The task todo state is invalid.");
  if (state2.Todo.Items.length > 50)
    nativeExecutionStateError("The task todo state exceeds the 50-item limit.");
  if (state2.ChildTodoBindings == null || state2.ChildTodoBindings.some((binding2) => binding2 == null || binding2.RunId <= 0n || binding2.TodoKey !== null && !state2.Todo.Items.some((item) => item?.Key === binding2.TodoKey)) || new Set(state2.ChildTodoBindings.map((b) => b.RunId)).size !== state2.ChildTodoBindings.length)
    nativeExecutionStateError("The persisted child Todo bindings are invalid.");
  const seen = /* @__PURE__ */ new Set();
  for (const item of state2.Todo.Items) {
    if (item == null)
      nativeExecutionStateError("The persisted task todo state contains a null item.");
    let normalized, artifact, target2;
    try {
      normalized = key(item.Key);
      requiredText(item.Title, "Title", 200);
      optionalText(item.Description, "Description", 2e3);
      optionalText(item.ResolutionReason, "ResolutionReason", 1e3);
      artifact = optionalText(item.ExpectedArtifactType, "ExpectedArtifactType", 200);
      target2 = optionalText(item.TargetKey, "TargetKey", 200);
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "AIBuilderValidationException")
        nativeExecutionStateError(`The persisted task todo state is invalid: ${error2.message}`);
      throw error2;
    }
    if (seen.has(normalized))
      nativeExecutionStateError(`The persisted task todo state contains duplicate key '${normalized}'.`);
    seen.add(normalized);
    if (item.Key !== normalized || item.ExpectedArtifactType !== artifact || item.TargetKey !== target2)
      nativeExecutionStateError(`Todo '${normalized}' contains non-canonical persisted values.`);
    if (item.CreatedRevision < 1n || item.UpdatedRevision < item.CreatedRevision || item.UpdatedRevision > state2.Todo.Revision)
      nativeExecutionStateError(`Todo '${normalized}' contains invalid revision metadata.`);
    const resolved = item.Status === NativeTodoStatus.Completed || item.Status === NativeTodoStatus.Cancelled;
    if (resolved !== !blank(item.ResolutionReason))
      nativeExecutionStateError(`Todo '${normalized}' contains inconsistent resolution data.`);
    if (item.ChildRunId !== null && (item.ChildRunId <= 0n || blank(item.ExpectedArtifactType)))
      nativeExecutionStateError(`Todo '${normalized}' contains invalid child Agent assignment data.`);
    if (item.ChildRunId === null && item.ExpectedArtifactType !== null)
      nativeExecutionStateError(`Todo '${normalized}' contains an Artifact type without a child Run ID.`);
    if (item.ChildRunId === null && item.TargetKey !== null)
      nativeExecutionStateError(`Todo '${normalized}' contains a target key without a child Run ID.`);
  }
  if (state2.PendingToolContinuation !== null)
    validateNativeToolContinuation(state2.PendingToolContinuation);
  if (state2.UserInputRequest !== null) {
    try {
      validateInput(state2.UserInputRequest);
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "AIBuilderValidationException")
        nativeExecutionStateError(`The persisted user input request is invalid: ${error2.message}`);
      throw error2;
    }
  }
  if (state2.ToolOwnedChildRunIds == null || state2.ToolOwnedChildRunIds.some((id3) => id3 <= 0n) || new Set(state2.ToolOwnedChildRunIds).size !== state2.ToolOwnedChildRunIds.length)
    nativeExecutionStateError("The task runtime state contains invalid Tool-owned child Run IDs.");
  if (state2.ChildAgentRetryDrafts == null)
    nativeExecutionStateError("The task runtime state contains invalid child Agent retry drafts.");
  for (const draft of state2.ChildAgentRetryDrafts)
    validateNativeChildRetryDraft(draft);
  for (let index = 0; index < state2.ChildAgentRetryDrafts.length; index++)
    if (state2.ChildAgentRetryDrafts.slice(0, index).some((d) => sameIdentity(d.Identity, state2.ChildAgentRetryDrafts[index].Identity)))
      nativeExecutionStateError("The task runtime state contains duplicate child Agent retry drafts.");
  if (state2.PlanConfirmation !== null)
    validatePlan(state2.PlanConfirmation);
  return state2;
}
var NativeTaskRuntimeStateAccessor = class _NativeTaskRuntimeStateAccessor {
  serializerHost;
  #state;
  constructor(state2, serializerHost) {
    this.serializerHost = serializerHost;
    this.#state = validateNativeTaskRuntimeState(state2);
  }
  static fromState(state2, serializerHost) {
    return new _NativeTaskRuntimeStateAccessor(state2, serializerHost);
  }
  static Create(stateData = null, serializerHost) {
    if (blank(stateData))
      return new _NativeTaskRuntimeStateAccessor(nativeTaskRuntimeState(), serializerHost);
    try {
      const state2 = deserializeNativeTaskRuntimeState(stateData, serializerHost) ?? nativeExecutionStateError("The task runtime state payload is empty.");
      return new _NativeTaskRuntimeStateAccessor(state2, serializerHost);
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError)
        throw error2;
      if (error2 instanceof Error && "exceptionType" in error2 && ["JsonException", "JsonReaderException"].includes(String(error2.exceptionType)))
        nativeExecutionStateError(`The task runtime state payload is invalid: ${error2.message}`);
      throw error2;
    }
  }
  Serialize() {
    return serializeNativeTaskRuntimeState(this.#state, this.serializerHost);
  }
  GetPendingToolContinuation() {
    return this.#state.PendingToolContinuation;
  }
  GetToolOwnedChildRunIds() {
    return new Set(this.#state.ToolOwnedChildRunIds);
  }
  GetChildTodoBindings() {
    return [...this.#state.ChildTodoBindings];
  }
  /** Original CLR RunId overload: Select is evaluated before the child-item overload validates text. */
  SetPendingToolContinuationFromRunIds(callId, toolName, childRunIds, state2) {
    nativeChildNotNull(childRunIds, "source");
    const items2 = childRunIds.map((RunId) => ({ RunId, ResumeData: null, RetryIdentity: null }));
    this.SetPendingToolContinuation(callId, toolName, items2, state2);
  }
  SetPendingToolContinuation(callId, toolName, children, state2) {
    if (children !== null && children !== void 0 && children.length > 0 && typeof children[0] === "bigint") {
      this.SetPendingToolContinuationFromRunIds(callId, toolName, children, state2);
      return;
    }
    nativeChildRequired(callId, "callId");
    nativeChildRequired(toolName, "toolName");
    nativeChildNotNull(children, "childAgents");
    const items2 = children.map((child3) => typeof child3 === "bigint" ? { RunId: child3, ResumeData: null, RetryIdentity: null } : { ...child3, ResumeData: child3.ResumeData?.clone() ?? null });
    const continuation2 = { CallId: trimBuilderWhitespace(callId), ToolName: trimBuilderWhitespace(toolName), ChildRunIds: items2.map((i) => i.RunId), ChildAgents: items2, State: state2.clone(), ExternalToolCallId: null, ExternalResult: null, RecoveryState: null };
    validateNativeToolContinuation(continuation2);
    if (this.#state.PendingToolContinuation !== null)
      nativeExecutionStateError("A Tool continuation is already pending.");
    this.#state = { ...this.#state, PendingToolContinuation: continuation2 };
  }
  ClearPendingToolContinuation(callId) {
    nativeChildRequired(callId, "callId");
    const continuation2 = this.#state.PendingToolContinuation ?? nativeExecutionStateError("No Tool continuation is pending.");
    if (continuation2.CallId !== trimBuilderWhitespace(callId))
      nativeExecutionStateError(`Pending Tool continuation '${continuation2.CallId}' does not match call '${trimBuilderWhitespace(callId)}'.`);
    this.#state = { ...this.#state, PendingToolContinuation: null, ToolOwnedChildRunIds: [.../* @__PURE__ */ new Set([...this.#state.ToolOwnedChildRunIds, ...continuation2.ChildRunIds])] };
  }
  SetPendingDesignerContinuation(callId, toolName, state2, externalToolCallId, result = null) {
    const continuation2 = { CallId: callId, ToolName: toolName, ChildRunIds: [], ChildAgents: [], State: state2.clone(), ExternalToolCallId: externalToolCallId, ExternalResult: result?.clone() ?? null, RecoveryState: null };
    validateNativeToolContinuation(continuation2);
    if (this.#state.PendingToolContinuation !== null && this.#state.PendingToolContinuation.CallId !== callId)
      nativeExecutionStateError("A different Tool continuation is already pending.");
    nativeChildNotNull(this.#state.DesignerReceiptHashes, "dictionary");
    const receipts = new Map(this.#state.DesignerReceiptHashes);
    if (result !== null)
      receipts.set(externalToolCallId, designerReceiptHash(result));
    this.#state = { ...this.#state, PendingToolContinuation: continuation2, DesignerReceiptHashes: receipts };
  }
  HasDesignerReceipt(toolCallId, resultHash) {
    if (resultHash === null)
      return false;
    if (this.#state.DesignerReceiptHashes === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    nativeChildNotNull(toolCallId, "key");
    return this.#state.DesignerReceiptHashes.has(toolCallId) && this.#state.DesignerReceiptHashes.get(toolCallId) === resultHash;
  }
  SetPendingRecoveryContinuation(callId, toolName, state2, requested = false) {
    const continuation2 = { CallId: callId, ToolName: toolName, ChildRunIds: [], ChildAgents: [], State: state2.clone(), ExternalToolCallId: null, ExternalResult: null, RecoveryState: requested ? "requested" : "blocked" };
    validateNativeToolContinuation(continuation2);
    if (this.#state.PendingToolContinuation !== null && this.#state.PendingToolContinuation.CallId !== callId)
      nativeExecutionStateError("A different Tool continuation is already pending.");
    this.#state = { ...this.#state, PendingToolContinuation: continuation2 };
  }
  SaveChildAgentRetryDraft(draft) {
    nativeChildNotNull(draft, "draft");
    validateNativeChildRetryDraft(draft);
    const normalized = { ...draft, Definition: draft.Definition.clone() };
    this.#state = { ...this.#state, ChildAgentRetryDrafts: [...this.#state.ChildAgentRetryDrafts.filter((d) => !sameIdentity(d.Identity, normalized.Identity)), normalized] };
  }
  TakeChildAgentRetryDraft(identity2) {
    nativeChildNotNull(identity2, "identity");
    const index = this.#state.ChildAgentRetryDrafts.findIndex((d) => sameIdentity(d.Identity, identity2));
    if (index < 0)
      return null;
    const draft = this.#state.ChildAgentRetryDrafts[index];
    this.#state = { ...this.#state, ChildAgentRetryDrafts: this.#state.ChildAgentRetryDrafts.filter((_, i) => i !== index) };
    return draft.Definition.clone();
  }
  TrackChildRuns(runIds) {
    nativeChildNotNull(runIds, "runIds");
    const todoKey = this.#state.Todo.Items.find((item) => unresolved(item.Status))?.Key ?? null, bindings = [...this.#state.ChildTodoBindings];
    for (const runId2 of new Set(runIds)) {
      if (runId2 <= 0n)
        nativeChildValidationError("Child Run ID must be positive.");
      if (!bindings.some((b) => b.RunId === runId2))
        bindings.push({ RunId: runId2, TodoKey: todoKey });
    }
    this.#state = { ...this.#state, ChildTodoBindings: bindings };
  }
  GetAgentAnswer(messageId) {
    return this.#state.AgentAnswers.find((a) => a.MessageId === messageId) ?? null;
  }
  GetAgentAnswers() {
    return [...this.#state.AgentAnswers];
  }
  RecordAgentAnswer(answer2) {
    const existing = this.#state.AgentAnswers.find((a) => a.MessageId === answer2.MessageId);
    if (existing !== void 0 && !(existing.MessageId === answer2.MessageId && existing.UserId === answer2.UserId && existing.Input === answer2.Input && sameQuestion(existing.Question, answer2.Question)))
      throw new NativeChildRuntimeError("AIExecutionConflictException", "The Agent answer message is already bound to different content or another question.", "AI_EXECUTION_CONFLICT", null, true);
    if (existing === void 0)
      this.#state = { ...this.#state, AgentAnswers: [...this.#state.AgentAnswers, answer2] };
  }
  GetPlannerInputHandoff() {
    return this.#state.PlannerInputHandoff;
  }
  SetPlannerInputHandoff(handoff2) {
    this.#state = { ...this.#state, PlannerInputHandoff: handoff2 };
  }
  HasDeliveredPlannerAnswer(answerId) {
    return this.#state.DeliveredPlannerAnswerId === answerId;
  }
  RecordDeliveredPlannerAnswer(answerId) {
    nativeChildRequired(answerId, "answerId");
    this.#state = { ...this.#state, DeliveredPlannerAnswerId: answerId, UserInputRequest: null };
  }
  GetToolAgentCompletion() {
    return this.#state.ToolAgentCompletion;
  }
  SetToolAgentCompletion(content, summary, error2 = null) {
    const previous = this.#state;
    let serialized;
    if (content === null)
      serialized = new NativeJsonElement("null");
    else {
      const host = this.serializerHost ?? nativeChildConfigurationError("The original runtime-state CLR Content serializer is required for this value.");
      const serialize2 = host.serializeToolContentToElement ?? nativeChildConfigurationError("The original runtime-state CLR Content serializer is required for this value.");
      serialized = serialize2.call(host, content);
    }
    this.#state = { ...previous, ToolAgentCompletion: { Content: serialized, Summary: summary, Error: error2 } };
  }
  GetTodoSnapshot(includeResolved = true) {
    return { ...this.#state.Todo, Items: this.#state.Todo.Items.filter((item) => includeResolved || unresolved(item.Status)).map((item) => ({ ...item })) };
  }
  get HasUnresolvedTodos() {
    return this.#state.Todo.Items.some((item) => unresolved(item.Status));
  }
  GetTodoByChildRunId(childRunId) {
    const item = this.#state.Todo.Items.find((item2) => item2.ChildRunId === childRunId);
    return item ? { ...item } : null;
  }
  Add(inputs) {
    nativeChildNotNull(inputs, "inputs");
    if (inputs.length === 0)
      nativeChildValidationError("At least one todo item is required.");
    uniqueKeys(inputs.map((i) => i.Key));
    const current = new Map(this.#state.Todo.Items.map((i) => [i.Key, i])), additions = [];
    for (const input2 of inputs) {
      const normalized = { Key: key(input2.Key), Title: requiredText(input2.Title, "Title", 200), Description: optionalText(input2.Description, "Description", 2e3) }, existing = current.get(normalized.Key);
      if (existing) {
        if (existing.Title !== normalized.Title || existing.Description !== normalized.Description)
          nativeChildValidationError(`Todo key '${normalized.Key}' already exists with different content.`);
        continue;
      }
      additions.push(normalized);
    }
    if (current.size + additions.length > 50)
      nativeChildValidationError("A task may contain at most 50 todo items.");
    if (!additions.length)
      return mutation([], this.#state.Todo);
    const revision2 = nextRevision(this.#state.Todo.Revision), todo2 = { Revision: revision2, Items: [...this.#state.Todo.Items, ...additions.map((input2) => ({ ...input2, Status: NativeTodoStatus.Pending, ResolutionReason: null, ChildRunId: null, ExpectedArtifactType: null, TargetKey: null, CreatedRevision: revision2, UpdatedRevision: revision2 }))] };
    this.#state = { ...this.#state, Todo: todo2 };
    return mutation(additions.map((i) => i.Key), todo2);
  }
  Complete(inputs) {
    return this.#resolve(inputs, NativeTodoStatus.Completed);
  }
  Cancel(inputs) {
    return this.#resolve(inputs, NativeTodoStatus.Cancelled);
  }
  #resolve(inputs, targetStatus) {
    nativeChildNotNull(inputs, "inputs");
    if (inputs.length === 0)
      nativeChildValidationError("At least one todo item is required.");
    uniqueKeys(inputs.map((i) => i.Key));
    const resolutions = new Map(inputs.map((input2) => [key(input2.Key), requiredText(input2.Reason, "Reason", 1e3)]));
    for (const selected2 of resolutions.keys())
      if (!this.#state.Todo.Items.some((i) => i.Key === selected2))
        nativeChildValidationError(`Todo '${selected2}' was not found.`);
    const revision2 = nextRevision(this.#state.Todo.Revision), affected = [], items2 = this.#state.Todo.Items.map((item) => {
      const reason = resolutions.get(item.Key);
      if (reason === void 0 || item.Status === targetStatus)
        return item;
      if (!unresolved(item.Status))
        nativeChildValidationError(`Todo '${item.Key}' is already resolved as '${todoStatusText(item.Status)}'.`);
      affected.push(item.Key);
      return { ...item, Status: targetStatus, ResolutionReason: reason, UpdatedRevision: revision2 };
    });
    if (!affected.length)
      return mutation([], this.#state.Todo);
    const todo2 = { Revision: revision2, Items: items2 };
    this.#state = { ...this.#state, Todo: todo2 };
    return mutation(affected, todo2);
  }
  StartCurrentTodo() {
    const first2 = this.#state.Todo.Items.find((i) => unresolved(i.Status));
    if (first2?.Status !== NativeTodoStatus.Pending)
      return;
    const revision2 = nextRevision(this.#state.Todo.Revision);
    this.#state = { ...this.#state, Todo: { Revision: revision2, Items: this.#state.Todo.Items.map((item) => item.Key === first2.Key ? { ...item, Status: NativeTodoStatus.InProgress, UpdatedRevision: revision2 } : item) } };
  }
  AssignChild(keyValue, childRunId, expectedArtifactType, targetKey2 = null) {
    const selected2 = key(keyValue);
    if (childRunId <= 0n)
      nativeChildValidationError("Child Run ID must be positive.");
    const artifact = requiredText(expectedArtifactType, "expectedArtifactType", 200), target2 = optionalText(targetKey2, "targetKey", 200), item = this.#state.Todo.Items.find((i) => i.Key === selected2) ?? nativeChildValidationError(`Todo '${selected2}' was not found.`);
    if (!unresolved(item.Status))
      nativeChildValidationError(`Resolved todo '${selected2}' cannot be assigned to a child Agent.`);
    if (item.ChildRunId !== null) {
      if (item.ChildRunId === childRunId && item.ExpectedArtifactType === artifact && item.TargetKey === target2)
        return mutation([], this.#state.Todo);
      nativeChildValidationError(`Todo '${selected2}' is already assigned to child run '${item.ChildRunId}'.`);
    }
    const revision2 = nextRevision(this.#state.Todo.Revision), todo2 = { Revision: revision2, Items: this.#state.Todo.Items.map((i) => i.Key !== selected2 ? i : { ...i, Status: NativeTodoStatus.InProgress, ChildRunId: childRunId, ExpectedArtifactType: artifact, TargetKey: target2, UpdatedRevision: revision2 }) };
    this.#state = { ...this.#state, Todo: todo2 };
    return mutation([selected2], todo2);
  }
  CompleteChild(childRunId, reason) {
    const selected2 = this.#state.Todo.Items.find((i) => i.ChildRunId === childRunId)?.Key;
    return selected2 === void 0 ? mutation([], this.GetTodoSnapshot()) : this.Complete([{ Key: selected2, Reason: reason }]);
  }
  ReleaseChildForClarification(childRunId) {
    if (childRunId <= 0n)
      nativeChildValidationError("Child Run ID must be positive.");
    const assigned = this.#state.Todo.Items.find((i) => i.ChildRunId === childRunId);
    if (!assigned)
      return mutation([], this.#state.Todo);
    if (!unresolved(assigned.Status))
      nativeChildValidationError(`Resolved todo '${assigned.Key}' cannot release child Agent '${childRunId}'.`);
    const revision2 = nextRevision(this.#state.Todo.Revision), todo2 = { Revision: revision2, Items: this.#state.Todo.Items.map((i) => i.ChildRunId !== childRunId ? i : { ...i, Status: NativeTodoStatus.Pending, ChildRunId: null, ExpectedArtifactType: null, TargetKey: null, UpdatedRevision: revision2 }) };
    this.#state = { ...this.#state, Todo: todo2 };
    return mutation([assigned.Key], todo2);
  }
  get HasUserInputRequest() {
    return this.#state.UserInputRequest !== null;
  }
  GetUserInputRequest() {
    const input2 = this.#state.UserInputRequest;
    return input2 === null ? null : { ...input2, Decisions: input2.Decisions.map((d) => ({ ...d, Options: [...d.Options] })) };
  }
  ClearUserInputRequest() {
    this.#state = { ...this.#state, UserInputRequest: null };
  }
  RequestUserInput(reason, decisions) {
    return this.#requestUserInput(reason, decisions, null);
  }
  RequestConnectionCredentials(reason, decisions, form) {
    nativeChildNotNull(form, "form");
    return this.#requestUserInput(reason, decisions, form);
  }
  #requestUserInput(reason, decisions, form) {
    nativeChildNotNull(decisions, "decisions");
    const normalizedReason = requiredText(reason, "reason", 2e3);
    if (!decisions.length)
      nativeChildValidationError("At least one user decision is required.");
    const normalized = decisions.map((d) => {
      if (d == null)
        nativeChildValidationError("A user decision cannot be null.");
      return { Id: form === null ? key(d.Id) : requiredText(d.Id, "Id", 64), Question: requiredText(d.Question, "Question", 2e3), Options: (d.Options ?? []).map((o) => requiredText(o, "Options", 2e3)), AllowSkip: d.AllowSkip };
    });
    if (form === null)
      uniqueKeys(normalized.map((d) => d.Id));
    else {
      if (blank(form.Name) || blank(form.AuthType) || form.Fields.size !== normalized.length || new Set(normalized.map((d) => d.Id)).size !== normalized.length || normalized.some((d) => d.Options.length !== 0 || !["text", "password"].includes(form.Fields.get(d.Id))))
        nativeChildValidationError("The connection credential fields do not match the question.");
      form = { ...form, Fields: new Map(form.Fields) };
    }
    const request = { Reason: normalizedReason, Decisions: normalized, CredentialForm: form };
    if (this.#state.UserInputRequest !== null)
      nativeChildValidationError("A user input request is already pending for this run.");
    this.#state = { ...this.#state, UserInputRequest: request };
    return request;
  }
  GetPlanConfirmation() {
    return this.#state.PlanConfirmation === null ? null : { ...this.#state.PlanConfirmation };
  }
  get HasApprovedPlan() {
    return this.#state.PlanConfirmation?.Status === NativePlanConfirmationStatus.Approved;
  }
  GetNextPlanRevision() {
    const revision2 = this.#state.PlanConfirmation?.Revision ?? 0;
    if (revision2 === 2147483647)
      throw new NativeChildRuntimeError("OverflowException", "Arithmetic operation resulted in an overflow.");
    return revision2 + 1;
  }
  SetPlanConfirmation(confirmation) {
    nativeChildNotNull(confirmation, "confirmation");
    validatePlan(confirmation);
    this.#state = { ...this.#state, PlanConfirmation: { ...confirmation } };
  }
  TransitionPlan(status, executionStatus) {
    const current = this.#state.PlanConfirmation ?? nativeChildValidationError("No plan is awaiting a decision.");
    if (current.Status !== NativePlanConfirmationStatus.AwaitingConfirmation)
      nativeChildValidationError(`Plan revision '${current.Revision}' is already '${confirmationStatusText(current.Status)}'.`);
    const updated = { ...current, Status: status, ExecutionStatus: executionStatus };
    validatePlan(updated);
    this.#state = { ...this.#state, PlanConfirmation: updated };
    return { ...updated };
  }
  GetConfirmedPermissionStatus(reference2) {
    const matches6 = this.#state.ConfirmedPermissionOutcomes?.filter((result) => nativePlanRefEquals(result.PlanRef, reference2)) ?? [];
    if (matches6.length > 1)
      throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
    return matches6[0]?.Status ?? null;
  }
  RecordConfirmedPermissionStatus(reference2, status) {
    if (![0n, 1n, 2n].includes(status))
      throw new NativeChildRuntimeError("ArgumentException", "Only a confirmed permission outcome may be recorded.");
    const outcomes = this.#state.ConfirmedPermissionOutcomes ?? [];
    if (outcomes.some((result) => nativePlanRefEquals(result.PlanRef, reference2) && result.Status === 0n))
      return;
    this.#state = { ...this.#state, ConfirmedPermissionOutcomes: [...outcomes.filter((result) => !nativePlanRefEquals(result.PlanRef, reference2)), { PlanRef: reference2, Status: status }] };
  }
  ResetConfirmedPermissionStatus(reference2) {
    this.#state = { ...this.#state, ConfirmedPermissionOutcomes: this.#state.ConfirmedPermissionOutcomes?.filter((result) => !nativePlanRefEquals(result.PlanRef, reference2)) ?? null };
  }
};
export { nativeChildConfigurationError, designerReceiptHash, nativeChildRequired, nativeChildNotNull, nativeChildArgument, NativeAgentContextRuntime, createNativeContextFrame, createNativeWorkflowAgentScopeProducer, appendNativeContextFrames, appendNativeContextFrame, NativeWorkflowAgentContext, createNativeRootWorkflowScope, NativeAgentContextRegistrationRuntime, nativeContextFrameData, nativeExecutionStateError, randomBytes, randomUUID8, normalizeApprovalDraft, NativeFieldsAdapter, completeFormResources, checkListFieldDesign, checkListFieldResources, NativeFormAdapter, captureListFieldDatePreparation, NativeAgentContextRegistryRuntime, notificationDelivery, replaceOrAppendNativeContextFrame, nativeChildValidationError, withNativeWorkflowConnectionEndpoints, NativeWorkflowAgentState, NativeTaskRuntimeStateAccessor, NotificationBaselineReader, notificationAuthorityFromPublication, requireNotificationSaveSafety, NativeNotificationAdapter, nativeContextExecution, NativeChildContextRegistryRuntime, NativeChildContextRegistrationRuntime, NativeAgentContextBaseRuntime, createNativeWorkflowScopeProducer, createNativeWorkflowDefinitionJsonConverterType, createNativeWorkflowDefinitionCodecWithConverter, NativeWorkflowAgentRequirements, nativeWorkflowAgentRequirementsType, createNativeWorkflowAgentStateType, createNativeWorkflowAgentContextBindings, createNativeWorkflowAgentContextType, createNativeWorkflowFormulaScopeParent, createNativeWorkflowMetadataOwnerBindings, nativeTaskRuntimeStateType, deserializeNativeTaskRuntimeState, serializeNativeTaskRuntimeState, nativeTodoProgressFrom, validateNativeChildRetryDraft, validateNativeToolContinuation, validateNativeTaskRuntimeState };
