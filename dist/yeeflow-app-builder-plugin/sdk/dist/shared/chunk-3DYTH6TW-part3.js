import "./chunk-3DYTH6TW-part2.js";
import { deepFreeze, assertJson, canonicalJson, sha256, pinnedTool, validateOfflineDashboardCandidate, encodeDashboardCandidate, requireValue, checkedDashboardExecutionInput, assertResourceReleaseIdentity, exact, text, isNativeHost, matchesMcpEndpoint, normalizedScopes, scopeAllows, object, validateOfflineDataReportCandidate, encodeDataReportCarrier, checkedDataReportExecutionInput, DATA_REPORT_RESOURCE_REQUIREMENTS, WorkflowExpressionSubmitValidator, serializeWorkflowExpression, ProtocolError, requireFixedResource, WorkflowFormulaValidator, workflowGraphElements, WorkflowNodeContracts, WORKFLOW_EXPRESSION_RESOURCES, workflowPathValues, workflowNodeSemanticErrors, workflowDocumentReferenceErrors, buildWorkflowExpressionCatalog, enumerateWorkflowEmailReferences, int64, createWorkflowDefinitionValidationContext, validateFinalizedApprovalDefinition, nativeWorkflowSupportedStencilTypes, nativeWorkflowGatewayWidth, nativeWorkflowDefaultNodeWidth, nativeWorkflowGatewayHeight, nativeWorkflowDefaultNodeHeight, workflow_native_codec_generated_default, validateApprovalComponentCarrier, validateApprovalWorkflow, validateFinalizedApprovalDefinitionStages, normalizeApprovalComponentRead, validateEditedVariableBindings, prepareApprovalComponentRename, parseMcpBody, WORKFLOW_SAVE_CONTRACT, isScheduledWorkflowExecutionInput, checkedWorkflowExecutionInput, WORKFLOW_RESOURCE_PATHS, rebuildPreservedFinalizedWorkflow, prepareApprovalWorkflow } from "./chunk-3DYTH6TW-part0.js";
import { dashboard_native_schema_generated_default, native_dashboard_generated_default, contentHash, isNativeDashboardSaveInput, dashboardSaveExecutionArguments, DASHBOARD_SAVE_BINDING, data_report_native_schema_generated_default, native_data_report_generated_default, bindDataReportNativeBaseline } from "./chunk-3DYTH6TW-part1.js";
import { isNativeDataReportDraftInput, dataReportDraftExecutionArguments, validateDataReportParent, DATA_REPORT_DRAFT_BINDING, DATA_REPORT_PARENT_BINDING, WORKFLOW_RESOURCE_MARKER, compressMarkedWorkflowResource, decompressMarkedWorkflowResource, SCHEDULED_WORKFLOW_EXECUTION_BINDING, SCHEDULED_WORKFLOW_CONSTRUCTION_BINDING, SCHEDULED_WORKFLOW_DRAFT_BINDING, isNativeScheduledDraftInput, scheduledDraftExecutionArguments, scheduledWorkflowExecutionArguments, scheduledConstructionExecutionArguments } from "./chunk-3DYTH6TW-part2.js";


// dist/runtime/dashboard-execution.js
deepFreeze(dashboard_native_schema_generated_default);
deepFreeze(native_dashboard_generated_default);
var json8 = (value) => {
  assertJson(value);
  return value;
};
var same15 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var DASHBOARD_EXECUTION_BINDING = "codex-local-dashboard-t24-v1";
var dashboardSaveToolHash = sha256(native_dashboard_generated_default.tools[pinnedTool("appbuilder_component_save")].declarationHash);
var dashboardNativeFactsHash2 = contentHash(native_dashboard_generated_default.contract);
function encodeValidatedDashboardCreate(prepared2, schema = dashboard_native_schema_generated_default.Schema) {
  validateOfflineDashboardCandidate(prepared2);
  return encodeDashboardCandidate(prepared2, schema);
}
function encodeDashboardUpdate(prepared2, baseline, schema = dashboard_native_schema_generated_default.Schema) {
  validateOfflineDashboardCandidate(prepared2);
  requireValue(prepared2.operation === "Update", "DashboardUpdateBaselineRequired", "prepared");
  return encodeDashboardCandidate(prepared2, schema, baseline);
}
function prepareNativeDashboardUpdate(prepared2, baseline) {
  const detail2 = encodeDashboardUpdate(prepared2, baseline);
  const request = { applicationId: prepared2.target.applicationId, componentType: "Dashboard", deleteMissing: false, detail: detail2 };
  return deepFreeze({
    kind: "NativeDashboardUpdateCandidate",
    operation: "Update",
    target: structuredClone(prepared2.target),
    baseline: structuredClone(baseline),
    request,
    requestHash: contentHash(json8(request)),
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false
  });
}
function dashboardExecutionArguments(value) {
  if (isNativeDashboardSaveInput(value))
    return dashboardSaveExecutionArguments(value);
  const input2 = checkedDashboardExecutionInput(value), pub = input2.publication;
  assertResourceReleaseIdentity(input2.resourceRelease);
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && input2.nativeFactsHash === dashboardNativeFactsHash2, "DashboardExecutionPublicationMismatch", "publication/release/facts");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const { relativePath } of input2.resources)
    requireValue(scopeAllows(relativePath, scopes), "ResourceScopeDenied", relativePath);
  const rebuilt = prepareNativeDashboardUpdate(input2.preparation, input2.definition.baseline);
  requireValue(same15(rebuilt, input2.definition), "DashboardNativeCandidateMismatch", "definition");
  return json8(rebuilt.request);
}
function dashboardSimulationResponse(rawResponse) {
  assertJson(rawResponse);
  const b = object(rawResponse, "response");
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: { code: "DashboardIdentityReceiptUnconfirmed", paths: [], source: "Transport", disposition: "manual" },
    ...typeof b.Status === "number" || typeof b.Status === "string" ? { actualStatus: b.Status } : {}
  };
  return deepFreeze({ result, dashboardResponse: { kind: "DashboardSimulationResponse", rawResponse: structuredClone(rawResponse), responseHash: contentHash(rawResponse) } });
}
function validateDashboardResult(result) {
  requireValue(result.status !== "Succeeded" && result.receipt === void 0 && result.partialReceipts.length === 0, "DashboardIdentityReceiptUnconfirmed", "result");
}
function validateDashboardSimulationResponse(result, response2) {
  requireValue(response2, "DashboardSimulationResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = dashboardSimulationResponse(response2.rawResponse);
  requireValue(same15(rebuilt.result, result) && same15(rebuilt.dashboardResponse, response2), "DashboardSimulationResponseMismatch", "response");
}
function dashboardExecutionBinding(input2) {
  return isNativeDashboardSaveInput(input2) ? DASHBOARD_SAVE_BINDING : DASHBOARD_EXECUTION_BINDING;
}

// dist/runtime/data-report-execution.js
deepFreeze(data_report_native_schema_generated_default);
deepFreeze(native_data_report_generated_default);
var same16 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var DATA_REPORT_EXECUTION_BINDING = "codex-local-data-report-t23-v1";
var dataReportSaveToolHash = sha256(native_data_report_generated_default.tools.appbuilder_component_save.declarationHash);
var dataReportNativeFactsHash = native_data_report_generated_default.nativeContractHash;
function encodeDataReportUpdate(prepared2, baseline, schema) {
  validateOfflineDataReportCandidate(prepared2);
  requireValue(prepared2.operation === "Update" && prepared2.baseline, "DataReportUpdateBaselineRequired", "prepared");
  const d = bindDataReportNativeBaseline(prepared2.baseline.definition, baseline, schema);
  let graphChanged = false;
  for (const diff of prepared2.diff) {
    const modelPath = /^\/datareport\/(Name|Description)$/.exec(diff.path), listPath = /^\/listInfo\/(Title|Description|IsItemPerm)$/.exec(diff.path);
    const nodePath = /^\/datareport\/Resource\/childshapes\/(\d+)\/properties\/desc$/.exec(diff.path);
    if (nodePath) {
      graphChanged = true;
      continue;
    }
    const carrier = modelPath ? d.Model : listPath ? d.List : null, key2 = (modelPath ?? listPath)?.[1];
    requireValue(carrier && key2 && same16(carrier[key2], diff.before), "DataReportNativeEditNotExpressible", diff.path);
    carrier[key2] = diff.after;
  }
  if (graphChanged)
    d.Model.ResourceDraft = prepared2.definition.datareport.Resource;
  return encodeDataReportCarrier(d, schema);
}
function prepareNativeDataReportUpdate(prepared2, baseline) {
  const detail2 = encodeDataReportUpdate(prepared2, baseline, data_report_native_schema_generated_default.Schema);
  const request = { applicationId: prepared2.target.applicationId, componentType: "DataReport", deleteMissing: false, detail: detail2 };
  return deepFreeze({
    kind: "NativeDataReportUpdateCandidate",
    operation: "Update",
    target: structuredClone(prepared2.target),
    baseline: structuredClone(baseline),
    request,
    requestHash: contentHash(request),
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false
  });
}
function dataReportExecutionArguments(value) {
  if (isNativeDataReportDraftInput(value))
    return dataReportDraftExecutionArguments(value);
  const input2 = checkedDataReportExecutionInput(value), pub = input2.publication;
  assertResourceReleaseIdentity(input2.resourceRelease);
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && input2.nativeFactsHash === dataReportNativeFactsHash, "DataReportExecutionPublicationMismatch", "publication/release/facts");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const [path2] of DATA_REPORT_RESOURCE_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  if (input2.definition.kind === "DataReportParentCandidate") {
    validateDataReportParent(input2.definition);
    requireValue(same16(input2.definition.domain, input2.preparation), "DataReportParentDomainMismatch", "preparation");
    return input2.definition.request;
  }
  requireValue(input2.definition.kind === "NativeDataReportUpdateCandidate", "DataReportNativeCandidateMismatch", "kind");
  const rebuilt = prepareNativeDataReportUpdate(input2.preparation, input2.definition.baseline);
  requireValue(same16(rebuilt, input2.definition), "DataReportNativeCandidateMismatch", "definition");
  return rebuilt.request;
}
function dataReportSimulationResponse(rawResponse) {
  assertJson(rawResponse);
  const b = object(rawResponse, "response");
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: { code: "DataReportIdentityReceiptUnconfirmed", paths: [], source: "Transport", disposition: "manual" },
    ...typeof b.Status === "number" || typeof b.Status === "string" ? { actualStatus: b.Status } : {}
  };
  return deepFreeze({ result, dataReportResponse: { kind: "DataReportSimulationResponse", rawResponse: structuredClone(rawResponse), responseHash: contentHash(rawResponse) } });
}
function validateDataReportResult(result) {
  requireValue(result.status !== "Succeeded" && result.receipt === void 0 && result.partialReceipts.length === 0, "DataReportIdentityReceiptUnconfirmed", "result");
}
function validateDataReportSimulationResponse(result, response2) {
  requireValue(response2, "DataReportSimulationResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = dataReportSimulationResponse(response2.rawResponse);
  requireValue(same16(rebuilt.result, result) && same16(rebuilt.dataReportResponse, response2), "DataReportSimulationResponseMismatch", "response");
}
function dataReportExecutionBinding(input2) {
  if (isNativeDataReportDraftInput(input2))
    return DATA_REPORT_DRAFT_BINDING;
  return input2.definition.kind === "DataReportParentCandidate" ? DATA_REPORT_PARENT_BINDING : DATA_REPORT_EXECUTION_BINDING;
}

// dist/runtime/workflow-node-context.js
import { createHash as createHash3 } from "node:crypto";

// dist/runtime/standalone-workflow-artifacts.js
function evaluateStandaloneWorkflowExpression(resources, input2, frames3) {
  return new WorkflowExpressionSubmitValidator(resources).evaluate(input2.segments, input2.expressionMode, { expressionMode: input2.expressionMode }, frames3);
}
var namedEntities = { amp: "&", quot: '"', lt: "<", gt: ">" };
function decodeStandaloneWorkflowHtml(value) {
  return value.replace(/&(amp|quot|lt|gt|#[0-9]{1,7});/gu, (_, name) => name.startsWith("#") ? String.fromCodePoint(Number(name.slice(1))) : namedEntities[name]);
}
function readReference(data3) {
  const value = JSON.parse(data3.slice(1));
  assertJson(value);
  const reference2 = exact(value, ["type"], ["param", "prop"], "expression/reference");
  if (Object.hasOwn(reference2, "param")) {
    const param = exact(reference2.param, [], ["id", "categoryId", "defid"], "expression/reference/param");
    if (typeof param.id === "string" && param.id.startsWith("${"))
      param.id = readReference(param.id);
  }
  return reference2;
}
function parseStandaloneWorkflowFlowHtml(html) {
  if (typeof html !== "string")
    return void 0;
  const button = /<input type="button" data="([^"<>]*)" expr="__" tabindex="-1" value="([^"<>]*)">/uy;
  const segments = [];
  let offset = 0;
  try {
    while (offset < html.length) {
      const index = html.indexOf("<", offset);
      if (index !== offset) {
        const end = index === -1 ? html.length : index;
        segments.push({ type: "text", value: decodeStandaloneWorkflowHtml(html.slice(offset, end)) });
        offset = end;
        continue;
      }
      button.lastIndex = offset;
      const match = button.exec(html);
      if (!match)
        return void 0;
      const data3 = decodeStandaloneWorkflowHtml(match[1]), label3 = decodeStandaloneWorkflowHtml(match[2]);
      segments.push(data3.startsWith("${") ? { ...readReference(data3), label: label3 } : { value: data3, label: label3 });
      offset = button.lastIndex;
    }
    return serializeWorkflowExpression(segments, "flow") === html ? segments : void 0;
  } catch (error2) {
    if (error2 instanceof SyntaxError || error2 instanceof ProtocolError || error2 instanceof RangeError)
      return void 0;
    throw error2;
  }
}

// dist/runtime/standalone-workflow-node-validation.js
var record = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var obj = (value) => record(value) ? value : {};
var rows = (value) => Array.isArray(value) ? value.filter(record) : [];
var scalarText = (value) => typeof value === "string" ? value : "";
var actionTypes = {
  task: ["CandidateTask", "MultiAssignmentTask"],
  event: ["SignalEvent"],
  loop: ["Loop"],
  datalist: ["ContentList"]
};
var entitySchemas = {
  user: "UserSchema",
  location: "LocationSchema",
  costcenter: "CostCenterSchema"
};
var fixedDateTime = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?$/u;
function dateTime(value) {
  const match = fixedDateTime.exec(value);
  if (!match || match[1] === "0000")
    return void 0;
  const [, year, month, day, hour, minute, second = "00"] = match;
  const iso = `${year}-${month}-${day}T${hour}:${minute}:${second}.000Z`;
  const time = Date.parse(iso);
  return Number.isFinite(time) && new Date(time).toISOString() === iso ? time : void 0;
}
function delayErrors(node) {
  const until = obj(node.properties.until);
  if (node.stencil.id !== "Delay" || node.properties.type !== "until" || until.subType !== "specific")
    return [];
  const specific = obj(until.specific);
  const target2 = dateTime(`${scalarText(specific.date).trim()} ${scalarText(specific.time).trim()}`);
  if (target2 === void 0)
    return ["Delay specific target requires a valid yyyy-MM-dd date and HH:mm[:ss] time."];
  return target2 > Date.now() + 1e3 * 24 * 60 * 60 * 1e3 ? ["Delay specific target exceeds the maximum of 1000 days."] : [];
}
function formulaValidator(resources) {
  const schema = (path2) => requireFixedResource(resources, path2, "Schema");
  const functionSchemas = resources.filter((resource) => /^schemas\/workflow\/function\/[^/]+\/schema\.json$/u.test(resource.relativePath));
  return {
    validator: new WorkflowFormulaValidator({
      resultSchema: schema("agents/workflow-agent/formula-agent/schemas/result.schema.json"),
      catalog: schema("schemas/workflow/formula/schema.json"),
      functionIndex: schema("schemas/workflow/function/index.json"),
      functionSchemas
    }),
    loadedFunctions: functionSchemas.map((resource) => resource.relativePath.split("/")[3])
  };
}
function expressionPaths(node) {
  const rules = rows(node.properties.notifyrules);
  return new Map([
    ...rows(node.properties.usertaskassignment).map((row, index) => [`usertaskassignment[${index}]`, row]),
    ...rules.flatMap((rule2, index) => rows(rule2.to).map((row, recipient) => [`notifyrules[${index}].to[${recipient}]`, row]))
  ]);
}
function assignmentExpressionErrors(path2, value, assignments) {
  const match = /^(.*)\.(value|title)$/u.exec(path2);
  const assignment = match && assignments.get(match[1]);
  if (!assignment)
    return void 0;
  const dynamic = ["expression", "positionorgexpr", "positionlocexpr"].includes(String(assignment.method));
  if (!dynamic)
    return /[<>]/u.test(value) ? ["Fixed assignee value and title must be plain text."] : [];
  if (match[2] === "value")
    return void 0;
  const expression = scalarText(assignment.value);
  if (assignment.type === "user")
    return value === `User: ${expression}` ? [] : ["User assignment title must match the applied expression."];
  const suffix = ` By ${assignment.method === "positionorgexpr" ? "department" : "location"} ${expression}`;
  const stem = value.slice(0, -suffix.length);
  return value.endsWith(suffix) && /^Job position: [^<>]+$/iu.test(stem) ? [] : ["Position assignment title must match the applied expression and position."];
}
function isAutomaticTaskOutcome(node, path2) {
  const match = /^notifyrules\[(\d+)\]\.content$/u.exec(path2);
  return !!match && rows(node.properties.notifyrules)[Number(match[1])]?.actiontype === "0";
}
function listActionErrors(node) {
  if (node.stencil.id !== "ContentList")
    return [];
  const { type: type3, listdatas, wheres } = node.properties;
  const errors = [];
  if ((type3 === "add" || type3 === "edit") && !rows(listdatas).length)
    errors.push(`ContentList '${type3}' requires at least one listdatas field assignment.`);
  if (type3 === "add" && rows(listdatas).some((field) => field.Per !== "0"))
    errors.push("ContentList 'add' must use Per '0' for every field assignment.");
  if ((type3 === "edit" || type3 === "remove") && !rows(wheres).length)
    errors.push(`ContentList '${type3}' requires a nonempty wheres filter.`);
  return errors;
}
function sourceOutcomeErrors(node, source2) {
  if (node.stencil.id !== "SequenceFlow")
    return [];
  const errors = [];
  for (const [index, condition] of rows(node.properties.conditioninfo).entries()) {
    if (typeof condition.left !== "string")
      continue;
    const left = parseStandaloneWorkflowFlowHtml(condition.left);
    if (!left || !left.some((item) => obj(item).type === "task" && obj(item).prop === "Outcome"))
      continue;
    const taskType = source2?.properties.tasktype ?? source2?.properties["tasktype "];
    const expected = taskType === "approve" ? ["Approved", "Rejected"] : taskType === "complete" ? ["Completed"] : [];
    const sourceName = source2?.properties.name;
    const label3 = typeof sourceName === "string" ? sourceName.trim() : source2?.stencil.id;
    const right = typeof condition.right === "string" ? parseStandaloneWorkflowFlowHtml(condition.right) : void 0;
    const outcome = right?.length === 1 ? scalarText(obj(right[0]).value) : "";
    const sourceKnown = source2 && actionTypes.task.includes(source2.stencil.id);
    if (!sourceKnown || condition.op !== "s.=" || condition.group !== "string" || !expected.includes(outcome) || condition.left !== serializeWorkflowExpression([{ type: "task", param: { defid: source2.id }, prop: "Outcome", label: `${label3}:Outcome` }]) || condition.right !== serializeWorkflowExpression([{ value: outcome, label: `Task outcome:${outcome}` }]))
      errors.push(`conditioninfo[${index}] must compare the source task's Outcome to a compatible task outcome constant.`);
  }
  return errors;
}
function directConditionErrors(node, context) {
  if (node.stencil.id !== "SequenceFlow")
    return [];
  const errors = [];
  for (const [index, condition] of rows(node.properties.conditioninfo).entries()) {
    const left = obj(condition.left), ref = obj(left.value);
    if (left.type === 1 && (ref.exprType !== "variable" || !context.workflow.variables.basic.some((variable) => variable.id === ref.id && variable.type === ref.valueType)))
      errors.push(`conditioninfo[${index}].left must use a confirmed variable id and valueType for a direct Approval Workflow reference.`);
  }
  return errors;
}
var referenceMembers = /* @__PURE__ */ new Set(["type", "param", "prop", "label"]);
function unverifiedExpressionReferences(segments, catalog, nodes, context, isUserAssignee) {
  const possible = [
    ...catalog.sources.map((entry) => ({ entry, schema: void 0 })),
    ...Object.entries(catalog.derivedPropertySchemas).flatMap(([schema, entries]) => entries.map((entry) => ({ entry, schema })))
  ];
  const groupTemplate = isUserAssignee && segments.length === 1 ? catalog.sources.find((entry) => entry.path === "UserGroup.AllUsers") : void 0;
  const groupLabelSuffix = scalarText(groupTemplate?.template.label).match(/^\{\{refName\}\}(.+)$/u)?.[1];
  function prove(reference2, nested = false) {
    const type3 = String(reference2.type), param = obj(reference2.param);
    const source2 = typeof param.defid === "string" ? nodes.get(param.defid) : void 0;
    const sourceName = source2 && Object.hasOwn(actionTypes, type3) && actionTypes[type3].includes(source2.stencil.id) ? scalarText(source2.properties.name).trim() : "";
    const variable = type3 === "variable" && context.workflow.variables.basic.find((item) => item.id === param.id);
    const labelText = scalarText(reference2.label);
    const hasGroupLabelSuffix = !!groupLabelSuffix && labelText.endsWith(groupLabelSuffix);
    const groupName = !nested && type3 === "usergroup" && groupTemplate ? (hasGroupLabelSuffix ? labelText.slice(0, -groupLabelSuffix.length) : labelText).trim() : "";
    const rootEvidence = [];
    const match = (template, actual) => {
      if (template === "{{rootReference}}") {
        const proved = record(actual) && prove(actual, true);
        if (!proved)
          return false;
        rootEvidence.push(proved);
        return true;
      }
      if (template === "{{defid}}")
        return !!sourceName && actual === param.defid;
      if (template === "{{id}}")
        return groupName ? typeof actual === "string" && /^[0-9]*[1-9][0-9]*$/u.test(actual) : !!variable && actual === variable.id;
      if (!record(template))
        return template === actual;
      return record(actual) && Object.keys(template).length === Object.keys(actual).length && Object.entries(template).every(([key2, value]) => match(value, actual[key2]));
    };
    for (const { entry, schema } of possible) {
      if (entry.template.type !== reference2.type)
        continue;
      if (groupName && entry !== groupTemplate)
        continue;
      rootEvidence.length = 0;
      const templateWire = Object.fromEntries(Object.entries(entry.template).filter(([name]) => referenceMembers.has(name) && name !== "label"));
      const referenceWire = Object.fromEntries(Object.entries(reference2).filter(([name]) => name !== "label"));
      if (!match(templateWire, referenceWire) || schema !== void 0 && (!rootEvidence.length || rootEvidence.some((root) => root.derives !== schema)))
        continue;
      const refName = groupName || rootEvidence[0]?.label || sourceName || (variable ? variable.name.replace(/^Workflow Variables:/u, "") : "");
      const label3 = groupName && !hasGroupLabelSuffix ? groupName : scalarText(entry.template.label).replaceAll("{{refName}}", () => refName);
      if (!label3 || label3.includes("{{") || !nested && reference2.label !== label3)
        continue;
      const derives = entry.derivedPropertySchema ?? (variable && Object.hasOwn(entitySchemas, variable.type) ? entitySchemas[variable.type] : void 0);
      return { label: label3, ...derives ? { derives } : {} };
    }
    return void 0;
  }
  return segments.filter((reference2) => Object.hasOwn(reference2, "type") && reference2.type !== "text" && !prove(reference2)).map((reference2) => `Expression '${scalarText(reference2.label)}' does not match the Workflow Context or an authorized Expression template.`);
}
var same17 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function preservesExpressionContext(before, after, nodes) {
  function retained3(old, current, matches6 = same17) {
    const byId = new Map(current.map((item) => [item.id, item]));
    return old.every((item) => {
      const next = byId.get(item.id);
      return next !== void 0 && matches6(item, next);
    });
  }
  const a = before.variables, b = after.variables;
  return retained3(a.basic, b.basic) && retained3(a.filter, b.filter) && retained3(a.tempVars, b.tempVars) && retained3(a.listref, b.listref, ({ fields, ...list }, { fields: next, ...updated }) => same17(list, updated) && retained3(fields, next)) && workflowGraphElements(before.childshapes).every((node) => {
    const next = nodes.get(node.id);
    return next?.stencil.id === node.stencil.id && next.properties.name === node.properties.name;
  });
}
function createStandaloneWorkflowNodeValidation(expressions = [], baseline) {
  const originals = new Map(workflowGraphElements(baseline?.childshapes ?? []).map((node) => [node.id, node]));
  const emailExpressions = structuredClone(expressions);
  return {
    validateNodeArtifacts(body, context, sources) {
      const nodes = workflowGraphElements(body.childshapes), nodeById = new Map(nodes.map((node) => [node.id, node]));
      const reuse = baseline && preservesExpressionContext(baseline, body, nodeById);
      const contracts = new WorkflowNodeContracts(sources.resources), errors = [];
      const topLevel = new Set(body.childshapes.map((node) => node.id));
      const variables = body.variables;
      assertJson(variables);
      const frames3 = [{ kind: "workflow", data: { WorkflowType: body.workflowType, Variables: variables } }, {
        kind: "workflow.node.references",
        data: { Nodes: nodes.map((node) => ({ Id: node.id, Name: scalarText(node.properties.name), Type: node.stencil.id })) }
      }];
      let formula;
      let expressionValidator;
      const expressionResources = sources.resources.filter((resource) => WORKFLOW_EXPRESSION_RESOURCES.some(([path2]) => path2 === resource.relativePath));
      const expressionCatalogs = /* @__PURE__ */ new Map();
      const usedEmailExpressions = /* @__PURE__ */ new Set();
      for (const node of nodes) {
        const original = reuse && originals.get(node.id);
        const unchanged = (path2, value) => {
          if (!original || original.properties.isenabledemail !== node.properties.isenabledemail || isAutomaticTaskOutcome(original, value.path))
            return false;
          return workflowPathValues(original.properties, path2).some((item) => item.path === value.path && item.value === value.value);
        };
        const contract4 = contracts.get(node.stencil.id), alias = context.state.aliasesById[node.id] ?? node.id;
        const add2 = (issues, path2) => errors.push(...issues.map((issue4) => `Element '${alias}'${path2 ? ` ${path2}` : ""}: ${issue4}`));
        if (!topLevel.has(node.id)) {
          const properties4 = contracts.evaluate(node.stencil.id, node.properties);
          add2(properties4.errors);
          add2(properties4.emptyFormulaPaths.map((path2) => `Formula path '${path2}' must be populated.`));
          errors.push(...workflowNodeSemanticErrors(node, contract4, alias, context.workflow));
          add2(delayErrors(node));
        }
        add2(workflowDocumentReferenceErrors(node.stencil.id, node.properties, ""));
        add2(listActionErrors(node));
        add2(sourceOutcomeErrors(node, node.source && nodeById.get(node.source.id)));
        add2(directConditionErrors(node, context));
        const assignments = expressionPaths(node);
        const expressionFrames = [frames3[0], { kind: "workflow.node.expression-owner", data: { Type: node.stencil.id } }];
        const properties3 = Object.values(contract4.properties);
        const verifyReferences = (segments, isUserAssignee = false) => {
          let catalog = expressionCatalogs.get(node.stencil.id);
          if (!catalog) {
            catalog = buildWorkflowExpressionCatalog(expressionResources, "workflow", node.stencil.id);
            expressionCatalogs.set(node.stencil.id, catalog);
          }
          return unverifiedExpressionReferences(segments, catalog, nodeById, context, isUserAssignee);
        };
        for (const path2 of new Set(properties3.flatMap((property) => property.formulaPaths))) {
          for (const value of workflowPathValues(node.properties, path2)) {
            if (!Array.isArray(value.value) || !value.value.length)
              continue;
            formula ??= formulaValidator(sources.resources);
            add2(formula.validator.validate(value.value, frames3, { loadedFunctions: formula.loadedFunctions, intent: "" }).map((issue4) => issue4.message), value.path);
          }
        }
        for (const path2 of new Set(properties3.flatMap((property) => property.flowExpressionPaths))) {
          for (const value of workflowPathValues(node.properties, path2)) {
            if (typeof value.value !== "string" || !value.value.length)
              continue;
            const assignmentErrors = assignmentExpressionErrors(value.path, value.value, assignments);
            if (assignmentErrors) {
              add2(assignmentErrors, value.path);
              continue;
            }
            if (isAutomaticTaskOutcome(node, value.path))
              continue;
            const segments = parseStandaloneWorkflowFlowHtml(value.value);
            if (!segments && ["to", "cc", "subject"].includes(path2) && contract4.properties.html?.emailExpressionPaths.length && unchanged(path2, value))
              continue;
            if (!segments) {
              add2(["Expected a canonical Workflow Expression."], value.path);
              continue;
            }
            expressionValidator ??= new WorkflowExpressionSubmitValidator(expressionResources);
            const evaluated = expressionValidator.evaluate(segments, "flow", { expressionMode: "flow" }, expressionFrames);
            if (!evaluated.accepted)
              add2(evaluated.issues.map((issue4) => issue4.message), value.path);
            const assignment = value.path.endsWith(".value") ? assignments.get(value.path.slice(0, -".value".length)) : void 0;
            const isUserAssignee = assignment?.type === "user" && assignment.method === "expression";
            add2(verifyReferences(rows(segments), isUserAssignee), value.path);
          }
        }
        for (const path2 of new Set(properties3.flatMap((property) => property.emailExpressionPaths))) {
          for (const value of workflowPathValues(node.properties, path2)) {
            if (typeof value.value !== "string" || !value.value.length || isAutomaticTaskOutcome(node, value.path))
              continue;
            const matches6 = emailExpressions.filter((input3) => input3.nodeId === node.id && input3.path === value.path);
            if (!matches6.length && unchanged(path2, value))
              continue;
            if (matches6.length !== 1) {
              add2(["Email Expression requires exactly one submitted structured expression for this target."], value.path);
              continue;
            }
            const input2 = matches6[0];
            usedEmailExpressions.add(input2);
            expressionValidator ??= new WorkflowExpressionSubmitValidator(expressionResources);
            const evaluated = expressionValidator.evaluate(input2.segments, "email", { expressionMode: "email" }, expressionFrames);
            if (!evaluated.accepted)
              add2(evaluated.issues.map((issue4) => issue4.message), value.path);
            else if (evaluated.html !== value.value)
              add2(["Email Expression HTML does not match the validated segments."], value.path);
            add2(verifyReferences(Array.isArray(input2.segments) ? rows(input2.segments) : enumerateWorkflowEmailReferences(input2.segments)), value.path);
          }
        }
      }
      for (const expression of emailExpressions.filter((input2) => !usedEmailExpressions.has(input2)))
        errors.push(`Email Expression target '${expression.nodeId}:${expression.path}' was not found.`);
      return errors;
    },
    validateDelaySpecificTarget: delayErrors
  };
}
var standaloneWorkflowNodeValidation = createStandaloneWorkflowNodeValidation();

// dist/runtime/workflow-node-run-evidence.js
var ownedWorkflowNodeHosts = /* @__PURE__ */ new WeakSet();
var validatedWorkflowNodeMaterials = /* @__PURE__ */ new WeakMap();

// dist/runtime/workflow-node-context.js
var retained = /* @__PURE__ */ new WeakMap();
var validatedRuns = /* @__PURE__ */ new WeakMap();
var json9 = (value) => {
  assertJson(value);
  return value;
};
var same18 = (left, right) => canonicalJson(json9(left)) === canonicalJson(json9(right));
function hasOwnedWorkflowNodeRunValidation(host) {
  return host !== void 0 && ownedWorkflowNodeHosts.has(host);
}
function workflowNodeRunValidation(capability2, legacy) {
  const resources = capability2 && validatedRuns.get(capability2);
  if (!capability2 || !resources)
    return legacy;
  const { graph, context } = required(capability2).material;
  return {
    validateNodeArtifacts: (body, candidateContext, sources) => same18(body.childshapes, graph.nodes) && same18(candidateContext, context) && same18(sources.resources, resources) ? [] : ["Original node run validation does not match the graph, context or resources."],
    validateDelaySpecificTarget: (node) => graph.nodes.some((original) => same18(original, node)) ? [] : ["Delay node is not part of the validated node run."]
  };
}
function checkedIdentity(identity2) {
  exact(identity2, ["environment", "host", "endpoint", "connectionIdentity", "tenantId", "planId", "nodeRunId", "principalId", "target"], [], "nodeContextIdentity");
  requireValue(["uat", "production"].includes(identity2.environment) && ["codex", "claude", "workbuddy", "product"].includes(identity2.host), "WorkflowNodeContextIdentityMismatch", "host/environment");
  text(identity2.endpoint, "endpoint");
  text(identity2.connectionIdentity, "connectionIdentity");
  int64(identity2.tenantId);
  int64(identity2.planId);
  int64(identity2.nodeRunId);
  int64(identity2.principalId);
  const target2 = exact(identity2.target, ["applicationId", "workflowId", "key", "workflowType"], [], "nodeContextTarget");
  int64(target2.applicationId);
  int64(target2.workflowId);
  text(target2.key, "target.key");
  requireValue(target2.workflowType === 2, "WorkflowNodeContextIdentityMismatch", "workflowType");
}
function checkedSource(source2) {
  const values = exact(source2, ["hostId", "runtimeIdentity", "sourceIdentity"], [], "sourceHostIdentity");
  for (const value of Object.values(values))
    text(value, "sourceHostIdentity");
}
function service(value) {
  requireValue(value && typeof value.capture === "function" && typeof value.restore === "function", "WorkflowNodeContextHostUnavailable", "trustedHostService");
  return value;
}
function issue(material2, identity2, source2, original) {
  assertJson(material2);
  exact(material2, ["identity", "sourceHostIdentity", "resourceRelease", "nodeAgentBinding", "context", "graph", "hostProof"], [], "nodeContextMaterial");
  checkedIdentity(material2.identity);
  checkedSource(material2.sourceHostIdentity);
  assertResourceReleaseIdentity(material2.resourceRelease);
  exact(material2.nodeAgentBinding, ["agentType", "sourcePath", "sourceHash", "snapshotId", "allowedScopes"], [], "nodeAgentBinding");
  requireValue(material2.nodeAgentBinding.agentType === "WorkflowNodeAgent" && material2.nodeAgentBinding.sourcePath === "agents/workflow-agent/node-agent/definition.json", "WorkflowNodeContextResourceMismatch", "nodeAgentBinding");
  sha256(material2.nodeAgentBinding.sourceHash);
  sha256(material2.nodeAgentBinding.snapshotId);
  normalizedScopes(material2.nodeAgentBinding.allowedScopes);
  requireValue(same18(material2.identity, identity2) && same18(material2.sourceHostIdentity, source2), "WorkflowNodeContextIdentityMismatch", "material");
  const proof = exact(material2.hostProof, ["format", "encoding", "content", "contentHash"], [], "hostProof");
  text(proof.format, "hostProof.format");
  text(proof.content, "hostProof.content");
  sha256(proof.contentHash);
  requireValue(proof.encoding === "base64" && typeof proof.content === "string", "WorkflowNodeContextProofInvalid", "hostProof.encoding");
  const bytes = Buffer.from(proof.content, "base64");
  requireValue(bytes.toString("base64") === proof.content, "WorkflowNodeContextProofInvalid", "hostProof.content");
  requireValue(createHash3("sha256").update(bytes).digest("hex") === proof.contentHash, "WorkflowNodeContextProofInvalid", "hostProof.contentHash");
  exact(material2.graph, ["nodes"], [], "nodeContextGraph");
  requireValue(Array.isArray(material2.graph.nodes), "WorkflowNodeContextInvalid", "graph.nodes");
  const body = { kind: "WorkflowNodeContextSnapshot", formatVersion: "1.0", material: structuredClone(material2) };
  const snapshot = deepFreeze({ ...body, snapshotHash: contentHash(json9(body)) });
  if (original)
    requireValue(same18(snapshot, original), "WorkflowNodeContextRestorationMismatch", "snapshot");
  return retain(snapshot, validatedWorkflowNodeMaterials.get(material2));
}
function retain(snapshot, resources) {
  const capability2 = Object.freeze({});
  retained.set(capability2, snapshot);
  if (resources)
    validatedRuns.set(capability2, resources);
  return capability2;
}
function finalizeStandaloneWorkflowNodes(identity2, body, source2, emailExpressions = [], original, baseline) {
  const nodeAgentBinding = source2.builderBindings.find((binding2) => binding2.agentType === "WorkflowNodeAgent");
  requireValue(nodeAgentBinding, "WorkflowBuilderSnapshotRequired", "WorkflowNodeAgent");
  requireValue(Array.isArray(emailExpressions), "WorkflowExpressionArtifactInvalid", "emailExpressions");
  for (const expression of emailExpressions) {
    exact(expression, ["nodeId", "path", "segments"], [], "emailExpression");
    text(expression.nodeId, "nodeId");
    text(expression.path, "path");
    assertJson(expression.segments);
  }
  const context = createWorkflowDefinitionValidationContext(body, source2);
  validateFinalizedApprovalDefinition(body, source2, context, createStandaloneWorkflowNodeValidation(emailExpressions, baseline));
  const snapshot = {
    kind: "StandaloneWorkflowNodeSnapshot",
    formatVersion: "1.0",
    material: {
      identity: identity2,
      resourceRelease: source2.release,
      nodeAgentBinding,
      context,
      graph: { nodes: json9(body.childshapes) },
      ...emailExpressions.length ? { emailExpressions } : {}
    }
  };
  const fixed = deepFreeze(structuredClone({ ...snapshot, snapshotHash: contentHash(json9(snapshot)) }));
  requireValue(!original || same18(original, fixed), "WorkflowNodeContextRestorationMismatch", "standaloneSnapshot");
  return retain(fixed, source2.resources);
}
async function captureWorkflowNodeContext(host, identity2, signal) {
  signal?.throwIfAborted();
  const source2 = service(host), fixed = deepFreeze(structuredClone(identity2));
  checkedIdentity(fixed);
  checkedSource(source2.sourceHostIdentity);
  const hostIdentity = deepFreeze(structuredClone(source2.sourceHostIdentity));
  const material2 = await source2.capture(fixed, signal);
  signal?.throwIfAborted();
  return issue(material2, fixed, hostIdentity);
}
async function restoreWorkflowNodeContext(host, identity2, snapshot, signal) {
  signal?.throwIfAborted();
  const source2 = service(host), fixed = deepFreeze(structuredClone({ identity: identity2, snapshot }));
  checkedIdentity(fixed.identity);
  checkedSource(source2.sourceHostIdentity);
  exact(fixed.snapshot, ["kind", "formatVersion", "material", "snapshotHash"], [], "nodeContextSnapshot");
  requireValue(fixed.snapshot.kind === "WorkflowNodeContextSnapshot" && fixed.snapshot.formatVersion === "1.0", "WorkflowNodeContextInvalid", "snapshot");
  sha256(fixed.snapshot.snapshotHash);
  requireValue(same18(object(fixed.snapshot.material, "snapshot.material").identity, fixed.identity), "WorkflowNodeContextIdentityMismatch", "snapshot.identity");
  const hostIdentity = deepFreeze(structuredClone(source2.sourceHostIdentity));
  const material2 = await source2.restore(fixed.snapshot, signal);
  signal?.throwIfAborted();
  return issue(material2, fixed.identity, hostIdentity, fixed.snapshot);
}
function required(capability2) {
  const value = capability2 && retained.get(capability2);
  requireValue(value, "WorkflowNodeContextCapabilityRequired", "nodeContext");
  return value;
}
function workflowNodeContextSnapshot(capability2) {
  return deepFreeze(structuredClone(required(capability2)));
}
function workflowNodeFinalizedContext(capability2) {
  return deepFreeze(structuredClone(required(capability2).material.context));
}
function assertWorkflowNodeContextDefinition(capability2, target2, nodes) {
  const snapshot = required(capability2);
  requireValue(same18(snapshot.material.identity.target, target2) && same18(snapshot.material.graph.nodes, nodes), "WorkflowNodeContextDefinitionMismatch", "target/graph");
}
function assertWorkflowNodeContextResourceSource(capability2, release, nodeAgentBinding) {
  const material2 = required(capability2).material;
  requireValue(same18(material2.resourceRelease, release) && same18(material2.nodeAgentBinding, nodeAgentBinding), "WorkflowNodeContextResourceMismatch", "release/nodeAgentBinding");
}

// dist/contracts/native-workflow.generated.js
var pins6 = {
  "adapterBinding": "codex-native-workflow-v1",
  "capturedAt": "2026-11-06",
  "contract": {
    "PayloadProperty": "detail",
    "PayloadType": "ProcessFormInfo",
    "Schema": {
      "Properties": {
        "AppID": {
          "Format": "Int32",
          "Type": "number"
        },
        "Category": {
          "Format": "String",
          "Type": "string"
        },
        "DefResource": {
          "ContentEncoding": "base64",
          "ContentMediaType": "application/octet-stream",
          "Description": "Base64-encoded Brotli definition. Use 'utils_compress_resource' to create it and 'utils_decompress_resource' to read it.",
          "Format": "byte",
          "Type": "string"
        },
        "DefResourceID": {
          "Format": "Int64",
          "Type": "string"
        },
        "Deployed": {
          "Type": "boolean"
        },
        "DeployedDefID": {
          "Format": "Int64",
          "Type": "string"
        },
        "Description": {
          "Format": "String",
          "Type": "string"
        },
        "Ext": {
          "Format": "String",
          "Type": "string"
        },
        "IsItemPerm": {
          "Type": "boolean"
        },
        "Key": {
          "Description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.",
          "Format": "String",
          "Type": "string"
        },
        "ListID": {
          "Format": "Int64",
          "Type": "string"
        },
        "Name": {
          "Format": "String",
          "Type": "string"
        },
        "NoRule": {
          "Properties": {
            "AutoIncrement": {
              "Format": "Int32",
              "Type": "number"
            },
            "CustomLength": {
              "Format": "Int32",
              "Type": "number"
            },
            "Prefix": {
              "Format": "String",
              "Type": "string"
            },
            "StartIndex": {
              "Format": "Int32",
              "Type": "number"
            }
          },
          "Type": "object"
        },
        "Perms": {
          "Items": {
            "Properties": {
              "Perm": {
                "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.",
                "Format": "Int32",
                "Type": "number"
              },
              "PermObjID": {
                "Description": "ID of the permission subject identified by PermType.",
                "Format": "Int64",
                "Type": "string"
              },
              "PermType": {
                "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.",
                "Format": "Int32",
                "Type": "number"
              }
            },
            "Type": "object"
          },
          "Type": "array"
        },
        "ProcModelID": {
          "Description": "ID generated using the Snowflake algorithm.",
          "Format": "Int64",
          "Type": "string"
        },
        "Settings": {
          "Format": "String",
          "Type": "string"
        },
        "Status": {
          "Format": "Int32",
          "Type": "number"
        },
        "WorkflowType": {
          "Description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.",
          "Format": "Int32",
          "Type": "number"
        }
      },
      "Type": "object"
    },
    "Type": "ApprovalForm"
  },
  "contractHash": "4cf1a0cb094cc3f3cb595eb0376ca680e43ac1c82a2072429f7da85689ca7ea4",
  "endpoint": "disabled:test-endpoint",
  "formatVersion": "1.0",
  "resourceHashes": {
    "samples/control/input/default.json": "e292308680ccdc0549a90656e9ca2f687435ece22c000051f515eb3843e0a80f",
    "samples/workflow/form/default.json": "03b38277e4d3891d20ed4922f30637db41a21c1c3b1fc8fc8011283fa3be3f84",
    "samples/workflow/node/EndNoneEvent/without-email.json": "3e2d70df51532e295ff71f06d5ce38310d2bbb7d671f520a8c38f97abcd0d41d",
    "samples/workflow/node/MultiAssignmentTask/default.json": "0fef3125c123fee45a5815472f31d7c12e23c4f4a2eae29fb4dfd58aa5ce1d09",
    "samples/workflow/node/MultiAssignmentTask/direct-assignment-approval.json": "97e39fa7f7ddedcab91c52130100a5c2c949e5a12e5215254c8019192ff58b7b",
    "samples/workflow/node/SequenceFlow/conditional.json": "fc34a14e4ccf3e9c8e150fe595b04cca23a1f1b61337bfd391067c9ebe27c75e",
    "samples/workflow/node/SequenceFlow/default.json": "5e4bae8f4029e92fc00bfdcb13059860101b3bdee09c8ea37c805e9775b4d34d",
    "samples/workflow/node/StartNoneEvent/default.json": "7bb310b5a9f9218f63a99bc08cab8bb5a63a5368c0648df81b87d8af4318a179",
    "schemas/control/input/schema.json": "8a9f4cb03bff47d51cb9bf596b780a72b17b75dc740934e5aadd6c3634ba3a4e",
    "schemas/workflow/form/schema.json": "5487850e426e760b5cff0a1c40129ee8534cdd592c6a3168e091e0b6a40d5792",
    "schemas/workflow/node/EndNoneEvent/schema.json": "5de495f60757a1e03b8cfed33f8db9de3626c43ec7ed4c919e6e99fb5a06d16d",
    "schemas/workflow/node/MultiAssignmentTask/schema.json": "2f82d79bb4a107d08c8f7b88d5b2afa89a15fab057dc4bafc4b352ce9ef8606f",
    "schemas/workflow/node/SequenceFlow/schema.json": "410123f6dc11d8ae860200d7b307793881c576b8830ead64c5f12879c97cfeba",
    "schemas/workflow/node/StartNoneEvent/schema.json": "9ac5ff46b9a2377d3c7ad86bd4a6026d9bb3a5d2766a8dd161aba63fe08fa8a7",
    "schemas/workflow/variables/schema.json": "ccea5f4ee60955f693b00b9a543bfc478e9dbc1bc1277ce83e34b0337978cf7e"
  },
  "saveSemantics": {
    "compressedDefinitionMapping": "unconfirmed",
    "draftOnlySave": "unconfirmed",
    "formalIdentity": "unconfirmed",
    "receiptContract": "Boolean declaration only"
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
    "mcp__yeeflow_mcp__appbuilder_workflow_key_check": {
      "declaration": "Checks tenant-wide Workflow key existence after authorizing the requested application. Exists=true means the key is already used, including another application; foreign object details are not returned. Lookup errors never imply availability. This check does not reserve the key or eliminate concurrent save conflicts.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_workflow_key_check(args: { applicationId: string; key: string; }): Promise<CallToolResult<{\n  // Tenant-level conflict check; no foreign application details are returned. A lookup failure never means available.\n  Exists: boolean;\n  Key: string | null;\n}>>; };\n```",
      "declarationHash": "4e5b55c98b1c474a30a4e43e44661593966c389976a7ece25dd38ec832c5e4b6"
    },
    "mcp__yeeflow_mcp__appbuilder_workflow_metadata_get": {
      "declaration": "Reads saved Workflow identity, persisted WorkflowType, variables, page metadata and whether a published definition exists. Requires application access and matching persisted application ownership. Returns null only after a successful lookup finds no Workflow. Lookup/resource errors are errors, not empty metadata. Published does not mean the current draft is published.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_workflow_metadata_get(args: { applicationId: string; key: string; }): Promise<CallToolResult<{ AppId: number; Forms: Array<{ Id: string | null; Name: string | null; Type: number; }> | null; Key: string | null; ListId: string | null; ListSetId: string | null; Name: string | null; ProcessModelId: string | null; Published: boolean; Variables: unknown; WorkflowType: number; WorkflowTypeName: string | null; }>>; };\n```",
      "declarationHash": "bd72db6b884597be94eb7301627c5d53a70221e19300a2546376ab7bbb65bd0b"
    },
    "mcp__yeeflow_mcp__current_user_get": {
      "declaration": 'Gets profile information for the authenticated user.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__current_user_get(args: { [key: string]: unknown; }): Promise<CallToolResult<{ Data?: { AccountID?: string; Attrs?: { [key: string]: string; } | null; Created?: string; CreatedBy?: string; Deleted?: boolean; DepartmentID?: string; Email?: string | null; EmployeeNo?: string | null; Extends1?: string | null; Extends2?: string | null; Extends3?: string | null; IsAdmin?: boolean; JobGrade?: number; JobTitle?: string | null; LastLoginTime?: string; LatestHireDate?: string; LineManager?: string; LocationID?: string; Mobile?: string | null; Modified?: string; ModifiedBy?: string; Name?: string | null; OfficeAddress?: string | null; Phone?: string | null; Photo?: string | null; Remark?: string | null; SPAccount?: string | null; ServiceStartDate?: string; Status?: "Enabled" | "Disabled" | "Deleted"; Telephone?: string | null; } | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "df4f2768383cbed26d22305ddbb5ac91d1c95bcf1a8745d3c1893d4cbb776c15"
    }
  }
};
var native_workflow_generated_default = pins6;

// dist/runtime/workflow-initial-viewport.js
function approvalWorkflowInitialViewport(nodes) {
  const cards = nodes.filter((node) => node.stencil.id !== "SequenceFlow");
  requireValue(cards.length > 0, "WorkflowLayoutEmpty", "childshapes");
  const routePoints = nodes.filter((node) => node.stencil.id === "SequenceFlow").flatMap((node) => node.vertices ?? []);
  for (const point of routePoints)
    requireValue(Number.isFinite(point.x) && Number.isFinite(point.y), "InvalidWorkflowRoutePoint", "vertices");
  const boxes = cards.map((node) => {
    const position = node.position;
    requireValue(position !== void 0 && Number.isFinite(position.x) && Number.isFinite(position.y), "InvalidWorkflowPosition", node.stencil.id);
    const type3 = node.stencil.id;
    requireValue(nativeWorkflowSupportedStencilTypes.includes(type3), "WorkflowLayoutUnsupportedNode", type3);
    const gateway = type3 === "InclusiveGateway" || type3 === "Connector";
    let width = gateway ? nativeWorkflowGatewayWidth : nativeWorkflowDefaultNodeWidth;
    let height = gateway ? nativeWorkflowGatewayHeight : nativeWorkflowDefaultNodeHeight;
    if (type3 === "LoopBody") {
      const size = node.size;
      requireValue(typeof size?.width === "number" && Number.isFinite(size.width) && size.width > 0 && typeof size.height === "number" && Number.isFinite(size.height) && size.height > 0, "InvalidWorkflowNodeSize", type3);
      ({ width, height } = size);
    }
    return { x: position.x, y: position.y, right: position.x + width, bottom: position.y + height };
  });
  const x = Math.min(...boxes.map((box) => box.x), ...routePoints.map((point) => point.x));
  const y = Math.min(...boxes.map((box) => box.y), ...routePoints.map((point) => point.y));
  return {
    x: Math.max(90, x + 90),
    y: Math.max(45, y + 45),
    width: Math.max(470, Math.max(...boxes.map((box) => box.right), ...routePoints.map((point) => point.x)) - x),
    height: Math.max(185, Math.max(...boxes.map((box) => box.bottom), ...routePoints.map((point) => point.y)) - y)
  };
}

// dist/runtime/workflow-native-codec.js
deepFreeze(workflow_native_codec_generated_default);
requireValue(workflow_native_codec_generated_default.marker === WORKFLOW_RESOURCE_MARKER, "WorkflowNativeMarker", "facts.marker");
var workflowNativeFactsHash = contentHash(workflow_native_codec_generated_default);
var json10 = (value) => {
  assertJson(value);
  return value;
};
var equal = (a, b) => canonicalJson(json10(a)) === canonicalJson(json10(b));
function publicationAppId(publication2) {
  requireValue(publication2.kind === "AppPluginPublication" && matchesMcpEndpoint(publication2) && isNativeHost(publication2.host) && Number.isInteger(publication2.parameters.appId) && publication2.parameters.appId > 0 && publication2.parameters.appId <= 999, "WorkflowPublicationMismatch", "publication");
  return publication2.parameters.appId;
}
function compressApprovalWorkflowDefinition(definition, signal) {
  signal?.throwIfAborted();
  assertJson(definition);
  requireValue(definition.workflowType === 2 && definition.graphver === 2, "WorkflowNativeType", "definition");
  return compressMarkedWorkflowResource(JSON.stringify(definition, null, 2) + "\n", signal);
}
function decompressApprovalWorkflowDefinition(encoded, signal) {
  const raw2 = decompressMarkedWorkflowResource(encoded, signal);
  let parsed;
  try {
    parsed = JSON.parse(raw2);
  } catch {
    throw new ProtocolError("WorkflowNativeJson", "DefResource");
  }
  const definition = object(parsed, "definition");
  assertJson(definition);
  requireValue(definition.workflowType === 2 && definition.graphver === 2, "WorkflowNativeType", "definition");
  signal?.throwIfAborted();
  return definition;
}
function validateNativeApprovalDefinition(definition, target2, _principal, sources, publication2, signal, services) {
  signal?.throwIfAborted();
  assertJson(definition);
  requireValue(definition.workflowType === 2 && definition.graphver === 2 && definition.ProcModelAppID === publicationAppId(publication2) && definition.AppListSetID === target2.applicationId && definition.defkey === target2.key && definition.ProcModelListID === null && definition.ProcModelListSetID === null, "WorkflowNativeIdentity", "definition");
  for (const key2 of ["flowPage", "iconURL", "lineType", "graphzoom", "properties"])
    requireValue(equal(definition[key2], workflow_native_codec_generated_default.rootTemplate[key2]), "WorkflowNativeEnvelope", key2);
  const position = exact(definition.graphposition, ["x", "y", "width", "height"], [], "graphposition");
  requireValue(Object.values(position).every((value) => typeof value === "number" && Number.isFinite(value)), "WorkflowNativeEnvelope", "graphposition");
  object(definition.ext, "ext");
  requireValue(sources.finalizedContext, "WorkflowFinalizedContextRequired", "finalizedContext");
  validateFinalizedApprovalDefinition(definition, sources, sources.finalizedContext, services);
  signal?.throwIfAborted();
}
function candidate2(operation4, target2, definition, detail2, baseline) {
  validateApprovalComponentCarrier(detail2, native_workflow_generated_default.contract.Schema);
  requireValue(detail2.Deployed === false, "WorkflowSaveOnlyRequired", "Deployed");
  const request = { applicationId: target2.applicationId, componentType: "ApprovalForm", deleteMissing: false, detail: detail2 };
  return deepFreeze(structuredClone({
    kind: "NativeApprovalCandidate",
    operation: operation4,
    target: target2,
    definition,
    request,
    baseline,
    requestHash: contentHash(json10(request)),
    definitionHash: contentHash(json10(definition)),
    publicationCommand: "SaveOnly",
    formalIdentity: null,
    nativeSubmit: false
  }));
}
function prepareNativeApprovalCreate(prepared2, principal, publication2, input2, signal, services) {
  validateApprovalWorkflow(prepared2.definition, prepared2.target, principal, prepared2, false, prepared2.createName, services);
  const built = encodeNativeApprovalCreate(prepared2, publication2, input2, signal);
  validateNativeApprovalDefinition(built.definition, prepared2.target, principal, prepared2, publication2, signal, services);
  return built;
}
function rebuildPreservedFinalizedApprovalCreate(prepared2, publication2, input2, signal) {
  requireValue(prepared2.constructionMode === "CompleteFinalized" && prepared2.finalizedContext, "WorkflowFinalizedContextRequired", "preservedCandidate");
  validateFinalizedApprovalDefinitionStages(prepared2.definition.definitionJson, prepared2, prepared2.finalizedContext);
  return encodeNativeApprovalCreate(prepared2, publication2, input2, signal);
}
function encodeNativeApprovalCreate(prepared2, publication2, input2, signal) {
  signal?.throwIfAborted();
  exact(input2, ["definitionResourceId"], [], "nativeIds");
  int64(input2.definitionResourceId);
  requireValue(prepared2.operation === "Create" && input2.definitionResourceId !== prepared2.target.workflowId && input2.definitionResourceId !== prepared2.target.applicationId, "WorkflowNativeIdentity", "definitionResourceId");
  requireValue(prepared2.constructionMode === "CompleteFinalized" && prepared2.finalizedContext, "WorkflowFinalizedContextRequired", "constructionMode");
  const graph = structuredClone(prepared2.definition.definitionJson);
  const appId2 = publicationAppId(publication2);
  const definition = {
    ...structuredClone(workflow_native_codec_generated_default.rootTemplate),
    ...graph,
    ProcModelAppID: appId2,
    AppListSetID: prepared2.target.applicationId,
    defkey: prepared2.target.key,
    graphposition: approvalWorkflowInitialViewport(graph.childshapes)
  };
  const detail2 = {
    Name: prepared2.definition.Name,
    Key: prepared2.target.key,
    IsItemPerm: false,
    AppID: appId2,
    ProcModelID: prepared2.target.workflowId,
    Description: prepared2.definition.Description,
    DefResourceID: input2.definitionResourceId,
    Status: 0,
    DeployedDefID: "0",
    WorkflowType: 2,
    Deployed: false,
    NoRule: { Prefix: prepared2.target.key + "{date}{index}", StartIndex: 1, CustomLength: 5, AutoIncrement: 1 },
    DefResource: compressApprovalWorkflowDefinition(definition, signal)
  };
  return candidate2("Create", prepared2.target, definition, detail2, null);
}
function readNativeApprovalBaseline(baseline, target2, publication2, signal) {
  signal?.throwIfAborted();
  const normalized = normalizeApprovalComponentRead(baseline, native_workflow_generated_default.contract.Schema);
  requireValue(normalized.AppID === publicationAppId(publication2) && normalized.ProcModelID === target2.workflowId && normalized.Key === target2.key && normalized.ListID === "0" && [0, 1].includes(normalized.Status) && normalized.Settings === void 0, "WorkflowNativeBaselineScope", "baseline");
  int64(normalized.DefResourceID, "DefResourceID");
  requireValue(normalized.Deployed ? normalized.Status === 1 && typeof normalized.DeployedDefID === "string" && normalized.DeployedDefID !== "0" : normalized.Status === 0 && normalized.DeployedDefID === "0", "WorkflowNativePublicationState", "baseline");
  if (normalized.Deployed)
    int64(normalized.DeployedDefID, "DeployedDefID");
  requireValue(normalized.DefResourceID !== target2.workflowId && normalized.DefResourceID !== target2.applicationId, "WorkflowNativeIdentity", "DefResourceID");
  const definition = decompressApprovalWorkflowDefinition(normalized.DefResource, signal);
  requireValue(definition.workflowType === 2 && definition.ProcModelAppID === publicationAppId(publication2) && definition.AppListSetID === target2.applicationId && definition.defkey === target2.key && definition.ProcModelListID === null && definition.ProcModelListSetID === null, "WorkflowNativeIdentity", "preservedBaseline");
  return { normalized, definition };
}
function appendWorkflowListFields(variables, additions) {
  if (additions === void 0)
    return variables;
  requireValue(Array.isArray(additions), "InvalidWorkflowListFields", "listFieldAdditions");
  const result = structuredClone(variables);
  for (const addition of additions) {
    exact(addition, ["listrefId", "field"], [], "listFieldAdditions");
    const list = result.listref.find((item) => item.id === addition.listrefId);
    requireValue(list && addition.field && typeof addition.field.id === "string" && !list.fields.some((item) => item.id === addition.field.id), "InvalidWorkflowListField", "listrefId/field.id");
    list.fields.push(addition.field);
  }
  return result;
}
var variableGroups = ["basic", "listref", "filter", "tempVars"];
function editApprovalVariables(original, edits, additions) {
  if (edits === void 0)
    return appendWorkflowListFields(original, additions);
  exact(edits, [], [...variableGroups], "variables");
  const result = structuredClone(original);
  for (const key2 of variableGroups) {
    const entries = edits[key2];
    if (entries === void 0)
      continue;
    requireValue(Array.isArray(entries), "InvalidWorkflowVariables", key2);
    const seen = /* @__PURE__ */ new Set();
    const group = result[key2];
    for (const entry of entries) {
      requireValue(entry && typeof entry.id === "string" && entry.id.trim(), "InvalidWorkflowIdentifier", key2);
      requireValue(!seen.has(entry.id), "DuplicateWorkflowVariable", key2);
      seen.add(entry.id);
      const index = group.findIndex((item) => item.id === entry.id);
      if (index === -1)
        group.push(structuredClone(entry));
      else
        group[index] = structuredClone(entry);
    }
  }
  for (const list of original.listref) {
    const updated = result.listref.find((item) => item.id === list.id);
    requireValue(updated && Array.isArray(updated.fields) && list.fields.every((field) => updated.fields.some((item) => item?.id === field.id)), "WorkflowListFieldRemovalUnsupported", list.id);
  }
  return appendWorkflowListFields(result, additions);
}
function encodeApprovalDraftEdit(baseline, target2, publication2, nodes, forms, signal, listFieldAdditions, variableEdits) {
  const { normalized, definition } = readNativeApprovalBaseline(baseline, target2, publication2, signal);
  const variables = editApprovalVariables(definition.variables, variableEdits, listFieldAdditions);
  const pageurls = forms ?? definition.pageurls;
  if (variableEdits !== void 0)
    validateEditedVariableBindings(pageurls, definition.variables, variables);
  const changedPaths = [
    ...equal(nodes, definition.childshapes) ? [] : ["/childshapes"],
    ...equal(pageurls, definition.pageurls) ? [] : ["/pageurls"],
    ...variableGroups.filter((key2) => !equal(variables[key2], definition.variables[key2])).map((key2) => "/variables/" + key2)
  ];
  requireValue(changedPaths.length > 0, "WorkflowEditUnchanged", "definitionJson");
  const edited = { ...definition, childshapes: nodes, pageurls, variables };
  const detail2 = { ...normalized, Deployed: false, DefResource: compressApprovalWorkflowDefinition(edited, signal) };
  return { candidate: candidate2("DraftEdit", target2, edited, detail2, baseline), changedPaths };
}
function prepareNativeApprovalRename(baseline, name, target2, publication2, signal) {
  const { definition } = readNativeApprovalBaseline(baseline, target2, publication2, signal);
  const renamed = prepareApprovalComponentRename(baseline, name, native_workflow_generated_default.contract.Schema);
  requireValue(renamed.detail.DefResource === baseline.DefResource, "WorkflowBaselinePreservationFailed", "DefResource");
  return candidate2("Rename", target2, definition, renamed.detail, renamed.baseline);
}

// dist/runtime/workflow-native-reads.js
function workflowPrincipalFromReads(reads, target2) {
  exact(reads, ["contract", "components", "principal", "keyCheck"], ["listMetadata"], "reads");
  object(parseMcpBody(reads.contract), "contract");
  const components2 = object(parseMcpBody(reads.components), "components");
  requireValue(components2.Status === 0 && Array.isArray(components2.Data), "WorkflowComponentsUnavailable", "components");
  requireValue(components2.TotalCount === void 0 || components2.TotalCount === null || components2.TotalCount === components2.Data.length, "WorkflowComponentsUnavailable", "TotalCount");
  const seen = /* @__PURE__ */ new Set();
  for (const item of components2.Data) {
    const value = object(item, "component"), id3 = int64(value.ID, "component/ID");
    requireValue(typeof value.Name === "string" && !seen.has(id3), "WorkflowComponentsUnavailable", "components");
    seen.add(id3);
    requireValue(id3 !== target2.workflowId, "WorkflowIdentityAlreadyExists", "components");
  }
  const check2 = exact(parseMcpBody(reads.keyCheck), ["Exists", "Key"], [], "keyCheck");
  requireValue(check2.Key === target2.key && check2.Exists === false, "WorkflowKeyUnavailable", "keyCheck");
  return workflowPrincipalFromCurrentUser(reads.principal);
}
function workflowPrincipalFromCurrentUser(response2) {
  const current = object(parseMcpBody(response2), "principal"), user = object(current.Data, "user");
  requireValue(response2.isError !== true && current.Status === 0 && user.Status === "Enabled" && user.Deleted !== true, "UntrustedWorkflowPrincipal", "principal");
  return { id: int64(user.AccountID), name: text(user.Name, "Name"), source: "McpCurrentUser", sourceHash: contentHash(current) };
}
function validateStandaloneWorkflowListMappings(body, reads) {
  requireValue(Array.isArray(reads), "WorkflowListMetadataRequired", "listMetadata");
  const lists = /* @__PURE__ */ new Map();
  for (const read3 of reads) {
    exact(read3, ["toolName", "arguments", "response"], [], "listMetadata");
    exact(read3.arguments, ["applicationId", "listId"], [], "listMetadata.arguments");
    const app = int64(read3.arguments.applicationId), id3 = int64(read3.arguments.listId);
    const result = object(parseMcpBody(read3.response), "listMetadata.response");
    const data3 = object(result.Data, "listMetadata.response.Data");
    const key2 = app + "/" + id3;
    requireValue(read3.toolName === "appbuilder_list_metadata_get" && read3.response.isError !== true && result.Status === 0 && data3.ListId === id3 && data3.ListSetId === app && typeof data3.AppId === "number" && Number.isInteger(data3.AppId) && Array.isArray(data3.Fields) && !lists.has(key2), "WorkflowListMetadataMismatch", key2);
    const columns = /* @__PURE__ */ new Map();
    for (const field of data3.Fields) {
      const { Definition } = object(field, "listMetadata.Fields");
      const definition = object(Definition, "listMetadata.Fields.Definition"), name = text(definition.FieldName, "FieldName");
      requireValue(!columns.has(name), "WorkflowListMetadataMismatch", key2 + "/" + name);
      columns.set(name, definition.FieldType);
    }
    lists.set(key2, { appId: data3.AppId, columns });
  }
  for (const node of workflowGraphElements(body.childshapes)) {
    if (node.stencil.id !== "ContentList")
      continue;
    requireValue(node.properties.listtype === "select", "WorkflowTargetListRequired", node.id);
    const { appid, listsetid, listid, listdatas, type: type3 } = node.properties;
    const key2 = int64(listsetid) + "/" + int64(listid);
    const destination = lists.get(key2);
    requireValue(destination && destination.appId === appid, "WorkflowListMetadataRequired", key2);
    if (!Array.isArray(listdatas))
      continue;
    const assigned = /* @__PURE__ */ new Set();
    for (const entry of listdatas) {
      const { Columns, Per } = object(entry, "ContentList.listdatas"), name = text(Columns, "Columns");
      requireValue(destination.columns.has(name) && !assigned.has(name), "WorkflowListMappingFieldInvalid", key2 + "/" + name);
      assigned.add(name);
      const fieldType = String(destination.columns.get(name)).toLowerCase();
      requireValue(Per === "0" || type3 === "edit" && ["bigint", "int", "integer", "number", "decimal", "double", "float"].includes(fieldType), "WorkflowListMappingOperatorInvalid", key2 + "/" + name);
    }
  }
}

// dist/runtime/workflow-draft-edit-authority.js
var authorities = /* @__PURE__ */ new WeakMap();
async function withWorkflowDraftEditAuthority(input2, use) {
  assertJson(input2);
  const authority = Object.freeze({});
  authorities.set(authority, contentHash(input2));
  try {
    return await use(authority);
  } finally {
    authorities.delete(authority);
  }
}
function assertWorkflowDraftEditAuthority(input2, authority) {
  assertJson(input2);
  requireValue(authority && authorities.get(authority) === contentHash(input2), "WorkflowExecutionAuthorityRequired", "draftEdit");
}

// dist/runtime/workflow-execution.js
var json11 = (value) => {
  assertJson(value);
  return value;
};
var same19 = (a, b) => canonicalJson(json11(a)) === canonicalJson(json11(b));
var WORKFLOW_EXECUTION_BINDING = "codex-local-workflow-t20-v1";
var WORKFLOW_NATIVE_SAVE_BINDING = "codex-native-workflow-t20-preserved-save-v1";
var workflowSaveContractHash = contentHash(json11(WORKFLOW_SAVE_CONTRACT));
function isLocalWorkflowBinding(binding2) {
  return binding2 === WORKFLOW_EXECUTION_BINDING || binding2 === SCHEDULED_WORKFLOW_EXECUTION_BINDING || binding2 === SCHEDULED_WORKFLOW_CONSTRUCTION_BINDING;
}
function isWorkflowStoreBinding(binding2) {
  return isLocalWorkflowBinding(binding2) || binding2 === WORKFLOW_NATIVE_SAVE_BINDING || binding2 === SCHEDULED_WORKFLOW_DRAFT_BINDING;
}
function isNativeWorkflowExecutionInput(input2) {
  return input2?.objectKind === "Workflow" && "nativeSaveContractHash" in input2 && input2.nativeSaveContractHash === workflowSaveContractHash;
}
function workflowExecutionBinding(input2) {
  if (isNativeScheduledDraftInput(input2))
    return SCHEDULED_WORKFLOW_DRAFT_BINDING;
  if (isScheduledWorkflowExecutionInput(input2))
    return input2.preparation.kind === "ScheduledRename" ? SCHEDULED_WORKFLOW_EXECUTION_BINDING : SCHEDULED_WORKFLOW_CONSTRUCTION_BINDING;
  return input2.nativeSaveContractHash !== void 0 ? WORKFLOW_NATIVE_SAVE_BINDING : WORKFLOW_EXECUTION_BINDING;
}
var workflowSaveToolHash = sha256(native_workflow_generated_default.tools[pinnedTool("appbuilder_component_save")].declarationHash);
function rebuildPreservedWorkflowExecutionArguments(value) {
  if (isNativeScheduledDraftInput(value))
    return scheduledDraftExecutionArguments(value);
  if (isScheduledWorkflowExecutionInput(value))
    return value.preparation.kind === "ScheduledRename" ? scheduledWorkflowExecutionArguments(value) : scheduledConstructionExecutionArguments(value);
  const input2 = checkedWorkflowExecutionInput(value), pub = input2.publication;
  if (input2.nativeSaveContractHash !== void 0)
    requireValue(input2.nativeSaveContractHash === workflowSaveContractHash, "WorkflowSaveContractMismatch", "nativeSaveContractHash");
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "publication.parameters");
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && matchesMcpEndpoint(pub) && isNativeHost(pub.host) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0", "WorkflowPublicationMismatch", "publication");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const path2 of WORKFLOW_RESOURCE_PATHS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  const { kind: _kind, workspaceId: _workspaceId, appId: _appId, ...target2 } = input2.target;
  const preparation = input2.preparation;
  let rebuilt;
  if (input2.operation === "Create") {
    exact(preparation, ["kind", "input", "nativeIds", "reads"], [], "preparation");
    requireValue(preparation.kind === "Create", "WorkflowPreparationMismatch", "preparation");
    const reads = preparation.reads;
    const principal = workflowPrincipalFromReads(reads, target2);
    requireValue(same19(principal, preparation.input.principal) && same19(preparation.input.target, target2), "WorkflowPreparationMismatch", "source");
    const snapshot = input2.nodeContextSnapshot;
    requireValue(same19(snapshot.material.identity.target, target2) && snapshot.material.identity.principalId === principal.id && same19(snapshot.material.context, preparation.input.finalizedContext) && same19(snapshot.material.graph.nodes, preparation.input.definitionJson?.childshapes), "WorkflowNodeContextDefinitionMismatch", "preservedSource");
    const prepared2 = rebuildPreservedFinalizedWorkflow({ ...preparation.input, resources: input2.resources });
    if (snapshot.kind === "StandaloneWorkflowNodeSnapshot")
      validateStandaloneWorkflowListMappings(prepared2.definition.definitionJson, reads.listMetadata ?? []);
    rebuilt = rebuildPreservedFinalizedApprovalCreate(prepared2, pub, preparation.nativeIds);
  } else if (preparation.kind === "ApprovalDraftEdit") {
    exact(preparation, ["kind", "baseline", "principal", "actionPermissionsHash"], ["confirmedCreate", "forms", "listFieldAdditions", "variables"], "preparation");
    sha256(preparation.actionPermissionsHash);
    const snapshot = input2.nodeContextSnapshot;
    requireValue(same19(snapshot.material.identity.target, target2) && snapshot.material.identity.principalId === preparation.principal.id, "WorkflowNodeContextDefinitionMismatch", "preservedSource");
    const edit = encodeApprovalDraftEdit(preparation.baseline, target2, pub, snapshot.material.graph.nodes, preparation.forms, void 0, preparation.listFieldAdditions, preparation.variables);
    requireValue(same19(edit.candidate.definition.variables, snapshot.material.context.workflow.variables), "WorkflowParentFrameMismatch", "variables");
    requireValue(same19(edit.changedPaths, input2.changedPaths), "WorkflowCandidateMismatch", "changedPaths");
    rebuilt = edit.candidate;
  } else {
    exact(preparation, ["kind", "baseline", "name", "principal"], [], "preparation");
    requireValue(preparation.kind === "Rename", "WorkflowPreparationMismatch", "preparation");
    rebuilt = prepareNativeApprovalRename(preparation.baseline, preparation.name, target2, pub);
  }
  requireValue(same19(rebuilt, input2.definition), "WorkflowNativeCandidateMismatch", "definition");
  requireValue(input2.nativeFactsHash === workflowNativeFactsHash, "WorkflowNativeFactsMismatch", "facts");
  return json11(rebuilt.request);
}
var workflowExecutionArguments = rebuildPreservedWorkflowExecutionArguments;
var executionAuthorities = /* @__PURE__ */ new WeakMap();
function isWorkflowDraftEdit(input2) {
  if (input2.objectKind !== "Workflow" || !input2.preparation || typeof input2.preparation !== "object" || !("kind" in input2.preparation))
    return false;
  return input2.preparation.kind === "ApprovalDraftEdit" || input2.preparation.kind === "ScheduledDraftEdit";
}
function requiresWorkflowExecutionAuthority(input2) {
  return isWorkflowDraftEdit(input2) || input2.objectKind === "Workflow" && input2.operation === "Create" && input2.builderBindings !== void 0;
}
function issueWorkflowExecutionAuthority(value, capability2, services) {
  const input2 = checkedWorkflowExecutionInput(value);
  requireValue(requiresWorkflowExecutionAuthority(input2) && input2.preparation.kind === "Create", "WorkflowAuthorityOutsideCompleteCreate", "input");
  const snapshot = workflowNodeContextSnapshot(capability2), binding2 = input2.builderBindings.find((item) => item.agentType === "WorkflowNodeAgent");
  requireValue(same19(input2.nodeContextSnapshot, snapshot), "WorkflowNodeContextDefinitionMismatch", "snapshot");
  requireValue(snapshot.material.identity.environment === input2.publication.environment && snapshot.material.identity.host === input2.publication.host && snapshot.material.identity.endpoint === input2.publication.endpoint, "WorkflowNodeContextIdentityMismatch", "publication");
  const { kind: _kind, workspaceId: _workspaceId, appId: _appId, ...target2 } = input2.target;
  assertWorkflowNodeContextResourceSource(capability2, input2.resourceRelease, binding2);
  assertWorkflowNodeContextDefinition(capability2, target2, json11(input2.preparation.input.definitionJson.childshapes));
  requireValue(same19(input2.preparation.input.finalizedContext, workflowNodeFinalizedContext(capability2)), "WorkflowNodeContextDefinitionMismatch", "finalizedContext");
  const validation2 = workflowNodeRunValidation(capability2, services);
  const rebuilt = prepareNativeApprovalCreate(prepareApprovalWorkflow({ ...input2.preparation.input, resources: input2.resources }, validation2), input2.preparation.input.principal, input2.publication, input2.preparation.nativeIds, void 0, validation2);
  requireValue(same19(rebuilt, input2.definition), "WorkflowNativeCandidateMismatch", "definition");
  rebuildPreservedWorkflowExecutionArguments(input2);
  const authority = Object.freeze({});
  executionAuthorities.set(authority, contentHash(json11(input2)));
  return authority;
}
function assertWorkflowExecutionAuthority(input2, authority) {
  if (isWorkflowDraftEdit(input2))
    return assertWorkflowDraftEditAuthority(input2, authority);
  if (!requiresWorkflowExecutionAuthority(input2))
    return;
  requireValue(authority && executionAuthorities.get(authority) === contentHash(json11(input2)), "WorkflowExecutionAuthorityRequired", "completeCreate");
}
function validateWorkflowResult(result) {
  requireValue(result.status !== "Succeeded" && result.receipt === void 0, "WorkflowIdentityReceiptUnconfirmed", "result");
  for (const receipt of result.partialReceipts) {
    requireValue(receipt.kind === "McpBoolean" || receipt.kind === "HostAcknowledged", "WorkflowIdentityReceiptUnconfirmed", "partialReceipts");
    exact(receipt, receipt.kind === "McpBoolean" ? ["kind", "acknowledged"] : ["kind"], [], "acknowledgement");
    requireValue(receipt.kind !== "McpBoolean" || receipt.acknowledged === true, "InvalidWorkflowAcknowledgement", "acknowledgement");
  }
}
function workflowSimulationResponse(response2) {
  assertJson(response2);
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: { code: "WorkflowIdentityReceiptUnconfirmed", paths: [], source: "Transport", disposition: "manual" }
  };
  const raw2 = response2;
  try {
    const body = parseMcpBody(raw2);
    if (typeof body.Status === "number" || typeof body.Status === "string")
      result.actualStatus = body.Status;
    const observations = [...Array.isArray(body.PartialReceipts) ? body.PartialReceipts : [], ...body.Receipt ? [body.Receipt] : []];
    if (body.Status === 0 && body.Data === true)
      observations.unshift({ kind: "McpBoolean", acknowledged: true });
    for (const value of observations) {
      try {
        const r = value;
        validateWorkflowResult({ ...result, partialReceipts: [r] });
        if (!result.partialReceipts.some((prior) => same19(prior, r)))
          result.partialReceipts.push(structuredClone(r));
      } catch {
      }
    }
  } catch {
  }
  if (typeof raw2.serverRequestId === "string" && raw2.serverRequestId.trim().length > 0)
    result.serverRequestId = raw2.serverRequestId;
  return { result, observation: { kind: "WorkflowSimulationResponse", rawResponse: response2, responseHash: contentHash(response2) } };
}
function validateWorkflowSimulationObservation(result, observation) {
  requireValue(observation, "WorkflowSimulationObservationRequired", "observation");
  exact(observation, ["kind", "rawResponse", "responseHash"], [], "observation");
  const rebuilt = workflowSimulationResponse(observation.rawResponse);
  requireValue(same19(rebuilt.observation, observation) && same19(rebuilt.result, result), "WorkflowSimulationObservationMismatch", "observation");
}
function validateApprovalDraftEditReadback(input2, response2) {
  requireValue(input2.preparation.kind === "ApprovalDraftEdit", "WorkflowDraftReadbackOutsideEdit", "preparation");
  const raw2 = response2;
  const body = object(parseMcpBody(raw2), "readback");
  assertJson(body);
  requireValue(raw2.isError !== true && body.Status === 0, "WorkflowDraftReadbackUnconfirmed", "Status");
  const data3 = object(body.Data, "readback.Data");
  const current = readNativeApprovalBaseline(data3, input2.target, input2.publication);
  const args = object(workflowExecutionArguments(input2), "arguments"), submitted = object(args.detail, "detail");
  requireValue(same19({ ...current.normalized, Deployed: false }, submitted) && same19(current.definition, input2.definition.definition), "WorkflowDraftReadbackMismatch", "definition");
  return contentHash(response2);
}
function workflowNativeSaveResponse(input2, requestHash, rawResponse) {
  return buildWorkflowSaveOutcome(input2, requestHash, rawResponse);
}
function buildWorkflowSaveOutcome(input2, requestHash, rawResponse, readbackResponse) {
  requireValue(input2.target.workflowType === 2 && input2.nativeSaveContractHash === workflowSaveContractHash, "WorkflowSaveContractMismatch", "input");
  const args = workflowExecutionArguments(input2);
  const detail2 = args.detail;
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: { code: "WorkflowSaveNotConfirmed", paths: [], source: "Transport", disposition: "manual" }
  };
  try {
    const raw2 = rawResponse, body = parseMcpBody(raw2);
    if (typeof body.Status === "number" || typeof body.Status === "string")
      result.actualStatus = body.Status;
    if (raw2.isError !== true && body.Status === 0 && (body.Data === void 0 || body.Data === true) && (input2.preparation.kind !== "ApprovalDraftEdit" || Object.keys(body).every((key2) => ["Status", "Data", "Message", "PartialReceipts", "TotalCount"].includes(key2)) && (body.TotalCount == null || body.TotalCount === 0)) && body.Receipt === void 0 && (body.PartialReceipts === void 0 || Array.isArray(body.PartialReceipts) && body.PartialReceipts.length === 0)) {
      const readbackHash = input2.preparation.kind === "ApprovalDraftEdit" && readbackResponse !== void 0 ? validateApprovalDraftEditReadback(input2, readbackResponse) : void 0;
      result.status = "Succeeded";
      delete result.error;
      const t = input2.target;
      result.receipt = {
        kind: "WorkflowSaveAcknowledgement",
        source: "CompletedSaveAndPreservedRequest",
        applicationId: t.applicationId,
        appId: t.appId,
        workspaceId: t.workspaceId,
        workflowId: t.workflowId,
        key: t.key,
        workflowType: 2,
        definitionResourceId: String(detail2.DefResourceID),
        requestHash: sha256(requestHash),
        responseHash: contentHash(rawResponse),
        saveContractHash: sha256(workflowSaveContractHash),
        ...readbackHash ? { readbackHash: sha256(readbackHash) } : {}
      };
    }
    if (typeof raw2.serverRequestId === "string" && (raw2.serverRequestId.length > 0 || input2.preparation.kind !== "ApprovalDraftEdit"))
      result.serverRequestId = raw2.serverRequestId;
  } catch {
  }
  const workflowSaveResponse = {
    kind: "WorkflowSaveResponse",
    rawResponse: structuredClone(rawResponse),
    responseHash: contentHash(rawResponse),
    ...readbackResponse === void 0 ? {} : { readbackResponse: structuredClone(readbackResponse) }
  };
  return { result, workflowSaveResponse };
}
function validateNativeWorkflowResult(input2, requestHash, result) {
  requireValue(input2.nativeSaveContractHash === workflowSaveContractHash && input2.target.workflowType === 2, "WorkflowSaveContractMismatch", "input");
  requireValue(result.partialReceipts.length === 0 && (!result.receipt || result.receipt.kind === "WorkflowSaveAcknowledgement"), "WorkflowSaveReceiptMismatch", "receipt");
  if (result.receipt?.kind === "WorkflowSaveAcknowledgement") {
    const r = result.receipt, t = input2.target, args = workflowExecutionArguments(input2);
    requireValue(r.source === "CompletedSaveAndPreservedRequest" && r.applicationId === t.applicationId && r.appId === t.appId && r.workspaceId === t.workspaceId && r.workflowId === t.workflowId && r.key === t.key && r.workflowType === 2 && r.definitionResourceId === args.detail.DefResourceID && r.requestHash === requestHash && r.saveContractHash === workflowSaveContractHash, "WorkflowSaveReceiptMismatch", "receipt");
    if (input2.preparation.kind !== "ApprovalDraftEdit")
      requireValue(r.readbackHash === void 0, "WorkflowSaveReadbackOutsideEdit", "receipt.readbackHash");
  }
  requireValue(result.status !== "Succeeded" || result.actualStatus === 0 && result.receipt?.kind === "WorkflowSaveAcknowledgement", "WorkflowSaveReceiptRequired", "result");
}
function validateWorkflowSaveResponse(input2, requestHash, result, response2) {
  requireValue(response2, "WorkflowSaveResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], ["readbackResponse"], "response");
  const rebuilt = buildWorkflowSaveOutcome(input2, requestHash, response2.rawResponse, response2.readbackResponse);
  requireValue(same19(result, rebuilt.result) && same19(response2, rebuilt.workflowSaveResponse), "WorkflowSaveResponseMismatch", "response/result");
  validateNativeWorkflowResult(input2, requestHash, result);
}

// dist/contracts/list-workflow-store-policies.generated.js
var policies = [
  {
    "relativePath": "defaults/datalist/workflow-bundle/submission.json",
    "sourcePath": "docs/plugins/shared-builder/List-workflow-native-submit.uat.20261109.json",
    "content": '{\n  "formatVersion": "T15-NativeSubmit-1.0",\n  "capturedAt": "2026-11-09",\n  "prohibitedResourceRootKeys": [\n    "listInfo",\n    "listFields"\n  ],\n  "source": {\n    "kind": "DirectUserClarification",\n    "questionRef": "call_hiv7iulgmwLv2iI94FvZYANb",\n    "statement": "listInfo, listFields不应该在提交的请求里."\n  },\n  "readContext": "Validate and retain in local hostReads; omit from native submission definition",\n  "updateProjection": "Preserve original baseline; strip only these read-context keys and recompress when present; otherwise preserve original DefResource bytes",\n  "originalSaveOutcome": "Unknown; clarification alone does not confirm NoWrite"\n}\n',
    "contentHash": "399f7007c7cb0f271f87d872187a4a82b4fcdc45faf837964e97cd113fdfbe83",
    "kind": "Default"
  },
  {
    "relativePath": "defaults/datalist/workflow-bundle/layout.json",
    "sourcePath": "docs/plugins/shared-builder/List-workflow-layout.uat.20261109.json",
    "content": '{\n  "formatVersion": "T15-LayoutRepair-1.0",\n  "capturedAt": "2026-11-09",\n  "source": "Direct user manual-save attachment; retained in start-layout comparison",\n  "knownBroken": {\n    "start": {"x": 0, "y": 0},\n    "end": {"x": 0, "y": 0},\n    "graphposition": {"x": 889.5, "y": 278.5, "width": 473, "height": 61}\n  },\n  "repair": {\n    "start": {"x": 200, "y": 200},\n    "end": {"x": 465, "y": 200},\n    "graphposition": {"x": 200, "y": 200, "width": 475, "height": 60}\n  },\n  "changedDecodedPaths": ["/childshapes/0/position", "/childshapes/1/position", "/graphposition"],\n  "eventDiameter": 60,\n  "command": "SaveOnly",\n  "runtimeProven": false\n}\n',
    "contentHash": "e8034560f920128f886e8caddf44622cfed7813de65226dad86eb66e60125147",
    "kind": "Default"
  },
  {
    "relativePath": "defaults/datalist/workflow-bundle/deployment-sentinel.json",
    "sourcePath": "docs/plugins/shared-builder/List-workflow-deployment-sentinel.uat.20261109.json",
    "content": '{\n  "formatVersion": "T15-RetainedDeploymentSentinel-1.0",\n  "scope": "Local compatibility for an unchanged undeployed read baseline; native write acceptance unproven",\n  "writeSchema": {\n    "tool": "appbuilder_list_contract",\n    "target": "WorkflowBundle",\n    "mode": "Update",\n    "responsePath": ".ai-builder/test-runs/shared-builder/t15/start-layout-20261109/layout-update-contract.response.safe.json",\n    "sha256": "98e5f0c8fd19bd2c61b680c9926b7dbaf469efba07f0cba7f28760eb32789a60",\n    "pointer": "/InputSchema/properties/input/properties/Definition/properties/WorkflowBundle/properties/Workflow/properties/DeployedDefID",\n    "definition": {\n      "type": "string",\n      "format": "int64"\n    },\n    "minimumDeclared": false,\n    "originalSchemaPreserved": true\n  },\n  "actualReadBaseline": {\n    "tool": "appbuilder_list_object_get",\n    "responsePath": ".ai-builder/test-runs/shared-builder/t15/start-layout-20261109/layout-update-baseline.response.safe.json",\n    "sha256": "5fa3c946f2faf21edddd9aab29112ada29120a059895e3d336268073efac05ca",\n    "pointer": "/Data/WorkflowBundle/Workflow",\n    "DeployedDefID": "0",\n    "Deployed": false,\n    "AppID": 41,\n    "ListID": "2115956900214738944",\n    "ProcModelID": "2119610506003079169",\n    "MappingID": "2119610506003079168"\n  },\n  "compatibilityPolicy": {\n    "sourcePath": "docs/plugins/shared-builder/Schema-validation-compatibility.md",\n    "sha256": "e34198463a0911582851625a8a5afccf05e13d861becb593379b093564b9a2e7",\n    "basis": "Preserve trusted unchanged baseline; use the unchanged actual schema, type/enum/required/unknown member checks. No global ID relaxation.",\n    "allowedOnly": "WorkflowBundle Update, request and complete same-target baseline both Deployed=false/DeployedDefID=\\"0\\"",\n    "forbidden": [\n      "Missing baseline",\n      "Positive deployed definition changed to zero",\n      "Published baseline changed to undeployed zero",\n      "Create",\n      "Other zero IDs",\n      "Cross-owner baseline"\n    ]\n  },\n  "productLongSourceRead": false,\n  "nativeWriteWithRetainedZeroPerformed": false,\n  "formalStoreReceiptProven": false\n}\n',
    "contentHash": "0e3cce8ad892d3ac7dedc1609b626ca2ae63f65d86f0fcc899a9168ca22cf632",
    "kind": "Default"
  }
];
var list_workflow_store_policies_generated_default = policies;

// dist/contracts/list-workflow-native-codec.generated.js
var facts = {
  "formatVersion": "T15-NativeCodec-1.0",
  "capturedAt": "2026-11-09",
  "scope": "Finite Type1 local SaveOnly preflight; no native submission or saved identity",
  "marker": "::brotli::",
  "readFormats": [
    "Base64Utf8Json",
    "MarkedBrotli"
  ],
  "writeFormat": "Base64(marker+Brotli UTF-8 JSON)",
  "rootTemplate": {
    "flowPage": [],
    "iconURL": "",
    "lineType": "rounded",
    "graphposition": {
      "x": 889.5,
      "y": 278.5,
      "width": 473,
      "height": 61
    },
    "graphzoom": 1
  },
  "descriptionProjection": "Native Mapping omits the unsupported Description member; domain-derived Description and Workflow.Description remain. Persistence not proven.",
  "publicationRule": {
    "source": "Human clarification in current T15 chat",
    "unpublishedCannotExecute": true,
    "saveOnlyCommand": {
      "Status": 0,
      "Deployed": false
    },
    "commandAcceptedByServer": false
  },
  "humanCompressionSource": {
    "userMessage": "01a1be03-9e79-75a1-80de-c535dd74698c",
    "sourceKind": "HumanMessageWithExternalWindowsReferences",
    "windowsSourcesReadLocally": false,
    "lengthEqualityFallbackBugReproduced": false
  },
  "references": [
    {
      "key": "test2task",
      "responsePath": ".ai-builder/test-runs/shared-builder/t15/service-facts-20261109/reference-test2task.response.local.json",
      "responseSha256": "2679572b4868a1509f6352328f149641888204578165d1c4282cdf0421c5bf27",
      "decodedRootKeys": [
        "childshapes",
        "pageurls",
        "variables",
        "flowPage",
        "ProcModelListID",
        "ProcModelAppID",
        "ProcModelListSetID",
        "AppListSetID",
        "iconURL",
        "listInfo",
        "listFields",
        "lineType",
        "graphposition",
        "graphzoom"
      ],
      "mappingKeys": [
        "ID",
        "ListID",
        "Method",
        "Setting",
        "Title",
        "DefKey",
        "FieldName"
      ],
      "readEncoding": "Base64Utf8Json",
      "nativeType": 1,
      "nodeTypes": [
        "StartNoneEvent",
        "SequenceFlow",
        "MultiAssignmentTask"
      ]
    },
    {
      "key": "tdtc",
      "responsePath": ".ai-builder/test-runs/shared-builder/t15/service-facts-20261109/reference-tdtc.response.local.json",
      "responseSha256": "e23f2297d839bb42ef3d5f6d344ea46c2c2c8e8c60fe71de50757fecfa7dc285",
      "decodedRootKeys": [
        "childshapes",
        "pageurls",
        "variables",
        "flowPage",
        "ProcModelListID",
        "ProcModelAppID",
        "ProcModelListSetID",
        "AppListSetID",
        "iconURL",
        "defkey",
        "listInfo",
        "listFields",
        "listCraft",
        "lineType",
        "graphposition",
        "graphzoom"
      ],
      "mappingKeys": [
        "ID",
        "ListID",
        "Method",
        "Setting",
        "Title",
        "DefKey",
        "FieldName"
      ],
      "readEncoding": "Base64Utf8Json",
      "nativeType": 1,
      "nodeTypes": [
        "StartNoneEvent",
        "SequenceFlow",
        "MultiAssignmentTask"
      ]
    }
  ],
  "originalPinsSha256": "8f51960a576b741eb96d732f85c1a06fafd708d3fc0df21d5467923acc8a36d3",
  "T20Input": {
    "commit": "c905120636c83e7c4609b5006cc24467447b710d",
    "path": "docs/plugins/shared-builder/task-results/T20-follow-up-inputs.native-codec-20261109.md",
    "sha256": "7711b362bdc2b83511506395141b91cf6efa9ef7759fb0def565a07a67a23e33"
  },
  "unknownCase": {
    "status": "Unknown",
    "applicationId": "2115949048789471233",
    "listId": "2115956900214738944",
    "key": "t15-uat-list-workflow-20261106",
    "mappingId": "2119610506003079168",
    "workflowId": "2119610506003079169",
    "definitionResourceId": "2119610506003079170",
    "triggerIds": [
      "2119610506003079171",
      "2119610506003079172"
    ],
    "requestPath": ".ai-builder/test-runs/shared-builder/t15/native-mcp-20261109/create-request.local.json",
    "requestFileSha256": "36d56f8195f0fbd56152082c0f6f3d60c6f87ff51b9db0d6834287fc29c73b67",
    "responseSha256": "9af0be68f6b201bd5c451216be91f60e573e3f73d6ab197a1f715fbc59ed1d43",
    "nativeSaveCalls": 1,
    "updateCalls": 0,
    "formalIdentity": null,
    "automaticReplay": false
  },
  "systemFieldSentinels": [
    {
      "FieldID": "-1",
      "FieldName": "ListDataID",
      "FieldType": "Bigint",
      "FieldIndex": 0,
      "ListID": "0",
      "Status": 2,
      "Category": 0,
      "DisplayName": "Id",
      "InternalName": "ListDataID",
      "Type": "input",
      "Rules": {
        "displayLabel": true,
        "readonly": true
      },
      "IsSort": true,
      "IsIndex": false,
      "IsSystem": true,
      "IsUnique": false,
      "Created": "2026-10-30T00:02:47.0000000+00:00",
      "Modified": "0001-01-01T00:00:00.0000000+00:00"
    },
    {
      "FieldID": "-2",
      "FieldName": "CreatedBy",
      "FieldType": "Bigint",
      "FieldIndex": 0,
      "ListID": "0",
      "Status": 2,
      "Category": 0,
      "DisplayName": "Created By",
      "InternalName": "CreatedBy",
      "Type": "identity-picker",
      "Rules": {
        "displayLabel": true,
        "readonly": true
      },
      "IsSort": true,
      "IsIndex": false,
      "IsSystem": true,
      "IsUnique": false,
      "Created": "2026-10-30T00:02:47.0000000+00:00",
      "Modified": "0001-01-01T00:00:00.0000000+00:00"
    },
    {
      "FieldID": "-3",
      "FieldName": "ModifiedBy",
      "FieldType": "Bigint",
      "FieldIndex": 0,
      "ListID": "0",
      "Status": 2,
      "Category": 0,
      "DisplayName": "Modified By",
      "InternalName": "ModifiedBy",
      "Type": "identity-picker",
      "Rules": {
        "displayLabel": true,
        "readonly": true
      },
      "IsSort": true,
      "IsIndex": false,
      "IsSystem": true,
      "IsUnique": false,
      "Created": "2026-10-30T00:02:47.0000000+00:00",
      "Modified": "0001-01-01T00:00:00.0000000+00:00"
    },
    {
      "FieldID": "-4",
      "FieldName": "Created",
      "FieldType": "Datetime",
      "FieldIndex": 0,
      "ListID": "0",
      "Status": 2,
      "Category": 0,
      "DisplayName": "Created Time",
      "InternalName": "Created",
      "Type": "datepicker",
      "Rules": {
        "displayLabel": true,
        "readonly": true,
        "showtime": true,
        "dateformat": "0"
      },
      "IsSort": true,
      "IsIndex": false,
      "IsSystem": true,
      "IsUnique": false,
      "Created": "2026-10-30T00:02:47.0000000+00:00",
      "Modified": "0001-01-01T00:00:00.0000000+00:00"
    },
    {
      "FieldID": "-5",
      "FieldName": "Modified",
      "FieldType": "Datetime",
      "FieldIndex": 0,
      "ListID": "0",
      "Status": 2,
      "Category": 0,
      "DisplayName": "Modified Time",
      "InternalName": "Modified",
      "Type": "datepicker",
      "Rules": {
        "displayLabel": true,
        "readonly": true,
        "showtime": true,
        "dateformat": "0"
      },
      "IsSort": true,
      "IsIndex": false,
      "IsSystem": true,
      "IsUnique": false,
      "Created": "2026-10-30T00:02:47.0000000+00:00",
      "Modified": "0001-01-01T00:00:00.0000000+00:00"
    }
  ]
};
var list_workflow_native_codec_generated_default = facts;

// dist/contracts/list-workflow-native-submit.generated.js
var policy = {
  "formatVersion": "T15-NativeSubmit-1.0",
  "capturedAt": "2026-11-09",
  "prohibitedResourceRootKeys": [
    "listInfo",
    "listFields"
  ],
  "source": {
    "kind": "DirectUserClarification",
    "questionRef": "call_hiv7iulgmwLv2iI94FvZYANb",
    "statement": "listInfo, listFields不应该在提交的请求里."
  },
  "readContext": "Validate and retain in local hostReads; omit from native submission definition",
  "updateProjection": "Preserve original baseline; strip only these read-context keys and recompress when present; otherwise preserve original DefResource bytes",
  "originalSaveOutcome": "Unknown; clarification alone does not confirm NoWrite"
};
var list_workflow_native_submit_generated_default = policy;

// dist/contracts/native-bundle.generated.js
var pins7 = {
  "adapterBinding": "codex-native-list-workflow-bundle-v1",
  "capturedAt": "2026-11-06",
  "contractHash": "a0305590189bf052c39fd4ccc0036b76229a6ecc1059bc978bd6eebadd162c12",
  "createOperation": {
    "DefinitionMember": "WorkflowBundle",
    "InputSchema": {
      "properties": {
        "applicationId": {
          "type": "string"
        },
        "input": {
          "properties": {
            "Definition": {
              "description": "Complete target object. Supply exactly one matching member: Layout, Notification, WorkflowBundle or PublicForm. Omit on Delete. WorkflowBundle requires the complete Triggers array, including [] to clear triggers. Publishing is separate.",
              "properties": {
                "Layout": {
                  "properties": {
                    "Ext1": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Ext2": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Ext3": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "IsDefault": {
                      "type": "boolean"
                    },
                    "IsItemPerm": {
                      "type": "boolean"
                    },
                    "LayoutID": {
                      "description": "ID generated using the Snowflake algorithm.",
                      "format": "int64",
                      "type": "string"
                    },
                    "LayoutInResources": {
                      "items": {
                        "properties": {
                          "ID": {
                            "description": "ID generated using the Snowflake algorithm.",
                            "format": "int64",
                            "type": "string"
                          },
                          "RefId": {
                            "format": "int64",
                            "type": "string"
                          },
                          "Resource": {
                            "type": [
                              "string",
                              "null"
                            ]
                          }
                        },
                        "type": "object"
                      },
                      "type": [
                        "array",
                        "null"
                      ]
                    },
                    "LayoutView": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "ListID": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Perms": {
                      "items": {
                        "properties": {
                          "Perm": {
                            "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.",
                            "type": "integer"
                          },
                          "PermObjID": {
                            "description": "ID of the permission subject identified by PermType.",
                            "format": "int64",
                            "type": "string"
                          },
                          "PermType": {
                            "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.",
                            "type": "integer"
                          }
                        },
                        "type": "object"
                      },
                      "type": [
                        "array",
                        "null"
                      ]
                    },
                    "Title": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Type": {
                      "type": "integer"
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                },
                "Notification": {
                  "properties": {
                    "CategoryID": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Content": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "From": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "ID": {
                      "description": "ID generated using the Snowflake algorithm.",
                      "format": "int64",
                      "type": "string"
                    },
                    "ListID": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Receiver": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Rules": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "SendType": {
                      "type": "integer"
                    },
                    "Status": {
                      "type": "integer"
                    },
                    "Subject": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Title": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Type": {
                      "type": "integer"
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                },
                "PublicForm": {
                  "properties": {
                    "Code": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Desc": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Ext": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "ID": {
                      "description": "ID generated using the Snowflake algorithm.",
                      "format": "int64",
                      "type": "string"
                    },
                    "ListID": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Name": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "RefId": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Resource": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Status": {
                      "type": "integer"
                    },
                    "Type": {
                      "type": "integer"
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                },
                "WorkflowBundle": {
                  "properties": {
                    "Mapping": {
                      "properties": {
                        "DefKey": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext1": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext2": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext3": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "FieldName": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "ID": {
                          "description": "ID generated using the Snowflake algorithm.",
                          "format": "int64",
                          "type": "string"
                        },
                        "ListID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Method": {
                          "type": "integer"
                        },
                        "Setting": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Title": {
                          "type": [
                            "string",
                            "null"
                          ]
                        }
                      },
                      "type": [
                        "object",
                        "null"
                      ]
                    },
                    "Triggers": {
                      "items": {
                        "properties": {
                          "CategoryID": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Content": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "From": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "ID": {
                            "description": "ID generated using the Snowflake algorithm.",
                            "format": "int64",
                            "type": "string"
                          },
                          "ListID": {
                            "format": "int64",
                            "type": "string"
                          },
                          "Receiver": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Rules": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "SendType": {
                            "type": "integer"
                          },
                          "Status": {
                            "type": "integer"
                          },
                          "Subject": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Title": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Type": {
                            "type": "integer"
                          }
                        },
                        "type": "object"
                      },
                      "type": [
                        "array",
                        "null"
                      ]
                    },
                    "Workflow": {
                      "properties": {
                        "AppID": {
                          "type": "integer"
                        },
                        "Category": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "DefResource": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "DefResourceID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Deployed": {
                          "type": "boolean"
                        },
                        "DeployedDefID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Description": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "IsItemPerm": {
                          "type": "boolean"
                        },
                        "Key": {
                          "description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.",
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "ListID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Name": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "NoRule": {
                          "properties": {
                            "AutoIncrement": {
                              "type": "integer"
                            },
                            "CustomLength": {
                              "type": "integer"
                            },
                            "Prefix": {
                              "type": [
                                "string",
                                "null"
                              ]
                            },
                            "StartIndex": {
                              "type": "integer"
                            }
                          },
                          "type": [
                            "object",
                            "null"
                          ]
                        },
                        "Perms": {
                          "items": {
                            "properties": {
                              "Perm": {
                                "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.",
                                "type": "integer"
                              },
                              "PermObjID": {
                                "description": "ID of the permission subject identified by PermType.",
                                "format": "int64",
                                "type": "string"
                              },
                              "PermType": {
                                "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.",
                                "type": "integer"
                              }
                            },
                            "type": "object"
                          },
                          "type": [
                            "array",
                            "null"
                          ]
                        },
                        "ProcModelID": {
                          "description": "ID generated using the Snowflake algorithm.",
                          "format": "int64",
                          "type": "string"
                        },
                        "Settings": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Status": {
                          "type": "integer"
                        },
                        "WorkflowType": {
                          "description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.",
                          "type": "integer"
                        }
                      },
                      "type": [
                        "object",
                        "null"
                      ]
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                }
              },
              "type": [
                "object",
                "null"
              ]
            },
            "DeleteIds": {
              "description": "Delete only: explicit nonempty array of unique numeric-string IDs. Unmentioned objects are retained.",
              "items": {
                "type": "string"
              },
              "type": [
                "array",
                "null"
              ]
            },
            "Mode": {
              "enum": [
                "Create",
                "Update",
                "Delete"
              ],
              "type": "string"
            },
            "ObjectId": {
              "description": "Required for Create/Update. ID must match the definition. Omit on Delete.",
              "type": [
                "string",
                "null"
              ]
            }
          },
          "required": [
            "Mode"
          ],
          "type": "object"
        },
        "kind": {
          "enum": [
            "View",
            "Form",
            "Notification",
            "WorkflowBundle",
            "PublicForm"
          ],
          "type": "string"
        },
        "listId": {
          "type": "string"
        }
      },
      "required": [
        "applicationId",
        "listId",
        "kind",
        "input"
      ],
      "type": "object"
    },
    "Mode": "Create",
    "Rules": "input.Definition.WorkflowBundle requires matching Workflow and Mapping plus a complete Triggers array ([] clears). ObjectId is Mapping.ID; Workflow.ListID and Mapping.ListID match listId; Workflow.Key equals Mapping.DefKey. Trigger.CategoryID is the mapping ID. Saves atomically; publishing is separate. Delete removes mapping, workflow and triggers. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract.",
    "Target": "WorkflowBundle",
    "ToolName": "appbuilder_list_object_write"
  },
  "endpoint": "disabled:test-endpoint",
  "fieldBindingHash": "dcc9f757aa44b42205999d8c685eef06e4ac15434fff05d6158040385a0a6d1a",
  "formatVersion": "1.0",
  "release": {
    "formatVersion": "1.0",
    "manifestSha256": "96a6b212a470d6b7138cd581e8d398e603b8f2b3a561ba0db6fa43ddc23f5701",
    "packageSha256": "1154f38d6db8edd8d372c5a15bf1d5730ea8dca749a29e570a72c071d66476e5",
    "protocolVersion": "1.0",
    "resourceVersion": "historical-562f399d18b4afc33de21c5c06d43d4259a8610d5618a0540bbde5110bc7a43d",
    "sdkVersion": "0.1.0",
    "sourceRevision": "c3c74c42b79ee320ca25d8d7b79059793b23fbb3"
  },
  "resourceHashes": {
    "samples/datalist/listflowmapping/new-item.json": "645be6ddb768c3fdce6402cf417190413f6378042a6e53c0041aa9a4ce35c9d4",
    "samples/datalist/notification/workflow-date-field.json": "3a2ad15249d4f1cdf563ea4f00edf39337639542d6e6072af9bb4f1d2239513e",
    "samples/datalist/notification/workflow-item-added.json": "4e5ad585132449bbf4b05a123869a76862d0f25926385f46d70ed5bef12abf56",
    "samples/datalist/notification/workflow-item-changed.json": "abbc48abccd5575fec184630840755263c747f97ce79ebdd6aa69461fc41c234",
    "samples/workflow/node/EndNoneEvent/without-email.json": "3e2d70df51532e295ff71f06d5ce38310d2bbb7d671f520a8c38f97abcd0d41d",
    "samples/workflow/node/SequenceFlow/default.json": "5e4bae8f4029e92fc00bfdcb13059860101b3bdee09c8ea37c805e9775b4d34d",
    "samples/workflow/node/StartNoneEvent/default.json": "7bb310b5a9f9218f63a99bc08cab8bb5a63a5368c0648df81b87d8af4318a179",
    "schemas/datalist/listflowmapping/schema.json": "e6db73698c1a30ee1b2d8ca1d99658c373ad8d0e08934dee6a320ce1591bffea",
    "schemas/datalist/notification/schema.json": "dd200955e11c0d24b9c6987d7b6c2c62e6eb73456eb58a38e3bd71a049e1c42f",
    "schemas/workflow/node/EndNoneEvent/schema.json": "5de495f60757a1e03b8cfed33f8db9de3626c43ec7ed4c919e6e99fb5a06d16d",
    "schemas/workflow/node/SequenceFlow/schema.json": "410123f6dc11d8ae860200d7b307793881c576b8830ead64c5f12879c97cfeba",
    "schemas/workflow/node/StartNoneEvent/schema.json": "9ac5ff46b9a2377d3c7ad86bd4a6026d9bb3a5d2766a8dd161aba63fe08fa8a7",
    "schemas/workflow/variables/schema.json": "ccea5f4ee60955f693b00b9a543bfc478e9dbc1bc1277ce83e34b0337978cf7e"
  },
  "saveSemantics": {
    "atomicBundle": "confirmed by actual contract",
    "completeTriggers": "replacement; omitted prior triggers removed",
    "compressedDefinitionAndOwnership": "unconfirmed",
    "draftOnlySave": "unconfirmed",
    "mappingDescription": "domain property absent from native input",
    "publishing": "separate",
    "triggerStatus": "product requires 1 enabled",
    "workflowIdentityReceipt": "not explicitly specified in Bundle Receipt"
  },
  "tools": {
    "mcp__yeeflow_mcp__appbuilder_component_publish": {
      "declaration": 'Publishes the current saved Workflow, DataReport, AIAgent, Copilot or CustomService in an application after administration/ownership checks. Workflow subtype is read from storage; types 1/2/3 are supported. Inspect Status: Published confirms definition publication; Failed is a known failure; Unknown requires state reconciliation before retrying. Publishing does not run workflows, refresh report data or deploy a Copilot to another app. CopilotDeployment publishing is not supported here.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_publish(args: { applicationId: string; kind: "Workflow" | "DataReport" | "AIAgent" | "Copilot" | "CustomService"; resourceId: string; }): Promise<CallToolResult<{ Code?: string | null; Message?: string | null; ResourceId: string | null; Status: "Published" | "Failed" | "Unknown"; }>>; };\n```',
      "declarationHash": "e552953cf80a49010231a628bdf984800240d56da0d1705ba8d5fe4f845dcd26"
    },
    "mcp__yeeflow_mcp__appbuilder_list_contract": {
      "declaration": 'Returns the actual write-tool input schema and target/mode rules for List, Fields, View, Form, Notification, WorkflowBundle, PublicForm or SampleRecords. Available before objects exist. IDs are positive numeric strings; use utils_generate_ids for new IDs. List supports Create/Update only; SampleRecords supports Create only.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_contract(args: { mode: "Create" | "Update" | "Delete"; target: "List" | "Fields" | "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm" | "SampleRecords"; }): Promise<CallToolResult<{ DefinitionMember: string | null; InputSchema: unknown; Mode: "Create" | "Update" | "Delete"; Rules: string | null; Target: "List" | "Fields" | "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm" | "SampleRecords"; ToolName: string | null; }>>; };\n```',
      "declarationHash": "8c7f56f19919d8d68b1bb26c1dbb07e4e5ef2e6395ab9a8eb098f593337a81f8"
    },
    "mcp__yeeflow_mcp__appbuilder_list_object_get": {
      "declaration": 'Reads one complete child object by kind and ID. WorkflowBundle objectId is its mapping ID and includes Workflow, Mapping and all Triggers.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_object_get(args: { applicationId: string; kind: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; listId: string; objectId: string; }): Promise<CallToolResult<{ Data?: { Layout?: {\n  Ext1?: string | null;\n  Ext2?: string | null;\n  Ext3?: string | null;\n  IsDefault?: boolean;\n  IsItemPerm?: boolean;\n  // ID generated using the Snowflake algorithm.\n  LayoutID?: string;\n  LayoutInResources?: Array<{\n  // ID generated using the Snowflake algorithm.\n  ID?: string;\n  RefId?: string;\n  Resource?: string | null;\n}> | null;\n  LayoutView?: string | null;\n  ListID?: string;\n  Perms?: Array<{\n  // Permission flags: 1 = Read, 2 = Write, 4 = Manage.\n  Perm?: number;\n  // ID of the permission subject identified by PermType.\n  PermObjID?: string;\n  // Permission subject type: 1 = User, 2 = Organization, 3 = Group.\n  PermType?: number;\n}> | null;\n  Title?: string | null;\n  Type?: number;\n} | null; Notification?: {\n  CategoryID?: string | null;\n  Content?: string | null;\n  From?: string | null;\n  // ID generated using the Snowflake algorithm.\n  ID?: string;\n  ListID?: string;\n  Receiver?: string | null;\n  Rules?: string | null;\n  SendType?: number;\n  Status?: number;\n  Subject?: string | null;\n  Title?: string | null;\n  Type?: number;\n} | null; PublicForm?: {\n  Code?: string | null;\n  Desc?: string | null;\n  Ext?: string | null;\n  // ID generated using the Snowflake algorithm.\n  ID?: string;\n  ListID?: string;\n  Name?: string | null;\n  RefId?: string;\n  Resource?: string | null;\n  Status?: number;\n  Type?: number;\n} | null; WorkflowBundle?: { Mapping?: {\n  DefKey?: string | null;\n  Ext1?: string | null;\n  Ext2?: string | null;\n  Ext3?: string | null;\n  FieldName?: string | null;\n  // ID generated using the Snowflake algorithm.\n  ID?: string;\n  ListID?: string;\n  Method?: number;\n  Setting?: string | null;\n  Title?: string | null;\n} | null; Triggers?: Array<{\n  CategoryID?: string | null;\n  Content?: string | null;\n  From?: string | null;\n  // ID generated using the Snowflake algorithm.\n  ID?: string;\n  ListID?: string;\n  Receiver?: string | null;\n  Rules?: string | null;\n  SendType?: number;\n  Status?: number;\n  Subject?: string | null;\n  Title?: string | null;\n  Type?: number;\n}> | null; Workflow?: {\n  AppID?: number;\n  Category?: string | null;\n  DefResource?: string | null;\n  DefResourceID?: string;\n  Deployed?: boolean;\n  DeployedDefID?: string;\n  Description?: string | null;\n  Ext?: string | null;\n  IsItemPerm?: boolean;\n  // Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.\n  Key?: string | null;\n  ListID?: string;\n  Name?: string | null;\n  NoRule?: { AutoIncrement?: number; CustomLength?: number; Prefix?: string | null; StartIndex?: number; } | null;\n  Perms?: Array<{\n  // Permission flags: 1 = Read, 2 = Write, 4 = Manage.\n  Perm?: number;\n  // ID of the permission subject identified by PermType.\n  PermObjID?: string;\n  // Permission subject type: 1 = User, 2 = Organization, 3 = Group.\n  PermType?: number;\n}> | null;\n  // ID generated using the Snowflake algorithm.\n  ProcModelID?: string;\n  Settings?: string | null;\n  Status?: number;\n  // Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.\n  WorkflowType?: number;\n} | null; } | null; } | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "0ae590a69d012f881cddbfca52c9b70974f9015c09256d5471f6cec891779ef0"
    },
    "mcp__yeeflow_mcp__appbuilder_list_object_write": {
      "declaration": 'Creates, updates or explicitly deletes child objects. Data Lists and Document Libraries use their supported kinds; bound Portal user lists support only View/Form. Reports are read-only on this surface. Call appbuilder_list_contract for the target kind/mode first. Update replaces the complete target object: read it first and preserve unedited properties. Other objects remain unchanged except that setting a default View retires the previous default. WorkflowBundle commits Workflow, Mapping and the complete Triggers array atomically; omitted prior triggers are removed. Publishing is separate. DeleteIds explicitly selects objects; deleting a WorkflowBundle also removes its workflow and triggers.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_object_write(args: { applicationId: string; input: { Definition?: { Layout?: { Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; IsDefault?: boolean; IsItemPerm?: boolean; LayoutID?: string; LayoutInResources?: Array<{ ID?: string; RefId?: string; Resource?: string | null; }> | null; LayoutView?: string | null; ListID?: string; Perms?: Array<{ Perm?: number; PermObjID?: string; PermType?: number; }> | null; Title?: string | null; Type?: number; } | null; Notification?: { CategoryID?: string | null; Content?: string | null; From?: string | null; ID?: string; ListID?: string; Receiver?: string | null; Rules?: string | null; SendType?: number; Status?: number; Subject?: string | null; Title?: string | null; Type?: number; } | null; PublicForm?: { Code?: string | null; Desc?: string | null; Ext?: string | null; ID?: string; ListID?: string; Name?: string | null; RefId?: string; Resource?: string | null; Status?: number; Type?: number; } | null; WorkflowBundle?: { Mapping?: { DefKey?: string | null; Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; FieldName?: string | null; ID?: string; ListID?: string; Method?: number; Setting?: string | null; Title?: string | null; } | null; Triggers?: Array<{ CategoryID?: string | null; Content?: string | null; From?: string | null; ID?: string; ListID?: string; Receiver?: string | null; Rules?: string | null; SendType?: number; Status?: number; Subject?: string | null; Title?: string | null; Type?: number; }> | null; Workflow?: { AppID?: number; Category?: string | null; DefResource?: string | null; DefResourceID?: string; Deployed?: boolean; DeployedDefID?: string; Description?: string | null; Ext?: string | null; IsItemPerm?: boolean; Key?: string | null; ListID?: string; Name?: string | null; NoRule?: { AutoIncrement?: number; CustomLength?: number; Prefix?: string | null; StartIndex?: number; } | null; Perms?: Array<{ Perm?: number; PermObjID?: string; PermType?: number; }> | null; ProcModelID?: string; Settings?: string | null; Status?: number; WorkflowType?: number; } | null; } | null; } | null; DeleteIds?: Array<string> | null; Mode: "Create" | "Update" | "Delete"; ObjectId?: string | null; }; kind: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; listId: string; }): Promise<CallToolResult<{\n  Data?: boolean;\n  Message?: string | null;\n  // Only populated after a successful save and identity/existence read-back. Does not assert full definition equivalence.\n  Receipt?: { Deleted: boolean; DeletedIds?: Array<string> | null; Kind: string | null; ListId: string | null; ObjectIds: Array<string> | null; } | null;\n  Status?: number;\n  TotalCount?: number | null;\n}>>; };\n```',
      "declarationHash": "45bc5969754df0a3d9c4fedac111d3a69e0d8db0ff8878757c7c3d622ec2bbf5"
    },
    "mcp__yeeflow_mcp__appbuilder_list_objects_list": {
      "declaration": 'Returns child View, Form, Notification, WorkflowBundle and PublicForm summaries without definition bodies. Use appbuilder_list_object_get to read a target before editing.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_objects_list(args: { applicationId: string; listId: string; }): Promise<CallToolResult<{ Data?: { Items?: Array<{ IsDefault?: boolean; Kind?: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; MappingID?: string | null; ObjectID?: string; Title?: string | null; Type?: number; Url?: string | null; WorkflowID?: string | null; WorkflowKey?: string | null; }> | null; } | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
      "declarationHash": "9e8516d22473d879a40c936c9033c53c20ac13f86ab0c44aa2b0a46a2875920f"
    },
    "mcp__yeeflow_mcp__appbuilder_workflow_key_check": {
      "declaration": "Checks tenant-wide Workflow key existence after authorizing the requested application. Exists=true means the key is already used, including another application; foreign object details are not returned. Lookup errors never imply availability. This check does not reserve the key or eliminate concurrent save conflicts.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_workflow_key_check(args: { applicationId: string; key: string; }): Promise<CallToolResult<{\n  // Tenant-level conflict check; no foreign application details are returned. A lookup failure never means available.\n  Exists: boolean;\n  Key: string | null;\n}>>; };\n```",
      "declarationHash": "4e5b55c98b1c474a30a4e43e44661593966c389976a7ece25dd38ec832c5e4b6"
    }
  },
  "updateOperation": {
    "DefinitionMember": "WorkflowBundle",
    "InputSchema": {
      "properties": {
        "applicationId": {
          "type": "string"
        },
        "input": {
          "properties": {
            "Definition": {
              "description": "Complete target object. Supply exactly one matching member: Layout, Notification, WorkflowBundle or PublicForm. Omit on Delete. WorkflowBundle requires the complete Triggers array, including [] to clear triggers. Publishing is separate.",
              "properties": {
                "Layout": {
                  "properties": {
                    "Ext1": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Ext2": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Ext3": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "IsDefault": {
                      "type": "boolean"
                    },
                    "IsItemPerm": {
                      "type": "boolean"
                    },
                    "LayoutID": {
                      "description": "ID generated using the Snowflake algorithm.",
                      "format": "int64",
                      "type": "string"
                    },
                    "LayoutInResources": {
                      "items": {
                        "properties": {
                          "ID": {
                            "description": "ID generated using the Snowflake algorithm.",
                            "format": "int64",
                            "type": "string"
                          },
                          "RefId": {
                            "format": "int64",
                            "type": "string"
                          },
                          "Resource": {
                            "type": [
                              "string",
                              "null"
                            ]
                          }
                        },
                        "type": "object"
                      },
                      "type": [
                        "array",
                        "null"
                      ]
                    },
                    "LayoutView": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "ListID": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Perms": {
                      "items": {
                        "properties": {
                          "Perm": {
                            "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.",
                            "type": "integer"
                          },
                          "PermObjID": {
                            "description": "ID of the permission subject identified by PermType.",
                            "format": "int64",
                            "type": "string"
                          },
                          "PermType": {
                            "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.",
                            "type": "integer"
                          }
                        },
                        "type": "object"
                      },
                      "type": [
                        "array",
                        "null"
                      ]
                    },
                    "Title": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Type": {
                      "type": "integer"
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                },
                "Notification": {
                  "properties": {
                    "CategoryID": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Content": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "From": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "ID": {
                      "description": "ID generated using the Snowflake algorithm.",
                      "format": "int64",
                      "type": "string"
                    },
                    "ListID": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Receiver": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Rules": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "SendType": {
                      "type": "integer"
                    },
                    "Status": {
                      "type": "integer"
                    },
                    "Subject": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Title": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Type": {
                      "type": "integer"
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                },
                "PublicForm": {
                  "properties": {
                    "Code": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Desc": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Ext": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "ID": {
                      "description": "ID generated using the Snowflake algorithm.",
                      "format": "int64",
                      "type": "string"
                    },
                    "ListID": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Name": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "RefId": {
                      "format": "int64",
                      "type": "string"
                    },
                    "Resource": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "Status": {
                      "type": "integer"
                    },
                    "Type": {
                      "type": "integer"
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                },
                "WorkflowBundle": {
                  "properties": {
                    "Mapping": {
                      "properties": {
                        "DefKey": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext1": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext2": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext3": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "FieldName": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "ID": {
                          "description": "ID generated using the Snowflake algorithm.",
                          "format": "int64",
                          "type": "string"
                        },
                        "ListID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Method": {
                          "type": "integer"
                        },
                        "Setting": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Title": {
                          "type": [
                            "string",
                            "null"
                          ]
                        }
                      },
                      "type": [
                        "object",
                        "null"
                      ]
                    },
                    "Triggers": {
                      "items": {
                        "properties": {
                          "CategoryID": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Content": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "From": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "ID": {
                            "description": "ID generated using the Snowflake algorithm.",
                            "format": "int64",
                            "type": "string"
                          },
                          "ListID": {
                            "format": "int64",
                            "type": "string"
                          },
                          "Receiver": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Rules": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "SendType": {
                            "type": "integer"
                          },
                          "Status": {
                            "type": "integer"
                          },
                          "Subject": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Title": {
                            "type": [
                              "string",
                              "null"
                            ]
                          },
                          "Type": {
                            "type": "integer"
                          }
                        },
                        "type": "object"
                      },
                      "type": [
                        "array",
                        "null"
                      ]
                    },
                    "Workflow": {
                      "properties": {
                        "AppID": {
                          "type": "integer"
                        },
                        "Category": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "DefResource": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "DefResourceID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Deployed": {
                          "type": "boolean"
                        },
                        "DeployedDefID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Description": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Ext": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "IsItemPerm": {
                          "type": "boolean"
                        },
                        "Key": {
                          "description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}.",
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "ListID": {
                          "format": "int64",
                          "type": "string"
                        },
                        "Name": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "NoRule": {
                          "properties": {
                            "AutoIncrement": {
                              "type": "integer"
                            },
                            "CustomLength": {
                              "type": "integer"
                            },
                            "Prefix": {
                              "type": [
                                "string",
                                "null"
                              ]
                            },
                            "StartIndex": {
                              "type": "integer"
                            }
                          },
                          "type": [
                            "object",
                            "null"
                          ]
                        },
                        "Perms": {
                          "items": {
                            "properties": {
                              "Perm": {
                                "description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage.",
                                "type": "integer"
                              },
                              "PermObjID": {
                                "description": "ID of the permission subject identified by PermType.",
                                "format": "int64",
                                "type": "string"
                              },
                              "PermType": {
                                "description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group.",
                                "type": "integer"
                              }
                            },
                            "type": "object"
                          },
                          "type": [
                            "array",
                            "null"
                          ]
                        },
                        "ProcModelID": {
                          "description": "ID generated using the Snowflake algorithm.",
                          "format": "int64",
                          "type": "string"
                        },
                        "Settings": {
                          "type": [
                            "string",
                            "null"
                          ]
                        },
                        "Status": {
                          "type": "integer"
                        },
                        "WorkflowType": {
                          "description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow.",
                          "type": "integer"
                        }
                      },
                      "type": [
                        "object",
                        "null"
                      ]
                    }
                  },
                  "type": [
                    "object",
                    "null"
                  ]
                }
              },
              "type": [
                "object",
                "null"
              ]
            },
            "DeleteIds": {
              "description": "Delete only: explicit nonempty array of unique numeric-string IDs. Unmentioned objects are retained.",
              "items": {
                "type": "string"
              },
              "type": [
                "array",
                "null"
              ]
            },
            "Mode": {
              "enum": [
                "Create",
                "Update",
                "Delete"
              ],
              "type": "string"
            },
            "ObjectId": {
              "description": "Required for Create/Update. ID must match the definition. Omit on Delete.",
              "type": [
                "string",
                "null"
              ]
            }
          },
          "required": [
            "Mode"
          ],
          "type": "object"
        },
        "kind": {
          "enum": [
            "View",
            "Form",
            "Notification",
            "WorkflowBundle",
            "PublicForm"
          ],
          "type": "string"
        },
        "listId": {
          "type": "string"
        }
      },
      "required": [
        "applicationId",
        "listId",
        "kind",
        "input"
      ],
      "type": "object"
    },
    "Mode": "Update",
    "Rules": "input.Definition.WorkflowBundle requires matching Workflow and Mapping plus a complete Triggers array ([] clears). ObjectId is Mapping.ID; Workflow.ListID and Mapping.ListID match listId; Workflow.Key equals Mapping.DefKey. Trigger.CategoryID is the mapping ID. Saves atomically; publishing is separate. Delete removes mapping, workflow and triggers. Mode=Update; target must exist. Read before editing and preserve all unedited target properties. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract.",
    "Target": "WorkflowBundle",
    "ToolName": "appbuilder_list_object_write"
  }
};
var native_bundle_generated_default = pins7;
export { list_workflow_native_codec_generated_default, native_bundle_generated_default, list_workflow_native_submit_generated_default, list_workflow_store_policies_generated_default, DASHBOARD_EXECUTION_BINDING, dashboardSaveToolHash, DATA_REPORT_EXECUTION_BINDING, dataReportSaveToolHash, WORKFLOW_EXECUTION_BINDING, WORKFLOW_NATIVE_SAVE_BINDING, workflowSaveToolHash, dashboardExecutionBinding, dashboardExecutionArguments, dataReportExecutionBinding, dataReportExecutionArguments, workflowExecutionBinding, workflowExecutionArguments, isNativeWorkflowExecutionInput, validateNativeWorkflowResult, validateWorkflowSaveResponse, validateWorkflowResult, validateDashboardResult, validateDataReportResult, isWorkflowStoreBinding, validateWorkflowSimulationObservation, validateDataReportSimulationResponse, validateDashboardSimulationResponse, assertWorkflowExecutionAuthority, isLocalWorkflowBinding, parseStandaloneWorkflowFlowHtml, decodeStandaloneWorkflowHtml, native_workflow_generated_default, hasOwnedWorkflowNodeRunValidation, prepareNativeApprovalCreate, workflowNodeRunValidation, workflowPrincipalFromCurrentUser, readNativeApprovalBaseline, editApprovalVariables, finalizeStandaloneWorkflowNodes, captureWorkflowNodeContext, workflowNodeContextSnapshot, encodeApprovalDraftEdit, validateNativeApprovalDefinition, workflowNodeFinalizedContext, prepareNativeApprovalRename, workflowNativeFactsHash, workflowPrincipalFromReads, validateStandaloneWorkflowListMappings, assertWorkflowNodeContextDefinition, assertWorkflowNodeContextResourceSource, restoreWorkflowNodeContext, prepareNativeDataReportUpdate, prepareNativeDashboardUpdate, workflowSaveContractHash, issueWorkflowExecutionAuthority, workflowNativeSaveResponse, workflowSimulationResponse, approvalWorkflowInitialViewport, dataReportNativeFactsHash, dataReportSimulationResponse, dashboardNativeFactsHash2, dashboardSimulationResponse, validatedWorkflowNodeMaterials, ownedWorkflowNodeHosts, withWorkflowDraftEditAuthority, encodeValidatedDashboardCreate, encodeDashboardUpdate, encodeDataReportUpdate, evaluateStandaloneWorkflowExpression, compressApprovalWorkflowDefinition, decompressApprovalWorkflowDefinition, rebuildPreservedFinalizedApprovalCreate, appendWorkflowListFields, rebuildPreservedWorkflowExecutionArguments, isWorkflowDraftEdit, requiresWorkflowExecutionAuthority };
