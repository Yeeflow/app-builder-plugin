import "./chunk-5XPLCNUS-part9.js";
import { requireFixedResource, object, ListFieldFormulaError, requireValue, deepFreeze, exact, assertJson, DOCUMENT_SAMPLE_PATH, requireFixedResources, DOCUMENT_BUILTIN_NAMES, text, int64, canonicalJson, isFieldWriteAcknowledgement, sha256, contentDigest, isBuilderWhitespace, APP_SCHEMA_PATHS, ProtocolError, trimBuilderWhitespace, nativeLayoutTypes } from "./chunk-5XPLCNUS-part0.js";
import { WorkflowFormulaValidator, DATA_LIST_FIELD_METADATA, configureDataListFields } from "./chunk-5XPLCNUS-part9.js";
import { candidate, validateConfirmedFields, notificationDateFields, evaluateListNotificationMetadata, validateScheduledSettings, validateDateSettings, decodeNotificationConditions, compileNotificationConditions, notificationSamplePath, normalizeListNotificationCreationRules, prepareListViewColumns, layoutResources, checkViewPrepareInput, buildViewFilter, validateViewFilter, finishViewFilter, defaultViewColumns, configureLayout, LAYOUT_CONTRACTS, layoutSettingError, validateAllLayouts } from "./chunk-5XPLCNUS-part8.js";
import { normalizeNewFormDefinition, validateFormControlStructure, WORKFLOW_VARIABLE_SCHEMA, validateWorkflowVariableDraftSchema, mutateFilter, resolveFilterMetadata, validateFilterDomain, workflowIdentifier, validateWorkflowVariables } from "./chunk-5XPLCNUS-part5.js";
import { controlTreeNodes, diffViewPaths, compileViewFilterSchema } from "./chunk-5XPLCNUS-part4.js";
import { requireFormMutation, hasNativeFormText, trimNativeFormText, formRoot, findFormControl, FormMutationError } from "./chunk-5XPLCNUS-part6.js";
import { resolveDataListFormField, dataListWorkflowFieldControl, dataListFieldControl } from "./chunk-5XPLCNUS-part7.js";
import { compileJsonSchema, normalizeFormReportFilterKeys, reportStorageType, formReportBackingRules, createCompleteFormReportFields } from "./chunk-5XPLCNUS-part3.js";


// dist/core/domains/list/fields.js
function hasCalculatedFieldFormula(intent3) {
  const rules3 = intent3.rules;
  if (!rules3 || typeof rules3 !== "object" || Array.isArray(rules3))
    return false;
  const result3 = rules3.calculated_result;
  const type3 = result3 && typeof result3 === "object" && !Array.isArray(result3) ? result3.type : result3;
  return Array.isArray(rules3.calculated) && rules3.calculated.length > 0 && ["input", "text", "textarea", "number", "currency", "datetime", "boolean"].some((value3) => value3 === type3);
}
function validateCalculatedFieldFormulas(formulas, all, resources3) {
  if (!formulas.length)
    return;
  const schema4 = (path) => requireFixedResource(resources3, path, "Schema");
  const functionSchemas = resources3.filter((resource8) => /^schemas\/workflow\/function\/[^/]+\/schema\.json$/.test(resource8.relativePath));
  const validator3 = new WorkflowFormulaValidator({
    resultSchema: schema4("agents/workflow-agent/formula-agent/schemas/result.schema.json"),
    catalog: schema4("schemas/workflow/formula/schema.json"),
    functionIndex: schema4("schemas/workflow/function/index.json"),
    functionSchemas
  });
  const loadedFunctions = functionSchemas.map((resource8) => resource8.relativePath.split("/")[3]);
  for (const { fieldId, internalName, expression } of formulas) {
    const fields2 = all.filter((value3) => object(value3, "field").FieldID !== fieldId);
    const issues = validator3.validate(expression, [{ kind: "datalist", data: { fields: fields2 } }], { loadedFunctions, intent: "" });
    const issue4 = issues[0];
    if (issue4)
      throw new ListFieldFormulaError("ListFieldFormulaInvalid", internalName, issue4.code, issue4.path);
  }
}
function selectFieldAdditions(definitions, intents) {
  const additions = [], skipped = [];
  for (const intent3 of intents) {
    const matches7 = definitions.filter((value3) => {
      const f = object(value3, "field");
      return f.FieldID === intent3.fieldId || String(f.DisplayName).toLowerCase() === intent3.displayName.toLowerCase() || String(f.InternalName).toLowerCase() === intent3.internalName.toLowerCase();
    });
    requireValue(matches7.length <= 1, "AmbiguousExistingField", "field");
    if (!matches7.length) {
      additions.push(structuredClone(intent3));
      continue;
    }
    const field3 = object(matches7[0], "existing");
    skipped.push({ intent: structuredClone(intent3), existing: structuredClone(matches7[0]), reason: field3.Type === intent3.type && field3.FieldType === DATA_LIST_FIELD_METADATA[intent3.type]?.[0] ? "AlreadyExists" : "ExistingTypeOrIdentityMismatch" });
  }
  return deepFreeze({ additions, skipped });
}
function prepareFields(input2, lookupSources = []) {
  exact(input2, ["target", "baseline", "additions", "approved", "resources"], ["currentTime", "timeZone"], "fields");
  assertJson(input2);
  requireValue(input2.target.listType === 1 || input2.target.listType === 16, "UnsupportedListType", "target");
  exact(input2.baseline, ["definitions", "contentHash"], [], "baseline");
  requireValue(Array.isArray(input2.baseline.definitions) && input2.additions.length > 0, "EmptyFieldsBatch", "additions");
  const required12 = [...new Set(input2.additions.map((a) => a.type))].flatMap((type3) => [
    [`samples/datalist/field/${type3}/default.json`, "Sample"],
    [`schemas/datalist/field/${type3}/schema.json`, "Schema"]
  ]);
  if (input2.target.listType === 16)
    required12.push([DOCUMENT_SAMPLE_PATH, "Sample"]);
  requireFixedResources(input2.resources, required12);
  const existing = structuredClone(input2.baseline.definitions), all = [...existing], added = [];
  if (input2.target.listType === 16) {
    requireValue(input2.resources.some((r) => r.relativePath === DOCUMENT_SAMPLE_PATH) && DOCUMENT_BUILTIN_NAMES.every((n3) => existing.some((f) => object(f, "field").InternalName === n3)), "DocumentNativeFieldContextRequired", "baseline/resources");
  }
  const seen = new Map(["FieldID", "FieldName", "InternalName", "DisplayName"].map((k) => [k, /* @__PURE__ */ new Set()]));
  for (const f of existing) {
    const value3 = object(f, "baseline.field");
    for (const [key2, set2] of seen) {
      const v = text(value3[key2], key2).toLowerCase();
      requireValue(!set2.has(v), "DuplicateExistingField", key2);
      set2.add(v);
    }
  }
  for (const intent3 of input2.additions) {
    exact(intent3, ["fieldId", "displayName", "internalName", "type"], ["defaultValue", "isUnique", "rules", "generatedIds"], "addition");
    int64(intent3.fieldId);
    requireValue(input2.target.listType !== 16 || !DOCUMENT_BUILTIN_NAMES.some((n3) => n3.toLowerCase() === intent3.internalName.toLowerCase()), "DocumentBuiltinFieldProtected", "InternalName");
    const { fieldId, generatedIds, ...change } = intent3;
    const approval = input2.approved.filter((value3) => {
      const approvedChange = { ...value3 };
      delete approvedChange.fieldId;
      delete approvedChange.generatedIds;
      return canonicalJson(approvedChange) === canonicalJson(change);
    });
    requireValue(approval.length === 1, "FieldOutsideApprovedScope", "addition");
    const calculated = change.type === "calculated-column";
    if (calculated && !hasCalculatedFieldFormula(change))
      throw new ListFieldFormulaError("ListFieldFormulaDefinitionRequired", change.internalName, "FORMULA_OR_RESULT_TYPE_MISSING");
    const result3 = configureDataListFields({
      fields: all,
      changes: [change],
      resources: input2.resources,
      allocations: [{ fieldId, ...generatedIds ? { uuids: generatedIds } : {} }],
      createOnly: true,
      allowCalculatedFormula: calculated,
      dateContext: { currentTime: input2.currentTime, timeZone: input2.timeZone },
      lookupSources
    });
    const field3 = { ...result3.configured[0], ListID: input2.target.listId };
    for (const [key2, set2] of seen) {
      const v = text(field3[key2], key2).toLowerCase();
      requireValue(!set2.has(v), "DuplicateFieldIdentity", key2);
      set2.add(v);
    }
    added.push(field3);
    all.push(field3);
  }
  requireValue(canonicalJson(existing) === canonicalJson(input2.baseline.definitions), "ExistingFieldsChanged", "baseline");
  validateCalculatedFieldFormulas(added.filter((field3) => field3.Type === "calculated-column").map((field3) => ({
    fieldId: field3.FieldID,
    internalName: field3.InternalName,
    expression: object(field3.Rules, "Rules").calculated
  })), all, input2.resources);
  const built = candidate({ objectKind: "Fields", operation: "Create", target: input2.target, definition: { Upserts: added }, changedPaths: ["/Upserts"], references: [], resources: input2.resources });
  return deepFreeze({
    kind: "PreparedFields",
    candidate: built,
    baseline: structuredClone(input2.baseline),
    existing,
    added,
    diff: added.map((f, i) => ({ path: `/Upserts/${i}`, fieldId: f.FieldID, fieldName: f.FieldName }))
  });
}

// dist/core/domains/list/form-validation.js
var record23 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var string5 = (value3) => typeof value3 === "string" ? value3 : void 0;
var nonblank5 = (value3) => !!value3?.trim();
function validateDataListFormDefinition(value3, fields2, resources3, publicForm3 = false, isNew = false) {
  assertJson(value3);
  const definition2 = normalizeNewFormDefinition(value3, isNew);
  if (!Array.isArray(definition2.children))
    return { valid: false, errors: ["Form must contain children."], definition: definition2 };
  requireFixedResource(resources3, publicForm3 ? "schemas/datalist/publicform/form/schema.json" : "schemas/datalist/form/schema.json", "Schema");
  const fieldsByName2 = new Map(fields2.map((field3) => [field3.FieldName, field3.FieldID])), fieldIds = new Set(fields2.map((field3) => field3.FieldID));
  function readSublist(value4) {
    if (typeof value4 === "string") {
      try {
        value4 = JSON.parse(value4);
      } catch (error2) {
        if (!(error2 instanceof SyntaxError))
          throw error2;
        return /* @__PURE__ */ new Set();
      }
    }
    return new Set(record23(value4) && Array.isArray(value4["list-variables"]) ? value4["list-variables"].filter(record23).map((entry) => string5(entry.field) ?? string5(entry.id)).filter(nonblank5) : []);
  }
  const sublists = /* @__PURE__ */ new Map();
  for (const field3 of fields2)
    if (field3.Type === "list" && !sublists.has(field3.FieldName))
      sublists.set(field3.FieldName, readSublist(field3.Rules));
  function variableIds(property7) {
    return new Set(Array.isArray(definition2[property7]) ? definition2[property7].filter(record23).map((variable5) => string5(variable5.id)).filter(nonblank5) : []);
  }
  const temporary = variableIds("tempVars"), filters = variableIds("filterVars");
  const errors = validateFormControlStructure(definition2.children, "$['children']");
  function bindings(controls3, path, current) {
    controls3.forEach((control, index3) => {
      if (!record23(control))
        return;
      const location = `${path}[${index3}]`, binding3 = string5(control.binding), fieldId = string5(control.fieldID);
      if (binding3 !== void 0 && !fieldsByName2.has(binding3) && !current?.has(binding3) && !(binding3.startsWith("__temp_") ? temporary.has(binding3.slice(7)) : binding3.startsWith("__filter_") && filters.has(binding3.slice(9))))
        errors.push(`${location} binding '${binding3}' is not a trusted Data List FieldName.`);
      if (fieldId !== void 0 && !fieldIds.has(fieldId))
        errors.push(`${location} fieldID '${fieldId}' is not a trusted Data List FieldID.`);
      if (isNew && !publicForm3 && binding3 !== void 0 && !current?.has(binding3) && fieldsByName2.has(binding3) && fieldId !== fieldsByName2.get(binding3))
        errors.push(`${location} fieldID must match the Data List field bound to '${binding3}'.`);
      if (Array.isArray(control.children))
        bindings(control.children, `${location}['children']`, control.type === "list" ? binding3 !== void 0 ? sublists.get(binding3) : void 0 : current);
    });
  }
  bindings(definition2.children, "$['children']");
  function validateVariables2(property7) {
    const values3 = definition2[property7];
    if (values3 == null)
      return;
    if (!Array.isArray(values3)) {
      errors.push(`$['${property7}'] must be an array or null.`);
      return;
    }
    const seen = /* @__PURE__ */ new Set();
    for (const value4 of values3) {
      const id11 = record23(value4) ? string5(value4.id) : void 0;
      if (!nonblank5(id11) || seen.has(id11))
        errors.push(`$['${property7}'] contains a missing or duplicate id.`);
      else
        seen.add(id11);
    }
  }
  validateVariables2("tempVars");
  if (publicForm3) {
    if (Array.isArray(definition2.filterVars) && !definition2.filterVars.length)
      delete definition2.filterVars;
    else if (definition2.filterVars != null)
      errors.push("Public Forms do not support filterVars.");
  } else
    validateVariables2("filterVars");
  const supplied = definition2.actions;
  if (supplied != null && !Array.isArray(supplied))
    errors.push("$['actions'] must be an array or null.");
  else {
    let collect2 = function(controls3) {
      for (const control of controls3) {
        if (!record23(control))
          continue;
        const nested2 = record23(control.attrs) ? control.attrs.actions : void 0;
        if (Array.isArray(nested2)) {
          for (const action2 of nested2)
            if (record23(action2) && nonblank5(string5(action2.id)))
              ids.add(String(action2.id));
        }
        if (Array.isArray(control.children))
          collect2(control.children);
      }
    }, references2 = function(controls3, path) {
      controls3.forEach((control, index3) => {
        if (!record23(control))
          return;
        const location = `${path}[${index3}]`, action2 = record23(control.attrs) ? string5(control.attrs.control_action) : void 0;
        if (nonblank5(action2) && !ids.has(action2))
          errors.push(`${location}.attrs.control_action must reference an Action in actions.`);
        if (Array.isArray(control.children))
          references2(control.children, `${location}['children']`);
      });
    };
    const actions2 = Array.isArray(supplied) ? supplied : void 0;
    if (actions2) {
      for (const action2 of actions2)
        if (!record23(action2) || action2.id == null || record23(action2.id) || Array.isArray(action2.id))
          errors.push("Each Action must be an object with an id.");
    }
    const ids = new Set(actions2?.filter(record23).map((action2) => string5(action2.id)).filter(nonblank5) ?? []);
    collect2(definition2.children);
    references2(definition2.children, "$['children']");
    if (record23(definition2.formAction)) {
      const formAction = definition2.formAction;
      if (publicForm3 && formAction.onReject != null)
        errors.push("Public Forms do not support formAction.onReject.");
      for (const trigger of ["onLoad", "onSubmit", "onReject"]) {
        const id11 = string5(formAction[trigger]);
        if (nonblank5(id11) && !actions2?.some((action2) => record23(action2) && action2.id === id11))
          errors.push(`formAction.${trigger} must reference an Action in actions.`);
      }
    }
  }
  return { valid: !errors.length, errors, definition: definition2 };
}
function requireVerifiedWorkflowFormActions(candidate2, baseline) {
  function readTargets(layout2) {
    const targets = /* @__PURE__ */ new Map();
    function collect2(actions2, scope) {
      if (!Array.isArray(actions2))
        return;
      for (const action2 of actions2) {
        if (!record23(action2) || !Array.isArray(action2.steps))
          continue;
        for (const step of action2.steps) {
          if (!record23(step) || step.type !== "wf")
            continue;
          const attrs = record23(step.attrs) ? step.attrs : {};
          const fields2 = record23(attrs.wf_fields) ? attrs.wf_fields : {};
          const rules3 = Array.isArray(fields2.Rules) ? fields2.Rules.map((rule2) => {
            if (!record23(rule2))
              return canonicalJson(rule2);
            const binding3 = { ...rule2 };
            delete binding3.idx;
            return canonicalJson(binding3);
          }).sort() : [];
          const identity2 = canonicalJson([scope, action2.id ?? null]);
          const signature = canonicalJson([
            attrs.WorkflowType ?? null,
            attrs.wf_key ?? null,
            attrs.procKey ?? null,
            fields2.defKey ?? null,
            rules3
          ]);
          const entries2 = targets.get(identity2) ?? [];
          entries2.push(signature);
          targets.set(identity2, entries2);
        }
      }
    }
    if (record23(layout2)) {
      collect2(layout2.actions, "form");
      for (const control of controlTreeNodes(layout2)) {
        if (record23(control.attrs))
          collect2(control.attrs.actions, canonicalJson(["control", control.id ?? null]));
      }
    }
    return targets;
  }
  const previous = readTargets(baseline);
  for (const [action2, signatures] of readTargets(candidate2)) {
    const existing = previous.get(action2) ?? [];
    for (const signature of signatures) {
      const index3 = existing.indexOf(signature);
      requireValue(index3 >= 0, "PublishedWorkflowActionDependencyUnavailable", "LayoutView");
      existing.splice(index3, 1);
    }
  }
}

// dist/core/domains/form/identities.js
var record24 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
function formIdAllocator(ids) {
  let index3 = 0;
  return () => {
    requireValue(index3 < ids.length, "FormIdAllocationRequired", `ids[${index3}]`);
    return text(ids[index3++], "allocatedFormId");
  };
}
function regenerateFormSampleIds(value3, nextId) {
  if (Array.isArray(value3))
    value3.forEach((child2) => regenerateFormSampleIds(child2, nextId));
  else if (record24(value3)) {
    if (Object.hasOwn(value3, "id") && !Object.hasOwn(value3, "exprType"))
      value3.id = nextId();
    Object.values(value3).forEach((child2) => regenerateFormSampleIds(child2, nextId));
  }
}
function regenerateInsertedControlIds(value3, nextId) {
  if (Array.isArray(value3))
    value3.forEach((child2) => regenerateInsertedControlIds(child2, nextId));
  else if (record24(value3)) {
    value3.id = nextId();
    if (Array.isArray(value3.children))
      regenerateInsertedControlIds(value3.children, nextId);
  }
}

// dist/core/domains/list/form-state.js
var LIST_FORM_SECTION_SAMPLE = "samples/dashboard/layout/section-template-1-column-w-grid.json";
var PUBLIC_FORM_SECTION_SAMPLE = "samples/dashboard/layout/section-template-1-column.json";
var record25 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var optionalString2 = (value3) => typeof value3 === "string" ? value3 : null;
function summarize(value3) {
  if (Array.isArray(value3))
    return value3.map(summarize);
  if (!record25(value3) || !Object.hasOwn(value3, "type"))
    return {};
  return {
    id: optionalString2(value3.id),
    type: optionalString2(value3.type),
    label: value3.label ?? null,
    nv_label: optionalString2(value3.nv_label),
    binding: optionalString2(value3.binding),
    fieldID: optionalString2(value3.fieldID),
    isSystem: typeof value3.isSystem === "boolean" ? value3.isSystem : null,
    children: Array.isArray(value3.children) ? value3.children.map(summarize) : []
  };
}
function initializeDataListForm(title, description, publicForm3, resources3, ids) {
  requireFormMutation(hasNativeFormText(title), "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'title')");
  const path = publicForm3 ? "samples/datalist/publicform/form/default.json" : "samples/datalist/form/default.json";
  const definition2 = structuredClone(object(JSON.parse(requireFixedResource(resources3, path, "Sample").content), path));
  regenerateFormSampleIds(definition2, typeof ids === "function" ? ids : formIdAllocator(ids));
  definition2.title = trimNativeFormText(title);
  if (publicForm3) {
    let visit3 = function(value3) {
      if (Array.isArray(value3)) {
        value3.forEach(visit3);
        return;
      }
      if (!record25(value3))
        return;
      const heading = typeof value3.nv_label === "string" ? headings.get(value3.nv_label) : void 0;
      if (heading !== void 0 && record25(value3.attrs ?? null) && record25(value3.attrs.headc ?? null)) {
        const head = value3.attrs.headc;
        if (record25(head.title ?? null))
          head.title.value = heading;
        else
          head.value = heading;
        headings.delete(String(value3.nv_label));
      }
      Object.values(value3).forEach(visit3);
    };
    const headings = /* @__PURE__ */ new Map([["public_form_title_text", definition2.title], ["public_form_description", description == null ? "" : trimNativeFormText(description)]]);
    visit3(definition2.children ?? null);
  }
  return { definition: definition2, content: { initialized: true, title: definition2.title, controls: summarize(definition2.children ?? null) } };
}
function listFormPlacementHint(parentMissing, ownerId) {
  if (parentMissing)
    return "Read form_get_controls and copy the exact parentControlId from the intended container. Do not retry the missing ID or fall back to the root.";
  if (typeof ownerId === "string" && ownerId.length > 0 && ownerId.length <= 128)
    return `Verify the anchor's direct parent with form_get_controls. If intended, retry with parentControlId '${ownerId}'.`;
  return "Read form_get_controls and use an exact direct-child anchor of the intended parent. Omit parentControlId for a root sibling.";
}
function insertDataListFormControls(value3, controls3, ids, insertion = {}) {
  requireValue(controls3.length > 0, "EmptyFormControls", "At least one control is required.");
  requireFormMutation(insertion.beforeControlId == null || insertion.afterControlId == null, "Provide at most one insertion anchor.");
  const definition2 = structuredClone(object(value3, "form")), root2 = formRoot(definition2), children3 = root2.children;
  let target6 = children3;
  if (hasNativeFormText(insertion.parentControlId)) {
    const parent = findFormControl(children3, trimNativeFormText(insertion.parentControlId), root2)?.control;
    if (!parent)
      throw new FormMutationError(`Data List Form parent control '${insertion.parentControlId}' was not found.`, "tool_operation_invalid", { retryable: true, hint: listFormPlacementHint(true) });
    if (!Array.isArray(parent.children))
      parent.children = [];
    target6 = parent.children;
  }
  let index3 = target6.length;
  const anchor2 = insertion.beforeControlId ?? insertion.afterControlId;
  if (hasNativeFormText(anchor2)) {
    index3 = target6.findIndex((child2) => record25(child2) && child2.id === trimNativeFormText(anchor2));
    if (index3 < 0) {
      const owner = findFormControl(children3, trimNativeFormText(anchor2), root2)?.parent;
      throw new FormMutationError(`Data List Form insertion anchor '${anchor2}' was not found under the target parent.`, "tool_operation_invalid", { retryable: true, hint: listFormPlacementHint(false, owner !== root2 ? owner?.id : void 0) });
    }
    if (insertion.beforeControlId == null)
      index3++;
  }
  const nextId = formIdAllocator(ids), added = [];
  for (const value4 of controls3) {
    let collect2 = function(node3) {
      if (hasNativeFormText(node3.id) && Array.isArray((record25(node3.attrs ?? null) ? node3.attrs : {})["list-fields"]))
        owners.push({ control: node3, id: node3.id });
      if (Array.isArray(node3.children)) {
        for (const child2 of node3.children)
          if (record25(child2))
            collect2(child2);
      }
    };
    const control = structuredClone(object(value4, "control"));
    const owners = [];
    collect2(control);
    regenerateInsertedControlIds(control, nextId);
    for (const owner of owners) {
      const attrs = owner.control.attrs;
      for (const field3 of attrs["list-fields"]) {
        if (!record25(field3) || !record25(field3.control ?? null))
          continue;
        const editor = field3.control.attrs;
        if (record25(editor ?? null) && editor.list_control_id === owner.id)
          editor.list_control_id = owner.control.id;
      }
    }
    added.push(String(control.id));
    target6.splice(index3++, 0, control);
  }
  return { definition: definition2, content: { added, parentControlId: insertion.parentControlId ?? null } };
}
function insertDataListFormFields(value3, fields2, references2, allocations, insertedIds, insertion = {}, workflowForm = false, readonlyOverride, properties3 = []) {
  requireFormMutation(references2.length > 0, "At least one Data List field is required. (Parameter 'fields')");
  requireValue(allocations.length === references2.length, "InvalidFormFieldAllocations", "fields/allocations");
  requireFormMutation(Array.isArray(properties3), "properties must be a JSON array. (Parameter 'properties')");
  const propertyOverrides = [];
  for (const property7 of properties3) {
    requireFormMutation(record25(property7) && typeof property7.path === "string" && Object.hasOwn(property7, "value"), "Each property must contain path and value. (Parameter 'properties')");
    const path = property7.path === "/label" ? "/label_cus" : property7.path;
    requireFormMutation(path === "/readonly" || path === "/label_cus", "Supported property paths are /readonly and /label_cus. (Parameter 'properties')");
    requireFormMutation(path !== "/readonly" || typeof property7.value === "boolean", "/readonly requires a boolean value. (Parameter 'properties')");
    requireFormMutation(path !== "/label_cus" || typeof property7.value === "string", "/label_cus requires a string value. (Parameter 'properties')");
    propertyOverrides.push({ path, value: property7.value });
  }
  const resolved = [];
  const controls3 = references2.map((reference, index3) => {
    const field3 = resolveDataListFormField(fields2, reference), allocation = allocations[index3];
    const control = workflowForm ? dataListWorkflowFieldControl(field3, allocation.controlId) : dataListFieldControl(field3, allocation.controlId, formIdAllocator(allocation.uuids ?? []));
    if (workflowForm) {
      control.nv_label = `field_${field3.FieldName}`;
      if (["textarea", "richtext", "list", "collection", "comments", "kanban", "gantt", "table-v2"].includes(field3.Type)) {
        const attrs = control.attrs;
        if (!record25(attrs.common ?? null))
          attrs.common = {};
        attrs.common.grid = { position: [null, { type: "2", cStart: 1, cEnd: -1 }] };
      }
    }
    if (readonlyOverride != null)
      control.readonly = readonlyOverride;
    for (const property7 of propertyOverrides)
      control[property7.path.slice(1)] = structuredClone(property7.value);
    if (Object.hasOwn(control, "label_cus")) {
      delete control.label_var;
      if (!hasNativeFormText(optionalString2(control.label_cus)))
        delete control.label_cus;
    }
    resolved.push({ reference, field: field3.InternalName, fieldName: field3.FieldName });
    return control;
  });
  const result3 = insertDataListFormControls(value3, controls3, insertedIds, insertion);
  return { definition: result3.definition, content: { added: result3.content.added, fields: resolved, parentControlId: insertion.parentControlId ?? null } };
}

// dist/core/domains/list/form.js
function sample(resources3, path) {
  return structuredClone(object(JSON.parse(resources3.get(path).content), path));
}
function prepareFormFieldInsertion(input2) {
  exact(input2, ["target", "baseline", "contentControlId", "controlIds", "fields", "resources"], ["fieldControlIds", "trustedValidationFields"], "FormFieldInsertion");
  const { target: target6, baseline, fields: fields2 } = input2;
  requireValue((target6.listType === 1 || target6.listType === 16) && baseline.LayoutID === target6.objectId && Array.isArray(fields2), "FormOutsideScope", "target/fields");
  const required12 = [[LIST_FORM_SECTION_SAMPLE, "Sample"]];
  if (target6.listType === 16)
    required12.push([DOCUMENT_SAMPLE_PATH, "Sample"]);
  const fixed2 = requireFixedResources(input2.resources, required12);
  const definition2 = structuredClone(baseline), existing = controlTreeNodes(definition2.LayoutView), content = existing.filter((c) => c.id === input2.contentControlId);
  requireValue(content.length === 1 && content[0].type === "container" && content[0].nv_label === "content" && Array.isArray(content[0].children) && content[0].children.length === 0, "FormInsertionRequiresEmptyContent", "contentControlId");
  const section = sample(fixed2, LIST_FORM_SECTION_SAMPLE), sectionItems = controlTreeNodes(section);
  const grid = sectionItems.filter((c) => c.nv_label === "section_content_grid"), heading = sectionItems.filter((c) => c.nv_label === "section_title_text");
  requireValue(grid.length === 1 && heading.length === 1, "NativeTemplateMismatch", "section");
  const ids = [...existing.map((c) => String(c.id)), ...input2.controlIds];
  requireValue(input2.controlIds.length === sectionItems.length + fields2.length && new Set(ids).size === ids.length && input2.controlIds.every((id11) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id11)), "InvalidControlIds", "controlIds");
  sectionItems.forEach((c, i) => c.id = input2.controlIds[i]);
  grid[0].children = fields2.map((f, i) => {
    requireValue(f.field.ListID === target6.listId, "FieldOwnerMismatch", "ListID");
    return fieldControl(f, input2.controlIds[sectionItems.length + i], input2.fieldControlIds?.[i]);
  });
  object(object(object(heading[0].attrs, "attrs").headc, "headc").title, "title").value = baseline.Title;
  const locate = (value3, path2) => {
    if (!value3 || typeof value3 !== "object")
      return;
    if (value3 === content[0])
      return path2 + "/children";
    for (const [key2, child2] of Object.entries(value3)) {
      const found = locate(child2, path2 + "/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"));
      if (found)
        return found;
    }
  };
  const path = locate(definition2.LayoutView, "/LayoutView");
  requireValue(typeof path === "string" && path.startsWith("/LayoutView/children/"), "FormOutsideScope", "contentControlId");
  content[0].children = [section];
  checkedFormLayout(definition2, fields2, input2.resources, input2.trustedValidationFields, false, baseline.IsItemPerm);
  return deepFreeze({ definition: definition2, candidate: candidate({
    objectKind: "Form",
    operation: "Update",
    target: target6,
    baseline,
    definition: definition2,
    changedPaths: [path],
    references: fields2.map((f) => ({ id: f.field.FieldID, kind: "Field", ownerId: target6.listId })),
    resources: input2.resources
  }) });
}
function fieldControl(confirmed, id11, ids = []) {
  const f = confirmed.field;
  requireValue(isFieldWriteAcknowledgement(confirmed.proof) && confirmed.definitionProof === "HardValidatedFixedRequest" && confirmed.isFilterMapping === "unavailable" && confirmed.actionRef.length > 0 && confirmed.runId.length > 0, "UnconfirmedFormField", "field");
  int64(f.FieldID);
  requireValue(f.IsSystem === false && (f.Type === "calculated-column" || DATA_LIST_FIELD_METADATA[f.Type]?.[0] === f.FieldType), "InvalidConfirmedFormField", "field");
  return dataListFieldControl(f, id11, formIdAllocator(ids));
}
function validateForm(definition2, fields2, resources3, trustedValidationFields) {
  checkedFormLayout(definition2, fields2, resources3, trustedValidationFields);
}
function checkedFormLayout(definition2, fields2, resources3, trustedValidationFields, isNew = false, isItemPerm = false) {
  requireValue(definition2.Type === 1 && definition2.IsDefault === false && definition2.IsItemPerm === isItemPerm, "FormOutsideScope", "Form");
  requireValue(resources3, "MissingFormSchema", "resources");
  const result3 = validateDataListFormDefinition(definition2.LayoutView, trustedValidationFields ?? fields2.map((value3) => value3.field), resources3, false, isNew);
  requireValue(result3.valid, "datalist_form_validation_failed", result3.errors.join("; "));
  return result3.definition;
}
function prepareForm(input2) {
  exact(input2, ["target", "title", "controlIds", "fields", "resources"], ["fieldControlIds", "trustedValidationFields"], "Form");
  requireValue(input2.target.listType === 1 && Array.isArray(input2.fields), "FormOutsideScope", "target/fields");
  return buildForm(input2, input2.fields.map((value3) => value3.field), (id11, i) => fieldControl(input2.fields[i], id11, input2.fieldControlIds?.[i]));
}
function allocateStandardListDefaultFormControls(title, fields2, resources3, allocate) {
  const controlIds2 = [];
  const nextId = () => {
    const id11 = allocate();
    controlIds2.push(id11);
    return id11;
  };
  initializeDataListForm(title, null, false, resources3, nextId);
  const section = requireFixedResource(resources3, LIST_FORM_SECTION_SAMPLE, "Sample");
  controlTreeNodes(JSON.parse(section.content)).forEach(nextId);
  const fieldControlIds = fields2.map((field3) => {
    const rootId = nextId(), nestedIds = [];
    dataListFieldControl(field3, rootId, () => {
      const id11 = allocate();
      nestedIds.push(id11);
      return id11;
    });
    return nestedIds;
  });
  return { controlIds: controlIds2, fieldControlIds };
}
function prepareStandardListDefaultForm(input2) {
  requireValue(input2.target.listType === 1, "FormOutsideScope", "target");
  return buildForm(input2, input2.fields, (id11, i) => {
    const field3 = input2.fields[i];
    requireValue(field3.IsSystem === false || field3.FieldName === "Title" && field3.InternalName === "Title", "InvalidStandardListFormField", field3.FieldName);
    const control = dataListFieldControl(field3, id11, formIdAllocator(input2.fieldControlIds?.[i] ?? []));
    if (field3.IsFilter === void 0)
      delete control.isFilter;
    return control;
  });
}
function buildForm(input2, fields2, buildControl) {
  const fixed2 = requireFixedResources(input2.resources, [["samples/datalist/form/default.json", "Sample"], [LIST_FORM_SECTION_SAMPLE, "Sample"]]);
  const section = sample(fixed2, LIST_FORM_SECTION_SAMPLE);
  const sectionItems = controlTreeNodes(section), grid = sectionItems.filter((c) => c.nv_label === "section_content_grid");
  requireValue(new Set(input2.controlIds).size === input2.controlIds.length && input2.controlIds.every((id11) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id11)), "InvalidControlIds", "controlIds");
  let allocated = 0;
  const nextId = () => {
    requireValue(allocated < input2.controlIds.length, "InvalidControlIds", "controlIds");
    return input2.controlIds[allocated++];
  };
  const initialized = initializeDataListForm(input2.title, null, false, input2.resources, nextId).definition;
  const content = controlTreeNodes(initialized).filter((control) => control.nv_label === "content");
  requireValue(content.length === 1 && grid.length === 1, "NativeTemplateMismatch", "placement");
  requireValue(input2.controlIds.length === allocated + sectionItems.length + fields2.length, "InvalidControlIds", "controlIds");
  sectionItems.forEach((control) => {
    control.id = nextId();
  });
  const fieldItems = fields2.map((field3, i) => {
    requireValue(field3.ListID === input2.target.listId, "FieldOwnerMismatch", "ListID");
    return buildControl(nextId(), i);
  });
  grid[0].children = fieldItems;
  content[0].children = [section];
  const titleNodes = sectionItems.filter((c) => c.nv_label === "section_title_text");
  requireValue(titleNodes.length === 1, "NativeTemplateMismatch", "title");
  object(object(object(titleNodes[0].attrs, "attrs").headc, "headc").title, "title").value = input2.title;
  const definition2 = {
    LayoutID: input2.target.objectId,
    Type: 1,
    Title: input2.title,
    LayoutView: initialized,
    Ext2: { src: true },
    IsDefault: false,
    IsItemPerm: false
  };
  definition2.LayoutView = checkedFormLayout(definition2, [], input2.resources, input2.trustedValidationFields ?? fields2, true);
  const built = candidate({
    objectKind: "Form",
    operation: "Create",
    target: input2.target,
    definition: definition2,
    changedPaths: ["/LayoutView"],
    references: fields2.map((field3) => ({ id: field3.FieldID, kind: "Field", ownerId: input2.target.listId })),
    resources: input2.resources
  });
  return deepFreeze({
    candidate: built,
    definition: definition2,
    bindings: fieldItems.map((c) => ({ controlId: String(c.id), fieldId: String(c.fieldID), binding: String(c.binding), type: String(c.type) })),
    diff: [{ path: "/LayoutView", after: definition2.LayoutView }]
  });
}
function prepareFormUpdate(target6, baseline, definition2, fields2, changedPaths, resources3, trustedValidationFields) {
  const updatedControls = new Map(controlTreeNodes(definition2.LayoutView).map((control) => [control.id, control]));
  for (const control of controlTreeNodes(baseline.LayoutView)) {
    const updated = updatedControls.get(control.id);
    requireValue(updated, "ControlIdentityChanged", "controls");
    if (control.fieldID !== void 0 || control.binding !== void 0)
      requireValue(canonicalJson({ fieldID: control.fieldID ?? null, binding: control.binding ?? null }) === canonicalJson({ fieldID: updated.fieldID ?? null, binding: updated.binding ?? null }), "FieldBindingChanged", "controls");
  }
  return prepareCompleteFormUpdate(target6, baseline, definition2, fields2, changedPaths, resources3, trustedValidationFields ?? fields2.map((value3) => value3.field));
}
function prepareCompleteForm(target6, definition2, fields2, resources3, trustedValidationFields) {
  requireValue((target6.listType === 1 || target6.listType === 16) && definition2.LayoutID === target6.objectId && canonicalJson(definition2.Ext2 ?? null) === canonicalJson({ src: true }), "FormOutsideScope", "Form");
  if (target6.listType === 16)
    requireFixedResource(resources3, DOCUMENT_SAMPLE_PATH, "Sample");
  text(definition2.Title, "Title");
  const normalized = { ...definition2, LayoutView: checkedFormLayout(definition2, fields2, resources3, trustedValidationFields, true) };
  requireVerifiedWorkflowFormActions(normalized.LayoutView);
  const built = candidate({
    objectKind: "Form",
    operation: "Create",
    target: target6,
    definition: normalized,
    changedPaths: ["/LayoutView"],
    references: fields2.map((field3) => ({ id: field3.field.FieldID, kind: "Field", ownerId: target6.listId })),
    resources: resources3
  });
  return deepFreeze({ candidate: built, definition: structuredClone(normalized) });
}
function prepareCompleteFormUpdate(target6, baseline, definition2, fields2, changedPaths, resources3, trustedValidationFields) {
  requireValue((target6.listType === 1 || target6.listType === 16) && baseline.LayoutID === target6.objectId && definition2.LayoutID === target6.objectId && changedPaths.length > 0 && changedPaths.every((path) => path === "/Title" || path === "/LayoutView" || path.startsWith("/LayoutView/")), "FormOutsideScope", "changedPaths");
  if (target6.listType === 16)
    requireFixedResource(resources3, DOCUMENT_SAMPLE_PATH, "Sample");
  if (baseline.Title !== definition2.Title)
    requireValue(typeof definition2.Title === "string" && definition2.Title.trim().length > 0, "InvalidFormTitle", "Title");
  checkedFormLayout(definition2, fields2, resources3, trustedValidationFields, false, baseline.IsItemPerm);
  requireVerifiedWorkflowFormActions(definition2.LayoutView, baseline.LayoutView);
  return candidate({
    objectKind: "Form",
    operation: "Update",
    target: target6,
    definition: definition2,
    baseline,
    changedPaths,
    references: fields2.map((f) => ({ id: f.field.FieldID, kind: "Field", ownerId: target6.listId })),
    resources: resources3
  });
}
function prepareFormDisplay(input2) {
  exact(input2, ["target", "baseline", "form", "resources"], [], "FormDisplay");
  const { target: target6, baseline, form: form4 } = input2;
  requireValue((target6.listType === 1 || target6.listType === 16) && target6.objectId === target6.listId && baseline.ListID === target6.listId && baseline.Type === target6.listType && form4.listId === target6.listId && form4.proof === "WriteAcknowledged" && form4.actionRef.length > 0 && form4.requestHash.length === 64, "FormNotReceiptConfirmed", "form");
  int64(form4.formId);
  const display2 = structuredClone(object(baseline.LayoutView, "LayoutView"));
  const initializing = ["add", "edit", "view"].every((action2) => !Object.hasOwn(display2, action2));
  const diff = ["add", "edit", "view"].map((action2) => {
    if (!initializing && !(target6.listType === 16 && display2[action2] === "default"))
      int64(display2[action2], action2);
    const before = initializing ? null : display2[action2];
    display2[action2] = form4.formId;
    return { path: "/LayoutView/" + action2, before, after: form4.formId };
  });
  const definition2 = { ...structuredClone(baseline), LayoutView: display2 };
  const built = candidate({
    objectKind: "FormDisplay",
    operation: "Update",
    target: target6,
    definition: definition2,
    baseline,
    changedPaths: diff.map((d) => d.path),
    references: [{ id: int64(form4.formId), kind: "Form", ownerId: target6.listId }],
    resources: input2.resources
  });
  return deepFreeze({ candidate: built, definition: definition2, diff });
}
function prepareLayoutTitle(target6, kind3, baseline, title, resources3) {
  requireValue(kind3 === "Form" ? baseline.Type === 1 : baseline.Type !== 1, "WrongLayoutKind", "Type");
  requireValue(baseline.Title !== title && title.trim().length > 0, "NoLayoutTitleChange", "Title");
  return candidate({
    objectKind: kind3,
    operation: "Update",
    target: target6,
    baseline,
    definition: { ...structuredClone(baseline), Title: title },
    changedPaths: ["/Title"],
    references: [],
    resources: resources3
  });
}

// dist/core/domains/list/notification.js
var equal5 = (a, b) => canonicalJson(a) === canonicalJson(b);
var NOTIFICATION_CREATE_SUBJECT = "[T14 UAT] Saved definition";
var NOTIFICATION_UPDATE_SUBJECT = "[T14 UAT] Updated definition";
var NOTIFICATION_CONTENT = "<p>UAT test notification definition only. This disabled test must not be enabled or sent. No business data is included.</p>";
function confirmedFields(fields2, listId, scope) {
  const confirmed = validateConfirmedFields(fields2, listId);
  if (scope) {
    exact(scope, ["applicationId", "listId", "title", "fieldIds", "fieldActionRef", "fieldRunId"], [], "scope");
    requireValue(scope.listId === listId && equal5(scope.fieldIds, confirmed.map((v) => v.field.FieldID)), "UnconfirmedNotificationField", "scope");
    text(scope.title, "title");
    text(scope.fieldActionRef, "fieldActionRef");
    text(scope.fieldRunId, "fieldRunId");
    requireValue(confirmed.every((f) => f.actionRef === scope.fieldActionRef && f.runId === scope.fieldRunId), "UnconfirmedNotificationField", "scope");
  }
  return confirmed;
}
function validateNotificationDelivery(definition2, context3, baseline) {
  requireValue(definition2.CategoryID == null || definition2.CategoryID === "0", "WorkflowTriggerForbidden", "CategoryID");
  if (definition2.From !== baseline?.From)
    requireValue(definition2.From === "" || definition2.From === "0" || definition2.From === context3.sender, "notification_sender_unverified", "From");
  if (baseline && equal5(definition2.Receiver, baseline.Receiver))
    return;
  const receiver = object(definition2.Receiver, "Receiver");
  requireValue(Array.isArray(receiver.Identities) && Array.isArray(receiver.ListDefs) && (receiver.Identities.length > 0 || receiver.ListDefs.length > 0) && (definition2.Type !== 2 || !receiver.ListDefs.length), "InvalidNotificationPrincipal", "Receiver");
  const seen = /* @__PURE__ */ new Set();
  for (const item3 of receiver.Identities) {
    const identity2 = object(item3, "identity");
    text(identity2.Name, "Name");
    requireValue(identity2.Type === 1 || identity2.Type === 2 || identity2.Type === 3, "InvalidNotificationPrincipal", "Type");
    const key2 = String(identity2.Type) + "/" + int64(identity2.Id);
    requireValue(!seen.has(key2) && context3.identities?.some((i) => i.Name === identity2.Name && i.Type === identity2.Type && i.Id === identity2.Id), "InvalidNotificationPrincipal", "Identities");
    seen.add(key2);
  }
  for (const field3 of receiver.ListDefs) {
    const selected = context3.fields?.filter((f) => f.InternalName === field3 && f.Type === "identity-picker");
    requireValue(typeof field3 === "string" && !seen.has(field3) && selected?.length === 1, "InvalidNotificationPrincipal", "ListDefs");
    const rules3 = object(selected[0].Rules ?? {}, "identity-picker.Rules");
    requireValue(rules3.portalUser !== true && rules3.type !== "portalUser", "InvalidNotificationPrincipal", "ListDefs");
    seen.add(field3);
  }
}
function validateNotification(definition2, target6, fields2, principal3, scope, dateFields = notificationDateFields(fields2.map((f) => f.field)), context3 = {}) {
  int64(target6.applicationId);
  int64(target6.objectId);
  int64(target6.listId);
  requireValue((!scope || target6.applicationId === scope.applicationId && target6.listId === scope.listId) && (target6.listType === 1 || target6.listType === 16 && scope !== void 0) && definition2.ID === target6.objectId && definition2.ListID === target6.listId, "NotificationOutsideScope", "target");
  const metadata5 = evaluateListNotificationMetadata([definition2]);
  requireValue(metadata5.valid, "NotificationMetadataInvalid", metadata5.errors.join("; "));
  requireValue([1, 2, 3, 4, 5].includes(definition2.Type) && typeof definition2.Title === "string" && (!scope || definition2.Title === scope.title), "NotificationOutsideScope", "metadata");
  text(definition2.Title, "Title");
  text(definition2.Subject, "Subject");
  requireValue(typeof definition2.Content === "string", "InvalidNotificationContent", "Content");
  exact(principal3, ["Name", "Type", "Id"], [], "principal");
  text(principal3.Name, "Name");
  int64(principal3.Id);
  requireValue(principal3.Type === 1, "InvalidNotificationPrincipal", "Type");
  const refs2 = context3.fields ?? fields2.map((item3) => item3.field);
  confirmedFields(fields2, target6.listId, scope);
  validateNotificationDelivery(definition2, { ...context3, fields: refs2, identities: [principal3, ...context3.identities ?? []] });
  validateNotificationRules(definition2, refs2, dateFields);
}
function validateNotificationRules(definition2, refs2, dateFields = notificationDateFields(refs2)) {
  const rules3 = object(definition2.Rules, "Rules"), conditions = object(rules3.Conditions, "Conditions");
  const settings3 = object(rules3.Rules, "Rules.Rules");
  const changedKeys = ["StartTime", "EndTime", "Time", "WeekDay", "MonthDay", "YearMonth", "Duedate", "Day", "IsCheck"];
  requireValue((rules3.RunAsUser === void 0 || rules3.RunAsUser === null) && (conditions.Type === 1 && conditions.Data === "" || conditions.Type === 2 && Array.isArray(conditions.Data) && conditions.Data.length > 0), "InvalidNotificationConditions", "Rules");
  if (definition2.Type !== 2 && definition2.Type !== 3)
    requireValue((settings3.Period === void 0 || settings3.Period === "Daily") && changedKeys.every((k) => settings3[k] === void 0), "InvalidNotificationTriggerRules", "Rules.Rules");
  if (definition2.Type === 2) {
    validateScheduledSettings(settings3);
    requireValue(conditions.Type === 1, "InvalidNotificationConditions", "scheduled reminder");
  } else if (definition2.Type === 3) {
    validateDateSettings(settings3, dateFields);
  } else if (definition2.Type === 1 || definition2.Type === 5) {
    requireValue(settings3.Type === void 0 && settings3.Fields === void 0, "InvalidNotificationTriggerRules", "Rules.Rules");
  } else {
    requireValue(settings3.Type === 1 && settings3.Fields === null || settings3.Type === 2 && Array.isArray(settings3.Fields) && settings3.Fields.length > 0, "InvalidNotificationTriggerRules", "Rules.Rules");
    const selectedFields = Array.isArray(settings3.Fields) ? settings3.Fields : [];
    const internalNames = new Set(refs2.map((field3) => field3.InternalName));
    requireValue(selectedFields.every((value3) => typeof value3 === "string" && internalNames.has(value3)) && new Set(selectedFields).size === selectedFields.length, "InvalidNotificationTriggerFields", "Rules.Rules.Fields");
  }
  if (Array.isArray(conditions.Data)) {
    const rows5 = conditions.Data.map((item3) => {
      const { key: key2, pre, left, op, right, conditions: conditions2 } = object(item3, "condition");
      return { key: key2, pre, left, op, right, ...conditions2 === void 0 ? {} : { conditions: conditions2 } };
    });
    const specs = decodeNotificationConditions(rows5, refs2);
    requireValue(equal5(rows5, compileNotificationConditions(specs, refs2)), "InvalidNotificationConditions", "condition");
  }
}
function prepareNotification(input2, dateFields = notificationDateFields(input2.fields.map((f) => f.field)), context3 = {}) {
  exact(input2, ["target", "fields", "principal", "conditionIds", "resources"], ["scope", "title", "subject", "content", "conditions", "receiver", "sendType", "from", "status", "triggerType", "changedFields", "ruleSettings"], "Notification");
  requireValue(Array.isArray(input2.conditionIds), "InvalidConditionIdentity", "conditionIds");
  const triggerType = input2.triggerType ?? 1;
  if (input2.status === 1)
    requireValue(input2.subject?.trim() && input2.content?.trim(), "NotificationContentRequired", "subject/content");
  const samplePath = notificationSamplePath(triggerType);
  requireValue((triggerType === 2 || triggerType === 3) === (input2.ruleSettings !== void 0), "InvalidNotificationTriggerRules", "ruleSettings");
  const fixed2 = requireFixedResources(input2.resources, [[samplePath, "Sample"], ["schemas/datalist/notification/schema.json", "Schema"]]);
  const sample2 = object(JSON.parse(fixed2.get(samplePath).content), "sample");
  const schema4 = object(object(JSON.parse(fixed2.get("schemas/datalist/notification/schema.json").content), "schema").configurations, "configurations");
  requireValue(sample2.Status === 0 && sample2.SendType === 1 && sample2.Type === triggerType && object(object(schema4.Status, "Status").enum, "enum")["0"] === "Disabled" && object(object(schema4.SendType, "SendType").enum, "enum")["1"] === "Email" && Object.hasOwn(object(object(schema4.Type, "Type").enum, "enum"), triggerType), "NotificationSourceMismatch", "sample/schema");
  const fields2 = confirmedFields(input2.fields, input2.target.listId, input2.scope);
  const availableFields = context3.fields ?? fields2.map((f) => f.field);
  const changedFields = input2.changedFields;
  requireValue(triggerType === 4 ? changedFields === void 0 || Array.isArray(changedFields) && changedFields.length > 0 : changedFields === void 0, "InvalidNotificationTriggerFields", "changedFields");
  if (changedFields !== void 0) {
    const available = new Set(availableFields.map((field3) => field3.InternalName));
    requireValue(changedFields.every((name) => typeof name === "string" && available.has(name)) && new Set(changedFields).size === changedFields.length, "InvalidNotificationTriggerFields", "changedFields");
  }
  const specs = input2.conditions ?? (triggerType !== 1 || input2.conditionIds.length === 0 ? [] : fields2.map((f, index3) => ({
    key: input2.conditionIds[index3],
    fieldId: f.field.FieldID,
    operator: f.field.Type === "input" ? "s.=" : "n.>",
    value: f.field.Type === "input" ? "T14-UAT-ONLY-20261106" : "0"
  })));
  requireValue(equal5(input2.conditionIds, specs.map((c) => c.key)), "InvalidConditionIdentity", "conditionIds");
  const rows5 = compileNotificationConditions(specs, availableFields);
  const normalized = normalizeListNotificationCreationRules(input2.ruleSettings === void 0 ? sample2.Rules : { Rules: input2.ruleSettings }, false, triggerType);
  requireValue(normalized.normalized, "NotificationSourceMismatch", "Rules");
  const settings3 = object(normalized.rules.Rules, "Rules.Rules");
  if (triggerType === 4) {
    settings3.Type = changedFields === void 0 ? 1 : 2;
    settings3.Fields = changedFields === void 0 ? null : changedFields;
  }
  const definition2 = {
    ID: input2.target.objectId,
    ListID: input2.target.listId,
    Title: input2.title ?? input2.scope?.title ?? (triggerType === 1 ? "T14 UAT Notification" : triggerType === 4 ? "Item Changed Reminder" : String(sample2.Title)),
    SendType: input2.sendType ?? 1,
    Type: triggerType,
    From: input2.from ?? "",
    Status: input2.status ?? 0,
    Subject: input2.subject ?? NOTIFICATION_CREATE_SUBJECT,
    Content: input2.content ?? NOTIFICATION_CONTENT,
    Rules: { ...normalized.rules, ...rows5.length ? { Conditions: { Type: 2, Data: rows5 } } : {} },
    Receiver: input2.receiver ?? { Identities: [input2.principal], ListDefs: [] }
  };
  validateNotification(definition2, input2.target, input2.fields, input2.principal, input2.scope, dateFields, context3);
  const built = candidate({
    objectKind: "Notification",
    operation: "Create",
    target: input2.target,
    definition: definition2,
    changedPaths: ["/Notification"],
    references: [
      ...fields2.map((f) => ({ id: f.field.FieldID, kind: "Field", ownerId: input2.target.listId })),
      { id: int64(input2.principal.Id), kind: "Principal", ownerId: input2.target.applicationId }
    ],
    resources: input2.resources
  });
  return deepFreeze({ candidate: built, definition: definition2, diff: [{ path: "/Notification", after: definition2 }] });
}
function prepareNotificationUpdate(target6, baseline, fields2, principal3, resources3, subject = NOTIFICATION_UPDATE_SUBJECT, dateFields = notificationDateFields(fields2.map((f) => f.field))) {
  requireValue(subject === NOTIFICATION_UPDATE_SUBJECT && baseline.Subject === NOTIFICATION_CREATE_SUBJECT, "UnapprovedNotificationUpdate", "Subject");
  validateNotification(baseline, target6, fields2, principal3, void 0, dateFields);
  const definition2 = { ...structuredClone(baseline), Subject: subject };
  const built = candidate({
    objectKind: "Notification",
    operation: "Update",
    target: target6,
    definition: definition2,
    baseline,
    changedPaths: ["/Subject"],
    references: [{ id: int64(principal3.Id), kind: "Principal", ownerId: target6.applicationId }, ...fields2.map((f) => ({ id: f.field.FieldID, kind: "Field", ownerId: target6.listId }))],
    resources: resources3
  });
  return deepFreeze({ candidate: built, definition: definition2, diff: [{ path: "/Subject", before: baseline.Subject, after: subject }] });
}

// dist/core/domains/workflow/variable-draft.js
var WORKFLOW_VARIABLE_DRAFT_SCHEMA = WORKFLOW_VARIABLE_SCHEMA;
var record26 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var same14 = (left, right) => canonicalJson(left ?? null) === canonicalJson(right ?? null);
function registryIssue(input2) {
  const current = input2.variables, previous = input2.baseline;
  function identities(entries2) {
    const seen = /* @__PURE__ */ new Set();
    for (const entry of entries2) {
      if (!record26(entry) || typeof entry.id !== "string")
        return "Invalid variable identity.";
      if (seen.has(entry.id))
        return "Duplicate variable identities.";
      seen.add(entry.id);
    }
    return void 0;
  }
  for (const group4 of ["basic", "listref", "filter", "tempVars"]) {
    const issue4 = identities(current[group4]);
    if (issue4)
      return issue4;
  }
  const referenced = (basics, list8) => basics.some((variable5) => record26(variable5) && ["dict", "list"].includes(String(variable5.type)) && same14(variable5.value, list8.id));
  for (const variable5 of current.basic)
    if (["dict", "list"].includes(variable5.type) && !current.listref.some((list8) => same14(variable5.value, list8.id)))
      return "A dict/list variable requires an existing listref.";
  for (const list8 of current.listref) {
    if (!referenced(current.basic, list8) && (referenced(previous.basic, list8) || !previous.listref.some((original) => same14(original, list8))))
      return "A listref must be referenced by a dict/list variable.";
    if (!Array.isArray(list8.fields))
      return "Fields must be an array.";
    const issue4 = identities(list8.fields);
    if (issue4)
      return issue4 === "Duplicate variable identities." ? "Duplicate listref field identities." : issue4;
  }
  return void 0;
}
function validateWorkflowVariableDraft(input2) {
  const result3 = validateWorkflowVariableDraftSchema(input2);
  if (result3.errors.length > 0)
    return result3;
  const issue4 = registryIssue(input2);
  return issue4 ? { errors: [issue4], warnings: result3.warnings } : result3;
}
function prepareWorkflowVariableDraft(input2) {
  const result3 = validateWorkflowVariableDraft(input2);
  requireValue(result3.errors.length === 0, "workflow_variable_invalid", result3.errors.slice(0, 20).join("; "));
  return deepFreeze({
    ...structuredClone(input2),
    kind: "WorkflowVariableDraftCandidate",
    warnings: result3.warnings,
    baselineHash: sha256(contentDigest(canonicalJson(input2.baseline))),
    candidateHash: sha256(contentDigest(canonicalJson(input2.variables))),
    schemaHash: sha256(requireFixedResource(input2.resources, WORKFLOW_VARIABLE_SCHEMA, "Schema").contentHash),
    nativeSubmit: false
  });
}

// dist/core/domains/list/public-form.js
var equal6 = (a, b) => canonicalJson(a) === canonicalJson(b);
var uuid = (id11) => typeof id11 === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id11);
function publicFormControls(value3) {
  if (Array.isArray(value3))
    return value3.flatMap(publicFormControls);
  if (!value3 || typeof value3 !== "object")
    return [];
  return [...typeof value3.type === "string" ? [value3] : [], ...Array.isArray(value3.children) ? value3.children.flatMap(publicFormControls) : []];
}
function resource4(resources3, path) {
  const found = requireFixedResource(resources3, path, path.startsWith("schemas/") ? "Schema" : "Sample");
  return structuredClone(object(JSON.parse(found.content), path));
}
function one(nodes2, label) {
  const found = nodes2.filter((n3) => n3.nv_label === label);
  requireValue(found.length === 1, "PublicFormTemplateMismatch", label);
  return found[0];
}
function fieldNode(confirmed, id11, listId, ids = []) {
  const f = confirmed.field;
  requireValue(isFieldWriteAcknowledgement(confirmed.proof) && confirmed.definitionProof === "HardValidatedFixedRequest" && confirmed.isFilterMapping === "unavailable" && confirmed.actionRef.length > 0 && confirmed.runId.length > 0 && f.ListID === listId, "InvalidPublicFormField", "field");
  int64(f.FieldID);
  requireValue(f.IsSystem === false && (f.Type === "calculated-column" || DATA_LIST_FIELD_METADATA[f.Type]?.[0] === f.FieldType), "InvalidConfirmedFormField", "field");
  return dataListFieldControl(f, id11, formIdAllocator(ids));
}
function assemble(input2) {
  requireValue(input2.sectionLayout === void 0 || input2.sectionLayout === "section-1-column" || input2.sectionLayout === "section-1-column-w-grid", "UnsupportedPublicFormSectionLayout", "sectionLayout");
  const grid = input2.sectionLayout === "section-1-column-w-grid";
  const section = resource4(input2.resources, grid ? LIST_FORM_SECTION_SAMPLE : PUBLIC_FORM_SECTION_SAMPLE);
  const sectionControls = publicFormControls(section);
  requireValue(input2.controlIds.every(uuid) && new Set(input2.controlIds).size === input2.controlIds.length, "InvalidPublicFormControlIds", "controlIds");
  let allocated = 0;
  const nextId = () => {
    requireValue(allocated < input2.controlIds.length, "InvalidPublicFormControlIds", "controlIds");
    return input2.controlIds[allocated++];
  };
  const page2 = initializeDataListForm(input2.name, input2.description, true, input2.resources, nextId).definition;
  requireValue(input2.controlIds.length === allocated + sectionControls.length + input2.fields.length, "InvalidPublicFormControlIds", "controlIds");
  sectionControls.forEach((node3) => {
    node3.id = nextId();
  });
  one(sectionControls, grid ? "section_content_grid" : "section_content_area").children = input2.fields.map((f, i) => fieldNode(f, nextId(), input2.target.listId, input2.fieldControlIds?.[i]));
  one(publicFormControls(page2), "content").children = [section];
  page2.ext = { ...object(page2.ext ?? {}, "ext"), seo: { title: input2.name, desc: input2.description, img: "" } };
  return {
    ID: input2.target.objectId,
    ListID: input2.target.listId,
    Type: 0,
    Name: input2.name,
    Desc: input2.description,
    Status: input2.status === void 0 ? 0 : input2.status,
    RefId: input2.target.listId,
    Ext: structuredClone(page2.ext),
    Resource: page2
  };
}
function validatePublicForm(definition2, target6, fields2, resources3, _baseline, trustedValidationFields, isNew = false) {
  int64(target6.applicationId);
  int64(target6.listId);
  int64(target6.objectId);
  requireValue(target6.listType === 1 && definition2.ID === target6.objectId && definition2.ListID === target6.listId && definition2.Type === 0 && [0, 1, 2].includes(definition2.Status) && definition2.RefId === target6.listId, "PublicFormIdentityOrStatusMismatch", "PublicForm");
  text(definition2.Name, "Name");
  requireValue(typeof definition2.Desc === "string" && Array.isArray(fields2), "InvalidPublicFormMetadata", "Desc/fields");
  object(definition2.Ext, "Ext");
  object(definition2.Resource, "Resource");
  const result3 = validateDataListFormDefinition(definition2.Resource, trustedValidationFields ?? fields2.map((value3) => value3.field), resources3, true, isNew);
  requireValue(result3.valid, "datalist_form_validation_failed", result3.errors.join("; "));
  requireValue(equal6(definition2.Ext, object(definition2.Resource, "Resource").ext ?? {}), "PublicFormExtMismatch", "Ext");
  return result3.definition;
}
function preparePublicForm(input2) {
  exact(input2, ["target", "name", "description", "controlIds", "fields", "resources"], ["fieldControlIds", "trustedValidationFields", "sectionLayout", "status"], "PublicForm");
  const definition2 = assemble(input2);
  definition2.Resource = validatePublicForm(definition2, input2.target, input2.fields, input2.resources, void 0, input2.trustedValidationFields, true);
  const built = candidate({
    objectKind: "PublicForm",
    operation: "Create",
    target: input2.target,
    definition: definition2,
    changedPaths: ["/Resource", "/Ext", ...definition2.Status === 0 ? [] : ["/Status"]],
    references: input2.fields.map((f) => ({ id: f.field.FieldID, kind: "Field", ownerId: input2.target.listId })),
    resources: input2.resources
  });
  return deepFreeze({ candidate: built, definition: definition2, bindings: publicFormControls(definition2.Resource).filter((n3) => n3.fieldID !== void 0).map((n3) => ({ controlId: String(n3.id), fieldId: String(n3.fieldID), binding: String(n3.binding), type: String(n3.type) })) });
}
function prepareCompletePublicForm(target6, definition2, fields2, resources3, trustedValidationFields) {
  const normalized = validatePublicForm(definition2, target6, fields2, resources3, void 0, trustedValidationFields, true);
  const approved = { ...structuredClone(definition2), Resource: normalized };
  return candidate({
    objectKind: "PublicForm",
    operation: "Create",
    target: target6,
    definition: approved,
    changedPaths: ["/Resource", "/Ext", ...definition2.Status === 0 ? [] : ["/Status"]],
    references: fields2.map((field3) => ({ id: field3.field.FieldID, kind: "Field", ownerId: target6.listId })),
    resources: resources3
  });
}
function prepareCompletePublicFormUpdate(target6, baseline, definition2, fields2, changedPaths, resources3, trustedValidationFields) {
  const normalized = validatePublicForm(definition2, target6, fields2, resources3, baseline, trustedValidationFields);
  return publicFormUpdateCandidate(target6, baseline, { ...structuredClone(definition2), Resource: normalized }, fields2, changedPaths, resources3);
}
function publicFormUpdateCandidate(target6, baseline, definition2, fields2, changedPaths, resources3) {
  requireValue(definition2.Status === baseline.Status || changedPaths.includes("/Status"), "PublicFormStatusChangeNotSupported", "Status");
  requireValue(changedPaths.length > 0 && changedPaths.every((path) => ["/Name", "/Desc", "/Status", "/Ext", "/Resource"].includes(path) || path.startsWith("/Resource/") || path.startsWith("/Ext/")), "PublicFormUpdateOutsideScope", "changedPaths");
  return candidate({
    objectKind: "PublicForm",
    operation: "Update",
    target: target6,
    baseline,
    definition: definition2,
    changedPaths,
    references: fields2.map((f) => ({ id: f.field.FieldID, kind: "Field", ownerId: target6.listId })),
    resources: resources3
  });
}
function requireUnpublishedPublicForm(definition2, baseline) {
  requireValue(definition2.Status === 0 && (!baseline || baseline.Status === 0), "PublicFormMustRemainUnpublished", "Status");
}
function requirePublicFormTitlesWithoutReadback(definition2, baseline) {
  const fixedTitle = (control) => {
    const field3 = control.fieldID;
    return (typeof field3 === "string" || typeof field3 === "number") && !isBuilderWhitespace(String(field3)) && String(field3) !== "0" && !(Array.isArray(control.label_var) && control.label_var.length > 0) && typeof control.label_cus === "string" && !isBuilderWhitespace(control.label_cus) ? control.label_cus : void 0;
  };
  const prior = new Map(publicFormControls(baseline?.Resource ?? null).map((control) => [control.id, fixedTitle(control)]));
  for (const control of publicFormControls(definition2.Resource)) {
    const title = fixedTitle(control);
    requireValue(title === void 0 || prior.get(control.id) === title, "PublicFormCanvasTitleReadbackUnavailable", String(control.id));
  }
}
function preparePublicFormUpdate(target6, baseline, definition2, fields2, changedPaths, resources3, trustedValidationFields) {
  const built = publicFormUpdateCandidate(target6, baseline, definition2, fields2, changedPaths, resources3);
  validatePublicForm(definition2, target6, fields2, resources3, baseline, trustedValidationFields);
  return built;
}
var PublicFormFacade = class {
  prepare = preparePublicForm;
  prepareUpdate = preparePublicFormUpdate;
  validate = validatePublicForm;
};

// dist/core/domains/app/menus.js
var key = (node3) => text(object(node3, "menu").ListID ?? object(node3, "menu").ID, "menu/identity");
var flatten = (nodes2) => nodes2.flatMap((node3) => [
  node3,
  ...flatten(Array.isArray(object(node3, "menu").list) ? object(node3, "menu").list : [])
]);
var resource5 = (node3) => typeof object(node3, "menu").Type === "number";
var movable = (node3) => resource5(node3) || object(node3, "menu").Type === "process";
var processRoutes = {
  "/p/todo": ["Process_Waiting_Task", "待办任务"],
  "/p/claim": ["Process_Receive_Task", "待领取任务"],
  "/p/completed": ["Process_Finish_Task", "已完成任务"],
  "/p/requests": ["Process_My_Request", "我的申请"]
};
function appMenuValidationBaseline(prior, updated) {
  const originals = flatten(prior);
  const align = (nodes2) => nodes2.map((node3) => {
    const matches7 = originals.filter((old2) => key(old2) === key(node3));
    const old = matches7.find((value3) => canonicalJson(value3) === canonicalJson(node3)) ?? matches7[0];
    if (old === void 0 && !Array.isArray(object(node3, "menu").list))
      return null;
    const baseline = old === void 0 ? {} : structuredClone(object(old, "menu"));
    if (Array.isArray(object(node3, "menu").list))
      baseline.list = align(object(node3, "menu").list);
    return baseline;
  });
  return align(updated);
}
function mergeAppMenus(prior, patches, identity2, references2, reorder = false, removeEmptyGroupIds = [], removeItemIds = []) {
  const originals = flatten(prior), requested = flatten(patches), requestedIds = new Set(requested.map(key));
  requireValue(requestedIds.size === requested.length, "DuplicateAppMenu", "sort");
  const removals = /* @__PURE__ */ new Set([...removeItemIds, ...removeEmptyGroupIds]);
  requireValue(removals.size === removeItemIds.length + removeEmptyGroupIds.length, "DuplicateAppMenuRemoval", "Menus");
  for (const id11 of removals) {
    requireValue(text(id11, "menu/removal").trim().length > 0 && !requestedIds.has(id11), "AppMenuRemovalConflict", id11);
    const matches7 = originals.filter((node3) => key(node3) === id11);
    requireValue(matches7.length === 1, "AppMenuRemovalNotUnique", id11);
    const saved = object(matches7[0], "menu");
    requireValue((saved.AppID === void 0 || saved.AppID === identity2.appId || saved.AppID === String(identity2.appId)) && (saved.ListSetID === void 0 || saved.ListSetID === identity2.listSetId), "WrongAppMenuOwner", id11);
    if (removeItemIds.includes(id11)) {
      requireValue((saved.Type === "link" ? saved.ID === id11 : movable(matches7[0]) && saved.ListID === id11) && (saved.list == null || Array.isArray(saved.list) && saved.list.length === 0), "AppMenuLeafRequired", id11);
    } else
      requireValue(saved.Type === "classes", "AppMenuGroupMissing", id11);
  }
  const oldResources = originals.filter(movable), resources3 = new Map(oldResources.map((node3) => [key(node3), node3]));
  const duplicates = new Set(oldResources.filter((node3) => oldResources.filter((other) => key(other) === key(node3)).length > 1).map(key));
  requireValue(![...duplicates].some((id11) => requestedIds.has(id11)), "AmbiguousAppMenuResource", "sort");
  const moved = new Set(requested.filter((node3) => movable(node3) || resources3.has(key(node3))).map(key));
  function validate2(node3, old, id11) {
    requireValue(old === void 0 || object(old, "menu").Type === node3.Type, "AppMenuTypeChanged", "Type");
    if (typeof node3.Type === "number") {
      const matches7 = references2.filter((r) => r.componentId === id11 && r.applicationId === identity2.applicationId && r.appId === identity2.appId && r.type === node3.Type);
      requireValue(matches7.length === 1 && matches7[0].proof === "McpComponentOwnerRead", "UnconfirmedAppMenuResource", "ListID");
      sha256(matches7[0].readHash);
      const savedOwner = old === void 0 ? void 0 : object(old, "menu").AppID;
      const legacyOwner = savedOwner === String(identity2.appId);
      requireValue(node3.ListSetID === identity2.listSetId && node3.Title === matches7[0].title && (node3.AppID === identity2.appId || legacyOwner && node3.AppID === savedOwner), "WrongAppMenuOwner", "menu");
      if (legacyOwner)
        node3.AppID = savedOwner;
    } else if (node3.Type === "classes") {
      requireValue(typeof node3.ID === "string" && node3.ListSetID === identity2.listSetId && node3.AppID === identity2.appId && Array.isArray(node3.list), "WrongAppMenuOwner", "menu");
    } else if (node3.Type === "link") {
      requireValue(typeof node3.ID === "string" && (old !== void 0 || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(node3.ID)), "AppLinkMenuIdentity", "ID");
    } else if (node3.Type === "process") {
      const route = Object.hasOwn(processRoutes, id11) ? processRoutes[id11] : void 0;
      requireValue(route && node3.ListID === id11 && node3.Path === id11 && node3.Key === route[0] && (node3.Title === route[1] || old !== void 0 && node3.Title === object(old, "menu").Title), "AppProcessMenuRoute", "menu");
      requireValue(node3.ListSetID === identity2.listSetId && node3.AppID === identity2.appId, "WrongAppMenuOwner", "menu");
    } else
      requireValue(old !== void 0 && canonicalJson(old) === canonicalJson(node3), "AppMenuTypeNotMigrated", "Type");
  }
  function level(existing, changes) {
    let visibilityChanged = false;
    const updates = changes.map((raw3) => {
      const id11 = key(raw3), patch = object(raw3, "menu");
      const old = existing.find((node3) => key(node3) === id11) ?? resources3.get(id11);
      const ref = old === void 0 && patch.ListID === id11 && patch.Type !== "process" ? references2.find((r) => r.componentId === id11 && r.applicationId === identity2.applicationId && r.appId === identity2.appId) : void 0;
      const route = old === void 0 && patch.Type === "process" && Object.hasOwn(processRoutes, id11) ? processRoutes[id11] : void 0;
      const defaults2 = route ? {
        Path: id11,
        Key: route[0],
        Title: route[1],
        AppID: identity2.appId,
        ListSetID: identity2.listSetId
      } : ref ? {
        Type: ref.type,
        Title: ref.title,
        DisplayName: ref.title,
        AppID: identity2.appId,
        ListSetID: identity2.listSetId
      } : {};
      const next = { ...old === void 0 ? defaults2 : structuredClone(object(old, "menu")), ...structuredClone(patch) };
      if (Object.hasOwn(patch, "IsHidden") && patch.IsHidden !== (old === void 0 ? void 0 : object(old, "menu").IsHidden))
        visibilityChanged = true;
      if (patch.Icon === null)
        delete next.Icon;
      else if (Object.hasOwn(patch, "Icon"))
        next.Icon = text(typeof patch.Icon === "string" ? patch.Icon.trim() : patch.Icon, "menu/Icon");
      if (Array.isArray(next.list))
        next.list = level(old && Array.isArray(object(old, "menu").list) ? object(old, "menu").list : [], Object.hasOwn(patch, "list") ? patch.list : []);
      validate2(next, old, id11);
      return next;
    });
    const selected = new Set(changes.map(key)), anchors = new Set(existing.map(key).filter((id11) => selected.has(id11)));
    const result4 = [], queue = [...updates];
    if (!reorder) {
      for (const node3 of existing) {
        const updated = updates.find((update2) => key(update2) === key(node3));
        if (updated) {
          result4.push(updated);
          queue.splice(queue.indexOf(updated), 1);
        } else if (!movable(node3) || !moved.has(key(node3)))
          result4.push(retain(node3));
      }
    } else {
      let remaining = anchors.size;
      for (const node3 of existing) {
        if (anchors.has(key(node3))) {
          let next;
          do {
            next = queue.shift();
            result4.push(next);
          } while (!anchors.has(key(next)));
          if (--remaining === 0)
            result4.push(...queue.splice(0));
        } else if (!movable(node3) || !moved.has(key(node3)))
          result4.push(retain(node3));
      }
    }
    result4.push(...queue);
    if (!reorder && !visibilityChanged)
      return result4;
    return result4.sort((a, b) => Number(object(a, "menu").IsHidden === true) - Number(object(b, "menu").IsHidden === true));
  }
  function retain(raw3) {
    const node3 = structuredClone(object(raw3, "menu"));
    if (Array.isArray(node3.list))
      node3.list = level(node3.list, []);
    return node3;
  }
  const appendEmptyGroups = !reorder && removeEmptyGroupIds.length === 0 && patches.length > 0 && patches.every((raw3) => {
    const node3 = object(raw3, "menu");
    return node3.Type === "classes" && Array.isArray(node3.list) && node3.list.length === 0;
  }) && originals.every((node3) => !requestedIds.has(key(node3)));
  const result3 = appendEmptyGroups ? [...structuredClone(prior), ...level([], patches)] : level(prior, patches);
  function remove2(nodes2, id11) {
    const index3 = nodes2.findIndex((node4) => key(node4) === id11);
    if (index3 < 0)
      return nodes2.some((node4) => {
        const children3 = object(node4, "menu").list;
        return Array.isArray(children3) && remove2(children3, id11);
      });
    const node3 = object(nodes2[index3], "menu");
    if (node3.Type === "classes")
      requireValue(Array.isArray(node3.list) && node3.list.length === 0, "AppMenuGroupNotEmpty", id11);
    nodes2.splice(index3, 1);
    return true;
  }
  for (const id11 of removals)
    requireValue(remove2(result3, id11), "AppMenuRemovalConflict", id11);
  const ids = /* @__PURE__ */ new Set();
  for (const node3 of flatten(result3)) {
    const id11 = key(node3);
    requireValue(!removals.has(id11), "AppMenuRemovalConflict", id11);
    requireValue(!ids.has(id11) || resource5(node3) && duplicates.has(id11), "DuplicateAppMenu", id11);
    ids.add(id11);
  }
  return result3;
}

// dist/core/domains/app/app.js
var json5 = (value3) => {
  assertJson(value3);
  return value3;
};
var same15 = (a, b) => a === b || a !== void 0 && b !== void 0 && canonicalJson(json5(a)) === canonicalJson(json5(b));
function appSchema(resources3, category3) {
  const resource8 = requireFixedResource(resources3, APP_SCHEMA_PATHS[category3], "Schema");
  return json5(JSON.parse(resource8.content));
}
function validator(resources3, category3) {
  return compileJsonSchema(appSchema(resources3, category3));
}
function validateAppIdentity(identity2) {
  const owner = ["applicationId", "listSetId", "appId", "workspaceId", "proof"];
  if (identity2.proof === "McpApplicationRead") {
    exact(identity2, [...owner, "responseHash", "bindingHash"], [], "identity");
    sha256(identity2.responseHash);
    sha256(identity2.bindingHash);
  } else {
    requireValue(identity2.proof === "AppReceiptConfirmed", "AppIdentityUnconfirmed", "identity");
    exact(identity2, [...owner, "actionRef", "requestHash"], [], "identity");
    text(identity2.actionRef, "actionRef");
    sha256(identity2.requestHash);
  }
  int64(identity2.applicationId);
  int64(identity2.listSetId);
  text(identity2.workspaceId, "workspaceId");
  requireValue(identity2.applicationId === identity2.listSetId && Number.isInteger(identity2.appId) && identity2.appId > 0 && identity2.appId <= 2147483647, "AppIdentityUnconfirmed", "identity");
}
function merge2(prior, patch) {
  if (patch === null || typeof patch !== "object" || Array.isArray(patch))
    return structuredClone(patch);
  const result3 = prior && typeof prior === "object" && !Array.isArray(prior) ? structuredClone(prior) : {};
  for (const [key2, value3] of Object.entries(patch))
    result3[key2] = merge2(result3[key2], value3);
  return result3;
}
function mergeItems(prior, patches, key2, nested2) {
  const result3 = structuredClone(prior), seen = /* @__PURE__ */ new Set();
  for (const raw3 of patches) {
    const patch = object(raw3, "upsert"), id11 = text(patch[key2], key2);
    requireValue(!seen.has(id11), "DuplicateAppResourceIdentity", key2);
    seen.add(id11);
    const index3 = result3.findIndex((v) => object(v, "item")[key2] === id11), old = index3 < 0 ? void 0 : result3[index3];
    const next = object(merge2(old, raw3), "item");
    if (nested2 && Object.hasOwn(patch, nested2.field)) {
      requireValue(Array.isArray(patch[nested2.field]), "AppResourceCollectionType", nested2.field);
      const before = old ? object(old, "item")[nested2.field] : [];
      requireValue(Array.isArray(before), "IncompleteAppResourceBaseline", nested2.field);
      next[nested2.field] = mergeItems(before, patch[nested2.field], nested2.key);
    }
    if (index3 < 0)
      result3.push(json5(next));
    else
      result3[index3] = json5(next);
  }
  return result3;
}
function validateAppWorkspace(workspace) {
  const withReference = workspace.source === "McpWorkspaceAndApplicationRead";
  exact(workspace, ["workspaceId", "source", "readHash", ...withReference ? ["referenceApplicationId"] : []], ["permission"], "workspace");
  requireValue((withReference || workspace.source === "McpWorkspaceRead") && (!Object.hasOwn(workspace, "permission") || workspace.permission === 2 || workspace.permission === 4), "AppWorkspacePermissionUnconfirmed", "workspace");
  if (withReference)
    int64(workspace.referenceApplicationId);
  text(workspace.workspaceId, "workspaceId");
  sha256(workspace.readHash);
}
function prepareAppCreate(input2) {
  exact(input2, ["workspace", "info", "resources"], [], "input");
  validateAppWorkspace(input2.workspace);
  requireValue(input2.info.WorkspaceID === input2.workspace.workspaceId, "WrongAppWorkspace", "WorkspaceID");
  validator(input2.resources, "Info").validate(json5(input2.info));
  return deepFreeze({
    kind: "AppCandidate",
    operation: "Create",
    category: "Info",
    workspaceId: input2.workspace.workspaceId,
    definition: structuredClone(input2.info),
    changedPaths: Object.keys(input2.info).map((k) => "/" + k),
    resources: structuredClone(input2.resources)
  });
}
function validateAppBaseline(baseline) {
  exact(baseline, ["identity", "definition", "wire", "source", "responseHash", "complete"], [], "baseline");
  validateAppIdentity(baseline.identity);
  sha256(baseline.responseHash);
  if (baseline.identity.proof === "McpApplicationRead") {
    requireValue(baseline.responseHash === baseline.identity.responseHash && contentDigest(canonicalJson(baseline.wire)) === baseline.responseHash, "AppReadMismatch", "baseline");
  }
  requireValue(baseline.complete === true && baseline.source === "IndependentMcpRead" && baseline.definition.ID === baseline.identity.applicationId && baseline.definition.WorkspaceID === baseline.identity.workspaceId && typeof baseline.definition.Title === "string" && baseline.wire.ID === baseline.definition.ID && baseline.wire.WorkspaceID === baseline.definition.WorkspaceID, "IncompleteAppBaseline", "baseline");
  const decoded3 = { ...structuredClone(baseline.wire) };
  if (typeof decoded3.LayoutView === "string")
    decoded3.LayoutView = json5(object(JSON.parse(decoded3.LayoutView), "LayoutView"));
  requireValue(same15(decoded3, baseline.definition), "AppBaselineDefinitionMismatch", "baseline");
}
var appearanceCollections = ["CustomColors", "CustomFonts"];
var normalizedLabel = (label) => label.replace(/\s+/g, "_");
var guidPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
function appearancePlan(patch, prior, labels2) {
  exact(labels2, ["color1", "color2", "font1", "font2"], [], "translatedLabels");
  for (const [key2, value3] of Object.entries(labels2))
    requireValue(typeof value3 === "string" && value3.trim().length > 0, "AppAppearanceTranslationRequired", key2);
  exact(patch, [], ["appearance", "navigator-menu", "GlobalColors", "GlobalFonts", ...appearanceCollections], "patch");
  requireValue(Object.keys(patch).length > 0, "EmptyAppSettingsPatch", "patch");
  const attrs = object(merge2(json5(prior), json5(patch)), "attrs"), slots = [], seen = /* @__PURE__ */ new Set();
  for (const key2 of appearanceCollections) {
    const previous = prior[key2] ?? [];
    requireValue(Array.isArray(previous), "IncompleteAppAppearanceBaseline", key2);
    if (!Object.hasOwn(patch, key2) && previous.length > 0)
      continue;
    const supplied = Object.hasOwn(patch, key2) ? patch[key2] : [];
    requireValue(Array.isArray(supplied), "AppAppearanceCollectionType", key2);
    const records2 = previous.map((value3) => structuredClone(object(value3, key2)));
    for (const raw3 of supplied) {
      const item3 = object(raw3, key2), id11 = item3.id;
      const index3 = id11 === void 0 ? -1 : records2.findIndex((value3) => value3.id === id11);
      requireValue(id11 === void 0 || typeof id11 === "string" && index3 >= 0 && !seen.has(id11), "AppAppearanceExistingIdRequired", key2 + "/id");
      if (id11 !== void 0)
        seen.add(String(id11));
      const record51 = object(merge2(index3 < 0 ? void 0 : json5(records2[index3]), raw3), key2);
      if (index3 < 0) {
        records2.push(record51);
        slots.push(record51);
      } else
        records2[index3] = record51;
    }
    if (records2.length === 0 || previous.length === 0) {
      if (key2 === "CustomColors") {
        for (const [id11, label, value3] of [["extra-color-2", labels2.color2, "#F61515"], ["extra-color-1", labels2.color1, "#F9C434"]])
          if (!records2.some((record51) => record51.id === id11))
            records2.unshift({ id: id11, label, value: value3 });
      } else {
        for (const label of [labels2.font2, labels2.font1])
          if (!records2.some((record51) => record51.label === label)) {
            const record51 = { label };
            records2.unshift(record51);
            slots.push(record51);
          }
      }
    }
    attrs[key2] = records2;
  }
  return { attrs, slots };
}
function appAppearanceGuidCount(patch, prior, translatedLabels) {
  return appearancePlan(patch, prior, translatedLabels).slots.length;
}
function appearanceGuidIds(allocation, count5) {
  exact(allocation, ["toolName", "count", "responseHash", "response"], [], "guidAllocation");
  requireValue(Number.isInteger(allocation.count) && allocation.count === count5 && count5 >= 1 && count5 <= 1e3, "AppAppearanceGuidCount", "guidAllocation/count");
  requireValue(sha256(allocation.responseHash) === contentDigest(canonicalJson(json5(allocation.response))), "AppAppearanceGuidResponseHash", "responseHash");
  const response2 = exact(allocation.response, [], ["isError", "structuredContent", "content"], "guidAllocation/response");
  requireValue(response2.isError === void 0 || response2.isError === false, "AppAppearanceGuidResponseError", "isError");
  const idsFrom = (value3) => {
    if (!Array.isArray(value3))
      value3 = exact(value3, ["result"], [], "guidAllocation/result").result;
    requireValue(Array.isArray(value3), "AppAppearanceGuidResponse", "result");
    return json5(value3);
  };
  let ids = response2.structuredContent === void 0 ? void 0 : idsFrom(response2.structuredContent);
  if (response2.content !== void 0) {
    requireValue(Array.isArray(response2.content), "AppAppearanceGuidResponse", "content");
    const texts2 = response2.content.map((value3) => object(value3, "content")).filter((value3) => value3.type === "text");
    requireValue(texts2.length === 1 && typeof texts2[0].text === "string", "AppAppearanceGuidResponse", "content");
    const fromText = idsFrom(JSON.parse(texts2[0].text));
    requireValue(ids === void 0 || same15(ids, fromText), "AppAppearanceGuidResponseConflict", "content");
    ids = fromText;
  }
  requireValue(Array.isArray(ids) && ids.length === count5 && ids.every((id11) => typeof id11 === "string" && guidPattern.test(id11)) && new Set(ids.map((id11) => String(id11).toLowerCase())).size === count5, "AppAppearanceGuidResponse", "result");
  return ids;
}
function assembleAppearance(patch, prior, context3) {
  exact(context3, ["translatedLabels"], ["guidAllocation"], "appearanceAssembly");
  const { attrs, slots } = appearancePlan(patch, prior, context3.translatedLabels);
  if (slots.length > 0) {
    requireValue(context3.guidAllocation, "AppAppearanceGuidAllocationRequired", "appearanceAssembly");
    const ids = appearanceGuidIds(context3.guidAllocation, slots.length);
    const oldIds = appearanceCollections.flatMap((key2) => (prior[key2] ?? []).map((value3) => String(object(value3, key2).id).toLowerCase()));
    requireValue(ids.every((id11) => !oldIds.includes(id11.toLowerCase())), "AppAppearanceGuidAlreadyUsed", "result");
    slots.forEach((record51, index3) => {
      record51.id = ids[index3];
    });
  } else
    requireValue(context3.guidAllocation === void 0, "AppAppearanceUnusedGuidAllocation", "appearanceAssembly");
  const validationBaseline = structuredClone(prior);
  for (const key2 of appearanceCollections) {
    if (same15(attrs[key2], prior[key2]))
      continue;
    const records2 = attrs[key2], ids = /* @__PURE__ */ new Set(), labels2 = /* @__PURE__ */ new Set();
    for (const record51 of records2) {
      const id11 = text(record51.id, key2 + "/id"), label = text(record51.label, key2 + "/label"), normalized = normalizedLabel(label);
      requireValue(!ids.has(id11) && /^[\p{L}\p{Mn}\p{Nd}\p{Pc}\s\u4e00-\u9fa5]+$/u.test(label) && !labels2.has(normalized), "AppAppearanceDuplicateOrInvalidLabel", key2);
      ids.add(id11);
      labels2.add(normalized);
    }
    const previous = prior[key2] ?? [];
    validationBaseline[key2] = records2.map((record51) => previous.find((value3) => object(value3, key2).id === record51.id) ?? null);
  }
  const referenceLabels = (source3, key2) => new Set((source3[key2] ?? []).map((value3) => object(value3, key2)).filter((value3) => key2 !== "CustomColors" || !["extra-color-1", "extra-color-2"].includes(String(value3.id))).map((value3) => normalizedLabel(text(value3.label, key2 + "/label"))));
  const colors = referenceLabels(attrs, "CustomColors"), fonts = referenceLabels(attrs, "CustomFonts");
  const priorColors = referenceLabels(prior, "CustomColors"), priorFonts = referenceLabels(prior, "CustomFonts");
  const removedLabel = [...priorColors].some((label) => !colors.has(label)) || [...priorFonts].some((label) => !fonts.has(label));
  const references2 = (value3, previous) => {
    const unchanged = same15(value3, previous);
    if (unchanged && !removedLabel)
      return;
    if (typeof value3 === "string") {
      for (const match2 of value3.matchAll(/var\(--cus-c--([^)]+)\)/g))
        requireValue(colors.has(match2[1]) || unchanged && !priorColors.has(match2[1]), "AppAppearanceUnknownColorReference", match2[1]);
      if (value3.startsWith("cus-f--"))
        requireValue(fonts.has(value3.slice(7)) || unchanged && !priorFonts.has(value3.slice(7)), "AppAppearanceUnknownFontReference", value3);
    } else if (Array.isArray(value3))
      value3.forEach((child2, index3) => references2(child2, Array.isArray(previous) ? previous[index3] : void 0));
    else if (value3 !== null && typeof value3 === "object")
      for (const [key2, child2] of Object.entries(value3))
        references2(child2, previous !== null && previous !== void 0 && !Array.isArray(previous) && typeof previous === "object" ? previous[key2] : void 0);
  };
  references2(json5(attrs), json5(validationBaseline));
  return { attrs: json5(attrs), validationBaseline: json5(validationBaseline) };
}
function prepareAppSettings(input2) {
  exact(input2, ["baseline", "category", "patch", "references", "resources"], ["appearanceAssembly", "reorderMenus", "removeEmptyMenuGroupIds", "removeMenuItemIds"], "input");
  validateAppBaseline(input2.baseline);
  requireValue(input2.appearanceAssembly === void 0 || input2.category === "Appearance", "AppAppearanceContextCategory", "appearanceAssembly");
  requireValue(input2.reorderMenus === void 0 || input2.category === "Menus" && typeof input2.reorderMenus === "boolean", "AppMenuContextCategory", "reorderMenus");
  requireValue(input2.removeEmptyMenuGroupIds === void 0 || input2.category === "Menus" && Array.isArray(input2.removeEmptyMenuGroupIds) && input2.removeEmptyMenuGroupIds.length > 0, "AppMenuContextCategory", "removeEmptyMenuGroupIds");
  requireValue(input2.removeMenuItemIds === void 0 || input2.category === "Menus" && Array.isArray(input2.removeMenuItemIds) && input2.removeMenuItemIds.length > 0, "AppMenuContextCategory", "removeMenuItemIds");
  const baseline = input2.baseline.definition, definition2 = structuredClone(baseline), patch = structuredClone(object(input2.patch, "patch"));
  requireValue((Object.keys(patch).length > 0 || !!input2.removeEmptyMenuGroupIds?.length || !!input2.removeMenuItemIds?.length) && Array.isArray(input2.references), "EmptyAppSettingsPatch", "patch");
  if (input2.category === "Info") {
    exact(patch, [], ["Title", "Description", "IconUrl"], "patch");
    for (const [key2, value3] of Object.entries(patch)) {
      requireValue(typeof value3 === "string", "AppInfoType", key2);
      definition2[key2] = value3;
    }
    const info = Object.fromEntries(["Title", "WorkspaceID", "Description", "IconUrl"].filter((k) => typeof definition2[k] === "string").map((k) => [k, definition2[k]]));
    validator(input2.resources, "Info").validate(json5(info));
  } else {
    requireValue(["Appearance", "Menus", "Css"].includes(input2.category), "UnsupportedAppCategory", "category");
    const layout2 = definition2.LayoutView === void 0 || definition2.LayoutView === null ? {} : object(definition2.LayoutView, "LayoutView");
    if (input2.category === "Css") {
      exact(patch, ["customcss"], [], "patch");
      requireValue(typeof patch.customcss === "string", "AppCssType", "customcss");
      layout2.customcss = patch.customcss;
    }
    if (input2.category === "Appearance") {
      const prior = layout2.attrs === void 0 ? {} : object(layout2.attrs, "attrs");
      if (input2.appearanceAssembly !== void 0) {
        const assembled = assembleAppearance(patch, prior, input2.appearanceAssembly);
        validator(input2.resources, "Appearance").validate(assembled.attrs, assembled.validationBaseline);
        layout2.attrs = assembled.attrs;
      } else {
        exact(patch, [], ["appearance", "navigator-menu", "GlobalColors", "GlobalFonts"], "patch");
        const attrs = merge2(json5(prior), json5(patch));
        validator(input2.resources, "Appearance").validate(attrs, json5(prior));
        layout2.attrs = attrs;
      }
    }
    if (input2.category === "Menus") {
      exact(patch, [], ["sort", "sortVer", "closeautoadd"], "patch");
      if (Object.hasOwn(patch, "sort") || input2.removeEmptyMenuGroupIds !== void 0 || input2.removeMenuItemIds !== void 0) {
        if (!Object.hasOwn(patch, "sort"))
          patch.sort = [];
        requireValue(Array.isArray(patch.sort) && (layout2.sort === void 0 || Array.isArray(layout2.sort)), "AppMenuCollectionType", "sort");
        layout2.sort = mergeAppMenus(layout2.sort ?? [], patch.sort, input2.baseline.identity, input2.references, input2.reorderMenus, input2.removeEmptyMenuGroupIds, input2.removeMenuItemIds);
        if (layout2.sortVer === void 0)
          layout2.sortVer = 1;
        if (layout2.closeautoadd === void 0)
          layout2.closeautoadd = false;
      }
      for (const key2 of ["sortVer", "closeautoadd"])
        if (Object.hasOwn(patch, key2))
          layout2[key2] = patch[key2];
      const menus = Object.fromEntries(["sort", "sortVer", "closeautoadd"].filter((k) => Object.hasOwn(layout2, k)).map((k) => [k, layout2[k]]));
      const priorMenus = Object.fromEntries(["sort", "sortVer", "closeautoadd"].filter((k) => baseline.LayoutView && Object.hasOwn(object(baseline.LayoutView, "LayoutView"), k)).map((k) => [k, object(baseline.LayoutView, "LayoutView")[k]]));
      if (Array.isArray(menus.sort))
        priorMenus.sort = appMenuValidationBaseline(priorMenus.sort ?? [], menus.sort);
      validator(input2.resources, "Menus").validate(json5(menus), json5(priorMenus));
    }
    definition2.LayoutView = json5(layout2);
  }
  const changedPaths = diffViewPaths(json5(baseline), json5(definition2));
  requireValue(changedPaths.length > 0, "NoAppSettingsDifference", "patch");
  return deepFreeze({
    kind: "AppCandidate",
    operation: "Update",
    category: input2.category,
    workspaceId: input2.baseline.identity.workspaceId,
    identity: structuredClone(input2.baseline.identity),
    baseline: structuredClone(baseline),
    definition: definition2,
    changedPaths,
    resources: structuredClone(input2.resources)
  });
}
function resourceIds(items, key2) {
  const ids = /* @__PURE__ */ new Set();
  for (const item3 of items) {
    const id11 = int64(item3[key2], key2);
    requireValue(!ids.has(id11), "DuplicateAppResourceIdentity", key2);
    ids.add(id11);
  }
  return ids;
}
function validateResources(category3, items, baseline, resources3, identity2) {
  const names3 = { Group: "Groups", Metadata: "Metadata", Tag: "Tags" };
  const sourceSchema = appSchema(resources3, category3), schema4 = compileJsonSchema(sourceSchema);
  if (category3 !== "Theme")
    schema4.validate(json5({ [names3[category3]]: items }), json5({ [names3[category3]]: baseline }));
  const allRecords = items.map((v) => object(v, "resource")), key2 = category3 === "Metadata" ? "CategoryID" : "ID";
  const records2 = allRecords.filter((record51, index3) => !same15(record51, baseline[index3]));
  for (const record51 of records2)
    requireValue(allRecords.filter((other) => other[key2] === record51[key2]).length === 1, "DuplicateAppResourceIdentity", key2);
  if (category3 === "Theme") {
    const ids = /* @__PURE__ */ new Set();
    for (const record51 of records2) {
      requireValue(record51.Type === 0 || record51.Type === 1, "AppThemeType", "Type");
      const id11 = text(record51.ID, "ID");
      requireValue(!ids.has(id11), "DuplicateAppResourceIdentity", "ID");
      ids.add(id11);
      text(record51.Name, "Name");
      requireValue(record51.Type === 0 ? id11 === `${identity2.appId}_${identity2.applicationId}` : /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id11), "AppThemeIdentity", "ID");
      if (record51.Type === 0) {
        const config4 = object(record51.Config, "Config"), ext = record51.Ext == null ? {} : object(record51.Ext, "Ext");
        const prior = baseline.find((v) => v.ID === id11), priorRecord = prior ? object(prior, "prior") : void 0;
        const priorConfig = priorRecord?.Config === void 0 ? void 0 : object(priorRecord.Config, "prior/Config");
        const oldExt = priorRecord?.Ext == null ? {} : object(priorRecord.Ext, "prior/Ext");
        const project3 = (config5, extension3) => json5({
          ...config5,
          ...Object.hasOwn(extension3, "controlDefaultId") ? { controlDefaultId: extension3.controlDefaultId } : {}
        });
        schema4.validate(project3(config4, ext), priorConfig === void 0 ? void 0 : project3(priorConfig, oldExt));
        if (Object.hasOwn(ext, "controlDefaultId") && ext.controlDefaultId !== oldExt.controlDefaultId) {
          const allowed2 = object(object(object(sourceSchema, "styles").$defs, "styles/$defs").systemControlStyleId, "systemControlStyleId").enum;
          requireValue(Array.isArray(allowed2) && allowed2.includes(ext.controlDefaultId), "AppControlStyleNotMigrated", "Ext/controlDefaultId");
        }
      } else
        requireValue(baseline.some((v) => v.ID === id11 && same15(v, record51)), "AppControlThemeNotMigrated", "Theme");
    }
  } else
    resourceIds(records2, key2);
  if (category3 === "Metadata")
    for (const record51 of records2) {
      const children3 = record51.Metadatas.map((v) => object(v, "metadata")), ids = resourceIds(children3, "ID"), parents = /* @__PURE__ */ new Map();
      for (const child2 of children3) {
        const parent = int64(child2.ParentID);
        requireValue(parent === record51.CategoryID || ids.has(parent), "AppMetadataParentMissing", "ParentID");
        parents.set(String(child2.ID), parent);
      }
      const previous = baseline.find((v) => v.CategoryID === record51.CategoryID);
      if (previous)
        for (const child2 of children3) {
          const old = object(previous, "prior").Metadatas.map((v) => object(v, "metadata")).find((v) => v.ID === child2.ID);
          requireValue(!old || child2.ParentID === old.ParentID, "AppMetadataParentChanged", "ParentID");
        }
      for (const id11 of ids) {
        const seen = /* @__PURE__ */ new Set();
        let current = id11;
        while (parents.has(current)) {
          requireValue(!seen.has(current), "AppMetadataCycle", "ParentID");
          seen.add(current);
          current = parents.get(current);
        }
      }
    }
  if (category3 === "Metadata") {
    const identities = (values3) => values3.flatMap((r) => [{ ID: r.CategoryID }, ...r.Metadatas.map((v) => ({ ID: object(v, "metadata").ID }))]);
    const changedIds = resourceIds(identities(records2), "ID"), contextIds = identities(allRecords);
    for (const id11 of changedIds)
      requireValue(contextIds.filter((other) => other.ID === id11).length === 1, "DuplicateAppResourceIdentity", "ID");
  }
  if (category3 === "Tag") {
    const tags = (values3) => values3.flatMap((r) => r.Tags.map((v) => object(v, "tag")));
    const changedTags = tags(records2), contextTags = tags(allRecords), ids = resourceIds(changedTags, "TagID");
    for (const id11 of ids)
      requireValue(contextTags.filter((other) => other.TagID === id11).length === 1, "DuplicateAppResourceIdentity", "TagID");
    for (const tag of changedTags)
      for (const id11 of tag.TargetTagIDs)
        requireValue(contextTags.some((other) => other.TagID === int64(id11)), "AppTagTargetMissing", "TargetTagIDs");
  }
}
function prepareAppResources(input2) {
  exact(input2, ["identity", "category", "baseline", "upserts", "baselineEvidence", "resources"], [], "input");
  validateAppIdentity(input2.identity);
  requireValue(["Theme", "Group", "Metadata", "Tag"].includes(input2.category), "UnsupportedAppResourceCategory", "category");
  exact(input2.baselineEvidence, ["source", "responseHash", "complete"], [], "baselineEvidence");
  sha256(input2.baselineEvidence.responseHash);
  requireValue(input2.baselineEvidence.source === "IndependentMcpRead" && input2.baselineEvidence.complete === true && Array.isArray(input2.baseline) && Array.isArray(input2.upserts) && input2.upserts.length > 0, "IncompleteAppResourceBaseline", "baseline");
  if (input2.category === "Metadata")
    requireValue(input2.upserts.every((record51) => !Object.hasOwn(object(record51, "metadata"), "Ext")), "AppMetadataCategoryExtensionReadOnly", "upserts/Ext");
  const nested2 = input2.category === "Metadata" ? { field: "Metadatas", key: "ID" } : input2.category === "Tag" ? { field: "Tags", key: "TagID" } : void 0;
  const definition2 = mergeItems(json5(input2.baseline), json5(input2.upserts), input2.category === "Metadata" ? "CategoryID" : "ID", nested2);
  if (input2.category === "Metadata") {
    const previous = new Map(input2.baseline.map((record51) => [record51.CategoryID, object(record51, "metadata")]));
    for (const record51 of definition2) {
      const category3 = object(record51, "metadata"), prior = previous.get(record51.CategoryID);
      if (!prior) {
        if (!Object.hasOwn(category3, "Status"))
          category3.Status = 1;
        if (!Object.hasOwn(category3, "Metadatas"))
          category3.Metadatas = [];
      }
      if (!Array.isArray(category3.Metadatas))
        continue;
      const existingIds = new Set(prior?.Metadatas?.map((child2) => object(child2, "metadata").ID));
      for (const child2 of category3.Metadatas) {
        const item3 = object(child2, "metadata");
        if (existingIds.has(item3.ID))
          continue;
        requireValue(item3.ParentID != null && item3.ParentID !== "0" && item3.ParentID !== 0, "AppMetadataParentRequired", "Metadatas[].ParentID");
        if (!Object.hasOwn(item3, "Order"))
          item3.Order = 0;
        if (!Object.hasOwn(item3, "Status"))
          item3.Status = 1;
      }
    }
  }
  if (input2.category === "Tag")
    requireValue(input2.upserts.every((v) => v.ID !== "0"), "DefaultAppTagCategoryReadOnly", "ID");
  validateResources(input2.category, definition2, input2.baseline, input2.resources, input2.identity);
  const changedPaths = diffViewPaths(json5(input2.baseline), json5(definition2));
  requireValue(changedPaths.length > 0, "NoAppResourceDifference", "upserts");
  return deepFreeze({
    kind: "AppCandidate",
    operation: "Update",
    category: input2.category,
    workspaceId: input2.identity.workspaceId,
    identity: structuredClone(input2.identity),
    definition: definition2,
    baseline: structuredClone(input2.baseline),
    changedPaths,
    resources: structuredClone(input2.resources)
  });
}

// dist/core/domains/list/list-metadata.js
var actions = ["add", "edit", "view"];
var isObject3 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var fail4 = (message2) => {
  throw new ProtocolError("InvalidListMetadata", message2);
};
function isUnconfiguredListLayout(value3) {
  return value3 === void 0 || value3 === "" || isObject3(value3) && Object.keys(value3).length === 0;
}
function isSupportedListInfoType(type3) {
  return [1, 8, 16, 32, 64, 103, 105].includes(type3);
}
function validateListInfo(value3, baseline) {
  if (isBuilderWhitespace(value3.ListID ?? ""))
    fail4("listInfo.ListID is required.");
  if (isBuilderWhitespace(value3.Title ?? ""))
    fail4("listInfo.Title is required.");
  if (![0, 1, 2].includes(value3.Status))
    fail4("listInfo.Status must be 0, 1, or 2.");
  if (!isSupportedListInfoType(value3.Type))
    fail4("listInfo.Type is not a supported Data List type.");
  const layout2 = value3.LayoutView;
  if (isUnconfiguredListLayout(layout2) && (layout2 !== void 0 || baseline?.ListID === value3.ListID && baseline.LayoutView === void 0))
    return;
  if (!isObject3(layout2))
    return fail4("listInfo.LayoutView must be a JSON object.");
  for (const action2 of actions) {
    if (Object.hasOwn(layout2, action2) && (typeof layout2[action2] !== "string" || isBuilderWhitespace(layout2[action2])))
      fail4(`listInfo.LayoutView.${action2} must be a non-empty string.`);
  }
}
function merge3(target6, patch) {
  for (const [key2, value3] of Object.entries(patch)) {
    const previous = target6[key2];
    if (isObject3(previous) && isObject3(value3))
      merge3(previous, value3);
    else
      Object.defineProperty(target6, key2, { value: structuredClone(value3), enumerable: true, writable: true, configurable: true });
  }
}
function updateListMetadata(current, patch, formIds = []) {
  assertJson(patch);
  if (patch.title == null && patch.description == null && patch.isVerRecord == null && patch.hasComment == null && patch.layoutView === void 0)
    fail4("At least one editable listInfo property is required.");
  if (patch.title != null && isBuilderWhitespace(patch.title))
    fail4("title cannot be empty. (Parameter 'title')");
  if (patch.layoutView !== void 0 && !isObject3(patch.layoutView))
    fail4("layoutView must be a JSON object. (Parameter 'layoutView')");
  const updated = structuredClone(current);
  if (patch.title != null)
    updated.Title = trimBuilderWhitespace(patch.title);
  if (patch.description != null)
    updated.Description = patch.description;
  if (patch.isVerRecord != null)
    updated.IsVerRecord = patch.isVerRecord;
  if (patch.hasComment != null)
    updated.HasComment = patch.hasComment;
  updated.IsItemPerm = true;
  if (patch.layoutView !== void 0) {
    const previous = current.LayoutView;
    if (!isUnconfiguredListLayout(previous) && !isObject3(previous))
      fail4("Existing LayoutView must be an object.");
    const layout2 = isObject3(previous) ? structuredClone(previous) : {};
    merge3(layout2, patch.layoutView);
    updated.LayoutView = layout2;
  }
  validateListInfo(updated, current);
  const binding3 = (value3, action2) => isObject3(value3.LayoutView) ? value3.LayoutView[action2] : void 0;
  const same20 = (left, right) => left === void 0 || right === void 0 ? left === right : canonicalJson(left) === canonicalJson(right);
  if (formIds.length && actions.some((action2) => !same20(binding3(updated, action2), binding3(current, action2)))) {
    for (const action2 of actions) {
      const id11 = binding3(updated, action2);
      if (id11 !== void 0 && id11 !== "default" && !formIds.includes(id11))
        fail4(`listInfo.LayoutView.${action2} must reference an existing form LayoutID.`);
    }
  }
  return updated;
}

// dist/core/domains/document-library/document-library.js
function validateDocumentTarget(target6, root2 = false) {
  exact(target6, ["applicationId", "listId", "objectId", "listType"], [], "target");
  int64(target6.applicationId);
  int64(target6.listId);
  int64(target6.objectId);
  requireValue(target6.listType === 16 && (!root2 || target6.objectId === target6.listId), "DocumentIdentityMismatch", "target");
}
function documentBuiltinShapes(resources3) {
  const resource8 = requireFixedResource(resources3, DOCUMENT_SAMPLE_PATH, "Sample");
  const value3 = JSON.parse(resource8.content);
  requireValue(Array.isArray(value3), "InvalidDocumentSample", DOCUMENT_SAMPLE_PATH);
  const fields2 = value3.map((f) => object(f, "sample.field"));
  requireValue(fields2.length === DOCUMENT_BUILTIN_NAMES.length && DOCUMENT_BUILTIN_NAMES.every((n3) => fields2.filter((f) => f.InternalName === n3).length === 1), "InvalidDocumentSample", "InternalName");
  return fields2;
}
function validateDocumentMetadata(value3, target6, resources3) {
  validateDocumentTarget(target6);
  assertJson(value3);
  const shapes = documentBuiltinShapes(resources3);
  const m = object(value3, "metadata");
  requireValue(m.Type === 16 && m.ListId === target6.listId && m.ListSetId === target6.applicationId && Number.isSafeInteger(m.AppId) && Number(m.AppId) > 0 && typeof m.ReadOnly === "boolean" && (m.LayoutView == null || typeof m.LayoutView === "string") && Array.isArray(m.Fields), "DocumentMetadataIncompleteOrWrongOwner", "metadata");
  const fields2 = m.Fields.map((v, i) => {
    const carrier = object(v, "Fields/" + i), f = object(carrier.Definition, "Definition");
    requireValue(typeof carrier.ReadOnly === "boolean" && typeof f.IsSystem === "boolean" && typeof f.InternalName === "string" && typeof f.FieldName === "string" && typeof f.FieldID === "string", "DocumentFieldIncomplete", "Fields/" + i);
    const contextual = /^-[1-5]$/.test(f.FieldID);
    if (contextual)
      requireValue(f.ListID === "0" && f.IsSystem && carrier.ReadOnly && f.InternalName === shapes.find((shape2) => shape2.FieldID === f.FieldID)?.InternalName, "DocumentContextualFieldMismatch", "FieldID");
    else
      requireValue(int64(f.FieldID) && f.ListID === target6.listId, "DocumentFieldOwnerMismatch", "ListID");
    requireValue(!f.IsSystem || carrier.ReadOnly || f.InternalName === "Title", "DocumentSystemFieldMustBeReadOnly", "ReadOnly");
    return f;
  });
  for (const key2 of ["FieldID", "FieldName", "InternalName"])
    requireValue(new Set(fields2.map((f) => f[key2])).size === fields2.length, "DuplicateDocumentField", key2);
  for (const shape2 of shapes) {
    const found = fields2.filter((f) => f.InternalName === shape2.InternalName);
    requireValue(found.length === 1 && ["FieldName", "FieldType", "Type", "IsSystem"].every((k) => found[0][k] === shape2[k]), "MissingOrReplacedDocumentBuiltin", String(shape2.InternalName));
  }
  return deepFreeze(structuredClone(value3));
}
function validateDocumentFieldPreservation(before, after) {
  for (const raw3 of before) {
    const f = object(raw3, "baseline.field");
    if (f.IsSystem !== true && !DOCUMENT_BUILTIN_NAMES.includes(f.InternalName))
      continue;
    const matches7 = after.filter((v) => object(v, "field").FieldID === f.FieldID);
    requireValue(matches7.length === 1 && canonicalJson(matches7[0]) === canonicalJson(raw3), "DocumentBuiltinFieldProtected", String(f.InternalName));
  }
}
function prepareDocumentCreate(input2) {
  exact(input2, ["target", "title", "description", "resources"], [], "DocumentCreate");
  validateDocumentTarget(input2.target, true);
  documentBuiltinShapes(input2.resources);
  return candidate({
    objectKind: "DocumentLibrary",
    operation: "Create",
    target: input2.target,
    definition: { ListID: input2.target.listId, Type: 16, Title: input2.title, Description: input2.description },
    resources: input2.resources,
    references: [],
    changedPaths: ["/Title", "/Description"]
  });
}
function prepareDocumentUpdate(input2) {
  exact(input2, ["target", "baseline", "patch", "resources"], ["formIds"], "DocumentUpdate");
  validateDocumentTarget(input2.target, true);
  documentBuiltinShapes(input2.resources);
  requireValue(input2.baseline.ListID === input2.target.listId && input2.baseline.Type === 16, "DocumentIdentityMismatch", "baseline");
  exact(input2.patch, [], ["Title", "Description", "IsVerRecord", "HasComment", "LayoutView"], "patch");
  requireValue(Object.keys(input2.patch).length > 0, "EmptyDocumentPatch", "patch");
  const { Title, Description, IsVerRecord, HasComment, LayoutView } = input2.patch;
  requireValue((Title == null || typeof Title === "string") && (Description == null || typeof Description === "string") && (IsVerRecord == null || typeof IsVerRecord === "boolean") && (HasComment == null || typeof HasComment === "boolean"), "DocumentPatchMustBeExpressible", "patch");
  const native2 = input2.baseline.LayoutView;
  const decoded3 = typeof native2 === "string" && native2 !== "" ? JSON.parse(native2) : native2;
  const baseline = { ...structuredClone(input2.baseline), LayoutView: decoded3 };
  if (native2 === void 0)
    delete baseline.LayoutView;
  const updated = updateListMetadata(baseline, {
    ...Title === void 0 ? {} : { title: Title },
    ...Description === void 0 ? {} : { description: Description },
    ...IsVerRecord === void 0 ? {} : { isVerRecord: IsVerRecord },
    ...HasComment === void 0 ? {} : { hasComment: HasComment },
    ...LayoutView === void 0 ? {} : { layoutView: LayoutView }
  }, input2.formIds);
  const definition2 = { ...updated };
  if (LayoutView === void 0) {
    if (native2 === void 0)
      delete definition2.LayoutView;
    else
      definition2.LayoutView = native2;
  } else if (typeof native2 === "string")
    definition2.LayoutView = canonicalJson(updated.LayoutView);
  const changedPaths = Object.keys(definition2).filter((key2) => input2.baseline[key2] === void 0 || canonicalJson(definition2[key2]) !== canonicalJson(input2.baseline[key2])).map((key2) => "/" + key2);
  return candidate({
    objectKind: "DocumentLibrary",
    operation: "Update",
    target: input2.target,
    baseline: input2.baseline,
    definition: definition2,
    changedPaths,
    resources: input2.resources,
    references: []
  });
}
var DocumentLibraryFacade = class {
  create = prepareDocumentCreate;
  update = prepareDocumentUpdate;
  fields(input2, metadata5, lookupSources) {
    validateDocumentMetadata(metadata5, input2.target, input2.resources);
    requireValue(!metadata5.ReadOnly && canonicalJson(input2.baseline.definitions) === canonicalJson(metadata5.Fields.map((c) => c.Definition)), "DocumentFieldBaselineMismatch", "fields");
    const prepared = prepareFields(input2, lookupSources);
    validateDocumentFieldPreservation(prepared.existing, [...prepared.existing, ...prepared.added]);
    return prepared;
  }
  layoutTitle(target6, kind3, baseline, title, metadata5, resources3) {
    validateDocumentMetadata(metadata5, target6, resources3);
    requireValue(!metadata5.ReadOnly, "DocumentReadOnly", "metadata");
    return prepareLayoutTitle(target6, kind3, baseline, title, resources3);
  }
  /** Only own receipt-confirmed additions are editable; native/system metadata remains an observation. */
  ownFields(target6, fields2, metadata5, resources3) {
    validateDocumentMetadata(metadata5, target6, resources3);
    requireValue(!metadata5.ReadOnly && Array.isArray(fields2), "DocumentReadOnlyOrMissingFields", "metadata/fields");
    for (const confirmed of fields2) {
      const matches7 = metadata5.Fields.filter((c) => c.Definition.FieldID === confirmed.field.FieldID);
      requireValue(matches7.length === 1 && !matches7[0].ReadOnly && !matches7[0].Definition.IsSystem, "DocumentFieldNotEditable", "Fields");
      const observed = matches7[0].Definition;
      for (const [key2, value3] of Object.entries(confirmed.field)) {
        const actual = key2 === "Rules" && typeof observed.Rules === "string" ? JSON.parse(observed.Rules) : observed[key2];
        requireValue(actual !== void 0 && canonicalJson(actual) === canonicalJson(value3), "DocumentConfirmedFieldMetadataMismatch", key2);
      }
    }
  }
  formInsertion(input2, metadata5) {
    this.ownFields(input2.target, input2.fields, metadata5, input2.resources);
    return prepareFormFieldInsertion({ ...input2, trustedValidationFields: this.validationFields(metadata5) });
  }
  validationFields(metadata5) {
    return metadata5.Fields.map(({ Definition: field3 }) => ({
      ...structuredClone(field3),
      Rules: typeof field3.Rules === "string" ? JSON.parse(field3.Rules) : field3.Rules
    }));
  }
  formUpdate(target6, baseline, definition2, fields2, changedPaths, metadata5, resources3) {
    this.ownFields(target6, fields2, metadata5, resources3);
    return prepareFormUpdate(target6, baseline, definition2, fields2, changedPaths, resources3, this.validationFields(metadata5));
  }
  viewColumns(target6, baseline, fields2, input2, metadata5, resources3) {
    this.ownFields(target6, fields2.fields, metadata5, resources3);
    return prepareListViewColumns(target6, baseline, fields2, input2, resources3);
  }
  /** Native FieldName/Type/Rules come from this library's necessary metadata, including contextual fields. */
  viewFilter(target6, baseline, fields2, filter2, metadata5, resources3) {
    requireValue(fields2.listId === target6.listId && fields2.definitionProof === "HardValidatedFixedRequest" && Array.isArray(fields2.fields) && fields2.fields.every((f) => isFieldWriteAcknowledgement(f.proof) && f.definitionProof === "HardValidatedFixedRequest" && f.runId.length > 0 && f.actionRef.length > 0 && f.runId === fields2.fields[0].runId), "DocumentFilterFieldContextMismatch", "fields");
    validateDocumentMetadata(metadata5, target6, resources3);
    exact(filter2, ["plan", "mode", "fixedKeys"], ["path"], "filter");
    const layoutPath = layoutResources(baseline.Type).schema;
    const fixed2 = requireFixedResources(resources3, [["schemas/data-filter/schema.json", "Schema"], [layoutPath, "Schema"]]);
    const layout2 = object(JSON.parse(fixed2.get(layoutPath).content), "layoutMetadata");
    requireValue(layout2.type === baseline.Type, "DocumentFilterLayoutIncomplete", "layout");
    const values3 = metadata5.Fields.map(({ Definition: f }) => {
      return { fieldName: f.FieldName, type: f.Type, rules: typeof f.Rules === "string" ? JSON.parse(f.Rules) : f.Rules };
    });
    const input2 = {
      target: target6,
      baseline,
      fields: { listId: target6.listId, values: values3 },
      plan: filter2.plan,
      mode: filter2.mode,
      fixedKeys: filter2.fixedKeys,
      baselineEvidence: { source: "McpRead", complete: true, contentHash: sha256(contentDigest(canonicalJson(baseline))) },
      approvedPaths: [filter2.path ?? "/LayoutView/filter"]
    };
    checkViewPrepareInput(input2);
    const validator3 = compileViewFilterSchema(JSON.parse(fixed2.get("schemas/data-filter/schema.json").content));
    const built = buildViewFilter(input2), ignored = validateViewFilter(input2, built.definition, validator3);
    return deepFreeze(finishViewFilter(input2, built, resources3, ignored));
  }
  notification(input2, metadata5) {
    validateDocumentMetadata(metadata5, input2.target, input2.resources);
    requireValue(!metadata5.ReadOnly && input2.scope !== void 0 && input2.fields.every((f) => metadata5.Fields.some((c) => c.Definition.FieldID === f.field.FieldID && c.Definition.ListID === input2.target.listId)), "DocumentNotificationFieldMismatch", "fields/scope");
    return prepareNotification(input2, notificationDateFields(metadata5.Fields.map((f) => f.Definition)));
  }
};

// dist/core/domains/form-report/list-view.js
var formReportListViewSample = layoutResources(0).sample;
function formReportViewSample(input2) {
  exact(input2, ["title", "columnFieldIds"], ["type"], "appendListView");
  const type3 = input2.type === void 0 ? 0 : input2.type;
  requireValue(nativeLayoutTypes(32).includes(type3), "ReportViewTypeInvalid", "type");
  return layoutResources(type3).sample;
}
function reportViewSettings(type3, fields2) {
  if (type3 === 0 || type3 === 999) {
    const layout2 = defaultViewColumns(fields2);
    if (type3 === 999)
      layout2.forEach((column2) => column2.Mobile = 0);
    return { layout: layout2, sort: [], query: [] };
  }
  const title = fields2.find((field3) => field3.Type === "input");
  requireValue(title, "ReportViewTitleFieldRequired", "columnFieldIds");
  if (type3 === 998)
    return { TitleField: title.FieldName };
  const dates = fields2.filter((field3) => field3.Type === "datepicker" && (type3 !== 105 || !field3.IsSystem));
  const start = dates[0];
  requireValue(start, "ReportViewDateFieldRequired", "columnFieldIds");
  if (type3 === 102)
    return { Columns: { Title: title.FieldName, DateTime: start.FieldName } };
  const end = dates[1] ?? start;
  if (type3 === 100)
    return { Columns: { Title: title.FieldName, StartTime: start.FieldName, EndTime: end.FieldName } };
  return { TaskNameField: title.FieldName, StartDateField: start.FieldName, EndDateField: end.FieldName };
}
function buildFormReportListView(report2, input2, layoutId, resources3) {
  formReportViewSample(input2);
  const type3 = input2.type ?? 0;
  const title = text(input2.title, "appendListView/title").trim();
  requireValue(title.length > 0, "InvalidString", "appendListView/title");
  const views2 = report2.Layouts.filter((layout2) => Number(layout2.Type) !== 1);
  const defaults2 = views2.filter((view3) => view3.IsDefault === true);
  requireValue(defaults2.length === 1 && defaults2[0].IsItemPerm !== true, "ReportDefaultViewInvalid", "Layouts");
  requireValue(!views2.some((view3) => text(view3.Title, "Layouts/Title").trim().toLowerCase() === title.toLowerCase()), "ReportViewTitleAlreadyExists", "appendListView/title");
  int64(layoutId, "LayoutID");
  requireValue(layoutId !== report2.Model.ID && !report2.Fields.some((field3) => field3.FieldID === layoutId) && !report2.Layouts.some((layout2) => layout2.LayoutID === layoutId), "ReportLayoutIdentityMismatch", "LayoutID");
  const ids = input2.columnFieldIds;
  requireValue(Array.isArray(ids) && ids.length > 0 && new Set(ids).size === ids.length, "ReportViewColumnsInvalid", "appendListView/columnFieldIds");
  const fields2 = ids.map((id11) => {
    const stored = report2.Fields.find((field3) => field3.FieldID === int64(id11, "columnFieldIds"));
    requireValue(stored, "ReportViewFieldMissing", id11);
    return {
      FieldID: id11,
      FieldName: text(stored.FieldName, "Fields/FieldName"),
      InternalName: text(stored.InternalName, "Fields/InternalName"),
      DisplayName: text(stored.DisplayName, "Fields/DisplayName"),
      Type: text(stored.Type, "Fields/Type"),
      Rules: stored.Rules == null || stored.Rules === "" ? {} : object(JSON.parse(text(stored.Rules, "Fields/Rules")), "Fields/Rules"),
      IsSystem: stored.IsSystem === true
    };
  });
  const viewIndex = views2.map((view3) => {
    const ext = view3.Ext1 == null || view3.Ext1 === "" ? {} : object(JSON.parse(text(view3.Ext1, "Layouts/Ext1")), "Layouts/Ext1");
    return { LayoutID: int64(view3.LayoutID), Url: typeof ext.Url === "string" ? ext.Url : null };
  });
  return configureLayout({
    operation: "create",
    type: type3,
    title,
    isDefault: false,
    isItemPerm: false,
    settings: reportViewSettings(type3, fields2)
  }, { listType: 32, fields: fields2, layouts: [], viewIndex, generatedId: layoutId, resources: resources3 }).definition;
}

// dist/core/domains/report/view-edits.js
function configureReportViews(views2, fields2, edits, type3) {
  requireValue(Array.isArray(edits) && edits.length > 0, "ReportViewEditRequired", "views");
  const touched = /* @__PURE__ */ new Set();
  const resolve3 = (id11) => {
    const field3 = fields2.find((f) => f.FieldID === int64(id11));
    requireValue(field3, "ReportViewFieldMissing", id11);
    return field3;
  };
  for (const edit of edits) {
    exact(edit, ["viewId"], ["type", "title", "columnFieldIds", "sort", "filter"], "view");
    const id11 = int64(edit.viewId);
    requireValue(!touched.has(id11) && !fields2.some((f) => f.FieldID === id11), "ReportLayoutIdentityMismatch", id11);
    touched.add(id11);
    let view3 = views2.find((v) => v.LayoutID === id11);
    if (!view3) {
      requireValue(edit.columnFieldIds !== void 0, "ReportViewColumnsInvalid", id11);
      const kind3 = edit.type ?? 0;
      requireValue([0, 999, 998, 100, 102, 105].includes(kind3), "ReportViewTypeInvalid", id11);
      view3 = {
        LayoutID: id11,
        Type: kind3,
        Title: text(edit.title, "title"),
        IsDefault: false,
        IsItemPerm: false,
        LayoutView: kind3 === 0 || kind3 === 999 ? { sort: [], query: [], filter: [] } : { query: [], Filter: [], ...kind3 === 998 ? { Columns: 2, Records: 10, Sort: [] } : kind3 === 105 ? { Scope: "month", Sort: [] } : { Scope: kind3 === 100 ? 8 : 1 } },
        Ext1: { Url: "view-" + id11 },
        Read: []
      };
      views2.push(view3);
    }
    requireValue(Object.keys(edit).some((k) => !["viewId", "type"].includes(k)) && (edit.type === void 0 || view3.Type === edit.type), "ReportViewTypeInvalid", id11);
    if (edit.title !== void 0)
      view3.Title = text(edit.title, "title");
    const layout2 = object(view3.LayoutView, "LayoutView");
    if (edit.filter !== void 0) {
      exact(edit.filter, ["plan", "fixedKeys"], [], "filter");
      const { plan, fixedKeys } = edit.filter;
      requireValue(Array.isArray(fixedKeys), "ReportFilterKeysInvalid", id11);
      const key2 = LAYOUT_CONTRACTS[view3.Type]?.view.includes("Filter") ? "Filter" : "filter";
      const available = fields2.map((f) => ({ fieldName: f.FieldName, type: f.Type, rules: f.Rules }));
      const { nodes: nodes2, allocatedKeys } = mutateFilter(layout2[key2], plan, "auto", available, fixedKeys);
      requireValue(allocatedKeys.length === fixedKeys.length, "ReportFilterKeysInvalid", id11);
      const check = (items) => {
        requireValue(items.length <= 50, "FilterSizeSchema", id11);
        for (const item3 of items) {
          requireValue(item3.pre === "and" || item3.pre === "or", "ReportFilterConnectorInvalid", id11);
          if (Array.isArray(item3.conditions))
            check(item3.conditions);
        }
      };
      check(nodes2);
      resolveFilterMetadata(nodes2, layout2[key2], available);
      validateFilterDomain(nodes2, available, void 0, true);
      layout2[key2] = nodes2;
    }
    if (edit.columnFieldIds !== void 0) {
      const ids = edit.columnFieldIds;
      requireValue(Array.isArray(ids) && ids.length && new Set(ids).size === ids.length, "ReportViewColumnsInvalid", id11);
      const selected = ids.map(resolve3);
      if (view3.Type !== 0 && view3.Type !== 999) {
        Object.assign(layout2, reportViewSettings(view3.Type, selected));
      } else {
        const retained = new Map((Array.isArray(layout2.layout) ? layout2.layout : []).map((item3) => {
          const column2 = object(item3, "column");
          return [column2.FieldID, column2];
        }));
        layout2.layout = defaultViewColumns(selected).map((column2, index3) => {
          const prior = retained.get(column2.FieldID);
          return { ...column2, ...prior, FieldName: selected[index3].FieldName, Order: index3 + 1, Show: true, ...view3.Type === 999 && { Mobile: 0 } };
        });
      }
    }
    if (edit.sort !== void 0) {
      requireValue(Array.isArray(edit.sort) && edit.sort.length <= 2, "ReportViewSortInvalid", id11);
      const sorted = /* @__PURE__ */ new Set();
      const key2 = [0, 999].includes(view3.Type) ? "sort" : "Sort";
      requireValue(LAYOUT_CONTRACTS[view3.Type]?.view.includes(key2), "ReportViewSortInvalid", id11);
      layout2[key2] = edit.sort.map((s) => {
        exact(s, ["fieldId", "descending"], [], "sort");
        requireValue(!sorted.has(s.fieldId) && typeof s.descending === "boolean", "ReportViewSortInvalid", s.fieldId);
        sorted.add(s.fieldId);
        return { SortName: resolve3(s.fieldId).FieldName, SortByDesc: s.descending };
      });
    }
    const error2 = layoutSettingError(view3.Type, layout2);
    requireValue(!error2, "ReportViewSettingsInvalid", error2 ?? id11);
    requireValue(!views2.some((other) => other !== view3 && other.Title.trim().toLowerCase() === view3.Title.trim().toLowerCase()), "ReportViewTitleAlreadyExists", view3.Title);
  }
  validateAllLayouts(views2, type3);
}

// dist/core/domains/form-report/form-report.js
var FORM_REPORT_RESOURCE_PATHS = [
  "schemas/workflow/variables/schema.json",
  "schemas/workflow/formreport/schema.json",
  "schemas/workflow/formreport/fields/schema.json",
  "schemas/workflow/formreport/filters/schema.json",
  "samples/workflow/formreport/canonical.json",
  ...["text-input", "number-input_number", "boolean-switch", "date-datepicker", "file-file-upload"].map((name) => "samples/workflow/formreport/fields/" + name + ".json")
];
var FORM_REPORT_RESOURCE_REQUIREMENTS = deepFreeze(FORM_REPORT_RESOURCE_PATHS.map((path) => [path, path.startsWith("schemas/") ? "Schema" : "Sample"]));
function validateFormReportResources(resources3) {
  requireFixedResources(resources3, FORM_REPORT_RESOURCE_REQUIREMENTS);
  requireValue(resources3.length === FORM_REPORT_RESOURCE_REQUIREMENTS.length, "FormReportResourceSetMismatch", "resources");
}
var variants = { text: "text-input", number: "number-input_number", boolean: "boolean-switch", date: "date-datepicker", file: "file-file-upload" };
var systemDefs = {
  FormID: "formId",
  TrackingNo: "trackingNo",
  RequestTitle: "requestTitle",
  Applicant: "applicant",
  Submitter: "submitter",
  Department: "department",
  Submitted: "submissionDate",
  LastModified: "modifiedTime",
  Status: "flowStatus",
  LineManager: "lineManager",
  EmployeeNo: "employeeNo"
};
function equal7(a, b) {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
}
function resource6(sources2, path) {
  const found = sources2.resources.filter((r) => r.relativePath === path);
  requireValue(found.length === 1, "FormReportResourceUnavailable", path);
  return JSON.parse(found[0].content);
}
function authority3(sources2) {
  object(sources2, "sources");
  validateFormReportResources(sources2.resources);
}
function target2(value3) {
  exact(value3, ["applicationId", "listSetId", "reportId"], [], "target");
  for (const id11 of Object.values(value3))
    int64(id11, "target");
}
function validateFormReportSource(source3, binding3, resources3) {
  assertJson(source3);
  exact(binding3, ["applicationId", "listSetId"], ["reportId"], "target");
  for (const id11 of Object.values(binding3))
    int64(id11, "target");
  exact(source3, ["kind", "identity", "proof", "schemaHash", "variables", "forms"], [], "source");
  const i = exact(source3.identity, ["applicationId", "listSetId", "workflowId", "key", "workflowType"], [], "source/identity");
  for (const key2 of ["applicationId", "listSetId", "workflowId"])
    int64(i[key2], "source/identity/" + key2);
  workflowIdentifier(i.key, "source/key");
  sha256(source3.schemaHash);
  requireValue(source3.kind === "ApprovalReportSource" && ["OfflineFixture", "McpSavedApprovalMetadata"].includes(source3.proof) && i.workflowType === 2 && i.applicationId === binding3.applicationId && i.listSetId === binding3.listSetId && i.workflowId !== binding3.reportId, "FormReportSourceIdentityMismatch", "source/identity");
  const projection = { variables: source3.variables, forms: source3.forms };
  assertJson(projection);
  requireValue(contentDigest(canonicalJson(projection)) === source3.schemaHash, "ReportSourceHashMismatch", "source/schemaHash");
  validateWorkflowVariables(source3.variables, true, resources3);
  requireValue(Array.isArray(source3.forms) && source3.forms.some((f) => f.type === 1), "ApprovalRequestFormMissing", "source/forms");
  const ids = /* @__PURE__ */ new Set();
  for (const f of source3.forms) {
    exact(f, ["id", "name", "type"], [], "source/form");
    workflowIdentifier(f.id, "source/form/id");
    text(f.name, "source/form/name");
    requireValue([1, 2].includes(f.type) && !ids.has(f.id), "ApprovalFormIdentityInvalid", "source/forms");
    ids.add(f.id);
  }
}
function systemMapping(key2, label, sources2) {
  requireValue(Object.hasOwn(systemDefs, key2), "UnknownReportSystemField", "key");
  const defs = object(object(resource6(sources2, "schemas/workflow/formreport/fields/schema.json"), "schema").$defs, "$defs");
  const props = {};
  const collect2 = (raw3) => {
    const s = object(raw3, "systemSchema");
    if (s.$ref) {
      const ref = text(s.$ref, "$ref");
      requireValue(ref.startsWith("#/$defs/"), "UnsupportedSystemSchemaRef", "$ref");
      collect2(defs[ref.slice(8)]);
    }
    for (const branch of s.allOf ?? [])
      collect2(branch);
    Object.assign(props, s.properties ?? {});
  };
  collect2(defs[systemDefs[key2]]);
  const constants = (raw3) => {
    const s = object(raw3, "systemConstant");
    if (Object.hasOwn(s, "const")) {
      assertJson(s.const);
      return structuredClone(s.const);
    }
    if (s.type === "null")
      return null;
    if (s.type === "object")
      return Object.fromEntries(Object.entries(s.properties ?? {}).map(([k, v]) => [k, constants(v)]));
    requireValue(false, "UnsupportedSystemConstant", "systemSchema");
  };
  const fields2 = Object.fromEntries(Object.entries(props).filter(([k]) => !["Label", "Error"].includes(k)).map(([k, s]) => [k, constants(s)]));
  return { ...fields2, Label: text(label, "Label"), Error: {} };
}
function sourceVariable(source3, id11, childId) {
  const matches7 = source3.variables.basic.filter((v) => v.id === id11);
  requireValue(matches7.length === 1, "ReportSourceVariableMissing", "ID");
  const parent = matches7[0];
  if (!childId)
    return { variable: parent, key: parent.type === "list" ? "vlist_" + id11 : "v_" + id11 };
  requireValue(parent.type === "list", "ReportChildParentMismatch", "PropName");
  const lists = source3.variables.listref.filter((l) => l.id === parent.value);
  const children3 = lists[0]?.fields.filter((v) => v.id === childId) ?? [];
  requireValue(lists.length === 1 && children3.length === 1, "ReportChildSourceMissing", "PropName");
  return { variable: children3[0], key: "vlist_" + id11 + "_" + childId };
}
function mapping(selection, source3, sources2) {
  object(selection, "selection");
  if (selection.kind === "System") {
    exact(selection, ["kind", "key", "label"], [], "selection");
    return systemMapping(selection.key, selection.label, sources2);
  }
  exact(selection, ["kind", "variableId", "label"], ["childId"], "selection");
  requireValue(selection.kind === "Variable", "InvalidReportSelection", "kind");
  workflowIdentifier(selection.variableId, "variableId");
  if (selection.childId !== void 0)
    workflowIdentifier(selection.childId, "childId");
  const childId = selection.childId ?? "", resolved = sourceVariable(source3, selection.variableId, childId);
  const binding3 = {
    Name: resolved.variable.name,
    Label: text(selection.label, "Label"),
    ID: selection.variableId,
    Key: resolved.key,
    Type: resolved.variable.type,
    PropName: childId
  };
  if (resolved.variable.type === "user") {
    return { ...binding3, IsSystem: false, Required: false, L_Type: "identity-picker", Rules: { multiple: true }, Error: {} };
  }
  requireValue(Object.hasOwn(variants, resolved.variable.type), "ReportMappingTypeNotMigrated", "Type");
  const samples2 = resource6(sources2, "samples/workflow/formreport/fields/" + variants[resolved.variable.type] + ".json");
  requireValue(Array.isArray(samples2) && samples2.length > 0, "ReportMappingSampleInvalid", "sample");
  const sample2 = object(samples2[0], "sample");
  return { ...structuredClone(sample2), ...binding3 };
}
function prepareFormReportMapping(selection, source3, sources2) {
  authority3(sources2);
  object(source3, "source");
  object(source3.identity, "source/identity");
  validateFormReportSource(source3, { applicationId: source3.identity.applicationId, listSetId: source3.identity.listSetId }, sources2.resources);
  return mapping(selection, source3, sources2);
}
function settings(definition2) {
  const s = object(JSON.parse(definition2.formreport.Settings), "Settings");
  requireValue(Array.isArray(s.Fields) && s.Fields.length > 0 && typeof s.SubListID === "string", "IncompleteReportSettings", "Settings");
  return s;
}
function mappingSelection(mapping2) {
  return mapping2.IsSystem ? { kind: "System", key: mapping2.Key, label: mapping2.Label } : { kind: "Variable", variableId: mapping2.ID, label: mapping2.Label, ...mapping2.PropName ? { childId: mapping2.PropName } : {} };
}
function validateFilters2(rows5, source3) {
  requireValue(Array.isArray(rows5) && rows5.length, "ReportFiltersInvalid", "Filters");
  normalizeFormReportFilterKeys({ Fields: [], SubListID: "", Filters: rows5 }, () => {
    requireValue(false, "ReportFilterIdentityInvalid", "key");
  });
  const types3 = new Map(Object.keys(systemDefs).map((key2) => [
    key2,
    ["Submitted", "LastModified"].includes(key2) ? "date" : key2 === "Status" ? "status" : ["FormID", "RequestTitle", "TrackingNo", "EmployeeNo"].includes(key2) ? "text" : "reference"
  ]));
  for (const variable5 of source3.variables.basic)
    types3.set("v_" + variable5.id, variable5.type);
  const visit3 = (items) => {
    const pre = object(items[0], "condition").pre;
    for (const raw3 of items) {
      const row = object(raw3, "condition"), left = text(row.left, "left"), op = text(row.op, "op");
      requireValue(row.pre === pre, "ReportFilterConnectorMismatch", left);
      if (Array.isArray(row.conditions)) {
        visit3(row.conditions);
        continue;
      }
      const type3 = types3.get(left);
      requireValue(type3 && (["isNull", "isNotNull"].includes(op) || type3 === "status" && op === "in" || type3 === "date" && op.startsWith("dt.") || type3 === "number" && op.startsWith("n.") || type3 === "boolean" && op.startsWith("b.") || type3 === "text" && (op.startsWith("s.") || ["contains", "notContains", "startWith", "endWith"].includes(op))), "ReportFilterSourceMismatch", left);
      if (op === "in") {
        const values3 = JSON.parse(text(row.right, "right"));
        requireValue(new Set(values3).size === values3.length, "ReportFilterStatusDuplicate", left);
      }
    }
  };
  visit3(rows5);
}
function validateFormReport(definition2, binding3, source3, sources2, baseline) {
  authority3(sources2);
  assertJson(definition2);
  object(definition2, "definition");
  target2(binding3);
  validateFormReportSource(source3, binding3, sources2.resources);
  const schemaPath2 = "schemas/workflow/formreport/schema.json";
  const readSchema = (path) => JSON.parse(requireFixedResource(sources2.resources, path, "Schema").content);
  const baseUri = "https://builder.invalid/" + schemaPath2;
  const references2 = Object.fromEntries(["fields/schema.json", "filters/schema.json"].map((path) => [
    new URL(path, baseUri).href,
    readSchema("schemas/workflow/formreport/" + path)
  ]));
  const previous = baseline;
  if (previous !== void 0)
    assertJson(previous);
  const schema4 = readSchema(schemaPath2), options = { baseUri, references: references2 };
  compileJsonSchema(schema4, options).validate(definition2, previous);
  object(definition2.formreport, "formreport");
  object(definition2.listInfo, "listInfo");
  const model5 = definition2.formreport, list8 = definition2.listInfo, s = settings(definition2);
  const settingsSchema = { $defs: object(schema4, "schema").$defs, $ref: "#/$defs/formReportSettings" };
  assertJson(settingsSchema);
  assertJson(s);
  const previousSettings = baseline ? settings(baseline) : void 0;
  if (previousSettings !== void 0)
    assertJson(previousSettings);
  compileJsonSchema(settingsSchema, options).validate(s, previousSettings);
  requireValue(model5.ID === binding3.reportId && list8.ListID === binding3.reportId && list8.Type === 32 && model5.DefKey === source3.identity.key && model5.Name === list8.Title && model5.Description === list8.Description, "FormReportIdentityMismatch", "formreport/listInfo");
  text(model5.Name, "Name");
  object(JSON.parse(model5.Attr), "Attr");
  requireValue(typeof model5.Description === "string" && Array.isArray(definition2.fields) && Array.isArray(definition2.views), "FormReportIncomplete", "definition");
  if (!baseline) {
    exact(definition2, ["listInfo", "fields", "views", "formreport"], [], "definition");
    exact(model5, ["ID", "DefKey", "Name", "Description", "Attr", "Settings"], [], "formreport");
    exact(list8, ["ListID", "Type", "Title", "Description", "Status", "Flags", "LayoutView", "IsVerRecord", "HasComment", "IsItemPerm"], [], "listInfo");
    const defaults2 = object(object(resource6(sources2, "samples/workflow/formreport/canonical.json"), "sample").listInfo, "sample/listInfo");
    for (const key2 of ["Status", "Flags", "LayoutView", "IsVerRecord", "HasComment", "IsItemPerm"])
      requireValue(equal7(list8[key2], defaults2[key2]), "ReportListDefaultsMismatch", "listInfo/" + key2);
    requireValue(equal7(JSON.parse(model5.Attr), list8.LayoutView), "ReportAttrLayoutMismatch", "Attr");
    exact(s, ["Fields", "SubListID"], ["Filters"], "Settings");
  }
  if (s.Filters !== void 0 && (!baseline || !equal7(s.Filters, settings(baseline).Filters ?? null)))
    validateFilters2(s.Filters, source3);
  for (const f of s.Fields)
    object(f, "Settings/Fields");
  const keys = /* @__PURE__ */ new Set(), labels2 = /* @__PURE__ */ new Set();
  requireValue(s.Fields.filter((f) => f.Key === "FormID" && f.IsSystem).length === 1, "RequiredFormIdMissing", "Settings/Fields");
  if (s.SubListID)
    requireValue(source3.variables.basic.some((v) => v.type === "list" && "vlist_" + v.id === s.SubListID), "ReportSubListMissing", "SubListID");
  const prior = baseline ? settings(baseline).Fields : [];
  for (const f of s.Fields) {
    object(f, "Settings/Fields");
    const expected2 = mapping(mappingSelection(f), source3, sources2);
    const old = prior.find((p) => p.Key === f.Key), unchanged = old && equal7({ ...f, Label: old.Label }, old);
    if (old && !f.IsSystem) {
      expected2.Rules = f.Rules;
      expected2.L_Type = f.L_Type;
    }
    if (!unchanged)
      requireValue(equal7(f, expected2), "ReportSourceMappingMismatch", "Settings/Fields");
    else
      for (const k of ["Name", "ID", "Key", "Type", "IsSystem", "Required", "PropName", "L_Type"])
        requireValue(equal7(f[k], expected2[k]), "ReportSourceMappingMismatch", "Settings/Fields/" + k);
    requireValue(!f.PropName || s.SubListID === "vlist_" + f.ID, "ReportSubListMismatch", "SubListID/PropName");
    requireValue(!keys.has(f.Key) && !labels2.has(f.Label.toLowerCase()), "DuplicateReportMapping", "Settings/Fields");
    keys.add(f.Key);
    labels2.add(f.Label.toLowerCase());
  }
  const seen = new Map(["FieldID", "FieldName", "InternalName", "DisplayName"].map((k) => [k, /* @__PURE__ */ new Set()]));
  for (const field3 of definition2.fields) {
    int64(field3.FieldID, "FieldID");
    requireValue(field3.FieldID !== binding3.reportId && field3.FieldID !== source3.identity.workflowId, "ReportChildIdentityCollision", "FieldID");
    if (!baseline) {
      exact(field3, ["FieldID", "Type", "DisplayName", "FieldName", "FieldType", "FieldIndex", "InternalName", "IsFilter", "IsUnique", "IsSystem", "Status", "Rules"], [], "field");
      requireValue(field3.IsFilter === false && field3.IsUnique === false && field3.Status === 1 && Number.isInteger(field3.FieldIndex) && field3.FieldIndex >= 0 && (field3.InternalName === "RequestTitle" ? field3.FieldIndex === 0 : field3.FieldName === field3.FieldType + field3.FieldIndex), "ReportFieldDefaultsMismatch", "fields");
    }
    for (const [key2, values3] of seen) {
      const v = text(field3[key2], key2).toLowerCase();
      requireValue(!values3.has(v), "DuplicateReportField", key2);
      values3.add(v);
    }
    if (field3.ListID !== void 0)
      requireValue(field3.ListID === binding3.reportId, "ReportFieldOwnerMismatch", "ListID");
  }
  const titles = definition2.fields.filter((f) => f.InternalName === "RequestTitle");
  requireValue(titles.length === 1 && titles[0].FieldName === "Title" && titles[0].IsSystem === true && titles[0].FieldType === "Text" && titles[0].Type === "input", "ReportTitleFieldInvalid", "fields");
  if (!baseline)
    requireValue(definition2.fields.length === s.Fields.length + (keys.has("RequestTitle") ? 0 : 1), "ReportUnmappedBackingField", "fields");
  for (const f of s.Fields) {
    const matched = definition2.fields.filter((field4) => field4.InternalName === f.Key);
    requireValue(matched.length === 1, "ReportBackingMappingMissing", "fields/InternalName");
    const field3 = matched[0];
    requireValue(field3.DisplayName === f.Label && field3.Type === f.L_Type && field3.FieldType === reportStorageType(f.L_Type, false) && field3.IsSystem === (f.Key === "RequestTitle"), "ReportBackingMappingMismatch", "fields");
    const old = baseline?.fields.find((p) => p.FieldID === field3.FieldID);
    requireValue(old && equal7({ ...field3, DisplayName: old.DisplayName }, old) || equal7(field3.Rules, formReportBackingRules(f, f.Key === "RequestTitle" ? void 0 : f.L_Type)), "ReportBackingRulesMismatch", "fields/Rules");
  }
  const viewIds = /* @__PURE__ */ new Set();
  for (const v of definition2.views) {
    int64(v.LayoutID, "LayoutID");
    text(v.Title, "Title");
    requireValue(!viewIds.has(v.LayoutID) && v.LayoutID !== binding3.reportId && !seen.get("FieldID").has(v.LayoutID) && v.LayoutID !== source3.identity.workflowId && (v.ListID === void 0 || v.ListID === binding3.reportId), "ReportLayoutIdentityMismatch", "views");
    viewIds.add(v.LayoutID);
    if (!baseline) {
      exact(v, ["LayoutID", "Type", "Title", "LayoutView", "Ext1", "IsDefault", "IsItemPerm", "Read"], [], "view");
      requireValue(!v.IsItemPerm && equal7(v.Read, []), "ReportLayoutInvalid", "views");
    }
  }
  if (!baseline) {
    const sample2 = object(object(resource6(sources2, "samples/workflow/formreport/canonical.json"), "sample").views[0], "sample/view");
    requireValue(definition2.views.length > 0, "ReportLayoutInvalid", "views");
    const rebuilt = [{ ...sample2, LayoutID: definition2.views[0].LayoutID }];
    if (sources2.views !== void 0)
      configureReportViews(rebuilt, definition2.fields, sources2.views, 32);
    requireValue(equal7(rebuilt, definition2.views), "ReportLayoutInvalid", "views");
  }
}
function prepareFormReport(input2) {
  exact(input2, ["target", "source", "name", "description", "selections", "subListId", "fieldIds", "viewId", "resources"], ["filters", "views"], "input");
  authority3(input2);
  assertJson(input2);
  validateFormReportSource(input2.source, input2.target, input2.resources);
  requireValue(Array.isArray(input2.selections) && input2.selections.length > 0, "EmptyReportSelections", "selections");
  const mappings = input2.selections.map((s) => mapping(s, input2.source, input2));
  requireValue(mappings.filter((f) => f.IsSystem && f.Key === "FormID").length === 1, "RequiredFormIdMissing", "Settings/Fields");
  const count5 = mappings.length + (mappings.some((m) => m.Key === "RequestTitle") ? 0 : 1);
  requireValue(Array.isArray(input2.fieldIds) && input2.fieldIds.length === count5 && new Set(input2.fieldIds).size === count5, "ReportFieldIdsInvalid", "fieldIds");
  for (const id11 of [...input2.fieldIds, input2.viewId]) {
    int64(id11);
    requireValue(id11 !== input2.target.reportId && id11 !== input2.source.identity.workflowId, "ReportChildIdentityCollision", "id");
  }
  const canonical = object(resource6(input2, "samples/workflow/formreport/canonical.json"), "sample");
  let nextId = 0;
  const fields2 = createCompleteFormReportFields(() => int64(input2.fieldIds[nextId++]), { Fields: mappings, SubListID: input2.subListId });
  const listInfo = {
    ...structuredClone(object(canonical.listInfo, "sample/listInfo")),
    ListID: input2.target.reportId,
    Title: text(input2.name, "name"),
    Description: input2.description
  };
  const view3 = object(canonical.views[0], "sample/view");
  const definition2 = {
    listInfo,
    fields: fields2,
    views: [{ ...structuredClone(view3), LayoutID: int64(input2.viewId) }],
    formreport: {
      ID: input2.target.reportId,
      DefKey: input2.source.identity.key,
      Name: input2.name,
      Description: input2.description,
      Attr: JSON.stringify(listInfo.LayoutView),
      Settings: canonicalJson({ Fields: mappings, SubListID: input2.subListId, ...input2.filters !== void 0 && { Filters: input2.filters } })
    }
  };
  if (input2.views !== void 0)
    configureReportViews(definition2.views, fields2, input2.views, 32);
  validateFormReport(definition2, input2.target, input2.source, input2);
  return deepFreeze({
    kind: "FormReportCandidate",
    operation: "Create",
    target: structuredClone(input2.target),
    source: structuredClone(input2.source),
    definition: definition2,
    ...input2.views && { views: structuredClone(input2.views) },
    resources: structuredClone(input2.resources),
    diff: [{ path: "/FormReport", after: definition2 }]
  });
}
function prepareFormReportUpdate(input2) {
  return applyFormReportUpdate(input2, ["OfflineFixture", "ConfirmedReportIndependentRead"]);
}
function prepareLocalFormReportUpdate(input2) {
  return applyFormReportUpdate(input2, ["LocalPreparedParent"]);
}
function applyFormReportUpdate(input2, proofs) {
  exact(input2, ["target", "source", "baseline", "edits", "resources"], [], "input");
  authority3(input2);
  assertJson(input2);
  object(input2.source, "source");
  const b = input2.baseline;
  exact(b, ["definition", "sourceIdentity", "sourceSchemaHash", "proof"], [], "baseline");
  sha256(b.sourceSchemaHash);
  requireValue(proofs.includes(b.proof) && equal7(b.sourceIdentity, input2.source.identity) && b.sourceSchemaHash === input2.source.schemaHash, "ReportSourceSchemaChanged", "baseline/source");
  validateFormReport(b.definition, input2.target, input2.source, input2, b.definition);
  requireValue(Array.isArray(input2.edits) && input2.edits.length > 0, "EmptyReportUpdate", "edits");
  const d = structuredClone(b.definition), s = settings(d), diff = [], paths3 = /* @__PURE__ */ new Set();
  const originalMappingCount = s.Fields.length;
  let settingsChanged = false;
  const change = (obj5, key2, value3, path) => {
    if (key2 === "Description")
      requireValue(typeof value3 === "string", "InvalidString", path);
    else
      text(value3, path);
    requireValue(!paths3.has(path) && obj5[key2] !== value3, "DuplicateOrEmptyReportEdit", path);
    diff.push({ path, before: obj5[key2], after: value3 });
    obj5[key2] = value3;
    paths3.add(path);
  };
  for (const edit of input2.edits) {
    if (edit.kind === "setFilters" || edit.kind === "reorderFields" || edit.kind === "updateField" || edit.kind === "addFilter" || edit.kind === "removeFilter" || edit.kind === "updateFilter") {
      const prior = structuredClone(s);
      if (edit.kind === "setFilters") {
        exact(edit, ["kind", "filters"], [], "edit");
        if (edit.filters === null)
          delete s.Filters;
        else
          s.Filters = structuredClone(edit.filters);
      } else if (edit.kind === "addFilter" || edit.kind === "removeFilter" || edit.kind === "updateFilter") {
        const rows5 = s.Filters ?? [];
        requireValue(Array.isArray(rows5), "ReportFiltersInvalid", "Filters");
        const index3 = /* @__PURE__ */ new Map();
        const visit3 = (items) => {
          for (const item3 of items) {
            const row = object(item3, "condition");
            const key2 = text(row.key, "key");
            requireValue(!index3.has(key2), "ReportFilterIdentityInvalid", key2);
            index3.set(key2, { row, items });
            if (Array.isArray(row.conditions))
              visit3(row.conditions);
          }
        };
        visit3(rows5);
        if (edit.kind === "addFilter") {
          exact(edit, ["kind", "condition"], ["parentKey"], "edit");
          const target6 = edit.parentKey === void 0 ? rows5 : index3.get(edit.parentKey)?.row.conditions;
          requireValue(Array.isArray(target6), "ReportFilterGroupMissing", "parentKey");
          target6.push(structuredClone(edit.condition));
        } else {
          const entry = index3.get(edit.conditionKey);
          requireValue(entry, "ReportFilterMissing", "conditionKey");
          if (edit.kind === "removeFilter") {
            exact(edit, ["kind", "conditionKey"], [], "edit");
            entry.items.splice(entry.items.indexOf(entry.row), 1);
          } else {
            exact(edit, ["kind", "conditionKey", "properties"], [], "edit");
            exact(edit.properties, [], ["pre", "left", "op", "right"], "properties");
            Object.assign(entry.row, structuredClone(edit.properties));
          }
        }
        if (rows5.length)
          s.Filters = rows5;
        else
          delete s.Filters;
      } else if (edit.kind === "reorderFields") {
        exact(edit, ["kind", "keys"], [], "edit");
        const keys = edit.keys, fields2 = new Map(s.Fields.map((f) => [f.Key, f]));
        requireValue(Array.isArray(keys) && keys.length === fields2.size && new Set(keys).size === keys.length && keys.every((k) => fields2.has(k)), "ReportFieldOrderInvalid", "keys");
        s.Fields = keys.map((k) => fields2.get(k));
      } else {
        exact(edit, ["kind", "key", "properties"], [], "edit");
        const m = s.Fields.find((f) => f.Key === edit.key), index3 = d.fields.findIndex((f) => f.InternalName === edit.key);
        requireValue(m && index3 >= 0, "ReportEditMappingMissing", edit.key);
        const field3 = d.fields[index3], props = edit.properties;
        exact(props, [], ["Rules", "L_Type", "Label"], "properties");
        if (props.Label !== void 0) {
          m.Label = text(props.Label, "Label");
          change(field3, "DisplayName", m.Label, "/fields/" + index3 + "/DisplayName");
        }
        if (props.Rules !== void 0 || props.L_Type !== void 0) {
          requireValue(!m.IsSystem, "ReportSystemRulesImmutable", edit.key);
          if (props.L_Type !== void 0)
            m.L_Type = text(props.L_Type, "L_Type");
          requireValue(reportStorageType(m.L_Type, false) === field3.FieldType, "ReportBackingMappingMismatch", edit.key);
          if (props.Rules !== void 0)
            m.Rules = { ...object(m.Rules ?? {}, "Rules"), ...object(props.Rules, "Rules") };
          if (field3.Type !== m.L_Type)
            change(field3, "Type", m.L_Type, "/fields/" + index3 + "/Type");
          const rules3 = formReportBackingRules(m, m.L_Type);
          if (!equal7(field3.Rules, rules3)) {
            diff.push({ path: "/fields/" + index3 + "/Rules", before: field3.Rules, after: rules3 });
            field3.Rules = rules3;
          }
        }
      }
      requireValue(!equal7(prior, s), "DuplicateOrEmptyReportEdit", edit.kind);
      diff.push({ path: "/formreport/Settings", before: prior, after: structuredClone(s) });
      settingsChanged = true;
      continue;
    }
    if (edit.kind === "AppendVariableMapping" || edit.kind === "AppendSystemMapping") {
      exact(edit, ["kind", "selection", "fieldId"], [], "edit");
      requireValue(b.proof === "LocalPreparedParent" && input2.source.proof === "McpSavedApprovalMetadata" && edit.selection?.kind === (edit.kind === "AppendSystemMapping" ? "System" : "Variable"), "ReportRealVariableMappingRequired", "selection");
      const entry = mapping(edit.selection, input2.source, input2), id11 = int64(edit.fieldId);
      requireValue(!s.Fields.some((old) => old.Key === entry.Key) && !d.fields.some((field3) => field3.InternalName === entry.Key || field3.FieldID === id11), "DuplicateReportMapping", "selection/fieldId");
      const addition = createCompleteFormReportFields(() => id11, { Fields: [entry], SubListID: s.SubListID }, d.fields).find((field3) => field3.InternalName === entry.Key);
      requireValue(addition, "ReportBackingMappingMissing", "selection");
      diff.push({ path: "/formreport/Settings/Fields/" + s.Fields.length, after: entry }, { path: "/fields/" + d.fields.length, after: addition });
      s.Fields.push(entry);
      d.fields.push(addition);
      settingsChanged = true;
      continue;
    }
    exact(edit, ["kind", "value"], edit.kind === "MappingLabel" ? ["key"] : edit.kind === "ViewTitle" ? ["viewId"] : [], "edit");
    if (edit.kind === "Name" || edit.kind === "Description") {
      change(d.formreport, edit.kind, edit.value, "/formreport/" + edit.kind);
      change(d.listInfo, edit.kind === "Name" ? "Title" : "Description", edit.value, "/listInfo/" + (edit.kind === "Name" ? "Title" : "Description"));
    } else if (edit.kind === "MappingLabel") {
      const i = s.Fields.findIndex((f) => f.Key === edit.key), fieldIndex = d.fields.findIndex((f) => f.InternalName === edit.key);
      requireValue(i >= 0 && i < originalMappingCount && fieldIndex >= 0, "ReportEditMappingMissing", "key");
      change(s.Fields[i], "Label", edit.value, "/formreport/Settings/Fields/" + i + "/Label");
      change(d.fields[fieldIndex], "DisplayName", edit.value, "/fields/" + fieldIndex + "/DisplayName");
      settingsChanged = true;
    } else {
      requireValue(edit.kind === "ViewTitle", "UnsupportedReportEdit", "kind");
      const i = d.views.findIndex((v) => v.LayoutID === edit.viewId);
      requireValue(i >= 0, "ReportEditLayoutMissing", "viewId");
      change(d.views[i], "Title", edit.value, "/views/" + i + "/Title");
    }
  }
  if (settingsChanged)
    d.formreport.Settings = JSON.stringify(s);
  validateFormReport(d, input2.target, input2.source, input2, b.definition);
  return deepFreeze({
    kind: "FormReportCandidate",
    operation: "Update",
    target: structuredClone(input2.target),
    source: structuredClone(input2.source),
    ...b.proof === "OfflineFixture" && diff.some((d2) => d2.path === "/formreport/Settings") && { edits: structuredClone(input2.edits) },
    definition: d,
    baseline: structuredClone(b),
    diff,
    resources: structuredClone(input2.resources)
  });
}
var FormReportFacade = class {
  prepareCreate(input2) {
    return prepareFormReport(input2);
  }
  prepareUpdate(input2) {
    return prepareFormReportUpdate(input2);
  }
};
function validateOfflineFormReportCandidate(p) {
  assertJson(p);
  exact(p, ["kind", "operation", "target", "source", "definition", "resources", "diff"], ["baseline", "views", "edits"], "prepared");
  object(p.source, "source");
  object(p.target, "target");
  object(p.definition, "definition");
  requireValue(p.kind === "FormReportCandidate" && ["Create", "Update"].includes(p.operation) && p.source.proof === "OfflineFixture" && p.target.applicationId === p.target.listSetId, "ReportCandidateInvalid", "prepared");
  validateFormReportResources(p.resources);
  if (p.operation === "Create") {
    requireValue(p.baseline === void 0, "ReportCandidateInvalid", "baseline");
    object(p.definition.formreport, "formreport");
    const s = object(JSON.parse(p.definition.formreport.Settings), "Settings");
    requireValue(Array.isArray(s.Fields) && Array.isArray(p.definition.fields) && Array.isArray(p.definition.views) && p.definition.views.length > 0, "ReportCandidateInvalid", "definition");
    const selections = s.Fields.map((raw3) => {
      const f = object(raw3, "Settings/Fields");
      return f.IsSystem ? { kind: "System", key: f.Key, label: f.Label } : { kind: "Variable", variableId: f.ID, label: f.Label, ...f.PropName ? { childId: f.PropName } : {} };
    });
    const expected2 = prepareFormReport({
      target: p.target,
      source: p.source,
      name: p.definition.formreport.Name,
      description: p.definition.formreport.Description,
      ...p.views && { views: p.views },
      ...s.Filters !== void 0 && { filters: s.Filters },
      selections,
      subListId: s.SubListID,
      fieldIds: p.definition.fields.map((f) => f.FieldID),
      viewId: p.definition.views[0].LayoutID,
      resources: p.resources
    });
    requireValue(equal7(p, expected2), "ReportCandidateDiffMismatch", "definition/diff");
  } else {
    requireValue(p.baseline?.proof === "OfflineFixture", "ReportCandidateInvalid", "baseline");
    object(p.baseline.definition, "baseline/definition");
    object(p.baseline.definition.formreport, "baseline/formreport");
    const edits = [];
    requireValue(Array.isArray(p.diff), "ReportCandidateInvalid", "diff");
    for (const diff of p.diff) {
      object(diff, "diff");
      if (diff.path === "/formreport/Name" || diff.path === "/formreport/Description")
        edits.push({ kind: diff.path.endsWith("Name") ? "Name" : "Description", value: diff.after });
      const mapping2 = /^\/formreport\/Settings\/Fields\/(\d+)\/Label$/.exec(diff.path), view3 = /^\/views\/(\d+)\/Title$/.exec(diff.path);
      if (mapping2) {
        const s = object(JSON.parse(p.baseline.definition.formreport.Settings), "baseline/Settings");
        requireValue(Array.isArray(s.Fields) && s.Fields[Number(mapping2[1])], "ReportCandidateInvalid", "diff/mapping");
        const f = object(s.Fields[Number(mapping2[1])], "baseline/mapping");
        edits.push({ kind: "MappingLabel", key: f.Key, value: diff.after });
      }
      if (view3) {
        requireValue(Array.isArray(p.baseline.definition.views) && p.baseline.definition.views[Number(view3[1])], "ReportCandidateInvalid", "diff/view");
        edits.push({ kind: "ViewTitle", viewId: p.baseline.definition.views[Number(view3[1])].LayoutID, value: diff.after });
      }
    }
    const expected2 = prepareFormReportUpdate({ target: p.target, source: p.source, baseline: p.baseline, edits: p.edits ?? edits, resources: p.resources });
    requireValue(equal7(p, expected2), "ReportCandidateDiffMismatch", "definition/diff");
  }
}
export { FORM_REPORT_RESOURCE_REQUIREMENTS, validateFormReportResources, validateFormReportSource, prepareFormReport, prepareLocalFormReportUpdate, configureReportViews, formIdAllocator, regenerateFormSampleIds, isSupportedListInfoType, hasCalculatedFieldFormula, validateCalculatedFieldFormulas, selectFieldAdditions, prepareFields, validateDataListFormDefinition, requireVerifiedWorkflowFormActions, regenerateInsertedControlIds, LIST_FORM_SECTION_SAMPLE, PUBLIC_FORM_SECTION_SAMPLE, initializeDataListForm, listFormPlacementHint, insertDataListFormControls, insertDataListFormFields, prepareFormFieldInsertion, validateForm, prepareForm, allocateStandardListDefaultFormControls, prepareStandardListDefaultForm, prepareFormUpdate, prepareCompleteForm, prepareCompleteFormUpdate, prepareFormDisplay, prepareLayoutTitle, NOTIFICATION_CREATE_SUBJECT, NOTIFICATION_UPDATE_SUBJECT, NOTIFICATION_CONTENT, validateNotificationDelivery, validateNotification, validateNotificationRules, prepareNotification, prepareNotificationUpdate, WORKFLOW_VARIABLE_DRAFT_SCHEMA, validateWorkflowVariableDraft, prepareWorkflowVariableDraft, publicFormControls, validatePublicForm, preparePublicForm, prepareCompletePublicForm, prepareCompletePublicFormUpdate, requireUnpublishedPublicForm, requirePublicFormTitlesWithoutReadback, preparePublicFormUpdate, PublicFormFacade, validateAppIdentity, validateAppWorkspace, prepareAppCreate, validateAppBaseline, appAppearanceGuidCount, prepareAppSettings, prepareAppResources, isUnconfiguredListLayout, validateListInfo, updateListMetadata, validateDocumentTarget, documentBuiltinShapes, validateDocumentMetadata, validateDocumentFieldPreservation, prepareDocumentCreate, prepareDocumentUpdate, DocumentLibraryFacade, formReportListViewSample, formReportViewSample, reportViewSettings, buildFormReportListView, FORM_REPORT_RESOURCE_PATHS, prepareFormReportMapping, validateFormReport, prepareFormReportUpdate, FormReportFacade, validateOfflineFormReportCandidate };
