import "./chunk-3DYTH6TW-part13.js";
import { requireValue, object, exact, text, readJsonPointer, parseMcpBody, canonicalJson, assertJson, deepFreeze, objectPlanId, int64, decodeAppBaseline, validateAppBaseline, candidate, checkedAppExecutionInput, logicalTool, registeredTool, isMcpPermissionDenied, submittedAppIds, normalizedScopes, scopeAllows, isScheduledWorkflowExecutionInput, scheduledDraftContractHash, prepareScheduledWorkflow } from "./chunk-3DYTH6TW-part0.js";
import { resolve7, join11, relative2, sep2, isAbsolute3, creationExecution, driveCreationPlan, ScheduledWorkflowPublicationStore, NativeDataReportAdapter, NativeDashboardAdapter, captureDashboardCatalogEntry, dashboardPageResources, dashboardScopes, NativeAgentAdapter, NativeCopilotAdapter, captureAkAgentCatalogEntry, akAgentResources, akAgentScopes } from "./chunk-3DYTH6TW-part13.js";
import { assertCliRelease, cliObjectPlanPublication, verifyCliPreparationResources, APP_EXECUTION_BINDING, appToolHash, appExecutionArguments, createCatalogSnapshot, restoreCatalogSnapshot, LIST_WORKFLOW_EXECUTION_BINDING, listWorkflowSaveToolHash, listWorkflowExecutionFactsHash, rebuildListWorkflowExecution, listWorkflowExecutionArguments, listWorkflowSaveResponse, captureAppPluginPublication } from "./chunk-3DYTH6TW-part4.js";
import { basicListPlanHash, basicListRootStep, ListCoordinator, readStandaloneApprovalWorkflowResources, readCompleteWorkflowResources } from "./chunk-3DYTH6TW-part9.js";
import { checkIdentity, checkDefinition, errorCode, same23, readDefinitionChecks, completeNewFormRequiredFlags, readPrivate, createPrivateFile, privateDirectory, planDefinitionEvidence, currentAttempt, plannedDefinition, confirmedSubmission, connectionOf, asJson2, fixRequest, interruptedSubmission, workflowLifecycleSummary } from "./chunk-3DYTH6TW-part7.js";
import { LocalStepStore } from "./chunk-3DYTH6TW-part8.js";
import { publishedListCreatePreflight, listFieldLookupReads, listCreateContinuation, standardListRootSnapshots, NativeAppAdapter, appWorkspace } from "./chunk-3DYTH6TW-part12.js";
import { contentHash, validateResult, DASHBOARD_SAVE_BINDING, prepareDashboardSave, validateDashboardSaveParent, isNativeDashboardSaveInput, dashboardSaveResponse, akAgentObjectId, AKAGENT_SAVE_BINDINGS, akAgentSaveToolHash, akAgentExecutionBinding, AKAGENT_EXECUTION_BINDINGS, prepareAkAgentSave, akAgentNativeFactsHash, validateAkAgentSaveParent, anyAkAgentExecutionArguments, isNativeAkAgentSaveInput, akAgentSaveResponse, prepareNativeAkAgentUpdate, akAgentExecutionArguments, akAgentSimulationResponse } from "./chunk-3DYTH6TW-part1.js";
import { NativeWorkflowAdapter, listWorkflowBundleResources, NativeScheduledWorkflowAdapter, scheduledWorkflowScopes, scheduledWorkflowDraftResources } from "./chunk-3DYTH6TW-part11.js";
import { workflowSaveContractHash, workflowSaveToolHash, WORKFLOW_NATIVE_SAVE_BINDING, WORKFLOW_EXECUTION_BINDING, workflowNativeFactsHash, workflowNodeContextSnapshot, workflowExecutionArguments, issueWorkflowExecutionAuthority, workflowNodeFinalizedContext, workflowPrincipalFromReads, validateNativeApprovalDefinition, workflowNodeRunValidation, workflowNativeSaveResponse, workflowSimulationResponse, approvalWorkflowInitialViewport, dataReportSaveToolHash, dataReportExecutionBinding, DATA_REPORT_EXECUTION_BINDING, dataReportNativeFactsHash, dataReportExecutionArguments, dataReportSimulationResponse, dashboardSaveToolHash, dashboardExecutionBinding, DASHBOARD_EXECUTION_BINDING, dashboardNativeFactsHash2, dashboardExecutionArguments, dashboardSimulationResponse } from "./chunk-3DYTH6TW-part3.js";
import { scheduledWorkflowSaveToolHash, SCHEDULED_WORKFLOW_DRAFT_BINDING, SCHEDULED_WORKFLOW_CONSTRUCTION_BINDING, SCHEDULED_WORKFLOW_EXECUTION_BINDING, scheduledNativeContractHash, scheduledWorkflowExecutionArguments, scheduledConstructionFactsHash, isNativeScheduledDraftInput, prepareScheduledDraftCreate, prepareScheduledDraftRename, captureCatalogLock, validateScheduledDraftParent, scheduledDraftSaveResponse, DATA_REPORT_PARENT_BINDING, DATA_REPORT_DRAFT_BINDING, dataReportDraftResources, prepareDataReportDraft, validateDataReportDraftParent, isNativeDataReportDraftInput, dataReportDraftSaveResponse, dataReportScopes } from "./chunk-3DYTH6TW-part2.js";


// dist/runtime/cli-object-plan.js
var OBJECT_PLAN_COMMAND_INPUTS = {
  "plan create": ["design"],
  "plan show": ["planId", "planHash", "connectionIdentity"],
  "plan approve": ["planId", "planHash", "decision"],
  "plan execute": ["planId", "connectionIdentity", "ref", "responses", "availableHostTools"],
  "plan start": ["planId", "planHash"],
  "plan next": ["planId", "planHash"],
  "plan prepare": ["planId", "planHash", "revision", "attempt"],
  "plan prepare-list-next": ["planId", "planHash", "revision", "listChildReads"]
};
async function editPublicForm(input2, invoke) {
  const { identity: identity2, directory: directory2, snapshots, publicFormTarget, publicFormReads, publicFormUpdateInput, review } = input2;
  const summary = nonblank3(input2.editSummary, "editSummary");
  requireValue(review === void 0 || typeof review === "boolean", "InvalidPublicFormReview", "review");
  requireValue(object(publicFormReads, "publicFormReads").existing, "PublicFormBaselineUnavailable", "publicFormReads.existing");
  requireValue(Array.isArray(snapshots) && snapshots.length === 1, "SnapshotBindingMismatch", "snapshots");
  const update = exact(publicFormUpdateInput, ["definition", "changedPaths"], ["fieldSource"], "publicFormUpdateInput");
  requireValue(Array.isArray(update.changedPaths) && update.changedPaths.length > 0, "InvalidPublicFormChangedPaths", "changedPaths");
  const paths2 = update.changedPaths.map((path2) => text(path2, "changedPaths"));
  const definition = object(update.definition, "definition");
  const textPaths = ["/Name", "/Desc", "/Resource/attrs/pageInfo"];
  const direct2 = review !== true && update.fieldSource === void 0 && paths2.every((path2) => textPaths.includes(path2) && typeof readJsonPointer(definition, path2) === "string");
  const stepKey = "update-public-form";
  const title = direct2 ? "Update the existing Public Form" : "Review changes to the existing Public Form";
  const draft = await invoke("plan create", { design: {
    object: "Public form",
    operation: "update",
    title,
    markdown: [
      "# " + title,
      "",
      summary,
      "",
      "Requested definition paths",
      "",
      ...paths2.map((path2) => "- " + JSON.stringify(path2))
    ].join("\n"),
    requirements: [{ sourceText: summary, design: summary, inputPaths: ["/publicFormUpdateInput/changedPaths", ...paths2.filter((path2) => readJsonPointer(definition, path2) !== void 0).map((path2) => "/publicFormUpdateInput/definition" + path2)] }],
    execution: {
      actionId: "PublicForm/Save",
      command: "public-form prepare-update",
      input: {
        identity: identity2,
        ...directory2 === void 0 ? {} : { directory: directory2 },
        snapshots,
        stepKey,
        publicFormOperation: "update",
        publicFormReads,
        publicFormUpdateInput
      },
      initialize: { stepKey, objectKind: "PublicForm", operation: "Update", target: publicFormTarget, dependencyStepKeys: [] }
    }
  } });
  const planHash = draft.planHash;
  if (!direct2)
    return invoke("plan next", { planHash });
  if (draft.status === "Draft")
    await invoke("plan approve", { planHash, decision: "direct" });
  let progress = await invoke("plan start", { planHash });
  const next = progress.next;
  if (next?.command === "plan prepare") {
    await invoke(next.command, next.input);
    progress = await invoke("plan next", { planHash });
  }
  return progress;
}
function cliRunDirectory(projectRoot, directory2) {
  return resolve7(directory2 ?? join11(projectRoot, ".ai-builder/shared-builder/local"));
}
function nonblank3(value, path2) {
  const result = text(value, path2);
  requireValue(result.trim(), "IncompleteObjectPlan", path2);
  return result;
}
function inputValue(input2, pointer) {
  const path2 = text(pointer, "inputPath");
  const value = readJsonPointer(input2, path2);
  requireValue(value !== void 0, "UnmappedObjectPlanRequirement", path2);
  return value;
}
async function preparationFor(design, operation4, actions3, release, commandInputs, projectRoot) {
  if (design.execution === void 0)
    return;
  const execution = exact(design.execution, ["actionId", "command", "input"], ["initialize"], "execution");
  const command = text(execution.command, "execution.command");
  const action = actions3?.find((item) => item.id === execution.actionId && item.path.prepare.includes(command));
  requireValue(action && commandInputs[command] && release.hostActions?.some((item) => item.id === action.id && item.toolName === action.toolName && item.path.prepare.includes(command)), "ObjectPlanExecutionUnavailable", "execution.command");
  const input2 = { ...exact(execution.input, ["identity"], [...commandInputs[command].filter((key2) => !["identity", "revision", "attempt"].includes(key2)), "directory"], "execution.input") };
  assertCliRelease(release, command, input2);
  let identity2 = input2.identity;
  if (execution.initialize !== void 0 && identity2 && identity2.planHash === void 0) {
    identity2 = { ...identity2, planHash: input2.listPlan ? basicListPlanHash(input2.listPlan) : identity2.runId };
    input2.identity = identity2;
  }
  checkIdentity(identity2);
  const directory2 = cliRunDirectory(projectRoot, input2.directory === void 0 ? void 0 : text(input2.directory, "directory"));
  const location = relative2(join11(projectRoot, ".ai-builder"), directory2);
  requireValue(location && location !== ".." && !location.startsWith(".." + sep2) && !isAbsolute3(location), "StorePathEscape", "directory");
  let definitions;
  const initialize = execution.initialize !== void 0;
  if (initialize) {
    const step2 = command === "list prepare-create" && execution.initialize === "standard-list" ? basicListRootStep(input2.listPlan) : execution.initialize;
    checkDefinition(step2);
    requireValue(step2.dependencyStepKeys.length === 0 && !step2.identitySource, "ObjectPlanInitialStepRequired", "execution.initialize");
    definitions = [step2];
  } else {
    const store = await LocalStepStore.open({ directory: directory2, publication: release });
    const run = await store.loadRun(identity2.runId).catch((error2) => {
      if (errorCode(error2) !== "ENOENT")
        throw error2;
    });
    requireValue(run && same23(run.identity, identity2) && !run.cancelled, "ObjectPlanRunMismatch", "identity");
    definitions = run.steps.map((item) => item.definition);
  }
  const stepKey = command === "list prepare-create" ? "create-list" : text(input2.stepKey, "stepKey");
  if (command === "business-component prepare-definition") {
    const scope2 = exact(input2.scope, ["applicationId", "appId", "listSetId"], [], "execution.input.scope");
    const kind2 = text(input2.componentType, "execution.input.componentType");
    requireValue(action.id === kind2 + "/SaveScopedDefinition" && input2.operation === (operation4 === "create" ? "Create" : "Update"), "ObjectPlanOperationMismatch", stepKey);
    const anchor = definitions.find((item) => "applicationId" in item.target && item.target.applicationId === scope2.applicationId);
    requireValue(anchor, "BusinessComponentRunMismatch", "scope/applicationId");
    return {
      actionId: action.id,
      command,
      input: { ...input2, directory: directory2 },
      step: anchor,
      identity: identity2,
      toolName: action.toolName,
      ...initialize ? { initialize } : {}
    };
  }
  const step = definitions.find((item) => item.stepKey === stepKey);
  requireValue(step && step.operation.toLowerCase() === operation4, "ObjectPlanOperationMismatch", stepKey);
  if (command === "workflow mcp-prepare-draft-edit") {
    const edit = object(input2.workflowDraftEdit, "workflowDraftEdit");
    const scheduled = action.id === "ScheduledWorkflow/SaveDefinition";
    requireValue(step.objectKind === "Workflow" && "workflowType" in step.target && step.target.workflowType === (scheduled ? 3 : 2) && edit.kind === (scheduled ? "ScheduledDefinition" : "Approval") && same23(edit.target, step.target), "ObjectPlanOperationMismatch", stepKey);
  }
  if (command === "list write prepare" && operation4 === "update") {
    const preparation = object(input2.preparation, "preparation");
    const child3 = object(preparation.input, "input");
    const library = String(design.object).startsWith("Document Library");
    requireValue(same23(child3.target, step.target) && step.target.listType === (library ? 16 : 1) && child3.kind === (step.objectKind === "BasicList" ? "List" : step.objectKind), "ObjectPlanOperationMismatch", stepKey);
  }
  if (design.object === "Document Library view" && operation4 === "create") {
    requireValue(step.objectKind === "View" && step.target.listType === 16, "ObjectPlanOperationMismatch", stepKey);
  }
  if (command === "public-form prepare" || command === "public-form prepare-update") {
    requireValue(step.objectKind === "PublicForm" && input2.publicFormOperation === operation4, "ObjectPlanOperationMismatch", "publicFormOperation");
  }
  if (command === "document prepare") {
    const kind2 = step.objectKind === "DocumentLibrary" ? "" : "/" + step.objectKind;
    requireValue(action.id === `DocumentLibrary${kind2}/${step.operation}`, "ObjectPlanOperationMismatch", "execution.actionId");
  }
  if (command === "list prepare-child") {
    const kind2 = {
      "Fields/Create": "Fields",
      "Form/Create": "Form",
      "Form/Update": "Form",
      "FormDisplay/Update": "FormDisplay",
      "View/Update": "View",
      "Notification/Save": "Notification"
    }[action.id];
    requireValue(kind2 === step.objectKind, "ObjectPlanOperationMismatch", "execution.actionId");
  }
  if (command === "list write prepare" && step.objectKind === "Notification") {
    const preparation = object(input2.preparation, "preparation");
    if (step.operation === "Delete") {
      requireValue(action.id === "Notification/Delete" && preparation.kind === "NotificationDelete", "ObjectPlanOperationMismatch", "execution.actionId");
    } else {
      const child3 = object(preparation.input, "preparation.input");
      const patch = object(child3.patch, "preparation.input.patch");
      const expected = Object.hasOwn(patch, "Status") ? "Notification/SetStatus" : "Notification/UpdateDisabled";
      requireValue(action.id === expected && preparation.kind === "ChildDraft" && child3.kind === "Notification", "ObjectPlanOperationMismatch", "execution.actionId");
    }
  }
  let standardList;
  if (command === "list prepare-create" && input2.listDefaultTitles !== void 0) {
    const titles = exact(input2.listDefaultTitles, ["form", "view"], [], "listDefaultTitles");
    const formTitle = nonblank3(titles.form, "listDefaultTitles.form"), viewTitle = nonblank3(titles.view, "listDefaultTitles.view");
    const plan2 = input2.listPlan;
    requireValue(release.commands.includes("plan prepare-list-next") && !plan2.notificationId && basicListPlanHash(plan2) === identity2.planHash, "StandardListCreationOutsideScope", "listPlan");
    const reads = exact(input2.listCreateReads, ["contract", "components", "preflight"], [], "listCreateReads");
    const preflight = exact(reads.preflight, ["defaults", "contracts"], [], "preflight");
    requireValue(preflight.defaults === "create", "StandardListCreationOutsideScope", "listCreateReads.preflight.defaults");
    const steps = [
      { stepKey: "create-list", actionId: "BasicList/Create" },
      ...plan2.fields.length ? [{ stepKey: "fields", actionId: "Fields/Create" }] : [],
      { stepKey: "default-form", actionId: "Form/Create" },
      { stepKey: "default-view", actionId: "View/Create" },
      { stepKey: "display", actionId: "FormDisplay/Update" }
    ];
    for (const { actionId } of steps) {
      requireValue(release.hostActions?.some((entry) => entry.id === actionId), "ObjectPlanExecutionUnavailable", actionId);
    }
    const checked = await publishedListCreatePreflight(release, plan2, preflight.defaults, preflight.contracts);
    requireValue(checked.status === "Ready", checked.status === "Failed" ? checked.error.code : "ListCreatePreflightRequired", checked.status === "Failed" ? checked.error.operations.map((operation5) => "path" in operation5 ? operation5.path : operation5.id).join(", ") : "listCreateReads.preflight");
    const lookupSources = listFieldLookupReads(plan2).map((call) => call.arguments);
    standardList = {
      steps,
      fields: plan2.fields,
      ...lookupSources.length ? { lookupSources } : {},
      form: { title: formTitle, fields: checked.defaultFields.form },
      view: { title: viewTitle, columns: checked.defaultFields.view },
      displayModes: ["add", "edit", "view"]
    };
  }
  if (initialize && command === "list prepare-create") {
    const listPlan = input2.listPlan;
    requireValue(basicListPlanHash(listPlan) === identity2.planHash && same23(step, basicListRootStep(listPlan)), "ListPlanBindingMismatch", "execution.initialize");
    requireValue(execution.initialize !== "standard-list" || standardList, "StandardListCreationOutsideScope", "execution.initialize");
  }
  return { actionId: action.id, command, ...standardList ? { standardList } : {}, input: { ...input2, directory: directory2 }, step, identity: identity2, toolName: action.toolName, ...initialize ? { initialize } : {} };
}
function completeFormDraft(execution) {
  if (execution.step.objectKind !== "Form")
    return;
  const input2 = execution.input;
  const child3 = execution.command === "list prepare-child";
  const owner = child3 ? input2.listChildInput : input2;
  const key2 = child3 ? execution.step.operation === "Create" ? "formCreate" : "form" : execution.command === "form prepare-existing-fields" ? "existingFieldsFormInput" : execution.step.operation === "Create" ? "formInput" : "formUpdateInput";
  const draft = owner?.[key2];
  if (!draft?.definition)
    return;
  return { definition: draft.definition, replace(definition) {
    const changed = { ...draft, definition };
    if (child3)
      input2.listChildInput = { ...owner, [key2]: changed };
    else
      input2[key2] = changed;
  } };
}
async function buildPlan(raw2, release, commandInputs, projectRoot) {
  const publication2 = cliObjectPlanPublication(release);
  const design = exact(raw2, ["object", "operation", "title", "markdown", "requirements"], ["unresolved", "deferred", "execution", "skipPublish"], "design");
  const objectName = text(design.object, "design.object"), operation4 = text(design.operation, "design.operation");
  const route2 = publication2.routes.routes.find((item) => item.object === objectName);
  requireValue(route2 && (operation4 === "create" || operation4 === "update" || operation4 === "delete" && objectName === "List notification") && Object.hasOwn(route2.operations, operation4), "ObjectPlanRouteUnavailable", "design");
  const execution = await preparationFor(design, operation4, route2.operations[operation4].hostActions, release, commandInputs, projectRoot);
  const unresolved2 = design.unresolved ?? [];
  requireValue(Array.isArray(unresolved2), "InvalidObjectPlan", "unresolved");
  requireValue(Array.isArray(design.requirements) && design.requirements.length > 0, "IncompleteObjectPlan", "requirements");
  const requirements2 = design.requirements.map((entry) => {
    const requirement = exact(entry, ["sourceText", "design"], ["inputPaths", "requestAssertions", "definitionChecks"], "requirement");
    const paths2 = requirement.inputPaths ?? [];
    requireValue(Array.isArray(paths2), "UnmappedObjectPlanRequirement", "requirement");
    requireValue(execution || paths2.length === 0, "ObjectPlanExecutionUnavailable", "requirement");
    return {
      sourceText: nonblank3(requirement.sourceText, "sourceText"),
      design: nonblank3(requirement.design, "requirement.design"),
      ...requirement.definitionChecks === void 0 ? {} : { definitionChecks: readDefinitionChecks(requirement.definitionChecks) },
      paths: paths2
    };
  });
  if (execution && operation4 === "create" && requirements2.some((requirement) => requirement.definitionChecks?.length)) {
    const form = completeFormDraft(execution);
    if (form) {
      const definition = completeNewFormRequiredFlags(form.definition, requirements2, execution.step.stepKey);
      if (definition !== form.definition)
        form.replace(definition);
    }
  }
  const mappedRequirements = requirements2.map(({ paths: paths2, ...requirement }) => ({
    ...requirement,
    inputs: paths2.map((path2) => ({ path: text(path2, "inputPath"), value: inputValue(execution.input, path2) }))
  }));
  const blockers = unresolved2.map((item) => nonblank3(item, "unresolved"));
  const deferred = design.deferred ?? [];
  requireValue(Array.isArray(deferred), "InvalidObjectPlan", "deferred");
  const deferredItems = deferred.map((item) => nonblank3(item, "deferred"));
  const sections = [nonblank3(design.markdown, "markdown")];
  if (execution?.command === "list prepare-create") {
    const view = execution.standardList?.view;
    sections.push("## Required list components", "Completion requires the list, planned fields, default form, default view and form display bindings.", view ? `Default view: ${view.title} (${view.columns.join(", ")})` : "Plan the child actions separately and confirm the default view before reporting completion.");
  }
  const listCreate = objectName === "List Workflow" && operation4 === "create";
  const listEdit = objectName === "List Workflow" && operation4 === "update" && execution?.input.bundleStorePreparation?.kind === "DefinitionEdit";
  const scheduleEdit = execution?.actionId === "ScheduledWorkflow/SaveDefinition";
  if (scheduleEdit) {
    for (const requirement of requirements2)
      requireValue(requirement.definitionChecks?.length && requirement.definitionChecks.every((check2) => !("issue" in check2) && !check2.binding && (!check2.stepKey || check2.stepKey === execution.step.stepKey) && /^\/(Name|Description|Settings|definitionJson)(\/|$)/.test(check2.path)), "ScheduledDefinitionChecksRequired", "requirements.definitionChecks");
  }
  if (execution && (listCreate || listEdit)) {
    for (const requirement of requirements2) {
      requireValue(requirement.definitionChecks?.length && requirement.definitionChecks.every((check2) => !("issue" in check2) && !check2.binding && (!check2.stepKey || check2.stepKey === execution.step.stepKey) && /^\/(Workflow\/definitionJson|Triggers|Mapping|Workflow\/(Name|Description))(\/|$)/.test(check2.path)), "ListWorkflowDefinitionChecksRequired", "requirements.definitionChecks");
    }
  }
  const scheduleRead = scheduleEdit ? object(object(execution.input.workflowDraftReads, "workflowDraftReads").baselineRead, "baselineRead") : void 0;
  const publishedSchedule = scheduleRead && object(parseMcpBody(scheduleRead), "response").Data;
  const revisePublished = scheduleEdit ? object(publishedSchedule, "Data").DeployedDefID !== "0" : listEdit && readJsonPointer(execution.input, "/bundleStorePreparation/baseline/Workflow/DeployedDefID") !== "0";
  requireValue(design.skipPublish === void 0 || (listCreate || listEdit || scheduleEdit) && typeof design.skipPublish === "boolean", "InvalidObjectPlanPublication", "design.skipPublish");
  const publishAfterCreate = (listCreate || revisePublished || (listEdit || scheduleEdit) && design.skipPublish === false) && design.skipPublish !== true && route2.operations.publish?.hostActions?.some((action) => action.id === (scheduleEdit ? "ScheduledWorkflow/Publish" : "WorkflowBundle/Publish")) === true;
  if (scheduleEdit)
    sections.push("## Publication", publishAfterCreate ? "Verify the saved draft and publish this scheduled workflow. Activation remains separate." : "Save as a draft only.");
  else if (publishAfterCreate)
    sections.push("## Publication", "After the save is confirmed, publish this list workflow and verify its publication receipt.");
  else if (listCreate || listEdit)
    sections.push("## Publication", design.skipPublish || listEdit && !revisePublished ? "Save as a draft only." : "This release has no list workflow publication action.");
  if (objectName === "Dashboard" && operation4 === "create" && execution) {
    const page = readJsonPointer(execution.input, "/dashboardSaveInput/intent/create/page/children");
    const loose = Array.isArray(page) && page.some((node) => node && typeof node === "object" && !Array.isArray(node) && ["summary", "bar-chart", "pie-chart", "dashboard-chart", "collection", "data-list"].includes(String(node.type)));
    if (loose)
      sections.push("## Dashboard layout review", "The draft places business controls directly at the page root. Compare their visible titles and grouping with the approved design. The local builder dashboard-layout command assembles the standard Builder templates.");
  }
  if (blockers.length)
    sections.push("## Unresolved prerequisites", blockers.join("\n"));
  if (deferredItems.length)
    sections.push("## Deferred requirements", deferredItems.join("\n"));
  return {
    formatVersion: "1.0",
    manifestHash: publication2.manifestHash,
    environment: release.environment,
    object: objectName,
    operation: operation4,
    planner: route2.operations[operation4].profiles?.planner ?? route2.planner,
    title: nonblank3(design.title, "title"),
    markdown: sections.join("\n\n"),
    requirements: mappedRequirements,
    unresolved: blockers,
    ...publishAfterCreate ? { publishAfterCreate } : {},
    ...deferredItems.length ? { deferred: deferredItems } : {},
    ...execution ? { execution } : {}
  };
}
async function readRecord(path2) {
  try {
    return await readPrivate(path2);
  } catch (error2) {
    if (errorCode(error2) !== "ENOENT")
      throw error2;
  }
}
async function publishRecord(path2, value, conflict) {
  try {
    await createPrivateFile(path2, value);
  } catch (error2) {
    if (errorCode(error2) !== "EEXIST")
      throw error2;
    requireValue(await readRecord(path2) === value, conflict, "planHash");
  }
}
async function saveObjectPlan(directory2, plan2) {
  const scope2 = (plan2.execution?.identity.runId ?? plan2.object).toLowerCase().replace(/[^a-z0-9_-]/g, "-").slice(0, 64);
  const bytes = canonicalJson(plan2);
  for (let revision2 = 1; ; revision2++) {
    const id3 = "plan-" + scope2 + "-" + revision2;
    const path2 = join11(directory2, id3 + ".json");
    const existing = await readRecord(path2);
    if (existing === bytes)
      return id3;
    if (existing !== void 0)
      continue;
    try {
      await createPrivateFile(path2, bytes);
      return id3;
    } catch (error2) {
      if (errorCode(error2) !== "EEXIST")
        throw error2;
      if (await readRecord(path2) === bytes)
        return id3;
    }
  }
}
async function executeObjectPlanCommand(command, raw2, projectRoot, release, commandInputs, prepare, signal, driver) {
  requireValue(release && cliObjectPlanPublication(release), "ObjectPlanPublicationRequired", "release");
  signal?.throwIfAborted();
  assertJson(raw2);
  const keys = OBJECT_PLAN_COMMAND_INPUTS[command];
  const optional = keys.filter((key2) => command === "plan execute" ? key2 !== "planId" : key2 === "connectionIdentity" || key2 === "attempt" || key2 === "planHash" || key2 === "planId");
  const input2 = deepFreeze(structuredClone(exact(raw2, keys.filter((key2) => !optional.includes(key2)), optional, "input")));
  const directory2 = await privateDirectory(join11(projectRoot, ".ai-builder/shared-builder/plans"));
  requireValue(input2.planHash === void 0 || input2.planId === void 0 || input2.planHash === input2.planId, "ObjectPlanIdMismatch", "planId");
  const draft = command === "plan create" ? await buildPlan(input2.design, release, commandInputs, projectRoot) : void 0;
  const planHash = draft ? await saveObjectPlan(directory2, draft) : objectPlanId(input2.planId ?? input2.planHash);
  const legacy = !planHash.startsWith("plan-");
  const path2 = join11(directory2, planHash + ".json"), approvalPath = join11(directory2, planHash + ".approval.json");
  const bytes = await readRecord(path2);
  requireValue(bytes, "ObjectPlanNotFound", "planHash");
  if (!legacy) {
    const snapshotPath = join11(directory2, planHash + ".review.json");
    if (draft)
      await publishRecord(snapshotPath, canonicalJson(draft), "ObjectPlanIntegrityMismatch");
    requireValue(await readRecord(snapshotPath) === bytes, "ObjectPlanIntegrityMismatch", "planId");
  }
  const plan2 = JSON.parse(bytes);
  const markdownPath = legacy ? join11(directory2, planHash + ".md") : join11(await privateDirectory(join11(directory2, planHash)), "plan.md");
  if (legacy)
    requireValue(planHash === contentHash(plan2), "ObjectPlanIntegrityMismatch", "planHash");
  await publishRecord(markdownPath, plan2.markdown, "ObjectPlanMarkdownMismatch");
  const show = (approval2) => {
    const { execution: execution2, ...design } = plan2;
    if (input2.connectionIdentity !== void 0) {
      requireValue(execution2 && execution2.identity.connectionIdentity === input2.connectionIdentity, "ReleaseConnectionMismatch", "connectionIdentity");
      assertCliRelease(release, command, { identity: execution2.identity });
    }
    const checks2 = execution2 ? planDefinitionEvidence(plan2.requirements, execution2.step.stepKey, (key2) => {
      if (key2 !== execution2.step.stepKey)
        return;
      if (execution2.actionId === "ApprovalWorkflow/Create") {
        const definition = readJsonPointer(execution2.input, "/workflowCreateInput/workflow/definitionJson");
        return definition === void 0 ? void 0 : { definition };
      }
      if (execution2.actionId === "ApprovalWorkflow/SaveGraph") {
        const pageurls = readJsonPointer(execution2.input, "/workflowDraftEdit/forms");
        if (Array.isArray(pageurls))
          return { definition: { pageurls } };
      }
      return completeFormDraft(execution2)?.definition;
    }) : {};
    return { ...checks2, status: approval2 ? "Approved" : "Draft", planId: planHash, planHash, planFile: relative2(projectRoot, path2), markdownFile: relative2(projectRoot, markdownPath), approval: approval2 ?? null, plan: {
      ...design,
      execution: execution2 ? {
        command: execution2.command,
        actionId: execution2.actionId,
        step: execution2.step,
        initializesRun: execution2.initialize === true,
        ...execution2.standardList ? { standardList: execution2.standardList } : {}
      } : null
    } };
  };
  if (command === "plan approve") {
    requireValue(input2.decision === "reviewed" || input2.decision === "direct", "InvalidObjectPlanDecision", "decision");
    requireValue(plan2.manifestHash === cliObjectPlanPublication(release).manifestHash, "ObjectPlanPublicationMismatch", "planHash");
    requireValue(plan2.unresolved.length === 0, "IncompleteObjectPlan", "unresolved");
    await publishRecord(approvalPath, input2.decision, "ObjectPlanAlreadyApproved");
  }
  const approval = await readRecord(approvalPath);
  requireValue(approval === void 0 || approval === "reviewed" || approval === "direct", "ObjectPlanIntegrityMismatch", "approval");
  if (command === "plan execute") {
    if (!approval)
      return show();
    const execution2 = plan2.execution;
    requireValue(execution2 && driver, "ObjectPlanExecutionUnavailable", "planId");
    requireValue(plan2.manifestHash === cliObjectPlanPublication(release).manifestHash, "ObjectPlanPublicationMismatch", "planId");
    assertCliRelease(release, command, { identity: execution2.identity });
    const policy2 = creationExecution(release, driver.host);
    const host = policy2.mode === "direct" ? driver.host : void 0;
    requireValue((host?.connection.connectionIdentity ?? input2.connectionIdentity) === execution2.identity.connectionIdentity && (input2.connectionIdentity === void 0 || input2.connectionIdentity === execution2.identity.connectionIdentity), "ReleaseConnectionMismatch", "connectionIdentity");
    return driveCreationPlan(planHash, release, execution2, driver.execute, host, input2, signal);
  }
  if (command === "plan next" && !approval)
    return { ...show(), next: plan2.unresolved.length ? null : { command: "plan approve", input: { planId: planHash }, requiresUserApproval: true } };
  if (command === "plan next" && !plan2.execution)
    return { ...show(approval), next: null, executionStatus: "GuidanceOnly" };
  if (command === "plan start" || command === "plan next") {
    requireValue(approval, "ObjectPlanApprovalRequired", "planHash");
    requireValue(plan2.manifestHash === cliObjectPlanPublication(release).manifestHash, "ObjectPlanPublicationMismatch", "planHash");
    const execution2 = plan2.execution;
    requireValue(execution2, "ObjectPlanExecutionUnavailable", "planHash");
    const { identity: identity2, step, initialize } = execution2;
    const store = await LocalStepStore.open({ directory: String(execution2.input.directory), publication: release });
    let run = await store.loadRun(identity2.runId).catch((error2) => {
      if (errorCode(error2) !== "ENOENT")
        throw error2;
    });
    if (command === "plan start") {
      requireValue(initialize, "ObjectPlanInitializationUnavailable", "planHash");
      signal?.throwIfAborted();
      if (!run) {
        await verifyCliPreparationResources(release, "run init", {}, projectRoot, signal);
        signal?.throwIfAborted();
        run = await store.createRun(identity2, [step]);
      }
    }
    if (!run) {
      requireValue(initialize, "ObjectPlanRunMismatch", "identity");
      return { status: "AwaitingRun", planHash, next: { command: "plan start", input: { planId: planHash } } };
    }
    const boundStep = run.steps.find((item) => same23(item.definition, step));
    requireValue(same23(identity2, run.identity) && boundStep, "ObjectPlanRunMismatch", "identity");
    const attempt = currentAttempt(boundStep), revision2 = run.revision;
    const checks2 = planDefinitionEvidence(plan2.requirements, step.stepKey, (key2) => {
      const selected2 = run.steps.find((item) => item.definition.stepKey === key2);
      const prepared2 = selected2 && currentAttempt(selected2).prepared;
      if (!prepared2 || prepared2.objectPlanHash !== planHash)
        return void 0;
      const candidate3 = prepared2.request?.candidate ?? (prepared2.kind === "PreparedView" ? prepared2.view.candidate : void 0);
      return candidate3 ? plannedDefinition(candidate3.input) : void 0;
    });
    const base2 = { ...checks2, planHash, runId: identity2.runId, revision: revision2, ...plan2.deferred ? { deferred: plan2.deferred } : {} };
    const nextPrepare = { command: "plan prepare", input: {
      planId: planHash,
      revision: revision2,
      ...commandInputs[execution2.command].includes("attempt") ? { attempt: attempt.attempt } : {}
    } };
    const recoverFields = step.objectKind === "Fields" && step.operation === "Create" && attempt.prepared?.request?.candidate.input.target.listType === 1 && attempt.prepared.objectPlanHash === planHash && attempt.state === "WaitingManual" && attempt.result?.status === "Unknown" && !attempt.result.partialReceipts.length;
    const fieldsNext = recoverFields ? { command: "fields reconcile", input: {
      identity: identity2,
      revision: revision2,
      stepKey: step.stepKey,
      attempt: attempt.attempt,
      directory: store.directory
    } } : null;
    if (run.cancelled && !execution2.standardList)
      return { ...base2, status: "Cancelled", next: fieldsNext };
    if (execution2.standardList || execution2.command === "list prepare-create" && attempt.state === "Succeeded") {
      requireValue(!attempt.prepared || attempt.prepared.objectPlanHash === planHash, "ObjectPlanPreparationMismatch", step.stepKey);
      const coordinator = new ListCoordinator(store, identity2, execution2.input.listPlan);
      const summary = await coordinator.summary();
      requireValue(summary.revision === revision2, "RevisionConflict", "revision");
      const common = { ...summary, ...base2 };
      if (summary.status === "Succeeded")
        return { ...common, status: "ReceiptsConfirmed", next: null };
      const listInputs = { identity: identity2, listPlan: coordinator.plan, directory: store.directory };
      if (summary.nextStepKey === step.stepKey && !attempt.prepared)
        return { ...common, next: nextPrepare };
      const current = summary.nextStepKey && run.steps.find((item) => item.definition.stepKey === summary.nextStepKey);
      if (current) {
        const { objectKind, operation: operation4, stepKey } = current.definition;
        if (!execution2.standardList || (objectKind === "Form" || objectKind === "View") && operation4 === "Update") {
          return { ...common, status: "SeparatePlanRequired", stepKey, next: null };
        }
        const prepared2 = currentAttempt(current).prepared;
        requireValue(!prepared2 || prepared2.objectPlanHash === planHash, "ObjectPlanPreparationMismatch", stepKey);
      }
      const status2 = await listCreateContinuation(coordinator, release, signal);
      requireValue(status2.revision === revision2, "RevisionConflict", "revision");
      const continuation2 = "continuation" in status2 ? status2.continuation : void 0;
      const next = continuation2 && "command" in continuation2 ? { ...continuation2, input: {
        ...continuation2.command === "run new-attempt" ? { directory: store.directory } : listInputs,
        ..."input" in continuation2 ? continuation2.input : {},
        revision: revision2
      } } : continuation2 ? {
        command: "plan prepare-list-next",
        input: { planId: planHash, revision: revision2 },
        stepKey: continuation2.stepKey,
        calls: continuation2.calls,
        requiredInput: "listChildReads"
      } : null;
      return { ...common, ..."upgrade" in status2 ? { upgrade: status2.upgrade } : {}, next };
    }
    const action = release.hostActions?.find((item) => item.id === execution2.actionId);
    const confirmed2 = Boolean(attempt.prepared?.objectPlanHash === planHash && confirmedSubmission(run, step.stepKey));
    const details = { stepKey: step.stepKey, attempt: attempt.attempt, state: attempt.state, receiptConfirmed: confirmed2 };
    if (execution2.actionId === "ScheduledWorkflow/SaveDefinition") {
      const target2 = step.target;
      requireValue("workflowType" in target2 && target2.workflowType === 3, "ObjectPlanPublicationMismatch", step.stepKey);
      if (confirmed2 && plan2.publishAfterCreate) {
        const { applicationId, workflowId, key: key2 } = target2;
        const progress = await new ScheduledWorkflowPublicationStore(store).nextForWorkflow(identity2, { applicationId, workflowId, key: key2 });
        return { ...base2, steps: [details], ...progress };
      }
      if (confirmed2)
        return { ...base2, status: "ReceiptsConfirmed", steps: [details], next: null };
      if (attempt.state === "Pending")
        return { ...base2, status: "Ready", steps: [details], next: nextPrepare };
      if (attempt.state === "Prepared" && !attempt.fileAction) {
        requireValue(attempt.prepared?.objectPlanHash === planHash, "ObjectPlanPreparationMismatch", step.stepKey);
        return { ...base2, status: "Prepared", steps: [details], next: {
          command: action.path.claim,
          input: {
            identity: identity2,
            directory: store.directory,
            revision: revision2,
            stepKey: step.stepKey,
            attempt: attempt.attempt,
            workflowAllowedScopes: execution2.input.workflowAllowedScopes,
            approvedRequestHash: attempt.prepared.request.requestHash
          }
        } };
      }
    }
    if (!action.path.handoff)
      return {
        ...base2,
        status: "ActionStatusRequired",
        steps: [details],
        actionPath: action.path,
        preparation: nextPrepare,
        next: null
      };
    if (confirmed2 && plan2.publishAfterCreate) {
      const target2 = step.target;
      requireValue(step.objectKind === "ListWorkflowBundle" && (step.operation === "Create" || step.operation === "Update") && "workflowId" in target2 && "listId" in target2 && typeof target2.listId === "string", "ObjectPlanPublicationMismatch", step.stepKey);
      const { applicationId, listId, workflowId, key: key2 } = target2;
      const progress = await new ScheduledWorkflowPublicationStore(store).nextForCreatedListWorkflow(identity2, { applicationId, listId, workflowId, key: key2 }, step.operation === "Update" && "objectId" in target2 ? target2.objectId : void 0);
      return { ...base2, steps: [details], ...progress };
    }
    if (confirmed2)
      return { ...base2, status: "ReceiptsConfirmed", steps: [details], next: null };
    if (attempt.state === "Pending")
      return { ...base2, status: "Ready", steps: [details], next: nextPrepare };
    if (attempt.state === "Prepared") {
      requireValue(attempt.prepared?.objectPlanHash === planHash, "ObjectPlanPreparationMismatch", step.stepKey);
      const keys2 = commandInputs[action.path.handoff];
      const available = { ...execution2.input, identity: identity2, revision: revision2, stepKey: step.stepKey, attempt: attempt.attempt };
      const handoffKeys = action.path.handoff === "app store-submit-handoff" ? keys2.filter((key2) => key2 !== "response" && key2 !== "compactAppResult") : keys2;
      const input3 = Object.fromEntries(handoffKeys.filter((key2) => available[key2] !== void 0).map((key2) => [key2, available[key2]]));
      if (action.path.handoff === "app store-submit-handoff" && "category" in step.target && step.target.category === "Menus")
        input3.compactAppResult = true;
      return { ...base2, status: "Prepared", steps: [details], next: {
        command: action.path.handoff,
        input: { ...input3, directory: store.directory },
        remainingInputKeys: handoffKeys.filter((key2) => !Object.hasOwn(input3, key2))
      } };
    }
    if (attempt.state === "Failed" && attempt.noWrite?.source === "VerifiedReadback") {
      return { ...base2, status: "RepairRequired", steps: [details], next: {
        command: "run new-attempt",
        input: { identity: identity2, revision: revision2, stepKey: step.stepKey, attempt: attempt.attempt, directory: store.directory }
      } };
    }
    const status = attempt.state === "Submitting" ? "AwaitingReceipt" : attempt.state === "Succeeded" ? "ReceiptUnconfirmed" : attempt.state;
    return {
      ...base2,
      status,
      steps: [details],
      next: fieldsNext,
      ...attempt.fileAction ? { action: attempt.fileAction } : {}
    };
  }
  if (command !== "plan prepare" && command !== "plan prepare-list-next")
    return show(approval);
  requireValue(approval, "ObjectPlanApprovalRequired", "planHash");
  requireValue(plan2.manifestHash === cliObjectPlanPublication(release).manifestHash, "ObjectPlanPublicationMismatch", "planHash");
  const execution = plan2.execution;
  requireValue(execution, "ObjectPlanExecutionUnavailable", "planHash");
  requireValue(typeof input2.revision === "number" && Number.isSafeInteger(input2.revision) && input2.revision > 0, "InvalidRevision", "revision");
  if (command === "plan prepare-list-next") {
    requireValue(execution.command === "list prepare-create" && execution.input.listDefaultTitles !== void 0, "StandardListCreationOutsideScope", "planHash");
    const { identity: identity2 } = execution, listPlan = execution.input.listPlan, directory3 = String(execution.input.directory);
    const store = await LocalStepStore.open({ directory: directory3, publication: release });
    const coordinator = new ListCoordinator(store, identity2, listPlan);
    const receipt = await coordinator.summary();
    requireValue(receipt.revision === input2.revision && receipt.nextStepKey && receipt.nextStepKey !== "create-list", "ListStepPaused", receipt.status);
    const run = await store.loadRun(identity2.runId);
    requireValue(currentAttempt(run.steps[0]).prepared?.objectPlanHash === planHash, "ObjectPlanRunMismatch", "create-list");
    const selected2 = run.steps.find((entry) => entry.definition.stepKey === receipt.nextStepKey);
    const { definition: step } = selected2, prepared2 = currentAttempt(selected2).prepared;
    requireValue(!prepared2 || prepared2.objectPlanHash === planHash, "ObjectPlanPreparationMismatch", step.stepKey);
    const actions3 = { fields: "Fields/Create", "default-form": "Form/Create", "default-view": "View/Create", display: "FormDisplay/Update" };
    const actionId = actions3[step.stepKey];
    const action = release.hostActions?.find((entry) => entry.id === actionId);
    requireValue(action && (step.objectKind === "FormDisplay" ? step.operation === "Update" : step.operation === "Create"), "StandardListCreationOutsideScope", step.stepKey);
    const result2 = await prepare("list prepare-standard-child", {
      identity: identity2,
      listPlan,
      directory: directory3,
      revision: input2.revision,
      listDefaultTitles: execution.input.listDefaultTitles,
      listChildReads: input2.listChildReads
    }, { planHash, identity: identity2, step, toolName: action.toolName });
    return { ...result2, objectPlanHash: planHash };
  }
  const attemptInput = commandInputs[execution.command].includes("attempt");
  requireValue(attemptInput === Object.hasOwn(input2, "attempt"), "ObjectPlanAttemptMismatch", "attempt");
  if (attemptInput)
    requireValue(typeof input2.attempt === "number" && Number.isSafeInteger(input2.attempt) && input2.attempt > 0, "InvalidAttempt", "attempt");
  signal?.throwIfAborted();
  const snapshots = execution.command === "list prepare-create" && execution.input.snapshots === void 0 ? { snapshots: await standardListRootSnapshots(release, execution.step, signal) } : {};
  const result = await prepare(execution.command, { ...execution.input, ...snapshots, revision: input2.revision, ...attemptInput ? { attempt: input2.attempt } : {} }, {
    planHash,
    identity: execution.identity,
    step: execution.step,
    toolName: execution.toolName,
    ...execution.step.objectKind === "ListWorkflowBundle" || execution.actionId === "ApprovalWorkflow/Create" || plan2.operation === "update" ? { workflowRequirements: plan2.requirements } : {}
  });
  return { ...result, objectPlanHash: planHash };
}

// dist/runtime/native-app-store.js
var NativeAppStoreAdapter = class {
  identity;
  publication;
  app;
  constructor(identity2, pluginRelease, logger) {
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    this.app = new NativeAppAdapter(connectionOf(identity2), logger, pluginRelease);
    requireValue(this.app.publication, "AppPublicationRequired", "pluginRelease");
    this.publication = this.app.publication;
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "App",
      storeIntegration: "OriginalLocalStepStore",
      nativeCreate: true,
      nativeUpdate: ["Info", "Appearance/header-navigation", "Appearance/custom-colors-fonts", "Css", "Menus/append-empty-top-level-group", "Menus/move-existing-items", "Menus/icons-display-names", "Menus/process-items", "Menus/remove-items", "Menus/remove-empty-groups", "Menus/verified-components", "Group", "Metadata", "Tag", "Theme/master"],
      navigation: "GroupsMoveIconsDisplayNamesAndVerifiedComponents",
      runtimeProofRequired: true,
      clientResourceIds: true,
      controlThemeCreate: false,
      permissions: false,
      groupMembers: false,
      publication: false,
      automaticReplay: false,
      automaticReadback: false
    });
  }
  async readIdentity(store, revision2, stepKey, responseHash) {
    const run = await store.loadRun(this.identity.runId);
    requireValue(!run.cancelled && run.revision === revision2 && same23(run.identity, this.identity), "AppRunBindingMismatch", "run");
    const step = run.steps.find((s) => s.definition.stepKey === stepKey), definition = step?.definition;
    requireValue(step && definition?.operation === "Update" && (definition.objectKind === "AppRoot" || definition.objectKind === "AppResource") && "kind" in definition.target && definition.target.kind === "App", "AppUpdateRequired", "step");
    const { workspaceId, appId: appId2 } = definition.target, applicationId = int64(definition.target.applicationId);
    requireValue(appId2 === this.publication.parameters.appId, "AppPublicationBindingMismatch", "target.appId");
    const bindingHash = contentHash(asJson2({
      tool: "appbuilder_application_get",
      run: run.identity,
      publication: this.publication,
      revision: revision2,
      definition,
      operationId: currentAttempt(step).operationId,
      responseHash
    }));
    return { proof: "McpApplicationRead", applicationId, listSetId: applicationId, workspaceId, appId: appId2, responseHash, bindingHash };
  }
  async resolveIdentity(store, revision2, stepKey, response2) {
    const body = object(parseMcpBody(structuredClone(response2)), "application");
    requireValue(body.Status === 0, "AppReadFailed", "application.Status");
    const wire = object(body.Data, "application.Data"), responseHash = contentHash(asJson2(wire));
    const formalIdentity = await this.readIdentity(store, revision2, stepKey, responseHash);
    const { workspaceId, appId: appId2, applicationId } = formalIdentity;
    requireValue(wire.ID === applicationId && wire.WorkspaceID === workspaceId && (wire.AppID === void 0 || wire.AppID === appId2 || wire.AppID === String(appId2)) && (wire.ListSetID === void 0 || wire.ListSetID === applicationId), "AppBaselineOwnerMismatch", "application.Data");
    const baseline = decodeAppBaseline(wire, formalIdentity, responseHash);
    validateAppBaseline(baseline);
    return deepFreeze({ formalIdentity, baseline });
  }
  binding(input2) {
    const toolName = input2.objectKind === "AppRoot" ? "appbuilder_application_save" : "appbuilder_resource_save";
    return deepFreeze({
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: input2.objectKind === "AppRoot" ? "app.info" : "app." + input2.target.category.toLowerCase(),
      operation: input2.operation.toLowerCase(),
      toolName,
      adapterBinding: APP_EXECUTION_BINDING,
      contractHash: appToolHash(toolName, this.identity.environment)
    });
  }
  async save(store, revision2, stepKey, catalog, preparation, prepared2, scopes, signal) {
    signal?.throwIfAborted();
    const releaseDirectory = catalog.releaseDirectory, fixedScopes = deepFreeze([...scopes]), fixedPreparation = deepFreeze(structuredClone(preparation));
    const owner = prepared2.identity;
    if (owner?.proof === "McpApplicationRead")
      requireValue(same23(owner, await this.readIdentity(store, revision2, stepKey, owner.responseHash)), "AppReadBindingMismatch", "identity");
    const input2 = {
      objectKind: preparation.kind === "Resources" ? "AppResource" : "AppRoot",
      operation: prepared2.operation,
      target: {
        kind: "App",
        workspaceId: prepared2.workspaceId,
        appId: this.publication.parameters.appId,
        category: prepared2.category,
        ...prepared2.identity ? { applicationId: prepared2.identity.applicationId } : { title: fixedPreparation.kind === "Create" ? fixedPreparation.input.info.Title : "" }
      },
      definition: prepared2,
      changedPaths: prepared2.changedPaths,
      references: [],
      resources: prepared2.resources,
      preparation: fixedPreparation,
      publication: this.publication
    };
    const built = candidate(input2), args = appExecutionArguments(input2), binding2 = this.binding(input2);
    const ref = await createCatalogSnapshot(catalog, prepared2.resources.map((r) => r.relativePath), fixedScopes, signal);
    signal?.throwIfAborted();
    requireValue(catalog.releaseDirectory === releaseDirectory && prepared2.resources.every((resource) => ref.resources.some((entry) => entry.relativePath === resource.relativePath && entry.contentHash === resource.contentHash)), "CatalogSourceChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      arguments: args,
      binding: binding2,
      resourceSnapshotHash: contentHash(asJson2([ref.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: prepared2.resources[0]?.contentHash ?? contentHash(asJson2({ category: "Css", checkedPaths: prepared2.changedPaths })),
        policy: prepared2.operation === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: prepared2.changedPaths
      }
    });
    return store.prepareRequest(this.identity, revision2, stepKey, 1, request, [{ ref, releaseDirectory }], signal);
  }
  async prepareCreate(store, revision2, stepKey, catalog, reads, input2, scopes, signal) {
    const info = { IconUrl: JSON.stringify({ b: "#2d7ff9", i: "*text*", c: "#fff" }), ...input2.info };
    const fixed = deepFreeze(structuredClone({ reads, input: { ...input2, info }, scopes }));
    const context = await this.app.prepareCreateContext(catalog, fixed.reads, fixed.input, fixed.scopes, signal);
    const preparation = { kind: "Create", input: {
      workspace: appWorkspace(fixed.reads, fixed.input.referenceApplicationId, fixed.input.info.WorkspaceID, fixed.input.info.Title),
      info: fixed.input.info
    } };
    return this.save(store, revision2, stepKey, catalog, preparation, context.candidate, fixed.scopes, signal);
  }
  async prepareSettings(store, revision2, stepKey, catalog, input2, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ input: input2, scopes }));
    const prepared2 = await this.app.prepareSettings(catalog, fixed.input, fixed.scopes, signal);
    return this.save(store, revision2, stepKey, catalog, { kind: "Settings", input: fixed.input }, prepared2, fixed.scopes, signal);
  }
  async prepareResources(store, revision2, stepKey, catalog, input2, baseline, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ input: input2, baseline, scopes }));
    const prepared2 = await this.app.prepareResources(catalog, fixed.input, fixed.baseline, fixed.scopes, signal, "ChangedOnly");
    return this.save(store, revision2, stepKey, catalog, { kind: "Resources", input: fixed.input, baseline: fixed.baseline }, prepared2, fixed.scopes, signal);
  }
  /** Reconstruct against retained originals; caller cannot substitute today's release or publication. */
  async fixed(store, revision2, stepKey, attempt, scopes, signal, identityRecovery = false) {
    signal?.throwIfAborted();
    const fixedScopes = deepFreeze([...scopes]);
    const run = await store.loadRun(this.identity.runId);
    requireValue(run.revision === revision2 && same23(run.identity, this.identity), "AppRunBindingMismatch", "run");
    const step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(step, "UnknownStep", stepKey);
    const state2 = currentAttempt(step), request = state2.prepared?.request;
    requireValue(state2.attempt === attempt && request && (request.candidate.input.objectKind === "AppRoot" || request.candidate.input.objectKind === "AppResource"), "MissingAppFixedRequest", "request");
    const input2 = checkedAppExecutionInput(request.candidate.input);
    const originalPublication = input2.publication, current = this.publication, expectedBinding = this.binding(input2);
    const publicationMatches = identityRecovery ? originalPublication.environment === current.environment && originalPublication.endpoint === current.endpoint && originalPublication.host === current.host && same23(originalPublication.parameters, current.parameters) : same23(originalPublication, current);
    const bindingMatches = identityRecovery ? request.binding.environment === expectedBinding.environment && request.binding.host === expectedBinding.host && request.binding.objectId === expectedBinding.objectId && request.binding.operation === expectedBinding.operation && request.binding.toolName === expectedBinding.toolName && request.binding.adapterBinding === expectedBinding.adapterBinding : same23(request.binding, expectedBinding);
    requireValue(publicationMatches && bindingMatches && same23(input2.target, step.definition.target) && same23(request.arguments, appExecutionArguments(input2)), "AppFixedRequestMismatch", "request");
    const snapshots = state2.prepared.snapshots;
    requireValue(snapshots.length === 1 && "kind" in snapshots[0].ref, "CatalogSnapshotRequired", "snapshots");
    const ref = snapshots[0].ref;
    requireValue("kind" in ref && same23(ref.allowedScopes, fixedScopes), "AppScopeBindingMismatch", "scopes");
    const original = await restoreCatalogSnapshot(ref, { releaseDirectory: store.directory + "/" + snapshots[0].directory + "/release" }, signal);
    for (const resource of input2.resources) {
      const document = await original.catalog.get(resource.relativePath, fixedScopes, signal);
      requireValue(document.content === resource.content && document.contentHash === resource.contentHash, "AppSchemaSourceMismatch", resource.relativePath);
    }
    signal?.throwIfAborted();
    return { run, step, state: state2, request, input: input2 };
  }
  async submitHandoff(store, revision2, stepKey, attempt, scopes, signal, _freshRead) {
    const fixed = await this.fixed(store, revision2, stepKey, attempt, scopes, signal);
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", fixed.request.binding, connectionOf(this.identity));
  }
  async dispatchGate(store, revision2, action, scopes, signal, availableHostTools) {
    const frozen = deepFreeze(structuredClone(action));
    const inventory = availableHostTools?.map(logicalTool);
    const fixed = await this.fixed(store, revision2, frozen.stepKey, frozen.attempt, scopes, signal);
    requireValue(same23(frozen, fixed.state.fileAction) && same23(frozen.identity, this.identity), "FileActionMismatch", "action");
    const toolName = fixed.request.binding.toolName;
    requireValue(!inventory || inventory.includes(toolName), "HostToolUnavailable", toolName);
    const claim = await store.claimNativeDispatch(this.identity, revision2, frozen);
    signal?.throwIfAborted();
    return { ...claim, call: { toolName: claim.request.binding.toolName, registeredToolName: registeredTool(claim.request.binding.toolName), arguments: claim.request.arguments } };
  }
  async acceptResponse(store, revision2, action, response2, scopes) {
    const frozen = deepFreeze(structuredClone({ action, response: response2 }));
    const fixed = await this.fixed(store, revision2, action.stepKey, action.attempt, scopes);
    requireValue(same23(frozen.action, fixed.state.fileAction), "FileActionMismatch", "action");
    let result = isMcpPermissionDenied(frozen.response) ? validateResult({ status: "Failed", partialReceipts: [], error: { code: "PermissionDenied", paths: [], source: "Host", disposition: "none" } }) : interruptedSubmission("Transport", "AppSaveNotConfirmed");
    try {
      const body = object(parseMcpBody(frozen.response), "response");
      const appId2 = fixed.input.operation === "Create" ? int64(body.Data) : fixed.input.target.applicationId;
      const confirmed2 = body.Status === 0 && (fixed.input.objectKind === "AppRoot" ? body.Data === appId2 : body.Data === true);
      if (confirmed2)
        result = validateResult({ status: "Succeeded", actualStatus: 0, partialReceipts: [], receipt: {
          kind: "AppAcknowledgement",
          applicationId: appId2,
          workspaceId: fixed.input.target.workspaceId,
          appId: fixed.input.target.appId,
          category: fixed.input.target.category,
          requestHash: fixed.request.requestHash,
          responseHash: contentHash(asJson2(frozen.response)),
          submittedIds: submittedAppIds(fixed.input),
          data: fixed.input.objectKind === "AppRoot" ? appId2 : true
        } });
      else if (typeof body.Status === "number" || typeof body.Status === "string")
        result = validateResult({ ...result, actualStatus: body.Status });
    } catch {
    }
    if (frozen.response.serverRequestId)
      result = validateResult({ ...result, serverRequestId: frozen.response.serverRequestId });
    return store.acceptReceipt(this.identity, revision2, { action: frozen.action, outcome: { result } });
  }
  async confirmedApp(store, stepKey) {
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === stepKey);
    if (!step)
      return null;
    const state2 = currentAttempt(step), receipt = state2.result?.receipt, input2 = state2.prepared?.request?.candidate.input;
    if (state2.state !== "Succeeded" || receipt?.kind !== "AppAcknowledgement" || input2?.objectKind !== "AppRoot" || input2.operation !== "Create" || !state2.fileAction)
      return null;
    await this.fixed(store, run.revision, stepKey, state2.attempt, state2.prepared.snapshots[0].ref.allowedScopes, void 0, true);
    return deepFreeze({
      applicationId: receipt.applicationId,
      listSetId: receipt.applicationId,
      workspaceId: receipt.workspaceId,
      appId: receipt.appId,
      actionRef: state2.fileAction.actionRef,
      requestHash: receipt.requestHash,
      proof: "AppReceiptConfirmed"
    });
  }
};
function appStoreTarget(publication2, preparation) {
  const isCreate = preparation.kind === "Create", parent = isCreate ? void 0 : preparation.kind === "Settings" ? preparation.input.baseline.identity : preparation.input.identity;
  return {
    kind: "App",
    appId: publication2.parameters.appId,
    workspaceId: parent?.workspaceId ?? preparation.input.info.WorkspaceID,
    category: isCreate ? "Info" : preparation.input.category,
    ...parent ? { applicationId: parent.applicationId } : { title: preparation.input.info.Title }
  };
}

// dist/runtime/native-workflow-store.js
import { setTimeout as wait } from "node:timers/promises";
var NativeWorkflowStoreAdapter = class {
  identity;
  publication;
  workflow;
  lifecycleEnabled;
  dependencies;
  constructor(identity2, publication2, dependencies = {}) {
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    this.dependencies = Object.freeze({ ...dependencies });
    this.workflow = new NativeWorkflowAdapter(connectionOf(identity2), publication2, this.dependencies);
    requireValue(this.workflow.publication, "WorkflowPublicationRequired", "verifiedPluginRelease");
    this.publication = this.workflow.publication;
    this.lifecycleEnabled = publication2.capabilities.workflowMinimalLifecycle?.available === true;
    Object.freeze(this);
  }
  capabilities() {
    const completeCreate = this.workflow.capabilities().completeCreate;
    return deepFreeze({
      object: "workflow.approval",
      workflowType: 2,
      storeIntegration: "OriginalLocalStepStore",
      completeCreate,
      preparation: ["Create", "Rename", "ApprovalDraftEdit"],
      restoreOriginals: true,
      localSimulationOnce: true,
      nativeSubmit: true,
      formalIdentity: null,
      publication: this.lifecycleEnabled,
      minimalLifecycle: this.lifecycleEnabled,
      automaticReplay: false,
      automaticReadback: false,
      nativeSaveContractHash: workflowSaveContractHash,
      nativeBlockers: completeCreate.blockers
    });
  }
  binding(operation4, native = false) {
    return deepFreeze({
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: "workflow.approval",
      operation: operation4.toLowerCase(),
      toolName: "appbuilder_component_save",
      contractHash: workflowSaveToolHash,
      adapterBinding: native ? WORKFLOW_NATIVE_SAVE_BINDING : WORKFLOW_EXECUTION_BINDING
    });
  }
  async prepare(store, revision2, stepKey, attempt, catalog, parentApp, preparation, definition, resources, scopes, signal, native = false, builderBindings, nodeContext) {
    signal?.throwIfAborted();
    const releaseDirectory = catalog.releaseDirectory;
    const operation4 = definition.operation === "Create" ? "Create" : "Update";
    const input2 = {
      objectKind: "Workflow",
      operation: operation4,
      target: workflowStoreTarget(parentApp, definition.target),
      parentApp,
      definition,
      preparation,
      publication: this.publication,
      resourceRelease: structuredClone(catalog.lock),
      nativeFactsHash: workflowNativeFactsHash,
      ...native ? { nativeSaveContractHash: workflowSaveContractHash } : {},
      ...builderBindings === void 0 ? {} : { builderBindings: structuredClone(builderBindings) },
      ...nodeContext ? { nodeContextSnapshot: workflowNodeContextSnapshot(nodeContext) } : {},
      allowedScopes: [...scopes],
      resources,
      references: [],
      changedPaths: operation4 === "Create" ? ["/definition"] : ["/Name"]
    };
    const built = candidate(input2), args = workflowExecutionArguments(input2);
    const authority = nodeContext ? issueWorkflowExecutionAuthority(input2, nodeContext, this.dependencies.finalizedValidation) : void 0;
    const normalized = normalizedScopes(scopes);
    const paths2 = resources.map((resource) => resource.relativePath).filter((path2) => !builderBindings || scopeAllows(path2, normalized));
    const snapshot = await createCatalogSnapshot(catalog, paths2, scopes, signal);
    requireValue(same23(snapshot.release, input2.resourceRelease) && catalog.releaseDirectory === releaseDirectory, "WorkflowCatalogSourceChanged", "catalog");
    signal?.throwIfAborted();
    const request = fixRequest({
      candidate: built,
      binding: this.binding(operation4, native),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: workflowSaveToolHash,
        policy: operation4 === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: input2.changedPaths
      }
    });
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal, authority);
  }
  async prepareCreate(store, revision2, stepKey, attempt, catalog, parentApp, reads, input2, scopes, signal, mode = "Simulation") {
    requireValue(mode === "Simulation" || mode === "Native", "WorkflowPreparationModeInvalid", "mode");
    signal?.throwIfAborted();
    const fixed = deepFreeze(structuredClone({ parentApp, reads, input: input2, scopes }));
    const context = await this.workflow.prepareNativeCreateContext(catalog, fixed.reads, fixed.input, fixed.scopes, signal);
    requireValue(context.source.operation === "Create", "WorkflowPreparationMismatch", "source");
    const { snapshot } = context.source;
    const definitionJson = snapshot.candidate.createDefinition;
    requireValue(definitionJson, "WorkflowDefinitionRequired", "definitionJson");
    const nodeContext = this.workflow.nodeContextForPreparation(context);
    return this.prepare(store, revision2, stepKey, attempt, catalog, fixed.parentApp, {
      kind: "Create",
      input: {
        ...fixed.input.workflow,
        definitionJson,
        principal: snapshot.principal,
        ...nodeContext ? { finalizedContext: workflowNodeFinalizedContext(nodeContext) } : {}
      },
      nativeIds: fixed.input.nativeIds,
      reads: asJson2(fixed.reads)
    }, context.candidate, snapshot.candidate.resources, fixed.scopes, signal, mode === "Native", snapshot.builderBindings, nodeContext);
  }
  async prepareRename(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal, mode = "Simulation") {
    requireValue(mode === "Simulation" || mode === "Native", "WorkflowPreparationModeInvalid", "mode");
    signal?.throwIfAborted();
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes }));
    const context = await this.workflow.prepareNativeRenameContext(catalog, fixed.input, fixed.scopes, signal);
    requireValue(context.source.operation === "Rename", "WorkflowPreparationMismatch", "source");
    return this.prepare(store, revision2, stepKey, attempt, catalog, fixed.parentApp, {
      kind: "Rename",
      baseline: fixed.input.baseline,
      name: fixed.input.name,
      principal: fixed.input.principal
    }, context.candidate, context.source.resources, fixed.scopes, signal, mode === "Native", context.source.builderBindings);
  }
  /** Reloads the original attempt, complete source release and caller scopes. It cannot select today's definition. */
  async restorePrepared(store, revision2, stepKey, attempt, scopes, signal) {
    signal?.throwIfAborted();
    const fixedScopes = deepFreeze([...scopes]), run = await store.loadRun(this.identity.runId);
    requireValue(run.revision === revision2 && same23(run.identity, this.identity), "WorkflowRunBindingMismatch", "run");
    const step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(step, "UnknownStep", stepKey);
    const state2 = currentAttempt(step), request = state2.prepared?.request;
    requireValue(state2.attempt === attempt && request?.candidate.input.objectKind === "Workflow", "MissingWorkflowFixedRequest", "request");
    const input2 = request.candidate.input;
    requireValue(!isScheduledWorkflowExecutionInput(input2), "WorkflowTypeMismatch", "input");
    requireValue(same23(input2.publication, this.publication) && same23(input2.target, step.definition.target) && same23(request.binding, this.binding(input2.operation, input2.nativeSaveContractHash !== void 0)), "WorkflowFixedRequestMismatch", "request");
    const snapshots = state2.prepared.snapshots;
    requireValue(snapshots.length === 1 && "kind" in snapshots[0].ref, "CatalogSnapshotRequired", "snapshot");
    const ref = snapshots[0].ref;
    requireValue("kind" in ref && same23(ref.allowedScopes, fixedScopes) && same23(input2.allowedScopes, fixedScopes), "WorkflowScopeBindingMismatch", "scopes");
    const original = await restoreCatalogSnapshot(ref, { releaseDirectory: store.directory + "/" + snapshots[0].directory + "/release" }, signal);
    let nodeContext;
    if (input2.builderBindings !== void 0) {
      const readSource = input2.nodeContextSnapshot?.kind === "StandaloneWorkflowNodeSnapshot" ? readStandaloneApprovalWorkflowResources : readCompleteWorkflowResources;
      const source2 = await readSource(original.catalog, fixedScopes, signal);
      requireValue(same23(source2.release, input2.resourceRelease) && same23(source2.builderBindings, input2.builderBindings) && same23(source2.resources, input2.resources), "WorkflowAgentSnapshotMismatch", "restoredWorkflowSource");
      if (input2.operation === "Create") {
        requireValue(input2.preparation.kind === "Create" && input2.nodeContextSnapshot, "WorkflowNodeContextCapabilityRequired", "preparation");
        const { kind: _kind, workspaceId: _workspaceId, appId: _appId, ...target2 } = input2.target;
        const principal = workflowPrincipalFromReads(input2.preparation.reads, target2);
        nodeContext = await this.workflow.restoreNodeContext(input2.nodeContextSnapshot, principal, target2, source2, signal, input2.preparation.input.definitionJson);
      } else if (input2.preparation.kind === "ApprovalDraftEdit") {
        requireValue(input2.nodeContextSnapshot, "WorkflowNodeContextCapabilityRequired", "preparation");
        const { kind: _kind, workspaceId: _workspaceId, appId: _appId, ...target2 } = input2.target;
        nodeContext = await this.workflow.restoreNodeContext(input2.nodeContextSnapshot, input2.preparation.principal, target2, source2, signal, input2.definition.definition, input2.preparation.baseline);
        validateNativeApprovalDefinition(input2.definition.definition, input2.definition.target, input2.preparation.principal, { resources: source2.resources, finalizedContext: workflowNodeFinalizedContext(nodeContext) }, input2.publication, signal, workflowNodeRunValidation(nodeContext, this.dependencies.finalizedValidation));
      }
    }
    if (!input2.builderBindings) {
      for (const resource of input2.resources) {
        const document = await original.catalog.get(resource.relativePath, fixedScopes, signal);
        requireValue(document.content === resource.content && document.contentHash === resource.contentHash, "WorkflowResourceHashMismatch", resource.relativePath);
      }
    }
    const authority = nodeContext && input2.preparation.kind === "Create" ? issueWorkflowExecutionAuthority(input2, nodeContext, this.dependencies.finalizedValidation) : void 0;
    requireValue(same23(request.arguments, workflowExecutionArguments(input2)), "WorkflowFixedRequestMismatch", "request.arguments");
    signal?.throwIfAborted();
    return { run, step, state: state2, request, input: input2, authority };
  }
  async simulationHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const fixed = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(fixed.request.binding.adapterBinding === WORKFLOW_EXECUTION_BINDING, "WorkflowSimulationBindingRequired", "request");
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", fixed.request.binding, connectionOf(this.identity), signal, fixed.authority);
    await this.abortBarrier(store, handoff2.run.revision, signal);
    return { ...handoff2, mode: "WorkflowSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async claimSimulation(store, revision2, action, scopes, signal) {
    const fixedAction = deepFreeze(structuredClone(action));
    const fixed = await this.restorePrepared(store, revision2, fixedAction.stepKey, fixedAction.attempt, scopes, signal);
    requireValue(same23(fixedAction, fixed.state.fileAction), "FileActionMismatch", "action");
    const claim = await store.claimWorkflowSimulation(this.identity, revision2, fixedAction, signal, fixed.authority);
    await this.abortBarrier(store, claim.run.revision, signal);
    return { ...claim, mode: "WorkflowSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async abortBarrier(store, revision2, signal) {
    if (signal?.aborted) {
      const cancelled = await store.cancelRun(this.identity, revision2);
      await store.resume(this.identity, cancelled.revision);
      signal.throwIfAborted();
    }
  }
  async submitHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const fixed = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(fixed.request.binding.adapterBinding === WORKFLOW_NATIVE_SAVE_BINDING, "WorkflowNativeSaveContractRequired", "request");
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", fixed.request.binding, connectionOf(this.identity), signal, fixed.authority);
    await this.abortBarrier(store, handoff2.run.revision, signal);
    return handoff2;
  }
  /** Durable native claim precedes exposure of the one exact registered call. Old simulations remain closed. */
  async dispatchGate(store, revision2, action, scopes, signal) {
    const fixedAction = deepFreeze(structuredClone(action));
    const fixed = await this.restorePrepared(store, revision2, fixedAction.stepKey, fixedAction.attempt, scopes, signal);
    requireValue(fixed.request.binding.adapterBinding === WORKFLOW_NATIVE_SAVE_BINDING, "WorkflowIdentityReceiptUnconfirmed", "transport");
    requireValue(same23(fixedAction, fixed.state.fileAction), "FileActionMismatch", "action");
    const claim = await store.claimNativeDispatch(this.identity, revision2, fixedAction, signal, fixed.authority);
    await this.abortBarrier(store, claim.run.revision, signal);
    return { ...claim, call: { registeredToolName: registeredTool("appbuilder_component_save"), arguments: claim.request.arguments } };
  }
  async acceptResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    const restored = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(restored.request.binding.adapterBinding === WORKFLOW_NATIVE_SAVE_BINDING && same23(fixed.action, restored.state.fileAction), "WorkflowNativeSaveContractRequired", "action");
    return store.acceptReceipt(this.identity, revision2, {
      action: fixed.action,
      outcome: workflowNativeSaveResponse(restored.input, restored.request.requestHash, asJson2(fixed.response))
    });
  }
  async submitOnce(store, revision2, action, call, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes })), callback = call;
    const claim = await this.dispatchGate(store, revision2, fixed.action, fixed.scopes, signal);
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
    return this.acceptResponse(store, run.revision, fixed.action, response2, fixed.scopes);
  }
  async confirmedSource(store, revision2, stepKey, attempt, scopes, signal) {
    const fixed = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    if (fixed.request.binding.adapterBinding !== WORKFLOW_NATIVE_SAVE_BINDING)
      return null;
    return store.confirmedSubmission(this.identity.runId, stepKey, attempt);
  }
  async initializeLifecycle(store, revision2, stepKey, attempt, input2, scopes, signal) {
    requireValue(this.lifecycleEnabled, "WorkflowLifecycleNotInRelease", "release");
    const fixed = deepFreeze(structuredClone({ input: input2, scopes }));
    await this.restorePrepared(store, revision2, stepKey, attempt, fixed.scopes, signal);
    return store.initializeWorkflowLifecycle(this.identity, revision2, stepKey, attempt, fixed.input, signal);
  }
  async lifecycleNext(store, revision2, scopes, signal) {
    requireValue(this.lifecycleEnabled, "WorkflowLifecycleNotInRelease", "release");
    const fixedScopes = deepFreeze([...scopes]), run = await store.loadRun(this.identity.runId), lifecycle = run.workflowLifecycle;
    requireValue(lifecycle, "WorkflowLifecycleUnavailable", "run");
    await this.restorePrepared(store, revision2, lifecycle.sourceStepKey, lifecycle.sourceAttempt, fixedScopes, signal);
    const summary = workflowLifecycleSummary(run);
    if (summary.status !== "Ready")
      return { run, summary, call: null };
    const claim = await store.claimWorkflowLifecycle(this.identity, revision2, signal);
    return { ...claim, summary: workflowLifecycleSummary(claim.run) };
  }
  async acceptLifecycleResponse(store, revision2, actionRef, response2, scopes) {
    requireValue(this.lifecycleEnabled, "WorkflowLifecycleNotInRelease", "release");
    const fixed = deepFreeze(structuredClone({ actionRef, response: response2, scopes })), run = await store.loadRun(this.identity.runId), lifecycle = run.workflowLifecycle;
    requireValue(lifecycle, "WorkflowLifecycleUnavailable", "run");
    await this.restorePrepared(store, revision2, lifecycle.sourceStepKey, lifecycle.sourceAttempt, fixed.scopes);
    return store.acceptWorkflowLifecycleResponse(this.identity, revision2, fixed.actionRef, asJson2(fixed.response));
  }
  /** The host transports exact plugin-generated calls; the original Run owns progress and all raw outcomes. */
  async runLifecycle(store, call, scopes, signal) {
    const fixedScopes = deepFreeze([...scopes]), callback = call;
    while (true) {
      let run = await store.loadRun(this.identity.runId);
      if (signal?.aborted && !run.cancelled)
        run = await store.cancelRun(this.identity, run.revision);
      const next = await this.lifecycleNext(store, run.revision, fixedScopes);
      if (!next.call)
        return { run: next.run, summary: next.summary };
      let raw2;
      try {
        signal?.throwIfAborted();
        raw2 = await callback(next.call, signal);
      } catch {
        raw2 = { isError: true };
      }
      run = await store.loadRun(this.identity.runId);
      if (signal?.aborted && !run.cancelled)
        run = await store.cancelRun(this.identity, run.revision);
      const accepted = await this.acceptLifecycleResponse(store, run.revision, next.call.actionRef, raw2, fixedScopes);
      if (accepted.run.workflowLifecycle.calls.at(-1).result.status === "Pending") {
        try {
          await wait(1e3, void 0, { signal });
        } catch {
        }
      }
    }
  }
  async acceptSimulatedResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    const state2 = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(same23(state2.state.fileAction, fixed.action), "FileActionMismatch", "action");
    const outcome = workflowSimulationResponse(asJson2(fixed.response));
    const accepted = await store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome });
    return { ...accepted, responseHash: contentHash(asJson2(fixed.response)), mode: "WorkflowSimulation", formalIdentity: null };
  }
  /** Test callback only. Once claimed, every outcome stays Unknown; no retries or identity promotion. */
  async runSimulation(store, revision2, action, simulate, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes })), callback = simulate;
    const claim = await this.claimSimulation(store, revision2, fixed.action, fixed.scopes, signal);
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
    return this.acceptSimulatedResponse(store, run.revision, fixed.action, response2, fixed.scopes);
  }
  /** Legacy simulation observation helper; native confirmations use confirmedSource with the retained Store. */
  confirmedWorkflow() {
    return null;
  }
};
function workflowStoreTarget(parent, workflow) {
  return deepFreeze({ kind: "Workflow", workspaceId: parent.workspaceId, appId: parent.appId, ...workflow });
}

// dist/runtime/native-list-workflow-store.js
var NativeListWorkflowStoreAdapter = class {
  identity;
  publication;
  constructor(identity2, release) {
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    const workflow = new NativeWorkflowAdapter(connectionOf(identity2), release);
    requireValue(workflow.publication, "BundleStorePublicationRequired", "release");
    this.publication = workflow.publication;
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "ListWorkflowBundle",
      workflowType: 1,
      storeIntegration: "OriginalLocalStepStore",
      nativeCreate: true,
      localCreatePreparation: true,
      isolatedNativeCreate: true,
      preparation: ["Create", "LayoutRepair", "TriggerTitleUpdate", "DefinitionEdit"],
      wholeBundleAtomicSave: true,
      publication: false,
      runtime: false,
      automaticReplay: false,
      automaticReadback: false
    });
  }
  binding(operation4) {
    return {
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: "list.workflow-bundle",
      operation: operation4 === "Create" ? "create" : "update",
      toolName: "appbuilder_list_object_write",
      adapterBinding: LIST_WORKFLOW_EXECUTION_BINDING,
      contractHash: listWorkflowSaveToolHash
    };
  }
  async parent(store, parent, target2) {
    if (parent.kind !== "StoreParent")
      return;
    const run = await store.loadRun(parent.runId), submitted = await store.confirmedSubmission(parent.runId, parent.stepKey, parent.attempt);
    const step = run.steps.find((s) => s.definition.stepKey === parent.stepKey), state2 = step && currentAttempt(step), request = state2?.prepared?.request;
    requireValue(submitted && step?.definition.objectKind === "ListWorkflowBundle" && same23(step.definition.target, target2) && run.identity.environment === this.identity.environment && run.identity.host === this.identity.host && run.identity.endpoint === this.identity.endpoint && run.identity.connectionIdentity === this.identity.connectionIdentity && parent.runId !== this.identity.runId && parent.requestHash === submitted.requestHash && parent.sourceSchemaHash === submitted.sourceSchemaHash && parent.actionRef === submitted.actionRef && parent.operationId === submitted.operationId && request?.candidate.input.objectKind === "ListWorkflowBundle" && same23(parent.request, request.arguments) && state2?.fileReceipts?.some((r) => r.outcome.result.status === "Succeeded" && same23(r.outcome.bundleResponse?.rawResponse, parent.response)), "BundleStoreParentMismatch", "originalStore");
  }
  async prepareUpdate(store, revision2, stepKey, attempt, catalog, parentApp, target2, preparation, scopes, signal) {
    requireValue(preparation.kind === "DefinitionEdit" || preparation.kind === "LayoutRepair" || preparation.kind === "TriggerTitleUpdate", "BundleStorePreparationModeMismatch", "preparation");
    return this.prepare(store, revision2, stepKey, attempt, catalog, parentApp, target2, preparation, scopes, signal);
  }
  async prepareCreate(store, revision2, stepKey, attempt, catalog, parentApp, target2, preparation, scopes, signal) {
    requireValue(preparation.kind === "Create", "BundleStorePreparationModeMismatch", "preparation");
    return this.prepare(store, revision2, stepKey, attempt, catalog, parentApp, target2, preparation, scopes, signal);
  }
  async prepare(store, revision2, stepKey, attempt, catalog, parentApp, target2, preparation, scopes, signal) {
    signal?.throwIfAborted();
    const fixed = deepFreeze(structuredClone({ parentApp, target: target2, preparation, scopes })), releaseDirectory = catalog.releaseDirectory;
    const lock = catalog.lock, resourceRelease = deepFreeze(structuredClone(lock)), get = catalog.get, verify = catalog.verifyRelease;
    const checkSource = () => {
      signal?.throwIfAborted();
      requireValue(catalog.releaseDirectory === releaseDirectory && catalog.lock === lock && same23(catalog.lock, resourceRelease) && catalog.get === get && catalog.verifyRelease === verify, "BundleStoreCatalogChanged", "catalog");
    };
    checkSource();
    if ("parent" in fixed.preparation)
      await this.parent(store, fixed.preparation.parent, fixed.target);
    checkSource();
    const resources = await listWorkflowBundleResources(catalog, fixed.scopes, signal);
    checkSource();
    const prep = fixed.preparation;
    const triggerId = prep.kind === "TriggerTitleUpdate" ? prep.triggerId : void 0;
    const common = {
      objectKind: "ListWorkflowBundle",
      target: fixed.target,
      parentApp: fixed.parentApp,
      publication: this.publication,
      resourceRelease,
      nativeFactsHash: listWorkflowExecutionFactsHash,
      allowedScopes: [...fixed.scopes],
      resources,
      references: [],
      changedPaths: prep.kind === "DefinitionEdit" ? [
        ...prep.nodes !== void 0 ? ["/childshapes"] : [],
        ...prep.variables !== void 0 ? ["/variables"] : [],
        ...prep.pageurls !== void 0 ? ["/pageurls"] : [],
        ...prep.name === void 0 ? [] : ["/Workflow/Name", ...prep.name.trim() === prep.baseline.Mapping.Title ? [] : ["/Mapping/Title"]],
        ...prep.description === void 0 ? [] : ["/Workflow/Description"],
        ...(prep.triggerConditions ?? []).map((change) => "/Triggers/" + prep.baseline.Triggers.findIndex((t) => t.ID === change.triggerId) + "/Rules/Conditions"),
        ...(prep.triggerEdits ?? []).map((change) => "/Triggers/" + prep.baseline.Triggers.findIndex((t) => t.ID === change.triggerId)),
        ...(prep.addTriggers ?? []).map((_, i) => "/Triggers/" + (prep.baseline.Triggers.length + i))
      ] : prep.kind === "Create" ? ["/WorkflowBundle"] : prep.kind === "LayoutRepair" ? ["/childshapes/0/position", "/childshapes/1/position", "/graphposition"] : ["/Triggers/" + prep.baseline.Triggers.findIndex((t) => t.ID === triggerId) + "/Title"]
    };
    const base2 = fixed.preparation.kind === "Create" ? { ...common, operation: "Create", preparation: fixed.preparation, definition: null } : { ...common, operation: "Update", preparation: fixed.preparation, definition: null };
    const definition = rebuildListWorkflowExecution(base2);
    const input2 = { ...base2, definition }, built = candidate(input2), args = listWorkflowExecutionArguments(input2);
    const ref = await createCatalogSnapshot(catalog, resources.map((r) => r.relativePath), fixed.scopes, signal);
    checkSource();
    requireValue(same23(ref.release, input2.resourceRelease), "BundleStoreCatalogChanged", "catalog");
    signal?.throwIfAborted();
    const request = fixRequest({
      candidate: built,
      binding: this.binding(input2.operation),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([ref.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: listWorkflowSaveToolHash,
        policy: input2.operation === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: input2.changedPaths
      }
    });
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref, releaseDirectory }], signal);
  }
  async restorePrepared(store, revision2, stepKey, attempt, scopes, signal) {
    signal?.throwIfAborted();
    const fixedScopes = deepFreeze([...scopes]), run = await store.loadRun(this.identity.runId);
    requireValue(run.revision === revision2 && same23(run.identity, this.identity), "BundleStoreRunMismatch", "run");
    const step = run.steps.find((s) => s.definition.stepKey === stepKey);
    requireValue(step, "UnknownStep", stepKey);
    const state2 = currentAttempt(step), request = state2.prepared?.request;
    requireValue(state2.attempt === attempt && request?.candidate.input.objectKind === "ListWorkflowBundle", "BundleStoreRequestRequired", "request");
    const input2 = request.candidate.input;
    requireValue(same23(input2.publication, this.publication) && same23(request.binding, this.binding(input2.operation)) && same23(input2.target, step.definition.target) && same23(request.arguments, listWorkflowExecutionArguments(input2)), "BundleStoreFixedRequestMismatch", "request");
    if ("parent" in input2.preparation)
      await this.parent(store, input2.preparation.parent, input2.target);
    const retained3 = state2.prepared.snapshots;
    requireValue(retained3.length === 1 && "kind" in retained3[0].ref, "CatalogSnapshotRequired", "snapshot");
    const ref = retained3[0].ref;
    requireValue("kind" in ref && same23(ref.allowedScopes, fixedScopes) && same23(input2.allowedScopes, fixedScopes), "BundleStoreScopeMismatch", "scopes");
    const original = await restoreCatalogSnapshot(ref, { releaseDirectory: store.directory + "/" + retained3[0].directory + "/release" }, signal);
    for (const r of input2.resources) {
      const d = await original.catalog.get(r.relativePath, fixedScopes, signal);
      requireValue(d.content === r.content && d.contentHash === r.contentHash, "BundleStoreResourceHashMismatch", r.relativePath);
    }
    signal?.throwIfAborted();
    return { run, step, state: state2, request, input: input2 };
  }
  async abortBarrier(store, revision2, signal) {
    if (signal?.aborted) {
      const cancelled = await store.cancelRun(this.identity, revision2);
      await store.resume(this.identity, cancelled.revision);
      signal.throwIfAborted();
    }
  }
  async submitHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const fixed = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", fixed.request.binding, connectionOf(this.identity));
    await this.abortBarrier(store, handoff2.run.revision, signal);
    return handoff2;
  }
  async dispatchGate(store, revision2, action, scopes, signal, _freshBundle) {
    const fixedAction = deepFreeze(structuredClone(action)), fixed = await this.restorePrepared(store, revision2, fixedAction.stepKey, fixedAction.attempt, scopes, signal);
    requireValue(same23(fixedAction, fixed.state.fileAction), "FileActionMismatch", "action");
    const claim = await store.claimNativeDispatch(this.identity, revision2, fixedAction);
    await this.abortBarrier(store, claim.run.revision, signal);
    return { ...claim, call: { registeredToolName: registeredTool("appbuilder_list_object_write"), arguments: claim.request.arguments } };
  }
  async acceptResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    const restored = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(same23(fixed.action, restored.state.fileAction), "FileActionMismatch", "action");
    return store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: listWorkflowSaveResponse(restored.input, asJson2(fixed.response)) });
  }
  async confirmedSource(store, revision2, stepKey, attempt, scopes, signal) {
    const fixed = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    const submitted = await store.confirmedSubmission(this.identity.runId, stepKey, attempt);
    const response2 = fixed.state.fileReceipts?.find((r) => r.outcome.result.status === "Succeeded")?.outcome.bundleResponse;
    if (!submitted || !response2)
      return null;
    return deepFreeze({
      kind: "StoreParent",
      runId: this.identity.runId,
      stepKey,
      attempt,
      requestHash: submitted.requestHash,
      sourceSchemaHash: submitted.sourceSchemaHash,
      actionRef: submitted.actionRef,
      operationId: submitted.operationId,
      request: fixed.input.definition.request,
      response: response2.rawResponse
    });
  }
  async submitOnce(store, revision2, action, call, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes }));
    const claim = await this.dispatchGate(store, revision2, fixed.action, fixed.scopes, signal);
    let response2;
    try {
      signal?.throwIfAborted();
      response2 = await call(claim.request, signal);
    } catch {
      response2 = { isError: true };
    }
    let run = await store.loadRun(this.identity.runId);
    if (signal?.aborted && !run.cancelled)
      run = await store.cancelRun(this.identity, run.revision);
    return this.acceptResponse(store, run.revision, fixed.action, response2, fixed.scopes);
  }
};
function listWorkflowStoreTarget(parent, target2) {
  return deepFreeze({ ...target2, kind: "ListWorkflow", workspaceId: parent.workspaceId, appId: parent.appId });
}

// dist/runtime/native-scheduled-workflow-store.js
var NativeScheduledWorkflowStoreAdapter = class {
  identity;
  publication;
  workflow;
  constructor(identity2, publication2) {
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    this.workflow = new NativeScheduledWorkflowAdapter(connectionOf(identity2), void 0, publication2);
    requireValue(this.workflow.publication, "ScheduledPublicationRequired", "verifiedPluginRelease");
    this.publication = this.workflow.publication;
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "workflow.scheduled",
      workflowType: 3,
      storeIntegration: "OriginalLocalStepStore",
      preparation: ["CarrierRename", "CreateProductBody", "IndependentCarrierRename"],
      createPreparation: true,
      definitionAuthority: "ProductSchemaOnly",
      restoreOriginals: true,
      localSimulationOnce: true,
      nativeSubmit: false,
      disabledDraft: { nativeSubmit: true, saveContractHash: scheduledDraftContractHash, ownCreateBoundRename: true },
      formalIdentity: null,
      publication: false,
      enablement: false,
      automaticReadback: false,
      automaticReplay: false,
      nativeBlockers: ["AUTO-011", "AUTO-012"]
    });
  }
  binding(operation4 = "update", construction = false, nativeDraft = false) {
    return deepFreeze({
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: "workflow.scheduled",
      operation: operation4,
      toolName: "appbuilder_component_save",
      contractHash: scheduledWorkflowSaveToolHash,
      adapterBinding: nativeDraft ? SCHEDULED_WORKFLOW_DRAFT_BINDING : construction ? SCHEDULED_WORKFLOW_CONSTRUCTION_BINDING : SCHEDULED_WORKFLOW_EXECUTION_BINDING
    });
  }
  async prepareRename(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory;
    const context = await this.workflow.prepareNativeRenameContext(catalog, fixed.input, fixed.scopes, signal);
    const target2 = { kind: "Workflow", workspaceId: fixed.parentApp.workspaceId, appId: fixed.parentApp.appId, ...fixed.input.target };
    const execution = {
      objectKind: "Workflow",
      operation: "Update",
      target: target2,
      parentApp: fixed.parentApp,
      definition: context.candidate,
      preparation: { kind: "ScheduledRename", baseline: fixed.input.baseline, name: fixed.input.name },
      publication: this.publication,
      resourceRelease: context.release,
      nativeFactsHash: scheduledNativeContractHash,
      allowedScopes: [...fixed.scopes],
      resources: context.source.resources,
      references: [],
      changedPaths: ["/Name"]
    };
    const built = candidate(execution), args = scheduledWorkflowExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, context.source.resources.map((r) => r.relativePath), fixed.scopes, signal);
    requireValue(same23(snapshot.release, context.release) && catalog.releaseDirectory === releaseDirectory, "ScheduledCatalogSourceChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: scheduledWorkflowSaveToolHash,
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: ["/Name"]
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async prepareCreate(store, revision2, stepKey, attempt, catalog, parentApp, input2, reads, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, reads, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, reads, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const context = await this.workflow.prepareNativeCreateContext(catalog, fixed.input, fixed.reads, fixed.scopes, signal);
    requireValue(catalog.get === get, "ScheduledCatalogEntryChanged", "catalog.get");
    return this.prepareConstruction(store, revision2, stepKey, attempt, catalog, fixed.parentApp, context, fixed.scopes, releaseDirectory, get, signal);
  }
  async prepareCarrierRename(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const context = await this.workflow.prepareNativeCarrierRenameContext(catalog, fixed.input, fixed.scopes, signal);
    requireValue(catalog.get === get, "ScheduledCatalogEntryChanged", "catalog.get");
    return this.prepareConstruction(store, revision2, stepKey, attempt, catalog, fixed.parentApp, context, fixed.scopes, releaseDirectory, get, signal);
  }
  async prepareConstruction(store, revision2, stepKey, attempt, catalog, parentApp, context, scopes, releaseDirectory, get, signal) {
    const target2 = { kind: "Workflow", workspaceId: parentApp.workspaceId, appId: parentApp.appId, ...context.candidate.target };
    const created = context.source.kind === "ScheduledCreate";
    const execution = {
      objectKind: "Workflow",
      operation: created ? "Create" : "Update",
      target: target2,
      parentApp,
      definition: context.candidate,
      preparation: context.source.kind === "ScheduledCreate" ? { kind: "ScheduledCreate", source: context.source.input, reads: asJson2(context.source.reads) } : { kind: "ScheduledCarrierRename", source: context.source.input },
      publication: this.publication,
      resourceRelease: context.release,
      nativeFactsHash: scheduledConstructionFactsHash,
      allowedScopes: [...scopes],
      resources: context.source.resources,
      references: [],
      changedPaths: created ? ["/definition"] : ["/Name"]
    };
    const built = candidate(execution), args = workflowExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, context.source.resources.map((r) => r.relativePath), scopes, signal);
    requireValue(same23(snapshot.release, context.release) && catalog.releaseDirectory === releaseDirectory && catalog.get === get, "ScheduledCatalogSourceChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(created ? "create" : "update", true),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: scheduledWorkflowSaveToolHash,
        policy: created ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async restorePrepared(store, revision2, stepKey, attempt, scopes, signal) {
    signal?.throwIfAborted();
    const fixedScopes = scheduledWorkflowScopes(scopes, signal);
    const request = await store.restoreFixedRequest(this.identity, revision2, stepKey, attempt, signal), input2 = request.candidate.input;
    requireValue(input2.objectKind === "Workflow" && input2.target.workflowType === 3, "ScheduledFixedRequestMismatch", "kind");
    requireValue(input2.preparation.kind !== "ScheduledDraftEdit", "WorkflowDraftEditDedicatedHostRequired", "preparation");
    requireValue(same23(request.binding, this.binding(input2.operation === "Create" ? "create" : "update", input2.preparation.kind !== "ScheduledRename", isNativeScheduledDraftInput(input2))) && same23(input2.publication, this.publication) && same23(input2.allowedScopes, fixedScopes) && same23(request.arguments, workflowExecutionArguments(input2)), "ScheduledFixedRequestMismatch", "request");
    if (isNativeScheduledDraftInput(input2))
      await this.checkOwnCreate(store, input2);
    signal?.throwIfAborted();
    return request;
  }
  async simulationHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
    return { ...handoff2, mode: "WorkflowSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async claimSimulation(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    signal?.throwIfAborted();
    const claim = await store.claimWorkflowSimulation(this.identity, revision2, fixed, signal);
    signal?.throwIfAborted();
    return { ...claim, mode: "WorkflowSimulation", nativeSubmit: false, formalIdentity: null };
  }
  /** Explicit local fixture observation. Late acknowledgements are retained even after caller cancellation. */
  async acceptSimulatedResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    const run = await store.loadRun(this.identity.runId), step = run.steps.find((s) => s.definition.stepKey === fixed.action.stepKey);
    requireValue(step && same23(currentAttempt(step).fileAction, fixed.action), "FileActionMismatch", "action");
    const result = await store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: workflowSimulationResponse(asJson2(fixed.response)) });
    return { ...result, mode: "WorkflowSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async dispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    requireValue(false, "ScheduledSaveContractUnconfirmed", "Type3Draft/rootMapping/formalIdentityReceipt");
  }
  async prepareDraftCreate(store, revision2, stepKey, attempt, catalog, parentApp, input2, reads, allocation, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, reads, allocation, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, reads, allocation, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const resources = await scheduledWorkflowDraftResources(catalog, fixed.scopes, signal);
    const { nodeIds, ...createInput } = fixed.input.input;
    const prepared2 = prepareScheduledWorkflow({ ...fixed.input.input, resources });
    const graph = prepared2.definition.definitionJson;
    const source2 = graph.graphposition === void 0 ? { ...fixed.input, input: { ...createInput, definitionJson: { ...graph, graphposition: approvalWorkflowInitialViewport(graph.childshapes) } } } : fixed.input;
    const definition = prepareScheduledDraftCreate(source2, fixed.allocation, this.publication, resources, signal);
    return this.prepareDraft(store, revision2, stepKey, attempt, catalog, fixed.parentApp, definition, { kind: "ScheduledCreate", source: source2, reads: asJson2(fixed.reads) }, { allocation: fixed.allocation }, resources, fixed.scopes, releaseDirectory, get, signal);
  }
  async prepareDraftRename(store, revision2, stepKey, attempt, catalog, parentApp, input2, confirmedCreate, baselineRead, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, confirmedCreate, baselineRead, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, confirmedCreate, baselineRead, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const resources = await scheduledWorkflowDraftResources(catalog, fixed.scopes, signal);
    const definition = prepareScheduledDraftRename(fixed.input, asJson2(fixed.baselineRead), this.publication, resources, signal);
    return this.prepareDraft(store, revision2, stepKey, attempt, catalog, fixed.parentApp, definition, { kind: "ScheduledCarrierRename", source: fixed.input }, { confirmedCreate: fixed.confirmedCreate, baselineRead: asJson2(fixed.baselineRead) }, resources, fixed.scopes, releaseDirectory, get, signal);
  }
  async prepareDraft(store, revision2, stepKey, attempt, catalog, parentApp, definition, preparation, identity2, resources, scopes, releaseDirectory, get, signal) {
    const binding2 = captureCatalogLock(catalog, "ScheduledCatalogSourceChanged", signal);
    const created = definition.operation === "Create";
    const execution = {
      objectKind: "Workflow",
      operation: created ? "Create" : "Update",
      target: { kind: "Workflow", workspaceId: parentApp.workspaceId, appId: parentApp.appId, ...definition.target },
      parentApp,
      definition,
      preparation,
      publication: this.publication,
      resourceRelease: binding2.release,
      nativeFactsHash: scheduledConstructionFactsHash,
      scheduledDraftContractHash,
      ...identity2,
      resources,
      allowedScopes: [...scopes],
      references: [],
      changedPaths: created ? ["/definition"] : ["/Name"]
    };
    await this.checkOwnCreate(store, execution);
    signal?.throwIfAborted();
    const built = candidate(execution), args = workflowExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, resources.map((r) => r.relativePath), scopes, signal);
    binding2.check();
    requireValue(same23(snapshot.release, binding2.release) && catalog.releaseDirectory === releaseDirectory && catalog.get === get, "ScheduledCatalogSourceChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(created ? "create" : "update", true, true),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: scheduledWorkflowSaveToolHash,
        policy: created ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async checkOwnCreate(store, input2) {
    if (input2.operation === "Create")
      return;
    const parent = input2.confirmedCreate;
    requireValue(parent && input2.preparation.kind === "ScheduledCarrierRename", "ScheduledOwnCreateRequired", "parent");
    const own = await store.confirmedSubmission(this.identity.runId, parent.stepKey, parent.attempt);
    requireValue(own && same23(own.identity, this.identity), "ScheduledOwnCreateRequired", "identity");
    validateScheduledDraftParent(input2, own);
  }
  async draftHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeScheduledDraftInput(request.candidate.input), "ScheduledDraftContractRequired", "input");
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
  }
  async draftDispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes }));
    const request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes, signal);
    requireValue(isNativeScheduledDraftInput(request.candidate.input), "ScheduledDraftContractRequired", "input");
    const claim = await store.claimNativeDispatch(this.identity, revision2, fixed.action, signal);
    signal?.throwIfAborted();
    return { ...claim, call: { registeredToolName: registeredTool("appbuilder_component_save"), arguments: claim.request.arguments } };
  }
  async acceptDraftResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    const request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(isNativeScheduledDraftInput(request.candidate.input), "ScheduledDraftContractRequired", "input");
    return store.acceptReceipt(this.identity, revision2, {
      action: fixed.action,
      outcome: scheduledDraftSaveResponse(request.candidate.input, request.requestHash, asJson2(fixed.response))
    });
  }
  async submitDraftOnce(store, revision2, action, call, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes })), callback = call;
    const claim = await this.draftDispatchGate(store, revision2, fixed.action, fixed.scopes, signal);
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
    if (!isNativeScheduledDraftInput(request.candidate.input))
      return null;
    return store.confirmedSubmission(this.identity.runId, stepKey, attempt);
  }
  confirmedWorkflow() {
    return null;
  }
};

// dist/runtime/native-data-report-store.js
var NativeDataReportStoreAdapter = class {
  identity;
  publication;
  report;
  constructor(identity2, release) {
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    this.publication = captureAppPluginPublication(release);
    this.report = new NativeDataReportAdapter(connectionOf(identity2));
    requireValue(this.publication.host === identity2.host && this.publication.environment === identity2.environment && this.publication.endpoint === identity2.endpoint, "DataReportStorePublicationMismatch", "identity/publication");
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "report.data",
      storeIntegration: "OriginalLocalStepStore",
      preparation: ["FiniteUpdate"],
      parentConstruction: { create: true, independentNameOnlyUpdate: true, binding: DATA_REPORT_PARENT_BINDING },
      nativeDraft: { binding: DATA_REPORT_DRAFT_BINDING, nativeCreate: true, nativeSubmit: true, formalIdentity: "OwnCompletedDataReportSave", publisherInvocation: false, savedPublicationState: "Unconfirmed", initialLoadMayOccurOnSave: true, initialLoadOnPublish: true },
      restoreOriginals: true,
      localSimulationOnce: true,
      nativeCreate: false,
      nativeSubmit: false,
      formalIdentity: null,
      automaticReadback: false,
      automaticReplay: false,
      nativeBlockers: ["LegacyOfflineBinding"]
    });
  }
  binding(input2) {
    return deepFreeze({
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: "report.data",
      operation: input2?.operation === "Create" ? "create" : "update",
      toolName: "appbuilder_component_save",
      contractHash: dataReportSaveToolHash,
      adapterBinding: input2 ? dataReportExecutionBinding(input2) : DATA_REPORT_EXECUTION_BINDING
    });
  }
  async prepareDraft(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get;
    const resources = await dataReportDraftResources(catalog, fixed.scopes, signal), definition = prepareDataReportDraft(fixed.input, resources);
    const execution = {
      objectKind: "DataReport",
      operation: definition.operation,
      target: {
        kind: "DataReport",
        workspaceId: fixed.parentApp.workspaceId,
        appId: fixed.parentApp.appId,
        ...definition.target
      },
      parentApp: fixed.parentApp,
      definition,
      preparation: definition.domain,
      publication: this.publication,
      resourceRelease: catalog.lock,
      nativeFactsHash: dataReportNativeFactsHash,
      allowedScopes: [...fixed.scopes],
      resources,
      references: [],
      changedPaths: definition.domain.diff.map((d) => d.path)
    };
    if (fixed.input.kind === "DataReportDraftRename") {
      const p = fixed.input.confirmedCreate, own = await store.confirmedSubmission(this.identity.runId, p.stepKey, p.attempt);
      requireValue(own && same23(own.identity, this.identity), "DataReportDraftOwnCreateRequired", "identity");
      validateDataReportDraftParent(execution, own);
    }
    signal?.throwIfAborted();
    const built = candidate(execution), args = dataReportExecutionArguments(execution), snapshot = await createCatalogSnapshot(catalog, resources.map((r) => r.relativePath), fixed.scopes, signal);
    requireValue(same23(snapshot.release, execution.resourceRelease) && catalog.releaseDirectory === releaseDirectory && catalog.get === get, "DataReportDraftCatalogChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(execution),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: dataReportSaveToolHash,
        policy: definition.operation === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async draftHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeDataReportDraftInput(request.candidate.input), "DataReportDraftContractRequired", "input");
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
  }
  async draftDispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes })), request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes, signal);
    requireValue(isNativeDataReportDraftInput(request.candidate.input), "DataReportDraftContractRequired", "input");
    const claim = await store.claimNativeDispatch(this.identity, revision2, fixed.action, signal);
    signal?.throwIfAborted();
    return {
      ...claim,
      call: {
        registeredToolName: registeredTool("appbuilder_component_save"),
        arguments: claim.request.arguments
      }
    };
  }
  async acceptDraftResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes })), request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(isNativeDataReportDraftInput(request.candidate.input), "DataReportDraftContractRequired", "input");
    return store.acceptReceipt(this.identity, revision2, {
      action: fixed.action,
      outcome: dataReportDraftSaveResponse(request.candidate.input, request.requestHash, asJson2(fixed.response))
    });
  }
  async confirmedDraft(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeDataReportDraftInput(request.candidate.input), "DataReportDraftContractRequired", "input");
    return store.confirmedSubmission(this.identity.runId, stepKey, attempt);
  }
  async prepareParent(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory, get = catalog.get, release = structuredClone(catalog.lock);
    const context = await this.report.prepareParentContext(catalog, fixed.input, fixed.scopes, signal);
    const execution = {
      objectKind: "DataReport",
      operation: context.candidate.operation,
      target: { kind: "DataReport", workspaceId: fixed.parentApp.workspaceId, appId: fixed.parentApp.appId, ...context.candidate.target },
      parentApp: fixed.parentApp,
      definition: context.candidate,
      preparation: context.candidate.domain,
      publication: this.publication,
      resourceRelease: context.release,
      nativeFactsHash: dataReportNativeFactsHash,
      allowedScopes: [...fixed.scopes],
      resources: context.candidate.domain.resources,
      references: [],
      changedPaths: context.candidate.domain.diff.map((d) => d.path)
    };
    const built = candidate(execution), args = dataReportExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, execution.resources.map((r) => r.relativePath), fixed.scopes, signal);
    requireValue(same23(snapshot.release, release) && same23(release, context.release) && catalog.releaseDirectory === releaseDirectory && catalog.get === get, "DataReportCatalogEntryChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(execution),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: dataReportSaveToolHash,
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async prepareUpdate(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), releaseDirectory = catalog.releaseDirectory;
    const context = await this.report.prepareNativeUpdateContext(catalog, fixed.input, fixed.scopes, signal);
    const target2 = { kind: "DataReport", workspaceId: fixed.parentApp.workspaceId, appId: fixed.parentApp.appId, ...context.candidate.target };
    const execution = {
      objectKind: "DataReport",
      operation: "Update",
      target: target2,
      parentApp: fixed.parentApp,
      definition: context.candidate,
      preparation: context.preparation.candidate,
      publication: this.publication,
      resourceRelease: context.preparation.release,
      nativeFactsHash: dataReportNativeFactsHash,
      allowedScopes: [...fixed.scopes],
      resources: context.preparation.candidate.resources,
      references: [],
      changedPaths: context.preparation.candidate.diff.map((d) => d.path)
    };
    const built = candidate(execution), args = dataReportExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, execution.resources.map((r) => r.relativePath), fixed.scopes, signal);
    requireValue(same23(snapshot.release, execution.resourceRelease) && catalog.releaseDirectory === releaseDirectory, "DataReportCatalogEntryChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: dataReportSaveToolHash,
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    return store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
  }
  async restorePrepared(store, revision2, stepKey, attempt, scopes, signal) {
    const fixedScopes = dataReportScopes(scopes, signal), request = await store.restoreFixedRequest(this.identity, revision2, stepKey, attempt, signal), input2 = request.candidate.input;
    requireValue(input2.objectKind === "DataReport" && same23(request.binding, this.binding(input2)) && same23(input2.publication, this.publication) && same23(input2.allowedScopes, fixedScopes) && same23(request.arguments, dataReportExecutionArguments(input2)), "DataReportStoreRequestMismatch", "request");
    if (isNativeDataReportDraftInput(input2) && input2.definition.construction.kind === "DataReportDraftRename") {
      const p = input2.definition.construction.confirmedCreate, own = await store.confirmedSubmission(this.identity.runId, p.stepKey, p.attempt);
      requireValue(own && same23(own.identity, this.identity), "DataReportDraftOwnCreateRequired", "identity");
      validateDataReportDraftParent(input2, own);
    }
    signal?.throwIfAborted();
    return request;
  }
  async simulationHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
    signal?.throwIfAborted();
    return { ...handoff2, mode: "DataReportSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async claimSimulation(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    const claimed = await store.claimDataReportSimulation(this.identity, revision2, fixed, signal);
    signal?.throwIfAborted();
    return { ...claimed, mode: "DataReportSimulation", nativeSubmit: false, formalIdentity: null };
  }
  /** Explicit local fixture observation; a late response does not become native acceptance. */
  async acceptSimulatedResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    const result = await store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: dataReportSimulationResponse(asJson2(parseMcpBody(fixed.response))) });
    return { ...result, mode: "DataReportSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async dispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    requireValue(false, "DataReportSaveUnconfirmed", "safeParentCarrier/formalDataReportReceipt");
  }
};

// dist/runtime/native-dashboard-store.js
var NativeDashboardStoreAdapter = class {
  identity;
  publication;
  report;
  constructor(identity2, release) {
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    this.publication = captureAppPluginPublication(release);
    this.report = new NativeDashboardAdapter(connectionOf(identity2));
    requireValue(this.publication.host === identity2.host && this.publication.environment === identity2.environment && this.publication.endpoint === identity2.endpoint, "DashboardStorePublicationMismatch", "identity/publication");
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: "dashboard.page",
      storeIntegration: "OriginalLocalStepStore",
      preparation: ["FiniteUpdate"],
      restoreOriginals: true,
      localSimulationOnce: true,
      nativeCreate: false,
      nativeSubmit: false,
      formalIdentity: null,
      automaticReadback: false,
      automaticReplay: false,
      nativeBlockers: ["AUTO-017", "AUTO-018"],
      nativeSave: { binding: DASHBOARD_SAVE_BINDING, nativeCreate: true, nativeSubmit: true, structuralUpdate: false, formalIdentity: "OwnCompletedDashboardSave", publicationRequired: false, queriesOnPageOpen: true }
    });
  }
  binding(input2) {
    return deepFreeze({
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: "dashboard.page",
      operation: input2?.operation.toLowerCase() ?? "update",
      toolName: "appbuilder_component_save",
      contractHash: dashboardSaveToolHash,
      adapterBinding: input2 ? dashboardExecutionBinding(input2) : DASHBOARD_EXECUTION_BINDING
    });
  }
  async prepareSave(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const captured = structuredClone({ parentApp, input: input2, scopes });
    requireValue(captured.input.intent.nativeActionStep === void 0 || captured.input.intent.nativeActionStep === true, "DashboardSaveIntentInvalid", "nativeActionStep");
    requireValue(captured.input.intent.stateExpression === void 0 || captured.input.intent.stateExpression === "SingleVariable", "DashboardSaveIntentInvalid", "stateExpression");
    if (captured.input.intent.create.source !== null && captured.input.intent.create.page === void 0) {
      captured.input.intent.nativeActionStep = true;
      captured.input.intent.stateExpression = "SingleVariable";
    }
    const fixed = deepFreeze(captured), releaseDirectory = catalog.releaseDirectory, get = catalog.get, entry = captureDashboardCatalogEntry(catalog, signal);
    const resources = await dashboardPageResources(catalog, fixed.scopes, signal, fixed.input.intent.create.page, fixed.input.kind === "DashboardSaveUpdate" ? fixed.input.edits : void 0), definition = prepareDashboardSave(fixed.input, resources);
    const execution = {
      objectKind: "Dashboard",
      operation: definition.operation,
      target: {
        kind: "Dashboard",
        workspaceId: fixed.parentApp.workspaceId,
        appId: fixed.parentApp.appId,
        ...definition.target
      },
      parentApp: fixed.parentApp,
      definition,
      preparation: definition.domain,
      publication: this.publication,
      resourceRelease: catalog.lock,
      nativeFactsHash: dashboardNativeFactsHash2,
      allowedScopes: [...fixed.scopes],
      resources,
      references: [],
      changedPaths: definition.domain.changedPaths
    };
    if (fixed.input.kind === "DashboardSaveUpdate") {
      const p = fixed.input.confirmedCreate, own = await store.confirmedSubmission(this.identity.runId, p.stepKey, p.attempt);
      requireValue(own && same23(own.identity, this.identity), "DashboardSaveOwnCreateRequired", "identity");
      const b = fixed.input.baselineParent, prior = b ? await store.confirmedSubmission(this.identity.runId, b.stepKey, b.attempt) : void 0;
      requireValue(!prior || same23(prior.identity, this.identity), "DashboardSaveOwnBaselineMismatch", "identity");
      validateDashboardSaveParent(execution, own, prior);
    }
    entry.check();
    const built = candidate(execution), args = dashboardExecutionArguments(execution), snapshot = await createCatalogSnapshot(catalog, resources.map((r) => r.relativePath), fixed.scopes, signal);
    requireValue(same23(snapshot.release, execution.resourceRelease) && catalog.releaseDirectory === releaseDirectory && catalog.get === get, "DashboardSaveCatalogChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(execution),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: dashboardSaveToolHash,
        policy: definition.operation === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    entry.check();
    const run = await store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
    entry.check();
    return run;
  }
  async saveHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeDashboardSaveInput(request.candidate.input), "DashboardSaveContractRequired", "input");
    requireValue(request.candidate.input.definition.nativeSubmit, "DashboardStructuralSaveReceiptUnsupported", "native receipt");
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
  }
  async saveDispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes })), request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes, signal);
    requireValue(isNativeDashboardSaveInput(request.candidate.input), "DashboardSaveContractRequired", "input");
    const claim = await store.claimNativeDispatch(this.identity, revision2, fixed.action, signal);
    signal?.throwIfAborted();
    return {
      ...claim,
      call: {
        registeredToolName: registeredTool("appbuilder_component_save"),
        arguments: claim.request.arguments
      }
    };
  }
  async acceptSaveResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes })), request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(isNativeDashboardSaveInput(request.candidate.input), "DashboardSaveContractRequired", "input");
    return store.acceptReceipt(this.identity, revision2, {
      action: fixed.action,
      outcome: dashboardSaveResponse(request.candidate.input, request.requestHash, asJson2(fixed.response))
    });
  }
  async confirmedSave(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeDashboardSaveInput(request.candidate.input), "DashboardSaveContractRequired", "input");
    return store.confirmedSubmission(this.identity.runId, stepKey, attempt);
  }
  async prepareUpdate(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), entry = captureDashboardCatalogEntry(catalog, signal), releaseDirectory = catalog.releaseDirectory;
    const context = await this.report.prepareNativeUpdateContext(catalog, fixed.input, fixed.scopes, signal);
    entry.check();
    const target2 = { kind: "Dashboard", workspaceId: fixed.parentApp.workspaceId, appId: fixed.parentApp.appId, ...context.candidate.target };
    const execution = {
      objectKind: "Dashboard",
      operation: "Update",
      target: target2,
      parentApp: fixed.parentApp,
      definition: context.candidate,
      preparation: context.preparation.candidate,
      publication: this.publication,
      resourceRelease: context.preparation.release,
      nativeFactsHash: dashboardNativeFactsHash2,
      allowedScopes: [...fixed.scopes],
      resources: context.preparation.candidate.resources,
      references: [],
      changedPaths: context.preparation.candidate.diff.map((d) => d.path)
    };
    const built = candidate(execution), args = dashboardExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, execution.resources.map((r) => r.relativePath), fixed.scopes, signal);
    entry.check();
    requireValue(same23(snapshot.release, execution.resourceRelease) && catalog.releaseDirectory === releaseDirectory, "DashboardCatalogEntryChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: dashboardSaveToolHash,
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    entry.check();
    const run = await store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
    entry.check();
    return run;
  }
  async restorePrepared(store, revision2, stepKey, attempt, scopes, signal) {
    const fixedScopes = dashboardScopes(scopes, signal), request = await store.restoreFixedRequest(this.identity, revision2, stepKey, attempt, signal), input2 = request.candidate.input;
    requireValue(input2.objectKind === "Dashboard" && same23(request.binding, this.binding(input2)) && same23(input2.publication, this.publication) && same23(input2.allowedScopes, fixedScopes) && same23(request.arguments, dashboardExecutionArguments(input2)), "DashboardStoreRequestMismatch", "request");
    if (isNativeDashboardSaveInput(input2) && input2.definition.construction.kind === "DashboardSaveUpdate") {
      const p = input2.definition.construction.confirmedCreate, own = await store.confirmedSubmission(this.identity.runId, p.stepKey, p.attempt);
      requireValue(own && same23(own.identity, this.identity), "DashboardSaveOwnCreateRequired", "identity");
      const b = input2.definition.construction.baselineParent, prior = b ? await store.confirmedSubmission(this.identity.runId, b.stepKey, b.attempt) : void 0;
      requireValue(!prior || same23(prior.identity, this.identity), "DashboardSaveOwnBaselineMismatch", "identity");
      validateDashboardSaveParent(input2, own, prior);
    }
    signal?.throwIfAborted();
    return request;
  }
  async simulationHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
    signal?.throwIfAborted();
    return { ...handoff2, mode: "DashboardSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async claimSimulation(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    const claimed = await store.claimDashboardSimulation(this.identity, revision2, fixed, signal);
    signal?.throwIfAborted();
    return { ...claimed, mode: "DashboardSimulation", nativeSubmit: false, formalIdentity: null };
  }
  /** Explicit local fixture observation; a late response does not become native acceptance. */
  async acceptSimulatedResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    const result = await store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: dashboardSimulationResponse(asJson2(parseMcpBody(fixed.response))) });
    return { ...result, mode: "DashboardSimulation", nativeSubmit: false, formalIdentity: null };
  }
  async dispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    requireValue(false, "DashboardSaveUnconfirmed", "safePageCarrier/formalDashboardReceipt");
  }
};

// dist/runtime/native-akagent-store.js
var AkAgentStoreAdapter = class {
  agentKind;
  identity;
  publication;
  constructor(agentKind, identity2, release) {
    this.agentKind = agentKind;
    checkIdentity(identity2);
    this.identity = deepFreeze(structuredClone(identity2));
    this.publication = captureAppPluginPublication(release);
    if (agentKind === "AIAgent")
      new NativeAgentAdapter(connectionOf(identity2));
    else
      new NativeCopilotAdapter(connectionOf(identity2));
    requireValue(this.publication.host === identity2.host && this.publication.environment === identity2.environment && this.publication.endpoint === identity2.endpoint, "AkAgentStorePublicationMismatch", "identity/publication");
    Object.freeze(this);
  }
  capabilities() {
    return deepFreeze({
      object: akAgentObjectId(this.agentKind),
      agentKind: this.agentKind,
      storeIntegration: "OriginalLocalStepStore",
      preparation: ["FiniteUpdate"],
      restoreOriginals: true,
      localSimulationOnce: true,
      nativeCreate: false,
      nativeSubmit: false,
      formalIdentity: null,
      automaticReadback: false,
      automaticReplay: false,
      nativeBlockers: ["AUTO-020", "AUTO-021"],
      nativeSave: { available: true, binding: AKAGENT_SAVE_BINDINGS[this.agentKind], nativeCreate: true, nativeSubmit: true, formalIdentity: "OwnCompletedAkAgentSave" }
    });
  }
  binding(input2) {
    return deepFreeze({
      environment: this.identity.environment,
      host: this.identity.host,
      objectId: akAgentObjectId(this.agentKind),
      operation: input2?.operation.toLowerCase() ?? "update",
      toolName: "appbuilder_component_save",
      contractHash: akAgentSaveToolHash,
      adapterBinding: input2 ? akAgentExecutionBinding(input2) : AKAGENT_EXECUTION_BINDINGS[this.agentKind]
    });
  }
  async prepareSave(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), entry = captureAkAgentCatalogEntry(catalog, signal), releaseDirectory = catalog.releaseDirectory;
    const resources = await akAgentResources(catalog, fixed.scopes, signal), definition = prepareAkAgentSave(fixed.input, resources);
    requireValue(definition.agentKind === this.agentKind, "AkAgentSaveKindMismatch", "kind");
    const execution = {
      objectKind: this.agentKind,
      operation: definition.operation,
      target: { kind: this.agentKind, workspaceId: fixed.parentApp.workspaceId, ...definition.target },
      parentApp: fixed.parentApp,
      definition,
      preparation: definition.domain,
      publication: this.publication,
      resourceRelease: catalog.lock,
      nativeFactsHash: akAgentNativeFactsHash,
      allowedScopes: [...fixed.scopes],
      resources,
      references: [],
      changedPaths: definition.domain.changedPaths
    };
    if (fixed.input.kind === "AkAgentSaveUpdate") {
      const p = fixed.input, own = await store.confirmedSubmission(this.identity.runId, p.confirmedCreate.stepKey, p.confirmedCreate.attempt);
      const b = p.baselineParent, prior = b ? await store.confirmedSubmission(this.identity.runId, b.stepKey, b.attempt) : void 0;
      requireValue(own && same23(own.identity, this.identity) && (!prior || same23(prior.identity, this.identity)), "AkAgentSaveOwnParentMismatch", "identity");
      validateAkAgentSaveParent(execution, own, prior);
    }
    entry.check();
    const built = candidate(execution), args = anyAkAgentExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, resources.map((r) => r.relativePath), fixed.scopes, signal);
    entry.check();
    requireValue(same23(snapshot.release, execution.resourceRelease) && catalog.releaseDirectory === releaseDirectory, "AkAgentSaveCatalogChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(execution),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: akAgentSaveToolHash,
        policy: execution.operation === "Create" ? "ProductStrict" : "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    signal?.throwIfAborted();
    entry.check();
    const run = await store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
    entry.check();
    return run;
  }
  async saveHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeAkAgentSaveInput(request.candidate.input), "AkAgentSaveContractRequired", "input");
    return store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
  }
  async saveDispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone({ action, scopes }));
    const request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes, signal);
    requireValue(isNativeAkAgentSaveInput(request.candidate.input), "AkAgentSaveContractRequired", "input");
    const claim = await store.claimNativeDispatch(this.identity, revision2, fixed.action, signal);
    signal?.throwIfAborted();
    return { ...claim, call: { registeredToolName: registeredTool("appbuilder_component_save"), arguments: claim.request.arguments } };
  }
  async acceptSaveResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    const request = await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    requireValue(isNativeAkAgentSaveInput(request.candidate.input), "AkAgentSaveContractRequired", "input");
    return store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: akAgentSaveResponse(request.candidate.input, request.requestHash, asJson2(fixed.response)) });
  }
  async confirmedSave(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    requireValue(isNativeAkAgentSaveInput(request.candidate.input), "AkAgentSaveContractRequired", "input");
    return store.confirmedSubmission(this.identity.runId, stepKey, attempt);
  }
  async prepareUpdate(store, revision2, stepKey, attempt, catalog, parentApp, input2, scopes, signal) {
    signal?.throwIfAborted();
    assertJson({ parentApp, input: input2, scopes });
    const fixed = deepFreeze(structuredClone({ parentApp, input: input2, scopes })), entry = captureAkAgentCatalogEntry(catalog, signal), releaseDirectory = catalog.releaseDirectory;
    requireValue(fixed.input.kind === this.agentKind, "AkAgentKindInvalid", "input");
    const connection3 = connectionOf(this.identity);
    const preparation = this.agentKind === "AIAgent" ? await new NativeAgentAdapter(connection3).prepareUpdateSnapshot(catalog, fixed.input, fixed.scopes, signal) : await new NativeCopilotAdapter(connection3).prepareUpdateSnapshot(catalog, fixed.input, fixed.scopes, signal);
    entry.check();
    const target2 = { kind: this.agentKind, workspaceId: fixed.parentApp.workspaceId, ...preparation.candidate.input.target };
    const execution = {
      objectKind: this.agentKind,
      operation: "Update",
      target: target2,
      parentApp: fixed.parentApp,
      definition: prepareNativeAkAgentUpdate(preparation.candidate),
      preparation: preparation.candidate,
      publication: this.publication,
      resourceRelease: preparation.release,
      nativeFactsHash: akAgentNativeFactsHash,
      allowedScopes: [...fixed.scopes],
      resources: preparation.candidate.input.resources,
      references: [],
      changedPaths: preparation.candidate.diff.map((d) => d.path)
    };
    const built = candidate(execution), args = akAgentExecutionArguments(execution);
    const snapshot = await createCatalogSnapshot(catalog, execution.resources.map((r) => r.relativePath), fixed.scopes, signal);
    entry.check();
    requireValue(same23(snapshot.release, execution.resourceRelease) && catalog.releaseDirectory === releaseDirectory, "AkAgentCatalogEntryChanged", "catalog");
    const request = fixRequest({
      candidate: built,
      binding: this.binding(),
      arguments: args,
      resourceSnapshotHash: contentHash(asJson2([snapshot.snapshotHash])),
      validation: {
        candidateHash: contentHash(asJson2(built)),
        encodedArgumentsHash: contentHash(args),
        schemaHash: akAgentSaveToolHash,
        policy: "ProductChangeScopedCompatibility",
        checkedPaths: execution.changedPaths
      }
    });
    entry.check();
    const run = await store.prepareRequest(this.identity, revision2, stepKey, attempt, request, [{ ref: snapshot, releaseDirectory }], signal);
    entry.check();
    return run;
  }
  async restorePrepared(store, revision2, stepKey, attempt, scopes, signal) {
    const fixedScopes = akAgentScopes(scopes, signal), request = await store.restoreFixedRequest(this.identity, revision2, stepKey, attempt, signal), input2 = request.candidate.input;
    requireValue((input2.objectKind === "AIAgent" || input2.objectKind === "Copilot") && input2.objectKind === this.agentKind && same23(request.binding, this.binding(input2)) && same23(input2.publication, this.publication) && same23(input2.allowedScopes, fixedScopes) && same23(request.arguments, anyAkAgentExecutionArguments(input2)), "AkAgentStoreRequestMismatch", "request");
    signal?.throwIfAborted();
    return request;
  }
  async simulationHandoff(store, revision2, stepKey, attempt, scopes, signal) {
    const request = await this.restorePrepared(store, revision2, stepKey, attempt, scopes, signal);
    const handoff2 = await store.fileHandoff(this.identity, revision2, stepKey, attempt, "Submit", request.binding, connectionOf(this.identity), signal);
    signal?.throwIfAborted();
    return { ...handoff2, mode: "AkAgentSimulation", agentKind: this.agentKind, nativeSubmit: false, formalIdentity: null };
  }
  async claimSimulation(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    const claimed = await store.claimAkAgentSimulation(this.identity, revision2, fixed, this.agentKind, signal);
    signal?.throwIfAborted();
    return { ...claimed, mode: "AkAgentSimulation", agentKind: this.agentKind, nativeSubmit: false, formalIdentity: null };
  }
  async acceptSimulatedResponse(store, revision2, action, response2, scopes) {
    const fixed = deepFreeze(structuredClone({ action, response: response2, scopes }));
    await this.restorePrepared(store, revision2, fixed.action.stepKey, fixed.action.attempt, fixed.scopes);
    const result = await store.acceptReceipt(this.identity, revision2, { action: fixed.action, outcome: akAgentSimulationResponse(asJson2(parseMcpBody(fixed.response)), this.agentKind) });
    return { ...result, mode: "AkAgentSimulation", agentKind: this.agentKind, nativeSubmit: false, formalIdentity: null };
  }
  async dispatchGate(store, revision2, action, scopes, signal) {
    const fixed = deepFreeze(structuredClone(action));
    await this.restorePrepared(store, revision2, fixed.stepKey, fixed.attempt, scopes, signal);
    requireValue(false, "AkAgentSaveUnconfirmed", "safeDraftPayload/formalOwnIdentity");
  }
};
var NativeAgentStoreAdapter = class extends AkAgentStoreAdapter {
  constructor(identity2, release) {
    super("AIAgent", identity2, release);
  }
};
var NativeCopilotStoreAdapter = class extends AkAgentStoreAdapter {
  constructor(identity2, release) {
    super("Copilot", identity2, release);
  }
};
export { NativeWorkflowStoreAdapter, NativeListWorkflowStoreAdapter, NativeScheduledWorkflowStoreAdapter, OBJECT_PLAN_COMMAND_INPUTS, editPublicForm, cliRunDirectory, executeObjectPlanCommand, NativeAppStoreAdapter, appStoreTarget, workflowStoreTarget, listWorkflowStoreTarget, NativeDataReportStoreAdapter, NativeDashboardStoreAdapter, NativeAgentStoreAdapter, NativeCopilotStoreAdapter };
