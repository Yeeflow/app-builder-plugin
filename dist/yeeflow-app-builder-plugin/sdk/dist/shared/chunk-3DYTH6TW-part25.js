import "./chunk-3DYTH6TW-part24.js";
import { NativeChildRuntimeError, NativeDesignPlanBaselineContextCore, emptyNativeContextScope, nativeListObject, mapNativeListSequence, NativeAkAgentBaselineComponent, NativeAkAgentBaselineDirectory, NativeDesignPlanBaselineFrame, nativeDesignPlanJsonPolicy, nativeFormulaWorkflowFrameValue, getRequiredApplicationScopeFromToolContext, NativeComponentPermissionRules, nativePermissionMemberType, equivalentNativeDataListPermissionConfigurations, NativeDataListPermissionChanges, NativeDataListDesignPlanProgressCore, nativeDesignObjectRefEquals, NativeDesignObjectRef, nativePermissionApplyStatusClrValues, NativeDataListPermissionSave, equivalentNativeWorkflowPermissionConfigurations, NativeWorkflowPermissionChanges, NativeWorkflowPermissionSave, anyNativeListSequence, NativeJsonDictionary, isBuilderWhitespace, nativeServicePortalUserDefinition, readNativeServicePortalUserFieldChanges, readNativeServicePortalUserFormChanges, NativeServicePortalUserContract, resolveNativeJsonSerializerPolicy, NativeDataListDeletionKind, filterSequence, NativeListBasePackageInfo, nativeListEnumerable, applyNativeServicePortalUserViewPatch, validateNativeServicePortalFormOrder, NativeJsonDomNode, NativeJsonDomObject, NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomArray, NativeDesignPlanAgentTypes, NativeAppKnowledgeDefaults, NativeJsonElement, NativeDesignPlanAgentRequirements, NativeAgentArtifactSource, nativeServicePortalAppliedInput, compileNativeJsonSchemaRaw, NativeServicePortalBasicConflictException, NativeServicePortalGroupsSectionSchema, NativeServicePortalResourcesSectionSchema, NativeServicePortalResourceConstants, NativeServicePortalListFormsSectionSchema, NativeServicePortalPermissionsSectionSchema, NativeServicePortalUserViewSectionSchema, singleNativeListSequence, NativeDesignPlanStatus, NativeRequirementSource, NativeDesignPlanTree, NativeDesignPlanPublicationPolicy, NativeServicePortalSections, NativeToolExecutionStatus, NativeAppExecutionPlan, NativeServicePortalDomain, NativeServicePortalBasicChanges, normalizeCompleteNativeReportViewTitles, validateCompleteNativeReportViewDraft, NativeFormReportPlanCompletionCore, trimBuilderWhitespace, NativeConnectionPlanSelection, requireNativeWorkflowNodeReference, normalizeNativeWorkflowNodeExpressionSchemaPath, parseNativeWorkflowNodeGraph, findNativeWorkflowNodeGraphElement, extractNativeWorkflowSequenceFlowLeftOperand, resolveNativeWorkflowNodeFormulaOwner, resolveNativeWorkflowNodeFormulaExpectedType, NativeDirectFormulaBuildError, isNativeWorkflowApprovalLogRowFormula, nativeChildAgentRequest, deserializeNativeJson, NativeWorkflowDefinitionValue, ordinalIgnoreCaseKey, serializeNativeJson, getNativeSchemaListDetails, nativeAIJsonStorageOptions, NativeJsonParseError, NativeJsonSerializerError, getNativeWorkflowDefinitionBody, getRequiredNativeWorkflowDefinition, findNativeWorkflowFormsByName, nativeWorkflowFormNameConflict, copyNativeWorkflowFormWithNewId, findNativeWorkflowFormReferences } from "./chunk-3DYTH6TW-part0.js";
import { appendNativeContextFrame, createNativeContextFrame, withNativeWorkflowConnectionEndpoints, NativeAgentContextRuntime, NativeAgentContextRegistrationRuntime, appendNativeContextFrames, nativeChildNotNull, nativeExecutionStateError, nativeChildArgument, nativeChildConfigurationError, nativeChildRequired } from "./chunk-3DYTH6TW-part10.js";
import { createNativeListFrame } from "./chunk-3DYTH6TW-part19.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, NativeAIToolExecutionPolicy, getInitializedNativeWorkflowNodeContext, NativeChildArtifactApplicatorBase, loadNativeWorkflowNodeBuildContract, NativeWorkflowNodeAgentContext, createNativeBuilderToolPlatform } from "./chunk-3DYTH6TW-part11.js";
import { NativeServicePortalAgentState, validateNativeWorkflowNodeDelegationText } from "./chunk-3DYTH6TW-part22.js";
import { nativeDesignerExceptionMatches } from "./chunk-3DYTH6TW-part21.js";
import { NativeAppPlanCompletionContinuation } from "./chunk-3DYTH6TW-part24.js";
import { createNativeFormulaDirectResolver } from "./chunk-3DYTH6TW-part18.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";


// dist/runtime/native-design-plan-baseline-context.js
var invalid31 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeDesignPlanBaselineContext = class {
  Baselines;
  Primitives;
  static FrameKind = NativeDesignPlanBaselineContextCore.FrameKind;
  constructor(Baselines, Primitives) {
    this.Baselines = Baselines;
    this.Primitives = Primitives;
  }
  async BuildAsync(context, tree, node, ct) {
    const baseline = await this.Baselines.ResolveAsync(context, tree, node, ct);
    if (baseline === null)
      return emptyNativeContextScope;
    return this.CreateScope(nativeListObject(node.Contract).Baseline, baseline.Definition);
  }
  CreateScope(reference2, definition) {
    const p = this.Primitives;
    let agentDirectory = null;
    if (nativeListObject(nativeListObject(reference2).ResourceRef).Kind === "akagent") {
      const agent2 = p.Deserialize(definition, p.AgentType, "context") ?? invalid31("The Agent planning baseline is invalid.");
      const id3 = p.FormatInt64Invariant(agent2.ID), name = agent2.Name, type3 = agent2.Type;
      let index = 0;
      const components2 = Array.from(mapNativeListSequence(agent2.Components, (value) => {
        const currentIndex = index++;
        return new NativeAkAgentBaselineComponent("/Components/" + p.FormatCurrentCultureInt32(currentIndex), p.FormatInt64Invariant(nativeListObject(value).ID), value.Name, value.Type, value.SubType);
      }));
      agentDirectory = new NativeAkAgentBaselineDirectory(id3, name, type3, components2);
    }
    const objectKey = nativeListObject(reference2.ResourceRef).Id, frame2 = new NativeDesignPlanBaselineFrame(reference2, NativeDesignPlanBaselineContextCore.Members(definition, ""), agentDirectory);
    let scope2 = appendNativeContextFrame(emptyNativeContextScope, createNativeContextFrame(NativeDesignPlanBaselineContextCore.FrameKind, objectKey, { value: frame2, type: p.FrameJsonType }));
    if (nativeListObject(reference2.ResourceRef).Kind === "workflow") {
      const workflow = p.Deserialize(definition, p.WorkflowType, nativeDesignPlanJsonPolicy) ?? invalid31("The Workflow planning baseline is invalid.");
      const objectKey2 = workflow.Key, key2 = workflow.Key, name = workflow.Name, description2 = workflow.Description, type3 = workflow.WorkflowType, variables = nativeListObject(workflow.DefinitionJson).Variables, id3 = workflow.Id;
      const pages = Array.from(mapNativeListSequence(nativeListObject(workflow.DefinitionJson).PageUrls, (page) => ({
        Id: NativeDesignPlanBaselineContextCore.Text(page, "id") ?? invalid31("The baseline form ID is missing."),
        Type: NativeDesignPlanBaselineContextCore.Number(page, "type", p),
        Name: NativeDesignPlanBaselineContextCore.Text(page, "name"),
        Title: NativeDesignPlanBaselineContextCore.Text(page, "title") ?? "",
        PageType: NativeDesignPlanBaselineContextCore.Number(page, "pagetype", p)
      })));
      const nodes = Array.from(mapNativeListSequence(nativeListObject(workflow.DefinitionJson).Nodes, (node) => {
        const id4 = NativeDesignPlanBaselineContextCore.Text(node, "id") ?? NativeDesignPlanBaselineContextCore.Text(node, "resourceid") ?? invalid31("The baseline node ID is missing.");
        const stencil = node.tryGetProperty("stencil"), type4 = stencil === void 0 ? "" : NativeDesignPlanBaselineContextCore.Text(stencil, "id") ?? "";
        const properties3 = node.tryGetProperty("properties"), name2 = properties3 === void 0 ? null : NativeDesignPlanBaselineContextCore.NodeName(properties3);
        return withNativeWorkflowConnectionEndpoints({ Id: id4, Type: type4, Name: name2, SourceNodeId: null, TargetNodeId: null }, node);
      }));
      const value = {
        Key: key2,
        Name: name,
        Description: description2,
        WorkflowType: type3,
        Variables: variables,
        Id: id3,
        Pages: pages,
        Nodes: nodes
      };
      scope2 = appendNativeContextFrame(scope2, createNativeContextFrame("workflow", objectKey2, nativeFormulaWorkflowFrameValue(value)));
    } else if (nativeListObject(reference2.ResourceRef).Kind === "datalist") {
      const list = p.Deserialize(definition, p.ListType, nativeDesignPlanJsonPolicy) ?? invalid31("The Data List planning baseline is invalid.");
      scope2 = appendNativeContextFrame(scope2, createNativeListFrame(list));
    }
    return scope2;
  }
};

// dist/runtime/native-data-list-permission-execution.js
var invalid32 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeDataListPermissionExecution = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Target(context, definition) {
    return this.TargetIdentity(context, nativeListObject(nativeListObject(definition).ListInfo).ListId, nativeListObject(definition.ListInfo).Type);
  }
  TargetIdentity(context, listId, listType) {
    const scope2 = getRequiredApplicationScopeFromToolContext(context), target2 = { Component: listType === 16 ? "DocumentLibrary" : "DataList", AppID: scope2.AppId, ListSetID: scope2.ListSetId, ID: listId, ParentListID: null };
    this.Bindings.Rules.ValidateTarget(target2);
    return target2;
  }
  async ReadAsync(host, target2, cancellationToken) {
    const b = this.Bindings, snapshot = await nativeListObject(host).GetComponentPermissionsAsync({ Target: target2 }, cancellationToken);
    let captured = null;
    if (!b.TargetEquals(nativeListObject(snapshot).Target, target2) || !b.Rules.Primitives.IsConfiguration(captured = nativeListObject(snapshot).Configuration, "ListRolePermissionConfiguration") || nativeListObject(snapshot).InheritedGrants === null || nativeListObject(nativeListObject(snapshot).InheritedGrants).length > NativeComponentPermissionRules.MaxPrincipals)
      invalid32("The permission response does not match the Data List target.");
    const configuration2 = captured;
    b.Rules.ValidateConfiguration(target2, configuration2);
    if (configuration2.BreakInherit ? nativeListObject(snapshot).InheritedFrom !== null || nativeListObject(nativeListObject(snapshot).InheritedGrants).length !== 0 : !b.ApplicationEquals(nativeListObject(snapshot).InheritedFrom, { AppID: nativeListObject(target2).AppID, ListSetID: target2.ListSetID }))
      invalid32("The Data List permission inheritance does not match its application.");
    for (const grant of nativeListObject(nativeListObject(snapshot).InheritedGrants)) {
      if (grant === null || !b.Rules.Primitives.EnumIsDefined(grant.Role, nativePermissionMemberType("PermissionGrant", "Role")))
        invalid32("Invalid inherited Data List permissions.");
      b.Rules.ValidatePrincipal(target2, nativeListObject(grant).Principal);
    }
    return nativeListObject(snapshot);
  }
  Equivalent(left, right) {
    return equivalentNativeDataListPermissionConfigurations(left, right, this.Bindings.Rules);
  }
  async EnsureAsync(context, reference2, cancellationToken) {
    const b = this.Bindings;
    let confirmedResult = null;
    try {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(reference2).RevisionId, cancellationToken) ?? invalid32("Approved Data List plan disappeared.");
      const node = b.Validator.Resolve(tree, reference2), data3 = nativeListObject(node.Contract).DataListPermissions;
      if (data3 === null)
        return null;
      const changes = NativeDataListPermissionChanges.FromData(data3, b.Definition);
      changes.Validate();
      const operation4 = b.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId) ?? invalid32("Permissions require a saved Data List definition.");
      let saved = null;
      if (node.Kind !== "datalist-plan" || operation4.Phase !== "Saved" || (saved = operation4.SavedDefinition) === null)
        invalid32("Permissions require a verified Data List save.");
      const previous = operation4.DataListPermissions;
      if (previous?.Status === "Applied" || previous === null && operation4.PermissionsApplied)
        return { Status: "Applied", Error: null };
      const objectResult = NativeDataListDesignPlanProgressCore.ReadObjectResult(nativeListObject(saved), b.ListProgressPrimitives), target2 = this.TargetIdentity(context, objectResult.ListId, objectResult.ListType);
      if (!nativeDesignObjectRefEquals(operation4.ResourceRef, new NativeDesignObjectRef("datalist", target2.ID)))
        invalid32("The saved Data List permission target changed.");
      const host = b.GetAppResources(context) ?? (() => {
        throw new NativeChildRuntimeError("NotSupportedException", "Component permissions are unavailable.");
      })();
      const snapshot = await this.ReadAsync(host, target2, cancellationToken);
      if (previous !== null && !b.TargetEquals(previous.Target, target2))
        invalid32("The persisted Data List permission target changed.");
      const desired = previous?.Status === "Unknown" ? previous.Configuration : changes.Merge(b.CastListConfiguration(snapshot.Configuration), snapshot.InheritedGrants, { AppID: target2.AppID, ListSetID: target2.ListSetID });
      b.Rules.ValidateConfiguration(target2, desired);
      if (this.Equivalent(b.CastListConfiguration(snapshot.Configuration), desired)) {
        confirmedResult = { Status: "Applied", Error: null };
        b.RuntimeState(context).RecordConfirmedPermissionStatus(reference2, nativePermissionApplyStatusClrValues.Applied);
        await this.PersistAsync(context, reference2, new NativeDataListPermissionSave(target2, desired, "Applied"), cancellationToken);
        return confirmedResult;
      }
      if (previous?.Status === "Unknown")
        return { Status: "Unknown", Error: { Code: "datalist_permissions_unknown", Message: "The Data List definition is saved, but its permission outcome could not be verified. No write was repeated." } };
      await this.PersistAsync(context, reference2, new NativeDataListPermissionSave(target2, desired, "Unknown"), cancellationToken);
      b.RuntimeState(context).ResetConfirmedPermissionStatus(reference2);
      const result = await host.ApplyComponentPermissionsAsync({ Target: target2, Configuration: desired }, cancellationToken), status = nativeListObject(result).Status;
      if (status === "Applied" || status === "Rejected" || status === "Failed") {
        confirmedResult = result;
        b.RuntimeState(context).RecordConfirmedPermissionStatus(reference2, nativePermissionApplyStatusClrValues[nativeListObject(result).Status]);
        await this.PersistAsync(context, reference2, new NativeDataListPermissionSave(target2, desired, nativeListObject(result).Status), cancellationToken);
        return confirmedResult;
      }
      return { Status: "Unknown", Error: { Code: "datalist_permissions_unknown", Message: "The Data List definition is saved, but the permission outcome is unknown." } };
    } catch (error2) {
      if (this.Is(error2, "OperationCanceledException") && b.IsCancellationRequested(cancellationToken) || this.Is(error2, "OutOfMemoryException"))
        throw error2;
      nativeListObject(context.Logger).LogWarning(error2, "Data List permission processing or receipt persistence failed for {NodeId}.", nativeListObject(reference2).NodeId);
      return confirmedResult ?? { Status: "Unknown", Error: { Code: "datalist_permissions_unverified", Message: "The Data List definition is saved, but permission application could not be confirmed." } };
    }
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || this.Bindings.ExceptionIs(error2, family);
  }
  async PersistAsync(context, reference2, receipt, cancellationToken) {
    const b = this.Bindings;
    for (let retry2 = 0; retry2 < 3; retry2++) {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(reference2).RevisionId, cancellationToken) ?? invalid32("Approved Data List plan disappeared.");
      b.Validator.Resolve(tree, reference2);
      const operations2 = b.Dictionary.CopyOperationsOrdinal(nativeListObject(nativeListObject(tree.Revision).Execution).Operations);
      b.Dictionary.SetOperation(operations2, reference2.NodeId, b.Rules.Primitives.WithRecord(nativeListObject(b.Dictionary.Get(operations2, reference2.NodeId)), () => ({ DataListPermissions: receipt })));
      const updated = b.Rules.Primitives.WithRecord(tree, () => ({ Revision: b.Rules.Primitives.WithRecord(nativeListObject(tree.Revision), () => ({ Execution: b.Rules.Primitives.WithRecord(nativeListObject(nativeListObject(tree.Revision).Execution), () => ({ Operations: operations2 })) })) }));
      if (await nativeListObject(context.DesignPlans).TrySaveAsync(updated, nativeListObject(tree.Revision).VersionNo, cancellationToken))
        return;
    }
    invalid32("Data List permission progress could not be persisted.");
  }
};

// dist/runtime/native-workflow-permission-execution.js
var invalid33 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeWorkflowPermissionExecution = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ResolveTargetAsync(context, workflowKey, cancellationToken) {
    const scope2 = getRequiredApplicationScopeFromToolContext(context), metadata2 = await nativeListObject(this.Bindings.GetWorkflows(context)).GetWorkflowMetadataAsync(workflowKey, cancellationToken);
    if (metadata2 === null)
      throw new NativeChildRuntimeError("KeyNotFoundException", "An existing approval Workflow was not found. New Workflow permissions are applied by the Engine after definition saving.");
    if (metadata2.WorkflowType !== 2 || metadata2.Key !== workflowKey || metadata2.AppId !== scope2.AppId || metadata2.ListSetId !== scope2.ListSetId)
      invalid33("The approval Workflow model does not match the current application.");
    const target2 = { Component: "ApprovalForm", AppID: scope2.AppId, ListSetID: scope2.ListSetId, ID: metadata2.ProcessModelID, ParentListID: null };
    this.Bindings.Rules.ValidateTarget(target2);
    return target2;
  }
  async ReadAsync(host, target2, cancellationToken) {
    const snapshot = await nativeListObject(host).GetComponentPermissionsAsync({ Target: target2 }, cancellationToken);
    let configuration2 = null;
    if (!this.Bindings.TargetEquals(nativeListObject(snapshot).Target, target2) || !this.Bindings.Rules.Primitives.IsConfiguration(configuration2 = nativeListObject(snapshot).Configuration, "WorkflowActionPermissionConfiguration"))
      invalid33("The permission response does not match the approval Workflow target.");
    const config = configuration2;
    this.Bindings.Rules.ValidateConfiguration(target2, config);
    return config;
  }
  Equivalent(left, right) {
    return equivalentNativeWorkflowPermissionConfigurations(left, right, this.Bindings.Rules);
  }
  async EnsureAsync(context, reference2, cancellationToken) {
    const b = this.Bindings;
    let confirmedResult = null;
    try {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(reference2).RevisionId, cancellationToken) ?? invalid33("Approved Workflow plan disappeared.");
      const node = b.Validator.Resolve(tree, reference2), data3 = nativeListObject(node.Contract).WorkflowPermissions;
      if (data3 === null)
        return null;
      const changes = NativeWorkflowPermissionChanges.FromData(data3, b.Rules);
      changes.Validate(getRequiredApplicationScopeFromToolContext(context));
      const operation4 = b.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations, node.NodeId) ?? invalid33("Permissions require a saved Workflow definition.");
      if (operation4.Phase !== "Saved" || operation4.SavedDefinition === null)
        invalid33("Permissions require a verified Workflow save.");
      const previous = operation4.WorkflowPermissions;
      if (previous?.Status === "Applied")
        return { Status: "Applied", Error: null };
      const workflow = b.DeserializeWorkflowContext(nativeListObject(operation4.SavedDefinition)) ?? invalid33("The saved Workflow is invalid.");
      const host = b.GetAppResources(context) ?? (() => {
        throw new NativeChildRuntimeError("NotSupportedException", "Component permissions are unavailable.");
      })();
      if (workflow.WorkflowType !== 2)
        invalid33("Only approval Workflows have action permissions.");
      const target2 = await this.ResolveTargetAsync(context, workflow.Key, cancellationToken), current = await this.ReadAsync(host, target2, cancellationToken);
      if (previous !== null && !b.TargetEquals(previous.Target, target2))
        invalid33("The persisted Workflow permission target changed.");
      const desired = previous?.Status === "Unknown" ? previous.Configuration : (await this.ResolveChangesAsync(context, tree, node, changes, cancellationToken)).Merge(current);
      b.Rules.ValidateConfiguration(target2, desired);
      if (this.Equivalent(current, desired)) {
        confirmedResult = { Status: "Applied", Error: null };
        b.RuntimeState(context).RecordConfirmedPermissionStatus(reference2, nativePermissionApplyStatusClrValues.Applied);
        await this.PersistAsync(context, reference2, new NativeWorkflowPermissionSave(target2, desired, "Applied"), cancellationToken);
        return confirmedResult;
      }
      if (previous?.Status === "Unknown")
        return { Status: "Unknown", Error: { Code: "workflow_permissions_unknown", Message: "The Workflow definition is saved, but its permission outcome could not be verified. No write was repeated." } };
      await this.PersistAsync(context, reference2, new NativeWorkflowPermissionSave(target2, desired, "Unknown"), cancellationToken);
      b.RuntimeState(context).ResetConfirmedPermissionStatus(reference2);
      const result = await host.ApplyComponentPermissionsAsync({ Target: target2, Configuration: desired }, cancellationToken), status = nativeListObject(result).Status;
      if (status === "Applied" || status === "Rejected" || status === "Failed") {
        confirmedResult = result;
        b.RuntimeState(context).RecordConfirmedPermissionStatus(reference2, nativePermissionApplyStatusClrValues[nativeListObject(result).Status]);
      }
      const rejectionStatus = nativeListObject(result).Status;
      if (rejectionStatus === "Rejected" || rejectionStatus === "Failed") {
        await this.PersistAsync(context, reference2, new NativeWorkflowPermissionSave(target2, desired, nativeListObject(result).Status), cancellationToken);
        return result;
      }
      if (nativeListObject(result).Status !== "Applied")
        return { Status: "Unknown", Error: { Code: "workflow_permissions_unknown", Message: "The Workflow definition is saved, but the permission outcome is unknown." } };
      await this.PersistAsync(context, reference2, new NativeWorkflowPermissionSave(target2, desired, "Applied"), cancellationToken);
      return confirmedResult;
    } catch (error2) {
      if (this.Is(error2, "OperationCanceledException") && b.IsCancellationRequested(cancellationToken) || this.Is(error2, "OutOfMemoryException"))
        throw error2;
      nativeListObject(context.Logger).LogWarning(error2, "Workflow permission processing or receipt persistence failed for {NodeId}.", nativeListObject(reference2).NodeId);
      return confirmedResult ?? { Status: "Unknown", Error: { Code: "workflow_permissions_unverified", Message: "The Workflow definition is saved, but permission application could not be confirmed." } };
    }
  }
  async ResolveChangesAsync(context, tree, node, changes, cancellationToken) {
    const b = this.Bindings;
    if (!anyNativeListSequence(changes.GroupRefs, () => true))
      return changes;
    changes.ValidateGroupDependencies(tree, node);
    if (anyNativeListSequence(node.ExecutionDependsOn, (id3) => !b.Dictionary.ContainsKey(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, id3)))
      invalid33("Save Workflow permission dependencies before resolving their groups.");
    const bindings = new NativeJsonDictionary({ kind: "string" });
    for (const groupRef of changes.GroupRefs) {
      const group = await nativeListObject(context.SharedResources).ResolveAsync(groupRef, "usergroup", getRequiredApplicationScopeFromToolContext(context), cancellationToken);
      b.Rules.PositiveID(nativeListObject(group).Id);
      bindings.add(groupRef, nativeListObject(group).Id);
    }
    return changes.BindGroups({ Get: (key2) => b.Dictionary.Get(bindings, key2) }, getRequiredApplicationScopeFromToolContext(context));
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || this.Bindings.ExceptionIs(error2, family);
  }
  async PersistAsync(context, reference2, receipt, cancellationToken) {
    const b = this.Bindings;
    for (let attempt = 0; attempt < 3; attempt++) {
      const tree = await nativeListObject(context.DesignPlans).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(reference2).RevisionId, cancellationToken) ?? invalid33("Approved Workflow plan disappeared.");
      b.Validator.Resolve(tree, reference2);
      const operations2 = b.CopyOperationsDefault(nativeListObject(nativeListObject(tree.Revision).Execution).Operations);
      b.Dictionary.SetOperation(operations2, reference2.NodeId, b.Rules.Primitives.WithRecord(nativeListObject(b.Dictionary.Get(operations2, reference2.NodeId)), () => ({ WorkflowPermissions: receipt })));
      const updated = b.Rules.Primitives.WithRecord(tree, () => ({ Revision: b.Rules.Primitives.WithRecord(nativeListObject(tree.Revision), () => ({ Execution: b.Rules.Primitives.WithRecord(nativeListObject(nativeListObject(tree.Revision).Execution), () => ({ Operations: operations2 })) })) }));
      if (await nativeListObject(context.DesignPlans).TrySaveAsync(updated, nativeListObject(tree.Revision).VersionNo, cancellationToken))
        return;
    }
    invalid33("Workflow permission progress could not be persisted.");
  }
};

// dist/runtime/native-service-portal-user-changes.js
var blank3 = (value) => value === null || isBuilderWhitespace(value);
function invalid34(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeServicePortalUserChanges = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Definition(users) {
    return nativeServicePortalUserDefinition(users);
  }
  Fields(sections) {
    return readNativeServicePortalUserFieldChanges(nativeListObject(sections));
  }
  Forms(sections) {
    return readNativeServicePortalUserFormChanges(sections);
  }
  async PrepareAsync(factory, sections, baseline, ct) {
    const fields = this.Fields(sections), forms = this.Forms(sections), deletes = nativeListObject(sections).UserFieldDeletes ?? [];
    let users = baseline?.PortalUser ?? null;
    if (baseline !== null && users?.List == null && (fields.length > 0 || forms.length > 0 || deletes.length > 0 || sections.View !== null))
      invalid34("The Portal has no native user list.");
    if (sections.View !== null && users?.List != null && (blank3(sections.UserViewId) || nativeListObject(users.Layouts).length !== 1 || nativeListObject(nativeListObject(users.Layouts)[0]).LayoutId !== sections.UserViewId))
      invalid34("Use the exact existing PortalUser view LayoutID.");
    if (sections.UserViewId !== null && (sections.View === null || baseline === null))
      invalid34("A PortalUser view identity requires an existing view edit.");
    if (anyNativeListSequence(fields, (field) => {
      if (field === null || blank3(field.Type) || field.FieldName === null && (blank3(field.DisplayName) || blank3(field.InternalName)) || field.Type === "calculated-column")
        return true;
      if (field.Type === "autonumber") {
        const rules = field.Rules;
        if (rules?.valueKind === "Object" && anyNativeListSequence(rules.enumerateObject(), (rule2) => {
          const name = rule2.name;
          return (name === "prefix" || name === "suffix") && rule2.value.valueKind === "Object" && rule2.value.tryGetProperty("variable") !== void 0;
        }))
          return true;
      }
      return false;
    }))
      invalid34("Provide valid field upserts. PortalUser formula generation is unavailable.");
    if (this.Bindings.Primitives.DistinctOrdinalIgnoreCaseCount(mapNativeListSequence(fields, (field) => nativeListObject(field).FieldName ?? field.InternalName)) !== fields.length)
      invalid34("Each approved PortalUser field target must be unique.");
    if (anyNativeListSequence(forms, (form) => {
      if (form === null || blank3(form.Key) || form.Operation !== "upsert" && form.Operation !== "copy" && form.Operation !== "delete")
        return true;
      if (form.FormId === "default" && (baseline !== null || form.Operation !== "upsert" || blank3(form.Requirement)))
        return true;
      if (form.FormId !== null && form.FormId !== "default" && (users === null || !anyNativeListSequence(users.Forms, (item) => nativeListObject(item).LayoutId === form.FormId)))
        return true;
      if (form.Operation === "delete" && (form.FormId === null || form.Title !== null || form.Requirement !== null || form.Bindings !== null))
        return true;
      if (form.Operation === "copy" && (form.FormId === null || blank3(form.Title) || form.Requirement !== null || form.Bindings !== null))
        return true;
      if (form.Operation === "upsert" && (form.FormId === null && blank3(form.Requirement) || form.Requirement === null && form.Title === null && form.Bindings === null))
        return true;
      if (form.Requirement !== null && blank3(form.Requirement))
        return true;
      const bindings = form.Bindings;
      return bindings !== null && bindings.valueKind !== "Object";
    }))
      invalid34("Provide valid PortalUser form operations and exact existing form IDs.");
    if (new Set(forms.map((form) => nativeListObject(form).Key)).size !== forms.length)
      invalid34("Each PortalUser form operation requires a unique key.");
    if (forms.slice(1).some((form) => nativeListObject(form).FormId === "default"))
      invalid34("Apply the native default PortalUser form operation first.");
    if (sections.RequiresUserFormWork === true && forms.length === 0)
      invalid34("Include the exact approved PortalUser form operations in userForms.");
    if (users?.List == null && (deletes.length > 0 || anyNativeListSequence(fields, (field) => nativeListObject(field).FieldName !== null)))
      invalid34("Existing PortalUser field targets require a saved user list.");
    if (baseline === null && fields.length > 0) {
      const sample = await nativeListObject(factory.ResourceCatalog).GetAsync(NativeServicePortalUserContract.SamplePath, factory.AllowedResourceScopes, ct) ?? invalid34("The PortalUser planning sample is unavailable.");
      users = this.Bindings.Primitives.DeserializeUserPackageText(sample.Content, this.Bindings.UserPackageType, resolveNativeJsonSerializerPolicy("context")) ?? invalid34("The PortalUser planning sample is invalid.");
    }
    let deletion = null;
    if (users?.List != null) {
      const definition = this.Definition(users);
      let projected = definition;
      if (deletes.length > 0) {
        if (anyNativeListSequence(fields, (field) => anyNativeListSequence(definition.Fields, (old) => nativeListObject(old).FieldName === nativeListObject(field).FieldName && deletes.includes(old.FieldId))))
          invalid34("A PortalUser field cannot be updated and deleted in the same plan.");
        const result = this.Bindings.Deletion.Build(definition, deletes.map((id3) => ({ Kind: NativeDataListDeletionKind.Field, Id: id3 })));
        deletion = result.Plan;
        projected = result.Definition;
      }
      if (fields.length > 0) {
        const configured = await this.Bindings.FieldConfigure.ConfigurePortalFieldsAsync(definition, fields, ct);
        projected = { ...projected, Fields: Array.from(filterSequence(configured.Fields, (field) => !deletes.includes(nativeListObject(field).FieldId))) };
      }
      const view = sections.View;
      if (view !== null) {
        const value = new NativeListBasePackageInfo();
        value.List = projected.ListInfo;
        value.Fields = Array.from(nativeListEnumerable(projected.Fields));
        value.Layouts = Array.from(nativeListEnumerable(projected.Layouts));
        const projection = nativeListObject(this.Bindings.ObjectExecution.Bindings.ObjectSupport.Json.SerializeToNode(value, this.Bindings.UserPackageType, resolveNativeJsonSerializerPolicy("context"))).asObject();
        applyNativeServicePortalUserViewPatch(projection, view, sections, baseline === null, this.Bindings.UserContract);
      }
    }
    validateNativeServicePortalFormOrder(forms, users, this.Bindings.UserContract, this.Bindings.Primitives);
    return sections.WithRecord(() => ({ UserFieldDeletion: deletion, UserForms: sections.UserForms ?? this.Bindings.Primitives.SerializeEmptyUserFormsToElement(), RequiresUserFormWork: forms.length > 0 }));
  }
  async ApplyFieldsAsync(factory, sections, ct) {
    if (sections === null || sections.UserFields === null && sections.UserFieldDeletion === null)
      return;
    const key2 = "user-fields", state2 = factory.AgentContext.GetRequired(this.Bindings.ContextType).State;
    if (nativeListObject(state2.SectionInputs).has(key2))
      return;
    const b = this.Bindings, support = b.ObjectExecution.Bindings.ObjectSupport, next = support.Clone(state2.PortalConfiguration, b.ObjectExecution.Bindings.Primitives.Types.Portal), users = nativeListObject(next.PortalUser), definition = this.Definition(users);
    const configured = await b.FieldConfigure.ConfigurePortalFieldsAsync(definition, this.Fields(sections), ct);
    users.Fields = Array.from(nativeListEnumerable(configured.Fields));
    const deletion = sections.UserFieldDeletion;
    if (deletion !== null) {
      const cleaned = b.Deletion.Apply(definition, deletion), ids = new Set(Array.from(nativeListEnumerable(deletion.Targets), (target2) => nativeListObject(target2).Id));
      b.Primitives.RemoveAllFields(nativeListObject(users.Fields), (field) => ids.has(nativeListObject(field).FieldId));
      users.Layouts = Array.from(nativeListEnumerable(cleaned.Layouts));
      users.Forms = Array.from(nativeListEnumerable(cleaned.Forms));
    }
    await b.ObjectExecution.SaveReadyAsync(factory, ct, {
      Projection: next,
      Key: key2,
      Input: b.Primitives.SerializeFieldChangeInputToElement({ UserFields: sections.UserFields, UserFieldDeletion: sections.UserFieldDeletion })
    });
  }
  async VerifyFieldDeletionAsync(host, saved, deletes, ct) {
    const b = this.Bindings, definition = this.Definition(saved), listId = nativeListObject(definition.ListInfo).ListId, index = await nativeListObject(host).ListObjectsAsync(listId, ct) ?? invalid34("The PortalUser object index is unavailable.");
    if (!b.Primitives.SetEquals(new Set(Array.from(nativeListEnumerable(index.Views), (view) => nativeListObject(view).LayoutId)), mapNativeListSequence(definition.Layouts, (view) => nativeListObject(view).LayoutId)) || !b.Primitives.SetEquals(new Set(Array.from(nativeListEnumerable(index.Forms), (form) => nativeListObject(form).LayoutId)), mapNativeListSequence(definition.Forms, (form) => nativeListObject(form).LayoutId)))
      invalid34("The PortalUser view or form scope changed before field deletion.");
    for (const value of nativeListEnumerable(definition.Layouts)) {
      const view = nativeListObject(value);
      if (!b.ObjectExecution.SameUserView(await host.GetViewAsync(listId, view.LayoutId, ct), view))
        invalid34("PortalUser view '" + (view.LayoutId ?? "") + "' changed before field deletion.");
    }
    for (const value of nativeListEnumerable(definition.Forms)) {
      const form = nativeListObject(value);
      if (!b.ObjectExecution.Bindings.ObjectSupport.Equal(await host.GetFormAsync(listId, form.LayoutId, ct), form, b.LayoutType))
        invalid34("PortalUser form '" + (form.LayoutId ?? "") + "' changed before field deletion.");
    }
    const targets = Array.from(nativeListEnumerable(deletes), (field) => ({ Kind: NativeDataListDeletionKind.Field, Id: nativeListObject(field).FieldId })), cleaned = b.Deletion.Build(definition, targets).Definition;
    if (!b.ObjectExecution.Bindings.ObjectSupport.Equal(cleaned.Layouts, definition.Layouts, b.LayoutsType) || !b.ObjectExecution.Bindings.ObjectSupport.Equal(cleaned.Forms, definition.Forms, b.LayoutsType))
      invalid34("A PortalUser view or form still references a field approved for deletion.");
  }
};

// dist/runtime/native-ak-agent-plan-model-projection.js
var NativeAkAgentPlanModelProjection = class _NativeAkAgentPlanModelProjection {
  Primitives;
  static ModelJson = {
    propertyNamingPolicy: "none",
    propertyNameCaseInsensitive: false,
    numberHandling: 0,
    defaultIgnoreCondition: "never",
    encoder: "unsafe-relaxed",
    maxDepth: 0,
    unmappedMemberHandling: "skip"
  };
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Project(messages, requirements2) {
    const result = [];
    for (const message2 of nativeListEnumerable(messages)) {
      if (!this.Primitives.IsUserRole(message2)) {
        result.push(message2);
        continue;
      }
      let changed = false;
      const contents = [];
      for (const content of nativeListEnumerable(this.Primitives.Contents(message2))) {
        const text26 = this.Primitives.AsTextContent(content);
        if (text26 === null) {
          contents.push(content);
          continue;
        }
        try {
          const input2 = NativeJsonDomNode.parse(this.Primitives.Text(text26), void 0, {}, this.Primitives.HashContext);
          if (!(input2 instanceof NativeJsonDomObject) || (input2.get("revisionId")?.toString() ?? null) !== nativeListObject(requirements2).RevisionId || (input2.get("nodeId")?.toString() ?? null) !== requirements2.NodeId) {
            contents.push(content);
            continue;
          }
          const value = input2.get("instructions");
          if (!(value instanceof NativeJsonDomValue)) {
            contents.push(content);
            continue;
          }
          const raw2 = value.tryGetValue(nativeJsonDomTypes.string);
          if (!raw2.success || raw2.value === null) {
            contents.push(content);
            continue;
          }
          const instructions = NativeJsonDomNode.parse(raw2.value, void 0, {}, this.Primitives.HashContext);
          if (!(instructions instanceof NativeJsonDomObject)) {
            contents.push(content);
            continue;
          }
          const declared = instructions.get("declaredNodes");
          if (declared instanceof NativeJsonDomArray) {
            const root = instructions.get("rootNode");
            if (root instanceof NativeJsonDomObject) {
              for (const node of declared)
                if (NativeJsonDomNode.deepEquals(node, root)) {
                  instructions.remove("rootNode");
                  break;
                }
            }
          }
          input2.set("instructions", instructions);
          changed = true;
          contents.push(this.Primitives.NewTextContent(input2.toJsonString(_NativeAkAgentPlanModelProjection.ModelJson)));
        } catch (error2) {
          if (!this.Primitives.IsJsonException(error2))
            throw error2;
          contents.push(content);
        }
      }
      if (!changed)
        result.push(message2);
      else {
        const projected = this.Primitives.CloneMessage(message2);
        this.Primitives.SetContents(projected, contents);
        result.push(projected);
      }
    }
    return result;
  }
};

// dist/runtime/native-design-plan-agent-context.js
var NativeDesignPlanAgentState = class _NativeDesignPlanAgentState {
  Definition;
  ConnectionSelection;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.ConnectionSelection = values.ConnectionSelection === void 0 ? null : values.ConnectionSelection;
  }
  WithDefinition(definition) {
    return new _NativeDesignPlanAgentState({ Definition: nativeListObject(definition).clone(), ConnectionSelection: this.ConnectionSelection });
  }
};
function createNativeDesignPlanAgentStateJsonType(selectionType) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.DesignPlans.DesignPlanAgentState", members: [
    { name: "Definition", type: { kind: "json-element", nullable: true } },
    { name: "ConnectionSelection", type: selectionType }
  ] };
}
var NativeDesignPlanAgentContext = class _NativeDesignPlanAgentContext extends NativeAgentContextRuntime {
  AgentType;
  Bindings;
  constructor(AgentType, execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, Bindings.RequirementsType, Bindings.StateType, Bindings.JsonDomHashContext, Bindings.InstructionSerializer);
    this.AgentType = AgentType;
    this.Bindings = Bindings;
  }
  ProjectModelMessages(messages) {
    return this.AgentType === NativeDesignPlanAgentTypes.AkAgent ? this.Bindings.Projection.Project(messages, this.Requirements) : messages;
  }
  BuildModelInstructions(snapshot) {
    let inherited = super.BuildModelInstructions(snapshot);
    inherited += "\n\nRequirement provenance: user-stated and answered requirements must reference at least one supplied fixed source ID. Planner recommendations must use status assumption and may use sourceRefs=[]; any source IDs supplied must exist. Use an array, not null. Assigned child requirements remain fixed. Child planners submit requirements: [] so Engine reuses their assigned records.";
    if (anyNativeListSequence(nativeListObject(this.Requirements.ContextScope).Frames, (frame2) => nativeListObject(frame2).Kind === NativeDesignPlanBaselineContextCore.FrameKind))
      inherited += "\n\nUse read_resource_baseline for the assigned immutable business baseline. Read the affected objects and dependencies before planning changes. Never infer missing details from truncated results or replace this baseline with live host queries.";
    if (this.Requirements.IsRevision)
      inherited += "\n\nPlan revision protocol: When instructions.previousPlan is present, read its complete nodes, structured requirements and resource contracts before applying instructions.changeRequest. Preserve all existing requirements and design decisions unless the user explicitly changes or removes them. Keep stable business keys for unchanged resources and workflows. Apply only changes relevant to your assigned node; the current assigned requirements and dependency contracts govern this revision. Previous requirements are historical context, not the current child submission contract. Return the complete revised design, including unchanged sections and required child declarations, not a diff or summary. Previous revision/node IDs are read-only references; write only the supplied current revision/node IDs. Check the entire design for omissions and unfinished sections before complete_design_plan.";
    const b = this.Bindings, p = b.Primitives;
    if (this.AgentType === NativeDesignPlanAgentTypes.App) {
      const path2 = "schemas/app/app-info/schema.json";
      const source2 = b.Query.SingleOrDefault(nativeListObject(snapshot).Resources, (resource) => nativeListObject(resource).RelativePath === path2) ?? (() => {
        throw new NativeChildRuntimeError("InvalidDataException", "Application planning resource is unavailable in the execution snapshot: " + path2);
      })();
      const changes = "Authoritative application settings update input (execution snapshot):\n" + p.Serialize({ section: "app-info", schema: b.AppSettingsSchema.ChangesSchema("app-info", source2.Content) }, p.AppSettingsInstructionType, nativeDesignPlanJsonPolicy);
      return inherited + "\n\n" + changes;
    }
    if (this.AgentType === NativeDesignPlanAgentTypes.Knowledge) {
      const defaults = "Authoritative knowledge icon fallback (execution snapshot):\n" + p.Serialize({ source: NativeAppKnowledgeDefaults.IconSource, fallbackIconUrl: b.KnowledgeDefaults.ReadIconUrl(snapshot) }, p.KnowledgeDefaultsInstructionType, "context");
      return inherited.length === 0 ? defaults : inherited + "\n\n" + defaults;
    }
    if (this.AgentType !== NativeDesignPlanAgentTypes.ScheduledWorkflow)
      return inherited;
    const requiredResource = (path2) => b.Query.SingleOrDefault(nativeListObject(snapshot).Resources, (resource) => nativeListObject(resource).RelativePath === path2) ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", `Scheduled planning resource '${path2}' is unavailable in the execution snapshot.`);
    })();
    const scheduleSchema = new NativeJsonElement(requiredResource("schemas/workflow/scheduled-settings/schema.json").Content);
    const timezones = new NativeJsonElement(requiredResource("timezone/timezone.json").Content);
    if (scheduleSchema.valueKind !== "Object" || timezones.valueKind !== "Array")
      throw new NativeChildRuntimeError("InvalidDataException", "Scheduled planning requires a schedule schema object and timezone array.");
    const resources = "Authoritative Scheduled Workflow planning resources (execution snapshot):\n" + p.Serialize({ scheduleSchema, timezones }, p.ScheduledResourcesInstructionType, nativeDesignPlanJsonPolicy);
    return inherited.length === 0 ? resources : inherited + "\n\n" + resources;
  }
  static ReadRequirements(input2, bindings) {
    return bindings.Primitives.Deserialize(input2 ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", "Plan Agent input is missing.");
    })(), bindings.RequirementsType, nativeDesignPlanJsonPolicy) ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", "Plan Agent input is missing.");
    })();
  }
  static CreateRegistration(agentType, bindings) {
    return NativeAgentContextRegistrationRuntime.Create(agentType, (execution, requirements2, state2) => new _NativeDesignPlanAgentContext(agentType, execution, requirements2, state2, bindings), NativeDesignPlanAgentState, {
      requirementsType: bindings.RequirementsType,
      stateType: bindings.StateType,
      getRuntimeTypeName: (value) => bindings.Primitives.GetRuntimeTypeName(value),
      stateContextIs: (context) => context instanceof _NativeDesignPlanAgentContext,
      rootRequirementsFactory: (task) => this.ReadRequirements(nativeListObject(task).TaskInput, bindings),
      childRequirementsFactory: (creation2) => {
        const requirements2 = this.ReadRequirements(nativeListObject(nativeListObject(creation2).Task).TaskInput, bindings);
        const scope2 = appendNativeContextFrames(this.ReadRequirements(nativeListObject(creation2.Task).TaskInput, bindings).ContextScope, creation2.AdditionalContextFrames);
        return new NativeDesignPlanAgentRequirements(requirements2.RevisionId, requirements2.NodeId, requirements2.Instructions, requirements2.IsRevision, scope2);
      },
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
};

// dist/runtime/native-service-portal-section-execution.js
var NativeServicePortalSectionExecution = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ApplyAsync(factory, section, parameter2, input2, schema, change, result, ct, prepare = null) {
    const b = this.Bindings, execution = b.ObjectExecution, support = execution.Bindings.ObjectSupport, p = b.Primitives;
    try {
      let agent2 = factory.AgentContext.GetRequired(b.ContextType);
      if (agent2.State.PortalConfiguration === null)
        return NativeToolExecutionResult.Reject("service_portal_not_initialized", "Initialize the Portal before configuring its sections.");
      if (agent2.State.ExecutionResult !== null)
        return NativeToolExecutionResult.Reject("service_portal_execution_completed", "Finish from the saved execution result; do not replay completed configuration.");
      const deferred = nativeListObject(agent2.State.DeferredSectionInputs).get(section);
      if (deferred !== void 0 && !support.Equal(deferred, input2, execution.Bindings.Primitives.Types.Element))
        return NativeToolExecutionResult.Reject("service_portal_section_input_changed", "Complete the original deferred section request before changing its input.");
      await execution.SaveReadyAsync(factory, ct);
      agent2 = factory.AgentContext.GetRequired(b.ContextType);
      const previous = nativeServicePortalAppliedInput(agent2.State, section, b.HashContext, b.Inputs);
      if (previous === null || !support.Equal(previous, input2, execution.Bindings.Primitives.Types.Element)) {
        const values = p.CreateDefaultElementDictionary();
        values.Set(parameter2, input2);
        const argumentsValue = p.SerializeDefaultElementDictionaryToElement(values);
        if (!compileNativeJsonSchemaRaw(schema).evaluateListText(argumentsValue.getRawText()).valid)
          return NativeToolExecutionResult.Reject("service_portal_configuration_invalid", "The section input does not match its tool input schema.");
        if (prepare !== null) {
          const prepared2 = await prepare(agent2.State.SavedConfiguration);
          await execution.SaveReadyAsync(factory, ct, { Projection: prepared2.Projection, Key: section, Input: input2 }, prepared2.Baseline);
        } else {
          const projected = nativeListObject(support.Json.SerializeToNode(agent2.State.PortalConfiguration, execution.Bindings.Primitives.Types.Portal, resolveNativeJsonSerializerPolicy("context"))).asObject();
          change(projected);
          const next = p.DeserializePortalNode(projected, execution.Bindings.Primitives.Types.Portal, resolveNativeJsonSerializerPolicy("context"));
          if (next === null)
            throw new NativeChildRuntimeError("InvalidDataException", "The Portal section projection is invalid.");
          await execution.SaveReadyAsync(factory, ct, { Projection: next, Key: section, Input: input2 });
        }
      }
      if (nativeListObject(factory.AgentContext.GetRequired(b.ContextType).State.DeferredSectionInputs).has(section)) {
        await factory.AgentContext.UpdateStateAsync(b.ContextType, (current) => new NativeServicePortalAgentState(current.Bindings, {
          ...current.State,
          DeferredSectionInputs: p.ToOrdinalElementDictionary(filterSequence(current.State.DeferredSectionInputs, (pair) => pair[0] !== section))
        }), ct);
      }
      return NativeToolExecutionResult.Ok(result(factory.AgentContext.GetRequired(b.ContextType).State.PortalConfiguration));
    } catch (error2) {
      if (error2 instanceof NativeServicePortalBasicConflictException || p.ExceptionIs(error2, "ServicePortalBasicConflictException"))
        throw error2;
      if (["ArgumentException", "InvalidOperationException", "InvalidDataException", "JsonException", "AIBuilderValidationException"].some((family) => nativeDesignerExceptionMatches(error2, family, p)) || error2 instanceof NativeChildRuntimeError && error2.exceptionType === "NotSupportedException" || p.ExceptionIs(error2, "NotSupportedException")) {
        return NativeToolExecutionResult.Reject("service_portal_configuration_invalid", error2 instanceof Error ? error2.message : p.ExceptionMessage(error2));
      }
      throw error2;
    }
  }
};

// dist/runtime/native-service-portal-sections.js
var NativeServicePortalSection = class {
  Bindings;
  Schema;
  constructor(Bindings, Schema) {
    this.Bindings = Bindings;
    this.Schema = Schema;
  }
  get Parameter() {
    return this.Schema.Parameter;
  }
  GetSchema(context) {
    return this.Schema.GetSchema(typeof context === "boolean" ? context : false);
  }
};
var NativeServicePortalGroupsSection = class extends NativeServicePortalSection {
  constructor(bindings, schema = new NativeServicePortalGroupsSectionSchema(bindings.Execution.Bindings.HashContext)) {
    super(bindings, schema);
  }
  GetSchema(context) {
    if (typeof context === "boolean")
      return this.Schema.GetSchema(context);
    const b = this.Bindings.Execution.Bindings, agent2 = context.AgentContext.GetRequired(b.ContextType);
    return this.Schema.GetSchema(agent2.Requirements.ExistingPortal !== null || nativeServicePortalAppliedInput(agent2.State, "groups", b.HashContext, b.Inputs) !== null);
  }
  ApplyAsync(context, groups, ct) {
    return this.Bindings.Execution.ApplyAsync(context, "groups", "groups", groups, this.GetSchema(context), (packageValue) => {
      this.Bindings.Groups.Apply(nativeListObject(packageValue.get("Portal")).asObject(), NativeJsonDomNode.parse(groups.getRawText(), void 0, {}, this.Bindings.Execution.Bindings.HashContext), context.IdGenerator);
    }, (saved) => ({ applied: true, portalId: nativeListObject(saved.Portal).ID, groups: nativeListObject(saved.Portal).Groups }), ct);
  }
};
var NativeServicePortalResourcesSection = class extends NativeServicePortalSection {
  constructor(bindings, schema = new NativeServicePortalResourcesSectionSchema(bindings.Execution.Bindings.HashContext)) {
    super(bindings, schema);
  }
  GetSchema(context) {
    if (typeof context === "boolean")
      return this.Schema.GetSchema(context);
    const b = this.Bindings.Execution.Bindings, agent2 = context.AgentContext.GetRequired(b.ContextType);
    return this.Schema.GetSchema(agent2.Requirements.ExistingPortal !== null || nativeServicePortalAppliedInput(agent2.State, "resources", b.HashContext, b.Inputs) !== null);
  }
  ApplyAsync(context, resource, ct) {
    const b = this.Bindings, schema = this.GetSchema(context);
    const change = (packageValue) => {
      const agent2 = context.AgentContext.GetRequired(b.Execution.Bindings.ContextType);
      b.Resources.Apply(nativeListObject(packageValue.get("Portal")).asObject(), NativeJsonDomNode.parse(resource.getRawText(), void 0, {}, b.Execution.Bindings.HashContext), context.RunContext, agent2.Requirements.ExistingPortal === null && nativeServicePortalAppliedInput(agent2.State, "resources", b.Execution.Bindings.HashContext, b.Execution.Bindings.Inputs) === null);
    };
    const prepare = b.ResourceUpdate.ShouldRefresh(context, resource) ? (baseline) => b.ResourceUpdate.PrepareAsync(context, baseline, resource, ct) : null;
    return b.Execution.ApplyAsync(context, "resources", "resource", resource, schema, change, (saved) => ({
      applied: true,
      portalId: nativeListObject(saved.Portal).ID,
      resources: Array.from(filterSequence(nativeListObject(saved.Portal).Resources, (item) => nativeListObject(item).Category === NativeServicePortalResourceConstants.PortalSource.Category && (item.Type === NativeServicePortalResourceConstants.PortalSource.Type || item.Type === NativeServicePortalResourceConstants.Menus.Type)))
    }), ct, prepare);
  }
};
var NativeServicePortalListFormsSection = class extends NativeServicePortalSection {
  constructor(bindings, schema = new NativeServicePortalListFormsSectionSchema(bindings.Execution.Bindings.HashContext)) {
    super(bindings, schema);
  }
  ApplyAsync(context, input2, ct) {
    return this.Bindings.Execution.ApplyAsync(context, "list-forms", this.Parameter, input2, this.GetSchema(context), (packageValue) => this.Bindings.ListAccess.ApplyForms(nativeListObject(packageValue.get("Portal")).asObject(), input2, getRequiredApplicationScopeFromToolContext(context).AppId), (saved) => ({ applied: true, portalId: nativeListObject(saved.Portal).ID }), ct);
  }
};
var NativeServicePortalPermissionsSection = class extends NativeServicePortalSection {
  constructor(bindings, schema = new NativeServicePortalPermissionsSectionSchema(bindings.Execution.Bindings.HashContext)) {
    super(bindings, schema);
  }
  ApplyAsync(context, input2, ct) {
    return this.Bindings.Execution.ApplyAsync(context, "permissions", this.Parameter, input2, this.GetSchema(context), (packageValue) => {
      const portal = nativeListObject(packageValue.get("Portal")).asObject(), generator = nativeListObject(context.IdGenerator);
      this.Bindings.ListAccess.ApplyPermissions(portal, input2, () => generator.NextId());
    }, (saved) => ({ applied: true, portalId: nativeListObject(saved.Portal).ID }), ct);
  }
};
var NativeServicePortalUserViewSection = class extends NativeServicePortalSection {
  constructor(bindings, schema = new NativeServicePortalUserViewSectionSchema(bindings.Execution.Bindings.HashContext)) {
    super(bindings, schema);
  }
  ApplyAsync(context, layoutView, ct) {
    return this.Bindings.Execution.ApplyAsync(context, "user-view", "layoutView", layoutView, this.GetSchema(context), (packageValue) => {
      const agent2 = context.AgentContext.GetRequired(this.Bindings.Execution.Bindings.ContextType);
      this.ApplyPatch(nativeListObject(packageValue.get("PortalUser")).asObject(), layoutView, agent2.Requirements.ApprovedSections, agent2.Requirements.ExistingPortal === null);
    }, (saved) => ({ applied: true, portalId: nativeListObject(saved.Portal).ID, layouts: nativeListObject(saved.PortalUser).Layouts }), ct);
  }
  ApplyPatch(users, layoutView, sections, creating) {
    applyNativeServicePortalUserViewPatch(users, layoutView, sections, creating, this.Bindings.User);
  }
};
function nativeServicePortalSectionFromSchema(schema, bindings) {
  if (schema instanceof NativeServicePortalGroupsSectionSchema)
    return new NativeServicePortalGroupsSection(bindings, schema);
  if (schema instanceof NativeServicePortalResourcesSectionSchema)
    return new NativeServicePortalResourcesSection(bindings, schema);
  if (schema instanceof NativeServicePortalListFormsSectionSchema)
    return new NativeServicePortalListFormsSection(bindings, schema);
  if (schema instanceof NativeServicePortalPermissionsSectionSchema)
    return new NativeServicePortalPermissionsSection(bindings, schema);
  if (schema instanceof NativeServicePortalUserViewSectionSchema)
    return new NativeServicePortalUserViewSection(bindings, schema);
  throw new TypeError("An original Portal section schema identity is required.");
}

// dist/runtime/native-design-plan-tools.js
var invalid35 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var oneOf = (value, values) => values.includes(value);
var NativeDesignPlanToolRuntime = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  RequiredAgentContext(context) {
    return nativeListObject(nativeListObject(context).AgentContext).GetRequired(this.Bindings.AgentContextType);
  }
  GetStore(context) {
    return this.Bindings.Baselines.GetStore(context);
  }
  SaveAsync(context, tree, ct) {
    return this.Bindings.Baselines.SaveTreeAsync(context, tree, ct);
  }
  async LoadAsync(context, ct) {
    const requirements2 = this.RequiredAgentContext(context).Requirements;
    let tree = await this.GetStore(context).GetAsync(nativeListObject(context.Task).TenantId, nativeListObject(requirements2).RevisionId, ct) ?? invalid35("The design revision is unavailable.");
    const node = nativeListObject(singleNativeListSequence(nativeListObject(tree).Nodes, (node2) => nativeListObject(node2).NodeId === requirements2.NodeId));
    if (nativeListObject(tree.Revision).Status !== NativeDesignPlanStatus.Draft || node.PlannerAgentType !== nativeListObject(context.Task).AgentType)
      invalid35("The plan is frozen or the node belongs to a different planner.");
    const sources = Array.from(nativeListEnumerable(nativeListObject(tree.Revision).Sources));
    for (const answer2 of nativeListEnumerable(nativeListObject(context.RuntimeState).GetAgentAnswers())) {
      if (nativeListObject(nativeListObject(answer2).Question).SourceRunId !== nativeListObject(context.Task).RunId)
        continue;
      const source2 = new NativeRequirementSource("agent-answer:" + this.Bindings.FormatCurrentCultureInt64(answer2.MessageId), "agent-answer", answer2.Input);
      const existing = this.Bindings.Query.SingleOrDefault(sources, (candidate3) => nativeListObject(candidate3).Id === source2.Id);
      if (existing !== null && (existing.Id !== source2.Id || existing.Kind !== source2.Kind || existing.Text !== source2.Text))
        invalid35("The confirmed answer source has conflicting content.");
      if (existing === null)
        sources.push(source2);
    }
    const fixedSources = node.PlannerAgentType === NativeDesignPlanAgentTypes.ServicePortal ? await this.Bindings.ImageAttachments.InspectSourcesAsync(sources, context.OriginalImages, ct) : sources;
    tree = new NativeDesignPlanTree({ ...nativeListObject(tree.Revision), Sources: fixedSources }, tree.Nodes);
    return tree;
  }
  Current(context, tree) {
    return nativeListObject(singleNativeListSequence(nativeListObject(tree).Nodes, (node) => nativeListObject(node).NodeId === nativeListObject(this.RequiredAgentContext(context).Requirements).NodeId));
  }
};
var nativeCompleteDesignPlanRequirementsDescription = "A design root (assigned node parentNodeId=null) supplies nonempty structured requirements with exact sourceRefs, including domain planners delegated by Chat. Only design child nodes supply []; Engine uses their assigned requirements and ignores submitted copies. Agent delegation does not make a design root a child node.";
var nativeCompleteDesignPlanCopilotDeploymentsDescription = "Optional, Copilot only: supply deployment instructions only when the user explicitly requests application deployment; otherwise omit or pass null, including on creation. Deployment requires a currently published source; skipPublish does not suppress deployment of an already published Copilot. Keep deployment separate from draft and CopilotInfo. Supply a non-empty array of unique destinations resolved by application queries with Perm=4 (Manage), including other applications. Category={AppID}_{Id}, where Id is the destination ListSetID. IsItemPerm=false means all users and omitted Read; true requires Read identities with ID, Name and Type 1=user, 2=organization, 3=user group. Show every target and its access in the plan. Null for AI Agents and other domains.";
var NativeCompleteDesignPlanHandler = class {
  Factory;
  Owner;
  constructor(Factory, Owner) {
    this.Factory = Factory;
    this.Owner = Owner;
  }
  async ExecuteAsync(requirements2, draft, copilotDeployments = null, ct) {
    if (requirements2 == null || draft == null)
      return NativeToolExecutionResult.Reject("tool_argument_invalid", "Retry with one JSON object containing both requirements and draft. Supply nonempty requirements for a design root and [] for an assigned child.", { retryable: true });
    const context = this.Factory, b = this.Owner.Bindings;
    if ((nativeListObject(draft).ServicePortalSections !== null || draft.ServicePortalDomain !== null || draft.ServicePortalType !== null || draft.ServicePortalStatus !== null) && nativeListObject(context.Task).AgentType !== NativeDesignPlanAgentTypes.ServicePortal)
      return NativeToolExecutionResult.Reject("service_portal_sections_invalid", "Portal sections belong only to the Service Portal planner.");
    if (nativeListObject(context.Task).AgentType === NativeDesignPlanAgentTypes.Connection) {
      const selection = nativeListObject(this.Owner.RequiredAgentContext(context).State).ConnectionSelection;
      if (selection === null)
        return NativeToolExecutionResult.Reject("connection_type_required", "The upstream plan must fix Connection Type before Config planning.");
      const type3 = draft.ConnectionConfiguration?.Type;
      if (type3 != null && type3 !== selection.Type)
        return NativeToolExecutionResult.Reject("connection_type_fixed", "Connection Type is fixed for this planning run.");
      try {
        const connection3 = draft.ConnectionConfiguration;
        if (connection3 !== null)
          draft = { ...draft, ConnectionConfiguration: b.ConnectionInputSchema.Normalize({ ...connection3, Type: selection.Type }) };
      } catch (error2) {
        if (error2 instanceof NativeChildRuntimeError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType) || b.ExceptionIs(error2, "ArgumentException"))
          return NativeToolExecutionResult.Reject("connection_configuration_invalid", b.ExceptionMessage(error2));
        throw error2;
      }
    }
    if (draft.SkipPublish && !NativeDesignPlanPublicationPolicy.Supports(nativeListObject(context.Task).AgentType))
      return NativeToolExecutionResult.Reject("skip_publish_not_supported", "This resource has no separate publication step; saving may take effect immediately.");
    if (copilotDeployments !== null && nativeListObject(context.Task).AgentType !== NativeDesignPlanAgentTypes.AkAgent)
      return NativeToolExecutionResult.Reject("invalid_copilot_deployment", "Only the Copilot planner accepts copilotDeployments.");
    if (draft.WorkflowPermissions !== null && nativeListObject(context.Task).AgentType !== NativeDesignPlanAgentTypes.ApprovalWorkflow)
      return NativeToolExecutionResult.Reject("workflow_permissions_invalid", "Only the approval Workflow planner accepts workflowPermissions.");
    if (draft.ComponentPermissions !== null && !oneOf(nativeListObject(context.Task).AgentType, [NativeDesignPlanAgentTypes.Dashboard, NativeDesignPlanAgentTypes.DataReport, NativeDesignPlanAgentTypes.FormReport]))
      return NativeToolExecutionResult.Reject("component_permissions_invalid", "Only Dashboard, Data Report and Form Report planners accept componentPermissions.");
    if (draft.DataListPermissions !== null && !oneOf(nativeListObject(context.Task).AgentType, [NativeDesignPlanAgentTypes.DataList, NativeDesignPlanAgentTypes.DocumentLibrary]))
      return NativeToolExecutionResult.Reject("datalist_permissions_invalid", "Only Data List and Document Library planners accept dataListPermissions.");
    if (draft.DataListDeletionTargets !== null && draft.DataListDeletionTargets.length > 0 && !oneOf(nativeListObject(context.Task).AgentType, [NativeDesignPlanAgentTypes.DataList, NativeDesignPlanAgentTypes.DocumentLibrary]))
      return NativeToolExecutionResult.Reject("datalist_deletion_invalid", "Assign Data List child deletions to their Data List domain planner.");
    if (draft.DataListAdditionalChanges !== null && draft.DataListAdditionalChanges.length > 0 && !(draft.DataListDeletionTargets !== null && draft.DataListDeletionTargets.length > 0))
      return NativeToolExecutionResult.Reject("datalist_deletion_invalid", "Additional deletion-plan edits require direct-child deletion targets.");
    if (draft.DataListFieldReplacements !== null && draft.DataListFieldReplacements.length > 0 && (!(draft.DataListDeletionTargets !== null && draft.DataListDeletionTargets.length > 0) || !(draft.DataListAdditionalChanges !== null && draft.DataListAdditionalChanges.length > 0)))
      return NativeToolExecutionResult.Reject("datalist_deletion_invalid", "Field replacements require explicit deletion targets and additional changes.");
    const tree = await this.Owner.LoadAsync(context, ct), node = this.Owner.Current(context, tree);
    draft = { ...draft, SkipPublish: draft.SkipPublish || nativeListObject(node.Contract).SkipPublish };
    if (nativeListObject(context.Task).AgentType === NativeDesignPlanAgentTypes.App)
      return await b.AppCompletion.CompleteAsync(context, tree, node, requirements2, draft, ct);
    if (oneOf(nativeListObject(context.Task).AgentType, [NativeDesignPlanAgentTypes.DataList, NativeDesignPlanAgentTypes.DocumentLibrary]))
      return await b.DataListCompletion.CompleteAsync(context, tree, node, requirements2, draft, ct);
    if (nativeListObject(context.Task).AgentType === NativeDesignPlanAgentTypes.FormReport)
      return await b.FormReportCompletion.CompleteAsync(context, tree, node, requirements2, draft, ct);
    if (nativeListObject(context.Task).AgentType === NativeDesignPlanAgentTypes.DataReport)
      return await b.DataReportCompletion.CompleteAsync(context, tree, node, requirements2, draft, ct);
    if (oneOf(nativeListObject(context.Task).AgentType, [NativeDesignPlanAgentTypes.Dashboard, NativeDesignPlanAgentTypes.DataListField, NativeDesignPlanAgentTypes.AkAgent, NativeDesignPlanAgentTypes.Knowledge, NativeDesignPlanAgentTypes.CustomService, NativeDesignPlanAgentTypes.Connection, NativeDesignPlanAgentTypes.ServicePortal]))
      return await b.SingleNode.CompleteAsync(context, tree, node, requirements2, draft, ct, copilotDeployments);
    if (oneOf(nativeListObject(context.Task).AgentType, [NativeDesignPlanAgentTypes.ApprovalWorkflow, NativeDesignPlanAgentTypes.ScheduledWorkflow, NativeDesignPlanAgentTypes.ListWorkflow]))
      return await b.WorkflowCompletion.CompleteAsync(context, tree, node, requirements2, draft, ct);
    return NativeToolExecutionResult.Reject("unsupported_planner", "This agent cannot complete a design plan.");
  }
};
var NativeDesignPlanTool = class extends NativeAIBuilderTool {
  Bindings;
  designPolicy;
  constructor(platform, Bindings) {
    super(platform);
    this.Bindings = Bindings;
    this.designPolicy = platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false));
  }
  get EventDisplayName() {
    return this.Name;
  }
  get AgentContextType() {
    return this.Bindings.DesignPlanContextType;
  }
  get Policy() {
    return this.designPolicy;
  }
  get StrictFunctionCalling() {
    return true;
  }
  get SerializerOptions() {
    return this.Bindings.DesignPlanSerializerOptions;
  }
  GetInputSchemaJson(context) {
    const function_ = this.Bindings.Factory.Create(this.CreateHandler(context), this.Name, this.Description, this.Bindings.DesignPlanSerializerOptions);
    return this.Bindings.Schema.GetInputSchemaJson(this.Bindings.GetFunctionJsonSchema(function_).getRawText(), context);
  }
  CreateEventDescription(_call) {
    return this.Name;
  }
};
var NativeCompleteDesignPlanTool = class _NativeCompleteDesignPlanTool extends NativeDesignPlanTool {
  static ToolName = "complete_design_plan";
  constructor(platform, bindings) {
    super(platform, bindings);
  }
  get Name() {
    return _NativeCompleteDesignPlanTool.ToolName;
  }
  get EventDisplayName() {
    return "Complete design plan";
  }
  get Description() {
    return "Submit the complete domain design and structured requirements in one JSON object containing requirements and draft, without trailing data. Engine validates it, generates declared Data List child plans, freezes the entire tree, returns PlanRef and ends this planner.";
  }
  CreateEventDescription(_call) {
    return this.Name;
  }
  CreateContinuationHandler(context) {
    const runtime = this.Bindings.Runtime, b = runtime.Bindings;
    const continuation2 = nativeListObject(context.Task).AgentType === NativeDesignPlanAgentTypes.App ? new NativeAppPlanCompletionContinuation(b.AppCompletion, context) : new b.DataListContinuation(context);
    return this.Bindings.MaterializeContinuation(continuation2);
  }
  CreateHandler(context) {
    return this.Bindings.CreateCompleteHandlerDelegate(new NativeCompleteDesignPlanHandler(context, this.Bindings.Runtime), { requirements: nativeCompleteDesignPlanRequirementsDescription, copilotDeployments: nativeCompleteDesignPlanCopilotDeploymentsDescription });
  }
};

// dist/runtime/native-service-portal-plan-execution.js
function invalid36(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeServicePortalPlanExecution = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ResolveAsync(factory, ct) {
    const execution = this.Bindings.Runtime.Execution, approved = await execution.Bindings.ObjectExecution.ValidatePlanAsync(factory, ct);
    const agent2 = factory.AgentContext.GetRequired(execution.Bindings.ContextType);
    if (approved === null)
      return agent2.Requirements.ApprovedSections;
    return (nativeListObject(approved.Node.Contract).ServicePortalSections ?? invalid36("The approved Portal plan has no structured section contract; replan before execution.")).ResolveReferences(approved.Tree, approved.Node, true);
  }
  async ApplyAsync(factory, sections, ct) {
    const b = this.Bindings, execution = b.Runtime.Execution, agent2 = factory.AgentContext.GetRequired(execution.Bindings.ContextType);
    if (agent2.State.ExecutionResult !== null)
      return;
    await b.UserChanges.ApplyFieldsAsync(factory, sections, ct);
    const deferred = agent2.State.DeferredSectionInputs;
    for (const [key2, schema, supplied] of NativeServicePortalSections.OrderedRequests(sections, b.Sections)) {
      const section = nativeServicePortalSectionFromSchema(schema, b.Runtime);
      let input2 = supplied !== null && supplied.valueKind !== "Null" ? supplied : null;
      const legacy = nativeListObject(deferred).get(key2);
      if (legacy !== void 0) {
        if (input2 !== null && !execution.Bindings.ObjectExecution.Bindings.ObjectSupport.Equal(input2, legacy, execution.Bindings.ObjectExecution.Bindings.Primitives.Types.Element))
          invalid36("The deferred Portal section differs from the approved contract; replan the operation.");
        input2 ??= legacy;
      }
      if (input2 !== null) {
        if (key2 === "user-view") {
          const id3 = sections?.UserViewId;
          if (id3 != null) {
            const configuration2 = factory.AgentContext.GetRequired(execution.Bindings.ContextType).State.PortalConfiguration;
            const layout = configuration2 === null ? null : b.Primitives.SingleOrDefaultLayout(nativeListObject(configuration2.PortalUser).Layouts);
            if (layout?.LayoutId !== id3)
              invalid36("The PortalUser view differs from the approved target.");
          }
        }
        const result = await section.ApplyAsync(factory, input2, ct);
        if (nativeListObject(result).Status !== NativeToolExecutionStatus.Completed)
          invalid36(result.Error?.Message ?? "The approved Portal section could not be saved.");
      }
      if (key2 === "groups") {
        const target2 = sections?.DefaultGroupId;
        if (target2 != null)
          await this.ApplyDefaultGroupAsync(factory, target2, ct);
      }
    }
  }
  async ApplyDefaultGroupAsync(factory, target2, ct) {
    const b = this.Bindings, execution = b.Runtime.Execution, p = b.Primitives;
    const result = await execution.ApplyAsync(factory, "default-group", "defaultGroupId", p.SerializeDefaultStringToElement(target2), '{"type":"object","required":["defaultGroupId"],"additionalProperties":false,"properties":{"defaultGroupId":{"type":"string"}}}', (packageValue) => {
      let id3 = target2;
      if (nativeListObject(target2).startsWith("ref:")) {
        const agent2 = factory.AgentContext.GetRequired(execution.Bindings.ContextType), original = agent2.Requirements.ExistingPortal ?? agent2.State.NativeCreation ?? invalid36("The original Portal group identities are unavailable.");
        const originalIds = new Set(Array.from(nativeListEnumerable(nativeListObject(original.Portal).Groups), (group) => nativeListObject(group).ID));
        const groups = p.DeserializeGroupsNode(nativeListObject(nativeListObject(packageValue.get("Portal")).get("Groups")), execution.Bindings.ObjectExecution.Bindings.Primitives.Types.GroupList, resolveNativeJsonSerializerPolicy("context"));
        const matches6 = Array.from(filterSequence(groups, (group) => !originalIds.has(nativeListObject(group).ID) && group.Name === target2.slice(4)));
        if (matches6.length !== 1)
          invalid36("The approved new default group has no unique saved identity.");
        id3 = p.FormatInt64Invariant(nativeListObject(matches6[0]).ID);
      }
      nativeListObject(packageValue.get("Portal")).set("DefaultGroupId", NativeJsonDomValue.create(id3, nativeJsonDomTypes.string));
    }, (saved) => ({ defaultGroupId: p.FormatInt64Invariant(nativeListObject(saved.Portal).DefaultGroupId) }), ct);
    if (nativeListObject(result).Status !== NativeToolExecutionStatus.Completed)
      invalid36(result.Error?.Message ?? "The default Portal group could not be saved.");
  }
};

// dist/runtime/native-service-portal-plan-completion.js
var NativeServicePortalPlanCompletion = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async PrepareAsync(context, tree, node, draft, ct) {
    const b = this.Bindings, p = b.Primitives;
    const baseline = await b.Execution.BaselineAsync(context, tree, node, b.Execution.Baselines.Bindings.DefinitionTypes.ServicePortal, ct);
    const creating = NativeAppExecutionPlan.Target(tree, node) === null;
    if (nativeListObject(draft).ServicePortalType !== null && draft.ServicePortalType !== 1 && draft.ServicePortalType !== 2)
      return { Draft: draft, Error: NativeToolExecutionResult.Reject("service_portal_type_invalid", "Portal Type must be 1 (Public) or 2 (Private).") };
    if (draft.ServicePortalStatus !== null && draft.ServicePortalStatus !== 0 && draft.ServicePortalStatus !== 1)
      return { Draft: draft, Error: NativeToolExecutionResult.Reject("service_portal_status_invalid", "Portal Status must be 0 (Disabled) or 1 (Enabled).") };
    if ((creating || draft.ServicePortalDomain !== null && draft.ServicePortalDomain !== (baseline === null ? null : nativeListObject(baseline.Portal).Domain)) && !NativeServicePortalDomain.IsValid(draft.ServicePortalDomain, p)) {
      return { Draft: draft, Error: NativeToolExecutionResult.Reject("service_portal_domain_invalid", NativeServicePortalDomain.Question(nativeListObject(nativeListObject(tree).Revision).Language), { domain: draft.ServicePortalDomain, rules: NativeServicePortalDomain.Rules, requiresUserInput: true }) };
    }
    let sections = draft.ServicePortalSections;
    if (sections === null)
      return { Draft: draft, Error: NativeToolExecutionResult.Reject("service_portal_sections_required", "Supply the approved structured Portal sections; use null properties for unchanged sections.") };
    const basic = sections.Basic ?? new NativeServicePortalBasicChanges();
    try {
      sections = sections.Normalize();
      sections = sections.WithRecord(() => ({ Basic: basic, RefreshResources: !creating && nativeListObject(sections).Resources !== null }));
      sections.Validate(!creating);
      sections = await b.UserChanges.PrepareAsync(context, sections, baseline, ct);
      const images = b.ImageAttachments.FromSources(nativeListObject(tree.Revision).Sources);
      b.ImagePolicy.Validate("IconUrl", basic.IconUrl, baseline === null ? null : nativeListObject(baseline.Portal).IconUrl, images);
      b.ImagePolicy.Validate("LogoUrl", basic.LogoUrl, baseline === null ? null : nativeListObject(baseline.Portal).LogoUrl, images);
      const appearance = sections.AppearanceSettings;
      if (appearance !== null) {
        const snapshot = context.ResourceSnapshot, patch = nativeListObject(NativeJsonDomNode.parse(appearance.getRawText(), void 0, {}, b.HashContext)).asObject();
        const settings = baseline === null ? null : nativeListObject(baseline.Portal).Settings;
        b.Settings.Validate(snapshot, patch, settings !== null && settings.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(settings.getRawText(), void 0, {}, b.HashContext)).asObject() : null);
      }
      sections.ValidateDefaultGroup(baseline);
      sections.ValidateGroupTargets(baseline);
      sections.ResolveReferences(tree, node, false);
    } catch (error2) {
      if (["InvalidDataException", "JsonException", "ArgumentException", "InvalidOperationException"].some((family) => nativeDesignerExceptionMatches(error2, family, p))) {
        return { Draft: draft, Error: NativeToolExecutionResult.Reject("service_portal_sections_invalid", error2 instanceof Error ? error2.message : p.ExceptionMessage(error2)) };
      }
      throw error2;
    }
    draft = p.WithRecord(draft, () => ({ ServicePortalSections: sections, ServicePortalType: draft.ServicePortalType ?? (creating ? 1 : null), ServicePortalStatus: draft.ServicePortalStatus ?? (creating ? 1 : null) }));
    const css = sections.CustomCss;
    if (css !== null && draft.Markdown !== null && !isBuilderWhitespace(draft.Markdown)) {
      const chinese = p.StartsWithOrdinalIgnoreCase(nativeListObject(nativeListObject(tree.Revision).Language), "zh"), heading2 = chinese ? "自定义 CSS" : "Custom CSS";
      let maximum2 = 0;
      for (const match of p.RegexMatches(css, "`+"))
        maximum2 = Math.max(maximum2, nativeListObject(match).Length);
      const fence = p.RepeatCharacter("`", Math.max(3, maximum2 + 1 | 0));
      const display = css.length === 0 ? chinese ? "清空自定义 CSS。" : "Clear custom CSS." : fence + "css\n" + css + "\n" + fence;
      draft = p.WithRecord(draft, () => ({ Markdown: p.TrimEnd(nativeListObject(draft.Markdown)) + "\n\n## " + heading2 + "\n\n" + display }));
    }
    const deletion = sections.UserFieldDeletion;
    if (deletion !== null && draft.Markdown !== null && !isBuilderWhitespace(draft.Markdown)) {
      const chinese = p.StartsWithOrdinalIgnoreCase(nativeListObject(nativeListObject(tree.Revision).Language), "zh"), heading2 = chinese ? "门户用户字段删除及引用清理" : "Portal user field deletion and reference cleanup";
      const impact = chinese ? "删除字段可能导致该字段的已有值丢失。" : "Deleting a field may remove its existing values.";
      const paths2 = Array.from(nativeListEnumerable(deletion.Changes), (change) => "- `" + (nativeListObject(change).Path ?? "") + "`").join("\n");
      draft = p.WithRecord(draft, () => ({ Markdown: p.TrimEnd(nativeListObject(draft.Markdown)) + "\n\n## " + heading2 + "\n\n" + impact + "\n\n" + paths2 }));
    }
    return { Draft: draft, Error: null };
  }
};

// dist/runtime/native-data-report-plan-completion.js
var NativeDataReportPlanCompletion = class {
  Core;
  FlowValidator;
  Bindings;
  constructor(Core, FlowValidator, Bindings) {
    this.Core = Core;
    this.FlowValidator = FlowValidator;
    this.Bindings = Bindings;
  }
  async CompleteAsync(context, tree, node, requirements2, draft, cancellationToken) {
    const b = this.Bindings;
    draft = normalizeCompleteNativeReportViewTitles(draft, b.WithRecord.bind(b));
    let error2 = this.Core.ValidateDraft(draft, NativeToolExecutionResult.Reject);
    if (error2 !== null)
      return error2;
    error2 = this.FlowValidator.Validate(draft.DataReportFlow, draft.ResourceRefs, draft.Markdown, NativeToolExecutionResult.Reject);
    if (error2 !== null)
      return error2;
    const fields = mapNativeListSequence(nativeListObject(singleNativeListSequence(nativeListObject(draft.DataReportFlow).Components, (component) => nativeListObject(component).Type === "output")).Fields, (field) => nativeListObject(field).Name);
    error2 = validateCompleteNativeReportViewDraft(draft, fields, b.ViewOperations, NativeToolExecutionResult.Reject, NativeAppExecutionPlan.Target(tree, node) !== null, (value) => b.ExceptionIs(value, "ArgumentException"));
    if (error2 !== null)
      return error2;
    error2 = await b.TitleAvailability.CheckAsync(context, "datareport", draft.DataReportName, NativeAppExecutionPlan.Target(tree, node)?.Id ?? null, cancellationToken);
    if (error2 !== null)
      return error2;
    return b.SingleNode.CompleteDomainAsync(context, tree, node, requirements2, draft, "datareport", () => null, this.Core.CreateContract.bind(this.Core), cancellationToken);
  }
};

// dist/runtime/native-form-report-plan-completion.js
var NativeFormReportPlanCompletion = class {
  Core;
  Bindings;
  constructor(Core, Bindings) {
    this.Core = Core;
    this.Bindings = Bindings;
  }
  async CompleteAsync(context, tree, node, requirements2, draft, cancellationToken) {
    const b = this.Bindings;
    draft = normalizeCompleteNativeReportViewTitles(draft, b.WithRecord.bind(b));
    const draftError = this.Core.ValidateDraft(draft, NativeToolExecutionResult.Reject);
    if (draftError !== null)
      return draftError;
    const viewError = validateCompleteNativeReportViewDraft(draft, draft.FormReportFieldKeys, b.ViewOperations, NativeToolExecutionResult.Reject, NativeAppExecutionPlan.Target(tree, node) !== null, (error2) => b.ExceptionIs(error2, "ArgumentException"));
    if (viewError !== null)
      return viewError;
    const titleError = await b.TitleAvailability.CheckAsync(context, "formreport", draft.FormReportName, NativeAppExecutionPlan.Target(tree, node)?.Id ?? null, cancellationToken);
    if (titleError !== null)
      return titleError;
    const fieldError = await this.ValidateFieldKeysAsync(context, tree, node, draft, cancellationToken);
    if (fieldError !== null)
      return fieldError;
    return b.SingleNode.CompleteDomainAsync(context, tree, node, requirements2, draft, "formreport", () => null, this.Core.CreateContract.bind(this.Core), cancellationToken);
  }
  async ValidateFieldKeysAsync(context, tree, node, draft, cancellationToken) {
    const core = this.Core, b = this.Bindings, key2 = core.WorkflowKey(draft), validKeys = core.Primitives.ToOrdinalStringSet(NativeFormReportPlanCompletionCore.SystemFieldKeys);
    const workflows = b.Workflows(context);
    let producer = null;
    for (const candidate3 of nativeListObject(tree).Nodes ?? []) {
      if (candidate3 === null || candidate3.NodeId === node.NodeId || candidate3.Kind !== "workflow-plan")
        continue;
      const contract4 = nativeListObject(candidate3.Contract);
      let candidateKey = contract4.WorkflowReportSource?.WorkflowKey ?? contract4.WorkflowKey;
      if (candidateKey === null && contract4.TargetRef?.Kind === "workflow" && workflows !== null)
        candidateKey = (await workflows.GetWorkflowAsync(contract4.TargetRef.Id, 2, cancellationToken))?.Key ?? null;
      if (candidateKey !== key2)
        continue;
      if (candidate3.PlannerAgentType !== NativeDesignPlanAgentTypes.ApprovalWorkflow)
        return NativeToolExecutionResult.Reject("formreport_approval_workflow_required", "Only an Approval Workflow can supply a Form Report.");
      if (contract4.SkipPublish)
        return NativeToolExecutionResult.Reject("formreport_workflow_publish_skipped", "The referenced Approval Workflow will not be published by this plan. Enable publication or choose a different report source.", { report: node.Key, workflow: candidate3.Key });
      if (!anyNativeListSequence(node.PlanningDependsOn, (id3) => id3 === candidate3.NodeId) || !anyNativeListSequence(node.ExecutionDependsOn, (id3) => id3 === candidate3.NodeId))
        return NativeToolExecutionResult.Reject("formreport_workflow_dependency_missing", "Declare the same-batch Workflow as a direct planning and execution dependency of the Form Report.", { report: node.Key, workflow: candidate3.Key });
      if (producer !== null)
        return NativeToolExecutionResult.Reject("formreport_planned_source_required", "The approved Workflow key has multiple producers.");
      producer = candidate3;
    }
    let imageKeys;
    if (producer !== null) {
      const source2 = nativeListObject(producer.Contract).WorkflowReportSource;
      if (source2 === null || source2.WorkflowKey !== key2)
        return NativeToolExecutionResult.Reject("formreport_planned_source_required", "Reference the exact Workflow key and final fields from a finalized dependency's workflowReportSource; do not substitute a live definition.");
      const fields = source2.Fields ?? [];
      if (fields.some((field) => field === null || field.Key === null || !core.IsWorkflowFieldKey(field.Key) || field.Key.includes(":") || /\s/.test(field.Key) || field.Name === null || field.Name.trim().length === 0 || field.Type === null || field.Type.trim().length === 0) || new Set(mapNativeListSequence(fields, (field) => nativeListObject(field).Key)).size !== fields.length)
        return NativeToolExecutionResult.Reject("formreport_planned_source_required", "The finalized Workflow report field contract is invalid.");
      for (const field of fields)
        validKeys.add(nativeListObject(field).Key);
      imageKeys = new Set(mapNativeListSequence(filterSequence(fields, (field) => nativeListObject(field).Type === "img" || field.Type === "text"), (field) => nativeListObject(field).Key));
    } else {
      let workflow = null;
      if (workflows !== null)
        try {
          workflow = await workflows.GetWorkflowMetadataAsync(key2, cancellationToken);
        } catch (error2) {
          if (!(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "NotSupportedException") && !b.ExceptionIs(error2, "NotSupportedException"))
            throw error2;
        }
      if (workflow === null)
        return NativeToolExecutionResult.Reject("formreport_workflow_definition_unavailable", "The authoritative Workflow definition is required to validate Form Report field keys before approval.");
      if (workflow.Key !== key2 || workflow.WorkflowType !== 2)
        return NativeToolExecutionResult.Reject("formreport_approval_workflow_required", "The referenced source must be an Approval Workflow.");
      if (!workflow.Published)
        return NativeToolExecutionResult.Reject("formreport_published_workflow_required", "Publish the external Approval Workflow before submitting the Form Report plan.");
      core.AddWorkflowFieldKeys(validKeys, workflow.Variables);
      imageKeys = core.GetImageCapableFieldKeys(workflow.Variables);
    }
    const invalidImageKeys = [...mapNativeListSequence(filterSequence(draft.FormReportViews ?? [], (view) => nativeListObject(view).ImageFieldKey !== null && !imageKeys.has(nativeListObject(view).ImageFieldKey)), (view) => nativeListObject(view).ImageFieldKey)];
    if (invalidImageKeys.length > 0)
      return NativeToolExecutionResult.Reject("formreport_view_image_type_invalid", "A News ImageField must reference an image-compatible Workflow variable in the approved report fields.", { invalidImageKeys });
    const invalid69 = [...filterSequence(mapNativeListSequence(draft.FormReportFieldKeys, (key3) => trimBuilderWhitespace(nativeListObject(key3))), (fieldKey) => !core.Primitives.Contains(validKeys, fieldKey))];
    return invalid69.length === 0 ? null : NativeToolExecutionResult.Reject("formreport_field_keys_invalid", "Form Report field keys must use exact fixed system keys or keys derived from the authoritative Workflow variables.", { invalid: invalid69, systemFieldKeys: NativeFormReportPlanCompletionCore.SystemFieldKeys });
  }
};

// dist/runtime/native-report-title-availability.js
var NativeReportTitleAvailability = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async CheckAsync(context, reportKind, title, excludedListId, cancellationToken) {
    const label3 = reportKind === "datareport" ? "Data Report" : reportKind === "formreport" ? "Form Report" : (() => {
      throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values. (Parameter 'reportKind')", null, "reportKind");
    })();
    const lists = this.Bindings.DataLists(context);
    if (lists === null)
      return NativeToolExecutionResult.Reject(`${reportKind}_title_check_unavailable`, `The host must provide the application-wide table title check before planning or executing a ${label3}.`);
    const normalized = trimBuilderWhitespace(nativeListObject(title));
    try {
      if (await lists.CheckDataListTitleAsync(normalized, excludedListId, cancellationToken))
        return NativeToolExecutionResult.Reject(`${reportKind}_title_already_exists`, `A table named '${normalized}' already exists in this application. Ask the user for a different report name; do not silently rename it.`, { title: normalized });
      return null;
    } catch (error2) {
      if ((error2 instanceof NativeChildRuntimeError && error2.exceptionType === "OperationCanceledException" || this.Bindings.ExceptionIs(error2, "OperationCanceledException")) && this.Bindings.IsCancellationRequested(cancellationToken))
        throw error2;
      nativeListObject(this.Bindings.Logger(context)).LogError(error2, "{ReportKind} title check failed. Title={Title} ExcludedListId={ExcludedListId}", reportKind, normalized, excludedListId);
      return NativeToolExecutionResult.Reject(`${reportKind}_title_check_failed`, "The application-wide table title check failed. Availability is unknown; do not continue planning or execution.", { retryable: true });
    }
  }
};

// dist/runtime/native-connection-plan-initialization.js
var invalid37 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeConnectionPlanInitialization = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async PrepareAsync(context, ct) {
    const b = this.Bindings;
    if (nativeListObject(b.Tools.RequiredAgentContext(context).State).ConnectionSelection !== null)
      return;
    const tree = await b.Tools.LoadAsync(context, ct), node = b.Tools.Current(context, tree);
    const baseline = await b.Business.BaselineAsync(context, tree, node, b.ConnectionType, ct);
    if (nativeListObject(node.Contract).DeleteConnection) {
      if (baseline === null || node.Contract.ConnectionType !== null)
        invalid37("Connection deletion requires an existing baseline and no creation Type.");
      await nativeListObject(context.AgentContext).UpdateStateAsync(b.Tools.Bindings.AgentContextType, (current) => new NativeDesignPlanAgentState({ ...nativeListObject(current.State), ConnectionSelection: new NativeConnectionPlanSelection(nativeListObject(baseline).Type, [], true) }), ct);
      return;
    }
    const declaredType = nativeListObject(node.Contract).ConnectionType;
    if (baseline !== null && declaredType !== null && baseline.Type !== declaredType)
      invalid37("The upstream Connection Type conflicts with the immutable baseline Type.");
    const type3 = baseline?.Type ?? declaredType ?? invalid37("Connection creation requires a fixed Type in the upstream plan before planning Config.");
    const schema = await b.ConfigSchema.LoadAsync(context, type3, ct);
    await nativeListObject(context.AgentContext).UpdateStateAsync(b.Tools.Bindings.AgentContextType, (current) => new NativeDesignPlanAgentState({ ...nativeListObject(current.State), ConnectionSelection: new NativeConnectionPlanSelection(type3, schema.Resources) }), ct);
  }
};

// dist/runtime/native-workflow-node-formula-artifact.js
function copy2(dictionary6) {
  nativeChildNotNull(dictionary6, "dictionary");
  return new Map(dictionary6);
}
function set3(dictionary6, key2, value) {
  nativeChildNotNull(key2, "key");
  dictionary6.set(key2, value);
}
async function applyNativeWorkflowNodeValidatedFormulaArtifact(accessor, bindings, alias, path2, runKey, artifact, child3, signal) {
  const current = getInitializedNativeWorkflowNodeContext(accessor, bindings.ContextType), key2 = alias + ":" + path2, targets = nativeListObject(current.State.PendingFormulaTargets);
  nativeChildNotNull(runKey, "key");
  if (!targets.has(runKey) || targets.get(runKey) !== key2)
    nativeExecutionStateError(`Formula Artifact '${runKey ?? ""}' is not delegated for target '${key2}'.`);
  const reference2 = nativeListObject(requireNativeWorkflowNodeReference(current.State, alias)), schemaPath = normalizeNativeWorkflowNodeExpressionSchemaPath(path2), graph = parseNativeWorkflowNodeGraph(current.State.Definition, current.Bindings.JsonDomHashContext), element7 = findNativeWorkflowNodeGraphElement(nativeListObject(graph.get("nodes")).asArray(), reference2.Id), properties3 = element7.get("properties")?.asObject();
  if (properties3 == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Workflow element '${alias}' has no properties object.`);
  let expression = NativeJsonDomNode.parse(nativeListObject(artifact).Expression.getRawText(), void 0, {}, current.Bindings.JsonDomHashContext)?.asArray();
  if (expression == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Formula Artifact '${runKey}' is not an expression array.`);
  let extracted = false;
  if (reference2.StencilId === "SequenceFlow" && schemaPath === "conditioninfo[].left.value")
    [expression, extracted] = extractNativeWorkflowSequenceFlowLeftOperand(properties3, path2, expression, bindings.FormulaPrimitives);
  const [owner, name] = resolveNativeWorkflowNodeFormulaOwner(properties3, path2, bindings.FormulaPrimitives);
  if (reference2.StencilId === "AI" && schemaPath === "file[].value") {
    if (resolveNativeWorkflowNodeFormulaExpectedType("AI", properties3, path2, bindings.FormulaPrimitives) !== "file")
      nativeExecutionStateError(`AI file formula target '${key2}' must use numeric type 2 and an expression array.`);
    if (expression.count === 0)
      nativeExecutionStateError(`AI file formula '${key2}' must not be empty.`);
  }
  owner.set(name, expression.deepClone());
  if (reference2.StencilId === "SequenceFlow" && (schemaPath === "conditioninfo[].left.value" || schemaPath === "conditioninfo[].right.value"))
    owner.set("type", NativeJsonDomValue.create(2, nativeJsonDomTypes.int32, void 0, current.Bindings.JsonDomHashContext));
  const pending = copy2(current.State.PendingFormulaArtifacts);
  pending.delete(runKey);
  const nextTargets = copy2(current.State.PendingFormulaTargets);
  nextTargets.delete(runKey);
  const applied = copy2(current.State.AppliedFormulaBindings);
  set3(applied, key2, runKey);
  const failures = copy2(current.State.FormulaDelegationFailures);
  failures.delete(key2);
  const requests = copy2(current.State.PendingFormulaCacheRequests), cache = copy2(current.State.FormulaCache);
  if (requests.has(runKey)) {
    const removed = requests.get(runKey);
    requests.delete(runKey);
    const request = nativeListObject(removed);
    const cacheKey = request.CacheKey, entry = { ArtifactRunId: runKey, ContentHash: artifact.ContentHash, ExpectedValueType: request.ExpectedValueType, Expression: bindings.SerializeDefaultNodeToElement(expression) };
    set3(cache, cacheKey, entry);
  }
  const definition = bindings.SerializeDefaultNodeToElement(graph);
  await accessor.UpdateStateAsync(bindings.ContextType, (context) => context.State.With({
    Definition: definition,
    PendingFormulaArtifacts: pending,
    PendingFormulaTargets: nextTargets,
    AppliedFormulaBindings: applied,
    FormulaDelegationFailures: failures,
    FormulaCache: cache,
    PendingFormulaCacheRequests: requests,
    AppliedChildArtifacts: child3 === null ? context.State.AppliedChildArtifacts : NativeWorkflowNodeFormulaArtifactApplicator.AddAppliedChildArtifact(context.State.AppliedChildArtifacts, child3)
  }), signal);
  return extracted;
}
var NativeWorkflowNodeFormulaArtifactApplicator = class _NativeWorkflowNodeFormulaArtifactApplicator extends NativeChildArtifactApplicatorBase {
  Bindings;
  constructor(Bindings) {
    super("WorkflowNodeAgent", "workflow-formula-expression", Bindings.ArtifactArrayType);
    this.Bindings = Bindings;
  }
  static AddAppliedChildArtifact(applied, artifact) {
    return this.AddApplied(applied, artifact);
  }
  async ApplyAsync(parent, artifact, expected, signal) {
    const expression = this.Parse(artifact);
    if (expression.count === 0)
      nativeExecutionStateError(`Formula Artifact '${artifact.RunId}' must contain a non-empty expression array.`);
    const runKey = String(artifact.RunId);
    if (isBuilderWhitespace(expected ?? ""))
      nativeExecutionStateError(`Formula Artifact '${artifact.RunId}' has no delegated workflow-node target.`);
    const target2 = trimBuilderWhitespace(expected);
    const context = parent.GetRequired(this.Bindings.ContextType);
    if (_NativeWorkflowNodeFormulaArtifactApplicator.IsAlreadyApplied(context.State.AppliedChildArtifacts, artifact))
      return [target2, false];
    const separator = target2.indexOf(":");
    if (separator <= 0 || separator === target2.length - 1)
      nativeExecutionStateError(`Formula Artifact '${artifact.RunId}' target '${target2}' must use 'alias:path'.`);
    await applyNativeWorkflowNodeValidatedFormulaArtifact(parent, this.Bindings, target2.slice(0, separator), target2.slice(separator + 1), runKey, { ContentHash: artifact.ContentHash, Expression: this.Bindings.SerializeDefaultNodeToElement(expression) }, artifact, signal);
    return [target2, true];
  }
};

// dist/runtime/native-workflow-node-formula-tools.js
var string15 = { kind: "string" };
var continuationType5 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowNodesDelegateFormulaTool+FormulaContinuationState",
  constructorParameters: true,
  members: ["Alias", "Path", "TargetKey", "ExpectedArtifactType", "ChildRunId", "ExpectedValueType", "CacheKey"].map((name) => ({ name, type: string15 }))
};
function copy3(dictionary6) {
  nativeChildNotNull(dictionary6, "dictionary");
  return new Map(dictionary6);
}
function set4(dictionary6, key2, value) {
  nativeChildNotNull(key2, "key");
  dictionary6.set(key2, value);
}
function remove2(dictionary6, key2) {
  nativeChildNotNull(key2, "key");
  dictionary6.delete(key2);
}
function argument10(error2, services) {
  return error2 instanceof NativeChildRuntimeError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType) || services.ExceptionIs(error2, "ArgumentException");
}
function allowed(contract4, path2) {
  return anyNativeListSequence(nativeListObject(nativeListObject(contract4).Properties).values(), (property) => anyNativeListSequence(nativeListEnumerable(nativeListObject(property).FormulaPaths), (value) => value === path2));
}
var scalar3 = (value, services) => NativeJsonDomValue.create(value, typeof value === "string" ? nativeJsonDomTypes.string : nativeJsonDomTypes.int32, void 0, services.ContractPrimitives.HashContext);
async function delegateNativeWorkflowNodeFormula(services, alias, path2, formulaIntent = null, task = null, direct2 = null, cacheKey = null, title = null, outcome = null, signal) {
  const current = getInitializedNativeWorkflowNodeContext(services.AgentContext, services.ContextType);
  alias = trimBuilderWhitespace(nativeListObject(alias));
  path2 = trimBuilderWhitespace(nativeListObject(path2));
  task = isBuilderWhitespace(task ?? "") ? null : trimBuilderWhitespace(task);
  const hasIntent = formulaIntent?.valueKind === "Object";
  let hasDirect = direct2?.valueKind === "Object";
  cacheKey = isBuilderWhitespace(cacheKey ?? "") ? null : trimBuilderWhitespace(cacheKey);
  outcome = isBuilderWhitespace(outcome ?? "") ? null : trimBuilderWhitespace(outcome);
  const modes2 = (hasIntent ? 1 : 0) + (task !== null ? 1 : 0) + (hasDirect ? 1 : 0);
  if (alias.length === 0 || path2.length === 0 || modes2 !== 1)
    return NativeToolExecutionResult.Reject("invalid_formula_delegation_input", "alias and path must be non-empty, and exactly one of formulaIntent, task, or formulaDirectSource must be supplied.");
  if (hasIntent) {
    const source2 = formulaIntent.tryGetProperty("source"), hasSource = source2?.valueKind === "Object", expression = formulaIntent.tryGetProperty("expression"), hasExpression = expression?.valueKind === "String" && !isBuilderWhitespace(expression.getString() ?? "");
    if (hasSource === hasExpression)
      return NativeToolExecutionResult.Reject("invalid_formula_intent", "formulaIntent must contain exactly one of source or expression.");
    if (hasSource) {
      direct2 = source2.clone();
      hasDirect = true;
    } else
      task = trimBuilderWhitespace(expression.getString());
  }
  if (hasDirect && (cacheKey !== null || outcome !== null))
    return NativeToolExecutionResult.Reject("invalid_direct_formula_input", "formulaDirectSource cannot be combined with cacheKey or taskOutcomeConstant.");
  if (task !== null) {
    const invalid69 = validateNativeWorkflowNodeDelegationText(task, title, services);
    if (invalid69 !== null)
      return invalid69;
  }
  let reference2;
  try {
    reference2 = requireNativeWorkflowNodeReference(current.State, alias);
  } catch (error2) {
    if (!argument10(error2, services))
      throw error2;
    return NativeToolExecutionResult.Reject("formula_target_not_found", error2.message, { alias, path: path2 });
  }
  const contract4 = await loadNativeWorkflowNodeBuildContract(services.ResourceCatalog, nativeListObject(reference2).StencilId, services.ContractPrimitives, signal), schemaPath = normalizeNativeWorkflowNodeExpressionSchemaPath(path2);
  if (!allowed(contract4, schemaPath))
    return NativeToolExecutionResult.Reject("formula_path_not_allowed", `Path '${path2}' is not an isFormula path for workflow node '${reference2.StencilId ?? ""}'.`, { alias, path: path2, nodeType: reference2.StencilId });
  const graph = parseNativeWorkflowNodeGraph(current.State.Definition, current.Bindings.JsonDomHashContext), element7 = findNativeWorkflowNodeGraphElement(nativeListObject(graph.get("nodes")).asArray(), reference2.Id), properties3 = element7.get("properties")?.asObject();
  if (properties3 == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Workflow element '${alias}' has no properties object.`);
  if (reference2.StencilId === "Loop" && schemaPath === "loopValue.value" && properties3.get("loopType")?.getValue(nativeJsonDomTypes.string) === "list")
    return NativeToolExecutionResult.Reject("formula_path_not_allowed_for_loop_type", "Loop.loopValue.value is a direct Workflow list-variable ID when loopType is 'list'; Formula delegation is supported only for loopType 'values' or 'number'.", { alias, path: path2, nodeType: reference2.StencilId, loopType: "list" });
  const expected = resolveNativeWorkflowNodeFormulaExpectedType(reference2.StencilId, properties3, path2, services.FormulaPrimitives);
  if (expected === null)
    return NativeToolExecutionResult.Reject("formula_value_type_unresolved", `The expected formula value type cannot be derived from '${alias}:${path2}'.`, { alias, path: path2, nodeType: reference2.StencilId });
  if (outcome !== null)
    return applyTaskOutcome(services, current, reference2, graph, properties3, alias, path2, schemaPath, expected, outcome, signal);
  if (hasDirect) {
    let resolution;
    try {
      resolution = await createNativeFormulaDirectResolver(services).ResolveAsync(direct2, signal);
    } catch (error2) {
      if (!(error2 instanceof NativeDirectFormulaBuildError))
        throw error2;
      return NativeToolExecutionResult.Reject(error2.Code, error2.message, { alias, path: path2 });
    }
    return applyDirectFormula(services, alias, path2, reference2, expected, resolution, signal);
  }
  let existing;
  try {
    const [owner, name] = resolveNativeWorkflowNodeFormulaOwner(properties3, path2, services.FormulaPrimitives), value = owner.get(name);
    existing = value instanceof NativeJsonDomArray && value.count > 0 ? services.SerializeDefaultNodeToElement(value) : null;
    if (existing === null) {
      const type3 = owner.get("type");
      if (type3 instanceof NativeJsonDomValue) {
        const read3 = type3.tryGetValue(nativeJsonDomTypes.int32);
        if (read3.success && read3.value === 2 && !(value instanceof NativeJsonDomArray))
          return NativeToolExecutionResult.Reject("formula_existing_value_invalid", `Existing formula at '${alias}:${path2}' must be an expression array when its owner type is 2.`, { alias, path: path2, nodeType: reference2.StencilId });
      }
    }
  } catch (error2) {
    if (!argument10(error2, services))
      throw error2;
    return NativeToolExecutionResult.Reject("formula_target_path_invalid", error2.message, { alias, path: path2, nodeType: reference2.StencilId });
  }
  if (existing === null && cacheKey !== null && nativeListObject(current.State.FormulaCache).has(cacheKey)) {
    const cached = nativeListObject(current.State.FormulaCache.get(cacheKey));
    if (cached.ExpectedValueType !== expected)
      return NativeToolExecutionResult.Reject("formula_cache_type_mismatch", `Formula cache key '${cacheKey}' was created for value type '${cached.ExpectedValueType ?? ""}', not '${expected}'.`, { alias, path: path2, cacheKey, expectedValueType: expected, cachedValueType: cached.ExpectedValueType });
    const target3 = alias + ":" + path2;
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => {
      const targets = copy3(context.State.PendingFormulaTargets);
      set4(targets, cached.ArtifactRunId, target3);
      return context.State.With({ PendingFormulaTargets: targets });
    }, signal);
    await applyNativeWorkflowNodeValidatedFormulaArtifact(services.AgentContext, services, alias, path2, cached.ArtifactRunId, { ContentHash: cached.ContentHash, Expression: cached.Expression }, null, signal);
    return new NativeToolExecutionResult({ delegated: false, cacheHit: true, cacheKey, formulaArtifactRunId: cached.ArtifactRunId, alias, path: path2, expectedValueType: expected, applied: true });
  }
  const request = expected === "file" ? `${task ?? ""} Expected value type: file. Return the complete file collection required by the request.` : task, child3 = services.ChildFactory.AgentRegistry.GetRequired("WorkflowFormulaAgent"), target2 = alias + ":" + path2, delegation = services.AgentContext.GetRequired(services.ContextType);
  const frames3 = [NativeWorkflowNodeAgentContext.CreateReferencesFrame(delegation.State, delegation.Bindings)];
  if (isNativeWorkflowApprovalLogRowFormula(reference2.StencilId, properties3, path2, services.FormulaPrimitives))
    frames3.push(createNativeContextFrame("workflow.formula.invocation", target2, { value: { NodeType: reference2.StencilId, Path: path2, FormulaSurface: "approval-log-row" }, type: services.InvocationFrameJsonType }));
  const sequence2 = await createNativeChildAgentSequence(services.ChildFactory, [nativeChildAgentRequest({
    AgentType: "WorkflowFormulaAgent",
    UserMessage: request,
    DisplayTitle: isBuilderWhitespace(title ?? "") ? child3.Name : trimBuilderWhitespace(title),
    TargetObjectKey: target2,
    InitialDefinition: existing,
    AdditionalContextFrames: frames3
  })], signal);
  const ids = sequence2.ChildRunIds;
  if (ids.length !== 1)
    throw new NativeChildRuntimeError("InvalidOperationException", ids.length === 0 ? "Sequence contains no elements" : "Sequence contains more than one element");
  const childKey = String(ids[0]);
  await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => {
    const targets = copy3(context.State.PendingFormulaTargets);
    set4(targets, childKey, target2);
    const requests = copy3(context.State.PendingFormulaCacheRequests), failures = copy3(context.State.FormulaDelegationFailures);
    failures.delete(target2);
    if (existing === null && cacheKey !== null)
      set4(requests, childKey, { CacheKey: cacheKey, ExpectedValueType: expected });
    return context.State.With({ PendingFormulaTargets: targets, PendingFormulaCacheRequests: requests, FormulaDelegationFailures: failures });
  }, signal);
  const state2 = { Alias: alias, Path: path2, TargetKey: target2, ExpectedArtifactType: child3.OutputArtifactType, ChildRunId: childKey, ExpectedValueType: expected, CacheKey: cacheKey };
  return NativeToolExecutionResult.WaitForChildAgents(sequence2, { value: state2, type: continuationType5 }, services.ResultSerializer);
}
async function applyDirectFormula(services, alias, path2, original, expected, resolution, signal) {
  const latest = getInitializedNativeWorkflowNodeContext(services.AgentContext, services.ContextType);
  let reference2;
  try {
    reference2 = requireNativeWorkflowNodeReference(latest.State, alias);
  } catch (error2) {
    if (!argument10(error2, services))
      throw error2;
    return NativeToolExecutionResult.Reject("formula_target_not_found", error2.message, { alias, path: path2 });
  }
  if (nativeListObject(reference2).Id !== original.Id)
    return NativeToolExecutionResult.Reject("formula_target_changed", `Formula target alias '${alias}' changed while its direct source was being resolved.`, { alias, path: path2 });
  const graph = parseNativeWorkflowNodeGraph(latest.State.Definition, latest.Bindings.JsonDomHashContext), element7 = findNativeWorkflowNodeGraphElement(nativeListObject(graph.get("nodes")).asArray(), reference2.Id), properties3 = element7.get("properties")?.asObject();
  if (properties3 == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Workflow element '${alias}' has no properties object.`);
  try {
    const [owner, name] = resolveNativeWorkflowNodeFormulaOwner(properties3, path2, services.FormulaPrimitives);
    owner.set(name, nativeListObject(NativeJsonDomNode.parse(resolution.Expression.getRawText(), void 0, {}, latest.Bindings.JsonDomHashContext)).asArray());
    const type3 = owner.get("type");
    if (type3 instanceof NativeJsonDomValue && type3.tryGetValue(nativeJsonDomTypes.int32).success)
      owner.set("type", scalar3(2, services));
  } catch (error2) {
    if (!argument10(error2, services))
      throw error2;
    return NativeToolExecutionResult.Reject("formula_target_path_invalid", error2.message, { alias, path: path2, nodeType: reference2.StencilId });
  }
  const bindings = copy3(latest.State.AppliedFormulaBindings);
  set4(bindings, alias + ":" + path2, "deterministic:direct-source");
  const failures = copy3(latest.State.FormulaDelegationFailures);
  failures.delete(alias + ":" + path2);
  const definition = services.SerializeDefaultNodeToElement(graph);
  await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.With({ Definition: definition, AppliedFormulaBindings: bindings, FormulaDelegationFailures: failures }), signal);
  return new NativeToolExecutionResult({ delegated: false, deterministic: true, direct: true, applied: true, alias, path: path2, expectedValueType: expected, Scope: resolution.Scope, ContextKind: resolution.ContextKind });
}
async function applyTaskOutcome(services, current, reference2, graph, properties3, alias, path2, schemaPath, expected, outcome, signal) {
  if (reference2.StencilId !== "SequenceFlow" || schemaPath !== "conditioninfo[].right.value" || expected !== "text")
    return NativeToolExecutionResult.Reject("task_outcome_constant_target_invalid", "taskOutcomeConstant is valid only for the right formula operand of a SequenceFlow string condition.", { alias, path: path2, nodeType: reference2.StencilId, expectedValueType: expected });
  let owner, name;
  try {
    [owner, name] = resolveNativeWorkflowNodeFormulaOwner(properties3, path2, services.FormulaPrimitives);
  } catch (error2) {
    if (!argument10(error2, services))
      throw error2;
    return NativeToolExecutionResult.Reject("formula_target_path_invalid", error2.message, { alias, path: path2, nodeType: reference2.StencilId });
  }
  owner.set(name, new NativeJsonDomArray([new NativeJsonDomObject([["id", scalar3(outcome, services)], ["exprType", scalar3("simple", services)], ["valueType", scalar3("string", services)], ["type", scalar3("expr", services)], ["name", scalar3("Task outcome:" + outcome, services)]], void 0, services.ContractPrimitives.HashContext)], void 0, services.ContractPrimitives.HashContext));
  owner.set("type", scalar3(2, services));
  const bindings = copy3(current.State.AppliedFormulaBindings);
  set4(bindings, alias + ":" + path2, "deterministic:task-outcome:" + outcome);
  const failures = copy3(current.State.FormulaDelegationFailures);
  failures.delete(alias + ":" + path2);
  const definition = services.SerializeDefaultNodeToElement(graph);
  await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.With({ Definition: definition, AppliedFormulaBindings: bindings, FormulaDelegationFailures: failures }), signal);
  return new NativeToolExecutionResult({ delegated: false, deterministic: true, applied: true, alias, path: path2, taskOutcomeConstant: outcome, expectedValueType: expected });
}
async function completeWithWarning2(services, state2, code, message2, signal) {
  await services.AgentContext.UpdateStateAsync(services.ContextType, (current) => {
    const targets = copy3(current.State.PendingFormulaTargets), requests = copy3(current.State.PendingFormulaCacheRequests), failures = copy3(current.State.FormulaDelegationFailures);
    set4(failures, state2.TargetKey, { Code: code, Message: message2, ChildRunId: state2.ChildRunId });
    remove2(targets, state2.ChildRunId);
    remove2(requests, state2.ChildRunId);
    return current.State.With({ PendingFormulaTargets: targets, PendingFormulaCacheRequests: requests, FormulaDelegationFailures: failures });
  }, signal);
  return new NativeToolExecutionResult({ delegated: true, applied: false, alias: state2.Alias, path: state2.Path, formulaArtifactRunId: state2.ChildRunId, warning: { code, message: message2 } });
}
async function resumeNativeWorkflowNodeFormula(services, resume, signal) {
  const state2 = deserializeNativeJson(resume.ContinuationState.getRawText(), continuationType5, "default");
  if (state2 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow formula delegation continuation state is invalid.");
  const children = nativeListObject(resume.ChildResults);
  if (children.length !== 1)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow formula delegation must receive exactly one child result.");
  const child3 = nativeListObject(children[0]);
  if (!child3.IsSuccessful || child3.Artifact === null)
    return completeWithWarning2(services, state2, child3.ErrorCode ?? "workflow_formula_agent_failed", child3.ErrorMessage ?? "WorkflowFormulaAgent did not produce a completed formula.", signal);
  if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
    return completeWithWarning2(services, state2, "unexpected_workflow_formula_artifact", `WorkflowFormulaAgent returned Artifact type '${child3.Artifact.ArtifactType}', expected '${state2.ExpectedArtifactType ?? ""}'.`, signal);
  const [targetKey2, stateChanged] = await new NativeWorkflowNodeFormulaArtifactApplicator(services).ApplyAsync(services.AgentContext, child3.Artifact, state2.TargetKey, signal);
  return new NativeToolExecutionResult({ delegated: true, applied: true, alias: state2.Alias, path: state2.Path, formulaArtifactRunId: state2.ChildRunId, expectedValueType: state2.ExpectedValueType, cacheKey: state2.CacheKey, targetKey: targetKey2, stateChanged });
}
async function applyNativeWorkflowNodeLegacyFormula(services, alias, path2, artifactRunId, signal) {
  const current = getInitializedNativeWorkflowNodeContext(services.AgentContext, services.ContextType);
  alias = trimBuilderWhitespace(nativeListObject(alias));
  path2 = trimBuilderWhitespace(nativeListObject(path2));
  const runId2 = services.Numbers.TryParseInt64(artifactRunId);
  if (runId2 === null || runId2 <= 0n)
    nativeChildArgument("formulaArtifactRunId must be a positive integer.", "formulaArtifactRunId");
  const key2 = String(runId2), artifacts = nativeListObject(current.State.PendingFormulaArtifacts);
  if (!artifacts.has(key2))
    nativeChildArgument(`Validated Formula Artifact '${key2}' is not pending for this WorkflowNodeAgent.`, "formulaArtifactRunId");
  const artifact = artifacts.get(key2), target2 = alias + ":" + path2, targets = nativeListObject(current.State.PendingFormulaTargets), expected = targets.get(key2) ?? null;
  if (targets.has(key2) && expected !== target2)
    nativeChildArgument(`Formula Artifact '${key2}' is not delegated for target '${target2}'.`, "formulaArtifactRunId");
  const reference2 = nativeListObject(requireNativeWorkflowNodeReference(current.State, alias)), contract4 = await loadNativeWorkflowNodeBuildContract(services.ResourceCatalog, reference2.StencilId, services.ContractPrimitives, signal), normalized = normalizeNativeWorkflowNodeExpressionSchemaPath(path2);
  if (!allowed(contract4, normalized))
    nativeChildArgument(`Path '${path2}' is not an isFormula path for workflow node '${reference2.StencilId ?? ""}'.`, "path");
  if (expected === null) {
    const repaired = copy3(current.State.PendingFormulaTargets);
    set4(repaired, key2, target2);
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.With({ PendingFormulaTargets: repaired }), signal);
  }
  const extractedOperand = await applyNativeWorkflowNodeValidatedFormulaArtifact(services.AgentContext, services, alias, path2, key2, artifact, null, signal);
  return new NativeToolExecutionResult({ applied: true, alias, path: path2, formulaArtifactRunId: key2, extractedOperand, version: services.AgentContext.Current.Version });
}
var delegateParameters2 = [
  ...["alias", "path"].map((Name) => ({ Name, ClrType: "System.String", Description: null, Optional: false })),
  ...["formulaIntent", "task", "formulaDirectSource", "cacheKey", "title", "taskOutcomeConstant"].map((Name) => ({ Name, ClrType: Name === "formulaIntent" || Name === "formulaDirectSource" ? "System.Nullable<System.Text.Json.JsonElement>" : "System.String", Description: null, Optional: true, DefaultValue: null })),
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var applyParameters2 = [...["alias", "path", "formulaArtifactRunId"].map((Name) => ({ Name, ClrType: "System.String", Description: null, Optional: false })), { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }];
var NativeWorkflowNodesDelegateFormulaTool = class _NativeWorkflowNodesDelegateFormulaTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_delegate_formula";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesDelegateFormulaTool.ToolName;
  }
  get EventDisplayName() {
    return "Delegate Workflow Node Formula";
  }
  get Description() {
    return "Build one formula for an existing workflow-node isFormula path. Prefer formulaIntent: provide source for one exact Context-confirmed source or literal, or expression for a calculated, transformed, property, function, operator, or multi-token requirement. The tool validates the intent and internally decides whether to resolve it directly or start FormulaAgent. Legacy task and formulaDirectSource inputs remain supported. For SetVariableTask with formtype current, a request-Form control whose ID exists in the Workflow basic-variable registry is a Workflow-variable reference, including when assigning a transformed value back to that same variable; identify it by exact variable ID, name, and value type, never as a submission Form field. For a SequenceFlow string condition whose right operand is a platform Task Outcome constant, set taskOutcomeConstant to Approved, Rejected, or Completed; the tool applies it deterministically without starting FormulaAgent. QueryData filters[n].right, ContentList wheres[n].right, and ContentList listdatas[n].Data are supported polymorphic formula values whose result type is inferred from the requirement and referenced Workflow variable; a text variable such as purchaseBatchNo needs no additional List-field query configuration. Set the same cacheKey for creation targets that require exactly the same operand expression; exclude the surrounding comparison operator and sibling operand from that identity. Do not set cacheKey when modifying an existing formula. Use exact Workflow variable names from Context Frames (include the ID when ambiguous). For Metadata, Task, Position, Collection Item, Sublist, or other references not confirmed by Context, include the real ID, name, value type, and property; a Sublist also requires its list-variable ID as ctx. Never guess reference metadata. This delegation may be queued after add/connect in the same model response only when alias and concrete indexed path are already determined; its child-Agent continuation completes before later queued calls execute.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["alias","path"],"properties":{"alias":{"type":"string","minLength":1},"path":{"type":"string","minLength":1},"formulaIntent":{"type":"object","additionalProperties":false,"description":"Unified formula binding intent. The tool selects direct resolution or FormulaAgent internally.","properties":{"source":{"type":"object","additionalProperties":false,"required":["kind"],"description":"One complete Context-confirmed source token or literal.","properties":{"kind":{"type":"string","enum":["string","number","boolean","empty","workflowVariable","workflowListVariable","temporaryVariable","filterVariable","listField"]},"value":{"description":"Literal value. Required only for string, number, or boolean."},"id":{"type":"string","minLength":1,"description":"Exact Context ID. Required for Workflow, temporary, or filter variables."},"fieldId":{"type":"string","minLength":1,"description":"Exact FieldName or InternalName from DataList Context. Required for listField."}}},"expression":{"type":"string","minLength":1,"description":"Complete calculated or transformed operand requirement."}},"oneOf":[{"required":["source"],"not":{"required":["expression"]}},{"required":["expression"],"not":{"required":["source"]}}]},"task":{"type":"string","minLength":1,"description":"Legacy complete natural-language operand requirement for FormulaAgent."},"formulaDirectSource":{"type":"object","additionalProperties":false,"required":["kind"],"description":"Legacy structured direct Formula source.","properties":{"kind":{"type":"string","enum":["string","number","boolean","empty","workflowVariable","workflowListVariable","temporaryVariable","filterVariable","listField"]},"value":{"description":"Literal value. Required only for string, number, or boolean."},"id":{"type":"string","minLength":1,"description":"Exact Context ID. Required for Workflow, temporary, or filter variables."},"fieldId":{"type":"string","minLength":1,"description":"Exact FieldName or InternalName from DataList Context. Required for listField."}}},"cacheKey":{"type":"string","pattern":"^[a-z0-9][a-z0-9._:-]{0,199}$"},"title":{"type":"string","minLength":1,"maxLength":200},"taskOutcomeConstant":{"type":"string","enum":["Approved","Rejected","Completed"],"description":"Apply this platform Task Outcome constant deterministically to a SequenceFlow string condition right operand without starting FormulaAgent."}},"oneOf":[{"required":["formulaIntent"],"not":{"anyOf":[{"required":["task"]},{"required":["formulaDirectSource"]}]}},{"required":["task"],"not":{"anyOf":[{"required":["formulaIntent"]},{"required":["formulaDirectSource"]}]}},{"required":["formulaDirectSource"],"not":{"anyOf":[{"required":["formulaIntent"]},{"required":["task"]},{"required":["taskOutcomeConstant"]},{"required":["cacheKey"]}]}}]}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((...args) => delegateNativeWorkflowNodeFormula(services, ...args), delegateParameters2);
  }
  CreateContinuationHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindContinuation((resume, signal) => resumeNativeWorkflowNodeFormula(services, resume, signal));
  }
};
var NativeWorkflowNodesApplyFormulaTool = class _NativeWorkflowNodesApplyFormulaTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_apply_formula";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesApplyFormulaTool.ToolName;
  }
  get EventDisplayName() {
    return "Apply Workflow Node Formula";
  }
  get Description() {
    return "Recover a legacy pending WorkflowFormulaAgent Artifact. Successful formula delegations are applied automatically and do not require this tool.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["alias","path","formulaArtifactRunId"],"properties":{"alias":{"type":"string"},"path":{"type":"string"},"formulaArtifactRunId":{"type":"string","pattern":"^[1-9][0-9]*$"}}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((...args) => applyNativeWorkflowNodeLegacyFormula(services, ...args), applyParameters2);
  }
};

// dist/runtime/native-workflow-metadata-tools.js
function definitionWith(definition, values) {
  if (definition === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return new NativeWorkflowDefinitionValue({ ...definition.Members, ...values });
}
function createNativeWorkflowSetMetadataHandler(services) {
  return async (name = null, description2 = null, signal) => {
    const current = services.AgentContext.GetRequired(services.ContextType), workflow = current.State.WorkflowDefinition;
    if (workflow === null)
      return NativeToolExecutionResult.Reject("workflow_not_initialized", "Initialize the Workflow before updating its metadata.");
    const normalizedName = name === null ? null : trimBuilderWhitespace(name);
    if (name !== null && normalizedName === "")
      return NativeToolExecutionResult.Reject("workflow_name_invalid", "Workflow name cannot be empty or whitespace.");
    const updatedName = normalizedName ?? workflow.Name, updatedDescription = description2 === null ? workflow.Description : trimBuilderWhitespace(description2);
    const stateChanged = workflow.Name !== updatedName || workflow.Description !== updatedDescription;
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.WithWorkflowDefinition(definitionWith(context.State.WorkflowDefinition, { Name: updatedName, Description: updatedDescription })), signal);
    return new NativeToolExecutionResult({ updated: true, stateChanged, name: updatedName, description: updatedDescription });
  };
}
var trackingNumberSchemaPath = "schemas/workflow/tracking-number/schema.json";
function buildNativeWorkflowTrackingNumberInputSchema(services) {
  nativeChildNotNull(services.ResourceSnapshot.Resources, "source");
  let document = null;
  for (const resource of services.ResourceSnapshot.Resources) {
    if (resource === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (resource.RelativePath !== null && ordinalIgnoreCaseKey(resource.RelativePath) === ordinalIgnoreCaseKey(trackingNumberSchemaPath)) {
      if (document !== null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
      document = resource;
    }
  }
  const json25 = document?.Content ?? nativeChildConfigurationError(`WorkflowAgent must preload '${trackingNumberSchemaPath}' before workflow_set_tracking_number can be created.`);
  const rule2 = NativeJsonDomNode.parse(json25, void 0, {}, services.JsonDomHashContext)?.asObject() ?? nativeChildConfigurationError(`Workflow tracking-number Schema '${trackingNumberSchemaPath}' must be a JSON object.`);
  rule2.remove("$schema");
  rule2.remove("$id");
  const result = NativeJsonDomNode.parse('{"type":"object","additionalProperties":false,"required":["rule"],"properties":{}}', void 0, {}, services.JsonDomHashContext).asObject();
  result.get("properties").asObject().set("rule", rule2);
  return result.toJsonString();
}
function createNativeWorkflowSetTrackingNumberHandler(services) {
  const inputSchema = buildNativeWorkflowTrackingNumberInputSchema(services);
  return async (rule2, signal) => {
    const current = services.AgentContext.GetRequired(services.ContextType), workflow = current.State.WorkflowDefinition;
    if (workflow === null)
      return NativeToolExecutionResult.Reject("workflow_not_initialized", "Initialize the Workflow before configuring its tracking number.");
    const inputType3 = { kind: "object", name: "System.Object", members: [{ name: "rule", type: { kind: "json-element" } }] };
    const input2 = new NativeJsonElement(serializeNativeJson({ rule: rule2 }, inputType3, "default"));
    const validation2 = compileNativeJsonSchemaRaw(inputSchema).evaluateHierarchyText(input2.getRawText());
    if (!validation2.valid) {
      const issues = [...new Set(getNativeSchemaListDetails(validation2).filter((detail2) => !detail2.valid).map((detail2) => `${detail2.path} [${detail2.evaluationPath}]`))].slice(0, 20);
      return NativeToolExecutionResult.Reject("tracking_number_rule_invalid", "Tracking-number rule does not match the authoritative Schema.", { issues });
    }
    const autoNumbers = [...rule2.enumerateArray()].filter((item) => item.getProperty("type").getString() === "AutoNumber");
    if (autoNumbers.length !== 1)
      return NativeToolExecutionResult.Reject("tracking_number_auto_number_invalid", "Tracking-number rule must contain exactly one AutoNumber segment.", { count: autoNumbers.length });
    let prefix2 = "";
    for (const segment of rule2.enumerateArray())
      switch (segment.getProperty("type").getString()) {
        case "Character":
          prefix2 += segment.getProperty("value").getString() ?? "";
          break;
        case "Connector":
          prefix2 += "-";
          break;
        case "Date":
          prefix2 += "{date}";
          break;
        case "Time":
          prefix2 += "{time}";
          break;
        case "AutoNumber":
          prefix2 += "{index}";
          break;
      }
    const autoNumber = autoNumbers[0], noRule = {
      Prefix: prefix2,
      StartIndex: services.Json.GetInt32(autoNumber.getProperty("beginWith")),
      CustomLength: services.Json.GetInt32(autoNumber.getProperty("digit")),
      AutoIncrement: 1
    };
    const previous = workflow.NoRule, stateChanged = previous === null || previous.Prefix !== noRule.Prefix || previous.StartIndex !== noRule.StartIndex || previous.CustomLength !== noRule.CustomLength || previous.AutoIncrement !== noRule.AutoIncrement;
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.WithWorkflowDefinition(definitionWith(context.State.WorkflowDefinition, { NoRule: noRule })), signal);
    return new NativeToolExecutionResult({ configured: true, stateChanged, noRule });
  };
}
var taskDescription2 = "Request-title generation rule from the approved plan, including the text and data references to combine.";
var continuationType6 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowSetRequestTitleTool+ContinuationState",
  constructorParameters: true,
  members: [{ name: "ExpectedArtifactType", type: { kind: "string" } }]
};
var requestTitleIntentType = { kind: "object", name: "System.Object", members: [
  { name: "usage", type: { kind: "string" } },
  { name: "insertionContext", type: { kind: "object", name: "System.Object", members: [{ name: "targetType", type: { kind: "string" } }] } },
  { name: "references", type: { kind: "array", element: { kind: "object", name: "System.Object", members: [] } } }
] };
function getNativeWorkflowRequestTitleInitialDefinition(definition) {
  if (definition === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return definition.RequestTitle === null || isBuilderWhitespace(definition.RequestTitle) ? null : new NativeJsonElement(serializeNativeJson(definition.RequestTitle, { kind: "string" }, "context"));
}
function createNativeWorkflowSetRequestTitleHandler(services) {
  return async (task, signal) => {
    nativeChildRequired(task, "task");
    const current = services.AgentContext.GetRequired(services.ContextType);
    if (current.State.WorkflowDefinition === null)
      return NativeToolExecutionResult.Reject("workflow_not_initialized", "Initialize the Workflow before configuring its request title.");
    const child3 = services.ChildFactory.AgentRegistry.GetRequired("WorkflowExpressionAgent");
    const intent = serializeNativeJson({ usage: trimBuilderWhitespace(task), insertionContext: { targetType: "requestTitleRule" }, references: [] }, requestTitleIntentType, nativeAIJsonStorageOptions);
    const sequence2 = await createNativeChildAgentSequence(services.ChildFactory, [nativeChildAgentRequest({
      AgentType: "WorkflowExpressionAgent",
      UserMessage: intent,
      DisplayTitle: "Configure workflow request title",
      InitialDefinition: getNativeWorkflowRequestTitleInitialDefinition(current.State.WorkflowDefinition)
    })], signal);
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, { value: { ExpectedArtifactType: child3.OutputArtifactType }, type: continuationType6 }, services.ResultSerializer);
  };
}
async function resumeNativeWorkflowRequestTitle(services, context, signal) {
  const state2 = deserializeNativeJson(context.ContinuationState.getRawText(), continuationType6, "context");
  if (state2 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow request-title continuation state is invalid.");
  const children = context.ChildResults;
  if (children === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  if (children.length !== 1)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow request-title delegation must receive exactly one child result.");
  const child3 = children[0];
  if (child3 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  if (!child3.IsSuccessful || child3.Artifact === null)
    return NativeToolExecutionResult.Reject("workflow_expression_agent_failed", child3.ErrorMessage ?? "WorkflowExpressionAgent did not produce a request title.", { childRunId: child3.Task.RunId, ErrorCode: child3.ErrorCode });
  if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
    return NativeToolExecutionResult.Reject("unexpected_workflow_expression_artifact", "WorkflowExpressionAgent returned an unexpected Artifact type.", { childRunId: child3.Task.RunId, expected: state2.ExpectedArtifactType, actual: child3.Artifact.ArtifactType });
  let requestTitle;
  try {
    requestTitle = deserializeNativeJson(child3.Artifact.Content, { kind: "string" }, "default");
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError) && !(error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException") && !services.ExceptionIs(error2, "JsonException"))
      throw error2;
    throw services.CreateInvalidDataException("WorkflowExpressionAgent Artifact must contain a serialized HTML string.", error2);
  }
  if (requestTitle === null || isBuilderWhitespace(requestTitle))
    return NativeToolExecutionResult.Reject("workflow_request_title_empty", "WorkflowExpressionAgent returned an empty request title.");
  const current = services.AgentContext.GetRequired(services.ContextType), workflow = current.State.WorkflowDefinition;
  if (workflow === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow definition was removed while request-title generation was running.");
  const stateChanged = workflow.RequestTitle !== requestTitle;
  await services.AgentContext.UpdateStateAsync(services.ContextType, (workflowContext) => workflowContext.State.WithWorkflowDefinition(definitionWith(workflowContext.State.WorkflowDefinition, { RequestTitle: requestTitle })), signal);
  return new NativeToolExecutionResult({ applied: true, stateChanged, requestTitle });
}
var cancellation2 = { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true };
var nativeWorkflowSetMetadataParameters = [
  { Name: "name", ClrType: "System.String", Description: "New Workflow display name. Omit to preserve the current name.", Optional: true, DefaultValue: null },
  { Name: "description", ClrType: "System.String", Description: "New Workflow description. Omit to preserve it; pass an empty string to clear it.", Optional: true, DefaultValue: null },
  cancellation2
];
var nativeWorkflowSetTrackingNumberParameters = [{ Name: "rule", ClrType: "System.Text.Json.JsonElement", Description: "Complete tracking-number segment array in final concatenation order.", Optional: false }, cancellation2];
var nativeWorkflowSetRequestTitleParameters = [{ Name: "task", ClrType: "System.String", Description: taskDescription2, Optional: false }, cancellation2];
var NativeWorkflowSetMetadataTool = class _NativeWorkflowSetMetadataTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_set_metadata";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowSetMetadataTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Workflow Metadata";
  }
  get Description() {
    return "Update the initialized Workflow display name and/or description without changing its key or workflow type.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{\n  "type": "object",\n  "additionalProperties": false,\n  "anyOf": [\n    { "required": ["name"] },\n    { "required": ["description"] }\n  ],\n  "properties": {\n    "name": { "type": "string", "minLength": 1, "maxLength": 200 },\n    "description": { "type": "string", "maxLength": 2000 }\n  }\n}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["name"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowSetMetadataHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowSetMetadataParameters);
  }
};
var NativeWorkflowSetTrackingNumberTool = class _NativeWorkflowSetTrackingNumberTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_set_tracking_number";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowSetTrackingNumberTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Workflow Tracking Number";
  }
  get Description() {
    return "Configure the optional workflow tracking-number rule from the authoritative tracking-number Schema.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  GetInputSchemaJson(context) {
    return buildNativeWorkflowTrackingNumberInputSchema(this.bindings.GetExecutionBindings(context));
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowSetTrackingNumberHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowSetTrackingNumberParameters);
  }
};
var NativeWorkflowSetRequestTitleTool = class _NativeWorkflowSetRequestTitleTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_set_request_title";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowSetRequestTitleTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Workflow Request Title";
  }
  get Description() {
    return "Configure the workflow request-title expression from its generation rule.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": ["task"],\n  "properties": {\n    "task": {\n      "type": "string",\n      "description": "Request-title generation rule from the approved plan, including the text and data references to combine.",\n      "minLength": 1,\n      "maxLength": 2000\n    }\n  }\n}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowSetRequestTitleHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowSetRequestTitleParameters);
  }
  CreateContinuationHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindContinuation((resume, signal) => resumeNativeWorkflowRequestTitle(services, resume, signal));
  }
};

// dist/runtime/native-workflow-form-tools.js
function pageUrls(definition) {
  const values = getNativeWorkflowDefinitionBody(definition).PageUrls;
  nativeChildNotNull(values, "source");
  return values;
}
function createNativeWorkflowCopyFormHandler(services) {
  return async (sourceFormId, formName, formType = 2, signal) => {
    nativeChildRequired(sourceFormId, "sourceFormId");
    nativeChildRequired(formName, "formName");
    if (formType !== 2 && formType !== 5)
      return NativeToolExecutionResult.Reject("workflow_form_type_not_supported", "Copied Form type must be 2 (task) or 5 (print).");
    const formTypeName = formType === 5 ? "Print Form" : "Task Form", sourceId2 = trimBuilderWhitespace(sourceFormId), normalizedName = trimBuilderWhitespace(formName);
    const current = services.AgentContext.GetRequired(services.ContextType), definition = getRequiredNativeWorkflowDefinition(current.State.WorkflowDefinition);
    const existing = findNativeWorkflowFormsByName(definition, formType, normalizedName, services);
    if (existing.length > 1)
      return NativeToolExecutionResult.Reject("duplicate_workflow_form_name", nativeWorkflowFormNameConflict(existing));
    if (existing.length === 1)
      return new NativeToolExecutionResult({
        copied: false,
        reused: true,
        id: existing[0].getProperty("id").getString(),
        formName: normalizedName,
        pageType: formType,
        message: `Reused the existing ${formTypeName} unchanged. Patch this ID to add missing controls or change editable rules.`
      });
    const matches6 = pageUrls(definition).filter((form) => form.getProperty("id").getString() === sourceId2);
    if (matches6.length === 0)
      return NativeToolExecutionResult.Reject("workflow_form_not_found", `Workflow Form '${sourceId2}' was not found.`, { sourceFormId: sourceId2 });
    if (matches6.length > 1)
      nativeExecutionStateError(`Workflow definition contains duplicate Form ID '${sourceId2}'.`);
    const isRequestForm = services.Json.GetInt32(matches6[0].getProperty("type")) === 1, copied = copyNativeWorkflowFormWithNewId(matches6[0], normalizedName, formType, isRequestForm, services);
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => {
      const latest = getRequiredNativeWorkflowDefinition(context.State.WorkflowDefinition), body = getNativeWorkflowDefinitionBody(latest);
      if (body.PageUrls === null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      return context.State.WithWorkflowDefinition(new NativeWorkflowDefinitionValue({ ...latest.Members, DefinitionJson: { ...body, PageUrls: [...body.PageUrls, copied] } }));
    }, signal);
    return new NativeToolExecutionResult({
      message: isRequestForm ? `Successfully copied the Request Form into a ${formTypeName}. All input controls have been set to read-only, and the Request Form onSubmit binding was not inherited.` : `Successfully copied the Form into a ${formTypeName}.`,
      copied: true,
      sourceFormId: sourceId2,
      formName: normalizedName,
      id: copied.getProperty("id").getString(),
      pageType: services.Json.GetInt32(copied.getProperty("formdef").getProperty("pagetype"))
    });
  };
}
function createNativeWorkflowDeleteFormHandler(services) {
  return async (id3, signal) => {
    nativeChildRequired(id3, "id");
    const normalizedId = trimBuilderWhitespace(id3), current = services.AgentContext.GetRequired(services.ContextType);
    const definition = current.State.WorkflowDefinition ?? nativeExecutionStateError("Workflow definition must be initialized before deleting a Form.");
    const matches6 = pageUrls(definition).filter((form) => form.getProperty("id").getString() === normalizedId);
    if (matches6.length === 0)
      return NativeToolExecutionResult.Reject("workflow_form_not_found", `Workflow Form '${normalizedId}' was not found.`, { id: normalizedId });
    if (matches6.length > 1)
      nativeExecutionStateError(`Workflow definition contains duplicate Form ID '${normalizedId}'.`);
    const references = [];
    for (const path2 of findNativeWorkflowFormReferences(definition, normalizedId)) {
      references.push(path2);
      if (references.length === 20)
        break;
    }
    if (references.length > 0)
      return NativeToolExecutionResult.Reject("workflow_form_in_use", `Workflow Form '${normalizedId}' is still referenced and cannot be deleted.`, { id: normalizedId, references });
    const remaining = pageUrls(definition).filter((form) => form.getProperty("id").getString() !== normalizedId), body = getNativeWorkflowDefinitionBody(definition);
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => context.State.WithWorkflowDefinition(new NativeWorkflowDefinitionValue({ ...definition.Members, DefinitionJson: { ...body, PageUrls: remaining } })), signal);
    return new NativeToolExecutionResult({ deleted: true, id: normalizedId, remainingFormCount: remaining.length });
  };
}
var cancellation3 = { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true };
var nativeWorkflowCopyFormParameters = [
  { Name: "sourceFormId", ClrType: "System.String", Description: "Authoritative ID of the existing Workflow Form to copy.", Optional: false },
  { Name: "formName", ClrType: "System.String", Description: "Display name for the copied task or print Form.", Optional: false },
  { Name: "formType", ClrType: "System.Int32", Description: "Target Form role type: 2 for task (default), or 5 for print. Sets the copied Form's top-level type and formdef.pagetype; the source storage pagetype is preserved.", Optional: true, DefaultValue: 2 },
  cancellation3
];
var nativeWorkflowDeleteFormParameters = [{ Name: "id", ClrType: "System.String", Description: "Authoritative ID of the existing workflow Form to delete.", Optional: false }, cancellation3];
var NativeWorkflowCopyFormTool = class _NativeWorkflowCopyFormTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_copy_form";
  policy;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
    this.policy = this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false, true));
  }
  get Name() {
    return _NativeWorkflowCopyFormTool.ToolName;
  }
  get EventDisplayName() {
    return "Copy Workflow Form";
  }
  get Description() {
    return "Copy an existing Workflow Form into a task (formType = 2) or print (formType = 5) Form; request Form controls become read-only and its form-level onSubmit binding is not inherited. Reuse a unique Form of the requested type with the same trimmed display name without changing its controls. Pass the returned ID to workflow_upsert_form for additional changes.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Policy() {
    return this.policy;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["sourceFormId", "formName", "formType"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowCopyFormHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowCopyFormParameters);
  }
};
var NativeWorkflowDeleteFormTool = class _NativeWorkflowDeleteFormTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_delete_form";
  policy;
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
    this.policy = this.Platform.MaterializeExecutionPolicy(new NativeAIToolExecutionPolicy(false, false, true));
  }
  get Name() {
    return _NativeWorkflowDeleteFormTool.ToolName;
  }
  get EventDisplayName() {
    return "Delete Workflow Form";
  }
  get Description() {
    return "Delete one existing workflow Form after checking that no other Form or workflow node still references its ID.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get Policy() {
    return this.policy;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["id"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeWorkflowDeleteFormHandler(this.bindings.GetExecutionBindings(context)), nativeWorkflowDeleteFormParameters);
  }
};
export { NativeWorkflowSetMetadataTool, NativeWorkflowSetTrackingNumberTool, NativeWorkflowSetRequestTitleTool, NativeWorkflowCopyFormTool, NativeWorkflowDeleteFormTool, NativeDesignPlanBaselineContext, NativeDataListPermissionExecution, NativeWorkflowPermissionExecution, NativeServicePortalUserChanges, NativeAkAgentPlanModelProjection, NativeDesignPlanAgentState, createNativeDesignPlanAgentStateJsonType, NativeDesignPlanAgentContext, NativeServicePortalSectionExecution, NativeServicePortalSection, NativeServicePortalGroupsSection, NativeServicePortalResourcesSection, NativeServicePortalListFormsSection, NativeServicePortalPermissionsSection, NativeServicePortalUserViewSection, nativeServicePortalSectionFromSchema, NativeDesignPlanToolRuntime, nativeCompleteDesignPlanRequirementsDescription, nativeCompleteDesignPlanCopilotDeploymentsDescription, NativeCompleteDesignPlanHandler, NativeDesignPlanTool, NativeCompleteDesignPlanTool, NativeServicePortalPlanExecution, NativeServicePortalPlanCompletion, NativeDataReportPlanCompletion, NativeFormReportPlanCompletion, NativeReportTitleAvailability, NativeConnectionPlanInitialization, applyNativeWorkflowNodeValidatedFormulaArtifact, NativeWorkflowNodeFormulaArtifactApplicator, delegateNativeWorkflowNodeFormula, resumeNativeWorkflowNodeFormula, applyNativeWorkflowNodeLegacyFormula, NativeWorkflowNodesDelegateFormulaTool, NativeWorkflowNodesApplyFormulaTool, createNativeWorkflowSetMetadataHandler, buildNativeWorkflowTrackingNumberInputSchema, createNativeWorkflowSetTrackingNumberHandler, getNativeWorkflowRequestTitleInitialDefinition, createNativeWorkflowSetRequestTitleHandler, resumeNativeWorkflowRequestTitle, nativeWorkflowSetMetadataParameters, nativeWorkflowSetTrackingNumberParameters, nativeWorkflowSetRequestTitleParameters, createNativeWorkflowCopyFormHandler, createNativeWorkflowDeleteFormHandler, nativeWorkflowCopyFormParameters, nativeWorkflowDeleteFormParameters };
