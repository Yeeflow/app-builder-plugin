import "./chunk-3DYTH6TW-part27.js";
import { isBuilderWhitespace, NativeChildRuntimeError, nativeListObject, NativeAppSettingsSaveOperation, NativeAppSettingsSavePhase, NativeAppSettingsSaveOutcome, hashNativeDesignPlanValue, NativeAppSettingsSaveException, NativeTaskStatus, anyNativeListSequence, validateAllNativeDataListLayouts, validateCompleteNativeFormReportViewFields, validateCompleteNativeReportViewResults, nativeDataReportDefinitionJsonType, nativeJsonDomTypes, NativeJsonDomValue, NativeJsonDomObject, NativeControlOperationKind, NativeJsonElement, NativeJsonDomNode, NativeJsonDomArray, validateNativeControlToolExistingRoot, mapNativeListSequence, nativeListEnumerable, filterSequence, nativeDataListMetadataJsonTypes, NativeJsonDocument, NativeDataReportDraftNode, NativeDataReportDraftField, elementEquals, NativeDataReportDraftOperation, NativeDataReportGraphDraft, nativeDataReportDraftStateError, allNativeListSequence, singleNativeListSequence, nativeChildAgentRequest, NativeDataReportFilterContinuationState, deserializeNativeJson, nativeDataReportFilterContinuationStateJsonType, nativeFilterJsonOptions, nativeFilterPlanArtifactJsonType, validateNativeFilterLiteralPlan, completeNativeReportViewChildRequirement, nativeDataReportViewRequestJsonType, validateNativeDataReportViewRequests, NativeToolExecutionStatus, NativeDataReportViewDraft, NativeDataReportViewOperation, NativeChildAgentStartMode, nativeDataReportScheduleInputProjectionJsonType, createCompleteNativeReportListInfo, trimBuilderWhitespace, nativeDataReportSetDefinitionInputSchema, NativeDesignPlanExecutionFrame, NativeAppPlanCompletion, requiredNativeInitialText, createNativeInitialTitleFieldPlaceholder, validateNativeInitialListType, parseNativeInitialListFields, NativeDataListFieldRulesValidationError, concatNativeListSequence, validateNativeDataListInfo, validateNativeDataListFormReferences, nativeListInitializeFormulaResumeJsonType, describeNativeInitialFormulaFields, nativeListFieldContextFrameValue, nativeListInitializeFormulaIntentJsonType, NativeListInitializeContinuationState, createNativeDataListDefinition, createNativeInitialDefaultLayoutView, nativeListInitializeDescription, nativeListInitializeInputSchemaJson, nativeListInitializeParameters, readNativeFormulaDashboardFrame, nativeControlSortingBindingFrameKind, nativeControlSortingProducerContextJsonType, tryParseNativeCurrentCultureInt32, NativeFormJsonPointer } from "./chunk-3DYTH6TW-part0.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform, NativeAIToolExecutionPolicy } from "./chunk-3DYTH6TW-part11.js";
import { getNativeDataReportBaselineResource, bindNativeDataReportStateInterface } from "./chunk-3DYTH6TW-part27.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { NativeListInitializeFields, NativeListInitializeContinuation } from "./chunk-3DYTH6TW-part20.js";
import { createNativeListFrame, NativeDashboardAgentContext, NativeWorkflowControlAgentContext, NativeWorkflowCollectionControlAgentContext } from "./chunk-3DYTH6TW-part19.js";
import { createNativeContextFrame, nativeContextFrameData } from "./chunk-3DYTH6TW-part10.js";
import { NativeWorkflowFormDefinitionValidator } from "./chunk-3DYTH6TW-part16.js";


// dist/runtime/native-app-settings-save-lifecycle.js
var blank8 = (value) => value === null || isBuilderWhitespace(value);
var invalid51 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeAppSettingsSaveLifecycle = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || this.Bindings.Primitives.ExceptionIs(error2, family);
  }
  async ExecuteAsync(task, identity2, input2, prepare, save, verify, validateBeforeWrite, ct = this.Bindings.Cancellation.None) {
    const { Operations: operations2, Ids: ids, Primitives: p, Cancellation: cancellation8 } = this.Bindings;
    nativeListObject(identity2).Validate();
    if (nativeListObject(task).TenantId !== identity2.TenantId || task.ChatId !== identity2.ChatId || task.RunAsUserId !== identity2.UserId)
      invalid51("The settings request differs from the executing task identity.");
    const inputHash = NativeAppSettingsSaveOperation.HashInput(input2, this.Bindings.HashContext);
    let operation4 = await operations2.GetAsync(identity2, ct);
    this.ValidateInput(operation4, inputHash);
    this.RequireOpen(operation4);
    if (operation4?.Phase === NativeAppSettingsSavePhase.Saved)
      return new NativeAppSettingsSaveOutcome(operation4, true);
    const writer = p.NewGuidN();
    await this.ClaimAsync(task, identity2, writer, verify, ct);
    try {
      operation4 = await operations2.GetAsync(identity2, ct);
      this.ValidateInput(operation4, inputHash);
      this.RequireOpen(operation4);
      if (operation4?.Phase === NativeAppSettingsSavePhase.Saved)
        return new NativeAppSettingsSaveOutcome(operation4, true);
      if (operation4 === null) {
        const prepared2 = await nativeListObject(prepare)(ct);
        await this.ValidateClaimAsync(task, identity2, writer, ct);
        operation4 = await operations2.CreateOrGetAsync(new NativeAppSettingsSaveOperation(this.Bindings.HashContext, {
          OperationId: nativeListObject(ids).NextId(),
          Identity: identity2,
          OriginPlanId: task.PlanId,
          OriginRunId: task.RunId,
          Input: input2.clone(),
          InputHash: inputHash,
          PreparedDefinition: nativeListObject(prepared2).Definition.clone(),
          RequestHash: hashNativeDesignPlanValue(prepared2.Definition, { kind: "json-element" }),
          Bindings: prepared2.Bindings.clone()
        }), writer, ct);
      }
      if (nativeListObject(operation4).Phase === NativeAppSettingsSavePhase.Saving || operation4.Phase === NativeAppSettingsSavePhase.Unknown) {
        const recovered = await this.VerifyAsync(operation4, verify, ct);
        if (recovered === null)
          throw this.Unknown();
        return new NativeAppSettingsSaveOutcome(await this.FinishAsync(operation4, recovered, "ReadVerified", ct), true);
      }
      try {
        await nativeListObject(validateBeforeWrite)(ct);
      } catch (error2) {
        if (!this.Is(error2, "InvalidDataException") && !(this.Is(error2, "OperationCanceledException") && cancellation8.IsCancellationRequested(ct)))
          throw error2;
        const abort = cancellation8.CreateTimeoutSource(5e3);
        try {
          try {
            await operations2.TryUpdateAsync(p.WithRecord(operation4, () => ({
              Phase: NativeAppSettingsSavePhase.Abandoned,
              Verification: "NotWritten",
              Version: BigInt.asIntN(64, operation4.Version + 1n)
            })), operation4.Version, abort.Token);
          } catch (storeError) {
            if (this.Is(storeError, "OutOfMemoryException"))
              throw storeError;
          }
          throw error2;
        } finally {
          abort.Dispose();
        }
      }
      await this.ValidateClaimAsync(task, identity2, writer, ct);
      const saving = p.WithRecord(operation4, () => ({ Phase: NativeAppSettingsSavePhase.Saving, Owner: writer, Version: BigInt.asIntN(64, operation4.Version + 1n) }));
      if (!await operations2.TryUpdateAsync(saving, operation4.Version, ct))
        throw new NativeAppSettingsSaveException("app_settings_operation_changed", "Another writer claimed this batch; no host call was made.");
      operation4 = saving;
      await this.ValidateClaimAsync(task, identity2, writer, ct);
      cancellation8.ThrowIfCancellationRequested(ct);
      let receipt, verification = "HostAcknowledged";
      try {
        receipt = await nativeListObject(save)(operation4, ct);
        if (receipt.valueKind !== "Object")
          invalid51("The host save receipt must be an object.");
      } catch (error2) {
        if (this.Is(error2, "OperationCanceledException") && cancellation8.IsCancellationRequested(ct))
          throw error2;
        if (this.Is(error2, "OutOfMemoryException"))
          throw error2;
        const recovered = await this.VerifyAsync(operation4, verify, ct);
        if (recovered === null) {
          await operations2.TryUpdateAsync(p.WithRecord(operation4, () => ({ Phase: NativeAppSettingsSavePhase.Unknown, Version: BigInt.asIntN(64, operation4.Version + 1n) })), operation4.Version, ct);
          throw this.Unknown(error2);
        }
        receipt = recovered;
        verification = "ReadVerified";
      }
      return new NativeAppSettingsSaveOutcome(await this.FinishAsync(operation4, receipt, verification, ct), false);
    } finally {
      const cleanup = cancellation8.CreateTimeoutSource(5e3);
      try {
        try {
          await this.RelinquishAsync(identity2, writer, cleanup.Token);
        } catch (error2) {
          if (this.Is(error2, "OutOfMemoryException"))
            throw error2;
        }
      } finally {
        cleanup.Dispose();
      }
    }
  }
  async ClaimAsync(task, identity2, writer, verify, ct) {
    const { Operations: operations2, Tasks: tasks, Primitives: p } = this.Bindings;
    const currentTask = await this.RequireLiveTaskAsync(task, ct);
    for (let attempt = 0; attempt < 8; attempt++) {
      const application = nativeListObject(await operations2.GetApplicationWriteAsync(identity2.TenantId, identity2.Application, ct));
      if (application.Writer !== null) {
        const priorTask = await tasks.GetTaskAsync(identity2.TenantId, p.NullableInt64Value(application.WriterRunId), ct);
        if (priorTask === null || this.IsLive(priorTask, application.WriterTaskLease))
          throw new NativeAppSettingsSaveException("app_settings_write_in_progress", "Another settings call is writing this application.");
      }
      const pending = application.Pending;
      if (pending !== null && pending.Key !== identity2.Key) {
        let previous = await operations2.GetAsync(pending, ct);
        if (previous?.Phase === NativeAppSettingsSavePhase.Saving || previous?.Phase === NativeAppSettingsSavePhase.Unknown) {
          const receipt = await this.VerifyAsync(previous, verify, ct);
          if (receipt !== null)
            previous = await this.FinishAsync(previous, receipt, "ReadVerified", ct);
        }
        if (previous !== null && previous.Phase !== NativeAppSettingsSavePhase.Saved && previous.Phase !== NativeAppSettingsSavePhase.Abandoned)
          throw new NativeAppSettingsSaveException("app_settings_pending_write", "Resolve the previous fixed settings batch before changing this application.");
      }
      const claimed = p.WithRecord(application, () => ({
        Pending: identity2,
        Writer: writer,
        WriterRunId: task.RunId,
        WriterTaskLease: currentTask.LeaseOwner,
        Version: BigInt.asIntN(64, application.Version + 1n)
      }));
      if (await operations2.TryUpdateApplicationWriteAsync(claimed, application.Version, ct))
        return;
    }
    throw new NativeAppSettingsSaveException("app_settings_write_contended", "The application write reservation changed repeatedly; no host call was made.");
  }
  async ValidateClaimAsync(task, identity2, writer, ct) {
    const current = nativeListObject(await this.Bindings.Operations.GetApplicationWriteAsync(identity2.TenantId, identity2.Application, ct));
    if (current.Writer !== writer || (current.Pending?.Key ?? null) !== identity2.Key || current.WriterRunId !== task.RunId)
      throw new NativeAppSettingsSaveException("app_settings_write_ownership_lost", "Application write ownership was lost; no further host call is allowed.");
    const live = await this.RequireLiveTaskAsync(task, ct);
    if (live.LeaseOwner !== current.WriterTaskLease)
      throw new NativeAppSettingsSaveException("app_settings_task_lease_changed", "The executing task lease changed; no further host call is allowed.");
  }
  async RequireLiveTaskAsync(task, ct) {
    const current = await this.Bindings.Tasks.GetTaskAsync(task.TenantId, task.RunId, ct);
    if (current === null || !this.IsLive(current, current.LeaseOwner) || blank8(current.LeaseOwner))
      throw new NativeAppSettingsSaveException("app_settings_task_not_running", "A live execution lease is required before settings can be written.");
    return current;
  }
  IsLive(task, lease) {
    if (task.Status !== NativeTaskStatus.Running || task.LeaseOwner !== lease)
      return false;
    const expiry = task.LeaseExpiresAt, now = this.Bindings.Clock.UtcNow();
    return expiry !== null && expiry.utcTicks > now.utcTicks;
  }
  async RelinquishAsync(identity2, writer, ct) {
    const { Operations: operations2, Primitives: p } = this.Bindings;
    for (let attempt = 0; attempt < 4; attempt++) {
      const current = nativeListObject(await operations2.GetApplicationWriteAsync(identity2.TenantId, identity2.Application, ct));
      if (current.Writer !== writer)
        return;
      const operation4 = await operations2.GetAsync(identity2, ct);
      const updated = p.WithRecord(current, () => ({
        Pending: operation4 === null || operation4.Phase === NativeAppSettingsSavePhase.Saved || operation4.Phase === NativeAppSettingsSavePhase.Abandoned ? null : current.Pending,
        Writer: null,
        WriterRunId: null,
        WriterTaskLease: null,
        Version: BigInt.asIntN(64, current.Version + 1n)
      }));
      if (await operations2.TryUpdateApplicationWriteAsync(updated, current.Version, ct))
        return;
    }
  }
  async FinishAsync(operation4, receipt, verification, ct) {
    const { Operations: operations2, Primitives: p, Cancellation: cancellation8 } = this.Bindings;
    const saved = p.WithRecord(operation4, () => ({ Phase: NativeAppSettingsSavePhase.Saved, Result: receipt.clone(), Verification: verification, Version: BigInt.asIntN(64, operation4.Version + 1n) }));
    try {
      if (await operations2.TryUpdateAsync(saved, operation4.Version, ct))
        return saved;
    } catch (error2) {
      if (this.Is(error2, "OperationCanceledException") && cancellation8.IsCancellationRequested(ct))
        throw error2;
      if (this.Is(error2, "OutOfMemoryException"))
        throw error2;
      throw this.Unknown(error2);
    }
    const latest = await operations2.GetAsync(operation4.Identity, ct);
    if (latest?.Phase === NativeAppSettingsSavePhase.Saved)
      return latest;
    throw this.Unknown();
  }
  async VerifyAsync(operation4, verify, ct) {
    try {
      const result = await nativeListObject(verify)(operation4, ct);
      return result !== null && result.valueKind === "Object" ? result : null;
    } catch (error2) {
      if (this.Is(error2, "OperationCanceledException") && this.Bindings.Cancellation.IsCancellationRequested(ct))
        throw error2;
      if (this.Is(error2, "OutOfMemoryException"))
        throw error2;
      return null;
    }
  }
  ValidateInput(operation4, inputHash) {
    if (operation4 !== null && operation4.InputHash !== inputHash)
      throw new NativeAppSettingsSaveException("app_settings_fixed_batch_changed", "This request already has a fixed batch for this section; restore the original input.");
  }
  RequireOpen(operation4) {
    if (operation4?.Phase === NativeAppSettingsSavePhase.Abandoned)
      throw new NativeAppSettingsSaveException("app_settings_not_written", "This fixed batch was closed before the host call. A new request is required.");
  }
  Unknown(error2 = null) {
    return new NativeAppSettingsSaveException("app_settings_save_outcome_unknown", "The previous host save outcome cannot be verified. The write was not repeated.", error2);
  }
};

// dist/runtime/native-data-report-view-support.js
var NativeDataReportViewSupportRuntime = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async CompleteAsync(cancellationToken) {
    const b = this.Bindings, context = b.Factory, agent2 = context.AgentContext.GetRequired(b.ContextType), state2 = agent2.DataReportState;
    const draft = state2.ViewDraft ?? (() => {
      throw new NativeChildRuntimeError("AIExecutionStateException", "Report views are not registered.", "AI_EXECUTION_INVALID_STATE");
    })();
    if (draft.Completed)
      return;
    if (anyNativeListSequence(draft.Operations, (operation4) => nativeListObject(operation4).Result === null))
      throw new NativeChildRuntimeError("ArgumentException", "Every requested view must finish successfully before finalization.");
    const views = draft.ResolveViews(agent2.Bindings.ViewDraftPrimitives), definition = b.WithRecord(state2.Definition, () => ({ Views: views }));
    validateAllNativeDataListLayouts(views, 64);
    for (const view of nativeListObject(views))
      validateCompleteNativeFormReportViewFields(nativeListObject(view), nativeListObject(definition).Fields);
    validateCompleteNativeReportViewResults(state2.ApprovedViews, views, definition.Fields, b.ViewOperations, state2.ApprovedViewApplicationCategory);
    const support = b.DefinitionSupport;
    if (!support.Schemas.IsValid(support.Schemas.Evaluate(support.Schemas.FromText(context.ResourceSnapshot.ResultSchemaJson), support.Primitives.SerializeToElement(definition, nativeDataReportDefinitionJsonType, "context"), null)))
      throw new NativeChildRuntimeError("ArgumentException", "The completed Data Report views do not match the result Schema.");
    await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => current.Bindings.State.WithRecord(current.State, () => ({ Definition: definition, ViewDraft: b.WithRecord(draft, () => ({ Completed: true })) })), cancellationToken);
  }
};

// dist/runtime/native-kanban-control-tools.js
var text11 = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
var literal2 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
function invalid52(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function argument12(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalidOperation13(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
var NativeKanbanControlToolHandlers = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Context.HashContext);
  }
  async Initialize(cancellationToken) {
    const b = this.Context, operation4 = b.Support.ReadOperation(b.AgentContext.Current);
    if (operation4.ControlType !== "kanban")
      invalid52("Kanban Agent requires a kanban root.");
    if (operation4.Kind === NativeControlOperationKind.Update) {
      const state2 = b.StateFromObject(b.AgentContext.Current.StateObject), existing = state2?.Definition;
      if (existing instanceof NativeJsonElement) {
        const current = nativeListObject(NativeJsonDomNode.parse(existing.getRawText(), void 0, {}, b.HashContext)).asObject();
        return new NativeToolExecutionResult({
          initialized: true,
          alreadyInitialized: true,
          schemaPath: "schemas/control/kanban/schema.json",
          id: current.get("id"),
          source: b.Kanban.Intent(b.AgentContext.Current).get("dataSource"),
          fields: b.Kanban.Intent(b.AgentContext.Current).get("fields"),
          controls: b.Kanban.Summary(current)
        });
      }
    }
    let root;
    if (operation4.Kind === NativeControlOperationKind.Create) {
      root = this.Object();
      root.set("id", literal2(b.NextGuid()));
      root.set("type", literal2("kanban"));
      root.set("label", literal2("Kanban"));
      const attrs = this.Object();
      attrs.set("data", this.Object());
      attrs.set("actions", new NativeJsonDomArray());
      root.set("attrs", attrs);
      root.set("children", new NativeJsonDomArray([b.Kanban.Node("kanban-body"), b.Kanban.Node("kanban-footer")]));
    } else {
      root = nativeListObject(operation4.ExistingControl).deepClone().asObject();
      validateNativeControlToolExistingRoot(root, operation4);
    }
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({
      initialized: true,
      schemaPath: "schemas/control/kanban/schema.json",
      id: root.get("id"),
      source: b.Kanban.Intent(b.AgentContext.Current).get("dataSource"),
      fields: b.Kanban.Intent(b.AgentContext.Current).get("fields"),
      controls: b.Kanban.Summary(root)
    });
  }
  async ResolveDataSource(listId, cancellationToken) {
    const b = this.Context, service2 = nativeListObject(b.HostServices).DataLists ?? invalidOperation13("The AI Builder host must provide IDataListResourceService.");
    const metadata2 = await service2.GetDataListMetadataAsync(listId, cancellationToken);
    if (metadata2 === null)
      return NativeToolExecutionResult.Reject("list_definition_not_found", `List '${listId ?? ""}' was not found.`);
    const dataSource = b.SerializeDefaultResolvedSource({ AppID: metadata2.AppId, ListSetID: metadata2.ListSetId, ListID: metadata2.ListId });
    const fields = b.SerializeDefaultResolvedFields(mapNativeListSequence(nativeListEnumerable(metadata2.Fields), (field) => ({ id: nativeListObject(field).FieldName, label: field.DisplayName, type: field.Type })));
    await b.AgentContext.UpdateStateAsync(b.ContextType, (current) => b.WithKanbanState(current.State, () => ({ ResolvedDataSource: dataSource, ResolvedFields: fields })), cancellationToken);
    return new NativeToolExecutionResult({ resolved: true, dataSource, fields });
  }
  async Configure(configuration2, cancellationToken) {
    const b = this.Context, root = b.Kanban.Root(b.AgentContext.Current), attrs = b.Kanban.Obj(root, "attrs"), data3 = b.Kanban.Obj(attrs, "data");
    const input2 = nativeListObject(NativeJsonDomNode.parse(configuration2.getRawText(), void 0, {}, b.HashContext)).asObject();
    if (input2.containsKey("sort"))
      return NativeToolExecutionResult.Reject("control_default_sort_parent_owned", "Default record sorting must be configured by the parent control task after the Kanban Artifact returns.");
    if (input2.get("bindSource")?.getValue(nativeJsonDomTypes.boolean) === true || data3.get("list") === null) {
      const source2 = b.Kanban.Intent(b.AgentContext.Current).get("dataSource")?.asObject() ?? invalid52("dependency_required: trusted intent.dataSource is missing.");
      const listId = text11(source2.get("ListID"));
      if (listId === null || isBuilderWhitespace(listId))
        invalid52("Trusted dataSource requires ListID.");
      data3.set("list", source2.deepClone());
    }
    const label3 = input2.get("label");
    if (label3 !== null)
      root.set("label", label3.deepClone());
    for (const [from, to] of [["categoryField", "cateField"], ["categorySortField", "SortName"]]) {
      const field = input2.get(from);
      if (field === null)
        continue;
      b.Kanban.FieldContext(b.AgentContext.Current, field.getValue(nativeJsonDomTypes.string));
      if (from === "categoryField")
        data3.set(to, field.deepClone());
      else
        b.Kanban.Obj(data3, "cateSort").set(to, field.deepClone());
    }
    this.Copy(input2, "includeUncategorized", data3, "includeUncate");
    if (input2.containsKey("categoryDescending"))
      this.Copy(input2, "categoryDescending", b.Kanban.Obj(data3, "cateSort"), "SortByDesc");
    if (input2.containsKey("showCount"))
      this.Copy(input2, "showCount", b.Kanban.Obj(attrs, "categories"), "summaryNum");
    if (input2.containsKey("collapsible"))
      this.Copy(input2, "collapsible", b.Kanban.Obj(attrs, "categories"), "collapse");
    if (input2.containsKey("footerVisible"))
      this.Copy(input2, "footerVisible", b.Kanban.Obj(attrs, "footer"), "show");
    const properties3 = input2.get("properties");
    if (properties3 instanceof NativeJsonDomArray)
      await b.Kanban.Overrides(b.ResourceCatalog, root, properties3, ["/attrs/style/", "/attrs/newItem/", "/attrs/viewItem/", "/attrs/common/"], cancellationToken);
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, id: root.get("id"), categoryField: data3.get("cateField") });
  }
  Copy(source2, key2, target2, name) {
    const value = source2.tryGetPropertyValue(key2);
    if (value.found)
      target2.set(name, value.value?.deepClone() ?? null);
  }
  async ConfigureChildren(region, children, parentId = null, cancellationToken) {
    const b = this.Context, root = b.Kanban.Root(b.AgentContext.Current), area = b.Kanban.Region(root, region), parent = parentId === null ? area : b.Kanban.Find(area, parentId);
    await this.Apply(parent, nativeListObject(NativeJsonDomNode.parse(children.getRawText(), void 0, {}, b.HashContext)).asArray(), root, area, 0, cancellationToken);
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, controls: b.Kanban.Summary(root) });
  }
  async Apply(parent, requests, root, area, depth, cancellationToken) {
    if (depth > 12)
      invalid52("Kanban card nesting exceeds 12 levels.");
    const b = this.Context, childNode = parent.get("children"), children = childNode instanceof NativeJsonDomArray ? childNode : invalid52("Target is not a container.");
    for (const requestNode of requests) {
      const request = requestNode instanceof NativeJsonDomObject ? requestNode : argument12("Each child operation must be an object.");
      const id3 = text11(request.get("nodeId")), operation4 = text11(request.get("operation")) ?? "upsert";
      if (!["upsert", "move", "delete"].includes(operation4))
        argument12("Unknown child operation.");
      const existing = id3 === null ? null : b.Kanban.Find(area, id3);
      if (existing === area)
        invalid52("Cannot modify a structural region through children.");
      if (operation4 === "delete") {
        if (existing === null)
          argument12("delete requires nodeId.");
        b.Kanban.EnsureUnreferenced(root, existing);
        nativeListObject(existing.parent).asArray().remove(existing);
        continue;
      }
      if (operation4 === "move") {
        if (existing === null)
          argument12("move requires nodeId.");
        if (b.Kanban.Contains(existing, parent))
          invalid52("Cannot move into self or descendant.");
        nativeListObject(existing.parent).asArray().remove(existing);
        this.Insert(children, existing, text11(request.get("beforeId")));
        continue;
      }
      const type3 = text11(existing?.get("type")) ?? text11(request.get("type")) ?? argument12("New child requires type.");
      if (existing !== null) {
        const requestedType = request.get("type");
        if (requestedType !== null && requestedType.getValue(nativeJsonDomTypes.string) !== type3)
          invalid52("Updating a child cannot change its type.");
      }
      if (existing !== null && existing.parent !== children)
        invalid52("Use the correct parentId to update this child, or use move.");
      const node = existing ?? await b.Support.LoadDefaultControlSampleAsync(type3, cancellationToken);
      if (existing === null) {
        node.set("id", literal2(b.NextGuid()));
        node.remove("name");
        node.remove("binding");
        node.set("attrs", this.Object());
        if (type3 === "container")
          node.set("children", new NativeJsonDomArray());
        else
          node.remove("children");
      }
      const label3 = request.get("label");
      if (label3 !== null)
        node.set("label", label3.deepClone());
      const fieldNode = request.get("field");
      if (fieldNode !== null) {
        const field = fieldNode.getValue(nativeJsonDomTypes.string), metadata2 = b.Kanban.FieldContext(b.AgentContext.Current, field), attrs = b.Kanban.Obj(node, "attrs");
        if (type3 === "progress") {
          if (metadata2.Type !== "percent")
            invalid52("progress requires a percent field.");
          const bar = b.Kanban.Obj(attrs, "bar"), per = this.Object();
          per.set("value", null);
          per.set("variable", new NativeJsonDomArray([b.Kanban.Variable(metadata2)]));
          bar.set("per", per);
          if (existing === null) {
            bar.set("disp", literal2("1"));
            const title = this.Object();
            title.set("value", literal2(metadata2.Label));
            bar.set("title", title);
          }
        } else if (["dynamic-field", "dynamic-image", "dynamic-user", "dynamic-file"].includes(type3)) {
          if (type3 === "dynamic-user" && metadata2.Type !== "identity-picker")
            invalid52("dynamic-user requires identity-picker.");
          if (type3 === "dynamic-file" && metadata2.Type !== "file-upload")
            invalid52("dynamic-file requires file-upload.");
          attrs.set("source", literal2("3"));
          attrs.set("obj-f", literal2(field));
        } else if (type3 === "heading") {
          const head = this.Object(), title = this.Object();
          title.set("value", null);
          title.set("variable", new NativeJsonDomArray([b.Kanban.Variable(metadata2)]));
          head.set("title", title);
          attrs.set("headc", head);
        } else
          invalid52(`${type3} does not support field binding.`);
      } else if (existing === null && ["dynamic-field", "dynamic-image", "dynamic-user", "dynamic-file", "progress"].includes(type3))
        argument12(`${type3} requires field.`);
      const content = request.get("text");
      if (content !== null) {
        if (type3 === "heading") {
          const head = b.Kanban.Obj(b.Kanban.Obj(node, "attrs"), "headc"), title = this.Object();
          title.set("value", content.deepClone());
          head.set("title", title);
        } else if (type3 === "action_button")
          node.set("label", content.deepClone());
        else
          argument12("text supports heading and action_button.");
      }
      const direction = request.get("direction");
      if (direction !== null) {
        if (type3 !== "container")
          argument12("direction requires container.");
        b.Kanban.Obj(b.Kanban.Obj(node, "attrs"), "style").set("direction", new NativeJsonDomArray([null, literal2(direction.getValue(nativeJsonDomTypes.string))]));
      }
      const properties3 = request.get("properties");
      if (properties3 instanceof NativeJsonDomArray)
        await b.Kanban.Overrides(b.ResourceCatalog, node, properties3, ["/attrs/", "/label", "/displayLabel"], cancellationToken);
      if (existing === null)
        this.Insert(children, node, text11(request.get("beforeId")));
      const nested = request.get("children");
      if (nested instanceof NativeJsonDomArray)
        await this.Apply(node, nested, root, area, depth + 1 | 0, cancellationToken);
    }
  }
  Insert(children, node, beforeId) {
    if (beforeId === null)
      children.add(node);
    else {
      const b = this.Context, indices = mapNativeListSequence(filterSequence(b.SelectWithIndex(children, (node2, index2) => ({ node: node2, index: index2 })), (pair) => text11(pair.node?.get("id")) === beforeId), (pair) => pair.index);
      const index = b.Single(b.DefaultIfEmpty(indices, -1));
      if (index < 0)
        argument12("beforeId must identify a direct sibling.");
      children.insert(index, node);
    }
  }
  async ConfigureColors(colors, cancellationToken) {
    const b = this.Context, root = b.Kanban.Root(b.AgentContext.Current), attrs = b.Kanban.Obj(root, "attrs"), existing = attrs.get("control_display"), rules = existing instanceof NativeJsonDomArray ? existing : new NativeJsonDomArray();
    attrs.set("control_display", rules);
    for (const candidate3 of nativeListObject(colors)) {
      const color = nativeListObject(candidate3);
      if (color.Value === null || isBuilderWhitespace(color.Value) || !b.RegexIsMatch(color.Color, "^#[0-9a-fA-F]{6}$"))
        argument12("Category color requires a value and six-digit hex color.");
      let rule2 = null;
      for (const node of rules) {
        if (!(node instanceof NativeJsonDomObject))
          continue;
        const formulas = node.get("formulas");
        if (formulas instanceof NativeJsonDomArray && formulas.count === 3 && text11(formulas.getAt(0)?.get("ctx")) === "__ctx_kanban" && text11(formulas.getAt(0)?.get("id")) === "_cate" && text11(formulas.getAt(1)?.get("op")) === "==" && text11(formulas.getAt(2)?.get("value")) === color.Value) {
          rule2 = node;
          break;
        }
      }
      if (rule2 === null) {
        rule2 = this.Object();
        rule2.set("id", literal2(b.NextGuid()));
        rule2.set("controlId", nativeListObject(root.get("id")).deepClone());
        const variable = this.Object();
        variable.set("id", literal2("_cate"));
        variable.set("exprType", literal2("variable_ctx"));
        variable.set("valueType", literal2("string"));
        variable.set("ctx", literal2("__ctx_kanban"));
        variable.set("type", literal2("expr"));
        variable.set("name", literal2("Context:Kanban category"));
        const op = this.Object();
        op.set("type", literal2("op"));
        op.set("op", literal2("=="));
        const token = this.Object();
        token.set("type", literal2("str"));
        token.set("value", literal2(color.Value));
        rule2.set("formulas", new NativeJsonDomArray([variable, op, token]));
        const actions3 = this.Object();
        actions3.set("id", literal2(b.NextGuid()));
        actions3.set("type", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32));
        const actionAttrs = this.Object();
        actionAttrs.set("style_regulation_action", literal2("style_class"));
        actions3.set("attrs", actionAttrs);
        rule2.set("actions", actions3);
        rules.add(rule2);
      }
      nativeListObject(nativeListObject(rule2.get("actions")).get("attrs")).set("action_style", literal2(b.SerializeDefaultColorStyle({ normal: { bgcolor: color.Color } })));
    }
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, ruleCount: rules.count });
  }
};
var nativeKanbanInitializeParameters = [{ "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeKanbanInitializeTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "kanban_initialize";
  }
  get EventDisplayName() {
    return "Initialize Kanban";
  }
  get Description() {
    return "Initialize a clean Kanban skeleton on create, or preserve the trusted existing subtree on update. Returns authoritative source and fields.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeKanbanControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.Initialize(...args);
    return this.bindings.BindHandler("Initialize", execute2, nativeKanbanInitializeParameters);
  }
};
var nativeKanbanResolveDataSourceParameters = [{ "Name": "listId", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeKanbanResolveDataSourceInputSchemaJson = '{"type":"object","additionalProperties":false,"required":["listId"],"properties":{"listId":{"type":"string","pattern":"^[1-9][0-9]*$"}}}';
var NativeKanbanResolveDataSourceTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "kanban_resolve_data_source";
  }
  get EventDisplayName() {
    return "Resolve Kanban Data Source";
  }
  get Description() {
    return "Resolve a numeric Data List ID into host-verified Kanban source and field metadata when the direct intent has none.";
  }
  get AgentContextType() {
    return this.bindings.KanbanContextType;
  }
  get InputSchemaJson() {
    return nativeKanbanResolveDataSourceInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["listId"]);
  }
  CreateHandler(context) {
    const handler = new NativeKanbanControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ResolveDataSource(...args);
    return this.bindings.BindHandler("ResolveDataSource", execute2, nativeKanbanResolveDataSourceParameters);
  }
};
var nativeKanbanConfigureParameters = [{ "Name": "configuration", "ClrType": "System.Text.Json.JsonElement", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeKanbanConfigureInputSchemaJson = '{"type":"object","additionalProperties":false,"required":["configuration"],"properties":{"configuration":{"type":"object","additionalProperties":false,"properties":{\n  "label":{"type":"string"},"bindSource":{"type":"boolean"},"categoryField":{"type":"string"},"includeUncategorized":{"type":"boolean"},"categorySortField":{"type":"string"},"categoryDescending":{"type":"boolean"},"showCount":{"type":"boolean"},"collapsible":{"type":"boolean"},"footerVisible":{"type":"boolean"},\n  "properties":{"type":"array","description":"Documented /attrs/style, /attrs/newItem, /attrs/viewItem or /attrs/common leaf overrides. No formulas or actions.","items":{"type":"object","required":["path","value"],"properties":{"path":{"type":"string"},"value":{}}}}\n}}}}';
var NativeKanbanConfigureTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "kanban_configure";
  }
  get EventDisplayName() {
    return "Configure Kanban";
  }
  get Description() {
    return "Bind the authoritative intent dataSource and configure grouping, categories and schema-backed presentation/navigation deltas. Default record sorting belongs to the parent Control Agent. Preserve all unspecified content. Use data_filter_configure for filters.";
  }
  get InputSchemaJson() {
    return nativeKanbanConfigureInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeKanbanControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.Configure(...args);
    return this.bindings.BindHandler("Configure", execute2, nativeKanbanConfigureParameters);
  }
};
var nativeKanbanConfigureChildrenParameters = [{ "Name": "region", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "children", "ClrType": "System.Text.Json.JsonElement", "Description": null, "Optional": false }, { "Name": "parentId", "ClrType": "System.String", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeKanbanConfigureChildrenInputSchemaJson = '{"type":"object","additionalProperties":false,"required":["region","children"],"properties":{\n  "region":{"type":"string","enum":["body","footer"]},"parentId":{"type":"string"},\n  "children":{"type":"array","minItems":1,"items":{"$ref":"#/$defs/child"}}},\n  "$defs":{"child":{"type":"object","additionalProperties":false,"properties":{\n    "nodeId":{"type":"string"},"beforeId":{"type":"string"},"operation":{"type":"string","enum":["upsert","delete","move"]},\n    "type":{"type":"string","enum":["container","heading","text-editor","icon","line","gap","dynamic-field","dynamic-image","dynamic-user","dynamic-file","progress","action_button"]},\n    "label":{"type":"string"},"field":{"type":"string"},"text":{"type":"string"},\n    "direction":{"type":"string","enum":["row","column"]},\n    "properties":{"type":"array","items":{"type":"object","required":["path","value"],"properties":{"path":{"type":"string"},"value":{}}}},\n    "children":{"type":"array","items":{"$ref":"#/$defs/child"}}\n  }}}}';
var NativeKanbanConfigureChildrenTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "kanban_configure_children";
  }
  get EventDisplayName() {
    return "Configure Kanban Card or Footer";
  }
  get Description() {
    return "Append or update display children inside the Kanban body/footer. Existing nodes require nodeId; never replace unspecified children. Use parentId for nested placement, beforeId for order, and operation delete/move explicitly. Field renderers bind trusted fields deterministically; formulas and Action bindings have dedicated tools.";
  }
  get InputSchemaJson() {
    return nativeKanbanConfigureChildrenInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeKanbanControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ConfigureChildren(...args);
    return this.bindings.BindHandler("ConfigureChildren", execute2, nativeKanbanConfigureChildrenParameters);
  }
};
var nativeKanbanConfigureColorsParameters = [{ "Name": "colors", "ClrType": "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.KanbanCategoryColor[]", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeKanbanConfigureColorsTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "kanban_configure_colors";
  }
  get EventDisplayName() {
    return "Configure Kanban Category Colors";
  }
  get Description() {
    return "Upsert deterministic category-equals color rules on the Kanban root. Each item has value and color. Preserves unrelated rules and existing rule IDs. Use Formula Agent plus control_upsert_dynamic_display_rule for complex conditions.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeKanbanControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ConfigureColors(...args);
    return this.bindings.BindHandler("ConfigureColors", execute2, nativeKanbanConfigureColorsParameters);
  }
};

// dist/runtime/native-gantt-control-tools.js
var text12 = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
var literal3 = (text26) => NativeJsonDomValue.create(text26, nativeJsonDomTypes.string);
function invalid53(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function argument13(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeGanttControlToolHandlers = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Context.HashContext);
  }
  async Initialize(cancellationToken) {
    const b = this.Context, operation4 = b.Support.ReadOperation(b.AgentContext.Current);
    if (operation4.ControlType !== "gantt")
      invalid53("Gantt Agent requires a gantt root.");
    if (operation4.Kind === NativeControlOperationKind.Update) {
      const state2 = b.StateFromObject(b.AgentContext.Current.StateObject), existing = state2?.Definition;
      if (existing instanceof NativeJsonElement) {
        const current = nativeListObject(NativeJsonDomNode.parse(existing.getRawText(), void 0, {}, b.HashContext)).asObject();
        return new NativeToolExecutionResult({
          initialized: true,
          alreadyInitialized: true,
          schemaPath: "schemas/control/gantt/schema.json",
          id: current.get("id"),
          source: b.Gantt.Intent(b.AgentContext.Current).get("dataSource"),
          fields: b.Gantt.Intent(b.AgentContext.Current).get("fields")
        });
      }
    }
    let root;
    if (operation4.Kind === NativeControlOperationKind.Create) {
      root = this.Object();
      root.set("id", literal3(b.NextGuid()));
      root.set("type", literal3("gantt"));
      root.set("label", literal3("Gantt"));
      const attrs = this.Object(), data3 = this.Object(), gantt2 = this.Object();
      gantt2.set("fields", this.Object());
      gantt2.set("atts", this.Object());
      data3.set("gantt", gantt2);
      attrs.set("data", data3);
      root.set("attrs", attrs);
    } else
      root = nativeListObject(operation4.ExistingControl).deepClone().asObject();
    if (operation4.Kind !== NativeControlOperationKind.Create)
      validateNativeControlToolExistingRoot(root, operation4);
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({
      initialized: true,
      schemaPath: "schemas/control/gantt/schema.json",
      id: root.get("id"),
      source: b.Gantt.Intent(b.AgentContext.Current).get("dataSource"),
      fields: b.Gantt.Intent(b.AgentContext.Current).get("fields")
    });
  }
  async Configure(configuration2, cancellationToken) {
    const b = this.Context, input2 = nativeListObject(NativeJsonDomNode.parse(configuration2.getRawText(), void 0, {}, b.HashContext)).asObject();
    if (input2.containsKey("sort"))
      return NativeToolExecutionResult.Reject("control_default_sort_parent_owned", "Default record sorting must be configured by the parent control task after the Gantt Artifact returns.");
    const root = b.Gantt.Root(b.AgentContext.Current), attrs = b.Gantt.Obj(root, "attrs"), data3 = b.Gantt.Obj(attrs, "data"), gantt2 = b.Gantt.Obj(data3, "gantt");
    const fields = b.Gantt.Obj(gantt2, "fields"), settings = b.Gantt.Obj(gantt2, "atts");
    if (input2.get("bindSource")?.getValue(nativeJsonDomTypes.boolean) === true || data3.get("list") === null)
      data3.set("list", b.Gantt.Source(b.AgentContext.Current).deepClone());
    const label3 = input2.get("label");
    if (label3 !== null)
      root.set("label", label3.deepClone());
    this.ConfigureMapping(fields, input2, "textField", "text", "input", false, null);
    this.ConfigureMapping(fields, input2, "startDateField", "start_date", "datepicker", false, null);
    this.ConfigureMapping(fields, input2, "endDateField", "end_date", "datepicker", false, null);
    this.ConfigureMapping(fields, input2, "progressField", "progress", "percent", false, null);
    this.ConfigureMapping(fields, input2, "dependencyField", "dependency", "lookup", true, true);
    this.ConfigureMapping(fields, input2, "parentField", "parent", "lookup", true, false);
    this.Copy(input2, "allowOrder", fields, "order");
    this.Copy(input2, "allowAdd", settings, "allowadd");
    this.Copy(input2, "linkLayout", settings, "linkLayout");
    const customUrl = input2.tryGetPropertyValue("linkCustomUrl");
    if (customUrl.found)
      b.Gantt.Obj(settings, "linkcusurl").set("value", customUrl.value?.deepClone() ?? null);
    const newWindow = input2.tryGetPropertyValue("linkOpenInNewWindow");
    if (newWindow.found)
      b.Gantt.Obj(settings, "linkcusurl").set("opentype", newWindow.value?.deepClone() ?? null);
    this.Copy(input2, "linkPopup", settings, "linkPopup");
    this.Copy(input2, "modalSize", settings, "modalsize");
    const width = input2.tryGetPropertyValue("modalWidth");
    if (width.found)
      b.Gantt.Obj(settings, "cusize").set("w", width.value?.deepClone() ?? null);
    const widthUnit = input2.tryGetPropertyValue("modalWidthUnit");
    if (widthUnit.found)
      b.Gantt.Obj(settings, "cusize").set("wu", widthUnit.value?.deepClone() ?? null);
    for (const [from, to] of [["scale", "scale"], ["readOnly", "readonly"], ["criticalPath", "criticalpath"], ["autoScheduling", "auto_scheduling"], ["milestone", "milestone"], ["toolbar", "toolbar"], ["skin", "skins"], ["height", "hight"], ["heightUnit", "hightu"]])
      this.Copy(input2, from, settings, to);
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, id: root.get("id"), mappedRoles: [...fields].map(([key2]) => key2) });
  }
  ConfigureMapping(mappings, input2, inputName, role, requiredType, lookup, multiple) {
    const requested = input2.get(inputName);
    if (requested === null)
      return;
    const field = this.Context.Gantt.FieldContext(this.Context.AgentContext.Current, requested.getValue(nativeJsonDomTypes.string));
    if (field.Type !== requiredType || lookup && field.Multiple !== null && field.Multiple !== multiple)
      invalid53(`Gantt ${role} requires a ${multiple === true ? "multiple " : multiple === false ? "single " : ""}${requiredType} field.`);
    const mapping = this.Object();
    mapping.set("DisplayName", literal3(field.Label));
    mapping.set("FieldName", literal3(field.Id));
    mapping.set("gantt", literal3(role));
    mappings.set(role, mapping);
    if (field.FieldId !== null)
      nativeListObject(mappings.get(role)).set("FieldID", literal3(field.FieldId));
  }
  Copy(source2, from, destination, to) {
    const value = source2.tryGetPropertyValue(from);
    if (value.found)
      destination.set(to, value.value?.deepClone() ?? null);
  }
  async SetNewTaskDefaults(field, input2, cancellationToken) {
    const b = this.Context;
    b.Gantt.FieldContext(b.AgentContext.Current, field);
    let token;
    if (input2.valueKind === "String") {
      token = this.Object();
      token.set("type", literal3("str"));
      token.set("value", literal3(input2.getString()));
    } else if (input2.valueKind === "Number") {
      token = this.Object();
      token.set("type", literal3("num"));
      token.set("value", NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, b.HashContext));
    } else if (input2.valueKind === "True" || input2.valueKind === "False") {
      token = this.Object();
      token.set("type", literal3("bool"));
      token.set("value", NativeJsonDomValue.create(input2.getBoolean(), nativeJsonDomTypes.boolean));
    } else
      argument13("Gantt defaults must be string, number, or boolean literals.");
    const root = b.Gantt.Root(b.AgentContext.Current), settings = b.Gantt.Obj(b.Gantt.Obj(b.Gantt.Obj(b.Gantt.Obj(root, "attrs"), "data"), "gantt"), "atts");
    const existing = settings.get("passvalues"), defaults = existing instanceof NativeJsonDomArray ? existing : new NativeJsonDomArray();
    let entry = b.SingleOrDefault(filterSequence(defaults, (item) => item instanceof NativeJsonDomObject), (item) => text12(item.get("Name")) === field);
    if (entry === null) {
      entry = this.Object();
      entry.set("Name", literal3(field));
      defaults.add(entry);
    }
    entry.set("Value", new NativeJsonDomArray([token]));
    if (defaults.parent === null)
      settings.set("passvalues", defaults);
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, field });
  }
  async ApplyFormula(path2, formulaArtifactRunId, cancellationToken) {
    const customLinkPath = "/attrs/data/gantt/atts/linkcusurl/variable";
    if (path2 !== customLinkPath)
      argument13(`Gantt Formula path must be '${customLinkPath}'.`);
    const b = this.Context, current = b.AgentContext.GetRequired(b.ContextType), pending = b.ClonePendingFormulaArtifacts(nativeListObject(current.State).PendingFormulaArtifacts);
    const removed = b.RemovePendingFormulaArtifact(pending, formulaArtifactRunId);
    if (!removed.Removed)
      argument13("Formula artifact must be pending and can only be consumed once.");
    const root = b.Gantt.Root(current), target2 = b.Gantt.Obj(b.Gantt.Obj(b.Gantt.Obj(b.Gantt.Obj(b.Gantt.Obj(root, "attrs"), "data"), "gantt"), "atts"), "linkcusurl");
    target2.set("variable", NativeJsonDomNode.parse(nativeListObject(removed.Value).Expression.getRawText(), void 0, {}, b.HashContext));
    await b.AgentContext.UpdateStateAsync(b.ContextType, (value) => b.WithGanttState(value.State, () => ({
      Definition: b.SerializeDefaultNodeToElement(root),
      PendingFormulaArtifacts: pending
    })), cancellationToken);
    return new NativeToolExecutionResult({ applied: true, path: path2 });
  }
};
var nativeGanttInitializeParameters = [{ "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeGanttInitializeTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "gantt_initialize";
  }
  get EventDisplayName() {
    return "Initialize Gantt";
  }
  get Description() {
    return "Initialize a clean Gantt root on create, or load the trusted existing Gantt on update. Returns authoritative source and fields.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeGanttControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.Initialize(...args);
    return this.bindings.BindHandler("Initialize", execute2, nativeGanttInitializeParameters);
  }
};
var nativeGanttConfigureParameters = [{ "Name": "configuration", "ClrType": "System.Text.Json.JsonElement", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var nativeGanttConfigureInputSchemaJson = '{"type":"object","additionalProperties":false,"required":["configuration"],"properties":{"configuration":{"type":"object","additionalProperties":false,"properties":{\n  "label":{"type":"string"},"bindSource":{"type":"boolean"},\n  "textField":{"type":"string"},"startDateField":{"type":"string"},"endDateField":{"type":"string"},"progressField":{"type":"string"},"dependencyField":{"type":"string"},"parentField":{"type":"string"},"allowOrder":{"type":"boolean"},\n  "allowAdd":{"type":"boolean"},"linkLayout":{"type":"string"},"linkCustomUrl":{"type":"string"},"linkOpenInNewWindow":{"type":"boolean"},"linkPopup":{"type":"string","enum":["modal","slide","new","target"]},"modalSize":{"type":"string","enum":["-1","0","1","2","3","9"]},"modalWidth":{"type":"number"},"modalWidthUnit":{"type":"string","enum":["px","%","em","rem","vw"]},\n  "scale":{"type":"string","enum":["day","week","month","quarter","year"]},"readOnly":{"type":"boolean"},"criticalPath":{"type":"boolean"},"autoScheduling":{"type":"boolean"},"milestone":{"type":"boolean"},"toolbar":{"type":"boolean"},"skin":{"type":"string","enum":["default","right","inner","left"]},"height":{"type":"string"},"heightUnit":{"type":"string","enum":["px","em","rem","vh","calc"]}\n}}}}';
var NativeGanttConfigureTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "gantt_configure";
  }
  get EventDisplayName() {
    return "Configure Gantt";
  }
  get Description() {
    return "Bind the trusted source and configure typed task-field mappings, hierarchy, scheduling, task creation and navigation. Default record sorting belongs to the parent Control Agent. Use data_filter_configure for filters.";
  }
  get InputSchemaJson() {
    return nativeGanttConfigureInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeGanttControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.Configure(...args);
    return this.bindings.BindHandler("Configure", execute2, nativeGanttConfigureParameters);
  }
};
var nativeGanttSetNewTaskDefaultsParameters = [{ "Name": "field", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "value", "ClrType": "System.Text.Json.JsonElement", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeGanttSetNewTaskDefaultsTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "gantt_set_new_task_defaults";
  }
  get EventDisplayName() {
    return "Set Gantt New Task Default";
  }
  get Description() {
    return "Upsert one literal default for new Gantt tasks. Preserves other defaults and validates the trusted field.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["field"]);
  }
  CreateHandler(context) {
    const handler = new NativeGanttControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.SetNewTaskDefaults(...args);
    return this.bindings.BindHandler("SetNewTaskDefaults", execute2, nativeGanttSetNewTaskDefaultsParameters);
  }
};
var nativeGanttApplyFormulaParameters = [{ "Name": "path", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "formulaArtifactRunId", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeGanttApplyFormulaTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "gantt_apply_formula";
  }
  get EventDisplayName() {
    return "Apply Gantt Formula";
  }
  get Description() {
    return "Apply one pending Formula artifact to the documented Gantt custom task-link formula property. Do not pass raw expression tokens.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    const handler = new NativeGanttControlToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ApplyFormula(...args);
    return this.bindings.BindHandler("ApplyFormula", execute2, nativeGanttApplyFormulaParameters);
  }
};

// dist/runtime/native-data-report-draft-support.js
function argument14(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalidData13(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeDataReportDraftSupport = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Baseline(agent2) {
    return getNativeDataReportBaselineResource(agent2.DataReportState, agent2.Bindings.DesignerBaseline);
  }
  WithState(current, initializer) {
    const operations2 = current.Bindings.State;
    return bindNativeDataReportStateInterface(operations2.WithRecord(current.State, initializer), operations2, current.Bindings.DesignerBaseline);
  }
  EnsureCanAuthor(accessor) {
    const agent2 = accessor.GetRequired(this.Bindings.ContextType), operation4 = agent2.Requirements.Operation;
    if (operation4 !== null && operation4 !== "create" && operation4 !== "update")
      argument14("Data Report operation must be create or update.");
    if (agent2.Requirements.Operation === "update" && !agent2.DataReportState.IsEditingExisting)
      argument14("Call datareport_load with the trusted reportId before preparing an update.");
    if (agent2.DataReportState.FinalizedDraftId !== null || agent2.DataReportState.Definition !== null && !agent2.DataReportState.IsEditingExisting)
      argument14("This Data Report definition has already been finalized.");
    if (agent2.Requirements.Operation === "create" && agent2.DataReportState.Definition !== null)
      argument14("A create operation cannot reuse an existing report.");
  }
  RequiredDraft(accessor) {
    return accessor.GetRequired(this.Bindings.ContextType).DataReportState.Draft ?? argument14("Call datareport_prepare_graph before delegating component work.");
  }
  async PrepareAsync(context, resource, sourceFilterNodeIds, cancellationToken) {
    const b = this.Bindings, core = b.Core, p = core.Primitives, d = p.Dictionary, agent2 = context.AgentContext.GetRequired(b.ContextType);
    let normalized = b.Layout.Apply(resource, this.Baseline(agent2)).Resource;
    b.Graph.Core.ValidateSourceSuccessors(normalized);
    const draftId = p.ToHexString(p.Sha256HashData(p.Utf8GetBytes(normalized.getRawText() + p.SerializeDefault(p.OrderOrdinal(sourceFilterNodeIds), { kind: "array", element: { kind: "string" }, collection: "System.Linq.IOrderedEnumerable`1" }))));
    const registered = agent2.DataReportState.Draft;
    if (registered !== null) {
      if (registered.DraftId !== draftId)
        argument14("The graph is frozen. Do not replace its components, fields or mappings after registration.");
      return registered;
    }
    const existingResource = this.Baseline(agent2), generator = context.IdGenerator, nextStringId = generator.NextStringId;
    const identities2 = b.Identity.Normalize(normalized, existingResource, () => nextStringId.call(generator), true);
    normalized = identities2.Resource;
    sourceFilterNodeIds = [...mapNativeListSequence(sourceFilterNodeIds, (id3) => p.GetValueOrDefaultWithDefault(identities2.Replacements, id3, id3))];
    let shapes = [...normalized.getProperty("childshapes").enumerateArray()];
    const sourceFields = d.NewOrdinal();
    const lists = d.ToOrdinal(p.DistinctByDefault(mapNativeListSequence(agent2.Requirements.SourceLists, (resource2) => nativeListObject(resource2).GetData(nativeDataListMetadataJsonTypes.DataListMetadata, b.ExternalSerialization) ?? invalidData13("The verified report source has no Data List metadata.")), (list) => list.ListId), (list) => list.ListId, (list) => list);
    const sourceRoot = nativeListObject(NativeJsonDomNode.parse(normalized.getRawText(), void 0, {}, p.HashContext)).asObject();
    for (const [sourceIndex, shape] of shapes.entries()) {
      if (core.Stencil(shape) !== "input")
        continue;
      const properties3 = shape.getProperty("properties"), listId = properties3.getProperty("listId").getString(), found = d.TryGet(lists, listId);
      let list = found.Value;
      if (!found.Found) {
        const service2 = context.HostServices.DataLists ?? argument14("The host must provide Data List metadata to prepare a graph.");
        list = await service2.GetDataListMetadataAsync(listId, cancellationToken) ?? argument14(`Source List '${listId ?? ""}' was not found.`);
        d.Add(lists, listId, list);
      }
      if (nativeListObject(list).ListId !== listId || list.AppId !== p.GetInt32(properties3.getProperty("appId")) || list.ListSetId !== properties3.getProperty("listSetId").getString())
        argument14(`Data Source '${core.Id(shape) ?? ""}' does not match its authoritative List identity.`);
      let fieldIndex = 0;
      for (const field of properties3.getProperty("fields").enumerateArray()) {
        const location = `Data Source '${core.Id(shape) ?? ""}' (${properties3.getProperty("name").getString() ?? ""}), field '${core.Id(field) ?? ""}', /childshapes/${p.FormatInt32CurrentCulture(sourceIndex)}/properties/fields/${p.FormatInt32CurrentCulture(fieldIndex)}`;
        const fieldName = field.tryGetProperty("fieldName");
        if (fieldName === void 0 || fieldName.valueKind !== "String" || isBuilderWhitespace(fieldName.getString()))
          argument14(location + "/fieldName: supply an authoritative List fieldName.");
        const original = p.SingleOrDefault(nativeListObject(list).Fields, (candidate3) => nativeListObject(candidate3).FieldName === fieldName.getString()) ?? argument14(`${location}/fieldName: unknown List field '${fieldName.getString() ?? ""}'.`);
        const fieldType = field.tryGetProperty("type");
        if (fieldType === void 0) {
          const authored = nativeListObject(nativeListObject(nativeListObject(nativeListObject(sourceRoot.get("childshapes")).get(sourceIndex)).get("properties")).get("fields"));
          nativeListObject(authored.get(fieldIndex)).set("type", NativeJsonDomValue.create(original.Type, nativeJsonDomTypes.string));
        } else if (fieldType.valueKind !== "String" || original.Type !== fieldType.getString())
          argument14(`${location}/type: List field '${original.FieldName ?? ""}' must use authoritative type '${original.Type ?? ""}'.`);
        fieldIndex++;
      }
      d.Add(sourceFields, core.Id(shape), nativeListObject(list).Fields);
    }
    normalized = p.SerializeDefaultToElement(sourceRoot, { kind: "object", name: "System.Text.Json.Nodes.JsonObject", members: [] });
    const conditionFields = d.ToOrdinal(sourceFields, (pair) => pair[0], (pair) => [...mapNativeListSequence(pair[1], (field) => nativeListObject(field).FieldName)]);
    const prepared2 = await b.Graph.PrepareGraphAsync(normalized, context.ResourceCatalog, cancellationToken, conditionFields);
    normalized = prepared2.Resource;
    const graph = prepared2.Graph;
    shapes = [...normalized.getProperty("childshapes").enumerateArray()];
    if ([...p.DistinctOrdinal(sourceFilterNodeIds)].length !== nativeListObject(sourceFilterNodeIds).length || anyNativeListSequence(sourceFilterNodeIds, (id3) => !d.ContainsKey(sourceFields, id3)))
      argument14("sourceFilterNodeIds must contain unique Data Source node IDs from this graph.");
    let existing = d.NewOrdinal();
    const baselineResource = this.Baseline(agent2);
    if (baselineResource !== null) {
      const document = new NativeJsonDocument(baselineResource);
      try {
        existing = d.ToOrdinal(document.rootElement.getProperty("childshapes").enumerateArray(), (shape) => core.Id(shape), (shape) => shape.clone());
      } finally {
        document.dispose();
      }
    }
    const operations2 = [], nodes = [];
    for (const shape of filterSequence(shapes, (shape2) => core.Stencil(shape2) !== "SequenceFlow")) {
      const id3 = core.Id(shape), stencil = core.Stencil(shape), properties3 = shape.getProperty("properties");
      const inputs = [...mapNativeListSequence(filterSequence(shapes, (flow) => core.Stencil(flow) === "SequenceFlow" && core.Id(flow.getProperty("target")) === id3), (flow) => core.Id(flow.getProperty("source")))];
      nodes.push(new NativeDataReportDraftNode(id3, stencil, inputs, [...mapNativeListSequence(d.Get(nativeListObject(graph).NodeFields, id3), (field) => new NativeDataReportDraftField(nativeListObject(field).Id, field.Name, field.ControlType, field.Rules))], d.GetValueOrDefault(sourceFields, id3) ?? []));
      if (stencil === "input" || stencil === "filter") {
        const conditions = properties3.getProperty("conditions"), old = d.TryGet(existing, id3), unchanged = old.Found && core.Stencil(old.Value) === stencil && elementEquals(conditions, old.Value.getProperty("properties").getProperty("conditions"));
        if (conditions.getArrayLength() > 0 && !unchanged)
          argument14(`Leave new conditions for '${id3 ?? ""}' empty and delegate them after graph registration.`);
        const isNewFilter = stencil === "filter" && conditions.getArrayLength() === 0 && !unchanged;
        if (isNewFilter || p.ContainsOrdinal(sourceFilterNodeIds, id3))
          operations2.push(new NativeDataReportDraftOperation(id3, "filter"));
      }
      if (stencil !== "map")
        continue;
      for (const field of filterSequence(properties3.getProperty("fields").enumerateArray(), (field2) => field2.getProperty("type").getString() === "calculated")) {
        const formula = field.getProperty("rules").getProperty("calculated"), old = d.TryGet(existing, id3);
        const oldField = old.Found && core.Stencil(old.Value) === "map" ? p.SingleOrDefaultValue(filterSequence(old.Value.getProperty("properties").getProperty("fields").enumerateArray(), (candidate3) => core.Id(candidate3) === core.Id(field) && candidate3.getProperty("type").getString() === "calculated")) : null;
        if (formula.getArrayLength() === 0 && oldField === null)
          operations2.push(new NativeDataReportDraftOperation(id3, "formula", core.Id(field)));
        else if (oldField === null || !elementEquals(field.getProperty("rules"), oldField.getProperty("rules")))
          argument14(`Leave new formula '${core.Id(field) ?? ""}' empty and delegate it after graph registration.`);
      }
    }
    const draft = p.InitializeRecord(new NativeDataReportGraphDraft(draftId, normalized, nodes, operations2), () => ({ ResourceHash: core.HashResource(normalized), BaselineResourceHash: (() => {
      const baseline = this.Baseline(agent2);
      return baseline === null ? null : core.HashResource(baseline);
    })() }));
    await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => this.WithState(current, () => ({ Draft: draft })), cancellationToken);
    return draft;
  }
  async BindChildAsync(accessor, draftId, targetKey2, runId2, requirementHash, cancellationToken) {
    const b = this.Bindings, p = b.Core.Primitives;
    await accessor.UpdateStateAsync(b.ContextType, (current) => {
      const draft = current.DataReportState.Draft ?? nativeDataReportDraftStateError("The Data Report draft was lost while creating a child.");
      if (draft.DraftId !== draftId)
        nativeDataReportDraftStateError("The Data Report draft changed during delegation.");
      return this.WithState(current, () => ({ Draft: p.WithRecord(draft, () => ({ Operations: [...mapNativeListSequence(draft.Operations, (operation4) => nativeListObject(operation4).TargetKey === targetKey2 ? p.WithRecord(operation4, () => ({ ChildRunId: runId2, RequirementHash: requirementHash })) : operation4)] })) }));
    }, cancellationToken);
  }
  async EnsureOperationAsync(accessor, nodeId, fieldId, kind2, mode, cancellationToken) {
    const b = this.Bindings, core = b.Core, p = core.Primitives;
    let registered = null;
    await accessor.UpdateStateAsync(b.ContextType, (current) => {
      const draft = current.DataReportState.Draft ?? argument14("Prepare the existing Data Report before modifying a component.");
      core.ValidateIntegrity(draft);
      const node = p.SingleOrDefault(draft.Nodes, (node2) => nativeListObject(node2).NodeId === nodeId) ?? argument14(`Unknown draft component '${nodeId ?? ""}'.`);
      if (kind2 === "filter" && node.Stencil !== "input" && node.Stencil !== "filter")
        argument14("Filter changes require a Data Source or Data Filter component.");
      if (kind2 === "formula") {
        if (node.Stencil !== "map" || fieldId === null || allNativeListSequence(node.Fields, (field2) => nativeListObject(field2).Id !== fieldId))
          argument14("Formula changes require an existing calculated Field Settings field.");
        const field = singleNativeListSequence(core.FindNode(draft.Resource, nodeId).getProperty("properties").getProperty("fields").enumerateArray(), (item) => core.Id(item) === fieldId);
        if (field.getProperty("type").getString() !== "calculated")
          argument14(`Field '${fieldId ?? ""}' is not calculated.`);
      }
      const existing = p.SingleOrDefault(draft.Operations, (operation4) => nativeListObject(operation4).NodeId === nodeId && operation4.FieldId === fieldId);
      if (existing !== null) {
        if (existing.Kind !== kind2)
          argument14("The target is already registered with different mutation semantics.");
        registered = existing.ChildRunId === null && existing.AppliedContentHash === null ? p.WithRecord(existing, () => ({ Mode: mode })) : existing;
        return registered === existing ? current.State : this.WithState(current, () => ({ Draft: p.WithRecord(draft, () => ({ Operations: [...mapNativeListSequence(draft.Operations, (operation4) => nativeListObject(operation4).TargetKey === existing.TargetKey ? registered : operation4)] })) }));
      }
      registered = new NativeDataReportDraftOperation(nodeId, kind2, fieldId, null, null, null, mode);
      return this.WithState(current, () => ({ Draft: p.WithRecord(draft, () => ({ Operations: [...nativeListEnumerable(draft.Operations), registered] })) }));
    }, cancellationToken);
    return registered;
  }
  async ApplyAsync(accessor, artifact, expectedTargetKey, cancellationToken) {
    const b = this.Bindings, core = b.Core, p = core.Primitives, draft = accessor.GetRequired(b.ContextType).DataReportState.Draft;
    if (draft === null)
      return [expectedTargetKey ?? "legacy", false];
    const operation4 = p.SingleOrDefault(draft.Operations, (item) => nativeListObject(item).ChildRunId === artifact.RunId) ?? argument14("The child artifact is not bound to a registered Data Report operation.");
    if (expectedTargetKey !== null && expectedTargetKey !== operation4.TargetKey)
      argument14("The child artifact target does not match its registered component/field.");
    const hash3 = p.ToHexString(p.Sha256HashData(p.Utf8GetBytes(artifact.Content))), applied = operation4.AppliedContentHash;
    if (applied !== null) {
      if (applied !== hash3)
        argument14("An already applied child artifact cannot be replaced.");
      return [operation4.TargetKey, false];
    }
    let formulaValue = null, conditionsValue = null, filtersValue = null;
    if (operation4.Kind === "formula") {
      if (artifact.ArtifactType !== "workflow-formula-expression")
        argument14("Expected a Formula artifact.");
      const document = new NativeJsonDocument(artifact.Content);
      try {
        const formula = document.rootElement;
        if (formula.valueKind !== "Array" || formula.getArrayLength() === 0)
          argument14("Formula artifact must contain a non-empty token array.");
        b.Graph.Core.ValidateFormulaFields(formula, new Set(mapNativeListSequence(core.UpstreamFields(draft, operation4.NodeId), (field) => nativeListObject(field).Id)));
        formulaValue = formula.clone();
      } finally {
        document.dispose();
      }
    } else {
      if (artifact.ArtifactType !== "data-filter-plan")
        argument14("Expected a Filter Plan artifact.");
      const literalOnly = nativeListObject(singleNativeListSequence(draft.Nodes, (node) => nativeListObject(node).NodeId === operation4.NodeId)).Stencil === "filter", currentConditions = core.FindNode(draft.Resource, operation4.NodeId).getProperty("properties").getProperty("conditions");
      [conditionsValue, filtersValue] = b.FilterPlanning.Compile(artifact.Content, currentConditions, operation4.Mode, literalOnly, core.FilterFields(draft, operation4.NodeId));
    }
    let stateChanged = false;
    await accessor.UpdateStateAsync(b.ContextType, (current) => {
      const latest = nativeListObject(current.DataReportState.Draft);
      if (latest.DraftId !== draft.DraftId)
        nativeDataReportDraftStateError("Data Report draft changed while applying a child artifact.");
      const target2 = nativeListObject(singleNativeListSequence(latest.Operations, (item) => nativeListObject(item).TargetKey === operation4.TargetKey)), appliedHash = target2.AppliedContentHash;
      if (appliedHash !== null) {
        if (appliedHash !== hash3)
          argument14("An already applied child artifact cannot be replaced.");
        return current.State;
      }
      const resource = nativeListObject(NativeJsonDomNode.parse(latest.Resource.getRawText(), void 0, {}, p.HashContext)).asObject();
      const properties3 = nativeListObject(nativeListObject(singleNativeListSequence(mapNativeListSequence(nativeListObject(resource.get("childshapes")).asArray(), (node) => nativeListObject(node).asObject()), (node) => nativeListObject(node.get("id")).getValue("System.String") === operation4.NodeId)).get("properties")).asObject();
      if (formulaValue !== null) {
        const field = singleNativeListSequence(mapNativeListSequence(nativeListObject(properties3.get("fields")).asArray(), (field2) => nativeListObject(field2).asObject()), (field2) => nativeListObject(field2.get("id")).getValue("System.String") === operation4.FieldId);
        nativeListObject(field.get("rules")).set("calculated", NativeJsonDomNode.parse(formulaValue.getRawText(), void 0, {}, p.HashContext));
      } else {
        properties3.set("conditions", NativeJsonDomNode.parse(nativeListObject(conditionsValue).getRawText(), void 0, {}, p.HashContext));
        if (filtersValue !== null)
          properties3.set("filters", NativeJsonDomNode.parse(filtersValue.getRawText(), void 0, {}, p.HashContext));
      }
      stateChanged = true;
      const updatedResource = p.SerializeDefaultToElement(resource, { kind: "object", name: "System.Text.Json.Nodes.JsonObject", members: [] });
      return this.WithState(current, () => ({ Draft: p.WithRecord(latest, () => ({ Resource: updatedResource, ResourceHash: core.HashResource(updatedResource), Operations: [...mapNativeListSequence(latest.Operations, (item) => nativeListObject(item).TargetKey === operation4.TargetKey ? p.WithRecord(item, () => ({ AppliedContentHash: hash3 })) : item)] })) }));
    }, cancellationToken);
    return [operation4.TargetKey, stateChanged];
  }
};

// dist/runtime/native-data-report-filter-planning-tool.js
function argument15(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalidData14(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeDataReportFilterPlanningHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  CreateRequest(requirement, mode, current, literalOnly, fields, operationKey = null) {
    const b = this.Bindings;
    return nativeChildAgentRequest({
      AgentType: "FilterPlanningAgent",
      OperationKey: operationKey,
      UserMessage: b.SerializeFilterMessage({ requirement, mode, currentFilter: current, controlType: "datareport", allowFormulaOperands: !literalOnly, fieldMetadata: fields }),
      DisplayTitle: "Plan Data Report filter",
      AdditionalContextFrames: literalOnly ? [] : [b.CreateDataReportFormulaFrame({ Fields: [...mapNativeListSequence(fields, (field) => ({ Id: nativeListObject(field).FieldName, Name: field.DisplayName, ValueType: field.Type }))] })]
    });
  }
  async ExecuteAsync(requirement, fields = null, target2 = null, nodeId = null, mode = null, cancellationToken) {
    const b = this.Bindings, context = b.Factory, core = b.Core, drafts = b.DraftSupport;
    let metadata2, draft = null, operation4 = null;
    try {
      if (nodeId !== null) {
        if (fields !== null || target2 !== null)
          argument15("Pass nodeId and requirement only; fields and target are derived by the Tool.");
        draft = drafts.RequiredDraft(context.AgentContext);
        const currentFilter = singleNativeListSequence(draft.Resource.getProperty("childshapes").enumerateArray(), (node) => node.getProperty("id").getString() === nodeId).getProperty("properties").getProperty("conditions");
        const mutationMode = mode ?? (currentFilter.getArrayLength() === 0 ? "create" : "modify");
        if (mutationMode !== "create" && mutationMode !== "modify" && mutationMode !== "replace" && mutationMode !== "append" && mutationMode !== "delete")
          argument15("mode must be modify, replace, append or delete.");
        operation4 = await drafts.EnsureOperationAsync(context.AgentContext, nodeId, null, "filter", mutationMode, cancellationToken);
        draft = drafts.RequiredDraft(context.AgentContext);
        drafts.Bindings.Core.ValidateRequirementIdentity(operation4, drafts.Bindings.Core.HashRequirement(drafts.Bindings.Core.Primitives.SerializeDefault(requirement, { kind: "json-element" })));
        if (operation4.AppliedContentHash !== null)
          return NativeToolExecutionResult.Ok({ applied: true, alreadyApplied: true, nodeId });
        if (operation4.ChildRunId !== null)
          argument15("This filter has already been delegated; do not create another child for the same target.");
        target2 = nativeListObject(singleNativeListSequence(draft.Nodes, (node) => nativeListObject(node).NodeId === nodeId)).Stencil === "input" ? "datasource" : "data-filter";
        metadata2 = [...nativeListEnumerable(drafts.Bindings.Core.FilterFields(draft, nodeId))];
      } else {
        if (context.AgentContext.GetRequired(b.ContextType).DataReportState.Draft !== null || context.AgentContext.GetRequired(b.ContextType).Requirements.UseDraftWorkflow)
          argument15("Use nodeId for the registered draft; manual field bindings are forbidden.");
        if (target2 !== "datasource" && target2 !== "data-filter")
          argument15("target must be datasource or data-filter.");
        metadata2 = [...mapNativeListSequence(core.ParseFields(fields ?? new NativeJsonElement()), (field) => field.Metadata)];
      }
    } catch (error2) {
      if (!core.Primitives.ExceptionIs(error2, "ArgumentException"))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_filter_fields_invalid", core.Primitives.ExceptionMessage(error2));
    }
    const current = nodeId === null ? core.Primitives.SerializeDefaultObjectToElement([]) : singleNativeListSequence(nativeListObject(draft).Resource.getProperty("childshapes").enumerateArray(), (node) => node.getProperty("id").getString() === nodeId).getProperty("properties").getProperty("conditions").clone();
    const sequence2 = await createNativeChildAgentSequence(context, [this.CreateRequest(requirement, operation4?.Mode ?? "create", current, target2 === "data-filter", metadata2, operation4?.TargetKey ?? null)], cancellationToken);
    if (draft !== null)
      await drafts.BindChildAsync(context.AgentContext, draft.DraftId, nativeListObject(operation4).TargetKey, nativeListObject(core.Primitives.SingleValue(sequence2.Items)).RunId, drafts.Bindings.Core.HashRequirement(drafts.Bindings.Core.Primitives.SerializeDefault(requirement, { kind: "json-element" })), cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeDataReportFilterContinuationState(target2, metadata2, nodeId), b.StorageSerializer);
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, core = b.Core;
    if (context.ChildResults.length !== 1 || !nativeListObject(context.ChildResults[0]).IsSuccessful || context.ChildResults[0].Artifact?.ArtifactType !== "data-filter-plan")
      return NativeToolExecutionResult.Reject("datareport_filter_agent_failed", "FilterPlanningAgent did not produce a validated Data Report filter plan.");
    const artifact = context.ChildResults[0].Artifact, state2 = deserializeNativeJson(context.ContinuationState.getRawText(), nativeDataReportFilterContinuationStateJsonType, nativeFilterJsonOptions);
    if (state2 === null)
      invalidData14("Data Report filter continuation state is invalid.");
    if (state2.NodeId !== null) {
      try {
        const applied = await b.Integrator.ApplyArtifactAsync(context.AgentContext, artifact, state2.NodeId, cancellationToken);
        return NativeToolExecutionResult.Ok({ applied: true, nodeId: state2.NodeId, stateChanged: applied.StateChanged });
      } catch (error2) {
        if (!core.Primitives.ExceptionIs(error2, "ArgumentException") && !core.Primitives.ExceptionIs(error2, "JsonException"))
          throw error2;
        return NativeToolExecutionResult.Reject("datareport_filter_artifact_invalid", core.Primitives.ExceptionMessage(error2));
      }
    }
    const planned = deserializeNativeJson(artifact.Content, nativeFilterPlanArtifactJsonType, nativeFilterJsonOptions);
    if (planned === null)
      invalidData14("FilterPlanningAgent returned an invalid filter plan.");
    if (state2.Target === "data-filter") {
      try {
        validateNativeFilterLiteralPlan(planned);
      } catch (error2) {
        if (!core.Primitives.ExceptionIs(error2, "ArgumentException"))
          throw error2;
        return NativeToolExecutionResult.Reject("datareport_filter_formula_disabled", core.Primitives.ExceptionMessage(error2));
      }
    }
    const conditions = core.Mutation.Apply(core.Primitives.SerializeDefaultObjectToElement([]), planned.Plan, "create", "datareport", planned.Formulas, state2.Fields);
    core.Mutation.ValidateOutput(conditions);
    const fields = [...mapNativeListSequence(state2.Fields, (field) => ({ id: nativeListObject(field).FieldName, name: field.DisplayName, type: field.Type, rules: field.Rules }))];
    if (state2.Target === "datasource")
      return NativeToolExecutionResult.Ok({ conditions, fields, instruction: "Copy conditions verbatim. These bindings use authoritative List fieldNames, not component output IDs; never replace them with generated field IDs." });
    let filters;
    try {
      filters = core.ProjectRuntimeFilters(conditions);
    } catch (error2) {
      if (!core.Primitives.ExceptionIs(error2, "ArgumentException"))
        throw error2;
      return NativeToolExecutionResult.Reject("datareport_runtime_filter_group_unsupported", core.Primitives.ExceptionMessage(error2));
    }
    return NativeToolExecutionResult.Ok({ conditions, filters, fields, instruction: "Copy conditions and filters verbatim. These fields are the exact upstream bindings used by this result; retain their IDs in the graph. Do not regenerate field IDs or re-delegate merely to rename them." });
  }
};
var nativeDataReportFilterPlanningDraftInputSchema = '{"type":"object","additionalProperties":false,"required":["requirement","nodeId"],"properties":{"requirement":{},"nodeId":{"type":"string","minLength":1},"mode":{"type":"string","enum":["modify","replace","append","delete"]}}}';
var nativeDataReportFilterPlanningInputSchema = '{"type":"object","additionalProperties":false,"required":["requirement"],"anyOf":[{"required":["nodeId"]},{"required":["target","fields"]}],"properties":{"nodeId":{"type":"string","minLength":1},"mode":{"type":"string","enum":["modify","replace","append","delete"]},"target":{"type":"string","enum":["datasource","data-filter"]},"requirement":{"description":"Natural-language or structured semantic filter requirement."},"fields":{"description":"Legacy runs only; omit for a registered draft.","type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["id","name","type"],"properties":{"id":{"type":"string","minLength":1},"name":{"type":"string","minLength":1},"type":{"type":"string","minLength":1},"rules":{"type":"object"}}}}}}';
var nativeDataReportFilterPlanningParameters = [
  { Name: "requirement", ClrType: "System.Text.Json.JsonElement", Description: "Complete filter semantics.", Optional: false },
  { Name: "fields", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: "Legacy runs only; omit for a registered draft.", Optional: true, DefaultValue: null },
  { Name: "target", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  { Name: "nodeId", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  { Name: "mode", ClrType: "System.String", Description: "Existing filters default to modify and empty/new filters default to create. Use replace/append/delete only when the approved requirement explicitly calls for that operation.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDataReportFilterPlanningTool = class _NativeDataReportFilterPlanningTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "datareport_plan_filter";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDataReportFilterPlanningTool.ToolName;
  }
  get EventDisplayName() {
    return "Plan Data Report Filter";
  }
  get Description() {
    return "Build and automatically apply conditions for one registered draft component. Data Filter right operands currently support fixed values only; Formula delegation is disabled for them. Pass nodeId and requirement only; the Tool derives the Data Source/List fieldNames or Data Filter/upstream output IDs and types. Never submit fields or copy filter tokens yourself.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeDataReportFilterPlanningInputSchema;
  }
  GetInputSchemaJson(context) {
    const b = this.Operations.GetExecutionBindings(context);
    return !b.Factory.AgentContext.GetRequired(b.ContextType).Requirements.UseDraftWorkflow && b.Factory.AgentContext.GetRequired(b.ContextType).DataReportState.Draft === null ? this.InputSchemaJson : nativeDataReportFilterPlanningDraftInputSchema;
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeDataReportFilterPlanningHandler(this.Operations.GetExecutionBindings(context)), nativeDataReportFilterPlanningParameters);
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateContinuationHandler(context) {
    return this.Operations.BindContinuation(new NativeDataReportFilterPlanningHandler(this.Operations.GetExecutionBindings(context)));
  }
};

// dist/runtime/native-data-report-build-views-tool.js
var nativeDataReportBuildViewsInputSchema = '{"type":"object","additionalProperties":false,"required":["views"],"properties":{"views":{"type":"array","minItems":1,"maxItems":20,"items":{"type":"object","additionalProperties":false,"required":["title","type","isDefault","requirement"],"properties":{"title":{"type":"string","minLength":1},"type":{"type":"integer","enum":[0,100,102,105,998,999]},"isDefault":{"type":"boolean"},"requirement":{"type":"string","minLength":1},"layoutId":{"type":["string","null"]}}}}}}';
var nativeDataReportBuildViewsParameters = [
  { Name: "views", ClrType: "Akmii.AIBuilder.Engine.Context.DataReportViewRequest[]", Description: "Approved requested view changes in plan order. Include complete displayed fields/order, sorting, view filtering and Type-specific settings in requirement. layoutId targets an existing view on update; omit for creation.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeDataReportViewContinuationState = class {
  ChildRunIds;
  constructor(ChildRunIds) {
    this.ChildRunIds = ChildRunIds;
  }
};
var nativeDataReportViewContinuationStateJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportBuildViewsTool.ContinuationState",
  constructorParameters: true,
  members: [{ name: "ChildRunIds", type: { kind: "array", element: { kind: "int64" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }]
};
var messageType = { kind: "object", name: "DataReportBuildViewsTool.DispatchNextAsync", members: [
  { name: "operation", type: { kind: "string" } },
  { name: "requirement", type: { kind: "string" } },
  { name: "title", type: { kind: "string" } },
  { name: "type", type: { kind: "int32" } },
  { name: "layoutId", type: { kind: "string" } },
  { name: "isDefault", type: { kind: "boolean" } }
] };
var NativeDataReportBuildViewsHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  IsCaught(error2) {
    const s = this.Bindings.DefinitionSupport;
    return s.ExceptionIs(error2, "ArgumentException") || s.ExceptionIs(error2, "AIExecutionStateException") || s.ExceptionIs(error2, "JsonException");
  }
  async ExecuteAsync(views, cancellationToken) {
    const b = this.Bindings, context = b.Factory, p = b.Primitives;
    try {
      const state2 = context.AgentContext.GetRequired(b.ContextType).DataReportState, graph = state2.Draft, metadata2 = state2.Metadata;
      if (graph === null || metadata2 === null)
        return NativeToolExecutionResult.Reject("datareport_draft_missing", "Set report metadata and prepare its graph before building views.");
      if (anyNativeListSequence(graph.Operations, (operation4) => nativeListObject(operation4).AppliedContentHash === null))
        return NativeToolExecutionResult.Reject("datareport_draft_incomplete", "Finish every filter/formula operation before building views.");
      const approved = state2.ApprovedViews;
      if (approved !== null && approved.length > 0) {
        if (nativeListObject(views).length !== approved.length || [...p.DistinctOrdinal(mapNativeListSequence(views, (request) => nativeListObject(request).Title))].length !== nativeListObject(views).length || anyNativeListSequence(views, (request) => !anyNativeListSequence(approved, (view) => nativeListObject(view).Title === nativeListObject(request).Title && nativeListObject(view).Type === nativeListObject(request).Type && nativeListObject(view).IsDefault === nativeListObject(request).IsDefault && nativeListObject(view).LayoutId === nativeListObject(request).LayoutId)))
          return NativeToolExecutionResult.Reject("report_view_configuration_mismatch", "Submit exactly the approved view configuration targets, including configured standard/default views.", { views: approved });
        views = [...mapNativeListSequence(views, (request) => b.WithRecord(nativeListObject(request), () => ({ Requirement: completeNativeReportViewChildRequirement(nativeListObject(singleNativeListSequence(approved, (view) => nativeListObject(view).Title === nativeListObject(request).Title))) })))];
      }
      const registered = state2.ViewDraft;
      if (registered !== null) {
        const serializer = b.DefinitionSupport.Primitives;
        if (!elementEquals(serializer.SerializeToElement(views, { kind: "array", element: nativeDataReportViewRequestJsonType, collection: "System.Array" }, "context"), serializer.SerializeToElement(mapNativeListSequence(registered.Operations, (operation4) => nativeListObject(operation4).Request), { kind: "array", element: nativeDataReportViewRequestJsonType, collection: "System.Collections.Generic.IEnumerable`1" }, "context")))
          return NativeToolExecutionResult.Reject("datareport_views_frozen", "Registered view requirements cannot be replaced during this execution.");
        if (registered.Completed)
          return NativeToolExecutionResult.Ok({ configured: true, alreadyApplied: true });
      } else {
        const retained3 = state2.IsEditingExisting ? nativeListObject(state2.Definition).Views : [];
        validateNativeDataReportViewRequests(views, retained3, p);
        if (state2.FinalizedDraftId !== graph.DraftId) {
          const built = await b.SetDefinition.BuildAsync(metadata2, graph.Resource, cancellationToken, true);
          if (built.Status !== NativeToolExecutionStatus.Completed)
            return built;
        }
        const draft = new NativeDataReportViewDraft([...mapNativeListSequence(views, (request) => new NativeDataReportViewOperation(request, context.IdGenerator.NextId()))], retained3);
        await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => current.Bindings.State.WithRecord(current.State, () => ({ ViewDraft: draft, Definition: b.WithRecord(current.DataReportState.Definition, () => ({ Views: [] })) })), cancellationToken);
      }
      return await this.DispatchNextAsync(cancellationToken);
    } catch (error2) {
      if (this.IsCaught(error2))
        return NativeToolExecutionResult.Reject("datareport_views_invalid", b.DefinitionSupport.Primitives.ExceptionMessage(error2));
      throw error2;
    }
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, p = b.Primitives, state2 = p.DeserializeContinuation(context.ContinuationState, p.ContinuationType) ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", "Data Report view continuation state is missing.");
    })();
    if (!p.SequenceEqualInt64(p.OrderInt64(state2.ChildRunIds), p.OrderInt64(mapNativeListSequence(context.ChildResults, (child3) => nativeListObject(nativeListObject(child3).Task).RunId))))
      throw new NativeChildRuntimeError("InvalidDataException", "Data Report view child results do not match the dispatched runs.");
    try {
      for (const child3 of nativeListEnumerable(context.ChildResults)) {
        if (!nativeListObject(child3).IsSuccessful || child3.Artifact === null)
          return NativeToolExecutionResult.Reject("datareport_view_failed", child3.ErrorMessage ?? "A requested Data Report view did not complete.");
        if (child3.Artifact.ArtifactType !== "list-layout-definition" || child3.Artifact.RunId !== nativeListObject(child3.Task).RunId)
          return NativeToolExecutionResult.Reject("datareport_views_invalid", "A view child returned an unexpected artifact or run identity.");
        await b.Integrator.ApplyArtifactAsync(b.Factory.AgentContext, child3.Artifact, nativeListObject(nativeListObject(singleNativeListSequence(nativeListObject(b.Factory.AgentContext.GetRequired(b.ContextType).DataReportState.ViewDraft).Operations, (operation4) => nativeListObject(operation4).ChildRunId === nativeListObject(child3.Task).RunId)).Request).LayoutId, cancellationToken);
      }
      return await this.DispatchNextAsync(cancellationToken);
    } catch (error2) {
      if (this.IsCaught(error2))
        return NativeToolExecutionResult.Reject("datareport_views_invalid", b.DefinitionSupport.Primitives.ExceptionMessage(error2));
      throw error2;
    }
  }
  async DispatchNextAsync(cancellationToken) {
    const b = this.Bindings, context = b.Factory, state2 = context.AgentContext.GetRequired(b.ContextType).DataReportState, draft = nativeListObject(state2.ViewDraft);
    let operation4 = null;
    for (const item of b.Primitives.OrderByDescending(filterSequence(draft.Operations, (item2) => nativeListObject(item2).Result === null), (item2) => nativeListObject(draft.RetainedViews).length === 0 && nativeListObject(nativeListObject(item2).Request).IsDefault)) {
      operation4 = item;
      break;
    }
    if (operation4 === null) {
      await b.ViewSupport.CompleteAsync(cancellationToken);
      return NativeToolExecutionResult.Ok({ configured: true, viewCount: nativeListObject(nativeListObject(context.AgentContext.GetRequired(b.ContextType).DataReportState.Definition).Views).length });
    }
    const index = b.Primitives.IndexOf([...nativeListEnumerable(draft.Operations)], operation4), request = nativeListObject(operation4.Request);
    const sequence2 = await createNativeChildAgentSequence(context, [nativeChildAgentRequest({
      ReservedRunId: operation4.ChildRunId,
      AgentType: "ListLayoutAgent",
      DisplayTitle: request.Title,
      TargetObjectKey: request.LayoutId,
      StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan,
      OperationKey: `datareport-view:${nativeListObject(state2.Draft).DraftId ?? ""}:${request.LayoutId ?? `new:${b.Primitives.FormatInt32CurrentCulture(index)}`}`,
      UserMessage: b.Primitives.SerializeMessage({
        operation: request.LayoutId === null ? "create" : "update",
        requirement: request.Requirement,
        title: request.Title,
        type: request.Type,
        layoutId: request.LayoutId,
        isDefault: request.IsDefault
      }, messageType)
    })], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeDataReportViewContinuationState(sequence2.ChildRunIds), b.StorageSerializer);
  }
};
var NativeDataReportBuildViewsTool = class _NativeDataReportBuildViewsTool extends NativeAIBuilderTool {
  Bindings;
  static ToolName = "datareport_build_views";
  constructor(Bindings) {
    super(createNativeBuilderToolPlatform(Bindings.Base, Bindings.Factory));
    this.Bindings = Bindings;
  }
  get Name() {
    return _NativeDataReportBuildViewsTool.ToolName;
  }
  get EventDisplayName() {
    return "Build Data Report Views";
  }
  get Description() {
    return "Build approved view configuration through ListLayoutAgent after graph operations finish, including sorting, columns, filters, access or type-specific settings on the standard/default view. Backing fields are generated first. Updates preserve untargeted views. Omit only when no view configuration is requested.";
  }
  get AgentContextType() {
    return this.Bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeDataReportBuildViewsInputSchema;
  }
  CreateEventDescription(_call) {
    return null;
  }
  CreateHandler(context) {
    return this.Bindings.BindHandler(new NativeDataReportBuildViewsHandler(this.Bindings.GetExecutionBindings(context)), nativeDataReportBuildViewsParameters);
  }
  CreateContinuationHandler(context) {
    return this.Bindings.BindContinuation(new NativeDataReportBuildViewsHandler(this.Bindings.GetExecutionBindings(context)));
  }
};

// dist/runtime/native-data-report-set-definition-tool.js
var nativeDataReportSetDefinitionParameters = [
  { Name: "name", ClrType: "System.String", Description: "Confirmed Data Report display name.", Optional: false },
  { Name: "description", ClrType: "System.String", Description: "Confirmed user-provided Data Report description.", Optional: false },
  { Name: "schedule", ClrType: "System.Text.Json.JsonElement", Description: "Object containing times, frequency and notify together. Optional schedule.timeZone overrides the refresh timezone with a Windows or IANA ID; omission retains the loaded timezone or defaults to the merchant timezone. schedule.notify.admin is Boolean; schedule.notify.others contains resolved user ID strings. Never pass notify as a top-level argument.", Optional: false },
  { Name: "resource", ClrType: "System.Text.Json.JsonElement", Description: "Complete Data Report Resource graph object.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var emptyType = { kind: "object", name: "System.Object", members: [] };
var urlType = { kind: "object", name: "DataReportSetDefinitionTool.DefaultViewUrl", members: [{ name: "Url", type: { kind: "string" } }] };
var NativeDataReportSetDefinitionHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  TryCreateSchedule(schedule2, runContext, preservedTimeZone = null) {
    return this.Bindings.DefinitionSupport.TryCreateSchedule(schedule2, runContext, preservedTimeZone);
  }
  BuildAsync(metadata2, resource, cancellationToken, prepareViews = false) {
    const name = nativeListObject(metadata2).Name, description2 = metadata2.Description;
    const schedule2 = this.Bindings.DefinitionSupport.Primitives.SerializeToElement({
      refresh: nativeListObject(nativeListObject(metadata2).Schedules).Refresh,
      timeZone: nativeListObject(metadata2.Schedules).TimeZone,
      times: nativeListObject(metadata2.Schedules).Times,
      frequency: { type: nativeListObject(nativeListObject(metadata2.Schedules).Frequency).Type, value: nativeListObject(nativeListObject(metadata2.Schedules).Frequency).Value },
      notify: { admin: nativeListObject(nativeListObject(metadata2.Schedules).Notify).Admin, others: nativeListObject(nativeListObject(metadata2.Schedules).Notify).Others }
    }, nativeDataReportScheduleInputProjectionJsonType, "default");
    return this.ExecuteCoreAsync(name, description2, schedule2, resource, true, cancellationToken, prepareViews);
  }
  ExecuteAsync(name, description2, schedule2, resource, cancellationToken) {
    return this.ExecuteCoreAsync(name, description2, schedule2, resource, false, cancellationToken);
  }
  async ExecuteCoreAsync(name, description2, schedule2, resource, fromDraft, cancellationToken, prepareViews = false) {
    const b = this.Bindings, context = b.Factory, support = b.DefinitionSupport, p = support.Primitives;
    const agent2 = context.AgentContext.GetRequired(b.ContextType);
    if (agent2.Requirements.UseDraftWorkflow && !fromDraft)
      return NativeToolExecutionResult.Reject("datareport_finalize_required", "New tasks must prepare a graph draft and use datareport_finalize without resubmitting the complete payload.");
    const draft = agent2.DataReportState.Draft;
    if (draft !== null) {
      if (!fromDraft)
        return NativeToolExecutionResult.Reject("datareport_finalize_required", "Use datareport_finalize with no arguments to build the stored draft.");
      if (!elementEquals(resource, draft.Resource))
        return NativeToolExecutionResult.Reject("datareport_draft_frozen", "The graph is already registered. Finalize the stored draft; do not resubmit or rewrite Resource.");
      if (anyNativeListSequence(draft.Operations, (operation5) => nativeListObject(operation5).AppliedContentHash === null))
        return NativeToolExecutionResult.Reject("datareport_draft_incomplete", "Complete all registered filter/formula operations before finalizing.");
    }
    const existing = agent2.DataReportState.Definition;
    if (existing !== null && !agent2.DataReportState.IsEditingExisting)
      return NativeToolExecutionResult.Reject("datareport_definition_already_set", "The Data Report definition has already been set for this task.");
    const operation4 = agent2.Requirements.Operation;
    if (operation4 !== null && operation4 !== "create" && operation4 !== "update")
      return NativeToolExecutionResult.Reject("invalid_datareport_operation", "DataReportAgent operation must be create or update.");
    if (agent2.Requirements.Operation === "update" && (existing === null || !agent2.DataReportState.IsEditingExisting))
      return NativeToolExecutionResult.Reject("datareport_load_required", "Call datareport_load with the trusted reportId before updating a Data Report.");
    if (agent2.Requirements.Operation === "create" && existing !== null)
      return NativeToolExecutionResult.Reject("datareport_id_forbidden_on_create", "A create operation cannot reuse an existing Data Report definition.");
    if (resource.valueKind !== "Object")
      return NativeToolExecutionResult.Reject("datareport_resource_invalid", "Data Report Resource must be an object, not a serialized JSON string.");
    const configured = support.TryCreateSchedule(schedule2, context.RunContext, fromDraft ? (() => {
      const metadata2 = agent2.DataReportState.Metadata;
      return metadata2 === null ? null : nativeListObject(metadata2.Schedules).TimeZone;
    })() : existing === null ? null : nativeListObject(nativeListObject(existing.DataReport).Schedules).TimeZone);
    if (!configured.Success)
      return NativeToolExecutionResult.Reject("datareport_schedule_invalid", configured.Error);
    let outputFields, layout;
    try {
      layout = b.GraphLayout.Apply(resource, existing === null ? null : nativeListObject(existing.DataReport).Resource);
      if (fromDraft)
        b.Graph.Core.ValidateSourceSuccessors(layout.Resource);
      const registered = agent2.DataReportState.Draft;
      outputFields = await b.Graph.ValidateAndResolveOutputAsync(layout.Resource, context.ResourceCatalog, cancellationToken, registered !== null ? b.DraftSupport.SourceConditionFields(registered) : null);
      b.FilterPlanning.ValidateAuthoredOperands(layout.Resource, existing === null ? null : nativeListObject(existing.DataReport).Resource);
    } catch (error2) {
      if (support.ExceptionIs(error2, "ArgumentException") || support.ExceptionIs(error2, "InvalidOperationException") || support.ExceptionIs(error2, "JsonException") || support.ExceptionIs(error2, "JsonSchemaException"))
        return NativeToolExecutionResult.Reject("datareport_resource_invalid", p.ExceptionMessage(error2));
      throw error2;
    }
    const reportId = existing === null ? context.IdGenerator.NextStringId() : nativeListObject(existing.ListInfo).ListId ?? context.IdGenerator.NextStringId();
    const fields = support.CreateFields(outputFields, existing === null ? null : existing.Fields);
    try {
      support.Backing.Validate(fields, outputFields, existing === null);
      await b.Fields.ValidateFieldsAsync(fields, 64, context.ResourceCatalog, cancellationToken);
    } catch (error2) {
      if (support.ExceptionIs(error2, "ArgumentException") || support.ExceptionIs(error2, "InvalidOperationException") || support.ExceptionIs(error2, "JsonException"))
        return NativeToolExecutionResult.Reject("datareport_definition_invalid", "The generated backing fields are invalid: " + p.ExceptionMessage(error2));
      throw error2;
    }
    const views = (existing === null ? null : existing.Views) ?? [{
      AdditionalProperties: /* @__PURE__ */ new Map(),
      LayoutId: context.IdGenerator.NextStringId(),
      Type: 0,
      Title: "All Items",
      LayoutView: p.SerializeToElement({}, emptyType, "default"),
      Ext1: p.SerializeToElement({ Url: "all-items" }, urlType, "default"),
      IsDefault: true,
      IsItemPerm: false,
      Read: p.SerializeToElement([], { kind: "array", element: emptyType, collection: "System.Array" }, "default"),
      Ext2: null,
      Ext3: null
    }];
    try {
      if (!prepareViews)
        for (const view of nativeListEnumerable(views))
          validateCompleteNativeFormReportViewFields(nativeListObject(view), fields);
    } catch (error2) {
      if (support.ExceptionIs(error2, "AIExecutionStateException"))
        return NativeToolExecutionResult.Reject("datareport_definition_invalid", "A Data Report view has an invalid backing List field binding: " + p.ExceptionMessage(error2));
      throw error2;
    }
    let definition = {
      ListInfo: createCompleteNativeReportListInfo(reportId, name, description2, 64, true, existing === null ? null : existing.ListInfo),
      Fields: fields,
      Views: views,
      DataReport: {
        Id: reportId,
        Name: trimBuilderWhitespace(nativeListObject(name)),
        Description: trimBuilderWhitespace(nativeListObject(description2)),
        Status: 1,
        Attr: { IsExport: true },
        Schedules: configured.Schedules,
        ScheduleTimes: configured.ScheduleTimes,
        Resource: layout.Resource.getRawText()
      }
    };
    if (agent2.Requirements.IsDesignerDraft && existing !== null)
      definition = b.WithRecord(definition, () => ({
        ListInfo: existing.ListInfo,
        DataReport: b.WithRecord(existing.DataReport, () => ({ Resource: nativeListObject(definition.DataReport).Resource }))
      }));
    const serialized = p.SerializeToElement(definition, nativeDataReportDefinitionJsonType, "context");
    if (agent2.Requirements.IsDesignerDraft && existing !== null)
      b.DesignerBaseline.ValidatePreservedMetadata(p.SerializeToElement(existing, nativeDataReportDefinitionJsonType, "context"), serialized, nativeListObject(existing.DataReport).Id);
    const validation2 = support.Schemas.Evaluate(support.Schemas.FromText(context.ResourceSnapshot.ResultSchemaJson), serialized, "List");
    if (!support.Schemas.IsValid(validation2))
      return NativeToolExecutionResult.Reject("datareport_definition_invalid", "The generated Data Report result does not match the authoritative Schema.", { issues: support.FormatIssues(validation2) });
    await context.AgentContext.UpdateStateAsync(b.ContextType, (current) => current.Bindings.State.WithRecord(current.State, () => ({ Definition: definition, FinalizedDraftId: current.DataReportState.Draft?.DraftId ?? null })), cancellationToken);
    return NativeToolExecutionResult.Ok({ configured: true, reportId, outputFieldCount: nativeListObject(outputFields).length, layoutPreserved: layout.PreservedExistingPositions });
  }
};
var NativeDataReportSetDefinitionTool = class _NativeDataReportSetDefinitionTool extends NativeAIBuilderTool {
  Bindings;
  static ToolName = "datareport_set_definition";
  static TryCreateSchedule(support, schedule2, runContext, preservedTimeZone = null) {
    return support.TryCreateSchedule(schedule2, runContext, preservedTimeZone);
  }
  static BuildAsync(bindings, metadata2, resource, cancellationToken, prepareViews = false) {
    return new NativeDataReportSetDefinitionHandler(bindings).BuildAsync(metadata2, resource, cancellationToken, prepareViews);
  }
  constructor(Bindings) {
    super(createNativeBuilderToolPlatform(Bindings.Base, Bindings.Factory));
    this.Bindings = Bindings;
  }
  get Name() {
    return _NativeDataReportSetDefinitionTool.ToolName;
  }
  get EventDisplayName() {
    return "Build Data Report";
  }
  get Description() {
    return "Legacy complete-definition submission for existing runs only. New tasks must use datareport_set_metadata, datareport_prepare_graph, component delegations, and datareport_finalize instead.";
  }
  get AgentContextType() {
    return this.Bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeDataReportSetDefinitionInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["name"]);
  }
  CreateHandler(context) {
    return this.Bindings.BindHandler(new NativeDataReportSetDefinitionHandler(this.Bindings.GetExecutionBindings(context)), nativeDataReportSetDefinitionParameters);
  }
};

// dist/runtime/native-list-initialize-tool.js
var blank9 = (value) => value === null || isBuilderWhitespace(value);
var invalid54 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeListInitializeHandlerRuntime = class {
  AgentContext;
  FactoryContext;
  DataLists;
  Validator;
  Primitives;
  Fields;
  constructor(AgentContext, idGenerator, catalog, FactoryContext, DataLists, Validator, Primitives) {
    this.AgentContext = AgentContext;
    this.FactoryContext = FactoryContext;
    this.DataLists = DataLists;
    this.Validator = Validator;
    this.Primitives = Primitives;
    this.Fields = new NativeListInitializeFields({
      ResourceCatalog: catalog,
      IdGenerator: idGenerator,
      Primitives: Primitives.FieldRules,
      Numbers: Primitives.Numbers,
      HashContext: Primitives.HashContext,
      SerializeContextNodeToElement: (node) => Primitives.SerializeContextNodeToElement(node),
      ...DataLists?.GetDataListMetadataAsync === void 0 ? {} : { DataLists: { GetDataListMetadataAsync: DataLists.GetDataListMetadataAsync.bind(DataLists) } },
      RunContext: FactoryContext.RunContext,
      ...FactoryContext.DateContext === void 0 ? {} : { DateContext: FactoryContext.DateContext },
      ...FactoryContext.UtcNow === void 0 ? {} : { UtcNow: () => FactoryContext.UtcNow() }
    });
  }
  async ExecuteAsync(title = null, titleFieldDisplayName = null, titleFieldPlaceholder = null, description2 = null, type3 = null, fields = null, defaultFormTitle = null, titleFieldRequired = null, cancellationToken) {
    const p = this.Primitives, agentContext = this.AgentContext, factory = this.FactoryContext;
    const context = nativeListObject(agentContext).GetRequired(p.ContextType);
    if (p.EqualsOrdinalIgnoreCase(nativeListObject(context.Requirements).Operation, "update"))
      return NativeToolExecutionResult.Reject("list_initialize_forbidden_on_update", "This is an existing-list update. Its authoritative definition is already supplied in Context; list_initialize is only for new lists.");
    if (nativeListObject(context.State).ListDefinition !== null)
      return NativeToolExecutionResult.Reject("datalist_already_initialized", "The current Data List is already initialized from trusted context. Do not call list_initialize again; configure the requested layout or metadata instead.");
    if (nativeListObject(context.State).InitializeAttempted)
      return NativeToolExecutionResult.Reject("datalist_initialize_already_attempted", "list_initialize is limited to one invocation per execution, including a rejected invocation. Do not retry it; continue only with the existing initialized definition or end this execution for a corrected retry.");
    const selected2 = p.LastOrDefault(nativeListObject(context.Requirements.ContextScope).Frames, (frame3) => nativeListObject(frame3).Kind === NativeDesignPlanExecutionFrame.Kind);
    const frame2 = selected2 === null ? null : p.GetFrameData(selected2, p.ExecutionFrameType);
    if (frame2 !== null) {
      try {
        const tree = factory.DesignPlans === null ? invalid54("The approved Data List plan store is unavailable.") : await nativeListObject(factory.DesignPlans).GetAsync(nativeListObject(factory.Task).TenantId, nativeListObject(frame2.PlanRef).RevisionId, cancellationToken) ?? invalid54("The approved Data List plan is unavailable.");
        if (nativeListObject(tree.Revision).ChatId !== nativeListObject(factory.Task).ChatId)
          invalid54("The approved Data List plan scope differs.");
        const root = this.Validator.Resolve(tree, frame2.PlanRef);
        if (root.Kind !== "datalist-plan" || root.ParentNodeId !== null && !NativeAppPlanCompletion.IsAppChild(tree, root))
          invalid54("A Data List root plan is required.");
      } catch (error2) {
        if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "InvalidDataException" || p.ExceptionIs(error2, "InvalidDataException"))
          return NativeToolExecutionResult.Reject("approved_default_form_invalid", error2 instanceof NativeChildRuntimeError ? error2.nativeMessage : p.ExceptionMessage(error2));
        throw error2;
      }
    }
    await agentContext.UpdateStateAsync(p.ContextType, (current) => p.WithRecord(current.State, () => ({ InitializeAttempted: true })), cancellationToken);
    const requirements2 = context.Requirements;
    const resolvedTitle = requiredNativeInitialText(title ?? requirements2.Title, "title"), resolvedDefaultFormTitle = defaultFormTitle === null ? resolvedTitle : requiredNativeInitialText(defaultFormTitle, "defaultFormTitle");
    const resolvedTitleFieldDisplayName = blank9(titleFieldDisplayName) ? "Title" : requiredNativeInitialText(titleFieldDisplayName, "titleFieldDisplayName");
    let resolvedTitleFieldPlaceholder = blank9(titleFieldPlaceholder) ? null : requiredNativeInitialText(titleFieldPlaceholder, "titleFieldPlaceholder");
    if (resolvedTitleFieldPlaceholder === null && resolvedTitleFieldDisplayName !== "Title")
      resolvedTitleFieldPlaceholder = createNativeInitialTitleFieldPlaceholder(resolvedTitleFieldDisplayName);
    const resolvedDescription = description2 ?? requirements2.Description ?? "";
    if (requirements2.Type !== null && type3 !== null && requirements2.Type !== type3)
      return NativeToolExecutionResult.Reject("datalist_type_mismatch", "List type must match the trusted planning domain.");
    const resolvedType = requirements2.Type ?? type3 ?? 1;
    validateNativeInitialListType(resolvedType);
    if (resolvedType !== 1 && resolvedType !== 16 && titleFieldRequired !== null)
      return NativeToolExecutionResult.Reject("title_field_required_unsupported", "titleFieldRequired applies only to Data Lists and Document Libraries (Types 1 and 16).");
    if (this.DataLists !== null && await this.DataLists.CheckDataListTitleAsync(resolvedTitle, cancellationToken))
      return NativeToolExecutionResult.Reject("datalist_title_already_exists", `Data List title '${resolvedTitle}' already exists.`, { title: resolvedTitle });
    const generatedListId = this.Fields.NextId(), defaultFormId = this.Fields.NextId(), initialFields = parseNativeInitialListFields(fields);
    if (anyNativeListSequence(initialFields, (field) => nativeListObject(field).Type === "lookup" && (() => {
      const rules = field.Configuration.tryGetProperty("rules");
      return rules !== void 0 && rules.tryGetProperty("listfilter") !== void 0;
    })()))
      throw new NativeChildRuntimeError("ArgumentException", "fields[].rules.listfilter is not supported by list_initialize; initialize the list, then configure the lookup filter through data_filter_configure. (Parameter 'fields')", null, "fields");
    const defaultFields = await this.Fields.CreateDefaultFieldsAsync(resolvedType, resolvedType === 16 && blank9(titleFieldDisplayName) ? null : resolvedTitleFieldDisplayName, resolvedTitleFieldPlaceholder, titleFieldRequired, cancellationToken);
    let businessFields;
    try {
      businessFields = await this.Fields.CreateInitialFieldsAsync(initialFields, defaultFields, cancellationToken);
    } catch (error2) {
      if (!(error2 instanceof NativeDataListFieldRulesValidationError) && !p.ExceptionIs(error2, "DataListFieldRulesValidationException"))
        throw error2;
      const initialized = this.Definition(generatedListId, resolvedTitle, resolvedDescription, resolvedType, defaultFormId, defaultFields);
      await agentContext.UpdateStateAsync(p.ContextType, (current) => p.WithRecord(current.State, () => ({
        ListDefinition: initialized,
        PendingForms: (() => {
          const pending = p.CopyPendingFormsOrdinal(nativeListObject(current.State).PendingForms);
          p.SetPendingForm(pending, defaultFormId, resolvedDefaultFormTitle);
          return pending;
        })()
      })), cancellationToken);
      return NativeToolExecutionResult.Reject("datalist_field_rules_invalid", error2 instanceof NativeChildRuntimeError ? error2.nativeMessage : p.ExceptionMessage(error2), {
        initialized: true,
        defaultFormId,
        repairTool: "list_field_configure",
        retryInstruction: "The List is initialized. Correct the reported field contract and call list_field_configure with the complete intended business-field batch; do not call list_initialize again.",
        fieldError: error2 instanceof NativeDataListFieldRulesValidationError ? error2.ToDetails() : p.FieldRuleDetails(error2)
      });
    }
    const allFields = [...concatNativeListSequence(defaultFields, businessFields)];
    const definition = this.Definition(generatedListId, resolvedTitle, resolvedDescription, resolvedType, defaultFormId, allFields);
    validateNativeDataListInfo(definition.ListInfo);
    validateNativeDataListFormReferences(definition.ListInfo, definition.Forms);
    await agentContext.UpdateStateAsync(p.ContextType, (current) => p.WithRecord(current.State, () => ({
      ListDefinition: definition,
      PendingForms: (() => {
        const pending = p.CopyPendingFormsOrdinal(nativeListObject(current.State).PendingForms);
        p.SetPendingForm(pending, defaultFormId, resolvedDefaultFormTitle);
        return pending;
      })()
    })), cancellationToken);
    const formulaFields = [...mapNativeListSequence(filterSequence(initialFields, (field) => nativeListObject(field).FormulaTask !== null), (field) => ({
      Field: singleNativeListSequence(businessFields, (item) => nativeListObject(item).DisplayName === field.DisplayName),
      FormulaTask: field.FormulaTask,
      RulePath: field.Type === "calculated-column" ? "calculated" : field.FormulaRulePath
    }))];
    const formulaRequests = formulaFields.map((field) => nativeChildAgentRequest({
      AgentType: "WorkflowFormulaAgent",
      DisplayTitle: `Configure ${field.Field.DisplayName ?? ""} formula`,
      TargetObjectKey: field.Field.FieldId,
      ResumeData: { value: { fieldId: field.Field.FieldId, rulePath: field.RulePath }, type: nativeListInitializeFormulaResumeJsonType },
      UserMessage: `Configure the expression-editor formula for Data List field '${field.Field.DisplayName ?? ""}'. ` + field.FormulaTask + " Use the inherited Data List field Context as the authoritative source for every list-field reference. The available fields are: " + describeNativeInitialFormulaFields(definition.Fields) + ". For a list-field expression, preserve the matched field's exact FieldName as prop, InternalName as id, Type as valueType, and 'List Fields:' plus DisplayName as name. Do not request FieldID or substitute an InternalName for FieldName.  For an autonumber field, configure only the requested dynamic prefix or suffix. Never generate a sequence, record counter, or incrementing number: use the field's native Rules.startNum and Rules.minDigits for numbering. Return one non-empty formula token array.",
      AdditionalContextFrames: [createNativeListFrame(definition), createNativeContextFrame("datalist.field", field.Field.FieldId, nativeListFieldContextFrameValue({ Intent: p.SerializeDefaultToElement({ fieldId: field.Field.FieldId }, nativeListInitializeFormulaIntentJsonType), TargetField: field.Field }))]
    }));
    if (formulaRequests.length === 0)
      return NativeToolExecutionResult.Ok({ initialized: true, fieldCount: allFields.length, defaultFormId, defaultFormTitle: resolvedDefaultFormTitle, defaultFormPending: true });
    const childSequence = await createNativeChildAgentSequence(factory, formulaRequests, cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(childSequence, new NativeListInitializeContinuationState(), p.ContinuationSerializer);
  }
  /** One ordered construction body for the two identical Source initialization records; all DTO defaults remain complete. */
  Definition(id3, title, description2, type3, formId, fields) {
    return createNativeDataListDefinition({
      AdditionalProperties: /* @__PURE__ */ new Map(),
      IsBreakInherit: null,
      ListId: id3,
      Title: title,
      Description: description2,
      Status: 1,
      Flags: 1,
      Type: type3,
      LayoutView: createNativeInitialDefaultLayoutView(formId),
      IsVerRecord: false,
      HasComment: false,
      IsItemPerm: true
    }, { Fields: fields, Forms: [], Layouts: [] });
  }
};
var NativeListInitializeTool = class _NativeListInitializeTool extends NativeAIBuilderTool {
  Bindings;
  static ToolName = "list_initialize";
  policy;
  constructor(Bindings) {
    super(Bindings.Platform);
    this.Bindings = Bindings;
    this.policy = this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false, true));
  }
  get Name() {
    return _NativeListInitializeTool.ToolName;
  }
  get EventDisplayName() {
    return "Initialize Data List";
  }
  get Description() {
    return nativeListInitializeDescription;
  }
  get AgentContextType() {
    return this.Bindings.GetContextType();
  }
  get Policy() {
    return this.policy;
  }
  get InputSchemaJson() {
    return nativeListInitializeInputSchemaJson;
  }
  CreateEventDescription(_call) {
    return null;
  }
  CreateHandler(value) {
    const context = this.Bindings.FactoryContext(value);
    const handler = new NativeListInitializeHandlerRuntime(context.AgentContext, context.IdGenerator, context.ResourceCatalog, context, nativeListObject(context.HostServices).DataLists, this.Bindings.Validator, this.Bindings.Primitives);
    return this.Bindings.BindHandler((...args) => handler.ExecuteAsync(...args), nativeListInitializeParameters);
  }
  CreateContinuationHandler(value) {
    const context = this.Bindings.FactoryContext(value), p = this.Bindings.Primitives;
    return this.Bindings.MaterializeContinuation(new NativeListInitializeContinuation({
      AgentContext: context.AgentContext,
      ContextType: p.ContextType,
      HashContext: p.HashContext,
      SerializeContextNodeToElement: (node) => p.SerializeContextNodeToElement(node)
    }, {
      GetChildResults: (resume) => resume.ChildResults,
      IsSuccessful: (child3) => child3.IsSuccessful,
      GetArtifact: (child3) => child3.Artifact,
      GetErrorMessage: (child3) => child3.ErrorMessage,
      GetErrorCode: (child3) => child3.ErrorCode,
      GetTask: (child3) => child3.Task,
      GetResumeDataElement: (child3) => child3.ResumeData
    }));
  }
};

// dist/runtime/native-control-query-formula-support.js
function argument16(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeControlQueryFormulaSupport = class {
  Core;
  BuildSupport;
  Primitives;
  constructor(Core, BuildSupport, Primitives) {
    this.Core = Core;
    this.BuildSupport = BuildSupport;
    this.Primitives = Primitives;
  }
  ValidateSorting(context, control, expression) {
    const id3 = this.Core.ValidateSortingReference(control, expression), scope2 = this.Primitives.ScopedRequirements(nativeListObject(nativeListObject(nativeListObject(context).AgentContext).Current).RequirementsObject)?.ContextScope ?? null;
    const dashboard = scope2 === null ? null : this.Primitives.LastOrDefaultFrame(scope2.Frames, (frame2) => nativeListObject(frame2).Kind === NativeDashboardAgentContext.FrameKind);
    const bindings = dashboard === null ? null : readNativeFormulaDashboardFrame(dashboard)?.SortingBindings ?? null;
    const producerFrame = scope2 === null ? null : this.Primitives.LastOrDefaultFrame(scope2.Frames, (frame2) => nativeListObject(frame2).Kind === nativeControlSortingBindingFrameKind);
    const producer = producerFrame === null ? null : nativeContextFrameData(producerFrame, nativeControlSortingProducerContextJsonType);
    this.Core.ValidateSortingConfirmation(id3, producer, bindings);
  }
  CreateSortingBindingsFrame(form) {
    return this.BuildSupport.CreateSortingBindingsFrame(form);
  }
  async BuildFullTextAsync(context, control, fields, expression, ct) {
    const controlType = nativeListObject(control).get("type")?.toString();
    if (controlType !== "data-list" && controlType !== "collection")
      argument16("Only data-list and collection support fulltext.");
    const listId = this.Core.RequireSource(control), list = nativeListObject(nativeListObject(nativeListObject(control.get("attrs")).get("data")).get("list"));
    let sourceType = tryParseNativeCurrentCultureInt32(list.get("Type")?.toString() ?? null, this.BuildSupport.Bindings.CurrentCulture), sourceFields = null;
    const lists = nativeListObject(nativeListObject(context).HostServices).DataLists;
    if (lists !== null)
      try {
        const metadata2 = await lists.GetDataListMetadataAsync(listId, ct);
        if (metadata2 !== null) {
          if (metadata2.ListId !== listId)
            argument16("Full-text source metadata belongs to another list.");
          sourceType = metadata2.Type;
          sourceFields = [...mapNativeListSequence(nativeListEnumerable(metadata2.Fields), (field) => nativeListObject(field).FieldName)];
        }
      } catch (error2) {
        if (!this.Primitives.IsNotSupportedException(error2))
          throw error2;
      }
    const current = nativeListObject(context.AgentContext).Current;
    const intent = current instanceof NativeWorkflowControlAgentContext ? nativeListObject(current.Requirements).ControlIntent : current instanceof NativeWorkflowCollectionControlAgentContext ? nativeListObject(current.Requirements).ControlIntent : new NativeJsonElement();
    if (sourceFields === null && intent.valueKind === "Object") {
      const dataContext = intent.tryGetProperty("dataContext");
      if (dataContext !== void 0) {
        const sourceData = this.Core.ReadQuerySource(dataContext);
        if ((sourceData?.ListID ?? null) === listId) {
          sourceFields = sourceData.Fields === null ? null : [...mapNativeListSequence(nativeListEnumerable(sourceData.Fields), (field) => nativeListObject(field).FieldName)];
          sourceType = sourceData.Type ?? sourceType;
        }
      }
    }
    return this.Core.BuildFullText(fields, expression, sourceType, sourceFields);
  }
};

// dist/runtime/native-kanban-formula-tools.js
function argument17(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeKanbanFormulaToolHandlers = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  async ApplyFormula(controlId, path2, formulaArtifactRunId, cancellationToken) {
    const b = this.Context, current = b.AgentContext.GetRequired(b.ContextType), root = b.Kanban.Root(current), target2 = b.Kanban.Find(root, controlId);
    let properties3 = await b.Support.LoadControlConfigurationsAsync(nativeListObject(target2.get("type")).getValue(nativeJsonDomTypes.string), cancellationToken), property = null;
    for (const encoded of nativeListObject(path2).split("/").slice(1)) {
      const key2 = encoded.replace(/~1/g, "/").replace(/~0/g, "~"), candidate3 = properties3.get(key2);
      property = candidate3 instanceof NativeJsonDomObject ? candidate3 : argument17("Unknown Formula property path.");
      const nested = property.get("properties");
      properties3 = nested instanceof NativeJsonDomObject ? nested : new NativeJsonDomObject(void 0, void 0, b.HashContext);
    }
    if (property?.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) !== true || property.get("valueType")?.getValue(nativeJsonDomTypes.string) !== "array")
      argument17("Path must be a Schema-marked isFormula array.");
    const pending = b.ClonePendingFormulaArtifacts(nativeListObject(current.State).PendingFormulaArtifacts), removed = b.RemovePendingFormulaArtifact(pending, formulaArtifactRunId);
    if (!removed.Removed)
      argument17("Formula artifact must be pending and can only be consumed once.");
    if (path2 === "/attrs/data/sortingfilter")
      b.Query.ValidateSorting(b, target2, nativeListObject(NativeJsonDomNode.parse(nativeListObject(removed.Value).Expression.getRawText(), void 0, {}, b.HashContext)).asArray());
    NativeFormJsonPointer.SetElement(target2, path2, nativeListObject(removed.Value).Expression, b.HashContext);
    const issues = [];
    await new NativeWorkflowFormDefinitionValidator(b.ResourceCatalog, b.FormValidatorBindings).ValidateControlAsync(target2, nativeListObject(target2.get("type")).getValue(nativeJsonDomTypes.string), "$", issues, cancellationToken);
    if (issues.length > 0)
      return NativeToolExecutionResult.Reject("kanban_formula_invalid", "Formula property does not match Schema.", { issues });
    await b.AgentContext.UpdateStateAsync(b.ContextType, (value) => b.WithKanbanState(value.State, () => ({
      Definition: b.SerializeDefaultNodeToElement(root),
      PendingFormulaArtifacts: pending
    })), cancellationToken);
    return new NativeToolExecutionResult({ applied: true, controlId, path: path2 });
  }
  async SetNewItemDefault(field, value = null, formulaArtifactRunId = null, cancellationToken) {
    if (value === null === (formulaArtifactRunId === null))
      argument17("Provide exactly one literal value or formulaArtifactRunId.");
    const b = this.Context, current = b.AgentContext.GetRequired(b.ContextType), metadata2 = b.Kanban.FieldContext(current, field), root = b.Kanban.Root(current);
    const pending = b.ClonePendingFormulaArtifacts(nativeListObject(current.State).PendingFormulaArtifacts);
    let expression;
    if (formulaArtifactRunId !== null) {
      const removed = b.RemovePendingFormulaArtifact(pending, formulaArtifactRunId);
      if (!removed.Removed)
        argument17("Formula artifact is not pending.");
      expression = nativeListObject(NativeJsonDomNode.parse(nativeListObject(removed.Value).Expression.getRawText(), void 0, {}, b.HashContext)).asArray();
    } else {
      const kind2 = nativeListObject(value).valueKind, type3 = kind2 === "String" ? "str" : kind2 === "Number" ? "num" : kind2 === "True" || kind2 === "False" ? "bool" : argument17("Default must be a string, number or boolean.");
      if (["percent", "currency", "input_number"].includes(metadata2.Type) && type3 !== "num")
        argument17("Numeric field requires a numeric default.");
      const token = new NativeJsonDomObject(void 0, void 0, b.HashContext);
      token.set("type", NativeJsonDomValue.create(type3, nativeJsonDomTypes.string));
      token.set("value", NativeJsonDomNode.parse(nativeListObject(value).getRawText(), void 0, {}, b.HashContext));
      expression = new NativeJsonDomArray([token]);
    }
    const newItem = b.Kanban.Obj(b.Kanban.Obj(root, "attrs"), "newItem"), previous = newItem.get("defaultvalue"), defaults = previous instanceof NativeJsonDomArray ? previous : new NativeJsonDomArray();
    let entry = b.SingleOrDefault(filterSequence(defaults, (item) => item instanceof NativeJsonDomObject), (item) => item.get("Name")?.getValue(nativeJsonDomTypes.string) === field);
    if (entry === null) {
      entry = new NativeJsonDomObject(void 0, void 0, b.HashContext);
      entry.set("Name", NativeJsonDomValue.create(field, nativeJsonDomTypes.string));
      defaults.add(entry);
    }
    entry.set("Value", expression);
    if (defaults.parent === null)
      newItem.set("defaultvalue", defaults);
    await b.AgentContext.UpdateStateAsync(b.ContextType, (current2) => b.WithKanbanState(current2.State, () => ({
      Definition: b.SerializeDefaultNodeToElement(root),
      PendingFormulaArtifacts: pending
    })), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, field });
  }
};
var nativeKanbanApplyFormulaParameters = [
  { Name: "controlId", ClrType: "System.String", Description: null, Optional: false },
  { Name: "path", ClrType: "System.String", Description: null, Optional: false },
  { Name: "formulaArtifactRunId", ClrType: "System.String", Description: null, Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeKanbanApplyFormulaTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "kanban_apply_formula";
  }
  get EventDisplayName() {
    return "Apply Kanban Formula";
  }
  get Description() {
    return "Apply a pending Formula artifact to a documented isFormula array property of the Kanban root or a card/footer child. Display rules and data filters use dedicated tools. Never pass expression tokens.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["controlId"]);
  }
  CreateHandler(context) {
    const handler = new NativeKanbanFormulaToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.ApplyFormula(...args);
    return this.bindings.BindHandler("ApplyFormula", execute2, nativeKanbanApplyFormulaParameters);
  }
};
var nativeKanbanSetNewItemDefaultParameters = [
  { Name: "field", ClrType: "System.String", Description: null, Optional: false },
  { Name: "value", ClrType: "System.Nullable`1[System.Text.Json.JsonElement]", Description: null, Optional: true, DefaultValue: null },
  { Name: "formulaArtifactRunId", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeKanbanSetNewItemDefaultTool = class extends NativeAIBuilderTool {
  bindings;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return "kanban_set_new_item_default";
  }
  get EventDisplayName() {
    return "Set Kanban New Item Default";
  }
  get Description() {
    return "Upsert one trusted field default for newly created records. Supply exactly one literal value (string/number/bool) or a pending formulaArtifactRunId. Preserves other defaults.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["field"]);
  }
  CreateHandler(context) {
    const handler = new NativeKanbanFormulaToolHandlers(this.bindings.GetExecutionBindings(context));
    const execute2 = (...args) => handler.SetNewItemDefault(...args);
    return this.bindings.BindHandler("SetNewItemDefault", execute2, nativeKanbanSetNewItemDefaultParameters);
  }
};
export { NativeAppSettingsSaveLifecycle, NativeDataReportViewSupportRuntime, NativeKanbanControlToolHandlers, nativeKanbanInitializeParameters, NativeKanbanInitializeTool, nativeKanbanResolveDataSourceParameters, nativeKanbanResolveDataSourceInputSchemaJson, NativeKanbanResolveDataSourceTool, nativeKanbanConfigureParameters, nativeKanbanConfigureInputSchemaJson, NativeKanbanConfigureTool, nativeKanbanConfigureChildrenParameters, nativeKanbanConfigureChildrenInputSchemaJson, NativeKanbanConfigureChildrenTool, nativeKanbanConfigureColorsParameters, NativeKanbanConfigureColorsTool, NativeGanttControlToolHandlers, nativeGanttInitializeParameters, NativeGanttInitializeTool, nativeGanttConfigureParameters, nativeGanttConfigureInputSchemaJson, NativeGanttConfigureTool, nativeGanttSetNewTaskDefaultsParameters, NativeGanttSetNewTaskDefaultsTool, nativeGanttApplyFormulaParameters, NativeGanttApplyFormulaTool, NativeDataReportDraftSupport, NativeDataReportFilterPlanningHandler, nativeDataReportFilterPlanningDraftInputSchema, nativeDataReportFilterPlanningInputSchema, nativeDataReportFilterPlanningParameters, NativeDataReportFilterPlanningTool, nativeDataReportBuildViewsInputSchema, nativeDataReportBuildViewsParameters, NativeDataReportViewContinuationState, nativeDataReportViewContinuationStateJsonType, NativeDataReportBuildViewsHandler, NativeDataReportBuildViewsTool, nativeDataReportSetDefinitionParameters, NativeDataReportSetDefinitionHandler, NativeDataReportSetDefinitionTool, NativeListInitializeHandlerRuntime, NativeListInitializeTool, NativeControlQueryFormulaSupport, NativeKanbanFormulaToolHandlers, nativeKanbanApplyFormulaParameters, NativeKanbanApplyFormulaTool, nativeKanbanSetNewItemDefaultParameters, NativeKanbanSetNewItemDefaultTool };
