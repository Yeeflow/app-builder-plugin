import "./chunk-MILB6EIB-part13.js";
import { deepFreeze, isBuilderWhitespace, requireFixedResource, ordinalIgnoreCaseKey, requireFixedResources, object, requireValue, trimBuilderWhitespace, assertJson, ProtocolError, canonicalJson, int64, NativeJsonValueError, contentDigest, nativeRegex } from "./chunk-MILB6EIB-part0.js";
import { compileNativeJsonSchema, validateDataReportSourceSuccessors, validateCompleteDataReportGraph, DataReportValidationError, createCompleteDataReportFields, validateCompleteDataReportBackingFields, createReportListInfo, compileJsonSchema, compileNativeJsonSchemaRaw, FormReportValidationError, normalizeFormReportFilterKeys, normalizeFormReportSystemSettings, normalizeFormReportSourceSettings, createCompleteFormReportFields, JsonSchemaValidationError } from "./chunk-MILB6EIB-part3.js";
import { APP_SETTINGS_INPUT_REQUIREMENTS, tryParseNativeCurrentCultureInt32 } from "./chunk-MILB6EIB-part13.js";
import { workflowExpressionReferenceKey, workflowExpressionHtmlEncode, serializeWorkflowExpressionReference } from "./chunk-MILB6EIB-part8.js";
import { prepareCompleteDataReportSchedule, layoutCompleteDataReportGraph, validateCustomCode } from "./chunk-MILB6EIB-part11.js";
import { NativeJsonDomValue, NativeJsonDomArray, NativeJsonDomObject, NativeJsonDomNode, nativeJsonDomTypes, readFormPropertyResource } from "./chunk-MILB6EIB-part7.js";
import { getNativeSchemaListDetails, getNativeSchemaLeafIssues, maxPermissionPrincipals, permissionArgument, permissionBlank, positivePermissionID, allPermissionIdentityID, permissionPrincipalKey, PermissionDataError, validatePermissionConfiguration, validatePermissionPrincipal, validateComponentPermissionTarget, sameComponentPermissionTarget } from "./chunk-MILB6EIB-part2.js";
import { deserializeNativeJson, serializeNativeJson, resolveNativeJsonSerializerPolicy, canonicalFormControlType, requireFormMutation, hasNativeFormText, formPointerGet, formPointerRemove, trimNativeFormText, formPointerSet, findFormControl, FormMutationError, prepareLegacyFormControlForEdit, validateCompactFormProperty } from "./chunk-MILB6EIB-part6.js";
import { evaluateNativeWorkflowVariableSchema } from "./chunk-MILB6EIB-part5.js";


// dist/core/domains/app/groups.js
var AppGroupInputError = class extends Error {
  path;
  constructor(path, message2) {
    super(message2);
    this.path = path;
  }
};
var PORTAL_ALL_USERS_GROUP = deepFreeze({ ID: "999999", Code: "portal_all_users", Name: "All Users" });
var isDefaultPortalGroup = (id11) => id11 === "0" || id11 === PORTAL_ALL_USERS_GROUP.ID;
var normalizeDefaultPortalGroupId = (id11) => id11 === "0" ? PORTAL_ALL_USERS_GROUP.ID : id11;
var positiveId = (value3) => /^[1-9][0-9]*$/.test(value3) && BigInt(value3) <= 9223372036854775807n && String(BigInt(value3)) === value3;
var blank5 = (value3) => value3 == null || isBuilderWhitespace(value3);
var same18 = (a, b) => {
  if (a === b)
    return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b))
    return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key2) => Object.hasOwn(b, key2) && same18(a[key2], b[key2]));
};
function buildCompleteAppGroups(existing, changes, allocator) {
  if (!changes.length)
    throw new AppGroupInputError("$.data.groups", "The batch must contain at least one record.");
  if (changes.length > 200)
    throw new AppGroupInputError("$.data.groups", "A batch may contain at most 200 records.");
  const allocated = new Set(existing.map((record51) => record51.ID)), supplied = /* @__PURE__ */ new Set(), records2 = structuredClone([...existing]), bindings = [];
  for (const [index3, change] of changes.entries()) {
    const path = `$.data.groups[${index3}]`;
    let id11;
    if (change.id != null) {
      id11 = change.id;
      if (!positiveId(id11))
        throw new AppGroupInputError(path + ".id", "Use an existing positive record ID without leading zeros.");
      if (supplied.has(id11))
        throw new AppGroupInputError(path + ".id", "The same ID appears more than once in this batch.");
      supplied.add(id11);
    } else {
      id11 = allocator.nextId();
      if (!positiveId(id11) || allocated.has(id11) || supplied.has(id11))
        throw new Error("The ID generator returned an invalid or duplicate settings record ID.");
      allocated.add(id11);
      supplied.add(id11);
    }
    const matching = existing.filter((record51) => record51.ID === id11);
    if (matching.length > 1)
      throw new Error("Sequence contains more than one matching element");
    const old = matching[0];
    if (change.id != null && !old)
      throw new AppGroupInputError(path + ".id", "The existing record is unavailable at this location; records cannot move between categories.");
    if ((change.id == null || change.name != null) && blank5(change.name))
      throw new AppGroupInputError(path + ".name", "A nonempty name is required.");
    if ((change.description?.length ?? 0) > 200)
      throw new AppGroupInputError(path + ".description", "Description must not exceed 200 characters.");
    if (change.name == null && change.description == null)
      throw new AppGroupInputError(path, "Supply at least one changed field or child record.");
    let code = old?.Code ?? null;
    if (!old) {
      code = allocator.nextGuid();
      if (code.length !== 36 || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(code))
        throw new Error("The GUID allocator must return a valid D-format GUID.");
    }
    const updated = { ID: id11, Name: change.name ?? old.Name };
    if (code != null)
      updated.Code = code;
    const description = change.description ?? old?.Description;
    if (description != null)
      updated.Description = description;
    if (!old)
      records2.push(updated);
    else
      records2[existing.indexOf(old)] = updated;
    bindings.push({ InputPath: path, Id: id11, Created: change.id == null, ...change.ref == null ? {} : { Ref: change.ref }, Name: updated.Name });
  }
  const refs2 = bindings.flatMap((binding3) => binding3.Ref == null ? [] : [binding3.Ref]);
  if (new Set(refs2).size !== refs2.length)
    throw new AppGroupInputError("$.data.groups", "Group resource refs must be unique.");
  return deepFreeze({ Records: records2, Bindings: bindings });
}
function validateCompleteAppGroupRecords(records2, resources3) {
  const schema4 = JSON.parse(requireFixedResource(resources3, "schemas/app/user-groups/schema.json", "Schema").content);
  const result3 = compileNativeJsonSchema(schema4).evaluateList({ Groups: records2 });
  if (!result3.valid) {
    const issues = [...new Set(result3.diagnostics.flatMap((detail) => Object.values(detail.errors).map((message2) => `${detail.path}: ${message2}`)))].slice(0, 8);
    throw new Error("Application data Schema: " + issues.join("; "));
  }
  if (records2.some((record51) => !positiveId(record51.ID)) || new Set(records2.map((record51) => record51.ID)).size !== records2.length)
    throw new Error("Resource IDs are duplicated or outside the supported range.");
}
function completeAppGroupsEquivalent(current, prepared) {
  const sort = (records2) => [...records2].sort((a, b) => a.ID < b.ID ? -1 : a.ID > b.ID ? 1 : 0);
  return same18(sort(current), sort(prepared));
}
function applyCompletePortalGroupChanges(existing, changes, allocator) {
  const targets = /* @__PURE__ */ new Set();
  for (const change of changes)
    if (change.ID != null) {
      if (change.ID === PORTAL_ALL_USERS_GROUP.ID)
        throw new Error("The virtual All Users group cannot be changed or deleted.");
      if (targets.has(change.ID))
        throw new Error("Duplicate Portal group target.");
      targets.add(change.ID);
      if (!existing.some((group4) => BigInt(group4.ID) > 0 && group4.ID === change.ID))
        throw new Error("The group ID must identify an existing group in this Portal.");
    }
  const records2 = structuredClone([...existing]), byId = new Map(records2.map((group4) => [group4.ID, group4]));
  if (byId.size !== records2.length)
    throw new Error("An item with the same key has already been added.");
  const upserts = [];
  for (const change of changes.filter((change2) => !change2.delete)) {
    const old = change.ID != null ? byId.get(change.ID) : void 0;
    const name = change.Name === old?.Name ? null : change.Name, description = change.Description === old?.Description ? null : change.Description;
    if (!old || name != null || description != null)
      upserts.push({ id: change.ID ?? null, name: name ?? null, description: description ?? null });
  }
  if (upserts.length) {
    const before = records2.map(({ ID, Code, Name, Description }) => ({ ID, Code, Name, Description: Description ?? null }));
    for (const record51 of buildCompleteAppGroups(before, upserts, allocator).Records) {
      const old = byId.get(record51.ID);
      if (old) {
        old.Name = record51.Name;
        if (record51.Description == null)
          delete old.Description;
        else
          old.Description = record51.Description;
      } else
        records2.push({ ID: record51.ID, Code: record51.Code ?? "", Name: record51.Name, ...record51.Description == null ? {} : { Description: record51.Description } });
    }
  }
  const deletes = new Set(changes.filter((change) => change.delete).map((change) => {
    if (change.ID == null)
      throw new Error("A Portal group deletion must specify its existing ID.");
    return byId.get(change.ID).ID;
  }));
  const retained = records2.filter((group4) => !deletes.has(group4.ID));
  for (const group4 of retained)
    if (group4.Description == null)
      delete group4.Description;
  return deepFreeze(retained);
}
function validateCompletePortalGroupRemoval(id11, defaultGroupId, permissions2) {
  if (id11 === PORTAL_ALL_USERS_GROUP.ID)
    throw new Error("The virtual All Users group cannot be deleted.");
  if (id11 === defaultGroupId)
    throw new Error("Change the default Portal group before deleting it.");
  if (permissions2.some((row) => row.PermType === 3 && row.PermObjID === id11))
    throw new Error("Remove the group's Portal permission records before deleting it.");
}
var sortedPortalGroups = (groups) => structuredClone(groups.filter((group4) => group4.ID !== PORTAL_ALL_USERS_GROUP.ID)).sort((a, b) => BigInt(a.ID) < BigInt(b.ID) ? -1 : BigInt(a.ID) > BigInt(b.ID) ? 1 : 0);
function validateCompletePortalGroupUpdate(desired, baseline, baselineDefaultGroupId, baselinePermissions) {
  if (same18(desired, baseline))
    return;
  const previous = new Map(baseline.map((group4) => [group4.ID, group4])), ids = /* @__PURE__ */ new Set();
  if (previous.size !== baseline.length)
    throw new Error("An item with the same key has already been added.");
  const text58 = (value3, path, nonempty15 = false) => {
    if (typeof value3 !== "string" || nonempty15 && blank5(value3))
      throw new Error(path + " must be a " + (nonempty15 ? "non-empty " : "") + "string.");
  };
  for (const group4 of desired) {
    if (ids.has(group4.ID))
      throw new Error("Duplicate portal group ID.");
    ids.add(group4.ID);
    const old = previous.get(group4.ID);
    if (group4.ID === PORTAL_ALL_USERS_GROUP.ID && (old == null || !same18(group4, old)))
      throw new Error("Virtual All Users group cannot be changed.");
    for (const [key2, value3] of Object.entries(group4)) {
      if (old != null && (value3 === old[key2] || value3 != null && old[key2] != null && same18(value3, old[key2])))
        continue;
      if (key2 === "Name")
        text58(value3, "Groups.Name", true);
      else if (key2 === "Description") {
        if (value3 != null)
          text58(value3, "Groups.Description");
        if (typeof value3 === "string" && value3.length > 200)
          throw new Error("Groups.Description exceeds 200 characters.");
      } else if (old != null)
        throw new Error("Existing group identities and metadata cannot change.");
    }
    if (old == null) {
      text58(group4.Name, "Groups.Name", true);
      if (!positiveId(group4.ID))
        throw new Error("New group IDs must be positive.");
      text58(group4.Code, "Groups.Code", true);
      if (desired.filter((item3) => item3.Code != null && ordinalIgnoreCaseKey(item3.Code) === ordinalIgnoreCaseKey(group4.Code)).length > 1)
        throw new Error("New group Codes must be unique.");
    }
  }
  for (const removed of baseline.filter((group4) => !ids.has(group4.ID)))
    validateCompletePortalGroupRemoval(removed.ID, baselineDefaultGroupId, baselinePermissions);
}
function prepareCompletePortalGroupWrite(desired, baseline, retainedRequests, context3) {
  validateCompletePortalGroupUpdate(desired, baseline, context3.baselineDefaultGroupId, context3.baselinePermissions);
  const records2 = sortedPortalGroups(desired), before = sortedPortalGroups(baseline), previous = new Map(before.map((group4) => [group4.ID, group4]));
  if (previous.size !== before.length)
    throw new Error("An item with the same key has already been added.");
  const upserts = records2.filter((group4) => !previous.has(group4.ID) || !same18(group4, previous.get(group4.ID)));
  const currentIds = new Set(records2.map((group4) => group4.ID)), deletes = before.filter((group4) => !currentIds.has(group4.ID)).map((group4) => group4.ID);
  if (deletes.length) {
    const requested = retainedRequests == null ? null : new Set(retainedRequests.filter((change) => change.delete).map((change) => change.ID));
    if (requested == null || requested.size !== deletes.length || deletes.some((id11) => !requested.has(id11)))
      throw new Error("Portal group removals must match the retained delete requests.");
  }
  return deepFreeze({ Records: records2, Baseline: before, Upserts: upserts, Deletes: deletes });
}
function completePortalGroupsReadbackEquivalent(current, expected2) {
  return same18(sortedPortalGroups(current), sortedPortalGroups(expected2));
}

// dist/core/domains/app/group-consumer.js
var AppGroupValidationError = class extends Error {
};
var APP_GROUP_PREPARATION_RESOURCE_PATHS = deepFreeze([...APP_SETTINGS_INPUT_REQUIREMENTS, "schemas/app/user-groups/schema.json"]);
function validateCompleteAppGroupReferences(changes, requiredReferences) {
  const required12 = [...new Set(requiredReferences)], supplied = new Set(changes.filter((change) => Object.hasOwn(change, "ref")).map((change) => change.ref));
  if (required12.some((reference) => !supplied.has(reference)))
    throw new AppGroupInputError("$.data.groups[].ref", "Provide the exact dependent plan group references before saving: " + required12.join(", "));
}
function completeAppGroupRegistrations(batch, scope, runId) {
  return deepFreeze(batch.Bindings.map((binding3) => {
    const records2 = batch.Records.filter((record51) => record51.ID === binding3.Id);
    if (records2.length !== 1)
      throw new AppGroupValidationError("Saved group bindings are unavailable.");
    return {
      Ref: binding3.Ref ?? `group:${binding3.Id}`,
      Type: "usergroup",
      Id: binding3.Id,
      Name: records2[0].Name,
      OperationId: runId,
      Scope: structuredClone(scope)
    };
  }));
}
function buildCompletePortalGroupInputSchema(original, updating) {
  const schema4 = structuredClone(original);
  if (schema4 == null || typeof schema4 !== "object" || Array.isArray(schema4))
    throw new AppGroupValidationError("Portal group Tool schema is unavailable.");
  const relax = (node3) => {
    if (Array.isArray(node3))
      node3.forEach(relax);
    else if (node3 != null && typeof node3 === "object") {
      for (const keyword of ["default", "enum", "minLength", "maxLength", "pattern", "format", "minimum", "maximum"])
        delete node3[keyword];
      Object.values(node3).forEach(relax);
    }
  };
  if (updating)
    relax(schema4);
  return deepFreeze(schema4);
}
function prepareCompletePortalGroupDraft(existing, changes, context3) {
  const schema4 = buildCompletePortalGroupInputSchema(context3.originalInputSchema, context3.updating);
  if (!compileNativeJsonSchema(schema4).evaluateList({ groups: changes }).valid)
    throw new AppGroupValidationError("The section input does not match its tool input schema.");
  return applyCompletePortalGroupChanges(existing, changes, context3.allocator);
}

// dist/core/domains/workflow/expression-catalog.js
var record34 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var WORKFLOW_EXPRESSION_RESOURCES = [
  ["schemas/workflow/expression/schema.json", "Schema"],
  ["schemas/workflow/expression/email.schema.json", "Schema"],
  ["samples/workflow/expression/index.json", "Sample"],
  ["samples/workflow/expression/default.json", "Sample"],
  ["samples/workflow/expression/email-rich-text.json", "Sample"]
];
var CURRENT_TASK_EXPRESSION_LABELS = deepFreeze({
  AssigneeID: "Current Task Context:Assignee",
  DueDate: "Current Task Context:Due Date",
  TaskID: "Current Task Context:ID",
  Name: "Current Task Context:Name",
  TaskURL: "Current Task Context:URL"
});
function supports(value3, property7, expected2) {
  return !Array.isArray(value3[property7]) || expected2 !== void 0 && value3[property7].includes(expected2);
}
function compact2(value3, property7) {
  if (Array.isArray(value3))
    return value3.map((item3) => compact2(item3, property7));
  if (!record34(value3))
    return value3;
  if (Object.hasOwn(value3, "$rootRef"))
    return "{{rootReference}}";
  if (Object.keys(value3).length === 1 && Object.hasOwn(value3, "$ref"))
    return "{{" + (["id", "defid", "categoryId"].includes(property7) ? property7 : "value") + "}}";
  return Object.fromEntries(Object.entries(value3).filter(([name]) => !["$ref", "properties", "scope", "nodeTypes"].includes(name)).map(([name, child2]) => [name, compact2(child2, name)]));
}
function collect(container, parent, scope, owner, destination) {
  if (!supports(container, "nodeTypes", owner))
    return;
  for (const [name, value3] of Object.entries(container)) {
    if (!record34(value3) || !supports(value3, "scope", scope) || !supports(value3, "nodeTypes", owner))
      continue;
    const path = parent ? parent + "." + name : name;
    if (Object.hasOwn(value3, "label") && (Object.hasOwn(value3, "type") || Object.hasOwn(value3, "value"))) {
      const template = compact2(value3, ""), entry = { path, template };
      if (typeof template.type === "string" && ["application", "variable", "user", "org", "loc", "listitem", "task"].includes(template.type)) {
        const nested2 = structuredClone(template);
        delete nested2.label;
        entry.nestedReferenceTemplate = nested2;
      }
      if (typeof value3.$ref === "string")
        entry.derivedPropertySchema = value3.$ref.split("/").filter(Boolean).at(-1);
      destination.push(entry);
      if (record34(value3.properties))
        collect(value3.properties, path, scope, owner, destination);
    } else
      collect(value3, path, scope, owner, destination);
  }
}
function buildWorkflowExpressionCatalog(resources3, scope = "workflow", ownerNodeType) {
  const fixed2 = requireFixedResources(resources3, [WORKFLOW_EXPRESSION_RESOURCES[0]]), schema4 = object(JSON.parse(fixed2.get(WORKFLOW_EXPRESSION_RESOURCES[0][0]).content), "expressionSchema");
  const definitions = object(schema4.$defs, "$defs"), reference = object(definitions.referenceSegment, "referenceSegment");
  const properties3 = object(reference.properties, "properties"), type3 = object(properties3.type, "type");
  requireValue(Array.isArray(type3.enum), "ExpressionCatalogInvalid", "referenceTypes");
  const templates = object(schema4.referenceTemplates, "referenceTemplates");
  const sources2 = [], userDerivedProperties = [], derivedPropertySchemas = {};
  collect(object(schema4.variableSources, "variableSources"), "", scope, ownerNodeType, sources2);
  const user = object(templates.UserSchema, "UserSchema");
  if (supports(user, "scope", scope))
    collect(object(user.properties, "properties"), "", scope, ownerNodeType, userDerivedProperties);
  for (const name of ["UserSchema", "OrganizationSchema", "LocationSchema", "MetadataSchema", "CostCenterSchema"]) {
    const derived2 = object(templates[name], name);
    if (!supports(derived2, "scope", scope))
      continue;
    const entries2 = [];
    collect(object(derived2.properties, "properties"), "", scope, ownerNodeType, entries2);
    derivedPropertySchemas[name] = entries2;
  }
  const rules3 = {
    array: "Return one non-empty array. Each item is exactly one segment.",
    text: { required: ["type", "value"], fixedType: "text" },
    reference: {
      allowedTypes: type3.enum,
      required: ["type", "label"],
      idParamTypes: ["variable", "user", "org", "loc", "costcenter", "usergroup", "position"],
      activityTypes: ["event", "loop", "datalist"],
      activityRequired: ["param.defid", "prop"],
      namedTaskRequired: ["param.defid", "prop"],
      currentTask: {
        ownerNodeTypes: ["MultiAssignmentTask", "CandidateTask"],
        required: ["type", "prop", "label"],
        omitted: ["param", "param.defid"],
        properties: CURRENT_TASK_EXPRESSION_LABELS,
        assigneeDerivedPropertySchema: "UserSchema"
      },
      metadataRequired: ["param.id", "param.categoryId"],
      nestedIdTypes: ["application", "variable", "user", "org", "loc", "listitem", "task"],
      listFieldDerivedSchemas: { "identity-picker": "UserSchema", "location-picker": "LocationSchema", metadata: "MetadataSchema", "organization-picker": "OrganizationSchema", "cost-center-picker": "CostCenterSchema" }
    },
    placeholders: {
      rootReference: "Insert the selected source or property nestedReferenceTemplate. Nested references omit label and all catalog metadata; never emit the placeholder string.",
      other: "Replace every {{...}} value with exact Context or task data; never emit placeholders."
    }
  };
  return deepFreeze({ scope, rules: rules3, sources: sources2, userDerivedProperties, derivedPropertySchemas });
}
function buildWorkflowExpressionSampleIndex(resources3, scope = "workflow") {
  const fixed2 = requireFixedResources(resources3, [WORKFLOW_EXPRESSION_RESOURCES[2]]), index3 = object(JSON.parse(fixed2.get(WORKFLOW_EXPRESSION_RESOURCES[2][0]).content), "sampleIndex");
  requireValue(Array.isArray(index3.samples), "ExpressionSampleIndexInvalid", "samples");
  const readString5 = (sample2, name) => {
    const value3 = sample2[name];
    requireValue(Object.hasOwn(sample2, name) && (value3 === null || typeof value3 === "string"), "ExpressionSampleIndexInvalid", name);
    return value3;
  };
  const readStrings = (sample2, name) => {
    requireValue(Array.isArray(sample2[name]), "ExpressionSampleIndexInvalid", name);
    return sample2[name].map((value3) => readString5({ value: value3 }, "value")).filter((value3) => value3 !== null);
  };
  const samples2 = index3.samples.map((value3) => object(value3, "sample")).filter((sample2) => Array.isArray(sample2.scope) ? sample2.scope.includes(scope) : ["workflow", "list.workflow"].includes(scope)).map((sample2) => ({
    id: readString5(sample2, "id"),
    shape: readString5(sample2, "shape"),
    output: readString5(sample2, "output"),
    requires: readStrings(sample2, "requires"),
    description: readString5(sample2, "description"),
    tags: readStrings(sample2, "tags")
  }));
  return deepFreeze({ samples: samples2 });
}

// dist/core/domains/workflow/expression-context.js
var record35 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var obj3 = (value3) => record35(value3) ? value3 : {};
var rows4 = (value3) => Array.isArray(value3) ? value3.filter(record35) : [];
var alias = (value3, primary, secondary) => Object.hasOwn(value3, primary) ? value3[primary] : value3[secondary];
var fieldString = (value3, primary, secondary) => {
  const result3 = alias(value3, primary, secondary);
  return typeof result3 === "string" && trimBuilderWhitespace(result3) ? result3 : void 0;
};
var last3 = (frames2, kind3) => {
  for (let i = frames2.length - 1; i >= 0; i--)
    if (frames2[i].kind === kind3)
      return obj3(frames2[i].data);
  return {};
};
function normalizeWorkflowExpressionMode(value3) {
  const mode = value3 === void 0 || value3 === null ? "" : trimBuilderWhitespace(value3).toLowerCase();
  requireValue(["", "flow", "email"].includes(mode), "ExpressionModeInvalid", "ExpressionMode must be empty, 'flow', or 'email'. (Parameter 'source')");
  return mode === "email" ? "email" : "flow";
}
function resolveWorkflowExpressionScope(frames2) {
  assertJson(frames2);
  const nearest = [...frames2].reverse().find((frame3) => frame3.kind !== "workflow.expression");
  if (nearest?.kind === "copilot")
    return "copilot";
  if (nearest?.kind === "datalist")
    return "list.notification";
  const workflow4 = last3(frames2, "workflow"), type3 = alias(workflow4, "WorkflowType", "workflowType");
  return typeof type3 === "number" && Number.isInteger(type3) && type3 >= -2147483648 && type3 <= 2147483647 && type3 === 1 ? "list.workflow" : "workflow";
}
var entity = { "identity-picker": "user", "location-picker": "loc", metadata: "metadata", "organization-picker": "org", "cost-center-picker": "costcenter" };
var derived = {
  user: { OrganizationID: ["org", "Department"], Email: [null, "Email"], JobGrade: [null, "Job grade"], LineManager: ["user", "Line Manager"], LocationID: ["loc", "Location"], Name: [null, "Name"] },
  org: { Manager: ["user", "Manager"], Name: [null, "Name"], Parent: ["org", "The superior department"] },
  loc: { Addresses: [null, "Address"], LocationManger: ["user", "Location Management"], LocationNum: [null, "Location Number"], Location: [null, "Name"], PhoneNumber: [null, "Phone"] },
  metadata: { Code: [null, "Code"], Ext: [null, "Extension"], "": [null, "Id"], Name: [null, "Name"] },
  costcenter: { OrgID: [null, "Department"], Managers: [null, "Manager"], Name: [null, "Name"], Code: [null, "Number"], Status: [null, "Status"] }
};
function resolveField(reference, fields2) {
  if (typeof reference.type !== "string")
    return "Nested List field reference is missing its type.";
  if (reference.type === "listitem") {
    if (typeof reference.prop !== "string")
      return "Nested List field reference is missing its InternalName prop.";
    const field3 = fields2.find((field4) => field4.internalName === reference.prop);
    return field3 ? { type: Object.hasOwn(entity, field3.type) ? entity[field3.type] : null, label: "List field:" + field3.displayName, field: field3 } : `List field InternalName '${reference.prop}' is not available in the inherited Data List Context.`;
  }
  const param = obj3(reference.param), source3 = record35(param.id) ? resolveField(param.id, fields2) : void 0;
  if (typeof source3 === "string")
    return source3;
  if (!source3)
    return `List field derived reference '${reference.type}' is missing a valid nested param.id.`;
  if (source3.type !== reference.type)
    return source3.type === null ? `List field path '${source3.label}' is a terminal value and cannot be expanded.` : `List field path '${source3.label}' exposes '${source3.type}' properties, not '${reference.type}'.`;
  const prop = typeof reference.prop === "string" ? reference.prop : "", properties3 = Object.hasOwn(derived, reference.type) ? derived[reference.type] : void 0;
  const property7 = properties3 && Object.hasOwn(properties3, prop) ? properties3[prop] : void 0;
  if (!property7)
    return `Property '${prop}' is not available for List field derived type '${reference.type}'.`;
  if (reference.type === "metadata" && (!source3.field.categoryId || !trimBuilderWhitespace(source3.field.categoryId) || param.categoryId !== source3.field.categoryId))
    return `Metadata List field '${source3.field.internalName}' must use its Context Rules.categoryId '${source3.field.categoryId ?? ""}'.`;
  return { type: property7[0], label: source3.label + ":" + property7[1], field: source3.field };
}
var nested = (value3) => record35(obj3(value3.param).id) ? obj3(value3.param).id : void 0;
var hasList = (value3) => value3.type === "listitem" || !!nested(value3) && hasList(nested(value3));
function enumerateWorkflowEmailReferences(value3) {
  const result3 = [];
  const visit3 = (value4) => {
    if (Array.isArray(value4)) {
      value4.forEach(visit3);
      return;
    }
    if (!record35(value4))
      return;
    if (["reference", "constant"].includes(String(value4.type)) && record35(value4.value))
      result3.push(value4.value);
    else if (value4.type === "link" && record35(value4.href))
      result3.push(value4.href);
    Object.values(value4).forEach(visit3);
  };
  visit3(value3);
  return result3;
}
function validateWorkflowExpressionReferences(segments2, mode, resources3, frames2) {
  assertJson(segments2);
  assertJson(frames2);
  const scope = resolveWorkflowExpressionScope(frames2), owner = last3(frames2, "workflow.node.expression-owner");
  const catalog = buildWorkflowExpressionCatalog(resources3, scope, typeof owner.Type === "string" ? owner.Type : void 0);
  const templates = [...catalog.sources, ...catalog.userDerivedProperties, ...Object.values(catalog.derivedPropertySchemas).flat()].map((entry) => entry.template);
  const allowedTypes = new Set(templates.filter((value3) => Object.hasOwn(value3, "type")).map((value3) => value3.type));
  const fixed2 = new Set(catalog.sources.map((entry) => entry.template).filter((value3) => typeof value3.type === "string" && typeof value3.label === "string" && !JSON.stringify(value3).includes("{{")).map(workflowExpressionReferenceKey));
  const constants = new Set(catalog.sources.map((entry) => entry.template).filter((value3) => typeof value3.value === "string" && typeof value3.label === "string" && !JSON.stringify(value3).includes("{{")).map((value3) => value3.value + "" + value3.label));
  const basic = rows4(obj3(last3(frames2, "workflow").Variables).basic);
  const variables6 = new Set(basic.map((value3) => workflowExpressionReferenceKey({
    type: "variable",
    param: { id: value3.id ?? null },
    label: typeof value3.name === "string" && value3.name.startsWith("Workflow Variables:") ? value3.name : "Workflow Variables:" + (value3.name ?? "")
  })));
  const users = new Set(basic.filter((value3) => value3.type === "user").map((value3) => value3.id));
  const fields2 = [], fieldKeys = /* @__PURE__ */ new Set();
  for (const frame3 of frames2.filter((frame4) => frame4.kind === "datalist"))
    for (const field3 of rows4(alias(obj3(frame3.data), "fields", "Fields"))) {
      const internalName = fieldString(field3, "InternalName", "internalName"), displayName = fieldString(field3, "DisplayName", "displayName"), type3 = fieldString(field3, "Type", "type");
      if (!internalName || !displayName)
        continue;
      fieldKeys.add(workflowExpressionReferenceKey({ type: "listitem", prop: internalName, label: "List field:" + displayName }));
      if (type3) {
        const category3 = alias(obj3(alias(field3, "Rules", "rules")), "categoryId", "CategoryId");
        fields2.push({ internalName, displayName, type: type3, ...typeof category3 === "string" ? { categoryId: category3 } : {} });
      }
    }
  const issues = [], issue4 = (code, message2) => issues.push({ code, path: "$", message: message2 });
  const checkUsers = (value3) => {
    const id11 = nested(value3);
    if (!id11)
      return;
    if (id11.type === "variable") {
      const variableId = obj3(id11.param).id;
      if (typeof variableId !== "string" || !users.has(variableId))
        issue4("REFERENCE_NOT_AVAILABLE", `Nested user Workflow Variable '${typeof variableId === "string" ? variableId : ""}' is not available as a user-type variable in the inherited Workflow Context.`);
    }
    checkUsers(id11);
  };
  const checkTask = (value3, isNested) => {
    if (value3.type === "task" && typeof obj3(value3.param).defid !== "string") {
      if (!["MultiAssignmentTask", "CandidateTask"].includes(String(owner.Type)))
        issue4("CURRENT_TASK_CONTEXT_NOT_AVAILABLE", "Current Task Context is available only for expressions owned by a MultiAssignmentTask or CandidateTask node.");
      else if (record35(value3.param))
        issue4("CURRENT_TASK_CONTEXT_PARAM_NOT_ALLOWED", "Current Task Context must omit param and defid; use type 'task' with one supported prop.");
      else {
        const prop = typeof value3.prop === "string" ? value3.prop : "", expected2 = Object.hasOwn(CURRENT_TASK_EXPRESSION_LABELS, prop) ? CURRENT_TASK_EXPRESSION_LABELS[prop] : void 0;
        if (!expected2)
          issue4("CURRENT_TASK_CONTEXT_PROPERTY_NOT_AVAILABLE", `Current Task Context property '${prop}' is not supported. Allowed properties are AssigneeID, DueDate, TaskID, Name, and TaskURL.`);
        else if (isNested && prop !== "AssigneeID")
          issue4("CURRENT_TASK_CONTEXT_NESTED_PROPERTY_NOT_AVAILABLE", "Only Current Task Context AssigneeID is a User reference that may be nested under another expression property.");
        else if (!isNested && value3.label !== expected2)
          issue4("CURRENT_TASK_CONTEXT_LABEL_INVALID", `Current Task Context property '${prop}' must use label '${expected2}'.`);
      }
    }
    const id11 = nested(value3);
    if (id11)
      checkTask(id11, true);
  };
  const references2 = mode === "email" ? enumerateWorkflowEmailReferences(segments2) : rows4(segments2);
  for (const segment of references2) {
    if (!Object.hasOwn(segment, "type")) {
      if (Object.hasOwn(segment, "value") && Object.hasOwn(segment, "label") && !constants.has(segment.value + "" + segment.label))
        issue4("REFERENCE_NOT_AVAILABLE", `Expression constant '${segment.label ?? ""}' is not available for scope '${scope}'.`);
      continue;
    }
    if (segment.type === null || segment.type === "text")
      continue;
    checkUsers(segment);
    if (hasList(segment)) {
      const resolved = resolveField(segment, fields2);
      if (typeof resolved === "string")
        issue4("LIST_FIELD_REFERENCE_INVALID", resolved);
      else if (segment.label !== resolved.label)
        issue4("LIST_FIELD_REFERENCE_INVALID", `List field reference label must be '${resolved.label}', but was '${typeof segment.label === "string" ? segment.label : ""}'.`);
    }
    checkTask(segment, false);
    const key2 = workflowExpressionReferenceKey(segment);
    const available = allowedTypes.has(segment.type) && (segment.type === "variable" ? variables6.has(key2) : ["application", "instance", "list"].includes(String(segment.type)) ? fixed2.has(key2) : segment.type === "listitem" ? fieldKeys.has(key2) : true);
    if (!available)
      issue4("REFERENCE_NOT_AVAILABLE", `Expression reference '${segment.label ?? ""}' does not match the current Workflow Variables or a fixed Expression Context element.`);
  }
  return issues;
}

// dist/core/domains/workflow/expression-rich-text.js
var obj4 = (value3) => object(value3, "richText");
var string13 = (value3) => {
  requireValue(value3 === null || typeof value3 === "string", "ExpressionStringRequired", "richText");
  return value3 ?? "";
};
var array13 = (value3) => {
  requireValue(Array.isArray(value3), "ExpressionArrayRequired", "richText");
  return value3;
};
function decodeReferenceOutput(value3) {
  return value3.replace(/&(quot|amp|lt|gt);|&#([0-9]+);/g, (entity2, name, number3) => {
    if (number3 !== void 0)
      return String.fromCodePoint(Number(number3));
    return { quot: '"', amp: "&", lt: "<", gt: ">" }[name] ?? entity2;
  });
}
function color(value3) {
  if (!value3.startsWith("#"))
    return value3;
  const parts2 = [value3.slice(1, 3), value3.slice(3, 5), value3.slice(5, 7)];
  requireValue(parts2.every((part3) => part3.length === 2 && /^[a-f0-9]{2}$/i.test(part3)), "ExpressionColorInvalid", "color");
  return "rgb(" + parts2.map((part3) => parseInt(part3, 16)).join(", ") + ")";
}
function markStart(mark) {
  switch (mark.type) {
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
      return '<span style="color: ' + workflowExpressionHtmlEncode(color(string13(mark.color))) + ';">';
    case "highlight":
      return '<mark data-color="' + workflowExpressionHtmlEncode(string13(mark.color)) + '" style="background-color: ' + workflowExpressionHtmlEncode(color(string13(mark.color))) + '; color: inherit;">';
    case "link": {
      const target6 = mark.href !== null && typeof mark.href === "object" && !Array.isArray(mark.href) ? decodeReferenceOutput(serializeWorkflowExpressionReference(mark.href)) : string13(mark.href);
      return '<a target="_blank" rel="noopener noreferrer" href="' + workflowExpressionHtmlEncode(target6) + '">';
    }
    default:
      return "";
  }
}
function markEnd(mark) {
  const tags = { bold: "strong", italic: "em", underline: "u", strike: "s", inlineCode: "code", textColor: "span", highlight: "mark", link: "a" };
  return typeof mark.type === "string" && Object.hasOwn(tags, mark.type) ? "</" + tags[mark.type] + ">" : "";
}
function inlines(children3) {
  return children3.map((value3) => {
    const child2 = obj4(value3);
    if (child2.type === "lineBreak")
      return "<br>";
    const marks = Object.hasOwn(child2, "marks") ? array13(child2.marks).map(obj4) : [];
    const starts = marks.map(markStart).join(""), ends = [...marks].reverse().map(markEnd).join("");
    requireValue(["text", "reference", "constant"].includes(string13(child2.type)), "ExpressionInlineInvalid", "children");
    return starts + (child2.type === "text" ? workflowExpressionHtmlEncode(string13(child2.value)) : serializeWorkflowExpressionReference(child2.value)) + ends;
  }).join("");
}
function paragraph2(value3) {
  let style = Object.hasOwn(value3, "align") ? "text-align: " + string13(value3.align) + ";" : "";
  if (Object.hasOwn(value3, "indent")) {
    requireValue(typeof value3.indent === "number" && Number.isInteger(value3.indent) && value3.indent >= -2147483648 && value3.indent <= 2147483647, "ExpressionIndentInvalid", "indent");
    if (value3.indent > 0)
      style += (style ? " " : "") + "text-indent: " + Math.imul(value3.indent, 32) + "px;";
  }
  return "<p" + (style ? ' style="' + style + '"' : "") + ">" + inlines(array13(value3.children)) + "</p>";
}
function table(value3) {
  const columns = array13(value3.columns).map(obj4);
  let html = '<table style="width: 100%; border-collapse: collapse; margin: 8px 0px;"><colgroup>';
  for (const column2 of columns)
    html += '<col style="' + (Object.hasOwn(column2, "width") ? "width: " + workflowExpressionHtmlEncode(string13(column2.width)) + ";" : "min-width: 25px;") + '">';
  html += "</colgroup><tbody>";
  for (const rowValue of array13(value3.rows)) {
    const row = obj4(rowValue), cells = array13(row.cells).map(obj4);
    requireValue(cells.length === columns.length, "ExpressionTableColumnsInvalid", "Every email table row must have exactly one cell per column.");
    if (Object.hasOwn(row, "header"))
      requireValue(typeof row.header === "boolean", "ExpressionHeaderInvalid", "header");
    const header = row.header === true, tag = header ? "th" : "td";
    html += "<tr>";
    for (const [index3, cell] of cells.entries()) {
      const column2 = columns[index3], width = Object.hasOwn(column2, "width") ? string13(column2.width) : void 0;
      html += "<" + tag + ' colspan="1" rowspan="1"' + (width?.endsWith("px") ? ' colwidth="' + width.slice(0, -2) + '"' : "") + ' style="border: 1px solid rgb(221, 221, 221); padding: 8px; text-align: ' + (Object.hasOwn(cell, "align") ? string13(cell.align) : "left") + ";" + (header ? " background-color: rgb(245, 245, 245); font-weight: bold;" : "") + '">' + inlines(array13(cell.children)) + "</" + tag + ">";
    }
    html += "</tr>";
  }
  return html + "</tbody></table>";
}
function serializeWorkflowExpression(value3, expressionMode) {
  assertJson(value3);
  const mode = normalizeWorkflowExpressionMode(expressionMode);
  if (mode === "email" && value3 !== null && typeof value3 === "object" && !Array.isArray(value3))
    return array13(value3.content).map((value4) => {
      const block = obj4(value4);
      if (block.type === "paragraph")
        return paragraph2(block);
      if (block.type === "table")
        return table(block);
      requireValue(["orderedList", "unorderedList"].includes(string13(block.type)), "ExpressionBlockInvalid", "block");
      const tag = block.type === "orderedList" ? "ol" : "ul";
      return "<" + tag + ">" + array13(block.items).map((item3) => "<li>" + array13(obj4(item3).children).map((value5) => paragraph2(obj4(value5))).join("") + "</li>").join("") + "</" + tag + ">";
    }).join("");
  const html = array13(value3).map((value4) => {
    const segment = obj4(value4);
    if (segment.type !== "text")
      return serializeWorkflowExpressionReference(segment);
    const text58 = workflowExpressionHtmlEncode(string13(segment.value));
    return mode === "email" ? text58.replace(/\r\n|\r|\n/g, "<br>") : text58;
  }).join("");
  return mode === "email" ? "<p>" + html + "</p>" : html;
}

// dist/core/domains/workflow/expression-validation.js
var record36 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
function evaluateWorkflowExpressionMode(expressionMode, intent3) {
  assertJson(intent3);
  let mode;
  try {
    mode = normalizeWorkflowExpressionMode(expressionMode);
  } catch (error2) {
    if (!(error2 instanceof ProtocolError) || error2.code !== "ExpressionModeInvalid")
      throw error2;
    return { issues: [{ code: "EXPRESSION_MODE_INVALID", path: "$.expressionMode", message: "ExpressionMode must be empty, 'flow', or 'email'. (Parameter 'source')" }] };
  }
  let authoritative;
  if (record36(intent3) && typeof intent3.expressionMode === "string") {
    try {
      authoritative = normalizeWorkflowExpressionMode(intent3.expressionMode);
    } catch (error2) {
      if (!(error2 instanceof ProtocolError) || error2.code !== "ExpressionModeInvalid")
        throw error2;
      return { issues: [{ code: "EXPRESSION_INTENT_MODE_INVALID", path: "$.intent.expressionMode", message: "ExpressionMode must be empty, 'flow', or 'email'. (Parameter 'source')" }] };
    }
  }
  return authoritative !== void 0 && authoritative !== mode ? { issues: [{ code: "EXPRESSION_MODE_MISMATCH", path: "$.expressionMode", message: `Submitted expressionMode '${mode}' does not match the authoritative intent mode '${authoritative}'.` }] } : { mode, issues: [] };
}
function evaluateWorkflowExpressionMetadata(value3) {
  assertJson(value3);
  const issues = [];
  const visit3 = (value4, path, nested2, param) => {
    if (Array.isArray(value4)) {
      value4.forEach((value5, index3) => visit3(value5, path + "[" + index3 + "]", false, false));
      return;
    }
    if (!record36(value4))
      return;
    if (nested2 && Object.hasOwn(value4, "label"))
      issues.push({
        code: "NESTED_REFERENCE_LABEL_NOT_ALLOWED",
        path: path + ".label",
        message: "Nested reference values under param.id must omit label. Keep label only on the outer expression segment and use the catalog nestedReferenceTemplate for the nested value."
      });
    for (const [name, child2] of Object.entries(value4)) {
      const childPath = path + "." + name;
      if (["derivedProperties", "derivedPropertySchema", "nestedReferenceTemplate", "segmentTemplate"].includes(name))
        issues.push({ code: "CATALOG_METADATA_NOT_ALLOWED", path: childPath, message: `'${name}' is Expression Catalog metadata and must not be submitted as part of an expression segment.` });
      visit3(child2, childPath, param && name === "id" && record36(child2), name === "param" && record36(child2));
    }
  };
  visit3(value3, "$", false, false);
  return issues;
}
function evaluateWorkflowEmailTableStructure(document) {
  assertJson(document);
  const issues = [];
  requireValue(record36(document) && Array.isArray(document.content), "ExpressionStructureRequiresValidSchema", "document");
  for (const block of document.content) {
    requireValue(record36(block), "ExpressionStructureRequiresValidSchema", "content");
    if (block.type !== "table")
      continue;
    requireValue(Array.isArray(block.columns) && Array.isArray(block.rows), "ExpressionStructureRequiresValidSchema", "table");
    for (const [index3, row] of block.rows.entries()) {
      requireValue(record36(row) && Array.isArray(row.cells), "ExpressionStructureRequiresValidSchema", "rows");
      if (row.cells.length !== block.columns.length)
        issues.push({
          code: "EMAIL_TABLE_COLUMN_MISMATCH",
          path: `$.content.table.rows[${index3}].cells`,
          message: `Email table row ${index3} has ${row.cells.length} cells but the table defines ${block.columns.length} columns.`
        });
    }
  }
  return issues;
}

// dist/core/domains/workflow/expression-submit.js
var WorkflowExpressionSubmitValidator = class {
  resources;
  schemas;
  constructor(resources3) {
    const fixed2 = requireFixedResources(resources3, WORKFLOW_EXPRESSION_RESOURCES);
    this.resources = deepFreeze(structuredClone(resources3));
    this.schemas = {
      flow: compileNativeJsonSchema(JSON.parse(fixed2.get(WORKFLOW_EXPRESSION_RESOURCES[0][0]).content)),
      email: compileNativeJsonSchema(JSON.parse(fixed2.get(WORKFLOW_EXPRESSION_RESOURCES[1][0]).content))
    };
  }
  evaluate(segments2, expressionMode, intent3, frames2) {
    assertJson(segments2);
    assertJson(frames2);
    const selected = evaluateWorkflowExpressionMode(expressionMode, intent3);
    if (!("mode" in selected))
      return { accepted: false, issues: selected.issues };
    const mode = selected.mode;
    let issues = evaluateWorkflowExpressionMetadata(segments2);
    if (!issues.length) {
      const result3 = this.schemas[mode].evaluateList(segments2);
      if (!result3.valid)
        issues = [{
          code: "EXPRESSION_SCHEMA_INVALID",
          path: "$",
          message: result3.diagnostics.flatMap((detail) => Object.values(detail.errors)).join("; ")
        }];
    }
    if (!issues.length && mode === "email")
      issues = evaluateWorkflowEmailTableStructure(segments2);
    if (!issues.length)
      issues = validateWorkflowExpressionReferences(segments2, mode, this.resources, frames2);
    return issues.length ? { accepted: false, issues } : { accepted: true, html: serializeWorkflowExpression(segments2, mode) };
  }
};

// dist/core/domains/list/notification-sender.js
var record37 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var unverified = () => ({
  verified: false,
  code: "notification_sender_unverified",
  message: "Resolve the custom sender with the authorized get_mail_settings query before changing From. Use get_tool_schema and execute_tool; require a successful enabled MailSetting result with the exact ID. Do not substitute a name, Connection ID, or default sender."
});
function webProperty(value3, name) {
  let result3;
  for (const key2 of Object.keys(value3))
    if (key2.toLowerCase() === name.toLowerCase())
      result3 = value3[key2];
  return result3;
}
function setting(value3) {
  if (value3 === void 0 || value3 === null)
    return null;
  if (!record37(value3))
    return void 0;
  const id11 = webProperty(value3, "Id") ?? null, name = webProperty(value3, "Name") ?? null;
  return (id11 === null || typeof id11 === "string") && (name === null || typeof name === "string") ? { id: id11, name } : void 0;
}
function matchesNotificationSender(value3, sender) {
  return matchesMailSetting(value3, sender, { id: sender });
}
function matchesMailSetting(value3, sender, args) {
  if (!record37(value3))
    return false;
  const response2 = value3, success = webProperty(response2, "Success"), truncated = webProperty(response2, "Truncated");
  const item3 = setting(webProperty(response2, "Item")), rawItems = webProperty(response2, "Items");
  if (success !== void 0 && typeof success !== "boolean" || truncated != null && typeof truncated !== "boolean" || item3 === void 0 || rawItems != null && !Array.isArray(rawItems))
    return false;
  const items = Array.isArray(rawItems) ? rawItems.map(setting) : null;
  if (items?.some((item4) => item4 === void 0))
    return false;
  if (success !== true || truncated === true)
    return false;
  if (typeof args.id === "string")
    return item3 !== null && item3.id === sender && item3.name !== null && !isBuilderWhitespace(item3.name);
  if (!items || items.some((item4) => item4 === null))
    return false;
  const limit = args.limit;
  if (typeof limit !== "number" || !Number.isInteger(limit) || limit < -2147483648 || limit > 2147483647 || items.length >= limit && truncated !== false)
    return false;
  const matches7 = items.filter((item4) => !!item4 && item4.id === sender);
  const match2 = matches7.length === 1 ? matches7[0] : void 0;
  return !!match2 && match2.name !== null && !isBuilderWhitespace(match2.name) && items.filter((item4) => item4?.name === match2.name).length === 1;
}
function evaluateNotificationSenderCheckpoint(checkpoint, sender) {
  assertJson(checkpoint);
  const calls = new Map(checkpoint.calls.map((call) => [call.callId, call]));
  for (const result3 of [...checkpoint.results].reverse()) {
    const call = calls.get(result3.callId);
    if (!call || !record37(call.query))
      continue;
    const args = call.query;
    if (!Object.hasOwn(args, "id") || args.id !== null && (typeof args.id !== "string" || args.id !== sender))
      continue;
    return matchesMailSetting(result3.result, sender, args);
  }
  return null;
}
function evaluateNotificationSenderChange(sender, previous, current, ancestors = []) {
  assertJson(current);
  assertJson(ancestors);
  if (sender === "" || sender === "0" || sender === previous)
    return { verified: true };
  const visited = /* @__PURE__ */ new Set();
  let task2 = current;
  const identityKeys = ["tenantId", "planId", "chatId", "runAsUserId"];
  while (task2 && !visited.has(task2.runId) && identityKeys.every((key2) => task2[key2] === current[key2])) {
    visited.add(task2.runId);
    if (task2.checkpoint) {
      const verified = evaluateNotificationSenderCheckpoint(task2.checkpoint, sender);
      if (verified !== null)
        return verified ? { verified: true } : unverified();
    }
    const tenantId = task2.tenantId, parentRunId = task2.parentRunId;
    task2 = parentRunId ? ancestors.find((parent) => parent.tenantId === tenantId && parent.runId === parentRunId) : void 0;
  }
  return unverified();
}

// dist/core/domains/data-report/definition-consumer.js
var reject2 = (code, message2) => ({ valid: false, code, message: message2 });
var message = (error2) => error2 instanceof Error ? error2.message : String(error2);
async function buildCompleteDataReportDefinition(input2, context3, fromDraft = false, prepareViews = false) {
  const { state: state2 } = context3, existing = state2.definition;
  if (context3.useDraftWorkflow && !fromDraft)
    return reject2("datareport_finalize_required", "New tasks must prepare a graph draft and use datareport_finalize without resubmitting the complete payload.");
  if (state2.draft) {
    if (!fromDraft)
      return reject2("datareport_finalize_required", "Use datareport_finalize with no arguments to build the stored draft.");
    if (canonicalJson(input2.resource) !== canonicalJson(state2.draft.resource))
      return reject2("datareport_draft_frozen", "The graph is already registered. Finalize the stored draft; do not resubmit or rewrite Resource.");
    if (state2.draft.operations.some((operation) => operation.appliedContentHash == null))
      return reject2("datareport_draft_incomplete", "Complete all registered filter/formula operations before finalizing.");
  }
  if (existing && !state2.isEditingExisting)
    return reject2("datareport_definition_already_set", "The Data Report definition has already been set for this task.");
  if (context3.operation !== void 0 && !["create", "update"].includes(context3.operation))
    return reject2("invalid_datareport_operation", "DataReportAgent operation must be create or update.");
  if (context3.operation === "update" && (!existing || !state2.isEditingExisting))
    return reject2("datareport_load_required", "Call datareport_load with the trusted reportId before updating a Data Report.");
  if (context3.operation === "create" && existing)
    return reject2("datareport_id_forbidden_on_create", "A create operation cannot reuse an existing Data Report definition.");
  if (!input2.resource || typeof input2.resource !== "object" || Array.isArray(input2.resource))
    return reject2("datareport_resource_invalid", "Data Report Resource must be an object, not a serialized JSON string.");
  const schedule = await prepareCompleteDataReportSchedule(input2.schedule, context3.runContext, context3.scheduleInputSchema, context3.resolveTimeZone, fromDraft ? state2.draft?.metadataTimeZone : existing?.datareport.Schedules.TimeZone);
  if (!schedule.valid)
    return reject2("datareport_schedule_invalid", schedule.error);
  let layout2, resolved;
  try {
    layout2 = layoutCompleteDataReportGraph(input2.resource, existing?.datareport.Resource);
    if (fromDraft)
      validateDataReportSourceSuccessors(layout2.resource);
    resolved = validateCompleteDataReportGraph(layout2.resource, context3.resources, state2.draft?.sourceConditionFields);
    context3.validation.authoredOperands(layout2.resource, existing?.datareport.Resource);
  } catch (error2) {
    if (!(error2 instanceof DataReportValidationError || error2 instanceof SyntaxError))
      context3.onUnexpectedFailure(error2, "datareport_resource");
    return reject2("datareport_resource_invalid", message(error2));
  }
  const reportId = existing?.listInfo.ListID ?? context3.nextId();
  const fields2 = createCompleteDataReportFields(context3.nextId, resolved.outputFields, existing?.fields);
  try {
    validateCompleteDataReportBackingFields(fields2, resolved.outputFields, !existing);
    await context3.validation.fields(fields2, 64);
  } catch (error2) {
    if (!(error2 instanceof DataReportValidationError || error2 instanceof SyntaxError))
      context3.onUnexpectedFailure(error2, "datareport_fields");
    return reject2("datareport_definition_invalid", "The generated backing fields are invalid: " + message(error2));
  }
  const views2 = existing?.views ?? [{ LayoutID: int64(context3.nextId()), Type: 0, Title: "All Items", LayoutView: {}, Ext1: { Url: "all-items" }, IsDefault: true, IsItemPerm: false, Read: [] }];
  try {
    if (!prepareViews)
      for (const view3 of views2)
        context3.validation.viewFields(view3, fields2);
  } catch (error2) {
    if (!(error2 instanceof DataReportValidationError))
      context3.onUnexpectedFailure(error2, "datareport_view");
    return reject2("datareport_definition_invalid", "A Data Report view has an invalid backing List field binding: " + message(error2));
  }
  let definition2 = {
    listInfo: createReportListInfo(reportId, input2.name, input2.description, 64, true, existing?.listInfo),
    fields: fields2,
    views: structuredClone(views2),
    datareport: {
      ID: reportId,
      Name: input2.name.trim(),
      Description: input2.description.trim(),
      Status: 1,
      Attr: { isExport: true },
      Schedules: schedule.schedules,
      ScheduleTimes: schedule.scheduleTimes,
      Resource: JSON.stringify(layout2.resource)
    }
  };
  if (context3.isDesignerDraft && existing) {
    definition2 = { ...definition2, listInfo: structuredClone(existing.listInfo), datareport: { ...structuredClone(existing.datareport), Resource: definition2.datareport.Resource } };
    context3.validation.designerMetadata(existing, definition2);
  }
  const resultSchema = JSON.parse(requireFixedResource(context3.resources, "schemas/datareport/schema.json", "Schema").content);
  const validation5 = compileJsonSchema(resultSchema).evaluate(definition2);
  if (!validation5.valid)
    return { valid: false, code: "datareport_definition_invalid", message: "The generated Data Report result does not match the authoritative Schema.", issues: validation5.issues };
  return deepFreeze({
    valid: true,
    definition: definition2,
    ...state2.draft ? { finalizedDraftId: state2.draft.draftId } : {},
    configured: true,
    reportId,
    outputFieldCount: resolved.outputFields.length,
    layoutPreserved: layout2.preservedExistingPositions
  });
}

// dist/core/domains/form-report/field-schema-diagnostics.js
var NativeFormReportSchemaResourceError = class extends Error {
  exceptionType = "InvalidDataException";
  nativeMessage = "The Form Report field Schema is missing from the execution snapshot.";
  constructor() {
    super("The Form Report field Schema is missing from the execution snapshot.");
  }
};
function singleOrDefault(values3, predicate) {
  let selected;
  for (const value3 of values3)
    if (predicate(value3)) {
      if (selected !== void 0)
        throw new NativeJsonValueError("InvalidOperationException", "Sequence contains more than one matching element");
      selected = value3;
    }
  return selected;
}
var stringValue3 = (node3) => node3.getValue("System.String");
var referenceName = (node3) => stringValue3(node3).split("/").at(-1);
function* constraints(node3, property7, definitions) {
  const reference = node3.get("$ref");
  if (reference instanceof NativeJsonDomValue)
    yield* constraints(definitions.get(referenceName(reference)), property7, definitions);
  const direct2 = node3.get("properties")?.get(property7);
  if (direct2 !== null && direct2 !== void 0)
    yield direct2;
  const parts2 = node3.get("allOf");
  if (parts2 instanceof NativeJsonDomArray)
    for (const part3 of parts2)
      yield* constraints(part3, property7, definitions);
}
function allows(constraint, value3) {
  const constant = constraint.get("const");
  if (constant instanceof NativeJsonDomValue) {
    const exact6 = constant.tryGetValue("System.String");
    if (exact6.success && exact6.value === value3)
      return true;
  }
  const choices = constraint.get("enum");
  if (choices instanceof NativeJsonDomArray) {
    for (const choice of choices)
      if (choice?.getValue("System.String") === value3)
        return true;
  }
  return false;
}
function hasAllowedConstraint(node3, property7, definitions, value3) {
  for (const constraint of constraints(node3, property7, definitions))
    if (allows(constraint, value3.getString()))
      return true;
  return false;
}
function rulesScore(schema4, value3) {
  const type3 = schema4.get("type");
  const wrongType = type3 instanceof NativeJsonDomValue && stringValue3(type3) !== value3.valueKind.toLowerCase();
  let properties3 = 0;
  if (value3.valueKind === "Object") {
    const required12 = schema4.get("required");
    if (required12 instanceof NativeJsonDomArray) {
      for (const name of required12)
        if (!value3.tryGetProperty(stringValue3(name)))
          properties3++;
    }
    const additional = schema4.get("additionalProperties");
    if (additional instanceof NativeJsonDomValue) {
      const allowed2 = additional.tryGetValue("System.Boolean");
      if (allowed2.success && allowed2.value === false) {
        const declared = schema4.get("properties");
        if (declared instanceof NativeJsonDomObject) {
          for (const property7 of value3.enumerateObject())
            if (!declared.containsKey(property7.name))
              properties3++;
        }
      }
    }
  }
  return [wrongType, properties3];
}
var compareScore = (left, right) => Number(left[0]) - Number(right[0]) || left[1] - right[1];
function selectControl(node3, field3, definitions) {
  const reference = node3.get("$ref");
  if (reference !== null)
    selectControl(definitions.get(referenceName(reference)), field3, definitions);
  const branches = node3.get("oneOf"), control = field3.tryGetProperty("L_Type");
  if (branches instanceof NativeJsonDomArray && control?.valueKind === "String") {
    const selected = singleOrDefault(branches, (branch) => hasAllowedConstraint(branch, "L_Type", definitions, control));
    if (selected !== void 0 && selected !== null)
      node3.set("oneOf", new NativeJsonDomArray([selected.deepClone()]));
    for (const branch of node3.get("oneOf").asArray())
      selectControl(branch, field3, definitions);
  }
  const rules3 = node3.get("properties")?.get("Rules"), value3 = field3.tryGetProperty("Rules");
  if (rules3 instanceof NativeJsonDomObject && rules3.get("oneOf") instanceof NativeJsonDomArray && value3) {
    const ranked = [...rules3.get("oneOf").asArray()].map((schema4) => ({ schema: schema4, score: rulesScore(schema4, value3) })).sort((left, right) => compareScore(left.score, right.score));
    if (ranked.length > 1 && compareScore(ranked[0].score, ranked[1].score) < 0)
      rules3.set("oneOf", new NativeJsonDomArray([ranked[0].schema.deepClone()]));
  }
  const parts2 = node3.get("allOf");
  if (parts2 instanceof NativeJsonDomArray)
    for (const part3 of parts2)
      selectControl(part3, field3, definitions);
}
function describeNativeFormReportFieldSchema(snapshot, input2, failingIndexes) {
  if (!failingIndexes.size)
    return [];
  const settings3 = input2.tryGetProperty("settings"), fields2 = settings3?.tryGetProperty("Fields");
  if (!settings3 || fields2?.valueKind !== "Array")
    return [];
  const resource8 = singleOrDefault(snapshot.resources, (document) => document.relativePath === "schemas/workflow/formreport/fields/schema.json");
  if (!resource8)
    throw new NativeFormReportSchemaResourceError();
  const definitions = NativeJsonDomNode.parse(resource8.content, void 0, {}, snapshot.jsonDomHashContext).get("$defs").asObject(), issues = [];
  const entries2 = [...fields2.enumerateArray()];
  for (const index3 of [...failingIndexes].sort((left, right) => left - right)) {
    if (index3 < 0 || index3 >= fields2.getArrayLength())
      continue;
    const field3 = entries2[index3], system2 = field3.valueKind === "Object" ? field3.tryGetProperty("IsSystem") : void 0;
    if (!system2 || !["True", "False"].includes(system2.valueKind))
      continue;
    const isSystem = system2.valueKind === "True", discriminator = isSystem ? "Key" : "Type", identity2 = field3.tryGetProperty(discriminator);
    if (identity2?.valueKind !== "String")
      continue;
    const candidates2 = definitions.get(isSystem ? "systemField" : "variableField").get("oneOf").asArray();
    const selected = singleOrDefault(candidates2, (candidate2) => hasAllowedConstraint(candidate2, discriminator, definitions, identity2));
    if (selected === void 0 || selected === null)
      continue;
    const definitionName = referenceName(selected.get("$ref")), projected = definitions.deepClone();
    selectControl(projected.get(definitionName), field3, projected);
    const schema4 = new NativeJsonDomObject([
      ["$defs", projected],
      ["$ref", NativeJsonDomValue.create("#/$defs/" + definitionName, nativeJsonDomTypes.string)]
    ], void 0, snapshot.jsonDomHashContext);
    const result3 = compileNativeJsonSchemaRaw(schema4.toJsonString()).evaluateHierarchyText(field3.getRawText());
    const seen = /* @__PURE__ */ new Set();
    let count5 = 0;
    for (const detail of getNativeSchemaListDetails(result3)) {
      if (detail.valid)
        continue;
      for (const [keyword, message2] of Object.entries(detail.errors)) {
        if (["oneOf", "allOf", "properties"].includes(keyword))
          continue;
        const path = "/settings/Fields/" + index3 + detail.path, key2 = JSON.stringify([path, keyword, message2]);
        if (seen.has(key2))
          continue;
        seen.add(key2);
        issues.push({ path, schemaPath: detail.evaluationPath, keyword, message: message2 });
        if (++count5 === 8)
          break;
      }
      if (count5 === 8)
        break;
    }
  }
  return issues;
}

// dist/core/domains/form-report/schema-issue-formatting.js
function arrayAt(array19, index3) {
  if (index3 < 0 || index3 >= array19.getArrayLength())
    throw new NativeJsonValueError("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values. (Parameter 'index')");
  let at6 = 0;
  for (const element18 of array19.enumerateArray())
    if (at6++ === index3)
      return element18;
  throw new Error("The JSON array changed during enumeration.");
}
function reportFieldIndex(path, culture) {
  const prefix4 = "/settings/Fields/";
  return path.startsWith(prefix4) ? tryParseNativeCurrentCultureInt32(path.slice(prefix4.length).split("/")[0], culture) : null;
}
function failingFieldIndexes(details, culture) {
  const indexes = /* @__PURE__ */ new Set();
  for (const detail of details) {
    if (detail.path !== "/settings/Fields" || !Object.hasOwn(detail.errors, "items"))
      continue;
    const message2 = detail.errors.items, start = message2.indexOf("["), end = message2.indexOf("]", start + 1);
    if (start < 0 || end < 0)
      continue;
    for (const value3 of message2.slice(start + 1, end).split(",")) {
      const index3 = tryParseNativeCurrentCultureInt32(trimBuilderWhitespace(value3), culture);
      if (index3 !== null)
        indexes.add(index3);
    }
  }
  return indexes;
}
function findFilterDefinitions(node3) {
  const definitions = node3 instanceof NativeJsonDomObject ? node3.get("$defs") : null;
  if (definitions instanceof NativeJsonDomObject && definitions.containsKey("conditionCore") && definitions.containsKey("conditionGroup"))
    return definitions;
  const children3 = node3 instanceof NativeJsonDomObject ? node3.values : node3 instanceof NativeJsonDomArray ? node3 : [];
  for (const child2 of children3) {
    const found = findFilterDefinitions(child2);
    if (found !== null)
      return found;
  }
  return null;
}
function filterOperatorBranches(node3) {
  const result3 = /* @__PURE__ */ new Map(), definitions = findFilterDefinitions(node3), branches = definitions?.get("condition")?.get("oneOf");
  if (!(branches instanceof NativeJsonDomArray))
    return result3;
  for (let index3 = 0; index3 < branches.count; index3++) {
    const name = branches.getAt(index3).get("$ref").getValue("System.String").split("/").at(-1);
    const parts2 = definitions.get(name)?.get("allOf")?.asArray();
    for (const part3 of parts2 ?? []) {
      const op = part3?.get("properties")?.get("op"), values3 = op?.get("enum"), constant = op?.get("const");
      if (values3 instanceof NativeJsonDomArray)
        for (const value3 of values3)
          result3.set(value3.getValue("System.String"), index3);
      if (constant instanceof NativeJsonDomValue)
        result3.set(constant.getValue("System.String"), index3);
    }
  }
  return result3;
}
function filterCondition(input2, path, culture) {
  const prefix4 = "/settings/Filters/";
  if (!path.startsWith(prefix4))
    return void 0;
  const settings3 = input2.tryGetProperty("settings"), filters = settings3?.tryGetProperty("Filters");
  if (!settings3 || filters?.valueKind !== "Array")
    return void 0;
  const parts2 = path.slice(prefix4.length).split("/"), index3 = tryParseNativeCurrentCultureInt32(parts2[0], culture);
  if (index3 === null || index3 < 0 || index3 >= filters.getArrayLength())
    return void 0;
  let condition = arrayAt(filters, index3);
  if (parts2.length > 2 && parts2[1] === "conditions") {
    const childIndex = tryParseNativeCurrentCultureInt32(parts2[2], culture);
    if (childIndex !== null && condition.valueKind === "Object") {
      const children3 = condition.tryGetProperty("conditions");
      if (children3?.valueKind === "Array" && childIndex >= 0 && childIndex < children3.getArrayLength())
        condition = arrayAt(children3, childIndex);
    }
  }
  return condition.valueKind === "Object" ? condition : void 0;
}
function mismatchedFilterBranch(issue4, input2, branches, culture) {
  const condition = filterCondition(input2, issue4.path, culture);
  if (!condition)
    return false;
  const choices = [...issue4.schemaPath.matchAll(/\/oneOf\/(?<index>[0-9]+)\//g)];
  if (!choices.length)
    return false;
  const isChild = issue4.path.includes("/conditions/"), isGroup2 = condition.tryGetProperty("conditions") !== void 0;
  if (Number(choices[0].groups.index) !== (isChild || isGroup2 ? 1 : 0))
    return true;
  const op = condition.tryGetProperty("op");
  if (choices.length <= 1 || isGroup2 || op?.valueKind !== "String")
    return false;
  const expected2 = branches.get(op.getString());
  return expected2 !== void 0 && Number(choices[1].groups.index) !== expected2;
}
function mismatchedFieldKindBranch(issue4, input2, culture) {
  const index3 = reportFieldIndex(issue4.path, culture);
  if (index3 === null)
    return false;
  const fields2 = input2.tryGetProperty("settings")?.tryGetProperty("Fields");
  if (fields2?.valueKind !== "Array" || index3 >= fields2.getArrayLength())
    return false;
  const system2 = arrayAt(fields2, index3).tryGetProperty("IsSystem");
  return system2?.valueKind === "True" ? issue4.schemaPath.includes("/$ref/oneOf/1/") : system2?.valueKind === "False" ? issue4.schemaPath.includes("/$ref/oneOf/0/") : false;
}
var slashes = (value3) => [...value3].filter((character) => character === "/").length;
function issuePriority(issue4) {
  return issue4.keyword === "items" && ordinalIgnoreCaseKey(issue4.message).includes(ordinalIgnoreCaseKey("failing indexes")) ? 0 : ["const", "type", "enum", "required", "pattern", "format"].includes(issue4.keyword) ? 1 : ["oneOf", "allOf", "properties"].includes(issue4.keyword) ? 3 : 2;
}
function formatNativeFormReportSchemaIssues(validation5, input2, schemaJson, snapshot, culture) {
  const details = getNativeSchemaListDetails(validation5), failingIndexes = failingFieldIndexes(details, culture);
  const fieldIssues = describeNativeFormReportFieldSchema(snapshot, input2, failingIndexes);
  const describedFields = new Set(fieldIssues.map((issue4) => reportFieldIndex(issue4.path, culture) ?? -1));
  const branches = filterOperatorBranches(NativeJsonDomNode.parse(schemaJson, void 0, {}, snapshot.jsonDomHashContext)), seen = /* @__PURE__ */ new Set(), issues = [];
  for (const detail of details) {
    if (detail.valid)
      continue;
    for (const [keyword, message2] of Object.entries(detail.errors)) {
      const issue4 = { path: detail.path, schemaPath: detail.evaluationPath, keyword, message: message2 }, index3 = reportFieldIndex(issue4.path, culture);
      if (issue4.schemaPath.includes("/contains/") && slashes(issue4.path) > 2 || index3 !== null && (!failingIndexes.has(index3) || describedFields.has(index3)) || mismatchedFieldKindBranch(issue4, input2, culture) || mismatchedFilterBranch(issue4, input2, branches, culture))
        continue;
      const key2 = JSON.stringify([issue4.path, keyword, message2]);
      if (seen.has(key2))
        continue;
      seen.add(key2);
      issues.push(issue4);
    }
  }
  issues.sort((left, right) => issuePriority(left) - issuePriority(right) || slashes(right.path) - slashes(left.path));
  return [...issues.slice(0, 40), ...fieldIssues].map((issue4) => {
    const index3 = reportFieldIndex(issue4.path, culture), fields2 = index3 === null ? void 0 : input2.tryGetProperty("settings")?.tryGetProperty("Fields");
    const field3 = index3 !== null && fields2?.valueKind === "Array" && index3 < fields2.getArrayLength() ? arrayAt(fields2, index3) : void 0;
    const fieldValue = (name) => {
      const value3 = field3?.valueKind === "Object" ? field3.tryGetProperty(name) : void 0;
      return value3?.valueKind === "String" ? value3.getString() : null;
    };
    let fieldKey = fieldValue("Key");
    if (fieldKey === null) {
      const left = filterCondition(input2, issue4.path, culture)?.tryGetProperty("left");
      if (left?.valueKind === "String")
        fieldKey = left.getString();
    }
    return { ...issue4, fieldKey, fieldName: fieldValue("Label"), sourceType: fieldValue("Type"), controlType: fieldValue("L_Type") };
  });
}

// dist/core/domains/form-report/native-schema-validation.js
function validateCompleteNativeFormReportDefinitionSchema(input2, phase, schemas, hasCustomViews = false) {
  const schemaJson = phase === "settings" ? schemas.inputSchemaJson : schemas.resultSchemaJson;
  const validation5 = compileNativeJsonSchemaRaw(schemaJson, schemas.options).evaluateHierarchyText(input2.getRawText());
  if (validation5.valid || phase === "definition" && hasCustomViews)
    return { valid: true };
  return {
    valid: false,
    code: "formreport_definition_invalid",
    message: phase === "settings" ? "Form Report settings do not match the authoritative Schema." : "The generated Form Report result does not match the authoritative Schema.",
    issues: formatNativeFormReportSchemaIssues(validation5, input2, schemaJson, schemas.snapshot, schemas.culture)
  };
}

// dist/core/domains/form-report/definition-consumer.js
var reject3 = (code, message2) => ({ valid: false, code, message: message2 });
var errorMessage = (error2) => error2 instanceof Error ? error2.message : String(error2);
function buildCompleteFormReportInputSchema(resultSchema) {
  const root2 = resultSchema && typeof resultSchema === "object" && !Array.isArray(resultSchema) ? resultSchema : void 0;
  const definitions = root2?.$defs;
  if (!definitions?.formReportSettings)
    throw new Error("Form Report Schema 'schemas/workflow/formreport/schema.json' must define $defs.formReportSettings.");
  const schema4 = {
    type: "object",
    additionalProperties: false,
    required: ["name", "description", "settings"],
    properties: {
      name: { type: "string", minLength: 1, pattern: "\\S", description: "Confirmed Form Report display name." },
      description: { type: "string", description: "Confirmed Form Report description. Use an empty string when none was requested." },
      settings: structuredClone(definitions.formReportSettings),
      allowViewDetails: { type: "boolean", default: true, description: "Whether clicking a record in the default report view opens its details." },
      hasCustomViews: { type: "boolean", default: false, description: "True when any approved view needs configuration, including sorting, columns, filters, access or type-specific settings on the standard/default view." }
    },
    $defs: structuredClone(definitions)
  };
  const visit3 = (node3) => {
    if (node3 && typeof node3 === "object" && !Array.isArray(node3)) {
      const properties3 = node3.properties;
      if (properties3 && typeof properties3 === "object" && !Array.isArray(properties3) && properties3.key && typeof properties3.key === "object" && !Array.isArray(properties3.key) && Object.hasOwn(properties3, "pre") && Object.hasOwn(properties3, "op")) {
        properties3.key.description = "Tool-owned condition UUID. Omit for new conditions; preserve a loaded key on update. The Tool generates missing IDs and normalizes UUID formatting.";
        if (Array.isArray(node3.required))
          node3.required = node3.required.filter((v) => v !== "key");
      }
      for (const child2 of Object.values(node3))
        visit3(child2);
    } else if (Array.isArray(node3))
      for (const child2 of node3)
        visit3(child2);
  };
  visit3(schema4);
  return schema4;
}
async function buildCompleteFormReportDefinition(input2, context3) {
  if (!input2.settings || typeof input2.settings !== "object" || Array.isArray(input2.settings))
    return reject3("formreport_definition_invalid", "Form Report settings must be an object.");
  if (context3.isEditingExisting || context3.operation?.toLowerCase() === "update")
    return reject3("formreport_update_requires_mutation", "Load and prepare the existing report, then use formreport_mutate; do not resubmit the complete settings.");
  let approvedViews;
  try {
    approvedViews = await context3.loadApprovedViews();
  } catch (error2) {
    if (!(error2 instanceof FormReportValidationError))
      context3.onUnexpectedFailure(error2, "report_view_plan");
    return reject3("report_view_plan_invalid", errorMessage(error2));
  }
  const hasCustomViews = (approvedViews?.length ?? 0) > 0 || input2.hasCustomViews === true, key2 = context3.workflowKey?.trim();
  if (!key2)
    return reject3("workflow_key_required", "The authoritative Workflow key is required to build a Form Report definition.");
  if (context3.definition)
    return reject3("formreport_definition_already_set", "The Form Report definition has already been set for this task.");
  let allowViewDetails = input2.allowViewDetails ?? true;
  const defaults2 = approvedViews?.filter((v) => v.isDefault) ?? [];
  if (defaults2.length > 1)
    throw new Error("Sequence contains more than one matching element");
  const policy = defaults2[0]?.settings?.filter((s) => s.path === "LayoutView/Attr_IsViewDetail") ?? [];
  if (policy.length > 1)
    throw new Error("Sequence contains more than one matching element");
  if (typeof policy[0]?.value === "boolean")
    allowViewDetails = policy[0].value;
  let settings3;
  try {
    const normalized = normalizeFormReportFilterKeys(normalizeFormReportSystemSettings(input2.settings), context3.nextGuid);
    if (context3.sourceWorkflow && (context3.sourceWorkflow.key !== key2 || context3.sourceWorkflow.workflowType !== 2))
      throw new FormReportValidationError("The supplied source variables belong to another Workflow.");
    settings3 = normalizeFormReportSourceSettings(normalized, context3.sourceWorkflow?.variables);
    const approved = await context3.validateApprovedFields(settings3);
    if (approved)
      return approved;
  } catch (error2) {
    if (!(error2 instanceof FormReportValidationError))
      context3.onUnexpectedFailure(error2, "formreport_settings");
    return reject3("formreport_definition_invalid", errorMessage(error2));
  }
  const schemaOptions = context3.schemaReferences ? { references: context3.schemaReferences } : {};
  const schemaInput = { name: input2.name, description: input2.description, settings: settings3, allowViewDetails, hasCustomViews };
  if (context3.nativeSchemas) {
    const validation5 = validateCompleteNativeFormReportDefinitionSchema(context3.nativeSchemas.serialize(schemaInput, "default"), "settings", context3.nativeSchemas);
    if (!validation5.valid)
      return { ...validation5, issues: validation5.issues };
  } else {
    const validation5 = compileJsonSchema(context3.inputSchema, schemaOptions).evaluate(schemaInput);
    if (!validation5.valid)
      return { valid: false, code: "formreport_definition_invalid", message: "Form Report settings do not match the authoritative Schema.", issues: validation5.issues };
  }
  const id11 = context3.nextId();
  let fields2;
  try {
    fields2 = createCompleteFormReportFields(context3.nextId, settings3);
    await context3.validateFields(fields2, 32);
  } catch (error2) {
    if (!(error2 instanceof FormReportValidationError || error2 instanceof SyntaxError))
      context3.onUnexpectedFailure(error2, "formreport_fields");
    return reject3("formreport_definition_invalid", "The generated backing fields are invalid: " + errorMessage(error2));
  }
  const definition2 = {
    listInfo: createReportListInfo(id11, input2.name, input2.description, 32, allowViewDetails),
    fields: fields2,
    views: hasCustomViews ? [] : [{ LayoutID: int64(context3.nextId()), Type: 0, Title: "All Items", LayoutView: { Attr_IsViewDetail: allowViewDetails }, Ext1: { Url: "all-items" }, IsDefault: true, IsItemPerm: false, Read: [] }],
    formreport: { ID: id11, DefKey: key2, Name: input2.name.trim(), Description: input2.description.trim(), Attr: JSON.stringify({ isViewDetail: allowViewDetails, isExport: true }), Settings: JSON.stringify(settings3) }
  };
  if (context3.nativeSchemas) {
    const validation5 = validateCompleteNativeFormReportDefinitionSchema(context3.nativeSchemas.serialize(definition2, "context"), "definition", context3.nativeSchemas, hasCustomViews);
    if (!validation5.valid)
      return { ...validation5, issues: validation5.issues };
  } else {
    const resultValidation = compileJsonSchema(context3.resultSchema, schemaOptions).evaluate(definition2);
    if (!hasCustomViews && !resultValidation.valid)
      return { valid: false, code: "formreport_definition_invalid", message: "The generated Form Report result does not match the authoritative Schema.", issues: resultValidation.issues };
  }
  return deepFreeze({
    valid: true,
    definition: definition2,
    customViewsPending: hasCustomViews,
    appliedCustomViewIds: [],
    ...approvedViews ? { approvedViews: structuredClone(approvedViews) } : {},
    ...context3.approvedViewApplicationCategory !== void 0 ? { approvedViewApplicationCategory: context3.approvedViewApplicationCategory } : {}
  });
}
function buildCompleteFormReportDefinitionWithNativeSchema(input2, context3, schemas) {
  return buildCompleteFormReportDefinition(input2, { ...context3, nativeSchemas: schemas });
}

// dist/core/domains/app/custom-service.js
var CustomServiceValidationError = class extends Error {
};
var object27 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var reject4 = (code, message2) => ({ kind: "rejected", code, message: message2 });
function validateCustomServiceVariables(config4) {
  for (const group4 of [config4.params, config4.connections, config4.outputs])
    if (new Set(group4.map((variable5) => ordinalIgnoreCaseKey(variable5.id))).size !== group4.length)
      throw new CustomServiceValidationError("Variable IDs must be unique ignoring case within each group.");
}
function customServiceConfigurationSchema(resultSchema) {
  if (!object27(resultSchema) || !object27(resultSchema.properties) || !Array.isArray(resultSchema.required))
    throw new Error("Invalid fixed Custom Service result Schema.");
  const schema4 = structuredClone(resultSchema);
  delete schema4.properties.DraftCode;
  schema4.required = schema4.required.filter((value3) => value3 !== "DraftCode");
  return schema4;
}
function customServiceInitializeInputSchema(resultSchema) {
  return { type: "object", additionalProperties: false, required: ["configuration"], properties: { configuration: customServiceConfigurationSchema(resultSchema) } };
}
function approvedDesign(input2) {
  if (!input2?.trim())
    throw new CustomServiceValidationError("The approved service design is required.");
  try {
    const value3 = JSON.parse(input2);
    if (object27(value3) && typeof value3.ApprovedDesign === "string")
      return value3.ApprovedDesign;
  } catch {
  }
  return input2;
}
var existingCodeEditingInstructions = `Read the existing document once with getCode. If it returns the complete current
document, edit from that code and lineLengths; do not repeat it with getCodeRange
or query getDocumentSymbols for declarations already visible. Read again only if
the prior result was incomplete or a changed document leaves the target unknown.
For applyEdits, use the documentVersion and zero-based positions from that read.
All edits in one batch refer to the same original document. Symbol Range and
SelectionRange may end at an identifier, not at the end of its declaration.
To add a declaration after a statement, insert at the next line's character 0,
or at the current line's reported lineLengths value with a leading newline.
Never insert between a variable name and its initializer. Check the exact line
text and its reported length before forming each range; do not guess columns.
After the write, call validateCode directly. Repair any reported syntax errors
and validate the new version; complete only after valid:true for that version.`;
function initializeCompleteCustomService(configuration2, context3) {
  if (context3.state.service)
    return reject4("custom_service_already_initialized", "Service already assembled.");
  if (!compileJsonSchema(customServiceConfigurationSchema(context3.resultSchema)).evaluate(configuration2).valid)
    return reject4("custom_service_invalid", "Supply service metadata and variables without DraftCode.");
  const definition2 = { ...structuredClone(configuration2), DraftCode: "" };
  try {
    if (definition2.Category !== context3.applicationCategory)
      throw new CustomServiceValidationError("Category must match the current host application.");
    if (definition2.ID !== context3.existing?.ID)
      throw new CustomServiceValidationError("Use the existing service ID only for editing; omit ID for creation.");
    if (!Object.hasOwn(configuration2, "Description") && context3.existing?.Description !== void 0)
      definition2.Description = context3.existing.Description;
    validateCustomServiceVariables(definition2.DraftConfig);
    if (!context3.compiler)
      throw new CustomServiceValidationError("The host must configure the service compiler.");
    const initial = context3.existing?.DraftCode.trim() ? { codeType: "service", language: "typescript", code: context3.existing.DraftCode, documentVersion: 0 } : void 0;
    const task2 = approvedDesign(context3.taskInput);
    return deepFreeze({ kind: "prepared", definition: definition2, editorRequest: {
      agentType: context3.editor.agentType,
      displayTitle: "Edit service source",
      operationKey: "custom-service:draft-code",
      startMode: "executeApprovedPlan",
      ...initial ? { initialDefinition: initial } : {},
      userMessage: {
        codeType: "service",
        task: task2,
        service: { Name: definition2.Name, ...definition2.Description !== void 0 ? { Description: definition2.Description } : {}, DraftConfig: structuredClone(definition2.DraftConfig) },
        ...initial ? { editingInstructions: existingCodeEditingInstructions } : {}
      }
    } });
  } catch (error2) {
    if (!(error2 instanceof CustomServiceValidationError))
      throw error2;
    return reject4("custom_service_invalid", error2.message);
  }
}
async function resumeCompleteCustomService(definition2, codeRunId, children3, context3) {
  if (children3.length !== 1)
    return reject4("custom_service_code_invalid", "Exactly one service code result is required.");
  const child2 = children3[0];
  if (child2.terminalError)
    return { kind: "terminal", ...structuredClone(child2.terminalError) };
  if (!child2.isSuccessful || !child2.artifact)
    return child2.structuredOutcome !== void 0 ? { kind: "outcome", content: structuredClone(child2.structuredOutcome) } : reject4("custom_service_code_failed", child2.errorMessage ?? "Service code editing did not complete.");
  const artifact = child2.artifact;
  if (child2.task.agentType !== context3.editor.agentType || child2.task.parentRunId !== context3.parentRunId || child2.task.runId !== codeRunId || artifact.runId !== codeRunId || artifact.artifactType !== context3.editor.outputArtifactType || artifact.schemaVersion !== context3.editor.outputSchemaVersion || contentDigest(artifact.content) !== artifact.contentHash)
    return reject4("custom_service_code_invalid", "Service code artifact does not match this editor task.");
  let code;
  try {
    code = JSON.parse(artifact.content);
  } catch {
    return reject4("custom_service_code_invalid", "Invalid service code document JSON.");
  }
  if (!object27(code) || code.codeType !== "service" || code.language !== "typescript" || typeof code.documentVersion !== "number" || !Number.isInteger(code.documentVersion) || code.documentVersion < 1 || code.documentVersion > 2147483647 || typeof code.code !== "string" || !code.code.trim())
    return reject4("custom_service_code_invalid", "The service editor must return a written TypeScript service document.");
  if (context3.state.service) {
    if (context3.state.codeArtifactHash !== artifact.contentHash || context3.state.codeArtifactRunId !== artifact.runId)
      return reject4("custom_service_code_invalid", "A different code artifact has already completed this service.");
    return deepFreeze({ kind: "complete", message: "Complete custom service draft assembled.", service: structuredClone(context3.state.service), state: structuredClone(context3.state) });
  }
  if (!context3.compiler)
    return reject4("custom_service_code_invalid", "The service compiler is unavailable.");
  const validation5 = await validateCustomCode("service", code.code, context3.compiler);
  if (!validation5.valid)
    return { kind: "rejected", code: "custom_service_code_invalid", message: "Service code validation failed.", diagnostics: validation5.diagnostics };
  const service = { ...structuredClone(definition2), ID: definition2.ID ?? context3.nextId(), DraftCode: code.code };
  if (!compileJsonSchema(context3.resultSchema).evaluate(service).valid)
    return reject4("custom_service_code_invalid", "Complete service does not match its Schema.");
  return deepFreeze({ kind: "complete", message: "Complete custom service draft assembled.", service, state: { service: structuredClone(service), codeArtifactRunId: artifact.runId, codeArtifactHash: artifact.contentHash } });
}
function findKey(value3, name) {
  return Object.keys(value3).find((key2) => ordinalIgnoreCaseKey(key2) === ordinalIgnoreCaseKey(name)) ?? name;
}
function findHostKey(value3, name) {
  return Object.keys(value3).reverse().find((key2) => ordinalIgnoreCaseKey(key2) === ordinalIgnoreCaseKey(name)) ?? name;
}
function variablesFromHost(value3) {
  if (!object27(value3))
    throw new CustomServiceValidationError("Missing service variable configuration.");
  const group4 = (name) => {
    const items = value3[findHostKey(value3, name)];
    if (items === void 0)
      return [];
    if (!Array.isArray(items))
      throw new CustomServiceValidationError("Invalid service variable configuration.");
    return items.map((item3) => {
      if (!object27(item3))
        throw new CustomServiceValidationError("Invalid service variable configuration.");
      const id11 = item3[findHostKey(item3, "id")], type3 = item3[findHostKey(item3, "type")], desc = item3[findHostKey(item3, "desc")];
      if (typeof id11 !== "string" || typeof type3 !== "string" || desc != null && typeof desc !== "string")
        throw new CustomServiceValidationError("Invalid service variable configuration.");
      return { id: id11, type: type3, ...typeof desc === "string" ? { desc } : {} };
    });
  };
  return { params: group4("params"), connections: group4("connections"), outputs: group4("outputs") };
}
function customServiceFromHost(value3, category3) {
  return {
    ID: value3.ID,
    Category: category3,
    Name: value3.Name,
    ...value3.Description !== void 0 ? { Description: value3.Description } : {},
    ImplType: String(value3.ImplType),
    DraftCode: value3.DraftCode,
    DraftConfig: variablesFromHost(value3.DraftConfig)
  };
}
function customServiceToHost(value3, existing) {
  if (!value3.ID || !/^[+-]?\d+$/.test(value3.ID.trim()) || BigInt(value3.ID) < -9223372036854775808n || BigInt(value3.ID) > 9223372036854775807n)
    throw new CustomServiceValidationError("Invalid service Int64 ID.");
  if (!/^[+-]?\d+$/.test(value3.ImplType.trim()) || BigInt(value3.ImplType) < -2147483648n || BigInt(value3.ImplType) > 2147483647n)
    throw new CustomServiceValidationError("Invalid service implementation type.");
  const root2 = object27(existing?.DraftConfig) ? structuredClone(existing.DraftConfig) : {};
  for (const name of ["params", "connections", "outputs"]) {
    const key2 = findKey(root2, name), previous = root2[key2];
    root2[key2] = value3.DraftConfig[name].map((variable5) => {
      const matches7 = Array.isArray(previous) ? previous.filter((item4) => object27(item4) && typeof item4[findKey(item4, "id")] === "string" && ordinalIgnoreCaseKey(item4[findKey(item4, "id")]) === ordinalIgnoreCaseKey(variable5.id)) : [];
      if (matches7.length > 1)
        throw new Error("Sequence contains more than one matching element");
      const item3 = matches7[0] && object27(matches7[0]) ? structuredClone(matches7[0]) : {};
      item3[findKey(item3, "id")] = variable5.id;
      item3[findKey(item3, "type")] = variable5.type;
      if (variable5.desc !== void 0)
        item3[findKey(item3, "desc")] = variable5.desc;
      return item3;
    });
  }
  return {
    ID: String(BigInt(value3.ID)),
    Name: value3.Name,
    ...value3.Description !== void 0 ? { Description: value3.Description } : {},
    ImplType: Number(value3.ImplType),
    DraftCode: value3.DraftCode,
    DraftConfig: root2,
    Status: existing?.Status ?? 0,
    ...existing?.ExtData !== void 0 ? { ExtData: structuredClone(existing.ExtData) } : {}
  };
}
function prepareCompleteCustomServiceSave(artifact, context3) {
  if (contentDigest(artifact.content) !== artifact.contentHash || artifact.artifactType !== context3.executor.outputArtifactType || artifact.schemaVersion !== context3.executor.outputSchemaVersion)
    throw new CustomServiceValidationError("Prepared setting artifact identity or hash changed.");
  return prepareCustomServiceDefinitionSave(JSON.parse(artifact.content), context3);
}
function prepareCustomServiceDefinitionSave(value3, context3) {
  compileJsonSchema(context3.resultSchema).validate(value3);
  const service = structuredClone(value3);
  if (!context3.baseline && service.ID === void 0 && context3.allocatedCreateId !== void 0)
    service.ID = context3.allocatedCreateId;
  const id11 = service.ID;
  if (context3.targetServiceIds.length > 1 || context3.targetServiceIds.length === 1 && context3.targetServiceIds[0] !== id11 || service.Category !== context3.applicationCategory || !id11 || !/^[+-]?\d+$/.test(id11.trim()) || BigInt(id11) <= 0 || BigInt(id11) > 9223372036854775807n)
    throw new CustomServiceValidationError("Custom service identity or application scope differs from the approved plan.");
  if (context3.baseline && context3.baseline.ID !== id11)
    throw new CustomServiceValidationError("Custom service baseline identity differs from the approved plan.");
  if (service.Description === void 0 && context3.baseline?.Description !== void 0)
    service.Description = context3.baseline.Description;
  validateCustomServiceVariables(service.DraftConfig);
  return deepFreeze(customServiceToHost(service, context3.baseline));
}
var sameValue = (a, b) => {
  if (a === b)
    return true;
  if (Array.isArray(a) && Array.isArray(b))
    return a.length === b.length && a.every((v, i) => sameValue(v, b[i]));
  return object27(a) && object27(b) && Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((key2) => Object.hasOwn(b, key2) && sameValue(a[key2], b[key2]));
};
function customServiceReadbackDifferences(expected2, actual) {
  const a = expected2, b = actual;
  return [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].filter((key2) => !sameValue(a[key2], b[key2]));
}

// dist/core/domains/app/custom-service-json.js
var variable4 = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.CustomServiceVariable", members: [
  { name: "Id", jsonName: "id", type: { kind: "string" }, required: true },
  { name: "Type", jsonName: "type", type: { kind: "string" }, required: true },
  { name: "Description", jsonName: "desc", type: { kind: "string" } }
] };
var config3 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.CustomServiceDraftConfig",
  members: ["Params", "Connections", "Outputs"].map((name) => ({ name, jsonName: name.toLowerCase(), type: { kind: "array", element: variable4 }, defaultValue: [] }))
};
var save = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.CustomServiceSaveData", members: [
  { name: "ID", jsonName: "ID", type: { kind: "string" } },
  { name: "Category", jsonName: "Category", type: { kind: "string" }, required: true },
  { name: "Name", jsonName: "Name", type: { kind: "string" }, required: true },
  { name: "Description", jsonName: "Description", type: { kind: "string" } },
  { name: "ImplType", jsonName: "ImplType", type: { kind: "string" }, defaultValue: "0" },
  { name: "DraftCode", jsonName: "DraftCode", type: { kind: "string" }, required: true },
  { name: "DraftConfig", jsonName: "DraftConfig", type: config3, required: true }
] };
var definition = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.CustomServiceDefinition", members: [
  { name: "ID", jsonName: "ID", type: { kind: "int64", longString: true } },
  { name: "Name", jsonName: "Name", type: { kind: "string" }, required: true },
  { name: "Description", jsonName: "Description", type: { kind: "string" } },
  { name: "ImplType", jsonName: "ImplType", type: { kind: "int32" } },
  { name: "Status", jsonName: "Status", type: { kind: "int32" } },
  { name: "DraftCode", jsonName: "DraftCode", type: { kind: "string" }, required: true },
  { name: "DraftConfig", jsonName: "DraftConfig", type: { kind: "json-element" }, required: true },
  { name: "ExtData", jsonName: "ExtData", type: { kind: "json-element", nullable: true } }
] };
var types2 = { CustomServiceVariable: variable4, CustomServiceDraftConfig: config3, CustomServiceSaveData: save, CustomServiceDefinition: definition };
function deserializeNativeCustomServiceJson(text58, type3, options = "default") {
  return deserializeNativeJson(text58, types2[type3], options);
}
function serializeNativeCustomServiceJson(value3, type3, options = "default") {
  return serializeNativeJson(value3, types2[type3], options);
}
function readNativeCustomServiceDraftConfig(text58) {
  return deserializeNativeCustomServiceJson(text58, "CustomServiceDraftConfig");
}
var hostOptions = Object.freeze({ ...resolveNativeJsonSerializerPolicy("context"), propertyNameCaseInsensitive: true });
function customServiceFromCompleteNativeHost(value3, category3) {
  const DraftConfig = deserializeNativeCustomServiceJson(value3.DraftConfig.getRawText(), "CustomServiceDraftConfig", hostOptions);
  if (DraftConfig === null)
    throw Object.assign(new Error("Missing service variable configuration."), { exceptionType: "InvalidDataException" });
  return {
    ID: value3.ID.toString(),
    Category: category3,
    Name: value3.Name,
    Description: value3.Description,
    ImplType: value3.ImplType.toString(),
    DraftCode: value3.DraftCode,
    DraftConfig
  };
}

// dist/core/domains/app/portal-settings.js
var PORTAL_SETTINGS_RESOURCE_PATHS = ["schemas/app/service-portal/settings.schema.json", "schemas/app/appearance/schema.json"];
var PortalBasicConflictError = class extends Error {
};
var object28 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var same19 = (a, b) => a === b || a == null && b == null || Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => same19(v, b[i])) || object28(a) && object28(b) && Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((key2) => Object.hasOwn(b, key2) && same19(a[key2], b[key2]));
function portalSettingsChanges(next, before) {
  const result3 = {};
  for (const [key2, value3] of Object.entries(next))
    if (!before || !Object.hasOwn(before, key2) || !same19(value3, before[key2]))
      result3[key2] = object28(value3) ? portalSettingsChanges(value3, object28(before?.[key2]) ? before[key2] : void 0) : structuredClone(value3);
  return result3;
}
function buildCompletePortalSettingsSchema(resources3, referenceRoot = "#") {
  const read7 = (path) => {
    const value3 = JSON.parse(requireFixedResource(resources3, path, "Schema").content);
    if (!object28(value3))
      throw new Error("Required Service Portal settings schema must be an object: " + path);
    return value3;
  };
  const settings3 = read7(PORTAL_SETTINGS_RESOURCE_PATHS[0]);
  if (referenceRoot !== "#")
    delete settings3.$schema;
  const appearance = read7(PORTAL_SETTINGS_RESOURCE_PATHS[1]);
  if (!object28(appearance.$defs))
    throw new Error("The shared appearance schema must define $defs.");
  const definitions = {};
  settings3.$defs = definitions;
  const resolve3 = (node3) => {
    if (object28(node3)) {
      const path = node3.$ref, prefix4 = "../appearance/schema.json#/$defs/";
      if (typeof path === "string" && (path.startsWith(prefix4) || path.startsWith("#/$defs/"))) {
        const key2 = path.slice(path.startsWith(prefix4) ? prefix4.length : "#/$defs/".length);
        node3.$ref = referenceRoot + "/$defs/" + key2;
        if (!Object.hasOwn(definitions, key2)) {
          const definition2 = appearance.$defs[key2];
          if (definition2 === void 0 || definition2 === null)
            throw new Error("Unknown shared appearance definition: " + key2);
          definitions[key2] = structuredClone(definition2);
          resolve3(definitions[key2]);
        }
      }
      for (const child2 of Object.values(node3))
        resolve3(child2);
    } else if (Array.isArray(node3))
      for (const child2 of node3)
        resolve3(child2);
  };
  resolve3(settings3);
  return settings3;
}
function merge5(target6, patch) {
  for (const [key2, value3] of Object.entries(patch)) {
    const previous = target6[key2];
    if (object28(value3) && object28(previous))
      merge5(previous, value3);
    else
      target6[key2] = structuredClone(value3);
  }
}
function skipUnchangedArrays(schema4, input2, baseline, root2) {
  const reference = schema4.$ref;
  if (typeof reference === "string" && reference.startsWith("#/$defs/")) {
    const definition2 = root2.$defs[reference.slice("#/$defs/".length)];
    if (!object28(definition2))
      throw new Error("The Portal settings array reference must resolve to an object.");
    delete schema4.$ref;
    Object.assign(schema4, structuredClone(definition2));
  }
  for (const keyword of ["anyOf", "oneOf", "allOf"])
    if (Array.isArray(schema4[keyword])) {
      for (const alternative of schema4[keyword])
        if (object28(alternative))
          skipUnchangedArrays(alternative, input2, baseline, root2);
    }
  if (object28(input2) && object28(schema4.properties))
    for (const [key2, value3] of Object.entries(input2)) {
      const child2 = schema4.properties[key2];
      if (object28(child2))
        skipUnchangedArrays(child2, value3, object28(baseline) ? baseline[key2] : void 0, root2);
    }
  if (!Array.isArray(input2) || !Array.isArray(baseline) || schema4.type !== "array")
    return;
  const prefix4 = Array.isArray(schema4.prefixItems) ? schema4.prefixItems : [];
  schema4.prefixItems = prefix4;
  for (let index3 = 0; index3 < input2.length; index3++) {
    while (prefix4.length <= index3)
      prefix4.push(schema4.items === void 0 ? true : structuredClone(schema4.items));
    if (index3 >= baseline.length)
      continue;
    if (same19(input2[index3], baseline[index3]))
      prefix4[index3] = true;
    else {
      const item3 = input2[index3], old = baseline[index3];
      if (!object28(item3) || !object28(old))
        continue;
      input2[index3] = portalSettingsChanges(item3, old);
      const child2 = prefix4[index3];
      if (object28(child2))
        skipUnchangedArrays(child2, input2[index3], old, root2);
    }
  }
}
function validateCompletePortalSettings(patch, resources3, existing) {
  const input2 = portalSettingsChanges(patch, existing);
  if (Object.keys(input2).length === 0)
    return { valid: true, issues: [] };
  const oldMenu = existing?.["navigator-menu"];
  if (object28(input2["navigator-menu"]) && !Object.hasOwn(input2["navigator-menu"], "position") && object28(oldMenu) && oldMenu.position === "onheader")
    input2["navigator-menu"].position = oldMenu.position;
  const menu = input2["navigator-menu"];
  if (object28(menu) && menu.position === "onheader" && object28(oldMenu) && oldMenu.position !== "onheader" && object28(oldMenu.border)) {
    const border2 = structuredClone(oldMenu.border);
    if (object28(menu.border))
      merge5(border2, menu.border);
    menu.border = border2;
  }
  const schema4 = buildCompletePortalSettingsSchema(resources3);
  skipUnchangedArrays(schema4, input2, existing, schema4);
  return compileJsonSchema(schema4).evaluate(input2);
}
function mergeCompletePortalSettings(existing, patch) {
  const result3 = structuredClone(existing);
  merge5(result3, patch);
  return result3;
}
function verifyPortalBasicPatch(approvedBaseline, latest, patch) {
  const verify = (before, current, desired, path) => {
    for (const [name, value3] of Object.entries(desired)) {
      const original = before?.[name], actual = current?.[name];
      if (same19(actual, original) || same19(actual, value3))
        continue;
      const field3 = path + "." + name;
      if (object28(value3) && (object28(original) || original == null) && (object28(actual) || actual == null))
        verify(object28(original) ? original : void 0, object28(actual) ? actual : void 0, value3, field3);
      else
        throw new PortalBasicConflictError(field3 + " changed after approval. Review the current value in a new plan.");
    }
  };
  verify(approvedBaseline, latest, patch, "Portal");
}
function preparePortalSettings(approved, latest, patch, resources3) {
  assertJson({ approved, latest, patch });
  requireValue(object28(approved.Settings) && object28(latest.Settings) && object28(patch), "PortalSettingsObjectRequired", "Settings");
  verifyPortalBasicPatch(approved, latest, { Settings: patch });
  const validation5 = validateCompletePortalSettings(patch, resources3, latest.Settings);
  if (!validation5.valid)
    throw new JsonSchemaValidationError(validation5.issues);
  return deepFreeze({ ...structuredClone(latest), Settings: mergeCompletePortalSettings(latest.Settings, patch) });
}

// dist/core/domains/workflow/variable-mutation.js
var record38 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var categories = ["basic", "listref", "filter", "tempVars"];
var reject5 = (code, message2, details) => ({ accepted: false, code, message: message2, ...details ? { details } : {} });
function registry(value3) {
  assertJson(value3);
  const copy = structuredClone(object(value3, "variables"));
  copy.tempVars ??= [];
  serializeNativeValues(copy);
  return copy;
}
function serializeNativeValues(value3) {
  const entries2 = Array.isArray(value3.basic) ? value3.basic.filter(record38) : [];
  if (Array.isArray(value3.listref)) {
    for (const list8 of value3.listref.filter(record38))
      if (Array.isArray(list8.fields))
        entries2.push(...list8.fields.filter(record38));
  }
  for (const entry of entries2)
    if (entry.value === null)
      delete entry.value;
}
function duplicate(value3) {
  function unique3(entries2, property7) {
    const seen = /* @__PURE__ */ new Set();
    for (const entry of entries2) {
      const id11 = String(entry.id);
      if (seen.has(id11))
        return `Workflow variable registry contains duplicate ${property7} '${id11}'.`;
      seen.add(id11);
    }
  }
  for (const category3 of categories) {
    const error2 = unique3(value3[category3], `id in ${category3}`);
    if (error2)
      return error2;
  }
  for (const list8 of value3.listref) {
    const error2 = unique3(list8.fields, `field id in listref '${list8.id}'`);
    if (error2)
      return error2;
  }
}
function upsertWorkflowVariable(variables6, category3, variable5, resources3) {
  const normalized = category3.trim();
  if (!categories.includes(normalized))
    return reject5("workflow_variable_category_invalid", "Variable category must be basic, listref, filter, or tempVars.");
  if (!record38(variable5) || typeof variable5.id !== "string" || !variable5.id.trim())
    return reject5("workflow_variable_invalid", "The complete variable entry must contain a non-empty immutable ID.");
  const updated = registry(variables6), entries2 = updated[normalized], index3 = entries2.findIndex((entry) => record38(entry) && entry.id === variable5.id);
  if (index3 < 0)
    entries2.push(structuredClone(variable5));
  else
    entries2[index3] = structuredClone(variable5);
  const result3 = evaluateNativeWorkflowVariableSchema(updated, resources3);
  if (!result3.valid)
    return reject5("workflow_variable_invalid", "The updated Workflow variable registry does not match the authoritative Schema.", { issues: [...new Set(getNativeSchemaLeafIssues(result3))].slice(0, 20) });
  const error2 = duplicate(updated);
  if (error2)
    return reject5("workflow_variable_invalid", error2);
  serializeNativeValues(updated);
  return { accepted: true, variables: updated, content: { upserted: true, category: normalized, id: variable5.id, created: index3 < 0 } };
}
function deleteWorkflowVariable(variables6, category3, id11, forms, nodes2) {
  const normalized = category3.trim();
  if (!categories.includes(normalized))
    return reject5("workflow_variable_category_invalid", "Variable category must be basic, listref, filter, or tempVars.");
  const updated = registry(variables6), entries2 = updated[normalized];
  const normalizedId = entries2.some((entry) => entry.id === id11) ? id11 : id11.trim(), index3 = entries2.findIndex((entry) => entry.id === normalizedId);
  if (index3 < 0)
    return reject5("workflow_variable_not_found", `Workflow variable '${normalizedId}' was not found in '${normalized}'.`, { category: normalized, id: normalizedId });
  const values3 = /* @__PURE__ */ new Set([normalizedId]);
  if (normalized === "listref" && Array.isArray(entries2[index3].fields)) {
    for (const field3 of entries2[index3].fields)
      if (typeof field3.id === "string" && field3.id.trim())
        values3.add(field3.id);
  }
  for (const owned2 of [...values3])
    for (const prefix4 of ["__variables_", "__list_", "__filter_", "__temp_"])
      values3.add(prefix4 + owned2);
  const references2 = [];
  function visit3(value3, path) {
    if (references2.length >= 20)
      return;
    if (Array.isArray(value3))
      value3.forEach((child2, i) => visit3(child2, `${path}[${i}]`));
    else if (record38(value3))
      for (const [key2, child2] of Object.entries(value3))
        visit3(child2, `${path}.${key2}`);
    else if (typeof value3 === "string" && values3.has(value3))
      references2.push(path);
  }
  if (normalized === "listref") {
    for (const [i, entry] of updated.basic.entries()) {
      if (references2.length >= 20)
        break;
      if (record38(entry) && (entry.type === "list" || entry.type === "dict") && entry.value === normalizedId)
        references2.push(`$.definitionJson.variables.basic[${i}].value`);
    }
  }
  visit3(forms, "$.definitionJson.pageurls");
  visit3(nodes2, "$.definitionJson.childshapes");
  if (references2.length)
    return reject5("workflow_variable_in_use", `Workflow variable '${normalizedId}' is still referenced and cannot be deleted.`, { category: normalized, id: normalizedId, references: references2 });
  entries2.splice(index3, 1);
  const error2 = duplicate(updated);
  if (error2)
    return reject5("workflow_variable_invalid", error2);
  return { accepted: true, variables: updated, content: { deleted: true, category: normalized, id: normalizedId } };
}

// dist/core/domains/permissions/legacy.js
var roles = ["Manage", "Write", "Read"];
function validateDataListPermissionRole(role2, members2) {
  if (members2 == null || members2.length > maxPermissionPrincipals)
    permissionArgument(`permissions.${role2} requires valid memberships.`);
  const keys = /* @__PURE__ */ new Set();
  for (const member8 of members2) {
    if (member8 == null || permissionBlank(member8.Name) || !Number.isInteger(member8.Type) || member8.Type < 1 || member8.Type > 3 || member8.currentApplicationGroup && member8.Type !== 3)
      permissionArgument(`permissions.${role2} requires ID, Name and Type 1, 2 or 3.`);
    positivePermissionID(member8.ID);
    const key2 = `${member8.Type}:${member8.ID}:${member8.currentApplicationGroup === true ? "True" : "False"}`;
    if (keys.has(key2))
      permissionArgument(`permissions.${role2} contains duplicate identities.`);
    keys.add(key2);
    if (member8.ID === allPermissionIdentityID && (role2 === "Manage" || members2.length !== 1 || member8.Name !== "All" || member8.Type !== 2))
      permissionArgument("All must be the sole canonical identity in Read or Write; Manage forbids All.");
  }
}
function listGrants(role2, members2, application4) {
  return members2.map((member8) => ({ Role: role2, Principal: { Kind: member8.ID === allPermissionIdentityID ? "Everyone" : member8.Type === 1 ? "User" : member8.Type === 2 ? "Organization" : "Group", ID: member8.ID === allPermissionIdentityID ? null : member8.ID, Name: member8.Name, GroupScope: member8.Type === 3 ? member8.currentApplicationGroup ? "Application" : "Global" : null, GroupApplication: member8.currentApplicationGroup ? application4 : null } }));
}
function highestPermissionRoles(grants) {
  const result3 = /* @__PURE__ */ new Map();
  for (const grant2 of grants) {
    const key2 = permissionPrincipalKey(grant2.Principal), previous = result3.get(key2);
    if (previous == null || roles.indexOf(grant2.Role) < roles.indexOf(previous.Role))
      result3.set(key2, grant2);
  }
  return [...result3.values()];
}
function dataListPermissionsConfiguration(definition2, application4) {
  for (const role2 of roles)
    validateDataListPermissionRole(role2, definition2[role2]);
  return { Type: "ListRoles", BreakInherit: true, DirectGrants: highestPermissionRoles(roles.flatMap((role2) => listGrants(role2, definition2[role2], application4))) };
}
function validateDataListPermissionChanges(changes) {
  if (roles.every((role2) => changes[role2] == null))
    permissionArgument("Specify at least one Data List permission role.");
  for (const role2 of roles)
    if (changes[role2] != null)
      validateDataListPermissionRole(role2, changes[role2]);
}
function mergeDataListPermissionChanges(current, inherited, application4, changes) {
  validateDataListPermissionChanges(changes);
  const existing = current.BreakInherit ? current.DirectGrants : inherited;
  return { Type: "ListRoles", BreakInherit: true, DirectGrants: highestPermissionRoles(roles.flatMap((role2) => changes[role2] == null ? existing.filter((grant2) => grant2.Role === role2) : listGrants(role2, changes[role2], application4))) };
}
function invalid14(message2) {
  throw new PermissionDataError(message2);
}
function validateLegacyApp(permissions2) {
  if (permissions2.some((p) => ![1, 2, 4].includes(p.Perm)))
    invalid14("Permission levels must be 1 (read), 2 (write, including read), or 4 (manage, including write and read).");
  if (new Set(permissions2.map((p) => `${p.PermType}:${p.PermObjID}`)).size !== permissions2.length)
    invalid14("Each permission identity must occur only once.");
}
function projectLegacyAppPermissions(permissions2, scope) {
  validateLegacyApp(permissions2);
  const role2 = (level) => permissions2.filter((p) => p.Perm === level).map((p) => ({ ID: p.PermObjID.toString(), Type: p.PermType, Name: p.PermObjID === BigInt(allPermissionIdentityID) ? "All" : null }));
  return { AppID: scope.AppID, ListID: scope.ListSetID, Manage: role2(4), Write: role2(2), Read: role2(1) };
}
function applyLegacyAppPermissionChanges(existing, changes) {
  validateLegacyApp(existing);
  const slots = [...existing], free = [];
  const entries2 = new Map(existing.map((p, index3) => [`${p.PermType}:${p.PermObjID}`, index3]));
  const levels = { Manage: 4, Write: 2, Read: 1 };
  for (const role2 of roles)
    if (changes[role2] != null)
      for (let index3 = 0; index3 < slots.length; index3++) {
        const p = slots[index3];
        if (p != null && [1, 2, 3].includes(p.PermType) && p.Perm === levels[role2]) {
          entries2.delete(`${p.PermType}:${p.PermObjID}`);
          slots[index3] = null;
          free.push(index3);
        }
      }
  for (const role2 of roles) {
    const identities = changes[role2];
    if (identities == null)
      continue;
    const members2 = /* @__PURE__ */ new Set();
    for (const identity2 of identities) {
      if (typeof identity2.ID !== "string" || !/^[0-9]+$/.test(identity2.ID) || BigInt(identity2.ID) <= 0n || BigInt(identity2.ID) > 9223372036854775807n || ![1, 2, 3].includes(identity2.Type))
        invalid14("Permission identities must use trusted numeric IDs and supported types.");
      const id11 = BigInt(identity2.ID), key2 = `${identity2.Type}:${id11}`;
      if (members2.has(key2))
        invalid14("Duplicate identity in permission role.");
      members2.add(key2);
      if (id11 === BigInt(allPermissionIdentityID) && (role2 === "Manage" || identities.length !== 1 || identity2.Type !== 2 || identity2.Name !== "All"))
        invalid14("All is only valid as the sole editor or visitor identity.");
      if (entries2.has(key2))
        invalid14("Each identity must have one permission level. Remove it from its previous role explicitly before assigning another role.");
      const index3 = free.pop() ?? slots.length;
      entries2.set(key2, index3);
      slots[index3] = { PermType: identity2.Type, PermObjID: id11, Perm: levels[role2] };
    }
  }
  if (entries2.size === 0)
    invalid14("The application's final permission list must not be empty.");
  return slots.filter((p) => p != null);
}
function validatePermissionCopilotDeploymentOptions(options) {
  const split = options.Category?.indexOf("_") ?? -1, app = split < 0 ? "" : options.Category.slice(0, split), list8 = split < 0 ? "" : options.Category.slice(split + 1);
  if (!/^[0-9]+$/.test(app) || BigInt(app) > 2147483647n || permissionBlank(list8))
    invalid14("Copilot deployment Category must be {AppId}_{ListSetID}.");
  if (options.IsItemPerm ? !(options.Read != null && options.Read.length > 0) : (options.Read?.length ?? 0) > 0)
    invalid14("Restricted Copilot deployment requires Read identities; all-user access must omit or empty Read.");
  if (options.Read?.some((p) => p == null || permissionBlank(p.ID) || permissionBlank(p.Name) || !Number.isInteger(p.Type) || p.Type < 1 || p.Type > 3 || p.ID === allPermissionIdentityID) || options.Read != null && new Set(options.Read.map((p) => `${p.Type}:${p.ID}`)).size !== options.Read.length)
    invalid14("Copilot Read requires unique ID/Name identities with Type 1 (user), 2 (organization), or 3 (user group).");
}
function resolvePermissionCopilotTargets(legacy, targets) {
  if (legacy != null && targets != null)
    invalid14("Use copilotDeployments or legacy copilotDeployment, not both.");
  if (targets != null && (targets.length === 0 || targets.some((target6) => target6 == null)))
    invalid14("Copilot deployments require at least one non-null application target.");
  const resolved = targets ?? (legacy == null ? [] : [legacy]);
  for (const target6 of resolved)
    validatePermissionCopilotDeploymentOptions(target6);
  if (new Set(resolved.map((target6) => target6.Category)).size !== resolved.length)
    invalid14("Copilot deployment target applications must be unique.");
  return resolved;
}
function createPermissionCopilotDeployment(sourceAgentID, options) {
  validatePermissionCopilotDeploymentOptions(options);
  positivePermissionID(sourceAgentID);
  const split = options.Category.indexOf("_");
  return { SourceAgentID: sourceAgentID, TargetApplication: { AppID: Number(options.Category.slice(0, split)), ListSetID: options.Category.slice(split + 1) }, Status: "Enabled", Access: { Mode: "Custom", Read: options.IsItemPerm ? options.Read.map((identity2) => ({ ID: identity2.ID, Name: identity2.Name ?? null, Kind: identity2.Type === 1 ? "User" : identity2.Type === 2 ? "Organization" : "Group", GroupScope: identity2.Type === 3 ? "Global" : null })) : [{ Kind: "Everyone" }] } };
}
function validateDataListPermissionSnapshot(target6, snapshot) {
  if (snapshot.Target == null || snapshot.Target.Component !== target6.Component || snapshot.Target.ID !== target6.ID || snapshot.Target.AppID !== target6.AppID || snapshot.Target.ListSetID !== target6.ListSetID || (snapshot.Target.ParentListID ?? null) !== (target6.ParentListID ?? null) || snapshot.Configuration.Type !== "ListRoles" || snapshot.InheritedGrants == null || snapshot.InheritedGrants.length > maxPermissionPrincipals)
    invalid14("The permission response does not match the Data List target.");
  validatePermissionConfiguration(target6, snapshot.Configuration);
  if (snapshot.Configuration.BreakInherit ? snapshot.InheritedFrom != null || snapshot.InheritedGrants.length !== 0 : snapshot.InheritedFrom == null || snapshot.InheritedFrom.AppID !== target6.AppID || snapshot.InheritedFrom.ListSetID !== target6.ListSetID)
    invalid14("The Data List permission inheritance does not match its application.");
  for (const grant2 of snapshot.InheritedGrants) {
    if (grant2 == null || !roles.includes(grant2.Role))
      invalid14("Invalid inherited Data List permissions.");
    validatePermissionPrincipal(target6, grant2.Principal);
  }
}

// dist/core/domains/permissions/resource-changes.js
var PermissionBindingError = class extends Error {
  name = "KeyNotFoundException";
};
function resourcePermissionComponent(kind3) {
  switch (kind3) {
    case "dashboard-plan":
      return "Dashboard";
    case "datareport-plan":
      return "DataReport";
    case "formreport-plan":
      return "FormReport";
    default:
      return permissionArgument("Component permissions belong to Dashboard, Data Report or Form Report plans.");
  }
}
function principals(changes) {
  return [...(changes.DirectGrants ?? []).filter((g) => g != null).map((g) => g.Principal), ...changes.Export?.Members ?? []];
}
function resourcePermissionGroupRefs(changes) {
  return [...new Set(principals(changes).filter((p) => p?.Ref != null).map((p) => p.Ref))];
}
function mergeResourcePermissionChanges(current, changes) {
  switch (current.Type) {
    case "LayoutRoles":
      return { ...current, IsRestricted: changes.IsRestricted ?? current.IsRestricted, DirectGrants: changes.IsRestricted === false ? [] : changes.DirectGrants ?? current.DirectGrants };
    case "ReportRoles":
      return { ...current, BreakInherit: changes.BreakInherit ?? ((changes.DirectGrants?.length ?? 0) > 0 ? true : current.BreakInherit), DirectGrants: changes.BreakInherit === false ? [] : changes.DirectGrants ?? current.DirectGrants, Export: changes.Export ?? current.Export };
    default:
      return permissionArgument("Unsupported component permission configuration.");
  }
}
function validateResourcePermissionChanges(kind3, scope, changes) {
  const component3 = resourcePermissionComponent(kind3), dashboard2 = component3 === "Dashboard";
  if (dashboard2 ? changes.BreakInherit != null || changes.Export != null || changes.IsRestricted == null && changes.DirectGrants == null : changes.IsRestricted != null || changes.BreakInherit == null && changes.DirectGrants == null && changes.Export == null)
    permissionArgument("Supply only permission changes supported by this component.");
  if ((dashboard2 ? changes.IsRestricted === true : changes.BreakInherit === true) && changes.DirectGrants == null)
    permissionArgument("Provide complete DirectGrants when enabling independent or restricted access.");
  if (changes.DirectGrants?.some((g) => g == null || g.Principal == null) || changes.Export != null && changes.Export.Members == null || changes.Export?.Members.some((p) => p == null))
    permissionArgument("Complete valid permission memberships are required.");
  function checkRefs(values3, active) {
    const refs2 = /* @__PURE__ */ new Set();
    for (const p of values3.filter((p2) => p2.Ref != null)) {
      const reference = p.Ref, numeric = reference.length <= 128 && /^[0-9]+$/.test(reference) && BigInt(reference) <= 9223372036854775807n;
      if (!active || p.Kind !== "Group" || p.ID != null || p.GroupScope != null && p.GroupScope !== "Application" || p.GroupApplication != null && (p.GroupApplication.AppID !== scope.AppID || p.GroupApplication.ListSetID !== scope.ListSetID) || permissionBlank(reference) || reference.length > 128 || numeric || refs2.has(reference))
        permissionArgument("Ref must identify a unique planned application group, without an ID.");
      refs2.add(reference);
    }
  }
  checkRefs((changes.DirectGrants ?? []).map((g) => g.Principal), dashboard2 ? changes.IsRestricted !== false : changes.BreakInherit !== false);
  checkRefs(changes.Export?.Members ?? [], changes.Export?.Mode === "Selected");
  if ((changes.DirectGrants?.length ?? 0) > maxPermissionPrincipals || (changes.Export?.Members.length ?? 0) > maxPermissionPrincipals || changes.DirectGrants?.some((g) => g.Principal.Ref != null && (dashboard2 ? g.Role !== "Read" : !["Read", "Manage"].includes(g.Role))))
    permissionArgument("Invalid permission roles or membership size.");
  const physical = { ...changes, ...changes.DirectGrants == null ? {} : { DirectGrants: changes.DirectGrants.filter((g) => g.Principal.Ref == null) }, ...changes.Export == null ? {} : { Export: { ...changes.Export, Members: changes.Export.Members.filter((p) => p.Ref == null) } } };
  const initial = dashboard2 ? { Type: "LayoutRoles", IsRestricted: true, DirectGrants: [] } : { Type: "ReportRoles", BreakInherit: false, DirectGrants: [], Export: { Mode: "Disabled", Members: [] } };
  validatePermissionConfiguration({ Component: component3, ...scope, ID: "1" }, mergeResourcePermissionChanges(initial, physical));
}
function bindResourcePermissionGroups(changes, bindings, scope) {
  function bind(p) {
    if (p.Ref == null)
      return p;
    const id11 = bindings.get(p.Ref);
    if (id11 === void 0)
      throw new PermissionBindingError(`The given key '${p.Ref}' was not present in the dictionary.`);
    return { ...p, Ref: null, ID: id11, GroupScope: "Application", GroupApplication: scope };
  }
  return { ...changes, ...changes.DirectGrants == null ? {} : { DirectGrants: changes.DirectGrants.map((g) => ({ ...g, Principal: bind(g.Principal) })) }, ...changes.Export == null ? {} : { Export: { ...changes.Export, Members: changes.Export.Members.map(bind) } } };
}
function memberMatch(requested, prepared) {
  const physical = new Set(requested.filter((p) => p.Ref == null).map(permissionPrincipalKey)), preparedKeys = new Set(prepared.map(permissionPrincipalKey)), remaining = prepared.filter((p) => !physical.has(permissionPrincipalKey(p)));
  return [...physical].every((k) => preparedKeys.has(k)) && remaining.length === requested.filter((p) => p.Ref != null).length && remaining.every((p) => p.Kind === "Group" && p.GroupScope === "Application");
}
function resourcePermissionsMatchPrepared(changes, actual) {
  const grants = (prepared) => changes.DirectGrants == null || ["Read", "Write", "Manage"].every((role2) => memberMatch(changes.DirectGrants.filter((g) => g.Role === role2).map((g) => g.Principal), prepared.filter((g) => g.Role === role2).map((g) => g.Principal)));
  switch (actual.Type) {
    case "LayoutRoles":
      return (changes.IsRestricted == null || actual.IsRestricted === changes.IsRestricted) && (changes.IsRestricted === false ? actual.DirectGrants.length === 0 : grants(actual.DirectGrants));
    case "ReportRoles": {
      const effective = changes.BreakInherit ?? ((changes.DirectGrants?.length ?? 0) > 0 ? true : null);
      return (effective == null || actual.BreakInherit === effective) && (changes.BreakInherit === false ? actual.DirectGrants.length === 0 : grants(actual.DirectGrants)) && (changes.Export == null || actual.Export.Mode === changes.Export.Mode && memberMatch(changes.Export.Members, actual.Export.Members));
    }
    default:
      return false;
  }
}
function sameSet(a, b) {
  const x = new Set(a), y = new Set(b);
  return x.size === y.size && [...x].every((k) => y.has(k));
}
function listPermissionsEquivalent(a, b) {
  return a.BreakInherit === b.BreakInherit && sameSet(a.DirectGrants.map(grantKey), b.DirectGrants.map(grantKey));
}
function grantKey(g) {
  return `${g.Role}:${permissionPrincipalKey(g.Principal)}`;
}
function resourcePermissionsEquivalent(a, b) {
  if (a.Type === "LayoutRoles" && b.Type === "LayoutRoles")
    return a.IsRestricted === b.IsRestricted && sameSet(a.DirectGrants.map(grantKey), b.DirectGrants.map(grantKey));
  if (a.Type === "ReportRoles" && b.Type === "ReportRoles")
    return a.BreakInherit === b.BreakInherit && sameSet(a.DirectGrants.map(grantKey), b.DirectGrants.map(grantKey)) && a.Export.Mode === b.Export.Mode && sameSet(a.Export.Members.map(permissionPrincipalKey), b.Export.Members.map(permissionPrincipalKey));
  return false;
}
function validateResourcePermissionGroupDependency(changes, isApplicationChild, dependencies) {
  if (resourcePermissionGroupRefs(changes).length > 0 && (!isApplicationChild || dependencies.filter((d) => d.kind === "app-user-groups-plan" && d.sameParent).length !== 1))
    permissionArgument("Permission group references require an application user-groups dependency.");
}

// dist/core/domains/permissions/workflow-changes.js
function workflowPermissionGroupRefs(changes) {
  return [...new Set([...changes.Submit?.Members ?? [], ...changes.ViewApplication?.Members ?? []].filter((p) => p?.Ref != null).map((p) => p.Ref))];
}
function mergeWorkflowPermissionChanges(current, changes) {
  return { ...current, Submit: changes.Submit ?? current.Submit, ViewApplication: changes.ViewApplication ?? current.ViewApplication };
}
function validateWorkflowPermissionChanges(scope, changes) {
  if (changes.Submit == null && changes.ViewApplication == null)
    permissionArgument("Specify at least one workflow permission audience.");
  function physicalAudience(audience2) {
    if (audience2.Members == null || audience2.Members.length > maxPermissionPrincipals)
      permissionArgument("A complete valid audience is required.");
    const refs2 = /* @__PURE__ */ new Set();
    for (const p of audience2.Members.filter((p2) => p2?.Ref != null)) {
      const reference = p.Ref, numeric = reference.length <= 128 && /^[0-9]+$/.test(reference) && BigInt(reference) <= 9223372036854775807n;
      if (audience2.Mode !== "Selected" || p.Kind !== "Group" || p.ID != null || p.GroupScope != null && p.GroupScope !== "Application" || p.GroupApplication != null && (p.GroupApplication.AppID !== scope.AppID || p.GroupApplication.ListSetID !== scope.ListSetID) || permissionBlank(reference) || reference.length > 128 || numeric || refs2.has(reference))
        permissionArgument("A Ref must identify a unique planned application group in a Selected audience, without an ID.");
      refs2.add(reference);
    }
    const members2 = audience2.Members.filter((p) => p?.Ref == null);
    return { ...audience2, Members: members2, Mode: refs2.size > 0 && members2.length === 0 ? "Unrestricted" : audience2.Mode };
  }
  const configuration2 = mergeWorkflowPermissionChanges({ Type: "WorkflowActions", Submit: { Mode: "Unrestricted", Members: [] }, ViewApplication: { Mode: "Unrestricted", Members: [] } }, changes);
  validatePermissionConfiguration({ Component: "ApprovalForm", ...scope, ID: "1" }, { ...configuration2, Submit: physicalAudience(configuration2.Submit), ViewApplication: physicalAudience(configuration2.ViewApplication) });
}
function validateWorkflowPermissionGroupDependency(changes, isApplicationChild, dependencies) {
  if (workflowPermissionGroupRefs(changes).length > 0 && (!isApplicationChild || dependencies.filter((d) => d.kind === "app-user-groups-plan" && d.sameParent).length !== 1))
    permissionArgument("Workflow permission group references require an application user-groups dependency.");
}
function bindWorkflowPermissionGroups(scope, changes, bindings) {
  validateWorkflowPermissionChanges(scope, changes);
  function bind(audience2) {
    return { ...audience2, Members: audience2.Members.map((p) => {
      if (p.Ref == null)
        return p;
      const id11 = bindings.get(p.Ref);
      if (id11 === void 0)
        throw new PermissionBindingError(`The given key '${p.Ref}' was not present in the dictionary.`);
      return { ...p, ID: id11, Ref: null, GroupScope: "Application", GroupApplication: scope };
    }) };
  }
  const resolved = {
    ...changes,
    ...changes.Submit == null ? {} : { Submit: bind(changes.Submit) },
    ...changes.ViewApplication == null ? {} : { ViewApplication: bind(changes.ViewApplication) }
  };
  validateWorkflowPermissionChanges(scope, resolved);
  return resolved;
}
function workflowPermissionsMatchPrepared(changes, configuration2) {
  function matches7(requested, actual) {
    if (requested == null)
      return true;
    const physical = new Set(requested.Members.filter((p) => p.Ref == null).map(permissionPrincipalKey));
    const remaining = actual.Members.filter((p) => !physical.has(permissionPrincipalKey(p))), actualKeys = new Set(actual.Members.map(permissionPrincipalKey));
    return requested.Mode === actual.Mode && [...physical].every((k) => actualKeys.has(k)) && remaining.length === requested.Members.filter((p) => p.Ref != null).length && remaining.every((p) => p.Kind === "Group" && p.GroupScope === "Application");
  }
  return matches7(changes.Submit, configuration2.Submit) && matches7(changes.ViewApplication, configuration2.ViewApplication);
}
function workflowPermissionsEquivalent(left, right) {
  function audience2(a, b) {
    const x = new Set(a.Members.map(permissionPrincipalKey)), y = new Set(b.Members.map(permissionPrincipalKey));
    return a.Mode === b.Mode && x.size === y.size && [...x].every((k) => y.has(k));
  }
  return audience2(left.Submit, right.Submit) && audience2(left.ViewApplication, right.ViewApplication);
}
function resolveWorkflowPermissionTarget(scope, workflowKey, metadata5) {
  if (metadata5 == null)
    throw new PermissionBindingError("An existing approval Workflow was not found. New Workflow permissions are applied by the Engine after definition saving.");
  if (metadata5.WorkflowType !== 2 || metadata5.Key !== workflowKey || metadata5.AppId !== scope.AppID || metadata5.ListSetId !== scope.ListSetID)
    throw new PermissionDataError("The approval Workflow model does not match the current application.");
  const target6 = { Component: "ApprovalForm", ...scope, ID: metadata5.ProcessModelID };
  validateComponentPermissionTarget(target6);
  return target6;
}
function validateWorkflowPermissionSnapshot(target6, snapshot) {
  if (!sameComponentPermissionTarget(snapshot.Target, target6) || snapshot.Configuration.Type !== "WorkflowActions")
    throw new PermissionDataError("The permission response does not match the approval Workflow target.");
  validatePermissionConfiguration(target6, snapshot.Configuration);
  return snapshot.Configuration;
}

// dist/core/domains/form/control-properties.js
var record39 = (value3) => value3 != null && typeof value3 === "object" && !Array.isArray(value3);
var encode = (key2) => key2.replace(/~/g, "~0").replace(/\//g, "~1");
var bareIcon = nativeRegex("^[\\p{L}\\p{Nd}-]+$");
var rule = (type3, required12 = false, allowDevice = false) => ({ valueType: type3, required: required12, allowDevice, format: null, acceptedValueTypes: null, isDataFilter: false, enumValues: null, isCode: false });
function controlPropertyContract(type3, resources3, includeAllProperties = false) {
  const canonical = canonicalFormControlType(type3);
  requireFormMutation(hasNativeFormText(canonical) && !/[\\/]/.test(canonical) && canonical !== "." && canonical !== "..", `'${canonical}' is not a valid control type.`);
  const path = `schemas/control/${canonical === "toggle-panel" ? "toggle" : canonical}/schema.json`;
  const source3 = readFormPropertyResource(requireFixedResource(resources3, path, "Schema").content);
  const schema4 = object(source3.value, path);
  requireFormMutation(Array.isArray(schema4.control_types) && schema4.control_types.includes(canonical === "toggle-panel" ? "toggle" : canonical), `Control Schema '${path}' does not declare '${canonical}'.`);
  const configurations = object(schema4.configurations, "configurations"), properties3 = {};
  if (canonical === "toggle-panel") {
    const description = record39(configurations.children) ? configurations.children.description : void 0;
    requireFormMutation(typeof description === "string", "Toggle Schema must declare its inline toggle-panel definition.");
    const inline = JSON.parse(description), items = object(inline.items, "items");
    const attrs = object(object(items.properties, "properties").attrs.properties, "attrs.properties");
    for (const [name, value3] of Object.entries(attrs))
      if (record39(value3) && hasNativeFormText(value3.type))
        properties3["/attrs/" + name.split(".").map(encode).join("/")] = rule(value3.type);
    return { type: "toggle-panel", properties: properties3 };
  }
  function add(path2, value3) {
    if (!record39(value3))
      return;
    if (includeAllProperties && value3.valueType != null || value3.isKeyAttribute === true || value3.requiredForBuild === true) {
      requireFormMutation(properties3[path2] === void 0, `Duplicate control property '${path2}'.`);
      requireFormMutation(value3.enum == null || record39(value3.enum) || Array.isArray(value3.enum), "Control property enum must be an object or an array.");
      if (Array.isArray(value3.enum))
        requireFormMutation(value3.enum.every((item3) => typeof item3 === "string"), "Control property enum items must be strings.");
      properties3[path2] = {
        valueType: typeof value3.valueType === "string" ? value3.valueType : null,
        required: value3.requiredForBuild === true,
        allowDevice: value3.allowDevice === true,
        format: typeof value3.format === "string" ? value3.format : null,
        acceptedValueTypes: Array.isArray(value3.acceptedValueTypes) ? value3.acceptedValueTypes : null,
        isDataFilter: value3.isDataFilter === true,
        enumValues: record39(value3.enum) ? source3.keys(value3.enum) : Array.isArray(value3.enum) ? value3.enum : null,
        isCode: value3.isCode === true
      };
    }
    if (record39(value3.properties))
      for (const [key2, child2] of Object.entries(value3.properties))
        add(`${path2}/${encode(key2)}`, child2);
  }
  for (const [key2, value3] of Object.entries(configurations)) {
    if (key2 === "attrs" && record39(value3) && record39(value3.properties))
      for (const [name, child2] of Object.entries(value3.properties))
        add("/attrs/" + encode(name), child2);
    else if (!["attrs", "id", "type", "children"].includes(key2))
      add("/" + encode(key2), value3);
  }
  properties3["/nv_label"] ??= rule("string");
  if (includeAllProperties)
    for (const [path2, type4, devices2] of [
      ["/attrs/common/css", "string", false],
      ["/attrs/common/hide", "boolean", true],
      ["/attrs/common/cid", "string", false],
      ["/attrs/common/class", "string", false],
      ["/attrs/common/zidx", "number", true],
      ["/attrs/common/margin", "object", true],
      ["/attrs/common/padding", "object", true],
      ["/attrs/common/grid/position", "object", true]
    ])
      properties3[path2] ??= rule(type4, false, devices2);
  return { type: type3, properties: properties3 };
}
function expected(value3, type3) {
  return type3 === "string" ? typeof value3 === "string" : type3 === "boolean" ? typeof value3 === "boolean" : type3 === "number" ? typeof value3 === "number" : type3 === "array" ? Array.isArray(value3) : true;
}
function expandControlPropertyOverrides(overrides2, contract3) {
  const expanded = [];
  function expand(path, value3) {
    if (!contract3.properties[path] && record39(value3) && Object.keys(value3).length && Object.keys(contract3.properties).some((supported) => supported.startsWith(path + "/"))) {
      for (const [key2, child2] of Object.entries(value3))
        expand(path + "/" + encode(key2), child2);
    } else
      expanded.push({ path, value: structuredClone(value3) });
  }
  for (const override of overrides2)
    expand(override.path, override.value);
  return expanded;
}
function applyControlPropertyOverrides(value3, overrides2, contract3, requireRequiredProperties = false, applyPresentationDefaults = true) {
  const control = structuredClone(object(value3, "control")), paths3 = /* @__PURE__ */ new Set(), seen = /* @__PURE__ */ new Set();
  for (const override of overrides2) {
    const path = requireRequiredProperties && contract3.type === "icon" && override.path === "/attrs/icon" && typeof override.value === "string" ? "/attrs/icon/icon" : override.path;
    requireFormMutation(!["/id", "/type", "/children"].includes(path) && !path.startsWith("/children/"), "Control identity and children must be changed with the dedicated structural Tools.");
    const property7 = contract3.properties[path] ?? rule("any");
    requireFormMutation(!property7.isCode, `Control type '${contract3.type}' property '${path}' must be configured through control_configure_codein.`);
    requireFormMutation(!seen.has(path), `Control type '${contract3.type}' has duplicate property path '${path}'.`);
    seen.add(path);
    paths3.add(path);
    let value4 = structuredClone(override.value);
    if (path === "/value" && property7.valueType === "string" && typeof value4 === "number" && ["input_number", "currency", "percent"].includes(contract3.type))
      value4 = String(value4);
    for (const [filter2, rule2] of Object.entries(contract3.properties))
      if (rule2.isDataFilter)
        requireFormMutation(!(path === filter2 || path.startsWith(filter2 + "/") || filter2.startsWith(path + "/") && formPointerGet(value4, filter2.slice(path.length)) != null), "Data Filter properties must be configured through data_filter_configure.");
    if (value4 === null) {
      formPointerRemove(control, path);
      paths3.delete(path);
      continue;
    }
    requireFormMutation(path !== "/attrs/lablay" || Array.isArray(value4) && value4.every((slot) => slot === null || ["default", "side", "top"].includes(String(slot))), `Control type '${contract3.type}' property '/attrs/lablay' must use only default, side, or top as a device-aware value such as [null, "top"]. Use /displayLabel to show or hide a label.`);
    const valid = property7.allowDevice ? Array.isArray(value4) && value4.every((slot) => slot === null || expected(slot, property7.valueType)) : expected(value4, property7.valueType) || property7.acceptedValueTypes?.some((type3) => expected(value4, type3));
    const description = property7.valueType === "enum" && property7.enumValues?.length ? `one of: ${property7.enumValues.join(", ")}` : `a ${property7.valueType ?? ""} value`;
    requireFormMutation(valid, `Control type '${contract3.type}' property '${path}' must be ${description}.${property7.allowDevice ? " Use a device-aware array such as [null, value] when configuring this property." : ""}`);
    if (property7.format === "boolean" && typeof value4 === "string" && /^(true|false)$/i.test(trimNativeFormText(value4)))
      value4 = trimNativeFormText(value4).toLowerCase() === "true";
    else if (property7.format === "font-awesome-class" && typeof value4 === "string" && hasNativeFormText(value4) && bareIcon.test(trimNativeFormText(value4))) {
      const icon2 = trimNativeFormText(value4);
      value4 = "fa-regular " + (icon2.startsWith("fa-") ? icon2 : "fa-" + icon2);
    }
    formPointerSet(control, path, value4);
  }
  if (applyPresentationDefaults) {
    const label = hasNativeFormText(control.label) ? control.label : void 0;
    if (!seen.has("/nv_label") && !hasNativeFormText(control.nv_label)) {
      const binding3 = hasNativeFormText(control.binding) ? control.binding : void 0;
      control.nv_label = binding3 ? binding3.startsWith("field_") ? binding3 : "field_" + binding3 : label ?? `${control.type ?? ""}_${control.id ?? ""}`;
    }
    if (contract3.properties["/attrs/placeholder"] && !seen.has("/attrs/placeholder") && record39(control.attrs) && control.attrs.placeholder == null && label) {
      const selection = ["checkbox", "radio", "datepicker", "daterange", "time", "identity-picker", "organization-picker", "cost-center-picker", "location-picker", "metadata", "mutiple-metadata", "lookup", "lookup-list"].includes(String(control.type));
      control.attrs.placeholder = /[\u3400-\u9fff]/.test(label) ? `${selection ? "请选择" : "请输入"}${label}` : `${selection ? "Select" : "Enter"} ${label}`;
    }
  }
  if (requireRequiredProperties && contract3.type === "icon" && paths3.has("/attrs/icon/icon")) {
    const name = formPointerGet(control, "/attrs/icon/icon");
    if (typeof name === "string" && name.trim())
      paths3.add("/attrs/icon");
  }
  if (requireRequiredProperties) {
    const missing2 = Object.entries(contract3.properties).filter(([path, rule2]) => rule2.required && !rule2.isCode && !paths3.has(path)).map(([path]) => path);
    requireFormMutation(!missing2.length, `Control type '${contract3.type}' requires properties: ${missing2.join(", ")}.`);
  }
  return control;
}

// dist/core/domains/form/properties.js
var record40 = (value3) => value3 != null && typeof value3 === "object" && !Array.isArray(value3);
var encode2 = (key2) => key2.replace(/~/g, "~0").replace(/\//g, "~1");
var schemaPaths = {
  workflow: "schemas/workflow/form/schema.json",
  list: "schemas/datalist/form/schema.json",
  public: "schemas/datalist/publicform/form/schema.json",
  dashboard: "schemas/dashboard/form/schema.json"
};
function schema3(kind3, resources3) {
  const path = schemaPaths[kind3];
  return object(JSON.parse(requireFixedResource(resources3, path, "Schema").content), path);
}
function roots(schema4) {
  const value3 = schema4.configurations ?? schema4.properties;
  requireFormMutation(record40(value3), "Form schema must contain configurations or properties.");
  return value3;
}
function pointerParts2(pointer2) {
  requireFormMutation(hasNativeFormText(pointer2) && pointer2.startsWith("/") && !pointer2.split("/").slice(1).some((key2) => !key2), `'${pointer2}' is not a valid non-root JSON Pointer. (Parameter 'pointer')`);
  return pointer2.slice(1).split("/").map((key2) => key2.replace(/~1/g, "/").replace(/~0/g, "~"));
}
function resolve2(schema4, pointer2) {
  let current = roots(schema4);
  for (const segment of pointerParts2(pointer2)) {
    const value3 = current[segment] ?? (record40(current.properties) ? current.properties[segment] : void 0);
    requireFormMutation(value3 != null, `Unknown form property path '${pointer2}'. (Parameter 'pointer')`);
    requireFormMutation(record40(value3), "The node must be of type 'JsonObject'.");
    current = value3;
  }
  return current;
}
function guide(path, definition2, depth) {
  if (record40(definition2.properties)) {
    const entry2 = { path, kind: "group", childPaths: Object.keys(definition2.properties).map((key2) => `${path}/${encode2(key2)}`) };
    if (depth > 0)
      entry2.children = Object.entries(definition2.properties).filter((entry3) => record40(entry3[1])).map(([key2, value3]) => guide(`${path}/${encode2(key2)}`, value3, depth - 1));
    return entry2;
  }
  const entry = { path, kind: "property" };
  if (hasNativeFormText(definition2.valueType))
    entry.type = definition2.valueType;
  for (const key2 of ["isFormula", "isCode", "allowDevice"])
    if (definition2[key2] === true)
      entry[key2] = true;
  for (const key2 of [
    "isControlValidation",
    "isControlEvent",
    "eventType",
    "displayRuleType",
    "isDataFilter",
    "schemaRef",
    "isFormulaVars",
    "validateDeviceSlots",
    "responsiveValueSchema",
    "validationSchema",
    "acceptedValueTypes",
    "items",
    "validateItems"
  ]) {
    if (definition2[key2] != null)
      entry[key2] = structuredClone(definition2[key2]);
  }
  if (hasNativeFormText(definition2.description))
    entry.description = definition2.description;
  if (definition2.enum != null)
    entry.allowedValues = structuredClone(definition2.enum);
  return entry;
}
function getFormPropertySchema(kind3, resources3, paths3, depth = 2) {
  requireFormMutation(Number.isInteger(depth) && depth >= 1 && depth <= 3, "depth must be between 1 and 3. (Parameter 'depth')");
  const source3 = schema3(kind3, resources3);
  if (!paths3?.length)
    return Object.entries(roots(source3)).filter((entry) => record40(entry[1])).map(([key2, value3]) => guide("/" + encode2(key2), value3, depth));
  return paths3.flatMap((path) => {
    const definition2 = resolve2(source3, path);
    return record40(definition2.properties) ? Object.entries(definition2.properties).filter((entry) => record40(entry[1])).map(([key2, value3]) => guide(`${path}/${encode2(key2)}`, value3, Math.max(0, depth - 1))) : [guide(path, definition2, depth)];
  });
}
function getFormProperties(value3, kind3, resources3, paths3) {
  requireFormMutation(paths3.length >= 1 && paths3.length <= 20, "paths must contain between 1 and 20 items. (Parameter 'paths')");
  const source3 = schema3(kind3, resources3), seen = /* @__PURE__ */ new Set();
  return paths3.map((path) => {
    requireFormMutation(hasNativeFormText(path), "Form property paths must be non-empty. (Parameter 'paths')");
    requireFormMutation(!seen.has(path), `Duplicate form property path '${path}'. (Parameter 'paths')`);
    seen.add(path);
    const property7 = resolve2(source3, path);
    requireFormMutation(!record40(property7.properties), `Form property path '${path}' is a group. Use a leaf path returned by form_get_schema. (Parameter 'paths')`);
    const current = formPointerGet(value3, path);
    return { path, exists: current != null, value: current == null ? null : structuredClone(current) };
  });
}
function parseChanges(value3) {
  requireFormMutation(Array.isArray(value3) && value3.length > 0, "properties must be a non-empty JSON array. (Parameter 'properties')");
  return value3.map((item3) => {
    requireFormMutation(record40(item3) && hasNativeFormText(item3.path), "Each form property must specify a non-empty path and either value or requirement. (Parameter 'properties')");
    const hasValue = Object.hasOwn(item3, "value"), hasRequirement = hasNativeFormText(item3.requirement);
    const hasDirect = record40(item3.formulaDirectSource);
    requireFormMutation(Number(hasValue) + Number(hasRequirement) + Number(hasDirect) === 1, "Each form property must specify exactly one of value, a non-empty requirement, or formulaDirectSource. (Parameter 'properties')");
    return {
      path: item3.path,
      ...hasValue ? { value: structuredClone(item3.value) } : {},
      ...hasRequirement ? { requirement: trimNativeFormText(item3.requirement) } : {},
      ...hasDirect ? { formulaDirectSource: structuredClone(item3.formulaDirectSource) } : {}
    };
  });
}
function propertyAgent(change, property7) {
  requireFormMutation(property7.isFormula === true !== (property7.isCode === true), `Form property '${change.path}' must declare exactly one of isFormula or isCode.`);
  requireFormMutation(hasNativeFormText(change.requirement), `Form property '${change.path}' requires a non-empty Agent requirement.`);
  return property7.isCode === true ? "FrontendCustomCodeAgent" : "WorkflowFormulaAgent";
}
function root(definition2) {
  const value3 = record40(definition2.formDef) ? definition2.formDef : record40(definition2.formdef) ? definition2.formdef : Array.isArray(definition2.children) ? definition2 : void 0;
  requireFormMutation(value3, "Form definition must contain a formDef/formdef object or a root children array.");
  return value3;
}
function applyStatic(value3, changes) {
  const definition2 = structuredClone(value3);
  for (const change of changes)
    if (Object.hasOwn(change, "value")) {
      if (change.path === "/title") {
        const type3 = Array.isArray(change.value) ? "Array" : typeof change.value === "number" ? "Number" : typeof change.value === "boolean" ? change.value ? "True" : "False" : "Object";
        requireFormMutation(change.value === null || typeof change.value === "string", `The requested operation requires an element of type 'String', but the target element has type '${type3}'.`);
        definition2.title = change.value;
        root(definition2).title = change.value;
      } else
        formPointerSet(definition2, change.path, change.value);
    }
  return definition2;
}
function setControl(definition2, controlId, changes, resources3) {
  const form4 = root(definition2);
  if (form4.children != null && !Array.isArray(form4.children))
    throw new Error("The node must be of type 'JsonArray'.");
  requireFormMutation(Array.isArray(form4.children), "Form definition must contain a children array.");
  const location = findFormControl(form4.children, controlId, form4);
  if (!location)
    throw new FormMutationError(`Form control '${controlId}' was not found.`, "control_not_found", { controlId });
  const requirements = changes.filter((change) => change.requirement != null || change.formulaDirectSource != null);
  if (requirements.length)
    throw new FormMutationError("Control properties accept only value. Use the dedicated control formula or code Tool for Agent-backed control behavior.", "control_property_requirement_unsupported", { controlId, paths: requirements.map((change) => change.path) });
  const type3 = location.control.type;
  requireFormMutation(typeof type3 === "string", `Form control '${controlId}' must contain a non-empty type.`);
  const panel = type3 === "toggle-panel";
  if (panel && location.parent?.type !== "toggle")
    throw new FormMutationError("A toggle-panel must belong to a toggle control.", "toggle_panel_parent_invalid");
  const contract3 = controlPropertyContract(type3, resources3, true);
  const structural = [...new Set(changes.map((change) => change.path).filter((path) => ["/id", "/type", "/children"].includes(path) || path.startsWith("/children/")))];
  if (structural.length)
    throw new FormMutationError("Control identity and children must be changed with the dedicated structural Tools.", "control_property_structural", { controlId, paths: structural });
  const updated = structuredClone(definition2), updatedRoot = root(updated);
  const target6 = findFormControl(Array.isArray(updatedRoot.children) ? updatedRoot.children : [], controlId, updatedRoot);
  try {
    if (type3 === "table")
      target6.control.attrs = prepareLegacyFormControlForEdit(target6.control).attrs ?? null;
    const panelChanges = changes.filter((change) => !panel || change.path !== "/attrs/active-default");
    if (panelChanges.length) {
      const result3 = applyControlPropertyOverrides(target6.control, panelChanges.map((change) => ({ path: change.path, value: change.value })), contract3, false, false);
      target6.siblings[target6.index] = result3;
    }
    const parentChanges = panel ? changes.filter((change) => change.path === "/attrs/active-default") : [];
    if (parentChanges.length) {
      const parent = target6.parent;
      const result3 = applyControlPropertyOverrides(parent, parentChanges.map((change) => ({ path: change.path, value: change.value })), controlPropertyContract("toggle", resources3, true), false, false);
      for (const key2 of Object.keys(parent))
        delete parent[key2];
      Object.assign(parent, result3);
    }
  } catch (error2) {
    if (error2 instanceof FormMutationError)
      throw new FormMutationError(error2.message, "control_property_invalid", { controlId, controlType: type3 });
    throw error2;
  }
  return { definition: updated, content: { paths: changes.map((change) => change.path), controlId, formulasApplied: 0 } };
}
function setFormProperties(value3, properties3, kind3, resources3, controlId, resolveDirect) {
  assertJson(value3);
  assertJson(properties3);
  const changes = parseChanges(properties3), definition2 = structuredClone(object(value3, "form"));
  const id11 = hasNativeFormText(controlId) ? trimNativeFormText(controlId) : void 0;
  requireFormMutation(controlId == null || !!id11, "controlId must be a non-empty control ID when provided. (Parameter 'controlId')");
  if (id11)
    return setControl(definition2, id11, changes, resources3);
  const source3 = schema3(kind3, resources3), seen = /* @__PURE__ */ new Set();
  for (const change of changes) {
    requireFormMutation(!seen.has(change.path), `Duplicate form property path '${change.path}'.`);
    seen.add(change.path);
    const property7 = resolve2(source3, change.path);
    if (kind3 === "list" && ["/formAction/onLoad", "/formAction/onSubmit", "/formAction/onReject"].includes(change.path) && change.value !== void 0) {
      if (typeof change.value !== "string")
        throw new FormMutationError("Use a Form Action ID or an empty string to unbind.", "form_property_invalid");
      if (change.value && !(Array.isArray(definition2.actions) && definition2.actions.some((action2) => record40(action2) && action2.id === change.value)))
        throw new FormMutationError("Bind a saved Form-level Action ID from this Form.", "form_property_invalid");
    }
    if (change.path === "/formdef/attrs/container/padding" && Array.isArray(change.value) && (change.value.length < 2 || change.value[0] !== null || change.value.slice(1).some((slot) => slot !== null && !record40(slot))))
      throw new FormMutationError('Content padding uses device slots, for example [null,{"top":20,"right":20,"bottom":20,"left":20}]. Each slot must be null or an edge object, never a CSS shorthand array.', "form_padding_invalid");
    if (property7.allowDevice === true && change.value != null && ["string", "number", "boolean"].includes(typeof change.value)) {
      const previous = formPointerGet(definition2, change.path);
      if (record40(previous))
        change.value = { ...structuredClone(previous), "1": change.value };
      else {
        const devices2 = Array.isArray(previous) ? structuredClone(previous) : [];
        while (devices2.length < 2)
          devices2.push(null);
        devices2[1] = change.value;
        change.value = devices2;
      }
    }
    if (Object.hasOwn(change, "value") && !change.isDirectFormula) {
      const validation5 = validateCompactFormProperty(change.value, property7, change.path);
      if (!validation5.valid)
        throw new FormMutationError(validation5.issues.map((issue4) => `${issue4.path}: ${issue4.message}`).join("; "), "form_property_invalid");
    }
    if (change.formulaDirectSource) {
      const agent = propertyAgent({ ...change, requirement: "direct formula source" }, property7);
      requireFormMutation(agent === "WorkflowFormulaAgent", `Form property '${change.path}' is not a Formula property.`);
      requireFormMutation(resolveDirect, "A trusted Formula direct-source resolver is required.");
      change.value = structuredClone(resolveDirect(change.formulaDirectSource));
      delete change.formulaDirectSource;
      change.isDirectFormula = true;
    } else if (change.requirement != null)
      change.agentType = propertyAgent(change, property7);
  }
  const agentChanges = changes.filter((change) => change.agentType != null);
  const directCount = changes.filter((change) => change.isDirectFormula).length;
  if (!agentChanges.length)
    return {
      definition: applyStatic(definition2, changes),
      content: { paths: changes.map((change) => change.path), controlId: null, formulasApplied: directCount, directFormulasApplied: directCount }
    };
  const requests = agentChanges.map((change) => {
    const formula = change.agentType === "WorkflowFormulaAgent", existing = formPointerGet(definition2, change.path);
    return {
      agentType: change.agentType,
      userMessage: formula ? { scope: "form", expectedValueType: "inferred-from-requirement", insertionContext: { targetType: "workflowFormProperty", targetPath: change.path, instruction: change.requirement }, references: [] } : { codeType: "component", requirement: change.requirement, propertyPath: change.path },
      displayTitle: formula ? "Configure form property formula" : "Build form property custom code",
      targetObjectKey: change.path,
      additionalContextFrames: [{ kind: formula ? "formula" : "custom-code", key: change.path }],
      initialDefinition: formula ? Array.isArray(existing) && existing.length ? structuredClone(existing) : null : { codeType: "component", language: "typescriptreact", code: typeof existing === "string" ? existing : "", documentVersion: 0 }
    };
  });
  return { definition: definition2, requests, changes };
}
function resumeFormProperties(value3, changes, children3) {
  const agents = changes.filter((change) => change.agentType != null);
  if (children3.length !== agents.length)
    throw new FormMutationError(`Form property update expected ${agents.length} specialist Agent results but received ${children3.length}.`, "form_property_agent_result_invalid");
  const definition2 = applyStatic(object(value3, "form"), changes);
  agents.forEach((change, index3) => {
    const child2 = children3[index3];
    if (!child2.isSuccessful || !child2.artifact)
      throw new FormMutationError(child2.errorMessage ?? "The specialist Agent did not produce a completed property value.", "form_property_agent_failed", { childRunId: child2.runId, ErrorCode: child2.errorCode ?? null });
    const formula = change.agentType === "WorkflowFormulaAgent";
    if (!formula)
      requireFormMutation(change.agentType === "FrontendCustomCodeAgent", `Unsupported Form property Agent '${change.agentType}'.`);
    const expected2 = formula ? "workflow-formula-expression" : "frontend-custom-code";
    if (child2.artifact.artifactType !== expected2)
      throw new FormMutationError(formula ? "Form property formula continuation expected a workflow-formula-expression Artifact." : "Form property code continuation expected a frontend-custom-code Artifact.", formula ? "form_property_formula_artifact_invalid" : "form_property_code_artifact_invalid", { childRunId: child2.runId, ArtifactType: child2.artifact.artifactType });
    const artifact = JSON.parse(child2.artifact.content);
    if (formula) {
      if (!Array.isArray(artifact) || !artifact.length)
        throw new FormMutationError("WorkflowFormulaAgent returned an empty or invalid expression Artifact.", "form_property_formula_artifact_invalid", { childRunId: child2.runId, path: change.path });
      formPointerSet(definition2, change.path, artifact);
    } else {
      requireFormMutation(record40(artifact), "FrontendCustomCodeAgent artifact must be a JSON object.");
      requireFormMutation(hasNativeFormText(artifact.code), "FrontendCustomCodeAgent artifact must contain non-empty code.");
      formPointerSet(definition2, change.path, artifact.code);
    }
  });
  const directCount = changes.filter((change) => change.isDirectFormula).length;
  return { definition: definition2, content: {
    paths: changes.map((change) => change.path),
    formulasApplied: agents.filter((change) => change.agentType === "WorkflowFormulaAgent").length + directCount,
    directFormulasApplied: directCount,
    codeApplied: agents.filter((change) => change.agentType === "FrontendCustomCodeAgent").length
  } };
}
export { resolvePermissionCopilotTargets, resourcePermissionComponent, validatePermissionCopilotDeploymentOptions, AppGroupInputError, PORTAL_ALL_USERS_GROUP, isDefaultPortalGroup, normalizeDefaultPortalGroupId, buildCompleteAppGroups, validateCompleteAppGroupRecords, completeAppGroupsEquivalent, applyCompletePortalGroupChanges, validateCompletePortalGroupRemoval, validateCompletePortalGroupUpdate, prepareCompletePortalGroupWrite, completePortalGroupsReadbackEquivalent, AppGroupValidationError, APP_GROUP_PREPARATION_RESOURCE_PATHS, validateCompleteAppGroupReferences, completeAppGroupRegistrations, buildCompletePortalGroupInputSchema, prepareCompletePortalGroupDraft, WORKFLOW_EXPRESSION_RESOURCES, CURRENT_TASK_EXPRESSION_LABELS, buildWorkflowExpressionCatalog, buildWorkflowExpressionSampleIndex, normalizeWorkflowExpressionMode, resolveWorkflowExpressionScope, enumerateWorkflowEmailReferences, validateWorkflowExpressionReferences, serializeWorkflowExpression, evaluateWorkflowExpressionMode, evaluateWorkflowExpressionMetadata, evaluateWorkflowEmailTableStructure, WorkflowExpressionSubmitValidator, matchesNotificationSender, evaluateNotificationSenderCheckpoint, evaluateNotificationSenderChange, buildCompleteDataReportDefinition, NativeFormReportSchemaResourceError, describeNativeFormReportFieldSchema, formatNativeFormReportSchemaIssues, validateCompleteNativeFormReportDefinitionSchema, buildCompleteFormReportInputSchema, buildCompleteFormReportDefinition, buildCompleteFormReportDefinitionWithNativeSchema, CustomServiceValidationError, validateCustomServiceVariables, customServiceConfigurationSchema, customServiceInitializeInputSchema, initializeCompleteCustomService, resumeCompleteCustomService, customServiceFromHost, customServiceToHost, prepareCompleteCustomServiceSave, prepareCustomServiceDefinitionSave, customServiceReadbackDifferences, deserializeNativeCustomServiceJson, serializeNativeCustomServiceJson, readNativeCustomServiceDraftConfig, customServiceFromCompleteNativeHost, PORTAL_SETTINGS_RESOURCE_PATHS, PortalBasicConflictError, portalSettingsChanges, buildCompletePortalSettingsSchema, validateCompletePortalSettings, mergeCompletePortalSettings, verifyPortalBasicPatch, preparePortalSettings, upsertWorkflowVariable, deleteWorkflowVariable, validateDataListPermissionRole, highestPermissionRoles, dataListPermissionsConfiguration, validateDataListPermissionChanges, mergeDataListPermissionChanges, projectLegacyAppPermissions, applyLegacyAppPermissionChanges, createPermissionCopilotDeployment, validateDataListPermissionSnapshot, PermissionBindingError, resourcePermissionGroupRefs, mergeResourcePermissionChanges, validateResourcePermissionChanges, bindResourcePermissionGroups, resourcePermissionsMatchPrepared, listPermissionsEquivalent, resourcePermissionsEquivalent, validateResourcePermissionGroupDependency, workflowPermissionGroupRefs, mergeWorkflowPermissionChanges, validateWorkflowPermissionChanges, validateWorkflowPermissionGroupDependency, bindWorkflowPermissionGroups, workflowPermissionsMatchPrepared, workflowPermissionsEquivalent, resolveWorkflowPermissionTarget, validateWorkflowPermissionSnapshot, controlPropertyContract, expandControlPropertyOverrides, applyControlPropertyOverrides, getFormPropertySchema, getFormProperties, setFormProperties, resumeFormProperties };
