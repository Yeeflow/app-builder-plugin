import "./chunk-3DYTH6TW-part14.js";
import { readCustomCode, readCustomCodeRange, readCustomCodeSymbols, setCustomCode, currentCode, editCustomCode, validateCustomCode, requireValue, exact, contentDigest, resourcePath, normalizedScopes, assertResourceReleaseIdentity, canonicalJson, catalogKind, scopeAllows, validateResourceContents, readControlSchemaBehavior, deepFreeze, NativeJsonDomNode, NativeChildRuntimeError, readNativeWorkflowNodeStencil, NativeJsonDomObject, nativeListObject, getNativeWorkflowRequiredPropertyErrors, getNativeWorkflowNodeAzureOpenAIModeErrors, NativeJsonDocument, anyNativeListSequence, validateNativeWorkflowNodePropertySchemas, getNativeWorkflowFormulaShapeErrors, findNativeWorkflowEmptyFormulaPaths, getNativeWorkflowTaskFormReferenceErrors, readNativeWorkflowValidationStringValue, isBuilderWhitespace, validateNativeWorkflowMailTaskRequiredEmailFields, validateNativeWorkflowUserTaskAssignments, validateNativeWorkflowTaskDueDate, validateNativeWorkflowNodeGuidFields, validateNativeWorkflowTaskNotifyRules, nativeJsonDomTypes, elementEquals, validateNativeWorkflowGenerateDocumentResources, validateNativeWorkflowLoopListVariableReference, NativeJsonDomValue, NativeJsonDomArray, getNativeWorkflowNodeGraphNodes, filterSequence, getNativeWorkflowNodeExecutionConfigurationWarnings, serializeNativeWorkflowNodeStrictContent, NativeWorkflowNodeDraftValidationContent, NativeToolExecutionStatus, concatNativeListSequence, mapNativeListSequence, descendantsNativeWorkflowValidationElements, NativeWorkflowNodeIdentityValidationContent, enumerateNativeWorkflowSequenceFlows, validateNativeWorkflowSequenceDirectReferences, nativeListEnumerable, validateNativeWorkflowContentListSelections, hasNativeWorkflowGraphReference, findNativeWorkflowNodeGraphElement, isNativeWorkflowLoopBodyOutgoingFlow, NativeWorkflowNodePositionConflict, NativeWorkflowNodePositionConflictMember, validateNativeWorkflowTaskOutcomeFlows, findNativeWorkflowDirectTaskOutcomeRoutingErrors, validateNativeWorkflowSignalEventBranches, validateNativeWorkflowEquivalentNormalEndNodes, validateNativeWorkflowLoopTopology, validateNativeWorkflowLoopBodyConnections, validateNativeWorkflowOrdinaryReachabilityAndRoutingNodes, validateNativeWorkflowRequiredNodeTypes, NativeWorkflowNodeStrictValidationContent, NativeWorkflowNodeValidationMetrics, NativeTaskStatus, NativeJsonElement, text, sha256, int64, NativeBuilderResourceKind, readNativeFormulaWorkflowFrame, assertJson, object, requireFixedResource, parseNativeWorkflowNodeGraph, removeNativeWorkflowGraphConnection, removeNativeWorkflowGraphElement, synchronizeNativeWorkflowTaskOutcomeConditions, NativeSuspendReason, ProtocolError, parseMcpBody, validateWorkflowPermissionSnapshot, scheduledDraftContractHash, candidate, isScheduledWorkflowExecutionInput, registeredTool, normalizeApprovalComponentRead, WORKFLOW_LIFECYCLE_TOOLS, pinnedTool, matchesMcpEndpoint, isNativeHost, decodeDashboardCarrier, requireDashboardCarrierSourceExtension, prepareDashboardPageUpdate, inspectDataReportDraftBaseline, decodeFormReportCarrier, native_form_report_generated_default, workflowIdentifier, formReportViewSample, formReportListViewSample } from "./chunk-3DYTH6TW-part0.js";
import { openCurrentResourceAuthority, LocalResourceCatalog, isNativeScheduledDraftInput, validateScheduledDraftParent, scheduledWorkflowSaveToolHash, SCHEDULED_WORKFLOW_DRAFT_BINDING, captureCatalogLock, encodeExistingSchedule, scheduledConstructionFactsHash, encodeScheduledDraftSettingsEdit, scheduledDraftSaveResponse, dataReportScopes, prepareCurrentDataReportGraphSave, prepareScopedFormReportViewColumns, prepareScopedFormReportViews, prepareScopedFormReportUpdate } from "./chunk-3DYTH6TW-part2.js";
import { canonicalReleaseJson, resourceDigest, contentHash, native_data_report_generated_default, dashboard_native_schema_generated_default, data_report_native_schema_generated_default, projectDataReportBaselineDefinition } from "./chunk-3DYTH6TW-part1.js";
import { loadNativeWorkflowNodeBuildContract, NativeWorkflowNodeAgentContext, NativeWorkflowNodeAgentRequirements, NativeToolExecutionResult, getInitializedNativeWorkflowNodeContext, NativeAIBuilderTool, createNativeBuilderToolPlatform, nativeWorkflowNodeAgentRequirementsType, nativeWorkflowNodeAgentStateType, saveNativeWorkflowNodeGraphDefinition, layoutNativeWorkflowNodes, NativeWorkflowAdapter, scheduledWorkflowDraftResources } from "./chunk-3DYTH6TW-part11.js";
import { validatedWorkflowNodeMaterials, ownedWorkflowNodeHosts, workflowSaveToolHash, WORKFLOW_NATIVE_SAVE_BINDING, workflowNativeFactsHash, workflowSaveContractHash, workflowExecutionArguments, withWorkflowDraftEditAuthority, workflowPrincipalFromCurrentUser, validateNativeApprovalDefinition, workflowNodeFinalizedContext, workflowNodeRunValidation, workflowNativeSaveResponse, native_workflow_generated_default, prepareNativeDashboardUpdate } from "./chunk-3DYTH6TW-part3.js";
import { readCompleteWorkflowResources, readStandaloneApprovalWorkflowResources } from "./chunk-3DYTH6TW-part9.js";
import { same23, asJson2, dependsOn, checkIdentity, connectionOf, fixRequest, currentAttempt, workflowLifecycleSummary, nextWorkflowLifecyclePhase, workflowLifecycleCallData, LocalWriter, readPrivate, errorCode, atomicReplace, privateDirectory } from "./chunk-3DYTH6TW-part7.js";
import { nativeExecutionStateError, NativeAgentContextRegistryRuntime, nativeChildNotNull } from "./chunk-3DYTH6TW-part10.js";
import { captureAppPluginPublication, createCatalogSnapshot, restoreCatalogSnapshot, assertCliRelease, native_fields_generated_default } from "./chunk-3DYTH6TW-part4.js";
import { NativeWorkflowStoreAdapter, NativeListWorkflowStoreAdapter, NativeScheduledWorkflowStoreAdapter } from "./chunk-3DYTH6TW-part14.js";
import { withWorkflowHostAction, recordWorkflowPublication, verifyWorkflowPublicationBaseline, ensureNoWorkflowPublicationClaim, dashboardScopes, captureDashboardCatalogEntry, dashboardPageResources, projectDashboardTableSource, projectDataReportGraphSource, formReportResources, projectFormReportSource } from "./chunk-3DYTH6TW-part13.js";


// dist/runtime/custom-code-editor.js
var CustomCodeEditor = class {
  session;
  compiler;
  persist;
  constructor(session, compiler, persist) {
    this.session = session;
    this.compiler = compiler;
    this.persist = persist;
  }
  getState() {
    return this.session;
  }
  getCode() {
    return readCustomCode(this.session);
  }
  getCodeRange(range) {
    return readCustomCodeRange(this.session, range);
  }
  getDocumentSymbols(maxSymbols = 100) {
    return readCustomCodeSymbols(this.session, maxSymbols);
  }
  async setCode(code, expectedDocumentVersion) {
    const next = setCustomCode(this.session, code, expectedDocumentVersion);
    await this.persist(next);
    this.session = next;
    return { codeType: next.requirements.codeType, language: next.requirements.language, documentVersion: next.state.documentVersion, codeLength: currentCode(next).length };
  }
  async applyEdits(edits, expectedDocumentVersion) {
    const next = editCustomCode(this.session, edits, expectedDocumentVersion);
    if (next.session !== this.session) {
      await this.persist(next.session);
      this.session = next.session;
    }
    return next.result;
  }
  async validateCode() {
    const version = this.session.state.documentVersion;
    const result = await validateCustomCode(this.session.requirements.codeType, currentCode(this.session), this.compiler);
    return { valid: result.valid, documentVersion: version, diagnostics: result.diagnostics, compiledCodeLength: result.compiledCode?.length ?? 0, compilerVersion: result.compilerVersion };
  }
};

// dist/runtime/custom-code-compiler.js
import vm from "node:vm";
function validatePublishedCustomCode(catalog, codeType, code, signal) {
  signal?.throwIfAborted();
  return validateCustomCode(codeType, code, { async compile(selectedType, source2, fileName) {
    const authority = await openCurrentResourceAuthority(catalog, signal);
    const resources = await Promise.all(["babel.min.js", "babel-manifest.json"].map(async (file) => {
      const { relativePath, kind: kind2, content, contentHash: contentHash2 } = await authority.read("custom-code-compiler/" + file, ["custom-code-compiler"], signal);
      return { relativePath, kind: kind2, content, contentHash: contentHash2 };
    }));
    signal?.throwIfAborted();
    return createSnapshotCustomCodeCompiler(resources).compile(selectedType, source2, fileName);
  } });
}
function createSnapshotCustomCodeCompiler(resources) {
  const selected2 = /* @__PURE__ */ new Map();
  for (const file of ["babel.min.js", "babel-manifest.json"]) {
    const path2 = "custom-code-compiler/" + file, matches6 = resources.filter((r) => r.relativePath === path2);
    requireValue(matches6.length === 1, "MissingFixedResource", path2);
    const resource = matches6[0];
    exact(resource, ["relativePath", "content", "contentHash", "kind"], [], path2);
    requireValue(resource.kind === "Sdk" && typeof resource.content === "string" && contentDigest(resource.content) === resource.contentHash, "ResourceHashMismatch", path2);
    selected2.set(path2, resource);
  }
  const manifest = JSON.parse(selected2.get("custom-code-compiler/babel-manifest.json").content);
  const source2 = selected2.get("custom-code-compiler/babel.min.js");
  requireValue(source2.contentHash === manifest.sha256, "CustomCodeCompilerHashMismatch", source2.relativePath);
  const context = vm.createContext({});
  new vm.Script(source2.content, { filename: "babel.min.js" }).runInContext(context);
  const babel = context.Babel;
  requireValue(babel.version === manifest.version, "CustomCodeCompilerVersionMismatch", "version");
  return { async compile(codeType, code, filename) {
    try {
      const presets = codeType === "component" ? [["env", { modules: "commonjs" }], ["typescript", { allExtensions: true, isTSX: true }], ["react", { runtime: "classic" }]] : [["env", { modules: "commonjs" }], "typescript"];
      if (!["component", "action", "service"].includes(codeType))
        throw new Error("Unsupported custom code type: " + codeType);
      const compiledCode = babel.transform(code, { sourceType: "module", presets, filename, comments: false, minified: false }).code ?? "";
      new vm.Script(compiledCode, { filename });
      return { success: true, compiledCode, diagnostics: [], compilerVersion: babel.version };
    } catch (e) {
      const message2 = e instanceof Error ? e.message : String(e), location = /\((\d+):(\d+)\)/.exec(message2);
      const line = location ? Math.max(0, Number(location[1]) - 1) : null, character = location ? Number(location[2]) : null;
      return { success: false, compiledCode: null, compilerVersion: "babel-standalone", diagnostics: [{ code: "BABEL_TRANSFORM", message: message2, severity: "error", line, character, endLine: line, endCharacter: character }] };
    }
  } };
}

// dist/runtime/builder-resource-reader.js
async function loadCompleteBuilderResources(resourceCatalog, requestedPaths, allowedScopes, signal) {
  const paths2 = requestedPaths.map(resourcePath), scopes = [...allowedScopes], normalized = normalizedScopes(scopes);
  assertResourceReleaseIdentity(resourceCatalog.lock);
  const lock = structuredClone(resourceCatalog.lock);
  const unchanged = () => requireValue(canonicalJson(resourceCatalog.lock) === canonicalJson(lock), "MixedResourceRelease", "catalog");
  signal?.throwIfAborted();
  const manifest = await resourceCatalog.getReleaseManifest(signal);
  unchanged();
  requireValue(manifest.resourceVersion === lock.resourceVersion && manifest.source.revision === lock.sourceRevision && manifest.sourceInventory && manifest.sourceInventory.agents === manifest.agents.length, "CompleteBuilderResourcePublicationRequired", "catalog");
  const selected2 = /* @__PURE__ */ new Map();
  for (const path2 of paths2) {
    const matching = manifest.files.filter((file) => file.path === path2 || file.path.startsWith(path2 + "/"));
    requireValue(matching.length > 0, "MissingRequiredResource", path2);
    for (const file of matching) {
      const kind2 = catalogKind(file.path);
      if (!kind2 || kind2 === "Schema" && !file.path.endsWith(".json"))
        continue;
      requireValue(scopeAllows(file.path, normalized), "ResourceScopeDenied", file.path);
      selected2.set(file.path, kind2);
    }
    requireValue([...selected2.keys()].some((file) => file === path2 || file.startsWith(path2 + "/")), "UnsupportedResourceKind", path2);
  }
  const result = [];
  for (const [path2, kind2] of [...selected2].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)) {
    signal?.throwIfAborted();
    const document = await resourceCatalog.get(path2, scopes, signal);
    unchanged();
    const identity2 = manifest.files.find((file) => file.path === path2);
    requireValue(document.relativePath === path2 && document.kind === kind2 && document.contentHash === identity2.sha256, "FixedResourceIdentityMismatch", path2);
    result.push({ relativePath: path2, kind: kind2, content: document.content, contentHash: document.contentHash });
  }
  validateResourceContents(result);
  signal?.throwIfAborted();
  return result;
}

// dist/runtime/builder-instruction-profile.js
function readBuilderControlSchemaBehavior(document) {
  if (document.kind === "Schema" && /^schemas\/control\/.+\/schema\.json$/.test(document.relativePath))
    return readControlSchemaBehavior(JSON.parse(document.content));
  return void 0;
}
async function buildBuilderInstructionProfile(resourceCatalog, agentType, signal) {
  const release = deepFreeze(structuredClone(resourceCatalog.lock));
  const unchanged = () => requireValue(canonicalReleaseJson(resourceCatalog.lock) === canonicalReleaseJson(release), "ProfileReleaseMismatch", "profile");
  const publication2 = await resourceCatalog.getReleaseManifest(signal);
  unchanged();
  requireValue(publication2.sourceInventory?.agents === publication2.agents.length, "CompleteBuilderResourcePublicationRequired", "profile");
  const instruction2 = await resourceCatalog.resolveInstruction(agentType, signal);
  unchanged();
  requireValue(instruction2.binding, "MissingProfileBinding", agentType);
  const snapshot = await resourceCatalog.resolveBuilderSnapshot(agentType, signal);
  unchanged();
  signal?.throwIfAborted();
  const schemas = { plan: snapshot.planSchemaJson, output: snapshot.outputSchemaJson, result: snapshot.resultSchemaJson };
  return deepFreeze({
    content: snapshot.instructions,
    stateBackedContent: snapshot.stateBackedInstructions,
    manifest: {
      formatVersion: "builder-profile-1.0",
      agentType,
      release,
      snapshotId: snapshot.snapshotId,
      contentHash: resourceDigest(snapshot.instructions),
      length: Buffer.byteLength(snapshot.instructions),
      stateBackedContentHash: resourceDigest(snapshot.stateBackedInstructions),
      stateBackedLength: Buffer.byteLength(snapshot.stateBackedInstructions),
      binding: instruction2.binding,
      allowedScopes: instruction2.allowedScopes,
      schemaHashes: Object.fromEntries(Object.entries(schemas).map(([role, content]) => [role, content === null ? null : resourceDigest(content)])),
      resourceHashes: snapshot.resources.map((resource) => ({ relativePath: resource.relativePath, kind: resource.kind, contentHash: resource.contentHash }))
    }
  });
}

// dist/runtime/native-workflow-node-element-validation.js
async function validateNativeWorkflowNodeElementProperties(resourceCatalog, current, element7, alias, services, signal) {
  signal?.throwIfAborted();
  const errors = [], parsed = NativeJsonDomNode.parse(element7.getRawText(), void 0, {}, services.JsonDomHashContext)?.asObject();
  if (parsed === void 0 || parsed === null)
    throw new NativeChildRuntimeError("ArgumentException", "Workflow node must be a JSON object.", null, "element");
  const stencil = readNativeWorkflowNodeStencil(parsed);
  try {
    const contract4 = await loadNativeWorkflowNodeBuildContract(resourceCatalog, stencil, services.ContractPrimitives, signal), allProperties = parsed.get("properties")?.asObject() ?? new NativeJsonDomObject([], void 0, services.JsonDomHashContext), declared = new NativeJsonDomObject([], void 0, services.JsonDomHashContext);
    for (const [name, property] of allProperties)
      if (nativeListObject(contract4.Properties).has(name))
        declared.set(name, property?.deepClone() ?? null);
    for (const issue4 of getNativeWorkflowRequiredPropertyErrors(stencil, declared, contract4))
      errors.push(`Element '${alias}': ${issue4}`);
    for (const issue4 of getNativeWorkflowNodeAzureOpenAIModeErrors(stencil, declared))
      errors.push(`Element '${alias}': ${issue4}`);
    const document = new NativeJsonDocument(declared.toJsonString());
    try {
      const hasFailedFormulaTarget = anyNativeListSequence(nativeListObject(nativeListObject(nativeListObject(current).State).FormulaDelegationFailures).keys(), (target2) => nativeListObject(target2).startsWith(`${alias}:`));
      for (const issue4 of validateNativeWorkflowNodePropertySchemas(stencil, document.rootElement, contract4, services.PropertyPrimitives, hasFailedFormulaTarget))
        errors.push(`Element '${alias}': ${issue4}`);
      for (const issue4 of getNativeWorkflowFormulaShapeErrors(stencil, document.rootElement, contract4, services))
        errors.push(`Element '${alias}': ${issue4}`);
      for (const formulaPath of findNativeWorkflowEmptyFormulaPaths(declared, contract4, services)) {
        const target2 = `${alias}:${formulaPath}`;
        if (!nativeListObject(nativeListObject(current.State).FormulaDelegationFailures).has(target2)) {
          const schemaPath = services.RegexReplace(formulaPath, "\\[[0-9]+\\]", "[]");
          errors.push(`Element '${alias}': formula path '${schemaPath}' must be populated through workflow_nodes_delegate_formula.`);
        }
      }
      for (const issue4 of getNativeWorkflowTaskFormReferenceErrors(nativeListObject(nativeListObject(current).Requirements).ContextScope, stencil, document.rootElement, services.DirectContext))
        errors.push(`Element '${alias}': ${issue4}`);
      if (stencil === "HttpRequest" && readNativeWorkflowValidationStringValue(allProperties.get("requesttype")) === "url" && isBuilderWhitespace(readNativeWorkflowValidationStringValue(allProperties.get("httpaddress")) ?? "") && !anyNativeListSequence(nativeListObject(current.State).RequiredExpressionTargets, (value) => value === `${alias}:httpaddress`))
        errors.push(`Element '${alias}': HttpRequest with requesttype 'url' requires a non-empty httpaddress.`);
      if (stencil === "HttpRequest" && readNativeWorkflowValidationStringValue(allProperties.get("requesttype")) === "connection") {
        if (isBuilderWhitespace(readNativeWorkflowValidationStringValue(allProperties.get("connectionId")) ?? ""))
          errors.push(`Element '${alias}': HttpRequest with requesttype 'connection' requires a non-empty connectionId.`);
        if (isBuilderWhitespace(readNativeWorkflowValidationStringValue(allProperties.get("userConnectionId")) ?? ""))
          errors.push(`Element '${alias}': HttpRequest with requesttype 'connection' requires a non-empty userConnectionId.`);
      }
      validateNativeWorkflowMailTaskRequiredEmailFields(alias, stencil, allProperties, errors);
      validateNativeWorkflowUserTaskAssignments(alias, stencil, allProperties, errors, services);
      validateNativeWorkflowTaskDueDate(alias, stencil, allProperties, errors);
      validateNativeWorkflowNodeGuidFields(alias, allProperties, contract4, errors, services);
      validateNativeWorkflowTaskNotifyRules(alias, stencil, allProperties, errors, services);
    } finally {
      document.dispose();
    }
  } catch (error2) {
    if (!services.ExceptionIs(error2, "InvalidDataException") && !services.ExceptionIs(error2, "InvalidOperationException"))
      throw error2;
    errors.push(`Element '${alias}' could not load Schema '${stencil}': ${services.ExceptionMessage(error2)}`);
  }
  return errors;
}

// dist/runtime/native-workflow-node-validation.js
var text4 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var id2 = (value) => nativeListObject(value.get("id")).getValue(nativeJsonDomTypes.string);
var side = (flow, key2) => text4(flow.get(key2)?.get("id") ?? null);
var ordinal2 = (left, right) => left === right ? 0 : left === null ? -1 : right === null ? 1 : left < right ? -1 : 1;
function argumentError(error2, errors, services) {
  if (!services.ExceptionIs(error2, "ArgumentException"))
    throw error2;
  errors.push(services.ExceptionMessage(error2));
}
async function validateNativeWorkflowNodeDraftProperties(resourceCatalog, candidate3, baseline, services, signal, current = null) {
  const errors = [], type3 = candidate3.getProperty("stencil").getProperty("id").getString(), properties3 = candidate3.tryGetProperty("properties");
  if (properties3?.valueKind !== "Object")
    return ["Node properties must be an object."];
  const contract4 = await loadNativeWorkflowNodeBuildContract(resourceCatalog, type3, services.ContractPrimitives, signal), changes = new NativeJsonDomObject([], void 0, services.JsonDomHashContext), original = baseline?.tryGetProperty("properties");
  for (const property of properties3.enumerateObject()) {
    const previous = original?.valueKind === "Object" ? original.tryGetProperty(property.name) : void 0;
    if (previous !== void 0 && elementEquals(previous, property.value))
      continue;
    changes.set(property.name, NativeJsonDomNode.parse(property.value.getRawText(), void 0, {}, services.JsonDomHashContext));
  }
  if (type3 === "Loop" && (changes.containsKey("loopType") || changes.containsKey("loopValue")))
    for (const dependency of ["loopType", "loopValue"]) {
      if (changes.containsKey(dependency))
        continue;
      const value = properties3.tryGetProperty(dependency);
      if (value !== void 0)
        changes.set(dependency, NativeJsonDomNode.parse(value.getRawText(), void 0, {}, services.JsonDomHashContext));
    }
  if (type3 === "AI" && (changes.containsKey("type") || changes.containsKey("outputVariables")))
    for (const dependency of ["type", "outputVariables"]) {
      if (changes.containsKey(dependency))
        continue;
      const value = properties3.tryGetProperty(dependency);
      if (value !== void 0)
        changes.set(dependency, NativeJsonDomNode.parse(value.getRawText(), void 0, {}, services.JsonDomHashContext));
    }
  for (const issue4 of validateNativeWorkflowNodePropertySchemas(type3, services.SerializeDefaultNodeToElement(changes), contract4, services.PropertyPrimitives, true, true))
    errors.push(issue4);
  if (current !== null)
    try {
      validateNativeWorkflowGenerateDocumentResources(type3, changes, current.Requirements.Request, services);
      if (type3 === "Loop" && (changes.containsKey("loopType") || changes.containsKey("loopValue")))
        validateNativeWorkflowLoopListVariableReference(type3, nativeListObject(NativeJsonDomNode.parse(properties3.getRawText(), void 0, {}, services.JsonDomHashContext)).asObject(), current.Requirements.ContextScope);
      const taskUrl = changes.get("taskurl");
      if (taskUrl instanceof NativeJsonDomValue) {
        const url = taskUrl.tryGetValue(nativeJsonDomTypes.string);
        if (url.success && !isBuilderWhitespace(url.value ?? ""))
          for (const issue4 of getNativeWorkflowTaskFormReferenceErrors(current.Requirements.ContextScope, type3, properties3, services.DirectContext))
            errors.push(issue4);
      }
    } catch (error2) {
      argumentError(error2, errors, services);
    }
  return errors;
}
async function validateNativeWorkflowNodeDraftGraph(resourceCatalog, current, services, signal) {
  const errors = [], elements = [], containers = /* @__PURE__ */ new Map();
  const collect = (nodes, container) => {
    for (const node of nativeListObject(nodes)) {
      if (!(node instanceof NativeJsonDomObject)) {
        errors.push("Graph elements must be objects.");
        continue;
      }
      elements.push(node);
      containers.set(node, container);
      const children = node.get("children");
      if (children instanceof NativeJsonDomArray)
        collect(children, text4(node.get("id")));
    }
  };
  collect(getNativeWorkflowNodeGraphNodes(nativeListObject(current.State).Definition, services.JsonDomHashContext), null);
  const baseline = /* @__PURE__ */ new Map();
  const index = (nodes) => {
    for (const node of filterSequence(nodes, (value) => value instanceof NativeJsonDomObject)) {
      const element7 = node, key2 = text4(element7.get("id"));
      if (key2 !== null)
        baseline.set(key2, services.SerializeDefaultNodeToElement(element7));
      const children = element7.get("children");
      if (children instanceof NativeJsonDomArray)
        index(children);
    }
  };
  const before = current.State.DesignerBaseline;
  if (before !== null)
    index(getNativeWorkflowNodeGraphNodes(before, services.JsonDomHashContext));
  const ids = /* @__PURE__ */ new Set(), byId = /* @__PURE__ */ new Map();
  for (const element7 of elements) {
    const key2 = text4(element7.get("id"));
    if (isBuilderWhitespace(key2 ?? "") || ids.has(key2))
      errors.push("Graph element identities must be nonempty and unique.");
    else
      ids.add(key2);
    if (!isBuilderWhitespace(key2 ?? "") && !byId.has(key2))
      byId.set(key2, element7);
    if (text4(element7.get("resourceid")) !== key2)
      errors.push(`Element '${key2 ?? ""}' has conflicting identities.`);
    const value = element7.get("stencil")?.get("id"), parsed = value instanceof NativeJsonDomValue ? value.tryGetValue(nativeJsonDomTypes.string) : null;
    if (!parsed?.success || isBuilderWhitespace(parsed.value ?? ""))
      errors.push(`Element '${key2 ?? ""}' requires a stencil id.`);
    for (const field of ["incoming", "outgoing", "children"])
      if (element7.get(field) !== null && !(element7.get(field) instanceof NativeJsonDomArray))
        errors.push(`Element '${key2 ?? ""}' ${field} must be an array.`);
  }
  if (errors.length === 0)
    for (const element7 of elements) {
      const key2 = id2(element7), prior = baseline.get(key2);
      if (prior !== void 0 && !elementEquals(prior.getProperty("stencil"), services.SerializeDefaultNodeToElement(element7.get("stencil"))))
        errors.push(`Element '${key2}' cannot change stencil during a draft update.`);
      if (readNativeWorkflowNodeStencil(element7) === "SequenceFlow" && (element7.get("source")?.get("id") == null || element7.get("target")?.get("id") == null))
        errors.push(`SequenceFlow '${key2}' requires source and target identities.`);
      for (const field of ["source", "target"]) {
        const reference2 = element7.get(field);
        if (!(reference2 instanceof NativeJsonDomObject))
          continue;
        const target2 = text4(reference2.get("id"));
        if (target2 === null)
          continue;
        if (!ids.has(target2))
          errors.push(`Element '${key2}' references missing ${field} '${target2}'.`);
        else {
          const targetElement = nativeListObject(byId.get(target2)), loopBodyStart = field === "source" && containers.get(element7) === target2 && readNativeWorkflowNodeStencil(targetElement) === "LoopBody";
          if (!loopBodyStart && containers.get(element7) !== containers.get(targetElement))
            errors.push(`Element '${key2}' cannot reference ${field} '${target2}' across container boundaries.`);
        }
      }
      for (const field of ["incoming", "outgoing"]) {
        const references = element7.get(field);
        if (!(references instanceof NativeJsonDomArray))
          continue;
        for (const reference2 of filterSequence(references, (value) => value instanceof NativeJsonDomObject)) {
          const target2 = text4(reference2.get("id"));
          if (target2 === null || !ids.has(target2))
            errors.push(`Element '${key2}' contains a dangling ${field} reference.`);
        }
      }
      for (const issue4 of await validateNativeWorkflowNodeDraftProperties(resourceCatalog, services.SerializeDefaultNodeToElement(element7), baseline.get(key2) ?? null, services, signal, current))
        errors.push(issue4);
    }
  if (nativeListObject(current.State.PendingFormulaArtifacts).size > 0 || nativeListObject(current.State.PendingExpressionArtifacts).size > 0)
    errors.push("Apply pending delegated artifacts before saving the draft.");
  const warnings = [];
  for (const element7 of elements)
    for (const warning of getNativeWorkflowNodeExecutionConfigurationWarnings(element7))
      warnings.push(warning);
  if (errors.length === 0) {
    const requirements2 = current.Requirements, strict = await validateNativeWorkflowNodes(resourceCatalog, new NativeWorkflowNodeAgentContext(current.Execution, new NativeWorkflowNodeAgentRequirements(requirements2.Request, requirements2.ContextScope, false, requirements2.RequiredNodeTypes, requirements2.ConsumedVariables), current.State, current.Bindings), services, signal), report = serializeNativeWorkflowNodeStrictContent(strict.Content);
    for (const field of ["errors", "warnings"]) {
      const issues = report.tryGetProperty(field);
      if (issues !== void 0)
        for (const issue4 of issues.enumerateArray())
          warnings.push(issue4.getString());
    }
  }
  const valid = errors.length === 0;
  return new NativeToolExecutionResult(new NativeWorkflowNodeDraftValidationContent(valid, errors, warnings, valid && warnings.length === 0), null, valid ? NativeToolExecutionStatus.Completed : NativeToolExecutionStatus.Rejected);
}
async function validateNativeWorkflowNodes(resourceCatalog, current, services, signal) {
  signal?.throwIfAborted();
  if (nativeListObject(current.Requirements).IsDesignerDraft)
    return await validateNativeWorkflowNodeDraftGraph(resourceCatalog, current, services, signal);
  const all = getNativeWorkflowNodeGraphNodes(current.State.Definition, services.JsonDomHashContext), errors = [], failures = [...concatNativeListSequence(current.State.FormulaDelegationFailures, current.State.ExpressionDelegationFailures)].sort(([left], [right]) => ordinal2(left, right)), warnings = failures.map(([key2, value]) => `Delegation for '${key2}' failed with ${nativeListObject(value).Code ?? ""}: ${nativeListObject(value).Message ?? ""}`), elements = [...mapNativeListSequence(all, (item) => nativeListObject(item).asObject())], ids = [...mapNativeListSequence(descendantsNativeWorkflowValidationElements(elements), (item) => text4(nativeListObject(item).get("id")) ?? "")];
  if (ids.some((value) => isBuilderWhitespace(value)))
    errors.push("Every graph element must have a non-empty id.");
  if (new Set(ids).size !== ids.length)
    errors.push("Graph element ids must be unique.");
  for (const element7 of descendantsNativeWorkflowValidationElements(elements)) {
    const key2 = text4(nativeListObject(element7).get("id")), resourceId = text4(nativeListObject(element7).get("resourceid"));
    if (isBuilderWhitespace(resourceId ?? ""))
      errors.push(`Graph element '${key2 ?? ""}' must have a non-empty resourceid.`);
    else if (key2 !== resourceId)
      errors.push(`Graph element '${key2 ?? ""}' must use the same id and resourceid.`);
  }
  if (errors.length > 0)
    return new NativeToolExecutionResult(new NativeWorkflowNodeIdentityValidationContent(false, errors, warnings, []), null, NativeToolExecutionStatus.Rejected);
  const nodes = elements.filter((item) => readNativeWorkflowNodeStencil(item) !== "SequenceFlow"), flows = elements.filter((item) => readNativeWorkflowNodeStencil(item) === "SequenceFlow");
  for (const loop of filterSequence(nodes, (item) => readNativeWorkflowNodeStencil(item) === "Loop"))
    try {
      validateNativeWorkflowLoopListVariableReference("Loop", loop.get("properties")?.asObject() ?? new NativeJsonDomObject([], void 0, services.JsonDomHashContext), current.Requirements.ContextScope);
    } catch (error2) {
      argumentError(error2, errors, services);
    }
  for (const [flow, insideLoopBody] of enumerateNativeWorkflowSequenceFlows(all))
    try {
      const value = flow.get("properties")?.get("conditioninfo");
      validateNativeWorkflowSequenceDirectReferences(value instanceof NativeJsonDomArray ? value : new NativeJsonDomArray([], void 0, services.JsonDomHashContext), current.Requirements.ContextScope, insideLoopBody);
    } catch (error2) {
      argumentError(error2, errors, services);
    }
  const nodeIds = new Set(nodes.map(id2)), flowsById = services.ToDictionaryOrdinal(flows, id2), aliases = services.ToDictionaryOrdinalWithValue(nativeListEnumerable(current.State.Elements), (pair) => nativeListObject(pair[1]).Id, (pair) => pair[0]);
  validateNativeWorkflowContentListSelections(nodes, aliases, errors, services);
  if (nodes.length === 0)
    errors.push("The graph must contain at least one workflow node.");
  for (const start of filterSequence(nodes, (item) => readNativeWorkflowNodeStencil(item) === "StartNoneEvent")) {
    const startId = id2(start), alias = services.GetValueOrDefault(aliases, startId, startId);
    if (flows.some((flow) => side(flow, "target") === startId))
      errors.push(`StartNoneEvent '${alias}' must not have incoming SequenceFlows. Recall and resubmission are platform-native behavior and must not be modeled as a connection back to StartNoneEvent.`);
  }
  for (const flow of flows) {
    const flowId = id2(flow), source2 = side(flow, "source"), target2 = side(flow, "target");
    if (source2 === null || !nodeIds.has(source2))
      errors.push(`SequenceFlow '${flowId}' has an invalid source.`);
    else if (!hasNativeWorkflowGraphReference(findNativeWorkflowNodeGraphElement(all, source2).get("outgoing")?.asArray() ?? null, flowId))
      errors.push(`SequenceFlow '${flowId}' is missing from its source outgoing references.`);
    if (target2 === null || !nodeIds.has(target2))
      errors.push(`SequenceFlow '${flowId}' has an invalid target.`);
    else if (!hasNativeWorkflowGraphReference(findNativeWorkflowNodeGraphElement(all, target2).get("incoming")?.asArray() ?? null, flowId))
      errors.push(`SequenceFlow '${flowId}' is missing from its target incoming references.`);
    const conditions = flow.get("properties")?.get("conditioninfo");
    if (conditions instanceof NativeJsonDomArray) {
      const counts = /* @__PURE__ */ new Map();
      for (const row of filterSequence(conditions, (item) => item instanceof NativeJsonDomObject)) {
        const key2 = text4(row.get("key"));
        counts.set(key2, (counts.get(key2) ?? 0) + 1);
      }
      if ([...counts].some(([key2, count]) => isBuilderWhitespace(key2 ?? "") || count > 1))
        errors.push(`SequenceFlow '${flowId}' condition keys must be nonempty and unique.`);
      for (let index = 0; index < conditions.count; index++) {
        const condition = conditions.get(index);
        if (!(condition instanceof NativeJsonDomObject))
          continue;
        for (const operand of ["left", "right"]) {
          const value = condition.get(operand);
          if (!(value instanceof NativeJsonDomValue))
            continue;
          const expression = value.tryGetValue(nativeJsonDomTypes.string);
          if (expression.success && isBuilderWhitespace(expression.value ?? ""))
            errors.push(`SequenceFlow '${flowId}' conditioninfo[${services.FormatInt32CurrentCulture(index)}].${operand} must be populated through workflow_nodes_delegate_expression.`);
        }
      }
    }
  }
  const duplicates = [], bySource = /* @__PURE__ */ new Map();
  for (const flow of flows) {
    const source2 = side(flow, "source"), target2 = side(flow, "target");
    let targets = bySource.get(source2);
    if (targets === void 0) {
      targets = /* @__PURE__ */ new Map();
      bySource.set(source2, targets);
    }
    let group = targets.get(target2);
    if (group === void 0) {
      group = { source: source2, target: target2, flows: [] };
      targets.set(target2, group);
      duplicates.push(group);
    }
    group.flows.push(flow);
  }
  for (const group of duplicates)
    if (group.source !== null && group.target !== null && group.flows.length > 1) {
      const labels = [...mapNativeListSequence(mapNativeListSequence(group.flows, id2), (key2) => services.GetValueOrDefault(aliases, key2, key2))].sort(ordinal2);
      errors.push(`SequenceFlows '${labels.join("', '")}' connect the same source and target. Two workflow nodes may have at most one directed SequenceFlow between them.`);
    }
  for (const node of nodes) {
    const nodeId = id2(node);
    for (const reference2 of node.get("incoming")?.asArray() ?? new NativeJsonDomArray([], void 0, services.JsonDomHashContext)) {
      const flowId = text4(reference2?.get("id") ?? null);
      if (flowId === null || !flowsById.has(flowId) || side(nativeListObject(flowsById.get(flowId)), "target") !== nodeId)
        errors.push(`Node '${nodeId}' has an invalid incoming reference '${flowId ?? ""}'.`);
    }
    for (const reference2 of node.get("outgoing")?.asArray() ?? new NativeJsonDomArray([], void 0, services.JsonDomHashContext)) {
      const flowId = text4(reference2?.get("id") ?? null), validRootFlow = flowId !== null && flowsById.has(flowId) && side(nativeListObject(flowsById.get(flowId)), "source") === nodeId, validBody = flowId !== null && isNativeWorkflowLoopBodyOutgoingFlow(node, nodeId, flowId);
      if (!validRootFlow && !validBody)
        errors.push(`Node '${nodeId}' has an invalid outgoing reference '${flowId ?? ""}'.`);
    }
  }
  const positions = /* @__PURE__ */ new Map(), collocated = [];
  for (const node of nodes) {
    const position = node.get("position");
    if (!(position instanceof NativeJsonDomObject) || position.get("x") === null || position.get("y") === null) {
      const key2 = text4(node.get("id")) ?? "";
      errors.push(`Node '${services.GetValueOrDefault(aliases, key2, key2)}' has no position.`);
      continue;
    }
    const x = nativeListObject(position.get("x")).getValue(nativeJsonDomTypes.double), y = nativeListObject(position.get("y")).getValue(nativeJsonDomTypes.double);
    let rows3 = positions.get(x);
    if (rows3 === void 0) {
      rows3 = /* @__PURE__ */ new Map();
      positions.set(x, rows3);
    }
    let group = rows3.get(y);
    if (group === void 0) {
      group = { x, y, nodes: [] };
      rows3.set(y, group);
      collocated.push(group);
    }
    group.nodes.push(node);
  }
  const conflicts = collocated.filter((group) => group.nodes.length > 1).sort((left, right) => services.CompareDouble(left.x, right.x) || services.CompareDouble(left.y, right.y)).map((group) => new NativeWorkflowNodePositionConflict(group.x, group.y, group.nodes.map((node) => {
    const key2 = id2(node);
    return new NativeWorkflowNodePositionConflictMember(services.GetValueOrDefault(aliases, key2, key2), key2, readNativeWorkflowNodeStencil(node));
  }).sort((left, right) => ordinal2(left.alias, right.alias))));
  for (const conflict of conflicts)
    errors.push(`Workflow nodes '${conflict.nodes.map((node) => node.alias).join("', '")}' share position (${services.FormatDoubleInvariant(conflict.x)}, ${services.FormatDoubleInvariant(conflict.y)}).`);
  validateNativeWorkflowTaskOutcomeFlows(nodes, flows, aliases, errors, services);
  for (const issue4 of findNativeWorkflowDirectTaskOutcomeRoutingErrors(nodes, flows, aliases, services))
    errors.push(issue4);
  validateNativeWorkflowSignalEventBranches(nodes, flows, aliases, errors, services);
  validateNativeWorkflowEquivalentNormalEndNodes(nodes, aliases, errors, services);
  validateNativeWorkflowLoopTopology(nodes, aliases, errors, services);
  validateNativeWorkflowLoopBodyConnections(nodes, flows, aliases, errors, services);
  validateNativeWorkflowOrdinaryReachabilityAndRoutingNodes(nodes, flows, aliases, errors, services);
  validateNativeWorkflowRequiredNodeTypes(nodes, current.Requirements.RequiredNodeTypes, errors);
  for (const element7 of elements) {
    const key2 = text4(element7.get("id")) ?? "", alias = services.GetValueOrDefault(aliases, key2, key2);
    for (const issue4 of await validateNativeWorkflowNodeElementProperties(resourceCatalog, current, services.SerializeDefaultNodeToElement(element7), alias, services, signal))
      errors.push(issue4);
  }
  for (const runId2 of [...nativeListObject(current.State.PendingFormulaArtifacts).keys()].sort(ordinal2))
    errors.push(`Formula Artifact '${runId2}' is pending and must be applied through workflow_nodes_apply_formula before validation can succeed.`);
  for (const runId2 of [...nativeListObject(current.State.PendingExpressionArtifacts).keys()].sort(ordinal2)) {
    const target2 = services.GetValueOrDefault(current.State.PendingExpressionTargets, runId2, null) ?? "its delegated target";
    errors.push(`Expression Artifact '${runId2}' for '${target2}' is pending and must be applied through workflow_nodes_apply_expression before validation can succeed.`);
  }
  for (const target2 of [...nativeListEnumerable(current.State.RequiredExpressionTargets)].sort(ordinal2))
    errors.push(`Workflow expression target '${target2 ?? ""}' is required and must be populated through workflow_nodes_delegate_expression before validation can succeed.`);
  const valid = errors.length === 0;
  return new NativeToolExecutionResult(new NativeWorkflowNodeStrictValidationContent(valid, errors, warnings, conflicts, new NativeWorkflowNodeValidationMetrics(nodes.length, flows.length)), null, valid ? NativeToolExecutionStatus.Completed : NativeToolExecutionStatus.Rejected);
}
async function validateNativeWorkflowNodesFromAccessor(resourceCatalog, accessor, contextType, services, signal) {
  return await validateNativeWorkflowNodes(resourceCatalog, getInitializedNativeWorkflowNodeContext(accessor, contextType), services, signal);
}
var NativeWorkflowNodesValidateTool = class _NativeWorkflowNodesValidateTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_validate";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesValidateTool.ToolName;
  }
  get EventDisplayName() {
    return "Validate Workflow Nodes";
  }
  get Description() {
    return "Validate workflow graph identifiers, references, nested node properties, reachability, and unique node positions.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler((signal) => validateNativeWorkflowNodesFromAccessor(this.bindings.GetResourceCatalog(context), this.bindings.GetAgentContext(context), this.bindings.GetNodeContextType(), this.bindings.GetServices(context), signal), [{ Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: false }]);
  }
};

// dist/runtime/owned-workflow-node-run.js
var graphArtifactType = "workflow-node-graph-definition";
var resultSchemaPath = "agents/workflow-agent/node-agent/schemas/result.schema.json";
var deterministicBindings = /* @__PURE__ */ new Set([
  "deterministic:direct-source",
  "deterministic:task-outcome:Approved",
  "deterministic:task-outcome:Rejected",
  "deterministic:task-outcome:Completed"
]);
function assertOwnedNodeValidation(result) {
  const content = result.Content;
  const errors = content && typeof content === "object" && "errors" in content && Array.isArray(content.errors) ? content.errors.filter((error2) => typeof error2 === "string") : [];
  requireValue(result.Status === NativeToolExecutionStatus.Completed, "WorkflowNodeValidationFailed", errors.length ? errors.join("; ") : "ownedNodeRun");
}
function createOwnedWorkflowNodeContextHost(reader, validation2) {
  requireValue(typeof reader.readOwnedRun === "function" && typeof reader.readOwnedDependency === "function", "WorkflowNodeContextHostUnavailable", "ownedRunReader");
  const sourceHostIdentity = deepFreeze(structuredClone(reader.sourceHostIdentity));
  const read3 = async (identity2, signal) => {
    const { material: material2, resources } = await validateOwnedWorkflowNodeRun(reader, identity2, sourceHostIdentity, validation2, signal);
    const fixed = deepFreeze(material2);
    validatedWorkflowNodeMaterials.set(fixed, resources);
    return fixed;
  };
  const host = Object.freeze({
    sourceHostIdentity,
    capture: read3,
    restore: (snapshot, signal) => read3(snapshot.material.identity, signal)
  });
  ownedWorkflowNodeHosts.add(host);
  return host;
}
function decodeArtifact(task) {
  requireValue(task.Status === NativeTaskStatus.Completed && task.OutputDigest && task.OutputSchemaVersion, "WorkflowNodeRunIncomplete", String(task.RunId));
  const raw2 = new NativeJsonElement(task.OutputDigest, { maxDepth: 224 });
  const runId2 = raw2.getProperty("RunId").getRawText();
  const type3 = text(raw2.getProperty("ArtifactType").getString(), "ArtifactType");
  const schemaVersion = raw2.getProperty("SchemaVersion").getString();
  const content = raw2.getProperty("Content").getString();
  const hash3 = sha256(raw2.getProperty("ContentHash").getString());
  requireValue(int64(runId2) === String(task.RunId) && schemaVersion === task.OutputSchemaVersion && content !== null && contentDigest(content) === hash3, "WorkflowNodeArtifactInvalid", String(task.RunId));
  const dependencies = new Set([...raw2.getProperty("DependencyRunIds").enumerateArray()].map((item) => int64(item.getRawText())));
  return { content, hash: hash3, type: type3, dependencies };
}
function snapshotCatalog(resources, agentAllowedScopes) {
  const kinds2 = {
    Prompt: NativeBuilderResourceKind.Prompt,
    Schema: NativeBuilderResourceKind.Schema,
    Sample: NativeBuilderResourceKind.Sample,
    Skill: NativeBuilderResourceKind.Skill,
    BestPractice: NativeBuilderResourceKind.BestPractice,
    Default: NativeBuilderResourceKind.Default,
    Timezone: NativeBuilderResourceKind.Timezone,
    Sdk: NativeBuilderResourceKind.Sdk
  };
  const allowed2 = normalizedScopes(agentAllowedScopes);
  const documents = resources.map((resource) => ({
    RelativePath: resource.relativePath,
    Kind: kinds2[resource.kind],
    Content: resource.content,
    ContentHash: resource.contentHash,
    MediaType: resource.relativePath.endsWith(".json") ? "application/json" : "text/plain"
  }));
  const visible = (path2, requested) => scopeAllows(path2, allowed2) && scopeAllows(path2, normalizedScopes(requested));
  return {
    async GetAsync(path2, scopes, signal) {
      signal?.throwIfAborted();
      return visible(path2, scopes) ? documents.find((document) => document.RelativePath === path2) ?? null : null;
    },
    async ListAsync(prefix2, scopes, signal) {
      signal?.throwIfAborted();
      return documents.filter((document) => (document.RelativePath === prefix2 || document.RelativePath.startsWith(prefix2 + "/")) && visible(document.RelativePath, scopes));
    },
    async SearchAsync() {
      throw new Error("Workflow node validation does not support resource search.");
    }
  };
}
function delegationFailures(failures) {
  return Object.fromEntries([...failures ?? []].map(([target2, failure]) => {
    requireValue(failure, "WorkflowNodeArtifactInvalid", "delegationFailures");
    return [target2, { code: failure.Code ?? "", message: failure.Message ?? "", childRunId: failure.ChildRunId ?? "" }];
  }));
}
function isOwnedWorkflowTask(task, identity2) {
  return String(task.TenantId) === identity2.tenantId && String(task.PlanId) === identity2.planId && String(task.RunAsUserId) === identity2.principalId;
}
function assertOwnedWorkflowNodeContext(identity2, task, parentTask, context) {
  requireValue(isOwnedWorkflowTask(task, identity2) && String(task.RunId) === identity2.nodeRunId && task.AgentType === "WorkflowNodeAgent" && isOwnedWorkflowTask(parentTask, identity2) && parentTask.AgentType === "WorkflowAgent" && parentTask.RunId === task.ParentRunId && context instanceof NativeWorkflowNodeAgentContext && !context.Requirements.IsDesignerDraft && context.State.Initialized, "WorkflowNodeContextIdentityMismatch", "task/context");
  const execution = context.Execution;
  requireValue(execution.TenantId === task.TenantId && execution.PlanId === task.PlanId && execution.RunAsUserId === task.RunAsUserId && execution.RunId === task.RunId && execution.ParentRunId === task.ParentRunId, "WorkflowNodeContextIdentityMismatch", "context.execution");
  const frames3 = context.Requirements.ContextScope.Frames.filter((frame2) => frame2.Kind === "workflow");
  const original = frames3.length === 1 && frames3[0] ? readNativeFormulaWorkflowFrame(frames3[0]) : null;
  requireValue(original && original.Id === identity2.target.workflowId && original.Key === identity2.target.key && original.WorkflowType === 2, "WorkflowNodeContextIdentityMismatch", "workflowFrame");
  const variables = JSON.parse(frames3[0].Data.getProperty("Variables").getRawText());
  assertJson(variables);
  object(variables, "variables");
  return { context, original, variables };
}
async function readAppliedWorkflowNodeChildren(context, identity2, readChild, signal) {
  const applied = context.State.AppliedChildArtifacts;
  requireValue(applied, "WorkflowNodeArtifactInvalid", "appliedChildArtifacts");
  const children = [];
  const childTypes = /* @__PURE__ */ new Map();
  for (const [runId2, hash3] of applied) {
    const key2 = int64(runId2);
    const child3 = await readChild(BigInt(key2), signal);
    requireValue(child3 && isOwnedWorkflowTask(child3, identity2) && String(child3.ParentRunId) === identity2.nodeRunId && String(child3.RunId) === key2, "WorkflowNodeContextIdentityMismatch", "dependencyRun");
    const proof = decodeArtifact(child3);
    requireValue(proof.hash === hash3, "WorkflowNodeArtifactInvalid", "dependencyHash");
    childTypes.set(runId2, child3.AgentType + "/" + proof.type);
    children.push(child3);
  }
  const formula = context.State.AppliedFormulaBindings, expression = context.State.AppliedExpressionBindings;
  requireValue(formula && [...formula.values()].every((runId2) => runId2 !== null && (childTypes.get(runId2) === "WorkflowFormulaAgent/workflow-formula-expression" || deterministicBindings.has(runId2))) && expression && [...expression.values()].every((runId2) => runId2 !== null && childTypes.get(runId2) === "WorkflowExpressionAgent/workflow-expression-html"), "WorkflowNodeArtifactInvalid", "artifactBindings");
  requireValue(context.State.PendingFormulaTargets?.size === 0 && context.State.PendingExpressionTargets?.size === 0, "WorkflowNodeRunIncomplete", "pendingArtifactTargets");
  return children;
}
async function openOwnedWorkflowNodeResources(run, signal) {
  const { resourceSnapshot } = run;
  const source2 = await readCompleteWorkflowResources(run.catalog, run.allowedScopes, signal);
  const nodeAgentBinding = source2.builderBindings.find((binding2) => binding2.agentType === "WorkflowNodeAgent");
  const resultSchema = requireFixedResource(source2.resources, resultSchemaPath, "Schema");
  const originalDocuments = [...resourceSnapshot.Resources].sort((left, right) => left.RelativePath < right.RelativePath ? -1 : left.RelativePath > right.RelativePath ? 1 : 0);
  const originalSnapshotId = contentDigest(originalDocuments.map((document) => document.RelativePath + "|" + document.ContentHash).join("\n"));
  const projected = await LocalResourceCatalog.prototype.resolveBuilderSnapshot.call(run.catalog, "WorkflowNodeAgent", signal);
  requireValue(resourceSnapshot.AgentType === "WorkflowNodeAgent" && resourceSnapshot.SnapshotId === nodeAgentBinding.snapshotId && resourceSnapshot.SnapshotId === originalSnapshotId && originalDocuments.every((document) => contentDigest(document.Content) === document.ContentHash) && projected.snapshotId === nodeAgentBinding.snapshotId && projected.resultSchemaJson && resourceSnapshot.ResultSchemaJson && same23(JSON.parse(resourceSnapshot.ResultSchemaJson), JSON.parse(projected.resultSchemaJson)), "WorkflowNodeContextResourceMismatch", "originalResourceSnapshot");
  return { source: source2, nodeAgentBinding, resultSchema, catalog: snapshotCatalog(source2.resources, nodeAgentBinding.allowedScopes) };
}
async function validateOwnedWorkflowNodeRun(reader, identity2, sourceHostIdentity, services, signal) {
  signal?.throwIfAborted();
  const run = await reader.readOwnedRun(identity2, signal);
  requireValue(run, "WorkflowNodeRunUnavailable", identity2.nodeRunId);
  const { task, parentTask } = run;
  const { context, original, variables } = assertOwnedWorkflowNodeContext(identity2, task, parentTask, run.context);
  const artifact = decodeArtifact(task);
  requireValue(artifact.type === graphArtifactType && task.OutputSchemaVersion === "1.0" && context.State.Definition, "WorkflowNodeArtifactInvalid", "nodeGraph");
  const graph = object(JSON.parse(artifact.content), "nodeGraph");
  requireValue(Array.isArray(graph.nodes) && same23(graph, JSON.parse(context.State.Definition.getRawText())), "WorkflowNodeContextDefinitionMismatch", "nodeGraph");
  assertJson(graph.nodes);
  const children = await readAppliedWorkflowNodeChildren(context, identity2, (runId2, token) => reader.readOwnedDependency(identity2, runId2, token), signal);
  requireValue(children.every((child3) => artifact.dependencies.has(int64(String(child3.RunId)))), "WorkflowNodeArtifactInvalid", "dependencyRunIds");
  const { source: source2, nodeAgentBinding, resultSchema, catalog } = await openOwnedWorkflowNodeResources(run, signal);
  const validation2 = await validateNativeWorkflowNodes(catalog, context, services, signal);
  signal?.throwIfAborted();
  assertOwnedNodeValidation(validation2);
  const proofText = JSON.stringify({
    outputDigest: task.OutputDigest,
    taskVersion: String(task.Version),
    contextVersion: String(context.Version),
    requirementsHash: contentDigest(nativeWorkflowNodeAgentRequirementsType.serialize(context.Requirements)),
    stateHash: contentDigest(nativeWorkflowNodeAgentStateType.serialize(context.State))
  });
  const material2 = {
    identity: identity2,
    sourceHostIdentity,
    resourceRelease: source2.release,
    nodeAgentBinding,
    graph: { nodes: graph.nodes },
    context: {
      kind: "WorkflowFinalizedValidationContext",
      mode: "Finalized",
      resultSchema,
      workflow: { workflowType: 2, variables, pages: original.Pages.map((page) => ({ id: page.Id, type: page.Type })) },
      state: {
        aliasesById: Object.fromEntries([...context.State.Elements ?? []].flatMap(([alias, value]) => value?.Id ? [[value.Id, alias]] : [])),
        requiredNodeTypes: (context.Requirements.RequiredNodeTypes ?? []).map((value) => text(value, "requiredNodeTypes")),
        formulaFailures: delegationFailures(context.State.FormulaDelegationFailures),
        expressionFailures: delegationFailures(context.State.ExpressionDelegationFailures),
        pendingFormulaArtifacts: [],
        pendingExpressionArtifacts: [],
        pendingExpressionTargets: {},
        requiredExpressionTargets: []
      }
    },
    hostProof: { format: "owned-workflow-node-output-digest-v1", encoding: "base64", content: Buffer.from(proofText, "utf8").toString("base64"), contentHash: contentDigest(proofText) }
  };
  return { material: material2, resources: source2.resources };
}

// dist/runtime/native-workflow-node-finalize.js
function graphText(element7, property) {
  return element7.get(property)?.getValue(nativeJsonDomTypes.string) ?? null;
}
async function finalizeNativeWorkflowNodes(catalog, accessor, layoutServices, validationServices, signal) {
  signal?.throwIfAborted();
  const current = getInitializedNativeWorkflowNodeContext(accessor, layoutServices.ContextType);
  if (current.Requirements.IsDesignerDraft)
    return NativeToolExecutionResult.Reject("workflow_node_not_finalized", "Use Designer draft validation for a Designer draft.");
  const graph = parseNativeWorkflowNodeGraph(current.State.Definition, current.Bindings.JsonDomHashContext);
  const root = graph.get("nodes");
  if (!(root instanceof NativeJsonDomArray))
    return NativeToolExecutionResult.Reject("workflow_node_not_finalized", "Workflow graph must contain a node array.");
  const elements = [...root].filter((element7) => element7 instanceof NativeJsonDomObject);
  const bodyIds = new Set(elements.filter((element7) => readNativeWorkflowNodeStencil(element7) === "LoopBody").map((element7) => graphText(element7, "resourceid") ?? ""));
  const orphanLoops = /* @__PURE__ */ new Set();
  const incidentFlows = /* @__PURE__ */ new Set();
  if (!current.Requirements.RequiredNodeTypes?.includes("Loop")) {
    for (const element7 of elements) {
      if (readNativeWorkflowNodeStencil(element7) !== "Loop" || bodyIds.has(graphText(element7, "bodyRef") ?? ""))
        continue;
      const id3 = graphText(element7, "id");
      if (!id3)
        continue;
      orphanLoops.add(id3);
      for (const flow of elements) {
        if (!(flow instanceof NativeJsonDomObject) || readNativeWorkflowNodeStencil(flow) !== "SequenceFlow")
          continue;
        const from = flow.get("source")?.asObject(), to = flow.get("target")?.asObject();
        if ((!from || graphText(from, "id") !== id3) && (!to || graphText(to, "id") !== id3))
          continue;
        const flowId = graphText(flow, "id");
        if (flowId)
          incidentFlows.add(flowId);
      }
    }
  }
  for (const id3 of incidentFlows)
    removeNativeWorkflowGraphConnection(root, id3);
  for (const id3 of orphanLoops)
    removeNativeWorkflowGraphElement(root, id3);
  synchronizeNativeWorkflowTaskOutcomeConditions(root, layoutServices.Outcomes);
  const retained3 = new Map([...current.State.Elements ?? []].filter(([, value]) => !value?.Id || !orphanLoops.has(value.Id) && !incidentFlows.has(value.Id)));
  await saveNativeWorkflowNodeGraphDefinition(accessor, layoutServices.ContextType, graph, layoutServices, signal, retained3);
  const layout = await layoutNativeWorkflowNodes(layoutServices, catalog, accessor, signal);
  if (layout.Status !== NativeToolExecutionStatus.Completed)
    return layout;
  const validation2 = await validateNativeWorkflowNodesFromAccessor(catalog, accessor, layoutServices.ContextType, validationServices, signal);
  if (validation2.Status !== NativeToolExecutionStatus.Completed)
    return validation2;
  return NativeToolExecutionResult.CompleteAgent("Workflow node graph layout and validation completed.", validation2.Content, validation2.StructData);
}
var NativeWorkflowNodesFinalizeTool = class _NativeWorkflowNodesFinalizeTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_finalize";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesFinalizeTool.ToolName;
  }
  get EventDisplayName() {
    return "Finalize Workflow Nodes";
  }
  get Description() {
    return "Apply workflow layout and validate the resulting graph. Run after graph edits and required node delegations.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler((signal) => finalizeNativeWorkflowNodes(this.bindings.GetResourceCatalog(context), this.bindings.GetAgentContext(context), this.bindings.GetLayoutServices(context), this.bindings.GetServices(context), signal), [{ Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: false }]);
  }
};

// dist/runtime/native-context-accessor.js
function serializeContextObject(host, value) {
  if (value == null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return host.serializeContextObject(value);
}
var NativeAgentContextAccessorRuntime = class _NativeAgentContextAccessorRuntime {
  task;
  contextStore;
  registry;
  host;
  #current;
  constructor(task, contextStore, registry, current, host) {
    this.task = task;
    this.contextStore = contextStore;
    this.registry = registry;
    this.host = host;
    this.#current = current;
  }
  get Current() {
    return this.#current;
  }
  static async LoadAsync(task, contextStore, registry, host, signal) {
    let record4 = await contextStore.GetAsync(task.TenantId, task.RunId, signal);
    if (record4 === null) {
      if (task.ParentRunId !== null)
        nativeExecutionStateError(`Child Agent Context for run '${task.RunId}' was not created with its required inputs.`);
      const initial = registry.Create(task);
      record4 = NativeAgentContextRegistryRuntime.Serialize(initial, { serializeRequirements: (context) => serializeContextObject(host, context.RequirementsObject), serializeState: (context) => serializeContextObject(host, context.StateObject) });
      await contextStore.CreateAsync(record4, signal);
    }
    return new _NativeAgentContextAccessorRuntime(task, contextStore, registry, registry.Deserialize(task, record4), host);
  }
  GetRequired(type3) {
    return type3.is(this.#current) ? this.#current : nativeExecutionStateError(`Agent '${this.task.AgentType}' cannot access Context '${type3.name}'.`);
  }
  async SetPlanAsync(plan2, stateProjection = null, signal) {
    if (this.#current.Plan !== null) {
      if (elementEquals(this.#current.Plan, plan2))
        return;
      nativeExecutionStateError(`Agent Context for run '${this.task.RunId}' already has a submitted plan.`);
    }
    const projectedState = this.registry.ProjectPlanState(this.#current, stateProjection ?? plan2);
    const saved = await this.contextStore.TrySetPlanAndStateAsync(this.task.TenantId, this.task.RunId, plan2.write("storage", { maxDepth: 224 }), serializeContextObject(this.host, projectedState), this.#current.Version, signal);
    if (!saved)
      this.#concurrencyError();
    await this.#reload(signal);
  }
  async ReplacePlanAsync(plan2, stateProjection = null, signal) {
    if (this.#current.Plan === null)
      nativeExecutionStateError(`Agent Context for run '${this.task.RunId}' has no submitted plan to replace.`);
    const projectedState = this.registry.ProjectPlanState(this.#current, stateProjection ?? plan2);
    const tenantId = this.task.TenantId, runId2 = this.task.RunId, planData = plan2.write("storage", { maxDepth: 224 }), stateData = serializeContextObject(this.host, projectedState), version = this.#current.Version;
    const replace = this.contextStore.TryReplacePlanAndStateAsync;
    if (replace === void 0)
      throw new NativeChildRuntimeError("NotSupportedException", "The Agent Context store does not support versioned plan replacement.");
    const saved = await replace.call(this.contextStore, tenantId, runId2, planData, stateData, version, signal);
    if (!saved)
      this.#concurrencyError();
    await this.#reload(signal);
  }
  async UpdateStateAsync(type3, update, signal) {
    nativeChildNotNull(update, "update");
    const state2 = update(this.GetRequired(type3));
    if (state2 == null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Agent Context state update returned null.");
    await this.#saveState(state2, signal);
  }
  async SetDefinitionAsync(definition, signal) {
    const state2 = this.host.agentState(this.#current.StateObject) ?? nativeExecutionStateError(`Agent Context for run '${this.task.RunId}' cannot update its definition.`);
    await this.#saveState(state2.WithDefinition(definition), signal);
  }
  BuildModelInstructions(resourceSnapshot) {
    return this.host.modelInstructionContext(this.#current).BuildModelInstructions(resourceSnapshot);
  }
  async #saveState(state2, signal) {
    const saved = await this.contextStore.TryUpdateStateAsync(this.task.TenantId, this.task.RunId, serializeContextObject(this.host, state2), this.#current.Version, signal);
    if (!saved)
      this.#concurrencyError();
    await this.#reload(signal);
  }
  async #reload(signal) {
    const record4 = await this.contextStore.GetAsync(this.task.TenantId, this.task.RunId, signal) ?? nativeExecutionStateError(`Agent Context for run '${this.task.RunId}' disappeared after update.`);
    this.#current = this.registry.Deserialize(this.task, record4);
  }
  #concurrencyError() {
    return nativeExecutionStateError(`Agent Context for run '${this.task.RunId}' was modified concurrently.`);
  }
};

// dist/runtime/approval-workflow-node-host.js
function createApprovalWorkflowNodeHost(runtime, layout, validation2) {
  const identity2 = deepFreeze(structuredClone(runtime.identity));
  const tenantId = BigInt(int64(identity2.tenantId)), runId2 = BigInt(int64(identity2.nodeRunId));
  const parentRunId = BigInt(int64(String(runtime.parentRunId))), leaseOwner = text(runtime.leaseOwner, "leaseOwner");
  requireValue(identity2.target.workflowType === 2 && parentRunId !== runId2, "WorkflowNodeContextIdentityMismatch", "approvalRun");
  const readTask = async (id3, signal) => {
    signal?.throwIfAborted();
    const task = await runtime.GetTaskAsync(tenantId, id3, signal);
    signal?.throwIfAborted();
    return task && task.RunId === id3 && isOwnedWorkflowTask(task, identity2) ? Object.freeze({ ...task }) : null;
  };
  const readPair = async (signal) => {
    const task = await readTask(runId2, signal);
    if (!task || task.AgentType !== "WorkflowNodeAgent" || task.ParentRunId !== parentRunId)
      return null;
    const parentTask = await readTask(parentRunId, signal);
    return parentTask?.AgentType === "WorkflowAgent" ? { task, parentTask } : null;
  };
  const readChild = async (id3, signal) => {
    if (id3 === parentRunId || id3 === runId2)
      return null;
    const child3 = await readTask(id3, signal);
    return child3?.ParentRunId === runId2 ? child3 : null;
  };
  const readContext = async (task, signal) => {
    const record4 = await runtime.contextStore.GetAsync(tenantId, runId2, signal);
    signal?.throwIfAborted();
    requireValue(record4 && record4.TenantId === tenantId && record4.PlanId === task.PlanId && record4.RunId === runId2 && record4.AgentType === task.AgentType, "WorkflowNodeContextIdentityMismatch", "persistedContext");
    return runtime.contextRegistry.Deserialize(task, record4);
  };
  const readResources = async (signal) => {
    const resources = await runtime.OpenRunResourcesAsync(tenantId, runId2, signal);
    signal?.throwIfAborted();
    requireValue(resources && same23(resources.catalog.lock, resources.originalRelease), "WorkflowNodeContextResourceMismatch", "originalRelease");
    return resources;
  };
  const reader = {
    sourceHostIdentity: runtime.sourceHostIdentity,
    async readOwnedRun(requested, signal) {
      if (!same23(identity2, requested))
        return null;
      const pair = await readPair(signal);
      if (pair?.task.Status !== NativeTaskStatus.Completed)
        return null;
      const { context } = assertOwnedWorkflowNodeContext(identity2, pair.task, pair.parentTask, await readContext(pair.task, signal));
      return { ...pair, context, ...await readResources(signal) };
    },
    async readOwnedDependency(requested, id3, signal) {
      return same23(identity2, requested) ? readChild(id3, signal) : null;
    }
  };
  const workflow = Object.freeze({ nodeContexts: createOwnedWorkflowNodeContextHost(reader, validation2) });
  let finalizing = false;
  let completionAttempted = false;
  const finalize2 = async (signal) => {
    requireValue(!finalizing && !completionAttempted, "WorkflowNodeCompletionUnavailable", "nodeRun");
    finalizing = true;
    try {
      const pair = await readPair(signal);
      requireValue(pair?.task.Status === NativeTaskStatus.Running && pair.task.SuspendReason === NativeSuspendReason.None && pair.task.LeaseOwner === leaseOwner, "WorkflowNodeRunUnavailable", "leasedNodeRun");
      const { task, parentTask } = pair;
      const accessor = await NativeAgentContextAccessorRuntime.LoadAsync(task, runtime.contextStore, runtime.contextRegistry, runtime.contextHost, signal);
      const current = await readContext(task, signal);
      assertOwnedWorkflowNodeContext(identity2, task, parentTask, accessor.Current);
      requireValue(current.Version === accessor.Current.Version, "WorkflowNodeCompletionUnavailable", "changedContext");
      const { catalog } = await openOwnedWorkflowNodeResources(await readResources(signal), signal);
      const result = await finalizeNativeWorkflowNodes(catalog, accessor, layout, validation2, signal);
      if (result.Status !== NativeToolExecutionStatus.Completed || !result.CompletesAgent)
        return result;
      const { context } = assertOwnedWorkflowNodeContext(identity2, task, parentTask, await readContext(task, signal));
      requireValue(context.Version === accessor.Current.Version && context.State.Definition, "WorkflowNodeCompletionUnavailable", "changedContext");
      const children = await readAppliedWorkflowNodeChildren(context, identity2, readChild, signal);
      const content = context.State.Definition.getRawText();
      const outputSchemaVersion = "1.0";
      const envelope = {
        ArtifactType: "workflow-node-graph-definition",
        SchemaVersion: outputSchemaVersion,
        Content: content,
        ContentHash: contentDigest(content),
        Summary: result.Summary
      };
      const dependencies = children.map((child3) => ({ runId: child3.RunId, version: child3.Version }));
      const outputDigest = `{"RunId":${runId2},"DependencyRunIds":[${children.map((child3) => child3.RunId).join(",")}],${JSON.stringify(envelope).slice(1)}`;
      signal?.throwIfAborted();
      completionAttempted = true;
      let committed;
      try {
        committed = await runtime.TryCompleteNodeRunAsync(tenantId, runId2, deepFreeze({
          leaseOwner,
          taskVersion: task.Version,
          contextVersion: context.Version,
          dependencies,
          outputDigest,
          outputSchemaVersion
        }), signal);
      } catch (error2) {
        throw Object.defineProperty(new ProtocolError("WorkflowNodeCompletionUnknown", "nodeRun"), "cause", { value: error2 });
      }
      requireValue(committed === true, "WorkflowNodeCompletionUnavailable", "completionConflict");
      return result;
    } finally {
      finalizing = false;
    }
  };
  return Object.freeze({ workflow, tools: Object.freeze({ [NativeWorkflowNodesFinalizeTool.ToolName]: finalize2 }) });
}

// dist/runtime/native-workflow-draft-edit-store.js
import { join as join12 } from "node:path";
function workflowDraftMcpAccess(reads) {
  exact(reads, ["baselineRead", "principalRead", "permissionsRead"], [], "workflowDraftReads");
  requireValue(reads.permissionsRead && reads.principalRead, "WorkflowApprovalAuthorityRequired", "reads");
  const permissions = parseMcpBody(reads.permissionsRead);
  return { baselineRead: reads.baselineRead, approval: {
    principalRead: reads.principalRead,
    approvalPermissions: object(permissions, "approvalPermissions")
  } };
}
var baselineFields = [
  "Category",
  "Name",
  "Key",
  "IsItemPerm",
  "AppID",
  "ListID",
  "ProcModelID",
  "Description",
  "Ext",
  "DefResourceID",
  "DefResource",
  "Status",
  "DeployedDefID",
  "WorkflowType",
  "Settings",
  "Deployed",
  "NoRule",
  "Perms"
];
function completeBaseline(response2, target2) {
  const body = object(parseMcpBody(response2), "baselineRead");
  requireValue(response2.isError !== true && body.Status === 0, "WorkflowNativeBaselineUnconfirmed", "baselineRead");
  const baseline = object(body.Data, "baseline");
  exact(baseline, baselineFields, [], "draftCarrier");
  requireValue(String(baseline.AppID) === String(target2.appId) && baseline.ListID === "0" && baseline.ProcModelID === target2.workflowId && baseline.Key === target2.key && String(baseline.WorkflowType) === String(target2.workflowType) && baseline.DefResourceID !== target2.workflowId && baseline.DefResourceID !== target2.applicationId, "WorkflowDraftBaselineTargetMismatch", "baseline");
  return baseline;
}
function approvalAccess(access2, target2) {
  requireValue(access2.approval, "WorkflowApprovalAuthorityRequired", "approval");
  const { principalRead, approvalPermissions } = access2.approval;
  const configuration2 = validateWorkflowPermissionSnapshot({
    Component: "ApprovalForm",
    AppID: target2.appId,
    ListSetID: target2.applicationId,
    ID: target2.workflowId
  }, approvalPermissions);
  return { principalRead, permissionsHash: contentHash(asJson2(configuration2)) };
}
function ownCreate(run, target2, stepKey, parent, own) {
  exact(parent, ["stepKey", "attempt", "requestHash"], [], "confirmedCreate");
  text(parent.stepKey, "confirmedCreate.stepKey");
  sha256(parent.requestHash);
  const step = run.steps.find((item) => item.definition.stepKey === stepKey);
  requireValue(step?.definition.objectKind === "Workflow" && step.definition.operation === "Update" && same23(step.definition.target, target2) && dependsOn(run, step, parent.stepKey) && own && same23(own.identity, run.identity) && same23(own.definition.target, target2) && own.definition.objectKind === "Workflow" && own.definition.operation === "Create" && own.requestHash === parent.requestHash && own.attempt === parent.attempt && own.definition.stepKey === parent.stepKey && same23(own.confirmedIds, [target2.workflowId]) && own.proof === "CompletedSaveAndPreservedRequest", "WorkflowDraftOwnCreateRequired", "confirmedCreate");
  return own;
}
function checkParent(input2, baseline, own) {
  if (isNativeScheduledDraftInput(input2))
    return validateScheduledDraftParent(input2, own);
  const definition = object(own.sourceSchema, "createDefinition");
  requireValue(definition.kind === "NativeApprovalCandidate" && definition.operation === "Create", "WorkflowDraftOwnCreateRequired", "definition");
  const detail2 = object(object(definition.request, "request").detail, "detail");
  requireValue(baseline.DefResourceID === detail2.DefResourceID, "WorkflowOwnBaselineMismatch", "DefResourceID");
}
function editBinding(identity2, scheduled) {
  return {
    environment: identity2.environment,
    host: identity2.host,
    objectId: scheduled ? "workflow.scheduled" : "workflow.approval",
    operation: "update",
    toolName: "appbuilder_component_save",
    contractHash: scheduled ? scheduledWorkflowSaveToolHash : workflowSaveToolHash,
    adapterBinding: scheduled ? SCHEDULED_WORKFLOW_DRAFT_BINDING : WORKFLOW_NATIVE_SAVE_BINDING
  };
}
var NativeWorkflowDraftEditStoreAdapter = class {
  #identity;
  #approval;
  #publication;
  #currentRelease;
  #access;
  #validation;
  constructor(identity2, release, host, dependencies = {}) {
    checkIdentity(identity2);
    this.#identity = deepFreeze(structuredClone(identity2));
    this.#access = host?.withAuthorizedDraft.bind(host);
    this.#validation = dependencies.finalizedValidation;
    this.#publication = captureAppPluginPublication(release);
    this.#currentRelease = deepFreeze(structuredClone(release.components.resources.current.release));
    this.#approval = new NativeWorkflowAdapter(connectionOf(this.#identity), release, dependencies);
  }
  async #authorized(request, use, signal) {
    signal?.throwIfAborted();
    requireValue(this.#access, "WorkflowDraftEditHostRequired", "host");
    let operation4;
    await this.#access(deepFreeze({ identity: this.#identity, ...request }), (access2) => {
      requireValue(!operation4, "WorkflowDraftAuthorizationAlreadyUsed", "host");
      signal?.throwIfAborted();
      operation4 = use(access2);
      return operation4;
    }, signal);
    requireValue(operation4, "WorkflowDraftAuthorizationNotGranted", "host");
    return operation4;
  }
  async prepare(store, revision2, stepKey, attempt, catalog, parentApp, edit, confirmedCreate, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ parentApp, edit, ...confirmedCreate ? { confirmedCreate } : {}, scopes }));
    asJson2(fixed);
    const { target: target2 } = fixed.edit;
    const existing = fixed.edit.kind === "ScheduledDefinition";
    const scheduled = existing || fixed.edit.kind === "ScheduledSettings";
    exact(fixed.edit, scheduled ? ["kind", "target", existing ? "changes" : "settings"] : ["kind", "target"], scheduled ? [] : ["forms", "nodeContextRef", "nodes", "emailExpressions", "listFieldAdditions", "variables"], "edit");
    requireValue(fixed.edit.kind === "Approval" && target2.workflowType === 2 || scheduled && target2.workflowType === 3, "WorkflowDraftEditBindingRequired", "edit");
    const run = await store.loadRun(this.#identity.runId);
    requireValue(run.revision === revision2 && same23(run.identity, this.#identity) && !run.cancelled, "WorkflowDraftRunMismatch", "run");
    const own = fixed.confirmedCreate ? ownCreate(run, target2, stepKey, fixed.confirmedCreate, await store.confirmedSubmission(run.identity.runId, fixed.confirmedCreate.stepKey, fixed.confirmedCreate.attempt)) : null;
    requireValue(existing ? !fixed.confirmedCreate : fixed.edit.kind === "Approval" || own, "WorkflowDraftOwnCreateRequired", "confirmedCreate");
    const catalogLock = captureCatalogLock(catalog, "WorkflowDraftCatalogChanged", signal), releaseDirectory = catalog.releaseDirectory;
    requireValue(same23(catalogLock.release, this.#currentRelease), "WorkflowDraftCurrentReleaseRequired", "catalog");
    const logical = { applicationId: target2.applicationId, workflowId: target2.workflowId, key: target2.key };
    return this.#authorized({
      intent: "Prepare",
      stepKey,
      attempt,
      target: target2,
      parentApp: fixed.parentApp,
      ...fixed.edit.kind === "Approval" && fixed.edit.nodeContextRef ? { nodeContextRef: fixed.edit.nodeContextRef } : {}
    }, async (access2) => {
      const baselineRead = deepFreeze(structuredClone(access2.baselineRead));
      const baseline = completeBaseline(baselineRead, target2);
      const common = {
        objectKind: "Workflow",
        operation: "Update",
        parentApp: fixed.parentApp,
        publication: this.#publication,
        resourceRelease: catalogLock.release,
        allowedScopes: [...fixed.scopes],
        references: []
      };
      let input2;
      if (fixed.edit.kind === "Approval") {
        const authority = approvalAccess(access2, target2);
        const { forms, nodeContextRef, nodes, emailExpressions, listFieldAdditions, variables } = fixed.edit;
        const pageAndFieldEdits = {
          ...forms !== void 0 ? { forms } : {},
          ...variables !== void 0 ? { variables } : {},
          ...listFieldAdditions !== void 0 ? { listFieldAdditions } : {}
        };
        const context = await this.#approval.prepareDraftEditContext(catalog, {
          target: { ...logical, workflowType: 2 },
          baselineRead,
          principalRead: authority.principalRead,
          ...nodeContextRef ? { nodeContextRef } : {},
          ...nodes ? { nodes } : {},
          ...emailExpressions !== void 0 ? { emailExpressions } : {},
          ...pageAndFieldEdits
        }, fixed.scopes, signal);
        requireValue(same23(context.source.release, catalogLock.release), "WorkflowDraftCatalogChanged", "release");
        input2 = {
          ...common,
          target: fixed.edit.target,
          definition: context.candidate,
          resources: context.source.resources,
          nativeFactsHash: workflowNativeFactsHash,
          nativeSaveContractHash: workflowSaveContractHash,
          changedPaths: context.changedPaths,
          builderBindings: context.source.builderBindings,
          nodeContextSnapshot: context.snapshot,
          preparation: {
            kind: "ApprovalDraftEdit",
            baseline,
            principal: context.principal,
            ...fixed.confirmedCreate ? { confirmedCreate: fixed.confirmedCreate } : {},
            actionPermissionsHash: authority.permissionsHash,
            ...pageAndFieldEdits
          }
        };
      } else if (fixed.edit.kind === "ScheduledDefinition") {
        const resources = await scheduledWorkflowDraftResources(catalog, fixed.scopes, signal);
        const { changes } = fixed.edit;
        exact(changes, [], ["name", "description", "settings", "nodes", "variables", "pageurls"], "changes");
        const encoded = encodeExistingSchedule({ ...changes, target: { ...logical, workflowType: 3 }, baselineRead }, this.#publication, resources, signal);
        input2 = {
          ...common,
          target: fixed.edit.target,
          ...encoded,
          resources,
          nativeFactsHash: scheduledConstructionFactsHash,
          scheduledDraftContractHash,
          baselineRead: asJson2(baselineRead),
          preparation: { kind: "ScheduledDraftEdit", changes }
        };
      } else {
        const resources = await scheduledWorkflowDraftResources(catalog, fixed.scopes, signal), { settings } = fixed.edit;
        input2 = {
          ...common,
          target: fixed.edit.target,
          definition: encodeScheduledDraftSettingsEdit({
            target: { ...logical, workflowType: 3 },
            baselineRead,
            settings
          }, this.#publication, resources, signal),
          resources,
          nativeFactsHash: scheduledConstructionFactsHash,
          scheduledDraftContractHash,
          confirmedCreate: fixed.confirmedCreate,
          baselineRead: asJson2(baselineRead),
          changedPaths: ["/Settings"],
          preparation: { kind: "ScheduledDraftEdit", settings }
        };
      }
      if (own)
        checkParent(input2, baseline, own);
      const built = candidate(input2), args = workflowExecutionArguments(input2), binding2 = editBinding(this.#identity, scheduled);
      const normalized = normalizedScopes(fixed.scopes), paths2 = input2.resources.map((resource) => resource.relativePath).filter((path2) => scopeAllows(path2, normalized));
      const snapshot = await createCatalogSnapshot(catalog, paths2, fixed.scopes, signal);
      catalogLock.check();
      requireValue(same23(snapshot.release, input2.resourceRelease) && releaseDirectory === catalog.releaseDirectory, "WorkflowDraftCatalogChanged", "catalog");
      const request = fixRequest({
        candidate: built,
        binding: binding2,
        arguments: args,
        resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
        validation: {
          candidateHash: contentHash(asJson2(built)),
          encodedArgumentsHash: contentHash(args),
          schemaHash: binding2.contractHash,
          policy: "ProductChangeScopedCompatibility",
          checkedPaths: input2.changedPaths
        }
      });
      return withWorkflowDraftEditAuthority(input2, (authority) => store.prepareRequest(this.#identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal, authority));
    }, signal);
  }
  async restore(store, revision2, stepKey, attempt, scopes, signal) {
    const fixedScopes = [...scopes];
    const request = await store.restoreFixedRequest(this.#identity, revision2, stepKey, attempt, signal);
    const run = await store.loadRun(this.#identity.runId);
    requireValue(run.revision === revision2 && same23(run.identity, this.#identity), "WorkflowDraftRunMismatch", "run");
    const step = run.steps.find((item) => item.definition.stepKey === stepKey);
    const state2 = currentAttempt(step), input2 = request.candidate.input;
    requireValue(input2.objectKind === "Workflow" && same23(input2.publication, this.#publication) && same23(input2.allowedScopes, fixedScopes), "WorkflowDraftFixedRequestMismatch", "request");
    const baseline = isNativeScheduledDraftInput(input2) && input2.preparation.kind === "ScheduledDraftEdit" ? completeBaseline(input2.baselineRead, input2.target) : !isScheduledWorkflowExecutionInput(input2) && input2.preparation.kind === "ApprovalDraftEdit" ? input2.preparation.baseline : void 0;
    requireValue(baseline && same23(request.binding, editBinding(this.#identity, input2.target.workflowType === 3)), "WorkflowDraftFixedRequestMismatch", "binding");
    return { request, run, state: state2, input: input2, baseline };
  }
  async #validateApproval(store, state2, input2, access2, signal) {
    requireValue(input2.preparation.kind === "ApprovalDraftEdit", "WorkflowDraftEditBindingRequired", "preparation");
    const current = approvalAccess(access2, input2.target), principal = workflowPrincipalFromCurrentUser(current.principalRead);
    requireValue(current.permissionsHash === input2.preparation.actionPermissionsHash && principal.id === input2.preparation.principal.id, "WorkflowApprovalAuthorityChanged", "principal/permissions");
    const retained3 = state2.prepared?.snapshots[0];
    requireValue(retained3 && "kind" in retained3.ref, "WorkflowDraftCatalogMissing", "snapshot");
    const original = await restoreCatalogSnapshot(retained3.ref, { releaseDirectory: join12(store.directory, retained3.directory, "release") }, signal);
    const source2 = await (input2.nodeContextSnapshot?.kind === "StandaloneWorkflowNodeSnapshot" ? readStandaloneApprovalWorkflowResources : readCompleteWorkflowResources)(original.catalog, input2.allowedScopes, signal);
    requireValue(same23(source2.release, input2.resourceRelease) && same23(source2.resources, input2.resources) && same23(source2.builderBindings, input2.builderBindings), "WorkflowAgentSnapshotMismatch", "resources");
    const node = await this.#approval.restoreNodeContext(input2.nodeContextSnapshot, principal, input2.definition.target, source2, signal, input2.definition.definition, input2.preparation.baseline);
    validateNativeApprovalDefinition(input2.definition.definition, input2.definition.target, principal, { resources: source2.resources, finalizedContext: workflowNodeFinalizedContext(node) }, input2.publication, signal, workflowNodeRunValidation(node, this.#validation));
  }
  async claimMcpEdit(store, revision2, stepKey, attempt, scopes, approvedRequestHash, reads, signal) {
    const { request, run, state: state2, input: input2 } = await this.restore(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(!run.cancelled && state2.state === "Prepared" && !state2.fileAction, "WorkflowDraftEditNotSubmittable", "state");
    requireValue(isNativeScheduledDraftInput(input2) ? input2.preparation.kind === "ScheduledDraftEdit" && "changes" in input2.preparation : input2.preparation.kind === "ApprovalDraftEdit" && input2.nodeContextSnapshot?.kind === "StandaloneWorkflowNodeSnapshot" && !input2.preparation.confirmedCreate, "WorkflowDraftEditBindingRequired", "preparation");
    requireValue(sha256(approvedRequestHash) === request.requestHash, "WorkflowDraftApprovalMismatch", "approvedRequestHash");
    if (!isNativeScheduledDraftInput(input2)) {
      requireValue(reads, "WorkflowApprovalAuthorityRequired", "reads");
      await this.#validateApproval(store, state2, input2, workflowDraftMcpAccess(reads), signal);
    }
    return withWorkflowDraftEditAuthority(input2, async (authority) => {
      const handoff2 = await store.fileHandoff(this.#identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.#identity), signal, authority);
      const claim = await store.claimNativeDispatch(this.#identity, handoff2.run.revision, handoff2.action, signal, authority);
      return {
        revision: claim.run.revision,
        action: handoff2.action,
        requestHash: request.requestHash,
        nativeInvocation: { toolName: "appbuilder_component_save", arguments: claim.request.arguments }
      };
    });
  }
  async acceptMcpEdit(store, revision2, stepKey, attempt, scopes, actionRef, response2, _legacyReadback, signal) {
    const { request, state: state2, input: input2 } = await this.restore(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeScheduledDraftInput(input2) ? input2.preparation.kind === "ScheduledDraftEdit" && "changes" in input2.preparation : input2.preparation.kind === "ApprovalDraftEdit" && input2.nodeContextSnapshot?.kind === "StandaloneWorkflowNodeSnapshot" && !input2.preparation.confirmedCreate, "WorkflowDraftEditBindingRequired", "preparation");
    requireValue(state2.fileAction?.actionRef === actionRef, "WorkflowHostClaimMismatch", "actionRef");
    if (isNativeScheduledDraftInput(input2)) {
      return store.acceptReceipt(this.#identity, revision2, {
        action: state2.fileAction,
        outcome: scheduledDraftSaveResponse(input2, request.requestHash, response2)
      });
    }
    const previous = state2.fileReceipts?.find((receipt) => receipt.outcome.workflowSaveResponse && same23(receipt.outcome.workflowSaveResponse.rawResponse, response2));
    return store.acceptReceipt(this.#identity, revision2, {
      action: state2.fileAction,
      outcome: previous?.outcome ?? workflowNativeSaveResponse(input2, request.requestHash, response2)
    });
  }
  async submitOnce(store, revision2, stepKey, attempt, scopes, signal) {
    const { request, run, state: state2, input: input2, baseline } = await this.restore(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(!run.cancelled && state2.state === "Prepared" && !state2.fileAction, "WorkflowDraftEditNotSubmittable", "state");
    const parent = isNativeScheduledDraftInput(input2) ? input2.confirmedCreate : input2.preparation.kind === "ApprovalDraftEdit" ? input2.preparation.confirmedCreate : void 0;
    const own = parent ? ownCreate(run, input2.target, stepKey, parent, await store.confirmedSubmission(run.identity.runId, parent.stepKey, parent.attempt)) : null;
    requireValue(input2.preparation.kind === "ApprovalDraftEdit" || own || input2.preparation.kind === "ScheduledDraftEdit" && "changes" in input2.preparation, "WorkflowDraftOwnCreateRequired", "confirmedCreate");
    if (own)
      checkParent(input2, baseline, own);
    const nodeIdentity = !isNativeScheduledDraftInput(input2) && input2.nodeContextSnapshot?.kind === "WorkflowNodeContextSnapshot" ? input2.nodeContextSnapshot.material.identity : void 0;
    return this.#authorized({
      intent: "Submit",
      stepKey,
      attempt,
      target: input2.target,
      parentApp: input2.parentApp,
      requestHash: request.requestHash,
      ...nodeIdentity ? { nodeContextRef: { tenantId: nodeIdentity.tenantId, planId: nodeIdentity.planId, nodeRunId: nodeIdentity.nodeRunId } } : {}
    }, async (access2) => {
      const save = access2.save;
      requireValue(typeof save === "function", "WorkflowDraftWriteLeaseRequired", "host");
      if (input2.preparation.kind === "ApprovalDraftEdit" && !isNativeScheduledDraftInput(input2)) {
        await this.#validateApproval(store, state2, input2, access2, signal);
      }
      return withWorkflowDraftEditAuthority(input2, async (authority) => {
        const handoff2 = await store.fileHandoff(this.#identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.#identity), signal, authority);
        const claim = await store.claimNativeDispatch(this.#identity, handoff2.run.revision, handoff2.action, signal, authority);
        let response2;
        try {
          signal?.throwIfAborted();
          response2 = asJson2(await save({ registeredToolName: registeredTool("appbuilder_component_save"), arguments: claim.request.arguments }, signal));
        } catch {
          response2 = { isError: true };
        }
        let observed = await store.loadRun(this.#identity.runId);
        if (signal?.aborted && !observed.cancelled)
          observed = await store.cancelRun(this.#identity, observed.revision);
        return store.acceptReceipt(this.#identity, observed.revision, { action: handoff2.action, outcome: isNativeScheduledDraftInput(input2) ? scheduledDraftSaveResponse(input2, request.requestHash, response2) : workflowNativeSaveResponse(input2, request.requestHash, response2) });
      });
    }, signal);
  }
  async reconcileUnknown(store, revision2, stepKey, attempt, scopes, signal) {
    const { request, state: state2, input: input2, baseline } = await this.restore(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(state2.state === "WaitingManual" && state2.fileAction && !state2.pausedBy, "WorkflowDraftReconciliationUnavailable", "action");
    const { actionRef } = state2.fileAction;
    return this.#authorized({
      intent: "ReconcileUnknown",
      stepKey,
      attempt,
      target: input2.target,
      parentApp: input2.parentApp,
      actionRef,
      requestHash: request.requestHash
    }, async (access2) => {
      const current = completeBaseline(access2.baselineRead, input2.target);
      const submission = object(object(request.arguments, "arguments").detail, "detail");
      const approval = input2.preparation.kind === "ApprovalDraftEdit" ? input2.preparation : void 0;
      const transport = approval ? { ...normalizeApprovalComponentRead(current, native_workflow_generated_default.contract.Schema), Deployed: false } : current;
      const permissionsMatch = !approval || approvalAccess(access2, input2.target).permissionsHash === approval.actionPermissionsHash;
      const observation = permissionsMatch && (!approval || current.Deployed === approval.baseline.Deployed) && same23(transport, submission) ? "SubmittedCarrierObserved" : permissionsMatch && same23(current, baseline) ? "OriginalCarrierObserved" : "DifferentCarrierObserved";
      return deepFreeze({
        actionRef,
        requestHash: request.requestHash,
        observation,
        readHash: contentHash(asJson2(current)),
        status: "Unknown",
        retryAllowed: false
      });
    }, signal);
  }
};

// dist/runtime/workflow-host-execution.js
var WORKFLOW_SAVE_HOST_COMMAND = "workflow host-submit-draft";
var WORKFLOW_LIFECYCLE_HOST_COMMAND = "workflow host-lifecycle-next";
var WorkflowHostExecutor = class {
  release;
  host;
  dependency;
  #identity;
  #approval;
  constructor(identity2, release, host, dependency) {
    this.release = release;
    this.host = host;
    this.dependency = dependency;
    checkIdentity(identity2);
    this.#identity = deepFreeze(structuredClone(identity2));
  }
  approval() {
    return this.#approval ??= new NativeWorkflowStoreAdapter(this.#identity, this.release, this.dependency);
  }
  async submitDraft(store, revision2, action, scopes, signal) {
    assertCliRelease(this.release, WORKFLOW_SAVE_HOST_COMMAND, { identity: this.#identity });
    const fixed = deepFreeze(structuredClone({ action, scopes }));
    const { stepKey, attempt, actionRef } = fixed.action;
    const request = await store.restoreFixedRequest(this.#identity, revision2, stepKey, attempt, signal);
    const run = await store.loadRun(this.#identity.runId), step = run.steps.find((step2) => step2.definition.stepKey === stepKey);
    const retained3 = step && currentAttempt(step).fileAction;
    requireValue(run.revision === revision2 && !run.cancelled && retained3 && same23(retained3, fixed.action), "WorkflowHostClaimMismatch", "action");
    const input2 = request.candidate.input;
    const submit = (dispatch) => {
      if (input2.objectKind === "ListWorkflowBundle")
        return new NativeListWorkflowStoreAdapter(this.#identity, this.release).submitOnce(store, revision2, fixed.action, dispatch, fixed.scopes, signal);
      if (isNativeScheduledDraftInput(input2) && input2.preparation.kind !== "ScheduledDraftEdit")
        return new NativeScheduledWorkflowStoreAdapter(this.#identity, this.release).submitDraftOnce(store, revision2, fixed.action, dispatch, fixed.scopes, signal);
      requireValue(input2.objectKind === "Workflow" && input2.target.workflowType === 2 && input2.preparation.kind !== "ApprovalDraftEdit" && request.binding.adapterBinding === WORKFLOW_NATIVE_SAVE_BINDING, "WorkflowHostDraftSaveUnavailable", "request");
      return this.approval().submitOnce(store, revision2, fixed.action, dispatch, fixed.scopes, signal);
    };
    requireValue(input2.objectKind === "ListWorkflowBundle" || input2.objectKind === "Workflow" && input2.preparation.kind !== "ScheduledDraftEdit" && input2.preparation.kind !== "ApprovalDraftEdit" && (isNativeScheduledDraftInput(input2) || request.binding.adapterBinding === WORKFLOW_NATIVE_SAVE_BINDING), "WorkflowHostDraftSaveUnavailable", "request");
    const expectedTool = input2.objectKind === "ListWorkflowBundle" ? "appbuilder_list_object_write" : "appbuilder_component_save";
    requireValue(request.binding.toolName === expectedTool && same23(fixed.action.binding, request.binding), "WorkflowHostToolBindingMismatch", "action");
    const preparation = input2.preparation;
    const baseline = "baseline" in preparation ? preparation.baseline : preparation.kind === "ScheduledCarrierRename" ? preparation.source.baseline : void 0;
    requireValue(input2.operation !== "Update" || baseline, "WorkflowHostDraftBaselineRequired", "request");
    return withWorkflowHostAction(this.host, this.release, {
      identity: this.#identity,
      operation: "SaveDraft",
      registeredToolName: registeredTool(expectedTool),
      arguments: request.arguments,
      contractHash: request.binding.contractHash,
      requestHash: request.requestHash,
      actionRef,
      source: { stepKey, attempt, requestHash: request.requestHash },
      ...baseline ? { baselineHash: contentHash(asJson2(baseline)) } : {}
    }, (dispatch) => submit(async (claimed, transportSignal) => {
      requireValue(same23(claimed, request), "WorkflowHostClaimMismatch", "request");
      return dispatch(transportSignal);
    }), signal);
  }
  async lifecycleNext(store, revision2, scopes, signal) {
    assertCliRelease(this.release, WORKFLOW_LIFECYCLE_HOST_COMMAND, { identity: this.#identity });
    const fixedScopes = deepFreeze([...scopes]), run = await store.loadRun(this.#identity.runId);
    const lifecycle = run.workflowLifecycle;
    requireValue(same23(run.identity, this.#identity) && run.revision === revision2 && lifecycle, "WorkflowHostLifecycleRunMismatch", "run");
    const summary = workflowLifecycleSummary(run), phase = nextWorkflowLifecyclePhase(lifecycle);
    if (summary.status !== "Ready" || !phase)
      return { run, summary };
    const adapter = this.approval();
    const expected = workflowLifecycleCallData(run, lifecycle, phase);
    const execute2 = (publication2) => {
      const action = {
        identity: this.#identity,
        operation: phase,
        registeredToolName: expected.registeredToolName,
        arguments: expected.arguments,
        contractHash: expected.contractHash,
        requestHash: expected.requestHash,
        source: { stepKey: lifecycle.sourceStepKey, attempt: lifecycle.sourceAttempt, requestHash: lifecycle.sourceRequestHash },
        ...publication2 ? { baselineHash: publication2.baselineHash } : {}
      };
      return withWorkflowHostAction(this.host, this.release, action, async (dispatch) => {
        const claimed = await adapter.lifecycleNext(store, revision2, fixedScopes, signal), { call } = claimed;
        requireValue(call?.requestHash === expected.requestHash, "WorkflowHostClaimMismatch", "lifecycle");
        let raw2;
        if (publication2) {
          const recorded = await recordWorkflowPublication(store, publication2.target, { ...action, actionRef: call.actionRef }, () => dispatch(signal), async () => {
            const current2 = await store.loadRun(this.#identity.runId);
            requireValue(current2.revision === claimed.run.revision && !current2.cancelled && same23(current2.workflowLifecycle?.calls.at(-1), call), "WorkflowHostClaimMismatch", "lifecycle");
          }, signal);
          raw2 = recorded.record.observation.status === "Unknown" ? { isError: true } : recorded.response;
        } else {
          try {
            raw2 = await dispatch(signal);
          } catch {
            raw2 = { isError: true };
          }
        }
        let current = await store.loadRun(this.#identity.runId);
        if (signal?.aborted && !current.cancelled)
          current = await store.cancelRun(this.#identity, current.revision);
        const accepted = await adapter.acceptLifecycleResponse(store, current.revision, call.actionRef, raw2, fixedScopes);
        return { run: accepted.run, summary: workflowLifecycleSummary(accepted.run) };
      }, signal);
    };
    if (phase !== "Publish")
      return execute2();
    const restored = await adapter.restorePrepared(store, revision2, lifecycle.sourceStepKey, lifecycle.sourceAttempt, fixedScopes, signal);
    return verifyWorkflowPublicationBaseline(this.host, this.release, this.#identity, restored.request, async (baselineHash) => {
      await ensureNoWorkflowPublicationClaim(store, this.#identity, restored.input.target);
      return execute2({ target: restored.input.target, baselineHash });
    }, signal);
  }
};

// dist/runtime/data-report-publication-store.js
import { join as join13 } from "node:path";
import { randomUUID as randomUUID17 } from "node:crypto";
var DATA_REPORT_PUBLICATION_TOOL = registeredTool("appbuilder_component_publish");
var readPin = native_data_report_generated_default.tools.appbuilder_component_get;
var DATA_REPORT_PUBLICATION_CONTRACTS = deepFreeze({
  componentGet: sha256(readPin.declarationHash),
  componentPublish: sha256(WORKFLOW_LIFECYCLE_TOOLS[pinnedTool("appbuilder_component_publish")].declarationHash)
});
function checkTarget(target2) {
  exact(target2, ["applicationId", "reportId"], [], "target");
  int64(target2.applicationId);
  int64(target2.reportId);
  requireValue(target2.applicationId !== target2.reportId, "DataReportPublicationTargetInvalid", "target");
}
function publicationCall(identity2, target2, baselineHash) {
  const call = {
    formatVersion: "DataReportPublication-1.0",
    identity: identity2,
    registeredToolName: DATA_REPORT_PUBLICATION_TOOL,
    arguments: { applicationId: target2.applicationId, kind: "DataReport", resourceId: target2.reportId },
    baselineHash: sha256(baselineHash),
    contractHash: DATA_REPORT_PUBLICATION_CONTRACTS.componentPublish,
    policy: "PublishCurrentSavedDefinitionWithPossibleInitialLoad"
  };
  return deepFreeze({ ...call, requestHash: contentHash(asJson2(call)) });
}
function publicationBaseline(response2, target2) {
  const body = exact(parseMcpBody(response2), ["Status", "Data"], ["Message", "TotalCount"], "read");
  requireValue(body.Status === 0, "DataReportPublicationReadFailed", "read");
  const detail2 = object(body.Data, "detail");
  const model = object(detail2.Model, "Model"), list = object(detail2.List, "List");
  requireValue(model.ID === target2.reportId && list.ListID === target2.reportId && (list.Type === 64 || list.Type === "64") && Array.isArray(detail2.Fields) && detail2.Fields.length > 0 && Array.isArray(detail2.Layouts) && [...detail2.Fields, ...detail2.Layouts].every((child3) => object(child3, "detail item").ListID === target2.reportId), "DataReportPublicationBaselineMismatch", "detail");
  const draft = typeof model.ResourceDraft === "string" ? model.ResourceDraft.trim() : "";
  let resource;
  try {
    resource = draft ? JSON.parse(draft) : null;
  } catch {
    resource = null;
  }
  requireValue(resource !== null && typeof resource === "object" && !Array.isArray(resource), "DataReportResourceDraftRequired", "detail.Model.ResourceDraft");
  return deepFreeze(structuredClone(detail2));
}
function observe2(target2, response2) {
  try {
    const body = exact(parseMcpBody(response2), ["Status", "ResourceId"], ["Code", "Message"], "publish");
    if (body.ResourceId === target2.reportId && (body.Status === "Published" || body.Status === "Failed") && [body.Code, body.Message].every((value) => value === void 0 || value === null || typeof value === "string"))
      return { status: body.Status, resourceId: target2.reportId, responseHash: contentHash(asJson2(response2)) };
  } catch {
    return { status: "Unknown", reason: "NoExactResponse" };
  }
  return { status: "Unknown", reason: "NoExactResponse" };
}
var DataReportPublicationStore = class {
  store;
  host;
  writer;
  constructor(store, host) {
    this.store = store;
    this.host = host;
    this.writer = new LocalWriter(store.directory);
  }
  path(identity2, target2) {
    const { environment, endpoint: endpoint2 } = identity2;
    return join13(this.store.directory, `data-report-publication-${contentHash(asJson2({ environment, endpoint: endpoint2, target: target2 }))}.json`);
  }
  async load(identity2, target2) {
    const path2 = this.path(identity2, target2);
    let raw2;
    try {
      raw2 = await readPrivate(path2);
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return [];
      throw error2;
    }
    const envelope = exact(JSON.parse(raw2), ["history", "historyHash"], [], "publication history");
    requireValue(Array.isArray(envelope.history) && contentHash(asJson2(envelope.history)) === envelope.historyHash, "DataReportPublicationRecordMismatch", "history");
    const history = envelope.history;
    for (const record4 of history) {
      exact(record4, ["actionRef", "call"], ["observation"], "publication record");
      const owner = record4.call.identity;
      checkIdentity(owner);
      requireValue(this.path(owner, target2) === path2 && same23(record4.call, publicationCall(owner, target2, record4.call.baselineHash)), "DataReportPublicationRecordMismatch", "call");
      const observation = record4.observation;
      if (observation?.status === "Unknown") {
        exact(observation, ["status", "reason"], [], "observation");
        requireValue(["NoExactResponse", "TransportInterrupted"].includes(observation.reason), "DataReportPublicationRecordMismatch", "observation");
      } else if (observation) {
        exact(observation, ["status", "resourceId", "responseHash"], [], "observation");
        requireValue(observation.resourceId === target2.reportId && ["Published", "Failed"].includes(observation.status), "DataReportPublicationRecordMismatch", "observation");
        sha256(observation.responseHash);
      }
    }
    return history;
  }
  async put(identity2, target2, history) {
    await atomicReplace(this.path(identity2, target2), JSON.stringify({ history, historyHash: contentHash(asJson2(history)) }));
  }
  async requireRun(identity2, target2, revision2) {
    const run = await this.store.loadRun(identity2.runId);
    requireValue(same23(run.identity, identity2) && (revision2 === void 0 || run.revision === revision2 && !run.cancelled), "DataReportPublicationRunMismatch", "run");
    if (revision2 !== void 0) {
      const unfinished = run.steps.some(({ definition, attempts }) => definition.objectKind === "DataReport" && "kind" in definition.target && definition.target.kind === "DataReport" && definition.target.applicationId === target2.applicationId && definition.target.reportId === target2.reportId && attempts.at(-1)?.state !== "Succeeded");
      requireValue(!unfinished, "DataReportPublicationSaveUnconfirmed", "run");
    }
    return run;
  }
  async available(identity2, target2) {
    const history = await this.load(identity2, target2);
    requireValue(!history.some((record4) => record4.call.identity.runId === identity2.runId), "DataReportPublicationAlreadyClaimed", "run");
    requireValue(history.every((record4) => record4.observation && record4.observation.status !== "Unknown"), "DataReportPublicationUnresolved", "target");
    return history;
  }
  async status(identity2, target2) {
    checkIdentity(identity2);
    checkTarget(target2);
    const fixed = deepFreeze(structuredClone({ identity: identity2, target: target2 }));
    await this.requireRun(fixed.identity, fixed.target);
    const record4 = (await this.load(fixed.identity, fixed.target)).find((record5) => same23(record5.call.identity, fixed.identity));
    return record4 ? deepFreeze({
      actionRef: record4.actionRef,
      call: record4.call,
      result: record4.observation ?? { status: "Unknown", reason: "ClaimedWithoutReceipt" }
    }) : null;
  }
  async prepare(identity2, revision2, target2, read3) {
    checkIdentity(identity2);
    checkTarget(target2);
    requireValue(matchesMcpEndpoint(identity2) && isNativeHost(identity2.host), "DataReportPublicationHostMismatch", "host");
    const fixed = deepFreeze(structuredClone({ identity: identity2, target: target2, read: read3 }));
    exact(fixed.read, ["toolName", "contractHash", "arguments", "response"], [], "read");
    requireValue(fixed.read.toolName === "appbuilder_component_get" && same23(fixed.read.arguments, { applicationId: fixed.target.applicationId, componentType: "DataReport", componentId: fixed.target.reportId }), "DataReportPublicationReadMismatch", "read");
    const run = await this.requireRun(fixed.identity, fixed.target, revision2);
    requireValue(run.steps.some((step) => "applicationId" in step.definition.target && step.definition.target.applicationId === fixed.target.applicationId), "DataReportPublicationRunMismatch", "applicationId");
    await this.available(fixed.identity, fixed.target);
    const baseline = publicationBaseline(fixed.read.response, fixed.target);
    return publicationCall(fixed.identity, fixed.target, contentHash(asJson2(baseline)));
  }
  async claim(identity2, revision2, target2, read3, approvedRequestHash, signal) {
    const call = await this.prepare(identity2, revision2, target2, read3);
    requireValue(approvedRequestHash === call.requestHash, "DataReportPublicationApprovalRequired", "approval");
    return this.claimCall(call, revision2, signal);
  }
  async claimCall(call, revision2, signal, checkHost) {
    const target2 = { applicationId: call.arguments.applicationId, reportId: call.arguments.resourceId };
    return this.writer.withWriter(async () => {
      await this.requireRun(call.identity, target2, revision2);
      const history = await this.available(call.identity, target2);
      checkHost?.();
      signal?.throwIfAborted();
      const record4 = { actionRef: randomUUID17(), call };
      await this.put(call.identity, target2, [...history, record4]);
      return deepFreeze(record4);
    });
  }
  async accept(identity2, target2, actionRef, requestHash, response2) {
    checkIdentity(identity2);
    checkTarget(target2);
    sha256(requestHash);
    const fixed = deepFreeze(structuredClone({ identity: identity2, target: target2, response: response2 }));
    await this.requireRun(fixed.identity, fixed.target);
    return this.writer.withWriter(async () => {
      const history = await this.load(fixed.identity, fixed.target), record4 = history.at(-1);
      requireValue(record4 && record4.actionRef === actionRef && record4.call.requestHash === requestHash && same23(record4.call.identity, fixed.identity) && !record4.observation, "DataReportPublicationClaimMismatch", "publication record");
      const observation = observe2(fixed.target, fixed.response);
      await this.put(fixed.identity, fixed.target, [...history.slice(0, -1), { ...record4, observation }]);
      return deepFreeze({ ...record4, result: observation });
    });
  }
  async publish(identity2, revision2, target2, signal) {
    const host = this.host;
    requireValue(host, "DataReportPublicationHostMismatch", "host");
    checkIdentity(identity2);
    checkTarget(target2);
    const fixed = deepFreeze(structuredClone({ identity: identity2, target: target2 }));
    const checkHost = () => requireValue(matchesMcpEndpoint(fixed.identity) && isNativeHost(fixed.identity.host) && same23(host.connection, connectionOf(fixed.identity)) && host.declarations.componentGet && host.declarations.componentPublish, "DataReportPublicationHostMismatch", "host");
    checkHost();
    signal?.throwIfAborted();
    await this.requireRun(fixed.identity, fixed.target, revision2);
    await this.available(fixed.identity, fixed.target);
    const response2 = await host.readComponent({ applicationId: fixed.target.applicationId, componentType: "DataReport", componentId: fixed.target.reportId }, signal);
    const baseline = publicationBaseline(response2, fixed.target);
    const call = publicationCall(fixed.identity, fixed.target, contentHash(asJson2(baseline)));
    checkHost();
    signal?.throwIfAborted();
    const approval = await host.authorizePublish(call, baseline, signal);
    requireValue(approval?.requestHash === call.requestHash, "DataReportPublicationApprovalRequired", "approval");
    const record4 = await this.claimCall(call, revision2, signal, checkHost);
    let observation;
    try {
      await this.requireRun(fixed.identity, fixed.target, revision2);
      checkHost();
      signal?.throwIfAborted();
      observation = observe2(fixed.target, await host.publish(call, signal));
    } catch {
      observation = { status: "Unknown", reason: "TransportInterrupted" };
    }
    await this.writer.withWriter(async () => {
      const history = await this.load(fixed.identity, fixed.target);
      requireValue(history.length > 0 && same23(history.at(-1), record4), "DataReportPublicationClaimMismatch", "publication record");
      await this.put(fixed.identity, fixed.target, [...history.slice(0, -1), { ...record4, observation }]);
    });
    return deepFreeze({ ...record4, result: observation });
  }
};

// dist/runtime/scoped-report-preparation.js
var getComponent = registeredTool("appbuilder_component_get");
var getList = registeredTool("appbuilder_list_metadata_get");
var getWorkflow = registeredTool("appbuilder_workflow_metadata_get");
var listComponents = registeredTool("appbuilder_component_list");
var generateIds = registeredTool("utils_generate_ids");
var reportTitleNamespace = ["DataReport", "DataList", "Document", "FormNewReport"];
var SCOPED_REPORT_READ_CONTRACTS = deepFreeze({
  [getComponent]: native_data_report_generated_default.tools.appbuilder_component_get.declarationHash,
  [getList]: native_data_report_generated_default.tools.appbuilder_list_metadata_get.declarationHash,
  [getWorkflow]: native_workflow_generated_default.tools[pinnedTool("appbuilder_workflow_metadata_get")].declarationHash,
  [listComponents]: native_data_report_generated_default.tools.appbuilder_component_list.declarationHash,
  [generateIds]: native_fields_generated_default.tools.utils_generate_ids.declarationHash
});
var notExecuted = { writeStatus: "NotDispatched", renderingStatus: "NotObserved", dataExecutionStatus: "NotObserved" };
var freezeCopy = (value) => {
  asJson2(value);
  return deepFreeze(structuredClone(value));
};
var trustedPreparations = /* @__PURE__ */ new WeakSet();
function trustedPreparation(value) {
  const prepared2 = deepFreeze(value);
  trustedPreparations.add(prepared2);
  return prepared2;
}
function assertTrustedScopedReportPreparation(value) {
  requireValue(typeof value === "object" && value !== null && trustedPreparations.has(value), "ScopedReportPreparationUntrusted", "preparation");
}
function scope(target2, id3, idKey) {
  exact(target2, ["applicationId", "listSetId", idKey], [], "target");
  int64(target2.applicationId);
  int64(id3);
  requireValue(target2.applicationId === target2.listSetId && target2.applicationId !== id3, "ScopedReportTargetMismatch", "target");
}
function data2(response2) {
  const body = object(parseMcpBody(response2), "response");
  requireValue(response2.isError !== true && body.Status === 0, "ScopedReportReadFailed", "response/Status");
  return object(body.Data, "response/Data");
}
function graphSourceIds(graph) {
  requireValue(Array.isArray(graph?.childshapes), "InvalidDataReportGraph", "graph/childshapes");
  return [...new Set(graph.childshapes.flatMap((shape, index) => {
    const path2 = "graph/childshapes/" + index, node = object(shape, path2);
    return object(node.stencil, path2 + "/stencil").id === "input" ? [int64(object(node.properties, path2 + "/properties").listId)] : [];
  }))];
}
function needsConditionFields(graph, source2) {
  const known = new Set(source2.fields.map((field) => field.FieldName));
  const missing2 = (value) => Array.isArray(value) && value.some((raw2) => {
    const condition = object(raw2, "graph/condition");
    return Array.isArray(condition.conditions) && condition.conditions.length > 0 ? missing2(condition.conditions) : typeof condition.left === "string" && !known.has(condition.left);
  });
  return graph.childshapes.some((shape) => shape.stencil.id === "input" && shape.properties.listId === source2.listId && missing2(shape.properties.conditions));
}
var ScopedReportPreparation = class {
  store;
  host;
  constructor(store, host) {
    this.store = store;
    this.host = host;
  }
  async start(identity2, revision2, target2, kind2, signal, operation4 = "Update") {
    checkIdentity(identity2);
    const fixed = freezeCopy(identity2);
    const verify = async () => {
      signal?.throwIfAborted();
      requireValue(matchesMcpEndpoint(fixed) && isNativeHost(fixed.host) && same23(connectionOf(fixed), this.host.connection), "ScopedReportConnectionMismatch", "host");
      const run = await this.store.loadRun(fixed.runId);
      requireValue(same23(run.identity, fixed) && run.revision === revision2 && !run.cancelled, "ScopedReportRunMismatch", "run");
      const planned = run.steps.flatMap((step2) => {
        const { definition } = step2, stepTarget = definition.target;
        return definition.objectKind === kind2 && definition.operation === operation4 && "kind" in stepTarget && stepTarget.kind === kind2 && Object.entries(target2).every(([key2, value]) => object(stepTarget, "step/target")[key2] === value) ? [{ step: step2, appId: stepTarget.appId, target: stepTarget }] : [];
      });
      requireValue(planned.length === 1, "ScopedReportRunTargetMismatch", "run/steps");
      const { step, appId: appId3, target: executionTarget } = planned[0], attempt = currentAttempt(step);
      requireValue(attempt.state === "Pending", "ScopedReportStepNotPending", step.definition.stepKey);
      signal?.throwIfAborted();
      const binding3 = deepFreeze({ runId: fixed.runId, revision: revision2, stepKey: step.definition.stepKey, attempt: attempt.attempt });
      return { binding: binding3, appId: appId3, target: structuredClone(executionTarget) };
    };
    const { appId: appId2, binding: binding2, target: runTarget } = await verify();
    const read3 = async (call) => {
      await verify();
      const expectedHash = SCOPED_REPORT_READ_CONTRACTS[call.tool];
      requireValue(this.host.declarations[call.tool] === expectedHash, "ScopedReportReadContractUnavailable", call.tool);
      const response2 = await this.host.read(freezeCopy(call), signal);
      await verify();
      requireValue(this.host.declarations[call.tool] === expectedHash, "ScopedReportReadContractUnavailable", call.tool);
      return response2;
    };
    const component = (applicationId, componentId, componentType) => read3({ tool: getComponent, args: { applicationId, componentId, componentType } }).then(data2);
    const list = async (applicationId, listId) => {
      const response2 = await read3({ tool: getList, args: { applicationId, listId } });
      const metadata2 = data2(response2);
      requireValue(metadata2.ListId === listId && metadata2.ListSetId === applicationId && Number.isInteger(metadata2.Type) && metadata2.AppId === appId2 && Array.isArray(metadata2.Fields), "ScopedReportListMismatch", "list");
      return { response: response2, fields: metadata2.Fields };
    };
    return { appId: appId2, binding: binding2, target: runTarget, read: read3, component, list, verify };
  }
  async dashboard(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const fixed = freezeCopy(input2), { target: target2 } = fixed, scopes = freezeCopy([...allowedScopes]);
    exact(fixed, ["target", "sourceListId", "edits"], ["additionalSourceListIds"], "input");
    scope(target2, target2.pageId, "pageId");
    if (fixed.sourceListId !== null) {
      int64(fixed.sourceListId);
      requireValue(fixed.sourceListId !== target2.pageId && fixed.sourceListId !== target2.applicationId, "ScopedReportListMismatch", "sourceListId");
    }
    const session = await this.start(identity2, revision2, target2, "Dashboard", signal);
    dashboardScopes(scopes, signal);
    const entry = captureDashboardCatalogEntry(catalog, signal);
    const carrier = decodeDashboardCarrier(await session.component(target2.applicationId, target2.pageId, "Dashboard"), dashboard_native_schema_generated_default.Schema);
    requireValue(carrier.LayoutID === target2.pageId && carrier.ListID === target2.listSetId, "ScopedReportBaselineMismatch", "dashboard");
    requireDashboardCarrierSourceExtension(carrier);
    const page = JSON.parse(carrier.LayoutView ?? carrier.LayoutInResources.find((item) => item.ID === target2.pageId).Resource);
    const resources = await dashboardPageResources(catalog, scopes, signal, page, fixed.edits);
    const extra = fixed.additionalSourceListIds ?? [];
    requireValue(Array.isArray(extra) && (!extra.length || fixed.sourceListId !== null), "DashboardSourceInvalid", "additionalSourceListIds");
    const ids = fixed.sourceListId === null ? [] : [fixed.sourceListId, ...extra];
    requireValue(new Set(ids).size === ids.length, "DashboardSourceInvalid", "sourceListId");
    const sources = [];
    for (const id3 of ids) {
      requireValue(int64(id3) !== target2.pageId && id3 !== target2.applicationId, "ScopedReportListMismatch", "sourceListId");
      const list = await session.list(target2.applicationId, id3);
      sources.push(projectDashboardTableSource(list.response));
    }
    const [source2 = null, ...additionalSources] = sources;
    const definition = { ...carrier, Type: 103, LayoutView: page };
    const prepared2 = prepareDashboardPageUpdate({ target: target2, source: source2, ...additionalSources.length && { additionalSources }, resources, edits: fixed.edits, baseline: {
      definition,
      proof: "OfflineFixture",
      sourceSchemaHash: source2?.schemaHash ?? contentHash(null)
    } });
    const candidate3 = prepareNativeDashboardUpdate(prepared2, carrier);
    await session.verify();
    entry.check();
    return trustedPreparation({
      object: "Dashboard",
      target: session.target,
      prepared: prepared2,
      candidate: candidate3,
      binding: session.binding,
      changedPaths: prepared2.diff.map((diff) => diff.path),
      baselineHash: contentHash(asJson2(carrier)),
      baselineStatus: "ScopedComponentRead",
      ...notExecuted
    });
  }
  async dataReport(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const fixed = freezeCopy(input2), { target: target2, baselineDefinition, ...edit } = fixed, scopes = dataReportScopes(allowedScopes, signal);
    exact(fixed, ["target"], ["name", "description", "graph", "fieldIds", "baselineDefinition", "schedule", "merchantTimeZone", "views"], "input");
    scope(target2, target2.reportId, "reportId");
    const session = await this.start(identity2, revision2, target2, "DataReport", signal);
    const observed = await session.component(target2.applicationId, target2.reportId, "DataReport");
    const baseline = observed;
    const carrier = inspectDataReportDraftBaseline(baseline, data_report_native_schema_generated_default.Schema);
    requireValue(carrier.Model.ID === target2.reportId && (!baselineDefinition || carrier.Model.ResourceDraft === baselineDefinition.datareport.Resource), "ScopedReportBaselineMismatch", "dataReport");
    if (Object.keys(edit).length && !baselineDefinition && Object.keys(edit).every((key2) => key2 === "name" || key2 === "description")) {
      const name = edit.name === void 0 ? carrier.Model.Name : text(edit.name, "name").trim();
      requireValue(edit.description === void 0 || typeof edit.description === "string", "InvalidString", "description");
      requireValue(name.length > 0, "InvalidString", "name");
      if (name !== carrier.Model.Name)
        await this.assertDataReportTitleAvailable(session.read, target2, name, true);
      const detail2 = structuredClone(baseline);
      const changedPaths = [];
      if (edit.name !== void 0) {
        detail2.Model.Name = name;
        detail2.List.Title = name;
        changedPaths.push("/Model/Name", "/List/Title");
      }
      if (edit.description !== void 0) {
        detail2.Model.Description = edit.description;
        detail2.List.Description = edit.description;
        changedPaths.push("/Model/Description", "/List/Description");
      }
      const definition2 = projectDataReportBaselineDefinition(inspectDataReportDraftBaseline(detail2, data_report_native_schema_generated_default.Schema));
      const request = { applicationId: target2.applicationId, componentType: "DataReport", deleteMissing: false, detail: detail2 };
      const candidate4 = {
        definition: definition2,
        request,
        requestHash: contentHash(request),
        saveSemantics: "Unconfirmed",
        nativeSubmit: false,
        formalIdentity: null
      };
      await session.verify();
      return trustedPreparation({
        object: "DataReport",
        target: session.target,
        prepared: candidate4,
        candidate: candidate4,
        binding: session.binding,
        changedPaths,
        baselineHash: contentHash(asJson2(observed)),
        baselineStatus: "ScopedComponentRead",
        ...notExecuted
      });
    }
    const definition = baselineDefinition ?? projectDataReportBaselineDefinition(carrier);
    if (edit.name !== void 0 && text(edit.name, "name").trim() !== carrier.Model.Name)
      await this.assertDataReportTitleAvailable(session.read, target2, edit.name, true);
    const previousGraph = JSON.parse(carrier.Model.ResourceDraft);
    const graph = edit.graph ?? previousGraph;
    const previousIds = graphSourceIds(previousGraph), nextIds = graphSourceIds(graph);
    const metadata2 = /* @__PURE__ */ new Map();
    for (const listId of /* @__PURE__ */ new Set([...previousIds, ...nextIds])) {
      requireValue(listId !== target2.reportId && listId !== target2.applicationId, "ScopedReportListMismatch", "graph/source");
      const { response: response2 } = await session.list(target2.applicationId, listId);
      const source2 = projectDataReportGraphSource(response2);
      metadata2.set(listId, needsConditionFields(previousGraph, source2) || needsConditionFields(graph, source2) ? projectDataReportGraphSource(response2, true) : source2);
    }
    const prior = previousIds.map((id3) => metadata2.get(id3));
    const candidate3 = await prepareCurrentDataReportGraphSave(catalog, {
      ...edit,
      target: target2,
      graph,
      fieldIds: edit.fieldIds ?? [],
      name: edit.name ?? definition.datareport.Name,
      description: edit.description ?? definition.datareport.Description,
      sources: nextIds.map((id3) => metadata2.get(id3)),
      baseline: {
        target: target2,
        definition,
        carrier,
        proof: "OfflineFixture",
        sources: prior,
        sourceSchemaHashes: Object.fromEntries(prior.map((source2) => [source2.listId, source2.schemaHash]))
      }
    }, scopes, signal);
    const added = candidate3.definition.views.filter((v) => !carrier.Layouts.some((old) => old.LayoutID === v.LayoutID));
    if (added.length) {
      const allocation = await session.read({ tool: generateIds, args: { count: added.length } });
      const supplied = object(allocation.structuredContent, "allocation").result;
      requireValue(allocation.isError !== true && same23(supplied, added.map((view) => view.LayoutID)) && same23(parseMcpBody({ content: allocation.content ?? [] }), supplied), "ReportLayoutAllocationMismatch", "allocation");
    }
    await session.verify();
    return trustedPreparation({
      object: "DataReport",
      target: session.target,
      prepared: candidate3,
      candidate: candidate3,
      binding: session.binding,
      changedPaths: ["/DataReport"],
      baselineHash: contentHash(asJson2(observed)),
      baselineStatus: "ScopedComponentReadWithLocalProjection",
      ...notExecuted
    });
  }
  async createDataReport(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const fixed = freezeCopy(input2), { target: target2 } = fixed, scopes = dataReportScopes(allowedScopes, signal);
    exact(fixed, ["target", "name", "description", "graph", "fieldIds", "viewId"], ["schedule", "merchantTimeZone", "views"], "input");
    scope(target2, target2.reportId, "reportId");
    const session = await this.start(identity2, revision2, target2, "DataReport", signal, "Create");
    await this.assertDataReportTitleAvailable(session.read, target2, fixed.name);
    const sources = [];
    for (const listId of graphSourceIds(fixed.graph)) {
      requireValue(listId !== target2.reportId && listId !== target2.applicationId, "ScopedReportListMismatch", "graph/source");
      const { response: response2 } = await session.list(target2.applicationId, listId);
      const source2 = projectDataReportGraphSource(response2);
      sources.push(needsConditionFields(fixed.graph, source2) ? projectDataReportGraphSource(response2, true) : source2);
    }
    const candidate3 = await prepareCurrentDataReportGraphSave(catalog, { ...fixed, sources }, scopes, signal);
    const ids = /* @__PURE__ */ new Set([target2.reportId, fixed.viewId, ...fixed.fieldIds, ...(fixed.views ?? []).map((v) => v.viewId)]);
    const graph = JSON.parse(candidate3.definition.datareport.Resource);
    for (const shape of graph.childshapes) {
      ids.add(shape.id.slice(2));
      for (const fields of [shape.properties.fields, shape.properties.groups, shape.properties.metrics, shape.properties.dimensions])
        for (const field of fields ?? [])
          ids.add(field.id.slice(2));
    }
    requireValue(ids.size <= 1e3, "DataReportAllocationSizeUnsupported", "graph");
    const allocation = await session.read({ tool: generateIds, args: { count: ids.size } });
    const supplied = object(allocation.structuredContent, "allocation").result;
    requireValue(allocation.isError !== true && Array.isArray(supplied) && supplied.length === ids.size && new Set(supplied).size === ids.size && supplied.every((id3) => ids.has(int64(id3))) && same23(parseMcpBody({ content: allocation.content ?? [] }), supplied), "DataReportAllocationMismatch", "allocation");
    await session.verify();
    return trustedPreparation({
      object: "DataReport",
      target: session.target,
      prepared: candidate3,
      candidate: candidate3,
      binding: session.binding,
      changedPaths: ["/DataReport"],
      baselineHash: contentHash(asJson2({ supplied, sources: sources.map((source2) => source2.schemaHash) })),
      baselineStatus: "NewComponent",
      ...notExecuted
    });
  }
  async assertDataReportTitleAvailable(read3, target2, title, updating = false) {
    const name = text(title, "name").trim().toLowerCase();
    for (const componentType of reportTitleNamespace) {
      const response2 = await read3({ tool: listComponents, args: { applicationId: target2.applicationId, componentType } });
      const body = object(parseMcpBody(response2), "components");
      requireValue(response2.isError !== true && body.Status === 0 && Array.isArray(body.Data) && (body.TotalCount == null || body.TotalCount === body.Data.length), "DataReportComponentDiscoveryFailed", componentType);
      for (const entry of body.Data) {
        const found = object(entry, "component");
        const id3 = int64(found.ID);
        if (updating && componentType === "DataReport" && id3 === target2.reportId)
          continue;
        requireValue(id3 !== target2.reportId && text(found.Name, "Name").trim().toLowerCase() !== name, "DataReportAlreadyExists", componentType);
      }
    }
  }
  async formReport(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const fixed = freezeCopy(input2), { target: target2 } = fixed, scopes = freezeCopy([...allowedScopes]);
    exact(fixed, ["target", "workflowId"], ["baselineDefinition", "edits", "appendListView", "appendViews", "updateListView"], "input");
    const batch = "appendViews" in fixed ? fixed.appendViews : void 0;
    const views = fixed.appendListView !== void 0 ? [fixed.appendListView] : batch;
    const updateListView = "updateListView" in fixed ? fixed.updateListView : void 0;
    const { baselineDefinition: baseline, edits } = fixed;
    requireValue(Number(fixed.appendListView !== void 0) + Number(batch !== void 0) + Number(updateListView !== void 0) + Number(baseline !== void 0 && Array.isArray(edits)) === 1 && (views === void 0 || Array.isArray(views) && views.length > 0) && (views === void 0 && updateListView === void 0 || baseline === void 0 && edits === void 0), "ScopedFormReportUpdateIntentInvalid", "input");
    scope(target2, target2.reportId, "reportId");
    int64(fixed.workflowId);
    const session = await this.start(identity2, revision2, target2, "FormReport", signal);
    const resources = await formReportResources(catalog, scopes, signal);
    const observed = await session.component(target2.applicationId, target2.reportId, "FormNewReport");
    const carrier = decodeFormReportCarrier(observed, native_form_report_generated_default.contract.Schema);
    requireValue(carrier.Model.ID === target2.reportId, "ScopedReportBaselineMismatch", "formReport");
    if (baseline) {
      requireValue(same23(carrier.Model, baseline.formreport) && same23(JSON.parse(text(carrier.List.LayoutView, "List/LayoutView")), baseline.listInfo.LayoutView), "ScopedReportBaselineMismatch", "formReport");
      for (const view of baseline.views) {
        const stored = carrier.Layouts.find((item) => item.LayoutID === view.LayoutID);
        requireValue(stored && same23(JSON.parse(text(stored.LayoutView, "Layouts/LayoutView")), view.LayoutView), "ScopedReportBaselineMismatch", "formReport/layout");
      }
    }
    const key2 = workflowIdentifier(carrier.Model.DefKey, "DefKey");
    const response2 = await session.read({ tool: getWorkflow, args: { applicationId: target2.applicationId, key: key2 } });
    const workflow = object(parseMcpBody(response2), "workflow");
    requireValue(workflow.AppId === session.appId && typeof workflow.Published === "boolean", "ScopedReportWorkflowMismatch", "workflow");
    const source2 = projectFormReportSource(response2, {
      applicationId: target2.applicationId,
      listSetId: target2.listSetId,
      key: key2,
      workflowId: fixed.workflowId,
      workflowType: 2
    }, resources);
    if (views !== void 0 || updateListView !== void 0) {
      const authority = await openCurrentResourceAuthority(catalog, signal);
      const samples2 = await Promise.all([...new Set(views ? views.map(formReportViewSample) : [formReportListViewSample])].map(async (path2) => {
        const sample = await authority.read(path2, scopes, signal);
        requireValue(sample.kind === "Sample", "ReportResourceMetadataMismatch", path2);
        return { relativePath: sample.relativePath, content: sample.content, contentHash: sample.contentHash, kind: sample.kind };
      }));
      const allocate = async (count) => {
        const allocation = await session.read({ tool: generateIds, args: { count } });
        const supplied = object(allocation.structuredContent, "allocation").result;
        requireValue(allocation.isError !== true && Array.isArray(supplied) && supplied.length === count && same23(parseMcpBody({ content: allocation.content ?? [] }), supplied), "ReportLayoutAllocationMismatch", "allocation");
        const ids2 = supplied.map((value) => int64(value, "allocation/ID"));
        requireValue(ids2.every((id3) => id3 !== source2.identity.workflowId && id3 !== target2.applicationId), "ReportLayoutIdentityMismatch", "ID");
        return ids2;
      };
      if (updateListView !== void 0) {
        const mappings = updateListView.appendMappings;
        requireValue(mappings === void 0 || Array.isArray(mappings) && mappings.length > 0, "ReportMappingsInvalid", "appendMappings");
        const context = mappings ? { source: source2, resources, fieldIds: await allocate(mappings.length) } : void 0;
        const { prepared: prepared3, candidate: candidate4, changedPaths } = prepareScopedFormReportViewColumns(target2, carrier, updateListView, samples2, context);
        await session.verify();
        return trustedPreparation({
          object: "FormReport",
          target: session.target,
          prepared: prepared3,
          candidate: candidate4,
          binding: session.binding,
          changedPaths,
          baselineHash: contentHash(asJson2(observed)),
          baselineStatus: "ScopedComponentRead",
          ...notExecuted
        });
      }
      requireValue(views, "ScopedFormReportUpdateIntentInvalid", "input");
      const ids = await allocate(views.length);
      const result = prepareScopedFormReportViews(target2, carrier, views, ids, samples2);
      await session.verify();
      return trustedPreparation({
        object: "FormReport",
        target: session.target,
        prepared: batch ? result.prepared : result.prepared[0],
        candidate: result.candidate,
        binding: session.binding,
        changedPaths: views.map((_, index) => "/Layouts/" + (carrier.Layouts.length + index)),
        baselineHash: contentHash(asJson2(observed)),
        baselineStatus: "ScopedComponentRead",
        ...notExecuted
      });
    }
    requireValue(baseline && edits, "ScopedFormReportUpdateIntentInvalid", "input");
    const { prepared: prepared2, candidate: candidate3 } = prepareScopedFormReportUpdate({ target: target2, source: source2, resources, edits, baseline: {
      definition: baseline,
      sourceIdentity: source2.identity,
      sourceSchemaHash: source2.schemaHash,
      proof: "OfflineFixture"
    } }, carrier);
    await session.verify();
    return trustedPreparation({
      object: "FormReport",
      target: session.target,
      prepared: prepared2,
      candidate: candidate3,
      binding: session.binding,
      changedPaths: prepared2.diff.map((diff) => diff.path),
      baselineHash: contentHash(asJson2(carrier)),
      baselineStatus: "ScopedComponentReadWithLocalProjection",
      unmappedDomainProperties: ["fields.IsFilter", "views.Read"],
      ...notExecuted
    });
  }
};

// dist/runtime/scoped-report-save.js
import { randomUUID as randomUUID18 } from "node:crypto";
import { join as join14 } from "node:path";
var tool = registeredTool("appbuilder_component_save");
var trustedSavePreparations = /* @__PURE__ */ new WeakSet();
var trustedStoreRequests = /* @__PURE__ */ new WeakSet();
var actionIds = {
  Dashboard: "Dashboard/UpdateScoped",
  FormReport: "FormReport/UpdateScoped",
  DataReport: "DataReport/SaveGraph"
};
var componentTypes = {
  Dashboard: "Dashboard",
  FormReport: "FormNewReport",
  DataReport: "DataReport"
};
var detailId = (kind2, detail2) => kind2 === "Dashboard" ? detail2.LayoutID : object(detail2.Model, "detail/Model").ID;
var json21 = (value) => {
  assertJson(value);
  return value;
};
var same27 = (left, right) => canonicalJson(json21(left)) === canonicalJson(json21(right));
function checkedRequest(preparation) {
  assertJson(preparation);
  const { object: kind2, target: target2, candidate: candidate3 } = preparation;
  exact(target2, ["kind", "workspaceId", "appId", "applicationId", "listSetId", ...kind2 === "Dashboard" ? ["pageId"] : ["reportId"]], [], "target");
  const objectId = kind2 === "Dashboard" ? target2.pageId : target2.reportId;
  int64(target2.applicationId);
  int64(target2.listSetId);
  int64(objectId);
  requireValue(target2.kind === kind2 && target2.applicationId === target2.listSetId && Number.isInteger(target2.appId) && target2.appId > 0 && target2.applicationId !== objectId && preparation.binding.revision >= 0 && preparation.binding.attempt > 0 && preparation.binding.stepKey.length > 0 && preparation.binding.runId.length > 0 && Array.isArray(preparation.changedPaths) && preparation.changedPaths.length > 0 && preparation.changedPaths.every((path2) => typeof path2 === "string" && path2.startsWith("/")), "ScopedReportSaveTargetMismatch", "target/binding/changedPaths");
  const request = object(candidate3.request, "candidate/request");
  exact(request, ["applicationId", "componentType", "deleteMissing", "detail"], [], "candidate/request");
  const detail2 = object(request.detail, "candidate/request/detail");
  requireValue(preparation.writeStatus === "NotDispatched" && request.applicationId === target2.applicationId && request.componentType === componentTypes[kind2] && request.deleteMissing === false && detailId(kind2, detail2) === objectId, "ScopedReportSaveRequestMismatch", "candidate/request");
  if (kind2 === "Dashboard")
    requireValue(detail2.ListID === target2.listSetId, "ScopedReportSaveOwnerMismatch", "candidate/request/detail/ListID");
  else
    requireValue(object(detail2.List, "candidate/request/detail/List").ListID === target2.reportId, "ScopedReportSaveOwnerMismatch", "candidate/request/detail/List");
  requireValue(candidate3.requestHash === contentHash(json21(candidate3.request)) && preparation.baselineHash === sha256(preparation.baselineHash), "ScopedReportSaveHashMismatch", "candidate/requestHash");
  return json21(request);
}
function makeStoreRequest(preparation) {
  const request = checkedRequest(preparation);
  const create = preparation.baselineStatus === "NewComponent";
  requireValue(!create || preparation.object === "DataReport", "ScopedReportPreparationKindMismatch", "object");
  return deepFreeze({
    actionId: create ? "DataReport/CreateGraph" : actionIds[preparation.object],
    object: preparation.object,
    target: structuredClone(preparation.target),
    binding: structuredClone(preparation.binding),
    candidate: structuredClone(preparation.candidate),
    request,
    requestHash: contentHash(request),
    candidateHash: contentHash(json21(preparation.candidate)),
    registeredToolName: tool,
    baselineHash: preparation.baselineHash,
    baselineStatus: preparation.baselineStatus,
    checkedPaths: [...preparation.changedPaths],
    policy: "ProductChangeScopedCompatibility"
  });
}
function storeRequest(preparation) {
  requireValue(trustedSavePreparations.has(preparation), "ScopedReportPreparationUntrusted", "preparation");
  const request = makeStoreRequest(preparation);
  trustedStoreRequests.add(request);
  return request;
}
function checkRunBinding(identity2, revision2, binding2) {
  const run = object(identity2, "identity");
  requireValue(run.runId === binding2.runId && revision2 === binding2.revision, "ScopedReportSaveRunMismatch", "identity/revision");
}
function preparationFromStoreRequest(request) {
  return {
    object: request.object,
    target: request.target,
    candidate: request.candidate,
    binding: request.binding,
    changedPaths: request.checkedPaths,
    baselineHash: request.baselineHash,
    baselineStatus: request.baselineStatus,
    writeStatus: "NotDispatched"
  };
}
function responseOutcome(preparation, requestHash, action, rawResponse) {
  const raw2 = json21(rawResponse), result = { status: "Unknown", partialReceipts: [] };
  let acknowledgement;
  try {
    const body = object(parseMcpBody(rawResponse), "response");
    if (typeof body.Status === "number" || typeof body.Status === "string")
      result.actualStatus = body.Status;
    const exactFields = preparation.object === "FormReport" ? ["Status"] : ["Status", "Data"];
    exact(body, exactFields, preparation.object === "FormReport" ? ["Data", "Message", "TotalCount", "Receipt", "PartialReceipts"] : ["Message", "TotalCount"], "response");
    const accepted = rawResponse.isError !== true && body.Status === 0 && (preparation.object === "FormReport" ? body.Data === void 0 || body.Data === true : body.Data === true) && body.Receipt === void 0 && (body.PartialReceipts === void 0 || Array.isArray(body.PartialReceipts) && body.PartialReceipts.length === 0);
    if (accepted) {
      const detail2 = object(object(checkedRequest(preparation), "request").detail, "request/detail");
      const objectId = preparation.object === "Dashboard" ? preparation.target.pageId : preparation.target.reportId;
      acknowledgement = deepFreeze({
        kind: "ScopedReportSaveAcknowledgement",
        object: preparation.object,
        workspaceId: preparation.target.workspaceId,
        appId: preparation.target.appId,
        applicationId: preparation.target.applicationId,
        listSetId: preparation.target.listSetId,
        objectId: int64(objectId),
        componentType: componentTypes[preparation.object],
        requestHash: sha256(requestHash),
        responseHash: contentHash(raw2),
        actionHash: contentHash(action)
      });
      result.status = "Succeeded";
      result.receipt = acknowledgement;
      delete result.error;
      requireValue(detailId(preparation.object, detail2) === objectId, "ScopedReportSaveIdentityMismatch", "request/detail");
    }
  } catch {
    acknowledgement = void 0;
    delete result.receipt;
  }
  if (!acknowledgement) {
    result.status = "Unknown";
    result.error = { code: "ScopedReportSaveNotConfirmed", paths: [], source: "Transport", disposition: "manual" };
  }
  return deepFreeze({
    status: acknowledgement ? "Succeeded" : "Unknown",
    result,
    response: { kind: "ScopedReportSaveResponse", rawResponse: raw2, responseHash: contentHash(raw2) },
    ...acknowledgement ? { acknowledgement } : {}
  });
}
function observeScopedReportSaveResponse(request, action, rawResponse) {
  return responseOutcome(preparationFromStoreRequest(request), request.requestHash, action, rawResponse);
}
function recordOutcome(outcome) {
  return json21(outcome);
}
var FileScopedReportSaveStore = class {
  directory;
  constructor(directory2) {
    this.directory = directory2;
  }
  actionDirectory(binding2) {
    return join14(this.directory, contentHash([binding2.runId, binding2.stepKey, binding2.attempt]));
  }
  async readJson(path2) {
    try {
      return json21(JSON.parse(await readPrivate(path2)));
    } catch (error2) {
      if (errorCode(error2) === "ENOENT")
        return null;
      throw error2;
    }
  }
  async prepare(identity2, revision2, request) {
    checkRunBinding(identity2, revision2, request.binding);
    requireValue(trustedStoreRequests.has(request), "ScopedReportStoreRequestUntrusted", "request");
    const preparation = preparationFromStoreRequest(request), rebuilt = makeStoreRequest(preparation);
    requireValue(same27(rebuilt, request), "ScopedReportStoreRequestMismatch", "request");
    const directory2 = await privateDirectory(this.actionDirectory(request.binding));
    return new LocalWriter(directory2).withWriter(async () => {
      requireValue(await this.readJson(join14(directory2, "prepared.json")) === null, "ScopedReportSaveAlreadyPrepared", "action");
      await atomicReplace(join14(directory2, "prepared.json"), canonicalJson(json21({ identity: identity2, revision: revision2, request })));
      return { requestHash: request.requestHash };
    });
  }
  /** Compare a newly rebuilt, Hard-Validated preparation with the exact record previously shown for approval. */
  async assertPrepared(identity2, revision2, request) {
    checkRunBinding(identity2, revision2, request.binding);
    requireValue(trustedStoreRequests.has(request), "ScopedReportStoreRequestUntrusted", "request");
    const rebuilt = makeStoreRequest(preparationFromStoreRequest(request));
    requireValue(same27(rebuilt, request), "ScopedReportStoreRequestMismatch", "request");
    const directory2 = await privateDirectory(this.actionDirectory(request.binding));
    return new LocalWriter(directory2).withWriter(async () => {
      const prepared2 = await this.readJson(join14(directory2, "prepared.json"));
      requireValue(prepared2, "ScopedReportSavePreparationMissing", "action");
      const record4 = object(prepared2, "prepared");
      requireValue(same27(record4.identity, identity2) && record4.revision === revision2 && same27(record4.request, request), "ScopedReportSavePreparationChanged", "prepared");
      return { requestHash: request.requestHash };
    });
  }
  async claimOnce(identity2, revision2, binding2, requestHash) {
    checkRunBinding(identity2, revision2, binding2);
    const directory2 = await privateDirectory(this.actionDirectory(binding2));
    return new LocalWriter(directory2).withWriter(async () => {
      const prepared2 = await this.readJson(join14(directory2, "prepared.json"));
      requireValue(prepared2, "ScopedReportSavePreparationMissing", "action");
      const record4 = object(prepared2, "prepared");
      requireValue(same27(record4.identity, identity2) && record4.revision === revision2, "ScopedReportSaveRunMismatch", "prepared");
      const request = object(record4.request, "prepared/request");
      const rebuilt = makeStoreRequest(preparationFromStoreRequest(request));
      requireValue(same27(binding2, request.binding) && requestHash === request.requestHash && same27(rebuilt, request), "ScopedReportSaveRequestMismatch", "request");
      if (request.object === "Dashboard") {
        const payload = object(rebuilt.request, "request");
        requireDashboardCarrierSourceExtension(object(payload.detail, "request/detail"));
      }
      requireValue(await this.readJson(join14(directory2, "claim.json")) === null, "ScopedReportSaveAlreadyClaimed", "action");
      const action = {
        formatVersion: "1.0",
        actionRef: randomUUID18(),
        kind: "Submit",
        identity: json21(identity2),
        stepKey: binding2.stepKey,
        attempt: binding2.attempt,
        requestHash: sha256(requestHash),
        binding: json21(binding2),
        toolName: tool,
        argumentsHash: contentHash(request.request)
      };
      const claim = deepFreeze({ action, requestHash, call: { registeredToolName: tool, arguments: request.request } });
      await atomicReplace(join14(directory2, "claim.json"), canonicalJson(json21({ identity: identity2, revision: revision2, requestHash, claim })));
      return claim;
    });
  }
  async accept(identity2, revision2, binding2, requestHash, action, outcome) {
    checkRunBinding(identity2, revision2, binding2);
    const directory2 = await privateDirectory(this.actionDirectory(binding2));
    return new LocalWriter(directory2).withWriter(async () => {
      const claimRaw = await this.readJson(join14(directory2, "claim.json"));
      requireValue(claimRaw, "ScopedReportSaveClaimMissing", "action");
      const claimRecord = object(claimRaw, "claim");
      const claim = object(claimRecord.claim, "claim/claim");
      requireValue(same27(claimRecord.identity, identity2) && claimRecord.revision === revision2 && claimRecord.requestHash === requestHash && same27(claim.action, action) && claim.requestHash === requestHash, "ScopedReportSaveClaimMismatch", "action");
      const requestRaw = await this.readJson(join14(directory2, "prepared.json"));
      requireValue(requestRaw, "ScopedReportSavePreparationMissing", "action");
      const request = object(object(requestRaw, "prepared").request, "prepared/request");
      requireValue(same27(makeStoreRequest(preparationFromStoreRequest(request)), request) && request.requestHash === requestHash && same27(request.request, claim.call.arguments), "ScopedReportSaveRequestMismatch", "request");
      const observed = responseOutcome(preparationFromStoreRequest(request), requestHash, action, object(outcome.response, "outcome/response").rawResponse);
      requireValue(same27(observed, outcome), "ScopedReportSaveOutcomeMismatch", "outcome");
      const outcomePath = join14(directory2, "outcome.json"), existing = await this.readJson(outcomePath);
      if (existing) {
        const stored = object(existing, "storedOutcome");
        requireValue(stored.requestHash === requestHash && stored.actionHash === contentHash(action) && same27(stored.outcome, recordOutcome(outcome)), "ScopedReportSaveOriginalResponseMismatch", "response");
        return outcome;
      }
      await atomicReplace(outcomePath, canonicalJson({ requestHash, actionHash: contentHash(action), outcome: recordOutcome(outcome) }));
      return outcome;
    });
  }
  async status(binding2, requestHash) {
    const directory2 = await privateDirectory(this.actionDirectory(binding2)), raw2 = await this.readJson(join14(directory2, "outcome.json"));
    if (raw2) {
      const stored = object(raw2, "outcome");
      requireValue(stored.requestHash === requestHash, "ScopedReportSaveRequestMismatch", "requestHash");
      return object(stored.outcome, "outcome/value");
    }
    const claimed = await this.readJson(join14(directory2, "claim.json"));
    if (!claimed)
      return null;
    const record4 = object(claimed, "claim");
    requireValue(record4.requestHash === requestHash, "ScopedReportSaveRequestMismatch", "requestHash");
    return { status: "Unknown", state: "ClaimedAwaitingOriginalResponse", action: object(record4.claim, "claim/claim").action };
  }
  async verifyDataReport(identity2, revision2, binding2, requestHash, read3) {
    checkRunBinding(identity2, revision2, binding2);
    const directory2 = await privateDirectory(this.actionDirectory(binding2));
    const record4 = object(await this.readJson(join14(directory2, "prepared.json")), "prepared");
    const request = object(record4.request, "prepared/request");
    requireValue(same27(record4.identity, identity2) && record4.revision === revision2 && same27(request.binding, binding2) && request.object === "DataReport" && request.requestHash === requestHash && same27(makeStoreRequest(preparationFromStoreRequest(request)), request), "ScopedReportSaveRequestMismatch", "request");
    const outcome = await this.status(binding2, requestHash);
    requireValue(outcome?.status === "Succeeded" && outcome.acknowledgement, "ScopedReportSaveNotConfirmed", "action");
    const target2 = request.target;
    const evidence = exact(read3, ["call", "response"], [], "reportRead");
    requireValue(same27(evidence.call, {
      tool: registeredTool("appbuilder_component_get"),
      args: { applicationId: target2.applicationId, componentType: "DataReport", componentId: target2.reportId }
    }), "DataReportReadbackTargetMismatch", "reportRead/call");
    const response2 = object(evidence.response, "response");
    const body = object(parseMcpBody(response2), "response");
    requireValue(response2.isError !== true && body.Status === 0, "DataReportReadbackFailed", "reportRead/response");
    const saved = inspectDataReportDraftBaseline(body.Data, data_report_native_schema_generated_default.Schema);
    const expected = inspectDataReportDraftBaseline(object(request.request, "request").detail, data_report_native_schema_generated_default.Schema);
    const compareJson = (left, right) => left !== void 0 && right !== void 0 && same27(JSON.parse(left), JSON.parse(right));
    const sameSchedule = (left, right) => left === void 0 && right === void 0 || compareJson(left, right);
    const metadataOnly = request.checkedPaths.every((path2) => ["/Model/Name", "/List/Title", "/Model/Description", "/List/Description"].includes(path2));
    requireValue(saved.Model.ID === expected.Model.ID && saved.Model.Name === expected.Model.Name && saved.Model.Description === expected.Model.Description && (!request.checkedPaths.includes("/List/Description") || saved.List.Description === expected.List.Description) && saved.List.Title === expected.List.Title && compareJson(saved.Model.Attr, expected.Model.Attr) && compareJson(saved.Model.ResourceDraft, expected.Model.ResourceDraft) && sameSchedule(saved.Model.Schedules, expected.Model.Schedules) && sameSchedule(saved.Model.ScheduleTimes, expected.Model.ScheduleTimes) && compareJson(saved.List.LayoutView, expected.List.LayoutView) && (!metadataOnly || saved.List.IsItemPerm === expected.List.IsItemPerm && same27(saved.List.Perms ?? [], expected.List.Perms ?? []) && same27(saved.List.AdvancePerms ?? [], expected.List.AdvancePerms ?? [])) && saved.Fields.length === expected.Fields.length && expected.Fields.every((f) => saved.Fields.some((s) => s.FieldID === f.FieldID && s.FieldName === f.FieldName && s.InternalName === f.InternalName && s.DisplayName === f.DisplayName && s.Type === f.Type && s.FieldType === f.FieldType)) && saved.Layouts.length === expected.Layouts.length && expected.Layouts.every((v) => saved.Layouts.some((s) => s.LayoutID === v.LayoutID && s.Type === v.Type && s.Title === v.Title && s.IsDefault === v.IsDefault && compareJson(s.LayoutView, v.LayoutView) && (!metadataOnly || s.IsItemPerm === v.IsItemPerm && same27(s.Perms ?? [], v.Perms ?? [])))), "DataReportReadbackDefinitionMismatch", "reportRead/response");
    return {
      status: "SavedDefinitionVerified",
      reportId: target2.reportId,
      operation: request.actionId === "DataReport/CreateGraph" ? "Create" : "Update",
      requestHash,
      readbackHash: contentHash(json21(response2)),
      dataExecutionStatus: "NotObserved"
    };
  }
};
var ScopedReportSaveCoordinator = class {
  scoped;
  store;
  constructor(scoped, store) {
    this.scoped = scoped;
    this.store = store;
  }
  async savePreparation(identity2, revision2, source2, objectKind, signal) {
    signal?.throwIfAborted();
    assertTrustedScopedReportPreparation(source2);
    const trusted = source2;
    requireValue(trusted.object === objectKind, "ScopedReportPreparationKindMismatch", "object");
    checkRunBinding(identity2, revision2, trusted.binding);
    trustedSavePreparations.add(trusted);
    const preparation = trusted;
    const request = storeRequest(preparation), stored = await this.store.prepare(identity2, revision2, request, signal);
    requireValue(stored.requestHash === request.requestHash, "ScopedReportStoreRequestMismatch", "requestHash");
    return deepFreeze({ preparation, request, requestHash: request.requestHash });
  }
  async prepareDashboard(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const source2 = await this.scoped.dashboard(identity2, revision2, catalog, input2, allowedScopes, signal);
    return this.savePreparation(json21(identity2), revision2, source2, "Dashboard", signal);
  }
  async prepareFormReport(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const source2 = await this.scoped.formReport(identity2, revision2, catalog, input2, allowedScopes, signal);
    return this.savePreparation(json21(identity2), revision2, source2, "FormReport", signal);
  }
  async prepareDataReport(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const source2 = await this.scoped.dataReport(identity2, revision2, catalog, input2, allowedScopes, signal);
    return this.savePreparation(json21(identity2), revision2, source2, "DataReport", signal);
  }
  async prepareDataReportCreate(identity2, revision2, catalog, input2, allowedScopes, signal) {
    const source2 = await this.scoped.createDataReport(identity2, revision2, catalog, input2, allowedScopes, signal);
    return this.savePreparation(json21(identity2), revision2, source2, "DataReport", signal);
  }
  async claim(identity2, revision2, prepared2, signal) {
    signal?.throwIfAborted();
    checkRunBinding(identity2, revision2, prepared2.preparation.binding);
    requireValue(prepared2.requestHash === prepared2.request.requestHash && same27(prepared2.request, storeRequest(prepared2.preparation)), "ScopedReportStoreRequestMismatch", "prepared");
    const claim = await this.store.claimOnce(identity2, revision2, prepared2.preparation.binding, prepared2.requestHash, signal);
    requireValue(claim.requestHash === prepared2.requestHash && claim.call.registeredToolName === tool && same27(claim.call.arguments, prepared2.request.request), "ScopedReportSaveClaimMismatch", "claim");
    return deepFreeze(claim);
  }
  async accept(identity2, revision2, prepared2, claim, rawResponse) {
    checkRunBinding(identity2, revision2, prepared2.preparation.binding);
    requireValue(claim.requestHash === prepared2.requestHash && claim.call.registeredToolName === tool && same27(claim.call.arguments, prepared2.request.request), "ScopedReportSaveClaimMismatch", "requestHash");
    const outcome = responseOutcome(prepared2.preparation, prepared2.requestHash, claim.action, rawResponse);
    return this.store.accept(identity2, revision2, prepared2.preparation.binding, prepared2.requestHash, claim.action, outcome);
  }
  async dispatchOnce(identity2, revision2, prepared2, invoke, signal) {
    const claim = await this.claim(identity2, revision2, prepared2, signal);
    const rawResponse = await invoke(claim.call.registeredToolName, claim.call.arguments);
    return this.accept(identity2, revision2, prepared2, claim, rawResponse);
  }
};
function scopedReportSaveActionId(object5) {
  return actionIds[object5];
}
export { validateNativeWorkflowNodeDraftGraph, NativeAgentContextAccessorRuntime, CustomCodeEditor, validatePublishedCustomCode, createSnapshotCustomCodeCompiler, loadCompleteBuilderResources, readBuilderControlSchemaBehavior, buildBuilderInstructionProfile, validateNativeWorkflowNodeElementProperties, validateNativeWorkflowNodeDraftProperties, validateNativeWorkflowNodes, validateNativeWorkflowNodesFromAccessor, NativeWorkflowNodesValidateTool, createOwnedWorkflowNodeContextHost, finalizeNativeWorkflowNodes, NativeWorkflowNodesFinalizeTool, createApprovalWorkflowNodeHost, workflowDraftMcpAccess, NativeWorkflowDraftEditStoreAdapter, WORKFLOW_SAVE_HOST_COMMAND, WORKFLOW_LIFECYCLE_HOST_COMMAND, WorkflowHostExecutor, DATA_REPORT_PUBLICATION_TOOL, DATA_REPORT_PUBLICATION_CONTRACTS, DataReportPublicationStore, SCOPED_REPORT_READ_CONTRACTS, assertTrustedScopedReportPreparation, ScopedReportPreparation, observeScopedReportSaveResponse, FileScopedReportSaveStore, ScopedReportSaveCoordinator, scopedReportSaveActionId };
