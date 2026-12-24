import "./chunk-3DYTH6TW-part19.js";
import { NativeChildRuntimeError, NativeJsonDomNode, NativeJsonElement, getNativeFormulaSnapshotJson, searchNativeFormulaCatalog, nativeFormulaResourcePaths, normalizeNativeFormulaResourceNames, nativeFormulaResourceArgument, selectNativeFormulaFunctionIndex, searchNativeFormulaFunctionIndex, createNativeDirectFormulaContextOperations, selectNativeHighConfidenceFormulaFunctions, findNativeFormulaFunction, nativeFormulaFunctionSupportsScope, mergeNativeFormulaLoadedResources, searchNativeFormulaSampleIndex, serializeNativeJson, filterNativeFormulaSampleIndex, NativeJsonDictionary, NativeJsonParseError, NativeJsonValueError, NativeJsonSerializerError, isBuilderWhitespace, nativeListEnumerable, nativeListObject, nativeFormReportSingle, completeNativeReportViewChildRequirement, normalizeCompleteNativeFormReportRequirement, nativeFormReportSource, trimBuilderWhitespace, nativeFormReportLayoutIntentJsonType, nativeChildAgentRequest, readNativeDataListLayoutDefinition, readCompleteNativeFormReportLayoutContinuation, readNativeDataListViewIndex, NativeAgentPlanConfirmationMode, NativePlanConfirmationStatus, deserializeNativeJson, nativeDataListFieldRulesAreEmpty, validateNativeDataListFieldRulesDocument, NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomObject, validateNativeFormControlTypeName, canonicalFormControlType, nativeFormSchemaTypesContain, NativeJsonDomArray, buildNativeControlToolContract, buildNativeTogglePanelControlToolContract, applyNativeFormControlRunContextDefaults, publishNativeFormControlNode, nativeFormTraverse, nativeFormDomView, nativeFormDomNode, NativeFormTreeVisitAction, nativeControlSortingProducerContextJsonType, isNativeFormAnalyticsControlType, prepareNativeFormControlReplacement, nativeWorkflowControlSchemaContextJsonType, nativeControlStyleParentFrameKind, nativeControlStyleParentContextJsonType, projectNativeFormControlDetails, parseNativeFormControlBuildContract, buildNativeFormCodeInitialDefinition, buildNativeFormFormulaInitialDefinition, parseNativeFormControlRequest, resolveNativeFormControlAgentType, isNativeFormAgentProperty, setNativeFormControlOneRow, applyNativeFormControlOverrides, applyNativeFormControlPresentationDefaults, readNativeFormRequiredString, NativeFormJsonPointer, NativeDirectFormulaBuildError, nativeDataListInfoDefinitionJsonType, nativeDataListFieldDefinitionJsonType, nativeListFlowMappingInfoJsonType, nativeDataListPublicFormInfoJsonType, nativeDataListLayoutDefinitionJsonType, nativeListReminderMetadataJsonType, nativeListTriggerBindingJsonType, changedNativeListDefinitionValue, validateNativeDataListInfo, validateNativeListFlowMappings, nativeListNotificationMetadata, validateNativeListNotifications, validateNativeListPublicForms, nativeListTriggerBindings, validateNativeCompletedListWorkflowAssociations, nativeListFormBindingsChanged, validateAllNativeDataListForms, validateNativeDataListFormReferencesByIds, getNativeDataListFormIds, validateAllNativeDataListLayouts, sameNativeDefaultViews, validateNativeListFieldIdentities, requireUniqueNativeListFields, isNativePlatformBuiltInListField, singleNativeDataListField, isProtectedNativeDataListField, findNativeListDefinitionReference, validateNativeDataListLayout, isNativeUnconfiguredListInfoLayoutView, ordinalIgnoreCaseKey, nativeMaxSampleDataItems, nativeDefaultSampleDataItems, projectNativeFormRoots, readNativeFormDefinition, nativeFormFindLocation, findNativeFormControlLocation, findNativeAnalyticsFormControl, readNativeAnalyticsFormExtension, attachNativeAnalyticsFormExtension, replaceNativeAnalyticsFormExtension, replaceNativeAnalyticsFormControl, summarizeNativeAnalyticsForm, normalizeNativeNewFormDefinition, validateNativeFormControlStructure, validateNativeDashboardVariableReferences, findNativeFormRequiredControl, readNativeFormParentId, validateNativeFormControlWorkflowBinding, requiredNativeFormControlVariableType, collectNativeFormControlIds, findNativeFormReferences, materializeProviderJson, datePickerMode, datePickerTimeZoneResource, resolveDatePickerDefault, NativeDataListFieldRulesValidationError, collectFieldLookupBindings, applyFieldLookupBinding, validateNativeNewLookupSource, ensureNativeInitialRadioColorChoices, normalizeNativeDataListFileTypeRestrictions, normalizeNativeDataListFieldRoundedTo, normalizeNativeDataListFieldDisplayThousandths, normalizeNativeDataListFieldListVariables, ensureNativeDataListFieldCreatePlaceholder, cloneNativeInitialFieldDefaultValue, resolveNativeInitialFieldType, getNextNativeDataListFieldIndex, createNativeDataListFieldName, resolveNativeInitialFieldIsFilter, validateNativeInitialFieldUniqueness, createNativeInitialStandardSystemFields, nativeLibraryDefaultFieldsSamplePath, normalizeNativeDataListFieldDefinition, writeNativeInitialFieldFormula, requiredNativeCollectionSceneProperty, findNativeCollectionSceneBusinessColumnContainer, findNativeCollectionSceneDropbar, containsNativeCollectionSceneTemplateField, createNativeCollectionSceneOperationColumn, placeNativeCollectionSceneRowMenu, hideNativeCollectionSceneTemplateFields, nativeCollectionDisplayFieldJsonType, findNativeCollectionSceneCollection, configureNativeCollectionSceneTitle, configureNativeCollectionSceneActionOverrides, createNativeDataListDefinition, normalizeNativeFormUpsertId, applyNativeFormUpsertDataContext, isNativeEmptyFormControl, prepareNativeLegacyFormControlForEdit, resolveNativeFormUpsertCreatePlacement, findNativeFormControlIn, readNativeFormDeclaredVariableIds, normalizeNativeFormControlBindings, readNativeFormUpsertContinuationState, projectNativeFormControlSummaryTree } from "./chunk-3DYTH6TW-part0.js";
import { NativeAIBuilderTool, createNativeBuilderToolPlatform, NativeToolExecutionResult, NativeJsonChildArtifactApplicator } from "./chunk-3DYTH6TW-part11.js";
import { tryGetNativeFormulaCatalogJson, NativeWorkflowFormulaState, getCompleteNativeFormReportContextStateData, getCompleteNativeFormReportDataListDefinition, NativeSampleJsonIdRegenerator, NativeWorkflowFormAgentContext, NativeListFormAgentContext, parseNativeWorkflowFormulaIntent, NativeDataListFormSupport } from "./chunk-3DYTH6TW-part18.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { nativeChildArgument, createNativeContextFrame, nativeExecutionStateError, nativeChildRequired, nativeChildNotNull } from "./chunk-3DYTH6TW-part10.js";
import { NativeListAgentState, createNativeDashboardContextType, NativeDashboardAgentState, NativeDashboardAgentContext, NativeWorkflowControlAgentContext, NativeWorkflowControlAgentState, readNativeFormContextDefinition, readNativeFormDefinitionForContext } from "./chunk-3DYTH6TW-part19.js";
import { NativeWorkflowFormDefinitionValidator } from "./chunk-3DYTH6TW-part16.js";


// dist/runtime/native-formula-resources.js
var nativeFormulaSearchResourcesParameters = [
  { Name: "catalogSections", ClrType: "System.String[]", Description: "Exact catalog section names needed by the task.", Optional: true, DefaultValue: null },
  { Name: "queries", ClrType: "System.String[]", Description: "One to four short English searches for discovering relevant functions. Omit when every required function name is already known.", Optional: true, DefaultValue: null },
  { Name: "functionNames", ClrType: "System.String[]", Description: "Exact function names already known from the task or instructions. Exact selection avoids unrelated search matches.", Optional: true, DefaultValue: null },
  { Name: "sampleQueries", ClrType: "System.String[]", Description: "One to four short English searches for specialized Formula samples. Omit when no Formula sample is needed.", Optional: true, DefaultValue: null },
  { Name: "includeLiteralsAndOperators", ClrType: "System.Boolean", Description: "Return literal and operator token definitions only when the expression needs literals or operators.", Optional: true, DefaultValue: false },
  { Name: "includeDefaultSample", ClrType: "System.Boolean", Description: "Return the scope-sensitive default Formula sample only when its basic token sequence is needed.", Optional: true, DefaultValue: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var nativeFormulaGetResourcesParameters = [
  { Name: "sampleIds", ClrType: "System.String[]", Description: "Zero to three exact Formula sample ids from the supplied Sample Index.", Optional: true, DefaultValue: null },
  { Name: "functionNames", ClrType: "System.String[]", Description: "Exact function names from the supplied Function Index.", Optional: true, DefaultValue: null },
  { Name: "functionSampleNames", ClrType: "System.String[]", Description: "Subset of functionNames whose standard examples are also required. Usually omit because every Function Schema contains an authoritative usage shape.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
function unavailable2(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function executionSchema(schema, context) {
  const node = NativeJsonDomNode.parse(schema.getRawText(), void 0, {}, context.JsonDomHashContext);
  if (node === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const object5 = node.asObject();
  object5.remove("scope");
  return new NativeJsonElement(object5.toJsonString("default"));
}
var NativeFormulaSearchResourcesTool = class _NativeFormulaSearchResourcesTool extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  static ToolName = "formula_search_resources";
  get Name() {
    return _NativeFormulaSearchResourcesTool.ToolName;
  }
  get EventDisplayName() {
    return "Search Formula Resources";
  }
  get Description() {
    return "Search scope-filtered Formula resources. Returns requested catalog sections, compact function signatures, full Schemas for exact or high-confidence function matches, and only explicitly requested optional examples.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Parameters() {
    return nativeFormulaSearchResourcesParameters;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeFormulaSearchResourcesHandler(this.bindings.GetExecutionBindings(context)), this.Parameters);
  }
};
function createNativeFormulaSearchResourcesHandler(context) {
  return async (catalogSections = null, queries = null, functionNames = null, sampleQueries = null, includeLiteralsAndOperators = false, includeDefaultSample = false, signal) => {
    const formula = context.AgentContext.GetRequired(context.FormulaContextType), scope2 = formula.Requirements.Scope, contextKind = formula.Requirements.ContextKind;
    const snapshot = (path2) => getNativeFormulaSnapshotJson(context.ResourceSnapshot, path2);
    const catalog = searchNativeFormulaCatalog(snapshot(nativeFormulaResourcePaths.Catalog), scope2, contextKind, catalogSections ?? [], context.JsonDomHashContext, includeLiteralsAndOperators);
    const exact2 = normalizeNativeFormulaResourceNames(functionNames);
    if (exact2.length > 8)
      nativeFormulaResourceArgument("Select no more than eight exact Formula functions.", "functionNames");
    const discovery2 = normalizeNativeFormulaResourceNames(queries);
    const functionIndex = exact2.length > 0 && discovery2.length === 0 ? selectNativeFormulaFunctionIndex(snapshot(nativeFormulaResourcePaths.FunctionIndex), scope2, exact2) : searchNativeFormulaFunctionIndex(snapshot(nativeFormulaResourcePaths.FunctionIndex), scope2, exact2.length === 0 ? discovery2 : discovery2.map((value, index) => index === 0 ? `${exact2.join(" ")} ${value}` : value), context.InvariantTextContext);
    const contextReferences = createNativeDirectFormulaContextOperations(context.TargetFieldCodec).BuildContextReferences(formula.Requirements.ContextScope, scope2, contextKind);
    const result = /* @__PURE__ */ new Map([["scope", scope2], ["contextKind", contextKind], ["catalog", catalog], ["contextReferences", contextReferences], ["functionIndex", functionIndex]]);
    const expandedNames = [.../* @__PURE__ */ new Set([...exact2, ...selectNativeHighConfidenceFormulaFunctions(snapshot(nativeFormulaResourcePaths.FunctionIndex), scope2, discovery2, Math.max(0, 8 - exact2.length), context.InvariantTextContext)])].slice(0, 8).sort((a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1);
    const expanded = [], completeIndex = snapshot(nativeFormulaResourcePaths.FunctionIndex);
    for (const name of expandedNames) {
      const indexed = findNativeFormulaFunction(completeIndex, name);
      if (indexed === null || !nativeFormulaFunctionSupportsScope(indexed, scope2))
        continue;
      const schema = await tryGetNativeFormulaCatalogJson(context, `schemas/workflow/function/${name ?? ""}/schema.json`, signal);
      if (schema === null)
        continue;
      expanded.push(/* @__PURE__ */ new Map([["name", name], ["schema", executionSchema(schema, context)]]));
    }
    if (expanded.length > 0) {
      result.set("expandedFunctions", expanded);
      const loaded = expanded.map((value) => value.get("name"));
      await context.AgentContext.UpdateStateAsync(context.FormulaContextType, (current) => new NativeWorkflowFormulaState({
        ...current.State,
        LoadedFunctions: mergeNativeFormulaLoadedResources(current.State.LoadedFunctions, loaded)
      }), signal);
    }
    const requestedSamples = normalizeNativeFormulaResourceNames(sampleQueries);
    if (requestedSamples.length > 0)
      result.set("sampleIndex", searchNativeFormulaSampleIndex(snapshot(nativeFormulaResourcePaths.SampleIndex), scope2, contextKind, requestedSamples, context.JsonDomHashContext, context.InvariantTextContext));
    if (includeDefaultSample)
      result.set("defaultSample", scope2 === "dashboard" ? new NativeJsonElement(serializeNativeJson([{ type: "str", value: "Example text" }], { kind: "array", element: { kind: "object", name: "System.Object", members: [
        { name: "type", type: { kind: "string" } },
        { name: "value", type: { kind: "string" } }
      ] } })) : snapshot(scope2 === "list.field" || scope2 === "list.form" ? nativeFormulaResourcePaths.ListFieldDefaultSample : nativeFormulaResourcePaths.DefaultSample));
    return new NativeToolExecutionResult(result);
  };
}
var NativeFormulaGetResourcesTool = class _NativeFormulaGetResourcesTool extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  static ToolName = "formula_get_resources";
  get Name() {
    return _NativeFormulaGetResourcesTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Formula Resources";
  }
  get Description() {
    return "Load selected Formula samples and exact function Schemas in one call. Function examples are returned only when explicitly requested.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Parameters() {
    return nativeFormulaGetResourcesParameters;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeFormulaGetResourcesHandler(this.bindings.GetExecutionBindings(context)), this.Parameters);
  }
};
function createNativeFormulaGetResourcesHandler(context) {
  return async (sampleIds = null, functionNames = null, functionSampleNames = null, signal) => {
    const requestedSamples = normalizeNativeFormulaResourceNames(sampleIds), requestedFunctions = normalizeNativeFormulaResourceNames(functionNames), requestedFunctionSamples = normalizeNativeFormulaResourceNames(functionSampleNames);
    if (requestedSamples.length > 3)
      nativeFormulaResourceArgument("Select no more than three unique Formula sample ids.", "sampleIds");
    if (requestedFunctions.length > 8)
      nativeFormulaResourceArgument("Select no more than eight unique Formula functions.", "functionNames");
    if (requestedFunctionSamples.some((value) => !requestedFunctions.includes(value)))
      nativeFormulaResourceArgument("Every requested Function sample must also appear in functionNames.", "functionSampleNames");
    if (!requestedSamples.length && !requestedFunctions.length)
      nativeFormulaResourceArgument("Select at least one Formula sample or function resource.");
    const formula = context.AgentContext.GetRequired(context.FormulaContextType), scope2 = formula.Requirements.Scope;
    const snapshot = (path2) => getNativeFormulaSnapshotJson(context.ResourceSnapshot, path2);
    const filteredSamples = filterNativeFormulaSampleIndex(snapshot(nativeFormulaResourcePaths.SampleIndex), scope2, formula.Requirements.ContextKind, context.JsonDomHashContext);
    const indexedSamples = new NativeJsonDictionary({ kind: "json-element" });
    for (const value of filteredSamples.getProperty("samples").enumerateArray()) {
      const id3 = value.getProperty("id").getString();
      indexedSamples.add(id3, value.clone());
    }
    const samples2 = [];
    for (const id3 of requestedSamples) {
      const entry = indexedSamples.get(id3);
      if (entry === void 0)
        nativeFormulaResourceArgument(`Formula sample id '${id3}' is not available for the current context.`, "sampleIds");
      const file = entry.getProperty("file").getString();
      samples2.push({ id: id3, sample: snapshot(`samples/workflow/formula/${file ?? ""}`) });
    }
    const functionIndex = snapshot(nativeFormulaResourcePaths.FunctionIndex), functions = [];
    for (const name of requestedFunctions) {
      const indexed = findNativeFormulaFunction(functionIndex, name);
      if (indexed === null)
        nativeFormulaResourceArgument(`Formula function '${name}' is not present in the supplied Function Index.`, "functionNames");
      if (!nativeFormulaFunctionSupportsScope(indexed, scope2))
        nativeFormulaResourceArgument(`Formula function '${name}' does not support scope '${scope2}'.`, "functionNames");
      const schema = await tryGetNativeFormulaCatalogJson(context, `schemas/workflow/function/${name}/schema.json`, signal) ?? unavailable2(`Formula function Schema '${name}' is unavailable.`);
      const loaded = /* @__PURE__ */ new Map([["name", name], ["schema", executionSchema(schema, context)]]);
      if (requestedFunctionSamples.includes(name))
        loaded.set("sample", await tryGetNativeFormulaCatalogJson(context, `samples/workflow/function/${name}/default.json`, signal) ?? unavailable2(`Formula function Sample '${name}' is unavailable.`));
      functions.push(loaded);
    }
    await context.AgentContext.UpdateStateAsync(context.FormulaContextType, (current) => {
      const LoadedSamples = mergeNativeFormulaLoadedResources(current.State.LoadedSamples, requestedSamples);
      const LoadedFunctions = mergeNativeFormulaLoadedResources(current.State.LoadedFunctions, requestedFunctions);
      return new NativeWorkflowFormulaState({ ...current.State, LoadedSamples, LoadedFunctions });
    }, signal);
    return new NativeToolExecutionResult({ scope: scope2, samples: samples2, functions });
  };
}

// dist/runtime/form-report-native-layout-delegation.js
function matches5(error2, family, actual) {
  if (family === "JsonException" && error2 instanceof NativeJsonParseError)
    return true;
  if (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) {
    if (error2.exceptionType === family || family === "JsonException" && error2.exceptionType === "JsonReaderException" || family === "ArgumentException" && ["ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
      return true;
  }
  return actual(error2, family);
}
function first(values, predicate) {
  for (const value of values)
    if (predicate(value))
      return value;
  return null;
}
function createCompleteNativeFormReportLayoutDelegation(bindings) {
  return async (operation4, requirement, type3 = null, title = null, layoutId = null, isDefault = null, isItemPerm = null, cancellationToken) => {
    if (operation4 !== "create" && operation4 !== "update")
      return NativeToolExecutionResult.Reject("invalid_layout_operation", "operation must be create or update.");
    if (requirement === null || isBuilderWhitespace(requirement))
      return NativeToolExecutionResult.Reject("formreport_view_details_required", "View requirement is required.");
    const reportContext = bindings.AgentContext.GetRequired(bindings.ContextType);
    if (!getCompleteNativeFormReportContextStateData(reportContext).CustomViewsPending)
      return NativeToolExecutionResult.Reject("formreport_custom_views_not_pending", "Initialize the Form Report with hasCustomViews true before delegating views.");
    const definition = getCompleteNativeFormReportDataListDefinition(reportContext, bindings.NodeSerialization, bindings.JsonDomHashContext);
    const configured = getCompleteNativeFormReportContextStateData(reportContext).ApprovedViews;
    if (configured !== null && configured.length > 0) {
      const targetTitle = title ?? first(nativeListEnumerable(definition.Layouts), (view) => layoutId === null ? nativeListObject(view).IsDefault : nativeListObject(view).LayoutId === layoutId)?.Title ?? null;
      const approved = nativeFormReportSingle(configured, (view) => nativeListObject(view).Title === targetTitle);
      if (approved === null || type3 !== null && type3 !== approved.Type || layoutId !== null && layoutId !== approved.LayoutId)
        return NativeToolExecutionResult.Reject("report_view_configuration_mismatch", "The view target must match the approved view configuration.");
      type3 = approved.Type;
      isDefault = approved.IsDefault;
      isItemPerm = approved.IsItemPerm;
      title = approved.Title;
      if (approved.LayoutId !== null)
        operation4 = "update";
      layoutId = approved.LayoutId;
      requirement = completeNativeReportViewChildRequirement(approved) + "\nForm Report Tool applies LayoutView/Attr_IsViewDetail after accepting the layout artifact. Do not submit that property to list_layout_configure or classify the approved record-detail setting as unsupported.";
      if (nativeListObject(definition.Layouts).length === 0 && !approved.IsDefault)
        return NativeToolExecutionResult.Reject("formreport_default_view_first", "Create the approved unrestricted default view before other views.", { view: nativeFormReportSingle(configured, (view) => nativeListObject(view).IsDefault) });
    }
    const normalizedId = normalizeCompleteNativeFormReportRequirement(layoutId), normalizedTitle = normalizeCompleteNativeFormReportRequirement(title);
    if (operation4 === "create") {
      if (normalizedId !== null)
        return NativeToolExecutionResult.Reject("layout_id_forbidden_on_create", "layoutId is generated for a new view.");
      if (type3 === null || normalizedTitle === null || isDefault === null)
        return NativeToolExecutionResult.Reject("layout_create_details_required", "Creating a view requires type, title, and isDefault.");
    } else {
      if (normalizedId === null && isDefault !== true)
        return NativeToolExecutionResult.Reject("layout_update_target_required", "Updating a view requires layoutId unless the current default is targeted.");
      if (normalizedId !== null && first(nativeListEnumerable(definition.Layouts), (view) => nativeListObject(view).LayoutId === normalizedId) === null)
        return NativeToolExecutionResult.Reject("layout_not_found", `Form Report view '${normalizedId}' was not found.`);
    }
    const viewTitle = normalizedTitle ?? first(nativeListEnumerable(definition.Layouts), (view) => normalizedId === null ? nativeListObject(view).IsDefault : nativeListObject(view).LayoutId === normalizedId)?.Title ?? null;
    if (viewTitle === null)
      return NativeToolExecutionResult.Reject("layout_update_target_required", "The current default view was not found; create a new view instead.");
    let approvedView = null, item = null;
    const frames3 = nativeFormReportSource(nativeListObject(nativeListObject(reportContext.RequirementsObject).ContextScope).Frames);
    for (let index = frames3.length - 1; index >= 0; index--)
      if (nativeListObject(frames3[index]).Kind === "approved-design-plan") {
        item = frames3[index];
        break;
      }
    const frame2 = item === null ? null : bindings.ReadPlanFrameData(item);
    if (frame2 !== null) {
      if (bindings.DesignPlans === null)
        return NativeToolExecutionResult.Reject("approved_formreport_plan_unavailable", "The approved Form Report plan store is unavailable.");
      const tree = await bindings.DesignPlans.GetAsync(bindings.Task.TenantId, nativeListObject(frame2.PlanRef).RevisionId, cancellationToken);
      if (tree === null || bindings.Task.ChatId === null || nativeListObject(tree.Revision).ChatId !== bindings.Task.ChatId)
        return NativeToolExecutionResult.Reject("approved_formreport_plan_invalid", "The approved Form Report plan scope differs from execution context.");
      let node;
      try {
        node = bindings.Resolve(tree, frame2.PlanRef);
      } catch (error2) {
        if (matches5(error2, "InvalidDataException", (error3, family) => bindings.ExceptionIs(error3, family)))
          return NativeToolExecutionResult.Reject("approved_formreport_plan_invalid", error2.message);
        throw error2;
      }
      const approvedViews = nativeListObject(nativeListObject(node).Contract).FormReportViews;
      if (approvedViews !== null) {
        approvedView = nativeFormReportSingle(approvedViews, (view) => nativeListObject(view).Title === viewTitle);
        if (approvedView === null || type3 !== null && type3 !== approvedView.Type)
          return NativeToolExecutionResult.Reject("approved_formreport_view_mismatch", "View title and Type must match the approved Form Report plan.");
      }
    }
    let requiredImageFieldName = null;
    if (approvedView !== null && approvedView.ImageFieldKey !== null) {
      const imageKey = approvedView.ImageFieldKey, imageField = nativeFormReportSingle(nativeListEnumerable(definition.Fields), (field) => nativeListObject(field).InternalName === imageKey);
      if (imageField?.Type !== "icon-upload")
        return NativeToolExecutionResult.Reject("approved_formreport_image_field_missing", `The approved News image source '${imageKey}' is not an icon-upload field in the backing List.`);
      requiredImageFieldName = imageField.FieldName;
    }
    const selected2 = nativeListEnumerable(definition.Fields);
    function* fields() {
      for (const item2 of selected2) {
        const field = nativeListObject(item2);
        yield { sourceKey: field.InternalName, fieldName: field.FieldName, fieldType: field.Type };
      }
    }
    const intent = bindings.SerializeContextToElement({
      operation: operation4,
      requirement: trimBuilderWhitespace(requirement),
      type: type3,
      title: normalizedTitle,
      layoutId: normalizedId,
      isDefault,
      isItemPerm,
      reportFields: fields(),
      requiredImageFieldName
    }, nativeFormReportLayoutIntentJsonType);
    const sequence2 = await createNativeChildAgentSequence(bindings.GetChildFactoryContext(), [nativeChildAgentRequest({
      AgentType: "ListLayoutAgent",
      DisplayTitle: normalizedTitle ?? "Update Form Report view",
      TargetObjectKey: normalizedId,
      UserMessage: intent.getRawText()
    })], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, bindings.MaterializeContinuationState({
      TargetLayoutId: normalizedId,
      ApprovedTitle: viewTitle,
      ApprovedType: approvedView?.Type ?? null,
      RequiredImageFieldName: requiredImageFieldName
    }), bindings.StorageSerializer);
  };
}
function validateCompleteNativeFormReportApprovedLayoutArtifact(content, title, type3, requiredImageFieldName, exceptionIs2) {
  let view;
  try {
    view = readNativeDataListLayoutDefinition(content);
  } catch (error2) {
    if (!matches5(error2, "JsonException", exceptionIs2))
      throw error2;
    view = null;
  }
  if (view === null || view.Type !== type3 || view.Title !== title)
    return NativeToolExecutionResult.Reject("approved_formreport_view_mismatch", "The delegated view does not preserve the approved title and Type.");
  if (requiredImageFieldName !== null) {
    if (view.LayoutView.valueKind !== "Object")
      return NativeToolExecutionResult.Reject("approved_formreport_image_field_missing", `The News view must bind ImageField to backing FieldName '${requiredImageFieldName}'.`);
    const image = view.LayoutView.tryGetProperty("ImageField");
    if (image === void 0 || image.valueKind !== "String" || image.getString() !== requiredImageFieldName)
      return NativeToolExecutionResult.Reject("approved_formreport_image_field_missing", `The News view must bind ImageField to backing FieldName '${requiredImageFieldName}'.`);
  }
  return null;
}
var NativeFormReportLayoutContinuation = class {
  bindings;
  constructor(bindings) {
    this.bindings = bindings;
  }
  async ResumeAsync(context, cancellationToken) {
    const state2 = readCompleteNativeFormReportLayoutContinuation(this.bindings.GetContinuationState(context).getRawText());
    if (state2 === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Form Report view delegation continuation is invalid.");
    if (nativeListObject(this.bindings.GetChildResults(context)).length !== 1)
      throw new NativeChildRuntimeError("InvalidDataException", "Form Report view delegation must receive exactly one child result.");
    const child3 = nativeListObject(nativeListObject(this.bindings.GetChildResults(context))[0]);
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("delegated_agent_failed", child3.ErrorMessage ?? "ListLayoutAgent did not produce a completed view.");
    if (state2.ApprovedType !== null) {
      const mismatch = validateCompleteNativeFormReportApprovedLayoutArtifact(child3.Artifact.Content, state2.ApprovedTitle, state2.ApprovedType, state2.RequiredImageFieldName, (error2, family) => this.bindings.ExceptionIs(error2, family));
      if (mismatch !== null)
        return mismatch;
    }
    let applied;
    try {
      applied = await this.bindings.GetDefaultIntegrator().ApplyArtifactAsync(this.bindings.AgentContext, child3.Artifact, state2.TargetLayoutId, cancellationToken);
    } catch (error2) {
      if (matches5(error2, "ArgumentException", (error3, family) => this.bindings.ExceptionIs(error3, family)))
        return NativeToolExecutionResult.Reject("report_view_configuration_mismatch", error2.message);
      throw error2;
    }
    return NativeToolExecutionResult.Ok({ delegated: true, applied: true, layoutId: applied.TargetKey });
  }
};

// dist/runtime/form-report-native-layout-tool.js
var nativeFormReportLayoutDelegationParameters = [
  { Name: "operation", ClrType: "System.String", Description: "create for a new view; update for an existing or default view.", Optional: false },
  { Name: "requirement", ClrType: "System.String", Description: "Complete approved configuration requirement for this view.", Optional: false },
  { Name: "type", ClrType: "System.Nullable`1[System.Int32]", Description: "Required view Type when creating.", Optional: true, DefaultValue: null },
  { Name: "title", ClrType: "System.String", Description: "Required title when creating; optional replacement title when updating.", Optional: true, DefaultValue: null },
  { Name: "layoutId", ClrType: "System.String", Description: "Existing trusted LayoutID for update; omit only when updating the default view.", Optional: true, DefaultValue: null },
  { Name: "isDefault", ClrType: "System.Nullable`1[System.Boolean]", Description: "Whether this is the sole default view. Set true with update and no layoutId to target the current default.", Optional: true, DefaultValue: null },
  { Name: "isItemPerm", ClrType: "System.Nullable`1[System.Boolean]", Description: "Whether item permissions apply to this view.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeFormReportLayoutDelegationTool = class _NativeFormReportLayoutDelegationTool extends NativeAIBuilderTool {
  operations;
  static ToolName = "delegate_to_formreport_layout_agent";
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get Name() {
    return _NativeFormReportLayoutDelegationTool.ToolName;
  }
  get EventDisplayName() {
    return "Form Report View Agent";
  }
  get Description() {
    return "Delegate creation or update of one approved Form Report view to ListLayoutAgent.";
  }
  get AgentContextType() {
    return this.operations.GetFormReportAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["operation", "title", "layoutId"]);
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["operation","requirement"],"properties":{"operation":{"type":"string","enum":["create","update"]},"requirement":{"type":"string","minLength":1},"type":{"type":"integer","enum":[0,100,102,105,998,999]},"title":{"type":"string","minLength":1},"layoutId":{"type":"string","minLength":1},"isDefault":{"type":"boolean"},"isItemPerm":{"type":"boolean"}}}';
  }
  CreateHandler(context) {
    return this.operations.MaterializeHandler(createCompleteNativeFormReportLayoutDelegation(this.operations.GetExecutionBindings(context)), nativeFormReportLayoutDelegationParameters);
  }
  CreateContinuationHandler(context) {
    const operations2 = this.operations;
    return operations2.MaterializeContinuationHandler(new NativeFormReportLayoutContinuation({
      AgentContext: operations2.GetAgentContext(context),
      GetDefaultIntegrator: () => operations2.GetDefaultIntegrator(),
      GetContinuationState: (context2) => operations2.GetContinuationState(context2),
      GetChildResults: (context2) => operations2.GetChildResults(context2),
      ExceptionIs: (error2, family) => operations2.ExceptionIs(error2, family)
    }));
  }
};

// dist/runtime/native-layout-delegation.js
var intentType = { kind: "object", name: "DataListLayoutDelegationTool.Intent", members: [
  ...["operation", "requirement"].map((name) => ({ name, type: { kind: "string" } })),
  { name: "type", type: { kind: "int32", nullable: true } },
  ...["title", "layoutId"].map((name) => ({ name, type: { kind: "string", nullable: true } })),
  ...["targetDefault", "isDefault", "isItemPerm"].map((name) => ({ name, type: { kind: "boolean", nullable: true } }))
] };
var nativeLayoutDelegationContinuationJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.DataListLayoutDelegationTool+ContinuationState",
  constructorParameters: true,
  members: [{ name: "TargetLayoutId", type: { kind: "string" } }]
};
function resolveNativeCreateViewType(viewKind, legacyType) {
  if (isBuilderWhitespace(viewKind ?? ""))
    return legacyType;
  const values = /* @__PURE__ */ new Map([["list", 0], ["gallery", 999], ["calendar", 100], ["kanban", 104], ["gantt", 105], ["timeline", 102], ["news", 998]]);
  return values.get(trimBuilderWhitespace(viewKind).toLowerCase()) ?? nativeChildArgument("viewKind must be a supported canonical view kind.", "viewKind");
}
function singleLayout2(values, id3) {
  let result = null;
  for (const value of nativeListEnumerable(values)) {
    const layout = nativeListObject(value);
    if (layout.LayoutId !== id3)
      continue;
    if (result !== null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
    result = layout;
  }
  if (result === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no matching element");
  return result;
}
var NativeDataListLayoutDelegationHandler = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  async DelegateAsync(operation4, requirement, viewKind = null, type3 = null, title = null, layoutId = null, targetDefault = null, isDefault = null, isItemPerm = null, signal) {
    if (operation4 !== "create" && operation4 !== "update")
      return NativeToolExecutionResult.Reject("invalid_layout_operation", "operation must be create or update.");
    if (isBuilderWhitespace(requirement ?? ""))
      return NativeToolExecutionResult.Reject("layout_requirement_required", "requirement is required.");
    const normalizedId = isBuilderWhitespace(layoutId ?? "") ? null : trimBuilderWhitespace(layoutId), normalizedTitle = isBuilderWhitespace(title ?? "") ? null : trimBuilderWhitespace(title);
    if (targetDefault === true && operation4 !== "update")
      return NativeToolExecutionResult.Reject("target_default_update_only", "targetDefault is valid only for operation=update.");
    if (targetDefault === true && normalizedId !== null)
      return NativeToolExecutionResult.Reject("layout_target_conflict", "Specify layoutId or targetDefault, not both.");
    const listContext = this.Services.AgentContext.GetRequired(this.Services.ContextType), definition = listContext.State.ListDefinition;
    if (definition === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Data List definition must be initialized or loaded before a layout Agent is delegated.");
    const selectsDefaultTarget = targetDefault === true || targetDefault === null && isDefault === true;
    const effectiveOperation = operation4 === "update" && normalizedId === null && selectsDefaultTarget && readNativeDataListViewIndex(definition).length === 0 ? "create" : operation4;
    const effectiveType = effectiveOperation === "create" ? resolveNativeCreateViewType(viewKind, type3) : type3;
    if (effectiveOperation === "create") {
      if (normalizedId !== null)
        return NativeToolExecutionResult.Reject("layout_id_forbidden_on_create", "layoutId is generated for a new view. Omit it; a title is not a LayoutID.");
      if (effectiveType === null || normalizedTitle === null)
        return NativeToolExecutionResult.Reject("layout_create_details_required", "Creating a view requires both type and title.");
    } else {
      if (normalizedId === null && !selectsDefaultTarget)
        return NativeToolExecutionResult.Reject("layout_update_target_required", "Updating a view requires an existing layoutId, unless targetDefault is true to target the current default view.");
      if (normalizedId !== null && ![...nativeListEnumerable(definition.Layouts)].some((layout) => nativeListObject(layout).LayoutId === normalizedId))
        return NativeToolExecutionResult.Reject("layout_not_found", `Data List view '${normalizedId}' was not found. layoutId must be a trusted LayoutID, not a view title.`, { layoutId: normalizedId });
    }
    if (listContext.IsCreateContinuation && effectiveOperation === "update") {
      const completed = normalizedId === null ? [...nativeListEnumerable(definition.Layouts)].find((layout) => nativeListObject(layout).IsDefault) ?? null : singleLayout2(definition.Layouts, normalizedId);
      if (completed !== null)
        return NativeToolExecutionResult.Ok({
          delegated: false,
          skipped: true,
          layoutId: completed.LayoutId,
          reason: "completed_view_in_create_continuation",
          instruction: "This view was already completed during the create operation. Do not update it merely to replay the approved creation plan; continue with the remaining incomplete work and final validation."
        });
    }
    const plan2 = this.Services.RuntimeState.GetPlanConfirmation();
    if (this.Services.AgentDefinition.Planning.ConfirmationMode === NativeAgentPlanConfirmationMode.User && plan2?.Status !== NativePlanConfirmationStatus.Approved)
      return NativeToolExecutionResult.Reject("approved_plan_required", "ListLayoutAgent cannot be delegated until the user approves the current plan.");
    const intent = new NativeJsonElement(serializeNativeJson({
      operation: effectiveOperation,
      requirement: trimBuilderWhitespace(requirement),
      type: effectiveType,
      title: normalizedTitle,
      layoutId: normalizedId,
      targetDefault,
      isDefault,
      isItemPerm
    }, intentType, "context"), { maxDepth: 224 });
    const sequence2 = await this.Services.CreateChildAgentSequenceAsync([nativeChildAgentRequest({
      AgentType: "ListLayoutAgent",
      DisplayTitle: normalizedTitle ?? "Update Data List view",
      TargetObjectKey: normalizedId,
      UserMessage: intent.getRawText()
    })], signal);
    const continuation2 = { TargetLayoutId: normalizedId };
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, continuation2, this.Services.StorageSerializer);
  }
};
var NativeDataListLayoutDelegationContinuation = class {
  Services;
  Resume;
  constructor(Services, Resume) {
    this.Services = Services;
    this.Resume = Resume;
  }
  async ResumeAsync(context, signal) {
    const state2 = deserializeNativeJson(this.Resume.GetContinuationState(context).getRawText(), nativeLayoutDelegationContinuationJsonType, "context");
    if (state2 === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Data List layout delegation continuation is invalid.");
    const results = nativeListObject(this.Resume.GetChildResults(context));
    if (results.length !== 1)
      throw new NativeChildRuntimeError("InvalidDataException", "Data List layout delegation must receive exactly one child result.");
    const child3 = nativeListObject(results[0]), artifact = this.Resume.IsSuccessful(child3) ? this.Resume.GetArtifact(child3) : null;
    if (artifact === null)
      return NativeToolExecutionResult.Reject("delegated_agent_failed", this.Resume.GetErrorMessage(child3) ?? "ListLayoutAgent did not produce a completed layout.", { childRunId: nativeListObject(this.Resume.GetTask(child3)).RunId, ErrorCode: this.Resume.GetErrorCode(child3) });
    if (artifact.ArtifactType !== "list-layout-definition")
      return NativeToolExecutionResult.Reject("unexpected_delegated_agent_artifact", "ListLayoutAgent returned an unexpected Artifact.");
    const applied = await this.Services.Integrator.ApplyArtifactAsync(this.Services.AgentContext, artifact, state2.TargetLayoutId, signal);
    return NativeToolExecutionResult.Ok({ delegated: true, applied: true, layoutId: applied.TargetKey, stateChanged: applied.StateChanged });
  }
};
var nativeLayoutDelegationParameters = [
  { Name: "operation", ClrType: "System.String", Description: "create for a new view; update for an existing or default view.", Optional: false },
  { Name: "requirement", ClrType: "System.String", Description: "Complete natural-language configuration requirement for this one view.", Optional: false },
  { Name: "viewKind", ClrType: "System.String", Description: "Canonical view kind for a new view. The server derives its numeric Type.", Optional: true, DefaultValue: null },
  { Name: "type", ClrType: "System.Nullable<System.Int32>", Description: "Legacy numeric view Type. For a new view, provide viewKind instead.", Optional: true, DefaultValue: null },
  { Name: "title", ClrType: "System.String", Description: "Required title when operation is create; optional replacement title when updating.", Optional: true, DefaultValue: null },
  { Name: "layoutId", ClrType: "System.String", Description: "Existing trusted LayoutID. Required for a non-default update and forbidden for create.", Optional: true, DefaultValue: null },
  { Name: "targetDefault", ClrType: "System.Nullable<System.Boolean>", Description: "Set true only with update and no layoutId to select the current unique default view as the target.", Optional: true, DefaultValue: null },
  { Name: "isDefault", ClrType: "System.Nullable<System.Boolean>", Description: "Whether the created or updated view is the default view.", Optional: true, DefaultValue: null },
  { Name: "isItemPerm", ClrType: "System.Nullable<System.Boolean>", Description: "Whether item permissions apply to this view.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDataListLayoutDelegationTool = class _NativeDataListLayoutDelegationTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "delegate_to_list_layout_agent";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeDataListLayoutDelegationTool.ToolName;
  }
  get EventDisplayName() {
    return "Data List Layout Agent";
  }
  get Description() {
    return "Delegate one Data List view creation or update to ListLayoutAgent. Use create for every new view, including the first default view after custom-view initialization, and never supply layoutId; use update only with an existing LayoutID, or set targetDefault true to update the current default view.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeLayoutDelegationInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["operation", "title", "layoutId"]);
  }
  CreateHandler(context) {
    const handler = new NativeDataListLayoutDelegationHandler(this.bindings.GetExecutionServices(context));
    return this.bindings.BindHandler((...args) => handler.DelegateAsync(...args), nativeLayoutDelegationParameters);
  }
  CreateContinuationHandler(context) {
    const continuation2 = new NativeDataListLayoutDelegationContinuation(this.bindings.GetExecutionServices(context), this.bindings.Resume);
    return this.bindings.BindContinuation((resume, signal) => continuation2.ResumeAsync(resume, signal));
  }
};
var nativeLayoutDelegationInputSchema = '{"type":"object","additionalProperties":false,"required":["operation","requirement"],"properties":{"operation":{"type":"string","enum":["create","update"]},"requirement":{"type":"string","minLength":1},"viewKind":{"type":"string","enum":["list","gallery","calendar","kanban","gantt","timeline","news"],"description":"For a new view, use this canonical kind; the server derives the immutable numeric Type. Use kanban for a status/stage board and timeline only for a chronological sequence."},"type":{"type":"integer","enum":[0,100,102,104,105,998,999],"description":"Legacy compatibility only. For a new view, use viewKind instead."},"title":{"type":"string","minLength":1},"layoutId":{"type":"string","minLength":1},"targetDefault":{"type":"boolean"},"isDefault":{"type":"boolean"},"isItemPerm":{"type":"boolean"}}}';

// dist/runtime/native-field-rules.js
async function validateNativeDataListFieldRulesAsync(resourceCatalog, type3, rules, cancellationToken, sampleRules = null, allowFormulaValues = false, baselineRules = null, hashContext) {
  if (nativeDataListFieldRulesAreEmpty(rules))
    return;
  if (resourceCatalog === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const document = await resourceCatalog.GetAsync(`schemas/datalist/field/${type3 ?? ""}/schema.json`, ["datalist/field"], cancellationToken);
  if (document === null)
    throw new NativeChildRuntimeError("InvalidOperationException", `Schema for Data List field Type '${type3 ?? ""}' is unavailable.`);
  validateNativeDataListFieldRulesDocument(type3, rules, document.Content, document.RelativePath, sampleRules, allowFormulaValues, baselineRules, hashContext);
}

// dist/runtime/native-form-control-build-support.js
function invalidData5(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation6(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function argument6(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function nullReference7() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var string10 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
function parseObject2(content, message2, hash3) {
  return NativeJsonDomNode.parse(content, void 0, {}, hash3)?.asObject() ?? invalidData5(message2);
}
var NativeFormControlBuildSupport = class _NativeFormControlBuildSupport {
  Bindings;
  static ControlSchemaDirectory = "schemas/control";
  static ControlSampleDirectory = "samples/control";
  static KeyControlsPath = "schemas/control/key-controls.json";
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Bindings.JsonDomHashContext);
  }
  async GetRequiredAsync(path2, cancellationToken) {
    return await this.Bindings.ResourceCatalog.GetAsync(path2, ["control"], cancellationToken) ?? invalidOperation6(`Required control resource '${path2}' was not found.`);
  }
  /** Original ControlToolSupport.LoadDefaultSampleAsync differs from FormControlBuildSupport's direct sample reader. */
  async LoadDefaultControlSampleAsync(type3, cancellationToken) {
    validateNativeFormControlTypeName(type3);
    if (type3 === "toggle-panel") {
      const toggle = await this.LoadDefaultControlSampleAsync("toggle", cancellationToken), children = toggle.get("children")?.asArray();
      let panel = null;
      if (children !== void 0) {
        for (const child3 of children)
          if (child3 instanceof NativeJsonDomObject && child3.get("type")?.getValue(nativeJsonDomTypes.string) === "toggle-panel") {
            panel = child3;
            break;
          }
      }
      return panel === null ? invalidData5("Toggle default sample must contain a toggle-panel template.") : panel.deepClone().asObject();
    }
    const document = await this.GetRequiredAsync(`samples/control/${type3}/default.json`, cancellationToken);
    const sample = parseObject2(document.Content, `Default sample '${document.RelativePath}' must be a JSON object.`, this.Bindings.JsonDomHashContext);
    if (sample.get("type")?.getValue(nativeJsonDomTypes.string) !== type3)
      invalidData5(`Default sample '${document.RelativePath}' does not match control type '${type3}'.`);
    return sample;
  }
  async LoadDefaultSampleAsync(type3, cancellationToken) {
    const path2 = `samples/control/${type3}/default.json`, document = await this.GetRequiredAsync(path2, cancellationToken);
    return parseObject2(document.Content, `Default sample '${document.RelativePath}' must contain a JSON object.`, this.Bindings.JsonDomHashContext);
  }
  async LoadControlSampleAsync(type3, sampleName, cancellationToken) {
    validateNativeFormControlTypeName(type3);
    if (sampleName === null || isBuilderWhitespace(sampleName) || sampleName.includes("/") || sampleName.includes("\\"))
      throw new NativeChildRuntimeError("ArgumentException", "A sample name must be a file name without a path. (Parameter 'sampleName')", null, "sampleName");
    const document = await this.GetRequiredAsync(`samples/control/${type3}/${sampleName}.json`, cancellationToken);
    const sample = parseObject2(document.Content, `Control sample '${document.RelativePath}' must be a JSON object.`, this.Bindings.JsonDomHashContext);
    if (sample.get("type")?.getValue(nativeJsonDomTypes.string) !== type3)
      invalidData5(`Control sample '${document.RelativePath}' does not match control type '${type3}'.`);
    return sample;
  }
  /** Complete generic original ControlToolSupport configuration readers. */
  async TryLoadControlConfigurationsAsync(type3, cancellationToken) {
    type3 = canonicalFormControlType(type3);
    validateNativeFormControlTypeName(type3);
    const document = await this.Bindings.ResourceCatalog.GetAsync(`schemas/control/${type3}/schema.json`, ["control"], cancellationToken);
    if (document === null)
      return null;
    const schema = parseObject2(document.Content, `Control Schema '${document.RelativePath}' must be a JSON object.`, this.Bindings.JsonDomHashContext);
    const types2 = schema.get("control_types")?.asArray() ?? invalidData5(`Control Schema '${document.RelativePath}' must contain control_types.`);
    if (!nativeFormSchemaTypesContain(types2, type3))
      invalidData5(`Control Schema '${document.RelativePath}' does not declare '${type3}'.`);
    return schema.get("configurations")?.asObject() ?? invalidData5(`Control Schema '${document.RelativePath}' must contain configurations.`);
  }
  async LoadControlConfigurationsAsync(type3, cancellationToken) {
    return await this.TryLoadControlConfigurationsAsync(type3, cancellationToken) ?? invalidOperation6(`Required control resource 'schemas/control/${type3}/schema.json' was not found.`);
  }
  async LoadTogglePanelSchemaAsync(cancellationToken) {
    const configurations = await this.LoadControlConfigurationsAsync("toggle", cancellationToken);
    const description2 = configurations.get("children")?.get("description")?.getValue(nativeJsonDomTypes.string) ?? invalidData5("Toggle Schema must declare its inline toggle-panel definition.");
    const properties3 = NativeJsonDomNode.parse(description2, void 0, {}, this.Bindings.JsonDomHashContext)?.get("items")?.get("properties")?.asObject() ?? invalidData5("Toggle Schema must declare inline panel properties.");
    const result = this.Object();
    result.set("control_types", new NativeJsonDomArray([string10("toggle-panel")]));
    result.set("configurations", properties3.deepClone());
    return result;
  }
  /** Entire original ControlToolSupport.LoadContractAsync, using its full eight-member contract. */
  async LoadControlToolContractAsync(type3, cancellationToken, includeAllProperties = false) {
    if (type3 === "toggle-panel")
      return await this.LoadTogglePanelControlToolContractAsync(cancellationToken);
    const configurations = await this.LoadControlConfigurationsAsync(type3, cancellationToken);
    return buildNativeControlToolContract(type3, configurations, includeAllProperties);
  }
  /** Entire original LoadTogglePanelContractAsync, reusing the sole inline-panel schema loader. */
  async LoadTogglePanelControlToolContractAsync(cancellationToken) {
    return buildNativeTogglePanelControlToolContract(await this.LoadTogglePanelSchemaAsync(cancellationToken));
  }
  async PrepareInitialControlAsync(controlType, cancellationToken, replacementControlId = null) {
    let control;
    if (replacementControlId === null && ["table-v2", "kanban", "gantt"].includes(controlType)) {
      control = this.Object();
      control.set("id", string10(NativeSampleJsonIdRegenerator.CreateId()));
      control.set("type", string10(controlType));
      control.set("label", string10(controlType === "table-v2" ? "Table" : controlType === "kanban" ? "Kanban" : "Gantt"));
      const attrs = this.Object();
      if (controlType === "kanban") {
        attrs.set("data", this.Object());
        attrs.set("actions", new NativeJsonDomArray());
      }
      if (controlType === "gantt") {
        const data3 = this.Object(), gantt2 = this.Object();
        gantt2.set("fields", this.Object());
        gantt2.set("atts", this.Object());
        data3.set("gantt", gantt2);
        attrs.set("data", data3);
      }
      control.set("attrs", attrs);
      if (controlType === "table-v2")
        control.set("children", new NativeJsonDomArray());
      else if (controlType === "kanban") {
        const node = (type3) => {
          const item = this.Object();
          item.set("id", string10(NativeSampleJsonIdRegenerator.CreateId()));
          item.set("type", string10(type3));
          item.set("attrs", this.Object());
          item.set("children", new NativeJsonDomArray());
          return item;
        };
        control.set("children", new NativeJsonDomArray([node("kanban-body"), node("kanban-footer")]));
      }
    } else {
      control = await this.LoadDefaultControlSampleAsync(controlType, cancellationToken);
      NativeSampleJsonIdRegenerator.RegenerateIds(control);
      if (control.get("binding")?.getValue(nativeJsonDomTypes.string)?.startsWith("__filter_") === true)
        control.set("binding", string10(""));
      applyNativeFormControlRunContextDefaults(control, this.Bindings.RunContext);
      if (replacementControlId !== null) {
        control.set("id", string10(replacementControlId));
        const extension = control.get("exts");
        if (extension instanceof NativeJsonDomObject)
          extension.set("i", string10(replacementControlId));
      }
    }
    if (controlType === "list") {
      const currentAttrs = control.get("attrs"), attrs = currentAttrs instanceof NativeJsonDomObject ? currentAttrs : this.Object();
      for (const name of ["list-fields", "list-variables", "actions"])
        attrs.set(name, new NativeJsonDomArray());
      control.set("attrs", attrs);
      control.set("binding", string10(""));
      control.set("children", new NativeJsonDomArray());
    }
    return publishNativeFormControlNode(control);
  }
  CreateControlAgentIntent(operation4, controlType, requirement) {
    const intent = this.Object();
    intent.set("operation", string10(operation4));
    intent.set("controlType", string10(controlType));
    intent.set("requirement", string10(requirement));
    return intent;
  }
  WorkflowVariables() {
    const current = this.Bindings.AgentContext.Current;
    return current instanceof NativeWorkflowFormAgentContext ? this.Bindings.ContextOperations.GetRequiredWorkflowFrame(current.Requirements.ContextScope).Variables : null;
  }
  /** Original ControlQueryFormulaSupport.CreateSortingBindingsFrame, retaining its root children lookup. */
  CreateSortingBindingsFrame(form) {
    const ids = [], root = NativeJsonDomNode.parse(form.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext);
    nativeFormTraverse(nativeFormDomView(root?.get("children") ?? null), (value) => {
      const control = nativeFormDomNode(value).asObject();
      if (control.get("type")?.toString() === "sorting-filters") {
        const binding2 = control.get("binding")?.toString();
        if (binding2 !== void 0 && binding2.startsWith("__filter_")) {
          const list = control.get("attrs")?.get("sort_list");
          if (list instanceof NativeJsonDomArray && list.count > 0)
            ids.push(binding2.slice(9));
        }
      }
      return { action: NativeFormTreeVisitAction.Continue };
    });
    return createNativeContextFrame("sorting-filter-bindings", null, { value: { VariableIds: ids }, type: nativeControlSortingProducerContextJsonType });
  }
  async PrepareControlAgentRequestAsync(controlType, intent, initialDefinition, cancellationToken, targetControlId = null, workflowVariables = null, styleParentType = null) {
    let frames3 = [];
    const analytics = isNativeFormAnalyticsControlType(controlType);
    if (!analytics) {
      validateNativeFormControlTypeName(controlType);
      let schema;
      if (controlType === "toggle-panel")
        schema = await this.LoadTogglePanelSchemaAsync(cancellationToken);
      else {
        const document = await this.Bindings.ResourceCatalog.GetAsync(`schemas/control/${controlType}/schema.json`, ["control"], cancellationToken) ?? invalidOperation6(`Required control Schema for '${controlType}' was not found.`);
        schema = parseObject2(document.Content, `Control Schema '${document.RelativePath}' must be a JSON object.`, this.Bindings.JsonDomHashContext);
      }
      const types2 = schema.get("control_types");
      if (!(types2 instanceof NativeJsonDomArray) || !nativeFormSchemaTypesContain(types2, controlType))
        invalidData5(`Control Schema does not declare control type '${controlType}'.`);
      if (intent.get("startsFromSample")?.getValue(nativeJsonDomTypes.boolean) === true) {
        const existing = intent.get("existingControl");
        if (existing instanceof NativeJsonDomObject) {
          const existingType = existing.get("type")?.getValue(nativeJsonDomTypes.string);
          if (typeof existingType === "string" && existingType !== controlType)
            initialDefinition = prepareNativeFormControlReplacement(existing, initialDefinition, schema, workflowVariables ?? this.WorkflowVariables(), this.Bindings.JsonDomHashContext);
        }
      }
      frames3 = [createNativeContextFrame("workflow.control.schema", controlType, { value: { ControlType: controlType, ControlSchema: this.Bindings.SerializeDefaultNodeToElement(schema) }, type: nativeWorkflowControlSchemaContextJsonType })];
      const id3 = initialDefinition.tryGetProperty("id");
      if (styleParentType !== null && id3?.valueKind === "String")
        frames3.push(createNativeContextFrame(nativeControlStyleParentFrameKind, id3.getString(), { value: { ParentType: styleParentType }, type: nativeControlStyleParentContextJsonType }));
    }
    if (this.Bindings.AgentContext.Current instanceof NativeWorkflowFormAgentContext || this.Bindings.AgentContext.Current instanceof NativeListFormAgentContext) {
      const state2 = this.Bindings.StateFromObject(this.Bindings.AgentContext.Current.StateObject);
      if (state2 !== null) {
        const form = state2.Definition;
        if (form !== null)
          frames3 = [...frames3, this.CreateSortingBindingsFrame(form)];
      }
    }
    const initial = NativeJsonDomNode.parse(initialDefinition.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext) ?? nullReference7();
    intent.set("controlSummary", projectNativeFormControlDetails(initial.asObject(), true));
    return nativeChildAgentRequest({
      AgentType: analytics ? "DashboardAnalyticsControlAgent" : "FormControlAgent",
      UserMessage: intent.toJsonString("context"),
      DisplayTitle: `${targetControlId === null ? "Create" : "Update"} ${controlType} control`,
      TargetObjectKey: targetControlId,
      InitialDefinition: initialDefinition,
      AdditionalContextFrames: frames3
    });
  }
  async LoadKeyControlTypesAsync(cancellationToken) {
    const document = await this.GetRequiredAsync(_NativeFormControlBuildSupport.KeyControlsPath, cancellationToken);
    const values = NativeJsonDomNode.parse(document.Content, void 0, {}, this.Bindings.JsonDomHashContext)?.asArray() ?? invalidData5(`Key control list '${_NativeFormControlBuildSupport.KeyControlsPath}' must contain a JSON array.`);
    const types2 = /* @__PURE__ */ new Set();
    for (const value of values) {
      const type3 = value?.getValue(nativeJsonDomTypes.string) ?? invalidData5(`Key control list '${_NativeFormControlBuildSupport.KeyControlsPath}' contains an invalid type.`);
      validateNativeFormControlTypeName(type3);
      types2.add(type3);
    }
    return types2;
  }
  async TryLoadContractAsync(type3, cancellationToken) {
    validateNativeFormControlTypeName(type3);
    const path2 = `schemas/control/${type3}/schema.json`, document = await this.Bindings.ResourceCatalog.GetAsync(path2, ["control"], cancellationToken);
    return document === null ? null : parseNativeFormControlBuildContract(type3, document.Content, document.RelativePath, this.Bindings.JsonDomHashContext);
  }
  Placement(request, target2, controlId, parentId, displayIndex, agentType, kind2, path2 = null, oneRow = false) {
    return {
      Kind: kind2,
      Target: target2,
      ControlId: controlId,
      ParentControlId: parentId,
      DisplayIndex: displayIndex,
      Type: request.Type,
      PropertyPath: path2,
      AgentType: agentType,
      OneRow: oneRow,
      Placeholder: kind2 === "control" ? request.Placeholder : null,
      NvLabel: kind2 === "control" ? request.NvLabel : null
    };
  }
  CreateSpecialPropertyRequest(request, property, rule2, control, id3, index, target2, parentId) {
    const requirement = property.Requirement ?? invalidOperation6(`Special property '${property.Path}' requires a requirement.`);
    if (rule2.IsCode && rule2.IsFormula)
      invalidData5(`Control property '${property.Path}' cannot be marked both isCode and isFormula.`);
    if (rule2.IsCode)
      return nativeChildAgentRequest({
        AgentType: "FrontendCustomCodeAgent",
        UserMessage: serializeNativeJson({ codeType: "component", requirement, controlId: id3, propertyPath: property.Path }, {
          kind: "object",
          name: "System.Object",
          members: ["codeType", "requirement", "controlId", "propertyPath"].map((name) => ({ name, type: { kind: "string" } }))
        }, "context"),
        DisplayTitle: `Build ${request.Type} custom code`,
        TargetObjectKey: id3,
        InitialDefinition: buildNativeFormCodeInitialDefinition(control, property.Path, this.Bindings.CurrentCulture),
        AdditionalContextFrames: [createNativeContextFrame("form.control", id3), createNativeContextFrame("custom-code", property.Path)],
        ResumeData: this.Placement(request, target2, id3, parentId, index, "FrontendCustomCodeAgent", "property", property.Path)
      });
    if (!rule2.IsFormula)
      invalidData5(`Control property '${property.Path}' is not marked isCode or isFormula.`);
    const intent = new NativeJsonElement(serializeNativeJson({ scope: "form", expectedValueType: "array", insertionContext: { targetType: "workflowControlProperty", controlId: id3, targetPath: property.Path, instruction: requirement }, references: [] }, {
      kind: "object",
      name: "System.Object",
      members: [
        { name: "scope", type: { kind: "string" } },
        { name: "expectedValueType", type: { kind: "string" } },
        { name: "insertionContext", type: { kind: "object", name: "System.Object", members: ["targetType", "controlId", "targetPath", "instruction"].map((name) => ({ name, type: { kind: "string" } })) } },
        { name: "references", type: { kind: "array", clrArray: true, element: { kind: "object", name: "System.Object", members: [] } } }
      ]
    }, "default"));
    parseNativeWorkflowFormulaIntent(intent);
    return nativeChildAgentRequest({
      AgentType: "WorkflowFormulaAgent",
      UserMessage: intent.getRawText(),
      DisplayTitle: `Configure ${request.Type} calculated formula`,
      TargetObjectKey: id3,
      InitialDefinition: buildNativeFormFormulaInitialDefinition(control, property.Path, this.Bindings.CurrentCulture),
      AdditionalContextFrames: [createNativeContextFrame("form.control", id3), createNativeContextFrame("formula", property.Path)],
      ResumeData: this.Placement(request, target2, id3, parentId, index, "WorkflowFormulaAgent", "property", property.Path)
    });
  }
  async BuildAsync(definition, _keyTypes, displayIndex, target2, parentControlId, oneRow, cancellationToken, parentControlType = null) {
    const request = parseNativeFormControlRequest(definition), contract4 = await this.TryLoadContractAsync(request.Type, cancellationToken), agentType = resolveNativeFormControlAgentType(request.Type);
    if (agentType === "FormControlAgent" && request.Requirement === null && contract4 !== null && request.Properties !== null && request.Properties.every((property) => contract4.Properties.has(property.Path)) && request.Properties.every((property) => property.Requirement === null && property.FormulaDirectSource === null || isNativeFormAgentProperty(contract4.Properties.get(property.Path)))) {
      const control = await this.LoadDefaultSampleAsync(request.Type, cancellationToken);
      NativeSampleJsonIdRegenerator.RegenerateIds(control);
      if (control.get("binding")?.getValue(nativeJsonDomTypes.string)?.startsWith("__filter_") === true)
        control.set("binding", string10(""));
      if (oneRow)
        setNativeFormControlOneRow(control);
      applyNativeFormControlOverrides(control, request.Properties, contract4, this.Bindings.JsonDomHashContext);
      applyNativeFormControlPresentationDefaults(control, request.Placeholder, request.NvLabel);
      applyNativeFormControlRunContextDefaults(control, this.Bindings.RunContext);
      const id3 = readNativeFormRequiredString(control, "id", `Default sample for control type '${request.Type}'`), children = [];
      for (const property of request.Properties)
        if (property.Requirement !== null || property.FormulaDirectSource !== null) {
          const rule2 = contract4.Properties.get(property.Path);
          if (property.FormulaDirectSource !== null) {
            if (!rule2.IsFormula || rule2.IsCode)
              argument6(`Control property '${property.Path}' is not a Formula-only property.`);
            try {
              const resolution = await this.Bindings.DirectFormulaResolver.ResolveAsync(property.FormulaDirectSource, cancellationToken);
              NativeFormJsonPointer.SetElement(control, property.Path, resolution.Expression, this.Bindings.JsonDomHashContext);
            } catch (error2) {
              if (!(error2 instanceof NativeDirectFormulaBuildError))
                throw error2;
              const wrapped = new NativeChildRuntimeError("ArgumentException", `${error2.message} (Parameter '${property.Path}')`, null, property.Path);
              Object.defineProperties(wrapped, { cause: { value: error2 }, InnerException: { value: error2 } });
              throw wrapped;
            }
            continue;
          }
          children.push(this.CreateSpecialPropertyRequest(request, property, rule2, control, id3, displayIndex, target2, parentControlId));
        }
      return { DirectControl: control, DirectControlId: id3, ChildRequests: children };
    }
    if (request.Requirement === null || isBuilderWhitespace(request.Requirement))
      argument6(`Control type '${request.Type}' must include requirement when it uses a dedicated control Agent or requests properties outside its control Schema.`);
    const intent = this.CreateControlAgentIntent("create", request.Type, request.Requirement);
    intent.set("parentControlId", string10(parentControlId));
    if (request.Type === "kanban" || request.Type === "gantt")
      for (const key2 of ["dataSource", "fields"]) {
        const value = definition.tryGetProperty(key2);
        if (value !== void 0)
          intent.set(key2, NativeJsonDomNode.parse(value.getRawText(), void 0, {}, this.Bindings.JsonDomHashContext));
      }
    let initial = await this.PrepareInitialControlAsync(request.Type, cancellationToken);
    if (oneRow || request.Properties !== null && request.Properties.length > 0) {
      const control = parseObject2(initial.getRawText(), `Initial definition for control type '${request.Type}' must contain an object.`, this.Bindings.JsonDomHashContext);
      if (oneRow)
        setNativeFormControlOneRow(control);
      if (request.Properties !== null && request.Properties.length > 0)
        applyNativeFormControlOverrides(control, request.Properties, contract4 ?? invalidOperation6(`Control type '${request.Type}' requires a Schema before applying properties.`), this.Bindings.JsonDomHashContext, false);
      initial = publishNativeFormControlNode(control);
    }
    let child3;
    if (agentType === "FormControlAgent")
      child3 = await this.PrepareControlAgentRequestAsync(request.Type, intent, initial, cancellationToken, null, null, parentControlType);
    else {
      const document = await this.Bindings.ResourceCatalog.GetAsync(`schemas/control/${request.Type}/schema.json`, ["control"], cancellationToken) ?? invalidOperation6(`Required control Schema for '${request.Type}' was not found.`);
      const schema = parseObject2(document.Content, `Control Schema '${document.RelativePath}' must be a JSON object.`, this.Bindings.JsonDomHashContext), types2 = schema.get("control_types");
      if (!(types2 instanceof NativeJsonDomArray) || !nativeFormSchemaTypesContain(types2, request.Type))
        invalidData5(`Control Schema '${document.RelativePath}' does not declare control type '${request.Type}'.`);
      intent.set("controlSchema", schema);
      child3 = nativeChildAgentRequest({ AgentType: agentType, UserMessage: intent.toJsonString("context"), DisplayTitle: `Create ${request.Type} control`, InitialDefinition: initial });
    }
    return { DirectControl: null, DirectControlId: null, ChildRequests: [{ ...child3, ResumeData: this.Placement(request, target2, parentControlId, parentControlId, displayIndex, agentType, "control", null, oneRow) }] };
  }
};

// dist/runtime/native-definition-validator.js
var type2 = (clrType, jsonType) => ({ clrType, jsonType });
var array4 = (name, item) => type2(`System.Collections.Generic.IReadOnlyList<${name}>`, { kind: "array", element: item });
var infoType = type2("Akmii.AIBuilder.Engine.Context.DataListInfoDefinition", nativeDataListInfoDefinitionJsonType);
var fieldsType2 = array4("Akmii.AIBuilder.Engine.Context.DataListFieldDefinition", nativeDataListFieldDefinitionJsonType);
var mappingsType = array4("Akmii.AIBuilder.Engine.Context.ListFlowMappingInfo", nativeListFlowMappingInfoJsonType);
var publicFormsType = array4("Akmii.AIBuilder.Engine.Context.DataListPublicFormInfo", nativeDataListPublicFormInfoJsonType);
var layoutsType = array4("Akmii.AIBuilder.Engine.Context.DataListLayoutDefinition", nativeDataListLayoutDefinitionJsonType);
var reminderMetadataType = array4("DataListDefinitionValidator.ReminderMetadata", nativeListReminderMetadataJsonType);
var triggerBindingsType = array4("DataListDefinitionValidator.TriggerBinding", nativeListTriggerBindingJsonType);
var NativeDataListDefinitionValidator = class {
  WorkflowCollectionType;
  Globalization;
  HashContext;
  constructor(WorkflowCollectionType, Globalization, HashContext) {
    this.WorkflowCollectionType = WorkflowCollectionType;
    this.Globalization = Globalization;
    this.HashContext = HashContext;
  }
  Changed(current, previous, metadata2) {
    return changedNativeListDefinitionValue(current, previous, metadata2, this.HashContext);
  }
  async ValidateAsync(definition, resourceCatalog, cancellationToken, baseline = null, requireExactlyOneDefault = true) {
    if (definition === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'definition')", null, "definition");
    if (resourceCatalog === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'catalog')", null, "catalog");
    if (baseline !== null && (nativeListObject(definition.ListInfo).ListId !== nativeListObject(baseline.ListInfo).ListId || nativeListObject(definition.ListInfo).Type !== nativeListObject(baseline.ListInfo).Type))
      throw new NativeChildRuntimeError("AIExecutionStateException", "An existing Data List must retain its ListID and Type.", "AI_EXECUTION_INVALID_STATE");
    if (this.Changed(definition.ListInfo, baseline?.ListInfo ?? null, infoType))
      validateNativeDataListInfo(definition.ListInfo, baseline?.ListInfo ?? null);
    if (this.Changed(definition.Fields, baseline?.Fields ?? null, fieldsType2))
      await this.ValidateFieldsAsync(definition.Fields, nativeListObject(definition.ListInfo).Type, resourceCatalog, cancellationToken, baseline?.Fields ?? null);
    const workflowsChanged = this.Changed(definition.Workflows, baseline?.Workflows ?? null, this.WorkflowCollectionType) || this.Changed(definition.ListFlowMappings, baseline?.ListFlowMappings ?? null, mappingsType);
    if (workflowsChanged)
      validateNativeListFlowMappings(definition.ListFlowMappings, definition.Workflows);
    if (this.Changed(nativeListNotificationMetadata(definition.Notifications), baseline === null ? null : nativeListNotificationMetadata(baseline.Notifications), reminderMetadataType))
      validateNativeListNotifications(definition.Notifications, definition.ListFlowMappings, this.Globalization);
    if (this.Changed(definition.PublicForms, baseline?.PublicForms ?? null, publicFormsType))
      validateNativeListPublicForms(definition.PublicForms);
    if (workflowsChanged || this.Changed(nativeListTriggerBindings(definition.Notifications), baseline === null ? null : nativeListTriggerBindings(baseline.Notifications), triggerBindingsType))
      validateNativeCompletedListWorkflowAssociations(definition.ListFlowMappings, definition.Workflows, definition.Notifications);
    if (this.Changed(definition.Forms, baseline?.Forms ?? null, layoutsType) || nativeListFormBindingsChanged(nativeListObject(definition.ListInfo), baseline?.ListInfo ?? null, this.HashContext)) {
      validateAllNativeDataListForms(definition.Forms, baseline?.Forms);
      validateNativeDataListFormReferencesByIds(nativeListObject(definition.ListInfo), getNativeDataListFormIds(definition), baseline?.ListInfo ?? null);
    }
    if (this.Changed(definition.Layouts, baseline?.Layouts ?? null, layoutsType)) {
      const listType = nativeListObject(definition.ListInfo).Type, savedViews = listType === 128 ? null : baseline?.Layouts;
      validateAllNativeDataListLayouts(definition.Layouts, listType, requireExactlyOneDefault && !sameNativeDefaultViews(definition.Layouts, savedViews), savedViews);
    }
  }
  async ValidateFieldsAsync(fields, listType, resourceCatalog, cancellationToken, baseline = null, resultingFields) {
    if (fields === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'fields')", null, "fields");
    if (resourceCatalog === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'catalog')", null, "catalog");
    validateNativeListFieldIdentities(fields, listType === 128 ? baseline : null, this.HashContext);
    const completeFields = resultingFields ?? fields;
    requireUniqueNativeListFields(completeFields, (field) => field.FieldId, "FieldID");
    requireUniqueNativeListFields(completeFields, (field) => field.FieldName, "FieldName");
    requireUniqueNativeListFields(completeFields, (field) => field.InternalName, "InternalName");
    for (const value of nativeListEnumerable(fields)) {
      const field = nativeListObject(value);
      if (field.Rules.valueKind !== "Object" || isNativePlatformBuiltInListField(listType, field))
        continue;
      const previous = baseline === null ? null : singleNativeDataListField(baseline, (old) => old.FieldId === field.FieldId && old.Type === field.Type);
      if (previous?.Rules.valueKind === "Object" && NativeJsonDomNode.deepEquals(NativeJsonDomNode.parse(previous.Rules.getRawText(), void 0, {}, this.HashContext), NativeJsonDomNode.parse(field.Rules.getRawText(), void 0, {}, this.HashContext)))
        continue;
      await validateNativeDataListFieldRulesAsync(resourceCatalog, field.Type, field.Rules, cancellationToken, null, true, previous?.Rules ?? null, this.HashContext);
    }
  }
};

// dist/runtime/native-object-validation.js
function ensureNativeListWorkflowBundleRetainsIdentity(bundle, saved) {
  const nextTriggerIds = new Set((bundle.Triggers ?? []).map((trigger) => nativeListObject(trigger).ID));
  if (nativeListObject(saved.Workflow).Id !== nativeListObject(bundle.Workflow).Id || nativeListObject(saved.Mapping).DefKey !== nativeListObject(bundle.Mapping).DefKey || (saved.Triggers ?? []).some((trigger) => !nextTriggerIds.has(nativeListObject(trigger).ID)))
    nativeChildArgument("Retain Workflow identities and existing triggers. Deletion requires separate approval.");
}
var NativeDataListObjectValidation = class {
  DefinitionValidator;
  Regex;
  constructor(DefinitionValidator, Regex) {
    this.DefinitionValidator = DefinitionValidator;
    this.Regex = Regex;
  }
  IsProtectedField(field, listType) {
    return isProtectedNativeDataListField(field, listType);
  }
  EnsureNoReferences(definition, identities2) {
    const path2 = findNativeListDefinitionReference(definition, identities2, "", this.Regex);
    if (path2 !== null)
      nativeChildArgument(`The object is still referenced at '${path2}'. Update or remove that dependency first.`);
  }
  ListInfo(info, baseline = null) {
    validateNativeDataListInfo(info, baseline);
  }
  FieldsAsync(fields, listType, resourceCatalog, ct, baseline = null) {
    return this.DefinitionValidator.ValidateFieldsAsync(fields, listType, resourceCatalog, ct, baseline);
  }
  FieldChangesAsync(upserts, resultingFields, listType, resourceCatalog, ct, baseline = null) {
    return this.DefinitionValidator.ValidateFieldsAsync(upserts, listType, resourceCatalog, ct, baseline, resultingFields);
  }
  View(view, listType, baseline) {
    validateNativeDataListLayout(view, listType, baseline);
  }
  Form(form, baseline) {
    validateAllNativeDataListForms([form], baseline ? [baseline] : null);
  }
  Notification(notification, mapping = null) {
    validateNativeListNotifications([notification], mapping === null ? [] : [mapping], this.DefinitionValidator.Globalization);
  }
  PublicForm(form) {
    validateNativeListPublicForms([form]);
  }
  WorkflowBundle(bundle, baseline) {
    validateNativeListFlowMappings([nativeListObject(bundle).Mapping], [bundle.Workflow]);
    validateNativeListNotifications(bundle.Triggers, [bundle.Mapping], this.DefinitionValidator.Globalization, baseline?.Triggers, this.DefinitionValidator.HashContext);
    if (isBuilderWhitespace(nativeListObject(bundle.Workflow).Id ?? ""))
      nativeChildArgument("The saved Workflow requires its actual ID.");
  }
};

// dist/runtime/native-list-metadata.js
function mergeNativeListMetadataObject(target2, patch) {
  for (const [key2, value] of patch) {
    const existing = target2.get(key2);
    if (existing instanceof NativeJsonDomObject && value instanceof NativeJsonDomObject)
      mergeNativeListMetadataObject(existing, value);
    else
      target2.set(key2, value?.deepClone() ?? null);
  }
}
function mergeNativeListMetadataLayout(current, patch, serialization, hashContext) {
  const target2 = isNativeUnconfiguredListInfoLayoutView(current) ? new NativeJsonDomObject(void 0, void 0, hashContext) : NativeJsonDomNode.parse(current.getRawText(), void 0, {}, hashContext)?.asObject() ?? null;
  if (target2 === null)
    nativeChildArgument("Existing LayoutView must be an object.");
  mergeNativeListMetadataObject(target2, nativeListObject(NativeJsonDomNode.parse(patch.getRawText(), void 0, {}, hashContext)).asObject());
  return serialization.SerializeDefaultNodeToElement(target2);
}
var NativeListUpdateMetadataHandler = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  async ExecuteAsync(title = null, description2 = null, isVerRecord = null, hasComment = null, layoutView = null, cancellationToken) {
    if (title === null && description2 === null && isVerRecord === null && hasComment === null && layoutView === null)
      nativeChildArgument("At least one editable listInfo property is required.");
    if (title !== null && isBuilderWhitespace(title))
      nativeChildArgument("title cannot be empty.", "title");
    if (layoutView !== null && layoutView.valueKind !== "Object")
      nativeChildArgument("layoutView must be a JSON object.", "layoutView");
    const context = this.Services.AgentContext.GetRequired(this.Services.ContextType), definition = context.State.ListDefinition;
    if (definition === null)
      throw new NativeChildRuntimeError("AIExecutionStateException", "Data List definition must be initialized before metadata can be updated.", "AI_EXECUTION_INVALID_STATE");
    const current = nativeListObject(definition.ListInfo), updated = {
      ...current,
      Title: title === null ? current.Title : trimBuilderWhitespace(title),
      Description: description2 ?? current.Description,
      IsVerRecord: isVerRecord ?? current.IsVerRecord,
      HasComment: hasComment ?? current.HasComment,
      IsItemPerm: true,
      LayoutView: layoutView === null ? current.LayoutView : mergeNativeListMetadataLayout(current.LayoutView, layoutView, this.Services, this.Services.HashContext)
    };
    validateNativeDataListInfo(updated, current);
    if (nativeListFormBindingsChanged(updated, current, this.Services.HashContext))
      validateNativeDataListFormReferencesByIds(updated, getNativeDataListFormIds(definition), current);
    await this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (state2) => new NativeListAgentState(state2.State.Codecs, { ...state2.State, ListDefinition: { ...definition, ListInfo: updated } }), cancellationToken);
    return NativeToolExecutionResult.Ok({ updated: true, title: updated.Title, type: updated.Type, isVerRecord: updated.IsVerRecord, hasComment: updated.HasComment, isItemPerm: updated.IsItemPerm });
  }
};
var nativeListMetadataParameters = [
  { Name: "title", ClrType: "System.String", Description: "New non-empty Data List title.", Optional: true, DefaultValue: null },
  { Name: "description", ClrType: "System.String", Description: "New Data List description; an empty string clears it.", Optional: true, DefaultValue: null },
  { Name: "isVerRecord", ClrType: "System.Nullable<System.Boolean>", Description: "Whether record version history is enabled.", Optional: true, DefaultValue: null },
  { Name: "hasComment", ClrType: "System.Nullable<System.Boolean>", Description: "Whether comments are enabled for records.", Optional: true, DefaultValue: null },
  { Name: "layoutView", ClrType: "System.Nullable<System.Text.Json.JsonElement>", Description: "Partial LayoutView object; supplied properties are merged into the existing configuration. The resulting add, edit, and view values must be non-empty.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeListUpdateMetadataTool = class _NativeListUpdateMetadataTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_update_metadata";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeListUpdateMetadataTool.ToolName;
  }
  get EventDisplayName() {
    return "Update Data List Metadata";
  }
  get Description() {
    return "Update the mutable listInfo properties: title, description, version records, comments, and LayoutView. Type and identifiers are immutable.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["title", "isVerRecord", "hasComment"]);
  }
  CreateHandler(context) {
    const handler = new NativeListUpdateMetadataHandler(this.bindings.GetExecutionServices(context));
    return this.bindings.BindHandler((...args) => handler.ExecuteAsync(...args), nativeListMetadataParameters);
  }
};

// dist/runtime/native-sample-data.js
var isValidationException = (error2) => error2 instanceof NativeChildRuntimeError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException", "AIExecutionStateException"].includes(error2.exceptionType);
var NativeListSetSampleDataHandler = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  async ExecuteAsync(items2 = null, cancellationToken) {
    this.Services.ThrowIfCancellationRequested(cancellationToken);
    const list = this.Services.AgentContext.GetRequired(this.Services.ContextType);
    if (ordinalIgnoreCaseKey(list.Requirements.Operation ?? "") !== "CREATE")
      return NativeToolExecutionResult.Reject("sample_data_create_only", "Sample data requires an explicit create operation.");
    const definition = list.State.ListDefinition;
    if (definition === null)
      return NativeToolExecutionResult.Reject("sample_data_not_initialized", "Initialize and configure the Data List before setting sample data.");
    try {
      const input2 = items2 ?? new NativeJsonElement();
      if (!["Array", "Null", "Undefined"].includes(input2.valueKind))
        return NativeToolExecutionResult.Reject("sample_data_invalid", "items must be an array or null.");
      const requestedCount = input2.valueKind === "Array" ? input2.getArrayLength() : 0, candidates = /* @__PURE__ */ new Map();
      const rows3 = input2.valueKind === "Array" ? input2.enumerateArray() : null;
      for (let rowIndex = 0; rowIndex < Math.min(requestedCount, nativeMaxSampleDataItems); rowIndex++) {
        const row = nativeListObject(rows3).next().value;
        if (row.valueKind !== "Object")
          nativeChildArgument("Each sample record must be a FieldName-to-string object.");
        const values = /* @__PURE__ */ new Map();
        for (const property of row.enumerateObject()) {
          if (property.value.valueKind !== "String" || values.has(property.name))
            nativeChildArgument(`'${property.name}' must be a unique FieldName with a string value.`);
          values.set(property.name, property.value.getString());
        }
        if (values.size === 0)
          nativeChildArgument("Each sample record must contain field values.");
        candidates.set(BigInt(candidates.size) + 1n, values);
      }
      const previousIds = definition.Items === null ? [] : [...definition.Items.keys()], replacement = /* @__PURE__ */ new Map();
      let index = 0;
      for (const row of candidates.values()) {
        const id3 = index < previousIds.length ? previousIds[index] : this.Services.IdGenerator.NextId();
        if (replacement.has(id3))
          throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: ${id3}`);
        replacement.set(id3, row);
        index++;
      }
      const savedSamples = nativeListObject(list.State.ObjectWrites).get("samples");
      if (savedSamples !== void 0 && savedSamples !== this.Services.SerializeSampleRecords(replacement))
        return NativeToolExecutionResult.Reject("sample_data_already_saved", "Creation sample records are already saved and cannot be modified. Replay the same records or omit this operation.");
      const updated = { ...definition, Items: replacement }, warnings = this.Services.Validator.GetWarnings(updated);
      await this.Services.AgentContext.UpdateStateAsync(this.Services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: updated }), cancellationToken);
      return NativeToolExecutionResult.Ok({ sampleDataSet: true, count: replacement.size, truncated: requestedCount > replacement.size, warnings });
    } catch (error2) {
      if (!isValidationException(error2))
        throw error2;
      return NativeToolExecutionResult.Reject("sample_data_invalid", error2.message);
    }
  }
};
var nativeSampleDataParameters = [
  { Name: "items", ClrType: "System.Nullable<System.Text.Json.JsonElement>", Description: "Complete replacement sample records, keyed by exact FieldName, with string values. No record IDs.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeListSetSampleDataTool = class _NativeListSetSampleDataTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_set_sample_data";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeListSetSampleDataTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Data List Sample Data";
  }
  get Description() {
    return `Replace creation-only sample data with the exact count and scenario requested in the approved plan. Default to ${nativeDefaultSampleDataItems} only when samples were requested without a count; keep only the first ${nativeMaxSampleDataItems} records if more are supplied. Missing, null or empty items means no sample data. Call after all fields are configured. Use exact FieldName keys and string values, without record IDs. Field/value validation issues are advisory only: records are retained unchanged and the first issue is returned in warnings. Do not retry or request user input solely because of these warnings. Omit generated/read-only fields and never invent external IDs. Numbers use invariant strings; switches use true/false; dates use ISO strings; times use HH:mm:ss; radio values match Rules.choices. The tool generates stable IDs for creation; completed tool boundaries persist ready records through object operations.`;
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(_call) {
    return null;
  }
  get InputSchemaJson() {
    return nativeSampleDataInputSchema;
  }
  CreateHandler(context) {
    const handler = new NativeListSetSampleDataHandler(this.bindings.GetExecutionServices(context));
    return this.bindings.BindHandler((...args) => handler.ExecuteAsync(...args), nativeSampleDataParameters);
  }
};
var nativeSampleDataInputSchema = '{\n  "type":"object","additionalProperties":false,\n  "properties": {\n    "items": {\n      "type":["array","null"],\n      "items": {\n        "type":"object","minProperties":1,"additionalProperties":{"type":"string"}\n      }\n    }\n  }\n}';

// dist/runtime/native-dashboard-form-support.js
var NativeDashboardFormSupport = class {
  Bindings;
  static FormSamplePath = "samples/dashboard/form/default.json";
  static FormSampleIndexPath = "samples/dashboard/form/index.json";
  static LayoutSampleIndexPath = "samples/dashboard/layout/index.json";
  static FormSchemaPath = "schemas/dashboard/form/schema.json";
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  static async InitializeAsync(resourceCatalog, title, description2, serialization, hashContext, cancellationToken) {
    const sample = await resourceCatalog.GetAsync(this.FormSamplePath, ["dashboard/form"], cancellationToken);
    if (sample === null)
      return null;
    const definition = NativeJsonDomNode.parse(sample.Content, void 0, {}, hashContext)?.asObject() ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", "Dashboard Form sample must contain a JSON object.");
    })();
    NativeSampleJsonIdRegenerator.RegenerateIds(definition);
    definition.set("title", NativeJsonDomValue.create(title, nativeJsonDomTypes.string));
    this.SetHeadingValue(definition, "page_title_text", title);
    this.SetHeadingValue(definition, "page_title_description", description2 === null ? "" : trimBuilderWhitespace(description2));
    return serialization.SerializeDefaultNodeToElement(definition);
  }
  static GetControlsSummary(definition, hashContext) {
    return projectNativeFormRoots(readNativeFormDefinition(definition, "Dashboard Form", hashContext).Controls);
  }
  static NeedsInitialization(definition) {
    if (definition.valueKind === "Null" || definition.valueKind === "Undefined")
      return true;
    if (definition.valueKind !== "Object")
      return false;
    const children = definition.tryGetProperty("children");
    return children === void 0 || children.valueKind === "Null" || children.valueKind === "Array" && children.getArrayLength() === 0;
  }
  static SetHeadingValue(definition, label3, value) {
    const location = nativeFormFindLocation(nativeFormDomView(definition), (control) => {
      const labelNode = nativeFormDomNode(control.get("nv_label"));
      return labelNode?.getValue(nativeJsonDomTypes.string) === label3;
    });
    if (location === void 0)
      return;
    const heading2 = nativeListObject(nativeFormDomNode(location.control)).asObject(), attrs = heading2.get("attrs");
    if (!(attrs instanceof NativeJsonDomObject))
      return;
    const headc = attrs.get("headc");
    if (!(headc instanceof NativeJsonDomObject))
      return;
    const title = headc.get("title");
    if (title instanceof NativeJsonDomObject && title.containsKey("value"))
      title.set("value", NativeJsonDomValue.create(value, nativeJsonDomTypes.string));
  }
  Read() {
    const context = this.Bindings.AgentContext.GetRequired(createNativeDashboardContextType(this.Bindings.Context));
    const state2 = context.State.Definition ?? (() => {
      throw new NativeChildRuntimeError("InvalidOperationException", "Dashboard form definition must be initialized before this operation.");
    })();
    const value = readNativeFormDefinition(state2, "Dashboard Form", this.Bindings.JsonDomHashContext);
    return { Definition: value.Definition, Roots: value.Controls };
  }
  SaveAsync(definition, cancellationToken) {
    return this.Bindings.AgentContext.UpdateStateAsync(createNativeDashboardContextType(this.Bindings.Context), (current) => {
      if (current.State.Definition === null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Dashboard LayoutView must be initialized before editing its Form.");
      return new NativeDashboardAgentState({ ...current.State, Definition: this.Bindings.SerializeDefaultNodeToElement(definition) });
    }, cancellationToken);
  }
  static ReadId(control) {
    const value = nativeListObject(control).get("id");
    if (value instanceof NativeJsonDomValue) {
      const id3 = value.tryGetValue(nativeJsonDomTypes.string);
      if (id3.success && id3.value !== null && !isBuilderWhitespace(id3.value))
        return id3.value;
    }
    throw new NativeChildRuntimeError("InvalidDataException", "Dashboard controls must contain a non-empty id.");
  }
  static Find(definition, controlId) {
    const location = findNativeFormControlLocation(definition, controlId);
    return location === void 0 ? null : nativeListObject(nativeFormDomNode(location.control)).asObject();
  }
};

// dist/runtime/native-analytics-form-support.js
var NativeAnalyticsFormSupport = class {
  static Find = findNativeAnalyticsFormControl;
  static ReadExtension = readNativeAnalyticsFormExtension;
  static AttachExtension = attachNativeAnalyticsFormExtension;
  static ReplaceExtension = replaceNativeAnalyticsFormExtension;
  static ReplaceControl = replaceNativeAnalyticsFormControl;
  static Summarize = summarizeNativeAnalyticsForm;
  static Read(accessor, bindings) {
    const current = accessor.Current;
    if (current instanceof NativeDashboardAgentContext)
      return this.ReadDashboard(accessor, bindings);
    if (current instanceof NativeListFormAgentContext)
      return this.ReadDataList(accessor, bindings);
    throw new NativeChildRuntimeError("InvalidOperationException", `Agent '${accessor.Current.AgentType ?? ""}' does not own a supported Form definition.`);
  }
  static ReadDashboard(accessor, bindings) {
    const support = new NativeDashboardFormSupport({
      AgentContext: accessor,
      Context: bindings.Dashboard,
      JsonDomHashContext: bindings.JsonDomHashContext,
      SerializeDefaultNodeToElement: (node) => bindings.SerializeDefaultNodeToElement(node)
    }), value = support.Read();
    return { ...value, SaveAsync: (updated, cancellationToken) => support.SaveAsync(updated, cancellationToken) };
  }
  static ReadDataList(accessor, bindings) {
    const support = new NativeDataListFormSupport({
      AgentContext: accessor,
      ContextType: bindings.ListFormContextType,
      JsonDomHashContext: bindings.JsonDomHashContext,
      SerializeDefaultNodeToElement: (node) => bindings.SerializeDefaultNodeToElement(node)
    }), value = support.Read();
    return { ...value, SaveAsync: (updated, cancellationToken) => support.SaveAsync(updated, cancellationToken) };
  }
};

// dist/runtime/native-delegated-control-artifact-applicators.js
var NativeDelegatedControlArtifactApplicator = class _NativeDelegatedControlArtifactApplicator extends NativeJsonChildArtifactApplicator {
  ExpectedControlType;
  Bindings;
  constructor(parentAgentType, artifactType3, ExpectedControlType, Bindings) {
    super(parentAgentType, artifactType3, "id", Bindings.JsonDomHashContext);
    this.ExpectedControlType = ExpectedControlType;
    this.Bindings = Bindings;
  }
  async ApplyAsync(parentContext, artifact, expectedTargetKey, cancellationToken) {
    const [content, targetKey2] = this.ParseAndValidate(artifact, expectedTargetKey);
    this.ValidateControlType(content, artifact);
    const definition = this.Bindings.SerializeDefaultNodeToElement(content);
    if (!(parentContext.Current instanceof NativeWorkflowControlAgentContext))
      nativeExecutionStateError(`Agent '${parentContext.Current.AgentType}' cannot receive control Artifact '${artifact.ArtifactType}'.`);
    return await this.ApplyToControlAsync(parentContext, artifact, targetKey2, definition, cancellationToken);
  }
  async ApplyToControlAsync(parentContext, artifact, targetKey2, definition, cancellationToken) {
    const context = parentContext.GetRequired(this.Bindings.ControlContextType);
    if (_NativeDelegatedControlArtifactApplicator.IsAlreadyApplied(context.State.AppliedChildArtifacts, artifact))
      return [targetKey2, false];
    await parentContext.UpdateStateAsync(this.Bindings.ControlContextType, (current) => new NativeWorkflowControlAgentState({
      ...current.State,
      Definition: definition,
      AppliedChildArtifacts: _NativeDelegatedControlArtifactApplicator.AddApplied(current.State.AppliedChildArtifacts, artifact)
    }), cancellationToken);
    return [targetKey2, true];
  }
  ValidateControlType(content, artifact) {
    const controlType = content.get("type")?.getValue(nativeJsonDomTypes.string) ?? nativeExecutionStateError(`Child Artifact '${artifact.RunId}' is missing control type.`);
    if (this.ExpectedControlType !== null && controlType !== this.ExpectedControlType)
      nativeExecutionStateError(`Child Artifact '${artifact.RunId}' returned control type '${controlType}', expected '${this.ExpectedControlType}'.`);
  }
};
var NativeWorkflowSpecializedControlArtifactApplicator = class extends NativeDelegatedControlArtifactApplicator {
  constructor(artifactType3, controlType, bindings) {
    super("FormControlAgent", artifactType3, controlType, bindings);
  }
};
var NativeWorkflowCollectionSceneArtifactApplicator = class _NativeWorkflowCollectionSceneArtifactApplicator extends NativeDelegatedControlArtifactApplicator {
  constructor(bindings) {
    super("FormControlAgent", "workflow-collection-control-definition", null, bindings);
  }
  ValidateControlType(content, artifact) {
    content.get("type")?.getValue(nativeJsonDomTypes.string) ?? nativeExecutionStateError(`Child Artifact '${artifact.RunId}' is missing control type.`);
    if (!_NativeWorkflowCollectionSceneArtifactApplicator.IsCompatibleRoot(content))
      nativeExecutionStateError(`Child Artifact '${artifact.RunId}' must return a collection root or a container scene with exactly one Collection.`);
  }
  static IsCompatibleRoot(content) {
    if (content === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    return content.get("type")?.getValue(nativeJsonDomTypes.string) === "collection" || content.get("type")?.getValue(nativeJsonDomTypes.string) === "container" && this.CountCollections(content) === 1;
  }
  static CountCollections(node) {
    let count = 0;
    if (node instanceof NativeJsonDomObject) {
      const self = this.IsCollection(node) ? 1 : 0;
      for (const [, value] of node)
        count = this.CheckedSum(count, this.CountCollections(value));
      count = self + count | 0;
    } else if (node instanceof NativeJsonDomArray)
      for (const value of node)
        count = this.CheckedSum(count, this.CountCollections(value));
    return count;
  }
  static IsCollection(item) {
    const type3 = item.get("type");
    if (!(type3 instanceof NativeJsonDomValue))
      return false;
    const value = type3.tryGetValue(nativeJsonDomTypes.string);
    return value.success && value.value === "collection";
  }
  static CheckedSum(left, right) {
    const sum2 = left + right;
    if (sum2 > 2147483647 || sum2 < -2147483648)
      throw new NativeChildRuntimeError("OverflowException", "Arithmetic operation resulted in an overflow.");
    return sum2;
  }
};

// dist/runtime/native-dashboard-form-tools.js
async function validateCompleteNativeDashboardForm(definition, resourceCatalog, cancellationToken, isNew = false) {
  normalizeNativeNewFormDefinition(definition, isNew);
  const roots = nativeListObject(definition).get("children");
  if (!(roots instanceof NativeJsonDomArray))
    return NativeToolExecutionResult.Reject("dashboard_form_validation_failed", "Dashboard form must contain a children array.");
  if (await nativeListObject(resourceCatalog).GetAsync(NativeDashboardFormSupport.FormSchemaPath, ["dashboard/form"], cancellationToken) === null)
    return NativeToolExecutionResult.Reject("dashboard_schema_not_found", "Dashboard Form schema was not found.");
  const errors = validateNativeFormControlStructure(roots, "$['children']");
  validateNativeDashboardVariableReferences(definition, "tempVars", errors);
  validateNativeDashboardVariableReferences(definition, "filterVars", errors);
  const actionValue = definition.get("actions"), actions3 = actionValue instanceof NativeJsonDomArray ? actionValue : null;
  if (definition.get("actions") !== null && actions3 === null)
    errors.push("$['actions'] must be an array or null.");
  else if (actions3 !== null) {
    for (const node of actions3)
      if (!(node instanceof NativeJsonDomObject) || !(node.get("id") instanceof NativeJsonDomValue))
        errors.push("Each Action must be an object with an id.");
  }
  const formAction = definition.get("formAction"), onLoad = formAction instanceof NativeJsonDomObject ? formAction.get("onLoad") : null;
  if (onLoad instanceof NativeJsonDomValue) {
    const actionId = onLoad.tryGetValue(nativeJsonDomTypes.string);
    if (actionId.success) {
      let found = false;
      if (actions3 !== null) {
        for (const item of actions3)
          if ((item?.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === actionId.value) {
            found = true;
            break;
          }
      }
      if (actions3 === null || !found)
        errors.push("formAction.onLoad must reference an Action in actions.");
    }
  }
  return errors.length === 0 ? new NativeToolExecutionResult({ valid: true }) : NativeToolExecutionResult.Reject("dashboard_form_validation_failed", errors.join("; "), { errors });
}
var cancellation = { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true };
var nativeDashboardGetSamplesParameters = [cancellation];
var nativeDashboardValidateParameters = [
  { Name: "isNew", ClrType: "System.Boolean", Description: "Whether this is validating a newly created Form. New Forms remove empty template title and Operations containers.", Optional: true, DefaultValue: false },
  cancellation
];
function createCompleteNativeDashboardGetFormSamples(resourceCatalog, isInvalidDataException) {
  return async (cancellationToken) => {
    let index;
    try {
      index = await nativeListObject(resourceCatalog).GetAsync(NativeDashboardFormSupport.FormSampleIndexPath, ["dashboard/form"], cancellationToken);
    } catch (error2) {
      if (!(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "InvalidDataException") && !isInvalidDataException(error2))
        throw error2;
      index = null;
    }
    return new NativeToolExecutionResult({
      index: index === null || index.Content === null || isBuilderWhitespace(index.Content) ? '{"samples":[]}' : index.Content,
      defaultSample: NativeDashboardFormSupport.FormSamplePath
    });
  };
}
function createCompleteNativeDashboardFormValidation(support, resourceCatalog) {
  return async (isNew = false, cancellationToken) => {
    const { Definition } = support.Read();
    normalizeNativeNewFormDefinition(Definition, isNew);
    if (isNew)
      await support.SaveAsync(Definition, cancellationToken);
    return await validateCompleteNativeDashboardForm(Definition, resourceCatalog, cancellationToken);
  };
}
var NativeDashboardFormGetSamplesTool = class _NativeDashboardFormGetSamplesTool extends NativeAIBuilderTool {
  operations;
  static ToolName = "dashboard_form_get_samples";
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get Name() {
    return _NativeDashboardFormGetSamplesTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Dashboard Form Samples";
  }
  get Description() {
    return "Return the approved Dashboard Form sample catalog. The default sample is available even when the catalog index is empty.";
  }
  get AgentContextType() {
    return this.operations.GetDashboardAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.operations.MaterializeGetSamplesHandler(createCompleteNativeDashboardGetFormSamples(this.operations.GetResourceCatalog(context), (error2) => this.operations.IsInvalidDataException(error2)), nativeDashboardGetSamplesParameters);
  }
};
var NativeDashboardFormValidateTool = class _NativeDashboardFormValidateTool extends NativeAIBuilderTool {
  operations;
  static ToolName = "dashboard_form_validate";
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get Name() {
    return _NativeDashboardFormValidateTool.ToolName;
  }
  get EventDisplayName() {
    return "Validate Dashboard Form";
  }
  get Description() {
    return "Validate the Dashboard Form root structure, control IDs, temporary variables, filter variables, and onLoad Action reference.";
  }
  get AgentContextType() {
    return this.operations.GetDashboardAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const support = this.operations.GetFormSupport(context), resourceCatalog = this.operations.GetResourceCatalog(context);
    return this.operations.MaterializeValidateHandler(createCompleteNativeDashboardFormValidation(support, resourceCatalog), nativeDashboardValidateParameters);
  }
};

// dist/runtime/native-form-context-support.js
function invalidData6(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeFormContextSupport = class {
  static ReadDefinition = readNativeFormContextDefinition;
  static Read = readNativeFormDefinitionForContext;
  static SaveAsync(bindings, definition, cancellationToken) {
    return bindings.AgentContext.SetDefinitionAsync(bindings.SerializeDefaultNodeToElement(definition), cancellationToken);
  }
  static GetSchemaResource(agentTypeOrAccessor) {
    const agentType = typeof agentTypeOrAccessor === "string" ? agentTypeOrAccessor : agentTypeOrAccessor.Current.AgentType;
    switch (agentType) {
      case "WorkflowFormAgent":
        return ["schemas/workflow/form/schema.json", ["workflow/form"]];
      case "ListFormAgent":
        return ["schemas/datalist/form/schema.json", ["datalist/form"]];
      case "PublicFormFormAgent":
        return ["schemas/datalist/publicform/form/schema.json", ["datalist/publicform/form", "datalist/form"]];
      case "DashboardAgent":
        return ["schemas/dashboard/form/schema.json", ["dashboard/form"]];
      default:
        throw new NativeChildRuntimeError("InvalidOperationException", `Agent '${agentType}' is not a supported Form Agent.`);
    }
  }
  static async LoadSchemaAsync(resourceCatalog, agentTypeOrAccessor, logger, hashContext, cancellationToken) {
    const agentType = typeof agentTypeOrAccessor === "string" ? agentTypeOrAccessor : agentTypeOrAccessor.Current.AgentType;
    const [schemaPath, scopes] = this.GetSchemaResource(agentType);
    nativeListObject(logger).LogDebug("Loading Form schema. AgentType={AgentType} SchemaPath={SchemaPath} Scopes={Scopes}", agentType, schemaPath, scopes.join(","));
    const document = await nativeListObject(resourceCatalog).GetAsync(schemaPath, scopes, cancellationToken);
    if (document === null) {
      nativeListObject(logger).LogWarning("Form schema was not found. AgentType={AgentType} SchemaPath={SchemaPath} Scopes={Scopes}", agentType, schemaPath, scopes.join(","));
      throw new NativeChildRuntimeError("InvalidOperationException", `Form schema '${schemaPath}' was not found.`);
    }
    nativeListObject(logger).LogDebug("Loaded Form schema. AgentType={AgentType} SchemaPath={SchemaPath} ContentLength={ContentLength}", agentType, schemaPath, nativeListObject(document.Content).length);
    return NativeJsonDomNode.parse(document.Content, void 0, {}, hashContext)?.asObject() ?? invalidData6(`Form schema '${schemaPath}' must contain a JSON object.`);
  }
};
var NativeFormControlMutationSupport = class {
  static ReadForm(bindings) {
    return NativeFormContextSupport.Read(bindings, "Form", "mutating controls");
  }
  static Find = findNativeFormControlLocation;
  static FindRequired(roots, formRoot, controlId) {
    return findNativeFormRequiredControl(roots, formRoot, controlId);
  }
  static ParentId = readNativeFormParentId;
  static ReadId(control, description2) {
    const value = nativeListObject(control).get("id");
    if (value instanceof NativeJsonDomValue) {
      const id3 = value.tryGetValue(nativeJsonDomTypes.string);
      if (id3.success && typeof id3.value === "string" && !isBuilderWhitespace(id3.value))
        return id3.value;
    }
    return description2;
  }
  static SaveAsync = NativeFormContextSupport.SaveAsync;
};

// dist/runtime/native-form-control-replacement.js
function getNativeFormControlWorkflowVariables(bindings) {
  const current = bindings.AgentContext.Current;
  return current instanceof NativeWorkflowFormAgentContext ? bindings.ContextOperations.GetRequiredWorkflowFrame(current.Requirements.ContextScope).Variables : null;
}
function nullReference8() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function validateBinding(variables, owner, property, requiredType) {
  const issue4 = validateNativeFormControlWorkflowBinding(variables, owner, property, requiredType);
  return issue4 === null ? null : NativeToolExecutionResult.Reject(issue4.Code, issue4.Message);
}
async function validateNativeFormControlReplacementAsync(bindings, form, existing, replacement, cancellationToken, workflowVariables = null) {
  workflowVariables ??= getNativeFormControlWorkflowVariables(bindings);
  const type3 = (replacement.get("type") ?? nullReference8()).getValue(nativeJsonDomTypes.string);
  let bindingError = validateBinding(workflowVariables, replacement, "binding", requiredNativeFormControlVariableType(type3));
  if (bindingError !== null)
    return bindingError;
  if (type3 === "daterange") {
    bindingError = validateBinding(workflowVariables, (replacement.get("attrs") ?? nullReference8()).asObject(), "binding-date-range", "date");
    if (bindingError !== null)
      return bindingError;
    if ((replacement.get("binding")?.toString() ?? null) === (replacement.get("attrs")?.get("binding-date-range")?.toString() ?? null))
      return NativeToolExecutionResult.Reject("control_binding_invalid", "Date range requires two distinct date variables.");
  }
  const remainingIds = collectNativeFormControlIds(replacement);
  for (const removedId of collectNativeFormControlIds(existing)) {
    if (remainingIds.has(removedId))
      continue;
    const references = findNativeFormReferences(form, existing, removedId);
    if (references.length > 0)
      return NativeToolExecutionResult.Reject("control_has_references", `Replacement removes referenced control '${removedId ?? ""}'.`, { references });
  }
  const validation2 = await new NativeWorkflowFormDefinitionValidator(bindings.ResourceCatalog, bindings.Validation).ValidateControlSubtreeAsync(bindings.SerializeDefaultNodeToElement(replacement), cancellationToken);
  return validation2.IsValid ? null : NativeToolExecutionResult.Reject("control_validation_failed", "Replacement control failed validation.", { Issues: validation2.Issues });
}

// dist/runtime/native-list-date-picker-default.js
function datePickerContext(services) {
  if (services.RunContext == null)
    return { ...services.DateContext };
  const context = {};
  for (const key2 of ["currentTime", "timeZone"]) {
    if (!services.RunContext.has(key2))
      continue;
    const value = services.RunContext.get(key2);
    const decoded = value instanceof NativeJsonElement ? value.valueKind === "Undefined" ? void 0 : JSON.parse(value.getRawText()) : value === void 0 ? void 0 : materializeProviderJson(value);
    context[key2] = decoded instanceof Map ? Object.fromEntries(decoded) : decoded;
  }
  return context;
}
async function configureNativeListDatePickerDefault(rules, defaultValue2, useInferredMode, services, utcNow, signal) {
  if (useInferredMode)
    rules.remove(datePickerMode);
  if (!rules.containsKey(datePickerMode)) {
    const supplied = defaultValue2 !== null && defaultValue2.valueKind !== "Null" && defaultValue2.valueKind !== "Undefined";
    rules.set(datePickerMode, NativeJsonDomValue.create(supplied ? "1" : "none", nativeJsonDomTypes.string, void 0, rules.hashContext));
  }
  const mode = JSON.parse(rules.get(datePickerMode)?.toJsonString() ?? "null");
  const context = mode === "0" ? datePickerContext(services) : {};
  if (mode === "0" && !Object.hasOwn(context, "currentTime"))
    context.currentTime = utcNow();
  const zones = mode === "0" && context.timeZone !== void 0 ? await services.ResourceCatalog.GetAsync(datePickerTimeZoneResource, ["timezone"], signal) : null;
  const date = resolveDatePickerDefault(mode, defaultValue2?.valueKind === "String" ? defaultValue2.getString() : null, context, () => zones === null ? void 0 : JSON.parse(zones.Content), (path2, message2) => {
    throw new NativeDataListFieldRulesValidationError("datepicker", path2, message2, [], null);
  });
  return date === void 0 ? null : new NativeJsonElement(JSON.stringify(date));
}

// dist/runtime/native-list-field-lookup.js
var nativeFieldLookupError = (type3) => (path2, message2) => {
  throw new NativeDataListFieldRulesValidationError(type3, path2, message2, [], null);
};
async function resolveNativeFieldLookupRules(type3, rules, requested, lists, signal) {
  const fail2 = nativeFieldLookupError(type3);
  const sources = /* @__PURE__ */ new Map();
  for (const binding2 of collectFieldLookupBindings(type3, rules, requested, fail2)) {
    if (!sources.has(binding2.listId)) {
      let metadata2 = null;
      try {
        metadata2 = await lists?.GetDataListMetadataAsync(binding2.listId, signal) ?? null;
      } catch (error2) {
        if (!(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "NotSupportedException"))
          throw error2;
      }
      sources.set(binding2.listId, metadata2);
    }
    applyFieldLookupBinding(binding2, sources.get(binding2.listId), fail2);
  }
}

// dist/runtime/native-list-initialize.js
var invalidOperation7 = (message2) => {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
};
var invalidData7 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeListInitializeFields = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  NextId() {
    return this.Services.IdGenerator.NextStringId();
  }
  async CreateInitialFieldsAsync(requests, existing, cancellationToken) {
    const created = [], services = this.Services;
    const utcNow = services.UtcNow?.() ?? (/* @__PURE__ */ new Date()).toISOString();
    const ordered = [...nativeListEnumerable(requests)].map((value) => {
      const request = nativeListObject(value), type3 = request.Type;
      return { request, order: type3 === "calculated-column" || type3 === "autonumber" ? 1 : 0 };
    }).sort((left, right) => left.order - right.order);
    for (const { request } of ordered) {
      const sample = await nativeListObject(services.ResourceCatalog).GetAsync(`samples/datalist/field/${request.Type}/default.json`, ["datalist"], cancellationToken) ?? invalidOperation7(`Default sample for Data List field Type '${request.Type}' is unavailable.`);
      const source2 = NativeJsonDomNode.parse(sample.Content, void 0, {}, services.HashContext)?.asObject() ?? invalidData7(`Default sample '${sample.RelativePath}' must be a JSON object.`);
      const requestedRules = request.Configuration.tryGetProperty("rules");
      if (request.Type === "lookup")
        validateNativeNewLookupSource(requestedRules);
      const rules = requestedRules !== void 0 ? nativeListObject(NativeJsonDomNode.parse(requestedRules.getRawText(), void 0, {}, services.HashContext)).asObject() : source2.get("Rules")?.deepClone().asObject() ?? invalidData7(`Default sample '${sample.RelativePath}' must define Rules.`);
      if (request.Type === "radio")
        ensureNativeInitialRadioColorChoices(rules, services.Primitives);
      if ((request.Type === "radio" || request.Type === "checkbox") && rules.get("displayStyle") === null)
        rules.set("displayStyle", NativeJsonDomValue.create("dropdown", nativeJsonDomTypes.string));
      if (request.Type === "file-upload") {
        if (rules.get("file_types") !== null)
          normalizeNativeDataListFileTypeRestrictions(rules, services.Primitives);
        else
          rules.set("file_typeslimit", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
      }
      if (["input_number", "currency", "percent"].includes(request.Type)) {
        normalizeNativeDataListFieldRoundedTo(rules, services.Primitives);
        if (rules.get("rounded-to") === null)
          rules.set("rounded-to", NativeJsonDomValue.create("0", nativeJsonDomTypes.string));
        if (request.Type === "input_number" || request.Type === "currency") {
          normalizeNativeDataListFieldDisplayThousandths(rules);
          if (rules.get("displayThousandths") === null)
            rules.set("displayThousandths", NativeJsonDomValue.create("0", nativeJsonDomTypes.string));
        }
      }
      if (request.Type === "calculated-column") {
        rules.remove("calculated");
        const result = rules.get("calculated_result"), resultType = result instanceof NativeJsonDomValue ? result.tryGetValue(nativeJsonDomTypes.string) : null;
        if (resultType?.success && !isBuilderWhitespace(resultType.value ?? "")) {
          const value = new NativeJsonDomObject(void 0, void 0, services.HashContext);
          value.set("type", NativeJsonDomValue.create(resultType.value, nativeJsonDomTypes.string));
          rules.set("calculated_result", value);
        }
        if (rules.get("calculated_result")?.get("type")?.getValue(nativeJsonDomTypes.string) === "textarea")
          nativeListObject(rules.get("calculated_result")).set("type", NativeJsonDomValue.create("text", nativeJsonDomTypes.string));
      }
      if (request.Type === "list")
        normalizeNativeDataListFieldListVariables(rules, services.Primitives);
      ensureNativeDataListFieldCreatePlaceholder(request.Type, request.DisplayName, rules);
      const sampleRules = source2.get("Rules");
      await validateNativeDataListFieldRulesAsync(services.ResourceCatalog, request.Type, services.SerializeContextNodeToElement(rules), cancellationToken, sampleRules instanceof NativeJsonDomObject ? services.SerializeContextNodeToElement(sampleRules) : null, false, null, services.HashContext);
      await resolveNativeFieldLookupRules(request.Type, rules, null, services.DataLists, cancellationToken);
      const suppliedDefault = request.Configuration.tryGetProperty("defaultValue");
      let defaultValue2 = suppliedDefault === void 0 ? null : cloneNativeInitialFieldDefaultValue(request.Type, suppliedDefault, services.Primitives);
      if (request.Type === "datepicker")
        defaultValue2 = await configureNativeListDatePickerDefault(rules, defaultValue2, requestedRules === void 0, services, () => utcNow, cancellationToken);
      const fieldType = resolveNativeInitialFieldType(request.Type, rules);
      const existingFields = nativeListEnumerable(existing);
      function* identities2() {
        for (const values of [existingFields, created])
          for (const value of values) {
            const field2 = nativeListObject(value);
            yield { FieldType: field2.FieldType, FieldIndex: field2.FieldIndex, IsSystem: field2.IsSystem, FieldName: field2.FieldName };
          }
      }
      const fieldIndex = getNextNativeDataListFieldIndex(identities2(), fieldType);
      const field = {
        Type: request.Type,
        DisplayName: request.DisplayName,
        FieldId: this.NextId(),
        FieldName: createNativeDataListFieldName(fieldType, fieldIndex),
        InternalName: request.InternalName,
        FieldType: fieldType,
        FieldIndex: fieldIndex,
        IsFilter: resolveNativeInitialFieldIsFilter(request.Type, rules),
        IsSystem: false,
        IsUnique: (() => {
          const unique = request.Configuration.tryGetProperty("isUnique");
          return (unique?.valueKind === "True" || unique?.valueKind === "False") && unique.getBoolean();
        })(),
        Status: request.Type === "calculated-column" || request.Type === "autonumber" ? 3 : 1,
        Rules: services.SerializeContextNodeToElement(rules),
        DefaultValue: defaultValue2,
        AdditionalProperties: /* @__PURE__ */ new Map()
      };
      validateNativeInitialFieldUniqueness([...nativeListEnumerable(existing), ...created], field);
      created.push(field);
    }
    return created;
  }
  async CreateDefaultFieldsAsync(type3, titleFieldDisplayName, titleFieldPlaceholder, titleFieldRequired, cancellationToken) {
    const services = this.Services;
    if (type3 !== 16)
      return createNativeInitialStandardSystemFields(this.NextId(), titleFieldDisplayName ?? "Title", titleFieldPlaceholder, titleFieldRequired, services.HashContext);
    const sample = await nativeListObject(services.ResourceCatalog).GetAsync(nativeLibraryDefaultFieldsSamplePath, ["datalist"], cancellationToken) ?? invalidOperation7(`Document library default fields sample '${nativeLibraryDefaultFieldsSamplePath}' is unavailable.`);
    const fields = deserializeNativeJson(sample.Content, { kind: "array", element: nativeDataListFieldDefinitionJsonType }, "context") ?? invalidData7(`Document library default fields sample '${sample.RelativePath}' is invalid.`);
    for (const field of fields)
      normalizeNativeDataListFieldDefinition(field);
    if (fields.length === 0)
      invalidData7(`Document library default fields sample '${sample.RelativePath}' cannot be empty.`);
    return fields.map((value) => {
      const field = nativeListObject(value), id3 = services.Numbers.TryParseInt64(field.FieldId), result = id3 !== null && id3 > 0n ? { ...field, FieldId: this.NextId() } : field;
      if (field.InternalName !== "Title")
        return result;
      const rules = nativeListObject(NativeJsonDomNode.parse(field.Rules.getRawText(), void 0, {}, services.HashContext)).asObject();
      if (titleFieldRequired !== null)
        rules.set("required", NativeJsonDomValue.create(titleFieldRequired, nativeJsonDomTypes.boolean));
      if (titleFieldPlaceholder !== null)
        rules.set("placeholder", NativeJsonDomValue.create(titleFieldPlaceholder, nativeJsonDomTypes.string));
      return { ...result, DisplayName: titleFieldDisplayName ?? field.DisplayName, Rules: services.SerializeContextNodeToElement(rules) };
    });
  }
};
var NativeListInitializeContinuation = class {
  Services;
  Resume;
  constructor(Services, Resume) {
    this.Services = Services;
    this.Resume = Resume;
  }
  async ResumeAsync(context, cancellationToken) {
    const services = this.Services, list = services.AgentContext.GetRequired(services.ContextType), definition = list.State.ListDefinition ?? invalidOperation7("Initialized Data List definition is unavailable.");
    const fields = [...nativeListEnumerable(definition.Fields)];
    for (const value of nativeListEnumerable(this.Resume.GetChildResults(context))) {
      const child3 = nativeListObject(value);
      if (!this.Resume.IsSuccessful(child3) || this.Resume.GetArtifact(child3) === null || nativeListObject(this.Resume.GetArtifact(child3)).ArtifactType !== "workflow-formula-expression")
        return NativeToolExecutionResult.Reject("initial_field_formula_failed", this.Resume.GetErrorMessage(child3) ?? "An initial Data List field formula could not be created.", { childRunId: nativeListObject(this.Resume.GetTask(child3)).RunId, ErrorCode: this.Resume.GetErrorCode(child3) });
      const data3 = this.Resume.GetResumeDataElement(child3);
      const fieldId = data3?.tryGetProperty("fieldId"), path2 = fieldId?.valueKind === "String" ? data3.tryGetProperty("rulePath") : void 0;
      if (data3 === null || fieldId?.valueKind !== "String" || path2?.valueKind !== "String")
        invalidOperation7("Initial formula continuation data is invalid.");
      const formula = NativeJsonDomNode.parse(nativeListObject(this.Resume.GetArtifact(child3)).Content, void 0, {}, services.HashContext)?.asArray() ?? invalidData7("Formula Agent returned an invalid expression token array.");
      if (formula.count === 0)
        invalidData7("Formula Agent returned an empty expression token array.");
      const index = fields.findIndex((field2) => nativeListObject(field2).FieldId === fieldId.getString());
      if (index < 0)
        invalidOperation7("Initial formula target field was not found.");
      const field = nativeListObject(fields[index]), rules = NativeJsonDomNode.parse(field.Rules.getRawText(), void 0, {}, services.HashContext)?.asObject() ?? invalidData7("Initial calculated field Rules must be an object.");
      writeNativeInitialFieldFormula(rules, path2.getString(), formula);
      fields[index] = { ...field, Rules: services.SerializeContextNodeToElement(rules) };
    }
    await services.AgentContext.UpdateStateAsync(services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: { ...definition, Fields: fields } }), cancellationToken);
    return NativeToolExecutionResult.Ok({ initialized: true, fieldCount: fields.length, defaultFormId: nativeListObject(definition.ListInfo).LayoutView.getProperty("add").getString(), defaultFormPending: true });
  }
};

// dist/runtime/native-dashboard-collection-scene-manifest.js
var invalid2 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var missing = (message2) => {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
};
async function loadNativeDashboardCollectionSceneManifest(resourceCatalog, layoutId, primitives, cancellationToken) {
  const indexDocument = await nativeListObject(resourceCatalog).GetAsync(NativeDashboardFormSupport.LayoutSampleIndexPath, ["dashboard/layout"], cancellationToken);
  const samples2 = NativeJsonDomNode.parse(indexDocument?.Content ?? missing("Dashboard layout sample index was not found."), void 0, {}, primitives.Hash)?.asObject()?.get("samples")?.asArray() ?? invalid2("Dashboard layout sample index must contain a samples array.");
  let entry = null;
  for (const sample of samples2)
    if (sample instanceof NativeJsonDomObject && (sample.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === layoutId) {
      if (entry !== null)
        missing("Sequence contains more than one matching element");
      entry = sample;
    }
  const approved = entry ?? missing(`Dashboard layout '${layoutId ?? ""}' is not in the approved layout catalog.`);
  const raw2 = approved.get("file")?.getValue(nativeJsonDomTypes.string), name = raw2 === null || raw2 === void 0 ? null : trimBuilderWhitespace(raw2);
  const file = name !== null && name.length > 0 && primitives.GetFileName(name) === name ? name : invalid2(`Dashboard layout '${layoutId ?? ""}' has an invalid file name.`);
  const document = await resourceCatalog.GetAsync(`samples/dashboard/layout/${file}`, ["dashboard/layout"], cancellationToken);
  const scene = NativeJsonDomNode.parse(document?.Content ?? missing(`Dashboard layout sample '${layoutId ?? ""}' was not found.`), void 0, {}, primitives.Hash)?.asObject()?.get("_dependency")?.get("scene")?.asObject() ?? missing(`Dashboard layout '${layoutId ?? ""}' does not declare Collection scene metadata.`);
  const titleSlotNvLabel = requiredNativeCollectionSceneProperty(scene, "titleSlotNvLabel"), businessColumns = scene.get("businessColumns")?.asObject() ?? invalid2("Collection scene metadata must contain businessColumns.");
  const containerType = requiredNativeCollectionSceneProperty(businessColumns, "containerType");
  if (containerType !== "list-columns")
    invalid2("Collection scene businessColumns.containerType must be 'list-columns'.");
  const fieldsValue = businessColumns.get("templateFieldIds")?.asArray() ?? invalid2("Collection scene businessColumns must declare templateFieldIds."), templateFields = [];
  for (const value of fieldsValue)
    if (value instanceof NativeJsonDomValue) {
      const field = value.getValue(nativeJsonDomTypes.string);
      if (field !== null && !isBuilderWhitespace(field))
        templateFields.push(trimBuilderWhitespace(field));
    }
  if (templateFields.length === 0 || new Set(templateFields).size !== templateFields.length)
    invalid2("Collection scene businessColumns.templateFieldIds must be non-empty and unique.");
  const actionSlots = [], declaredActions = scene.get("actionSlots");
  if (declaredActions instanceof NativeJsonDomArray) {
    for (const action of declaredActions)
      if (action instanceof NativeJsonDomObject) {
        const key2 = requiredNativeCollectionSceneProperty(action, "key"), buttonNvLabel = requiredNativeCollectionSceneProperty(action, "buttonNvLabel"), operation4 = requiredNativeCollectionSceneProperty(action, "operation");
        const mutableValues = action.get("mutable")?.asArray() ?? invalid2(`Collection Action slot '${key2}' must declare mutable properties.`), mutable = /* @__PURE__ */ new Set();
        for (const value of mutableValues)
          if (value instanceof NativeJsonDomValue)
            mutable.add(value.getValue(nativeJsonDomTypes.string));
        if (operation4 !== "setdatalist-edit" || !mutable.has("listdatas") || actionSlots.some((existing) => existing.Key === key2 || existing.ButtonNvLabel === buttonNvLabel))
          invalid2(`Collection Action slot '${key2}' is invalid.`);
        actionSlots.push({ Key: key2, ButtonNvLabel: buttonNvLabel, Mutable: mutable });
      }
  }
  return { TitleSlotNvLabel: titleSlotNvLabel, TemplateFieldIds: templateFields, ActionSlots: actionSlots };
}

// dist/runtime/native-dashboard-collection-scene-tool.js
var invalid3 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function requiredArgument(value, parameterName) {
  if (value === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${parameterName}')`, null, parameterName);
  if (isBuilderWhitespace(value))
    throw new NativeChildRuntimeError("ArgumentException", `The value cannot be an empty string or composed entirely of whitespace. (Parameter '${parameterName}')`, null, parameterName);
}
function replaceBusinessColumns(root, manifest, fields, styles, composer, primitives) {
  const templates = new Set(nativeListObject(manifest.TemplateFieldIds)), columns = findNativeCollectionSceneBusinessColumnContainer(root, templates), children = columns.get("children")?.asArray() ?? invalid3("Collection scene business column container must have children.");
  const rowActionMenu = findNativeCollectionSceneDropbar(children)?.deepClone().asObject() ?? null;
  let insertionIndex = -1;
  for (let index = children.count - 1; index >= 0; index--) {
    const child3 = children.getAt(index);
    if (!(child3 instanceof NativeJsonDomObject) || child3.get("type")?.getValue(nativeJsonDomTypes.string) !== "list-column" || !containsNativeCollectionSceneTemplateField(child3, templates))
      continue;
    insertionIndex = index;
    children.removeAt(index);
  }
  if (insertionIndex < 0)
    invalid3("Collection scene has no declared business table columns to replace.");
  const generated = new NativeJsonDomArray(void 0, void 0, primitives.Hash);
  composer.AppendColumns(generated, fields, styles);
  const firstGeneratedIndex = insertionIndex;
  for (const column of generated)
    children.insert(insertionIndex++, column?.deepClone() ?? null);
  if (rowActionMenu !== null) {
    if (fields.length <= 4)
      children.insert(insertionIndex, createNativeCollectionSceneOperationColumn(rowActionMenu, primitives));
    else
      placeNativeCollectionSceneRowMenu(children, firstGeneratedIndex, rowActionMenu, primitives);
  }
  hideNativeCollectionSceneTemplateFields(root, templates, primitives.Hash);
}
function configureSearch(collection, fields, hash3) {
  const data3 = nativeListObject(collection).get("attrs")?.get("data")?.asObject() ?? invalid3("Collection scene must contain attrs.data."), fulltext = data3.get("fulltext");
  if (!(fulltext instanceof NativeJsonDomArray) || fulltext.count !== 1)
    return invalid3("Collection scene must contain one declared fulltext rule.");
  const rule2 = fulltext.getAt(0);
  if (!(rule2 instanceof NativeJsonDomObject))
    return invalid3("Collection scene must contain one declared fulltext rule.");
  rule2.set("fields", new NativeJsonDomArray(fields.map((field) => NativeJsonDomValue.create(nativeListObject(field).FieldName, nativeJsonDomTypes.string)), void 0, hash3));
}
var NativeDashboardCollectionConfigureSceneHandler = class {
  ResourceCatalog;
  Support;
  Composer;
  Primitives;
  Elements;
  DraftDefinition;
  constructor(ResourceCatalog, Support, Composer, Primitives, Elements, DraftDefinition = null) {
    this.ResourceCatalog = ResourceCatalog;
    this.Support = Support;
    this.Composer = Composer;
    this.Primitives = Primitives;
    this.Elements = Elements;
    this.DraftDefinition = DraftDefinition;
  }
  async ExecuteAsync(layoutId, rootControlId, fields, displayFieldNames, sceneTitle = null, searchFieldNames = null, statusStyles = null, actionOverrides = null, cancellationToken) {
    requiredArgument(layoutId, "layoutId");
    requiredArgument(rootControlId, "rootControlId");
    const availableFields = this.Composer.ReadFields(fields), fieldsByName = new NativeJsonDictionary(nativeCollectionDisplayFieldJsonType, [], availableFields.length);
    for (const field of availableFields)
      fieldsByName.add(nativeListObject(field).FieldName, field);
    const display = this.Composer.ResolveFields(displayFieldNames, fieldsByName, "displayFieldNames");
    if (display.length === 0)
      throw new NativeChildRuntimeError("ArgumentException", "displayFieldNames must contain at least one field. (Parameter 'displayFieldNames')", null, "displayFieldNames");
    const manifest = await loadNativeDashboardCollectionSceneManifest(this.ResourceCatalog, trimBuilderWhitespace(layoutId), this.Primitives, cancellationToken), styles = this.Composer.ReadStatusStyles(statusStyles, fieldsByName);
    const draft = this.DraftDefinition ?? this.Support.Read().Definition, root = NativeDashboardFormSupport.Find(draft, trimBuilderWhitespace(rootControlId)) ?? (() => {
      throw new NativeChildRuntimeError("InvalidOperationException", `Dashboard layout root '${rootControlId}' was not found.`);
    })();
    const collection = findNativeCollectionSceneCollection(root);
    let resolvedSceneTitle;
    if (sceneTitle === null || isBuilderWhitespace(sceneTitle)) {
      const raw2 = draft.get("title")?.getValue(nativeJsonDomTypes.string), pageTitle = raw2 === null || raw2 === void 0 ? null : trimBuilderWhitespace(raw2);
      resolvedSceneTitle = pageTitle !== null && pageTitle.length > 0 ? pageTitle : invalid3("Dashboard LayoutView must contain a page title.");
    } else
      resolvedSceneTitle = trimBuilderWhitespace(sceneTitle);
    configureNativeCollectionSceneTitle(root, manifest.TitleSlotNvLabel, resolvedSceneTitle, this.Primitives.Hash);
    replaceBusinessColumns(root, manifest, display, styles, this.Composer, this.Primitives);
    let search;
    if (searchFieldNames !== null && searchFieldNames.length > 0)
      search = this.Composer.ResolveFields(searchFieldNames, fieldsByName, "searchFieldNames");
    else {
      const selected2 = [];
      for (const field of display) {
        const kind2 = nativeListObject(field).Kind;
        if (kind2 === "text" || kind2 === "status") {
          selected2.push(field);
          if (selected2.length === 3)
            break;
        }
      }
      search = selected2;
    }
    configureSearch(collection, search, this.Primitives.Hash);
    const configuredActions = configureNativeCollectionSceneActionOverrides(draft, root, manifest.ActionSlots, actionOverrides, fieldsByName, this.Primitives.Hash, this.Elements);
    if (this.DraftDefinition === null)
      await this.Support.SaveAsync(draft, cancellationToken);
    const composer = this.Composer;
    function* bindings() {
      let index = 0;
      for (const field of display)
        yield { columnIndex: ++index, fieldName: nativeListObject(field).FieldName, field: field.Label, renderer: composer.RendererFor(field) };
    }
    return new NativeToolExecutionResult({
      configured: true,
      layoutId: trimBuilderWhitespace(layoutId),
      rootControlId: trimBuilderWhitespace(rootControlId),
      collectionId: NativeDashboardFormSupport.ReadId(collection),
      sceneTitle: resolvedSceneTitle,
      bindings: { [Symbol.iterator]: bindings },
      searchFieldNames: search.map((field) => nativeListObject(field).FieldName),
      generatedBusinessColumnCount: display.length,
      configuredActionSlots: configuredActions
    });
  }
};
var nativeDashboardCollectionSceneParameters = [
  { Name: "layoutId", ClrType: "System.String", Description: "Approved layout ID used with form_add_layout.", Optional: false },
  { Name: "rootControlId", ClrType: "System.String", Description: "Root control ID returned by form_add_layout.", Optional: false },
  { Name: "fields", ClrType: "System.Text.Json.JsonElement", Description: "Trusted fields from the selected List. Each field requires FieldName, label, and type.", Optional: false },
  { Name: "displayFieldNames", ClrType: "System.String[]", Description: "Business FieldNames to display, in requested priority order.", Optional: false },
  { Name: "sceneTitle", ClrType: "System.String", Description: "Optional Collection scene heading. Omit to use the Dashboard page title rather than retain sample text.", Optional: true, DefaultValue: null },
  { Name: "searchFieldNames", ClrType: "System.String[]", Description: "Optional FieldNames to include in full-text search. Omit to use safe text/status defaults.", Optional: true, DefaultValue: null },
  { Name: "statusStyles", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: "Optional explicit status values and one of primary, secondary, success, warning, danger, or neutral tones.", Optional: true, DefaultValue: null },
  { Name: "actionOverrides", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: "Optional approved Collection Action changes. Each item supplies the field updates for one declared batch-update behavior; omit key when the selected layout has one eligible batch-update Action. Do not provide Action IDs, steps, formulas, or raw Action JSON.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDashboardCollectionConfigureSceneTool = class _NativeDashboardCollectionConfigureSceneTool extends NativeAIBuilderTool {
  operations;
  static ToolName = "dashboard_collection_configure_scene";
  constructor(platform, operations2) {
    super(platform);
    this.operations = operations2;
  }
  get Name() {
    return _NativeDashboardCollectionConfigureSceneTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Dashboard Collection Scene";
  }
  get AgentContextType() {
    return this.operations.GetDashboardAgentContextType();
  }
  get Description() {
    return "Configure the business display columns and full-text search fields of an already inserted Collection layout. Use the layoutId and rootControlId returned by form_add_layout. Supply trusted List field metadata and business FieldNames only. The Tool uses the layout's declared scene manifest to replace the sample's business columns, preserves selection/action/pagination structure, and never accepts raw controls, template field names, node IDs, renderers, or JSON paths.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const resourceCatalog = this.operations.GetResourceCatalog(context), support = this.operations.GetFormSupport(context), handler = new NativeDashboardCollectionConfigureSceneHandler(resourceCatalog, support, this.operations.GetComposer(context), this.operations.GetPrimitives(context), this.operations.GetElementOperations(context));
    return this.operations.MaterializeHandler(handler.ExecuteAsync.bind(handler), nativeDashboardCollectionSceneParameters);
  }
};

// dist/runtime/native-list-field-projection.js
async function readNativeListFieldProjection(resources, listId, ct) {
  const info = await nativeListObject(resources).GetListInfoAsync(listId, ct);
  if (info === null)
    return null;
  if (info.ListId !== listId)
    throw new NativeChildRuntimeError("InvalidDataException", "The host returned another Data List.");
  const fields = await resources.GetFieldsAsync(listId, ct);
  if (fields === null)
    throw new NativeChildRuntimeError("InvalidDataException", "The authoritative field collection is unavailable.");
  return createNativeDataListDefinition(info, { Fields: fields });
}

// dist/runtime/native-form-upsert-control.js
function invalidData8(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation8(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function nullReference9() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var text7 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
function object4(content, message2, bindings) {
  return NativeJsonDomNode.parse(content, void 0, {}, bindings.JsonDomHashContext)?.asObject() ?? invalidData8(message2);
}
function createNativeFormUpsertControlHandler(bindings) {
  return async (controlType, requirement, controlId = null, parentControlId = null, beforeControlId = null, afterControlId = null, dataContext = null, cancellationToken) => {
    nativeChildRequired(controlType, "controlType");
    nativeChildRequired(requirement, "requirement");
    controlType = canonicalFormControlType(trimBuilderWhitespace(controlType));
    requirement = trimBuilderWhitespace(requirement);
    controlId = normalizeNativeFormUpsertId(controlId);
    parentControlId = normalizeNativeFormUpsertId(parentControlId);
    beforeControlId = normalizeNativeFormUpsertId(beforeControlId);
    afterControlId = normalizeNativeFormUpsertId(afterControlId);
    const update = controlId !== null;
    if (update && (parentControlId !== null || beforeControlId !== null || afterControlId !== null))
      nativeChildArgument("Placement parameters are valid only for create.");
    if (!update && beforeControlId !== null && afterControlId !== null)
      nativeChildArgument("beforeControlId and afterControlId are mutually exclusive.");
    if (!update && parentControlId === null && beforeControlId === null && afterControlId === null)
      nativeChildArgument("Create requires parentControlId, beforeControlId, or afterControlId.");
    if (isNativeFormAnalyticsControlType(controlType) && bindings.AgentContext.Current.AgentType === "WorkflowFormAgent")
      return NativeToolExecutionResult.Reject("workflow_form_analytics_unsupported", "Workflow Forms do not support analytics controls.");
    const { FormRoot: form, Controls: roots } = NativeFormControlMutationSupport.ReadForm(bindings);
    const builder = new NativeFormControlBuildSupport(bindings), intent = builder.CreateControlAgentIntent(update ? "update" : "create", controlType, requirement);
    if (dataContext !== null)
      applyNativeFormUpsertDataContext(intent, dataContext, bindings.JsonDomHashContext);
    let parentId, index, existing = null, initial;
    if (update) {
      const location = NativeFormControlMutationSupport.FindRequired(roots, form, controlId);
      const control = nativeFormDomNode(location.control).asObject(), parent2 = nativeFormDomNode(location.parent ?? null) ?? null;
      if (controlType === "toggle-panel" && parent2?.get("type")?.getValue(nativeJsonDomTypes.string) !== "toggle")
        return NativeToolExecutionResult.Reject("toggle_panel_parent_invalid", "A toggle-panel must belong to a toggle control.");
      const initializeEmpty = isNativeEmptyFormControl(control), existingType = control.get("type")?.getValue(nativeJsonDomTypes.string);
      parentId = NativeFormControlMutationSupport.ParentId(parent2, form);
      index = location.index;
      existing = control;
      intent.set("targetControlId", text7(controlId));
      intent.set("existingControl", existing.deepClone());
      const replacesType = existingType != null && !isBuilderWhitespace(existingType) && canonicalFormControlType(existingType) !== controlType;
      if (replacesType || initializeEmpty)
        intent.set("startsFromSample", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
      if (replacesType || initializeEmpty)
        initial = await builder.PrepareInitialControlAsync(controlType, cancellationToken, controlId);
      else {
        try {
          initial = publishNativeFormControlNode(prepareNativeLegacyFormControlForEdit(existing, bindings.Validation));
        } catch (error2) {
          if (!(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "InvalidDataException") && !bindings.Validation.ExceptionIs(error2, "InvalidDataException"))
            throw error2;
          return NativeToolExecutionResult.Reject("control_legacy_invalid", error2.message);
        }
      }
      if (initializeEmpty && !replacesType) {
        const initialized = (NativeJsonDomNode.parse(initial.getRawText(), void 0, {}, bindings.JsonDomHashContext) ?? nullReference9()).asObject();
        for (const [name, value] of existing)
          if (!["type", "attrs", "children"].includes(name))
            initialized.set(name, value?.deepClone() ?? null);
        initial = publishNativeFormControlNode(initialized);
      }
    } else {
      [parentId, index] = resolveNativeFormUpsertCreatePlacement(roots, form, parentControlId, beforeControlId, afterControlId);
      if (controlType === "toggle-panel" && (parentId === form.get("id")?.getValue(nativeJsonDomTypes.string) || nativeFormDomNode(NativeFormControlMutationSupport.FindRequired(roots, form, parentId).control).get("type")?.getValue(nativeJsonDomTypes.string) !== "toggle"))
        return NativeToolExecutionResult.Reject("toggle_panel_parent_invalid", "A toggle-panel must belong to a toggle control.");
      intent.set("parentControlId", text7(parentId));
      initial = await builder.PrepareInitialControlAsync(controlType, cancellationToken);
    }
    if (controlType === "kanban" && existing?.get("type")?.getValue(nativeJsonDomTypes.string) === "kanban") {
      const rejection = await completeNativeKanbanContextAsync(bindings, intent, existing, cancellationToken);
      if (rejection !== null)
        return rejection;
    }
    const parent = parentId === NativeFormControlMutationSupport.ParentId(form, form) ? null : nativeFormDomNode(findNativeFormControlIn(roots, parentId)?.control ?? null);
    const parentType = parent?.get("type")?.getValue(nativeJsonDomTypes.string);
    const childRequest = await builder.PrepareControlAgentRequestAsync(controlType, intent, initial, cancellationToken, controlId, null, typeof parentType === "string" ? parentType : null);
    const sequence2 = await createNativeChildAgentSequence(bindings.ChildFactory, [childRequest], cancellationToken);
    const continuation2 = { Update: update, Type: controlType, ControlId: controlId, ParentId: parentId, Index: index, DataContext: dataContext?.clone() ?? null };
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, continuation2, bindings.ToolResultSerializer);
  };
}
async function completeNativeKanbanContextAsync(bindings, intent, existing, cancellationToken) {
  if (intent.get("dataSource") === null)
    intent.set("dataSource", existing.get("attrs")?.get("data")?.get("list")?.deepClone() ?? null);
  const fields = intent.get("fields");
  if (fields instanceof NativeJsonDomArray && fields.count > 0) {
    const objects = [...fields].filter((field) => field instanceof NativeJsonDomObject);
    if (objects.length === fields.count && objects.every((field) => ["id", "label", "type"].every((name, index) => {
      const value = (field.get(name) ?? field.get(["FieldName", "DisplayName", "Type"][index]))?.toString();
      return value !== void 0 && !isBuilderWhitespace(value);
    })))
      return null;
  }
  const listId = intent.get("dataSource")?.get("ListID")?.toString();
  if (listId === void 0 || isBuilderWhitespace(listId))
    return NativeToolExecutionResult.Reject("control_data_context_required", "Kanban requires a trusted data source and complete field metadata.");
  const lists = bindings.DataLists;
  if (lists === null)
    return NativeToolExecutionResult.Reject("control_data_context_required", "Kanban requires a trusted data source and complete field metadata.");
  try {
    if (lists.GetDataListMetadataAsync === void 0)
      throw new NativeChildRuntimeError("NotSupportedException", "The host does not support list metadata queries.");
    const metadata2 = await lists.GetDataListMetadataAsync(listId, cancellationToken);
    if (metadata2 === null)
      return NativeToolExecutionResult.Reject("list_definition_not_found", `List '${listId}' was not found.`);
    nativeChildNotNull(metadata2.Fields, "source");
    const projected = metadata2.Fields.map((field) => {
      if (field === null)
        nullReference9();
      return { id: field.FieldName, label: field.DisplayName, type: field.Type };
    });
    const fieldType = { kind: "object", name: "FormUpsertControlTool.KanbanField", members: ["id", "label", "type"].map((name) => ({ name, type: { kind: "string" } })) };
    intent.set("fields", NativeJsonDomNode.serializeToNode(projected, { clrType: "System.Collections.Generic.IEnumerable`1", jsonType: { kind: "array", element: fieldType } }, bindings.JsonDomHashContext));
    return null;
  } catch (error2) {
    if (!(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "NotSupportedException") && !bindings.IsNotSupportedException(error2))
      throw error2;
    return NativeToolExecutionResult.Reject("control_data_context_required", "The host cannot resolve Kanban field metadata; supply complete dataContext.fields.");
  }
}
function normalizeNativeFormBindings(definition, bindings, context = null) {
  const controls = definition.get("children");
  if (controls === null)
    return;
  const filterIds = readNativeFormDeclaredVariableIds(definition, "filterVars"), tempIds = readNativeFormDeclaredVariableIds(definition, "tempVars");
  const scoped = context === null ? null : bindings.ScopedRequirements(context.RequirementsObject);
  if (scoped !== null) {
    if (scoped.ContextScope === null || scoped.ContextScope.Frames === null)
      nullReference9();
    for (const frame2 of scoped.ContextScope.Frames) {
      if (frame2 === null)
        nullReference9();
      const union = (ids, values) => {
        nativeChildNotNull(values, "source");
        for (const item of values)
          ids.add((item ?? nullReference9()).Id);
      };
      if (frame2.Kind === "workflow") {
        const workflow = bindings.ContextOperations.GetWorkflowFrameData(frame2);
        if (workflow === null)
          continue;
        const variables = workflow.Variables ?? nullReference9();
        union(filterIds, variables.Filters);
        union(tempIds, variables.TemporaryVariables);
      } else if (frame2.Kind === NativeDashboardAgentContext.FrameKind) {
        const dashboard = bindings.ContextOperations.GetDashboardFrameData(frame2);
        if (dashboard === null)
          continue;
        const variables = dashboard.Variables ?? nullReference9();
        union(filterIds, variables.Filter);
        union(tempIds, variables.TempVars);
      } else if (frame2.Kind === NativeListFormAgentContext.FrameKind) {
        const form = bindings.ContextOperations.GetListFormFrameData(frame2);
        if (form === null)
          continue;
        const variables = form.Variables ?? nullReference9();
        union(filterIds, variables.Filter);
        union(tempIds, variables.TempVars);
      } else
        continue;
    }
  }
  normalizeNativeFormControlBindings(controls, filterIds, tempIds);
}
var NativeFormUpsertControlContinuation = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ResumeAsync(context, cancellationToken) {
    const bindings = this.Bindings, state2 = readNativeFormUpsertContinuationState(context.ContinuationState);
    if (context.ChildResults === null)
      nullReference9();
    const child3 = context.ChildResults.length === 1 ? context.ChildResults[0] : invalidData8("Control upsert expected exactly one child result.");
    if (child3 === null)
      nullReference9();
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("control_agent_failed", child3.ErrorMessage ?? "Control Agent did not complete the upsert.", { childRunId: (child3.Task ?? nullReference9()).RunId, ErrorCode: child3.ErrorCode });
    const control = object4(child3.Artifact.Content, "Control Agent artifact must be a JSON object.", bindings);
    const id3 = readNativeFormRequiredString(control, "id", "Control artifact"), type3 = readNativeFormRequiredString(control, "type", "Control artifact");
    if (type3 !== state2.Type && !(state2.Type === "collection" && NativeWorkflowCollectionSceneArtifactApplicator.IsCompatibleRoot(control)))
      return NativeToolExecutionResult.Reject("control_type_changed", "Control Agent changed the requested controlType.");
    if (!(control.get("attrs") instanceof NativeJsonDomObject))
      invalidData8("Control Agent artifact must contain attrs.");
    if (state2.Update && id3 !== state2.ControlId)
      return NativeToolExecutionResult.Reject("control_id_changed", "Control Agent changed the control ID.");
    const { Definition: definition, FormRoot: form, Controls: roots } = NativeFormControlMutationSupport.ReadForm(bindings);
    const parent = state2.ParentId === NativeFormControlMutationSupport.ParentId(form, form) ? form : nativeFormDomNode(findNativeFormControlIn(roots, state2.ParentId)?.control ?? null) ?? invalidOperation8(`Control parent '${state2.ParentId ?? ""}' was not found.`);
    const children = parent.get("children")?.asArray() ?? invalidData8(`Control parent '${state2.ParentId ?? ""}' has no children array.`);
    if (state2.Update) {
      const current = state2.Index >= 0 && state2.Index < children.count ? children.getAt(state2.Index) : null;
      if (!(current instanceof NativeJsonDomObject) || current.get("id")?.getValue(nativeJsonDomTypes.string) !== state2.ControlId)
        invalidData8("The control moved before its delegated update completed.");
      const currentType = current.get("type")?.getValue(nativeJsonDomTypes.string);
      if (currentType != null && !isBuilderWhitespace(currentType) && canonicalFormControlType(currentType) !== type3) {
        const rejection = await validateNativeFormControlReplacementAsync(bindings, definition, current, control, cancellationToken);
        if (rejection !== null)
          return rejection;
        const extensions = definition.get("exts");
        if (isNativeFormAnalyticsControlType(currentType) && !isNativeFormAnalyticsControlType(type3) && extensions instanceof NativeJsonDomArray) {
          const removed = [...extensions].filter((item) => item instanceof NativeJsonDomObject && item.get("i")?.getValue(nativeJsonDomTypes.string) === id3);
          for (const extension of removed)
            extensions.remove(extension);
        }
      }
      if (currentType === "table" && type3 === "table-v2")
        control.set("type", text7("table"));
      children.setAt(state2.Index, control);
    } else {
      if (NativeFormControlMutationSupport.Find(definition, id3) !== void 0)
        invalidData8(`Control ID '${id3}' already exists.`);
      children.insert(state2.Index, control);
    }
    normalizeNativeFormBindings(definition, bindings, bindings.AgentContext.Current);
    if ((child3.Task ?? nullReference9()).AgentType === "DashboardAnalyticsControlAgent") {
      const extension = control.get("exts")?.asObject() ?? invalidData8("Analytics control artifact must contain its extension envelope.");
      replaceNativeAnalyticsFormExtension(definition, id3, extension);
    }
    const summary = projectNativeFormControlSummaryTree(control), filterBinding = NativeDashboardAgentContext.PrepareFilterBinding(bindings.AgentContext.Current, control, state2.DataContext);
    await NativeFormControlMutationSupport.SaveAsync(bindings, definition, cancellationToken);
    await NativeDashboardAgentContext.PublishFilterBindingAsync(bindings.AgentContext, filterBinding, bindings.Dashboard, cancellationToken);
    return new NativeToolExecutionResult({ operation: state2.Update ? "update" : "create", id: id3, type: type3, delegated: true, completionSummary: child3.CompletionSummary, summary });
  }
};
var nativeFormUpsertControlParameters = [
  { Name: "controlType", ClrType: "System.String", Description: "Workflow UI control type.", Optional: false },
  { Name: "requirement", ClrType: "System.String", Description: "Complete requirement for exactly one control, including the exact requested display label.", Optional: false },
  ...["controlId", "parentControlId", "beforeControlId", "afterControlId"].map((Name) => ({ Name, ClrType: "System.String", Description: null, Optional: true, DefaultValue: null })),
  { Name: "dataContext", ClrType: "System.Nullable<System.Text.Json.JsonElement>", Description: null, Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeFormUpsertControlTool = class _NativeFormUpsertControlTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "form_upsert_control";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeFormUpsertControlTool.ToolName;
  }
  get EventDisplayName() {
    return "Upsert Form Control";
  }
  get Description() {
    return nativeFormUpsertControlDescription;
  }
  get InputSchemaJson() {
    return nativeFormUpsertControlInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["controlId", "controlType"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeFormUpsertControlHandler(this.bindings.GetExecutionBindings(context)), nativeFormUpsertControlParameters);
  }
  CreateContinuationHandler(context) {
    return this.bindings.MaterializeContinuation(new NativeFormUpsertControlContinuation(this.bindings.GetExecutionBindings(context)));
  }
};
var nativeFormUpsertControlDescription = "Create or update exactly one Form control. controlId selects update; a different controlType replaces it in place with the same ID. Bound replacements require a compatible variable; unbound replacements need none. Otherwise provide a placement target. beforeControlId or afterControlId takes precedence over parentControlId and uses the anchor's actual parent; without an anchor, append to parentControlId. beforeControlId and afterControlId are mutually exclusive. The result includes control metadata in summary and requirement outcomes in completionSummary. Provide the complete requirement for ordinary or analytics controls, including Dashboard codein creation and updates; this Tool routes each control to the appropriate implementation. Create a Grid separately from its codein children.";
var nativeFormUpsertControlInputSchemaJson = `{"type":"object","additionalProperties":false,"required":["controlType","requirement"],"properties":{
  "controlId":{"type":"string","minLength":1,"description":"Existing control ID. When present, updates in place."},
  "parentControlId":{"type":"string","minLength":1,"description":"Create only: append to this parent when no before/after anchor is provided."},
  "beforeControlId":{"type":"string","minLength":1,"description":"Create only: insert before this sibling in its actual parent; takes precedence over parentControlId. Mutually exclusive with afterControlId."},
  "afterControlId":{"type":"string","minLength":1,"description":"Create only: insert after this sibling in its actual parent; takes precedence over parentControlId. Mutually exclusive with beforeControlId."},
  "controlType":{"type":"string","minLength":1,"description":"Workflow UI control type."},
  "requirement":{"type":"string","minLength":1,"maxLength":20000,"description":"Complete requirement for exactly one control, including the exact requested display label. Preserve the technical field table's Field name verbatim; nv_label and placeholder do not replace the label."},
  "dataContext":{"type":"object","description":"Authoritative data source and field metadata for a data-bound control."}
},"allOf":[
  {"if":{"required":["controlId"]},"then":{"not":{"anyOf":[{"required":["parentControlId"]},{"required":["beforeControlId"]},{"required":["afterControlId"]}]}}},
  {"if":{"not":{"required":["controlId"]}},"then":{"anyOf":[
    {"required":["parentControlId"]},
    {"required":["beforeControlId"]},
    {"required":["afterControlId"]}
  ],"not":{"required":["beforeControlId","afterControlId"]}}}
]}`;
export { NativeFormControlBuildSupport, NativeWorkflowCollectionSceneArtifactApplicator, NativeFormControlMutationSupport, validateCompleteNativeDashboardForm, NativeFormContextSupport, nativeFieldLookupError, validateNativeDataListFieldRulesAsync, resolveNativeFieldLookupRules, configureNativeListDatePickerDefault, NativeFormulaSearchResourcesTool, NativeFormulaGetResourcesTool, readNativeListFieldProjection, NativeDashboardFormSupport, ensureNativeListWorkflowBundleRetainsIdentity, NativeListInitializeFields, NativeListInitializeContinuation, NativeAnalyticsFormSupport, nativeFormulaSearchResourcesParameters, nativeFormulaGetResourcesParameters, createNativeFormulaSearchResourcesHandler, createNativeFormulaGetResourcesHandler, createCompleteNativeFormReportLayoutDelegation, validateCompleteNativeFormReportApprovedLayoutArtifact, NativeFormReportLayoutContinuation, nativeFormReportLayoutDelegationParameters, NativeFormReportLayoutDelegationTool, nativeLayoutDelegationContinuationJsonType, resolveNativeCreateViewType, NativeDataListLayoutDelegationHandler, NativeDataListLayoutDelegationContinuation, nativeLayoutDelegationParameters, NativeDataListLayoutDelegationTool, nativeLayoutDelegationInputSchema, NativeDataListDefinitionValidator, NativeDataListObjectValidation, mergeNativeListMetadataObject, mergeNativeListMetadataLayout, NativeListUpdateMetadataHandler, nativeListMetadataParameters, NativeListUpdateMetadataTool, NativeListSetSampleDataHandler, nativeSampleDataParameters, NativeListSetSampleDataTool, nativeSampleDataInputSchema, NativeDelegatedControlArtifactApplicator, NativeWorkflowSpecializedControlArtifactApplicator, nativeDashboardGetSamplesParameters, nativeDashboardValidateParameters, createCompleteNativeDashboardGetFormSamples, createCompleteNativeDashboardFormValidation, NativeDashboardFormGetSamplesTool, NativeDashboardFormValidateTool, getNativeFormControlWorkflowVariables, validateNativeFormControlReplacementAsync, loadNativeDashboardCollectionSceneManifest, NativeDashboardCollectionConfigureSceneHandler, nativeDashboardCollectionSceneParameters, NativeDashboardCollectionConfigureSceneTool, createNativeFormUpsertControlHandler, completeNativeKanbanContextAsync, normalizeNativeFormBindings, NativeFormUpsertControlContinuation, nativeFormUpsertControlParameters, NativeFormUpsertControlTool, nativeFormUpsertControlDescription, nativeFormUpsertControlInputSchemaJson };
