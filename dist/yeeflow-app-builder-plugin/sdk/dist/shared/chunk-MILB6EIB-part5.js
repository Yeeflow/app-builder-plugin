import "./chunk-MILB6EIB-part4.js";
import { requireValue, canonicalJson, text, parseNativeGuid, ProtocolError, exact, object, assertJson, requireFixedResource, deepFreeze, dashboardControlTypes, dashboardActionSteps, requireFixedResources, int64, dashboardStepTypes, dashboardCollectionStepTypes, hasDashboardSourceExtension, contentDigest, sha256 } from "./chunk-MILB6EIB-part0.js";
import { nativeDataFilterOperatorDefinitions, FilterSourceError, filterFieldOperatorCapabilities, parseNativeInvariantDate, nativeFilterFiniteNumber, nativeFilterBoolean, filterStaticValueCategory, filterDateTypes, nativeDataFilterRequiresRightOperand, filterScalarTextTypes, filterReferenceTypes, filterNumericTypes, controlTreeEntries, validateControlIds, compileViewFilterSchema, diffViewPaths, checkAppExecutionTarget, dashboardSaveContractHash } from "./chunk-MILB6EIB-part4.js";
import { compileJsonSchema, validateDashboardTableSource, validateDashboardChartSource, validateDataReportSource, prepareDataReportUpdate, validateOfflineDataReportCandidate, prepareDataReport, validateDataReport, validateDataReportResources, compileNativeJsonSchema } from "./chunk-MILB6EIB-part3.js";
import { getNativeSchemaLeafIssues } from "./chunk-MILB6EIB-part2.js";


// dist/core/domains/list/relative-date-filter.js
function buildRelativeDateFilterOperand(daysFromToday) {
  requireValue(Number.isSafeInteger(daysFromToday), "InvalidRelativeDateOffset", "relativeDate/daysFromToday");
  const fn = (func, params = []) => [{ type: "func", func, params }];
  const today = fn("date", ["year", "month", "day"].map((part3) => fn(part3, [fn("now")])));
  return daysFromToday === 0 ? today : fn("dateAdd", [today, "day", [{ type: "num", value: String(daysFromToday) }]]);
}
function isRelativeDateFilterOperand(value3) {
  if (!Array.isArray(value3) || value3.length !== 1)
    return false;
  const [token2] = value3;
  if (!token2 || typeof token2 !== "object" || Array.isArray(token2))
    return false;
  let days = 0;
  if (token2.func === "dateAdd") {
    const offset = Array.isArray(token2.params) ? token2.params[2] : void 0;
    const number3 = Array.isArray(offset) ? offset[0] : void 0;
    if (!number3 || typeof number3 !== "object" || Array.isArray(number3) || typeof number3.value !== "string")
      return false;
    days = Number(number3.value);
    if (!Number.isSafeInteger(days))
      return false;
  }
  return canonicalJson(value3) === canonicalJson(buildRelativeDateFilterOperand(days));
}

// dist/core/domains/list/filter.js
var operandKeys = ["value", "formulaRef", "relativeDate"];
var leafKeys = ["fieldName", "operator", ...operandKeys];
var names = ["Eq", "Leq", "Geq", "Gt", "Lt", "Neq", "IsNull", "IsNotNull", "StartsWith", "In", "Contains", "Me", "ContainsMe", "", "EndsWith", "", "Between", "NotIn", "NotContains"];
var semantic = new Map(nativeDataFilterOperatorDefinitions.map((definition2) => [definition2.code, definition2.label.toLowerCase()]));
function filterOperator(value3) {
  const name = text(value3, "operator").toLowerCase();
  const index3 = names.findIndex((v, i) => v && (v.toLowerCase() === name || semantic.get(String(i)) === name || String(i) === name));
  requireValue(index3 >= 0, "UnsupportedOperator", "operator");
  return String(index3);
}
function filterKey(value3) {
  requireValue(typeof value3 === "string", "InvalidFilterKey", "key");
  const normalized = parseNativeGuid(value3);
  requireValue(normalized !== null, "InvalidFilterKey", "key");
  return normalized.replaceAll("-", "");
}
function sourceFilterKey(value3, keys, path, sourceMessage) {
  let identity2;
  try {
    identity2 = filterKey(value3);
  } catch (error2) {
    if (error2 instanceof ProtocolError && error2.code === "InvalidFilterKey")
      throw new FilterSourceError(error2.code, error2.path, sourceMessage);
    throw error2;
  }
  if (keys.has(identity2))
    throw new FilterSourceError("DuplicateFilterKey", path, sourceMessage);
  keys.add(identity2);
}
function normalizeType(type3) {
  const v = type3.toLowerCase();
  return v === "user" || v === "identity" ? "identity-picker" : v;
}
function effectiveFilterType(field3) {
  if (field3.fieldName === "ListDataID")
    return "input_number";
  if (field3.type !== "calculated-column")
    return normalizeType(field3.type);
  const rules3 = field3.rules && typeof field3.rules === "object" && !Array.isArray(field3.rules) ? field3.rules : {};
  const calculated = rules3.calculated_result;
  const result3 = calculated && typeof calculated === "object" && !Array.isArray(calculated) ? calculated.type : void 0;
  requireValue(typeof result3 === "string" && result3 && result3 !== "calculated-column", "MissingCalculatedType", "fields/type");
  return normalizeType(result3);
}
function allowedFilterOperators(field3) {
  const type3 = effectiveFilterType(field3), rules3 = field3.rules && typeof field3.rules === "object" && !Array.isArray(field3.rules) ? field3.rules : {};
  const operators5 = filterFieldOperatorCapabilities(field3.fieldName, type3, rules3.multiple === true, rules3.encrypt === true);
  requireValue(operators5, "UnknownFieldType", "fields/type");
  return [...operators5];
}
function dateParts(value3, environment, sourceMessage, node3) {
  requireValue(environment?.context, "DependencyIncomplete", "nativeDateContext");
  const raw3 = node3 ? environment.resolveRawRight?.(node3) : void 0;
  requireValue(typeof value3 !== "number" || raw3 !== void 0, "DependencyIncomplete", "nativeDateRightToken");
  const parsed = parseNativeInvariantDate(typeof value3 === "string" ? raw3 ?? value3 : raw3 ?? JSON.stringify(value3), environment);
  if (!parsed)
    throw new FilterSourceError("InvalidDate", "right", sourceMessage);
  return parsed;
}
function orderedDates(start, end, environment) {
  const message2 = "Between requires an ordered date/time interval start~end.";
  const a = dateParts(start, environment, message2), b = dateParts(end, environment, message2);
  if (BigInt(a.ticks) > BigInt(b.ticks))
    throw new FilterSourceError("ReversedDateInterval", "right", message2);
}
function finiteNumericOperand(value3) {
  return nativeFilterFiniteNumber(typeof value3 === "string" ? value3 : JSON.stringify(value3));
}
function booleanOperand(value3) {
  if (typeof value3 === "boolean")
    return true;
  if (typeof value3 !== "string")
    return false;
  return nativeFilterBoolean(value3);
}
function fieldFor(node3, fields2) {
  const matches7 = fields2.filter((f) => f.fieldName === node3.left);
  requireValue(matches7.length === 1, matches7.length ? "AmbiguousField" : "FieldNotFound", "left");
  return matches7[0];
}
function category(field3) {
  const result3 = filterStaticValueCategory(effectiveFilterType(field3));
  requireValue(result3, "StaticTypeNotMigrated", "fields/type");
  return result3;
}
function checkRelativeDateComparison(field3, op) {
  const type3 = effectiveFilterType(field3);
  requireValue(filterDateTypes.includes(type3) && type3 !== "time" && ["0", "1", "2", "3", "4", "5"].includes(op), "RelativeDateComparisonUnsupported", "relativeDate");
}
function setValue(node3, input2, fields2) {
  requireValue(input2.formulaRef === void 0 || input2.formulaRef === null, "FormulaNotMigrated", "formulaRef");
  const relative = Object.hasOwn(input2, "relativeDate");
  if (!nativeDataFilterRequiresRightOperand(node3.op)) {
    requireValue(!Object.hasOwn(input2, "value") && !relative, "OperandForbidden", "value");
    node3.right = null;
    delete node3.showCus;
    return;
  }
  if (relative) {
    requireValue(!Object.hasOwn(input2, "value"), "ConflictingFilterOperands", "relativeDate");
    checkRelativeDateComparison(fieldFor(node3, fields2), node3.op);
    exact(input2.relativeDate, ["daysFromToday"], [], "relativeDate");
    node3.right = buildRelativeDateFilterOperand(input2.relativeDate.daysFromToday);
    node3.showCus = false;
    return;
  }
  requireValue(Object.hasOwn(input2, "value"), "MissingStaticValue", "value");
  const value3 = input2.value;
  const kind3 = category(fieldFor(node3, fields2));
  const checkScalar = (v) => requireValue(kind3 === "number" ? typeof v === "number" && Number.isFinite(v) : kind3 === "boolean" ? typeof v === "boolean" : typeof v === "string", "StaticTypeMismatch", "value");
  if (node3.op === "9" || node3.op === "17") {
    requireValue(Array.isArray(value3), "ArrayOperandRequired", "value");
    value3.forEach(checkScalar);
    node3.right = JSON.stringify(value3);
  } else if (node3.op === "16") {
    const interval = object(value3, "value");
    requireValue(typeof interval.start === "string" && typeof interval.end === "string", "InvalidInterval", "value");
    node3.right = interval.start + "~" + interval.end;
  } else {
    checkScalar(value3);
    node3.right = typeof value3 === "boolean" ? String(value3) : value3;
  }
  node3.showCus = true;
}
function enumerate(nodes2) {
  return nodes2.flatMap((node3) => {
    object(node3, "filter");
    return [{ node: node3, list: nodes2 }, ...Array.isArray(node3.conditions) ? node3.conditions.map((child2) => ({ node: child2, list: node3.conditions, group: node3.key })) : []];
  });
}
function group(node3) {
  return Array.isArray(node3.conditions) && node3.conditions.length > 0;
}
function matches(node3, owner, index3, match2) {
  exact(match2, [], ["key", "left", "op", "right", "groupKey", "index", "pre"], "match");
  for (const key2 of ["key", "left", "op", "groupKey", "pre"])
    if (Object.hasOwn(match2, key2))
      requireValue(typeof match2[key2] === "string", "InvalidMatchType", "match/" + key2);
  if (Object.hasOwn(match2, "index"))
    requireValue(Number.isInteger(match2.index), "InvalidMatchType", "match/index");
  return Object.keys(match2).length > 0 && !(match2.key === void 0 && ["left", "op", "right"].some((k) => Object.hasOwn(match2, k)) && group(node3)) && (match2.key === void 0 || node3.key === match2.key) && (match2.left === void 0 || node3.left === match2.left) && (match2.op === void 0 || node3.op === filterOperator(match2.op)) && (match2.groupKey === void 0 || owner === match2.groupKey) && (match2.index === void 0 || index3 === match2.index) && (match2.pre === void 0 || node3.pre === match2.pre) && (!Object.hasOwn(match2, "right") || canonicalJson(node3.right ?? null) === canonicalJson(match2.right));
}
function mutateFilter(current, plan, mode, fields2, fixedKeys, rightReplacements, normalizeCurrent, normalizeSourceCurrent) {
  assertJson(plan);
  exact(plan, ["operation"], ["conditions", "changes", "unresolved"], "plan");
  requireValue(Array.isArray(plan.unresolved ?? []) && (plan.unresolved ?? []).length === 0, "UnresolvedPlan", "plan.unresolved");
  requireValue(Array.isArray(plan.conditions ?? []) && Array.isArray(plan.changes ?? []), "InvalidPlanArray", "plan");
  const normalized = normalizeSourceCurrent?.(), sourceCurrent = normalized?.nodes ?? current;
  requireValue(sourceCurrent === void 0 || sourceCurrent === null || Array.isArray(sourceCurrent), "InvalidCurrentFilter", "filter");
  const nodes2 = structuredClone(sourceCurrent ?? []), allocatedKeys = [...normalized?.allocatedKeys ?? []], identities = /* @__PURE__ */ new Set();
  const nextKey = () => {
    const key2 = fixedKeys[allocatedKeys.length];
    requireValue(key2, "FixedKeysExhausted", "fixedKeys");
    const id11 = filterKey(key2);
    requireValue(!identities.has(id11), "DuplicateFilterKey", "fixedKeys");
    identities.add(id11);
    allocatedKeys.push(key2);
    return key2;
  };
  for (const item3 of enumerate(nodes2)) {
    object(item3.node, "filter");
    if (item3.node.key === void 0 || item3.node.key === null || item3.node.key === "")
      continue;
    sourceFilterKey(item3.node.key, identities, "filter.key", "Existing Filter keys must be unique UUIDs.");
  }
  for (const item3 of enumerate(nodes2))
    if (!item3.node.key)
      item3.node.key = nextKey();
  normalizeCurrent?.();
  const originalGroups = new Set(nodes2.filter(group).map((n3) => n3.key));
  const operation = plan.operation === "add" ? "append" : plan.operation;
  const expected2 = mode === "modify" ? "update" : mode === "auto" ? plan.operation : mode;
  requireValue(mode === "auto" || operation === expected2 || mode === "modify" && ["move", "updateGroup"].includes(operation) || operation === "clear" && ["delete", "replace", "modify"].includes(mode), "ModeConflict", "mode");
  const build = (inputs, depth) => {
    requireValue(inputs.length <= 50, "FilterSizeSchema", "conditions");
    return inputs.map((input2) => {
      exact(input2, [], [...leafKeys, "pre", "conditions"], "condition");
      const node3 = { key: nextKey(), pre: Object.hasOwn(input2, "pre") ? input2.pre : "and", right: null };
      if (input2.conditions !== void 0 && input2.conditions !== null) {
        requireValue(Array.isArray(input2.conditions) && depth === 0 && input2.conditions.length > 0, "InvalidGroup", "conditions");
        requireValue(!leafKeys.some((key2) => Object.hasOwn(input2, key2)), "GroupHasOperands", "conditions");
        node3.conditions = build(input2.conditions, depth + 1);
      } else {
        node3.left = input2.fieldName ?? "";
        node3.op = filterOperator(input2.operator);
        setValue(node3, input2, fields2);
        rightReplacements?.add(node3.key);
      }
      return node3;
    });
  };
  if (operation === "create")
    requireValue(nodes2.length === 0, "FilterExists", "filter");
  if (["create", "replace", "append"].includes(operation)) {
    const added = build(plan.conditions ?? [], 0);
    if (operation !== "append")
      nodes2.length = 0;
    nodes2.push(...added);
  } else if (operation === "clear")
    nodes2.length = 0;
  else {
    requireValue(["update", "delete", "move", "updateGroup"].includes(operation), "UnsupportedPlanOperation", "operation");
    requireValue((plan.changes ?? []).length > 0, "MissingChanges", "changes");
    for (const change of plan.changes) {
      exact(change, ["match"], ["set", "all", "index", "groupKey"], "change");
      if (Object.hasOwn(change, "all"))
        requireValue(typeof change.all === "boolean", "InvalidChangeType", "change/all");
      if (Object.hasOwn(change, "groupKey"))
        requireValue(typeof change.groupKey === "string", "InvalidChangeType", "change/groupKey");
      const found = enumerate(nodes2).filter((item3) => matches(item3.node, item3.group, item3.list.indexOf(item3.node), change.match));
      requireValue(found.length > 0, "NoFilterMatch", "match");
      requireValue(found.length === 1 || operation === "delete" && change.all === true, "AmbiguousFilterMatch", "match");
      for (const item3 of found) {
        if (operation === "delete") {
          item3.list.splice(item3.list.indexOf(item3.node), 1);
          continue;
        }
        if (operation === "move") {
          const dest = change.groupKey === void 0 ? nodes2 : nodes2.find((n3) => n3.key === change.groupKey && group(n3))?.conditions;
          requireValue(dest && (!group(item3.node) || dest === nodes2), "InvalidDestinationGroup", "groupKey");
          item3.list.splice(item3.list.indexOf(item3.node), 1);
          requireValue(Number.isInteger(change.index) && change.index >= 0 && change.index <= dest.length, "InvalidMoveIndex", "index");
          dest.splice(change.index, 0, item3.node);
          continue;
        }
        const set2 = exact(change.set, [], group(item3.node) ? ["pre"] : [...leafKeys, "pre"], "set");
        requireValue(group(item3.node) === (operation === "updateGroup"), "GroupOperationMismatch", "operation");
        if (Object.hasOwn(set2, "pre"))
          item3.node.pre = text(set2.pre, "pre");
        if (group(item3.node))
          continue;
        if (Object.hasOwn(set2, "fieldName"))
          item3.node.left = text(set2.fieldName, "fieldName");
        if (Object.hasOwn(set2, "operator"))
          item3.node.op = filterOperator(set2.operator);
        if (!nativeDataFilterRequiresRightOperand(item3.node.op) || operandKeys.some((key2) => Object.hasOwn(set2, key2))) {
          setValue(item3.node, change.set, fields2);
          rightReplacements?.add(item3.node.key);
        }
      }
      for (let i = nodes2.length - 1; i >= 0; i--)
        if (Array.isArray(nodes2[i].conditions) && nodes2[i].conditions.length === 0 && originalGroups.has(nodes2[i].key))
          nodes2.splice(i, 1);
    }
  }
  return { nodes: nodes2, allocatedKeys };
}
function resolveFilterMetadata(nodes2, current, fields2) {
  const old = Array.isArray(current) ? enumerate(current).filter((item3) => !group(item3.node)).map((item3) => item3.node) : [];
  for (const { node: node3 } of enumerate(nodes2)) {
    if (group(node3) || old.some((prior) => ["key", "left", "op", "showCus", "right"].every((k) => canonicalJson(prior[k] ?? null) === canonicalJson(node3[k] ?? null))))
      continue;
    const field3 = fieldFor(node3, fields2), type3 = effectiveFilterType(field3);
    if (!["metadata", "mutiple-metadata"].includes(type3) || node3.showCus !== true || typeof node3.right !== "string")
      continue;
    const metadata5 = field3.metadata;
    requireValue(metadata5, "MetadataOptionsUnavailable", "fields.metadata");
    const rules3 = object(field3.rules, "rules");
    requireValue(metadata5.source === rules3.source && metadata5.categoryId === rules3.categoryId, "MetadataBindingMismatch", "fields.metadata");
    const resolve3 = (v) => {
      const byId = metadata5.items.find((item3) => item3.id === v);
      if (byId)
        return byId.id;
      const found = metadata5.items.filter((item3) => item3.name === v || item3.code === v);
      requireValue(found.length === 1, found.length ? "AmbiguousMetadataOption" : "MetadataOptionNotFound", "right");
      return found[0].id;
    };
    node3.right = ["9", "17"].includes(node3.op) ? JSON.stringify(JSON.parse(node3.right).map(resolve3)) : resolve3(node3.right);
  }
}
function validateFilterDomain(nodes2, fields2, dateEnvironment, allowRelativeDate = false) {
  const keys = /* @__PURE__ */ new Set();
  for (const { node: node3, group: owner } of enumerate(nodes2)) {
    sourceFilterKey(node3.key, keys, "key", "Filter keys must be unique UUIDs.");
    if (group(node3)) {
      requireValue(owner === void 0, "NestedGroup", "conditions");
      continue;
    }
    requireValue(typeof node3.left === "string" && node3.left.trim(), "MissingFilterField", "left");
    const op = filterOperator(node3.op);
    const field3 = fieldFor(node3, fields2), type3 = effectiveFilterType(field3);
    requireValue(allowedFilterOperators(field3).includes(node3.op), "OperatorFieldMismatch", "op");
    if (!nativeDataFilterRequiresRightOperand(op)) {
      requireValue(node3.right === void 0 || node3.right === null, "OperandForbidden", "right");
      continue;
    }
    if (node3.showCus === false) {
      requireValue(allowRelativeDate && isRelativeDateFilterOperand(node3.right), "FormulaNotMigrated", "showCus");
      checkRelativeDateComparison(field3, op);
      continue;
    }
    requireValue(node3.showCus === true && Object.hasOwn(node3, "right") && node3.right !== null, "MissingStaticValue", "right");
    if (["8", "10", "14", "18"].includes(op))
      requireValue(typeof node3.right === "string", "StringOperandRequired", "right");
    if (op === "9" || op === "17") {
      requireValue(typeof node3.right === "string", "ArrayStringRequired", "right");
      let values3;
      try {
        values3 = JSON.parse(node3.right);
      } catch {
        requireValue(false, "InvalidArrayString", "right");
      }
      requireValue(Array.isArray(values3), "ArrayStringRequired", "right");
      for (const value3 of values3)
        requireValue(filterScalarTextTypes.includes(type3) || filterReferenceTypes.includes(type3) ? typeof value3 === "string" : filterNumericTypes.includes(type3) ? typeof value3 === "number" && Number.isFinite(value3) : true, "CollectionTypeMismatch", "right");
    } else if (op === "16") {
      if (typeof node3.right !== "string" || node3.right.split("~").length !== 2)
        throw new FilterSourceError("InvalidInterval", "right", "Between requires an ordered date/time interval start~end.");
      const parts2 = node3.right.split("~");
      orderedDates(parts2[0], parts2[1], dateEnvironment);
    } else if (filterNumericTypes.includes(type3)) {
      if (!finiteNumericOperand(node3.right))
        throw new FilterSourceError("InvalidNumber", "right", `Invalid operand for field '${field3.fieldName}' of type '${field3.type}'.`);
    } else if (filterDateTypes.includes(type3))
      dateParts(node3.right, dateEnvironment, `Invalid operand for field '${field3.fieldName}' of type '${field3.type}'.`, node3);
    else if (["boolean", "bool", "switch"].includes(type3)) {
      if (!booleanOperand(node3.right))
        throw new FilterSourceError("InvalidBoolean", "right", `Invalid operand for field '${field3.fieldName}' of type '${field3.type}'.`);
    } else if (filterScalarTextTypes.includes(type3) || filterReferenceTypes.includes(type3))
      requireValue(typeof node3.right === "string", "StringOperandRequired", "right");
  }
}

// dist/core/domains/form/structure.js
var record = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var present = (v) => v !== void 0 && v !== null;
var nonblank = (v) => typeof v === "string" && !!v.trim();
function validateFormControlStructure(controls3, path, requireIds = true) {
  const errors = [], ids = /* @__PURE__ */ new Set();
  function visit3(nodes2, parentPath) {
    for (let index3 = 0; index3 < nodes2.length; index3++) {
      const node3 = nodes2[index3], location = `${parentPath}[${index3}]`;
      if (!record(node3)) {
        errors.push(`${location} must be an object.`);
        continue;
      }
      if (!nonblank(node3.type))
        errors.push(`${location} must contain a non-empty type.`);
      if (requireIds) {
        if (!nonblank(node3.id))
          errors.push(`${location} must contain a non-empty id.`);
        else if (ids.has(node3.id))
          errors.push(`Duplicate control id '${node3.id}'.`);
        else
          ids.add(node3.id);
      }
      if (Array.isArray(node3.children))
        visit3(node3.children, `${location}['children']`);
      else if (present(node3.children))
        errors.push(`${location}['children'] must be an array.`);
    }
  }
  visit3(controls3, path);
  return errors;
}
var meaningful = (v) => {
  if (!present(v))
    return false;
  if (typeof v === "string")
    return !!v.trim();
  if (Array.isArray(v))
    return v.some(meaningful);
  if (record(v))
    return Object.values(v).some(meaningful);
  return true;
};
function titleValue(control) {
  const attrs = control.attrs, head = record(attrs) ? attrs.headc : void 0, title = record(head) ? head.title : void 0;
  return record(title) && (meaningful(title.value) || meaningful(title.variable));
}
function findByLabel(root2, label) {
  if (record(root2)) {
    if (root2.nv_label === label)
      return root2;
    for (const child2 of Object.values(root2)) {
      const found = findByLabel(child2, label);
      if (found)
        return found;
    }
  } else if (Array.isArray(root2))
    for (const child2 of root2) {
      const found = findByLabel(child2, label);
      if (found)
        return found;
    }
  return void 0;
}
function normalizeChildren(children3) {
  for (let i = children3.length - 1; i >= 0; i--) {
    const control = children3[i];
    if (!record(control))
      continue;
    if (Array.isArray(control.children))
      normalizeChildren(control.children);
    const label = typeof control.nv_label === "string" ? control.nv_label : void 0;
    if (label === "section_title_text" || label === "section_title_description") {
      if (!titleValue(control))
        children3.splice(i, 1);
      continue;
    }
    if (label === "Operations" || label === "section_content_area") {
      if (!Array.isArray(control.children) || control.children.length === 0)
        children3.splice(i, 1);
      continue;
    }
    if (label === "section_title_area") {
      const title = findByLabel(control, "section_title_text"), description = findByLabel(control, "section_title_description"), operations = findByLabel(control, "Operations");
      if (!(title && titleValue(title)) && !(description && titleValue(description)) && !(operations && Array.isArray(operations.children) && operations.children.length > 0))
        children3.splice(i, 1);
    }
  }
}
function normalizeNewFormDefinition(value3, isNew) {
  assertJson(value3);
  const definition2 = structuredClone(object(value3, "form"));
  if (!isNew)
    return definition2;
  const root2 = record(definition2.formDef) ? definition2.formDef : record(definition2.formdef) ? definition2.formdef : Array.isArray(definition2.children) ? definition2 : void 0;
  if (root2 && Array.isArray(root2.children))
    normalizeChildren(root2.children);
  return definition2;
}

// dist/core/domains/dashboard-page/form-support.js
var object9 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var nonempty6 = (v) => typeof v === "string" && v.trim().length > 0;
function validateCompleteDashboardForm(input2, resources3, isNew = false) {
  const definition2 = normalizeNewFormDefinition(input2, isNew);
  if (!Array.isArray(definition2.children))
    return { definition: definition2, valid: false, code: "dashboard_form_validation_failed", message: "Dashboard form must contain a children array." };
  if (!resources3.some((r) => r.relativePath === "schemas/dashboard/form/schema.json"))
    return { definition: definition2, valid: false, code: "dashboard_schema_not_found", message: "Dashboard Form schema was not found." };
  requireFixedResource(resources3, "schemas/dashboard/form/schema.json", "Schema");
  const errors = validateFormControlStructure(definition2.children, "$['children']");
  for (const property7 of ["tempVars", "filterVars"]) {
    const vars = definition2[property7];
    if (vars == null)
      continue;
    if (!Array.isArray(vars)) {
      errors.push(`$['${property7}'] must be an array or null.`);
      continue;
    }
    const ids = /* @__PURE__ */ new Set();
    for (const v of vars) {
      const id11 = object9(v) ? v.id : void 0;
      if (!nonempty6(id11) || ids.has(String(id11)))
        errors.push(`$['${property7}'] contains a missing or duplicate id.`);
      else
        ids.add(String(id11));
    }
  }
  const actions2 = definition2.actions;
  if (actions2 != null && !Array.isArray(actions2))
    errors.push("$['actions'] must be an array or null.");
  else if (Array.isArray(actions2)) {
    for (const action2 of actions2)
      if (!object9(action2) || action2.id == null || typeof action2.id === "object")
        errors.push("Each Action must be an object with an id.");
  }
  const onLoad = object9(definition2.formAction) ? definition2.formAction.onLoad : void 0;
  if (typeof onLoad === "string" && (!Array.isArray(actions2) || !actions2.some((action2) => object9(action2) && action2.id === onLoad)))
    errors.push("formAction.onLoad must reference an Action in actions.");
  return errors.length ? { definition: definition2, valid: false, code: "dashboard_form_validation_failed", message: errors.join("; "), errors } : { definition: definition2, valid: true };
}
function dashboardNeedsInitialization(definition2) {
  return definition2 == null || object9(definition2) && (!Object.hasOwn(definition2, "children") || definition2.children === null || Array.isArray(definition2.children) && definition2.children.length === 0);
}
function initializeCompleteDashboardForm(title, description, resources3, nextId) {
  if (!resources3.some((r) => r.relativePath === "samples/dashboard/form/default.json"))
    return null;
  const definition2 = JSON.parse(requireFixedResource(resources3, "samples/dashboard/form/default.json", "Sample").content);
  const visit3 = (v) => {
    if (Array.isArray(v))
      for (const child2 of v)
        visit3(child2);
    else if (object9(v)) {
      if (Object.hasOwn(v, "id") && !Object.hasOwn(v, "exprType"))
        v.id = nextId();
      for (const child2 of Object.values(v))
        visit3(child2);
    }
  };
  visit3(definition2);
  definition2.title = title;
  const heading = (v, label) => {
    if (!object9(v))
      return void 0;
    if (v.nv_label === label)
      return v;
    if (Array.isArray(v.children))
      for (const child2 of v.children) {
        const found = heading(child2, label);
        if (found)
          return found;
      }
    return void 0;
  };
  for (const [label, value3] of [["page_title_text", title], ["page_title_description", description?.trim() ?? ""]]) {
    const control = heading(definition2, label), attrs = control?.attrs, headc = object9(attrs) ? attrs.headc : void 0, headTitle = object9(headc) ? headc.title : void 0;
    if (object9(headTitle) && Object.hasOwn(headTitle, "value"))
      headTitle.value = value3;
  }
  return definition2;
}

// dist/core/domains/dashboard-page/dashboard-page.js
var DASHBOARD_RESOURCE_PATHS = deepFreeze([
  "schemas/dashboard/form/schema.json",
  "schemas/data-filter/schema.json",
  ...["collection", "dynamic-field", "summary", "dashboard-chart", "container", "heading", "codein"].map((n3) => "schemas/control/" + n3 + "/schema.json"),
  "schemas/action/step/setvar/schema.json",
  "schemas/control/shared/preconditions-4ae9c342.json",
  "samples/dashboard/form/default.json",
  "samples/dashboard/layout/section-template-1-column.json",
  "samples/control/collection/default.json",
  "samples/control/summary/default.json",
  "samples/control/dashboard-chart/default.json"
]);
var DASHBOARD_RESOURCE_REQUIREMENTS = deepFreeze(DASHBOARD_RESOURCE_PATHS.map((path) => [path, path.startsWith("schemas/") ? "Schema" : "Sample"]));
var DASHBOARD_BAR_CHART_SCHEMA = "schemas/control/bar-chart/schema.json";
var DASHBOARD_PIE_CHART_SCHEMA = "schemas/control/pie-chart/schema.json";
var DASHBOARD_DATA_LIST_SCHEMA = "schemas/control/data-list/schema.json";
var dashboardTableColumnSchema = "schemas/control/shared/listarr-f49714c0.json";
var builtInControlSchemas = /* @__PURE__ */ new Set([...DASHBOARD_RESOURCE_PATHS, DASHBOARD_BAR_CHART_SCHEMA, DASHBOARD_PIE_CHART_SCHEMA, DASHBOARD_DATA_LIST_SCHEMA]);
function dashboardOptionalControls(resources3) {
  const paths3 = new Set(resources3.map((r) => r.relativePath));
  return dashboardControlTypes.filter((t) => paths3.has("schemas/control/" + t + "/schema.json"));
}
function dashboardResourceRequirements(includeBarChart, includeDataList, includePieChart = false, stepTypes = [], controls3 = []) {
  return [
    ...DASHBOARD_RESOURCE_REQUIREMENTS,
    ...dashboardControlTypes.filter((t) => controls3.includes(t)).map((t) => "schemas/control/" + t + "/schema.json").filter((path) => !builtInControlSchemas.has(path)).map((path) => [path, "Schema"]),
    ...dashboardActionSteps.filter((t) => t !== "setvar" && stepTypes.includes(t)).map((t) => ["schemas/action/step/" + t + "/schema.json", "Schema"]),
    ...includeBarChart ? [[DASHBOARD_BAR_CHART_SCHEMA, "Schema"]] : [],
    ...includeDataList ? [[DASHBOARD_DATA_LIST_SCHEMA, "Schema"], [dashboardTableColumnSchema, "Schema"]] : [],
    ...includePieChart ? [[DASHBOARD_PIE_CHART_SCHEMA, "Schema"]] : []
  ];
}
function validateDashboardResources(resources3) {
  const requirements = dashboardResourceRequirements(resources3.some((r) => r.relativePath === DASHBOARD_BAR_CHART_SCHEMA), resources3.some((r) => r.relativePath === DASHBOARD_DATA_LIST_SCHEMA || r.relativePath === dashboardTableColumnSchema), resources3.some((r) => r.relativePath === DASHBOARD_PIE_CHART_SCHEMA), dashboardActionSteps.filter((t) => resources3.some((r) => r.relativePath === "schemas/action/step/" + t + "/schema.json")), dashboardOptionalControls(resources3));
  requireFixedResources(resources3, requirements);
  requireValue(resources3.length === requirements.length, "DashboardResourceSetMismatch", "resources");
}
var dimensionCharts = ["bar-chart", "pie-chart", "line-chart", "funnel-chart", "colorblock-chart", "pivot-table"];
var dashboardAnalyticsTypes = ["summary", "dashboard-chart", ...dimensionCharts];
var layoutParents = [
  "section",
  "section-column",
  "container",
  "flex_grid",
  "table-v2",
  "aktabs",
  "ak-tabs-tab",
  "toggle",
  "toggle-panel",
  "dropbar",
  "collection",
  "kanban",
  "kanban-body",
  "kanban-footer",
  "list-columns",
  "list-column"
];
var recordDisplays = ["kanban", "gallery", "gantt", "timeline-h", "timeline-v", "document-library"];
var unsupportedReactHooks = [
  "useState",
  "useEffect",
  "useContext",
  "useReducer",
  "useCallback",
  "useMemo",
  "useRef",
  "useImperativeHandle",
  "useLayoutEffect",
  "useDebugValue",
  "useId",
  "useTransition",
  "useDeferredValue",
  "useSyncExternalStore",
  "useInsertionEffect"
];
function unsupportedHook(script) {
  return unsupportedReactHooks.find((hook) => new RegExp(`(?:\\.\\s*|\\[\\s*['"]|\\b)${hook}(?:['"]\\s*\\])?\\s*\\)?\\s*\\(`).test(script));
}
function removeDashboardControl(page2, controlId) {
  const update2 = (children3, prefix4) => {
    if (!children3)
      return void 0;
    const index3 = children3.findIndex((control) => control.id === controlId);
    if (index3 >= 0) {
      children3.splice(index3, 1);
      return `${prefix4}/${index3}`;
    }
    for (let index4 = 0; index4 < children3.length; index4++) {
      const path = update2(children3[index4].children, `${prefix4}/${index4}/children`);
      if (path)
        return path;
    }
    return void 0;
  };
  return update2(page2.children, "/LayoutView/children");
}
function dashboardAnalyticsEntries(page2) {
  return controlTreeEntries(page2).filter(({ control }) => dashboardAnalyticsTypes.includes(String(control.type)));
}
function hasDashboardBarChart(page2) {
  return page2 !== void 0 && dashboardAnalyticsEntries(page2).some(({ control }) => control.type === "bar-chart");
}
function hasDashboardPieChart(page2) {
  return page2 !== void 0 && dashboardAnalyticsEntries(page2).some(({ control }) => control.type === "pie-chart");
}
function hasDashboardDataList(page2) {
  return page2 !== void 0 && controlTreeEntries(page2).some(({ control }) => control.type === "data-list");
}
var json2 = (value3) => {
  assertJson(value3);
  return value3;
};
var equal3 = (a, b) => a !== void 0 && b !== void 0 && canonicalJson(json2(a)) === canonicalJson(json2(b));
function resource(resources3, path) {
  const found = resources3.filter((r) => r.relativePath === path);
  requireValue(found.length === 1, "DashboardResourceUnavailable", path);
  return object(JSON.parse(found[0].content), path);
}
function metadataProjection(value3, declaration, path, resources3) {
  const d = object(declaration, "metadata");
  if (d.properties) {
    const props = object(d.properties, "metadata/properties");
    for (const [k, v] of Object.entries(object(value3, path))) {
      requireValue(Object.hasOwn(props, k), "DashboardMetadataPropertyInvalid", path + "/" + k);
      metadataProjection(v, props[k], path + "/" + k, resources3);
    }
    return;
  }
  if (d.isDataFilter === true)
    return;
  if (typeof d.schemaRef === "string") {
    compileJsonSchema(json2(resource(resources3, d.schemaRef))).validate(json2(value3));
    return;
  }
  if (typeof d.description === "string" && d.description.startsWith("{")) {
    const schema4 = object(JSON.parse(d.description, (k, v) => (k === "isFormula" || k === "isFormulaVars") && typeof v === "boolean" ? void 0 : v), "description");
    if (schema4.type) {
      compileJsonSchema(json2(schema4)).validate(json2(value3));
      return;
    }
  }
  const type3 = d.valueType;
  requireValue(type3 === "enum" ? typeof value3 === "string" && Object.hasOwn(object(d.enum, "enum"), value3) : type3 === "array" ? Array.isArray(value3) : type3 === "object" ? value3 !== null && typeof value3 === "object" && !Array.isArray(value3) : typeof value3 === type3, "DashboardMetadataTypeInvalid", path);
}
function validateControlProperties(attrs, declaration, path, prior) {
  if (!declaration)
    return;
  const properties3 = object(declaration, path).properties;
  if (!properties3)
    return;
  for (const [key2, schema4] of Object.entries(object(properties3, path))) {
    const rule2 = object(schema4, path), value3 = attrs[key2], fieldPath = path + "/" + key2;
    if (prior && (value3 === prior[key2] || equal3(value3, prior[key2])))
      continue;
    if (value3 == null) {
      requireValue(!rule2.requiredForBuild, "DashboardControlPropertyRequired", fieldPath);
      continue;
    }
    if (rule2.allowDevice && Array.isArray(value3))
      continue;
    if (fieldPath.endsWith("/attrs/layout/cwn") && typeof value3 === "number")
      continue;
    if (rule2.properties && typeof value3 === "object" && !Array.isArray(value3)) {
      validateControlProperties(value3, rule2, fieldPath, prior?.[key2]);
    } else if (rule2.valueType && ["number", "string", "boolean", "object", "array", "enum"].includes(String(rule2.valueType))) {
      const accepted = Array.isArray(rule2.acceptedValueTypes) ? rule2.acceptedValueTypes : [];
      const actual = Array.isArray(value3) ? "array" : typeof value3;
      requireValue(actual === rule2.valueType || accepted.includes(actual) || rule2.valueType === "enum" && !!rule2.enum && Object.hasOwn(object(rule2.enum, fieldPath), String(value3)), "DashboardControlPropertyInvalid", fieldPath);
    }
  }
}
function binding2(target6, source3, includeAnalytics = false, includeDataList = false, documentLibrary = false) {
  if (source3 !== null)
    object(source3, "source");
  exact(target6, ["applicationId", "listSetId", "pageId"], [], "target");
  Object.values(target6).forEach((v) => int64(v));
  requireValue(target6.applicationId === target6.listSetId && target6.pageId !== source3?.listId && target6.pageId !== target6.applicationId, "DashboardTargetInvalid", "target");
  if (source3 !== null) {
    requireValue(source3.listType === (documentLibrary ? 16 : 1), "DashboardSourceInvalid", "source/listType");
    const scope = { applicationId: target6.applicationId, listSetId: target6.listSetId };
    if (includeDataList || source3.proof === "McpListMetadata")
      validateDashboardTableSource(source3, scope);
    else if (includeAnalytics)
      validateDashboardChartSource(source3, scope);
    else
      validateDataReportSource(source3, scope);
  }
}
function field(source3, value3, key2 = "FieldName") {
  requireValue(source3 !== null, "DashboardSourceRequired", "source");
  const found = source3.fields.find((candidate2) => candidate2[key2] === value3);
  requireValue(found, "DashboardFieldInvalid", key2 === "FieldName" ? "fieldName" : "fieldId");
  return found;
}
function collectionFieldControl(id11, selected) {
  return { id: id11, type: "dynamic-field", label: selected.DisplayName, attrs: { source: "3", "obj-f": selected.FieldName } };
}
function navigationKey(type3) {
  return type3 === "data-list" ? "table" : type3 === "collection" ? "data" : void 0;
}
function validateNavigation(link, op, path) {
  requireValue(link === "default" || link === "none", "DashboardNavigationInvalid", path + "/link");
  requireValue(op === void 0 || op === "modal" || op === "slide" || op === "new" || op === "target", "DashboardNavigationInvalid", path + "/op");
}
function refs(value3, path = "") {
  if (!value3 || typeof value3 !== "object")
    return;
  for (const [key2, v] of Object.entries(value3)) {
    requireValue(![
      "binding",
      "fieldID",
      "pagetype",
      "childshapes",
      "save_var",
      "workflowId",
      "exprType",
      "control_display",
      "control_event_rule",
      "link",
      "more-link",
      "queryParams",
      "passvalues",
      "actionId",
      "layoutId"
    ].includes(key2), "DashboardUnmigratedReference", path + "/" + key2);
    refs(v, path + "/" + key2);
  }
}
function createDashboardSetVariableAction(id11, variableId, value3) {
  validateControlIds({ children: [{ id: id11, type: "action", attrs: {} }] });
  requireValue(/^[A-Za-z_][A-Za-z0-9_]*$/.test(variableId), "DashboardVariableInvalid", "variableId");
  requireValue(typeof value3 === "string", "DashboardVariableValueInvalid", "value");
  return deepFreeze({ id: id11, name: "Set temporary variable", steps: [{ type: "setvar", attrs: {
    setvar_var: { exprType: "variable", valueType: "text", id: variableId, type: "expr", name: variableId },
    setvar_val: [{ type: "str", value: value3 }]
  } }] });
}
function localVariableId(raw3, type3, page2, path) {
  const v = exact(raw3, ["exprType", "valueType", "id", "type", "name"], [], path);
  requireValue(v.type === "expr" && v.exprType === "variable" && v.valueType === type3 && typeof v.name === "string" && v.id === "__temp_" + v.name && page2.tempVars.some((item3) => item3?.id === v.name), "DashboardActionTargetInvalid", path);
  return v.name;
}
function validateConnections(value3, path) {
  for (const [slot, raw3] of Object.entries(object(value3, path))) {
    requireValue(slot.trim(), "DashboardConnectionSlotInvalid", path);
    const connection2 = exact(raw3, ["connectionid"], ["userconnectionid"], path);
    int64(connection2.connectionid, path + "/connectionid");
    if (connection2.userconnectionid !== void 0 && connection2.userconnectionid !== "0")
      int64(connection2.userconnectionid, path + "/userconnectionid");
  }
}
function validateStep(step, page2, path, resources3, local, available) {
  exact(step, ["type"], ["attrs", "name", "condition", "continue"], path);
  requireValue(dashboardStepTypes.some((t) => t === step.type) || local && dashboardCollectionStepTypes.some((t) => t === step.type), "DashboardActionInvalid", path + "/type");
  const attrs = object(step.attrs === void 0 && ["closeW", "edititem", "viewitem"].includes(step.type) ? {} : step.attrs, path + "/attrs");
  if (resources3) {
    const schema4 = resource(resources3, "schemas/action/step/" + step.type + "/schema.json");
    const projected = step.type === "closeW" && !Object.keys(attrs).length ? Object.fromEntries(Object.entries(step).filter(([key2]) => key2 !== "attrs")) : step;
    metadataProjection(projected, { properties: schema4.configurations }, path, resources3);
  } else
    requireValue(step.type === "setvar", "DashboardResourceUnavailable", path);
  const target6 = (raw3) => {
    const v = exact(raw3, ["exprType", "valueType", "id", "type", "name"], [], path + "/variable");
    requireValue(v.exprType === "variable" && v.type === "expr" && typeof v.name === "string" && typeof v.valueType === "string" && (Array.isArray(page2.tempVars) && page2.tempVars.some((item3) => item3?.id === v.id || item3?.id === v.name && v.id === "__temp_" + v.name) || Array.isArray(page2.filterVars) && page2.filterVars.some((item3) => item3?.id === v.name && v.id === "__filter_" + v.name)), "DashboardActionTargetInvalid", path + "/variable");
  };
  if (step.type === "setvar") {
    if (attrs.setvar_multi === true) {
      exact(attrs, ["setvar_multi", "setvar_array"], [], path + "/attrs");
      requireValue(Array.isArray(attrs.setvar_array) && attrs.setvar_array.length, "DashboardActionInvalid", path);
      for (const assignment of attrs.setvar_array)
        target6(object(assignment, path).var);
    } else {
      exact(attrs, ["setvar_var", "setvar_val"], ["setvar_multi"], path + "/attrs");
      target6(attrs.setvar_var);
      requireValue(Array.isArray(attrs.setvar_val) && attrs.setvar_val.length, "DashboardExpressionUnmigrated", path);
      for (const token2 of attrs.setvar_val) {
        const part3 = object(token2, path);
        if (part3.type === "expr" && part3.exprType === "variable")
          requireValue(Array.isArray(page2.tempVars) && page2.tempVars.some((v) => v?.id === part3.id || "__temp_" + v?.id === part3.id) || Array.isArray(page2.filterVars) && page2.filterVars.some((v) => "__filter_" + v?.id === part3.id), "DashboardActionTargetInvalid", path);
        else
          requireValue(typeof part3.type === "string" && (part3.type !== "str" || typeof part3.value === "string"), "DashboardExpressionUnmigrated", path);
      }
    }
  } else if (step.type === "http") {
    requireValue(Array.isArray(attrs.http_addr) && attrs.http_addr.length && attrs.http_method, "DashboardHttpRequestInvalid", path);
    requireValue(attrs.requesttype === "connection" || attrs.requesttype === "url", "DashboardHttpRequestInvalid", path + "/attrs/requesttype");
    if (attrs.http_auth != null) {
      const auth = object(attrs.http_auth, path + "/attrs/http_auth");
      requireValue((auth.type === void 0 || auth.type === "" || auth.type === "yeeoffice") && (auth.attrs === void 0 || !Object.keys(object(auth.attrs, path)).length), "ConnectionRequiresPrivateConfigurationHost", path + "/attrs/http_auth");
    }
    if (attrs.requesttype === "connection") {
      int64(attrs.connectionid, path + "/attrs/connectionid");
      requireValue(attrs.credentialstype === "1" || attrs.credentialstype === "2", "DashboardCredentialModeInvalid", path);
      if (attrs.credentialstype === "2")
        requireValue(attrs.userconnectionid == null || attrs.userconnectionid === "0", "DashboardCredentialModeInvalid", path + "/attrs/userconnectionid");
    }
    for (const k of ["http_rs", "http_status"])
      if (attrs[k] !== void 0)
        target6(attrs[k]);
  } else if (step.type === "script") {
    text(attrs["codein-script"], path + "/attrs/codein-script");
    if (attrs["codein-connection"] !== void 0)
      validateConnections(attrs["codein-connection"], path);
  } else if (step.type === "otheraction") {
    requireValue(typeof attrs.control_action === "string" && available.has(attrs.control_action), "DashboardActionReferenceInvalid", path);
  } else if (step.type === "deleteitem") {
    requireValue(typeof attrs.showdlg === "boolean", "DashboardActionInvalid", path + "/attrs/showdlg");
  } else if (step.type === "triggerlistwf") {
    text(attrs.workflow, path + "/attrs/workflow");
  } else if (step.type === "updatefields") {
    requireValue(Array.isArray(attrs.set_fields) && attrs.set_fields.length, "DashboardActionInvalid", path + "/attrs/set_fields");
  } else if (!["closeW", "edititem", "viewitem"].includes(step.type))
    requireValue(Object.keys(attrs).length, "DashboardActionInvalid", path);
}
function validateDashboardActions(page2, resources3, prior) {
  object(page2, "page");
  for (const key2 of ["tempVars", "filterVars"]) {
    const vars = page2[key2];
    if (prior && equal3(vars, prior[key2]))
      continue;
    requireValue(Array.isArray(vars), "DashboardVariablesUnmigrated", key2);
    const seen = /* @__PURE__ */ new Set();
    for (const [index3, v] of vars.entries()) {
      const path = key2 + "/" + index3;
      if (!prior || !equal3(v, prior[key2]?.[index3])) {
        exact(v, ["id"], ["idx"], path);
        requireValue(typeof v.id === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/.test(v.id) && !seen.has(v.id), "DashboardVariableInvalid", path);
        if (v.idx !== void 0)
          text(v.idx, path + "/idx");
      }
      if (v?.id)
        seen.add(v.id);
    }
  }
  const controls3 = new Set(controlTreeEntries(page2).map((e) => e.control.id));
  const previous = new Map(prior ? controlTreeEntries(prior).map((e) => [e.control.id, e.control]) : []);
  function validateList(raw3, before, prefix4, local, inherited) {
    if (!Array.isArray(raw3)) {
      requireValue(local && raw3 == null || equal3(raw3, before), "DashboardActionInvalid", prefix4);
      return inherited;
    }
    const actions2 = raw3;
    const available = /* @__PURE__ */ new Set([...inherited, ...actions2.map((a) => a?.id).filter(Boolean)]);
    const seen = /* @__PURE__ */ new Set();
    for (const [index3, a] of actions2.entries()) {
      const path = prefix4 + "/" + index3;
      if (Array.isArray(before) && equal3(a, before[index3])) {
        if (a?.id)
          seen.add(a.id);
        continue;
      }
      exact(a, ["id", "name", "steps"], local ? ["type"] : [], path);
      requireValue(!local || a.type === "coll", "DashboardActionCategoryInvalid", path + "/type");
      validateControlIds({ children: [{ id: a.id, type: "action" }] });
      requireValue(!controls3.has(a.id) && !inherited.has(a.id) && !seen.has(a.id), "DashboardSaveActionIdCollision", path + "/id");
      requireValue(Array.isArray(a.steps) && a.steps.length, "DashboardActionInvalid", path);
      seen.add(a.id);
      text(a.name, path + "/name");
      a.steps.forEach((step, i) => validateStep(step, page2, path + "/steps/" + i, resources3, local, available));
    }
    return available;
  }
  const ids = validateList(page2.actions, prior?.actions, "actions", false, /* @__PURE__ */ new Set());
  if (page2.formAction && !equal3(page2.formAction, prior?.formAction)) {
    exact(page2.formAction, [], ["onLoad"], "formAction");
    requireValue(page2.formAction.onLoad === void 0 || ids.has(page2.formAction.onLoad), "DashboardActionReferenceInvalid", "formAction/onLoad");
  }
  function bindings(children3, inherited, prefix4) {
    for (const [index3, c] of children3.entries()) {
      const path = prefix4 + "/" + index3, attrs = object(c.attrs, path + "/attrs"), old = previous.get(c.id);
      const owns = c.type === "collection" || c.type === "kanban";
      const available = owns ? validateList(attrs.actions, old?.attrs?.actions, path + "/attrs/actions", true, ids) : inherited;
      if (!old || old.attrs?.control_action !== attrs.control_action || old.attrs?.["action-type"] !== attrs["action-type"]) {
        const mode = attrs["action-type"];
        if (mode != null || attrs.control_action != null) {
          requireValue(["container", "action_button"].includes(c.type), "DashboardActionReferenceInvalid", path);
          if (mode === "1" || mode == null)
            requireValue(typeof attrs.control_action === "string" && available.has(attrs.control_action), "DashboardActionReferenceInvalid", path + "/attrs/control_action");
          else
            requireValue(["2", "3", "4", "5", "6", "8"].includes(String(mode)) && attrs.control_action == null, "DashboardActionReferenceInvalid", path + "/attrs/action-type");
        }
      }
      if (c.type === "timer" && attrs.gen && !equal3(attrs.gen, old?.attrs?.gen)) {
        const gen = object(attrs.gen, path + "/attrs/gen");
        if (gen.afterexp === "4")
          requireValue(available.has(String(gen.control_action)), "DashboardActionReferenceInvalid", path);
      }
      bindings(c.children ?? [], available, path + "/children");
    }
  }
  bindings(page2.children, ids, "/LayoutView/children");
}
function filter(value3, source3, resources3, path, ignored) {
  requireValue(source3 !== null, "DashboardSourceRequired", "source");
  requireValue(Array.isArray(value3), "DashboardFilterInvalid", path);
  const projection = structuredClone(value3);
  const visit3 = (nodes2, prefix4) => nodes2.forEach((raw3, i) => {
    const n3 = object(raw3, prefix4), p = prefix4 + "/" + i;
    for (const k of ["showCus", ...Array.isArray(n3.conditions) && n3.conditions.length ? ["left", "op"] : []])
      if (n3[k] === null) {
        delete n3[k];
        ignored.push(p + "/" + k);
      }
    if (Array.isArray(n3.conditions) && n3.conditions.length)
      visit3(n3.conditions, p + "/conditions");
  });
  visit3(projection, path);
  compileViewFilterSchema(json2(resource(resources3, "schemas/data-filter/schema.json"))).validate(json2(projection));
  validateFilterDomain(value3, source3.fields.map((f) => ({ fieldName: f.FieldName, type: f.Type, rules: JSON.parse(f.Rules) })), void 0, true);
}
function validateDimensionChart(type3, ex, a, settings3, source3, resources3, path) {
  const rows5 = settings3.rows === void 0 ? [] : settings3.rows;
  const columns = settings3.columns === void 0 ? [] : settings3.columns;
  const values3 = settings3.values;
  const sort = settings3.sort;
  const pie = type3 === "pie-chart" || type3 === "funnel-chart";
  const pivot = type3 === "pivot-table", heat = type3 === "colorblock-chart";
  const schema4 = resource(resources3, "schemas/control/" + type3 + "/schema.json");
  metadataProjection({ exts: { category: ex.category, key: ex.key, i: ex.i, attr: {
    AppID: a.AppID,
    ListID: a.ListID,
    ListSetID: a.ListSetID,
    ...!pivot && { chartType: a.chartType },
    settings: { rows: rows5, values: values3, ...(pivot || heat) && { columns }, ...sort === void 0 ? {} : { sort } }
  } } }, { properties: schema4.configurations }, path, resources3);
  requireValue(Array.isArray(rows5) && Array.isArray(values3) && Array.isArray(columns) && (pivot ? rows5.length && values3.length : heat ? columns.length === 1 && rows5.length === 1 && values3.length === 1 : columns.length === 0 && (pie ? rows5.length >= 1 && rows5.length <= 2 && values3.length === 1 : (rows5.length > 0 || type3 === "bar-chart" && values3.length === 2) && (rows5.length !== 2 || values3.length === 1))), "DashboardBarChartSettingsInvalid", path + "/exts/attr/settings");
  requireValue(typeof sort !== "string" || sort.startsWith("valueField") || rows5.length >= (sort.startsWith("subCategoryField") ? 2 : 1), "DashboardBarChartSortInvalid", path + "/exts/attr/settings/sort");
  const ids = /* @__PURE__ */ new Set();
  return [["rows", rows5], ["columns", columns], ["values", values3]].flatMap(([kind3, entries2]) => entries2.flatMap((entry, index3) => {
    if (type3 === "funnel-chart" && kind3 === "rows" && index3 === 1 && entry === null)
      return [];
    const entryPath = path + "/exts/attr/settings/" + kind3 + "/" + index3;
    const item3 = object(entry, entryPath), f = field(source3, item3.fieldName);
    requireValue(!ids.has(item3.id), "DashboardBarChartFieldDuplicate", entryPath + "/id");
    ids.add(item3.id);
    if (kind3 !== "values") {
      requireValue(item3.id === (pivot && item3.func ? f.FieldName + "_" + item3.func : f.FieldName) && (!item3.func || f.FieldType === "Datetime"), "DashboardBarChartDimensionInvalid", entryPath);
    } else {
      requireValue(item3.id === f.FieldName + "_" + item3.func && (String(item3.func).startsWith("COUNT") || f.FieldType === "Decimal" || f.FieldType === "Bigint"), "DashboardAggregationInvalid", entryPath);
    }
    return { field: f, path: entryPath + "/fieldName" };
  }));
}
function validateDashboardPage(definition2, target6, source3, resources3, baseline, additionalSources = []) {
  assertJson(definition2);
  object(definition2, "definition");
  validateDashboardResources(resources3);
  text(definition2.Title, "Title");
  const page2 = object(definition2.LayoutView, "LayoutView");
  requireValue(page2.ver === 2, "DashboardPageInvalid", "/LayoutView/ver");
  requireValue(typeof page2.title === "string", "DashboardPageInvalid", "/LayoutView/title");
  requireValue(Array.isArray(page2.children), "DashboardPageInvalid", "/LayoutView/children");
  requireValue(Array.isArray(page2.exts), "DashboardPageInvalid", "/LayoutView/exts");
  const analytics2 = dashboardAnalyticsEntries(page2);
  const hasDimensionChart = analytics2.some(({ control }) => dimensionCharts.includes(String(control.type)));
  const documents = new Set(controlTreeEntries(page2).filter((e) => e.control.type === "document-library").map((e) => e.control.attrs?.data).map((d) => d?.list?.ListID));
  binding2(target6, source3, hasDimensionChart || analytics2.some(({ control }) => control.type === "summary"), hasDashboardDataList(page2), !!source3 && documents.has(source3.listId));
  const sources2 = new Map(source3 === null ? [] : [[source3.listId, source3]]);
  for (const additional of additionalSources) {
    object(additional, "additionalSources");
    binding2(target6, additional, true, hasDashboardDataList(page2), documents.has(additional.listId));
    requireValue(additional.proof === "McpListMetadata" && source3 !== null && additional.appId === source3.appId && !sources2.has(additional.listId), "DashboardSourceInvalid", "additionalSources");
    sources2.set(additional.listId, additional);
  }
  const sourceFor = (listId, path, error2 = "DashboardSourceInvalid") => {
    const selected = typeof listId === "string" ? sources2.get(listId) : void 0;
    requireValue(selected, sources2.size ? error2 : "DashboardSourceRequired", path);
    return selected;
  };
  requireValue(definition2.Type === 103 && definition2.ListID === target6.listSetId && definition2.LayoutID === target6.pageId && typeof definition2.IsDefault === "boolean" && typeof definition2.IsItemPerm === "boolean" && Array.isArray(definition2.LayoutInResources), "DashboardRootInvalid", "definition");
  const retainedAnalytics = baseline && equal3(analytics2.map((e) => e.control), dashboardAnalyticsEntries(baseline.LayoutView).map((e) => e.control));
  if (page2.exts.length && !(retainedAnalytics && equal3(page2.exts, baseline.LayoutView.exts))) {
    const extensions2 = new Map(analytics2.map(({ control }) => [control.id, control.exts]));
    for (const [index3, raw3] of page2.exts.entries()) {
      const { i } = object(raw3, "/LayoutView/exts/" + index3);
      requireValue(equal3(raw3, extensions2.get(i)), "DashboardAnalyticsRegistryInvalid", "/LayoutView/exts/" + index3);
      extensions2.delete(i);
    }
  }
  if ((analytics2.length || baseline) && page2.ReportIds !== void 0 && !(retainedAnalytics && equal3(page2.ReportIds, baseline.LayoutView.ReportIds))) {
    requireValue(equal3(page2.ReportIds, analytics2.map(({ control }) => control.id)), "DashboardAnalyticsRegistryInvalid", "/LayoutView/ReportIds");
  }
  const structuralPage = baseline ? { ...page2, tempVars: [], filterVars: [], actions: [], formAction: {} } : page2;
  const structural = validateCompleteDashboardForm(structuralPage, resources3);
  requireValue(structural.valid, structural.code ?? "DashboardPageInvalid", structural.message ?? "/LayoutView");
  object(page2.attrs, "page/attrs");
  validateControlIds(page2);
  validateDashboardActions(page2, resources3, baseline?.LayoutView);
  metadataProjection({
    title: page2.title,
    ver: page2.ver,
    ...!baseline && { tempVars: page2.tempVars.map(({ id: id11 }) => ({ id: id11 })), filterVars: page2.filterVars.map(({ id: id11 }) => ({ id: id11 })) },
    ...page2.formAction && !equal3(page2.formAction, baseline?.LayoutView.formAction) ? { formAction: page2.formAction } : {}
  }, resource(resources3, "schemas/dashboard/form/schema.json"), "/LayoutView", resources3);
  const ignored = [], matrix2 = [];
  const knownRoot = ["ListID", "LayoutID", "Type", "Title", "LayoutView", "Ext2", "IsDefault", "IsItemPerm", "LayoutInResources"];
  for (const key2 of Object.keys(definition2).filter((k) => !knownRoot.includes(k))) {
    requireValue(baseline && equal3(definition2[key2], baseline[key2]), "DashboardUnknownChange", "/" + key2);
    ignored.push("/" + key2);
  }
  if (baseline) {
    requireValue(hasDashboardSourceExtension(baseline.Ext2), "DashboardSourceExtensionRequired", "baseline/Ext2");
    requireValue(equal3(definition2.Ext2, baseline.Ext2), "DashboardExtensionInvalid", "Ext2");
  } else {
    requireValue(equal3(definition2.Ext2, { src: true }), "DashboardExtensionInvalid", "Ext2");
  }
  if (!baseline)
    requireValue(!definition2.IsDefault && !definition2.IsItemPerm && definition2.LayoutInResources.length === 0, "DashboardCreateScopeInvalid", "defaults/resources");
  const knownPage = ["title", "ver", "attrs", "children", "tempVars", "filterVars", "exts", "actions", "formAction"];
  if (analytics2.length || baseline)
    knownPage.push("ReportIds");
  for (const key2 of Object.keys(page2).filter((k) => !knownPage.includes(k))) {
    requireValue(baseline && equal3(page2[key2], baseline.LayoutView[key2]), "DashboardUnknownChange", "/LayoutView/" + key2);
    ignored.push("/LayoutView/" + key2);
  }
  const supported = ["container", "flex_grid", "heading", "icon", "collection", "data-list", "list-columns", "list-column", "dynamic-field", "codein"];
  const saved = new Map(baseline ? controlTreeEntries(baseline.LayoutView).map((e) => [e.control.id, e.control]) : []);
  const walk3 = (children3, prefix4, collectionSource) => children3.forEach((c, i) => {
    const collection = collectionSource !== void 0;
    const path = prefix4 + "/" + i;
    const prior = saved.get(c.id);
    const declared = dashboardControlTypes.includes(c.type);
    if (prior && !declared && !supported.includes(c.type) && equal3(c, prior)) {
      ignored.push(path);
      return;
    }
    object(c.attrs, path + "/attrs");
    const isAnalytics = dashboardAnalyticsTypes.includes(c.type);
    requireValue(declared || supported.includes(c.type) || layoutParents.includes(c.type), "DashboardControlUnmigrated", path + "/type");
    if (declared && !supported.includes(c.type) && !isAnalytics && !equal3(c, prior)) {
      const schema4 = resource(resources3, "schemas/control/" + c.type + "/schema.json");
      requireValue(Array.isArray(schema4.control_types) && schema4.control_types.includes(c.type), "DashboardControlUnmigrated", path);
      const configs = object(schema4.configurations, path + "/configurations");
      validateControlProperties(c.attrs, configs.attrs, path + "/attrs", prior?.attrs);
      if (c.binding !== void 0 && c.binding !== prior?.binding) {
        requireValue(configs.binding && typeof c.binding === "string", "DashboardFormRootMixed", path + "/binding");
        const filterBinding3 = c.binding.startsWith("__filter_");
        const variables6 = filterBinding3 ? page2.filterVars : page2.tempVars;
        const name = c.binding.replace(/^__(?:temp|filter)_/, "");
        requireValue(Array.isArray(variables6) && variables6.some((v) => v?.id === name), "DashboardVariableInvalid", path + "/binding");
      }
    }
    const attrs = { ...c.attrs };
    delete attrs.control_action;
    delete attrs["action-type"];
    if (baseline && c.type === "summary" && attrs.save_var !== void 0) {
      if (!equal3(attrs.save_var, prior?.attrs?.save_var))
        localVariableId(attrs.save_var, "number", page2, path + "/attrs/save_var");
      delete attrs.save_var;
    }
    if (baseline && c.type === "heading" && attrs.headc) {
      const head = object(attrs.headc, "headc"), title = object(head.title, "headc/title");
      if (Array.isArray(title.variable)) {
        const variable5 = title.variable.filter((token2) => {
          if (token2?.exprType !== "variable")
            return true;
          if (!equal3(attrs.headc, prior?.attrs?.headc))
            localVariableId(token2, "text", page2, path + "/attrs/headc/title/variable");
          return false;
        });
        attrs.headc = { ...head, title: { ...title, variable: variable5 } };
      }
    }
    const key2 = navigationKey(c.type);
    if (key2 && attrs[key2] !== void 0) {
      const location = path + "/attrs/" + key2;
      const { link, ...rest } = object(attrs[key2], location);
      if (link !== void 0 || rest.op !== void 0)
        validateNavigation(link === void 0 ? "default" : link, rest.op, location);
      attrs[key2] = rest;
    }
    if (c.type === "codein") {
      for (const key3 of ["codein-connection", "codein-script-param"]) {
        const value3 = attrs[key3];
        if (value3 !== void 0 && !equal3(value3, prior?.type === "codein" ? prior.attrs?.[key3] : void 0)) {
          if (key3 === "codein-connection")
            validateConnections(value3, path + "/attrs/" + key3);
          else
            object(value3, path + "/attrs/" + key3);
        }
        delete attrs[key3];
      }
    }
    if (prior?.type === c.type) {
      for (const name of Object.keys(attrs))
        if (equal3(attrs[name], prior.attrs?.[name]))
          delete attrs[name];
    }
    if (c.type === "collection" || c.type === "kanban")
      delete attrs.actions;
    if (c.type === "container" && c.attrs["action-type"] !== void 0) {
      for (const key3 of ["link", "queryParams", "passvalues", "setVars", "data", "set_fields", "workflow"])
        delete attrs[key3];
    }
    if (supported.includes(c.type))
      refs(attrs, path + "/attrs");
    if (c.type === "action_button" && c.attrs["action-type"] === "3")
      requireValue(collection, "DashboardCollectionContextInvalid", path);
    requireValue((c.binding === void 0 || declared && !supported.includes(c.type) && !isAnalytics) && c.fieldID === void 0 && c.pagetype === void 0, "DashboardFormRootMixed", path);
    if (c.type === "data-list") {
      requireValue(!collection && !c.children?.length, "DashboardTableContextInvalid", path);
      const attrsPath = path + "/attrs", dataPath = attrsPath + "/data";
      exact(c.attrs, ["data", "listarr"], ["common", "table", "list-display-preference"], attrsPath);
      if (c.attrs.common !== void 0)
        object(c.attrs.common, attrsPath + "/common");
      const data2 = exact(c.attrs.data, ["list"], ["filter"], dataPath);
      const list8 = exact(data2.list, ["AppID", "ListID", "ListSetID"], ["Type", "Title"], dataPath + "/list");
      const schema4 = resource(resources3, DASHBOARD_DATA_LIST_SCHEMA);
      const { AppID, ListID, ListSetID, Type, Title } = list8;
      const source4 = sourceFor(ListID, dataPath + "/list");
      const { listarr, table: table3, "list-display-preference": displayPreference } = c.attrs;
      metadataProjection({ attrs: {
        data: { list: { AppID, ListID, ListSetID } },
        listarr,
        ...table3 === void 0 ? {} : { table: table3 },
        ...displayPreference === void 0 ? {} : { "list-display-preference": displayPreference }
      } }, { properties: schema4.configurations }, path, resources3);
      requireValue(source4.listType === 1 && AppID === source4.appId && ListID === source4.listId && ListSetID === source4.listSetId && (Type === void 0 || Type === source4.listType) && (Title === void 0 || typeof Title === "string"), "DashboardSourceInvalid", dataPath + "/list");
      if (data2.filter !== void 0)
        filter(data2.filter, source4, resources3, dataPath + "/filter", ignored);
      requireValue(Array.isArray(listarr), "DashboardTableColumnsInvalid", attrsPath + "/listarr");
      const seen = /* @__PURE__ */ new Set();
      for (const [index3, column2] of listarr.entries()) {
        const columnPath = attrsPath + "/listarr/" + index3 + "/Field";
        const { Field } = object(column2, columnPath);
        const selected = source4.fields.find((f) => f.FieldName === Field);
        requireValue(selected && !seen.has(selected.FieldName), "DashboardTableColumnInvalid", columnPath);
        seen.add(selected.FieldName);
        matrix2.push({
          controlId: c.id,
          consumer: "TableColumn",
          sourceListId: source4.listId,
          fieldId: selected.FieldID,
          fieldName: selected.FieldName,
          path: columnPath
        });
      }
      return;
    }
    if ((c.type === "collection" || c.type === "kanban") && Array.isArray(c.attrs.actions)) {
      const owner = object(object(c.attrs.data, path).list, path);
      const selected = sourceFor(owner.ListID, path);
      const before = prior?.attrs?.actions;
      for (const [i2, action2] of c.attrs.actions.entries()) {
        if (Array.isArray(before) && equal3(action2, before[i2]))
          continue;
        for (const step of action2.steps) {
          if (step.type === "updatefields" && Array.isArray(step.attrs.set_fields))
            for (const change of step.attrs.set_fields)
              field(selected, object(change, path).Columns);
        }
      }
    }
    if (recordDisplays.includes(c.type)) {
      const data2 = object(c.attrs.data, path + "/attrs/data"), list8 = object(data2.list, path + "/attrs/data/list");
      const source4 = sourceFor(list8.ListID, path);
      requireValue(list8.AppID === source4.appId && list8.ListSetID === source4.listSetId && source4.listType === (c.type === "document-library" ? 16 : 1) && (list8.Type === void 0 || list8.Type === source4.listType), "DashboardSourceInvalid", path);
      if (data2.filter != null)
        filter(data2.filter, source4, resources3, path + "/attrs/data/filter", ignored);
      walk3(c.children ?? [], path + "/children", source4);
      return;
    }
    if (c.type === "collection") {
      requireValue(!collection, "DashboardNestedCollectionUnmigrated", path);
      const data2 = object(c.attrs.data, path + "/data"), l = object(data2.list, path + "/list");
      const source4 = sourceFor(l.ListID, path + "/data/list");
      metadataProjection({ attrs: { data: { list: { AppID: l.AppID, ListID: l.ListID, ListSetID: l.ListSetID } } } }, { properties: resource(resources3, "schemas/control/collection/schema.json").configurations }, path, resources3);
      requireValue(source4.listType === 1 && l.AppID === source4.appId && l.ListID === source4.listId && l.ListSetID === source4.listSetId && (l.Type === void 0 || l.Type === 1), "DashboardSourceInvalid", path + "/data/list");
      for (const k of ["sortingfilter", "refresh", "autoRefresh"])
        requireValue(data2[k] === void 0, "DashboardQueryUnmigrated", path + "/data/" + k);
      requireValue(data2.fulltext === void 0 || Array.isArray(data2.fulltext) && data2.fulltext.length === 0, "DashboardQueryUnmigrated", path + "/data/fulltext");
      if (data2.sort !== void 0) {
        requireValue(Array.isArray(data2.sort), "DashboardSortInvalid", path + "/data/sort");
        const seen = /* @__PURE__ */ new Set();
        for (const [index3, raw3] of data2.sort.entries()) {
          const entry = object(raw3, path + "/data/sort/" + index3), name = entry.SortName;
          requireValue(typeof name === "string" && name.trim().length > 0 && typeof entry.SortByDesc === "boolean" && !seen.has(name) && (name === "ListDataID" || source4.fields.some((f) => f.FieldName === name)), "DashboardSortInvalid", path + "/data/sort/" + index3);
          seen.add(name);
        }
      }
      filter(data2.filter ?? [], source4, resources3, path + "/attrs/data/filter", ignored);
      walk3(c.children ?? [], path + "/children", source4);
      return;
    }
    if (c.type === "dynamic-field") {
      metadataProjection({ attrs: { source: c.attrs.source, "obj-f": c.attrs["obj-f"] } }, { properties: resource(resources3, "schemas/control/dynamic-field/schema.json").configurations }, path, resources3);
      requireValue(collectionSource && c.attrs.source === "3", "DashboardCollectionContextInvalid", path);
      const f = field(collectionSource, c.attrs["obj-f"]);
      matrix2.push({ controlId: c.id, consumer: "CollectionField", sourceListId: collectionSource.listId, fieldId: f.FieldID, fieldName: f.FieldName, path: path + "/attrs/obj-f" });
    } else if (isAnalytics) {
      requireValue(!collection, "DashboardAnalyticsContextInvalid", path);
      const ex = object(c.exts, path + "/exts"), a = object(ex.attr, path + "/exts/attr"), settings3 = object(a.settings, path + "/settings");
      const source4 = sourceFor(a.ListID, path, "DashboardAnalyticsSourceInvalid");
      const isDimensionChart = dimensionCharts.includes(c.type);
      refs(ex, path + "/exts");
      requireValue(ex.category === "___Pivot___" && (ex.key === c.type || c.type === "pivot-table" && ex.key === "PivotTable") && ex.i === c.id && a.AppID === String(source4.appId) && a.ListID === source4.listId && a.ListSetID === source4.listSetId && source4.listType === 1 && (settings3.preConditions === null || isDimensionChart && settings3.preConditions === void 0), "DashboardAnalyticsSourceInvalid", path);
      if (isDimensionChart) {
        requireValue((c.children?.length ?? 0) === 0, "DashboardAnalyticsContextInvalid", path + "/children");
        const selections = validateDimensionChart(c.type, ex, a, settings3, source4, resources3, path);
        filter(settings3.Conditions === void 0 ? [] : settings3.Conditions, source4, resources3, path + "/exts/attr/settings/Conditions", ignored);
        for (const selection of selections)
          matrix2.push({
            controlId: c.id,
            consumer: "Analytics",
            sourceListId: source4.listId,
            fieldId: selection.field.FieldID,
            fieldName: selection.field.FieldName,
            path: selection.path
          });
        return;
      }
      metadataProjection({ exts: { category: ex.category, key: ex.key, i: ex.i, attr: {
        AppID: a.AppID,
        ListID: a.ListID,
        ListSetID: a.ListSetID,
        settings: { values: settings3.values, preConditions: settings3.preConditions, Conditions: settings3.Conditions }
      } } }, { properties: resource(resources3, "schemas/control/" + c.type + "/schema.json").configurations }, path, resources3);
      requireValue(Array.isArray(settings3.values) && settings3.values.length === 1, "DashboardSummaryInvalid", path + "/values");
      const v = object(settings3.values[0], "values"), f = field(source4, v.fieldName);
      const supportsNumericAggregation = f.Type === "input_number" || c.type === "summary" && f.Type === "currency" && f.FieldType === "Decimal";
      requireValue(["COUNT", "COUNT_DISTINCT", "SUM", "AVG", "MAX", "MIN"].includes(String(v.func)) && (String(v.func).startsWith("COUNT") || supportsNumericAggregation) && v.id === f.FieldName + (c.type === "summary" ? "" : "_" + v.func), "DashboardAggregationInvalid", path);
      filter(settings3.Conditions, source4, resources3, path + "/exts/attr/settings/Conditions", ignored);
      if (c.type === "dashboard-chart") {
        const range = object(a.scaleRange, "scaleRange");
        requireValue(a.chartType === "9" && typeof range.start === "number" && typeof range.end === "number" && range.start < range.end, "DashboardAnalyticsInvalid", path);
      }
      matrix2.push({ controlId: c.id, consumer: c.type === "summary" ? "Summary" : "Analytics", sourceListId: source4.listId, fieldId: f.FieldID, fieldName: f.FieldName, path: path + "/exts/attr/settings/values/0/fieldName" });
    }
    if (c.type === "heading" && c.attrs.headc)
      metadataProjection({ attrs: { headc: { title: object(c.attrs.headc, "headc").title } } }, { properties: resource(resources3, "schemas/control/heading/schema.json").configurations }, path, resources3);
    if (c.type === "codein") {
      const script = c.attrs["codein-script"];
      if (prior?.type !== "codein" || prior.attrs?.["codein-script"] !== script) {
        requireValue(typeof script === "string" && script.trim().length > 0, "DashboardCustomCodeRequired", path + "/attrs/codein-script");
        const hook = unsupportedHook(script);
        if (hook)
          requireValue(false, "DashboardCustomCodeUnsupportedReactHook", `${path}/attrs/codein-script (controlId=${c.id}, React.${hook})`);
        metadataProjection({ attrs: { "codein-script": script } }, { properties: resource(resources3, "schemas/control/codein/schema.json").configurations }, path, resources3);
      }
    }
    if (["list-columns", "list-column"].includes(c.type))
      requireValue(collection, "DashboardCollectionContextInvalid", path);
    walk3(c.children ?? [], path + "/children", collectionSource);
  });
  walk3(page2.children, "/LayoutView/children");
  return { matrix: matrix2, projectionIgnored: ignored };
}
function prepareDashboardPage(input2) {
  assertJson(input2);
  exact(input2, ["target", "source", "title", "controlIds", "resources"], ["page", "additionalSources"], "input");
  requireValue(input2.additionalSources === void 0 || input2.page !== void 0 && Array.isArray(input2.additionalSources), "DashboardSourceInvalid", "additionalSources");
  if (input2.page === void 0)
    binding2(input2.target, input2.source);
  validateDashboardResources(input2.resources);
  requireValue(Array.isArray(input2.controlIds), "InvalidArray", "controlIds");
  const finish = (page3, explicit = false) => {
    const definition2 = {
      ListID: input2.target.listSetId,
      LayoutID: input2.target.pageId,
      Type: 103,
      Title: input2.title,
      LayoutView: page3,
      Ext2: { src: true },
      IsDefault: false,
      IsItemPerm: false,
      LayoutInResources: []
    };
    const checked = validateDashboardPage(definition2, input2.target, input2.source, input2.resources, void 0, input2.additionalSources);
    return deepFreeze({
      kind: "DashboardPageCandidate",
      operation: "Create",
      target: structuredClone(input2.target),
      source: structuredClone(input2.source),
      ...explicit ? { createPage: structuredClone(page3) } : {},
      ...input2.additionalSources === void 0 ? {} : { additionalSources: structuredClone(input2.additionalSources) },
      definition: definition2,
      resources: structuredClone(input2.resources),
      ...checked,
      diff: [{ path: "/", after: json2(definition2) }],
      payloadRemoved: []
    });
  };
  if (input2.page !== void 0) {
    requireValue(equal3(input2.controlIds, controlTreeEntries(input2.page).map((e) => e.control.id)), "DashboardControlIdentityInvalid", "controlIds");
    return finish(structuredClone(input2.page), true);
  }
  const source3 = input2.source;
  if (source3 === null) {
    let cursor = 0;
    const form4 = initializeCompleteDashboardForm(input2.title, null, input2.resources, () => {
      const id11 = input2.controlIds[cursor++];
      requireValue(id11, "DashboardControlIdentityInvalid", "controlIds");
      return id11;
    });
    requireValue(form4 && cursor === input2.controlIds.length, "DashboardTemplateInvalid", "placement/ids");
    return finish({ ...form4, actions: form4.actions ?? [] });
  }
  const numeric = source3.fields.find((f) => f.Type === "input_number");
  const section = structuredClone(resource(input2.resources, "samples/dashboard/layout/section-template-1-column.json"));
  const nodes2 = controlTreeEntries(section), content = nodes2.filter((e) => e.control.nv_label === "section_content_area");
  requireValue(content.length === 1 && input2.controlIds.length === nodes2.length + 1 + source3.fields.length + (numeric ? 2 : 0), "DashboardTemplateInvalid", "placement/ids");
  nodes2.forEach((e, i) => {
    e.control.id = input2.controlIds[i];
  });
  let next = nodes2.length;
  const coll = structuredClone(resource(input2.resources, "samples/control/collection/default.json"));
  coll.id = input2.controlIds[next++];
  coll.label = "T24 technical field projection";
  delete coll.displayLabel;
  delete coll.attrs.common;
  delete coll.attrs.layout;
  delete coll.attrs.pagination;
  delete coll.attrs.actions;
  coll.attrs.data = { list: { AppID: source3.appId, ListID: source3.listId, ListSetID: source3.listSetId, Type: 1 }, filter: [] };
  coll.attrs["list-display-preference"] = "card";
  coll.children = source3.fields.map((selected) => collectionFieldControl(input2.controlIds[next++], selected));
  const analytics2 = (numeric ? ["summary", "dashboard-chart"] : []).map((type3) => {
    const c = structuredClone(resource(input2.resources, "samples/control/" + type3 + "/default.json"));
    c.id = input2.controlIds[next++];
    c.label = "T24 technical amount SUM";
    const ex = object(c.exts, "exts"), a = object(ex.attr, "attr");
    ex.i = c.id;
    a.AppID = String(source3.appId);
    a.ListID = source3.listId;
    a.ListSetID = source3.listSetId;
    a.settings = { values: [{ fieldName: numeric.FieldName, id: numeric.FieldName + (type3 === "summary" ? "" : "_SUM"), func: "SUM" }], preConditions: null, Conditions: [] };
    if (type3 === "dashboard-chart")
      a.label = c.label;
    return c;
  });
  content[0].control.children = [coll, ...analytics2];
  const heading = nodes2.find((e) => e.control.nv_label === "section_title_text");
  requireValue(heading, "DashboardTemplateInvalid", "heading");
  object(object(object(heading.control.attrs, "attrs").headc, "headc").title, "title").value = text(input2.title, "title");
  const page2 = { children: [section], attrs: {}, title: input2.title, ver: 2, filterVars: [], tempVars: [], exts: [], actions: [] };
  return finish(page2);
}
function prepareDashboardPageUpdate(input2) {
  assertJson(input2);
  exact(input2, ["target", "source", "baseline", "edits", "resources"], ["additionalSources"], "input");
  validateDashboardResources(input2.resources);
  if (input2.source !== null)
    object(input2.source, "source");
  requireValue(Array.isArray(input2.edits), "InvalidArray", "edits");
  const b = input2.baseline;
  exact(b, ["definition", "sourceSchemaHash", "proof"], [], "baseline");
  requireValue(b.proof === "OfflineFixture" && b.sourceSchemaHash === (input2.source?.schemaHash ?? contentDigest(canonicalJson(null))) && input2.edits.length > 0, "DashboardBaselineInvalid", "baseline");
  requireValue(input2.additionalSources === void 0 || Array.isArray(input2.additionalSources), "DashboardSourceInvalid", "additionalSources");
  object(b.definition, "baseline/definition");
  object(b.definition.LayoutView, "baseline/LayoutView");
  validateControlIds(b.definition.LayoutView);
  const definition2 = structuredClone(b.definition), paths3 = /* @__PURE__ */ new Set();
  if (definition2.LayoutView.title == null && typeof definition2.Title === "string") {
    definition2.LayoutView.title = definition2.Title;
    paths3.add("/LayoutView/title");
  }
  if (definition2.LayoutView.attrs == null) {
    definition2.LayoutView.attrs = {};
    paths3.add("/LayoutView/attrs");
  }
  for (const key2 of ["actions", "tempVars", "filterVars", "exts"]) {
    if (definition2.LayoutView[key2] == null) {
      definition2.LayoutView[key2] = [];
      paths3.add("/LayoutView/" + key2);
    }
  }
  const controlIndex = () => new Map(controlTreeEntries(definition2.LayoutView, "/LayoutView").map(({ control, path }) => [control.id, { control, path }]));
  let entries2 = controlIndex();
  const controlIds2 = new Set(entries2.keys());
  const entry = (id11) => {
    const found = entries2.get(id11);
    requireValue(found, "DashboardControlIdentityInvalid", "controlId");
    return found;
  };
  const selectedField = (control, path, id11) => {
    let listId;
    if (control.type === "summary" || control.type === "dashboard-chart")
      listId = object(object(control.exts, "exts").attr, "attr").ListID;
    else {
      const collection = control.type === "collection" ? control : [...entries2.values()].find((e) => e.control.type === "collection" && path.startsWith(e.path + "/children/"))?.control;
      listId = object(object(collection?.attrs.data, "data").list, "list").ListID;
    }
    const source3 = [input2.source, ...input2.additionalSources ?? []].find((s) => s?.listId === listId);
    requireValue(source3, "DashboardSourceInvalid", path);
    return field(source3, id11, "FieldID");
  };
  for (const edit of input2.edits) {
    object(edit, "edit");
    let path;
    if (edit.kind === "Title") {
      exact(edit, ["kind", "value"], [], "edit");
      definition2.Title = text(edit.value, "Title");
      path = "/Title";
    } else if (edit.kind === "PageHideHeaderAll") {
      exact(edit, ["kind", "value"], [], "edit");
      path = "/LayoutView/attrs/hideHeaderAll";
      requireValue(typeof edit.value === "boolean", "DashboardHideHeaderAllInvalid", path);
      definition2.LayoutView.attrs.hideHeaderAll = edit.value;
    } else if (edit.kind === "PageBackgroundColor") {
      exact(edit, ["kind", "value"], [], "edit");
      path = "/LayoutView/attrs/background/classic/color";
      const color2 = text(edit.value, path);
      requireValue(/^#[0-9a-f]{6}$/i.test(color2), "DashboardBackgroundColorInvalid", path);
      const background = object(definition2.LayoutView.attrs.background, "/LayoutView/attrs/background");
      requireValue(background.type === "classic", "DashboardBackgroundTypeUnsupported", "/LayoutView/attrs/background/type");
      object(background.classic, "/LayoutView/attrs/background/classic").color = color2;
    } else if (edit.kind === "ReorderControls") {
      exact(edit, ["kind", "controlIds"], ["parentId"], "edit");
      const parent = edit.parentId === void 0 ? void 0 : entry(edit.parentId);
      const destination = parent?.control ?? definition2.LayoutView;
      const children3 = destination.children;
      path = (parent?.path ?? "/LayoutView") + "/children";
      requireValue(input2.edits.length === 1 && (!parent || layoutParents.includes(parent.control.type)) && children3 && Array.isArray(edit.controlIds) && edit.controlIds.length === children3.length && new Set(edit.controlIds).size === children3.length, "DashboardReorderInvalid", path);
      const siblings = new Map(children3.map((child2) => [child2.id, child2]));
      destination.children = edit.controlIds.map((id11) => {
        const child2 = siblings.get(id11);
        requireValue(child2, "DashboardReorderInvalid", path);
        return child2;
      });
    } else if (edit.kind === "AppendControl") {
      exact(edit, ["kind", "control"], ["parentId"], "edit");
      const parent = edit.parentId === void 0 ? void 0 : entry(edit.parentId);
      requireValue(parent === void 0 || layoutParents.includes(parent.control.type), "DashboardEditTypeInvalid", "parentId");
      const destination = parent?.control ?? definition2.LayoutView;
      const childrenPath = (parent?.path ?? "/LayoutView") + "/children";
      const children3 = destination.children;
      path = children3 === void 0 ? childrenPath : childrenPath + "/" + children3.length;
      (destination.children ??= []).push(structuredClone(edit.control));
      entries2 = controlIndex();
      if (paths3.has(childrenPath))
        continue;
    } else if (edit.kind === "DeclareVariables") {
      exact(edit, ["kind"], ["tempVars", "filterVars"], "edit");
      requireValue(edit.tempVars !== void 0 || edit.filterVars !== void 0, "DashboardVariableInvalid", "edit");
      for (const key2 of ["tempVars", "filterVars"]) {
        const vars = edit[key2];
        if (vars === void 0)
          continue;
        requireValue(Array.isArray(vars) && vars.length && Array.isArray(definition2.LayoutView[key2]), "DashboardVariableInvalid", key2);
        definition2.LayoutView[key2].push(...structuredClone(vars));
        paths3.add("/LayoutView/" + key2);
      }
      continue;
    } else if (edit.kind === "UpsertAction") {
      exact(edit, ["kind", "action"], ["ownerControlId"], "edit");
      const owner = edit.ownerControlId === void 0 ? void 0 : entry(edit.ownerControlId);
      requireValue(!owner || ["collection", "kanban"].includes(owner.control.type), "DashboardActionOwnerInvalid", "ownerControlId");
      const newList = owner && owner.control.attrs.actions == null;
      const actions2 = owner ? owner.control.attrs.actions ??= [] : definition2.LayoutView.actions;
      const id11 = text(object(edit.action, "action").id, "action/id");
      requireValue(Array.isArray(actions2) && actions2.filter((a) => a?.id === id11).length <= 1, "DashboardActionAmbiguous", "action/id");
      const index3 = actions2.findIndex((a) => a?.id === id11);
      const position = index3 < 0 ? actions2.length : index3;
      const listPath = owner ? owner.path + "/attrs/actions" : "/LayoutView/actions";
      path = listPath + "/" + position;
      actions2[position] = structuredClone(edit.action);
      if (newList)
        paths3.add(listPath);
    } else if (edit.kind === "PageLoadAction") {
      exact(edit, ["kind", "actionId"], [], "edit");
      (definition2.LayoutView.formAction ??= {}).onLoad = text(edit.actionId, "actionId");
      path = "/LayoutView/formAction";
    } else if (edit.kind === "BindAction") {
      exact(edit, ["kind", "controlId", "actionId"], [], "edit");
      const target6 = entry(edit.controlId);
      const id11 = text(edit.actionId, "actionId");
      if (target6.control.type === "timer") {
        const gen = object(target6.control.attrs.gen ??= {}, "gen");
        Object.assign(gen, { afterexp: "4", control_action: id11 });
        path = target6.path + "/attrs/gen";
      } else {
        requireValue(["action_button", "container"].includes(target6.control.type), "DashboardActionOwnerInvalid", "controlId");
        Object.assign(target6.control.attrs, { "action-type": "1", control_action: id11 });
        paths3.add(target6.path + "/attrs/action-type");
        path = target6.path + "/attrs/control_action";
      }
    } else if (edit.kind === "ReplaceControl") {
      exact(edit, ["kind", "controlId", "control"], [], "edit");
      const { control, path: controlPath } = entry(edit.controlId);
      const replacement = object(edit.control, "edit/control");
      requireValue(control.type === replacement.type && replacement.id === edit.controlId && (dashboardControlTypes.includes(control.type) || layoutParents.includes(control.type)), "DashboardEditTypeInvalid", controlPath);
      object(replacement.attrs, "edit/control/attrs");
      requireValue(replacement.children === void 0 || equal3(replacement.children, control.children), "DashboardEditChildrenSeparately", controlPath);
      const patch = structuredClone(replacement);
      const merge6 = (before, incoming) => Object.fromEntries(Object.entries({ ...before, ...incoming }).map(([key2, value3]) => {
        const old = before[key2];
        return [key2, Object.hasOwn(incoming, key2) && value3 && old && typeof old === "object" && !Array.isArray(old) && typeof value3 === "object" && !Array.isArray(value3) && key2 !== "codein-connection" && key2 !== "codein-script-param" ? merge6(old, value3) : value3];
      }));
      patch.attrs = merge6(control.attrs, patch.attrs);
      if (patch.exts && control.exts && typeof patch.exts === "object" && !Array.isArray(patch.exts) && typeof control.exts === "object" && !Array.isArray(control.exts))
        patch.exts = merge6(control.exts, patch.exts);
      Object.assign(control, patch);
      path = controlPath;
    } else if (edit.kind === "RemoveControl") {
      exact(edit, ["kind", "controlId"], [], "edit");
      const { control, path: controlPath } = entry(edit.controlId);
      requireValue(control.type === "codein", "DashboardEditTypeInvalid", controlPath);
      const removedPath = removeDashboardControl(definition2.LayoutView, edit.controlId);
      requireValue(removedPath, "DashboardControlIdentityInvalid", edit.controlId);
      entries2 = controlIndex();
      path = removedPath.slice(0, removedPath.lastIndexOf("/"));
      if (paths3.has(path))
        continue;
    } else if (edit.kind === "AppendCollectionField") {
      exact(edit, ["kind", "collectionId", "controlId", "fieldId"], [], "edit");
      const { control, path: parent } = entry(edit.collectionId);
      requireValue(control.type === "collection", "DashboardEditTypeInvalid", parent);
      requireValue(!controlIds2.has(edit.controlId), "DashboardControlIdentityInvalid", "controlId");
      const selected = selectedField(control, parent, edit.fieldId), childrenPath = parent + "/children";
      const children3 = control.children;
      path = children3 === void 0 ? childrenPath : childrenPath + "/" + children3.length;
      (control.children ??= []).push(collectionFieldControl(edit.controlId, selected));
      controlIds2.add(edit.controlId);
      if (paths3.has(childrenPath))
        continue;
    } else {
      const { control, path: controlPath } = entry(edit.controlId);
      if (edit.kind === "RowNavigation") {
        exact(edit, ["kind", "controlId", "link"], ["op"], "edit");
        const key2 = navigationKey(control.type);
        requireValue(key2, "DashboardEditTypeInvalid", controlPath);
        path = controlPath + "/attrs/" + key2;
        validateNavigation(edit.link, edit.op, path);
        requireValue(edit.link !== "none" || edit.op === void 0, "DashboardNavigationInvalid", path);
        const existing = control.attrs[key2] !== void 0;
        const options = object(control.attrs[key2] ??= {}, path);
        if (existing) {
          if (edit.op !== void 0)
            paths3.add(path + "/op");
          path += "/link";
        }
        options.link = edit.link;
        if (edit.op !== void 0)
          options.op = edit.op;
      } else if (edit.kind === "CollectionFieldBinding") {
        exact(edit, ["kind", "controlId", "fieldId"], [], "edit");
        requireValue(control.type === "dynamic-field", "DashboardEditTypeInvalid", controlPath);
        control.attrs["obj-f"] = selectedField(control, controlPath, edit.fieldId).FieldName;
        path = controlPath + "/attrs/obj-f";
      } else if (edit.kind === "AnalyticsBinding") {
        exact(edit, ["kind", "controlId", "fieldId", "aggregation"], [], "edit");
        requireValue(control.type === "summary" || control.type === "dashboard-chart", "DashboardEditTypeInvalid", controlPath);
        const selected = selectedField(control, controlPath, edit.fieldId);
        const settings3 = object(object(object(control.exts, "exts").attr, "attr").settings, "settings");
        const metric = object(settings3.values[0], "values/0");
        Object.assign(metric, {
          fieldName: selected.FieldName,
          func: edit.aggregation,
          id: control.type === "summary" ? selected.FieldName : selected.FieldName + "_" + edit.aggregation
        });
        for (const [key2, value3] of Object.entries({ fieldType: selected.FieldType, type: selected.Type, label: selected.DisplayName })) {
          if (Object.hasOwn(metric, key2))
            metric[key2] = value3;
        }
        path = controlPath + "/exts/attr/settings/values/0";
      } else {
        exact(edit, ["kind", "controlId", "value"], [], "edit");
        if (edit.kind === "ControlLabel") {
          control.label = text(edit.value, "label");
          path = controlPath + "/label";
        } else if (edit.kind === "HeadingTitle") {
          requireValue(control.type === "heading", "DashboardEditTypeInvalid", controlPath);
          object(object(control.attrs.headc, "headc").title, "title").value = text(edit.value, "title");
          path = controlPath + "/attrs/headc/title/value";
        } else {
          requireValue(edit.kind === "CollectionFilter" && control.type === "collection", "DashboardEditTypeInvalid", controlPath);
          object(control.attrs.data, "data").filter = structuredClone(edit.value);
          path = controlPath + "/attrs/data/filter";
        }
      }
    }
    requireValue(!paths3.has(path), "DashboardDuplicateEdit", path);
    paths3.add(path);
  }
  const analytics2 = dashboardAnalyticsEntries(definition2.LayoutView);
  const beforeAnalytics = dashboardAnalyticsEntries(b.definition.LayoutView);
  const tracksAnalytics = analytics2.length !== beforeAnalytics.length || definition2.LayoutView.ReportIds !== void 0 || definition2.LayoutView.exts.length || analytics2.some((e) => dimensionCharts.includes(String(e.control.type)));
  if (analytics2.length && tracksAnalytics && !equal3(analytics2.map((e) => e.control), beforeAnalytics.map((e) => e.control))) {
    definition2.LayoutView.exts = analytics2.map((e) => structuredClone(json2(e.control.exts)));
    definition2.LayoutView.ReportIds = analytics2.map((e) => text(e.control.id, "id"));
    paths3.add("/LayoutView/exts");
    paths3.add("/LayoutView/ReportIds");
  }
  const checked = validateDashboardPage(definition2, input2.target, input2.source, input2.resources, b.definition, input2.additionalSources), diffPaths = diffViewPaths(json2(b.definition), json2(definition2));
  requireValue(diffPaths.length > 0 && diffPaths.every((p) => [...paths3].some((a) => p === a || p.startsWith(a + "/"))), "DashboardDiffOutsideScope", "diff");
  const at6 = (root2, path) => path.slice(1).split("/").reduce((v, key2) => v !== null && typeof v === "object" ? v[key2] : void 0, root2);
  const changed3 = [...paths3].filter((path) => !equal3(at6(b.definition, path), at6(definition2, path)));
  return deepFreeze({
    kind: "DashboardPageCandidate",
    operation: "Update",
    target: structuredClone(input2.target),
    source: structuredClone(input2.source),
    ...input2.additionalSources === void 0 ? {} : { additionalSources: structuredClone(input2.additionalSources) },
    baseline: structuredClone(b),
    edits: structuredClone(input2.edits),
    definition: definition2,
    resources: structuredClone(input2.resources),
    ...checked,
    diff: changed3.map((path) => ({ path, ...at6(b.definition, path) === void 0 ? {} : { before: json2(at6(b.definition, path)) }, after: json2(at6(definition2, path)) })),
    payloadRemoved: diffPaths.filter((path) => at6(b.definition, path) !== void 0 && at6(definition2, path) === void 0)
  });
}
var DashboardFacade = class {
  prepareCreate(input2) {
    return prepareDashboardPage(input2);
  }
  prepareUpdate(input2) {
    return prepareDashboardPageUpdate(input2);
  }
};
function validateOfflineDashboardCandidate(p) {
  assertJson(p);
  exact(p, ["kind", "operation", "target", "source", "definition", "resources", "matrix", "diff", "projectionIgnored", "payloadRemoved"], ["baseline", "edits", "createPage", "additionalSources"], "candidate");
  object(p.target, "target");
  if (p.source !== null)
    object(p.source, "source");
  object(p.definition, "definition");
  requireValue(p.kind === "DashboardPageCandidate" && ["Create", "Update"].includes(p.operation) && p.target.applicationId === p.target.listSetId, "DashboardCandidateInvalid", "candidate");
  validateDashboardResources(p.resources);
  requireValue(p.operation === "Update" ? !!p.baseline && Array.isArray(p.edits) : p.baseline === void 0 && p.edits === void 0, "DashboardCandidateInvalid", "baseline/edits");
  const expected2 = p.operation === "Create" ? prepareDashboardPage({
    target: p.target,
    source: p.source,
    title: p.definition.Title,
    ...p.createPage === void 0 ? {} : { page: p.createPage },
    ...p.additionalSources === void 0 ? {} : { additionalSources: p.additionalSources },
    controlIds: controlTreeEntries(p.definition.LayoutView).map((e) => String(e.control.id)),
    resources: p.resources
  }) : prepareDashboardPageUpdate({ target: p.target, source: p.source, ...p.additionalSources && { additionalSources: p.additionalSources }, baseline: p.baseline, edits: p.edits, resources: p.resources });
  requireValue(equal3(p, expected2), "DashboardCandidateDiffMismatch", "candidate");
}

// dist/core/domains/dashboard-page/native-save.js
var same6 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var variable = (name, valueType2) => ({ exprType: "variable", valueType: valueType2, id: "__temp_" + name, type: "expr", name });
function prepareDashboardNativeDomain(p, resources3) {
  assertJson(p);
  object(p, "construction");
  exact(p, p.kind === "DashboardSaveCreate" ? ["kind", "intent", "allocation", "components", "contract"] : ["kind", "intent", "title", "baselineRead", "confirmedCreate"], p.kind === "DashboardSaveUpdate" ? ["baselineParent", "edits"] : [], "construction");
  requireValue(p.kind === "DashboardSaveCreate" || p.kind === "DashboardSaveUpdate", "DashboardSaveConstructionInvalid", "kind");
  const i = p.intent;
  exact(i, ["create"], ["actionId", "filterPositive", "nativeActionStep", "stateExpression"], "intent");
  requireValue(i.filterPositive === void 0 || typeof i.filterPositive === "boolean", "DashboardSaveIntentInvalid", "filter");
  const base = prepareDashboardPage({ ...i.create, resources: resources3 });
  if (p.kind === "DashboardSaveUpdate" && p.edits !== void 0) {
    requireValue(i.create.page !== void 0 && i.actionId === void 0 && i.filterPositive === void 0 && i.nativeActionStep === void 0 && i.stateExpression === void 0, "DashboardSaveEditRequiresExplicitPage", "intent");
    requireValue(base.source === null || base.source.proof === "McpListMetadata", "DashboardSaveRealSourceRequired", "source");
    requireValue(Array.isArray(p.edits) && p.edits.length > 0 && p.edits.every((edit) => object(edit, "edit").kind !== "Title"), "DashboardSavePageEditsRequired", "edits");
    const changed3 = prepareDashboardPageUpdate({
      target: base.target,
      source: base.source,
      resources: resources3,
      ...base.additionalSources && { additionalSources: base.additionalSources },
      baseline: { definition: base.definition, proof: "OfflineFixture", sourceSchemaHash: base.source?.schemaHash ?? sha256(contentDigest(canonicalJson(null))) },
      edits: p.edits
    });
    return deepFreeze({
      base,
      page: changed3.definition.LayoutView,
      changedPaths: [...p.title === base.definition.Title ? [] : ["/Title"], "/LayoutInResources/0/Resource"]
    });
  }
  if (base.source === null || i.create.page !== void 0) {
    requireValue(!i.filterPositive && i.nativeActionStep === void 0 && i.stateExpression === void 0, "DashboardSaveIntentInvalid", "source/actions");
    const page3 = structuredClone(base.definition.LayoutView);
    const analytics2 = dashboardAnalyticsEntries(page3);
    if (analytics2.some(({ control }) => !["summary", "dashboard-chart"].includes(String(control.type)))) {
      requireValue(base.source?.proof === "McpListMetadata", "DashboardSaveRealSourceRequired", "source");
      page3.exts = analytics2.map(({ control }) => {
        assertJson(control.exts);
        return control.exts;
      });
      page3.ReportIds = analytics2.map(({ control }) => control.id);
    }
    return deepFreeze({ base, page: page3, changedPaths: p.kind === "DashboardSaveCreate" ? ["/"] : ["/Title"] });
  }
  requireValue(base.source.proof === "McpListMetadata", "DashboardSaveRealSourceRequired", "source");
  requireValue(typeof i.actionId === "string", "DashboardSaveIntentInvalid", "actionId");
  const page2 = structuredClone(base.definition.LayoutView);
  page2.attrs = { container: { cw: "2", padding: [null, { top: "--sp--s0", right: "--sp--s0", bottom: "--sp--s0", left: "--sp--s0" }] } };
  const nodes2 = controlTreeEntries(page2).map((e) => ({ ...e, control: e.control })), section = nodes2.find((e) => e.control.nv_label === "1_columns_section")?.control ?? page2.children[0];
  const title = nodes2.find((e) => e.control.nv_label === "section_title_text").control;
  const head = object(object(title.attrs.headc, "headc").title, "title");
  head.value = "Click for local state";
  head.variable = [{ type: "str", value: "Local state: " }, variable("t24State", "text")];
  if (i.stateExpression !== void 0) {
    requireValue(i.stateExpression === "SingleVariable", "DashboardSaveIntentInvalid", "stateExpression");
    head.variable = [variable("t24State", "text")];
  }
  page2.tempVars = [{ id: "t24State" }, { id: "t24Sum" }];
  page2.actions = [structuredClone(createDashboardSetVariableAction(i.actionId, "t24State", "clicked"))];
  section.attrs["action-type"] = "1";
  section.attrs.control_action = i.actionId;
  const coll = nodes2.find((e) => e.control.type === "collection").control;
  if (i.filterPositive)
    object(coll.attrs.data, "data").filter = [{ key: String(coll.id), pre: "and", left: base.source.fields.find((f) => f.Type === "input_number")?.FieldName ?? "", op: "3", right: "0", showCus: true }];
  if (i.filterPositive)
    prepareDashboardPageUpdate({ target: base.target, source: base.source, resources: resources3, baseline: { definition: base.definition, sourceSchemaHash: base.source.schemaHash, proof: "OfflineFixture" }, edits: [{ kind: "CollectionFilter", controlId: coll.id, value: object(coll.attrs.data, "data").filter }] });
  const reports = nodes2.filter((e) => e.control.type === "summary" || e.control.type === "dashboard-chart");
  page2.exts = reports.map(({ control: c }) => {
    const ex = structuredClone(object(c.exts, "exts")), a = object(ex.attr, "attr"), settings3 = object(a.settings, "settings");
    const f = base.source.fields.find((f2) => f2.Type === "input_number");
    a.list = { AppID: base.source.appId, ListSetID: base.source.listSetId, ListID: base.source.listId, Type: 1 };
    a.source = "1";
    settings3.values = [{ fieldName: f.FieldName, fieldType: f.FieldType, type: f.Type, label: f.DisplayName, func: "SUM", id: f.FieldName + (c.type === "summary" ? "" : "_SUM"), attr: { displayLabel: true, readonly: true } }];
    if (c.type === "summary") {
      c.attrs.prefix = { value: f.DisplayName + " SUM: " };
      c.attrs.save_var = variable("t24Sum", "number");
    } else
      a.scaleRange = { start: 0, end: 300 };
    assertJson(ex);
    c.exts = ex;
    return ex;
  });
  page2.ReportIds = reports.map((e) => e.control.id);
  validateControlIds(page2);
  validateControlIds({ children: [{ id: i.actionId, type: "action" }] });
  requireValue(!nodes2.some((e) => e.control.id === i.actionId), "DashboardSaveActionIdCollision", "id");
  validateDashboardActions(page2);
  object(page2.actions[0].steps[0].attrs.setvar_var, "setvar_var").id = "__temp_t24State";
  if (i.nativeActionStep !== void 0) {
    requireValue(i.nativeActionStep === true, "DashboardSaveIntentInvalid", "nativeActionStep");
    const step = page2.actions[0].steps[0];
    step.name = "Set local state";
    step.condition = [{ type: "bool", value: true }];
    step.continue = true;
    step.attrs.setvar_multi = false;
  }
  const changedPaths = p.kind === "DashboardSaveCreate" ? ["/"] : ["/Title", ...i.filterPositive || i.nativeActionStep || i.stateExpression ? ["/LayoutInResources/0/Resource"] : []];
  return deepFreeze({ base, page: page2, changedPaths });
}
function checkedDashboardNativeSaveInput(input2) {
  assertJson(input2);
  exact(input2, ["objectKind", "operation", "target", "parentApp", "definition", "preparation", "publication", "resourceRelease", "nativeFactsHash", "allowedScopes", "resources", "changedPaths", "references"], [], "input");
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  const t = input2.target, d = input2.definition;
  exact(t, ["kind", "workspaceId", "appId", "applicationId", "listSetId", "pageId"], [], "target");
  const domain = prepareDashboardNativeDomain(d.construction, input2.resources);
  const { kind: kind3, workspaceId, appId, ...target6 } = t;
  requireValue(input2.objectKind === "Dashboard" && kind3 === "Dashboard" && d.kind === "NativeDashboardSaveCandidate" && same6(target6, d.target) && same6(target6, domain.base.target) && input2.operation === (d.construction.kind === "DashboardSaveCreate" ? "Create" : "Update") && d.operation === input2.operation && input2.parentApp.applicationId === t.applicationId && input2.parentApp.workspaceId === workspaceId && input2.parentApp.appId === appId && (domain.base.source === null || domain.base.source.appId === appId) && input2.publication.parameters.appId === appId && same6(input2.preparation, domain) && same6(d.domain, domain) && same6(input2.changedPaths, domain.changedPaths) && same6(input2.references, []) && d.saveContractHash === dashboardSaveContractHash && d.nativeSubmit === (d.construction.kind === "DashboardSaveCreate" || d.construction.edits === void 0), "DashboardSaveInputMismatch", "input");
  return deepFreeze(structuredClone(input2));
}

// dist/core/domains/dashboard-page/execution.js
var same7 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function checkDashboardExecutionTarget(target6, operation, nativeSave = false) {
  exact(target6, ["kind", "workspaceId", "appId", "applicationId", "listSetId", "pageId"], [], "target");
  text(target6.workspaceId, "workspaceId");
  for (const id11 of [target6.applicationId, target6.listSetId, target6.pageId])
    int64(id11);
  requireValue(target6.kind === "Dashboard" && (operation === "Update" || nativeSave && operation === "Create") && Number.isInteger(target6.appId) && target6.appId >= 1 && target6.appId <= 999, "DashboardExecutionTargetMismatch", "target");
}
function checkedDashboardExecutionInput(value3) {
  assertJson(value3);
  object(value3, "input");
  object(value3.definition, "definition");
  if (value3.definition.kind === "NativeDashboardSaveCandidate")
    return checkedDashboardNativeSaveInput(value3);
  const input2 = value3;
  assertJson(input2);
  exact(input2, [
    "objectKind",
    "operation",
    "target",
    "parentApp",
    "definition",
    "preparation",
    "publication",
    "resourceRelease",
    "nativeFactsHash",
    "allowedScopes",
    "resources",
    "changedPaths",
    "references"
  ], [], "input");
  checkDashboardExecutionTarget(input2.target, input2.operation);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  object(input2.publication, "publication");
  object(input2.publication.parameters, "parameters");
  object(input2.definition, "definition");
  object(input2.preparation, "preparation");
  validateOfflineDashboardCandidate(input2.preparation);
  const { kind: _kind, workspaceId: _workspace, appId: _appId, ...target6 } = input2.target;
  requireValue(input2.objectKind === "Dashboard" && input2.operation === "Update" && input2.preparation.operation === "Update" && input2.definition.kind === "NativeDashboardUpdateCandidate" && same7(input2.preparation.target, target6) && same7(input2.definition.target, target6) && same7(input2.resources, input2.preparation.resources) && input2.parentApp.category === "Info" && input2.parentApp.applicationId === target6.applicationId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.parentApp.appId === input2.target.appId && input2.publication.parameters.appId === input2.target.appId && (input2.preparation.source === null || input2.preparation.source.appId === input2.target.appId), "DashboardExecutionBindingMismatch", "input");
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && same7(input2.changedPaths, input2.preparation.diff.map((d) => d.path)) && Array.isArray(input2.allowedScopes) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "DashboardExecutionScopeMismatch", "references/paths/scopes");
  return deepFreeze(structuredClone(input2));
}

// dist/core/domains/data-report/parent.js
var DATA_REPORT_PARENT_SOURCE_SCHEMA_HASH = "b7d78f260a4fccbe23c3e192ee4a33038337ba49f45ff25104cdc23768520c79";
function dataReportOutputLayout(fields2) {
  return { layout: fields2.map((field3, index3) => ({
    DisplayName: field3.DisplayName,
    FieldName: field3.FieldName,
    FieldID: field3.FieldID,
    Show: true,
    Order: index3 + 1,
    Type: field3.Type,
    Mobile: 0,
    Rules: field3.Rules
  })), sort: [], query: [], filter: [] };
}
function validateOutputColumns(definition2, readNumberDefaults, readDefaultsByField) {
  const defaults2 = definition2.views.filter((v) => v.IsDefault);
  requireValue(defaults2.length === 1 && defaults2[0].Type === 0, "DataReportParentDisplayInvalid", "views");
  const columns = object(defaults2[0].LayoutView, "LayoutView").layout;
  requireValue(Array.isArray(columns) && columns.length === definition2.fields.length, "DataReportParentDisplayInvalid", "layout");
  definition2.fields.forEach((f, i) => {
    const c = object(columns[i], "column");
    const defaults3 = readDefaultsByField?.[f.FieldID] ?? readNumberDefaults;
    requireValue(c.FieldID === f.FieldID && c.FieldName === f.FieldName && c.Type === f.Type && c.DisplayName === f.DisplayName && c.Show === true && c.Order === i + 1 && (canonicalJson(c.Rules) === canonicalJson(f.Rules) || defaults3 !== void 0 && f.FieldType === "Decimal" && canonicalJson(c.Rules) === "{}" && canonicalJson(f.Rules) === canonicalJson(defaults3)), "DataReportParentDisplayInvalid", "layout/" + i);
  });
}
function prepareDataReportParentDomain(preparation, resources3) {
  assertJson(preparation);
  object(preparation, "construction");
  if (preparation.kind === "DataReportParentRename") {
    exact(preparation, ["kind", "target", "source", "baseline", "name"], [], "construction");
    exact(preparation.baseline, ["definition", "carrier", "sourceSchemaHash"], [], "baseline");
    const p2 = prepareDataReportUpdate({
      target: preparation.target,
      source: preparation.source,
      baseline: { definition: preparation.baseline.definition, sourceSchemaHash: preparation.baseline.sourceSchemaHash, proof: "OfflineFixture" },
      edits: [{ kind: "Name", value: preparation.name }],
      resources: resources3
    });
    validateOfflineDataReportCandidate(p2);
    validateOutputColumns(p2.definition);
    return p2;
  }
  requireValue(preparation.kind === "DataReportParentCreate", "DataReportParentConstructionInvalid", "kind");
  exact(preparation, ["kind", "input", "display"], [], "construction");
  exact(preparation.display, ["title", "url"], [], "display");
  exact(preparation.input, ["target", "source", "name", "description", "nodeIds", "flowIds", "selections", "fieldIds", "viewId"], [], "input");
  text(preparation.display.title, "display/title");
  requireValue(/^[a-z][a-z0-9-]{0,63}$/.test(text(preparation.display.url, "display/url")), "DataReportDisplayUrlInvalid", "display/url");
  const base = prepareDataReport({ ...preparation.input, resources: resources3 });
  validateOfflineDataReportCandidate(base);
  const p = structuredClone(base), view3 = p.definition.views[0];
  view3.Title = preparation.display.title;
  view3.Ext1 = { Url: preparation.display.url };
  view3.LayoutView = dataReportOutputLayout(p.definition.fields);
  view3.Read = {};
  validateDataReport(p.definition, p.target, p.source, resources3, p.definition);
  validateOutputColumns(p.definition);
  p.diff = [{ path: "/DataReport", after: p.definition }];
  return deepFreeze(p);
}
function validateDataReportParentDomain(preparation, domain) {
  assertJson(domain);
  const rebuilt = prepareDataReportParentDomain(preparation, domain.resources);
  requireValue(canonicalJson(rebuilt) === canonicalJson(domain), "DataReportParentDomainMismatch", "domain");
}

// dist/core/domains/data-report/draft.js
function validateDataReportDraftResources(resources3) {
  validateDataReportResources(resources3);
  return [...resources3];
}
function prepareDataReportDraftDomain(construction, resources3) {
  const original = validateDataReportDraftResources(resources3);
  const input2 = construction.input;
  const base = input2.kind === "DataReportParentCreate" ? prepareDataReportParentDomain(input2, original) : prepareDataReportUpdate({
    target: input2.target,
    source: input2.source,
    baseline: {
      definition: input2.baseline.definition,
      sourceSchemaHash: input2.baseline.sourceSchemaHash,
      proof: "OfflineFixture"
    },
    edits: [{ kind: "Name", value: input2.name }],
    resources: original
  });
  const p = structuredClone(base);
  const readDefaults = input2.kind === "DataReportParentRename" ? Object.fromEntries(p.matrix.map((row) => {
    const field3 = p.source.fields.find((field4) => field4.FieldID === row.sourceFieldId);
    return [row.targetFieldId, JSON.parse(field3.Rules)];
  })) : void 0;
  validateOutputColumns(p.definition, void 0, readDefaults);
  requireValue(construction.kind === "DataReportDraftCreate" && construction.input.kind === "DataReportParentCreate" || construction.kind === "DataReportDraftRename" && construction.input.kind === "DataReportParentRename", "DataReportDraftConstructionInvalid", "construction");
  if (construction.kind === "DataReportDraftCreate") {
    for (const v of p.definition.views) {
      v.IsItemPerm = false;
      v.Read = [];
    }
    p.diff = [{ path: "/DataReport", after: p.definition }];
  }
  requireValue(p.definition.listInfo.IsItemPerm === true && p.definition.views.every((v) => v.IsItemPerm === false && canonicalJson(v.Read) === "[]"), "DataReportDraftPermissionMismatch", "permissions");
  validateDataReport(p.definition, p.target, p.source, original, p.definition);
  return deepFreeze(p);
}

// dist/core/domains/data-report/execution.js
var same8 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function checkDataReportExecutionTarget(target6, operation) {
  exact(target6, ["kind", "workspaceId", "appId", "applicationId", "listSetId", "reportId"], [], "target");
  text(target6.workspaceId, "workspaceId");
  for (const id11 of [target6.applicationId, target6.listSetId, target6.reportId])
    int64(id11);
  requireValue(target6.kind === "DataReport" && operation === "Update" && Number.isInteger(target6.appId) && target6.appId >= 1 && target6.appId <= 999, "DataReportExecutionTargetMismatch", "target");
}
function checkDataReportParentExecutionTarget(target6, operation) {
  requireValue(["Create", "Update"].includes(operation), "DataReportExecutionTargetMismatch", "operation");
  checkDataReportExecutionTarget(target6, "Update");
}
function checkedDataReportExecutionInput(input2) {
  assertJson(input2);
  exact(input2, [
    "objectKind",
    "operation",
    "target",
    "parentApp",
    "definition",
    "preparation",
    "publication",
    "resourceRelease",
    "nativeFactsHash",
    "allowedScopes",
    "resources",
    "changedPaths",
    "references"
  ], [], "input");
  object(input2.definition, "definition");
  if (["DataReportParentCandidate", "NativeDataReportDraftCandidate"].includes(input2.definition.kind))
    checkDataReportParentExecutionTarget(input2.target, input2.operation);
  else
    checkDataReportExecutionTarget(input2.target, input2.operation);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  object(input2.publication, "publication");
  object(input2.publication.parameters, "parameters");
  object(input2.preparation, "preparation");
  const parent = ["DataReportParentCandidate", "NativeDataReportDraftCandidate"].includes(input2.definition.kind);
  if (input2.definition.kind === "NativeDataReportDraftCandidate") {
    requireValue(same8(prepareDataReportDraftDomain(input2.definition.construction, input2.resources), input2.preparation) && same8(input2.definition.domain, input2.preparation), "DataReportDraftDomainMismatch", "preparation");
  } else if (input2.definition.kind === "DataReportParentCandidate") {
    requireValue(input2.definition.nativeSubmit === false && input2.definition.formalIdentity === null && input2.definition.saveSemantics === "Unconfirmed" && same8(input2.definition.domain, input2.preparation), "DataReportParentCandidateMismatch", "definition");
    validateDataReportParentDomain(input2.definition.construction, input2.preparation);
  } else
    validateOfflineDataReportCandidate(input2.preparation);
  const { kind: _kind, workspaceId: _workspace, appId: _appId, ...target6 } = input2.target;
  requireValue(input2.objectKind === "DataReport" && input2.operation === input2.preparation.operation && input2.operation === input2.definition.operation && (parent || input2.operation === "Update" && input2.definition.kind === "NativeDataReportUpdateCandidate") && same8(input2.preparation.target, target6) && same8(input2.definition.target, target6) && same8(input2.resources, input2.preparation.resources) && input2.parentApp.category === "Info" && input2.parentApp.applicationId === target6.applicationId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.parentApp.appId === input2.target.appId && input2.publication.parameters.appId === input2.target.appId && input2.preparation.source.appId === input2.target.appId, "DataReportExecutionBindingMismatch", "input");
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && same8(input2.changedPaths, input2.preparation.diff.map((d) => d.path)) && Array.isArray(input2.allowedScopes) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "DataReportExecutionScopeMismatch", "references/paths/scopes");
  return deepFreeze(structuredClone(input2));
}

// dist/core/native-object-schema.js
function nativeObjectSchema(schema4) {
  assertJson(schema4, "schema");
  const copy = structuredClone(schema4);
  function visit3(node3) {
    if (node3 === null || typeof node3 !== "object" || Array.isArray(node3))
      return;
    delete node3.displayRuleType;
    for (const keyword of ["additionalProperties", "unevaluatedProperties"])
      if (Object.hasOwn(node3, keyword))
        node3[keyword] = true;
    for (const keyword of ["properties", "patternProperties", "$defs", "definitions", "dependentSchemas", "dependencies"]) {
      const map = node3[keyword];
      if (map !== null && typeof map === "object" && !Array.isArray(map))
        Object.values(map).forEach(visit3);
    }
    for (const keyword of ["items", "additionalItems", "contains", "not", "if", "then", "else", "propertyNames", "contentSchema"]) {
      const child2 = node3[keyword];
      if (Array.isArray(child2))
        child2.forEach(visit3);
      else
        visit3(child2);
    }
    for (const keyword of ["allOf", "anyOf", "oneOf", "prefixItems"])
      if (Array.isArray(node3[keyword]))
        node3[keyword].forEach(visit3);
  }
  visit3(copy);
  return copy;
}

// dist/core/domains/workflow/variable-schema.js
var WORKFLOW_VARIABLE_SCHEMA = "schemas/workflow/variables/schema.json";
var record2 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var same9 = (left, right) => canonicalJson(left ?? null) === canonicalJson(right ?? null);
var nodeText = (value3) => value3 == null ? null : typeof value3 === "string" ? value3 : typeof value3 === "object" ? JSON.stringify(value3) : String(value3);
function schema(resources3) {
  const document = requireFixedResource(resources3, WORKFLOW_VARIABLE_SCHEMA, "Schema");
  return nativeObjectSchema(JSON.parse(document.content));
}
function normalizeWorkflowLookupValues(variables6) {
  assertJson(variables6);
  const copy = structuredClone(variables6);
  if (!record2(copy) || !Array.isArray(copy.listref))
    return copy;
  for (const list8 of copy.listref) {
    if (!record2(list8) || !Array.isArray(list8.fields))
      continue;
    for (const field3 of list8.fields) {
      if (!record2(field3) || field3.type !== "lookup" || typeof field3.value !== "string")
        continue;
      try {
        const value3 = JSON.parse(field3.value);
        assertJson(value3);
        field3.value = value3;
      } catch (error2) {
        if (!(error2 instanceof SyntaxError))
          throw error2;
      }
    }
  }
  return copy;
}
function evaluateWorkflowVariableSchema(variables6, resources3) {
  return compileJsonSchema(schema(resources3)).evaluate(normalizeWorkflowLookupValues(variables6));
}
function evaluateNativeWorkflowVariableSchema(variables6, resources3) {
  return compileNativeJsonSchema(schema(resources3)).evaluateHierarchy(normalizeWorkflowLookupValues(variables6));
}
var messages = (result3) => [...new Set(getNativeSchemaLeafIssues(result3))];
function validateWorkflowVariableDraftSchema(input2) {
  exact(input2, ["variables", "baseline", "resources"], [], "workflowVariableDraft");
  const current = object(normalizeWorkflowLookupValues(input2.variables), "variables");
  const previous = object(normalizeWorkflowLookupValues(input2.baseline), "baseline");
  const definitions = object(object(schema(input2.resources), "schema").$defs, "$defs");
  const listContract = structuredClone(definitions.listReference);
  listContract.properties.fields = { type: "array" };
  const contracts = /* @__PURE__ */ new Map();
  function evaluate(value3, definition2) {
    let contract3 = contracts.get(definition2);
    if (!contract3) {
      contract3 = compileNativeJsonSchema({ $defs: definitions, allOf: [definition2 === "listReference" ? listContract : definitions[definition2]] });
      contracts.set(definition2, contract3);
    }
    return contract3.evaluateHierarchy(value3);
  }
  const errors = [], warnings = [];
  const find5 = (entries2, entry) => entries2.find((value3) => record2(value3) && same9(value3.id, entry.id));
  function check(entry, original, definition2, path, group4, listrefId = null) {
    const strict = evaluate(entry, definition2);
    if (!same9(entry, original)) {
      const preserveValue = record2(original) && ["basicVariable", "listReferenceField"].includes(definition2) && same9(entry.type, original.type) && Object.hasOwn(entry, "value") === Object.hasOwn(original, "value") && same9(entry.value, original.value);
      errors.push(...messages(preserveValue ? evaluate(entry, "variableCore") : strict).map((issue4) => path + issue4));
    }
    if (strict.valid)
      return;
    const metadata5 = ["metadata", "mutiple-metadata"].includes(String(entry.type)) && !evaluate(entry.value ?? null, "metadataReference").valid;
    warnings.push({
      code: "workflow_variable_existing_invalid",
      path: metadata5 ? path + "/value" : path,
      message: metadata5 ? "Metadata category is not configured correctly: value must contain source ('0' or 'app') and a numeric categoryId. Fix before publishing." : "Existing variable configuration does not match the schema. Fix before publishing. " + messages(strict).slice(0, 4).join("; "),
      variableGroup: group4,
      id: nodeText(entry.id) ?? "",
      name: nodeText(entry.name),
      listrefId
    });
  }
  for (const group4 of ["basic", "listref", "filter", "tempVars"]) {
    const entries2 = current[group4], originals = previous[group4];
    if (!Array.isArray(entries2) || !Array.isArray(originals)) {
      errors.push("/" + group4 + ": Variable group must be an array.");
      continue;
    }
    entries2.forEach((entry, index3) => {
      const path = "/" + group4 + "/" + index3;
      if (!record2(entry)) {
        errors.push(path + ": Entry must be an object.");
        return;
      }
      const original = find5(originals, entry);
      check(entry, original, group4 === "basic" ? "basicVariable" : group4 === "listref" ? "listReference" : "idReference", path, group4);
      if (group4 !== "listref" || !Array.isArray(entry.fields))
        return;
      const originalFields = record2(original) && Array.isArray(original.fields) ? original.fields : [];
      entry.fields.forEach((field3, fieldIndex) => {
        if (!record2(field3)) {
          errors.push(path + "/fields/" + fieldIndex + ": Field must be an object.");
          return;
        }
        check(field3, find5(originalFields, field3), "listReferenceField", path + "/fields/" + fieldIndex, group4, nodeText(entry.id));
      });
    });
  }
  return { errors, warnings };
}

// dist/core/domains/workflow/variables.js
var WORKFLOW_SCALAR_TYPES = ["text", "number", "boolean", "date", "user", "img", "file", "location", "groupselect", "costcenter", "signature"];
function workflowIdentifier(value3, path) {
  const id11 = text(value3, path);
  requireValue(id11.length <= 100 && /\S/.test(id11), "InvalidWorkflowIdentifier", path);
  return id11;
}
function unique2(values3, path) {
  const ids = /* @__PURE__ */ new Set();
  for (const value3 of values3) {
    const id11 = workflowIdentifier(value3.id, path);
    requireValue(!ids.has(id11), "DuplicateWorkflowVariable", path);
    ids.add(id11);
  }
}
function validateWorkflowVariableRegistryIdentities(value3) {
  unique2(value3.basic, "basic");
  unique2(value3.listref, "listref");
  unique2(value3.filter, "filter");
  unique2(value3.tempVars, "tempVars");
  for (const list8 of value3.listref)
    unique2(list8.fields, "listref/" + list8.id + "/fields");
}
function validateWorkflowVariables(value3, _preserveExtensions = false, resources3) {
  requireValue(resources3, "MissingWorkflowVariableSchema", "resources");
  assertJson(value3);
  const result3 = evaluateNativeWorkflowVariableSchema(value3, resources3);
  requireValue(result3.valid, "workflow_variable_invalid", [...new Set(getNativeSchemaLeafIssues(result3))].slice(0, 20).join("; "));
  validateWorkflowVariableRegistryIdentities(value3);
  const lists = new Set(value3.listref.map((list8) => list8.id));
  for (const variable5 of value3.basic)
    if (["dict", "list"].includes(variable5.type))
      requireValue(lists.has(String(variable5.value)), "DanglingListReference", variable5.id);
  for (const list8 of value3.listref) {
    requireValue(value3.basic.some((variable5) => ["dict", "list"].includes(variable5.type) && variable5.value === list8.id), "UnreferencedListDefinition", list8.id);
  }
}

// dist/core/domains/workflow/expressions.js
var operators2 = {
  string: ["s.=", "s.!=", "startWith", "endWith", "contains", "notContains"],
  number: ["n.=", "n.!=", "n.>", "n.>=", "n.<", "n.<="],
  boolean: ["b.=", "b.!=", "b.isTrue", "b.isFalse"],
  datetime: ["dt.=", "dt.!=", "dt.>", "dt.>=", "dt.<", "dt.<="],
  general: ["isNull", "isNotNull"]
};
function validDate2(value3) {
  const match2 = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:Z|([+-])(\d{2}):(\d{2}))$/.exec(value3);
  if (!match2)
    return false;
  const year = Number(match2[1]), month = Number(match2[2]), day = Number(match2[3]);
  const leap2 = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap2 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return year > 0 && month >= 1 && month <= 12 && day >= 1 && day <= days[month - 1] && Number(match2[4]) < 24 && Number(match2[5]) < 60 && Number(match2[6]) < 60 && (match2[7] === void 0 || Number(match2[8]) <= 14 && Number(match2[9]) < 60 && (Number(match2[8]) < 14 || Number(match2[9]) === 0));
}
function validateWorkflowCondition(condition, variables6) {
  exact(condition, ["key", "pre", "group", "op", "left", "right"], [], "condition");
  workflowIdentifier(condition.key, "condition/key");
  requireValue(["and", "or"].includes(condition.pre) && operators2[condition.group]?.includes(condition.op), "InvalidWorkflowOperator", "condition");
  exact(condition.left, ["type", "value"], [], "condition/left");
  requireValue(condition.left.type === 1, "UnmigratedWorkflowFormula", "condition/left");
  const ref = exact(condition.left.value, ["exprType", "valueType", "id", "type"], [], "condition/left/value");
  const matches7 = variables6.basic.filter((v) => v.id === ref.id);
  requireValue(matches7.length === 1 && ref.exprType === "variable" && ref.type === "expr" && ref.valueType === matches7[0].type, "InvalidWorkflowExpressionReference", "condition/left");
  const type3 = matches7[0].type;
  if (condition.group === "general") {
    requireValue(condition.right === null, "InvalidUnaryOperand", "condition/right");
    return;
  }
  requireValue(type3 === { string: "text", number: "number", boolean: "boolean", datetime: "date" }[condition.group], "WorkflowConditionTypeMismatch", "condition/group");
  const right = exact(condition.right, ["type", "value"], [], "condition/right");
  requireValue(right.type === 0, "UnmigratedWorkflowFormula", "condition/right");
  requireValue(condition.group === "number" ? typeof right.value === "number" && Number.isFinite(right.value) : condition.group === "boolean" ? typeof right.value === "boolean" : typeof right.value === "string" && right.value.length > 0, "WorkflowConditionTypeMismatch", "condition/right");
  if (condition.group === "datetime")
    requireValue(typeof right.value === "string" && validDate2(right.value), "InvalidWorkflowDate", "condition/right");
}

// dist/core/domains/workflow/task-outcome-expression.js
function attributes2(html) {
  const tag = /^<input\s+([^<>]+?)\s*\/?>$/i.exec(html.trim());
  if (!tag)
    return;
  const attrs = /* @__PURE__ */ new Map();
  const token2 = /([\w-]+)="((?<=data=")\$\{"[^<>]*?\}|[^"]*)"(?:\s+|$)/y;
  while (token2.lastIndex < tag[1].length) {
    const match2 = token2.exec(tag[1]);
    if (!match2 || attrs.has(match2[1]))
      return;
    attrs.set(match2[1], match2[2].replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&"));
  }
  return attrs;
}
function taskOutcomeSourceId(html) {
  const data2 = html && attributes2(html)?.get("data");
  if (!data2?.startsWith("$"))
    return null;
  try {
    const ref = JSON.parse(data2.slice(1));
    const id11 = ref?.param?.defid;
    return ref?.type === "task" && ref.prop === "Outcome" && typeof id11 === "string" && id11.trim() ? id11 : null;
  } catch {
    return null;
  }
}
function taskOutcomeConstant(html) {
  const value3 = html && attributes2(html)?.get("data");
  return value3 === "Approved" || value3 === "Rejected" || value3 === "Completed" ? value3 : null;
}
function matchesTaskOutcome(left, right, taskId, expected2) {
  const constant = attributes2(right);
  return constant?.get("data") === expected2 && constant.get("value") === "Task outcome:" + expected2 && taskOutcomeSourceId(left) === taskId;
}

// dist/core/domains/workflow/topology.js
var stencil = (node3) => node3?.stencil?.id ?? "";
var str = (value3) => typeof value3 === "string" ? value3 : void 0;
var array = (value3) => Array.isArray(value3) ? value3 : [];
function workflowGraphElements(nodes2) {
  return nodes2.flatMap((node3) => [node3, ...workflowGraphElements(array(node3.children))]);
}
function reachable(roots2, flows) {
  const targets = /* @__PURE__ */ new Map();
  for (const flow of flows)
    if (flow.source?.id && flow.target?.id)
      targets.set(flow.source.id, [...targets.get(flow.source.id) ?? [], flow.target.id]);
  const found = /* @__PURE__ */ new Set(), pending = [...roots2];
  for (let i = 0; i < pending.length; i++) {
    const id11 = pending[i];
    if (found.has(id11))
      continue;
    found.add(id11);
    pending.push(...targets.get(id11) ?? []);
  }
  return found;
}
function taskOutcome(conditions) {
  for (const value3 of conditions) {
    const row = value3, left = str(row.left), right = str(row.right);
    if (row.op !== "s.=" || row.group !== "string" || !left || !right || !left.includes("&quot;type&quot;:&quot;task&quot;") || !left.includes("&quot;prop&quot;:&quot;Outcome&quot;"))
      continue;
    const decoded3 = right.replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
    for (const outcome of ["Approved", "Rejected", "Completed"])
      if (decoded3.includes(`data="${outcome}"`))
        return outcome;
  }
  return void 0;
}
function evaluateWorkflowTopology(elements2, aliasesById = {}, requiredNodeTypes = []) {
  assertJson(elements2);
  const errors = [], descendants = workflowGraphElements(elements2), ids = descendants.map((n3) => n3.id ?? "");
  const alias2 = (id11) => aliasesById[id11] ?? id11;
  if (ids.some((id11) => !id11.trim()))
    errors.push("Every graph element must have a non-empty id.");
  if (new Set(ids).size !== ids.length)
    errors.push("Graph element ids must be unique.");
  for (const element18 of descendants) {
    if (!element18.resourceid?.trim())
      errors.push(`Graph element '${element18.id}' must have a non-empty resourceid.`);
    else if (element18.id !== element18.resourceid)
      errors.push(`Graph element '${element18.id}' must use the same id and resourceid.`);
  }
  if (errors.length)
    return { valid: false, errors };
  const nodes2 = elements2.filter((n3) => stencil(n3) !== "SequenceFlow"), flows = elements2.filter((n3) => stencil(n3) === "SequenceFlow");
  const nodesById = new Map(nodes2.map((n3) => [n3.id, n3])), flowsById = new Map(flows.map((n3) => [n3.id, n3]));
  if (!nodes2.length)
    errors.push("The graph must contain at least one workflow node.");
  for (const start of nodes2.filter((n3) => stencil(n3) === "StartNoneEvent"))
    if (flows.some((f) => f.target?.id === start.id))
      errors.push(`StartNoneEvent '${alias2(start.id)}' must not have incoming SequenceFlows. Recall and resubmission are platform-native behavior and must not be modeled as a connection back to StartNoneEvent.`);
  for (const flow of flows) {
    const source3 = flow.source?.id, target6 = flow.target?.id;
    if (!source3 || !nodesById.has(source3))
      errors.push(`SequenceFlow '${flow.id}' has an invalid source.`);
    else if (!nodesById.get(source3).outgoing?.some((r) => r.id === flow.id))
      errors.push(`SequenceFlow '${flow.id}' is missing from its source outgoing references.`);
    if (!target6 || !nodesById.has(target6))
      errors.push(`SequenceFlow '${flow.id}' has an invalid target.`);
    else if (!nodesById.get(target6).incoming?.some((r) => r.id === flow.id))
      errors.push(`SequenceFlow '${flow.id}' is missing from its target incoming references.`);
    const conditions = array(flow.properties.conditioninfo), keys = conditions.filter((c) => c && typeof c === "object").map((c) => str(c.key));
    if (keys.some((k) => !k?.trim()) || new Set(keys).size !== keys.length)
      errors.push(`SequenceFlow '${flow.id}' condition keys must be nonempty and unique.`);
    conditions.forEach((condition, i) => {
      for (const operand2 of ["left", "right"])
        if (typeof condition[operand2] === "string" && !condition[operand2].trim())
          errors.push(`SequenceFlow '${flow.id}' conditioninfo[${i}].${operand2} must be populated through workflow_nodes_delegate_expression.`);
    });
  }
  const pairs = /* @__PURE__ */ new Map();
  for (const flow of flows)
    if (flow.source?.id && flow.target?.id) {
      const key2 = JSON.stringify([flow.source.id, flow.target.id]);
      pairs.set(key2, [...pairs.get(key2) ?? [], flow]);
    }
  for (const pair of pairs.values())
    if (pair.length > 1)
      errors.push(`SequenceFlows '${pair.map((n3) => alias2(n3.id)).sort().join("', '")}' connect the same source and target. Two workflow nodes may have at most one directed SequenceFlow between them.`);
  for (const node3 of nodes2) {
    for (const reference of node3.incoming ?? [])
      if (!flowsById.has(reference.id) || flowsById.get(reference.id).target?.id !== node3.id)
        errors.push(`Node '${node3.id}' has an invalid incoming reference '${reference.id}'.`);
    for (const reference of node3.outgoing ?? []) {
      const root2 = flowsById.get(reference.id), child2 = array(node3.children).find((n3) => stencil(n3) === "SequenceFlow" && n3.id === reference.id && n3.source?.id === node3.id && n3.source?.port === "start");
      if (!(root2?.source?.id === node3.id || stencil(node3) === "LoopBody" && child2))
        errors.push(`Node '${node3.id}' has an invalid outgoing reference '${reference.id}'.`);
    }
  }
  const positions = /* @__PURE__ */ new Map();
  for (const node3 of nodes2) {
    if (!node3.position || node3.position.x === void 0 || node3.position.y === void 0) {
      errors.push(`Node '${alias2(node3.id)}' has no position.`);
      continue;
    }
    const key2 = JSON.stringify([node3.position.x, node3.position.y]);
    positions.set(key2, [...positions.get(key2) ?? [], node3]);
  }
  for (const group4 of [...positions.values()].filter((g) => g.length > 1).sort((a, b) => a[0].position.x - b[0].position.x || a[0].position.y - b[0].position.y))
    errors.push(`Workflow nodes '${group4.map((n3) => alias2(n3.id)).sort().join("', '")}' share position (${group4[0].position.x}, ${group4[0].position.y}).`);
  for (const task2 of nodes2.filter((n3) => ["CandidateTask", "MultiAssignmentTask"].includes(stencil(n3)))) {
    const type3 = task2.properties.tasktype ?? task2.properties["tasktype "];
    if (!["approve", "complete"].includes(String(type3)))
      continue;
    const outgoing = flows.filter((f) => f.source?.id === task2.id);
    for (const flow of outgoing) {
      const conditions = array(flow.properties.conditioninfo), outcome = taskOutcome(conditions);
      if (type3 === "approve" && outgoing.length === 1 && outcome === void 0 && !conditions.length)
        continue;
      const compatible2 = type3 === "approve" ? ["Approved", "Rejected"].includes(outcome ?? "") : outcome === "Completed";
      const matching = conditions.some((c) => c.op === "s.=" && c.group === "string" && typeof c.left === "string" && typeof c.right === "string" && matchesTaskOutcome(c.left, c.right, task2.id, outcome ?? ""));
      if (!compatible2 || !matching)
        errors.push(`Outgoing SequenceFlow '${alias2(flow.id)}' from ${stencil(task2)} '${alias2(task2.id)}' with tasktype '${type3}' must contain an s.=/string condition comparing that task's Outcome with the explicit business taskOutcome ${type3 === "approve" ? "Approved or Rejected." : "Completed."}`);
    }
  }
  for (const flow of flows) {
    const source3 = nodesById.get(flow.source?.id ?? ""), target6 = nodesById.get(flow.target?.id ?? "");
    if (source3 && target6 && ["CandidateTask", "MultiAssignmentTask"].includes(stencil(source3)) && stencil(target6) === "EndRejectEvent" && (source3.properties.tasktype ?? source3.properties["tasktype "]) === "approve" && taskOutcome(array(flow.properties.conditioninfo)) !== "Rejected")
      errors.push(`SequenceFlow '${alias2(flow.id)}' targets EndRejectEvent directly from task '${alias2(source3.id)}', so an approval task route must use taskOutcome Rejected.`);
  }
  for (const task2 of nodes2.filter((n3) => ["CandidateTask", "MultiAssignmentTask"].includes(stencil(n3)))) {
    const groups = /* @__PURE__ */ new Map();
    for (const flow of flows.filter((f) => f.source?.id === task2.id)) {
      const conditions = array(flow.properties.conditioninfo), outcome = taskOutcome(conditions);
      if (conditions.length === 1 && outcome)
        groups.set(outcome, [...groups.get(outcome) ?? [], flow]);
    }
    for (const [outcome, group4] of groups)
      if (group4.length > 1)
        errors.push(`Task '${alias2(task2.id)}' has multiple SequenceFlows '${group4.map((n3) => alias2(n3.id)).sort().join("', '")}' gated only by the same taskOutcome ${outcome}. Add distinct business conditions or keep only one route. If one route represents rejection, create the source with tasktype 'approve' and use taskOutcome Rejected.`);
  }
  const ordinary = reachable(nodes2.filter((n3) => stencil(n3) === "StartNoneEvent").map((n3) => n3.id), flows);
  for (const signal of nodes2.filter((n3) => stencil(n3) === "SignalEvent")) {
    const branch = reachable([signal.id], flows), shared = [...branch].filter((id11) => ordinary.has(id11)).map(alias2).sort();
    if (shared.length)
      errors.push(`SignalEvent branch '${alias2(signal.id)}' shares node(s) '${shared.join("', '")}' with an ordinary StartNoneEvent branch. SignalEvent branches must be independent and may not merge into ordinary branches.`);
    const ends2 = [...branch].filter((id11) => id11 !== signal.id && ["EndNoneEvent", "EndRejectEvent"].includes(stencil(nodesById.get(id11)))).map(alias2).sort();
    if (ends2.length)
      errors.push(`SignalEvent branch '${alias2(signal.id)}' reaches end event(s) '${ends2.join("', '")}'. SignalEvent branches must terminate naturally at their final business node without EndNoneEvent or EndRejectEvent.`);
  }
  const ends = /* @__PURE__ */ new Map();
  for (const node3 of nodes2.filter((n3) => stencil(n3) === "EndNoneEvent")) {
    const behavior2 = Object.fromEntries(Object.entries(node3.properties).filter(([name]) => name !== "documentation").sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
    const key2 = JSON.stringify(behavior2);
    ends.set(key2, [...ends.get(key2) ?? [], node3]);
  }
  for (const group4 of ends.values())
    if (group4.length > 1)
      errors.push(`Equivalent normal end nodes '${group4.map((n3) => alias2(n3.id)).sort().join("', '")}' are redundant. Route their incoming SequenceFlows to one shared EndNoneEvent and remove the other end nodes.`);
  const loops = nodes2.filter((n3) => stencil(n3) === "Loop"), bodies = nodes2.filter((n3) => stencil(n3) === "LoopBody"), paired = /* @__PURE__ */ new Map();
  const connectors = (business, connections) => {
    const selected = business.filter((n3) => stencil(n3) === "Connector").sort((a, b) => alias2(a.id) < alias2(b.id) ? -1 : alias2(a.id) > alias2(b.id) ? 1 : 0);
    for (const node3 of selected)
      if (connections.filter((f) => f.target?.id === node3.id).length < 2)
        errors.push(`Connector '${alias2(node3.id)}' must merge at least two incoming SequenceFlows.`);
    for (const node3 of selected)
      if (!connections.some((f) => f.source?.id === node3.id))
        errors.push(`Connector '${alias2(node3.id)}' must have at least one outgoing SequenceFlow; it cannot be a terminal or no-op placeholder.`);
  };
  for (const loop of loops) {
    const ref = str(loop.bodyRef);
    if (!ref?.trim() || !bodies.some((n3) => n3.id === ref)) {
      errors.push(`Loop '${alias2(loop.id)}' bodyRef must reference a top-level LoopBody node.`);
      continue;
    }
    if (paired.has(ref))
      errors.push(`LoopBody '${alias2(ref)}' is referenced by both Loop '${paired.get(ref)}' and Loop '${alias2(loop.id)}'. Each LoopBody may be paired with exactly one Loop.`);
    else
      paired.set(ref, alias2(loop.id));
  }
  for (const body2 of bodies) {
    if (!paired.has(body2.id))
      errors.push(`LoopBody '${alias2(body2.id)}' must be referenced by exactly one Loop.bodyRef.`);
    const children3 = array(body2.children), business = children3.filter((n3) => stencil(n3) !== "SequenceFlow"), connections = children3.filter((n3) => stencil(n3) === "SequenceFlow");
    if (!business.length)
      errors.push(`LoopBody '${alias2(body2.id)}' must contain at least one child business node.`);
    for (const child2 of workflowGraphElements(children3)) {
      if (["EndNoneEvent", "EndRejectEvent"].includes(stencil(child2)))
        errors.push(`LoopBody '${alias2(body2.id)}' children must not contain End Events.`);
      if (stencil(child2) === "StartNoneEvent")
        errors.push(`LoopBody '${alias2(body2.id)}' children must not contain StartNoneEvent; the LoopBody is the entry node.`);
      if (["Loop", "LoopBody"].includes(stencil(child2)))
        errors.push(`LoopBody '${alias2(body2.id)}' children must not contain nested ${stencil(child2)} nodes.`);
    }
    if (business.length && !connections.some((f) => f.source?.id === body2.id && business.some((n3) => n3.id === f.target?.id)))
      errors.push(`LoopBody '${alias2(body2.id)}' must start its child workflow with a SequenceFlow from the LoopBody to a child business node.`);
    const childIds = new Set(business.map((child2) => child2.id));
    for (const flow of connections) {
      if (!(flow.source?.id === body2.id || childIds.has(flow.source?.id ?? "")) || !childIds.has(flow.target?.id ?? ""))
        errors.push(`LoopBody '${alias2(body2.id)}' SequenceFlow '${alias2(flow.id)}' must stay inside its loop body.`);
    }
    const reachableChildren = reachable([body2.id], connections);
    for (const child2 of business)
      if (!reachableChildren.has(child2.id))
        errors.push(`LoopBody '${alias2(body2.id)}' child '${alias2(child2.id)}' must be reachable from the loop body entry.`);
    connectors(business, connections);
    for (const flow of connections.filter((f) => f.source?.id === body2.id && f.source?.port !== "start"))
      errors.push(`LoopBody '${alias2(body2.id)}' outgoing SequenceFlow '${alias2(flow.id)}' source.port must be 'start'.`);
  }
  for (const node3 of nodes2.filter((n3) => stencil(n3) === "LoopBreak"))
    errors.push(`LoopBreak '${alias2(node3.id)}' is valid only inside LoopBody.children.`);
  for (const loop of loops) {
    const body2 = bodies.find((n3) => n3.resourceid === loop.bodyRef);
    if (body2 && !flows.some((f) => f.source?.id === loop.id && f.target?.id === body2.id))
      errors.push(`Loop '${alias2(loop.id)}' must connect to its paired LoopBody '${alias2(body2.id)}' with a top-level SequenceFlow.`);
  }
  const signals = reachable(nodes2.filter((n3) => stencil(n3) === "SignalEvent").map((n3) => n3.id), flows);
  if (nodes2.some((n3) => stencil(n3) === "StartNoneEvent")) {
    for (const node3 of nodes2.filter((n3) => stencil(n3) !== "SignalEvent"))
      if (!ordinary.has(node3.id) && !signals.has(node3.id))
        errors.push(`Ordinary workflow node '${alias2(node3.id)}' (${stencil(node3)}) is not reachable from any StartNoneEvent.`);
  }
  for (const gateway of nodes2.filter((n3) => stencil(n3) === "InclusiveGateway")) {
    if (!flows.some((f) => f.target?.id === gateway.id))
      errors.push(`InclusiveGateway '${alias2(gateway.id)}' must have at least one incoming SequenceFlow.`);
    if (!flows.some((f) => f.source?.id === gateway.id))
      errors.push(`InclusiveGateway '${alias2(gateway.id)}' must have at least one outgoing SequenceFlow.`);
  }
  connectors(nodes2, flows);
  for (const type3 of new Set(requiredNodeTypes))
    if (!nodes2.some((n3) => stencil(n3) === type3))
      errors.push(`The user explicitly required a ${type3} node, but the final graph does not contain one.`);
  return { valid: errors.length === 0, errors };
}
export { workflowIdentifier, validateWorkflowCondition, workflowGraphElements, nativeObjectSchema, evaluateWorkflowTopology, normalizeNewFormDefinition, validateFormControlStructure, validateWorkflowVariables, checkedDashboardExecutionInput, checkedDataReportExecutionInput, filterKey, mutateFilter, resolveFilterMetadata, validateFilterDomain, WORKFLOW_VARIABLE_SCHEMA, validateWorkflowVariableDraftSchema, dataReportOutputLayout, validateWorkflowVariableRegistryIdentities, evaluateNativeWorkflowVariableSchema, taskOutcomeSourceId, taskOutcomeConstant, matchesTaskOutcome, filterOperator, effectiveFilterType, allowedFilterOperators, validateCompleteDashboardForm, dashboardNeedsInitialization, initializeCompleteDashboardForm, DASHBOARD_RESOURCE_PATHS, DASHBOARD_RESOURCE_REQUIREMENTS, DASHBOARD_BAR_CHART_SCHEMA, DASHBOARD_PIE_CHART_SCHEMA, DASHBOARD_DATA_LIST_SCHEMA, dashboardOptionalControls, dashboardResourceRequirements, validateDashboardResources, dashboardAnalyticsEntries, hasDashboardBarChart, hasDashboardPieChart, hasDashboardDataList, createDashboardSetVariableAction, validateDashboardActions, validateDashboardPage, prepareDashboardPage, prepareDashboardPageUpdate, DashboardFacade, validateOfflineDashboardCandidate, prepareDashboardNativeDomain, checkedDashboardNativeSaveInput, checkDashboardExecutionTarget, DATA_REPORT_PARENT_SOURCE_SCHEMA_HASH, validateOutputColumns, prepareDataReportParentDomain, validateDataReportParentDomain, validateDataReportDraftResources, prepareDataReportDraftDomain, checkDataReportExecutionTarget, checkDataReportParentExecutionTarget, normalizeWorkflowLookupValues, evaluateWorkflowVariableSchema, WORKFLOW_SCALAR_TYPES };
