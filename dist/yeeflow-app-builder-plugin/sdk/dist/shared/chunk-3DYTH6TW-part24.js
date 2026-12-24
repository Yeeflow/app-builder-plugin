import "./chunk-3DYTH6TW-part23.js";
import { NativeChildRuntimeError, nativeListObject, anyNativeListSequence, filterSequence, NativeServicePortalResourceConstants, getRequiredApplicationScopeFromToolContext, nativeListEnumerable, NativeServicePortalGroupConstants, NativeJsonDomNode, NativeJsonDomArray, nativeJsonDomTypes, NativeResourcePublicationOutcome, NativeAppPublishKind, allNativeListSequence, NativeAppPublishStatus, nativeAppPublishRequestsEqual, NativeJsonSerializerError, NativeAppPublishError, NativeAppPublishResult, NativeAppPublication, resolveNativeDesignPlanCopilotTargets, NativeAppExecutionPlan, NativeDesignPlanTree, NativeConnectionConfigSchema, ordinalIgnoreCaseKey, NativeConnectionSaveVerificationCore, NativeJsonDomObject, NativeConnectionConfigurationBuilderCore, NativeConnectionValidationErrors, NativeConnectionAssembly, isBuilderWhitespace, NativeResourcePermissionChanges, equivalentNativeResourcePermissionConfigurations, NativeJsonDictionary, nativePermissionApplyStatusClrValues, NativeResourcePermissionSave, NativePlanConfirmationStatus, nativeDesignObjectRefEquals, NativeDesignObjectRef, trimBuilderWhitespace, hasNativeDashboardSourceExtension, nativeChildAgentRequest, NativeChildAgentStartMode, NativeDesignPlanExecutionFrame, nativeDesignPlanExecutionFrameJsonType, NativeDashboardDelegationContinuationState, readNativeDashboardDelegationContinuationState, NativeJsonDocument, NativeDashboardDefinition, NativeDesignPlanStatus, NativeResourceBaselineRef, mapNativeListSequence, nativeDataListDeletionTargetEquals, concatNativeListSequence, nativeListInvariantId, NativeDataListDeletionKind, validateNativeFormControlTypeName, NativeControlOperationKind, NativeJsonParseError, applyNativeControlToolOverrides, NativeJsonElement, NativeDataListObjectKind, NativeDataListObjectWrite, NativeDataListObjectWriteMode, NativeDataListFieldChanges, nativePlanRefEquals, writeNativeAppAgentRequirements, writeNativeApprovedApplication, createNativePlanRef, createNativeAppAgentJsonTypes, NativeTaskStatus, NativeAppExecutionBlocker, readNativeAppToolResultPayload, readNativeAppDelegationPlanRef, requiredNativeDesignPlanExecutionNodes, nativeBuilderImageMaxSizeBytes, NativeOriginalImageInfo, NativeBuilderImageAttachment, nativeDesignPlanJsonPolicy, NativeRequirementSource, hashNativeDesignPlanValue, NativeAppPortalInfo, NativeListBasePackageInfo, NativeServicePortalDefinition, resolveNativeJsonSerializerPolicy, readNativeServicePortalResourceChanges, NativeJsonDomValue, NativeAppMenuResource, NativeDesignPlanAgentTypes, NativeDesignPlanNodeStatus, NativeDesignPlanValidator, createNativeDesignPlanContract, NativeDesignPlanPublicationPolicy, createNativeDesignPlanNode, nativeSingleNodeInputHashJsonType, customServiceFromCompleteNativeHost, NativeAppPlanCompletion, NativeDesignPlanAgentRequirements, NativeAppPlanContinuationState } from "./chunk-3DYTH6TW-part0.js";
import { validateNativeWorkflowReportSource } from "./chunk-3DYTH6TW-part23.js";
import { NativeToolExecutionResult, NativeAIBuilderTool } from "./chunk-3DYTH6TW-part11.js";
import { NativeDashboardFormSupport, readNativeListFieldProjection, NativeFormControlBuildSupport } from "./chunk-3DYTH6TW-part20.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { createNativeContextFrame, NativeTaskRuntimeStateAccessor } from "./chunk-3DYTH6TW-part10.js";
import { NativeDashboardAgentContext, readNativeListDesignPlanExecutionFrame, NativeListAgentState, NativeWorkflowControlAgentContext, NativeDashboardAnalyticsControlAgentContext, NativeWorkflowTableControlAgentContext, NativeWorkflowKanbanControlAgentContext, NativeWorkflowGanttControlAgentContext, NativeWorkflowCollectionControlAgentContext, NativeWorkflowSublistControlAgentContext } from "./chunk-3DYTH6TW-part19.js";
import { validateNativeDashboardDelegationDefinition, getNativeDashboardDelegationSummary, NativeListObjectWriteSession, NativeAppAgentRequirements } from "./chunk-3DYTH6TW-part21.js";
import { NativeSampleJsonIdRegenerator } from "./chunk-3DYTH6TW-part18.js";


// dist/runtime/native-service-portal-list-access-contract.js
function invalid17(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function unsupported2(message2) {
  throw new NativeChildRuntimeError("NotSupportedException", message2);
}
var NativeServicePortalListAccessRuntime = class {
  Contract;
  Primitives;
  constructor(Contract, Primitives) {
    this.Contract = Contract;
    this.Primitives = Primitives;
  }
  async VerifyUnchangedPermissionsAsync(factory, next, before, ct) {
    const access2 = this.Contract, expected = access2.PermissionRows(nativeListObject(nativeListObject(before).Portal).Perms);
    if (!access2.ObjectSupport.Equal(access2.PermissionRows(nativeListObject(nativeListObject(next).Portal).Perms), expected, access2.Primitives.Types.Permissions))
      return;
    const service2 = nativeListObject(nativeListObject(factory).HostServices).ServicePortals ?? unsupported2("Portal persistence is unavailable.");
    if (!access2.ObjectSupport.Equal(access2.PermissionRows(await service2.GetServicePortalPermissionsAsync(ct)), expected, access2.Primitives.Types.Permissions))
      invalid17("Portal permissions changed after planning; replan the target.");
    nativeListObject(next.Portal).Perms = access2.ObjectSupport.Clone(nativeListObject(before.Portal).Perms, access2.Primitives.Types.Permissions);
  }
  async ValidateReferencesAsync(factory, next, before, ct) {
    const access2 = this.Contract, indexes = this.Primitives.CreateOrdinalObjectIndexDictionary();
    const list = async (id3) => {
      const cached = indexes.TryGetValue(id3);
      if (cached.found)
        return nativeListObject(cached.value);
      const selected2 = anyNativeListSequence(filterSequence(nativeListObject(nativeListObject(next).Portal).Resources ?? [], (value) => nativeListObject(value).Category === NativeServicePortalResourceConstants.PortalSource.Category && value.Type === NativeServicePortalResourceConstants.PortalSource.Type), (value) => anyNativeListSequence(nativeListObject(value).Content.getProperty("lists").enumerateArray(), (item) => item.getProperty("id").getString() === id3 && (() => {
        const type3 = this.Primitives.GetInt32(item.getProperty("type"));
        return type3 === 1 || type3 === 16;
      })()));
      if (!selected2)
        invalid17("List access configuration requires a selected Portal list.");
      const lists = nativeListObject(nativeListObject(factory).HostServices).DataLists ?? unsupported2("List object queries are unavailable.");
      const info = await lists.GetListInfoAsync(id3, ct);
      if (info === null || info.ListId !== id3 || info.Type !== 1 && info.Type !== 16)
        invalid17("The target is not a list in this application.");
      const index = await lists.ListObjectsAsync(id3, ct) ?? invalid17("The target list object index is unavailable.");
      indexes.Set(id3, index);
      return index;
    };
    for (const value of filterSequence(nativeListObject(next.Portal).Resources ?? [], (row) => access2.IsForms(nativeListObject(row)))) {
      const resource = nativeListObject(value), original = access2.Primitives.SingleOrDefault(nativeListObject(nativeListObject(before).Portal).Resources, (row) => nativeListObject(row).Category === resource.Category && row.Type === resource.Type);
      if (original !== null && access2.ObjectSupport.Equal(resource.Content, original.Content, access2.Primitives.Types.Element))
        continue;
      const scope2 = getRequiredApplicationScopeFromToolContext(factory), prefix2 = access2.Primitives.FormatInt32Invariant(scope2.AppId) + "_";
      if (!nativeListObject(resource.Category).startsWith(prefix2))
        invalid17("List forms belong to another application.");
      const listId = nativeListObject(resource.Category).slice(prefix2.length), index = await list(listId);
      const forms = access2.Primitives.DeserializeInput(resource.Content.getProperty("forms"), access2.Primitives.Types.FormPatches);
      for (const value2 of nativeListEnumerable(forms)) {
        const form = nativeListObject(value2);
        if (form.Id !== "default" && !anyNativeListSequence(index.Forms, (entry) => nativeListObject(entry).LayoutId === form.Id))
          invalid17("Routing must reference a form on the same list or default.");
      }
    }
    if (access2.ObjectSupport.Equal(nativeListObject(next.Portal).Perms, nativeListObject(before.Portal).Perms, access2.Primitives.Types.Permissions))
      return;
    const previous = access2.Primitives.ToDictionary(nativeListObject(before.Portal).Perms ?? [], (row) => access2.PermissionKey(nativeListObject(row)));
    for (const value of nativeListObject(next.Portal).Perms ?? []) {
      const row = nativeListObject(value), original = previous.TryGetValue(access2.PermissionKey(row)).value;
      if (original !== null && (row.Perm & ~original.Perm) === 0 && access2.ObjectSupport.Equal(row.Ext, original.Ext, access2.Primitives.Types.NullableElement))
        continue;
      if (row.PermObjID !== access2.Primitives.FormatInt64Invariant(NativeServicePortalGroupConstants.AllUsersId) && !anyNativeListSequence(nativeListObject(next.Portal).Groups ?? [], (group) => access2.Primitives.FormatInt64Invariant(nativeListObject(group).ID) === row.PermObjID))
        invalid17("Permission group does not belong to this Portal.");
      const index = await list(row.ItemID), ext2 = access2.PermissionExtension(row.Ext !== null ? NativeJsonDomNode.parse(row.Ext.getRawText(), void 0, {}, access2.HashContext) : null);
      const views = ext2.get("views");
      if (views instanceof NativeJsonDomArray) {
        for (const id3 of views)
          if (!anyNativeListSequence(index.Views, (view) => nativeListObject(view).LayoutId === (id3?.getValue(nativeJsonDomTypes.string) ?? null)))
            invalid17("Permission Ext.views must reference views on the same list; default is unsupported.");
      }
    }
  }
};

// dist/runtime/native-business-resource-publication.js
var NativeBusinessResourcePublication = class {
  Execution;
  Core;
  Exceptions;
  constructor(Execution, Core, Exceptions) {
    this.Execution = Execution;
    this.Core = Core;
    this.Exceptions = Exceptions;
  }
  async ReadAsync(context, reference2, ct) {
    const tree = await this.LoadAsync(context, reference2, ct);
    return this.Execution.Bindings.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(nativeListObject(tree.Revision).Execution).Operations), nativeListObject(reference2).NodeId)?.Publications ?? [];
  }
  async PublishAsync(context, reference2, ct) {
    const receipts = [];
    try {
      this.Exceptions.ThrowIfCancellationRequested(ct);
      return await this.PublishCoreAsync(context, reference2, receipts, ct);
    } catch (error2) {
      if (this.Cancelled(error2, ct))
        return new NativeResourcePublicationOutcome("publish_unknown", receipts);
      if (this.Exceptions.Is(error2, "OutOfMemoryException"))
        throw error2;
      nativeListObject(context.Logger).LogWarning(error2, "Publication could not complete for {RevisionId}/{NodeId}.", nativeListObject(reference2).RevisionId, reference2.NodeId);
      return new NativeResourcePublicationOutcome("publish_unknown", receipts);
    }
  }
  Requests(tree, node, operation4) {
    return this.Core.Requests(tree, node, operation4);
  }
  async PublishCoreAsync(context, reference2, receipts, ct) {
    const tree = await this.LoadAsync(context, reference2, ct), node = this.Execution.Baselines.Validator.Resolve(tree, reference2);
    const operation4 = this.Execution.Bindings.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, nativeListObject(reference2).NodeId);
    if (operation4 === null)
      return new NativeResourcePublicationOutcome("not_required", []);
    if (operation4.Phase !== "Saved" || operation4.SavedDefinition === null || operation4.ResourceRef === null)
      invalid18("Publication requires a verified saved definition.");
    for (const receipt of nativeListEnumerable(operation4.Publications ?? []))
      receipts.push(receipt);
    if (nativeListObject(node.Contract).SkipPublish && node.Contract.CopilotDeployment === null && node.Contract.CopilotDeployments === null)
      return new NativeResourcePublicationOutcome("skipped_by_request", receipts);
    const requests = this.Requests(tree, node, operation4), skippedWorkflowIds = operation4.ResourceRef.Kind === "datalist" ? [...this.Core.SkippedWorkflowIds(tree, node, operation4)] : [];
    const outcome = (status) => {
      const deployments = [...filterSequence(receipts, (item) => nativeListObject(nativeListObject(item).Request).ResourceType === NativeAppPublishKind.CopilotDeployment)];
      return new NativeResourcePublicationOutcome(node.Contract.SkipPublish ? "skipped_by_request" : status, receipts, skippedWorkflowIds.length === 0 ? null : skippedWorkflowIds, deployments.length === 0 ? null : allNativeListSequence(deployments, (item) => nativeListObject(nativeListObject(item).Result).Status === NativeAppPublishStatus.Published) ? "deployed" : anyNativeListSequence(deployments, (item) => nativeListObject(nativeListObject(item).Result).Status === NativeAppPublishStatus.Unknown) ? "deployment_unknown" : "deployment_failed");
    };
    for (const request of requests) {
      let index = -1;
      for (let i = 0; i < receipts.length; i++)
        if (nativeAppPublishRequestsEqual(nativeListObject(receipts[i]).Request, request)) {
          index = i;
          break;
        }
      const previous = index < 0 ? null : nativeListObject(receipts[index]).Result;
      if (previous?.Status === NativeAppPublishStatus.Published || previous?.Status === NativeAppPublishStatus.Unknown || previous?.Status === NativeAppPublishStatus.Failed && previous.Error?.Retryable === false)
        continue;
      const put = (receipt) => {
        if (index < 0) {
          index = receipts.length;
          receipts.push(receipt);
        } else
          receipts[index] = receipt;
      };
      let result, deploymentResult = null;
      const host = nativeListObject(context.HostServices).AppResources, agents = context.HostServices.AIAgents, isDeployment = request.ResourceType === NativeAppPublishKind.CopilotDeployment;
      let sourceError = null;
      if (request.ResourceType === NativeAppPublishKind.Workflow && node.Contract.WorkflowReportSource !== null) {
        try {
          const workflow = this.Execution.Baselines.Bindings.Serialization.Deserialize(operation4.SavedDefinition, this.Execution.Baselines.Bindings.DefinitionTypes.Workflow, "context") ?? invalid18("The saved Workflow definition is missing.");
          validateNativeWorkflowReportSource(node.Contract.WorkflowReportSource, workflow);
        } catch (error2) {
          if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "InvalidDataException" || error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException")
            sourceError = new NativeAppPublishError("workflow_report_source_mismatch", error2.message);
          else
            throw error2;
        }
      }
      if (sourceError !== null)
        result = new NativeAppPublishResult(NativeAppPublishStatus.Failed, sourceError);
      else if (isDeployment ? agents === null : host === null)
        result = new NativeAppPublishResult(NativeAppPublishStatus.Failed, isDeployment ? new NativeAppPublishError("deployment_not_supported", "The host does not provide Copilot deployment.") : new NativeAppPublishError("publication_not_supported", "The host does not provide application publication."));
      else {
        put(new NativeAppPublication(request, new NativeAppPublishResult(NativeAppPublishStatus.Unknown)));
        if (!await this.TryPersistAsync(context, reference2, receipts, ct)) {
          put(new NativeAppPublication(request, new NativeAppPublishResult(NativeAppPublishStatus.Unknown, new NativeAppPublishError("publication_progress_unavailable", "Publication was not started because its progress could not be recorded."))));
          break;
        }
        try {
          if (isDeployment) {
            const source2 = await nativeListObject(agents).GetAgentAsync(request.ResourceId, ct);
            let response2;
            if (source2 === null || source2.Type !== 1 || this.Core.Primitives.FormatInt64Invariant(source2.ID) !== request.ResourceId)
              response2 = { Status: "Rejected", DeploymentID: null, Error: { Code: "invalid_copilot_source", Message: "The current source Copilot could not be verified." } };
            else if (!source2.IsPublished)
              response2 = { Status: "Rejected", DeploymentID: null, Error: { Code: "copilot_not_published", Message: "Publish the source Copilot before deploying it." } };
            else {
              const options = nativeListObject(this.Execution.Baselines.Validator.Bindings.Query.Single(resolveNativeDesignPlanCopilotTargets(node.Contract.CopilotDeployment, node.Contract.CopilotDeployments), (target2) => request.DeploymentCategory === null || nativeListObject(target2).Category === request.DeploymentCategory));
              const deployment = NativeAppExecutionPlan.Target(tree, node) !== null ? this.Core.CreateDeployment(request.ResourceId, options) : this.Core.CreateDeploymentForAgent(this.Core.Primitives.Serialization.Deserialize(operation4.SavedDefinition, this.Core.Primitives.AgentType, "context"), options);
              response2 = await nativeListObject(agents).DeployCopilotAsync(deployment, ct);
            }
            result = this.Core.DeploymentPublicationResult(response2);
            if (response2 !== null && this.Core.Primitives.IsDefinedDeploymentStatus(response2.Status))
              deploymentResult = response2;
          } else
            result = await nativeListObject(host).PublishAppComponentAsync(request, ct);
          if (result === null || !this.Core.Primitives.IsDefinedPublicationStatus(result.Status) || result.Status === NativeAppPublishStatus.Failed && result.Error === null)
            result = new NativeAppPublishResult(NativeAppPublishStatus.Unknown, new NativeAppPublishError("invalid_publish_response", "The host returned an invalid publication result."));
        } catch (error2) {
          if (this.Cancelled(error2, ct))
            throw error2;
          if (this.Exceptions.Is(error2, "NotSupportedException"))
            result = new NativeAppPublishResult(NativeAppPublishStatus.Failed, new NativeAppPublishError("publication_not_supported", "The host does not support this publication operation."));
          else {
            if (this.Exceptions.Is(error2, "OutOfMemoryException"))
              throw error2;
            result = new NativeAppPublishResult(NativeAppPublishStatus.Unknown, new NativeAppPublishError("publish_outcome_unknown", "Publication was interrupted; verify the saved object's publication before retrying."));
          }
        }
      }
      put(new NativeAppPublication(request, result, deploymentResult));
      if (!await this.TryPersistAsync(context, reference2, receipts, ct)) {
        const prior = nativeListObject(receipts[index]);
        put(new NativeAppPublication(prior.Request, new NativeAppPublishResult(NativeAppPublishStatus.Unknown, new NativeAppPublishError("publication_progress_unavailable", "The publication receipt could not be recorded; verify publication before retrying.")), prior.DeploymentResult));
        break;
      }
    }
    if (allNativeListSequence(receipts, (item) => nativeListObject(nativeListObject(item).Result).Status === NativeAppPublishStatus.Published))
      return outcome(receipts.length === 0 ? skippedWorkflowIds.length === 0 ? "not_required" : "skipped_by_request" : "published");
    const unknown2 = anyNativeListSequence(receipts, (item) => nativeListObject(nativeListObject(item).Result).Status === NativeAppPublishStatus.Unknown);
    return outcome(unknown2 ? "publish_unknown" : anyNativeListSequence(receipts, (item) => nativeListObject(nativeListObject(item).Result).Status === NativeAppPublishStatus.Published) ? "partially_published" : "publish_failed");
  }
  async LoadAsync(context, reference2, ct) {
    return await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(reference2).RevisionId, ct) ?? invalid18("Approved plan disappeared.");
  }
  async PersistAsync(context, reference2, receipts, ct) {
    const dictionary6 = this.Execution.Bindings.Dictionary;
    for (let attempt = 0; attempt < 3; attempt++) {
      const tree = await this.LoadAsync(context, reference2, ct);
      this.Execution.Baselines.Validator.Resolve(tree, reference2);
      const operations2 = dictionary6.CopyOperationsOrdinal(nativeListObject(nativeListObject(tree.Revision).Execution).Operations), lookup = dictionary6.TryGetValue(operations2, nativeListObject(reference2).NodeId);
      if (!lookup.found)
        throw new NativeChildRuntimeError("KeyNotFoundException", `The given key '${reference2.NodeId ?? ""}' was not present in the dictionary.`);
      dictionary6.SetOperation(operations2, reference2.NodeId, { ...nativeListObject(lookup.value), Publications: [...nativeListEnumerable(receipts)] });
      const updated = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Execution: { ...nativeListObject(tree.Revision.Execution), Operations: operations2 } }, tree.Nodes);
      if (await nativeListObject(context.DesignPlans).TrySaveAsync(updated, tree.Revision.VersionNo, ct))
        return;
    }
    invalid18("Publication progress could not be persisted.");
  }
  async TryPersistAsync(context, reference2, receipts, ct) {
    try {
      await this.PersistAsync(context, reference2, receipts, ct);
      return true;
    } catch (error2) {
      if (this.Cancelled(error2, ct) || this.Exceptions.Is(error2, "OutOfMemoryException"))
        throw error2;
      nativeListObject(context.Logger).LogWarning(error2, "Could not record publication progress for {RevisionId}/{NodeId}.", nativeListObject(reference2).RevisionId, reference2.NodeId);
      return false;
    }
  }
  Cancelled(error2, ct) {
    return this.Exceptions.Is(error2, "OperationCanceledException") && this.Exceptions.IsCancellationRequested(ct);
  }
};
function invalid18(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}

// dist/runtime/native-connection-config-schema.js
var NativeConnectionConfigSchemaRuntime = class {
  Json;
  constructor(Json) {
    this.Json = Json;
  }
  async LoadAsync(context, type3, ct, frozenResources = null) {
    if (!await this.IsSupportedAsync(context, type3, ct))
      throw new NativeChildRuntimeError("ArgumentException", "Select a supported connection Type.");
    const path2 = `schemas/app/connection/config/${this.Json.FormatCurrentCultureInt32(type3)}/schema.json`, loaded = [];
    const read3 = async (resourcePath2) => {
      let document;
      if (frozenResources === null)
        document = await this.ReadAsync(context, resourcePath2, ct);
      else {
        this.EnsureAllowed(context, resourcePath2);
        document = this.Json.Query.SingleOrDefault(frozenResources, (item) => nativeListObject(item).RelativePath === resourcePath2) ?? invalid19(`Frozen connection schema unavailable: ${resourcePath2}`);
      }
      loaded.push(document);
      return document;
    };
    let root = nativeListObject(NativeJsonDomNode.parse((await read3(path2)).Content, void 0, {}, this.Json.HashContext)).asObject();
    if (root.get("$ref") !== null) {
      NativeConnectionConfigSchema.SharedDefinitionName(root);
      const common = await read3("schemas/app/connection/config/common.schema.json");
      root = NativeConnectionConfigSchema.ResolveReference(root, nativeListObject(NativeJsonDomNode.parse(common.Content, void 0, {}, this.Json.HashContext)).asObject());
    }
    return new NativeConnectionConfigSchema(root, path2, loaded, this.Json);
  }
  async IsSupportedAsync(context, type3, ct) {
    const document = await this.ReadAsync(context, "schemas/app/connection/schema.json", ct);
    return NativeConnectionConfigSchema.ReadSupportedTypes(document, this.Json).includes(type3);
  }
  async ReadAsync(context, path2, ct) {
    this.EnsureAllowed(context, path2);
    const resourceCatalog = nativeListObject(context).ResourceCatalog;
    return this.Json.Query.SingleOrDefault(nativeListObject(context.ResourceSnapshot).Resources, (item) => nativeListObject(item).RelativePath === path2) ?? await nativeListObject(resourceCatalog).GetAsync(path2, context.AllowedResourceScopes, ct) ?? invalid19(`Connection schema unavailable: ${path2}`);
  }
  EnsureAllowed(context, path2) {
    const resourceScope = ordinalIgnoreCaseKey(nativeListObject(path2).slice("schemas/".length));
    let allowed2 = false;
    for (const scope2 of nativeListEnumerable(nativeListObject(context).AllowedResourceScopes)) {
      const trimmed = ordinalIgnoreCaseKey(nativeListObject(scope2).replace(/^\/+|\/+$/g, ""));
      if (resourceScope.startsWith(trimmed + "/") || resourceScope === trimmed) {
        allowed2 = true;
        break;
      }
    }
    if (!allowed2)
      throw new NativeChildRuntimeError("ArgumentException", "Connection schema is outside the authorized resource scopes.");
  }
};
function invalid19(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}

// dist/runtime/native-connection-save-verification.js
var NativeConnectionSaveVerification = class {
  Schema;
  Execution;
  ConnectionType;
  constructor(Schema, Execution, ConnectionType) {
    this.Schema = Schema;
    this.Execution = Execution;
    this.ConnectionType = ConnectionType;
  }
  RedactBaseline(definition) {
    return NativeConnectionSaveVerificationCore.RedactBaseline(definition, this.Schema.Json);
  }
  async EquivalentAsync(context, node, actual, expected, acknowledged, ct) {
    const left = nativeListObject(NativeJsonDomNode.parse(actual.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject(), right = nativeListObject(NativeJsonDomNode.parse(expected.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject();
    if ((left.get("Type")?.toString() ?? null) !== (right.get("Type")?.toString() ?? null) || (left.get("ID")?.toString() ?? null) !== (right.get("ID")?.toString() ?? null))
      return false;
    const type3 = nativeListObject(right.get("Type")).getValue(nativeJsonDomTypes.int32);
    const schema = await this.Schema.LoadAsync(context, type3, ct, nativeListObject(nativeListObject(node).Contract).ConnectionSchemaResources);
    const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, node.RevisionId, ct) ?? invalid20("Connection plan is unavailable.");
    const baseline = await this.Execution.BaselineAsync(context, tree, node, this.ConnectionType, ct);
    return NativeConnectionSaveVerificationCore.Equivalent(left, right, schema, type3, baseline, acknowledged);
  }
  async RedactDefinitionAsync(context, node, definition, ct) {
    const receipt = nativeListObject(NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject(), config = receipt.get("Config");
    if (!(config instanceof NativeJsonDomObject))
      return definition;
    const type3 = nativeListObject(receipt.get("Type")).getValue(nativeJsonDomTypes.int32);
    const schema = await this.Schema.LoadAsync(context, type3, ct, nativeListObject(nativeListObject(node).Contract).ConnectionSchemaResources);
    for (const path2 of NativeConnectionSaveVerificationCore.CredentialPaths(schema, type3))
      NativeConnectionSaveVerificationCore.Mask(config, path2);
    return this.Schema.Json.SerializeToElement(receipt);
  }
  async HostRequestAsync(context, definition, baseline, ct, schemaResources = null, current = null) {
    if (baseline === null || nativeListObject(definition).Config?.valueKind !== "Object")
      return definition;
    const config = definition.Config, schema = await this.Schema.LoadAsync(context, definition.Type, ct, schemaResources);
    const request = nativeListObject(NativeJsonDomNode.parse(config.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject(), existing = baseline.Config;
    const old = existing?.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(existing.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject() : new NativeJsonDomObject(void 0, void 0, this.Schema.Json.HashContext);
    for (const path2 of schema.SensitivePaths)
      if (NativeJsonDomNode.deepEquals(NativeConnectionConfigurationBuilderCore.Get(request, path2), NativeConnectionConfigurationBuilderCore.Get(old, path2)))
        NativeConnectionConfigurationBuilderCore.Remove(request, path2);
    const usernamePath = NativeConnectionSaveVerificationCore.UsernamePath(definition.Type);
    if (usernamePath !== null) {
      const username = NativeConnectionConfigurationBuilderCore.Get(request, usernamePath);
      if (username !== null && NativeConnectionConfigurationBuilderCore.IsMasked(username) && NativeJsonDomNode.deepEquals(username, NativeConnectionConfigurationBuilderCore.Get(old, usernamePath))) {
        const live = current?.Config ?? null, liveConfig = live?.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(live.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject() : new NativeJsonDomObject(void 0, void 0, this.Schema.Json.HashContext);
        const value = NativeConnectionConfigurationBuilderCore.Get(liveConfig, usernamePath);
        if (value === null || NativeConnectionConfigurationBuilderCore.IsMasked(value))
          invalid20("The existing connection username is unavailable for saving.");
        username.replaceWith(value.deepClone());
      }
    }
    return { ...definition, Config: this.Schema.Json.SerializeToElement(request) };
  }
};
function invalid20(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}

// dist/runtime/native-connection-configuration.js
var NativeConnectionConfigurationBuilder = class _NativeConnectionConfigurationBuilder {
  Schema;
  OrderStrings;
  static UnconnectedStatus = 0;
  constructor(Schema, OrderStrings) {
    this.Schema = Schema;
    this.OrderStrings = OrderStrings;
  }
  async BuildAsync(context, input2, existing, ct, schemaResources = null, deferCredentials = false) {
    const type3 = nativeListObject(input2).Type ?? existing?.Type ?? -1;
    if (!await this.Schema.IsSupportedAsync(context, type3, ct)) {
      const invalid69 = new NativeConnectionValidationErrors("schemas/app/connection/schema.json");
      (input2.Type === null && existing === null ? invalid69.MissingFields : invalid69.InvalidFields).add("/Type");
      if (existing === null && input2.Name === null)
        invalid69.MissingFields.add("/Name");
      return new NativeConnectionAssembly(null, invalid69);
    }
    const schema = await this.Schema.LoadAsync(context, type3, ct, schemaResources), errors = new NativeConnectionValidationErrors(schema.Path);
    if (existing !== null && existing.Type !== type3)
      errors.InvalidFields.add("/Type");
    const name = input2.Name ?? existing?.Name ?? null;
    if (existing === null || input2.Name !== null && input2.Name !== existing.Name) {
      if (name === null)
        errors.MissingFields.add("/Name");
      else if (isBuilderWhitespace(name) || name.length > 200)
        errors.InvalidFields.add("/Name");
    }
    const descriptionChanged = existing === null || input2.Description !== null && input2.Description !== existing.Description;
    const description2 = descriptionChanged ? type3 === 6 ? input2.Description : "" : nativeListObject(existing).Description;
    if (type3 === 6 && descriptionChanged) {
      if (description2 === null)
        errors.MissingFields.add("/Description");
      else if (isBuilderWhitespace(description2))
        errors.InvalidFields.add("/Description");
    }
    const unchangedConfig = existing !== null && input2.Config !== null && existing.Config !== null && NativeJsonDomNode.deepEquals(NativeJsonDomNode.parse(input2.Config.getRawText(), void 0, {}, this.Schema.Json.HashContext), NativeJsonDomNode.parse(existing.Config.getRawText(), void 0, {}, this.Schema.Json.HashContext));
    if (input2.Config !== null && input2.Config.valueKind !== "Object" && !unchangedConfig)
      errors.InvalidFields.add("/Config");
    if (!errors.IsValid)
      return new NativeConnectionAssembly(null, errors);
    const baseline = existing?.Config ?? null, original = baseline?.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(baseline.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject() : new NativeJsonDomObject(void 0, void 0, this.Schema.Json.HashContext);
    const config = input2.Config, changes = config?.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(config.getRawText(), void 0, {}, this.Schema.Json.HashContext)).asObject() : new NativeJsonDomObject(void 0, void 0, this.Schema.Json.HashContext);
    for (const path2 of schema.SensitivePaths) {
      const value = NativeConnectionConfigurationBuilderCore.Get(changes, path2);
      if (value === null)
        continue;
      if (NativeConnectionConfigurationBuilderCore.IsMasked(value)) {
        if (NativeConnectionConfigurationBuilderCore.Get(original, path2) !== null)
          NativeConnectionConfigurationBuilderCore.Remove(changes, path2);
        else
          errors.InvalidFields.add("/Config" + path2);
      }
    }
    if (!errors.IsValid)
      return new NativeConnectionAssembly(null, errors);
    const merged = original.deepClone().asObject();
    NativeConnectionConfigurationBuilderCore.Merge(merged, changes);
    if (deferCredentials && type3 === NativeConnectionSaveVerificationCore.HttpApiType && merged.get("AuthenticationMethod")?.toString() === "BasicAuth" && !merged.containsKey("BasicAuth"))
      merged.set("BasicAuth", new NativeJsonDomObject(void 0, void 0, this.Schema.Json.HashContext));
    const modified = NativeConnectionConfigSchema.ChangedPaths(original, merged), configChanged = modified.size > 0;
    if (existing !== null && !configChanged && !(deferCredentials && input2.ReplaceCredentials))
      return new NativeConnectionAssembly({ ...existing, Name: name, Description: description2 }, errors, schema.Resources);
    if (existing === null || configChanged) {
      schema.ApplyDefaults(merged, existing === null, modified);
      const validation2 = schema.Validate(merged, existing === null ? null : original);
      for (const missing2 of validation2.MissingFields)
        errors.MissingFields.add(missing2);
      for (const invalid69 of validation2.InvalidFields)
        errors.InvalidFields.add(invalid69);
    }
    const missingCredentials = [];
    if (deferCredentials) {
      for (const path2 of NativeConnectionSaveVerificationCore.CredentialPaths(schema, type3))
        if (errors.MissingFields.delete("/Config" + path2) || input2.ReplaceCredentials && existing !== null && this.IsActiveCredential(type3, merged, path2))
          missingCredentials.push(path2);
    }
    if (!errors.IsValid)
      return new NativeConnectionAssembly(null, errors);
    const definition = existing === null ? { ID: 0n, Name: name, Type: type3, Description: description2, Status: _NativeConnectionConfigurationBuilder.UnconnectedStatus, Config: this.Schema.Json.SerializeToElement(merged), UserConnectionID: null } : { ...existing, Name: name, Description: description2, Config: configChanged ? this.Schema.Json.SerializeToElement(merged) : existing.Config };
    return new NativeConnectionAssembly(definition, errors, schema.Resources, missingCredentials);
  }
  IsActiveCredential(type3, config, path2) {
    if (type3 === NativeConnectionSaveVerificationCore.HttpApiType) {
      switch (nativeListObject(config).get("AuthenticationMethod")?.toString()) {
        case "BasicAuth":
          return nativeListObject(path2).startsWith("/BasicAuth/");
        case "APIKey":
          return path2 === "/APIKey/KeyValue";
        case "BearerToken":
          return path2 === "/BearerToken";
        default:
          return false;
      }
    }
    return type3 === NativeConnectionSaveVerificationCore.OAuth2ApiType ? path2 === "/ClientSecret" || nativeListObject(config).get("GrantType")?.toString() === "password" && (path2 === "/Username" || path2 === "/Password") : true;
  }
  Reject(errors) {
    return NativeToolExecutionResult.Reject("connection_configuration_incomplete", "Complete the listed connection fields before continuing; ask for the missing configuration through the existing input flow and keep credentials out of displayed plans and diagnostics.", { schemaPath: nativeListObject(errors).SchemaPath, missingFields: [...this.OrderStrings(errors.MissingFields)], invalidFields: [...this.OrderStrings(errors.InvalidFields)] });
  }
};

// dist/runtime/native-resource-permission-execution.js
var invalid21 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeResourcePermissionExecution = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Target(context, kind2, id3) {
    const scope2 = getRequiredApplicationScopeFromToolContext(context), target2 = { Component: NativeResourcePermissionChanges.Component(kind2), AppID: scope2.AppId, ListSetID: scope2.ListSetId, ID: id3, ParentListID: null };
    this.Bindings.Rules.ValidateTarget(target2);
    return target2;
  }
  async ReadAsync(host, target2, cancellationToken) {
    const snapshot = await host.GetComponentPermissionsAsync({ Target: target2 }, cancellationToken);
    if (snapshot === null || !this.Bindings.TargetEquals(snapshot.Target, target2))
      invalid21("Permission response targets another component.");
    this.Bindings.Rules.ValidateConfiguration(target2, nativeListObject(snapshot).Configuration);
    return nativeListObject(snapshot);
  }
  Equivalent(left, right) {
    return equivalentNativeResourcePermissionConfigurations(left, right, this.Bindings.Rules);
  }
  async EnsureAsync(context, reference2, cancellationToken) {
    let confirmed2 = null;
    const b = this.Bindings;
    try {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(context.Task.TenantId, nativeListObject(reference2).RevisionId, cancellationToken) ?? invalid21("Approved component plan disappeared.");
      const node = b.Validator.Resolve(tree, reference2), data3 = nativeListObject(node.Contract).ComponentPermissions;
      if (data3 === null)
        return null;
      const changes = NativeResourcePermissionChanges.FromData(data3, b.Rules);
      changes.Validate(node.Kind, getRequiredApplicationScopeFromToolContext(context));
      const operation4 = b.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId) ?? invalid21("Permissions require a saved component definition.");
      let resource = null;
      if (operation4.Phase !== "Saved" || operation4.SavedDefinition === null || (resource = operation4.ResourceRef) === null || (resource.Kind ?? "") + "-plan" !== node.Kind)
        invalid21("Permissions require a verified component save.");
      const previous = operation4.ComponentPermissions;
      if (previous?.Status === "Applied")
        return { Status: "Applied", Error: null };
      const target2 = this.Target(context, node.Kind, nativeListObject(resource).Id);
      if (previous !== null && !b.TargetEquals(previous.Target, target2))
        invalid21("The prepared component permission target changed.");
      const host = b.GetAppResources(context) ?? (() => {
        throw new NativeChildRuntimeError("NotSupportedException", "Component permissions are unavailable.");
      })();
      const current = await this.ReadAsync(host, target2, cancellationToken);
      let resolved = changes;
      if (previous?.Status !== "Unknown" && this.HasGroupRefs(changes)) {
        changes.ValidateGroupDependencies(tree, node);
        for (const id3 of nativeListEnumerable(node.ExecutionDependsOn))
          if (!b.Dictionary.ContainsKey(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, id3))
            invalid21("Save the approved permission dependencies before resolving groups.");
        const bindings = new NativeJsonDictionary({ kind: "string" });
        for (const groupRef of changes.GroupRefs) {
          const group = await nativeListObject(context.SharedResources).ResolveAsync(groupRef, "usergroup", getRequiredApplicationScopeFromToolContext(context), cancellationToken);
          b.Rules.PositiveID(nativeListObject(group).Id);
          bindings.add(groupRef, nativeListObject(group).Id);
        }
        resolved = changes.BindGroups({ Get: (key2) => b.Dictionary.Get(bindings, key2) }, getRequiredApplicationScopeFromToolContext(context));
      }
      const desired = previous?.Status === "Unknown" ? previous.Configuration : resolved.Merge(current.Configuration);
      b.Rules.ValidateConfiguration(target2, desired);
      if (this.Equivalent(current.Configuration, desired)) {
        confirmed2 = { Status: "Applied", Error: null };
        b.RuntimeState(context).RecordConfirmedPermissionStatus(reference2, nativePermissionApplyStatusClrValues.Applied);
        await this.PersistAsync(context, reference2, new NativeResourcePermissionSave(target2, desired, "Applied"), cancellationToken);
        return confirmed2;
      }
      if (previous?.Status === "Unknown")
        return { Status: "Unknown", Error: { Code: "component_permissions_unknown", Message: "The permission outcome could not be verified. No write was repeated." } };
      await this.PersistAsync(context, reference2, new NativeResourcePermissionSave(target2, desired, "Unknown"), cancellationToken);
      b.RuntimeState(context).ResetConfirmedPermissionStatus(reference2);
      const result = await host.ApplyComponentPermissionsAsync({ Target: target2, Configuration: desired }, cancellationToken);
      if (result !== null && (result.Status === "Applied" || result.Status === "Rejected" || result.Status === "Failed")) {
        confirmed2 = result;
        b.RuntimeState(context).RecordConfirmedPermissionStatus(reference2, nativePermissionApplyStatusClrValues[result.Status]);
        await this.PersistAsync(context, reference2, new NativeResourcePermissionSave(target2, desired, result.Status), cancellationToken);
        return confirmed2;
      }
      return { Status: "Unknown", Error: { Code: "component_permissions_unknown", Message: "The definition is saved, but the permission outcome is unknown." } };
    } catch (error2) {
      if (this.Is(error2, "OperationCanceledException") && b.IsCancellationRequested(cancellationToken) || this.Is(error2, "OutOfMemoryException"))
        throw error2;
      nativeListObject(context.Logger).LogWarning(error2, "Component permission processing failed for {NodeId}.", nativeListObject(reference2).NodeId);
      return confirmed2 ?? { Status: "Unknown", Error: { Code: "component_permissions_unverified", Message: "The definition is saved, but permission application could not be confirmed." } };
    }
  }
  HasGroupRefs(changes) {
    for (const _reference of changes.GroupRefs)
      return true;
    return false;
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || this.Bindings.ExceptionIs(error2, family);
  }
  async PersistAsync(context, reference2, receipt, cancellationToken) {
    const b = this.Bindings;
    for (let retry2 = 0; retry2 < 3; retry2++) {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(context.Task.TenantId, nativeListObject(reference2).RevisionId, cancellationToken) ?? invalid21("Approved component plan disappeared.");
      b.Validator.Resolve(tree, reference2);
      const operations2 = b.Dictionary.CopyOperationsOrdinal(nativeListObject(nativeListObject(tree.Revision).Execution).Operations);
      const prior = b.Dictionary.Get(operations2, reference2.NodeId), updated = b.Rules.Primitives.WithRecord(nativeListObject(prior), () => ({ ComponentPermissions: receipt }));
      b.Dictionary.SetOperation(operations2, reference2.NodeId, updated);
      const next = b.Rules.Primitives.WithRecord(tree, () => ({ Revision: b.Rules.Primitives.WithRecord(nativeListObject(tree.Revision), () => ({ Execution: b.Rules.Primitives.WithRecord(nativeListObject(nativeListObject(tree.Revision).Execution), () => ({ Operations: operations2 })) })) }));
      if (await nativeListObject(context.DesignPlans).TrySaveAsync(next, nativeListObject(tree.Revision).VersionNo, cancellationToken))
        return;
    }
    invalid21("Component permission progress could not be persisted.");
  }
};

// dist/runtime/native-dashboard-delegation-tool.js
var invalid22 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function requiredText2(value, name) {
  if (value === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  if (isBuilderWhitespace(value))
    throw new NativeChildRuntimeError("ArgumentException", `The value cannot be an empty string or composed entirely of whitespace. (Parameter '${name}')`, null, name);
}
function rejectUnsupportedUpdate(id3) {
  return NativeToolExecutionResult.Reject("dashboard_source_extension_required", `Dashboard '${id3}' must have Ext2.src set to true before it can be updated.`);
}
var NativeDashboardDelegationHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async DelegateAsync(task, title, isNew, dashboardId = null, executionSupplement = null, planRef = null, cancellationToken) {
    requiredText2(task, "task");
    requiredText2(title, "title");
    const b = this.Bindings, context = b.Factory;
    const approved = await b.AppExecution.ConfirmationAsync(context, cancellationToken, planRef);
    if (approved?.Status !== NativePlanConfirmationStatus.Approved)
      return NativeToolExecutionResult.Reject("approved_plan_required", "DashboardAgent cannot be delegated until the user approves the current plan.", { planStatus: approved === null ? "missing" : b.FormatPlanConfirmationStatus(approved.Status) });
    let tree, node;
    try {
      const resolved = await b.SingleNode.ResolveAsync(context, planRef, "dashboard", cancellationToken);
      tree = resolved.Tree;
      node = resolved.Node;
    } catch (error2) {
      if (this.Is(error2, "InvalidDataException"))
        return NativeToolExecutionResult.Reject("approved_plan_ref_required", b.ExceptionMessage(error2));
      throw error2;
    }
    if (isNew !== (NativeAppExecutionPlan.Target(tree, node) === null) || NativeAppExecutionPlan.Target(tree, node) !== null && !nativeDesignObjectRefEquals(NativeAppExecutionPlan.Target(tree, node), new NativeDesignObjectRef("dashboard", dashboardId ?? "")))
      return NativeToolExecutionResult.Reject("dashboard_target_mismatch", "Execute the approved Dashboard action and target.");
    task = b.SingleNode.ExecutionInstructions(tree, node);
    const normalizedTitle = trimBuilderWhitespace(title);
    if (normalizedTitle.length > 200)
      throw new NativeChildRuntimeError("ArgumentException", "title cannot exceed 200 characters. (Parameter 'title')", null, "title");
    const dashboardResources2 = nativeListObject(b.GetDashboardResources());
    const replay = await b.BusinessExecution.ResumePreparedAsync(context, tree, node, b.DashboardType, (value) => new NativeDesignObjectRef("dashboard", value.LayoutId), dashboardResources2.SaveDashboardAsync.bind(dashboardResources2), cancellationToken);
    if (replay !== null)
      return replay;
    const normalizedId = dashboardId === null || isBuilderWhitespace(dashboardId) ? null : trimBuilderWhitespace(dashboardId);
    if (isNew && normalizedId !== null)
      return NativeToolExecutionResult.Reject("dashboard_operation_invalid", "A new Dashboard must not specify an existing dashboardId.");
    if (!isNew && normalizedId === null)
      return NativeToolExecutionResult.Reject("dashboard_operation_invalid", "A Dashboard update requires dashboardId.");
    let existing = null;
    if (normalizedId !== null) {
      try {
        existing = await b.BusinessExecution.BaselineAsync(context, tree, node, b.DashboardType, cancellationToken);
      } catch (error2) {
        if (this.Is(error2, "OperationCanceledException") && b.IsCancellationRequested(cancellationToken))
          throw error2;
        if (this.Is(error2, "InvalidDataException"))
          return NativeToolExecutionResult.Reject("resource_baseline_conflict", b.ExceptionMessage(error2));
        return NativeToolExecutionResult.Reject("dashboard_load_failed", "The authoritative Dashboard could not be loaded.", { dashboardId: normalizedId });
      }
      if (existing === null)
        return NativeToolExecutionResult.Reject("dashboard_not_found", `Dashboard '${normalizedId}' was not found.`);
      if (!hasNativeDashboardSourceExtension(existing.Ext2))
        return rejectUnsupportedUpdate(normalizedId);
    }
    const operationKey = b.BusinessExecution.OperationId(context.Task.TenantId, tree, nativeListObject(planRef), NativeAppExecutionPlan.Target(tree, node) === null ? "create" : "update");
    let retryIdentity = null, resumableDraft = null;
    if (existing === null) {
      retryIdentity = { ParentAgentType: b.GetChildFactoryContext().AgentDefinition.AgentType, ChildAgentType: "DashboardAgent", Title: operationKey, TargetObjectKey: operationKey };
      resumableDraft = b.GetRuntimeState().TakeChildAgentRetryDraft(retryIdentity);
    }
    let initial = existing?.LayoutView ?? resumableDraft;
    const needsInitialization = existing !== null ? NativeDashboardFormSupport.NeedsInitialization(existing.LayoutView) : resumableDraft === null;
    if (needsInitialization) {
      initial = await NativeDashboardFormSupport.InitializeAsync(b.ResourceCatalog, existing?.Title ?? normalizedTitle, null, b.DefaultJsonNodeSerialization, b.JsonDomHashContext, cancellationToken);
      if (initial === null)
        return NativeToolExecutionResult.Reject("dashboard_form_sample_not_found", "Dashboard Form default sample was not found.");
    }
    const initialized = initial ?? invalid22("Dashboard Form definition is unavailable."), controls = NativeDashboardFormSupport.GetControlsSummary(initialized, b.JsonDomHashContext);
    const agent2 = b.GetChildFactoryContext().AgentRegistry.GetRequired("DashboardAgent");
    let childTask = trimBuilderWhitespace(task);
    const supplement = executionSupplement === null ? "" : trimBuilderWhitespace(executionSupplement);
    if (supplement.length > 0) {
      childTask += "\n\nExecution supplement (trusted runtime context):\n" + supplement;
      childTask += "\n\nBefore executing, reconcile this supplement with the approved plan into a coherent internal execution plan.";
    }
    try {
      const sequence2 = await createNativeChildAgentSequence(b.GetChildFactoryContext(), [nativeChildAgentRequest({
        AgentType: "DashboardAgent",
        UserMessage: b.SerializeDefaultChildMessage({ isNew, requirement: childTask, controls }),
        DisplayTitle: normalizedTitle,
        TargetObjectKey: normalizedId,
        OperationKey: operationKey,
        InitialDefinition: initialized,
        StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan,
        AdditionalContextFrames: [
          createNativeContextFrame(NativeDesignPlanExecutionFrame.Kind, nativeListObject(planRef).NodeId, { value: new NativeDesignPlanExecutionFrame(planRef, nativeListObject(tree.Revision).TreeHash), type: nativeDesignPlanExecutionFrameJsonType }),
          createNativeContextFrame(NativeDashboardAgentContext.FrameKind, normalizedId)
        ]
      })], cancellationToken);
      return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeDashboardDelegationContinuationState(agent2.OutputArtifactType, normalizedId, planRef), b.StorageSerializer);
    } catch (error2) {
      if (retryIdentity !== null && resumableDraft !== null)
        b.GetRuntimeState().SaveChildAgentRetryDraft({ Identity: retryIdentity, Definition: resumableDraft });
      throw error2;
    }
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || this.Bindings.ExceptionIs(error2, family);
  }
};
var NativeDashboardDelegationContinuation = class {
  Bindings;
  ResourceCatalog;
  IdGenerator;
  DashboardResources;
  constructor(Bindings, ResourceCatalog, IdGenerator, DashboardResources) {
    this.Bindings = Bindings;
    this.ResourceCatalog = ResourceCatalog;
    this.IdGenerator = IdGenerator;
    this.DashboardResources = DashboardResources;
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, state2 = readNativeDashboardDelegationContinuationState(nativeListObject(context).ContinuationState.getRawText()) ?? invalid22("DashboardAgent delegation continuation state is invalid.");
    const replay = await b.BusinessExecution.ReplayAsync(b.Factory, state2.PlanRef, cancellationToken);
    if (replay !== null)
      return replay;
    const child3 = nativeListObject(context.ChildResults).length === 1 ? nativeListObject(context.ChildResults[0]) : invalid22("DashboardAgent delegation must receive exactly one child result.");
    if (!child3.IsSuccessful || child3.Artifact === null)
      return NativeToolExecutionResult.Reject("delegated_agent_failed", child3.ErrorMessage ?? "DashboardAgent did not produce a completed Artifact.", { childRunId: nativeListObject(child3.Task).RunId, ErrorCode: child3.ErrorCode });
    if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
      return NativeToolExecutionResult.Reject("unexpected_delegated_agent_artifact", "DashboardAgent returned an unexpected Artifact type.", { childRunId: nativeListObject(child3.Task).RunId, expected: state2.ExpectedArtifactType, actual: child3.Artifact.ArtifactType });
    const document = new NativeJsonDocument(child3.Artifact.Content);
    try {
      const layout = document.rootElement.clone();
      const title = layout.valueKind === "Object" ? layout.tryGetProperty("title") : void 0;
      const artifactTitle = title?.valueKind === "String" ? title.getString() : null;
      let extension;
      if (state2.LayoutId !== null) {
        const existing = await this.DashboardResources.GetDashboardAsync(state2.LayoutId, cancellationToken);
        if (existing?.LayoutId !== state2.LayoutId || !hasNativeDashboardSourceExtension(existing.Ext2))
          return rejectUnsupportedUpdate(state2.LayoutId);
        extension = existing.Ext2;
      }
      let definition = new NativeDashboardDefinition({ Title: artifactTitle ?? "", LayoutId: state2.LayoutId, LayoutView: layout, ...extension === void 0 ? {} : { Ext2: extension } });
      const rejection = await validateNativeDashboardDelegationDefinition(definition, this.ResourceCatalog, b.JsonDomHashContext, cancellationToken);
      if (rejection !== null)
        return rejection;
      if (definition.LayoutId === null || isBuilderWhitespace(definition.LayoutId))
        definition = b.WithDashboardDefinition(definition, () => ({ LayoutId: this.IdGenerator.NextStringId() }));
      const saved = await b.BusinessExecution.SaveAsync(b.Factory, state2.PlanRef, definition, b.DashboardType, (value) => new NativeDesignObjectRef("dashboard", value.LayoutId), this.DashboardResources.SaveDashboardAsync.bind(this.DashboardResources), cancellationToken);
      const savedRejection = await validateNativeDashboardDelegationDefinition(saved, this.ResourceCatalog, b.JsonDomHashContext, cancellationToken);
      if (saved.LayoutId === null || isBuilderWhitespace(saved.LayoutId) || savedRejection !== null)
        invalid22("The host returned an incomplete or invalid Dashboard definition.");
      if (saved.LayoutId !== definition.LayoutId)
        invalid22("Dashboard save changed the assigned identity.");
      if (saved.Title !== definition.Title)
        invalid22("The host changed the submitted Dashboard title.");
      const permissions = await b.Permissions.EnsureAsync(b.Factory, state2.PlanRef, cancellationToken);
      const summary = child3.CompletionSummary ?? getNativeDashboardDelegationSummary(child3.StructuredOutcome);
      await b.Progress.RecordSavedAsync(b.Factory, state2.PlanRef, new NativeDesignObjectRef("dashboard", saved.LayoutId), nativeListObject(child3.Task).RunId, cancellationToken, null, summary);
      return new NativeToolExecutionResult({
        delegated: true,
        saved: true,
        status: "completed",
        agentType: "DashboardAgent",
        permissions,
        runId: b.FormatInt64Invariant(nativeListObject(child3.Task).RunId),
        summary,
        targetKey: saved.LayoutId,
        resourceRef: new NativeDesignObjectRef("dashboard", saved.LayoutId),
        operationId: await b.BusinessExecution.SavedOperationIdAsync(b.Factory, state2.PlanRef, cancellationToken),
        artifact: { type: child3.Artifact.ArtifactType, schemaVersion: child3.Artifact.SchemaVersion, contentHash: child3.Artifact.ContentHash }
      });
    } finally {
      document.dispose();
    }
  }
};
var nativeDashboardDelegationParameters = [
  { Name: "task", ClrType: "System.String", Optional: false },
  { Name: "title", ClrType: "System.String", Optional: false },
  { Name: "isNew", ClrType: "System.Boolean", Optional: false },
  { Name: "dashboardId", ClrType: "System.String", Optional: true, DefaultValue: null },
  { Name: "executionSupplement", ClrType: "System.String", Optional: true, DefaultValue: null },
  { Name: "planRef", ClrType: "Akmii.AIBuilder.Engine.DesignPlans.PlanRef", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Optional: true }
];
var NativeDashboardAgentDelegationTool = class _NativeDashboardAgentDelegationTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "delegate_to_dashboard_agent";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeDashboardAgentDelegationTool.ToolName;
  }
  get EventDisplayName() {
    return "Dashboard Agent";
  }
  get Description() {
    return "Delegate a dashboard-specific task to DashboardAgent and wait for its durable result.";
  }
  get AgentContextType() {
    return this.Operations.GetAgentContextInterfaceType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["title"]);
  }
  get InputSchemaJson() {
    return nativeDashboardDelegationInputSchema;
  }
  CreateHandler(context) {
    return this.Operations.MaterializeHandler(new NativeDashboardDelegationHandler(this.Operations.GetExecutionBindings(context)), nativeDashboardDelegationParameters);
  }
  CreateContinuationHandler(context) {
    const b = this.Operations.GetExecutionBindings(context), catalog = b.ResourceCatalog, idGenerator = b.GetIdGenerator(), resources = b.GetDashboardResources() ?? (() => {
      throw new NativeChildRuntimeError("InvalidOperationException", "The host must provide IDashboardResourceService before enabling the Dashboard Agent Tool.");
    })();
    return this.Operations.MaterializeContinuationHandler(new NativeDashboardDelegationContinuation(b, catalog, idGenerator, resources));
  }
};
var nativeDashboardDelegationInputSchema = `{
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "planRef": {"type":"object","additionalProperties":false,"required":["revisionId","nodeId"],"properties":{"revisionId":{"type":"string"},"nodeId":{"type":"string"}}},
    "task": {
      "type": "string",
      "minLength": 1,
      "maxLength": 16000,
      "description": "Complete execution instructions, including trusted identifiers resolved during planning that are intentionally absent from the user-visible plan."
    },
    "title": {
      "type": "string",
      "minLength": 1,
      "maxLength": 200,
      "description": "Business name of the Dashboard being created or updated, not the plan heading or a task description. Initializes a new page; the validated Form artifact's title is persisted."
    },
    "isNew": {
      "type": "boolean",
      "description": "True for a new Dashboard; false for an update. Must match the approved action and target."
    },
    "dashboardId": {
      "type": "string",
      "minLength": 1,
      "maxLength": 128,
      "description": "Existing persisted Dashboard object ID for an update. Never pass this parameter when creating a new Dashboard; omit it entirely."
    },
    "executionSupplement": {
      "type": "string",
      "minLength": 1,
      "maxLength": 8000,
      "description": "Trusted, user-confirmed clarification that resolves the current pending execution question. It may replace only the exact blocked value named by that input_required decision and may not otherwise expand or replace the approved plan."
    }
  },
  "required": ["task", "title", "isNew", "planRef"]
}`;

// dist/runtime/native-list-deletion-baselines-capture.js
var invalid23 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeListDeletionBaselineCapture = class {
  Baselines;
  Reader;
  Serialization;
  constructor(Baselines, Reader, Serialization) {
    this.Baselines = Baselines;
    this.Reader = Reader;
    this.Serialization = Serialization;
  }
  async CaptureAsync(context, tree, node, targets, ct) {
    const original = await this.Baselines.ResolveAsync(context, tree, node, ct) ?? invalid23("Deletion requires a fixed existing Data List baseline.");
    let definition = this.Baselines.ReadDataListDefinition(original.Definition);
    if (nativeListObject(nativeListObject(tree).Revision).Status !== NativeDesignPlanStatus.Draft)
      invalid23("Only draft plans may capture deletion dependencies.");
    definition = await this.Reader.ExpandAsync(nativeListObject(nativeListObject(context).HostServices).DataLists ?? invalid23("Data List object queries are unavailable."), definition, targets, ct);
    const payload = this.Serialization.SerializeContextDefinitionToElement(definition);
    if (this.Baselines.Bindings.Integrity.Hash(payload) === original.ContentHash)
      return [tree, node, definition];
    const expanded = {
      ...original,
      BaselineId: nativeListObject(context.IdGenerator).NextStringId(),
      Definition: payload,
      ContentHash: this.Baselines.Bindings.Integrity.Hash(payload),
      CapturedAt: this.Baselines.Bindings.Clock.UtcNow()
    };
    node = { ...nativeListObject(node), Contract: { ...nativeListObject(node.Contract), Baseline: new NativeResourceBaselineRef(nativeListObject(tree.Revision).RevisionId, expanded.BaselineId, expanded.ResourceRef, expanded.ContentHash) } };
    tree = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Baselines: [...nativeListEnumerable(nativeListObject(tree.Revision).Baselines ?? []), expanded] }, [...mapNativeListSequence(tree.Nodes, (item) => nativeListObject(item).NodeId === node.NodeId ? node : item)]);
    this.Baselines.Bindings.Integrity.Validate(tree, this.Baselines.Validator.Bindings.Query);
    return [tree, node, definition];
  }
};

// dist/runtime/native-list-object-load.js
var invalid24 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var containsTarget = (source2, target2) => anyNativeListSequence(source2, (item) => nativeDataListDeletionTargetEquals(item, target2));
var NativeListObjectLoad = class {
  Baselines;
  Reader;
  Primitives;
  constructor(Baselines, Reader, Primitives) {
    this.Baselines = Baselines;
    this.Reader = Reader;
    this.Primitives = Primitives;
  }
  async LoadProjectionAsync(context, tree, node, listId, ct) {
    const service2 = nativeListObject(nativeListObject(context).HostServices).DataLists;
    const basis = await readNativeListFieldProjection(service2, listId, ct);
    if (basis === null)
      return null;
    const index = await nativeListObject(service2).ListObjectsAsync(listId, ct) ?? invalid24("The List object index is unavailable.");
    let captured = null;
    if (tree !== null && nativeListObject(nativeListObject(node).Contract).Baseline !== null) {
      const baseline = await this.Baselines.ResolveAsync(context, tree, node, ct) ?? invalid24("The approved List baseline is unavailable.");
      const frozen = this.Baselines.ReadDataListDefinition(baseline.Definition);
      captured = await this.Reader.ReadCapturedObjectsAsync(service2, frozen, ct);
      if (this.Baselines.Bindings.Integrity.Hash(this.Primitives.SerializeContextDefinitionToElement(captured)) !== this.Baselines.Bindings.Integrity.Hash(this.Primitives.SerializeContextDefinitionToElement(frozen)))
        invalid24("A captured List object changed after planning. Replan the current target and obtain approval.");
    }
    const views = captured === null ? [] : [...nativeListEnumerable(captured.Layouts)], forms = captured === null ? [] : [...nativeListEnumerable(captured.Forms)];
    const notifications = captured === null ? [] : [...nativeListEnumerable(captured.Notifications)], workflows = captured === null ? [] : [...nativeListEnumerable(captured.Workflows)];
    const mappings = captured === null ? [] : [...nativeListEnumerable(captured.ListFlowMappings)], publicForms = captured === null ? [] : [...nativeListEnumerable(captured.PublicForms)];
    const targets = new Set(concatNativeListSequence(mapNativeListSequence(nativeListObject(nativeListObject(node).Contract).ResourceRefs, (reference2) => nativeListObject(reference2).Id), tree === null ? [] : mapNativeListSequence(filterSequence(tree.Nodes, (item) => nativeListObject(item).ParentNodeId === node.NodeId && nativeListObject(item.Contract).TargetRef !== null), (item) => nativeListObject(nativeListObject(nativeListObject(item).Contract).TargetRef).Id)));
    for (const entry of filterSequence(index.Views, (item) => targets.has(nativeListObject(item).LayoutId) && allNativeListSequence(views, (view) => nativeListObject(view).LayoutId !== item.LayoutId)))
      views.push(await nativeListObject(service2).GetViewAsync(listId, nativeListObject(entry).LayoutId, ct) ?? invalid24("The target view is unavailable."));
    for (const entry of filterSequence(index.Forms, (item) => targets.has(nativeListObject(item).LayoutId) && allNativeListSequence(forms, (form) => nativeListObject(form).LayoutId !== item.LayoutId)))
      forms.push(await nativeListObject(service2).GetFormAsync(listId, nativeListObject(entry).LayoutId, ct) ?? invalid24("The target form is unavailable."));
    for (const entry of filterSequence(index.Notifications, (item) => targets.has(nativeListObject(item).NotificationId) && allNativeListSequence(notifications, (notification) => nativeListInvariantId(nativeListObject(notification).ID) !== item.NotificationId)))
      notifications.push(await nativeListObject(service2).GetNotificationAsync(listId, nativeListObject(entry).NotificationId, ct) ?? invalid24("The target notification is unavailable."));
    for (const entry of filterSequence(index.Workflows, (item) => (targets.has(nativeListObject(item).MappingId) || item.WorkflowId !== null && targets.has(item.WorkflowId) || anyNativeListSequence(notifications, (notification) => {
      const category2 = nativeListObject(notification).CategoryID;
      return (category2 === null ? null : nativeListInvariantId(category2)) === item.MappingId;
    })) && allNativeListSequence(mappings, (mapping) => nativeListInvariantId(nativeListObject(mapping).ID) !== item.MappingId))) {
      const bundle = await nativeListObject(service2).GetWorkflowBundleAsync(listId, nativeListObject(entry).MappingId, ct) ?? invalid24("The target Workflow is unavailable.");
      workflows.push(bundle.Workflow);
      mappings.push(bundle.Mapping);
      for (const trigger of filterSequence(bundle.Triggers, (item) => allNativeListSequence(notifications, (other) => nativeListObject(other).ID !== nativeListObject(item).ID)))
        notifications.push(trigger);
    }
    for (const entry of filterSequence(index.PublicForms, (item) => targets.has(nativeListObject(item).PublicFormId) && allNativeListSequence(publicForms, (form) => nativeListInvariantId(nativeListObject(form).ID) !== item.PublicFormId)))
      publicForms.push(await nativeListObject(service2).GetPublicFormAsync(listId, nativeListObject(entry).PublicFormId, ct) ?? invalid24("The target Public Form is unavailable."));
    return {
      ...basis,
      Layouts: views,
      Forms: forms,
      Notifications: notifications,
      Workflows: workflows,
      ListFlowMappings: mappings,
      PublicForms: publicForms,
      AdditionalProperties: new NativeJsonDictionary({ kind: "json-element" }, [["objectIndex", this.Primitives.SerializeContextObjectIndexToElement(index)]])
    };
  }
  async LoadTargetsAsync(context, arguments_, ct) {
    const current = nativeListObject(nativeListObject(context).AgentContext).Current;
    if (!this.Primitives.ContextType.is(current))
      return;
    const definition = current.State.ListDefinition;
    if (definition === null)
      return;
    const indexJson = nativeListObject(definition.AdditionalProperties).get("objectIndex");
    if (indexJson === void 0)
      return;
    const index = this.Primitives.DeserializeContextObjectIndex(indexJson);
    const targets = new Set(mapNativeListSequence(filterSequence(nativeListObject(arguments_).values(), (item) => item !== null), (item) => this.Primitives.ConvertToInvariantString(item) ?? ""));
    if (arguments_.has("operation") && this.Primitives.ConvertToInvariantString(arguments_.get("operation")) === "update" && (arguments_.has("targetDefault") && arguments_.get("targetDefault") === true || arguments_.has("isDefault") && arguments_.get("isDefault") === true))
      for (const view of filterSequence(nativeListObject(index).Views, (item) => nativeListObject(item).IsDefault))
        targets.add(nativeListObject(view).LayoutId);
    const service2 = nativeListObject(context.HostServices).DataLists;
    const views = [...nativeListEnumerable(definition.Layouts)], forms = [...nativeListEnumerable(definition.Forms)];
    const notifications = [...nativeListEnumerable(definition.Notifications)], workflows = [...nativeListEnumerable(definition.Workflows)];
    const mappings = [...nativeListEnumerable(definition.ListFlowMappings)], publicForms = [...nativeListEnumerable(definition.PublicForms)];
    let missingViews = [...filterSequence(nativeListObject(index).Views, (item) => targets.has(nativeListObject(item).LayoutId) && allNativeListSequence(views, (view) => nativeListObject(view).LayoutId !== item.LayoutId))];
    const frame2 = readNativeListDesignPlanExecutionFrame(context.AgentContext.GetRequired(this.Primitives.ContextType).Requirements.ContextScope);
    if (missingViews.length > 0 && frame2 !== null) {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(frame2.PlanRef).RevisionId, ct) ?? invalid24("The approved List plan is unavailable.");
      const deletion = nativeListObject(this.Baselines.Validator.Resolve(tree, frame2.PlanRef).Contract).DataListDeletion;
      missingViews = [...filterSequence(missingViews, (view) => deletion === null || !containsTarget(deletion.Targets, { Kind: NativeDataListDeletionKind.View, Id: nativeListObject(view).LayoutId }))];
    }
    for (const item of missingViews)
      views.push(await nativeListObject(service2).GetViewAsync(nativeListObject(definition.ListInfo).ListId, nativeListObject(item).LayoutId, ct) ?? invalid24("Target view is unavailable."));
    for (const item of filterSequence(nativeListObject(index).Forms, (item2) => targets.has(nativeListObject(item2).LayoutId) && allNativeListSequence(forms, (form) => nativeListObject(form).LayoutId !== item2.LayoutId)))
      forms.push(await nativeListObject(service2).GetFormAsync(nativeListObject(definition.ListInfo).ListId, nativeListObject(item).LayoutId, ct) ?? invalid24("Target form is unavailable."));
    for (const item of filterSequence(nativeListObject(index).Notifications, (item2) => targets.has(nativeListObject(item2).NotificationId) && allNativeListSequence(notifications, (notification) => nativeListInvariantId(nativeListObject(notification).ID) !== item2.NotificationId)))
      notifications.push(await nativeListObject(service2).GetNotificationAsync(nativeListObject(definition.ListInfo).ListId, nativeListObject(item).NotificationId, ct) ?? invalid24("Target notification is unavailable."));
    for (const item of filterSequence(nativeListObject(index).PublicForms, (item2) => targets.has(nativeListObject(item2).PublicFormId) && allNativeListSequence(publicForms, (form) => nativeListInvariantId(nativeListObject(form).ID) !== item2.PublicFormId)))
      publicForms.push(await nativeListObject(service2).GetPublicFormAsync(nativeListObject(definition.ListInfo).ListId, nativeListObject(item).PublicFormId, ct) ?? invalid24("Target Public Form is unavailable."));
    for (const item of filterSequence(nativeListObject(index).Workflows, (item2) => (targets.has(nativeListObject(item2).MappingId) || item2.WorkflowId !== null && targets.has(item2.WorkflowId) || anyNativeListSequence(notifications, (notification) => {
      const category2 = nativeListObject(notification).CategoryID;
      return (category2 === null ? null : nativeListInvariantId(category2)) === item2.MappingId;
    })) && allNativeListSequence(mappings, (mapping) => nativeListInvariantId(nativeListObject(mapping).ID) !== item2.MappingId))) {
      const bundle = await nativeListObject(service2).GetWorkflowBundleAsync(nativeListObject(definition.ListInfo).ListId, nativeListObject(item).MappingId, ct) ?? invalid24("Target Workflow is unavailable.");
      workflows.push(bundle.Workflow);
      mappings.push(bundle.Mapping);
      for (const trigger of filterSequence(bundle.Triggers, (trigger2) => allNativeListSequence(notifications, (notification) => nativeListObject(notification).ID !== nativeListObject(trigger2).ID)))
        notifications.push(trigger);
    }
    await context.AgentContext.UpdateStateAsync(this.Primitives.ContextType, (current2) => new NativeListAgentState(current2.State.Codecs, {
      ...current2.State,
      ListDefinition: { ...definition, Layouts: views, Forms: forms, Notifications: notifications, Workflows: workflows, ListFlowMappings: mappings, PublicForms: publicForms }
    }), ct);
  }
};

// dist/runtime/native-control-tool-support.js
function invalidData11(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation11(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function argument9(message2, parameter2) {
  throw new NativeChildRuntimeError("ArgumentException", parameter2 === void 0 ? message2 : `${message2} (Parameter '${parameter2}')`, null, parameter2 ?? null);
}
function nullReference15() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
var NativeControlToolSupport = class extends NativeFormControlBuildSupport {
  Bindings;
  constructor(Bindings) {
    super(Bindings);
    this.Bindings = Bindings;
  }
  ReadOperation(context) {
    let intent;
    if (context instanceof NativeWorkflowControlAgentContext)
      intent = context.Requirements.ControlIntent;
    else if (context instanceof NativeDashboardAnalyticsControlAgentContext)
      intent = context.Requirements.ControlIntent;
    else if (context instanceof NativeWorkflowTableControlAgentContext)
      intent = context.Requirements.ControlIntent;
    else if (context instanceof NativeWorkflowKanbanControlAgentContext)
      intent = context.Requirements.ControlIntent;
    else if (context instanceof NativeWorkflowGanttControlAgentContext)
      intent = context.Requirements.ControlIntent;
    else if (context instanceof NativeWorkflowCollectionControlAgentContext)
      intent = context.Requirements.ControlIntent;
    else if (context instanceof NativeWorkflowSublistControlAgentContext)
      intent = context.Requirements.ControlIntent;
    else {
      if (context === null)
        nullReference15();
      return invalidOperation11(`Agent '${context.AgentType}' cannot use workflow control Tools.`);
    }
    if (intent.valueKind === "Object" && intent.tryGetProperty("controlType") === void 0) {
      const instructions = intent.tryGetProperty("Instructions");
      if (instructions?.valueKind === "String") {
        const parsed = this.TryParseIntent(instructions.getString());
        if (parsed !== null)
          intent = parsed;
      }
    }
    if (intent.valueKind !== "Object")
      invalidData11("Control intent must be a JSON object.");
    const controlType = intent.tryGetProperty("controlType");
    if (controlType?.valueKind !== "String" || isBuilderWhitespace(controlType.getString()))
      invalidData11("Control intent is missing controlType.");
    const type3 = controlType.getString();
    validateNativeFormControlTypeName(type3);
    const operationElement = intent.tryGetProperty("operation");
    const operation4 = operationElement === void 0 ? "create" : operationElement.getString() ?? "create";
    if (operation4 === "create")
      return { Kind: NativeControlOperationKind.Create, ControlType: type3, TargetControlId: null, ExistingControl: null };
    if (operation4 !== "update")
      invalidData11("Control operation must be create or update.");
    const targetId2 = intent.getProperty("targetControlId").getString() ?? invalidData11("A control update requires targetControlId.");
    const existing = this.Bindings.DeserializeDefaultJsonObject(intent.getProperty("existingControl")) ?? invalidData11("A control update requires existingControl.");
    return { Kind: NativeControlOperationKind.Update, ControlType: type3, TargetControlId: targetId2, ExistingControl: existing };
  }
  TryParseIntent(source2) {
    if (source2 === null || isBuilderWhitespace(source2))
      return null;
    try {
      const document = new NativeJsonDocument(source2);
      try {
        if (document.rootElement.valueKind === "Object")
          return document.rootElement.clone();
      } finally {
        document.dispose();
      }
    } catch (error2) {
      if (!(error2 instanceof NativeJsonParseError))
        throw error2;
    }
    return null;
  }
  async BuildFromRequestAsync(request, depth, cancellationToken, parentType = null) {
    if (depth > 20)
      invalidData11("A control subtree cannot exceed 20 nested children levels.");
    if (request.valueKind !== "Object")
      argument9("Each child control must be an object.", "request");
    const type3 = request.getProperty("type").getString() ?? "";
    validateNativeFormControlTypeName(type3);
    if (type3 === "toggle-panel" && parentType !== "toggle")
      argument9("A toggle-panel must belong to a toggle control.");
    const properties3 = request.tryGetProperty("properties") ?? argument9("Each child control requires properties.", "request");
    if (properties3.valueKind !== "Array")
      argument9("Control properties must be an array.", "request");
    const contract4 = await this.LoadControlToolContractAsync(type3, cancellationToken);
    const control = await this.LoadDefaultControlSampleAsync(type3, cancellationToken);
    NativeSampleJsonIdRegenerator.RegenerateIds(control);
    applyNativeControlToolOverrides(control, properties3, contract4, true, true, this.Bindings.CurrentCulture, this.Bindings.Normalization, this.Bindings.JsonDomHashContext);
    const children = request.tryGetProperty("children");
    if (children !== void 0) {
      if (children.valueKind !== "Array")
        argument9("Control children must be an array.", "request");
      const target2 = control.get("children")?.asArray() ?? invalidData11(`Default sample for control type '${type3}' does not expose a children array.`);
      if (type3 === "toggle")
        target2.clear();
      for (const child3 of children.enumerateArray())
        target2.add(await this.BuildFromRequestAsync(child3, depth + 1 | 0, cancellationToken, type3));
    }
    return control;
  }
  GetRequiredDefinition(context) {
    if (context === null)
      nullReference15();
    const state2 = this.Bindings.StateFromObject(context.StateObject), definition = state2?.Definition;
    return definition instanceof NativeJsonElement ? definition : invalidOperation11(`Agent '${context.AgentType}' does not currently have a control definition.`);
  }
  GetCurrentDefinition(context) {
    return NativeJsonDomNode.parse(this.GetRequiredDefinition(context).getRawText(), void 0, {}, this.Bindings.JsonDomHashContext)?.asObject() ?? invalidData11("Current control definition must be a JSON object.");
  }
  async GetOrInitializeDefinitionAsync(agentContext, cancellationToken) {
    if (agentContext === null)
      nullReference15();
    const state2 = this.Bindings.StateFromObject(agentContext.Current.StateObject), definition = state2?.Definition;
    if (definition instanceof NativeJsonElement)
      return definition;
    const current = agentContext.Current;
    const existing = current instanceof NativeWorkflowTableControlAgentContext ? this.ExistingControl(current.Requirements.ControlIntent) : current instanceof NativeWorkflowKanbanControlAgentContext ? this.ExistingControl(current.Requirements.ControlIntent) : current instanceof NativeWorkflowGanttControlAgentContext ? this.ExistingControl(current.Requirements.ControlIntent) : current instanceof NativeWorkflowCollectionControlAgentContext ? this.ExistingControl(current.Requirements.ControlIntent) : current instanceof NativeWorkflowSublistControlAgentContext ? this.ExistingControl(current.Requirements.ControlIntent) : null;
    if (existing === null)
      invalidOperation11(`Agent '${agentContext.Current.AgentType}' does not currently have a control definition.`);
    await agentContext.SetDefinitionAsync(existing, cancellationToken);
    return existing;
  }
  ExistingControl(intent) {
    if (intent.valueKind !== "Object")
      return null;
    const existing = intent.tryGetProperty("existingControl");
    return existing?.valueKind === "Object" ? existing.clone() : null;
  }
};

// dist/runtime/native-list-object-deletions.js
var invalid25 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeListObjectDeletions = class {
  BusinessExecution;
  Validation;
  Bindings;
  constructor(BusinessExecution, Validation, Bindings) {
    this.BusinessExecution = BusinessExecution;
    this.Validation = Validation;
    this.Bindings = Bindings;
  }
  async ApplyDeletionsAsync(context, definition, ct) {
    const list = nativeListObject(nativeListObject(context).AgentContext).GetRequired(this.Bindings.ContextType);
    const frame2 = readNativeListDesignPlanExecutionFrame(list.Requirements.ContextScope);
    if (frame2 === null)
      return;
    const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(frame2.PlanRef).RevisionId, ct) ?? invalid25("The approved deletion plan is unavailable.");
    const node = this.BusinessExecution.Baselines.Validator.Resolve(tree, frame2.PlanRef);
    if (nativeListObject(node.Contract).DataListDeletion === null)
      return;
    const baseline = await this.BusinessExecution.BaselineAsync(context, tree, node, this.BusinessExecution.Baselines.Bindings.DefinitionTypes.DataList, ct) ?? invalid25("The approved deletion baseline is unavailable.");
    const service2 = nativeListObject(context.HostServices).DataLists, listId = nativeListObject(nativeListObject(definition).ListInfo).ListId;
    const write = new NativeListObjectWriteSession({ AgentContext: context.AgentContext, ContextType: this.Bindings.ContextType, Equivalence: this.Bindings.Equivalence, Resources: service2 }, ct);
    for (const value of filterSequence(baseline.Notifications, (item) => allNativeListSequence(definition.Notifications, (current) => nativeListObject(current).ID !== nativeListObject(item).ID))) {
      const item = nativeListObject(value), notificationId = nativeListInvariantId(item.ID);
      let category2;
      if ((category2 = item.CategoryID) !== null && category2 > 1n && anyNativeListSequence(baseline.ListFlowMappings, (mapping) => nativeListObject(mapping).ID === item.CategoryID && allNativeListSequence(definition.ListFlowMappings, (current) => nativeListObject(current).ID !== mapping.ID)))
        continue;
      const state2 = context.AgentContext.GetRequired(this.Bindings.ContextType).State;
      const categoryId = item.CategoryID, bundleKey = "workflow:" + (categoryId === null ? "" : nativeListInvariantId(categoryId));
      let bundle;
      const removedByBundle = (category2 = item.CategoryID) !== null && category2 > 1n && !nativeListObject(state2.PendingObjectWrites).has(bundleKey) && nativeListObject(state2.ObjectWrites).has(bundleKey) && (bundle = this.Bindings.WorkflowBundleType.deserialize(nativeListObject(state2.ObjectWrites).get(bundleKey))) !== null && allNativeListSequence(bundle.Triggers, (trigger) => nativeListObject(trigger).ID !== item.ID);
      await write.Delete(listId, NativeDataListObjectKind.Notification, notificationId, async () => {
        await nativeListObject(service2).WriteNotificationAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Delete, null, [notificationId]), ct);
      }, null, removedByBundle);
    }
    for (const value of filterSequence(baseline.ListFlowMappings, (item) => allNativeListSequence(definition.ListFlowMappings, (current) => nativeListObject(current).ID !== nativeListObject(item).ID))) {
      const mappingId = nativeListInvariantId(nativeListObject(value).ID);
      await write.Delete(listId, NativeDataListObjectKind.WorkflowBundle, mappingId, async () => {
        await nativeListObject(service2).WriteWorkflowBundleAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Delete, null, [mappingId]), ct);
      });
    }
    for (const item of filterSequence(baseline.Layouts, (item2) => allNativeListSequence(definition.Layouts, (current) => nativeListObject(current).LayoutId !== nativeListObject(item2).LayoutId)))
      await write.Delete(listId, NativeDataListObjectKind.View, nativeListObject(item).LayoutId, async () => {
        await nativeListObject(service2).WriteViewAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Delete, null, [item.LayoutId]), ct);
      });
    for (const item of filterSequence(baseline.Forms, (item2) => allNativeListSequence(definition.Forms, (current) => nativeListObject(current).LayoutId !== nativeListObject(item2).LayoutId)))
      await write.Delete(listId, NativeDataListObjectKind.Form, nativeListObject(item).LayoutId, async () => {
        await nativeListObject(service2).WriteFormAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Delete, null, [item.LayoutId]), ct);
      });
    for (const item of filterSequence(baseline.PublicForms, (item2) => allNativeListSequence(definition.PublicForms, (current) => nativeListObject(current).ID !== nativeListObject(item2).ID))) {
      const formId = nativeListInvariantId(nativeListObject(item).ID);
      await write.Delete(listId, NativeDataListObjectKind.PublicForm, formId, async () => {
        await nativeListObject(service2).WritePublicFormAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Delete, null, [formId]), ct);
      });
    }
    const replacements = nativeListObject(nativeListObject(node.Contract).DataListDeletion).FieldReplacements;
    const fields = replacements !== null && replacements.length > 0 ? [...mapNativeListSequence(filterSequence(nativeListObject(nativeListObject(node.Contract).DataListDeletion).Targets, (target2) => nativeListObject(target2).Kind === NativeDataListDeletionKind.Field), (target2) => nativeListObject(target2).Id)] : [];
    for (const fieldId of fields) {
      const field = this.BusinessExecution.Baselines.Validator.Bindings.Query.SingleOrDefault(baseline.Fields, (item) => nativeListObject(item).FieldId === fieldId);
      if (field === null || field.IsSystem || this.Validation.IsProtectedField(field, nativeListObject(baseline.ListInfo).Type) || anyNativeListSequence(definition.Fields, (item) => nativeListObject(item).FieldId === fieldId))
        invalid25("Only explicitly approved non-system fields absent from the final definition may be deleted.");
    }
    if (fields.length > 0)
      await write.Delete(listId, NativeDataListObjectKind.Fields, listId, () => nativeListObject(service2).WriteFieldsAsync(listId, new NativeDataListObjectWrite(NativeDataListObjectWriteMode.Update, new NativeDataListFieldChanges(null, fields)), ct), fields);
  }
};

// dist/runtime/native-app-delegation-tool.js
var invalid26 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function completionData(b, tree, permissionState) {
  const core = b.AppExecution.Bindings.Core;
  return {
    completed: true,
    saved: nativeListObject(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects).size > 0,
    resources: nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects,
    verifiedPortalResourceChanges: core.VerifiedPortalResourceChanges(tree),
    deletedResources: core.DeletedResources(tree),
    skippedConnections: core.SkippedConnectionTitles(tree),
    permissions: (() => {
      const state2 = permissionState();
      return core.PermissionOutcomes(tree, state2 === null ? null : { GetConfirmedPermissionStatus: (reference2) => {
        const status = state2.GetConfirmedPermissionStatus(reference2);
        return status === null ? null : b.Primitives.PermissionApplyStatusToString(status);
      } });
    })(),
    publications: [...b.Primitives.SelectMany(b.Primitives.Values(nativeListObject(nativeListObject(nativeListObject(tree.Revision).Execution).Operations)), (operation4) => nativeListObject(operation4).Publications ?? [])]
  };
}
var NativeAppDelegationHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async DelegateAsync(planRef, cancellationToken) {
    const b = this.Bindings, context = b.Factory, p = b.Primitives;
    if (b.Task(context).AgentType !== "AppChatAgent" || b.DesignPlans(context) === null)
      return NativeToolExecutionResult.Reject("approved_app_plan_required", "Pass the current approved application rootPlanRef.");
    const confirmation = await b.AppExecution.ConfirmationAsync(context, cancellationToken, planRef);
    if (confirmation?.Status !== NativePlanConfirmationStatus.Approved || !nativePlanRefEquals(confirmation.RootPlanRef, planRef))
      return NativeToolExecutionResult.Reject("approved_app_plan_required", "Pass the current approved application rootPlanRef.");
    const tree = await nativeListObject(b.DesignPlans(context)).GetAsync(b.Task(context).TenantId, nativeListObject(planRef).RevisionId, cancellationToken) ?? invalid26("Application plan is unavailable.");
    const root = b.Validator.Resolve(tree, planRef);
    if (root.Kind !== "app-plan" || !b.AppExecution.MatchesScope(context, tree, planRef, confirmation))
      return NativeToolExecutionResult.Reject("app_plan_scope_mismatch", "The plan must match this application chat and approved card.");
    const resources = [...filterSequence(tree.Nodes, (node) => nativeListObject(node).ParentNodeId === root.NodeId)];
    const requirementIds = p.ToOrdinalStringSet(concatNativeListSequence(root.RequirementRefs, p.SelectMany(resources, (node) => nativeListObject(node).RequirementRefs)));
    const sequence2 = await createNativeChildAgentSequence(b.ChildFactoryContext(context), [nativeChildAgentRequest({
      AgentType: "AppAgent",
      DisplayTitle: root.Title,
      OperationKey: `app:execute:${nativeListObject(planRef).RevisionId ?? ""}`,
      StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan,
      UserMessage: writeNativeAppAgentRequirements(new NativeAppAgentRequirements({
        PlanRef: planRef,
        TreeHash: nativeListObject(tree.Revision).TreeHash,
        Context: new NativeJsonDictionary({ kind: "json-element" }, [["approvedApplication", new NativeJsonElement(writeNativeApprovedApplication({
          Language: nativeListObject(tree.Revision).Language,
          Markdown: root.Markdown,
          requirements: [...filterSequence(tree.Revision.Requirements, (requirement) => p.ContainsString(requirementIds, nativeListObject(requirement).Id))],
          resources: [...mapNativeListSequence(resources, (node) => ({
            Key: nativeListObject(node).Key,
            Title: node.Title,
            Markdown: node.Markdown,
            PlannerAgentType: node.PlannerAgentType,
            Contract: node.Contract,
            ExecutionDependsOn: node.ExecutionDependsOn,
            RequirementRefs: node.RequirementRefs,
            planRef: createNativePlanRef(node.RevisionId, node.NodeId, node.ContentHash),
            savedObject: b.AppExecution.Bindings.Core.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, node.NodeId),
            deletedObject: nativeListObject(node.Contract).DeleteConnection && b.AppExecution.Bindings.Core.IsNodeComplete(tree, nativeListObject(node)) ? node.Contract.TargetRef : null,
            publications: b.AppExecution.Bindings.Core.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId)?.Publications ?? null
          }))]
        }, b.Models), { maxDepth: 224 })]])
      }), createNativeAppAgentJsonTypes())
    })], cancellationToken);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, planRef, b.StorageSerializer);
  }
};
var NativeAppDelegationContinuation = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ReadBlockersAsync(rootRunId, cancellationToken) {
    const b = this.Bindings, context = b.Factory, p = b.Primitives;
    if (b.ExecutionStore(context) === null)
      return [];
    const tasks = await b.GetTasksByPlanAsync(nativeListObject(b.ExecutionStore(context)), b.Task(context).TenantId, b.Task(context).PlanId, cancellationToken);
    const descendants = p.NewLongSet([rootRunId]);
    let changed;
    do {
      changed = false;
      for (const task of nativeListObject(tasks)) {
        const parent = nativeListObject(task).ParentRunId;
        if (parent !== null && p.ContainsLong(descendants, parent)) {
          const added = p.AddLong(descendants, task.RunId);
          changed = changed || added;
        }
      }
    } while (changed);
    const blockers = [];
    for (const task of filterSequence(tasks, (task2) => p.ContainsLong(descendants, nativeListObject(task2).RunId) && task2.Status === NativeTaskStatus.Failed)) {
      const attempt = await b.GetLatestAttemptAsync(nativeListObject(b.ExecutionStore(context)), b.Task(context).TenantId, task.RunId, cancellationToken);
      if (attempt !== null && (!isBuilderWhitespace(attempt.ErrorCode ?? "") || !isBuilderWhitespace(attempt.ErrorMessageSafe ?? "")))
        blockers.push(new NativeAppExecutionBlocker(task.RunId, task.AgentType, attempt.ErrorCode, attempt.ErrorMessageSafe));
    }
    for (const task of filterSequence(tasks, (task2) => p.ContainsLong(descendants, nativeListObject(task2).RunId))) {
      const checkpoint = await b.GetCheckpointAsync(nativeListObject(b.ExecutionStore(context)), b.Task(context).TenantId, task.RunId, cancellationToken);
      if (checkpoint === null)
        continue;
      const callNames = p.NewOrdinalDictionary(), latestResults = p.NewOrdinalDictionary();
      for (const content of p.SelectMany(checkpoint.Messages, (message2) => p.Contents(message2))) {
        const call = p.AsFunctionCall(content);
        if (call !== null)
          p.Set(callNames, p.CallId(call), p.CallName(call));
        else {
          const result = p.AsFunctionResult(content);
          if (result !== null) {
            const name = p.TryGetValue(callNames, p.ResultCallId(result));
            if (name.found)
              p.Set(latestResults, name.value, p.ResultValue(result));
          }
        }
      }
      for (const result of p.Values(latestResults)) {
        const json25 = p.SerializeDefaultObjectToElement(result);
        if (json25.valueKind !== "Object")
          continue;
        const error2 = readNativeAppToolResultPayload(json25)?.Error;
        if (error2 !== null && error2 !== void 0)
          blockers.push(new NativeAppExecutionBlocker(task.RunId, task.AgentType, error2.Code, error2.Message));
      }
    }
    return blockers;
  }
  async ResumeAsync(context, cancellationToken) {
    const b = this.Bindings, factory = b.Factory;
    if (nativeListObject(nativeListObject(context).ChildResults).length !== 1)
      return NativeToolExecutionResult.Reject("app_execution_failed", "One application execution result is required.");
    const child3 = nativeListObject(context.ChildResults[0]);
    if (!child3.IsSuccessful || child3.Artifact?.ArtifactType !== "app-orchestration-result")
      return child3.StructuredOutcome !== null ? new NativeToolExecutionResult(child3.StructuredOutcome.clone()) : NativeToolExecutionResult.Reject("app_execution_failed", child3.ErrorMessage ?? "Application execution did not complete.");
    const reference2 = readNativeAppDelegationPlanRef(context.ContinuationState) ?? invalid26("Missing application plan reference.");
    const tree = await nativeListObject(b.DesignPlans(factory)).GetAsync(b.Task(factory).TenantId, reference2.RevisionId, cancellationToken) ?? invalid26("Application execution plan disappeared.");
    b.Validator.Resolve(tree, reference2);
    if (!b.AppExecution.Bindings.Core.IsComplete(tree)) {
      const blockers = await this.ReadBlockersAsync(nativeListObject(child3.Task).RunId, cancellationToken);
      return NativeToolExecutionResult.Reject("app_execution_incomplete", "Some application resources have not been saved. Report saved and unfinished resources separately; retain saved progress when recovering.", {
        savedResources: [...mapNativeListSequence(filterSequence(tree.Nodes, (node) => b.AppExecution.Bindings.Core.Dictionary.ContainsKey(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, nativeListObject(node).NodeId)), (node) => ({ Key: nativeListObject(node).Key, Title: node.Title, savedObject: b.AppExecution.Bindings.Core.Dictionary.Get(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, node.NodeId) }))],
        unfinishedResources: [...mapNativeListSequence(filterSequence(requiredNativeDesignPlanExecutionNodes(tree), (node) => !b.AppExecution.Bindings.Core.IsNodeComplete(tree, node)), (node) => ({ Key: node.Key, Title: node.Title }))],
        verifiedPortalResourceChanges: b.AppExecution.Bindings.Core.VerifiedPortalResourceChanges(tree),
        executionSummary: child3.CompletionSummary ?? child3.Artifact?.Content ?? null,
        blockers
      });
    }
    let permissionState = null;
    try {
      const executionStore = b.ExecutionStore(factory), checkpoint = executionStore !== null ? await b.GetCheckpointAsync(executionStore, b.Task(factory).TenantId, nativeListObject(child3.Task).RunId, cancellationToken) : null;
      permissionState = NativeTaskRuntimeStateAccessor.Create(checkpoint?.StateData ?? null, b.RuntimeStateSerializer);
    } catch (error2) {
      if ((error2 instanceof NativeChildRuntimeError && error2.exceptionType === "OperationCanceledException" || b.Primitives.ExceptionIs(error2, "OperationCanceledException")) && b.Primitives.IsCancellationRequested(cancellationToken))
        throw error2;
      nativeListObject(b.Logger(factory)).LogWarning(error2, "Could not load confirmed permission outcomes for application run {RunId}.", nativeListObject(child3.Task).RunId);
    }
    return NativeToolExecutionResult.Ok(completionData(b, tree, () => permissionState));
  }
};
var NativeCompleteAppExecutionHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async CompleteAsync(cancellationToken) {
    const b = this.Bindings, context = b.Factory;
    if (b.RuntimeState(context).HasUnresolvedTodos)
      return NativeToolExecutionResult.Reject("app_todos_unresolved", "Verify saved resources and explicitly resolve every local Todo before completing the application.");
    const requirements2 = nativeListObject(nativeListObject(nativeListObject(b.AgentContext(context)).GetRequired(b.AppContextType)).Requirements), reference2 = requirements2.PlanRef;
    const confirmation = await b.AppExecution.ConfirmationAsync(context, cancellationToken);
    if (reference2 === null || confirmation?.Status !== NativePlanConfirmationStatus.Approved || !nativePlanRefEquals(confirmation.RootPlanRef, reference2))
      return NativeToolExecutionResult.Reject("approved_app_plan_required", "The application plan is no longer approved.");
    const tree = await nativeListObject(b.DesignPlans(context)).GetAsync(b.Task(context).TenantId, reference2.RevisionId, cancellationToken) ?? invalid26("Application plan is unavailable.");
    b.Validator.Resolve(tree, reference2);
    if (nativeListObject(tree.Revision).ChatId !== b.Task(context).ChatId || !b.AppExecution.Bindings.Core.IsComplete(tree))
      return NativeToolExecutionResult.Reject("app_execution_incomplete", "Complete every approved save or deletion before finishing.");
    return NativeToolExecutionResult.CompleteAgent("All approved application operations completed.", completionData(b, tree, () => b.RuntimeState(context)));
  }
};
var nativeAppDelegationParameters = [
  { Name: "planRef", ClrType: "Akmii.AIBuilder.Engine.DesignPlans.PlanRef", Optional: false },
  { Name: "ct", ClrType: "System.Threading.CancellationToken", Optional: false }
];
var nativeCompleteAppExecutionParameters = [{ Name: "ct", ClrType: "System.Threading.CancellationToken", Optional: false }];
var NativeAppAgentDelegationTool = class _NativeAppAgentDelegationTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "delegate_to_app_agent";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeAppAgentDelegationTool.ToolName;
  }
  get EventDisplayName() {
    return "Application Agent";
  }
  get Description() {
    return "Execute the approved complete application plan through domain Agents; retain saved progress on retries.";
  }
  get AgentContextType() {
    return this.Operations.GetChatAgentContextType();
  }
  CreateEventDescription(_call) {
    return this.Name;
  }
  CreateHandler(context) {
    return this.Operations.MaterializeDelegationHandler(new NativeAppDelegationHandler(this.Operations.GetExecutionBindings(context)), nativeAppDelegationParameters);
  }
  CreateContinuationHandler(context) {
    return this.Operations.MaterializeContinuationHandler(new NativeAppDelegationContinuation(this.Operations.GetExecutionBindings(context)));
  }
};
var NativeCompleteAppExecutionTool = class _NativeCompleteAppExecutionTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "complete_app_execution";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCompleteAppExecutionTool.ToolName;
  }
  get EventDisplayName() {
    return "Complete application execution";
  }
  get Description() {
    return "Finish application execution only after all approved saves and deletions have been validated.";
  }
  get AgentContextType() {
    return this.Operations.GetAppAgentContextType();
  }
  CreateEventDescription(_call) {
    return this.Name;
  }
  CreateHandler(context) {
    return this.Operations.MaterializeCompleteHandler(new NativeCompleteAppExecutionHandler(this.Operations.GetExecutionBindings(context)), nativeCompleteAppExecutionParameters);
  }
};

// dist/runtime/native-original-image-reader.js
function invalid27(message2, inner) {
  const error2 = new NativeChildRuntimeError("InvalidDataException", message2);
  if (inner !== void 0)
    error2.cause = inner;
  return error2;
}
var NativeOriginalImageReader = class _NativeOriginalImageReader {
  Client;
  Primitives;
  Facts;
  constructor(Client, Primitives, Facts) {
    this.Client = Client;
    this.Primitives = Primitives;
    this.Facts = Facts;
  }
  /** The owner creates this once at the original static initialization point; no eager alternate client is created. */
  static CreateDefault(primitives, facts2) {
    return new _NativeOriginalImageReader(this.CreateClient(primitives), primitives, facts2);
  }
  async ReadAsync(url, cancellationToken) {
    const p = this.Primitives, parsed = p.TryCreateAbsoluteUri(url), uri = parsed.Uri;
    if (!parsed.Success || p.UriScheme(nativeListObject(uri)) !== "https" || !p.UriIsDefaultPort(nativeListObject(uri)) || nativeListObject(p.UriUserInfo(nativeListObject(uri))).length !== 0 || nativeListObject(p.UriFragment(nativeListObject(uri))).length !== 0 || !["Dns", "IPv4", "IPv6"].includes(p.UriHostNameType(nativeListObject(uri))))
      throw invalid27("Original image URL must use public HTTPS on port 443, without credentials or fragments.");
    const literal4 = p.TryParseIPAddress(nativeListObject(p.UriHost(nativeListObject(uri))).replace(/^[\[\]]+|[\[\]]+$/g, ""));
    if (literal4.Success && !_NativeOriginalImageReader.IsPublic(nativeListObject(literal4.Address), p))
      throw invalid27("Original image URL must use public HTTPS on port 443, without credentials or fragments.");
    const timeout = p.CreateLinkedTokenSource(cancellationToken);
    try {
      p.CancelAfterSeconds(timeout, 20);
      try {
        const request = p.CreateGetRequest(nativeListObject(uri));
        try {
          const response2 = await p.SendResponseHeadersReadAsync(this.Client, request, p.TimeoutToken(timeout));
          try {
            if (!p.IsSuccessStatusCode(nativeListObject(response2)))
              throw invalid27(`Original image could not be read (HTTP ${p.FormatCurrentCultureInt32(p.StatusCode(nativeListObject(response2)))}); redirects are not followed.`);
            if (anyNativeListSequence(p.ContentEncoding(p.Content(nativeListObject(response2))), (encoding) => encoding !== "identity"))
              throw invalid27("Original image must be returned without HTTP content encoding.");
            const length = p.ContentLength(p.Content(nativeListObject(response2)));
            if (length !== null && length > BigInt(nativeBuilderImageMaxSizeBytes))
              throw this.TooLarge();
            const stream = await p.ReadAsStreamAsync(p.Content(nativeListObject(response2)), p.TimeoutToken(timeout));
            try {
              const bytes = p.CreateMemoryStream();
              try {
                const buffer = new Uint8Array(81920);
                while (true) {
                  const read3 = await p.ReadAsync(nativeListObject(stream), buffer, 0, Math.min(buffer.length, nativeBuilderImageMaxSizeBytes + 1 - Number(p.MemoryLength(bytes))), p.TimeoutToken(timeout));
                  if (read3 === 0)
                    break;
                  p.MemoryWrite(bytes, buffer, 0, read3);
                  if (p.MemoryLength(bytes) > BigInt(nativeBuilderImageMaxSizeBytes))
                    throw this.TooLarge();
                }
                if (length !== null && length !== p.MemoryLength(bytes))
                  throw invalid27("Original image response was incomplete or has an inconsistent Content-Length.");
                const facts2 = this.Facts.Read(p.MemoryGetBuffer(bytes).subarray(0, Number(p.MemoryLength(bytes))));
                const hash3 = p.SHA256HexLower(p.MemoryGetBuffer(bytes).subarray(0, Number(p.MemoryLength(bytes))));
                return new NativeOriginalImageInfo(facts2.MediaType, p.MemoryLength(bytes), facts2.Width, facts2.Height, hash3);
              } finally {
                p.DisposeMemory(bytes);
              }
            } finally {
              if (stream !== null)
                await p.DisposeStreamAsync(stream);
            }
          } finally {
            if (response2 !== null)
              p.DisposeResponse(response2);
          }
        } finally {
          p.DisposeRequest(request);
        }
      } catch (error2) {
        if (p.ExceptionIs(error2, "OperationCanceledException") && !p.IsCancellationRequested(cancellationToken))
          throw invalid27("Reading the original image timed out.");
        if (p.ExceptionIs(error2, "HttpRequestException") || p.ExceptionIs(error2, "IOException"))
          throw invalid27("Original image could not be read.", error2);
        throw error2;
      }
    } finally {
      p.DisposeTimeout(timeout);
    }
  }
  TooLarge() {
    return invalid27(`Original image exceeds ${this.Primitives.FormatCurrentCultureInt64(BigInt(nativeBuilderImageMaxSizeBytes))} bytes (10 MiB).`);
  }
  static CreateClient(p) {
    const handler = p.CreateSocketsHttpHandler();
    p.SetAllowAutoRedirect(handler, false);
    p.SetUseCookies(handler, false);
    p.SetUseProxy(handler, false);
    p.SetConnectTimeoutSeconds(handler, 10);
    p.SetPooledConnectionLifetimeMinutes(handler, 2);
    p.SetConnectCallback(handler, async (context, ct) => {
      const addresses = await p.GetHostAddressesAsync(p.EndPointHost(p.DnsEndPoint(context)), ct);
      if (nativeListObject(addresses).length === 0 || anyNativeListSequence(addresses, (address2) => !_NativeOriginalImageReader.IsPublic(nativeListObject(address2), p)))
        throw new NativeChildRuntimeError("HttpRequestException", "Image URL resolves to a non-public network address.");
      const socket = p.CreateStreamTcpSocket();
      try {
        await p.SocketConnectAsync(socket, addresses, p.EndPointPort(p.DnsEndPoint(context)), ct);
        return p.CreateNetworkStream(socket, true);
      } catch (error2) {
        p.DisposeSocket(socket);
        throw error2;
      }
    });
    const client = p.CreateHttpClient(handler);
    p.SetHttpClientTimeoutInfinite(client);
    return client;
  }
  static IsPublic(address2, p) {
    if (p.IsIPv4MappedToIPv6(address2))
      return this.IsPublic(p.MapToIPv4(address2), p);
    if (p.IsLoopback(address2))
      return false;
    const b = p.GetAddressBytes(address2);
    if (p.AddressFamily(address2) === "InterNetwork")
      return !(b[0] === 0 || b[0] === 10 || b[0] === 127 || b[0] >= 224 || b[0] === 100 && b[1] >= 64 && b[1] <= 127 || b[0] === 169 && b[1] === 254 || b[0] === 172 && b[1] >= 16 && b[1] <= 31 || b[0] === 192 && (b[1] === 168 || b[1] === 0 && (b[2] === 0 || b[2] === 2) || b[1] === 88 && b[2] === 99) || b[0] === 198 && (b[1] === 18 || b[1] === 19 || b[1] === 51 && b[2] === 100) || b[0] === 203 && b[1] === 0 && b[2] === 113);
    return p.AddressFamily(address2) === "InterNetworkV6" && (b[0] & 224) === 32 && !(b[0] === 32 && b[1] === 2) && !(b[0] === 32 && b[1] === 1 && (b[2] < 2 || b[2] === 13 && b[3] === 184));
  }
};
var NativeOriginalImageReaderSource = class {
  Default;
  constructor(primitives, facts2) {
    this.Default = NativeOriginalImageReader.CreateDefault(primitives, facts2);
  }
};

// dist/runtime/native-image-attachments.js
var NativeBuilderImageAttachments = class _NativeBuilderImageAttachments {
  Primitives;
  Framework;
  static SourceKind = "user-attachments";
  static InspectedSourceKind = "inspected-image-attachments";
  constructor(Primitives, Framework) {
    this.Primitives = Primitives;
    this.Framework = Framework;
  }
  Read(input2) {
    let document;
    try {
      document = new NativeJsonDocument(input2);
    } catch (error2) {
      if (this.Primitives.ExceptionIs(error2, "JsonException"))
        return [];
      throw error2;
    }
    try {
      const root = document.rootElement;
      if (root.valueKind !== "Object")
        return [];
      const files = root.tryGetProperty("file");
      if (files?.valueKind !== "Array")
        return [];
      const result = [];
      for (const file of files.enumerateArray()) {
        if (file.valueKind !== "Object")
          continue;
        const url = this.Text(file, "imgUrl");
        if (url === null || isBuilderWhitespace(url))
          continue;
        const item = file.tryGetProperty("info"), info = item?.valueKind === "Object" ? item : file, name = this.Text(info, "name");
        let mediaType = this.Text(file, "mediaType") ?? this.Text(info, "mediaType") ?? this.Text(info, "contentType");
        if (mediaType === null) {
          const extension = this.Primitives.ToLowerInvariant(this.Primitives.PathGetExtension(name ?? url));
          mediaType = extension === ".png" ? "image/png" : extension === ".jpg" || extension === ".jpeg" ? "image/jpeg" : extension === ".ico" ? "image/x-icon" : extension === ".gif" ? "image/gif" : extension === ".webp" ? "image/webp" : null;
        }
        const size = this.Size(info) ?? this.Size(file);
        result.push(new NativeBuilderImageAttachment(this.Primitives.Attachment, {
          Url: trimBuilderWhitespace(url),
          Id: this.Text(info, "id"),
          Name: name,
          MediaType: mediaType === null ? null : this.Primitives.ToLowerInvariant(trimBuilderWhitespace(mediaType)),
          SizeBytes: size,
          Width: this.Dimension(info, "width") ?? this.Dimension(file, "width"),
          Height: this.Dimension(info, "height") ?? this.Dimension(file, "height")
        }));
      }
      return result;
    } finally {
      document.dispose();
    }
  }
  FromSources(sources) {
    const groups = /* @__PURE__ */ new Map();
    for (const source2 of nativeListEnumerable(sources))
      for (const image of this.ReadSource(source2)) {
        const key2 = nativeListObject(image).Url, group = groups.get(key2);
        if (group === void 0)
          groups.set(key2, [image]);
        else
          group.push(image);
      }
    const images = [];
    for (const group of groups.values()) {
      let last = null;
      for (let index = group.length - 1; index >= 0; index--)
        if (nativeListObject(group[index]).HasCompleteInspection) {
          last = nativeListObject(group[index]);
          break;
        }
      images.push(last ?? nativeListObject(group[0]));
    }
    return images;
  }
  ReadSource(source2) {
    if (nativeListObject(source2).Kind === "agent-answer")
      return this.Read(source2.Text);
    if (source2.Kind !== _NativeBuilderImageAttachments.SourceKind && source2.Kind !== _NativeBuilderImageAttachments.InspectedSourceKind)
      return [];
    let images;
    try {
      images = this.Primitives.Deserialize(source2.Text, this.Primitives.AttachmentArrayType, nativeDesignPlanJsonPolicy) ?? [];
    } catch (error2) {
      if (!this.Primitives.ExceptionIs(error2, "JsonException"))
        throw error2;
      const invalid69 = new NativeChildRuntimeError("InvalidDataException", "Image attachment source is invalid JSON.");
      invalid69.cause = error2;
      throw invalid69;
    }
    if (anyNativeListSequence(images, (image) => image === null || image.Url === null || isBuilderWhitespace(image.Url)))
      throw new NativeChildRuntimeError("InvalidDataException", "Image attachment source contains an invalid image reference.");
    if (source2.Kind === _NativeBuilderImageAttachments.InspectedSourceKind)
      return images;
    return (function* () {
      for (const image of nativeListEnumerable(images))
        yield nativeListObject(image).With({ ContentHash: null });
    })();
  }
  async InspectSourcesAsync(sources, reader, ct, refresh = false) {
    const inspected = [];
    for (const image of this.FromSources(sources)) {
      if (!refresh && image.HasCompleteInspection)
        continue;
      const facts2 = await nativeListObject(reader).ReadAsync(image.Url, ct);
      inspected.push(image.With({ MediaType: facts2.MediaType, SizeBytes: facts2.SizeBytes, Width: facts2.Width, Height: facts2.Height, ContentHash: facts2.ContentHash }));
    }
    if (inspected.length === 0)
      return sources;
    const data3 = this.Primitives.Serialize(inspected, this.Primitives.AttachmentArrayType, nativeDesignPlanJsonPolicy);
    const source2 = new NativeRequirementSource("image-inspection:" + hashNativeDesignPlanValue(data3, { kind: "string" }), _NativeBuilderImageAttachments.InspectedSourceKind, data3);
    return anyNativeListSequence(sources, (item) => nativeListObject(item).Id === source2.Id) ? sources : [...nativeListEnumerable(sources), source2];
  }
  async CaptureAsync(context, ct) {
    const images = [...this.Read(nativeListObject(nativeListObject(context).Task).TaskInput)];
    if (context.ExecutionStore !== null) {
      const checkpoint = await context.ExecutionStore.GetCheckpointAsync(context.Task.TenantId, context.Task.RunId, ct);
      if (checkpoint !== null)
        for (const message2 of filterSequence(checkpoint.Messages, (message3) => this.Framework.ChatRoleEquals(this.Framework.Role(message3), this.Framework.UserRole())))
          for (const content of nativeListEnumerable(this.Framework.Contents(message2))) {
            const text26 = this.Framework.AsTextContent(content);
            if (text26 !== null)
              images.push(...this.Read(this.Framework.Text(text26)));
          }
    }
    const distinct2 = [];
    for (const image of images) {
      let found = false;
      for (const prior of distinct2)
        if (this.ImageEquals(prior, image)) {
          found = true;
          break;
        }
      if (!found)
        distinct2.push(image);
    }
    return distinct2;
  }
  Text(value, key2) {
    if (value.valueKind !== "Object")
      return null;
    const item = value.tryGetProperty(key2);
    return item?.valueKind === "String" ? item.getString() : null;
  }
  Size(value) {
    const size = value.tryGetProperty("fileSize");
    if (size === void 0)
      return null;
    const parsed = this.Primitives.TryParseInt64InvariantNone(size.toString());
    return parsed.Success ? parsed.Value : null;
  }
  Dimension(value, key2) {
    const dimension = value.tryGetProperty(key2);
    if (dimension === void 0)
      return null;
    const parsed = this.Primitives.TryParseInt32InvariantNone(dimension.toString());
    return parsed.Success ? parsed.Value : null;
  }
  ImageEquals(left, right) {
    return left === right || left.Url === right.Url && left.Id === right.Id && left.Name === right.Name && left.MediaType === right.MediaType && left.SizeBytes === right.SizeBytes && left.Width === right.Width && left.Height === right.Height && left.ContentHash === right.ContentHash;
  }
};

// dist/runtime/native-service-portal-baseline-reader.js
function invalid28(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function unsupported3(message2) {
  throw new NativeChildRuntimeError("NotSupportedException", message2);
}
var blank2 = (value) => value === null || isBuilderWhitespace(value);
var NativeServicePortalBaselineReader = class _NativeServicePortalBaselineReader {
  Bindings;
  static IndexedOnly = "portalPlanningIndexOnly";
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ReadAsync(context, ct, includeUserBodies = true) {
    const portals = nativeListObject(nativeListObject(context).HostServices).ServicePortals ?? unsupported3("Service Portal section queries are unavailable.");
    const summary = await portals.GetServicePortalSummaryAsync(ct);
    if (summary === null)
      return null;
    let badIdentity = blank2(summary.PortalId);
    if (!badIdentity) {
      const userListId = summary.PortalUserListId;
      badIdentity = userListId !== null && blank2(userListId);
    }
    if (badIdentity)
      invalid28("The Portal summary contains an invalid identity.");
    let info = await portals.GetServicePortalInfoAsync(ct) ?? invalid28("The Portal basic information disappeared during baseline capture.");
    info = this.Bindings.InfoProjection.Normalize(info);
    const portal = new NativeAppPortalInfo();
    portal.ID = summary.PortalId;
    portal.Name = info.Name;
    portal.Domain = info.Domain;
    portal.Type = info.Type;
    portal.Status = info.Status;
    portal.IconUrl = info.IconUrl;
    portal.LogoUrl = info.LogoUrl;
    portal.Settings = info.Settings;
    portal.Flag = info.Flag;
    portal.DefaultGroupId = info.DefaultGroupId;
    portal.Groups = Array.from(await portals.GetServicePortalGroupsAsync(ct) ?? this.Missing("groups"));
    portal.Resources = Array.from(await portals.GetServicePortalResourcesAsync(ct) ?? this.Missing("resources"));
    portal.Perms = Array.from(await portals.GetServicePortalPermissionsAsync(ct) ?? this.Missing("permissions"));
    portal.LoginAuths = Array.from(await portals.GetServicePortalLoginAuthsAsync(ct) ?? this.Missing("login configuration"));
    this.Bindings.ListAccess.ValidatePermissionKeys(portal.Perms);
    if (info.Description !== null)
      nativeListObject(portal.AdditionalProperties).set("Description", this.Bindings.Primitives.SerializeDefaultValueToElement(info.Description));
    const users = new NativeListBasePackageInfo(), listId = summary.PortalUserListId;
    if (listId !== null) {
      const lists = nativeListObject(context.HostServices).DataLists ?? unsupported3("PortalUser section queries are unavailable.");
      users.List = await lists.GetListInfoAsync(listId, ct) ?? this.Missing("user list");
      if (users.List.ListId !== listId || users.List.Type !== 128)
        invalid28("The PortalUser list identity or type differs from the Portal summary.");
      users.Fields = Array.from(await lists.GetFieldsAsync(listId, ct) ?? this.Missing("user fields"));
      const index = await lists.ListObjectsAsync(listId, ct) ?? this.Missing("user object index");
      if (index.Views === null || index.Forms === null || anyNativeListSequence(index.Views, (item) => item === null || blank2(item.LayoutId)) || anyNativeListSequence(index.Forms, (item) => item === null || blank2(item.LayoutId)) || new Set(index.Views.map((item) => nativeListObject(item).LayoutId)).size !== index.Views.length || new Set(index.Forms.map((item) => nativeListObject(item).LayoutId)).size !== index.Forms.length)
        invalid28("The PortalUser view/form index contains missing or duplicate entries.");
      if (!includeUserBodies) {
        users.Layouts = index.Views.map((view) => this.Indexed(nativeListObject(view).LayoutId, view.Title, view.Type));
        users.Forms = index.Forms.map((form) => this.Indexed(nativeListObject(form).LayoutId, form.Title, 1));
      } else {
        for (const entry of index.Views) {
          const view = await lists.GetViewAsync(listId, nativeListObject(entry).LayoutId, ct) ?? this.Missing("user view");
          if (view.LayoutId !== entry.LayoutId)
            this.Missing("indexed user view identity");
          nativeListObject(users.Layouts).push(view);
        }
        for (const entry of index.Forms) {
          const form = await lists.GetFormAsync(listId, nativeListObject(entry).LayoutId, ct) ?? this.Missing("user form");
          if (form.LayoutId !== entry.LayoutId)
            this.Missing("indexed user form identity");
          nativeListObject(users.Forms).push(form);
        }
      }
    }
    const confirmed2 = await portals.GetServicePortalSummaryAsync(ct);
    if (confirmed2 === null || confirmed2.PortalId !== summary.PortalId || confirmed2.PortalUserListId !== summary.PortalUserListId || confirmed2.Name !== info.Name || confirmed2.Domain !== info.Domain || confirmed2.Type !== info.Type || confirmed2.Status !== info.Status || summary.Name !== info.Name || summary.Domain !== info.Domain || summary.Type !== info.Type || summary.Status !== info.Status)
      invalid28("The Portal changed during baseline capture; query the current target again.");
    const result = new NativeServicePortalDefinition();
    result.Portal = portal;
    result.PortalUser = users;
    return result;
  }
  Indexed(id3, title, type3) {
    return {
      LayoutId: id3,
      Title: title,
      Type: type3,
      LayoutView: this.Bindings.Primitives.SerializeDefaultEmptyObjectToElement(),
      AdditionalProperties: /* @__PURE__ */ new Map([[_NativeServicePortalBaselineReader.IndexedOnly, this.Bindings.Primitives.SerializeDefaultValueToElement(true)]]),
      IsDefault: false,
      IsItemPerm: false,
      Read: null,
      Ext1: null,
      Ext2: null,
      Ext3: null
    };
  }
  async ExpandAsync(context, tree, node, baseline, viewIds, formIds, all, ct) {
    const portal = this.Bindings.ObjectSupport.Json.Deserialize(nativeListObject(baseline).Definition, this.Bindings.PortalType, resolveNativeJsonSerializerPolicy("context")) ?? invalid28("The Portal planning baseline is invalid.");
    const users = nativeListObject(portal.PortalUser), views = Array.from(filterSequence(users.Layouts, (view) => nativeListObject(nativeListObject(view).AdditionalProperties).has(_NativeServicePortalBaselineReader.IndexedOnly) && (all || nativeListObject(viewIds).has(view.LayoutId)))), forms = Array.from(filterSequence(users.Forms, (form) => nativeListObject(nativeListObject(form).AdditionalProperties).has(_NativeServicePortalBaselineReader.IndexedOnly) && (all || nativeListObject(formIds).has(form.LayoutId))));
    if ((views.length + forms.length | 0) === 0)
      return { Tree: tree, Node: node, Baseline: baseline };
    if (nativeListObject(nativeListObject(tree).Revision).Status !== NativeDesignPlanStatus.Draft)
      invalid28("Only a draft can capture a native PortalUser object body.");
    const list = users.List;
    if (list === null || list.Type !== 128)
      invalid28("Only a draft can capture a native PortalUser object body.");
    const host = nativeListObject(nativeListObject(context).HostServices).DataLists ?? unsupported3("PortalUser object queries are unavailable.");
    if (views.length > 0) {
      if (nativeListObject(users.Layouts).length !== 1 || nativeListObject(views[0]).Type !== 0)
        invalid28("PortalUser requires a single Type 0 view.");
      const view = await host.GetViewAsync(list.ListId, nativeListObject(views[0]).LayoutId, ct) ?? this.Missing("user view");
      if (view.LayoutId !== nativeListObject(views[0]).LayoutId || view.Type !== 0)
        invalid28("The PortalUser view identity or type differs from the fixed index.");
      this.Bindings.Primitives.LayoutSetItem(nativeListObject(users.Layouts), 0, view);
    }
    for (const value of forms) {
      const form = nativeListObject(value), body = await host.GetFormAsync(list.ListId, form.LayoutId, ct);
      if (body === null || body.LayoutId !== form.LayoutId || body.Title !== form.Title || body.Type !== form.Type)
        invalid28("The PortalUser object changed after index capture. Plan again using the current list.");
      this.Bindings.Primitives.LayoutSetItem(nativeListObject(users.Forms), this.Bindings.Primitives.LayoutIndexOf(nativeListObject(users.Forms), form), body);
    }
    const payload = this.Bindings.ObjectSupport.Json.SerializeToElement(portal, this.Bindings.PortalType, resolveNativeJsonSerializerPolicy("context"));
    const expanded = {
      ...baseline,
      BaselineId: nativeListObject(nativeListObject(context).IdGenerator).NextStringId(),
      Definition: payload,
      ContentHash: this.Bindings.Integrity.Hash(payload),
      CapturedAt: this.Bindings.Primitives.UtcNow()
    };
    const reference2 = new NativeResourceBaselineRef(nativeListObject(tree.Revision).RevisionId, expanded.BaselineId, expanded.ResourceRef, expanded.ContentHash);
    node = { ...node, Contract: { ...nativeListObject(nativeListObject(node).Contract), Baseline: reference2 } };
    tree = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Baselines: [...nativeListObject(tree.Revision).Baselines ?? [], expanded] }, Array.from(nativeListEnumerable(tree.Nodes), (item) => nativeListObject(item).NodeId === node.NodeId ? node : item));
    this.Bindings.Integrity.Validate(tree, this.Bindings.Query);
    return { Tree: tree, Node: node, Baseline: expanded };
  }
  Missing(part) {
    return invalid28("The Portal " + part + " query returned no data; baseline capture is incomplete.");
  }
};

// dist/runtime/native-service-portal-resource-update.js
function invalid29(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeServicePortalResourceUpdateRuntime = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  ShouldRefresh(context, resource) {
    const requirements2 = context.AgentContext.GetRequired(this.Bindings.ContextType).Requirements;
    return requirements2.ExistingPortal !== null && resource.valueKind === "Object" && (requirements2.ApprovedSections?.RefreshResources === true || resource.tryGetProperty("changes") !== void 0);
  }
  async PrepareAsync(factory, baseline, input2, ct) {
    const b = this.Bindings, core = b.Core, service2 = nativeListObject(nativeListObject(factory).HostServices).ServicePortals ?? invalid29("Portal resource queries are unavailable.");
    const latest = b.ObjectSupport.Clone(baseline, b.PortalType);
    nativeListObject(latest.Portal).Resources = Array.from(await service2.GetServicePortalResourcesAsync(ct) ?? invalid29("Portal resource query returned no data."));
    const patch = nativeListObject(NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, core.HashContext)).asObject();
    patch.remove("changes");
    const replacements = Array.from(patch, (pair) => pair[0]), selections = /* @__PURE__ */ new Map();
    const additions = b.Primitives.CreateIdentitySet(), newEntries = [];
    const getSelection = (collection) => {
      let selection = selections.get(collection);
      if (selection === void 0) {
        selection = { Before: core.ReadArray(nativeListObject(baseline.Portal).Resources, collection), Current: core.ReadArray(nativeListObject(latest.Portal).Resources, collection) };
        selections.set(collection, selection);
      }
      return selection;
    };
    for (const change of readNativeServicePortalResourceChanges(input2, core.Primitives)) {
      const selection = getSelection(change.Collection), other = getSelection(core.OtherCollection(change.Collection)), before = core.Find(selection.Before, change.Id), actual = core.Find(selection.Current, change.Id);
      if (before !== null && !core.HasType(before, change.Type) || core.Find(other.Before, change.Id) !== null)
        invalid29("The approved Portal resource '" + change.Id + "' has a different type.");
      if (core.Find(other.Current, change.Id) !== null || actual !== null && !core.HasType(actual, change.Type) || change.Enabled && before !== null && actual === null || !change.Enabled && actual !== null && !NativeJsonDomNode.deepEquals(actual, before))
        core.Conflict("resource '" + change.Id + "'");
      if (change.Enabled && before === null) {
        additions.Add([nativeListObject(change.Id), change.Type]);
        if (actual === null) {
          const entry = new NativeJsonDomObject(void 0, void 0, core.HashContext);
          entry.set("id", NativeJsonDomValue.create(change.Id, nativeJsonDomTypes.string));
          entry.set("type", NativeJsonDomValue.create(change.Type, nativeJsonDomTypes.int32));
          selection.Current.add(entry);
          newEntries.push({ Entry: entry, Id: nativeListObject(change.Id), Type: change.Type });
          if (patch.get(change.Collection) === null)
            patch.set(change.Collection, selection.Current);
        }
      } else if (!change.Enabled && actual !== null) {
        selection.Current.remove(actual);
        if (patch.get(change.Collection) === null)
          patch.set(change.Collection, selection.Current);
      }
    }
    for (const collection of replacements)
      if (collection === "lists" || collection === "dashboards") {
        const before = core.ReadArray(nativeListObject(baseline.Portal).Resources, collection);
        for (const row of nativeListObject(patch.get(collection)).asArray()) {
          if (!(row instanceof NativeJsonDomObject))
            continue;
          const id3 = nativeListObject(row.get("id")).getValue(nativeJsonDomTypes.string);
          if (core.Find(before, id3) !== null)
            continue;
          const typeValue = row.get("type");
          if (!(typeValue instanceof NativeJsonDomValue))
            invalid29("New Portal resource '" + id3 + "' requires a matching resource type.");
          const read3 = typeValue.tryGetValue(nativeJsonDomTypes.int32), type3 = read3.value;
          if (!read3.success || (collection === "lists" ? type3 !== 1 && type3 !== 16 : type3 !== 103))
            invalid29("New Portal resource '" + id3 + "' requires a matching resource type.");
          additions.Add([id3, type3]);
          newEntries.push({ Entry: row, Id: id3, Type: type3 });
        }
      }
    if (additions.size > 0) {
      const appResources2 = factory.HostServices.AppResources;
      const checked = /* @__PURE__ */ new Map();
      if (appResources2) {
        const targets = [...additions].map(([ListID, Type]) => new NativeAppMenuResource({ ListID, Type }));
        const resolved = await appResources2.ResolveAppMenuResourcesAsync(targets, ct) ?? [];
        for (const target2 of targets) {
          const matches6 = resolved.filter((item) => item?.ListID === target2.ListID && item.Type === target2.Type);
          const title = matches6[0]?.Title;
          if (matches6.length !== 1 || !title?.trim())
            invalid29(`Portal resource '${target2.ListID}' with type ${target2.Type} was not found in the current application with a unique name and ID.`);
          checked.set(JSON.stringify([target2.ListID, target2.Type]), title);
        }
      }
      const titles = appResources2 ? { Get: (key2) => checked.get(JSON.stringify(key2)) ?? null } : await (factory.PortalComponentQuery?.Value ?? invalid29("The host cannot verify resource ownership in the current application.")).GetTitlesAsync(additions, ct);
      for (const { Entry: entry, Id: id3, Type: type3 } of newEntries)
        entry.set("title", NativeJsonDomValue.create(titles.Get([id3, type3]), nativeJsonDomTypes.string));
    }
    if (patch.count === 0)
      return { Baseline: latest, Projection: latest };
    const packageNode = nativeListObject(b.ObjectSupport.Json.SerializeToNode(latest, b.PortalType, resolveNativeJsonSerializerPolicy("context"))).asObject();
    b.ResourcesContract.Apply(nativeListObject(packageNode.get("Portal")).asObject(), patch, factory.RunContext, false);
    const projection = b.Primitives.DeserializePortalNode(packageNode, b.PortalType, resolveNativeJsonSerializerPolicy("context"));
    for (const collection of replacements) {
      const before = core.ReadArray(nativeListObject(baseline.Portal).Resources, collection), actual = core.ReadArray(nativeListObject(latest.Portal).Resources, collection), expected = core.ReadArray(nativeListObject(nativeListObject(projection).Portal).Resources, collection);
      if (!NativeJsonDomNode.deepEquals(actual, before) && !NativeJsonDomNode.deepEquals(actual, expected))
        core.Conflict(collection);
    }
    return { Baseline: latest, Projection: projection };
  }
};

// dist/runtime/native-planning-answer-evidence.js
var nativeListPlanRepairLimitCode = "design_plan_repair_limit";
function describeNativePlanningFailure(outcome) {
  if (!(outcome instanceof NativeJsonElement) || outcome.valueKind !== "Object")
    return null;
  const kind2 = outcome.tryGetProperty("outcome");
  if (kind2?.valueKind !== "String")
    return null;
  const dependency = kind2.getString() === "dependency_required";
  if (!dependency && kind2.getString() !== "error")
    return null;
  const summary = outcome.tryGetProperty("summary");
  const data3 = outcome.tryGetProperty("data");
  const reason = data3?.valueKind === "Object" ? data3.tryGetProperty("reason") : void 0;
  const message2 = [summary, reason].flatMap((value) => value?.valueKind === "String" ? [value.getString()] : []).filter((value) => !isBuilderWhitespace(value)).join(" ");
  return dependency ? { code: "CHILD_AGENT_DEPENDENCY_REQUIRED", message: message2 || "The child Agent requires a dependency owned by its parent Agent." } : { code: "CHILD_AGENT_ERROR", message: message2 || "The child Agent reported an error." };
}
var NativePlanningAnswerEvidence = class {
  HashContext;
  Serialization;
  RuntimeStateSerializer;
  constructor(HashContext, Serialization, RuntimeStateSerializer) {
    this.HashContext = HashContext;
    this.Serialization = Serialization;
    this.RuntimeStateSerializer = RuntimeStateSerializer;
  }
  async ReadAsync(store, owner, ct) {
    const tasks = await nativeListObject(store).GetTasksByPlanAsync(nativeListObject(owner).TenantId, owner.PlanId, ct), descendants = /* @__PURE__ */ new Set([owner.RunId]);
    while (true) {
      const count = descendants.size;
      for (const value of nativeListObject(tasks)) {
        const task = nativeListObject(value);
        if (task.ChatId === owner.ChatId && task.RunAsUserId === owner.RunAsUserId && task.ParentRunId !== null && descendants.has(task.ParentRunId))
          descendants.add(task.RunId);
      }
      if (descendants.size === count)
        break;
    }
    const answers = [];
    for (const value of filterSequence(tasks, (value2) => descendants.has(nativeListObject(value2).RunId) && NativeDesignPlanAgentTypes.All.includes(value2.AgentType))) {
      const task = nativeListObject(value), checkpoint = await store.GetCheckpointAsync(owner.TenantId, task.RunId, ct);
      if (checkpoint === null)
        continue;
      answers.push(...filterSequence(NativeTaskRuntimeStateAccessor.Create(checkpoint.StateData, this.RuntimeStateSerializer).GetAgentAnswers(), (answer2) => nativeListObject(nativeListObject(answer2).Question).SourceRunId === task.RunId));
    }
    const seen = /* @__PURE__ */ new Set(), distinct2 = answers.filter((answer2) => {
      const id3 = nativeListObject(answer2).MessageId;
      if (seen.has(id3))
        return false;
      seen.add(id3);
      return true;
    });
    const keyed = distinct2.map((answer2) => ({ answer: answer2, key: answer2.MessageId }));
    keyed.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
    return keyed.map((value) => value.answer);
  }
  async IncludeAsync(store, child3, outcome, ct) {
    const answers = await this.ReadAsync(store, child3, ct);
    if (answers.length === 0)
      return outcome.clone();
    const result = nativeListObject(NativeJsonDomNode.parse(outcome.getRawText(), void 0, {}, this.HashContext)).asObject();
    if (result.get("data") === null)
      result.set("data", new NativeJsonDomObject(void 0, void 0, this.HashContext));
    const data3 = result.get("data");
    if (!(data3 instanceof NativeJsonDomObject))
      return outcome.clone();
    data3.set("confirmedAnswers", this.Serialization.SerializeAnswersToNode(answers, nativeDesignPlanJsonPolicy));
    return this.Serialization.SerializeObjectToElement(result, nativeDesignPlanJsonPolicy);
  }
};

// dist/runtime/native-app-plan-completion.js
var invalid30 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var trim = (value) => trimBuilderWhitespace(nativeListObject(value));
var maxDirectResources = 50;
function orderedChildren(tree, root) {
  const children = Array.from(filterSequence(nativeListObject(tree).Nodes, (node) => nativeListObject(node).ParentNodeId === nativeListObject(root).NodeId));
  const keys = children.map((node) => ({ node: nativeListObject(node), key: nativeListObject(node).SortOrder }));
  keys.sort((a, b) => a.key - b.key);
  return keys.map((value) => value.node);
}
var NativeAppPlanCompletionRuntime = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || this.Bindings.Primitives.ExceptionIs(error2, family);
  }
  Reject(code, error2) {
    return NativeToolExecutionResult.Reject(code, this.Bindings.Primitives.ExceptionMessage(error2));
  }
  async CompleteAsync(context, tree, node, requirements2, draft, ct) {
    const { Core: core, Validator: validator, Baselines: baselines, Primitives: p } = this.Bindings;
    if (nativeListObject(node).ParentNodeId !== null || node.Kind !== "app-plan")
      return NativeToolExecutionResult.Reject("app_root_required", "The application planner must own the root.");
    if (node.Status === NativeDesignPlanNodeStatus.Finalized)
      return await this.DispatchAsync(context, tree, node, ct, true);
    const missingField = [["title", draft.Title], ["summary", draft.Summary], ["markdown", draft.Markdown]].find(([, value]) => value === null || isBuilderWhitespace(value));
    if (missingField)
      return NativeToolExecutionResult.Reject("invalid_plan_draft", `Provide a nonblank draft.${missingField[0]}.`);
    const sourceIds = new Set(mapNativeListSequence(nativeListObject(nativeListObject(tree).Revision).Sources, (source2) => nativeListObject(source2).Id));
    if (nativeListObject(requirements2).length === 0 || p.DistinctStringCount(mapNativeListSequence(requirements2, (requirement) => nativeListObject(requirement).Id), "Ordinal") !== requirements2.length || anyNativeListSequence(requirements2, (requirement) => !NativeDesignPlanValidator.HasValidRequirementSources(nativeListObject(requirement), sourceIds)))
      return NativeToolExecutionResult.Reject("invalid_requirement_source", "Use unique requirements and valid fixed source IDs. Only assumptions may have empty sourceRefs.");
    const submittedChildren = nativeListObject(draft).Children;
    let declarations = submittedChildren === null ? [] : Array.from(submittedChildren, (child3) => nativeListObject(child3));
    if (declarations.length < 1 || declarations.length > maxDirectResources || draft.ResourceRefs === null || p.DistinctStringCount(mapNativeListSequence(declarations, (child3) => nativeListObject(child3).Key), "OrdinalIgnoreCase") !== declarations.length || anyNativeListSequence(declarations, (child3) => !core.ValidDeclaration(nativeListObject(child3)) || !p.RegexIsMatch(child3.Key ?? "", "^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$", "CultureInvariant") || child3.RequirementRefs === null || child3.RequirementRefs.length === 0 || anyNativeListSequence(child3.RequirementRefs, (id3) => !anyNativeListSequence(requirements2, (requirement) => nativeListObject(requirement).Id === id3))))
      return NativeToolExecutionResult.Reject("invalid_app_children", `Declare 1–${maxDirectResources} uniquely keyed supported resource plans with exact requirement references. New Connections require connectionType; edits, deletions and other resources leave it null.`);
    if (anyNativeListSequence(requirements2, (requirement) => !anyNativeListSequence(declarations, (child3) => p.ContainsString(nativeListObject(child3).RequirementRefs, nativeListObject(requirement).Id))))
      return NativeToolExecutionResult.Reject("unassigned_app_requirement", "Assign every application requirement to at least one resource plan.");
    for (let index2 = 0; index2 < declarations.length; index2++) {
      const declaration = nativeListObject(declarations[index2]);
      if (declaration.ServicePortalOperation !== "update")
        continue;
      let target2;
      try {
        target2 = new NativeDesignObjectRef("service-portal", getRequiredApplicationScopeFromToolContext(context).AppCategory);
      } catch (error2) {
        if (this.Is(error2, "AIBuilderValidationException"))
          return this.Reject("invalid_target", error2);
        throw error2;
      }
      if (declaration.TargetRef !== null && !nativeDesignObjectRefEquals(declaration.TargetRef, target2))
        return NativeToolExecutionResult.Reject("invalid_target", "A Portal update must target the current application's Portal.");
      declarations[index2] = { ...declaration, TargetRef: target2 };
    }
    const connectionGroups = p.GroupByDesignObject(filterSequence(declarations, (child3) => nativeListObject(child3).PlannerAgentType === NativeDesignPlanAgentTypes.Connection && child3.TargetRef !== null), (child3) => nativeListObject(child3).TargetRef);
    if (anyNativeListSequence(connectionGroups, (group) => nativeListObject(group).length > 1))
      return NativeToolExecutionResult.Reject("conflicting_connection_targets", "Declare one operation per existing connection; do not edit and delete the same target in one plan.");
    const configurations = Array.from(filterSequence(declarations, (child3) => core.Configuration(nativeListObject(child3)) !== null));
    if (p.DistinctStringCount(mapNativeListSequence(configurations, (child3) => nativeListObject(child3).Kind), "Ordinal") !== configurations.length)
      return NativeToolExecutionResult.Reject("duplicate_app_classification", "Declare one batch node per application settings classification.");
    let previous;
    try {
      previous = await baselines.LoadPreviousAsync(context, tree, ct);
    } catch (error2) {
      if (this.Is(error2, "InvalidDataException"))
        return this.Reject("invalid_revision", error2);
      throw error2;
    }
    if (previous !== null)
      declarations = this.PreserveOmittedDependencies(declarations, previous);
    const ids = p.ToStringDictionary(declarations, (child3) => nativeListObject(child3).Key, () => nativeListObject(context.IdGenerator).NextStringId());
    if (anyNativeListSequence(declarations, (child3) => child3.DependsOn !== null && anyNativeListSequence(child3.DependsOn, (key2) => key2 === child3.Key || !ids.ContainsKey(key2))))
      return NativeToolExecutionResult.Reject("invalid_app_dependency", "Dependencies must reference other declared resource keys.");
    let index = 0;
    let children = Array.from(mapNativeListSequence(declarations, (value) => {
      const child3 = nativeListObject(value), sort = index++;
      const values = {
        RevisionId: node.RevisionId,
        NodeId: ids.Get(child3.Key),
        ParentNodeId: node.NodeId,
        Kind: child3.Kind,
        Key: child3.Key,
        PlannerAgentType: core.Configuration(child3) !== null ? NativeDesignPlanAgentTypes.App : child3.PlannerAgentType,
        SortOrder: sort,
        RequirementRefs: child3.RequirementRefs,
        Title: child3.Configuration === null ? "" : trim(child3.Configuration.Title),
        Summary: child3.Configuration === null ? "" : trim(child3.Configuration.Summary),
        Markdown: child3.Configuration === null ? "" : trim(child3.Configuration.Markdown),
        Status: child3.Configuration === null ? NativeDesignPlanNodeStatus.Declared : NativeDesignPlanNodeStatus.Finalized,
        ProducerRunId: child3.Configuration === null ? null : context.Task.RunId,
        VersionNo: child3.Configuration === null ? 0n : 1n,
        InputHash: child3.Configuration === null ? null : this.InputHash(context, tree, requirements2),
        PlanningDependsOn: child3.DependsOn === null ? [] : Array.from(mapNativeListSequence(child3.DependsOn, (key2) => ids.Get(key2))),
        ExecutionDependsOn: child3.DependsOn === null ? [] : Array.from(mapNativeListSequence(child3.DependsOn, (key2) => ids.Get(key2))),
        Contract: createNativeDesignPlanContract({
          TargetRef: child3.TargetRef ?? (core.Configuration(child3) !== null && nativeListObject(node.Contract).Baseline !== null ? new NativeDesignObjectRef("application", getRequiredApplicationScopeFromToolContext(context).AppCategory) : null),
          ConnectionType: child3.ConnectionType,
          DeleteConnection: child3.DeleteConnection === true,
          SkipPublish: draft.SkipPublish && child3.PlannerAgentType !== null && NativeDesignPlanPublicationPolicy.Supports(child3.PlannerAgentType),
          ResourceRefs: child3.Configuration?.ResourceRefs ?? [],
          ContractVersion: nativeListObject(node.Contract).ContractVersion
        })
      };
      return createNativeDesignPlanNode(values);
    }));
    children = Array.from(mapNativeListSequence(children, (child3) => child3.Status === NativeDesignPlanNodeStatus.Finalized ? { ...child3, ContentHash: validator.ContentHash(child3) } : child3));
    node = {
      ...node,
      Title: trim(draft.Title),
      Summary: trim(draft.Summary),
      Markdown: trim(draft.Markdown),
      Contract: { ...nativeListObject(node.Contract), ResourceRefs: draft.ResourceRefs, SkipPublish: draft.SkipPublish },
      RequirementRefs: Array.from(mapNativeListSequence(requirements2, (requirement) => nativeListObject(requirement).Id)),
      Status: NativeDesignPlanNodeStatus.Finalized,
      ProducerRunId: context.Task.RunId,
      VersionNo: p.AddInt64Unchecked(node.VersionNo, 1n),
      InputHash: this.InputHash(context, tree, requirements2)
    };
    node = { ...node, ContentHash: validator.ContentHash(node) };
    tree = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Requirements: requirements2 }, [node, ...children]);
    try {
      for (const child3 of children) {
        if (child3.PlannerAgentType === NativeDesignPlanAgentTypes.App && nativeListObject(node.Contract).Baseline === null && nativeListObject(child3.Contract).TargetRef !== null)
          return NativeToolExecutionResult.Reject("application_baseline_required", "Replan the application with its fixed configuration baseline.");
        tree = await baselines.CaptureAsync(context, tree, child3, ct);
      }
      tree = new NativeDesignPlanTree(tree.Revision, Array.from(mapNativeListSequence(tree.Nodes, (value) => nativeListObject(value).Status === NativeDesignPlanNodeStatus.Finalized ? { ...value, ContentHash: validator.ContentHash(value) } : value)));
      validator.Validate(tree, false);
    } catch (error2) {
      if (this.Is(error2, "InvalidDataException"))
        return this.Reject("invalid_complete_design_plan", error2);
      throw error2;
    }
    await baselines.SaveTreeAsync(context, tree, ct);
    tree = await baselines.GetStore(context).GetAsync(context.Task.TenantId, node.RevisionId, ct) ?? invalid30("Application design disappeared after saving.");
    return await this.DispatchAsync(context, tree, validator.Bindings.Query.Single(tree.Nodes, (value) => nativeListObject(value).NodeId === node.NodeId), ct);
  }
  PreserveOmittedDependencies(declarations, previous) {
    const priorChildrenByKey = /* @__PURE__ */ new Map();
    for (const entry of nativeListObject(previous.Nodes)) {
      const prior = nativeListObject(entry);
      if (prior.ParentNodeId === nativeListObject(previous.Revision).RootNodeId && prior.Key !== null)
        priorChildrenByKey.set(ordinalIgnoreCaseKey(prior.Key), prior);
    }
    const retainedByKey = /* @__PURE__ */ new Map();
    const retainedKeysByPriorId = /* @__PURE__ */ new Map();
    for (const declaration of declarations) {
      const key2 = nativeListObject(declaration.Key), prior = priorChildrenByKey.get(ordinalIgnoreCaseKey(key2));
      if (!prior || prior.Kind !== declaration.Kind || !nativeDesignObjectRefEquals(nativeListObject(prior.Contract).TargetRef, declaration.TargetRef) || prior.PlannerAgentType !== (declaration.PlannerAgentType ?? NativeDesignPlanAgentTypes.App))
        continue;
      retainedByKey.set(key2, prior);
      retainedKeysByPriorId.set(prior.NodeId, key2);
    }
    return declarations.map((declaration) => {
      const prior = retainedByKey.get(nativeListObject(declaration.Key));
      if (declaration.DependsOn !== null || this.Bindings.Core.Configuration(declaration) !== null || !prior)
        return declaration;
      const dependencies = Array.from(nativeListObject(prior.ExecutionDependsOn)).flatMap((id3) => {
        const key2 = retainedKeysByPriorId.get(id3);
        return key2 === void 0 ? [] : [key2];
      });
      return { ...declaration, DependsOn: dependencies };
    });
  }
  InputHash(context, tree, requirements2) {
    const value = { Sources: nativeListObject(nativeListObject(tree).Revision).Sources, requirements: requirements2, SnapshotId: context.ResourceSnapshot.SnapshotId };
    return this.Bindings.Validator.Hash(value, nativeSingleNodeInputHashJsonType());
  }
  async DispatchAsync(context, tree, root, ct, resubmitting = false) {
    const { Baselines: baselines, Validator: validator, Primitives: p } = this.Bindings;
    const children = orderedChildren(tree, root);
    let next = p.FirstOrDefault(children, (node) => node.Status !== NativeDesignPlanNodeStatus.Finalized && allNativeListSequence(node.PlanningDependsOn, (id3) => nativeListObject(validator.Bindings.Query.Single(tree.Nodes, (dependency) => nativeListObject(dependency).NodeId === id3)).Status === NativeDesignPlanNodeStatus.Finalized));
    if (resubmitting) {
      const reserved = children.find((node) => anyNativeListSequence(tree.Nodes, (child3) => child3.ParentNodeId === node.NodeId && child3.Status === NativeDesignPlanNodeStatus.Failed)) ?? next;
      if (reserved !== null) {
        const failure = await this.ReadBlockedChildAsync(context, tree, reserved, ct);
        if (failure !== null)
          return failure;
      }
    }
    if (next === null) {
      if (anyNativeListSequence(children, (node) => node.Status !== NativeDesignPlanNodeStatus.Finalized))
        return NativeToolExecutionResult.Reject("app_planning_blocked", "Resource planning dependencies are unfinished.");
      if (nativeListObject(tree.Revision).Status === NativeDesignPlanStatus.Draft) {
        tree = validator.Freeze(tree);
        await baselines.SaveTreeAsync(context, tree, ct);
      } else
        validator.ValidateFrozen(tree);
      const reference2 = createNativePlanRef(root.RevisionId, root.NodeId, root.ContentHash);
      await context.AgentContext.SetDefinitionAsync(p.SerializePlanRefToElement(reference2, nativeDesignPlanJsonPolicy), ct);
      return NativeToolExecutionResult.CompleteAgent("Complete application design finalized.", reference2);
    }
    let previousPlan;
    try {
      previousPlan = baselines.RevisionInputs.ForNode(await baselines.LoadPreviousAsync(context, tree, ct), tree, next);
    } catch (error2) {
      if (this.Is(error2, "InvalidDataException"))
        return this.Reject("invalid_revision_baseline", error2);
      throw error2;
    }
    let runId2;
    for (let retry2 = 0; ; retry2++) {
      const active = p.TryGetRunId(nativeListObject(nativeListObject(tree.Revision).Generation).ActiveRuns, next.NodeId);
      if (active.Found) {
        runId2 = active.Value;
        break;
      }
      runId2 = nativeListObject(context.IdGenerator).NextId();
      const runs = p.CopyRunsOrdinal(nativeListObject(nativeListObject(tree.Revision).Generation).ActiveRuns);
      p.SetRunId(runs, next.NodeId, runId2);
      let sources = nativeListObject(tree.Revision).Sources;
      if (next.PlannerAgentType === NativeDesignPlanAgentTypes.ServicePortal) {
        try {
          sources = await this.Bindings.ImageAttachments.InspectSourcesAsync(sources, context.OriginalImages, ct, true);
        } catch (error2) {
          if (this.Is(error2, "InvalidDataException"))
            return this.Reject("image_inspection_failed", error2);
          throw error2;
        }
      }
      const reserved = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Sources: sources, Generation: { ...nativeListObject(nativeListObject(tree.Revision).Generation), ActiveRuns: runs } }, tree.Nodes);
      if (await baselines.GetStore(context).TrySaveAsync(reserved, nativeListObject(tree.Revision).VersionNo, ct)) {
        tree = reserved;
        break;
      }
      if (retry2 === 2)
        invalid30("Could not reserve application resource planning run.");
      tree = await baselines.GetStore(context).GetAsync(context.Task.TenantId, root.RevisionId, ct) ?? invalid30("Application design disappeared.");
    }
    next = validator.Bindings.Query.Single(tree.Nodes, (node) => nativeListObject(node).NodeId === nativeListObject(next).NodeId);
    const planningScope = await this.Bindings.BaselineContext.BuildAsync(context, tree, next, ct);
    const baseline = await baselines.ResolveAsync(context, tree, next, ct);
    const existingKnowledge = next.PlannerAgentType === NativeDesignPlanAgentTypes.Knowledge && baseline !== null ? p.Deserialize(baseline.Definition, p.KnowledgeType, nativeDesignPlanJsonPolicy) : null;
    const existingCustomService = next.PlannerAgentType === NativeDesignPlanAgentTypes.CustomService && baseline !== null ? customServiceFromCompleteNativeHost(p.Deserialize(baseline.Definition, p.CustomServiceType, nativeDesignPlanJsonPolicy) ?? invalid30("The Custom Service baseline is invalid."), getRequiredApplicationScopeFromToolContext(context).AppCategory) : null;
    const value = {
      Language: nativeListObject(tree.Revision).Language,
      Sources: nativeListObject(tree.Revision).Sources,
      targetRef: nativeListObject(next.Contract).TargetRef,
      existingKnowledge,
      existingCustomService,
      requirements: Array.from(filterSequence(nativeListObject(tree.Revision).Requirements, (requirement) => p.ContainsString(nativeListObject(next).RequirementRefs, nativeListObject(requirement).Id))),
      currentNode: next,
      applicationPlan: root.Markdown,
      requiresWorkflowReportSource: NativeAppPlanCompletion.RequiresWorkflowReportSource(tree, next),
      requiresAgentWorkflowInputs: NativeAppPlanCompletion.RequiresAgentWorkflowInputs(tree, next),
      previousPlan,
      changeRequest: nativeListObject(tree.Revision).BasedOnRevisionId === null ? null : p.Last(nativeListObject(tree.Revision).Sources, (source2) => nativeListObject(source2).Kind !== NativeBuilderImageAttachments.InspectedSourceKind),
      dependencies: Array.from(mapNativeListSequence(filterSequence(tree.Nodes, (node) => p.ContainsString(nativeListObject(next).PlanningDependsOn, nativeListObject(node).NodeId)), (node) => ({ Key: nativeListObject(node).Key, Markdown: node.Markdown, Contract: node.Contract })))
    };
    const instructions = p.SerializeInstructions(value, p.InstructionsType, nativeDesignPlanJsonPolicy);
    const request = nativeChildAgentRequest({
      ReservedRunId: runId2,
      AgentType: next.PlannerAgentType,
      DisplayTitle: next.Key,
      OperationKey: "design-plan:" + (root.RevisionId ?? "") + ":" + (next.NodeId ?? ""),
      StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan,
      UserMessage: p.Serialize(new NativeDesignPlanAgentRequirements(root.RevisionId, next.NodeId, instructions, previousPlan !== null, planningScope), p.AgentRequirementsType, nativeDesignPlanJsonPolicy)
    });
    const sequence2 = await createNativeChildAgentSequence(context, [request], ct);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, new NativeAppPlanContinuationState(root.RevisionId, root.NodeId, next.NodeId), p.ContinuationStorageSerializer);
  }
  CreateContinuation(factory) {
    return new NativeAppPlanCompletionContinuation(this, factory);
  }
  async ReadBlockedChildAsync(context, tree, node, ct) {
    const run = this.Bindings.Primitives.TryGetRunId(nativeListObject(nativeListObject(tree.Revision).Generation).ActiveRuns, node.NodeId);
    const store = context.ExecutionStore;
    if (!run.Found || store === null)
      return null;
    const parent = context.Task;
    const tasks = await store.GetTasksByPlanAsync(parent.TenantId, parent.PlanId, ct);
    const child3 = tasks?.find((task) => task?.RunId === run.Value);
    if (!child3)
      return null;
    if (child3.TenantId !== parent.TenantId || child3.PlanId !== parent.PlanId || child3.ParentRunId !== parent.RunId || child3.ChatId !== parent.ChatId || child3.RootMessageId !== parent.RootMessageId || child3.RunAsUserId !== parent.RunAsUserId || child3.AgentType !== node.PlannerAgentType)
      return NativeToolExecutionResult.FailAgent("app_planning_child_binding_invalid", "The reserved planning Run does not match the assigned child task.");
    if (child3.Status !== NativeTaskStatus.Failed && child3.Status !== NativeTaskStatus.Cancelled)
      return null;
    const checkpoint = await store.GetCheckpointAsync(parent.TenantId, child3.RunId, ct);
    const terminal2 = NativeTaskRuntimeStateAccessor.Create(checkpoint?.StateData, this.Bindings.AnswerEvidence.RuntimeStateSerializer).GetToolAgentCompletion()?.Error;
    if (terminal2)
      return NativeToolExecutionResult.FailAgent(terminal2.Code, terminal2.Message, terminal2.Details);
    return NativeToolExecutionResult.FailAgent("app_planning_child_failed", "The assigned child planning Run has ended. Submit a new application plan from Chat to continue.", { RunId: child3.RunId, status: NativeTaskStatus[child3.Status] });
  }
};
var NativeAppPlanCompletionContinuation = class {
  Owner;
  Factory;
  constructor(Owner, Factory) {
    this.Owner = Owner;
    this.Factory = Factory;
  }
  async ResumeAsync(context, cancellationToken) {
    const { Baselines: baselines, Validator: validator, Primitives: p } = this.Owner.Bindings, factory = this.Factory;
    const state2 = p.Deserialize(context.ContinuationState, p.ContinuationType, nativeDesignPlanJsonPolicy) ?? invalid30("Application planning continuation is missing.");
    if (nativeListObject(context.ChildResults).length !== 1)
      return NativeToolExecutionResult.Reject("app_planning_child_failed", "One resource planning result is required.");
    const child3 = nativeListObject(context.ChildResults[0]), terminal2 = child3.TerminalError;
    if (terminal2 !== null) {
      const failure = terminal2.Code === nativeListPlanRepairLimitCode ? describeNativePlanningFailure(terminal2.Details) : null;
      return failure === null ? NativeToolExecutionResult.FailAgent(terminal2.Code, terminal2.Message, terminal2.Details) : NativeToolExecutionResult.FailAgent(failure.code, failure.message, terminal2.Details);
    }
    if (!child3.IsSuccessful || child3.Artifact === null) {
      const outcome = child3.StructuredOutcome;
      return outcome !== null ? new NativeToolExecutionResult(await this.Owner.Bindings.AnswerEvidence.IncludeAsync(factory.ExecutionStore, child3.Task, outcome, cancellationToken)) : NativeToolExecutionResult.Reject("app_planning_child_failed", child3.ErrorMessage ?? "Resource planning did not complete.");
    }
    const tree = await baselines.GetStore(factory).GetAsync(factory.Task.TenantId, state2.RevisionId, cancellationToken) ?? invalid30("Application design is missing.");
    validator.ValidateArtifactReference(tree, state2.ChildNodeId, child3.Artifact);
    return await this.Owner.DispatchAsync(factory, tree, validator.Bindings.Query.Single(tree.Nodes, (node) => nativeListObject(node).NodeId === state2.RootNodeId), cancellationToken);
  }
};
export { NativeAppPlanCompletionContinuation, NativeControlToolSupport, describeNativePlanningFailure, nativeListPlanRepairLimitCode, NativeServicePortalListAccessRuntime, NativeBusinessResourcePublication, NativeConnectionConfigSchemaRuntime, NativeConnectionSaveVerification, NativeConnectionConfigurationBuilder, NativeResourcePermissionExecution, NativeDashboardDelegationHandler, NativeDashboardDelegationContinuation, nativeDashboardDelegationParameters, NativeDashboardAgentDelegationTool, nativeDashboardDelegationInputSchema, NativeListDeletionBaselineCapture, NativeListObjectLoad, NativeListObjectDeletions, NativeAppDelegationHandler, NativeAppDelegationContinuation, NativeCompleteAppExecutionHandler, nativeAppDelegationParameters, nativeCompleteAppExecutionParameters, NativeAppAgentDelegationTool, NativeCompleteAppExecutionTool, NativeOriginalImageReader, NativeOriginalImageReaderSource, NativeBuilderImageAttachments, NativeServicePortalBaselineReader, NativeServicePortalResourceUpdateRuntime, NativePlanningAnswerEvidence, NativeAppPlanCompletionRuntime };
