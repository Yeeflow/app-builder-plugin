import "./chunk-5XPLCNUS-part18.js";
import { nativeDesignObjectRefJsonType, NativeAppPublishKind, NativeAppPublishStatus, createNativeDesignPlanGenerationState, createNativeDesignPlanExecutionState, nativeDesignPlanStatusJsonType, nativeDesignPlanNodeStatusJsonType, createNativeDesignPlanContract, readNativeControlSchemaMarkers, NativeDataListDeletionKind, NativeDesignPlanNodeStatus, NativeDesignPlanStatus, NativeDesignPlanTree } from "./chunk-5XPLCNUS-part18.js";
import { nativePermissionJsonTypes, nativeAgentJsonTypes, withNativeAkAgentDefinition } from "./chunk-5XPLCNUS-part13.js";
import { nativeReportViewPlanJsonType } from "./chunk-5XPLCNUS-part17.js";
import { NativeChildRuntimeError, contentDigest, isBuilderWhitespace, nativeDesignObjectRefEquals, ordinalIgnoreCaseKey, trimBuilderWhitespace, NativeJsonValueError, nativeJsonAssemblyExceptionSource, NativeDesignObjectRef, NativeJsonElement, nativePlanRefJsonType } from "./chunk-5XPLCNUS-part0.js";
import { nativeListObject, nativeListEnumerable, anyNativeListSequence, nativeDataListMetadataJsonTypes, nativeDataListViewIndexFromLayouts, filterSequence, singleNativeListSequence, mapNativeListSequence, concatNativeListSequence, nativeDataListInfoDefinitionJsonType, nativeDataListFieldDefinitionJsonType } from "./chunk-5XPLCNUS-part11.js";
import { nativeContextFramesJsonType, writeNativeDataListLayoutDefinition, withNativeDefaultViewTitle, nativeDataListLayoutDefinitionJsonType } from "./chunk-5XPLCNUS-part15.js";
import { deserializeNativeJson, serializeNativeJson, NativeJsonDictionary, resolveNativeJsonSerializerPolicy, NativeJsonSerializerError } from "./chunk-5XPLCNUS-part6.js";
import { writeNativeListOwnedJson, NativeDataListObjectKind, NativeFormJsonPointer, tryNativeListJsonInteger, hashNativeDesignPlanValue, nativeDesignPlanJsonPolicy } from "./chunk-5XPLCNUS-part16.js";
import { NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomArray, NativeJsonDomObject, NativeJsonDomNode } from "./chunk-5XPLCNUS-part7.js";
import { lowerNativeUriInvariant } from "./chunk-5XPLCNUS-part9.js";
import { resolvePermissionCopilotTargets, resourcePermissionComponent } from "./chunk-5XPLCNUS-part14.js";
import { permissionArgument, PermissionArgumentError, PermissionArgumentNullError } from "./chunk-5XPLCNUS-part2.js";
import { isAkAgentComponentKind } from "./chunk-5XPLCNUS-part4.js";
import { compileNativeJsonSchemaRaw } from "./chunk-5XPLCNUS-part3.js";


// dist/core/domains/design-plan/native-model-json.js
var plans3 = "Akmii.AIBuilder.Engine.DesignPlans.";
var string26 = { kind: "string" };
var integer7 = { kind: "int32" };
var long3 = { kind: "int64" };
var boolean8 = { kind: "boolean" };
var nullableInteger = { kind: "int32", nullable: true };
var nullableLong = { kind: "int64", nullable: true };
var nullableBoolean2 = { kind: "boolean", nullable: true };
var element8 = { kind: "json-element", nullable: true };
var list4 = (element18) => ({ kind: "array", element: element18 });
var dictionary = (value3) => ({ kind: "dictionary", value: value3, comparer: "ordinal" });
var member6 = (name, type3, extra = {}) => ({ name, type: type3, ...extra });
var nullMember = (name, type3) => member6(name, type3, { ignore: "null" });
var model3 = (name, members2, constructorParameters = false) => ({ kind: "object", name: plans3 + name, members: members2, ...constructorParameters ? { constructorParameters: true } : {} });
var defaultModel = (value3) => value3;
var nativeRequirementSourceJsonType = model3("RequirementSource", [member6("Id", string26), member6("Kind", string26), member6("Text", string26)], true);
var nativeDesignRequirementJsonType = model3("DesignRequirement", [
  member6("Id", string26),
  member6("SourceRefs", list4(string26)),
  member6("SourceText", string26),
  member6("NormalizedMeaning", string26),
  member6("Status", string26)
], true);
var nativeWorkflowReportFieldJsonType = model3("WorkflowReportField", [member6("Key", string26), member6("Name", string26), member6("Type", string26), member6("SetBy", string26)], true);
var nativeWorkflowReportSourceJsonType = model3("WorkflowReportSource", [member6("WorkflowKey", string26), member6("Fields", list4(nativeWorkflowReportFieldJsonType))], true);
var nativeFormReportViewRequirementJsonType = model3("FormReportViewRequirement", [member6("Type", integer7), member6("Title", string26), member6("ImageFieldKey", string26)], true);
var nativeDesignPlanSaveResultJsonType = model3("DesignPlanSaveResult", [
  member6("RunId", long3),
  member6("ObjectRef", nativeDesignObjectRefJsonType),
  nullMember("Summary", string26)
], true);
var nativeDataReportPlanFieldJsonType = model3("DataReportPlanField", [member6("Key", string26), member6("Name", string26)], true);
var nativeDataReportPlanJoinKeyJsonType = model3("DataReportPlanJoinKey", [member6("Left", string26), member6("Right", string26)], true);
var nativeDataReportPlanJoinJsonType = model3("DataReportPlanJoin", [member6("Kind", string26), member6("MergeFields", boolean8), member6("Keys", list4(nativeDataReportPlanJoinKeyJsonType))], true);
var nativeDataReportPlanComponentJsonType = model3("DataReportPlanComponent", [
  member6("Key", string26),
  member6("Name", string26),
  member6("Type", string26),
  member6("Inputs", list4(string26)),
  member6("Fields", list4(nativeDataReportPlanFieldJsonType)),
  member6("SourceListId", string26),
  member6("Join", nativeDataReportPlanJoinJsonType),
  member6("DistinctKeys", list4(string26)),
  nullMember("GroupKeys", list4(string26))
], true);
var nativeDataReportPlanFlowJsonType = model3("DataReportPlanFlow", [member6("Components", list4(nativeDataReportPlanComponentJsonType))], true);
var permissionApplyStatus = nativePermissionJsonTypes.ApplyComponentPermissionsResult.members[0].type;
var nativeWorkflowPermissionSaveJsonType = model3("WorkflowPermissionSave", [
  member6("Target", nativePermissionJsonTypes.ComponentPermissionTarget),
  member6("Configuration", nativePermissionJsonTypes.WorkflowActionPermissionConfiguration),
  member6("Status", permissionApplyStatus)
], true);
var nativeDataListPermissionSaveJsonType = model3("DataListPermissionSave", [
  member6("Target", nativePermissionJsonTypes.ComponentPermissionTarget),
  member6("Configuration", nativePermissionJsonTypes.ListRolePermissionConfiguration),
  member6("Status", permissionApplyStatus)
], true);
var nativeResourcePermissionSaveJsonType = model3("ResourcePermissionSave", [
  member6("Target", nativePermissionJsonTypes.ComponentPermissionTarget),
  member6("Configuration", nativePermissionJsonTypes.PermissionConfiguration),
  member6("Status", permissionApplyStatus)
], true);
var hostServicesNamespace2 = "Akmii.AIBuilder.Engine.HostServices.";
function numericEnum(name, values3) {
  return {
    kind: "clr-enum",
    name: hostServicesNamespace2 + name,
    enumName: name,
    underlying: "int32",
    flags: false,
    fields: Object.entries(values3).map(([name2, value3]) => ({ name: name2, value: value3 })),
    converter: { allowStrings: false, allowNumbers: true, namingPolicy: "none" }
  };
}
var nativeAppPublishKindJsonType = numericEnum("AppPublishKind", NativeAppPublishKind);
var nativeAppPublishStatusJsonType = numericEnum("AppPublishStatus", NativeAppPublishStatus);
var nativeAppPublishRequestJsonType = {
  kind: "object",
  name: hostServicesNamespace2 + "AppPublishRequest",
  constructorParameters: true,
  members: [member6("ResourceType", nativeAppPublishKindJsonType), member6("ResourceId", string26), member6("DeploymentCategory", string26, { ignore: "null", constructorParameter: false })]
};
var nativeAppPublishErrorJsonType = {
  kind: "object",
  name: hostServicesNamespace2 + "AppPublishError",
  constructorParameters: true,
  members: [member6("Code", string26), member6("Message", string26), member6("Retryable", boolean8)]
};
var nativeAppPublishResultJsonType = {
  kind: "object",
  name: hostServicesNamespace2 + "AppPublishResult",
  constructorParameters: true,
  members: [member6("Status", nativeAppPublishStatusJsonType), member6("Error", nativeAppPublishErrorJsonType)]
};
var nativeAppPublicationJsonType = {
  kind: "object",
  name: hostServicesNamespace2 + "AppPublication",
  constructorParameters: true,
  members: [
    member6("Request", nativeAppPublishRequestJsonType),
    member6("Result", nativeAppPublishResultJsonType),
    member6("DeploymentResult", nativePermissionJsonTypes.DeployCopilotResult, { ignore: "null", constructorParameter: false })
  ]
};
var nativeAkAgentApplicationResourceJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.AkAgentApplicationResource",
  constructorParameters: true,
  members: [member6("Category", string26), member6("Id", string26), member6("Name", string26), member6("Key", string26)]
};
var nativeAkAgentApplicationSourceJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.AkAgentApplicationSource",
  constructorParameters: true,
  members: [member6("WorkspaceId", string26), member6("AppId", integer7), member6("ListSetId", string26), member6("Resources", list4(nativeAkAgentApplicationResourceJsonType))]
};
function createNativeDesignPlanModelJsonTypes(dependencies, revisionDefaults) {
  const Contract = model3("DesignPlanContract", [
    nullMember("ServicePortalSections", dependencies.ServicePortalSections),
    nullMember("ServicePortalDomain", string26),
    nullMember("ServicePortalType", nullableInteger),
    nullMember("ServicePortalStatus", nullableInteger),
    member6("DeleteConnection", boolean8, { ignore: "default" }),
    member6("SkipPublish", boolean8, { ignore: "default" }),
    nullMember("ConnectionConfiguration", dependencies.ConnectionConfiguration),
    nullMember("ConnectionType", nullableInteger),
    nullMember("ConnectionSchemaResources", list4(dependencies.BuilderResourceDocument)),
    nullMember("AccessAppResourceSources", list4(nativeAkAgentApplicationSourceJsonType)),
    nullMember("Baseline", dependencies.ResourceBaselineRef),
    nullMember("TargetRef", nativeDesignObjectRefJsonType),
    nullMember("CallApiConnections", list4(dependencies.CallApiConnectionDetails)),
    nullMember("AkAgentType", nullableInteger),
    nullMember("AkAgentModel", nativeAgentJsonTypes.AkAgentModelDefinition),
    nullMember("AkAgentModelAllowTemperature", nullableBoolean2),
    nullMember("AkAgentUpdate", dependencies.AkAgentUpdatePlan),
    nullMember("CopilotDeployment", nativePermissionJsonTypes.CopilotDeploymentOptions),
    nullMember("CopilotDeployments", list4(nativePermissionJsonTypes.CopilotDeploymentOptions)),
    nullMember("DataListPermissions", nativePermissionJsonTypes.DataListPermissionChanges),
    nullMember("DataListDeletion", dependencies.DataListDeletionPlan),
    member6("ContractVersion", string26, { defaultValue: "1.0" }),
    member6("WorkflowMode", string26),
    nullMember("WorkflowKey", string26),
    nullMember("WorkflowReportSource", nativeWorkflowReportSourceJsonType),
    nullMember("WorkflowPermissions", nativePermissionJsonTypes.WorkflowPermissionChanges),
    nullMember("ComponentPermissions", nativePermissionJsonTypes.ResourcePermissionChanges),
    nullMember("FormReportName", string26),
    nullMember("FormReportFieldKeys", list4(string26)),
    nullMember("FormReportFieldNames", list4(string26)),
    nullMember("FormReportViews", list4(nativeFormReportViewRequirementJsonType)),
    nullMember("DataReportName", string26),
    nullMember("DataReportFlow", nativeDataReportPlanFlowJsonType),
    nullMember("ReportViews", list4(nativeReportViewPlanJsonType)),
    member6("ResourceRefs", list4(nativeDesignObjectRefJsonType), { defaultValue: [] })
  ]);
  const Generation = model3("DesignPlanGenerationState", [
    member6("RootRunId", long3),
    member6("InputEpoch", integer7),
    member6("AppRecoveryScope", string26, { ignore: "null", constructorParameter: false }),
    member6("RecoverySourceVersion", nullableLong, { ignore: "null", constructorParameter: false }),
    member6("RecoverySourceRootRunId", nullableLong, { ignore: "null", constructorParameter: false }),
    member6("ActiveRuns", dictionary(long3), { defaultValue: /* @__PURE__ */ new Map() }),
    member6("RepairCounts", dictionary(integer7), { defaultValue: /* @__PURE__ */ new Map() }),
    member6("CardMessageId", nullableLong),
    member6("PublicationReceipt", string26)
  ]);
  const NestedWorkflowResult = model3("DesignPlanNestedWorkflowResult", [member6("PlanRef", dependencies.PlanRef), member6("RunId", long3), member6("WorkflowId", string26), member6("DefinitionHash", string26)], true);
  const OperationRecord = model3("DesignPlanOperationRecord", [
    member6("OperationId", string26),
    member6("PlanRef", dependencies.PlanRef),
    member6("Phase", string26),
    member6("RunId", long3),
    member6("ResourceRef", nativeDesignObjectRefJsonType),
    member6("PreparedDefinition", element8),
    member6("RequestHash", string26),
    member6("SavedDefinition", element8),
    member6("Verification", string26),
    member6("Publications", list4(nativeAppPublicationJsonType)),
    member6("WorkflowPermissions", nativeWorkflowPermissionSaveJsonType),
    member6("DataListPermissions", nativeDataListPermissionSaveJsonType),
    member6("ComponentPermissions", nativeResourcePermissionSaveJsonType),
    member6("PermissionsApplied", boolean8, { ignore: "default", constructorParameter: false })
  ], true);
  const Execution = model3("DesignPlanExecutionState", [
    member6("NestedWorkflowResults", dictionary(NestedWorkflowResult), { defaultValue: /* @__PURE__ */ new Map() }),
    member6("Operations", dictionary(OperationRecord), { defaultValue: /* @__PURE__ */ new Map() }),
    member6("PreparedAppSettings", dictionary(dependencies.TaskArtifact), { defaultValue: /* @__PURE__ */ new Map() }),
    member6("Status", string26, { defaultValue: "NotStarted" }),
    member6("ActiveRootRunId", nullableLong),
    member6("ReservedObjectIds", dictionary(string26), { defaultValue: /* @__PURE__ */ new Map() }),
    member6("SavedObjects", dictionary(nativeDesignPlanSaveResultJsonType), { defaultValue: /* @__PURE__ */ new Map() })
  ]);
  const Revision = model3("DesignPlanRevision", [
    nullMember("Baselines", list4(dependencies.ResourceBaseline)),
    member6("InputIdentity", string26, { required: true }),
    member6("TenantId", long3, { required: true }),
    member6("ChatId", long3, { required: true }),
    member6("RevisionId", string26, { required: true }),
    member6("EntryAgentType", string26, { required: true }),
    member6("RootNodeId", string26, { required: true }),
    member6("Language", string26, { required: true }),
    member6("Sources", list4(nativeRequirementSourceJsonType), { defaultValue: [] }),
    member6("Requirements", list4(nativeDesignRequirementJsonType), { defaultValue: [] }),
    member6("TargetRef", nativeDesignObjectRefJsonType),
    member6("Generation", Generation, { defaultValue: defaultModel(createNativeDesignPlanGenerationState()) }),
    member6("Execution", Execution, { defaultValue: defaultModel(createNativeDesignPlanExecutionState()) }),
    member6("Status", nativeDesignPlanStatusJsonType),
    member6("TreeHash", string26),
    member6("CardMessageId", nullableLong),
    member6("ApprovedByUserId", nullableLong),
    member6("ApprovedAt", { kind: "date-time-offset", nullable: true }),
    member6("BasedOnRevisionId", string26),
    member6("VersionNo", long3),
    member6("CreatedAt", { kind: "date-time-offset" }, { defaultValue: revisionDefaults.CreatedAt }),
    member6("UpdatedAt", { kind: "date-time-offset" }, { defaultValue: revisionDefaults.UpdatedAt })
  ]);
  const Node2 = model3("DesignPlanNode", [
    member6("RevisionId", string26, { required: true }),
    member6("NodeId", string26, { required: true }),
    member6("ParentNodeId", string26),
    member6("Kind", string26, { required: true }),
    member6("Key", string26, { required: true }),
    member6("PlannerAgentType", string26, { required: true }),
    member6("SortOrder", integer7),
    member6("Status", nativeDesignPlanNodeStatusJsonType),
    member6("Title", string26, { defaultValue: "" }),
    member6("Summary", string26, { defaultValue: "" }),
    member6("Markdown", string26, { defaultValue: "" }),
    member6("Contract", Contract, { defaultValue: defaultModel(createNativeDesignPlanContract()) }),
    member6("PlanningDependsOn", list4(string26), { defaultValue: [] }),
    member6("ExecutionDependsOn", list4(string26), { defaultValue: [] }),
    member6("RequirementRefs", list4(string26), { defaultValue: [] }),
    member6("InputHash", string26),
    member6("ContentHash", string26),
    member6("ProducerRunId", nullableLong),
    member6("VersionNo", long3)
  ]);
  const Tree = model3("DesignPlanTree", [member6("Revision", Revision), member6("Nodes", list4(Node2))], true);
  return { Contract, Generation, NestedWorkflowResult, OperationRecord, Execution, Revision, Node: Node2, Tree };
}

// dist/core/native-resource-baseline-models.js
function createNativeResourceBaseline(values3, clock) {
  const capturedAt = clock.UtcNow();
  return { ApplicationSection: null, FormatVersion: "1.0", CapturedAt: capturedAt, ...values3 };
}
function createNativeResourceBaselineRefJsonType(designObjectRefType) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.DesignPlans.ResourceBaselineRef", constructorParameters: true, members: [
    { name: "OwnerRevisionId", type: { kind: "string" } },
    { name: "BaselineId", type: { kind: "string" } },
    { name: "ResourceRef", type: designObjectRefType },
    { name: "ContentHash", type: { kind: "string" } }
  ] };
}
function createNativeResourceBaselineJsonType(designObjectRefType, capturedAtDefault) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.DesignPlans.ResourceBaseline", constructorParameters: false, members: [
    { name: "BaselineId", type: { kind: "string" }, required: true },
    { name: "ResourceRef", type: designObjectRefType, required: true },
    { name: "ApplicationSection", type: { kind: "string" } },
    { name: "TenantId", type: { kind: "int64" }, required: true },
    { name: "ChatId", type: { kind: "int64" }, required: true },
    { name: "AppId", type: { kind: "int32" }, required: true },
    { name: "ListSetId", type: { kind: "string" }, required: true },
    { name: "FormatVersion", type: { kind: "string" }, defaultValue: "1.0" },
    { name: "CapturedAt", type: { kind: "date-time-offset" }, defaultValue: capturedAtDefault },
    { name: "Definition", type: { kind: "json-element" }, required: true },
    { name: "ContentHash", type: { kind: "string" }, required: true }
  ] };
}

// dist/core/native-resource-baseline.js
var nativeResourceBaselineMaxDefinitionBytes = 4 * 1024 * 1024;
var nativeResourceBaselineMaxPlanDefinitionBytes = 16 * 1024 * 1024;
function invalid22(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeAppSettingsDomain = class {
  Section;
  constructor(Section) {
    this.Section = Section;
  }
};
var NativeAppSettingsPlanCatalog = class {
  static All = ["app-info", "layout", "styles", "user-groups", "metadata", "tags"].map((section) => new NativeAppSettingsDomain(section));
  static FindNode(node3, query) {
    return query.SingleOrDefault(this.All, (domain) => nativeListObject(node3).Kind === `app-${nativeListObject(domain).Section ?? ""}-plan` && node3.PlannerAgentType === "AppPlanAgent");
  }
  static ConfigurationSection(node3, query) {
    return this.FindNode(node3, query)?.Section ?? null;
  }
};
var NativeResourceBaselineIntegrity = class _NativeResourceBaselineIntegrity {
  WritePrimitives;
  static MaxDefinitionBytes = nativeResourceBaselineMaxDefinitionBytes;
  static MaxPlanDefinitionBytes = nativeResourceBaselineMaxPlanDefinitionBytes;
  constructor(WritePrimitives) {
    this.WritePrimitives = WritePrimitives;
  }
  Hash(definition2) {
    const bytes = this.CanonicalBytes(definition2);
    const text58 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    return contentDigest(text58);
  }
  CanonicalBytes(definition2) {
    const stream = this.WritePrimitives.CreateMemoryStream();
    try {
      const writer = this.WritePrimitives.CreateDefaultUtf8JsonWriter(stream);
      try {
        this.Write(writer, definition2);
      } finally {
        writer?.Dispose();
      }
      return nativeListObject(stream).ToArray();
    } finally {
      stream?.Dispose();
    }
  }
  Write(writer, value3) {
    if (value3.valueKind === "Object") {
      nativeListObject(writer).WriteStartObject();
      const properties3 = [...value3.enumerateObject()].map((property7, index3) => ({ property: property7, key: property7.name, index: index3 }));
      properties3.sort((left, right) => left.key < right.key ? -1 : left.key > right.key ? 1 : left.index - right.index);
      for (const { property: property7 } of properties3) {
        writer.WritePropertyName(property7.name);
        this.Write(writer, property7.value);
      }
      writer.WriteEndObject();
    } else if (value3.valueKind === "Array") {
      nativeListObject(writer).WriteStartArray();
      for (const item3 of value3.enumerateArray())
        this.Write(writer, item3);
      writer.WriteEndArray();
    } else
      nativeListObject(writer).WriteElement(value3);
  }
  Validate(tree, query) {
    let size = 0n;
    const ids = /* @__PURE__ */ new Set();
    for (const value3 of nativeListObject(nativeListObject(tree).Revision).Baselines ?? []) {
      const baseline = nativeListObject(value3), id11 = baseline.BaselineId, unique3 = !ids.has(id11);
      ids.add(id11);
      if (!unique3 || isBuilderWhitespace(baseline.BaselineId ?? "") || baseline.TenantId !== nativeListObject(tree.Revision).TenantId || baseline.ChatId !== nativeListObject(tree.Revision).ChatId || baseline.AppId < 0 || isBuilderWhitespace(baseline.ListSetId ?? "") || isBuilderWhitespace(nativeListObject(baseline.ResourceRef).Kind ?? "") || isBuilderWhitespace(nativeListObject(baseline.ResourceRef).Id ?? "") || baseline.FormatVersion !== "1.0" || baseline.Definition.valueKind !== "Object")
        invalid22("Invalid resource baseline identity or scope.");
      const bytes = this.CanonicalBytes(baseline.Definition).length;
      if (bytes > _NativeResourceBaselineIntegrity.MaxDefinitionBytes || (size += BigInt(bytes)) > BigInt(_NativeResourceBaselineIntegrity.MaxPlanDefinitionBytes))
        invalid22("Resource baseline size limit exceeded.");
      if (baseline.ContentHash !== this.Hash(baseline.Definition))
        invalid22("Resource baseline content hash mismatch.");
    }
    for (const value3 of nativeListObject(tree.Nodes)) {
      const node3 = nativeListObject(value3), reference = nativeListObject(node3.Contract).Baseline;
      if (reference === null)
        continue;
      const target6 = nativeListObject(node3.Contract).TargetRef ?? (node3.ParentNodeId === null ? nativeListObject(tree.Revision).TargetRef : null);
      if (!nativeDesignObjectRefEquals(reference.ResourceRef, target6) || isBuilderWhitespace(reference.OwnerRevisionId ?? "") || isBuilderWhitespace(reference.BaselineId ?? "") || isBuilderWhitespace(reference.ContentHash ?? ""))
        invalid22("The baseline reference does not match the plan target.");
      if (reference.OwnerRevisionId === nativeListObject(tree.Revision).RevisionId) {
        const baselines = nativeListObject(tree.Revision).Baselines;
        const baseline = baselines === null ? null : query.SingleOrDefault(baselines, (item3) => nativeListObject(item3).BaselineId === reference.BaselineId);
        if (baseline === null || !nativeDesignObjectRefEquals(baseline.ResourceRef, reference.ResourceRef) || baseline.ContentHash !== reference.ContentHash || baseline.ApplicationSection !== NativeAppSettingsPlanCatalog.ConfigurationSection(node3, query))
          invalid22("The local baseline reference is unavailable or invalid.");
      }
    }
  }
};
function hashNativeResourceBaselineDefinition(definition2, primitives) {
  return new NativeResourceBaselineIntegrity(primitives).Hash(definition2);
}

// dist/core/domains/dashboard-page/native-designer-scope.js
var nativeDashboardDesignerScopeJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DashboardDesignerScope", constructorParameters: true, members: [
  { name: "DashboardID", jsonName: "dashboardID", type: { kind: "string" } },
  { name: "Frames", jsonName: "frames", type: nativeContextFramesJsonType }
] };
function readNativeDashboardDesignerScopeData(json6) {
  return deserializeNativeJson(json6, nativeDashboardDesignerScopeJsonType, "context");
}
function writeNativeDashboardDesignerScopeData(value3) {
  return serializeNativeJson(value3, nativeDashboardDesignerScopeJsonType, "context");
}

// dist/core/domains/list/native-object-confirmation.js
function orderNativeListViewsByDefault(source3) {
  const values3 = [...nativeListEnumerable(source3)];
  return values3.map((view3, order) => ({ view: view3, order, isDefault: nativeListObject(view3).IsDefault })).sort((left, right) => Number(right.isDefault) - Number(left.isDefault) || left.order - right.order).map((value3) => value3.view);
}
function confirmedNativeListView(view3, state2) {
  const key2 = "view:" + (nativeListObject(view3).LayoutId ?? "");
  if (nativeListObject(nativeListObject(state2).PendingObjectWrites).has(key2) || !nativeListObject(state2.ObjectWrites).has(key2))
    return null;
  const saved = nativeListObject(state2.ObjectWrites).get(key2);
  if (saved === writeNativeDataListLayoutDefinition(view3))
    return view3;
  const writeView = withNativeDefaultViewTitle(view3);
  return saved === writeNativeDataListLayoutDefinition(writeView) ? writeView : null;
}
function dictionary2(values3, key2, type3) {
  const entries2 = nativeListEnumerable(values3), result3 = new NativeJsonDictionary(type3);
  for (const value3 of entries2) {
    const item3 = nativeListObject(value3);
    result3.add(key2(item3), item3);
  }
  return result3;
}
function createNativeListNotificationIndexEntry(item3) {
  return {
    NotificationId: nativeListObject(item3).ID.toString(),
    Title: item3.Title,
    MappingId: item3.CategoryID !== null && item3.CategoryID > 0n ? item3.CategoryID.toString() : null,
    Type: item3.Type,
    SendType: item3.SendType,
    Status: item3.Status
  };
}
function updateNativeListObjectIndex(index3, definition2, state2, serialization) {
  const confirmed = (key2, serialize) => !nativeListObject(nativeListObject(state2).PendingObjectWrites).has(key2) && nativeListObject(state2.ObjectWrites).has(key2) && nativeListObject(state2.ObjectWrites).get(key2) === serialize();
  const deleted = (kind3, id11) => anyNativeListSequence(nativeListObject(state2).DeletedObjects, (item3) => nativeListObject(item3).Kind === kind3 && nativeListObject(item3).ObjectId === id11);
  const views2 = dictionary2(nativeListObject(index3).Views, (item3) => item3.LayoutId, nativeDataListMetadataJsonTypes.DataListViewIndexEntry);
  const forms = dictionary2(index3.Forms, (item3) => item3.LayoutId, nativeDataListMetadataJsonTypes.DataListFormIndexEntry);
  const notifications = dictionary2(index3.Notifications, (item3) => item3.NotificationId, nativeDataListMetadataJsonTypes.DataListNotificationIndexEntry);
  const workflows = dictionary2(index3.Workflows, (item3) => item3.MappingId, nativeDataListMetadataJsonTypes.DataListWorkflowIndexEntry);
  const publicForms = dictionary2(index3.PublicForms, (item3) => item3.PublicFormId, nativeDataListMetadataJsonTypes.DataListPublicFormIndexEntry);
  for (const value3 of orderNativeListViewsByDefault(nativeListObject(definition2).Layouts)) {
    const view3 = nativeListObject(value3), savedView = confirmedNativeListView(view3, state2);
    if (savedView === null)
      continue;
    if (view3.IsDefault)
      for (const id11 of [...views2.keys()])
        views2.set(id11, { ...views2.getItem(id11), IsDefault: false });
    views2.set(view3.LayoutId, nativeDataListViewIndexFromLayouts([savedView])[0]);
  }
  for (const value3 of filterSequence(definition2.Forms, (item3) => confirmed("form:" + (nativeListObject(item3).LayoutId ?? ""), () => writeNativeDataListLayoutDefinition(item3)))) {
    const form4 = nativeListObject(value3);
    forms.set(form4.LayoutId, { LayoutId: form4.LayoutId, Title: form4.Title });
  }
  for (const value3 of nativeListObject(definition2.ListFlowMappings)) {
    const mapping2 = nativeListObject(value3), workflow4 = singleNativeListSequence(definition2.Workflows, (item3) => nativeListObject(item3).Key === mapping2.DefKey);
    const triggers = [...filterSequence(definition2.Notifications, (item3) => nativeListObject(item3).CategoryID === mapping2.ID)], id11 = mapping2.ID.toString();
    if (!confirmed("workflow:" + id11, () => serialization.SerializeContextWorkflowBundle({ Workflow: nativeListObject(workflow4), Mapping: mapping2, Triggers: triggers })))
      continue;
    workflows.set(id11, { MappingId: id11, WorkflowId: nativeListObject(workflow4).Id, WorkflowKey: nativeListObject(workflow4).Key, Title: mapping2.Title });
    for (const value4 of triggers) {
      const trigger = nativeListObject(value4);
      notifications.set(trigger.ID.toString(), createNativeListNotificationIndexEntry(trigger));
    }
  }
  for (const value3 of nativeListObject(definition2.Notifications)) {
    const notification3 = nativeListObject(value3), id11 = notification3.ID.toString();
    if (confirmed("notification:" + id11, () => writeNativeListOwnedJson(notification3, "ListRemindRuleInfo")))
      notifications.set(id11, createNativeListNotificationIndexEntry(notification3));
  }
  for (const value3 of nativeListObject(definition2.PublicForms)) {
    const form4 = nativeListObject(value3), id11 = form4.ID.toString();
    if (confirmed("publicForm:" + id11, () => writeNativeListOwnedJson(form4, "DataListPublicFormInfo")))
      publicForms.set(id11, { PublicFormId: id11, Name: form4.Name });
  }
  return {
    Views: [...filterSequence(views2.values(), (item3) => !deleted(NativeDataListObjectKind.View, item3.LayoutId))],
    Forms: [...filterSequence(forms.values(), (item3) => !deleted(NativeDataListObjectKind.Form, item3.LayoutId))],
    Notifications: [...filterSequence(notifications.values(), (item3) => !deleted(NativeDataListObjectKind.Notification, item3.NotificationId) && (item3.MappingId === null || !deleted(NativeDataListObjectKind.WorkflowBundle, item3.MappingId)))],
    Workflows: [...filterSequence(workflows.values(), (item3) => !deleted(NativeDataListObjectKind.WorkflowBundle, item3.MappingId))],
    PublicForms: [...filterSequence(publicForms.values(), (item3) => !deleted(NativeDataListObjectKind.PublicForm, item3.PublicFormId))]
  };
}

// dist/core/domains/form/native-property-schema.js
var nativeFormPropertySchemaDiscoveryInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "properties": {\n    "paths": {\n      "type": "array",\n      "maxItems": 5,\n      "items": { "type": "string", "minLength": 1 },\n      "description": "Optional JSON Pointer paths returned by a previous call. Omit to enumerate every root property in the selected schema."\n    },\n    "depth": {\n      "type": "integer",\n      "minimum": 1,\n      "maximum": 3,\n      "default": 2,\n      "description": "How many nested group levels to include below each returned property."\n    }\n  }\n}';
var nativeFormPropertyChangeJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Form.FormSetPropertiesTool+FormPropertyChange",
  constructorParameters: true,
  members: [
    { name: "Path", type: { kind: "string" } },
    { name: "Value", type: { kind: "json-element", nullable: true } },
    { name: "Requirement", type: { kind: "string" } },
    { name: "AgentType", type: { kind: "string" }, defaultValue: null },
    { name: "FormulaDirectSource", type: { kind: "json-element", nullable: true }, defaultValue: null },
    { name: "IsDirectFormula", type: { kind: "boolean" }, defaultValue: false }
  ]
};
var nativeFormPropertyContinuationStateJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Form.FormSetPropertiesTool+FormPropertyContinuationState",
  constructorParameters: true,
  members: [{ name: "Changes", type: { kind: "array", element: nativeFormPropertyChangeJsonType } }]
};
function readNativeFormPropertyContinuationState(value3) {
  return deserializeNativeJson(value3.getRawText(), nativeFormPropertyContinuationStateJsonType, "context");
}
function argument20(message2, parameter) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter === void 0 ? "" : ` (Parameter '${parameter}')`), null, parameter ?? null);
}
function readOptionalString(node3) {
  if (!(node3 instanceof NativeJsonDomValue))
    return null;
  const value3 = node3.tryGetValue(nativeJsonDomTypes.string);
  return value3.success ? value3.value : null;
}
var NativeFormPropertySchemaCore = class {
  static SchemaDiscoveryInputSchema = nativeFormPropertySchemaDiscoveryInputSchemaJson;
  static BuildOverview(schema4, depth = 2) {
    const root2 = this.GetRootDefinitions(schema4), result3 = new NativeJsonDomArray(void 0, void 0, schema4.hashContext);
    for (const [name, definition2] of root2)
      if (definition2 instanceof NativeJsonDomObject)
        result3.add(this.ToGuideEntry(NativeFormJsonPointer.Combine("", name), definition2, depth));
    return result3;
  }
  static BuildChildren(schema4, paths3, depth = 1) {
    const result3 = new NativeJsonDomArray(void 0, void 0, schema4?.hashContext);
    for (const path of nativeListObject(paths3)) {
      const group4 = this.ResolveDefinition(schema4, path), children3 = group4.get("properties");
      if (!(children3 instanceof NativeJsonDomObject)) {
        result3.add(this.ToGuideEntry(path, group4, depth));
        continue;
      }
      for (const [name, child2] of children3)
        if (child2 instanceof NativeJsonDomObject)
          result3.add(this.ToGuideEntry(NativeFormJsonPointer.Combine(path, name), child2, Math.max(0, depth - 1 | 0)));
    }
    return result3;
  }
  static GetPropertyDefinition(schema4, path) {
    return this.ResolveDefinition(schema4, path);
  }
  static ReadCurrentValues(schema4, definition2, paths3, currentCulture) {
    const result3 = new NativeJsonDomArray(void 0, void 0, definition2?.hashContext), seen = /* @__PURE__ */ new Set();
    for (const path of nativeListObject(paths3)) {
      if (path === null || isBuilderWhitespace(path))
        argument20("Form property paths must be non-empty.", "paths");
      if (seen.has(path))
        argument20(`Duplicate form property path '${path}'.`, "paths");
      seen.add(path);
      const property7 = this.ResolveDefinition(schema4, path);
      if (property7.get("properties") instanceof NativeJsonDomObject)
        argument20(`Form property path '${path}' is a group. Use a leaf path returned by form_get_schema.`, "paths");
      const value3 = NativeFormJsonPointer.Get(definition2, path, currentCulture), entry = new NativeJsonDomObject(void 0, void 0, result3.hashContext);
      entry.set("path", NativeJsonDomValue.create(path, nativeJsonDomTypes.string, void 0, entry.hashContext));
      entry.set("exists", NativeJsonDomValue.create(value3 !== null, nativeJsonDomTypes.boolean, void 0, entry.hashContext));
      entry.set("value", value3?.deepClone() ?? null);
      result3.add(entry);
    }
    return result3;
  }
  static GetAgentType(change, definition2) {
    const isFormula = nativeListObject(definition2).get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true;
    const isCode = definition2.get("isCode")?.getValue(nativeJsonDomTypes.boolean) === true;
    if (isFormula === isCode)
      argument20(`Form property '${nativeListObject(change).Path ?? ""}' must declare exactly one of isFormula or isCode.`);
    const requirement = nativeListObject(change).Requirement;
    if (requirement === null || isBuilderWhitespace(requirement))
      argument20(`Form property '${change.Path ?? ""}' requires a non-empty Agent requirement.`);
    return isCode ? "FrontendCustomCodeAgent" : "WorkflowFormulaAgent";
  }
  static ToGuideEntry(path, definition2, nestedDepth = 0) {
    const entry = new NativeJsonDomObject(void 0, void 0, definition2?.hashContext);
    entry.set("path", NativeJsonDomValue.create(path, nativeJsonDomTypes.string, void 0, entry.hashContext));
    const children3 = nativeListObject(definition2).get("properties");
    if (children3 instanceof NativeJsonDomObject) {
      entry.set("kind", NativeJsonDomValue.create("group", nativeJsonDomTypes.string, void 0, entry.hashContext));
      const childPaths = new NativeJsonDomArray(void 0, void 0, entry.hashContext);
      for (const [key2] of children3)
        childPaths.add(NativeJsonDomValue.create(NativeFormJsonPointer.Combine(path, key2), nativeJsonDomTypes.string, void 0, entry.hashContext));
      entry.set("childPaths", childPaths);
      if (nestedDepth > 0) {
        const childEntries = new NativeJsonDomArray(void 0, void 0, entry.hashContext);
        for (const [name, child2] of children3)
          if (child2 instanceof NativeJsonDomObject)
            childEntries.add(this.ToGuideEntry(NativeFormJsonPointer.Combine(path, name), child2, nestedDepth - 1));
        entry.set("children", childEntries);
      }
      return entry;
    }
    entry.set("kind", NativeJsonDomValue.create("property", nativeJsonDomTypes.string, void 0, entry.hashContext));
    const optionalString4 = (name) => readOptionalString(definition2.get(name));
    if (!isBuilderWhitespace(optionalString4("valueType") ?? ""))
      entry.set("type", NativeJsonDomValue.create(optionalString4("valueType"), nativeJsonDomTypes.string, void 0, entry.hashContext));
    if (definition2.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true)
      entry.set("isFormula", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, entry.hashContext));
    if (definition2.get("isCode")?.getValue(nativeJsonDomTypes.boolean) === true)
      entry.set("isCode", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, entry.hashContext));
    for (const [key2, marker2] of readNativeControlSchemaMarkers(definition2))
      entry.set(key2, marker2?.deepClone() ?? null);
    if (!isBuilderWhitespace(optionalString4("description") ?? ""))
      entry.set("description", NativeJsonDomValue.create(optionalString4("description"), nativeJsonDomTypes.string, void 0, entry.hashContext));
    if (definition2.get("allowDevice")?.getValue(nativeJsonDomTypes.boolean) === true)
      entry.set("allowDevice", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, entry.hashContext));
    const values3 = definition2.get("enum");
    if (values3 !== null)
      entry.set("allowedValues", values3.deepClone());
    for (const contract3 of ["validateDeviceSlots", "responsiveValueSchema", "validationSchema", "acceptedValueTypes", "items", "validateItems"]) {
      const value3 = definition2.get(contract3);
      if (value3 !== null)
        entry.set(contract3, value3.deepClone());
    }
    return entry;
  }
  static ResolveDefinition(schema4, pointer2) {
    const segments2 = NativeFormJsonPointer.Parse(pointer2);
    let current = this.GetRootDefinitions(schema4);
    for (const segment of segments2) {
      const properties3 = current.get("properties")?.asObject(), next = current.get(segment) ?? properties3?.get(segment);
      current = next?.asObject() ?? argument20(`Unknown form property path '${pointer2 ?? ""}'.`, "pointer");
    }
    return current;
  }
  static GetRootDefinitions(schema4) {
    const root2 = nativeListObject(schema4).get("configurations")?.asObject() ?? schema4.get("properties")?.asObject();
    if (root2 === void 0)
      throw new NativeChildRuntimeError("InvalidDataException", "Form schema must contain configurations or properties.");
    return root2;
  }
};

// dist/core/domains/list/native-definition-deletion.js
function nativeListDeletionScalar(node3) {
  if (!(node3 instanceof NativeJsonDomValue))
    return "";
  const text58 = node3.tryGetValue("System.String");
  return text58.success ? text58.value ?? "" : node3.toJsonString();
}
function nativeListDeletionText(node3, property7) {
  return node3 instanceof NativeJsonDomObject ? nativeListDeletionScalar(node3.get(property7)) : "";
}
function isNativeListDeletionColumn(node3, aliases4) {
  return node3 instanceof NativeJsonDomValue ? nativeListObject(aliases4).has(nativeListDeletionScalar(node3)) : nativeListObject(aliases4).has(nativeListDeletionText(node3, "FieldName")) || aliases4.has(nativeListDeletionText(node3, "SortName"));
}
function nativeListDeletionAliases(fields2) {
  const result3 = /* @__PURE__ */ new Set();
  for (const value3 of nativeListEnumerable(fields2)) {
    const field3 = nativeListObject(value3);
    for (const alias2 of [field3.FieldId, field3.FieldName, field3.InternalName, isBuilderWhitespace(field3.FieldName ?? "") ? null : "field_" + field3.FieldName])
      if (!isBuilderWhitespace(alias2 ?? ""))
        result3.add(alias2);
  }
  return result3;
}
function hasNativeListDeletionForeignList(node3, listId) {
  if (node3 instanceof NativeJsonDomObject)
    return anyNativeListSequence(node3, ([key2, value3]) => {
      if (ordinalIgnoreCaseKey(key2) === ordinalIgnoreCaseKey("listid")) {
        const id11 = nativeListDeletionScalar(value3);
        if (id11.length > 0 && id11 !== listId)
          return true;
      }
      return hasNativeListDeletionForeignList(value3, listId);
    });
  return node3 instanceof NativeJsonDomArray && anyNativeListSequence(node3, (value3) => hasNativeListDeletionForeignList(value3, listId));
}
function requireNativeListDeletionArray(obj5, property7) {
  const node3 = nativeListObject(obj5).get(property7);
  if (node3 instanceof NativeJsonDomArray)
    return node3;
  throw new NativeChildRuntimeError("InvalidDataException", `List definition '${property7}' must be an array.`);
}
function nativeListDeletionMarkdownIdentity(value3) {
  if (value3.valueKind !== "Object")
    return "";
  for (const key2 of ["FieldID", "LayoutID", "ID", "id"]) {
    const id11 = value3.tryGetProperty(key2);
    if (id11 !== void 0)
      return " (`" + key2 + ": " + id11.toString().replaceAll("|", "&#124;") + "`)";
  }
  return "";
}
function nativeListDeletionImpactMarkdown(plan, language) {
  const chinese = ordinalIgnoreCaseKey(nativeListObject(language).slice(0, 2)) === ordinalIgnoreCaseKey("zh");
  let effect = chinese ? "移除当前列表定义中的对象和引用，保留业务记录本身。" : "Removes current-list definition objects and references while retaining the business records themselves.";
  if (anyNativeListSequence(nativeListObject(plan).Targets, (target6) => nativeListObject(target6).Kind === NativeDataListDeletionKind.Field))
    effect += chinese ? "删除字段时会移除对应存储列及该列的值。" : " Deleting a field removes its storage column and the values in that column.";
  const rows5 = [...mapNativeListSequence(plan.Changes, (value3) => {
    const change = nativeListObject(value3);
    return "| `" + nativeListObject(change.Path).replaceAll("|", "&#124;") + "` | " + (change.Description ?? "") + nativeListDeletionMarkdownIdentity(change.Before) + (change.After === null ? "" : " → " + change.After.getRawText()) + " |";
  })].join("\n");
  const replacements = plan.FieldReplacements;
  return (chinese ? "\n\n## 已核对的定义删除与级联\n\n" + effect + "\n\n| 准确路径 | 变更 |\n| --- | --- |\n" : "\n\n## Verified definition deletions and cascade\n\n" + effect + "\n\n| Exact path | Change |\n| --- | --- |\n") + rows5 + (replacements === null || replacements.length === 0 ? "" : (chinese ? "\n\n字段替换：新字段及公式准备完成后，先确认旧字段删除，再创建新字段并恢复视图和表单绑定。\n" : "\n\nField replacements: prepare fields and formulas, confirm deletion before creation, then restore view/form bindings.\n") + [...mapNativeListSequence(plan.FieldReplacements, (value3) => {
    const item3 = nativeListObject(value3);
    return "- `" + (item3.OldFieldId ?? "") + "` → `" + (item3.NewInternalName ?? "") + "`";
  })].join("\n")) + (nativeListObject(plan.AdditionalChanges).length === 0 ? chinese ? "\n\n除此之外不修改列表配置。" : "\n\nNo other list configuration changes." : (chinese ? "\n\n同时批准的其他原始需求：\n\n" : "\n\nOther approved original requests:\n\n") + [...mapNativeListSequence(plan.AdditionalChanges, (change) => "- " + (change ?? ""))].join("\n"));
}

// dist/core/domains/list/native-object-equivalence.js
var NativeListObjectEquivalence = class {
  Integrity;
  Primitives;
  constructor(Integrity, Primitives) {
    this.Integrity = Integrity;
    this.Primitives = Primitives;
  }
  Normalize(value3) {
    const fields2 = this.Primitives.AsFieldDefinitionEnumerable(value3);
    if (fields2 === null)
      return value3;
    const buffered = [...fields2], ordered2 = buffered.map((field3, index3) => ({ field: field3, key: nativeListObject(field3).FieldId, index: index3 }));
    ordered2.sort((left, right) => left.key === right.key ? left.index - right.index : left.key === null ? -1 : right.key === null ? 1 : left.key < right.key ? -1 : 1);
    return this.Primitives.CreateFieldDefinitionArray(ordered2.map((item3) => item3.field));
  }
  Equivalent(left, right) {
    return this.Integrity.Hash(this.Primitives.SerializeContextRuntimeObjectToElement(this.Normalize(left))) === this.Integrity.Hash(this.Primitives.SerializeContextRuntimeObjectToElement(this.Normalize(right)));
  }
};

// dist/core/domains/workflow/native-expression-intent.js
var nativeWorkflowExpressionIntentJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.WorkflowExpressionIntent", constructorParameters: true, members: [
  { name: "Usage", type: { kind: "string" } },
  { name: "InsertionContext", type: { kind: "json-element", nullable: true } },
  { name: "References", type: { kind: "array", element: { kind: "json-element" } } },
  { name: "ExpressionMode", type: { kind: "string" }, constructorParameter: false }
] };
function normalizeNativeWorkflowExpressionMode(source3, casing) {
  const mode = source3 === null ? "" : lowerNativeUriInvariant(trimBuilderWhitespace(source3), casing);
  if (mode === "" || mode === "flow")
    return "flow";
  if (mode === "email")
    return "email";
  throw new NativeChildRuntimeError("ArgumentException", "ExpressionMode must be empty, 'flow', or 'email'. (Parameter 'source')", null, "source");
}
function getNativeAuthoritativeExpressionMode(intent3, casing) {
  if (intent3.valueKind !== "Object")
    return null;
  const mode = intent3.tryGetProperty("expressionMode");
  return mode?.valueKind === "String" ? normalizeNativeWorkflowExpressionMode(mode.getString(), casing) : null;
}
function getNativeWorkflowExpressionMode(intent3, casing) {
  return getNativeAuthoritativeExpressionMode(intent3, casing) ?? "flow";
}
function parseNativeWorkflowExpressionIntent(source3, casing) {
  if (source3.valueKind === "String") {
    const usage2 = source3.getString();
    if (isBuilderWhitespace(usage2 ?? ""))
      throw new NativeChildRuntimeError("ArgumentException", "Expression intent must be a non-empty string. (Parameter 'source')", null, "source");
    return { Usage: usage2, InsertionContext: null, References: [], ExpressionMode: null };
  }
  if (source3.valueKind !== "Object")
    throw new NativeChildRuntimeError("ArgumentException", "Expression intent must be a string or legacy object. (Parameter 'source')", null, "source");
  const readString5 = (name) => {
    const value3 = source3.tryGetProperty(name);
    return value3?.valueKind === "String" ? value3.getString() : null;
  };
  const usage = readString5("usage"), requirement = readString5("requirement"), mode = getNativeAuthoritativeExpressionMode(source3, casing);
  const insertion = source3.tryGetProperty("insertionContext"), initial = insertion?.valueKind === "Object" ? insertion.clone() : null;
  const reference = source3.tryGetProperty("references"), references2 = [];
  if (reference?.valueKind === "Array")
    for (const value3 of reference.enumerateArray())
      references2.push(value3.clone());
  return { Usage: usage ?? requirement, InsertionContext: initial, References: references2, ExpressionMode: mode };
}

// dist/core/domains/workflow/native-expression-reference-html.js
var dataOptions = { ...resolveNativeJsonSerializerPolicy("default"), encoder: "unsafe-relaxed" };
function buildNativeExpressionReferenceJson(reference, primitives) {
  const node3 = new NativeJsonDomObject(void 0, void 0, primitives.HashContext);
  const text58 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, primitives.HashContext);
  node3.add("type", text58(reference.getProperty("type").getString()));
  const param = reference.tryGetProperty("param");
  if (param !== void 0) {
    const value3 = new NativeJsonDomObject(void 0, void 0, primitives.HashContext), id11 = param.tryGetProperty("id");
    if (id11 !== void 0)
      value3.add("id", text58(id11.valueKind === "Object" ? "$" + buildNativeExpressionReferenceJson(id11, primitives) : id11.getString()));
    for (const name of ["categoryId", "defid"]) {
      const property7 = param.tryGetProperty(name);
      if (property7 !== void 0)
        value3.add(name, text58(property7.getString()));
    }
    node3.add("param", value3);
  }
  const prop = reference.tryGetProperty("prop");
  if (prop !== void 0)
    node3.add("prop", text58(prop.getString()));
  return node3.toJsonString(dataOptions);
}
function nativeExpressionReferenceKey(reference, primitives) {
  return buildNativeExpressionReferenceJson(reference, primitives) + "" + (reference.getProperty("label").getString() ?? "");
}
function serializeNativeExpressionReferenceHtml(reference, primitives) {
  const label = reference.getProperty("label").getString();
  const data2 = reference.tryGetProperty("type") !== void 0 ? "$" + buildNativeExpressionReferenceJson(reference, primitives) : reference.getProperty("value").getString();
  return '<input type="button" data="' + (primitives.HtmlEncode(data2) ?? "") + '" expr="__" tabindex="-1" value="' + (primitives.HtmlEncode(label) ?? "") + '">';
}

// dist/core/domains/workflow/native-expression-rich-text.js
var tableStyle = "width: 100%; border-collapse: collapse; margin: 8px 0px;";
var headerSuffix = " background-color: rgb(245, 245, 245); font-weight: bold;";
function argument21(message2, parameter) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + ` (Parameter '${parameter}')`, null, parameter);
}
function nonNull(value3) {
  if (value3 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return value3;
}
function getInt323(value3) {
  const number3 = tryNativeListJsonInteger(value3, "System.Int32");
  if (number3 === null)
    throw new NativeJsonValueError("FormatException", "One of the identified items was in an invalid format.", nativeJsonAssemblyExceptionSource);
  return number3;
}
function normalizeNativeExpressionRichTextColor(color2, primitives) {
  const value3 = nonNull(color2);
  if (!value3.startsWith("#"))
    return value3;
  const red = primitives.ConvertToInt32FromBase(primitives.Substring(value3, 1, 2), 16), green = primitives.ConvertToInt32FromBase(primitives.Substring(value3, 3, 2), 16), blue = primitives.ConvertToInt32FromBase(primitives.Substring(value3, 5, 2), 16);
  return `rgb(${primitives.FormatCurrentCultureInt64(BigInt(red))}, ${primitives.FormatCurrentCultureInt64(BigInt(green))}, ${primitives.FormatCurrentCultureInt64(BigInt(blue))})`;
}
function* enumerateObjects(value3) {
  if (value3.valueKind === "Object") {
    yield value3;
    for (const property7 of value3.enumerateObject())
      yield* enumerateObjects(property7.value);
  } else if (value3.valueKind === "Array")
    for (const item3 of value3.enumerateArray())
      yield* enumerateObjects(item3);
}
function* enumerateNativeExpressionRichTextReferences(document) {
  for (const value3 of enumerateObjects(document)) {
    let type3 = value3.tryGetProperty("type");
    if (type3 !== void 0 && ["reference", "constant"].includes(type3.getString() ?? "")) {
      const reference = value3.tryGetProperty("value");
      if (reference?.valueKind === "Object") {
        yield reference;
        continue;
      }
    }
    type3 = value3.tryGetProperty("type");
    if (type3 !== void 0 && type3.getString() === "link") {
      const href = value3.tryGetProperty("href");
      if (href?.valueKind === "Object")
        yield href;
    }
  }
}
function markStart2(mark, primitives) {
  switch (mark.getProperty("type").getString()) {
    case "bold":
      return "<strong>";
    case "italic":
      return "<em>";
    case "underline":
      return "<u>";
    case "strike":
      return "<s>";
    case "inlineCode":
      return '<code class="akrt-inline-code">';
    case "textColor":
      return '<span style="color: ' + (primitives.HtmlEncode(normalizeNativeExpressionRichTextColor(mark.getProperty("color").getString(), primitives)) ?? "") + ';">';
    case "highlight": {
      const color2 = mark.getProperty("color").getString();
      return '<mark data-color="' + (primitives.HtmlEncode(color2) ?? "") + '" style="background-color: ' + (primitives.HtmlEncode(normalizeNativeExpressionRichTextColor(color2, primitives)) ?? "") + '; color: inherit;">';
    }
    case "link": {
      const href = mark.getProperty("href"), target6 = href.valueKind === "Object" ? primitives.HtmlDecode(serializeNativeExpressionReferenceHtml(href, primitives)) : href.getString();
      return '<a target="_blank" rel="noopener noreferrer" href="' + (primitives.HtmlEncode(target6) ?? "") + '">';
    }
    default:
      return "";
  }
}
function markEnd2(mark) {
  switch (mark.getProperty("type").getString()) {
    case "bold":
      return "</strong>";
    case "italic":
      return "</em>";
    case "underline":
      return "</u>";
    case "strike":
      return "</s>";
    case "inlineCode":
      return "</code>";
    case "textColor":
      return "</span>";
    case "highlight":
      return "</mark>";
    case "link":
      return "</a>";
    default:
      return "";
  }
}
function inlines2(children3, primitives) {
  let html = "";
  for (const child2 of children3.enumerateArray()) {
    const type3 = child2.getProperty("type").getString();
    if (type3 === "lineBreak") {
      html += "<br>";
      continue;
    }
    const array19 = child2.tryGetProperty("marks"), marks = array19 === void 0 ? [] : [...array19.enumerateArray()];
    for (const mark of marks)
      html += markStart2(mark, primitives);
    if (type3 === "text")
      html += primitives.HtmlEncode(child2.getProperty("value").getString()) ?? "";
    else if (type3 === "reference" || type3 === "constant")
      html += serializeNativeExpressionReferenceHtml(child2.getProperty("value"), primitives);
    else
      argument21("Unsupported email rich-text inline node.", "children");
    for (let index3 = marks.length - 1; index3 >= 0; index3--)
      html += markEnd2(marks[index3]);
  }
  return html;
}
function paragraphStyle(paragraph4, primitives) {
  let style = "";
  const align = paragraph4.tryGetProperty("align");
  if (align !== void 0)
    style += "text-align: " + (align.getString() ?? "") + ";";
  const indent = paragraph4.tryGetProperty("indent");
  if (indent !== void 0 && getInt323(indent) > 0) {
    if (style.length > 0)
      style += " ";
    style += "text-indent: " + primitives.FormatCurrentCultureInt64(BigInt(Math.imul(getInt323(indent), 32))) + "px;";
  }
  return style;
}
function paragraph3(value3, primitives) {
  const style = paragraphStyle(value3, primitives);
  return "<p" + (style.length > 0 ? ' style="' + style + '"' : "") + ">" + inlines2(value3.getProperty("children"), primitives) + "</p>";
}
function list5(value3, primitives) {
  const tag = value3.getProperty("type").getString() === "orderedList" ? "ol" : "ul";
  let html = "<" + tag + ">";
  for (const item3 of value3.getProperty("items").enumerateArray()) {
    html += "<li>";
    for (const child2 of item3.getProperty("children").enumerateArray())
      html += paragraph3(child2, primitives);
    html += "</li>";
  }
  return html + "</" + tag + ">";
}
function table2(value3, primitives) {
  const columns = value3.getProperty("columns"), count5 = columns.getArrayLength();
  let html = '<table style="' + tableStyle + '"><colgroup>';
  for (const column2 of columns.enumerateArray()) {
    const width = column2.tryGetProperty("width");
    html += '<col style="' + (width === void 0 ? "min-width: 25px;" : "width: " + (primitives.HtmlEncode(width.getString()) ?? "") + ";") + '">';
  }
  html += "</colgroup><tbody>";
  for (const row of value3.getProperty("rows").enumerateArray()) {
    const cells = row.getProperty("cells");
    if (cells.getArrayLength() !== count5)
      argument21("Every email table row must have exactly one cell per column.", "table");
    const isHeader = row.tryGetProperty("header"), header = isHeader !== void 0 && isHeader.getBoolean(), tag = header ? "th" : "td";
    html += "<tr>";
    const columnValues = columns.enumerateArray();
    for (const cell of cells.enumerateArray()) {
      const alignment = cell.tryGetProperty("align"), align = alignment === void 0 ? "left" : alignment.getString();
      html += "<" + tag + ' colspan="1" rowspan="1"';
      const column2 = columnValues.next().value, width = column2.tryGetProperty("width");
      if (width !== void 0 && nonNull(width.getString()).endsWith("px"))
        html += ' colwidth="' + nonNull(width.getString()).slice(0, -2) + '"';
      html += ' style="border: 1px solid rgb(221, 221, 221); padding: 8px; text-align: ' + (align ?? "") + ";";
      if (header)
        html += headerSuffix;
      html += '">' + inlines2(cell.getProperty("children"), primitives) + "</" + tag + ">";
    }
    html += "</tr>";
  }
  return html + "</tbody></table>";
}
function serializeNativeExpressionRichText(document, primitives) {
  let html = "";
  for (const block of document.getProperty("content").enumerateArray()) {
    switch (block.getProperty("type").getString()) {
      case "paragraph":
        html += paragraph3(block, primitives);
        break;
      case "unorderedList":
      case "orderedList":
        html += list5(block, primitives);
        break;
      case "table":
        html += table2(block, primitives);
        break;
      default:
        argument21("Unsupported email rich-text block.", "block");
    }
  }
  return html;
}

// dist/core/domains/workflow/native-expression-html-serializer.js
function serializeNativeWorkflowExpression(segments2, primitives, expressionMode = "flow") {
  const email2 = normalizeNativeWorkflowExpressionMode(expressionMode, primitives.InvariantTextContext) === "email";
  if (email2 && segments2.valueKind === "Object")
    return serializeNativeExpressionRichText(segments2, primitives);
  let html = "";
  for (const segment of segments2.enumerateArray()) {
    const type3 = segment.tryGetProperty("type");
    if (type3 !== void 0 && type3.getString() === "text") {
      const encoded = primitives.HtmlEncode(segment.getProperty("value").getString() ?? "");
      html += email2 ? encoded.split("\r\n").join("\n").split("\r").join("\n").split("\n").join("<br>") : encoded;
      continue;
    }
    html += serializeNativeExpressionReferenceHtml(segment, primitives);
  }
  return email2 ? "<p>" + html + "</p>" : html;
}

// dist/core/domains/permissions/native-component-permission-rules.js
var argument22 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
function required10(value3, name) {
  if (value3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  return value3;
}
var nativePermissionMemberType = (owner, name) => nativePermissionJsonTypes[owner].members.find((member8) => member8.name === name).type;
var NativeComponentPermissionRules = class _NativeComponentPermissionRules {
  Primitives;
  static MaxPrincipals = 1e3;
  static AllIdentityId = "9999999999";
  AllIdentityNumericId;
  constructor(Primitives) {
    this.Primitives = Primitives;
    this.AllIdentityNumericId = Primitives.ParseInt64Invariant(_NativeComponentPermissionRules.AllIdentityId);
  }
  PositiveID(value3) {
    const parsed = this.Primitives.TryParseInt64InvariantNone(value3);
    if (!parsed.Success || parsed.Value <= 0n || value3 !== this.Primitives.FormatInt64Invariant(parsed.Value))
      argument22("A canonical positive numeric identity is required.");
    return parsed.Value;
  }
  ValidateApplication(application4) {
    const value3 = required10(application4, "application");
    if (value3.AppID !== 30 && value3.AppID !== 41)
      argument22("Unsupported application type.");
    this.PositiveID(value3.ListSetID);
  }
  ValidateTarget(target6) {
    const value3 = required10(target6, "target");
    if (!this.Primitives.EnumIsDefined(value3.Component, nativePermissionMemberType("ComponentPermissionTarget", "Component")))
      argument22("Unsupported component type.");
    this.ValidateApplication({ AppID: value3.AppID, ListSetID: value3.ListSetID });
    this.PositiveID(value3.ID);
    if (value3.Component === "Application" && value3.ID !== value3.ListSetID)
      argument22("Application permission identity must equal ListSetID.");
    if (value3.Component === "View")
      this.PositiveID(value3.ParentListID);
    else if (value3.ParentListID !== null)
      argument22("ParentListID is only valid for a View.");
  }
  ConfigurationFor(component3) {
    let type3;
    switch (component3) {
      case "Application":
        type3 = "ApplicationRoles";
        break;
      case "DataList":
      case "DocumentLibrary":
        type3 = "ListRoles";
        break;
      case "DataReport":
      case "FormReport":
        type3 = "ReportRoles";
        break;
      case "Dashboard":
      case "View":
        type3 = "LayoutRoles";
        break;
      case "ApprovalForm":
        type3 = "WorkflowActions";
        break;
      case "CopilotDeployment":
        type3 = "DeploymentAccess";
        break;
      default:
        return argument22("Unsupported component type.");
    }
    return [type3, type3 === "ListRoles" || type3 === "ApplicationRoles" ? ["Read", "Write", "Manage"] : type3 === "ReportRoles" ? ["Read", "Manage"] : type3 === "LayoutRoles" ? ["Read"] : []];
  }
  Normalize(configuration2) {
    const value3 = required10(configuration2, "configuration");
    return this.Primitives.IsConfiguration(value3, "ListRolePermissionConfiguration") && !value3.BreakInherit ? this.Primitives.WithRecord(value3, () => ({ DirectGrants: [] })) : value3;
  }
  ValidateConfiguration(target6, configuration2) {
    this.ValidateTarget(target6);
    const value3 = this.Normalize(configuration2), [type3, roles2] = this.ConfigurationFor(nativeListObject(target6).Component);
    const grants = (values3, active) => {
      if (values3 === null || values3.length > _NativeComponentPermissionRules.MaxPrincipals || !active && values3.length !== 0)
        argument22("Provide the complete valid role membership for the selected mode.");
      const keys = this.Primitives.NewOrdinalStringSet();
      for (const grant2 of nativeListObject(values3)) {
        if (grant2 === null || !roles2.includes(grant2.Role))
          argument22("Unsupported permission role.");
        this.ValidatePrincipal(target6, nativeListObject(grant2).Principal);
        if (!this.Primitives.Add(keys, this.PrincipalKey(nativeListObject(grant2).Principal)))
          argument22("An identity can have only one role.");
        if (nativeListObject(nativeListObject(grant2).Principal).Kind === "Everyone" && nativeListObject(grant2).Role === "Manage")
          argument22("Everyone cannot receive the Manage role.");
      }
    };
    if (this.Primitives.IsConfiguration(value3, "ApplicationRolePermissionConfiguration") && type3 === "ApplicationRoles")
      grants(value3.DirectGrants, true);
    else if (this.Primitives.IsConfiguration(value3, "ListRolePermissionConfiguration") && type3 === "ListRoles")
      grants(value3.DirectGrants, value3.BreakInherit);
    else if (this.Primitives.IsConfiguration(value3, "ReportRolePermissionConfiguration") && type3 === "ReportRoles") {
      grants(value3.DirectGrants, value3.BreakInherit);
      if (value3.Export === null || !this.Primitives.EnumIsDefined(value3.Export.Mode, nativePermissionMemberType("ReportExportPermission", "Mode")))
        argument22("Export configuration is required.");
      this.Members(target6, nativeListObject(value3.Export).Members, nativeListObject(value3.Export).Mode === "Selected");
      for (const principal3 of nativeListEnumerable(nativeListObject(value3.Export).Members))
        if (nativeListObject(principal3).Kind === "Everyone")
          argument22("Use AllViewers to allow all report viewers to export.");
    } else if (this.Primitives.IsConfiguration(value3, "LayoutRolePermissionConfiguration") && type3 === "LayoutRoles")
      grants(value3.DirectGrants, value3.IsRestricted);
    else if (this.Primitives.IsConfiguration(value3, "WorkflowActionPermissionConfiguration") && type3 === "WorkflowActions") {
      this.Audience(target6, value3.Submit);
      this.Audience(target6, value3.ViewApplication);
    } else if (this.Primitives.IsConfiguration(value3, "DeploymentAccessPermissionConfiguration") && type3 === "DeploymentAccess") {
      if (!this.Primitives.EnumIsDefined(value3.Mode, nativePermissionMemberType("DeploymentAccessPermissionConfiguration", "Mode")))
        argument22("Unsupported deployment access mode.");
      this.Members(target6, value3.Read, value3.Mode === "Custom");
    } else
      argument22("Permission configuration does not match the component type.");
  }
  Audience(target6, audience2) {
    if (audience2 === null || !this.Primitives.EnumIsDefined(audience2.Mode, nativePermissionMemberType("PermissionAudience", "Mode")))
      argument22("An explicit audience is required.");
    this.Members(target6, nativeListObject(audience2).Members, nativeListObject(audience2).Mode === "Selected", nativeListObject(audience2).Mode === "Selected");
  }
  Members(target6, members2, active, requireMembers = false) {
    if (members2 === null || members2.length > _NativeComponentPermissionRules.MaxPrincipals || !active && members2.length !== 0 || requireMembers && members2.length === 0)
      argument22("Invalid permission audience.");
    const keys = this.Primitives.NewOrdinalStringSet();
    for (const member8 of nativeListObject(members2)) {
      this.ValidatePrincipal(target6, member8);
      if (!this.Primitives.Add(keys, this.PrincipalKey(member8)))
        argument22("Duplicate permission identity.");
    }
  }
  ValidatePrincipal(target6, principal3) {
    if (principal3 === null || !this.Primitives.EnumIsDefined(principal3.Kind, nativePermissionMemberType("PermissionPrincipal", "Kind")))
      argument22("Unsupported permission identity.");
    const value3 = nativeListObject(principal3);
    if (value3.Ref !== null)
      argument22("Resolve permission group references before calling the host.");
    if (value3.Kind === "Everyone") {
      if (value3.ID !== null || value3.GroupScope !== null || value3.GroupApplication !== null)
        argument22("Everyone has no physical identity fields.");
      return;
    }
    this.PositiveID(value3.ID);
    if (value3.Kind !== "Group") {
      if (value3.GroupScope !== null || value3.GroupApplication !== null)
        argument22("Group metadata is only valid for groups.");
      return;
    }
    const scope = value3.GroupScope;
    if (scope === null || !this.Primitives.EnumIsDefined(scope, nativePermissionMemberType("PermissionPrincipal", "GroupScope")))
      argument22("Group scope is required.");
    if (scope === "Application") {
      const app = value3.GroupApplication;
      if (app === null || app.AppID !== nativeListObject(target6).AppID || app.ListSetID !== nativeListObject(target6).ListSetID)
        argument22("Application group belongs to another application.");
    } else if (value3.GroupApplication !== null)
      argument22("Global groups have no application scope.");
  }
  PrincipalKey(principal3) {
    const kind3 = this.Primitives.EnumToString(nativeListObject(principal3).Kind, nativePermissionMemberType("PermissionPrincipal", "Kind")), id11 = nativeListObject(principal3).ID ?? "", scope = nativeListObject(principal3).GroupScope;
    const scopeText = scope === null ? "" : this.Primitives.EnumToString(scope, nativePermissionMemberType("PermissionPrincipal", "GroupScope"));
    const app = nativeListObject(principal3).GroupApplication, appId = app === null ? "" : this.Primitives.FormatInt32CurrentCulture(app.AppID), listSetId = nativeListObject(principal3).GroupApplication?.ListSetID ?? "";
    return `${kind3}:${id11}:${scopeText}:${appId}:${listSetId}`;
  }
  Principals(configuration2) {
    const p = this.Primitives;
    if (p.IsConfiguration(configuration2, "ApplicationRolePermissionConfiguration"))
      return mapNativeListSequence(configuration2.DirectGrants, (grant2) => nativeListObject(grant2).Principal);
    if (p.IsConfiguration(configuration2, "ListRolePermissionConfiguration"))
      return !configuration2.BreakInherit ? [] : mapNativeListSequence(configuration2.DirectGrants, (grant2) => nativeListObject(grant2).Principal);
    if (p.IsConfiguration(configuration2, "ReportRolePermissionConfiguration")) {
      const first2 = mapNativeListSequence(configuration2.DirectGrants, (grant2) => nativeListObject(grant2).Principal), second = nativeListObject(configuration2.Export).Members;
      return concatNativeListSequence(first2, second);
    }
    if (p.IsConfiguration(configuration2, "LayoutRolePermissionConfiguration"))
      return mapNativeListSequence(configuration2.DirectGrants, (grant2) => nativeListObject(grant2).Principal);
    if (p.IsConfiguration(configuration2, "WorkflowActionPermissionConfiguration")) {
      const first2 = nativeListObject(configuration2.Submit).Members, second = nativeListObject(configuration2.ViewApplication).Members;
      return concatNativeListSequence(first2, second);
    }
    if (p.IsConfiguration(configuration2, "DeploymentAccessPermissionConfiguration"))
      return configuration2.Read;
    return argument22("Unsupported permission configuration.");
  }
};

// dist/core/domains/design-plan/native-data-list-permission-execution.js
function equivalentNativeDataListPermissionConfigurations(left, right, rules3) {
  const key2 = (grant2) => `${rules3.Primitives.EnumToString(nativeListObject(grant2).Role, nativePermissionMemberType("PermissionGrant", "Role"))}:${rules3.PrincipalKey(nativeListObject(grant2).Principal)}`;
  return nativeListObject(left).BreakInherit === nativeListObject(right).BreakInherit && rules3.Primitives.SetEquals(rules3.Primitives.ToOrdinalStringSet(mapNativeListSequence(nativeListObject(left).DirectGrants, key2)), mapNativeListSequence(nativeListObject(right).DirectGrants, key2));
}

// dist/core/domains/design-plan/native-data-list-permission-changes.js
var NativeDataListPermissionChanges = class _NativeDataListPermissionChanges {
  Definition;
  Manage;
  Read;
  Write;
  constructor(Definition, data2 = {}) {
    this.Definition = Definition;
    this.Manage = data2.Manage === void 0 ? null : data2.Manage;
    this.Read = data2.Read === void 0 ? null : data2.Read;
    this.Write = data2.Write === void 0 ? null : data2.Write;
  }
  static FromData(data2, definition2) {
    return new _NativeDataListPermissionChanges(definition2, data2);
  }
  Validate() {
    if (this.Manage === null && this.Read === null && this.Write === null)
      throw new NativeChildRuntimeError("ArgumentException", "Specify at least one Data List permission role.");
    for (const [role2, members2] of this.Roles())
      if (members2 !== null)
        this.Definition.ValidateRole(role2, members2);
  }
  Merge(current, inherited, application4) {
    this.Validate();
    const existing = nativeListObject(current).BreakInherit ? current.DirectGrants : inherited;
    const grants = this.Definition.Primitives.SelectMany(this.Roles(), ([role2, members2]) => members2 === null ? filterSequence(existing, (grant2) => nativeListObject(grant2).Role === role2) : this.Definition.ToGrants(role2, members2, application4));
    return { Type: "ListRoles", BreakInherit: true, DirectGrants: this.Definition.HighestRoles(grants) };
  }
  MatchesPrepared(configuration2, application4) {
    return equivalentNativeDataListPermissionConfigurations(configuration2, this.Merge(configuration2, [], application4), this.Definition.Rules);
  }
  Roles() {
    return [["Manage", this.Manage], ["Write", this.Write], ["Read", this.Read]];
  }
};

// dist/core/domains/design-plan/native-validator-support.js
function isNativeDesignPlanAppChild(tree, node3) {
  for (const parent of nativeListEnumerable(nativeListObject(tree).Nodes))
    if (nativeListObject(parent).NodeId === nativeListObject(node3).ParentNodeId && nativeListObject(parent).PlannerAgentType === "AppPlanAgent")
      return true;
  return false;
}
function nativeDesignPlanTarget(tree, node3) {
  return isNativeDesignPlanAppChild(tree, node3) ? nativeListObject(nativeListObject(node3).Contract).TargetRef : nativeListObject(nativeListObject(tree).Revision).TargetRef;
}
var NativeServicePortalDomain = class {
  static Rules = "Use 4–12 ASCII letters, digits or hyphens; do not start or end with a hyphen. Underscores, dots and spaces are not allowed.";
  static Pattern = "\\A[a-zA-Z0-9][a-zA-Z0-9-]{2,10}[a-zA-Z0-9]\\z";
  static IsValid(domain, regex2) {
    return domain !== null && regex2.ValidDomain().IsMatch(domain);
  }
  static Question(language) {
    if (language === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    return (language[0] === "z" || language[0] === "Z") && (language[1] === "h" || language[1] === "H") ? "请提供 4–12 个字符的新域名：仅限英文字母、数字和连字符（-），首尾不能是连字符，不支持下划线、点号或空格。" : "Please provide a new domain. " + this.Rules;
  }
};
var NativeWorkflowPlanIdentity = class {
  static IsValidKey(key2) {
    if (key2 === null || key2.length < 1 || key2.length > 100 || !this.IsAlphaNumeric(key2[0]))
      return false;
    for (let index3 = 0; index3 < key2.length; index3++)
      if (!this.IsAlphaNumeric(key2[index3]) && key2[index3] !== "_" && key2[index3] !== "-")
        return false;
    return true;
  }
  static IsAlphaNumeric(value3) {
    return value3 >= "a" && value3 <= "z" || value3 >= "A" && value3 <= "Z" || value3 >= "0" && value3 <= "9";
  }
};
function validateNativeDesignPlanListPermissions(changes, definition2) {
  NativeDataListPermissionChanges.FromData(changes, definition2).Validate();
}
function resolveNativeDesignPlanCopilotTargets(legacy, targets) {
  return resolvePermissionCopilotTargets(legacy, targets);
}
function nativeDesignPlanWorkflowPermissionGroupRefs(changes) {
  const first2 = nativeListObject(changes).Submit?.Members ?? [], second = changes.ViewApplication?.Members ?? [];
  return distinctReferences((function* () {
    yield* first2;
    yield* second;
  })());
}
function nativeDesignPlanResourcePermissionGroupRefs(changes) {
  const first2 = nativeListObject(changes).DirectGrants ?? [], second = changes.Export?.Members ?? [];
  return distinctReferences((function* () {
    for (const grant2 of first2)
      if (grant2 !== null)
        yield grant2.Principal;
    yield* second;
  })());
}
function* distinctReferences(principals2) {
  const seen = /* @__PURE__ */ new Set();
  for (const principal3 of principals2)
    if (principal3 !== null && principal3.Ref !== null) {
      const reference = principal3.Ref;
      if (!seen.has(reference)) {
        seen.add(reference);
        yield reference;
      }
    }
}
function countGroupDependencies(tree, node3) {
  let count5 = 0;
  for (const dependency2 of nativeListEnumerable(nativeListObject(tree).Nodes)) {
    const dependencies = nativeListObject(node3).ExecutionDependsOn, id11 = nativeListObject(dependency2).NodeId;
    let contains2 = false;
    for (const value3 of nativeListEnumerable(dependencies))
      if (value3 === id11) {
        contains2 = true;
        break;
      }
    if (contains2 && nativeListObject(dependency2).ParentNodeId === node3.ParentNodeId && nativeListObject(dependency2).Kind === "app-user-groups-plan")
      count5++;
  }
  return count5;
}
function validateNativeDesignPlanWorkflowPermissionGroupDependencies(changes, tree, node3) {
  const refs2 = [...nativeDesignPlanWorkflowPermissionGroupRefs(changes)];
  if (refs2.length === 0)
    return;
  if (!isNativeDesignPlanAppChild(tree, node3) || countGroupDependencies(tree, node3) !== 1)
    permissionArgument("Workflow permission group references require an application user-groups dependency.");
}
function validateNativeDesignPlanResourcePermissionGroupDependencies(changes, tree, node3) {
  const refs2 = nativeDesignPlanResourcePermissionGroupRefs(changes);
  for (const _reference of refs2) {
    if (!isNativeDesignPlanAppChild(tree, node3) || countGroupDependencies(tree, node3) !== 1)
      permissionArgument("Permission group references require an application user-groups dependency.");
    return;
  }
}
var nativeDesignPlanBlank = (value3) => value3 === null || isBuilderWhitespace(value3);

// dist/core/domains/design-plan/native-validator.js
function invalid23(message2, inner) {
  const error2 = new NativeChildRuntimeError("InvalidDataException", message2);
  if (inner !== void 0)
    error2.cause = inner;
  throw error2;
}
var model4 = (members2) => ({ kind: "object", name: "System.Object", members: members2 });
var string27 = { kind: "string" };
var integer8 = { kind: "int32" };
var strings6 = { kind: "array", element: string27 };
function ordinal6(left, right) {
  return left === right ? 0 : left === null ? -1 : right === null ? 1 : left < right ? -1 : 1;
}
var NativeDesignPlanValidator = class _NativeDesignPlanValidator {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  static HasValidRequirementSources(requirement, sourceIds) {
    const references2 = nativeListObject(requirement).SourceRefs;
    if (references2 === null || requirement.Status !== "assumption" && references2.length === 0)
      return false;
    const ids = nativeListObject(sourceIds), contains2 = ids.has.bind(ids);
    return references2.every(contains2);
  }
  Hash(value3, type3) {
    return hashNativeDesignPlanValue(value3, type3);
  }
  ContentHash(node3) {
    const value3 = {
      NodeId: nativeListObject(node3).NodeId,
      ParentNodeId: node3.ParentNodeId,
      Kind: node3.Kind,
      Key: node3.Key,
      PlannerAgentType: node3.PlannerAgentType,
      SortOrder: node3.SortOrder,
      Title: node3.Title,
      Summary: node3.Summary,
      Markdown: node3.Markdown,
      Contract: node3.Contract,
      PlanningDependsOn: node3.PlanningDependsOn,
      ExecutionDependsOn: node3.ExecutionDependsOn,
      RequirementRefs: node3.RequirementRefs
    };
    const type3 = model4(["NodeId", "ParentNodeId", "Kind", "Key", "PlannerAgentType"].map((name) => ({ name, type: string27 })).concat([
      { name: "SortOrder", type: integer8 },
      ...["Title", "Summary", "Markdown"].map((name) => ({ name, type: string27 })),
      { name: "Contract", type: this.Bindings.Models.Contract },
      ...["PlanningDependsOn", "ExecutionDependsOn", "RequirementRefs"].map((name) => ({ name, type: strings6 }))
    ]));
    return this.Hash(value3, type3);
  }
  OrderedNodes(tree) {
    const result3 = [], visited = /* @__PURE__ */ new Set();
    const Visit = (id11) => {
      if (visited.has(id11))
        invalid23("The plan contains a parent cycle.");
      visited.add(id11);
      const node3 = this.Bindings.Query.Single(nativeListObject(tree).Nodes, (value3) => nativeListObject(value3).NodeId === id11);
      result3.push(nativeListObject(node3));
      const children3 = [];
      for (const value3 of nativeListEnumerable(tree.Nodes))
        if (nativeListObject(value3).ParentNodeId === id11)
          children3.push(value3);
      const primary = children3.map((value3) => nativeListObject(value3).SortOrder), secondary = children3.map((value3) => nativeListObject(value3).NodeId);
      const indices = children3.map((_value, index3) => index3).sort((a, b) => primary[a] - primary[b] || ordinal6(secondary[a], secondary[b]) || a - b);
      for (const index3 of indices)
        Visit(nativeListObject(children3[index3]).NodeId);
    };
    Visit(nativeListObject(nativeListObject(tree).Revision).RootNodeId);
    if (result3.length !== nativeListObject(tree.Nodes).length)
      invalid23("The plan contains disconnected nodes.");
    return result3;
  }
  Validate(tree, complete) {
    this.Bindings.ResourceIntegrity.Validate(tree, this.Bindings.Query);
    const count5 = nativeListObject(nativeListObject(tree).Nodes).length;
    if (count5 < 1 || count5 > 100)
      invalid23("A plan requires 1–100 nodes.");
    const nodes2 = this.Bindings.Query.ToDictionaryOrdinal(tree.Nodes, (node3) => nativeListObject(node3).NodeId);
    const root2 = nodes2.TryGetValue(nativeListObject(tree.Revision).RootNodeId);
    if (!root2.found || nativeListObject(root2.value).ParentNodeId !== null || [...nativeListEnumerable(tree.Nodes)].filter((node3) => nativeListObject(node3).ParentNodeId === null).length !== 1)
      invalid23("The plan must have exactly one authoritative root.");
    const sources2 = /* @__PURE__ */ new Set();
    for (const source3 of nativeListEnumerable(nativeListObject(tree.Revision).Sources))
      sources2.add(nativeListObject(source3).Id);
    if (sources2.size !== nativeListObject(nativeListObject(tree.Revision).Sources).length)
      invalid23("Input sources require unique IDs and nonempty kind/text.");
    for (const source3 of nativeListEnumerable(nativeListObject(tree.Revision).Sources))
      if (nativeDesignPlanBlank(nativeListObject(source3).Id) || nativeDesignPlanBlank(nativeListObject(source3).Kind) || nativeDesignPlanBlank(nativeListObject(source3).Text))
        invalid23("Input sources require unique IDs and nonempty kind/text.");
    const requirements = this.Bindings.Query.ToDictionaryOrdinal(nativeListObject(tree.Revision).Requirements, (requirement) => nativeListObject(requirement).Id);
    for (const value3 of requirements.Values) {
      const requirement = nativeListObject(value3);
      if (requirement.Status !== "user-stated" && requirement.Status !== "answered" && requirement.Status !== "assumption")
        invalid23("Unknown requirement status.");
      if (!_NativeDesignPlanValidator.HasValidRequirementSources(requirement, sources2))
        invalid23(`Requirement '${requirement.Id ?? ""}' must reference fixed input; only assumptions may have empty sourceRefs.`);
    }
    for (const value3 of nativeListEnumerable(tree.Nodes)) {
      const node3 = nativeListObject(value3), contract3 = nativeListObject(node3.Contract);
      if (contract3.ServicePortalStatus !== null && (node3.PlannerAgentType !== "ServicePortalPlanAgent" || contract3.ServicePortalStatus !== 0 && contract3.ServicePortalStatus !== 1))
        invalid23("Portal Status belongs only to the Service Portal planner and must be 0 (Disabled) or 1 (Enabled).");
      if (contract3.ServicePortalType !== null && (node3.PlannerAgentType !== "ServicePortalPlanAgent" || contract3.ServicePortalType !== 1 && contract3.ServicePortalType !== 2))
        invalid23("Portal Type belongs only to the Service Portal planner and must be 1 (Public) or 2 (Private).");
      if (contract3.ServicePortalDomain !== null && node3.PlannerAgentType !== "ServicePortalPlanAgent")
        invalid23("Portal domains belong only to the Service Portal planner.");
      if (contract3.ServicePortalDomain !== null && nativeDesignPlanTarget(tree, node3) === null && !NativeServicePortalDomain.IsValid(contract3.ServicePortalDomain, this.Bindings))
        invalid23(NativeServicePortalDomain.Rules);
      if (contract3.ServicePortalSections !== null) {
        if (node3.PlannerAgentType !== "ServicePortalPlanAgent")
          invalid23("Portal sections belong only to the Service Portal planner.");
        contract3.ServicePortalSections.Validate(nativeDesignPlanTarget(tree, node3) !== null);
        contract3.ServicePortalSections.ResolveReferences(tree, node3, false);
      }
      if (contract3.DeleteConnection && (node3.Kind !== "app-connection-plan" || node3.PlannerAgentType !== "ConnectionPlanAgent" || !isNativeDesignPlanAppChild(tree, node3) || contract3.TargetRef === null || contract3.TargetRef.Kind !== "connection" || !nativeDesignObjectRefEquals(contract3.Baseline?.ResourceRef ?? null, contract3.TargetRef) || contract3.ConnectionConfiguration !== null || contract3.ConnectionType !== null || contract3.ConnectionSchemaResources !== null))
        invalid23("Connection deletion requires an application child with its exact target and baseline, without Config or creation Type.");
      if (contract3.ConnectionType !== null && (contract3.ConnectionType <= 0 || node3.PlannerAgentType !== "ConnectionPlanAgent" || node3.Kind !== "app-connection-plan" || contract3.ConnectionConfiguration?.Type != null && contract3.ConnectionConfiguration.Type !== contract3.ConnectionType))
        invalid23("The fixed upstream Connection Type is invalid or conflicts with the completed configuration.");
      if (contract3.DataListDeletion !== null) {
        const deletion = contract3.DataListDeletion;
        if (node3.Kind !== "datalist-plan" || contract3.Baseline === null || !nativeDesignObjectRefEquals(contract3.Baseline.ResourceRef, new NativeDesignObjectRef("datalist", deletion.ListId)) || deletion.Targets === null || deletion.Targets.length === 0 || deletion.Changes === null || deletion.Changes.length === 0 || deletion.AdditionalChanges === null || nativeDesignPlanBlank(deletion.ResultHash))
          invalid23("Deletion contracts require the exact existing Data List baseline and complete impact.");
      }
      if (contract3.DataListPermissions !== null) {
        if (node3.Kind !== "datalist-plan")
          invalid23("Only Data List plans accept list permissions.");
        try {
          validateNativeDesignPlanListPermissions(contract3.DataListPermissions, this.Bindings.DataListPermissionsDefinition);
        } catch (error2) {
          this.WrapArgument(error2);
        }
      }
      if (contract3.CopilotDeployment !== null || contract3.CopilotDeployments !== null) {
        if (node3.Kind !== "akagent-plan" || !(contract3.AkAgentType === 1 || nativeListObject(tree.Revision).EntryAgentType === "CopilotChatAgent"))
          invalid23("Only Copilot plans may configure application deployment.");
        resolveNativeDesignPlanCopilotTargets(contract3.CopilotDeployment, contract3.CopilotDeployments);
      }
      if (contract3.ContractVersion !== "1.0" && contract3.ContractVersion !== "1.1" || contract3.Baseline !== null && contract3.ContractVersion !== "1.1")
        invalid23("The plan contract protocol is unsupported or lacks baseline protocol support.");
      if (contract3.WorkflowKey !== null && (node3.Kind !== "workflow-plan" || node3.ParentNodeId !== null && !isNativeDesignPlanAppChild(tree, node3) || (isNativeDesignPlanAppChild(tree, node3) ? contract3.TargetRef : nativeListObject(tree.Revision).TargetRef) !== null || !NativeWorkflowPlanIdentity.IsValidKey(contract3.WorkflowKey)))
        invalid23("Workflow keys must be valid and belong to a new root Workflow plan.");
      if (contract3.WorkflowPermissions !== null && (node3.Kind !== "workflow-plan" || contract3.WorkflowMode !== "approval"))
        invalid23("Only approval Workflow plans may change action permissions.");
      try {
        if (contract3.WorkflowPermissions !== null)
          validateNativeDesignPlanWorkflowPermissionGroupDependencies(contract3.WorkflowPermissions, tree, node3);
      } catch (error2) {
        this.WrapArgument(error2);
      }
      if (contract3.ComponentPermissions !== null) {
        try {
          resourcePermissionComponent(node3.Kind);
          validateNativeDesignPlanResourcePermissionGroupDependencies(contract3.ComponentPermissions, tree, node3);
        } catch (error2) {
          this.WrapArgument(error2);
        }
      }
      if (node3.RevisionId !== nativeListObject(tree.Revision).RevisionId || node3.SortOrder < 0 || nativeDesignPlanBlank(node3.Key) || nativeDesignPlanBlank(node3.NodeId))
        invalid23("Invalid node identity or order.");
      if (node3.ParentNodeId !== null && !nodes2.ContainsKey(node3.ParentNodeId))
        invalid23("Unknown parent node.");
      const planning = node3.PlanningDependsOn, execution = node3.ExecutionDependsOn;
      for (const id11 of this.Bindings.Query.Concat(planning, execution))
        if (id11 === node3.NodeId || !nodes2.ContainsKey(id11))
          invalid23("Unknown or self-referencing dependency.");
      for (const id11 of nativeListEnumerable(node3.RequirementRefs))
        if (!requirements.ContainsKey(id11))
          invalid23("Unknown requirement reference.");
      if ((complete || node3.Status === NativeDesignPlanNodeStatus.Finalized) && (node3.Status !== NativeDesignPlanNodeStatus.Finalized || nativeDesignPlanBlank(node3.Title) || nativeListObject(node3.Title).length > 200 || nativeDesignPlanBlank(node3.Summary) || nativeListObject(node3.Summary).length > 1e3 || nativeDesignPlanBlank(node3.Markdown) || nativeListObject(node3.Markdown).length > 64e3))
        invalid23(`Node '${node3.Key ?? ""}' is incomplete.`);
    }
    const groups = /* @__PURE__ */ new Map();
    for (const node3 of nativeListEnumerable(tree.Nodes)) {
      const parent = nativeListObject(node3).ParentNodeId, key2 = nativeListObject(node3).Key;
      let inner = groups.get(parent);
      if (inner === void 0) {
        inner = /* @__PURE__ */ new Map();
        groups.set(parent, inner);
      }
      inner.set(key2, (inner.get(key2) ?? 0) + 1);
    }
    if ([...groups.values()].some((group4) => [...group4.values()].some((count6) => count6 > 1)))
      invalid23("Node keys must be unique within their parent.");
    this.OrderedNodes(tree);
    this.ValidateDependencies(nodes2, (node3) => nativeListObject(node3).PlanningDependsOn);
    this.ValidateDependencies(nodes2, (node3) => nativeListObject(node3).ExecutionDependsOn);
  }
  WrapArgument(error2) {
    if (error2 instanceof PermissionArgumentError || error2 instanceof PermissionArgumentNullError || error2 instanceof NativeChildRuntimeError && (error2.exceptionType === "ArgumentException" || error2.exceptionType === "ArgumentNullException" || error2.exceptionType === "ArgumentOutOfRangeException"))
      invalid23(error2.message, error2);
    if (this.Bindings.ExceptionIs(error2, "ArgumentException"))
      invalid23(this.Bindings.ExceptionMessage(error2), error2);
    throw error2;
  }
  ValidateDependencies(nodes2, dependencies) {
    const active = /* @__PURE__ */ new Set(), done = /* @__PURE__ */ new Set();
    const Visit = (id11) => {
      if (done.has(id11))
        return;
      if (active.has(id11))
        invalid23("The plan contains a dependency cycle.");
      active.add(id11);
      for (const dependency2 of nativeListObject(dependencies(nodes2.Get(id11))))
        Visit(dependency2);
      active.delete(id11);
      done.add(id11);
    };
    for (const id11 of nodes2.Keys)
      Visit(id11);
  }
  Freeze(tree) {
    if (nativeListObject(nativeListObject(tree).Revision).Status !== NativeDesignPlanStatus.Draft)
      invalid23("Only a draft can be frozen.");
    this.Validate(tree, true);
    const revision = { ...nativeListObject(tree.Revision), Status: NativeDesignPlanStatus.ReadyForReview, TreeHash: this.TreeHash(tree) };
    return new NativeDesignPlanTree(revision, tree.Nodes);
  }
  TreeHash(tree) {
    const baselines = nativeListObject(nativeListObject(tree).Revision).Baselines;
    if (baselines !== null && baselines.length > 0) {
      const value3 = { plan: this.LegacyTreeHash(tree), baselines: nativeListObject(tree.Revision).Baselines };
      return this.Hash(value3, model4([{ name: "plan", type: string27 }, { name: "baselines", type: { kind: "array", element: this.Bindings.ResourceBaselineJsonType } }]));
    }
    return this.LegacyTreeHash(tree);
  }
  LegacyTreeHash(tree) {
    const value3 = {
      RevisionId: nativeListObject(nativeListObject(tree).Revision).RevisionId,
      RootNodeId: nativeListObject(tree.Revision).RootNodeId,
      Language: nativeListObject(tree.Revision).Language,
      Sources: nativeListObject(tree.Revision).Sources,
      Requirements: nativeListObject(tree.Revision).Requirements,
      TargetRef: nativeListObject(tree.Revision).TargetRef,
      nodes: this.OrderedNodes(tree).map((node3) => ({ NodeId: nativeListObject(node3).NodeId, ContentHash: node3.ContentHash }))
    };
    return this.Hash(value3, model4(["RevisionId", "RootNodeId", "Language"].map((name) => ({ name, type: string27 })).concat([
      { name: "Sources", type: { kind: "array", element: nativeRequirementSourceJsonType } },
      { name: "Requirements", type: { kind: "array", element: nativeDesignRequirementJsonType } },
      { name: "TargetRef", type: nativeDesignObjectRefJsonType },
      { name: "nodes", type: { kind: "array", clrArray: true, element: model4([{ name: "NodeId", type: string27 }, { name: "ContentHash", type: string27 }]) } }
    ])));
  }
  ValidateFrozen(tree) {
    if (nativeListObject(nativeListObject(tree).Revision).Status === NativeDesignPlanStatus.Draft)
      invalid23("The plan revision is not frozen.");
    this.Validate(tree, true);
  }
  Resolve(tree, reference) {
    if (nativeListObject(nativeListObject(tree).Revision).Status !== NativeDesignPlanStatus.Approved || nativeListObject(tree.Revision).RevisionId !== nativeListObject(reference).RevisionId)
      invalid23("Execution requires the approved revision.");
    this.ValidateFrozen(tree);
    return this.Bindings.Query.SingleOrDefault(tree.Nodes, (node3) => nativeListObject(node3).NodeId === reference.NodeId) ?? invalid23("The referenced node is outside the approved tree.");
  }
  ValidateArtifactReference(tree, expectedNodeId, artifact) {
    if (nativeListObject(artifact).ArtifactType !== "design-plan-ref" || artifact.SchemaVersion !== "1.0")
      invalid23("A planner must return a versioned plan reference.");
    if (artifact.Content === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'json')", null, "json");
    const reference = deserializeNativeJson(artifact.Content, this.Bindings.PlanReferenceJsonType, nativeDesignPlanJsonPolicy) ?? invalid23("The planner artifact has no reference.");
    const node3 = this.Bindings.Query.Single(nativeListObject(tree).Nodes, (value3) => nativeListObject(value3).NodeId === expectedNodeId);
    if (reference.RevisionId !== nativeListObject(tree.Revision).RevisionId || reference.NodeId !== expectedNodeId || nativeListObject(node3).Status !== NativeDesignPlanNodeStatus.Finalized)
      invalid23("The planner artifact does not match its persisted node.");
  }
};

// dist/core/domains/design-plan/native-ak-agent-update-plan.js
var NativeAkAgentAddedComponent = class {
  Type;
  SubType;
  Name;
  constructor(Type, SubType, Name) {
    this.Type = Type;
    this.SubType = SubType;
    this.Name = Name;
  }
};
function nativeAkAgentAddedComponentEquals(left, right) {
  return left === right || left !== null && right !== null && left.Type === right.Type && left.SubType === right.SubType && left.Name === right.Name;
}
var nativeAkAgentAddedComponentJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans.AkAgentAddedComponent",
  constructorParameters: true,
  members: [
    { name: "Type", type: { kind: "int32" } },
    { name: "SubType", type: { kind: "int32" } },
    { name: "Name", type: { kind: "string" } }
  ]
};
var nativeAkAgentUpdatePlanJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans.AkAgentUpdatePlan",
  members: [
    { name: "UpdatedPaths", type: { kind: "array", element: { kind: "string" } }, defaultValue: [] },
    { name: "RemovedComponentIds", type: { kind: "array", element: { kind: "string" } }, defaultValue: [] },
    { name: "EditedComponentIds", type: { kind: "array", element: { kind: "string" } }, defaultValue: [] },
    { name: "AddedComponents", type: { kind: "array", element: nativeAkAgentAddedComponentJsonType }, defaultValue: [] }
  ]
};
function invalid24(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var nativeAkAgentPropertyChangeJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.AkAgent.AkAgentPropertyChange",
  constructorParameters: true,
  members: [
    { name: "Path", jsonName: "path", type: { kind: "string" } },
    { name: "Value", jsonName: "value", type: { kind: "json-element", nullable: true } },
    { name: "Removed", jsonName: "removed", type: { kind: "boolean" } }
  ]
};
function compareNativeAkAgentDefinitionChanges(before, after, primitives) {
  const changes = [];
  compare(primitives.SerializeContextToNode(before, "AkAgentDefinition"), primitives.SerializeContextToNode(after, "AkAgentDefinition"), "");
  return changes;
  function compare(original, updated, path) {
    if (NativeJsonDomNode.deepEquals(original, updated))
      return;
    if (original instanceof NativeJsonDomObject && updated instanceof NativeJsonDomObject) {
      const seen = /* @__PURE__ */ new Set();
      for (const object35 of [original, updated])
        for (const [key2] of object35) {
          if (seen.has(key2))
            continue;
          seen.add(key2);
          const childPath = path + "/" + key2.replaceAll("~", "~0").replaceAll("/", "~1");
          if (!updated.containsKey(key2))
            changes.push({ Path: childPath, Value: null, Removed: true });
          else if (!original.containsKey(key2))
            changes.push({ Path: childPath, Value: primitives.SerializeContextNodeToElement(updated.get(key2)), Removed: false });
          else
            compare(original.get(key2), updated.get(key2), childPath);
        }
    } else
      changes.push({ Path: path, Value: primitives.SerializeContextNodeToElement(updated), Removed: false });
  }
}
var NativeAkAgentUpdatePlan = class {
  Primitives;
  UpdatedPaths;
  RemovedComponentIds;
  EditedComponentIds;
  AddedComponents;
  constructor(Primitives, values3 = {}) {
    this.Primitives = Primitives;
    const initialized = { UpdatedPaths: [], RemovedComponentIds: [], EditedComponentIds: [], AddedComponents: [], ...values3 };
    this.UpdatedPaths = initialized.UpdatedPaths;
    this.RemovedComponentIds = initialized.RemovedComponentIds;
    this.EditedComponentIds = initialized.EditedComponentIds;
    this.AddedComponents = initialized.AddedComponents;
  }
  Validate(baseline) {
    if (this.UpdatedPaths === null || this.RemovedComponentIds === null || this.EditedComponentIds === null || this.AddedComponents === null)
      invalid24("Agent update scope collections must not be null.");
    const roots2 = ["Name", "Description", "IconUrl", "Status", "Draft", "Settings", "Attr"];
    if (new Set(this.UpdatedPaths).size !== this.UpdatedPaths.length || anyNativeListSequence(this.UpdatedPaths, (path) => path === null || isBuilderWhitespace(path) || !path.startsWith("/") || path.endsWith("/") || !roots2.includes(path.split("/")[1]) || path === "/Draft"))
      invalid24("Agent updatedPaths must be unique metadata JSON Pointers, such as /Draft/Prompt; identity and Components are not editable paths.");
    const targets = /* @__PURE__ */ new Set();
    for (const id11 of this.Primitives.Query.Concat(this.RemovedComponentIds, this.EditedComponentIds)) {
      const value3 = this.Primitives.TryParseInvariantInt64NumberStylesNone(id11);
      if (value3 === null || value3 <= 0n || id11 !== this.Primitives.FormatInvariantInt64(value3) || targets.has(value3))
        invalid24("Agent component edits/removals must name unique existing baseline IDs, without overlap.");
      targets.add(value3);
      if (!anyNativeListSequence(nativeListObject(baseline).Components, (component3) => nativeListObject(component3).ID === value3))
        invalid24("Agent component edits/removals must name unique existing baseline IDs, without overlap.");
    }
    if (anyNativeListSequence(this.AddedComponents, (component3) => component3 === null || component3.Name === null || isBuilderWhitespace(component3.Name) || !isAkAgentComponentKind(component3.Type, component3.SubType)))
      invalid24("Agent addedComponents require the approved Name, Type and SubType.");
  }
  ValidateResult(baseline, candidate2) {
    this.Validate(baseline);
    const original = this.Primitives.Query.ToDictionaryInt64(nativeListObject(baseline).Components ?? [], (component3) => nativeListObject(component3).ID);
    const actual = this.Primitives.Query.ToDictionaryInt64(nativeListObject(candidate2).Components ?? [], (component3) => nativeListObject(component3).ID);
    const removed = new Set(mapNativeListSequence(this.RemovedComponentIds, (id11) => this.Primitives.ParseInvariantInt64(id11)));
    const edited = new Set(mapNativeListSequence(this.EditedComponentIds, (id11) => this.Primitives.ParseInvariantInt64(id11)));
    if (anyNativeListSequence(removed, (id11) => actual.ContainsKey(id11)) || (() => {
      const excluded = new Set(actual.Keys);
      return anyNativeListSequence(filterSequence(original.Keys, (id11) => {
        if (excluded.has(id11))
          return false;
        excluded.add(id11);
        return true;
      }), (id11) => !removed.has(id11));
    })())
      invalid24("Agent component removals differ from the approved update scope.");
    for (const component3 of filterSequence(nativeListObject(candidate2).Components ?? [], (component4) => original.ContainsKey(nativeListObject(component4).ID)))
      if (!edited.has(nativeListObject(component3).ID) && !NativeJsonDomNode.deepEquals(this.Primitives.SerializeContextToNode(original.Get(nativeListObject(component3).ID), "AkAgentComponentDefinition"), this.Primitives.SerializeContextToNode(component3, "AkAgentComponentDefinition")))
        invalid24("An Agent component outside the approved edit scope changed.");
    const retainedOrder = [...mapNativeListSequence(filterSequence(nativeListObject(baseline).Components ?? [], (component3) => !removed.has(nativeListObject(component3).ID)), (component3) => nativeListObject(component3).ID)];
    if (!this.Primitives.Query.SequenceEqual(retainedOrder, mapNativeListSequence(filterSequence(nativeListObject(candidate2).Components ?? [], (component3) => original.ContainsKey(nativeListObject(component3).ID)), (component3) => nativeListObject(component3).ID)))
      invalid24("Preserve the order of retained Agent components.");
    const additions = [...nativeListObject(this.AddedComponents)];
    for (const component3 of filterSequence(nativeListObject(candidate2).Components ?? [], (component4) => !original.ContainsKey(nativeListObject(component4).ID))) {
      const added = new NativeAkAgentAddedComponent(nativeListObject(component3).Type, nativeListObject(component3).SubType, nativeListObject(component3).Name);
      const index3 = additions.findIndex((approved) => nativeAkAgentAddedComponentEquals(approved, added));
      if (index3 < 0)
        invalid24("An Agent component addition differs from the approved update scope.");
      additions.splice(index3, 1);
    }
    if (additions.length !== 0)
      invalid24("An approved Agent component addition is missing.");
    const before = withNativeAkAgentDefinition(nativeListObject(baseline), { AppId: null, ListSetId: null, Components: [] });
    const after = withNativeAkAgentDefinition(nativeListObject(candidate2), { AppId: null, ListSetId: null, Components: [] });
    for (const change of compareNativeAkAgentDefinitionChanges(before, after, this.Primitives))
      if (!anyNativeListSequence(this.UpdatedPaths, (path) => change.Path === path || change.Path.startsWith((path ?? "") + "/")))
        invalid24(`Agent change '${change.Path}' is outside the approved update scope.`);
  }
};

// dist/core/service-portal-json.js
var element9 = { kind: "json-element" };
var nullableElement3 = { kind: "json-element", nullable: true };
var string28 = { kind: "string" };
var integer9 = { kind: "int32" };
var boolean9 = { kind: "boolean" };
var longString = { kind: "int64", longString: true };
var array15 = (element18) => ({ kind: "array", collection: "System.Collections.Generic.List`1", element: element18 });
var extensions = () => new NativeJsonDictionary(element9);
var type = (name, members2) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context." + name,
  constructorParameters: false,
  extensionData: "AdditionalProperties",
  extensionDataDefault: extensions(),
  members: members2
});
var NativeAppBuilderPortalInfo = class {
  AdditionalProperties = extensions();
  Portal = null;
  PortalUser = null;
};
var NativeListBasePackageInfo = class {
  AdditionalProperties = extensions();
  List = null;
  Fields = [];
  Layouts = [];
  Forms = [];
};
var NativeAppPortalInfo = class {
  AdditionalProperties = extensions();
  ID = null;
  Type = 0;
  Name = "";
  IconUrl = "";
  LogoUrl = "";
  Settings = new NativeJsonElement();
  Flag = 0;
  Status = 0;
  DefaultGroupId = 0n;
  Domain = "";
  Groups = [];
  Resources = [];
  Perms = [];
  LoginAuths = [];
};
var NativeAppPortalResourceInfo = class {
  AdditionalProperties = extensions();
  Category = "";
  Type = "";
  Title = "";
  Content = new NativeJsonElement();
  Ext = null;
  Version = 0;
};
var NativeExternalUserType = { Email: 0n, Google: 1n, Facebook: 2n, EmailCode: 5n, Microsoft: 6n, OIDC: 7n, SAML: 8n };
var NativeServicePortalPermissionBits = {
  Empty: 0n,
  Read: 1n,
  Write: 2n,
  Manage: 4n,
  Create: 8n,
  Edit: 16n,
  Remove: 32n,
  Export: 64n,
  Import: 128n,
  PortalAll: 1n | 8n | 16n | 32n | 128n | 64n
};
function enumeration2(name, flags, fields2) {
  return {
    kind: "clr-enum",
    name: "Akmii.AIBuilder.Engine.Context." + name,
    enumName: name,
    underlying: "int32",
    flags,
    fields: Object.entries(fields2).map(([name2, value3]) => ({ name: name2, value: value3 })),
    converter: { allowStrings: false, allowNumbers: true, namingPolicy: "none" }
  };
}
var nativeExternalUserTypeJsonType = enumeration2("ExternalUserType", false, NativeExternalUserType);
var nativeServicePortalPermissionBitsJsonType = enumeration2("ServicePortalPermissionBits", true, NativeServicePortalPermissionBits);
var NativeAppPortalLoginAuthInfo = class {
  AdditionalProperties = extensions();
  ID = 0n;
  Type = NativeExternalUserType.Email;
  Name = "";
  DisplayName = "";
  Description = "";
  Status = 0;
  IsVisible = false;
  SortOrder = 0;
  Config = null;
};
var NativeListGroupInfo = class {
  AdditionalProperties = extensions();
  ID = 0n;
  Name = "";
  Code = "";
  Description = null;
};
var NativeAppPortalPermInfo = class {
  ID = 0n;
  ItemType = 0;
  ItemID = "";
  PermType = 0;
  PermObjID = "";
  Perm = 0;
  Ext = null;
  AdditionalProperties = extensions();
};
var NativeServicePortalDefinition = class extends NativeAppBuilderPortalInfo {
};
var nativeListBasePackageInfoJsonType = type("ListBasePackageInfo", [
  { name: "List", type: nativeDataListInfoDefinitionJsonType, ignore: "never" },
  { name: "Fields", type: array15(nativeDataListFieldDefinitionJsonType), defaultValue: [] },
  { name: "Layouts", type: array15(nativeDataListLayoutDefinitionJsonType), defaultValue: [] },
  { name: "Forms", type: array15(nativeDataListLayoutDefinitionJsonType), defaultValue: [] }
]);
var nativeAppPortalResourceInfoJsonType = type("AppPortalResourceInfo", [
  { name: "Category", type: string28, defaultValue: "" },
  { name: "Type", type: string28, defaultValue: "" },
  { name: "Title", type: string28, defaultValue: "" },
  { name: "Content", type: element9 },
  { name: "Ext", type: string28, ignore: "null" },
  { name: "Version", type: integer9 }
]);
var nativeAppPortalLoginAuthInfoJsonType = type("AppPortalLoginAuthInfo", [
  { name: "ID", type: longString },
  { name: "Type", type: nativeExternalUserTypeJsonType },
  { name: "Name", type: string28, defaultValue: "" },
  { name: "DisplayName", type: string28, defaultValue: "" },
  { name: "Description", type: string28, defaultValue: "" },
  { name: "Status", type: integer9 },
  { name: "IsVisible", type: boolean9 },
  { name: "SortOrder", type: integer9 },
  { name: "Config", type: nullableElement3, ignore: "null" }
]);
var nativeListGroupInfoJsonType = type("ListGroupInfo", [
  { name: "ID", type: longString },
  { name: "Name", type: string28, defaultValue: "" },
  { name: "Code", type: string28, defaultValue: "" },
  { name: "Description", type: string28, ignore: "null" }
]);
var nativeAppPortalPermInfoJsonType = type("AppPortalPermInfo", [
  { name: "ID", type: longString, ignore: "default" },
  { name: "ItemType", type: integer9 },
  { name: "ItemID", type: string28, defaultValue: "" },
  { name: "PermType", type: integer9 },
  { name: "PermObjID", type: string28, defaultValue: "" },
  { name: "Perm", type: integer9 },
  { name: "Ext", type: nullableElement3 }
]);
var nativeAppPortalInfoJsonType = type("AppPortalInfo", [
  { name: "ID", type: string28, ignore: "null" },
  { name: "Type", type: integer9 },
  { name: "Name", type: string28, defaultValue: "" },
  { name: "IconUrl", type: string28, defaultValue: "" },
  { name: "LogoUrl", type: string28, defaultValue: "" },
  { name: "Settings", type: element9 },
  { name: "Flag", type: integer9 },
  { name: "Status", type: integer9 },
  { name: "DefaultGroupId", type: longString },
  { name: "Domain", type: string28, defaultValue: "" },
  { name: "Groups", type: array15(nativeListGroupInfoJsonType), defaultValue: [] },
  { name: "Resources", type: array15(nativeAppPortalResourceInfoJsonType), defaultValue: [] },
  { name: "Perms", type: array15(nativeAppPortalPermInfoJsonType), defaultValue: [] },
  { name: "LoginAuths", type: array15(nativeAppPortalLoginAuthInfoJsonType), defaultValue: [] }
]);
var nativeAppBuilderPortalInfoJsonType = type("AppBuilderPortalInfo", [
  { name: "Portal", jsonName: "Portal", type: nativeAppPortalInfoJsonType },
  { name: "PortalUser", jsonName: "PortalUser", type: nativeListBasePackageInfoJsonType }
]);
var nativeServicePortalJsonTypes = {
  AppBuilderPortalInfo: nativeAppBuilderPortalInfoJsonType,
  ListBasePackageInfo: nativeListBasePackageInfoJsonType,
  AppPortalInfo: nativeAppPortalInfoJsonType,
  AppPortalResourceInfo: nativeAppPortalResourceInfoJsonType,
  AppPortalLoginAuthInfo: nativeAppPortalLoginAuthInfoJsonType,
  ListGroupInfo: nativeListGroupInfoJsonType,
  AppPortalPermInfo: nativeAppPortalPermInfoJsonType,
  ExternalUserType: nativeExternalUserTypeJsonType,
  ServicePortalPermissionBits: nativeServicePortalPermissionBitsJsonType
};
var nativeServicePortalDescriptions = {
  AppBuilderPortalInfo: { Portal: "Service portal definition and settings.", PortalUser: "Portal user list definition, fields, and layouts." },
  ListBasePackageInfo: {
    List: "List definition and settings.",
    Fields: "Field definitions belonging to the list.",
    Layouts: "Layout definitions belonging to the list.",
    Forms: "Record forms; add/edit/view bindings are stored in List.LayoutView."
  },
  AppPortalInfo: { Type: "Portal type: 1 = Public, 2 = Private" },
  AppPortalLoginAuthInfo: { ID: "ID generated using the Snowflake algorithm." }
};
var NativeServicePortalDefinitionConverter = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  PreserveNulls(options) {
    const copy = this.Primitives.CloneSerializerOptions(options);
    this.Primitives.SetDefaultIgnoreConditionNever(copy);
    return copy;
  }
  Read(reader, _typeToConvert, options) {
    const packageInfo = this.Primitives.DeserializeAppBuilderPortalInfo(reader, this.PreserveNulls(options));
    if (packageInfo === null)
      throw new NativeJsonSerializerError("JsonException", "Service Portal package is required.", null, null, null);
    const definition2 = new NativeServicePortalDefinition();
    definition2.Portal = packageInfo.Portal;
    definition2.PortalUser = packageInfo.PortalUser;
    definition2.AdditionalProperties = packageInfo.AdditionalProperties;
    return definition2;
  }
  Write(writer, value3, options) {
    this.Primitives.SerializeAppBuilderPortalInfo(writer, value3, this.PreserveNulls(options));
  }
};

// dist/core/domains/design-plan/native-service-portal-section-schemas.js
var NativeServicePortalSectionSchema = class {
  HashContext;
  constructor(HashContext) {
    this.HashContext = HashContext;
  }
  GetSchema(_updating) {
    return this.InputSchemaJson;
  }
};
function relaxNativeServicePortalUpdateValues(node3) {
  if (node3 instanceof NativeJsonDomObject) {
    for (const keyword of ["default", "enum", "minLength", "maxLength", "pattern", "format", "minimum", "maximum"])
      node3.remove(keyword);
    for (const [, value3] of node3)
      relaxNativeServicePortalUpdateValues(value3);
  } else if (node3 instanceof NativeJsonDomArray)
    for (const value3 of node3)
      relaxNativeServicePortalUpdateValues(value3);
}
var NativeServicePortalGroupsSectionSchema = class extends NativeServicePortalSectionSchema {
  get Parameter() {
    return "groups";
  }
  get InputSchemaJson() {
    return nativeServicePortalGroupsInputSchemaJson;
  }
  GetSchema(updating) {
    const schema4 = nativeListObject(NativeJsonDomNode.parse(this.InputSchemaJson, void 0, {}, this.HashContext));
    if (updating)
      relaxNativeServicePortalUpdateValues(schema4);
    return schema4.toJsonString();
  }
};
var NativeServicePortalResourcesSectionSchema = class extends NativeServicePortalSectionSchema {
  get Parameter() {
    return "resource";
  }
  get InputSchemaJson() {
    return nativeServicePortalResourcesInputSchemaJson;
  }
  GetSchema(updating) {
    const schema4 = nativeListObject(NativeJsonDomNode.parse(this.InputSchemaJson, void 0, {}, this.HashContext));
    if (updating) {
      for (const collection of ["listResources", "dashboardResources"]) {
        const items = nativeListObject(nativeListObject(nativeListObject(schema4.get("$defs")).get(collection)).get("items"));
        const array19 = new NativeJsonDomArray([NativeJsonDomNode.convertFromValue("id", nativeJsonDomTypes.string)], void 0, this.HashContext);
        items.set("required", array19);
      }
      const menu = nativeListObject(nativeListObject(schema4.get("$defs")).get("menuItem")).asObject();
      const alternatives = nativeListObject(menu.get("oneOf")).deepClone().asArray();
      menu.remove("oneOf");
      menu.set("anyOf", alternatives);
      alternatives.add(NativeJsonDomNode.parse(nativeServicePortalResourcesUpdateMenuSchemaJson, void 0, {}, this.HashContext));
      relaxNativeServicePortalUpdateValues(schema4);
      nativeListObject(nativeListObject(nativeListObject(schema4.get("properties")).get("resource")).get("properties")).set("changes", NativeJsonDomNode.parse(nativeServicePortalResourcesUpdateChangesSchemaJson, void 0, {}, this.HashContext));
    }
    return schema4.toJsonString();
  }
};
var NativeServicePortalListFormsSectionSchema = class extends NativeServicePortalSectionSchema {
  get Parameter() {
    return "listForms";
  }
  get InputSchemaJson() {
    return nativeServicePortalListFormsInputSchemaJson;
  }
};
var NativeServicePortalPermissionsSectionSchema = class extends NativeServicePortalSectionSchema {
  get Parameter() {
    return "permissions";
  }
  get InputSchemaJson() {
    return nativeServicePortalPermissionsInputSchemaJson;
  }
};
var NativeServicePortalUserViewSectionSchema = class extends NativeServicePortalSectionSchema {
  get Parameter() {
    return "layoutView";
  }
  get InputSchemaJson() {
    return nativeServicePortalUserViewInputSchemaJson;
  }
};
var nativeServicePortalGroupsInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": [\n    "groups"\n  ],\n  "properties": {\n    "groups": {\n      "type": "array",\n      "maxItems": 200,\n      "description": "Group changes merged with existing groups. All Users is a read-only virtual group, available automatically and never persisted as a custom group. New groups omit ID and Code; the tool generates both. To edit an existing group, use its ID and only changed Name/Description. Delete a queried custom group with {ID,delete:true}. Omitted groups are preserved.",\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "properties": {\n          "ID": {\n            "type": "string",\n            "pattern": "^[1-9][0-9]*$",\n            "description": "Existing group ID for editing or deleting; omit for a new group."\n          },\n          "delete": { "type": "boolean", "const": true },\n          "Name": {\n            "type": "string",\n            "minLength": 1\n          },\n          "Description": {\n            "type": "string",\n            "maxLength": 200\n          }\n        },\n        "if": { "required": ["delete"] },\n        "then": { "required": ["ID"], "maxProperties": 2 },\n        "anyOf": [\n          { "required": ["ID", "delete"] },\n          {\n            "required": [\n              "Name"\n            ]\n          },\n          {\n            "required": [\n              "ID",\n              "Description"\n            ]\n          }\n        ]\n      }\n    }\n  }\n}';
var nativeServicePortalResourcesInputSchemaJson = `{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "resource"
  ],
  "properties": {
    "resource": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "lists": {
          "$ref": "#/$defs/listResources",
          "description": "Omit to include all eligible Context lists by default on creation. Supply exactly the user's approved selection to override that default, including [] for no lists. Updates preserve omitted lists."
        },
        "dashboards": {
          "$ref": "#/$defs/dashboardResources",
          "description": "Explicit page selection, including [] for none; omission uses Context pages on creation and preserves existing pages on updates."
        },
        "menus": {
          "$ref": "#/$defs/menuResources",
          "description": "Optional ordered navigation tree, independent of resource exposure. Resource entries reference selected sources; links and classes groups use generated GUIDs when new. Creation defaults to lists followed by dashboards; updates preserve omitted menus."
        }
      }
    }
  },
  "$defs": {
    "listResources": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "type"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "type": {
            "type": "integer",
            "enum": [
              1,
              16
            ]
          },
          "title": {
            "type": [
              "string",
              "null"
            ]
          },
          "isHidden": {
            "type": "boolean",
            "default": false
          }
        }
      }
    },
    "dashboardResources": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "type"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "type": {
            "type": "integer",
            "const": 103
          },
          "title": {
            "type": [
              "string",
              "null"
            ]
          },
          "isHidden": {
            "type": "boolean",
            "default": false
          }
        }
      }
    },
    "menuResources": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/menuItem"
      }
    },
    "menuItem": {
      "oneOf": [
        {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "type"
          ],
          "properties": {
            "id": {
              "type": "string",
              "minLength": 1
            },
            "type": {
              "type": "integer",
              "enum": [
                1,
                16,
                103
              ]
            },
            "title": {
              "type": [
                "string",
                "null"
              ]
            },
            "isHidden": {
              "type": "boolean",
              "default": false
            },
            "displayname": {
              "type": [
                "string",
                "null"
              ]
            },
            "icon": {
              "type": [
                "string",
                "null"
              ]
            }
          }
        },
        {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "type",
            "displayname",
            "url"
          ],
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid",
              "description": "Omit for new links; the tool generates a GUID. Preserve existing IDs on updates."
            },
            "type": {
              "const": "link"
            },
            "displayname": {
              "type": "string",
              "minLength": 1
            },
            "url": {
              "type": "string",
              "minLength": 1
            },
            "icon": {
              "type": [
                "string",
                "null"
              ]
            },
            "isHidden": {
              "type": "boolean"
            }
          }
        },
        {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "type",
            "title",
            "childs"
          ],
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid",
              "description": "Omit for new groups; the tool generates a GUID. Preserve existing IDs on updates."
            },
            "type": {
              "const": "classes"
            },
            "title": {
              "type": "string",
              "minLength": 1
            },
            "childs": {
              "$ref": "#/$defs/menuResources"
            },
            "icon": {
              "type": [
                "string",
                "null"
              ]
            },
            "isHidden": {
              "type": "boolean"
            }
          }
        }
      ]
    }
  }
}`;
var nativeServicePortalResourcesUpdateMenuSchemaJson = '{"type":"object","additionalProperties":false,"required":["id"],"properties":{\n  "id":{"type":"string","minLength":1},\n  "type":{"anyOf":[{"type":"integer","enum":[1,16,103]},{"enum":["link","classes"]}]},\n  "title":{"type":["string","null"]},"displayname":{"type":["string","null"]},"url":{"type":"string"},\n  "icon":{"type":["string","null"]},"isHidden":{"type":"boolean"},\n  "childs":{"$ref":"#/$defs/menuResources"}\n}}';
var nativeServicePortalResourcesUpdateChangesSchemaJson = '{"type":"array","items":{"type":"object","additionalProperties":false,"required":["id","type","enabled"],\n  "properties":{"id":{"type":"string","minLength":1},"type":{"enum":[1,16,103]},"enabled":{"type":"boolean"},"title":{"type":"string"}}}}';
var nativeServicePortalListFormsInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": [\n    "listForms"\n  ],\n  "properties": {\n    "listForms": {\n      "type": "array",\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "required": [\n          "listId",\n          "forms"\n        ],\n        "properties": {\n          "listId": {\n            "type": "string",\n            "pattern": "^[1-9][0-9]*$"\n          },\n          "forms": {\n            "type": "array",\n            "minItems": 1,\n            "items": {\n              "type": "object",\n              "additionalProperties": false,\n              "required": [\n                "type"\n              ],\n              "properties": {\n                "type": {\n                  "enum": [\n                    "add",\n                    "edit",\n                    "view"\n                  ]\n                },\n                "id": {\n                  "type": "string",\n                  "minLength": 1\n                },\n                "opentype": {\n                  "type": "object",\n                  "additionalProperties": false,\n                  "properties": {\n                    "open": {\n                      "description": "modal: dialog; slide: slide-in panel; new: full page. current is retained for compatibility with existing routing records.",\n                      "enum": [\n                        "current",\n                        "modal",\n                        "slide",\n                        "new"\n                      ]\n                    },\n                    "size": {\n                      "description": "Numeric size: Default=-1, Normal=0, Small=1, Large=2, FullScreen=3. Applies to modal and slide; new uses a full page.",\n                      "enum": [\n                        -1,\n                        0,\n                        1,\n                        2,\n                        3\n                      ]\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}';
var nativeServicePortalPermissionsInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": [\n    "permissions"\n  ],\n  "properties": {\n    "permissions": {\n      "type": "array",\n      "items": {\n        "type": "object",\n        "additionalProperties": false,\n        "oneOf": [\n          {"required":["ID"],"not":{"anyOf":[{"required":["ItemID"]},{"required":["PermObjID"]}]}},\n          {"required":["ItemID","PermObjID"],"anyOf":[{"required":["Perm"]},{"required":["Ext"]}],"not":{"anyOf":[{"required":["ID"]},{"required":["delete"]}]}}\n        ],\n        "minProperties": 2,\n        "if": {"required":["delete"]},\n        "then": {"maxProperties":2},\n        "properties": {\n          "ID": {\n            "type": "string",\n            "pattern": "^[1-9][0-9]*$"\n          },\n          "ItemID": {"type":"string","pattern":"^[1-9][0-9]*$","description":"Selected list ID, paired with PermObjID instead of ID. Engine resolves the list/group pair and assigns a record ID when needed."},\n          "PermObjID": {"type":"string","pattern":"^[1-9][0-9]*$","description":"Portal group ID, including All Users=999999. First grants require positive Perm."},\n          "delete": {\n            "type": "boolean",\n            "const": true,\n            "description": "Delete this existing permission record by its queried ID. Do not include other changes."\n          },\n          "Perm": {\n            "description": "Native bits: Access=1, Write=2, Manage=4, Add=8, Edit=16, Delete=32, Export=64, Import=128; UI all=249. Final permission bitmask. Perm=0 clears; omission preserves the current mask.",\n            "type": "integer",\n            "minimum": 0,\n            "maximum": 2147483647\n          },\n          "Ext": {\n            "type": "object",\n            "additionalProperties": false,\n            "required": [\n              "views"\n            ],\n            "properties": {\n              "views": {\n                "description": "Allowed same-list view IDs from the non-form Views index; form IDs and default are unsupported.",\n                "type": "array",\n                "uniqueItems": true,\n                "items": {\n                  "type": "string",\n                  "pattern": "^[1-9][0-9]*$"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}';
var nativeServicePortalUserViewInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": [\n    "layoutView"\n  ],\n  "properties": {\n    "layoutView": {\n      "type": "object",\n      "additionalProperties": false,\n      "not": { "required": ["query", "queryChanges"] },\n      "properties": {\n        "layout": {\n          "type": "array",\n          "items": {\n            "type": "object"\n          },\n          "description": "Ordered columns by FieldName; native identities/types are retained. Show, Order, Mobile and descriptor display labels may change."\n        },\n        "query": {\n          "type": "array",\n          "items": {\n            "type": "object"\n          },\n          "description": "Complete replacement of search descriptors by FieldName."\n        },\n        "queryChanges": {\n          "type": "object",\n          "additionalProperties": false,\n          "minProperties": 1,\n          "properties": {\n            "add": { "type": "array", "minItems": 1, "items": { "type": "string", "minLength": 1 } },\n            "remove": { "type": "array", "minItems": 1, "items": { "type": "string", "minLength": 1 } }\n          },\n          "description": "Add or remove selectable filter fields by FieldName. For approved new fields use ref:<InternalName>."\n        }\n      }\n    }\n  }\n}';

// dist/core/domains/design-plan/native-service-portal-sections.js
var plans4 = "Akmii.AIBuilder.Engine.DesignPlans.";
var string29 = { kind: "string" };
var boolean10 = { kind: "boolean" };
var element10 = { kind: "json-element", nullable: true };
var list6 = (type3) => ({ kind: "array", element: type3 });
var invalid25 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var blank6 = (value3) => value3 === null || isBuilderWhitespace(value3);
var NativeServicePortalGroupChange = class {
  ID = null;
  Name = null;
  Description = null;
  Delete = false;
  constructor(values3 = {}) {
    Object.assign(this, values3);
  }
};
var nativeServicePortalGroupChangeJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.App.ServicePortal.ServicePortalGroupChange",
  disallow: true,
  members: [
    { name: "ID", jsonName: "ID", type: string29 },
    { name: "Name", jsonName: "Name", type: string29 },
    { name: "Description", jsonName: "Description", type: string29 },
    { name: "Delete", jsonName: "delete", type: boolean10, ignore: "default" }
  ]
};
var NativeServicePortalBasicChanges = class {
  Name;
  IconUrl;
  LogoUrl;
  constructor(Name = null, IconUrl = null, LogoUrl = null) {
    this.Name = Name;
    this.IconUrl = IconUrl;
    this.LogoUrl = LogoUrl;
  }
};
var nativeServicePortalBasicChangesJsonType = {
  kind: "object",
  name: plans4 + "ServicePortalBasicChanges",
  constructorParameters: true,
  disallow: true,
  members: [{ name: "Name", type: string29 }, { name: "IconUrl", type: string29 }, { name: "LogoUrl", type: string29 }]
};
var NativeServicePortalUserFieldChange = class {
  Type;
  FieldName;
  DisplayName;
  InternalName;
  DefaultValue;
  IsUnique;
  Rules;
  constructor(Type, FieldName = null, DisplayName = null, InternalName = null, DefaultValue = new NativeJsonElement(), IsUnique = null, Rules = null) {
    this.Type = Type;
    this.FieldName = FieldName;
    this.DisplayName = DisplayName;
    this.InternalName = InternalName;
    this.DefaultValue = DefaultValue;
    this.IsUnique = IsUnique;
    this.Rules = Rules;
  }
};
var nativeServicePortalUserFieldChangeJsonType = {
  kind: "object",
  name: plans4 + "ServicePortalUserFieldChange",
  constructorParameters: true,
  disallow: true,
  members: [
    { name: "Type", jsonName: "type", type: string29 },
    { name: "FieldName", jsonName: "fieldName", type: string29 },
    { name: "DisplayName", jsonName: "displayName", type: string29 },
    { name: "InternalName", jsonName: "internalName", type: string29 },
    { name: "DefaultValue", jsonName: "defaultValue", type: { kind: "json-element" }, ignore: "default" },
    { name: "IsUnique", jsonName: "isUnique", type: { kind: "boolean", nullable: true } },
    { name: "Rules", jsonName: "rules", type: element10 }
  ]
};
var NativeServicePortalUserFormChange = class {
  Key;
  Operation;
  FormId;
  Title;
  Requirement;
  Bindings;
  constructor(Key, Operation, FormId = null, Title = null, Requirement = null, Bindings = null) {
    this.Key = Key;
    this.Operation = Operation;
    this.FormId = FormId;
    this.Title = Title;
    this.Requirement = Requirement;
    this.Bindings = Bindings;
  }
};
var nativeServicePortalUserFormChangeJsonType = {
  kind: "object",
  name: plans4 + "ServicePortalUserFormChange",
  constructorParameters: true,
  disallow: true,
  members: [
    { name: "Key", jsonName: "key", type: string29 },
    { name: "Operation", jsonName: "operation", type: string29 },
    { name: "FormId", jsonName: "formId", type: string29 },
    { name: "Title", jsonName: "title", type: string29 },
    { name: "Requirement", jsonName: "requirement", type: string29 },
    { name: "Bindings", jsonName: "bindings", type: element10 }
  ]
};
var NativeServicePortalSections = class _NativeServicePortalSections {
  Groups = null;
  Resources = null;
  View = null;
  UserViewId = null;
  UserFields = null;
  UserFieldDeletes = null;
  UserFieldDeletion = null;
  UserForms = null;
  ListForms = null;
  Permissions = null;
  DefaultGroupId = null;
  CustomCss = null;
  AppearanceSettings = null;
  Basic = null;
  RequiresUserFormWork = null;
  RefreshResources = false;
  #bindings;
  constructor(bindings, values3 = {}) {
    this.#bindings = bindings;
    Object.assign(this, values3);
  }
  WithRecord(values3) {
    const copy = new _NativeServicePortalSections(this.#bindings, { ...this });
    return Object.assign(copy, nativeListObject(values3)());
  }
  /** Deferred, original tuple order: construct each Section before evaluating/serializing its supplied input. */
  static *OrderedRequests(sections, bindings) {
    const groupsSection = new NativeServicePortalGroupsSectionSchema(bindings.HashContext);
    const groups = sections?.Groups;
    yield ["groups", groupsSection, groups == null ? null : new NativeJsonElement(serializeNativeJson(groups, list6(nativeServicePortalGroupChangeJsonType), "context"), { maxDepth: resolveNativeJsonSerializerPolicy("context").maxDepth })];
    yield ["resources", new NativeServicePortalResourcesSectionSchema(bindings.HashContext), sections?.Resources ?? null];
    yield ["list-forms", new NativeServicePortalListFormsSectionSchema(bindings.HashContext), sections?.ListForms ?? null];
    yield ["permissions", new NativeServicePortalPermissionsSectionSchema(bindings.HashContext), sections?.Permissions ?? null];
    yield ["user-view", new NativeServicePortalUserViewSectionSchema(bindings.HashContext), sections?.View ?? null];
  }
  *Requests() {
    for (const [, section, input2] of _NativeServicePortalSections.OrderedRequests(this, this.#bindings))
      if (input2 !== null && input2.valueKind !== "Null")
        yield [section, input2];
  }
  Validate(updating) {
    if (this.Basic !== null && (!updating || this.Basic.Name !== null) && blank6(this.Basic.Name))
      invalid25("A Portal name must be nonempty.");
    if (this.AppearanceSettings !== null && (this.AppearanceSettings.valueKind !== "Object" || anyNativeListSequence(this.AppearanceSettings.enumerateObject(), (property7) => property7.name !== "appearance" && property7.name !== "navigator-menu" || property7.value.valueKind !== "Object")))
      invalid25("Appearance settings accept only appearance and navigator-menu object patches.");
    if (this.Groups !== null && this.Groups.some((group4) => group4 !== null && group4.ID === null && blank6(group4.Name)))
      invalid25("A new Portal group requires a nonempty name.");
    if (this.Groups !== null && this.Groups.some((group4) => group4 !== null && group4.ID === null && group4.Description !== null && group4.Description.length > 200))
      invalid25("A new Portal group description must not exceed 200 characters.");
    if (this.DefaultGroupId !== null) {
      const target6 = this.DefaultGroupId;
      if (target6.startsWith("ref:")) {
        if (blank6(target6.slice(4)) || this.Groups === null || this.Groups.filter((group4) => nativeListObject(group4).ID === null && nativeListObject(group4).Name === target6.slice(4)).length !== 1)
          invalid25("DefaultGroupId ref:<name> must identify exactly one approved new group by its exact Name.");
      } else {
        const parsed = this.#bindings.Primitives.TryParseInt64InvariantNone(target6);
        if (!parsed.Success || parsed.Value <= 0n)
          invalid25("DefaultGroupId must be a positive string ID or ref:<name> for an approved new group.");
      }
    }
    for (const [section, input2] of this.Requests()) {
      const schema4 = compileNativeJsonSchemaRaw(section.GetSchema(updating));
      const text58 = serializeNativeJson(/* @__PURE__ */ new Map([[section.Parameter, input2]]), { kind: "dictionary", value: { kind: "json-element" }, comparer: "ordinal" });
      if (!schema4.evaluateHierarchyText(text58).valid)
        invalid25(`The approved Portal ${section.Parameter} configuration is invalid.`);
    }
    if (this.Resources?.valueKind === "Object")
      validateNativeServicePortalResourceChanges(this.Resources, this.#bindings.Primitives);
  }
  ValidateGroupTargets(baseline) {
    if (this.Groups === null)
      return;
    const portal = baseline?.Portal;
    validateNativeServicePortalGroupTargets(this.Groups, portal?.Groups ?? [], this.#bindings.Primitives);
    for (const change of nativeListEnumerable(this.Groups))
      if (nativeListObject(change).Delete) {
        if (nativeListObject(change).ID === this.DefaultGroupId)
          invalid25("A group selected as the default cannot also be deleted.");
        const id11 = this.#bindings.Primitives.ParseInt64Invariant(nativeListObject(change).ID);
        validateNativeServicePortalGroupRemoval(id11, nativeListObject(portal).DefaultGroupId, nativeListObject(portal).Perms, this.#bindings.Primitives);
      }
  }
  ValidateDefaultGroup(baseline) {
    const target6 = this.DefaultGroupId;
    if (target6 === null || target6.startsWith("ref:"))
      return;
    if (target6 !== "999999" && (baseline === null || !anyNativeListSequence(nativeListObject(baseline.Portal).Groups, (group4) => this.#bindings.Primitives.FormatInt64Invariant(nativeListObject(group4).ID) === target6)))
      invalid25("DefaultGroupId must identify a group in the fixed Portal baseline or an approved new group via ref:<name>.");
  }
  ResolveReferences(tree, node3, requireSaved) {
    if (this.Resources === null || this.Resources.valueKind !== "Object")
      return this;
    const resolved = nativeListObject(NativeJsonDomNode.parse(this.Resources.getRawText(), void 0, {}, this.#bindings.HashContext)).asObject();
    const visit3 = (value3) => {
      if (value3 instanceof NativeJsonDomArray) {
        for (const child2 of value3)
          visit3(child2);
        return;
      }
      if (!(value3 instanceof NativeJsonDomObject))
        return;
      const idValue = value3.get("id");
      if (idValue instanceof NativeJsonDomValue) {
        const read7 = idValue.tryGetValue(nativeJsonDomTypes.string);
        if (read7.success && nativeListObject(read7.value).startsWith("ref:")) {
          const id11 = read7.value;
          const dependency2 = this.#bindings.Primitives.SingleOrDefault(nativeListObject(tree).Nodes, (candidate2) => {
            if (nativeListObject(candidate2).Key !== id11.slice(4))
              return false;
            const execution = nativeListObject(node3).ExecutionDependsOn, candidateId = nativeListObject(candidate2).NodeId;
            return anyNativeListSequence(execution, (value4) => value4 === candidateId);
          }) ?? invalid25("Portal resource references must identify an explicit execution dependency.");
          const type3 = dependency2.PlannerAgentType === "DataListPlanAgent" ? 1 : dependency2.PlannerAgentType === "DocmentLibraryPlanAgent" ? 16 : dependency2.PlannerAgentType === "DashboardPlanAgent" ? 103 : invalid25("Unsupported Portal resource dependency.");
          const suppliedType = value3.get("type");
          if (suppliedType instanceof NativeJsonDomValue) {
            const actualType = suppliedType.tryGetValue(nativeJsonDomTypes.int32);
            if (!actualType.success || actualType.value !== type3)
              invalid25("The Portal resource type differs from its approved dependency.");
          }
          if (value3.get("type") === null)
            value3.set("type", NativeJsonDomNode.convertFromValue(type3, nativeJsonDomTypes.int32));
          if (value3.get("title") === null)
            value3.set("title", NativeJsonDomNode.convertFromValue(dependency2.Title, nativeJsonDomTypes.string));
          if (requireSaved) {
            const saved = this.#bindings.Primitives.TryGetSavedObject(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, dependency2.NodeId);
            if (!saved.Success || nativeListObject(nativeListObject(saved.Value).ObjectRef).Kind !== (type3 === 103 ? "dashboard" : "datalist"))
              invalid25("Save the approved Portal resource dependency before Portal execution.");
            value3.set("id", NativeJsonDomNode.convertFromValue(nativeListObject(nativeListObject(saved.Value).ObjectRef).Id, nativeJsonDomTypes.string));
          }
        }
      }
      for (const [, child2] of [...value3])
        visit3(child2);
    };
    visit3(resolved);
    return this.WithRecord(() => ({ Resources: this.#bindings.Primitives.SerializeJsonObjectToElement(resolved) }));
  }
  Normalize() {
    return this.WithRecord(() => ({
      Resources: _NativeServicePortalSections.Parse(this.Resources),
      View: _NativeServicePortalSections.Parse(this.View),
      ListForms: _NativeServicePortalSections.Parse(this.ListForms),
      Permissions: _NativeServicePortalSections.Parse(this.Permissions),
      AppearanceSettings: _NativeServicePortalSections.Parse(this.AppearanceSettings),
      UserFields: _NativeServicePortalSections.Parse(this.UserFields),
      UserForms: _NativeServicePortalSections.Parse(this.UserForms)
    }));
  }
  static Parse(value3) {
    if (value3 === null || value3.valueKind === "Null")
      return null;
    return value3.valueKind === "String" ? deserializeNativeJson(value3.getString(), { kind: "json-element" }) : value3;
  }
  static Schema(hashContext) {
    return nativeListObject(NativeJsonDomNode.parse(nativeServicePortalSectionsSchemaText, void 0, {}, hashContext)).asObject();
  }
};
function validateNativeServicePortalGroupTargets(changes, existing, primitives) {
  const ids = /* @__PURE__ */ new Set();
  for (const value3 of nativeListEnumerable(changes)) {
    const change = nativeListObject(value3), id11 = change.ID;
    if (id11 === null)
      continue;
    if (id11 === primitives.FormatInt64Invariant(999999n))
      invalid25("The virtual All Users group cannot be changed or deleted.");
    if (ids.has(id11))
      invalid25("Duplicate Portal group target.");
    ids.add(id11);
    if (!anyNativeListSequence(existing, (group4) => nativeListObject(group4).ID > 0n && primitives.FormatInt64Invariant(nativeListObject(group4).ID) === id11))
      invalid25("The group ID must identify an existing group in this Portal.");
  }
}
function validateNativeServicePortalGroupRemoval(id11, defaultGroupId, permissions2, primitives) {
  if (id11 === 999999n)
    invalid25("The virtual All Users group cannot be deleted.");
  if (id11 === defaultGroupId)
    invalid25("Change the default Portal group before deleting it.");
  if (anyNativeListSequence(permissions2, (row) => nativeListObject(row).PermType === 3 && nativeListObject(row).PermObjID === primitives.FormatInt64Invariant(id11)))
    invalid25("Remove the group's Portal permission records before deleting it.");
}
var NativeServicePortalResourceChange = class {
  Id;
  Type;
  Enabled;
  constructor(Id, Type, Enabled) {
    this.Id = Id;
    this.Type = Type;
    this.Enabled = Enabled;
  }
  get Collection() {
    return this.Type === 103 ? "dashboards" : "lists";
  }
};
function readNativeServicePortalResourceChanges(input2, primitives) {
  const changes = input2.tryGetProperty("changes");
  if (changes === void 0)
    return [];
  const seen = /* @__PURE__ */ new Set(), result3 = [];
  for (const item3 of changes.enumerateArray()) {
    const id11 = item3.getProperty("id").getString();
    if (blank6(id11) || seen.has(id11))
      invalid25("Portal resource changes require unique IDs and type 1, 16 or 103.");
    seen.add(id11);
    const type3 = primitives.TryGetInt32(item3.getProperty("type"));
    if (!type3.Success || ![1, 16, 103].includes(type3.Value))
      invalid25("Portal resource changes require unique IDs and type 1, 16 or 103.");
    const change = new NativeServicePortalResourceChange(id11, type3.Value, item3.getProperty("enabled").getBoolean());
    if (input2.tryGetProperty(change.Collection) !== void 0)
      invalid25(`Use resource changes or a full ${change.Collection} replacement, not both.`);
    if (!change.Enabled && nativeListObject(id11).startsWith("ref:"))
      invalid25("Only enabling a resource can reference a newly saved dependency.");
    result3.push(change);
  }
  return result3;
}
function validateNativeServicePortalResourceChanges(input2, primitives) {
  readNativeServicePortalResourceChanges(input2, primitives);
}
function createNativeServicePortalSectionsJsonType(deletionPlan) {
  const optional6 = (name, type3) => ({ name, type: type3, ignore: "null" });
  return { kind: "object", name: plans4 + "ServicePortalSections", disallow: true, members: [
    { name: "Groups", type: list6(nativeServicePortalGroupChangeJsonType) },
    { name: "Resources", type: element10 },
    { name: "View", type: element10 },
    optional6("UserViewId", string29),
    optional6("UserFields", element10),
    optional6("UserFieldDeletes", list6(string29)),
    optional6("UserFieldDeletion", deletionPlan),
    optional6("UserForms", element10),
    optional6("ListForms", element10),
    optional6("Permissions", element10),
    optional6("DefaultGroupId", string29),
    optional6("CustomCss", string29),
    optional6("AppearanceSettings", element10),
    optional6("Basic", nativeServicePortalBasicChangesJsonType),
    optional6("RequiresUserFormWork", { kind: "boolean", nullable: true }),
    { name: "RefreshResources", type: boolean10, ignore: "default" }
  ] };
}
var nativeServicePortalSectionsSchemaText = '{"type":["object","null"],"additionalProperties":false,"required":["groups","resources","view","defaultGroupId","listForms","permissions","customCss","appearanceSettings","basic","requiresUserFormWork","userViewId","userFields","userFieldDeletes","userForms"],"properties":{\n  "userViewId":{"type":["string","null"],"description":"Exact LayoutID of the existing PortalUser view being edited. Null only for native portal creation or an unchanged view."},\n  "userFields":{"type":["string","null"],"description":"JSON-encoded array of field upserts: {type,fieldName?,displayName?,internalName?,defaultValue?,isUnique?,rules?}. FieldName targets an existing custom field of the same type. Omit it and provide displayName/internalName to create. Do not edit system fields."},\n  "userFieldDeletes":{"type":["array","null"],"items":{"type":"string"},"description":"Exact FieldIDs of existing custom fields explicitly requested for deletion. Engine derives reference cleanup."},\n  "userForms":{"type":["string","null"],"description":"JSON-encoded ordered array of {key,operation,formId?,title?,requirement?,bindings?}. operation is upsert, copy or delete. Copy requires the exact source form LayoutID as formId and a unique new title; omit requirement and bindings. Existing forms use exact LayoutID; omit formId for a new custom form. For Portal creation, use formId:default as the first operation to customize the native default form. For bindings use {add|edit|view:{opentype?,modalsize?}}. Place replacement form/binding before deletion."},\n  "requiresUserFormWork":{"type":"boolean","description":"True when the plan requires model work on a PortalUser form or its bindings, including creation, editing or deletion. False when the approved sections fully describe the operation. Business-list routing in listForms does not count."},\n  "basic":{"type":"object","additionalProperties":false,"required":["name","iconUrl","logoUrl"],"properties":{\n    "name":{"type":["string","null"],"description":"Exact user-confirmed Portal name on creation or rename; otherwise null."},\n    "iconUrl":{"type":["string","null"],"description":"Inspected Portal icon URL; null preserves, empty clears."},\n    "logoUrl":{"type":["string","null"],"description":"Inspected Portal logo URL; null preserves, empty clears."}\n  }},\n  "appearanceSettings":{"type":["string","null"],"description":"JSON-encoded Portal.Settings patch containing only changed appearance (header) and/or navigator-menu (layout and styles) fields. Use the Portal settings schema. Null preserves both. Menu entries belong in resources.menus."},\n  "customCss":{"type":["string","null"],"description":"Complete final CSS text for Portal.Settings.customcss, without Markdown fences. Null preserves current CSS; an empty string clears it."},\n  "defaultGroupId":{"type":["string","null"],"description":"Default group choice: existing Portal group ID, 999999 (All Users), or ref:<exact Name> for exactly one new group in groups. Null preserves the current/default value. Engine saves new groups before assigning the default; never generate group IDs."},\n  "groups":{"type":["array","null"],"description":"Approved additions, edits or explicit deletions. Use ID:null for additions and queried IDs for edits or deletions. Null preserves all groups.","items":{"anyOf":[{\n    "type":"object","additionalProperties":false,"required":["ID","Name","Description"],"properties":{\n      "ID":{"type":["string","null"]},"Name":{"type":["string","null"]},"Description":{"type":["string","null"]}\n    }},{"type":"object","additionalProperties":false,"required":["ID","delete"],"properties":{\n      "ID":{"type":"string"},"delete":{"type":"boolean","const":true}\n    }}]}},\n  "listForms":{"type":["string","null"],"description":"JSON-encoded array of {listId,forms:[{type:add|edit|view,id:default or same-list form ID,opentype:{open:current|modal|slide|new,size:-1|0|1|2|3}}]}. Only requested actions change. Null preserves routing."},\n  "permissions":{"type":["string","null"],"description":"JSON-encoded permission array: existing {ID or ItemID+PermObjID,Perm?,Ext?:{views:[same-list view IDs]}}, first grant {ItemID,PermObjID,Perm,Ext?}, or deletion {ID,delete:true}. Prefer list/group pairs from the full Portal permission baseline. Engine retains positive IDs and assigns IDs to new or zero-ID rows; never invent IDs. Native bits: Read/Access=1, Write=2, Manage=4, New=8, Edit=16, Delete=32, Export=64, Import=128; Portal UI all=249. Perm is the final mask. Compute partial changes from the baseline and preserve unrelated bits; Perm=0 clears. Ext-only omits Perm. Ext.views excludes forms/default. Null preserves."},\n  "resources":{"type":["string","null"],"description":"JSON-encoded Portal resource change. For each requested update toggle use {changes:[{id,type:1|16|103,enabled:true|false}]}. Map application inventory List to 1, Document to 16, and Dashboard (page) to 103, regardless of inventory type numbers. Use lists/dashboards arrays only for explicit full replacement or creation. Supply a full menus tree only for an explicit menu change. Null preserves; {} requests Context defaults on creation. Use ref:<key> only for declared execution dependencies."},\n  "view":{"type":["string","null"],"description":"JSON-encoded PortalUser view patch. layout sets display columns; query sets selectable filter fields. Each supplied array replaces that array in order; omit either to retain it. Use FieldName or ref:<InternalName> for an approved new field. Null preserves the view. Field definitions, view/field identities, sort/filter and permissions cannot change."}\n}}';

// dist/core/native-shared-resource.js
var nativeApplicationScopeJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.Infrastructure.AIApplicationScope",
  constructorParameters: true,
  members: [
    { name: "AppId", type: { kind: "int32" } },
    { name: "ListSetId", type: { kind: "string" } },
    { name: "AppCategory", type: { kind: "string" }, readOnly: true }
  ]
};
var nativeSharedResourceJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AISharedResource",
  constructorParameters: true,
  members: [
    ...["Ref", "Type", "Id", "Name"].map((name) => ({ name, type: { kind: "string" } })),
    { name: "OperationId", type: { kind: "string" }, defaultValue: null },
    { name: "ProducerRunId", type: { kind: "int64", nullable: true }, numberHandling: 3, defaultValue: null },
    { name: "Scope", type: nativeApplicationScopeJsonType, defaultValue: null }
  ]
};
var nativeSharedResourceDataJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AISharedResourceData",
  members: [
    { name: "Version", type: { kind: "int64" } },
    { name: "Resources", type: { kind: "array", element: nativeSharedResourceJsonType }, defaultValue: [] }
  ]
};
function nativeApplicationScopeEquals(left, right) {
  return left === right || left !== null && right !== null && left.AppId === right.AppId && left.ListSetId === right.ListSetId;
}
var blank7 = (value3) => value3 === null || isBuilderWhitespace(value3);
var invalid26 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeSharedResourceData = class _NativeSharedResourceData {
  Json;
  Version;
  Resources;
  constructor(Json, values3 = {}) {
    this.Json = Json;
    this.Version = values3.Version === void 0 ? 0n : values3.Version;
    this.Resources = values3.Resources === void 0 ? [] : values3.Resources;
  }
  static Parse(json6, primitives) {
    const data2 = json6 === null ? new _NativeSharedResourceData(primitives) : primitives.DeserializeSharedResourceData(json6) ?? invalid26("Shared resource data cannot be null.");
    data2.Validate();
    return data2;
  }
  Serialize() {
    this.Validate();
    return this.Json.SerializeSharedResourceData(this);
  }
  Validate() {
    if (this.Version < 0n || this.Resources === null)
      invalid26("Invalid shared resource version or collection.");
    const references2 = /* @__PURE__ */ new Set();
    const add = (reference) => {
      if (references2.has(reference))
        return false;
      references2.add(reference);
      return true;
    };
    const positive2 = (value3) => value3 !== null && value3 > 0n;
    for (const resource8 of nativeListEnumerable(this.Resources)) {
      let scope;
      if (resource8 === null || blank7(resource8.Ref) || blank7(resource8.Type) || blank7(resource8.Id) || blank7(resource8.Name) || !add(resource8.Ref) || blank7(resource8.OperationId) && !positive2(resource8.ProducerRunId) || resource8.ProducerRunId !== null && resource8.ProducerRunId <= 0n || (scope = resource8.Scope) !== null && (scope.AppId < 0 || blank7(scope.ListSetId)))
        invalid26("Shared resources require unique references, identities and a durable source.");
    }
  }
};

// dist/core/native-app-definition.js
var string30 = { kind: "string" };
var integer10 = { kind: "int32" };
var longString2 = { kind: "int64", longString: true };
var element11 = { kind: "json-element", nullable: true };
var record42 = (name, members2) => ({ kind: "object", name: "Akmii.AIBuilder.Engine.HostServices." + name, members: members2 });
var nativeAppPermissionDefinitionJsonType = record42("AppPermissionDefinition", [
  { name: "Perm", type: integer10 },
  { name: "PermType", type: integer10 },
  { name: "PermObjID", type: longString2 }
]);
var nativeAppThemeDefinitionJsonType = record42("AppThemeDefinition", [
  { name: "ID", type: string30, required: true },
  { name: "Type", type: integer10 },
  { name: "Name", type: string30, required: true },
  { name: "Description", type: string30 },
  { name: "Config", type: element11 },
  { name: "Ext", type: element11 }
]);
var nativeAppDefinitionJsonType = record42("AppDefinition", [
  { name: "ID", type: longString2 },
  { name: "Title", type: string30, required: true },
  { name: "Description", type: string30 },
  { name: "IconUrl", type: string30 },
  { name: "WorkspaceID", type: string30 },
  { name: "LayoutView", type: element11 },
  { name: "Perms", type: { kind: "array", element: nativeAppPermissionDefinitionJsonType }, defaultValue: [] },
  { name: "Themes", type: { kind: "array", element: nativeAppThemeDefinitionJsonType }, defaultValue: [] }
]);
var nativeAppConnectionDefinitionJsonType = record42("AppConnectionDefinition", [
  { name: "ID", type: longString2 },
  { name: "Type", type: integer10 },
  { name: "Name", type: string30, defaultValue: "" },
  { name: "Description", type: string30 },
  { name: "Config", type: element11 },
  { name: "Status", type: integer10 },
  { name: "UserConnectionID", type: string30 }
]);

// dist/core/domains/report/native-data-report-definition.js
var string31 = { kind: "string" };
var integer11 = { kind: "int32" };
var boolean11 = { kind: "boolean" };
var strings7 = { kind: "array", element: string31 };
var record43 = (name, members2) => ({ kind: "object", name: "Akmii.AIBuilder.Engine.Context." + name, members: members2 });
var nativeDataReportScheduleFrequencyDefinitionJsonType = record43("DataReportScheduleFrequencyDefinition", [
  { name: "Type", jsonName: "Type", type: integer11, required: true },
  { name: "Value", jsonName: "Value", type: strings7, required: true }
]);
var nativeDataReportScheduleNotifyDefinitionJsonType = record43("DataReportScheduleNotifyDefinition", [
  { name: "Admin", jsonName: "Admin", type: boolean11, defaultValue: true },
  { name: "EnableOther", jsonName: "EnableOther", type: boolean11 },
  { name: "Others", jsonName: "Others", type: strings7, defaultValue: [] }
]);
var nativeDataReportScheduleDefinitionJsonType = record43("DataReportScheduleDefinition", [
  { name: "Refresh", jsonName: "Refresh", type: boolean11, defaultValue: true },
  { name: "TimeZone", jsonName: "TimeZone", type: string31, required: true },
  { name: "Times", jsonName: "Times", type: strings7, required: true },
  { name: "Frequency", jsonName: "Frequency", type: nativeDataReportScheduleFrequencyDefinitionJsonType, required: true },
  { name: "Notify", jsonName: "Notify", type: nativeDataReportScheduleNotifyDefinitionJsonType, required: true }
]);
var nativeDataReportAttributeDefinitionJsonType = record43("DataReportAttributeDefinition", [{ name: "IsExport", jsonName: "isExport", type: boolean11, defaultValue: true }]);
var nativeDataReportInfoDefinitionJsonType = record43("DataReportInfoDefinition", [
  { name: "Id", jsonName: "ID", type: string31, required: true },
  { name: "Name", jsonName: "Name", type: string31, required: true },
  { name: "Description", jsonName: "Description", type: string31 },
  { name: "Status", jsonName: "Status", type: integer11, defaultValue: 1 },
  { name: "Attr", jsonName: "Attr", type: nativeDataReportAttributeDefinitionJsonType },
  { name: "Schedules", jsonName: "Schedules", type: nativeDataReportScheduleDefinitionJsonType, required: true },
  { name: "ScheduleTimes", jsonName: "ScheduleTimes", type: strings7 },
  { name: "Resource", jsonName: "Resource", type: string31, required: true }
]);
var nativeDataReportDefinitionJsonType = record43("DataReportDefinition", [
  { name: "ListInfo", jsonName: "listInfo", type: nativeDataListInfoDefinitionJsonType, required: true },
  { name: "Fields", jsonName: "fields", type: { kind: "array", element: nativeDataListFieldDefinitionJsonType }, defaultValue: [] },
  { name: "Views", jsonName: "views", type: { kind: "array", element: nativeDataListLayoutDefinitionJsonType }, defaultValue: [] },
  { name: "DataReport", jsonName: "datareport", type: nativeDataReportInfoDefinitionJsonType, required: true }
]);

// dist/core/native-image-attachment.js
var nativeBuilderImageMaxSizeBytes = 10 * 1024 * 1024;
var NativeBuilderImageAttachment = class _NativeBuilderImageAttachment {
  Primitives;
  Url;
  Id;
  Name;
  MediaType;
  SizeBytes;
  Width;
  Height;
  ContentHash;
  constructor(Primitives, values3) {
    this.Primitives = Primitives;
    this.Url = values3.Url;
    this.Id = values3.Id;
    this.Name = values3.Name;
    this.MediaType = values3.MediaType;
    this.SizeBytes = values3.SizeBytes;
    this.Width = values3.Width === void 0 ? null : values3.Width;
    this.Height = values3.Height === void 0 ? null : values3.Height;
    this.ContentHash = values3.ContentHash === void 0 ? null : values3.ContentHash;
  }
  get HasInspectionHash() {
    const hash = this.ContentHash;
    if (hash === null || hash.length !== 64)
      return false;
    for (let index3 = 0; index3 < hash.length; index3++)
      if (!this.Primitives.UriIsHexDigit(hash[index3]))
        return false;
    return true;
  }
  get HasCompleteInspection() {
    if (!this.HasInspectionHash)
      return false;
    const size = this.SizeBytes;
    if (size === null || size <= 0n || size > BigInt(nativeBuilderImageMaxSizeBytes))
      return false;
    const width = this.Width;
    if (width === null || width <= 0)
      return false;
    const height = this.Height;
    if (height === null || height <= 0)
      return false;
    const mediaType = this.MediaType;
    return mediaType !== null && !isBuilderWhitespace(mediaType);
  }
  With(values3) {
    return new _NativeBuilderImageAttachment(this.Primitives, { ...this, ...values3 });
  }
};
var nativeBuilderImageAttachmentJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Models.AIBuilderImageAttachment",
  constructorParameters: true,
  members: [
    ...["Url", "Id", "Name", "MediaType"].map((name) => ({ name, type: { kind: "string" } })),
    { name: "SizeBytes", type: { kind: "int64", nullable: true } },
    { name: "Width", type: { kind: "int32", nullable: true }, defaultValue: null },
    { name: "Height", type: { kind: "int32", nullable: true }, defaultValue: null },
    { name: "ContentHash", type: { kind: "string" }, ignore: "null", constructorParameter: false }
  ]
};

// dist/core/domains/app/native-context-json.js
function createNativeAppAgentJsonTypes() {
  return {
    Requirements: { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAgentRequirements", members: [
      { name: "PlanRef", type: nativePlanRefJsonType },
      { name: "TreeHash", type: { kind: "string" } },
      { name: "Context", type: { kind: "dictionary", collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal", value: { kind: "json-element" } }, defaultValue: new NativeJsonDictionary({ kind: "json-element" }) }
    ] },
    State: { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAgentState", members: [
      { name: "AppliedChildArtifacts", type: { kind: "dictionary", collection: "System.Collections.Generic.IReadOnlyDictionary`2", value: { kind: "string" } }, defaultValue: new NativeJsonDictionary({ kind: "string" }) },
      { name: "Definition", type: { kind: "json-element", nullable: true }, readOnly: true, defaultValue: null }
    ] }
  };
}
function readNativeAppAgentRequirements(json6, types3) {
  return deserializeNativeJson(json6, types3.Requirements, "context");
}
function writeNativeAppAgentRequirements(value3, types3) {
  return serializeNativeJson(value3, types3.Requirements, "context");
}
function readNativeAppAgentState(json6, types3) {
  return deserializeNativeJson(json6, types3.State, "context");
}
function writeNativeAppAgentState(value3, types3) {
  return serializeNativeJson(value3, types3.State, "context");
}
export { nativeBuilderImageAttachmentJsonType, nativeApplicationScopeJsonType, nativeServicePortalUserFieldChangeJsonType, serializeNativeExpressionReferenceHtml, nativeFormReportViewRequirementJsonType, nativeDataReportPlanFlowJsonType, nativeDesignPlanTarget, nativeServicePortalUserFormChangeJsonType, nativeRequirementSourceJsonType, nativeDesignRequirementJsonType, nativeDesignPlanSaveResultJsonType, nativeBuilderImageMaxSizeBytes, validateNativeServicePortalGroupRemoval, NativeComponentPermissionRules, isNativeDesignPlanAppChild, NativeServicePortalListFormsSectionSchema, NativeServicePortalPermissionsSectionSchema, resolveNativeDesignPlanCopilotTargets, nativeAppPublicationJsonType, readNativeServicePortalResourceChanges, NativeAppSettingsPlanCatalog, nativeDesignPlanWorkflowPermissionGroupRefs, validateNativeDesignPlanWorkflowPermissionGroupDependencies, nativePermissionMemberType, NativeListGroupInfo, validateNativeServicePortalGroupTargets, NativeDataListPermissionChanges, nativeAppPublishStatusJsonType, NativeServicePortalSections, NativeServicePortalDomain, serializeNativeWorkflowExpression, nativeApplicationScopeEquals, nativeWorkflowReportFieldJsonType, nativeWorkflowReportSourceJsonType, nativeDataReportPlanFieldJsonType, nativeDataReportPlanJoinKeyJsonType, nativeDataReportPlanJoinJsonType, nativeDataReportPlanComponentJsonType, nativeWorkflowPermissionSaveJsonType, nativeDataListPermissionSaveJsonType, nativeResourcePermissionSaveJsonType, nativeAppPublishKindJsonType, nativeAppPublishRequestJsonType, nativeAppPublishErrorJsonType, nativeAppPublishResultJsonType, nativeAkAgentApplicationResourceJsonType, nativeAkAgentApplicationSourceJsonType, createNativeDesignPlanModelJsonTypes, createNativeResourceBaseline, createNativeResourceBaselineRefJsonType, createNativeResourceBaselineJsonType, nativeResourceBaselineMaxDefinitionBytes, nativeResourceBaselineMaxPlanDefinitionBytes, NativeAppSettingsDomain, NativeResourceBaselineIntegrity, hashNativeResourceBaselineDefinition, nativeDashboardDesignerScopeJsonType, readNativeDashboardDesignerScopeData, writeNativeDashboardDesignerScopeData, orderNativeListViewsByDefault, confirmedNativeListView, createNativeListNotificationIndexEntry, updateNativeListObjectIndex, nativeFormPropertySchemaDiscoveryInputSchemaJson, nativeFormPropertyChangeJsonType, nativeFormPropertyContinuationStateJsonType, readNativeFormPropertyContinuationState, NativeFormPropertySchemaCore, nativeListDeletionScalar, nativeListDeletionText, isNativeListDeletionColumn, nativeListDeletionAliases, hasNativeListDeletionForeignList, requireNativeListDeletionArray, nativeListDeletionMarkdownIdentity, nativeListDeletionImpactMarkdown, NativeListObjectEquivalence, nativeWorkflowExpressionIntentJsonType, normalizeNativeWorkflowExpressionMode, getNativeAuthoritativeExpressionMode, getNativeWorkflowExpressionMode, parseNativeWorkflowExpressionIntent, buildNativeExpressionReferenceJson, nativeExpressionReferenceKey, normalizeNativeExpressionRichTextColor, enumerateNativeExpressionRichTextReferences, serializeNativeExpressionRichText, equivalentNativeDataListPermissionConfigurations, NativeWorkflowPlanIdentity, validateNativeDesignPlanListPermissions, nativeDesignPlanResourcePermissionGroupRefs, validateNativeDesignPlanResourcePermissionGroupDependencies, nativeDesignPlanBlank, NativeDesignPlanValidator, NativeAkAgentAddedComponent, nativeAkAgentAddedComponentEquals, nativeAkAgentAddedComponentJsonType, nativeAkAgentUpdatePlanJsonType, nativeAkAgentPropertyChangeJsonType, compareNativeAkAgentDefinitionChanges, NativeAkAgentUpdatePlan, NativeAppBuilderPortalInfo, NativeListBasePackageInfo, NativeAppPortalInfo, NativeAppPortalResourceInfo, NativeExternalUserType, NativeServicePortalPermissionBits, nativeExternalUserTypeJsonType, nativeServicePortalPermissionBitsJsonType, NativeAppPortalLoginAuthInfo, NativeAppPortalPermInfo, NativeServicePortalDefinition, nativeListBasePackageInfoJsonType, nativeAppPortalResourceInfoJsonType, nativeAppPortalLoginAuthInfoJsonType, nativeListGroupInfoJsonType, nativeAppPortalPermInfoJsonType, nativeAppPortalInfoJsonType, nativeAppBuilderPortalInfoJsonType, nativeServicePortalJsonTypes, nativeServicePortalDescriptions, NativeServicePortalDefinitionConverter, NativeServicePortalSectionSchema, relaxNativeServicePortalUpdateValues, NativeServicePortalGroupsSectionSchema, NativeServicePortalResourcesSectionSchema, NativeServicePortalUserViewSectionSchema, nativeServicePortalGroupsInputSchemaJson, nativeServicePortalResourcesInputSchemaJson, nativeServicePortalResourcesUpdateMenuSchemaJson, nativeServicePortalResourcesUpdateChangesSchemaJson, nativeServicePortalListFormsInputSchemaJson, nativeServicePortalPermissionsInputSchemaJson, nativeServicePortalUserViewInputSchemaJson, NativeServicePortalGroupChange, nativeServicePortalGroupChangeJsonType, NativeServicePortalBasicChanges, nativeServicePortalBasicChangesJsonType, NativeServicePortalUserFieldChange, NativeServicePortalUserFormChange, NativeServicePortalResourceChange, validateNativeServicePortalResourceChanges, createNativeServicePortalSectionsJsonType, nativeServicePortalSectionsSchemaText, nativeSharedResourceJsonType, nativeSharedResourceDataJsonType, NativeSharedResourceData, nativeAppPermissionDefinitionJsonType, nativeAppThemeDefinitionJsonType, nativeAppDefinitionJsonType, nativeAppConnectionDefinitionJsonType, nativeDataReportScheduleFrequencyDefinitionJsonType, nativeDataReportScheduleNotifyDefinitionJsonType, nativeDataReportScheduleDefinitionJsonType, nativeDataReportAttributeDefinitionJsonType, nativeDataReportInfoDefinitionJsonType, nativeDataReportDefinitionJsonType, NativeBuilderImageAttachment, createNativeAppAgentJsonTypes, readNativeAppAgentRequirements, writeNativeAppAgentRequirements, readNativeAppAgentState, writeNativeAppAgentState };
