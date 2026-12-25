import "./chunk-MILB6EIB-part21.js";
import { NativeChildRuntimeError, isBuilderWhitespace, NativeJsonElement, contentDigest, nativePlanRefEquals, nativePlanRefJsonType, trimBuilderWhitespace, emptyNativeContextScope } from "./chunk-MILB6EIB-part0.js";
import { NativeJsonDomObject, nativeJsonDomTypes, NativeJsonDomArray, NativeJsonDomValue, NativeJsonDomNode } from "./chunk-MILB6EIB-part7.js";
import { nativeListObject, anyNativeListSequence, filterSequence, mapNativeListSequence, concatNativeListSequence, nativeListEnumerable, allNativeListSequence, singleNativeListSequence } from "./chunk-MILB6EIB-part11.js";
import { NativeServicePortalResourceConstants, NativeServicePortalDefinitionValidator, NativeDesignPlanAgentTypes, NativeAppExecutionPlan, nativeServicePortalUpdateChanges, NativeServicePortalListFormsResource, NativeServicePortalChanges, NativeDataListDesignPlanProgressCore, NativeServicePortalBasicConflictException, NativeServicePortalVerifiedResourceChange, NativeBusinessChatDomains, resolveNativeAppPlanRequirements } from "./chunk-MILB6EIB-part21.js";
import { NativeComponentPermissionRules, isNativeDesignPlanAppChild, NativeServicePortalListFormsSectionSchema, NativeServicePortalPermissionsSectionSchema, resolveNativeDesignPlanCopilotTargets, nativeDesignPlanSaveResultJsonType, nativeAppPublicationJsonType, nativeDesignRequirementJsonType, readNativeServicePortalResourceChanges, NativeAppSettingsPlanCatalog } from "./chunk-MILB6EIB-part19.js";
import { deserializeNativeJson, serializeNativeJson } from "./chunk-MILB6EIB-part6.js";
import { compileNativeJsonSchemaRaw } from "./chunk-MILB6EIB-part3.js";
import { NativeAppPublishResult, NativeAppPublishStatus, NativeAppPublishError, NativeAppPublishKind, NativeAppPublishRequest, nativeDesignObjectRefJsonType } from "./chunk-MILB6EIB-part18.js";
import { validateCompleteNativeAkAgentDefinition } from "./chunk-MILB6EIB-part13.js";
import { validatePermissionCopilotDeploymentOptions } from "./chunk-MILB6EIB-part14.js";
import { nativeDesignPlanJsonPolicy } from "./chunk-MILB6EIB-part16.js";


// dist/core/domains/app/native-service-portal-resources-contract.js
function argument29(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function* objects3(values3) {
  for (const value3 of values3)
    if (value3 instanceof NativeJsonDomObject)
      yield value3;
}
function* concat(first2, second) {
  yield* first2;
  yield* second;
}
var readString3 = (value3) => value3?.getValue(nativeJsonDomTypes.string);
var NativeServicePortalResourcesContract = class {
  HashContext;
  Primitives;
  constructor(HashContext, Primitives) {
    this.HashContext = HashContext;
    this.Primitives = Primitives;
  }
  Array() {
    return new NativeJsonDomArray(void 0, void 0, this.HashContext);
  }
  Object(members2 = []) {
    return new NativeJsonDomObject(members2, void 0, this.HashContext);
  }
  String(value3) {
    return NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
  }
  Integer(value3) {
    return NativeJsonDomValue.create(value3, nativeJsonDomTypes.int32);
  }
  Boolean(value3) {
    return NativeJsonDomValue.create(value3, nativeJsonDomTypes.boolean);
  }
  Apply(portal, supplied, context3, useContextDefaults) {
    if (useContextDefaults)
      supplied = this.BuildResourceSelection(supplied, context3);
    if (!(supplied instanceof NativeJsonDomObject))
      argument29("Portal.Resource must be an object.");
    const resources3 = nativeListObject(portal).get("Resources");
    if (!(resources3 instanceof NativeJsonDomArray))
      argument29("The existing portal Resources must be an array.");
    const find5 = (type3) => {
      const matching = [];
      for (const row of objects3(resources3))
        if (readString3(row.get("Category")) === NativeServicePortalResourceConstants.PortalSource.Category && readString3(row.get("Type")) === type3)
          matching.push(row);
      if (matching.length > 1)
        argument29(`The existing portal contains ambiguous '${type3}' resources.`);
      return matching[0] ?? null;
    };
    let selected = find5(NativeServicePortalResourceConstants.PortalSource.Type), menu = find5(NativeServicePortalResourceConstants.Menus.Type);
    const selectedValue = selected?.get("Content"), menuValue = menu?.get("Content");
    let sourceContent = selectedValue instanceof NativeJsonDomObject ? selectedValue : null, menuContent = menuValue instanceof NativeJsonDomObject ? menuValue : null;
    const merged = this.Object([
      ["lists", sourceContent?.get("lists")?.deepClone() ?? this.Array()],
      ["dashboards", sourceContent?.get("dashboards")?.deepClone() ?? this.Array()],
      ["menus", menuContent?.get("menus")?.deepClone() ?? this.Array()]
    ]);
    for (const [key2, value3] of supplied) {
      if (!["lists", "dashboards", "menus"].includes(key2) || !(value3 instanceof NativeJsonDomArray))
        argument29("Portal.Resource supports only lists, dashboards and menus arrays.");
      merged.set(key2, value3.deepClone());
    }
    for (const property7 of ["lists", "dashboards"])
      if (supplied.containsKey(property7)) {
        const baseline = (function* () {
          for (const key2 of ["lists", "dashboards"]) {
            const values3 = sourceContent?.get(key2);
            if (values3 instanceof NativeJsonDomArray)
              yield* objects3(values3);
          }
        })();
        this.PreserveMetadata(objects3(nativeListObject(merged.get(property7)).asArray()), baseline);
        const original = sourceContent?.get(property7), ids = /* @__PURE__ */ new Set();
        if (original instanceof NativeJsonDomArray)
          for (const item3 of objects3(original))
            ids.add(nativeListObject(item3.get("id")).getValue(nativeJsonDomTypes.string));
        merged.set(property7, this.NormalizeItems(merged.get(property7), "Portal.Resource." + property7, ids));
      }
    if (supplied.containsKey("menus")) {
      const original = menuContent?.get("menus"), before = original instanceof NativeJsonDomArray ? original : this.Array();
      this.PreserveMetadata(this.AllMenuItems(nativeListObject(merged.get("menus")).asArray()), this.AllMenuItems(before));
      const second = menuContent?.get("menus"), ids = /* @__PURE__ */ new Set();
      for (const item3 of this.AllMenuItems(second instanceof NativeJsonDomArray ? second : this.Array()))
        ids.add(nativeListObject(item3.get("id")).getValue(nativeJsonDomTypes.string));
      merged.set("menus", this.NormalizeMenus(merged.get("menus"), ids));
    }
    for (const property7 of ["lists", "dashboards"]) {
      if (!supplied.containsKey(property7))
        continue;
      if (selected === null) {
        selected = this.Object([
          ["Category", this.String(NativeServicePortalResourceConstants.PortalSource.Category)],
          ["Type", this.String(NativeServicePortalResourceConstants.PortalSource.Type)],
          ["Title", this.String("portal source")],
          ["Content", this.Object([["lists", this.Array()], ["dashboards", this.Array()]])],
          ["Version", this.Integer(1)]
        ]);
        resources3.add(selected);
      }
      const content = selected.get("Content");
      if (!(content instanceof NativeJsonDomObject))
        argument29("The existing portal resource Content must be an object.");
      sourceContent = content;
      sourceContent.set(property7, nativeListObject(merged.get(property7)).deepClone());
    }
    if (supplied.containsKey("menus")) {
      if (menu === null) {
        menu = this.Object([["Category", this.String(NativeServicePortalResourceConstants.PortalSource.Category)], ["Type", this.String(NativeServicePortalResourceConstants.Menus.Type)], ["Title", this.String("portal menus")], ["Content", this.Object()], ["Version", this.Integer(1)]]);
        resources3.add(menu);
      }
      const content = menu.get("Content");
      if (!(content instanceof NativeJsonDomObject))
        argument29("The existing portal menus Content must be an object.");
      menuContent = content;
      menuContent.set("menus", nativeListObject(merged.get("menus")).deepClone());
    }
  }
  *AllMenuItems(items) {
    for (const item3 of objects3(items)) {
      yield item3;
      const children3 = item3.get("childs");
      if (children3 instanceof NativeJsonDomArray)
        yield* this.AllMenuItems(children3);
    }
  }
  PreserveMetadata(items, baseline) {
    const existing = this.Primitives.ToDictionaryOrdinal(baseline, (item3) => nativeListObject(item3.get("id")).getValue(nativeJsonDomTypes.string));
    for (const item3 of items) {
      const id11 = item3.get("id");
      if (!(id11 instanceof NativeJsonDomValue))
        continue;
      const key2 = id11.tryGetValue(nativeJsonDomTypes.string);
      if (!key2.success)
        continue;
      const found = existing.TryGetValue(key2.value);
      if (!found.found)
        continue;
      const original = nativeListObject(found.value);
      if (item3.containsKey("type") && !NativeJsonDomNode.deepEquals(item3.get("type"), original.get("type")))
        argument29("An existing menu or resource type cannot be changed. Remove it and add a new item instead.");
      for (const [property7, value3] of original)
        if (!item3.containsKey(property7) && property7 !== "childs")
          item3.set(property7, value3?.deepClone() ?? null);
    }
  }
  BuildResourceSelection(supplied, context3) {
    if (supplied !== null && !(supplied instanceof NativeJsonDomObject))
      argument29("Portal.Resource must be an object.");
    const selection = supplied?.asObject() ?? this.Object();
    if (anyNativeListSequence(selection, (pair) => !["lists", "dashboards", "menus"].includes(pair[0])))
      argument29("Portal.Resource supports only lists, dashboards and menus arrays.");
    let lists;
    if (!selection.containsKey("lists")) {
      const found = this.Primitives.TryGetContext(context3, "lists");
      lists = found.Success ? this.NormalizeContextResources(found.Value, "ListID", [1, 16], "lists") : this.NormalizeItems(selection.get("lists"), "Portal.Resource.lists");
    } else
      lists = this.NormalizeItems(selection.get("lists"), "Portal.Resource.lists");
    let dashboards;
    if (!selection.containsKey("dashboards")) {
      const found = this.TryGetContextDashboards(context3);
      dashboards = found.Success ? this.NormalizeContextResources(found.Value, "LayoutID", [103], "dashboard") : this.NormalizeItems(selection.get("dashboards"), "Portal.Resource.dashboards");
    } else
      dashboards = this.NormalizeItems(selection.get("dashboards"), "Portal.Resource.dashboards");
    if (anyNativeListSequence(objects3(lists), (item3) => ![1, 16].includes(nativeListObject(item3.get("type")).getValue(nativeJsonDomTypes.int32))) || anyNativeListSequence(objects3(dashboards), (item3) => nativeListObject(item3.get("type")).getValue(nativeJsonDomTypes.int32) !== 103))
      argument29("Portal list resources require type 1 or 16; dashboard resources require type 103.");
    const available = /* @__PURE__ */ new Map();
    for (const item3 of objects3(concat(lists, dashboards))) {
      const id11 = nativeListObject(item3.get("id")).getValue(nativeJsonDomTypes.string), type3 = nativeListObject(item3.get("type")).getValue(nativeJsonDomTypes.int32);
      const values3 = available.get(id11);
      if (values3?.has(type3))
        argument29(`Resource '${id11 ?? ""}' with type ${type3} appears more than once in Portal.Resource.lists and Portal.Resource.dashboards.`);
      if (values3 === void 0)
        available.set(id11, /* @__PURE__ */ new Set([type3]));
      else
        values3.add(type3);
    }
    let menus;
    if (selection.get("menus") === null) {
      menus = this.Array();
      for (const item3 of concat(lists, dashboards))
        menus.add(item3?.deepClone() ?? null);
    } else {
      menus = this.NormalizeMenus(selection.get("menus"));
      NativeServicePortalDefinitionValidator.ValidateMenus(this.Primitives.SerializeDefaultNodeToElement(menus), this.Primitives);
    }
    for (const menu of this.ResourceMenuItems(menus)) {
      const id11 = readString3(menu.get("id"));
      if (id11 == null)
        argument29("Resource menu items require a source id.");
      const type3 = nativeListObject(menu.get("type")).getValue(nativeJsonDomTypes.int32);
      if (!available.get(id11)?.has(type3))
        argument29(`Menu item '${id11}' must refer to a configured list or dashboard resource.`);
    }
    return this.Object([["lists", lists], ["dashboards", dashboards], ["menus", menus]]);
  }
  NormalizeMenus(value3, existingIds = null) {
    if (!(value3 instanceof NativeJsonDomArray))
      argument29("Portal.Resource.menus must be an array.");
    const result3 = value3.deepClone().asArray();
    const normalize6 = (items) => {
      for (const menu of items) {
        if (!(menu instanceof NativeJsonDomObject))
          argument29("Each menu item must be an object.");
        const type3 = menu.get("type"), read7 = type3 instanceof NativeJsonDomValue ? type3.tryGetValue(nativeJsonDomTypes.string) : null;
        const structural = read7?.success === true && (read7.value === "link" || read7.value === "classes");
        if (structural) {
          if (!menu.containsKey("id"))
            menu.set("id", this.String(this.Primitives.CreateSampleId()));
          if (read7.value === "classes") {
            const children3 = menu.get("childs");
            if (!(children3 instanceof NativeJsonDomArray))
              argument29("Menu group childs must be an array.");
            normalize6(children3);
          }
        } else if (existingIds?.has(readString3(menu.get("id")) ?? "") !== true)
          menu.tryAdd("isHidden", this.Boolean(false));
      }
    };
    normalize6(result3);
    return result3;
  }
  *ResourceMenuItems(menus) {
    for (const menu of objects3(menus)) {
      const type3 = menu.get("type");
      if (type3 instanceof NativeJsonDomValue && type3.tryGetValue(nativeJsonDomTypes.int32).success)
        yield menu;
      else {
        const children3 = menu.get("childs");
        if (children3 instanceof NativeJsonDomArray)
          yield* this.ResourceMenuItems(children3);
      }
    }
  }
  TryGetContextDashboards(context3) {
    const first2 = this.Primitives.TryGetContext(context3, "dashboard");
    return first2.Success ? first2 : this.Primitives.TryGetContext(context3, "dashboards");
  }
  NormalizeContextResources(resources3, idProperty, allowedTypes, contextName) {
    if (resources3.valueKind !== "Array")
      argument29(`Run Context.${contextName} must be an array.`);
    const result3 = this.Array();
    for (const resource8 of resources3.enumerateArray()) {
      if (resource8.valueKind !== "Object")
        argument29(`Each Run Context.${contextName} item must be an object.`);
      const typeElement = resource8.tryGetProperty("Type");
      if (typeElement === void 0)
        argument29(`Each Run Context.${contextName} item must have an integer Type.`);
      const type3 = this.Primitives.TryGetInt32(typeElement);
      if (!type3.Success)
        argument29(`Each Run Context.${contextName} item must have an integer Type.`);
      if (!allowedTypes.includes(type3.Value))
        continue;
      const id11 = this.ReadContextIdentifier(resource8, idProperty) ?? this.ReadContextIdentifier(resource8, "id");
      if (id11 === null || isBuilderWhitespace(id11))
        argument29(`Eligible Run Context.${contextName} items must have a ${idProperty}.`);
      const title = resource8.tryGetProperty("Title") ?? new NativeJsonElement();
      if (title.valueKind !== "Undefined" && title.valueKind !== "Null" && title.valueKind !== "String")
        argument29(`Eligible Run Context.${contextName} items must have a string or null Title.`);
      result3.add(this.Object([["id", this.String(id11)], ["type", this.Integer(type3.Value)], ["title", this.String(title.valueKind === "String" ? title.getString() : null)], ["isHidden", this.Boolean(false)]]));
    }
    return result3;
  }
  ReadContextIdentifier(resource8, property7) {
    const value3 = resource8.tryGetProperty(property7);
    if (value3 === void 0)
      return null;
    return value3.valueKind === "String" ? value3.getString() : value3.valueKind === "Number" ? value3.getRawText() : null;
  }
  NormalizeItems(value3, path, existingIds = null) {
    if (value3 === null)
      return this.Array();
    if (!(value3 instanceof NativeJsonDomArray))
      argument29(`${path} must be an array.`);
    const result3 = this.Array();
    for (let index3 = 0; index3 < value3.count; index3++) {
      const resource8 = value3.getAt(index3);
      if (!(resource8 instanceof NativeJsonDomObject))
        argument29(`Each item in ${path} must be an object.`);
      const clone2 = resource8.deepClone().asObject(), idValue = clone2.get("id");
      if (!(idValue instanceof NativeJsonDomValue))
        argument29(`${path}[${index3}].id must be a non-empty string.`);
      const read7 = idValue.tryGetValue(nativeJsonDomTypes.string), id11 = read7.value;
      if (!read7.success || id11 === null || isBuilderWhitespace(id11))
        argument29(`${path}[${index3}].id must be a non-empty string.`);
      if (existingIds?.has(id11) === true) {
        result3.add(clone2);
        continue;
      }
      const type3 = clone2.get("type");
      if (!(type3 instanceof NativeJsonDomValue) || !type3.tryGetValue(nativeJsonDomTypes.int32).success)
        argument29(`${path}[${index3}].type must be an integer.`);
      const title = clone2.get("title");
      if (title !== null && (!(title instanceof NativeJsonDomValue) || !title.tryGetValue(nativeJsonDomTypes.string).success))
        argument29(`${path}[${index3}].title must be a string or null.`);
      const hidden = clone2.get("isHidden");
      if (hidden !== null && (!(hidden instanceof NativeJsonDomValue) || !hidden.tryGetValue(nativeJsonDomTypes.boolean).success))
        argument29(`${path}[${index3}].isHidden must be a boolean.`);
      if (existingIds?.has(id11) !== true)
        clone2.tryAdd("isHidden", this.Boolean(false));
      result3.add(clone2);
    }
    return result3;
  }
};

// dist/core/domains/design-plan/native-business-resource-execution.js
var NativeResourcePublicationOutcome = class {
  Status;
  Publications;
  SkippedWorkflowIds;
  DeploymentStatus;
  constructor(Status, Publications, SkippedWorkflowIds = null, DeploymentStatus = null) {
    this.Status = Status;
    this.Publications = Publications;
    this.SkippedWorkflowIds = SkippedWorkflowIds;
    this.DeploymentStatus = DeploymentStatus;
  }
};
function createNativeResourcePublicationOutcomeJsonType(publicationType) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.DesignPlans.ResourcePublicationOutcome", constructorParameters: true, members: [
    { name: "Status", jsonName: "status", type: { kind: "string" } },
    { name: "Publications", jsonName: "publications", type: { kind: "array", element: publicationType } },
    { name: "SkippedWorkflowIds", jsonName: "skippedWorkflowIds", type: { kind: "array", element: { kind: "string" } }, ignore: "null", constructorParameter: false },
    { name: "DeploymentStatus", jsonName: "deploymentStatus", type: { kind: "string" }, ignore: "null", constructorParameter: false }
  ] };
}
function nativeBusinessResourceOperationId(tenantId, reference, operation, numbers) {
  return contentDigest(`${numbers.FormatCurrentCultureInt64(tenantId)}:${nativeListObject(reference).RevisionId ?? ""}:${reference.NodeId ?? ""}:${operation ?? ""}`);
}
var NativeBusinessResourceExecutionCore = class {
  Validator;
  Dictionary;
  Numbers;
  constructor(Validator, Dictionary, Numbers) {
    this.Validator = Validator;
    this.Dictionary = Dictionary;
    this.Numbers = Numbers;
  }
  OperationId(tenantId, tree, reference, operation) {
    const node3 = this.Validator.Resolve(tree, reference);
    return this.Dictionary.GetValueOrDefault(nativeListObject(nativeListObject(nativeListObject(tree).Revision).Execution).Operations, nativeListObject(node3).NodeId)?.OperationId ?? nativeBusinessResourceOperationId(tenantId, reference, operation, this.Numbers);
  }
};
function equivalentNativeBusinessResourceDefinitions(left, right, hashContext) {
  return NativeJsonDomNode.deepEquals(NativeJsonDomNode.parse(left.getRawText(), void 0, {}, hashContext), NativeJsonDomNode.parse(right.getRawText(), void 0, {}, hashContext));
}
var NativeSharedResourceExecutionCore = class {
  static ResourceType(node3, kind3) {
    switch (kind3) {
      case "datalist":
        return nativeListObject(node3).PlannerAgentType === NativeDesignPlanAgentTypes.DocumentLibrary ? "document-library" : "data-list";
      case "formreport":
        return "form-report";
      case "datareport":
        return "data-report";
      case "workflow":
      case "dashboard":
      case "akagent":
      case "knowledge":
      case "custom-service":
      case "connection":
      case "service-portal":
        return kind3;
      default:
        return null;
    }
  }
};
var NativeCopilotDeploymentExecutionCore = class {
  static ExistingSourceVerification = "ExistingPublishedCopilot";
  static IsDeploymentOnly(tree, node3) {
    return nativeListObject(node3).Kind === "akagent-plan" && NativeAppExecutionPlan.Target(tree, node3)?.Kind === "akagent" && (nativeListObject(node3.Contract).AkAgentType === 1 || nativeListObject(nativeListObject(tree).Revision).EntryAgentType === "CopilotChatAgent") && (node3.Contract.CopilotDeployment !== null || node3.Contract.CopilotDeployments !== null) && node3.Contract.AkAgentUpdate?.UpdatedPaths?.length === 0 && node3.Contract.AkAgentUpdate.RemovedComponentIds?.length === 0 && node3.Contract.AkAgentUpdate.EditedComponentIds?.length === 0 && node3.Contract.AkAgentUpdate.AddedComponents?.length === 0 && node3.Contract.AkAgentModel === null && node3.Contract.AkAgentModelAllowTemperature === null && node3.Contract.AccessAppResourceSources === null && node3.Contract.CallApiConnections === null && node3.Contract.ComponentPermissions === null;
  }
};

// dist/core/domains/list/native-workflow-execution.js
function nativeDesignPlanNestedWorkflowResultEquals(left, right) {
  return left === right || left !== null && right !== null && nativePlanRefEquals(left.PlanRef, right.PlanRef) && left.RunId === right.RunId && left.WorkflowId === right.WorkflowId && left.DefinitionHash === right.DefinitionHash;
}
var NativeDataListWorkflowExecutionCore = class {
  Integrity;
  Primitives;
  constructor(Integrity, Primitives) {
    this.Integrity = Integrity;
    this.Primitives = Primitives;
  }
  Validate(tree, parent, definition2) {
    for (const value3 of filterSequence(nativeListObject(tree).Nodes, (node3) => nativeListObject(node3).ParentNodeId === nativeListObject(parent).NodeId && node3.Kind === "workflow-plan")) {
      const child2 = nativeListObject(value3), workflow4 = definition2 === null ? null : this.Primitives.SingleOrDefault(definition2.Workflows, (item3) => nativeListObject(item3).Key === child2.Key);
      const reference = { RevisionId: child2.RevisionId, NodeId: child2.NodeId, ContentHash: child2.ContentHash };
      let applied;
      if (workflow4 === null || isBuilderWhitespace(workflow4.Id ?? "") || !(applied = this.Primitives.TryGetNestedWorkflowResult(nativeListObject(nativeListObject(tree.Revision).Execution).NestedWorkflowResults, child2.NodeId)).Found || !nativePlanRefEquals(nativeListObject(applied.Value).PlanRef, reference) || nativeListObject(applied.Value).WorkflowId !== workflow4.Id || nativeListObject(applied.Value).DefinitionHash !== this.Hash(workflow4))
        throw new NativeChildRuntimeError("InvalidDataException", `Complete approved List Workflow '${child2.Key ?? ""}' through delegate_to_list_workflow_agent before validating or saving this Data List. Existing baseline content does not prove execution.`);
    }
  }
  Hash(definition2) {
    return this.Integrity.Hash(this.Primitives.SerializeDesignPlanWorkflowToElement(definition2));
  }
};

// dist/core/domains/design-plan/native-resource-permission-changes.js
var argument30 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var NativeResourcePermissionChanges = class _NativeResourcePermissionChanges {
  Rules;
  BreakInherit;
  IsRestricted;
  DirectGrants;
  Export;
  constructor(Rules, data2 = {}) {
    this.Rules = Rules;
    this.BreakInherit = data2.BreakInherit === void 0 ? null : data2.BreakInherit;
    this.IsRestricted = data2.IsRestricted === void 0 ? null : data2.IsRestricted;
    this.DirectGrants = data2.DirectGrants === void 0 ? null : data2.DirectGrants;
    this.Export = data2.Export === void 0 ? null : data2.Export;
  }
  static FromData(data2, rules3) {
    return new _NativeResourcePermissionChanges(rules3, nativeListObject(data2));
  }
  get ReportBreakInherit() {
    return this.BreakInherit ?? (this.DirectGrants !== null && this.DirectGrants.length > 0 ? true : null);
  }
  get GroupRefs() {
    const refs2 = mapNativeListSequence(filterSequence(this.Principals(), (principal3) => principal3?.Ref != null), (principal3) => nativeListObject(principal3).Ref);
    const primitives = this.Rules.Primitives;
    return (function* () {
      const seen = primitives.NewOrdinalStringSet();
      for (const reference of refs2)
        if (primitives.Add(seen, reference))
          yield reference;
    })();
  }
  static Component(kind3) {
    switch (kind3) {
      case "dashboard-plan":
        return "Dashboard";
      case "datareport-plan":
        return "DataReport";
      case "formreport-plan":
        return "FormReport";
      default:
        return argument30("Component permissions belong to Dashboard, Data Report or Form Report plans.");
    }
  }
  Principals() {
    return concatNativeListSequence(mapNativeListSequence(filterSequence(this.DirectGrants ?? [], (grant2) => grant2 !== null), (grant2) => nativeListObject(grant2).Principal), this.Export?.Members ?? []);
  }
  Validate(kind3, scope) {
    const component3 = _NativeResourcePermissionChanges.Component(kind3), dashboard2 = component3 === "Dashboard";
    if (dashboard2 ? this.BreakInherit !== null || this.Export !== null || this.IsRestricted === null && this.DirectGrants === null : this.IsRestricted !== null || this.BreakInherit === null && this.DirectGrants === null && this.Export === null)
      argument30("Supply only permission changes supported by this component.");
    if ((dashboard2 ? this.IsRestricted === true : this.BreakInherit === true) && this.DirectGrants === null)
      argument30("Provide complete DirectGrants when enabling independent or restricted access.");
    if (this.DirectGrants !== null && anyNativeListSequence(this.DirectGrants, (grant2) => grant2 === null || grant2.Principal === null) || this.Export !== null && this.Export.Members === null || this.Export !== null && anyNativeListSequence(this.Export.Members, (principal3) => principal3 === null))
      argument30("Complete valid permission memberships are required.");
    const checkRefs = (members2, active) => {
      const refs2 = this.Rules.Primitives.NewOrdinalStringSet();
      for (const value3 of filterSequence(members2, (principal3) => nativeListObject(principal3).Ref !== null)) {
        const principal3 = nativeListObject(value3);
        if (!active || principal3.Kind !== "Group" || principal3.ID !== null || principal3.GroupScope !== null && principal3.GroupScope !== "Application" || principal3.GroupApplication !== null && (principal3.GroupApplication.AppID !== nativeListObject(scope).AppId || principal3.GroupApplication.ListSetID !== scope.ListSetId) || principal3.Ref === null || isBuilderWhitespace(principal3.Ref) || principal3.Ref.length > 128 || this.Rules.Primitives.TryParseInt64InvariantNone(principal3.Ref).Success || !this.Rules.Primitives.Add(refs2, principal3.Ref))
          argument30("Ref must identify a unique planned application group, without an ID.");
      }
    };
    checkRefs(mapNativeListSequence(this.DirectGrants ?? [], (grant2) => nativeListObject(grant2).Principal), dashboard2 ? this.IsRestricted !== false : this.BreakInherit !== false);
    checkRefs(this.Export?.Members ?? [], this.Export?.Mode === "Selected");
    if (this.DirectGrants !== null && this.DirectGrants.length > NativeComponentPermissionRules.MaxPrincipals || this.Export !== null && nativeListObject(this.Export.Members).length > NativeComponentPermissionRules.MaxPrincipals || this.DirectGrants !== null && anyNativeListSequence(this.DirectGrants, (grant2) => nativeListObject(nativeListObject(grant2).Principal).Ref !== null && (dashboard2 ? nativeListObject(grant2).Role !== "Read" : nativeListObject(grant2).Role !== "Read" && nativeListObject(grant2).Role !== "Manage")))
      argument30("Invalid permission roles or membership size.");
    const physical = this.Rules.Primitives.WithRecord(this, () => ({
      DirectGrants: this.DirectGrants === null ? null : Array.from(filterSequence(this.DirectGrants, (grant2) => nativeListObject(nativeListObject(grant2).Principal).Ref === null)),
      Export: this.Export === null ? null : this.Rules.Primitives.WithRecord(this.Export, () => ({
        Members: Array.from(filterSequence(nativeListObject(this.Export).Members, (principal3) => nativeListObject(principal3).Ref === null))
      }))
    }));
    const initial = dashboard2 ? { Type: "LayoutRoles", IsRestricted: true, DirectGrants: [] } : { Type: "ReportRoles", BreakInherit: false, DirectGrants: [], Export: { Mode: "Disabled", Members: [] } };
    this.Rules.ValidateConfiguration({ Component: component3, AppID: nativeListObject(scope).AppId, ListSetID: scope.ListSetId, ID: "1", ParentListID: null }, physical.Merge(initial));
  }
  ValidateGroupDependencies(tree, node3) {
    if (!anyNativeListSequence(this.GroupRefs, () => true))
      return;
    if (!isNativeDesignPlanAppChild(tree, node3))
      argument30("Permission group references require an application user-groups dependency.");
    let count5 = 0;
    for (const dependency2 of nativeListEnumerable(nativeListObject(tree).Nodes)) {
      if (anyNativeListSequence(nativeListObject(node3).ExecutionDependsOn, (id11) => id11 === nativeListObject(dependency2).NodeId) && nativeListObject(dependency2).ParentNodeId === node3.ParentNodeId && nativeListObject(dependency2).Kind === "app-user-groups-plan")
        count5++;
    }
    if (count5 !== 1)
      argument30("Permission group references require an application user-groups dependency.");
  }
  BindGroups(bindings, scope) {
    const bind = (principal3) => {
      const reference = nativeListObject(principal3).Ref;
      return reference === null ? principal3 : this.Rules.Primitives.WithRecord(nativeListObject(principal3), () => ({
        Ref: null,
        ID: nativeListObject(bindings).Get(reference),
        GroupScope: "Application",
        GroupApplication: { AppID: nativeListObject(scope).AppId, ListSetID: scope.ListSetId }
      }));
    };
    return this.Rules.Primitives.WithRecord(this, () => ({
      DirectGrants: this.DirectGrants === null ? null : Array.from(mapNativeListSequence(this.DirectGrants, (grant2) => this.Rules.Primitives.WithRecord(nativeListObject(grant2), () => ({ Principal: bind(nativeListObject(grant2).Principal) })))),
      Export: this.Export === null ? null : this.Rules.Primitives.WithRecord(this.Export, () => ({ Members: Array.from(mapNativeListSequence(nativeListObject(this.Export).Members, bind)) }))
    }));
  }
  Merge(current) {
    const primitives = this.Rules.Primitives;
    if (primitives.IsConfiguration(current, "LayoutRolePermissionConfiguration"))
      return primitives.WithRecord(current, () => ({
        IsRestricted: this.IsRestricted ?? current.IsRestricted,
        DirectGrants: this.IsRestricted === false ? [] : this.DirectGrants ?? current.DirectGrants
      }));
    if (primitives.IsConfiguration(current, "ReportRolePermissionConfiguration"))
      return primitives.WithRecord(current, () => ({
        BreakInherit: this.ReportBreakInherit ?? current.BreakInherit,
        DirectGrants: this.BreakInherit === false ? [] : this.DirectGrants ?? current.DirectGrants,
        Export: this.Export ?? current.Export
      }));
    return argument30("Unsupported component permission configuration.");
  }
  MatchesPrepared(actual) {
    const primitives = this.Rules.Primitives;
    const members2 = (requested, prepared) => {
      const physical = primitives.ToOrdinalStringSet(mapNativeListSequence(filterSequence(requested, (principal3) => nativeListObject(principal3).Ref === null), (principal3) => this.Rules.PrincipalKey(principal3)));
      const remaining = Array.from(filterSequence(prepared, (principal3) => !physical.has(this.Rules.PrincipalKey(principal3))));
      let logical = 0;
      const subset = primitives.IsSubsetOf(physical, mapNativeListSequence(prepared, (principal3) => this.Rules.PrincipalKey(principal3)));
      if (!subset)
        return false;
      for (const principal3 of nativeListEnumerable(requested))
        if (nativeListObject(principal3).Ref !== null)
          logical++;
      return remaining.length === logical && allNativeListSequence(remaining, (principal3) => nativeListObject(principal3).Kind === "Group" && nativeListObject(principal3).GroupScope === "Application");
    };
    const grants = (prepared) => this.DirectGrants === null || allNativeListSequence(primitives.GetPermissionRoles(), (role2) => members2(mapNativeListSequence(filterSequence(this.DirectGrants, (grant2) => nativeListObject(grant2).Role === role2), (grant2) => nativeListObject(grant2).Principal), mapNativeListSequence(filterSequence(prepared, (grant2) => nativeListObject(grant2).Role === role2), (grant2) => nativeListObject(grant2).Principal)));
    if (primitives.IsConfiguration(actual, "LayoutRolePermissionConfiguration"))
      return (this.IsRestricted === null || actual.IsRestricted === this.IsRestricted) && (this.IsRestricted === false ? nativeListObject(actual.DirectGrants).length === 0 : grants(actual.DirectGrants));
    if (primitives.IsConfiguration(actual, "ReportRolePermissionConfiguration"))
      return (this.ReportBreakInherit === null || actual.BreakInherit === this.ReportBreakInherit) && (this.BreakInherit === false ? nativeListObject(actual.DirectGrants).length === 0 : grants(actual.DirectGrants)) && (this.Export === null || nativeListObject(actual.Export).Mode === this.Export.Mode && members2(this.Export.Members, nativeListObject(actual.Export).Members));
    return false;
  }
};

// dist/core/domains/design-plan/native-execution-frame.js
var NativeDesignPlanExecutionFrame = class {
  PlanRef;
  TreeHash;
  static Kind = "approved-design-plan";
  constructor(PlanRef, TreeHash) {
    this.PlanRef = PlanRef;
    this.TreeHash = TreeHash;
  }
};
var nativeDesignPlanExecutionFrameJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.DesignPlans.DesignPlanExecutionFrame", constructorParameters: true, members: [
  { name: "PlanRef", type: nativePlanRefJsonType },
  { name: "TreeHash", type: { kind: "string" } }
] };
function readNativeDesignPlanExecutionFrame(json6) {
  const value3 = deserializeNativeJson(json6, nativeDesignPlanExecutionFrameJsonType, "context");
  return value3 === null ? null : new NativeDesignPlanExecutionFrame(value3.PlanRef, value3.TreeHash);
}
function writeNativeDesignPlanExecutionFrame(value3) {
  return serializeNativeJson(value3, nativeDesignPlanExecutionFrameJsonType, "context");
}

// dist/core/domains/app/native-configuration-support.js
var NativeAppConfigurationSupport = class {
  static Merge(target6, patch) {
    for (const [key2, value3] of nativeListObject(patch)) {
      if (value3 instanceof NativeJsonDomObject) {
        const existing = nativeListObject(target6).get(key2);
        if (existing instanceof NativeJsonDomObject) {
          this.Merge(existing, value3);
          continue;
        }
      }
      const cloned = value3?.deepClone() ?? null;
      nativeListObject(target6).set(key2, cloned);
    }
  }
  static AllowPartial(schema4, menu = false) {
    if (schema4 instanceof NativeJsonDomObject) {
      const required12 = schema4.get("required");
      if (required12 instanceof NativeJsonDomArray)
        for (let index3 = required12.count - 1; index3 >= 0; index3--) {
          if (!menu)
            required12.removeAt(index3);
          else {
            const name = nativeListObject(required12.getAt(index3)).getValue(nativeJsonDomTypes.string);
            if (name !== "Type" && name !== "ListID")
              required12.removeAt(index3);
          }
        }
      for (const [, value3] of schema4)
        this.AllowPartial(value3, menu);
    } else if (schema4 instanceof NativeJsonDomArray)
      for (const value3 of schema4)
        this.AllowPartial(value3, menu);
  }
};

// dist/core/domains/app/native-service-portal-settings-contract.js
var invalid37 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var referencePath = (node3) => {
  if (!(node3 instanceof NativeJsonDomValue))
    return { Success: false, Value: null };
  const result3 = node3.tryGetValue(nativeJsonDomTypes.string);
  return { Success: result3.success, Value: result3.value };
};
var NativeServicePortalSettingsContract = class _NativeServicePortalSettingsContract {
  Bindings;
  static SettingsPath = "schemas/app/service-portal/settings.schema.json";
  static AppearancePath = "schemas/app/appearance/schema.json";
  static AppearanceReference = "../appearance/schema.json#/$defs/";
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Bindings.HashContext);
  }
  Array() {
    return new NativeJsonDomArray(void 0, void 0, this.Bindings.HashContext);
  }
  Build(snapshot, referenceRoot = "#") {
    const read7 = (path) => {
      const content = this.Bindings.Query.SingleOrDefault(nativeListObject(snapshot).Resources, (resource8) => nativeListObject(resource8).RelativePath === path)?.Content ?? invalid37("Required Service Portal settings schema is unavailable: " + path);
      return nativeListObject(NativeJsonDomNode.parse(content, void 0, {}, this.Bindings.HashContext)).asObject();
    };
    const settings3 = read7(_NativeServicePortalSettingsContract.SettingsPath);
    if (referenceRoot !== "#")
      settings3.remove("$schema");
    const sourceDefinitions = nativeListObject(read7(_NativeServicePortalSettingsContract.AppearancePath).get("$defs")).asObject();
    const definitions = this.Object();
    settings3.set("$defs", definitions);
    const resolve3 = (node3) => {
      if (node3 instanceof NativeJsonDomObject) {
        const reference = referencePath(node3.get("$ref"));
        if (reference.Success && (nativeListObject(reference.Value).startsWith(_NativeServicePortalSettingsContract.AppearanceReference) || nativeListObject(reference.Value).startsWith("#/$defs/"))) {
          const path = nativeListObject(reference.Value), key2 = path.slice(path.startsWith(_NativeServicePortalSettingsContract.AppearanceReference) ? _NativeServicePortalSettingsContract.AppearanceReference.length : "#/$defs/".length);
          node3.set("$ref", NativeJsonDomValue.create((referenceRoot ?? "") + "/$defs/" + key2, nativeJsonDomTypes.string));
          if (!definitions.containsKey(key2)) {
            const definition2 = sourceDefinitions.get(key2)?.deepClone() ?? invalid37("Unknown shared appearance definition: " + key2);
            definitions.set(key2, definition2);
            resolve3(definition2);
          }
        }
        for (const [, value3] of Array.from(node3))
          resolve3(value3);
      } else if (node3 instanceof NativeJsonDomArray)
        for (const value3 of node3)
          resolve3(value3);
    };
    resolve3(settings3);
    return settings3;
  }
  SkipUnchangedArrayValues(schema4, input2, baseline, root2) {
    const reference = referencePath(nativeListObject(schema4).get("$ref"));
    if (reference.Success && nativeListObject(reference.Value).startsWith("#/$defs/")) {
      const definition2 = nativeListObject(nativeListObject(nativeListObject(root2).get("$defs")).get(nativeListObject(reference.Value).slice("#/$defs/".length))).asObject();
      schema4.remove("$ref");
      for (const [key2, value3] of definition2)
        schema4.set(key2, value3?.deepClone() ?? null);
    }
    for (const keyword of ["anyOf", "oneOf", "allOf"]) {
      const alternatives = schema4.get(keyword);
      if (alternatives instanceof NativeJsonDomArray) {
        for (const alternative of alternatives)
          if (alternative instanceof NativeJsonDomObject)
            this.SkipUnchangedArrayValues(alternative, input2, baseline, root2);
      }
    }
    if (input2 instanceof NativeJsonDomObject) {
      const properties3 = schema4.get("properties");
      if (properties3 instanceof NativeJsonDomObject)
        for (const [key2, value3] of Array.from(input2)) {
          const child2 = properties3.get(key2);
          if (child2 instanceof NativeJsonDomObject)
            this.SkipUnchangedArrayValues(child2, value3, baseline instanceof NativeJsonDomObject ? baseline.get(key2) : null, root2);
        }
    }
    if (!(input2 instanceof NativeJsonDomArray) || !(baseline instanceof NativeJsonDomArray))
      return;
    if (schema4.get("type")?.toString() !== "array")
      return;
    const original = schema4.get("prefixItems");
    let prefix4 = original instanceof NativeJsonDomArray ? original : this.Array();
    schema4.set("prefixItems", prefix4.parent === null ? prefix4 : prefix4.deepClone());
    prefix4 = nativeListObject(schema4.get("prefixItems")).asArray();
    for (let index3 = 0; index3 < input2.count; index3++) {
      while (prefix4.count <= index3)
        prefix4.add(schema4.get("items")?.deepClone() ?? NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
      if (index3 >= baseline.count)
        continue;
      if (NativeJsonDomNode.deepEquals(input2.getAt(index3), baseline.getAt(index3)))
        prefix4.setAt(index3, NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
      else {
        const updated = input2.getAt(index3), previous = baseline.getAt(index3);
        if (updated instanceof NativeJsonDomObject && previous instanceof NativeJsonDomObject) {
          input2.setAt(index3, nativeServicePortalUpdateChanges(updated, previous));
          const child2 = prefix4.getAt(index3);
          if (child2 instanceof NativeJsonDomObject)
            this.SkipUnchangedArrayValues(child2, input2.getAt(index3), previous, root2);
        }
      }
    }
  }
  Validate(snapshot, patch, existing) {
    const input2 = nativeServicePortalUpdateChanges(patch, existing);
    if (input2.count === 0)
      return;
    const menu = input2.get("navigator-menu");
    if (menu instanceof NativeJsonDomObject && !menu.containsKey("position")) {
      const baseline = existing?.get("navigator-menu");
      if (baseline instanceof NativeJsonDomObject) {
        const position = baseline.get("position");
        if (position !== null && position.toString() === "onheader")
          menu.set("position", position.deepClone());
      }
    }
    const changedMenu = input2.get("navigator-menu");
    if (changedMenu instanceof NativeJsonDomObject && changedMenu.get("position")?.toString() === "onheader") {
      const oldMenu = existing?.get("navigator-menu");
      if (oldMenu instanceof NativeJsonDomObject && oldMenu.get("position")?.toString() !== "onheader") {
        const oldBorder = oldMenu.get("border");
        if (oldBorder instanceof NativeJsonDomObject) {
          const border2 = oldBorder.deepClone().asObject(), patchBorder = changedMenu.get("border");
          if (patchBorder instanceof NativeJsonDomObject)
            NativeAppConfigurationSupport.Merge(border2, patchBorder);
          changedMenu.set("border", border2);
        }
      }
    }
    const schema4 = this.Build(snapshot);
    this.SkipUnchangedArrayValues(schema4, input2, existing, schema4);
    const validator3 = compileNativeJsonSchemaRaw(schema4.toJsonString());
    const validation5 = validator3.evaluateListText(this.Bindings.Serialization.SerializeDefaultNodeToElement(input2).getRawText());
    if (validation5.valid)
      return;
    const seen = /* @__PURE__ */ new Set(), errors = [];
    outer: for (const diagnostic2 of validation5.diagnostics)
      for (const message2 of Object.values(diagnostic2.errors)) {
        const text58 = diagnostic2.path + ": " + message2;
        if (seen.has(text58))
          continue;
        seen.add(text58);
        errors.push(text58);
        if (errors.length === 8)
          break outer;
      }
    throw new NativeChildRuntimeError("ArgumentException", "Portal.Settings does not match its schema. " + errors.join("; "));
  }
};

// dist/core/domains/app/native-service-portal-list-access-contract.js
var NativeServicePortalListFormsPatch = class {
  ListId;
  Forms;
  constructor(ListId, Forms) {
    this.ListId = ListId;
    this.Forms = Forms;
  }
};
var NativeServicePortalFormPatch = class {
  Type;
  Id;
  OpenType;
  constructor(Type, Id, OpenType) {
    this.Type = Type;
    this.Id = Id;
    this.OpenType = OpenType;
  }
};
var NativeServicePortalOpenOptions = class {
  Open;
  Size;
  constructor(Open, Size) {
    this.Open = Open;
    this.Size = Size;
  }
};
var NativeServicePortalPermissionViews = class {
  Views;
  constructor(Views) {
    this.Views = Views;
  }
};
var NativeServicePortalPermissionPatch = class {
  ID;
  Perm;
  Ext;
  Delete;
  ItemID;
  PermObjID;
  constructor(ID, Perm, Ext, Delete = false, ItemID = null, PermObjID = null) {
    this.ID = ID;
    this.Perm = Perm;
    this.Ext = Ext;
    this.Delete = Delete;
    this.ItemID = ItemID;
    this.PermObjID = PermObjID;
  }
  get Key() {
    return this.ID ?? listGroupKey(this.ItemID, this.PermObjID);
  }
};
var string37 = { kind: "string" };
var int5 = { kind: "int32", nullable: true };
var record44 = (name, members2) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.App.ServicePortal.ServicePortalListAccessContract+" + name,
  constructorParameters: true,
  members: members2
});
var nativeServicePortalOpenOptionsJsonType = record44("OpenOptions", [{ name: "Open", jsonName: "open", type: string37 }, { name: "Size", jsonName: "size", type: int5 }]);
var nativeServicePortalFormPatchJsonType = record44("FormPatch", [
  { name: "Type", jsonName: "type", type: string37 },
  { name: "Id", jsonName: "id", type: string37 },
  { name: "OpenType", jsonName: "opentype", type: nativeServicePortalOpenOptionsJsonType }
]);
var nativeServicePortalListFormsPatchJsonType = record44("ListFormsPatch", [
  { name: "ListId", jsonName: "listId", type: string37 },
  { name: "Forms", jsonName: "forms", type: { kind: "array", element: nativeServicePortalFormPatchJsonType } }
]);
var nativeServicePortalPermissionViewsJsonType = record44("PermissionViews", [{ name: "Views", jsonName: "views", type: { kind: "array", element: string37 } }]);
var nativeServicePortalPermissionPatchJsonType = { ...record44("PermissionPatch", [
  { name: "ID", type: string37 },
  { name: "Perm", type: int5 },
  { name: "Ext", type: nativeServicePortalPermissionViewsJsonType },
  { name: "Delete", jsonName: "delete", type: { kind: "boolean" }, defaultValue: false },
  { name: "ItemID", type: string37 },
  { name: "PermObjID", type: string37 },
  { name: "Key", type: string37, constructorParameter: false }
]), disallow: true };
function invalid38(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function* objects4(values3) {
  for (const value3 of values3)
    if (value3 instanceof NativeJsonDomObject)
      yield value3;
}
var str6 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
var number = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.int32);
var listGroupKey = (itemId, groupId) => "list-group:" + (itemId ?? "") + ":" + (groupId ?? "");
function* unionKeys(next, before) {
  const seen = /* @__PURE__ */ new Set();
  for (const [key2] of next) {
    if (!seen.has(key2)) {
      seen.add(key2);
      yield key2;
    }
  }
  if (before !== null) {
    for (const [key2] of before)
      if (!seen.has(key2)) {
        seen.add(key2);
        yield key2;
      }
  }
}
var ordinal8 = (a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1;
var NativeServicePortalListAccessContract = class {
  HashContext;
  ObjectSupport;
  Primitives;
  constructor(HashContext, ObjectSupport, Primitives) {
    this.HashContext = HashContext;
    this.ObjectSupport = ObjectSupport;
    this.Primitives = Primitives;
  }
  object() {
    return new NativeJsonDomObject(void 0, void 0, this.HashContext);
  }
  array() {
    return new NativeJsonDomArray(void 0, void 0, this.HashContext);
  }
  IsForms(resource8) {
    return nativeListObject(resource8).Type === NativeServicePortalListFormsResource.Type && NativeServicePortalListFormsResource.IsCategory(resource8.Category, this.Primitives);
  }
  ApplyForms(portal, input2, appId) {
    const resources3 = nativeListObject(nativeListObject(portal).get("Resources")).asArray(), seen = /* @__PURE__ */ new Set();
    for (const value3 of nativeListEnumerable(this.Primitives.DeserializeInput(input2, this.Primitives.Types.ListFormsPatches))) {
      const patch = nativeListObject(value3);
      if (seen.has(patch.ListId))
        invalid38("Duplicate list form target.");
      seen.add(patch.ListId);
      const parsed = this.Primitives.TryParseInt64InvariantNone(patch.ListId);
      if (!parsed.Success || parsed.Value <= 0n)
        invalid38("List form targets require a positive Int64 list ID.");
      const category3 = NativeServicePortalListFormsResource.GetCategory(appId, parsed.Value, this.Primitives);
      let resource8 = this.Primitives.SingleOrDefault(objects4(resources3), (item3) => (item3.get("Category")?.toString() ?? null) === category3 && (item3.get("Type")?.toString() ?? null) === NativeServicePortalListFormsResource.Type);
      if (resource8 === null) {
        resource8 = this.object();
        resource8.set("Category", str6(category3));
        resource8.set("Type", str6(NativeServicePortalListFormsResource.Type));
        resource8.set("Title", str6(""));
        const content = this.object();
        content.set("forms", this.array());
        resource8.set("Content", content);
        resource8.set("Version", number(1));
        resources3.add(resource8);
      }
      const forms = nativeListObject(nativeListObject(resource8.get("Content")).get("forms")).asArray(), actions2 = /* @__PURE__ */ new Set();
      for (const value4 of nativeListEnumerable(patch.Forms)) {
        const form4 = nativeListObject(value4);
        if (actions2.has(form4.Type))
          invalid38("Duplicate list form action.");
        actions2.add(form4.Type);
        let entry = this.Primitives.SingleOrDefault(objects4(forms), (item3) => (item3.get("type")?.toString() ?? null) === form4.Type);
        if (entry === null) {
          entry = this.object();
          entry.set("type", str6(form4.Type));
          entry.set("id", str6("default"));
          const open = this.object();
          open.set("open", str6("current"));
          open.set("size", number(-1));
          entry.set("opentype", open);
          forms.add(entry);
        }
        if (form4.Id !== null)
          entry.set("id", str6(form4.Id));
        const legacy = entry.get("opentype");
        if (legacy instanceof NativeJsonDomValue) {
          const open = this.object();
          open.set("open", str6(legacy.getValue(nativeJsonDomTypes.string)));
          open.set("size", number(-1));
          entry.set("opentype", open);
        }
        if (form4.OpenType !== null) {
          const target6 = nativeListObject(entry.get("opentype")).asObject();
          if (form4.OpenType.Open !== null)
            target6.set("open", str6(form4.OpenType.Open));
          if (form4.OpenType.Size !== null)
            target6.set("size", number(form4.OpenType.Size));
        }
      }
    }
  }
  ApplyPermissions(portal, input2, nextId) {
    const permissions2 = nativeListObject(nativeListObject(portal).get("Perms")).asArray(), seen = /* @__PURE__ */ new Set();
    for (const value3 of nativeListEnumerable(this.Primitives.DeserializeInput(input2, this.Primitives.Types.PermissionPatches))) {
      const patch = nativeListObject(value3);
      let row;
      if (patch.ID !== null)
        row = this.Primitives.SingleOrDefault(objects4(permissions2), (item3) => (item3.get("ID")?.toString() ?? null) === patch.ID) ?? invalid38("Query the existing Portal permission before updating it; the requested ID is unavailable.");
      else {
        const matches7 = Array.from(filterSequence(objects4(permissions2), (item3) => (item3.get("ItemType")?.getValue(nativeJsonDomTypes.int32) ?? null) === 1 && (item3.get("PermType")?.getValue(nativeJsonDomTypes.int32) ?? null) === 3 && (item3.get("ItemID")?.toString() ?? null) === patch.ItemID && (item3.get("PermObjID")?.toString() ?? null) === patch.PermObjID));
        if (matches7.length > 1)
          invalid38("The list/group permission target is ambiguous.");
        row = this.Primitives.SingleOrDefault(matches7);
        if (row === null) {
          if (patch.ItemID === null || patch.PermObjID === null || patch.Perm === null || patch.Perm <= 0 || patch.Delete)
            invalid38("First grants require ItemID, PermObjID, positive Perm, without an ID.");
          row = this.object();
          row.set("ItemType", number(1));
          row.set("ItemID", str6(patch.ItemID));
          row.set("PermType", number(3));
          row.set("PermObjID", str6(patch.PermObjID));
          row.set("Perm", number(0));
          permissions2.add(row);
        }
      }
      const identity2 = this.ReadPermission(row), key2 = this.PermissionKey(identity2);
      if (seen.has(key2))
        invalid38("Duplicate permission target.");
      seen.add(key2);
      if (patch.Delete) {
        if (patch.Perm !== null || patch.Ext !== null)
          invalid38("Permission deletion cannot include field changes.");
        permissions2.remove(row);
        continue;
      }
      const perm = patch.Perm ?? identity2.Perm, extension3 = patch.Ext !== null ? this.PermissionViewsValue(row.get("Ext"), patch.Ext) : row.get("Ext");
      if (perm === identity2.Perm && NativeJsonDomNode.deepEquals(extension3, row.get("Ext")))
        continue;
      if (identity2.ID === 0n)
        row.set("ID", str6(this.Primitives.FormatInt64Invariant(nextId())));
      row.set("Perm", number(perm));
      if (patch.Ext !== null)
        row.set("Ext", extension3);
    }
  }
  PermissionViewsValue(extension3, views2) {
    const value3 = this.PermissionExtension(extension3);
    value3.set("views", this.Primitives.SerializeDefaultViewsToNode(nativeListObject(views2).Views));
    return extension3 instanceof NativeJsonDomValue ? nativeListObject(str6(value3.toJsonString())) : value3;
  }
  PermissionChanges(next, before, input2) {
    const baseline = this.Primitives.ToDictionary(before, (row) => this.PermissionKey(nativeListObject(row))), retained = new Set(Array.from(nativeListEnumerable(next), (row) => this.PermissionKey(nativeListObject(row))));
    const changed3 = Array.from(filterSequence(next, (row) => {
      const original = baseline.TryGetValue(this.PermissionKey(nativeListObject(row)));
      return !original.found || !this.ObjectSupport.Equal(row, original.value, this.Primitives.Types.Permission);
    }));
    const deleted = Array.from(filterSequence(before, (row) => !retained.has(this.PermissionKey(nativeListObject(row)))), (row) => this.Primitives.FormatInt64Invariant(nativeListObject(row).ID));
    if (changed3.length === 0 && deleted.length === 0)
      return new NativeServicePortalChanges([], []);
    if (input2 === null || input2.valueKind !== "Array")
      invalid38("The original permission operation is unavailable; replan before writing.");
    const patches = this.Primitives.ToDictionary(this.Primitives.DeserializeInput(input2, this.Primitives.Types.PermissionPatches), (patch) => nativeListObject(patch).Key);
    for (const id11 of deleted) {
      const patch = patches.TryGetValue(id11);
      if (!patch.found || !nativeListObject(patch.value).Delete)
        invalid38("Permission record deletion has no retained delete request.");
    }
    const writes = changed3.map((value3) => {
      const row = nativeListObject(value3), target6 = this.PermissionKey(row), original = baseline.TryGetValue(target6).value, id11 = this.Primitives.FormatInt64Invariant(row.ID);
      let lookup2 = patches.TryGetValue(id11);
      if (!lookup2.found)
        lookup2 = patches.TryGetValue(target6);
      const patch = lookup2.value;
      if (!lookup2.found || nativeListObject(patch).Delete || row.ID <= 0n || original !== null && original.ID > 0n && row.ID !== original.ID || original === null && (nativeListObject(patch).ID !== null || row.Perm <= 0) || (nativeListObject(patch).Perm ?? original?.Perm ?? 0) !== row.Perm)
        invalid38("The projected permission state differs from its retained operation; no permission write was performed.");
      const extension3 = nativeListObject(patch).Ext !== null ? this.Primitives.SerializeDefaultNodeToElement(this.PermissionViewsValue(original?.Ext !== null && original?.Ext !== void 0 ? NativeJsonDomNode.parse(original.Ext.getRawText(), void 0, {}, this.HashContext) : null, nativeListObject(patch).Ext)) : original?.Ext ?? null;
      if (!this.ObjectSupport.Equal(extension3, row.Ext, this.Primitives.Types.NullableElement))
        invalid38("The projected view permissions differ from their retained operation.");
      return row;
    });
    return new NativeServicePortalChanges(writes, deleted);
  }
  NormalizePermission(row) {
    return this.ObjectSupport.Clone(row, this.Primitives.Types.Permission);
  }
  PermissionRows(rows5) {
    if (rows5 === null)
      invalid38("The Portal permissions query returned no data.");
    const permissions2 = Array.from(rows5, (row) => this.NormalizePermission(row));
    this.ValidatePermissionKeys(permissions2);
    const ids = permissions2.map((row) => ({ Row: row, ID: this.Primitives.FormatInt64Invariant(nativeListObject(row).ID) }));
    const items = ids.map((item3) => ({ ...item3, ItemID: item3.Row.ItemID }));
    const groups = items.map((item3) => ({ ...item3, PermObjID: item3.Row.PermObjID }));
    groups.sort((a, b) => ordinal8(a.ID, b.ID) || ordinal8(a.ItemID, b.ItemID) || ordinal8(a.PermObjID, b.PermObjID));
    return groups.map((item3) => item3.Row);
  }
  ValidateForms(resource8, before) {
    const content = nativeListObject(nativeListObject(resource8).get("Content")).asObject(), oldContent = before?.get("Content"), previous = oldContent instanceof NativeJsonDomObject ? oldContent : null;
    for (const key2 of unionKeys(content, previous))
      if (key2 !== "forms")
        this.Unchanged(content.get(key2), previous?.get(key2) ?? null, "List form content metadata");
    const forms = nativeListObject(content.get("forms")).asArray(), oldForms = previous?.get("forms");
    const old = this.Primitives.ToDictionary(objects4(oldForms instanceof NativeJsonDomArray ? oldForms : this.array()), (entry) => nativeListObject(entry.get("type")).toString());
    const seen = /* @__PURE__ */ new Set();
    for (const entry of objects4(forms)) {
      const action2 = nativeListObject(entry.get("type")).toString();
      if (seen.has(action2))
        invalid38("Duplicate list form action.");
      seen.add(action2);
      const original = old.TryGetValue(action2).value;
      if (NativeJsonDomNode.deepEquals(entry, original))
        continue;
      if (action2 !== "add" && action2 !== "edit" && action2 !== "view")
        invalid38("Unknown list form action.");
      for (const key2 of unionKeys(entry, original))
        if (key2 !== "id" && key2 !== "opentype" && key2 !== "type")
          this.Unchanged(entry.get(key2), original?.get(key2) ?? null, "List form metadata");
      const check = this.object(), targets = this.array(), target6 = this.object(), checks = this.array(), form4 = this.object();
      form4.set("type", str6(action2));
      form4.set("id", entry.get("id")?.deepClone() ?? null);
      form4.set("opentype", entry.get("opentype")?.deepClone() ?? null);
      checks.add(form4);
      target6.set("listId", str6("1"));
      target6.set("forms", checks);
      targets.add(target6);
      check.set("listForms", targets);
      const open = entry.get("opentype");
      if (!(open instanceof NativeJsonDomObject) || !open.containsKey("open") || !open.containsKey("size") || !compileNativeJsonSchemaRaw(new NativeServicePortalListFormsSectionSchema(this.HashContext).GetSchema(false)).evaluateHierarchyText(this.Primitives.SerializeDefaultNodeToElement(check).getRawText()).valid)
        invalid38("Invalid list form ID or opening options.");
    }
    if (forms.count !== seen.size || Array.from(old.Keys).some((key2) => !seen.has(nativeListObject(key2))))
      invalid38("List form actions cannot be removed.");
  }
  ValidatePermissions(next, before) {
    const previousRows = Array.from(objects4(nativeListObject(before)), (row) => ({ Node: row, Permission: this.ReadPermission(row) }));
    this.ValidatePermissionKeys(previousRows.map((row) => row.Permission));
    const old = this.Primitives.ToDictionary(previousRows, (row) => this.PermissionKey(row.Permission)), oldIds = new Set(previousRows.filter((row) => row.Permission.ID > 0n).map((row) => row.Permission.ID));
    const rows5 = Array.from(objects4(nativeListObject(next)), (row) => ({ Node: row, Permission: this.ReadPermission(row) }));
    if (rows5.length !== next.count)
      invalid38("Permission rows must be objects.");
    this.ValidatePermissionKeys(rows5.map((row) => row.Permission));
    for (const { Node: row, Permission: identity2 } of rows5) {
      const prior = old.TryGetValue(this.PermissionKey(identity2)).value, original = prior?.Node ?? null;
      if (NativeJsonDomNode.deepEquals(row, original))
        continue;
      this.ValidateWritablePermission(identity2);
      if ((original === null || nativeListObject(prior).Permission.ID === 0n) && oldIds.has(identity2.ID))
        invalid38("A new Portal permission ID conflicts with an existing record.");
      if (original === null) {
        if (identity2.Perm <= 0 || nativeListObject(identity2.AdditionalProperties).size !== 0)
          invalid38("Invalid first permission grant.");
        continue;
      }
      for (const key2 of unionKeys(row, original))
        if (key2 !== "Ext" && key2 !== "Perm") {
          if (key2 === "ID" && nativeListObject(prior).Permission.ID === 0n)
            continue;
          this.Unchanged(row.get(key2), original.get(key2), "Permission identity and metadata");
        }
      if (!NativeJsonDomNode.deepEquals(row.get("Ext"), original.get("Ext"))) {
        const ext = this.PermissionExtension(row.get("Ext")), previous = this.PermissionExtension(original.get("Ext"));
        for (const key2 of unionKeys(ext, previous))
          if (key2 !== "views")
            this.Unchanged(ext.get(key2), previous.get(key2), "Permission Ext metadata");
        const patch = this.object(), entries2 = this.array(), entry = this.object(), extension3 = this.object();
        entry.set("ID", str6(this.Primitives.FormatInt64Invariant(identity2.ID)));
        extension3.set("views", ext.get("views")?.deepClone() ?? null);
        entry.set("Ext", extension3);
        entries2.add(entry);
        patch.set("permissions", entries2);
        if (!compileNativeJsonSchemaRaw(new NativeServicePortalPermissionsSectionSchema(this.HashContext).GetSchema(false)).evaluateHierarchyText(this.Primitives.SerializeDefaultNodeToElement(patch).getRawText()).valid)
          invalid38("Ext.views must contain unique list view IDs; default is unsupported.");
      }
    }
  }
  PermissionExtension(value3) {
    if (value3 === null)
      return this.object();
    if (value3 instanceof NativeJsonDomObject)
      return value3.deepClone().asObject();
    if (value3 instanceof NativeJsonDomValue) {
      const read7 = value3.tryGetValue(nativeJsonDomTypes.string);
      if (read7.success) {
        const text58 = read7.value;
        if (text58 === null || text58.length === 0)
          return this.object();
        const parsed = NativeJsonDomNode.parse(text58, void 0, {}, this.HashContext);
        return parsed instanceof NativeJsonDomObject ? parsed : invalid38("Permission Ext must contain a JSON object.");
      }
    }
    return invalid38("Permission Ext must be an object or JSON object string.");
  }
  Unchanged(next, before, name) {
    if (!NativeJsonDomNode.deepEquals(next, before))
      invalid38(name + " cannot change.");
  }
  PermissionKey(row) {
    return nativeListObject(row).ItemType === 1 && row.PermType === 3 ? listGroupKey(row.ItemID, row.PermObjID) : this.Primitives.FormatInt64Invariant(row.ID);
  }
  ValidatePermissionKeys(rows5) {
    const ids = /* @__PURE__ */ new Set(), targets = /* @__PURE__ */ new Set();
    for (const value3 of nativeListEnumerable(rows5)) {
      const row = nativeListObject(value3);
      if (row.ID < 0n || row.ID > 0n && ids.has(row.ID))
        invalid38("Portal permission query contains invalid or duplicate native IDs.");
      if (row.ID > 0n)
        ids.add(row.ID);
      const key2 = this.PermissionKey(row);
      if (targets.has(key2))
        invalid38("Portal permission query contains a duplicate list/group target.");
      targets.add(key2);
    }
  }
  ValidateWritablePermission(row) {
    if (nativeListObject(row).ID <= 0n || row.ItemType !== 1 || row.PermType !== 3 || row.Perm < 0)
      invalid38("Portal list permissions require positive ID, ItemID and PermObjID, ItemType=1, PermType=3 and nonnegative Perm.");
    const listId = this.Primitives.TryParseInt64InvariantNone(row.ItemID);
    if (!listId.Success || listId.Value <= 0n)
      invalid38("Portal list permissions require positive ID, ItemID and PermObjID, ItemType=1, PermType=3 and nonnegative Perm.");
    const groupId = this.Primitives.TryParseInt64InvariantNone(row.PermObjID);
    if (!groupId.Success || groupId.Value <= 0n)
      invalid38("Portal list permissions require positive ID, ItemID and PermObjID, ItemType=1, PermType=3 and nonnegative Perm.");
  }
  ReadPermission(row) {
    return this.Primitives.DeserializeNode(row, this.Primitives.Types.Permission);
  }
};

// dist/core/domains/design-plan/native-business-resource-publication.js
function nativeAppPublishRequestsEqual(left, right) {
  return left === right || left !== null && right !== null && left.ResourceType === right.ResourceType && left.ResourceId === right.ResourceId && left.DeploymentCategory === right.DeploymentCategory;
}
var NativeBusinessResourcePublicationCore = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  DeploymentPublicationResult(result3) {
    if (result3 === null || !this.Primitives.IsDefinedDeploymentStatus(result3.Status) || result3.Status === "Deployed" && (result3.DeploymentID === null || isBuilderWhitespace(result3.DeploymentID)) || (result3.Status === "Failed" || result3.Status === "Rejected") && result3.Error === null)
      return new NativeAppPublishResult(NativeAppPublishStatus.Unknown, new NativeAppPublishError("invalid_deployment_response", "The host returned an invalid deployment result."));
    const error2 = result3.Error === null ? null : new NativeAppPublishError(result3.Error.Code, result3.Error.Message, result3.Status === "Failed");
    return new NativeAppPublishResult(result3.Status === "Deployed" ? NativeAppPublishStatus.Published : result3.Status === "Rejected" || result3.Status === "Failed" ? NativeAppPublishStatus.Failed : NativeAppPublishStatus.Unknown, error2);
  }
  Requests(tree, node3, operation) {
    const requests = this.BuildRequests(tree, node3, operation);
    if (nativeListObject(nativeListObject(node3).Contract).SkipPublish)
      return [...filterSequence(requests, (request) => nativeListObject(request).ResourceType === NativeAppPublishKind.CopilotDeployment)];
    if (nativeListObject(nativeListObject(operation).ResourceRef).Kind !== "datalist")
      return requests;
    const skippedIds = new Set(this.SkippedWorkflowIds(tree, node3, operation));
    return [...filterSequence(requests, (request) => !skippedIds.has(nativeListObject(request).ResourceId))];
  }
  BuildRequests(tree, node3, operation) {
    const resource8 = nativeListObject(nativeListObject(operation).ResourceRef);
    if (resource8.Kind === "datalist") {
      if (nativeListObject(node3).Kind !== "datalist-plan")
        return [];
      const result3 = NativeDataListDesignPlanProgressCore.ReadObjectResult(this.SavedDefinitionValue(operation), this.Primitives.Progress);
      if (result3.ListId !== resource8.Id)
        invalid39("List publication identity differs from its save result.");
      const requests = [];
      for (const id11 of NativeDataListDesignPlanProgressCore.WorkflowResults(tree, node3, result3, this.Primitives.Progress).values()) {
        const request = new NativeAppPublishRequest(NativeAppPublishKind.Workflow, id11);
        let seen = false;
        for (const prior of requests)
          if (nativeAppPublishRequestsEqual(prior, request)) {
            seen = true;
            break;
          }
        if (!seen)
          requests.push(request);
      }
      return requests;
    }
    const kind3 = resource8.Kind === "workflow" ? NativeAppPublishKind.Workflow : resource8.Kind === "datareport" ? NativeAppPublishKind.DataReport : resource8.Kind === "custom-service" ? NativeAppPublishKind.CustomService : resource8.Kind === "akagent" ? nativeListObject(this.Primitives.Serialization.Deserialize(this.SavedDefinitionValue(operation), this.Primitives.AgentType, "context")).Type === 1 ? NativeAppPublishKind.Copilot : NativeAppPublishKind.AIAgent : null;
    if (nativeListObject(nativeListObject(node3).Contract).CopilotDeployment !== null || node3.Contract.CopilotDeployments !== null) {
      if (kind3 !== NativeAppPublishKind.Copilot)
        invalid39("Deployment requires a saved Copilot definition.");
      const targets = resolveNativeDesignPlanCopilotTargets(node3.Contract.CopilotDeployment, node3.Contract.CopilotDeployments);
      const agent = this.Primitives.Serialization.Deserialize(this.SavedDefinitionValue(operation), this.Primitives.AgentType, "context");
      const deploymentOnly = operation.Verification === NativeCopilotDeploymentExecutionCore.ExistingSourceVerification;
      if (deploymentOnly && !NativeCopilotDeploymentExecutionCore.IsDeploymentOnly(tree, node3))
        invalid39("The existing Copilot binding requires a deployment-only plan.");
      if (NativeAppExecutionPlan.Target(tree, node3) === null)
        validateCompleteNativeAkAgentDefinition(agent, true);
      const deployments = [...mapNativeListSequence(targets, (target6) => new NativeAppPublishRequest(NativeAppPublishKind.CopilotDeployment, resource8.Id, node3.Contract.CopilotDeployments === null ? null : nativeListObject(target6).Category))];
      return deploymentOnly ? deployments : [new NativeAppPublishRequest(NativeAppPublishKind.Copilot, resource8.Id), ...deployments];
    }
    if (kind3 === NativeAppPublishKind.Copilot && NativeAppExecutionPlan.Target(tree, node3) !== null)
      return [];
    return kind3 === null ? [] : [new NativeAppPublishRequest(kind3, resource8.Id)];
  }
  SkippedWorkflowIds(tree, node3, operation) {
    if (nativeListObject(node3).Kind !== "datalist-plan")
      return [];
    const children3 = filterSequence(nativeListObject(tree).Nodes, (child2) => nativeListObject(child2).ParentNodeId === node3.NodeId && child2.Kind === "workflow-plan" && nativeListObject(child2.Contract).SkipPublish);
    const result3 = NativeDataListDesignPlanProgressCore.ReadObjectResult(this.SavedDefinitionValue(operation), this.Primitives.Progress), workflows = NativeDataListDesignPlanProgressCore.WorkflowResults(tree, node3, result3, this.Primitives.Progress);
    return mapNativeListSequence(children3, (child2) => {
      const key2 = nativeListObject(child2).NodeId;
      if (!workflows.has(key2))
        throw new NativeChildRuntimeError("KeyNotFoundException", `The given key '${key2 ?? ""}' was not present in the dictionary.`);
      return workflows.get(key2);
    });
  }
  /** Both complete DeployCopilotRequest.Create members; all DTOs come from the sole permission metadata owner. */
  CreateDeploymentForAgent(agent, options) {
    validateCompleteNativeAkAgentDefinition(agent, true);
    return this.CreateDeployment(this.Primitives.FormatInt64Invariant(nativeListObject(agent).ID), options);
  }
  CreateDeployment(sourceAgentID, options) {
    validatePermissionCopilotDeploymentOptions(options);
    this.Primitives.ComponentPermissionRules.PositiveID(sourceAgentID);
    const split = nativeListObject(nativeListObject(options).Category).indexOf("_"), destination = [options.Category.slice(0, split), options.Category.slice(split + 1)];
    const read7 = () => options.IsItemPerm ? [...mapNativeListSequence(options.Read, (identity2) => ({
      ID: nativeListObject(identity2).ID,
      Name: identity2.Name,
      Kind: identity2.Type === 1 ? "User" : identity2.Type === 2 ? "Organization" : "Group",
      GroupScope: identity2.Type === 3 ? "Global" : null,
      Ref: null,
      GroupApplication: null
    }))] : [{ Kind: "Everyone", ID: null, Name: null, Ref: null, GroupScope: null, GroupApplication: null }];
    return { SourceAgentID: sourceAgentID, TargetApplication: { AppID: this.Primitives.ParseInvariantInt32(destination[0]), ListSetID: destination[1] }, Status: "Enabled", Access: { Mode: "Custom", Read: read7() } };
  }
  SavedDefinitionValue(operation) {
    return nativeListObject(operation).SavedDefinition ?? (() => {
      throw new NativeChildRuntimeError("InvalidOperationException", "Nullable object must have a value.");
    })();
  }
};
function invalid39(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}

// dist/core/domains/app/native-connection-config-schema.js
var NativeConnectionValidationErrors = class {
  SchemaPath;
  MissingFields = /* @__PURE__ */ new Set();
  InvalidFields = /* @__PURE__ */ new Set();
  constructor(SchemaPath) {
    this.SchemaPath = SchemaPath;
  }
  get IsValid() {
    return this.MissingFields.size === 0 && this.InvalidFields.size === 0;
  }
};
function invalid40(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeConnectionConfigSchema = class _NativeConnectionConfigSchema {
  schema;
  Path;
  Resources;
  Json;
  constructor(schema4, Path, Resources, Json) {
    this.schema = schema4;
    this.Path = Path;
    this.Resources = Resources;
    this.Json = Json;
  }
  get Definition() {
    return nativeListObject(this.schema).deepClone().asObject();
  }
  static FromResources(type3, resources3, json6) {
    const path = `schemas/app/connection/config/${json6.FormatCurrentCultureInt32(type3)}/schema.json`;
    const read7 = (resourcePath) => json6.Query.SingleOrDefault(resources3, (item3) => nativeListObject(item3).RelativePath === resourcePath) ?? invalid40(`Selected connection schema unavailable: ${resourcePath}`);
    let root2 = nativeListObject(NativeJsonDomNode.parse(read7(path).Content, void 0, {}, json6.HashContext)).asObject();
    if (root2.get("$ref") !== null)
      root2 = this.ResolveReference(root2, nativeListObject(NativeJsonDomNode.parse(read7("schemas/app/connection/config/common.schema.json").Content, void 0, {}, json6.HashContext)).asObject());
    return new _NativeConnectionConfigSchema(root2, path, resources3, json6);
  }
  static SharedDefinitionName(root2) {
    const reference = nativeListObject(nativeListObject(root2).get("$ref")).getValue(nativeJsonDomTypes.string);
    const prefix4 = "../common.schema.json#/$defs/";
    if (!nativeListObject(reference).startsWith(prefix4))
      invalid40("Unsupported connection schema reference.");
    return reference.slice(prefix4.length);
  }
  static ResolveReference(root2, common) {
    const definitions = nativeListObject(common).get("$defs");
    const value3 = definitions === null ? null : definitions.get(this.SharedDefinitionName(root2));
    return value3?.deepClone().asObject() ?? invalid40("Missing shared connection schema.");
  }
  static ReadSupportedTypes(document, json6) {
    const root2 = nativeListObject(NativeJsonDomNode.parse(nativeListObject(document).Content, void 0, {}, json6.HashContext));
    return [...nativeListObject(nativeListObject(nativeListObject(root2.get("properties")).get("Type")).get("enum")).asArray()].map((value3) => nativeListObject(value3).getValue(nativeJsonDomTypes.int32));
  }
  ApplyDefaults(value3, creating, changes) {
    const properties3 = nativeListObject(nativeListObject(this.schema).get("properties")).asObject();
    for (const [key2, property7] of properties3) {
      if (nativeListObject(value3).containsKey(key2))
        continue;
      const defaultValue2 = property7?.get("default") ?? null;
      if (defaultValue2 === null)
        continue;
      const grantType = () => value3.get("GrantType")?.toString() ?? null;
      const branchDefault = key2 === "AuthorizationMode" ? grantType() === "authorization_code" && (creating || nativeListObject(changes).has("/GrantType")) : key2 === "CodeChallengeMethod" ? grantType() === "authorization_code" && value3.get("WithPKCE")?.toString() === "true" && (creating || nativeListObject(changes).has("/GrantType") || nativeListObject(changes).has("/WithPKCE")) : creating;
      if (branchDefault)
        value3.set(key2, defaultValue2.deepClone());
    }
  }
  get SensitivePaths() {
    return [..._NativeConnectionConfigSchema.Sensitive(this.schema, "")];
  }
  static *Sensitive(node3, prefix4) {
    if (nativeListObject(node3).get("writeOnly")?.getValue(nativeJsonDomTypes.boolean) === true)
      yield prefix4;
    const properties3 = node3.get("properties");
    if (!(properties3 instanceof NativeJsonDomObject))
      return;
    for (const [key2, property7] of properties3)
      yield* this.Sensitive(property7, prefix4 + "/" + this.Escape(key2));
  }
  Validate(value3, original) {
    const errors = new NativeConnectionValidationErrors(this.Path);
    this.Check(this.schema, value3, original, "", errors, original === null);
    return errors;
  }
  Check(rule2, value3, original, pointer2, errors, full) {
    if (!full && NativeJsonDomNode.deepEquals(value3, original))
      return;
    let properties3 = rule2.get("properties");
    if (!(properties3 instanceof NativeJsonDomObject))
      properties3 = null;
    if (properties3 === null && rule2.get("additionalProperties") instanceof NativeJsonDomObject)
      properties3 = new NativeJsonDomObject(void 0, void 0, this.Json.HashContext);
    if (!(properties3 instanceof NativeJsonDomObject) || !(value3 instanceof NativeJsonDomObject)) {
      if (!compileNativeJsonSchemaRaw(rule2.toJsonString()).evaluateHierarchyText(this.Json.SerializeToElement(value3).getRawText()).valid)
        errors.InvalidFields.add("/Config" + pointer2);
      return;
    }
    const current = value3, required12 = rule2.get("required");
    if (full && required12 instanceof NativeJsonDomArray)
      for (const item3 of required12) {
        const name = nativeListObject(item3).getValue(nativeJsonDomTypes.string);
        if (!current.containsKey(name))
          errors.MissingFields.add("/Config" + pointer2 + "/" + _NativeConnectionConfigSchema.Escape(name));
      }
    for (const [key2, property7] of current) {
      const old = original instanceof NativeJsonDomObject ? original.get(key2) : null;
      if (!full && original instanceof NativeJsonDomObject && original.containsKey(key2) && NativeJsonDomNode.deepEquals(property7, old))
        continue;
      const field3 = properties3.get(key2);
      if (field3 instanceof NativeJsonDomObject)
        this.Check(field3, property7, old, pointer2 + "/" + _NativeConnectionConfigSchema.Escape(key2), errors, full || !(original instanceof NativeJsonDomObject) || !original.containsKey(key2));
      else {
        const additional = rule2.get("additionalProperties");
        if (additional instanceof NativeJsonDomObject)
          this.Check(additional, property7, old, pointer2 + "/" + _NativeConnectionConfigSchema.Escape(key2), errors, true);
        else if (additional?.toString() === "false")
          errors.InvalidFields.add("/Config" + pointer2 + "/" + _NativeConnectionConfigSchema.Escape(key2));
      }
    }
    const branches = rule2.get("allOf");
    if (branches instanceof NativeJsonDomArray)
      for (const branch of branches) {
        if (!(branch instanceof NativeJsonDomObject))
          continue;
        const condition = nativeListObject(branch.get("if"));
        if (!compileNativeJsonSchemaRaw(condition.toJsonString()).evaluateHierarchyText(this.Json.SerializeToElement(current).getRawText()).valid)
          continue;
        let activated = full;
        if (!activated) {
          for (const [key2] of nativeListObject(condition.get("properties")).asObject())
            if (!NativeJsonDomNode.deepEquals(current.get(key2), original instanceof NativeJsonDomObject ? original.get(key2) : null)) {
              activated = true;
              break;
            }
        }
        if (!activated)
          continue;
        const selected = new NativeJsonDomObject(void 0, void 0, this.Json.HashContext), fields2 = new NativeJsonDomObject(void 0, void 0, this.Json.HashContext);
        selected.set("type", NativeJsonDomNode.convertFromValue("object", nativeJsonDomTypes.string));
        selected.set("additionalProperties", NativeJsonDomNode.convertFromValue(true, nativeJsonDomTypes.boolean));
        selected.set("required", nativeListObject(nativeListObject(branch.get("then")).get("required")).deepClone());
        selected.set("properties", fields2);
        for (const item3 of nativeListObject(selected.get("required")).asArray()) {
          const name = nativeListObject(item3).getValue(nativeJsonDomTypes.string);
          fields2.set(name, nativeListObject(properties3.get(name)).deepClone());
        }
        this.Check(selected, current, null, pointer2, errors, true);
      }
    const annotation = rule2.get("$comment");
    if (annotation !== null) {
      const parsed = NativeJsonDomNode.parse(annotation.getValue(nativeJsonDomTypes.string), void 0, {}, this.Json.HashContext), membership = parsed?.get("membership") ?? null;
      if (membership !== null) {
        const field3 = nativeListObject(membership.get("value")).getValue(nativeJsonDomTypes.string), list8 = nativeListObject(membership.get("array")).getValue(nativeJsonDomTypes.string);
        if (full || !NativeJsonDomNode.deepEquals(current.get(field3), original instanceof NativeJsonDomObject ? original.get(field3) : null) || !NativeJsonDomNode.deepEquals(current.get(list8), original instanceof NativeJsonDomObject ? original.get(list8) : null)) {
          const choices = current.get(list8);
          let matches7 = false;
          if (choices instanceof NativeJsonDomArray) {
            for (const item3 of choices)
              if (NativeJsonDomNode.deepEquals(item3, current.get(field3))) {
                matches7 = true;
                break;
              }
          }
          if (!matches7)
            errors.InvalidFields.add("/Config" + pointer2 + "/" + field3);
        }
      }
    }
  }
  static ChangedPaths(original, updated, prefix4 = "") {
    const paths3 = /* @__PURE__ */ new Set(), keys = /* @__PURE__ */ new Set();
    for (const [key2] of nativeListObject(original))
      keys.add(key2);
    for (const [key2] of nativeListObject(updated))
      keys.add(key2);
    for (const key2 of keys) {
      if (original.containsKey(key2) === updated.containsKey(key2) && NativeJsonDomNode.deepEquals(original.get(key2), updated.get(key2)))
        continue;
      const path = prefix4 + "/" + this.Escape(key2), old = original.get(key2), current = updated.get(key2);
      if (old instanceof NativeJsonDomObject && current instanceof NativeJsonDomObject)
        for (const nested2 of this.ChangedPaths(old, current, path))
          paths3.add(nested2);
      else
        paths3.add(path);
    }
    return paths3;
  }
  static Escape(value3) {
    return nativeListObject(value3).replaceAll("~", "~0").replaceAll("/", "~1");
  }
};

// dist/core/domains/app/native-connection-configuration.js
var NativeConnectionAssembly = class {
  Definition;
  Errors;
  SchemaResources;
  MissingCredentials;
  constructor(Definition, Errors, SchemaResources = null, MissingCredentials = null) {
    this.Definition = Definition;
    this.Errors = Errors;
    this.SchemaResources = SchemaResources;
    this.MissingCredentials = MissingCredentials;
  }
};
var NativeConnectionConfigurationException = class extends NativeChildRuntimeError {
  Errors;
  constructor(Errors) {
    super("ArgumentException", "Approved connection settings require additional input.");
    this.Errors = Errors;
  }
};
var NativeConnectionConfigurationBuilderCore = class {
  static IsMasked(value3) {
    if (!(value3 instanceof NativeJsonDomValue))
      return false;
    const result3 = value3.tryGetValue("System.String");
    if (!result3.success)
      return false;
    const text58 = trimBuilderWhitespace(result3.value);
    if (text58.length === 0)
      return false;
    for (const character of text58)
      if (character !== "*")
        return false;
    return true;
  }
  static Get(root2, pointer2) {
    let current = root2;
    for (const segment of this.Segments(pointer2))
      current = current instanceof NativeJsonDomObject ? current.get(segment) : null;
    return current;
  }
  static Remove(root2, pointer2) {
    const parts2 = this.Segments(pointer2);
    let current = root2;
    if (parts2.length === 0)
      throwRange();
    for (const part3 of parts2.slice(0, -1)) {
      const next = current?.get(part3) ?? null;
      current = next instanceof NativeJsonDomObject ? next : null;
    }
    current?.remove(parts2[parts2.length - 1]);
  }
  static Segments(pointer2) {
    return nativeListObject(pointer2).split("/").slice(1).map((part3) => part3.replaceAll("~1", "/").replaceAll("~0", "~"));
  }
  static Merge(target6, changes) {
    for (const [key2, property7] of nativeListObject(changes)) {
      const old = nativeListObject(target6).get(key2);
      if (old instanceof NativeJsonDomObject && property7 instanceof NativeJsonDomObject)
        this.Merge(old, property7);
      else
        target6.set(key2, property7?.deepClone() ?? null);
    }
  }
};
function throwRange() {
  throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values.");
}

// dist/core/domains/app/native-connection-save-verification.js
var NativeConnectionSaveVerificationCore = class {
  static HttpApiType = 10;
  static OAuth2ApiType = 11;
  static Equivalent(left, right, schema4, type3, baseline, acknowledged) {
    const existing = baseline?.Config ?? null, prior = existing?.valueKind === "Object" ? nativeListObject(NativeJsonDomNode.parse(existing.getRawText(), void 0, {}, schema4.Json.HashContext)).asObject() : new NativeJsonDomObject(void 0, void 0, schema4.Json.HashContext);
    const returned = nativeListObject(left).get("Config");
    if (returned instanceof NativeJsonDomObject) {
      const requested = nativeListObject(right).get("Config");
      if (requested instanceof NativeJsonDomObject)
        for (const path of this.CredentialPaths(schema4, type3)) {
          const value3 = NativeConnectionConfigurationBuilderCore.Get(returned, path), expectedValue = NativeConnectionConfigurationBuilderCore.Get(requested, path), changed3 = !NativeJsonDomNode.deepEquals(expectedValue, NativeConnectionConfigurationBuilderCore.Get(prior, path));
          if (NativeConnectionConfigurationBuilderCore.IsMasked(value3) && expectedValue !== null || NativeConnectionConfigurationBuilderCore.IsMasked(expectedValue) && !changed3 && value3 !== null) {
            if (changed3 && !acknowledged)
              return false;
            NativeConnectionConfigurationBuilderCore.Remove(returned, path);
            NativeConnectionConfigurationBuilderCore.Remove(requested, path);
          }
        }
    }
    return NativeJsonDomNode.deepEquals(left, right);
  }
  static RedactBaseline(definition2, json6) {
    const projection = nativeListObject(NativeJsonDomNode.parse(definition2.getRawText(), void 0, {}, json6.HashContext)).asObject(), config4 = projection.get("Config");
    if (!(config4 instanceof NativeJsonDomObject))
      return definition2;
    for (const path of ["/ApiKey", "/APIKey/KeyValue", "/BasicAuth/UserName", "/BasicAuth/Password", "/BearerToken", "/ClientSecret", "/Username", "/Password", "/RefreshToken"])
      this.Mask(config4, path);
    return json6.SerializeToElement(projection);
  }
  static CredentialPaths(schema4, type3) {
    const path = this.UsernamePath(type3), paths3 = nativeListObject(schema4).SensitivePaths;
    if (path === null)
      return paths3;
    return (function* () {
      yield* nativeListEnumerable(paths3);
      yield path;
    })();
  }
  static UsernamePath(type3) {
    return type3 === this.HttpApiType ? "/BasicAuth/UserName" : type3 === this.OAuth2ApiType ? "/Username" : null;
  }
  static Mask(config4, path) {
    const value3 = NativeConnectionConfigurationBuilderCore.Get(config4, path);
    if (value3 !== null)
      value3.replaceWith(NativeJsonDomNode.convertFromValue("******", nativeJsonDomTypes.string));
  }
};

// dist/core/domains/dashboard-page/native-delegation-json.js
var NativeDashboardDelegationContinuationState = class {
  ExpectedArtifactType;
  LayoutId;
  PlanRef;
  constructor(ExpectedArtifactType, LayoutId, PlanRef) {
    this.ExpectedArtifactType = ExpectedArtifactType;
    this.LayoutId = LayoutId;
    this.PlanRef = PlanRef;
  }
};
var nativeDashboardDelegationContinuationStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Delegation.DashboardAgentDelegationTool+ContinuationState", constructorParameters: true, members: [
  { name: "ExpectedArtifactType", type: { kind: "string" } },
  { name: "LayoutId", type: { kind: "string" } },
  { name: "PlanRef", type: nativePlanRefJsonType }
] };
function readNativeDashboardDelegationContinuationState(json6) {
  const value3 = deserializeNativeJson(json6, nativeDashboardDelegationContinuationStateJsonType, "default");
  return value3 === null ? null : new NativeDashboardDelegationContinuationState(value3.ExpectedArtifactType, value3.LayoutId, value3.PlanRef);
}
function writeNativeDashboardDelegationContinuationState(value3) {
  return serializeNativeJson(value3, nativeDashboardDelegationContinuationStateJsonType, "default");
}

// dist/core/domains/design-plan/native-resource-permission-execution.js
var nativePermissionApplyStatusClrValues = { Applied: 0n, Rejected: 1n, Failed: 2n, Unknown: 3n };
function equivalentNativeResourcePermissionConfigurations(left, right, rules3) {
  const p = rules3.Primitives;
  const grants = (a, b) => p.SetEquals(p.ToOrdinalStringSet(mapNativeListSequence(a, (grant2) => `${nativeListObject(grant2).Role}:${rules3.PrincipalKey(nativeListObject(grant2).Principal)}`)), mapNativeListSequence(b, (grant2) => `${nativeListObject(grant2).Role}:${rules3.PrincipalKey(nativeListObject(grant2).Principal)}`));
  if (p.IsConfiguration(left, "LayoutRolePermissionConfiguration") && p.IsConfiguration(right, "LayoutRolePermissionConfiguration"))
    return left.IsRestricted === right.IsRestricted && grants(left.DirectGrants, right.DirectGrants);
  if (p.IsConfiguration(left, "ReportRolePermissionConfiguration") && p.IsConfiguration(right, "ReportRolePermissionConfiguration"))
    return left.BreakInherit === right.BreakInherit && grants(left.DirectGrants, right.DirectGrants) && nativeListObject(left.Export).Mode === nativeListObject(right.Export).Mode && p.SetEquals(p.ToOrdinalStringSet(mapNativeListSequence(nativeListObject(left.Export).Members, (principal3) => rules3.PrincipalKey(principal3))), mapNativeListSequence(nativeListObject(right.Export).Members, (principal3) => rules3.PrincipalKey(principal3)));
  return false;
}

// dist/core/domains/list/native-object-write-contracts.js
var NativeDataListObjectWrite = class {
  Mode;
  Definition;
  DeleteIds;
  constructor(Mode, Definition = null, DeleteIds = null) {
    this.Mode = Mode;
    this.Definition = Definition;
    this.DeleteIds = DeleteIds;
  }
};
var NativeDataListObjectReceipt = class {
  ListId;
  ObjectId;
  constructor(ListId, ObjectId) {
    this.ListId = ListId;
    this.ObjectId = ObjectId;
  }
};
var NativeDataListSampleRecord = class {
  Values;
  Id;
  constructor(Values, Id) {
    this.Values = Values;
    this.Id = Id;
  }
};
var NativeDataListSampleBatch = class {
  Records;
  constructor(Records) {
    this.Records = Records;
  }
};
var NativeDataListFieldChanges = class {
  Upserts;
  Deletes;
  constructor(Upserts = null, Deletes = null) {
    this.Upserts = Upserts;
    this.Deletes = Deletes;
  }
};
var NativeDataListWriteDefinition = class {
  ListInfo;
  Fields;
  constructor(ListInfo, Fields = null) {
    this.ListInfo = ListInfo;
    this.Fields = Fields;
  }
};

// dist/core/domains/app/native-delegation-json.js
var NativeAppRecordedError = class {
  Code;
  Message;
  constructor(Code, Message) {
    this.Code = Code;
    this.Message = Message;
  }
};
var NativeAppToolResultPayload = class {
  Error;
  constructor(Error2) {
    this.Error = Error2;
  }
};
var NativeAppExecutionBlocker = class {
  RunId;
  AgentType;
  ErrorCode;
  Message;
  constructor(RunId, AgentType, ErrorCode, Message) {
    this.RunId = RunId;
    this.AgentType = AgentType;
    this.ErrorCode = ErrorCode;
    this.Message = Message;
  }
};
var prefix3 = "Akmii.AIBuilder.Engine.Tools.BuiltIn.Delegation.AppAgentDelegationTool+Continuation+";
var text24 = { kind: "string" };
var nativeAppRecordedErrorJsonType = {
  kind: "object",
  name: prefix3 + "RecordedError",
  constructorParameters: true,
  members: [{ name: "Code", type: text24 }, { name: "Message", type: text24 }]
};
var nativeAppToolResultPayloadJsonType = {
  kind: "object",
  name: prefix3 + "ToolResultPayload",
  constructorParameters: true,
  members: [{ name: "Error", type: nativeAppRecordedErrorJsonType }]
};
var nativeAppExecutionBlockerJsonType = {
  kind: "object",
  name: prefix3 + "ExecutionBlocker",
  constructorParameters: true,
  members: [{ name: "RunId", type: { kind: "int64" } }, { name: "AgentType", type: text24 }, { name: "ErrorCode", type: text24 }, { name: "Message", type: text24 }]
};
function readNativeAppToolResultPayload(value3) {
  return deserializeNativeJson(value3.getRawText(), nativeAppToolResultPayloadJsonType, "web");
}
function readNativeAppDelegationPlanRef(value3) {
  return deserializeNativeJson(value3.getRawText(), nativePlanRefJsonType, "default");
}
function nativeApprovedApplicationJsonType(models) {
  const list8 = (element18) => ({ kind: "array", element: element18, clrArray: true });
  const resource8 = { kind: "object", name: "System.Object", members: [
    { name: "Key", type: text24 },
    { name: "Title", type: text24 },
    { name: "Markdown", type: text24 },
    { name: "PlannerAgentType", type: text24 },
    { name: "Contract", type: models.Contract },
    { name: "ExecutionDependsOn", type: { kind: "array", element: text24 } },
    { name: "RequirementRefs", type: { kind: "array", element: text24 } },
    { name: "planRef", type: nativePlanRefJsonType },
    { name: "savedObject", type: nativeDesignPlanSaveResultJsonType },
    { name: "deletedObject", type: nativeDesignObjectRefJsonType },
    { name: "publications", type: { kind: "array", element: nativeAppPublicationJsonType } }
  ] };
  return { kind: "object", name: "System.Object", members: [
    { name: "Language", type: text24 },
    { name: "Markdown", type: text24 },
    { name: "requirements", type: list8(nativeDesignRequirementJsonType) },
    { name: "resources", type: list8(resource8) }
  ] };
}
function writeNativeApprovedApplication(value3, models) {
  return serializeNativeJson(value3, nativeApprovedApplicationJsonType(models), nativeDesignPlanJsonPolicy);
}

// dist/core/native-image-file-facts.js
var NativeOriginalImageInfo = class {
  MediaType;
  SizeBytes;
  Width;
  Height;
  ContentHash;
  constructor(MediaType, SizeBytes, Width, Height, ContentHash) {
    this.MediaType = MediaType;
    this.SizeBytes = SizeBytes;
    this.Width = Width;
    this.Height = Height;
    this.ContentHash = ContentHash;
  }
};
var NativeImageFileFacts = class {
  Binary;
  constructor(Binary) {
    this.Binary = Binary;
  }
  Read(bytes) {
    if (this.IsPng(bytes)) {
      const size = this.Png(bytes);
      return { MediaType: "image/png", ...size };
    }
    if (this.StartsWith(bytes, [255, 216])) {
      const size = this.Jpeg(bytes);
      return { MediaType: "image/jpeg", ...size };
    }
    if (this.StartsWith(bytes, [0, 0, 1, 0])) {
      const size = this.Ico(bytes);
      return { MediaType: "image/x-icon", ...size };
    }
    throw this.Invalid("Unsupported original image format; only PNG, JPEG and ICO are supported.");
  }
  StartsWith(bytes, prefix4) {
    if (bytes.length < prefix4.length)
      return false;
    for (let i = 0; i < prefix4.length; i++)
      if (bytes[i] !== prefix4[i])
        return false;
    return true;
  }
  IsPng(bytes) {
    return this.StartsWith(bytes, [137, 80, 78, 71, 13, 10, 26, 10]);
  }
  Png(bytes) {
    if (bytes.length < 45 || this.Big(bytes.subarray(8)) !== 13 || !this.StartsWith(bytes.subarray(12, 16), [73, 72, 68, 82]))
      throw this.Invalid();
    const size = this.Positive(this.Big(bytes.subarray(16)), this.Big(bytes.subarray(20)));
    let data2 = false;
    for (let offset = 8; offset <= bytes.length - 12; ) {
      const length2 = this.Big(bytes.subarray(offset));
      if (length2 > bytes.length - offset - 12)
        throw this.Invalid();
      const count5 = length2, type3 = bytes.subarray(offset + 4, offset + 8);
      if (this.Crc(bytes.subarray(offset + 4, offset + count5 + 8)) !== this.Big(bytes.subarray(offset + count5 + 8)))
        throw this.Invalid();
      if (offset !== 8 && this.StartsWith(type3, [73, 72, 68, 82]))
        throw this.Invalid();
      if (this.StartsWith(type3, [73, 68, 65, 84]) && count5 > 0)
        data2 = true;
      offset += count5 + 12;
      if (this.StartsWith(type3, [73, 69, 78, 68])) {
        if (!data2 || count5 !== 0 || offset !== bytes.length)
          throw this.Invalid();
        return size;
      }
    }
    throw this.Invalid();
  }
  Jpeg(bytes) {
    let offset = 2, size = null, scan = false;
    while (offset < bytes.length) {
      if (bytes[offset++] !== 255)
        throw this.Invalid();
      while (offset < bytes.length && bytes[offset] === 255)
        offset++;
      if (offset === bytes.length)
        throw this.Invalid();
      const marker2 = bytes[offset++];
      if (marker2 === 217) {
        if (scan && size !== null && offset === bytes.length)
          return size;
        throw this.Invalid();
      }
      if (marker2 === 0 || marker2 === 216 || marker2 >= 208 && marker2 <= 215 || offset > bytes.length - 2)
        throw this.Invalid();
      const length2 = this.Binary.ReadUInt16BigEndian(bytes.subarray(offset));
      if (length2 < 2 || length2 > bytes.length - offset)
        throw this.Invalid();
      if (marker2 >= 192 && marker2 <= 207 && marker2 !== 196 && marker2 !== 200 && marker2 !== 204) {
        if (length2 < 8 || length2 !== 8 + 3 * bytes[offset + 7])
          throw this.Invalid();
        const found = this.Positive(this.Binary.ReadUInt16BigEndian(bytes.subarray(offset + 5)), this.Binary.ReadUInt16BigEndian(bytes.subarray(offset + 3)));
        if (size !== null && (size.Width !== found.Width || size.Height !== found.Height))
          throw this.Invalid();
        size = found;
      }
      offset += length2;
      if (marker2 !== 218)
        continue;
      if (size === null)
        throw this.Invalid();
      scan = true;
      while (offset < bytes.length - 1) {
        if (bytes[offset] !== 255) {
          offset++;
          continue;
        }
        let next = offset + 1;
        while (next < bytes.length && bytes[next] === 255)
          next++;
        if (next === bytes.length)
          throw this.Invalid();
        if (bytes[next] === 0 || bytes[next] >= 208 && bytes[next] <= 215) {
          offset = next + 1;
          continue;
        }
        break;
      }
    }
    throw this.Invalid();
  }
  Ico(bytes) {
    if (bytes.length < 6)
      throw this.Invalid();
    const count5 = this.Binary.ReadUInt16LittleEndian(bytes.subarray(4));
    if (count5 === 0 || count5 > (bytes.length - 6) / 16)
      throw this.Invalid();
    const entries2 = [];
    for (let i = 0; i < count5; i++) {
      const entry = bytes.subarray(6 + 16 * i, 6 + 16 * i + 16), w = entry[0] === 0 ? 256 : entry[0], h = entry[1] === 0 ? 256 : entry[1];
      const length2 = this.Binary.ReadUInt32LittleEndian(entry.subarray(8)), offset = this.Binary.ReadUInt32LittleEndian(entry.subarray(12));
      if (entry[3] !== 0 || offset < 6 + 16 * count5 || offset > bytes.length || length2 === 0 || length2 > bytes.length - offset)
        throw this.Invalid();
      entries2.push({ Offset: offset, Length: length2, Width: w, Height: h });
    }
    const distinct2 = [];
    for (const entry of entries2) {
      let seen = false;
      for (const prior of distinct2)
        if (entry.Offset === prior.Offset && entry.Length === prior.Length && entry.Width === prior.Width && entry.Height === prior.Height) {
          seen = true;
          break;
        }
      if (!seen)
        distinct2.push(entry);
    }
    let width = 0, height = 0, previousEnd = 6 + 16 * count5;
    for (const { Offset: offset, Length: length2, Width: w, Height: h } of distinct2.sort((a, b) => a.Offset - b.Offset)) {
      if (offset < previousEnd)
        throw this.Invalid();
      previousEnd = offset + length2;
      const image = bytes.subarray(offset, offset + length2);
      if (this.IsPng(image)) {
        const size = this.Png(image);
        if (size.Width !== w || size.Height !== h)
          throw this.Invalid();
      } else {
        if (image.length < 40 || this.Binary.ReadUInt32LittleEndian(image) < 40 || this.Binary.ReadUInt32LittleEndian(image) > image.length || this.Binary.ReadInt32LittleEndian(image.subarray(4)) !== w || this.Binary.ReadInt32LittleEndian(image.subarray(8)) !== 2 * h)
          throw this.Invalid();
        const bits = this.Binary.ReadUInt16LittleEndian(image.subarray(14));
        if (![1, 4, 8, 16, 24, 32].includes(bits) || image.length < 40 + Math.floor((w * bits + 31) / 32) * 4 * h)
          throw this.Invalid();
      }
      width = Math.max(width, w);
      height = Math.max(height, h);
    }
    return { Width: width, Height: height };
  }
  Big(bytes) {
    return this.Binary.ReadUInt32BigEndian(bytes);
  }
  Positive(width, height) {
    if (width > 0 && width <= 2147483647 && height > 0 && height <= 2147483647)
      return { Width: width, Height: height };
    throw this.Invalid();
  }
  Invalid(message2 = "Original image is malformed or truncated.") {
    return new NativeChildRuntimeError("InvalidDataException", message2);
  }
  Crc(bytes) {
    let crc = 4294967295;
    for (const byte of bytes) {
      crc = (crc ^ byte) >>> 0;
      for (let bit = 0; bit < 8; bit++)
        crc = (crc >>> 1 ^ ((crc & 1) === 0 ? 0 : 3988292384)) >>> 0;
    }
    return ~crc >>> 0;
  }
};

// dist/core/domains/app/native-service-portal-baseline-models.js
var NativeServicePortalSummary = class {
  PortalId = null;
  PortalUserListId = null;
  Name = null;
  Domain = null;
  Url = null;
  Type = 0;
  Status = 0;
  constructor(values3 = {}) {
    Object.assign(this, values3);
  }
};
var nativeServicePortalSummaryJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.HostServices.ServicePortalSummary", members: [
  { name: "PortalId", type: { kind: "string" }, required: true },
  { name: "PortalUserListId", type: { kind: "string" } },
  { name: "Name", type: { kind: "string" }, required: true },
  { name: "Domain", type: { kind: "string" }, required: true },
  { name: "Url", type: { kind: "string" } },
  { name: "Type", type: { kind: "int32" } },
  { name: "Status", type: { kind: "int32" } }
] };

// dist/core/domains/app/native-service-portal-save-verification.js
function* objects5(values3) {
  for (const value3 of values3)
    if (value3 instanceof NativeJsonDomObject)
      yield value3;
}
var NativeServicePortalSaveVerification = class {
  HashContext;
  Primitives;
  constructor(HashContext, Primitives) {
    this.HashContext = HashContext;
    this.Primitives = Primitives;
  }
  Equivalent(actual, expected2, baseline) {
    const left = NativeJsonDomNode.parse(actual.getRawText(), void 0, {}, this.HashContext), right = NativeJsonDomNode.parse(expected2.getRawText(), void 0, {}, this.HashContext);
    if (baseline !== null) {
      const returned = nativeListObject(left).get("Portal")?.get("LoginAuths");
      if (returned instanceof NativeJsonDomArray) {
        const requested = nativeListObject(right).get("Portal")?.get("LoginAuths");
        if (requested instanceof NativeJsonDomArray)
          for (const auth of objects5(requested)) {
            const logins = nativeListObject(baseline.Portal).LoginAuths;
            const original = logins === null ? null : this.Primitives.SingleOrDefault(logins, (item3) => this.Primitives.FormatInt64Invariant(nativeListObject(item3).ID) === (auth.get("ID")?.toString() ?? null));
            const saved = this.Primitives.SingleOrDefault(objects5(returned), (item3) => NativeJsonDomNode.deepEquals(item3.get("ID"), auth.get("ID")));
            if (original === null || saved === null || !NativeJsonDomNode.deepEquals(auth.get("Config"), this.Node(original.Config)))
              continue;
            if (!this.MatchesVisible(saved.get("Config"), auth.get("Config")))
              return false;
            saved.remove("Config");
            auth.remove("Config");
          }
      }
    }
    return NativeJsonDomNode.deepEquals(left, right);
  }
  Node(value3) {
    return value3 === null ? null : NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, this.HashContext);
  }
  MatchesVisible(actual, expected2) {
    if (actual === null || expected2 === null || this.IsMask(actual) || this.IsMask(expected2))
      return true;
    if (actual instanceof NativeJsonDomObject && expected2 instanceof NativeJsonDomObject) {
      for (const [key2, value3] of actual)
        if (expected2.containsKey(key2) && !this.MatchesVisible(value3, expected2.get(key2)))
          return false;
      return true;
    }
    return NativeJsonDomNode.deepEquals(actual, expected2);
  }
  IsMask(value3) {
    if (!(value3 instanceof NativeJsonDomValue))
      return false;
    const read7 = value3.tryGetValue(nativeJsonDomTypes.string);
    if (!read7.success)
      return false;
    const text58 = nativeListObject(read7.value);
    if (text58.length === 0)
      return false;
    for (let index3 = 0; index3 < text58.length; index3++)
      if (text58.charCodeAt(index3) !== 42)
        return false;
    return true;
  }
};

// dist/core/domains/app/native-service-portal-resource-update.js
function conflict2(message2) {
  throw new NativeServicePortalBasicConflictException(message2);
}
function* objects6(rows5) {
  for (const row of rows5)
    if (row instanceof NativeJsonDomObject)
      yield row;
}
var NativeServicePortalResourceUpdate = class {
  HashContext;
  Primitives;
  constructor(HashContext, Primitives) {
    this.HashContext = HashContext;
    this.Primitives = Primitives;
  }
  ValidateChanges(input2) {
    readNativeServicePortalResourceChanges(input2, this.Primitives);
  }
  ConfirmChanges(input2, projected, saved) {
    if (input2 === null || input2.valueKind !== "Object" || input2.tryGetProperty("changes") === void 0)
      return null;
    if (!this.MatchesIntent(input2, projected, saved))
      throw new NativeChildRuntimeError("InvalidDataException", "The verified Portal resources do not match the approved changes.");
    return readNativeServicePortalResourceChanges(input2, this.Primitives).map((change) => new NativeServicePortalVerifiedResourceChange(change.Id, change.Type, change.Enabled));
  }
  MatchesIntent(input2, expected2, actual) {
    for (const collection of ["lists", "dashboards", "menus"])
      if (input2.tryGetProperty(collection) !== void 0 && !NativeJsonDomNode.deepEquals(this.ReadArray(expected2, collection), this.ReadArray(actual, collection)))
        return false;
    const groups = /* @__PURE__ */ new Map();
    for (const change of readNativeServicePortalResourceChanges(input2, this.Primitives)) {
      const values3 = groups.get(change.Collection);
      if (values3 === void 0)
        groups.set(change.Collection, [change]);
      else
        values3.push(change);
    }
    for (const [collection, changes] of groups) {
      const entries2 = this.ReadArray(actual, collection), other = this.ReadArray(actual, this.OtherCollection(collection));
      for (const change of changes) {
        const entry = this.Find(entries2, change.Id);
        if (this.Find(other, change.Id) !== null || (change.Enabled ? entry === null || !this.HasType(entry, change.Type) : entry !== null))
          return false;
      }
    }
    return true;
  }
  Conflict(target6) {
    return conflict2("Portal " + target6 + " changed after planning. Review its current value in a new plan.");
  }
  OtherCollection(collection) {
    return collection === "lists" ? "dashboards" : "lists";
  }
  ReadArray(resources3, collection) {
    const type3 = collection === "menus" ? NativeServicePortalResourceConstants.Menus.Type : NativeServicePortalResourceConstants.PortalSource.Type, rows5 = Array.from(filterSequence(resources3, (row) => nativeListObject(row).Category === NativeServicePortalResourceConstants.PortalSource.Category && row.Type === type3));
    if (rows5.length === 0)
      return new NativeJsonDomArray(void 0, void 0, this.HashContext);
    if (rows5.length !== 1 || nativeListObject(rows5[0]).Content.valueKind !== "Object")
      throw new NativeChildRuntimeError("InvalidDataException", "Portal resource '" + type3 + "' has invalid or ambiguous content.");
    const items = nativeListObject(rows5[0]).Content.tryGetProperty(collection);
    if (items === void 0 || items.valueKind === "Null")
      return new NativeJsonDomArray(void 0, void 0, this.HashContext);
    const parsed = NativeJsonDomNode.parse(items.getRawText(), void 0, {}, this.HashContext);
    if (!(parsed instanceof NativeJsonDomArray))
      throw new NativeChildRuntimeError("InvalidDataException", "Portal resource '" + collection + "' must be an array.");
    return parsed;
  }
  Find(rows5, id11) {
    return this.Primitives.SingleOrDefault(objects6(rows5), (row) => (row.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === id11);
  }
  HasType(entry, type3) {
    return (nativeListObject(entry).get("type")?.toString() ?? null) === this.Primitives.FormatInt32Invariant(type3);
  }
};

// dist/core/domains/design-plan/native-app-plan-completion.js
var NativeDesignPlanPublicationPolicy = class {
  static Supports(planner) {
    return planner === NativeDesignPlanAgentTypes.App || planner === NativeDesignPlanAgentTypes.ApprovalWorkflow || planner === NativeDesignPlanAgentTypes.ScheduledWorkflow || planner === NativeDesignPlanAgentTypes.ListWorkflow || planner === NativeDesignPlanAgentTypes.DataList || planner === NativeDesignPlanAgentTypes.DocumentLibrary || planner === NativeDesignPlanAgentTypes.DataReport || planner === NativeDesignPlanAgentTypes.CustomService || planner === NativeDesignPlanAgentTypes.AkAgent;
  }
};
var NativeAppPlanCompletion = class _NativeAppPlanCompletion {
  Query;
  constructor(Query) {
    this.Query = Query;
  }
  static Kind(planner) {
    switch (planner) {
      case NativeDesignPlanAgentTypes.ApprovalWorkflow:
      case NativeDesignPlanAgentTypes.ScheduledWorkflow:
      case NativeDesignPlanAgentTypes.DataList:
      case NativeDesignPlanAgentTypes.DocumentLibrary:
      case NativeDesignPlanAgentTypes.Dashboard:
      case NativeDesignPlanAgentTypes.FormReport:
      case NativeDesignPlanAgentTypes.DataReport:
      case NativeDesignPlanAgentTypes.AkAgent:
      case NativeDesignPlanAgentTypes.Knowledge:
      case NativeDesignPlanAgentTypes.CustomService:
      case NativeDesignPlanAgentTypes.Connection:
      case NativeDesignPlanAgentTypes.ServicePortal:
        return NativeBusinessChatDomains.GetPlanDomain(planner) + "-plan";
      default:
        return null;
    }
  }
  Configuration(declaration) {
    return this.Query.SingleOrDefault(NativeAppSettingsPlanCatalog.All, (domain) => nativeListObject(declaration).Kind === "app-" + (nativeListObject(domain).Section ?? "") + "-plan");
  }
  ValidDeclaration(declaration) {
    const value3 = nativeListObject(declaration), portalOperation = value3.ServicePortalOperation;
    if (portalOperation !== null && (value3.PlannerAgentType !== NativeDesignPlanAgentTypes.ServicePortal || portalOperation !== "create" && portalOperation !== "update" || portalOperation === "create" && value3.TargetRef !== null))
      return false;
    if (value3.DeleteConnection === true && (value3.PlannerAgentType !== NativeDesignPlanAgentTypes.Connection || value3.TargetRef === null || value3.ConnectionType !== null))
      return false;
    if (value3.PlannerAgentType === NativeDesignPlanAgentTypes.Connection && value3.TargetRef === null && value3.ConnectionType === null)
      return false;
    const connectionType = value3.ConnectionType;
    if (connectionType !== null && (connectionType <= 0 || value3.PlannerAgentType !== NativeDesignPlanAgentTypes.Connection || value3.TargetRef !== null))
      return false;
    const resourceKind = NativeBusinessChatDomains.ResolveKind(value3.PlannerAgentType ?? "");
    if ((resourceKind === "knowledge" || resourceKind === "custom-service" || resourceKind === "connection") && value3.TargetRef !== null && value3.TargetRef.Kind !== resourceKind)
      return false;
    if (this.Configuration(value3) !== null) {
      if (value3.PlannerAgentType !== null && value3.PlannerAgentType !== NativeDesignPlanAgentTypes.App)
        return false;
      const configuration2 = value3.Configuration;
      return configuration2 !== null && configuration2.ResourceRefs !== null && !blank9(configuration2.Title) && !blank9(configuration2.Summary) && !blank9(configuration2.Markdown);
    }
    return value3.Configuration === null && value3.PlannerAgentType !== null && _NativeAppPlanCompletion.Kind(value3.PlannerAgentType) === value3.Kind;
  }
  static IsAppChild(tree, node3) {
    return isNativeDesignPlanAppChild(tree, node3);
  }
  static RequiresAgentWorkflowInputs(tree, node3) {
    return node3.PlannerAgentType === NativeDesignPlanAgentTypes.ApprovalWorkflow && anyNativeListSequence(tree.Nodes, (agent) => agent.PlannerAgentType === NativeDesignPlanAgentTypes.AkAgent && anyNativeListSequence(agent.PlanningDependsOn, (id11) => id11 === node3.NodeId));
  }
  static RequiresWorkflowReportSource(tree, node3) {
    if (node3.PlannerAgentType !== NativeDesignPlanAgentTypes.ApprovalWorkflow)
      return false;
    const workflow4 = nativeListObject(node3.Contract), workflowKey = workflow4.WorkflowReportSource?.WorkflowKey ?? workflow4.WorkflowKey;
    return anyNativeListSequence(nativeListObject(tree).Nodes, (report2) => report2.PlannerAgentType === NativeDesignPlanAgentTypes.FormReport && anyNativeListSequence(report2.PlanningDependsOn, (id11) => id11 === node3.NodeId) && (() => {
      const reference = nativeListObject(report2.Contract).ResourceRefs?.find((item3) => item3?.Kind === "workflow");
      return reference === void 0 || reference === null || workflowKey === null || reference.Id?.trim() === workflowKey;
    })());
  }
  static ResolveRequirements(tree, node3, submitted) {
    return resolveNativeAppPlanRequirements(tree, node3, submitted);
  }
};
var blank9 = (value3) => value3 === null || isBuilderWhitespace(value3);
var NativeDesignPlanAgentRequirements = class {
  RevisionId;
  NodeId;
  Instructions;
  IsRevision;
  ContextScope;
  constructor(RevisionId, NodeId, Instructions, IsRevision = false, contextScope = emptyNativeContextScope) {
    this.RevisionId = RevisionId;
    this.NodeId = NodeId;
    this.Instructions = Instructions;
    this.IsRevision = IsRevision;
    this.ContextScope = contextScope;
  }
};
function createNativeDesignPlanAgentRequirementsJsonType(scope) {
  return { kind: "object", name: "Akmii.AIBuilder.Engine.DesignPlans.DesignPlanAgentRequirements", constructorParameters: true, members: [
    { name: "RevisionId", type: { kind: "string" } },
    { name: "NodeId", type: { kind: "string" } },
    { name: "Instructions", type: { kind: "string" } },
    { name: "IsRevision", type: { kind: "boolean" }, defaultValue: false },
    { name: "ContextScope", type: scope, constructorParameter: false, defaultValue: emptyNativeContextScope }
  ] };
}
var NativeAppPlanContinuationState = class {
  RevisionId;
  RootNodeId;
  ChildNodeId;
  constructor(RevisionId, RootNodeId, ChildNodeId) {
    this.RevisionId = RevisionId;
    this.RootNodeId = RootNodeId;
    this.ChildNodeId = ChildNodeId;
  }
};
var nativeAppPlanContinuationStateJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans.AppPlanCompletion+ContinuationState",
  constructorParameters: true,
  members: ["RevisionId", "RootNodeId", "ChildNodeId"].map((name) => ({ name, type: { kind: "string" } }))
};
function createNativeAppPlanInstructionsJsonType(node3, requirement, source3, reference, knowledge, customService, previous) {
  const string47 = { kind: "string" };
  const dependencies = { kind: "object", name: "System.Object", members: [
    { name: "Key", type: string47 },
    { name: "Markdown", type: string47 },
    { name: "Contract", type: nativeListObject(node3.members.find((member8) => member8.name === "Contract")).type }
  ] };
  return { kind: "object", name: "System.Object", members: [
    { name: "Language", type: string47 },
    { name: "Sources", type: { kind: "array", element: source3, collection: "System.Collections.Generic.IReadOnlyList`1" } },
    { name: "targetRef", type: reference },
    { name: "existingKnowledge", type: knowledge },
    { name: "existingCustomService", type: customService },
    { name: "requirements", type: { kind: "array", element: requirement, clrArray: true } },
    { name: "currentNode", type: node3 },
    { name: "applicationPlan", type: string47 },
    { name: "requiresWorkflowReportSource", type: { kind: "boolean" } },
    { name: "requiresAgentWorkflowInputs", type: { kind: "boolean" } },
    { name: "previousPlan", type: previous },
    { name: "changeRequest", type: source3 },
    { name: "dependencies", type: { kind: "array", element: dependencies, clrArray: true } }
  ] };
}

// dist/core/domains/design-plan/native-baseline-context.js
var NativeDesignPlanBaselineFrame = class {
  Baseline;
  Members;
  AkAgent;
  constructor(Baseline, Members, akAgent = null) {
    this.Baseline = Baseline;
    this.Members = Members;
    this.AkAgent = akAgent;
  }
};
var NativeAkAgentBaselineDirectory = class {
  ID;
  Name;
  Type;
  Components;
  constructor(ID, Name, Type, Components) {
    this.ID = ID;
    this.Name = Name;
    this.Type = Type;
    this.Components = Components;
  }
};
var NativeAkAgentBaselineComponent = class {
  Path;
  ID;
  Name;
  Type;
  SubType;
  constructor(Path, ID, Name, Type, SubType) {
    this.Path = Path;
    this.ID = ID;
    this.Name = Name;
    this.Type = Type;
    this.SubType = SubType;
  }
};
var NativeBaselineMember = class {
  Path;
  Kind;
  Count;
  constructor(Path, Kind, Count) {
    this.Path = Path;
    this.Kind = Kind;
    this.Count = Count;
  }
};
var string38 = { kind: "string" };
var integer12 = { kind: "int32" };
var record45 = (name, members2) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans." + name,
  constructorParameters: true,
  members: members2
});
var nativeBaselineMemberJsonType = record45("BaselineMember", [
  { name: "Path", type: string38 },
  { name: "Kind", type: string38 },
  { name: "Count", type: { kind: "int32", nullable: true } }
]);
var nativeAkAgentBaselineComponentJsonType = record45("AkAgentBaselineComponent", [
  { name: "Path", type: string38 },
  { name: "ID", type: string38 },
  { name: "Name", type: string38 },
  { name: "Type", type: integer12 },
  { name: "SubType", type: integer12 }
]);
var nativeAkAgentBaselineDirectoryJsonType = record45("AkAgentBaselineDirectory", [
  { name: "ID", type: string38 },
  { name: "Name", type: string38 },
  { name: "Type", type: integer12 },
  { name: "Components", type: { kind: "array", element: nativeAkAgentBaselineComponentJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } }
]);
function createNativeDesignPlanBaselineFrameJsonType(baseline) {
  return record45("DesignPlanBaselineFrame", [
    { name: "Baseline", type: baseline },
    { name: "Members", type: { kind: "array", element: nativeBaselineMemberJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
    { name: "AkAgent", type: nativeAkAgentBaselineDirectoryJsonType, ignore: "null", constructorParameter: false }
  ]);
}
var NativeDesignPlanBaselineContextCore = class {
  static FrameKind = "planning.resource-baseline";
  static NodeName(properties3) {
    if (properties3.valueKind !== "Object")
      return null;
    const name = properties3.tryGetProperty("name");
    return name?.valueKind === "String" ? name.getString() : null;
  }
  static Text(value3, property7) {
    if (value3.valueKind !== "Object")
      return null;
    const member8 = value3.tryGetProperty(property7);
    return member8?.valueKind === "String" ? member8.getString() : null;
  }
  static Number(value3, property7, primitive) {
    if (value3.valueKind !== "Object")
      return 0;
    const member8 = value3.tryGetProperty(property7);
    if (member8?.valueKind !== "Number")
      return 0;
    const parsed = primitive.TryGetInt32(member8);
    return parsed.Success ? parsed.Value : 0;
  }
  static Members(value3, path) {
    if (value3.valueKind === "Object")
      return Array.from(value3.enumerateObject(), (property7) => new NativeBaselineMember((path ?? "") + "/" + this.Escape(property7.name), property7.value.valueKind, property7.value.valueKind === "Array" ? property7.value.getArrayLength() : null));
    return [new NativeBaselineMember(path, value3.valueKind, value3.valueKind === "Array" ? value3.getArrayLength() : null)];
  }
  static Escape(name) {
    return name.replaceAll("~", "~0").replaceAll("/", "~1");
  }
};

// dist/core/domains/app/native-shared-settings-models.js
var createNativeAppGroupDefinition = (values3 = {}) => ({ ID: 0n, Code: null, Name: "", Description: null, ...values3 });
var createNativeAppMetadataCategoryDefinition = (values3 = {}) => ({ CategoryID: 0n, Name: "", Code: null, Description: null, Ext: null, Status: 0, Metadatas: [], ...values3 });
var createNativeAppMetadataItemDefinition = (values3 = {}) => ({ ID: 0n, ParentID: 0n, Name: "", Description: null, Code: null, Ext: null, Status: 0, Order: 0, ...values3 });
var createNativeAppTagCategoryDefinition = (values3 = {}) => ({ ID: 0n, Name: "", Description: null, Ext: null, Status: 0, Tags: [], ...values3 });
var createNativeAppTagDefinition = (values3 = {}) => ({ TagID: 0n, TagName: "", Ext: null, Status: 0, TargetTagIDs: [], ...values3 });
var text25 = { kind: "string" };
var long4 = { kind: "int64", longString: true };
var integer13 = { kind: "int32" };
var element15 = { kind: "json-element", nullable: true };
var record46 = (name, members2) => ({ kind: "object", name: "Akmii.AIBuilder.Engine.HostServices." + name, members: members2 });
var nativeAppGroupDefinitionJsonType = record46("AppGroupDefinition", [
  { name: "ID", type: long4 },
  { name: "Code", type: text25 },
  { name: "Name", type: text25, defaultValue: "" },
  { name: "Description", type: text25 }
]);
var nativeAppMetadataItemDefinitionJsonType = record46("AppMetadataItemDefinition", [
  { name: "ID", type: long4 },
  { name: "ParentID", type: long4 },
  { name: "Name", type: text25, defaultValue: "" },
  { name: "Description", type: text25 },
  { name: "Code", type: text25 },
  { name: "Ext", type: text25 },
  { name: "Status", type: integer13 },
  { name: "Order", type: integer13 }
]);
var nativeAppMetadataCategoryDefinitionJsonType = record46("AppMetadataCategoryDefinition", [
  { name: "CategoryID", type: long4 },
  { name: "Name", type: text25, defaultValue: "" },
  { name: "Code", type: text25 },
  { name: "Description", type: text25 },
  { name: "Ext", type: text25 },
  { name: "Status", type: integer13 },
  { name: "Metadatas", type: { kind: "array", element: nativeAppMetadataItemDefinitionJsonType }, defaultValue: [] }
]);
var nativeAppTagDefinitionJsonType = record46("AppTagDefinition", [
  { name: "TagID", type: long4 },
  { name: "TagName", type: text25, defaultValue: "" },
  { name: "Ext", type: element15 },
  { name: "Status", type: integer13 },
  { name: "TargetTagIDs", type: { kind: "array", element: { kind: "int64" } }, defaultValue: [], numberHandling: 3 }
]);
var nativeAppTagCategoryDefinitionJsonType = record46("AppTagCategoryDefinition", [
  { name: "ID", type: long4 },
  { name: "Name", type: text25, defaultValue: "" },
  { name: "Description", type: text25 },
  { name: "Ext", type: element15 },
  { name: "Status", type: integer13 },
  { name: "Tags", type: { kind: "array", element: nativeAppTagDefinitionJsonType }, defaultValue: [] }
]);

// dist/core/domains/app/native-settings-batch-changes.js
var NativeAppUserGroupsChanges = class {
  Groups;
  constructor(Groups = null) {
    this.Groups = Groups;
  }
};
var NativeAppGroupChange = class {
  Ref;
  Id;
  Name;
  Description;
  constructor(Ref = null, Id = null, Name = null, Description = null) {
    this.Ref = Ref;
    this.Id = Id;
    this.Name = Name;
    this.Description = Description;
  }
};
var NativeAppMetadataChanges = class {
  Categories;
  constructor(Categories = null) {
    this.Categories = Categories;
  }
};
var NativeAppMetadataCategoryChange = class {
  Id;
  Name;
  Description;
  Code;
  Enabled;
  Items;
  constructor(values3 = {}) {
    this.Id = values3.Id ?? null;
    this.Name = values3.Name ?? null;
    this.Description = values3.Description ?? null;
    this.Code = values3.Code ?? null;
    this.Enabled = values3.Enabled ?? null;
    this.Items = values3.Items ?? null;
  }
};
var NativeAppMetadataItemChange = class {
  Order;
  Id;
  Name;
  Description;
  Code;
  Enabled;
  Ext;
  Children;
  constructor(values3 = {}) {
    this.Order = values3.Order ?? null;
    this.Id = values3.Id ?? null;
    this.Name = values3.Name ?? null;
    this.Description = values3.Description ?? null;
    this.Code = values3.Code ?? null;
    this.Enabled = values3.Enabled ?? null;
    this.Ext = values3.Ext ?? null;
    this.Children = values3.Children ?? null;
  }
};
var NativeAppTagsChanges = class {
  Categories;
  constructor(Categories = null) {
    this.Categories = Categories;
  }
};
var NativeAppTagCategoryChange = class {
  Id;
  Name;
  Description;
  Enabled;
  Extension;
  Tags;
  constructor(values3 = {}) {
    this.Id = values3.Id ?? null;
    this.Name = values3.Name ?? null;
    this.Description = values3.Description ?? null;
    this.Enabled = values3.Enabled ?? null;
    this.Extension = values3.Extension ?? new NativeJsonElement();
    this.Tags = values3.Tags ?? null;
  }
};
var NativeAppTagChange = class {
  Id;
  Name;
  constructor(Id = null, Name = null) {
    this.Id = Id;
    this.Name = Name;
  }
};
var text26 = { kind: "string" };
var boolean15 = { kind: "boolean", nullable: true };
var member7 = (name, jsonName, type3 = text26) => ({ name, jsonName, type: type3 });
var record47 = (name, members2) => ({ kind: "object", name: "Akmii.AIBuilder.Engine.Context." + name, disallow: true, members: members2 });
var extension2 = { name: "Extension", jsonName: "extension", type: { kind: "json-element" }, ignore: "default" };
var metadataExt = { ...member7("Ext", "ext"), ignore: "default" };
var nativeAppGroupChangeJsonType = record47("AppGroupChange", [member7("Ref", "ref"), member7("Id", "id"), member7("Name", "name"), member7("Description", "description")]);
var nativeAppUserGroupsChangesJsonType = record47("AppUserGroupsChanges", [{ ...member7("Groups", "groups", { kind: "array", element: nativeAppGroupChangeJsonType }), required: true }]);
var nativeAppMetadataItemChangeJsonType = record47("AppMetadataItemChange", []);
nativeAppMetadataItemChangeJsonType.members = [
  member7("Order", "order", { kind: "int32", nullable: true }),
  member7("Id", "id"),
  member7("Name", "name"),
  member7("Description", "description"),
  member7("Code", "code"),
  member7("Enabled", "enabled", boolean15),
  metadataExt,
  member7("Children", "children", { kind: "array", element: nativeAppMetadataItemChangeJsonType })
];
var nativeAppMetadataCategoryChangeJsonType = record47("AppMetadataCategoryChange", [
  member7("Id", "id"),
  member7("Name", "name"),
  member7("Description", "description"),
  member7("Code", "code"),
  member7("Enabled", "enabled", boolean15),
  member7("Items", "items", { kind: "array", element: nativeAppMetadataItemChangeJsonType })
]);
var nativeAppMetadataChangesJsonType = record47("AppMetadataChanges", [{ ...member7("Categories", "categories", { kind: "array", element: nativeAppMetadataCategoryChangeJsonType }), required: true }]);
var nativeAppTagChangeJsonType = record47("AppTagChange", [member7("Id", "id"), member7("Name", "name")]);
var nativeAppTagCategoryChangeJsonType = record47("AppTagCategoryChange", [
  member7("Id", "id"),
  member7("Name", "name"),
  member7("Description", "description"),
  member7("Enabled", "enabled", boolean15),
  extension2,
  member7("Tags", "tags", { kind: "array", element: nativeAppTagChangeJsonType })
]);
var nativeAppTagsChangesJsonType = record47("AppTagsChanges", [{ ...member7("Categories", "categories", { kind: "array", element: nativeAppTagCategoryChangeJsonType }), required: true }]);

// dist/core/domains/app/native-shared-settings-batch.js
var NativeAppSettingsInputException = class extends NativeChildRuntimeError {
  Path;
  constructor(Path, message2) {
    super("ArgumentException", message2);
    this.Path = Path;
  }
};
var NativeAppSettingsRecordBinding = class {
  InputPath;
  Id;
  Created;
  CategoryId;
  ParentId;
  Ref;
  Name;
  constructor(InputPath, Id, Created, CategoryId = null, ParentId = null, Ref = null, Name = null) {
    this.InputPath = InputPath;
    this.Id = Id;
    this.Created = Created;
    this.CategoryId = CategoryId;
    this.ParentId = ParentId;
    this.Ref = Ref;
    this.Name = Name;
  }
};
var NativeAppSettingsBatchResult = class {
  Records;
  Bindings;
  constructor(Records, Bindings) {
    this.Records = Records;
    this.Bindings = Bindings;
  }
};
var NativeAppSharedSettingsBatch = class _NativeAppSharedSettingsBatch {
  Primitives;
  static MaxRecords = 200;
  static MaxMetadataDepth = 8;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Groups(existing, changes, nextId) {
    const batch = new Batch(nextId, mapNativeListSequence(existing, (record51) => nativeListObject(record51).ID), this.Primitives);
    batch.RequireItems(nativeListObject(changes).Groups, "$.data.groups");
    const records2 = [...nativeListEnumerable(existing)];
    for (let index3 = 0; index3 < nativeListObject(changes.Groups).length; index3++) {
      const change = nativeListObject(nativeListObject(changes.Groups)[index3]), path = `$.data.groups[${this.Primitives.FormatCurrentCultureInt32(index3)}]`, id11 = batch.Identity(change.Id, path);
      const old = this.Primitives.Query.SingleOrDefault(existing, (record51) => nativeListObject(record51).ID === id11);
      batch.RequireExisting(change.Id, old, path);
      this.ValidateFields(change.Name, change.Description, change.Id === null, path);
      this.RequireChange(change.Name !== null || change.Description !== null, path);
      const initial = old ?? createNativeAppGroupDefinition({ ID: id11, Code: this.Primitives.GuidNewGuidToString() });
      const updated = { ...initial, Name: change.Name ?? nativeListObject(old).Name, Description: change.Description ?? old?.Description ?? null };
      if (old === null)
        records2.push(updated);
      else
        this.Primitives.SetRecordItem(records2, this.Primitives.IndexOfRecord(records2, old), updated);
      batch.Bind(path, id11, change.Id === null);
    }
    const bindings = batch.Bindings.map((binding3, index3) => new NativeAppSettingsRecordBinding(binding3.InputPath, binding3.Id, binding3.Created, binding3.CategoryId, binding3.ParentId, nativeListObject(nativeListObject(changes.Groups)[index3]).Ref, nativeListObject(singleNativeListSequence(records2, (record51) => this.Primitives.FormatInt64Invariant(nativeListObject(record51).ID) === binding3.Id)).Name));
    const refs2 = /* @__PURE__ */ new Map();
    for (const binding3 of bindings)
      if (binding3.Ref !== null)
        refs2.set(binding3.Ref, (refs2.get(binding3.Ref) ?? 0) + 1);
    for (const count5 of refs2.values())
      if (count5 > 1)
        throw new NativeAppSettingsInputException("$.data.groups", "Group resource refs must be unique.");
    return new NativeAppSettingsBatchResult(records2, bindings);
  }
  Metadata(existing, changes, nextId) {
    const categories2 = mapNativeListSequence(existing, (record51) => nativeListObject(record51).CategoryID), descendants = mapNativeListSequence(existing, (record51) => mapNativeListSequence(nativeListObject(record51).Metadatas, (item3) => nativeListObject(item3).ID));
    const batch = new Batch(nextId, (function* () {
      yield* categories2;
      for (const children3 of descendants)
        yield* children3;
    })(), this.Primitives);
    batch.RequireItems(nativeListObject(changes).Categories, "$.data.categories");
    const records2 = [...nativeListEnumerable(existing)];
    for (let index3 = 0; index3 < nativeListObject(changes.Categories).length; index3++) {
      const change = nativeListObject(nativeListObject(changes.Categories)[index3]), path = `$.data.categories[${this.Primitives.FormatCurrentCultureInt32(index3)}]`, id11 = batch.Identity(change.Id, path);
      const old = this.Primitives.Query.SingleOrDefault(existing, (record51) => nativeListObject(record51).CategoryID === id11);
      batch.RequireExisting(change.Id, old, path);
      this.ValidateFields(change.Name, change.Description, change.Id === null, path);
      this.ValidateCode(change.Code, old?.Code ?? null, change.Id === null, path);
      this.RequireChange(change.Name !== null || change.Description !== null || change.Code !== null || change.Enabled !== null || change.Items !== null && change.Items.length > 0, path);
      const items = [...old?.Metadatas ?? []];
      const include = (children3, parent, arrayPath, depth) => {
        if (nativeListObject(children3).length === 0)
          return;
        if (depth > _NativeAppSharedSettingsBatch.MaxMetadataDepth)
          throw new NativeAppSettingsInputException(arrayPath, `Metadata depth must not exceed ${this.Primitives.FormatCurrentCultureInt32(_NativeAppSharedSettingsBatch.MaxMetadataDepth)}.`);
        for (let childIndex = 0; childIndex < nativeListObject(children3).length; childIndex++) {
          const item3 = nativeListObject(nativeListObject(children3)[childIndex]), itemPath = `${arrayPath}[${this.Primitives.FormatCurrentCultureInt32(childIndex)}]`, itemId = batch.Identity(item3.Id, itemPath);
          const previous = old === null ? null : this.Primitives.Query.SingleOrDefault(old.Metadatas, (record51) => nativeListObject(record51).ID === itemId);
          batch.RequireExisting(item3.Id, previous, itemPath);
          if (previous !== null && previous.ParentID !== parent)
            throw new NativeAppSettingsInputException(itemPath, "Existing metadata cannot move to another parent.");
          this.ValidateFields(item3.Name, item3.Description, item3.Id === null, itemPath);
          this.ValidateCode(item3.Code, previous?.Code ?? null, item3.Id === null, itemPath);
          if (item3.Order !== null && item3.Order < 0)
            throw new NativeAppSettingsInputException(itemPath + ".order", "Order must be at least 0.");
          this.RequireChange(item3.Name !== null || item3.Description !== null || item3.Code !== null || item3.Enabled !== null || item3.Order !== null || item3.Ext !== null || item3.Children !== null && item3.Children.length > 0, itemPath);
          const initial2 = previous ?? createNativeAppMetadataItemDefinition({ ID: itemId, ParentID: parent, Status: 1 });
          const updatedItem = {
            ...initial2,
            Name: item3.Name ?? nativeListObject(previous).Name,
            Description: item3.Description ?? previous?.Description ?? null,
            Code: item3.Code ?? previous?.Code ?? null,
            Status: this.Status(item3.Enabled, previous?.Status ?? null),
            Order: item3.Order ?? previous?.Order ?? 0,
            Ext: item3.Ext ?? previous?.Ext ?? null
          };
          if (previous === null)
            items.push(updatedItem);
          else
            this.Primitives.SetRecordItem(items, this.Primitives.IndexOfRecord(items, previous), updatedItem);
          batch.Bind(itemPath, itemId, item3.Id === null, id11, parent);
          if (item3.Children !== null)
            include(item3.Children, itemId, itemPath + ".children", depth + 1);
        }
      };
      if (change.Items !== null)
        include(change.Items, id11, path + ".items", 1);
      const initial = old ?? createNativeAppMetadataCategoryDefinition({ CategoryID: id11, Status: 1 });
      const updated = {
        ...initial,
        Name: change.Name ?? nativeListObject(old).Name,
        Description: change.Description ?? old?.Description ?? null,
        Code: change.Code ?? old?.Code ?? null,
        Status: this.Status(change.Enabled, old?.Status ?? null),
        Metadatas: items
      };
      if (old === null)
        records2.push(updated);
      else
        this.Primitives.SetRecordItem(records2, this.Primitives.IndexOfRecord(records2, old), updated);
      batch.Bind(path, id11, change.Id === null);
    }
    return new NativeAppSettingsBatchResult(records2, batch.Bindings);
  }
  Tags(existing, changes, nextId) {
    const categories2 = mapNativeListSequence(existing, (record51) => nativeListObject(record51).ID), descendants = mapNativeListSequence(existing, (record51) => mapNativeListSequence(nativeListObject(record51).Tags, (tag) => nativeListObject(tag).TagID));
    const batch = new Batch(nextId, (function* () {
      yield* categories2;
      for (const children3 of descendants)
        yield* children3;
    })(), this.Primitives);
    batch.RequireItems(nativeListObject(changes).Categories, "$.data.categories");
    const records2 = [...nativeListEnumerable(existing)];
    for (let index3 = 0; index3 < nativeListObject(changes.Categories).length; index3++) {
      const change = nativeListObject(nativeListObject(changes.Categories)[index3]), path = `$.data.categories[${this.Primitives.FormatCurrentCultureInt32(index3)}]`;
      if (change.Id === "0")
        throw new NativeAppSettingsInputException(path + ".id", "Writing default tag category 0 is not supported.");
      const id11 = batch.Identity(change.Id, path), old = this.Primitives.Query.SingleOrDefault(existing, (record51) => nativeListObject(record51).ID === id11);
      batch.RequireExisting(change.Id, old, path);
      this.ValidateFields(change.Name, change.Description, change.Id === null, path);
      this.RequireChange(change.Name !== null || change.Description !== null || change.Enabled !== null || change.Extension.valueKind !== "Undefined" || change.Tags !== null && change.Tags.length > 0, path);
      const tags = [...old?.Tags ?? []];
      if (change.Tags !== null)
        for (let tagIndex = 0; tagIndex < change.Tags.length; tagIndex++) {
          const tag = nativeListObject(change.Tags[tagIndex]), tagPath = `${path}.tags[${this.Primitives.FormatCurrentCultureInt32(tagIndex)}]`, tagId = batch.Identity(tag.Id, tagPath);
          const previous = old === null ? null : this.Primitives.Query.SingleOrDefault(old.Tags, (record51) => nativeListObject(record51).TagID === tagId);
          batch.RequireExisting(tag.Id, previous, tagPath);
          this.ValidateFields(tag.Name, null, tag.Id === null, tagPath);
          this.RequireChange(tag.Name !== null, tagPath);
          const initial2 = previous ?? createNativeAppTagDefinition({ TagID: tagId, Status: 1 }), updatedTag = { ...initial2, TagName: tag.Name ?? nativeListObject(previous).TagName };
          if (previous === null)
            tags.push(updatedTag);
          else
            this.Primitives.SetRecordItem(tags, this.Primitives.IndexOfRecord(tags, previous), updatedTag);
          batch.Bind(tagPath, tagId, tag.Id === null, id11);
        }
      const initial = old ?? createNativeAppTagCategoryDefinition({ ID: id11, Status: 1 }), updated = {
        ...initial,
        Name: change.Name ?? nativeListObject(old).Name,
        Description: change.Description ?? old?.Description ?? null,
        Status: this.Status(change.Enabled, old?.Status ?? null),
        Ext: this.Extension(change.Extension, old?.Ext ?? null),
        Tags: tags
      };
      if (old === null)
        records2.push(updated);
      else
        this.Primitives.SetRecordItem(records2, this.Primitives.IndexOfRecord(records2, old), updated);
      batch.Bind(path, id11, change.Id === null);
    }
    return new NativeAppSettingsBatchResult(records2, batch.Bindings);
  }
  Status(enabled, previous) {
    return enabled === null ? previous ?? 1 : enabled ? 1 : 0;
  }
  Extension(change, previous) {
    return change.valueKind === "Undefined" ? previous : change.clone();
  }
  RequireChange(changed3, path) {
    if (!changed3)
      throw new NativeAppSettingsInputException(path, "Supply at least one changed field or child record.");
  }
  ValidateFields(name, description, create, path) {
    if ((create || name !== null) && (name === null || isBuilderWhitespace(name)))
      throw new NativeAppSettingsInputException(path + ".name", "A nonempty name is required.");
    if (description !== null && description.length > 200)
      throw new NativeAppSettingsInputException(path + ".description", "Description must not exceed 200 characters.");
  }
  ValidateCode(code, previous, create, path) {
    if ((create || code !== null) && (code === null || code.length === 0 || code.length > 50 || !this.Primitives.RegexIsMatch(code, "^[A-Za-z0-9_-]+$", "CultureInvariant", 50)))
      throw new NativeAppSettingsInputException(path + ".code", "Metadata requires a code of 1 to 50 letters, digits, underscores or hyphens.");
    if (!create && code !== null && code !== previous)
      throw new NativeAppSettingsInputException(path + ".code", "An existing metadata code cannot change.");
  }
};
var Batch = class {
  nextId;
  p;
  allocated;
  supplied = /* @__PURE__ */ new Set();
  count = 0;
  Bindings = [];
  constructor(nextId, existingIds, p) {
    this.nextId = nextId;
    this.p = p;
    this.allocated = new Set(nativeListEnumerable(existingIds));
  }
  RequireItems(items, path) {
    if (nativeListObject(items).length === 0)
      throw new NativeAppSettingsInputException(path, "The batch must contain at least one record.");
    if (nativeListObject(items).length > NativeAppSharedSettingsBatch.MaxRecords)
      throw new NativeAppSettingsInputException(path, `A batch may contain at most ${this.p.FormatCurrentCultureInt32(NativeAppSharedSettingsBatch.MaxRecords)} records.`);
  }
  Identity(supplied, path) {
    if (++this.count > NativeAppSharedSettingsBatch.MaxRecords)
      throw new NativeAppSettingsInputException(path, `A batch may contain at most ${this.p.FormatCurrentCultureInt32(NativeAppSharedSettingsBatch.MaxRecords)} records, including nested records.`);
    if (supplied !== null) {
      const parsed = this.p.TryParseInt64InvariantNone(supplied);
      if (!parsed.Success || parsed.Value <= 0n || supplied !== this.Id(parsed.Value))
        throw new NativeAppSettingsInputException(path + ".id", "Use an existing positive record ID without leading zeros.");
      if (this.supplied.has(parsed.Value))
        throw new NativeAppSettingsInputException(path + ".id", "The same ID appears more than once in this batch.");
      this.supplied.add(parsed.Value);
      return parsed.Value;
    }
    const generated = nativeListObject(this.nextId)();
    if (generated <= 0n || this.allocated.has(generated))
      invalid41();
    this.allocated.add(generated);
    if (this.supplied.has(generated))
      invalid41();
    this.supplied.add(generated);
    return generated;
  }
  RequireExisting(supplied, record51, path) {
    if (supplied !== null && record51 === null)
      throw new NativeAppSettingsInputException(path + ".id", "The existing record is unavailable at this location; records cannot move between categories.");
  }
  Bind(path, id11, created, category3 = null, parent = null) {
    this.Bindings.push(new NativeAppSettingsRecordBinding(path, this.Id(id11), created, category3 === null ? null : this.Id(category3), parent === null ? null : this.Id(parent)));
  }
  Id(id11) {
    return this.p.FormatInt64Invariant(id11);
  }
};
function invalid41() {
  throw new NativeChildRuntimeError("InvalidDataException", "The ID generator returned an invalid or duplicate settings record ID.");
}
var text27 = { kind: "string" };
var nativeAppSettingsRecordBindingJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.App.AppSettingsRecordBinding",
  constructorParameters: true,
  members: [{ name: "InputPath", type: text27 }, { name: "Id", type: text27 }, { name: "Created", type: { kind: "boolean" } }, ...["CategoryId", "ParentId", "Ref", "Name"].map((name) => ({ name, type: text27 }))]
};
var createNativeAppSettingsBatchResultJsonType = (recordType) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.App.AppSettingsBatchResult`1",
  constructorParameters: true,
  members: [{ name: "Records", type: { kind: "array", element: recordType } }, { name: "Bindings", type: { kind: "array", element: nativeAppSettingsRecordBindingJsonType } }]
});
export { NativeAppGroupChange, createNativeAppGroupDefinition, NativeAppUserGroupsChanges, nativeBusinessResourceOperationId, NativeResourcePermissionChanges, nativeAppPublishRequestsEqual, NativeAppConfigurationSupport, NativeAppSettingsInputException, NativeConnectionConfigSchema, NativeConnectionSaveVerificationCore, NativeDesignPlanPublicationPolicy, nativeAppGroupDefinitionJsonType, nativeAppMetadataCategoryDefinitionJsonType, nativeAppTagCategoryDefinitionJsonType, NativeServicePortalResourcesContract, NativeResourcePublicationOutcome, createNativeResourcePublicationOutcomeJsonType, NativeBusinessResourceExecutionCore, equivalentNativeBusinessResourceDefinitions, NativeSharedResourceExecutionCore, NativeCopilotDeploymentExecutionCore, nativeDesignPlanNestedWorkflowResultEquals, NativeDataListWorkflowExecutionCore, NativeDesignPlanExecutionFrame, nativeDesignPlanExecutionFrameJsonType, readNativeDesignPlanExecutionFrame, writeNativeDesignPlanExecutionFrame, NativeServicePortalSettingsContract, NativeServicePortalListFormsPatch, NativeServicePortalFormPatch, NativeServicePortalOpenOptions, NativeServicePortalPermissionViews, NativeServicePortalPermissionPatch, nativeServicePortalOpenOptionsJsonType, nativeServicePortalFormPatchJsonType, nativeServicePortalListFormsPatchJsonType, nativeServicePortalPermissionViewsJsonType, nativeServicePortalPermissionPatchJsonType, NativeServicePortalListAccessContract, NativeBusinessResourcePublicationCore, NativeConnectionValidationErrors, NativeConnectionAssembly, NativeConnectionConfigurationException, NativeConnectionConfigurationBuilderCore, NativeDashboardDelegationContinuationState, nativeDashboardDelegationContinuationStateJsonType, readNativeDashboardDelegationContinuationState, writeNativeDashboardDelegationContinuationState, nativePermissionApplyStatusClrValues, equivalentNativeResourcePermissionConfigurations, NativeDataListObjectWrite, NativeDataListObjectReceipt, NativeDataListSampleRecord, NativeDataListSampleBatch, NativeDataListFieldChanges, NativeDataListWriteDefinition, NativeAppRecordedError, NativeAppToolResultPayload, NativeAppExecutionBlocker, nativeAppRecordedErrorJsonType, nativeAppToolResultPayloadJsonType, nativeAppExecutionBlockerJsonType, readNativeAppToolResultPayload, readNativeAppDelegationPlanRef, nativeApprovedApplicationJsonType, writeNativeApprovedApplication, NativeOriginalImageInfo, NativeImageFileFacts, NativeServicePortalSummary, nativeServicePortalSummaryJsonType, NativeServicePortalSaveVerification, NativeServicePortalResourceUpdate, NativeAppPlanCompletion, NativeDesignPlanAgentRequirements, createNativeDesignPlanAgentRequirementsJsonType, NativeAppPlanContinuationState, nativeAppPlanContinuationStateJsonType, createNativeAppPlanInstructionsJsonType, NativeDesignPlanBaselineFrame, NativeAkAgentBaselineDirectory, NativeAkAgentBaselineComponent, NativeBaselineMember, nativeBaselineMemberJsonType, nativeAkAgentBaselineComponentJsonType, nativeAkAgentBaselineDirectoryJsonType, createNativeDesignPlanBaselineFrameJsonType, NativeDesignPlanBaselineContextCore, createNativeAppMetadataCategoryDefinition, createNativeAppMetadataItemDefinition, createNativeAppTagCategoryDefinition, createNativeAppTagDefinition, nativeAppMetadataItemDefinitionJsonType, nativeAppTagDefinitionJsonType, NativeAppMetadataChanges, NativeAppMetadataCategoryChange, NativeAppMetadataItemChange, NativeAppTagsChanges, NativeAppTagCategoryChange, NativeAppTagChange, nativeAppGroupChangeJsonType, nativeAppUserGroupsChangesJsonType, nativeAppMetadataItemChangeJsonType, nativeAppMetadataCategoryChangeJsonType, nativeAppMetadataChangesJsonType, nativeAppTagChangeJsonType, nativeAppTagCategoryChangeJsonType, nativeAppTagsChangesJsonType, NativeAppSettingsRecordBinding, NativeAppSettingsBatchResult, NativeAppSharedSettingsBatch, nativeAppSettingsRecordBindingJsonType, createNativeAppSettingsBatchResultJsonType };
