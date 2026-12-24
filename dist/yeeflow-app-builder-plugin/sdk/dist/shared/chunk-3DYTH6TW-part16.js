import "./chunk-3DYTH6TW-part15.js";
import { deepFreeze, requireValue, NativeBuilderResourceKind, assertJson, locateControlRuleTarget, exact, readControlRules, controlValidationSchemaRef, compileJsonSchema, appendControlValidationRule, ProtocolError, editDynamicDisplayRule, isBuilderWhitespace, trimBuilderWhitespace, sha256, text, object, int64, normalizedScopes, matchesMcpEndpoint, PORTAL_SETTINGS_RESOURCE_PATHS, APPROVED_APP_SETTINGS_INPUT_REQUIREMENTS, completeAppSettingsInputFailure, NativeDesignPlanAgentTypes, NativeJsonElement, registeredTool, pinnedTool, isNativeHost, isMcpPermissionDenied, parseMcpBody, assertAkAgentSecretFree, validatePermissionConfiguration, NativeJsonDomObject, NativeJsonDomValue, nativeJsonDomTypes, NativeChildRuntimeError, NativeJsonDomNode, NativeJsonDomArray, NativeJsonParseError, NativeJsonValueError, NativeJsonSerializerError, NativeWorkflowFormPropertyValidator, visitNativeControlToolTree, nativeAIJsonStorageOptions, NativeWorkflowFormValidationResult, normalizeNativeNewFormDefinition, canonicalFormControlType, nativeListObject, ordinalIgnoreCaseKey, prepareNativeLegacyFormControlForValidation, validateNativeFormControlStructure, validateNativeLookupListBindings, validateNativeWorkflowFormListFieldBindings, validateNativeWorkflowFormFilterBindings, nativeWorkflowFormValidationIssueJsonType, serializeNativeJson, readNativeFormulaWorkflowFrame, NativeFormSectionSupport, removeNativeEmptyFormTemplatePlaceholders, normalizeNativeLookupListMultiple, isNativeFormAnalyticsControlType, prepareNativeLegacyFormControlForEdit, publishNativeFormControlNode, writeNativeWorkflowFormContextFrame, NativeChildAgentStartMode, contentDigest, validatePermissionDirectSave, deserializePermissionJson, serializePermissionJson, validateComponentPermissionSnapshot, permissionPrincipalKey, validatePermissionPrincipal, akAgentDefinitionFromCarrier, readNativeAkAgentDefinition, decodeAkAgentCarrier, NativeAkAgentUpdatePlan, validateCompleteNativeAkAgentArtifact, compileNativeJsonSchemaRaw, checkBusinessComponentScope, readBusinessComponentDetail, readBusinessComponentContract, decodeKnowledgeDetail, prepareKnowledgeDefinition, compileNativeFilterOutputSchema, collectNativeFilterFormulaExpressions, scopeAllows, encodeKnowledgeDetail, decodeCustomServiceDetail, prepareCompleteCustomServiceSave, prepareCustomServiceDefinitionSave, customServiceFromHost, validateCustomCode, encodeCustomServiceDetail, prepareAkAgentCreate, prepareAkAgentUpdate, encodeAkAgentCandidate, validatePermissionApplication } from "./chunk-3DYTH6TW-part0.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, NativeAIToolExecutionPolicy, createNativeBuilderToolPlatform } from "./chunk-3DYTH6TW-part11.js";
import { checkIdentity, connectionOf, asJson2, same23, privateDirectory, readPrivate, errorCode, atomicReplace, LocalWriter, currentAttempt } from "./chunk-3DYTH6TW-part7.js";
import { contentHash, nativeComponentPermissionRead, validateNativeComponentPermissionTools, native_agent_copilot_generated_default, comparePermissionSnapshot, compareNativeComponentPermissionReadback, decodePermissionApply } from "./chunk-3DYTH6TW-part1.js";
import { validateNativePortalGrantMutation, validatePortalInitialize, portalSectionRead, portalConnectionHash, portalRequestHash, preparePortalInitialize, portalDomainCheck, portalSummaryRead, observePortalSummary, portalInfoRead, preparePortalInfoUpdate, portalDashboardRead, portalGrantListRead, prepareNativePortalGrantMutation, portalResourceTarget, preparePortalSectionUpdate, observeUnknownPortalWrite, observePortalWrite, comparePortalWriteReadback, portalListOperationBits } from "./chunk-3DYTH6TW-part12.js";
import { openCurrentResourceAuthority } from "./chunk-3DYTH6TW-part2.js";
import { native_workflow_generated_default, native_bundle_generated_default } from "./chunk-3DYTH6TW-part3.js";
import { createNativeContextFrame } from "./chunk-3DYTH6TW-part10.js";
import { validateNativeFilterFormulas } from "./chunk-3DYTH6TW-part8.js";
import { captureAkAgentCatalogEntry, akAgentResources } from "./chunk-3DYTH6TW-part13.js";
import { copilotDeploymentSaveToolHash } from "./chunk-3DYTH6TW-part4.js";


// dist/runtime/native-control-rule-tools.js
import { randomUUID as randomUUID19 } from "node:crypto";

// dist/runtime/native-control-rule-tool-contract.js
var text5 = { type: "string", minLength: 1 };
var runId = { type: "string", pattern: "^[1-9][0-9]*$" };
var scalar = { type: ["number", "string"] };
var schemaObject = (properties3, required3 = []) => ({ type: "object", additionalProperties: false, properties: properties3, ...required3.length ? { required: required3 } : {} });
var reference = (name) => ({ $ref: `#/$defs/${name}` });
var edgeValues = schemaObject({ top: scalar, right: scalar, bottom: scalar, left: scalar });
var edgeSlot = { anyOf: [reference("edgeValues"), { type: "null" }] };
var units2 = { type: ["string", "null"] };
var responsive = (slot2, shorthand) => ({ anyOf: [
  { type: "array", minItems: 2, maxItems: 4, prefixItems: [{ type: "null" }], items: slot2 },
  { type: "object", minProperties: 1, patternProperties: { "^[1-3]$": slot2 }, additionalProperties: false },
  shorthand
] });
var validationProperties = { failureFormulaArtifactRunId: runId, errorFormulaArtifactRunId: runId };
var validationSchema = (target2) => schemaObject({ [target2]: text5, ...validationProperties }, [target2, ...Object.keys(validationProperties)]);
var nativeControlRuleToolContracts = {
  control_read_rules: {
    event: "Read Control Rules",
    keys: ["controlId", "field"],
    owners: ["FormControlAgent", "WorkflowSublistControlAgent", "DashboardAnalyticsControlAgent"],
    description: "Read rules and the exact Schema-derived capabilities for one control ID or canonical Sublist field.",
    schema: { ...schemaObject({ controlId: text5, field: text5 }), oneOf: [{ required: ["controlId"] }, { required: ["field"] }] }
  },
  control_upsert_dynamic_display_rule: {
    event: "Upsert Dynamic Display Rule",
    keys: ["operation", "controlId"],
    owners: ["FormControlAgent", "WorkflowSublistControlAgent", "DashboardAnalyticsControlAgent"],
    description: "Create, update, reorder, or remove one display rule. Create and formula replacement consume a pending Boolean Formula artifact.",
    schema: {
      ...schemaObject({
        operation: { enum: ["create", "update"] },
        controlId: text5,
        ruleId: text5,
        formulaArtifactRunId: runId,
        action: { enum: ["hidden", "show", "readonly", "editable", "set_background", "set_border_color", "set_font_color", "style_class", "dynamic_icon"] },
        color: { enum: ["red", "yellow", "blue", "black"] },
        actionStyle: schemaObject({ normal: reference("styleState"), hover: reference("styleState") }, ["normal"]),
        iconType: { ...text5, maxLength: 500 },
        insertBeforeRuleId: text5,
        insertAfterRuleId: text5,
        deleted: { type: "boolean" }
      }, ["operation", "controlId"]),
      $defs: {
        styleState: schemaObject({ color: { type: "string" }, bgcolor: { type: "string" }, border: reference("border") }),
        border: schemaObject({
          type: { enum: ["99", "0", "1", "2", "3", "4", "5"] },
          color: { type: "string" },
          width: reference("deviceEdgeValues"),
          widthu: reference("deviceUnits"),
          radius: reference("deviceEdgeValues"),
          radiusUnit: reference("deviceUnits"),
          boxShadow: reference("boxShadow")
        }),
        edgeValues,
        edgeSlot,
        deviceEdgeValues: responsive(reference("edgeSlot"), reference("edgeValues")),
        deviceUnits: responsive(units2, { type: "string" }),
        boxShadow: schemaObject({ color: { type: "string" }, x: scalar, y: scalar, blur: scalar, spread: scalar, position: { type: "string" } })
      }
    }
  },
  control_apply_custom_validation: {
    event: "Apply Custom Control Validation",
    keys: ["controlId"],
    owners: ["FormControlAgent", "WorkflowSublistControlAgent"],
    description: "Append a failure condition and message using distinct Boolean and string Formula artifacts, or supply validationId and only the string artifact to replace an existing message.",
    schema: {
      ...schemaObject({ controlId: text5, validationId: text5, ...validationProperties }, ["controlId", "errorFormulaArtifactRunId"]),
      oneOf: [{ required: ["failureFormulaArtifactRunId"] }, { required: ["validationId"] }]
    }
  },
  sublist_apply_field_validation: {
    event: "Apply Sublist Field Validation",
    keys: ["field"],
    owners: ["WorkflowSublistControlAgent"],
    description: "Append custom validation to one canonical Sublist field editor and its owned layout copies.",
    schema: validationSchema("field")
  }
};

// dist/runtime/native-control-rule-tools.js
var CONTROL_RULE_TOOL_NAMES = deepFreeze({
  read: "control_read_rules",
  display: "control_upsert_dynamic_display_rule",
  validation: "control_apply_custom_validation",
  sublistFieldValidation: "sublist_apply_field_validation"
});
var NativeControlRuleTools = class {
  state;
  resourceCatalog;
  static CreateBindings(platform) {
    return Object.values(CONTROL_RULE_TOOL_NAMES).map((name) => platform.CreateBinding(new ControlRuleAgentTool(name, platform).CreateRegistration(), nativeControlRuleToolContracts[name].owners));
  }
  #scopes;
  constructor(state2, resourceCatalog, allowedScopes) {
    this.state = state2;
    this.resourceCatalog = resourceCatalog;
    this.#scopes = Object.freeze([...allowedScopes]);
  }
  async schema(path2, signal) {
    const document = await this.resourceCatalog.GetAsync(path2, this.#scopes, signal);
    signal?.throwIfAborted();
    requireValue(document?.Kind === NativeBuilderResourceKind.Schema && document.RelativePath === path2, "ControlRuleSchemaUnavailable", path2);
    const schema = JSON.parse(document.Content);
    assertJson(schema);
    return { schema, schemaEvidence: { path: path2, contentHash: document.ContentHash } };
  }
  async baseline(selector, signal) {
    signal?.throwIfAborted();
    const live = await this.state.read(signal);
    assertJson(live.definition);
    const draft = { ...live, definition: structuredClone(live.definition), pendingFormulaArtifacts: new Map(structuredClone([...live.pendingFormulaArtifacts])) };
    const target2 = locateControlRuleTarget(draft.definition, selector, draft.owner === "WorkflowSublistControlAgent");
    return { draft, target: target2, ...await this.schema(`schemas/control/${target2.ownerType}/schema.json`, signal) };
  }
  async read(input2, signal) {
    const selector = structuredClone(input2);
    exact(selector, ["field" in selector ? "field" : "controlId"], [], "selector");
    const { draft, target: target2, schema, schemaEvidence } = await this.baseline(selector, signal);
    return deepFreeze({ ...readControlRules(target2, schema), schemaEvidence, revision: draft.revision });
  }
  async mutate(selector, apply, signal) {
    const { draft, target: target2, schema } = await this.baseline(selector, signal);
    const consumed = /* @__PURE__ */ new Set();
    const resolveFormula = (runId2, type3) => {
      const artifact = draft.pendingFormulaArtifacts.get(runId2);
      requireValue(artifact, "ControlRuleFormulaNotPending", runId2);
      requireValue(artifact.valueType === type3 && Array.isArray(artifact.tokens) && artifact.tokens.length > 0, "ControlRuleFormulaTypeInvalid", runId2);
      assertJson(artifact.tokens);
      consumed.add(runId2);
      return structuredClone([...artifact.tokens]);
    };
    const result = await apply(draft, target2, schema, resolveFormula);
    signal?.throwIfAborted();
    const revision2 = await this.state.commit(draft.revision, { definition: draft.definition, consumedFormulaRunIds: [...consumed] }, signal);
    return deepFreeze({ ...result, revision: revision2 });
  }
  async appendValidation(target2, schema, edit, formula, signal) {
    const ref = controlValidationSchemaRef(target2, schema);
    let validate;
    if (ref !== void 0) {
      const validator = compileJsonSchema((await this.schema(ref, signal)).schema, { assertFormats: true });
      validate = (rules, controlId) => requireValue(validator.evaluate(rules).valid, "ControlRuleValidationSchemaInvalid", controlId);
    }
    return appendControlValidationRule(target2, schema, edit, formula, randomUUID19, validate);
  }
  async InvokeAsync(name, input2, signal) {
    signal?.throwIfAborted();
    const contract4 = nativeControlRuleToolContracts[name];
    const validation2 = compileJsonSchema(contract4.schema).evaluate(input2);
    if (!validation2.valid)
      return NativeToolExecutionResult.Reject("tool_arguments_invalid", "Control rule arguments do not match the tool Schema.", validation2.issues);
    try {
      switch (name) {
        case CONTROL_RULE_TOOL_NAMES.read:
          return NativeToolExecutionResult.Ok(await this.read(input2, signal));
        case CONTROL_RULE_TOOL_NAMES.display:
          return NativeToolExecutionResult.Ok(await this.upsertDynamicDisplay(input2, signal));
        case CONTROL_RULE_TOOL_NAMES.validation:
          return NativeToolExecutionResult.Ok(await this.applyCustomValidation(input2, signal));
        case CONTROL_RULE_TOOL_NAMES.sublistFieldValidation:
          return NativeToolExecutionResult.Ok(await this.applySublistFieldValidation(input2, signal));
      }
    } catch (error2) {
      if (error2 instanceof ProtocolError && /^(ControlRule|InvalidInt64)/.test(error2.code))
        return NativeToolExecutionResult.Reject(error2.code, error2.message, { path: error2.path });
      throw error2;
    }
  }
  upsertDynamicDisplay(input2, signal) {
    const edit = structuredClone(input2);
    return this.mutate({ controlId: edit.controlId }, (_draft, target2, schema, formula) => editDynamicDisplayRule(target2, schema, edit, formula, randomUUID19), signal);
  }
  applyCustomValidation(input2, signal) {
    const edit = structuredClone(input2);
    return this.mutate({ controlId: edit.controlId }, (draft, target2, schema, formula) => {
      requireValue(draft.owner === "FormControlAgent" || draft.owner === "WorkflowSublistControlAgent", "ControlRuleValidationContextInvalid", draft.owner);
      requireValue(draft.owner !== "WorkflowSublistControlAgent" || target2.root === target2.node, "ControlRuleSublistFieldToolRequired", "controlId");
      return this.appendValidation(target2, schema, edit, formula, signal);
    }, signal);
  }
  applySublistFieldValidation(input2, signal) {
    const edit = structuredClone(input2);
    return this.mutate({ field: edit.field }, (_draft, target2, schema, formula) => this.appendValidation(target2, schema, edit, formula, signal), signal);
  }
};
var ControlRuleAgentTool = class extends NativeAIBuilderTool {
  Name;
  bindings;
  constructor(Name, bindings) {
    super(bindings.base);
    this.Name = Name;
    this.bindings = bindings;
  }
  get EventDisplayName() {
    return nativeControlRuleToolContracts[this.Name].event;
  }
  get Description() {
    return nativeControlRuleToolContracts[this.Name].description;
  }
  get Policy() {
    return this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, this.Name === CONTROL_RULE_TOOL_NAMES.read));
  }
  get ValidateTopLevelArguments() {
    return true;
  }
  get InputSchemaJson() {
    return JSON.stringify(nativeControlRuleToolContracts[this.Name].schema);
  }
  CreateHandler(context) {
    const tools = this.bindings.CreateTools(context);
    return this.bindings.BindHandler((input2, signal) => tools.InvokeAsync(this.Name, input2, signal));
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, nativeControlRuleToolContracts[this.Name].keys);
  }
};

// dist/runtime/app-navigation-host.js
function fixedAppEngineScope(input2) {
  const fixed = structuredClone(input2);
  exact(fixed, ["identity", "appId", "applicationId"], [], "navigation");
  checkIdentity(fixed.identity);
  requireValue(Number.isInteger(fixed.appId) && fixed.appId >= 0 && fixed.appId <= 2147483647, "InvalidNavigationApplication", "appId");
  requireValue(typeof fixed.applicationId === "string" && !isBuilderWhitespace(fixed.applicationId), "InvalidNavigationApplication", "applicationId");
  fixed.applicationId = trimBuilderWhitespace(fixed.applicationId);
  return deepFreeze(fixed);
}
function binding(scope2, request, contractHash) {
  const material2 = { scope: scope2, request, ...contractHash === void 0 ? {} : { contractHash: sha256(contractHash) } };
  assertJson(material2);
  return contentHash(material2);
}
var nullableText4 = (value) => value === null || typeof value === "string";
var entryTypes = /* @__PURE__ */ new Map([
  ["group", "classes"],
  ["link", "link"],
  ["myItem", "process"],
  ["dataList", "1"],
  ["calendar", "8"],
  ["documentLibrary", "16"],
  ["formReport", "32"],
  ["dataReport", "64"],
  ["dashboard", "103"],
  ["approvalForm", "105"]
]);
function verifyEntries(value, available, ids, depth = 0) {
  requireValue(Array.isArray(value) && depth <= 100, "InvalidNavigationEntries", "entries");
  for (const entry of value) {
    const current = exact(entry, ["entryId", "kind", "originalName", "displayName", "hidden", "icon", "url", "allowedOperations", "children"], [], "entry");
    requireValue(nullableText4(current.kind) && nullableText4(current.entryId) && nullableText4(current.originalName) && nullableText4(current.displayName) && nullableText4(current.icon) && nullableText4(current.url) && typeof current.hidden === "boolean" && Array.isArray(current.allowedOperations) && current.allowedOperations.every((operation4) => typeof operation4 === "string" && (available ? ["move", "setVisibility"] : ["move", "rename", "setIcon", "setVisibility", "deleteGroup", "editLink", "deleteLink"]).includes(operation4)), "InvalidNavigationEntries", "entry");
    if (current.entryId !== null) {
      const type3 = current.kind && entryTypes.get(current.kind);
      requireValue(type3 && current.entryId.startsWith(`${type3}:`) && current.entryId.length > type3.length + 1 && !ids.has(current.entryId), "InvalidNavigationEntryIdentity", "entryId");
      ids.add(current.entryId);
    } else
      requireValue(current.allowedOperations.length === 0, "InvalidNavigationEntryIdentity", "entryId");
    if (current.children !== null)
      verifyEntries(current.children, available, ids, depth + 1);
  }
}
async function listAppNavigation(host, input2, signal) {
  const scope2 = fixedAppEngineScope(input2), request = deepFreeze({ tool: "manage_app_navigation", arguments: { action: "list" } });
  const hash3 = binding(scope2, request);
  signal?.throwIfAborted();
  const observation = await host.readAsPlanner(scope2, request, hash3, signal);
  signal?.throwIfAborted();
  requireValue(observation.bindingHash === hash3, "NavigationReadUnconfirmed", "navigation");
  if (observation.result.status === "Rejected" && observation.result.error?.code === "access_denied")
    throw new Error("PermissionDenied");
  requireValue(observation.result.status === "Completed", "NavigationReadUnconfirmed", "navigation");
  const content = structuredClone(observation.result.content);
  assertJson(content);
  const { tree, availableEntries, autoAdd } = exact(content, ["tree", "availableEntries", "autoAdd"], [], "navigation");
  const identities2 = /* @__PURE__ */ new Set();
  verifyEntries(tree, false, identities2);
  verifyEntries(availableEntries, true, identities2);
  requireValue(typeof autoAdd === "boolean", "InvalidNavigationEntries", "autoAdd");
  return deepFreeze({ tree, availableEntries, autoAdd });
}
function writeRequest(planRef) {
  const reference2 = exact(planRef, ["revisionId", "nodeId"], [], "planRef");
  return deepFreeze({ tool: "manage_app_navigation", arguments: { planRef: { revisionId: text(reference2.revisionId, "revisionId"), nodeId: text(reference2.nodeId, "nodeId") } } });
}
async function executeApprovedAppNavigation(host, input2, planRef, signal) {
  const scope2 = fixedAppEngineScope(input2), request = writeRequest(planRef);
  const bindingHash = binding(scope2, request);
  signal?.throwIfAborted();
  const claim = deepFreeze(structuredClone(await host.claimApprovedNode(scope2, request, bindingHash, signal)));
  requireValue(claim.bindingHash === bindingHash, "NavigationClaimMismatch", "claim");
  const action = { actionRef: text(claim.actionRef, "actionRef"), bindingHash, automaticReplay: false, automaticReadback: false };
  const unknown2 = () => deepFreeze({ ...action, status: "Unknown" });
  try {
    signal?.throwIfAborted();
    const receipt = await host.invokeClaimedAsAppAgent(scope2, request, claim, signal);
    if (receipt.bindingHash !== bindingHash || receipt.actionRef !== action.actionRef)
      return unknown2();
    const { result } = receipt;
    if (result.status === "Completed") {
      const item = exact(result.content, ["saved", "replayed"], [], "navigation");
      if (item.saved === true && typeof item.replayed === "boolean")
        return deepFreeze({ ...action, status: "Saved", replayed: item.replayed });
    }
    if (result.status === "Rejected") {
      const code = result.error?.code;
      const details = result.error?.details;
      if (code === "access_denied")
        return deepFreeze({ ...action, status: "PermissionDenied" });
      if (code === "navigation_baseline_conflict" || code === "navigation_group_changed" || code === "navigation_operation_invalid" && object(details, "details").writeStatus === "not_written")
        return deepFreeze({ ...action, status: "RejectedNoWrite", code });
    }
  } catch {
    return unknown2();
  }
  return unknown2();
}
async function readBackUnknownAppNavigation(host, input2, planRef, outcome, signal) {
  const scope2 = fixedAppEngineScope(input2), request = writeRequest(planRef), { bindingHash } = outcome;
  requireValue(outcome.status === "Unknown" && (bindingHash === binding(scope2, request) || bindingHash === binding(scope2, request, host.verifiedContractHash)), "NavigationReadbackMismatch", "outcome");
  const claim = deepFreeze({ bindingHash, actionRef: text(outcome.actionRef, "actionRef") });
  signal?.throwIfAborted();
  const evidence = await host.inspectUnknownApprovedNode(scope2, request, claim, signal);
  signal?.throwIfAborted();
  requireValue(evidence.actionRef === claim.actionRef && evidence.bindingHash === bindingHash, "NavigationReadbackMismatch", "evidence");
  if (evidence.savedObject === null)
    return deepFreeze({ ...claim, status: "Inconclusive", automaticReplay: false });
  requireValue(evidence.savedObject.kind === "application-setting" && evidence.savedObject.id === `${scope2.appId}_${scope2.applicationId}:navigation`, "NavigationReadbackMismatch", "savedObject");
  return deepFreeze({ ...claim, status: "PlanSaved", automaticReplay: false });
}

// dist/runtime/service-portal-host.js
function hashJson(value) {
  assertJson(value);
  return contentHash(value);
}
function portalExecutionScopeHash(scope2) {
  return hashJson(scope2);
}
function portalIntentOperation(intent) {
  return intent.kind === "NativeGrant" ? "Permissions" : intent.kind === "Section" ? intent.patch.section : intent.kind;
}
function validateIntent(intent) {
  switch (intent.kind) {
    case "NativeGrant":
      exact(intent, ["kind", "appId", "applicationId", "portalId", "grant", "approved"], [], "intent");
      validateNativePortalGrantMutation(intent.grant);
      requireValue(Number.isSafeInteger(intent.appId) && intent.appId > 0 && intent.appId <= 2147483647 && intent.portalId === intent.grant.portalId, "PortalGrantScopeMismatch", "intent");
      return int64(intent.applicationId);
    case "Initialize":
      exact(intent, ["kind", "input"], [], "intent");
      return validatePortalInitialize(intent.input);
    case "Info":
    case "Section":
      exact(intent, ["kind", "applicationId", "portalId", "approved", "patch"], [], "intent");
      requireValue(Number.isSafeInteger(intent.portalId) && intent.portalId > 0, "InvalidPortalId", "portalId");
      if (intent.kind === "Section")
        portalSectionRead(intent.applicationId, intent.patch.section);
      return int64(intent.applicationId);
    default:
      throw new Error("UnsupportedPortalIntent");
  }
}
async function readScoped(host, scope2, request, signal) {
  signal?.throwIfAborted();
  const observation = structuredClone(await host.readAuthorized(scope2, request, signal));
  signal?.throwIfAborted();
  requireValue(observation.connectionHash === portalConnectionHash(connectionOf(scope2.identity)) && observation.requestHash === portalRequestHash(request), "PortalReadBindingMismatch", request.tool);
  return observation;
}
async function executeApprovedPortalIntent(host, input2, signal) {
  validateIntent(input2.intent);
  return executePortalIntent(host, input2, signal);
}
async function buildPortalExecution(host, input2, signal) {
  const identity2 = deepFreeze(structuredClone(input2.identity)), intent = deepFreeze(structuredClone(input2.intent));
  const { catalog } = input2, resourceScopes = normalizedScopes(input2.allowedScopes);
  checkIdentity(identity2);
  requireValue(matchesMcpEndpoint(identity2), "PortalHostEnvironmentUnsupported", "identity");
  const connection3 = connectionOf(identity2), applicationId = validateIntent(intent);
  const operation4 = portalIntentOperation(intent);
  const authority = await openCurrentResourceAuthority(catalog, signal);
  const scope2 = deepFreeze({
    identity: identity2,
    applicationId,
    operation: operation4,
    approvalRef: text(input2.approvalRef, "approvalRef"),
    intentHash: hashJson(intent),
    publicationHash: sha256(authority.release.manifestSha256),
    declarationHash: sha256(host.verifiedDeclarationHash),
    resourceScopes
  });
  await host.authorizePreparation(scope2, signal);
  const read3 = (request) => readScoped(host, scope2, request, signal);
  let preparation;
  if (intent.kind === "Initialize") {
    preparation = preparePortalInitialize(connection3, intent.input, await read3(portalDomainCheck(applicationId, intent.input.domain, 0)));
  } else {
    const summary = await read3(portalSummaryRead(applicationId));
    const prior = observePortalSummary(connection3, applicationId, summary);
    requireValue(prior.ID === intent.portalId, "PortalSectionTargetChanged", "portalId");
    const aligned = { applicationId, portalId: intent.portalId };
    if (intent.kind === "Info") {
      const info = await read3(portalInfoRead(applicationId));
      const groups = intent.patch.DefaultGroupId !== void 0 ? await read3(portalSectionRead(applicationId, "Groups")) : void 0;
      const domain = intent.patch.Domain;
      const domainCheck = domain !== void 0 && domain !== prior.Domain ? await read3(portalDomainCheck(applicationId, domain, aligned.portalId)) : void 0;
      const resources = [];
      if (Object.hasOwn(intent.patch, "Settings")) {
        for (const path2 of PORTAL_SETTINGS_RESOURCE_PATHS) {
          const schema = await authority.read(path2, scope2.resourceScopes, signal);
          requireValue(schema.kind === "Schema", "PortalSchemaSourceMismatch", path2);
          resources.push({ relativePath: path2, content: schema.content, contentHash: schema.contentHash, kind: "Schema" });
        }
      }
      preparation = preparePortalInfoUpdate(connection3, {
        ...aligned,
        approved: intent.approved,
        latest: { summary, info },
        patch: intent.patch,
        ...groups ? { groups } : {},
        ...domainCheck ? { domainCheck } : {}
      }, resources);
    } else if (intent.kind === "NativeGrant") {
      const evidence = "dashboardId" in intent.grant ? { dashboard: await read3(portalDashboardRead(applicationId, intent.grant.dashboardId)) } : { list: await read3(portalGrantListRead(applicationId, intent.grant.listId)) };
      const groups = await read3(portalSectionRead(applicationId, "Groups"));
      const resources = await read3(portalSectionRead(applicationId, "Resources"));
      const section = await read3(portalSectionRead(applicationId, "Permissions"));
      preparation = prepareNativePortalGrantMutation(connection3, intent, intent.grant, intent.approved, { summary, ...evidence, groups, resources, section });
    } else {
      const target2 = portalResourceTarget(intent.patch);
      const evidence = !target2 ? {} : target2.type === 103 ? { dashboard: await read3(portalDashboardRead(applicationId, target2.id)) } : { list: await read3(portalGrantListRead(applicationId, target2.id)) };
      const section = await read3(portalSectionRead(applicationId, intent.patch.section));
      preparation = preparePortalSectionUpdate(connection3, {
        ...aligned,
        approved: intent.approved,
        latest: { summary, section },
        patch: intent.patch,
        ...evidence
      });
    }
  }
  signal?.throwIfAborted();
  const checkAuthority = () => requireValue(catalog.lock === authority.release, "PortalHostAuthorityChanged", "scope");
  checkAuthority();
  return { execution: deepFreeze({ scope: scope2, intent, preparation }), checkAuthority };
}
function validatePreparedPortalIntent(execution) {
  const { scope: scope2, intent, preparation } = execution;
  validateIntent(intent);
  checkIdentity(scope2.identity);
  requireValue(matchesMcpEndpoint(scope2.identity) && scope2.applicationId === validateIntent(intent) && scope2.operation === portalIntentOperation(intent) && scope2.intentHash === portalApprovedIntentHash(intent) && preparation.connectionHash === portalConnectionHash(connectionOf(scope2.identity)) && preparation.requestHash === portalRequestHash(preparation.request) && preparation.request.arguments.applicationId === scope2.applicationId, "PortalPreparedIntentBindingMismatch", "execution");
}
async function prepareApprovedPortalIntent(host, input2, signal) {
  validateIntent(input2.intent);
  return (await buildPortalExecution(host, input2, signal)).execution;
}
async function claimApprovedPortalIntent(host, execution, signal) {
  const fixed = deepFreeze(structuredClone(execution));
  validatePreparedPortalIntent(fixed);
  signal?.throwIfAborted();
  const claim = deepFreeze(structuredClone(await host.claimAuthorizedWrite(fixed.scope, fixed.preparation, signal)));
  requireValue(claim.scopeHash === portalExecutionScopeHash(fixed.scope), "PortalHostClaimScopeMismatch", "claim");
  observeUnknownPortalWrite(fixed.preparation, claim);
  return claim;
}
function acceptPortalIntentWrite(execution, claim, response2) {
  const fixed = deepFreeze(structuredClone(execution));
  validateIntent(fixed.intent);
  checkIdentity(fixed.scope.identity);
  requireValue(matchesMcpEndpoint(fixed.scope.identity) && fixed.scope.applicationId === validateIntent(fixed.intent) && fixed.scope.operation === portalIntentOperation(fixed.intent) && fixed.scope.intentHash === portalApprovedIntentHash(fixed.intent) && fixed.preparation.connectionHash === portalConnectionHash(connectionOf(fixed.scope.identity)) && fixed.preparation.requestHash === portalRequestHash(fixed.preparation.request) && fixed.preparation.request.arguments.applicationId === fixed.scope.applicationId && claim.scopeHash === portalExecutionScopeHash(fixed.scope), "PortalHostReceiptScopeMismatch", "receipt");
  const unknown2 = observeUnknownPortalWrite(fixed.preparation, claim);
  if (response2 === null)
    return deepFreeze({ writeObservation: null, outcome: unknown2 });
  const writeObservation = deepFreeze({ ...claim, scopeHash: claim.scopeHash, response: structuredClone(response2) });
  requireValue(writeObservation.scopeHash === claim.scopeHash, "PortalHostReceiptScopeMismatch", "receipt");
  return deepFreeze({ writeObservation, outcome: observePortalWrite(fixed.preparation, claim, writeObservation) });
}
async function executePortalIntent(host, input2, signal) {
  const { execution, checkAuthority } = await buildPortalExecution(host, input2, signal);
  const { scope: scope2, preparation } = execution;
  const claim = await claimApprovedPortalIntent(host, execution, signal);
  const unknown2 = observeUnknownPortalWrite(preparation, claim);
  let writeObservation = null;
  try {
    signal?.throwIfAborted();
    checkAuthority();
    const observation = writeObservation = deepFreeze(structuredClone(await host.dispatchClaimedWrite(scope2, preparation, claim, signal)));
    checkAuthority();
    requireValue(observation.scopeHash === claim.scopeHash, "PortalHostReceiptScopeMismatch", "receipt");
    return deepFreeze({ ...execution, writeObservation, outcome: observePortalWrite(preparation, claim, observation) });
  } catch {
    return deepFreeze({ ...execution, writeObservation, outcome: unknown2 });
  }
}
async function readBackUnknownPortalWrite(host, scope2, preparation, unknown2, signal) {
  const fixed = deepFreeze(structuredClone({ scope: scope2, preparation, unknown: unknown2 }));
  checkIdentity(fixed.scope.identity);
  requireValue(matchesMcpEndpoint(fixed.scope.identity) && fixed.scope.applicationId === fixed.preparation.request.arguments.applicationId && fixed.scope.operation === (fixed.preparation.request.tool === "appbuilder_portal_create" ? "Initialize" : fixed.preparation.request.arguments.section) && fixed.preparation.connectionHash === portalConnectionHash(connectionOf(fixed.scope.identity)) && fixed.unknown.status === "Unknown" && fixed.unknown.applicationId === fixed.scope.applicationId, "PortalUnknownReadbackMismatch", "scope");
  observeUnknownPortalWrite(fixed.preparation, fixed.unknown);
  signal?.throwIfAborted();
  await host.authorizeUnknownReadback(fixed.scope, fixed.preparation, fixed.unknown, signal);
  return readPortalWriteProjection(host, fixed.scope, fixed.preparation, fixed.unknown, signal);
}
async function verifySavedPortalSection(host, execution, outcome, signal) {
  const { scope: scope2, preparation } = execution;
  signal?.throwIfAborted();
  await host.authorizePreparation(scope2, signal);
  return readPortalWriteProjection(host, scope2, preparation, outcome, signal);
}
async function readPortalWriteProjection(host, scope2, preparation, outcome, signal) {
  const { applicationId } = scope2;
  const summary = await readScoped(host, scope2, portalSummaryRead(applicationId), signal);
  const request = preparation.request;
  const args = request.tool === "appbuilder_portal_section_write" ? request.arguments : void 0;
  if (args)
    requireValue(observePortalSummary(connectionOf(scope2.identity), applicationId, summary).ID === args.portalId, "PortalSectionTargetChanged", "portalId");
  const readRequest = args && (args.section === "Info" ? portalInfoRead(applicationId) : portalSectionRead(applicationId, args.section));
  const section = readRequest && await readScoped(host, scope2, readRequest, signal);
  return comparePortalWriteReadback(preparation, outcome, { summary, ...section ? { section } : {} });
}
function portalApprovedIntentHash(value) {
  validateIntent(value);
  return hashJson(value);
}
function nativeGrantIntent(app, input2, baseline) {
  const scope2 = fixedAppEngineScope(app), grant = deepFreeze(structuredClone(input2));
  validateNativePortalGrantMutation(grant);
  const { appId: appId2, applicationId, identity: identity2 } = scope2, { portalId } = grant;
  const approved = deepFreeze(structuredClone(baseline));
  return { identity: identity2, intent: { kind: "NativeGrant", appId: appId2, applicationId, portalId, grant, approved } };
}
function appPortalGrantApprovalHash(app, input2, approved) {
  return hashJson(nativeGrantIntent(app, input2, approved).intent);
}
async function executeApprovedAppPortalGrantMutation(host, app, input2, approval, signal) {
  const result = await executePortalIntent(host, { ...approval, ...nativeGrantIntent(app, input2, approval.approved) }, signal);
  const outcome = result.outcome.status === "Saved" ? { ...result.outcome, status: "SectionAcknowledged" } : result.outcome;
  return deepFreeze({ ...result, outcome });
}
async function executeApprovedAppPortalGrantReduction(host, app, input2, approval, signal) {
  const { applicationId, identity: identity2 } = fixedAppEngineScope(app);
  exact(input2, ["operation", "portalId", "grantId", "listId", "groupId", "operationBits"], [], "grant");
  const { operation: operation4, portalId, operationBits } = input2;
  requireValue(operation4 === "ReduceExistingOperationBits", "AppPortalDirectGrantOperationUnavailable", "operation");
  const id3 = int64(input2.grantId, "grantId"), listId = int64(input2.listId, "listId"), groupId = int64(input2.groupId, "groupId");
  requireValue(Number.isInteger(operationBits) && operationBits > 0 && operationBits <= portalListOperationBits && (operationBits & ~portalListOperationBits) === 0, "InvalidAppPortalGrantOperationBits", "operationBits");
  const { approved, approvalRef, catalog, allowedScopes } = approval;
  const result = await executeApprovedPortalIntent(host, {
    identity: identity2,
    approvalRef,
    catalog,
    allowedScopes,
    intent: {
      kind: "Section",
      applicationId,
      portalId,
      approved,
      patch: { section: "Permissions", id: id3, listId, groupId, changes: { Perm: operationBits } }
    }
  }, signal);
  const outcome = result.outcome.status === "Saved" ? { ...result.outcome, status: "SectionAcknowledged" } : result.outcome;
  return deepFreeze({ ...result, outcome });
}

// dist/runtime/service-portal-store.js
function attemptId(identity2, approvalRef) {
  checkIdentity(identity2);
  text(approvalRef, "approvalRef");
  return contentHash(asJson2({ identity: identity2, approvalRef }));
}
function validateRecord(value, expectedId, identity2, approvalRef) {
  const record4 = exact(value, ["formatVersion", "attemptId", "identity", "approvalRef", "status", "execution"], ["claim", "writeObservation", "outcome", "readback"], "portal record");
  requireValue(record4.formatVersion === "1.0" && record4.attemptId === expectedId && same23(record4.identity, identity2) && record4.approvalRef === approvalRef && ["Prepared", "Claimed", "Accepted"].includes(record4.status), "PortalIntentRecordBindingMismatch", "record");
  const { execution } = record4;
  requireValue(execution.scope.identity && same23(execution.scope.identity, identity2) && execution.scope.approvalRef === approvalRef && execution.scope.intentHash === portalApprovedIntentHash(execution.intent) && execution.scope.applicationId === execution.preparation.request.arguments.applicationId && execution.scope.operation === portalIntentOperation(execution.intent), "PortalIntentRecordBindingMismatch", "execution");
  requireValue(execution.preparation.requestHash === portalRequestHash(execution.preparation.request) && execution.preparation.connectionHash === portalConnectionHash({
    environment: identity2.environment,
    host: identity2.host,
    endpoint: identity2.endpoint,
    connectionIdentity: identity2.connectionIdentity
  }), "PortalIntentRecordBindingMismatch", "preparation");
  if (record4.status === "Prepared") {
    requireValue(!record4.claim && !record4.writeObservation && !record4.outcome, "PortalIntentRecordStateMismatch", "record");
  } else {
    requireValue(record4.claim && record4.claim.scopeHash === portalExecutionScopeHash(execution.scope) && record4.claim.connectionHash === execution.preparation.connectionHash && record4.claim.requestHash === execution.preparation.requestHash, "PortalIntentRecordClaimMismatch", "claim");
    if (record4.status === "Claimed")
      requireValue(!record4.writeObservation && !record4.outcome, "PortalIntentRecordStateMismatch", "record");
    else {
      requireValue(Object.hasOwn(record4, "writeObservation") && Object.hasOwn(record4, "outcome"), "PortalIntentRecordStateMismatch", "record");
      const expected = acceptPortalIntentWrite(execution, record4.claim, record4.writeObservation?.response ?? null);
      const priorUnknown = expected.outcome.status === "Created" && record4.outcome?.status === "Unknown" && same23(record4.outcome, observeUnknownPortalWrite(execution.preparation, record4.claim));
      requireValue(same23(record4.writeObservation ?? null, expected.writeObservation) && (same23(record4.outcome, expected.outcome) || priorUnknown), "PortalIntentRecordReceiptMismatch", "receipt");
    }
  }
  return record4;
}
var ServicePortalIntentStore = class {
  #host;
  #directory;
  constructor(directory2, host) {
    this.#directory = directory2;
    this.#host = host;
  }
  async path(identity2, approvalRef) {
    const directory2 = await privateDirectory(this.#directory);
    const id3 = attemptId(identity2, approvalRef), attemptDirectory = await privateDirectory(`${directory2}/${id3}`);
    return { directory: attemptDirectory, path: `${attemptDirectory}/record.json`, id: id3 };
  }
  async load(path2, id3, identity2, approvalRef) {
    try {
      const envelope = exact(JSON.parse(await readPrivate(path2)), ["record", "recordHash"], [], "portal store");
      requireValue(envelope.recordHash === contentHash(asJson2(envelope.record)), "PortalIntentRecordHashMismatch", "recordHash");
      return deepFreeze(validateRecord(envelope.record, id3, identity2, approvalRef));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return null;
      throw error2;
    }
  }
  async persist(path2, record4) {
    const envelope = { record: record4, recordHash: contentHash(asJson2(record4)) };
    await atomicReplace(path2, JSON.stringify(envelope));
  }
  async prepare(input2, signal) {
    signal?.throwIfAborted();
    const fixed = {
      identity: deepFreeze(structuredClone(input2.identity)),
      approvalRef: text(input2.approvalRef, "approvalRef"),
      catalog: input2.catalog,
      allowedScopes: deepFreeze([...input2.allowedScopes]),
      intent: deepFreeze(structuredClone(input2.intent))
    };
    const execution = await prepareApprovedPortalIntent(this.#host, fixed, signal);
    const { directory: directory2, path: path2, id: id3 } = await this.path(fixed.identity, fixed.approvalRef);
    return new LocalWriter(directory2).withWriter(async () => {
      const current = await this.load(path2, id3, fixed.identity, fixed.approvalRef);
      if (current) {
        requireValue(current.status === "Prepared" && same23(current.execution, execution), "PortalIntentAttemptAlreadyExists", "approvalRef");
        return current;
      }
      const record4 = {
        formatVersion: "1.0",
        attemptId: id3,
        identity: fixed.identity,
        approvalRef: fixed.approvalRef,
        status: "Prepared",
        execution
      };
      await this.persist(path2, record4);
      return deepFreeze(record4);
    });
  }
  async status(identity2, approvalRef) {
    const { path: path2, id: id3 } = await this.path(identity2, approvalRef);
    return this.load(path2, id3, identity2, approvalRef);
  }
  async claim(input2, signal) {
    signal?.throwIfAborted();
    const fixed = {
      identity: deepFreeze(structuredClone(input2.identity)),
      approvalRef: text(input2.approvalRef, "approvalRef"),
      allowedScopes: normalizedScopes(input2.allowedScopes)
    };
    const { directory: directory2, path: path2, id: id3 } = await this.path(fixed.identity, fixed.approvalRef);
    return new LocalWriter(directory2).withWriter(async () => {
      const record4 = await this.load(path2, id3, fixed.identity, fixed.approvalRef);
      requireValue(record4?.status === "Prepared", "PortalIntentNotClaimable", "attempt");
      requireValue(same23(fixed.allowedScopes, record4.execution.scope.resourceScopes), "PortalIntentResourceScopeMismatch", "allowedScopes");
      const { execution } = record4;
      await this.#host.authorizePreparation(execution.scope, signal);
      const claim = await claimApprovedPortalIntent(this.#host, execution, signal);
      const next = { ...record4, status: "Claimed", claim };
      await this.persist(path2, next);
      return deepFreeze({ record: next, request: execution.preparation.request, claim });
    });
  }
  async accept(identity2, approvalRef, response2) {
    const { directory: directory2, path: path2, id: id3 } = await this.path(identity2, approvalRef);
    return new LocalWriter(directory2).withWriter(async () => {
      const record4 = await this.load(path2, id3, identity2, approvalRef);
      requireValue(record4?.status === "Claimed" && record4.claim, "PortalIntentReceiptNotExpected", "attempt");
      const accepted = acceptPortalIntentWrite(record4.execution, record4.claim, response2 === null ? null : structuredClone(response2));
      const next = { ...record4, status: "Accepted", ...accepted };
      await this.persist(path2, next);
      return deepFreeze(next);
    });
  }
  async readback(identity2, approvalRef, signal) {
    signal?.throwIfAborted();
    const { directory: directory2, path: path2, id: id3 } = await this.path(identity2, approvalRef);
    return new LocalWriter(directory2).withWriter(async () => {
      const record4 = await this.load(path2, id3, identity2, approvalRef);
      requireValue(record4?.status === "Accepted" && (record4.outcome?.status === "Unknown" || record4.outcome?.status === "Saved"), "PortalIntentReadbackUnavailable", "attempt");
      const result = record4.outcome.status === "Saved" ? await verifySavedPortalSection(this.#host, record4.execution, record4.outcome, signal) : await readBackUnknownPortalWrite(this.#host, record4.execution.scope, record4.execution.preparation, record4.outcome, signal);
      const next = { ...record4, readback: asJson2(result) };
      await this.persist(path2, next);
      return deepFreeze(next);
    });
  }
};

// dist/runtime/service-portal-cli.js
var SERVICE_PORTAL_COMMANDS = deepFreeze({
  prepare: "service-portal host-prepare",
  claim: "service-portal host-claim",
  accept: "service-portal host-accept",
  status: "service-portal host-status",
  readback: "service-portal host-readback"
});
var SERVICE_PORTAL_COMMAND_INPUTS = deepFreeze({
  [SERVICE_PORTAL_COMMANDS.prepare]: ["identity", "approvalRef", "intent"],
  [SERVICE_PORTAL_COMMANDS.claim]: ["identity", "approvalRef"],
  [SERVICE_PORTAL_COMMANDS.accept]: ["identity", "approvalRef", "response"],
  [SERVICE_PORTAL_COMMANDS.status]: ["identity", "approvalRef"],
  [SERVICE_PORTAL_COMMANDS.readback]: ["identity", "approvalRef"]
});
var SERVICE_PORTAL_HOST_ACTIONS = deepFreeze([
  "ServicePortal/Create",
  "ServicePortal/Info/Update",
  "ServicePortal/Groups/Update",
  "ServicePortal/Resources/Update",
  "ServicePortal/Permissions/Update",
  "ServicePortal/LoginAuths/Update"
]);
var ServicePortalCliAdapter = class {
  #store;
  #catalog;
  #allowedScopes;
  constructor(directory2, host, catalog, allowedScopes) {
    this.#store = new ServicePortalIntentStore(directory2, host);
    this.#catalog = catalog;
    this.#allowedScopes = normalizedScopes(allowedScopes);
  }
  async execute(command, raw2, signal) {
    const fields = SERVICE_PORTAL_COMMAND_INPUTS[command];
    requireValue(fields, "ServicePortalCommandUnavailable", "command");
    assertJson(raw2);
    const input2 = deepFreeze(structuredClone(exact(raw2, fields, [], "input")));
    const identity2 = input2.identity;
    checkIdentity(identity2);
    const approvalRef = text(input2.approvalRef, "approvalRef");
    const fixed = { identity: identity2, approvalRef };
    switch (command) {
      case SERVICE_PORTAL_COMMANDS.prepare:
        return this.#store.prepare({
          ...fixed,
          catalog: this.#catalog,
          allowedScopes: this.#allowedScopes,
          intent: input2.intent
        }, signal);
      case SERVICE_PORTAL_COMMANDS.claim:
        return this.#store.claim({ ...fixed, catalog: this.#catalog, allowedScopes: this.#allowedScopes }, signal);
      case SERVICE_PORTAL_COMMANDS.accept: {
        const response2 = input2.response;
        requireValue(response2 === null || typeof response2 === "object" && !Array.isArray(response2), "InvalidPortalMcpResponse", "response");
        return this.#store.accept(identity2, approvalRef, response2);
      }
      case SERVICE_PORTAL_COMMANDS.status:
        return this.#store.status(identity2, approvalRef);
      case SERVICE_PORTAL_COMMANDS.readback:
        return this.#store.readback(identity2, approvalRef, signal);
      default:
        throw new Error("ServicePortalCommandUnavailable");
    }
  }
};

// dist/runtime/app-settings-host.js
function hashJson2(value) {
  assertJson(value);
  return contentHash(value);
}
function checkedSection(section) {
  requireValue(["app-info", "layout", "styles", "user-groups", "metadata", "tags"].includes(section), "AppSettingsSectionUnsupported", "section");
  return section;
}
function fixedIntent(intent) {
  assertJson(intent);
  const fixed = deepFreeze(structuredClone(intent));
  exact(fixed, ["section", "data", "planRef"], [], "intent");
  checkedSection(fixed.section);
  exact(fixed.planRef, ["revisionId", "nodeId"], [], "planRef");
  text(fixed.planRef.revisionId, "revisionId");
  text(fixed.planRef.nodeId, "nodeId");
  object(fixed.data, "data");
  return fixed;
}
function standaloneIntent(intent) {
  assertJson(intent);
  const fixed = deepFreeze(structuredClone(intent));
  exact(fixed, ["section", "data"], [], "intent");
  requireValue(fixed.section === "app-info" || fixed.section === "layout", "StandaloneAppSettingsSectionUnsupported", "section");
  object(fixed.data, "data");
  return fixed;
}
function appSettingsIntentHash(intent) {
  return hashJson2("planRef" in intent ? fixedIntent(intent) : standaloneIntent(intent));
}
function scopedResult(value, scope2, section) {
  const data3 = object(value, "appSettingsResult"), actual = object(data3.scope, "scope");
  requireValue(data3.section === section && actual.appId === scope2.appId && actual.listSetId === scope2.applicationId && actual.appCategory === `${scope2.appId}_${scope2.applicationId}`, "AppSettingsReceiptScopeMismatch", "scope");
  return data3;
}
async function readAppSettings(host, input2, section, signal) {
  const scope2 = fixedAppEngineScope(input2), request = deepFreeze({ tool: "get_app_settings", arguments: { section: checkedSection(section) } });
  const contractHash = sha256(host.verifiedContractHash), bindingHash = hashJson2({ scope: scope2, request, contractHash });
  signal?.throwIfAborted();
  const response2 = await host.readAuthorizedSettings(scope2, request, bindingHash, signal);
  signal?.throwIfAborted();
  requireValue(response2.bindingHash === bindingHash, "AppSettingsReadBindingMismatch", "response");
  if (response2.result.status === "Rejected" && response2.result.error?.code === "access_denied")
    throw new Error("PermissionDenied");
  requireValue(response2.result.status === "Completed", "AppSettingsReadUnconfirmed", "response");
  const result = structuredClone(response2.result.content);
  assertJson(result);
  const data3 = scopedResult(result, scope2, section);
  requireValue(Object.hasOwn(data3, "data"), "AppSettingsReadUnconfirmed", "data");
  return deepFreeze(result);
}
function executeApprovedAppSettings(host, input2, signal) {
  return executeAppSettings(host, input2, deepFreeze({ tool: "save_app_settings", arguments: fixedIntent(input2.intent) }), signal);
}
function executeApprovedStandaloneAppSettings(host, input2, signal) {
  return executeAppSettings(host, input2, deepFreeze({ tool: "update_app_settings", arguments: standaloneIntent(input2.intent) }), signal);
}
async function prepareAppSettings2(host, input2, request, signal) {
  const scope2 = fixedAppEngineScope(input2.scope), intent = request.arguments, approvalRef = text(input2.approvalRef, "approvalRef");
  const resourceScopes = normalizedScopes(input2.allowedScopes), catalog = input2.catalog, contractHash = sha256(host.verifiedContractHash);
  requireValue(matchesMcpEndpoint(scope2.identity), "AppSettingsHostEnvironmentUnsupported", "identity");
  const authority = await openCurrentResourceAuthority(catalog, signal), resources = [];
  for (const path2 of APPROVED_APP_SETTINGS_INPUT_REQUIREMENTS) {
    const schema = await authority.read(path2, resourceScopes, signal);
    requireValue(schema.kind === "Schema", "AppSettingsSchemaSourceMismatch", path2);
    resources.push({ relativePath: path2, content: schema.content, contentHash: schema.contentHash, kind: "Schema" });
  }
  const failure = completeAppSettingsInputFailure(intent.section, intent.data, resources, false);
  requireValue(failure === null, "AppSettingsInputInvalid", "data");
  const approval = deepFreeze({ ...scope2, approvalRef, resourceScopes, contractHash, intentHash: hashJson2(intent), publicationHash: sha256(authority.release.manifestSha256) });
  const bindingHash = hashJson2({ approval, request });
  const preparation = deepFreeze({ status: "OfflineHardValidated", approval, request, bindingHash });
  const checkAuthority = () => requireValue(catalog.lock === authority.release, "AppSettingsAuthorityChanged", "approval");
  return { preparation, checkAuthority };
}
function settingId(scope2, section) {
  return `${scope2.appId}_${scope2.applicationId}:${section}`;
}
async function executeAppSettings(host, input2, request, signal) {
  const { preparation, checkAuthority } = await prepareAppSettings2(host, input2, request, signal);
  const { approval: scope2, bindingHash } = preparation, { section } = request.arguments;
  signal?.throwIfAborted();
  checkAuthority();
  await host.authorizeAppSettings(preparation, signal);
  signal?.throwIfAborted();
  checkAuthority();
  const claim = deepFreeze(structuredClone(await host.claimApprovedSettings(preparation, signal)));
  requireValue(claim.bindingHash === bindingHash, "AppSettingsClaimMismatch", "claim");
  const action = { actionRef: text(claim.actionRef, "actionRef"), bindingHash, automaticReplay: false, automaticReadback: false };
  const unknown2 = () => deepFreeze({ ...action, status: "Unknown" });
  try {
    signal?.throwIfAborted();
    checkAuthority();
    const receipt = await host.invokeClaimedSettings(preparation, claim, signal);
    checkAuthority();
    if (receipt.bindingHash !== bindingHash || receipt.actionRef !== action.actionRef)
      return unknown2();
    const { result } = receipt;
    if (result.status === "Rejected") {
      if (result.error?.code === "access_denied")
        return deepFreeze({ ...action, status: "PermissionDenied" });
      const details = object(result.error?.details, "error.details");
      if (details.section === section && details.writeStatus === "not_written")
        return deepFreeze({ ...action, status: "RejectedNoWrite", code: text(result.error?.code, "error.code") });
    }
    if (result.status === "Completed") {
      const content = scopedResult(result.content, scope2, section), ref = object(content.resourceRef, "resourceRef");
      const verification = content.verification;
      if (content.saved === true && content.status === "completed" && ref.kind === "application-setting" && ref.id === settingId(scope2, section) && typeof content.replayed === "boolean" && (content.replayed ? request.tool === "save_app_settings" && verification === void 0 : verification === "ReadBackVerified" || verification === "HostAcknowledged"))
        return deepFreeze({ ...action, status: "Saved", replayed: content.replayed, verification: verification ?? "PriorProductPlanReceipt" });
    }
  } catch {
    return unknown2();
  }
  return unknown2();
}
async function readBackUnknownAppSettings(host, input2, prior, signal) {
  requireValue(typeof host.inspectUnknownApprovedSettings === "function", "AppSettingsReadbackUnavailable", "host");
  const request = deepFreeze({ tool: "save_app_settings", arguments: fixedIntent(input2.intent) });
  const { preparation, checkAuthority } = await prepareAppSettings2(host, input2, request, signal);
  requireValue(prior.status === "Unknown" && prior.bindingHash === preparation.bindingHash, "AppSettingsReadbackMismatch", "bindingHash");
  const claim = deepFreeze({ actionRef: text(prior.actionRef, "actionRef"), bindingHash: preparation.bindingHash });
  signal?.throwIfAborted();
  checkAuthority();
  const evidence = await host.inspectUnknownApprovedSettings(preparation, claim, signal);
  signal?.throwIfAborted();
  checkAuthority();
  requireValue(evidence.actionRef === claim.actionRef && evidence.bindingHash === claim.bindingHash, "AppSettingsReadbackMismatch", "actionRef");
  if (evidence.savedObject === null)
    return deepFreeze({ ...claim, status: "Inconclusive", automaticReplay: false });
  requireValue(evidence.savedObject.kind === "application-setting" && evidence.savedObject.id === settingId(preparation.approval, request.arguments.section), "AppSettingsReadbackMismatch", "savedObject");
  return deepFreeze({ ...claim, status: "PlanSaved", automaticReplay: false });
}

// dist/runtime/app-component-routing.js
var routes = /* @__PURE__ */ new Map([
  [NativeDesignPlanAgentTypes.ApprovalWorkflow, ["workflow-plan", "workflow", "delegate_to_workflow_agent"]],
  [NativeDesignPlanAgentTypes.ScheduledWorkflow, ["workflow-plan", "workflow", "delegate_to_workflow_agent"]],
  [NativeDesignPlanAgentTypes.Dashboard, ["dashboard-plan", "dashboard", "delegate_to_dashboard_agent"]],
  [NativeDesignPlanAgentTypes.DataList, ["datalist-plan", "datalist", "delegate_to_list_agent"]],
  [NativeDesignPlanAgentTypes.DocumentLibrary, ["datalist-plan", "datalist", "delegate_to_list_agent"]],
  [NativeDesignPlanAgentTypes.FormReport, ["formreport-plan", "formreport", "delegate_to_formreport_agent"]],
  [NativeDesignPlanAgentTypes.DataReport, ["datareport-plan", "datareport", "delegate_to_datareport_agent"]],
  [NativeDesignPlanAgentTypes.AkAgent, ["akagent-plan", "akagent", "delegate_to_akagent"]],
  [NativeDesignPlanAgentTypes.Knowledge, ["app-knowledge-plan", "knowledge", "delegate_to_knowledge_agent"]],
  [NativeDesignPlanAgentTypes.Connection, ["app-connection-plan", "connection", "apply_app_connection"]],
  [NativeDesignPlanAgentTypes.CustomService, ["app-custom-service-plan", "custom-service", "delegate_to_custom_service_agent"]],
  [NativeDesignPlanAgentTypes.ServicePortal, ["app-service-portal-plan", "service-portal", "delegate_to_service_portal_agent"]]
]);
function hash(value) {
  assertJson(value);
  return contentHash(value);
}
var appComponentInventoryTool = "get_app_components";
var inventoryTypes = ["AIAgent", "Copilot", "DataList", "Document", "Dashboard", "ApprovalForm", "FormNewReport", "CustomService"];
function inventoryProperty(parent, key2) {
  requireValue(parent.valueKind === "Object", "InvalidAppComponentInventory", key2);
  const matches6 = [...parent.enumerateObject()].filter((property) => property.name.toLowerCase() === key2);
  requireValue(matches6.length === 1, "InvalidAppComponentInventory", key2);
  return matches6[0].value;
}
async function readAppComponentInventory(host, input2, component, signal) {
  requireValue(inventoryTypes.includes(component), "AppComponentInventoryUnsupported", "component");
  const scope2 = fixedAppEngineScope(input2);
  const declaration = host.declarationHash(appComponentInventoryTool);
  requireValue(declaration, "AppComponentInventoryToolUnavailable", appComponentInventoryTool);
  const declarationHash = sha256(declaration);
  const request = deepFreeze({ tool: appComponentInventoryTool, arguments: { component, appId: scope2.appId, listSetId: scope2.applicationId } });
  const bindingHash = hash({ scope: scope2, request, declarationHash });
  signal?.throwIfAborted();
  const receipt = await host.readScopedComponents(scope2, request, bindingHash, signal);
  signal?.throwIfAborted();
  requireValue(receipt.bindingHash === bindingHash, "AppComponentInventoryBindingMismatch", "receipt");
  if (receipt.status === "PermissionDenied")
    return deepFreeze({ status: "PermissionDenied" });
  requireValue(receipt.status === "Completed", "AppComponentInventoryUnconfirmed", "receipt");
  const response2 = new NativeJsonElement(text(receipt.responseJson, "responseJson"));
  requireValue(inventoryProperty(response2, "success").valueKind === "True", "AppComponentInventoryUnconfirmed", "success");
  const entries = inventoryProperty(response2, "components");
  requireValue(entries.valueKind === "Array", "InvalidAppComponentInventory", "components");
  const ids = /* @__PURE__ */ new Set();
  const components2 = [...entries.enumerateArray()].map((entry) => {
    const key2 = inventoryProperty(entry, "id"), label3 = inventoryProperty(entry, "name");
    const id3 = int64(key2.valueKind === "String" ? key2.getString() : key2.valueKind === "Number" ? key2.getRawText() : null, "component.id");
    const name = text(label3.valueKind === "String" && label3.getString(), "component.name");
    requireValue(name.trim() && !ids.has(id3), "InvalidAppComponentInventory", "components");
    ids.add(id3);
    return { id: id3, name };
  });
  return deepFreeze({ status: "Completed", component, components: components2 });
}
function fixedPlanRef(reference2) {
  exact(reference2, ["revisionId", "nodeId"], [], "planRef");
  return { revisionId: text(reference2.revisionId, "revisionId"), nodeId: text(reference2.nodeId, "nodeId") };
}
function fixedSelection(input2) {
  exact(input2, ["scope", "rootPlanRef", "planRef"], [], "child");
  const scope2 = fixedAppEngineScope(input2.scope), rootPlanRef = fixedPlanRef(input2.rootPlanRef), planRef = fixedPlanRef(input2.planRef);
  requireValue(rootPlanRef.revisionId === planRef.revisionId && rootPlanRef.nodeId !== planRef.nodeId, "AppChildPlanMismatch", "planRef");
  return deepFreeze({ scope: scope2, rootPlanRef, planRef });
}
function expectedIdentity(scope2, kind2, identity2) {
  exact(identity2, ["id", "kind"], [], "resourceRef");
  requireValue(identity2.kind === kind2, "AppChildTargetMismatch", "kind");
  if (kind2 === "service-portal")
    requireValue(identity2.id === `${scope2.appId}_${scope2.applicationId}`, "AppChildTargetMismatch", "id");
  else
    int64(identity2.id, "resourceRef.id");
}
async function resolve8(host, input2, signal) {
  const selection = fixedSelection(input2);
  signal?.throwIfAborted();
  const child3 = structuredClone(await host.resolveApprovedChild(selection, signal));
  signal?.throwIfAborted();
  requireValue(child3 && same23(child3.scope, selection.scope) && same23(child3.planRef, selection.planRef) && same23(child3.rootPlanRef, selection.rootPlanRef), "AppChildApprovalMismatch", "planRef");
  const route2 = routes.get(child3.plannerAgentType);
  requireValue(route2 && route2[0] === child3.kind, "AppChildRouteUnavailable", child3.kind);
  const [, targetKind, tool2] = route2;
  const { operation: operation4, target: target2 } = child3;
  requireValue(operation4 === "create" ? target2 === null : operation4 === "update" ? target2 !== null : operation4 === "delete" && targetKind === "connection" && target2 !== null, "AppChildOperationMismatch", "target");
  if (target2)
    expectedIdentity(selection.scope, targetKind, target2);
  const declarationHash = host.declarationHash(tool2);
  requireValue(declarationHash, "AppChildHostToolUnavailable", tool2);
  const title = text(child3.title, "title");
  requireValue(title.trim() && title.length <= 200, "InvalidAppChildTitle", "title");
  requireValue(Array.isArray(child3.requirements) && child3.requirements.length > 0 && child3.requirements.every((requirement2) => typeof requirement2 === "string" && requirement2.trim()), "InvalidAppChildRequirements", "requirements");
  const requirement = child3.requirements.join("\n\n");
  const args = { planRef: selection.planRef };
  switch (targetKind) {
    case "datalist":
      Object.assign(args, { title, ...target2 ? { listId: target2.id } : {} });
      break;
    case "workflow":
      Object.assign(args, { title, ...target2 ? { workflowId: target2.id } : {} });
      break;
    case "dashboard":
      Object.assign(args, { title, task: requirement, isNew: operation4 === "create", ...target2 ? { dashboardId: target2.id } : {} });
      break;
    case "formreport":
    case "datareport":
      Object.assign(args, { title, operation: operation4, requirement, ...target2 ? { reportId: target2.id } : {} });
      break;
  }
  const material2 = {
    selection,
    request: { tool: tool2, arguments: args },
    approvalHash: sha256(child3.approvalHash),
    targetKind,
    operation: operation4,
    target: target2
  };
  return { preparation: deepFreeze({ ...material2, declarationHash: sha256(declarationHash), bindingHash: hash(material2) }), ready: child3.ready === true };
}
function matchingClaim(actual, expected) {
  return actual.bindingHash === expected.bindingHash && actual.actionRef === expected.actionRef;
}
function interpret(preparation, claim, progress) {
  const common = { ...claim, automaticReplay: false };
  if (progress.state === "Skipped" && preparation.targetKind === "connection" && preparation.operation !== "delete")
    return deepFreeze({ ...common, status: "Skipped" });
  if (progress.state === "Saved" && preparation.operation !== "delete" || progress.state === "Deleted" && preparation.operation === "delete") {
    expectedIdentity(preparation.selection.scope, preparation.targetKind, progress.object);
    requireValue(preparation.target === null || same23(progress.object, preparation.target), "AppChildTargetMismatch", "resourceRef");
    return deepFreeze({ ...common, status: progress.state, object: { ...progress.object } });
  }
  return deepFreeze({ ...common, status: "Unknown" });
}
async function executeApprovedAppChild(host, input2, signal) {
  const { preparation, ready } = await resolve8(host, input2, signal);
  requireValue(ready, "AppChildDependenciesUnconfirmed", preparation.selection.planRef.nodeId);
  signal?.throwIfAborted();
  const received = await host.claimApprovedChild(preparation, signal);
  requireValue(received.bindingHash === preparation.bindingHash, "AppChildClaimMismatch", "bindingHash");
  const claim = deepFreeze({ actionRef: text(received.actionRef, "actionRef"), bindingHash: received.bindingHash });
  const common = { ...claim, automaticReplay: false };
  try {
    signal?.throwIfAborted();
    if (host.declarationHash(preparation.request.tool)) {
      const receipt = await host.invokeClaimedAsAppAgent(preparation, claim, signal);
      if (matchingClaim(receipt, claim)) {
        if (receipt.result.status === "Rejected" && receipt.result.error?.code === "access_denied")
          return deepFreeze({ ...common, status: "PermissionDenied" });
        if (receipt.result.status === "Completed")
          return interpret(preparation, claim, receipt.progress);
      }
    }
  } catch {
    return deepFreeze({ ...common, status: "Unknown" });
  }
  return deepFreeze({ ...common, status: "Unknown" });
}
async function readBackUnknownAppChild(host, input2, prior, signal) {
  const { preparation } = await resolve8(host, input2, signal);
  const { bindingHash, ...legacyMaterial } = preparation;
  requireValue(prior.status === "Unknown" && (prior.bindingHash === bindingHash || prior.bindingHash === hash(legacyMaterial)), "AppChildReadbackMismatch", "bindingHash");
  const claim = deepFreeze({ actionRef: text(prior.actionRef, "actionRef"), bindingHash: prior.bindingHash });
  const evidence = await host.inspectClaimedChild(deepFreeze({ ...preparation, bindingHash: prior.bindingHash }), claim, signal);
  signal?.throwIfAborted();
  requireValue(matchingClaim(evidence, claim), "AppChildReadbackMismatch", "actionRef");
  return interpret(preparation, claim, evidence.progress);
}

// dist/runtime/app-reminder-routing.js
var appListReminderTool = "manage_list_reminders";
function fixedQuery(input2) {
  exact(input2, ["workflowKey"], ["listId"], "query");
  const workflowKey = text(input2.workflowKey, "workflowKey");
  requireValue(workflowKey.trim() === workflowKey, "InvalidAppReminderWorkflowKey", "workflowKey");
  return deepFreeze({ workflowKey, ...Object.hasOwn(input2, "listId") ? { listId: int64(input2.listId, "listId") } : {} });
}
function hash2(value) {
  assertJson(value);
  return contentHash(value);
}
async function queryAppListReminders(host, app, input2, signal) {
  const scope2 = fixedAppEngineScope(app), target2 = fixedQuery(input2), { workflowKey, listId: expectedListId } = target2;
  const declaration = host.declarationHash(appListReminderTool);
  requireValue(declaration, "AppReminderHostToolUnavailable", appListReminderTool);
  const declarationHash = sha256(declaration), bindingHash = hash2({ scope: scope2, target: target2, declarationHash, tool: appListReminderTool });
  signal?.throwIfAborted();
  const resolved = await host.resolveListWorkflow(deepFreeze({ scope: scope2, target: target2, bindingHash }), signal);
  signal?.throwIfAborted();
  requireValue(resolved && same23(resolved.scope, scope2) && resolved.bindingHash === bindingHash, "AppReminderWorkflowUnconfirmed", "scope");
  exact(resolved.target, ["listId", "workflowKey"], [], "target");
  const listId = int64(resolved.target.listId, "listId");
  requireValue(resolved.target.workflowKey === workflowKey && (expectedListId === void 0 || listId === expectedListId), "AppReminderWorkflowMismatch", "target");
  requireValue(host.declarationHash(appListReminderTool), "AppReminderDeclarationChanged", appListReminderTool);
  const material2 = { scope: scope2, target: { workflowKey, listId }, bindingHash };
  const requestHash = hash2(material2), request = deepFreeze({ ...material2, requestHash });
  const receipt = await host.queryListReminders(request, signal);
  signal?.throwIfAborted();
  requireValue(receipt.requestHash === requestHash, "AppReminderReadMismatch", "receipt");
  if (receipt.status === "PermissionDenied")
    return deepFreeze({ status: "PermissionDenied" });
  requireValue(receipt.status === "Completed", "AppReminderQueryUnconfirmed", appListReminderTool);
  const data3 = structuredClone(receipt.data);
  assertJson(data3);
  return deepFreeze({ status: "Completed", target: request.target, data: data3 });
}
var workflowRead = registeredTool("appbuilder_workflow_metadata_get");
var listIndex = registeredTool("appbuilder_list_objects_list");
var bundleRead2 = registeredTool("appbuilder_list_object_get");
var NATIVE_APP_REMINDER_READ_CONTRACTS = deepFreeze({
  [workflowRead]: native_workflow_generated_default.tools[pinnedTool("appbuilder_workflow_metadata_get")].declarationHash,
  [listIndex]: native_bundle_generated_default.tools[pinnedTool("appbuilder_list_objects_list")].declarationHash,
  [bundleRead2]: native_bundle_generated_default.tools[pinnedTool("appbuilder_list_object_get")].declarationHash
});
function nativeListData(body, path2) {
  const envelope = object(body, path2);
  requireValue(envelope.Status === 0, "AppReminderNativeReadFailed", path2);
  return object(envelope.Data, `${path2}.Data`);
}
async function queryNativeAppListReminders(host, app, input2, signal) {
  const scope2 = fixedAppEngineScope(app), query = fixedQuery(input2), { workflowKey } = query;
  const connection3 = connectionOf(scope2.identity), { appId: appId2, applicationId } = scope2;
  requireValue(/^[a-zA-Z0-9_-]{1,200}$/.test(workflowKey), "InvalidAppReminderWorkflowKey", "workflowKey");
  const checkReadAuthority = () => {
    signal?.throwIfAborted();
    requireValue(matchesMcpEndpoint(connection3) && isNativeHost(connection3.host) && same23(host.currentConnection(), connection3), "AppReminderConnectionMismatch", "scope");
    for (const tool2 of [workflowRead, listIndex, bundleRead2]) {
      requireValue(host.declarationHash(tool2), "AppReminderDeclarationChanged", tool2);
    }
  };
  checkReadAuthority();
  await host.authorizeRead(scope2, query, signal);
  const read3 = async (call) => {
    checkReadAuthority();
    const request = deepFreeze(call), declarationHash = NATIVE_APP_REMINDER_READ_CONTRACTS[call.tool];
    const requestHash = hash2({ scope: scope2, query, request, declarationHash });
    const receipt = await host.read(scope2, request, requestHash, signal);
    checkReadAuthority();
    requireValue(receipt.requestHash === requestHash, "AppReminderReadMismatch", request.tool);
    return isMcpPermissionDenied(receipt.response) ? null : { data: parseMcpBody(receipt.response) };
  };
  const denied = { status: "PermissionDenied" };
  const metadataRead = await read3({ tool: workflowRead, arguments: { applicationId, key: workflowKey } });
  if (metadataRead === null)
    return denied;
  requireValue(metadataRead.data !== null, "AppReminderWorkflowUnconfirmed", "workflow");
  const workflow = object(metadataRead.data, "workflow");
  requireValue(workflow.AppId === appId2 && workflow.ListSetId === applicationId && workflow.Key === workflowKey && workflow.WorkflowType === 1, "AppReminderWorkflowMismatch", "workflow");
  const listId = int64(workflow.ListId, "workflow.ListId"), workflowId = int64(workflow.ProcessModelId, "workflow.ProcessModelId");
  requireValue((/* @__PURE__ */ new Set([applicationId, listId, workflowId])).size === 3 && (query.listId === void 0 || query.listId === listId), "AppReminderWorkflowMismatch", "listId");
  const indexRead = await read3({ tool: listIndex, arguments: { applicationId, listId } });
  if (indexRead === null)
    return denied;
  const index = object(indexRead.data, "index"), { Items: items2 } = nativeListData(indexRead.data, "index");
  requireValue(Array.isArray(items2) && (index.TotalCount == null || index.TotalCount === 0 || index.TotalCount === items2.length), "AppReminderMappingUnconfirmed", "index");
  const entries = items2.map((item) => object(item, "index.Item"));
  const matches6 = entries.filter((row) => row.Kind === "WorkflowBundle" && (row.WorkflowKey === workflowKey || row.WorkflowID === workflowId));
  requireValue(matches6.length === 1 && matches6[0]?.WorkflowKey === workflowKey && matches6[0].WorkflowID === workflowId, "AppReminderMappingUnconfirmed", "index");
  const mappingId = int64(matches6[0].ObjectID, "index.ObjectID");
  requireValue(![applicationId, listId, workflowId].includes(mappingId) && (matches6[0].MappingID == null || matches6[0].MappingID === mappingId) && entries.filter((row) => row.ObjectID === mappingId).length === 1, "AppReminderMappingUnconfirmed", "index.MappingID");
  const result = await read3({ tool: bundleRead2, arguments: { applicationId, listId, kind: "WorkflowBundle", objectId: mappingId } });
  if (result === null)
    return denied;
  const bundle = object(nativeListData(result.data, "bundle").WorkflowBundle, "bundle.WorkflowBundle");
  const saved = object(bundle.Workflow, "bundle.Workflow"), mapping = object(bundle.Mapping, "bundle.Mapping");
  requireValue(saved.AppID === appId2 && saved.ListID === listId && saved.ProcModelID === workflowId && saved.Key === workflowKey && saved.WorkflowType === 1 && mapping.ListID === listId && mapping.ID === mappingId && typeof mapping.DefKey === "string" && mapping.DefKey.toUpperCase() === workflowKey.toUpperCase(), "AppReminderBundleMismatch", "bundle");
  requireValue(Array.isArray(bundle.Triggers), "AppReminderTriggerUnconfirmed", "bundle.Triggers");
  const identities2 = /* @__PURE__ */ new Set([applicationId, listId, workflowId, mappingId]);
  const triggers = bundle.Triggers.map((value) => {
    const row = object(value, "trigger"), id3 = int64(row.ID, "trigger.ID");
    const { Type: type3, Status: status } = row, title = row.Title ?? null, rules = row.Rules ?? null;
    requireValue(!identities2.has(id3) && row.ListID === listId && row.CategoryID === mappingId && row.SendType === 16 && (type3 === 1 || type3 === 3 || type3 === 4) && (status === 0 || status === 1) && (title === null || typeof title === "string") && (rules === null || typeof rules === "string"), "AppReminderTriggerMismatch", "trigger");
    identities2.add(id3);
    return { id: id3, listId, mappingId, type: type3, status, title, rules };
  });
  return deepFreeze({ status: "Completed", target: { workflowKey, listId, workflowId, mappingId }, triggers });
}

// dist/runtime/app-chat-copilot.js
function nativeContext(context) {
  const { identity: identity2, appId: appId2, applicationId } = fixedAppEngineScope(context.scope);
  const actionKey = text(context.actionKey, "actionKey");
  requireValue(Number.isSafeInteger(context.attempt) && context.attempt > 0, "BusinessComponentInvalidAttempt", "attempt");
  requireValue(appId2 === 30 || appId2 === 41, "AppChatCopilotUnsupportedApplication", "scope.appId");
  return deepFreeze({ run: identity2, scope: { appId: appId2, applicationId, listSetId: applicationId }, actionKey, attempt: context.attempt });
}
function nativeTarget(application) {
  exact(application, ["AppID", "ListSetID"], [], "TargetApplication");
  const { AppID: appId2, ListSetID: listSetId } = application;
  requireValue(appId2 === 30 || appId2 === 41, "AppChatCopilotUnsupportedApplication", "TargetApplication.AppID");
  return { appId: appId2, listSetId: int64(listSetId, "TargetApplication.ListSetID"), applicationId: listSetId };
}
function stageContext(context, stage) {
  return { ...context, actionKey: `app-chat-copilot:${contentHash([context.actionKey, stage])}` };
}
async function readAppChatResourceDefinition(host, context, input2, signal) {
  exact(input2, ["resourceType", "resourceId"], [], "resourceDefinition");
  const { resourceType } = input2, resourceId = int64(input2.resourceId, "resourceId");
  requireValue(resourceType === "agent" || resourceType === "copilot", "AppChatResourceTypeUnsupported", "resourceType");
  const definition = await host.readComponent(nativeContext(context), resourceType === "agent" ? "AIAgent" : "Copilot", resourceId, signal);
  return deepFreeze({ resourceType, resourceId, definition });
}
async function queryAppChatCopilotDeployments(host, context, input2, signal) {
  exact(input2, [], ["SourceAgentID", "TargetApplication"], "query");
  const source2 = input2.SourceAgentID == null ? void 0 : int64(input2.SourceAgentID, "SourceAgentID");
  requireValue(input2.TargetApplication != null, source2 === void 0 ? "AppChatDeploymentQueryTargetRequired" : "AppChatCrossApplicationDeploymentInventoryUnavailable", "TargetApplication");
  const target2 = nativeTarget(input2.TargetApplication);
  const result = await host.queryAppChatDeployments(nativeContext(context), target2, source2, signal);
  return deepFreeze({ targetApplicationId: target2.applicationId, ...result });
}
function deploymentAccess(input2, target2) {
  exact(input2, ["Mode", "Read"], [], "Access");
  requireValue(Array.isArray(input2.Read), "AppChatDeploymentAccessRequired", "Access.Read");
  for (const principal of input2.Read) {
    exact(principal, ["Kind"], ["ID", "GroupScope", "GroupApplication", "Name"], "Access.Read");
    if (principal.GroupApplication != null)
      exact(principal.GroupApplication, ["AppID", "ListSetID"], [], "Access.Read.GroupApplication");
    requireValue(principal.Name == null || typeof principal.Name === "string", "AppChatDeploymentPrincipalInvalid", "Access.Read.Name");
  }
  const access2 = { Type: "DeploymentAccess", Mode: input2.Mode, Read: input2.Read };
  assertJson(access2);
  assertAkAgentSecretFree(access2);
  validatePermissionConfiguration({ Component: "CopilotDeployment", AppID: target2.appId, ListSetID: target2.listSetId, ID: "1" }, access2);
  return access2;
}
async function deployAppChatCopilot(host, context, input2, options = {}, signal) {
  exact(input2, ["SourceAgentID", "TargetApplication", "Status", "Access"], [], "deploy");
  exact(options, [], ["existingDeploymentId"], "options");
  const native = nativeContext(context), resourceId = int64(input2.SourceAgentID, "SourceAgentID");
  const target2 = nativeTarget(input2.TargetApplication), status = input2.Status;
  requireValue(status === "Disabled" || status === "Enabled", "AppChatDeploymentStatusRequired", "Status");
  const access2 = deepFreeze(structuredClone(deploymentAccess(input2.Access, target2)));
  const management2 = Object.hasOwn(options, "existingDeploymentId") ? { existingDeploymentId: int64(options.existingDeploymentId, "deploymentId") } : void 0;
  const receipts = [];
  let deploymentId;
  let stage = "disabled";
  const result = (resultStatus, code) => deepFreeze({
    status: resultStatus,
    ...deploymentId ? { deploymentId } : {},
    ...code ? { code } : {},
    receipts: [...receipts],
    automaticReplay: false
  });
  function record4(call, outcome) {
    receipts.push({ stage, actionKey: call.actionKey, attempt: call.attempt, requestHash: call.requestHash, outcome: outcome.status });
  }
  try {
    await host.authorizeStandaloneDeployment(native, {
      resourceId,
      target: target2,
      status,
      access: access2,
      ...management2 ? { deploymentId: management2.existingDeploymentId } : {}
    }, signal);
    const disabled = await host.prepareDeployment(stageContext(native, stage), resourceId, target2, management2, signal);
    const placed = await host.submit(disabled, signal);
    record4(disabled, placed);
    if (placed.status !== "Deployed")
      return result(placed.status === "PermissionDenied" ? "Rejected" : "Unknown", "AppChatDeploymentNotConfirmed");
    deploymentId = placed.deploymentId;
    stage = "access";
    const permissions = await host.prepareDeploymentAccess(stageContext(native, stage), resourceId, target2, disabled, access2, signal);
    const applied = await host.submit(permissions, signal);
    record4(permissions, applied);
    if (applied.status !== "Applied")
      return result("Unknown", "AppChatDeploymentAccessNotConfirmed");
    if (status === "Disabled")
      return result("Deployed");
    stage = "enable";
    const enable = await host.prepareEnableDeployment(stageContext(native, stage), resourceId, target2, disabled, permissions, signal);
    const enabled = await host.submit(enable, signal);
    record4(enable, enabled);
    return enabled.status === "Deployed" ? result("Deployed") : result("Unknown", "AppChatDeploymentEnableNotConfirmed");
  } catch (error2) {
    if (receipts.length !== 0)
      return result("Unknown", "AppChatDeploymentPartiallyCompleted");
    signal?.throwIfAborted();
    if (error2 instanceof ProtocolError) {
      if (error2.code === "BusinessComponentAlreadyClaimed" || error2.code === "BusinessComponentClaimMismatch")
        throw error2;
      const failed = ["BusinessComponentHostReadFailed", "BusinessComponentToolUnavailable", "BusinessComponentRegisteredContractMismatch", "BusinessComponentConnectionMismatch"].includes(error2.code);
      return result(failed ? "Failed" : "Rejected", error2.code);
    }
    throw error2;
  }
}
async function readBackAppChatCopilotDeploymentAccess(host, context, accessRequestHash, signal) {
  const native = nativeContext(context);
  const call = await host.restoreClaimedAction(native.run, stageContext(native, "access").actionKey, accessRequestHash);
  requireValue(call?.action.operation === "ConfigureDeploymentAccess" && call.attempt === native.attempt, "AppChatDeploymentAccessClaimMissing", "requestHash");
  return host.reconcileDeploymentAccess(stageContext(native, "manual-access-readback"), call, signal);
}

// dist/runtime/app-chat-direct-routing.js
async function dispatchAppChatDirectRoute(hosts, context, input2, signal) {
  switch (input2.route) {
    case "standaloneCopilotDeploy": {
      exact(input2, ["route", "request"], ["existingDeploymentId"], "route");
      requireValue(hosts.businessComponents, "TrustedHostUnavailable", input2.route);
      const options = Object.hasOwn(input2, "existingDeploymentId") ? { existingDeploymentId: int64(input2.existingDeploymentId, "existingDeploymentId") } : {};
      return deepFreeze({ route: input2.route, ...await deployAppChatCopilot(hosts.businessComponents, context, input2.request, options, signal) });
    }
    case "copilotDeploymentAccessReadback": {
      exact(input2, ["route", "requestHash"], [], "route");
      requireValue(hosts.businessComponents, "TrustedHostUnavailable", input2.route);
      return deepFreeze({ route: input2.route, ...await readBackAppChatCopilotDeploymentAccess(hosts.businessComponents, context, sha256(input2.requestHash), signal) });
    }
    case "listReminderWrite":
      throw new ProtocolError("AppChatListReminderWriteUnavailable", input2.route);
    case "directPortalGrant": {
      exact(input2, ["route", "request"], [], "route");
      requireValue(hosts.portal, "TrustedHostUnavailable", input2.route);
      const request = deepFreeze(structuredClone(input2.request));
      const scope2 = fixedAppEngineScope(context.scope);
      if (request?.operation !== "ReduceExistingOperationBits")
        validateNativePortalGrantMutation(request);
      signal?.throwIfAborted();
      const approval = await hosts.portal.grantApproval({ ...context, scope: scope2 }, request, signal);
      const result = request.operation === "ReduceExistingOperationBits" ? await executeApprovedAppPortalGrantReduction(hosts.portal.execution, scope2, request, approval, signal) : await executeApprovedAppPortalGrantMutation(hosts.portal.execution, scope2, request, approval, signal);
      return deepFreeze({ route: input2.route, status: result.outcome.status, ...result });
    }
    case "portalIntent": {
      exact(input2, ["route", "intent"], [], "route");
      requireValue(hosts.portal?.intentApproval, "TrustedHostUnavailable", input2.route);
      const scope2 = fixedAppEngineScope(context.scope), intent = deepFreeze(structuredClone(input2.intent));
      const applicationId = intent.kind === "Initialize" ? intent.input.applicationId : intent.applicationId;
      requireValue(applicationId === scope2.applicationId, "PortalIntentApplicationScopeMismatch", "applicationId");
      signal?.throwIfAborted();
      const approval = await hosts.portal.intentApproval(context, intent, signal);
      const result = await executeApprovedPortalIntent(hosts.portal.execution, { ...approval, identity: scope2.identity, intent }, signal);
      return deepFreeze({ route: input2.route, status: result.outcome.status, ...result });
    }
    case "portalIntentReadback": {
      exact(input2, ["route", "scope", "preparation", "unknown"], [], "route");
      requireValue(hosts.portal, "TrustedHostUnavailable", input2.route);
      const appScope = fixedAppEngineScope(context.scope), scope2 = deepFreeze(structuredClone(input2.scope));
      requireValue(same23(scope2.identity, appScope.identity) && scope2.applicationId === appScope.applicationId, "PortalUnknownReadbackApplicationScopeMismatch", "scope");
      const result = await readBackUnknownPortalWrite(hosts.portal.execution, scope2, input2.preparation, input2.unknown, signal);
      return deepFreeze({ route: input2.route, ...result });
    }
    case "listReminderQuery": {
      exact(input2, ["route", "query"], [], "route");
      if (hosts.nativeReminders)
        return deepFreeze({ route: input2.route, ...await queryNativeAppListReminders(hosts.nativeReminders, context.scope, input2.query, signal) });
      requireValue(hosts.reminders, "AppReminderHostToolUnavailable", input2.route);
      const route2 = input2.route;
      const reminders = await queryAppListReminders(hosts.reminders, context.scope, input2.query, signal);
      return deepFreeze({ route: route2, ...reminders });
    }
    case "resourceDefinition": {
      exact(input2, ["route", "resourceType", "resourceId"], [], "route");
      requireValue(hosts.businessComponents, "TrustedHostUnavailable", input2.route);
      return deepFreeze({ route: input2.route, ...await readAppChatResourceDefinition(hosts.businessComponents, context, { resourceType: input2.resourceType, resourceId: input2.resourceId }, signal) });
    }
    case "copilotDeploymentQuery": {
      requireValue(hosts.businessComponents, "TrustedHostUnavailable", input2.route);
      if ("query" in input2) {
        exact(input2, ["route", "query"], [], "route");
        return deepFreeze({ route: input2.route, ...await queryAppChatCopilotDeployments(hosts.businessComponents, context, input2.query, signal) });
      }
      const scope2 = fixedAppEngineScope(context.scope);
      const native = {
        run: scope2.identity,
        scope: { applicationId: scope2.applicationId, listSetId: scope2.applicationId, appId: scope2.appId },
        actionKey: context.actionKey,
        attempt: context.attempt
      };
      exact(input2, ["route", "targetApplicationId"], ["sourceCopilotId"], "route");
      const route2 = input2.route, targetApplicationId = int64(input2.targetApplicationId, "targetApplicationId");
      requireValue(targetApplicationId === scope2.applicationId, "AppChatDeploymentTargetScopeMismatch", "targetApplicationId");
      const sourceCopilotId = Object.hasOwn(input2, "sourceCopilotId") ? int64(input2.sourceCopilotId, "sourceCopilotId") : void 0;
      const deployments = await hosts.businessComponents.listDeployments(native, sourceCopilotId, signal);
      return deepFreeze({ route: route2, targetApplicationId, ...deployments });
    }
    default:
      throw new ProtocolError("AppChatDirectRouteUnsupported", "route");
  }
}

// dist/runtime/native-control-schema-references.js
async function resolveNativeControlSchemaReferences(node, resourceCatalog, allowedResourceScopes, cancellationToken, hashContext) {
  if (node instanceof NativeJsonDomObject) {
    const reference2 = node.get("schemaRef");
    if (reference2 instanceof NativeJsonDomValue) {
      const path2 = reference2.getValue(nativeJsonDomTypes.string);
      if (path2 === null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      if (!path2.startsWith("schemas/control/shared/") || path2.includes("..") || path2.includes("\\"))
        throw new NativeChildRuntimeError("InvalidDataException", `Invalid shared control schema reference '${path2}'.`);
      if (resourceCatalog === null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      const document = await resourceCatalog.GetAsync(path2, allowedResourceScopes, cancellationToken);
      if (document === null)
        throw new NativeChildRuntimeError("InvalidDataException", `Shared control schema '${path2}' is unavailable.`);
      const schema = NativeJsonDomNode.parse(document.Content, void 0, {}, hashContext)?.asObject();
      if (schema == null)
        throw new NativeChildRuntimeError("InvalidDataException", `Shared control schema '${path2}' must be an object.`);
      node.set("validationSchema", schema);
    }
    for (const [name, child3] of [...node])
      if (name !== "validationSchema" && child3 !== null)
        await resolveNativeControlSchemaReferences(child3, resourceCatalog, allowedResourceScopes, cancellationToken, hashContext);
  } else if (node instanceof NativeJsonDomArray) {
    for (const child3 of node)
      if (child3 !== null)
        await resolveNativeControlSchemaReferences(child3, resourceCatalog, allowedResourceScopes, cancellationToken, hashContext);
  }
}

// dist/runtime/native-workflow-form-validator.js
var nativeWorkflowFormSchemaPath = "schemas/workflow/form/schema.json";
var nativeWorkflowControlSchemaPrefix = "schemas/control";
var nativeWorkflowFormResourceScopes = ["workflow/form"];
var nativeWorkflowControlResourceScopes = ["control"];
function matches(error2, family, bindings) {
  if (family === "JsonException" && error2 instanceof NativeJsonParseError)
    return true;
  if (error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError || error2 instanceof NativeChildRuntimeError) {
    if (error2.exceptionType === family || family === "JsonException" && error2.exceptionType === "JsonReaderException" || family === "InvalidOperationException" && error2.exceptionType === "ObjectDisposedException")
      return true;
  }
  return bindings.ExceptionIs(error2, family);
}
function jsonException2(message2) {
  throw new NativeJsonSerializerError("JsonException", message2, null, null, null);
}
var NativeWorkflowFormDefinitionValidator = class _NativeWorkflowFormDefinitionValidator extends NativeWorkflowFormPropertyValidator {
  ResourceCatalog;
  Bindings;
  originalSummaries = /* @__PURE__ */ new Map();
  constructor(ResourceCatalog, Bindings, original) {
    super(Bindings);
    this.ResourceCatalog = ResourceCatalog;
    this.Bindings = Bindings;
    if (original)
      visitNativeControlToolTree(original, 0, (node) => {
        const id3 = node.get("id")?.getValue(nativeJsonDomTypes.string);
        if (!id3 || isBuilderWhitespace(id3))
          return;
        const summaries = node.get("type")?.getValue(nativeJsonDomTypes.string) === "list" ? node.get("attrs")?.get("list-fields-summary") : null;
        this.originalSummaries.set(id3, !this.originalSummaries.has(id3) && summaries instanceof NativeJsonDomArray ? summaries : null);
      });
  }
  async ValidateAsync(definition, isNew = false, cancellationToken) {
    if (this.ResourceCatalog === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'resourceCatalog')", null, "resourceCatalog");
    const issues = [];
    let form;
    try {
      form = this.Bindings.DeserializeDefinitionObject(definition, nativeAIJsonStorageOptions) ?? jsonException2("The Form definition must be a JSON object.");
    } catch (exception) {
      if (!matches(exception, "JsonException", this.Bindings) && !matches(exception, "InvalidOperationException", this.Bindings))
        throw exception;
      issues.push(this.Error("FORM_MUST_BE_OBJECT", "$", exception.message));
      return new NativeWorkflowFormValidationResult(issues);
    }
    normalizeNativeNewFormDefinition(form, isNew);
    const formSchemaDocument = await this.ResourceCatalog.GetAsync(nativeWorkflowFormSchemaPath, nativeWorkflowFormResourceScopes, cancellationToken);
    if (formSchemaDocument === null) {
      issues.push(this.Error("FORM_SCHEMA_NOT_FOUND", "$", `Workflow Form schema '${nativeWorkflowFormSchemaPath}' was not found.`));
      return new NativeWorkflowFormValidationResult(issues);
    }
    let formSchema;
    try {
      formSchema = NativeJsonDomNode.parse(formSchemaDocument.Content, void 0, {}, this.Bindings.JsonDomHashContext)?.asObject() ?? jsonException2("The Form schema must be a JSON object.");
    } catch (exception) {
      if (!matches(exception, "JsonException", this.Bindings) && !matches(exception, "InvalidOperationException", this.Bindings))
        throw exception;
      issues.push(this.Error("FORM_SCHEMA_INVALID", "$", exception.message));
      return new NativeWorkflowFormValidationResult(issues);
    }
    const configurations = formSchema.get("configurations");
    if (!(configurations instanceof NativeJsonDomObject)) {
      issues.push(this.Error("FORM_SCHEMA_INVALID", "$", "The Form schema must contain a configurations object."));
      return new NativeWorkflowFormValidationResult(issues);
    }
    this.ValidateDocumentProperties(form, configurations, "$", issues);
    const formDefinition = form.get("formdef");
    if (formDefinition instanceof NativeJsonDomObject) {
      const children = formDefinition.get("children");
      if (children instanceof NativeJsonDomArray)
        await this.ValidateControlsAsync(children, "$.formdef.children", issues, cancellationToken, true);
      else if (children !== null)
        issues.push(this.Error("FORM_CHILDREN_MUST_BE_ARRAY", "$.formdef.children", "The Form definition children property must be an array.", children));
    }
    return new NativeWorkflowFormValidationResult(issues);
  }
  async ValidateControlsAsync(controls, path2, issues, cancellationToken, validateChildSupport = false) {
    for (let index = 0; index < controls.count; index++) {
      this.Bindings.ThrowIfCancellationRequested(cancellationToken);
      const controlPath = `${path2}[${index}]`, control = controls.getAt(index);
      if (!(control instanceof NativeJsonDomObject)) {
        issues.push(this.Error("CONTROL_MUST_BE_OBJECT", controlPath, "A Form control must be a JSON object.", control));
        continue;
      }
      const typeNode = control.get("type"), type3 = typeNode !== null && typeNode.getValueKind() === "String" ? typeNode.getValue(nativeJsonDomTypes.string) : null;
      if (type3 === null || isBuilderWhitespace(type3))
        issues.push(this.Error("CONTROL_TYPE_REQUIRED", `${controlPath}['type']`, "A Form control must contain a non-empty type.", control));
      else
        await this.ValidateControlAsync(control, type3, controlPath, issues, cancellationToken, validateChildSupport);
      const children = control.get("children");
      if (children instanceof NativeJsonDomArray)
        await this.ValidateControlsAsync(children, `${controlPath}['children']`, issues, cancellationToken, validateChildSupport);
      else if (children !== null)
        issues.push(this.Error("CONTROL_CHILDREN_MUST_BE_ARRAY", `${controlPath}['children']`, "A control children property must be an array.", children));
    }
  }
  async ValidateControlAsync(control, type3, path2, issues, cancellationToken, validateChildSupport = false) {
    const schemaType = type3 === null ? null : canonicalFormControlType(type3), schemaPath = `${nativeWorkflowControlSchemaPrefix}/${schemaType ?? ""}/schema.json`;
    const schemaDocument = await nativeListObject(this.ResourceCatalog).GetAsync(schemaPath, nativeWorkflowControlResourceScopes, cancellationToken);
    if (schemaDocument === null)
      return;
    let schema;
    try {
      schema = NativeJsonDomNode.parse(schemaDocument.Content, void 0, {}, this.Bindings.JsonDomHashContext)?.asObject() ?? jsonException2("The control schema must be a JSON object.");
    } catch (exception) {
      if (!matches(exception, "JsonException", this.Bindings) && !matches(exception, "InvalidOperationException", this.Bindings))
        throw exception;
      issues.push(this.Error("CONTROL_SCHEMA_INVALID", path2, exception.message, control));
      return;
    }
    await resolveNativeControlSchemaReferences(schema, this.ResourceCatalog, nativeWorkflowControlResourceScopes, cancellationToken, this.Bindings.JsonDomHashContext);
    const controlTypes2 = schema.get("control_types");
    if (controlTypes2 instanceof NativeJsonDomArray) {
      let supported = false;
      for (const item of controlTypes2) {
        const value = item?.getValue(nativeJsonDomTypes.string);
        if (value === null || value === void 0 ? schemaType === null : schemaType !== null && ordinalIgnoreCaseKey(value) === ordinalIgnoreCaseKey(schemaType)) {
          supported = true;
          break;
        }
      }
      if (!supported)
        issues.push(this.Error("CONTROL_TYPE_MISMATCH", `${path2}['type']`, `Control type '${type3 ?? ""}' is not supported by schema '${schemaPath}'.`, control.get("type")));
    }
    const configurations = schema.get("configurations");
    if (configurations instanceof NativeJsonDomObject) {
      let validationControl;
      try {
        validationControl = prepareNativeLegacyFormControlForValidation(control, this.Bindings, configurations, this.originalSummaries.size ? this.originalSummaries : void 0);
      } catch (exception) {
        if (!matches(exception, "InvalidDataException", this.Bindings))
          throw exception;
        issues.push(this.Error("CONTROL_LEGACY_INVALID", path2, exception.message, control));
        return;
      }
      this.ValidateDocumentProperties(validationControl, configurations, path2, issues);
      if (validateChildSupport && control.get("children") instanceof NativeJsonDomArray && control.get("children").count > 0 && configurations.get("children") === null)
        issues.push(this.Error("CONTROL_CHILDREN_UNSUPPORTED", `${path2}['children']`, `Control type '${type3 ?? ""}' does not support children.`));
    }
  }
  async ValidateControlSubtreeAsync(definition, cancellationToken, original) {
    const validator = original ? new _NativeWorkflowFormDefinitionValidator(this.ResourceCatalog, this.Bindings, original) : this;
    const controls = new NativeJsonDomArray([this.Bindings.DeserializeDefinitionNode(definition, nativeAIJsonStorageOptions)], void 0, this.Bindings.JsonDomHashContext);
    const issues = validateNativeFormControlStructure(controls, "$", true).map((message2) => this.Error("CONTROL_STRUCTURE_INVALID", "$", message2));
    await validator.ValidateControlsAsync(controls, "$", issues, cancellationToken, true);
    return new NativeWorkflowFormValidationResult(issues);
  }
};

// dist/runtime/native-validate-form-tool.js
function* workflowControls(node) {
  if (node instanceof NativeJsonDomArray) {
    for (const child3 of node)
      yield* workflowControls(child3);
  } else if (node instanceof NativeJsonDomObject) {
    yield node;
    const children = node.get("children");
    if (children instanceof NativeJsonDomArray)
      yield* workflowControls(children);
  }
}
function formControls(definition) {
  const form = definition instanceof NativeJsonDomObject ? definition.get("formdef") : null;
  return workflowControls(form instanceof NativeJsonDomObject ? form.get("children") : null);
}
async function validateNativeWorkflowFormBindingsBeforeSave(definition, listFrame, variables, bindings, lists, signal) {
  signal?.throwIfAborted();
  const parsed = NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, bindings.JsonDomHashContext);
  return validateBindings(definition, parsed, listFrame, variables, bindings, lists, signal);
}
async function validateBindings(definition, parsed, listFrame, variables, bindings, lists, signal) {
  const lookupIssues = await validateNativeLookupListBindings([...formControls(parsed)], variables, lists, signal);
  signal?.throwIfAborted();
  return [
    ...validateNativeWorkflowFormListFieldBindings(definition, listFrame, variables, bindings),
    ...validateNativeWorkflowFormFilterBindings(definition, variables),
    ...lookupIssues
  ];
}
var issuesType = { kind: "object", name: "System.Object", members: [
  { name: "issues", type: { kind: "array", element: nativeWorkflowFormValidationIssueJsonType } }
] };
function rejectNativeWorkflowFormValidation(issues, stage) {
  const summary = stage === "binding" ? issues.map((issue4) => `${issue4.Path}: ${issue4.Message}`).join("; ") : "Workflow form validation failed: " + issues.slice(0, 20).map((issue4) => {
    const fragment = issue4.Fragment?.getRawText() ?? "<unavailable>";
    const schema = issue4.SchemaPath ? ` SchemaPath=${issue4.SchemaPath}` : "";
    return `${issue4.Path} [${issue4.Code}] ${issue4.Message} Fragment=${fragment}${schema}`;
  }).join("; ");
  return NativeToolExecutionResult.Reject("form_validation_failed", summary, new NativeJsonElement(serializeNativeJson({ issues: issues.map((issue4) => ({ ...issue4 })) }, issuesType, nativeAIJsonStorageOptions), { maxDepth: nativeAIJsonStorageOptions.maxDepth }));
}
function createNativeValidateFormHandler(bindings) {
  return async (_isNew = false, signal) => {
    signal?.throwIfAborted();
    const form = bindings.AgentContext.GetRequired(bindings.ContextType);
    const definition = form.State.Definition;
    if (definition === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Workflow form definition must be initialized before validation.");
    const scope2 = form.Requirements.ContextScope;
    const workflowFrame = [...scope2.Frames].reverse().find((frame2) => frame2.Kind === "workflow");
    const variables = workflowFrame === void 0 ? null : readNativeFormulaWorkflowFrame(workflowFrame)?.Variables ?? null;
    const parsed = NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, bindings.JsonDomHashContext);
    if (!(parsed instanceof NativeJsonDomObject))
      throw new NativeChildRuntimeError("InvalidDataException", "Workflow Form definition must contain a JSON object.");
    const bindingIssues = await validateBindings(definition, parsed, NativeFormSectionSupport.TryGetListFrame(scope2), variables, bindings, bindings.DataLists, signal);
    if (bindingIssues.length)
      return rejectNativeWorkflowFormValidation(bindingIssues, "binding");
    removeNativeEmptyFormTemplatePlaceholders(parsed);
    for (const control of formControls(parsed))
      normalizeNativeLookupListMultiple(control);
    const normalized = bindings.SerializeDefaultNodeToElement(parsed);
    signal?.throwIfAborted();
    await bindings.AgentContext.SetDefinitionAsync(normalized, signal);
    const result = await new NativeWorkflowFormDefinitionValidator(bindings.ResourceCatalog, bindings.FormValidatorBindings).ValidateAsync(normalized, false, signal);
    signal?.throwIfAborted();
    if (!result.IsValid) {
      bindings.Logger.LogWarning("Workflow form validation failed. ErrorCount={ErrorCount}", result.Issues.length);
      return rejectNativeWorkflowFormValidation(result.Issues, "schema");
    }
    bindings.Logger.LogInformation("Workflow form validation passed.");
    return NativeToolExecutionResult.CompleteAgent("Workflow form validation passed.", "Validation passed.", { message: "Validation passed.", validated: { formProperties: true, controls: true } });
  };
}
var nativeValidateFormParameters = [
  {
    Name: "isNew",
    ClrType: "System.Boolean",
    Optional: true,
    DefaultValue: false,
    Description: "Whether this is validating a newly created Form. Empty template placeholders are removed for both new and existing Forms."
  },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Optional: true, Description: null }
];
var NativeValidateFormTool = class _NativeValidateFormTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "validate_form";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeValidateFormTool.ToolName;
  }
  get EventDisplayName() {
    return "Validate Form";
  }
  get Description() {
    return "Validate documented workflow Form properties and control properties. On failure, return each issue with its JSON path, invalid fragment, schema location, and suggested fix.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeValidateFormHandler(this.bindings.GetExecutionBindings(context)), nativeValidateFormParameters);
  }
};
function createNativeWorkflowFormValidationBinding(platform, createBinding) {
  return createBinding(new NativeValidateFormTool(platform).CreateRegistration(), ["WorkflowFormAgent"]);
}

// dist/runtime/native-workflow-designer-control-bridge.js
var agent = "FormControlAgent";
var artifactType = "workflow-control-definition";
var unavailable = () => ({ error: NativeToolExecutionResult.Reject("designer_child_bridge_unavailable", "This host has no validated Workflow Designer bridge for this target.") });
var removedProperties = (before, after, prefix2 = "") => [...before].flatMap(([key2, old]) => {
  const path2 = `${prefix2}/${key2.replace(/~/g, "~0").replace(/\//g, "~1")}`;
  const next = after.get(key2);
  return !after.containsKey(key2) ? [path2] : old instanceof NativeJsonDomObject && next instanceof NativeJsonDomObject ? removedProperties(old, next, path2) : [];
});
function changedProperties(before, after) {
  const patch = new NativeJsonDomObject(void 0, after.options, after.hashContext);
  for (const [key2, next] of after) {
    const previous = before.get(key2);
    if (before.containsKey(key2) && NativeJsonDomNode.deepEquals(previous, next))
      continue;
    if (previous instanceof NativeJsonDomObject && next instanceof NativeJsonDomObject) {
      const nested = changedProperties(previous, next);
      if (nested.count > 0)
        patch.set(key2, nested);
    } else
      patch.set(key2, next?.deepClone() ?? null);
  }
  return patch;
}
function createNativeWorkflowDesignerControlBridge(context, bindings, otherTargets) {
  const hash3 = bindings.builder.Bindings.JsonDomHashContext;
  const parse2 = (value) => NativeJsonDomNode.parse(value.getRawText(), void 0, {}, hash3)?.asObject() ?? null;
  const text26 = (value, key2) => {
    const property = value.tryGetProperty(key2);
    return property?.valueKind === "String" ? property.getString() : null;
  };
  return {
    async Prepare(state2, original, signal) {
      const target2 = state2.Target;
      if (target2?.Kind !== "control" || state2.ReplacementType !== null)
        return otherTargets?.Prepare(state2, original, signal) ?? unavailable();
      signal?.throwIfAborted();
      const id3 = target2.Id, formId = target2.FormId, controlType = text26(original, "type"), requirement = state2.Requirement;
      if (!id3 || !formId || !controlType?.trim() || !requirement?.trim() || text26(original, "id") !== id3 || original.tryGetProperty("formID") !== void 0 && text26(original, "formID") !== formId)
        return { error: NativeToolExecutionResult.Reject("IDENTITY_MISMATCH", "The control read does not match its identity, type and containing Form.") };
      if (!context.ResourceCatalog)
        return unavailable();
      const frame2 = bindings.CurrentFrame(), pages = frame2.Pages?.filter((page2) => page2?.Id === formId);
      const page = pages?.length === 1 ? pages[0] : null;
      if (!page)
        return { error: NativeToolExecutionResult.Reject("OBJECT_NOT_FOUND", "The containing Form is absent from the Workflow context.") };
      if (!context.AgentDefinition.ChildAgents.some((binding2) => binding2.Enabled && binding2.AgentType === agent))
        return { error: NativeToolExecutionResult.Reject("designer_child_not_authorized", "The Workflow Designer entry point did not authorize the control child.") };
      if (context.AgentRegistry.GetRequired(agent).OutputArtifactType !== artifactType)
        return { error: NativeToolExecutionResult.Reject("designer_artifact_type_mismatch", "The control child declares an unsupported artifact.") };
      const canonical = canonicalFormControlType(controlType);
      if (isNativeFormAnalyticsControlType(canonical))
        return { error: NativeToolExecutionResult.Reject("workflow_form_analytics_unsupported", "Workflow Forms do not support analytics controls.") };
      try {
        const prepared2 = prepareNativeLegacyFormControlForEdit(parse2(original), bindings.legacy);
        const intent = bindings.builder.CreateControlAgentIntent("update", canonical, requirement);
        intent.set("targetControlId", NativeJsonDomValue.create(id3, nativeJsonDomTypes.string, void 0, hash3));
        intent.set("existingControl", prepared2.deepClone());
        const request = await bindings.builder.PrepareControlAgentRequestAsync(canonical, intent, publishNativeFormControlNode(prepared2), signal, id3, frame2.Variables);
        const form = {
          ...createNativeContextFrame("workflow.form", formId),
          Data: new NativeJsonElement(writeNativeWorkflowFormContextFrame({ Id: formId, Title: page.Title, Type: page.Type }))
        };
        return {
          request: {
            ...request,
            DisplayTitle: "Edit designer control",
            StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan,
            ResumeData: null,
            AdditionalContextFrames: [form, ...request.AdditionalContextFrames ?? []]
          },
          child: {
            AgentType: agent,
            ArtifactType: artifactType,
            TargetKey: id3,
            DraftVersion: null,
            OriginalDefinition: original,
            FormId: formId,
            ControlType: controlType,
            ControlOnly: true,
            ReplacementType: null,
            ApprovedRequest: requirement
          }
        };
      } catch (error2) {
        signal?.throwIfAborted();
        if (!(error2 instanceof NativeChildRuntimeError))
          throw error2;
        return { error: NativeToolExecutionResult.Reject("designer_control_preparation_failed", error2.message) };
      }
    },
    async Complete(state2, resume, signal) {
      const scope2 = state2.Child;
      if (scope2?.AgentType !== agent || !scope2.ControlOnly || scope2.ReplacementType !== null)
        return otherTargets?.Complete(state2, resume, signal) ?? unavailable();
      signal?.throwIfAborted();
      const child3 = resume.ChildResults[0], artifact = child3?.Artifact;
      if (!artifact || artifact.RunId !== child3.Task.RunId || artifact.ArtifactType !== artifactType || artifact.SchemaVersion !== "1.0" || artifact.ContentHash !== contentDigest(artifact.Content))
        return { error: NativeToolExecutionResult.Reject("designer_artifact_type_mismatch", "The control artifact does not belong to the authorized child.") };
      let definition;
      try {
        definition = new NativeJsonElement(artifact.Content, { maxDepth: 224 });
      } catch (error2) {
        if (!(error2 instanceof NativeJsonParseError))
          throw error2;
        return { error: NativeToolExecutionResult.Reject("designer_artifact_type_mismatch", "The control artifact is not a valid JSON definition.") };
      }
      if (definition.valueKind !== "Object" || text26(definition, "id") !== scope2.TargetKey || !scope2.ControlType || text26(definition, "type") !== canonicalFormControlType(scope2.ControlType) || definition.tryGetProperty("formID") !== void 0 && text26(definition, "formID") !== scope2.FormId)
        return { error: NativeToolExecutionResult.Reject("designer_control_identity_mismatch", "The control artifact changed its identity, type or containing Form.") };
      const original = parse2(scope2.OriginalDefinition);
      const validation2 = await bindings.validator.ValidateControlSubtreeAsync(definition, signal, original);
      if (!validation2.IsValid)
        return { error: NativeToolExecutionResult.Reject("designer_control_validation_failed", "The control failed the existing validator.", { issues: validation2.Issues }) };
      const replacement = parse2(definition);
      if (!NativeJsonDomNode.deepEquals(original.get("parentCol"), replacement.get("parentCol")))
        return { error: NativeToolExecutionResult.Reject("INVALID_STRUCTURE", "Use a Form edit to change the target control’s external placement.") };
      const omit = ["id", "type", "formID", "parentCol"];
      if (NativeJsonDomNode.deepEquals(original.get("children"), replacement.get("children")))
        omit.push("children");
      for (const key2 of omit) {
        original.remove(key2);
        replacement.remove(key2);
      }
      const target2 = { kind: "control", formID: scope2.FormId, id: scope2.TargetKey };
      const unsetPaths = removedProperties(original, replacement);
      const patch = changedProperties(original, replacement);
      return { changes: new NativeJsonElement(`[{"op":"upsert","target":${JSON.stringify(target2)},"value":${patch.toJsonString()},"unsetPaths":${JSON.stringify(unsetPaths)}}]`, { maxDepth: 224 }), validation: null };
    }
  };
}

// dist/runtime/application-role-scope.js
function hashJson3(value) {
  assertJson(value);
  return contentHash(value);
}
function applicationRoleRead(application, context) {
  exact(application, ["AppID", "ListSetID"], [], "application");
  requireValue(context.agentType === "AppChatAgent", "ApplicationRoleChatRequired", "context");
  return nativeComponentPermissionRead(application, { Component: "Application", ID: application.ListSetID }, context);
}
function applicationRoleReadHash(request) {
  return hashJson3(request);
}
function applicationRoleIntentHash(intent) {
  return hashJson3(intent);
}
function roleApproval(adapter, input2, request) {
  const { intent, stepKey, attempt } = input2;
  return deepFreeze({
    identity: adapter.identity,
    application: intent.application,
    stepKey: text(stepKey, "stepKey"),
    attempt,
    approvalRef: text(input2.approvalRef, "approvalRef"),
    intentHash: applicationRoleIntentHash(intent),
    toolHash: request.toolHash
  });
}
async function prepareScopedApplicationRoles(adapter, store, host, input2, signal) {
  const fixed = deepFreeze(structuredClone(input2));
  const { intent, declarations, stepKey, attempt, revision: revision2 } = fixed;
  exact(intent, ["application", "context", "approved", "changes"], [], "intent");
  requireValue(Number.isSafeInteger(attempt) && attempt > 0, "InvalidApplicationRoleAttempt", "attempt");
  validateNativeComponentPermissionTools(declarations);
  const request = applicationRoleRead(intent.application, intent.context), identity2 = adapter.identity;
  validatePermissionDirectSave(intent.context.agentType, intent.context.parentRunId, intent.context.rootMessageId, intent.context.chatId);
  const scope2 = roleApproval(adapter, fixed, request);
  requireValue(adapter.publication.parameters.appId === intent.application.AppID, "ApplicationRolePublicationMismatch", "application");
  const run = await store.loadRun(identity2.runId), step = run.steps.find((record4) => record4.definition.stepKey === stepKey);
  requireValue(run.revision === revision2 && same23(run.identity, identity2) && !run.cancelled && step?.definition.objectKind === "ComponentPermissions" && same23(step.definition.target, { applicationId: intent.application.ListSetID, appId: intent.application.AppID, component: "Application", componentId: intent.application.ListSetID }), "ApplicationRoleStepMismatch", "step");
  const state2 = currentAttempt(step);
  requireValue(state2.state === "Pending" && state2.attempt === attempt, "ApplicationRoleStepNotPending", "attempt");
  const connectionHash = portalConnectionHash(connectionOf(identity2)), requestHash = applicationRoleReadHash(request);
  const base2 = { scope: intent.application, target: { Component: "Application", ID: intent.application.ListSetID }, context: intent.context };
  const read3 = (observed) => {
    requireValue(observed.connectionHash === connectionHash && observed.requestHash === requestHash, "ApplicationRoleReadMismatch", "application");
    requireValue(!isMcpPermissionDenied(observed.response), "PermissionDenied", "application");
    const body = parseMcpBody(observed.response);
    const source2 = observed.response.content?.find((part) => part.type === "text")?.text ?? JSON.stringify(body);
    const dto3 = deserializePermissionJson(source2, "ComponentPermissionSnapshot", "web");
    const permissions = JSON.parse(serializePermissionJson(dto3, "ComponentPermissionSnapshot", "wire"));
    validateComponentPermissionSnapshot(request.target, permissions, false);
    requireValue(permissions.Configuration.Type === "ApplicationRoles", "ApplicationRoleConfigurationRequired", "application");
    return new Map(permissions.Configuration.DirectGrants.map((grant) => [permissionPrincipalKey(grant.Principal), grant]));
  };
  const approved = read3(intent.approved), approvedChanges = /* @__PURE__ */ new Map();
  requireValue(Array.isArray(intent.changes) && intent.changes.length > 0, "ApplicationRoleChangesRequired", "changes");
  for (const change of intent.changes) {
    exact(change, ["principal", "role"], [], "change");
    exact(change.principal, ["Kind"], ["ID", "GroupScope", "GroupApplication"], "principal");
    if (change.principal.GroupApplication != null)
      exact(change.principal.GroupApplication, ["AppID", "ListSetID"], [], "principal.GroupApplication");
    validatePermissionPrincipal(request.target, change.principal);
    requireValue(change.principal.Kind !== "Everyone" && (change.role === null || ["Read", "Write", "Manage"].includes(change.role)), "ApplicationRoleChangeUnsupported", "change");
    const key2 = permissionPrincipalKey(change.principal);
    requireValue(!approvedChanges.has(key2) && (approved.get(key2)?.Role ?? null) !== change.role, "ApplicationRoleDeltaInvalid", "changes");
    approvedChanges.set(key2, change);
  }
  signal?.throwIfAborted();
  await host.authorizeRoleChanges(scope2, intent, signal);
  signal?.throwIfAborted();
  const observation = deepFreeze(structuredClone(await host.readAuthorizedRoles(scope2, request, signal)));
  const latest = read3(observation);
  let modified = false;
  for (const [key2, change] of approvedChanges) {
    const current = latest.get(key2), role = current?.Role ?? null;
    requireValue(role === (approved.get(key2)?.Role ?? null) || role === change.role, "ApplicationRoleBaselineConflict", "changes");
    if (role === change.role)
      continue;
    if (change.role === null)
      latest.delete(key2);
    else
      latest.set(key2, { Principal: current?.Principal ?? change.principal, Role: change.role });
    modified = true;
  }
  requireValue(modified, "ApplicationRoleNoChange", "changes");
  return adapter.prepare(store, revision2, stepKey, attempt, {
    ...base2,
    baseline: observation.response,
    changes: { DirectGrants: [...latest.values()] }
  }, declarations, signal);
}
function boundStoreObservation(observation, action, requestHash) {
  const fixed = deepFreeze(structuredClone(observation));
  requireValue(fixed.actionRef === action.actionRef && fixed.requestHash === requestHash && fixed.connectionHash === portalConnectionHash(connectionOf(action.identity)), "ApplicationRoleReceiptMismatch", "observation");
  return fixed.response;
}
async function executeScopedApplicationRoles(adapter, store, host, input2, signal) {
  const fixed = deepFreeze(structuredClone(input2)), { stepKey, attempt, intent } = fixed;
  const prepared2 = await prepareScopedApplicationRoles(adapter, store, host, fixed, signal);
  const request = await adapter.restore(store, prepared2.revision, stepKey, attempt, signal);
  const approval = roleApproval(adapter, fixed, applicationRoleRead(intent.application, intent.context));
  await host.authorizeRoleWrite(approval, request, signal);
  signal?.throwIfAborted();
  const handoff2 = await adapter.handoff(store, prepared2.revision, stepKey, attempt, signal);
  const claim = await adapter.dispatchGate(store, handoff2.run.revision, handoff2.action, signal);
  const action = deepFreeze(claim.action), requestHash = claim.request.requestHash;
  const evidence = { action, requestHash, automaticReplay: false, automaticReadback: false };
  try {
    signal?.throwIfAborted();
    const observed = await host.dispatchClaimedRoles(approval, action, deepFreeze(claim.call), signal);
    const response2 = boundStoreObservation(observed, action, requestHash);
    const accepted = await adapter.acceptResponse(store, claim.run.revision, action, response2);
    const result = currentAttempt(accepted.run.steps.find((step) => step.definition.stepKey === stepKey)).result;
    return deepFreeze({ ...evidence, status: result.status, revision: accepted.run.revision, result });
  } catch {
    return deepFreeze({ ...evidence, status: "Unknown", revision: claim.run.revision });
  }
}
async function readBackUnknownScopedApplicationRoles(adapter, store, host, input2, signal) {
  const fixed = deepFreeze(structuredClone(input2)), { action, revision: revision2 } = fixed;
  const run = await store.loadRun(adapter.identity.runId), step = run.steps.find((record4) => record4.definition.stepKey === action.stepKey);
  requireValue(run.revision === revision2 && same23(run.identity, adapter.identity) && !run.cancelled && step, "ApplicationRoleReadbackMismatch", "run");
  const state2 = currentAttempt(step);
  requireValue(action.kind === "Submit" && same23(state2.fileAction, action) && state2.state === "WaitingManual", "ApplicationRoleReadbackMismatch", "action");
  const retained3 = await adapter.restore(store, revision2, action.stepKey, action.attempt, signal), candidate3 = retained3.candidate.input;
  requireValue(candidate3.objectKind === "ComponentPermissions" && candidate3.target.component === "Application", "ApplicationRoleReadbackMismatch", "target");
  signal?.throwIfAborted();
  await host.authorizeUnknownRoleReadback(action, signal);
  signal?.throwIfAborted();
  const readback = await adapter.readback(store, revision2, action.stepKey, action.attempt, signal);
  const readAction = deepFreeze(readback.action), request = deepFreeze(readback.call), requestHash = applicationRoleReadHash(request);
  const observation = await host.readUnknownRoles(readAction, request, requestHash, signal);
  const response2 = boundStoreObservation(observation, readAction, requestHash);
  requireValue(!isMcpPermissionDenied(response2), "PermissionDenied", "readback");
  const accepted = await adapter.acceptReadback(store, readback.run.revision, readAction, response2);
  const result = currentAttempt(accepted.run.steps.find((record4) => record4.definition.stepKey === action.stepKey)).result;
  return deepFreeze({ action, readAction, status: result.status, result, revision: accepted.run.revision, automaticReplay: false });
}

// dist/runtime/native-business-agent-artifact.js
var metadata = /* @__PURE__ */ new Set(["Name", "Description", "IconUrl", "Status", "Draft", "Settings", "Attr", "Components"]);
var componentMetadata = /* @__PURE__ */ new Set(["Name", "Description", "IconUrl", "NameDescType", "Status", "Settings", "Attr"]);
var protectedFields = (value, editable) => Object.fromEntries(Object.entries(value).filter(([key2]) => !editable.has(key2)));
function nativeDefinition(carrier, kind2, schema) {
  const definition = akAgentDefinitionFromCarrier(carrier, kind2, schema);
  const jsonText = (value, raw2, components2) => "{" + Object.entries(value).map(([key2, value2]) => {
    const original = raw2[key2];
    const content = key2 === "Components" && components2 !== void 0 ? components2 : ["Draft", "Settings", "IconUrl", "Attr"].includes(key2) && typeof original === "string" ? original : JSON.stringify(value2);
    return `${JSON.stringify(key2)}:${content}`;
  }).join(",") + "}";
  return readNativeAkAgentDefinition(jsonText(definition, carrier, "[" + definition.Components.map((item, index) => jsonText(item, carrier.Components[index])).join(",") + "]"));
}
async function validateNativeBusinessAgentArtifact(context, kind2, resourceId, artifact, schema, prior, plan2, authority, host, signal) {
  const carrier = decodeAkAgentCarrier(artifact, kind2, schema);
  const detail2 = object(carrier, "artifact");
  assertJson(detail2);
  const originalCarrier = prior && decodeAkAgentCarrier(prior, kind2, schema);
  requireValue(carrier.ID === int64(resourceId) && (carrier.AppID === void 0 || carrier.AppID === context.scope.appId) && (carrier.ListSetID === void 0 || carrier.ListSetID === context.scope.listSetId), "BusinessComponentSaveIdentityMismatch", "artifact");
  const definition = nativeDefinition(carrier, kind2, schema);
  const baseline = originalCarrier ? nativeDefinition(originalCarrier, kind2, schema) : null;
  requireValue(definition && Boolean(plan2) === Boolean(baseline), "BusinessAgentUpdatePlanMismatch", "plan");
  const rootProperties = object(schema.Properties, "schema.Properties");
  const componentProperties = object(object(object(rootProperties.Components, "Components").Items, "Items").Properties, "Items.Properties");
  const known = (value, properties3) => Object.keys(value).every((key2) => Object.hasOwn(properties3, key2));
  const newComponent = (value) => known(value, componentProperties) && !Object.hasOwn(value, "Errors");
  if (baseline && prior && plan2 && originalCarrier) {
    requireValue(same23(protectedFields(detail2, metadata), protectedFields(prior, metadata)), "BusinessAgentProtectedCarrierChanged", "artifact");
    exact(plan2, ["UpdatedPaths", "EditedComponentIds", "AddedComponents"], [], "plan");
    new NativeAkAgentUpdatePlan(host.updatePlanPrimitives, { ...plan2, RemovedComponentIds: [] }).ValidateResult(baseline, definition);
    const originals = new Map(originalCarrier.Components.map((component) => [component.ID, component]));
    const edited = new Set(plan2.EditedComponentIds);
    for (const component of carrier.Components) {
      const original = originals.get(component.ID);
      if (!original)
        requireValue(newComponent(component), "BusinessAgentNewCarrierMetadata", "Components");
      else
        requireValue(same23(protectedFields(original, componentMetadata), protectedFields(component, componentMetadata)) && (edited.has(component.ID) || same23(original, component)), "BusinessAgentProtectedCarrierChanged", "Components");
    }
  } else {
    requireValue(!definition.IsPublished && definition.Status === 0 && !Object.hasOwn(detail2, "Publisher") && !Object.hasOwn(detail2, "PublishDate") && known(detail2, rootProperties) && carrier.Components.every(newComponent), "BusinessAgentNewCarrierMetadata", "artifact");
  }
  const validation2 = validateCompleteNativeAkAgentArtifact(definition, kind2 === "Copilot", baseline);
  let compiled;
  let step = validation2.next();
  while (!step.done) {
    signal?.throwIfAborted();
    const request = step.value;
    if (request.kind === "ReadSchema")
      step = validation2.next(await authority.read(request.relativePath, context.allowedScopes, signal));
    else if (request.kind === "CompileVariableValueSchema") {
      compiled = compileNativeJsonSchemaRaw(request.document.content, { assertFormats: false });
      step = validation2.next();
    } else if (request.kind === "EvaluateVariableValue") {
      requireValue(compiled, "BusinessAgentValueSchemaUnavailable", "artifact");
      step = validation2.next(compiled.evaluateListText(request.value.getRawText()).valid);
    } else
      step = validation2.next();
  }
  requireValue(step.value === null, "BusinessAgentArtifactInvalid", step.value?.code ?? "artifact");
  const { scope: scope2, run, actionKey, attempt } = context;
  await host.validateBindings({ scope: scope2, run, actionKey, attempt }, definition, baseline, signal);
  signal?.throwIfAborted();
  return deepFreeze(detail2);
}

// dist/runtime/scoped-business-components.js
var currentCopilotDeploymentTool = "appbuilder_copilot_deployment_save";
var legacyCopilotDeploymentTool = "appbuilder_copilot_deploy";
function checkContext(context) {
  checkBusinessComponentScope(context.scope);
  checkIdentity(context.run);
  requireValue(isNativeHost(context.run.host) && matchesMcpEndpoint(context.run), "BusinessComponentHostUnsupported", "run");
  text(context.actionKey, "actionKey");
  requireValue(Number.isSafeInteger(context.attempt) && context.attempt > 0, "BusinessComponentInvalidAttempt", "attempt");
}
var json22 = (value) => {
  assertJson(value);
  return value;
};
var preparedActions = /* @__PURE__ */ new WeakSet();
function isPreparedScopedBusinessAction(call) {
  return preparedActions.has(call);
}
function scopedRead(context, kind2, resourceId, read3) {
  requireValue(same23(read3.run, context.run), "BusinessComponentBaselineRunMismatch", "baseline");
  return readBusinessComponentDetail(context.scope, kind2, resourceId, read3);
}
function scopedContract(context, kind2, contract4) {
  requireValue(same23(contract4.run, context.run) && contract4.componentType === kind2, "BusinessComponentContractRunMismatch", "contract");
  return readBusinessComponentContract(contract4.response, kind2);
}
function baselineFor(context, kind2, resourceId, input2) {
  requireValue(input2.operation === "Create" && input2.baseline === void 0 || input2.operation === "Update" && input2.baseline, "BusinessComponentBaselineRequiredForUpdate", "operation");
  return input2.baseline && scopedRead(context, kind2, resourceId, input2.baseline);
}
function bindAction(context, action, deploymentBinding) {
  checkContext(context);
  int64(action.resourceId);
  const applicationId = action.operation === "Deploy" ? action.arguments.sourceApplicationId : action.arguments.applicationId;
  requireValue((action.operation === "ConfigureDeploymentAccess" || applicationId === context.scope.applicationId) && action.resourceId !== context.scope.applicationId, "BusinessComponentScopeMismatch", "arguments");
  const { run, scope: scope2, actionKey, attempt } = context;
  const toolName = action.operation === "Deploy" ? deploymentBinding?.toolName ?? currentCopilotDeploymentTool : action.operation === "ConfigureDeploymentAccess" ? "appbuilder_component_permissions_apply" : action.operation === "Publish" ? "appbuilder_component_publish" : "appbuilder_component_save";
  const call = { toolName, run, scope: scope2, actionKey, attempt, action };
  assertAkAgentSecretFree(call);
  const prepared2 = deepFreeze({ ...structuredClone(call), requestHash: contentHash(json22(call)) });
  preparedActions.add(prepared2);
  return prepared2;
}
function bindCopilotDeploymentAccess(context, action) {
  return bindAction(context, {
    ...action,
    operation: "ConfigureDeploymentAccess",
    contractHash: sha256(native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_permissions_apply")].declarationHash)
  });
}
function bindSave(context, componentType, resourceId, detail2, schema, resourceManifestHash, prior, agentUpdatePlanHash) {
  requireValue(detail2.ID === resourceId && (!prior || !same23(prior, detail2)), "BusinessComponentSaveUnchangedOrMismatched", "detail");
  return bindAction(context, {
    resourceId,
    operation: prior ? "Update" : "Create",
    schemaHash: contentHash(schema),
    resourceManifestHash: sha256(resourceManifestHash),
    contractHash: sha256(native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_save")].declarationHash),
    ...prior ? { baselineHash: contentHash(prior) } : {},
    ...agentUpdatePlanHash ? { agentUpdatePlanHash } : {},
    arguments: { applicationId: context.scope.applicationId, componentType, deleteMissing: false, detail: detail2 }
  });
}
async function prepareScopedKnowledgeSave(context, input2, signal) {
  checkContext(context);
  const { baseline: _baseline, operation: _operation, contract: contract4, formulaHost, ...preparation } = input2;
  const schema = scopedContract(context, "Knowledge", contract4);
  const prior = baselineFor(context, "Knowledge", preparation.resourceId, input2);
  const authority = await openCurrentResourceAuthority(context.catalog, signal);
  const [knowledge, filter] = await Promise.all(["schemas/app/knowledge/schema.json", "schemas/data-filter/schema.json"].map((path2) => authority.read(path2, context.allowedScopes, signal)));
  const baseline = prior && decodeKnowledgeDetail(prior, schema);
  const definition = prepareKnowledgeDefinition({ ...preparation, ...baseline ? { baseline } : {} }, json22(JSON.parse(knowledge.content)), compileNativeFilterOutputSchema(filter.content));
  for (const source2 of definition.Datas) {
    const conditions = new NativeJsonElement(JSON.stringify(source2.Settings.Conditions));
    if (!collectNativeFilterFormulaExpressions(conditions).length)
      continue;
    const scopes = normalizedScopes(context.allowedScopes);
    requireValue(formulaHost && ["schemas/workflow/formula/schema.json", "schemas/workflow/function/index.json", "schemas/workflow/formula/expression/schema.json"].every((path2) => scopeAllows(path2, scopes)), "KnowledgeFormulaValidationUnavailable", "Conditions");
    await validateNativeFilterFormulas(formulaHost, conditions, signal);
  }
  signal?.throwIfAborted();
  return bindSave(context, "Knowledge", input2.resourceId, encodeKnowledgeDetail(definition, schema, prior), schema, authority.release.manifestSha256, prior);
}
async function prepareScopedCustomServiceSave(context, input2, signal) {
  checkContext(context);
  if ("artifact" in input2)
    requireValue(input2.artifact.runId === input2.expectedArtifactRunId, "CustomServiceArtifactRunMismatch", "artifact");
  assertAkAgentSecretFree("artifact" in input2 ? input2.artifact : input2.definition);
  const schema = scopedContract(context, "CustomService", input2.contract);
  const prior = baselineFor(context, "CustomService", input2.resourceId, input2);
  const authority = await openCurrentResourceAuthority(context.catalog, signal);
  const resource = await authority.read("schemas/app/custom-service/schema.json", context.allowedScopes, signal);
  const applicationCategory = `${context.scope.appId}_${context.scope.listSetId}`;
  const baseline = prior && decodeCustomServiceDetail(prior, schema);
  const saveContext = {
    applicationCategory,
    targetServiceIds: [int64(input2.resourceId)],
    resultSchema: json22(JSON.parse(resource.content)),
    ...baseline ? { baseline } : { allocatedCreateId: input2.resourceId }
  };
  const definition = "artifact" in input2 ? prepareCompleteCustomServiceSave(input2.artifact, { ...saveContext, executor: input2.editor }) : prepareCustomServiceDefinitionSave(input2.definition, saveContext);
  if (baseline) {
    const existing = customServiceFromHost(baseline, applicationCategory).DraftConfig.connections;
    const updated = customServiceFromHost(definition, applicationCategory).DraftConfig.connections;
    requireValue(existing.every((current) => updated.some((candidate3) => candidate3.id === current.id && candidate3.type === current.type)), "CustomServiceConnectionReferenceChanged", "DraftConfig.connections");
  }
  requireValue((await validateCustomCode("service", definition.DraftCode, input2.compiler)).valid, "CustomServiceCodeInvalid", "DraftCode");
  signal?.throwIfAborted();
  return bindSave(context, "CustomService", input2.resourceId, encodeCustomServiceDetail(definition, schema, prior), schema, authority.release.manifestSha256, prior);
}
async function prepareScopedAkAgentSave(context, input2, contract4, signal) {
  checkContext(context);
  const kind2 = input2.operation === "Create" ? input2.definition.kind : input2.kind;
  const schema = scopedContract(context, kind2, contract4);
  const catalogEntry = captureAkAgentCatalogEntry(context.catalog, signal);
  const resources = await akAgentResources(context.catalog, context.allowedScopes, signal);
  catalogEntry.check();
  const target2 = { ...context.scope, agentId: int64(input2.resourceId) };
  const prior = baselineFor(context, kind2, input2.resourceId, input2);
  const references = { lists: [], knowledge: [] };
  if (input2.listMetadataReads !== void 0) {
    requireValue(Array.isArray(input2.listMetadataReads), "AkAgentSourceProofUnconfirmed", "listMetadataReads");
    references.lists = input2.listMetadataReads.map((read3) => {
      requireValue(same23(read3.run, context.run) && read3.toolName === "appbuilder_list_metadata_get" && read3.arguments?.applicationId === target2.applicationId, "AkAgentSourceProofUnconfirmed", "listMetadataReads");
      const body = object(parseMcpBody(read3.response), "metadata"), data3 = object(body.Data, "metadata.Data");
      requireValue(body.Status === 0 && data3.Type === 1 && data3.ListSetId === target2.listSetId && data3.AppId === target2.appId && data3.ListId === read3.arguments.listId && Array.isArray(data3.Fields), "AkAgentSourceProofUnconfirmed", "listMetadataReads");
      const listId = int64(data3.ListId);
      const fields = data3.Fields.map((value) => object(object(value, "field").Definition, "field.Definition")).filter((field) => field.ListID === listId && field.Status === 1).map((field) => ({ FieldName: text(field.FieldName, "FieldName"), DisplayName: text(field.DisplayName, "DisplayName"), Type: text(field.Type, "Type") }));
      return {
        kind: "AkAgentListSource",
        proof: "McpListMetadata",
        applicationId: target2.applicationId,
        listSetId: target2.listSetId,
        appId: target2.appId,
        listId,
        listType: 1,
        fields
      };
    });
  }
  if (input2.operation === "Create") {
    const knowledge = input2.definition.references.knowledge;
    const reads = input2.knowledgeReads ?? [];
    requireValue(Array.isArray(reads) && reads.length === knowledge.length && same23(input2.definition.references.lists, references.lists), "AkAgentSourceProofUnconfirmed", "references");
    for (const [index, reference2] of knowledge.entries()) {
      const read3 = reads[index];
      requireValue(read3.toolName === "appbuilder_component_get", "AkAgentSourceProofUnconfirmed", "knowledgeReads");
      const detail3 = scopedRead(context, "Knowledge", reference2.id, read3);
      let icon;
      try {
        icon = typeof detail3.IconUrl === "string" ? JSON.parse(detail3.IconUrl) : detail3.IconUrl;
      } catch {
        requireValue(false, "AkAgentSourceProofUnconfirmed", "knowledgeReads.IconUrl");
      }
      requireValue(reference2.proof === "McpKnowledgeMetadata" && detail3.Name === reference2.name && (detail3.Description ?? "") === reference2.description && same23(icon ?? {}, reference2.icon) && (["Enabled", 1, "1"].includes(detail3.Status) ? 1 : ["Disabled", 0, "0"].includes(detail3.Status) ? 0 : -1) === reference2.status, "AkAgentSourceProofUnconfirmed", "knowledgeReads");
    }
  }
  const prepared2 = input2.operation === "Create" ? prepareAkAgentCreate({ ...input2.definition, target: target2, resources }) : (() => {
    const carrier = decodeAkAgentCarrier(prior, kind2, schema);
    return prepareAkAgentUpdate({
      kind: kind2,
      target: target2,
      resources,
      edits: input2.edits,
      references,
      requiredBindings: { tools: false, knowledge: false },
      baseline: { carrier, definition: akAgentDefinitionFromCarrier(carrier, kind2, schema), proof: "McpOwnBaseline", complete: true }
    });
  })();
  requireValue(prepared2.unresolvedDependencies.every((item) => item === "HistoricalBindingsNotRevalidated") && prepared2.payloadRemoved.length === 0, "AkAgentSaveReferencesUnresolved", "preparation");
  const detail2 = object(encodeAkAgentCandidate(prepared2, schema), "carrier");
  assertJson(detail2);
  signal?.throwIfAborted();
  return bindSave(context, kind2, input2.resourceId, detail2, schema, catalogEntry.release.manifestSha256, prior);
}
async function prepareScopedNativeAgentArtifact(context, input2, host, signal) {
  checkContext(context);
  const schema = scopedContract(context, input2.kind, input2.contract);
  const prior = baselineFor(context, input2.kind, input2.resourceId, input2);
  const authority = await openCurrentResourceAuthority(context.catalog, signal);
  const plan2 = input2.plan && deepFreeze(structuredClone(input2.plan));
  const detail2 = await validateNativeBusinessAgentArtifact(context, input2.kind, input2.resourceId, input2.artifact, schema, prior, plan2, authority, host, signal);
  return bindSave(context, input2.kind, input2.resourceId, detail2, schema, authority.release.manifestSha256, prior, plan2 && contentHash(json22(plan2)));
}
function prepareScopedBusinessComponentPublish(context, kind2, resourceId, saved) {
  requireValue(["AIAgent", "Copilot", "CustomService"].includes(kind2), "BusinessComponentNotPublishable", "kind");
  const detail2 = scopedRead(context, kind2, resourceId, saved);
  if (kind2 !== "CustomService")
    requireValue((kind2 === "AIAgent" ? ["Agent", 0, "0"] : ["Copilot", 1, "1"]).includes(detail2.Type), "BusinessComponentBaselineTypeMismatch", "baseline");
  return bindAction(context, {
    operation: "Publish",
    resourceId,
    contractHash: sha256(native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_publish")].declarationHash),
    baselineHash: contentHash(detail2),
    arguments: { applicationId: context.scope.applicationId, kind: kind2, resourceId }
  });
}
function prepareBusinessComponentPublishAfterSave(context, kind2, resourceId, save) {
  checkScopedBusinessAction(save, context.run, save.requestHash);
  const action = save.action;
  requireValue(["AIAgent", "Copilot", "CustomService"].includes(kind2) && same23(save.scope, context.scope) && save.actionKey !== context.actionKey && (action.operation === "Create" || action.operation === "Update") && action.resourceId === resourceId && action.arguments.componentType === kind2, "BusinessComponentSaveDependencyMismatch", "afterSave");
  return bindAction(context, {
    operation: "Publish",
    resourceId,
    contractHash: sha256(native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_component_publish")].declarationHash),
    baselineHash: contentHash(action.arguments.detail),
    saveSource: { actionKey: save.actionKey, requestHash: save.requestHash },
    arguments: { applicationId: context.scope.applicationId, kind: kind2, resourceId }
  });
}
function prepareScopedCopilotDeployment(context, resourceId, source2, target2, stage, binding2) {
  checkBusinessComponentScope(target2);
  const args = { sourceApplicationId: context.scope.applicationId, sourceCopilotId: resourceId, targetApplicationId: target2.applicationId };
  if (stage.status === "Disabled")
    return bindCopilotDeployment(context, resourceId, source2, target2, void 0, binding2);
  requireValue(stage.status === "Enabled" && same23(stage.access.run, context.run) && stage.disabled.call.actionKey !== context.actionKey, "CopilotDeploymentStageMismatch", "stage");
  const disabled = stage.disabled.call.action;
  requireValue(disabled.operation === "Deploy" && same23(stage.disabled.call.scope, context.scope) && disabled.targetAppId === target2.appId && same23(disabled.arguments, { ...args, status: "Disabled" }), "CopilotDeploymentStageMismatch", "disabled");
  const receipt = observeScopedBusinessComponentResponse(stage.disabled.call, context.run, stage.disabled.claimedRequestHash, stage.disabled.response);
  requireValue(receipt.status === "Deployed", "CopilotDeploymentNotConfirmed", "disabled");
  if ("preserveAccess" in stage.access) {
    const body = object(parseMcpBody(stage.disabled.response), "disabledResponse");
    const snapshot = object(body.Permissions, "Permissions");
    const expected = stage.access.preserveAccess;
    requireValue(disabled.baselineHash === contentHash(scopedRead(context, "Copilot", resourceId, source2)) && same23(snapshot.Configuration, expected) && comparePermissionSnapshot(snapshot.Target, expected, stage.access.readback).matched, "CopilotDeploymentAccessUnconfirmed", "preserveAccess");
    return bindCopilotDeployment(context, resourceId, source2, target2, { deploymentId: receipt.deploymentId, access: expected }, binding2);
  }
  const access2 = compareNativeComponentPermissionReadback(stage.access.prepared, stage.access.readback);
  requireValue(access2.matched && access2.target.Component === "CopilotDeployment" && access2.target.ID === receipt.deploymentId && access2.target.AppID === target2.appId && access2.target.ListSetID === target2.listSetId && access2.expected.Type === "DeploymentAccess", "CopilotDeploymentAccessUnconfirmed", "access");
  return bindCopilotDeployment(context, resourceId, source2, target2, { deploymentId: receipt.deploymentId, access: access2.expected }, binding2);
}
function bindCopilotDeployment(context, resourceId, source2, target2, update, binding2) {
  checkBusinessComponentScope(target2);
  validatePermissionApplication({ AppID: context.scope.appId, ListSetID: context.scope.listSetId });
  validatePermissionApplication({ AppID: target2.appId, ListSetID: target2.listSetId });
  const detail2 = scopedRead(context, "Copilot", resourceId, source2);
  requireValue(["Copilot", 1, "1"].includes(detail2.Type) && detail2.IsPublished === true, "CopilotDeploymentSourceNotPublished", "source");
  return bindAction(context, {
    operation: "Deploy",
    resourceId,
    targetAppId: target2.appId,
    contractHash: binding2?.contractHash ?? sha256(copilotDeploymentSaveToolHash),
    baselineHash: contentHash(detail2),
    ...binding2?.evidence ? { bindingEvidence: binding2.evidence } : {},
    ...update?.access ? { expectedAccess: update.access } : {},
    arguments: {
      sourceApplicationId: context.scope.applicationId,
      sourceCopilotId: resourceId,
      targetApplicationId: target2.applicationId,
      status: update?.access ? "Enabled" : "Disabled",
      ...update ? { deploymentId: int64(update.deploymentId) } : {}
    }
  }, binding2);
}
function checkScopedBusinessAction(call, run, claimedRequestHash) {
  checkContext(call);
  const { requestHash, ...request } = call;
  if (call.action.operation === "Deploy") {
    requireValue(call.toolName === currentCopilotDeploymentTool ? call.action.bindingEvidence === void 0 || call.action.bindingEvidence === "WireContract" : call.toolName === legacyCopilotDeploymentTool && call.action.bindingEvidence === void 0, "BusinessComponentRegisteredContractMismatch", call.toolName);
  }
  requireValue(same23(call.run, run) && requestHash === sha256(claimedRequestHash) && requestHash === contentHash(json22(request)), "BusinessComponentClaimMismatch", "request");
}
function observeScopedBusinessComponentResponse(call, claimedRun, claimedRequestHash, response2) {
  checkScopedBusinessAction(call, claimedRun, claimedRequestHash);
  const { requestHash } = call;
  try {
    if (response2 && isMcpPermissionDenied(response2))
      return deepFreeze({ status: "PermissionDenied", requestHash, responseHash: contentHash(json22(response2)) });
    const body = object(parseMcpBody(response2 ?? {}), "response");
    assertAkAgentSecretFree(body);
    const responseHash = contentHash(json22(body));
    if (call.action.operation === "ConfigureDeploymentAccess") {
      const result = decodePermissionApply(body);
      if (result.status === "Succeeded")
        return deepFreeze({ status: "Applied", requestHash, responseHash });
      if (result.status === "Failed")
        return deepFreeze({ status: "Failed", requestHash, responseHash });
    } else if (call.action.operation === "Publish") {
      requireValue((body.ResourceId === call.action.resourceId || body.Status === "Failed" && body.ResourceId === null) && (body.ApplicationId === void 0 || body.ApplicationId === call.scope.applicationId) && (body.Kind === void 0 || body.Kind === call.action.arguments.kind), "BusinessComponentPublicationTargetMismatch", "ResourceId");
      if (body.Status === "Published" || body.Status === "Failed")
        return deepFreeze({ status: body.Status, requestHash, responseHash });
    } else if (call.action.operation === "Deploy") {
      const { action } = call, expected = action.arguments;
      const deploymentId = int64(body.DeploymentId);
      if (body.Status === "Unknown" && (!expected.deploymentId || expected.deploymentId === deploymentId))
        return deepFreeze({ status: "Unknown", requestHash, pendingDeploymentId: deploymentId });
      const deployment = object(body.Deployment, "Deployment");
      requireValue(body.Status === "Deployed" && deployment.Id === deploymentId && deployment.SourceCopilotId === expected.sourceCopilotId && (deployment.SourceApplicationId === void 0 || deployment.SourceApplicationId === expected.sourceApplicationId) && deployment.TargetApplicationId === expected.targetApplicationId && deployment.Status === expected.status && (expected.deploymentId === void 0 || expected.deploymentId === deploymentId), "CopilotDeploymentReceiptMismatch", "Deployment");
      const permissions = object(body.Permissions, "Permissions");
      validateComponentPermissionSnapshot({
        Component: "CopilotDeployment",
        ID: deploymentId,
        AppID: action.targetAppId,
        ListSetID: expected.targetApplicationId
      }, permissions, false);
      const configuration2 = permissions.Configuration;
      requireValue(configuration2.Type === "DeploymentAccess" && (!action.expectedAccess || configuration2.Mode === action.expectedAccess.Mode && same23(configuration2.Read.map(permissionPrincipalKey).sort(), action.expectedAccess.Read.map(permissionPrincipalKey).sort())), "CopilotDeploymentAccessUnconfirmed", "Permissions");
      return deepFreeze({ status: "Deployed", deploymentId, deploymentStatus: expected.status, requestHash, responseHash });
    } else {
      exact(body, ["Status", "Data"], ["Message", "TotalCount"], "response");
      if (response2?.isError !== true && body.Status === 0 && body.Data === true)
        return deepFreeze({ status: "Acknowledged", identityConfirmed: true, requestHash, responseHash });
    }
  } catch {
  }
  return deepFreeze({ status: "Unknown", requestHash });
}
export { currentCopilotDeploymentTool, legacyCopilotDeploymentTool, nativeDefinition, prepareScopedNativeAgentArtifact, prepareScopedKnowledgeSave, prepareScopedCustomServiceSave, prepareScopedAkAgentSave, prepareBusinessComponentPublishAfterSave, prepareScopedBusinessComponentPublish, bindCopilotDeploymentAccess, bindCopilotDeployment, isPreparedScopedBusinessAction, checkScopedBusinessAction, observeScopedBusinessComponentResponse, NativeWorkflowFormDefinitionValidator, validateNativeWorkflowFormBindingsBeforeSave, rejectNativeWorkflowFormValidation, CONTROL_RULE_TOOL_NAMES, NativeControlRuleTools, fixedAppEngineScope, listAppNavigation, executeApprovedAppNavigation, readBackUnknownAppNavigation, portalExecutionScopeHash, portalIntentOperation, executeApprovedPortalIntent, prepareApprovedPortalIntent, claimApprovedPortalIntent, acceptPortalIntentWrite, readBackUnknownPortalWrite, verifySavedPortalSection, portalApprovedIntentHash, appPortalGrantApprovalHash, executeApprovedAppPortalGrantMutation, executeApprovedAppPortalGrantReduction, SERVICE_PORTAL_COMMANDS, SERVICE_PORTAL_COMMAND_INPUTS, SERVICE_PORTAL_HOST_ACTIONS, ServicePortalCliAdapter, appSettingsIntentHash, readAppSettings, executeApprovedAppSettings, executeApprovedStandaloneAppSettings, readBackUnknownAppSettings, appComponentInventoryTool, readAppComponentInventory, executeApprovedAppChild, readBackUnknownAppChild, appListReminderTool, queryAppListReminders, NATIVE_APP_REMINDER_READ_CONTRACTS, queryNativeAppListReminders, readAppChatResourceDefinition, queryAppChatCopilotDeployments, deployAppChatCopilot, readBackAppChatCopilotDeploymentAccess, dispatchAppChatDirectRoute, resolveNativeControlSchemaReferences, nativeWorkflowFormSchemaPath, nativeWorkflowControlSchemaPrefix, nativeWorkflowFormResourceScopes, nativeWorkflowControlResourceScopes, createNativeValidateFormHandler, nativeValidateFormParameters, NativeValidateFormTool, createNativeWorkflowFormValidationBinding, createNativeWorkflowDesignerControlBridge, applicationRoleRead, applicationRoleReadHash, applicationRoleIntentHash, prepareScopedApplicationRoles, executeScopedApplicationRoles, readBackUnknownScopedApplicationRoles, prepareScopedCopilotDeployment };
