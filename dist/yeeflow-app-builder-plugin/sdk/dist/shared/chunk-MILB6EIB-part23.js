import "./chunk-MILB6EIB-part22.js";
import { NativeChildRuntimeError, isBuilderWhitespace, trimBuilderWhitespace, nativeDesignObjectRefEquals, nativePlanRefEquals, int64, assertAkAgentSecretFree, exact, requireValue, object, NativeJsonElement, assertJson, deepFreeze } from "./chunk-MILB6EIB-part0.js";
import { nativeDesignPlanWorkflowPermissionGroupRefs, NativeComponentPermissionRules, validateNativeDesignPlanWorkflowPermissionGroupDependencies, nativePermissionMemberType, NativeListGroupInfo, validateNativeServicePortalGroupTargets, validateNativeServicePortalGroupRemoval, NativeDataListPermissionChanges, nativeAppPublishStatusJsonType, NativeServicePortalSections, NativeServicePortalDomain } from "./chunk-MILB6EIB-part19.js";
import { nativeListObject, filterSequence, mapNativeListSequence, nativeListEnumerable, allNativeListSequence, anyNativeListSequence, concatNativeListSequence, singleNativeListSequence } from "./chunk-MILB6EIB-part11.js";
import { createNativeDataListDefinition, nativeDesignPlanJsonPolicy } from "./chunk-MILB6EIB-part16.js";
import { NativeJsonDomArray, NativeJsonDomNode, nativeJsonDomTypes, NativeJsonDomObject, NativeJsonDomValue } from "./chunk-MILB6EIB-part7.js";
import { NativeAppGroupChange, createNativeAppGroupDefinition, NativeAppUserGroupsChanges, nativeBusinessResourceOperationId, NativeResourcePermissionChanges, nativeAppPublishRequestsEqual, NativeAppConfigurationSupport, NativeAppSettingsInputException, NativeConnectionConfigSchema, NativeConnectionSaveVerificationCore, NativeDesignPlanPublicationPolicy } from "./chunk-MILB6EIB-part22.js";
import { NativeDesignPlanStatus, NativeAppPublishKind, NativeAppPublishStatus, createNativePlanRef, createNativeDesignPlanContract } from "./chunk-MILB6EIB-part18.js";
import { NativeAppExecutionPlan, NativeDesignPlanAgentTypes, NativeDataListDesignPlanProgressCore } from "./chunk-MILB6EIB-part21.js";
import { compileNativeJsonSchemaRaw, compileJsonSchema } from "./chunk-MILB6EIB-part3.js";
import { getNativeSchemaListDetails } from "./chunk-MILB6EIB-part2.js";
import { validateNativeFilterOutputRawSchema } from "./chunk-MILB6EIB-part15.js";
import { configureCompleteNativeReportViewDraftSchema } from "./chunk-MILB6EIB-part17.js";
import { resolveNativeJsonSerializerPolicy } from "./chunk-MILB6EIB-part6.js";
import { NativeRegexMatcher } from "./chunk-MILB6EIB-part20.js";


// dist/core/domains/design-plan/native-workflow-permission-changes.js
var argument31 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var NativeWorkflowPermissionChanges = class _NativeWorkflowPermissionChanges {
  Rules;
  Submit;
  ViewApplication;
  constructor(Rules, data2 = {}) {
    this.Rules = Rules;
    this.Submit = data2.Submit === void 0 ? null : data2.Submit;
    this.ViewApplication = data2.ViewApplication === void 0 ? null : data2.ViewApplication;
  }
  static FromData(data2, rules3) {
    return new _NativeWorkflowPermissionChanges(rules3, data2);
  }
  get GroupRefs() {
    return nativeDesignPlanWorkflowPermissionGroupRefs(this);
  }
  Validate(scope) {
    if (this.Submit === null && this.ViewApplication === null)
      argument31("Specify at least one workflow permission audience.");
    const validateAudience = (audience2) => {
      if (nativeListObject(audience2).Members === null || nativeListObject(nativeListObject(audience2).Members).length > NativeComponentPermissionRules.MaxPrincipals)
        argument31("A complete valid audience is required.");
      const refs2 = this.Rules.Primitives.NewOrdinalStringSet();
      for (const value3 of filterSequence(nativeListObject(audience2).Members, (principal3) => principal3 !== null && principal3.Ref !== null)) {
        const principal3 = nativeListObject(value3);
        if (nativeListObject(audience2).Mode !== "Selected" || principal3.Kind !== "Group" || principal3.ID !== null || principal3.GroupScope !== null && principal3.GroupScope !== "Application" || principal3.GroupApplication !== null && (principal3.GroupApplication.AppID !== nativeListObject(scope).AppId || principal3.GroupApplication.ListSetID !== scope.ListSetId) || isBuilderWhitespace(principal3.Ref ?? "") || nativeListObject(principal3.Ref).length > 128 || this.Rules.Primitives.TryParseInt64InvariantNone(principal3.Ref).Success || !this.Rules.Primitives.Add(refs2, principal3.Ref))
          argument31("A Ref must identify a unique planned application group in a Selected audience, without an ID.");
      }
      const members2 = [...filterSequence(nativeListObject(audience2).Members, (principal3) => principal3 === null || principal3.Ref === null)];
      return this.Rules.Primitives.WithRecord(nativeListObject(audience2), () => ({ Members: members2, Mode: refs2.size > 0 && members2.length === 0 ? "Unrestricted" : nativeListObject(audience2).Mode }));
    };
    const configuration2 = this.Merge({ Type: "WorkflowActions", Submit: { Mode: "Unrestricted", Members: [] }, ViewApplication: { Mode: "Unrestricted", Members: [] } });
    const target6 = { Component: "ApprovalForm", AppID: nativeListObject(scope).AppId, ListSetID: scope.ListSetId, ID: "1", ParentListID: null };
    this.Rules.ValidateConfiguration(target6, this.Rules.Primitives.WithRecord(configuration2, () => ({ Submit: validateAudience(configuration2.Submit), ViewApplication: validateAudience(configuration2.ViewApplication) })));
  }
  ValidateGroupDependencies(tree, node3) {
    validateNativeDesignPlanWorkflowPermissionGroupDependencies(this, tree, node3);
  }
  BindGroups(bindings, scope) {
    this.Validate(scope);
    const bind = (audience2) => audience2 === null ? null : this.Rules.Primitives.WithRecord(audience2, () => ({
      Members: [...mapNativeListSequence(audience2.Members, (principal3) => {
        const reference = nativeListObject(principal3).Ref;
        return reference === null ? principal3 : this.Rules.Primitives.WithRecord(nativeListObject(principal3), () => ({
          ID: nativeListObject(bindings).Get(reference),
          Ref: null,
          GroupScope: "Application",
          GroupApplication: { AppID: nativeListObject(scope).AppId, ListSetID: scope.ListSetId }
        }));
      })]
    }));
    const resolved = this.Rules.Primitives.WithRecord(this, () => ({ Submit: bind(this.Submit), ViewApplication: bind(this.ViewApplication) }));
    resolved.Validate(scope);
    return resolved;
  }
  MatchesPrepared(configuration2) {
    const matches7 = (requested, actual) => {
      if (requested === null)
        return true;
      const physical = this.Rules.Primitives.ToOrdinalStringSet(mapNativeListSequence(filterSequence(requested.Members, (principal3) => nativeListObject(principal3).Ref === null), (principal3) => this.Rules.PrincipalKey(principal3)));
      const remaining = [...filterSequence(nativeListObject(actual).Members, (principal3) => !physical.has(this.Rules.PrincipalKey(principal3)))];
      if (requested.Mode !== nativeListObject(actual).Mode || !this.Rules.Primitives.IsSubsetOf(physical, mapNativeListSequence(actual.Members, (principal3) => this.Rules.PrincipalKey(principal3))))
        return false;
      let count5 = 0;
      for (const principal3 of nativeListEnumerable(requested.Members))
        if (nativeListObject(principal3).Ref !== null)
          count5++;
      return remaining.length === count5 && allNativeListSequence(remaining, (principal3) => nativeListObject(principal3).Kind === "Group" && nativeListObject(principal3).GroupScope === "Application");
    };
    return matches7(this.Submit, nativeListObject(configuration2).Submit) && matches7(this.ViewApplication, nativeListObject(configuration2).ViewApplication);
  }
  Merge(current) {
    return this.Rules.Primitives.WithRecord(nativeListObject(current), () => ({ Submit: this.Submit ?? nativeListObject(current).Submit, ViewApplication: this.ViewApplication ?? nativeListObject(current).ViewApplication }));
  }
};

// dist/core/domains/design-plan/native-workflow-permission-execution.js
function equivalentNativeWorkflowPermissionConfigurations(left, right, rules3) {
  const audience2 = (a, b) => nativeListObject(a).Mode === nativeListObject(b).Mode && rules3.Primitives.SetEquals(rules3.Primitives.ToOrdinalStringSet(mapNativeListSequence(nativeListObject(a).Members, (principal3) => rules3.PrincipalKey(principal3))), mapNativeListSequence(nativeListObject(b).Members, (principal3) => rules3.PrincipalKey(principal3)));
  return audience2(nativeListObject(left).Submit, nativeListObject(right).Submit) && audience2(nativeListObject(left).ViewApplication, nativeListObject(right).ViewApplication);
}

// dist/core/domains/permissions/native-data-list-permissions-definition.js
var argument32 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var NativeDataListPermissionIdentity = class _NativeDataListPermissionIdentity {
  static All = new _NativeDataListPermissionIdentity({ ID: NativeComponentPermissionRules.AllIdentityId, Name: "All", Type: 2 });
  ID;
  Name;
  Type;
  CurrentApplicationGroup;
  constructor(data2 = {}) {
    this.ID = data2.ID === void 0 ? null : data2.ID;
    this.Name = data2.Name === void 0 ? null : data2.Name;
    this.Type = data2.Type === void 0 ? 0 : data2.Type;
    this.CurrentApplicationGroup = data2.CurrentApplicationGroup === void 0 ? false : data2.CurrentApplicationGroup;
  }
};
var NativeDataListPermissionsDefinition = class {
  Rules;
  Primitives;
  Manage;
  Read;
  Write;
  constructor(Rules, Primitives, data2 = {}) {
    this.Rules = Rules;
    this.Primitives = Primitives;
    this.Manage = data2.Manage === void 0 ? [] : data2.Manage;
    this.Read = data2.Read === void 0 ? [] : data2.Read;
    this.Write = data2.Write === void 0 ? [] : data2.Write;
  }
  Validate() {
    for (const [role2, members2] of this.Roles())
      this.ValidateRole(role2, members2);
  }
  ValidateRole(role2, members2) {
    const roleText = () => this.Rules.Primitives.EnumToString(role2, nativePermissionMemberType("PermissionGrant", "Role"));
    if (members2 === null || members2.length > NativeComponentPermissionRules.MaxPrincipals)
      argument32(`permissions.${roleText()} requires valid memberships.`);
    const keys = this.Rules.Primitives.NewOrdinalStringSet();
    for (const member8 of nativeListObject(members2)) {
      if (member8 === null || isBuilderWhitespace(member8.Name ?? "") || member8.Type < 1 || member8.Type > 3 || member8.CurrentApplicationGroup && member8.Type !== 3)
        argument32(`permissions.${roleText()} requires ID, Name and Type 1, 2 or 3.`);
      this.Rules.PositiveID(nativeListObject(member8).ID);
      if (!this.Rules.Primitives.Add(keys, `${this.Rules.Primitives.FormatInt32CurrentCulture(nativeListObject(member8).Type)}:${member8.ID ?? ""}:${member8.CurrentApplicationGroup ? "True" : "False"}`))
        argument32(`permissions.${roleText()} contains duplicate identities.`);
      if (member8.ID === NativeComponentPermissionRules.AllIdentityId && (role2 === "Manage" || nativeListObject(members2).length !== 1 || member8.Name !== "All" || member8.Type !== 2))
        argument32("All must be the sole canonical identity in Read or Write; Manage forbids All.");
    }
  }
  ToConfiguration(application4) {
    this.Validate();
    return { Type: "ListRoles", BreakInherit: true, DirectGrants: this.HighestRoles(this.Primitives.SelectMany(this.Roles(), ([role2, members2]) => this.ToGrants(role2, members2, application4))) };
  }
  ToGrants(role2, members2, application4) {
    return mapNativeListSequence(members2, (member8) => ({ Role: role2, Principal: {
      Kind: nativeListObject(member8).ID === NativeComponentPermissionRules.AllIdentityId ? "Everyone" : member8.Type === 1 ? "User" : member8.Type === 2 ? "Organization" : "Group",
      ID: member8.ID === NativeComponentPermissionRules.AllIdentityId ? null : member8.ID,
      Name: member8.Name,
      GroupScope: member8.Type === 3 ? member8.CurrentApplicationGroup ? "Application" : "Global" : null,
      GroupApplication: member8.CurrentApplicationGroup ? application4 : null,
      Ref: null
    } }));
  }
  HighestRoles(grants) {
    return [...mapNativeListSequence(this.Primitives.GroupByOrdinal(grants, (grant2) => this.Rules.PrincipalKey(nativeListObject(grant2).Principal)), (group4) => this.Primitives.First(this.Primitives.OrderPermissionGrantsDescending(group4)))];
  }
  Roles() {
    return [["Manage", this.Manage], ["Write", this.Write], ["Read", this.Read]];
  }
};

// dist/core/domains/app/native-service-portal-user-changes.js
function nativeServicePortalUserDefinition(users) {
  const list8 = nativeListObject(users).List;
  if (list8 === null || list8.Type !== 128)
    throw new NativeChildRuntimeError("InvalidDataException", "The native PortalUser list is unavailable.");
  return createNativeDataListDefinition(list8, { Fields: users.Fields, Layouts: users.Layouts, Forms: users.Forms });
}
function validateNativeServicePortalFormOrder(forms, users, userContract, primitives) {
  if (nativeListObject(forms).length === 0)
    return;
  let list8 = users?.List ?? {
    ListId: "planning",
    Title: "PortalUser",
    LayoutView: primitives.SerializeDefaultEmptyObjectToElement(),
    AdditionalProperties: /* @__PURE__ */ new Map(),
    IsBreakInherit: null,
    Description: "",
    Status: 1,
    Flags: 1,
    Type: 1,
    IsVerRecord: false,
    HasComment: false,
    IsItemPerm: true
  };
  const existing = users === null ? /* @__PURE__ */ new Set() : new Set(Array.from(nativeListEnumerable(users.Forms), (form4) => nativeListObject(form4).LayoutId));
  for (const value3 of forms) {
    const form4 = nativeListObject(value3), id11 = form4.FormId ?? "ref:" + (form4.Key ?? "");
    if (form4.FormId !== null && form4.FormId !== "default" && !existing.has(id11))
      throw new NativeChildRuntimeError("InvalidDataException", "The PortalUser form '" + id11 + "' was already deleted in this plan.");
    if (form4.Operation === "copy")
      existing.add("ref:" + (form4.Key ?? ""));
    else if (form4.Operation === "upsert") {
      existing.add(id11);
      list8 = userContract.BindForm(list8, id11, form4.Bindings);
    } else {
      if (list8.LayoutView.valueKind === "Object" && anyNativeListSequence(["add", "edit", "view"], (action2) => {
        const binding3 = list8.LayoutView.tryGetProperty(action2);
        return binding3 !== void 0 && binding3.valueKind === "String" && binding3.getString() === id11;
      }))
        throw new NativeChildRuntimeError("InvalidDataException", "Rebind PortalUser form '" + id11 + "' before deleting it.");
      existing.delete(id11);
    }
  }
}

// dist/core/domains/app/native-service-portal-groups-contract.js
var NativeServicePortalGroupsContract = class {
  Primitives;
  SharedSettings;
  constructor(Primitives, SharedSettings) {
    this.Primitives = Primitives;
    this.SharedSettings = SharedSettings;
  }
  Apply(portal, supplied, idGenerator) {
    if (!(supplied instanceof NativeJsonDomArray))
      throw new NativeChildRuntimeError("ArgumentException", "Portal.Groups must be an array.");
    const value3 = nativeListObject(portal).get("Groups"), existing = value3 instanceof NativeJsonDomArray ? this.Primitives.DeserializeGroups(value3) : null;
    if (existing === null)
      throw new NativeChildRuntimeError("ArgumentException", "Existing Portal.Groups must be an array.");
    const requested = this.Primitives.DeserializeChanges(supplied);
    this.ValidateTargets(requested, existing);
    const byId = this.Primitives.ToDictionaryOrdinal(existing, (group4) => this.Primitives.FormatInt64Invariant(nativeListObject(group4).ID)), upserts = [];
    for (const value4 of filterSequence(requested, (change) => !nativeListObject(change).Delete)) {
      const change = nativeListObject(value4), original = change.ID !== null ? byId.Get(change.ID) : null;
      const name = change.Name === original?.Name ? null : change.Name, description = change.Description === original?.Description ? null : change.Description;
      if (original === null || name !== null || description !== null)
        upserts.push(new NativeAppGroupChange(null, change.ID, name, description));
    }
    if (upserts.length > 0) {
      const records2 = existing.map((group4) => createNativeAppGroupDefinition({ ID: nativeListObject(group4).ID, Code: group4.Code, Name: group4.Name, Description: group4.Description }));
      const changes = new NativeAppUserGroupsChanges(upserts), generator = nativeListObject(idGenerator);
      const result3 = this.SharedSettings.Groups(records2, changes, () => generator.NextId());
      for (const value4 of nativeListEnumerable(result3.Records)) {
        const record51 = nativeListObject(value4), lookup2 = byId.TryGetValue(this.Primitives.FormatInt64Invariant(record51.ID));
        if (lookup2.found) {
          const group4 = nativeListObject(lookup2.value);
          group4.Name = record51.Name;
          group4.Description = record51.Description;
        } else {
          const group4 = new NativeListGroupInfo();
          group4.ID = record51.ID;
          group4.Code = record51.Code;
          group4.Name = record51.Name;
          group4.Description = record51.Description;
          existing.push(group4);
        }
      }
    }
    const deletes = new Set(Array.from(filterSequence(requested, (change) => nativeListObject(change).Delete), (change) => nativeListObject(byId.Get(nativeListObject(change).ID)).ID));
    this.Primitives.RemoveAllGroups(existing, (group4) => deletes.has(nativeListObject(group4).ID));
    portal.set("Groups", this.Primitives.SerializeGroupsToNode(existing));
  }
  ValidateTargets(changes, existing) {
    validateNativeServicePortalGroupTargets(nativeListObject(changes), existing, this.Primitives);
  }
  ValidateRemoval(id11, defaultGroupId, permissions2) {
    validateNativeServicePortalGroupRemoval(id11, defaultGroupId, permissions2, this.Primitives);
  }
};

// dist/core/domains/design-plan/native-plan-directory.js
var NativeDesignPlanDirectory = class {
  RevisionId;
  TreeHash;
  RootNode;
  constructor(RevisionId, TreeHash, RootNode) {
    this.RevisionId = RevisionId;
    this.TreeHash = TreeHash;
    this.RootNode = RootNode;
  }
};
var NativeDesignPlanDirectoryNode = class {
  NodeId;
  Kind;
  Title;
  Summary;
  ContentHash;
  Children;
  constructor(NodeId, Kind, Title, Summary, ContentHash, Children) {
    this.NodeId = NodeId;
    this.Kind = Kind;
    this.Title = Title;
    this.Summary = Summary;
    this.ContentHash = ContentHash;
    this.Children = Children;
  }
};
var NativeDesignPlanNodeDetail = class {
  RevisionId;
  TreeHash;
  NodeId;
  ContentHash;
  Kind;
  Title;
  Summary;
  Markdown;
  constructor(RevisionId, TreeHash, NodeId, ContentHash, Kind, Title, Summary, Markdown) {
    this.RevisionId = RevisionId;
    this.TreeHash = TreeHash;
    this.NodeId = NodeId;
    this.ContentHash = ContentHash;
    this.Kind = Kind;
    this.Title = Title;
    this.Summary = Summary;
    this.Markdown = Markdown;
  }
};
var text28 = { kind: "string" };
var record48 = (name, names3) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans." + name,
  constructorParameters: true,
  members: names3.map((name2) => ({ name: name2, type: text28 }))
});
var nativeDesignPlanDirectoryNodeJsonType = record48("DesignPlanDirectoryNode", ["NodeId", "Kind", "Title", "Summary", "ContentHash"]);
nativeDesignPlanDirectoryNodeJsonType.members = [
  ...nativeDesignPlanDirectoryNodeJsonType.members,
  { name: "Children", type: { kind: "array", element: nativeDesignPlanDirectoryNodeJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } }
];
var directory = record48("DesignPlanDirectory", ["RevisionId", "TreeHash"]);
var nativeDesignPlanDirectoryJsonType = {
  ...directory,
  members: [...directory.members, { name: "RootNode", type: nativeDesignPlanDirectoryNodeJsonType }]
};
var nativeDesignPlanNodeDetailJsonType = record48("DesignPlanNodeDetail", ["RevisionId", "TreeHash", "NodeId", "ContentHash", "Kind", "Title", "Summary", "Markdown"]);

// dist/core/domains/design-plan/native-plan-renderer.js
function trimEnd2(value3) {
  let end = value3.length;
  while (end > 0 && isBuilderWhitespace(value3[end - 1]))
    end--;
  return value3.slice(0, end);
}
var NativeDesignPlanRenderer = class {
  Validator;
  NewLine;
  constructor(Validator, NewLine) {
    this.Validator = Validator;
    this.NewLine = NewLine;
  }
  Render(tree) {
    this.Validator.Validate(tree, true);
    const singleKnowledge = nativeListObject(nativeListObject(tree).Nodes).length === 2 && anyNativeListSequence(tree.Nodes, (node3) => nativeListObject(node3).ParentNodeId === null && node3.Kind === "app-plan") && anyNativeListSequence(tree.Nodes, (node3) => nativeListObject(node3).ParentNodeId !== null && node3.Kind === "app-knowledge-plan");
    if (singleKnowledge || nativeListObject(tree.Nodes).length === 1 && nativeListObject(nativeListObject(tree.Nodes)[0]).Kind === "app-knowledge-plan") {
      const knowledge = nativeListObject(this.Validator.Bindings.Query.Single(tree.Nodes, (node3) => nativeListObject(node3).Kind === "app-knowledge-plan"));
      return trimBuilderWhitespace(this.WithoutSuppliedTitles(knowledge.Markdown, nativeListObject(tree.Nodes).map((node3) => nativeListObject(node3).Title)));
    }
    let markdown = "";
    for (const value3 of this.Validator.OrderedNodes(tree)) {
      const node3 = nativeListObject(value3), newline = this.NewLine;
      markdown += "## " + (node3.Title ?? "") + newline + newline + (node3.Summary ?? "") + newline + newline + (node3.Markdown ?? "") + newline + newline;
    }
    return trimEnd2(markdown);
  }
  WithoutSuppliedTitles(body2, titles) {
    return nativeListObject(body2).split("\n").filter((line) => {
      const trimmed = trimBuilderWhitespace(line);
      let level = 0;
      while (trimmed[level] === "#")
        level++;
      if (level < 1 || level > 6 || trimmed.length <= level || trimmed[level] !== " ")
        return true;
      let heading = trimBuilderWhitespace(trimmed.slice(level));
      while (heading.endsWith("#"))
        heading = heading.slice(0, -1);
      return !titles.includes(trimEnd2(heading));
    }).join("\n");
  }
};

// dist/core/domains/app/native-app-deletion-requests.js
var NativeAppComponentKind = {
  ApprovalForm: 1n,
  ScheduleForm: 2n,
  Dashboard: 3n,
  DataList: 4n,
  Document: 5n,
  DataReport: 6n,
  FormNewReport: 7n,
  Knowledge: 8n,
  AIAgent: 9n,
  Copilot: 10n,
  CustomService: 11n
};
var NativeAppResourceKind = { Theme: 1n, Component: 2n, Group: 3n, Credential: 4n, Tag: 5n, Metadata: 6n, Connection: 7n };
var enumeration3 = (name, values3) => ({
  kind: "clr-enum",
  name: "Akmii.AIBuilder.Engine.HostServices." + name,
  enumName: name,
  underlying: "int32",
  flags: false,
  fields: Object.entries(values3).map(([name2, value3]) => ({ name: name2, value: value3 })),
  converter: { allowStrings: false, allowNumbers: true, namingPolicy: "none" }
});
var nativeAppComponentKindJsonType = enumeration3("AppComponentKind", NativeAppComponentKind);
var nativeAppResourceKindJsonType = enumeration3("AppResourceKind", NativeAppResourceKind);
var NativeAppComponentDeleteRequest = class {
  Component;
  ID;
  constructor(Component, ID) {
    this.Component = Component;
    this.ID = ID;
  }
  static Validate(components, primitives) {
    if (components === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'components')", null, "components");
    if (components.length === 0 || anyNativeListSequence(components, (value3) => value3 === null || !primitives.EnumIsDefined(value3.Component, nativeAppComponentKindJsonType) || value3.ID <= 0n) || primitives.DistinctComponentCount(components) !== components.length)
      throw new NativeChildRuntimeError("ArgumentException", "Components require unique valid component type and positive ID pairs. (Parameter 'components')", null, "components");
  }
};
var NativeAppResourceDeleteRequest = class {
  Resource;
  IDs;
  constructor(Resource, IDs) {
    this.Resource = Resource;
    this.IDs = IDs;
  }
  Validate(primitives) {
    if (!primitives.EnumIsDefined(this.Resource, nativeAppResourceKindJsonType) || this.IDs === null || this.IDs.length === 0 || anyNativeListSequence(this.IDs, (id11) => id11 === null || isBuilderWhitespace(id11)) || primitives.DistinctOrdinalStringCount(this.IDs) !== this.IDs.length)
      throw new NativeChildRuntimeError("ArgumentException", "Resources require a valid type and unique nonempty IDs.");
    if (this.Resource !== NativeAppResourceKind.Theme && this.Resource !== NativeAppResourceKind.Component && anyNativeListSequence(this.IDs, (id11) => {
      const parsed = primitives.TryParseInt64InvariantNone(id11);
      return !parsed.Success || parsed.Value <= 0n || id11 !== primitives.FormatInt64Invariant(parsed.Value);
    }))
      throw new NativeChildRuntimeError("ArgumentException", "This resource type requires positive canonical numeric IDs.");
  }
};
var nativeAppComponentDeleteRequestJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.AppComponentDeleteRequest",
  constructorParameters: true,
  members: [{ name: "Component", type: nativeAppComponentKindJsonType }, { name: "ID", type: { kind: "int64" } }]
};
var nativeAppResourceDeleteRequestJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.AppResourceDeleteRequest",
  constructorParameters: true,
  members: [{ name: "Resource", type: nativeAppResourceKindJsonType }, { name: "IDs", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }]
};

// dist/core/domains/design-plan/native-store-rules.js
var invalid42 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var blank10 = (value3) => value3 === null || isBuilderWhitespace(value3);
var NativeDesignPlanStoreRules = class _NativeDesignPlanStoreRules {
  Validator;
  Dictionary;
  Rules;
  ListPermissions;
  Publication;
  ListProgress;
  Primitives;
  constructor(Validator, Dictionary, Rules, ListPermissions, Publication, ListProgress, Primitives) {
    this.Validator = Validator;
    this.Dictionary = Dictionary;
    this.Rules = Rules;
    this.ListPermissions = ListPermissions;
    this.Publication = Publication;
    this.ListProgress = ListProgress;
    this.Primitives = Primitives;
  }
  ValidateSave(old, tree) {
    const revision = nativeListObject(nativeListObject(tree).Revision);
    if (revision.TenantId <= 0n || revision.ChatId <= 0n || blank10(revision.InputIdentity) || nativeListObject(revision.InputIdentity).length > 64)
      invalid42("A plan requires tenant, chat and idempotency identity.");
    this.Validator.Validate(tree, revision.Status === NativeDesignPlanStatus.ReadyForReview || revision.Status === NativeDesignPlanStatus.AwaitingApproval || revision.Status === NativeDesignPlanStatus.Approved);
    this.ValidateOperations(old, tree);
    this.ValidateNestedWorkflowResults(old, tree);
    if (old === null)
      return;
    const prior = nativeListObject(old.Revision), query = this.Validator.Bindings.Query;
    for (const value3 of prior.Baselines ?? []) {
      const baseline = nativeListObject(value3), current = revision.Baselines === null ? null : query.SingleOrDefault(revision.Baselines, (current2) => nativeListObject(current2).BaselineId === baseline.BaselineId);
      if (current === null || !this.SameJson(baseline, current, "Baseline"))
        invalid42("Captured resource baselines cannot be removed or rewritten.");
    }
    if (anyNativeListSequence(old.Nodes, (node3) => !anyNativeListSequence(tree.Nodes, (current) => nativeListObject(current).NodeId === nativeListObject(node3).NodeId)))
      invalid42("Declared plan nodes cannot be removed from a revision.");
    if (prior.TenantId !== revision.TenantId || prior.RevisionId !== revision.RevisionId || prior.ChatId !== revision.ChatId || prior.RootNodeId !== revision.RootNodeId || prior.EntryAgentType !== revision.EntryAgentType || prior.InputIdentity !== revision.InputIdentity || prior.Language !== revision.Language || !nativeDesignObjectRefEquals(prior.TargetRef, revision.TargetRef) || prior.BasedOnRevisionId !== revision.BasedOnRevisionId)
      invalid42("Plan identity is immutable.");
    if (anyNativeListSequence(prior.Sources, (source3) => !this.Primitives.ContainsSource(revision.Sources, source3)))
      invalid42("Fixed input sources can be appended but cannot be removed or rewritten.");
    if (prior.Status !== NativeDesignPlanStatus.Draft) {
      const withoutHashes = (node3) => this.Primitives.WithRecord(nativeListObject(node3), () => ({ InputHash: null, ContentHash: null }));
      if (!this.SameJson(mapNativeListSequence(old.Nodes, withoutHashes), mapNativeListSequence(tree.Nodes, withoutHashes), "Nodes") || !this.SameJson(prior.Sources, revision.Sources, "Sources") || !this.SameJson(prior.Requirements, revision.Requirements, "Requirements"))
        invalid42("Frozen plan contents cannot be modified.");
      if (!this.SameJson(prior.Baselines, revision.Baselines, "Baselines"))
        invalid42("Frozen resource baselines cannot be modified.");
    }
    if (prior.Status !== revision.Status && !(prior.Status === NativeDesignPlanStatus.Draft && (revision.Status === NativeDesignPlanStatus.ReadyForReview || revision.Status === NativeDesignPlanStatus.Failed || revision.Status === NativeDesignPlanStatus.Cancelled) || prior.Status === NativeDesignPlanStatus.ReadyForReview && revision.Status === NativeDesignPlanStatus.AwaitingApproval || prior.Status === NativeDesignPlanStatus.AwaitingApproval && (revision.Status === NativeDesignPlanStatus.Approved || revision.Status === NativeDesignPlanStatus.Superseded || revision.Status === NativeDesignPlanStatus.Cancelled) || prior.Status === NativeDesignPlanStatus.Approved && (revision.Status === NativeDesignPlanStatus.Superseded || revision.Status === NativeDesignPlanStatus.Cancelled)))
      invalid42("Illegal design plan transition.");
  }
  static Stage(phase) {
    return phase === "Prepared" ? 0 : phase === "Saving" || phase === "Unknown" ? 1 : phase === "Saved" || phase === "Conflict" || phase === "Skipped" ? 2 : -1;
  }
  ValidateOperations(old, tree) {
    const revision = nativeListObject(tree.Revision), execution = nativeListObject(revision.Execution), dictionary5 = this.Dictionary, query = this.Validator.Bindings.Query, p = this.Primitives;
    for (const [key2, value3] of nativeListObject(execution.Operations)) {
      const operation = value3, node3 = query.SingleOrDefault(tree.Nodes, (node4) => nativeListObject(node4).NodeId === key2), prior = old === null ? null : dictionary5.GetValueOrDefault(nativeListObject(nativeListObject(old.Revision).Execution).Operations, key2);
      if (prior === null && revision.Status !== NativeDesignPlanStatus.Approved)
        invalid42("Only approved plans can begin resource operations.");
      if (node3 !== null && nativeListObject(node3.Contract).DeleteConnection) {
        this.ValidateConnectionDeletion(tree, node3, operation, prior, old !== null);
        continue;
      }
      if (node3 === null || nativeListObject(nativeListObject(operation).PlanRef).RevisionId !== revision.RevisionId || operation.PlanRef.NodeId !== node3.NodeId || operation.RunId <= 0n || _NativeDesignPlanStoreRules.Stage(operation.Phase) < 0 || operation.Phase !== "Skipped" && (operation.ResourceRef === null || blank10(operation.ResourceRef.Kind) || blank10(operation.ResourceRef.Id) || blank10(operation.RequestHash)) || blank10(operation.OperationId) || old !== null && prior === null && operation.OperationId !== nativeBusinessResourceOperationId(revision.TenantId, nativeListObject(operation.PlanRef), NativeAppExecutionPlan.Target(tree, nativeListObject(node3)) === null ? "create" : "update", p))
        invalid42("The resource operation does not match its approved plan identity.");
      if (operation.Phase === "Skipped" && (nativeListObject(node3).PlannerAgentType !== NativeDesignPlanAgentTypes.Connection || operation.Verification !== "CredentialsSkipped" || operation.SavedDefinition !== null || operation.ResourceRef !== null || operation.PreparedDefinition !== null || dictionary5.ContainsKey(execution.SavedObjects, nativeListObject(node3).NodeId) || prior !== null && !this.SameJson(prior, operation, "Operation")))
        invalid42("Only an unsaved connection with skipped credentials can be skipped.");
      if (operation.Phase === "Saved" && operation.SavedDefinition === null)
        invalid42("Saved operations require their persisted definition receipt.");
      if (operation.Phase === "Conflict" && (NativeAppExecutionPlan.Target(tree, nativeListObject(node3))?.Kind !== "datalist" || !nativeDesignObjectRefEquals(operation.ResourceRef, NativeAppExecutionPlan.Target(tree, nativeListObject(node3))) || operation.Verification !== "NoWrite" || operation.SavedDefinition !== null || dictionary5.ContainsKey(execution.SavedObjects, nativeListObject(node3).NodeId)))
        invalid42("A Data List update conflict must be a known no-write result for the approved target, never a saved resource.");
      const withoutAdditions = (record51) => p.WithRecord(record51, () => ({ Publications: null, WorkflowPermissions: null, DataListPermissions: null, ComponentPermissions: null }));
      if (prior !== null && (prior.OperationId !== operation.OperationId || !nativePlanRefEquals(prior.PlanRef, operation.PlanRef) || !nativeDesignObjectRefEquals(prior.ResourceRef, operation.ResourceRef) || prior.RequestHash !== operation.RequestHash || prior.RunId !== operation.RunId || _NativeDesignPlanStoreRules.Stage(operation.Phase) < _NativeDesignPlanStoreRules.Stage(prior.Phase) || !this.SameJson(prior.PreparedDefinition, operation.PreparedDefinition, "Element") || (prior.Phase === "Conflict" || prior.Phase === "Skipped") && !this.SameJson(prior, operation, "Operation") || prior.Phase === "Saved" && !this.SameJson(withoutAdditions(prior), withoutAdditions(operation), "Operation")))
        invalid42("Persisted resource operations cannot be rewritten or move backwards.");
      if (operation.PermissionsApplied && (nativeListObject(node3).Kind !== "datalist-plan" || operation.Phase !== "Saved" || nativeListObject(node3.Contract).DataListPermissions === null))
        invalid42("Legacy permission receipts require a saved Data List with approved permissions.");
      const workflowPermissions = operation.WorkflowPermissions;
      if (workflowPermissions !== null) {
        let changes = null;
        if (operation.Phase !== "Saved" || (changes = nativeListObject(nativeListObject(node3).Contract).WorkflowPermissions) === null || nativeListObject(workflowPermissions.Target).Component !== "ApprovalForm" || !p.EnumIsDefined(workflowPermissions.Status, nativePermissionMemberType("ApplyComponentPermissionsResult", "Status")) || !NativeWorkflowPermissionChanges.FromData(nativeListObject(changes), this.Rules).MatchesPrepared(workflowPermissions.Configuration))
          invalid42("Workflow permission receipts must match the saved approved scope.");
        this.Rules.ValidateConfiguration(workflowPermissions.Target, workflowPermissions.Configuration);
      }
      const componentPermissions = operation.ComponentPermissions;
      if (componentPermissions !== null) {
        let changes = null;
        if (operation.Phase !== "Saved" || (changes = nativeListObject(nativeListObject(node3).Contract).ComponentPermissions) === null || nativeListObject(componentPermissions.Target).Component !== NativeResourcePermissionChanges.Component(nativeListObject(node3).Kind) || componentPermissions.Target.ID !== (operation.ResourceRef?.Id ?? null) || !p.EnumIsDefined(componentPermissions.Status, nativePermissionMemberType("ApplyComponentPermissionsResult", "Status")) || !NativeResourcePermissionChanges.FromData(nativeListObject(changes), this.Rules).MatchesPrepared(componentPermissions.Configuration))
          invalid42("Component permission receipts must match the saved approved scope.");
        this.Rules.ValidateConfiguration(componentPermissions.Target, componentPermissions.Configuration);
      }
      const oldComponent = prior?.ComponentPermissions;
      if (oldComponent != null && (componentPermissions === null || !this.TargetEquals(oldComponent.Target, componentPermissions.Target) || !this.SameJson(oldComponent.Configuration, componentPermissions.Configuration, "Configuration") && !this.CanRetry(oldComponent.Status, componentPermissions.Status) || oldComponent.Status === "Applied" && componentPermissions.Status !== "Applied"))
        invalid42("The prepared component permission request cannot be removed or rewritten.");
      const listPermissions = operation.DataListPermissions;
      if (listPermissions !== null) {
        let changes = null, target6 = null;
        if (operation.Phase !== "Saved" || nativeListObject(node3).Kind !== "datalist-plan" || (changes = nativeListObject(nativeListObject(node3).Contract).DataListPermissions) === null || nativeListObject(target6 = listPermissions.Target).Component !== "DataList" && nativeListObject(target6).Component !== "DocumentLibrary" || nativeListObject(target6).ID !== (operation.ResourceRef?.Id ?? null) || !p.EnumIsDefined(listPermissions.Status, nativePermissionMemberType("ApplyComponentPermissionsResult", "Status")) || !NativeDataListPermissionChanges.FromData(nativeListObject(changes), this.ListPermissions).MatchesPrepared(listPermissions.Configuration, { AppID: nativeListObject(target6).AppID, ListSetID: nativeListObject(target6).ListSetID }))
          invalid42("Data List permission receipts must match the saved approved scope.");
        this.Rules.ValidateConfiguration(target6, listPermissions.Configuration);
        const result3 = NativeDataListDesignPlanProgressCore.ReadObjectResult(nativeListObject(operation.SavedDefinition), this.ListProgress);
        if (result3.ListId !== nativeListObject(target6).ID || nativeListObject(target6).Component !== (result3.ListType === 16 ? "DocumentLibrary" : "DataList"))
          invalid42("The permission receipt targets another saved list or list type.");
      }
      const previousList = prior?.DataListPermissions;
      if (previousList != null && (listPermissions === null || !this.TargetEquals(previousList.Target, listPermissions.Target) || !this.SameJson(previousList.Configuration, listPermissions.Configuration, "Configuration") && !this.CanRetry(previousList.Status, listPermissions.Status) || previousList.Status === "Applied" && listPermissions.Status !== "Applied"))
        invalid42("The prepared Data List permission request cannot be removed or rewritten.");
      const previousWorkflow = prior?.WorkflowPermissions;
      if (previousWorkflow != null && (workflowPermissions === null || !this.TargetEquals(previousWorkflow.Target, workflowPermissions.Target) || !this.SameJson(previousWorkflow.Configuration, workflowPermissions.Configuration, "Configuration") && !this.CanRetry(previousWorkflow.Status, workflowPermissions.Status) || previousWorkflow.Status === "Applied" && workflowPermissions.Status !== "Applied"))
        invalid42("The prepared permission request cannot be removed or rewritten.");
      const publications = operation.Publications ?? [];
      if (publications.length > 0) {
        if (operation.Phase !== "Saved")
          invalid42("Publication requires a saved operation.");
        const requests = this.Publication.Requests(tree, nativeListObject(node3), operation), unique3 = [];
        for (const receipt of publications)
          if (!unique3.some((prior2) => nativeAppPublishRequestsEqual(prior2.Request, nativeListObject(receipt).Request)))
            unique3.push(nativeListObject(receipt));
        if (unique3.length !== publications.length || anyNativeListSequence(publications, (item3) => !requests.some((request) => nativeAppPublishRequestsEqual(request, nativeListObject(item3).Request)) || !p.EnumIsDefined(nativeListObject(nativeListObject(item3).Result).Status, nativeAppPublishStatusJsonType) || item3.DeploymentResult !== null && (nativeListObject(item3.Request).ResourceType !== NativeAppPublishKind.CopilotDeployment || !p.EnumIsDefined(item3.DeploymentResult.Status, nativePermissionMemberType("DeployCopilotResult", "Status"))) || nativeListObject(item3.Result).Status === NativeAppPublishStatus.Failed && item3.Result.Error === null))
          invalid42("Publication receipts must match the saved approved resources.");
      }
      for (const receipt of prior?.Publications ?? []) {
        const current = query.SingleOrDefault(publications, (item3) => nativeAppPublishRequestsEqual(nativeListObject(item3).Request, nativeListObject(receipt).Request));
        if (current === null || nativeListObject(nativeListObject(receipt).Result).Status === NativeAppPublishStatus.Published && !p.PublicationEquals(current, receipt))
          invalid42("Publication receipts cannot be removed or successful publication rewritten.");
      }
    }
    if (old !== null && anyNativeListSequence(nativeListObject(nativeListObject(nativeListObject(old.Revision).Execution).Operations).keys(), (key2) => !dictionary5.ContainsKey(execution.Operations, key2)))
      invalid42("Persisted resource operations cannot be removed.");
  }
  TargetEquals(left, right) {
    return left === right || left !== null && right !== null && left.Component === right.Component && left.AppID === right.AppID && left.ListSetID === right.ListSetID && left.ID === right.ID && left.ParentListID === right.ParentListID;
  }
  CanRetry(previous, current) {
    return (previous === "Rejected" || previous === "Failed") && (current === "Unknown" || current === "Applied");
  }
  ValidateConnectionDeletion(tree, node3, operation, prior, existingRevision) {
    const target6 = nativeListObject(nativeListObject(node3.Contract).TargetRef), hash = this.Validator.Hash(new NativeAppResourceDeleteRequest(NativeAppResourceKind.Connection, [target6.Id]), nativeAppResourceDeleteRequestJsonType);
    if (!nativePlanRefEquals(nativeListObject(operation).PlanRef, createNativePlanRef(node3.RevisionId, node3.NodeId)) || !nativeDesignObjectRefEquals(operation.ResourceRef, target6) || operation.RunId <= 0n || operation.OperationId !== nativeBusinessResourceOperationId(nativeListObject(tree.Revision).TenantId, nativeListObject(operation.PlanRef), "delete", this.Primitives) || operation.RequestHash !== hash || operation.Phase !== "Deleting" && operation.Phase !== "DeleteUnknown" && operation.Phase !== "Deleted" || existingRevision && prior === null && operation.Phase !== "Deleting" || operation.Phase === "Deleted" && operation.Verification !== "AbsentVerified" || operation.PreparedDefinition !== null || operation.SavedDefinition !== null || operation.Publications !== null || operation.WorkflowPermissions !== null || operation.DataListPermissions !== null || operation.ComponentPermissions !== null || operation.PermissionsApplied || this.Dictionary.ContainsKey(nativeListObject(nativeListObject(tree.Revision).Execution).SavedObjects, node3.NodeId) || prior !== null && (prior.OperationId !== operation.OperationId || prior.RunId !== operation.RunId || prior.RequestHash !== operation.RequestHash || !nativeDesignObjectRefEquals(prior.ResourceRef, operation.ResourceRef) || prior.Phase === "Deleted" && !this.SameJson(prior, operation, "Operation") || prior.Phase === "DeleteUnknown" && operation.Phase === "Deleting"))
      invalid42("Connection deletion receipts must retain the exact approved identity, request and monotonic progress, separately from saves.");
  }
  ValidateNestedWorkflowResults(old, tree) {
    const revision = nativeListObject(tree.Revision), execution = nativeListObject(revision.Execution), query = this.Validator.Bindings.Query;
    for (const [key2, value3] of nativeListObject(execution.NestedWorkflowResults)) {
      const result3 = value3, node3 = query.SingleOrDefault(tree.Nodes, (node4) => nativeListObject(node4).NodeId === key2), prior = old === null ? null : this.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(old.Revision).Execution).NestedWorkflowResults, key2);
      if (node3 === null || node3.Kind !== "workflow-plan" || node3.ParentNodeId === null || !anyNativeListSequence(tree.Nodes, (parent) => nativeListObject(parent).NodeId === node3.ParentNodeId && parent.Kind === "datalist-plan") || !nativePlanRefEquals(nativeListObject(result3).PlanRef, createNativePlanRef(node3.RevisionId, node3.NodeId, node3.ContentHash)) || result3.RunId <= 0n || blank10(result3.WorkflowId) || blank10(result3.DefinitionHash) || prior === null && revision.Status !== NativeDesignPlanStatus.Approved)
        invalid42("A nested Workflow result must belong to its approved Data List child.");
      if (prior !== null && !this.Primitives.NestedWorkflowResultEquals(prior, result3))
        invalid42("Applied List Workflow execution results cannot be rewritten.");
    }
    if (old !== null && anyNativeListSequence(nativeListObject(nativeListObject(nativeListObject(old.Revision).Execution).NestedWorkflowResults).keys(), (key2) => !this.Dictionary.ContainsKey(execution.NestedWorkflowResults, key2)))
      invalid42("Applied List Workflow execution results cannot be removed.");
  }
  SameJson(left, right, type3) {
    return NativeJsonDomNode.deepEquals(this.Primitives.SerializeToNode(left, this.Primitives.Types[type3], nativeDesignPlanJsonPolicy), this.Primitives.SerializeToNode(right, this.Primitives.Types[type3], nativeDesignPlanJsonPolicy));
  }
};

// dist/core/domains/app/native-settings-input-schema.js
var NativeAppMenusInputConfiguration = class {
  HashContext;
  constructor(HashContext) {
    this.HashContext = HashContext;
  }
  InputConfiguration(resultSchema, editing) {
    const schema4 = nativeListObject(NativeJsonDomNode.parse(resultSchema, void 0, {}, this.HashContext));
    this.Relax(schema4);
    if (editing) {
      NativeAppConfigurationSupport.AllowPartial(schema4, true);
      schema4.set("minProperties", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32));
    }
    return schema4;
  }
  Relax(node3) {
    if (node3 instanceof NativeJsonDomObject) {
      const properties3 = node3.get("properties"), appId = properties3 instanceof NativeJsonDomObject ? properties3.get("AppID") : null;
      if (properties3 instanceof NativeJsonDomObject && appId instanceof NativeJsonDomObject)
        properties3.set("AppID", new NativeJsonDomObject([["oneOf", new NativeJsonDomArray([
          appId.deepClone(),
          new NativeJsonDomObject([["type", NativeJsonDomNode.convertFromValue("string", nativeJsonDomTypes.string)], ["pattern", NativeJsonDomNode.convertFromValue("^[0-9]+$", nativeJsonDomTypes.string)]], void 0, this.HashContext)
        ])]], void 0, this.HashContext));
      const required12 = node3.get("required");
      if (required12 instanceof NativeJsonDomArray) {
        for (const key2 of ["ID", "Title", "Path", "Key"])
          for (let index3 = required12.count - 1; index3 >= 0; index3--)
            if (required12.getAt(index3)?.getValue(nativeJsonDomTypes.string) === key2)
              required12.removeAt(index3);
      }
      for (const [, child2] of node3)
        this.Relax(child2);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const child2 of node3)
        this.Relax(child2);
  }
};
var NativeAppSettingsInputSchema = class _NativeAppSettingsInputSchema {
  Primitives;
  Menus;
  static NavigationBorderTypes = /* @__PURE__ */ new Map([["default", "99"], ["none", "0"], ["solid", "1"], ["double", "2"], ["dotted", "3"], ["dashed", "4"], ["groove", "5"]]);
  static SharedSchemaPath = "schemas/app/settings-batch/shared-changes.schema.json";
  static MaxInputBytes = 256 * 1024;
  constructor(Primitives, Menus) {
    this.Primitives = Primitives;
    this.Menus = Menus;
  }
  Object(entries2 = []) {
    return new NativeJsonDomObject(entries2, void 0, this.Primitives.HashContext);
  }
  Strings(values3) {
    const items = [];
    for (const value3 of values3)
      items.push(NativeJsonDomNode.convertFromValue(value3, nativeJsonDomTypes.string));
    return new NativeJsonDomArray(items);
  }
  Required(context3, section) {
    return this.Document(context3, `schemas/app/${section}/schema.json`);
  }
  Document(context3, path) {
    return this.Primitives.Query.SingleOrDefault(nativeListObject(nativeListObject(context3).ResourceSnapshot).Resources, (resource8) => nativeListObject(resource8).RelativePath === path)?.Content ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", "The fixed settings schema is unavailable: " + path);
    })();
  }
  ChangesSchema(section, source3) {
    const input2 = nativeListObject(NativeJsonDomNode.parse(source3, void 0, {}, this.Primitives.HashContext)).asObject();
    input2.remove("$schema");
    input2.remove("required");
    input2.set("minProperties", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32));
    if (section === "styles")
      this.AllowPartialObjects(input2);
    if (section === "app-info") {
      nativeListObject(input2.get("properties")).asObject().remove("WorkspaceID");
      input2.set("description", NativeJsonDomNode.convertFromValue("Changes to an existing application's basic information. Submit only changed properties; omitted properties retain their current values.", nativeJsonDomTypes.string));
    }
    return input2;
  }
  Build(context3) {
    const schema4 = nativeListObject(NativeJsonDomNode.parse(this.Document(context3, _NativeAppSettingsInputSchema.SharedSchemaPath), void 0, {}, this.Primitives.HashContext)).asObject();
    const definitions = nativeListObject(schema4.get("$defs")).asObject();
    const addBranch = (section) => nativeListObject(schema4.get("oneOf")).asArray().add(this.Object([["properties", this.Object([
      ["section", this.Object([["const", NativeJsonDomNode.convertFromValue(section, nativeJsonDomTypes.string)]])],
      ["data", this.Object([["$ref", NativeJsonDomNode.convertFromValue("#/$defs/" + section, nativeJsonDomTypes.string)]])]
    ])]]));
    const include = (section, input2) => {
      this.Rebase(input2, "#/$defs/" + section);
      definitions.set(section, input2);
      addBranch(section);
    };
    for (const section of ["app-info", "styles"]) {
      const input2 = this.ChangesSchema(section, this.Required(context3, section));
      include(section, input2);
    }
    const layout2 = nativeListObject(NativeJsonDomNode.parse(this.Required(context3, "layout"), void 0, {}, this.Primitives.HashContext)).asObject();
    layout2.set("additionalProperties", NativeJsonDomNode.convertFromValue(false, nativeJsonDomTypes.boolean));
    const menus = this.Menus.InputConfiguration(this.Required(context3, "menus"), true).asObject();
    this.Rebase(menus, "#/$defs/menuInput");
    definitions.set("menuInput", menus);
    for (const property7 of ["sort", "sortVer", "closeautoadd"])
      nativeListObject(layout2.get("properties")).set(property7, nativeListObject(nativeListObject(menus.get("properties")).get(property7)).deepClone());
    const appearance = nativeListObject(NativeJsonDomNode.parse(this.Required(context3, "appearance"), void 0, {}, this.Primitives.HashContext)).asObject();
    for (const kind3 of ["color", "font"]) {
      const item3 = nativeListObject(nativeListObject(appearance.get("$defs")).get(kind3));
      nativeListObject(nativeListObject(item3.get("properties")).get("id")).set("description", NativeJsonDomNode.convertFromValue("Only an existing ID returned by get_app_settings. Omit for creation; code generates IDs and missing platform default records.", nativeJsonDomTypes.string));
      item3.set("required", new NativeJsonDomArray());
      item3.set("anyOf", new NativeJsonDomArray([
        this.Object([["required", this.Strings(["id"])], ["minProperties", NativeJsonDomNode.convertFromValue(2, nativeJsonDomTypes.int32)]]),
        this.Object([["not", this.Object([["required", this.Strings(["id"])]])], ["required", this.Strings(kind3 === "color" ? ["label", "value"] : ["label"])]])
      ]));
    }
    const navigationBorder = nativeListObject(nativeListObject(nativeListObject(appearance.get("$defs")).get("border")).get("properties")).get("type");
    const borderTypes = nativeListObject(nativeListObject(navigationBorder).get("enum")).asArray();
    for (const name of _NativeAppSettingsInputSchema.NavigationBorderTypes.keys())
      borderTypes.addValue(name, nativeJsonDomTypes.string);
    nativeListObject(navigationBorder).set("description", NativeJsonDomNode.convertFromValue("Use the requested border name, such as dashed or double. Existing native codes are accepted.", nativeJsonDomTypes.string));
    appearance.set("minProperties", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32));
    this.Rebase(appearance, "#/$defs/appearanceInput");
    definitions.set("appearanceInput", appearance);
    nativeListObject(layout2.get("properties")).set("attrs", this.Object([["$ref", NativeJsonDomNode.convertFromValue("#/$defs/appearanceInput", nativeJsonDomTypes.string)]]));
    nativeListObject(layout2.get("properties")).set("defaultLabels", this.Object([["$ref", NativeJsonDomNode.convertFromValue("#/$defs/defaultLabels", nativeJsonDomTypes.string)]]));
    nativeListObject(layout2.get("properties")).set("reorderMenus", this.Object([["type", NativeJsonDomNode.convertFromValue("boolean", nativeJsonDomTypes.string)]]));
    nativeListObject(layout2.get("properties")).set("removeEmptyMenuGroupIds", this.Object([
      ["type", NativeJsonDomNode.convertFromValue("array", nativeJsonDomTypes.string)],
      ["minItems", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32)],
      ["uniqueItems", NativeJsonDomNode.convertFromValue(true, nativeJsonDomTypes.boolean)],
      ["items", this.Object([["type", NativeJsonDomNode.convertFromValue("string", nativeJsonDomTypes.string)], ["minLength", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32)]])],
      ["description", NativeJsonDomNode.convertFromValue("Exact saved IDs of explicitly requested empty navigation menu groups to remove.", nativeJsonDomTypes.string)]
    ]));
    layout2.set("anyOf", new NativeJsonDomArray(["attrs", "sort", "sortVer", "closeautoadd", "customcss", "removeEmptyMenuGroupIds"].map((property7) => this.Object([["required", this.Strings([property7])]]))));
    layout2.set("if", this.Object([["required", this.Strings(["attrs"])]]));
    layout2.set("then", this.Object([["required", this.Strings(["defaultLabels"])]]));
    definitions.set("layout", layout2);
    addBranch("layout");
    return schema4;
  }
  Validate(context3, section, data2) {
    const request = this.Primitives.SerializeRequestDefault(section, data2);
    if (this.Primitives.GetUtf8ByteCount(request.getRawText()) > _NativeAppSettingsInputSchema.MaxInputBytes)
      throw new NativeAppSettingsInputException("$.data", `Settings input must not exceed ${_NativeAppSettingsInputSchema.MaxInputBytes} UTF-8 bytes.`);
    if (this.CountRecords(data2) > 200)
      throw new NativeAppSettingsInputException("$.data", "A settings batch must not contain more than 200 submitted records.");
    const result3 = compileNativeJsonSchemaRaw(this.Build(context3).toJsonString()).evaluateHierarchyText(request.getRawText());
    if (!result3.valid) {
      const issues = this.Primitives.DistinctOrdinal((function* () {
        for (const detail of getNativeSchemaListDetails(result3))
          if (!detail.valid && Object.keys(detail.errors).length > 0)
            for (const message2 of Object.values(detail.errors))
              yield `${detail.path}: ${message2}`;
      })());
      const first2 = [];
      for (const issue4 of issues) {
        first2.push(issue4);
        if (first2.length === 8)
          break;
      }
      throw new NativeAppSettingsInputException("$.data", "Settings input does not match its section schema. " + first2.join("; "));
    }
  }
  CountRecords(value3) {
    if (value3.valueKind === "Array") {
      const length2 = value3.getArrayLength();
      let sum = 0;
      for (const item3 of value3.enumerateArray())
        sum = this.Primitives.AddInt32Checked(sum, this.CountRecords(item3));
      return this.Primitives.AddInt32Unchecked(length2, sum);
    }
    if (value3.valueKind === "Object") {
      let sum = 0;
      for (const property7 of value3.enumerateObject())
        sum = this.Primitives.AddInt32Checked(sum, this.CountRecords(property7.value));
      return sum;
    }
    return 0;
  }
  AllowPartialObjects(node3) {
    if (node3 instanceof NativeJsonDomObject) {
      if (node3.get("type")?.toString() === "object") {
        node3.remove("required");
        node3.set("minProperties", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32));
      }
      for (const [, value3] of [...node3])
        this.AllowPartialObjects(value3);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const item3 of node3)
        this.AllowPartialObjects(item3);
  }
  Rebase(node3, prefix4) {
    if (node3 instanceof NativeJsonDomObject) {
      node3.remove("$schema");
      const reference = node3.get("$ref");
      if (reference instanceof NativeJsonDomValue) {
        const value3 = reference.tryGetValue(nativeJsonDomTypes.string);
        if (value3.success && nativeListObject(value3.value).startsWith("#"))
          node3.set("$ref", NativeJsonDomNode.convertFromValue(prefix4 + value3.value.slice(1), nativeJsonDomTypes.string));
      }
      for (const [, value3] of node3)
        this.Rebase(value3, prefix4);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const item3 of node3)
        this.Rebase(item3, prefix4);
  }
};

// dist/core/domains/app/knowledge-definition.js
function prepareKnowledgeDefinition(input2, resultSchema, filterSchema) {
  const { resourceId, baseline, edit, selectable, allocatedSourceIds, configuredFilters, approvedIcon } = input2;
  int64(resourceId, "resourceId");
  assertAkAgentSecretFree(edit);
  exact(edit, [], ["Name", "Description", "IconUrl", "Sources"], "edit");
  requireValue(baseline === void 0 || baseline.ID === resourceId, "KnowledgeBaselineMismatch", "baseline");
  requireValue(edit.Sources === void 0 || Array.isArray(edit.Sources) && edit.Sources.length <= 50, "KnowledgeEditsInvalid", "edit.Sources");
  requireValue((edit.Description === void 0 || typeof edit.Description === "string") && (edit.IconUrl === void 0 || typeof edit.IconUrl === "string"), "KnowledgeEditsInvalid", "edit");
  const originals = new Map((baseline?.Datas ?? []).map((source3) => [int64(source3.ID), source3]));
  requireValue(originals.size === (baseline?.Datas.length ?? 0), "KnowledgeDuplicateSourceRecord", "baseline.Datas");
  const updateById = /* @__PURE__ */ new Map(), additions = [];
  for (const change of edit.Sources ?? []) {
    exact(change, [], ["ID", "Source", "Fields", "IsAuto", "filterRequired"], "source edit");
    requireValue((change.IsAuto === void 0 || typeof change.IsAuto === "boolean") && (change.filterRequired === void 0 || typeof change.filterRequired === "boolean"), "KnowledgeEditsInvalid", "source edit");
    if (change.ID === void 0)
      additions.push(change);
    else {
      const id11 = int64(change.ID);
      requireValue(originals.has(id11) && !updateById.has(id11), "KnowledgeSourceRecordMismatch", "source edit.ID");
      updateById.set(id11, change);
    }
  }
  requireValue(additions.length === allocatedSourceIds.length, "KnowledgeSourceAllocationMismatch", "allocatedSourceIds");
  const properties3 = object(object(resultSchema, "schema").properties, "schema.properties");
  const sourceItems = object(object(properties3.Datas, "schema.Datas").items, "schema.Datas.items");
  const sourceTypes = object(object(sourceItems.properties, "schema.Datas.items.properties").Type, "schema.Datas.items.Type").enum;
  requireValue(Array.isArray(sourceTypes), "KnowledgeSourceTypeSchemaInvalid", "schema.Datas.items.Type.enum");
  const ids = /* @__PURE__ */ new Set([resourceId]), consumedFilters = /* @__PURE__ */ new Set();
  const build = (id11, prior, change) => {
    requireValue(!ids.has(int64(id11)), "KnowledgeDuplicateSourceRecord", "source.ID");
    ids.add(id11);
    const listId = int64(change?.Source ?? prior?.Source, "source.ListID");
    const matches7 = selectable.filter((source3) => source3.listId === listId);
    requireValue(matches7.length === 1, "KnowledgeSourceNotSelectable", "source.ListID");
    const selection = matches7[0];
    const sameList = prior !== void 0 && prior.Source === listId;
    const sourceType = sameList ? prior.Type : selection.type;
    requireValue(sourceTypes.includes(sourceType), sourceType === 64 ? "KnowledgeDataReportSourceUnsupported" : "KnowledgeSourceTypeUnsupported", "source.Type");
    const original = prior?.Settings;
    requireValue(!prior || original?.ListID === prior.Source, "KnowledgeSourceSettingsMismatch", "source.Settings");
    requireValue(!sameList || original.ListSetID === selection.listSetId && original.AppID === selection.appId, "KnowledgeSourceScopeMismatch", "source.Settings");
    const fields2 = change?.Fields ?? (sameList ? original?.Fields : void 0);
    requireValue(Array.isArray(fields2) && fields2.length > 0 && new Set(fields2).size === fields2.length && fields2.every((field3) => selection.fields.filter((item3) => item3.fieldName === field3).length === 1), "KnowledgeSourceFieldsInvalid", "source.Fields");
    const configured = configuredFilters.get(id11);
    requireValue(change?.filterRequired === true ? Array.isArray(configured) : configured === void 0, "KnowledgeFilterNotConfigured", "source.Conditions");
    requireValue(sameList || !original?.Conditions.length || configured !== void 0, "KnowledgeChangedSourceNeedsFilter", "source.Conditions");
    if (configured !== void 0)
      consumedFilters.add(id11);
    const conditions = configured ?? (sameList ? original.Conditions : []);
    validateNativeFilterOutputRawSchema(new NativeJsonElement(JSON.stringify(conditions)), filterSchema, selection.fields);
    return {
      ID: id11,
      Name: sameList ? prior.Name : selection.title,
      Type: sourceType,
      Source: listId,
      IsAuto: change?.IsAuto ?? prior?.IsAuto ?? false,
      Settings: {
        AppID: selection.appId,
        ListSetID: int64(selection.listSetId),
        ListID: listId,
        Fields: [...fields2],
        Conditions: structuredClone(conditions)
      }
    };
  };
  const datas = [
    ...[...originals].map(([id11, source3]) => build(id11, source3, updateById.get(id11))),
    ...additions.map((change, index3) => build(allocatedSourceIds[index3], void 0, change))
  ];
  requireValue(consumedFilters.size === configuredFilters.size, "KnowledgeUnexpectedFilter", "configuredFilters");
  let icon2 = approvedIcon ?? edit.IconUrl ?? baseline?.IconUrl;
  if (!baseline && icon2 === void 0) {
    const fallback3 = object(properties3.IconUrl, "schema.IconUrl").default;
    requireValue(typeof fallback3 === "string" && !isBuilderWhitespace(fallback3), "KnowledgeDefaultIconUnavailable", "schema.IconUrl.default");
    icon2 = fallback3;
  }
  requireValue(approvedIcon === void 0 || edit.IconUrl === void 0 || approvedIcon === edit.IconUrl, "KnowledgeIconMismatch", "IconUrl");
  requireValue(icon2 === void 0 || icon2 === null || typeof icon2 === "string", "KnowledgeIconInvalid", "IconUrl");
  if (typeof icon2 === "string" && icon2.trimStart().startsWith("{")) {
    const config4 = exact(JSON.parse(icon2), [], ["i", "b", "c"], "IconUrl");
    requireValue(Object.values(config4).every((value3) => typeof value3 === "string"), "KnowledgeIconInvalid", "IconUrl");
  }
  const name = edit.Name ?? baseline?.Name;
  requireValue(typeof name === "string", "KnowledgeNameRequired", "Name");
  const description = edit.Description ?? baseline?.Description;
  const definition2 = {
    ID: resourceId,
    Name: name,
    Status: baseline?.Status ?? 1,
    Datas: datas,
    ...description !== void 0 ? { Description: description } : {},
    ...icon2 !== void 0 ? { IconUrl: icon2 } : {},
    ...baseline?.Attr !== void 0 ? { Attr: structuredClone(baseline.Attr) } : {}
  };
  assertJson(definition2);
  assertAkAgentSecretFree(definition2);
  requireValue(compileJsonSchema(resultSchema).evaluate(definition2).valid, "KnowledgeOutputSchemaInvalid", "definition");
  return deepFreeze(definition2);
}

// dist/core/domains/app/native-knowledge-defaults.js
var NativeAppKnowledgeDefaults = class _NativeAppKnowledgeDefaults {
  Query;
  static SchemaPath = "schemas/app/knowledge/schema.json";
  static IconSource = _NativeAppKnowledgeDefaults.SchemaPath + "#/properties/IconUrl/default";
  constructor(Query) {
    this.Query = Query;
  }
  ReadIconUrl(snapshot) {
    const resource8 = this.Query.SingleOrDefault(nativeListObject(snapshot).Resources, (item3) => nativeListObject(item3).RelativePath === _NativeAppKnowledgeDefaults.SchemaPath) ?? (() => {
      throw new NativeChildRuntimeError("AIBuilderConfigurationException", "Knowledge Schema is missing from the execution snapshot.", "AI_CONFIGURATION_INVALID");
    })();
    const document = new NativeJsonElement(resource8.Content), properties3 = document.tryGetProperty("properties");
    const icon2 = properties3 === void 0 ? void 0 : properties3.tryGetProperty("IconUrl");
    const value3 = icon2 === void 0 ? void 0 : icon2.tryGetProperty("default");
    if (properties3 === void 0 || icon2 === void 0 || value3 === void 0 || value3.valueKind !== "String" || isBuilderWhitespace(value3.getString() ?? ""))
      throw new NativeChildRuntimeError("AIBuilderConfigurationException", "Knowledge Schema in the execution snapshot must provide an IconUrl default.", "AI_CONFIGURATION_INVALID");
    return value3.getString();
  }
};

// dist/core/domains/app/native-connection-plan-input-schema.js
var NativeConnectionPlanSelection = class {
  Type;
  SchemaResources;
  IsDeletion;
  constructor(Type, SchemaResources, IsDeletion = false) {
    this.Type = Type;
    this.SchemaResources = SchemaResources;
    this.IsDeletion = IsDeletion;
  }
};
function createNativeConnectionPlanSelectionJsonType(resourceType) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.App.Connection.ConnectionPlanSelection", constructorParameters: true, members: [
    { name: "Type", type: { kind: "int32" } },
    { name: "SchemaResources", type: { kind: "array", element: resourceType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
    { name: "IsDeletion", type: { kind: "boolean" }, defaultValue: false }
  ] };
}
var NativeConnectionPlanInputSchema = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Object(entries2 = []) {
    return new NativeJsonDomObject(entries2, void 0, this.Primitives.HashContext);
  }
  Strings(values3) {
    const items = [];
    for (const value3 of values3)
      items.push(NativeJsonDomNode.convertFromValue(value3, nativeJsonDomTypes.string));
    return new NativeJsonDomArray(items);
  }
  Build(selection, metadata5) {
    const result3 = nativeListObject(metadata5).deepClone().asObject();
    result3.set("type", NativeJsonDomNode.convertFromValue("object", nativeJsonDomTypes.string));
    const properties3 = nativeListObject(result3.get("properties")).asObject();
    properties3.set("Type", this.Object([["type", NativeJsonDomNode.convertFromValue("integer", nativeJsonDomTypes.string)], ["enum", new NativeJsonDomArray([NativeJsonDomNode.convertFromValue(nativeListObject(selection).Type, nativeJsonDomTypes.int32)])]]));
    const native2 = NativeConnectionConfigSchema.FromResources(selection.Type, selection.SchemaResources, this.Primitives);
    properties3.set("Config", this.Nullable(this.ProjectConfig(native2, selection.Type, true)));
    properties3.set("ReplaceCredentials", this.Object([["type", NativeJsonDomNode.convertFromValue("boolean", nativeJsonDomTypes.string)], ["description", NativeJsonDomNode.convertFromValue("Set true only when the user explicitly requests replacing an existing connection's credentials. Execution collects the values.", nativeJsonDomTypes.string)]]));
    properties3.set("CredentialQuestions", this.Nullable(this.CreateCredentialQuestionsSchema(true)));
    result3.set("required", this.Strings((function* () {
      for (const [key2] of properties3)
        yield key2;
    })()));
    result3.set("description", NativeJsonDomNode.convertFromValue(`Fixed Connection Type ${this.Primitives.FormatCurrentCultureInt32(selection.Type)}. Supply ordinary Config settings only. Connection credentials are collected during execution.`, nativeJsonDomTypes.string));
    return result3;
  }
  CreateCredentialQuestionsSchema(requireAllFields = false) {
    const properties3 = this.Object();
    for (const field3 of ["apiKey", "bearerToken", "clientSecret", "username", "password"])
      properties3.set(field3, this.Nullable(this.Object([
        ["type", NativeJsonDomNode.convertFromValue("string", nativeJsonDomTypes.string)],
        ["minLength", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32)],
        ["maxLength", NativeJsonDomNode.convertFromValue(200, nativeJsonDomTypes.int32)]
      ])));
    const schema4 = this.Object([
      ["type", NativeJsonDomNode.convertFromValue("object", nativeJsonDomTypes.string)],
      ["description", NativeJsonDomNode.convertFromValue("Write short prompts in the user's language for applicable fields. Keep API Key, Bearer Token, and Client Secret in English. Never include credential values.", nativeJsonDomTypes.string)],
      ["properties", properties3],
      ["additionalProperties", NativeJsonDomNode.convertFromValue(false, nativeJsonDomTypes.boolean)]
    ]);
    if (requireAllFields)
      schema4.set("required", this.Strings((function* () {
        for (const [key2] of properties3)
          yield key2;
      })()));
    return schema4;
  }
  Nullable(schema4) {
    return this.Object([["anyOf", new NativeJsonDomArray([schema4, this.Object([["type", NativeJsonDomNode.convertFromValue("null", nativeJsonDomTypes.string)]])])]]);
  }
  ProjectConfigs(snapshot) {
    const definition2 = this.Primitives.SingleResource(nativeListObject(snapshot).Resources, (document) => nativeListObject(document).RelativePath === "schemas/app/connection/schema.json");
    return this.Primitives.ToTypeDictionary(NativeConnectionConfigSchema.ReadSupportedTypes(definition2, this.Primitives), (type3) => type3, (type3) => this.ProjectConfig(NativeConnectionConfigSchema.FromResources(type3, snapshot.Resources, this.Primitives), type3));
  }
  ProjectConfig(native2, type3, requireAllFields = false) {
    return this.Project(nativeListObject(native2).Definition, this.Primitives.NewOrdinalSet(NativeConnectionSaveVerificationCore.CredentialPaths(native2, type3)), requireAllFields);
  }
  Project(source3, credentialPaths, requireAllFields, path = "") {
    const result3 = this.Object();
    for (const keyword of ["type", "description", "enum", "pattern", "minLength", "maxLength", "minimum", "maximum", "minItems", "maxItems"]) {
      const value3 = nativeListObject(source3).get(keyword);
      if (value3 !== null)
        result3.set(keyword, value3.deepClone());
    }
    const constant = source3.get("const");
    if (constant !== null)
      result3.set("enum", new NativeJsonDomArray([constant.deepClone()]));
    const alternatives = source3.get("anyOf");
    if (alternatives instanceof NativeJsonDomArray) {
      const projected = [];
      for (const item3 of alternatives)
        projected.push(this.Project(nativeListObject(item3).asObject(), credentialPaths, requireAllFields, path));
      result3.set("anyOf", new NativeJsonDomArray(projected));
    }
    const items = source3.get("items");
    if (items instanceof NativeJsonDomObject)
      result3.set("items", this.Project(items, credentialPaths, requireAllFields, path));
    const entry = source3.get("additionalProperties");
    if (entry instanceof NativeJsonDomObject) {
      result3.set("type", NativeJsonDomNode.convertFromValue("array", nativeJsonDomTypes.string));
      result3.set("description", NativeJsonDomNode.convertFromValue("Optional string map as key/value pairs; null leaves it unchanged. Keys must be unique. Engine restores the native object before validation and persistence.", nativeJsonDomTypes.string));
      result3.set("items", this.Object([
        ["type", NativeJsonDomNode.convertFromValue("object", nativeJsonDomTypes.string)],
        ["additionalProperties", NativeJsonDomNode.convertFromValue(false, nativeJsonDomTypes.boolean)],
        ["properties", this.Object([["key", this.Object([["type", NativeJsonDomNode.convertFromValue("string", nativeJsonDomTypes.string)], ["minLength", NativeJsonDomNode.convertFromValue(1, nativeJsonDomTypes.int32)]])], ["value", this.Project(entry, credentialPaths, requireAllFields, path)]])],
        ["required", this.Strings(["key", "value"])]
      ]));
    } else {
      const properties3 = source3.get("properties");
      if (properties3 instanceof NativeJsonDomObject) {
        result3.set("additionalProperties", NativeJsonDomNode.convertFromValue(false, nativeJsonDomTypes.boolean));
        const visible = this.Object();
        for (const [key2, value3] of properties3) {
          const fieldPath = path + "/" + NativeConnectionConfigSchema.Escape(key2);
          if (!this.Primitives.ContainsOrdinal(credentialPaths, fieldPath))
            visible.set(key2, this.Nullable(this.Project(nativeListObject(value3).asObject(), credentialPaths, requireAllFields, fieldPath)));
        }
        result3.set("properties", visible);
        if (requireAllFields)
          result3.set("required", this.Strings((function* () {
            for (const [key2] of visible)
              yield key2;
          })()));
      }
    }
    return result3;
  }
  Normalize(input2) {
    const config4 = nativeListObject(input2).Config;
    if (config4?.valueKind !== "Object")
      return input2;
    const native2 = nativeListObject(NativeJsonDomNode.parse(config4.getRawText(), void 0, {}, this.Primitives.HashContext)).asObject();
    this.RemoveNulls(native2);
    for (const field3 of ["DefaultHeaders", "CustomParams"]) {
      const entries2 = native2.get(field3);
      if (!(entries2 instanceof NativeJsonDomArray))
        continue;
      const values3 = this.Object(), keys = this.Primitives.NewStringSet(field3 === "DefaultHeaders" ? "OrdinalIgnoreCase" : "Ordinal");
      for (const entry of entries2) {
        if (!(entry instanceof NativeJsonDomObject) || entry.count !== 2)
          this.InvalidPairs(field3);
        const key2 = entry.get("key");
        if (!(key2 instanceof NativeJsonDomValue))
          this.InvalidPairs(field3);
        const name = key2.tryGetValue(nativeJsonDomTypes.string);
        if (!name.success || isBuilderWhitespace(name.value ?? ""))
          this.InvalidPairs(field3);
        const value3 = entry.get("value");
        if (!(value3 instanceof NativeJsonDomValue))
          this.InvalidPairs(field3);
        const text58 = value3.tryGetValue(nativeJsonDomTypes.string);
        if (!text58.success || !this.Primitives.AddString(keys, name.value))
          this.InvalidPairs(field3);
        values3.set(name.value, NativeJsonDomNode.convertFromValue(text58.value, nativeJsonDomTypes.string));
      }
      native2.set(field3, values3);
    }
    return { ...input2, Config: this.Primitives.SerializeObjectDefault(native2) };
  }
  InvalidPairs(field3) {
    throw new NativeChildRuntimeError("ArgumentException", `Config.${field3} requires unique string key/value pairs.`);
  }
  RemoveNulls(value3) {
    for (const [key2, node3] of [...nativeListObject(value3)])
      if (node3 === null)
        value3.remove(key2);
      else if (node3 instanceof NativeJsonDomObject && key2 !== "DefaultHeaders" && key2 !== "CustomParams")
        this.RemoveNulls(node3);
  }
};

// dist/core/domains/design-plan/native-design-plan-tool-schema.js
var invalid43 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var get2 = (root2, keys) => {
  let node3 = root2;
  for (const key2 of keys)
    node3 = nativeListObject(node3).get(key2);
  return node3;
};
var optional4 = (root2, keys) => {
  let node3 = root2;
  for (const key2 of keys)
    node3 = node3?.get(key2) ?? null;
  return node3;
};
var text29 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
var integer14 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.int32);
var oneOf = (value3, values3) => values3.includes(value3);
var NativeDesignPlanToolSchema = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  GetInputSchemaJson(schemaRaw, context3) {
    const p = this.Bindings, schema4 = nativeListObject(NativeJsonDomNode.parse(schemaRaw, void 0, {}, p.HashContext)).asObject();
    const agentType = () => nativeListObject(p.Task(context3)).AgentType;
    const expandReferences = (node3) => {
      if (node3 instanceof NativeJsonDomObject) {
        const reference = node3.get("$ref")?.getValue(nativeJsonDomTypes.string);
        if (reference != null && reference.startsWith("#/")) {
          let target6 = schema4;
          for (const segment of reference.slice(2).split("/"))
            target6 = target6?.get(segment.replaceAll("~1", "/").replaceAll("~0", "~")) ?? null;
          const resolved = target6?.deepClone().asObject() ?? invalid43("The generated plan Schema contains an unresolved reference.");
          node3.remove("$ref");
          for (const [key2, value3] of resolved) {
            const existing = node3.get(key2);
            if (existing instanceof NativeJsonDomObject && existing.count === 0)
              node3.set(key2, value3?.deepClone() ?? null);
            else
              node3.tryAdd(key2, value3?.deepClone() ?? null);
          }
        }
        for (const child3 of Array.from(node3, (pair) => pair[1]))
          expandReferences(child3);
      } else if (node3 instanceof NativeJsonDomArray)
        for (const child3 of node3)
          expandReferences(child3);
    };
    expandReferences(schema4);
    const deletionKind = optional4(schema4, ["properties", "draft", "properties", "dataListDeletionTargets", "items", "properties", "kind"]);
    if (deletionKind instanceof NativeJsonDomObject) {
      deletionKind.set("enum", new NativeJsonDomArray([0, 1, 2, 3, 4, 5].map(integer14), void 0, p.HashContext));
      deletionKind.set("description", text29("Deletion kind: 0 field, 1 view, 2 ordinary form, 3 notification, 4 List Workflow, 5 Public Form. This is not the view's platform Type."));
    }
    const required12 = (properties3) => new NativeJsonDomArray(Array.from(properties3, (pair) => text29(pair[0])), void 0, p.HashContext);
    const closeObjects = (node3) => {
      if (node3 instanceof NativeJsonDomObject) {
        for (const child3 of Array.from(node3, (pair) => pair[1]))
          closeObjects(child3);
        const kind3 = node3.get("type")?.getValueKind();
        let isObject10;
        if (kind3 === "String")
          isObject10 = nativeListObject(node3.get("type")).getValue(nativeJsonDomTypes.string) === "object";
        else {
          const types3 = node3.get("type");
          isObject10 = types3 instanceof NativeJsonDomArray && anyNativeListSequence(types3, (value3) => value3?.getValue(nativeJsonDomTypes.string) === "object");
        }
        const properties3 = isObject10 ? node3.get("properties") : null;
        if (isObject10 && properties3 instanceof NativeJsonDomObject) {
          node3.set("additionalProperties", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
          node3.set("required", required12(properties3));
        }
      } else if (node3 instanceof NativeJsonDomArray)
        for (const child3 of node3)
          closeObjects(child3);
    };
    closeObjects(schema4);
    const props = nativeListObject(schema4.get("properties")).asObject();
    if (agentType() !== NativeDesignPlanAgentTypes.AkAgent) {
      props.remove("copilotDeployments");
      schema4.set("required", required12(props));
      const draft2 = nativeListObject(props.get("draft")).asObject();
      nativeListObject(draft2.get("properties")).asObject().remove("accessAppResourceSources");
      draft2.set("required", required12(nativeListObject(draft2.get("properties")).asObject()));
    }
    p.FormReportCompletion.ConfigureDraftSchema(nativeListObject(props.get("draft")).asObject(), agentType() === NativeDesignPlanAgentTypes.FormReport, p.HashContext);
    p.DataReportCompletion.ConfigureDraftSchema(nativeListObject(props.get("draft")).asObject(), agentType() === NativeDesignPlanAgentTypes.DataReport, p.HashContext);
    configureCompleteNativeReportViewDraftSchema(nativeListObject(props.get("draft")).asObject(), oneOf(agentType(), [NativeDesignPlanAgentTypes.FormReport, NativeDesignPlanAgentTypes.DataReport]), p.HashContext);
    if (!oneOf(agentType(), [NativeDesignPlanAgentTypes.Dashboard, NativeDesignPlanAgentTypes.FormReport, NativeDesignPlanAgentTypes.DataReport])) {
      const draft2 = nativeListObject(props.get("draft")).asObject();
      nativeListObject(draft2.get("properties")).asObject().remove("componentPermissions");
      draft2.set("required", required12(nativeListObject(draft2.get("properties")).asObject()));
    } else {
      const permissions2 = nativeListObject(get2(props, ["draft", "properties", "componentPermissions"])).asObject(), fields2 = nativeListObject(permissions2.get("properties")).asObject(), dashboard2 = agentType() === NativeDesignPlanAgentTypes.Dashboard;
      if (dashboard2) {
        fields2.remove("breakInherit");
        fields2.remove("export");
      } else
        fields2.remove("isRestricted");
      nativeListObject(get2(fields2, ["directGrants", "items", "properties", "role"])).set("enum", new NativeJsonDomArray((dashboard2 ? ["Read"] : ["Read", "Manage"]).map(text29), void 0, p.HashContext));
      permissions2.set("required", required12(fields2));
    }
    if (!oneOf(agentType(), [NativeDesignPlanAgentTypes.DataList, NativeDesignPlanAgentTypes.DocumentLibrary])) {
      const draft2 = nativeListObject(props.get("draft")).asObject();
      nativeListObject(draft2.get("properties")).asObject().remove("dataListPermissions");
      draft2.set("required", required12(nativeListObject(draft2.get("properties")).asObject()));
    }
    if (agentType() !== NativeDesignPlanAgentTypes.ApprovalWorkflow) {
      const draft2 = nativeListObject(props.get("draft")).asObject();
      nativeListObject(draft2.get("properties")).asObject().remove("workflowPermissions");
      draft2.set("required", required12(nativeListObject(draft2.get("properties")).asObject()));
    }
    if (!oneOf(agentType(), [NativeDesignPlanAgentTypes.ApprovalWorkflow, NativeDesignPlanAgentTypes.ScheduledWorkflow])) {
      const draft2 = nativeListObject(props.get("draft")).asObject(), fields2 = nativeListObject(draft2.get("properties")).asObject();
      fields2.remove("workflowKey");
      fields2.remove("workflowReportSource");
      draft2.set("required", required12(fields2));
    }
    if (!NativeDesignPlanPublicationPolicy.Supports(agentType())) {
      const draft2 = nativeListObject(props.get("draft")).asObject();
      nativeListObject(draft2.get("properties")).asObject().remove("skipPublish");
      draft2.set("required", required12(nativeListObject(draft2.get("properties")).asObject()));
    }
    const status = optional4(props, ["requirements", "items", "properties", "status"]);
    if (status instanceof NativeJsonDomObject)
      status.set("enum", new NativeJsonDomArray(["user-stated", "answered", "assumption"].map(text29), void 0, p.HashContext));
    const planDraft = nativeListObject(props.get("draft")).asObject(), draftProperties = nativeListObject(planDraft.get("properties")).asObject();
    const child2 = optional4(draftProperties, ["children", "items"]);
    if (child2 instanceof NativeJsonDomObject && child2.get("properties") instanceof NativeJsonDomObject) {
      const childProperties = nativeListObject(child2.get("properties")).asObject();
      if (agentType() === NativeDesignPlanAgentTypes.App)
        nativeListObject(childProperties.get("servicePortalOperation")).set("enum", new NativeJsonDomArray([text29("create"), text29("update"), null], void 0, p.HashContext));
      else {
        childProperties.remove("servicePortalOperation");
        child2.set("required", required12(childProperties));
      }
    }
    if (agentType() === NativeDesignPlanAgentTypes.App) {
      const connectionSource = p.Query.SingleOrDefault(nativeListObject(p.ResourceSnapshot(context3)).Resources, (resource8) => nativeListObject(resource8).RelativePath === "schemas/app/connection/schema.json");
      if (connectionSource !== null) {
        const type3 = nativeListObject(get2(nativeListObject(NativeJsonDomNode.parse(connectionSource.Content, void 0, {}, p.HashContext)), ["properties", "Type"]));
        const connectionType = nativeListObject(get2(draftProperties, ["children", "items", "properties", "connectionType"])).asObject(), values3 = nativeListObject(type3.get("enum")).deepClone().asArray();
        values3.add(null);
        connectionType.set("enum", values3);
        connectionType.set("description", text29("Required for new Connections; null for edits, deletions and other resource kinds. " + nativeListObject(type3.get("description")).getValue(nativeJsonDomTypes.string)));
      }
    }
    if (agentType() === NativeDesignPlanAgentTypes.Connection) {
      const selection = p.ConnectionSelection(context3) ?? invalid43("Initialize the fixed Connection operation before declaring the completion tool.");
      if (selection.IsDeletion)
        draftProperties.remove("connectionConfiguration");
      else
        draftProperties.set("connectionConfiguration", p.ConnectionInputSchema.Build(selection, nativeListObject(draftProperties.get("connectionConfiguration")).asObject()));
    } else
      draftProperties.remove("connectionConfiguration");
    if (agentType() === NativeDesignPlanAgentTypes.ServicePortal) {
      draftProperties.set("servicePortalSections", NativeServicePortalSections.Schema(p.HashContext));
      draftProperties.set("servicePortalStatus", new NativeJsonDomObject([
        ["type", new NativeJsonDomArray([text29("integer"), text29("null")], void 0, p.HashContext)],
        ["enum", new NativeJsonDomArray([integer14(0), integer14(1), null], void 0, p.HashContext)],
        ["description", text29("Portal Status: 0 Disabled, 1 Enabled. Null defaults to 1 on creation and preserves the existing Status on update. Match the plan's business decision.")]
      ], void 0, p.HashContext));
      draftProperties.set("servicePortalType", new NativeJsonDomObject([
        ["type", new NativeJsonDomArray([text29("integer"), text29("null")], void 0, p.HashContext)],
        ["enum", new NativeJsonDomArray([integer14(1), integer14(2), null], void 0, p.HashContext)],
        ["description", text29("Portal Type: 1 Public, 2 Private. Null defaults to 1 on creation and preserves the existing Type on update. Match the plan's business decision.")]
      ], void 0, p.HashContext));
      draftProperties.set("servicePortalDomain", new NativeJsonDomObject([
        ["type", new NativeJsonDomArray([text29("string"), text29("null")], void 0, p.HashContext)],
        ["description", text29("Exact user-confirmed domain: required on creation; null preserves the existing domain on update. " + NativeServicePortalDomain.Rules + " Engine validates before freezing the plan; do not invent a replacement.")]
      ], void 0, p.HashContext));
    } else {
      draftProperties.remove("servicePortalSections");
      draftProperties.remove("servicePortalDomain");
      draftProperties.remove("servicePortalType");
      draftProperties.remove("servicePortalStatus");
    }
    planDraft.set("required", required12(draftProperties));
    return schema4.toJsonString();
  }
};

// dist/core/domains/design-plan/native-data-report-merge-output.js
function resolveNativeDataReportMergeOutput(left, right, join, mergeFields, mappedRightKeys, key2, name, rename, primitives) {
  const fields2 = [...primitives.DistinctByOrdinal(concatNativeListSequence(left, filterSequence(right, (field3) => !mergeFields || !primitives.Contains(nativeListObject(mappedRightKeys), key2(field3)))), key2)];
  if (join !== "inner" && join !== "right" && !(join === "full" && mergeFields))
    return fields2;
  const names3 = primitives.NewOrdinalStringSet(), result3 = [];
  for (const field3 of nativeListEnumerable(fields2)) {
    const original = name(field3);
    let unique3 = original;
    for (let suffix = 1; !primitives.Add(names3, unique3); suffix++)
      unique3 = `${original ?? ""}_${primitives.FormatInt32CurrentCulture(suffix)}`;
    result3.push(rename(field3, unique3));
  }
  return result3;
}

// dist/core/domains/design-plan/native-report-draft-schema.js
var literal3 = (value3) => NativeJsonDomValue.create(value3, typeof value3 === "string" ? nativeJsonDomTypes.string : typeof value3 === "number" ? nativeJsonDomTypes.int32 : nativeJsonDomTypes.boolean);
var object34 = (entries2, context3) => new NativeJsonDomObject(entries2, void 0, context3);
var array17 = (values3, context3) => new NativeJsonDomArray(values3.map(literal3), void 0, context3);
function removeFirstRequirement(required12, key2) {
  for (const item3 of required12)
    if ((item3 === null ? null : item3.getValue("System.String")) === key2) {
      if (item3 !== null)
        required12.remove(item3);
      return;
    }
}
function configureNativeFormReportDraftSchema(draftSchema, enabled, context3) {
  const properties3 = nativeListObject(draftSchema.get("properties")).asObject();
  if (enabled) {
    const name = properties3.get("formReportName");
    if (name instanceof NativeJsonDomObject) {
      name.set("type", literal3("string"));
      name.set("minLength", literal3(1));
      name.set("maxLength", literal3(200));
    }
    const keys2 = properties3.get("formReportFieldKeys");
    if (keys2 instanceof NativeJsonDomObject) {
      keys2.set("type", literal3("array"));
      keys2.set("minItems", literal3(1));
      keys2.set("items", object34([["type", literal3("string")], ["minLength", literal3(1)]], context3));
    }
    const names3 = properties3.get("formReportFieldNames");
    if (names3 instanceof NativeJsonDomObject) {
      names3.set("type", literal3("array"));
      names3.set("minItems", literal3(1));
      names3.set("items", object34([["type", literal3("string")], ["minLength", literal3(1)], ["maxLength", literal3(200)]], context3));
    }
    const views2 = properties3.get("formReportViews");
    if (views2 instanceof NativeJsonDomObject) {
      views2.set("type", literal3("array"));
      views2.set("items", object34([
        ["type", literal3("object")],
        ["additionalProperties", literal3(false)],
        ["required", array17(["type", "title", "imageFieldKey"], context3)],
        ["properties", object34([
          ["type", object34([["type", literal3("integer")], ["enum", array17([0, 100, 102, 105, 998, 999], context3)]], context3)],
          ["title", object34([["type", literal3("string")], ["minLength", literal3(1)]], context3)],
          ["imageFieldKey", object34([["type", array17(["string", "null"], context3)]], context3)]
        ], context3)]
      ], context3));
    }
    return;
  }
  const keys = ["formReportName", "formReportFieldKeys", "formReportFieldNames", "formReportViews"];
  for (const key2 of keys)
    properties3.remove(key2);
  const required12 = draftSchema.get("required");
  if (!(required12 instanceof NativeJsonDomArray))
    return;
  for (const key2 of keys)
    removeFirstRequirement(required12, key2);
}
function closeFlowObjects(node3, context3) {
  if (node3 instanceof NativeJsonDomObject) {
    const children3 = [...node3].map(([, value3]) => value3);
    for (const child2 of children3)
      closeFlowObjects(child2, context3);
    const properties3 = node3.get("properties");
    if (properties3 instanceof NativeJsonDomObject) {
      node3.set("additionalProperties", literal3(false));
      node3.set("required", array17([...properties3].map(([key2]) => key2), context3));
    }
  } else if (node3 instanceof NativeJsonDomArray)
    for (const child2 of node3)
      closeFlowObjects(child2, context3);
}
function configureNativeDataReportDraftSchema(draftSchema, enabled, context3) {
  const properties3 = nativeListObject(draftSchema.get("properties")).asObject();
  if (enabled) {
    const name = properties3.get("dataReportName");
    if (name instanceof NativeJsonDomObject) {
      name.set("type", literal3("string"));
      name.set("minLength", literal3(1));
      name.set("maxLength", literal3(200));
    }
    const flow = properties3.get("dataReportFlow");
    if (flow instanceof NativeJsonDomObject) {
      flow.set("type", literal3("object"));
      closeFlowObjects(flow, context3);
      const components = nativeListObject(nativeListObject(flow.get("properties")).get("components")).asObject();
      components.set("minItems", literal3(1));
      components.set("maxItems", literal3(100));
      const component3 = nativeListObject(nativeListObject(components.get("items")).get("properties"));
      nativeListObject(component3.get("type")).set("enum", array17(["input", "join", "append", "group", "map", "filter", "distinct", "output"], context3));
      nativeListObject(nativeListObject(nativeListObject(component3.get("join")).get("properties")).get("kind")).set("enum", array17(["left", "inner", "right", "full"], context3));
      nativeListObject(component3.get("fields")).set("minItems", literal3(1));
      nativeListObject(component3.get("fields")).set("maxItems", literal3(250));
      nativeListObject(component3.get("groupKeys")).set("minItems", literal3(1));
      nativeListObject(component3.get("groupKeys")).set("maxItems", literal3(5));
    }
    return;
  }
  properties3.remove("dataReportName");
  properties3.remove("dataReportFlow");
  const required12 = draftSchema.get("required");
  if (!(required12 instanceof NativeJsonDomArray))
    return;
  for (const key2 of ["dataReportName", "dataReportFlow"])
    removeFirstRequirement(required12, key2);
}

// dist/core/domains/design-plan/native-data-report-plan-completion.js
var NativeDataReportPlanCompletionCore = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  ConfigureDraftSchema(schema4, enabled, context3) {
    configureNativeDataReportDraftSchema(schema4, enabled, context3);
  }
  ValidateDraft(draft2, reject9) {
    if (isBuilderWhitespace(nativeListObject(draft2).DataReportName ?? "") || trimBuilderWhitespace(draft2.DataReportName).length > 200)
      return reject9("datareport_name_required", "A Data Report plan must contain its exact business name in draft.dataReportName.");
    const refs2 = [...filterSequence(draft2.ResourceRefs, (reference) => nativeListObject(reference).Kind === "datalist")];
    if (refs2.length === 0 || anyNativeListSequence(refs2, (reference) => isBuilderWhitespace(nativeListObject(reference).Id ?? "")) || this.Primitives.DistinctCountOrdinal(mapNativeListSequence(refs2, (reference) => nativeListObject(reference).Id)) !== refs2.length || nativeListObject(draft2.ResourceRefs).length !== refs2.length)
      return reject9("datareport_list_reference_required", "A Data Report plan must contain one or more unique authoritative Data List resource references and no other resource kinds.");
    return null;
  }
  CreateContract(draft2) {
    return createNativeDesignPlanContract({ DataReportName: trimBuilderWhitespace(nativeListObject(nativeListObject(draft2).DataReportName)), DataReportFlow: draft2.DataReportFlow, ReportViews: draft2.ReportViews, ResourceRefs: draft2.ResourceRefs });
  }
};

// dist/core/domains/design-plan/native-data-report-plan-flow-validator.js
var labels = {
  input: ["Data Source", "数据源"],
  join: ["Merge Data", "合并数据", "连接数据"],
  append: ["Append Data", "追加数据"],
  group: ["Group By", "分组", "分组汇总"],
  map: ["Field Settings", "字段设置"],
  filter: ["Data Filter", "数据筛选", "数据过滤"],
  distinct: ["Remove Duplicate", "去重", "删除重复项"],
  output: ["Data Output", "数据输出"]
};
function Require(valid, message2) {
  if (!valid)
    throw new NativeChildRuntimeError("ArgumentException", message2);
}
var count3 = (values3, predicate) => {
  let result3 = 0;
  for (const value3 of nativeListEnumerable(values3))
    if (predicate(value3))
      result3++;
  return result3;
};
var NativeDataReportPlanFlowValidator = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Validate(flow, refs2, markdown, reject9) {
    if (flow === null)
      return reject9("datareport_plan_flow_required", "Provide draft.dataReportFlow for plan-time field-flow validation before approval.");
    try {
      this.ValidateFlow(flow, refs2);
      this.ValidateTables(flow, markdown);
      return null;
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "ArgumentException" || this.Primitives.ExceptionIs(error2, "ArgumentException"))
        return reject9("datareport_plan_field_flow_invalid", error2 instanceof NativeChildRuntimeError ? error2.message : this.Primitives.ExceptionMessage(error2), { repairInPlanner: true });
      throw error2;
    }
  }
  ValidateFlow(flow, refs2) {
    const p = this.Primitives, nodes2 = flow.Components;
    Require(nodes2 !== null && nodes2.length > 0 && nodes2.length <= 100, "The data flow requires 1–100 components.");
    Require(allNativeListSequence(nodes2, (node3) => node3 !== null && !isBuilderWhitespace(node3.Key ?? "") && !isBuilderWhitespace(node3.Name ?? "") && node3.Type !== null && Object.hasOwn(labels, node3.Type)), "Every component requires a semantic key, display name and supported type.");
    Require(p.DistinctCountOrdinal(mapNativeListSequence(nodes2, (node3) => nativeListObject(node3).Key)) === nativeListObject(nodes2).length && p.DistinctCountOrdinal(mapNativeListSequence(nodes2, (node3) => nativeListObject(node3).Name)) === nativeListObject(nodes2).length, "Component keys and names must be unique.");
    const byKey = p.ToOrdinalDictionary(nodes2, (node3) => nativeListObject(node3).Key);
    for (const node3 of nativeListObject(nodes2)) {
      Require(nativeListObject(node3).Inputs !== null && p.DistinctCountOrdinal(node3.Inputs) === node3.Inputs.length && allNativeListSequence(node3.Inputs, (key2) => key2 !== null && p.ContainsKey(byKey, key2) && key2 !== node3.Key), `Component '${node3.Name ?? ""}' has missing, duplicate or self-referencing inputs.`);
      Require(node3.Fields !== null && node3.Fields.length > 0 && node3.Fields.length <= 250 && allNativeListSequence(node3.Fields, (field3) => field3 !== null && !isBuilderWhitespace(field3.Key ?? "") && !isBuilderWhitespace(field3.Name ?? "")) && p.DistinctCountOrdinal(mapNativeListSequence(node3.Fields, (field3) => nativeListObject(field3).Key)) === node3.Fields.length, `Component '${node3.Name ?? ""}' requires ordered fields with unique semantic keys and nonempty names.`);
      Require(node3.Type === "join" || node3.Join === null, `Only Merge Data may carry join settings ('${node3.Name ?? ""}').`);
      Require(node3.Type === "distinct" || node3.DistinctKeys === null || node3.DistinctKeys.length === 0, `Only Remove Duplicate may carry distinctKeys ('${node3.Name ?? ""}').`);
      Require(node3.Type === "group" || node3.GroupKeys === null || node3.GroupKeys.length === 0, `Only Group By may carry groupKeys ('${node3.Name ?? ""}').`);
      if (node3.Type === "group") {
        Require(node3.GroupKeys !== null && node3.GroupKeys.length >= 1 && node3.GroupKeys.length <= 5, `Group By '${node3.Name ?? ""}' requires 1–5 grouping fields in groupKeys; metric count is not limited by this rule.`);
        Require(p.DistinctCountOrdinal(nativeListObject(node3.GroupKeys)) === nativeListObject(node3.GroupKeys).length && p.SequenceEqualOrdinal(mapNativeListSequence(p.Take(node3.Fields, nativeListObject(node3.GroupKeys).length), (field3) => nativeListObject(field3).Key), node3.GroupKeys), `Group By '${node3.Name ?? ""}' groupKeys must identify its leading output dimensions in exact order.`);
        Require(nativeListObject(node3.Fields).length > nativeListObject(node3.GroupKeys).length, `Group By '${node3.Name ?? ""}' requires at least one metric after its dimensions.`);
      }
      Require(node3.Type === "input" || node3.SourceListId === null, `Only Data Source may carry sourceListId ('${node3.Name ?? ""}').`);
      const length2 = nativeListObject(node3.Inputs).length;
      Require(node3.Type === "input" ? length2 === 0 : node3.Type === "join" ? length2 === 2 : node3.Type === "append" ? length2 >= 2 : length2 === 1, `Component '${node3.Name ?? ""}' has an invalid direct-input count.`);
    }
    Require(count3(nodes2, (node3) => nativeListObject(node3).Type === "output") === 1, "The plan requires exactly one Data Output.");
    const sources2 = [...filterSequence(nodes2, (node3) => nativeListObject(node3).Type === "input")];
    Require(sources2.length > 0 && allNativeListSequence(sources2, (node3) => !isBuilderWhitespace(nativeListObject(node3).SourceListId ?? "")) && p.SetEquals(p.ToOrdinalStringSet(mapNativeListSequence(sources2, (node3) => nativeListObject(node3).SourceListId)), mapNativeListSequence(refs2, (reference) => nativeListObject(reference).Id)), "Data Sources must match the authoritative source List references.");
    Require(!anyNativeListSequence(nodes2, (node3) => anyNativeListSequence(nativeListObject(node3).Inputs, (key2) => nativeListObject(p.Get(byKey, key2)).Type === "output")), "Data Output must be terminal.");
    const producers = p.NewOrdinalStringSet();
    for (const node3 of filterSequence(nodes2, (node4) => nativeListObject(node4).Type === "input" || nativeListObject(node4).Type === "append" || nativeListObject(node4).Type === "group"))
      for (const field3 of nativeListObject(nativeListObject(node3).Fields))
        Require(p.Add(producers, nativeListObject(field3).Key), `Field key '${nativeListObject(field3).Key ?? ""}' is reused by different producers.`);
    const visiting = p.NewOrdinalStringSet(), resolved = p.NewOrdinalDictionary();
    const resolve3 = (node3) => {
      const cached = p.TryGetValue(resolved, nativeListObject(node3).Key);
      if (cached.Found)
        return cached.Value;
      Require(p.Add(visiting, node3.Key), "The plan data flow contains a cycle.");
      const inputs = [...mapNativeListSequence(node3.Inputs, (key2) => resolve3(p.Get(byKey, key2)))];
      if (anyNativeListSequence(node3.Inputs, (key2) => nativeListObject(p.Get(byKey, key2)).Type === "input")) {
        Require(node3.Type !== "filter" && node3.Type !== "output", "Data Source cannot connect directly to Data Filter or Data Output.");
        if (node3.Type === "map")
          Require(anyNativeListSequence(node3.Fields, (field3) => allNativeListSequence(inputs[0], (input2) => nativeListObject(input2).Key !== nativeListObject(field3).Key)), "Field Settings directly after Data Source must add a required calculated column.");
      }
      let actual = node3.Fields;
      if (node3.Type === "join") {
        const join = node3.Join;
        Require(join !== null && ["left", "inner", "right", "full"].includes(join.Kind ?? "") && join.Keys !== null && join.Keys.length > 0, `Merge '${node3.Name ?? ""}' requires its join kind and mapped field pairs.`);
        Require(allNativeListSequence(nativeListObject(join).Keys, (pair) => pair !== null && anyNativeListSequence(inputs[0], (field3) => nativeListObject(field3).Key === pair.Left) && anyNativeListSequence(inputs[1], (field3) => nativeListObject(field3).Key === pair.Right)), `Merge '${node3.Name ?? ""}' references an unavailable mapped field.`);
        actual = resolveNativeDataReportMergeOutput(inputs[0], inputs[1], nativeListObject(join).Kind, nativeListObject(join).MergeFields, p.ToOrdinalStringSet(mapNativeListSequence(nativeListObject(join).Keys, (pair) => nativeListObject(pair).Right)), (field3) => nativeListObject(field3).Key, (field3) => nativeListObject(field3).Name, (field3, name) => p.WithRecord(nativeListObject(field3), () => ({ Name: name })), p);
      } else if (node3.Type === "filter" || node3.Type === "output")
        actual = inputs[0];
      else if (node3.Type === "distinct") {
        const keys = node3.DistinctKeys;
        Require(keys !== null && keys.length > 0 && p.DistinctCountOrdinal(keys) === keys.length && allNativeListSequence(keys, (key2) => anyNativeListSequence(inputs[0], (field3) => nativeListObject(field3).Key === key2)), `Remove Duplicate '${node3.Name ?? ""}' requires valid ordered key fields.`);
        actual = [...concatNativeListSequence(mapNativeListSequence(keys, (key2) => singleNativeListSequence(inputs[0], (field3) => nativeListObject(field3).Key === key2)), filterSequence(inputs[0], (field3) => anyNativeListSequence(keys, (key2) => key2 === nativeListObject(field3).Key) === false))];
      } else if (node3.Type === "map")
        for (const field3 of filterSequence(node3.Fields, (field4) => allNativeListSequence(inputs[0], (input2) => nativeListObject(input2).Key !== nativeListObject(field4).Key)))
          Require(p.Add(producers, nativeListObject(field3).Key), `Field Settings '${node3.Name ?? ""}' cannot inherit a field absent from its immediate input.`);
      Require(p.SequenceEqualFields(node3.Fields, actual), `Component '${node3.Name ?? ""}' claims an output that differs from its derived field identities/order. Actual: ${p.Join("、", mapNativeListSequence(actual, (field3) => nativeListObject(field3).Name))}. Merge, Data Filter and Data Output cannot project, rename or reorder columns. Add Field Settings at the required projection/reordering point, then correct both the flow and Markdown. Do not ask the user to change a clear output requirement.`);
      p.Remove(visiting, node3.Key);
      p.AddDictionary(resolved, node3.Key, actual);
      return actual;
    };
    resolve3(singleNativeListSequence(nodes2, (node3) => nativeListObject(node3).Type === "output"));
    Require(resolved.size === nativeListObject(nodes2).length, "Every planned component must reach the single Data Output; remove disconnected branches.");
  }
  Plain(value3) {
    return this.Primitives.RegexReplace(nativeListObject(value3).replaceAll("`", "").replaceAll("\\|", "|"), "\\s+", "");
  }
  IsNames(cell, names3) {
    return anyNativeListSequence(["、", ",", "，", ";", "；", "<br>", "<br/>"], (separator) => this.Plain(cell) === this.Plain(this.Primitives.Join(separator, names3)));
  }
  ReadRows(markdown) {
    const p = this.Primitives, lines = nativeListObject(markdown).replaceAll("\r", "").split("\n"), rows5 = [];
    let fenced = false;
    for (let index3 = 0; index3 < lines.length; index3++) {
      const line = trimBuilderWhitespace(nativeListObject(lines[index3]));
      if (line.startsWith("```")) {
        fenced = !fenced;
        continue;
      }
      if (fenced || !line.startsWith("|") || !line.endsWith("|"))
        continue;
      const cells = p.RegexSplit(line, "(?<!\\\\)\\|").slice(1, -1).map(trimBuilderWhitespace);
      if (allNativeListSequence(cells, (cell) => p.RegexIsMatch(cell, "^:?-+:?$")))
        continue;
      if (index3 + 1 < lines.length && p.RegexIsMatch(trimBuilderWhitespace(nativeListObject(lines[index3 + 1])), "^\\|[\\s:|\\-]+\\|$"))
        continue;
      rows5.push(cells);
    }
    return rows5;
  }
  ValidateTables(flow, markdown) {
    const p = this.Primitives, rows5 = this.ReadRows(markdown), components = [...filterSequence(rows5, (row) => row.length === 5)];
    Require(components.length === nativeListObject(flow.Components).length, "The component table must contain exactly the structured flow's components, including required Field Settings.");
    const byKey = p.ToOrdinalDictionary(flow.Components, (node3) => nativeListObject(node3).Key);
    for (const node3 of nativeListObject(flow.Components)) {
      const matches7 = [...filterSequence(components, (row2) => this.Plain(nativeListObject(row2[0])) === this.Plain(nativeListObject(nativeListObject(node3).Name)))];
      Require(matches7.length === 1, `The component table must contain '${nativeListObject(node3).Name ?? ""}' exactly once.`);
      const row = nativeListObject(matches7[0]);
      Require(anyNativeListSequence(labels[nativeListObject(node3).Type], (label) => p.ContainsOrdinalIgnoreCase(this.Plain(nativeListObject(row[1])), this.Plain(label))), `Component '${nativeListObject(node3).Name ?? ""}' has a different type in the Markdown table. Use the canonical English type label, optionally translated alongside it.`);
      Require(nativeListObject(node3.Inputs).length === 0 ? ["—", "-"].includes(this.Plain(nativeListObject(row[2]))) : this.IsNames(nativeListObject(row[2]), mapNativeListSequence(node3.Inputs, (key2) => nativeListObject(p.Get(byKey, key2)).Name)), `Component '${node3.Name ?? ""}' has different direct inputs in the Markdown table; put primary-side explanations in Main configuration.`);
      Require(this.IsNames(nativeListObject(row[4]), mapNativeListSequence(node3.Fields, (field3) => nativeListObject(field3).Name)), `Component '${node3.Name ?? ""}' has different output names/order in the Markdown table.`);
    }
    const sourceRows = [...filterSequence(rows5, (row) => row.length === 7)], sources2 = [...filterSequence(flow.Components, (node3) => nativeListObject(node3).Type === "input")];
    Require(sourceRows.length === sources2.length, "The seven-column data-source table must match every structured Data Source and include Data source type.");
    for (const source3 of sources2) {
      const matches7 = [...filterSequence(sourceRows, (row2) => this.Plain(nativeListObject(row2[1])) === this.Plain(nativeListObject(nativeListObject(source3).Name)))];
      Require(matches7.length === 1, `The data-source table must contain '${nativeListObject(source3).Name ?? ""}' exactly once.`);
      const row = nativeListObject(matches7[0]);
      Require(["data list", "form report", "document library"].includes(p.TrimCharacters(nativeListObject(row[3]), [" ", "`"])), `Data Source '${nativeListObject(source3).Name ?? ""}' type must be data list, form report, or document library.`);
      Require(this.Plain(nativeListObject(row[4])) === source3.SourceListId && this.IsNames(nativeListObject(row[5]), mapNativeListSequence(source3.Fields, (field3) => nativeListObject(field3).Name)), `Data Source '${source3.Name ?? ""}' has inconsistent List identity or selected field order in its source table.`);
    }
    const final = [...filterSequence(rows5, (row) => row.length === 4)], output2 = nativeListObject(singleNativeListSequence(flow.Components, (node3) => nativeListObject(node3).Type === "output")).Fields;
    let index3 = 0;
    Require(final.length === nativeListObject(output2).length && allNativeListSequence(mapNativeListSequence(final, (row) => {
      const current = index3++, order = p.TryParseInt32CurrentCulture(this.Plain(nativeListObject(row[0])));
      return order.Success && order.Value === current + 1 && this.Plain(nativeListObject(row[1])) === this.Plain(nativeListObject(nativeListObject(output2[current]).Name));
    }), (value3) => value3), "The Final output table must match the validated Data Output fields in exact order. Add Field Settings rather than changing the requested output order.");
    const diagram = [...mapNativeListSequence(p.RegexMatches(markdown, "```text\\s*\\r?\\n(?<body>[\\s\\S]*?)```"), (match2) => p.RegexBodyValue(match2))];
    Require(diagram.length === 1 && allNativeListSequence(flow.Components, (node3) => nativeListObject(diagram[0]).includes(nativeListObject(nativeListObject(node3).Name))), "The text data-flow diagram must include every structured component, including required Field Settings.");
  }
};

// dist/core/domains/design-plan/native-form-report-plan-completion.js
var NativeFormReportPlanCompletionCore = class {
  Primitives;
  static SystemFieldKeys = ["FormID", "TrackingNo", "RequestTitle", "Applicant", "Submitter", "Department", "Submitted", "LastModified", "Status", "LineManager", "EmployeeNo"];
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  ConfigureDraftSchema(schema4, enabled, context3) {
    configureNativeFormReportDraftSchema(schema4, enabled, context3);
  }
  ValidateDraft(draft2, reject9) {
    const p = this.Primitives;
    if (isBuilderWhitespace(nativeListObject(draft2).FormReportName ?? "") || trimBuilderWhitespace(draft2.FormReportName).length > 200)
      return reject9("formreport_name_required", "A Form Report plan must contain its exact business name in draft.formReportName.");
    const fieldKeys = draft2.FormReportFieldKeys === null ? [] : [...mapNativeListSequence(draft2.FormReportFieldKeys, (key2) => key2 === null ? "" : trimBuilderWhitespace(key2))];
    if (fieldKeys.length === 0 || anyNativeListSequence(fieldKeys, isBuilderWhitespace) || p.DistinctCountOrdinal(fieldKeys) !== fieldKeys.length || fieldKeys.filter((key2) => key2 === "FormID").length !== 1)
      return reject9("formreport_field_keys_required", "A Form Report plan must contain a unique ordered draft.formReportFieldKeys list with FormID exactly once.");
    const names3 = draft2.FormReportFieldNames === null ? [] : [...mapNativeListSequence(draft2.FormReportFieldNames, (name) => name === null ? "" : trimBuilderWhitespace(name))];
    if (names3.length !== fieldKeys.length || anyNativeListSequence(names3, isBuilderWhitespace) || anyNativeListSequence(names3, (name) => name.length > 200))
      return reject9("formreport_field_names_required", "A Form Report plan must contain one non-empty draft.formReportFieldNames value for every ordered field key.");
    const views2 = draft2.FormReportViews ?? [];
    if (anyNativeListSequence(views2, (view3) => ![0, 100, 102, 105, 998, 999].includes(nativeListObject(view3).Type) || isBuilderWhitespace(view3.Title ?? "") || view3.ImageFieldKey !== null && (view3.Type !== 998 || !anyNativeListSequence(fieldKeys, (key2) => key2 === view3.ImageFieldKey))) || p.DistinctCountOrdinal(mapNativeListSequence(views2, (view3) => trimBuilderWhitespace(nativeListObject(nativeListObject(view3).Title)))) !== views2.length)
      return reject9("formreport_view_bindings_invalid", "Every custom view needs a unique title and supported Type; a News image source key must be an approved report field.");
    const workflowRefs = [...filterSequence(draft2.ResourceRefs, (reference) => nativeListObject(reference).Kind === "workflow")];
    if (workflowRefs.length !== 1 || isBuilderWhitespace(nativeListObject(workflowRefs[0]).Id ?? ""))
      return reject9("formreport_workflow_reference_required", "A Form Report plan must contain exactly one authoritative Workflow resource reference whose id is the exact Workflow key.");
    return null;
  }
  WorkflowKey(draft2) {
    return trimBuilderWhitespace(nativeListObject(nativeListObject(singleNativeListSequence(nativeListObject(draft2).ResourceRefs, (reference) => nativeListObject(reference).Kind === "workflow")).Id));
  }
  HasPendingWorkflowDependency(tree, node3, workflowKey) {
    return anyNativeListSequence(nativeListObject(tree).Nodes, (candidate2) => nativeListObject(candidate2).NodeId !== nativeListObject(node3).NodeId && candidate2.PlannerAgentType === NativeDesignPlanAgentTypes.ApprovalWorkflow && nativeListObject(candidate2.Contract).TargetRef === null && anyNativeListSequence(node3.ExecutionDependsOn, (id11) => id11 === candidate2.NodeId) && candidate2.Contract.WorkflowKey === workflowKey);
  }
  IsWorkflowFieldKey(key2) {
    return nativeListObject(key2).startsWith("v_") && key2.length > 2 || key2.startsWith("vlist_") && key2.length > 6 && !key2.includes(":");
  }
  TryGetProperty(value3, name) {
    if (value3.valueKind === "Object") {
      for (const property7 of value3.enumerateObject())
        if (this.Primitives.EqualsOrdinalIgnoreCase(property7.name, name))
          return property7.value;
    }
    return null;
  }
  GetArray(value3, name) {
    const property7 = this.TryGetProperty(value3, name);
    return property7?.valueKind === "Array" ? property7 : new NativeJsonElement("[]");
  }
  ReadString(value3, name) {
    const property7 = this.TryGetProperty(value3, name);
    return property7?.valueKind === "String" ? property7.getString() : null;
  }
  AddWorkflowFieldKeys(keys, variables6) {
    const basic = this.GetArray(variables6, "basic"), listReferences = this.GetArray(variables6, "listref");
    for (const variable5 of basic.enumerateArray()) {
      const id11 = this.ReadString(variable5, "id"), type3 = this.ReadString(variable5, "type");
      if (isBuilderWhitespace(id11 ?? "") || isBuilderWhitespace(type3 ?? ""))
        continue;
      if (type3 !== "list") {
        this.Primitives.Add(keys, `v_${id11 ?? ""}`);
        continue;
      }
      this.Primitives.Add(keys, `vlist_${id11 ?? ""}`);
      const referenceId2 = this.ReadString(variable5, "value");
      if (isBuilderWhitespace(referenceId2 ?? ""))
        continue;
      let reference = new NativeJsonElement();
      for (const candidate2 of listReferences.enumerateArray())
        if (this.ReadString(candidate2, "id") === referenceId2) {
          reference = candidate2;
          break;
        }
      if (reference.valueKind !== "Object")
        continue;
      for (const child2 of this.GetArray(reference, "fields").enumerateArray()) {
        const childId = this.ReadString(child2, "id");
        if (childId !== null && childId.length > 0)
          this.Primitives.Add(keys, `vlist_${id11 ?? ""}_${childId}`);
      }
    }
  }
  static WorkflowFields(variables6) {
    const property7 = (value3, name) => value3.valueKind === "Object" ? value3.tryGetProperty(name) ?? null : null;
    const array19 = (value3, name) => {
      const child2 = property7(value3, name);
      return child2?.valueKind === "Array" ? child2 : new NativeJsonElement("[]");
    };
    const read7 = (value3, name) => {
      const child2 = property7(value3, name);
      return child2?.valueKind === "String" ? child2.getString() : null;
    };
    const fields2 = /* @__PURE__ */ new Map(), basic = array19(variables6, "basic"), listReferences = array19(variables6, "listref");
    const add = (field3) => {
      if (fields2.has(field3.Key))
        fields2.set(field3.Key, null);
      else
        fields2.set(field3.Key, field3);
    };
    for (const variable5 of basic.enumerateArray()) {
      const id11 = read7(variable5, "id"), type3 = read7(variable5, "type"), name = read7(variable5, "name");
      if (isBuilderWhitespace(id11 ?? "") || isBuilderWhitespace(type3 ?? ""))
        continue;
      const isList = type3 === "list";
      add({ Key: (isList ? "vlist_" : "v_") + id11, Name: name, Type: type3, SetBy: null, Id: id11, PropertyId: "" });
      if (!isList)
        continue;
      const referenceId2 = read7(variable5, "value");
      if (referenceId2 === null)
        continue;
      for (const reference of listReferences.enumerateArray())
        if (read7(reference, "id") === referenceId2) {
          for (const child2 of array19(reference, "fields").enumerateArray()) {
            const childId = read7(child2, "id"), childName = read7(child2, "name"), childType = read7(child2, "type");
            if (childId !== null && childId.length > 0)
              add({ Key: `vlist_${id11}_${childId}`, Name: childName, Type: childType, SetBy: null, Id: id11, PropertyId: childId });
          }
        }
    }
    return fields2;
  }
  static RequireDeclaredWorkflowFields(variables6, declared) {
    const actual = this.WorkflowFields(variables6), result3 = /* @__PURE__ */ new Map();
    const invalid50 = (message2) => {
      throw new NativeChildRuntimeError("InvalidDataException", message2);
    };
    for (const field3 of declared) {
      const key2 = field3?.Key;
      if (!field3 || !key2)
        return invalid50("Approved Workflow report field has no key.");
      const found = actual.get(key2);
      if (actual.has(key2) && found === null)
        return invalid50(`Ambiguous Workflow field '${key2}'.`);
      if (!found) {
        const mistaken = key2.startsWith("v_") && key2.length > 2 ? actual.get("v_" + key2) : null;
        if (key2.startsWith("v_") && key2.length > 2 && actual.has("v_" + key2) && mistaken === null)
          return invalid50(`Ambiguous Workflow field 'v_${key2}'.`);
        if (mistaken)
          return invalid50(`Approved report Key '${key2}' requires Workflow variable ID '${key2.slice(2)}'. Variable ID '${mistaken.Id}' produces report Key '${mistaken.Key}'.`);
        return invalid50(`Approved report field '${key2}' is missing from the Workflow variables.`);
      }
      if (found.Name !== field3.Name || found.Type !== field3.Type)
        return invalid50(`Workflow variable for report Key '${key2}' must keep the approved name '${field3.Name}' and type '${field3.Type}'. Actual name is '${found.Name}' and type '${found.Type}'.`);
      if (result3.has(key2))
        return invalid50(`Duplicate Workflow field declaration '${key2}'.`);
      result3.set(key2, found);
    }
    return result3;
  }
  GetImageCapableFieldKeys(variables6) {
    const keys = this.Primitives.NewOrdinalStringSet(), listReferences = this.GetArray(variables6, "listref");
    for (const variable5 of this.GetArray(variables6, "basic").enumerateArray()) {
      const id11 = this.ReadString(variable5, "id");
      if (isBuilderWhitespace(id11 ?? ""))
        continue;
      const type3 = this.ReadString(variable5, "type");
      if (type3 === "img" || type3 === "text")
        this.Primitives.Add(keys, `v_${id11 ?? ""}`);
      if (type3 !== "list")
        continue;
      const referenceId2 = this.ReadString(variable5, "value");
      let reference = new NativeJsonElement();
      for (const candidate2 of listReferences.enumerateArray())
        if (this.ReadString(candidate2, "id") === referenceId2) {
          reference = candidate2;
          break;
        }
      if (reference.valueKind !== "Object")
        continue;
      for (const child2 of this.GetArray(reference, "fields").enumerateArray()) {
        const childType = this.ReadString(child2, "type");
        if (childType !== "img" && childType !== "text")
          continue;
        const childId = this.ReadString(child2, "id");
        if (childId !== null && childId.length > 0)
          this.Primitives.Add(keys, `vlist_${id11 ?? ""}_${childId}`);
      }
    }
    return keys;
  }
  CreateContract(draft2) {
    return createNativeDesignPlanContract({
      FormReportName: trimBuilderWhitespace(nativeListObject(nativeListObject(draft2).FormReportName)),
      FormReportFieldKeys: [...mapNativeListSequence(draft2.FormReportFieldKeys, (key2) => trimBuilderWhitespace(nativeListObject(key2)))],
      FormReportFieldNames: [...mapNativeListSequence(draft2.FormReportFieldNames, (name) => trimBuilderWhitespace(nativeListObject(name)))],
      FormReportViews: draft2.FormReportViews === null ? null : [...mapNativeListSequence(draft2.FormReportViews, (view3) => this.Primitives.WithRecord(nativeListObject(view3), () => {
        const key2 = view3.ImageFieldKey;
        return { ImageFieldKey: key2 === null ? null : trimBuilderWhitespace(key2) };
      }))],
      ReportViews: draft2.ReportViews,
      ResourceRefs: draft2.ResourceRefs
    });
  }
};

// dist/core/domains/app/native-menus-models.js
var NativeAppMenusDefinition = class {
  Sort;
  SortVer;
  Closeautoadd;
  constructor(values3 = {}) {
    this.Sort = values3.Sort === void 0 ? [] : values3.Sort;
    this.SortVer = values3.SortVer === void 0 ? 1 : values3.SortVer;
    this.Closeautoadd = values3.Closeautoadd === void 0 ? false : values3.Closeautoadd;
  }
};
var NativeAppMenuNode = class {
  Type;
  ListID;
  ID;
  Title;
  DisplayName;
  Icon;
  ListSetID;
  Url;
  Key;
  Path;
  AppID;
  IsHidden;
  List;
  constructor(values3 = {}) {
    this.Type = values3.Type === void 0 ? new NativeJsonElement() : values3.Type;
    this.ListID = values3.ListID === void 0 ? null : values3.ListID;
    this.ID = values3.ID === void 0 ? null : values3.ID;
    this.Title = values3.Title === void 0 ? null : values3.Title;
    this.DisplayName = values3.DisplayName === void 0 ? null : values3.DisplayName;
    this.Icon = values3.Icon === void 0 ? null : values3.Icon;
    this.ListSetID = values3.ListSetID === void 0 ? null : values3.ListSetID;
    this.Url = values3.Url === void 0 ? null : values3.Url;
    this.Key = values3.Key === void 0 ? null : values3.Key;
    this.Path = values3.Path === void 0 ? null : values3.Path;
    this.AppID = values3.AppID === void 0 ? null : values3.AppID;
    this.IsHidden = values3.IsHidden === void 0 ? null : values3.IsHidden;
    this.List = values3.List === void 0 ? null : values3.List;
  }
};
var NativeAppMenuResource = class {
  ListID;
  Title;
  Type;
  constructor(values3 = {}) {
    this.ListID = values3.ListID === void 0 ? "" : values3.ListID;
    this.Title = values3.Title === void 0 ? "" : values3.Title;
    this.Type = values3.Type === void 0 ? 0 : values3.Type;
  }
};
var source2 = "Akmii.AIBuilder.Engine.Context.";
var string39 = { kind: "string" };
var nullableString = (name, jsonName = name) => ({ name, jsonName, type: string39, ignore: "null" });
var nativeAppMenuNodeJsonType = { kind: "object", name: source2 + "AppMenuNode", members: [] };
nativeAppMenuNodeJsonType.members = [
  { name: "Type", jsonName: "Type", type: { kind: "json-element" } },
  nullableString("ListID"),
  nullableString("ID"),
  nullableString("Title"),
  nullableString("DisplayName"),
  nullableString("Icon"),
  nullableString("ListSetID"),
  nullableString("Url", "url"),
  nullableString("Key"),
  nullableString("Path"),
  { name: "AppID", jsonName: "AppID", type: { kind: "int32", nullable: true }, ignore: "null", numberHandling: 1 },
  { name: "IsHidden", jsonName: "IsHidden", type: { kind: "boolean", nullable: true }, ignore: "null" },
  { name: "List", jsonName: "list", type: { kind: "array", element: nativeAppMenuNodeJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, ignore: "null" }
];
var nativeAppMenusDefinitionJsonType = { kind: "object", name: source2 + "AppMenusDefinition", members: [
  { name: "Sort", jsonName: "sort", type: { kind: "array", element: nativeAppMenuNodeJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [] },
  { name: "SortVer", jsonName: "sortVer", type: { kind: "int32" }, defaultValue: 1 },
  { name: "Closeautoadd", jsonName: "closeautoadd", type: { kind: "boolean" } }
] };
var nativeAppMenuResourceJsonType = { kind: "object", name: source2 + "AppMenuResource", members: [
  { name: "ListID", jsonName: "ListID", type: string39, defaultValue: "" },
  { name: "Title", jsonName: "Title", type: string39, defaultValue: "" },
  { name: "Type", jsonName: "Type", type: { kind: "int32" } }
] };

// dist/core/domains/app/native-menus-assembly.js
var argument33 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var validation2 = (message2) => {
  throw new NativeChildRuntimeError("AIBuilderValidationException", message2, "AI_INVALID_REQUEST");
};
var NativeAppMenusAssembly = class {
  Input;
  Primitives;
  constructor(Input, Primitives) {
    this.Input = Input;
    this.Primitives = Primitives;
  }
  InputConfiguration(resultSchema, editing) {
    return this.Input.InputConfiguration(resultSchema, editing);
  }
  Assemble(configuration2, existing, resources3, scope, schema4, preserveOrder = false) {
    const input2 = compileNativeJsonSchemaRaw(this.InputConfiguration(schema4, existing !== null).toJsonString()).evaluateHierarchyText(configuration2.getRawText());
    if (!input2.valid) {
      const details = [];
      outer: for (const detail of getNativeSchemaListDetails(input2))
        if (!detail.valid && Object.keys(detail.errors).length > 0)
          for (const message2 of Object.values(detail.errors)) {
            details.push(`${detail.path}: ${message2}`);
            if (details.length === 8)
              break outer;
          }
      validation2("Configuration does not match input Schema. " + details.join("; "));
    }
    const p = this.Primitives, patch = nativeListObject(NativeJsonDomNode.parse(configuration2.getRawText(), void 0, {}, p.HashContext)).asObject();
    const order = patch.get("sort"), requested = p.ToOrdinalSet(mapNativeListSequence(this.Flatten(order instanceof NativeJsonDomArray ? order : new NativeJsonDomArray()), (value3) => this.Identity(value3)));
    const legacyDuplicates = existing === null ? p.NewOrdinalSet() : p.ToOrdinalSet(mapNativeListSequence(filterSequence(p.GroupByOrdinal(filterSequence(this.Flatten(nativeListObject(nativeListObject(p.SerializeToNode(existing, p.MenusType, "context")).get("sort")).asArray()), (value3) => this.IsResource(value3)), (value3) => this.Identity(value3)), (group4) => p.Count(group4.Values) > 1), (group4) => group4.Key));
    for (const identity2 of legacyDuplicates)
      if (p.StringSetContains(requested, identity2))
        argument33("The request targets a resource with multiple saved navigation entries.");
    const node3 = existing === null ? patch : this.MergeMenus(existing, patch, !preserveOrder), seen = p.NewOrdinalSet();
    for (const item3 of nativeListObject(node3.get("sort")).asArray())
      this.Normalize(nativeListObject(item3).asObject(), resources3, scope, seen, legacyDuplicates);
    this.MoveHiddenItemsToEnd(nativeListObject(node3.get("sort")).asArray());
    const output2 = p.SerializeObjectDefault(node3);
    if (!compileNativeJsonSchemaRaw(schema4).evaluateHierarchyText(output2.getRawText()).valid)
      validation2("Configuration does not match result Schema.");
    const definition2 = p.Deserialize(output2, p.MenusType, "context");
    return preserveOrder && existing !== null ? new NativeAppMenusDefinition({ ...nativeListObject(definition2), Sort: this.PreserveOrder(existing.Sort, definition2.Sort) }) : definition2;
  }
  PreserveOrder(baseline, updated) {
    const p = this.Primitives, key2 = (node3) => nativeListObject(node3).ListID ?? node3.ID;
    const byId = p.ToOrdinalDictionary(p.GroupByOrdinal(p.SelectIndexed(nativeListEnumerable(updated), (node3, index3) => ({ node: node3, index: index3 })), (entry) => key2(entry.node)), (group4) => group4.Key, (group4) => p.NewQueue(mapNativeListSequence(group4.Values, (entry) => entry.index)));
    const consumed = p.NewIntSet(), ordered2 = [];
    for (const original of nativeListObject(baseline)) {
      const matches7 = p.DictionaryTryGet(byId, key2(original));
      if (!matches7.found)
        continue;
      const taken = nativeListObject(matches7.value).TryDequeue();
      if (!taken.found)
        continue;
      const index3 = taken.value;
      p.IntSetAdd(consumed, index3);
      let current = nativeListObject(updated)[index3];
      if (nativeListObject(original).List !== null && nativeListObject(current).List !== null)
        current = new NativeAppMenuNode({ ...current, List: this.PreserveOrder(original.List, current.List) });
      ordered2.push(current);
    }
    for (const node3 of p.WhereIndexed(nativeListEnumerable(updated), (_node, index3) => !p.IntSetContains(consumed, index3)))
      ordered2.push(node3);
    return [...p.OrderByBoolean(ordered2, (node3) => nativeListObject(node3).IsHidden === true)];
  }
  MergeMenus(existing, patch, reorder) {
    const p = this.Primitives, result3 = nativeListObject(p.SerializeToNode(existing, p.MenusType, "context")).asObject(), order = nativeListObject(patch).get("sort");
    for (const [key2, value3] of patch)
      if (key2 !== "sort")
        result3.set(key2, value3?.deepClone() ?? null);
    if (order instanceof NativeJsonDomArray) {
      const baseline = nativeListObject(result3.get("sort")).asArray();
      const resources3 = p.ToOrdinalDictionary(p.GroupByOrdinal(filterSequence(this.Flatten(baseline), (item3) => this.IsResource(item3)), (item3) => this.Identity(item3)), (group4) => group4.Key, (group4) => p.First(group4.Values));
      const requested = p.ToOrdinalSet(mapNativeListSequence(filterSequence(this.Flatten(order), (item3) => this.IsResource(item3)), (item3) => this.Identity(item3)));
      result3.set("sort", this.MergeLevel(baseline, order, resources3, requested, reorder));
    }
    return result3;
  }
  *Flatten(entries2) {
    for (const value3 of nativeListEnumerable(entries2))
      if (value3 instanceof NativeJsonDomObject) {
        yield value3;
        const children3 = value3.get("list");
        if (children3 instanceof NativeJsonDomArray)
          yield* this.Flatten(children3);
      }
  }
  IsResource(item3) {
    return nativeListObject(item3).get("Type")?.getValueKind() === "Number";
  }
  MergeLevel(existing, changes, resources3, requestedResources, reorder) {
    const p = this.Primitives, requested = p.NewQueue(), seen = p.NewOrdinalSet();
    for (const change of nativeListEnumerable(changes)) {
      if (!(change instanceof NativeJsonDomObject))
        continue;
      const identity2 = this.Identity(change);
      if (identity2 !== null && !p.StringSetAdd(seen, identity2))
        argument33("Duplicate menu identity: " + identity2);
      let previous = p.SingleOrDefault(filterSequence(nativeListEnumerable(existing), (value3) => value3 instanceof NativeJsonDomObject), (value3) => identity2 !== null && this.Identity(value3) === identity2);
      if (previous === null && identity2 !== null && this.IsResource(change))
        previous = p.DictionaryTryGet(resources3, identity2).value;
      const merged = previous?.deepClone().asObject() ?? new NativeJsonDomObject(void 0, void 0, p.HashContext);
      if (previous !== null && !NativeJsonDomNode.deepEquals(previous.get("Type"), change.get("Type")))
        argument33("An existing menu must retain its Type.");
      for (const [key2, value3] of change)
        if (key2 !== "list")
          merged.set(key2, value3?.deepClone() ?? null);
      const changedChildren = change.get("list");
      if (changedChildren instanceof NativeJsonDomArray || previous?.get("list") instanceof NativeJsonDomArray) {
        const before = previous?.get("list"), after = change.get("list");
        merged.set("list", this.MergeLevel(before instanceof NativeJsonDomArray ? before : new NativeJsonDomArray(), after instanceof NativeJsonDomArray ? after : new NativeJsonDomArray(), resources3, requestedResources, reorder));
      }
      requested.Enqueue(merged);
    }
    const result3 = new NativeJsonDomArray(), anchors = p.ToOrdinalSet(filterSequence(mapNativeListSequence(filterSequence(nativeListEnumerable(existing), (value3) => value3 instanceof NativeJsonDomObject), (item3) => this.Identity(item3)), (value3) => value3 !== null && p.StringSetContains(seen, value3)));
    let remainingAnchors = p.StringSetCount(anchors);
    const appendRemaining = () => {
      while (true) {
        const entry = requested.TryDequeue();
        if (!entry.found)
          break;
        result3.add(entry.value);
      }
    };
    if (!reorder)
      appendRemaining();
    for (const item3 of nativeListEnumerable(existing)) {
      if (!(item3 instanceof NativeJsonDomObject))
        continue;
      const identity2 = this.Identity(item3);
      if (identity2 !== null && p.StringSetContains(anchors, identity2)) {
        if (reorder) {
          let next, key2;
          do {
            next = requested.Dequeue();
            result3.add(next);
            key2 = this.Identity(next);
          } while (key2 === null || !p.StringSetContains(anchors, key2));
          if (--remainingAnchors === 0)
            appendRemaining();
        }
        continue;
      }
      if (this.IsResource(item3) && p.StringSetContains(requestedResources, identity2))
        continue;
      const retained = item3.deepClone().asObject(), children3 = item3.get("list");
      if (children3 instanceof NativeJsonDomArray)
        retained.set("list", this.MergeLevel(children3, new NativeJsonDomArray(), resources3, requestedResources, reorder));
      result3.add(retained);
    }
    appendRemaining();
    return result3;
  }
  Identity(item3) {
    return nativeListObject(item3).get("ListID")?.getValue(nativeJsonDomTypes.string) ?? item3.get("ID")?.getValue(nativeJsonDomTypes.string) ?? null;
  }
  MoveHiddenItemsToEnd(items) {
    for (const value3 of nativeListEnumerable(items))
      if (value3 instanceof NativeJsonDomObject) {
        const children3 = value3.get("list");
        if (children3 instanceof NativeJsonDomArray)
          this.MoveHiddenItemsToEnd(children3);
      }
    const ordered2 = [...this.Primitives.OrderByBoolean(nativeListEnumerable(items), (item3) => item3?.get("IsHidden")?.getValue(nativeJsonDomTypes.boolean) === true)];
    items.clear();
    for (const item3 of ordered2)
      items.add(item3);
  }
  Normalize(node3, resources3, scope, seen, legacyDuplicates) {
    const p = this.Primitives, type3 = p.DeserializeNodeElementDefault(nativeListObject(node3).get("Type"));
    if (type3.valueKind === "Number") {
      const id11 = nativeListObject(node3.get("ListID")).getValue(nativeJsonDomTypes.string);
      const resource8 = (resources3 === null ? null : p.Query.SingleOrDefault(resources3, (value3) => nativeListObject(value3).ListID === id11)) ?? argument33("Menu resources are not ready or ListID is not authorized: " + (id11 ?? ""));
      if (resource8.Type !== p.GetElementInt32(type3))
        argument33("Resource Type does not match trusted context.");
      if (!p.StringSetContains(legacyDuplicates, id11) || isBuilderWhitespace(node3.get("Title")?.getValue(nativeJsonDomTypes.string) ?? ""))
        node3.set("Title", NativeJsonDomNode.convertFromValue(resource8.Title, nativeJsonDomTypes.string));
      if (node3.get("DisplayName") === null)
        node3.set("DisplayName", NativeJsonDomNode.convertFromValue(resource8.Title, nativeJsonDomTypes.string));
    } else if (type3.getString() === "process") {
      const path = nativeListObject(node3.get("ListID")).getValue(nativeJsonDomTypes.string);
      const fixed2 = path === "/p/todo" ? ["Process_Waiting_Task", "待办任务"] : path === "/p/claim" ? ["Process_Receive_Task", "待领取任务"] : path === "/p/completed" ? ["Process_Finish_Task", "已完成任务"] : path === "/p/requests" ? ["Process_My_Request", "我的申请"] : argument33("Unsupported process path.");
      node3.set("Path", NativeJsonDomNode.convertFromValue(path, nativeJsonDomTypes.string));
      node3.set("Key", NativeJsonDomNode.convertFromValue(fixed2[0], nativeJsonDomTypes.string));
      node3.set("Title", NativeJsonDomNode.convertFromValue(fixed2[1], nativeJsonDomTypes.string));
    } else {
      if (node3.get("ID") === null)
        node3.set("ID", NativeJsonDomNode.convertFromValue(p.NewGuidToString(), nativeJsonDomTypes.string));
      if (type3.getString() === "classes")
        for (const child2 of nativeListObject(node3.get("list")).asArray())
          this.Normalize(nativeListObject(child2).asObject(), resources3, scope, seen, legacyDuplicates);
    }
    const identity2 = node3.get("ListID")?.getValue(nativeJsonDomTypes.string) ?? nativeListObject(node3.get("ID")).getValue(nativeJsonDomTypes.string);
    if (!p.StringSetAdd(seen, identity2) && !(this.IsResource(node3) && p.StringSetContains(legacyDuplicates, identity2)))
      argument33("Duplicate menu identity: " + (identity2 ?? ""));
    if (type3.valueKind === "Number" || type3.getString() !== "link") {
      node3.set("AppID", NativeJsonDomNode.convertFromValue(nativeListObject(scope).AppId, nativeJsonDomTypes.int32));
      node3.set("ListSetID", NativeJsonDomNode.convertFromValue(scope.ListSetId, nativeJsonDomTypes.string));
    }
  }
};

// dist/core/native-external-resources.js
var NativeExternalResource = class _NativeExternalResource {
  Kind;
  Ref;
  Id;
  Name;
  Data = null;
  constructor(Kind, Ref, Id, Name) {
    this.Kind = Kind;
    this.Ref = Ref;
    this.Id = Id;
    this.Name = Name;
  }
  static Create(kind3, reference, id11, name, data2, type3, serialization) {
    const resource8 = new _NativeExternalResource(kind3, reference, id11, name);
    return Object.assign(resource8, { Data: serialization.SerializeToElement(data2, type3, resolveNativeJsonSerializerPolicy("context")) });
  }
  GetData(type3, serialization) {
    const data2 = this.Data;
    return data2 === null ? null : serialization.Deserialize(data2, type3, resolveNativeJsonSerializerPolicy("context"));
  }
};
var NativeExternalResources = class {
  Resources;
  constructor(Resources = []) {
    this.Resources = Resources;
  }
  get IsEmpty() {
    return nativeListObject(this.Resources).length === 0;
  }
  ToFrame(owner, frames2) {
    return frames2.Create(owner, this);
  }
};
var NativeExternalResourcesFrame = class _NativeExternalResourcesFrame {
  Bindings;
  static Kind = "external-resources";
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Create(owner, resources3) {
    return this.Bindings.Frames.Create(_NativeExternalResourcesFrame.Kind, owner, resources3, nativeExternalResourcesJsonType);
  }
  Read(frames2, owner) {
    const frame3 = this.Bindings.LastOrDefault(frames2, (value3) => nativeListObject(value3).Kind === _NativeExternalResourcesFrame.Kind && value3.ObjectKey === owner);
    return frame3 === null ? null : this.Bindings.Frames.GetData(frame3, nativeExternalResourcesJsonType);
  }
};
var context2 = "Akmii.AIBuilder.Engine.Context.";
var nativeExternalResourceJsonType = {
  kind: "object",
  name: context2 + "ExternalResource",
  constructorParameters: true,
  members: [
    { name: "Kind", type: { kind: "string" } },
    { name: "Ref", type: { kind: "string" } },
    { name: "Id", type: { kind: "string" } },
    { name: "Name", type: { kind: "string" } },
    { name: "Data", type: { kind: "json-element", nullable: true }, constructorParameter: false, ignore: "null" }
  ]
};
var nativeExternalResourcesJsonType = { kind: "object", name: context2 + "ExternalResources", members: [
  { name: "Resources", type: { kind: "array", element: nativeExternalResourceJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [] },
  { name: "IsEmpty", type: { kind: "boolean" }, readOnly: true, ignore: "always" }
] };

// dist/core/domains/workflow/native-workflow-node-formula-application.js
var argument34 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2 + " (Parameter 'path')", null, "path");
};
var text30 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
function value(node3, type3) {
  if (!(node3 instanceof NativeJsonDomValue))
    return null;
  const result3 = node3.tryGetValue(nativeJsonDomTypes[type3]);
  return result3.success ? result3.value : null;
}
var group2 = (match2, name) => match2.groups.find((item3) => item3.name === name);
var match = (path, pattern2, primitives) => new NativeRegexMatcher(pattern2, primitives.RegexServices, primitives.RegexTimeoutMilliseconds).match(path);
function arrayObject(values3, path, name, primitives) {
  const index3 = primitives.TryParseInvariantInt32Integer(group2(path, name).value);
  if (index3 === null || index3 >= values3.count)
    return null;
  const object35 = values3.getAt(index3);
  return object35 instanceof NativeJsonDomObject ? object35 : null;
}
function resolveNativeWorkflowNodeFormulaOwner(properties3, path, primitives) {
  const segments2 = path.split(".").map(trimBuilderWhitespace).filter((item3) => item3.length > 0);
  if (segments2.length === 0)
    argument34("Formula path cannot be empty.");
  let current = properties3;
  for (let index3 = 0; index3 < segments2.length; index3++) {
    const part3 = segments2[index3], parsed = match(part3, "^(?<name>[A-Za-z_][A-Za-z0-9_-]*)(?:\\[(?<index>[0-9]+)\\])?$", primitives);
    if (!parsed.success)
      argument34(`Formula path segment '${part3}' is invalid.`);
    const name = group2(parsed, "name").value, indexed = group2(parsed, "index");
    if (index3 === segments2.length - 1 && !indexed.success) {
      if (!(current instanceof NativeJsonDomObject))
        argument34(`Formula path owner for '${path}' is not an object.`);
      return [current, name];
    }
    const child2 = current instanceof NativeJsonDomObject ? current.get(name) : null;
    if (child2 === null)
      argument34(`Formula path '${path}' does not exist at '${name}'.`);
    if (indexed.success) {
      if (!(child2 instanceof NativeJsonDomArray))
        argument34(`Formula path '${path}' expects '${name}' to be an array.`);
      const array19 = child2, at6 = primitives.ParseInvariantInt32Integer(indexed.value);
      const indexedValue = at6 >= array19.count ? null : array19.getAt(at6);
      if (indexedValue === null)
        argument34(`Formula path '${path}' index ${primitives.FormatCurrentCultureInt64(BigInt(at6))} is out of range.`);
      current = indexedValue;
    } else
      current = child2;
  }
  return argument34(`Formula path '${path}' must end with an object property.`);
}
function resolveNativeWorkflowNodeFormulaExpectedType(nodeType, properties3, path, primitives) {
  const matches7 = (pattern2) => match(path, pattern2, primitives);
  const aiInput = matches7("^inputVariables\\[(?<index>[0-9]+)\\]\\.value\\.value$");
  if (nodeType === "AI" && aiInput.success && value(properties3.get("type"), "string") === "agent") {
    const inputs = properties3.get("inputVariables"), input2 = inputs instanceof NativeJsonDomArray ? arrayObject(inputs, aiInput, "index", primitives) : null;
    if (input2 !== null) {
      const typeNode = input2.get("type");
      if (typeNode instanceof NativeJsonDomValue) {
        const type3 = typeNode.tryGetValue(nativeJsonDomTypes.string), mapping2 = type3.success ? input2.get("value") : null;
        if (mapping2 instanceof NativeJsonDomObject) {
          const mode = value(mapping2.get("type"), "int32");
          if (mode === 2 && mapping2.get("value") instanceof NativeJsonDomArray)
            return ["file", "text", "richtext", "number", "boolean", "date"].includes(type3.value) ? type3.value : null;
        }
      }
    }
  }
  const invoke = matches7("^params\\[(?<index>[0-9]+)\\]\\.value\\.value$");
  if (nodeType === "InvokeCode" && invoke.success) {
    const parameters2 = properties3.get("params"), parameter = parameters2 instanceof NativeJsonDomArray ? arrayObject(parameters2, invoke, "index", primitives) : null, formula = parameter?.get("value");
    if (formula instanceof NativeJsonDomObject && value(formula.get("type"), "int32") === 2 && formula.get("value") instanceof NativeJsonDomArray) {
      const type3 = text30(parameter.get("type"));
      return ["text", "number", "boolean", "date", "file", "img", "richtext"].includes(type3 ?? "") ? type3 : null;
    }
  }
  if (nodeType === "StartWorkflowTask" && path === "itemids.value" && value(properties3.get("workflowtype"), "string") === "2" && value(properties3.get("itemtype"), "string") === "2") {
    const ids = properties3.get("itemids");
    if (ids instanceof NativeJsonDomObject && value(ids.get("type"), "int32") === 2 && ids.get("value") instanceof NativeJsonDomArray)
      return "inferred-from-requirement";
  }
  const formulaOwner = () => {
    try {
      return resolveNativeWorkflowNodeFormulaOwner(properties3, path, primitives)[0];
    } catch (error2) {
      if (!(error2 instanceof NativeChildRuntimeError) || error2.exceptionType !== "ArgumentException")
        throw error2;
      return null;
    }
  };
  if (nodeType === "AI" && matches7("^file\\[[0-9]+\\]\\.value$").success) {
    const owner = formulaOwner();
    return owner !== null && value(owner.get("type"), "int32") === 2 && owner.get("value") instanceof NativeJsonDomArray ? "file" : null;
  }
  if ((nodeType === "AI" || nodeType === "AzureOpenAI") && path === "image.value" && text30(properties3.get("type")) === "img") {
    const image = properties3.get("image");
    if (image instanceof NativeJsonDomObject && value(image.get("type"), "int32") === 2 && image.get("value") instanceof NativeJsonDomArray)
      return "img";
  }
  if ((nodeType === "AI" || nodeType === "AzureOpenAI") && (path === "user.value" || path === "assistant.value")) {
    const prompt = properties3.get(path.split(".", 2)[0]);
    if (prompt instanceof NativeJsonDomObject) {
      const type3 = prompt.get("type");
      if (type3 instanceof NativeJsonDomValue && prompt.get("value") instanceof NativeJsonDomArray && (nodeType === "AzureOpenAI" || path === "user.value" ? value(type3, "int32") === 2 : value(type3, "string") === "2"))
        return "text";
    }
  }
  if ((nodeType === "ConvertToPdf" || nodeType === "AddWatermark") && path === "outputFileName.value") {
    const file2 = properties3.get("outputFileName");
    if (file2 instanceof NativeJsonDomObject && value(file2.get("type"), "int32") === 2 && file2.get("value") instanceof NativeJsonDomArray)
      return "text";
  }
  if (nodeType === "GenerateDocument" && path === "generateFileName.value") {
    const file2 = properties3.get("generateFileName");
    if (file2 instanceof NativeJsonDomObject && value(file2.get("type"), "int32") === 2 && file2.get("value") instanceof NativeJsonDomArray)
      return "text";
  }
  if (nodeType === "AddWatermark" && matches7("^watermarks\\[[0-9]+\\]\\.content[12]\\.value$").success) {
    const owner = formulaOwner();
    return owner !== null && value(owner.get("type"), "int32") === 2 && owner.get("value") instanceof NativeJsonDomArray ? "text" : null;
  }
  const template = matches7("^templateFiles\\[(?<template>[0-9]+)\\]\\.fields\\[(?<field>[0-9]+)\\](?:\\.subFields\\[(?<subField>[0-9]+)\\])?\\.value\\.value$");
  if (nodeType === "GenerateDocument" && template.success) {
    const files2 = properties3.get("templateFiles"), file2 = files2 instanceof NativeJsonDomArray ? arrayObject(files2, template, "template", primitives) : null, fields2 = file2?.get("fields"), field3 = fields2 instanceof NativeJsonDomArray ? arrayObject(fields2, template, "field", primitives) : null;
    if (field3 !== null) {
      const nested2 = group2(template, "subField").success, subfields = nested2 ? field3.get("subFields") : null, target6 = nested2 ? subfields instanceof NativeJsonDomArray ? arrayObject(subfields, template, "subField", primitives) : null : field3, formula = target6?.get("value");
      if (!(formula instanceof NativeJsonDomObject) || value(formula.get("type"), "int32") !== 2 || !(formula.get("value") instanceof NativeJsonDomArray))
        return null;
      const type3 = text30(target6.get("type"));
      return type3 === "Text" || type3 === "RichText" ? "text" : type3 === "Picture" ? "img" : type3 === "CheckBox" ? "boolean" : type3 === "Table" && !nested2 ? "list" : null;
    }
  }
  if (nodeType === "QueryData" && matches7("^filters\\[[0-9]+\\]\\.right$").success || nodeType === "ContentList" && matches7("^wheres\\[[0-9]+\\]\\.right$").success || nodeType === "ContentList" && matches7("^listdatas\\[[0-9]+\\]\\.Data$").success)
    return "inferred-from-requirement";
  if (nodeType === "Loop" && path === "loopValue.value") {
    const loop = properties3.get("loopValue");
    if (loop instanceof NativeJsonDomObject && value(loop.get("type"), "int32") === 2 && loop.get("value") instanceof NativeJsonDomArray) {
      const type3 = text30(properties3.get("loopType"));
      return type3 === "number" ? "number" : type3 === "values" ? "array" : null;
    }
  }
  const conditionType = (condition, general) => {
    const type3 = text30(condition.get("group"));
    switch (type3) {
      case "string":
        return "text";
      case "number":
        return "number";
      case "boolean":
        return "boolean";
      case "datetime":
        return "datetime";
      case "general":
        if (general) {
          const op = text30(condition.get("op"));
          if (op === "isNull" || op === "isNotNull")
            return "inferred-from-requirement";
        }
    }
    return null;
  };
  const start = matches7("^(?<collection>terminate-conditions|revoke-conditions)\\[(?<index>[0-9]+)\\]\\.(?:left|right)\\.value$");
  if (nodeType === "StartNoneEvent" && start.success) {
    const values3 = properties3.get(group2(start, "collection").value);
    if (values3 instanceof NativeJsonDomArray) {
      const index3 = primitives.ParseInvariantInt32Integer(group2(start, "index").value);
      if (index3 < values3.count) {
        const condition = values3.getAt(index3);
        if (condition instanceof NativeJsonDomObject)
          return conditionType(condition, false);
      }
    }
  }
  const loopCondition = matches7("^(?<collection>continueCondition|breakCondition)\\[(?<index>[0-9]+)\\]\\.(?:left|right)\\.value$");
  if (nodeType === "Loop" && loopCondition.success) {
    const values3 = properties3.get(group2(loopCondition, "collection").value);
    if (values3 instanceof NativeJsonDomArray) {
      const index3 = primitives.ParseInvariantInt32Integer(group2(loopCondition, "index").value);
      if (index3 < values3.count) {
        const condition = values3.getAt(index3);
        if (condition instanceof NativeJsonDomObject)
          return conditionType(condition, false);
      }
    }
  }
  const delay = matches7("^condition\\.conditions\\[(?<index>[0-9]+)\\]\\.(?:left|right)\\.value$");
  if (nodeType === "Delay" && delay.success) {
    const container = properties3.get("condition"), values3 = container instanceof NativeJsonDomObject ? container.get("conditions") : null;
    if (values3 instanceof NativeJsonDomArray) {
      const index3 = primitives.ParseInvariantInt32Integer(group2(delay, "index").value);
      if (index3 < values3.count) {
        const condition = values3.getAt(index3);
        if (condition instanceof NativeJsonDomObject)
          return conditionType(condition, true);
      }
    }
  }
  const sequence3 = matches7("^conditioninfo\\[(?<index>[0-9]+)\\]\\.(?:left|right)\\.value$");
  if (nodeType === "SequenceFlow" && sequence3.success) {
    const values3 = properties3.get("conditioninfo");
    if (values3 instanceof NativeJsonDomArray) {
      const index3 = primitives.ParseInvariantInt32Integer(group2(sequence3, "index").value);
      if (index3 < values3.count) {
        const condition = values3.getAt(index3);
        if (condition instanceof NativeJsonDomObject)
          return conditionType(condition, true);
      }
    }
  }
  const variable5 = matches7("^variablesetting\\[(?<index>[0-9]+)\\]\\.value$");
  if (variable5.success) {
    const settings3 = properties3.get("variablesetting");
    if (settings3 instanceof NativeJsonDomArray) {
      const index3 = primitives.ParseInvariantInt32Integer(group2(variable5, "index").value);
      if (index3 < settings3.count) {
        const setting3 = settings3.getAt(index3), type3 = setting3 instanceof NativeJsonDomObject ? value(setting3.get("type"), "string") : null;
        if (typeof type3 === "string" && !isBuilderWhitespace(type3))
          return type3;
      }
    }
  }
  return null;
}
function isNativeWorkflowApprovalLogRowFormula(nodeType, properties3, path, primitives) {
  if (nodeType !== "GenerateDocument")
    return false;
  const parsed = match(path, "^templateFiles\\[(?<template>[0-9]+)\\]\\.fields\\[(?<field>[0-9]+)\\]\\.subFields\\[(?<subField>[0-9]+)\\]\\.value\\.value$", primitives);
  if (!parsed.success)
    return false;
  const files2 = properties3.get("templateFiles"), file2 = files2 instanceof NativeJsonDomArray ? arrayObject(files2, parsed, "template", primitives) : null, fields2 = file2?.get("fields"), field3 = fields2 instanceof NativeJsonDomArray ? arrayObject(fields2, parsed, "field", primitives) : null;
  if (field3 === null || text30(field3.get("type")) !== "Table")
    return false;
  const source3 = field3.get("value");
  return source3 instanceof NativeJsonDomObject && text30(source3.get("prefix")) === "__instance_" && text30(source3.get("value")) === "ApprovalLogs";
}
function nativeWorkflowFormulaConstantMatchesDirectValue(tokenNode, direct2, primitives) {
  if (!(tokenNode instanceof NativeJsonDomObject))
    return false;
  const type3 = text30(tokenNode.get("type"));
  if (type3 === null)
    return false;
  const value3 = tokenNode.get("value");
  if (value3 === null)
    return false;
  const string47 = value3.toString();
  switch (type3) {
    case "num": {
      const token2 = primitives.TryParseInvariantDecimalNumber(string47);
      if (token2 === null)
        return false;
      const other = primitives.TryParseInvariantDecimalNumber(direct2.toString());
      return other !== null && primitives.DecimalEquals(token2, other);
    }
    case "str":
      return direct2 instanceof NativeJsonDomValue && string47 === direct2.toString();
    case "bool": {
      const token2 = primitives.TryParseBoolean(string47);
      if (token2 === null)
        return false;
      const other = primitives.TryParseBoolean(direct2.toString());
      return other !== null && token2 === other;
    }
    default:
      return false;
  }
}
function extractNativeWorkflowSequenceFlowLeftOperand(properties3, path, expression, primitives) {
  const parsed = match(path, "^conditioninfo\\[(?<index>[0-9]+)\\]\\.left\\.value$", primitives);
  if (!parsed.success)
    return [expression, false];
  const index3 = primitives.ParseInvariantInt32Integer(group2(parsed, "index").value), conditions = properties3.get("conditioninfo");
  if (!(conditions instanceof NativeJsonDomArray) || index3 >= conditions.count)
    return [expression, false];
  const condition = conditions.getAt(index3);
  if (!(condition instanceof NativeJsonDomObject))
    return [expression, false];
  const op = condition.get("op");
  if (!(op instanceof NativeJsonDomValue))
    return [expression, false];
  const read7 = op.tryGetValue(nativeJsonDomTypes.string);
  if (!read7.success)
    return [expression, false];
  const operator2 = read7.value;
  const right = condition.get("right");
  if (!(right instanceof NativeJsonDomObject) || right.get("type")?.getValue(nativeJsonDomTypes.int32) !== 0)
    return [expression, false];
  const direct2 = right.get("value");
  if (direct2 === null)
    return [expression, false];
  const comparison = nativeListObject(operator2).includes(".") ? operator2.slice(operator2.indexOf(".") + 1) : operator2;
  for (let at6 = 1; at6 < expression.count - 1; at6++) {
    const token2 = expression.getAt(at6);
    if (!(token2 instanceof NativeJsonDomObject) || text30(token2.get("type")) !== "op" || text30(token2.get("op")) !== comparison || at6 !== expression.count - 2 || !nativeWorkflowFormulaConstantMatchesDirectValue(expression.getAt(at6 + 1), direct2, primitives))
      continue;
    const operand2 = new NativeJsonDomArray([], void 0, primitives.HashContext);
    for (let before = 0; before < at6; before++)
      operand2.add(expression.getAt(before)?.deepClone() ?? null);
    return [operand2, true];
  }
  return [expression, false];
}
export { resolveNativeDataReportMergeOutput, nativeAppMenuNodeJsonType, nativeExternalResourceJsonType, NativeWorkflowPermissionChanges, equivalentNativeWorkflowPermissionConfigurations, NativeDataListPermissionIdentity, NativeDataListPermissionsDefinition, nativeServicePortalUserDefinition, validateNativeServicePortalFormOrder, NativeServicePortalGroupsContract, NativeDesignPlanDirectory, NativeDesignPlanDirectoryNode, NativeDesignPlanNodeDetail, nativeDesignPlanDirectoryNodeJsonType, nativeDesignPlanDirectoryJsonType, nativeDesignPlanNodeDetailJsonType, NativeDesignPlanRenderer, NativeAppComponentKind, NativeAppResourceKind, nativeAppComponentKindJsonType, nativeAppResourceKindJsonType, NativeAppComponentDeleteRequest, NativeAppResourceDeleteRequest, nativeAppComponentDeleteRequestJsonType, nativeAppResourceDeleteRequestJsonType, NativeDesignPlanStoreRules, NativeAppMenusInputConfiguration, NativeAppSettingsInputSchema, prepareKnowledgeDefinition, NativeAppKnowledgeDefaults, NativeConnectionPlanSelection, createNativeConnectionPlanSelectionJsonType, NativeConnectionPlanInputSchema, NativeDesignPlanToolSchema, configureNativeFormReportDraftSchema, configureNativeDataReportDraftSchema, NativeDataReportPlanCompletionCore, NativeDataReportPlanFlowValidator, NativeFormReportPlanCompletionCore, NativeAppMenusDefinition, NativeAppMenuNode, NativeAppMenuResource, nativeAppMenusDefinitionJsonType, nativeAppMenuResourceJsonType, NativeAppMenusAssembly, NativeExternalResource, NativeExternalResources, NativeExternalResourcesFrame, nativeExternalResourcesJsonType, resolveNativeWorkflowNodeFormulaOwner, resolveNativeWorkflowNodeFormulaExpectedType, isNativeWorkflowApprovalLogRowFormula, nativeWorkflowFormulaConstantMatchesDirectValue, extractNativeWorkflowSequenceFlowLeftOperand };
