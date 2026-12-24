import "./chunk-3DYTH6TW-part22.js";
import { NativeJsonElement, NativeChildRuntimeError, NativeJsonValueError, NativeJsonSerializerError, trimBuilderWhitespace, parseNativeNotificationCategoryId, resolveNativeNotificationCreationRequest, isBuilderWhitespace, createNativeNotificationTitle, ordinalIgnoreCaseKey, normalizeNativeNotificationCreationReceiver, normalizeNativeNotificationCreationRules, findNativeNotificationWorkflowTrigger, validateNativeListNotifications, NativeJsonDomArray, NativeJsonDomValue, nativeJsonDomTypes, readNativeNotificationCreationInt, NativeJsonDomObject, readNativeNotificationCreationString, cloneNativeNotificationCreationObject, NativeJsonDomNode, readNativeNotificationMailSettingsResult, NativeJsonParseError, evaluateNativeNotificationMailSettingsResponse, cloneNativeListReminder, normalizeNativeNotificationExpressionPath, nativeChildAgentRequest, serializeNativeJson, NativeTaskStatus, tryNativeListJsonInteger, deserializeNativeJson, applyNativeNotificationExpression, updateNativePendingNotificationConditions, buildNativeScheduledSettingsContract, evaluateNativeScheduledSettings, NativeWorkflowDefinitionValue, nativeWorkflowNodeGraphDefinitionType, NativeWorkflowNodeConsumedVariable, nativeWorkflowNodeConsumedVariableJsonType, nativeListObject, nativeDesignObjectRefEquals, NativeDesignPlanSaveResult, NativeDataListDesignPlanProgressCore, NativeDesignObjectRef, anyNativeListSequence, NativeDesignPlanTree, filterSequence, NativeBusinessChatDomains, getRequiredApplicationScope, nativeApplicationScopeEquals, NativeApplicationScopeValidationError, NativePlanConfirmationStatus, NativePlanExecutionStatus, nativePlanRefEquals, NativeDesignPlanStatus, elementEquals, NativeSharedResourceData, NativeDesignPlanRevisionInputs, nativeDesignPlanJsonPolicy, NativeDesignPlanAgentTypes, NativeBusinessResourceBaselineCore, nativeListEnumerable, NativeAppSettingsPlanCatalog, createNativeResourceBaseline, NativeResourceBaselineRef, assignNativeBusinessResourceBaseline, nativeWorkflowVariablesJsonType, NativeFormReportPlanCompletionCore, NativeBusinessResourceExecutionCore, nativeBusinessResourceOperationId, createNativePlanRef, NativeAppExecutionPlan, NativeCopilotDeploymentExecutionCore, mapNativeListSequence, NativeDataListObjectKind, contentDigest, createNativeDesignPlanOperationRecord, hasNativeDashboardSourceExtension, equivalentNativeBusinessResourceDefinitions, NativeSharedResourceExecutionCore, resolveNativeDesignPlanCopilotTargets, NativeDesignPlanNestedWorkflowResult, nativeDesignPlanNestedWorkflowResultEquals, NativeJsonDictionary, NativeServicePortalGroupConstants, getRequiredApplicationScopeFromToolContext, NativeDesignPlanExecutionFrame, NativeServicePortalDefinitionValidator, nativeServicePortalAppliedInput, allNativeListSequence, NativeDataListObjectWriteMode, NativeDataListObjectWrite, NativeDataListFieldChanges, withNativeDefaultViewTitle, NativeDataListWriteDefinition, resolveNativeJsonSerializerPolicy, validateNativeServicePortalGroupRemoval, NativeServicePortalChanges, NativeServicePortalBasicConflictException, NativeServicePortalSavedObject, readNativeServicePortalUserFormChanges, NativeDataListFormBindings, NativeServicePortalExecutionResult } from "./chunk-3DYTH6TW-part0.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform, NativeChildArtifactApplicatorBase } from "./chunk-3DYTH6TW-part11.js";
import { nativeExecutionStateError, nativeChildNotNull, nativeChildArgument, NativeWorkflowAgentState, nativeChildRequired, NativeTaskRuntimeStateAccessor } from "./chunk-3DYTH6TW-part10.js";
import { NativeListAgentState, createNativeListFrame } from "./chunk-3DYTH6TW-part19.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { NativeFormulaSearchResourcesTool, NativeFormulaGetResourcesTool, readNativeListFieldProjection } from "./chunk-3DYTH6TW-part20.js";
import { NativeFormulaSubmitExpressionTool } from "./chunk-3DYTH6TW-part18.js";
import { NativeChatAgentContext } from "./chunk-3DYTH6TW-part21.js";
import { NativeServicePortalAgentState } from "./chunk-3DYTH6TW-part22.js";


// dist/runtime/native-notification-add.js
var emptyReceiver = new NativeJsonElement('{"Identities":[],"ListDefs":[]}');
var nullReference12 = () => {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
};
var isArgument = (error2) => (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType);
var isBatchException = (error2) => isArgument(error2) || (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) && ["InvalidOperationException", "ObjectDisposedException"].includes(error2.exceptionType);
function makeReminder(request, id3, title, rules, receiver) {
  const workflow = request.CategoryId !== null && request.CategoryId > 1n;
  return {
    AdditionalProperties: /* @__PURE__ */ new Map(),
    ID: id3,
    SendType: workflow ? 16 : request.SendType ?? 1,
    Type: request.Type ?? 1,
    CategoryID: workflow ? request.CategoryId : null,
    From: workflow ? "" : request.From === null ? "" : trimBuilderWhitespace(request.From),
    Subject: workflow ? "" : request.Subject ?? "",
    Content: workflow ? "" : request.Content ?? "",
    Rules: rules,
    Receiver: receiver,
    Status: request.Status ?? (workflow ? 1 : 0),
    Title: title
  };
}
var NativeListAddNotificationHandler = class {
  services;
  constructor(services) {
    this.services = services;
  }
  async ExecuteAsync(rules = null, receiver = null, name = null, sendType = null, type3 = null, from = null, subject = null, content = null, status = null, categoryId = null, notification = null, notifications = null, reminders = null, signal) {
    const args = { Rules: rules, Receiver: receiver, Name: name, SendType: sendType, Type: type3, From: from, Subject: subject, Content: content, Status: status };
    if (reminders !== null)
      return this.CreateFastPathAsync(reminders, args, categoryId, notification, notifications, signal);
    if (notifications !== null)
      return this.CreateBatchAsync(notifications, args, categoryId, notification, signal);
    let parsedCategory;
    try {
      parsedCategory = parseNativeNotificationCategoryId(categoryId, "categoryId", this.services.DefinitionGlobalization);
    } catch (error2) {
      if (isArgument(error2))
        return NativeToolExecutionResult.Reject("notification_category_id_invalid", error2.message);
      throw error2;
    }
    const request = resolveNativeNotificationCreationRequest(notification, { ...args, CategoryId: parsedCategory }, this.services.DefinitionGlobalization);
    const context = this.services.AgentContext.GetRequired(this.services.ContextType), definition = context.State.ListDefinition ?? nativeExecutionStateError("Data List definition must be initialized or loaded before adding a reminder.");
    if (request.CategoryId !== null && request.CategoryId <= 1n)
      throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "categoryId must be greater than 1 when supplied. (Parameter 'categoryId')", null, "categoryId");
    const workflow = request.CategoryId !== null && request.CategoryId > 1n, title = isBuilderWhitespace(request.Name ?? "") ? createNativeNotificationTitle(request.Type ?? 1) : trimBuilderWhitespace(request.Name);
    let completed = null;
    if (context.IsCreateContinuation) {
      nativeChildNotNull(definition.Notifications, "source");
      completed = definition.Notifications.find((value) => {
        const item = value ?? nullReference12();
        return item.Type === (request.Type ?? 1) && (workflow ? item.CategoryID === request.CategoryId : item.CategoryID === null || item.CategoryID === 0n) && ordinalIgnoreCaseKey(item.Title ?? "") === ordinalIgnoreCaseKey(title);
      }) ?? null;
    }
    if (completed !== null)
      return NativeToolExecutionResult.Ok({ added: false, skipped: true, id: String(completed.ID), Title: completed.Title, Type: completed.Type, Status: completed.Status, reason: "completed_notification_in_create_continuation" });
    if (!workflow && request.Receiver?.valueKind !== "Object")
      nativeChildArgument("receiver must be a JSON object for a normal reminder.", "receiver");
    if (request.Receiver !== null && request.Receiver.valueKind !== "Object")
      nativeChildArgument("receiver must be a JSON object when supplied.", "receiver");
    const normalizedReceiver = workflow ? emptyReceiver.clone() : normalizeNativeNotificationCreationReceiver(request.Receiver, context.Requirements.ContextScope, this.services);
    let normalizedRules;
    try {
      normalizedRules = normalizeNativeNotificationCreationRules(request.Rules, workflow, request.Type ?? 1, this.services);
    } catch (error2) {
      if (isArgument(error2))
        return NativeToolExecutionResult.Reject(error2 instanceof NativeChildRuntimeError && error2.parameterName === "conditions" ? "notification_conditions_must_use_add_condition" : "notification_rules_invalid", error2.message);
      throw error2;
    }
    const existing = findNativeNotificationWorkflowTrigger(definition.Notifications, request.CategoryId, request.Type ?? 1, title, normalizedRules, this.services.HashContext);
    if (existing !== null)
      return NativeToolExecutionResult.Ok({ added: false, reused: true, id: String(existing.ID), Title: existing.Title, Type: existing.Type, Status: existing.Status });
    const added = makeReminder(request, this.services.IdGenerator.NextId(), title, normalizedRules, normalizedReceiver);
    nativeChildNotNull(definition.Notifications, "source");
    const all = [...definition.Notifications, added];
    try {
      this.Validate(all, definition, context.State.PendingListWorkflows);
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "AIExecutionStateException")
        return NativeToolExecutionResult.Reject("datalist_notification_invalid", error2.message, { type: added.Type });
      throw error2;
    }
    const senderError = await this.services.MailSettings.ValidateChangeAsync(added.From, null, signal);
    if (senderError !== null)
      return senderError;
    await this.services.AgentContext.UpdateStateAsync(this.services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: { ...definition, Notifications: all } }), signal);
    return NativeToolExecutionResult.Ok({ added: true, id: String(added.ID), Title: added.Title, Type: added.Type, Status: added.Status });
  }
  Validate(notifications, definition, pending) {
    nativeChildNotNull(definition.ListFlowMappings, "source");
    if (pending === null)
      nullReference12();
    validateNativeListNotifications(notifications, [...definition.ListFlowMappings, ...[...pending.values()].map((item) => (item ?? nullReference12()).Mapping)], this.services.DefinitionGlobalization);
  }
  async CreateFastPathAsync(plans, args, categoryId, notification, notifications, signal) {
    if (Object.values(args).some((value) => value !== null) || categoryId !== null || notification !== null || notifications !== null)
      return NativeToolExecutionResult.Reject("notification_fast_path_contract_mixed", "reminders cannot be combined with native notification contracts or legacy parameters.");
    if (plans.valueKind !== "Array" || plans.getArrayLength() === 0)
      return NativeToolExecutionResult.Reject("notification_fast_path_invalid", "reminders must be a non-empty array.");
    const native = new NativeJsonDomArray([], void 0, this.services.HashContext), scalar4 = (value, kind2) => NativeJsonDomValue.create(value, nativeJsonDomTypes[kind2], void 0, this.services.HashContext);
    for (const plan2 of plans.enumerateArray()) {
      if (plan2.valueKind !== "Object")
        return NativeToolExecutionResult.Reject("notification_fast_path_invalid", "Every reminder spec must be an object.");
      const category2 = plan2.tryGetProperty("categoryId");
      let mapping = 0n;
      if (category2 !== void 0) {
        const parsed = category2.valueKind === "String" ? this.services.DefinitionGlobalization.TryParseInvariantInt64NumberStylesNone(category2.getString()) : null;
        if (parsed === null || parsed <= 1n)
          return NativeToolExecutionResult.Reject("notification_fast_path_invalid", "categoryId must be a valid reserved mapping ID greater than 1.");
        mapping = parsed;
      }
      const workflow = category2 !== void 0, type3 = readNativeNotificationCreationInt(plan2, "type") ?? 1;
      if (type3 < 1 || type3 > 5)
        return NativeToolExecutionResult.Reject("notification_fast_path_invalid", "Reminder type must be from 1 to 5.");
      const supplied = plan2.tryGetProperty("ruleSettings");
      if (supplied !== void 0 && supplied.valueKind !== "Object")
        return NativeToolExecutionResult.Reject("notification_fast_path_invalid", "ruleSettings must be an object when supplied.");
      const item = new NativeJsonDomObject(void 0, void 0, this.services.HashContext), rules = new NativeJsonDomObject(void 0, void 0, this.services.HashContext), conditions = new NativeJsonDomObject(void 0, void 0, this.services.HashContext);
      item.add("Title", scalar4(readNativeNotificationCreationString(plan2, "title") ?? readNativeNotificationCreationString(plan2, "name") ?? createNativeNotificationTitle(type3), "string"));
      item.add("Type", scalar4(type3, "int32"));
      rules.add("Rules", cloneNativeNotificationCreationObject(plan2, "ruleSettings", this.services.HashContext));
      conditions.add("Type", scalar4(1, "int32"));
      conditions.add("Data", scalar4("", "string"));
      rules.add("Conditions", conditions);
      item.add("Rules", rules);
      if (workflow) {
        if (![1, 3, 4].includes(type3))
          return NativeToolExecutionResult.Reject("notification_fast_path_invalid", "Workflow triggers support only reminder Types 1, 3, and 4.");
        item.add("CategoryID", scalar4(mapping, "int64"));
      } else {
        if (isBuilderWhitespace(readNativeNotificationCreationString(plan2, "subject") ?? "") || isBuilderWhitespace(readNativeNotificationCreationString(plan2, "content") ?? ""))
          return NativeToolExecutionResult.Reject("notification_fast_path_invalid", "Normal reminders require generated subject and content.");
        item.add("Receiver", cloneNativeNotificationCreationObject(plan2, "receiver", this.services.HashContext));
        item.add("Subject", scalar4(readNativeNotificationCreationString(plan2, "subject") ?? "", "string"));
        item.add("Content", scalar4(readNativeNotificationCreationString(plan2, "content") ?? "", "string"));
        for (const [property, target2] of [["sendType", "SendType"], ["from", "From"]]) {
          const value = plan2.tryGetProperty(property);
          if (value !== void 0)
            item.add(target2, NativeJsonDomNode.parse(value.getRawText(), void 0, {}, this.services.HashContext));
        }
      }
      const status = plan2.tryGetProperty("status");
      if (status !== void 0)
        item.add("Status", NativeJsonDomNode.parse(status.getRawText(), void 0, {}, this.services.HashContext));
      native.add(item);
    }
    return this.CreateBatchAsync(this.services.SerializeDefaultNodeToElement(native), args, null, null, signal);
  }
  async CreateBatchAsync(batch, args, categoryId, notification, signal) {
    if (Object.values(args).some((value) => value !== null) || categoryId !== null || notification !== null)
      return NativeToolExecutionResult.Reject("notification_batch_contract_mixed", "notifications cannot be combined with notification or legacy flat parameters.");
    if (batch.valueKind !== "Array" || batch.getArrayLength() === 0)
      return NativeToolExecutionResult.Reject("notification_batch_invalid", "notifications must be a non-empty array.");
    const context = this.services.AgentContext.GetRequired(this.services.ContextType), definition = context.State.ListDefinition ?? nativeExecutionStateError("Data List definition must be initialized or loaded before adding a reminder.");
    const created = [], results = [];
    let workflowBatch = null;
    for (const item of batch.enumerateArray()) {
      if (item.valueKind !== "Object")
        return NativeToolExecutionResult.Reject("notification_batch_invalid", "Every notifications item must be an object.");
      try {
        const request = resolveNativeNotificationCreationRequest(item, { ...args, CategoryId: null }, this.services.DefinitionGlobalization), workflow = request.CategoryId !== null && request.CategoryId > 1n;
        if (workflowBatch !== null && workflowBatch !== workflow)
          nativeChildArgument("A notification batch must contain either normal reminders or workflow triggers, not both.");
        workflowBatch = workflow;
        if (request.CategoryId !== null && request.CategoryId <= 1n)
          nativeChildArgument("categoryId must be greater than 1 when supplied.");
        if (!workflow && request.Receiver === null)
          nativeChildArgument("Receiver is required for a normal reminder.");
        const rules = normalizeNativeNotificationCreationRules(request.Rules, workflow, request.Type ?? 1, this.services), receiver = workflow ? emptyReceiver.clone() : normalizeNativeNotificationCreationReceiver(request.Receiver, context.Requirements.ContextScope, this.services), title = isBuilderWhitespace(request.Name ?? "") ? createNativeNotificationTitle(request.Type ?? 1) : trimBuilderWhitespace(request.Name);
        nativeChildNotNull(definition.Notifications, "first");
        const existing = findNativeNotificationWorkflowTrigger([...definition.Notifications, ...created], request.CategoryId, request.Type ?? 1, title, rules, this.services.HashContext);
        if (existing !== null) {
          results.push(existing);
          continue;
        }
        const added = makeReminder(request, this.services.IdGenerator.NextId(), title, rules, receiver);
        created.push(added);
        results.push(added);
      } catch (error2) {
        if (isBatchException(error2))
          return NativeToolExecutionResult.Reject("notification_batch_invalid", error2.message);
        throw error2;
      }
    }
    nativeChildNotNull(definition.Notifications, "source");
    const all = [...definition.Notifications, ...created];
    try {
      this.Validate(all, definition, context.State.PendingListWorkflows);
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "AIExecutionStateException")
        return NativeToolExecutionResult.Reject("datalist_notification_invalid", error2.message);
      throw error2;
    }
    for (const item of created) {
      const error2 = await this.services.MailSettings.ValidateChangeAsync(item.From, null, signal);
      if (error2 !== null)
        return error2;
    }
    if (created.length > 0)
      await this.services.AgentContext.UpdateStateAsync(this.services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: { ...definition, Notifications: all } }), signal);
    return NativeToolExecutionResult.Ok({ added: created.length, reused: results.length - created.length, notifications: results.map((item) => ({ id: String(item.ID), Title: item.Title, Type: item.Type, Status: item.Status, CategoryID: item.CategoryID })) });
  }
};
var parameter = (Name, ClrType, Description) => ({ Name, ClrType, Description, Optional: true, ...Name !== "cancellationToken" ? { DefaultValue: null } : {} });
var nativeNotificationAddParameters = [
  parameter("rules", "System.Nullable<System.Text.Json.JsonElement>", "Legacy Rules: use Rules.Rules and Rules.Conditions; condition rows belong to add_condition."),
  parameter("receiver", "System.Nullable<System.Text.Json.JsonElement>", "Legacy normal-reminder Receiver. Type 2 requires explicit Identities and empty ListDefs; omit for workflow triggers."),
  parameter("name", "System.String", "Legacy reminder title."),
  parameter("sendType", "System.Nullable<System.Int32>", "Legacy delivery channel."),
  parameter("type", "System.Nullable<System.Int32>", "Legacy trigger type."),
  parameter("from", "System.String", "Legacy sender: empty/default, 0/system default, or an exact MailSetting ID confirmed through get_mail_settings in this execution chain."),
  parameter("subject", "System.String", "Legacy subject expression HTML."),
  parameter("content", "System.String", "Legacy email expression HTML."),
  parameter("status", "System.Nullable<System.Int32>", "Legacy status: 0 disabled, 1 enabled."),
  parameter("categoryId", "System.String", "Reserved workflow mapping ID as the exact decimal string returned by list_add_workflow_mapping; omit for normal reminders."),
  parameter("notification", "System.Nullable<System.Text.Json.JsonElement>", "Preferred native reminder object. Omit ID; do not combine with legacy parameters."),
  parameter("notifications", "System.Nullable<System.Text.Json.JsonElement>", "Complete native reminder objects to create atomically. Omit IDs; each item may be a normal reminder or workflow trigger."),
  parameter("reminders", "System.Nullable<System.Text.Json.JsonElement>", "Compact reminder specs: title/name (optional), type (defaults to 1), subject and content (required for normal reminders), receiver (required for normal reminders), categoryId (reserved workflow mapping ID as a decimal string; omit for normal reminders), and ruleSettings (only the type-specific settings object, not the outer Rules wrapper). The tool generates IDs, default title, Conditions, RunAsUser, and fixed delivery/status properties."),
  parameter("cancellationToken", "System.Threading.CancellationToken", null)
];
var NativeListAddNotificationTool = class _NativeListAddNotificationTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_add_notification";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeListAddNotificationTool.ToolName;
  }
  get EventDisplayName() {
    return "Add Data List Reminder";
  }
  get Description() {
    return "Fast-create one or more Data List reminders from compact reminder specs. The tool builds native structure, IDs, and fixed defaults. Replaying the same workflow trigger title, mapping, type and rule settings returns its existing ID and preserves configured conditions.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["name"]);
  }
  CreateHandler(context) {
    const handler = new NativeListAddNotificationHandler(this.bindings.GetExecutionServices(context));
    return this.bindings.BindHandler((...args) => handler.ExecuteAsync(...args), nativeNotificationAddParameters);
  }
};

// dist/runtime/native-notification-mail-setting-context.js
var NativeNotificationMailSettingContext = class {
  services;
  constructor(services) {
    this.services = services;
  }
  async ValidateChangeAsync(sender, previous, signal) {
    if (sender === "" || sender === "0" || sender === previous)
      return null;
    const store = this.services.ExecutionStore;
    if (store !== null) {
      let task = this.services.Task;
      const visited = /* @__PURE__ */ new Set();
      while (task !== null && !visited.has(task.RunId)) {
        visited.add(task.RunId);
        if (task.TenantId !== this.services.Task.TenantId || task.PlanId !== this.services.Task.PlanId || task.ChatId !== this.services.Task.ChatId || task.RunAsUserId !== this.services.Task.RunAsUserId)
          break;
        const checkpoint = await this.services.Operations.GetCheckpointAsync(store, task.TenantId, task.RunId, signal);
        if (checkpoint !== null) {
          const verified = this.Verified(checkpoint, sender);
          if (verified !== null)
            return verified ? null : this.Unverified();
        }
        task = task.ParentRunId === null ? null : await store.GetTaskAsync(task.TenantId, task.ParentRunId, signal);
      }
    }
    return this.Unverified();
  }
  Unverified() {
    return NativeToolExecutionResult.Reject("notification_sender_unverified", "Resolve the custom sender with the authorized get_mail_settings query before changing From. Use get_tool_schema and execute_tool; require a successful enabled MailSetting result with the exact ID. Do not substitute a name, Connection ID, or default sender.");
  }
  Verified(checkpoint, sender) {
    const operations2 = this.services.Operations;
    nativeChildNotNull(checkpoint.Messages, "source");
    const calls = /* @__PURE__ */ new Map();
    for (const message2 of checkpoint.Messages)
      for (const content of operations2.Contents(message2))
        if (operations2.IsCall(content)) {
          const key2 = operations2.CallId(content), prior = calls.get(key2) ?? [];
          prior.push(content);
          calls.set(key2, prior);
        }
    const results = checkpoint.Messages.flatMap((message2) => [...operations2.Contents(message2)].filter((content) => operations2.IsResult(content)));
    for (const result of results.reverse()) {
      const call = calls.get(operations2.ResultCallId(result))?.at(-1);
      if (call === void 0)
        continue;
      const argumentsObject = operations2.CallArguments(call);
      if (argumentsObject === null)
        continue;
      let args = operations2.SerializeDefaultToElement(argumentsObject);
      if (operations2.CallName(call) === "execute_tool") {
        const name = args.tryGetProperty("toolName");
        if (name === void 0 || name.getString() !== "get_mail_settings")
          continue;
        const nested = args.tryGetProperty("arguments");
        if (nested === void 0)
          continue;
        args = nested;
      } else if (operations2.CallName(call) !== "get_mail_settings")
        continue;
      const id3 = args.tryGetProperty("id");
      if (id3 === void 0 || id3.valueKind !== "Null" && (id3.valueKind !== "String" || id3.getString() !== sender))
        continue;
      let response2;
      try {
        response2 = readNativeNotificationMailSettingsResult(operations2.SerializeDefaultToElement(operations2.ResultValue(result)));
      } catch (error2) {
        if (error2 instanceof NativeJsonParseError || (error2 instanceof NativeJsonSerializerError || error2 instanceof NativeJsonValueError || error2 instanceof NativeChildRuntimeError) && ["JsonException", "JsonReaderException"].includes(error2.exceptionType) || operations2.IsJsonException(error2))
          return false;
        throw error2;
      }
      return evaluateNativeNotificationMailSettingsResponse(response2, args, id3, sender);
    }
    return null;
  }
};

// dist/runtime/native-notification-tools.js
function createNativeNotificationUpdateHandler(services) {
  return async (notificationId, name = null, sendType = null, receiver = null, ruleSettings = null, from = null, status = null, runAsUser = null, ruleSettingsChanges = null, signal) => {
    const id3 = services.Numbers.TryParseInt64(notificationId);
    if (id3 === null || id3 <= 0n)
      nativeChildArgument("notificationId must be a positive reminder ID.", "notificationId");
    if (receiver !== null && receiver.valueKind !== "Object")
      nativeChildArgument("receiver must be a JSON object when supplied.", "receiver");
    if (ruleSettings !== null && ruleSettings.valueKind !== "Object")
      nativeChildArgument("ruleSettings must be a JSON object when supplied.", "ruleSettings");
    if (ruleSettingsChanges !== null && (ruleSettingsChanges.valueKind !== "Object" || ruleSettings !== null))
      nativeChildArgument("Supply either ruleSettings or a JSON object for ruleSettingsChanges.", "ruleSettingsChanges");
    if (name !== null && isBuilderWhitespace(name))
      nativeChildArgument("name must not be empty when supplied.", "name");
    const list = services.AgentContext.GetRequired(services.ContextType), definition = list.State.ListDefinition ?? nativeExecutionStateError("Data List definition is not initialized.");
    nativeChildNotNull(definition.Notifications, "source");
    let existing = null;
    for (const item of definition.Notifications)
      if ((item ?? nullReference13()).ID === id3) {
        if (existing !== null)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
        existing = item;
      }
    const selected2 = existing ?? nativeExecutionStateError("notificationId must identify an existing reminder.");
    const trigger = selected2.CategoryID !== null && selected2.CategoryID > 1n;
    if (trigger && receiver !== null)
      return NativeToolExecutionResult.Reject("workflow_trigger_receiver_immutable", "Workflow-trigger reminders do not have a Receiver.");
    if (trigger && sendType !== null && sendType !== 16)
      return NativeToolExecutionResult.Reject("workflow_trigger_send_type_immutable", "Workflow-trigger reminders always use SendType 16.");
    if (runAsUser !== null && (!trigger || runAsUser !== "CreatedBy" && runAsUser !== "ModifiedBy" && !definition.Fields?.some((field) => field?.Type === "identity-picker" && field.InternalName === runAsUser)))
      return NativeToolExecutionResult.Reject("workflow_trigger_run_as_invalid", "Use CreatedBy, ModifiedBy or the exact InternalName of a List identity-picker field.");
    const updated = cloneNativeListReminder(selected2);
    if (updated === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Reminder definition is invalid.");
    if (name !== null)
      updated.Title = trimBuilderWhitespace(name);
    if (sendType !== null)
      updated.SendType = sendType;
    if (receiver !== null)
      updated.Receiver = receiver.clone();
    if (!trigger && from !== null)
      updated.From = trimBuilderWhitespace(from);
    if (status !== null)
      updated.Status = status;
    if (ruleSettings !== null || ruleSettingsChanges !== null || runAsUser !== null) {
      const root = NativeJsonDomNode.parse(selected2.Rules.getRawText(), void 0, {}, services.HashContext)?.asObject();
      if (root == null)
        throw new NativeChildRuntimeError("InvalidDataException", "Reminder Rules must be an object.");
      if (ruleSettings !== null)
        root.set("Rules", NativeJsonDomNode.parse(ruleSettings.getRawText(), void 0, {}, services.HashContext));
      if (ruleSettingsChanges !== null) {
        const existingSettings = root.get("Rules");
        const settings = existingSettings?.asObject() ?? new NativeJsonDomObject(void 0, void 0, services.HashContext);
        for (const { name: property, value } of ruleSettingsChanges.enumerateObject())
          settings.set(property, NativeJsonDomNode.parse(value.getRawText(), void 0, {}, services.HashContext));
        if (existingSettings === null)
          root.set("Rules", settings);
      }
      if (runAsUser !== null)
        root.set("RunAsUser", NativeJsonDomValue.create(runAsUser, nativeJsonDomTypes.string, void 0, services.HashContext));
      updated.Rules = services.SerializeDefaultNodeToElement(root);
    }
    const next = { ...definition, Notifications: definition.Notifications.map((item) => (item ?? nullReference13()).ID === id3 ? updated : item) };
    try {
      nativeChildNotNull(next.ListFlowMappings, "source");
      if (list.State.PendingListWorkflows === null)
        nullReference13();
      validateNativeListNotifications(next.Notifications, [...next.ListFlowMappings, ...[...list.State.PendingListWorkflows.values()].map((item) => (item ?? nullReference13()).Mapping)], services.DefinitionGlobalization);
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "AIExecutionStateException")
        return NativeToolExecutionResult.Reject("datalist_notification_invalid", error2.message);
      throw error2;
    }
    if (!trigger) {
      const senderError = await services.MailSettings.ValidateChangeAsync(updated.From, selected2.From, signal);
      if (senderError !== null)
        return senderError;
    }
    await services.AgentContext.UpdateStateAsync(services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, { ...current.State, ListDefinition: next }), signal);
    return NativeToolExecutionResult.Ok({ updated: true, notificationId: String(id3) });
  };
}
function nullReference13() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var description = (Name, ClrType, Description, Optional) => ({ Name, ClrType, Description, Optional, ...Optional && Name !== "cancellationToken" ? { DefaultValue: null } : {} });
var nativeNotificationUpdateParameters = [
  description("notificationId", "System.String", "Trusted existing reminder ID.", false),
  description("name", "System.String", "Optional replacement reminder name.", true),
  description("sendType", "System.Nullable<System.Int32>", "Optional replacement delivery channel. Workflow triggers always retain SendType 16.", true),
  description("receiver", "System.Nullable<System.Text.Json.JsonElement>", "Optional complete replacement Receiver object for a normal reminder.", true),
  description("ruleSettings", "System.Nullable<System.Text.Json.JsonElement>", "Optional complete replacement for Rules.Rules. Use ruleSettingsChanges for a partial edit.", true),
  description("from", "System.String", "Optional sender: empty for the default, 0 for the system default, or the exact MailSetting ID confirmed by get_mail_settings in this execution chain. Omit to preserve the existing sender; never pass a name or Connection ID.", true),
  description("status", "System.Nullable<System.Int32>", "Optional replacement status: 0 disabled or 1 enabled.", true),
  description("runAsUser", "System.String", "Workflow triggers only: CreatedBy, ModifiedBy, or the exact InternalName of an identity-picker field in this List.", true),
  description("ruleSettingsChanges", "System.Nullable<System.Text.Json.JsonElement>", "Optional changes to top-level properties in Rules.Rules. Omitted settings are preserved.", true),
  description("cancellationToken", "System.Threading.CancellationToken", null, true)
];
var NativeListUpdateNotificationTool = class _NativeListUpdateNotificationTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_update_notification";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeListUpdateNotificationTool.ToolName;
  }
  get EventDisplayName() {
    return "Update Data List Reminder";
  }
  get Description() {
    return "Update exactly one existing Data List reminder identified by notificationId. Preserves every omitted property. ID, trigger Type, and workflow CategoryID are immutable; use add_condition for item-trigger conditions and list_notification_delegate_expression for Subject or Content.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["notificationId", "name"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeNotificationUpdateHandler(this.bindings.GetExecutionServices(context)), nativeNotificationUpdateParameters);
  }
};
function rejectUnsupportedTriggerMailPath(notification, path2) {
  return notification.CategoryID !== null && notification.CategoryID > 1n && (path2 === "subject" || path2 === "content") ? NativeToolExecutionResult.Reject("workflow_trigger_mail_expression_unsupported", "Subject and Content expressions apply only to normal reminders.") : null;
}
var continuationType3 = { kind: "object", name: "System.Object", members: [
  { name: "id", type: { kind: "int64" } },
  { name: "path", type: { kind: "string" } },
  { name: "mode", type: { kind: "string" } }
] };
var intentType2 = { kind: "object", name: "System.Object", members: ["expressionMode", "requirement"].map((name) => ({ name, type: { kind: "string" } })) };
function createNativeNotificationDelegateHandler(services) {
  return async (notificationId, path2, task, signal) => {
    const list = services.AgentContext.GetRequired(services.ContextType), definition = list.State.ListDefinition;
    if (definition === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Data List definition is not initialized.");
    const id3 = services.Numbers.TryParseInt64(notificationId);
    if (id3 === null)
      return NativeToolExecutionResult.Reject("notification_not_found", "notificationId must identify an existing reminder.");
    nativeChildNotNull(definition.Notifications, "source");
    const notification = definition.Notifications.find((item) => (item ?? nullReference13()).ID === id3);
    if (!notification)
      return NativeToolExecutionResult.Reject("notification_not_found", "notificationId must identify an existing reminder.");
    const normalizedPath = normalizeNativeNotificationExpressionPath(path2), mode = normalizedPath === "content" ? "email" : "flow", targetKind = mode === "email" ? "isEmailExpr email body" : "isFlowExpr";
    const unsupported4 = rejectUnsupportedTriggerMailPath(notification, normalizedPath);
    if (unsupported4 !== null)
      return unsupported4;
    const child3 = services.ChildFactory.AgentRegistry.GetRequired("WorkflowExpressionAgent");
    if (task === null)
      nullReference13();
    const sequence2 = await createNativeChildAgentSequence(services.ChildFactory, [nativeChildAgentRequest({
      AgentType: "WorkflowExpressionAgent",
      DisplayTitle: child3.Name,
      TargetObjectKey: `${id3}:${normalizedPath}`,
      UserMessage: serializeNativeJson({ expressionMode: mode, requirement: `Target path '${normalizedPath}' is ${targetKind}. ${trimBuilderWhitespace(task)}` }, intentType2, "default"),
      AdditionalContextFrames: [createNativeListFrame(definition)]
    })], signal);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, { value: { id: id3, path: normalizedPath, mode }, type: continuationType3 }, services.ResultSerializer);
  };
}
function createNativeNotificationDelegateContinuation(services) {
  return async (resume, signal) => {
    nativeChildNotNull(resume.ChildResults, "source");
    if (resume.ChildResults.length !== 1)
      throw new NativeChildRuntimeError("InvalidOperationException", resume.ChildResults.length === 0 ? "Sequence contains no elements" : "Sequence contains more than one element");
    const child3 = resume.ChildResults[0] ?? nullReference13();
    if (child3.Status !== NativeTaskStatus.Completed || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("notification_expression_agent_failed", child3.ErrorMessage ?? "Expression editor did not return an artifact.");
    if (child3.Artifact.ArtifactType !== "workflow-expression-html")
      return NativeToolExecutionResult.Reject("notification_expression_artifact_invalid", "Expression editor returned an unexpected artifact.");
    const idValue = resume.ContinuationState.getProperty("id"), id3 = tryNativeListJsonInteger(idValue, "System.Int64");
    if (id3 === null)
      throw new NativeChildRuntimeError("FormatException", "One of the identified items was in an invalid format.");
    const path2 = resume.ContinuationState.getProperty("path").getString(), list = services.AgentContext.GetRequired(services.ContextType), definition = list.State.ListDefinition;
    if (definition === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Data List definition is missing.");
    nativeChildNotNull(definition.Notifications, "source");
    let notification = null;
    for (const item of definition.Notifications)
      if ((item ?? nullReference13()).ID === id3) {
        if (notification !== null)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
        notification = item;
      }
    if (notification === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no matching element");
    const unsupported4 = rejectUnsupportedTriggerMailPath(notification, path2);
    if (unsupported4 !== null)
      return unsupported4;
    const html = deserializeNativeJson(child3.Artifact.Content, { kind: "string" }, "default");
    if (html === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Expression editor returned an empty HTML artifact.");
    const updated = applyNativeNotificationExpression(notification, path2, html, services, services.HashContext, services.RegexServices, services.RegexTimeoutMilliseconds);
    const next = { ...definition, Notifications: definition.Notifications.map((item) => (item ?? nullReference13()).ID === id3 ? updated : item) };
    validateNativeListNotifications(next.Notifications, next.ListFlowMappings, services.DefinitionGlobalization);
    await services.AgentContext.UpdateStateAsync(services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, {
      ...current.State,
      ListDefinition: next,
      PendingNotificationConditions: current.State.PendingNotificationConditions.includes(id3) ? updateNativePendingNotificationConditions(current.State.PendingNotificationConditions, updated) : current.State.PendingNotificationConditions
    }), signal);
    return NativeToolExecutionResult.Ok({ delegated: true, applied: true, notificationId: id3, path: path2 });
  };
}
var nativeNotificationDelegateParameters = [
  description("notificationId", "System.String", null, false),
  description("path", "System.String", null, false),
  description("task", "System.String", "One precise expression-editor requirement.", false),
  description("cancellationToken", "System.Threading.CancellationToken", null, true)
];
var NativeListNotificationDelegateExpressionTool = class _NativeListNotificationDelegateExpressionTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "list_notification_delegate_expression";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeListNotificationDelegateExpressionTool.ToolName;
  }
  get EventDisplayName() {
    return "Delegate Data List Reminder Expression";
  }
  get Description() {
    return "Generate one Data List reminder isFlowExpr or isEmailExpr through WorkflowExpressionAgent. Supported paths are subject, content, and rules.conditions.data[N].left/right, including nested .conditions[N] rows.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["notificationId","path","task"],"properties":{"notificationId":{"type":"string"},"path":{"type":"string"},"task":{"type":"string","minLength":1}}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["notificationId"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeNotificationDelegateHandler(this.bindings.GetExecutionServices(context)), nativeNotificationDelegateParameters);
  }
  CreateContinuationHandler(context) {
    return this.bindings.BindContinuation(createNativeNotificationDelegateContinuation(this.bindings.GetExecutionServices(context)));
  }
};

// dist/runtime/native-formula-tool-set.js
var NativeWorkflowFormulaAgentToolSet = class {
  Name = "WorkflowFormulaAgentToolSet";
  Bindings;
  constructor(platform) {
    this.Bindings = [
      platform.CreateBinding(new NativeFormulaSearchResourcesTool(platform.Search).CreateRegistration(), ["WorkflowFormulaAgent"]),
      platform.CreateBinding(new NativeFormulaGetResourcesTool(platform.Get).CreateRegistration(), ["WorkflowFormulaAgent"]),
      platform.CreateBinding(new NativeFormulaSubmitExpressionTool(platform.Submit).CreateRegistration(), ["WorkflowFormulaAgent"])
    ];
  }
};

// dist/runtime/native-scheduled-settings-tool.js
var nativeScheduledSettingsParameters = [
  { Name: "settings", ClrType: "System.Text.Json.JsonElement", Description: "Complete scheduled workflow Settings configuration.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
function contract3(context) {
  return buildNativeScheduledSettingsContract(context.ResourceSnapshot, (key2) => context.TryGetRunContextValue(key2), context.JsonDomHashContext);
}
var NativeScheduledWorkflowConfigureSettingsTool = class _NativeScheduledWorkflowConfigureSettingsTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "scheduled_workflow_configure_settings";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeScheduledWorkflowConfigureSettingsTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Scheduled Workflow";
  }
  get Description() {
    return "Configure the required root Settings for a WorkflowType 3 Scheduled Workflow. TimeZone defaults from the Engine run context's timeZone value, or UTC when it is absent. It accepts a timezone resource display name, frontend (IANA) value, or backend value and persists the corresponding backend value. Times contains exactly one HH:mmAM/PM value (for example 05:00AM); StartDate and EndDate use yyyy-MM-dd and EndDate is later; Frequency is 0 Daily, 1 Weekly, or 2 Monthly; Interval is a positive integer; Values contains selected days for Weekly (0=Sunday to 6=Saturday) or Monthly (1-31, 0=last day); IsWorkday may be true only for Daily.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  GetInputSchemaJson(context) {
    return contract3(this.bindings.GetExecutionBindings(context)).InputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["settings.TimeZone", "settings.Frequency"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeScheduledSettingsHandler(this.bindings.GetExecutionBindings(context)), nativeScheduledSettingsParameters);
  }
};
function createNativeScheduledSettingsHandler(context) {
  const settingsContract = contract3(context);
  return async (settings, signal) => {
    const definition = context.AgentContext.GetRequired(context.WorkflowContextType).State.WorkflowDefinition;
    if (definition === null)
      return NativeToolExecutionResult.Reject("workflow_initialization_required", "Initialize the Workflow before configuring scheduled Settings.");
    if (definition.WorkflowType !== 3)
      return NativeToolExecutionResult.Reject("scheduled_workflow_required", "Scheduled Settings can only be configured for WorkflowType 3.");
    const result = evaluateNativeScheduledSettings(settings, settingsContract, context.JsonDomHashContext);
    if (!result.accepted)
      return NativeToolExecutionResult.Reject(result.code, result.message);
    await context.AgentContext.UpdateStateAsync(context.WorkflowContextType, (current) => {
      const currentDefinition = current.State.WorkflowDefinition;
      if (currentDefinition === null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      return current.State.WithWorkflowDefinition(new NativeWorkflowDefinitionValue({ ...currentDefinition.Members, Settings: result.Settings }));
    }, signal);
    return new NativeToolExecutionResult({ configured: true, settings: result.Settings });
  };
}

// dist/runtime/native-workflow-node-graph.js
import { createHash as createHash9 } from "node:crypto";
var graphTarget = "workflow-node-graph";
var string14 = { kind: "string" };
var continuationType4 = { kind: "object", name: "WorkflowUpsertNodeGraphTool.ContinuationState", constructorParameters: true, members: [
  { name: "ExpectedArtifactType", type: string14 },
  { name: "RequiredNodeTypes", type: { kind: "array", element: string14 } },
  { name: "RequestHash", type: string14 }
] };
var producers = ["requestFormAction", "taskFormAction", "inheritedContext", "queryData", "workflowGraph"];
function nullReference14() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var NativeWorkflowNodeArtifactApplicator = class _NativeWorkflowNodeArtifactApplicator extends NativeChildArtifactApplicatorBase {
  workflowType;
  constructor(workflowType) {
    super("WorkflowAgent", "workflow-node-graph-definition", nativeWorkflowNodeGraphDefinitionType);
    this.workflowType = workflowType;
  }
  async ApplyAsync(parent, artifact, expectedTargetKey, signal) {
    this.Parse(artifact);
    const content = new NativeJsonElement(artifact.Content), rawNodes = content.tryGetProperty("nodes");
    if (rawNodes?.valueKind !== "Array")
      nativeExecutionStateError(`Child Artifact '${artifact.RunId}' is missing node array 'nodes'.`);
    const nodes = [...rawNodes.enumerateArray()].map((node) => node.clone());
    const key2 = _NativeWorkflowNodeArtifactApplicator.ValidateTargetKey(artifact, expectedTargetKey, graphTarget, "graph target");
    const context = parent.GetRequired(this.workflowType);
    if (_NativeWorkflowNodeArtifactApplicator.IsAlreadyApplied(context.State.AppliedChildArtifacts, artifact))
      return [key2, false];
    await parent.UpdateStateAsync(this.workflowType, (current) => {
      const definition = current.State.WorkflowDefinition ?? nativeExecutionStateError("Workflow definition must be initialized by workflow_initialize before child artifacts are applied.");
      const body = definition.DefinitionJson ?? nullReference14();
      return new NativeWorkflowAgentState(current.State.DefinitionCodec, {
        ...current.State,
        WorkflowDefinition: new NativeWorkflowDefinitionValue({ ...definition.Members, DefinitionJson: { ...body, Nodes: nodes } }),
        AppliedChildArtifacts: _NativeWorkflowNodeArtifactApplicator.AddApplied(current.State.AppliedChildArtifacts, artifact)
      });
    }, signal);
    return [key2, true];
  }
};
var nativeWorkflowNodeGraphParameters = [
  { Name: "task", ClrType: "System.String", Description: "Complete business requirements for creating or editing the workflow node graph.", Optional: false },
  { Name: "consumedVariables", ClrType: "System.Collections.Generic.IReadOnlyList<Akmii.AIBuilder.Engine.Context.WorkflowNodeConsumedVariable>", Description: "Optional external Workflow basic variables consumed by the graph. Each item must provide the exact id, type, business purpose, and producer: requestFormAction, taskFormAction, inheritedContext, queryData, or workflowGraph. Omit this list when the graph consumes no cross-component handoff variable.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeWorkflowUpsertNodeGraphTool = class _NativeWorkflowUpsertNodeGraphTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_upsert_node_graph";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowUpsertNodeGraphTool.ToolName;
  }
  get EventDisplayName() {
    return "Upsert Workflow Node Graph";
  }
  get Description() {
    return "Delegate one complete workflow node graph creation or edit task to WorkflowNodeAgent and wait for its durable result.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowNodeGraphHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowNodeGraphParameters);
  }
  CreateContinuationHandler(context) {
    return this.bindings.BindContinuation(createNativeWorkflowNodeGraphContinuation(this.bindings.GetExecutionBindings(context)));
  }
};
function validateNativeWorkflowConsumedVariables(workflow, consumed) {
  const reject2 = (code, message2, details = null) => ({ invalid: NativeToolExecutionResult.Reject(code, message2, details) });
  if (consumed === null || consumed.length === 0)
    return { normalized: [] };
  if (consumed.length > 100)
    return reject2("workflow_node_consumed_variables_limit_exceeded", "A node graph may declare at most 100 consumed Workflow variables.");
  const seen = /* @__PURE__ */ new Set(), normalized = [];
  for (const item of consumed) {
    if (item === null)
      return reject2("workflow_node_consumed_variable_invalid", "Every consumed variable must be an object with id, type, purpose, and producer values.");
    const id3 = trimBuilderWhitespace(item.Id ?? ""), type3 = trimBuilderWhitespace(item.Type ?? ""), purpose = trimBuilderWhitespace(item.Purpose ?? ""), producer = trimBuilderWhitespace(item.Producer ?? "");
    if (id3.length === 0 || type3.length === 0 || purpose.length === 0 || producer.length === 0)
      return reject2("workflow_node_consumed_variable_invalid", "Every consumed variable must provide non-empty id, type, purpose, and producer values.");
    if (seen.has(id3))
      return reject2("workflow_node_consumed_variable_duplicate", `Consumed Workflow variable '${id3}' is declared more than once.`, { id: id3 });
    seen.add(id3);
    if (!producers.includes(producer))
      return reject2("workflow_node_consumed_variable_producer_invalid", `Consumed Workflow variable '${id3}' has unsupported producer '${producer}'.`, { id: id3, producer, supportedProducers: producers });
    if (workflow.WorkflowType !== 2 && producer === "requestFormAction")
      return reject2("workflow_request_form_producer_not_supported", `${workflow.WorkflowType === 3 ? "Scheduled" : "Data List"} Workflow variable '${id3}' cannot use requestFormAction as its producer.`, { id: id3, producer, workflowType: workflow.WorkflowType });
    const values = workflow.DefinitionJson?.Variables?.Basic ?? nullReference14();
    const variable = values.find((candidate3) => candidate3 === null ? nullReference14() : candidate3.Id === id3);
    if (variable == null)
      return reject2("workflow_node_consumed_variable_not_found", `Consumed Workflow variable '${id3}' was not found in variables.basic.`, { id: id3 });
    if (variable.Type !== type3)
      return reject2("workflow_node_consumed_variable_type_mismatch", `Consumed Workflow variable '${id3}' has type '${variable.Type ?? ""}', not '${type3}'.`, { id: id3, expectedType: variable.Type, requestedType: type3 });
    normalized.push(new NativeWorkflowNodeConsumedVariable(id3, type3, purpose, producer));
  }
  return { normalized };
}
function createNativeWorkflowNodeGraphHandler(context) {
  return async (task, consumed = null, signal) => {
    nativeChildRequired(task, "task");
    const workflowContext = context.AgentContext.GetRequired(context.WorkflowContextType), workflow = workflowContext.State.WorkflowDefinition;
    if (workflow === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Workflow definition must be initialized before updating its node graph.");
    const checked = validateNativeWorkflowConsumedVariables(workflow, consumed);
    if ("invalid" in checked)
      return checked.invalid;
    const child3 = context.ChildFactory.AgentRegistry.GetRequired("WorkflowNodeAgent"), body = workflow.DefinitionJson ?? nullReference14(), nodes = body.Nodes ?? nullReference14();
    const initial = nodes.length === 0 ? null : new NativeJsonElement(serializeNativeJson({ nodes }, { kind: "object", name: "System.Object", members: [{ name: "nodes", type: { kind: "array", element: { kind: "json-element" } } }] }, "context"));
    const input2 = serializeNativeJson({ request: trimBuilderWhitespace(task), consumedVariables: [...checked.normalized].sort((a, b) => a.Id < b.Id ? -1 : a.Id === b.Id ? 0 : 1) }, { kind: "object", name: "System.Object", members: [{ name: "request", type: string14 }, { name: "consumedVariables", type: { kind: "array", element: nativeWorkflowNodeConsumedVariableJsonType } }] }, "context");
    const requestHash = createHash9("sha256").update(input2, "utf8").digest("hex").toUpperCase();
    if (workflowContext.State.FailedNodeGraphRequestHash === requestHash)
      return NativeToolExecutionResult.Reject("workflow_node_retry_not_allowed", "The unchanged node-graph task already failed and will not be delegated again.", { retryable: false });
    const sequence2 = await createNativeChildAgentSequence(context.ChildFactory, [nativeChildAgentRequest({
      AgentType: "WorkflowNodeAgent",
      UserMessage: input2,
      DisplayTitle: initial === null ? "Create workflow node graph" : "Update workflow node graph",
      TargetObjectKey: graphTarget,
      InitialDefinition: initial
    })], signal);
    const state2 = { value: { ExpectedArtifactType: child3.OutputArtifactType, RequiredNodeTypes: [], RequestHash: requestHash }, type: continuationType4 };
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, state2, context.ResultSerializer);
  };
}
function findNativeMissingRequiredNodeTypes(artifactContent, required3) {
  const content = new NativeJsonElement(artifactContent), nodes = content.tryGetProperty("nodes");
  if (nodes?.valueKind !== "Array") {
    if (required3 === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    return [...new Set(required3)];
  }
  const present = /* @__PURE__ */ new Set();
  for (const node of nodes.enumerateArray()) {
    const stencil = node.tryGetProperty("stencil");
    if (stencil === void 0)
      continue;
    const type3 = stencil.tryGetProperty("id");
    if (type3 === void 0)
      continue;
    const name = type3.getString();
    if (name !== null && !isBuilderWhitespace(name))
      present.add(name);
  }
  if (required3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return [...new Set(required3.filter((type3) => type3 === null || !present.has(type3)))];
}
function createNativeWorkflowNodeGraphContinuation(context) {
  return async (resume, signal) => {
    const state2 = deserializeNativeJson(resume.ContinuationState.getRawText(), continuationType4, "context");
    if (state2 === null)
      throw new NativeChildRuntimeError("InvalidDataException", "Workflow node graph delegation continuation state is invalid.");
    if (resume.ChildResults === null)
      nullReference14();
    if (resume.ChildResults.length !== 1)
      throw new NativeChildRuntimeError("InvalidDataException", "Workflow node graph delegation must receive exactly one child result.");
    const child3 = resume.ChildResults[0] ?? nullReference14();
    if (child3.Status !== NativeTaskStatus.Completed || child3.Artifact === null) {
      await context.AgentContext.UpdateStateAsync(context.WorkflowContextType, (current) => new NativeWorkflowAgentState(current.State.DefinitionCodec, { ...current.State, FailedNodeGraphRequestHash: state2.RequestHash }), signal);
      return NativeToolExecutionResult.Reject("workflow_node_agent_failed", child3.ErrorMessage ?? "WorkflowNodeAgent did not produce a completed node graph.", { childRunId: child3.Task.RunId, ErrorCode: child3.ErrorCode, retryable: false, guidance: "Do not delegate the unchanged node-graph task again. The child owns layout recovery; revise the task only when new requirements are available." });
    }
    if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
      return NativeToolExecutionResult.Reject("unexpected_workflow_node_artifact", "WorkflowNodeAgent returned an unexpected Artifact type.", { childRunId: child3.Task.RunId, expected: state2.ExpectedArtifactType, actual: child3.Artifact.ArtifactType });
    const missing2 = findNativeMissingRequiredNodeTypes(child3.Artifact.Content, state2.RequiredNodeTypes);
    if (missing2.length > 0)
      return NativeToolExecutionResult.Reject("workflow_node_requirements_not_met", `WorkflowNodeAgent omitted explicitly required node types: ${missing2.map((value) => value ?? "").join(", ")}.`, { childRunId: child3.Task.RunId, missingRequiredTypes: missing2 });
    const [targetKey2, stateChanged] = await new NativeWorkflowNodeArtifactApplicator(context.WorkflowContextType).ApplyAsync(context.AgentContext, child3.Artifact, graphTarget, signal);
    await context.AgentContext.UpdateStateAsync(context.WorkflowContextType, (current) => new NativeWorkflowAgentState(current.State.DefinitionCodec, { ...current.State, FailedNodeGraphRequestHash: null }), signal);
    return new NativeToolExecutionResult({ applied: true, targetKey: targetKey2, stateChanged });
  };
}

// dist/runtime/native-design-plan-progress.js
var invalid12 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeDesignPlanProgress = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async RecordSavedAsync(context, reference2, savedObject, runId2, cancellationToken, listExecution = null, summary = null) {
    if (nativeListObject(savedObject).Id === null || isBuilderWhitespace(nativeListObject(savedObject).Id))
      invalid12("Saved object identity is missing.");
    const store = nativeListObject(context).DesignPlans ?? invalid12("Approved plan store is unavailable.");
    for (let retry2 = 0; retry2 < 3; retry2++) {
      const tree = await store.GetAsync(context.Task.TenantId, nativeListObject(reference2).RevisionId, cancellationToken) ?? invalid12("Approved revision is unavailable.");
      const node = this.Bindings.Validator.Resolve(tree, reference2);
      const reserved = this.Bindings.Dictionary.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).ReservedObjectIds, nativeListObject(node).NodeId);
      if (reserved.Found && reserved.Value !== savedObject.Id)
        invalid12("The saved object differs from its reserved identity.");
      const saved = this.Bindings.Dictionary.ToSavedObjectDictionaryOrdinal(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, (pair) => pair[0], (pair) => pair[1]);
      const existing = this.Bindings.Dictionary.TryGetValue(saved, node.NodeId);
      if (existing.Found && !nativeDesignObjectRefEquals(nativeListObject(existing.Value).ObjectRef, savedObject))
        invalid12("The persisted object identity changed during execution replay.");
      saved.set(node.NodeId, new NativeDesignPlanSaveResult(runId2, savedObject, summary ?? (existing.Value?.RunId === runId2 ? existing.Value.Summary : null)));
      if (node.Kind === "datalist-plan") {
        if (listExecution === null) {
          const receipt = this.Bindings.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId)?.SavedDefinition;
          listExecution = receipt == null ? null : NativeDataListDesignPlanProgressCore.ReadObjectResult(receipt, this.Bindings.ListProgressPrimitives);
        }
        if (listExecution !== null) {
          if (listExecution.ListId !== savedObject.Id)
            invalid12("The saved List identity differs from its execution result.");
          for (const [key2, value] of NativeDataListDesignPlanProgressCore.WorkflowResults(tree, node, listExecution, this.Bindings.ListProgressPrimitives)) {
            const identity2 = new NativeDesignObjectRef("workflow", value), prior = this.Bindings.Dictionary.TryGetValue(saved, key2);
            if (prior.Found && !nativeDesignObjectRefEquals(nativeListObject(prior.Value).ObjectRef, identity2))
              invalid12("A saved nested Workflow changed identity during replay.");
            saved.set(key2, new NativeDesignPlanSaveResult(runId2, identity2));
          }
        } else if (anyNativeListSequence(tree.Nodes, (child3) => nativeListObject(child3).ParentNodeId === node.NodeId && nativeListObject(child3).Kind === "workflow-plan"))
          invalid12("Nested Workflow progress requires the saved List execution result.");
      }
      let updated = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Execution: { ...nativeListObject(nativeListObject(tree.Revision).Execution), ActiveRootRunId: context.Task.RunId, SavedObjects: saved } }, tree.Nodes);
      updated = new NativeDesignPlanTree({ ...nativeListObject(updated.Revision), Execution: { ...nativeListObject(nativeListObject(updated.Revision).Execution), Status: this.Bindings.AppExecution.IsComplete(updated) ? "Completed" : "Running" } }, updated.Nodes);
      if (await store.TrySaveAsync(updated, nativeListObject(tree.Revision).VersionNo, cancellationToken))
        return;
    }
    invalid12("Saved object progress could not be committed.");
  }
  static RequiredSaveNodes(tree) {
    return filterSequence(this.RequiredExecutionNodes(tree), (node) => !nativeListObject(nativeListObject(node).Contract).DeleteConnection);
  }
  static RequiredExecutionNodes(tree) {
    return filterSequence(nativeListObject(tree).Nodes, (node) => nativeListObject(node).Kind !== "app-plan" && NativeBusinessChatDomains.ResolveKind(nativeListObject(node).PlannerAgentType) !== null);
  }
};

// dist/runtime/native-approved-plan-retry-identity.js
var NativeApprovedPlanRetryIdentity = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  async MatchesAsync(contexts, registry, source2, userId, currentContext, cancellationToken) {
    if (nativeListObject(source2).RunAsUserId !== userId)
      return false;
    const record4 = await nativeListObject(contexts).GetAsync(source2.TenantId, source2.RunId, cancellationToken);
    if (record4 === null)
      return false;
    const original = nativeListObject(registry).Deserialize(source2, record4);
    if (!(original instanceof NativeChatAgentContext))
      return false;
    const previousContext = nativeListObject(original.Requirements).Context;
    if (source2.AgentType !== "AppChatAgent" && !this.HasApplicationScope(previousContext) && !this.HasApplicationScope(currentContext))
      return true;
    try {
      const previousScope = getRequiredApplicationScope(previousContext), currentScope = getRequiredApplicationScope(currentContext);
      return nativeApplicationScopeEquals(previousScope, currentScope);
    } catch (error2) {
      if (error2 instanceof NativeApplicationScopeValidationError || this.Primitives.ExceptionIs(error2, "AIBuilderValidationException"))
        return false;
      throw error2;
    }
  }
  HasApplicationScope(context) {
    return nativeListObject(context).has("appID") || context.has("appId") || context.has("listSetID") || context.has("listSetId");
  }
};

// dist/runtime/native-approved-plan-execution-recovery.js
var restoredPlanType = { kind: "object", name: "System.Object", members: [
  { name: "title", type: { kind: "string" } },
  { name: "markdown", type: { kind: "string" } }
] };
var NativeApprovedPlanExecutionRecoveryRuntime = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async RestoreAsync(context, reference2, cancellationToken) {
    const store = this.Bindings.ExecutionStore(context);
    if (store === null)
      return null;
    const contexts = this.Bindings.AgentContextStore(context);
    if (contexts === null)
      return null;
    if (this.Bindings.DesignPlans(context) === null || !(this.Bindings.AgentContext(context).Current instanceof NativeChatAgentContext))
      return null;
    const chatId = this.Bindings.Task(context).ChatId;
    if (chatId === null || this.Bindings.Task(context).ParentRunId !== null)
      return null;
    if ((await this.CurrentRoot(store, this.Bindings.Task(context).TenantId, chatId, cancellationToken))?.RunId !== this.Bindings.Task(context).RunId)
      return null;
    const current = await this.CurrentPlan(store, this.Bindings.Task(context).TenantId, chatId, cancellationToken);
    if (current?.Status !== NativePlanConfirmationStatus.Approved)
      return null;
    const executionStatus = current.ExecutionStatus;
    if (executionStatus !== NativePlanExecutionStatus.Failed && executionStatus !== NativePlanExecutionStatus.Running || current.RootPlanRef === null || reference2 !== null && !nativePlanRefEquals(current.RootPlanRef, reference2))
      return null;
    reference2 = current.RootPlanRef;
    const tree = await this.Bindings.DesignPlans(context).GetAsync(this.Bindings.Task(context).TenantId, reference2.RevisionId, cancellationToken);
    if (tree === null || nativeListObject(tree.Revision).TenantId !== this.Bindings.Task(context).TenantId || nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Approved || nativeListObject(tree.Revision).CardMessageId !== current.CardMessageId || nativeListObject(tree.Revision).ApprovedByUserId !== this.Bindings.Task(context).RunAsUserId || !this.Bindings.AppExecution.MatchesScope(context, tree, reference2, current))
      return null;
    this.Bindings.Validator.ValidateFrozen(tree);
    const restoredPlan = new NativeJsonElement(serializeNativeJson({ title: current.Title, markdown: current.Markdown }, restoredPlanType, "default"));
    if (current.ExecutionStatus === NativePlanExecutionStatus.Running) {
      if (nativeListObject(nativeListObject(tree.Revision).Execution).Status !== "Failed")
        return null;
      const pendingPlan = this.Bindings.AgentContext(context).Current.Plan;
      if (pendingPlan === null || !elementEquals(pendingPlan, restoredPlan))
        return null;
    }
    const tasks = await store.GetTasksByChatAsync(this.Bindings.Task(context).TenantId, chatId, cancellationToken);
    if (anyNativeListSequence(tasks, (task) => nativeListObject(task).RunId !== this.Bindings.Task(context).RunId && !this.Terminal(nativeListObject(task).Status)))
      return null;
    const candidates = Array.from(filterSequence(tasks, (task) => nativeListObject(task).RunId !== this.Bindings.Task(context).RunId && nativeListObject(task).ParentRunId === null && nativeListObject(task).AgentType === this.Bindings.Task(context).AgentType && nativeListObject(task).RunAsUserId === this.Bindings.Task(context).RunAsUserId && this.Terminal(nativeListObject(task).Status)));
    const ordered = candidates.map((source2) => ({ Source: source2, RunId: nativeListObject(source2).RunId }));
    ordered.sort((left, right) => left.RunId === right.RunId ? 0 : left.RunId > right.RunId ? -1 : 1);
    for (const candidate3 of ordered) {
      const source2 = nativeListObject(candidate3.Source);
      const checkpoint = await store.GetCheckpointAsync(this.Bindings.Task(context).TenantId, source2.RunId, cancellationToken);
      const approved = NativeTaskRuntimeStateAccessor.Create(checkpoint?.StateData ?? null, this.Bindings.RuntimeStateSerializer).GetPlanConfirmation();
      if (approved?.Status !== NativePlanConfirmationStatus.Approved || approved.CardMessageId !== current.CardMessageId || approved.Revision !== current.Revision || approved.DesignRevisionId !== current.DesignRevisionId || !nativePlanRefEquals(approved.RootPlanRef, reference2))
        continue;
      if (!await this.Bindings.RetryIdentity.MatchesAsync(contexts, this.Bindings.ContextRegistry(context), source2, this.Bindings.Task(context).RunAsUserId, this.Bindings.RunContext(context), cancellationToken))
        return null;
      const plan2 = await store.GetPlanAsync(this.Bindings.Task(context).TenantId, source2.PlanId, cancellationToken);
      if (plan2 === null || plan2.ChatId !== chatId)
        return null;
      const shared = NativeSharedResourceData.Parse(plan2.SharedResourceData, this.Bindings.SharedJson);
      try {
        if (nativeListObject(shared.Resources).length > 0) {
          const scope2 = getRequiredApplicationScope(this.Bindings.RunContext(context));
          if (anyNativeListSequence(shared.Resources, (resource) => !nativeApplicationScopeEquals(nativeListObject(resource).Scope, scope2)))
            return null;
        }
      } catch (error2) {
        if (error2 instanceof NativeApplicationScopeValidationError || this.Bindings.Primitives.ExceptionIs(error2, "AIBuilderValidationException"))
          return null;
        throw error2;
      }
      if (!this.Bindings.Primitives.PlanConfirmationEquals(await this.CurrentPlan(store, this.Bindings.Task(context).TenantId, chatId, cancellationToken), current) || (await this.CurrentRoot(store, this.Bindings.Task(context).TenantId, chatId, cancellationToken))?.RunId !== this.Bindings.Task(context).RunId)
        return null;
      await this.Bindings.SharedResources(context).RegisterAsync(shared.Resources, cancellationToken);
      const restored = { ...current, ExecutionStatus: NativePlanExecutionStatus.Running };
      await this.Bindings.AgentContext(context).SetPlanAsync(restoredPlan, null, cancellationToken);
      await this.SaveCurrentPlan(store, this.Bindings.Task(context).TenantId, chatId, restored, cancellationToken);
      this.Bindings.RuntimeState(context).SetPlanConfirmation(restored);
      return restored;
    }
    return null;
  }
  Terminal(status) {
    return status === NativeTaskStatus.Completed || status === NativeTaskStatus.Failed || status === NativeTaskStatus.Cancelled;
  }
  /** Original interface defaults are invoked only after the call's actual arguments have been evaluated. */
  CurrentRoot(store, tenantId, chatId, cancellationToken) {
    const read3 = store.GetCurrentChatRootAsync;
    if (read3 === void 0)
      throw new NativeChildRuntimeError("NotSupportedException", "The execution store must implement Chat root Slot lookup before user Chat runs are enabled.");
    return read3.call(store, tenantId, chatId, cancellationToken);
  }
  CurrentPlan(store, tenantId, chatId, cancellationToken) {
    const read3 = store.GetCurrentChatPlanAsync;
    return read3 === void 0 ? Promise.resolve(null) : read3.call(store, tenantId, chatId, cancellationToken);
  }
  SaveCurrentPlan(store, tenantId, chatId, plan2, cancellationToken) {
    const save = store.SaveCurrentChatPlanAsync;
    if (save === void 0)
      throw new NativeChildRuntimeError("NotSupportedException", "The execution store must implement Chat-scoped Plan persistence before user-confirmed planning is enabled.");
    return save.call(store, tenantId, chatId, plan2, cancellationToken);
  }
};

// dist/runtime/native-business-resource-baselines.js
function invalid13(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeBusinessResourceBaselines = class {
  Validator;
  Bindings;
  Dependencies;
  RevisionInputs;
  constructor(Validator, Bindings, Dependencies) {
    this.Validator = Validator;
    this.Bindings = Bindings;
    this.Dependencies = Dependencies;
    this.RevisionInputs = new NativeDesignPlanRevisionInputs(Validator);
  }
  GetStore(context) {
    return nativeListObject(context).DesignPlans ?? (() => {
      throw new NativeChildRuntimeError("InvalidOperationException", "The host has not enabled design plan persistence.");
    })();
  }
  async SaveTreeAsync(context, tree, ct) {
    if (!await this.GetStore(context).TrySaveAsync(tree, nativeListObject(nativeListObject(tree).Revision).VersionNo, ct))
      invalid13("The plan changed concurrently. Retry with current state.");
  }
  async LoadPreviousAsync(context, current, ct) {
    const revisionId = nativeListObject(nativeListObject(current).Revision).BasedOnRevisionId;
    if (revisionId === null)
      return null;
    const previous = await this.GetStore(context).GetAsync(nativeListObject(context.Task).TenantId, revisionId, ct) ?? invalid13("The previous design revision is unavailable.");
    if (nativeListObject(previous.Revision).TenantId !== current.Revision.TenantId || previous.Revision.ChatId !== current.Revision.ChatId || previous.Revision.EntryAgentType !== current.Revision.EntryAgentType)
      invalid13("The previous design revision belongs to a different planning scope.");
    const recovery = nativeListObject(current.Revision.Generation), prior = nativeListObject(previous.Revision.Generation);
    if (recovery.RecoverySourceVersion != null && (previous.Revision.VersionNo !== recovery.RecoverySourceVersion || previous.Revision.Status !== NativeDesignPlanStatus.Draft || (prior.AppRecoveryScope ?? null) !== (recovery.AppRecoveryScope ?? null) || prior.RootRunId !== (recovery.RecoverySourceRootRunId ?? recovery.RootRunId)))
      invalid13("The source draft changed after recovery started. Submit a new plan.");
    return previous;
  }
  ReadDataListDefinition(definition) {
    return this.Bindings.Serialization.Deserialize(definition, this.Bindings.DefinitionTypes.DataList, nativeDesignPlanJsonPolicy) ?? invalid13("The fixed Data List definition is invalid.");
  }
  ReadWorkflowPermissionsAsync(context, tree, node, ct) {
    return this.ReadPermissionsAsync(context, tree, node, ct);
  }
  ReadDataListPermissionsAsync(context, tree, node, ct) {
    return this.ReadPermissionsAsync(context, tree, node, ct);
  }
  ReadComponentPermissionsAsync(context, tree, node, ct) {
    return this.ReadPermissionsAsync(context, tree, node, ct);
  }
  async ReadPermissionsAsync(context, tree, node, ct) {
    let section;
    switch (nativeListObject(node).PlannerAgentType) {
      case NativeDesignPlanAgentTypes.DataList:
      case NativeDesignPlanAgentTypes.DocumentLibrary:
        section = "datalist-permissions";
        break;
      case NativeDesignPlanAgentTypes.ApprovalWorkflow:
        section = "workflow-permissions";
        break;
      case NativeDesignPlanAgentTypes.Dashboard:
      case NativeDesignPlanAgentTypes.DataReport:
      case NativeDesignPlanAgentTypes.FormReport:
        section = "component-permissions";
        break;
      default:
        invalid13("Permissions belong to the assigned resource Planner.");
    }
    const root = await this.ResolveAsync(context, tree, node, ct) ?? invalid13("A new resource has no existing permissions baseline.");
    const find2 = (source2) => {
      const values = nativeListObject(nativeListObject(source2).Revision).Baselines;
      return values === null ? null : this.Validator.Bindings.Query.SingleOrDefault(values, (item) => {
        const value = nativeListObject(item);
        return this.SameRef(value.ResourceRef, root.ResourceRef) && value.ApplicationSection === section && value.AppId === root.AppId && value.ListSetId === root.ListSetId;
      });
    };
    const existing = find2(tree);
    if (existing !== null)
      return existing;
    if (nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Draft)
      invalid13("Only draft plans may capture a permission baseline.");
    const previous = await this.LoadPreviousAsync(context, tree, ct);
    let prior = previous === null ? null : find2(previous);
    if (prior === null && nativeListObject(nativeListObject(node.Contract).Baseline).OwnerRevisionId !== tree.Revision.RevisionId) {
      const owner = await this.GetStore(context).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(node.Contract.Baseline).OwnerRevisionId, ct) ?? invalid13("The Workflow baseline owner is unavailable.");
      prior = find2(owner);
    }
    let definition;
    if (prior !== null)
      definition = prior.Definition;
    else {
      const host = nativeListObject(context.HostServices).AppResources ?? invalid13("Resource permission queries are unavailable.");
      if (section === "component-permissions") {
        const target2 = this.Dependencies.Permissions.Component.Target(context, node.Kind, nativeListObject(root.ResourceRef).Id);
        definition = this.Serialize(await this.Dependencies.Permissions.Component.ReadAsync(host, target2, ct), "ComponentPermissionSnapshot");
      } else if (section === "datalist-permissions") {
        const list = this.ReadDataListDefinition(root.Definition);
        definition = this.Serialize(await this.Dependencies.Permissions.DataList.ReadAsync(host, this.Dependencies.Permissions.DataList.Target(context, list), ct), "ComponentPermissionSnapshot");
      } else {
        const workflow = this.Bindings.Serialization.Deserialize(root.Definition, this.Bindings.DefinitionTypes.Workflow, "context") ?? invalid13("The fixed Workflow definition is invalid.");
        const target2 = await this.Dependencies.Permissions.Workflow.ResolveTargetAsync(context, workflow.Key, ct);
        definition = this.Serialize(await this.Dependencies.Permissions.Workflow.ReadAsync(host, target2, ct), "WorkflowPermissions");
      }
    }
    const baseline = {
      ...root,
      BaselineId: nativeListObject(context.IdGenerator).NextStringId(),
      ApplicationSection: section,
      Definition: definition.clone(),
      ContentHash: this.Bindings.Integrity.Hash(definition),
      CapturedAt: prior?.CapturedAt ?? this.Bindings.Clock.UtcNow()
    };
    tree = this.AddBaseline(tree, baseline);
    this.Bindings.Integrity.Validate(tree, this.Validator.Bindings.Query);
    await this.SaveTreeAsync(context, tree, ct);
    return baseline;
  }
  async ReadApplicationSectionAsync(context, tree, node, section, ct) {
    if (nativeListObject(node).PlannerAgentType !== NativeDesignPlanAgentTypes.App || node.ParentNodeId !== null || !AppSettingsHasSection(section))
      invalid13("Application classifications belong to the root application Planner.");
    const root = await this.ResolveAsync(context, tree, node, ct) ?? invalid13("The application has no fixed existing baseline.");
    const find2 = (source2) => nativeListObject(nativeListObject(source2).Revision).Baselines === null ? null : this.Validator.Bindings.Query.SingleOrDefault(source2.Revision.Baselines, (value) => this.SameRef(nativeListObject(value).ResourceRef, root.ResourceRef) && value.ApplicationSection === section);
    const existing = find2(tree);
    if (existing !== null)
      return existing;
    if (nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Draft)
      invalid13("Only a draft application plan may capture a new classification baseline.");
    const owner = nativeListObject(nativeListObject(node.Contract).Baseline).OwnerRevisionId === tree.Revision.RevisionId ? tree : await this.GetStore(context).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(node.Contract.Baseline).OwnerRevisionId, ct) ?? invalid13("The application baseline owner is unavailable.");
    const prior = find2(owner), sectionNode = { ...node, Kind: "app-" + (section ?? "") + "-plan" };
    const definition = prior?.Definition ?? await this.ReadCurrentAsync(context, sectionNode, root.ResourceRef, ct);
    const baseline = {
      ...root,
      BaselineId: nativeListObject(context.IdGenerator).NextStringId(),
      ApplicationSection: section,
      Definition: definition.clone(),
      ContentHash: this.Bindings.Integrity.Hash(definition),
      CapturedAt: prior?.CapturedAt ?? this.Bindings.Clock.UtcNow()
    };
    tree = this.AddBaseline(tree, baseline);
    this.Bindings.Integrity.Validate(tree, this.Validator.Bindings.Query);
    await this.SaveTreeAsync(context, tree, ct);
    return baseline;
  }
  async CaptureAsync(context, tree, node, ct) {
    const target2 = NativeBusinessResourceBaselineCore.Target(tree, node);
    if (target2 !== null)
      NativeBusinessResourceBaselineCore.ValidateTarget(context, node, target2);
    if (nativeListObject(node.Contract).Baseline !== null) {
      await this.ResolveAsync(context, tree, node, ct);
      return tree;
    }
    if (target2 === null)
      return tree;
    if (nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Draft)
      invalid13("Only draft plans may capture a business baseline.");
    const previous = await this.LoadPreviousAsync(context, tree, ct), priorFacts = this.RevisionInputs.ForNode(previous, tree, node);
    let priorNode = null;
    if (priorFacts !== null) {
      for (const value of nativeListEnumerable(priorFacts.Nodes)) {
        priorNode = value;
        break;
      }
    }
    if (priorNode !== null && nativeListObject(priorNode.Contract).Baseline === null)
      invalid13("The previous update plan has no fixed baseline; submit a new update plan.");
    let reference2;
    const priorReference = priorNode === null ? null : nativeListObject(priorNode.Contract).Baseline;
    if (priorReference !== null) {
      await this.ResolveAsync(context, nativeListObject(previous), nativeListObject(priorNode), ct);
      reference2 = priorReference;
    } else {
      const scope2 = NativeBusinessResourceBaselineCore.Scope(context), values = nativeListObject(tree.Revision).Baselines;
      let existing = values === null ? null : this.Validator.Bindings.Query.SingleOrDefault(values, (value) => {
        const baseline = nativeListObject(value);
        return this.SameRef(baseline.ResourceRef, target2) && baseline.AppId === scope2.AppId && baseline.ListSetId === scope2.ListSetId && baseline.ApplicationSection === NativeAppSettingsPlanCatalog.ConfigurationSection(node, this.Validator.Bindings.Query);
      });
      if (existing === null) {
        let definition;
        if (node.PlannerAgentType === NativeDesignPlanAgentTypes.ListWorkflow && node.ParentNodeId !== null) {
          const parentId = node.ParentNodeId, parent = nativeListObject(this.Validator.Bindings.Query.Single(tree.Nodes, (value) => nativeListObject(value).NodeId === parentId));
          const parentBaseline = await this.ResolveAsync(context, tree, parent, ct) ?? invalid13("An existing list workflow requires its parent list baseline.");
          const list = this.ReadDataListDefinition(parentBaseline.Definition);
          let workflow = this.Validator.Bindings.Query.SingleOrDefault(list.Workflows, (value) => nativeListObject(value).Id === target2.Id);
          const indexJson = workflow === null ? nativeListObject(list.AdditionalProperties).get("objectIndex") : void 0;
          if (workflow === null && indexJson !== void 0) {
            const index = this.Bindings.Serialization.Deserialize(indexJson, this.Bindings.DefinitionTypes.ObjectIndex, "context") ?? invalid13("The fixed parent List index is invalid.");
            const entry = this.Validator.Bindings.Query.SingleOrDefault(index.Workflows, (item) => nativeListObject(item).WorkflowId === target2.Id) ?? invalid13("The workflow target is outside the fixed parent List index.");
            const bundle = await nativeListObject(nativeListObject(context.HostServices).DataLists).GetWorkflowBundleAsync(nativeListObject(list.ListInfo).ListId, nativeListObject(entry).MappingId, ct) ?? invalid13("The target Workflow bundle is unavailable.");
            if (nativeListObject(bundle.Workflow).Id !== target2.Id || this.Bindings.FormatInt64Invariant(nativeListObject(bundle.Mapping).ID) !== nativeListObject(entry).MappingId)
              invalid13("The Workflow bundle identity differs from the fixed parent List index.");
            workflow = bundle.Workflow;
          }
          if (workflow === null)
            invalid13("The workflow target is outside the fixed parent Data List baseline.");
          definition = this.Serialize(workflow, "Workflow");
        } else {
          definition = node.PlannerAgentType === NativeDesignPlanAgentTypes.ServicePortal && nativeListObject(node.Contract).ServicePortalSections === null ? this.Serialize(await this.Dependencies.ServicePortalBaselineReader.ReadAsync(context, ct, false) ?? invalid13("The resource is unavailable in the authenticated host scope."), "ServicePortal") : await this.ReadCurrentAsync(context, node, target2, ct);
          if (target2.Kind === "connection" && !nativeListObject(node.Contract).DeleteConnection)
            definition = this.Dependencies.ConnectionSaveVerification.RedactBaseline(definition);
        }
        const initialized = createNativeResourceBaseline({
          BaselineId: null,
          ResourceRef: null,
          TenantId: 0n,
          ChatId: 0n,
          AppId: 0,
          ListSetId: null,
          Definition: new NativeJsonElement(),
          ContentHash: null
        }, this.Bindings.Clock);
        existing = {
          ...initialized,
          BaselineId: nativeListObject(context.IdGenerator).NextStringId(),
          ResourceRef: target2,
          ApplicationSection: NativeAppSettingsPlanCatalog.ConfigurationSection(node, this.Validator.Bindings.Query),
          TenantId: nativeListObject(tree.Revision).TenantId,
          ChatId: tree.Revision.ChatId,
          AppId: scope2.AppId,
          ListSetId: scope2.ListSetId,
          Definition: definition.clone(),
          ContentHash: this.Bindings.Integrity.Hash(definition)
        };
        tree = this.AddBaseline(tree, existing);
      }
      reference2 = new NativeResourceBaselineRef(nativeListObject(tree.Revision).RevisionId, nativeListObject(existing).BaselineId, target2, nativeListObject(existing).ContentHash);
    }
    tree = assignNativeBusinessResourceBaseline(tree, node, target2, reference2);
    this.Bindings.Integrity.Validate(tree, this.Validator.Bindings.Query);
    return tree;
  }
  async ResolveAsync(context, tree, node, ct) {
    const reference2 = nativeListObject(nativeListObject(node).Contract).Baseline;
    if (reference2 === null)
      return null;
    NativeBusinessResourceBaselineCore.ValidateTarget(context, node, reference2.ResourceRef);
    const owner = reference2.OwnerRevisionId === nativeListObject(nativeListObject(tree).Revision).RevisionId ? tree : await this.GetStore(context).GetAsync(nativeListObject(context.Task).TenantId, reference2.OwnerRevisionId, ct) ?? invalid13("The resource baseline owner is unavailable.");
    const scope2 = NativeBusinessResourceBaselineCore.Scope(context), values = nativeListObject(owner.Revision).Baselines;
    const baseline = (values === null ? null : this.Validator.Bindings.Query.SingleOrDefault(values, (value) => nativeListObject(value).BaselineId === reference2.BaselineId)) ?? invalid13("The resource baseline is unavailable.");
    if (nativeListObject(tree.Revision).TenantId !== nativeListObject(context.Task).TenantId || tree.Revision.ChatId !== nativeListObject(context.Task).ChatId || nativeListObject(owner.Revision).TenantId !== tree.Revision.TenantId || owner.Revision.ChatId !== tree.Revision.ChatId || nativeListObject(baseline).TenantId !== tree.Revision.TenantId || baseline.ChatId !== tree.Revision.ChatId || baseline.AppId !== scope2.AppId || baseline.ListSetId !== scope2.ListSetId || baseline.ApplicationSection !== NativeAppSettingsPlanCatalog.ConfigurationSection(node, this.Validator.Bindings.Query) || !this.SameRef(reference2.ResourceRef, NativeBusinessResourceBaselineCore.Target(tree, node)) || !this.SameRef(baseline.ResourceRef, reference2.ResourceRef) || baseline.ContentHash !== reference2.ContentHash || baseline.ContentHash !== this.Bindings.Integrity.Hash(baseline.Definition))
      invalid13("The baseline reference belongs to another scope or its content changed.");
    return baseline;
  }
  SameRef(left, right) {
    return nativeDesignObjectRefEquals(left, right);
  }
  AddBaseline(tree, baseline) {
    return new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Baselines: [...tree.Revision.Baselines ?? [], baseline] }, tree.Nodes);
  }
  Serialize(value, type3) {
    return this.Bindings.Serialization.SerializeToElement(value, this.Bindings.DefinitionTypes[type3], "context");
  }
  async ReadCurrentAsync(context, node, target2, ct) {
    NativeBusinessResourceBaselineCore.ValidateTarget(context, node, target2);
    const serialize2 = (value, type3) => value === null ? invalid13("The resource is unavailable in the authenticated host scope.") : this.Serialize(value, type3);
    switch (target2.Kind) {
      case "workflow": {
        const workflowType = nativeListObject(node).PlannerAgentType === NativeDesignPlanAgentTypes.ScheduledWorkflow ? 3 : node.PlannerAgentType === NativeDesignPlanAgentTypes.ListWorkflow ? 1 : 2;
        const host = nativeListObject(context.HostServices).Workflows, workflow = host === null ? null : await host.GetWorkflowAsync(target2.Id, workflowType, ct);
        if ((workflow?.Id ?? null) !== target2.Id || nativeListObject(workflow).WorkflowType !== workflowType)
          invalid13("Workflow target identity or type mismatch.");
        return serialize2(workflow, "Workflow");
      }
      case "datalist": {
        const listTree = await this.GetStore(context).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(node).RevisionId, ct), host = nativeListObject(context.HostServices).DataLists;
        const list = host === null ? null : node.PlannerAgentType === NativeDesignPlanAgentTypes.DataListField ? await readNativeListFieldProjection(host, target2.Id, ct) : await this.Dependencies.DataListObjectExecution.LoadProjectionAsync(context, listTree, node, target2.Id, ct);
        if ((list === null ? null : nativeListObject(list.ListInfo).ListId) !== target2.Id)
          invalid13("Data List target identity mismatch.");
        if (node.PlannerAgentType === NativeDesignPlanAgentTypes.DocumentLibrary && nativeListObject(nativeListObject(list).ListInfo).Type !== 16 || node.PlannerAgentType === NativeDesignPlanAgentTypes.DataList && nativeListObject(nativeListObject(list).ListInfo).Type !== 1)
          invalid13("Data List target type mismatch.");
        return serialize2(list, "DataList");
      }
      case "dashboard": {
        const host = nativeListObject(context.HostServices).Dashboards, page = host === null ? null : await host.GetDashboardAsync(target2.Id, ct);
        if ((page?.LayoutId ?? null) !== target2.Id)
          invalid13("Dashboard target identity mismatch.");
        return serialize2(page, "Dashboard");
      }
      case "formreport": {
        const host = nativeListObject(context.HostServices).FormReports, report = host === null ? null : await host.GetFormReportAsync(target2.Id, ct);
        if ((report === null ? null : nativeListObject(report.FormReport).Id) !== target2.Id)
          invalid13("Form Report target identity mismatch.");
        return serialize2(report, "FormReport");
      }
      case "datareport": {
        const host = nativeListObject(context.HostServices).DataReports, report = host === null ? null : await host.GetDataReportAsync(target2.Id, ct);
        if ((report === null ? null : nativeListObject(report.DataReport).Id) !== target2.Id)
          invalid13("Data Report target identity mismatch.");
        return serialize2(report, "DataReport");
      }
      case "knowledge": {
        const host = nativeListObject(context.HostServices).Knowledge, value = host === null ? null : await host.GetKnowledgeAsync(target2.Id, ct);
        if ((value === null ? null : this.Bindings.FormatInt64Invariant(value.ID)) !== target2.Id)
          invalid13("Knowledge target identity mismatch.");
        return serialize2(value, "Knowledge");
      }
      case "connection": {
        const host = nativeListObject(context.HostServices).AppResources, connections = host === null ? [] : await host.GetAppConnectionsAsync(ct);
        const matches6 = [...filterSequence(connections, (item) => this.Bindings.FormatInt64Invariant(nativeListObject(item).ID) === target2.Id)];
        if (matches6.length !== 1)
          invalid13("Connection target is missing or duplicated in the host inventory.");
        return serialize2(nativeListObject(matches6[0]), "Connection");
      }
      case "custom-service": {
        const host = nativeListObject(context.HostServices).CustomServices, value = host === null ? null : await host.GetCustomServiceAsync(target2.Id, ct);
        if ((value === null ? null : this.Bindings.FormatInt64Invariant(value.ID)) !== target2.Id)
          invalid13("Custom Service target identity mismatch.");
        return serialize2(value, "CustomService");
      }
      case "akagent": {
        const host = nativeListObject(context.HostServices).AIAgents, value = host === null ? null : await host.GetAgentAsync(target2.Id, ct), scope2 = NativeBusinessResourceBaselineCore.Scope(context);
        if ((value === null ? null : this.Bindings.FormatInt64Invariant(value.ID)) !== target2.Id || nativeListObject(value).AppId !== null && nativeListObject(value).AppId !== scope2.AppId || nativeListObject(value).ListSetId !== null && nativeListObject(value).ListSetId !== scope2.ListSetId)
          invalid13("AI Agent target identity or application scope mismatch.");
        return serialize2(value, "AkAgent");
      }
      case "service-portal":
        return serialize2(await this.Dependencies.ServicePortalBaselineReader.ReadAsync(context, ct), "ServicePortal");
      case "application": {
        const scope2 = NativeBusinessResourceBaselineCore.Scope(context);
        if (target2.Id !== scope2.AppCategory)
          invalid13("Application target scope mismatch.");
        const host = nativeListObject(context.HostServices).AppResources ?? invalid13("Application queries are unavailable."), app = await host.GetAppAsync(ct);
        if ((app === null ? null : this.Bindings.FormatInt64Invariant(app.ID)) !== scope2.ListSetId)
          invalid13("Application baseline belongs to another host scope.");
        switch (NativeAppSettingsPlanCatalog.ConfigurationSection(node, this.Validator.Bindings.Query)) {
          case "user-groups":
            return serialize2({ Groups: await host.GetAppGroupsAsync(ct) }, "Groups");
          case "metadata":
            return serialize2({ Metadata: await host.GetAppMetadatasAsync(ct) }, "Metadata");
          case "tags":
            return serialize2({ Tags: await host.GetAppTagsAsync(ct) }, "Tags");
          case "styles":
            return serialize2({ Themes: await host.GetAppThemesAsync(ct) }, "Themes");
          default:
            return serialize2(app, "Application");
        }
      }
      default:
        return invalid13("This resource domain has no baseline adapter.");
    }
  }
};
function AppSettingsHasSection(section) {
  for (const domain of NativeAppSettingsPlanCatalog.All)
    if (nativeListObject(domain).Section === section)
      return true;
  return false;
}

// dist/runtime/native-workflow-report-source.js
function validateNativeWorkflowReportSource(source2, workflow) {
  if (workflow.Key !== source2.WorkflowKey)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow key does not match the approved Form Report source.");
  const variables = workflow.DefinitionJson?.Variables;
  if (variables == null)
    throw new NativeChildRuntimeError("InvalidDataException", "The saved Workflow variables are missing.");
  const value = new NativeJsonElement(serializeNativeJson(variables, nativeWorkflowVariablesJsonType, "context"));
  NativeFormReportPlanCompletionCore.RequireDeclaredWorkflowFields(value, source2.Fields ?? []);
}

// dist/runtime/native-business-resource-execution.js
function invalid14(message2, inner) {
  const error2 = new NativeChildRuntimeError("InvalidDataException", message2);
  if (inner !== void 0)
    error2.cause = inner;
  throw error2;
}
var NativeBusinessResourceExecution = class {
  Baselines;
  Bindings;
  Dependencies;
  Core;
  SharedResources;
  constructor(Baselines, Bindings, Dependencies) {
    this.Baselines = Baselines;
    this.Bindings = Bindings;
    this.Dependencies = Dependencies;
    this.Core = new NativeBusinessResourceExecutionCore(Baselines.Validator, Bindings.Dictionary, Bindings.Numbers);
    this.SharedResources = new NativeSharedResourceExecution(this);
  }
  OperationId(tenantId, tree, reference2, operation4) {
    return this.Core.OperationId(tenantId, tree, reference2, operation4);
  }
  OperationIdForReference(tenantId, reference2, operation4) {
    return nativeBusinessResourceOperationId(tenantId, reference2, operation4, this.Bindings.Numbers);
  }
  async SavedOperationIdAsync(context, reference2, ct) {
    const tree = await this.LoadTree(context, reference2, ct), node = this.Baselines.Validator.Resolve(tree, reference2);
    return this.Bindings.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, nativeListObject(node).NodeId)?.OperationId ?? invalid14("The saved resource operation is unavailable.");
  }
  async ReplayAsync(context, reference2, ct) {
    const tree = await this.LoadTree(context, reference2, ct);
    return await this.ReplayForNodeAsync(context, tree, this.Baselines.Validator.Resolve(tree, reference2), ct);
  }
  async ReplayForNodeAsync(context, tree, node, ct) {
    const dictionary6 = this.Bindings.Dictionary;
    const conflict = dictionary6.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, nativeListObject(node).NodeId);
    if (conflict.found && nativeListObject(conflict.value).Phase === "Conflict")
      return NativeToolExecutionResult.Reject("resource_baseline_conflict", "The resource update was rejected without writing. Create and approve a new plan from the current resource.");
    const pendingLookup = dictionary6.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId);
    const prepared2 = pendingLookup.value;
    if (prepared2?.Phase === "Prepared" && prepared2.ResourceRef?.Kind === "workflow" && prepared2.PreparedDefinition !== null && node.Contract?.WorkflowReportSource) {
      try {
        const workflow = this.Deserialize(prepared2.PreparedDefinition, this.Baselines.Bindings.DefinitionTypes.Workflow) ?? invalid14("The prepared Workflow definition is missing.");
        validateNativeWorkflowReportSource(node.Contract.WorkflowReportSource, workflow);
      } catch (error2) {
        if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "InvalidDataException" || error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException")
          return NativeToolExecutionResult.Reject("workflow_report_source_revision_required", "The prepared Workflow request cannot satisfy the approved Form Report bindings. " + error2.message + " Create and approve a new plan for the affected Workflow and Form Report before retrying.", { retryable: false });
        throw error2;
      }
    }
    if (pendingLookup.found && (nativeListObject(pendingLookup.value).Phase === "Saving" || nativeListObject(pendingLookup.value).Phase === "Unknown") && nativeListObject(pendingLookup.value).PreparedDefinition !== null) {
      let pending = nativeListObject(pendingLookup.value);
      const prepared3 = pending.PreparedDefinition;
      try {
        let current = await this.Baselines.ReadCurrentAsync(context, node, pending.ResourceRef, ct);
        if (!await this.EquivalentAsync(context, node, current, prepared3, false, ct))
          return NativeToolExecutionResult.Reject("resource_save_outcome_unknown", "The previous save could not be verified; no save was repeated.");
        if (node.PlannerAgentType === NativeDesignPlanAgentTypes.Connection)
          current = await this.Dependencies.ConnectionSaveVerification.RedactDefinitionAsync(context, node, current, ct);
        pending = { ...pending, Phase: "Saved", SavedDefinition: current, Verification: "ReadVerified" };
        await this.Persist(context, pending.PlanRef, pending, ct);
        tree = await this.LoadTree(context, pending.PlanRef, ct);
      } catch (error2) {
        if (this.Cancelled(error2, ct) || this.Bindings.Exceptions.Is(error2, "OutOfMemoryException"))
          throw error2;
        this.LogOperationFailure(context, pending.PlanRef, pending.OperationId, pending.ResourceRef, "ReplayRecovery", error2);
        return NativeToolExecutionResult.Reject("resource_save_outcome_unknown", "The previous save could not be verified; no save was repeated.");
      }
    }
    let needsProgressRegistration = false;
    const savedLookup = dictionary6.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, node.NodeId);
    let saved = savedLookup.value;
    if (!savedLookup.found) {
      const lookup = dictionary6.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId);
      if (!lookup.found || nativeListObject(lookup.value).Phase !== "Saved" || nativeListObject(lookup.value).ResourceRef === null)
        return null;
      saved = new NativeDesignPlanSaveResult(nativeListObject(lookup.value).RunId, nativeListObject(lookup.value).ResourceRef);
      needsProgressRegistration = true;
    }
    const reference2 = dictionary6.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId)?.PlanRef ?? createNativePlanRef(node.RevisionId, node.NodeId);
    const permissions = nativeListObject(node.Contract).WorkflowPermissions !== null ? await this.Baselines.Dependencies.Permissions.Workflow.EnsureAsync(context, reference2, ct) : node.Kind === "datalist-plan" ? await this.Baselines.Dependencies.Permissions.DataList.EnsureAsync(context, reference2, ct) : node.Contract.ComponentPermissions !== null ? await this.Baselines.Dependencies.Permissions.Component.EnsureAsync(context, reference2, ct) : null;
    const id3 = this.OperationId(nativeListObject(context.Task).TenantId, tree, reference2, NativeAppExecutionPlan.Target(tree, node) === null ? "create" : "update");
    let workflowKey = null, targetKey2 = nativeListObject(nativeListObject(saved).ObjectRef).Id;
    const portalReceipt = nativeListObject(saved).ObjectRef.Kind === "service-portal" ? dictionary6.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId) : null;
    if (portalReceipt?.found && nativeListObject(portalReceipt.value).SavedDefinition !== null) {
      const definition = nativeListObject(portalReceipt.value).SavedDefinition;
      if (definition.tryGetProperty("Portal") === void 0)
        targetKey2 = this.Deserialize(definition, this.Bindings.ServicePortalExecutionResultType)?.Name ?? targetKey2;
      else {
        const portal = this.Deserialize(definition, this.Baselines.Bindings.DefinitionTypes.ServicePortal);
        targetKey2 = (portal === null ? null : nativeListObject(portal.Portal).Name) ?? targetKey2;
      }
    }
    const workflowReceipt = nativeListObject(saved).ObjectRef.Kind === "workflow" ? dictionary6.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId) : null;
    if (workflowReceipt?.found && nativeListObject(workflowReceipt.value).SavedDefinition !== null)
      workflowKey = this.Deserialize(nativeListObject(workflowReceipt.value).SavedDefinition, this.Baselines.Bindings.DefinitionTypes.Workflow)?.Key ?? null;
    await this.SharedResources.RegisterAsync(context, node, nativeListObject(nativeListObject(saved).ObjectRef), id3, ct, dictionary6.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId)?.SavedDefinition ?? null);
    if (needsProgressRegistration)
      await this.Dependencies.DesignPlanProgress.RecordSavedAsync(context, reference2, nativeListObject(nativeListObject(saved).ObjectRef), nativeListObject(saved).RunId, ct);
    const publication2 = await this.Dependencies.BusinessResourcePublication.PublishAsync(context, reference2, ct);
    const definitionSaved = dictionary6.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId)?.Verification !== NativeCopilotDeploymentExecutionCore.ExistingSourceVerification;
    const listResult = node.Kind === "datalist-plan" ? dictionary6.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId)?.SavedDefinition ?? null : null;
    const listExecution = listResult === null ? null : NativeDataListDesignPlanProgressCore.ReadObjectResult(listResult, this.Bindings.ListProgressPrimitives);
    const portalResult = nativeListObject(saved).ObjectRef.Kind === "service-portal" ? dictionary6.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId)?.SavedDefinition ?? null : null;
    const portalExecution = portalResult !== null && portalResult.tryGetProperty("Portal") === void 0 ? this.Deserialize(portalResult, this.Bindings.ServicePortalExecutionResultType) : null;
    const alreadyMatches = portalExecution?.Outcome === "already_matches";
    return NativeToolExecutionResult.Ok({
      saved: !alreadyMatches,
      definitionSaved: definitionSaved && !alreadyMatches,
      status: "completed",
      replayed: true,
      workflowKey,
      executionResult: listExecution ?? portalExecution,
      sampleRecordIds: listExecution === null ? null : [...mapNativeListSequence(filterSequence(listExecution.SavedObjects, (item) => nativeListObject(item).Kind === NativeDataListObjectKind.SampleRecords), (item) => nativeListObject(item).ObjectId)],
      permissions,
      publication: publication2,
      resourceRef: nativeListObject(saved).ObjectRef,
      operationId: id3,
      targetKey: targetKey2,
      workflowId: nativeListObject(saved).ObjectRef.Kind === "workflow" ? nativeListObject(saved).ObjectRef.Id : null,
      runId: this.Baselines.Bindings.FormatInt64Invariant(nativeListObject(saved).RunId)
    });
  }
  async ResumePreparedAsync(context, tree, node, type3, identity2, save, ct) {
    const replay = await this.ReplayForNodeAsync(context, tree, node, ct);
    if (replay !== null)
      return replay;
    const lookup = this.Bindings.Dictionary.TryGetValue(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, nativeListObject(node).NodeId);
    if (!lookup.found || nativeListObject(lookup.value).Phase !== "Prepared" || nativeListObject(lookup.value).PreparedDefinition === null)
      return null;
    const operation4 = nativeListObject(lookup.value), definition = this.Deserialize(operation4.PreparedDefinition, type3) ?? invalid14("Prepared resource definition is invalid.");
    const saved = await this.SaveAsync(context, operation4.PlanRef, definition, type3, identity2, save, ct);
    if (node.Kind === "datalist-plan" || nativeListObject(node.Contract).WorkflowPermissions !== null)
      return await this.ReplayAsync(context, operation4.PlanRef, ct);
    await this.Dependencies.DesignPlanProgress.RecordSavedAsync(context, operation4.PlanRef, identity2(saved), operation4.RunId, ct);
    return await this.ReplayAsync(context, operation4.PlanRef, ct);
  }
  async BaselineAsync(context, tree, node, type3, ct) {
    const baseline = await this.Baselines.ResolveAsync(context, tree, node, ct);
    if (baseline !== null && this.Baselines.Bindings.Serialization.TypeEquals(type3, this.Baselines.Bindings.DefinitionTypes.DataList))
      return this.Baselines.ReadDataListDefinition(baseline.Definition);
    return baseline === null ? null : this.Baselines.Bindings.Serialization.Deserialize(baseline.Definition, type3, nativeDesignPlanJsonPolicy) ?? invalid14("The approved business baseline is invalid.");
  }
  async RegisterExistingCopilotAsync(context, reference2, resource, definition, ct) {
    const tree = await this.LoadTree(context, reference2, ct), node = this.Baselines.Validator.Resolve(tree, reference2);
    if (!nativeDesignObjectRefEquals(NativeAppExecutionPlan.Target(tree, node), resource) || !NativeCopilotDeploymentExecutionCore.IsDeploymentOnly(tree, node))
      invalid14("Only a deployment-only plan may bind an existing Copilot without saving.");
    if (this.Bindings.Dictionary.ContainsKey(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId))
      invalid14("An existing definition operation must be recovered before deployment.");
    await this.SharedResources.ValidateBeforeSaveAsync(context, node, resource, ct);
    const operationId = this.OperationIdForReference(nativeListObject(context.Task).TenantId, reference2, "update"), hash3 = contentDigest(definition.getRawText());
    await this.Persist(context, reference2, createNativeDesignPlanOperationRecord({
      OperationId: operationId,
      PlanRef: reference2,
      Phase: "Saved",
      RunId: nativeListObject(context.Task).RunId,
      ResourceRef: resource,
      RequestHash: hash3,
      SavedDefinition: definition,
      Verification: NativeCopilotDeploymentExecutionCore.ExistingSourceVerification
    }), ct);
  }
  async SaveAsync(context, reference2, definition, type3, identity2, save, ct, readCurrent = null, retainPreparedDefinition = true) {
    const tree = await this.LoadTree(context, reference2, ct), node = this.Baselines.Validator.Resolve(tree, reference2);
    const prior = this.Bindings.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, nativeListObject(node).NodeId);
    reference2 = prior?.PlanRef ?? createNativePlanRef(node.RevisionId, node.NodeId);
    const operationId = prior?.OperationId ?? this.OperationIdForReference(nativeListObject(context.Task).TenantId, reference2, NativeAppExecutionPlan.Target(tree, node) === null ? "create" : "update");
    if (prior !== null) {
      if (prior.Phase === "Saved" && prior.SavedDefinition !== null) {
        const replayed = this.Deserialize(prior.SavedDefinition, type3) ?? invalid14("Saved operation receipt is invalid.");
        await this.SharedResources.RegisterAsync(context, node, identity2(replayed), operationId, ct, prior.SavedDefinition);
        return replayed;
      }
      if (prior.PreparedDefinition !== null)
        definition = this.Deserialize(prior.PreparedDefinition, type3) ?? invalid14("Prepared save is invalid.");
      if (prior.PreparedDefinition === null && prior.RequestHash !== contentDigest(this.Serialize(definition, type3).getRawText()))
        invalid14("The prepared host request cannot be reconstructed unchanged; verify the unknown save outcome.");
      if (prior.Phase === "Saving" || prior.Phase === "Unknown") {
        let verified = false, recovered;
        try {
          let current = readCurrent === null ? await this.Baselines.ReadCurrentAsync(context, node, prior.ResourceRef, ct) : await readCurrent(ct);
          if (await this.EquivalentAsync(context, node, current, prior.PreparedDefinition ?? this.Serialize(definition, type3), false, ct)) {
            if (node.PlannerAgentType === NativeDesignPlanAgentTypes.Connection)
              current = await this.Dependencies.ConnectionSaveVerification.RedactDefinitionAsync(context, node, current, ct);
            recovered = this.Deserialize(current, type3) ?? invalid14("Recovered save is invalid.");
            await this.Persist(context, reference2, { ...prior, Phase: "Saved", SavedDefinition: current, Verification: "ReadVerified" }, ct);
            verified = true;
          }
        } catch (error2) {
          if (this.Cancelled(error2, ct) || this.Bindings.Exceptions.Is(error2, "OutOfMemoryException"))
            throw error2;
          this.LogOperationFailure(context, reference2, operationId, prior.ResourceRef, "PriorSaveRecovery", error2);
        }
        if (verified) {
          await this.SharedResources.RegisterAsync(context, node, identity2(recovered), operationId, ct, this.Serialize(recovered, type3));
          return recovered;
        }
        invalid14("The prior save outcome is unknown. Verify the target before retrying; no save was repeated.");
      }
    }
    if (node.Contract?.WorkflowReportSource && this.Baselines.Bindings.DefinitionTypes.Workflow.is(definition))
      validateNativeWorkflowReportSource(node.Contract.WorkflowReportSource, definition);
    const resource = identity2(definition);
    await this.SharedResources.ValidateBeforeSaveAsync(context, node, resource, ct);
    const approvedTarget = NativeAppExecutionPlan.Target(tree, node);
    if (approvedTarget !== null && approvedTarget.Kind !== "application" && !nativeDesignObjectRefEquals(approvedTarget, resource))
      invalid14("The save payload differs from the approved resource target.");
    const payload = this.Serialize(definition, type3);
    if (resource.Kind === "dashboard") {
      const extension = payload.tryGetProperty("Ext2");
      if (!extension || !hasNativeDashboardSourceExtension(extension))
        invalid14("Dashboard saves require Ext2.src to be true.");
      if (approvedTarget !== null) {
        const current = (await this.Baselines.ReadCurrentAsync(context, node, approvedTarget, ct)).tryGetProperty("Ext2");
        if (!current || !hasNativeDashboardSourceExtension(current))
          invalid14("The current Dashboard must have Ext2.src set to true before it can be updated.");
        if (!equivalentNativeBusinessResourceDefinitions(current, extension, this.Bindings.JsonDomHashContext))
          invalid14("The Dashboard Ext2 differs from the save payload. Reload the Dashboard before updating it.");
      }
    }
    const record4 = createNativeDesignPlanOperationRecord({
      OperationId: operationId,
      PlanRef: reference2,
      Phase: "Prepared",
      RunId: prior?.RunId ?? nativeListObject(context.Task).RunId,
      ResourceRef: identity2(definition),
      PreparedDefinition: retainPreparedDefinition ? payload : null,
      RequestHash: contentDigest(payload.getRawText())
    });
    if (prior !== null && prior.RequestHash !== record4.RequestHash)
      invalid14("The prepared save request changed; retry the original approved payload.");
    await this.Persist(context, reference2, record4, ct);
    await this.Persist(context, reference2, { ...record4, Phase: "Saving" }, ct);
    let result, verification = "HostAcknowledged";
    try {
      result = await save(definition, ct);
    } catch (saveError) {
      if (this.Bindings.Exceptions.Is(saveError, "DataListUpdateConflictException")) {
        await this.Persist(context, reference2, { ...record4, Phase: "Conflict", Verification: "NoWrite" }, ct);
        throw saveError;
      }
      if (this.Cancelled(saveError, ct) || this.Bindings.Exceptions.Is(saveError, "OutOfMemoryException"))
        throw saveError;
      this.LogOperationFailure(context, reference2, operationId, record4.ResourceRef, "HostSave", saveError);
      let recovered = null;
      try {
        const current = readCurrent === null ? await this.Baselines.ReadCurrentAsync(context, node, record4.ResourceRef, ct) : await readCurrent(ct);
        if (await this.EquivalentAsync(context, node, current, payload, false, ct))
          recovered = current;
      } catch (readError) {
        if (this.Cancelled(readError, ct) || this.Bindings.Exceptions.Is(readError, "OutOfMemoryException"))
          throw readError;
        this.LogOperationFailure(context, reference2, operationId, record4.ResourceRef, "SaveFailureRecovery", readError);
      }
      if (recovered === null) {
        await this.Persist(context, reference2, { ...record4, Phase: "Unknown" }, ct);
        invalid14("The host save outcome is unknown. No automatic save retry is allowed.", saveError);
      }
      verification = "ReadVerified";
      result = this.Deserialize(recovered, type3) ?? invalid14("The recovered host definition is invalid.");
    }
    if (!nativeDesignObjectRefEquals(identity2(result), record4.ResourceRef))
      invalid14("Host save returned another resource identity; outcome requires verification.");
    let savedDefinition = this.Serialize(result, type3);
    if (!await this.EquivalentAsync(context, node, savedDefinition, payload, true, ct)) {
      let verified = null;
      try {
        const current = readCurrent === null ? await this.Baselines.ReadCurrentAsync(context, node, record4.ResourceRef, ct) : await readCurrent(ct);
        if (await this.EquivalentAsync(context, node, current, payload, false, ct))
          verified = current;
      } catch (error2) {
        if (this.Cancelled(error2, ct) || this.Bindings.Exceptions.Is(error2, "OutOfMemoryException"))
          throw error2;
        this.LogOperationFailure(context, reference2, operationId, record4.ResourceRef, "ChangedResponseRecovery", error2);
      }
      if (verified === null)
        invalid14("Host returned a changed definition. Save outcome requires domain verification; no automatic retry is allowed.");
      savedDefinition = verified;
      result = this.Deserialize(savedDefinition, type3) ?? invalid14("The verified host definition is invalid.");
      verification = "ReadVerified";
    }
    if (node.PlannerAgentType === NativeDesignPlanAgentTypes.Connection) {
      savedDefinition = await this.Dependencies.ConnectionSaveVerification.RedactDefinitionAsync(context, node, savedDefinition, ct);
      result = this.Deserialize(savedDefinition, type3) ?? invalid14("Redacted connection receipt is invalid.");
    }
    await this.Persist(context, reference2, { ...record4, Phase: "Saved", SavedDefinition: savedDefinition, Verification: verification }, ct);
    await this.SharedResources.RegisterAsync(context, node, identity2(result), operationId, ct, savedDefinition);
    return result;
  }
  LogOperationFailure(context, reference2, operationId, resource, stage, error2) {
    nativeListObject(context.Logger).LogWarning(error2, "Business resource operation failed. Stage={Stage} TenantId={TenantId} ChatId={ChatId} PlanId={PlanId} RunId={RunId} RevisionId={RevisionId} NodeId={NodeId} OperationId={OperationId} ResourceKind={ResourceKind} ResourceId={ResourceId} ErrorMessage={ErrorMessage}", stage, nativeListObject(context.Task).TenantId, nativeListObject(context.Task).ChatId, nativeListObject(context.Task).PlanId, nativeListObject(context.Task).RunId, nativeListObject(reference2).RevisionId, reference2.NodeId, operationId, resource?.Kind ?? null, resource?.Id ?? null, this.Bindings.Exceptions.Message(error2));
  }
  async EquivalentAsync(context, node, left, right, acknowledged, ct) {
    if (nativeListObject(node).PlannerAgentType === NativeDesignPlanAgentTypes.Connection)
      return await this.Dependencies.ConnectionSaveVerification.EquivalentAsync(context, node, left, right, acknowledged, ct);
    if (node.PlannerAgentType === NativeDesignPlanAgentTypes.ServicePortal) {
      const tree = await this.LoadTree(context, createNativePlanRef(node.RevisionId, node.NodeId), ct);
      const baseline = await this.BaselineAsync(context, tree, node, this.Baselines.Bindings.DefinitionTypes.ServicePortal, ct);
      return this.Dependencies.ServicePortalSaveVerification.Equivalent(left, right, baseline);
    }
    return equivalentNativeBusinessResourceDefinitions(left, right, this.Bindings.JsonDomHashContext);
  }
  async LoadTree(context, reference2, ct) {
    return await nativeListObject(nativeListObject(context).DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(reference2).RevisionId, ct) ?? invalid14("Approved plan disappeared.");
  }
  async Persist(context, reference2, record4, ct) {
    for (let attempt = 0; attempt < 3; attempt++) {
      const tree = await this.LoadTree(context, reference2, ct);
      this.Baselines.Validator.Resolve(tree, reference2);
      const operations2 = this.Bindings.Dictionary.CopyOperationsOrdinal(nativeListObject(nativeListObject(tree.Revision).Execution).Operations);
      const existing = this.Bindings.Dictionary.TryGetValue(operations2, nativeListObject(reference2).NodeId);
      if (existing.found && nativeListObject(existing.value).Phase === "Saved")
        return;
      this.Bindings.Dictionary.SetOperation(operations2, reference2.NodeId, record4);
      const updated = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Execution: { ...nativeListObject(tree.Revision.Execution), Operations: operations2 } }, tree.Nodes);
      if (await nativeListObject(context.DesignPlans).TrySaveAsync(updated, tree.Revision.VersionNo, ct))
        return;
    }
    invalid14("Operation progress could not be persisted.");
  }
  Deserialize(definition, type3) {
    return this.Baselines.Bindings.Serialization.Deserialize(definition, type3, "context");
  }
  Serialize(definition, type3) {
    return this.Baselines.Bindings.Serialization.SerializeToElement(definition, type3, "context");
  }
  Cancelled(error2, ct) {
    return this.Bindings.Exceptions.Is(error2, "OperationCanceledException") && this.Bindings.Exceptions.IsCancellationRequested(ct);
  }
};
var NativeSharedResourceExecution = class {
  Execution;
  constructor(Execution) {
    this.Execution = Execution;
  }
  async ValidateBeforeSaveAsync(context, node, identity2, ct) {
    const type3 = NativeSharedResourceExecutionCore.ResourceType(node, nativeListObject(identity2).Kind);
    if (type3 === null)
      return;
    const scope2 = NativeBusinessResourceBaselineCore.Scope(context), data3 = await nativeListObject(context.SharedResources).ReadAsync(ct);
    const prior = this.Execution.Baselines.Validator.Bindings.Query.SingleOrDefault(data3.Resources, (value) => nativeListObject(value).Ref === nativeListObject(node).Key);
    if (prior !== null && (nativeListObject(prior).Id !== identity2.Id || prior.Type !== type3 || !nativeApplicationScopeEquals(prior.Scope, scope2)))
      invalid14(`Resource reference '${node.Key ?? ""}' is already bound to another saved object; no host save was performed.`);
  }
  async RegisterAsync(context, node, identity2, operationId, ct, savedDefinition = null) {
    const type3 = NativeSharedResourceExecutionCore.ResourceType(node, nativeListObject(identity2).Kind);
    if (type3 === null)
      return;
    let name = null;
    if (savedDefinition !== null) {
      const serializer = this.Execution.Baselines.Bindings.Serialization, types2 = this.Execution.Baselines.Bindings.DefinitionTypes;
      switch (identity2.Kind) {
        case "workflow":
          name = serializer.Deserialize(savedDefinition, types2.Workflow, "context")?.Name ?? null;
          break;
        case "datalist":
          if (nativeListObject(node).Kind === "datalist-plan")
            name = NativeDataListDesignPlanProgressCore.ReadObjectResult(savedDefinition, this.Execution.Bindings.ListProgressPrimitives).Title;
          break;
        case "formreport": {
          const value = serializer.Deserialize(savedDefinition, types2.FormReport, "context");
          name = value === null ? null : nativeListObject(value.ListInfo).Title;
          break;
        }
        case "datareport": {
          const value = serializer.Deserialize(savedDefinition, types2.DataReport, "context");
          name = value === null ? null : nativeListObject(value.ListInfo).Title;
          break;
        }
      }
    }
    await nativeListObject(context.SharedResources).RegisterAsync([{
      Ref: nativeListObject(node).Key,
      Type: type3,
      Id: identity2.Id,
      Name: name ?? node.Title,
      OperationId: operationId,
      ProducerRunId: null,
      Scope: NativeBusinessResourceBaselineCore.Scope(context)
    }], ct);
  }
};
var NativeCopilotDeploymentExecution = class {
  Execution;
  constructor(Execution) {
    this.Execution = Execution;
  }
  async ExecuteAsync(context, tree, node, host, ct) {
    const target2 = NativeAppExecutionPlan.Target(tree, node);
    resolveNativeDesignPlanCopilotTargets(nativeListObject(node.Contract).CopilotDeployment, node.Contract.CopilotDeployments);
    let source2;
    try {
      source2 = await nativeListObject(host).GetAgentAsync(nativeListObject(target2).Id, ct);
    } catch (error2) {
      if (this.Execution.Bindings.Exceptions.Is(error2, "OperationCanceledException") && this.Execution.Bindings.Exceptions.IsCancellationRequested(ct) || this.Execution.Bindings.Exceptions.Is(error2, "OutOfMemoryException"))
        throw error2;
      return NativeToolExecutionResult.Reject("agent_load_failed", "The current Copilot could not be loaded; deployment was not started.");
    }
    const scope2 = NativeBusinessResourceBaselineCore.Scope(context);
    if (source2 === null || source2.Type !== 1 || this.Execution.Baselines.Bindings.FormatInt64Invariant(source2.ID) !== nativeListObject(target2).Id || source2.AppId !== null && source2.AppId !== scope2.AppId || source2.ListSetId !== null && source2.ListSetId !== scope2.ListSetId)
      return NativeToolExecutionResult.Reject("invalid_copilot_source", "The source must be the approved Copilot in the current application.");
    if (!source2.IsPublished)
      return NativeToolExecutionResult.Reject("copilot_not_published", "Publish the source Copilot before deploying it.");
    const reference2 = createNativePlanRef(node.RevisionId, node.NodeId);
    await this.Execution.RegisterExistingCopilotAsync(context, reference2, target2, this.Execution.Baselines.Bindings.Serialization.SerializeToElement(source2, this.Execution.Baselines.Bindings.DefinitionTypes.AkAgent, "context"), ct);
    return await this.Execution.ReplayAsync(context, reference2, ct) ?? invalid14("The existing Copilot deployment operation is unavailable.");
  }
};

// dist/runtime/native-list-workflow-execution.js
var invalid15 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeDataListWorkflowExecution = class {
  Validator;
  Core;
  Dictionary;
  constructor(Validator, Core, Dictionary) {
    this.Validator = Validator;
    this.Core = Core;
    this.Dictionary = Dictionary;
  }
  async RecordAppliedAsync(context, reference2, workflow, runId2, ct) {
    for (let retry2 = 0; retry2 < 3; retry2++) {
      const tree = await nativeListObject(nativeListObject(context).DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(reference2).RevisionId, ct) ?? invalid15("Approved List Workflow plan disappeared.");
      const node = this.Validator.Resolve(tree, reference2);
      let target2;
      if (nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Approved || nativeListObject(tree.Revision).ChatId !== nativeListObject(context.Task).ChatId || nativeListObject(node).Kind !== "workflow-plan" || node.Key !== nativeListObject(workflow).Key || isBuilderWhitespace(workflow.Id ?? "") || (target2 = nativeListObject(node.Contract).TargetRef) !== null && !nativeDesignObjectRefEquals(target2, new NativeDesignObjectRef("workflow", workflow.Id)))
        invalid15("The List Workflow result differs from the approved child target.");
      const result = new NativeDesignPlanNestedWorkflowResult(reference2, runId2, workflow.Id, this.Core.Hash(workflow));
      const applied = this.Dictionary.ToNestedWorkflowDictionaryOrdinal(nativeListObject(nativeListObject(tree.Revision).Execution).NestedWorkflowResults, (pair) => pair[0], (pair) => pair[1]);
      const prior = this.Core.Primitives.TryGetNestedWorkflowResult(applied, node.NodeId);
      if (prior.Found) {
        if (!nativeDesignPlanNestedWorkflowResultEquals(prior.Value, result))
          invalid15("An approved List Workflow result is already fixed; recover its original execution.");
        return;
      }
      applied.set(node.NodeId, result);
      const updated = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Execution: { ...nativeListObject(nativeListObject(tree.Revision).Execution), NestedWorkflowResults: applied } }, tree.Nodes);
      if (await nativeListObject(context.DesignPlans).TrySaveAsync(updated, nativeListObject(tree.Revision).VersionNo, ct))
        return;
    }
    invalid15("The completed List Workflow result could not be recorded.");
  }
};

// dist/runtime/native-service-portal-object-execution.js
var invalid16 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var unsupported = (message2) => {
  throw new NativeChildRuntimeError("NotSupportedException", message2);
};
var elementType = { kind: "json-element" };
function copyElements(values) {
  if (values === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'dictionary')", null, "dictionary");
  return new NativeJsonDictionary(elementType, values);
}
function orderedGroups(values) {
  const groups = Array.from(filterSequence(values, (value) => nativeListObject(value).ID !== NativeServicePortalGroupConstants.AllUsersId));
  const keys = groups.map((value) => ({ value: nativeListObject(value), key: nativeListObject(value).ID }));
  keys.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
  return keys.map((value) => value.value);
}
var NativeServicePortalObjectExecution = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  agent(factory) {
    return factory.AgentContext.GetRequired(this.Bindings.ContextType);
  }
  update(factory, update, ct) {
    return factory.AgentContext.UpdateStateAsync(this.Bindings.ContextType, update, ct);
  }
  state(current, values) {
    return new NativeServicePortalAgentState(current.Bindings, { ...current.State, ...values });
  }
  SameUserView(actual, expected) {
    return this.Bindings.ObjectSupport.SameUserView(actual, expected, this.Bindings.Primitives.Types.Element);
  }
  async ValidatePlanAsync(factory, ct) {
    const scope2 = getRequiredApplicationScopeFromToolContext(factory), agent2 = this.agent(factory);
    const captured = agent2.State.ExecutionScope;
    if (captured !== null && !this.Bindings.Primitives.ApplicationScopeEquals(captured, scope2))
      invalid16("The Portal execution application scope changed; no host write was performed.");
    if (agent2.State.ExecutionScope === null)
      await this.update(factory, (current) => this.state(current, { ExecutionScope: scope2 }), ct);
    const selected2 = this.Bindings.Primitives.LastOrDefault(nativeListObject(agent2.Requirements.ContextScope).Frames, (value) => nativeListObject(value).Kind === NativeDesignPlanExecutionFrame.Kind);
    const frame2 = selected2 === null ? null : this.Bindings.Primitives.GetFrameData(selected2, this.Bindings.Primitives.Types.Frame);
    if (frame2 === null)
      return null;
    const tree = await (factory.DesignPlans ?? invalid16("The Portal plan store is unavailable.")).GetAsync(factory.Task.TenantId, nativeListObject(frame2.PlanRef).RevisionId, ct) ?? invalid16("The approved Portal plan is unavailable.");
    const node = this.Bindings.Validator.Resolve(tree, nativeListObject(frame2.PlanRef));
    if (nativeListObject(tree.Revision).TenantId !== factory.Task.TenantId || nativeListObject(tree.Revision).ChatId !== factory.Task.ChatId || nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Approved || nativeListObject(tree.Revision).TreeHash !== frame2.TreeHash || node.PlannerAgentType !== NativeDesignPlanAgentTypes.ServicePortal || (() => {
      const target2 = NativeAppExecutionPlan.Target(tree, node);
      return target2 !== null && !nativeDesignObjectRefEquals(target2, new NativeDesignObjectRef("service-portal", scope2.AppCategory));
    })())
      invalid16("The Portal plan is not the fixed approved revision.");
    await this.Bindings.SharedResourceExecution.ValidateBeforeSaveAsync(factory, node, new NativeDesignObjectRef("service-portal", scope2.AppCategory), ct);
    return { Tree: tree, Node: node };
  }
  async SaveReadyAsync(factory, ct, section = null, refreshedBaseline = null, allowFieldDeletes = false) {
    const runtime = this;
    const approved = await this.ValidatePlanAsync(factory, ct);
    let agent2 = this.agent(factory);
    const usesApprovedConfiguration = ((approved === null ? null : nativeListObject(approved.Node.Contract).ServicePortalSections) ?? agent2.Requirements.ApprovedSections)?.Basic != null;
    const desired = section?.Projection ?? agent2.State.PortalConfiguration ?? invalid16("Initialize the Portal first.");
    const baseline = refreshedBaseline ?? agent2.State.SavedConfiguration ?? invalid16("Legacy Portal draft has no native creation/save receipt; replan the operation.");
    const portalId = nativeListObject(desired.Portal).ID ?? invalid16("The native Portal ID is missing.");
    const { ObjectSupport: support, InfoProjection: projection, Primitives: p, SourceDependencies: dependencies, ListAccess: access2 } = this.Bindings;
    const t = p.Types, equal4 = (left, right, type3) => support.Equal(left, right, type3);
    const hasWrites = nativeListObject(agent2.State.PendingWrites).size > 0 || !equal4(desired, baseline, t.Portal);
    if (!hasWrites && section === null)
      return;
    this.Bindings.ImagePolicy.Validate(nativeListObject(desired.Portal), nativeListObject(baseline.Portal), approved !== null ? dependencies.ImageAttachments.FromSources(nativeListObject(approved.Tree.Revision).Sources) : agent2.Requirements.UploadedImages);
    NativeServicePortalDefinitionValidator.ValidateUpdate(desired, baseline, this.Bindings.DefinitionValidation, factory.ResourceSnapshot);
    await dependencies.ListAccess.ValidateReferencesAsync(factory, desired, baseline, ct);
    if (desired.PortalUser?.List?.Type === 128 && !equal4(desired.PortalUser.Fields, baseline.PortalUser?.Fields ?? null, t.FieldList))
      await this.Bindings.FieldValidator.ValidateFieldsAsync(desired.PortalUser.Fields, 128, factory.ResourceCatalog, ct, baseline.PortalUser?.Fields ?? null);
    if (section !== null) {
      if (section.Key === "permissions")
        await dependencies.ListAccess.VerifyUnchangedPermissionsAsync(factory, desired, baseline, ct);
      await this.update(factory, (current) => {
        const inputs = copyElements(current.State.SectionInputs);
        inputs.set(section.Key, section.Input.clone());
        return this.state(current, {
          PortalConfiguration: desired,
          SavedConfiguration: baseline,
          ExecutionResult: null,
          ScopedResourceWrite: refreshedBaseline !== null && hasWrites,
          SectionInputs: inputs
        });
      }, ct);
      agent2 = this.agent(factory);
    }
    if (!hasWrites)
      return;
    const service2 = factory.HostServices.ServicePortals ?? unsupported("Portal persistence is unavailable.");
    const info = projection.FromPortal(nativeListObject(desired.Portal));
    if (!nativeListObject(agent2.State.PendingWrites).has("info") && !p.EqualsOrdinalIgnoreCase(nativeListObject(desired.Portal).Domain, nativeListObject(baseline.Portal).Domain)) {
      const parsed = p.TryParseInt32InvariantNone(portalId);
      if (!parsed.Success)
        invalid16("The Portal ID is outside the host domain-check contract.");
      await service2.CheckExternalDomainAsync(nativeListObject(desired.Portal).Domain, parsed.Value, ct);
    }
    await Save(t.Info, "info", portalId, info, projection.FromPortal(nativeListObject(baseline.Portal)), async () => {
      const actual = await service2.GetServicePortalInfoAsync(ct);
      return actual === null ? null : projection.Normalize(actual);
    }, () => service2.WriteServicePortalInfoAsync(portalId, info, ct), (saved) => {
      nativeListObject(saved.Portal).Name = nativeListObject(desired.Portal).Name;
      saved.Portal.Domain = desired.Portal.Domain;
      saved.Portal.Type = desired.Portal.Type;
      saved.Portal.Status = desired.Portal.Status;
      if (NativeServicePortalGroupConstants.NormalizeDefaultGroupId(saved.Portal.DefaultGroupId) !== info.DefaultGroupId)
        saved.Portal.DefaultGroupId = info.DefaultGroupId;
      saved.Portal.IconUrl = desired.Portal.IconUrl;
      saved.Portal.LogoUrl = desired.Portal.LogoUrl;
      saved.Portal.Settings = desired.Portal.Settings.clone();
    });
    if (!equal4(nativeListObject(desired.Portal).Groups, nativeListObject(baseline.Portal).Groups, t.GroupList) || nativeListObject(agent2.State.PendingWrites).has("groups"))
      await SaveGroupsAsync();
    if (!equal4(nativeListObject(desired.Portal).Resources, nativeListObject(baseline.Portal).Resources, t.ResourceList) || nativeListObject(agent2.State.PendingWrites).has("resources")) {
      const resources = support.EditableResources(nativeListObject(desired.Portal).Resources, (row) => access2.IsForms(row));
      const original = support.EditableResources(nativeListObject(baseline.Portal).Resources, (row) => access2.IsForms(row));
      const writes = Array.from(filterSequence(resources, (item) => !anyNativeListSequence(original, (old) => nativeListObject(old).Category === item.Category && old.Type === item.Type && equal4(old, item, t.Resource))));
      const scopedWrite = agent2.State.ScopedResourceWrite;
      const resourceIntent = scopedWrite ? nativeServicePortalAppliedInput(agent2.State, "resources", access2.HashContext, runtime.Bindings.SectionInputs) ?? invalid16("The scoped Portal resource intent is missing.") : null;
      let readback = null;
      const VerifyIntent = () => resourceIntent !== null && readback !== null && allNativeListSequence(writes, (item) => Array.from(filterSequence(readback, (row) => nativeListObject(row).Category === item.Category && row.Type === item.Type)).length === 1) && dependencies.ResourceUpdate.MatchesIntent(resourceIntent, resources, readback);
      const Touched = (row) => anyNativeListSequence(writes, (item) => item.Category === nativeListObject(row).Category && item.Type === row.Type);
      await Save(t.ResourceArray, "resources", portalId, scopedWrite ? writes : resources, scopedWrite ? Array.from(filterSequence(original, Touched)) : original, async () => {
        readback = await service2.GetServicePortalResourcesAsync(ct) ?? invalid16("Portal resource query returned no data.");
        const actual = support.EditableResources(readback, (row) => access2.IsForms(row));
        return scopedWrite ? Array.from(filterSequence(actual, Touched)) : actual;
      }, async () => {
        const current = nativeListEnumerable(readback);
        const projected = [
          ...Array.from(mapNativeListSequence(current, (row) => writes.find((item) => item.Category === nativeListObject(row).Category && item.Type === row.Type) ?? row)),
          ...writes.filter((item) => !anyNativeListSequence(current, (row) => item.Category === nativeListObject(row).Category && item.Type === row.Type))
        ];
        await service2.WriteServicePortalResourcesAsync(portalId, writes, ct);
        readback = projected;
      }, (saved) => {
        nativeListObject(saved.Portal).Resources = support.Clone(scopedWrite ? Array.from(nativeListEnumerable(readback)) : nativeListObject(desired.Portal).Resources, t.ResourceList);
      }, NativeDataListObjectWriteMode.Update, scopedWrite ? VerifyIntent : null);
    }
    if (!equal4(nativeListObject(desired.Portal).Perms, nativeListObject(baseline.Portal).Perms, t.PermissionList) || nativeListObject(agent2.State.PendingWrites).has("permissions")) {
      const permissions = access2.PermissionRows(nativeListObject(desired.Portal).Perms), oldPermissions = access2.PermissionRows(nativeListObject(baseline.Portal).Perms);
      const changes = access2.PermissionChanges(permissions, oldPermissions, nativeServicePortalAppliedInput(agent2.State, "permissions", access2.HashContext, runtime.Bindings.SectionInputs));
      const recovering = nativeListObject(agent2.State.PendingWrites).has("permissions");
      let actualPermissions = [];
      await Save(t.PermissionArray, "permissions", portalId, permissions, oldPermissions, async () => {
        actualPermissions = access2.PermissionRows(await service2.GetServicePortalPermissionsAsync(ct));
        return recovering ? this.Bindings.PermissionCreation.ForComparison(actualPermissions, permissions, oldPermissions) : actualPermissions;
      }, async () => {
        await service2.WriteServicePortalPermissionsAsync(portalId, changes, ct);
        actualPermissions = permissions;
      }, (saved) => {
        nativeListObject(saved.Portal).Perms = support.Clone(Array.from(actualPermissions), t.PermissionList);
      });
    }
    const listId = desired.PortalUser?.List?.ListId ?? null;
    if (listId !== null) {
      let RequireLists = function() {
        return lists ?? unsupported("PortalUser List object operations are unavailable.");
      };
      const lists = factory.HostServices.DataLists, priorUsers = baseline.PortalUser ?? invalid16("The PortalUser baseline is unavailable.");
      const wantedFields = nativeListObject(desired.PortalUser).Fields, priorFields = priorUsers.Fields;
      const upserts = Array.from(filterSequence(wantedFields, (field) => !anyNativeListSequence(priorFields, (old) => nativeListObject(old).FieldId === nativeListObject(field).FieldId && equal4(old, field, t.Field))));
      const deletes = Array.from(filterSequence(priorFields, (old) => allNativeListSequence(wantedFields, (field) => nativeListObject(field).FieldId !== nativeListObject(old).FieldId)));
      if (upserts.length > 0 || nativeListObject(agent2.State.PendingWrites).has("fields")) {
        const previous = mapNativeListSequence(priorFields, (old) => p.SingleOrDefault(wantedFields, (field) => nativeListObject(field).FieldId === nativeListObject(old).FieldId) ?? old);
        const added = filterSequence(upserts, (field) => allNativeListSequence(priorFields, (old) => nativeListObject(old).FieldId !== nativeListObject(field).FieldId));
        const expected = Array.from((function* () {
          yield* previous;
          yield* added;
        })());
        await Save(t.Fields, "fields", listId, expected, priorFields, () => RequireLists().GetFieldsAsync(listId, ct), () => RequireLists().WriteFieldsAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, new NativeDataListFieldChanges(upserts)), ct), (saved) => {
          nativeListObject(saved.PortalUser).Fields = Array.from(expected);
        });
      }
      for (const value of nativeListEnumerable(nativeListObject(desired.PortalUser).Layouts ?? [])) {
        const view = nativeListObject(value), old = p.Single(priorUsers.Layouts, (x) => nativeListObject(x).LayoutId === view.LayoutId);
        await Save(t.Layout, "view:" + (view.LayoutId ?? ""), view.LayoutId, view, old, () => RequireLists().GetViewAsync(listId, view.LayoutId, ct), async () => {
          const requestView = withNativeDefaultViewTitle(view);
          support.VerifyReceipt(await RequireLists().WriteViewAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, requestView), ct), listId, view.LayoutId);
        }, (saved) => {
          p.SetListItem(nativeListObject(saved.PortalUser).Layouts, p.FindIndex(nativeListObject(saved.PortalUser).Layouts, (x) => nativeListObject(x).LayoutId === view.LayoutId), view);
        }, NativeDataListObjectWriteMode.Update, null, (actual, expected) => this.SameUserView(actual, expected));
      }
      for (const value of nativeListEnumerable(nativeListObject(desired.PortalUser).Forms ?? [])) {
        const form = nativeListObject(value);
        if (nativeListObject(agent2.State.PendingForms).has(form.LayoutId))
          continue;
        const old = p.SingleOrDefault(priorUsers.Forms, (x) => nativeListObject(x).LayoutId === form.LayoutId);
        await Save(t.Layout, "form:" + (form.LayoutId ?? ""), form.LayoutId, form, old, () => RequireLists().GetFormAsync(listId, form.LayoutId, ct), async () => support.VerifyReceipt(await RequireLists().WriteFormAsync(listId, new NativeDataListObjectWrite(old === null ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update, form), ct), listId, form.LayoutId), (saved) => {
          p.RemoveAll(nativeListObject(saved.PortalUser).Forms, (x) => nativeListObject(x).LayoutId === form.LayoutId);
          p.Add(nativeListObject(saved.PortalUser).Forms, form);
        }, old === null ? NativeDataListObjectWriteMode.Create : NativeDataListObjectWriteMode.Update);
      }
      const list = nativeListObject(nativeListObject(desired.PortalUser).List);
      await Save(t.List, "bindings", listId, list, priorUsers.List, () => RequireLists().GetListInfoAsync(listId, ct), async () => support.VerifyReceipt(await RequireLists().WriteListAsync(new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, new NativeDataListWriteDefinition(list)), ct), listId, listId), (saved) => {
        nativeListObject(saved.PortalUser).List = list;
      });
      for (const value of filterSequence(priorUsers.Forms ?? [], (x) => allNativeListSequence(nativeListObject(desired.PortalUser).Forms ?? [], (y) => nativeListObject(y).LayoutId !== nativeListObject(x).LayoutId))) {
        const form = nativeListObject(value);
        await Save(t.Layout, "delete-form:" + (form.LayoutId ?? ""), form.LayoutId, null, form, () => RequireLists().GetFormAsync(listId, form.LayoutId, ct), async () => support.VerifyReceipt(await RequireLists().WriteFormAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Delete, null, [form.LayoutId]), ct), listId, form.LayoutId), (saved) => {
          p.RemoveAll(nativeListObject(saved.PortalUser).Forms, (x) => nativeListObject(x).LayoutId === form.LayoutId);
        }, NativeDataListObjectWriteMode.Delete);
      }
      if (deletes.length > 0 && (allowFieldDeletes || nativeListObject(agent2.State.PendingWrites).has("delete-fields"))) {
        const before = nativeListObject(this.agent(factory).State.SavedConfiguration).PortalUser;
        if (!nativeListObject(agent2.State.PendingWrites).has("delete-fields"))
          await dependencies.UserChanges.VerifyFieldDeletionAsync(RequireLists(), before, deletes, ct);
        await Save(t.Fields, "delete-fields", listId, wantedFields, nativeListObject(before).Fields, () => RequireLists().GetFieldsAsync(listId, ct), () => RequireLists().WriteFieldsAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, new NativeDataListFieldChanges(null, Array.from(mapNativeListSequence(deletes, (field) => nativeListObject(field).FieldId)))), ct), (saved) => {
          nativeListObject(saved.PortalUser).Fields = Array.from(nativeListEnumerable(wantedFields));
        }, NativeDataListObjectWriteMode.Delete);
      }
    }
    async function SaveGroupsAsync() {
      const groups = orderedGroups(nativeListObject(desired.Portal).Groups ?? []), oldGroups = orderedGroups(nativeListObject(baseline.Portal).Groups ?? []);
      const previous = p.ToInt64Dictionary(oldGroups, (group) => group.ID);
      const changed = Array.from(filterSequence(groups, (group) => {
        const old = previous.TryGetValue(group.ID);
        return !old.Found || !equal4(group, old.Value, t.Group);
      }));
      const currentIds = new Set(mapNativeListSequence(groups, (group) => group.ID)), deleted = new Set(Array.from(previous.keys()).filter((id3) => !currentIds.has(id3)));
      const deletes = Array.from(deleted).sort((a, b) => a < b ? -1 : a > b ? 1 : 0).map((id3) => p.FormatInt64Invariant(id3));
      if (deletes.length > 0) {
        const input2 = nativeServicePortalAppliedInput(agent2.State, "groups", access2.HashContext, runtime.Bindings.SectionInputs);
        const requested = input2 === null ? null : support.Json.Deserialize(input2, t.GroupChanges, resolveNativeJsonSerializerPolicy("context"));
        if (requested === null || !p.SetEqualsOrdinal(deletes, mapNativeListSequence(filterSequence(requested, (group) => nativeListObject(group).Delete), (group) => nativeListObject(group).ID)))
          invalid16("Portal group removals must match the retained delete requests.");
      }
      async function ReadGroupsAsync() {
        return orderedGroups(await service2.GetServicePortalGroupsAsync(ct) ?? invalid16("Portal group query returned no data."));
      }
      await Save(t.GroupArray, "groups", portalId, groups, oldGroups, async () => {
        const current = await ReadGroupsAsync();
        if (anyNativeListSequence(current, (group) => deleted.has(group.ID))) {
          const currentInfo = await service2.GetServicePortalInfoAsync(ct) ?? invalid16("Portal info query returned no data.");
          const currentPermissions = await service2.GetServicePortalPermissionsAsync(ct) ?? invalid16("Portal permissions query returned no data.");
          for (const id3 of deleted)
            validateNativeServicePortalGroupRemoval(id3, currentInfo.DefaultGroupId, currentPermissions, p);
        }
        return current;
      }, () => service2.WriteServicePortalGroupsAsync(portalId, new NativeServicePortalChanges(changed, deletes), ct), (saved) => {
        nativeListObject(saved.Portal).Groups = support.Clone(nativeListObject(desired.Portal).Groups ?? [], t.GroupList);
      });
    }
    async function Save(type3, key2, objectId, expected, before, read3, write, apply, mode = NativeDataListObjectWriteMode.Update, confirmPending = null, matches6 = null) {
      matches6 ??= (actual2, value) => equal4(actual2, value, type3);
      const state2 = runtime.agent(factory).State, checkpoint = p.TryGetElementValue(state2.PendingWrites, key2), pending = checkpoint.Found;
      let prepared2 = checkpoint.Value;
      if (!pending && equal4(expected, before, type3))
        return;
      const payload = support.Json.SerializeToElement(expected, type3, resolveNativeJsonSerializerPolicy("context"));
      if (pending && key2 === "info")
        prepared2 = support.Json.SerializeToElement(projection.ReadPendingIntent(prepared2), t.Info, resolveNativeJsonSerializerPolicy("context"));
      if (pending && !equal4(prepared2, payload, t.Element))
        invalid16(`Pending Portal write '${key2}' changed; recover the original request first.`);
      const actual = await read3(), alreadyMatches = pending && confirmPending !== null ? confirmPending() : matches6(actual, expected);
      if (!alreadyMatches) {
        if (pending)
          invalid16(`The outcome of Portal write '${key2}' is unknown; no write was repeated.`);
        if (!matches6(actual, before)) {
          const message2 = `Portal object '${key2}' changed before it could be saved; replan the target.`;
          if (usesApprovedConfiguration || refreshedBaseline !== null)
            throw new NativeServicePortalBasicConflictException(message2);
          invalid16(message2);
        }
        await runtime.update(factory, (current) => {
          const writes = copyElements(current.State.PendingWrites);
          writes.set(key2, payload);
          return runtime.state(current, { PendingWrites: writes, ExecutionResult: null });
        }, ct);
        await write();
      }
      await runtime.update(factory, (current) => {
        const saved = support.Clone(current.State.SavedConfiguration, t.Portal);
        apply(saved);
        const writes = copyElements(current.State.PendingWrites);
        writes.delete(key2);
        let projected = current.State.PortalConfiguration;
        if (key2 === "permissions" || key2 === "resources" && current.State.ScopedResourceWrite) {
          projected = support.Clone(projected, t.Portal);
          if (key2 === "permissions")
            nativeListObject(projected.Portal).Perms = support.Clone(nativeListObject(saved.Portal).Perms, t.PermissionList);
          else
            nativeListObject(projected.Portal).Resources = support.Clone(nativeListObject(saved.Portal).Resources, t.ResourceList);
        }
        let receipts = current.State.SavedObjects;
        if (!usesApprovedConfiguration || pending || !alreadyMatches) {
          const previous = filterSequence(receipts, (value) => nativeListObject(value).Kind !== key2), receipt = new NativeServicePortalSavedObject(key2, objectId, mode);
          receipts = [...previous, receipt];
        }
        return runtime.state(current, {
          SavedConfiguration: saved,
          PortalConfiguration: projected,
          PendingWrites: writes,
          SavedObjects: receipts,
          ScopedResourceWrite: key2 !== "resources" && current.State.ScopedResourceWrite
        });
      }, ct);
    }
  }
  async CompleteAsync(factory, ct) {
    const sections = await this.Bindings.SourceDependencies.PlanExecution.ResolveAsync(factory, ct);
    if (this.agent(factory).State.ExecutionResult !== null)
      return;
    await this.Bindings.SourceDependencies.PlanExecution.ApplyAsync(factory, sections, ct);
    await this.CompleteAppliedAsync(factory, sections, ct);
  }
  async CompleteAppliedAsync(factory, sections, ct) {
    let agent2 = this.agent(factory);
    if (nativeListObject(agent2.State.PendingForms).size > 0)
      invalid16("Complete the pending PortalUser forms first.");
    if (nativeListObject(agent2.State.DeferredSectionInputs).size > 0)
      invalid16("The deferred Portal section requests have not completed.");
    if (anyNativeListSequence(readNativeServicePortalUserFormChanges(sections), (form) => !anyNativeListSequence(agent2.State.CompletedUserFormKeys, (key2) => key2 === nativeListObject(form).Key)))
      invalid16("Complete all approved PortalUser form operations first.");
    await this.SaveReadyAsync(factory, ct, null, null, true);
    agent2 = this.agent(factory);
    const definition = nativeListObject(agent2.State.PortalConfiguration), list = definition.PortalUser?.List ?? null;
    if (agent2.Requirements.ExistingPortal === null) {
      const forms = definition.PortalUser?.Forms;
      if (list === null || forms == null || forms.length === 0)
        invalid16("A new Portal requires a user list and completed default form.");
      NativeDataListFormBindings.ValidateRequired(nativeListObject(list).LayoutView);
      const formIds = new Set(mapNativeListSequence(forms ?? null, (value) => nativeListObject(value).LayoutId));
      for (const action of ["add", "edit", "view"])
        if (!formIds.has(nativeListObject(list).LayoutView.getProperty(action).getString()))
          invalid16("A new Portal must bind each user action to a completed native or generated form.");
    }
    if (nativeListObject(agent2.State.PendingWrites).size > 0)
      invalid16("Portal write outcomes are unknown.");
    const changes = this.Bindings.SourceDependencies.ResourceUpdate.ConfirmChanges(sections?.Resources ?? null, nativeListObject(definition.Portal).Resources, nativeListObject(nativeListObject(agent2.State.SavedConfiguration).Portal).Resources);
    await this.update(factory, (current) => this.state(current, { ExecutionResult: new NativeServicePortalExecutionResult(nativeListObject(definition.Portal).ID, list?.ListId ?? null, nativeListObject(definition.Portal).Name, current.State.SavedObjects, sections?.Basic == null ? null : current.State.SaveStatus, changes) }), ct);
  }
};
export { validateNativeWorkflowReportSource, NativeScheduledWorkflowConfigureSettingsTool, NativeWorkflowUpsertNodeGraphTool, NativeListAddNotificationHandler, nativeNotificationAddParameters, NativeListAddNotificationTool, NativeNotificationMailSettingContext, createNativeNotificationUpdateHandler, nativeNotificationUpdateParameters, NativeListUpdateNotificationTool, createNativeNotificationDelegateHandler, createNativeNotificationDelegateContinuation, nativeNotificationDelegateParameters, NativeListNotificationDelegateExpressionTool, NativeWorkflowFormulaAgentToolSet, nativeScheduledSettingsParameters, createNativeScheduledSettingsHandler, NativeWorkflowNodeArtifactApplicator, nativeWorkflowNodeGraphParameters, validateNativeWorkflowConsumedVariables, createNativeWorkflowNodeGraphHandler, findNativeMissingRequiredNodeTypes, createNativeWorkflowNodeGraphContinuation, NativeDesignPlanProgress, NativeApprovedPlanRetryIdentity, NativeApprovedPlanExecutionRecoveryRuntime, NativeBusinessResourceBaselines, NativeBusinessResourceExecution, NativeSharedResourceExecution, NativeCopilotDeploymentExecution, NativeDataListWorkflowExecution, NativeServicePortalObjectExecution };
